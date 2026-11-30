/* Inhalte Schnupperstudium, Teil 4: Wirtschaftsinformatik, Elektrotechnik, Germanistik, VWL (E5: Daten offen für weitere Fächer).
   Quellen: [Q] belegt im Ordner books/, [E] eigene Formulierung (siehe stoff.md Abschnitt 12-16 und 17-18a).
   Alle Zahlen in den Aufgaben sind konstruiert und nachgerechnet. Texte von Kafka, Goethe gemeinfrei. KI-Prüfung 2026-11-10, Fachleute-Check offen (E6). */
(function () {
  "use strict";

  var BA_SATZ = "Berufsgruppen, nicht Studienfächer; mittleres Monatsentgelt (Median) Vollzeit 2025, Bundesagentur für Arbeit, August 2026.";
  var HINWEIS_STANDARD = "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich.";

  /* ---------- Skizzen (eigene Zeichnungen) ---------- */
  var SKIZZE_LED = {
    viewBox: "0 0 360 150",
    beschreibung: "Schaltbild: eine 9-Volt-Batterie links, oben ein Widerstand R, rechts eine Leuchtdiode, alles in einem Stromkreis",
    formen: [
      { tag: "path", a: { d: "M60 72 V36 H130 M200 36 H260 V60 M260 86 V134 H60 V80", fill: "none", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "rect", a: { x: "130", y: "24", width: "70", height: "24", fill: "#fff", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "text", text: "R = ?", a: { x: "165", y: "17", "font-size": "13", "text-anchor": "middle", fill: "#1f2a44" } },
      { tag: "line", a: { x1: "44", y1: "72", x2: "76", y2: "72", stroke: "#333", "stroke-width": "3" } },
      { tag: "line", a: { x1: "52", y1: "80", x2: "68", y2: "80", stroke: "#333", "stroke-width": "3" } },
      { tag: "text", text: "9 V", a: { x: "38", y: "100", "font-size": "13", "text-anchor": "end", fill: "#1f2a44" } },
      { tag: "path", a: { d: "M245 60 L275 60 L260 86 Z", fill: "#ffd45e", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "line", a: { x1: "245", y1: "86", x2: "275", y2: "86", stroke: "#333", "stroke-width": "3" } },
      { tag: "text", text: "LED", a: { x: "260", y: "106", "font-size": "13", "text-anchor": "middle", fill: "#1f2a44" } },
      { tag: "text", text: "2 V, 20 mA", a: { x: "260", y: "122", "font-size": "13", "text-anchor": "middle", fill: "#1f2a44" } }
    ]
  };
  var SKIZZE_TEILER = {
    viewBox: "0 0 360 170",
    beschreibung: "Schaltbild eines Spannungsteilers: oben 12 Volt, darunter in Reihe der Widerstand R1 mit 8 Kiloohm und der Widerstand R2 mit 4 Kiloohm, dazwischen der Abgriff für die Spannung U2",
    formen: [
      { tag: "path", a: { d: "M100 10 V30 M100 70 V86 M100 86 V104 M100 144 V160", fill: "none", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "rect", a: { x: "88", y: "30", width: "24", height: "40", fill: "#fff", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "rect", a: { x: "88", y: "104", width: "24", height: "40", fill: "#fff", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "text", text: "12 V", a: { x: "120", y: "16", "font-size": "13", fill: "#1f2a44" } },
      { tag: "text", text: "R₁ = 8 kΩ", a: { x: "124", y: "54", "font-size": "13", fill: "#1f2a44" } },
      { tag: "text", text: "R₂ = 4 kΩ", a: { x: "124", y: "128", "font-size": "13", fill: "#1f2a44" } },
      { tag: "path", a: { d: "M100 86 H210", fill: "none", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "circle", a: { cx: "100", cy: "86", r: "3.5", fill: "#333" } },
      { tag: "text", text: "Abgriff: U₂ = ?", a: { x: "216", y: "91", "font-size": "13", fill: "#a02c3c" } },
      { tag: "text", text: "0 V (Masse)", a: { x: "120", y: "164", "font-size": "12", fill: "#555" } }
    ]
  };
  var SKIZZE_REIHE_PARALLEL = {
    viewBox: "0 0 360 150",
    beschreibung: "Zwei Schaltbilder nebeneinander: links zwei Widerstände von 100 und 300 Ohm hintereinander (Reihenschaltung), rechts nebeneinander an denselben beiden Leitungen (Parallelschaltung)",
    formen: [
      { tag: "text", text: "Reihe", a: { x: "90", y: "20", "font-size": "14", "text-anchor": "middle", fill: "#1f2a44" } },
      { tag: "path", a: { d: "M16 70 H34 M74 70 H92 M132 70 H150", fill: "none", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "rect", a: { x: "34", y: "58", width: "40", height: "24", fill: "#fff", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "rect", a: { x: "92", y: "58", width: "40", height: "24", fill: "#fff", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "text", text: "100 Ω", a: { x: "54", y: "100", "font-size": "12", "text-anchor": "middle", fill: "#333" } },
      { tag: "text", text: "300 Ω", a: { x: "112", y: "100", "font-size": "12", "text-anchor": "middle", fill: "#333" } },
      { tag: "text", text: "parallel", a: { x: "270", y: "20", "font-size": "14", "text-anchor": "middle", fill: "#1f2a44" } },
      { tag: "path", a: { d: "M210 76 H228 M228 46 V106 M312 46 V106 M312 76 H330 M228 46 H245 M285 46 H312 M228 106 H245 M285 106 H312", fill: "none", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "rect", a: { x: "245", y: "34", width: "40", height: "24", fill: "#fff", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "rect", a: { x: "245", y: "94", width: "40", height: "24", fill: "#fff", stroke: "#333", "stroke-width": "2.5" } },
      { tag: "text", text: "100 Ω", a: { x: "265", y: "50", "font-size": "11", "text-anchor": "middle", fill: "#333" } },
      { tag: "text", text: "300 Ω", a: { x: "265", y: "110", "font-size": "11", "text-anchor": "middle", fill: "#333" } }
    ]
  };

  /* ================= Wirtschaftsinformatik ================= */
  var WI = {
    id: "wirtschaftsinformatik", name: "Wirtschaftsinformatik", farbe: "#00798a", symbol: "", aktiv: true,
    symbolSvg: '<path d="M3 8h16M15 4l4 4-4 4"/><path d="M21 16H5M9 12l-4 4 4 4"/>',
    dozent: "Frau Demir",
    hinweis: HINWEIS_STANDARD,
    kurz: "Betriebliche Abläufe so beschreiben, dass ein System sie übernehmen kann.",
    arbeitsweise: {
      titel: "Wie Wirtschaftsinformatik arbeitet",
      absaetze: [
        "Das Standardwerk sagt es gleich zu Beginn: Wirtschaftsinformatik sei „keinesfalls mit Informatik gleich zu setzen“. Sie verwendet ähnliche Methoden, verfolgt aber andere Ziele, nämlich die betrieblichen. Drei Werkzeuge kommen immer wieder:"
      ],
      kopf: ["Werkzeug", "Was man tut", "Beispiel"],
      tabelle: [
        ["Abläufe modellieren", "Geschäftsprozesse als Folge von Schritten mit Verzweigungen zeichnen", "Vom Eingang der Bestellung bis zum Versand"],
        ["Daten ordnen und abfragen", "Daten in Tabellen speichern und mit Abfragen (SQL) herausholen", "Welche Kunden haben eine Klingel bestellt?"],
        ["Software mit betrieblichem Ziel", "Programmieren, aber mit Blick auf Nutzen, Kosten und Anforderungen", "Lohnt sich ein Programm für die Rechnungen?"]
      ],
      fussnote: "Quellen: Hansen/Mendling/Neumann, Wirtschaftsinformatik (Kap. 1.1); Kemper/Eickler, Datenbanksysteme (Kap. 1); Abts/Mülder, Grundkurs Wirtschaftsinformatik; Modulhandbücher der Universität Duisburg-Essen und der Hochschule Kempten. Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "W1", titel: "Eine Frage an die Tabelle", dauer: "ca. 10 Min.", quelle: "eigene Tabellen, Aufbau nach Kemper/Eickler, Datenbanksysteme (Kap. 1)",
        lernziel: "Daten aus zwei Tabellen verknüpfen. Ohne Verknüpfung entsteht jede Kombination.",
        schritte: [
          { typ: "text", titel: "Zwei Tabellen", absaetze: [
            "Ein Laden speichert Kunden und Bestellungen in zwei Tabellen.",
            "Tabelle Kunden (Nr, Name): (1, Anna), (2, Ben), (3, Cem).",
            "Tabelle Bestellungen (KundeNr, Artikel): (1, Fahrradklingel), (2, Schlauch), (3, Helm).",
            "Die Frage: Welche Kunden haben eine Fahrradklingel bestellt? Die Antwort steht verteilt auf beide Tabellen. Mit der Abfragesprache SQL holt man sie heraus. Eine Abfrage hat vier Teile: was ich sehen will (select), aus welchen Tabellen (from), welche Zeilen zusammengehören (where) und welche Bedingung gilt (and)."] },
          { typ: "ordnen", frage: "Bring die Zeilen der Abfrage in die richtige Reihenfolge.",
            bausteine: [
              { rolle: "1", t: "select Name" },
              { rolle: "2", t: "from Kunden, Bestellungen" },
              { rolle: "3", t: "where Kunden.Nr = Bestellungen.KundeNr" },
              { rolle: "4", t: "and Artikel = 'Fahrradklingel'" }
            ],
            hinweis: "Erst was ich sehen will, dann woher, dann wie die Tabellen zusammenhängen, dann die Bedingung.",
            erklaerung: "select sagt, was angezeigt wird. from nennt die Tabellen. where verknüpft Kunde und Bestellung über die Nummer. and filtert auf die Fahrradklingel. Ergebnis: Anna." },
          { typ: "wahl", frage: "Was passiert, wenn die Zeile „where Kunden.Nr = Bestellungen.KundeNr“ fehlt?",
            optionen: [
              { t: "Es erscheinen Anna, Ben und Cem, obwohl nur Anna eine Klingel bestellt hat.", ok: true },
              { t: "Es erscheint nur Anna, die Zeile war überflüssig.", ok: false, warum: "Ohne die Verknüpfung weiß die Datenbank nicht, welche Bestellung zu welchem Kunden gehört." },
              { t: "Es erscheint eine Fehlermeldung.", ok: false, warum: "Die Abfrage ist gültig, sie liefert nur das Falsche." }
            ],
            erklaerung: "Ohne Verknüpfung kombiniert die Datenbank jeden Kunden mit jeder Bestellung (3 mal 3 = 9 Zeilen). Gefiltert auf die Klingel bleiben drei Zeilen übrig, also alle drei Namen. Gefährlich daran: Die Abfrage läuft ohne Fehler und liefert trotzdem ein falsches Ergebnis." }
        ]
      },
      {
        id: "W2", titel: "Der Bestellprozess", dauer: "ca. 10 Min.", quelle: "konstruierter Ablauf, Prozessmodellierung nach Hansen/Mendling/Neumann",
        lernziel: "Einen Prozess als Ablauf mit Entscheidung beschreiben.",
        schritte: [
          { typ: "text", titel: "Ein Ablauf auf dem Papier", absaetze: [
            "Bevor ein System einen Ablauf übernehmen kann, muss man ihn beschreiben: Welche Schritte gibt es, in welcher Reihenfolge, und wo muss entschieden werden? So etwas nennt man Geschäftsprozess.",
            "Hier ist der Ablauf, wenn in einem Online-Laden eine Bestellung eingeht."] },
          { typ: "ordnen", frage: "Bring die acht Schritte in die richtige Reihenfolge.",
            bausteine: [
              { rolle: "1", t: "Bestellung geht ein" },
              { rolle: "2", t: "Lager prüfen: Ist die Ware da?" },
              { rolle: "3", t: "Wenn nicht auf Lager: beim Lieferanten nachbestellen" },
              { rolle: "4", t: "Rechnung schreiben" },
              { rolle: "5", t: "Ware verpacken" },
              { rolle: "6", t: "Ware versenden" },
              { rolle: "7", t: "Zahlungseingang prüfen" },
              { rolle: "8", t: "Bestellung abschließen" }
            ],
            hinweis: "Zuerst muss klar sein, ob die Ware da ist. Erst dann kann man sie verpacken. Abgeschlossen wird zuletzt.",
            erklaerung: "Das ist ein möglicher Ablauf. Andere Läden stellen die Rechnung erst nach dem Versand oder verlangen Vorkasse. Genau darüber entscheidet die Beschreibung des Prozesses." },
          { typ: "wahl", frage: "Welcher Schritt ist eine Verzweigung, also eine Stelle, an der es je nach Lage unterschiedlich weitergeht?",
            optionen: [
              { t: "Wenn nicht auf Lager: beim Lieferanten nachbestellen", ok: true },
              { t: "Rechnung schreiben", ok: false, warum: "Die Rechnung wird immer geschrieben." },
              { t: "Ware versenden", ok: false, warum: "Versandt wird in jedem Fall, nachdem die Ware da ist." }
            ],
            erklaerung: "Nach dem Lagerblick gibt es zwei Wege: Ist die Ware da, geht es weiter. Fehlt sie, wird nachbestellt und gewartet. Solche Entscheidungen müssen im Modell stehen, sonst kann ein System sie nicht übernehmen." }
        ]
      },
      {
        id: "W3", titel: "Dieselbe Adresse an drei Stellen", dauer: "ca. 10 Min.", quelle: "konstruiertes Beispiel, nach Kemper/Eickler, Datenbanksysteme (Kap. 1, Datei- und Datenbanksystem)",
        lernziel: "Redundanz und Widerspruch: einmal speichern, überall nutzen.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Eine Firma speichert die Adresse eines Kunden getrennt in drei Programmen: im Rechnungsprogramm, im Lieferprogramm und im Mahnprogramm. Der Kunde zieht um und meldet es nur dem Vertrieb. Der Vertrieb trägt die neue Adresse im Lieferprogramm ein."] },
          { typ: "vermutung", frage: "Was glaubst du: Was geschieht als Nächstes?",
            optionen: ["Alles klappt, die Programme gleichen sich von selbst ab.", "Die Ware kommt richtig an, aber Rechnung und Mahnung gehen an die alte Adresse.", "Die Firma bemerkt es nie."],
            aufloesung: "Jede Vermutung ist willkommen. Gleich siehst du, was in der Praxis geschieht." },
          { typ: "wahl", frage: "Was ist hier das Problem?",
            optionen: [
              { t: "Dieselbe Angabe steht an drei Stellen. Wird nur eine geändert, widersprechen sich die Daten.", ok: true },
              { t: "Das Lieferprogramm ist zu langsam.", ok: false, warum: "Es geht nicht um Tempo, sondern um widersprüchliche Daten." },
              { t: "Der Kunde hätte es allen drei Programmen melden müssen.", ok: false, warum: "Das wäre die Schuld des Kunden. Die Firma sollte ihre Daten so ordnen, dass eine Meldung genügt." }
            ],
            erklaerung: "Man nennt das Redundanz: dieselbe Angabe mehrfach gespeichert. Sie führt zu Widersprüchen, wenn nur ein Teil geändert wird. Die Lösung einer zentralen Datenbank heißt: einmal speichern, überall nutzen." },
          { typ: "abwaegen", frage: "Alle drei Programme sollen künftig auf eine gemeinsame Datenbank zugreifen. Wie siehst du das?",
            seiten: [
              { id: "a", titel: "Eine zentrale Datenbank", text: "Die Adresse steht nur einmal da. Änderungen gelten sofort überall. Nachteil: Die Umstellung kostet Aufwand, und fällt die Datenbank aus, stehen alle Programme." },
              { id: "b", titel: "Getrennte Programme behalten", text: "Jedes Programm läuft unabhängig und ist einfacher zu ändern. Nachteil: Die Daten müssen mühsam abgeglichen werden, Fehler bleiben möglich." }
            ],
            rueckmeldung: "Auch hier gibt es keine einzige richtige Antwort. Wirtschaftsinformatik wägt solche Lösungen nach Nutzen, Kosten und Risiko ab. Der Vorteil der gemeinsamen Datenbank (kein Widerspruch) ist aber der klassische Grund, warum es Datenbanksysteme gibt." }
        ]
      },
      {
        id: "W4", titel: "Lohnt sich die Automatisierung?", dauer: "ca. 15 Min.", quelle: "eigene Zahlen, Rechenweg wie bei der Investitionsrechnung der BWL",
        lernziel: "Mit Annahmen rechnen und sie als Annahmen erkennen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Ein Betrieb schreibt jede Woche 200 Rechnungen von Hand. Jede dauert 6 Minuten. Ein Programm würde das erledigen: Es kostet einmalig 15.000 € und danach 1.200 € im Jahr. Eine Arbeitsstunde im Betrieb kostet 30 €. Ein Jahr hat in der Rechnung 48 Arbeitswochen.",
            "Diese Station ist bewusst rechenlastig. Wirtschaftsinformatik arbeitet oft so: ein System erst in Zahlen fassen, dann entscheiden."] },
          { typ: "rechnen", frage: "Was spart das Programm?",
            vorgabe: "200 Rechnungen pro Woche, je 6 Minuten. Stundensatz 30 €. 48 Wochen pro Jahr. Programm: 15.000 € einmalig plus 1.200 € pro Jahr.",
            hinweis: "Rechne die Minuten in Stunden um. Danach: Stunden mal 30 € mal 48 Wochen. Die laufenden Kosten ziehst du ab.",
            felder: [
              { label: "Gesparte Stunden pro Woche", einheit: "Std.", loesung: 20, tol: 0 },
              { label: "Gesparte Kosten pro Jahr", einheit: "€", loesung: 28800, tol: 0 },
              { label: "Ersparnis im Jahr nach Abzug der laufenden Kosten", einheit: "€", loesung: 27600, tol: 0 },
              { label: "Bezahlt nach etwa … Monaten (eine Nachkommastelle)", einheit: "Monate", loesung: 6.5, tol: 0.1 }
            ],
            erklaerung: "200 mal 6 Minuten sind 1.200 Minuten, das sind 20 Stunden pro Woche. 20 mal 30 € mal 48 sind 28.800 € im Jahr. Abzüglich 1.200 € bleiben 27.600 €. 15.000 € geteilt durch 27.600 € pro Jahr ergibt rund 0,54 Jahre, also etwa 6,5 Monate." },
          { typ: "abwaegen", frage: "Du hast sehr sauber gerechnet. Wie sicher ist das Ergebnis?",
            seiten: [
              { id: "a", titel: "Es stimmt", text: "Die Rechnung ist richtig. Wenn die Annahmen stimmen, lohnt sich das Programm schnell." },
              { id: "b", titel: "Es hängt an den Annahmen", text: "Dauer pro Rechnung, Stundensatz und Einführungsaufwand sind geschätzt. Schon ein Prozess, der sich ändert, oder eine Umstellung, die länger dauert, verschiebt das Ergebnis." }
            ],
            rueckmeldung: "Beides gehört zusammen: Die Rechnung ist richtig, die Annahmen sind es vielleicht nicht. Wer in der Wirtschaftsinformatik arbeitet, rechnet und fragt zugleich, woher die Zahlen stammen." }
        ]
      },
      {
        id: "W5", titel: "„Es soll einfach und schnell sein“", dauer: "ca. 10 Min.", quelle: "konstruierte Sätze, nach Hansen/Mendling/Neumann (Systementwicklung)",
        lernziel: "Anforderungen so formulieren, dass man sie prüfen kann.",
        schritte: [
          { typ: "text", titel: "Der Auftrag", absaetze: [
            "Ein Kunde will ein Bestellprogramm. Er sagt: „Es soll einfach und schnell sein.“ Damit ein Team das bauen kann, muss man solche Wünsche in Anforderungen verwandeln, die man später messen kann. Eine Anforderung ist prüfbar, wenn man mit Ja oder Nein feststellen kann, ob sie erfüllt ist."] },
          { typ: "einteilen", frage: "Welche Sätze sind prüfbar, welche nicht?",
            kategorien: ["Prüfbar", "Nicht prüfbar"],
            items: [
              { t: "Das Programm soll schnell sein.", k: 1 },
              { t: "Die Bestellung ist in höchstens 3 Klicks abgeschlossen.", k: 0 },
              { t: "Die Bedienung soll angenehm sein.", k: 1 },
              { t: "Die Seite lädt in unter 2 Sekunden.", k: 0 },
              { t: "Das Programm soll modern aussehen.", k: 1 }
            ],
            hinweis: "Kann man nachzählen, nachmessen oder mit Ja und Nein beantworten?",
            erklaerung: "Klicks und Sekunden kann man zählen und messen. „Schnell“, „angenehm“ und „modern“ sind Wünsche, über die zwei Menschen unterschiedlicher Meinung sein können. Ohne Zahl keine Prüfung." },
          { typ: "wahl", frage: "Wie machst du aus „schnell“ etwas Prüfbares?",
            optionen: [
              { t: "Mit dem Kunden eine Zahl vereinbaren, zum Beispiel: „Die Suche liefert in unter 2 Sekunden Ergebnisse.“", ok: true },
              { t: "Das Wort „sehr“ davorsetzen: „sehr schnell“.", ok: false, warum: "Das bleibt ebenso unscharf wie vorher." },
              { t: "Es einfach weglassen, weil man es nicht messen kann.", ok: false, warum: "Dem Kunden ist Tempo wichtig. Man muss es nur messbar machen." }
            ],
            erklaerung: "Genau das macht die Anforderungsanalyse: nachfragen, bis aus einem Gefühl ein Kriterium wird, das beide Seiten gleich verstehen." }
        ]
      }
    ],
    bonus: [{ id: "W6", titel: "Eine kleine Tabelle selbst entwerfen (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Drei Beispiele, keine Regel: Universität Duisburg-Essen (Modulhandbuch SS 2026), Hochschule Kempten (Bayern) und TU Dresden (Studienordnung 2018). Andere Hochschulen weichen ab.",
      punkte: [
        "Duisburg-Essen, 1. Semester: Programmierung, Induktive Statistik, Software Engineering, Analysis für Informatiker und Wirtschaftsinformatiker. 2. Semester: Einführung in die Wirtschaftsinformatik, Modelle der Informatik, Einführung in die BWL, Lineare Algebra. 30 Credits je Semester.",
        "Kempten (Bayern): sieben Semester, Praxissemester im 5. Semester. 1. Semester: Einführung in die Wirtschaftsinformatik, Grundlagen der BWL, Grundlagen der Informationstechnologie, Softwareentwicklung und Programmieren, Lineare Algebra und Analytische Geometrie.",
        "TU Dresden: sechs Semester. Pflicht unter anderem Mathematik (9 Punkte), Grundlagen des Rechnungswesens, Einführung in die Wirtschaftsinformatik, Programmierung und Datenbanken, Statistik, Quantitative Verfahren, Softwaretechnologie, Praktikum.",
        "Im Studium kommen also Informatik, BWL und Wirtschaftsinformatik zu Anteilen zusammen. Zulassungsregeln hängen von der Hochschule ab; eine Übersicht bietet hochschulkompass.de."
      ],
      wochenlast: "Die Hochschule Kempten rechnet 1 Leistungspunkt = 30 Stunden Arbeitsaufwand, 30 Punkte je Semester sind also 900 Stunden. Auf den Vorlesungszeitraum allein gerechnet wären das mehr als 40 Stunden pro Woche, ein Teil der Lernzeit liegt in der Prüfungsphase. Als Spanne: etwa 35 bis 40 Stunden pro Woche inklusive Selbststudium. (Eigene Rechnung aus dem Modulhandbuch; andere Hochschulen weichen ab.)"
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Man steht zwischen zwei Fächern.", "Das Studium besteht aus Informatik, BWL und Wirtschaftsinformatik zu Anteilen. Wer nur Programmieren möchte oder nur Betrieb, muss beides mitlernen."],
        ["Mathematik ist dabei.", "Lineare Algebra, Analysis und Statistik stehen im 1. und 2. Semester im Plan. Weniger Theorie als in der Informatik, aber nicht ohne."],
        ["Ein Viertel Frauen.", "24 % der Studierenden sind Frauen. (Statistisches Bundesamt)"],
        ["Arbeitsmarkt: es gelten die Zahlen der IT-Berufe.", "Für die Wirtschaftsinformatik zählen die Zahlen der IKT-Berufe (Arbeitslosenquote 4,5 %, hochqualifizierte 3,5 %, Stellenbestand rund 13.000, −22 %) und der Wirtschaftswissenschaften (3,0 %)."],
        ["Abbruch: etwa 27 % im Uni-Bachelor.", "Im Uni-Bachelor Wirtschaftswissenschaften haben schätzungsweise 27 % der Studienanfänger 2016/17 ohne Abschluss aufgehört. Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022)"]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Berufsfelder liegen zwischen IT-Beratung, Softwareentwicklung und Betrieb auf der einen und betriebswirtschaftlichen Stellen auf der anderen Seite.",
        "Eine eigene Zahl für Wirtschaftsinformatikerinnen und -informatiker gibt es nicht. Berufe und Anforderungen findest du im BERUFENET der Bundesagentur."
      ],
      zahlen: [
        ["1,6 Mio.", "IKT-Erwerbstätige in Deutschland (2025)"],
        ["2,3 Mio.", "Erwerbstätige in wirtschaftswissenschaftlichen Tätigkeiten (2025)"]
      ],
      zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt, Kapitel 2.2 (Informatik, IKT) und 2.4 (Wirtschaftswissenschaften). Kein eigenes Kapitel zur Wirtschaftsinformatik; die Zahlen gelten für die Berufsfelder, nicht für das Fach."
    }
  };

  /* ================= Elektrotechnik ================= */
  var ET = {
    id: "elektrotechnik", name: "Elektrotechnik", farbe: "#b8860b", symbol: "", aktiv: true,
    symbolSvg: '<path d="M2 12h4l2-6 3 12 3-12 2 6h6"/>',
    dozent: "Herr Petersen",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Reine Rechenaufgaben, keine Anleitung zum Arbeiten an Netzspannung.",
    kurz: "Schaltungen berechnen, bevor man sie baut.",
    arbeitsweise: {
      titel: "Wie Elektrotechnik arbeitet",
      absaetze: [
        "Eine Schaltung wird zum Gleichungssystem: Aus wenigen Regeln folgen Ströme und Spannungen. Zu Beginn stehen drei Regeln:"
      ],
      punkte: [
        "Ohmsches Gesetz: U = R · I. Georg Simon Ohm stellte um 1820 fest, dass der Strom durch metallische Leiter der Spannung proportional ist. Das gilt bei gleichbleibender Temperatur und kleinen Spannungen. Technisch lassen sich Ohmsche Widerstände nur näherungsweise bauen.",
        "Knotensatz und Maschensatz (Kirchhoff): An einem Knoten ist die Summe der Ströme null, in einer Masche die Summe der Spannungen.",
        "Spannungsteilerregel: In einer Reihenschaltung verhalten sich die Teilspannungen wie die Widerstände."
      ],
      fussnote: "Quellen: Harriehausen/Schwarzenau, Moeller Grundlagen der Elektrotechnik (2020), Kap. 2; Papula, Mathematik für Ingenieure; Tietze/Schenk/Gamm, Halbleiter-Schaltungstechnik. Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "E1", titel: "Die LED und ihr Vorwiderstand", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, nach Moeller Grundlagen der Elektrotechnik (Ohmsches Gesetz, Normreihe E12)",
        lernziel: "Ohmsches Gesetz anwenden und einen Normwert wählen.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Eine 9-Volt-Batterie soll eine LED betreiben. Die LED braucht 2 V und verträgt dauerhaft 20 mA (0,020 A). Damit nicht zu viel Strom fließt, schaltet man einen Widerstand davor.",
            "An den Widerstand fällt der Rest der Spannung: die Batteriespannung minus die LED-Spannung."],
            svg: SKIZZE_LED },
          { typ: "rechnen", frage: "Berechne den Vorwiderstand.",
            vorgabe: "U Batterie = 9 V, U LED = 2 V, I = 20 mA = 0,020 A.",
            hinweis: "Ohm: R = U geteilt durch I. Setze für U die Spannung am Widerstand ein.",
            felder: [
              { label: "Spannung am Widerstand", einheit: "V", loesung: 7, tol: 0 },
              { label: "Nötiger Widerstand", einheit: "Ω", loesung: 350, tol: 0.5 },
              { label: "Verlustleistung im Widerstand P = U mal I", einheit: "W", loesung: 0.14, tol: 0.005 }
            ],
            erklaerung: "9 V − 2 V = 7 V. R = 7 V : 0,020 A = 350 Ω. Der Widerstand setzt P = 7 V mal 0,02 A = 0,14 W in Wärme um." },
          { typ: "rechnen", frage: "In deinem Kasten liegen nur Widerstände mit 330 Ω und 390 Ω. Welcher Strom fließt jeweils?",
            vorgabe: "Strom I = U geteilt durch R, mit U = 7 V. Gib den Strom in Milliampere an (Strom in A mal 1.000).",
            hinweis: "Beispiel: 7 : 350 = 0,020 A = 20 mA.",
            felder: [
              { label: "Strom mit 330 Ω", einheit: "mA", loesung: 21.2, tol: 0.2 },
              { label: "Strom mit 390 Ω", einheit: "mA", loesung: 17.9, tol: 0.2 }
            ],
            erklaerung: "7 : 330 ≈ 0,0212 A = 21,2 mA. 7 : 390 ≈ 0,0179 A = 17,9 mA." },
          { typ: "wahl", frage: "Welchen nimmst du?",
            optionen: [
              { t: "390 Ω: Der Strom bleibt unter 20 mA, die LED leuchtet etwas weniger hell.", ok: true },
              { t: "330 Ω: Er ist näher an 350 Ω.", ok: false, warum: "Mit 330 Ω fließen 21,2 mA, mehr als die LED verträgt. Man wählt lieber einen etwas größeren Widerstand." },
              { t: "Keinen: Die LED braucht keinen Widerstand.", ok: false, warum: "Ohne Widerstand würde ein viel zu großer Strom fließen." }
            ],
            erklaerung: "Der gerechnete Wert 350 Ω gibt es in der Normreihe nicht. Man wählt den nächsten Wert, bei dem die Grenze eingehalten wird: 390 Ω. Die Zahlen 330 und 390 gehören zur Normreihe E12. Diese Aufgabe bleibt eine Rechenaufgabe auf dem Papier." }
        ]
      },
      {
        id: "E2", titel: "Der Spannungsteiler", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, nach Moeller Grundlagen der Elektrotechnik (Spannungsteilerregel, belasteter Spannungsteiler)",
        lernziel: "Spannungsteiler berechnen und verstehen, dass eine Last die Spannung herunterzieht.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Zwei Widerstände liegen in Reihe an 12 V: R₁ = 8 kΩ und R₂ = 4 kΩ. Zwischen ihnen greift man die Spannung U₂ ab.",
            "Die Spannungsteilerregel: Die Spannung verteilt sich im Verhältnis der Widerstände. U₂ = 12 V mal R₂ geteilt durch (R₁ + R₂)."],
            svg: SKIZZE_TEILER },
          { typ: "rechnen", frage: "Berechne die beiden Teilspannungen.",
            hinweis: "R₁ + R₂ = 12 kΩ. R₂ hat davon ein Drittel.",
            felder: [
              { label: "Spannung U₂ an R₂", einheit: "V", loesung: 4, tol: 0.05 },
              { label: "Spannung U₁ an R₁", einheit: "V", loesung: 8, tol: 0.05 }
            ],
            erklaerung: "U₂ = 12 V mal 4 : 12 = 4 V. U₁ = 12 V − 4 V = 8 V." },
          { typ: "rechnen", frage: "Jetzt schließt du an R₂ einen Verbraucher mit 4 kΩ parallel an. Wie groß ist die Spannung dann?",
            vorgabe: "Zwei gleiche Widerstände parallel ergeben die Hälfte: R₂ parallel zu 4 kΩ sind 2 kΩ.",
            hinweis: "Setze 2 kΩ als neuen unteren Widerstand ein: U₂ = 12 V mal 2 geteilt durch (8 + 2).",
            felder: [
              { label: "Ersatzwiderstand der Parallelschaltung", einheit: "kΩ", loesung: 2, tol: 0.01 },
              { label: "Neue Spannung U₂", einheit: "V", loesung: 2.4, tol: 0.05 }
            ],
            erklaerung: "Parallel sind 4 kΩ und 4 kΩ zusammen 2 kΩ. U₂ = 12 V mal 2 : 10 = 2,4 V." },
          { typ: "wahl", frage: "Was zeigt das Beispiel?",
            optionen: [
              { t: "Ein angeschlossener Verbraucher zieht die Spannung am Teiler herunter.", ok: true },
              { t: "Die Spannung am Teiler bleibt immer gleich.", ok: false, warum: "Sie sank von 4 V auf 2,4 V." },
              { t: "Ein Verbraucher erhöht die Spannung.", ok: false, warum: "Es ist umgekehrt: Sie sank." }
            ],
            erklaerung: "Der Teiler arbeitet nur im Leerlauf mit 4 V. Mit Last sinkt die Spannung. Deshalb muss man beim Entwerfen immer den Verbraucher mitrechnen." }
        ]
      },
      {
        id: "E3", titel: "Reihe oder parallel?", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, nach Moeller Grundlagen der Elektrotechnik (Kap. 2.2)",
        lernziel: "Gesamtwiderstand und Strom für Reihen- und Parallelschaltung.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Zwei Widerstände, 100 Ω und 300 Ω, hängen an 12 V. Einmal hintereinander (Reihe), einmal nebeneinander (parallel).",
            "In Reihe addieren sich die Widerstände. Parallel gilt: R gesamt = R₁ mal R₂ geteilt durch (R₁ + R₂)."],
            svg: SKIZZE_REIHE_PARALLEL },
          { typ: "rechnen", frage: "Berechne Gesamtwiderstand und Strom für beide Schaltungen.",
            vorgabe: "Strom I = U geteilt durch R mit U = 12 V. Gib den Strom in Milliampere an.",
            hinweis: "Reihe: 100 + 300. Parallel: 100 mal 300 geteilt durch 400.",
            felder: [
              { label: "Reihe: Gesamtwiderstand", einheit: "Ω", loesung: 400, tol: 0 },
              { label: "Reihe: Strom", einheit: "mA", loesung: 30, tol: 0.5 },
              { label: "Parallel: Gesamtwiderstand", einheit: "Ω", loesung: 75, tol: 0 },
              { label: "Parallel: Strom", einheit: "mA", loesung: 160, tol: 0.5 }
            ],
            erklaerung: "Reihe: 100 + 300 = 400 Ω, 12 : 400 = 0,030 A = 30 mA. Parallel: 100 mal 300 : 400 = 75 Ω, 12 : 75 = 0,160 A = 160 mA." },
          { typ: "wahl", frage: "Welche Merkregel passt?",
            optionen: [
              { t: "Parallel ist der Gesamtwiderstand kleiner als jeder einzelne Widerstand.", ok: true },
              { t: "Die Einzelwiderstände addieren sich auch parallel zur Summe.", ok: false, warum: "Das gilt für die Reihenschaltung." },
              { t: "Der Gesamtwiderstand ist parallel größer als der größte Einzelwiderstand.", ok: false, warum: "Im Beispiel sind es 75 Ω, weniger als beide (100 und 300 Ω)." }
            ],
            erklaerung: "Jeder zusätzliche Weg erleichtert dem Strom das Fließen. Mit zwei Wegen ist der Gesamtwiderstand kleiner als der kleinere Einzelwiderstand: 75 Ω gegenüber 100 Ω." }
        ]
      },
      {
        id: "E4", titel: "Strom verzweigt, Spannung teilt sich", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, nach Moeller Grundlagen der Elektrotechnik (Kirchhoffsche Sätze)",
        lernziel: "Knotensatz und Maschensatz anwenden.",
        schritte: [
          { typ: "text", titel: "Zwei Regeln von Kirchhoff", absaetze: [
            "Knotensatz: An jedem Knoten fließt genauso viel Strom hinein wie heraus. Die Summe aller Ströme ist null.",
            "Maschensatz: In jeder geschlossenen Masche ist die Summe der Spannungen null. Was die Quelle liefert, fällt an den Verbrauchern wieder ab."] },
          { typ: "rechnen", frage: "Löse beide Aufgaben.",
            vorgabe: "Aufgabe 1: An einem Knoten fließen 5 A hinein. 2 A fließen in einem Zweig hinaus, ein dritter Strom in einem anderen Zweig. Aufgabe 2: In einer Masche liefert die Quelle 12 V. An zwei Verbrauchern fallen 5 V und 4 V ab, am dritten eine unbekannte Spannung.",
            hinweis: "Hinein = heraus. Quelle = Summe der Verbraucherspannungen.",
            felder: [
              { label: "Aufgabe 1: Der dritte Strom", einheit: "A", loesung: 3, tol: 0 },
              { label: "Aufgabe 2: Die Spannung am dritten Verbraucher", einheit: "V", loesung: 3, tol: 0 }
            ],
            erklaerung: "Aufgabe 1: 5 A hinein, 2 A heraus, also müssen 3 A durch den dritten Zweig. Aufgabe 2: 12 V − 5 V − 4 V = 3 V." },
          { typ: "wahl", frage: "Woran erkennst du, dass du dich verrechnet hast?",
            optionen: [
              { t: "Es fließt mehr Strom aus einem Knoten heraus, als hineinkommt.", ok: true },
              { t: "Eine Spannung ist kleiner als eine andere.", ok: false, warum: "Das kommt in jeder Schaltung vor und sagt nichts über einen Fehler." },
              { t: "Ein Widerstand ist größer als 100 Ω.", ok: false, warum: "Auch das ist unproblematisch." }
            ],
            erklaerung: "Der Knotensatz ist wie eine Probe: Was hineinfließt, muss herauskommen. Wer ein Ergebnis hat, kann damit sofort prüfen, ob es stimmen kann." }
        ]
      },
      {
        id: "E5", titel: "Was ist „230 Volt“?", dauer: "ca. 15 Min.", quelle: "eigene Zahlen, nach Moeller Grundlagen der Elektrotechnik (Wechselstromtechnik, Kap. 5); reine Rechnung",
        lernziel: "Wechselstrom: Effektivwert, Scheitelwert und Kondensator. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum so zäh?", absaetze: [
            "Wechselstrom bringt Einheiten, Zehnerpotenzen und Formeln mit Wurzeln und π. Diese Station fühlt sich deshalb bewusst nach Rechenarbeit an. Wenn sie dir Spaß macht, ist das ein gutes Zeichen für das Fach. Wenn sie dich nervt, auch eine ehrliche Antwort.",
            "Das ist reine Rechnung. Es geht nicht darum, etwas anzuschließen oder zu bauen.",
            "Die Netzspannung heißt „230 V“. Das ist der Effektivwert. Die Spannung schwingt aber 50-mal pro Sekunde hin und her, und ihr höchster Wert (Scheitelwert) ist √2-mal so groß wie der Effektivwert. √2 ist etwa 1,414."] },
          { typ: "rechnen", frage: "Rechne den Scheitelwert.",
            vorgabe: "Scheitelwert = Effektivwert mal √2 (≈ 1,414).",
            hinweis: "230 mal 1,414.",
            felder: [
              { label: "Scheitelwert", einheit: "V", loesung: 325, tol: 1 }
            ],
            erklaerung: "230 V mal 1,414 ≈ 325 V. Die Spannung erreicht also kurzzeitig rund 325 V." },
          { typ: "text", titel: "Der Kondensator im Wechselstrom", absaetze: [
            "Ein Kondensator lässt Wechselstrom durch, aber er bremst ihn. Sein Wechselstromwiderstand ist X = 1 geteilt durch (2 mal π mal f mal C). f ist die Frequenz in Hertz, C die Kapazität in Farad.",
            "Ein Kondensator mit 10 µF (mikro, das sind 0,000010 F) bei f = 50 Hz."] },
          { typ: "rechnen", frage: "Berechne Wechselstromwiderstand und Strom.",
            vorgabe: "X = 1 : (2 mal π mal 50 mal 0,000010). Strom I = U : X mit U = 230 V.",
            hinweis: "Nenner zuerst: 2 mal π mal 50 mal 0,000010 ≈ 0,00314.",
            felder: [
              { label: "Wechselstromwiderstand X", einheit: "Ω", loesung: 318, tol: 1 },
              { label: "Strom I", einheit: "A", loesung: 0.72, tol: 0.01 }
            ],
            erklaerung: "Nenner: 2 mal 3,1416 mal 50 mal 0,00001 ≈ 0,003142. X = 1 : 0,003142 ≈ 318 Ω. I = 230 : 318 ≈ 0,72 A." }
        ]
      }
    ],
    bonus: [{ id: "E6", titel: "Schaltung im Simulator (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Chemnitz, Bachelor Elektrotechnik und Informationstechnik (Studienordnung vom 18.6.2026). Andere Hochschulen weichen ab.",
      punkte: [
        "Regelstudienzeit sechs Semester (in Teilzeit zwölf). Studienbeginn in der Regel im Wintersemester.",
        "180 Leistungspunkte entsprechen 5.400 Arbeitsstunden, das sind 900 Stunden je Semester.",
        "Zugang: allgemeine Hochschulreife oder fachgebundene Hochschulreife.",
        "Aus der Gliederung der Standardwerke folgt als Anfangsstoff: Gleichstromnetzwerke, Wechselstromtechnik, Mathematik für Ingenieure und Physik.",
        "Der Studienbereich Elektro- und Informationstechnik hatte 2024/25 rund 73.000 Studierende, 14 % weniger als zehn Jahre zuvor. 2024 gab es rund 13.000 erfolgreiche Prüfungen, je etwa zur Hälfte Bachelor und Master. Der Frauenanteil der Absolventen betrug 15 %. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.1.2)"
      ],
      wochenlast: "TU Chemnitz: 5.400 Arbeitsstunden in sechs Semestern, das sind 900 je Semester. Auf etwa 26 Wochen gerechnet rund 35 Stunden pro Woche inklusive Selbststudium. (Eigene Rechnung aus der Studienordnung; andere Hochschulen weichen ab.)"
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Mathematik trägt alles.", "Moeller, Papula in zwei Bänden und Tietze/Schenk zeigen den Umfang. Komplexe Zahlen, Differenzial- und Integralrechnung kommen früh."],
        ["Viele verlassen das Studium.", "Von den Studienanfängern 2016/17 im Bachelor Elektrotechnik haben schätzungsweise 44 % ohne Abschluss aufgehört, an Universitäten wie an Hochschulen für angewandte Wissenschaften. Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022)"],
        ["Ein Fach, in dem Frauen selten sind.", "16 % der Studierenden sind Frauen, 10 % der sozialversicherungspflichtig Beschäftigten."],
        ["Der Arbeitsmarkt hat sich verschlechtert, ist aber nicht schlecht.", "2025 stieg die Arbeitslosenquote um 0,9 Punkte auf 4,6 % (alle akademischen Berufe: 3,3 %). 4.700 Arbeitslose standen 3.000 gemeldeten Stellen gegenüber, rund ein Viertel weniger als im Vorjahr. Es gibt keinen Fachkräftemangel. Gründe laut Bundesagentur: die schwache Konjunktur im Produzierenden Gewerbe und der Umbruch der Automobilindustrie. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.1.2)"],
        ["Gleichzeitig ist der Bedarf an Fachwissen groß.", "Energiewende, Digitalisierung und Automatisierung brauchen Elektrotechnik. Die Bundesagentur vermutet zugleich eine Verlagerung von der Elektrotechnik zur Informatik."],
        ["Das Gehalt: eine Berufsgruppe.", "Mechatronik, Energie- und Elektrotechnik: im Median 7.226 € im Westen und 6.128 € im Osten (brutto, Vollzeit, 2025). Das ist eine Berufsgruppe, kein Studienfach."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Elektrotechnik: Geräte, Anlagen, Steuerungen und Schaltungen entwickeln.",
        "Energietechnik: Erzeugung, Netze und Speicher.",
        "Mechatronik und Automatisierung: Maschinen mit Sensoren, Antrieben und Steuerung.",
        "Nach dem Bachelor schließt oft ein Master an. Die Bundesagentur nennt dazu nur eine Zahl für alle Ingenieurwissenschaften zusammen, deshalb nennen wir hier keine."
      ],
      zahlen: [
        ["177.000", "Expertinnen und Experten für Elektrotechnik (2025), davon 95.000 sozialversicherungspflichtig"],
        ["72 %", "davon in der Elektrotechnik (68.000)"],
        ["15 %", "in der Energietechnik (14.000)"],
        ["13 %", "in Mechatronik und Automatisierung (12.000)"]
      ],
      zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt, Kapitel 2.1.2 (Elektrotechnik). Die Bundesagentur weist auf die große Abweichung zwischen Mikrozensus und Beschäftigungsstatistik hin. " + BA_SATZ
    }
  };

  /* ================= Germanistik ================= */
  var GERMANISTIK = {
    id: "germanistik", name: "Germanistik", farbe: "#8e2f66", symbol: "", aktiv: true,
    symbolSvg: '<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/>',
    dozent: "Frau Wendt",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Texte von Kafka und Goethe sind gemeinfrei.",
    kurz: "Texte und Sprache genau beschreiben.",
    arbeitsweise: {
      titel: "Wie Germanistik arbeitet",
      absaetze: [
        "Das Fach hat zwei Hälften: Literaturwissenschaft (wie ist ein Text gebaut, was kann er bedeuten?) und Linguistik (wie funktioniert Sprache?). Dazu kommen ältere Sprachstufen."
      ],
      punkte: [
        "Erzähltexte analysieren: Wer erzählt, und wie viel weiß der Erzähler im Vergleich zu den Figuren? Die Erzähltheorie unterscheidet drei Arten der Fokalisierung: Nullfokalisierung (Erzähler weiß mehr als jede Figur), interne Fokalisierung (Erzähler sagt nicht mehr, als die Figur weiß), externe Fokalisierung (Erzähler sagt weniger, als die Figur weiß).",
        "Sprache als System beschreiben: Die Linguistik behandelt Lexikon und Morphologie, Phonologie, Syntax, Semantik und Pragmatik. Die Grammatik ordnet nach Sätzen, Wortgruppen und Wörtern.",
        "Theorie: Es gibt verschiedene Zugänge zu Texten. Deuten heißt, mehrere Lesarten am Text zu begründen."
      ],
      fussnote: "Quellen: Martínez/Scheffel, Einführung in die Erzähltheorie (Fokalisierung nach Genette); Meibauer u. a., Einführung in die germanistische Linguistik; Duden, Die Grammatik; Eagleton, Einführung in die Literaturtheorie. Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "G1", titel: "Wer sieht, was?", dauer: "ca. 10 Min.", quelle: "Kafka, Vor dem Gesetz (gemeinfrei); Begriffe nach Martínez/Scheffel, Einführung in die Erzähltheorie",
        lernziel: "Fokalisierung bestimmen: Aus wessen Sicht wird erzählt?",
        schritte: [
          { typ: "text", titel: "Drei Sätze aus Kafka", absaetze: [
            "Franz Kafka erzählt in „Vor dem Gesetz“ von einem Mann vom Lande, der Einlass zum Gesetz sucht, und von einem Türhüter, der ihn nicht hineinlässt. Die Erzähltheorie fragt: Wie viel weiß der Erzähler, und von wem?",
            "Die Begriffe: Bei interner Fokalisierung teilt uns der Erzähler nicht mehr mit, als eine Figur weiß, und wir sehen in sie hinein. Bei externer Fokalisierung sehen wir nur, was man von außen sehen und hören kann.",
            "Hinweis: Wie man einzelne Sätze einteilt, wird in der Forschung zu diesem Text diskutiert. Die Einteilung hier ist eine Übung."] },
          { typ: "zuordnen", frage: "Aus welcher Sicht wird der Satz erzählt?",
            paare: [
              { links: "„Solche Schwierigkeiten hat der Mann vom Lande nicht erwartet.“", rechts: "In den Mann hinein" },
              { links: "„Als der Türhüter das merkt, lacht er und sagt: …“", rechts: "Von außen auf den Türhüter" },
              { links: "„Der Türhüter erkennt, daß der Mann schon an seinem Ende ist.“", rechts: "In den Türhüter hinein" }
            ],
            erklaerung: "Der erste Satz teilt uns mit, was der Mann erwartet hat: Wir sehen in ihn hinein. Beim zweiten beschreibt der Text, was der Türhüter tut („lacht“, „sagt“), überwiegend von außen; „merkt“ ist allerdings schon ein Grenzfall. Der dritte Satz nennt, was der Türhüter erkennt: Jetzt sehen wir in ihn hinein." },
          { typ: "abwaegen", frage: "Die Sicht wechselt. Wie erklärst du dir das?",
            seiten: [
              { id: "a", titel: "Der Wechsel ist Absicht", text: "Wir sollen mal beim Mann, mal beim Türhüter sein und nie ganz sicher wissen, was der Türhüter wirklich denkt. Das macht den Text rätselhaft." },
              { id: "b", titel: "Der Text bleibt überwiegend beim Mann", text: "Die Sicht auf den Türhüter ist die Ausnahme. Vielleicht ist der Wechsel nur eine Hilfe, damit die Geschichte am Ende ihre Wirkung hat." }
            ],
            rueckmeldung: "Hier lesen Fachleute unterschiedlich. Es gibt keine Musterantwort. Das Fach lebt davon, solche Beobachtungen genau am Text zu belegen und dann Deutungen daraus zu entwickeln." }
        ]
      },
      {
        id: "G2", titel: "Satzglieder durch Umstellen", dauer: "ca. 10 Min.", quelle: "eigener Satz, Begriffe nach Duden Grammatik und Meibauer u. a. (Syntax)",
        lernziel: "Satzglieder mit der Umstellprobe bestimmen.",
        schritte: [
          { typ: "text", titel: "Die Umstellprobe", absaetze: [
            "Ein Satz besteht aus Satzgliedern. Ein Satzglied kann man bei der Umstellprobe nur als Ganzes verschieben. Der Satz lautet: „Gestern jagte der Hund im Garten den Ball.“",
            "Stell ihn um: „Im Garten jagte der Hund gestern den Ball.“ „Den Ball jagte der Hund gestern im Garten.“ Was dabei zusammenbleibt, ist ein Satzglied: „der Hund“ wandert immer als Ganzes."] },
          { typ: "wahl", frage: "Wie viele Satzglieder hat der Satz?",
            optionen: [
              { t: "Fünf", ok: true },
              { t: "Acht, so viele wie Wörter", ok: false, warum: "„der Hund“ ist ein Satzglied aus zwei Wörtern, ebenso „im Garten“ und „den Ball“." },
              { t: "Drei", ok: false, warum: "Zähle genau: Was lässt sich einzeln verschieben?" }
            ],
            erklaerung: "Fünf Satzglieder: gestern, jagte, der Hund, im Garten, den Ball." },
          { typ: "zuordnen", frage: "Welche Aufgabe hat jedes Satzglied im Satz?",
            paare: [
              { links: "gestern", rechts: "Adverbiale der Zeit" },
              { links: "jagte", rechts: "Prädikat" },
              { links: "der Hund", rechts: "Subjekt" },
              { links: "im Garten", rechts: "Adverbiale des Ortes" },
              { links: "den Ball", rechts: "Objekt" }
            ],
            erklaerung: "Das Prädikat ist das Verb. Das Subjekt ist, wer jagt: der Hund. Das Objekt ist, was gejagt wird: den Ball. Die Adverbialen sagen wann (gestern) und wo (im Garten)." }
        ]
      },
      {
        id: "G3", titel: "Fünf Fragen an die Sprache", dauer: "ca. 10 Min.", quelle: "eigene Beispiele, Teilgebiete nach Meibauer u. a., Einführung in die germanistische Linguistik",
        lernziel: "Die fünf Kerngebiete der Linguistik an Alltagsbeispielen.",
        schritte: [
          { typ: "text", titel: "Fünf Teilgebiete", absaetze: [
            "Die Linguistik beschreibt Sprache aus fünf Blickwinkeln:",
            "Morphologie: der Bau der Wörter. Phonologie: die Laute. Syntax: der Bau der Sätze. Semantik: die Bedeutung. Pragmatik: was man mit einem Satz in einer Situation meint."] },
          { typ: "zuordnen", frage: "Zu welchem Teilgebiet passt jedes Beispiel?",
            paare: [
              { links: "„Handschuhfabrik“ besteht aus Hand, Schuh und Fabrik.", rechts: "Morphologie" },
              { links: "„Rad“ spricht man wie „Rat“, „Räder“ mit d.", rechts: "Phonologie" },
              { links: "„Er sieht die Frau mit dem Fernglas“ hat zwei Lesarten.", rechts: "Syntax" },
              { links: "„Bank“ kann eine Sitzgelegenheit oder ein Geldinstitut sein.", rechts: "Semantik" },
              { links: "„Kannst du das Fenster öffnen?“ meint meist eine Bitte.", rechts: "Pragmatik" }
            ],
            erklaerung: "Wörter werden aus Teilen gebaut: Morphologie. Das Auslautverhärten von d zu t ist eine Lautregel: Phonologie. Wer das Fernglas hat, hängt vom Satzbau ab: Syntax. „Bank“ hat zwei Bedeutungen: Semantik. Dass eine Frage eine Bitte sein kann, zeigt die Pragmatik." }
        ]
      },
      {
        id: "G4", titel: "Ein Gedicht beschreiben", dauer: "ca. 10 Min.", quelle: "Goethe, Erlkönig (gemeinfrei, Wortlaut nach Wikisource); Aufgaben eigene Formulierung",
        lernziel: "Sprecher unterscheiden und das Reimschema bestimmen.",
        schritte: [
          { typ: "text", titel: "Die ersten beiden Strophen", absaetze: [
            "Johann Wolfgang von Goethe schrieb den „Erlkönig“ als Ballade: Er erzählt eine Geschichte in Versen, mit Rede und Gegenrede. Hier sind zwei Strophen:"],
            zitat: "Wer reitet so spät durch Nacht und Wind?\nEs ist der Vater mit seinem Kind;\nEr hat den Knaben wohl in dem Arm,\nEr faßt ihn sicher, er hält ihn warm.\n\nMein Sohn, was birgst du so bang dein Gesicht? —\nSiehst, Vater, du den Erlkönig nicht?\nDen Erlenkönig mit Kron’ und Schweif? —\nMein Sohn, es ist ein Nebelstreif. —",
            zitatQuelle: "Goethe, Erlkönig, Strophe 1 und 2" },
          { typ: "zuordnen", frage: "Wer spricht diese Verse?",
            paare: [
              { links: "„Wer reitet so spät durch Nacht und Wind?“", rechts: "Erzähler" },
              { links: "„Mein Sohn, was birgst du so bang dein Gesicht?“", rechts: "Vater" },
              { links: "„Siehst, Vater, du den Erlkönig nicht?“", rechts: "Kind" }
            ],
            erklaerung: "Die erste Strophe erzählt, hier spricht ein Erzähler von außen. In der zweiten sprechen zuerst der Vater („Mein Sohn …“), dann das Kind, das den Vater anspricht („Siehst, Vater, …“). Die Rede wird durch Gedankenstriche getrennt." },
          { typ: "wahl", frage: "Welches Reimschema hat die erste Strophe (Wind, Kind, Arm, warm)?",
            optionen: [
              { t: "aabb (Paarreim)", ok: true },
              { t: "abab (Kreuzreim)", ok: false, warum: "Beim Kreuzreim würde Wind auf Arm reimen und Kind auf warm. Das tut es nicht." },
              { t: "abba (umarmender Reim)", ok: false, warum: "Dann würde Wind auf warm reimen. Es reimen aber die direkt benachbarten Verse." }
            ],
            erklaerung: "Wind reimt auf Kind, Arm reimt auf warm: aabb, zwei Paare. Die zweite Strophe hat denselben Aufbau (Gesicht – nicht, Schweif – Nebelstreif)." }
        ]
      },
      {
        id: "G5", titel: "Was bedeutet der Türhüter?", dauer: "ca. 15 Min.", quelle: "Kafka, Vor dem Gesetz (gemeinfrei); die Lesarten sind übliche Deutungen aus Schulbüchern",
        lernziel: "Deuten und am Text belegen. Es gibt keine Musterlösung. Diese Station ist absichtlich offen.",
        schritte: [
          { typ: "text", titel: "Warum offen?", absaetze: [
            "Beim Deuten gibt es kein richtig oder falsch wie in der Mathematik. Es gibt Deutungen, die am Text mehr oder weniger gut zu belegen sind. Das macht die Germanistik für manche reizvoll und für andere zäh.",
            "Drei Lesarten von „Vor dem Gesetz“, die häufig genannt werden: (a) Das Gesetz steht für die Rechtsordnung. (b) Es steht für etwas Religiöses, einen Zugang zur Wahrheit. (c) Es steht für etwas, das man nie erreicht, weil man wartet."] },
          { typ: "vermutung", frage: "Welche Lesart gefällt dir am meisten?",
            optionen: ["(a) Rechtsordnung", "(b) etwas Religiöses, Zugang zur Wahrheit", "(c) etwas, das man nie erreicht, weil man wartet"],
            aufloesung: "Danke für deinen Tipp. Nun geht es darum, ob sich deine Lesart im Text zeigen lässt." },
          { typ: "wahl", frage: "Welche Stelle im Text passt am besten zur Lesart (c), dass man wartet und nie ankommt?",
            optionen: [
              { t: "„Dort sitzt er Tage und Jahre. Er macht viele Versuche eingelassen zu werden und ermüdet den Türhüter durch seine Bitten.“", ok: true },
              { t: "„Als der Türhüter das merkt, lacht er.“", ok: false, warum: "Das zeigt das Verhalten des Türhüters, sagt aber noch nichts über das Warten." },
              { t: "„Ich gehe jetzt und schließe ihn.“", ok: false, warum: "Das ist der Schluss. Es betrifft das Ende des Wartens, nicht das Warten selbst." }
            ],
            erklaerung: "„Tage und Jahre“ und die vielen Versuche zeigen das Warten selbst. Eine Stelle ist ein Hinweis, noch kein Beweis." },
          { typ: "abwaegen", frage: "Reicht eine Textstelle als Beleg für eine Deutung?",
            seiten: [
              { id: "a", titel: "Ja, wenn sie klar passt", text: "Ein gutes Zitat kann eine Behauptung tragen, wenn es eindeutig dazu passt und man erklärt, warum." },
              { id: "b", titel: "Nein, es braucht mehrere", text: "Eine einzelne Stelle lässt sich aus dem Zusammenhang reißen. Eine Deutung gewinnt, wenn mehrere Stellen zusammenpassen und keine Stelle widerspricht." }
            ],
            rueckmeldung: "Beides ist üblich. Im Studium lernst du, Deutungen am Text zu belegen und Gegenstellen zu beachten. Auch hier gibt es keine Musterantwort." }
        ]
      }
    ],
    bonus: [{ id: "G6", titel: "Ein mittelhochdeutscher Vers (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Germanistik als erstes Hauptfach im Bachelor Sprach-, Literatur- und Kulturwissenschaften (Studienordnung vom 15.9.2020). Leipzig war nicht erreichbar. Andere Hochschulen weichen ab.",
      punkte: [
        "Studienbeginn nur zum Wintersemester. Sechs Semester, 180 Leistungspunkte.",
        "Das Fach wird in Kombination studiert: Erstes Hauptfach 80 Punkte, zweites Hauptfach 70 Punkte, dazu 20 Punkte Allgemeine Qualifikationen. Mindestens ein Fremdsprachenmodul.",
        "1. Semester: Neuere deutsche Literatur sowie Germanistische Linguistik und Sprachgeschichte, je 5 Punkte, jeweils mit Einführungskurs, Übung und Tutorium.",
        "2. Semester: Ältere deutsche Literatur, Deutsch als Fremd- und Zweitsprache, Einführung ins wissenschaftliche Arbeiten.",
        "Später folgen Vertiefung Literatur- und Medienanalyse (3. Semester), Angewandte Linguistik und Lektürepraxis (4. Semester).",
        "Studierende der Geisteswissenschaften werden seit 2016 weniger. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.11)"
      ],
      wochenlast: "TU Dresden: 30 Leistungspunkte je Semester, ein Punkt steht für 30 Arbeitsstunden. Das sind 900 Stunden je Semester und auf etwa 26 Wochen gerechnet rund 35 Stunden pro Woche inklusive Selbststudium. Viel davon ist Lesen. (Eigene Rechnung aus der Studienordnung; andere Hochschulen weichen ab.)"
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Der Berufseinstieg ist offen und manchmal schwierig.", "Die Bundesagentur schreibt für die Geisteswissenschaften, es gebe „nur wenige Stellenangebote, die sich explizit an die Vielzahl der Absolventinnen und Absolventen“ richten. Frühe berufliche Orientierung, Flexibilität und regionale Mobilität seien wichtig. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.11)"],
        ["Der Beruf passt nicht immer zum Fach.", "Rund anderthalb Jahre nach dem Examen arbeitet etwas mehr als die Hälfte der Geisteswissenschaftler studienadäquat. Zehn Jahre nach dem Abschluss waren in einer früheren Untersuchung zwei von drei voll adäquat beschäftigt. Das gilt für die Geisteswissenschaften insgesamt, nicht für Germanistik allein."],
        ["Arbeitslosenquote.", "In den Geisteswissenschaften lag sie 2025 bei 4,7 %, zu Beginn nach dem Studium höher als in anderen Fächern, insgesamt auf niedrigem Niveau. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.11)"],
        ["Fast vier Fünftel Frauen.", "79 % der Studierenden sind Frauen. Die Fachgruppe umfasst auch Lehramtsstudiengänge. (Statistisches Bundesamt)"],
        ["Abbruch: 49 % im Uni-Bachelor.", "Im Uni-Bachelor „Geisteswissenschaften/Sport“ haben schätzungsweise 49 % der Studienanfänger 2016/17 ohne Abschluss aufgehört. Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022)"],
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Nur knapp ein Drittel der Erwerbstätigen mit geisteswissenschaftlichem Abschluss arbeitet in typischen Branchen: Bildungswesen, Medien, Dolmetschen und Übersetzen, öffentlicher Dienst.",
        "Weitere Felder: Verarbeitendes Gewerbe, Gesundheits- und Sozialwesen, Handel, IT-Dienstleister, Verbände, Kirchen, Werbeagenturen.",
        "Der Lehrerberuf ist ein eigener Weg (Lehramt). Die Bundesagentur trennt ihn in dieser Statistik nicht aus."
      ],
      zahlen: [
        ["452.000", "Erwerbstätige mit geisteswissenschaftlichem Abschluss (2025), 64 % Frauen"],
        ["83.000", "davon im Bildungswesen"],
        ["20.000", "im öffentlichen Dienst"],
        ["12.000", "in Medien-Unternehmen"]
      ],
      zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt, Kapitel 2.11 (Geisteswissenschaften). Die Zahlen gelten für die Geisteswissenschaften insgesamt, nicht für Germanistik allein."
    }
  };

  /* ================= Volkswirtschaftslehre ================= */
  var VWL = {
    id: "vwl", name: "VWL", farbe: "#4f6b21", symbol: "", aktiv: true,
    symbolSvg: '<path d="M12 4v16M7 20h10M4 8h16"/><path d="M6 8l-3 6a3.5 3.5 0 0 0 6 0zM18 8l-3 6a3.5 3.5 0 0 0 6 0z"/>',
    dozent: "Herr Brandl",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Alle Zahlen sind konstruiert; keine Anlage- oder Wirtschaftsberatung.",
    kurz: "Wie eine Gesellschaft mit knappen Mitteln umgeht.",
    arbeitsweise: {
      titel: "Wie VWL arbeitet",
      absaetze: [
        "Volkswirtschaftslehre untersucht, wie eine Gesellschaft mit knappen Ressourcen umgeht. Jede Gesellschaft muss drei Fragen beantworten: Was wird produziert, wie viel, und wer bekommt es?",
        "Ein Schlüsselbegriff sind die Opportunitätskosten: Was man aufgibt, um etwas zu bekommen. Das Fach hat zwei Hälften:"
      ],
      punkte: [
        "Mikroökonomik: Haushalte, Unternehmen und Märkte (Preise, Angebot, Nachfrage).",
        "Makroökonomik: Wachstum, Inflation, Arbeitslosigkeit, Staat und Notenbank.",
        "Dazu kommen Mathematik und Statistik. Die Mikroökonomik ist ausdrücklich mathematisch."
      ],
      fussnote: "Quellen: Mankiw/Taylor, Grundzüge der Volkswirtschaftslehre (Kap. 1, in eigenen Worten wiedergegeben); Varian, Grundzüge der Mikroökonomik; Blanchard/Illing, Makroökonomie. Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "V1", titel: "Was kostet ein Kinoabend wirklich?", dauer: "ca. 10 Min.", quelle: "eigene Zahlen, Begriff nach Mankiw/Taylor, Grundzüge der Volkswirtschaftslehre (Opportunitätskosten)",
        lernziel: "Opportunitätskosten: Zähle auch mit, was du aufgibst.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Ein Kinoabend kostet 10 € Eintritt. Film und Weg dauern zusammen 3 Stunden. In dieser Zeit hättest du in einem Aushilfsjob 12 € pro Stunde verdienen können.",
            "Die Opportunitätskosten einer Sache bestehen in dem, was man aufgibt, um sie zu bekommen."] },
          { typ: "rechnen", frage: "Wie hoch sind die Kosten, wenn man alles mitzählt, was du aufgibst?",
            hinweis: "Eintritt plus entgangener Verdienst. Im zweiten Fall hättest du sowieso nichts verdient.",
            felder: [
              { label: "Kosten mit entgangenem Verdienst", einheit: "€", loesung: 46, tol: 0 },
              { label: "Kosten, wenn du ohnehin nichts verdient hättest", einheit: "€", loesung: 10, tol: 0 }
            ],
            erklaerung: "10 € Eintritt plus 3 mal 12 € = 46 €. Hättest du in dieser Zeit nichts verdient, bleiben nur die 10 €. Der Preis auf dem Ticket ist also nicht immer der ganze Preis." },
          { typ: "wahl", frage: "Wer geht eher ins Kino?",
            optionen: [
              { t: "Jemand, der in dieser Zeit sowieso nichts verdient hätte.", ok: true },
              { t: "Jemand, der 12 € pro Stunde verdienen könnte.", ok: false, warum: "Für ihn ist der Abend mit 46 € eher teuer." },
              { t: "Das hängt nur vom Ticketpreis ab, bei beiden gleich.", ok: false, warum: "Gerade der Ticketpreis ist hier bei beiden gleich, die Kosten sind es nicht." }
            ],
            erklaerung: "Wer weniger aufgibt, für den ist das Kino billiger. Die Volkswirtschaftslehre erklärt damit viele Entscheidungen: Warum studieren manche, warum geht jemand früh arbeiten? Immer geht es darum, was man dafür sonst hätte tun können." }
        ]
      },
      {
        id: "V2", titel: "Der Markt für Eis", dauer: "ca. 15 Min.", quelle: "konstruierte Zahlen, nach Mankiw/Taylor (Angebot und Nachfrage)",
        lernziel: "Gleichgewicht und Höchstpreis in einer Tabelle ablesen.",
        schritte: [
          { typ: "text", titel: "Angebot und Nachfrage", absaetze: [
            "An einem Strand werden Eisbecher verkauft. Je teurer das Eis, desto weniger Kunden kaufen, aber desto mehr Händler bieten an. Die Tabelle zeigt es:",
            "Preis 1 € / 2 € / 3 € / 4 € / 5 €. Nachfrage (Stück pro Tag): 80 / 60 / 40 / 20 / 0. Angebot (Stück pro Tag): 0 / 20 / 40 / 60 / 80."] },
          { typ: "rechnen", frage: "Bei welchem Preis gleichen sich Angebot und Nachfrage aus?",
            hinweis: "Suche die Zeile, in der Angebot und Nachfrage gleich sind.",
            felder: [
              { label: "Gleichgewichtspreis", einheit: "€", loesung: 3, tol: 0 },
              { label: "Menge im Gleichgewicht", einheit: "Stück", loesung: 40, tol: 0 }
            ],
            erklaerung: "Bei 3 € fragen 40 Stück nach und werden 40 Stück angeboten. Bei diesem Preis bleibt kein Eis übrig, und keiner, der kaufen möchte, geht leer aus." },
          { typ: "rechnen", frage: "Die Stadt setzt einen Höchstpreis von 2 € fest, weil sie Eis für alle erschwinglich machen will. Was geschieht?",
            vorgabe: "Der Preis darf nicht über 2 € liegen.",
            hinweis: "Lies die Zeile für 2 € ab. Der Mangel ist Nachfrage minus Angebot.",
            felder: [
              { label: "Nachfrage bei 2 €", einheit: "Stück", loesung: 60, tol: 0 },
              { label: "Angebot bei 2 €", einheit: "Stück", loesung: 20, tol: 0 },
              { label: "Mangel", einheit: "Stück", loesung: 40, tol: 0 }
            ],
            erklaerung: "Bei 2 € wollen 60 Stück gekauft werden, aber nur 20 werden angeboten. Es fehlen 40 Stück: ein Mangel." },
          { typ: "abwaegen", frage: "Wer gewinnt und wer verliert durch den Höchstpreis?",
            seiten: [
              { id: "a", titel: "Es ist gut für Käufer", text: "Wer ein Eis bekommt, zahlt weniger als vorher (2 € statt 3 €). Für viele ist das spürbar." },
              { id: "b", titel: "Es ist schlecht für viele", text: "Es gibt nur noch 20 Eis statt 40. Wer keins bekommt, hat nichts davon, und die Händler verkaufen weniger. Wer bekommt die 20 Eis?" }
            ],
            rueckmeldung: "Beide Seiten haben recht. Das Beispiel zeigt, wie die VWL arbeitet: Man rechnet mit einem Modell, sieht, wer gewinnt und verliert, und diskutiert danach. Ob ein Höchstpreis richtig ist, hängt davon ab, wie man Fairness und Menge gewichtet. Das ist eine Frage der Wertung, nicht allein der Rechnung." }
        ]
      },
      {
        id: "V3", titel: "Warum tauschen, wenn man alles besser kann?", dauer: "ca. 15 Min.", quelle: "konstruierte Zahlen, nach Mankiw/Taylor (komparativer Vorteil)",
        lernziel: "Komparativer Vorteil: Tausch kann beide besser stellen.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Anna und Ben backen Brot und machen Käse. Anna schafft pro Stunde 6 Brote oder 3 Käse. Ben schafft pro Stunde 2 Brote oder 2 Käse. Anna ist also in beidem besser. Beide arbeiten je 2 Stunden.",
            "Ohne Tausch macht jede Person eine Stunde Brot und eine Stunde Käse."] },
          { typ: "rechnen", frage: "Wie viel haben beide zusammen, wenn jeder eine Stunde Brot und eine Stunde Käse macht?",
            hinweis: "Anna: 6 Brote und 3 Käse. Ben: 2 Brote und 2 Käse.",
            felder: [
              { label: "Brote zusammen", loesung: 8, tol: 0 },
              { label: "Käse zusammen", loesung: 5, tol: 0 }
            ],
            erklaerung: "Brote: 6 + 2 = 8. Käse: 3 + 2 = 5." },
          { typ: "text", titel: "Spezialisieren", absaetze: [
            "Jetzt macht Ben nur Käse, zwei Stunden lang. Das sind 4 Käse. Anna soll so viel Käse machen, dass es zusammen wieder 5 sind, also 1 Käse. Das braucht ein Drittel einer Stunde. Den Rest ihrer Zeit, also 5/3 Stunden, backt sie Brot."] },
          { typ: "rechnen", frage: "Wie viel haben die beiden jetzt zusammen?",
            hinweis: "Annas Brote: 5/3 Stunden mal 6 Brote pro Stunde. Käse: Ben 4, Anna 1.",
            felder: [
              { label: "Brote zusammen", loesung: 10, tol: 0 },
              { label: "Käse zusammen", loesung: 5, tol: 0 }
            ],
            erklaerung: "Anna backt 5/3 Stunden mal 6 = 10 Brote. Käse: 4 von Ben und 1 von Anna = 5. Mit demselben Käse haben beide zusammen 2 Brote mehr als vorher." },
          { typ: "wahl", frage: "Warum macht Ben den Käse, obwohl Anna ihn schneller macht?",
            optionen: [
              { t: "Ben gibt für einen Käse weniger auf (1 Brot) als Anna (2 Brote).", ok: true },
              { t: "Ben ist besser im Käsemachen als Anna.", ok: false, warum: "Anna ist in beidem schneller. Es kommt darauf an, was jede aufgibt." },
              { t: "Anna mag keinen Käse.", ok: false, warum: "Mit Vorlieben hat die Rechnung nichts zu tun." }
            ],
            erklaerung: "Das nennt man komparativen Vorteil: Wer die geringeren Opportunitätskosten hat, sollte das Gut machen. Anna gibt für einen Käse 2 Brote auf, Ben nur 1 Brot. Deshalb gewinnen beide durch Arbeitsteilung und Tausch, auch wenn eine Person in allem besser ist." }
        ]
      },
      {
        id: "V4", titel: "Inflation und Lohn", dauer: "ca. 10 Min.", quelle: "konstruierte Zahlen, nach Blanchard/Illing, Makroökonomie (Inflation)",
        lernziel: "Inflationsrate berechnen und Löhne real betrachten.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Ein Warenkorb mit den typischen Einkäufen einer Familie kostet heute 100 €. Im nächsten Jahr kostet er 104 €. Dein Lohn steigt um 3 %.",
            "Inflation bedeutet: Die Preise steigen im Durchschnitt. Die Inflationsrate ist die Preissteigerung in Prozent."] },
          { typ: "rechnen", frage: "Rechne die Inflationsrate und die reale Veränderung deines Lohns.",
            vorgabe: "Preise 100 € zu 104 €. Lohn plus 3 %.",
            hinweis: "Inflationsrate: Preisanstieg geteilt durch alten Preis. Real: 1,03 geteilt durch 1,04, minus 1, mal 100.",
            felder: [
              { label: "Inflationsrate", einheit: "%", loesung: 4, tol: 0 },
              { label: "Veränderung der Kaufkraft deines Lohns (negativ, wenn weniger)", einheit: "%", loesung: -0.96, tol: 0.1 }
            ],
            erklaerung: "(104 − 100) : 100 = 4 %. Lohn 1,03 gegen Preise 1,04: 1,03 : 1,04 ≈ 0,990, also etwa 1 % weniger (−0,96 %)." },
          { typ: "wahl", frage: "Kannst du dir real mehr oder weniger leisten?",
            optionen: [
              { t: "Etwas weniger, obwohl dein Lohn gestiegen ist.", ok: true },
              { t: "Mehr, weil der Lohn gestiegen ist.", ok: false, warum: "Die Preise sind noch stärker gestiegen als dein Lohn." },
              { t: "Genau gleich viel.", ok: false, warum: "Dazu müsste der Lohn auch um 4 % steigen." }
            ],
            erklaerung: "Der Lohn steigt um 3 %, die Preise um 4 %. Real, also in Waren gerechnet, bleibt weniger übrig. Deshalb schauen Ökonomen auf reale und nicht nur auf nominale Größen." }
        ]
      },
      {
        id: "V5", titel: "Wachstum verdoppelt", dauer: "ca. 15 Min.", quelle: "konstruierte Zahlen, nach Blanchard/Illing, Makroökonomie (Wachstum)",
        lernziel: "Wachstumsraten und ihre Wirkung über Jahrzehnte. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Wachstum rechnet man mit Potenzen: Nach n Jahren ist ein Wert mit der Wachstumsrate w auf (1 + w) hoch n gewachsen. Wann er sich verdoppelt hat, löst man mit Probieren oder mit dem Logarithmus. Die Station ist bewusst rechenlastig.",
            "Zwei Länder haben ein Einkommen von 40.000 € pro Kopf. Das erste wächst um 2 % pro Jahr, das zweite um 4 %."] },
          { typ: "rechnen", frage: "Nach wie vielen Jahren hat sich das Einkommen jeweils verdoppelt?",
            vorgabe: "Gesucht ist n, bei dem 1,02 hoch n gleich 2 ist, und n, bei dem 1,04 hoch n gleich 2 ist.",
            hinweis: "Du kannst probieren oder die Faustformel nehmen: 70 geteilt durch die Prozentzahl. Gib die genauere Zahl an (Taschenrechner: ln 2 geteilt durch ln 1,02).",
            felder: [
              { label: "Verdopplung bei 2 % pro Jahr", einheit: "Jahre", loesung: 35, tol: 1 },
              { label: "Verdopplung bei 4 % pro Jahr", einheit: "Jahre", loesung: 17.7, tol: 0.4 }
            ],
            erklaerung: "Bei 2 % dauert es etwa 35 Jahre, bei 4 % etwa 17,7 Jahre. Doppelt so hohes Wachstum halbiert die Zeit. Über ein ganzes Berufsleben ergibt das gewaltige Unterschiede." },
          { typ: "abwaegen", frage: "Das Bruttoinlandsprodukt (BIP) misst, was in einem Land in einem Jahr produziert und bezahlt wird. Reicht das als Maß für den Wohlstand?",
            seiten: [
              { id: "a", titel: "Ja, als grobe Größe", text: "Das BIP ist gut messbar und eng mit Einkommen und Beschäftigung verbunden. Länder mit höherem BIP pro Kopf haben meist höhere Lebenserwartung und Bildung." },
              { id: "b", titel: "Nein, es lässt viel aus", text: "Unbezahlte Hausarbeit, Umweltschäden und die Verteilung zwischen Arm und Reich stehen nicht im BIP. Zwei Länder mit gleichem BIP können sehr unterschiedlich leben." }
            ],
            rueckmeldung: "Fachleute nutzen das BIP täglich und kennen zugleich seine Grenzen. VWL heißt, ein Maß zu benutzen und zu fragen, was es nicht zeigt." }
        ]
      }
    ],
    bonus: [{ id: "V6", titel: "Eine Nachfragefunktion ableiten (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Bachelor Wirtschaftswissenschaften (Studienordnung vom 16.8.2024). Andere Hochschulen weichen ab.",
      punkte: [
        "Das erste Jahr ist bei VWL und BWL weitgehend gemeinsam: Einführung in die VWL, Einführung in die Mikroökonomie, Einführung in die Makroökonomie, dazu Analysis, Lineare Algebra und Statistik.",
        "Die Spezialisierung auf VWL kommt später.",
        "VWL ist ein kleines Fach: Von 84.000 Abschlüssen in den Wirtschaftswissenschaften im Jahr 2024 waren 48.000 in Betriebswirtschaft, 15.000 in allgemeinen Wirtschaftswissenschaften und gut 3.000 in Volkswirtschaftslehre. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.4)",
        "Der Studienbereich Wirtschaftswissenschaften hatte 2024/25 rund 426.000 Studierende."
      ],
      wochenlast: "TU Dresden: 30 Leistungspunkte je Semester, ein Punkt steht für 30 Arbeitsstunden, das sind 900 Stunden je Semester. Auf etwa 26 Wochen gerechnet rund 35 Stunden pro Woche inklusive Selbststudium. (Eigene Rechnung aus der Studienordnung; andere Hochschulen weichen ab.)"
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Mathematisch strenger, als es scheint.", "Die Mikroökonomik ist ausdrücklich mathematisch. Dazu kommen Statistik und Makro."],
        ["Der Arbeitsmarkt für „Volkswirte“ im engen Sinn ist sehr klein.", "2025 gab es rund 8.000 sozialversicherungspflichtig Beschäftigte (−1 %). 800 Arbeitslose suchten eine Stelle als Volkswirtin oder Volkswirt, die berufsspezifische Arbeitslosenquote lag bei 8,8 %. Gemeldet wurden nur 200 Stellen, der Bestand lag bei rund 60. Stellen gibt es eher in Ballungsräumen. (Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt Akademiker 2026, Kapitel 2.4)"],
        ["Gehalt: Wirtschaftsberufe insgesamt.", "Für Wirtschaftswissenschaften insgesamt: im Median 7.321 € im Westen und 6.146 € im Osten (brutto, Vollzeit, 2025). Das ist eine Berufsgruppe, kein einzelnes Studienfach."],
        ["Abbruch: etwa 27 % im Uni-Bachelor.", "Im Uni-Bachelor Wirtschaftswissenschaften haben schätzungsweise 27 % der Studienanfänger 2016/17 ohne Abschluss aufgehört. BWL und VWL sind darin zusammengefasst. Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022)"]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Einschlägige Arbeitgeber laut Bundesagentur: Banken, Forschungsinstitute und der öffentliche Dienst (Ministerien, Behörden).",
        "Beratung und Unternehmen: Wer VWL studiert, ist oft nicht als „Volkswirt“ angestellt.",
        "Moderne Ökonomik arbeitet viel mit Daten, wie ein bekanntes Buch von Banerjee und Duflo zeigt (Anregung)."
      ],
      zahlen: [
        ["≈ 8.000", "sozialversicherungspflichtig beschäftigte Volkswirtinnen und Volkswirte (2025)"],
        ["8,8 %", "berufsspezifische Arbeitslosenquote (2025)"],
        ["gut 3.000", "Abschlüsse in VWL im Jahr 2024 (von 84.000 in den Wirtschaftswissenschaften)"]
      ],
      zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt, Kapitel 2.4 (Wirtschaftswissenschaften, Abschnitt Volkswirtschaft). Die Zahlen gelten für Stellen mit engem volkswirtschaftlichen Zuschnitt, nicht für alle VWL-Absolventen."
    }
  };

  window.FAECHER = window.FAECHER.concat([WI, ET, GERMANISTIK, VWL]);

  /* Reihenfolge der Hörsäle nach Zahl der Studierenden (Destatis); VWL zuletzt */
  var REIHE = ["bwl", "informatik", "medizin", "psychologie", "jura", "sozialearbeit", "maschinenbau", "philosophie", "wirtschaftsinformatik", "elektrotechnik", "germanistik", "vwl"];
  window.FAECHER.sort(function (a, b) { return REIHE.indexOf(a.id) - REIHE.indexOf(b.id); });
})();
