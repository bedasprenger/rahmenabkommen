// Wirkung der Verträge auf Bund, Kantone und Gemeinden. Texte und Einstufungen ändern: nur diese Datei bearbeiten.
//
// Die Einstufung ist eine Bewertung der Redaktion nach den Regeln in STUFEN, kein Messwert.
// Jede Einstufung nennt die Bestimmung, auf der sie beruht. Abkommen ohne Prüfung stehen in `offen`.
// Der Server liest diese Datei ebenfalls und gibt Gemini nur die Szenarien daraus.

const STUFEN = [
  { n: "Keine Vorgabe", t: "Das Abkommen richtet an diese Stelle keine eigene Vorgabe." },
  { n: "Rücksicht", t: "Die Stelle muss informieren, beraten oder etwas berücksichtigen, oder sie vollzieht das Abkommen. Weicht sie ab, bleibt es beim Gespräch im Gemischten Ausschuss." },
  { n: "Bindung mit Folge", t: "Eine Pflicht, eine Frist oder ein Massstab gilt. Abweichen bleibt möglich, das Abkommen regelt aber die Folge, zum Beispiel ein Verfahren oder Gegenmassnahmen." },
  { n: "Automatik oder EU-Entscheid", t: "Weicht die Stelle ab, endet das Abkommen von selbst, wenn sich beide Seiten nicht einigen. Oder ein Organ der EU entscheidet in bestimmten Fällen verbindlich an ihrer Stelle." },
];

// Eine Leitfrage pro Stelle, damit alle Abkommen am selben Massstab gemessen werden.
const STELLEN = [
  { id: "volk", ebene: "Bund", n: "Stimmvolk", f: "Was folgt auf ein Nein zu neuem EU-Recht?" },
  { id: "parlament", ebene: "Bund", n: "Parlament", f: "Was folgt, wenn ein Gesetz oder ein Budget vom Abkommen abweicht?" },
  { id: "bundesrat", ebene: "Bund", n: "Bundesrat und Verwaltung", f: "Wer entscheidet beim Vollzug und bei Differenzen?" },
  { id: "gericht", ebene: "Bund", n: "Bundesgericht", f: "Wie stark bindet die Rechtsprechung des EuGH?" },
  { id: "kanton", ebene: "Kanton", n: "Kantone", f: "Was folgt, wenn ein Kanton in seinen Aufgaben abweicht?" },
  { id: "gemeinde", ebene: "Gemeinde", n: "Gemeinden", f: "Was folgt, wenn eine Gemeinde in ihren Aufgaben abweicht?" },
];

const WERKE = [
  {
    id: "b1", n: "Bilaterale I", z: "1999, in Kraft seit 2002", status: "gilt",
    v: { fza: "Personenfreizügigkeit", luft: "Luftverkehr", land: "Landverkehr", agrar: "Landwirtschaft", mra: "Technische Handelshemmnisse", besch: "Öffentliches Beschaffungswesen", fors: "Forschung" },
    offen: ["fors"], offenGrund: "Das Forschungsabkommen von 1999 ist ausgelaufen und hier nicht geprüft.",
    ende: "Wird eines der sieben Abkommen gekündigt, fallen nach sechs Monaten alle sieben weg (Guillotine-Klausel).", endeNorm: "Art. 25 Abs. 4 FZA",
    q: ["b1fza", "b1luft", "b1land", "b1agrar", "b1mra", "b1besch"],
    r: {
      volk: [[2, ["luft"], "Wird ein Beschluss des Gemischten Ausschusses nicht innert zwölf Monaten bestätigt, darf die andere Seite bis zu sechs Monate lang Schutzmassnahmen treffen.", "Art. 22 Abs. 4 und 5, Art. 31 LVA"], [0, ["fza", "land", "agrar", "mra", "besch"], "Keine Pflicht, neues EU-Recht zu übernehmen. Ein Nein hat keine im Abkommen geregelte Folge.", "z. B. Art. 17 und 18 FZA, Art. 52 LandVA"]],
      parlament: [[2, ["luft"], "Eigene Gesetze bleiben möglich, müssen aber gemeldet werden. Ohne Einigung sind befristete Schutzmassnahmen zulässig.", "Art. 22, 23 und 31 LVA"], [2, ["mra"], "Hält eine Seite das Abkommen nicht ein, darf die andere die Anerkennung ganz oder teilweise aussetzen.", "Art. 12 und 19 MRA"], [1, ["fza", "land", "agrar", "besch"], "Gesetzesänderungen werden gemeldet und besprochen. Streit behandelt nur der Gemischte Ausschuss.", "Art. 17 und 19 FZA, Art. 52 und 54 LandVA"]],
      bundesrat: [[3, ["luft"], "Die EU-Organe wenden die Wettbewerbsregeln zwischen der Schweiz und der EU an und kontrollieren Zusammenschlüsse.", "Art. 11 und 18 Abs. 2 LVA"], [2, ["mra"], "Die andere Seite darf die Anwendung bei Verstössen aussetzen.", "Art. 19 MRA"], [1, ["fza", "land", "agrar", "besch"], "Der Gemischte Ausschuss entscheidet nur im Einvernehmen.", "z. B. Art. 14 FZA, Art. 51 LandVA"]],
      gericht: [[3, ["luft"], "Über die Gültigkeit von Entscheiden der EU-Organe urteilt ausschliesslich der EuGH.", "Art. 1 Abs. 2 und Art. 20 LVA"], [1, ["fza"], "Die EuGH-Rechtsprechung bis 1999 ist zu berücksichtigen. Über spätere Urteile wird die Schweiz informiert. Das Bundesgericht folgt ihnen in der Praxis, ausser bei triftigen Gründen.", "Art. 16 Abs. 2 FZA"], [0, ["land", "agrar", "mra", "besch"], "Wir haben keine Bindung an den EuGH gefunden.", "Vertragstexte ohne Anhänge"]],
      kanton: [[2, ["besch"], "Öffentliche Stellen müssen grosse Aufträge ausschreiben. Anbieter können Beschwerde führen, eine unabhängige Behörde in der Schweiz überwacht.", "Art. 3 bis 5 und 8 BeschA"], [1, ["fza"], "Die Kantone vollziehen Aufenthalt und Lohnkontrollen. Eine Sanktion kennt das Abkommen nicht.", "Art. 19 FZA"], [1, ["luft"], "Beihilfen, die den Handel beeinträchtigen, sind unvereinbar. Bei Differenzen berät der Ausschuss.", "Art. 13 und 14 LVA"], [0, ["land", "agrar", "mra"], "Keine eigene Vorgabe an Kantone gefunden.", "Vertragstexte ohne Anhänge"]],
      gemeinde: [[2, ["besch"], "Das Abkommen dehnt die Ausschreibungspflicht ausdrücklich auf Bezirke und Gemeinden aus.", "Art. 2 Abs. 1 BeschA"], [1, ["fza"], "Gemeinden vollziehen je nach Kanton einzelne Aufgaben, etwa die Anmeldung.", "Art. 19 FZA"], [1, ["luft"], "Die Beihilferegel gilt für alle staatlichen Mittel, also auch für kommunale.", "Art. 13 und 14 LVA"], [0, ["land", "agrar", "mra"], "Keine eigene Vorgabe an Gemeinden gefunden.", "Vertragstexte ohne Anhänge"]],
    },
  },
  {
    id: "b2", n: "Bilaterale II", z: "2004", status: "gilt",
    v: { sd: "Schengen und Dublin", betr: "Betrugsbekämpfung", stat: "Statistik", umw: "Umwelt", ruhe: "Ruhegehälter", zins: "Zinsbesteuerung", verarb: "Landwirtschaftliche Verarbeitungsprodukte", media: "Kultur (MEDIA)", bild: "Bildung" },
    offen: ["zins", "verarb", "media", "bild"], offenGrund: "Zinsbesteuerung, Verarbeitungsprodukte, MEDIA und Bildung sind hier nicht geprüft. Die Texte von 2004 lagen nicht vor oder sind ersetzt.",
    ende: "Keine gemeinsame Kündigungsklausel. Nur Schengen und Dublin hängen aneinander.", endeNorm: "Art. 15 Abs. 4 und Art. 17 Abs. 2 SAA",
    q: ["b2schengen", "b2dublin", "b2betrug", "b2statistik", "b2umwelt", "b2ruhe"],
    r: {
      volk: [[3, ["sd"], "Lehnt die Schweiz eine Weiterentwicklung ab, gilt das Schengen-Abkommen als beendet, ausser der Gemischte Ausschuss beschliesst innert 90 Tagen etwas anderes. Bei einem Referendum hat die Schweiz höchstens zwei Jahre Zeit.", "Art. 7 Abs. 2 und 4 SAA, Art. 4 Abs. 6 und 7 DAA"], [0, ["betr", "stat", "umw", "ruhe"], "Keine Pflicht, neues EU-Recht zu übernehmen.", "z. B. Art. 4 Statistikabkommen"]],
      parlament: [[3, ["sd"], "Übernimmt das Parlament eine Weiterentwicklung nicht fristgerecht, gilt das Abkommen als beendet.", "Art. 7 Abs. 4 SAA"], [1, ["betr", "stat", "umw"], "Neue Regeln werden gemeldet oder im Ausschuss besprochen.", "Art. 40 BBA, Art. 4 Statistikabkommen, Art. 16 Umweltabkommen"], [0, ["ruhe"], "Nur eine Steuerbefreiung, kein Verfahren für neues Recht.", "Art. 2 Ruhegehälterabkommen"]],
      bundesrat: [[3, ["sd"], "Der Bundesrat muss innert 30 Tagen melden, ob die Schweiz einen Rechtsakt akzeptiert. Bleibt die Meldung aus, läuft das Beendigungsverfahren.", "Art. 7 Abs. 2 und 4 SAA"], [1, ["betr", "stat", "umw"], "Der Gemischte Ausschuss entscheidet im Einvernehmen.", "Art. 39 BBA, Art. 3 Statistikabkommen, Art. 16 Umweltabkommen"], [0, ["ruhe"], "Kein gemeinsamer Ausschuss.", "Ruhegehälterabkommen"]],
      gericht: [[3, ["sd"], "Weicht die Schweizer Rechtsprechung wesentlich vom EuGH ab und findet der Ausschuss keine Lösung, gilt das Abkommen als beendet.", "Art. 8 bis 10 SAA, Art. 5 bis 7 DAA"], [0, ["betr", "stat", "umw", "ruhe"], "Wir haben keine Bindung an den EuGH gefunden.", "Vertragstexte ohne Anhänge"]],
      kanton: [[3, ["sd"], "Auch eine wesentliche Abweichung der Schweizer Behörden bei der Anwendung kann das Beendigungsverfahren auslösen. Das betrifft etwa die Kantonspolizei.", "Art. 9 Abs. 2 und Art. 10 SAA"], [0, ["betr", "stat", "umw", "ruhe"], "Keine eigene Vorgabe an Kantone gefunden.", "Vertragstexte ohne Anhänge"]],
      gemeinde: [[0, ["sd", "betr", "stat", "umw", "ruhe"], "Keine eigene Vorgabe an Gemeinden gefunden. Wo eine Gemeinde Schengen-Recht vollzieht, gilt dasselbe wie für die Kantone.", "Vertragstexte ohne Anhänge"]],
    },
  },
  {
    id: "insta", n: "Entwurf 2018", z: "Rahmenabkommen, nicht unterzeichnet", status: "gescheitert",
    v: { fza: "Personenfreizügigkeit", luft: "Luftverkehr", land: "Landverkehr", agrar: "Landwirtschaft", mra: "Technische Handelshemmnisse" },
    offen: [], ganz: "Der Entwurf hätte diese fünf Abkommen überlagert, dazu künftige Marktzugangsabkommen. Grundlage ist eine inoffizielle Übersetzung.",
    ende: "Eine Kündigung des Rahmenabkommens hätte auch die fünf Abkommen beendet, ausser beide Seiten einigen sich auf eine Fortführung («Super-Guillotine»).", endeNorm: "Art. 22 Abs. 2 InstA",
    q: ["insta"],
    r: {
      volk: [[2, ["fza", "luft", "land", "agrar", "mra"], "Pflicht zur Übernahme innert höchstens zwei Jahren, mit Referendum drei. Bei einem Nein Streitbeilegung und mögliche Ausgleichsmassnahmen.", "Art. 5, 10, 13 und 14 InstA"]],
      parlament: [[2, ["fza", "luft", "land", "agrar", "mra"], "Dieselbe Pflicht und dieselben Fristen.", "Art. 5, 10, 13 und 14 InstA"]],
      bundesrat: [[3, ["luft"], "Die bestehenden Befugnisse der EU-Organe im Luftverkehr wären geblieben.", "Art. 7 InstA, Art. 11 LVA"], [2, ["fza", "land", "agrar", "mra"], "Bei Streit hätte jede Seite ein Schiedsgericht anrufen können.", "Art. 10 InstA"]],
      gericht: [[3, ["luft"], "Die ausschliessliche Zuständigkeit des EuGH für Entscheide der EU-Organe wäre geblieben.", "Art. 20 LVA"], [2, ["fza", "land", "agrar", "mra"], "Unionsrechtliche Begriffe hätten nach der gesamten EuGH-Rechtsprechung ausgelegt werden müssen.", "Art. 4 Abs. 2 InstA"]],
      kanton: [[2, ["fza"], "Der kantonale Vollzug wäre dem Schiedsverfahren unterstanden.", "Art. 7 und 10 InstA"], [2, ["luft"], "Beihilfen hätten vorab gemeldet und von einer unabhängigen Behörde bewilligt werden müssen.", "Art. 8A bis 8C InstA"], [0, ["land", "agrar", "mra"], "Keine eigene Vorgabe an Kantone gefunden.", "InstA"]],
      gemeinde: [[2, ["fza"], "Wie bei den Kantonen, soweit Gemeinden vollziehen.", "Art. 7 und 10 InstA"], [2, ["luft"], "Die Beihilferegeln hätten auch kommunale Mittel erfasst.", "Art. 8A und 8B InstA"], [0, ["land", "agrar", "mra"], "Keine eigene Vorgabe an Gemeinden gefunden.", "InstA"]],
    },
  },
  {
    id: "paket", n: "Paket 2026", z: "Bilaterale III, nicht in Kraft", status: "hängig",
    v: { fza: "Personenfreizügigkeit", luft: "Luftverkehr", land: "Landverkehr", mra: "Technische Handelshemmnisse", strom: "Strom", lms: "Lebensmittelsicherheit", ges: "Gesundheit", agrar: "Landwirtschaft (Agrarteil)", koh: "Schweizer Beitrag", prog: "EU-Programme", raum: "Weltraumagentur", parl: "Parlamentarische Zusammenarbeit" },
    offen: [], ganz: "Das Paket ersetzt die Bilateralen nicht. Schengen, Dublin und das Beschaffungsabkommen gelten daneben weiter, das Paket enthält dazu kein Protokoll.",
    ende: "Die Guillotine-Klausel der sieben Abkommen von 1999 bleibt. Laut Bundesrat kommt keine neue Verknüpfung dazu, ausser bei der Lebensmittelsicherheit.", endeNorm: "Botschaft Ziff. 2.1.1",
    q: ["ipfza", "aepfza", "beihilfe", "paketDe"],
    r: {
      volk: [[2, ["fza", "luft", "land", "mra", "strom", "lms", "ges"], "Pflicht zur Übernahme innert höchstens zwei Jahren, mit Referendum drei. Bei einem Nein Schiedsgericht und mögliche Ausgleichsmassnahmen. Das Abkommen bleibt bestehen.", "Art. 5, 6, 10 und 11 IP-FZA, sinngemäss in den übrigen sechs"], [0, ["agrar", "koh", "prog", "raum", "parl"], "Keine Pflicht, neues EU-Recht zu übernehmen.", "BBl 2026 3154 bis 3157 und 3165"]],
      parlament: [[2, ["fza", "luft", "land", "mra", "strom", "ges"], "Pflicht zur Übernahme mit Fristen, bei Abweichung Schiedsgericht und mögliche Ausgleichsmassnahmen.", "Art. 5, 6, 10 und 11 IP-FZA, sinngemäss in den übrigen"], [2, ["lms"], "Zusätzlich gelten Ausführungsvorschriften der EU vorübergehend schon vor dem Beschluss des Ausschusses. Kann die Schweiz sie nicht anwenden, muss sie das begründen, und die EU darf Massnahmen treffen.", "Art. 13 bis 15, 20 und 21 Lebensmittelprotokoll"], [2, ["agrar", "koh"], "Schiedsgericht und Ausgleichsmassnahmen, aber keine Pflicht zu neuem EU-Recht und keine Rolle des EuGH.", "Art. 7a und 7b Agrarabkommen (neu), Art. 16 und 17 Beitragsabkommen"], [2, ["prog"], "Zahlt die Schweiz ihren Beitrag nicht, kann die EU die Teilnahme aussetzen.", "Art. 19 Programmabkommen"], [1, ["raum", "parl"], "Beratung im Ausschuss. Neu gibt es einen gemeinsamen Ausschuss von Bundesversammlung und Europäischem Parlament.", "Art. 12 und 13 EUSPA-Abkommen, Art. 1 bis 4 Parlamentsprotokoll"]],
      bundesrat: [[3, ["luft"], "Die EU-Organe behalten ihre Befugnisse im Wettbewerbsrecht des Luftverkehrs.", "Art. 11 LVA, von Art. 2 IP-LVA nicht aufgehoben"], [3, ["strom"], "Die EU-Agentur ACER darf in bestimmten Fragen Entscheide treffen, die die Schweiz betreffen. Sie hört vorher die Schweizer Behörde an.", "Anhang I Stromabkommen, zu Verordnung (EU) 2019/942"], [3, ["prog", "raum"], "Zahlungsentscheide der EU gegen Teilnehmende sind in der Schweiz direkt vollstreckbar.", "Art. 14 Programmabkommen, Anhang III Art. 7 EUSPA-Abkommen"], [2, ["fza", "land", "mra", "lms", "ges", "agrar", "koh"], "Der Ausschuss entscheidet im Einvernehmen. Bei Streit kann jede Seite ein Schiedsgericht anrufen.", "Art. 10 IP-FZA, sinngemäss in den übrigen"], [0, ["parl"], "Betrifft nur die Parlamente.", "Parlamentsprotokoll"]],
      gericht: [[3, ["luft"], "Über Entscheide der EU-Organe urteilt weiterhin ausschliesslich der EuGH.", "Art. 20 LVA, von Art. 2 IP-LVA nicht aufgehoben"], [3, ["prog", "raum"], "Schweizer Gerichte prüfen vollstreckbare Zahlungsentscheide der EU nicht inhaltlich. Zuständig ist der EuGH.", "Art. 14 Programmabkommen, Anhang III Art. 7 EUSPA-Abkommen"], [2, ["fza", "land", "mra", "strom", "lms", "ges"], "EU-Recht und unionsrechtliche Begriffe sind nach der gesamten EuGH-Rechtsprechung auszulegen. Das Bundesgericht muss dem EuGH keine Fragen vorlegen.", "Art. 7 Abs. 2 IP-FZA, sinngemäss in den übrigen"], [0, ["agrar", "koh", "parl"], "Keine Bindung an den EuGH.", "BBl 2026 3154, 3157 und 3165"]],
      kanton: [[2, ["fza"], "Kantonaler Vollzug unter Schiedsverfahren. Neu gleiche Studiengebühren an öffentlichen Hochschulen.", "Art. 7b FZA (neu), Art. 10 und 11 IP-FZA"], [2, ["luft", "land", "strom"], "Geplante Beihilfen sind vorab anzumelden. Unzulässige Beihilfen können vor Gericht angefochten und zurückgefordert werden.", "Art. 3 und 4 der Beihilfeprotokolle, Art. 13 und 14 Stromabkommen"], [2, ["lms"], "Die kantonalen Kontrollorgane wenden in Teilen direkt EU-Recht an.", "Lebensmittelprotokoll, Botschaft Ziff. 2.12"], [2, ["ges"], "Meldepflichten und Überwachung von Krankheiten werden ausgeweitet.", "Art. 6, 15 und 16 Gesundheitsabkommen, Botschaft Ziff. 2.13.8.2"], [0, ["mra", "agrar", "koh", "prog", "raum", "parl"], "Keine eigene Vorgabe an Kantone gefunden.", "zu MRA: Botschaft Ziff. 2.4.8.2"]],
      gemeinde: [[2, ["luft", "land", "strom"], "Die Regeln für Beihilfen gelten auch für kommunale Mittel.", "Art. 3 und 4 der Beihilfeprotokolle, Art. 13 und 14 Stromabkommen"], [2, ["fza"], "Wie bei den Kantonen, soweit Gemeinden vollziehen.", "Art. 10 und 11 IP-FZA"], [0, ["mra", "lms", "ges", "agrar", "koh", "prog", "raum", "parl"], "Keine eigene Vorgabe an Gemeinden gefunden.", "Vertragstexte ohne Anhänge"]],
    },
  },
];

// Szenarien: ein Vorgang, vier Vertragswerke. Schritte: [Ebene, Text, Grundlage]. Der letzte Eintrag ist das Ergebnis.
const EBENEN = { eu: "EU und gemeinsame Organe", bund: "Bund", kanton: "Kanton", gemeinde: "Gemeinde" };

const FAELLE = [
  { id: "volksnein", n: "Das Volk lehnt neues EU-Recht ab", start: "bund", w: {
    b1: { s: [["eu", "Die EU ändert ihr Recht und informiert die Schweiz.", "Art. 17 FZA"], ["bund", "Die Schweiz ist nicht zur Übernahme verpflichtet. Das Volk sagt Nein.", "Art. 18 FZA"], ["eu", "Der Gemischte Ausschuss tauscht sich über die Folgen aus.", "Art. 17 Abs. 2 FZA"]], e: "Das Abkommen gilt unverändert weiter. Die Rechtslagen können sich auseinanderentwickeln.", stufe: 0 },
    b2: { s: [["eu", "Die EU meldet der Schweiz eine Weiterentwicklung von Schengen.", "Art. 7 Abs. 2 SAA"], ["bund", "Der Bundesrat antwortet innert 30 Tagen. Das Referendum kommt zustande, das Volk sagt Nein.", "Art. 7 Abs. 2 SAA"], ["eu", "Der Gemischte Ausschuss hat 90 Tage, um die Fortsetzung zu beschliessen.", "Art. 7 Abs. 4 SAA"]], e: "Ohne Einigung endet das Abkommen drei Monate später von selbst.", stufe: 3 },
    insta: { s: [["eu", "Der Ausschuss beschliesst die Übernahme.", "Art. 13 InstA"], ["bund", "Das Volk sagt Nein.", "Art. 14 InstA"], ["eu", "Ein Schiedsgericht stellt eine Verletzung fest, wenn nötig nach Anfrage beim EuGH.", "Art. 10 InstA"]], e: "Ausgleichsmassnahmen bis zur Suspendierung des betroffenen Abkommens wären möglich gewesen.", stufe: 2 },
    paket: { s: [["eu", "Der Ausschuss beschliesst die Übernahme.", "Art. 5 Abs. 4 IP-FZA"], ["bund", "Das Volk sagt Nein. Die Frist beträgt mit Referendum höchstens drei Jahre.", "Art. 6 Abs. 2 IP-FZA"], ["eu", "Ein Schiedsgericht stellt eine Verletzung fest, wenn nötig nach Anfrage beim EuGH.", "Art. 10 IP-FZA"]], e: "Das Abkommen bleibt. Die EU darf verhältnismässige Ausgleichsmassnahmen ergreifen, auch in anderen Binnenmarktabkommen.", stufe: 2 },
  } },
  { id: "urteil", n: "Das Bundesgericht weicht vom EuGH ab", start: "bund", w: {
    b1: { s: [["bund", "Das Bundesgericht folgt einem neuen EuGH-Urteil zur Freizügigkeit aus triftigen Gründen nicht.", "Art. 16 Abs. 2 FZA"], ["eu", "Der Gemischte Ausschuss kann die Auswirkungen besprechen.", "Art. 16 Abs. 2 und Art. 17 FZA"]], e: "Das Urteil bleibt bestehen. Eine Sanktion sieht das Abkommen nicht vor.", stufe: 1 },
    b2: { s: [["bund", "Schweizer Gerichte legen eine Schengen-Regel wesentlich anders aus als der EuGH.", "Art. 9 SAA"], ["eu", "Der Gemischte Ausschuss sucht zwei Monate eine einheitliche Auslegung.", "Art. 9 Abs. 2 SAA"], ["eu", "Danach läuft das Streitverfahren mit Fristen von 90 und 30 Tagen.", "Art. 10 SAA"]], e: "Ohne Einigung endet das Abkommen sechs Monate später. Laut Bundesrat kam das noch nie vor.", stufe: 3 },
    insta: { s: [["bund", "Das Bundesgericht folgt dem EuGH bei einem unionsrechtlichen Begriff nicht.", "Art. 4 InstA"], ["eu", "Die EU ruft nach drei Monaten ein Schiedsgericht an, dieses befragt den EuGH.", "Art. 10 InstA"]], e: "Der Schiedsspruch hebt das Urteil nicht auf. Setzt die Schweiz ihn nicht um, wären Ausgleichsmassnahmen möglich gewesen.", stufe: 2 },
    paket: { s: [["bund", "Das Bundesgericht folgt dem EuGH bei einem unionsrechtlichen Begriff nicht.", "Art. 7 Abs. 2 IP-FZA"], ["eu", "Die EU ruft nach drei Monaten ein Schiedsgericht an, dieses befragt den EuGH.", "Art. 10 IP-FZA"], ["bund", "Die Schweiz muss den Schiedsspruch nach Treu und Glauben umsetzen, etwa mit einem Gesetz.", "Art. 10 Abs. 5 IP-FZA"]], e: "Der Schiedsspruch hebt das Urteil nicht auf. Setzt die Schweiz ihn nicht um, sind Ausgleichsmassnahmen möglich.", stufe: 2 },
  } },
  { id: "flughafen", n: "Ein Kanton stützt einen Regionalflughafen", start: "kanton", w: {
    b1: { s: [["kanton", "Der Kanton beschliesst einen Beitrag.", "Art. 13 LVA"], ["bund", "Der Bund informiert die EU über das Verfahren, mit dem er die Regeln prüft.", "Art. 14 LVA"], ["eu", "Auf Verlangen berät der Gemischte Ausschuss.", "Art. 14 LVA"]], e: "Es bleibt bei Prüfung und Gespräch. Eine Pflicht zur Rückforderung nennt das Abkommen nicht.", stufe: 1 },
    b2: { s: [["kanton", "Der Kanton beschliesst einen Beitrag.", "Kantonales Recht"]], e: "Die geprüften Abkommen der Bilateralen II enthalten dazu keine Regel.", stufe: 0 },
    insta: { s: [["kanton", "Der Kanton meldet den Beitrag vorab.", "Art. 8B Abs. 3 InstA"], ["bund", "Eine unabhängige Schweizer Behörde entscheidet verbindlich.", "Art. 8B Abs. 4 InstA"]], e: "Ohne Bewilligung keine Zahlung. Unzulässige Beihilfen wären zurückzufordern gewesen.", stufe: 2 },
    paket: { s: [["kanton", "Der Kanton meldet den Beitrag vorab an.", "Art. 4 Abs. 3 Beihilfeprotokoll Luftverkehr"], ["bund", "Die Schweizer Überwachungsbehörde prüft. Hält sie den Beitrag für unzulässig, zieht sie ihn vor Gericht.", "Art. 4 Abs. 3 Beihilfeprotokoll Luftverkehr"], ["bund", "Schweizer Gerichte entscheiden, zuletzt das Bundesgericht.", "Botschaft Ziff. 2.2"]], e: "Laut Bundesrat bleiben Betriebsbeihilfen an kleine Regionalflughäfen möglich. Unzulässige Beihilfen sind mit Zins zurückzufordern.", stufe: 2 },
  } },
  { id: "gebuehren", n: "Eine kantonale Universität verlangt höhere Gebühren aus der EU", start: "kanton", w: {
    b1: { s: [["kanton", "Die Universität verlangt von Studierenden aus der EU mehr als von inländischen.", "Kantonales Recht"]], e: "Laut Bundesrat ist die Gleichbehandlung bei Studiengebühren neu im Paket. Nach geltendem Abkommen ist der Unterschied möglich.", stufe: 0 },
    b2: { s: [["kanton", "Die Universität verlangt von Studierenden aus der EU mehr.", "Kantonales Recht"]], e: "Die geprüften Abkommen der Bilateralen II enthalten dazu keine Regel.", stufe: 0 },
    insta: { s: [["kanton", "Die Universität verlangt von Studierenden aus der EU mehr.", "Kantonales Recht"]], e: "Wir haben im Entwurf keine Regel zu Studiengebühren gefunden.", stufe: 0 },
    paket: { s: [["bund", "Das geänderte Abkommen verlangt gleiche Gebühren an mehrheitlich öffentlich finanzierten Hochschulen.", "Art. 7b Abs. 2 FZA (neu)"], ["kanton", "Der Kanton muss die Gebühren angleichen. Der Zugang zum Studium bleibt ungeregelt.", "Art. 7b FZA (neu)"], ["eu", "Tut er es nicht, kann die EU ein Schiedsgericht verlangen.", "Art. 10 IP-FZA"]], e: "Die Schweiz haftet gegenüber der EU auch für den Kanton. Ausgleichsmassnahmen wären möglich.", stufe: 2 },
  } },
  { id: "lebensmittel", n: "Die EU erlässt eine neue Vorschrift zu Lebensmitteln", start: "eu", w: {
    b1: { s: [["eu", "Die EU ändert ihre Vorschrift. Der Ausschuss kann die Anhänge anpassen.", "Art. 11 Agrarabkommen"], ["bund", "Der Bund entscheidet, ob er das Schweizer Recht anpasst.", "Art. 6 Agrarabkommen"], ["kanton", "Die Kantone kontrollieren nach Schweizer Recht.", "Schweizer Recht"]], e: "Der Ausschuss entscheidet einvernehmlich. Ohne Einigung bleibt das Schweizer Recht.", stufe: 1 },
    b2: { s: [["eu", "Die EU ändert ihre Vorschrift.", "EU-Recht"]], e: "Die geprüften Abkommen der Bilateralen II enthalten dazu keine Regel.", stufe: 0 },
    insta: { s: [["eu", "Der Ausschuss beschliesst die Übernahme so rasch wie möglich.", "Art. 5 und 13 InstA"], ["bund", "Der Bund passt wenn nötig Gesetze an.", "Art. 14 InstA"], ["kanton", "Die Kantone kontrollieren nach dem angepassten Recht.", "Schweizer Recht"]], e: "Bei Verweigerung wären Schiedsgericht und Ausgleichsmassnahmen möglich gewesen.", stufe: 2 },
    paket: { s: [["eu", "Die EU erlässt eine Ausführungsvorschrift. Sie gilt in der Schweiz vorübergehend ab demselben Tag.", "Art. 15 Abs. 1 Lebensmittelprotokoll"], ["bund", "Der Bund kann die Anwendung ausnahmsweise mit Begründung ablehnen.", "Art. 15 Abs. 2 Lebensmittelprotokoll"], ["kanton", "Die kantonalen Kontrollorgane wenden die neue Regel an.", "Botschaft Ziff. 2.12"], ["eu", "Der Ausschuss beschliesst nachträglich über die definitive Aufnahme.", "Art. 13 Lebensmittelprotokoll"]], e: "Die Vorschrift kann also gelten, bevor der Ausschuss entschieden hat. Bei Ablehnung darf die EU Massnahmen treffen.", stufe: 2 },
  } },
  { id: "bauauftrag", n: "Eine Gemeinde vergibt einen Auftrag nur an lokale Firmen", start: "gemeinde", w: {
    b1: { s: [["gemeinde", "Die Gemeinde vergibt einen grossen Auftrag ohne Ausschreibung an eine lokale Firma.", "Art. 2 und 4 BeschA"], ["kanton", "Eine übergangene Firma führt Beschwerde.", "Art. 5 BeschA"], ["bund", "Eine unabhängige Schweizer Behörde überwacht das Abkommen und kann einschreiten.", "Art. 8 BeschA"]], e: "Entscheiden Schweizer Instanzen. Das gilt nur für Aufträge über den Schwellenwerten.", stufe: 2 },
    b2: { s: [["gemeinde", "Die Gemeinde vergibt den Auftrag.", "Kommunales und kantonales Recht"]], e: "Die geprüften Abkommen der Bilateralen II enthalten dazu keine Regel.", stufe: 0 },
    insta: { s: [["gemeinde", "Die Gemeinde vergibt den Auftrag.", "Art. 2 und 4 BeschA"]], e: "Das Beschaffungsabkommen gehörte nicht zu den fünf erfassten Abkommen. Es hätten weiter die Bilateralen I gegolten, also Stufe 2.", stufe: 0 },
    paket: { s: [["gemeinde", "Die Gemeinde vergibt den Auftrag.", "Art. 2 und 4 BeschA"]], e: "Das Paket enthält kein Protokoll zum Beschaffungsabkommen. Es gelten weiter die Bilateralen I, also Stufe 2.", stufe: 0 },
  } },
];
