/* Inhalte Schnupperstudium. Ein Fach = ein Eintrag. Weitere Fächer: neuen Eintrag in FAECHER ergänzen (E5).
   Quellen: [Q] belegt im Ordner books/, [E] eigene Formulierung. KI-Prüfung 2026-11-09, Fachleute-Check offen (E6). */
window.KI_HINWEIS = "Übungsfall, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Keine Rechtsberatung.";

window.FAECHER = [
{
  id: "jura", name: "Jura", farbe: "#7a4b1e", symbol: "§", aktiv: true,
  dozent: "Frau Lindner",
  kurz: "Einen Fall unter eine Regel bringen und Schritt für Schritt begründen.",
  arbeitsweise: {
    titel: "Wie Jura arbeitet",
    absaetze: [
      "Jura heißt: einen Fall unter eine Regel bringen und das Schritt für Schritt begründen. Nicht Meinung, sondern Prüfung.",
      "Das Werkzeug dafür ist der Gutachtenstil. Er hat vier Schritte. Du wirst sie gleich selbst benutzen."
    ],
    tabelle: [
      ["Obersatz", "Die Frage als Behauptung stellen", "„könnte“, „möglicherweise“"],
      ["Definition", "Das Merkmal der Vorschrift erklären", "„ist“, „liegt vor, wenn“"],
      ["Subsumtion", "Den Sachverhalt neben die Definition halten", "„hier“, „denn“"],
      ["Ergebnis", "Die Frage des Obersatzes beantworten", "„somit“, „damit“"]
    ],
    fussnote: "Dazu die Anspruchsfrage: Wer will was von wem woraus? Quelle: Anleitung zum Gutachtenstil der FernUni Hagen; Ausarbeitung eigene Formulierung."
  },
  stationen: [
  {
    id: "J1", titel: "Das Fahrrad auf dem Flohmarkt", dauer: "ca. 10 Min.", quelle: "E",
    lernziel: "Angebot und Annahme erkennen. Ein Preisschild ist nur eine Einladung.",
    schritte: [
      { typ: "text", titel: "Der Fall", absaetze: [
        "Lena (25) steht am Flohmarktstand von Tom (30). Auf dem Fahrrad klebt ein Zettel „80 €“.",
        "Lena sagt: „Das nehme ich für 80 €.“ Tom antwortet: „Abgemacht.“ Später verlangt Lena das Fahrrad. Tom will es jetzt nicht mehr hergeben."] },
      { typ: "vermutung", frage: "Was glaubst du: Hat Lena einen Anspruch auf das Fahrrad?",
        optionen: ["Ja, die beiden haben sich geeinigt", "Nein, Tom darf es sich anders überlegen", "Kommt darauf an, ob sie schon bezahlt hat"],
        aufloesung: "Jede Vermutung ist willkommen. Gleich siehst du, wie Juristen daran arbeiten." },
      { typ: "text", titel: "Wer will was von wem woraus?", absaetze: [
        "Wer: Lena. Was: das Fahrrad. Von wem: von Tom. Woraus: § 433 Abs. 1 Satz 1 BGB, der Kaufvertrag.",
        "Ein Vertrag entsteht aus zwei übereinstimmenden Willenserklärungen: Angebot und Annahme."] },
      { typ: "ordnen", frage: "Bring die vier Bausteine des Gutachtens in die richtige Reihenfolge. Tippe sie nacheinander an.",
        bausteine: [
          { rolle: "Obersatz", t: "Lena könnte gegen Tom einen Anspruch auf Übergabe des Fahrrads aus § 433 Abs. 1 Satz 1 BGB haben. Dazu müsste ein Kaufvertrag bestehen." },
          { rolle: "Definition", t: "Ein Kaufvertrag entsteht durch zwei übereinstimmende Willenserklärungen, Angebot und Annahme. Ein Angebot ist so bestimmt, dass die andere Seite einfach mit „Ja“ annehmen kann." },
          { rolle: "Subsumtion", t: "Lena nennt Ware und Preis („Das nehme ich für 80 €“), Tom stimmt mit „Abgemacht“ ohne Einschränkung zu. Der Zettel am Rad war nur eine Einladung, ein Angebot abzugeben." },
          { rolle: "Ergebnis", t: "Somit ist ein Kaufvertrag zustande gekommen und Lena hat den Anspruch. Dass Tom es sich anders überlegt hat, ändert daran nichts." }
        ],
        hinweis: "Beginne mit der Frage, die du prüfst. Das Ergebnis steht ganz am Ende.",
        erklaerung: "So hättest du es auch schreiben können: Frage als Behauptung, dann erklären, was ein Vertrag ist, dann den Fall danebenhalten, dann antworten. Überraschend: Das Preisschild ist kein Angebot, sondern nur eine Einladung zum Angebot (übliche Lehrmeinung, im Streitfall gibt es Gegenstimmen)." }
    ]
  },
  {
    id: "J2", titel: "Die Jacke vom Taschengeld", dauer: "ca. 10 Min.", quelle: "E",
    lernziel: "Ausnahmen kennen: Jura besteht aus Regeln mit vielen Ausnahmen.",
    schritte: [
      { typ: "text", titel: "Der Fall", absaetze: [
        "Mia (16) kauft in einem Laden eine Jacke für 80 € und zahlt bar mit Geld, das sie seit Monaten aus ihrem Taschengeld gespart hat.",
        "Ihre Eltern sind dagegen und wollen die Jacke zurückgeben. Ist der Kaufvertrag wirksam?"] },
      { typ: "vermutung", frage: "Was glaubst du: Können die Eltern den Kauf rückgängig machen?",
        optionen: ["Ja, Mia ist noch minderjährig", "Nein, sie hat ja von ihrem eigenen Geld bezahlt", "Nur wenn die Jacke schon getragen wurde"],
        aufloesung: "Beides klingt plausibel. Das Gesetz entscheidet, nicht das Gefühl." },
      { typ: "text", titel: "Die Regel und ihre Ausnahme", absaetze: [
        "Mia ist beschränkt geschäftsfähig (7 bis 17 Jahre). Für einen Kauf, der sie nicht nur begünstigt, braucht sie die Einwilligung der Eltern (§ 107 BGB). Ohne sie ist der Vertrag schwebend unwirksam: Er hängt von der Genehmigung der Eltern ab (§ 108 BGB).",
        "Aber: § 110 BGB, der „Taschengeldparagraph“. Der Vertrag ist von Anfang an wirksam, wenn der Minderjährige die Leistung mit Mitteln bewirkt, die ihm zu diesem Zweck oder zur freien Verfügung überlassen worden sind."] },
      { typ: "wahl", frage: "Welcher Satz ist die richtige Subsumtion zu § 110 BGB?",
        optionen: [
          { t: "Mia hat das Geld aus ihrem Taschengeld, das ihr die Eltern zur freien Verfügung überlassen haben, und sofort in bar bezahlt. Also ist die Leistung bewirkt und der Vertrag von Anfang an wirksam.", ok: true },
          { t: "Mia ist 16 und damit fast volljährig. Also darf sie alles kaufen, was sie will.", ok: false, warum: "Das ist keine Subsumtion, sondern eine Behauptung. Das Gesetz kennt dieses Alter nicht als Grenze, sondern prüft, woher das Geld stammt." },
          { t: "Mia ist minderjährig. Also ist jeder Vertrag, den sie ohne Eltern schließt, unwirksam.", ok: false, warum: "So pauschal stimmt das nicht. § 110 BGB nennt gerade eine Ausnahme." }
        ],
        erklaerung: "Richtig ist der erste Satz. Er hält den Sachverhalt (Taschengeld, freie Verfügung, sofort bezahlt) genau neben die Definition. Ergebnis: Die Eltern können den Kauf nicht einseitig rückgängig machen." },
      { typ: "wahl", frage: "Zum Weiterdenken: Mia hätte die Jacke auf Raten gekauft und noch nichts bezahlt. Was ändert sich?",
        optionen: [
          { t: "Nichts, § 110 BGB gilt trotzdem.", ok: false, warum: "§ 110 BGB verlangt, dass die Leistung bewirkt, also vollständig erbracht ist." },
          { t: "Der Vertrag ist schwebend unwirksam, bis die Eltern ihn genehmigen.", ok: true }
        ],
        erklaerung: "Genau: Bei Raten ist die Leistung noch nicht bewirkt. Dann kommt es auf die Genehmigung der Eltern an. Kleine Änderung im Sachverhalt, anderes Ergebnis: Das ist Jura." }
    ]
  },
  {
    id: "J3", titel: "Das „ausgeliehene“ Fahrrad", dauer: "ca. 10 Min.", quelle: "E",
    lernziel: "Jedes Merkmal muss vorliegen. „Eigentlich geklaut“ ist juristisch nicht gleich Diebstahl.",
    schritte: [
      { typ: "text", titel: "Der Fall", absaetze: [
        "Jonas (19) braucht dringend ein Fahrrad zur Bahn. Er nimmt das unabgeschlossene Rad seiner Nachbarin Sara vom Hof, fährt zum Bahnhof, fährt abends zurück und stellt es unbeschädigt wieder auf Saras Hof ab, noch am selben Tag.",
        "Sara bemerkt es und erstattet Anzeige. Hat sich Jonas wegen Diebstahls strafbar gemacht (§ 242 StGB)?"] },
      { typ: "vermutung", frage: "Was sagt dein Gerechtigkeitsgefühl?",
        optionen: ["Das ist Diebstahl, er hat ohne zu fragen genommen", "Das ist kein Diebstahl, er hat es ja zurückgebracht", "Strafbar ist es, aber ich weiß nicht als was"],
        aufloesung: "Der Jurist Rudolf von Jhering schrieb 1872 über den „Kampf ums Recht“: Gerechtigkeitsgefühl treibt an, ersetzt aber nicht die Prüfung. Probier es aus." },
      { typ: "text", titel: "Die Regel", absaetze: [
        "§ 242 StGB: Wer eine fremde bewegliche Sache einem anderen wegnimmt, in der Absicht, sie sich oder einem Dritten rechtswidrig zuzueignen, wird bestraft.",
        "Alle Merkmale müssen vorliegen. Fehlt eines, ist es kein Diebstahl. Zueignungsabsicht heißt: Man will die Sache dem Eigentümer auf Dauer entziehen und sich ihren Wert anmaßen."] },
      { typ: "abhaken", frage: "Prüfe die Merkmale. Liegt jedes vor (+) oder nicht (−)?",
        zeilen: [
          { merkmal: "fremde bewegliche Sache", hinweis: "Wem gehört das Rad? Kann man es bewegen?", loesung: "+" },
          { merkmal: "Wegnahme", hinweis: "Hat Jonas fremden Gewahrsam gebrochen und neuen begründet?", loesung: "+" },
          { merkmal: "Zueignungsabsicht", hinweis: "Wollte Jonas Sara das Rad auf Dauer entziehen?", loesung: "-" }
        ],
        erklaerung: "Jonas wollte das Rad nur kurz benutzen und zurückbringen. Er wollte Sara nicht auf Dauer enteignen. Ein Merkmal fehlt, also: kein Diebstahl." },
      { typ: "text", titel: "Und jetzt?", absaetze: [
        "Straflos ist Jonas trotzdem nicht. § 248b StGB (unbefugter Gebrauch eines Fahrzeugs) erfasst ausdrücklich auch Fahrräder. Die Tat wird aber nur auf Antrag verfolgt: Sara muss Strafantrag stellen.",
        "Merke: Das Recht fragt nicht „Ist das gemein?“, sondern „Passt jedes Merkmal?“. Das fühlt sich manchmal unbequem an. Genau das gehört zum Fach."] }
    ]
  },
  {
    id: "J7", titel: "Die Monarchin", dauer: "ca. 15 Min.", quelle: "E",
    lernziel: "Verfassung: Mehrheit ist nicht alles. Und: Nicht jede Frage hat eine einzige Antwort.",
    schritte: [
      { typ: "text", titel: "Der Fall, Teil 1", absaetze: [
        "Nach einer Wahl haben alle Parteien, die eine Monarchie wollen, zusammen mehr als zwei Drittel der Sitze im Bundestag und im Bundesrat. Sie beschließen eine Änderung des Grundgesetzes: Staatsoberhaupt soll künftig eine Königin auf Lebenszeit sein, der Titel wird vererbt.",
        "Diese Königin ernennt und entlässt die Regierung und kann Gesetze blockieren. Das Verfahren der Verfassungsänderung wird sauber nach Art. 79 Abs. 1 und 2 GG eingehalten. Darf das Grundgesetz so geändert werden?"] },
      { typ: "vermutung", frage: "Was glaubst du?",
        optionen: ["Ja, Zweidrittelmehrheit reicht", "Nein, irgendeine Grenze muss es geben", "Ich weiß es nicht"],
        aufloesung: "Alle drei sind gute Ausgangspunkte. Art. 79 Abs. 3 GG ist eine solche Grenze. Die Frage ist, was sie schützt." },
      { typ: "text", titel: "Die Schranke", absaetze: [
        "Art. 79 Abs. 3 GG, die „Ewigkeitsgarantie“: Eine Änderung ist unzulässig, wenn sie die in Art. 1 und 20 niedergelegten Grundsätze berührt.",
        "Art. 20 Abs. 2 GG: „Alle Staatsgewalt geht vom Volke aus.“ Sie wird vom Volk in Wahlen und Abstimmungen und durch besondere Organe ausgeübt."] },
      { typ: "ordnen", frage: "Bring das Gutachten in die richtige Reihenfolge.",
        bausteine: [
          { rolle: "Obersatz", t: "Das Änderungsgesetz könnte an Art. 79 Abs. 3 GG scheitern." },
          { rolle: "Formales", t: "Die formalen Voraussetzungen (Art. 79 Abs. 1 und 2 GG: Wortlaut ändern, Zweidrittelmehrheit in Bundestag und Bundesrat) sind erfüllt." },
          { rolle: "Definition", t: "Nach Art. 79 Abs. 3 GG sind die Grundsätze des Art. 20 geschützt, darunter die Volkssouveränität (Abs. 2): Alle Staatsgewalt geht vom Volke aus und wird in Wahlen von ihm legitimiert." },
          { rolle: "Subsumtion", t: "Die Königin würde durch Geburt und auf Lebenszeit bestimmt und hätte die Regierungsgewalt. Damit läge die Staatsgewalt nicht mehr beim Volk." },
          { rolle: "Ergebnis", t: "Somit berührt die Änderung das geschützte Prinzip. Sie ist trotz Zweidrittelmehrheit unzulässig." }
        ],
        hinweis: "Zuerst die Frage, dann die formalen Hürden, dann die Grenze, dann der Fall, dann die Antwort.",
        erklaerung: "So hättest du es auch schreiben können. Lernziel: Verfassung kann man ändern, aber nicht alles. Mehrheit ist nicht alles." },
      { typ: "text", titel: "Der Fall, Teil 2: eine andere Königin", absaetze: [
        "Jetzt ändern wir den Fall. Die Königin hat nur zeremonielle Aufgaben: Sie eröffnet Feste und empfängt Gäste. Regiert wird weiter von einer vom Volk gewählten Regierung, wie in manchen Ländern Europas.",
        "Darf man das Grundgesetz so ändern?"] },
      { typ: "abwaegen", frage: "Wie siehst du das? Wähle eine Seite oder bleib unentschieden.",
        seiten: [
          { id: "a", titel: "Unzulässig", text: "Das Grundgesetz hat sich für die Republik entschieden („Bundesrepublik“, Art. 20 Abs. 1 und 28 Abs. 1). Das Staatsoberhaupt ist nicht erblich und wird auf Zeit bestimmt. Diese Grundentscheidung ist durch Art. 79 Abs. 3 geschützt. Das ist die überwiegende Lehre." },
          { id: "b", titel: "Zulässig", text: "Das Volk regiert weiter, die Königin hat keine Macht. Es gibt demokratische Monarchien. Dann würde die Volkssouveränität gar nicht berührt. Das ist eine Gegenmeinung." }
        ],
        rueckmeldung: "Hier streiten Fachleute. Es gibt keine Musterantwort, nur Begründungen. Genau so sieht ein Seminar im Jurastudium oft aus. Der Meinungsstand stammt aus dem Lehrbuchwissen, nicht aus einer Quelle im Ordner; der Gegencheck durch eine Juristin oder einen Juristen steht noch aus." }
    ]
  },
  {
    id: "J8", titel: "Wählen per App", dauer: "ca. 15 Min.", quelle: "E, angelehnt an einen Fall bei Schwabe (Staatsrecht I)",
    lernziel: "Verfassungsgrundsätze unterscheiden. Technik ist nicht neutral.",
    schritte: [
      { typ: "text", titel: "Der Fall", absaetze: [
        "Jonas (19) findet es altmodisch, dass man für die Bundestagswahl ins Wahllokal gehen oder Briefwahl beantragen muss. Er schlägt vor: Jede wahlberechtigte Person soll zu Hause über eine geprüfte Website abstimmen können. Die Seite sei technisch sicher, ein Ausweis-Log-in sei vorgesehen.",
        "Wäre das mit Art. 38 Abs. 1 Satz 1 GG vereinbar?"] },
      { typ: "text", titel: "Der Wortlaut", absaetze: [
        "„Die Abgeordneten des Deutschen Bundestages werden in allgemeiner, unmittelbarer, freier, gleicher und geheimer Wahl gewählt.“ (Art. 38 Abs. 1 Satz 1 GG)",
        "Fünf Grundsätze. Zuerst: Was bedeuten sie?"] },
      { typ: "zuordnen", frage: "Ordne jedem Grundsatz seine Bedeutung zu.",
        paare: [
          { links: "allgemein", rechts: "Alle Wahlberechtigten dürfen mitwählen, niemand wird ohne Grund ausgeschlossen." },
          { links: "unmittelbar", rechts: "Die Stimme geht direkt an Kandidat oder Partei, keine Wahlleute dazwischen." },
          { links: "frei", rechts: "Die Stimmabgabe geschieht ohne Zwang und ohne unzulässigen Druck." },
          { links: "gleich", rechts: "Jede Stimme zählt gleich, Mehrfachwahl ist ausgeschlossen." },
          { links: "geheim", rechts: "Niemand erfährt, wie ich gewählt habe." }
        ],
        erklaerung: "Das sind die Bedeutungen, kurz gefasst. Jetzt zur eigentlichen Frage: Welcher Grundsatz wäre bei der Heim-Wahl in Gefahr?" },
      { typ: "wahl", frage: "Bei welchem Grundsatz liegt das Kernproblem der Internetwahl von zu Hause?",
        optionen: [
          { t: "allgemein", ok: false, warum: "Eher das Gegenteil: Menschen mit Behinderung oder im Ausland könnten leichter mitwählen." },
          { t: "unmittelbar", ok: false, warum: "Der Weg der Stimme (Wahlzettel oder Internet) ändert nichts daran, dass sie direkt gezählt wird." },
          { t: "frei", ok: false, warum: "Das wird oft vermutet (Druck durch Familie oder Chef). Schwabe verortet das Problem aber bei der Geheimheit." },
          { t: "gleich", ok: false, warum: "Mit einem Wählerverzeichnis lässt sich Mehrfachabgabe technisch ausschließen." },
          { t: "geheim", ok: true }
        ],
        erklaerung: "Richtig: die Geheimheit. Im Wahllokal wacht das Personal darüber, am Heim-PC könnten Mitbewohner zusehen oder Dritte Daten abgreifen. Nach dem Stand der Technik, den das Lehrbuch beschreibt (Stand 2023), ist die geheime Wahl nicht gesichert. Die Briefwahl ist eine gesetzlich geregelte Ausnahme. Dazu kommt der Grundsatz der Öffentlichkeit der Wahl: Das Bundesverfassungsgericht verlangte 2009 bei Wahlcomputern, dass jede und jeder die wesentlichen Schritte ohne Fachwissen nachprüfen kann (BVerfGE 123, 39). Bei Vereins- oder Sozialwahlen sind Online-Wahlen erlaubt, bei der Bundestagswahl ist das viel strenger. Ob eine Internetwahl später technisch lösbar ist, bleibt offen." }
    ]
  }
  ],
  bonus: [
    { id: "J4", titel: "Der Fußball und das Fenster (Bonus, kommt in einer späteren Fassung)" },
    { id: "J5", titel: "Gesetz lesen: Art. 1 und 5 GG (Bonus, später)" }
  ],
  alltag: {
    titel: "Alltag im ersten Studienjahr",
    beispiel: "Beispiel: Uni Halle (Studienführer WS 2026/27) und Uni Leipzig (Studienordnung 2025). Andere Hochschulen weichen ab.",
    punkte: [
      "Regelstudienzeit zehn Semester. Das Grundstudium dauert etwa bis zum dritten oder vierten Fachsemester.",
      "Drei große Gebiete: Zivilrecht, Strafrecht, Öffentliches Recht. Dazu Rechtsgeschichte, Rechtsphilosophie, Rechtssoziologie und eine Fremdsprachenausbildung.",
      "Im ersten Jahr gibt es Vorlesungen zu BGB Allgemeiner Teil, Schuldrecht, Strafrecht, Staatsorganisationsrecht und Grundrechten. Die Hauptleistung sind Klausuren.",
      "Die Zwischenprüfung (Halle) muss bis zum Ende des vierten Fachsemesters bestanden sein. Bestanden ist ab 4 Punkten auf einer Skala von 0 bis 18. Pro Fach gibt es höchstens drei Versuche.",
      "Danach folgt die Erste juristische Prüfung: 70 % staatliche Pflichtfachprüfung, 30 % universitärer Schwerpunktbereich.",
      "Uni Leipzig bietet einen integrierten Bachelor (LL.B.) mit 240 Leistungspunkten an.",
      "Lernform: Gesetz lesen, Fälle lösen, Klausuren üben."
    ]
  },
  zaeh: {
    titel: "Das Unbequeme",
    punkte: [
      ["Nur das Geschriebene zählt.", "Gedanken, die nicht sauber auf dem Papier stehen, sind in der Prüfung wertlos. Klausuren und Hausarbeiten werden schriftlich bewertet. (Schwabe, Staatsrecht I)"],
      ["Alles hängt an Klausuren und am Examen.", "Für viele Berufe zählt die Examensnote."],
      ["Durchhalten ist Teil des Faches.", "Die Zwischenprüfung hat Fristen und begrenzte Versuche (Beispiel Halle: höchstens drei je Fach)."],
      ["Der Gutachtenstil fühlt sich anfangs unnatürlich an.", "Er ist wortreich und streng. Das gibt sich mit Übung, aber es gibt sich nicht von selbst."],
      ["Lernstrategie schlägt Fleiß.", "Abrufen, verteilen, mischen helfen mehr als Markieren und Wiederlesen (Broemel/Stadler 2014; Brown/Roediger/McDaniel, Make It Stick)."],
      ["Der Weg zum Volljuristen ist lang.", "Studium, erste Prüfung, Referendariat, zweite Prüfung."]
    ]
  },
  berufswege: {
    titel: "Wohin kann das führen?",
    punkte: [
      "Richter:in, Staatsanwält:in, Rechtsanwält:in, Notar:in gibt es nur mit beiden Staatsexamen (Volljurist).",
      "Daneben: Rechtsabteilung in Unternehmen, Verbände, Verwaltung, Wirtschaftsprüfung, Legal Tech.",
      "Das Einkommen ist sehr unterschiedlich und hängt stark von Examensnote und Kanzlei ab."
    ],
    zahlen: [
      ["≈ 444.000", "Erwerbstätige mit Jura-Abschluss (2025)"],
      ["≈ 2⁄3", "davon üben eine juristische Tätigkeit aus"],
      ["2,6 %", "berufsspezifische Arbeitslosenquote (2025)"]
    ],
    zahlenQuelle: "Quelle: Bundesagentur für Arbeit, Blickpunkt Arbeitsmarkt, Kapitel 2.5 (August 2026). Die Quelle sagt auch: Der Berufseinstieg fällt nicht immer leicht."
  }
},
{ id: "medizin", name: "Medizin", farbe: "#a02c3c", symbol: "✚", aktiv: false, kurz: "Körper verstehen, Menschen befragen." },
{ id: "philosophie", name: "Philosophie", farbe: "#2f5d8a", symbol: "Φ", aktiv: false, kurz: "Argumente prüfen, Texte lesen." },
{ id: "psychologie", name: "Psychologie", farbe: "#3d7a5a", symbol: "Ψ", aktiv: false, kurz: "Daten über Menschen sauber auswerten." }
];

window.FRAGEN_RUECKBLICK = [
  { id: "spass", text: "Hat mir die Aufgabe Spaß gemacht?" },
  { id: "zaeh", text: "War sie zäh (länger als gedacht)?" },
  { id: "mehr", text: "Würde ich mehr davon wollen?" },
  { id: "arbeit", text: "Hat es sich wie Arbeit angefühlt?" }
];

window.LINKS = [
  ["studienwahl.de", "https://www.studienwahl.de"],
  ["hochschulkompass.de", "https://www.hochschulkompass.de"],
  ["hochschulstart.de", "https://www.hochschulstart.de"],
  ["tms-info.org", "https://www.tms-info.org"],
  ["BERUFENET der Bundesagentur", "https://berufenet.arbeitsagentur.de"]
];
