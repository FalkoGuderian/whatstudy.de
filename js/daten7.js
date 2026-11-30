/* Inhalte Schnupperstudium, Teil 7: Physik (sechzehntes Fach) und Chemie (siebzehntes Fach), nur App_Match.
   Quellen: [Q] belegt in books/physik und books/chemie, [E] eigene Formulierung (stoff.md Abschnitte 22 und 23).
   Alle Zahlen in den Aufgaben sind konstruiert oder allgemein bekannte Konstanten und nachgerechnet.
   Chemie: nur Rechnen am Schreibtisch, keine Versuchsanleitungen. KI-Prüfung 2026-11-11, Fachleute-Check offen (E6). */
(function () {
  "use strict";

  var PHYSIK = {
    id: "physik", name: "Physik", farbe: "#5a4fb0", symbol: "", aktiv: true,
    symbolSvg: '<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.6"/>',
    dozent: "Herr Faraday",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Alle Zahlen außer bekannten Konstanten sind konstruiert.",
    kurz: "Die Natur in Gleichungen fassen und die Gleichung am Messwert prüfen.",
    arbeitsweise: {
      titel: "Wie Physik arbeitet",
      absaetze: [
        "Physik beschreibt Vorgänge mit Mathematik und prüft sie im Experiment. Demtröder beginnt sein Lehrbuch mit der Bedeutung des Experiments und dem Modellbegriff und erzählt, dass Galilei nicht den freien Fall, sondern die Bewegung auf der schiefen Ebene maß, weil dort die Beschleunigung kleiner ist und die damaligen Uhren sie genauer erfassen konnten.",
        "Mit Newton beginnt die Einführung der Mathematik in die Physik: wenige Grundprinzipien (Trägheit, actio gleich reactio, Kraft gleich Impulsänderung) erklären die Mechanik. Schon im ersten Kapitel stehen beide Lehrbücher, Tipler und Demtröder, bei Messgenauigkeit und Messfehlern."
      ],
      punkte: [
        "Messen und Einheiten, dann Bewegung, Kräfte, Energie, Impuls, Gravitation, Wärme.",
        "Fehlerrechnung ist Teil des Handwerks, nicht ein Anhang.",
        "Differenzialrechnung wird früh benutzt."
      ],
      fussnote: "Quellen: Demtröder, Experimentalphysik 1; Tipler, Physik; Newton, Principia. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Ph1", titel: "Abschätzen", dauer: "ca. 10 Min.", quelle: "nach Tipler, Physik, Abschnitt Größenordnungen und signifikante Stellen; Zahlen selbst",
        lernziel: "Eine Größe mit gerundeten Annahmen abschätzen und die Größenordnung sichern.",
        schritte: [
          { typ: "text", titel: "Die Frage", absaetze: [
            "Wie viele Atemzüge macht ein Mensch in einem Jahr, wie viele in 80 Jahren? Physikerinnen und Physiker schätzen so etwas ab: Annahmen rund machen, rechnen, Größenordnung prüfen.",
            "Annahme: 15 Atemzüge je Minute."] },
          { typ: "rechnen", frage: "Wie viele Atemzüge sind es in einem Jahr und in 80 Jahren? Rechne mit 365 Tagen.",
            hinweis: "15 mal 60 Minuten mal 24 Stunden mal 365 Tage.",
            felder: [
              { label: "Atemzüge in einem Jahr", loesung: 7884000, tol: 0 },
              { label: "Atemzüge in 80 Jahren", loesung: 630720000, tol: 0 }
            ],
            erklaerung: "15 · 60 · 24 · 365 = 7.884.000, also etwa 7,9 Millionen. Mal 80 sind es 630.720.000, etwa 631 Millionen. Die Größenordnung: hundert Millionen bis eine Milliarde." },
          { typ: "wahl", frage: "Du schreibst als Ergebnis „genau 631.152.000 Atemzüge“. Was ist daran nicht in Ordnung?",
            optionen: [
              { t: "Die Annahmen (15 je Minute, 80 Jahre) sind grob; so viele Stellen täuschen eine Genauigkeit vor, die es nicht gibt.", ok: true },
              { t: "Nichts: Je mehr Stellen, desto besser.", ok: false, warum: "Mehr Stellen als die Annahmen hergeben sind keine Genauigkeit, sondern Schein." },
              { t: "Die Zahl ist zu groß, um sinnvoll zu sein.", ok: false, warum: "Die Größe ist plausibel. Es geht um die Genauigkeit der Angabe." }
            ],
            erklaerung: "Das Ergebnis kann höchstens so genau sein wie die ungenaueste Annahme. „Etwa 6 · 10⁸“ ist ehrlicher als eine Zahl mit neun Stellen." }
        ]
      },
      {
        id: "Ph2", titel: "Messreihe mit Fehler", dauer: "ca. 20 Min.", quelle: "nach Tipler (Standardabweichung, Fehlerfortpflanzung) und Demtröder; Messwerte selbst",
        lernziel: "Aus einer Messreihe einen Wert mit Fehler berechnen und prüfen, ob er zum Tabellenwert passt.",
        schritte: [
          { typ: "text", titel: "Das Pendel", absaetze: [
            "Ein Pendel (Länge 1,000 m, die Länge sei fehlerfrei angenommen) schwingt. Du stoppst fünfmal die Schwingungsdauer T, in Sekunden:",
            "2,01 · 1,98 · 2,04 · 1,99 · 2,03",
            "Daraus folgt die Fallbeschleunigung g = 4π² · L : T². Wie sicher ist sie?"] },
          { typ: "rechnen", frage: "Berechne den Mittelwert von T, die Standardabweichung der Einzelmessung (durch n − 1) und den Fehler des Mittelwerts (Standardabweichung durch Wurzel aus 5).",
            hinweis: "Abweichungen vom Mittel: 0, −0,03, +0,03, −0,02, +0,02. Quadratsumme 0,0026. Durch 4 teilen, Wurzel ziehen. Dann durch √5.",
            felder: [
              { label: "Mittelwert T", einheit: "s", loesung: 2.01, tol: 0.005 },
              { label: "Standardabweichung der Einzelmessung", einheit: "s", loesung: 0.0255, tol: 0.001 },
              { label: "Fehler des Mittelwerts", einheit: "s", loesung: 0.0114, tol: 0.001 }
            ],
            erklaerung: "Summe 10,05, durch 5 ergibt 2,01. Quadrate 0, 0,0009, 0,0009, 0,0004, 0,0004; Summe 0,0026; durch 4 gibt 0,00065; Wurzel 0,0255. Durch √5 ≈ 2,236 ergibt 0,0114 s." },
          { typ: "rechnen", frage: "Berechne g mit dem Mittelwert T = 2,01 s und L = 1,000 m, und den Fehler von g. Der relative Fehler von g ist doppelt so groß wie der relative Fehler von T (weil T im Quadrat steht).",
            hinweis: "g = 39,478 : 4,0401. Fehler von g = g mal 2 mal 0,0114 : 2,01.",
            felder: [
              { label: "g", einheit: "m/s²", loesung: 9.77, tol: 0.03 },
              { label: "Fehler von g", einheit: "m/s²", loesung: 0.11, tol: 0.01 }
            ],
            erklaerung: "4π² ≈ 39,478; T² = 4,0401; g ≈ 9,77 m/s². Relativer Fehler von T: 0,0114 : 2,01 ≈ 0,57 %, doppelt gibt 1,13 %, mal 9,77 ergibt 0,11 m/s²." },
          { typ: "wahl", frage: "Der Tabellenwert ist 9,81 m/s². Dein Ergebnis ist 9,77 ± 0,11 m/s². Verträgt sich beides?",
            optionen: [
              { t: "Ja: Die Differenz 0,04 ist viel kleiner als der Fehler 0,11. Die Messung widerspricht dem Tabellenwert nicht.", ok: true },
              { t: "Nein: 9,77 ist nicht 9,81.", ok: false, warum: "Kein Messwert trifft genau. Entscheidend ist, ob die Abweichung innerhalb des Fehlers liegt." },
              { t: "Das lässt sich nicht beurteilen, weil nur fünf Messungen vorliegen.", ok: false, warum: "Mit fünf Messungen kann man schon einen Fehler abschätzen. Mehr Messungen würden ihn verkleinern, nicht erst ermöglichen." }
            ],
            erklaerung: "Messen heißt Wert und Fehler angeben. Ohne Fehler kann man nicht sagen, ob zwei Zahlen zusammenpassen." }
        ]
      },
      {
        id: "Ph3", titel: "Schiefer Wurf", dauer: "ca. 15 Min.", quelle: "nach Tipler, Abschnitt schräger Wurf als Überlagerung zweier Bewegungen; Zahlen selbst",
        lernziel: "Eine Bewegung in waagerecht und senkrecht zerlegen.",
        schritte: [
          { typ: "text", titel: "Zwei Bewegungen in einer", absaetze: [
            "Ein Ball wird mit 20 m/s unter 30° zur Waagerechten abgeworfen (g = 9,81 m/s², kein Luftwiderstand).",
            "Waagerecht fliegt er gleichförmig, senkrecht wird er abgebremst und fällt dann. Beides läuft gleichzeitig und unabhängig."] },
          { typ: "rechnen", frage: "Berechne die senkrechte Anfangsgeschwindigkeit, die Wurfdauer, die größte Höhe und die Wurfweite.",
            hinweis: "v senkrecht = 20 · sin 30° = 10 m/s. Wurfdauer = 2 · 10 : 9,81. Höhe = 10² : (2 · 9,81). Waagerecht: 20 · cos 30° = 17,32 m/s.",
            felder: [
              { label: "Senkrechte Anfangsgeschwindigkeit", einheit: "m/s", loesung: 10, tol: 0.05 },
              { label: "Wurfdauer", einheit: "s", loesung: 2.04, tol: 0.02 },
              { label: "Größte Höhe", einheit: "m", loesung: 5.1, tol: 0.05 },
              { label: "Wurfweite", einheit: "m", loesung: 35.3, tol: 0.3 }
            ],
            erklaerung: "t = 2 · 10 : 9,81 ≈ 2,04 s; H = 100 : 19,62 ≈ 5,10 m; Weite = 17,32 · 2,04 ≈ 35,3 m. Kontrolle: 20² · sin 60° : 9,81 ≈ 35,3 m." },
          { typ: "wahl", frage: "Unter welchem anderen Winkel als 30° fliegt der Ball (ohne Luftwiderstand, gleiche Geschwindigkeit) genauso weit?",
            optionen: [
              { t: "60°, weil sin 120° gleich sin 60° ist: Die Weite hängt von sin(2 · Winkel) ab.", ok: true },
              { t: "45°, denn das ist der beste Winkel.", ok: false, warum: "Unter 45° fliegt der Ball am weitesten, nicht genauso weit wie bei 30°." },
              { t: "150°, weil 180° minus 30°.", ok: false, warum: "150° würde nach hinten werfen. Der gleiche Wert von sin(2 · Winkel) ergibt sich bei 60°." }
            ],
            erklaerung: "Zwei Winkel, die sich zu 90° ergänzen, liefern dieselbe Weite. 30° gibt einen flachen weiten Wurf, 60° einen hohen." }
        ]
      },
      {
        id: "Ph4", titel: "Energie bilanzieren", dauer: "ca. 15 Min.", quelle: "nach Tipler und Demtröder, Energieerhaltung; Zahlen selbst",
        lernziel: "Mit Energieerhaltung Geschwindigkeiten berechnen und Verlust beziffern.",
        schritte: [
          { typ: "text", titel: "Der Wagen", absaetze: [
            "Ein Wagen (500 kg) startet in 30 m Höhe aus der Ruhe. Ohne Reibung wandelt sich Lageenergie vollständig in Bewegungsenergie.",
            "Es gilt: m · g · Δh = ½ · m · v². Die Masse kürzt sich heraus: v = √(2 · g · Δh)."] },
          { typ: "rechnen", frage: "Wie schnell ist der Wagen reibungsfrei in 10 m Höhe (Höhenunterschied 20 m) und am Boden (30 m)?",
            hinweis: "v = √(2 · 9,81 · Δh).",
            felder: [
              { label: "Geschwindigkeit in 10 m Höhe", einheit: "m/s", loesung: 19.8, tol: 0.2 },
              { label: "Geschwindigkeit am Boden", einheit: "m/s", loesung: 24.3, tol: 0.2 }
            ],
            erklaerung: "√392,4 ≈ 19,8 m/s; √588,6 ≈ 24,3 m/s." },
          { typ: "rechnen", frage: "Gemessen werden am Boden nur 20 m/s. Wie groß ist die Lageenergie am Start, die Bewegungsenergie am Boden und der Verlust in Prozent?",
            hinweis: "E = m · g · h und E = ½ · m · v².",
            felder: [
              { label: "Lageenergie am Start", einheit: "J", loesung: 147150, tol: 10 },
              { label: "Bewegungsenergie am Boden", einheit: "J", loesung: 100000, tol: 10 },
              { label: "Verlust", einheit: "%", loesung: 32, tol: 0.5 }
            ],
            erklaerung: "500 · 9,81 · 30 = 147.150 J; ½ · 500 · 400 = 100.000 J; Verlust 47.150 J, das sind etwa 32 % der Anfangsenergie (durch Reibung in Wärme)." },
          { typ: "wahl", frage: "Hängt die reibungsfreie Endgeschwindigkeit von der Masse des Wagens ab?",
            optionen: [
              { t: "Nein: Die Masse steht auf beiden Seiten der Gleichung und kürzt sich heraus.", ok: true },
              { t: "Ja: Schwerere Wagen sind schneller.", ok: false, warum: "Schwerere Wagen haben mehr Energie, brauchen aber auch mehr. Ohne Reibung kürzt sich die Masse." },
              { t: "Ja: Schwerere Wagen sind langsamer.", ok: false, warum: "Auch das stimmt ohne Reibung nicht. Mit Luftwiderstand könnte die Masse eine Rolle spielen." }
            ],
            erklaerung: "Das ist Galileis Beobachtung zum freien Fall in neuer Gestalt: Schwere und leichte Körper fallen ohne Reibung gleich schnell." }
        ]
      },
      {
        id: "Ph5", titel: "Die Erde mit dem Mond wiegen", dauer: "ca. 20 Min.", quelle: "nach Tipler (Gravitation und Kepler'sche Gesetze; G, Erdmasse, Mondabstand) und Demtröder; Rechenweg selbst",
        lernziel: "Eine Mehrschrittrechnung mit Zehnerpotenzen und Einheiten durchhalten. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Der Mond umläuft die Erde in 27,3 Tagen im Abstand von 3,844 · 10⁸ m. Aus Gravitationskraft gleich Zentripetalkraft folgt die Masse der Erde:",
            "M = 4π² · r³ : (G · T²), mit G = 6,674 · 10⁻¹¹ N·m²/kg².",
            "Sechs Rechenschritte mit Zehnerpotenzen. Ein einziger Fehler im Exponenten macht das Ergebnis um Zehnerpotenzen falsch. Das ist mühsam und soll es sein."] },
          { typ: "rechnen", frage: "Rechne in Schritten (Zahl vor dem Mal-Zeichen mit vier Stellen, Exponent in der Aufgabe angegeben): T in Sekunden, T² (in 10¹² s²) und r³ (in 10²⁵ m³).",
            hinweis: "T = 27,3 · 86.400. Quadrieren. r³ = 3,844 hoch 3 mal 10²⁴, dann auf 10²⁵ umrechnen.",
            felder: [
              { label: "T", einheit: "s", loesung: 2358720, tol: 5 },
              { label: "T² in 10¹² s²", loesung: 5.564, tol: 0.01 },
              { label: "r³ in 10²⁵ m³", loesung: 5.68, tol: 0.01 }
            ],
            erklaerung: "27,3 · 86.400 = 2.358.720 s. Das Quadrat ist 5,564 · 10¹² s². 3,844³ ≈ 56,80, also r³ ≈ 5,680 · 10²⁵ m³." },
          { typ: "rechnen", frage: "Jetzt Zähler 4π² · r³ (in 10²⁷), Nenner G · T², und die Masse M in 10²⁴ kg.",
            hinweis: "39,478 · 5,680 · 10²⁵ = 2,2424 · 10²⁷. Nenner: 6,674 · 10⁻¹¹ · 5,564 · 10¹² ≈ 371,3. M = Zähler : Nenner.",
            felder: [
              { label: "Zähler in 10²⁷", loesung: 2.242, tol: 0.01 },
              { label: "Nenner", loesung: 371.3, tol: 0.5 },
              { label: "M in 10²⁴ kg", loesung: 6.04, tol: 0.03 }
            ],
            erklaerung: "Zähler 2,242 · 10²⁷, Nenner 371,3, M ≈ 6,04 · 10²⁴ kg. Der Tabellenwert ist 5,97 · 10²⁴ kg, die Abweichung beträgt etwa 1,2 %." },
          { typ: "wahl", frage: "Die Dimensionsprüfung: Hat M = 4π² · r³ : (G · T²) wirklich die Einheit einer Masse?",
            optionen: [
              { t: "Ja: m³ geteilt durch (N·m²/kg² mal s²) ergibt mit N = kg·m/s² die Einheit kg.", ok: true },
              { t: "Nein: Es kommt eine Länge heraus.", ok: false, warum: "Im Zähler steht m³, im Nenner steckt m² und s²; mit N = kg·m/s² bleibt kg übrig." },
              { t: "Das lässt sich nur im Experiment sagen.", ok: false, warum: "Einheiten prüft man am Schreibtisch, bevor man zahlenmäßig rechnet." }
            ],
            erklaerung: "Die Einheitenprobe fängt viele Fehler ab. Gerade weil man den Mond nicht auf die Waage legen kann, ist es erstaunlich, dass sich die Erde mit Papier und Taschenrechner wiegen lässt." }
        ]
      }
    ],
    bonus: [{ id: "Ph6", titel: "Dimensionsanalyse (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Bachelor Physik (Studienordnung vom 22. Juli 2020). Andere Hochschulen weichen ab.",
      punkte: [
        "Sechs Semester, Studienbeginn nur zum Wintersemester. Das 6. Semester ist ein Mobilitätsfenster. 23 Pflichtmodule und ein nichtphysikalisches Wahlpflichtmodul zur Auswahl aus Chemie, Elektronik, Informatik und Philosophie. Die Wahl ist verbindlich, eine Umwahl ist möglich.",
        "Experimentalphysik in sechs Modulen: Mechanik und Wärme, Elektromagnetismus und Optik, Wellen und Quanten, Atom- und Molekülphysik, Festkörperphysik sowie Teilchen- und Kernphysik. Jedes Modul hat 6 Punkte, vier Stunden Vorlesung und zwei Stunden Übung pro Woche und eine Klausur von 180 Minuten.",
        "Theoretische Physik in sechs Modulen mit je 7 Punkten: Rechenmethoden der Physik, Theoretische Mechanik, Theoretische Elektrodynamik, Quantentheorie I, Thermodynamik und Statistische Physik, Quantentheorie II. Auch hier dauert die Klausur 180 Minuten.",
        "Mathematik gehört von Anfang an dazu: Im 1. Semester stehen Lineare Algebra und Analysis mit je 7 Punkten, vier Stunden Vorlesung und zwei Stunden Übung. Vor der Klausur ist eine Prüfungsvorleistung nötig. Dazu kommen Physikalische Praktika, das Einführungspraktikum beginnt im 1. Semester.",
        "Vorausgesetzt werden Kenntnisse auf Grundkurs-Abiturniveau. Für das Elektronik-Praktikum im Wahlpflichtmodul ist vorher ein Eingangstest nötig.",
        "Das Fach hat rund 42.999 Studierende, davon 29 % Frauen und 23 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "TU Dresden: 30 Leistungspunkte je Semester, ein Punkt steht für 30 Arbeitsstunden, das sind 900 Stunden je Semester und etwa 35 Stunden pro Woche inklusive Selbststudium. Ein Experimentalphysik-Modul hat 180 Stunden Aufwand, ein Modul der Theoretischen Physik 210 Stunden. (Studienordnung 2020; eigene Rechnung)"
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Abbruch: etwa 60 % im Uni-Bachelor.", "Von den Studienanfängern 2016/17 im Uni-Bachelor Physik und Geowissenschaften haben schätzungsweise 60 % ohne Abschluss aufgehört. Zum Vergleich: Biologie 31 %, Chemie 52 %, Mathematik 59 %, Geographie 30 %. Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022, Anhang Tabelle A1)"],
        ["Rechnen, prüfen, nochmal rechnen.", "Die Aufgaben „Messreihe mit Fehler“ und „Die Erde mit dem Mond wiegen“ zeigen, wie viel Sorgfalt mit Zahlen, Einheiten und Fehlern verlangt wird. Die Fehlerrechnung steht in Tipler und Demtröder schon im ersten Kapitel."],
        ["Fehlerrechnung ist ernst gemeint.", "Eine Buchbesprechung von 1998 sagt, Fehleranalyse werde von Physikern oft benutzt und missbraucht, die Ausbildung dazu sei oft dürftig."],
        ["Umfang.", "Tipler hat 1464 Seiten, Demtröder Band 1 478 Seiten. Beide setzen Differenzialrechnung früh ein."],
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Bundesagentur nennt im Berufsfeld Naturwissenschaften als Studienberufe unter anderem Physiker/in, Astrophysiker/in, Biophysiker/in, Geophysiker/in, Medizinphysiker/in, Wirtschaftsphysiker/in, Ingenieur/in – Bauphysik und Meteorologe/Meteorologin.",
        "Beschäftigung gibt es vor allem in technischer, physikalischer und chemischer Untersuchung, an Universitäten und technischen Hochschulen, in naturwissenschaftlichen Forschungseinrichtungen, in Ingenieurdienstleistungen, Chemie, Pharmazie, im Gesundheitswesen und in der öffentlichen Verwaltung (zum Beispiel Wetterdienst).",
        "Besondere Wege im selben Feld: die Beamtenlaufbahn im Wetterdienst und die Offizierslaufbahn im Geoinformationsdienst der Bundeswehr."
      ],
      zahlen: [
        ["42.999", "Studierende im Fach Physik (Wintersemester 2025/26)"],
        ["29 %", "davon Frauen"],
        ["23 %", "davon Ausländerinnen und Ausländer"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Bundesagentur für Arbeit, Berufe im Überblick, Berufsfeld Naturwissenschaften (Ausgabe 2025). Die BA nennt dort Berufe und Branchen, keine Stellenzahlen für Physik."
    }
  };

  var CHEMIE = {
    id: "chemie", name: "Chemie", farbe: "#c48a1e", symbol: "", aktiv: true,
    symbolSvg: '<path d="M9 3h6"/><path d="M10 3v6L4.5 19a1.8 1.8 0 0 0 1.6 2.7h11.8a1.8 1.8 0 0 0 1.6-2.7L14 9V3"/><path d="M7.5 15h9"/>',
    dozent: "Frau Curie-Lenz",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Alle Zahlen sind konstruiert. Hier wird nur gerechnet, es gibt keine Versuchsanleitungen.",
    kurz: "Mengen berechnen, Umwandlungen als Gleichung schreiben.",
    arbeitsweise: {
      titel: "Wie Chemie arbeitet",
      absaetze: [
        "Chemie fragt, woraus etwas besteht, wie sich Stoffe ineinander umwandeln und wie viel dabei entsteht. Mortimer/Müller bauen das so auf: Die ersten 22 Kapitel legen die Grundlagen der allgemeinen und physikalischen Chemie, danach folgen Anorganik, Organik, Biochemie, Kernchemie und am Schluss ein Kapitel über den Umgang mit Gefahrstoffen und das Gefahrstoffrecht.",
        "Der Einstieg ist Handwerk: Maßeinheiten, signifikante Stellen, Mittelwert und Standardabweichung, dann das Mol, Reaktionsgleichungen, begrenzende Reaktanden, Ausbeute und Konzentration."
      ],
      punkte: [
        "Allgemeine und physikalische Chemie: Mengen, Gleichgewichte, Säuren und Basen.",
        "Anorganische und organische Chemie: Elemente und Verbindungen.",
        "Analytik: Mengen im Labor bestimmen, zum Beispiel durch Titration.",
        "Gefahrstoffe und Sicherheit gehören von Anfang an dazu."
      ],
      fussnote: "Quellen: Mortimer/Müller, Chemie – Das Basiswissen der Chemie; Latscha/Kazmaier/Klein, Organische Chemie; Studienordnung Bachelor Chemie, TU Dresden (2022). In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Ch1", titel: "Reaktionsgleichung ausgleichen", dauer: "ca. 15 Min.", quelle: "nach Mortimer/Müller, Das Mol und Chemische Reaktionsgleichungen; Zahlen selbst",
        lernziel: "Eine Gleichung ausgleichen und aus der Masse die Stoffmenge und das Produkt berechnen.",
        schritte: [
          { typ: "text", titel: "Propan verbrennt", absaetze: [
            "Propan (C₃H₈) verbrennt mit Sauerstoff zu Kohlendioxid und Wasser:",
            "C₃H₈ + ? O₂ → 3 CO₂ + 4 H₂O",
            "Ausgleichen heißt: Auf beiden Seiten stehen gleich viele Atome jeder Sorte. Dafür darf man nur die Zahlen davor (Koeffizienten) ändern."] },
          { typ: "rechnen", frage: "Welcher Koeffizient steht vor O₂? Dann: 88,2 g Propan sind wie viel mol? Und wie viel Gramm CO₂ entstehen daraus?",
            hinweis: "Sauerstoff rechts: 3 · 2 + 4 · 1 Atome. Propan: M = 44,1 g/mol. CO₂: M = 44,01 g/mol, drei mol je mol Propan.",
            felder: [
              { label: "Koeffizient vor O₂", loesung: 5, tol: 0 },
              { label: "Stoffmenge Propan", einheit: "mol", loesung: 2.0, tol: 0.02 },
              { label: "Masse CO₂", einheit: "g", loesung: 264, tol: 1 }
            ],
            erklaerung: "Rechts stehen 3 · 2 + 4 = 10 Sauerstoffatome, also 5 O₂. 88,2 : 44,1 = 2,00 mol. Daraus entstehen 6,00 mol CO₂, das sind 6,00 · 44,01 ≈ 264 g." },
          { typ: "wahl", frage: "Beim Ausgleichen stimmt links und rechts etwas noch nicht. Was darfst du ändern?",
            optionen: [
              { t: "Die Koeffizienten, also die Zahlen vor den Formeln.", ok: true },
              { t: "Die kleinen Zahlen in den Formeln, zum Beispiel aus H₂O ein H₂O₂ machen.", ok: false, warum: "Dann wäre es ein anderer Stoff (Wasserstoffperoxid). Die Formeln der Stoffe stehen fest." },
              { t: "Das Pfeilsymbol.", ok: false, warum: "Der Pfeil sagt nur, dass links Ausgangsstoffe und rechts Produkte stehen." }
            ],
            erklaerung: "Die Koeffizienten sagen, wie viele Teilchen reagieren. Die Indizes in den Formeln sagen, aus welchem Stoff sie bestehen." }
        ]
      },
      {
        id: "Ch2", titel: "Lösung ansetzen", dauer: "ca. 10 Min.", quelle: "nach Mortimer/Müller, Konzentration von Lösungen; Zahlen selbst",
        lernziel: "Konzentration und Verdünnung rechnen.",
        schritte: [
          { typ: "text", titel: "Die Aufgabe", absaetze: [
            "Eine Natronlauge (NaOH in Wasser) soll die Konzentration c = 0,100 mol/L haben und 250 mL ausmachen. Konzentration heißt Stoffmenge geteilt durch das Volumen der Lösung. Die molare Masse von NaOH beträgt 40,00 g/mol.",
            "Das ist eine reine Rechenaufgabe, es wird nichts angesetzt."] },
          { typ: "rechnen", frage: "Wie viel mol NaOH müssen in 250 mL sein, und wie viel Gramm?",
            hinweis: "n = c · V (V in Litern). Dann m = n · M.",
            felder: [
              { label: "Stoffmenge", einheit: "mol", loesung: 0.025, tol: 0.001 },
              { label: "Masse", einheit: "g", loesung: 1.0, tol: 0.05 }
            ],
            erklaerung: "0,100 mol/L · 0,250 L = 0,0250 mol. Mal 40,00 g/mol ergibt 1,00 g." },
          { typ: "rechnen", frage: "Die gleiche Lösung soll aus einer Stammlösung mit c = 1,00 mol/L hergestellt werden. Wie viel mL der Stammlösung werden gebraucht? (c₁ · V₁ = c₂ · V₂)",
            felder: [{ label: "Volumen der Stammlösung", einheit: "mL", loesung: 25, tol: 0.5 }],
            erklaerung: "1,00 · V₁ = 0,100 · 250, also V₁ = 25 mL." },
          { typ: "wahl", frage: "In einer Rechenvorschrift steht „auf 250 mL auffüllen“. Was bedeutet das im Unterschied zu „250 mL Wasser zugeben“?",
            optionen: [
              { t: "Das Gesamtvolumen der fertigen Lösung beträgt 250 mL; die Konzentration bezieht sich auf dieses Gesamtvolumen.", ok: true },
              { t: "Es ist dasselbe.", ok: false, warum: "Nein: Stoff und Wasser ergeben zusammen ein anderes Volumen als Wasser allein. Die Konzentration bezieht sich aber auf die ganze Lösung." },
              { t: "Es wird zuerst 250 mL Wasser gegeben, dann der Stoff dazugerührt.", ok: false, warum: "Dann wäre das Gesamtvolumen größer als 250 mL und die Konzentration stimmt nicht." }
            ],
            erklaerung: "Konzentration ist Stoffmenge pro Liter Lösung, nicht pro Liter zugegebenes Wasser." }
        ]
      },
      {
        id: "Ch3", titel: "pH-Wert", dauer: "ca. 15 Min.", quelle: "nach Mortimer/Müller, Säuren und Basen (pH-Wert); Zahlen selbst",
        lernziel: "Mit dem Logarithmus pH-Werte berechnen.",
        schritte: [
          { typ: "text", titel: "Der Logarithmus", absaetze: [
            "Der pH-Wert ist der negative Zehnerlogarithmus der Konzentration der H⁺-Ionen (in mol/L): pH = −lg c(H⁺). Entsprechend pOH = −lg c(OH⁻), und in Wasser gilt pH + pOH = 14.",
            "Eine Stufe auf der pH-Skala bedeutet also einen Faktor 10 in der Konzentration."] },
          { typ: "rechnen", frage: "Eine Salzsäure hat c(H⁺) = 0,0020 mol/L. Eine Natronlauge hat c(OH⁻) = 0,010 mol/L. Welcher pH-Wert jeweils?",
            hinweis: "Salzsäure: −lg 0,0020 ist −(−2,70). Natronlauge: pOH = 2, also pH = 14 − 2.",
            felder: [
              { label: "pH der Salzsäure", loesung: 2.7, tol: 0.05 },
              { label: "pH der Natronlauge", loesung: 12, tol: 0.05 }
            ],
            erklaerung: "lg 0,0020 ≈ −2,70, also pH 2,70. Bei der Lauge pOH = −lg 0,010 = 2, damit pH = 12,0." },
          { typ: "rechnen", frage: "Um welchen Faktor unterscheidet sich c(H⁺) bei pH 2 und bei pH 5?",
            felder: [{ label: "Faktor", loesung: 1000, tol: 0 }],
            erklaerung: "pH 2 entspricht 10⁻² mol/L, pH 5 entspricht 10⁻⁵ mol/L. Der Quotient ist 10³ = 1000." },
          { typ: "wahl", frage: "Eine Säure wird auf ein Zehntel ihrer Konzentration verdünnt. Was passiert mit dem pH-Wert?",
            optionen: [
              { t: "Er steigt um eine Einheit (genauer: bei starker Säure).", ok: true },
              { t: "Er sinkt um eine Einheit.", ok: false, warum: "Verdünnen macht die Säure schwächer, der pH-Wert steigt." },
              { t: "Er bleibt gleich.", ok: false, warum: "Weniger H⁺ je Liter heißt höherer pH-Wert." }
            ],
            erklaerung: "Ein Zehntel heißt eine Zehnerpotenz weniger, also eine pH-Einheit mehr. Bei schwachen Säuren ist die Rechnung etwas anders; die App bleibt bei starken." }
        ]
      },
      {
        id: "Ch4", titel: "Titration auswerten", dauer: "ca. 15 Min.", quelle: "nach Mortimer/Müller, Volumetrische Analyse; Zahlen selbst",
        lernziel: "Aus dem Verbrauch einer Maßlösung die Konzentration berechnen und die Fehlerrichtung erkennen.",
        schritte: [
          { typ: "text", titel: "Die Messung", absaetze: [
            "20,00 mL einer Essigsäure-Lösung werden mit Natronlauge (c = 0,1000 mol/L) bis zum Farbumschlag des Indikators versetzt. Verbraucht werden 14,40 mL.",
            "Essigsäure und Natronlauge reagieren im Verhältnis 1 zu 1. Am Umschlag ist die Stoffmenge der Lauge gleich der der Säure. Die molare Masse der Essigsäure beträgt 60,05 g/mol. Das ist eine reine Rechenaufgabe."] },
          { typ: "rechnen", frage: "Wie viel mmol Natronlauge wurden verbraucht, wie groß ist die Konzentration der Essigsäure, und welche Massenkonzentration hat sie?",
            hinweis: "n = c · V (V in Litern). Dann c = n : 0,02000 L. Dann ρ = c · M.",
            felder: [
              { label: "Stoffmenge Lauge", einheit: "mmol", loesung: 1.44, tol: 0.01 },
              { label: "Konzentration der Säure", einheit: "mol/L", loesung: 0.072, tol: 0.001 },
              { label: "Massenkonzentration", einheit: "g/L", loesung: 4.32, tol: 0.05 }
            ],
            erklaerung: "n = 0,1000 · 0,01440 = 1,440 · 10⁻³ mol = 1,440 mmol. c = 1,440 · 10⁻³ : 0,02000 = 0,0720 mol/L. ρ = 0,0720 · 60,05 ≈ 4,32 g/L." },
          { typ: "wahl", frage: "Man tropft über den Farbumschlag hinaus weiter zu, ohne es zu merken. Was passiert mit dem berechneten Ergebnis?",
            optionen: [
              { t: "Es wird zu hoch: Der abgelesene Verbrauch ist größer, also scheint mehr Säure dazusein.", ok: true },
              { t: "Es wird zu niedrig.", ok: false, warum: "Zu viel Lauge bedeutet größeren Verbrauch und damit rechnerisch mehr Säure." },
              { t: "Es ändert sich nicht.", ok: false, warum: "Der Verbrauch geht direkt in die Rechnung ein." }
            ],
            erklaerung: "Man muss immer überlegen, in welche Richtung ein Fehler das Ergebnis verschiebt. Das gehört zur Auswertung dazu." }
        ]
      },
      {
        id: "Ch5", titel: "Ausbeute berechnen", dauer: "ca. 20 Min.", quelle: "nach Mortimer/Müller, begrenzende Reaktanden und Ausbeute; Zahlen selbst",
        lernziel: "Eine Mehrschrittrechnung mit begrenzendem Reaktanden und Ausbeute durchführen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "N₂ + 3 H₂ → 2 NH₃. Eingesetzt werden 14,0 g Stickstoff und 4,00 g Wasserstoff. Die Ausbeute beträgt 70 %. Molare Massen: N₂ 28,01 g/mol, H₂ 2,016 g/mol, NH₃ 17,03 g/mol.",
            "Sechs Rechenschritte. Ein falsches Verhältnis verfälscht alles. Das ist mühsam und soll es sein: Mengenrechnung ist ein großer Teil des ersten Jahres."] },
          { typ: "rechnen", frage: "Stoffmengen: Wie viel mol N₂ und wie viel mol H₂ sind eingesetzt? Wie viel mol H₂ bräuchte man für das ganze N₂ (Verhältnis 3 zu 1)?",
            hinweis: "n = m : M. Für 1 mol N₂ braucht man 3 mol H₂.",
            felder: [
              { label: "n(N₂)", einheit: "mol", loesung: 0.5, tol: 0.01 },
              { label: "n(H₂)", einheit: "mol", loesung: 1.98, tol: 0.02 },
              { label: "H₂-Bedarf für das ganze N₂", einheit: "mol", loesung: 1.5, tol: 0.03 }
            ],
            erklaerung: "14,0 : 28,01 ≈ 0,500 mol; 4,00 : 2,016 ≈ 1,98 mol. Für 0,500 mol N₂ wären 1,50 mol H₂ nötig, es sind 1,98 vorhanden: H₂ ist im Überschuss, N₂ begrenzt die Reaktion." },
          { typ: "rechnen", frage: "Wie viel mol NH₃ und wie viel Gramm sind theoretisch möglich, und wie viel Gramm bleiben bei 70 % Ausbeute?",
            hinweis: "Aus 1 mol N₂ entstehen 2 mol NH₃. Masse = n · 17,03. Ausbeute: mal 0,70.",
            felder: [
              { label: "n(NH₃) theoretisch", einheit: "mol", loesung: 1.0, tol: 0.02 },
              { label: "Masse theoretisch", einheit: "g", loesung: 17.0, tol: 0.2 },
              { label: "Masse bei 70 % Ausbeute", einheit: "g", loesung: 11.9, tol: 0.2 }
            ],
            erklaerung: "n(NH₃) = 2 · 0,500 = 1,00 mol; m = 1,00 · 17,03 ≈ 17,0 g; bei 70 % sind es 0,70 · 17,03 ≈ 11,9 g." },
          { typ: "wahl", frage: "Warum ist die tatsächliche Ausbeute in der Praxis meist kleiner als die theoretische?",
            optionen: [
              { t: "Nicht alles reagiert vollständig, es entstehen Nebenprodukte, und beim Abtrennen geht Stoff verloren.", ok: true },
              { t: "Weil die Rechnung falsch ist.", ok: false, warum: "Die Rechnung gibt den Höchstwert an, den man nur erreichen könnte." },
              { t: "Weil Stoffe beim Reagieren verschwinden.", ok: false, warum: "Masse bleibt erhalten. Sie landet nur teils in anderen Stoffen oder geht beim Abtrennen verloren." }
            ],
            erklaerung: "Die theoretische Ausbeute ist eine Obergrenze. Ausbeute in Prozent sagt, wie gut es gelungen ist." }
        ]
      }
    ],
    bonus: [{ id: "Ch6", titel: "Gefahrenpiktogramme und H-/P-Sätze lesen (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Studienordnung Bachelor Chemie vom 29. März 2022 (Studienablaufplan gelesen, Modulbeschreibungen nicht im Einzelnen).",
      punkte: [
        "Studienbeginn nur zum Wintersemester, sechs Semester, 180 Leistungspunkte; Zugang mit allgemeiner oder fachgebundener Hochschulreife.",
        "Inhalt: Anorganische, Physikalische, Organische und Analytische Chemie, dazu Mathematik, Physik und Englisch. Die Organische Chemie beginnt dem Plan nach erst im 3. Semester.",
        "Im 1. Semester stehen laut Plan fünf Module, darunter Mathematik für Chemie, Physik (Mechanik und Thermodynamik) und ein Modul mit 10 Punkten und 6 Wochenstunden Praktikum. Zusammen sind das 34 Wochenstunden (eigene Summe).",
        "Das Praktikum ist Pflicht und beginnt früh. Vor dem Praktikum in vielen Modulen müssen unbenotete Eingangstests nachweisen, dass man mit den sicherheitstechnischen, apparativen und stoffchemischen Aspekten vertraut ist.",
        "Das Fach hat rund 35.670 Studierende, davon 60 % Frauen und 46 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Rechnung: 30 Leistungspunkte je Semester, ein Punkt steht für etwa 30 Arbeitsstunden. Das sind rund 35 Stunden pro Woche inklusive Selbststudium (Studienordnung Chemie, TU Dresden 2022; eigene Rechnung)."
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Abbruch: etwa 52 % im Uni-Bachelor.", "Von den Studienanfängern 2016/17 im Uni-Bachelor Chemie haben schätzungsweise 52 % ohne Abschluss aufgehört. Zum Vergleich: Biologie 31 %, Mathematik 59 %, Physik und Geowissenschaften 60 %, Geographie 30 %. Schätzung, nur deutsche Studierende. (DZHW Brief 05/2022, Anhang Tabelle A1)"],
        ["Rechnen, runden, Einheiten mitführen.", "Die Aufgaben von „Reaktionsgleichung ausgleichen“ bis „Ausbeute berechnen“ zeigen: Chemie im ersten Jahr besteht stark aus Mengenrechnung. Ein verrutschter Koeffizient oder eine falsche Einheit verfälscht alles."],
        ["Das Praktikum beginnt im 1. Semester und ist umfangreich.", "Beispiel TU Dresden: im 1. Semester 6, im 2. Semester 8 Praktikumsstunden pro Woche; insgesamt 34 Wochenstunden je Semester."],
        ["Mathematik und Physik sind eigene Pflichtmodule.", "Im Beispiel Dresden mit 5 Leistungspunkten für Mathematik und je 5 für zwei Physikmodule im 1. Jahr."],
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Bundesagentur nennt im Berufsfeld Naturwissenschaften als Studienberufe unter anderem Chemiker/in, Biochemiker/in, Ingenieur/in – Chemietechnik, Pharmatechnik, Biotechnologie und Technologie der Kosmetika und Waschmittel.",
        "Beschäftigung gibt es vor allem in technischer, physikalischer und chemischer Untersuchung, an Universitäten und Forschungseinrichtungen, in Chemie, Farben und Lacken, Pharmazie, Gesundheitswesen und Nahrungsmittelherstellung.",
        "Ohne Studium geht es über Ausbildungen wie Chemielaborant/in, Chemikant/in, Lacklaborant/in, Pharmakant/in (dual) oder Chemisch-technische/r Assistent/in (schulisch)."
      ],
      zahlen: [
        ["35.670", "Studierende im Fach Chemie (Wintersemester 2025/26)"],
        ["60 %", "davon Frauen"],
        ["46 %", "davon Ausländerinnen und Ausländer"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Bundesagentur für Arbeit, Berufe im Überblick, Berufsfeld Naturwissenschaften (Ausgabe 2025). Die BA nennt dort Berufe und Branchen, keine Stellenzahlen für Chemie."
    }
  };

  window.FAECHER = window.FAECHER.concat([PHYSIK, CHEMIE]);

  var REIHE = ["bwl", "informatik", "medizin", "psychologie", "jura", "sozialearbeit", "maschinenbau", "philosophie", "wirtschaftsinformatik", "elektrotechnik", "germanistik", "biologie", "erziehung", "mathematik", "physik", "chemie", "geschichte", "sport", "vwl", "geografie"];
  window.FAECHER.sort(function (a, b) { return REIHE.indexOf(a.id) - REIHE.indexOf(b.id); });
})();
