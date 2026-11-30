/* Inhalte Schnupperstudium, Teil 8: Sportwissenschaft (achtzehntes Fach) und Geografie (neunzehntes Fach), nur App_Match.
   Quellen: [Q] belegt in books/sport und books/geografie, [E] eigene Formulierung (stoff.md Abschnitte 24 und 25).
   Alle Zahlen in den Aufgaben sind konstruiert und nachgerechnet, außer den ausdrücklich genannten Tabellenwerten (Sp5).
   Sport: Rechnen und Denken am Schreibtisch, keine Trainings-, Ernährungs- oder Medizinberatung.
   KI-Prüfung 2026-11-11, Fachleute-Check offen (E6). */
(function () {
  "use strict";

  var SPORT = {
    id: "sport", name: "Sportwissenschaft", farbe: "#d4572a", symbol: "", aktiv: true,
    symbolSvg: '<circle cx="14" cy="4.5" r="2"/><path d="M6 21l4-6 3 1.5 3-4.5"/><path d="M10 15l-1-5 5-2 3 3 3 .5"/>',
    dozent: "Herr Lenz",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Hier wird nur gerechnet und gedacht: Das sind keine Trainings- oder Gesundheitsempfehlungen.",
    kurz: "Bewegung und Training mit Biologie, Mechanik, Psychologie und Statistik untersuchen.",
    arbeitsweise: {
      titel: "Wie Sportwissenschaft arbeitet",
      absaetze: [
        "Das Lehrbuch von Güllich und Krüger sagt es ausdrücklich: Das Sportstudium an einer Universität ist ein wissenschaftliches Studium. Verlangt wird nicht nur, dass man praktisch Sport treibt, sondern dass man sich auch theoretisch mit der Wissenschaft vom Sport in ihrer ganzen Bandbreite auseinandersetzt.",
        "Die Bandbreite zeigt der Aufbau des Lehrbuchs:"
      ],
      punkte: [
        "Körperlich-biologisch und medizinisch: Anatomie und Physiologie, Biomechanik, Sportmedizin.",
        "Individuum: Bewegungssteuerung, Lernen, Sportpsychologie (Motivation, Flow, Wettkampfdruck).",
        "Sozial: Kultur und Gesellschaft, Bildung und Erziehung.",
        "Trainingswissenschaft: Wie verändert sich Leistung durch Training? Dazu gehört das Modell der Superkompensation.",
        "Methoden und Statistik: Mittelwert, Streuung, Effektgrößen."
      ],
      fussnote: "Quellen: Güllich/Krüger (Hrsg.), Sport. Das Lehrbuch für das Sportstudium; Pfeiffer, Trainingswissenschaft in 60 Minuten; Ferrauti, Trainingswissenschaft für die Sportpraxis; Rasch u. a., Quantitative Methoden 1. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Sp1", titel: "Zielpuls: Formeln im Vergleich", dauer: "ca. 15 Min.", quelle: "Karvonen-Formel und Beispiel mit fünf Formeln nach Ferrauti, Trainingswissenschaft für die Sportpraxis (Exkurs Herzfrequenzformeln); Person konstruiert",
        lernziel: "Eine Formel anwenden und merken, dass Formeln Näherungen sind. Das ist eine Rechenübung, keine Empfehlung für Training.",
        schritte: [
          { typ: "text", titel: "Eine Näherung", absaetze: [
            "Für die Belastungssteuerung nutzt man Herzfrequenzen. Die Karvonen-Formel rechnet mit der Herzfrequenzreserve: Zielpuls = Ruhepuls + Intensität · (maximaler Puls − Ruhepuls).",
            "Eine Beispielperson (30 Jahre, konstruiert): Ruhepuls 55 Schläge pro Minute, gemessener Maximalpuls 185. Diese Aufgabe ist reines Rechnen und keine Trainingsberatung."] },
          { typ: "rechnen", frage: "Wie groß ist die Herzfrequenzreserve, und welcher Zielpuls ergibt sich bei 60 % Intensität?",
            hinweis: "Reserve = Maximalpuls minus Ruhepuls. Zielpuls = Ruhepuls + 0,60 mal Reserve.",
            felder: [
              { label: "Herzfrequenzreserve", einheit: "S/min", loesung: 130, tol: 0 },
              { label: "Zielpuls bei 60 %", einheit: "S/min", loesung: 133, tol: 0 }
            ],
            erklaerung: "185 − 55 = 130. 55 + 0,60 · 130 = 55 + 78 = 133 Schläge pro Minute." },
          { typ: "rechnen", frage: "Die Beispielperson (30 Jahre, Ruhepuls 55 Schläge pro Minute) setzt den Maximalpuls stattdessen mit der Faustformel 220 minus Alter ein. Welcher Zielpuls bei 60 % kommt heraus? Und: Ein Lehrbuch rechnet für eine andere Person fünf Formeln durch und erhält 120, 130, 148, 138 und 130 Schläge pro Minute. Wie groß ist die Spannweite?",
            hinweis: "220 − 30 = 190, Reserve 190 − 55 = 135. Spannweite = größter minus kleinster Wert.",
            felder: [
              { label: "Zielpuls mit Faustformel", einheit: "S/min", loesung: 136, tol: 0 },
              { label: "Spannweite der fünf Formeln", einheit: "S/min", loesung: 28, tol: 0 }
            ],
            erklaerung: "Maximalpuls 190, Reserve 135, Zielpuls 55 + 0,60 · 135 = 136. Die fünf Formeln streuen um 148 − 120 = 28 Schläge pro Minute." },
          { typ: "wahl", frage: "Warum weichen die Werte der Formeln so stark voneinander ab?",
            optionen: [
              { t: "Es sind Näherungen, die für verschiedene Gruppen entwickelt wurden. Der einzelne Mensch kann stark abweichen.", ok: true },
              { t: "Nur eine Formel ist richtig, die anderen sind Fehler.", ok: false, warum: "Alle sind Annäherungen. Welche für wen passt, hängt von Alter, Training und Gruppe ab." },
              { t: "Die Ergebnisse sind zufällig.", ok: false, warum: "Sie folgen Formeln, die auf Daten bestimmter Gruppen beruhen. Zufall ist es nicht." }
            ],
            erklaerung: "Formeln gelten für Gruppen im Mittel. Für einen Menschen misst man besser. Gute Wissenschaft sagt dazu, wie weit eine Formel trägt." }
        ]
      },
      {
        id: "Sp2", titel: "Ein Modell prüfen: Superkompensation", dauer: "ca. 15 Min.", quelle: "nach Pfeiffer, Trainingswissenschaft in 60 Minuten, und Ferrauti, Trainingswissenschaft für die Sportpraxis (Kritik am Modell); Zahlen selbst",
        lernziel: "Ein Modell rechnen und seine Grenzen benennen.",
        schritte: [
          { typ: "text", titel: "Das Modell", absaetze: [
            "Die Trainingswissenschaft erklärt Leistungsveränderung unter anderem mit dem Modell der Superkompensation: Ein Trainingsreiz senkt die Leistungsfähigkeit zunächst. Danach erholt sich der Körper, und er überschreitet das alte Niveau ein wenig. Wer den nächsten Reiz auf dem Gipfel setzt, steigert sich Zyklus für Zyklus.",
            "Das ist ein Modell, also eine Vereinfachung. Wir rechnen mit einem konstruierten Leistungsindex."] },
          { typ: "rechnen", frage: "Der Index steht vor dem Reiz bei 100 und fällt auf 82. Im Modell ist er nach 2 Tagen wieder bei 100. Um wie viele Punkte fällt er, und um wie viele Punkte steigt er pro Tag? Und: Wenn der Gipfel jedes Zyklus 4 Punkte über dem Start liegt und jeder neue Reiz auf dem Gipfel gesetzt wird: Welchen Wert hat der Index nach 5 Zyklen?",
            hinweis: "Abfall: 100 minus 82. Anstieg je Tag: Abfall durch 2 Tage. Nach 5 Zyklen: Start plus 5 mal 4.",
            felder: [
              { label: "Abfall", einheit: "Punkte", loesung: 18, tol: 0 },
              { label: "Anstieg pro Tag", einheit: "Punkte", loesung: 9, tol: 0 },
              { label: "Index nach 5 Zyklen", loesung: 120, tol: 0 }
            ],
            erklaerung: "100 − 82 = 18; 18 : 2 = 9 Punkte je Tag; 100 + 5 · 4 = 120." },
          { typ: "wahl", frage: "Was folgt aus dem Modell nicht?",
            optionen: [
              { t: "Dass man den nächsten Reiz bei jedem Menschen punktgenau auf den Tag legen kann: Teilsysteme erholen sich verschieden schnell, und Menschen reagieren unterschiedlich.", ok: true },
              { t: "Dass Erholung eine Rolle spielt.", ok: false, warum: "Das folgt aus dem Modell durchaus: Ohne Erholung kein Gipfel." },
              { t: "Dass Training die Leistung verändern kann.", ok: false, warum: "Auch das ist die Grundidee des Modells." }
            ],
            erklaerung: "Das Buch urteilt: Als Modellvorstellung ist das Prinzip gut, als zeitlich punktgenaue Vorgabe aber unbrauchbar. Glykogen erholt sich in ein bis zwei Tagen, Strukturproteine brauchen mehrere Tage, und manche Menschen reagieren stark, schwach oder gar nicht auf einen Reiz." }
        ]
      },
      {
        id: "Sp3", titel: "Drehmoment am Knie", dauer: "ca. 15 Min.", quelle: "nach Güllich/Krüger, Kapitel Biomechanik (Drehmoment M = F · d); vereinfachtes Modell, Zahlen selbst",
        lernziel: "Mit dem Hebelgesetz die Muskelkraft aus einer Last berechnen.",
        schritte: [
          { typ: "text", titel: "Das Hebelmodell", absaetze: [
            "Ein Gewicht von 80 N hängt am Unterschenkel, 0,32 m vom Kniedrehpunkt entfernt. Die Sehne des Kniestreckers setzt nur 0,04 m vom Drehpunkt an.",
            "Das Drehmoment M ist Kraft mal senkrechter Abstand zum Drehpunkt. Im Gleichgewicht sind die Drehmomente von Last und Muskel gleich. Das ist ein stark vereinfachtes Modell ohne Muskelwinkel."] },
          { typ: "rechnen", frage: "Last: 80 N im Abstand 0,32 m vom Kniedrehpunkt. Die Sehne setzt 0,04 m vom Drehpunkt an. Wie groß ist das Drehmoment der Last und die Muskelkraft im Gleichgewicht? Und wie groß ist die Muskelkraft, wenn das Gewicht nur 0,16 m vom Drehpunkt entfernt hängt?",
            hinweis: "M = 80 · 0,32. Muskelkraft = M : 0,04. Bei 0,16 m: M = 80 · 0,16.",
            felder: [
              { label: "Drehmoment der Last", einheit: "Nm", loesung: 25.6, tol: 0.1 },
              { label: "Muskelkraft", einheit: "N", loesung: 640, tol: 1 },
              { label: "Muskelkraft bei 0,16 m", einheit: "N", loesung: 320, tol: 1 }
            ],
            erklaerung: "80 · 0,32 = 25,6 Nm. 25,6 : 0,04 = 640 N. Bei halbem Abstand halbiert sich das Moment (12,8 Nm), und die Muskelkraft ist 320 N. Der Muskel hat einen kurzen Hebel und muss deshalb viel mehr Kraft aufbringen als die Last selbst wiegt." },
          { typ: "wahl", frage: "Was gilt, wenn die Wirkungslinie einer Kraft genau durch den Drehpunkt läuft?",
            optionen: [
              { t: "Der Abstand ist null, das Drehmoment ist null: Die Kraft dreht nicht.", ok: true },
              { t: "Das Drehmoment ist besonders groß.", ok: false, warum: "Dann ist der Abstand zum Drehpunkt null, und das Produkt auch." },
              { t: "Das Drehmoment ist so groß wie die Kraft.", ok: false, warum: "Drehmoment ist Kraft mal Abstand, nicht Kraft allein." }
            ],
            erklaerung: "Deshalb zählt der senkrechte Abstand (Hebelarm) und nicht die Entfernung irgendwo entlang der Kraftrichtung." }
        ]
      },
      {
        id: "Sp4", titel: "Eine Studie lesen", dauer: "ca. 20 Min.", quelle: "nach Rasch u. a., Quantitative Methoden 1, und Fröhlich u. a., Small-N und Big-N-Data in der Sportwissenschaft (Cohens d); konstruierte Daten",
        lernziel: "Mittelwert, Varianz und Effektgröße berechnen und verstehen, warum die Streuung zählt.",
        schritte: [
          { typ: "text", titel: "Die Daten", absaetze: [
            "Zwei Gruppen mit je 8 Personen, Sprunghöhe in Zentimetern nach sechs Wochen (konstruierte Daten). Trainingsgruppe: 30, 32, 34, 36, 38, 30, 34, 38. Kontrollgruppe: 28, 30, 31, 29, 32, 30, 31, 29.",
            "Gesucht: Wie stark ist der Unterschied, und wie verlässlich wirkt er?"] },
          { typ: "rechnen", frage: "Sprunghöhe in cm, je 8 Personen. Trainingsgruppe: 30, 32, 34, 36, 38, 30, 34, 38. Kontrollgruppe: 28, 30, 31, 29, 32, 30, 31, 29. Wie groß sind der Mittelwert der Trainingsgruppe, der Mittelwert der Kontrollgruppe und der Unterschied? Die Varianz der Trainingsgruppe (mit n − 1)?",
            hinweis: "Summe der Trainingsgruppe geteilt durch 8. Abweichungsquadrate Training: 16 + 4 + 0 + 4 + 16 + 16 + 0 + 16 = 72, geteilt durch 7.",
            felder: [
              { label: "Mittelwert Training", einheit: "cm", loesung: 34, tol: 0 },
              { label: "Mittelwert Kontrolle", einheit: "cm", loesung: 30, tol: 0 },
              { label: "Varianz Training", loesung: 10.29, tol: 0.05 }
            ],
            erklaerung: "272 : 8 = 34; 240 : 8 = 30; Unterschied 4 cm. Die Abweichungsquadrate der Trainingsgruppe summieren sich auf 72, geteilt durch 7 sind das 10,29." },
          { typ: "rechnen", frage: "Der Mittelwertunterschied beträgt 4 cm, die Varianz der Trainingsgruppe 10,29 und die Varianz der Kontrollgruppe 1,71. Cohens d ist der Mittelwertunterschied durch die gepoolte Standardabweichung √((Varianz1 + Varianz2) : 2). Wie groß ist d?",
            hinweis: "(10,29 + 1,71) : 2 = 6,00. Wurzel ≈ 2,449. Dann 4 durch 2,449.",
            felder: [{ label: "Cohens d", loesung: 1.63, tol: 0.03 }],
            erklaerung: "√6,00 ≈ 2,449; d = 4 : 2,449 ≈ 1,63. Nach der Faustregel gilt d ab 0,80 als groß." },
          { typ: "wahl", frage: "Warum reicht der Mittelwertunterschied von 4 cm allein nicht aus?",
            optionen: [
              { t: "Wie stark die Gruppen überlappen, hängt von der Streuung ab: Dieselben 4 cm wären bei viel größerer Streuung kaum zu unterscheiden.", ok: true },
              { t: "Weil man immer mindestens 100 Personen braucht.", ok: false, warum: "Eine feste Zahl gibt es nicht. Wie viele Personen man braucht, hängt von Effekt und Streuung ab." },
              { t: "Weil ein Mittelwert nie aussagekräftig ist.", ok: false, warum: "Mittelwerte sind wichtig, aber ohne Streuung unvollständig." }
            ],
            erklaerung: "Ein Mittelwertunterschied wird erst durch die Streuung einschätzbar. Dieselbe Rechnung mit n = 8 je Gruppe ist außerdem unsicherer als mit 80: Zu wenigen Daten sollte man misstrauen." }
        ]
      },
      {
        id: "Sp5", titel: "Absolventenbefragung auswerten", dauer: "ca. 20 Min.", quelle: "Güllich/Krüger, Kapitel 4, Tabellen 4.4 und 4.5 (Diplom-Absolventen einer Universität, 858 angeschrieben, 399 Antworten); Zahlen der Tabelle, Aufgabenform eigen",
        lernziel: "Aus einer echten Befragung Anteile berechnen und ihre Grenzen benennen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Eine Befragung von Diplom-Absolventen der Sportwissenschaft einer Universität: 858 Fragebögen wurden verschickt, 399 kamen zurück.",
            "Auf die Frage „Würden Sie noch einmal Sportwissenschaft studieren?“ antworteten: 32 „Nein, auf keinen Fall“, 176 „Ja, auf jeden Fall“, 170 „Ja, aber nur in Verbindung mit einem anderen Fach“ und 9 „Ja, aber nicht an dieser Universität“.",
            "Du rechnest mehrere Anteile. Das ist mühsam und soll es sein: Zwei Gesamtzahlen (399 und 387) lassen sich leicht verwechseln."] },
          { typ: "rechnen", frage: "Von 858 verschickten Fragebögen kamen 399 zurück. Auf die Frage „Würden Sie noch einmal Sportwissenschaft studieren?“ antworteten 32 mit „Nein, auf keinen Fall“, 176 mit „Ja, auf jeden Fall“, 170 mit „Ja, aber nur in Verbindung mit einem anderen Fach“ und 9 mit „Ja, aber nicht an dieser Universität“. Wie groß ist die Rücklaufquote (Antworten durch verschickte Bögen) in Prozent? Und wie viele Personen haben auf die Frage insgesamt geantwortet?",
            hinweis: "399 durch 858. Gesamtzahl der Antworten auf die Frage: 32 + 176 + 170 + 9.",
            felder: [
              { label: "Rücklaufquote", einheit: "%", loesung: 46.5, tol: 0.2 },
              { label: "Antworten auf die Frage", loesung: 387, tol: 0 }
            ],
            erklaerung: "399 : 858 ≈ 46,5 %. Die Frage haben 387 Personen beantwortet (nicht alle 399 beantworteten jede Frage)." },
          { typ: "rechnen", frage: "Von 387 Antworten auf die Frage „Würden Sie noch einmal Sportwissenschaft studieren?“ lauten 32 „Nein, auf keinen Fall“, 176 „Ja, auf jeden Fall“, 170 „Ja, aber nur in Verbindung mit einem anderen Fach“ und 9 „Ja, aber nicht an dieser Universität“. Wie viel Prozent würden wieder studieren (alle drei „Ja“-Antworten zusammen, bezogen auf 387)? Wie viel Prozent aller 387 Antworten lauten „Ja, aber nur in Verbindung mit einem anderen Fach“?",
            hinweis: "Ja-Antworten: 176 + 170 + 9 = 355. Dann 355 durch 387. Nur mit anderem Fach: 170 durch 387.",
            felder: [
              { label: "Würden wieder studieren", einheit: "%", loesung: 91.7, tol: 0.2 },
              { label: "Nur mit anderem Fach", einheit: "%", loesung: 43.9, tol: 0.2 }
            ],
            erklaerung: "355 : 387 ≈ 91,7 %. 170 : 387 ≈ 43,9 %." },
          { typ: "rechnen", frage: "Beim Zugang zur ersten Stelle (392 Ja-Antworten) nennen 125 Beziehungen und Kontakte und 13 die Arbeitsagentur. Wie viel häufiger ist der erste Weg (Faktor, eine Stelle)?",
            felder: [{ label: "Faktor", loesung: 9.6, tol: 0.1 }],
            erklaerung: "125 : 13 ≈ 9,6, also fast zehnmal so häufig." },
          { typ: "wahl", frage: "Was darfst du aus der Absolventenbefragung (Diplom-Absolventen einer Universität, 858 angeschrieben, 399 Antworten) nicht schließen?",
            optionen: [
              { t: "Dass heutige Bachelor-Studierende überall genauso antworten würden: Es sind Diplom-Absolventen einer einzigen Universität, und nur wer antwortete.", ok: true },
              { t: "Dass die Befragung eine Rücklaufquote hat.", ok: false, warum: "Die Rücklaufquote ist eine Zahl, die man berechnen kann (46,5 %). Das ist kein Schluss, den man nicht ziehen dürfte." },
              { t: "Dass es Absolventen gibt, die wieder studieren würden.", ok: false, warum: "Das zeigen die Antworten. Es gilt aber nur für die Befragten." }
            ],
            erklaerung: "Wer eine Befragung liest, fragt: Wer wurde gefragt, wer hat geantwortet, und für wen gilt das?" }
        ]
      }
    ],
    bonus: [{ id: "Sp6", titel: "Flow-Kanal: Anforderung gegen Fähigkeit (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: Deutsche Sporthochschule Köln, Prüfungsordnung für die sportwissenschaftlichen Bachelorstudiengänge (28. Juni 2022) und Modulhandbuch B.Sc. Sport und Leistung (ab Wintersemester 2023/24). Das ist ein Bachelor mit Schwerpunkt Leistungssport, kein Lehramt. Andere Hochschulen weichen ab.",
      punkte: [
        "Die Regelstudienzeit beträgt drei Studienjahre, das Studium beginnt in der Regel zum Wintersemester. 180 Credits, 60 pro Studienjahr.",
        "Alle sportwissenschaftlichen Bachelorstudiengänge teilen das Basisstudium (7 Module, 48 Credits) und die Schlüsselqualifikationen (3 Module, 12 Credits). Darauf bauen 12 bis 14 Module des Berufsorientierten Studiums mit 100 Credits, ein Praktikum mit 8 Credits und die Bachelorarbeit mit 12 Credits auf. Ein Modul hat in der Regel 4 bis 8 Wochenstunden.",
        "Im Beispiel Sport und Leistung gehören dazu eine Spezialsportart (zur Wahl unter anderem Badminton, Basketball, Fußball, Handball, Leichtathletik, Schwimmen, Tennis, Turnen und Volleyball), Biomechanisch-orthopädische Grundlagen, Leistungsphysiologisch-internistische Grundlagen, Erziehungs- und sozialwissenschaftliche Grundlagen, Trainingsmethodische Konzepte, Ernährung und Dopingprävention und Messtechnik.",
        "Pflicht ist eine berufspraktische Tätigkeit von insgesamt sechs Wochen (Grundpraktikum, 240 Stunden). Dazu schreibst du einen unbenoteten Praktikumsbericht von rund 23.000 Zeichen, etwa zehn Seiten.",
        "Nicht bestandene Prüfungen darfst du zweimal wiederholen. Einige theoretische Module werden mit Klausuren im Antwort-Wahl-Verfahren von 90 Minuten geprüft.",
        "Wer Sport auf Lehramt studiert, ist in Köln an der Universität und zusätzlich an der Sporthochschule eingeschrieben. Im Lehramt für Gymnasien umfasst jedes der zwei Fächer 69 Leistungspunkte, dazu kommen Bildungswissenschaften (18), Praxisphasen (12) und die Bachelorarbeit (12). Das Lehrbuch schreibt, das bevorzugte Studienziel sei sehr häufig das Lehramt. Danach folgen Staatsexamen und 18 Monate bis zwei Jahre Referendariat.",
        "Das Fach hat rund 22.740 Studierende, davon 38 % Frauen und 8 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Deutsche Sporthochschule Köln: 1.800 Arbeitsstunden pro Studienjahr, 60 Credits, ein Credit steht für etwa 30 Stunden. Das sind rund 35 Stunden pro Woche inklusive Selbststudium. (Prüfungsordnung 2022; eigene Rechnung)"
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Es ist ein wissenschaftliches Studium.", "Nicht nur Sport treiben, sondern Physiologie, Trainingswissenschaft, Mechanik und Statistik lernen (zum Beispiel in den Aufgaben „Zielpuls: Formeln im Vergleich“ und „Eine Studie lesen“)."],
        ["Lange Studienzeiten in der Befragung.", "Die befragten Diplom-Absolventen studierten im Mittel etwa zwölf Semester bei einer Regelstudienzeit von 6 bzw. 8 Semestern. Das ist eine Diplom-Befragung einer einzigen Universität, keine Bachelor-Zahl."],
        ["Abbruch: Fächergruppe Sport.", "Früher Abbruch im Bachelor, Studienjahr 2021: 8,5 % (alle Fächer 13,1 %). Abschluss in acht Semestern, Kohorte 2020: 31,3 % (alle Fächer 29,5 %); das ist keine Erfolgsquote, viele studieren länger (Statistisches Bundesamt, Fächergruppe Sport)."],
        ["Der Arbeitsmarkt ist unübersichtlich.", "Sportwissenschaftler/innen bilden laut Lehrbuch keine berufsverbandlich organisierte Profession und konkurrieren mit anderen Akademikern und mit nicht akademisch Ausgebildeten; in Reha und Gesundheit teils mit Physio-, Ergo-, Sport- und Bewegungstherapeuten."],
        ["Die Schule ist der größte Markt.", "Stabil, aber mit einem Schweinezyklus: viele Lehramtsstudierende bei Mangel, später Überangebot."],
        ["Zugang zur Stelle.", "In der Befragung kamen 35,7 % über eine Stellenausschreibung, 31,9 % über Beziehungen, 23,0 % über Initiativbewerbung und 3,3 % über die Arbeitsagentur (Mehrfachantworten möglich)."],
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Das Lehrbuch nennt als Felder Schule (Lehramt), Gesundheit und Rehabilitation, Breiten- und Freizeitsport in Vereinen, Verbänden und gewerblichen Einrichtungen, Sportindustrie und -handel sowie Leistungs- und Wettkampfsport. In der Befragung waren Schule, Gesundheit und Freizeit-/Breitensport am häufigsten.",
        "Die Bundesagentur führt Sportwissenschaftler/in im Berufsfeld Gesundheit, neben Prävention durch Sport, Bewegung und Ernährung als Anwendungsfeld.",
        "Ohne Studium führen Ausbildungen wie Sportfachmann/-frau, Sport- und Fitnesskaufmann/-frau (dual) oder Fitnesstrainer/in (schulisch) in den Sport. Nicht jeder Weg läuft über ein Studium."
      ],
      zahlen: [
        ["22.740", "Studierende im Fach Sportwissenschaft (Wintersemester 2025/26)"],
        ["38 %", "davon Frauen"],
        ["8,5 %", "früher Abbruch im Bachelor, Fächergruppe Sport (Studienjahr 2021)"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende, Studienverlaufsstatistik); Güllich/Krüger, Sport. Das Lehrbuch für das Sportstudium, Kapitel 2 und 4; Bundesagentur für Arbeit, Berufe im Überblick, Berufsfeld Gesundheit (Ausgabe 2025)."
    }
  };

  var GEOGRAFIE = {
    id: "geografie", name: "Geografie", farbe: "#2f8f6a", symbol: "", aktiv: true,
    symbolSvg: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>',
    dozent: "Frau Humboldt-Rau",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Karten und Zahlen sind konstruiert.",
    kurz: "Räumliche Prozesse mit Natur- und Gesellschaftswissenschaft untersuchen.",
    arbeitsweise: {
      titel: "Wie Geografie arbeitet",
      absaetze: [
        "Das Studium soll befähigen, räumliche Prozesse und Strukturen zu analysieren und zu modellieren und Mensch-Umwelt-Beziehungen zu untersuchen, indem naturwissenschaftliche und gesellschaftswissenschaftliche Ansätze, Denkweisen und Methoden zusammenkommen (Studienordnung der TU Dresden, 2023).",
        "Es hat drei Themenbereiche. Alle lernen die Grundlagen, zwei von drei werden vertieft:"
      ],
      punkte: [
        "Physische Geographie und Landschaftsökologie: Hydrologie, Meteorologie, Geophysik, Geomorphologie, Geologie, Biogeographie.",
        "Humangeographie: Wirtschaftsgeographie, Stadt und Stadtplanung, Raumordnung und Bodenrecht, Globalisierung.",
        "Geoinformatik: Geodäsie, Fernerkundung, Geostatistik, Kartographie, Geoinformationssysteme."
      ],
      fussnote: "Quellen: Studienordnung Bachelor Geographie, TU Dresden (25. April 2023); Humboldt, Kosmos; Press/Siever, Allgemeine Geologie; Linder, Geo-Informationssysteme. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Gg1", titel: "Eine Karte lesen", dauer: "ca. 15 Min.", quelle: "nach Modul Kartographie (TU Dresden) und Linder, Geo-Informationssysteme (Maßstab, Fläche, Hangneigung); Karte konstruiert",
        lernziel: "Mit dem Maßstab Strecken, Flächen und Neigungen berechnen.",
        schritte: [
          { typ: "text", titel: "Die Karte", absaetze: [
            "Eine topographische Karte im Maßstab 1 : 25.000: 1 cm auf der Karte sind 25.000 cm, also 250 m in der Natur.",
            "Der Weg von A nach B misst auf der Karte 8,4 cm. Ein Feld misst 3,2 cm mal 2,0 cm. Punkt A liegt auf 300 m Höhe, Punkt B auf 360 m, die waagerechte Entfernung beträgt 600 m."] },
          { typ: "rechnen", frage: "Wie lang ist der Weg in der Natur in Kilometern? Und wie groß ist das Feld in Hektar? (1 Hektar = 10.000 m²)",
            hinweis: "8,4 cm mal 25.000. Das Feld: 3,2 cm entsprechen 800 m, 2,0 cm entsprechen 500 m.",
            felder: [
              { label: "Weglänge", einheit: "km", loesung: 2.1, tol: 0.01 },
              { label: "Feldfläche", einheit: "ha", loesung: 40, tol: 0.1 }
            ],
            erklaerung: "8,4 cm · 25.000 = 210.000 cm = 2,1 km. Das Feld misst 800 m mal 500 m = 400.000 m² = 40 ha." },
          { typ: "rechnen", frage: "Wie groß ist die Hangneigung zwischen A und B in Prozent und in Grad (eine Stelle), und wie lang ist die räumliche Entfernung?",
            hinweis: "Höhenunterschied 60 m, waagerecht 600 m. Prozent = Höhe durch Länge mal 100. Winkel: arctan 0,1. Entfernung: Wurzel aus 600² + 60².",
            felder: [
              { label: "Neigung", einheit: "%", loesung: 10, tol: 0.1 },
              { label: "Neigung", einheit: "°", loesung: 5.7, tol: 0.1 },
              { label: "Räumliche Entfernung", einheit: "m", loesung: 603, tol: 1 }
            ],
            erklaerung: "60 : 600 = 10 %. arctan 0,1 ≈ 5,7°. Entfernung √(360.000 + 3.600) = √363.600 ≈ 603 m." },
          { typ: "wahl", frage: "Was passiert mit derselben Strecke auf einer Karte im Maßstab 1 : 50.000?",
            optionen: [
              { t: "Sie misst nur halb so viel auf der Karte (4,2 cm). Der Maßstab ist kleiner, die Karte muss mehr vereinfachen (Generalisierung).", ok: true },
              { t: "Sie misst doppelt so viel.", ok: false, warum: "Im doppelten Nenner steckt die halbe Länge: Die Karte zeigt mehr Fläche auf demselben Papier." },
              { t: "Sie misst gleich viel, nur die Farben ändern sich.", ok: false, warum: "Der Maßstab bestimmt die Länge auf der Karte." }
            ],
            erklaerung: "Je kleiner der Maßstab, desto weniger Platz hat jedes Detail. Die Karte lässt Dinge weg oder fasst sie zusammen: Das nennt man Generalisierung." }
        ]
      },
      {
        id: "Gg2", titel: "Die Erde in Zahlen", dauer: "ca. 15 Min.", quelle: "nach Press/Siever, Allgemeine Geologie (Gradient, Halbwertszeit, Plattenbewegung, Magnitude); Beispielwerte selbst",
        lernziel: "Linear, mit Halbwertszeit und mit dem Logarithmus rechnen.",
        schritte: [
          { typ: "text", titel: "Langsam und gewaltig", absaetze: [
            "Die Geowissenschaften rechnen mit sehr langen Zeiträumen und sehr großen Zahlen. Vier Beispiele:",
            "Mit der Tiefe wird es wärmer: im Mittel etwa 30 °C je Kilometer (im Great Basin der USA 50 °C je Kilometer). Die Oberfläche setzen wir mit 10 °C an. Die Indische Platte schiebt sich mit etwa 5 cm im Jahr in Asien hinein. Radioaktive Zerfälle haben Halbwertszeiten. Erdbebenstärken wachsen logarithmisch."] },
          { typ: "rechnen", frage: "Welche Temperatur herrscht in 3 km Tiefe bei 30 °C je km und im Great Basin bei 50 °C je km (Oberfläche jeweils 10 °C)? Welchen Weg legt die Indische Platte in 10 Millionen Jahren zurück?",
            hinweis: "10 + 3 mal 30, 10 + 3 mal 50. 5 cm mal 10 Millionen Jahre, in Kilometern.",
            felder: [
              { label: "Temperatur normal", einheit: "°C", loesung: 100, tol: 0 },
              { label: "Temperatur im Great Basin", einheit: "°C", loesung: 160, tol: 0 },
              { label: "Weg in 10 Mio. Jahren", einheit: "km", loesung: 500, tol: 0 }
            ],
            erklaerung: "10 + 90 = 100 °C; 10 + 150 = 160 °C. 5 cm · 10.000.000 = 50.000.000 cm = 500.000 m = 500 km." },
          { typ: "rechnen", frage: "Von einer Probe ist nur noch ein Achtel des Kohlenstoff-14 übrig (Halbwertszeit 5.700 Jahre). Wie alt ist sie? Und: Zwei Erdbeben haben die Magnituden 6 und 4. Wievielfach größer ist die Bodenbewegung des stärkeren?",
            hinweis: "Ein Achtel ist drei Halbierungen. Jede Magnitudenstufe bedeutet Faktor 10 in der Bodenbewegung.",
            felder: [
              { label: "Alter der Probe", einheit: "Jahre", loesung: 17100, tol: 0 },
              { label: "Bodenbewegung, Faktor", loesung: 100, tol: 0 }
            ],
            erklaerung: "1/8 = (1/2)³, also drei Halbwertszeiten: 3 · 5.700 = 17.100 Jahre. Zwei Stufen Unterschied sind 10 · 10 = 100." },
          { typ: "wahl", frage: "Warum eignet sich Kohlenstoff-14 nicht, um ein Gestein von 100 Millionen Jahren zu datieren?",
            optionen: [
              { t: "Nach so vielen Halbwertszeiten ist praktisch nichts mehr nachweisbar. Für alte Gesteine nutzt man Isotope mit Halbwertszeiten von Milliarden Jahren.", ok: true },
              { t: "Weil Gestein keinen Kohlenstoff enthält.", ok: false, warum: "Das ist nicht der Kern. Die Uhr ist schlicht abgelaufen, lange bevor das Gestein so alt ist." },
              { t: "Weil die Halbwertszeit sich mit der Zeit ändert.", ok: false, warum: "Die Halbwertszeit ist konstant." }
            ],
            erklaerung: "Jede Messmethode hat einen Bereich, in dem sie taugt. Man wählt das Isotop, dessen Halbwertszeit zur Altersspanne passt." }
        ]
      },
      {
        id: "Gg3", titel: "Rasterdaten rechnen", dauer: "ca. 15 Min.", quelle: "nach Linder, Geo-Informationssysteme (Rasterdaten, Auflösung); Zahlen selbst",
        lernziel: "Zellen, Fläche und Speicherbedarf eines Rasterbilds berechnen.",
        schritte: [
          { typ: "text", titel: "Ein Satellitenbild", absaetze: [
            "Ein Rasterbild besteht aus Zellen (Pixeln), jede mit einem Wert. Unser Bild hat 2.000 Spalten und 1.500 Zeilen. Jede Zelle bildet 10 m mal 10 m ab und braucht 1 Byte (8 Bit) Speicher.",
            "Die Zellgröße nennt man geometrische Auflösung."] },
          { typ: "rechnen", frage: "Wie viele Zellen hat das Bild, wie groß ist die abgebildete Fläche in Quadratkilometern, und wie viele Grauwerte kann eine Zelle haben (2 hoch 8)?",
            hinweis: "2.000 mal 1.500. Breite 20 km, Höhe 15 km.",
            felder: [
              { label: "Zellen", loesung: 3000000, tol: 0 },
              { label: "Fläche", einheit: "km²", loesung: 300, tol: 0 },
              { label: "Grauwerte", loesung: 256, tol: 0 }
            ],
            erklaerung: "2.000 · 1.500 = 3.000.000 Zellen. 20 km · 15 km = 300 km². 2⁸ = 256 mögliche Grauwerte." },
          { typ: "rechnen", frage: "Wie viele Byte braucht das Bild insgesamt? Die Zellen werden auf 20 m mal 20 m vergröbert: wie viele Zellen bleiben?",
            hinweis: "1 Byte je Zelle. Bei doppelter Zellkante gibt es in jeder Richtung halb so viele Zellen.",
            felder: [
              { label: "Speicherbedarf", einheit: "Byte", loesung: 3000000, tol: 0 },
              { label: "Zellen bei 20 m", loesung: 750000, tol: 0 }
            ],
            erklaerung: "3.000.000 Byte, etwa 3 Megabyte. Bei 20 m Zellkante sind es 1.000 mal 750 = 750.000 Zellen, ein Viertel." },
          { typ: "wahl", frage: "Warum erkennt der Rechner in einem Rasterbild eine Straße nicht „als Objekt“?",
            optionen: [
              { t: "Im Raster steht nur der Wert jeder Zelle. Straße oder Haus sind nicht von vornherein als Objekte gespeichert; erst eine Auswertung muss sie aus den Zellen erkennen.", ok: true },
              { t: "Weil die Auflösung immer zu niedrig ist.", ok: false, warum: "Auch bei hoher Auflösung bleiben Straßen im Raster eine Zellstruktur." },
              { t: "Weil Straßen im Bild nicht vorkommen.", ok: false, warum: "Sie kommen vor, aber nur als Zellen mit ähnlichen Werten." }
            ],
            erklaerung: "Vektordaten dagegen speichern Objekte mit Koordinaten (Linie für Straße, Fläche für Haus). Raster und Vektor ergänzen sich." }
        ]
      },
      {
        id: "Gg4", titel: "Vier Raumbegriffe", dauer: "ca. 10 Min.", quelle: "nach Schäfer/Everts (Hrsg.), Handbuch Praktiken und Raum (place, network, scale, territory), und Glasze/Mattissek, Handbuch Diskurs und Raum; Beispiele eigen",
        lernziel: "Vier Raumkonzepte der Humangeographie unterscheiden.",
        schritte: [
          { typ: "text", titel: "Was ist ein Raum?", absaetze: [
            "Die Humangeographie unterscheidet vier Blickrichtungen auf Räume: Place (Nähe, Eingebettetsein an einem Ort), Network (Verbindungen und Abhängigkeiten), Scale (Stufen, Hierarchien) und Territory (Grenzen, Ein- und Ausschluss).",
            "Ordne Beispiele zu."] },
          { typ: "zuordnen", frage: "Welches Beispiel passt zu welchem Begriff?",
            paare: [
              { links: "Der Dorfplatz mit dem Stammtisch", rechts: "Place" },
              { links: "Die Lieferkette eines Smartphones", rechts: "Network" },
              { links: "Gemeinde, Land, Bund, EU", rechts: "Scale" },
              { links: "Die Landesgrenze mit Passkontrolle", rechts: "Territory" }
            ],
            erklaerung: "Der Dorfplatz steht für Nähe und Verwurzelung. Die Lieferkette verbindet Orte über Kontinente. Gemeinde bis EU sind Stufen. Die Landesgrenze schließt ein und aus." },
          { typ: "wahl", frage: "Früher dachte man Räume als „gegebene, wesenhafte Ganzheiten“. Was ändert sich, wenn man sie als hergestellt denkt?",
            optionen: [
              { t: "Man fragt nicht mehr nur „Was ist dort?“, sondern „Wie wird dieser Raum durch Handeln, Sprache und Regeln hervorgebracht?“", ok: true },
              { t: "Man hält Räume für unwirklich.", ok: false, warum: "Hergestellt heißt nicht eingebildet. Die Frage ist, wie sie entstehen und sich ändern." },
              { t: "Man hört auf, Karten zu benutzen.", ok: false, warum: "Karten bleiben ein Werkzeug. Die Sicht darauf ändert sich." }
            ],
            erklaerung: "Das ist ein Wechsel der Frage: von der Beschreibung eines vorgefundenen Raums zur Untersuchung, wie Räume durch Handeln und Deutung entstehen." }
        ]
      },
      {
        id: "Gg5", titel: "Wasserbilanz eines Einzugsgebiets", dauer: "ca. 20 Min.", quelle: "nach Modul Meteorologie und Hydrologie (TU Dresden, Wasserkreislauf); die Gleichung N = V + A + ΔS ist die allgemeine Wasserhaushaltsgleichung; Zahlen selbst",
        lernziel: "Eine Wasserbilanz durch mehrere Einheitenwechsel rechnen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Ein Einzugsgebiet ist 250 km² groß. Der Jahresniederschlag N beträgt 820 mm, die Verdunstung V 500 mm. Der Gebietsspeicher (Boden, Grundwasser) nimmt um 30 mm ab (ΔS = −30 mm).",
            "Die Wasserhaushaltsgleichung lautet: N = V + A + ΔS. Daraus folgt der Abfluss A. Danach wechselst du mehrmals die Einheiten: mm, Mio. m³, m³/s, l/(s · km²).",
            "Das ist mühsam und soll es sein: Ein verrutschter Einheitenwechsel verfälscht alles."] },
          { typ: "rechnen", frage: "Wie groß ist der Abfluss A in Millimetern? Wie viel Wasser fließt im Jahr ab, in Millionen Kubikmetern? (1 mm Wasserhöhe auf 1 km² sind 1.000 m³.)",
            hinweis: "A = N − V − ΔS. Dann 350 mm = 0,350 m mal 250.000.000 m².",
            felder: [
              { label: "Abfluss A", einheit: "mm", loesung: 350, tol: 0 },
              { label: "Abflussvolumen", einheit: "Mio. m³", loesung: 87.5, tol: 0.1 }
            ],
            erklaerung: "A = 820 − 500 − (−30) = 350 mm. 0,350 m · 250.000.000 m² = 87,5 Millionen m³." },
          { typ: "rechnen", frage: "Wie groß ist der mittlere Abfluss in m³/s (365 Tage zu je 86.400 Sekunden, Antwort mit zwei Stellen), die Abflussspende in l/(s · km²) und der Abflussbeiwert A : N (zwei Stellen)?",
            hinweis: "87.500.000 durch 31.536.000. Dann 2.775 Liter je Sekunde durch 250 km². Zuletzt 350 durch 820.",
            felder: [
              { label: "Mittlerer Abfluss", einheit: "m³/s", loesung: 2.77, tol: 0.03 },
              { label: "Abflussspende", einheit: "l/(s·km²)", loesung: 11.1, tol: 0.2 },
              { label: "Abflussbeiwert", loesung: 0.43, tol: 0.01 }
            ],
            erklaerung: "87.500.000 : 31.536.000 ≈ 2,77 m³/s. 2.770 l/s : 250 km² ≈ 11,1 l/(s · km²). 350 : 820 ≈ 0,43: Etwa 43 % des Niederschlags fließen ab." },
          { typ: "wahl", frage: "Wie ändert sich der Abfluss A, wenn der Gebietsspeicher sich füllt (ΔS positiv)?",
            optionen: [
              { t: "Er wird kleiner, weil weniger Wasser für den Abfluss bleibt.", ok: true },
              { t: "Er wird größer.", ok: false, warum: "Was im Speicher bleibt, fließt nicht ab." },
              { t: "Er bleibt gleich.", ok: false, warum: "Bei gleichem Niederschlag und gleicher Verdunstung geht jede Speicherfüllung vom Abfluss ab." }
            ],
            erklaerung: "N = V + A + ΔS: Steigt ΔS, muss bei gleichem N und V das A sinken. So erklärt sich, warum ein ausgetrockneter Boden einen Regen zunächst schluckt." }
        ]
      }
    ],
    bonus: [{ id: "Gg6", titel: "Klimadiagramm deuten (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Bachelor Geographie, Studienordnung vom 25. April 2023 (Studienablaufplan und Modulbeschreibungen).",
      punkte: [
        "Studienbeginn nur zum Wintersemester, sechs Semester, 180 Leistungspunkte.",
        "Im 1. Semester stehen sechs Pflichtmodule zu je 5 Leistungspunkten: Grundlagen der Meteorologie und Hydrologie, Grundlagen der Geophysik, Geologie und Boden, Geographien des Urbanen, Wissenschaftliches Arbeiten in den Geowissenschaften und Kartographie. Das sind 24,5 Wochenstunden.",
        "Im 2. Semester folgen unter anderem Geomorphologie, Biogeographie, Gesellschaft und Raum, Raumordnung und Bodenrecht (10 Leistungspunkte) und Geostatistik.",
        "Mathematik und Physik werden auf Grundkurs-Abiturniveau vorausgesetzt. Die Spezialisierung ist bei der Einschreibung verbindlich, eine Umwahl ist einmal möglich. Das 4. Semester ist Mobilitätsfenster. Praxis: ein Tag Praktikum im 2. Semester, fünf Tage Regionalgeographische Geländepraxis im 6. Semester.",
        "Das Fach hat rund 20.741 Studierende, davon 52 % Frauen und 6 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Rechnung: 30 Leistungspunkte je Semester, ein Punkt steht für etwa 30 Arbeitsstunden, also 900 Stunden je Semester und rund 35 Stunden pro Woche inklusive Selbststudium (Studienordnung Geographie, TU Dresden 2023; eigene Rechnung)."
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Abbruch: etwa 30 % im Uni-Bachelor.", "Von den Studienanfängern 2016/17 im Uni-Bachelor Geographie haben schätzungsweise 30 % ohne Abschluss aufgehört. Zum Vergleich: Biologie 31 %, Chemie 52 %, Mathematik 59 %, Physik und Geowissenschaften 60 %. Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022, Anhang Tabelle A1)"],
        ["Es ist beides, Natur und Gesellschaft.", "Geophysik und Geologie mit Rechnen und Klausuren stehen neben Stadtgeographie, Raumordnung und Bodenrecht. Wer nur das eine mag, braucht beide Hälften im Grundstudium."],
        ["Viele Klausuren schon im 1. Semester.", "Vier Klausuren (Meteorologie und Hydrologie 120 Minuten, Geophysik 120, Geologie 90, Kartographie 90) plus Portfolio und eine komplexe Leistung."],
        ["Ein juristisch-planerischer Block.", "Raumordnung und Bodenrecht hat allein 10 Leistungspunkte und beginnt im 2. Semester: ein Rechtsblock in einem Fach, das man für ein Naturfach halten könnte."],
        ["Verbindliche Spezialisierung.", "Wer sich bei der Einschreibung für Humangeographie, Physische Geographie oder Geoinformatik entscheidet, kann nur einmal wechseln."],
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Studienordnung nennt behördliches Handeln, Öffentlichkeitsarbeit und Bildung, anwendungsbezogene Berufsfelder, Wirtschaft, öffentliche Verwaltung und ein weiterführendes Masterstudium.",
        "Die Bundesagentur führt Geograf/in als Studienberuf in zwei Berufsfeldern: Bau, Architektur, Vermessung (neben Stadt- und Regionalplaner/in, Landschaftsarchitekt/in, Geoinformatiker/in, Kartograf/in, Vermessungsingenieur/in) und Gesellschafts-, Geisteswissenschaften.",
        "Verwandte Studienberufe sind Geoinformatiker/in, Geoökologe/-ökologin und Hydrologe/Hydrologin. Ohne Studium geht es zum Beispiel über die Ausbildung zum Geomatiker oder zur Geomatikerin oder zum Vermessungstechniker."
      ],
      zahlen: [
        ["20.741", "Studierende im Fach Geografie (Wintersemester 2025/26)"],
        ["52 %", "davon Frauen"],
        ["6 %", "davon Ausländerinnen und Ausländer"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Bachelor Geographie, TU Dresden (2023), § 2; Bundesagentur für Arbeit, Berufe im Überblick (Ausgabe 2025)."
    }
  };

  window.FAECHER = window.FAECHER.concat([SPORT, GEOGRAFIE]);

  var REIHE = ["bwl", "informatik", "medizin", "psychologie", "jura", "sozialearbeit", "maschinenbau", "philosophie", "wirtschaftsinformatik", "elektrotechnik", "germanistik", "biologie", "erziehung", "mathematik", "physik", "chemie", "geschichte", "sport", "vwl", "geografie"];
  window.FAECHER.sort(function (a, b) { return REIHE.indexOf(a.id) - REIHE.indexOf(b.id); });
})();
