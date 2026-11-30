/* Inhalte Schnupperstudium, Teil 10: Bauingenieurwesen (22. Fach) und Anglistik (23. Fach), nur App_Match.
   Quellen: [Q] belegt in books/bauingenieur und books/anglistik, [E] eigene Formulierung (stoff.md Abschnitte 28 und 29).
   Zahlen der Beispiele sind konstruiert und nachgerechnet. KI-Prüfung 2026-11-11, Fachleute-Check offen. */
(function () {
  "use strict";

  var BAU = {
    id: "bauingenieur", name: "Bauingenieurwesen", farbe: "#d98324", symbol: "", aktiv: true,
    symbolSvg: '<path d="M3 19L12 6l9 13z"/><path d="M3 19h18"/><path d="M12 6v13"/>',
    dozent: "Frau Dr. Stein",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Beispiele (Träger, Stab, Beton) sind konstruiert.",
    kurz: "Kräfte, Spannungen und Baustoffe rechnen, damit Bauwerke sicher stehen.",
    arbeitsweise: {
      titel: "Wie Bauingenieurwesen arbeitet",
      absaetze: [
        "Das Studium soll befähigen, Bauteile und Bauwerke zu planen, zu dimensionieren und auszulegen und ihren Bau, Betrieb und Rückbau zu begleiten (Studienordnung der TU Dresden, Diplomstudiengang, 2020). Sicher bauen heißt deshalb rechnen.",
        "Die Aufgaben dieser Seite üben vier Arbeitsweisen:"
      ],
      punkte: [
        "Gleichgewicht: Ein Balken bleibt liegen, wenn alle Kräfte und Momente sich aufheben. Daraus folgen die Auflagerkräfte und das größte Biegemoment.",
        "Fachwerk: Man schneidet Knoten für Knoten frei und rechnet aus, welche Stäbe gezogen und welche gedrückt werden.",
        "Spannung und Dehnung: Das Hooke’sche Gesetz verbindet Spannung und Dehnung über den Elastizitätsmodul des Baustoffs.",
        "Betonentwurf: Zement, Wasser, Gesteinskörnung und Luft müssen zusammen genau einen Kubikmeter füllen (Stoffraumrechnung)."
      ],
      fussnote: "Quellen: Studienordnung Bauingenieurwesen (Diplom), TU Dresden (2020); Gross u. a., Technische Mechanik 1: Statik; Wendehorst, Baustoffkunde. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Bu1", titel: "Der Träger auf zwei Lagern", dauer: "ca. 20 Min.", quelle: "nach Gross u. a., Technische Mechanik 1, Kap. 7.2 (Balken unter Einzellasten; dM/dx = Q); Zahlen konstruiert",
        lernziel: "Auflagerkräfte und das größte Biegemoment eines Balkens mit einer Einzellast berechnen.",
        schritte: [
          { typ: "text", titel: "Der Balken", absaetze: [
            "Ein Balken ist 8 m lang und liegt links auf Lager A, rechts auf Lager B. Eine einzelne Last von 24 kN steht 3 m von A entfernt. Die Lager tragen die Last gemeinsam: Je näher die Last an einem Lager steht, desto mehr trägt es.",
            "Du rechnest mit dem Momentengleichgewicht um das Lager A. Alles andere folgt daraus."] },
          { typ: "rechnen", frage: "Wie groß sind die Lagerkräfte B und A (in kN)? Wie groß ist das größte Biegemoment unter der Last (in kNm)? Wie groß wäre es, stünde die Last in Feldmitte?",
            hinweis: "Momente um A: B mal 8 m gleich 24 mal 3. Dann A gleich 24 minus B. Moment unter der Last: A mal 3 m. In Feldmitte: Last mal Länge geteilt durch 4.",
            felder: [
              { label: "Lagerkraft B", einheit: "kN", loesung: 9, tol: 0.1 },
              { label: "Lagerkraft A", einheit: "kN", loesung: 15, tol: 0.1 },
              { label: "Größtes Moment", einheit: "kNm", loesung: 45, tol: 0.5 },
              { label: "Moment bei Last in Feldmitte", einheit: "kNm", loesung: 48, tol: 0.5 }
            ],
            erklaerung: "B · 8 = 24 · 3 ergibt B = 9 kN. A = 24 − 9 = 15 kN; Probe: 15 + 9 = 24. Moment unter der Last: 15 · 3 = 45 kNm (von rechts: 9 · 5 = 45). In Feldmitte: 24 · 8 : 4 = 48 kNm." },
          { typ: "wahl", frage: "An welcher Stelle des Balkens ist das Biegemoment am größten?",
            optionen: [
              { t: "Dort, wo die Querkraft ihr Vorzeichen wechselt, hier unter der Einzellast.", ok: true },
              { t: "Am Lager A, weil dort die größte Kraft wirkt.", ok: false, warum: "An einem frei drehbaren Endlager ist das Biegemoment null." },
              { t: "An einer Stelle ohne Last, weil dort nichts stört.", ok: false, warum: "Das Moment wächst, solange die Querkraft positiv ist, und fällt danach." },
              { t: "Am Lager B, weil es die kleinere Kraft trägt.", ok: false, warum: "Auch am Lager B ist das Moment null." }
            ],
            erklaerung: "Die Querkraft ist die Steigung der Momentenlinie. Wo sie von plus nach minus wechselt, erreicht das Moment seinen Gipfel." }
        ]
      },
      {
        id: "Bu2", titel: "Das Dreiecksfachwerk", dauer: "ca. 20 Min.", quelle: "nach Gross u. a., Technische Mechanik 1, Kap. 6 (Knotenpunktverfahren); Zahlen konstruiert",
        lernziel: "Stabkräfte eines einfachen Fachwerks bestimmen und Zug von Druck unterscheiden.",
        schritte: [
          { typ: "text", titel: "Der Dachbinder", absaetze: [
            "Ein Dachbinder besteht aus zwei gleich langen schrägen Stäben und einem waagerechten Untergurt. Spannweite 8 m, Höhe 3 m. Auf dem Firstknoten liegt eine senkrechte Last von 30 kN.",
            "Beim Knotenpunktverfahren schneidet man jeden Knoten frei und stellt dort das Kräftegleichgewicht auf."] },
          { typ: "rechnen", frage: "Wie lang ist ein schräger Stab (in m)? Wie groß ist jede Auflagerkraft (in kN)? Wie groß ist die Kraft in einem schrägen Stab (in kN)? Wie groß ist die Kraft im Untergurt (in kN)? Und im Untergurt, wenn das Dach 6 m hoch wäre?",
            hinweis: "Länge: Wurzel aus 4 hoch 2 plus 3 hoch 2. Sinus des Winkels: 3 durch Länge. Schräger Stab: Auflagerkraft durch Sinus. Untergurt: Stabkraft mal Kosinus. Bei 6 m Höhe: Auflagerkraft mal 4 durch 6.",
            felder: [
              { label: "Länge eines schrägen Stabs", einheit: "m", loesung: 5, tol: 0.05 },
              { label: "Auflagerkraft", einheit: "kN", loesung: 15, tol: 0.1 },
              { label: "Kraft im schrägen Stab", einheit: "kN", loesung: 25, tol: 0.2 },
              { label: "Kraft im Untergurt", einheit: "kN", loesung: 20, tol: 0.2 },
              { label: "Untergurt bei 6 m Höhe", einheit: "kN", loesung: 10, tol: 0.2 }
            ],
            erklaerung: "Länge: Wurzel(16 + 9) = 5 m. Auflager: 30 : 2 = 15 kN. Sinus α = 3 : 5 = 0,6, also S = 15 : 0,6 = 25 kN. Untergurt: 25 · 0,8 = 20 kN. Probe am First: 2 · 25 · 0,6 = 30 kN. Bei 6 m Höhe: 15 · 4 : 6 = 10 kN. Ein höheres Dach hat im Untergurt kleinere Kräfte." },
          { typ: "wahl", frage: "Welcher Stab wird gezogen?",
            optionen: [
              { t: "Der Untergurt: Er hält die beiden Auflager davon ab, auseinanderzuweichen.", ok: true },
              { t: "Beide schrägen Stäbe: Sie hängen an der Last.", ok: false, warum: "Die schrägen Stäbe stützen die Last von unten ab und werden gedrückt." },
              { t: "Kein Stab: Bei Fachwerken entstehen nur Biegemomente.", ok: false, warum: "In einem Fachwerk mit Gelenken tragen die Stäbe nur Zug oder Druck." }
            ],
            erklaerung: "Die schrägen Stäbe schieben nach außen, der Untergurt zieht dagegen. Das nennt man Zug im Gurt und Druck in den Streben." }
        ]
      },
      {
        id: "Bu3", titel: "Der gedehnte Stab", dauer: "ca. 20 Min.", quelle: "nach Wendehorst, Baustoffkunde, Gl. 1.17 und Tabelle 1.8 (E-Moduln: Stahl 170.000 bis 210.000, Aluminium 60.000 bis 70.000 N/mm²); Zahlen konstruiert",
        lernziel: "Spannung, Dehnung und Verlängerung mit dem Hooke’schen Gesetz berechnen.",
        schritte: [
          { typ: "text", titel: "Hooke", absaetze: [
            "Im elastischen Bereich gilt: Spannung gleich E mal Dehnung. Der Elastizitätsmodul E sagt, wie steif ein Baustoff ist. Stahl liegt bei bis zu 210.000 N/mm², Aluminium bei etwa 70.000 N/mm².",
            "Ein Stahlstab mit 20 mm Durchmesser und 4 m Länge wird mit 60 kN gezogen."] },
          { typ: "rechnen", frage: "Wie groß ist die Querschnittsfläche (mm²)? Die Spannung (N/mm²)? Die Dehnung (in Promille, zwei Stellen)? Die Verlängerung (mm, zwei Stellen)? Und die Verlängerung bei einem gleichen Aluminiumstab mit E = 70.000 (mm, zwei Stellen)?",
            hinweis: "Fläche: Pi mal Durchmesser zum Quadrat durch 4. Spannung: Kraft in Newton durch Fläche. Dehnung: Spannung durch E. Verlängerung: Dehnung mal Länge in mm.",
            felder: [
              { label: "Fläche", einheit: "mm²", loesung: 314, tol: 1 },
              { label: "Spannung", einheit: "N/mm²", loesung: 191, tol: 1 },
              { label: "Dehnung", einheit: "‰", loesung: 0.91, tol: 0.01 },
              { label: "Verlängerung Stahl", einheit: "mm", loesung: 3.64, tol: 0.03 },
              { label: "Verlängerung Aluminium", einheit: "mm", loesung: 10.91, tol: 0.05 }
            ],
            erklaerung: "A = π · 20² : 4 ≈ 314 mm². σ = 60.000 : 314,16 ≈ 191 N/mm². ε = 191 : 210.000 ≈ 0,00091, also 0,91 ‰. Δl = 0,000909 · 4.000 ≈ 3,64 mm. Aluminium: 191 : 70.000 · 4.000 ≈ 10,91 mm, das Dreifache, weil E nur ein Drittel beträgt." },
          { typ: "einteilen", frage: "Der Stab bekommt bei gleicher Last den doppelten Durchmesser. Was wächst, was sinkt?",
            kategorien: ["Wächst", "Sinkt"],
            items: [
              { t: "Die Querschnittsfläche", k: 0 },
              { t: "Die Spannung", k: 1 },
              { t: "Die Verlängerung", k: 1 },
              { t: "Das Gewicht des Stabs", k: 0 }
            ],
            hinweis: "Die Fläche wächst mit dem Quadrat des Durchmessers.",
            erklaerung: "Der doppelte Durchmesser bringt die vierfache Fläche. Die Spannung und die Verlängerung sinken auf ein Viertel, das Gewicht des Stabs wächst auf das Vierfache." }
        ]
      },
      {
        id: "Bu4", titel: "Wie viel Zement, wie viel Kies?", dauer: "ca. 25 Min.", quelle: "nach Wendehorst, Baustoffkunde, Abschn. 5.4.2.3 (Stoffraumrechnung, Gl. 5.5 bis 5.7); Dichten und Zahlen sind Aufgabenangaben",
        lernziel: "Einen Betonentwurf mit der Stoffraumrechnung durchführen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Beton hat vier Bestandteile: Zement, Wasser, Gesteinskörnung (Sand und Kies) und kleine Luftporen. Zusammen müssen sie genau 1 m³ verdichteten Frischbeton füllen, also 1.000 dm³.",
            "Gegeben: Wasser 165 kg je m³, w/z-Wert 0,55 (Wasser geteilt durch Zement). Dichten: Zement 3,1 kg/dm³, Gesteinskörnung 2,65 kg/dm³, Wasser 1,0 kg/dm³. Luftporen im Mittel 15 dm³ je m³. Du rechnest in mehreren Schritten."] },
          { typ: "rechnen", frage: "Wie viel Zement steckt in 1 m³ (kg)? Welches Volumen hat er (dm³, eine Stelle)? Welches Volumen bleibt für die Gesteinskörnung (dm³, eine Stelle)? Welche Masse hat sie (kg, ganze Zahl)? Wie schwer ist 1 m³ Frischbeton (kg, ganze Zahl)?",
            hinweis: "Zement: Wasser geteilt durch 0,55. Volumen: Masse durch Dichte. Rest: 1.000 minus Zement, Wasser und Luft. Masse: Volumen mal 2,65.",
            felder: [
              { label: "Zementgehalt", einheit: "kg", loesung: 300, tol: 1 },
              { label: "Volumen Zement", einheit: "dm³", loesung: 96.8, tol: 0.1 },
              { label: "Volumen Gesteinskörnung", einheit: "dm³", loesung: 723.2, tol: 0.2 },
              { label: "Masse Gesteinskörnung", einheit: "kg", loesung: 1917, tol: 2 },
              { label: "Frischbetonrohdichte", einheit: "kg/m³", loesung: 2382, tol: 2 }
            ],
            erklaerung: "z = 165 : 0,55 = 300 kg. Vz = 300 : 3,1 ≈ 96,8 dm³. Vg = 1.000 − 96,8 − 165 − 15 ≈ 723,2 dm³. g = 723,2 · 2,65 ≈ 1.917 kg. Rohdichte: 300 + 165 + 1.917 ≈ 2.382 kg/m³." },
          { typ: "rechnen", frage: "Der w/z-Wert wird auf 0,50 gesenkt, das Wasser bleibt bei 165 kg: Wie viel Zement braucht man jetzt (kg)? Auf der Baustelle kippt ein Helfer ohne Wissen 10 kg Wasser je m³ dazu, der Zement bleibt bei 300 kg: Wie groß ist der neue w/z-Wert (drei Stellen)?",
            hinweis: "Zement: Wasser geteilt durch den w/z-Wert. Neuer Wert: 175 durch 300.",
            felder: [
              { label: "Zement bei w/z 0,50", einheit: "kg", loesung: 330, tol: 1 },
              { label: "w/z mit 10 kg Zusatzwasser", loesung: 0.583, tol: 0.002 }
            ],
            erklaerung: "165 : 0,50 = 330 kg. 175 : 300 ≈ 0,583. Der w/z-Wert ist also gestiegen." },
          { typ: "wahl", frage: "Warum ist das zusätzliche Wasser auf der Baustelle schlecht?",
            optionen: [
              { t: "Bei gleichem Zement wird der Beton poröser, weniger fest und weniger dauerhaft.", ok: true },
              { t: "Er wird dadurch fester, weil er besser abbindet.", ok: false, warum: "Ein höherer w/z-Wert senkt die Festigkeit." },
              { t: "Er wird nur teurer, an den Eigenschaften ändert sich nichts.", ok: false, warum: "Der w/z-Wert bestimmt Festigkeit und Dichtigkeit. Wasser ist nicht der Kostenpunkt." },
              { t: "Es ändert sich nichts, solange er flüssig bleibt.", ok: false, warum: "Gerade der Wassergehalt entscheidet, wie viele Poren im erhärteten Beton bleiben." }
            ],
            erklaerung: "Das Lehrbuch sagt: Der Beton darf mit keinem größeren Wasser-Zement-Wert hergestellt werden, als es die Eignungsprüfung festgelegt hat. Überschüssiges Wasser verdunstet und hinterlässt Poren." }
        ]
      },
      {
        id: "Bu5", titel: "Wo sitzt der Schwerpunkt?", dauer: "ca. 15 Min.", quelle: "nach Gross u. a., Technische Mechanik 1, Kap. 4 (Schwerpunkt zusammengesetzter Flächen); Zahlen konstruiert",
        lernziel: "Den Schwerpunkt eines T-Querschnitts aus zwei Rechtecken bestimmen.",
        schritte: [
          { typ: "text", titel: "Der T-Querschnitt", absaetze: [
            "Ein T-Träger hat oben einen Flansch, 300 mm breit und 60 mm hoch, und darunter einen Steg, 60 mm breit und 240 mm hoch. Die Gesamthöhe ist 300 mm.",
            "Den Schwerpunkt findet man, indem man jede Teilfläche mit dem Abstand ihres Schwerpunkts gewichtet."] },
          { typ: "rechnen", frage: "Wie groß ist die Fläche des Flansches (mm²)? Des Stegs (mm²)? Wie weit liegt der Gesamtschwerpunkt unter der Oberkante (mm, eine Stelle)? Und über der Unterkante (mm, eine Stelle)?",
            hinweis: "Flansch: Schwerpunkt 30 mm unter der Oberkante. Steg: 60 plus 120 mm unter der Oberkante. Abstand: Summe aus Fläche mal Abstand, geteilt durch die Gesamtfläche.",
            felder: [
              { label: "Fläche Flansch", einheit: "mm²", loesung: 18000, tol: 1 },
              { label: "Fläche Steg", einheit: "mm²", loesung: 14400, tol: 1 },
              { label: "Schwerpunkt unter der Oberkante", einheit: "mm", loesung: 96.7, tol: 0.1 },
              { label: "Schwerpunkt über der Unterkante", einheit: "mm", loesung: 203.3, tol: 0.1 }
            ],
            erklaerung: "A1 = 300 · 60 = 18.000 mm², A2 = 60 · 240 = 14.400 mm². z = (18.000 · 30 + 14.400 · 180) : 32.400 = 3.132.000 : 32.400 ≈ 96,7 mm. Von unten: 300 − 96,7 = 203,3 mm." },
          { typ: "wahl", frage: "Die Mitte der Gesamthöhe liegt bei 150 mm. Warum liegt der Schwerpunkt höher, bei 96,7 mm?",
            optionen: [
              { t: "Der breite Flansch oben hat viel Fläche und zieht den Schwerpunkt nach oben.", ok: true },
              { t: "Der Schwerpunkt liegt immer in der Mitte der Höhe.", ok: false, warum: "Das gilt nur bei Querschnitten, die oben und unten gleich verteilt sind." },
              { t: "Der Steg ist länger und schiebt ihn nach oben.", ok: false, warum: "Der Steg hat weniger Fläche als der Flansch und zieht nach unten, nicht nach oben." }
            ],
            erklaerung: "Der Schwerpunkt wandert dorthin, wo mehr Fläche konzentriert ist. Der Flansch hat 18.000 mm² nahe der Oberkante, der Steg 14.400 mm² weiter unten." }
        ]
      }
    ],
    bonus: [{ id: "Bu6", titel: "Biegespannung eines Balkens (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Diplomstudiengang Bauingenieurwesen (Studienordnung, Lesefassung vom 27. Juli 2020). Es ist ein Diplom, kein Bachelor.",
      punkte: [
        "Aufbau: zehn Semester, 300 Leistungspunkte. Das Lehrangebot liegt in neun Semestern, das zehnte ist die Diplomarbeit, das neunte ein Mobilitätsfenster. 24 Pflichtmodule plus eine Vertiefung (Konstruktiver Ingenieurbau, Baubetriebswesen, Stadtbauwesen und Verkehr, Wasserbau und Umwelt, Computational Engineering oder Gebäude-Energie-Management). Studienbeginn nur im Wintersemester.",
        "Im 1. Semester stehen laut Plan fünf Module mit 30 Punkten und 30 Wochenstunden: Technische Mechanik – Stereostatik (7 Punkte, Klausur 120 Minuten), Mathematik – Algebra und Einführung in die Analysis (7 Punkte, Klausur 120 Minuten), Grundlagen der Bauinformatik (5 Punkte), Umweltwissenschaften und Betriebswirtschaft für Bauingenieure (6 Punkte, Klausur 180 Minuten) und die erste Hälfte der Baukonstruktion (5 von 10 Punkten).",
        "Dazu kommen Übungsaufgaben als Voraussetzung zur Prüfung: 50 Stunden in Mechanik und in Bauinformatik, 100 Stunden in Baukonstruktion.",
        "Im 2. Semester folgen unter anderem Elastostatik, Differential- und Integralrechnung und die Baustoffe (nur im Sommersemester).",
        "Vorkenntnisse: Mathematik und Physik auf Grundkursniveau des Abiturs (Mechanik). Zugang: allgemeine oder fachgebundene Hochschulreife.",
        "Das Fach hat rund 57.681 Studierende, davon 30 % Frauen und 21 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Rechnung: 1 Leistungspunkt steht für 30 Stunden, also 900 Stunden je Semester. Bei 30 Wochenstunden Präsenz (je 45 Minuten) sind das rund 22,5 Stunden pro Woche in Veranstaltungen (Studienordnung Bauingenieurwesen, TU Dresden 2020; eigene Rechnung). Ein Berufspraktikum und eine Zulassungsbeschränkung haben wir in der Ordnung nicht gefunden."
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Das erste Semester ist dicht.", "30 Wochenstunden, vier Klausuren (120, 120, 120 und 180 Minuten) und mehrere Übungsaufgaben als Prüfungsvoraussetzung."],
        ["Mathematik und Mechanik tragen viel.", "Zusammen 14 von 30 Punkten im 1. Semester, danach Elastostatik, Kinetik und Differentialgleichungen."],
        ["Frauenanteil 30 %.", "Weniger Frauen als in vielen anderen Fächern der App."],
        ["Abbruch: 46 % im Uni-Bachelor.", "Von den Studienanfängern 2016/17 im Uni-Bachelor Bauingenieurwesen haben schätzungsweise 46 % ohne Abschluss aufgehört, an Hochschulen für angewandte Wissenschaften 30 % (Absolventenjahr 2020, nur Deutsche). Früher Abbruch (innerhalb von drei Semestern) in der Fächergruppe Ingenieurwissenschaften: 14,6 % (Statistisches Bundesamt). (DZHW Brief 05/2022)"]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Studienordnung nennt Planungsbüros, Bauunternehmen, öffentliche und private Bauherren, Projektentwickler und Baubehörden; Hoch-, Tief- und Ingenieurbau, Straßen- und Wasserbau, Umwelttechnik, Baustoffindustrie; außerdem Lehre, Forschung, Gutachten und Freiberuf.",
        "Die Bundesagentur führt Ingenieur/in – Bau als Studienberuf im Feld Bau, Architektur, Vermessung, dazu Beamtenlaufbahnen im gehobenen und höheren bautechnischen Dienst.",
        "Arbeitsmarkt (Gruppe, VDI-Ingenieurmonitor 2025/II): In den Ingenieurberufen Bau, Vermessung, Gebäudetechnik und Architektur gab es im 2. Quartal 2025 durchschnittlich 34.540 offene Stellen, das sind 314 offene Stellen je 100 Arbeitslose, der größte Engpass unter den Ingenieurfeldern.",
        "Gehalt (Gruppe Bau und Architektur): Das mittlere Bruttomonatsentgelt von Vollzeit-Beschäftigten auf Expertenniveau lag 2025 in der Gruppe Bau und Architektur bei 5.853 Euro im Westen und 5.172 Euro im Osten. Das ist kein Anfangsgehalt, sondern der Wert einer Berufsgruppe."
      ],
      zahlen: [
        ["57.681", "Studierende im Fach Bauingenieurwesen (Wintersemester 2025/26)"],
        ["34.540", "offene Stellen in den Ingenieurberufen Bau, Vermessung, Gebäudetechnik, Architektur (Gruppe, 2. Quartal 2025)"],
        ["46 %", "geschätzter Abbruch im Uni-Bachelor Bauingenieurwesen (DZHW, Absolventenjahr 2020)"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Bauingenieurwesen, TU Dresden (2020), § 2; VDI-Ingenieurmonitor 2025/II; Bundesagentur für Arbeit, Berufe im Überblick (2025) und Blickpunkt Arbeitsmarkt Akademiker; DZHW-Brief 5/2022. Stellen- und Gehaltszahlen gelten für Gruppen."
    }
  };

  var ANG = {
    id: "anglistik", name: "Anglistik", farbe: "#6b5b4b", symbol: "", aktiv: true,
    symbolSvg: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8"/><path d="M8 12h5"/>',
    dozent: "Herr Dr. Whitmore",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Beispielsätze sind konstruiert; das Sonett und der Romananfang sind gemeinfrei.",
    kurz: "Englische Texte und die englische Sprache genau lesen und beschreiben.",
    arbeitsweise: {
      titel: "Wie Anglistik arbeitet",
      absaetze: [
        "Das Fach untersucht Sprache, Literatur und Kultur Großbritanniens, Nordamerikas und anderer englischsprachiger Länder und verbindet das mit viel Sprachpraxis auf hohem Niveau (Studienordnung der TU Dresden, 2020). Voraussetzung ist das Sprachniveau C1.",
        "Die Aufgaben dieser Seite üben vier Arbeitsweisen:"
      ],
      punkte: [
        "Ein Gedicht beschreiben: Zeilen, Reim, Metrum und Wendepunkt.",
        "Die Erzählperspektive bestimmen: Wer weiß mehr, die Erzählerin oder die Figur?",
        "Laute von Buchstaben trennen: Im Englischen passt die Schreibung oft nicht zur Aussprache.",
        "Wörter zerlegen und Wortbildung benennen: Morpheme, Blending, Clipping, Backformation."
      ],
      fussnote: "Quellen: Studienordnung Erstes Hauptfach Anglistik und Amerikanistik (Kombi-Bachelor SLK), TU Dresden (2020); Martínez/Scheffel, Einführung in die Erzähltheorie; Yule, The Study of Language. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "An1", titel: "Vierzehn Zeilen", dauer: "ca. 15 Min.", quelle: "Shakespeare, Sonett XVIII (gemeinfrei, Project Gutenberg); Begriffe und Zählung eigen",
        lernziel: "Ein Sonett nach Zeilen, Silben und Reim beschreiben.",
        schritte: [
          { typ: "text", titel: "Sonett 18", zitat: "Shall I compare thee to a summer’s day?\nThou art more lovely and more temperate:\nRough winds do shake the darling buds of May,\nAnd summer’s lease hath all too short a date:", zitatQuelle: "William Shakespeare, Sonnet XVIII, Zeilen 1 bis 4 (gemeinfrei)", absaetze: [
            "Ein Sonett hat 14 Zeilen. Shakespeares Sonett folgt dem Reimschema abab cdcd efef gg: drei Vierzeiler und ein Zweizeiler. Jede Zeile ist ein jambischer Fünfheber, also fünfmal eine unbetonte und eine betonte Silbe.",
            "Die Zeilen 9 bis 12 beginnen so: „But thy eternal summer shall not fade, / Nor lose possession of that fair thou ow’st“. Das Gedicht endet mit den Wörtern „see“ und „thee“."] },
          { typ: "rechnen", frage: "Wie viele Silben hat die erste Zeile? Wie viele Silben hätten alle 14 Zeilen bei diesem regelmäßigen Metrum? Wie viele verschiedene Reimklänge hat das Gedicht? Auf welche Zeile reimt sich „dimm’d“ (Zeile 6)?",
            hinweis: "Shall I com-pare thee to a sum-mer’s day. Schema: a, b, c, d, e, f, g. Zeile 6 gehört zum Reim d.",
            felder: [
              { label: "Silben der ersten Zeile", loesung: 10, tol: 0 },
              { label: "Silben aller Zeilen", loesung: 140, tol: 0 },
              { label: "Reimklänge", loesung: 7, tol: 0 },
              { label: "Zeile, die auf „dimm’d“ reimt", loesung: 8, tol: 0 }
            ],
            erklaerung: "Shall(1) I(2) com(3)-pare(4) thee(5) to(6) a(7) sum(8)-mer’s(9) day(10) = 10 Silben. 14 · 10 = 140. Das Schema abab cdcd efef gg hat sieben Reimklänge. „dimm’d“ (Zeile 6) reimt mit „untrimm’d“ in Zeile 8." },
          { typ: "wahl", frage: "Wo wendet sich das Gedicht (die „Volta“)?",
            optionen: [
              { t: "In Zeile 9 („But thy eternal summer shall not fade“): Der Sommer vergeht, doch das Gedicht verspricht Dauer.", ok: true },
              { t: "In Zeile 1, mit der Frage am Anfang.", ok: false, warum: "Die erste Zeile stellt die Frage, wendet aber noch nichts." },
              { t: "In Zeile 7, mitten im zweiten Vierzeiler.", ok: false, warum: "Dort wird noch beschrieben, wie Schönheit vergeht." },
              { t: "Erst im Schlusspaar, bei „see“ und „thee“.", ok: false, warum: "Das Schlusspaar fasst zusammen. Die Wendung beginnt in Zeile 9." }
            ],
            erklaerung: "In Zeile 9 beginnt das dritte Quartett: Bis dahin vergeht alles, was schön ist. Ab hier steht dagegen, was bleibt. Dieser Umschwung heißt Volta." }
        ]
      },
      {
        id: "An2", titel: "Wer weiß was?", dauer: "ca. 15 Min.", quelle: "nach Martínez/Scheffel, Einführung in die Erzähltheorie, Kap. 2 (Fokalisierung nach Genette); Austen, Pride and Prejudice (gemeinfrei); Beispielsätze eigen",
        lernziel: "Nullfokalisierung, interne und externe Fokalisierung unterscheiden.",
        schritte: [
          { typ: "text", titel: "Drei Sichtweisen", zitat: "It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife.", zitatQuelle: "Jane Austen, Pride and Prejudice, erster Satz (gemeinfrei)", absaetze: [
            "Die Erzähltheorie unterscheidet nach Genette drei Fokalisierungen: Bei der Nullfokalisierung („Übersicht“) weiß oder sagt der Erzähler mehr, als irgendeine Figur weiß. Bei der internen („Mitsicht“) sagt er nicht mehr, als die Figur weiß. Bei der externen („Außensicht“) sagt er weniger, als die Figur weiß: Man sieht nur, was von außen zu sehen ist."] },
          { typ: "rechnen", frage: "Wie viele Wörter hat der erste Satz von „Pride and Prejudice“?",
            hinweis: "Zähle Wort für Wort, auch „a“ und „of“.",
            felder: [{ label: "Wörter im Satz", loesung: 23, tol: 0 }],
            erklaerung: "It(1) is(2) a(3) truth(4) universally(5) acknowledged(6) that(7) a(8) single(9) man(10) in(11) possession(12) of(13) a(14) good(15) fortune(16) must(17) be(18) in(19) want(20) of(21) a(22) wife(23). Es sind 23 Wörter." },
          { typ: "einteilen", frage: "Welche Fokalisierung hat welcher Satz?",
            kategorien: ["Intern", "Extern", "Null"],
            items: [
              { t: "Elizabeth looked down. Her heart was beating fast.", k: 0 },
              { t: "Elizabeth looked down. She said nothing.", k: 1 },
              { t: "Elizabeth looked down, never guessing that Darcy had just decided to propose.", k: 2 }
            ],
            hinweis: "Wer erfährt etwas, das man von außen nicht sehen kann? Wer weiß mehr als die Figur?",
            erklaerung: "Das Herz ist ein Gefühl der Figur: intern. Nur das Sichtbare und Hörbare: extern. Der Erzähler weiß, was Darcy beschlossen hat, Elizabeth nicht: Nullfokalisierung." },
          { typ: "wahl", frage: "Welche Fokalisierung hat der Romananfang („a truth universally acknowledged“)?",
            optionen: [
              { t: "Nullfokalisierung: Ein Erzähler urteilt über „eine Wahrheit“ und über das, was alle wissen.", ok: true },
              { t: "Interne Fokalisierung: Er zeigt, was eine Figur denkt.", ok: false, warum: "Am Anfang spricht noch keine Figur. Der Erzähler urteilt selbst." },
              { t: "Externe Fokalisierung: Er beschreibt nur, was zu sehen ist.", ok: false, warum: "Der Satz beschreibt nichts Sichtbares, er stellt eine Behauptung auf." }
            ],
            erklaerung: "Der Erzähler weiß hier mehr als jede Figur und spricht über die ganze Gesellschaft. Das ist ein klassisches Beispiel für Nullfokalisierung." }
        ]
      },
      {
        id: "An3", titel: "Though, through, tough, cough", dauer: "ca. 15 Min.", quelle: "nach Yule, The Study of Language, Kap. 4 (Sprachlaute und Schreibung); Lautschrift nach britischer Wörterbuchaussprache, eigene Zusammenstellung",
        lernziel: "Buchstaben und Laute unterscheiden und Lautschrift lesen.",
        schritte: [
          { typ: "text", titel: "Schreibung ist nicht Aussprache", absaetze: [
            "Im Englischen passen die gesprochenen Laute oft nicht zu den geschriebenen Buchstaben. Deshalb gibt es ein eigenes Alphabet für Laute, das internationale phonetische Alphabet (IPA). Die vier Wörter through, though, tough und cough enden gleich geschrieben (-ough) und werden jeweils anders gesprochen.",
            "Hier die britische Aussprache: through /θruː/, though /ðəʊ/, tough /tʌf/, cough /kɒf/. Ein Diphthong wie /əʊ/ zählt als ein Laut."] },
          { typ: "rechnen", frage: "Wie viele Buchstaben haben die vier Wörter zusammen? Wie viele Laute? Wie viele Buchstaben kommen im Schnitt auf einen Laut (zwei Stellen)?",
            hinweis: "through hat 7 Buchstaben und 3 Laute (θ, r, uː).",
            felder: [
              { label: "Buchstaben", loesung: 23, tol: 0 },
              { label: "Laute", loesung: 11, tol: 0 },
              { label: "Buchstaben je Laut", loesung: 2.09, tol: 0.01 }
            ],
            erklaerung: "Buchstaben: 7 + 6 + 5 + 5 = 23. Laute: 3 + 2 + 3 + 3 = 11. 23 : 11 ≈ 2,09." },
          { typ: "zuordnen", frage: "Ordne jedem Wort seine Lautschrift zu.",
            paare: [
              { links: "through", rechts: "/θruː/" },
              { links: "though", rechts: "/ðəʊ/" },
              { links: "tough", rechts: "/tʌf/" },
              { links: "cough", rechts: "/kɒf/" }
            ],
            erklaerung: "Alle vier Wörter enden mit denselben Buchstaben -ough, aber auf vier Arten: uː, əʊ, ʌf, ɒf." },
          { typ: "wahl", frage: "Warum lässt sich die englische Aussprache nicht aus der Schreibung ablesen?",
            optionen: [
              { t: "Die Schreibung ist älter als die heutige Aussprache und folgt keinem Eins-zu-eins-System.", ok: true },
              { t: "Englisch hat keinerlei Regeln.", ok: false, warum: "Es gibt viele Regelmäßigkeiten, aber die Schreibung hat sich von der Aussprache gelöst." },
              { t: "Alle diese Wörter sind Lehnwörter.", ok: false, warum: "through, tough, cough gehören zum alten englischen Wortschatz." },
              { t: "Jemand hat die Schreibung absichtlich verwirrend gemacht.", ok: false, warum: "Sie ist über Jahrhunderte gewachsen und wurde früh festgeschrieben." }
            ],
            erklaerung: "Die Schreibung wurde früh festgelegt, die Aussprache veränderte sich weiter, zum Beispiel durch die Große Vokalverschiebung im späten Mittelenglischen. Deshalb braucht man Lautschrift." }
        ]
      },
      {
        id: "An4", titel: "Wörter zerlegen", dauer: "ca. 25 Min.", quelle: "nach Yule, The Study of Language, Kap. 6 (Wortbildung) und Kap. 7 (Morphologie); Zerlegung einzelner Wörter eigen",
        lernziel: "Morpheme zählen und Wortbildungsprozesse benennen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Ein Morphem ist die kleinste Einheit mit Bedeutung oder grammatischer Funktion. Es kann ein freies Morphem sein (open, tour) oder ein gebundenes (re-, -ist, -ed, -s), das nur an anderen hängt. Die Wörter undressed = un + dress + ed und carelessness = care + less + ness zeigen das.",
            "Neue Wörter entstehen durch Prozesse wie Compounding (zwei Wörter), Blending (Anfang des einen, Ende des anderen), Clipping (ein langes Wort wird gekürzt) und Backformation (aus einem Nomen wird rückwärts ein Verb).",
            "Du zerlegst zuerst Wörter und ordnest dann Prozesse zu. Das ist mühsam und soll es sein."] },
          { typ: "rechnen", frage: "Zerlege die fünf Wörter: unbelievably (un-believe-able-ly), carelessness, undressed, teachers (teach-er-s), neighbourhoods (neighbour-hood-s). Wie viele Morpheme sind es zusammen? Wie viele davon sind gebunden?",
            hinweis: "Zähle je Wort die Teile, dann addiere. Frei sind nur die Stämme believe, care, dress, teach, neighbour.",
            felder: [
              { label: "Morpheme insgesamt", loesung: 16, tol: 0 },
              { label: "davon gebunden", loesung: 11, tol: 0 }
            ],
            erklaerung: "unbelievably 4, carelessness 3, undressed 3, teachers 3, neighbourhoods 3 = 16. Frei sind die fünf Stämme, gebunden also 16 − 5 = 11. Eine Zerlegung wie bei believe/believable ist, wie Yule sagt, eine teilweise Vereinfachung." },
          { typ: "einteilen", frage: "Welcher Prozess hat das Wort gebildet?",
            kategorien: ["Blending", "Clipping", "Backformation", "Compounding"],
            items: [
              { t: "brunch (breakfast + lunch)", k: 0 },
              { t: "flu (aus influenza)", k: 1 },
              { t: "televise (aus television)", k: 2 },
              { t: "babysit (aus babysitter)", k: 2 },
              { t: "bookcase (book + case)", k: 3 }
            ],
            hinweis: "Blending mischt Anfang und Ende. Clipping kürzt. Backformation macht aus dem Nomen ein Verb.",
            erklaerung: "brunch ist ein Blend, flu ist gekürzt, televise und babysit sind rückwärts aus Nomen entstanden, bookcase ist ein Kompositum." },
          { typ: "wahl", frage: "Warum ist „teachers“ kein Wort mit nur einem Morphem?",
            optionen: [
              { t: "-er (Person, die lehrt) und -s (Mehrzahl) sind eigene Bedeutungseinheiten.", ok: true },
              { t: "Weil es länger als sechs Buchstaben hat.", ok: false, warum: "Die Länge entscheidet nicht. Entscheidend ist, ob Teile eine eigene Bedeutung oder Funktion tragen." },
              { t: "Weil es im Plural steht, zählt jedes Wort doppelt.", ok: false, warum: "Nur die Endung -s ist ein Morphem, nicht das ganze Wort doppelt." }
            ],
            erklaerung: "teach + er + s: Stamm, Personenendung, Mehrzahlendung. Drei Morpheme, davon zwei gebunden." }
        ]
      },
      {
        id: "An5", titel: "Ein Roman, ein Modul", dauer: "ca. 10 Min.", quelle: "Wortzahl nach Zählung des Textes Austen, Pride and Prejudice (Project Gutenberg, ca. 122.600 Wörter); 90 Stunden Selbststudium je Basismodul nach Studienordnung; Lesegeschwindigkeit angenommen",
        lernziel: "Ein Lesepensum in Stunden abschätzen.",
        schritte: [
          { typ: "text", titel: "Lesen kostet Zeit", absaetze: [
            "„Pride and Prejudice“ hat rund 122.600 Wörter. In einer Fremdsprache liest man langsamer. Wir nehmen 120 Wörter pro Minute an. Ein Basismodul hat nach der Studienordnung 150 Stunden Arbeitsaufwand, davon 90 Stunden Selbststudium."] },
          { typ: "rechnen", frage: "Wie viele Stunden dauert das Lesen (eine Stelle)? Wie viel Prozent der 90 Stunden Selbststudium sind das (eine Stelle)? Wie viele Seiten sind es bei etwa 300 Wörtern je Seite (ganze Zahl)?",
            hinweis: "Wörter durch 120 gibt Minuten. Durch 60 gibt Stunden. Dann durch 90. Seiten: 122.577 durch 300.",
            felder: [
              { label: "Lesezeit", einheit: "Stunden", loesung: 17.0, tol: 0.1 },
              { label: "Anteil an 90 Stunden", einheit: "%", loesung: 18.9, tol: 0.2 },
              { label: "Seiten", loesung: 409, tol: 1 }
            ],
            erklaerung: "122.577 : 120 ≈ 1.021 Minuten ≈ 17,0 Stunden. 17,0 : 90 ≈ 18,9 %. 122.577 : 300 ≈ 409 Seiten." },
          { typ: "wahl", frage: "Was folgt daraus für die Lektüre im Studium?",
            optionen: [
              { t: "Das Lesen muss früh geplant werden, mehrere Wochen vor dem Seminar.", ok: true },
              { t: "Zusammenfassungen genügen immer.", ok: false, warum: "Seminare verlangen oft den genauen Wortlaut des Textes." },
              { t: "Man liest erst im Seminar.", ok: false, warum: "Dann fehlt die Zeit für Fragen und Analyse." },
              { t: "Lesen zählt nicht zum Arbeitsaufwand.", ok: false, warum: "Es ist ein großer Teil des Selbststudiums." }
            ],
            erklaerung: "Ein einziger Roman nimmt fast ein Fünftel eines Moduls an Selbststudium ein. Die Zahlen sind angenommen, die Größenordnung ist es nicht." }
        ]
      }
    ],
    bonus: [{ id: "An6", titel: "British und American English (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Erstes Hauptfach Anglistik und Amerikanistik im Kombi-Bachelor Sprach-, Literatur- und Kulturwissenschaften (Studienordnung vom 15. September 2020). Es ist kein Ein-Fach-Bachelor und kein Lehramt.",
      punkte: [
        "Aufbau: 13 Pflichtmodule, zusammen 80 Leistungspunkte (15, 10, 12, 13, 15 und 15 je Semester) neben einem zweiten Fach. Ein Modul Auslandsphase gehört zu den Allgemeinen Qualifikationen.",
        "Zugang: Sprachniveau C1, nachgewiesen durch eine Eignungsfeststellungsprüfung.",
        "Im 1. Semester stehen laut Plan 15 Punkte: Basismodul Sprachwissenschaft (2 Stunden Vorlesung und 2 Stunden Übung, Klausur 90 Minuten plus Lektüreaufgabe), Basismodul Literaturwissenschaft (ebenso) und das Sprachlernseminar Pronunciation, Intonation, Grammar (4 Stunden, Portfolio, nur im Wintersemester). Das sind 12 Wochenstunden.",
        "Im 2. Semester folgen das Basismodul Kulturwissenschaft und das Sprachmodul Vocabulary, Listening, Speaking.",
        "Jedes Basismodul hat 150 Stunden Arbeitsaufwand: 60 Stunden Präsenz und 90 Stunden Selbststudium.",
        "Das Fach hat rund 46.972 Studierende, davon 71 % Frauen und 13 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Rechnung: 80 Leistungspunkte im Hauptfach entsprechen bei 150 Stunden je 5 Punkte 2.400 Stunden. Dazu kommt das zweite Fach."
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Die Eintrittskarte heißt C1.", "Ohne bestandene Eignungsfeststellungsprüfung kein Studium. Die Sprachmodule orientieren sich an C1 und C2."],
        ["Es ist ein Kombi-Bachelor.", "80 Leistungspunkte Anglistik, dazu ein zweites Fach. Wer „Englisch auf Lehramt“ sucht, ist hier falsch."],
        ["Viel Lesen.", "Ein Roman in der Fremdsprache nimmt bei 120 Wörtern pro Minute rund 17 Stunden (Annahme). Jedes Basismodul hat 90 Stunden Selbststudium."],
        ["Das Berufsbild ist unscharf.", "Nach der Bundesagentur gibt es nur wenige Stellenangebote, die sich ausdrücklich an Geisteswissenschaftler richten; etwa jeder Fünfte arbeitet in einer unterhalb seines Niveaus liegenden Tätigkeit. Die berufsspezifische Arbeitslosenquote lag 2025 bei 25,5 %, die studienfachspezifische bei 4,7 bis 4,8 % (Geisteswissenschaften insgesamt)."],
        ["Abbruch: 49 % im Uni-Bachelor Geisteswissenschaften/Sport.", "Früher Abbruch im Bachelor: etwa 17 % in der Fächergruppe Geisteswissenschaften (Statistisches Bundesamt). Das DZHW schätzt für Geisteswissenschaften/Sport 49 % ohne Abschluss (Absolventenjahr 2020, nur Deutsche)."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Studienordnung nennt das Bildungswesen im tertiären Bereich, Verlagswesen, Medien und Journalistik, Kulturmanagement und Unternehmenskommunikation.",
        "Die Bundesagentur führt Anglist/in/Amerikanist/in sowie Dolmetscher/in und Kulturmanager/in als Studienberufe im Feld Gesellschafts-, Geisteswissenschaften.",
        "Arbeitsmarkt der Geisteswissenschaften (Gruppe, 2025): 452.000 Erwerbstätige mit geisteswissenschaftlichem Abschluss, davon nur knapp ein Drittel in typischen Branchen: rund 83.000 im Bildungswesen, 12.000 in Medien-Unternehmen, 9.000 mit Dolmetschen und Übersetzen, 20.000 im öffentlichen Dienst.",
        "Das Einkommen abhängig Beschäftigter mit Abschluss in Geisteswissenschaften und Kunst lag netto im Mittel bei 3.277 Euro im Monat, bei allen mit Hochschulabschluss bei 4.141 Euro (Mikrozensus 2025)."
      ],
      zahlen: [
        ["46.972", "Studierende im Fach Anglistik/Englisch (Wintersemester 2025/26)"],
        ["83.000", "Erwerbstätige mit geisteswissenschaftlichem Abschluss im Bildungswesen (Gruppe, 2025)"],
        ["3.277 €", "mittleres Nettoeinkommen Geisteswissenschaften und Kunst (Gruppe, 2025)"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Anglistik und Amerikanistik, TU Dresden (2020), §§ 2, 3; Bundesagentur für Arbeit, Berufe im Überblick (2025) und Blickpunkt Arbeitsmarkt Akademiker, Kapitel 2.11 (2025). Die Zahlen gelten für die Gruppe Geisteswissenschaften."
    }
  };

  window.FAECHER = window.FAECHER.concat([BAU, ANG]);

  var REIHE = ["bwl", "informatik", "medizin", "psychologie", "jura", "sozialearbeit", "maschinenbau", "philosophie", "wirtschaftsinformatik", "elektrotechnik", "germanistik", "bauingenieur", "biologie", "erziehung", "anglistik", "mathematik", "gesundheit", "physik", "architektur", "chemie", "geschichte", "sport", "vwl", "geografie"];
  window.FAECHER.sort(function (a, b) { return REIHE.indexOf(a.id) - REIHE.indexOf(b.id); });
})();
