/* Inhalte Schnupperstudium, Teil 11: Gesundheitswissenschaften (24. Fach) und Architektur (25. Fach), nur App_Match.
   Quellen: [Q] belegt in books/gesundheitsmanagement und books/architektur, [E] eigene Formulierung (stoff.md Abschnitte 30 und 31).
   Zahlen der Beispiele sind konstruiert und nachgerechnet. KI-Prüfung 2026-11-11, Fachleute-Check offen. */
(function () {
  "use strict";

  var GES = {
    id: "gesundheit", name: "Gesundheitswissenschaften", kurzname: "Gesundheit", farbe: "#e0675a", symbol: "", aktiv: true,
    symbolSvg: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>',
    dozent: "Frau Dr. Sommer",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Beispiele (Stadt, Studie, Gehalt) sind konstruiert.",
    kurz: "Die Gesundheit von Bevölkerungen messen, vergleichen und fördern.",
    arbeitsweise: {
      titel: "Wie Gesundheitswissenschaften arbeiten",
      absaetze: [
        "Das Fach fragt nicht nach dem einzelnen Kranken, sondern nach der Gesundheit von Gruppen: Wie häufig ist eine Krankheit, wer ist stärker gefährdet, was wirkt, wer bezahlt die Versorgung? Der Bachelor soll Fachkräfte auf mittlerer Handlungs- und Entscheidungsebene ausbilden (Studienordnung der Charité – Universitätsmedizin Berlin, 2022). Das ist keine Medizin.",
        "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
      ],
      punkte: [
        "Häufigkeiten messen: Prävalenz und Inzidenz.",
        "Risiken vergleichen: Vierfeldertafel und relatives Risiko.",
        "Das System kennen: Beiträge und Aufgabe der gesetzlichen Krankenversicherung (SGB V).",
        "Eine Maßnahme bewerten: relative und absolute Risikoreduktion, NNT.",
        "Gesundheit fördern: die Handlungsfelder der Ottawa-Charta."
      ],
      fussnote: "Quellen: Studienordnung Bachelor Gesundheitswissenschaften, Charité – Universitätsmedizin Berlin (Fassung 2022); Egger/Razum/Rieder (Hrsg.), Public Health Kompakt (2021); Sozialgesetzbuch V. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Gw1", titel: "Wie viele sind betroffen?", dauer: "ca. 15 Min.", quelle: "nach Egger/Razum/Rieder, Public Health Kompakt, Kap. 2.1 (Punktprävalenz, kumulative Inzidenz); Zahlen konstruiert",
        lernziel: "Prävalenz und Inzidenz unterscheiden und berechnen.",
        schritte: [
          { typ: "text", titel: "Bestand und Neuzugang", absaetze: [
            "Die Prävalenz zählt, wie viele Menschen zu einem Zeitpunkt (Punktprävalenz) oder in einem Zeitraum erkrankt sind: Erkrankte geteilt durch die Gesamtbevölkerung. Die Inzidenz zählt nur die Neuerkrankungen. Die kumulative Inzidenz teilt sie durch die Bevölkerung unter Risiko zu Beginn des Zeitraums, also durch alle, die noch erkranken können.",
            "In einer Stadt leben 60.000 Erwachsene. Am 1. Januar haben 3.000 von ihnen eine bestimmte Stoffwechselkrankheit. Im Laufe des Jahres kommen 240 neue Fälle dazu. Unter Risiko stehen am 1. Januar 57.000 Menschen."] },
          { typ: "rechnen", frage: "Wie hoch ist die Punktprävalenz am 1. Januar (Prozent, eine Stelle)? Wie hoch ist die kumulative Inzidenz des Jahres (je 1.000, zwei Stellen)?",
            hinweis: "Prävalenz: 3.000 durch 60.000 mal 100. Inzidenz: 240 durch 57.000 mal 1.000.",
            felder: [
              { label: "Punktprävalenz", einheit: "%", loesung: 5.0, tol: 0.1 },
              { label: "Kumulative Inzidenz", einheit: "je 1.000", loesung: 4.21, tol: 0.02 }
            ],
            erklaerung: "3.000 : 60.000 · 100 = 5,0 %. 240 : 57.000 · 1.000 ≈ 4,21 je 1.000." },
          { typ: "wahl", frage: "Warum ist die Prävalenz für eine kurze Erkältung ungeeignet?",
            optionen: [
              { t: "Sie ist eine Momentaufnahme; wer nur kurz krank ist, wird zu einem festen Stichtag kaum erfasst.", ok: true },
              { t: "Sie zählt nur chronische Krankheiten aus rechtlichen Gründen.", ok: false, warum: "Die Prävalenz kann jede Krankheit zählen. Nur bei sehr kurzen eignet sich ein Stichtag schlecht." },
              { t: "Sie zählt nur Neuerkrankungen.", ok: false, warum: "Das ist die Inzidenz. Die Prävalenz zählt den Bestand." }
            ],
            erklaerung: "Das Lehrbuch nennt die Punktprävalenz „nicht als Maßzahl für Erkrankungen mit einer kurzen Dauer geeignet“. Dafür gibt es die Periodenprävalenz oder die Inzidenz." }
        ]
      },
      {
        id: "Gw2", titel: "Wer erkrankt öfter?", dauer: "ca. 15 Min.", quelle: "nach Egger/Razum/Rieder, Public Health Kompakt, Kap. 2.1 (Vierfeldertafel, relatives Risiko); Zahlen konstruiert",
        lernziel: "Aus einer Vierfeldertafel das relative Risiko berechnen und richtig deuten.",
        schritte: [
          { typ: "text", titel: "Zwei Gruppen", absaetze: [
            "Eine konstruierte Studie mit 2.000 Menschen: 500 rauchen (exponiert), 1.500 nicht. Unter den Rauchern erkranken 60, unter den Nichtrauchern ebenfalls 60. Das relative Risiko (RR) ist das Risiko der Exponierten geteilt durch das Risiko der Nichtexponierten."] },
          { typ: "rechnen", frage: "Wie hoch ist das Risiko der Raucher (Prozent)? Der Nichtraucher (Prozent)? Wie groß ist das relative Risiko (eine Stelle)? Wie viel Prozent aller 120 Erkrankten rauchen?",
            hinweis: "Risiko: Erkrankte geteilt durch Gruppengröße. RR: Risiko der Raucher geteilt durch Risiko der Nichtraucher. Anteil: 60 durch 120.",
            felder: [
              { label: "Risiko Raucher", einheit: "%", loesung: 12, tol: 0.1 },
              { label: "Risiko Nichtraucher", einheit: "%", loesung: 4, tol: 0.1 },
              { label: "Relatives Risiko", loesung: 3.0, tol: 0.05 },
              { label: "Raucher unter den Erkrankten", einheit: "%", loesung: 50, tol: 0.5 }
            ],
            erklaerung: "60 : 500 = 12 %, 60 : 1.500 = 4 %. RR = 0,12 : 0,04 = 3,0. Die Hälfte der Erkrankten (60 von 120) raucht, obwohl nur ein Viertel der Studienteilnehmer raucht." },
          { typ: "wahl", frage: "Was bedeutet ein relatives Risiko von 3?",
            optionen: [
              { t: "Das Risiko in der exponierten Gruppe ist dreimal so hoch wie in der nicht exponierten.", ok: true },
              { t: "Drei Prozent der Raucher erkranken.", ok: false, warum: "Das relative Risiko ist ein Verhältnis, kein Prozentsatz der Erkrankten." },
              { t: "Jeder dritte Raucher erkrankt.", ok: false, warum: "Hier erkranken 12 von 100, also etwa jeder Achte." },
              { t: "Rauchen ist die einzige Ursache der Erkrankung.", ok: false, warum: "Auch 4 % der Nichtraucher erkranken. Ein RR sagt nichts über Alleinursache." }
            ],
            erklaerung: "Ein RR größer als 1 zeigt ein höheres Risiko der Exponierten. Je weiter von 1 entfernt, desto stärker der Zusammenhang." }
        ]
      },
      {
        id: "Gw3", titel: "Wer zahlt die Kasse?", dauer: "ca. 15 Min.", quelle: "Sozialgesetzbuch V (amtlich): § 1, § 241 (allgemeiner Beitragssatz 14,6 %), § 249 Abs. 1 (Beiträge je zur Hälfte); Gehalt konstruiert",
        lernziel: "Im Gesetz nachlesen und einen Krankenversicherungsbeitrag berechnen.",
        schritte: [
          { typ: "text", titel: "Gesetz lesen", absaetze: [
            "Nach § 1 SGB V hat die Krankenversicherung als Solidargemeinschaft die Aufgabe, die Gesundheit der Versicherten zu erhalten, wiederherzustellen oder zu bessern. Der allgemeine Beitragssatz beträgt 14,6 Prozent der beitragspflichtigen Einnahmen (§ 241). Beschäftigte und Arbeitgeber tragen die Beiträge je zur Hälfte (§ 249 Absatz 1).",
            "Eine Angestellte verdient 3.200 Euro brutto im Monat. Einen kassenindividuellen Zusatzbeitrag lassen wir hier weg."] },
          { typ: "rechnen", frage: "Wie hoch ist der Beitrag insgesamt (Euro, zwei Stellen)? Wie hoch ist der Anteil der Angestellten? Und der Anteil der Angestellten im Jahr?",
            hinweis: "3.200 mal 0,146. Davon die Hälfte. Mal zwölf.",
            felder: [
              { label: "Beitrag insgesamt", einheit: "€", loesung: 467.2, tol: 0.05 },
              { label: "Anteil der Angestellten", einheit: "€", loesung: 233.6, tol: 0.05 },
              { label: "Anteil im Jahr", einheit: "€", loesung: 2803.2, tol: 0.5 }
            ],
            erklaerung: "3.200 · 0,146 = 467,20 €. Die Hälfte sind 233,60 €. 233,60 · 12 = 2.803,20 €." },
          { typ: "wahl", frage: "Was ist die Aufgabe der Krankenversicherung nach § 1 SGB V?",
            optionen: [
              { t: "Die Gesundheit der Versicherten erhalten, wiederherstellen oder bessern.", ok: true },
              { t: "Gewinne an Aktionäre ausschütten.", ok: false, warum: "Die gesetzliche Krankenversicherung ist eine Solidargemeinschaft, kein Unternehmen mit Gewinnziel." },
              { t: "Nur Arbeitsunfälle absichern.", ok: false, warum: "Dafür gibt es die Unfallversicherung. Die Krankenversicherung deckt Krankheit." },
              { t: "Ärzte anstellen und ohne Beiträge bezahlen.", ok: false, warum: "Die Versorgung wird aus den Beiträgen der Mitglieder finanziert." }
            ],
            erklaerung: "Der Gesetzestext nennt außerdem die Eigenverantwortung: Die Versicherten sind für ihre Gesundheit mitverantwortlich." }
        ]
      },
      {
        id: "Gw4", titel: "Hilft das Programm?", dauer: "ca. 25 Min.", quelle: "nach Egger/Razum/Rieder, Public Health Kompakt, Kap. 2 (RRR, ARR, NNT); Zahlen und Kosten konstruiert",
        lernziel: "Eine Maßnahme mit Risikoreduktion und NNT bewerten. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Die relative Risikoreduktion (RRR) sagt, um wie viel Prozent ein Risiko sinkt. Die absolute Risikoreduktion (ARR) ist die Differenz der beiden Risiken. Die Number Needed to Treat (NNT) ist 1 geteilt durch die ARR: So viele muss man einbeziehen, damit ein zusätzlicher Fall verhindert wird.",
            "Konstruiertes Programm „Bewegung im Schulalltag“: 1.250 Kinder nehmen teil, 1.250 nicht. Nach zwei Jahren haben 150 Kinder im Programm Übergewicht, in der Vergleichsgruppe 200. Du rechnest in zwei Schritten."] },
          { typ: "rechnen", frage: "Wie hoch ist das Risiko im Programm (Prozent)? In der Vergleichsgruppe (Prozent)? Das relative Risiko (zwei Stellen)? Die relative Risikoreduktion (Prozent)? Die absolute Risikoreduktion (Prozentpunkte)? Die NNT?",
            hinweis: "Risiko: Fälle durch 1.250. RR: Programm durch Vergleich. RRR: Differenz durch Vergleichsrisiko. ARR: Differenz der Risiken. NNT: 1 durch ARR.",
            felder: [
              { label: "Risiko im Programm", einheit: "%", loesung: 12, tol: 0.1 },
              { label: "Risiko in der Vergleichsgruppe", einheit: "%", loesung: 16, tol: 0.1 },
              { label: "Relatives Risiko", loesung: 0.75, tol: 0.01 },
              { label: "Relative Risikoreduktion", einheit: "%", loesung: 25, tol: 0.5 },
              { label: "Absolute Risikoreduktion", einheit: "Prozentpunkte", loesung: 4, tol: 0.1 },
              { label: "NNT", loesung: 25, tol: 0.5 }
            ],
            erklaerung: "150 : 1.250 = 12 %, 200 : 1.250 = 16 %. RR = 0,12 : 0,16 = 0,75. RRR = (0,16 − 0,12) : 0,16 = 25 %. ARR = 0,04, das sind 4 Prozentpunkte. NNT = 1 : 0,04 = 25." },
          { typ: "rechnen", frage: "In einer Stadt mit 40.000 Kindern machen alle mit: Wie viele Fälle werden verhindert? Das Programm kostet 40 Euro je Kind und Jahr, zwei Jahre lang: Wie hoch sind die Kosten je verhindertem Fall (Euro)?",
            hinweis: "Verhinderte Fälle: 40.000 mal ARR. Kosten: 40.000 mal 80 Euro durch verhinderte Fälle.",
            felder: [
              { label: "Verhinderte Fälle", loesung: 1600, tol: 1 },
              { label: "Kosten je verhindertem Fall", einheit: "€", loesung: 2000, tol: 5 }
            ],
            erklaerung: "40.000 · 0,04 = 1.600 Fälle. Gesamtkosten 40.000 · 80 € = 3,2 Millionen Euro. 3.200.000 : 1.600 = 2.000 € je Fall. Dasselbe liefert 25 · 80 € = 2.000 €." },
          { typ: "wahl", frage: "Warum reicht die relative Risikoreduktion allein nicht?",
            optionen: [
              { t: "25 % klingen groß, sagen aber nichts über die tatsächliche Zahl der Betroffenen; bei seltenen Ereignissen ist die absolute Risikoreduktion aussagekräftiger.", ok: true },
              { t: "Sie ist immer falsch berechnet.", ok: false, warum: "Sie ist richtig, aber sie allein sagt nicht, wie groß der Effekt in Köpfen ist." },
              { t: "Sie gilt nur für Medikamente, nicht für Programme.", ok: false, warum: "Sie lässt sich für jede Maßnahme berechnen, auch für Programme." }
            ],
            erklaerung: "Das Lehrbuch warnt: Die RRR ist wenig aussagekräftig, wenn das untersuchte Ereignis sehr selten ist. Die ARR und die NNT zeigen die tatsächliche Größenordnung." }
        ]
      },
      {
        id: "Gw5", titel: "Fünf Felder, fünf Maßnahmen", dauer: "ca. 15 Min.", quelle: "nach Egger/Razum/Rieder, Public Health Kompakt, Kap. 4.1 (Ottawa-Charta der WHO, 1986: drei Handlungsstrategien, fünf Handlungsfelder); Beispiele konstruiert",
        lernziel: "Gesundheitsförderung den Handlungsfeldern der Ottawa-Charta zuordnen.",
        schritte: [
          { typ: "text", titel: "Die Ottawa-Charta", absaetze: [
            "Die WHO beschloss 1986 die Ottawa-Charta. Sie will weg von der bloßen Verhütung von Krankheiten hin zur Förderung von Gesundheit und nennt drei Handlungsstrategien: Advocate (Anwaltschaft), Enable (befähigen) und Mediate (vermitteln und vernetzen).",
            "Dazu kommen fünf vorrangige Handlungsfelder: gesundheitsfördernde Gesamtpolitik, gesundheitsfördernde Lebenswelten, Gemeinschaftsaktionen, persönliche Kompetenzen und Gesundheitsdienste neu orientieren."] },
          { typ: "rechnen", frage: "Wie viele Handlungsfelder und wie viele Handlungsstrategien nennt die Charta?",
            felder: [
              { label: "Handlungsfelder", loesung: 5, tol: 0 },
              { label: "Handlungsstrategien", loesung: 3, tol: 0 }
            ],
            erklaerung: "Fünf Handlungsfelder und drei Handlungsstrategien." },
          { typ: "zuordnen", frage: "Ordne jede Maßnahme ihrem Handlungsfeld zu.",
            paare: [
              { links: "Eine Stadt baut Radwege und Spielplätze.", rechts: "Gesundheitsfördernde Lebenswelten schaffen" },
              { links: "Eine Schule bietet Kochkurse an.", rechts: "Persönliche Kompetenzen entwickeln" },
              { links: "Eine Klinik richtet eine Vorsorgeberatung ein.", rechts: "Gesundheitsdienste neu orientieren" },
              { links: "Ein Landkreis prüft bei jedem Bauvorhaben die Folgen für die Gesundheit.", rechts: "Gesundheitsfördernde Gesamtpolitik" },
              { links: "Eltern behinderter Kinder gründen eine Selbsthilfegruppe.", rechts: "Gemeinschaftsaktionen unterstützen" }
            ],
            erklaerung: "Jede Maßnahme setzt an einem anderen Hebel an: an der Umgebung, an den eigenen Fähigkeiten, an den Gesundheitsdiensten, an der Politik oder an der Gemeinschaft." },
          { typ: "wahl", frage: "Welche Handlungsstrategie bedeutet „befähigen“?",
            optionen: [
              { t: "Enable: Menschen sollen Einfluss auf ihre Gesundheit nehmen können.", ok: true },
              { t: "Advocate: Anwaltschaft für Gesundheit, Interessen vertreten.", ok: false, warum: "Advocate heißt, sich für gesundheitsfördernde Bedingungen einzusetzen." },
              { t: "Mediate: zwischen Beteiligten vermitteln und vernetzen.", ok: false, warum: "Mediate bedeutet koordiniertes Zusammenwirken der Verantwortlichen." }
            ],
            erklaerung: "Enable: Menschen können ihr Gesundheitspotenzial nur entfalten, wenn sie auf die Faktoren, die ihre Gesundheit beeinflussen, auch Einfluss nehmen können." }
        ]
      }
    ],
    bonus: [{ id: "Gw6", titel: "Alter berücksichtigen: Standardisierung (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: Charité – Universitätsmedizin Berlin, Bachelor Gesundheitswissenschaften (Studienordnung, Fassung vom 1. Oktober 2022). Das ist ein Bachelor an einer Universitätsmedizin, nicht an einer Hochschule für angewandte Wissenschaften und nicht an der TU Dresden. In Dresden gibt es dazu nur einen weiterbildenden Master und ein Lehramt für Gesundheit und Pflege.",
      punkte: [
        "Aufbau: sechs Semester, 180 Leistungspunkte, 22 Module, 900 Stunden je Semester. Studienbeginn nur im Wintersemester; Teilzeit ist möglich.",
        "Im 1. Semester stehen vier Module mit 30 Punkten: Einführung in die Gesundheitswissenschaften (8 Punkte, Projektbericht von 10 bis 15 Seiten), Grundlagen Sozialwissenschaften (8 Punkte, Klausur 60 Minuten), Grundlagen Biowissenschaften (8 Punkte) und Schlüsselkompetenzen und Selbstorganisation (6 Punkte). Das sind 15 Wochenstunden Präsenz; drei der vier Module werden nicht benotet.",
        "Im 2. Semester folgen Gesundheitssystem und -versorgung (mit einem Praktikum von 80 Stunden), Gesundheitspsychologie, ein Aufbaumodul Biowissenschaften und Methoden wissenschaftlichen Arbeitens.",
        "Später: Quantitative und Qualitative Forschungsmethoden, Biometrie und Epidemiologie (Klausur 120 Minuten), ein Projektorientiertes Studium mit einem Praktikum von 320 Stunden und die Bachelor-Thesis (14 Punkte).",
        "Das Fach hat rund 43.645 Studierende, davon 73 % Frauen und 11 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Rechnung: 1 Leistungspunkt steht für 30 Stunden, also 900 Stunden je Semester (Studienordnung Charité 2022). Im 1. Semester sind davon rund 225 Stunden Präsenz (60 + 60 + 60 + 45; eigene Rechnung)."
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Es ist nicht Medizin.", "Anatomie, Physiologie und Pharmakologie sind Grundlagen. Ziel sind Fachfunktionen auf mittlerer Ebene in Verwaltung, Prävention und Forschung, nicht die ärztliche Behandlung."],
        ["Statistik und Methoden gehören zum Kern.", "Vier von 22 Modulen sind Methoden und Biometrie; Biometrie und Epidemiologie endet mit einer 120-Minuten-Klausur."],
        ["Zwei Praktika.", "Im Beispiel der Studienordnung: 80 und 320 Stunden."],
        ["Frauenanteil 73 %.", "Eines der Fächer mit dem höchsten Frauenanteil in der App."],
        ["Abbruch: bis zu 30 % an Fachhochschulen.", "Früher Abbruch im Bachelor (innerhalb von drei Semestern): 11,4 % in der Fächergruppe Humanmedizin/Gesundheitswissenschaften (Statistisches Bundesamt). Das DZHW schätzt für Gesundheitswissenschaften an Hochschulen für angewandte Wissenschaften 26 bis 30 % ohne Abschluss (Absolventenjahr 2020, nur Deutsche)."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Studienordnung nennt Planung und Umsetzung gesundheitsbezogener Programme in Gesundheitsverwaltung, Versicherungen, Behörden und Gesundheitseinrichtungen, in der Öffentlichkeits- und Bildungsarbeit, in Gesundheitsförderung und Prävention und in der angewandten Gesundheitsforschung. Möglich ist ein anschließendes Masterstudium.",
        "Die Bundesagentur nennt „Gesundheitswissenschaftler/in“ in ihrer Beispielliste der Studienberufe im Feld Gesundheit nicht. Das Berufsbild ist damit weniger festgelegt als bei den Heilberufen.",
        "Gehalt: Akademikerinnen und Akademiker in der Branche Gesundheitswesen (alle Berufe, auch Ärzte) hatten 2025 ein mittleres Bruttomonatsentgelt von 7.493 Euro im Westen und 7.304 Euro im Osten. Das ist der Wert der Branche, nicht eines einzelnen Fachs."
      ],
      zahlen: [
        ["43.645", "Studierende im Fach Gesundheitswissenschaften/-management (Wintersemester 2025/26)"],
        ["400 h", "Pflichtpraktika im Bachelor an der Charité (80 plus 320 Stunden)"],
        ["26 bis 30 %", "geschätzter Abbruch in Gesundheitswissenschaften an HAW (DZHW, Absolventenjahr 2020)"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Bachelor Gesundheitswissenschaften, Charité (2022), §§ 3, 5, 6, 7; Bundesagentur für Arbeit, Berufe im Überblick (2025) und Blickpunkt Arbeitsmarkt Akademiker; DZHW-Brief 5/2022. Die Gehaltszahl gilt für die Branche, nicht für das Fach."
    }
  };

  var ARC = {
    id: "architektur", name: "Architektur", farbe: "#3b3b3b", symbol: "", aktiv: true,
    symbolSvg: '<path d="M12 3L5 21"/><path d="M12 3l7 18"/><path d="M8 15h8"/>',
    dozent: "Herr Mertens",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Beispiele (Zimmer, Treppe, Grundstück) sind konstruiert.",
    kurz: "Räume entwerfen, maßstäblich darstellen und ihnen Form und Konstruktion geben.",
    arbeitsweise: {
      titel: "Wie Architektur arbeitet",
      absaetze: [
        "Das Studium soll umfassende Fertigkeiten im Entwurf, in der Planung und in der Begleitung der Realisierung von Bauwerken vermitteln, unter funktionalen, gestalterischen, sozialen, konstruktiven, rechtlichen, ökonomischen und ökologischen Gesichtspunkten (Studienordnung der TU Dresden, Diplomstudiengang, 2021). Man erfährt das Entwerfen „als Erkenntnisprozess“.",
        "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
      ],
      punkte: [
        "Maßstab und Fläche: von der Wirklichkeit aufs Papier.",
        "Zeichnungsarten: Grundriss, Schnitt, Ansicht, Lageplan.",
        "Treppe bemessen: Steigung und Auftritt.",
        "Fläche, Grundstück und Sonne: wie viel darf wohin?",
        "Vitruvs drei Anforderungen: Festigkeit, Zweckmäßigkeit, Anmut."
      ],
      fussnote: "Quellen: Studienordnung Diplomstudiengang Architektur, TU Dresden (2021); Neufert, Bauentwurfslehre; Vitruv, Zehn Bücher über Architektur. In eigenen Worten zusammengefasst; Pläne und Zeichnungen aus den Büchern werden nicht übernommen."
    },
    stationen: [
      {
        id: "Ar1", titel: "Vom Raum aufs Papier", dauer: "ca. 15 Min.", quelle: "Rechenweg nach der Darstellenden Geometrie und Darstellungslehre der Studienordnung (Module AD 160, AD 180); Zahlen konstruiert",
        lernziel: "Längen und Flächen zwischen Wirklichkeit und Zeichnung umrechnen.",
        schritte: [
          { typ: "text", titel: "Maßstab", absaetze: [
            "Ein Maßstab von 1:100 bedeutet: 1 cm auf dem Papier sind 100 cm in Wirklichkeit. Längen teilt man also durch die Maßstabszahl. Flächen verkleinern sich mit dem Quadrat der Maßstabszahl.",
            "Ein Zimmer ist 4,80 m lang und 3,60 m breit."] },
          { typ: "rechnen", frage: "Wie lang ist die Zimmerlänge im Maßstab 1:100 auf dem Papier (mm)? Und die Breite (mm)? Wie groß ist die wirkliche Fläche (m², zwei Stellen)? Wie groß ist die Fläche auf dem Papier (cm², zwei Stellen)? Wie lang ist die Zimmerlänge im Maßstab 1:50 (mm)?",
            hinweis: "4.800 mm durch 100. 3.600 mm durch 100. Fläche: Länge mal Breite. Papierfläche: Länge mal Breite in Zentimetern. 4.800 durch 50.",
            felder: [
              { label: "Länge 1:100", einheit: "mm", loesung: 48, tol: 0.5 },
              { label: "Breite 1:100", einheit: "mm", loesung: 36, tol: 0.5 },
              { label: "Wirkliche Fläche", einheit: "m²", loesung: 17.28, tol: 0.01 },
              { label: "Fläche auf dem Papier", einheit: "cm²", loesung: 17.28, tol: 0.01 },
              { label: "Länge 1:50", einheit: "mm", loesung: 96, tol: 0.5 }
            ],
            erklaerung: "4.800 : 100 = 48 mm, 3.600 : 100 = 36 mm. 4,8 · 3,6 = 17,28 m². Auf dem Papier 4,8 cm · 3,6 cm = 17,28 cm². Bei 1:50: 4.800 : 50 = 96 mm." },
          { typ: "wahl", frage: "Um welchen Faktor schrumpft die Fläche bei 1:100?",
            optionen: [
              { t: "Um den Faktor 10.000, weil Länge und Breite je durch 100 geteilt werden.", ok: true },
              { t: "Um den Faktor 100, wie die Längen.", ok: false, warum: "Bei der Fläche wirken zwei Längen zusammen." },
              { t: "Um den Faktor 200.", ok: false, warum: "Länge und Breite werden multipliziert, nicht addiert." },
              { t: "Um den Faktor 1.000.", ok: false, warum: "Das wäre ein Maßstab von 1:31,6. Hier wirkt 100 mal 100." }
            ],
            erklaerung: "17,28 m² sind 172.800 cm²; auf dem Papier bleiben 17,28 cm². Das ist ein Zehntausendstel." }
        ]
      },
      {
        id: "Ar2", titel: "Grundriss, Schnitt, Ansicht", dauer: "ca. 15 Min.", quelle: "Zeichnungsarten als Fachwissen (Darstellungslehre, Modul AD 180); Höhen und Zahlen konstruiert",
        lernziel: "Die Zeichnungsarten unterscheiden und Höhen aus einem Schnitt ablesen.",
        schritte: [
          { typ: "text", titel: "Vier Zeichnungen", absaetze: [
            "Ein Entwurf wird in mehreren Zeichnungen dargestellt, jede zeigt etwas anderes. Im Schnitt 1:50 wird ein Raum gezeichnet: Die lichte Höhe misst 5,2 cm, die Decke 0,4 cm."] },
          { typ: "zuordnen", frage: "Ordne jeder Beschreibung die Zeichnung zu.",
            paare: [
              { links: "So sieht das Haus von außen aus, wenn man davorsteht.", rechts: "Ansicht" },
              { links: "Waagerecht durchgeschnittenes Geschoss von oben, mit Wänden, Türen, Fenstern.", rechts: "Grundriss" },
              { links: "Senkrecht durchgeschnittenes Haus, zeigt Höhen, Decken und Treppe.", rechts: "Schnitt" },
              { links: "Lage des Gebäudes auf dem Grundstück.", rechts: "Lageplan" }
            ],
            erklaerung: "Ansicht: außen. Grundriss: waagerechter Schnitt. Schnitt: senkrechter Schnitt. Lageplan: Gebäude im Umfeld." },
          { typ: "rechnen", frage: "Wie hoch ist der Raum (m, zwei Stellen)? Wie dick ist die Decke (cm)? Wie groß ist die Geschosshöhe von Fußboden zu Fußboden (m, zwei Stellen)?",
            hinweis: "Zentimeter auf dem Papier mal 50 gibt Zentimeter in Wirklichkeit. Geschosshöhe: lichte Höhe plus Decke.",
            felder: [
              { label: "Raumhöhe", einheit: "m", loesung: 2.6, tol: 0.01 },
              { label: "Deckenstärke", einheit: "cm", loesung: 20, tol: 0.5 },
              { label: "Geschosshöhe", einheit: "m", loesung: 2.8, tol: 0.01 }
            ],
            erklaerung: "5,2 cm · 50 = 260 cm = 2,60 m. 0,4 cm · 50 = 20 cm. 2,60 + 0,20 = 2,80 m (5,6 cm · 50 = 280 cm)." }
        ]
      },
      {
        id: "Ar3", titel: "Die Treppe", dauer: "ca. 15 Min.", quelle: "nach Neufert, Bauentwurfslehre, Kapitel Treppen (Schrittmaßregel 2 s + a = 59 bis 65 cm, DIN 18065); Zahlen konstruiert",
        lernziel: "Eine Treppe mit der Schrittmaßregel bemessen.",
        schritte: [
          { typ: "text", titel: "Steigung und Auftritt", absaetze: [
            "Eine Treppe hat Stufen mit der Höhe s (Steigung) und der Tiefe a (Auftritt). Der Schritt eines Erwachsenen ist rund 59 bis 65 cm lang. Für ein günstiges Steigungsverhältnis mit geringem Kraftaufwand gilt: 2 mal s plus a gleich 59 bis 65 cm. Wir rechnen mit 63 cm.",
            "Zwischen zwei Geschossen liegen 2,80 m. Du planst 16 Steigungen."] },
          { typ: "rechnen", frage: "Wie hoch ist eine Steigung (cm, eine Stelle)? Wie tief ist der Auftritt aus 2 s + a = 63 (cm)? Wie viele Auftritte hat die Treppe (einer weniger als Steigungen)? Wie lang ist der Lauf (cm)? Und: Bei nur 15 Steigungen und demselben Auftritt von 28 cm, wie groß ist 2 s + a (cm, eine Stelle)?",
            hinweis: "280 durch 16. Auftritt: 63 minus 2 mal s. Lauflänge: Auftritte mal Auftrittstiefe. Bei 15: 280 durch 15, dann 2 mal s plus 28.",
            felder: [
              { label: "Steigung", einheit: "cm", loesung: 17.5, tol: 0.1 },
              { label: "Auftritt", einheit: "cm", loesung: 28, tol: 0.1 },
              { label: "Anzahl Auftritte", loesung: 15, tol: 0 },
              { label: "Lauflänge", einheit: "cm", loesung: 420, tol: 1 },
              { label: "2 s + a bei 15 Steigungen", einheit: "cm", loesung: 65.3, tol: 0.1 }
            ],
            erklaerung: "280 : 16 = 17,5 cm. a = 63 − 35 = 28 cm. 15 Auftritte · 28 = 420 cm. Bei 15 Steigungen: s = 18,67 cm, 2 · 18,67 + 28 = 65,3 cm." },
          { typ: "wahl", frage: "Liegt das Schrittmaß bei 15 Steigungen im günstigen Bereich von 59 bis 65 cm?",
            optionen: [
              { t: "Nein, es liegt knapp darüber; die Treppe wäre etwas zu steil für den gewählten Auftritt.", ok: true },
              { t: "Ja, es liegt mitten im Bereich.", ok: false, warum: "65,3 cm liegt über der oberen Grenze von 65 cm." },
              { t: "Nein, es liegt weit darunter.", ok: false, warum: "65,3 cm ist größer als 59 cm." },
              { t: "Die Regel gilt nur für Außentreppen.", ok: false, warum: "Die Schrittmaßregel gilt allgemein für das Gehen auf Treppen." }
            ],
            erklaerung: "Weniger Stufen bedeuten höhere Steigungen. Mit demselben Auftritt wird das Schrittmaß zu groß; man müsste den Auftritt verkürzen oder 16 Steigungen wählen." }
        ]
      },
      {
        id: "Ar4", titel: "Das Haus auf dem Grundstück", dauer: "ca. 25 Min.", quelle: "Flächenbilanz, Grundflächenzahl und Sonnenhöhe als Aufgabenannahmen (Bauökonomie, Städtebau, Bauklimatik laut Studienordnung § 7); Zahlen konstruiert",
        lernziel: "Fläche, Grundstück und Sonne gemeinsam durchrechnen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Ein Entwurf muss mehreren Anforderungen gleichzeitig genügen. Die Bauherren wünschen 110 m² Nutzfläche. Wände und Konstruktion nehmen 18 % der Bruttogrundfläche ein. Das Grundstück ist 12 m breit und 20 m tief. Die Grundflächenzahl (GRZ) ist 0,4: Höchstens 40 % des Grundstücks dürfen überbaut werden.",
            "Im Süden steht ein Nachbarhaus, 9 m hoch. Du rechnest in zwei Schritten."] },
          { typ: "rechnen", frage: "Wie groß ist die Bruttogrundfläche (m², ganze Zahl)? Wie groß darf die überbaute Fläche sein (m²)? Wie groß ist die Fläche je Geschoss, wenn das Haus zwei Geschosse hat (m², eine Stelle)?",
            hinweis: "Bruttogrundfläche: 110 geteilt durch (1 minus 0,18). Überbaubar: 12 mal 20 mal 0,4. Je Geschoss: Bruttogrundfläche durch 2.",
            felder: [
              { label: "Bruttogrundfläche", einheit: "m²", loesung: 134, tol: 1 },
              { label: "Überbaubare Fläche", einheit: "m²", loesung: 96, tol: 0.5 },
              { label: "Fläche je Geschoss (zwei Geschosse)", einheit: "m²", loesung: 67.1, tol: 0.2 }
            ],
            erklaerung: "110 : 0,82 ≈ 134 m². 12 · 20 · 0,4 = 96 m². Eingeschossig wären es 134 m² und damit mehr als 96 m²: Das passt nicht. Zweigeschossig sind es 67,1 m² je Geschoss, das passt." },
          { typ: "rechnen", frage: "Die Sonne steht am 21. Dezember mittags in Dresden (Breite 51,05°) um 90° − 51,05° − 23,44° hoch. Wie groß ist der Winkel (Grad, zwei Stellen)? Wie lang ist der Schatten des 9 m hohen Nachbarhauses (m, eine Stelle)? Wie weit reicht er in dein Grundstück, wenn das Nachbarhaus 20 m von deiner Südwand entfernt steht (m, eine Stelle)?",
            hinweis: "Schattenlänge: Höhe geteilt durch Tangens des Winkels. Tangens von 15,51 Grad ist etwa 0,2776.",
            felder: [
              { label: "Sonnenhöhe", einheit: "Grad", loesung: 15.51, tol: 0.02 },
              { label: "Schattenlänge", einheit: "m", loesung: 32.4, tol: 0.2 },
              { label: "Reichweite im Grundstück", einheit: "m", loesung: 12.4, tol: 0.2 }
            ],
            erklaerung: "90 − 51,05 − 23,44 = 15,51°. 9 : tan 15,51° ≈ 9 : 0,2776 ≈ 32,4 m. 32,4 − 20 = 12,4 m reicht der Schatten in dein Grundstück. Im Juni steht die Sonne bei 62,4° und der Schatten ist nur etwa 4,7 m lang." },
          { typ: "wahl", frage: "Was hilft gegen den Winterschatten des Nachbarn?",
            optionen: [
              { t: "Das Haus weiter nach Norden rücken oder niedriger bauen.", ok: true },
              { t: "Die Fenster nach Norden vergrößern.", ok: false, warum: "Nordfenster bekommen im Winter noch weniger direktes Licht." },
              { t: "Ein dunkleres Dach wählen.", ok: false, warum: "Die Dachfarbe ändert nichts am Schatten." },
              { t: "Nichts: Im Winter gibt es keinen Schatten.", ok: false, warum: "Im Winter steht die Sonne tief und der Schatten ist am längsten." }
            ],
            erklaerung: "Die Länge des Schattens hängt von der Höhe des Hindernisses und vom Sonnenstand ab. Abstand und Höhe kann der Entwurf beeinflussen." }
        ]
      },
      {
        id: "Ar5", titel: "Fest, brauchbar, schön", dauer: "ca. 15 Min.", quelle: "nach Vitruv, Zehn Bücher über Architektur, Buch I, Kap. 3 (Festigkeit, Zweckmäßigkeit, Anmut; drei Gruppen von Bauten); in eigenen Worten",
        lernziel: "Die drei Anforderungen Vitruvs auf Beispiele anwenden.",
        schritte: [
          { typ: "text", titel: "Drei Eigenschaften", absaetze: [
            "Vitruv, ein römischer Baumeister, forderte von jedem Bau drei Eigenschaften: Festigkeit (der Bau steht sicher, auf festem Untergrund und aus sorgfältig gewählten Baustoffen), Zweckmäßigkeit (die Räume sind fehlerfrei angeordnet und behindern die Nutzung nicht) und Anmut (das Bauwerk sieht gefällig aus und seine Teile stehen in stimmigen Verhältnissen).",
            "Er ordnete die Bauten außerdem drei Gruppen zu: Verteidigung (Mauern, Türme, Tore), Gottesverehrung (Heiligtümer) und allgemeiner Nutzen (Häfen, Marktplätze, Säulenhallen, Bäder, Theater)."] },
          { typ: "rechnen", frage: "Wie viele Prüffragen ergibt es, wenn man jede der drei Gruppen auf jede der drei Eigenschaften prüft?",
            felder: [{ label: "Prüffragen", loesung: 9, tol: 0 }],
            erklaerung: "3 Gruppen · 3 Eigenschaften = 9 Prüffragen." },
          { typ: "zuordnen", frage: "Ordne jede Beobachtung der Eigenschaft zu.",
            paare: [
              { links: "Das Fundament reicht bis auf festen Untergrund.", rechts: "Festigkeit" },
              { links: "Die Räume sind so angeordnet, dass nichts die Benutzung behindert.", rechts: "Zweckmäßigkeit" },
              { links: "Das Gebäude hat ein angenehmes Aussehen und stimmige Proportionen.", rechts: "Anmut" }
            ],
            erklaerung: "Festigkeit betrifft Boden und Baustoff, Zweckmäßigkeit die Nutzung, Anmut das Aussehen." },
          { typ: "wahl", frage: "Zu welcher der drei Gruppen von Bauten gehört ein Marktplatz?",
            optionen: [
              { t: "Zum allgemeinen Nutzen.", ok: true },
              { t: "Zur Verteidigung.", ok: false, warum: "Zur Verteidigung zählen Mauern, Türme und Tore." },
              { t: "Zur Gottesverehrung.", ok: false, warum: "Dazu zählen Heiligtümer und heilige Gebäude." }
            ],
            erklaerung: "Vitruv nennt Häfen, Marktplätze, Säulenhallen, Bäder und Theater als Anlagen, die allen dienen." }
        ]
      }
    ],
    bonus: [{ id: "Ar6", titel: "Fensterfläche und Raumtiefe (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Diplomstudiengang Architektur (Studienordnung vom 25. Mai 2021). Es ist ein Diplom, kein Bachelor und kein Master.",
      punkte: [
        "Aufbau: elf Semester. Orientierungsjahr (zehn Pflichtmodule, 60 Punkte), Grundfachstudium (120 Punkte), Praxissemester (30 Punkte), Hauptstudium (90 Punkte) und die Diplomarbeit. Das achte Semester ist ein Mobilitätsfenster, dazu gibt es ein Doppeldiplom mit Straßburg. Studienbeginn nur im Wintersemester.",
        "Das Orientierungsjahr soll es ermöglichen, die Studienentscheidung zu überprüfen. Module: Grundlagen des Entwerfens (10 Punkte), Grundlagen der Baukonstruktion (10), Grundlagen der Tragwerksplanung, Architekturwissenschaftliches Propädeutikum (mit zwei Wochen Praktikum), Geschichte des westlichen Bauens vor 1800, Darstellende Geometrie und CAD, Gestaltungslehre, Darstellungslehre, Kleiner Entwurf Hochbau und Räumliches Gestalten (je 5 Punkte).",
        "Viel Zeit im Studium geht in Übungen und Konsultationen, in denen Entwürfe vorgestellt und kritisiert werden.",
        "Im Hauptstudium bildet das Entwerfen den größten Anteil; dazu Städtebau, Planungs- und Baurecht, Geschichte und Theorie.",
        "Das Fach hat rund 40.527 Studierende, davon 61 % Frauen und 17 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Rechnung: 1 Leistungspunkt steht für 30 Stunden, also 900 Stunden je Semester (Studienordnung Architektur, TU Dresden 2021)."
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Elf Semester, ein Diplom.", "Darin ein Praxissemester mit 30 Punkten und das Semester der Diplomarbeit."],
        ["Das Orientierungsjahr prüft die Studienentscheidung.", "Beispiel TU Dresden: zehn Pflichtmodule (60 Punkte) sollen die Studienentscheidung prüfen."],
        ["Du erläuterst deinen Entwurf vor Prüfenden.", "In der Entwurfsprüfung erläuterst du deinen Entwurf mündlich anhand gedruckter Pläne, danach folgen Rückfragen und eine offene Diskussion. Mitunter sind zwei oder mehr Prüfende beteiligt. (Beispiele aus Entwurfsmodulen deutscher Hochschulen; duz Magazin 01/2019)"],
        ["Der Titel ist noch nicht der Beruf.", "Die selbstständige Praxis ist nach der Studienordnung erst nach der erforderlichen Berufstätigkeit und den weiteren Voraussetzungen der Architektenkammern möglich."],
        ["Das Gehalt liegt unter dem Durchschnitt.", "In der Gruppe Bau und Architektur lag das mittlere Bruttomonatsentgelt auf Expertenniveau 2025 bei 5.853 Euro im Westen und 5.172 Euro im Osten, bei allen Experten bei 6.725 und 5.852 Euro (Gruppe Bau und Architektur)."],
        ["Abbruch: 14,6 % früh in den Ingenieurwissenschaften.", "Früher Abbruch im Bachelor (innerhalb von drei Semestern): 14,6 % in der Fächergruppe Ingenieurwissenschaften (Statistisches Bundesamt, Studienjahr 2021). Die Gruppe umfasst viele Fächer."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Studienordnung nennt Architektur- und Planungsbüros, die öffentliche Verwaltung, Bau- und Planungsabteilungen von Unternehmen, Lehre und Forschung, die Bauindustrie und die Architekturpublizistik; außerdem den Vorbereitungsdienst des höheren technischen Verwaltungsdiensts (Hochbau, mit der Vertiefung Städtebau auch Städtebau).",
        "Die Bundesagentur führt Architekt/in, Innenarchitekt/in, Landschaftsarchitekt/in und Stadt- und Regionalplaner/in als Studienberufe im Feld Bau, Architektur, Vermessung.",
        "Arbeitsmarkt (Gruppe, VDI-Ingenieurmonitor 2025/II): In den Ingenieurberufen Bau, Vermessung, Gebäudetechnik und Architektur gab es im 2. Quartal 2025 durchschnittlich 34.540 offene Stellen, 314 je 100 Arbeitslose."
      ],
      zahlen: [
        ["40.527", "Studierende im Fach Architektur (Wintersemester 2025/26)"],
        ["11", "Semester Regelstudienzeit im Diplomstudiengang Architektur, TU Dresden"],
        ["5.853 €", "mittleres Bruttoentgelt Experten, Gruppe Bau und Architektur, West (2025)"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Architektur, TU Dresden (2021), §§ 2, 4, 6, 7; Bundesagentur für Arbeit, Berufe im Überblick (2025) und Blickpunkt Arbeitsmarkt Akademiker; VDI-Ingenieurmonitor 2025/II. Gehalts- und Stellenzahlen gelten für Gruppen."
    }
  };

  window.FAECHER = window.FAECHER.concat([GES, ARC]);

  var REIHE = ["bwl", "informatik", "medizin", "psychologie", "jura", "sozialearbeit", "maschinenbau", "philosophie", "wirtschaftsinformatik", "elektrotechnik", "germanistik", "bauingenieur", "biologie", "erziehung", "anglistik", "mathematik", "gesundheit", "physik", "architektur", "chemie", "geschichte", "sport", "vwl", "geografie"];
  window.FAECHER.sort(function (a, b) { return REIHE.indexOf(a.id) - REIHE.indexOf(b.id); });
})();
