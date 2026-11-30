/* Zusätzliche Wischkarten zum Studium selbst (Aufbau, Prüfungen, Lernform, Pflichtanteile). Alle Angaben stammen aus den Seiten „Alltag im ersten Studienjahr“ und „Wie … arbeitet“ in daten*.js (Beispiel-Studienordnungen, andere Hochschulen weichen ab). Neu 2026-11-13.
   Aufbau: window.KARTEN_STUDIUM[fachId] = [[Überschrift, Text], ...]; Kartenid = fachId + "-s" + Position. */
window.KARTEN_STUDIUM = {
  bwl: [
    ["Dazu Analysis, Lineare Algebra und Statistik, nicht nur Betriebswirtschaft.", "Im Beispiel TU Dresden gehören neben Rechnungswesen, Marketing und VWL auch Analysis, Lineare Algebra sowie Deskriptive und Induktive Statistik zum Pflichtbereich. Dazu kommen Privatrecht und 135 Stunden Berufspraxis. (Studienordnung TU Dresden 2024)"]
  ],
  informatik: [
    ["Im ersten Semester: Algebra, Analysis, Programmieren und Hardware zugleich.", "Im Beispiel TU Dresden stehen im 1. Semester Lineare Algebra und Analysis (9 Punkte), Programmierung und RoboLab (9), Technische Informatik (5), Mensch-Computer-Interaktion (5) und Schlüsselkompetenzen (5). Das sind 30 Leistungspunkte. (Studienordnung TU Dresden 2025)"]
  ],
  medizin: [
    ["Das Studium beginnt mit Biologie, Chemie und Physik, nicht am Krankenbett.", "Im ersten Jahr kommen Biologie, Chemie und Physik als Grundlage, darauf bauen Anatomie, Biochemie und Physiologie auf. Dazu gehören Bausteine zu Kommunikation, Ethik, Recht und wissenschaftlichem Arbeiten. (Beispiel TU Dresden und Uni Leipzig)"]
  ],
  psychologie: [
    ["Pflicht: Versuchspersonenstunden und ein Berufspraktikum von sechs Wochen.", "Im Beispiel TU Dresden nimmst du selbst an Studien teil, um Forschung von innen zu sehen. Dazu kommen ein Orientierungspraktikum und ein Berufspraktikum von sechs Wochen. (Studienordnung TU Dresden, ab WS 2025/26)"]
  ],
  jura: [
    ["Gesetz lesen, Fälle lösen, Klausuren üben: Das ist die Lernform.", "Im ersten Jahr stehen Vorlesungen zu BGB Allgemeiner Teil, Schuldrecht, Strafrecht, Staatsorganisationsrecht und Grundrechten. Die Hauptleistung sind Klausuren. (Beispiel Uni Halle und Uni Leipzig)"]
  ],
  sozialearbeit: [
    ["20 Wochen Praktikum in Vollzeit mitten im Studium.", "Im Beispiel Evangelische Hochschule Berlin gehört im 4. Semester ein Praktikum von 20 Wochen Vollzeit zum Studium, insgesamt sieben Semester. Anderswo folgt stattdessen ein Anerkennungsjahr nach der Bachelorarbeit. (Stand 2025)"]
  ],
  maschinenbau: [
    ["Im ersten Semester: Mathe, Statik, CAD, Physik und Werkstoffe.", "Die ersten Pflichtmodule im Beispiel TU Dresden: Grundlagen der Mathematik, Technische Mechanik – Statik, Konstruktionslehre und CAD, Physik und Werkstofftechnik, je 5 Punkte. Dazu Nachhaltigkeit mit 2 Punkten. (Studienordnung TU Dresden 2026)"],
    ["Später wählst du eines von acht Profilen.", "Zur Auswahl stehen unter anderem Energietechnik, Fahrzeug- und Schienenfahrzeugtechnik, Leichtbau, Luft- und Raumfahrttechnik und Produktionstechnik. (Beispiel TU Dresden)"]
  ],
  philosophie: [
    ["Fünf Pflichtmodule im Grundstudium, meist mit 90 Minuten Klausur.", "Im Beispiel TU Dresden: Praktische Philosophie, Theoretische Philosophie, Logik, Geschichte der Philosophie und Wissenschaftliches Arbeiten. Jedes Modul hat 5 Punkte, die Prüfung ist meist eine Klausur über 90 Minuten. (Studienordnung 2023)"]
  ],
  wirtschaftsinformatik: [
    ["Im ersten Semester: Programmieren, Statistik, Software Engineering und Analysis.", "Im Beispiel Universität Duisburg-Essen stehen im 1. Semester Programmierung, Induktive Statistik, Software Engineering und Analysis für Informatiker und Wirtschaftsinformatiker. Das sind 30 Credits. (Modulhandbuch SS 2026)"],
    ["Ein Praxissemester gehört an manchen Hochschulen dazu.", "In Kempten (Bayern) dauert das Studium sieben Semester, das Praxissemester liegt im 5. Semester. An der TU Dresden sind es sechs Semester mit einem Praktikum. Die Regeln hängen von der Hochschule ab."]
  ],
  elektrotechnik: [
    ["Der Anfang: Gleichstrom, Wechselstrom, Ingenieurmathematik und Physik.", "Der Anfangsstoff folgt den Standardwerken: Gleichstromnetzwerke, Wechselstromtechnik, Mathematik für Ingenieure und Physik. 180 Punkte entsprechen 5.400 Arbeitsstunden in sechs Semestern. (Beispiel TU Chemnitz 2026)"]
  ],
  germanistik: [
    ["Viel Lesen: rund 35 Stunden pro Woche mit Selbststudium.", "Ein Punkt steht für 30 Arbeitsstunden, ein Semester hat 30 Punkte. Das sind rund 35 Stunden pro Woche inklusive Selbststudium, und viel davon ist Lesen. (Eigene Rechnung nach der Studienordnung TU Dresden 2020)"],
    ["Meist als Kombination mit einem zweiten Hauptfach.", "Im Beispiel TU Dresden hat das erste Hauptfach 80 Punkte, das zweite 70, dazu 20 Punkte Allgemeine Qualifikationen. Studienbeginn ist nur zum Wintersemester. Mindestens ein Fremdsprachenmodul ist Pflicht."],
    ["Auch ältere Literatur und Sprachgeschichte gehören dazu.", "Im 1. Semester stehen Neuere deutsche Literatur sowie Germanistische Linguistik und Sprachgeschichte, im 2. Semester Ältere deutsche Literatur. Jeweils gibt es Einführungskurs, Übung und Tutorium."]
  ],
  wirtschaftsingenieur: [
    ["Im ersten Semester sechs Klausuren, die längste dauert 150 Minuten.", "Im Beispiel TU Dresden sind es sechs Module zu je 5 Punkten, etwa 25 Wochenstunden. Die Klausur Grundlagen der Elektrotechnik dauert 150 Minuten. Es ist ein Diplom mit zehn Semestern."]
  ],
  bauingenieur: [
    ["Übungsaufgaben sind Voraussetzung zur Prüfung.", "Im Beispiel TU Dresden sind das 50 Stunden in Mechanik, 50 Stunden in Bauinformatik und 100 Stunden in Baukonstruktion. Erst dann darfst du zur Prüfung. (Studienordnung 2020, Diplom)"],
    ["Klausuren von 120 bis 180 Minuten schon im ersten Semester.", "Mechanik und Mathematik haben je 120 Minuten Klausur, Umweltwissenschaften und Betriebswirtschaft 180 Minuten. Das Semester hat 30 Wochenstunden. (Beispiel TU Dresden)"],
    ["Später wählst du eine von sechs Vertiefungen.", "Zur Auswahl stehen Konstruktiver Ingenieurbau, Baubetriebswesen, Stadtbauwesen und Verkehr, Wasserbau und Umwelt, Computational Engineering oder Gebäude-Energie-Management. Das Studium dauert zehn Semester."]
  ],
  biologie: [
    ["20 Pflichtmodule und vier bis fünf Wahlpflichtmodule, die Wahl gilt verbindlich.", "Im Beispiel TU Dresden (Bachelor Molekulare Biologie und Biotechnologie, kein allgemeiner Biologie-Bachelor) gibt es sechs Semester. Umwählen darfst du nur einmal. (Studienordnung 2018)"],
    ["Im ersten Semester: Zellbiologie, Chemie, Physik und Mathe, noch kaum Tiere und Pflanzen.", "Sechs Module zu je 5 Punkten, 24 Wochenstunden: Zellbiologie und Molekulargenetik, Anorganische und Organische Chemie, Physik, Mathematik und eine Einführung in die molekulare Biologie. Pflanzen und Tiere folgen im 2. Semester."],
    ["Praktika von Anfang an und zweimal drei Wochen Exkursion.", "Praktika gehören zu Chemie, Physik, Biochemie und Mikrobiologie. Die zwei Tätigkeitseinblicke (Biotechnologie und Biologie) sind Exkursionen von je drei Wochen. Geprüft wird meist mit Klausuren von 90 Minuten und unbenoteten Protokollen."],
    ["Im 2. Semester: Biostatistik und wissenschaftliches Publizieren.", "Du lernst, Messwerte zu prüfen und wie man Ergebnisse schreibt und veröffentlicht. Am Ende stehen eine Bachelorarbeit mit 12 Punkten und ein Kolloquium mit 3 Punkten."]
  ],
  erziehung: [
    ["Neun Semester im alten Diplom, dazu ein halbes Jahr Hauptpraktikum.", "Im Beispiel TU Dresden (Diplom Sozialpädagogik und Sozialarbeit, Studienordnung 1997, ein altes Diplom und kein heutiger Bachelor) zählt das sechsmonatige Hauptpraktikum nicht zur Regelstudienzeit."],
    ["Grundstudium: 72 Wochenstunden, davon 28 Sozialpädagogik und 14 Allgemeine Pädagogik.", "Dazu kommen Forschungsmethoden (8), Recht (4), Studium generale (4), Sprachen (4) und ein Nebenfach Soziologie oder Psychologie (10). Das sind im Mittel 18 Wochenstunden je Semester. (Beispiel Studienordnung 1997)"],
    ["Zwei Praktika: acht Wochen im Grundstudium und ein halbes Jahr danach.", "Das Grundpraktikum liegt in der Regel in der vorlesungsfreien Zeit des 2. Semesters, das Hauptpraktikum nach dem 5. Semester. Beide brauchen einen Praktikumsbericht."],
    ["Geprüft wird mit Referat, Bericht, Hausarbeit oder Klausur.", "Leistungsnachweise bekommst du nur bei regelmäßiger Teilnahme. Zum Anfang gehören eine Einführung mit Tutorien in Kleingruppen und eine mehrtägige Exkursion."]
  ],
  anglistik: [
    ["Im ersten Semester: Sprachwissenschaft, Literaturwissenschaft und ein Sprachlernseminar.", "Im Beispiel TU Dresden sind das 12 Wochenstunden. Die beiden Basismodule enden mit 90 Minuten Klausur plus Lektüreaufgabe, das Seminar Pronunciation, Intonation, Grammar mit einem Portfolio."],
    ["Pro Basismodul 60 Stunden Präsenz und 90 Stunden Selbststudium.", "Jedes Basismodul hat 150 Stunden Aufwand. Der größere Teil davon liegt also bei dir, mit Lesen und Vorbereiten."]
  ],
  mathematik: [
    ["Ein einziges Gegenbeispiel genügt gegen eine falsche Allaussage.", "Ein schwarzer Schwan widerlegt „Alle Schwäne sind weiß“. Genau so arbeitet das Fach: erst wer für alle Fälle begründet, hat etwas gezeigt."],
    ["Im ersten Semester: Analysis, Lineare Algebra und Programmieren.", "Im Beispiel TU Dresden haben Analysis und Lineare Algebra je 9 Punkte mit vier Stunden Vorlesung und zwei Stunden Übung pro Woche. Programmieren hat 6 Punkte. Im 2. Semester folgen die weiterführenden Teile. (Studienordnung 2019)"],
    ["Zur Klausur kommst du nur über Übungsaufgaben.", "Vor der Klausur von 90 Minuten musst du eine Sammlung modulbegleitender Aufgaben bestehen: Die Hälfte der Gesamtpunkte ist nötig. Von 270 Stunden Aufwand in der Analysis sind 180 Selbststudium."],
    ["Nicht nur reine Mathematik: Algebra, Numerik, Stochastik und ein Nebenfach.", "Das Studium umfasst Algebra, Analysis, Geometrie, Numerische Mathematik, Stochastik und Wissenschaftliches Rechnen. Dazu kommen 14 Pflichtmodule, 8 Wahlpflichtmodule und ein Nebenfach aus Technik, Natur oder Wirtschaft."]
  ],
  gesundheit: [
    ["Im ersten Semester 15 Wochenstunden, drei von vier Modulen ohne Note.", "Im Beispiel Charité Berlin sind es vier Module mit 30 Punkten. Das sind rund 225 Stunden Präsenz im Semester, der Rest ist Selbststudium. (Studienordnung 2022)"],
    ["Zum Anfang gehören Biowissenschaften und Sozialwissenschaften.", "Grundlagen Biowissenschaften und Grundlagen Sozialwissenschaften haben je 8 Punkte. Die Sozialwissenschaften enden mit einer Klausur von 60 Minuten."]
  ],
  physik: [
    ["Sechs Module Experimentalphysik, jede Klausur dauert 180 Minuten.", "Im Beispiel TU Dresden: Mechanik und Wärme, Elektromagnetismus und Optik, Wellen und Quanten, Atom- und Molekülphysik, Festkörperphysik, Teilchen- und Kernphysik. Jedes Modul hat 6 Punkte, vier Stunden Vorlesung und zwei Stunden Übung. (Studienordnung 2020)"],
    ["Sechs Module Theoretische Physik, und Mathe von Anfang an.", "Rechenmethoden, Theoretische Mechanik und Elektrodynamik, Quantentheorie I und II sowie Thermodynamik und Statistische Physik, je 7 Punkte. Im 1. Semester stehen außerdem Lineare Algebra und Analysis mit je 7 Punkten."],
    ["Vor der Mathe-Klausur brauchst du eine Prüfungsvorleistung.", "Lineare Algebra und Analysis haben je vier Stunden Vorlesung und zwei Stunden Übung. Erst wenn die Vorleistung bestanden ist, darfst du zur Klausur."],
    ["Ein nichtphysikalisches Wahlmodul: Chemie, Elektronik, Informatik oder Philosophie.", "Die Wahl ist verbindlich, eine Umwahl ist möglich. Für das Elektronik-Praktikum brauchst du vorher einen Eingangstest. Insgesamt sind es 23 Pflichtmodule."]
  ],
  architektur: [
    ["Im ersten Jahr zehn Pflichtmodule, vom Entwerfen bis zur Baugeschichte.", "Das Orientierungsjahr hat 60 Punkte: Grundlagen des Entwerfens und der Baukonstruktion mit je 10, dazu Tragwerksplanung, Geschichte des Bauens, Darstellende Geometrie und CAD, Gestaltungslehre und Räumliches Gestalten. (Beispiel TU Dresden)"]
  ],
  chemie: [
    ["Vor dem Praktikum musst du Eingangstests bestehen.", "Sie weisen nach, dass du mit Sicherheit, Apparaten und Stoffen vertraut bist. Sie sind unbenotet, aber Voraussetzung. (Studienordnung TU Dresden 2022)"],
    ["Im ersten Semester 34 Wochenstunden laut Plan.", "Fünf Module, darunter Mathematik für Chemie, Physik und ein Modul mit 10 Punkten und 6 Wochenstunden Praktikum. Die 34 Stunden sind eine eigene Summe aus dem Ablaufplan."],
    ["Die Organische Chemie beginnt erst im 3. Semester.", "Davor stehen Anorganik, Physikalische und Analytische Chemie sowie Mathematik und Physik als eigene Pflichtmodule. (Beispiel TU Dresden)"]
  ],
  politik: [
    ["Zwei Einführungen und ein Methodenmodul im ersten Semester.", "Im Beispiel TU Dresden: Analyse Politischer Systeme (10 Punkte) und Grundlagen der empirischen Sozialforschung (5 Punkte). Jedes Einführungsmodul hat 300 Stunden Aufwand. (Studienordnung 2023)"],
    ["Pflicht: ein Praktikum von 240 Stunden.", "Das Modul Berufspraxis umfasst 240 Stunden Praktikum und 60 Stunden Portfolio, bei 40 Wochenstunden sechs Wochen."]
  ],
  geschichte: [
    ["Erst Alte und Mittelalterliche Geschichte, im Sommer die Neuzeit.", "Im 1. Semester steht das Einführungsmodul „Disziplinen und Arbeitstechniken“ mit sechs Wochenstunden, dazu eine Vorlesung mit 90 Minuten Klausur. Im Sommer folgen Quellenarbeit und Neuzeit. (Beispiel TU Dresden)"]
  ],
  grafikdesign: [
    ["Zwölf Grundlagenmodule, im Mittel 24 Wochenstunden.", "Geprüft wird meist mit Studienarbeiten oder Portfolios, schriftliche Prüfungen gibt es nur in wenigen Modulen. (Beispiel Hochschule Hof, Satzung 2024)"]
  ],
  sport: [
    ["Eine Spezialsportart gehört zum Studium, zur Wahl stehen 14.", "Im Beispiel B.Sc. Sport und Leistung: unter anderem Badminton, Basketball, Fußball, Handball, Leichtathletik, Radsport, Schwimmen, Sportklettern, Tennis, Triathlon, Turnen und Volleyball. (Modulhandbuch ab WS 2023/24)"],
    ["Sechs Wochen Pflichtpraktikum mit einem Bericht von rund zehn Seiten.", "Es sind 240 Stunden. Der Praktikumsbericht hat rund 23.000 Zeichen und wird nicht benotet. Prüfungen darfst du zweimal wiederholen."]
  ],
  vwl: [
    ["Das erste Jahr gleicht dem BWL-Studium.", "Im Beispiel TU Dresden stehen Einführung in die VWL, Mikro- und Makroökonomie sowie Analysis, Lineare Algebra und Statistik auf dem Plan. Die Spezialisierung auf VWL kommt später. (Studienordnung 2024)"],
    ["Die Mikroökonomik ist ausdrücklich mathematisch.", "Haushalte, Unternehmen und Märkte werden mit Mathematik beschrieben. Dazu kommt Statistik."],
    ["Drei Fragen: Was wird produziert, wie viel, und wer bekommt es?", "Ein Schlüsselbegriff sind die Opportunitätskosten: Was man aufgibt, um etwas zu bekommen."]
  ],
  geografie: [
    ["Drei Themenbereiche, zwei davon vertiefst du.", "Physische Geographie, Humangeographie und Geoinformatik: Alle lernen die Grundlagen, zwei von drei werden vertieft. (Beispiel TU Dresden 2023)"],
    ["Geländepraxis: fünf Tage im 6. Semester.", "Im 2. Semester gibt es einen Tag Praktikum, im 6. Semester fünf Tage Regionalgeographische Geländepraxis."]
  ]
};
