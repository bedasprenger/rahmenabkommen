# Vertrag und Verfassung

Konzept und Prototyp für ein Informationsportal zum Paket Schweiz–EU (Bilaterale III) und seinem Vorläufer, dem Institutionellen Rahmenabkommen. Im Zentrum stehen die Vertragsartikel im englischen Wortlaut mit eigener deutscher Übersetzung, neben der Bundesverfassung.

| Pfad | Inhalt |
| :--- | :--- |
| `konzept/01-sitemap-und-wireframes.md` | Sitemap, Wireframes pro Seite, offene Punkte vor einer Veröffentlichung |
| `konzept/02-gegenueberstellungen.md` | Zwei ausgearbeitete Beispiele im vierteiligen Raster |
| `prototyp/` | Eigenständige Seite, `index.html` im Browser öffnen. Kein Build, keine externen Dateien |
| `prototyp/wirkung.js` | Vergleich der vier Vertragswerke: Stufen, Einstufungen mit Bestimmung, Fälle |
| `server/szenario-proxy.mjs` | Optional: Gemini-Erklärung bei Fällen und Szenario, der Schlüssel bleibt auf dem Server |
| `hosting/` | Website für ein Webhosting mit PHP: `ANLEITUNG.md`, `gemini.php`, `.htaccess` und `paket.mjs` zum Bauen |

## Inhalte ändern

Alle Artikel, Thesen, Glossarbegriffe und Quellen stehen in `prototyp/daten.js`. Der Kopf der Datei erklärt die drei Textsorten. Ein neuer Artikel ist ein neuer Eintrag in `ARTIKEL`. Einstufungen und Fälle zum Vergleich der Verträge stehen in `prototyp/wirkung.js`.

## Mit Gemini lokal starten

```sh
GEMINI_API_KEY=... node server/szenario-proxy.mjs
```

Danach läuft das Portal auf http://localhost:8787, und bei den Fällen und im Szenario erscheint je ein Knopf für die Erklärung. Braucht Node 20 oder neuer.

- Der Schlüssel gehört nie in `prototyp/` und nie ins Repository. Dort wäre er für alle sichtbar.
- Der Browser schickt nur die gewählten Weichen oder die Kennung eines Falls, keinen freien Text. Der Server lehnt alles andere ab.
- Jede Kombination wird einmal erzeugt und behalten. `MAX_PRO_STUNDE` begrenzt neue Anfragen (Standard 200), `GEMINI_MODEL` wählt das Modell.
- Liegt die Seite auf einem anderen Server als der Proxy, die Adresse in `KI_ENDPUNKT` oben in `prototyp/app.js` eintragen und `/api/szenario` dorthin weiterleiten.
