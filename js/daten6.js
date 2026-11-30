/* Inhalte Schnupperstudium, Teil 6: Mathematik (vierzehntes Fach) und Erziehungswissenschaft (fünfzehntes Fach), nur App_Match.
   Quellen: [Q] belegt in books/mathematik und books/erziehungswissenschaft, [E] eigene Formulierung (stoff.md Abschnitte 20 und 21).
   Alle Zahlen in den Aufgaben sind konstruiert und nachgerechnet, außer den ausdrücklich genannten IGLU-/PISA-Werten.
   KI-Prüfung 2026-11-11, Fachleute-Check offen (E6). */
(function () {
  "use strict";

  var MATHEMATIK = {
    id: "mathematik", name: "Mathematik", farbe: "#3a5fa8", symbol: "", aktiv: true,
    symbolSvg: '<path d="M4 7h8M8 3v8"/><path d="M14 17h8"/><path d="M5 19l5-5M10 19l-5-5"/><path d="M15 6h6"/>',
    dozent: "Herr Euler",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Alle Zahlen sind konstruiert.",
    kurz: "Nicht nur rechnen, sondern für alle Fälle begründen.",
    arbeitsweise: {
      titel: "Wie Mathematik arbeitet",
      absaetze: [
        "In der Mathematik zählt „es stimmt“ erst, wenn man es für alle Fälle begründet hat. Beutelspacher beschreibt das Fach über seine Werkzeuge: Ein einziges Gegenbeispiel genügt gegen eine falsche Allaussage (ein schwarzer Schwan gegen „Alle Schwäne sind weiß“). Die vollständige Induktion nennt er persönlich „das wichtigste Beweisprinzip der Mathematik“.",
        "Die Standardbücher zeigen die Strenge:"
      ],
      punkte: [
        "Analysis (Forster, 465 Seiten): Folgen, Konvergenz, Induktion.",
        "Lineare Algebra (Fischer/Springborn, 433 Seiten): Gleichungssysteme, Abbildungen.",
        "Beweisen statt rechnen: erst wer begründet, hat etwas gezeigt."
      ],
      fussnote: "Quellen: Beutelspacher, Das ist o. B. d. A. trivial!; Forster, Analysis 1; Fischer/Springborn, Lineare Algebra. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Mt1", titel: "Induktion", dauer: "ca. 15 Min.", quelle: "nach Beutelspacher (Beweisprinzip Induktion) und Klinger, Vorkurs Mathematik; Zahlen selbst",
        lernziel: "Die drei Schritte der vollständigen Induktion kennen und die Summenformel anwenden.",
        schritte: [
          { typ: "text", titel: "Die Behauptung", absaetze: [
            "Die kleine Gauß-Summe lautet: 1 + 2 + … + n = n · (n + 1) : 2. Sie soll für jede natürliche Zahl n gelten, nicht nur für ein paar Beispiele.",
            "Dafür gibt es die vollständige Induktion: Man zeigt den Anfang, nimmt die Aussage für ein n an und folgert, dass sie dann auch für n + 1 gilt. Wie bei einer Reihe Dominosteine: Der erste fällt, und jeder fallende Stein stößt den nächsten."] },
          { typ: "ordnen", frage: "Bring die Beweisschritte in die richtige Reihenfolge. Tippe sie nacheinander an.",
            bausteine: [
              { rolle: "Induktionsanfang", t: "Für n = 1 stimmt die Formel: links steht 1, rechts 1 · 2 : 2 = 1." },
              { rolle: "Induktionsannahme", t: "Angenommen, die Formel gilt für ein n: 1 + 2 + … + n = n · (n + 1) : 2." },
              { rolle: "Induktionsschritt", t: "Dann gilt für n + 1: n · (n + 1) : 2 + (n + 1) = (n + 1) · (n + 2) : 2. Die Formel stimmt also auch für n + 1." },
              { rolle: "Schluss", t: "Weil sie für 1 gilt und von jedem n auf das nächste übergeht, gilt sie für alle natürlichen Zahlen n." }
            ],
            hinweis: "Zuerst der erste Dominostein, dann die Annahme, dann der Schritt zum nächsten.",
            erklaerung: "Anfang, Annahme, Schritt, Schluss: Das ist das Gerüst. Ohne den Anfang fiele kein Stein, ohne den Schritt nur der erste." },
          { typ: "rechnen", frage: "Rechne mit der Formel: Wie groß ist 1 + 2 + … + 100? Für welches n ist die Summe 210? Und was ergibt die Summe der ersten zehn ungeraden Zahlen (1 + 3 + 5 + … + 19)?",
            hinweis: "100 · 101 : 2. Für 210 muss n · (n + 1) gleich 420 sein. Die Summe der ersten k ungeraden Zahlen ist k mal k.",
            felder: [
              { label: "Summe 1 bis 100", loesung: 5050, tol: 0 },
              { label: "n mit Summe 210", loesung: 20, tol: 0 },
              { label: "Summe der ersten 10 ungeraden Zahlen", loesung: 100, tol: 0 }
            ],
            erklaerung: "100 · 101 : 2 = 5050. n · (n + 1) = 420 gilt für 20 · 21, also n = 20. Die zehn ungeraden Zahlen bis 19 ergeben 10 · 10 = 100." }
        ]
      },
      {
        id: "Mt2", titel: "Gegenbeispiel", dauer: "ca. 15 Min.", quelle: "nach Beutelspacher, Abschnitt Gegenbeispiele (Primzahlformel x² + x + 41); Zahlen nachgerechnet",
        lernziel: "Zwischen „Beispiele prüfen“ und „beweisen“ unterscheiden und ein Gegenbeispiel finden.",
        schritte: [
          { typ: "text", titel: "Ein Beispiel ist kein Beweis", absaetze: [
            "Eine Aussage wie „Für alle Zahlen gilt …“ widerlegst du mit einem einzigen Fall, bei dem sie nicht stimmt. Sie zu beweisen dauert länger: Du musst begründen, dass kein Fall sie verletzt.",
            "Vier Aussagen, sortiere sie."] },
          { typ: "einteilen", frage: "Welche Aussagen sind wahr, welche falsch?",
            kategorien: ["Wahr", "Falsch (Gegenbeispiel)"],
            items: [
              { t: "Alle Primzahlen sind ungerade.", k: 1 },
              { t: "Die Summe zweier ungerader Zahlen ist gerade.", k: 0 },
              { t: "Das Quadrat einer Zahl ist immer größer als die Zahl selbst.", k: 1 },
              { t: "Jede Zahl, die auf 0 endet, ist durch 5 teilbar.", k: 0 }
            ],
            hinweis: "Bei den falschen Aussagen findest du ein Gegenbeispiel: die 2 bei den Primzahlen, die 1 oder die 0,5 bei den Quadraten.",
            erklaerung: "Die 2 ist eine gerade Primzahl. Bei den Quadraten widerlegt schon x = 1 (1 · 1 = 1) die Aussage. Die Summe zweier ungerader Zahlen (2a + 1) + (2b + 1) = 2 · (a + b + 1) ist gerade, das ist bewiesen. Endet eine Zahl auf 0, ist sie durch 10 teilbar, also auch durch 5." },
          { typ: "rechnen", frage: "Jemand behauptet: „Die Zahl x² + x + 41 ist für jede natürliche Zahl x eine Primzahl.“ Für x = 1, 2, 3 stimmt das sogar. Prüfe zwei Werte.",
            hinweis: "x = 40: 1600 + 40 + 41. x = 41: 41 · 41 + 41 + 41.",
            felder: [
              { label: "x = 40: x² + x + 41", loesung: 1681, tol: 0 },
              { label: "x = 41: x² + x + 41", loesung: 1763, tol: 0 }
            ],
            erklaerung: "Für x = 40 kommt 1681 heraus, das ist 41 · 41 und keine Primzahl. Für x = 41 kommt 1763 = 41 · 43 heraus. Die Behauptung gilt bei vierzig Zahlen und kippt dann: das Beispiel, warum Prüfen nicht beweist." },
          { typ: "wahl", frage: "Du hast für x = 1 bis 39 geprüft, dass die Formel immer eine Primzahl liefert. Was folgt daraus?",
            optionen: [
              { t: "Nichts Endgültiges: Neununddreißig Beispiele beweisen die Aussage nicht.", ok: true },
              { t: "Die Aussage ist bewiesen.", ok: false, warum: "Beispiele können eine Allaussage nie beweisen, nur widerlegen." },
              { t: "Die Aussage ist wahrscheinlich bis 1000 richtig.", ok: false, warum: "Sie kippt schon bei x = 40." }
            ],
            erklaerung: "In der Mathematik ist ein Beweis erst fertig, wenn er alle Fälle abdeckt." }
        ]
      },
      {
        id: "Mt3", titel: "Abbildungen", dauer: "ca. 15 Min.", quelle: "nach Fischer/Springborn, Lineare Algebra, und Forster, Analysis 1 (injektiv, surjektiv); Zahlen selbst",
        lernziel: "Injektiv und surjektiv unterscheiden und Abbildungen zählen.",
        schritte: [
          { typ: "text", titel: "Zwei Eigenschaften", absaetze: [
            "Eine Abbildung ordnet jedem Element einer Menge ein Element einer anderen zu. Zwei Eigenschaften sind wichtig:",
            "Injektiv heißt: Verschiedene Elemente bekommen verschiedene Bilder, nichts wird doppelt getroffen. Surjektiv heißt: Jedes Element der Zielmenge wird getroffen, nichts bleibt übrig."] },
          { typ: "einteilen", frage: "Ordne die Abbildungen ein. (Alle auf den ganzen Zahlen, außer der letzten.)",
            kategorien: ["injektiv, nicht surjektiv", "surjektiv, nicht injektiv", "beides", "keins von beiden"],
            items: [
              { t: "f(x) = 2x (vom ℤ in ℤ)", k: 0 },
              { t: "g(x) = x² (vom ℤ in ℤ)", k: 3 },
              { t: "h(x) = x + 1 (vom ℤ in ℤ)", k: 2 },
              { t: "{1, 2, 3, 4} nach {a, b, c}: 1→a, 2→b, 3→c, 4→c", k: 1 }
            ],
            hinweis: "Bei g: g(2) und g(−2) sind gleich, und −1 wird nie getroffen. Bei f werden die ungeraden Zahlen nie getroffen.",
            erklaerung: "f trifft keine ungerade Zahl, doppelt trifft sie nichts. g(2) = g(−2) und kein Bild ist negativ. h trifft jede ganze Zahl genau einmal. Bei der letzten treffen 3 und 4 beide c, aber a, b, c werden alle getroffen." },
          { typ: "rechnen", frage: "Zählen: Wie viele Abbildungen gibt es von einer Menge mit 3 Elementen in eine Menge mit 4 Elementen? Wie viele davon sind injektiv? Und von einer Menge mit 4 Elementen in eine mit 3 Elementen: wie viele Abbildungen, wie viele davon injektiv?",
            hinweis: "Jedes der 3 Elemente hat 4 Möglichkeiten. Injektiv: 4 · 3 · 2. Von 4 auf 3: 3 hoch 4.",
            felder: [
              { label: "3 nach 4: alle Abbildungen", loesung: 64, tol: 0 },
              { label: "3 nach 4: injektive", loesung: 24, tol: 0 },
              { label: "4 nach 3: alle Abbildungen", loesung: 81, tol: 0 },
              { label: "4 nach 3: injektive", loesung: 0, tol: 0 }
            ],
            erklaerung: "4 · 4 · 4 = 64. Injektiv: erstes Element 4 Wahlen, zweites 3, drittes 2, also 24. Von vier Elementen in drei: 3 hoch 4 = 81. Injektiv geht nicht, vier Elemente passen nicht in drei Fächer ohne Doppelbelegung (Schubfachprinzip)." }
        ]
      },
      {
        id: "Mt4", titel: "Konvergenz", dauer: "ca. 15 Min.", quelle: "nach Forster, Analysis 1 (Konvergenz von Folgen); Zahlen selbst",
        lernziel: "Das ε-N-Denken: Zu jedem Abstand ε gibt es eine Stelle, ab der die Folge näher dran bleibt.",
        schritte: [
          { typ: "text", titel: "Näher und näher", absaetze: [
            "Die Folge 1, 1/2, 1/3, 1/4, … nähert sich der 0. Was heißt „nähert sich“ genau? Die Definition verlangt: Egal wie klein ein Abstand ε (Epsilon) ist, ab einer Stelle N bleiben alle weiteren Folgenglieder näher an der 0 als ε.",
            "Das ist keine Rechnung, sondern ein Versprechen für jedes beliebig kleine ε. Aber für bestimmte ε kannst du das N ausrechnen."] },
          { typ: "rechnen", frage: "Die Folge aₙ = 1/n. Ab welchem n ist der Abstand zur 0 kleiner als 0,01? Die Folge bₙ = (n + 1) : n nähert sich der 1. Ab welchem n ist der Abstand zur 1 kleiner als 0,001?",
            hinweis: "1/n < 0,01 heißt n > 100. Bei bₙ ist der Abstand zur 1 gleich 1/n.",
            felder: [
              { label: "Erstes n für 1/n < 0,01", loesung: 101, tol: 0 },
              { label: "Erstes n für Abstand < 0,001", loesung: 1001, tol: 0 }
            ],
            erklaerung: "1/n < 0,01 ist erfüllt für n > 100, also ab n = 101. (n + 1) : n minus 1 ist 1/n; das ist kleiner als 0,001 für n > 1000, also ab 1001." },
          { typ: "wahl", frage: "Die Folge (−1)ⁿ springt immer zwischen −1 und 1. Warum hat sie keinen Grenzwert?",
            optionen: [
              { t: "Für jede Zahl, die man als Grenzwert vorschlägt, bleibt der Abstand zu einem der beiden Werte mindestens 1 – ab keiner Stelle kommen alle Glieder beliebig nah.", ok: true },
              { t: "Weil die Folge negative Zahlen enthält.", ok: false, warum: "Negative Zahlen sind kein Hindernis, die Folge −1/n konvergiert gegen 0." },
              { t: "Weil die Folge unendlich viele Glieder hat.", ok: false, warum: "Das haben auch konvergente Folgen wie 1/n." }
            ],
            erklaerung: "Wäre g ein Grenzwert, müssten ab einer Stelle alle Glieder weniger als 1 von g entfernt sein, also −1 und 1 beide. Das geht nicht, denn ihr Abstand ist 2." },
          { typ: "wahl", frage: "Welche Aussage ist die Definition von „aₙ konvergiert gegen a“?",
            optionen: [
              { t: "Zu jedem ε > 0 gibt es ein N, sodass für alle n ab N der Abstand von aₙ zu a kleiner als ε ist.", ok: true },
              { t: "Es gibt ein ε > 0, sodass alle Glieder näher als ε an a liegen.", ok: false, warum: "Ein einziges ε reicht nicht. Verlangt wird es für jedes beliebig kleine ε." },
              { t: "Die Folge wird kleiner und kleiner.", ok: false, warum: "Das beschreibt Abnehmen, nicht Konvergenz. Auch 1, −1/2, 1/3, −1/4 konvergiert, ohne nur abzunehmen." }
            ],
            erklaerung: "„Für jedes ε gibt es ein N“: Diese Verschachtelung von Allaussage und Existenzaussage gehört zum ersten Semester Analysis und ist anfangs ungewohnt." }
        ]
      },
      {
        id: "Mt5", titel: "Gleichungssystem per Hand", dauer: "ca. 20 Min.", quelle: "nach Fischer/Springborn (Gauß-Verfahren) und Klinger, Vorkurs Mathematik; Zahlen selbst",
        lernziel: "Ein Gleichungssystem schrittweise lösen und Lösungsmengen unterscheiden. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Drei Gleichungen, drei Unbekannte:",
            "(1) x + y + z = 6    (2) 2x − y + z = 3    (3) x + 2y − z = 2",
            "Du eliminierst Schritt für Schritt. Dabei macht ein einziger Vorzeichenfehler alles falsch. Das ist mühsam und soll es sein: Lineare Algebra beginnt mit viel Handarbeit."] },
          { typ: "rechnen", frage: "Rechne: (2) minus 2 mal (1) gibt −3y − z = −9. (3) minus (1) gibt y − 2z = −4. Daraus folgen die drei Unbekannten.",
            hinweis: "Aus y − 2z = −4 folgt y = 2z − 4. Setze das in −3y − z = −9 ein: −3 · (2z − 4) − z = −9, also −7z = −21.",
            felder: [
              { label: "z", loesung: 3, tol: 0 },
              { label: "y", loesung: 2, tol: 0 },
              { label: "x", loesung: 1, tol: 0 }
            ],
            erklaerung: "−7z = −21 gibt z = 3, dann y = 2 · 3 − 4 = 2, dann x = 6 − 2 − 3 = 1. Probe: 1 + 2 + 3 = 6; 2 − 2 + 3 = 3; 1 + 4 − 3 = 2. Alle drei stimmen." },
          { typ: "wahl", frage: "Zwei Gleichungen mit zwei Unbekannten: x + y = 2 und 2x + 2y = 5. Was für eine Lösungsmenge hat das System?",
            optionen: [
              { t: "Keine Lösung: Aus der ersten folgt 2x + 2y = 4, nicht 5.", ok: true },
              { t: "Genau eine Lösung.", ok: false, warum: "Die zweite Gleichung ist ein Vielfaches der linken Seite der ersten, aber mit anderem Wert. Das passt nicht." },
              { t: "Unendlich viele Lösungen.", ok: false, warum: "Das wäre bei x + y = 2 und 2x + 2y = 4 der Fall, nicht bei 5." }
            ],
            erklaerung: "Verdoppelt man x + y = 2, erhält man 2x + 2y = 4. Die zweite Gleichung behauptet 5. Beide zusammen sind ein Widerspruch." },
          { typ: "wahl", frage: "Jetzt x + y = 2 und 2x + 2y = 4. Was gilt?",
            optionen: [
              { t: "Unendlich viele Lösungen: Die zweite Gleichung sagt dasselbe wie die erste.", ok: true },
              { t: "Keine Lösung.", ok: false, warum: "Es gibt Lösungen, zum Beispiel x = 1 und y = 1." },
              { t: "Genau eine Lösung.", ok: false, warum: "x = 0, y = 2 und x = 3, y = −1 passen auch." }
            ],
            erklaerung: "Keine, eine, unendlich viele: Das sind die drei möglichen Fälle bei linearen Gleichungssystemen. Welcher vorliegt, sieht man beim Eliminieren." }
        ]
      }
    ],
    bonus: [{ id: "Mt6", titel: "Eine Aussage verneinen (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Bachelor Mathematik (Studienordnung ab dem Wintersemester 2019/20). Andere Hochschulen weichen ab.",
      punkte: [
        "Sechs Semester, Studienbeginn nur zum Wintersemester, Zugang mit allgemeiner oder fachgebundener Hochschulreife. Das 5. Semester ist ein Mobilitätsfenster.",
        "Das Studium umfasst die Gebiete Algebra, Analysis, Geometrie, Numerische Mathematik, Stochastik und Wissenschaftliches Rechnen. Dazu kommen 14 Pflichtmodule, 8 Wahlpflichtmodule in der Mathematik und 3 bis 4 Module eines Nebenfachs aus den Ingenieur-, Natur- oder Wirtschaftswissenschaften.",
        "1. Semester: Analysis (9 Punkte), Lineare Algebra (9 Punkte) und Programmieren (6 Punkte). Analysis und Lineare Algebra haben je vier Stunden Vorlesung und zwei Stunden Übung pro Woche, Programmieren drei Stunden Vorlesung und zwei Stunden Übung. Im 2. Semester folgen die weiterführenden Teile aller drei.",
        "Die Module enden mit einer Klausur von 90 Minuten. Vorher musst du eine Sammlung modulbegleitender Aufgaben bestehen, also die Hälfte der Gesamtpunkte erreichen (Prüfungsvorleistung).",
        "Die Analysis hat 270 Stunden Arbeitsaufwand, davon 90 Stunden Präsenz und 180 Stunden Selbststudium. Danach kommen Algebra, Maß und Integral, Differentialgleichungen, Numerische Mathematik und Stochastik sowie Module zu Allgemeinen Qualifikationen.",
        "Das Fach hat rund 46.720 Studierende, davon 46 % Frauen und 14 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "TU Dresden: 30 Leistungspunkte je Semester, ein Punkt steht für 30 Arbeitsstunden, das sind 900 Stunden je Semester und etwa 35 Stunden pro Woche inklusive Selbststudium. In der Analysis sind zwei Drittel davon Selbststudium. (Studienordnung 2019; eigene Rechnung)"
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Abbruch: etwa 59 % im Uni-Bachelor.", "Von den Studienanfängern 2016/17 im Uni-Bachelor Mathematik haben schätzungsweise 59 % ohne Abschluss aufgehört. Zum Vergleich: Biologie 31 %, Chemie 52 %, Physik und Geowissenschaften 60 %, Geographie 30 %. Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022, Anhang Tabelle A1)"],
        ["Beweisen statt rechnen.", "Wer gern rechnet, muss umlernen: die Aufgabe „Gegenbeispiel“ zeigt, dass Beispiele nichts beweisen, „Gleichungssystem per Hand“ zeigt, wie viel Handarbeit trotzdem dazugehört."],
        ["Strenge Bücher.", "Forster Analysis 1 (465 Seiten) und Fischer/Springborn Lineare Algebra (433 Seiten) setzen Induktion, Abbildungen und Konvergenz als Handwerk voraus."],
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Bundesagentur nennt im Berufsfeld Naturwissenschaften als Studienberufe Mathematiker/in, Statistiker/in, Technomathematiker/in, Wirtschaftsmathematiker/in und Systemwissenschaftler/in.",
        "Die Beschreibung lautet sinngemäß: Mit mathematischen Theorien werden Formeln und Modelle entwickelt, zum Beispiel in der Produkt- und Verfahrensentwicklung.",
        "Beschäftigung gibt es vor allem in technischer Untersuchung, an Hochschulen und Forschungseinrichtungen, in Ingenieurdienstleistungen, Chemie, Pharmazie und im Gesundheitswesen."
      ],
      zahlen: [
        ["46.720", "Studierende im Fach Mathematik (Wintersemester 2025/26)"],
        ["46 %", "davon Frauen"],
        ["17,3 %", "früher Abbruch im Uni-Bachelor Mathematik und Naturwissenschaften (Gruppe)"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende, Studienverlaufsstatistik); Bundesagentur für Arbeit, Berufe im Überblick, Berufsfeld Naturwissenschaften (Ausgabe 2025). Die BA nennt dort Berufe und Branchen, keine Stellenzahlen für Mathematik."
    }
  };

  var ERZIEHUNG = {
    id: "erziehung", name: "Erziehungswissenschaft", farbe: "#c0623a", symbol: "", aktiv: true,
    symbolSvg: '<circle cx="9" cy="7" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2"/><circle cx="18" cy="11" r="2"/><path d="M16 20v-1.5a3.5 3.5 0 0 1 5-2.8"/>',
    dozent: "Frau Lehnert",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Alle Zahlen außer den genannten Studienwerten sind konstruiert.",
    kurz: "Wie Menschen werden, was sie sind, und der Streit über Begriffe und Zahlen.",
    arbeitsweise: {
      titel: "Wie Erziehungswissenschaft arbeitet",
      absaetze: [
        "Das Fach fragt, was Erziehung ist, streitet darüber und prüft es mit Daten. Kant schrieb, der Mensch sei „das einzige Geschöpf, das erzogen werden muß“. Rousseau hielt dagegen: „Alles ist gut, wenn es aus den Händen des Schöpfers hervorgeht; Alles entartet unter den Händen des Menschen.“",
        "Heute kommen Zahlen dazu: Schulleistungsstudien wie PISA und IGLU und Statistik. Das Lexikon grenzt ab: Erziehung ist ein Spezialfall von Sozialisation, und Bildung meint immer mehr als Sozialisation, Erziehung, Unterricht und Lernen."
      ],
      punkte: [
        "Theorien und Geschichte: Kant, Rousseau, Humboldt.",
        "Sozialisation: Wie Menschen durch Familie, Gruppe, Schule geprägt werden.",
        "Empirische Bildungsforschung: PISA, IGLU, Statistik."
      ],
      fussnote: "Quellen: Kant, Über Pädagogik (1803); Rousseau, Emil; Jordan/Schlüter, Lexikon Pädagogik; IGLU 2021; PISA 2022. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Ew1", titel: "Begriffe auseinanderhalten", dauer: "ca. 10 Min.", quelle: "nach Jordan/Schlüter, Lexikon Pädagogik (Sozialisation, Erziehung, Unterricht, Bildung); Szenen eigen",
        lernziel: "Sozialisation, Erziehung, Unterricht und Bildung unterscheiden.",
        schritte: [
          { typ: "text", titel: "Vier Wörter, vier Dinge", absaetze: [
            "Im Alltag verwenden wir „Erziehung“ für alles. Das Fach trennt:",
            "Sozialisation: Menschen wachsen nebenbei in eine Gesellschaft hinein, ein Leben lang. Erziehung: absichtlich, mit einem Ziel. Unterricht: geplantes Lehren nach Plan. Bildung: die eigene Auseinandersetzung eines Menschen mit der Welt, das Verändern der eigenen Sicht."] },
          { typ: "einteilen", frage: "Ordne die Szenen einem der vier Begriffe zu.",
            kategorien: ["Sozialisation", "Erziehung", "Unterricht", "Bildung"],
            items: [
              { t: "Ein Kind lernt nebenbei die Familiensprache, weil zu Hause so gesprochen wird.", k: 0 },
              { t: "Ein Vater übt mit seiner Tochter bewusst jeden Abend das Zähneputzen.", k: 1 },
              { t: "Eine Lehrerin erklärt nach Stundenplan das Bruchrechnen.", k: 2 },
              { t: "Eine Jugendliche liest allein ein Buch und sieht danach die Welt anders.", k: 3 }
            ],
            hinweis: "Fragen helfen: Geschieht es absichtlich? Nach einem Plan? Oder nebenbei? Oder aus eigener Auseinandersetzung?",
            erklaerung: "Sozialisation geschieht nebenbei. Erziehung hat eine Absicht. Unterricht folgt einem Plan. Bildung ist die eigene Auseinandersetzung. Die Wörter greifen ineinander, aber sie sind nicht dasselbe." },
          { typ: "zuordnen", frage: "Kant unterscheidet drei Stufen, auf denen ein Mensch angeleitet wird. Ordne zu.",
            paare: [
              { links: "Säugling", rechts: "wird gewartet und versorgt" },
              { links: "Zögling", rechts: "wird gezogen und zur Disziplin angehalten" },
              { links: "Lehrling", rechts: "wird unterwiesen und belehrt" }
            ],
            erklaerung: "Bei Kant gehören Wartung, Disziplin und Unterweisung zusammen zur Erziehung; dazu kommt die Bildung. Die Vorstellung ist 1803 geschrieben, der Streit darüber geht bis heute." }
        ]
      },
      {
        id: "Ew2", titel: "Drei Führungsstile", dauer: "ca. 10 Min.", quelle: "nach Reinhold u. a., Pädagogik-Lexikon (Erziehungsstil, Lewin/Lippitt/White 1939); Aussagen eigen",
        lernziel: "Die drei Stile kennen und verstehen, warum ein Experiment der richtige Weg ist.",
        schritte: [
          { typ: "text", titel: "Das Experiment", absaetze: [
            "Kurt Lewin und sein Team ließen 1939 Jungengruppen von Leitern führen, die im Stil wechselten: autokratisch (autoritär), demokratisch oder laissez-faire (gewähren lassen). Dann beobachteten sie, wie sich die Gruppen verhielten.",
            "Drei konstruierte Aussagen von Gruppenleitern:"] },
          { typ: "zuordnen", frage: "Welcher Stil steckt in welcher Aussage?",
            paare: [
              { links: "„So wird es gemacht, keine Widerrede.“", rechts: "autokratisch (autoritär)" },
              { links: "„Wir entscheiden gemeinsam, ich helfe bei der Planung.“", rechts: "demokratisch" },
              { links: "„Macht, was ihr wollt.“", rechts: "laissez-faire" }
            ],
            erklaerung: "Autokratisch: der Leiter bestimmt allein. Demokratisch: die Gruppe entscheidet mit, der Leiter unterstützt. Laissez-faire: der Leiter hält sich heraus." },
          { typ: "wahl", frage: "Warum war es klug, daraus ein Experiment zu machen und nicht einfach Gruppen zu beobachten, die ohnehin verschieden geführt wurden?",
            optionen: [
              { t: "Im Experiment wechselte nur der Stil der Leiter, sonst blieb möglichst alles gleich. So kann man Unterschiede im Verhalten dem Stil zuschreiben.", ok: true },
              { t: "Weil Experimente billiger sind.", ok: false, warum: "Ein Experiment mit Gruppen ist aufwendig. Der Grund liegt im Vergleich, nicht im Preis." },
              { t: "Weil man dann nichts mehr messen muss.", ok: false, warum: "Gerade im Experiment wird gemessen und beobachtet." }
            ],
            erklaerung: "Das ist dieselbe Logik wie in einem Versuch mit Dünger und Kontrolle: Ändere eine Sache, halte den Rest gleich, vergleiche. Was Lewin im Einzelnen fand, steht in der Fachliteratur; die App bewertet das nicht, sie übt die Methode." }
        ]
      },
      {
        id: "Ew3", titel: "Kant gegen Rousseau", dauer: "ca. 15 Min.", quelle: "Zitate: Kant, Über Pädagogik (1803), und Rousseau, Emil (gemeinfrei); Fall eigen",
        lernziel: "Zwei Gegenpositionen erkennen und selbst abwägen.",
        schritte: [
          { typ: "text", titel: "Zwei Sätze", absaetze: [
            "Zwei bekannte Sätze stehen sich gegenüber. Der erste behauptet, der Mensch brauche Erziehung, um Mensch zu werden. Der zweite behauptet, Erziehung verderbe, was von Natur aus gut ist.",
            "Welcher stammt von wem?"],
            zitat: "Alles ist gut, wenn es aus den Händen des Schöpfers hervorgeht; Alles entartet unter den Händen des Menschen.",
            zitatQuelle: "Jean-Jacques Rousseau, Emil, Erstes Buch" },
          { typ: "zuordnen", frage: "Ordne die Sätze ihren Urhebern zu.",
            paare: [
              { links: "„Der Mensch kann nur Mensch werden durch Erziehung.“", rechts: "Immanuel Kant" },
              { links: "„Alles entartet unter den Händen des Menschen.“", rechts: "Jean-Jacques Rousseau" }
            ],
            erklaerung: "Kant (1803) sieht in der Erziehung die Bedingung des Menschseins. Rousseau (1762) sieht im Menschen von Natur aus Gutes und in der Gesellschaft die Gefahr." },
          { typ: "text", titel: "Zwang und Freiheit", absaetze: [
            "Kant fragt: „Wie kultivire ich die Freyheit bei dem Zwange?“ Ein Kind soll sich fügen lernen und doch frei werden.",
            "Ein Fall: Mia (10) will nicht Klavier üben. Was soll man tun?"] },
          { typ: "abwaegen", frage: "Wie siehst du das? Wähle eine Seite oder bleib unentschieden.",
            seiten: [
              { id: "a", titel: "Auf Üben bestehen", text: "Ohne feste Regeln lernt Mia nicht, durchzuhalten. Ein gewisser Zwang gehört zur Erziehung, meint Kant. Preis: Sie könnte die Lust verlieren und es als Strafe erleben." },
              { id: "b", titel: "Laufen lassen", text: "Mia entscheidet selbst, was sie tun will, im Sinne Rousseaus. Preis: Sie lernt vielleicht nie, wie es ist, über einen zähen Punkt hinwegzukommen, und merkt erst spät, was sie verpasst." }
            ],
            rueckmeldung: "Hier streiten Fachleute seit über zweihundert Jahren. Es gibt keine Musterantwort, nur Begründungen. Dazwischen liegen Gespräch, Belohnung und gemeinsames Ziel – jede Möglichkeit hat einen Preis." }
        ]
      },
      {
        id: "Ew4", titel: "Bildungsungleichheit in der Tabelle", dauer: "ca. 20 Min.", quelle: "IGLU 2021 (Lesekompetenz Viertklässler; Bücher im Haushalt; Streuung 77; 59 Punkte ≈ eineinhalb Lernjahre; 537→524), PISA 2022 (Mathematik)",
        lernziel: "Zahlen aus Schulstudien lesen, in Streuungseinheiten und Lernjahre umrechnen und sehen, was man daraus nicht schließen darf.",
        schritte: [
          { typ: "text", titel: "Die Zahlen", absaetze: [
            "IGLU 2021 misst die Lesekompetenz von Viertklässlern. Kinder mit mehr als 100 Büchern zu Hause erreichten im Mittel 558 Punkte, Kinder mit höchstens 100 Büchern 516 Punkte. Die Streuung (Standardabweichung) beträgt 77 Punkte. 59 Punkte entsprechen etwa eineinhalb Lernjahren.",
            "Der Mittelwert in Deutschland sank von 537 (2016) auf 524 (2021). In PISA Mathematik fiel er von 500 auf 475, im OECD-Mittel von 489 auf 472."] },
          { typ: "rechnen", frage: "Rechne: Wie groß ist die Differenz zwischen den beiden Gruppen? Wie viele Streuungseinheiten sind das (zwei Stellen)? Wie viele Lernjahre (eine Stelle)?",
            hinweis: "Differenz: 558 minus 516. Streuungseinheiten: Differenz durch 77. Lernjahre: 59 Punkte sind 1,5 Jahre, also 39,3 Punkte je Jahr.",
            felder: [
              { label: "Differenz", einheit: "Punkte", loesung: 42, tol: 0 },
              { label: "In Streuungseinheiten", loesung: 0.55, tol: 0.02 },
              { label: "In Lernjahren", loesung: 1.1, tol: 0.1 }
            ],
            erklaerung: "558 − 516 = 42. 42 : 77 ≈ 0,55. 59 : 1,5 ≈ 39,3 Punkte je Lernjahr, 42 : 39,3 ≈ 1,1 Lernjahre. Der Unterschied entspricht gut einem Schuljahr." },
          { typ: "rechnen", frage: "Wie stark ist der Mittelwert in Deutschland seit 2016 gefallen (IGLU), und um wie viel in PISA Mathematik in Deutschland und im OECD-Mittel?",
            felder: [
              { label: "IGLU: 537 auf 524", einheit: "Punkte", loesung: 13, tol: 0 },
              { label: "PISA Deutschland: 500 auf 475", einheit: "Punkte", loesung: 25, tol: 0 },
              { label: "PISA OECD: 489 auf 472", einheit: "Punkte", loesung: 17, tol: 0 }
            ],
            erklaerung: "537 − 524 = 13; 500 − 475 = 25; 489 − 472 = 17. Deutschland fiel in Mathematik stärker als der OECD-Durchschnitt." },
          { typ: "wahl", frage: "Was darfst du aus „mehr Bücher, bessere Leseleistung“ schließen?",
            optionen: [
              { t: "Die Zahl der Bücher ist ein Anzeichen für ein förderndes Umfeld. Sie sagt, dass beides zusammen auftritt, nicht dass die Bücher allein die Ursache sind.", ok: true },
              { t: "Wenn man jedem Kind 100 Bücher schenkt, steigen die Leseleistungen um 42 Punkte.", ok: false, warum: "Daraus folgt nur ein Zusammenhang, keine Ursache. Auch Bildung der Eltern, Zeit zum Vorlesen und Einkommen spielen mit." },
              { t: "Bücher spielen keine Rolle, nur die Schule.", ok: false, warum: "Der Unterschied ist da. Nur über die Ursache sagt er nichts." }
            ],
            erklaerung: "Zusammenhang ist nicht Ursache. Gute Bildungsforschung sucht deshalb Studien, die weitere Einflüsse herausrechnen oder Gruppen vergleichen." }
        ]
      },
      {
        id: "Ew5", titel: "Hilft die neue Lesemethode?", dauer: "ca. 20 Min.", quelle: "nach Rasch u. a., Quantitative Methoden 1 (t-Test, Effektgröße); konstruierte Zahlen",
        lernziel: "Mittelwert, Streuung und t berechnen und sehen, dass kleine Gruppen oft nicht reichen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Zwölf Kinder lernen lesen, sechs nach der alten Methode, sechs nach einer neuen. Nach acht Wochen eine Leseprobe (Punkte):",
            "Alt: 38, 42, 40, 44, 36, 40. Neu: 41, 45, 43, 47, 39, 43.",
            "Du wirst Mittelwerte, Streuung und t rechnen. Das ist mühsam und soll es sein: Empirische Bildungsforschung besteht zu großen Teilen daraus."] },
          { typ: "rechnen", frage: "Berechne die beiden Mittelwerte und die Standardabweichung der Gruppe „alt“ (n − 1).",
            hinweis: "Abweichungen der Gruppe alt vom Mittel quadrieren und addieren, durch 5 teilen, Wurzel ziehen.",
            felder: [
              { label: "Mittelwert alt", loesung: 40, tol: 0 },
              { label: "Mittelwert neu", loesung: 43, tol: 0 },
              { label: "Standardabweichung alt", loesung: 2.83, tol: 0.03 }
            ],
            erklaerung: "Alt: 240 : 6 = 40. Neu: 258 : 6 = 43. Abweichungen alt −2, 2, 0, 4, −4, 0; Quadrate 4, 4, 0, 16, 16, 0; Summe 40; durch 5 gibt 8; Wurzel ≈ 2,83. Die Gruppe neu hat dieselbe Streuung." },
          { typ: "rechnen", frage: "Jetzt t = Unterschied der Mittelwerte durch Wurzel aus (s² : n für beide Gruppen zusammen). Wie groß ist t bei 6 Kindern je Gruppe, und wie groß bei 20 Kindern je Gruppe (gleiche Mittelwerte und Streuung)?",
            vorgabe: "Unterschied 3 Punkte, s² = 8.",
            hinweis: "6 Kinder: 8/6 + 8/6 = 2,667, Wurzel 1,633. 20 Kinder: 8/20 + 8/20 = 0,8, Wurzel 0,894.",
            felder: [
              { label: "t bei 6 Kindern je Gruppe", loesung: 1.84, tol: 0.03 },
              { label: "t bei 20 Kindern je Gruppe", loesung: 3.35, tol: 0.05 }
            ],
            erklaerung: "3 : 1,633 ≈ 1,84. Mit 20 Kindern je Gruppe: 3 : 0,894 ≈ 3,35. Die Streuung ist dieselbe, nur die Zahl der Kinder ist größer." },
          { typ: "wahl", frage: "Für 6 Kinder je Gruppe (10 Freiheitsgrade) braucht man t ≥ 2,23 für die 5-%-Grenze. Was folgt aus t = 1,84?",
            optionen: [
              { t: "Nicht belegt: Der Unterschied von 3 Punkten kann bei so wenigen Kindern Zufall sein. Die Methode könnte wirken, der Versuch ist aber zu klein.", ok: true },
              { t: "Die neue Methode wirkt nicht.", ok: false, warum: "Das kann man auch nicht sagen. Der Versuch beweist nichts, in keine Richtung." },
              { t: "Die neue Methode wirkt sicher, denn der Mittelwert ist höher.", ok: false, warum: "Bei sechs Kindern je Gruppe ist ein Unterschied von 3 Punkten leicht Zufall." }
            ],
            erklaerung: "Der Effekt wäre mit d ≈ 1,06 groß, aber 12 Kinder reichen nicht. Mit 20 Kindern je Gruppe wäre t = 3,35 und die Grenze liegt bei etwa 2,02: dann wäre der Unterschied deutlich. Das Unbequeme am Fach: Man darf trotz Aufwand manchmal nur sagen: „Das lässt sich nicht sicher sagen.“" }
        ]
      }
    ],
    bonus: [{ id: "Ew6", titel: "Humboldt: Bereiche der Bildung (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Diplomstudiengang Erziehungswissenschaft, Studienrichtung Sozialpädagogik und Sozialarbeit (Studienordnung vom 20.09.1997). Das ist ein altes Diplom, kein heutiger Bachelor, die Ordnung kennt noch keine Leistungspunkte. Aufbau und Inhalte heutiger Studiengänge unterscheiden sich. Andere Hochschulen weichen ab.",
      punkte: [
        "Neun Semester einschließlich der Abschlussprüfung, dazu ein sechsmonatiges Hauptpraktikum, das nicht auf die Regelstudienzeit zählt. Studienbeginn nur zum Wintersemester. Das Grundstudium endet in der Regel nach dem 4. Semester mit der Diplom-Vorprüfung.",
        "Das Grundstudium umfasst 72 Semesterwochenstunden: Sozialpädagogik 28, Allgemeine Pädagogik 14, sozialwissenschaftliche Forschungsmethoden 8, Recht 4, Studium generale 4, Sprachen 4 und ein Nebenfach Soziologie oder Psychologie mit 10. Das zweite Nebenfach folgt im Hauptstudium.",
        "Im 1. und 2. Semester gehört eine Einführung in das sozialpädagogische Studium mit 4 Wochenstunden dazu, begleitet von Tutorien in Kleingruppen und einer mehrtägigen Exkursion.",
        "Die Allgemeine Pädagogik behandelt Grundbegriffe und Methoden der Erziehungswissenschaft, pädagogische Ideengeschichte und die Sozialgeschichte der Erziehung und Bildung.",
        "Praktika: ein Grundpraktikum von in der Regel acht Wochen, empfohlen in der vorlesungsfreien Zeit des 2. Semesters, und im Hauptstudium das Hauptpraktikum nach dem 5. Fachsemester mit begleitendem Seminar. Beide brauchen einen Praktikumsbericht.",
        "Leistungsnachweise gibt es für ein Referat mit schriftlicher Ausarbeitung, einen Bericht, eine Hausarbeit oder eine Klausur, und nur bei regelmäßiger Teilnahme.",
        "Das Fach hat rund 55.111 Studierende, davon 78 % Frauen und 7 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Das Grundstudium hat 72 Semesterwochenstunden in vier Semestern, also im Mittel 18 Wochenstunden Präsenz je Semester. Dazu kommen Vor- und Nachbereitung, Referate und Hausarbeiten. (Studienordnung 1997; eigene Rechnung)"
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Das Fach bildet keine Lehrkräfte aus.", "Lehrer/in ist in der Berufsübersicht der Bundesagentur ein eigener Studienberuf neben Pädagoge/Pädagogin. Wer Lehrerin oder Lehrer werden will, wählt in der Regel einen Lehramtsstudiengang."],
        ["Statistik gehört dazu.", "Wie in den Aufgaben „Bildungsungleichheit in der Tabelle“ und „Hilft die neue Lesemethode?“ reicht es nicht, Zahlen zu lesen: Man muss rechnen, ob ein Unterschied belastbar ist, und aushalten, dass es oft nur heißt: „Das lässt sich nicht sicher sagen.“"],
        ["Das Berufsbild ist breit.", "Die Bundesagentur nennt Pädagoge/Pädagogin als einen Studienberuf neben vielen anderen im Feld Soziales, Pädagogik."],
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Bundesagentur nennt im Berufsfeld Soziales, Pädagogik unter den Studienberufen unter anderem Pädagoge/Pädagogin und Pädagogische/r Psychologe/Psychologin, daneben Lehrer/in und weitere Pädagogik-Berufe.",
        "Beschäftigung gibt es vor allem in Kindergärten und Kinderheimen, Beratungsstellen, Bildungseinrichtungen, Reha-Einrichtungen, Kirchen, Justizvollzug und öffentlicher Verwaltung (Sozial-, Gesundheits-, Jugendämter).",
        "Ohne Studium geht es zum Beispiel über die Ausbildung zur Erzieherin oder zum Erzieher oder zur Sozialassistentin oder zum Sozialassistenten."
      ],
      zahlen: [
        ["55.111", "Studierende im Fach Erziehungswissenschaft (Wintersemester 2025/26)"],
        ["78 %", "davon Frauen"],
        ["7 %", "davon Ausländerinnen und Ausländer"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Bundesagentur für Arbeit, Berufe im Überblick, Berufsfeld Soziales, Pädagogik (Ausgabe 2025). Die BA nennt dort Berufe und Branchen, keine Stellenzahlen für Erziehungswissenschaft."
    }
  };

  window.FAECHER = window.FAECHER.concat([MATHEMATIK, ERZIEHUNG]);

  var REIHE = ["bwl", "informatik", "medizin", "psychologie", "jura", "sozialearbeit", "maschinenbau", "philosophie", "wirtschaftsinformatik", "elektrotechnik", "germanistik", "biologie", "erziehung", "mathematik", "physik", "chemie", "geschichte", "sport", "vwl", "geografie"];
  window.FAECHER.sort(function (a, b) { return REIHE.indexOf(a.id) - REIHE.indexOf(b.id); });
})();
