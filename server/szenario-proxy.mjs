// Kleiner Proxy für die KI-Erklärung im Szenario. Node 20+, keine Abhängigkeiten.
//
//   GEMINI_API_KEY=... node server/szenario-proxy.mjs     → http://localhost:8787
//
// Für die Entwicklung und für Server mit Node. Auf dem Webhosting übernimmt hosting/webordner/gemini.php dieselbe Aufgabe.
// Der Schlüssel bleibt auf dem Server. Der Browser schickt nur die gewählten Weichen
// oder die Kennung eines Falls, keinen freien Text. So lässt sich der Schlüssel nicht für anderes missbrauchen.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

const { GEMINI_API_KEY, GEMINI_MODEL = "gemini-3.8-flash", GEMINI_URL = "https://generativelanguage.googleapis.com", PORT = "8787", MAX_PRO_STUNDE = "200" } = process.env;

export const ERLAUBT = {
  bereich: { normal: "Der Rechtsakt fällt in den Bereich des Abkommens.", ausnahme: "Der Rechtsakt fällt unter eine Ausnahme nach Art. 5 Abs. 7. Es besteht keine Übernahmepflicht, das Verfahren endet hier." },
  instanz: { volk: "Das Parlament genehmigt, danach kommt ein fakultatives Referendum zustande.", parlament: "Das Parlament entscheidet, kein Referendum.", bundesrat: "Der Bundesrat entscheidet, per Gesetz ermächtigt." },
  entscheid: { ja: "Die Schweiz stimmt zu. Der Rechtsakt wird übernommen, es gibt keinen Streit.", nein: "Die Schweiz sagt Nein. Der Rechtsakt gilt in der Schweiz nicht. Die EU ruft nach drei Monaten ein Schiedsgericht an." },
  eugh: { ja: "Das Schiedsgericht legt dem EuGH eine Auslegungsfrage vor, die Antwort bindet das Schiedsgericht.", nein: "Es stellt sich keine Auslegungsfrage an den EuGH." },
  spruch: { verletzt: "Das Schiedsgericht stellt eine Vertragsverletzung fest.", ok: "Das Schiedsgericht stellt keine Verletzung fest, Ausgleichsmassnahmen sind unzulässig." },
  folge: { bleibt: "Die Schweiz bleibt beim Nein. Die EU darf verhältnismässige Ausgleichsmassnahmen ergreifen, wirksam frühestens nach drei Monaten.", folgt: "Die Schweiz übernimmt den Rechtsakt nachträglich in ihrem ordentlichen Verfahren." },
};

export const REGELN = `Du erklärst in höchstens 130 Wörtern und in einfachem Schweizer Hochdeutsch (kein ß) einen Ablauf aus dem Institutionellen Protokoll zum Freizügigkeitsabkommen Schweiz–EU.
Verwende nur die unten genannten Fakten. Erfinde keine Zahlen, Beispiele von Sanktionen oder Zitate. Bewerte nicht, ob etwas gut, schlecht oder verfassungswidrig ist, und gib keine Abstimmungsempfehlung. Sage, was offen bleibt. Nur Fliesstext, keine Überschriften.`;

// Gibt nur die Weichen zurück, die auf dem gewählten Weg erreicht werden.
export function fakten(w) {
  for (const k of Object.keys(ERLAUBT)) if (!Object.hasOwn(ERLAUBT[k], w?.[k])) return null;
  const weg = ["bereich"];
  if (w.bereich === "normal") {
    weg.push("instanz", "entscheid");
    if (w.entscheid === "nein") {
      weg.push("eugh", "spruch");
      if (w.spruch === "verletzt") weg.push("folge");
    }
  }
  // Ein Nein kann vor dem Referendum fallen: ohne Referendum genehmigt das Parlament nicht.
  return weg.map(k => "- " + (k === "instanz" && w.entscheid === "nein" && w.instanz === "volk" ? "Das Parlament genehmigt, das Volk lehnt im fakultativen Referendum ab." : ERLAUBT[k][w[k]])).join("\n");
}

// Die Fälle stehen in derselben Datei, die auch der Browser anzeigt. So können sie nicht auseinanderlaufen.
export const { FAELLE, WERKE, EBENEN, STUFEN } = runInNewContext(await readFile(new URL("../prototyp/wirkung.js", import.meta.url), "utf8") + "\n;({ FAELLE, WERKE, EBENEN, STUFEN })");

export const REGELN_FALL = `Du vergleichst in höchstens 160 Wörtern und in einfachem Schweizer Hochdeutsch (kein ß), wie derselbe erfundene Fall unter vier Vertragswerken zwischen der Schweiz und der EU abläuft. Zeige vor allem, was sich für Bund, Kantone und Gemeinden unterscheidet.
Verwende nur die unten genannten Fakten. Erfinde keine Zahlen, Beispiele von Sanktionen oder Zitate. Bewerte nicht, ob etwas gut, schlecht oder verfassungswidrig ist, und gib keine Abstimmungsempfehlung. Nur Fliesstext, keine Überschriften.`;

export function faktenFall(id) {
  const f = FAELLE.find(x => x.id === id);
  return f ? `Fall: ${f.n}\n` + WERKE.map(w => {
    const { s, e, stufe } = f.w[w.id];
    return `${w.n} (${w.z}):\n${s.map(([ebene, t]) => `- ${EBENEN[ebene]}: ${t}`).join("\n")}\n- Ergebnis (${STUFEN[stufe].n}): ${e}`;
  }).join("\n") : null;
}

const cache = new Map();
let zaehler = { stunde: 0, n: 0 };
function unterLimit() {
  const stunde = Math.floor(Date.now() / 3.6e6);
  if (zaehler.stunde !== stunde) zaehler = { stunde, n: 0 };
  return ++zaehler.n <= Number(MAX_PRO_STUNDE);
}

async function frageGemini(regeln, text) {
  const r = await fetch(`${GEMINI_URL}/v1beta/models/${GEMINI_MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
    body: JSON.stringify({ contents: [{ parts: [{ text: `${regeln}\n\nFakten:\n${text}` }] }] }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!r.ok) throw new Error(`Gemini antwortet mit ${r.status}`);
  const antwort = (await r.json()).candidates?.[0]?.content?.parts?.map(p => p.text ?? "").join("").trim();
  if (!antwort) throw new Error("Gemini liefert keinen Text");
  return antwort;
}

const json = (res, status, daten) => { res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" }); res.end(JSON.stringify(daten)); };
const DATEIEN = { "/": ["index.html", "text/html"], "/index.html": ["index.html", "text/html"], "/styles.css": ["styles.css", "text/css"], "/daten.js": ["daten.js", "text/javascript"], "/wirkung.js": ["wirkung.js", "text/javascript"], "/app.js": ["app.js", "text/javascript"] };

export const server = createServer(async (req, res) => {
  const pfad = req.url.split("?")[0];
  try {
    if (req.method === "GET" && DATEIEN[pfad]) {
      const [name, typ] = DATEIEN[pfad];
      let inhalt = await readFile(new URL("../prototyp/" + name, import.meta.url), "utf8");
      // Nur wenn ein Schlüssel vorhanden ist, wird der Knopf im Prototyp eingeschaltet.
      if (name === "app.js" && GEMINI_API_KEY) inhalt = inhalt.replace('const KI_ENDPUNKT = "";', 'const KI_ENDPUNKT = "/api/szenario";');
      res.writeHead(200, { "Content-Type": `${typ}; charset=utf-8` });
      return res.end(inhalt);
    }
    if (pfad !== "/api/szenario") return json(res, 404, { fehler: "Nicht gefunden" });
    if (req.method === "GET") return json(res, 200, { bereit: Boolean(GEMINI_API_KEY) });
    if (req.method !== "POST") return json(res, 405, { fehler: "Nur POST" });
    if (!GEMINI_API_KEY) return json(res, 503, { fehler: "Kein Schlüssel eingerichtet" });

    let roh = "";
    for await (const stueck of req) if ((roh += stueck).length > 1000) return json(res, 413, { fehler: "Anfrage zu gross" });
    let wahl; try { wahl = JSON.parse(roh); } catch { return json(res, 400, { fehler: "Ungültige Anfrage" }); }
    const istFall = typeof wahl?.fall === "string";
    const text = istFall ? faktenFall(wahl.fall) : fakten(wahl);
    if (!text) return json(res, 400, { fehler: "Unbekannte Auswahl" });

    // Es gibt nur wenige Kombinationen, darum wird jede Antwort einmal erzeugt und behalten.
    if (!cache.has(text)) {
      if (!unterLimit()) return json(res, 429, { fehler: "Stundenlimit erreicht" });
      cache.set(text, await frageGemini(istFall ? REGELN_FALL : REGELN, text));
    }
    json(res, 200, { text: cache.get(text) });
  } catch (fehler) {
    console.error(fehler.message);
    if (!res.headersSent) json(res, 502, { fehler: "Erklärung nicht verfügbar" });
  }
});

if (process.argv[1] === fileURLToPath(import.meta.url)) server.listen(Number(PORT), () => console.log(`http://localhost:${PORT}`));
