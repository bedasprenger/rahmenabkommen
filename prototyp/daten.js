// Inhalte des Portals. Texte ändern: nur diese Datei bearbeiten.
//
// Grundlage der Vertragsartikel ist der englische Text, nicht die deutsche Fassung im Bundesblatt.
//
// Drei Textsorten, strikt getrennt:
//   wortlaut.en            = englischer Vertragstext, wörtlich. Auslassungen als […].
//   wortlaut.de            = eigene Übersetzung aus dem Englischen, nicht amtlich.
//   wortlaut.amtlich / abw = nur bei Abweichung: amtliches Deutsch, wörtlich, und der Unterschied dazu (Redaktion).
//   verfassung             = amtlicher Text der BV, wörtlich.
//   klartext / fall        = Redaktion, nicht rechtsverbindlich.
//   konflikt / vereinbar   = Bewertung Dritter, immer mit Name und Quelle.
// Glossarbegriffe im Text: [[schluessel|angezeigtes Wort]]

const STAND = "28. Dezember 2026";

const Q = {
  ipfza: { t: "Institutional Protocol, free movement of persons (IP-FZA), englischer Vertragstext, Rat der EU, Dok. 15927/25 vom 11. Februar 2026", u: "https://data.consilium.europa.eu/doc/document/ST-15927-2025-INIT/en/pdf" },
  aepfza: { t: "Amending Protocol, free movement of persons (ÄP-FZA), englischer Vertragstext, Rat der EU, Dok. 10566/25 vom 11. Februar 2026", u: "https://data.consilium.europa.eu/doc/document/ST-10566-2025-INIT/en/pdf" },
  beihilfe: { t: "State Aid Protocol, carriage of goods and passengers by rail and road, englischer Vertragstext, Rat der EU, Dok. 15926/25 vom 11. Februar 2026", u: "https://data.consilium.europa.eu/doc/document/ST-15926-2025-INIT/en/pdf" },
  ipfzaDe: { t: "IP-FZA, amtliche deutsche Fassung, BBl 2026 3145", u: "https://www.fedlex.admin.ch/eli/fga/2026/3145/de" },
  aepfzaDe: { t: "ÄP-FZA, amtliche deutsche Fassung, BBl 2026 3144", u: "https://www.fedlex.admin.ch/eli/fga/2026/3144/de" },
  beihilfeDe: { t: "Beihilfeprotokoll Landverkehr, amtliche deutsche Fassung, BBl 2026 3150", u: "https://www.fedlex.admin.ch/eli/fga/2026/3150/de" },
  b1fza: { t: "Freizügigkeitsabkommen 1999 (FZA), SR 0.142.112.681", u: "https://www.fedlex.admin.ch/eli/cc/2002/243/de" },
  b1luft: { t: "Luftverkehrsabkommen 1999 (LVA), SR 0.748.127.192.68", u: "https://www.fedlex.admin.ch/eli/cc/2002/258/de" },
  b1land: { t: "Landverkehrsabkommen 1999 (LandVA), SR 0.740.72", u: "https://www.fedlex.admin.ch/eli/cc/2002/257/de" },
  b1agrar: { t: "Agrarabkommen 1999, SR 0.916.026.81", u: "https://www.fedlex.admin.ch/eli/cc/2002/323/de" },
  b1mra: { t: "Abkommen über Konformitätsbewertungen 1999 (MRA), SR 0.946.526.81", u: "https://www.fedlex.admin.ch/eli/cc/2002/276/de" },
  b1besch: { t: "Beschaffungsabkommen 1999 (BeschA), SR 0.172.052.68", u: "https://www.fedlex.admin.ch/eli/cc/2002/296/de" },
  b2schengen: { t: "Schengen-Assoziierungsabkommen 2004 (SAA), SR 0.362.31", u: "https://www.fedlex.admin.ch/eli/cc/2008/113/de" },
  b2dublin: { t: "Dublin-Assoziierungsabkommen 2004 (DAA), SR 0.142.392.68", u: "https://www.fedlex.admin.ch/eli/cc/2008/115/de" },
  b2betrug: { t: "Betrugsbekämpfungsabkommen 2004 (BBA), SR 0.351.926.81", u: "https://www.fedlex.admin.ch/eli/cc/2009/211/de" },
  b2statistik: { t: "Statistikabkommen 2004, SR 0.431.026.81", u: "https://www.fedlex.admin.ch/eli/cc/2006/866/de" },
  b2umwelt: { t: "Umweltabkommen 2004, SR 0.814.092.681", u: "https://www.fedlex.admin.ch/eli/cc/2006/197/de" },
  b2ruhe: { t: "Ruhegehälterabkommen 2004, SR 0.672.926.81", u: "https://www.fedlex.admin.ch/eli/cc/2005/359/de" },
  paketDe: { t: "Übrige Abkommen des Pakets, amtliche deutsche Fassung, BBl 2026 3144 bis 3165", u: "https://www.fedlex.admin.ch/eli/fga/2026/3144/de" },
  bv: { t: "Bundesverfassung, SR 101", u: "https://www.fedlex.admin.ch/eli/cc/1999/404/de" },
  botschaft: { t: "Bundesrat, Botschaft zum Paket Schweiz–EU vom 13. März 2026, BBl 2026 3142", u: "https://www.fedlex.admin.ch/eli/fga/2026/3142/de" },
  brAug: { t: "Bundesrat, Medienmitteilung vom 12. August 2026", u: "https://www.admin.ch/de/newnsb/RGXBxhwg1XgQNouQ96sHx" },
  faktBeihilfe: { t: "Bundesrat, Faktenblatt Staatliche Beihilfen, 13. März 2026", u: "https://www.europa.eda.admin.ch/dam/de/sd-web/rPPvQ7VAvsAV/02%20Faktenblatt%20Staatliche%20Beihilfen_DE%20.pdf" },
  insta: { t: "Institutionelles Abkommen, Entwurf 2018 (inoffizielle deutsche Übersetzung, Ablage bei der AUNS)", u: "https://auns.ch/content/uploads/2021/04/InstA_Text-Abkommen_dt.pdf" },
  instaEnde: { t: "EDA: Das Institutionelle Abkommen Schweiz–EU wird nicht abgeschlossen", u: "https://www.eda.admin.ch/de/das-institutionelle-abkommen-schweiz-eu-wird-nicht-abgeschlossen" },
  richli: { t: "Paul Richli, Rechtsgutachten im Auftrag des IWP, 9. April 2026", u: "https://www.iwp.swiss/uploads/media/Publikationen/wp-27565-Richli_Rechtsgutachten_IWP.pdf" },
  glaser: { t: "Besprechung von Andreas Glaser, Die Volksabstimmung über das Paket Schweiz–EU (ZSR Beiheft 69, 2025)", u: "https://europa-magazin.ch/articles/die-volksabstimmung-uber-das-paket-schweiz-eu" },
  anhoerung: { t: "SRF, Öffentliche Anhörung zum Ständemehr, 27. März 2026", u: "https://www.srf.ch/news/schweiz/oeffentliche-anhoerung-staendemehr-fuer-vertraege-mit-eu-seltenes-politschauspiel-in-bern" },
  zehn: { t: "Watson, Zehn Rechtsprofessuren im Jusletter, 19. Mai 2026", u: "https://www.watson.ch/schweiz/justiz/508649158-eu-vertraege-rechtsgelehrte-widersprechen-den-argumenten-des-staenderats" },
  svp: { t: "SVP, Vernehmlassungsantwort, 31. Oktober 2025", u: "https://www.svp.ch/wp-content/uploads/251031-Paket-CH-EU-Vernehmlassungsantwort-SVP-Schweiz.pdf" },
  sgb: { t: "Schweizerischer Gewerkschaftsbund, Vernehmlassungsantwort, Oktober 2025", u: "https://www.sgb.ch/fileadmin/redaktion/docs/consultations/2025/251022_DL_VL_Europapaket.pdf" },
  strahm: { t: "Rudolf Strahm, Sichtweisen Schweiz, 23. Oktober 2026", u: "https://sichtweisenschweiz.ch/gesellschaft/bedeuten-die-vertraege-der-bilateralen-iii-einen-durchgriff-auf-die-bundesverfassung/" },
  seco: { t: "Margaux Schneider (SECO), Die Volkswirtschaft, 1. Juli 2026", u: "https://dievolkswirtschaft.ch/de/2026/07/bilaterale-iii-darf-der-staat-einzelne-unternehmen-weiter-unterstuetzen/" },
  ecoplan: { t: "Ecoplan, Volkswirtschaftliche Auswirkungen eines Wegfalls der Bilateralen I, 2025 (im Auftrag des Bundes)", u: "https://www.europa.eda.admin.ch/dam/de/sd-web/9RxaeLfX0t69/Ecoplan-Volkswirtschaftliche-Auswirkungen-eines-Wegfalls-der-Bilateralen-I.pdf" },
  swissecon: { t: "Swiss Economics, Gutachten im Auftrag von autonomiesuisse, 5. März 2026", u: "https://autonomiesuisse.ch/assets/auswirkungen-vertragspaket-cheu_gutachten-v31.pdf" },
  fragen: { t: "Bundesrat, Fragen und Antworten zum Paket Schweiz–EU", u: "https://www.europa.eda.admin.ch/de/fragen-und-antworten-zum-paket-schweiz-eu" },
  srfNR: { t: "SRF, Nationalrat und Ständemehr, 16. Dezember 2026", u: "https://www.srf.ch/news/schweiz/nationalrat-vs-staenderat-bilaterale-iii-der-kampf-ums-staendemehr-spitzt-sich-zu" },
  plattformj: { t: "Plattform J, Beschlüsse des Nationalrats, 17. Dezember 2026", u: "https://www.plattformj.ch/artikel/249574/" },
  politiq: { t: "Politiq, Chronologie des Ratifizierungsprozesses", u: "https://wiki.politiq.ch/de/bilaterale-iii/ratifizierungsprozess" },
  strom: { t: "Cash, Ständerat lehnt Stromabkommen ab, 8. Dezember 2026", u: "https://www.cash.ch/news/nach-stundenlanger-debatte-standerat-lehnt-stromabkommen-ab-991063" },
  costa: { t: "EuGH, Rechtssache 6/64, Costa/ENEL, Urteil vom 15. Juli 1964", u: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:61964CJ0006" },
  aeuv: { t: "Vertrag über die Arbeitsweise der EU, Art. 267 und 288", u: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:12016E267" },
};

const THEMEN = {
  demokratie: "Direkte Demokratie",
  gericht: "Gerichtsbarkeit",
  foederalismus: "Föderalismus",
  beihilfen: "Staatliche Beihilfen",
  lohnschutz: "Lohnschutz",
  zuwanderung: "Zuwanderung",
};

const GLOSSAR = {
  dynamisch: { w: "Dynamische Rechtsübernahme", en: "dynamic alignment", d: "Die laufende Anpassung eines Abkommens an neues EU-Recht im selben Bereich. Der englische Vertragstext spricht von «dynamic alignment», wörtlich dynamischer Angleichung. Jede Übernahme braucht einen Beschluss, dem beide Seiten zustimmen.", s: "Art. 5 und 10 Abs. 3 IP-FZA", themen: ["demokratie"] },
  relevanz: { w: "Relevanz", d: "Ein EU-Rechtsakt ist nur dann zu übernehmen, wenn er in den Bereich des Abkommens fällt und keine Ausnahme greift. Auch bei der Anrufung des Gerichtshofs zählt Relevanz: Die Auslegungsfrage muss für den Streit relevant und für den Entscheid notwendig sein.", s: "Art. 5 Abs. 1 und 7, Art. 10 Abs. 3 IP-FZA", themen: ["demokratie", "gericht"] },
  ausschuss: { w: "Gemischter Ausschuss", en: "Joint Committee", d: "Gremium aus Vertretungen der Schweiz und der EU. Es entscheidet nur im Einvernehmen. Für die Schweiz führt der Bundesrat das Mandat.", s: "Art. 14 FZA, Art. 184 BV", themen: ["demokratie"] },
  schiedsgericht: { w: "Schiedsgericht", en: "arbitral tribunal", d: "Drei oder fünf Personen. Jede Seite bestellt gleich viele, diese wählen gemeinsam den Vorsitz. Einigen sie sich nicht, bestimmt ihn der Generalsekretär des Ständigen Schiedshofs in Den Haag.", s: "Anlage zum IP-FZA, Art. II.2", themen: ["gericht"] },
  eugh: { w: "Gerichtshof der EU (EuGH)", en: "Court of Justice of the European Union", d: "Oberstes Gericht der EU mit Sitz in Luxemburg. Im Streitverfahren des Pakets legt er EU-Recht aus, wenn das Schiedsgericht ihn anruft. Den Streit selbst entscheidet das Schiedsgericht.", s: "Art. 10 IP-FZA", themen: ["gericht"] },
  ausgleich: { w: "Ausgleichsmassnahmen", en: "compensatory measures", d: "Gegenmassnahmen, wenn eine Seite einen Schiedsspruch nicht umsetzt. Sie müssen verhältnismässig sein, wirken frühestens drei Monate nach der Ankündigung und nicht rückwirkend. Sie dürfen auch ein anderes Binnenmarktabkommen betreffen.", s: "Art. 11 IP-FZA", themen: ["demokratie", "gericht"] },
  begriffe: { w: "Unionsrechtliche Begriffe", en: "concepts of Union law", d: "Rechtsbegriffe, die aus dem EU-Recht stammen und dort eine feste Bedeutung haben, zum Beispiel «Arbeitnehmer». Für sie gilt die Rechtsprechung des EuGH.", s: "Art. 7 Abs. 2 IP-FZA", themen: ["gericht"] },
  fakultativ: { w: "Fakultatives Referendum", d: "Abstimmung, wenn 50 000 Stimmberechtigte oder acht Kantone sie innert 100 Tagen verlangen. Es zählt nur das Volksmehr.", s: "Art. 141 BV", themen: ["demokratie", "foederalismus"] },
  obligatorisch: { w: "Obligatorisches Referendum", d: "Abstimmung, die immer stattfindet. Nötig ist die Mehrheit von Volk und Ständen.", s: "Art. 140 BV", themen: ["demokratie", "foederalismus"] },
  suigeneris: { w: "Referendum sui generis", d: "Obligatorisches Referendum für einen Staatsvertrag, obwohl die Verfassung es nicht ausdrücklich vorsieht. So geschehen 1920 (Völkerbund), 1972 (Freihandelsabkommen) und 1992 (EWR). Ob es heute zulässig oder geboten ist, ist umstritten.", s: "Botschaft Ziff. 4.2.2.1.3", themen: ["demokratie", "foederalismus"] },
  staendemehr: { w: "Ständemehr", d: "Mehrheit der Kantone, in denen das Volk zugestimmt hat. Es gilt zusätzlich zum Volksmehr, etwa bei jeder Verfassungsänderung.", s: "Art. 140 und 142 BV", themen: ["foederalismus", "demokratie"] },
  schubert: { w: "Schubert-Praxis", d: "Hat das Parlament bewusst ein Gesetz erlassen, das einem Staatsvertrag widerspricht, wendet das Bundesgericht ausnahmsweise das Gesetz an. Ob das auch für die Personenfreizügigkeit gilt, ist nicht gefestigt.", s: "Botschaft Ziff. 4.1", themen: ["gericht"] },
  beihilfe: { w: "Staatliche Beihilfe", en: "State aid", d: "Vorteil aus staatlichen Mitteln für bestimmte Unternehmen, der den Wettbewerb verfälschen kann. Beispiele: Subvention, Garantie, Steuererlass.", s: "Art. 3 Beihilfeprotokoll", themen: ["beihilfen"] },
  supranational: { w: "Supranational", d: "Überstaatlich. Unabhängige Organe können mit Mehrheit entscheiden, und ihre Entscheide gelten direkt für Einzelne. Der Beitritt zu einer solchen Gemeinschaft braucht in der Schweiz Volks- und Ständemehr.", s: "Art. 140 Abs. 1 Bst. b BV", themen: ["demokratie", "foederalismus"] },
  nonregression: { w: "Non-Regression", en: "non-regression", d: "Rückschrittsklausel. Neues EU-Entsenderecht wird nicht übernommen, soweit es den vereinbarten Schutz entsandter Arbeitnehmender spürbar schwächen würde.", s: "Art. 5j FZA (neu)", themen: ["lohnschutz"] },
  konkordanz: { w: "Konkordanz", d: "Politische Praxis, die grossen Kräfte an der Regierung zu beteiligen und Kompromisse zu suchen. Sie steht nicht als Regel in der Verfassung.", s: "Politische Praxis", themen: ["demokratie"] },
};

const ARTIKEL = [
  {
    id: "rechtsuebernahme",
    titel: "Dynamische Rechtsübernahme",
    norm: "Art. 5 und 6 IP-FZA",
    frage: "Wer entscheidet, ob neues EU-Recht in der Schweiz gilt?",
    themen: ["demokratie", "foederalismus"],
    vorlaeufer: "Entwurf 2018: Art. 5, 13 und 14 InstA, mit denselben Fristen von zwei Jahren und einem weiteren Jahr bei einem Referendum.",
    wortlaut: [
      { s: "Art. 5 Abs. 1 IP-FZA",
        en: "In order to guarantee legal certainty and the homogeneity of the law in the field related to the internal market in which Switzerland participates by virtue of the Agreement, Switzerland and the Union shall ensure that legal acts of the Union adopted in the field covered by the Agreement are integrated into the Agreement as quickly as possible after their adoption.",
        de: "Um Rechtssicherheit und einheitliches Recht in dem Bereich des Binnenmarkts zu gewährleisten, an dem die Schweiz aufgrund des Abkommens teilnimmt, stellen die Schweiz und die Union sicher, dass Rechtsakte der Union, die im Bereich des Abkommens erlassen werden, nach ihrem Erlass so rasch wie möglich in das Abkommen integriert werden." },
      { s: "Art. 5 Abs. 2 IP-FZA",
        en: "Legal acts of the Union integrated into the Agreement in accordance with paragraph 4 of this Article shall be, by their integration into the Agreement, part of the legal order of Switzerland subject, as the case may be, to the adaptations decided upon by the Joint Committee.",
        de: "Rechtsakte der Union, die nach Absatz 4 dieses Artikels in das Abkommen integriert werden, sind durch ihre Integration in das Abkommen Teil der Rechtsordnung der Schweiz, gegebenenfalls mit den Anpassungen, die der Gemischte Ausschuss beschlossen hat." },
      { s: "Art. 6 Abs. 2 IP-FZA",
        en: "Where the decision referred to in Article 5(4) requires Switzerland to fulfil constitutional obligations in order to become binding, Switzerland shall have a time limit of two years maximum from the date of the information provided for in paragraph 1 of this Article, except where a referendum procedure is launched, in which case that time limit shall be extended by one year.",
        de: "Muss die Schweiz verfassungsrechtliche Pflichten erfüllen, damit der Beschluss nach Artikel 5 Absatz 4 verbindlich wird, so hat sie dafür höchstens zwei Jahre Zeit ab der Mitteilung nach Absatz 1 dieses Artikels. Wird ein Referendumsverfahren eingeleitet, so verlängert sich diese Frist um ein Jahr.",
        amtlich: "im Falle eines Referendums",
        abw: "Englisch knüpft die Verlängerung an den Start des Verfahrens («where a referendum procedure is launched»). Das amtliche Deutsch lässt offen, ab wann ein solcher Fall vorliegt." },
    ],
    wq: "ipfza",
    klartext: [
      "Erlässt die EU neues Recht im Bereich des Abkommens, müssen beide Seiten dafür sorgen, dass es so rasch wie möglich ins Abkommen kommt. Jede Übernahme braucht aber einen eigenen Beschluss (Art. 5 Abs. 4).",
      "Die Übernahme beschliesst der [[ausschuss|Gemischte Ausschuss]], in dem die Schweiz mitentscheidet. Danach gilt der EU-Rechtsakt in der Schweiz direkt, ohne eigenes Schweizer Gesetz.",
      "Braucht es dafür das Parlament, hat die Schweiz höchstens zwei Jahre Zeit, mit Referendum drei. Bis dahin gilt der Beschluss vorläufig, ausser die Schweiz begründet, warum das nicht möglich ist (Art. 6 Abs. 3). Einige Bereiche sind ausgenommen, etwa Teile des Lohnschutzes (Art. 5 Abs. 7).",
    ],
    verfassung: [
      { s: "Art. 141 Abs. 1 Bst. d Ziff. 3 BV", t: "[Dem fakultativen Referendum unterstehen völkerrechtliche Verträge, die] wichtige rechtsetzende Bestimmungen enthalten oder deren Umsetzung den Erlass von Bundesgesetzen erfordert.", b: "Ein Übernahmebeschluss ist eine Vertragsänderung. Erfüllt er diese Kriterien, kann das Referendum ergriffen werden." },
      { s: "Art. 34 Abs. 2 BV", t: "Die Garantie der politischen Rechte schützt die freie Willensbildung und die unverfälschte Stimmabgabe.", b: "Streitpunkt ist, ob mögliche Gegenmassnahmen der EU die Abstimmungsfreiheit berühren." },
      { s: "Art. 140 Abs. 1 Bst. b BV", t: "[Volk und Ständen werden zur Abstimmung unterbreitet:] der Beitritt zu Organisationen für kollektive Sicherheit oder zu supranationalen Gemeinschaften;", b: "Streitpunkt ist, ob das Paket selbst Volk und Stände braucht." },
    ],
    konflikt: [
      { wer: "Paul Richli", rolle: "em. Professor für öffentliches Recht, Gutachten für das IWP", t: "Im Geltungsbereich der Binnenmarktabkommen gehe die Gesetzgebung (Art. 163 BV) der Sache nach auf das Europäische Parlament und den Rat über. Drohende [[ausgleich|Ausgleichsmassnahmen]] verletzten zudem die freie Willensbildung nach Art. 34 Abs. 2 BV (S. 20–23, 30–31).", q: "richli" },
      { wer: "Andreas Glaser", rolle: "Professor für Staatsrecht, Universität Zürich", t: "Ein Ausscheren sei kaum möglich, die Bundesversammlung verliere weitgehend ihre Gesetzgebungsfunktion. Ein [[obligatorisch|obligatorisches Referendum]] sei rechtlich vertretbar.", q: "glaser" },
    ],
    vereinbar: [
      { wer: "Bundesrat", rolle: "Botschaft vom 13. März 2026", t: "Jede Übernahme brauche die Zustimmung der Schweiz und folge den gleichen Regeln wie ein Vertragsabschluss, samt Parlament und Referendum. Die Verfassung müsse nicht angepasst werden (Ziff. 4.2.2.1.2 und 4.2.2.1.3).", q: "botschaft" },
      { wer: "Kantone (KdK)", rolle: "Stellungnahme in der Vernehmlassung", t: "15 Kantone unterstützten das [[fakultativ|fakultative Referendum]], 10 sprachen sich für das obligatorische aus. Die Kantone sind in dieser Frage also selbst geteilt.", q: "botschaft" },
    ],
    fall: {
      titel: "Das Volk lehnt einen neuen EU-Rechtsakt ab",
      schritte: [
        "Die EU ändert eine Richtlinie zur Personenfreizügigkeit. Der Gemischte Ausschuss beschliesst die Übernahme mit Zustimmung der Schweizer Delegation.",
        "Weil ein Bundesgesetz angepasst werden muss, entscheidet das Parlament. Es stimmt zu, das Referendum kommt zustande, das Volk sagt Nein.",
        "Der Beschluss tritt erst in Kraft, wenn die Schweiz den Abschluss ihres Verfahrens meldet (Art. 6 Abs. 4 und 5). Nach einem Nein bleibt diese Meldung aus.",
        "Die EU kann ein [[schiedsgericht|Schiedsgericht]] anrufen. Stellt es eine Vertragsverletzung fest und bleibt die Schweiz beim Nein, darf die EU verhältnismässige Ausgleichsmassnahmen ergreifen.",
      ],
      offen: "Wie stark mögliche Massnahmen vor einer Abstimmung ins Gewicht fallen, weiss heute niemand. Hier trennen sich die beiden Thesen.",
      q: "ipfza", ziff: "Art. 5, 6, 10 und 11",
    },
  },
  {
    id: "streitbeilegung",
    titel: "Streitbeilegung und EuGH",
    norm: "Art. 10 IP-FZA",
    frage: "Wer hat bei einem Streit das letzte Wort?",
    themen: ["gericht"],
    vorlaeufer: "Entwurf 2018: Art. 10 InstA, ebenfalls mit Konsultation, Schiedsgericht und Anrufung des EuGH.",
    wortlaut: [
      { s: "Art. 10 Abs. 2 IP-FZA",
        en: "If the Joint Committee is not able to find a solution to the difficulty referred to in paragraph 1 of this Article within three months of the date on which the difficulty was submitted to it, either of the Contracting Parties may request that an arbitral tribunal settle the dispute in accordance with the rules laid down in the Appendix.",
        de: "Findet der Gemischte Ausschuss innert drei Monaten, nachdem ihm die Schwierigkeit nach Absatz 1 dieses Artikels unterbreitet wurde, keine Lösung, so kann jede Vertragspartei verlangen, dass ein Schiedsgericht den Streit nach den Regeln in der Anlage beilegt." },
      { s: "Art. 10 Abs. 3 IP-FZA",
        en: "Where the dispute raises a question concerning the interpretation or application of a provision referred to in Article 7(2), and if the interpretation of that provision is relevant to the settlement of the dispute and necessary to enable it to decide, the arbitral tribunal shall refer that question to the Court of Justice of the European Union. […]",
        de: "Wirft der Streit eine Frage zur Auslegung oder Anwendung einer Bestimmung nach Artikel 7 Absatz 2 auf und ist deren Auslegung für die Beilegung des Streits relevant und für den Entscheid des Schiedsgerichts notwendig, so muss das Schiedsgericht diese Frage dem Gerichtshof der Europäischen Union vorlegen. […]" },
      { s: "Art. 10 Abs. 4 Bst. a IP-FZA",
        en: "Where the arbitral tribunal refers a question to the Court of Justice of the European Union pursuant to paragraph 3: (a) the ruling of the Court of Justice of the European Union shall be binding on the arbitral tribunal; […]",
        de: "Legt das Schiedsgericht dem Gerichtshof der Europäischen Union eine Frage nach Absatz 3 vor, so gilt: a) Das Urteil des Gerichtshofs ist für das Schiedsgericht bindend. […]" },
    ],
    wq: "ipfza",
    klartext: [
      "Zuerst verhandeln beide Seiten im [[ausschuss|Gemischten Ausschuss]]. Finden sie in drei Monaten keine Lösung, kann jede Seite ein [[schiedsgericht|Schiedsgericht]] verlangen.",
      "Geht es um EU-Recht oder [[begriffe|unionsrechtliche Begriffe]] und ist die Frage für den Entscheid nötig, muss das Schiedsgericht den [[eugh|EuGH]] fragen. Dessen Auslegung ist für das Schiedsgericht verbindlich.",
      "Das Urteil im Streit fällt das Schiedsgericht. Bei Ausnahmen von der Rechtsübernahme entscheidet es ohne den EuGH, solange keine unionsrechtlichen Begriffe berührt sind.",
    ],
    verfassung: [
      { s: "Art. 188 Abs. 1 BV", t: "Das Bundesgericht ist die oberste rechtsprechende Behörde des Bundes.", b: "Das Schiedsgericht entscheidet Streit zwischen der Schweiz und der EU. Private Rechtsfälle bleiben bei den Schweizer Gerichten." },
      { s: "Art. 189 Abs. 1 Bst. b BV", t: "[Das Bundesgericht beurteilt Streitigkeiten wegen Verletzung:] von Völkerrecht;", b: "Das Bundesgericht wendet die Abkommen im Einzelfall an. Streitpunkt ist, wie frei es dabei bleibt." },
      { s: "Art. 190 BV", t: "Bundesgesetze und Völkerrecht sind für das Bundesgericht und die anderen rechtsanwendenden Behörden massgebend.", b: "Übernommenes EU-Recht wird Teil eines Staatsvertrags und ist damit für die Gerichte massgebend." },
    ],
    konflikt: [
      { wer: "Paul Richli", rolle: "em. Professor für öffentliches Recht, Gutachten für das IWP", t: "Schiedsgericht und Bundesgericht müssten der Praxis des EuGH folgen, die Zuständigkeit des Bundesgerichts nach Art. 189 BV werde zurückgedrängt. Der EuGH sei das Organ einer Partei und kein gemeinsames Gericht (S. 27–30).", q: "richli" },
      { wer: "SVP", rolle: "Vernehmlassungsantwort", t: "Der EuGH werde faktisch zur letzten Instanz für die Auslegung, weil das Schiedsgericht ihn bei EU-Begriffen anrufen müsse und an die Antwort gebunden sei (S. 8, 24–25).", q: "svp" },
    ],
    vereinbar: [
      { wer: "Bundesrat", rolle: "Botschaft vom 13. März 2026", t: "Der EuGH lege nur EU-Recht aus und entscheide nie den Streit. Zwischen Bundesgericht und EuGH bestehe keine Hierarchie, das Bundesgericht müsse und dürfe ihm keine Fragen vorlegen (Ziff. 2.1.6.4).", q: "botschaft" },
      { wer: "Astrid Epiney", rolle: "Professorin für Völker- und Europarecht, Universität Freiburg", t: "Das Verfahren lasse der Schweiz den Spielraum, eine EU-Regel bewusst nicht zu übernehmen und dafür verhältnismässige Ausgleichsmassnahmen hinzunehmen.", q: "zehn" },
    ],
    fall: {
      titel: "Streit um Kontrollen bei entsandten Handwerkern",
      schritte: [
        "Die EU hält die Schweizer Kontrollen bei entsandten Handwerkern für zu häufig. Der Gemischte Ausschuss findet in drei Monaten keine Lösung.",
        "Die EU verlangt ein Schiedsgericht. Beide Seiten bestellen gleich viele Schiedsrichter.",
        "Das Schiedsgericht prüft: Geht es nur um die vereinbarte Ausnahme für Kontrollen (Art. 5g FZA)? Dann entscheidet es selbst. Geht es um einen unionsrechtlichen Begriff, den es für den Entscheid klären muss? Dann legt es diese Frage dem EuGH vor.",
        "Der Schiedsspruch ist für beide Seiten endgültig und soll innert zwölf Monaten vorliegen. Während der EuGH prüft, steht die Uhr still.",
      ],
      offen: "Wo die Grenze zwischen einer Ausnahme und einem unionsrechtlichen Begriff verläuft, entscheidet das Schiedsgericht im Einzelfall. Praxis dazu gibt es noch keine.",
      q: "ipfza", ziff: "Art. 10 sowie Anlage Art. II.2, III.8 und IV.2",
    },
  },
  {
    id: "auslegung",
    titel: "Auslegung nach EuGH-Rechtsprechung",
    norm: "Art. 7 IP-FZA",
    frage: "Nach wessen Massstab lesen Schweizer Gerichte das Abkommen?",
    themen: ["gericht"],
    vorlaeufer: "Entwurf 2018: Art. 4 InstA mit demselben Grundsatz.",
    wortlaut: [
      { s: "Art. 7 Abs. 2 IP-FZA",
        en: "The legal acts of the Union to which reference is made in the Agreement and, to the extent that their application involves concepts of Union law, the provisions of the Agreement shall be interpreted and applied in accordance with the case law of the Court of Justice of the European Union, prior or subsequent to the signature of the Agreement.",
        de: "Die Rechtsakte der Union, auf die das Abkommen verweist, sind gemäss der Rechtsprechung des Gerichtshofs der Europäischen Union auszulegen und anzuwenden, ob sie vor oder nach der Unterzeichnung des Abkommens ergangen ist. Dasselbe gilt für die Bestimmungen des Abkommens, soweit ihre Anwendung Begriffe des Unionsrechts betrifft." },
      { s: "Art. 12 Abs. 1 IP-FZA",
        en: "To promote homogeneous interpretation, the Swiss Federal Supreme Court and the Court of Justice of the European Union shall agree on a dialogue and the modalities thereof.",
        de: "Um eine einheitliche Auslegung zu fördern, vereinbaren das Schweizerische Bundesgericht und der Gerichtshof der Europäischen Union einen Dialog und dessen Modalitäten." },
    ],
    wq: "ipfza",
    klartext: [
      "Übernommenes EU-Recht soll in der Schweiz gleich verstanden werden wie in der EU. Massstab ist die Rechtsprechung des [[eugh|EuGH]], auch die künftige.",
      "Das betrifft EU-Rechtsakte im Abkommen und [[begriffe|unionsrechtliche Begriffe]], nicht das übrige Schweizer Recht.",
    ],
    verfassung: [
      { s: "Art. 188 Abs. 1 BV", t: "Das Bundesgericht ist die oberste rechtsprechende Behörde des Bundes.", b: "Es bleibt für die Einzelfälle zuständig, ist aber vertraglich an einen Auslegungsmassstab gebunden." },
      { s: "Art. 190 BV", t: "Bundesgesetze und Völkerrecht sind für das Bundesgericht und die anderen rechtsanwendenden Behörden massgebend.", b: "Der Auslegungsmassstab steht in einem Staatsvertrag und ist damit selbst massgebend." },
    ],
    konflikt: [
      { wer: "Paul Richli", rolle: "em. Professor für öffentliches Recht, Gutachten für das IWP", t: "Die Bindung an die EuGH-Praxis dränge die Rolle des Bundesgerichts zurück und binde die Schweiz ähnlich ein wie einen Mitgliedstaat (S. 27–30, 34).", q: "richli" },
    ],
    vereinbar: [
      { wer: "Bundesrat", rolle: "Botschaft vom 13. März 2026", t: "Der Grundsatz sei nicht neu: Das Bundesgericht berücksichtige neuere EuGH-Urteile schon heute, ausser bei triftigen Gründen. Neu werde daraus eine Pflicht. Der besondere Zweck der Abkommen sei weiterhin zu beachten (Ziff. 2.1.6.3.1).", q: "botschaft" },
    ],
    fall: {
      titel: "Der EuGH ändert seine Praxis",
      schritte: [
        "Der EuGH legt den Begriff «Arbeitnehmer» neu und weiter aus als bisher.",
        "Eine Person klagt in der Schweiz und beruft sich darauf. Zuständig sind Schweizer Gerichte, zuletzt das Bundesgericht.",
        "Heute kann das Bundesgericht aus triftigen Gründen abweichen. Neu verpflichtet der Vertrag dazu, auch dem neueren Urteil zu folgen, soweit der Begriff unionsrechtlich ist.",
      ],
      offen: "Wie viel Raum der besondere Zweck des Abkommens für Abweichungen lässt, müsste die Praxis zeigen.",
      q: ["ipfza", "botschaft"], ziff: "Ziff. 2.1.6.3.1 (zur heutigen Praxis)",
    },
  },
  {
    id: "beihilfen",
    titel: "Staatliche Beihilfen",
    norm: "Art. 3 und 4 Beihilfeprotokoll Landverkehr",
    frage: "Darf ein Kanton ein Unternehmen noch frei unterstützen?",
    themen: ["beihilfen", "foederalismus", "gericht"],
    vorlaeufer: "Entwurf 2018: Art. 8A bis 8C InstA. Das Paket regelt Beihilfen nicht mehr übergreifend, sondern in drei Abkommen: Landverkehr, Luftverkehr und Strom.",
    wortlaut: [
      { s: "Art. 3 Abs. 1",
        en: "Save as otherwise provided in the Agreement, any aid granted by Switzerland or by a Member State of the Union, or through State resources in any form whatsoever, which distorts or threatens to distort competition by favouring certain undertakings or the production of certain goods shall, in so far as it affects trade between the Contracting Parties within the scope of the Agreement, be incompatible with the proper functioning of the internal market.",
        de: "Soweit das Abkommen nichts anderes vorsieht, ist jede Beihilfe, die von der Schweiz, von einem Mitgliedstaat der Union oder in irgendeiner Form aus staatlichen Mitteln gewährt wird und die durch Begünstigung bestimmter Unternehmen oder der Produktion bestimmter Güter den Wettbewerb verfälscht oder zu verfälschen droht, mit dem ordnungsgemässen Funktionieren des Binnenmarkts unvereinbar, soweit sie im Geltungsbereich des Abkommens den Handel zwischen den Vertragsparteien beeinträchtigt." },
      { s: "Art. 4 Abs. 3",
        en: "For the purposes of the implementation of this Protocol, Switzerland shall, within five years of the entry into force of this Protocol, establish and maintain a State aid surveillance system that ensures at all times a level of surveillance and enforcement equivalent to that applied in the Union, as set out in paragraph 2, […]",
        de: "Zur Umsetzung dieses Protokolls richtet die Schweiz innert fünf Jahren nach dessen Inkrafttreten ein System zur Überwachung staatlicher Beihilfen ein und erhält es aufrecht. Es muss jederzeit ein Mass an Überwachung und Durchsetzung sicherstellen, das dem in der Union nach Absatz 2 angewandten gleichwertig ist. […]" },
      { s: "Art. 4 Abs. 4",
        en: "In accordance with Switzerland's constitutional order of competences, paragraph 3, point (b)(iii) and (iv), does not apply to acts of the Swiss Federal Assembly or of the Swiss Federal Council.",
        de: "Gemäss der verfassungsrechtlichen Zuständigkeitsordnung der Schweiz gilt Absatz 3 Buchstabe b Ziffern iii und iv [Anfechtung vor Gericht und Rückforderung] nicht für Akte der Bundesversammlung oder des Bundesrats." },
    ],
    wq: "beihilfe",
    klartext: [
      "[[beihilfe|Staatliche Beihilfen]], die den Wettbewerb verfälschen und den Handel mit der EU beeinträchtigen, sind im Geltungsbereich grundsätzlich unzulässig. Es gibt Ausnahmen, etwa für den Service public und für kleine Beträge.",
      "Die Schweiz baut innert fünf Jahren eine eigene, unabhängige Aufsicht auf. Der Bundesrat will dafür eine Kammer der Wettbewerbskommission schaffen. Die EU-Kommission überwacht die Schweiz hier nicht direkt.",
      "Beihilfen von Parlament und Bundesrat kann die Aufsicht nicht direkt anfechten, wohl aber deren Anwendung durch andere Behörden im Einzelfall (Art. 4 Abs. 5).",
    ],
    verfassung: [
      { s: "Art. 3 BV", t: "Die Kantone sind souverän, soweit ihre Souveränität nicht durch die Bundesverfassung beschränkt ist; sie üben alle Rechte aus, die nicht dem Bund übertragen sind.", b: "Auch Kantone und Gemeinden müssen geplante Beihilfen anmelden." },
      { s: "Art. 47 Abs. 2 BV", t: "Er belässt den Kantonen ausreichend eigene Aufgaben und beachtet ihre Organisationsautonomie. […]", b: "Deshalb gibt die Aufsicht nur unverbindliche Stellungnahmen ab, und der Rechtsweg beginnt in den Kantonen." },
      { s: "Art. 189 Abs. 4 BV", t: "Akte der Bundesversammlung und des Bundesrates können beim Bundesgericht nicht angefochten werden. Ausnahmen bestimmt das Gesetz.", b: "Der Vertrag nimmt Akte von Parlament und Bundesrat von der direkten Anfechtung aus." },
    ],
    konflikt: [
      { wer: "SVP", rolle: "Vernehmlassungsantwort", t: "Die Regeln würden später auf weitere Bereiche ausgedehnt und träfen Kantone und Gemeinden, etwa bei Kantonalbanken, Wohnbau- und Kulturförderung (S. 10, 27–28).", q: "svp" },
      { wer: "Schweizerischer Gewerkschaftsbund", rolle: "Vernehmlassungsantwort", t: "Die Übernahme des Beihilferechts sei im Grundsatz nutzlos und möglicherweise riskant. Die Ausnahmen für den Service public müssten dauerhaft gelten, die WEKO sei die falsche Aufsicht (S. 16–17).", q: "sgb" },
    ],
    vereinbar: [
      { wer: "Bundesrat", rolle: "Botschaft und Faktenblatt", t: "Eine Verfassungsgrundlage bestehe (Art. 54, 95 und 101 BV). Die Aufsicht entscheide nicht verbindlich, das letzte Wort hätten Schweizer Gerichte. Kantonalbanken und sozialer Wohnbau seien nicht betroffen (Botschaft Ziff. 2.2.12.2.4, Fragen und Antworten).", q: ["botschaft", "fragen"] },
      { wer: "Margaux Schneider", rolle: "SECO, Ressort Wachstum und Wettbewerbspolitik", t: "Eine Ausdehnung auf weitere Bereiche brauche neue Verhandlungen, die dynamische Rechtsübernahme ändere den Geltungsbereich nicht. Mehr Transparenz nütze dem Wettbewerb.", q: "seco" },
    ],
    fall: {
      titel: "Ein Kanton hilft einem Busunternehmen im Grenzverkehr",
      schritte: [
        "Ein Kanton will ein Busunternehmen mit grenzüberschreitenden Linien mit zwei Millionen Franken stützen. Rein inländischer Verkehr wäre nicht erfasst.",
        "Der Kanton meldet die Hilfe an. Die Aufsicht prüft zwei Monate, bei Bedenken bis zu zwölf Monate, und nimmt unverbindlich Stellung.",
        "Zahlt der Kanton trotz negativer Stellungnahme, muss die Aufsicht Beschwerde führen, zuerst vor der kantonalen Instanz.",
        "In letzter Instanz entscheidet das Bundesgericht. Es kann die Rückzahlung mit Zins anordnen.",
      ],
      offen: "Ob die Hilfe als Abgeltung des öffentlichen Verkehrs zulässig wäre (Art. 3 Abs. 2 Bst. c), hängt von den Einzelheiten ab.",
      q: ["beihilfe", "botschaft"], ziff: "Ziff. 2.2.8 und 2.2.12.2.2 (geplante Umsetzung in der Schweiz)",
    },
  },
  {
    id: "ausgleichsmassnahmen",
    titel: "Ausgleichsmassnahmen",
    norm: "Art. 11 IP-FZA",
    frage: "Was kostet ein Nein, und wer entscheidet darüber?",
    themen: ["demokratie", "gericht"],
    vorlaeufer: "Entwurf 2018: Art. 10 Abs. 6 InstA sah Ausgleichsmassnahmen bis zur teilweisen oder vollständigen Suspendierung betroffener Abkommen vor.",
    wortlaut: [
      { s: "Art. 11 Abs. 1 IP-FZA (Auszug)",
        en: "[…] that other Contracting Party may adopt proportionate compensatory measures within the framework of the Agreement or of any other bilateral agreement in the fields related to the internal market in which Switzerland participates […] in order to remedy a potential imbalance. […] Those compensatory measures shall take effect three months from the date of the notification.",
        de: "[…] so kann diese andere Vertragspartei im Rahmen des Abkommens oder jedes anderen bilateralen Abkommens in den Bereichen des Binnenmarkts, an denen die Schweiz teilnimmt, verhältnismässige Ausgleichsmassnahmen ergreifen […], um ein mögliches Ungleichgewicht zu beheben. […] Diese Ausgleichsmassnahmen werden drei Monate nach dem Datum der Notifikation wirksam.",
        amtlich: "verhältnismässige Ausgleichsmassnahmen",
        abw: "Englisch unterscheidet zwei Dinge: «compensatory measures» nach einem nicht umgesetzten Schiedsspruch (Art. 11) und «rebalancing measures» als Antwort auf Schutzmassnahmen (Art. 14a FZA). Das amtliche Deutsch nennt beides «Ausgleichsmassnahmen»." },
      { s: "Art. 11 Abs. 4 IP-FZA",
        en: "Compensatory measures shall not have retroactive effect. In particular, the rights and obligations already acquired by individuals and economic operators before the compensatory measures take effect shall be preserved.",
        de: "Ausgleichsmassnahmen wirken nicht rückwirkend. Insbesondere bleiben Rechte und Pflichten gewahrt, die Einzelpersonen und Wirtschaftsakteure erworben haben, bevor die Ausgleichsmassnahmen wirksam werden." },
    ],
    wq: "ipfza",
    klartext: [
      "Setzt eine Seite einen Schiedsspruch nicht um, darf die andere Gegenmassnahmen ergreifen. Das gilt in beide Richtungen.",
      "Die Massnahmen dürfen auch ein anderes Binnenmarktabkommen treffen, müssen aber verhältnismässig sein. Das kann ein [[schiedsgericht|Schiedsgericht]] überprüfen.",
    ],
    verfassung: [
      { s: "Art. 34 Abs. 2 BV", t: "Die Garantie der politischen Rechte schützt die freie Willensbildung und die unverfälschte Stimmabgabe.", b: "Streitpunkt ist, ob angedrohte Massnahmen diese Garantie verletzen oder nur eine bekannte Folge eines Entscheids sind." },
      { s: "Art. 5 Abs. 4 BV", t: "Bund und Kantone beachten das Völkerrecht.", b: "Der Vertrag rechnet selbst damit, dass eine Seite einen Schiedsspruch nicht umsetzt." },
    ],
    konflikt: [
      { wer: "Paul Richli", rolle: "em. Professor für öffentliches Recht, Gutachten für das IWP", t: "Die Stimmberechtigten könnten ihr Stimmrecht nicht mehr frei ausüben, wenn bei einem Nein Massnahmen drohten (S. 30–31).", q: "richli" },
      { wer: "Rudolf Strahm", rolle: "Ökonom, ehemaliger SP-Nationalrat", t: "Abstimmungen unter Sanktionsdrohung verletzten die freie Willensbildung nach Art. 34 BV.", q: "strahm" },
    ],
    vereinbar: [
      { wer: "Bundesrat", rolle: "Botschaft vom 13. März 2026", t: "Die Folgen seien milder als bei Schengen und Dublin, wo eine Nichtübernahme die Abkommen automatisch beendet. Der Vertrag bleibe bestehen, die Schweiz könne beim Nein bleiben (Ziff. 2.1.6.2.8, 4.2.2.1.3).", q: "botschaft" },
      { wer: "Astrid Epiney", rolle: "Professorin für Völker- und Europarecht, Universität Freiburg", t: "Der Mechanismus schaffe einen geregelten Spielraum, von einer Verpflichtung bewusst abzuweichen.", q: "zehn" },
    ],
    fall: {
      titel: "Die Schweiz setzt einen Schiedsspruch nicht um",
      schritte: [
        "Ein Schiedsgericht stellt fest, dass die Schweiz einen EU-Rechtsakt zur Freizügigkeit hätte übernehmen müssen. Die Schweiz verzichtet weiterhin.",
        "Die EU kündigt an, einen Teil des Abkommens über technische Handelshemmnisse auszusetzen.",
        "Der Gemischte Ausschuss hat einen Monat Zeit. Danach kann die Schweiz die Verhältnismässigkeit vor dem Schiedsgericht prüfen lassen.",
        "Frühestens drei Monate nach der Ankündigung wird die Massnahme wirksam. Bereits erworbene Rechte bleiben.",
      ],
      offen: "Was im konkreten Fall verhältnismässig wäre, legt der Vertrag nicht fest.",
      q: "ipfza", ziff: "Art. 11",
    },
  },
  {
    id: "lohnschutz",
    titel: "Lohnschutz und Rückschrittsklausel",
    norm: "Art. 5g bis 5j FZA (neu)",
    frage: "Kann künftiges EU-Recht den Schweizer Lohnschutz schwächen?",
    themen: ["lohnschutz", "demokratie"],
    vorlaeufer: "Entwurf 2018: Protokoll 1 InstA liess bereits vier Arbeitstage Voranmeldung, Kautionen und Dokumentenpflichten zu. Der Lohnschutz blieb trotzdem einer der offenen Punkte, an denen der Abschluss 2021 scheiterte. Neu im Paket ist die Rückschrittsklausel.",
    wortlaut: [
      { s: "Art. 5j Abs. 1 FZA (neu)",
        en: "In order to maintain the level of protection of posted workers as agreed between Switzerland and the Union in this Agreement at the time of the entry into force of the Amending Protocol, amendments to Directives 96/71/EC and 2014/67/EU of the European Parliament and of the Council or new legal acts of the Union in the area of posting of workers shall, notwithstanding Article 5 of the Institutional Protocol to this Agreement, not be integrated into this Agreement to the extent that their effect would be to meaningfully weaken or reduce the level of protection of posted workers with regard to the terms and conditions of employment, notably remuneration and allowances.",
        de: "Um das Schutzniveau für entsandte Arbeitnehmende zu erhalten, das die Schweiz und die Union in diesem Abkommen im Zeitpunkt des Inkrafttretens des Änderungsprotokolls vereinbart haben, werden Änderungen der Richtlinien 96/71/EG und 2014/67/EU des Europäischen Parlaments und des Rates oder neue Rechtsakte der Union zur Entsendung von Arbeitnehmenden ungeachtet von Artikel 5 des Institutionellen Protokolls zu diesem Abkommen insoweit nicht in dieses Abkommen integriert, als sie das Schutzniveau entsandter Arbeitnehmender bei den Arbeits- und Beschäftigungsbedingungen, namentlich bei Entlöhnung und Zulagen, spürbar schwächen oder verringern würden.",
        amtlich: "wenn dadurch das Schutzniveau […] insbesondere Entlohnung und Spesen, bedeutend geschwächt oder verringert würde",
        abw: "Englisch nimmt neues EU-Recht nur so weit aus, wie es den Schutz schwächt («to the extent that»). Das amtliche Deutsch sagt «wenn», was auch den ganzen Rechtsakt meinen kann. «Allowances» umfasst nach üblichem Sprachgebrauch auch Zulagen, «Spesen» ist enger." },
    ],
    wq: "aepfza",
    klartext: [
      "Neues EU-Recht zur Entsendung wird nicht übernommen, soweit es den vereinbarten Schutz spürbar schwächt ([[nonregression|Non-Regression]]).",
      "Weitere Ausnahmen sichern eine Voranmeldefrist von höchstens vier Arbeitstagen, Kautionen für säumige Firmen und Nachweise gegen Scheinselbstständigkeit. Heute beträgt die Frist acht Kalendertage.",
      "Für die EU-Spesenregelung gibt es keine Ausnahme. Der Bundesrat will den Spielraum bei der Umsetzung nutzen.",
    ],
    verfassung: [
      { s: "Art. 110 Abs. 1 BV", t: "Der Bund kann Vorschriften erlassen über: […] den Schutz der Arbeitnehmerinnen und Arbeitnehmer; […] die Allgemeinverbindlicherklärung von Gesamtarbeitsverträgen.", b: "Diese Kompetenz bleibt. Der Vertrag setzt ihr im Bereich der Entsendung einen Rahmen." },
    ],
    konflikt: [
      { wer: "Schweizerischer Gewerkschaftsbund", rolle: "Vernehmlassungsantwort", t: "Ohne Gegenmassnahmen schwäche die Übernahme des EU-Rechts den Lohnschutz empfindlich. Die 14 inländischen Massnahmen seien eine zwingende Voraussetzung für die Unterstützung des Pakets (S. 1–2).", q: "sgb" },
    ],
    vereinbar: [
      { wer: "Bundesrat", rolle: "Botschaft vom 13. März 2026", t: "Grundsatz, Ausnahmen und Rückschrittsklausel sicherten das Schutzniveau dreifach ab, ergänzt durch inländische Massnahmen (Ziff. 2.3.5.2 und 2.3.7).", q: "botschaft" },
    ],
    fall: {
      titel: "Die EU ändert die Entsenderichtlinie",
      schritte: [
        "Die EU senkt die Anforderungen an die Vergütung von Spesen bei Entsendungen.",
        "Die Schweiz macht im Gemischten Ausschuss geltend, dass die Rückschrittsklausel greift.",
        "Ist die EU anderer Meinung, kann das Schiedsgericht entscheiden, ob der Schutz spürbar («meaningfully») geschwächt würde. Beurteilt wird das Schutzniveau als Ganzes (Art. 5j Abs. 2).",
      ],
      offen: "Ab wann eine Schwächung spürbar ist, lässt der Vertrag offen.",
      q: "aepfza", ziff: "Art. 5g bis 5j",
    },
  },
  {
    id: "zuwanderung",
    titel: "Schutzklausel und Zuwanderung",
    norm: "Art. 14a FZA (neu)",
    frage: "Kann die Schweiz die Zuwanderung noch eigenständig steuern?",
    themen: ["zuwanderung", "demokratie", "gericht"],
    vorlaeufer: "Die Unionsbürgerrichtlinie war 2021 ein zentraler Streitpunkt. Das Paket übernimmt sie teilweise und mit Ausnahmen.",
    wortlaut: [
      { s: "Art. 14a Abs. 1 FZA (neu)",
        en: "In the event of serious economic or social difficulties caused by the application of this Agreement, the Joint Committee shall meet, at the request of either Contracting Party, to examine appropriate measures to remedy the situation. […]",
        de: "Bei ernsthaften wirtschaftlichen oder sozialen Schwierigkeiten, die durch die Anwendung dieses Abkommens verursacht werden, tritt der Gemischte Ausschuss auf Antrag einer der Vertragsparteien zusammen, um geeignete Massnahmen zur Behebung der Lage zu prüfen. […]",
        amtlich: "um geeignete Schutzmassnahmen zu prüfen",
        abw: "Englisch spricht von «measures to remedy the situation», also von Massnahmen zur Behebung der Lage. Das amtliche Deutsch nennt sie «Schutzmassnahmen» und lässt den Zweck in diesem Satz weg." },
      { s: "Art. 14a Abs. 3 FZA (neu)",
        en: "If the arbitral tribunal decides that the alleged difficulties have been proven and are caused by the application of this Agreement, the requesting Contracting Party may adopt appropriate measures in order to remedy those difficulties. […]",
        de: "Entscheidet das Schiedsgericht, dass die geltend gemachten Schwierigkeiten nachgewiesen sind und durch die Anwendung dieses Abkommens verursacht werden, so kann die antragstellende Vertragspartei geeignete Massnahmen ergreifen, um diese Schwierigkeiten zu beheben. […]",
        amtlich: "dass die vorgebrachten Probleme nachgewiesen auf die Anwendung dieses Abkommens zurückzuführen sind",
        abw: "Englisch nennt zwei Bedingungen: Die Schwierigkeiten müssen nachgewiesen und durch das Abkommen verursacht sein. Das amtliche Deutsch zieht beides zusammen, der Nachweis bezieht sich dort auf die Ursache." },
    ],
    wq: "aepfza",
    klartext: [
      "Entstehen durch die Personenfreizügigkeit ernsthafte wirtschaftliche oder soziale Schwierigkeiten, kann die Schweiz im [[ausschuss|Gemischten Ausschuss]] Massnahmen verlangen.",
      "Einigt man sich nicht innert 60 Tagen, kann die Schweiz bei ernsthaften wirtschaftlichen Schwierigkeiten das [[schiedsgericht|Schiedsgericht]] anrufen. Gibt es ihr recht, darf sie handeln, die EU darf im Gegenzug ausgleichen.",
    ],
    verfassung: [
      { s: "Art. 121a Abs. 1 BV", t: "Die Schweiz steuert die Zuwanderung von Ausländerinnen und Ausländern eigenständig.", b: "Streitpunkt ist, ob die Personenfreizügigkeit in der neuen Form damit vereinbar ist." },
      { s: "Art. 121a Abs. 4 BV", t: "Es dürfen keine völkerrechtlichen Verträge abgeschlossen werden, die gegen diesen Artikel verstossen.", b: "Betrifft neue Verträge und Vertragsänderungen." },
    ],
    konflikt: [
      { wer: "Stefan Schmid", rolle: "Professor für Verfassungsrecht, Universität St. Gallen", t: "Es bestehe ein Verfassungskonflikt mit Art. 121a. Er lasse sich mit einer Übergangsbestimmung in der Verfassung auflösen, über die Volk und Stände abstimmen.", q: "anhoerung" },
      { wer: "Rudolf Strahm", rolle: "Ökonom, ehemaliger SP-Nationalrat", t: "Der Konflikt mit Art. 121a sei ein ungelöstes Dilemma.", q: "strahm" },
    ],
    vereinbar: [
      { wer: "Zehn Rechtsprofessuren", rolle: "u. a. Alberto Achermann, Astrid Epiney, Christa Tobler, Peter Uebersax (Jusletter)", t: "Art. 121a meine neu einwandernde Personen. Die Änderungen beträfen vor allem Menschen, die schon hier leben. Neue Aufenthaltsrechte seien sehr begrenzt.", q: "zehn" },
      { wer: "Bundesrat", rolle: "Medienmitteilung vom 12. August 2026", t: "Der Familiennachzug werde nur leicht erweitert, und jeder künftigen Übernahme müsse die Schweiz ausdrücklich zustimmen.", q: "brAug" },
    ],
    fall: {
      titel: "Die Schweiz ruft die Schutzklausel an",
      schritte: [
        "Eine Region meldet stark steigende Arbeitslosigkeit, die der Bund auf die Personenfreizügigkeit zurückführt.",
        "Der Gemischte Ausschuss berät 60 Tage ohne Ergebnis. Die Schweiz ruft das Schiedsgericht an.",
        "Das Schiedsgericht entscheidet innert sechs Monaten. Sind die Schwierigkeiten nachgewiesen und durch das Abkommen verursacht, darf die Schweiz Massnahmen ergreifen.",
        "Entsteht dadurch ein Ungleichgewicht, darf die EU innerhalb des Freizügigkeitsabkommens ausgleichen.",
      ],
      offen: "Wann Schwierigkeiten ernsthaft («serious») sind, definiert der Vertrag nicht abschliessend. Der Bundesrat will im Ausländergesetz Indikatoren dafür festlegen.",
      q: "aepfza", ziff: "Art. 14a",
    },
  },
];

const STAAT = [
  { a: "Letztes Wort", ch: "Volk und Stände. Die Bundesversammlung übt die oberste Gewalt «unter Vorbehalt der Rechte von Volk und Ständen» aus.", chq: "Art. 148 BV", eu: "Die Mitgliedstaaten als Herren der Verträge. Im Alltag entscheiden Rat und Parlament gemeinsam, meist mit Mehrheit.", euq: "Art. 48 EUV, Art. 294 AEUV", paket: "Kein Beitritt zur EU. Jede Übernahme braucht die Zustimmung der Schweiz. Bei Lebensmitteln gelten Ausführungsvorschriften der EU aber vorübergehend schon vorher. Das Nein kann Folgen haben." },
  { a: "Direkte Demokratie", ch: "Volksinitiative und Referendum gehören zum Gesetzgebungsweg. Volk und Stände können die Verfassung ändern.", chq: "Art. 138 bis 142 BV", eu: "Repräsentativ. Die Europäische Bürgerinitiative kann einen Vorschlag anregen, aber nichts beschliessen.", euq: "Art. 10 und 11 EUV", paket: "Das Referendum gegen Übernahmebeschlüsse bleibt, bei Verträgen aber nur Ja oder Nein." },
  { a: "Föderalismus", ch: "Aufbau von unten. Kantone sind souverän, soweit die Verfassung sie nicht beschränkt.", chq: "Art. 3 und 47 BV", eu: "Die EU handelt nur in übertragenen Bereichen. In diesen geht ihr Recht vor. Wie ein Staat intern aufgebaut ist, bleibt ihm überlassen.", euq: "Art. 4 und 5 EUV", paket: "Kantone wirken über den Bund mit. Sie sind bei Beihilfen und Vollzug direkt betroffen." },
  { a: "Verhältnis der Rechtsordnungen", ch: "Völkerrecht ist zu beachten und für Gerichte massgebend. Ein absoluter Vorrang steht nicht in der Verfassung.", chq: "Art. 5 Abs. 4 und 190 BV", eu: "EU-Recht geht nationalem Recht vor und kann direkt gelten. Das hat der EuGH 1964 entwickelt.", euq: "Costa/ENEL, Art. 288 AEUV", paket: "Der EU-Vorrang gilt für die Schweiz nicht als solcher. Übernommenes Recht wirkt als Teil eines Staatsvertrags." },
  { a: "Gerichte", ch: "Das Bundesgericht ist oberstes Gericht. Bundesgesetze kann es nicht aufheben.", chq: "Art. 188 bis 190 BV", eu: "Der EuGH sichert die einheitliche Auslegung. Oberste nationale Gerichte müssen ihm Fragen vorlegen.", euq: "Art. 267 AEUV", paket: "Keine Vorlagepflicht für das Bundesgericht. Das Schiedsgericht muss den EuGH in bestimmten Fällen anrufen." },
  { a: "Regierung und Kompromiss", ch: "[[konkordanz|Konkordanz]]: Die grossen Kräfte regieren gemeinsam und suchen breite Lösungen. Das ist Praxis, keine Verfassungsregel.", chq: "Politische Praxis", eu: "Ausgleich zwischen Staaten und Institutionen. Auch dort sind breite Mehrheiten üblich, überstimmte Staaten sind aber gebunden.", euq: "Art. 16 EUV", paket: "Im Gemischten Ausschuss gilt Einvernehmen, niemand wird überstimmt." },
];

const WIRTSCHAFT = {
  modelle: [
    { wer: "Ecoplan (2025), für den Bund", bip: "−4,9 %", kopf: "−1,65 %", band: "−2,9 % bis −5,6 % je nach Annahme", q: "ecoplan" },
    { wer: "BAK Economics", bip: "−7,1 %", kopf: "−4,7 %", band: "Der Unterschied stammt laut Swiss Economics vor allem aus einem «systemischen Effekt»", q: "swissecon" },
  ],
  debatte: [
    { f: "Was misst die Zahl?", pro: "Ohne Bilaterale I wäre das BIP 2045 rund 5 bis 7 Prozent tiefer.", proq: "fragen", con: "Der grösste Teil komme von weniger Zuwanderung. Für die ansässige Bevölkerung sei der direkte Nutzen vernachlässigbar.", conq: "swissecon" },
    { f: "Was bleibt pro Kopf?", pro: "2045 fehlten rund 2500 Franken Einkommen pro Kopf.", proq: "ecoplan", con: "Dieser Betrag sei stark überschätzt, weil Kapitaleinkommen falsch zugeordnet würden (S. 13–15).", conq: "swissecon" },
    { f: "Was fehlt im Modell?", pro: "Rechtssicherheit und behördliche Zusammenarbeit fehlen. Die Einbussen könnten deshalb höher sein (S. 11–12).", proq: "ecoplan", con: "Kosten durch überlastete Infrastruktur fehlen (S. 15). Der Nettonutzen bleibe ungewiss (S. 18).", conq: "swissecon" },
    { f: "Ist das Szenario realistisch?", pro: "Gerechnet wird mit einer Kündigung 2028 und voller Wirkung bis 2045, ohne neue Abkommen oder Gegenmassnahmen.", proq: "ecoplan", con: "Ein vollständiger Wegfall sei kurz- und mittelfristig kein wahrscheinliches Szenario (S. 17–18).", conq: "swissecon" },
  ],
};
