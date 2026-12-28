# Sitemap und Wireframes

Arbeitstitel: **Vertrag und Verfassung**. Stand: 28. Dezember 2026.

## Leitentscheide

1. **Zwei Texte, klar getrennt.** Das Institutionelle Abkommen (InstA, Entwurf 2018) wurde 2021 nicht unterzeichnet. Massgebend ist heute das Paket Schweiz–EU (Bilaterale III), unterzeichnet am 2. März 2026. Das Portal erklärt das Paket. Das InstA erscheint nur als «Vorläufer» beim jeweiligen Artikel.
2. **Vertragsartikel zuerst.** Jeder Weg von der Startseite führt in höchstens zwei Klicks zu einem Wortlaut.
3. **Der englische Vertragstext ist die Grundlage.** Daneben steht eine eigene deutsche Übersetzung, als «nicht amtlich» beschriftet. Die Fassung im Bundesblatt dient nur dem Vergleich, Unterschiede stehen beim Artikel. Die Methodenseite sagt offen, dass alle 24 Sprachfassungen rechtlich gleich verbindlich sind. Die Botschaft des Bundesrats gilt als Position einer Seite, ausser bei Angaben zum Verfahren.
4. **Drei Textsorten, immer beschriftet.** Wortlaut (Serifenschrift, volles Etikett), Redaktion samt Übersetzung (serifenlos, beschriftet), Bewertung Dritter (gestrichelter Rahmen, Name und Quelle).
5. **Beide Thesen sehen gleich aus.** Rot steht für die Verfassung, Blau für den Vertrag, nie für Ja oder Nein.
6. **Wirtschaft kommt nach dem Recht.** Prognosen sind Modelle mit Annahmen. Dieser redaktionelle Entscheid steht offen auf der Methodenseite.
7. **Die Wirkung ist eine Einstufung, kein Messwert.** Vier offene Stufen, eine Leitfrage pro Stelle, jede Einstufung mit Bestimmung. Gezählt werden Abkommen, nicht ihre Bedeutung. Eine Gesamtnote pro Vertragswerk gibt es deshalb nicht.

## Sitemap

```text
Start  /
├── Vertragsartikel  /artikel                      Priorität 1
│   ├── Dynamische Rechtsübernahme  /rechtsuebernahme      Art. 5, 6 IP-FZA    ↔ BV 140, 141, 34
│   ├── Streitbeilegung und EuGH    /streitbeilegung       Art. 10 IP-FZA      ↔ BV 188, 189, 190
│   ├── Auslegung nach EuGH-Praxis  /auslegung             Art. 7, 12 IP-FZA   ↔ BV 188, 190
│   ├── Staatliche Beihilfen        /beihilfen             Art. 3, 4 Protokoll ↔ BV 3, 47, 189
│   ├── Ausgleichsmassnahmen        /ausgleichsmassnahmen  Art. 11 IP-FZA      ↔ BV 34, 5
│   ├── Lohnschutz                  /lohnschutz            Art. 5g–5j FZA neu  ↔ BV 110
│   └── Zuwanderung, Schutzklausel  /zuwanderung           Art. 14a FZA neu    ↔ BV 121a
├── Wirkung auf Bund, Kantone, Gemeinden  /wirkung
├── Ein Fall, vier Vertragswerke  /faelle
├── Szenario  /szenario
├── Staatsverständnis  /staatsverstaendnis         Priorität 2
├── Volk oder Volk und Stände?  /referendumsfrage  Priorität 2
├── Wirtschaftliche Debatte  /wirtschaft           Priorität 3
├── Glossar  /glossar
└── Quellen und Methode  /quellen
    ├── Stand des Geschäfts und Änderungsprotokoll
    └── Impressum und Datenschutz
```

Der Prototyp zeigt alles auf einer Seite. Ausgenommen sind die Referendumsfrage und das Änderungsprotokoll, die nur hier konzipiert sind. Im Impressum ist die Kontaktadresse noch offen. Die Adressen der Artikel funktionieren als Anker, zum Beispiel `#beihilfen`.

**Auf jeder Seite:** Navigation mit sieben Einträgen, anklickbare Glossarbegriffe, Stand-Datum, Link zur Quelle beim Zitat, Fusszeile mit «Keine Rechtsberatung, kein amtliches Angebot».

## Wireframes

### Start

```text
┌──────────────────────────────────────────────────────────┐
│ Marke            Artikel Szenario Staat Wirtschaft …     │ B1
├──────────────────────────────────────────────────────────┤
│ Was im Vertrag steht und     │ Worum es geht, 3 Sätze    │ B2
│ was in der Verfassung        │                           │
├──────────────────────────────┬───────────────────────────┤
│ ROT                          │ BLAU                      │ B3
│ BV Art. 148 im Wortlaut      │ IP-FZA Art. 5, englisch   │
├──────────────────────────────┴───────────────────────────┤
│ Wo das Geschäft steht · Stand · Quellen                  │ B4
├──────────────────────────────────────────────────────────┤
│ Artikelliste mit Leitfrage je Artikel                    │ B5
├──────────────────────────────────────────────────────────┤
│ Einstieg Szenario            │ Einstieg Staatsverständnis│ B6
└──────────────────────────────────────────────────────────┘
```

| Block | Inhalt | Aufgabe |
| :--- | :--- | :--- |
| B3 | Zwei Zitate, gleich gross | Zeigt das Spannungsfeld ohne eigene Wertung |
| B4 | Verfahrensstand in fünf Sätzen, datiert | Verhindert die Verwechslung von InstA und Paket |
| B5 | Leitfragen wie «Wer hat bei einem Streit das letzte Wort?» | Direkter Einstieg in die Artikel |

### Vertragsartikel (Kernansicht)

```text
┌──────────────────────────────────────────────────────────┐
│ Suche [____________]  Thema (Alle)(Direkte Demokratie)…  │ B1
│ Anzeige [Fakten und Bewertung | Nur Fakten]              │
│ 3 von 7 Artikeln · Filter zurücksetzen                   │ B2
├───────────────┬──────────────────────────────────────────┤
│ Artikelliste  │ Titel · Leitfrage · Vorläufer 2018       │ B3 B4
│ ▣ Rechts-     ├───────────────────┬──────────────────────┤
│   übernahme   │ Englisch  [FAKT]  │ Eigene Übersetzung   │ B5
│               ├───────────────────┴──────────────────────┤
│               │ In Alltagssprache · Vergleich amtl. Dt.  │
│ □ Streit-     ├──────────────────────────────────────────┤
│   beilegung   │ Verfassungsbezug  [FAKT]                 │ B6
│ □ Beihilfen   ├───────────────────┬──────────────────────┤
│ □ …           │ Konfliktthese     │ Vereinbarkeitsthese  │ B7
│               │ [BEWERTUNG]       │ [BEWERTUNG]          │
│               ├───────────────────┴──────────────────────┤
│               │ Fallbeispiel [ERFUNDEN] · Was offen bleibt│ B8
└───────────────┴──────────────────────────────────────────┘
```

| Block | Regel |
| :--- | :--- |
| B1 | Mehrere Themen gelten als «oder», Suche und Thema zusammen als «und». Der Filter wirkt auch auf das Glossar. |
| B1 | «Nur Fakten» blendet B7 aus und nimmt Bewertungen auch aus der Suche. |
| B2 | Die Trefferzahl wird Screenreadern gemeldet. Ohne Treffer steht hier, was man tun kann. |
| B5 | Englisch und Übersetzung stehen Satz für Satz nebeneinander. Gibt es keinen Unterschied zum amtlichen Deutsch, steht auch das da. |
| B5 | Lange Artikel nur im Auszug, immer mit Link zum vollen Text. |
| B7 | Mindestens eine benannte Stimme je Seite, möglichst gleich viele. Gibt es weniger, wird nichts erfunden. |
| B8 | Jeder Fall endet mit «Offen bleibt». |
| Mobil | Die Artikelliste wird zur wischbaren Leiste, alle Spalten stehen untereinander. |

### Wirkung auf Bund, Kantone und Gemeinden

```text
┌──────────────────────────────────────────────────────────┐
│ Legende: 0 keine Vorgabe, 1 Rücksicht, 2 Bindung mit     │
│ Folge, 3 Automatik oder EU-Entscheid, ? nicht geprüft    │
├──────────────┬──────────┬──────────┬──────────┬──────────┤
│              │ Bil. I   │ Bil. II  │ Entwurf  │ Paket    │
│ BUND         │          │          │          │          │
│ Stimmvolk    │ [2][0].. │ [3][0].. │ [2][2].. │ [2][2].. │
│ Parlament    │          │          │          │          │
│ Bundesrat    │          │          │          │          │
│ Bundesgericht│          │          │          │          │
│ KANTON       │          │          │          │          │
│ GEMEINDE     │          │          │          │          │
│ Kündigung    │ Was hängt aneinander?                     │
├──────────────┴──────────┴──────────┴──────────┴──────────┤
│ Gewähltes Feld: Stufe, Abkommen, Begründung, Bestimmung  │
└──────────────────────────────────────────────────────────┘
```

Ein Quadrat ist ein Abkommen. Auf dem Handy stehen die vier Vertragswerke pro Stelle in zwei Spalten.

### Ein Fall, vier Vertragswerke

```text
[Volk sagt Nein] [Gericht weicht ab] [Flughafen] [Uni] [Lebensmittel] [Auftrag]

Bilaterale I        Bilaterale II       Entwurf 2018        Paket 2026
EU       ①   ③─[0]  EU       ①   ③─[3]  ...                 ...
Bund       ②        Bund       ②
Kanton              Kanton
Gemeinde            Gemeinde
Schritte mit Norm   Schritte mit Norm
Ergebnis            Ergebnis

[Unterschiede mit Gemini erklären]   nur mit Server, als KI-Text beschriftet
```

### Szenario

```text
┌──────────────────────────────────────────────────────────┐
│ Was passiert, wenn die EU neues Recht erlässt?           │ B1
├───────────────────┬──────────────────────────────────────┤
│ Sechs Weichen     │ EU            bereitet Rechtsakt vor │ B2 B3
│ [Bereich       ▾] │ Ausschuss     beschliesst            │
│ [Zustimmung    ▾] │ Parlament     höchstens 2 Jahre      │
│ [Ja oder Nein  ▾] │ Volk          1 Jahr zusätzlich      │
│ [EuGH-Frage    ▾] │ Schiedsgericht, EuGH …               │
│ [Schiedsspruch ▾] │ ┌──────────────────────────────────┐ │
│ [Reaktion      ▾] │ │ Ergebnis                         │ │ B4
│                   │ └──────────────────────────────────┘ │
│                   │ (Mit Gemini erklären)                │ B5
└───────────────────┴──────────────────────────────────────┘
```

| Block | Regel |
| :--- | :--- |
| B2 | Weichen, die auf dem gewählten Weg nicht vorkommen, sind gesperrt. |
| B3 | Jeder Schritt nennt Akteur, Frist und Artikel. Er folgt festen Regeln, nicht einer KI. |
| B5 | Optional. Die KI formuliert nur den schon berechneten Ablauf um und ist als KI-Text beschriftet. |

### Staatsverständnis

```text
┌──────────────────────────────────────────────────────────┐
│ Einleitung: Aufbau von unten / gemeinsames Recht         │ B1
├──────────────┬─────────────┬─────────────┬───────────────┤
│ Thema        │ Schweiz     │ EU für ihre │ Mit dem Paket │ B2
│              │ (rot)       │ Mitglieder  │               │
│ Letztes Wort │             │ (blau)      │               │
│ Direkte Dem. │             │             │               │
│ Föderalismus │             │             │               │
│ Rechtsvorrang│             │             │               │
│ Gerichte     │             │             │               │
│ Konkordanz   │             │             │               │
├──────────────┴─────────────┴─────────────┴───────────────┤
│ Weg eines Gesetzes: Schweiz  ○─○─○─○                     │ B3
│ Weg im Abkommen              ○─○─○─○─○                   │
└──────────────────────────────────────────────────────────┘
```

Die Spalte «Mit dem Paket» ist nötig, weil die EU-Spalte Regeln für Mitglieder beschreibt. Ohne sie entstünde der falsche Eindruck, Vorrang und Vorlagepflicht gälten für die Schweiz gleich wie für Mitgliedstaaten. Bei der Konkordanz steht, dass sie politische Praxis ist und keine Verfassungsregel.

### Volk oder Volk und Stände?

```text
┌──────────────────────────────────────────────────────────┐
│ Die Frage in zwei Sätzen · Stand im Parlament            │ B1
├────────────────────────────┬─────────────────────────────┤
│ Fakultativ: Volksmehr      │ Obligatorisch: Volk+Stände  │ B2
│ Art. 141 BV im Wortlaut    │ Art. 140 BV im Wortlaut     │
├────────────────────────────┴─────────────────────────────┤
│ Präzedenzfälle: 1920 · 1972 · 1992 · 1999 · 2004         │ B3
├────────────────────────────┬─────────────────────────────┤
│ Wer für das Volksmehr ist  │ Wer für das Ständemehr ist  │ B4
├────────────────────────────┴─────────────────────────────┤
│ Offen: Differenzbereinigung ab Frühjahr 2027             │ B5
└──────────────────────────────────────────────────────────┘
```

Eigene Seite, weil dies die offene Differenz zwischen den Räten ist: Der Ständerat beschloss am 30. September 2026 Volks- und Ständemehr, der Nationalrat am 16. Dezember 2026 mit 104 zu 93 das fakultative Referendum.

### Wirtschaftliche Debatte

```text
┌──────────────────────────────────────────────────────────┐
│ Hinweis: Modelle, keine Fakten. Was gemessen wird        │ B1
├────────────────────────────┬─────────────────────────────┤
│ Ecoplan  −4,9 %  −1,65 %   │ BAK  −7,1 %  −4,7 %         │ B2
│ BIP und BIP pro Kopf, Bandbreite, Auftraggeber           │
├──────────────┬─────────────┴───────────┬─────────────────┤
│ Frage        │ Befürworter             │ Kritiker        │ B3
├──────────────┴─────────────────────────┴─────────────────┤
│ Welche Annahme ändert das Ergebnis?                      │ B4
└──────────────────────────────────────────────────────────┘
```

| Block | Regel |
| :--- | :--- |
| B1 | Die Studien messen den Wegfall der Bilateralen I, nicht den Nutzen des neuen Pakets. Das steht vor der ersten Zahl. |
| B2 | BIP und BIP pro Kopf immer zusammen, immer mit Auftraggeber. |
| B3 | Aufbau nach Fragen, nicht nach Lagern. So antworten beide Seiten auf dasselbe. |
| B4 | Nächster Ausbauschritt: Zuwanderung, Substituierbarkeit und Kapitaleinkommen einzeln erklären. |

### Glossar

```text
┌──────────────────────────────────────────────────────────┐
│ A–Z, gefiltert nach Thema                                │ B1
├──────────────────┬──────────────────┬────────────────────┤
│ Begriff          │ Begriff          │ Begriff            │ B2
│ Erklärung · Art. │ Erklärung · Art. │ Erklärung · Art.   │
└──────────────────┴──────────────────┴────────────────────┘
```

Im Fliesstext öffnet derselbe Eintrag als kleines Fenster, ohne die Leseposition zu verlieren. Er lässt sich mit Escape schliessen.

### Quellen und Methode

```text
┌────────────────────────────┬─────────────────────────────┐
│ Fakt und Bewertung: Regeln │ Grenzen des Angebots        │ B1
├────────────────────────────┴─────────────────────────────┤
│ Quellen: amtlich · Gutachten · Positionen · Medien       │ B2
├──────────────────────────────────────────────────────────┤
│ Änderungsprotokoll: Datum, was geändert wurde            │ B3
├──────────────────────────────────────────────────────────┤
│ Impressum: Trägerschaft, Finanzierung, Kontakt, Daten    │ B4
└──────────────────────────────────────────────────────────┘
```

Bei Gutachten steht immer der Auftraggeber. B3 und B4 fehlen im Prototyp, weil Trägerschaft und Finanzierung noch nicht bekannt sind.

## Vor einer Veröffentlichung

- Einstufungen der Wirkung juristisch gegenlesen, zuerst Kantone und Gemeinden. Anhänge der Abkommen von 1999 und 2004 und die fünf nicht geprüften Abkommen nachführen. Den Entwurf 2018 am Originaltext prüfen, bisher liegt nur eine inoffizielle Übersetzung zugrunde.
- Juristisches Gegenlesen aller Übersetzungen, Klartexte und Fallbeispiele, auch der festgestellten Sprachunterschiede.
- Den englischen Text (Rat der EU, 11. Februar 2026) mit der unterzeichneten Fassung abgleichen.
- Bewertungen mit den Gutachten abgleichen. Seitenangaben und Aussagen zu Gutachten, Parteien und Medien stammen aus einer automatischen Auswertung der verlinkten Dokumente. Bei Glaser, Epiney und den zehn Rechtsprofessuren liegen nur Medienberichte und Besprechungen zugrunde.
- Verweise auf EU-Recht (EUV, AEUV, Costa/ENEL) am Originaltext prüfen. EUR-Lex war bei der Ausarbeitung nicht lesbar.
- Das Verfahren nach jeder Session nachführen, das nächste Mal nach der Frühjahrssession 2027.
