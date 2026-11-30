/* Inhalte Schnupperstudium, Teil 13: Wirtschaftsingenieurwesen (21. Fach), nur App_Match.
   Quellen: [Q] belegt in books/wirtschaftsingenieur, [E] eigene Formulierung (stoff.md Abschnitt 27).
   Zahlen der Beispiele sind konstruiert und nachgerechnet. KI-Prüfung 2026-11-11, Fachleute-Check offen. */
(function () {
  "use strict";

  var WT = {
    id: "wirtschaftsingenieur", name: "Wirtschaftsingenieurwesen", kurzname: "Wirtschaftsing.", farbe: "#4a6a8a", symbol: "", aktiv: true,
    symbolSvg: '<circle cx="8" cy="8" r="3"/><path d="M8 3v-1M8 14v-1M3 8H2M14 8h-1"/><path d="M4 21v-5M10 21v-9M16 21v-7M22 21v-11" transform="translate(-1 0)"/><path d="M3 21h19"/>',
    dozent: "Herr Dr. Rahn",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Beispiele (Gehäuse, Projekt, Balken, Welle) sind konstruiert und vereinfacht.",
    kurz: "Technik und Wirtschaft in einer Rechnung verbinden.",
    arbeitsweise: {
      titel: "Wie Wirtschaftsingenieurwesen arbeitet",
      absaetze: [
        "Das Fach hat keine eigene Kernmethode, sondern rechnet an der Schnittstelle: Eine technische Größe wie Menge, Zeit oder Kraft wird in Euro oder Tage übersetzt und umgekehrt. Das Modulhandbuch der TU Dresden nennt auf der einen Seite Betriebswirtschaft, Rechnungswesen und Produktion, auf der anderen Statik und Festigkeitslehre.",
        "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
      ],
      punkte: [
        "Nach Kosten entscheiden: selbst herstellen oder zukaufen.",
        "Ein Projekt als Netz planen: kritischer Pfad und Puffer.",
        "Mechanik rechnen: Streckenlast und Lagerkräfte.",
        "Bestände steuern: die optimale Losgröße.",
        "Fertigungskosten schätzen: Hauptzeit und Werkzeugkosten beim Drehen."
      ],
      fussnote: "Quellen: Studienablaufplan und Modulhandbuch Diplom Wirtschaftsingenieurwesen, TU Dresden; Heizer/Render/Munson, Operations Management; Jakoby, Projektmanagement für Ingenieure; Gross u. a., Technische Mechanik 1; Fritz/Schulze, Fertigungstechnik. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Wt1", titel: "Selbst machen oder zukaufen?", dauer: "ca. 15 Min.", quelle: "nach Heizer/Render/Munson, Operations Management, Kap. 5 (Make-or-Buy); Zahlen konstruiert",
        lernziel: "Eigenfertigung und Zukauf mit Fixkosten vergleichen und den Break-even finden.",
        schritte: [
          { typ: "text", titel: "Ein Gehäuse", absaetze: [
            "Eine Firma braucht ein Gehäuse. Selbst herstellen kostet 12.000 Euro Fixkosten im Jahr (Werkzeug, Maschine) und 4,50 Euro je Stück. Zukaufen kostet 6,50 Euro je Stück, ohne Fixkosten. Ob ein Teil selbst gefertigt oder zugekauft wird, gilt als kritische Entscheidung wegen Qualität, Kosten und Lieferterminen."] },
          { typ: "rechnen", frage: "Ab wie vielen Stück lohnt sich die Eigenfertigung? Wie hoch sind die Jahreskosten bei 8.000 Stück für Eigenfertigung und für Zukauf?",
            hinweis: "Jedes selbst gefertigte Stück spart 2,00 Euro. Dieser Vorteil muss erst die Fixkosten hereinholen. Kosten: Fixkosten plus Stückzahl mal Stückkosten.",
            felder: [
              { label: "Break-even", einheit: "Stück", loesung: 6000, tol: 0 },
              { label: "Eigenfertigung bei 8000", einheit: "€", loesung: 48000, tol: 0 },
              { label: "Zukauf bei 8000", einheit: "€", loesung: 52000, tol: 0 }
            ],
            erklaerung: "6,50 − 4,50 = 2,00 € Vorteil je Stück; 12.000 : 2,00 = 6.000 Stück. Bei 8.000 Stück: 12.000 + 8.000 · 4,50 = 48.000 €, Zukauf 8.000 · 6,50 = 52.000 €." },
          { typ: "rechnen", frage: "Bei nur 4.500 Stück: Wie viel Euro billiger ist der günstigere Weg?",
            hinweis: "Eigenfertigung: 12.000 + 4.500 · 4,50. Zukauf: 4.500 · 6,50. Bilde die Differenz.",
            felder: [{ label: "Unterschied", einheit: "€", loesung: 3000, tol: 0 }],
            erklaerung: "Eigenfertigung 32.250 €, Zukauf 29.250 €. Unter 6.000 Stück ist der Zukauf billiger, hier um 3.000 €." },
          { typ: "wahl", frage: "Was gehört neben dem Preis in die Entscheidung?",
            optionen: [
              { t: "Qualität, Lieferzuverlässigkeit und die Abhängigkeit vom Lieferanten.", ok: true },
              { t: "Nur die Farbe des Gehäuses.", ok: false, warum: "Die Farbe ist für die Make-or-Buy-Entscheidung nebensächlich." },
              { t: "Die Länge des Firmennamens des Lieferanten.", ok: false, warum: "Das hat mit Kosten und Risiko nichts zu tun." },
              { t: "Nichts, nur der Preis zählt.", ok: false, warum: "Qualität und Termintreue können einen teureren Weg rechtfertigen." }
            ],
            erklaerung: "Die Rechnung liefert nur die Kostenseite. Qualität, Termine und Abhängigkeit werden zusätzlich abgewogen." }
        ]
      },
      {
        id: "Wt2", titel: "Das Projekt als Netz", dauer: "ca. 25 Min.", quelle: "nach Jakoby, Projektmanagement für Ingenieure, Kap. 7.2 (kritischer Pfad, Gesamtpuffer, Dreipunktschätzung); Zahlen konstruiert",
        lernziel: "Projektdauer, Puffer und einen Erwartungswert berechnen.",
        schritte: [
          { typ: "text", titel: "Sechs Arbeitspakete", absaetze: [
            "Ein Projekt besteht aus Vorgängen mit Abhängigkeiten. A dauert 3 Tage und hat keinen Vorgänger. B (4 Tage) und C (6 Tage) folgen auf A. D (2 Tage) folgt auf B. E (5 Tage) folgt auf C. F (3 Tage) folgt auf D und auf E. Die Projektdauer bestimmt der längste Weg, der kritische Pfad. Der Gesamtpuffer eines Vorgangs sagt, wie viel er sich verzögern darf, ohne das Projekt zu verlängern."] },
          { typ: "rechnen", frage: "Wie lang ist der Weg A-B-D-F? Wie lang A-C-E-F? Wie viele Tage dauert das Projekt? Wie groß ist der Gesamtpuffer von B?",
            hinweis: "Addiere die Dauern entlang jedes Weges. Der Puffer von B: Projektdauer minus Länge des Weges über B.",
            felder: [
              { label: "Weg A-B-D-F", einheit: "Tage", loesung: 12, tol: 0 },
              { label: "Weg A-C-E-F", einheit: "Tage", loesung: 17, tol: 0 },
              { label: "Projektdauer", einheit: "Tage", loesung: 17, tol: 0 },
              { label: "Puffer B", einheit: "Tage", loesung: 5, tol: 0 }
            ],
            erklaerung: "3 + 4 + 2 + 3 = 12 Tage; 3 + 6 + 5 + 3 = 17 Tage. Das Projekt dauert 17 Tage, kritisch sind A, C, E und F. B hat 17 − 12 = 5 Tage Puffer." },
          { typ: "rechnen", frage: "Für C schätzt das Team optimistisch 2, wahrscheinlich 5 und pessimistisch 14 Tage. Erwartungswert Te = (optimistisch + 4 mal wahrscheinlich + pessimistisch) : 6, Standardabweichung = (pessimistisch − optimistisch) : 6?",
            hinweis: "Te: (2 + 4 · 5 + 14) : 6. Standardabweichung: (14 − 2) : 6.",
            felder: [
              { label: "Erwartungswert", einheit: "Tage", loesung: 6, tol: 0.05 },
              { label: "Standardabweichung", einheit: "Tage", loesung: 2, tol: 0.05 }
            ],
            erklaerung: "Te = 36 : 6 = 6,0 Tage; die Streuung (14 − 2) : 6 = 2,0 Tage. Die Schätzung liegt über den 5 Tagen, weil der pessimistische Fall schwer wiegt." },
          { typ: "rechnen", frage: "Der Chef verlangt zwei Tage weniger bei E, also 3 Tage. Wie lang dauert das Projekt jetzt?",
            hinweis: "Prüfe, ob der Weg A-C-E-F immer noch der längste ist.",
            felder: [{ label: "Neue Projektdauer", einheit: "Tage", loesung: 15, tol: 0 }],
            erklaerung: "A-C-E-F ist jetzt 3 + 6 + 3 + 3 = 15 Tage, A-B-D-F bleibt 12. Das Projekt dauert 15 Tage, also nur 2 Tage weniger." },
          { typ: "wahl", frage: "Wo lohnt es sich, schneller zu werden?",
            optionen: [
              { t: "Nur bei Vorgängen auf dem kritischen Pfad.", ok: true },
              { t: "Bei B, weil B einen Puffer hat.", ok: false, warum: "Ein Vorgang mit Puffer verkürzt die Projektdauer nicht." },
              { t: "Bei D, weil D der kürzeste Vorgang ist.", ok: false, warum: "D liegt nicht auf dem kritischen Pfad." },
              { t: "Dort, wo es am billigsten ist, egal an welcher Stelle.", ok: false, warum: "Kosten allein entscheiden nicht; ohne Wirkung auf den kritischen Pfad bleibt die Projektdauer gleich." }
            ],
            erklaerung: "Eine Verkürzung wirkt nur auf dem kritischen Pfad. Wird er kürzer, kann ein anderer Weg kritisch werden." }
        ]
      },
      {
        id: "Wt3", titel: "Die Streckenlast", dauer: "ca. 20 Min.", quelle: "nach Gross u. a., Technische Mechanik 1, Kap. 5 (Gleichgewicht, Streckenlast mit Resultierender); Zahlen konstruiert",
        lernziel: "Eine Streckenlast durch eine Ersatzkraft ersetzen und die Lagerkräfte bestimmen.",
        schritte: [
          { typ: "text", titel: "Ein Balken mit Last", absaetze: [
            "Ein 6 m langer Balken liegt links auf Lager A und rechts auf Lager B. Auf den ersten 4 m (von A aus) liegt eine gleichmäßige Last von 5 kN je Meter. Eine solche Streckenlast lässt sich durch eine einzige Ersatzkraft R ersetzen. Sie ist so groß wie die Fläche der Last und greift in deren Mitte an. Im Gleichgewicht ist die Summe der Kräfte und die Summe der Momente null."] },
          { typ: "rechnen", frage: "Wie groß ist die Ersatzkraft R (kN)? In welchem Abstand von A greift sie an (m)?",
            hinweis: "R: Last je Meter mal belastete Länge. Angriff: Mitte der belasteten Strecke.",
            felder: [
              { label: "Ersatzkraft R", einheit: "kN", loesung: 20, tol: 0 },
              { label: "Abstand von A", einheit: "m", loesung: 2, tol: 0 }
            ],
            erklaerung: "R = 5 · 4 = 20 kN, sie greift in der Mitte der 4 m an, 2 m von A." },
          { typ: "rechnen", frage: "Wie groß ist die Lagerkraft B (kN, zwei Stellen)? Wie groß ist A (kN, zwei Stellen)?",
            hinweis: "Momente um A: B mal 6 m gleich R mal 2 m. Dann A = R − B.",
            felder: [
              { label: "Lager B", einheit: "kN", loesung: 6.67, tol: 0.01 },
              { label: "Lager A", einheit: "kN", loesung: 13.33, tol: 0.01 }
            ],
            erklaerung: "B · 6 = 20 · 2 = 40, also B = 6,67 kN. A = 20 − 6,67 = 13,33 kN. Probe: A + B = 20 kN = R." },
          { typ: "wahl", frage: "Welche Gleichung liefert B direkt?",
            optionen: [
              { t: "Die Momentensumme um Lager A.", ok: true },
              { t: "Die Kräftesumme in waagerechter Richtung.", ok: false, warum: "Da keine waagerechte Last wirkt, liefert sie nichts über B." },
              { t: "Die Momentensumme um den Lastangriffspunkt, ohne R zu kennen.", ok: false, warum: "Ohne R lässt sich das Moment der Last nicht ansetzen; um A fällt A_y als Unbekannte heraus." },
              { t: "Das Quadrat der Kräfte.", ok: false, warum: "Das ist keine Gleichgewichtsbedingung." }
            ],
            erklaerung: "Um A hat die unbekannte Kraft A keinen Hebelarm und fällt aus der Gleichung. Übrig bleibt nur B." }
        ]
      },
      {
        id: "Wt4", titel: "Wie groß soll das Los sein?", dauer: "ca. 30 Min.", quelle: "nach Heizer/Render/Munson, Operations Management, Kap. 12 (Losgröße Q* = Wurzel aus 2DS durch H); Zahlen konstruiert",
        lernziel: "Die optimale Losgröße berechnen und den Einfluss der Rüstkosten verstehen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Hier gibt es keine einzelne Formel, sondern mehrere Schritte mit Wurzel, Rundung und Vergleich. Jede Bestellung oder Umrüstung kostet Geld (Rüstkosten), jedes gelagerte Stück auch (Lagerkosten). Bestellt man selten und viel, sind die Lagerkosten hoch, bestellt man oft und wenig, die Rüstkosten. Die optimale Losgröße ist Q* = Wurzel aus (2 · Jahresbedarf · Rüstkosten : Lagerkosten je Stück und Jahr). Im Optimum sind Rüst- und Lagerkosten gleich groß.",
            "Ein Teil wird 10.000-mal im Jahr gebraucht. Jede Umrüstung kostet 50 Euro, ein Stück ein Jahr zu lagern kostet 2 Euro. Es wird im Mittel das halbe Los gelagert."] },
          { typ: "rechnen", frage: "Wie groß ist die optimale Menge je Los (auf ganze Stück gerundet)? Wie viele Lose sind das im Jahr (eine Stelle)?",
            hinweis: "Q* = Wurzel aus (2 · 10.000 · 50 : 2). Lose: 10.000 durch Q*.",
            felder: [
              { label: "Optimale Losgröße", einheit: "Stück", loesung: 707, tol: 0 },
              { label: "Lose im Jahr", loesung: 14.1, tol: 0.05 }
            ],
            erklaerung: "Q* = Wurzel(500.000) ≈ 707,1, also 707 Stück. 10.000 : 707,1 ≈ 14,1 Lose." },
          { typ: "rechnen", frage: "Wie hoch sind die jährlichen Rüstkosten und die Lagerkosten bei dieser Menge, und zusammen (ganze Euro)?",
            hinweis: "Rüstkosten: Lose mal 50. Lagerkosten: halbe Losgröße mal 2.",
            felder: [
              { label: "Rüstkosten", einheit: "€", loesung: 707, tol: 1 },
              { label: "Lagerkosten", einheit: "€", loesung: 707, tol: 1 },
              { label: "Zusammen", einheit: "€", loesung: 1414, tol: 1 }
            ],
            erklaerung: "14,14 · 50 = 707 €, 707,1 : 2 · 2 = 707 €. Beide gleich groß, zusammen 1.414 €." },
          { typ: "rechnen", frage: "Das Lager hat Platz für 1.000 Stück, der Meister bestellt immer so viel. Wie viel Euro im Jahr ist das teurer als das Optimum (ganze Euro)?",
            hinweis: "Bei 1.000 Stück: Rüstkosten 10 Lose mal 50, Lagerkosten 500 mal 2. Dann minus 1.414.",
            felder: [{ label: "Mehrkosten", einheit: "€", loesung: 86, tol: 1 }],
            erklaerung: "Rüstkosten 500 €, Lagerkosten 1.000 €, zusammen 1.500 €. Das sind etwa 86 € mehr als 1.414 €." },
          { typ: "rechnen", frage: "Ein Team senkt die Rüstkosten auf ein Viertel (12,50 €). Wie groß ist die neue optimale Menge (ganze Stück)?",
            hinweis: "Q* = Wurzel aus (2 · 10.000 · 12,5 : 2).",
            felder: [{ label: "Neue Losgröße", einheit: "Stück", loesung: 354, tol: 0 }],
            erklaerung: "Wurzel(125.000) ≈ 353,6, also 354 Stück. Das ist genau die Hälfte von 707, weil ein Viertel unter der Wurzel zur Hälfte wird." },
          { typ: "wahl", frage: "Warum wird das Los dann kleiner?",
            optionen: [
              { t: "Weil jede Umrüstung billiger ist, lohnt es sich, öfter und dafür kleinere Lose zu fahren.", ok: true },
              { t: "Weil weniger Kunden bestellen.", ok: false, warum: "Der Jahresbedarf blieb bei 10.000 Stück." },
              { t: "Weil das Lager kleiner geworden ist.", ok: false, warum: "Das Lager hat sich nicht geändert; es geht um die Kosten." },
              { t: "Weil das Teil leichter wird.", ok: false, warum: "Das Gewicht kommt in der Rechnung nicht vor." }
            ],
            erklaerung: "Billiges Umrüsten verschiebt das Optimum zu kleineren, häufigeren Losen. Das ist der Grundgedanke hinter schnellem Umrüsten in der Fertigung." }
        ]
      },
      {
        id: "Wt5", titel: "Was kostet das gedrehte Teil?", dauer: "ca. 25 Min.", quelle: "nach Fritz/Schulze, Fertigungstechnik, Kap. 4 (Hauptzeit beim Drehen, Fertigungskosten, Becherkurve); Zahlen konstruiert",
        lernziel: "Hauptzeit und Kosten je Stück beim Drehen berechnen und den Einfluss der Schnittgeschwindigkeit deuten.",
        schritte: [
          { typ: "text", titel: "Eine Welle", absaetze: [
            "Eine Welle wird gedreht: Durchmesser 40 mm, Vorschubweg 120 mm, Vorschub 0,2 mm je Umdrehung, Schnittgeschwindigkeit 150 m/min (150.000 mm/min). Die Hauptzeit beim Drehen ist th = π · Durchmesser · Vorschubweg : (Vorschub · Schnittgeschwindigkeit). Die Maschine kostet samt Bediener 60 Euro je Stunde. Das Werkzeug hält 40 Minuten (Standzeit), ein Wechsel dauert 2 Minuten, die Schneide kostet 8 Euro je Standzeit."] },
          { typ: "rechnen", frage: "Wie lang ist die Hauptzeit (min, drei Stellen)? Wie viele Sekunden sind das (eine Stelle)?",
            hinweis: "π · 40 · 120 = 15.079,6. Nenner: 0,2 · 150.000.",
            felder: [
              { label: "Hauptzeit", einheit: "min", loesung: 0.503, tol: 0.001 },
              { label: "Hauptzeit", einheit: "s", loesung: 30.2, tol: 0.1 }
            ],
            erklaerung: "15.079,6 : 30.000 ≈ 0,503 min. Mal 60 sind 30,2 Sekunden." },
          { typ: "rechnen", frage: "Wie hoch sind die Maschinenkosten je Stück (€, zwei Stellen)? Die Werkzeugkosten je Stück (€, zwei Stellen)? Zusammen?",
            hinweis: "Maschine: 60 € je Stunde sind 1 € je Minute. Werkzeug: Hauptzeit durch Standzeit mal (1 € · Wechselzeit + Schneidenkosten).",
            felder: [
              { label: "Maschinenkosten", einheit: "€", loesung: 0.50, tol: 0.01 },
              { label: "Werkzeugkosten", einheit: "€", loesung: 0.13, tol: 0.01 },
              { label: "Zusammen", einheit: "€", loesung: 0.63, tol: 0.01 }
            ],
            erklaerung: "0,503 · 1 € ≈ 0,50 €. Werkzeug: 0,503 : 40 · (1 · 2 + 8) = 0,0126 · 10 ≈ 0,13 €. Zusammen etwa 0,63 € je Stück." },
          { typ: "einteilen", frage: "Die Schnittgeschwindigkeit wird erhöht. Was steigt, was sinkt?",
            kategorien: ["Steigt", "Sinkt"],
            items: [
              { t: "Die Hauptzeit", k: 1 },
              { t: "Die Standzeit des Werkzeugs", k: 1 },
              { t: "Die Maschinenkosten je Stück", k: 1 },
              { t: "Die Werkzeugkosten je Stück", k: 0 }
            ],
            hinweis: "Schneller drehen verkürzt die Zeit am Stück, aber die Schneide verschleißt früher.",
            erklaerung: "Die Hauptzeit und damit die Maschinenkosten sinken. Die Schneide hält kürzer, deshalb steigen die Werkzeugkosten. Die Summe hat ein Minimum: die Becherkurve." }
        ]
      }
    ],
    bonus: [{ id: "Wt6", titel: "Stromkreis: Reihen- und Parallelschaltung (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Diplomstudiengang Wirtschaftsingenieurwesen. Es ist ein Diplom, kein Bachelor; die Regelstudienzeit von 10 Semestern folgt aus den zehn Semesterspalten der Ablaufpläne.",
      punkte: [
        "Aufbau: Grundstudium (4 Semester), Hauptstudium (6 Semester) mit insgesamt 300 Leistungspunkten. Das Hauptstudium hat 30 Punkte je Semester, dazu ein Berufspraktikum von 5 Punkten und die Abschlussarbeit mit 20 Punkten.",
        "Im 1. Semester stehen sechs Module zu je 5 Punkten: Einführung in die BWL und Organisation, Einführung in die Volkswirtschaftslehre, Grundlagen des Rechnungswesens, Grundlagen der Elektrotechnik, Statik und Festigkeitslehre und Analysis im wirtschaftswissenschaftlichen Kontext. Das sind etwa 25 Semesterwochenstunden und sechs Klausuren.",
        "Die Klausur Grundlagen der Elektrotechnik dauert 150 Minuten, die längste aller sechs.",
        "Im 2. Semester kommt Mathematik im ingenieurwissenschaftlichen Kontext dazu (10 Punkte, 300 Stunden, nur im Sommersemester) mit komplexen Zahlen, Matrizen, Differentialgleichungen sowie Fourier- und Laplace-Transformation.",
        "Im Hauptstudium wählt man aus den Gebieten Wirtschaftswissenschaften und Wirtschaftsinformatik, Ingenieurwissenschaften sowie Methoden und Verfahren.",
        "Das Fach hat rund 86.171 Studierende (zwei Schlüssel zusammen), etwa 24 % Frauen und 21 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Rechnung: 1 Leistungspunkt steht für 30 Stunden, also 900 Stunden je Semester, etwa 35 Stunden in der Woche. Bei rund 25 Wochenstunden Präsenz bleibt der größte Teil Selbststudium."
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Es ist beides, und beides ist viel.", "Im 1. Semester stehen Rechnungswesen, BWL, VWL, Elektrotechnik, Statik und Analysis zugleich im Plan: sechs Klausuren."],
        ["Ingenieurmathematik gehört zum Grundstudium.", "Mathematik im ingenieurwissenschaftlichen Kontext ist Pflicht im Grundstudium. Beispiel TU Dresden: 10 Punkte und 300 Stunden im 2. Semester."],
        ["Die technische Tiefe bleibt begrenzt.", "Mechanik gibt es als Pflicht nur in Statik und Festigkeitslehre. Das ist eine Folge des Aufbaus, kein Urteil über die Qualität."],
        ["Das Pflichtpraktikum ist kurz.", "135 Stunden im Block, 5 Punkte, bestanden oder nicht bestanden."],
        ["Es ist keine halbe BWL.", "Im Grundstudium machen Ingenieurwissenschaften 30 von 120 Punkten aus (ein Viertel), mit Ingenieurmathematik 40 von 120 (ein Drittel)."],
        ["Abbruch: 35 % im Uni-Bachelor Ingenieurwissenschaften.", "Früher Abbruch im Bachelor: 14,6 % in der Fächergruppe Ingenieurwissenschaften (Statistisches Bundesamt). Das DZHW schätzt für Universitäts-Bachelor der Ingenieurwissenschaften 35 % ohne Abschluss (Absolventenjahrgang 2020, nur Deutsche, Schätzung)."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Bundesagentur führt Wirtschaftsingenieur/in als Studienberuf im Feld Produktion, Fertigung.",
        "Aus den Modulen des Hauptstudiums lassen sich Einsatzfelder ableiten, etwa Produktion und Logistik, Beschaffung, Controlling, Projektmanagement oder Energiewirtschaft. Das sind Beispiele aus dem Studienplan, keine Berufsstatistik.",
        "Arbeitsmarkt (VDI-Ingenieurmonitor 2025/II, alle Ingenieurberufe): Im 2. Quartal 2025 gab es 106.310 offene Stellen in Ingenieur- und Informatikberufen, 22,1 % weniger als ein Jahr zuvor, und 194 offene Stellen je 100 Arbeitslose.",
        "Gehalt: Für Expertentätigkeiten mit Hochschulabschluss lag das mittlere Bruttomonatsentgelt 2025 bei 6.555 Euro (Gruppe der Expertentätigkeiten mit Hochschulabschluss)."
      ],
      zahlen: [
        ["86.171", "Studierende im Wirtschaftsingenieurwesen (Wintersemester 2025/26, beide Schlüssel)"],
        ["300", "Leistungspunkte im Diplomstudiengang, TU Dresden (10 Semester)"],
        ["194", "offene Stellen je 100 Arbeitslose, Ingenieur- und Informatikberufe (2. Quartal 2025)"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Studienablaufpläne und Modulhandbuch Wirtschaftsingenieurwesen, TU Dresden; VDI-Ingenieurmonitor 2025/II; Bundesagentur für Arbeit, Berufe im Überblick (2025) und Blickpunkt Arbeitsmarkt Akademiker (2025). Zahlen der Gruppe."
    }
  };

  window.FAECHER = window.FAECHER.concat([WT]);

  var REIHE = ["bwl", "informatik", "medizin", "psychologie", "jura", "sozialearbeit", "maschinenbau", "philosophie", "wirtschaftsinformatik", "elektrotechnik", "germanistik", "wirtschaftsingenieur", "bauingenieur", "biologie", "erziehung", "anglistik", "mathematik", "gesundheit", "physik", "architektur", "chemie", "politik", "geschichte", "grafikdesign", "sport", "vwl", "geografie"];
  window.FAECHER.sort(function (a, b) { return REIHE.indexOf(a.id) - REIHE.indexOf(b.id); });
})();
