/* Inhalte Schnupperstudium, Teil 2: Medizin, Philosophie, Psychologie. Ersetzt die Platzhalter aus daten.js.
   Quellen: [Q] belegt im Ordner books/, [E] eigene Formulierung (siehe stoff.md). KI-Prüfung 2026-11-09, Fachleute-Check offen (E6). */
(function () {
  "use strict";

  /* ---------- Medizin: Rumpf-Zeichnung (eigene Zeichnung, abbildungen/rumpf_m3.svg) ---------- */
  var RUMPF = {
    viewBox: "0 0 300 420",
    beschreibung: "Schematischer Rumpf in Vorderansicht mit sieben Zielflächen für Herz, Lunge, Leber, Magen und Nieren",
    formen: [
      { tag: "path", a: { d: "M60 30 Q150 8 240 30 L262 70 Q250 130 232 190 Q226 250 240 300 Q232 380 150 408 Q68 380 60 300 Q74 250 68 190 Q50 130 38 70 Z", fill: "#f3e3d3", stroke: "#6b4a2f", "stroke-width": "3" } },
      { tag: "path", a: { d: "M72 190 Q150 160 228 190", fill: "none", stroke: "#6b4a2f", "stroke-width": "2", "stroke-dasharray": "6 4" } },
      { tag: "text", text: "Zwerchfell", a: { x: "150", y: "172", "font-size": "10", "text-anchor": "middle", fill: "#6b4a2f" } },
      { tag: "text", text: "Seite der Person: rechts", a: { x: "70", y: "402", "font-size": "9", "text-anchor": "middle", fill: "#6b4a2f" } },
      { tag: "text", text: "links", a: { x: "250", y: "402", "font-size": "9", "text-anchor": "middle", fill: "#6b4a2f" } }
    ],
    zonen: [
      { id: "z-lunge-r", tag: "ellipse", lx: 106, ly: 108, a: { cx: "108", cy: "108", rx: "38", ry: "58", fill: "#9ec5e8", stroke: "#2c6a9c", "stroke-width": "2" } },
      { id: "z-lunge-l", tag: "ellipse", lx: 208, ly: 108, a: { cx: "196", cy: "108", rx: "34", ry: "58", fill: "#9ec5e8", stroke: "#2c6a9c", "stroke-width": "2" } },
      { id: "z-herz", tag: "path", lx: 160, ly: 112, a: { d: "M152 82 Q172 72 178 96 Q176 128 156 140 Q140 118 142 98 Q144 86 152 82 Z", fill: "#d94f4f", stroke: "#8a1f1f", "stroke-width": "2" } },
      { id: "z-leber", tag: "path", lx: 116, ly: 216, a: { d: "M70 196 Q130 176 170 200 Q160 236 120 240 Q80 238 70 196 Z", fill: "#b5733a", stroke: "#6b3d12", "stroke-width": "2" } },
      { id: "z-magen", tag: "ellipse", lx: 204, ly: 218, a: { cx: "200", cy: "214", rx: "28", ry: "22", fill: "#e8c35b", stroke: "#8a6d12", "stroke-width": "2" } },
      { id: "z-niere-r", tag: "ellipse", lx: 104, ly: 262, a: { cx: "104", cy: "258", rx: "15", ry: "22", fill: "#a56bb5", stroke: "#5e2f6e", "stroke-width": "2" } },
      { id: "z-niere-l", tag: "ellipse", lx: 196, ly: 254, a: { cx: "196", cy: "250", rx: "15", ry: "22", fill: "#a56bb5", stroke: "#5e2f6e", "stroke-width": "2" } }
    ]
  };

  /* ---------- Psychologie: Stroop-Wörter ---------- */
  var FARBEN = { rot: "#c62828", blau: "#1565c0", gruen: "#2e7d32", gelb: "#b8860b" };
  var NAMEN = { rot: "ROT", blau: "BLAU", gruen: "GRÜN", gelb: "GELB" };
  function stroop(paare) { return paare.map(function (p) { return { w: NAMEN[p[0]], f: FARBEN[p[1]] }; }); }
  var RUNDE1 = stroop([["rot","rot"],["blau","blau"],["gruen","gruen"],["gelb","gelb"],["blau","blau"],["rot","rot"],["gelb","gelb"],["gruen","gruen"],["rot","rot"],["gelb","gelb"],["blau","blau"],["gruen","gruen"]]);
  var RUNDE2 = stroop([["rot","blau"],["blau","gelb"],["gruen","rot"],["gelb","gruen"],["blau","rot"],["rot","gruen"],["gelb","blau"],["gruen","gelb"],["rot","gelb"],["gelb","rot"],["blau","gruen"],["gruen","blau"]]);

  var HINWEIS_STANDARD = "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich.";

  var MEDIZIN = {
    id: "medizin", name: "Medizin", farbe: "#a02c3c", symbol: "✚", aktiv: true,
    dozent: "Dr. Brandt",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, noch nicht von Ärztinnen oder Ärzten kontrolliert. Keine Diagnose, keine Gesundheitsberatung.",
    kurz: "Körper verstehen, Menschen befragen.",
    arbeitsweise: {
      titel: "Wie Medizin arbeitet",
      absaetze: [
        "Medizin besteht aus zwei Welten, die sich im Studium verschränken: Wissen über den Körper aufbauen und mit Menschen arbeiten. Dazu kommt die Ethik am Krankenbett.",
        "Die erste echte ärztliche Tätigkeit ist die Anamnese: die Krankengeschichte erfragen. Du übst sie gleich selbst."
      ],
      kopf: ["Welt", "Was man tut", "Beispiel"],
      tabelle: [
        ["Wissen aufbauen", "Aufbau (Anatomie), Funktion (Physiologie) und Stoffwechsel (Biochemie) lernen, viele Begriffe und ihre Zusammenhänge", "Welches Organ liegt wo und was tut es?"],
        ["Mit Menschen arbeiten", "Zuhören, offen fragen, nachfragen, Beschwerden ordnen, Warnzeichen erkennen", "„Seit wann? Wie fühlt sich das an?“"],
        ["Ethik am Krankenbett", "Vier Prinzipien gegeneinander abwägen: Autonomie, Nichtschaden, Fürsorge, Gerechtigkeit", "Eine Patientin lehnt eine Behandlung ab"]
      ],
      fussnote: "Quellen: Duale Reihe Anamnese und Klinische Untersuchung; Beauchamp/Childress, Principles of Biomedical Ethics (vier Prinzipien). Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "M1", titel: "Das Gespräch: Anamnese", dauer: "ca. 10 Min.", quelle: "E, Aufbau nach Duale Reihe Anamnese und Klinische Untersuchung",
        lernziel: "Offen fragen, Begleitsymptome und Medikamente erfragen. Zuhören vor Schlussfolgern.",
        schritte: [
          { typ: "text", titel: "Die Situation", absaetze: [
            "Du bist in der Hausarztpraxis und führst das Aufnahmegespräch. Herr Weber (58) kommt herein und setzt sich.",
            "Wichtig: Du stellst hier keine Diagnose. Du sammelst nur Informationen, so wie es im Medizinstudium im ersten Jahr geübt wird."] },
          { typ: "dialog", titel: "Das Aufnahmegespräch", max: 3,
            einleitung: "Mir ist seit gestern schwindlig.",
            fragen: [
              { t: "Wie fühlt sich das Schwindelgefühl an: Dreht sich alles, oder wird Ihnen eher schwarz vor Augen?", gut: true, antwort: "Eher wie auf einem Karussell, besonders wenn ich den Kopf drehe." },
              { t: "Nehmen Sie regelmäßig Medikamente? Hat sich daran zuletzt etwas geändert?", gut: true, antwort: "Blutdrucktabletten, seit Jahren. Gestern habe ich eine neue Dosis bekommen." },
              { t: "Ist Ihnen noch etwas aufgefallen, zum Beispiel Kopfschmerzen, Sehstörungen, Taubheit oder Sprechprobleme?", gut: true, antwort: "Keine Kopfschmerzen und kein Sprechproblem. Aber beim Aufstehen wird mir kurz schwarz vor Augen." },
              { t: "Das ist bestimmt der Kreislauf, oder?", gut: false, antwort: "Weiß nicht, das sagt mein Nachbar auch." },
              { t: "Sind Sie schon einmal operiert worden?", gut: false, antwort: "Ja, der Blinddarm, vor dreißig Jahren." }
            ],
            erklaerung: "Die drei grünen Fragen sind offen oder gezielt: Sie bringen Beschreibung, Medikamente und Warnzeichen. Die Frage „Das ist bestimmt der Kreislauf, oder?“ legt dem Patienten die Antwort in den Mund und bringt keine neue Information. Wichtig: Das ist ein Übungsgespräch, es folgt hier keine Diagnose." }
        ]
      },
      {
        id: "M2", titel: "Fachsprache aus Bausteinen", dauer: "ca. 10 Min.", quelle: "E, nach Caspar, Medizinische Terminologie",
        lernziel: "Medizinische Wörter bestehen aus Bausteinen. Wer sie kennt, versteht viele Wörter ohne Nachschlagen.",
        schritte: [
          { typ: "text", titel: "Die Bausteine", absaetze: [
            "Medizinische Wörter wirken fremd, bestehen aber meist aus wenigen Bausteinen aus dem Griechischen und Lateinischen.",
            "Organe: gastro- = Magen · hepato- = Leber · kardio- = Herz · nephro- = Niere · dermato- = Haut.",
            "Endungen: -itis = Entzündung · -logie = Lehre von · -pathie = Erkrankung, Leiden.",
            "Beispiel: Gastritis = Magen + Entzündung."] },
          { typ: "zuordnen", frage: "Setze zusammen. Was bedeutet das Wort?",
            paare: [
              { links: "Hepatitis", rechts: "Entzündung der Leber" },
              { links: "Kardiologie", rechts: "Lehre vom Herzen" },
              { links: "Nephropathie", rechts: "Erkrankung der Niere" },
              { links: "Dermatitis", rechts: "Entzündung der Haut" },
              { links: "Gastritis", rechts: "Entzündung des Magens" }
            ],
            erklaerung: "Du kannst jetzt Wörter lesen, die du nie gehört hast. Probiere es an einem neuen: Was könnte „Kardiopathie“ sein? Richtig: eine Erkrankung des Herzens." },
          { typ: "wahl", frage: "Welches Wort passt zu „Entzündung des Herzmuskels“? (Muskel = Myo-)",
            optionen: [
              { t: "Myokarditis", ok: true },
              { t: "Kardiopathie", ok: false, warum: "-pathie heißt Erkrankung allgemein. Hier ist ausdrücklich eine Entzündung gemeint." },
              { t: "Nephromyologie", ok: false, warum: "Nephro- bedeutet Niere, nicht Herz." }
            ],
            erklaerung: "Myo (Muskel) + Kardi (Herz) + itis (Entzündung). Im Studium kommen Hunderte solcher Wörter dazu. Mit Bausteinen lernt man sie schneller." }
        ]
      },
      {
        id: "M3", titel: "Wo liegt was?", dauer: "ca. 10 Min.", quelle: "E, eigene Zeichnung",
        lernziel: "Lage der Organe im Rumpf. Lernen mit Bild und Begriff.",
        schritte: [
          { typ: "text", titel: "Anatomie ist Orientierung", absaetze: [
            "In der Anatomie lernst du, wo jedes Organ liegt. Ein Wichtiges vorweg: Links und rechts meinen immer die Seite der abgebildeten Person, nicht deine. Das ist auf der Skizze beschriftet.",
            "Die Skizze ist eine vereinfachte Vorderansicht, von uns selbst gezeichnet. Echte Atlanten zeigen viel mehr Einzelheiten."] },
          { typ: "ziehen", frage: "Setze die Organe an ihren Platz.",
            svg: RUMPF,
            organe: [
              { id: "herz", name: "Herz", kurz: "Herz", n: 1, ziele: ["z-herz"], hinweis: "Das Herz liegt in der Brusthöhle, ungefähr in der Mitte, mit der Spitze etwas nach links." },
              { id: "lunge", name: "Lunge", kurz: "Lunge", n: 2, ziele: ["z-lunge-r", "z-lunge-l"], hinweis: "Die beiden Lungenflügel füllen den größten Teil des Brustkorbs, links und rechts vom Herzen." },
              { id: "leber", name: "Leber", kurz: "Leber", n: 1, ziele: ["z-leber"], hinweis: "Die Leber liegt im rechten Oberbauch, direkt unter dem Zwerchfell. Rechts heißt: Seite der abgebildeten Person, im Bild also links." },
              { id: "magen", name: "Magen", kurz: "Magen", n: 1, ziele: ["z-magen"], hinweis: "Der Magen liegt im linken Oberbauch, ebenfalls unter dem Zwerchfell." },
              { id: "niere", name: "Niere", kurz: "Niere", n: 2, ziele: ["z-niere-r", "z-niere-l"], hinweis: "Die Nieren liegen links und rechts der Wirbelsäule auf Taillenhöhe." }
            ],
            erklaerung: "Alle Organe sitzen richtig. Die Nieren liegen in Wirklichkeit weiter hinten, nahe der Wirbelsäule; die Skizze zeigt nur ihre Höhe. Im Studium lernst du das mit Atlanten, Modellen und im Präparierkurs. Die Lage von Leber links oder rechts ist ein klassischer Prüfungsstolperstein." }
        ]
      },
      {
        id: "M5", titel: "Eine schwere Entscheidung", dauer: "ca. 15 Min.", quelle: "E, nach den vier Prinzipien von Beauchamp/Childress",
        lernziel: "Ethische Prinzipien erkennen und gegeneinander abwägen. Hier gibt es keine einzige richtige Antwort.",
        schritte: [
          { typ: "text", titel: "Der Fall", absaetze: [
            "Frau Berger (82) hat einen schweren Herzklappenfehler. Die Ärztin empfiehlt eine Operation: Ohne Eingriff wird es schlechter, mit Eingriff gibt es Risiken.",
            "Frau Berger lehnt ab. „Ich habe ein gutes Leben gehabt. Ich will nicht mehr ins Krankenhaus.“ Ihre Tochter drängt: „Mama, tu es für uns!“ Frau Berger ist geistig klar und versteht, was die Ärztin erklärt hat."] },
          { typ: "text", titel: "Die vier Prinzipien", absaetze: [
            "In der Medizinethik gibt es vier Prinzipien, die man gegeneinander abwägt:",
            "Autonomie: Der Patient bestimmt über sich selbst. · Nichtschaden: Man schadet nicht. · Fürsorge: Man tut Gutes für den Patienten. · Gerechtigkeit: Alle werden fair behandelt."] },
          { typ: "einteilen", frage: "Welches Prinzip steckt in jeder Aussage?",
            kategorien: ["Autonomie", "Nichtschaden", "Fürsorge", "Gerechtigkeit"],
            items: [
              { t: "Frau Berger entscheidet selbst, ob sie operiert wird.", k: 0 },
              { t: "Die Operation hat Risiken und könnte sie zusätzlich schwächen.", k: 1 },
              { t: "Die Ärztin möchte, dass Frau Berger wieder mehr Luft bekommt.", k: 2 },
              { t: "Alle Patientinnen und Patienten sollen gleich gute Behandlung bekommen, egal wie alt sie sind.", k: 3 }
            ],
            hinweis: "Ein Prinzip passt zu „ich bestimme über mich“, eines zu „kein Schaden“, eines zu „Gutes tun“, eines zu „gleiche Regeln für alle“.",
            erklaerung: "Genau so lernt man es im Fach „Ethik, Recht und Geschichte der Medizin“: Prinzipien erkennen, benennen, dann abwägen." },
          { typ: "abwaegen", frage: "Wie siehst du das? Wähle eine Seite oder bleib unentschieden.",
            seiten: [
              { id: "a", titel: "Ihr Wille entscheidet", text: "Frau Berger ist einwilligungsfähig. Wer versteht, was er ablehnt, darf Nein sagen, auch wenn andere es für unvernünftig halten. Die Tochter hat keine Entscheidungsgewalt. Das ist die vorherrschende Auffassung in der Medizinethik." },
              { id: "b", titel: "Noch einmal überzeugen", text: "Fürsorge heißt, nicht gleich aufzugeben. Die Ärztin kann das Gespräch noch einmal führen, die Angst vor dem Krankenhaus ansprechen, vielleicht Alternativen (weniger belastend) anbieten. Aber ohne Druck." }
            ],
            rueckmeldung: "Hier gewichten Fachleute unterschiedlich. Übereinstimmung gibt es meist darin: Bei einer einwilligungsfähigen Patientin zählt ihr informierter Wille, Überzeugungsarbeit ist erlaubt, Druck nicht. Dies ist eine Übung, keine Handlungsempfehlung für reale Fälle." }
        ]
      },
      {
        id: "M6", titel: "Ein Stück Vorklinik: Lernprobe", dauer: "ca. 10 Min.", quelle: "E, nach Brown/Roediger/McDaniel, Make It Stick",
        lernziel: "Das Lernpensum im Medizinstudium spüren. Zäh ist hier Absicht.",
        schritte: [
          { typ: "text", titel: "Warum diese Station?", absaetze: [
            "In der Vorklinik lernt man Anatomie, Physiologie und Biochemie. Das heißt vor allem: viele Begriffe, über Jahre, mit Prüfungen.",
            "Du bekommst jetzt zehn Knochen mit ihrem deutschen Namen. Du hast 60 Sekunden zum Lernen, dann wird abgefragt. Im echten Studium wären es Hunderte pro Woche."] },
          { typ: "lernprobe", frage: "Zehn Knochen in 60 Sekunden", sekunden: 60,
            einleitung: "Lies die Liste und präge dir die Zuordnung ein. Du kannst früher abbrechen.",
            pause: "In echt würdest du jetzt fünf Minuten pausieren. Hier geht es gleich los.",
            paare: [
              { links: "Femur", rechts: "Oberschenkelknochen" },
              { links: "Humerus", rechts: "Oberarmknochen" },
              { links: "Tibia", rechts: "Schienbein" },
              { links: "Clavicula", rechts: "Schlüsselbein" },
              { links: "Scapula", rechts: "Schulterblatt" },
              { links: "Patella", rechts: "Kniescheibe" },
              { links: "Sternum", rechts: "Brustbein" },
              { links: "Costa", rechts: "Rippe" },
              { links: "Mandibula", rechts: "Unterkiefer" },
              { links: "Radius", rechts: "Speiche" }
            ],
            erklaerung: "Ohne Wiederholen ist nach einem Tag meist ein großer Teil wieder weg (Vergessenskurve). Wer abfragt, statt nur zu lesen, und über Tage verteilt wiederholt, behält mehr (Brown/Roediger/McDaniel, Make It Stick). Probiere es morgen noch einmal: Wie viele weißt du dann noch?" }
        ]
      }
    ],
    bonus: [{ id: "M4", titel: "Kreislauf verstehen (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: Modellstudiengang TU Dresden (Studienordnung 2020) und Regelstudiengang Uni Leipzig (FAQ Januar 2026). Andere Hochschulen weichen ab.",
      punkte: [
        "Beginn nur zum Wintersemester. Regelstudienzeit 6 Jahre und 3 Monate, zwölf Semester, davon zwei Semester Praktisches Jahr.",
        "Leipzig: Vorklinik Semester 1 bis 4 mit dem Ersten Abschnitt der Ärztlichen Prüfung (schriftlich), Klinik Semester 5 bis 10, Praktisches Jahr Semester 11 und 12 (48 Wochen) mit dem dritten Abschnitt (mündlich).",
        "Dresden: Modellstudiengang mit 32 Kompetenzfeldern, nach Organen geordnet und von Anfang an mit klinischen Bezügen.",
        "Das erste Jahr beginnt mit Biologie, Chemie und Physik als Grundlage. Darauf bauen Anatomie, Biochemie und Physiologie auf.",
        "Dazu kommen Bausteine wie ärztliches Berufsumfeld, Kommunikation, Ethik und Recht, wissenschaftliches Arbeiten.",
        "Zulassung (Beispiel Leipzig, WS 2025/26): 30 % Abiturbestenquote, 10 % Zusätzliche Eignungsquote, 60 % Auswahlverfahren der Hochschule. Der Test für medizinische Studiengänge (TMS) ist freiwillig und kostet 100 €."
      ]
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Die Stoffmenge ist riesig.", "Allein die Lehrbücher zeigen die Größenordnung: Physiologie über 1000 Seiten, ein Anatomie-Atlas über 600. Lernen heißt hier: viel merken, über Jahre."],
        ["Sechs Jahre, ohne Studienpause.", "Das Praktische Jahr ist Vollzeit."],
        ["Die Zulassung ist die erste Hürde.", "Beispiel Leipzig WS 2025/26: mindestens 827 Abiturpunkte in der Abiturbestenquote oder 55,5 von 100 Punkten im Hochschulverfahren."],
        ["Leid und Tod gehören zum Beruf.", "Der Arzt Paul Kalanithi beschreibt das in „Bevor ich jetzt gehe“ aus eigener Erfahrung."],
        ["Nicht jede Absolventin wird Klinikärztin.", "Es gibt auch Forschung, Gesundheitsamt, Medizintechnik, Pharmaindustrie und Verwaltung. Auch Fächer wie Pathologie oder Labormedizin arbeiten für Patienten, aber kaum am Krankenbett."],
        ["Nach dem Studium geht es weiter.", "Die Weiterbildung zur Fachärztin oder zum Facharzt dauert mehrere Jahre."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Studium, dann Approbation, dann Weiterbildung zur Fachärztin oder zum Facharzt (mehrjährig).",
        "Felder: Klinik (Krankenhaus, Hochschulklinik), Niederlassung in der Praxis, Forschung, Medizintechnik, Reha, Psychiatrie.",
        "Ärztliche Psychotherapeutinnen und -therapeuten haben ein Medizinstudium und den Facharztweg hinter sich. Nur sie dürfen dabei Medikamente verschreiben."
      ],
      zahlen: [
        ["≈ 5.700 €", "brutto im Monat: Assistenzarzt, 1. Jahr, kommunale Klinik (Tarifbeispiel, Stand Juni 2026)"],
        ["40 Std.", "Tarifarbeitszeit pro Woche, dazu Bereitschaftsdienste"],
        ["6 J. 3 Mon.", "Regelstudienzeit bis zur Approbation"]
      ],
      zahlenQuelle: "Quelle: Tarifvertrag TV-Ärzte/VKA (§ 7 Arbeitszeit) und Entgelttabelle des Marburger Bundes, gültig ab 1. Juni 2026: 5.722,05 € im 1. Jahr. Ändert sich mit jedem Tarifabschluss."
    }
  };

  var PHILOSOPHIE = {
    id: "philosophie", name: "Philosophie", farbe: "#2f5d8a", symbol: "Φ", aktiv: true,
    dozent: "Herr Okafor",
    hinweis: HINWEIS_STANDARD,
    kurz: "Argumente prüfen, Texte lesen.",
    arbeitsweise: {
      titel: "Wie Philosophie arbeitet",
      absaetze: [
        "Philosophie ist Denkarbeit mit Regeln, kein bloßer Meinungsaustausch. Im ersten Jahr übst du vor allem vier Dinge:"
      ],
      punkte: [
        "Ein Argument zerlegen: Prämissen (Annahmen) und Schlussfolgerung benennen. Ist der Schluss gültig? Sind die Prämissen wahr? Gibt es ein Gegenbeispiel?",
        "Primärtexte langsam lesen, mit Fragen an den Text (Platon, Kant, Mill).",
        "Gedankenexperimente durchspielen, zum Beispiel das Trolley-Problem.",
        "Klar formulieren: Denken wird erst in Sprache sichtbar und prüfbar."
      ],
      fussnote: "Die Studienordnung der TU Dresden nennt als Ziele Verstehen, Kritisieren, Argumentieren und Lösungsansätze entwickeln. Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "P1", titel: "Ein Argument zerlegen", dauer: "ca. 10 Min.", quelle: "E",
        lernziel: "Prämissen und Schluss unterscheiden. Ein Argument kann gültig und trotzdem nicht überzeugend sein.",
        schritte: [
          { typ: "text", titel: "Ein Satz aus dem Alltag", absaetze: [
            "„Wer nichts zu verbergen hat, braucht keine Privatsphäre.“ Diesen Satz hört man oft, wenn es um Überwachung geht.",
            "Philosophie fragt nicht zuerst „Stimmt das?“, sondern „Wie ist dieses Argument gebaut?“ Eine Prämisse ist eine Annahme, von der man ausgeht. Der Schluss ist das, was daraus folgen soll."] },
          { typ: "vermutung", frage: "Was glaubst du: Überzeugt dich dieser Satz?",
            optionen: ["Ja, ziemlich", "Nein, da stimmt etwas nicht", "Kommt darauf an"],
            aufloesung: "Jeder Tipp ist ein guter Anfang. Gleich schaust du hinein." },
          { typ: "einteilen", frage: "Das Argument ausgeschrieben. Was ist Prämisse, was Schluss?",
            kategorien: ["Prämisse", "Schluss"],
            items: [
              { t: "Privatsphäre braucht nur, wer etwas Unrechtes verbergen will.", k: 0 },
              { t: "Anständige Menschen haben nichts Unrechtes zu verbergen.", k: 0 },
              { t: "Also brauchen anständige Menschen keine Privatsphäre.", k: 1 }
            ],
            hinweis: "Der Schluss beginnt oft mit „also“, „daher“ oder „folglich“.",
            erklaerung: "Zwei Annahmen, ein Schluss. Jetzt kannst du prüfen, ob der Schluss aus den Annahmen folgt und ob die Annahmen stimmen." },
          { typ: "wahl", frage: "Welche Prämisse lässt sich am leichtesten angreifen?",
            optionen: [
              { t: "Anständige Menschen haben nichts Unrechtes zu verbergen.", ok: false, warum: "Darüber kann man streiten, aber der größere Fehler liegt woanders." },
              { t: "Privatsphäre braucht nur, wer etwas Unrechtes verbergen will.", ok: true },
              { t: "Beide Prämissen sind gleich gut.", ok: false, warum: "Sie unterscheiden sich: Für eine der beiden findest du sofort Gegenbeispiele." }
            ],
            erklaerung: "Gegenbeispiele: dein Tagebuch, dein Passwort, ein Gespräch mit deiner Ärztin. Du verbirgst das nicht, weil es Unrecht wäre, sondern weil es dich etwas angeht. Der Schluss folgt zwar aus den Prämissen, aber eine Prämisse ist falsch: ein gültiges, aber nicht überzeugendes Argument. Genau diese Unterscheidung ist eine Kernübung im ersten Semester." }
        ]
      },
      {
        id: "P3", titel: "Das Trolley-Problem", dauer: "ca. 15 Min.", quelle: "E, nach Edmonds, Would You Kill the Fat Man?",
        lernziel: "Intuition und Prinzip unterscheiden. Ein Gedankenexperiment testet ein Prinzip.",
        schritte: [
          { typ: "text", titel: "Variante 1: die Weiche", absaetze: [
            "Eine Straßenbahn rast auf fünf Menschen zu, die auf dem Gleis stehen und nicht wegkommen. Du stehst an einer Weiche. Stellst du sie um, fährt die Bahn auf ein anderes Gleis, auf dem ein Mensch steht.",
            "Dieser eine Mensch stirbt, die fünf überleben. Stellst du die Weiche um?"] },
          { typ: "vermutung", frage: "Was würdest du tun?",
            optionen: ["Weiche umstellen", "Nichts tun", "Ich weiß es nicht"],
            aufloesung: "Viele Menschen, die man danach fragt, stellen die Weiche um. Gleich kommt eine zweite Variante." },
          { typ: "text", titel: "Variante 2: die Brücke", absaetze: [
            "Wieder rast die Bahn auf fünf Menschen zu. Diesmal gibt es keine Weiche. Du stehst auf einer Brücke neben einem kräftigen Fremden.",
            "Stößt du ihn hinunter, bremst sein Körper die Bahn. Er stirbt, die fünf überleben."] },
          { typ: "vermutung", frage: "Und hier?",
            optionen: ["Ich würde ihn hinunterstoßen", "Ich würde es nicht tun", "Ich weiß es nicht"],
            aufloesung: "Hier sagen deutlich weniger Menschen Ja, obwohl die Rechnung gleich bleibt: einer stirbt, fünf leben." },
          { typ: "abwaegen", frage: "Warum fühlen sich die beiden Fälle unterschiedlich an? Welche Antwort überzeugt dich mehr?",
            seiten: [
              { id: "a", titel: "Der Unterschied zählt", text: "In Fall 1 ist der Tod des Einen eine Nebenfolge, die du in Kauf nimmst. In Fall 2 benutzt du einen Menschen als Mittel. Ein Mensch darf nicht bloß als Mittel zum Zweck benutzt werden (Gedanke von Kant: Menschen haben Würde)." },
              { id: "b", titel: "Es gibt keinen Unterschied", text: "Am Ende stirbt einer statt fünf. Wer nur auf das Ergebnis schaut (Utilitarismus, Mill), müsste beide Male handeln. Dass es sich anders anfühlt, ist nur ein Gefühl und taugt nicht als Gegenargument." }
            ],
            rueckmeldung: "Hier streiten Fachleute seit über fünfzig Jahren. Das Problem hat Philippa Foot 1967 aufgestellt. Es gibt keine Musterlösung. Philosophie arbeitet so: eine Intuition ernst nehmen, ein Prinzip dahinter suchen und das Prinzip an anderen Fällen testen." }
        ]
      },
      {
        id: "P4", titel: "Logik als Rätsel: die Wahrheitstafel", dauer: "ca. 10 Min.", quelle: "E, nach Oberschelp, Logik für Philosophen",
        lernziel: "Wann ist „Wenn A, dann B“ falsch? Formale Logik ist im Studium Pflicht.",
        schritte: [
          { typ: "text", titel: "Der Satz", absaetze: [
            "Logik prüft, wann ein Satz wahr oder falsch ist. Der Satz lautet: „Wenn es regnet, ist die Straße nass.“",
            "Er hat zwei Teile: A = „Es regnet“, B = „Die Straße ist nass“. Mit einer Wahrheitstafel prüfst du alle vier Möglichkeiten."] },
          { typ: "abhaken", frage: "In welchen Fällen ist der Satz „Wenn es regnet, ist die Straße nass“ wahr?",
            plus: "wahr", minus: "falsch",
            zeilen: [
              { merkmal: "Es regnet, die Straße ist nass", hinweis: "Genau wie vom Satz erwartet.", loesung: "+" },
              { merkmal: "Es regnet, die Straße ist trocken", hinweis: "Es regnet, aber nichts wird nass. Verträgt sich das mit dem Satz?", loesung: "-" },
              { merkmal: "Es regnet nicht, die Straße ist nass", hinweis: "Vielleicht hat jemand gegossen. Hat der Satz das ausgeschlossen?", loesung: "+" },
              { merkmal: "Es regnet nicht, die Straße ist trocken", hinweis: "Der Satz sagt nichts über trockenes Wetter.", loesung: "+" }
            ],
            erklaerung: "„Wenn A, dann B“ ist nur dann falsch, wenn A eintritt und B nicht. In allen anderen Fällen ist der Satz nicht widerlegt, gilt also als wahr. Das fühlt sich anfangs komisch an und ist die erste Hürde in der Logik-Vorlesung." },
          { typ: "wahl", frage: "Die Straße ist nass. Folgt daraus, dass es geregnet hat?",
            optionen: [
              { t: "Ja, sonst wäre sie ja trocken.", ok: false, warum: "Der Satz sagt nur: Regen führt zu nass. Nicht: nass führt zu Regen." },
              { t: "Nein, die Straße kann auch aus anderem Grund nass sein.", ok: true },
              { t: "Ja, aber nur im Sommer.", ok: false, warum: "Die Jahreszeit spielt hier keine Rolle." }
            ],
            erklaerung: "Das ist ein klassischer Fehlschluss: Aus „Wenn A, dann B“ und „B“ folgt nicht „A“. Vergleich: „Wenn jemand ein Pferd ist, hat er vier Beine. Mein Hund hat vier Beine, also ist er ein Pferd.“ In Dresden ist „Grundlagen der Logik“ ein Pflichtmodul (5 Leistungspunkte, Klausur über 90 Minuten): Wer Mathe als Schreckgespenst empfindet, merkt es hier." }
        ]
      },
      {
        id: "P5", titel: "Sokrates fragt nach", dauer: "ca. 15 Min.", quelle: "Platon, Menon, übersetzt von Friedrich Schleiermacher (gemeinfrei)",
        lernziel: "Eine Definition fordern. Beispiele reichen nicht.",
        schritte: [
          { typ: "text", titel: "Menon antwortet", absaetze: [
            "Platon schrieb um 380 v. Chr. den Dialog „Menon“. Menon fragt, ob man Tugend (gutes, tüchtiges Handeln) lehren kann. Sokrates fragt zurück: Was ist Tugend überhaupt? Menon meint, das sei leicht zu sagen:"],
            zitat: "Zuerst, wenn du willst die Tugend des Mannes, so ist es leicht, daß dieses des Mannes Tugend ist, daß er vermöge die Angelegenheiten des Staates zu verwalten, und in seiner Verwaltung seinen Freunden wohlzutun und seinen Feinden weh … Eine andere wiederum ist die Tugend eines Kindes … Und so gibt es noch gar viele andere Tugenden, so daß man nicht in Verlegenheit sein kann, von der Tugend zu sagen was sie ist.",
            zitatQuelle: "Platon, Menon, übersetzt von Friedrich Schleiermacher (gekürzt)",
            absaetze2: ["Beachte: Menon beschreibt das Bild seiner Zeit, vieles darin würde heute niemand mehr so sagen. Sokrates geht darauf auch nicht ein, ihn interessiert etwas anderes."] },
          { typ: "wahl", frage: "Warum reicht Sokrates diese Antwort nicht?",
            optionen: [
              { t: "Er hält jedes Beispiel für falsch.", ok: false, warum: "Sokrates widerspricht den Beispielen gar nicht. Sein Einwand ist ein anderer." },
              { t: "Er will wissen, was allen Tugenden gemeinsam ist, nicht eine Liste von Beispielen.", ok: true },
              { t: "Er möchte, dass Menon schweigt.", ok: false, warum: "Sokrates will das Gespräch gerade in Gang halten." }
            ],
            erklaerung: "Sokrates sagt es mit einem Bild: „… da ich nur eine Tugend suche und einen ganzen Schwarm von Tugenden finde.“ Er verlangt eine Definition." },
          { typ: "text", titel: "Das Bienenbild", absaetze: [
            "Sokrates erklärt es mit Bienen: Es gibt viele verschiedene Bienen, große und kleine, schöne und weniger schöne. Als Bienen sind sie aber nicht verschieden. Wer fragt „Was ist eine Biene?“, sucht das, worin alle Bienen gleich sind.",
            "Genauso will Sokrates wissen, was alle Tugenden gemeinsam haben."] },
          { typ: "wahl", frage: "Welche Antwort auf „Was ist ein Stuhl?“ würde Sokrates eher zufriedenstellen?",
            optionen: [
              { t: "Ein Küchenstuhl, ein Sessel und ein Hocker.", ok: false, warum: "Das ist wieder eine Aufzählung wie bei Menon." },
              { t: "Ein Stuhl ist ein Stuhl.", ok: false, warum: "Das dreht sich im Kreis: Das Wort wird mit sich selbst erklärt." },
              { t: "Ein Möbelstück, auf dem eine Person sitzen kann.", ok: true }
            ],
            erklaerung: "Eine gute Definition nennt, was alle Einzelnen gemeinsam haben. Auch diese Definition lässt sich angreifen („Und ein Sofa? Ein Baumstumpf?“). Genau das tut Sokrates im Dialog weiter: Definition vorschlagen, Gegenbeispiel suchen, nachbessern. So läuft ein Philosophie-Seminar." }
        ]
      },
      {
        id: "P6", titel: "Kant lesen", dauer: "ca. 15 Min.", quelle: "Immanuel Kant, Beantwortung der Frage: Was ist Aufklärung? (1784), gemeinfrei",
        lernziel: "Einen Primärtext Satz für Satz lesen und in eigenen Worten wiedergeben.",
        schritte: [
          { typ: "text", titel: "Der Anfang des Textes", absaetze: [
            "1784 fragte Immanuel Kant: Was ist Aufklärung? So beginnt sein Text:"],
            zitat: "Aufklärung ist der Ausgang des Menschen aus seiner selbst verschuldeten Unmündigkeit. Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen. Selbstverschuldet ist diese Unmündigkeit, wenn die Ursache derselben nicht am Mangel des Verstandes, sondern der Entschließung und des Mutes liegt, sich seiner ohne Leitung eines anderen zu bedienen. Sapere aude! Habe Mut dich deines eigenen Verstandes zu bedienen! ist also der Wahlspruch der Aufklärung.",
            zitatQuelle: "Immanuel Kant, Beantwortung der Frage: Was ist Aufklärung? (1784)",
            absaetze2: ["Das sind vier Sätze in einem Atemzug. In einem Philosophie-Seminar liest man so etwas langsam und fragt bei jedem Wort: Was meint Kant genau?"] },
          { typ: "wahl", frage: "Was ist mit „selbstverschuldeter Unmündigkeit“ gemeint?",
            optionen: [
              { t: "Man ist zu dumm, um selbst zu denken.", ok: false, warum: "Kant sagt das Gegenteil: Die Ursache liegt nicht am Mangel des Verstandes." },
              { t: "Der Staat verbietet einem das Denken.", ok: false, warum: "Das wäre fremdverschuldet. Kant meint, dass man sich selbst im Weg steht." },
              { t: "Man denkt nicht selbst, obwohl man es könnte, weil man zu bequem oder zu ängstlich ist.", ok: true }
            ],
            erklaerung: "Kant schreibt weiter unten: „Faulheit und Feigheit sind die Ursachen“ und „Es ist so bequem, unmündig zu sein.“" },
          { typ: "wahl", frage: "Was bedeutet „Sapere aude!“ in eigenen Worten?",
            optionen: [
              { t: "Wisse alles!", ok: false, warum: "Es geht um Mut, nicht um Wissen." },
              { t: "Wage es, selbst zu denken!", ok: true },
              { t: "Gehorche den Klügeren!", ok: false, warum: "Das ist das Gegenteil von dem, was Kant fordert." }
            ],
            erklaerung: "Der lateinische Spruch stammt von dem römischen Dichter Horaz. Kant macht ihn zum Wahlspruch der Aufklärung." },
          { typ: "text", titel: "Und jetzt das Unbequeme", absaetze: [
            "Du hast gerade vier Sätze gelesen und verstanden. Ein Seminar liest oft einen Text dieser Länge in einer Woche, dazu Sekundärliteratur, und am Ende steht meistens keine Lösung, sondern eine bessere Frage.",
            "Wenn du das spannend findest, ist Philosophie vielleicht etwas für dich. Wenn du dabei ungeduldig wurdest, ist das ein ehrlicher Hinweis."] }
        ]
      }
    ],
    bonus: [
      { id: "P2", titel: "Gegenbeispiel finden (Bonus, später)" },
      { id: "P7", titel: "Eigenes Argument bauen (Bonus, später)" }
    ],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: Studienordnung Philosophie, TU Dresden 2023 (1. Hauptfach im Bachelor). Andere Hochschulen weichen ab.",
      punkte: [
        "Regelstudienzeit sechs Semester, 180 Leistungspunkte, meist mit einem zweiten Hauptfach.",
        "Pflichtmodule im Grundstudium: Grundlagen der Praktischen Philosophie, Grundlagen der Theoretischen Philosophie, Grundlagen der Logik, Geschichte der Philosophie und Grundlagen des wissenschaftlichen Arbeitens. Jedes Modul hat 5 Leistungspunkte, die Prüfung ist meist eine Klausur über 90 Minuten.",
        "Lehrformen: Vorlesung mit Tutorium (Übung zu den Texten) und Seminare.",
        "Die Logik ist formal: Aussagenlogik, Prädikatenlogik, Argumentationstheorie.",
        "Später folgen ein Praktikum („Berufliche Praxis in der Philosophie“), Allgemeine Qualifikationen und die Abschlussarbeit."
      ]
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Viel Lesen, viel Schreiben, wenig Antworten.", "Am Ende steht oft keine Lösung, sondern eine bessere Frage."],
        ["Logik ist Pflicht und rechnerisch.", "Wer Mathe als Schreckgespenst empfindet, merkt es hier (Modul Grundlagen der Logik)."],
        ["Das Berufsbild ist unscharf.", "Es gibt keinen Beruf „Philosoph“. Laut Bundesagentur für Arbeit ist der Berufseinstieg bei Geisteswissenschaften oft schwierig."],
        ["Der Abschluss allein reicht nicht.", "Ein zweites Hauptfach oder Nebenfach, Praktika und Zusatzqualifikationen entscheiden mit."],
        ["Den Weg baust du selbst.", "Eigeninitiative wird in den Berufsinformationen ausdrücklich betont."],
        ["Das Fach lebt von Text und Gespräch.", "Wer lieber misst, baut oder pflegt, ist anderswo besser aufgehoben."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Uni: Lehre und Forschung. Die Promotion dauert meist drei bis fünf Jahre, Professuren sind selten.",
        "Lehramt (Ethik oder Philosophie, mit gutem Zweitfach).",
        "Verlage, Medien, Bibliotheken, Erwachsenenbildung, Verwaltung, Verbände, Stiftungen, Kulturbetriebe, Personal, Beratung. Software-Entwicklung geht mit Zusatzqualifikation."
      ],
      zahlen: [
        ["4,7 %", "Arbeitslosenquote Geisteswissenschaften (2025)"],
        ["≈ 1⁄2", "arbeitet 1,5 Jahre nach dem Examen studienadäquat"],
        ["452.000", "Erwerbstätige mit geisteswissenschaftlichem Abschluss, 83.000 davon im Bildungswesen"]
      ],
      zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Akademikerinnen und Akademiker in den Geisteswissenschaften (Juli 2026). Die Quelle betont: Der Berufseinstieg ist oft schwierig, frühe Orientierung und Flexibilität zählen."
    }
  };

  var PSYCHOLOGIE = {
    id: "psychologie", name: "Psychologie", farbe: "#3d7a5a", symbol: "Ψ", aktiv: true,
    dozent: "Frau Dr. Köhler",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Keine psychologische Beratung, keine Diagnose.",
    kurz: "Daten über Menschen sauber auswerten.",
    arbeitsweise: {
      titel: "Wie Psychologie arbeitet",
      absaetze: [
        "Psychologie ist eine empirische Wissenschaft. Der Weg heißt: Hypothese, Untersuchungsdesign, Daten, Statistik, Aussage mit Unsicherheit."
      ],
      punkte: [
        "Alltagsvermutungen prüfen: Manches klingt plausibel und hält der Prüfung nicht stand, zum Beispiel „Mozart macht Babys schlauer“.",
        "Experimente planen: Was ist die Bedingung, was wird gemessen, was bleibt gleich?",
        "Statistik anwenden: Mittelwert, Streuung, Zusammenhang, Signifikanz.",
        "Forschungsethik beachten: Was darf man Versuchspersonen zumuten?"
      ],
      fussnote: "Quellen: Lilienfeld u. a., 50 große Mythen der Psychologie; Bortz/Döring, Forschungsmethoden und Evaluation; Rasch u. a., Quantitative Methoden. Zusammenstellung eigene Formulierung."
    },
    stationen: [
      {
        id: "Ps1", titel: "Mythos-Check", dauer: "ca. 10 Min.", quelle: "E, nach Lilienfeld u. a., 50 große Mythen der Psychologie",
        lernziel: "Eine Behauptung mit Belegen prüfen, nicht mit Bauchgefühl.",
        schritte: [
          { typ: "text", titel: "Die Behauptung", absaetze: [
            "„Wir nutzen nur zehn Prozent unseres Gehirns.“ Diesen Satz hast du sicher schon gehört, vielleicht sogar in einem Film.",
            "Psychologie prüft solche Behauptungen mit Belegen. Dabei zählt nicht, wer etwas sagt, sondern was sich zeigen lässt."] },
          { typ: "vermutung", frage: "Was glaubst du: Stimmt der Satz?",
            optionen: ["Ja, das ist bekannt", "Nein, das ist ein Mythos", "Ich bin mir nicht sicher"],
            aufloesung: "Jeder Tipp ist erlaubt. Jetzt sammelst du Argumente." },
          { typ: "einteilen", frage: "Welche Aussagen sind starke Argumente gegen den Mythos, welche sind schwach?",
            kategorien: ["Starkes Argument", "Schwach, kein Beleg"],
            items: [
              { t: "Bildgebende Verfahren zeigen: Im Lauf eines Tages sind praktisch alle Hirnbereiche aktiv.", k: 0 },
              { t: "Schäden in fast jedem Hirnbereich führen zu Ausfällen.", k: 0 },
              { t: "Das Gehirn braucht rund 20 % der Körperenergie. Ein ungenutzter Rest wäre eine teure Verschwendung.", k: 0 },
              { t: "Mein Lehrer hat gesagt, das stimmt nicht.", k: 1 },
              { t: "Ich kenne niemanden, der sein ganzes Gehirn nutzt.", k: 1 }
            ],
            hinweis: "Ein starkes Argument verweist auf etwas, das man messen oder beobachten kann. Eine Meinung oder ein „ich kenne niemanden“ ist es nicht.",
            erklaerung: "Starke Argumente stützen sich auf Messungen. „Mein Lehrer sagt es“ ist ein Autoritätsargument, „ich kenne niemanden“ ist Anekdote. Beides ist kein Beleg." },
          { typ: "wahl", frage: "Was sagt die Forschung zum Zehn-Prozent-Mythos?",
            optionen: [
              { t: "Der Mythos ist bewiesen.", ok: false, warum: "Dafür gibt es keinen Beleg, im Gegenteil." },
              { t: "Man weiß es nicht.", ok: false, warum: "Es gibt viele Untersuchungen. Dass der Satz nicht stimmt, ist gut belegt." },
              { t: "Er ist falsch: Wir nutzen im Lauf des Tages praktisch alle Hirnbereiche.", ok: true }
            ],
            erklaerung: "Der Zehn-Prozent-Satz gehört zu den bekanntesten Mythen der Psychologie. Solche Mythen zu erkennen ist eine Fähigkeit, die du im ersten Studienjahr lernst." }
        ]
      },
      {
        id: "Ps2", titel: "Dein eigenes Mini-Experiment: Stroop", dauer: "ca. 15 Min.", quelle: "E, nach dem Stroop-Versuch (1935) und Zimbardo/Gerrig",
        lernziel: "Hypothese, Bedingung, Messung. Ein einzelner Messwert beweist nichts.",
        schritte: [
          { typ: "text", titel: "Ein berühmter Versuch", absaetze: [
            "1935 beschrieb der Psychologe John Ridley Stroop einen Effekt, der heute in jedem Einführungskurs gezeigt wird.",
            "Du liest Farbwörter. Mal stimmt die Farbe der Schrift mit dem Wort überein, mal nicht. Du sagst laut die Farbe der Schrift, nicht das Wort."] },
          { typ: "vermutung", frage: "Was glaubst du: Welche Runde dauert länger?",
            optionen: ["Runde 1, in der Wort und Farbe zusammenpassen", "Runde 2, in der Wort und Farbe nicht zusammenpassen", "Beide gleich lang"],
            aufloesung: "Das ist deine Hypothese. Jetzt misst du." },
          { typ: "mitmachen", frage: "Dein Versuch",
            einleitung: "Tippe auf Start, sage laut die Farben von links nach rechts und tippe dann auf Fertig. Die App misst die Zeit.",
            runden: [
              { titel: "Runde 1: Wort und Farbe passen zusammen", anweisung: "Sage die Farbe der Schrift. Hier ist sie auch das Wort.", items: RUNDE1 },
              { titel: "Runde 2: Wort und Farbe passen nicht zusammen", anweisung: "Sage die Farbe der Schrift, nicht das Wort. Steht BLAU in roter Schrift, sagst du „rot“.", items: RUNDE2 }
            ],
            erklaerung: "Meist dauert Runde 2 länger. Wörter zu lesen läuft automatisch ab und stört, wenn du die Farbe nennen sollst: der Stroop-Effekt. Wichtig: Dein einzelner Wert beweist nichts, er schwankt zufällig." },
          { typ: "wahl", frage: "Du hast erst Runde 1 gemacht, dann Runde 2. Was könnte dein Ergebnis verfälschen?",
            optionen: [
              { t: "Die Farbe meines Telefons.", ok: false, warum: "Das spielt für den Versuch keine Rolle." },
              { t: "Die Reihenfolge: Übung oder Ermüdung können mit dem eigentlichen Effekt verwechselt werden.", ok: true },
              { t: "Nichts, eine Messung genügt.", ok: false, warum: "Eine einzelne Messung schwankt zufällig." }
            ],
            erklaerung: "Deshalb lassen Forschende viele Personen in zufällig gemischter Reihenfolge teilnehmen und vergleichen Mittelwerte. Genau das lernst du in „Methoden der Psychologie“ und „Versuchsplanung“." }
        ]
      },
      {
        id: "Ps3", titel: "Mittelwert und Streuung", dauer: "ca. 10 Min.", quelle: "E, nach Rasch u. a., Quantitative Methoden",
        lernziel: "Zahlen lesen und beschreiben. Diese Station ist absichtlich trocken.",
        schritte: [
          { typ: "text", titel: "Warum so trocken?", absaetze: [
            "Ein großer Teil des Psychologiestudiums besteht aus Methoden und Statistik. Allein „Versuchsplanung und Grundlagen der Statistik“ hat in Dresden 9 Leistungspunkte, dazu kommt Statistiksoftware wie R.",
            "Diese Station fühlt sich deshalb bewusst nach Rechnen an. Wenn sie dir nichts gibt, ist das ein ehrlicher Hinweis für deine Studienwahl."] },
          { typ: "rechnen", frage: "Sieben Personen haben auf einen Ton so schnell wie möglich getippt. Rechne.",
            vorgabe: "Reaktionszeiten in Millisekunden: 410, 380, 520, 390, 405, 395, 400",
            hinweis: "Mittelwert = Summe geteilt durch Anzahl. Median = mittlerer Wert, wenn du die Werte sortierst. Spannweite = größter minus kleinster Wert.",
            felder: [
              { label: "Mittelwert (auf ganze Zahl gerundet)", einheit: "ms", loesung: 414, tol: 1 },
              { label: "Median", einheit: "ms", loesung: 400, tol: 0 },
              { label: "Spannweite", einheit: "ms", loesung: 140, tol: 0 }
            ],
            erklaerung: "Summe 2900 durch 7 ergibt etwa 414. Sortiert: 380, 390, 395, 400, 405, 410, 520. Der mittlere Wert ist 400. Spannweite 520 minus 380 ist 140." },
          { typ: "wahl", frage: "Welcher Wert fällt auf?",
            optionen: [
              { t: "380 ms", ok: false, warum: "Er liegt nah bei den übrigen." },
              { t: "400 ms", ok: false, warum: "Das ist der Median, mitten im Feld." },
              { t: "520 ms", ok: true }
            ],
            erklaerung: "520 ms liegt weit über den anderen. So einen Wert nennt man Ausreißer. Vielleicht war die Person abgelenkt." },
          { typ: "wahl", frage: "Welcher Kennwert beschreibt die typische Person hier besser?",
            optionen: [
              { t: "Der Mittelwert, weil er alle Werte benutzt.", ok: false, warum: "Das stimmt, ist hier aber gerade der Nachteil: Der Ausreißer zieht ihn mit nach oben." },
              { t: "Der Median, weil der Ausreißer ihn kaum verändert.", ok: true },
              { t: "Beide sind immer gleich.", ok: false, warum: "Sie sind nur bei gleichmäßig verteilten Werten fast gleich." }
            ],
            erklaerung: "Der Median ist robust gegen Ausreißer. Welchen Kennwert man nimmt, ist eine Entscheidung, die man begründen muss. Das ist Alltag in der empirischen Psychologie." }
        ]
      },
      {
        id: "Ps4", titel: "Korrelation ist nicht Ursache", dauer: "ca. 10 Min.", quelle: "E, nach Bortz/Döring, Forschungsmethoden und Evaluation",
        lernziel: "Zusammenhang und Ursache unterscheiden. Eine dritte Größe kann beides erklären.",
        schritte: [
          { typ: "text", titel: "Der Zusammenhang", absaetze: [
            "In einer Stadt steigen im Sommer die Eisverkäufe. Zur selben Zeit steigt auch die Zahl der Sonnenbrände. Beides hängt statistisch zusammen: Wo mehr Eis verkauft wird, gibt es mehr Sonnenbrände.",
            "Verursacht Eis also Sonnenbrand?"] },
          { typ: "wahl", frage: "Was erklärt beide Beobachtungen am besten?",
            optionen: [
              { t: "Eis macht die Haut empfindlicher.", ok: false, warum: "Dafür gibt es keinen Hinweis. Ein Sonnenbrand braucht UV-Strahlung." },
              { t: "Sonne und Hitze: Sie lassen mehr Eis verkaufen und mehr Menschen einen Sonnenbrand bekommen.", ok: true },
              { t: "Ein Sonnenbrand macht Lust auf Eis.", ok: false, warum: "Möglich ist vieles, aber eine einfachere Erklärung liegt auf der Hand." }
            ],
            erklaerung: "Eine dritte Größe (Störvariable) erzeugt beide Werte. Korrelation heißt nur: Die Werte hängen zusammen. Über Ursache und Wirkung sagt sie nichts." },
          { typ: "wahl", frage: "Wie würde man Ursache und Wirkung wirklich prüfen?",
            optionen: [
              { t: "Noch mehr Daten sammeln, bis die Zahl größer wird.", ok: false, warum: "Mehr Daten machen eine Korrelation genauer, erklären aber nicht die Ursache." },
              { t: "Experten fragen.", ok: false, warum: "Eine Meinung ersetzt die Prüfung nicht." },
              { t: "Ein Experiment: Personen zufällig in Gruppen einteilen und nur eine Bedingung verändern.", ok: true }
            ],
            erklaerung: "Im Experiment sorgt die zufällige Zuteilung dafür, dass andere Einflüsse sich verteilen. Dann lässt sich eine Wirkung der veränderten Bedingung eher begründen. Ein Muss im Methodenblock." }
        ]
      },
      {
        id: "Ps5", titel: "Forschungsethik: Milgram", dauer: "ca. 15 Min.", quelle: "E; Milgram, Das Milgram-Experiment; Regeln eigene Formulierung",
        lernziel: "Was darf man Versuchspersonen zumuten? Schutzregeln benennen und abwägen.",
        schritte: [
          { typ: "text", titel: "Der Versuch", absaetze: [
            "1961 ließ der Psychologe Stanley Milgram an der Yale University Versuchspersonen glauben, sie würden einer anderen Person bei Fehlern Stromstöße geben. Die Schocks wurden nur gespielt.",
            "In der bekanntesten Variante gingen etwa zwei Drittel der Versuchspersonen bis zur höchsten Stufe. Viele waren sichtlich angespannt. Sie wussten nicht, dass der Versuch gestellt war."] },
          { typ: "zuordnen", frage: "Heute schützen Regeln die Versuchspersonen. Ordne jedem Begriff seine Bedeutung zu.",
            paare: [
              { links: "Informierte Einwilligung", rechts: "Man weiß vorher, was passiert, und stimmt zu." },
              { links: "Freiwilligkeit", rechts: "Niemand wird zur Teilnahme gedrängt." },
              { links: "Abbruchrecht", rechts: "Man darf jederzeit ohne Nachteile aufhören." },
              { links: "Aufklärung danach", rechts: "Nach dem Versuch wird erklärt, was wirklich geschah." }
            ],
            erklaerung: "Das sind die Kernregeln, die in der Forschungsethik gelten." },
          { typ: "abwaegen", frage: "Hätte man so einen Versuch mit diesen Regeln noch durchführen dürfen?",
            seiten: [
              { id: "a", titel: "Nein", text: "Täuschung und starker Stress für die Versuchspersonen sind zu hoch. Mit informierter Einwilligung wäre der Versuch nicht mehr so möglich, weil man nicht alles verraten kann." },
              { id: "b", titel: "Ja, unter Bedingungen", text: "Wenn der Erkenntnisgewinn groß ist, die Belastung begrenzt bleibt und hinterher aufgeklärt wird, kann Täuschung in manchen Fällen vertretbar sein." }
            ],
            rueckmeldung: "Hier streiten Fachleute. Heute prüft eine Ethikkommission jeden Versuch vorab. Täuschung ist in der Regel nur erlaubt, wenn es keine Alternative gibt und hinterher aufgeklärt wird. Eine einzige Musterantwort gibt es nicht." }
        ]
      }
    ],
    bonus: [
      { id: "Ps6", titel: "Denkfehler: Schläger und Ball (Bonus, später)" },
      { id: "Ps7", titel: "Fallgeschichte lesen (Bonus, später)" }
    ],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: Bachelor Psychologie, TU Dresden (ab WS 2025/26). Andere Hochschulen weichen ab.",
      punkte: [
        "Regelstudienzeit sechs Semester, 180 Leistungspunkte, 30 pro Semester. Ein Leistungspunkt entspricht 30 Arbeitsstunden.",
        "Inhalte: Grundlagen (Allgemeine, Biologische, Entwicklungs-, Persönlichkeits- und Sozialpsychologie), Methoden (Forschungsmethoden, Diagnostik, Statistik, Datenanalyse, Fragebogenkonstruktion) und angewandte Gebiete (Klinische, Arbeits-, Pädagogische Psychologie, Verkehrspsychologie).",
        "Module zum Beispiel: Methoden der Psychologie (5 Leistungspunkte), Versuchsplanung und Grundlagen der Statistik (9 Leistungspunkte, mit Statistiksoftware R), später Multivariate Statistik.",
        "Versuchspersonenstunden: Studierende nehmen selbst an Studien teil, um die Forschung von innen zu sehen.",
        "Orientierungspraktikum und Berufspraktikum (sechs Wochen) sind Pflicht.",
        "Zulassung (Beispiel TU Dresden, WS 2026/27): Auf 120 Plätze kamen 1507 Bewerbungen. 80 % der Plätze gehen über ein Auswahlverfahren, in dem auch ein Eignungstest zählt. Aktuelle Zahlen: hochschulstart.de."
      ]
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Viel Statistik.", "Versuchsplanung und Statistik ist mit 9 Leistungspunkten das größte Einzelmodul im Methodenblock, dazu kommt Multivariate Statistik. Ein Methodenlehrbuch hat über 900 Seiten."],
        ["Statistiksoftware gehört dazu.", "Du arbeitest zum Beispiel mit R, also mit Code."],
        ["Mehr Daten als Gespräche.", "Wer Gespräche und Gefühle sucht, findet im Studium vor allem Methoden: weniger „Menschen verstehen“, mehr „Daten über Menschen auswerten“."],
        ["Therapeutin werden ist ein eigener Weg.", "Der Bachelor reicht dafür nicht. Er muss ein Bachelor Psychologie sein, der die Vorgaben der Approbationsordnung erfüllt (an manchen Hochschulen mit klinischem Schwerpunkt). Es folgen ein Master Psychotherapie mit Approbation und eine mehrjährige Weiterbildung."],
        ["Viele Ergebnisse sind unsicher.", "2015 wiederholte eine große Forschungsgruppe 100 Psychologie-Studien. Nur 36 von 100 kamen wieder zu einem signifikanten Ergebnis, die Originale hatten es zu 97 von 100 geschafft. Das ist ein Grund für saubere Methoden, kein Beweis, dass alles falsch ist. (Open Science Collaboration 2015, Science)"],
        ["Für den Titel „Psychologin“ braucht man den Master.", "Wer sich Psychologin oder Psychologe nennt, hat in der Regel einen Master- oder Diplomabschluss. Gesetzlich geschützt ist die Bezeichnung „Psychotherapeutin“ oder „Psychotherapeut“."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Psychologin oder Psychologe (Master): klinisch, Personal-, Schul-, Verkehrs- und Ingenieurpsychologie, Beratung, Forschung, Wirtschaft (Recruiting, Personalentwicklung, betriebliches Gesundheitsmanagement).",
        "Psychotherapeutin oder Psychotherapeut: passender Bachelor Psychologie, dann Master Psychotherapie, Approbation und Weiterbildung.",
        "Ärztliche Psychotherapie: Medizinstudium und Facharztweg. Nur dort dürfen Medikamente verschrieben werden."
      ],
      zahlen: [
        ["≈ 194.000", "Erwerbstätige mit Psychologiestudium (2025), davon etwa 146.000 als Psychologin oder Psychologe tätig"],
        ["≈ 2⁄5", "der als Psychologin oder Psychologe Tätigen sind selbständig"],
        ["4,1 %", "berufsspezifische Arbeitslosenquote (2025), für akademische Berufe etwas überdurchschnittlich"]
      ],
      zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt, Kapitel 2.10 (Psychologie). Die Quelle nennt auch: 2024 gab es mit 20.000 Abschlüssen so viele wie nie, ungefähr drei von zehn Stellenangeboten kommen aus Krankenhäusern und Reha-Kliniken."
    }
  };

  var NEU = { medizin: MEDIZIN, philosophie: PHILOSOPHIE, psychologie: PSYCHOLOGIE };
  window.FAECHER = window.FAECHER.map(function (f) { return NEU[f.id] || f; });
})();
