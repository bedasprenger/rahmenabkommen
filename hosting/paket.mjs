// Baut das hochladbare Paket: node hosting/paket.mjs <Zielordner>
// Kopiert den Prototyp, schaltet gemini.php ein und schreibt die erlaubten Anfragen als PHP-Datei.
// Die Texte kommen aus szenario-proxy.mjs und wirkung.js, damit es nur eine Quelle gibt.
import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { ERLAUBT, FAELLE, REGELN, REGELN_FALL, fakten, faktenFall } from "../server/szenario-proxy.mjs";

const ziel = process.argv[2];
if (!ziel) throw new Error("Zielordner fehlt");
const hier = n => new URL(n, import.meta.url);
await mkdir(ziel, { recursive: true });

for (const n of ["styles.css", "daten.js", "wirkung.js"]) await copyFile(hier("../prototyp/" + n), `${ziel}/${n}`);
for (const n of ["gemini.php", ".htaccess"]) await copyFile(hier("webordner/" + n), `${ziel}/${n}`);

const ersetze = async (n, alt, neu) => {
  const s = await readFile(hier("../prototyp/" + n), "utf8");
  if (!s.includes(alt)) throw new Error(`${n}: «${alt}» nicht gefunden`);
  await writeFile(`${ziel}/${n}`, s.replace(alt, neu));
};
await ersetze("app.js", 'const KI_ENDPUNKT = "";', 'const KI_ENDPUNKT = "gemini.php";');
await ersetze("index.html", /<meta name="claude:search".*\n/.exec(await readFile(hier("../prototyp/index.html"), "utf8"))[0], "");

const kennungen = {}, fragen = [];
const merke = (kennung, frage) => { if (!fragen.includes(frage)) fragen.push(frage); kennungen[kennung] = fragen.indexOf(frage); };
for (const f of FAELLE) merke("fall:" + f.id, `${REGELN_FALL}\n\nFakten:\n${faktenFall(f.id)}`);
// Reihenfolge der Weichen wie in WEICHEN in gemini.php.
const wege = Object.entries(ERLAUBT).reduce((alle, [k, werte]) => alle.flatMap(w => Object.keys(werte).map(v => ({ ...w, [k]: v }))), [{}]);
for (const w of wege) merke(Object.values(w).join("|"), `${REGELN}\n\nFakten:\n${fakten(w)}`);

const php = s => "'" + s.replace(/[\\']/g, "\\$&") + "'";
await writeFile(`${ziel}/gemini-texte.php`, `<?php
// Automatisch erzeugt von hosting/paket.mjs, nicht von Hand ändern.
return [
'kennungen' => [
${Object.entries(kennungen).map(([k, i]) => `${php(k)} => ${i},`).join("\n")}
],
'fragen' => [
${fragen.map(f => php(f) + ",").join("\n")}
],
];
`);
console.log(`${ziel}: ${Object.keys(kennungen).length} Auswahlen, ${fragen.length} verschiedene Anfragen`);
