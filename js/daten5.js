/* Inhalte Schnupperstudium, Teil 5: Biologie (dreizehntes Fach, nur App_Match).
   Quellen: [Q] belegt im Ordner books/biologie, [E] eigene Formulierung (siehe stoff.md Abschnitt 19).
   Alle Zahlen in den Aufgaben sind konstruiert und nachgerechnet. Darwin gemeinfrei. KI-Prüfung 2026-11-11, Fachleute-Check offen (E6). */
(function () {
  "use strict";

  var BIOLOGIE = {
    id: "biologie", name: "Biologie", farbe: "#1f7a5c", symbol: "", aktiv: true,
    symbolSvg: '<path d="M5 19C5 10 11 5 20 4c0 9-5 15-13 15z"/><path d="M5 19c3-5 6-8 10-10"/><circle cx="17" cy="17" r="3.2"/><path d="M19.4 19.4L22 22"/>',
    dozent: "Frau Wald",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Alle Zahlen sind konstruiert.",
    kurz: "Lebewesen untersuchen und prüfen, ob ein Unterschied echt ist.",
    arbeitsweise: {
      titel: "Wie Biologie arbeitet",
      absaetze: [
        "Biologie untersucht Lebewesen auf allen Ebenen, vom Molekül über die Zelle und den Organismus bis zum Lebensraum. Die Studienordnung nennt als Ziel sichere Kenntnisse in Botanik, Zoologie, Molekular- und Zellbiologie, Genetik und Humanbiologie.",
        "Dazu gehört das Experiment: Man zählt, misst oder kreuzt, und prüft dann, ob ein Unterschied echt ist oder Zufall. Die Lehrbücher zeigen die Breite:"
      ],
      punkte: [
        "Zelle und Molekül: Biochemie, Zellbiologie, Genetik (zum Beispiel Alberts, Molekularbiologie der Zelle, über 1.600 Seiten).",
        "Organismen: Botanik, Zoologie, Mikrobiologie.",
        "Population und Evolution: Ökologie, Vererbung, natürliche Auslese (Darwin).",
        "Statistik gehört dazu, damit man Messwerte nicht überdeutet."
      ],
      fussnote: "Quellen: Studienordnung Molekulare Biologie und Biotechnologie (Bachelor), TU Dresden, 7.8.2018, § 2; Studienordnung Biologie (Lehramt an Gymnasien), TU Dresden, 21.08.2026, § 2; Munk, Taschenlehrbuch Biologie; Campbell, Biologie; Alberts, Molekularbiologie der Zelle; Darwin, Die Entstehung der Arten. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Bi1", titel: "Erbsen kreuzen", dauer: "ca. 15 Min.", quelle: "konstruierte Zahlen, nach Munk, Taschenlehrbuch Biologie: Genetik (Mendel-Regeln, Zahlenverhältnisse, χ²-Test)",
        lernziel: "Mendel-Regeln anwenden und Zufall von Unterschied trennen.",
        schritte: [
          { typ: "text", titel: "Der Versuch", absaetze: [
            "Bei Erbsen ist gelbe Samenfarbe dominant (A) über grün (a). Eine Pflanze mit dem Erbgut Aa hat also gelbe Samen, trägt aber auch die Anlage für grün.",
            "Kreuzt man zwei solche Pflanzen (Aa mal Aa), erhält man gelbe und grüne Samen im Verhältnis 3 zu 1. Eine Testkreuzung (Aa mal aa) ergibt 1 zu 1. Bei zwei unabhängigen Merkmalen gilt 9 zu 3 zu 3 zu 1."] },
          { typ: "rechnen", frage: "Du kreuzt Aa mal Aa und erntest 160 Samen. Wie viele erwartest du?",
            hinweis: "3 zu 1 heißt: Von vier Samen sind drei gelb und einer grün.",
            felder: [
              { label: "Gelbe Samen", loesung: 120, tol: 0 },
              { label: "Grüne Samen", loesung: 40, tol: 0 }
            ],
            erklaerung: "160 geteilt durch 4 ergibt 40. Drei Viertel sind gelb (120), ein Viertel grün (40)." },
          { typ: "rechnen", frage: "Jetzt eine Testkreuzung Aa mal aa mit 160 Samen, und eine Kreuzung mit zwei Merkmalen (AaBb mal AaBb) mit 160 Samen im Verhältnis 9 zu 3 zu 3 zu 1.",
            hinweis: "Testkreuzung: 1 zu 1. Zwei Merkmale: 16 Teile, also 160 geteilt durch 16.",
            felder: [
              { label: "Testkreuzung: gelbe Samen", loesung: 80, tol: 0 },
              { label: "Zwei Merkmale: Gruppe mit 9 Teilen", loesung: 90, tol: 0 },
              { label: "Zwei Merkmale: Gruppe mit 1 Teil", loesung: 10, tol: 0 }
            ],
            erklaerung: "Testkreuzung: 80 zu 80. Zwei Merkmale: Ein Teil sind 160 durch 16, also 10; die Gruppen haben 90, 30, 30 und 10 Samen." },
          { typ: "wahl", frage: "Du zählst wirklich 62 gelbe und 18 grüne Samen (80 insgesamt, erwartet wären 60 und 20). Hast du dich verzählt, oder passt das zu 3 zu 1?",
            optionen: [
              { t: "Das passt: kleine Abweichungen vom erwarteten Verhältnis sind normal und Zufall.", ok: true },
              { t: "Das widerlegt Mendel: Es müssten genau 60 und 20 sein.", ok: false, warum: "Auch Mendel erhielt immer leichte Abweichungen. Die Natur würfelt bei jeder Befruchtung neu." },
              { t: "Du hast dich bestimmt verzählt.", ok: false, warum: "Nicht nötig. Solche Abweichungen sind ohne Zählfehler zu erwarten." }
            ],
            erklaerung: "Mit dem χ²-Test rechnet man es nach: (62 − 60)² : 60 plus (18 − 20)² : 20 ergibt etwa 0,27. Erst ab etwa 3,84 (bei zwei Gruppen, 5 % Irrtumsgrenze) würde man die 3-zu-1-Annahme verwerfen. Hier ist die Abweichung also Zufall." }
        ]
      },
      {
        id: "Bi2", titel: "Bakterien wachsen", dauer: "ca. 10 Min.", quelle: "konstruierte Zahlen, nach Munk, Taschenlehrbuch Biologie: Mikrobiologie (Generationszeit, Wachstumsphasen)",
        lernziel: "Exponentielles Wachstum rechnen und die Wachstumsphasen kennen.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Eine Bakterienzelle teilt sich alle 20 Minuten in zwei. Die Zeit bis zur Verdopplung heißt Generationszeit.",
            "Nach der ersten Teilung sind es 2 Zellen, nach der zweiten 4, dann 8, und so weiter."] },
          { typ: "rechnen", frage: "Wie viele Zellen sind es nach 2 Stunden und nach 6 Stunden, wenn du mit einer Zelle beginnst und nichts das Wachstum bremst?",
            hinweis: "2 Stunden sind 6 Teilungen, 6 Stunden sind 18 Teilungen. Nach n Teilungen sind es 2 hoch n Zellen.",
            felder: [
              { label: "Zellen nach 2 Stunden", loesung: 64, tol: 0 },
              { label: "Zellen nach 6 Stunden", loesung: 262144, tol: 0 }
            ],
            erklaerung: "2 hoch 6 ist 64. 2 hoch 18 ist 262.144. Aus einer Zelle werden in vier Stunden mehr als viertausendmal so viele." },
          { typ: "wahl", frage: "Im Labor sieht die Kurve in einer Nährlösung anders aus: erst flach, dann steil, dann wieder flach. Was bedeutet der erste flache Abschnitt?",
            optionen: [
              { t: "Die Zellen stellen sich auf die neue Umgebung ein, bevor sie sich teilen (Anlaufphase, lag-Phase).", ok: true },
              { t: "Die Hälfte der Zellen stirbt zuerst.", ok: false, warum: "Das ist nicht gemeint. In der Anlaufphase passen sich die Zellen an, zum Beispiel schalten sie nötige Gene an." },
              { t: "Das Medium ist schon verbraucht.", ok: false, warum: "Verbrauchtes Medium bremst erst am Ende, wenn die Kurve wieder flach wird." }
            ],
            erklaerung: "Die Kurve hat mehrere Phasen: Anlauf, dann exponentielles Wachstum, dann bremst der Mangel an Nährstoff oder Platz. Die Rechnung 2 hoch n gilt nur für die steile Mitte. Deshalb füllt keine Kultur ewig den Raum." }
        ]
      },
      {
        id: "Bi3", titel: "Einen Versuch planen", dauer: "ca. 10 Min.", quelle: "eigene Aufgabe zur Versuchsplanung (Variable, Kontrolle, Wiederholung); Hintergrund Rasch u. a., Quantitative Methoden 1",
        lernziel: "Einen fairen Versuch bauen: eine Sache ändern, alles andere gleich halten.",
        schritte: [
          { typ: "text", titel: "Die Behauptung", absaetze: [
            "Eine Gärtnerin behauptet: „Tomatenpflanzen wachsen mit Dünger besser.“ Du sollst das prüfen.",
            "In der Biologie heißt das: einen Versuch planen. Ein fairer Versuch ändert genau eine Sache und hält alles andere gleich."] },
          { typ: "einteilen", frage: "Ordne zu: Was ist was in deinem Versuch?",
            kategorien: ["Ändere ich", "Halte ich gleich", "Messe ich", "Kontrolle"],
            items: [
              { t: "Mit Dünger oder ohne", k: 0 },
              { t: "Licht, Wassermenge, Topfgröße und Erde", k: 1 },
              { t: "Höhe der Pflanze nach 14 Tagen", k: 2 },
              { t: "Pflanzen, die keinen Dünger bekommen", k: 3 }
            ],
            hinweis: "Die Kontrolle ist die Vergleichsgruppe, bei der du die eine Sache nicht änderst.",
            erklaerung: "Geändert wird nur der Dünger. Licht, Wasser, Topf und Erde müssen gleich bleiben, sonst weiß man nicht, woher ein Unterschied kommt. Die Kontrolle ist die Gruppe ohne Dünger. Gemessen wird die Höhe." },
          { typ: "wahl", frage: "Du hast Platz für 10 Pflanzen. Wie verteilst du sie?",
            optionen: [
              { t: "5 mit und 5 ohne Dünger, zufällig verteilt auf den Platz.", ok: true },
              { t: "1 mit Dünger, 9 ohne.", ok: false, warum: "Eine einzelne Pflanze kann zufällig besonders groß oder klein sein. Du brauchst mehrere je Gruppe." },
              { t: "Alle 10 mit Dünger, vorher kenne ich ja die normale Größe.", ok: false, warum: "Ohne Vergleichsgruppe weißt du nicht, ob der Dünger oder etwas anderes (Wetter, Jahreszeit) gewirkt hat." }
            ],
            erklaerung: "Mehrere Pflanzen je Gruppe gleichen Zufall aus, die Verteilung per Zufall verhindert, dass die besten Plätze nur eine Gruppe bekommt. Wie viele Pflanzen man braucht, zeigt die nächste Aufgabe „Ist der Unterschied echt?“: Sie nimmt die Messwerte aus diesem Versuch." }
        ]
      },
      {
        id: "Bi4", titel: "Vermehrung und Auslese", dauer: "ca. 15 Min.", quelle: "Zitat und Linné-Beispiel: Darwin, Die Entstehung der Arten, 3. Kap. (gemeinfrei); Käferzahlen konstruiert",
        lernziel: "Warum Lebewesen sich stärker vermehren, als die Welt tragen kann, und wie Auslese ein Merkmal verschiebt.",
        schritte: [
          { typ: "text", titel: "Darwins Rechnung", absaetze: [
            "Darwin fragt, wie schnell sich Lebewesen vermehren könnten. Er wählt den Elefanten, das am langsamsten sich vermehrende bekannte Tier, und rechnet vor:",
            "Der Satz steht im Kapitel „Der Kampf um’s Dasein“."],
            zitat: "Verhält es sich so, dann würden nach Verlauf von 740–750 Jahren nahezu neunzehn Millionen Elephanten, Nachkömmlinge des ersten Paares, am Leben sein.",
            zitatQuelle: "Charles Darwin, Die Entstehung der Arten, Kapitel „Der Kampf um’s Dasein“" },
          { typ: "rechnen", frage: "Darwin nennt auch eine Pflanze, die jedes Jahr nur zwei Samen erzeugt, die wieder aufgehen. Wie viele Pflanzen sind es nach 20 Jahren?",
            hinweis: "Jedes Jahr verdoppelt sich die Zahl: 2 hoch 20.",
            felder: [{ label: "Pflanzen nach 20 Jahren", loesung: 1048576, tol: 0 }],
            erklaerung: "2 hoch 20 ist 1.048.576, also gut eine Million. Darwin nennt dafür den Wert „eine Million“. Aus nur zwei Samen pro Pflanze wird in 20 Jahren ein ganzes Feld." },
          { typ: "wahl", frage: "Trotzdem ist die Erde nicht voller Elefanten oder Pflanzen. Warum?",
            optionen: [
              { t: "Die meisten Nachkommen sterben: Futter, Platz, Feinde und Krankheiten begrenzen die Zahl.", ok: true },
              { t: "Die Rechnung stimmt nicht, Lebewesen vermehren sich nur langsam.", ok: false, warum: "Die Rechnung stimmt. Gerade deshalb muss die Mehrzahl der Nachkommen wieder verschwinden." },
              { t: "Die Natur hat für jedes Tier genau so viel Platz vorgesehen.", ok: false, warum: "Das ist keine Erklärung, sondern eine Behauptung. Die Zahl ergibt sich daraus, wie viele überleben." }
            ],
            erklaerung: "Weil sich mehr Nachkommen bilden als überleben, entscheidet etwas, wer überlebt. Das ist der Kern von Darwins Gedanken zur natürlichen Auslese." },
          { typ: "text", titel: "Auslese im Rechenbeispiel", absaetze: [
            "Eine Käferpopulation hat 100 Tiere: 20 grüne und 80 braune. Vögel fressen die Hälfte der grünen Käfer (sie fallen auf dem Boden auf) und 10 % der braunen. Die Überlebenden pflanzen sich gleich stark fort, sodass die Anteile gleich bleiben."] },
          { typ: "rechnen", frage: "Wie groß ist der Anteil grüner Käfer nach der ersten und nach der zweiten Vogelrunde?",
            hinweis: "Runde 1: 20 mal 0,5 sind 10 grüne; 80 mal 0,9 sind 72 braune. Anteil: 10 geteilt durch 82. Runde 2 rechnest du mit den neuen Anteilen weiter.",
            felder: [
              { label: "Grüner Anteil nach Runde 1", einheit: "%", loesung: 12.2, tol: 0.2 },
              { label: "Grüner Anteil nach Runde 2", einheit: "%", loesung: 7.2, tol: 0.2 }
            ],
            erklaerung: "Runde 1: 10 grüne und 72 braune, Anteil 10 : 82, etwa 12,2 %. Runde 2: Grün 0,122 mal 0,5 gleich 0,061; braun 0,878 mal 0,9 gleich 0,790; Anteil 0,061 : 0,851, etwa 7,2 %. Ein Merkmal, das häufiger gefressen wird, wird Runde für Runde seltener." }
        ]
      },
      {
        id: "Bi5", titel: "Ist der Unterschied echt?", dauer: "ca. 20 Min.", quelle: "konstruierte Zahlen, nach Rasch u. a., Quantitative Methoden 1 (Mittelwert, Standardabweichung, t-Test, Freiheitsgrade)",
        lernziel: "Mittelwert und Streuung berechnen und sehen, dass wenige Messungen nicht reichen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Der Düngerversuch aus „Einen Versuch planen“ ist fertig. Höhe der Tomatenpflanzen nach 14 Tagen, in Zentimetern:",
            "Ohne Dünger: 12, 14, 13, 15, 11. Mit Dünger: 14, 16, 13, 17, 15.",
            "Du wirst Mittelwerte und eine Standardabweichung rechnen. Das ist mühsam und soll es sein: Biologinnen und Biologen rechnen das ständig."] },
          { typ: "rechnen", frage: "Berechne die beiden Mittelwerte und die Standardabweichung der Gruppe ohne Dünger.",
            hinweis: "Mittelwert: Summe geteilt durch 5. Standardabweichung: Abweichungen vom Mittel quadrieren, addieren, durch 4 teilen (Anzahl minus 1), Wurzel ziehen.",
            felder: [
              { label: "Mittelwert ohne Dünger", einheit: "cm", loesung: 13, tol: 0 },
              { label: "Mittelwert mit Dünger", einheit: "cm", loesung: 15, tol: 0 },
              { label: "Standardabweichung ohne Dünger", einheit: "cm", loesung: 1.58, tol: 0.03 }
            ],
            erklaerung: "Ohne Dünger: 65 durch 5 ist 13. Abweichungen −1, 1, 0, 2, −2; Quadrate 1, 1, 0, 4, 4; Summe 10; geteilt durch 4 gibt 2,5; Wurzel etwa 1,58. Mit Dünger: Mittel 15 und dieselbe Streuung 1,58." },
          { typ: "rechnen", frage: "Ein t-Test vergleicht beide Gruppen. Hier ist t gleich Mittelwertunterschied geteilt durch Wurzel aus (s² durch n für beide Gruppen zusammen). Wie groß ist t?",
            vorgabe: "Unterschied 2 cm. Je Gruppe s² = 2,5 und n = 5.",
            hinweis: "2,5 durch 5 ist 0,5, für zwei Gruppen zusammen 1. Wurzel aus 1 ist 1.",
            felder: [{ label: "t", loesung: 2, tol: 0.05 }],
            erklaerung: "t = 2 durch Wurzel aus (0,5 + 0,5) = 2. Bei 8 Freiheitsgraden müsste t für die 5-%-Grenze mindestens etwa 2,31 betragen." },
          { typ: "wahl", frage: "Der Wert t = 2,0 liegt unter 2,31. Was folgt?",
            optionen: [
              { t: "Mit nur 5 Pflanzen je Gruppe ist nicht belegt, dass der Dünger wirkt. Er könnte wirken, der Versuch ist aber zu klein.", ok: true },
              { t: "Dünger wirkt nicht.", ok: false, warum: "Das kann man auch nicht sagen. Der Versuch beweist nur nichts, in keine Richtung." },
              { t: "Der Dünger wirkt sicher, denn der Mittelwert ist höher.", ok: false, warum: "Bei so wenigen Pflanzen kann ein Unterschied von 2 cm leicht Zufall sein." }
            ],
            erklaerung: "Bei gleichen Mittelwerten und gleicher Streuung, aber 20 Pflanzen je Gruppe, wäre t gleich 2 durch Wurzel aus (2,5 durch 20 plus 2,5 durch 20), also 4,0. Dann wäre der Unterschied deutlich. Mehr Pflanzen sind in der Biologie oft die beste Verbesserung. Hier siehst du das Unbequeme am Fach: Man misst viel, rechnet viel und darf trotzdem manchmal nur sagen: „Das lässt sich nicht sicher sagen.“" }
        ]
      }
    ],
    bonus: [{ id: "Bi6", titel: "Ein Mikroskopbild beschreiben (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Bachelor Molekulare Biologie und Biotechnologie (Studienordnung vom 7. August 2018). Das ist der Bachelor der Fakultät Biologie mit molekularem Schwerpunkt, kein allgemeiner Biologie-Bachelor. Andere Hochschulen weichen ab.",
      punkte: [
        "Sechs Semester, 180 Leistungspunkte, Studienbeginn nur zum Wintersemester. Das 5. Semester ist ein Mobilitätsfenster. 20 Pflichtmodule und vier bis fünf Wahlpflichtmodule, die Wahl ist verbindlich, eine Umwahl ist nur einmal möglich.",
        "1. Semester: sechs Module zu je 5 Punkten, nämlich Einführung in die angewandte molekulare Biologie und Biotechnologie, Zellbiologie und Molekulargenetik, Anorganische Chemie, Organische Chemie, Physik und Mathematik. Das sind 24 Semesterwochenstunden. Mathematik und Physik werden auf Grundkurs-Abiturniveau vorausgesetzt.",
        "2. Semester: Biochemie (10 Punkte, mit Praktikum), Molekulare Bioanalytik, Biostatistik, Bau und Funktion der Pflanzen und der Tiere sowie ein Modul zu Wissenschaftlichem Arbeiten und Publizieren.",
        "Später folgen unter anderem Tier- und Pflanzenphysiologie, Mikrobiologie, Gentechnologie, Evolution und Biodiversität, zwei Tätigkeitseinblicke (Biotechnologie und Biologie) als Exkursion von je drei Wochen und Recht und Regularien. Am Ende stehen eine Forschungsspezialisierung, die Bachelorarbeit (12 Punkte) und ein Kolloquium (3 Punkte).",
        "Praktika sind von Anfang an Teil der Module, zum Beispiel in Chemie, Physik, Biochemie und Mikrobiologie. Geprüft wird meist mit Klausuren von 90 bis 120 Minuten, dazu kommen unbenotete Praktikumsprotokolle.",
        "Das Fach hat rund 55.860 Studierende, davon 67 % Frauen (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "TU Dresden: 30 Leistungspunkte je Semester, ein Punkt steht für 30 Arbeitsstunden, das sind 900 Stunden je Semester und etwa 35 Stunden pro Woche inklusive Selbststudium. Im 1. Semester sind davon 24 Wochenstunden Präsenz. (Studienordnung 2018; eigene Rechnung)"
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Abbruch: etwa 31 % im Uni-Bachelor.", "Von den Studienanfängern 2016/17 im Uni-Bachelor Biologie haben schätzungsweise 31 % ohne Abschluss aufgehört. Zum Vergleich: Chemie 52 %, Mathematik 59 %, Physik und Geowissenschaften 60 %, Geographie 30 %. Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022, Anhang Tabelle A1)"],
        ["Viel Stoff, viel Praktikum.", "Die großen Lehrbücher haben über 1.600 Seiten (Alberts) und über 1.800 Seiten (Campbell). In der Studienordnung verlangen mehrere Pflichtmodule ein Praktikum, dazu Exkursionen bis zu vier Tagen."],
        ["Statistik gehört zum Fach.", "Wie in der Aufgabe „Ist der Unterschied echt?“ reicht es nicht, zwei Mittelwerte zu vergleichen. Man muss rechnen, ob der Unterschied belastbar ist, und manchmal bleibt nur: „Das lässt sich nicht sicher sagen.“"],
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Bundesagentur nennt im Berufsfeld Naturwissenschaften als Studienberufe unter anderem Biologe/Biologin, Molekularbiologe/-biologin, Mikrobiologe/-biologin, Biochemiker/in, Bioinformatiker/in, Meeresbiologe/-biologin, Neurowissenschaftler/in, Toxikologe/Toxikologin und Epidemiologe/Epidemiologin.",
        "Beschäftigung gibt es vor allem in technischer und chemischer Untersuchung, an Universitäten und Forschungseinrichtungen, in Chemie, Pharmazie, Gesundheitswesen, Nahrungsmittelherstellung und öffentlicher Verwaltung.",
        "Ohne Studium geht es zum Beispiel über die Ausbildung zur Biologielaborantin oder zum Biologielaboranten (dual) oder zur Biologisch-technischen Assistentin (schulisch).",
        "Die Studienordnung des Bachelors nennt als Ziele, die wissenschaftliche Laufbahn in Biologie und Biotechnologie fortzusetzen oder nach Einarbeitung molekularbiologische und biotechnologische Aufgaben in der Praxis zu übernehmen. Das Lehramt ist ein eigener Weg: Die Lehramts-Studienordnung bereitet auf den Vorbereitungsdienst für das Gymnasium vor."
      ],
      zahlen: [
        ["55.860", "Studierende im Fach Biologie (Wintersemester 2025/26)"],
        ["67 %", "davon Frauen"],
        ["17,3 %", "früher Abbruch im Uni-Bachelor Mathematik und Naturwissenschaften (Gruppe)"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende, Studienverlaufsstatistik); Bundesagentur für Arbeit, Berufe im Überblick, Berufsfeld Naturwissenschaften (Ausgabe 2025). Die BA nennt dort Berufe und Branchen, keine Stellenzahlen für Biologie."
    }
  };

  window.FAECHER = window.FAECHER.concat([BIOLOGIE]);

  /* Reihenfolge der Hörsäle nach Zahl der Studierenden (Destatis): Biologie (55.860) steht hinter Germanistik (60.135) und vor VWL (21.586). */
  var REIHE = ["bwl", "informatik", "medizin", "psychologie", "jura", "sozialearbeit", "maschinenbau", "philosophie", "wirtschaftsinformatik", "elektrotechnik", "germanistik", "biologie", "vwl"];
  window.FAECHER.sort(function (a, b) { return REIHE.indexOf(a.id) - REIHE.indexOf(b.id); });
})();
