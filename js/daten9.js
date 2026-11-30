/* Inhalte Schnupperstudium, Teil 9: Geschichte (zwanzigstes Fach), nur App_Match.
   Quellen: [Q] belegt in books/geschichte, [E] eigene Formulierung (stoff.md Abschnitt 26).
   Texte, Briefe und Zahlen der Beispiele sind konstruiert, außer den ausdrücklich genannten Angaben aus Herodot, Brandt und Clark.
   Keine Deutung einer Seite in einer politischen Streitfrage. KI-Prüfung 2026-11-11, Fachleute-Check offen (E6). */
(function () {
  "use strict";

  var GESCHICHTE = {
    id: "geschichte", name: "Geschichte", farbe: "#8a5a34", symbol: "", aktiv: true,
    symbolSvg: '<path d="M5 20V9l7-5 7 5v11"/><path d="M3 20h18"/><path d="M9 20v-6h6v6"/><path d="M9 11h6"/>',
    dozent: "Herr Ranke-Voss",
    hinweis: "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Beispiele (Briefe, Stadt, Zahlen) sind konstruiert.",
    kurz: "Spuren der Vergangenheit prüfen und daraus Antworten begründen.",
    arbeitsweise: {
      titel: "Wie Geschichte arbeitet",
      absaetze: [
        "Das Studium soll befähigen, historische Fragestellungen und Probleme mit wissenschaftlichen Methoden zu erkennen, zu formulieren, sachgerecht und kritisch zu analysieren und alternative Rekonstruktionen abzuwägen (Studienordnung der TU Dresden, 2023). Es hat zwei Hälften: Vormoderne (Alte Geschichte, Mittelalter, Frühe Neuzeit) und Moderne.",
        "Die Methode heißt quellenkritisch. Eine Quelle ist nicht Quelle, weil sie „etwas Quellenhaftes an sich hat“, sondern weil Historikerinnen und Historiker sie nutzen, um Aussagen über die Vergangenheit zu machen. Drei Fragen bilden den Kern:"
      ],
      punkte: [
        "Echtheit: Ist die Quelle das, was sie zu sein vorgibt (Autor, Zeit, Herkunft)?",
        "Richtigkeit: Stimmt sie mit anderen Quellen und dem Zusammenhang überein?",
        "Früheres und Späteres: Wie sah sie ursprünglich aus, und wie wurde sie überliefert?",
        "Dazu das „Vetorecht der Quellen“: Eine geprüfte Quelle darf nicht übergangen werden, wenn sie einer Aussage widerspricht."
      ],
      fussnote: "Quellen: Studienordnung Geschichte (Erstes Hauptfach, Kombi-Bachelor GKS), TU Dresden (2023); Haas, Geschichtswissenschaft; Jordan, Theorien und Methoden der Geschichtswissenschaft. In eigenen Worten zusammengefasst."
    },
    stationen: [
      {
        id: "Gs1", titel: "Quelle prüfen", dauer: "ca. 15 Min.", quelle: "nach Jordan, Theorien und Methoden (Echtheit, Richtigkeit, Früheres und Späteres) und Haas, Geschichtswissenschaft; Fälle konstruiert",
        lernziel: "Die drei Prüffragen der Quellenkritik anwenden.",
        schritte: [
          { typ: "text", titel: "Drei Prüffragen", absaetze: [
            "Wer eine Quelle benutzt, prüft zuerst, ob man ihr trauen kann. Drei Fragen helfen: Echtheit (ist sie echt?), Richtigkeit (stimmt der Inhalt?) und Früheres und Späteres (wie war sie ursprünglich, wie kam sie zu uns?).",
            "Drei konstruierte Fälle:"] },
          { typ: "einteilen", frage: "Welche Prüffrage hilft in welchem Fall am meisten?",
            kategorien: ["Echtheit", "Richtigkeit", "Früheres und Späteres"],
            items: [
              { t: "Ein Brief ist auf 1752 datiert, trägt aber das Wasserzeichen einer Papiermühle, die erst 1790 gegründet wurde.", k: 0 },
              { t: "Ein Brief meldet eine Messe im Juli, das Ratsprotokoll nennt den Mai.", k: 1 },
              { t: "Eine Chronik ist nur in einer Abschrift aus dem 17. Jahrhundert erhalten, der Schreiber hat Stellen geglättet.", k: 2 }
            ],
            hinweis: "Papier kann nicht älter benutzt werden, als es hergestellt wird. Zwei Quellen nennen verschiedene Monate. Eine Abschrift ist nicht das Original.",
            erklaerung: "Das Wasserzeichen stellt die Echtheit in Frage (der Brief kann so nicht entstanden sein). Die Monate widersprechen sich: Richtigkeit. Bei der Abschrift fragt man, was der Schreiber verändert hat: Früheres und Späteres." },
          { typ: "wahl", frage: "Ein Erbvertrag hält fest, wem ein Gut zusteht. Was beachtest du zuerst?",
            optionen: [
              { t: "Die Urkunde wurde mit Absicht verfasst, um einen Anspruch zu belegen. Sie ist keine neutrale Beschreibung.", ok: true },
              { t: "Sie ist wahr, weil sie amtlich aussieht.", ok: false, warum: "Auch amtlich aussehende Urkunden dienen den Interessen derer, die sie schreiben ließen. Echtheit allein heißt nicht, dass alles stimmt." },
              { t: "Sie ist wertlos, weil sie parteiisch ist.", ok: false, warum: "Parteilichkeit macht eine Quelle nicht wertlos. Man muss nur wissen, was sie zeigen soll." }
            ],
            erklaerung: "Quellen zeigen vor allem, was jemand festhalten, belegen oder erreichen wollte. Gerade Urkunden entstanden oft, um einen Rechtsanspruch zu sichern." }
        ]
      },
      {
        id: "Gs2", titel: "Herodot nachgerechnet", dauer: "ca. 20 Min.", quelle: "Herodot, Historien (gemeinfrei, in eigenen Worten nach der Tusculum-Ausgabe): I 1–5 (Perser und Phönizier) und II 142 (341 Menschenalter); Rechnung eigen",
        lernziel: "Zahlen im Text nachprüfen und unterscheiden, wer etwas berichtet.",
        schritte: [
          { typ: "text", titel: "Der Text", absaetze: [
            "Herodot (5. Jahrhundert v. Chr.) berichtet von Ägypten: Die Priester zählten bis zu ihrem Oberpriester 341 Menschenalter. Drei Menschenalter rechnet er zu 100 Jahren. Er schreibt: 300 Menschenalter sind 10.000 Jahre, die übrigen 41 Menschenalter sind 1.340 Jahre, zusammen 11.340 Jahre.",
            "Wir rechnen seine Rechnung nach."] },
          { typ: "rechnen", frage: "Wie viele Jahre sind 341 Menschenalter bei drei Menschenaltern pro 100 Jahre (auf ganze Jahre gerundet)? Um wie viele Jahre weicht das von Herodots Summe 11.340 ab? Und wie lang ist ein Menschenalter in dieser Rechnung (eine Stelle)?",
            hinweis: "341 geteilt durch 3 mal 100. Abweichung: Ergebnis minus 11.340. Ein Menschenalter: 100 durch 3.",
            felder: [
              { label: "341 Menschenalter", einheit: "Jahre", loesung: 11367, tol: 1 },
              { label: "Abweichung von 11.340", einheit: "Jahre", loesung: 27, tol: 1 },
              { label: "Ein Menschenalter", einheit: "Jahre", loesung: 33.3, tol: 0.1 }
            ],
            erklaerung: "341 : 3 · 100 ≈ 11.366,7, also 11.367 Jahre. Herodots Summe liegt um etwa 27 Jahre darunter (41 Menschenalter wären 1.366,7 Jahre, er schreibt 1.340). 100 : 3 ≈ 33,3 Jahre. Das ist nur eine Nachrechnung der überlieferten Zahlen und kein Urteil über ägyptische Geschichte." },
          { typ: "wahl", frage: "Wem verdankt Herodot die Zahl von 341 Menschenaltern?",
            optionen: [
              { t: "Dem Bericht der ägyptischen Priester: Er gibt eine fremde Aussage wieder, keine eigene Beobachtung.", ok: true },
              { t: "Eigener Zählung in Archiven.", ok: false, warum: "Er sagt selbst, dass er den Priestern folgt. Eigene Archivzählung nennt er nicht." },
              { t: "Einem Urkundenfund in Griechenland.", ok: false, warum: "Das steht nicht im Text." }
            ],
            erklaerung: "Bei jeder Zahl in einer Quelle fragt man: Wer sagt das, und woher weiß er es? Hier sind es die Priester, die Herodot zitiert." },
          { typ: "wahl", frage: "Zu Beginn seines Werks erzählt Herodot, Perser und Phönizier berichteten verschieden über den Raub der Io. Was tut er?",
            optionen: [
              { t: "Er gibt beide Berichte wieder, entscheidet nicht darüber und legt sich nur bei dem fest, was er selbst sicher weiß.", ok: true },
              { t: "Er verwirft beide Berichte als erfunden.", ok: false, warum: "Er gibt sie ausdrücklich weiter. Er verwirft sie nicht." },
              { t: "Er übernimmt nur den Bericht der Perser.", ok: false, warum: "Er nennt die Version der Perser und die der Phönizier nebeneinander." }
            ],
            erklaerung: "Das ist ein früher Umgang mit widersprüchlichen Quellen: berichten, wer was sagt, und das eigene Wissen davon trennen." }
        ]
      },
      {
        id: "Gs3", titel: "Wer gibt die Akten heraus?", dauer: "ca. 10 Min.", quelle: "nach Clark, Die Schlafwandler, Einleitung (Die Große Politik der Europäischen Kabinette: 57 Bände, 15.889 Dokumente, 300 Themenfelder); Rechnung eigen",
        lernziel: "Erkennen, dass Quellenausgaben eine Auswahl mit Absicht sein können.",
        schritte: [
          { typ: "text", titel: "Eine Aktenedition", absaetze: [
            "Nach dem Ersten Weltkrieg gab das Auswärtige Amt eine große Aktensammlung heraus, „Die Große Politik der Europäischen Kabinette“: 57 Bände mit 15.889 Dokumenten in 300 Themenfeldern. Der Historiker Christopher Clark nennt in seinem Buch ihre Entstehung als Beispiel dafür, wie Editionen genutzt wurden.",
            "Zuerst ein wenig Rechnen."] },
          { typ: "rechnen", frage: "Wie viele Dokumente sind es im Durchschnitt je Band und je Themenfeld (auf ganze Zahlen gerundet)?",
            felder: [
              { label: "Je Band", loesung: 279, tol: 1 },
              { label: "Je Themenfeld", loesung: 53, tol: 1 }
            ],
            erklaerung: "15.889 : 57 ≈ 278,8, also 279. 15.889 : 300 ≈ 53,0." },
          { typ: "wahl", frage: "Warum durfte man eine solche Sammlung nicht einfach als neutrale Auswahl lesen?",
            optionen: [
              { t: "Nach Clark hatten die meisten Editionen der Zwischenkriegszeit eine apologetische Tendenz: Sie sollten die eigene Seite verteidigen, die deutsche wollte die Kriegsschuld-These des Versailler Vertrags widerlegen.", ok: true },
              { t: "Sie war vollständig und deshalb neutral.", ok: false, warum: "Viele Dokumente heißt nicht neutral. Wichtig ist, nach welchem Plan ausgewählt wurde." },
              { t: "Sie war gefälscht.", ok: false, warum: "Von Fälschung ist keine Rede. Die Frage ist die Auswahl und die Absicht." }
            ],
            erklaerung: "Auch große, echte Quellensammlungen sind gemacht worden, von jemandem, mit einem Zweck. Historikerinnen und Historiker fragen deshalb bei jeder Edition: Wer hat ausgewählt und warum?" }
        ]
      },
      {
        id: "Gs4", titel: "Kalender umrechnen", dauer: "ca. 20 Min.", quelle: "nach Brandt, Werkzeug des Historikers, Kapitel Zeitrechnung (julianischer und gregorianischer Kalender; Reformen 1582, 1700, 1752, 1753, 1918); Rechnung und Beispiel eigen",
        lernziel: "Schaltregeln und Kalenderreformen rechnen. Diese Station ist absichtlich zäh.",
        schritte: [
          { typ: "text", titel: "Warum zäh?", absaetze: [
            "Der julianische Kalender rechnet das Jahr mit 365 Tagen und 6 Stunden. Das ist reichlich elf Minuten länger als das Sonnenjahr: Nach 128 Jahren macht das einen Tag. Papst Gregor XIII. verbesserte den Kalender 1582, indem 10 Tage ausfielen und drei von vier Jahrhundertjahren keine Schaltjahre mehr sind.",
            "Protestantische Länder wechselten meist später: Teile des Reichs um 1700, England 1752, Schweden 1753, Russland erst im Februar 1918.",
            "Du rechnest sechs Schritte. Das ist mühsam und soll es sein: Wer Daten vergleicht, muss den Kalender kennen."] },
          { typ: "rechnen", frage: "Wie viele Minuten pro Jahr ist das julianische Jahr zu lang (ein Tag = 1.440 Minuten, nach 128 Jahren ein Tag, zwei Stellen)? Wie viele Schaltjahre hat ein Zeitraum von 400 Jahren im gregorianischen Kalender (jedes vierte Jahr, aber drei der vier Jahrhundertjahre fallen aus)? Wie viele Tage hat dieser Zeitraum?",
            hinweis: "1.440 durch 128. 100 vierte Jahre minus 3 ausgefallene. 400 mal 365 plus Schalttage.",
            felder: [
              { label: "Zu lang pro Jahr", einheit: "Minuten", loesung: 11.25, tol: 0.05 },
              { label: "Schaltjahre in 400 Jahren", loesung: 97, tol: 0 },
              { label: "Tage in 400 Jahren", loesung: 146097, tol: 0 }
            ],
            erklaerung: "1.440 : 128 = 11,25 Minuten. 100 − 3 = 97 Schaltjahre. 400 · 365 + 97 = 146.097 Tage, im Mittel 365,2425 Tage je Jahr." },
          { typ: "rechnen", frage: "Als Russland im Februar 1918 wechselte, wie viele Tage lagen zwischen beiden Kalendern (1582 waren es 10 Tage; die Jahre 1700, 1800 und 1900 sind julianisch Schaltjahre, gregorianisch nicht)? Und: Ein Brief aus London trägt das Datum „5. März 1750“ im alten Stil. England wechselte erst 1752, der Abstand betrug damals 11 Tage. Welchen Tag im März zeigt der neue Stil?",
            hinweis: "10 plus 1 für jedes der drei Jahre. Für das Briefdatum: 5 plus 11.",
            felder: [
              { label: "Abstand 1918", einheit: "Tage", loesung: 13, tol: 0 },
              { label: "Neuer Stil: Tag im März", loesung: 16, tol: 0 }
            ],
            erklaerung: "10 + 3 = 13 Tage. Der 5. März 1750 alten Stils entspricht dem 16. März neuen Stils." },
          { typ: "wahl", frage: "Warum muss man bei Daten zwischen 1582 und 1700 immer prüfen, welcher Stil gemeint ist?",
            optionen: [
              { t: "Katholische und protestantische Länder wechselten zu verschiedenen Zeiten, dasselbe Datum bezeichnet dann verschiedene Tage.", ok: true },
              { t: "Weil es vor 1700 noch keinen Kalender gab.", ok: false, warum: "Es gab den julianischen Kalender. Er unterschied sich nur vom neuen." },
              { t: "Weil im 17. Jahrhundert alle Monate 30 Tage hatten.", ok: false, warum: "Das stimmt nicht und hat mit dem Kalenderstreit nichts zu tun." }
            ],
            erklaerung: "Briefe zwischen einem katholischen und einem protestantischen Land konnten zehn Tage Unterschied im Datum haben. Historikerinnen und Historiker schreiben deshalb oft „a. St.“ (alter Stil) oder „n. St.“ (neuer Stil) dazu." }
        ]
      },
      {
        id: "Gs5", titel: "Frage und Veto", dauer: "ca. 15 Min.", quelle: "nach Haas, Geschichtswissenschaft (leitende Fragestellung; Vetorecht der Quellen nach Koselleck); Beispiele konstruiert",
        lernziel: "Gute historische Fragen stellen und wissen, was man mit einer Quelle tut, die der eigenen Hypothese widerspricht.",
        schritte: [
          { typ: "text", titel: "Fragen stellen", absaetze: [
            "Reine Was-, Wann-, Wer- und Wo-Fragen sind keine leitenden Fragestellungen. Eine leitende Fragestellung fragt nach einem „Warum“ oder „in welcher Konstellation“ und enthält eine Hypothese, die man prüfen kann.",
            "Beispiele zur konstruierten Stadt Musterstadt:"] },
          { typ: "einteilen", frage: "Welche Fragen sind einfach, welche leitend?",
            kategorien: ["Einfache Frage", "Leitende Fragestellung"],
            items: [
              { t: "Wann wurde das Rathaus gebaut?", k: 0 },
              { t: "Warum wuchs Musterstadt zwischen 1850 und 1900 auf das Dreifache?", k: 1 },
              { t: "Wer war 1850 Bürgermeister?", k: 0 },
              { t: "In welcher Konstellation setzten die Weber 1890 einen Streik durch?", k: 1 }
            ],
            hinweis: "Wann und Wer lassen sich mit einer Angabe beantworten. Warum und „in welcher Konstellation“ verlangen eine Erklärung.",
            erklaerung: "Die leitenden Fragen sind die, auf die man eine begründete Antwort suchen muss. Die einfachen sind nützlich, aber sie sind nur Nachschlagen." },
          { typ: "wahl", frage: "Deine Hypothese lautet „1890 haben alle Weber von Musterstadt gestreikt“. Eine echte, geprüfte Quelle zeigt, dass die Weber der Fabrik B durcharbeiteten. Was tust du?",
            optionen: [
              { t: "Die Hypothese verfeinern oder ändern, zum Beispiel „die Weber der Fabrik A streikten“.", ok: true },
              { t: "Die Quelle weglassen.", ok: false, warum: "Eine geprüfte Quelle darf man nicht einfach übergehen." },
              { t: "Die Hypothese unverändert lassen und die Quelle „Ausnahme“ nennen.", ok: false, warum: "Dann wäre die Hypothese nicht mehr überprüfbar. Eine Ausnahme widerlegt hier „alle“." },
              { t: "Das Thema wechseln.", ok: false, warum: "Das wäre kein Umgang mit dem Widerspruch, sondern ein Ausweichen." }
            ],
            erklaerung: "Das ist das „Vetorecht der Quellen“: Eine Aussage über die Vergangenheit darf einer Quelle nicht widersprechen, die die Quellenkritik bestanden hat. Der Widerspruch zwingt zu genauerer Fassung. So wird die Aussage besser." }
        ]
      }
    ],
    bonus: [{ id: "Gs6", titel: "Eine Urkunde ordnen (Bonus, später)" }],
    alltag: {
      titel: "Alltag im ersten Studienjahr",
      beispiel: "Beispiel: TU Dresden, Erstes Hauptfach Geschichte im Kombi-Bachelor Geistes-, Kultur- und Sozialwissenschaften (Studienordnung vom 28. August 2023). Es ist kein Ein-Fach-Bachelor und kein Lehramt.",
      punkte: [
        "Aufbau: sechs Semester, 180 Leistungspunkte. Davon liefert Geschichte 110, das zweite Hauptfach 70. Das 5. Semester ist Mobilitätsfenster. Vorkenntnisse: Geschichte auf Abiturniveau.",
        "Im 1. Semester stehen laut Plan 15 Punkte aus Geschichte: das Einführungsmodul „Disziplinen und Arbeitstechniken“ (10 Punkte, nur im Wintersemester; Vorlesung, Proseminar, Tutorium und Arbeitskreis, 6 Wochenstunden; Prüfung als Portfolio mit 150 Stunden) und „Epochale Orientierung: Alte und Mittelalterliche Geschichte“ (5 Punkte, 4 Stunden Vorlesung, Klausur 90 Minuten).",
        "Im Sommer folgen „Konzepte, historische Methode und Quellenarbeit“ (10 Punkte) und „Epochale Orientierung: Neuzeit“ (5 Punkte, Klausur).",
        "Prüfungsformen im ganzen Studium: Portfolios, drei Klausuren zu je 90 Minuten, vier Hausarbeiten zu je 75 Stunden und zwei Sprachklausuren. Hausarbeiten und Portfolios überwiegen.",
        "Pflicht sind eine Fremdsprache (Latein oder eine andere, 10 Punkte über zwei Semester) und ein Berufspraktikum von 240 Stunden (30 Arbeitstage bei acht Stunden am Tag).",
        "Das Fach hat rund 29.999 Studierende, davon 44 % Frauen und 8 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
      ],
      wochenlast: "Rechnung: 1 Leistungspunkt steht für 30 Stunden. 15 Punkte je Semester im Fach 1 sind 450 Stunden, mit dem zweiten Fach (15 Punkte) 900 Stunden je Semester (Studienordnung Geschichte, TU Dresden 2023; eigene Rechnung)."
    },
    zaeh: {
      titel: "Das Unbequeme",
      punkte: [
        ["Es ist ein Kombi-Studium.", "In Dresden studiert man Geschichte als Erstes Hauptfach neben einem zweiten Fach (110 plus 70 Leistungspunkte). Wer „nur Geschichte“ will, muss die Ordnung des Standorts prüfen."],
        ["Methode statt Daten.", "Beide Einführungsmodule tragen die Methode im Titel. Das Prüfen von Quellen ist der Kern, nicht das Auswendiglernen von Jahreszahlen."],
        ["Viel Schreiben.", "Portfolios mit 150 Stunden im 1. Studienjahr, vier Hausarbeiten mit je 75 Stunden, dazu Klausuren in den Epochenmodulen."],
        ["Fremdsprache und Praktikum sind Pflicht.", "10 Leistungspunkte Latein oder eine andere Fremdsprache mit zwei Klausuren, dazu ein Pflichtpraktikum von 240 Stunden."],
        ["Das Berufsbild ist eng.", "Die Bundesagentur zählte 2025 nur 240 gemeldete Stellen für Historikerinnen und Historiker sowie Archäologinnen und Archäologen. Für alle Geisteswissenschaften lag die berufsspezifische Arbeitslosenquote bei 25,5 %, die studienfachspezifische bei 4,8 %, weil viele in andere Felder wechseln (Geisteswissenschaften insgesamt)."],
        ["Abbruch: 49 % im Uni-Bachelor Geisteswissenschaften/Sport.", "Früher Abbruch im Bachelor: etwa 17 % in der Fächergruppe Geisteswissenschaften (Statistisches Bundesamt). Das DZHW schätzt für Geisteswissenschaften/Sport 49 % ohne Abschluss (Absolventenjahr 2020, nur Deutsche)."]
      ]
    },
    berufswege: {
      titel: "Wohin kann das führen?",
      punkte: [
        "Die Studienordnung nennt Archive, Museen und weitere Kultureinrichtungen, Vereine, Geschichtsagenturen, Medienanstalten und -unternehmen sowie ein weiterführendes Masterstudium.",
        "Die Bundesagentur führt Historiker/in als Studienberuf im Feld Gesellschafts-, Geisteswissenschaften.",
        "Arbeitsmarkt der Geisteswissenschaften insgesamt (Gruppe, 2025): 452.000 Erwerbstätige mit geisteswissenschaftlichem Abschluss, davon nur knapp ein Drittel in typischen Branchen wie Bildung, öffentlicher Verwaltung, Medien, Übersetzung oder Kunst und Kultur. Der Rest arbeitet in weiteren Branchen.",
        "Das Einkommen abhängig Beschäftigter in Geisteswissenschaften und Kunst lag netto im Mittel bei 3.277 Euro im Monat, bei allen Beschäftigten mit Hochschulabschluss bei 4.141 Euro (Mikrozensus 2025). Für Geschichte allein liegt keine Gehaltszahl vor."
      ],
      zahlen: [
        ["29.999", "Studierende im Fach Geschichte (Wintersemester 2025/26)"],
        ["240", "gemeldete Stellen für Historiker/innen und Archäolog/innen (BA, 2025)"],
        ["25,5 %", "berufsspezifische Arbeitslosenquote Geisteswissenschaften (Gruppe)"]
      ],
      zahlenQuelle: "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Geschichte, TU Dresden (2023), § 2; Bundesagentur für Arbeit, Berufe im Überblick (Ausgabe 2025) und Blickpunkt Arbeitsmarkt Akademiker, Kapitel 2.11 (Erstergebnis 2025). Die Gehalts- und Quotenzahlen gelten für die Gruppe Geisteswissenschaften."
    }
  };

  window.FAECHER = window.FAECHER.concat([GESCHICHTE]);

  var REIHE = ["bwl", "informatik", "medizin", "psychologie", "jura", "sozialearbeit", "maschinenbau", "philosophie", "wirtschaftsinformatik", "elektrotechnik", "germanistik", "biologie", "erziehung", "mathematik", "physik", "chemie", "geschichte", "sport", "vwl", "geografie"];
  window.FAECHER.sort(function (a, b) { return REIHE.indexOf(a.id) - REIHE.indexOf(b.id); });
})();
