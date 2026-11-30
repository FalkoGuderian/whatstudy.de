/* Inhalte Schnupperstudium, Teil 12: Politikwissenschaft (26. Fach) und Grafikdesign (27. Fach), nur App_Match.
   Quellen: [Q] belegt in books/politologie und books/grafikdesign, [E] eigene Formulierung (stoff.md Abschnitte 32 und 33).
   Zahlen der Beispiele (Parteien, Stimmen, Bezirke, Farben, Maße) sind konstruiert und nachgerechnet. KI-Prüfung 2026-11-11, Fachleute-Check offen. */
(function () {
  "use strict";

  var POL = {
    id: "politik", name: "Politikwissenschaft", kurzname: "Politik", farbe: "#7a2e3b", symbol: "", aktiv: true,
    symbolSvg: '<path d="M3 10l9-6 9 6z"/><path d="M6 10v9M10 10v9M14 10v9M18 10v9"/><path d="M4 20h16"/>',
    dozent: "Frau Dr. Winter",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Parteien, Stimmen und Bezirke sind konstruiert; die App bevorzugt keine Partei und keine Richtung.",
    kurz: "Macht, Ordnung und Entscheidungen mit wissenschaftlichen Methoden untersuchen.",
    arbeitsweise: {
      titel: "Wie Politikwissenschaft arbeitet",
      absaetze: [
        "Das Fach will politische Sachverhalte mit wissenschaftlichen Methoden analysieren und beurteilen. Es bildet nicht für einen bestimmten Posten aus, sondern soll berufsfähig machen (Studienordnung der TU Dresden, 2023). Es hat drei Teilbereiche: politische Systeme und Systemvergleich, politische Theorie und Ideengeschichte, Internationale Politik.",
        "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
      ],
      punkte: [
        "Ein Wahlsystem durchrechnen: Sitzverteilung mit Divisor und Sperrklausel.",
        "Gesetzestext genau lesen: welche Mehrheit braucht welcher Beschluss?",
        "Ein Argument zerlegen: Hobbes und Locke über den Naturzustand.",
        "Mit Zahlen prüfen: Prozente, Basis und der ökologische Fehlschluss.",
        "Herrschaft begründen: Webers drei Legitimitätsgründe."
      ],
      fussnote: "Quellen: Studienordnung 1. Hauptfach Politikwissenschaft, TU Dresden (2023); Grundgesetz; Bundeswahlgesetz; Westle, Methoden der Politikwissenschaft (2018); Hobbes, Leviathan; Locke laut Klassiker Auslegen (2012); Weber, Politik als Beruf. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Pw1", titel: "Wie werden Sitze verteilt?", dauer: "ca. 20 Min.", quelle: "nach Bundeswahlgesetz § 4 Abs. 2 (Sperrklausel 5 %) und § 5 (Zuteilungsdivisor, Standardrundung); Stadtrat und Zahlen konstruiert",
        lernziel: "Eine Sitzverteilung mit Divisor und Rundung selbst nachrechnen.",
        schritte: [
          { typ: "text", titel: "Der Divisor", absaetze: [
            "Das Bundeswahlgesetz verteilt Sitze mit einem Zuteilungsdivisor: Die Stimmen jeder Partei werden durch den Divisor geteilt und gerundet (Bruchteile unter 0,5 nach unten, über 0,5 nach oben). Der Divisor wird so bestimmt, dass genau alle Sitze verteilt werden: Ergibt sich eine zu große Summe, setzt man ihn herauf, bei zu kleiner Summe herab. Parteien unter 5 % der gültigen Stimmen bleiben dabei unberücksichtigt. (Für den Bundestag gilt diese Hürde seit dem Urteil des Bundesverfassungsgerichts von 2024 nur mit einer Maßgabe, die hier weggelassen wird.)",
            "Ein konstruierter Stadtrat hat 12 Sitze. Gültige Stimmen: Liste A 4.800, Liste B 3.300, Liste C 1.300, Liste D 600, Liste E 500, zusammen 10.500."] },
          { typ: "rechnen", frage: "Wie viel Prozent der gültigen Stimmen hat Liste E (zwei Stellen)?",
            hinweis: "500 durch 10.500 mal 100.",
            felder: [{ label: "Anteil E", einheit: "%", loesung: 4.76, tol: 0.01 }],
            erklaerung: "500 : 10.500 · 100 ≈ 4,76 %." },
          { typ: "wahl", frage: "Wird Liste E bei der Sitzverteilung berücksichtigt?",
            optionen: [
              { t: "Nein, sie liegt unter 5 % und fällt aus der Verteilung.", ok: true },
              { t: "Ja, jede Liste mit Stimmen bekommt mindestens einen Sitz.", ok: false, warum: "Eine solche Regel gibt es hier nicht; unter der Hürde bleibt eine Liste unberücksichtigt." },
              { t: "Das lässt sich ohne die Wahlkreise nicht sagen.", ok: false, warum: "In diesem Beispiel gilt nur die einfache 5-Prozent-Regel." }
            ],
            erklaerung: "4,76 % sind weniger als 5 %. Es zählen nun nur A bis D mit zusammen 10.000 Stimmen." },
          { typ: "rechnen", frage: "Ausgangsdivisor: 10.000 Stimmen durch 12 Sitze (eine Stelle). Wie viele Sitze würden mit diesem Divisor insgesamt vergeben, wenn jede Zahl gerundet wird?",
            hinweis: "A: 4.800 durch 833,3 = 5,76 (rundet auf 6). Rechne B, C und D ebenso und zähle zusammen.",
            felder: [
              { label: "Ausgangsdivisor", loesung: 833.3, tol: 0.1 },
              { label: "Sitze insgesamt", loesung: 13, tol: 0 }
            ],
            erklaerung: "10.000 : 12 ≈ 833,3. A 5,76 → 6, B 3,96 → 4, C 1,56 → 2, D 0,72 → 1. Summe 13." },
          { typ: "rechnen", frage: "Jetzt der Divisor 870. Wie viele Sitze erhalten A, B, C und D?",
            hinweis: "4.800 : 870 = 5,52. Runde jede Zahl und prüfe, ob die Summe 12 ergibt.",
            felder: [
              { label: "Sitze A", loesung: 6, tol: 0 },
              { label: "Sitze B", loesung: 4, tol: 0 },
              { label: "Sitze C", loesung: 1, tol: 0 },
              { label: "Sitze D", loesung: 1, tol: 0 }
            ],
            erklaerung: "A 5,52 → 6, B 3,79 → 4, C 1,49 → 1, D 0,69 → 1. Summe 12: Jetzt stimmt die Zahl der Sitze." },
          { typ: "wahl", frage: "Warum musste der Divisor von 833,3 auf 870 heraufgesetzt werden?",
            optionen: [
              { t: "Mit 833,3 wurden 13 Sitze vergeben, aber nur 12 sind da; ein größerer Divisor macht die Teilungsergebnisse kleiner.", ok: true },
              { t: "Weil kleine Listen sonst zu wenige Sitze bekämen.", ok: false, warum: "Es ging nur um die Gesamtzahl: Zu viele Sitze verlangen einen größeren Divisor." },
              { t: "Weil das Gesetz den Divisor 870 vorschreibt.", ok: false, warum: "Das Gesetz schreibt keinen festen Wert vor, nur die Regel, dass alle verfügbaren Sitze verteilt werden." }
            ],
            erklaerung: "Das Bundeswahlgesetz sagt: Werden mit dem Divisor mehr Sitze vergeben als verfügbar, ist er heraufzusetzen." }
        ]
      },
      {
        id: "Pw2", titel: "Wie viele Stimmen braucht man?", dauer: "ca. 15 Min.", quelle: "nach Grundgesetz Art. 20, 38, 42, 63, 65, 67, 79 und Bundeswahlgesetz § 1 (630 Abgeordnete); Rechenbeispiele konstruiert",
        lernziel: "Im Grundgesetz nachlesen, welche Mehrheit ein Beschluss braucht.",
        schritte: [
          { typ: "text", titel: "Drei Arten von Mehrheit", absaetze: [
            "Der Bundestag besteht aus 630 Abgeordneten (Bundeswahlgesetz § 1). Das Grundgesetz kennt verschiedene Mehrheiten: Der Bundeskanzler ist gewählt, wenn er die Stimmen der Mehrheit der Mitglieder des Bundestages erhält (Art. 63 Abs. 2). Ein Gesetz zur Änderung des Grundgesetzes braucht zwei Drittel der Mitglieder (Art. 79 Abs. 2). Für gewöhnliche Beschlüsse genügt die Mehrheit der abgegebenen Stimmen (Art. 42 Abs. 2)."] },
          { typ: "rechnen", frage: "Wie viele Ja-Stimmen braucht die Kanzlerwahl mindestens? Wie viele eine Grundgesetzänderung im Bundestag? Bei einem gewöhnlichen Gesetz geben 500 Abgeordnete ihre Stimme ab (Ja oder Nein): Wie viele Ja-Stimmen braucht es mindestens?",
            hinweis: "Mehrheit der Mitglieder heißt mehr als die Hälfte von 630. Zwei Drittel von 630. Bei 500 abgegebenen Stimmen: mehr als die Hälfte.",
            felder: [
              { label: "Kanzlerwahl", loesung: 316, tol: 0 },
              { label: "Grundgesetzänderung", loesung: 420, tol: 0 },
              { label: "Gewöhnliches Gesetz", loesung: 251, tol: 0 }
            ],
            erklaerung: "Mehr als 315, also 316. 630 · 2 : 3 = 420. Mehr als 250, also 251." },
          { typ: "zuordnen", frage: "Ordne jeder Textstelle den Artikel zu.",
            paare: [
              { links: "„Alle Staatsgewalt geht vom Volke aus.“", rechts: "Art. 20 Abs. 2" },
              { links: "Die Abgeordneten werden in allgemeiner, unmittelbarer, freier, gleicher und geheimer Wahl gewählt.", rechts: "Art. 38 Abs. 1" },
              { links: "Der Bundeskanzler bestimmt die Richtlinien der Politik.", rechts: "Art. 65" },
              { links: "Das Misstrauen gegen den Kanzler gilt nur, wenn zugleich ein Nachfolger gewählt wird.", rechts: "Art. 67" }
            ],
            erklaerung: "Art. 67 heißt konstruktives Misstrauensvotum: Eine bloß negative Mehrheit kann den Kanzler nicht stürzen." },
          { typ: "rechnen", frage: "Zwischen dem Antrag und der Wahl müssen 48 Stunden liegen (Art. 67 Abs. 2). Wie viele Tage sind das?",
            felder: [{ label: "Tage", loesung: 2, tol: 0 }],
            erklaerung: "48 : 24 = 2 Tage." }
        ]
      },
      {
        id: "Pw3", titel: "Krieg aller gegen alle?", dauer: "ca. 20 Min.", quelle: "nach Hobbes, Leviathan, Kap. XIII (drei Streitursachen, Krieg als Neigung) und Locke, Zweite Abhandlung II § 4, laut Klassiker Auslegen (2012); in eigenen Worten",
        lernziel: "Ein Argument in Annahmen und Schluss zerlegen und zwei Naturzustände vergleichen.",
        schritte: [
          { typ: "text", titel: "Ein Gedankenexperiment", absaetze: [
            "Hobbes fragt: Wie wäre das Leben ganz ohne Staat? Er sieht drei Ursachen für Streit: Konkurrenz (man greift an, um etwas zu gewinnen), Misstrauen (man greift an, um sich zu sichern) und Ruhmsucht (man greift an, um Ansehen zu behalten). Ohne eine gemeinsame Macht, die alle in Schach hält, entsteht ein Krieg jedes Menschen gegen jeden.",
            "Krieg heißt für Hobbes nicht nur Kampf. Er gleicht dem Wetter: Schlechtes Wetter ist nicht der einzelne Schauer, sondern die Neigung dazu über viele Tage. Krieg ist die bekannte Bereitschaft zum Kampf, solange es keine Sicherheit gibt. Alle andere Zeit ist Frieden."] },
          { typ: "ordnen", frage: "Bring Hobbes’ Argument in die richtige Reihenfolge. Tippe die Schritte nacheinander an.",
            bausteine: [
              { rolle: "Gleichheit", t: "Kein Mensch ist von Natur aus so überlegen, dass er andere dauerhaft beherrschen könnte." },
              { rolle: "Streitursachen", t: "Menschen geraten aus drei Gründen in Streit: Konkurrenz, Misstrauen und Ruhmsucht." },
              { rolle: "Keine Macht", t: "Ohne eine gemeinsame Macht, die alle in Schach hält, ist niemand sicher." },
              { rolle: "Krieg", t: "Also herrscht ein Zustand des Krieges jedes Menschen gegen jeden." },
              { rolle: "Schluss", t: "Folglich braucht ein friedliches Leben eine gemeinsame Macht, den Staat." }
            ],
            hinweis: "Erst die Annahmen, dann die Folgerungen, ganz am Ende der Schluss.",
            erklaerung: "Politische Theorie arbeitet so: Annahmen offenlegen, Schritte prüfen, den Schluss bewerten." },
          { typ: "zuordnen", frage: "Ordne jeder Streitursache das Ziel zu.",
            paare: [
              { links: "Konkurrenz", rechts: "Gewinn" },
              { links: "Misstrauen", rechts: "Sicherheit" },
              { links: "Ruhmsucht", rechts: "Ansehen" }
            ],
            erklaerung: "Hobbes: Der erste greift an, um zu gewinnen, der zweite, um sich zu sichern, der dritte für sein Ansehen." },
          { typ: "wahl", frage: "Wie beschreibt Locke den Naturzustand?",
            optionen: [
              { t: "Als Zustand vollkommener Freiheit innerhalb der Grenzen des Naturgesetzes; vom Kriegszustand trennt er ihn.", ok: true },
              { t: "Als Krieg jedes gegen jeden, genau wie Hobbes.", ok: false, warum: "Locke widmet dem Naturzustand und dem Kriegszustand zwei getrennte Kapitel." },
              { t: "Als Zustand ohne jede Regel und ohne Rechte.", ok: false, warum: "Bei Locke gilt auch im Naturzustand ein Naturgesetz." }
            ],
            erklaerung: "Beide gehen von einem Zustand ohne Staat aus, kommen aber zu verschiedenen Ergebnissen. Das zeigt, wie stark Annahmen den Schluss prägen." },
          { typ: "rechnen", frage: "Zwei Nachbarn kämpfen an 2 von 7 Tagen, misstrauen sich aber an allen 7 Tagen und haben keine Sicherheit. Wie viele dieser 7 Tage zählen nach Hobbes zum Krieg?",
            hinweis: "Krieg ist die bekannte Neigung zum Kampf, nicht die Zahl der Kämpfe.",
            felder: [{ label: "Kriegstage", loesung: 7, tol: 0 }],
            erklaerung: "Wie beim Wetter zählt die Neigung über die ganze Zeit. Alle sieben Tage sind Krieg, solange keine Sicherheit besteht." }
        ]
      },
      {
        id: "Pw4", titel: "Wählen die Älteren häufiger?", dauer: "ca. 30 Min.", quelle: "nach Westle, Methoden der Politikwissenschaft, Kap. 2.4 (Individual- und Kollektivhypothese, ökologischer Fehlschluss) und Kap. 3 (Prozentuierung); Gemeinde und Zahlen konstruiert",
        lernziel: "Beteiligung richtig prozentuieren und den Schluss vom Bezirk auf den Einzelnen prüfen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Wer Politik wissenschaftlich untersucht, rechnet viel. Hier gibt es keine Formel zum Einsetzen, sondern mehrere Schritte und eine Falle: Ein Zusammenhang zwischen Gebieten sagt nicht automatisch etwas über die einzelnen Menschen darin. Ein solcher Schluss heißt ökologischer Fehlschluss.",
            "Eine konstruierte Gemeinde hat drei Stimmbezirke. Nord: 1.600 Wahlberechtigte, 20 % davon sind ältere Menschen, 1.040 haben gewählt. Mitte: 2.000 Wahlberechtigte, 40 % ältere, 1.400 haben gewählt. Süd: 2.400 Wahlberechtigte, 60 % ältere, 1.800 haben gewählt."] },
          { typ: "rechnen", frage: "Wie hoch ist die Wahlbeteiligung in Nord, Mitte und Süd (Prozent)? Wie hoch ist sie in der ganzen Gemeinde (Prozent, eine Stelle)?",
            hinweis: "Beteiligung: Gewählt durch Wahlberechtigte. Gemeinde: alle Wähler zusammen durch alle Wahlberechtigten zusammen.",
            felder: [
              { label: "Nord", einheit: "%", loesung: 65, tol: 0.1 },
              { label: "Mitte", einheit: "%", loesung: 70, tol: 0.1 },
              { label: "Süd", einheit: "%", loesung: 75, tol: 0.1 },
              { label: "Gemeinde", einheit: "%", loesung: 70.7, tol: 0.05 }
            ],
            erklaerung: "1.040 : 1.600 = 65 %, 1.400 : 2.000 = 70 %, 1.800 : 2.400 = 75 %. Insgesamt 4.240 von 6.000, also 70,7 %. Nicht der Mittelwert 70 %, weil die Bezirke verschieden groß sind." },
          { typ: "wahl", frage: "Welcher Zusammenhang gilt zwischen den drei Bezirken?",
            optionen: [
              { t: "Mit dem Anteil Älterer steigt auch die Beteiligung der Bezirke.", ok: true },
              { t: "Wo mehr Ältere wohnen, sinkt die Beteiligung der Bezirke.", ok: false, warum: "Die Beteiligung steigt von 65 über 70 auf 75 %, der Anteil Älterer steigt von 20 über 40 auf 60 %." },
              { t: "Beides hängt nicht zusammen.", ok: false, warum: "Beide Werte steigen im gleichen Sinn." }
            ],
            erklaerung: "Das ist ein Zusammenhang auf der Ebene der Bezirke (Kollektivebene)." },
          { typ: "text", titel: "Ein Blick in den Bezirk", absaetze: [
            "Für Süd gibt es genauere Zahlen: Dort leben 1.440 ältere und 960 jüngere Wahlberechtigte. Von den älteren haben 1.008 gewählt. Von den insgesamt 1.800 Wählern im Süden bleiben für die jüngeren die übrigen."] },
          { typ: "rechnen", frage: "Wie hoch ist die Beteiligung der Älteren in Süd (Prozent)? Die der Jüngeren (Prozent, eine Stelle)?",
            hinweis: "Ältere: 1.008 durch 1.440. Jüngere: erst 1.800 minus 1.008, dann durch 960.",
            felder: [
              { label: "Ältere", einheit: "%", loesung: 70, tol: 0.1 },
              { label: "Jüngere", einheit: "%", loesung: 82.5, tol: 0.1 }
            ],
            erklaerung: "1.008 : 1.440 = 70 %. Jüngere: 1.800 − 1.008 = 792, und 792 : 960 = 82,5 %." },
          { typ: "wahl", frage: "Was darf man aus den Zahlen schließen?",
            optionen: [
              { t: "Dass die Bezirkszahlen nicht belegen, dass einzelne Ältere häufiger wählen; in Süd wählen die Jüngeren sogar häufiger.", ok: true },
              { t: "Dass Ältere häufiger wählen, weil die Bezirke mit mehr Älteren eine höhere Beteiligung haben.", ok: false, warum: "Genau das ist der ökologische Fehlschluss: Er schließt vom Bezirk auf die Einzelnen." },
              { t: "Dass die Jüngeren in allen drei Bezirken häufiger wählen.", ok: false, warum: "Nur für Süd liegen Zahlen für beide Gruppen vor." }
            ],
            erklaerung: "Ein Zusammenhang zwischen Gebieten kann auf Einzelebene ganz anders aussehen oder fehlen. Deshalb unterscheidet das Fach Kollektiv- und Individualebene." }
        ]
      },
      {
        id: "Pw5", titel: "Warum gehorchen Menschen?", dauer: "ca. 20 Min.", quelle: "nach Weber, Politik als Beruf (drei Legitimitätsgründe; Beamter und Politiker; Augenmaß) und Studienordnung TU Dresden (Modul Analyse Politischer Systeme: 300 Stunden, Portfolio 180 Stunden); in eigenen Worten",
        lernziel: "Herrschaftstypen unterscheiden und den Aufwand eines Moduls nachrechnen.",
        schritte: [
          { typ: "text", titel: "Drei Gründe", absaetze: [
            "Max Weber fragt: Warum fügen sich Menschen einer Herrschaft? Er nennt im Prinzip drei innere Rechtfertigungsgründe: die Tradition (das schon immer Gültige), das Charisma (die außergewöhnliche persönliche Ausstrahlung eines Einzelnen) und die Legalität (der Glaube an gesatzte Regeln).",
            "Außerdem unterscheidet er zwei Rollen: Der Beamte soll sine ira et studio handeln, ohne Zorn und Eingenommenheit. Für den Politiker sind dagegen Parteinahme, Kampf und Leidenschaft das Element."] },
          { typ: "zuordnen", frage: "Ordne jedes Beispiel dem Legitimitätsgrund zu.",
            paare: [
              { links: "Eine Familie erbt seit Jahrhunderten ein Amt.", rechts: "Tradition" },
              { links: "Menschen folgen einem Anführer wegen seiner Ausstrahlung.", rechts: "Charisma" },
              { links: "Eine Behörde entscheidet nach beschlossenen Regeln.", rechts: "Legalität" }
            ],
            erklaerung: "Alle drei Gründe findet man heute gemischt, zum Beispiel Legalität in der Verwaltung und etwas Charisma im Wahlkampf." },
          { typ: "zuordnen", frage: "Wem ordnet Weber welche Haltung zu?",
            paare: [
              { links: "Ohne Zorn und Eingenommenheit", rechts: "Beamter" },
              { links: "Parteinahme, Kampf, Leidenschaft", rechts: "Politiker" }
            ],
            erklaerung: "Weber trennt die Rollen bewusst: Verwaltung folgt Regeln, Politik kämpft um Ziele." },
          { typ: "wahl", frage: "Welche Eigenschaft nennt Weber neben der Leidenschaft als entscheidend für den Politiker?",
            optionen: [
              { t: "Das Augenmaß, also die Fähigkeit, Wirklichkeit mit Ruhe und Distanz auf sich wirken zu lassen.", ok: true },
              { t: "Die Gabe, alles mit Zorn zu verfolgen.", ok: false, warum: "Weber verlangt gerade Distanz; Zorn ohne Augenmaß nennt er unfruchtbare Erregung." },
              { t: "Die Treue zu einer Partei um jeden Preis.", ok: false, warum: "Parteinahme gehört zum Politiker, ist aber nicht die Eigenschaft, die Weber als entscheidend nennt." }
            ],
            erklaerung: "Weber fragt, wie heiße Leidenschaft und kühles Augenmaß in derselben Seele zusammenkommen." },
          { typ: "rechnen", frage: "Ein Einführungsmodul hat 10 Leistungspunkte zu je 30 Stunden. Das Portfolio zur Prüfung umfasst 180 Stunden. Wie viele Stunden hat das Modul, und wie viel Prozent davon sind das Portfolio?",
            hinweis: "10 mal 30. Dann 180 durch die Gesamtstunden mal 100.",
            felder: [
              { label: "Modulstunden", einheit: "h", loesung: 300, tol: 0 },
              { label: "Anteil Portfolio", einheit: "%", loesung: 60, tol: 0.1 }
            ],
            erklaerung: "10 · 30 = 300 Stunden. 180 : 300 = 60 %." }
        ]
      }
    ],
    bonus: [{ id: "Pw6", titel: "Staatsformen vergleichen (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, 1. Hauptfach Politikwissenschaft im Bachelor Geistes-, Kultur- und Sozialwissenschaften (Studienordnung vom 28. August 2023). Es ist ein Hauptfach, kein eigener Bachelor.",
      punkte: [
        "Aufbau: sechs Semester, das fünfte ist ein Mobilitätsfenster. Das Hauptfach umfasst 110 von 180 Leistungspunkten, das zweite Hauptfach 70.",
        "1. Semester (15 Punkte im Hauptfach): Einführung in die Analyse Politischer Systeme (10 Punkte; Vorlesung, Tutorium und Seminar) und Grundlagen der Methoden der empirischen Sozialforschung (5 Punkte). 2. Semester: Einführung in die Internationale Politik (10) und Qualitative Methoden der empirischen Sozialforschung (5). Danach folgen politische Theorie und Ideengeschichte (10).",
        "Die drei Einführungsmodule enden mit einem Portfolio im Umfang von 180 Stunden, jedes Modul hat 300 Stunden Aufwand.",
        "Statistik gehört dazu: Von drei Modulen (Deskriptive und Inferenzstatistik, Multivariate Statistik, Forschungsmethoden) sind zwei zu wählen.",
        "Pflichtpraktikum im Modul Berufspraxis: 240 Stunden Praktikum und 60 Stunden Portfolio, bei 40 Wochenstunden sechs Wochen.",
        "Das Fach hat rund 32.880 Studierende, davon 49 % Frauen und 16 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Rechnung: 1 Leistungspunkt steht für 30 Stunden, also 900 Stunden je Semester mit beiden Hauptfächern (30 Punkte)."
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Ein Hauptfach, kein eigener Bachelor.", "110 von 180 Punkten; das zweite Hauptfach entscheidet mit, und ein Praktikum ist Pflicht."],
        ["Statistik und Methoden zählen.", "Sozialforschung gleich im ersten und zweiten Semester, dazu zwei von drei Methoden- oder Statistikmodulen als Wahlpflicht."],
        ["Prüfungen sind oft Portfolios.", "Die Einführungsmodule enden mit einem Portfolio von 180 Stunden."],
        ["Wissenschaft ist keine Parteischule.", "Das Studium soll politische Sachverhalte mit Methoden analysieren; gesellschaftliches Engagement ist erwünscht, aber nicht die Ausbildung selbst."],
        ["Abbruch: 24 % im Uni-Bachelor Sozialwissenschaften.", "Über den ganzen Studienverlauf schätzt das DZHW für Universitäts-Bachelor in den Sozialwissenschaften 24 % ohne Abschluss (Studienanfänger 2016/17, nur Deutsche). Früher Abbruch (innerhalb von drei Semestern) in der Fächergruppe Rechts-, Wirtschafts- und Sozialwissenschaften: 10,9 % (Statistisches Bundesamt)."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Studienordnung nennt die öffentliche Verwaltung, internationale Organisationen, Parteien, Verbände, Medien und zivilgesellschaftliche Organisationen. Außerdem ist ein Masterstudium der Politikwissenschaft oder verwandter Fächer möglich.",
        "Die Bundesagentur führt Politologe und Politologin als Studienberuf im Feld Gesellschafts- und Geisteswissenschaften; typische Branchen des Feldes sind öffentliche Verwaltung, Verbände und Interessenvertretungen, Markt- und Meinungsforschung, Unternehmensberatung und Publizistik.",
      ],
      zahlen: [
        ["32.880", "Studierende im Fach Politikwissenschaft (Wintersemester 2025/26)"],
        ["110", "von 180 Leistungspunkten im 1. Hauptfach Politikwissenschaft, TU Dresden"],
        ["49 %", "Frauenanteil unter den Studierenden des Fachs"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Studienordnung 1. Hauptfach Politikwissenschaft, TU Dresden (2023), §§ 2 bis 4; Bundesagentur für Arbeit, Berufe im Überblick (2025)."
    }
  };

  var GRA = {
    id: "grafikdesign", name: "Grafikdesign", farbe: "#6fa32f", symbol: "", aktiv: true,
    symbolSvg: '<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 10h16M10 10v10"/><circle cx="15" cy="15" r="2"/>',
    dozent: "Herr Kamp",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Maße, Farben und Beispiele sind konstruiert; einige Zeichenbreiten sind grobe Faustwerte.",
    kurz: "Botschaften sichtbar machen: mit Schrift, Raster, Farbe und Kritik.",
    arbeitsweise: {
      titel: "Wie Grafikdesign arbeitet",
      absaetze: [
        "Das Studium vermittelt Methoden, komplexe Zusammenhänge zu ordnen und zu vermitteln: Studierende analysieren, produzieren und präsentieren Inhalte und gestalten Informationen, die zugänglich, verständlich und einprägsam sind. Forschung und Experiment sind Grundlage der Entscheidungen (Studien- und Prüfungsordnung Kommunikationsdesign, Hochschule Hof, 2024).",
        "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
      ],
      punkte: [
        "Schrift messen: Punkt, Pica, Zeilenabstand und Zeilenlänge.",
        "Ein Raster bauen: Satzspiegel, Spalten und Felder.",
        "Farben ordnen: Farbkreis, Komplementärfarben, Kontrastarten.",
        "Kontrast messen: das Kontrastverhältnis nach WCAG.",
        "Entwürfe kritisieren: Was ist die Botschaft, wer ist das Publikum?"
      ],
      fussnote: "Quellen: Studien- und Prüfungsordnung Bachelor Kommunikationsdesign, Hochschule Hof (2024); Lupton, Thinking with Type (2024); Müller-Brockmann, Grid Systems in Graphic Design (1996); Itten, The Art of Color; Rand, Thoughts on Design; WCAG 2.0 (2008). In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Gd1", titel: "Punkt, Pica, Zeile", dauer: "ca. 15 Min.", quelle: "nach Lupton, Thinking with Type, 3. Aufl. (12 Punkt = 1 Pica, 6 Pica = 72 Punkt = 1 Zoll; Zeilenlänge 55 bis 70 Zeichen); Zeichenbreite 5 Punkt als Faustwert",
        lernziel: "Typografische Maße umrechnen und eine Spalte auf Lesbarkeit prüfen.",
        schritte: [
          { typ: "text", titel: "Die Maße der Schrift", absaetze: [
            "Schrift misst man seit der Bleisatz-Zeit in Punkt und Pica: 12 Punkt sind 1 Pica, 6 Pica sind 72 Punkt und damit 1 Zoll (25,4 mm). Der Zeilenabstand wird oft in Prozent der Schriftgröße angegeben. Für gut lesbare Fließtexte nennt das Buch Zeilen von etwa 55 bis 70 Zeichen.",
            "Eine Spalte ist 24 Pica breit. Der Text ist 10 Punkt groß, der Zeilenabstand beträgt 120 %. Als grober Faustwert ist ein Zeichen im Mittel 5 Punkt breit."] },
          { typ: "rechnen", frage: "Wie breit ist die Spalte in Punkt? In Zoll? In Millimetern (eine Stelle)? Wie groß ist der Zeilenabstand in Punkt?",
            hinweis: "24 mal 12. Dann durch 72. Dann mal 25,4. Zeilenabstand: 10 mal 1,2.",
            felder: [
              { label: "Spaltenbreite", einheit: "Punkt", loesung: 288, tol: 0 },
              { label: "Spaltenbreite", einheit: "Zoll", loesung: 4, tol: 0 },
              { label: "Spaltenbreite", einheit: "mm", loesung: 101.6, tol: 0.1 },
              { label: "Zeilenabstand", einheit: "Punkt", loesung: 12, tol: 0 }
            ],
            erklaerung: "24 · 12 = 288 Punkt. 288 : 72 = 4 Zoll. 4 · 25,4 = 101,6 mm. 10 · 1,2 = 12 Punkt." },
          { typ: "rechnen", frage: "Wie viele Zeichen passen in eine Zeile (ganze Zahl, abgerundet)? Wie viele Zeilen hat ein Textblock von 20 Pica Höhe?",
            hinweis: "288 durch 5. Höhe in Punkt: 20 mal 12, dann durch den Zeilenabstand.",
            felder: [
              { label: "Zeichen je Zeile", loesung: 57, tol: 0 },
              { label: "Zeilen", loesung: 20, tol: 0 }
            ],
            erklaerung: "288 : 5 = 57,6, also 57 Zeichen. 20 Pica sind 240 Punkt, 240 : 12 = 20 Zeilen." },
          { typ: "wahl", frage: "Liegt die Zeilenlänge im empfohlenen Bereich von 55 bis 70 Zeichen?",
            optionen: [
              { t: "Ja, 57 Zeichen liegen im Bereich.", ok: true },
              { t: "Nein, die Zeile ist zu kurz.", ok: false, warum: "57 ist größer als 55; die Zeile ist nicht zu kurz." },
              { t: "Nein, die Zeile ist zu lang.", ok: false, warum: "57 ist kleiner als 70; die Zeile ist nicht zu lang." }
            ],
            erklaerung: "Die Zeichenbreite ist ein Faustwert. In der Praxis hängt sie von der Schrift ab." }
        ]
      },
      {
        id: "Gd2", titel: "Das Raster", dauer: "ca. 20 Min.", quelle: "nach Müller-Brockmann, Grid Systems in Graphic Design (Felder, Zwischenraum von einer oder mehr Zeilen, Beispiel mit 20 Feldern, Regel von 7 bis 10 Wörtern je Zeile); Maße konstruiert",
        lernziel: "Satzspiegel, Spalten und Felder berechnen und eine Spaltenbreite für Fließtext wählen.",
        schritte: [
          { typ: "text", titel: "Ordnung auf der Seite", absaetze: [
            "Ein Raster teilt den Satzspiegel in Spalten und Felder. Die Felder sind durch einen Zwischenraum getrennt, damit Bilder sich nicht berühren und Bildunterschriften Platz haben. Die Tiefe der Felder entspricht einer bestimmten Zahl von Textzeilen, der Abstand zwischen ihnen einer oder mehreren Zeilen. Für die Spaltenbreite nennt das Buch eine Erfahrungsregel: etwa 7 bis 10 Wörter je Zeile.",
            "Eine A4-Seite ist 210 mal 297 mm. Die Ränder links und rechts sind je 20 mm. Der Satzspiegel ist 240 mm hoch, das Zeilenraster beträgt 5 mm. Vier Spalten haben 6 mm Zwischenraum. Fünf Feldreihen sind durch je 2 Zeilen getrennt."] },
          { typ: "rechnen", frage: "Wie breit ist der Satzspiegel (mm)? Wie breit ist eine Spalte (mm)? Wie viele Zeilen hat der Satzspiegel?",
            hinweis: "210 minus zwei Ränder. Spalten: Breite minus 3 Zwischenräume, dann durch 4. Zeilen: 240 durch 5.",
            felder: [
              { label: "Satzspiegelbreite", einheit: "mm", loesung: 170, tol: 0 },
              { label: "Spaltenbreite", einheit: "mm", loesung: 38, tol: 0 },
              { label: "Zeilen", loesung: 48, tol: 0 }
            ],
            erklaerung: "210 − 2 · 20 = 170 mm. (170 − 3 · 6) : 4 = 38 mm. 240 : 5 = 48 Zeilen." },
          { typ: "rechnen", frage: "Wie viele Zeilen hat ein Feld (zwischen den 5 Feldreihen liegen 4 Zwischenräume zu je 2 Zeilen)? Wie viele Felder gibt es insgesamt? Wie breit ist ein Bild über zwei Spalten (mm)?",
            hinweis: "Zeilen: 48 minus 4 mal 2, dann durch 5. Felder: Spalten mal Reihen. Bild: 2 Spalten plus 1 Zwischenraum.",
            felder: [
              { label: "Zeilen je Feld", loesung: 8, tol: 0 },
              { label: "Felder", loesung: 20, tol: 0 },
              { label: "Bildbreite", einheit: "mm", loesung: 82, tol: 0 }
            ],
            erklaerung: "(48 − 8) : 5 = 8 Zeilen. 4 · 5 = 20 Felder. 2 · 38 + 6 = 82 mm." },
          { typ: "wahl", frage: "Fließtext in 9 Punkt soll etwa 7 bis 10 Wörter je Zeile haben. Das entspricht grob 71 bis 103 mm (Faustwerte: 6,5 Zeichen je Wort, 4,5 Punkt je Zeichen). Welche Breite passt?",
            optionen: [
              { t: "Zwei Spalten mit 82 mm.", ok: true },
              { t: "Eine Spalte mit 38 mm.", ok: false, warum: "38 mm sind weniger als 71 mm; die Zeilen wären zu kurz und das Auge müsste zu oft wechseln." },
              { t: "Alle vier Spalten mit 170 mm.", ok: false, warum: "170 mm sind mehr als 103 mm; die Zeilen wären zu lang und ermüden." }
            ],
            erklaerung: "82 mm liegen im Bereich von 71 bis 103 mm. Zu lange und zu kurze Zeilen kosten Leseenergie." }
        ]
      },
      {
        id: "Gd3", titel: "Der Farbkreis", dauer: "ca. 15 Min.", quelle: "nach Itten, The Art of Color (12-teiliger Farbkreis, Orange und Blau komplementär, Rotorange wärmste und Blaugrün kälteste Farbe, Simultankontrast); Winkelrechnung eigen",
        lernziel: "Den Farbkreis in Winkeln lesen und Komplementärfarben finden.",
        schritte: [
          { typ: "text", titel: "Zwölf Farben", absaetze: [
            "Itten entwickelt den 12-teiligen Farbkreis aus den Grundfarben Gelb, Rot und Blau. Mischt man je zwei, entstehen Orange (Gelb und Rot), Grün (Gelb und Blau) und Violett (Rot und Blau). Im Kreis stehen sich Komplementärfarben gegenüber, etwa Orange und Blau. Itten kennt sieben Farbkontraste, darunter den Simultankontrast: Eine Farbe verändert die Wirkung ihrer Nachbarfarbe.",
            "Wir legen den Kreis auf Grad: Gelb steht bei 0°, im Uhrzeigersinn folgen Gelborange, Orange, Rotorange, Rot, Rotviolett, Violett, Blauviolett, Blau, Blaugrün, Grün, Gelbgrün."] },
          { typ: "rechnen", frage: "Wie viel Grad liegen zwischen zwei Nachbarfarben? Bei welchem Winkel steht Orange? Bei welchem Blau? Wie groß ist der Winkel zwischen Orange und Blau?",
            hinweis: "360 durch 12. Orange ist die dritte Farbe nach Gelb, also zwei Schritte. Blau ist acht Schritte entfernt.",
            felder: [
              { label: "Schritt", einheit: "°", loesung: 30, tol: 0 },
              { label: "Orange", einheit: "°", loesung: 60, tol: 0 },
              { label: "Blau", einheit: "°", loesung: 240, tol: 0 },
              { label: "Orange zu Blau", einheit: "°", loesung: 180, tol: 0 }
            ],
            erklaerung: "360 : 12 = 30°. Orange: 2 · 30 = 60°. Blau: 8 · 30 = 240°. 240 − 60 = 180°: Orange und Blau liegen gegenüber." },
          { typ: "zuordnen", frage: "Ordne jeder Farbe ihre Komplementärfarbe zu.",
            paare: [
              { links: "Gelb", rechts: "Violett" },
              { links: "Rot", rechts: "Grün" },
              { links: "Orange", rechts: "Blau" }
            ],
            erklaerung: "Gegenüber liegt jeweils der Winkel plus 180°: Gelb 0° und Violett 180°, Rot 120° und Grün 300°, Orange 60° und Blau 240°." },
          { typ: "rechnen", frage: "Wie viele Komplementärpaare hat der Kreis mit 12 Farben?",
            felder: [{ label: "Paare", loesung: 6, tol: 0 }],
            erklaerung: "12 Farben : 2 = 6 Paare." },
          { typ: "wahl", frage: "Ein graues Quadrat wirkt auf Rotorange bläulich, auf Eisblau rötlich. Welcher Kontrast ist das?",
            optionen: [
              { t: "Der Simultankontrast.", ok: true },
              { t: "Der Hell-Dunkel-Kontrast.", ok: false, warum: "Hier ändert sich nicht die Helligkeit, sondern der Farbeindruck des Grau." },
              { t: "Der Quantitätskontrast.", ok: false, warum: "Der Quantitätskontrast betrifft die Größe der Farbflächen im Verhältnis." }
            ],
            erklaerung: "Itten: Das Auge fordert zur gesehenen Farbe die Gegenfarbe; dadurch verändert sich ein Grau auf farbigem Grund." }
        ]
      },
      {
        id: "Gd4", titel: "Reicht der Kontrast?", dauer: "ca. 30 Min.", quelle: "nach WCAG 2.0, Begriffe contrast ratio und relative luminance, Erfolgskriterium 1.4.3 (4,5 : 1 normal, 3 : 1 groß); Werte nachgerechnet",
        lernziel: "Das Kontrastverhältnis aus der relativen Helligkeit berechnen und gegen die Grenzwerte prüfen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Damit Text für alle lesbar ist, legt die Richtlinie WCAG ein Mindest-Kontrastverhältnis fest. Es ist (L1 + 0,05) geteilt durch (L2 + 0,05), mit L1 als Helligkeit der helleren und L2 der dunkleren Farbe. Es liegt zwischen 1 und 21. Für normalen Text verlangt die Stufe AA mindestens 4,5 : 1, für große Schrift (ab 18 Punkt oder 14 Punkt fett) 3 : 1.",
            "Die relative Helligkeit L von Weiß ist 1, von Schwarz 0. Für ein Grau mit dem Wert v (0 bis 255) rechnet man: L = ((v : 255 + 0,055) : 1,055) hoch 2,4. Hier hast du einen Taschenrechner nötig; die Schritte sind aber überschaubar."] },
          { typ: "rechnen", frage: "Wie groß ist das Kontrastverhältnis von Weiß auf Schwarz?",
            hinweis: "(1 + 0,05) geteilt durch (0 + 0,05).",
            felder: [{ label: "Kontrast", loesung: 21, tol: 0 }],
            erklaerung: "1,05 : 0,05 = 21. Das ist der größte mögliche Wert." },
          { typ: "rechnen", frage: "Grau #767676 hat den Wert v = 118. Wie groß ist v : 255 (vier Stellen)? Wie groß ist L (vier Stellen)? Wie groß ist der Kontrast auf Weiß (zwei Stellen)?",
            hinweis: "L = ((0,4627 + 0,055) : 1,055) hoch 2,4. Kontrast: 1,05 durch (L + 0,05).",
            felder: [
              { label: "v : 255", loesung: 0.4627, tol: 0.0005 },
              { label: "L", loesung: 0.1812, tol: 0.0007 },
              { label: "Kontrast", loesung: 4.54, tol: 0.02 }
            ],
            erklaerung: "118 : 255 = 0,4627. (0,4627 + 0,055) : 1,055 = 0,4907, hoch 2,4 ergibt 0,1812. Kontrast: 1,05 : 0,2312 ≈ 4,54." },
          { typ: "rechnen", frage: "Grau #777777 hat L = 0,1845. Wie groß ist der Kontrast auf Weiß (zwei Stellen)?",
            hinweis: "1,05 durch (0,1845 + 0,05).",
            felder: [{ label: "Kontrast", loesung: 4.48, tol: 0.02 }],
            erklaerung: "1,05 : 0,2345 ≈ 4,48." },
          { typ: "wahl", frage: "Welches der beiden Grautöne besteht auf Weiß die Stufe AA für normalen Text (mindestens 4,5 : 1)?",
            optionen: [
              { t: "Nur #767676 mit 4,54.", ok: true },
              { t: "Nur #777777 mit 4,48.", ok: false, warum: "4,48 liegt unter 4,5 und besteht knapp nicht." },
              { t: "Beide, weil der Unterschied winzig ist.", ok: false, warum: "Grenzwerte sind Grenzwerte: 4,48 ist kleiner als 4,5." }
            ],
            erklaerung: "Ein kaum sichtbarer Unterschied entscheidet hier über bestanden oder nicht bestanden." },
          { typ: "rechnen", frage: "Grau #949494 hat L = 0,2961. Wie groß ist der Kontrast auf Weiß (zwei Stellen)? Gelb #FFFF00 hat L = 0,9278: Wie groß ist der Kontrast von Weiß auf Gelb (zwei Stellen)?",
            hinweis: "Beide Male: 1,05 durch (L + 0,05).",
            felder: [
              { label: "Grau #949494", loesung: 3.03, tol: 0.02 },
              { label: "Gelb", loesung: 1.07, tol: 0.02 }
            ],
            erklaerung: "1,05 : 0,3461 ≈ 3,03. 1,05 : 0,9778 ≈ 1,07. Gelb ist die hellste Farbe und hebt sich auf Weiß kaum ab." },
          { typ: "wahl", frage: "Reicht das Grau #949494 mit 3,03 für Text?",
            optionen: [
              { t: "Nur für große Schrift (mindestens 3 : 1), nicht für normalen Text.", ok: true },
              { t: "Ja, für jeden Text.", ok: false, warum: "Für normalen Text verlangt AA mindestens 4,5 : 1." },
              { t: "Nein, für keinen Text.", ok: false, warum: "Große Schrift braucht nur 3 : 1; 3,03 liegt darüber." }
            ],
            erklaerung: "Große Schrift ist leichter zu erkennen, deshalb gilt der niedrigere Grenzwert." }
        ]
      },
      {
        id: "Gd5", titel: "Der Entwurf auf dem Prüfstand", dauer: "ca. 20 Min.", quelle: "nach Rand, Thoughts on Design (drei Klassen von Material; irrelevantes Design ist kein gutes Design) und Studien- und Prüfungsordnung Hof § 8 und Anlage (Designprojekte); in eigenen Worten",
        lernziel: "Einen Entwurf in drei Materialklassen zerlegen und eine hilfreiche Kritik erkennen.",
        schritte: [
          { typ: "text", titel: "Drei Arten von Material", absaetze: [
            "Paul Rand unterscheidet drei Klassen von Material, mit denen ein Gestalter arbeitet: das Gegebene (Produkt, Text, Slogan, Format), das Formale (Raum, Kontrast, Proportion, Rhythmus, Farbe) und das Psychologische (Wahrnehmung, Instinkte, Gefühle der Betrachter). Gestaltung, die nichts mit der Aufgabe zu tun hat, ist nach Rand kein gutes Design.",
            "Im Studium üben das die Designprojekte. Die Hofer Ordnung verlangt drei Designprojekte der ersten Stufe (je 5 Leistungspunkte), zwei der zweiten (je 7,5) und zwei der dritten (je 10). Das ganze Studium hat 210 Punkte."] },
          { typ: "zuordnen", frage: "Ordne jedes Beispiel der Materialklasse zu.",
            paare: [
              { links: "Der Slogan der Anzeige", rechts: "Gegebenes" },
              { links: "Der Kontrast zwischen Schrift und Bild", rechts: "Formales" },
              { links: "Die Neugier der Betrachter", rechts: "Psychologisches" }
            ],
            erklaerung: "Der Slogan liegt vor, der Kontrast gestaltet der Entwerfer, die Neugier ist die Reaktion der Menschen." },
          { typ: "rechnen", frage: "Wie viele Leistungspunkte haben die sieben Designprojekte zusammen? Wie viel Prozent der 210 Punkte sind das (eine Stelle)?",
            hinweis: "3 mal 5 plus 2 mal 7,5 plus 2 mal 10. Dann durch 210 mal 100.",
            felder: [
              { label: "Punkte", einheit: "LP", loesung: 50, tol: 0 },
              { label: "Anteil", einheit: "%", loesung: 23.8, tol: 0.1 }
            ],
            erklaerung: "15 + 15 + 20 = 50 Punkte. 50 : 210 ≈ 23,8 %." },
          { typ: "wahl", frage: "Welche Kritik hilft dem Entwurf am meisten?",
            optionen: [
              { t: "Was ist die Botschaft, und wer ist das Publikum? Unterstützt die Gestaltung beides?", ok: true },
              { t: "Mir gefällt es nicht.", ok: false, warum: "Das sagt etwas über den Geschmack, aber nichts darüber, was der Entwurf leisten soll." },
              { t: "Machen wir es einfach bunter.", ok: false, warum: "Ohne Bezug zur Aufgabe ist das genau die Irrelevanz, die Rand als schlechtes Design beschreibt." }
            ],
            erklaerung: "Gute Kritik misst den Entwurf an seiner Aufgabe. Die Studienordnung nennt auch das kritische Prüfen von Lösungen als Ziel." }
        ]
      }
    ],
    bonus: [{ id: "Gd6", titel: "Ein Logo aus drei Formen (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: Hochschule für angewandte Wissenschaften Hof, Bachelor Kommunikationsdesign (Satzung vom 25. April 2024). Es ist ein Bachelor of Arts an einer Hochschule für angewandte Wissenschaften, nicht an einer Universität.",
      punkte: [
        "Aufbau: sieben Semester mit 210 Leistungspunkten: Grundlagen (1. und 2. Semester, 60 Punkte), Spezialisierung (3. und 4., 60), Praxissemester (5., 30), Festigung (6., 30) und Bachelorarbeit (7., 30).",
        "Der Grundlagenbereich besteht aus zwölf Modulen zu je 5 Punkten und 4 Semesterwochenstunden, darunter Designgrundlagen, Interaction/Information Design, Digital Design, Bild und Wirkung, Grundlagen Technologien und Angewandte Designwissenschaften. Im Mittel sind das 24 Wochenstunden je Semester.",
        "Geprüft wird meist mit Studienarbeiten oder Portfolios; schriftliche Prüfungen gibt es nur in wenigen Modulen.",
        "Wer nach dem Grundlagenbereich weniger als 50 Punkte hat, darf an den späteren Studienabschnitten nicht teilnehmen.",
        "Das Praxissemester dauert mindestens 20 Wochen Vollzeit, die Bachelorarbeit hat eine Frist von 17 Wochen.",
        "Das Fach hat rund 26.308 Studierende, davon 69 % Frauen und 18 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Rechnung: 12 Module mal 4 Wochenstunden sind 48 Wochenstunden in zwei Semestern, also im Mittel 24 je Semester."
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Entwurf und Abgabe.", "Sieben Designprojekte, dazu Studienarbeiten und Portfolios statt Klausuren."],
        ["Das Praxissemester ist lang.", "Mindestens 20 Wochen in Vollzeit am Stück, dazu 17 Wochen für die Bachelorarbeit."],
        ["Eine Hürde nach dem ersten Jahr.", "Wer weniger als 50 von 60 Punkten des Grundlagenbereichs hat, wird für spätere Abschnitte gesperrt."],
        ["Kritik gehört dazu.", "Das Studium will, dass Probleme erkannt und Lösungen kritisch geprüft werden."],
        ["Das Einkommen liegt niedriger.", "Für Abschlüsse in Geisteswissenschaften und Kunst (Gruppe, nicht nur Grafikdesign) lag das mittlere Nettoeinkommen Angestellter 2025 bei 3.277 Euro, bei allen Hochschulabschlüssen bei 4.141 Euro. Selbständige verdienten in dieser Gruppe im Mittel 500 Euro weniger als Angestellte."],
        ["Abbruch: etwa 30 % im verwandten Uni-Bachelor.", "Das DZHW schätzt für Universitäts-Bachelor in Kunst und Kunstwissenschaft 30 % ohne Abschluss (Absolventenjahrgang 2020, nur Deutsche, Schätzung). Der Studiengang in der App ist an einer Hochschule für angewandte Wissenschaften; die Zahl gilt für den verwandten Uni-Bereich."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Satzung nennt eigene Unternehmen sowie die Arbeit als Angestellte oder Freie in Designagenturen und -büros, in Forschungsinstituten und in Designabteilungen von Firmen und Konzernen.",
        "Die Bundesagentur führt Kommunikationsdesigner/in, Mediendesigner/in, Webdesigner/in, Ausstellungsdesigner/in und Gamedesigner/in als Studienberufe im Feld Kunst, Kultur, Gestaltung; Branchen sind etwa Designbüros, Werbe-, Medien- und PR-Agenturen und die Film- und Videoproduktion.",
      ],
      zahlen: [
        ["26.308", "Studierende im Fach Grafikdesign (Wintersemester 2025/26)"],
        ["7", "Semester Regelstudienzeit im Bachelor Kommunikationsdesign, Hochschule Hof"],
        ["3.277 €", "mittleres Nettoeinkommen Angestellter mit Abschluss in Geisteswissenschaften und Kunst (2025, Gruppe)"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Studien- und Prüfungsordnung Kommunikationsdesign, Hochschule Hof (2024), §§ 2, 4, 9, 10; Bundesagentur für Arbeit, Berufe im Überblick (2025) und Blickpunkt Arbeitsmarkt Akademiker, Kapitel 2.11 (Mikrozensus 2025). Zahl der Gruppe."
    }
  };

  window.FAECHER = window.FAECHER.concat([POL, GRA]);

  var REIHE = ["bwl", "informatik", "medizin", "psychologie", "jura", "sozialearbeit", "maschinenbau", "philosophie", "wirtschaftsinformatik", "elektrotechnik", "germanistik", "bauingenieur", "biologie", "erziehung", "anglistik", "mathematik", "gesundheit", "physik", "architektur", "chemie", "politik", "geschichte", "grafikdesign", "sport", "vwl", "geografie"];
  window.FAECHER.sort(function (a, b) { return REIHE.indexOf(a.id) - REIHE.indexOf(b.id); });
})();
