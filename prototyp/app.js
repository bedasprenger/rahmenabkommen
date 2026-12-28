"use strict";
{
  // Adresse des Szenario-Proxys (server/szenario-proxy.mjs), z. B. "/api/szenario".
  // Leer = die KI-Erklärung bleibt ausgeblendet. Hier gehört nie ein API-Schlüssel hin.
  const KI_ENDPUNKT = "";

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ohneMarken = s => s.replace(/\[\[\w+\|([^\]]+)\]\]/g, "$1");
  const mitGlossar = s => esc(s).replace(/\[\[(\w+)\|([^\]]+)\]\]/g, (_, k, w) => `<button type="button" class="term" data-begriff="${k}" aria-haspopup="dialog">${w}</button>`);
  const quelle = (k, zusatz = "") => [].concat(k).map(x => `<a class="qu" href="${esc(Q[x].u)}">${esc(Q[x].t)}</a>`).join("<br>") + (zusatz ? `<span class="qu">, ${esc(zusatz)}</span>` : "");
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  /* ---------- Filterzustand ---------- */
  const zustand = { suche: "", themen: [], sicht: "alles", artikel: ARTIKEL[0].id };
  try { Object.assign(zustand, JSON.parse(sessionStorage.getItem("vv-filter") || "{}")); } catch { /* ohne Speicher weiter */ }
  zustand.themen = zustand.themen.filter(t => THEMEN[t]);
  const merken = () => { try { sessionStorage.setItem("vv-filter", JSON.stringify(zustand)); } catch { /* egal */ } };

  // Suchtext je Artikel. In «Nur Fakten» werden Bewertungen nicht durchsucht.
  const suchtext = (a, sicht) => norm(ohneMarken([
    a.titel, a.norm, a.frage, a.vorlaeufer, a.klartext, a.fall.titel, a.fall.schritte, a.themen.map(t => THEMEN[t]),
    a.wortlaut.map(w => [w.s, w.en, w.de, w.amtlich || "", w.abw || ""].join(" ")), a.verfassung.map(v => v.s + " " + v.t + " " + v.b),
    sicht === "alles" ? [...a.konflikt, ...a.vereinbar].map(x => x.wer + " " + x.t) : [],
  ].flat(2).join(" ")));

  const passtThema = themen => !zustand.themen.length || zustand.themen.some(t => themen.includes(t));
  const gefiltert = () => {
    const worte = norm(zustand.suche).split(/\s+/).filter(Boolean);
    return ARTIKEL.filter(a => passtThema(a.themen) && worte.every(w => suchtext(a, zustand.sicht).includes(w)));
  };

  /* ---------- Bibliothek ---------- */
  const thesen = (titel, liste) => `<section class="these"><h5>${titel}</h5>${liste.map(x => `
    <div><strong>${esc(x.wer)}</strong><br><span class="rolle">${esc(x.rolle)}</span>
    <p>${mitGlossar(x.t)}</p>${quelle(x.q)}</div>`).join("")}</section>`;

  const modul = (titel, art, klasse, inhalt, extra = "") =>
    `<section class="modul ${extra}"><header><h4>${titel}</h4><span class="art ${klasse}">${art}</span></header>${inhalt}</section>`;

  // Unterschiede zwischen dem englischen Text und der amtlichen deutschen Fassung
  const vergleich = a => {
    const abw = a.wortlaut.filter(w => w.abw);
    return `<div class="vergleich"><h5>Vergleich mit dem amtlichen Deutsch (Redaktion)</h5>${abw.length
      ? abw.map(w => `<p><strong>${esc(w.s)}:</strong> ${esc(w.abw)} Amtliches Deutsch: <q>${esc(w.amtlich)}</q></p>`).join("")
      : "<p>Bei den zitierten Sätzen haben wir keinen inhaltlichen Unterschied gefunden.</p>"}${quelle(a.wq + "De")}</div>`;
  };

  const detail = a => `
    <header class="dkopf"><h3>${esc(a.titel)}</h3><p>${esc(a.frage)}</p><p class="klein">${esc(a.norm)}. ${esc(a.vorlaeufer)}</p></header>
    ${modul("Wortlaut und Übersetzung", "Fakt: englischer Vertragstext", "fakt", `
      ${a.wortlaut.map(w => `<div class="zwei paar"><div class="gesetz v"><b>${esc(w.s)}, englischer Vertragstext</b><blockquote lang="en">${esc(w.en)}</blockquote></div>
        <div class="gesetz ueb"><b>Eigene Übersetzung, nicht amtlich</b><p>${esc(w.de)}</p></div></div>`).join("")}${quelle(a.wq)}
      <div class="klar"><h5>In Alltagssprache (Redaktion, nicht rechtsverbindlich)</h5>${a.klartext.map(t => `<p>${mitGlossar(t)}</p>`).join("")}</div>
      ${vergleich(a)}`)}
    ${modul("Verfassungsbezug", "Fakt: amtlicher Text", "fakt", `<div class="zwei">
      ${a.verfassung.map(v => `<div class="gesetz c"><b>${esc(v.s)}</b><blockquote>${esc(v.t)}</blockquote><p>Redaktion: ${esc(v.b)}</p></div>`).join("")}</div>${quelle("bv")}`)}
    ${zustand.sicht === "alles"
      ? modul("Konflikt oder vereinbar?", "Bewertung Dritter", "bewertung", `<div class="zwei">${thesen("Konfliktthese", a.konflikt)}${thesen("Vereinbarkeitsthese", a.vereinbar)}</div>`)
      : `<p class="modul hinweis">Bewertungen sind ausgeblendet. Mit «Fakten und Bewertung» erscheinen beide Thesen.</p>`}
    ${modul("Fallbeispiel: " + esc(a.fall.titel), "Erfundenes Beispiel", "", `<ol>${a.fall.schritte.map(s => `<li>${mitGlossar(s)}</li>`).join("")}</ol>
      <p class="offen"><strong>Offen bleibt:</strong> ${esc(a.fall.offen)}</p><p>${quelle(a.fall.q, a.fall.ziff)}</p>`, "fall")}`;

  const zeichneBibliothek = () => {
    const treffer = gefiltert();
    const gewaehlt = treffer.find(a => a.id === zustand.artikel) || treffer[0];
    document.querySelectorAll("#chips button").forEach(b => b.setAttribute("aria-pressed", b.dataset.thema ? zustand.themen.includes(b.dataset.thema) : !zustand.themen.length));
    $("liste").innerHTML = treffer.map(a => `<a href="#${a.id}"${a === gewaehlt ? ' aria-current="true"' : ""}><strong>${esc(a.titel)}</strong><small>${esc(a.norm)}</small></a>`).join("");
    const aktiv = zustand.themen.length || zustand.suche;
    $("treffer").innerHTML = `${treffer.length} von ${ARTIKEL.length} Artikeln${aktiv ? ' <button type="button" id="zurueck">Filter zurücksetzen</button>' : ""}`;
    $("detail").innerHTML = gewaehlt ? detail(gewaehlt) : `<p class="leer">Kein Artikel passt zu dieser Auswahl. Entfernen Sie ein Thema oder kürzen Sie den Suchbegriff.</p>`;
    $("glossarliste").innerHTML = Object.values(GLOSSAR).filter(g => passtThema(g.themen)).sort((a, b) => a.w.localeCompare(b.w, "de"))
      .map(g => `<div><dt>${esc(g.w)}${g.en ? ` <span class="klein" lang="en">${esc(g.en)}</span>` : ""}</dt><dd>${esc(g.d)} <span class="klein">${esc(g.s)}</span></dd></div>`).join("");
    merken();
  };

  $("chips").innerHTML = `<button type="button" data-thema="">Alle</button>` + Object.entries(THEMEN).map(([k, t]) => `<button type="button" data-thema="${k}">${t}</button>`).join("");
  $("chips").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const t = b.dataset.thema;
    zustand.themen = !t ? [] : zustand.themen.includes(t) ? zustand.themen.filter(x => x !== t) : [...zustand.themen, t];
    zeichneBibliothek();
  });
  $("suche").value = zustand.suche;
  $("suche").addEventListener("input", e => { zustand.suche = e.target.value; zeichneBibliothek(); });
  $("filter").addEventListener("submit", e => e.preventDefault());
  $("sicht-" + (zustand.sicht === "fakten" ? "fakten" : "alles")).checked = true;
  document.querySelectorAll("[name=sicht]").forEach(r => r.addEventListener("change", () => { zustand.sicht = r.value; zeichneBibliothek(); }));
  $("treffer").addEventListener("click", e => {
    if (e.target.id !== "zurueck") return;
    zustand.suche = $("suche").value = ""; zustand.themen = [];
    zeichneBibliothek(); $("suche").focus();
  });

  // Jeder Artikel hat eine eigene Adresse, z. B. #streitbeilegung.
  const ausAdresse = () => {
    const a = ARTIKEL.find(x => x.id === location.hash.slice(1)); if (!a) return;
    zustand.artikel = a.id;
    if (!gefiltert().includes(a)) { zustand.suche = $("suche").value = ""; zustand.themen = []; }
    zeichneBibliothek();
    $("detail").scrollIntoView(); $("detail").focus({ preventScroll: true });
  };
  addEventListener("hashchange", ausAdresse);
  // Ein Klick auf die bereits aktive Adresse löst kein hashchange aus.
  $("liste").addEventListener("click", e => {
    const l = e.target.closest("a");
    if (l && l.hash === location.hash) { e.preventDefault(); ausAdresse(); }
  });

  /* ---------- Glossar im Text ---------- */
  let ausloeser = null;
  const schliessen = () => { $("begriff").hidden = true; if (ausloeser?.isConnected) ausloeser.focus({ preventScroll: true }); ausloeser = null; };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-begriff]");
    if (b) {
      const g = GLOSSAR[b.dataset.begriff];
      ausloeser = b;
      $("begriff-t").textContent = g.w + (g.en ? ` (${g.en})` : ""); $("begriff-d").textContent = g.d; $("begriff-s").textContent = "Grundlage: " + g.s;
      $("begriff").hidden = false; $("begriff-t").focus({ preventScroll: true });
    } else if (!$("begriff").hidden && !e.target.closest("#begriff")) { ausloeser = null; $("begriff").hidden = true; }
  });
  $("begriff-zu").addEventListener("click", schliessen);
  addEventListener("keydown", e => { if (e.key === "Escape" && !$("begriff").hidden) schliessen(); });

  /* ---------- Optionale KI-Erklärung über den eigenen Proxy ---------- */
  const kiBereit = KI_ENDPUNKT ? fetch(KI_ENDPUNKT).then(r => r.json()).then(j => j.bereit === true).catch(() => false) : Promise.resolve(false);
  const kiAnbinden = (id, daten, hinweis) => {
    const box = $(id), knopf = box.querySelector("button"), feld = box.querySelector(".kiantwort");
    let anfrage = null;
    // Der Knopf erscheint erst, wenn der Server meldet, dass der Schlüssel eingerichtet ist.
    kiBereit.then(ja => { box.hidden = !ja; });
    knopf.addEventListener("click", async () => {
      const eigene = anfrage = new AbortController();
      knopf.disabled = true; feld.textContent = "Erklärung wird erstellt …";
      try {
        const r = await fetch(KI_ENDPUNKT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(daten()), signal: eigene.signal });
        if (!r.ok) throw new Error(r.status);
        const { text } = await r.json();
        if (anfrage === eigene) feld.textContent = `Von einer KI erstellt, nicht redaktionell geprüft. Massgebend ist ${hinweis}.\n\n` + text;
      } catch {
        if (anfrage === eigene) feld.textContent = `Die Erklärung ist gerade nicht verfügbar. Vollständig ist ${hinweis}.`;
      } finally { if (anfrage === eigene) knopf.disabled = false; }
    });
    return { leeren: () => { anfrage?.abort(); anfrage = null; feld.textContent = ""; knopf.disabled = false; } };
  };

  /* ---------- Wirkung auf Bund, Kantone und Gemeinden ---------- */
  const quadrat = (stufe, name = "") => `<i class="qd s${stufe ?? "x"}"${name ? ` title="${esc(name)}: ${stufe === null ? "nicht geprüft" : `Stufe ${stufe}, ${STUFEN[stufe].n}`}"` : ""}>${stufe ?? "?"}</i>`;
  const zellwerte = (w, s) => [...w.r[s.id].flatMap(([stufe, ids]) => ids.map(id => [stufe, w.v[id]])).sort((a, b) => b[0] - a[0]), ...w.offen.map(id => [null, w.v[id]])];
  const zellenwahl = { stelle: "volk", werk: "paket" };

  const zeichneZelle = () => {
    const s = STELLEN.find(x => x.id === zellenwahl.stelle), w = WERKE.find(x => x.id === zellenwahl.werk);
    document.querySelectorAll("#matrix button").forEach(b => b.setAttribute("aria-pressed", b.dataset.s === s.id && b.dataset.w === w.id));
    $("zelle").innerHTML = `<h3>${esc(s.n)}, ${esc(w.n)}</h3><p>${esc(s.f)}</p><ul>${w.r[s.id].map(([stufe, ids, t, norm]) => `<li>${quadrat(stufe)}<div><strong>${STUFEN[stufe].n}: ${esc(ids.map(id => w.v[id]).join(", "))}</strong><p>${esc(t)}</p><span class="klein">${esc(norm)}</span></div></li>`).join("")}</ul>
      ${w.offenGrund ? `<p class="klein">${esc(w.offenGrund)}</p>` : ""}${w.ganz ? `<p class="klein">${esc(w.ganz)}</p>` : ""}
      <details><summary>Quellen</summary>${quelle(w.q)}</details>`;
  };

  $("stufen").innerHTML = STUFEN.map((s, i) => `<div>${quadrat(i)}<p><strong>${s.n}</strong><br>${s.t}</p></div>`).join("");
  $("matrix").innerHTML = `<div class="mk"></div>${WERKE.map(w => `<div class="mk"><strong>${w.n}</strong><span class="klein">${w.z}</span></div>`).join("")}`
    + STELLEN.map((s, i) => {
      const neu = s.ebene !== STELLEN[i - 1]?.ebene;
      return `<div class="ms${neu ? " neu" : ""}">${neu ? `<span class="ebene">${s.ebene}</span>` : ""}<strong>${s.n}</strong><span class="klein">${s.f}</span></div>` + WERKE.map(w => {
        const werte = zellwerte(w, s), zahl = n => werte.filter(x => x[0] === n).length;
        const text = [3, 2, 1, 0].filter(zahl).map(n => `${zahl(n)} mal ${STUFEN[n].n}`).join(", ") + (zahl(null) ? `, ${zahl(null)} nicht geprüft` : "");
        return `<button type="button" class="mz${neu ? " neu" : ""}" data-s="${s.id}" data-w="${w.id}" aria-label="${s.n}, ${w.n}: ${text}"><span class="mw">${w.n}</span><span class="qds">${werte.map(x => quadrat(...x)).join("")}</span></button>`;
      }).join("");
    }).join("")
    + `<div class="ms neu"><strong>Kündigung</strong><span class="klein">Was hängt aneinander?</span></div>${WERKE.map(w => `<div class="mt neu"><span class="mw">${w.n}</span>${esc(w.ende)} <span class="klein">${esc(w.endeNorm)}</span></div>`).join("")}`;
  $("matrix").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    zellenwahl.stelle = b.dataset.s; zellenwahl.werk = b.dataset.w; zeichneZelle();
    $("zelle").scrollIntoView({ block: "nearest" });
  });

  /* ---------- Ein Fall, vier Vertragswerke ---------- */
  let fall = FAELLE[0];
  const bahnen = Object.keys(EBENEN);
  // Bahnbild: eine Zeile je Ebene, ein nummerierter Punkt je Schritt, am Schluss das Ergebnis.
  const bahnbild = (schritte, stufe) => {
    const y = e => 20 + bahnen.indexOf(e) * 34, x = i => 92 + i * 44, letzter = schritte.length, ye = y(schritte.at(-1)[0]);
    const punkte = [...schritte.map((s, i) => [x(i), y(s[0])]), [x(letzter), ye]];
    return `<svg viewBox="0 0 300 144" aria-hidden="true">${bahnen.map(e => `<line class="bahnlinie" x1="76" x2="296" y1="${y(e)}" y2="${y(e)}"/><text x="0" y="${y(e) + 4}">${{ eu: "EU, Organe" }[e] || EBENEN[e]}</text>`).join("")}
      <polyline points="${punkte.map(p => p.join()).join(" ")}"/>${schritte.map((s, i) => `<circle cx="${x(i)}" cy="${y(s[0])}" r="12"/><text class="nr" x="${x(i)}" y="${y(s[0]) + 4.5}">${i + 1}</text>`).join("")}
      <rect class="s${stufe}" x="${x(letzter) - 11}" y="${ye - 11}" width="22" height="22"/><text class="nr t${stufe}" x="${x(letzter)}" y="${ye + 4.5}">${stufe}</text></svg>`;
  };
  const zeichneFall = () => {
    document.querySelectorAll("#fallwahl button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === fall.id));
    $("fallbild").innerHTML = WERKE.map(w => {
      const f = fall.w[w.id];
      return `<article><h3>${w.n}</h3><p class="klein">${w.z}</p>${bahnbild(f.s, f.stufe)}<ol>${f.s.map(([e, t, norm]) => `<li><strong>${EBENEN[e]}:</strong> ${esc(t)} <span class="klein">${esc(norm)}</span></li>`).join("")}</ol>
        <p class="ergebnis">${quadrat(f.stufe)}<span><strong>${STUFEN[f.stufe].n}.</strong> ${esc(f.e)}</span></p></article>`;
    }).join("");
    kiFall.leeren();
  };
  const kiFall = kiAnbinden("fallki", () => ({ fall: fall.id }), "die Darstellung oben");
  $("fallwahl").innerHTML = FAELLE.map(f => `<button type="button" data-f="${f.id}">${esc(f.n)}</button>`).join("");
  $("fallwahl").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    fall = FAELLE.find(f => f.id === b.dataset.f); zeichneFall();
  });

  /* ---------- Szenario ---------- */
  const WEICHEN = [
    { id: "bereich", f: "Worum geht es im neuen EU-Rechtsakt?", o: { normal: "Bereich des Abkommens", ausnahme: "Vereinbarte Ausnahme" } },
    { id: "instanz", f: "Wer muss in der Schweiz zustimmen?", o: { volk: "Parlament und Volk", parlament: "Nur das Parlament", bundesrat: "Nur der Bundesrat" } },
    { id: "entscheid", f: "Wie entscheidet die Schweiz?", o: { nein: "Nein", ja: "Ja" } },
    { id: "eugh", f: "Stellt sich eine Auslegungsfrage zu EU-Recht?", o: { ja: "Ja, relevant und notwendig", nein: "Nein" } },
    { id: "spruch", f: "Was entscheidet das Schiedsgericht?", o: { verletzt: "Schweiz verletzt den Vertrag", ok: "Keine Verletzung" } },
    { id: "folge", f: "Was tut die Schweiz danach?", o: { bleibt: "Bleibt beim Nein", folgt: "Übernimmt doch" } },
  ];
  const wahl = { bereich: "normal", instanz: "volk", entscheid: "nein", eugh: "ja", spruch: "verletzt", folge: "bleibt" };

  const ablauf = w => {
    const s = [], plus = (wer, dauer, t, norm, ende) => s.push({ wer, dauer, t, norm, ende });
    plus("EU", "", "Die Kommission bereitet den Rechtsakt vor und zieht Schweizer Sachverständige bei. Bei der Verabschiedung in der EU stimmt die Schweiz nicht mit.", "Art. 4 IP-FZA");
    if (w.bereich === "ausnahme") {
      plus("Ergebnis", "", "Der Rechtsakt fällt unter eine vereinbarte Ausnahme. Es besteht keine Pflicht zur Übernahme.", "Art. 5 Abs. 7 IP-FZA", true);
      return s;
    }
    if (w.instanz === "bundesrat" && w.entscheid === "nein") plus("Gemischter Ausschuss", "", "Der Bundesrat ermächtigt die Schweizer Delegation nicht zur Zustimmung. Es kommt kein Beschluss zustande.", "Art. 5 Abs. 4 IP-FZA, Art. 184 BV");
    else plus("Gemischter Ausschuss", "so rasch wie möglich", "Beide Seiten beschliessen im Einvernehmen, den Rechtsakt ins Abkommen aufzunehmen.", "Art. 5 Abs. 4 IP-FZA");
    if (w.instanz !== "bundesrat") plus("Parlament", "höchstens 2 Jahre", w.instanz === "parlament" && w.entscheid === "nein" ? "Die Bundesversammlung lehnt die Genehmigung ab." : "Die Bundesversammlung genehmigt den Beschluss. Bis das Verfahren abgeschlossen ist, gilt er vorläufig, ausser die Schweiz begründet, warum das nicht möglich ist.", "Art. 166 Abs. 2 BV, Art. 6 Abs. 2 und 3 IP-FZA");
    if (w.instanz === "volk") plus("Volk", "1 Jahr zusätzlich", w.entscheid === "nein" ? "Das Referendum kommt zustande, die Stimmberechtigten sagen Nein. Es zählt das Volksmehr." : "Das Referendum kommt zustande, die Stimmberechtigten sagen Ja. Es zählt das Volksmehr.", "Art. 141 BV, Art. 6 Abs. 2 IP-FZA");
    if (w.entscheid === "ja") { plus("Ergebnis", "", "Der EU-Rechtsakt wird Teil der Schweizer Rechtsordnung.", "Art. 5 Abs. 2 IP-FZA", true); return s; }
    plus("Gemischter Ausschuss", "3 Monate", "Der Rechtsakt gilt in der Schweiz nicht. Die EU sieht die Pflicht zur Übernahme verletzt, beide Seiten suchen eine Lösung und finden keine.", "Art. 10 Abs. 1 und 2 IP-FZA");
    plus("Schiedsgericht", "in der Regel 12 Monate", "Die EU ruft das paritätische Schiedsgericht an.", "Anlage Art. III.8");
    if (w.eugh === "ja") plus("EuGH", "Frist steht still", "Das Schiedsgericht legt die Auslegungsfrage vor. Die Antwort bindet das Schiedsgericht. Vergleichbare Verfahren dauerten 2024 im Schnitt 17,2 Monate.", "Art. 10 Abs. 3 und 4 IP-FZA, Botschaft Ziff. 2.1.6.4");
    if (w.spruch === "ok") { plus("Ergebnis", "", "Das Schiedsgericht stellt keine Verletzung fest. Der Rechtsakt gilt in der Schweiz nicht, Ausgleichsmassnahmen sind unzulässig.", "Art. 10 und 11 IP-FZA", true); return s; }
    plus("Schiedsgericht", "", "Es stellt fest, dass die Schweiz den Vertrag verletzt. Der Rechtsakt gilt dadurch noch nicht. Die Übernahme braucht weiterhin das Schweizer Verfahren.", "Art. 6 Abs. 4 und 5, Art. 10 Abs. 5 IP-FZA");
    if (w.folge === "folgt") { plus("Ergebnis", "", "Die Schweiz entscheidet nochmals in ihrem ordentlichen Verfahren und übernimmt den Rechtsakt.", "Art. 10 Abs. 5 IP-FZA", true); return s; }
    plus("EU", "wirksam nach 3 Monaten", "Sie kündigt Ausgleichsmassnahmen an, möglich auch in einem anderen Binnenmarktabkommen. Ob sie verhältnismässig sind, kann das Schiedsgericht prüfen.", "Art. 11 Abs. 1 und 2 IP-FZA");
    plus("Ergebnis", "", "Der Rechtsakt gilt in der Schweiz nicht. Der Vertrag bleibt in Kraft, die Schweiz trägt die Ausgleichsmassnahmen. Welche das wären, lässt sich nicht vorhersagen.", "Art. 6 Abs. 5 und Art. 11 IP-FZA", true);
    return s;
  };

  // Weichen, die auf dem gewählten Weg nicht erreicht werden, sind gesperrt.
  const gesperrt = (id, w) => id !== "bereich" && w.bereich === "ausnahme"
    || ["eugh", "spruch", "folge"].includes(id) && w.entscheid === "ja"
    || id === "folge" && w.spruch === "ok";

  $("szform").innerHTML = WEICHEN.map(x => `<label for="sz-${x.id}">${x.f}<select id="sz-${x.id}" data-w="${x.id}">${Object.entries(x.o).map(([k, t]) => `<option value="${k}">${t}</option>`).join("")}</select></label>`).join("");

  // Monate je Schritt für die Zeitleiste. Fehlt ein Eintrag, nennt der Vertrag keine Dauer.
  const MONATE = { "höchstens 2 Jahre": 24, "1 Jahr zusätzlich": 12, "3 Monate": 3, "in der Regel 12 Monate": 12, "Frist steht still": 17.2, "wirksam nach 3 Monaten": 3 };
  const zeichneZeit = schritte => {
    const z = schritte.filter(s => MONATE[s.dauer]).map(s => ({ wer: s.wer, m: MONATE[s.dauer] }));
    const total = z.reduce((n, s) => n + s.m, 0); let ab = 0;
    $("szzeit").innerHTML = total ? `<h3>Zeitbedarf: bis zu ${(total / 12).toFixed(1).replace(".", ",")} Jahre</h3>${z.map(s => {
      const zeile = `<div><span>${s.wer}</span><span class="bahn"><i style="margin-left:${ab / total * 100}%;width:${s.m / total * 100}%"></i></span><span>${String(s.m).replace(".", ",")} Mt.</span></div>`; ab += s.m; return zeile;
    }).join("")}<p class="klein">Höchst- und Richtwerte in Monaten. Beim EuGH der Durchschnitt vergleichbarer Verfahren 2024. Schritte ohne Frist fehlen.</p>` : "";
  };

  const zeichneSzenario = () => {
    WEICHEN.forEach(x => { const s = $("sz-" + x.id); s.value = wahl[x.id]; s.disabled = gesperrt(x.id, wahl); });
    $("szschritte").innerHTML = ablauf(wahl).map(s => `<li${s.ende ? ' class="ende"' : ""}><span class="wer">${s.wer}${s.dauer ? `<span class="dauer">${s.dauer}</span>` : ""}</span><span>${s.t}<small>${s.norm}</small></span></li>`).join("");
    zeichneZeit(ablauf(wahl));
    kiSzenario.leeren();
  };
  const kiSzenario = kiAnbinden("ki", () => wahl, "der Ablauf oben");
  $("szform").addEventListener("change", e => { wahl[e.target.dataset.w] = e.target.value; zeichneSzenario(); });
  $("szform").addEventListener("submit", e => e.preventDefault());

  /* ---------- Übrige Abschnitte ---------- */
  $("stand").textContent = STAND;
  $("lagequellen").innerHTML = [["instaEnde", "EDA 2021"], ["srfNR", "SRF"], ["plattformj", "Plattform J"], ["strom", "Cash"], ["politiq", "Politiq"]].map(([k, t]) => `<a href="${esc(Q[k].u)}">${t}</a>`).join(", ") + ".";
  $("staattab").tBodies[0].innerHTML = STAAT.map(z => `<tr><td>${z.a}</td><td data-l="Schweiz">${mitGlossar(z.ch)}<span class="klein">${z.chq}</span></td><td data-l="EU für ihre Mitglieder">${mitGlossar(z.eu)}<span class="klein">${z.euq}</span></td><td data-l="Mit dem Paket">${mitGlossar(z.paket)}</td></tr>`).join("");
  $("modelle").innerHTML = WIRTSCHAFT.modelle.map(m => `<div><h3>${m.wer}</h3><dl><div><dt>BIP 2045</dt><dd>${m.bip}</dd></div><div><dt>BIP pro Kopf 2045</dt><dd>${m.kopf}</dd></div></dl><p>${m.band}.</p>${quelle(m.q)}</div>`).join("");
  $("wirttab").tBodies[0].innerHTML = WIRTSCHAFT.debatte.map(d => `<tr><td>${d.f}</td><td data-l="Befürworter">${d.pro}<span class="klein">${quelle(d.proq)}</span></td><td data-l="Kritiker">${d.con}<span class="klein">${quelle(d.conq)}</span></td></tr>`).join("");
  $("quellenliste").innerHTML = Object.values(Q).map(q => `<li><a href="${esc(q.u)}">${esc(q.t)}</a></li>`).join("");

  zeichneBibliothek();
  zeichneZelle();
  zeichneFall();
  zeichneSzenario();
  ausAdresse();
}
