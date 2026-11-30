/* Inhalte Schnupperstudium, Teil 3: BWL, Informatik, Soziale Arbeit, Maschinenbau (E5: Daten offen für weitere Fächer).
   Quellen: [Q] belegt im Ordner books/, [E] eigene Formulierung (siehe stoff.md Abschnitt 7-11 und 17-18).
   Alle Zahlen in den Aufgaben sind konstruiert und nachgerechnet. KI-Prüfung 2026-11-10, Fachleute-Check offen (E6). */
(function () {
  "use strict";

  var BA_SATZ = "Berufsgruppen, nicht Studienfächer; mittleres Monatsentgelt (Median) Vollzeit 2025, Bundesagentur für Arbeit, August 2026.";
  var HINWEIS_STANDARD = "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich.";
  var WOCHENLAST_TUD = "TU Dresden: 30 Leistungspunkte je Semester, ein Punkt steht für 30 Arbeitsstunden, das sind 900 Stunden je Semester. Auf etwa 26 Wochen gerechnet sind das rund 35 Stunden pro Woche inklusive Selbststudium. (Eigene Rechnung aus der Studienordnung; andere Hochschulen weichen ab.)";

  /* ---------- Skizzen (eigene Zeichnungen) ---------- */
  var SKIZZE_HEBEL = {
    viewBox: "0 0 360 150",
    beschreibung: "Skizze eines Hebels: Drehpunkt in der Mitte, links der kurze Lastarm von 0,3 Metern mit der Last, rechts der lange Kraftarm von 1,2 Metern mit der Kraft von 200 Newton",
    formen: [
      { tag: "line", a: { x1: "20", y1: "70", x2: "320", y2: "70", stroke: "#4a4a4a", "stroke-width": "8", "stroke-linecap": "round" } },
      { tag: "path", a: { d: "M80 74 L62 112 L98 112 Z", fill: "#8a8a8a", stroke: "#4a4a4a", "stroke-width": "2" } },
      { tag: "line", a: { x1: "20", y1: "28", x2: "20", y2: "62", stroke: "#a02c3c", "stroke-width": "4" } },
      { tag: "path", a: { d: "M12 54 L20 66 L28 54 Z", fill: "#a02c3c" } },
      { tag: "text", text: "Last F₂ = ?", a: { x: "20", y: "20", "font-size": "13", "text-anchor": "start", fill: "#a02c3c" } },
      { tag: "line", a: { x1: "320", y1: "28", x2: "320", y2: "62", stroke: "#1f2a44", "stroke-width": "4" } },
      { tag: "path", a: { d: "M312 54 L320 66 L328 54 Z", fill: "#1f2a44" } },
      { tag: "text", text: "Kraft F₁ = 200 N", a: { x: "320", y: "20", "font-size": "13", "text-anchor": "end", fill: "#1f2a44" } },
      { tag: "line", a: { x1: "20", y1: "128", x2: "80", y2: "128", stroke: "#555", "stroke-width": "2" } },
      { tag: "text", text: "0,3 m", a: { x: "50", y: "144", "font-size": "12", "text-anchor": "middle", fill: "#333" } },
      { tag: "line", a: { x1: "80", y1: "128", x2: "320", y2: "128", stroke: "#555", "stroke-width": "2" } },
      { tag: "text", text: "1,2 m", a: { x: "200", y: "144", "font-size": "12", "text-anchor": "middle", fill: "#333" } }
    ]
  };
  var SKIZZE_BALKEN = {
    viewBox: "0 0 360 150",
    beschreibung: "Skizze eines Balkens von 4 Metern Länge auf zwei Lagern A links und B rechts, eine Last von 800 Newton wirkt einen Meter vom linken Lager entfernt",
    formen: [
      { tag: "line", a: { x1: "40", y1: "70", x2: "320", y2: "70", stroke: "#4a4a4a", "stroke-width": "8", "stroke-linecap": "round" } },
      { tag: "path", a: { d: "M40 76 L24 106 L56 106 Z", fill: "#8a8a8a", stroke: "#4a4a4a", "stroke-width": "2" } },
      { tag: "path", a: { d: "M320 76 L304 106 L336 106 Z", fill: "#8a8a8a", stroke: "#4a4a4a", "stroke-width": "2" } },
      { tag: "text", text: "A", a: { x: "40", y: "124", "font-size": "14", "text-anchor": "middle", fill: "#333" } },
      { tag: "text", text: "B", a: { x: "320", y: "124", "font-size": "14", "text-anchor": "middle", fill: "#333" } },
      { tag: "line", a: { x1: "110", y1: "28", x2: "110", y2: "62", stroke: "#a02c3c", "stroke-width": "4" } },
      { tag: "path", a: { d: "M102 54 L110 66 L118 54 Z", fill: "#a02c3c" } },
      { tag: "text", text: "800 N", a: { x: "110", y: "20", "font-size": "13", "text-anchor": "middle", fill: "#a02c3c" } },
      { tag: "line", a: { x1: "40", y1: "138", x2: "110", y2: "138", stroke: "#555", "stroke-width": "2" } },
      { tag: "text", text: "1 m", a: { x: "75", y: "150", "font-size": "11", "text-anchor": "middle", fill: "#333" } },
      { tag: "line", a: { x1: "110", y1: "138", x2: "320", y2: "138", stroke: "#555", "stroke-width": "2" } },
      { tag: "text", text: "3 m (zusammen 4 m)", a: { x: "215", y: "150", "font-size": "11", "text-anchor": "middle", fill: "#333" } }
    ]
  };

  /* ================= Betriebswirtschaftslehre ================= */
  var BWL = {
    id: "bwl", name: "BWL", farbe: "#9a6b00", symbol: "", aktiv: true,
    symbolSvg: '<path d="M4 21V5.5L13 3v18"/><path d="M13 9l7 2v10"/><path d="M2.5 21h19"/><path d="M7.5 8.5h2M7.5 12h2M7.5 15.5h2M16 14h1.5M16 17.5h1.5"/>',
    dozent: "Frau Hartmann",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Keine Anlage-, Steuer- oder Unternehmensberatung; alle Zahlen sind konstruiert.",
    kurz: "Entscheidungen im Betrieb in Zahlen fassen.",
    arbeitsweise: {
      titel: "Wie BWL arbeitet",
      absaetze: [
        "BWL heißt: eine Entscheidung im Betrieb in Zahlen fassen und danach beurteilen. Das Fach ist breit: Aufbau des Betriebes, Produktion, Absatz, Investition und Finanzierung, Rechnungswesen.",
        "Drei Werkzeuge kommen immer wieder. Du probierst sie gleich selbst aus."
      ],
      kopf: ["Werkzeug", "Was man tut", "Beispiel"],
      tabelle: [
        ["Kosten und Erlöse gegenüberstellen", "Feste und veränderliche Kosten trennen, den Punkt finden, an dem man weder Gewinn noch Verlust macht (Break-even)", "Wie viele Becher Limonade muss ich verkaufen?"],
        ["Buchführen", "Jeden Geschäftsvorfall auf mindestens zwei Konten festhalten, damit ein Dritter die Lage des Unternehmens versteht", "Bilanz: Was habe ich, woher kommt es?"],
        ["Investitionen beurteilen", "Zahlungen über mehrere Jahre vergleichen, auch mit dem Zins", "Lohnt sich eine Maschine für 10.000 €?"]
      ],
      fussnote: "Quellen: Thommen/Achleitner/Gilbert, Allgemeine Betriebswirtschaftslehre (Break-even, Investitionsrechnung); § 238 Abs. 1 HGB (Buchführung); Nickenig, Buchführung; Kahneman, Schnelles Denken, langsames Denken. Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "B1", titel: "Der Limonadenstand", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, nach Thommen/Achleitner/Gilbert, Allgemeine BWL (Break-even)",
        lernziel: "Break-even: ab wann lohnt sich ein Geschäft?",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Du eröffnest einen Limonadenstand. Jeden Monat kostet er 300 € fest (Standmiete, Schild), egal wie viel du verkaufst. Jeder Becher kostet dich 0,40 € in der Herstellung und wird für 1,00 € verkauft.",
            "Die Frage der BWL: Ab wie vielen Bechern lohnt es sich?"] },
          { typ: "vermutung", frage: "Was schätzt du: Wie viele Becher musst du im Monat verkaufen, um nicht draufzuzahlen?",
            optionen: ["Ungefähr 100 Becher", "Ungefähr 500 Becher", "Ungefähr 1.000 Becher"],
            aufloesung: "Jede Schätzung ist willkommen. Gleich rechnest du es aus." },
          { typ: "text", titel: "Der Deckungsbeitrag", absaetze: [
            "Mit jedem verkauften Becher bleibt etwas übrig, um die festen Kosten zu decken: Preis minus veränderliche Kosten. Das nennt man den Deckungsbeitrag pro Stück.",
            "Hier: 1,00 € − 0,40 € = 0,60 € je Becher. Der Break-even-Punkt ist erreicht, wenn die Deckungsbeiträge die festen Kosten genau abdecken. Dort gibt es weder Gewinn noch Verlust."] },
          { typ: "rechnen", frage: "Rechne mit dem Deckungsbeitrag.",
            vorgabe: "Feste Kosten 300 € im Monat. Veränderliche Kosten 0,40 € je Becher. Preis 1,00 € je Becher (Deckungsbeitrag 0,60 €).",
            hinweis: "Becher = feste Kosten geteilt durch Deckungsbeitrag. Für einen Gewinn kommt der Gewinn zu den festen Kosten dazu.",
            felder: [
              { label: "Break-even: Wie viele Becher?", einheit: "Becher", loesung: 500, tol: 0 },
              { label: "Wie viele Becher für 150 € Gewinn?", einheit: "Becher", loesung: 750, tol: 0 },
              { label: "Preis sinkt auf 0,80 €: Break-even bei wie vielen Bechern?", einheit: "Becher", loesung: 750, tol: 0 }
            ],
            erklaerung: "300 geteilt durch 0,60 sind 500 Becher. Für 150 € Gewinn: (300 + 150) geteilt durch 0,60 sind 750 Becher. Bei 0,80 € Preis bleiben nur 0,40 € je Becher übrig: 300 geteilt durch 0,40 sind 750 Becher. Ein kleiner Preisnachlass verlangt viel mehr Verkauf. Die Zahlen sind konstruiert." },
          { typ: "wahl", frage: "Der Break-even ist erreicht. Was ist das Ergebnis des Monats?",
            optionen: [
              { t: "Genau null: weder Gewinn noch Verlust.", ok: true },
              { t: "300 € Gewinn, weil die festen Kosten schon bezahlt sind.", ok: false, warum: "Die festen Kosten sind durch die Deckungsbeiträge gerade gedeckt, nicht darüber hinaus." },
              { t: "300 € Verlust, weil die festen Kosten bleiben.", ok: false, warum: "Die festen Kosten werden ja gerade durch die verkauften Becher gedeckt." }
            ],
            erklaerung: "Richtig. Im Break-even-Punkt werden die Kosten genau durch den Erlös gedeckt. Jeder Becher darüber bringt 0,60 € Gewinn." }
        ]
      },
      {
        id: "B2", titel: "Vier Buchungen", dauer: "ca. 10 Min.", quelle: "eigene Beispiele, Begriffe nach Nickenig, Buchführung",
        lernziel: "Jeder Geschäftsvorfall verändert die Bilanz auf eine von vier Arten.",
        schritte: [
          { typ: "text", titel: "Die Bilanz hat zwei Seiten", absaetze: [
            "Die Buchführung hält jeden Geschäftsvorfall fest. Das Gesetz verlangt, dass ein sachverständiger Dritter damit innerhalb angemessener Zeit einen Überblick über die Lage des Unternehmens bekommt (§ 238 Abs. 1 HGB).",
            "Die Bilanz zeigt zwei Seiten: links Aktiva (was das Unternehmen hat: Kasse, Bank, Waren, Maschinen), rechts Passiva (woher das Geld kommt: Eigenkapital, Darlehen, Schulden). Beide Seiten sind immer gleich groß.",
            "Jeder Geschäftsvorfall berührt mindestens zwei Konten. Es gibt vier Arten, wie sich die Bilanz dabei verändert."] },
          { typ: "text", titel: "Die vier Arten", absaetze: [
            "Aktiv-Tausch: Nur die linke Seite ändert sich, eine Position wird mehr, eine weniger. Die Bilanzsumme bleibt gleich.",
            "Passiv-Tausch: Nur die rechte Seite ändert sich. Die Bilanzsumme bleibt gleich.",
            "Aktiv-Passiv-Mehrung: Beide Seiten werden größer. Die Bilanz wird länger.",
            "Aktiv-Passiv-Minderung: Beide Seiten werden kleiner. Die Bilanz wird kürzer."] },
          { typ: "zuordnen", frage: "Ordne jedem Vorfall die Veränderung der Bilanz zu.",
            paare: [
              { links: "Waren für 200 € werden bar bezahlt (Kasse minus, Waren plus).", rechts: "Aktiv-Tausch" },
              { links: "Ein Kredit über 1.000 € wird aufgenommen und aufs Girokonto überwiesen.", rechts: "Aktiv-Passiv-Mehrung" },
              { links: "Vom Girokonto werden 500 € Kreditrate bezahlt.", rechts: "Aktiv-Passiv-Minderung" },
              { links: "Eine Lieferantenrechnung über 300 € wird durch ein Darlehen abgelöst.", rechts: "Passiv-Tausch" }
            ],
            erklaerung: "Waren kaufen: nur Aktiva ändern sich, ein Aktiv-Tausch. Kredit aufnehmen: Bankguthaben (Aktiva) und Darlehen (Passiva) wachsen, Bilanz länger. Rate zahlen: Bank und Darlehen sinken, Bilanz kürzer. Rechnung durch Darlehen ablösen: Schulden wechseln nur ihre Art, ein Passiv-Tausch." },
          { typ: "wahl", frage: "Welche Veränderung macht die Bilanzsumme größer?",
            optionen: [
              { t: "Aktiv-Passiv-Mehrung", ok: true },
              { t: "Aktiv-Tausch", ok: false, warum: "Beim Tausch bleibt die Summe gleich, nur die Zusammensetzung ändert sich." },
              { t: "Passiv-Tausch", ok: false, warum: "Auch hier bleibt die Summe gleich." }
            ],
            erklaerung: "Nur wenn beide Seiten wachsen, wird die Bilanz länger. Das passiert zum Beispiel bei einer Kreditaufnahme." }
        ]
      },
      {
        id: "B3", titel: "Die Bilanz eines Mini-Betriebs", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, nach Nickenig, Buchführung und § 242 HGB",
        lernziel: "Vermögen und Kapital gegenüberstellen: Eigenkapital ist, was übrig bleibt.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Ein kleiner Betrieb besitzt eine Maschine (30.000 €), Waren im Lager (12.000 €) und ein Bankguthaben (8.000 €). Er hat ein Darlehen von 20.000 € aufgenommen.",
            "Wir stellen die Bilanz auf. Zuerst: Was gehört auf welche Seite?"] },
          { typ: "einteilen", frage: "Auf welche Seite der Bilanz gehört jeder Posten?",
            kategorien: ["Aktiva (was da ist)", "Passiva (woher es kommt)"],
            items: [
              { t: "Maschine: 30.000 €", k: 0 },
              { t: "Waren im Lager: 12.000 €", k: 0 },
              { t: "Bankguthaben: 8.000 €", k: 0 },
              { t: "Darlehen (Fremdkapital): 20.000 €", k: 1 }
            ],
            hinweis: "Aktiva zeigen, was das Unternehmen besitzt. Passiva zeigen, wer das Geld dafür gegeben hat.",
            erklaerung: "Maschine, Waren und Bankguthaben sind Vermögen und stehen links (Aktiva). Das Darlehen ist Geld von außen, also Fremdkapital auf der rechten Seite (Passiva)." },
          { typ: "rechnen", frage: "Wie hoch ist das Eigenkapital?",
            vorgabe: "Die Bilanz muss auf beiden Seiten gleich groß sein. Passiva = Eigenkapital + Fremdkapital.",
            hinweis: "Eigenkapital = Vermögen minus Fremdkapital.",
            felder: [
              { label: "Summe der Aktiva (Vermögen)", einheit: "€", loesung: 50000, tol: 0 },
              { label: "Eigenkapital", einheit: "€", loesung: 30000, tol: 0 }
            ],
            erklaerung: "30.000 + 12.000 + 8.000 sind 50.000 € Vermögen. Davon sind 20.000 € geliehen. Das Eigenkapital ist der Rest: 30.000 €. Es ist immer das, was nach Abzug der Schulden übrig bleibt." },
          { typ: "wahl", frage: "Der Betrieb nimmt ein weiteres Darlehen über 10.000 € auf, das aufs Bankkonto geht. Wie hoch ist das Eigenkapital danach?",
            optionen: [
              { t: "Unverändert 30.000 €", ok: true },
              { t: "40.000 €, weil mehr Geld da ist", ok: false, warum: "Das Geld ist geliehen. Mit dem Darlehen wachsen auch die Schulden." },
              { t: "20.000 €, weil die Schulden steigen", ok: false, warum: "Es steigen Vermögen und Schulden gleichzeitig um 10.000 €." }
            ],
            erklaerung: "Beide Seiten wachsen um 10.000 €: Bankguthaben und Darlehen. Das Eigenkapital bleibt 30.000 €. Das ist die Aktiv-Passiv-Mehrung aus der vorigen Station." }
        ]
      },
      {
        id: "B4", titel: "Das Projekt, in das schon so viel geflossen ist", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, nach Kahneman, Schnelles Denken, langsames Denken",
        lernziel: "Nur Künftiges zählt. Versunkene Kosten sind kein Grund weiterzumachen.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Eine Firma entwickelt seit zwei Jahren eine App. Bisher hat das 80.000 € gekostet. Zur Fertigstellung fehlen noch 50.000 €. Man erwartet, dass die fertige App 40.000 € einbringt.",
            "Die Geschäftsführung fragt: Weitermachen oder aufhören?"] },
          { typ: "vermutung", frage: "Was ist dein Bauchgefühl?",
            optionen: ["Weitermachen, die 80.000 € sollen nicht umsonst gewesen sein", "Aufhören, es lohnt sich nicht mehr", "Ich weiß es nicht"],
            aufloesung: "Dein Bauchgefühl ist normal. Fast alle spüren den Zug, nach so viel Einsatz weiterzumachen. Gleich siehst du, wie die BWL damit umgeht." },
          { typ: "wahl", frage: "Welche Zahlen gehören in die Entscheidung?",
            optionen: [
              { t: "Nur das, was jetzt noch kommt: 50.000 € Ausgaben gegen 40.000 € Einnahmen.", ok: true },
              { t: "Auch die 80.000 €, die schon ausgegeben wurden.", ok: false, warum: "Das Geld ist weg, egal ob die Firma weitermacht oder aufhört. Es kann die Entscheidung nicht mehr verändern." },
              { t: "Nur die 80.000 €, weil sie die größte Zahl sind.", ok: false, warum: "Die Größe der Zahl macht sie nicht wichtig. Entscheidend ist, was sich durch die Entscheidung noch ändert." }
            ],
            erklaerung: "Weitermachen bringt 40.000 − 50.000 = −10.000 €. Aufhören bringt 0 €. Rein rechnerisch ist Aufhören besser. Die 80.000 € sind versunkene Kosten und zählen nicht. Kahneman nennt es den Fehlschluss der versunkenen Kosten." },
          { typ: "abwaegen", frage: "Die 40.000 € sind eine Prognose. Wie siehst du das?",
            seiten: [
              { id: "a", titel: "Aufhören", text: "Auf dem Papier verliert die Firma bei jedem weiteren Euro. Wer die Prognose für realistisch hält, sollte das Projekt beenden." },
              { id: "b", titel: "Weitermachen", text: "Prognosen sind unsicher. Vielleicht bringt die App 70.000 € ein, oder das Wissen aus dem Projekt hilft bei der nächsten. Dann kann Weitermachen richtig sein, aber aus einem Grund in der Zukunft, nicht wegen der 80.000 €." }
            ],
            rueckmeldung: "Beides ist begründbar. Der Kern: Prognosen darf man anzweifeln, versunkene Kosten nicht als Argument nehmen. Das ist ein Beispiel dafür, dass BWL Rechenverfahren und ihre Grenzen zusammen lehrt." }
        ]
      },
      {
        id: "B5", titel: "Lohnt sich die Maschine?", dauer: "ca. 15 Min.", quelle: "eigene Zahlen, nach Thommen/Achleitner/Gilbert (Investitionsrechnung) und Wöhe/Döring/Brösel",
        lernziel: "Eine Investition über mehrere Jahre beurteilen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum so zäh?", absaetze: [
            "Investitionsrechnung ist ein Teil der BWL, der aus vielen kleinen Rechenschritten besteht. Diese Station ist deshalb bewusst langwierig. Wenn sie dir Spaß macht, ist das ein gutes Zeichen. Wenn sie dich nervt, ist das auch eine ehrliche Antwort.",
            "Der Fall: Eine Maschine kostet 10.000 €. Sie bringt vier Jahre lang jedes Jahr 3.000 € Rückfluss."] },
          { typ: "rechnen", frage: "Wann hat sich die Maschine bezahlt gemacht?",
            vorgabe: "Anschaffung 10.000 €, Rückfluss 3.000 € pro Jahr. Der Zins bleibt vorerst außen vor.",
            hinweis: "Amortisationsdauer = Anschaffung geteilt durch Rückfluss pro Jahr.",
            felder: [
              { label: "Amortisationsdauer (eine Nachkommastelle)", einheit: "Jahre", loesung: 3.3, tol: 0.05 }
            ],
            erklaerung: "10.000 geteilt durch 3.000 sind etwa 3,3 Jahre. Die Maschine ist nach gut drei Jahren bezahlt." },
          { typ: "text", titel: "Aber Geld hat einen Zeitwert", absaetze: [
            "1.000 € heute sind mehr wert als 1.000 € in vier Jahren, weil man das Geld inzwischen anlegen könnte. Darum zinst man künftige Zahlungen auf heute ab: Barwert = Rückfluss geteilt durch (1 + Zins) hoch Jahr.",
            "Die Summe der Barwerte minus die Anschaffung heißt Kapitalwert. Ist er größer als null, lohnt sich die Investition bei diesem Zins."] },
          { typ: "rechnen", frage: "Rechne den Kapitalwert bei einem Zinssatz von 5 %.",
            vorgabe: "Barwert = 3.000 € geteilt durch 1,05 hoch Jahr. Rundung auf zwei Nachkommastellen, kleine Abweichungen sind erlaubt.",
            hinweis: "Für Jahr 2 rechnest du 3.000 durch 1,05 mal 1,05, für Jahr 3 mal 1,05 drei Mal und so weiter.",
            felder: [
              { label: "Barwert Jahr 1", einheit: "€", loesung: 2857.14, tol: 1 },
              { label: "Barwert Jahr 2", einheit: "€", loesung: 2721.09, tol: 1 },
              { label: "Barwert Jahr 3", einheit: "€", loesung: 2591.51, tol: 1 },
              { label: "Barwert Jahr 4", einheit: "€", loesung: 2468.11, tol: 1 },
              { label: "Kapitalwert (Summe der Barwerte minus 10.000 €)", einheit: "€", loesung: 637.85, tol: 1.5 }
            ],
            erklaerung: "Die vier Barwerte sind etwa 2.857,14 €, 2.721,09 €, 2.591,51 € und 2.468,11 €. Zusammen 10.637,85 €. Minus 10.000 € ergibt einen Kapitalwert von +637,85 €: Bei 5 % lohnt sich die Maschine." },
          { typ: "rechnen", frage: "Jetzt verlangt dein Geld 8 % Zins. Was passiert?",
            vorgabe: "Rechne mit demselben Rückfluss. Summe der vier Barwerte bei 8 % ist rund 9.936,38 €.",
            hinweis: "Kapitalwert = Summe der Barwerte minus Anschaffung.",
            felder: [
              { label: "Kapitalwert bei 8 %", einheit: "€", loesung: -63.62, tol: 1.5 }
            ],
            erklaerung: "9.936,38 € minus 10.000 € sind −63,62 €. Bei 8 % lohnt sich die Maschine nicht mehr. Die Entscheidung kippt mit dem Zinssatz." },
          { typ: "wahl", frage: "Was zeigt dieses Beispiel?",
            optionen: [
              { t: "Das Ergebnis hängt an den Annahmen, hier am Zinssatz.", ok: true },
              { t: "Eine Investition lohnt sich immer, wenn sie sich irgendwann bezahlt macht.", ok: false, warum: "Bezahlt gemacht hat sich die Maschine in beiden Fällen nach 3,3 Jahren. Trotzdem fällt der Kapitalwert bei 8 % negativ aus." },
              { t: "Der Zins spielt bei Investitionen keine Rolle.", ok: false, warum: "Er entscheidet hier über Ja oder Nein." }
            ],
            erklaerung: "BWL rechnet nicht nur, sondern prüft auch, wovon das Ergebnis abhängt. Hier genügt ein Zinssatz von 5 % oder 8 %, um die Antwort umzukehren." }
        ]
      }
    ],
    bonus: [{ id: "B6", titel: "Die Stecknadelfabrik (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Bachelor Wirtschaftswissenschaften (Studienordnung vom 16.8.2024) und HTW Dresden, Bachelor Betriebswirtschaft (WS 2024/25). Andere Hochschulen weichen ab.",
      punkte: [
        "TU Dresden: sechs Semester, 180 Leistungspunkte. Der Pflichtbereich enthält Einführung in die BWL und Organisation, Grundlagen des Rechnungswesens, Jahresabschluss, Investition und Finanzierung, Marketing, Einführung in die VWL, Mikro- und Makroökonomie.",
        "Dazu Mathematik und Statistik: Analysis, Lineare Algebra, Deskriptive und Induktive Statistik. Außerdem Privatrecht, wissenschaftliches Arbeiten und eine Berufspraxis von 135 Stunden.",
        "Die Ablaufpläne findest du auf den Seiten der Hochschulen.",
        "HTW Dresden: sieben Semester einschließlich Praktikum, praxisbezogener und managementorientierter Zuschnitt, Englisch mindestens B2.",
        "Die Lehrbücher zeigen die Spannweite des Fachs: Allgemeine BWL (Wöhe, rund 1.500 Seiten), Buchführung, Statistik, Controlling und Volkswirtschaft (Mankiw/Taylor, über 1.000 Seiten).",
        "Wie die Zulassung geregelt ist, hängt von der Hochschule ab. Eine Übersicht bietet hochschulkompass.de."
      ],
      wochenlast: WOCHENLAST_TUD
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Es wird gerechnet, viel.", "Statistik, Buchführung und Investitionsrechnung sind Teil des Pflichtprogramms. Mathematik (Analysis, Lineare Algebra) kommt dazu."],
        ["Das Fach ist sehr breit.", "Die Bundesagentur unterscheidet vier Tätigkeitsfelder. Spezialisieren kannst du dich erst nach dem Überblick."],
        ["Der Berufseinstieg ist ein Wettbewerb.", "2025 stagnierte die Beschäftigung. Im Feld Unternehmensführung, -beratung und -verwaltung wurden 15.000 Stellen neu gemeldet, 19 % weniger als im Vorjahr. Die Arbeitslosenquote in diesem Feld stieg von 2,0 auf 2,4 %, im Gesamtfeld Wirtschaftswissenschaften liegt sie bei 3,0 %. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.4)"],
        ["Auch Profis entscheiden falsch.", "Wer BWL studiert, lernt Verfahren und ihre Grenzen: versunkene Kosten, Ankereffekt und andere Denkfehler beschreibt Daniel Kahneman."],
        ["Abbruch: eine Zahl mit Vorbehalt.", "Von den Studienanfängern 2016/17 in Wirtschaftswissenschaften an Universitäten haben schätzungsweise 27 % das Studium ohne Abschluss verlassen (an Hochschulen für angewandte Wissenschaften 17 %). Schätzung, nur deutsche Studierende, BWL und VWL zusammen. (DZHW Brief 05/2022)"],
        ["Das Gehalt streut stark.", "Wirtschaftswissenschaftliche Berufe: im Median 7.321 € im Westen und 6.146 € im Osten (brutto, Vollzeit, 2025). Das sind Berufe, nicht Studienfächer; die Streuung ist groß. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 1.6)"]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Unternehmensführung, -beratung und -verwaltung: das größte Feld (zum Beispiel Controlling, Personal, Organisation).",
        "Handel, Vertrieb, Verkehr und Logistik.",
        "Finanzen, Rechnungswesen, Steuerberatung und Wirtschaftsprüfung.",
        "Rein volkswirtschaftliche Tätigkeiten sind ein sehr kleines Feld. Wer VWL studiert, landet nur selten in einer rein volkswirtschaftlichen Stelle."
      ],
      zahlen: [
        ["2,3 Mio.", "Erwerbstätige in wirtschaftswissenschaftlichen Tätigkeiten (2025), davon 1,5 Mio. sozialversicherungspflichtig"],
        ["56 %", "der Beschäftigten in Unternehmensführung, -beratung und -verwaltung (824.000)"],
        ["25 %", "in Handel, Vertrieb, Verkehr und Logistik (376.000)"],
        ["19 %", "in Finanzen, Rechnungswesen, Steuerberatung und Wirtschaftsprüfung (275.000)"]
      ],
      zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt, Kapitel 2.4 (Wirtschaftswissenschaften), sozialversicherungspflichtig Beschäftigte 2025. Rein volkswirtschaftliche Tätigkeiten: 8.000 (0,5 %). " + BA_SATZ
    }
  };

  /* ================= Informatik ================= */
  var INFORMATIK = {
    id: "informatik", name: "Informatik", farbe: "#5b3fa0", symbol: "01", aktiv: true,
    dozent: "Herr Nguyen",
    hinweis: HINWEIS_STANDARD,
    kurz: "Probleme in Schritte zerlegen und prüfen, ob sie stimmen.",
    arbeitsweise: {
      titel: "Wie Informatik arbeitet",
      absaetze: [
        "Informatik ist weniger „Apps bauen“ als ein Problem so genau beschreiben, dass eine Maschine es lösen kann, und dann zeigen, wie gut das geht. Vier Dinge kommen immer wieder:"
      ],
      punkte: [
        "Algorithmen und Laufzeit: Entscheidend ist, wie die Zeit mit der Größe der Eingabe wächst, nicht der einzelne Faktor.",
        "Programmieren: Variablen, Schleifen, Funktionen. Das lernt man mit eigenen kleinen Programmen.",
        "Logik: Mit einer Wahrheitstafel lässt sich jede Formel prüfen. Bei n Aussagen sind es 2ⁿ Zeilen. Bei 100 Aussagen wäre selbst der schnellste Rechner überfordert.",
        "Grenzen des Berechenbaren: Manche Fragen kann kein Programm lösen, egal wie viel Zeit es bekommt."
      ],
      fussnote: "Quellen: Cormen u. a., Algorithmen (Kap. 1, 34); Downey, Think Python; Schöning, Logik für Informatiker; Hoffmann, Theoretische Informatik; Harvard CS50 (Lizenz CC BY-NC-SA 4.0). Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "I1", titel: "Lampen und Zahlen", dauer: "ca. 10 Min.", quelle: "eigene Aufgaben, nach Ernst/Schmidt/Beneken, Grundkurs Informatik (Dualsystem)",
        lernziel: "Das Dualsystem: Zahlen aus Ein und Aus.",
        schritte: [
          { typ: "text", titel: "Ein Computer kennt nur Ein und Aus", absaetze: [
            "Im Inneren kennt ein Computer nur zwei Zustände: Strom oder kein Strom, an oder aus. Trotzdem rechnet er mit großen Zahlen. Wie geht das?",
            "Stell dir vier Lampen nebeneinander vor. Sie haben die Werte 8, 4, 2 und 1. Eine leuchtende Lampe zählt mit ihrem Wert, eine dunkle zählt nicht. Die angezeigte Zahl ist die Summe der leuchtenden Lampen."] },
          { typ: "schalter", frage: "Stelle die Lampen ein",
            aufgaben: [
              { anweisung: "Schalte die Lampen so: an, aus, an, an (von links nach rechts). Welche Zahl wird angezeigt? Tippe auf die Lampen, bis du es siehst, und drücke dann Prüfen.", werte: [8, 4, 2, 1], ziel: 11, erklaerung: "8 + 2 + 1 = 11. Das Muster an, aus, an, an steht also für die Zahl 11." },
              { anweisung: "Stelle die Zahl 13 ein.", werte: [8, 4, 2, 1], ziel: 13, hinweis: "13 = 8 + 4 + 1.", erklaerung: "13 = 8 + 4 + 1: die Lampen 8, 4 und 1 leuchten, die 2 bleibt dunkel. Im Dualsystem schreibt man das 1101." },
              { anweisung: "Mit sechs Lampen (32, 16, 8, 4, 2, 1): Stelle die Zahl 53 ein.", werte: [32, 16, 8, 4, 2, 1], ziel: 53, hinweis: "Fang bei der größten Lampe an, die noch hineinpasst: 32. Dann bleibt 21.", erklaerung: "53 = 32 + 16 + 4 + 1. Als Dualzahl: 110101." }
            ] },
          { typ: "wahl", frage: "Wie viele verschiedene Zahlen kann man mit vier Lampen anzeigen (die 0 mitgezählt)?",
            optionen: [
              { t: "16 (von 0 bis 15)", ok: true },
              { t: "4", ok: false, warum: "Vier Lampen sind vier Stellen, aber jede Stelle verdoppelt die Möglichkeiten." },
              { t: "8", ok: false, warum: "Das wäre die größte Lampe allein. Mit allen vier sind es mehr." }
            ],
            erklaerung: "Jede Lampe verdoppelt die Zahl der Möglichkeiten: 2 · 2 · 2 · 2 = 16. Mit 8 + 4 + 2 + 1 = 15 als größter Zahl kommt man von 0 bis 15." }
        ]
      },
      {
        id: "I2", titel: "Zahl raten", dauer: "ca. 10 Min.", quelle: "eigene Aufgabe, nach CS50 Woche 3 (Suchen und Laufzeit)",
        lernziel: "Gut suchen: Die Mitte fragen halbiert die Möglichkeiten.",
        schritte: [
          { typ: "raten", frage: "Ich denke an eine Zahl",
            einleitung: "Die App hat sich eine Zahl zwischen 1 und 100 gedacht. Rate sie. Nach jedem Tipp sagt sie dir, ob die gesuchte Zahl größer oder kleiner ist.",
            von: 1, bis: 100, ziel: 73,
            erklaerung: "Das ging mit einer Strategie bestimmt schneller als durch Durchprobieren. Gleich kommt die beste." },
          { typ: "text", titel: "Die Strategie: immer die Mitte", absaetze: [
            "Wer immer in der Mitte fragt, halbiert die Zahl der Möglichkeiten. Bei 1 bis 100 ist die erste Frage 50. Dann bleiben nur noch 50 Zahlen übrig, nach der nächsten Frage 25, dann etwa 12, 6, 3, 2 und 1.",
            "Das nennt man binäre Suche. Probiert man dagegen der Reihe nach alle Zahlen durch (lineare Suche), können es bis zu 100 Fragen werden."] },
          { typ: "wahl", frage: "Wie viele Fragen braucht man höchstens, wenn man bei 1 bis 100 immer die Mitte fragt?",
            optionen: [
              { t: "7 Fragen", ok: true },
              { t: "50 Fragen", ok: false, warum: "So viele wären es, wenn man der Reihe nach alle Zahlen bis 50 durchprobiert." },
              { t: "100 Fragen", ok: false, warum: "Das wäre das Durchprobieren der Reihe nach, im ungünstigsten Fall." }
            ],
            erklaerung: "Nach 7 Fragen kann man 2⁷ = 128 Möglichkeiten unterscheiden, und das reicht für 100 Zahlen. Wer bei 1 bis 1.000.000 fragt, braucht höchstens 20 Fragen. Das ist die Kraft des Halbierens." }
        ]
      },
      {
        id: "I3", titel: "Karten von Hand sortieren", dauer: "ca. 10 Min.", quelle: "eigene Zahlenreihe, nach Cormen u. a., Algorithmen (Sortieren durch Einfügen)",
        lernziel: "Einen Algorithmus von Hand ausführen und seine Laufzeit abschätzen.",
        schritte: [
          { typ: "text", titel: "Sortieren durch Einfügen", absaetze: [
            "Sechs Karten liegen in der Reihenfolge 7, 3, 5, 1, 6, 2. Du sortierst sie wie Spielkarten auf der Hand: Der linke Teil ist schon sortiert. Immer die nächste Karte schiebst du an die richtige Stelle in den sortierten Teil.",
            "Start: Sortiert: 7 · Offen: 3 5 1 6 2. Wie sehen die Zustände nach jedem weiteren Schritt aus?"] },
          { typ: "ordnen", frage: "Bring die fünf Zwischenzustände in die richtige Reihenfolge.",
            bausteine: [
              { rolle: "1", t: "Sortiert: 3 7 · Offen: 5 1 6 2" },
              { rolle: "2", t: "Sortiert: 3 5 7 · Offen: 1 6 2" },
              { rolle: "3", t: "Sortiert: 1 3 5 7 · Offen: 6 2" },
              { rolle: "4", t: "Sortiert: 1 3 5 6 7 · Offen: 2" },
              { rolle: "5", t: "Sortiert: 1 2 3 5 6 7 · Offen: nichts" }
            ],
            hinweis: "Mit jedem Schritt wird der sortierte Teil um eine Karte länger.",
            erklaerung: "Jede Karte wird in den sortierten Teil eingeschoben: die 3 vor die 7, die 5 dazwischen, die 1 ganz nach vorn, die 6 vor die 7, die 2 an zweiter Stelle." },
          { typ: "wahl", frage: "Statt 6 Karten sind es 60, also zehnmal so viele. Wie sieht es mit dem Aufwand aus?",
            optionen: [
              { t: "Etwa hundertmal so viel Arbeit", ok: true },
              { t: "Etwa zehnmal so viel Arbeit", ok: false, warum: "Das wäre so, wenn jede Karte nur einmal angefasst würde. Beim Einfügen muss man aber jede Karte mit vielen anderen vergleichen." },
              { t: "Etwa gleich viel Arbeit", ok: false, warum: "Mit mehr Karten wächst die Arbeit, die Frage ist nur, wie schnell." }
            ],
            erklaerung: "Beim Einfügen wächst die Arbeit etwa mit dem Quadrat der Kartenzahl (n mal n). Zehnmal so viele Karten bedeuten etwa 10 · 10 = 100-mal so viel Arbeit. Genau solche Abhängigkeiten von der Eingabegröße untersucht die Informatik." }
        ]
      },
      {
        id: "I4", titel: "Programm im Kopf ausführen", dauer: "ca. 10 Min.", quelle: "eigene Aufgabe, nach Downey, Think Python (for-Schleife)",
        lernziel: "Variablen mitschreiben. Der Endwert von range gehört nicht dazu.",
        schritte: [
          { typ: "text", titel: "Das Programm", absaetze: [
            "Hier ist ein kleines Python-Programm:",
            "summe = 0",
            "for i in range(1, 5):",
            "    summe = summe + i",
            "print(summe)",
            "Die Schleife läuft mit i = 1, 2, 3, … Wichtig: range(1, 5) beginnt bei 1 und hört vor der 5 auf. Die 5 selbst ist nicht dabei."] },
          { typ: "rechnen", frage: "Führe das Programm im Kopf aus. Wie groß ist summe nach jedem Durchgang?",
            vorgabe: "Vorher: summe = 0.",
            hinweis: "Durchgang 1 hat i = 1, Durchgang 2 hat i = 2 und so weiter bis zum letzten Wert von range.",
            felder: [
              { label: "summe nach Durchgang 1 (i = 1)", loesung: 1, tol: 0 },
              { label: "summe nach Durchgang 2 (i = 2)", loesung: 3, tol: 0 },
              { label: "summe nach Durchgang 3 (i = 3)", loesung: 6, tol: 0 },
              { label: "summe nach Durchgang 4 (i = 4), das gibt print aus", loesung: 10, tol: 0 }
            ],
            erklaerung: "0 + 1 = 1, dann 1 + 2 = 3, dann 3 + 3 = 6, dann 6 + 4 = 10. Danach endet die Schleife, print zeigt 10. Die 5 wird nicht addiert." },
          { typ: "wahl", frage: "Das Programm sollte eigentlich 1 + 2 + 3 + 4 + 5 = 15 ausgeben. Welche Zeile macht das?",
            optionen: [
              { t: "for i in range(1, 6):", ok: true },
              { t: "for i in range(1, 5):", ok: false, warum: "Das ist die Zeile von oben, sie ergibt 10." },
              { t: "for i in range(0, 5):", ok: false, warum: "Das zählt 0, 1, 2, 3, 4 und ergibt auch 10. Die 0 ändert die Summe nicht, die 5 fehlt weiter." }
            ],
            erklaerung: "Der zweite Wert von range ist die Grenze, die nicht mehr erreicht wird. Für 5 als letzten Wert muss er 6 heißen. Solche Fehler zu finden, indem man das Programm mitschreibt, ist eine Grundfertigkeit." }
        ]
      },
      {
        id: "I5", titel: "Das Prüfprogramm, das es nicht gibt", dauer: "ca. 15 Min.", quelle: "eigene Aufgabe, nach Cormen u. a., Kap. 34, und Hoffmann, Theoretische Informatik; Turing 1936",
        lernziel: "Ausblick: Es gibt Fragen, die kein Programm beantworten kann. Diese Station ist absichtlich abstrakt.",
        schritte: [
          { typ: "text", titel: "Ein Ausblick", absaetze: [
            "Diese Station zeigt, wie Theoretische Informatik schmeckt. Sie ist bewusst abstrakt. Im Studienplan der TU Dresden steht das Thema erst im 3. und 4. Semester (Automaten- und Berechenbarkeitstheorie, Logik und Komplexität), nicht im ersten Jahr.",
            "Die Frage: Gibt es ein Programm Halt?, das von jedem anderen Programm sagen kann, ob es irgendwann anhält oder ewig läuft? Alan Turing hat 1936 gezeigt: nein. Die Beweisidee ist ein Widerspruch."] },
          { typ: "ordnen", frage: "Bring die vier Bausteine des Beweises in die richtige Reihenfolge.",
            bausteine: [
              { rolle: "1", t: "Annahme: Es gibt ein Programm Halt?, das von jedem Programm sagt, ob es irgendwann anhält." },
              { rolle: "2", t: "Wir bauen daraus ein Programm Trick: Es fragt Halt?, ob ein Programm bei sich selbst als Eingabe anhält, und tut dann das Gegenteil. Hält es an, läuft Trick ewig. Hält es nicht an, endet Trick." },
              { rolle: "3", t: "Wir lassen Trick auf sich selbst los: Hält Trick, dann läuft es ewig. Läuft es ewig, dann hält es. Beides ist ein Widerspruch." },
              { rolle: "4", t: "Also war die Annahme falsch: Ein solches Programm Halt? kann es nicht geben." }
            ],
            hinweis: "Ein Widerspruchsbeweis beginnt mit der Annahme und endet damit, dass die Annahme falsch war.",
            erklaerung: "Man nimmt das Gegenteil dessen an, was man zeigen will, und führt es zum Widerspruch. Genau so läuft der Beweis hier: Annahme, Konstruktion von Trick, Selbstanwendung, Schluss. Das Ergebnis: Es gibt Fragen über Programme, die kein Programm beantworten kann, egal wie viel Zeit es bekommt." },
          { typ: "abwaegen", frage: "Hat dich das gereizt?",
            seiten: [
              { id: "a", titel: "Ja, das vertiefe ich gern", text: "Dir gefällt es, genau zu denken und Dinge zu beweisen, auch wenn sie sich nicht anfassen lassen." },
              { id: "b", titel: "Nein, das ist mir zu abstrakt", text: "Du magst es lieber konkret: bauen, ausprobieren, Ergebnisse sehen. Auch das gibt es in der Informatik, aber die Theorie gehört zum Studium dazu." }
            ],
            rueckmeldung: "Beides ist eine ehrliche Antwort. In der Informatik gehören Programmieren und Theorie zusammen. Wenn dir diese Station gar nichts gegeben hat, ist das ein Hinweis, den du ernst nehmen darfst." }
        ]
      }
    ],
    bonus: [{ id: "I6", titel: "Eine Aufgabe automatisieren (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Bachelor Informatik (Studienordnung vom 22.5.2025). Andere Hochschulen weichen ab.",
      punkte: [
        "Sechs Semester, 180 Leistungspunkte, 30 je Semester.",
        "1. Semester: Lineare Algebra und Analysis (9 Punkte), Grundlagen der Technischen Informatik (5), Programmierung und RoboLab (9), Grundlagen der Mensch-Computer-Interaktion (5), Schlüsselkompetenzen (5).",
        "2. Semester: Diskrete Strukturen (7), Algorithmen und Datenstrukturen (6), Softwaretechnologie (5), Rechnerarchitektur und Hardwarelabor (9).",
        "Später folgen im 3. Semester Automaten- und Berechenbarkeitstheorie und im 4. Semester Logik und Komplexität. Dort begegnet dir die Idee aus der letzten Station.",
        "Der Studienbereich wächst: rund 266.000 Studierende in Informatik im Studienjahr 2024/25, 39.000 Abschlüsse 2024. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.2; Studienbereich, nicht dasselbe wie das Studienfach)"
      ],
      wochenlast: WOCHENLAST_TUD
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Mathematik, Logik und Theorie nehmen viel Raum ein.", "Wer „spielen und Apps bauen“ erwartet, trifft zuerst auf Beweise. Im ersten Jahr stehen Lineare Algebra, Analysis und Diskrete Strukturen im Plan."],
        ["Nur ein Fünftel Frauen.", "21 % der Informatik-Studierenden sind Frauen. (Statistisches Bundesamt)"],
        ["Viele verlassen das Studium.", "Von den Studienanfängern 2016/17 im Uni-Bachelor Informatik haben schätzungsweise 42 % ohne Abschluss aufgehört (an Hochschulen für angewandte Wissenschaften 30 %). Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022)"],
        ["Der Arbeitsmarkt wird rauer.", "2025 stieg die Arbeitslosenquote in IT-Berufen auf 4,5 %, bei hochqualifizierten IKT-Fachleuten auf 3,5 %. Der Stellenbestand sank auf rund 13.000 (−22 %), den niedrigsten Stand seit 2015. Engpässe in der Softwareentwicklung waren nicht mehr sichtbar. Die Bundesagentur nennt als Gründe Konjunktur, Strukturwandel und den Einsatz von Künstlicher Intelligenz. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.2)"],
        ["Weiterlernen bleibt Pflicht.", "Die Bundesagentur schreibt, die KI erhöhe den Bedarf an kontinuierlicher Weiterbildung."],
        ["Das Gehalt ist gut.", "IKT-Fachleute in Vollzeit: im Mittel 6.114 € (West 6.190 €, Ost 5.691 €), hochqualifizierte Tätigkeiten 6.501 €. Zum Vergleich: alle Berufe 4.448 €. Das sind Berufe, nicht Studienfächer. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.2)"]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Softwareentwicklung, IT-Beratung, Betrieb und Sicherheit, Daten: die wichtigsten Felder.",
        "Der Anteil der IKT-Beschäftigten mit Hochschulabschluss ist von 43 % (2015) auf 52 % (2025) gestiegen.",
        "Nach dem Bachelor ist ein Master häufig.",
        "Mehr zu Berufen findest du im BERUFENET der Bundesagentur."
      ],
      zahlen: [
        ["1,6 Mio.", "IKT-Erwerbstätige (2025), rund 700.000 mehr als 2015"],
        ["1,15 Mio.", "davon sozialversicherungspflichtig beschäftigt"],
        ["52 %", "davon mit Hochschulabschluss (2015: 43 %)"]
      ],
      zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt, Kapitel 2.2 (Informatik und IKT). " + BA_SATZ
    }
  };

  /* ================= Soziale Arbeit ================= */
  var SOZIALE_ARBEIT = {
    id: "sozialearbeit", name: "Soziale Arbeit", farbe: "#c0522b", symbol: "", symbolSvg: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M12 17s-3-1.8-3-3.8A1.7 1.7 0 0 1 12 12.4a1.7 1.7 0 0 1 3 .8C15 15.2 12 17 12 17z"/>', aktiv: true,
    dozent: "Frau Albrecht",
    hinweis: "Übungsfall, konstruiert, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Keine Beratung, keine Rechtsauskunft, keine Einschätzung echter Fälle.",
    kurz: "Fälle verstehen, Hilfe planen, zwischen Hilfe und Kontrolle.",
    arbeitsweise: {
      titel: "Wie Soziale Arbeit arbeitet",
      absaetze: [
        "Soziale Arbeit ist ein Beruf zwischen Hilfe und Kontrolle. Er unterstützt Menschen und handelt zugleich im Auftrag des Staates. Dieses Doppelmandat gehört zum Alltag des Berufs.",
        "Drei Dinge übst du in den Stationen: einen Fall in fünf Schritten bearbeiten, Gesetze im Wortlaut lesen und eine Berufsethik anwenden. Alle Fälle sind konstruiert."
      ],
      kopf: ["Schritt", "Was man tut"],
      tabelle: [
        ["1. Bedarf erfassen", "Die Lage verstehen: Was belastet, was trägt? (Assessment)"],
        ["2. Hilfe planen", "Mit den Betroffenen Ziele und Leistungen festlegen (Hilfeplan)"],
        ["3. Dienste organisieren", "Die passenden Stellen und Menschen einbinden"],
        ["4. Verlauf kontrollieren", "Prüfen, ob die Hilfe wirkt"],
        ["5. Auswerten", "Ergebnis bewerten, Hilfe anpassen oder beenden (Evaluation)"]
      ],
      fussnote: "Quellen: Thole (Hrsg.), Grundriss Soziale Arbeit (Hilfe und Kontrolle); Galuske/Thole (Hrsg.), Vom Fall zum Management (fünf Schritte); Kreft/Müller, Methodenlehre; SGB VIII (gesetze-im-internet.de); DBSH, Berufsethik, 2. Auflage 2024. Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "S1", titel: "Ein Gesetz lesen", dauer: "ca. 10 Min.", quelle: "§ 1 SGB VIII im Wortlaut (gesetze-im-internet.de); Fragen eigene Formulierung",
        lernziel: "Originaltext lesen. Hilfe und Kontrolle stehen schon im ersten Paragrafen.",
        schritte: [
          { typ: "text", titel: "Das Gesetz der Kinder- und Jugendhilfe", absaetze: [
            "Soziale Arbeit arbeitet mit Gesetzen. Das wichtigste für die Kinder- und Jugendhilfe ist das Achte Buch des Sozialgesetzbuchs (SGB VIII). Du liest hier den Originaltext:"],
            zitat: "(1) Jeder junge Mensch hat ein Recht auf Förderung seiner Entwicklung und auf Erziehung zu einer selbstbestimmten, eigenverantwortlichen und gemeinschaftsfähigen Persönlichkeit.\n(2) Pflege und Erziehung der Kinder sind das natürliche Recht der Eltern und die zuvörderst ihnen obliegende Pflicht. Über ihre Betätigung wacht die staatliche Gemeinschaft.",
            zitatQuelle: "§ 1 Abs. 1 und 2 SGB VIII",
            absaetze2: ["„Zuvörderst“ heißt: an erster Stelle."] },
          { typ: "wahl", frage: "Wer hat nach Absatz 1 ein Recht auf Förderung?",
            optionen: [
              { t: "Jeder junge Mensch.", ok: true },
              { t: "Nur Kinder, deren Eltern Hilfe beantragen.", ok: false, warum: "Der Satz sagt „jeder“. Er knüpft das Recht nicht an einen Antrag." },
              { t: "Nur Kinder, bei denen das Jugendamt Probleme feststellt.", ok: false, warum: "Das Recht gilt allgemein, nicht erst bei Problemen." }
            ],
            erklaerung: "„Jeder junge Mensch“ steht im Gesetz. Die Förderung der Entwicklung ist ein Recht, kein Gnadenakt." },
          { typ: "wahl", frage: "Wer ist nach Absatz 2 zuerst für Pflege und Erziehung zuständig?",
            optionen: [
              { t: "Die Eltern.", ok: true },
              { t: "Das Jugendamt.", ok: false, warum: "Das Jugendamt hilft und wacht, ist aber nicht die erste Verantwortliche." },
              { t: "Die Schule.", ok: false, warum: "Davon steht in diesem Satz nichts." }
            ],
            erklaerung: "Die Eltern haben das natürliche Recht und zuerst die Pflicht, ihre Kinder zu erziehen." },
          { typ: "wahl", frage: "Was bedeutet „Über ihre Betätigung wacht die staatliche Gemeinschaft“?",
            optionen: [
              { t: "Der Staat schaut hin, wie die Eltern ihre Aufgabe wahrnehmen, und kann eingreifen, wenn das Kind in Gefahr ist.", ok: true },
              { t: "Der Staat entscheidet alle Erziehungsfragen anstelle der Eltern.", ok: false, warum: "Der Satz davor weist die Erziehung zuerst den Eltern zu." },
              { t: "Der Staat darf sich überhaupt nicht einmischen.", ok: false, warum: "Genau dafür steht das Wort „wacht“." }
            ],
            erklaerung: "Hier siehst du das Doppelmandat zum ersten Mal: Die Soziale Arbeit unterstützt Familien (Hilfe) und der Staat achtet darauf, dass Kinder geschützt sind (Kontrolle). Beides steht im selben Paragrafen." }
        ]
      },
      {
        id: "S2", titel: "Die Ressourcen-Karte", dauer: "ca. 10 Min.", quelle: "konstruierter Fall, nach Galuske/Thole (Assessment) und Kreft/Müller (Ressourcen)",
        lernziel: "Eine Lage erfassen und nicht nur auf Probleme schauen.",
        schritte: [
          { typ: "text", titel: "Der Fall (konstruiert)", absaetze: [
            "Jonas (9) kommt oft ohne Frühstück zur Schule. Seine Mutter arbeitet im Schichtdienst und hat Schulden. Sie ist aber immer pünktlich beim Elternabend. Seine Großmutter wohnt zwei Straßen weiter. Jonas spielt gern im Fußballverein. Was Jonas selbst möchte, hat ihn noch niemand gefragt.",
            "Am Anfang jeder Hilfe steht die Frage: Wie ist die Lage? Soziale Arbeit schaut dabei nicht nur auf Probleme, sondern auch auf Ressourcen, also auf alles, was trägt."] },
          { typ: "einteilen", frage: "Was ist Belastung, was Ressource, was ist noch unklar?",
            kategorien: ["Belastung", "Ressource", "Noch unklar"],
            items: [
              { t: "Jonas kommt oft ohne Frühstück zur Schule.", k: 0 },
              { t: "Die Mutter hat Schulden.", k: 0 },
              { t: "Die Mutter ist immer pünktlich beim Elternabend.", k: 1 },
              { t: "Jonas spielt gern im Fußballverein.", k: 1 },
              { t: "Die Mutter arbeitet im Schichtdienst.", k: 2 },
              { t: "Die Großmutter wohnt zwei Straßen weiter.", k: 2 }
            ],
            hinweis: "Frage dich bei jedem Satz: Hilft das, belastet es, oder müsste man erst nachfragen?",
            erklaerung: "Frühstück und Schulden sind Belastungen. Der pünktliche Elternabend zeigt Interesse am Kind, der Fußballverein ist ein Halt für Jonas: beides Ressourcen. Schichtdienst kann Zeit rauben, bedeutet aber auch Arbeit und Einkommen: das müsste man erst erfragen. Die Großmutter wäre eine mögliche Ressource, ob sie helfen kann und will, ist noch offen. Gut so: Soziale Arbeit fragt nach, bevor sie urteilt." }
        ]
      },
      {
        id: "S3", titel: "Ein Hilfeziel formulieren", dauer: "ca. 10 Min.", quelle: "konstruierter Fall, nach § 36 Abs. 2 SGB VIII; Zielformulierung eigene Formulierung",
        lernziel: "Ziele konkret, gemeinsam und überprüfbar formulieren.",
        schritte: [
          { typ: "text", titel: "Der Hilfeplan", absaetze: [
            "Der Fall Jonas geht weiter. Bei längerer Hilfe soll im Zusammenwirken mehrerer Fachkräfte mit Eltern und Kind ein Hilfeplan aufgestellt werden. Er enthält Feststellungen über den Bedarf, die zu gewährende Art der Hilfe und die notwendigen Leistungen und wird regelmäßig überprüft (§ 36 Abs. 2 SGB VIII).",
            "Ein gutes Ziel im Hilfeplan ist konkret, wird mit den Betroffenen besprochen und lässt sich überprüfen."] },
          { typ: "wahl", frage: "Welches Ziel passt in den Hilfeplan für Jonas?",
            optionen: [
              { t: "Jonas hat an vier Schultagen pro Woche ein Frühstück; in vier Wochen besprechen wir es erneut mit Jonas und seiner Mutter.", ok: true },
              { t: "Die Mutter muss besser organisiert sein.", ok: false, warum: "Das ist ein Urteil über die Mutter, kein überprüfbares Ziel. Es sagt nicht, was sich ändern soll." },
              { t: "Jonas soll glücklicher werden.", ok: false, warum: "Das Ziel ist freundlich, aber man kann nicht feststellen, ob es erreicht wurde." }
            ],
            erklaerung: "Das erste Ziel nennt eine beobachtbare Veränderung (Frühstück an vier Tagen), einen Zeitpunkt (vier Wochen) und die Beteiligten (Jonas und seine Mutter). So lässt sich später prüfen, ob die Hilfe wirkt." },
          { typ: "ordnen", frage: "Bring die vier Teile eines Hilfeplans in die richtige Reihenfolge.",
            bausteine: [
              { rolle: "1", t: "Bedarf feststellen: Was braucht Jonas, was braucht die Familie?" },
              { rolle: "2", t: "Art der Hilfe wählen: Welche Form passt?" },
              { rolle: "3", t: "Notwendige Leistungen festlegen: Wer macht was, wie oft?" },
              { rolle: "4", t: "Überprüfung vereinbaren: Wann schauen wir gemeinsam nach, ob es wirkt?" }
            ],
            hinweis: "Zuerst die Lage, dann die Hilfe, dann die Einzelheiten, zum Schluss die Kontrolle.",
            erklaerung: "Bedarf, Art der Hilfe und Leistungen nennt § 36 Abs. 2 SGB VIII ausdrücklich. Die regelmäßige Überprüfung gehört dazu. So bleibt Hilfe kein Dauerzustand, sondern wird immer wieder angepasst." }
        ]
      },
      {
        id: "S4", titel: "Das Dilemma", dauer: "ca. 15 Min.", quelle: "konstruierter Fall, nach DBSH Berufsethik (Kap. 6) und § 8a SGB VIII; keine Rechtsauskunft",
        lernziel: "Ein Dilemma erkennen und aushalten. Es gibt keine Musterlösung.",
        schritte: [
          { typ: "text", titel: "Der Fall (konstruiert)", absaetze: [
            "Eine 16-Jährige vertraut dir in der Beratungsstelle an, dass ihre Mutter trinkt und sie deshalb oft zu Hause fehlt. Sie bittet dich: „Sag bitte niemandem etwas.“",
            "Hier stehen Werte gegeneinander. Der Berufsverband DBSH nennt sechs Prinzipien der Berufsethik: Autonomie, Wohlwollen, Nicht-Schaden, Solidarität, Effektivität und Gerechtigkeit. Widersprechen sich zwei davon bei mehreren Handlungsoptionen, entsteht ein ethisches Dilemma."] },
          { typ: "zuordnen", frage: "Welches Prinzip steckt in jedem Satz?",
            paare: [
              { links: "Sie soll selbst bestimmen, wem sie was erzählt.", rechts: "Autonomie" },
              { links: "Ich möchte ihr helfen, dass es ihr besser geht.", rechts: "Wohlwollen" },
              { links: "Wenn nichts geschieht, könnte ihr Schaden entstehen.", rechts: "Nicht-Schaden" }
            ],
            erklaerung: "Autonomie: ihre Entscheidung ernst nehmen. Wohlwollen: sich um ihr Wohl kümmern. Nicht-Schaden: Gefahren abwenden. Die Prinzipien zeigen in verschiedene Richtungen, das macht das Dilemma." },
          { typ: "abwaegen", frage: "Zwei Wege stehen offen. Welchen hältst du für richtiger?",
            seiten: [
              { id: "a", titel: "Schweigen und weiter vertrauensvoll begleiten", text: "Das Vertrauen der Jugendlichen bleibt, sie kommt weiter in die Beratung. Aber vielleicht bleibt sie mit einem Problem allein, das zu groß für sie ist." },
              { id: "b", titel: "Mit ihr zusammen das Jugendamt einbeziehen", text: "Sie bekommt Unterstützung, die du allein nicht geben kannst. Aber sie könnte sich verraten fühlen und nicht mehr kommen." }
            ],
            rueckmeldung: "Hier gibt es keine Musterlösung. Der Berufsverband schreibt, dass in einem Dilemma jede Entscheidung negative Folgen hat; Aufgabe ist, die Lösung mit den geringsten Nebenwirkungen zu finden. Fachleute prüfen, ob eine Gefährdung vorliegt (§ 8a SGB VIII), und beraten sich im Team. Was rechtlich zu tun ist, zum Beispiel zu Schweigepflicht und Datenschutz, entscheidet diese App nicht. Das ist eine Übung, keine Handlungsempfehlung für reale Fälle." }
        ]
      },
      {
        id: "S5", titel: "Notiz schreiben", dauer: "ca. 10 Min.", quelle: "konstruierter Fall, nach Kreft/Müller, Methodenlehre (Beobachten, Beurteilen, Handeln)",
        lernziel: "Wahrnehmung und Urteil trennen. Diese Station ist absichtlich trocken.",
        schritte: [
          { typ: "text", titel: "Warum so trocken?", absaetze: [
            "Zur Sozialen Arbeit gehört das Dokumentieren. Eine gute Notiz trennt, was man gesehen oder gehört hat, von dem, was man daraus schließt. Das ist nicht aufregend, aber es schützt alle Beteiligten.",
            "Beobachtung: Das habe ich gesehen oder gehört. Deutung: Das vermute ich. Bewertung: Das finde ich gut oder schlecht."] },
          { typ: "einteilen", frage: "Beobachtung, Deutung oder Bewertung?",
            kategorien: ["Beobachtung", "Deutung", "Bewertung"],
            items: [
              { t: "Jonas kam um 8:20 Uhr, der Unterricht beginnt um 8:00 Uhr.", k: 0 },
              { t: "Er sah zu Boden und sagte leise: „Zu Hause war nichts da.“", k: 0 },
              { t: "Seine Mutter ist wahrscheinlich überfordert.", k: 1 },
              { t: "Er schämt sich vermutlich.", k: 1 },
              { t: "Die Mutter ist unzuverlässig.", k: 2 },
              { t: "So geht das nicht weiter.", k: 2 }
            ],
            hinweis: "Kannst du es mit Kamera und Mikrofon festhalten? Dann ist es eine Beobachtung.",
            erklaerung: "Uhrzeit und wörtliche Rede sind Beobachtungen. „Wahrscheinlich“ und „vermutlich“ zeigen eine Deutung. „Unzuverlässig“ und „so geht das nicht“ sind Bewertungen. Nur Beobachtungen gehören als Tatsachen in die Notiz; Deutungen müssen als solche gekennzeichnet sein." },
          { typ: "ordnen", frage: "Bring die vier Zeilen einer sachlichen Notiz in eine sinnvolle Reihenfolge.",
            bausteine: [
              { rolle: "1", t: "Gespräch am 12.3., 8:30 Uhr, Schulflur. Anwesend: Jonas, Frau Weber (Lehrerin)." },
              { rolle: "2", t: "Jonas kam um 8:20 Uhr; der Unterricht beginnt um 8:00 Uhr." },
              { rolle: "3", t: "Er sah zu Boden und sagte leise: „Zu Hause war nichts da.“" },
              { rolle: "4", t: "Vereinbart: Nächstes Gespräch am Freitag, 8:30 Uhr." }
            ],
            hinweis: "Erst der Rahmen (Wann, wo, wer), dann was beobachtet wurde, zum Schluss was vereinbart ist.",
            erklaerung: "Eine gute Notiz nennt Rahmen, Beobachtungen und Vereinbarung. Sie enthält keine Bewertung. So kann eine Kollegin oder ein Kollege später nachvollziehen, was geschehen ist." }
        ]
      }
    ],
    bonus: [{ id: "S6", titel: "Fördern und Fordern (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: Evangelische Hochschule Berlin, Bachelor Soziale Arbeit (Stand 2025). Andere Hochschulen weichen ab.",
      punkte: [
        "Sieben Semester einschließlich eines praktischen Studiensemesters, 210 ECTS-Punkte, 30 je Semester.",
        "Praktikum: 20 Wochen Vollzeit im 4. Semester.",
        "1. Semester: Projektwerkstatt (10 Punkte), Sozialpädagogische und pädagogische Grundlagen (5), Rechtliche Grundlagen, Sozialpolitik und Ethik (10), Ästhetik, Medien und Kommunikation (5).",
        "Das Modul „Rechtliche Grundlagen, Sozialpolitik und Ethik“ behandelt unter anderem Schweigepflicht und Datenschutz, philosophische Ethik und moralische Konflikte. Die Stationen S1 und S4 liegen also im ersten Semester.",
        "Im 2. Semester kommen Methodisches Handeln, Soziologische und entwicklungspsychologische Grundlagen, Recht in der Sozialen Arbeit und Sozialmedizin hinzu.",
        "Das Studium findet meist an Hochschulen für angewandte Wissenschaften statt und ist stärker auf die Praxis ausgerichtet. Entweder gehört ein Berufspraktikum ins Studium (wie hier), oder ein Anerkennungsjahr folgt nach der Bachelorarbeit."
      ],
      wochenlast: "Evangelische Hochschule Berlin: 30 ECTS-Punkte je Semester, ein Punkt höchstens 30 Arbeitsstunden. Das sind bis zu 900 Stunden je Semester und auf etwa 26 Wochen gerechnet rund 35 Stunden pro Woche inklusive Selbststudium. (Eigene Rechnung aus der Studienordnung; andere Hochschulen weichen ab.)"
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Das Gehalt ist für einen Akademikerberuf eher niedrig.", "Die Bundesagentur schreibt, die Monatsentgelte in der Sozialen Arbeit und der Psychologie fielen tendenziell etwas geringer aus. Sozialwesen: im Median 5.083 € im Westen und 4.722 € im Osten (brutto, Vollzeit, 2025). Zum Vergleich Wirtschaftswissenschaften: 7.321 € und 6.146 €. Das sind Berufe, nicht Studienfächer. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 1.6)"],
        ["Tarifbeispiel.", "Nach der Entgeltordnung der kommunalen Arbeitgeber ist der Normalfall für Sozialarbeiter mit staatlicher Anerkennung die Entgeltgruppe S 11b (im TVöD Stuttgart ab 2026: 3.915 € bis 5.441 € brutto im Monat, Stufe 1 bis 6). S 12 gilt für schwierige Tätigkeiten. Die Tabellen gelten nur zeitlich begrenzt."],
        ["Hilfe und Kontrolle zugleich aushalten.", "Du hilfst Menschen und sollst zugleich für den Staat hinschauen, ob ein Kind geschützt ist. Das gehört zum Beruf."],
        ["Die Belastung: ein Hinweis, keine Regel.", "Eine ältere Fragebogenstudie in der Jugendhilfe (183 Fachkräfte, 59 Studierende im Praxissemester) fand die Belastung insgesamt „eher moderat“. Berufsanfänger litten eher unter Unsicherheit über Methoden und Rolle, Erfahrene eher unter Zeit- und Verantwortungsdruck. Eine einzelne, ältere Studie. (Heisig/Dalbert/Schweikart 2009)"],
        ["Vier Fünftel Frauen.", "77 % der Studierenden sind Frauen. Wer als Junge oder Mann studiert, ist in der Minderheit. (Statistisches Bundesamt)"],
        ["Abbruch: eine Zahl mit Vorbehalt.", "An Hochschulen für angewandte Wissenschaften haben im Bereich Sozialwesen schätzungsweise 4 % ohne Abschluss das Hochschulsystem verlassen (12 % ohne Berücksichtigung von Wechseln und längerem Verbleib). Schätzung, nur deutsche Studierende, Studienanfänger 2016/17. (DZHW Brief 05/2022)"]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Kinder- und Jugendheime, Beratungsstellen (Familien-, Sucht-, Obdachlosen-, Flüchtlingsberatung), Reha-Einrichtungen, Bildungseinrichtungen.",
        "Justizvollzug und Resozialisierung, Jugend-, Sozial- und Gesundheitsämter, ambulante Dienste, Pflege- und Behinderteneinrichtungen.",
        "Weiter qualifizieren kannst du dich mit einem Master Soziale Arbeit oder einer Spezialisierung.",
      ],
      zahlen: [
        ["5.083 €", "Sozialwesen, Median brutto im Monat (West), Vollzeit 2025"],
        ["4.722 €", "Sozialwesen, Median brutto im Monat (Ost), Vollzeit 2025"],
        ["77 %", "Frauenanteil unter den Studierenden"]
      ],
      zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Berufe im Überblick, Ausgabe 2025 (Beschäftigungsfelder) und Blickpunkt Arbeitsmarkt Kapitel 1.6 (Entgelte); Statistisches Bundesamt (Studierende). " + BA_SATZ
    }
  };

  /* ================= Maschinenbau ================= */
  var MASCHINENBAU = {
    id: "maschinenbau", name: "Maschinenbau", farbe: "#55616f", symbol: "", aktiv: true,
    symbolSvg: '<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="6.6"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2.1 2.1M16.9 16.9L19 19M19 5l-2.1 2.1M7.1 16.9L5 19"/>',
    dozent: "Herr Kowalski",
    hinweis: HINWEIS_STANDARD,
    kurz: "Kräfte verstehen, Bauteile berechnen, Dinge herstellbar machen.",
    arbeitsweise: {
      titel: "Wie Maschinenbau arbeitet",
      absaetze: [
        "Ein technisches Problem wird zu einem Modell aus Kräften, Maßen und Formeln, das man rechnet und prüft. Das Standardwerk der Statik sagt es selbst: Die Mechanik sei „nicht durch reine Lektüre erlernbar“; man müsse mit Bleistift und Papier Aufgaben selbständig lösen."
      ],
      punkte: [
        "Statik: Kräfte und Momente, Gleichgewicht, Lagerkräfte. Der Körper wird „freigeschnitten“ und die Kräfte werden eingezeichnet.",
        "Auslegen: Spannungen, Sicherheiten, Normgrößen, Schrauben, Wellen, Zahnräder.",
        "Herstellen: Fertigungsverfahren in Gruppen denken (Urformen, Umformen, Trennen, Fügen, …).",
        "Rechnen können: Mathematik und Physik tragen alles.",
        "Zeichnen: Bauteile mit CAD-Programmen konstruieren."
      ],
      fussnote: "Quellen: Gross/Hauger/Schröder/Wall, Technische Mechanik 1: Statik (Vorwort, Hebelgesetz, Lagerreaktionen); Wittel u. a., Roloff/Matek Maschinenelemente; Fritz/Schulze, Fertigungstechnik; Papula, Mathematik für Ingenieure. Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "Ma1", titel: "Der Hebel", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, nach Gross u. a., Technische Mechanik 1 (Hebelgesetz)",
        lernziel: "Das Hebelgesetz: Kraft mal Hebelarm bleibt auf beiden Seiten gleich.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Du drückst mit 200 N am Ende eines 1,2 m langen Hebelarms. Auf der anderen Seite des Drehpunkts greift die Last 0,3 m vom Drehpunkt an.",
            "Das Hebelgesetz sagt: Im Gleichgewicht ist Kraft mal Hebelarm auf beiden Seiten gleich. F₁ · a₁ = F₂ · a₂."],
            svg: SKIZZE_HEBEL },
          { typ: "rechnen", frage: "Rechne mit dem Hebelgesetz.",
            vorgabe: "F₁ = 200 N, a₁ = 1,2 m, a₂ = 0,3 m.",
            hinweis: "F₂ = F₁ mal a₁ geteilt durch a₂. Für die zweite Frage stellst du die Formel nach a₁ um.",
            felder: [
              { label: "Kraft an der Last F₂", einheit: "N", loesung: 800, tol: 0 },
              { label: "Nötige Armlänge a₁, damit 1.600 N getragen werden (bei 200 N Kraft, Lastarm 0,3 m)", einheit: "m", loesung: 2.4, tol: 0.01 }
            ],
            erklaerung: "200 N mal 1,2 m sind 240 Nm. Geteilt durch 0,3 m ergibt 800 N: Der Hebel vervierfacht die Kraft. Für 1.600 N: a₁ = 1.600 mal 0,3 geteilt durch 200 gleich 2,4 m. Doppelte Last, doppelter Arm." },
          { typ: "wahl", frage: "Was gibt der Hebel dir nicht gratis?",
            optionen: [
              { t: "Weg: Dein Ende bewegt sich viermal so weit wie die Last.", ok: true },
              { t: "Nichts, der Hebel ist umsonst.", ok: false, warum: "Was du an Kraft gewinnst, bezahlst du mit Weg." },
              { t: "Zeit: Der Hebel arbeitet langsam.", ok: false, warum: "Es geht nicht um die Zeit, sondern um den Weg des Endpunkts." }
            ],
            erklaerung: "Der Weg am Ende des langen Arms ist viermal so groß wie der Weg der Last. Man gewinnt Kraft und verliert Weg. Arbeit (Kraft mal Weg) bleibt gleich." }
        ]
      },
      {
        id: "Ma2", titel: "Der Balken auf zwei Lagern", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, nach Gross u. a., Technische Mechanik 1 (Lagerreaktionen)",
        lernziel: "Freischneiden und das Momentengleichgewicht benutzen. Dann die Probe machen.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Ein gewichtsloser Balken ist 4 m lang und liegt links auf Lager A und rechts auf Lager B. Im Abstand von 1 m vom linken Lager hängt eine Last von 800 N.",
            "Welche Kräfte müssen die Lager aufnehmen? Dazu schneidest du den Balken gedanklich frei und zeichnest die Lagerkräfte A und B ein. Dann nutzt du das Momentengleichgewicht um ein Lager."],
            svg: SKIZZE_BALKEN },
          { typ: "rechnen", frage: "Berechne die beiden Lagerkräfte und mache die Probe.",
            vorgabe: "Momente um B: A mal 4 m = 800 N mal 3 m. Momente um A: B mal 4 m = 800 N mal 1 m.",
            hinweis: "Die Lagerkräfte müssen zusammen die Last tragen.",
            felder: [
              { label: "Lagerkraft A", einheit: "N", loesung: 600, tol: 0 },
              { label: "Lagerkraft B", einheit: "N", loesung: 200, tol: 0 },
              { label: "Probe: Summe A + B", einheit: "N", loesung: 800, tol: 0 }
            ],
            erklaerung: "A = 800 N mal 3 m geteilt durch 4 m = 600 N. B = 800 N mal 1 m geteilt durch 4 m = 200 N. Probe: 600 + 200 = 800 N, so viel wie die Last. Das Lager nahe an der Last trägt mehr." },
          { typ: "wahl", frage: "Die Last wandert auf die Mitte des Balkens (2 m). Wie groß sind die Lagerkräfte?",
            optionen: [
              { t: "Beide 400 N", ok: true },
              { t: "A 800 N und B 0 N", ok: false, warum: "Dann läge die Last direkt über A." },
              { t: "A 600 N und B 200 N wie vorher", ok: false, warum: "Das gilt nur für die Last bei 1 m." }
            ],
            erklaerung: "In der Mitte teilen sich die Lager die Last gleich: je 400 N. Wandert die Last zu einem Lager, trägt dieses mehr." }
        ]
      },
      {
        id: "Ma3", titel: "Hält der Stab?", dauer: "ca. 15 Min.", quelle: "eigene Zahlen, nach Wittel u. a., Roloff/Matek (Festigkeitsberechnung); S235 als Beispielwerkstoff",
        lernziel: "Spannung, Sicherheit und Normgrößen. Diese Station ist absichtlich mehrschrittig und zäh.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Ein Rundstab aus Stahl mit 10 mm Durchmesser trägt eine Zugkraft von 15 kN, das sind 15.000 N. Der Werkstoff ist ein gewöhnlicher Baustahl (S235). Er beginnt bei 235 N/mm² zu fließen. Das ist die Streckgrenze.",
            "Die Spannung ist Kraft geteilt durch Fläche: σ = F : A. Die Sicherheit ist Streckgrenze geteilt durch tatsächliche Spannung. Sie soll in unserem Beispiel mindestens 1,5 sein (ein Beispielwert, keine Vorschrift).",
            "Diese Station ist absichtlich mehrstufig. Im Studium sind das alltägliche Rechenwege."] },
          { typ: "rechnen", frage: "Rechne Schritt für Schritt.",
            vorgabe: "Kreisfläche A = π mal d² : 4 mit d = 10 mm. F = 15.000 N. Streckgrenze 235 N/mm².",
            hinweis: "Spannung = F geteilt durch A. Sicherheit = 235 geteilt durch Spannung. Runde auf zwei Nachkommastellen bei der Sicherheit.",
            felder: [
              { label: "Fläche A", einheit: "mm²", loesung: 78.5, tol: 0.2 },
              { label: "Spannung σ", einheit: "N/mm²", loesung: 191, tol: 1 },
              { label: "Sicherheit S", loesung: 1.23, tol: 0.02 }
            ],
            erklaerung: "A = π mal 100 : 4 ≈ 78,5 mm². σ = 15.000 : 78,5 ≈ 191 N/mm². Sicherheit = 235 : 191 ≈ 1,23. Das ist weniger als die geforderten 1,5, der Stab ist zu dünn." },
          { typ: "rechnen", frage: "Welcher Durchmesser ist für eine Sicherheit von 1,5 nötig?",
            vorgabe: "Zulässige Spannung = 235 : 1,5 ≈ 157 N/mm².",
            hinweis: "Nötige Fläche = F geteilt durch zulässige Spannung. Dann d = Wurzel aus (4 mal A : π).",
            felder: [
              { label: "Nötige Fläche A", einheit: "mm²", loesung: 95.7, tol: 0.5 },
              { label: "Nötiger Durchmesser d", einheit: "mm", loesung: 11.0, tol: 0.1 }
            ],
            erklaerung: "A = 15.000 : 157 ≈ 95,7 mm². Aus A = π mal d² : 4 folgt d ≈ 11,0 mm. Also muss der Stab mindestens gut 11 mm dick sein." },
          { typ: "wahl", frage: "In unserem Beispiel gibt es Rundstäbe mit 10, 12 und 16 mm Durchmesser. Welchen wählst du?",
            optionen: [
              { t: "12 mm", ok: true },
              { t: "10 mm", ok: false, warum: "Der hat die Sicherheit 1,23, die wir schon als zu klein erkannt haben." },
              { t: "16 mm", ok: false, warum: "Der hält, ist aber unnötig schwer und teuer. Ingenieure wählen den kleinsten, der die Anforderung erfüllt." }
            ],
            erklaerung: "12 mm ist die kleinste Größe, die mindestens 11,0 mm erreicht. Man wählt eine Normgröße über dem Rechenwert, nie darunter." }
        ]
      },
      {
        id: "Ma4", titel: "Zahnräder", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, nach Wittel u. a., Roloff/Matek (Zahnradgetriebe)",
        lernziel: "Übersetzung: Man gewinnt Kraft und verliert Drehzahl.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Ein kleines Zahnrad mit 20 Zähnen treibt ein großes mit 60 Zähnen an. Das kleine dreht mit 1.500 Umdrehungen pro Minute.",
            "Das Übersetzungsverhältnis ist i = Zähnezahl des getriebenen Rads geteilt durch Zähnezahl des treibenden Rads. Die Drehzahl des getriebenen Rads ist die Drehzahl des treibenden Rads geteilt durch i."] },
          { typ: "rechnen", frage: "Rechne das Getriebe durch.",
            vorgabe: "z₁ = 20 Zähne, z₂ = 60 Zähne, n₁ = 1.500 pro Minute. Reibungsverluste vernachlässigen.",
            hinweis: "Ohne Verluste bleibt die Leistung gleich: Drehzahl mal Drehmoment ist konstant. Wird die Drehzahl kleiner, wird das Drehmoment größer.",
            felder: [
              { label: "Übersetzung i", loesung: 3, tol: 0 },
              { label: "Drehzahl des großen Rads n₂", einheit: "1/min", loesung: 500, tol: 0 },
              { label: "Das Drehmoment wird um den Faktor … größer", loesung: 3, tol: 0 }
            ],
            erklaerung: "i = 60 : 20 = 3. n₂ = 1.500 : 3 = 500 pro Minute. Bei gleicher Leistung wird das Drehmoment dreimal so groß." },
          { typ: "wahl", frage: "Was bekommt man dafür, dass sich das große Rad langsamer dreht?",
            optionen: [
              { t: "Mehr Drehmoment, also mehr Kraft.", ok: true },
              { t: "Mehr Leistung.", ok: false, warum: "Die Leistung bleibt ohne Verluste gleich. Verluste machen sie sogar etwas kleiner." },
              { t: "Nichts, es ist nur langsamer.", ok: false, warum: "Genau das Gegenteil: Langsamer heißt kräftiger." }
            ],
            erklaerung: "Man gewinnt Kraft und verliert Drehzahl, so wie beim Hebel Kraft gegen Weg getauscht wurde. Darum hat ein Auto im ersten Gang viel Kraft und wenig Tempo." }
        ]
      },
      {
        id: "Ma5", titel: "Wie entsteht das Teil?", dauer: "ca. 10 Min.", quelle: "eigene Aufgabe, Gruppenbegriffe nach Fritz/Schulze, Fertigungstechnik",
        lernziel: "Fertigung in Verfahrensgruppen denken.",
        schritte: [
          { typ: "text", titel: "Sechs Gruppen", absaetze: [
            "Die Fertigungstechnik ordnet alle Herstellverfahren in sechs Hauptgruppen:",
            "Urformen: aus formlosem Stoff ein Teil machen (Gießen). Umformen: die Form ändern, ohne Material zu entfernen (Tiefziehen). Trennen: Material entfernen (Drehen, Fräsen, Sägen). Fügen: Teile verbinden (Schweißen, Schrauben). Beschichten: eine Schicht aufbringen (Lackieren, Verzinken). Stoffeigenschaften ändern: zum Beispiel härten durch Wärmebehandlung."] },
          { typ: "zuordnen", frage: "Zu welcher Gruppe gehört das Verfahren?",
            paare: [
              { links: "Motorblock, gegossen", rechts: "Urformen" },
              { links: "Blechkotflügel, tiefgezogen", rechts: "Umformen" },
              { links: "Welle, gedreht", rechts: "Trennen" },
              { links: "Rahmen, geschweißt", rechts: "Fügen" },
              { links: "Karosserie, verzinkt und lackiert", rechts: "Beschichten" },
              { links: "Bolzen, gehärtet", rechts: "Stoffeigenschaften ändern" }
            ],
            erklaerung: "Der Motorblock entsteht aus flüssigem Metall in einer Form: Urformen. Das Blech wird in Form gedrückt, ohne etwas abzutragen: Umformen. Beim Drehen werden Späne abgenommen: Trennen. Beim Schweißen werden Teile verbunden: Fügen. Zink und Lack sind Schichten: Beschichten. Beim Härten bleibt die Form, die Eigenschaften ändern sich." },
          { typ: "wahl", frage: "Ein Zahnrad wird zuerst gegossen, dann gedreht, die Zähne werden gefräst, und zum Schluss wird es gehärtet. Wie viele Hauptgruppen kommen vor?",
            optionen: [
              { t: "Drei: Urformen, Trennen, Stoffeigenschaften ändern", ok: true },
              { t: "Eine: Es ist alles Fertigung", ok: false, warum: "Die Gruppen unterscheiden die Art, wie das Teil verändert wird." },
              { t: "Zwei: Urformen und Trennen", ok: false, warum: "Das Härten am Ende ändert die Eigenschaften und ist eine eigene Gruppe." }
            ],
            erklaerung: "Fast jedes Bauteil durchläuft mehrere Gruppen nacheinander. Zu wissen, wie das Teil entsteht, gehört beim Konstruieren dazu." }
        ]
      }
    ],
    bonus: [{ id: "Ma6", titel: "Zeichnung lesen (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Bachelor Maschinenbau (Studienordnung vom 26.5.2026). Andere Hochschulen weichen ab.",
      punkte: [
        "Sechs Semester, 180 Leistungspunkte, 30 je Semester.",
        "Die ersten Pflichtmodule: Grundlagen der Mathematik (5 Punkte), Technische Mechanik – Statik (5), Konstruktionslehre und CAD (5), Physik (5), Grundlagen Werkstofftechnik (5), Nachhaltigkeit (2).",
        "Danach folgen unter anderem Ingenieurmathematik, Technische Mechanik – Festigkeitslehre, Konstruktionslehre und Maschinenelemente, Chemie, Grundlagen Fertigungstechnik und BWL für Ingenieure.",
        "Statik und Festigkeit („Der Balken auf zwei Lagern“, „Hält der Stab?“) liegen in den ersten beiden Semestern.",
        "Später gibt es acht Profile zur Auswahl, darunter Energietechnik, Fahrzeug- und Schienenfahrzeugtechnik, Leichtbau, Luft- und Raumfahrttechnik und Produktionstechnik.",
        "Der Studienbereich Maschinenbau/Verfahrenstechnik hatte 2024/25 rund 138.000 Studierende und etwa 41.000 Erstsemester. Die Zahl sinkt seit 2015. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.1.1)"
      ],
      wochenlast: WOCHENLAST_TUD
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Mathematik und Mechanik sind der Engpass.", "Die Standardwerke zeigen den Umfang: Mathematik für Ingenieure in zwei Bänden (zusammen über 1.700 Seiten), Statik (über 300 Seiten), Maschinenelemente (über 1.000 Seiten)."],
        ["Viele verlassen das Studium.", "Von den Studienanfängern 2016/17 im Uni-Bachelor Maschinenbau haben schätzungsweise 33 % ohne Abschluss aufgehört (an Hochschulen für angewandte Wissenschaften 32 %). Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022)"],
        ["Ein Fach, in dem Frauen selten sind.", "14 % der Studierenden sind Frauen. In der Maschinen- und Fahrzeugtechnik sind 11 % der sozialversicherungspflichtig Beschäftigten Frauen."],
        ["Der Arbeitsmarkt kühlt ab.", "2025 ging die Beschäftigung erstmals seit vielen Jahren leicht zurück (−0,3 %). Die Arbeitslosenquote stieg von 2,8 auf 3,5 %. Der gemeldete Stellenbestand sank um 20 % auf 1.800. Für Maschinenbau und Kfz-Technik gibt es keinen Fachkräfteengpass mehr. Die Bundesagentur nennt als Gründe den Umstieg auf Elektromobilität, hohe Material- und Energiepreise und eine schwache Konjunktur. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.1.1)"],
        ["Gehalt: Ingenieurberufe insgesamt.", "Die Bundesagentur weist die Berufsgruppe technisches Ingenieurwesen aus: im Median 7.423 € im Westen und 6.039 € im Osten (brutto, Vollzeit, 2025). Das ist eine Berufsgruppe, kein einzelnes Studienfach."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Maschinenbau und Betriebstechnik: Produktion gestalten und optimieren, Maschinen und Anlagen entwickeln, Technischer Service und Instandhaltung, Führungsaufgaben.",
        "Fahrzeugtechnik: Kraftfahrzeugtechnik, Luft- und Raumfahrttechnik, Leitungsfunktionen.",
        "Kleinere Felder: Schiffbau, Land- und Baumaschinen, Zweiradtechnik.",
        "Typische Tätigkeiten sind auch Konstruktion, Versuch, Vertrieb und Projektleitung. Die Bundesagentur unterscheidet sie in ihren Zahlen nicht."
      ],
      zahlen: [
        ["395.000", "Expertinnen und Experten in Maschinen- und Fahrzeugtechnik (2025), davon 147.000 sozialversicherungspflichtig"],
        ["59 %", "davon in Maschinenbau und Betriebstechnik (87.000)"],
        ["gut 60.000", "in der Fahrzeugtechnik, davon mehr als 39.000 in der Kraftfahrzeugtechnik"]
      ],
      zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt, Kapitel 2.1.1 (Maschinen- und Fahrzeugtechnik). Die Bundesagentur weist auf die große Abweichung zwischen Mikrozensus und Beschäftigungsstatistik hin. " + BA_SATZ
    }
  };

  window.FAECHER = window.FAECHER.concat([BWL, INFORMATIK, SOZIALE_ARBEIT, MASCHINENBAU]);
})();
