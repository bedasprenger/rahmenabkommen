# Website auf Swizzonic hochladen

Für ein Webhosting mit cPanel und PHP 7.4 oder neuer. Die Bezeichnungen im cPanel können leicht abweichen.

## 1. Den richtigen Ordner finden

Jede Domain hat einen eigenen Webordner. Im cPanel unter **Domains** steht er in der Spalte «Document Root».

- Einzige oder erste Domain im Konto: meist `public_html`.
- Weitere Domain im selben Konto: ein eigener Ordner, zum Beispiel `public_html/neue-domain.ch` oder `neue-domain.ch`.

**Achtung:** Liegt in `public_html` schon eine andere Website, zum Beispiel migration-schweiz.ch, darf das Paket nicht dorthin. Es würde deren `index.html` und `gemini.php` überschreiben.

## 2. Hochladen

1. Im cPanel den **Dateimanager** öffnen. Unter **Einstellungen** «Versteckte Dateien anzeigen» einschalten, sonst ist `.htaccess` unsichtbar.
2. In den Webordner der neuen Domain wechseln.
3. Gibt es dort schon eine `.htaccess`, sie zuerst herunterladen. Sie kann eigene Umleitungen enthalten.
4. `website.zip` hochladen, **Extrahieren** wählen, danach das ZIP löschen.
5. Website öffnen. Sie funktioniert bereits, die KI-Knöpfe erscheinen erst, wenn der Schlüssel hinterlegt ist (Abschnitt 4).

Erscheint statt der Website eine Warnung zum Zertifikat, im cPanel unter **SSL/TLS Status** ein Zertifikat für die Domain ausstellen.

## 3. Kontaktadresse einsetzen

Im Dateimanager `index.html` mit **Bearbeiten** öffnen, nach `[E-Mail-Adresse einsetzen]` suchen und den Text samt eckigen Klammern ersetzen. Eine Adresse der Domain genügt, zum Beispiel `info@neue-domain.ch`.

## 4. Gemini-Schlüssel hinterlegen

1. Den Schlüssel in [Google AI Studio](https://aistudio.google.com/apikey) erstellen.
2. Im Dateimanager eine Ebene **über** `public_html` wechseln, also in den Ordner, in dem `public_html` selbst liegt.
3. Dort die Datei `gemini_key.txt` anlegen und nur den Schlüssel hineinschreiben.
4. `https://neue-domain.ch/gemini.php` im Browser öffnen. Steht dort `"bereit":true`, ist alles eingerichtet. Sonst nennt die Seite den Grund.
5. Auf der Website bei einem Fall auf **Unterschiede mit Gemini erklären** klicken.

```text
/home/konto/
├── gemini_key.txt            hier, von aussen nicht erreichbar
├── vertrag-verfassung-ki/    legt gemini.php selbst an, speichert die Antworten
└── public_html/              alles hier drin ist öffentlich
```

Liegt dort schon eine `gemini_key.txt` für migration-schweiz.ch, benutzt die neue Website denselben Schlüssel. Es ist nichts weiter nötig. War dieser Schlüssel früher einmal öffentlich abrufbar, sollte er ersetzt sein.

## Kosten und Missbrauch

- Besucher können nur vorgegebene Fälle wählen, keinen freien Text senden. Es gibt 28 verschiedene Anfragen.
- Jede Antwort wird einmal erzeugt und danach aus dem Speicher gezeigt.
- Höchstens 200 neue Anfragen pro Stunde. Der Wert steht oben in `gemini.php`, ebenso das Modell.
- Ein Ausgabenlimit bei Google ist trotzdem sinnvoll.

Um alle Antworten neu erzeugen zu lassen, den Ordner `vertrag-verfassung-ki` löschen.

## Wenn etwas nicht geht

| Anzeige | Ursache |
| :--- | :--- |
| Fehler 500 auf der ganzen Website | Das Hosting lehnt eine Zeile in `.htaccess` ab. Datei umbenennen und das Fehlerprotokoll im cPanel ansehen |
| Endlose Umleitung | Den Block `mod_rewrite` in `.htaccess` löschen und die Umleitung im cPanel unter **Domains** einschalten |
| «Die Erklärung ist gerade nicht verfügbar» | Google hat abgelehnt, meist wegen Schlüssel oder Guthaben. Der Status steht im Fehlerprotokoll |

## Neue Fassung hochladen

Paket neu bauen mit `node hosting/paket.mjs <Zielordner>`, den Inhalt samt `.htaccess` als ZIP packen und wie in Abschnitt 2 hochladen. Danach die Kontaktadresse wieder einsetzen, sie wird mit `index.html` überschrieben.
