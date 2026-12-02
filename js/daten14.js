/* Inhalte Schnupperstudium, Teil 14: weitere Fächer (erzeugt von tools/gen/build.py), nur App_Match. Quellen siehe Fussnoten je Fach; KI-Prüfung, Fachleute-Check offen. */
(function () {
  "use strict";
  window.FAECHER = window.FAECHER.concat([{
  "id": "agrar",
  "name": "Agrarwissenschaft",
  "farbe": "#7cb342",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2L6 5v7l6 3 6-3V5l-6-3zM12 8v8M6 8l6 3 6-3\"/><circle cx=\"6\" cy=\"10\" r=\"1\"/><circle cx=\"18\" cy=\"10\" r=\"1\"/>",
  "dozent": "Prof. Dr. Amschwandter",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Böden, Pflanzen und Erträge verstehen und optimieren.",
  "arbeitsweise": {
    "titel": "Wie Agrarwissenschaft arbeitet",
    "absaetze": [
      "Agrarwissenschaft verbindet Naturwissenschaften (Bodenkunde, Botanik, Chemie) mit Wirtschaft und Technik. Sie fragt: Wie baue ich Pflanzen an, denen der Boden bekommt, die den Markt bringt und die Natur schont? Im 1. Semester stehen Grundlagen: Eigenschaften von Böden, Pflanzenbau, Kulturpflanzen, Betriebswirtschaft des Hofes.",
      "Das Studium ist feldgebunden: Exkursionen, Praktika auf Höfen und Versuchsstationen sind die Norm. Man lernt nicht nur in Vorlesungen, sondern auch beim Anfassen.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Böden analysieren: pH, Nährstoffe, Struktur.",
      "Pflanzen auswählen und Fruchtfolge planen.",
      "Nährstoffbilanzen rechnen.",
      "Genetik und Züchtungsziele verstehen (zäh).",
      "Wirtschaftlichkeit von Verfahren beurteilen."
    ],
    "fussnote": "Quellen: Studienordnung BSc Agrarwissenschaften Bonn (2025); A Textbook of Agronomy (Chandrasekaran u. a., 2009); Lindner u. a., Ökologische Landwirtschaft (1998). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Ag1",
      "titel": "Bodenanalytik: pH und Nährstoffe",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Prinzipien aus Bodenkunde-Lehrwerken; Analysewerte konstruiert",
      "lernziel": "Bodenparameter interpretieren und daraus Managemententscheidungen ableiten.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Drei Blicke auf den Boden",
          "absaetze": [
            "Der Boden ist nicht nur dunkle Erde. Für den Anbau zählen: der pH-Wert (Säure–Basen-Balance), die Verfügbarkeit von Nährstoffen (Stickstoff, Phosphor, Kalium) und die Struktur (Verdichtung, Porenraum).",
            "Ein Bauer sendet alle drei bis vier Jahre eine Bodenprobe ins Labor. Die Ergebnisse sagen, ob der Boden gedüngt werden muss, ob die Reaktion (Kalkung) passt, ob Schwermetalle vorliegen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Bodenprobe hat pH 5,8, Stickstoff 25 mg/kg (niedrig), Phosphor 12 mg/kg (sehr niedrig), Kalium 180 mg/kg (ausreichend). Welche zwei Nährstoffe müssen ergänzt werden? Wie viele von fünf Nährstoffen insgesamt sind ausreichend oder gut?",
          "hinweis": "Vergleiche mit typischen Schwellwerten: Stickstoff >40 gut, Phosphor >20 gut, Kalium >150 ausreichend. pH 5,8 ist leicht sauer, 6,5 wäre besser.",
          "felder": [
            {
              "label": "Nährstoffe, die ergänzt werden müssen",
              "einheit": "Anzahl",
              "loesung": 2,
              "tol": 0
            },
            {
              "label": "Ausreichende oder gute Nährstoffe von fünf",
              "einheit": "Anzahl",
              "loesung": 2,
              "tol": 0
            }
          ],
          "erklaerung": "Stickstoff und Phosphor liegen unter den Zielbereichen, Kalium ist ok, pH und Bodenart (nicht in der Aufgabe) gehören dazu."
        },
        {
          "typ": "wahl",
          "frage": "Warum wird eine Bodenprobe immer von mehreren Stellen des Feldes genommen?",
          "optionen": [
            {
              "t": "Weil Böden im Feld ungleichmäßig sind: Alte Flussrinnen, Quellen, Verdichtungen und Unterschiede in der Höhe führen zu unterschiedlichen pH-Werten und Nährstoffgehalten.",
              "ok": true
            },
            {
              "t": "Weil es ein Labor-Standard ist.",
              "ok": false,
              "warum": "Das Labor prüft die Mischung; der Standard folgt aus der Feldvariation."
            },
            {
              "t": "Weil ein großes Feld immer gleiche Böden hat.",
              "ok": false,
              "warum": "Nein, Böden sind heterogen."
            },
            {
              "t": "Weil vier Proben sicherer sind als eine.",
              "ok": false,
              "warum": "Sicherheit kommt aus räumlicher Verteilung, nicht aus Häufung."
            }
          ],
          "erklaerung": "Räumlich gemischte Proben mitteln die lokale Variabilität und geben ein realistisches Bild für die ganze Fläche."
        }
      ]
    },
    {
      "id": "Ag2",
      "titel": "Fruchtfolge und Bodengare",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Prinzipien aus Agronomiebüchern; Fälle konstruiert",
      "lernziel": "Fruchtfolgen planen, um Nährstoffe zu sparen und Krankheiten zu vermeiden.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Nicht zweimal hintereinander Mais",
          "absaetze": [
            "Fruchtfolge heißt: im Jahresrhythmus die Kulturen wechseln. Ein Maisfeld Jahr 1 wird zu Weizen Jahr 2, dann Leguminosen (Klee, Luzerne) Jahr 3, dann wieder andere. Warum? Mais zieht viele Nährstoffe, besonders Stickstoff; Leguminosen haben Knöllchenbakterien, die Stickstoff binden und zurückgeben.",
            "Dazu kommt: Bodengare ist der Zustand, in dem ein Boden bearbeitbar ist (nicht zu nass, nicht zu hart). Ein Boden mit schlechter Struktur – verdichtet, verschlämmt – lässt sich nicht säen."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Ordne zu: Starkzehrer, Mittelzehrer oder Leguminose?",
          "kategorien": [
            "Starkzehrer",
            "Mittelzehrer",
            "Leguminose"
          ],
          "items": [
            {
              "t": "Kartoffeln, hoher Nährstoffbedarf",
              "k": 0
            },
            {
              "t": "Luzerne, Stickstoff-Bindung",
              "k": 2
            },
            {
              "t": "Gerste, mittlerer Bedarf",
              "k": 1
            },
            {
              "t": "Klee, regeneriert Boden",
              "k": 2
            }
          ],
          "hinweis": "Starkzehrer brauchen viel N, Leguminosen binden N.",
          "erklaerung": "Starkzehrer erschöpfen den Boden, Leguminosen regenerieren ihn, Mittelzehrer sind dazwischen."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Fruchtfolge: Jahr 1 Weizen (Starkzehrer), Jahr 2 Raps (Mittelzehrer), Jahr 3 Luzerne (Leguminose), Jahr 4 Mais (Starkzehrer). Wie oft wiederholt sich das Schema in zwölf Jahren? Wie viele Jahre liegen zwischen zwei Mais-Auftritten?",
          "hinweis": "12 : 4 = wie oft? Mais in Jahr 4, nächstes Mais in Jahr 8: wie viel Zeit?",
          "felder": [
            {
              "label": "Wiederholungen in 12 Jahren",
              "einheit": "mal",
              "loesung": 3,
              "tol": 0
            },
            {
              "label": "Abstand zwischen Mais-Jahren",
              "einheit": "Jahre",
              "loesung": 4,
              "tol": 0
            }
          ],
          "erklaerung": "Die 4er-Folge wiederholt sich dreimal. Mais kommt in Jahren 4, 8, 12 vor; die Abstände sind je 4 Jahre."
        }
      ]
    },
    {
      "id": "Ag3",
      "titel": "Stickstoffbilanz eines Betriebes",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Prinzipien aus Düngerecht und Tierhaltung (Heubilanzen, Stallmist); Zahlen konstruiert",
      "lernziel": "Den Stickstoffkreislauf eines Hofes rechnen und bewerten.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Was reinkommt, was rausgeht",
          "absaetze": [
            "Stickstoff ist das Schlüssel-Element: Pflanzen brauchen ihn zum Wachsen. Ein Betrieb mit 50 Kühen füttert die Tiere mit Heu und Kraft, das kommt vom Feld oder von außen. Die Kühe machen Mist. Der Mist geht auf die Wiese, schließt den Kreis – oder wird überflüssig und verschmutzt den Bach, wenn zu viel kommt.",
            "Eine Stickstoff-Bilanz addiert: Input (gekauftes Futter, Mineraldünger, Deposition) minus Output (Ernte, Verkauf von Produkten). Das Reste-N sagt, ob der Hof nachhaltig arbeitet oder Risiken hat."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Betrieb hat 30 ha Wiese, erntet 50 t Heu pro Jahr (N-Gehalt 2 %). Dazu kommt Mist von 40 Kühen (je 100 kg N pro Jahr) und gekaufter Dünger 500 kg N. Verkauf: 10 t Fleisch und Milch à 50 kg N pro t. Wie viel N kommt rein, wie viel geht raus, wie groß ist die Bilanz?",
          "hinweis": "Heu 50t × 0,02 = 1t N = 1000 kg. Mist 40 × 100 = 4000. Dünger 500. Raus: 10 × 50 = 500.",
          "felder": [
            {
              "label": "N rein (kg)",
              "einheit": "kg",
              "loesung": 5500,
              "tol": 0
            },
            {
              "label": "N raus (kg)",
              "einheit": "kg",
              "loesung": 500,
              "tol": 0
            },
            {
              "label": "Bilanz (kg, Überschuss)",
              "einheit": "kg",
              "loesung": 5000,
              "tol": 0
            }
          ],
          "erklaerung": "1000 + 4000 + 500 = 5500 kg rein. Nur 500 kg gehen mit dem Produkt raus. Ein großer Überschuss; der Betrieb muss prüfen, ob Stickstoff in Grund- oder Oberflächenwasser läuft."
        }
      ]
    },
    {
      "id": "Ag4",
      "titel": "Züchtungsziele: Komplexe Merkmale",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Kuckuck, Pflanzenzüchtung Band 1 (1985); konstruierte Szenarien",
      "lernziel": "Züchtungsziele gewichten und mit Realität abwägen (Station 4 anspruchsvoll).",
      "schritte": [
        {
          "typ": "text",
          "titel": "Was ist eine gute neue Sorte?",
          "absaetze": [
            "In der Pflanzenzüchtung gibt es kein Optimum, das alle Ziele erfüllt. Eine Sorte, die extreme Erträge bringt, kann anfälliger gegen Krankheiten sein. Eine, die Dürre aushält, braucht vielleicht länger zum Reifen. Der Züchter wägt ab: Für welchen Markt? Für welches Klima?",
            "Merkmale sind genetisch verflochten (Linkage). Ein Gen, das Größe fördert, kann auch Krankheitsanfälligkeit mitbringen. Der Züchter muss über mehrere Generationen auslesen, testen und wieder kreuzen."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Züchtungsziele sind leicht (kurze Zeit, klare Gene) und welche komplex?",
          "kategorien": [
            "Leicht",
            "Komplex"
          ],
          "items": [
            {
              "t": "Höhe einer Pflanze (ein Merkmal, wenige Gene)",
              "k": 0
            },
            {
              "t": "Dürretoleranz (mehrere Mechanismen, viele Gene)",
              "k": 1
            },
            {
              "t": "Farbe eines Korns (oft ein Gen)",
              "k": 0
            },
            {
              "t": "Schädlingsresistenz (mehrere Insekten, viele Gene)",
              "k": 1
            },
            {
              "t": "Reifezeit (Länge der Vegetationsperiode, Photoperiode-Sensitivität)",
              "k": 1
            }
          ],
          "hinweis": "Einfache Merkmale (Größe, Farbe) sind schneller; komplexe (Toleranzen, Resistenzen) brauchen viele Kreuzungen.",
          "erklaerung": "Frage dich: Wie viele Gene sind beteiligt, und wie viele Umweltfaktoren beeinflussen das Merkmal?"
        },
        {
          "typ": "wahl",
          "frage": "Warum kann man nicht einfach alles maximal züchten – höchste Erträge, beste Dürretoleranz, schnellste Reife?",
          "optionen": [
            {
              "t": "Weil Gene oft mehrfach wirken (Pleiotropie) und weil ökonomische und biologische Kompromisse unvermeidbar sind.",
              "ok": true
            },
            {
              "t": "Weil die Züchtung zu teuer wäre.",
              "ok": false,
              "warum": "Kosten sind ein Faktor, aber die biologischen Grenzen sind tiefer."
            },
            {
              "t": "Weil Züchter keine Motivation haben.",
              "ok": false,
              "warum": "Züchter arbeiten systematisch, aber die Natur hat Grenzen."
            },
            {
              "t": "Weil Extreme immer unwahrscheinlich sind.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil Gene oft mehrfach wirken (Pleiotropie) und weil ökonomische und biologische Kompromisse unvermeidbar sind."
            }
          ],
          "erklaerung": "Pleiotrope Gene wirken auf mehrere Merkmale; einen Kompromiss zu wählen ist der alltägliche Kern der Züchtung."
        }
      ]
    },
    {
      "id": "Ag5",
      "titel": "Rentabilität einer Fläche",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Betriebswirtschafts-Prinzipien; Kalkulationen konstruiert",
      "lernziel": "Kosten und Erlöse einer Kultur vergleichen und über mehrere Jahre hinweg rechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Mais kostet, Mais bringt",
          "absaetze": [
            "Ein Hektar Maisanbau kostet: Saatgut 100 Euro, Dünger 150, Pflanzenschutz 80, Diesel + Arbeit 200. Summe 530 Euro je ha. Der Ertrag: 100 dt/ha (Dezitonne, also 10 t/ha), Preis 20 Euro je dt = 2000 Euro. Gewinn auf dem Papier: 1470 Euro. Aber es regnet nicht, Hagel kommt, Preise fallen – Risiken.",
            "In der Praxis rechnet ein Betrieb mehrjährig und zieht sich auf Kulturen zurück, bei denen Kosten und Markt passen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Betrieb A: 2 ha Weizen à 1800 Euro Erlös (je ha) minus 500 Euro Kosten = Gewinn 2600 Euro. Betrieb B: 1 ha Weizen (1300 Euro Netto) + 1 ha Raps (1100 Euro Netto). Welcher Betrieb verdient mehr? Wieviel Unterschied?",
          "hinweis": "A: 2 × (1800 - 500) = 2 × 1300. B: 1300 + 1100 = 2400.",
          "felder": [
            {
              "label": "Betrieb mit höherem Netto-Gewinn (Gewinn in €)",
              "einheit": "€",
              "loesung": 2600,
              "tol": 0
            },
            {
              "label": "Unterschied",
              "einheit": "€",
              "loesung": 200,
              "tol": 0
            }
          ],
          "erklaerung": "A bringt 2600, B bringt 2400. A verdient 200 Euro mehr, B hat dafür ein diverseres Risiko."
        },
        {
          "typ": "rechnen",
          "frage": "Betrieb C plant für 5 Jahre: Fruchtfolge Weizen–Raps–Leguminosen–Mais–Gerste, je ha durchschnittlich 1500 Euro Netto. Wie viel Gewinn über 5 Jahre bei 20 ha?",
          "hinweis": "5 Jahre, 20 ha, durchschnittlich 1500 pro ha pro Jahr: 5 × 20 × 1500.",
          "felder": [
            {
              "label": "5-Jahres-Netto (€)",
              "einheit": "€",
              "loesung": 150000,
              "tol": 0
            }
          ],
          "erklaerung": "5 × 20 × 1500 = 150.000 Euro. Das ist die Rentabilität einer diversifizierten Strategie."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Ag6",
      "titel": "Pflanzenschutz und Integriertes Management (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Universität Bonn, Bachelor Agrarwissenschaften (2025). Das Fach wird mit Spezialisierungen angeboten (Pflanzenbau, Tierhaltung, Wirtschaft); die Beispiele folgen dem Bonn-Plan.",
    "punkte": [
      "Im 1. Semester stehen Grundlagen: Allgemeine Botanik und Pflanzenbau (5 Leistungspunkte, Vorlesung + Übung), Bodenkunde (5 LP), Chemie für Agrar (5 LP), Allgemeine Betriebswirtschaftslehre (5 LP). Summe: 20 Leistungspunkte, Rest kommt aus anderen Modulen.",
      "Das Praktikum ist Pflicht: 4 Wochen auf einem Betrieb, dokumentiert und bewertet.",
      "Exkursionen zu Versuchsstationen und Höfen sind Teil des Curriculums; die erste findet oft schon im 1. Semester statt.",
      "Schwerpunkt ab dem 3. Semester: Spezialisierung auf Pflanzenproduktion oder Tierproduktion oder Betriebswirtschaft.",
      "Das Fach hat rund 13.305 Studierende, etwa 48 % Frauen und 21 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden Arbeit. 20 Punkte im 1. Semester = 600 Stunden, je Woche etwa 15 Stunden bei einer 40-Stunden-Woche."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Feldgebunden arbeiten ist nicht optional.",
        "Exkursionen und Praktika sind verpflichtend. Wer ungerne draußen ist oder sich schmutzig macht, hat Schwierigkeiten."
      ],
      [
        "Wetter ist Komplexität.",
        "Ein Hitzejahr oder Überschwemmung stellt alle Pläne auf den Kopf. Vorhersagbarkeit ist gering."
      ],
      [
        "Es ist nicht nur Natur, auch Technik und Wirtschaft.",
        "Größere Betriebe sind Unternehmen mit Maschinen, Kapitalanlage, Marktrisiken."
      ],
      [
        "Spezialisierung kostet Zeit.",
        "Im 3. Semester muss man sich entscheiden: Pflanzen, Tiere oder Betrieb. Spät, um alles zu kennen."
      ],
      [
        "Abbruch: Schätzung 20 % im Uni-Bachelor Agrarwissenschaften.",
        "DZHW schätzt für Universitäts-Bachelor Agrar- und Forstwissenschaften 20 % ohne Abschluss, 24 % ohne Berücksichtigung des Verbleibs (Absolventenjahrgang 2020, nur Deutsche, Schätzung)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt Berufsfelder: Betriebsleitung, Beratung (Dünger, Pflanzenschutz, Zucht), Vermarktung von Agrarprodukten, Behörden (Umwelt, Naturschutz), Züchtungsfirmen, Verbände.",
      "Ein Betriebsleiter arbeitet mit Zahlen, Maschinen und Klima; ein Züchter mit Genetik und Feldversuchen; ein Berater mit Menschen.",
      "Stellen- und Gehaltszahlen nur für größere Gruppen (Agrar-, Forst- und Fischereiwirtschaft) vorliegend; für Agrarwissenschaft allein keine spezifische Zahl."
    ],
    "zahlen": [
      [
        "13.305",
        "Studierende der Agrarwissenschaft (Wintersemester 2025/26)"
      ],
      [
        "20",
        "Leistungspunkte im 1. Semester"
      ],
      [
        "4",
        "Wochen Praktikum, Pflicht"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung BSc Agrarwissenschaften, Uni Bonn (2025); Chandrasekaran u. a., A Textbook of Agronomy (2009); Lindner u. a., Ökologische Landwirtschaft (1998); Statistisches Bundesamt (Studierende); DZHW Brief 05/2022 (Abbruch, Gruppenzahl)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "archaeologie",
  "name": "Archäologie",
  "farbe": "#16a085",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 3l4 2v7h-2v-5l-2-1-2 1v5h-2v-7l4-2z\"/><path d=\"M6 10h12v1H6zM8 11v5h2v-5zM12 11v5h2v-5z\"/><path d=\"M4 16h16\"/>",
  "dozent": "Herr Dr. Volker",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Funde und Daten sind konstruiert.",
  "kurz": "Die Vergangenheit aus Scherben und Schichten lesen.",
  "arbeitsweise": {
    "titel": "Wie Archäologie arbeitet",
    "absaetze": [
      "Archäologie ist Wissenschaft, nicht Schatz-Jagd. Sie verbindet Feldforschung (Grabungen), Analyse (Datierung, Materialkundepflege und Theorie (Wie geben wir die Vergangenheit Sinn?). Ein Archäologe arbeitet mit Scherben, nicht mit Schätzen.",
      "Im Studium wird deutlich: Ein Fundstück ist sinnlos ohne Kontext. Die Tiefe, in der es liegt; die anderen Funde neben ihm; die Schicht-Folge – das erzählt Geschichte. Die Archäologie ist Detektiv-Arbeit mit statistischem Handwerk.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Schichtstratifizierung: Die Tiefe erzählt Alter.",
      "Datierung mit Radiokohlenstoff: Physik trifft Archäologie.",
      "Keramik und Typologie: Ein Topf ist ein Kalender.",
      "Grabungs-Technik: Zerstörerisches ist unvermeidlich.",
      "Ethik und Repatriation: Wem gehört die Geschichte?"
    ],
    "fussnote": "Quellen: Modulhandbuch MA Antike Kulturen, Universität Tübingen (2026); Hrouda (Hrsg.), Methoden der Archäologie (1978), Beck; Bahn/Beard/Henderson, Wege in die Antike (1999), Metzler. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Ac1",
      "titel": "Schichten lesen: Die Tiefe erzählt Zeit",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Stratigraphie-Grundlagen (Harris-Matrix, Schicht-Folge, relative Chronologie); Grabungs-Profile konstruiert",
      "lernziel": "Verstehen, dass Archäologie nicht ‚Tiefe = Alter' einfach sagt, sondern Schichten deutet.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Grabung ist ein Buch mit Seiten",
          "absaetze": [
            "Eine Ausgrabung zeigt Profile: oben jüngste Schichten, unten älteste. Aber: Störungen (Wurzeln, später Gruben) durchschlagen die Schichten. Ein Topf, 2 Meter tief, kann jünger sein als einer 1 Meter tief, wenn er in eine alte Grube fiel. Die stratigraphische Methode heißt: Fragen nach Lage, nicht nur Tiefe.",
            "Harris-Matrizen zeichnen diese Beziehungen auf: Welche Schicht lag unter welcher? Das ist das Handwerk."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Grabung zeigt 5 Schichten (von oben): 1) Humus (neuzeitlich), 2) Bauschutt (Mittelalter), 3) Lehmziegelboden (Römer), 4) Feuerstellenschicht (keltisch), 5) Felsboden. Welche ist am ältesten, und welche Höhe hat die römische Schicht ungefähr über dem Fels?",
          "hinweis": "Älteste: Fels (Natur). Über der römischen Schicht liegen Schicht 2 und Schicht 1 (2 Schichten).",
          "felder": [
            {
              "label": "Älteste Schicht",
              "einheit": "Index",
              "loesung": 5,
              "tol": 0
            },
            {
              "label": "Schichten über der römischen Schicht",
              "einheit": "Schichten",
              "loesung": 2,
              "tol": 0
            },
            {
              "label": "Römisches Alter (Jahre vor heute)",
              "einheit": "Jahre",
              "loesung": 2000,
              "tol": 0
            }
          ],
          "erklaerung": "Fels ist natürlich, ältest. Römisch ist Schicht 3, darüber sind 2 Schichten (neuzeitlich, Mittelalter). Römisches Alter: ca. 2000 Jahre."
        }
      ]
    },
    {
      "id": "Ac2",
      "titel": "Radiokohlenstoff-Datierung rechnen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Radiometrische Datierung (C14, Halbwertszeit, Kalibrierung); Zahlen konstruiert",
      "lernziel": "Warum Physik Archäologie rettet: Radiochemie für Altersbestimmung.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Kohlen und Knochen sprechen",
          "absaetze": [
            "Organisches Material (Holz, Knochen, Textilien) enthält C-14, ein radioaktives Kohlenstoff-Isotop. Es zerfällt mit bekannter Halbwertszeit (5730 Jahre). Je weniger C-14 noch vorhanden ist, desto älter das Material. Mit Messgeräten und Mathematik kann man Alter berechnen.",
            "Die Halbwertszeit-Formel: Nach 5730 Jahren sind noch 50% da, nach 11.460 Jahren 25%, nach 17.190 Jahren 12,5%. Damit kann man Material bis etwa 50.000 Jahre alt datieren (dann ist zu wenig C-14 messbar)."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Holzprobe hat noch 50% des ursprünglichen C-14. Wie alt ist das Holz? Wenn die Halbwertszeit 5730 Jahre ist?",
          "hinweis": "50% = 1 Halbwertszeit = 5730 Jahre.",
          "felder": [
            {
              "label": "Halbwertszeit (Jahre)",
              "einheit": "Jahre",
              "loesung": 5730,
              "tol": 0
            },
            {
              "label": "C-14 Anteil jetzt",
              "einheit": "%",
              "loesung": 50,
              "tol": 0
            },
            {
              "label": "Alter der Probe",
              "einheit": "Jahre",
              "loesung": 5730,
              "tol": 0
            }
          ],
          "erklaerung": "50% des Original-C-14 bedeutet: genau eine Halbwertszeit ist vergangen = 5730 Jahre."
        }
      ]
    },
    {
      "id": "Ac3",
      "titel": "Keramik-Typologie: Ein Topf ist ein Kalender",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Keramik-Typen (Formen, Verzierungen, regionale Unterschiede); Topf-Formen konstruiert",
      "lernziel": "Warum Archäologen aus Topf-Scherben Alter und Kultur ablesen können.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Keramik ändert sich über Zeit",
          "absaetze": [
            "Ein Topf mit Drehscheibe, engem Hals und geometrischer Bemalung ist anderem Zeitalter als ein handgeformter Topf mit breitem Bauch und Fingerabdrücken. Jede Region, jede Zeit, hat ihre Keramik-Stile. Ein Fragment reicht oft aus, um Alter und Herkunft zu sagen.",
            "Typologie heißt: Variationen sammeln und beschreiben. Dann vergleichen mit bekannten Daten. ‚Das ist dorische Keramik, 5. Jahrhundert v.Chr.' – basierend auf 100 bekannten Fragmenten."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Keramik passt zu welcher Zeit?",
          "kategorien": [
            "Antike (Griechenland)",
            "Eisenzeit",
            "Mittelalter"
          ],
          "items": [
            {
              "t": "Fein gedrehte Schalen mit geometrischem Muster (schwarz/rot)",
              "k": 0
            },
            {
              "t": "Handgeformte, raue Töpfe mit Fingerabdrücken",
              "k": 1
            },
            {
              "t": "Dickwandige, glasierte Töpfe mit Verzierungen",
              "k": 2
            },
            {
              "t": "Marmor-weiße Keramik mit feiner Linie (Athen)",
              "k": 0
            },
            {
              "t": "Grobe Speicherkrüge ohne Verzierung",
              "k": 1
            },
            {
              "t": "Steingut mit Blaumalerei",
              "k": 2
            }
          ],
          "hinweis": "Antike: Fein gedreht. Eisenzeit: Handgeformt, grob. Mittelalter: Glasiert, verziert.",
          "erklaerung": "Achte auf: Wie ist der Rand? Wie tief der Boden? Welcher Brenngrad?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Grabung findet 240 Keramik-Fragmente. 60 sind griechisch (Antike), 90 sind eisenzeitlich, 90 sind mittelalterlich. Wie viel Prozent ist jede Gruppe?",
          "hinweis": "Griechisch: 60÷240. Eisenzeit: 90÷240. Mittelalter: 90÷240.",
          "felder": [
            {
              "label": "Griechische Fragmente",
              "einheit": "%",
              "loesung": 25,
              "tol": 0
            },
            {
              "label": "Eisenzeitliche Fragmente",
              "einheit": "%",
              "loesung": 37.5,
              "tol": 0
            },
            {
              "label": "Mittelalterliche Fragmente",
              "einheit": "%",
              "loesung": 37.5,
              "tol": 0
            }
          ],
          "erklaerung": "60 ÷ 240 = 25 %; 90 ÷ 240 = 37,5 %; 90 ÷ 240 = 37,5 %. Die Grabung zeigt mehrere Phasen."
        }
      ]
    },
    {
      "id": "Ac4",
      "titel": "Grabungs-Ethik und Repatriation: Wem gehört die Vergangenheit?",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Ethische Archäologie (Repatriation, Indigene Perspektive, Kulturelles Erbe); Debatten konstruiert",
      "lernziel": "Warum moderne Archäologie politisch ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Benin-Elfenbein-Dilemma",
          "absaetze": [
            "Deutsche Museen haben Benin-Elfenbeine (Nigeria), geraubt in der Kolonialisierung. Nigerias Regierung fordert sie zurück. Die Museen sagen: Hier sind sie sicher und zugänglich. Aber: Sind sie Eigentum der Museen oder des nigerianischen Volkes? Die Frage ist nicht kunsthistorisch, sondern politisch-ethisch.",
            "Moderne Archäologie akzeptiert: Indigene Völker haben Mitspracherecht. Grabungen auf ihrem Land brauchen Zustimmung. Funde gehören teilweise zum Volk zurück. Das ist nicht Mangel an Wissenschaft, sondern Ethik."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Ein Museum hat Menschenknochen von Aborigines (Australien), vor 100 Jahren gesammelt. Aborigines fordern sie zurück für rituelle Beisetzung. Das Museum sagt: Das ist wissenschaftlich wertvoll. Wer hat Recht?",
          "optionen": [
            {
              "t": "Beide Positionen sind legitim. Aber: Das Recht der Nachfahren auf ihre Ahnen ist höher als wissenschaftliches Interesse. Moderne Archäologie gibt die Knochen zurück.",
              "ok": true
            },
            {
              "t": "Nur das Museum kennt den wissenschaftlichen Wert.",
              "ok": false,
              "warum": "Aber es ist nicht sein Gut."
            },
            {
              "t": "Die Knochen gehören dem Museum, weil es sie gesammelt hat.",
              "ok": false,
              "warum": "Nicht ganz: Entscheidend ist nicht, wer sie gesammelt hat, sondern die Würde der Verstorbenen und das Recht der Nachfahren."
            },
            {
              "t": "Die Knochen sollten bleiben, für Forschung.",
              "ok": false,
              "warum": "Forschung kann Grenzen haben, wenn Menschen-Würde auf dem Spiel steht."
            }
          ],
          "erklaerung": "Repatriation ist modern. Archäologie ohne Ethik ist Kolonialisierung."
        }
      ]
    },
    {
      "id": "Ac5",
      "titel": "Ein Fund deuten: Kontext statt Schatz",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Fund-Interpretation (Kontext, Verwendung, kulturelle Bedeutung); Fund konstruiert",
      "lernziel": "Warum Archäologen Funde beschreiben, nicht besitzen wollen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine römische Münze im Wald",
          "absaetze": [
            "Ein Schatzsucher findet eine römische Gold-Münze im Wald und denkt: Schatz! Ein Archäolog denkt: Warum ist sie dort? Ist es ein Münzhort, ein Einzelfund, ein Verlust, eine Opfergabe? Die Münze ist vielleicht weniger wert als die Information, die ihr Kontext gibt.",
            "Archäologie ist nicht Sammeln, sondern Lesen. Die beste Grabung ist die, wo alles dokumentiert ist und die Funde zurück in die Erde könnten, weil die Information erhalten ist."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Ein Hobbyarchäolog findet Keramik-Fragmente und sammelt sie in eine Box. Ein professioneller Archäolog ärgert sich. Warum?",
          "optionen": [
            {
              "t": "Weil die Fragmente ohne Kontext wertslos sind. Wo lagen sie? In welcher Schicht? Wie dicht beieinander? Die Box zerstörte alle Information.",
              "ok": true
            },
            {
              "t": "Die Funde gehören zur Wissenschaft.",
              "ok": false,
              "warum": "Aber nur wenn sie dokumentiert sind."
            },
            {
              "t": "Hobby-Archäologie ist Raub.",
              "ok": false,
              "warum": "Es ist nicht Raub, aber es ist unverantwortlich."
            },
            {
              "t": "Ein Privatmuseum ist besser als nichts.",
              "ok": false,
              "warum": "Nein, Kontext-Verlust ist das Schlimmste."
            }
          ],
          "erklaerung": "Archäologie ist Wissenschaft der Zerstörung. Jede Grabung zerstört die Stätte. Darum muss alles dokumentiert sein, bevor es zerstört wird."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Ac6",
      "titel": "Ein Ausgrabungs-Projekt planen (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Universität Tübingen, MA Antike Kulturen (Modulhandbuch 2026). Das Programm kombiniert Klassische Archäologie, Ägyptologie, Vorderasiatische Archäologie.",
    "punkte": [
      "Im 1. Semester stehen Methoden der Archäologie (5 LP, Vorlesung/Seminar) und Spezialisierung (Ägyptologie oder Klassische Archäologie, je 5 LP).",
      "Im 2. Semester folgen archäologische Seminare und Grabungs-Praktika (Wahlpflicht, 3–6 Monate im Sommer).",
      "Im 3. Semester: Spezialisierungs-Projekt und Masterarbeit.",
      "Regelstudienzeit Master: 4 Semester.",
      "Das Fach (Archäologie gezählt) hat rund 5.437 Studierende, etwa 56 % Frauen und 11 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. Im 1. Semester sind Methoden + Spezialisierung = 10 LP = 300 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Grabungen sind zerstörerisch – darum muss alles dokumentiert sein.",
        "Das ist das Paradox der Archäologie. Daher: Digitale Dokumentation, 3D-Scanning, Bodenradar."
      ],
      [
        "Repatriation bedeutet nicht Mangel an Wissenschaft.",
        "Es bedeutet Ethik. Wissenschaft kann mit lokalen Partnern arbeiten; das ist besser."
      ],
      [
        "Radiokohlenstoff ist wertvoll, aber kein Zaubermittel.",
        "C14 ist wertvoll, aber es hat Grenzen (Kalibrierung, Kontamination). Stratigraphie ist älter und zuverlässiger."
      ],
      [
        "Grabungs-Praxis ist wichtiger als Theorie.",
        "Beides ist nötig. Ohne Theorie ist Graben blind, ohne Grabung ist Theorie leer."
      ],
      [
        "Abbruch: 15 % im MA Archäologie.",
        "DZHW schätzt für vergleichbare Altertums-Programme (Jahrgang 2020, nur Deutsche)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Universitäts-Archäologie (Forschung, Lehre), Museen (Kuratierung, Restaurierung), Denkmalschutz und Grabungs-Leitung, Kulturerbe-Management, archäologische Survey und Verwaltung.",
      "Spezialisierung: Regionale Spezialisierungen (Ägyptologie, Klassische Archäologie, Vorderasien, Prähistorie) oder Methoden (Geodäsie, Restaurierung, Naturwissenschaften).",
      "Stellen- und Gehaltszahl speziell für Archäologie nicht verfügbar. Beobachtung: Universität, Museum und Denkmalamt sind Haupt-Arbeitgeber; Stellen sind begrenzt, aber stabil."
    ],
    "zahlen": [
      [
        "5.437",
        "Studierende der Archäologie (Wintersemester 2025/26)"
      ],
      [
        "56 %",
        "Frauenanteil (Statistisches Bundesamt)"
      ],
      [
        "10 LP",
        "Methoden und Spezialisierung im 1. MA-Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende, Wintersemester 2025/26); Hrouda (Hrsg.), Methoden der Archäologie (1978), Beck; Modulhandbuch MA Antike Kulturen, Universität Tübingen (2026)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "biochemie",
  "name": "Biochemie",
  "farbe": "#8B4789",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<circle cx=\"8\" cy=\"8\" r=\"6\"/><circle cx=\"16\" cy=\"8\" r=\"6\"/><circle cx=\"12\" cy=\"16\" r=\"6\"/><path d=\"M8 8l8 0M12 10l0 6\"/>",
  "dozent": "Prof. Dr. Behr",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert. Kein medizinischer Rat.",
  "kurz": "Moleküle verstehen, die Leben ermöglichen.",
  "arbeitsweise": {
    "titel": "Wie Biochemie arbeitet",
    "absaetze": [
      "Biochemie erforscht die Moleküle des Lebens: Proteine, Lipide, Kohlenhydrate, Nukleinsäuren. Sie verbindet Chemie mit Biologie. Der Bachelor dauert drei Jahre und ist viel Laborarbeit und Theorie.",
      "Im 1. Semester stehen Allgemeine Chemie, Organische Chemie, Zellbiologie und Biochemische Grundlagen. Es ist viel Stoff und viel Rechnen.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Proteinstruktur verstehen: Primär- bis Quartärstruktur.",
      "Enzymkinetik berechnen: Michaelis-Menten, Vmax, Km.",
      "Metabolische Wege nachvollziehen: Glykolyse, Zitronensäure-Zyklus.",
      "Eine Enzym-Inhibition analysieren: kompetitiv oder nicht?",
      "Proteine im Körper: Funktion, Mangel, Krankheit."
    ],
    "fussnote": "Quellen: Lehrbücher Biochemie (z.B. Berg, Tymoczko & Stryer); Praktikumsanleitungen; Studienordnungen. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Bc1",
      "titel": "Proteinstruktur: Von Primär zu räumlich",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Biochemie-Lehrbüchern, Kapitel Proteinstruktur; Beispiele konstruiert",
      "lernziel": "Die vier Ebenen der Proteinstruktur unterscheiden und ihre Bedeutung verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Kettenreaktion: Amino zu Funktion",
          "absaetze": [
            "Primärstruktur ist die Reihenfolge der Aminosäuren (1D). Sekundärstruktur sind lokale Faltungen (α-Helix, β-Faltblatt, Coils). Tertiärstruktur ist die 3D-Faltung eines Proteins. Quartärstruktur ist die Anordnung mehrerer Untereinheiten.",
            "Jede Ebene baut auf der vorherigen auf. Eine fehlerhafte Primärstruktur führt zu falscher Faltung und Krankheit (z.B. Mukoviszidose)."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welche Strukturebene ist gemeint?",
          "paare": [
            {
              "links": "Hämoglobin besteht aus vier Untereinheiten, die zusammenarbeiten.",
              "rechts": "Quartärstruktur"
            },
            {
              "links": "Ein Protein hat eine Helix-Form in einem bestimmten Bereich.",
              "rechts": "Sekundärstruktur"
            },
            {
              "links": "Die Aminosäure an Position 1 ist Methionin, an Position 2 Alanin.",
              "rechts": "Primärstruktur"
            },
            {
              "links": "Das ganze Protein ist U-förmig gefaltet, mit aktiven Zentren innen.",
              "rechts": "Tertiärstruktur"
            }
          ],
          "erklaerung": "Primär: Reihenfolge. Sekundär: lokale Form. Tertiär: Gesamt-3D. Quartär: Multi-Untereinheit."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Protein hat eine Primärstruktur von 150 Aminosäuren. Die durchschnittliche Molmasse pro Aminosäure ist 110 Da (Dalton). Wie groß ist ungefähr die Molmasse des Proteins?",
          "hinweis": "150 × 110 = ?",
          "felder": [
            {
              "label": "Molmasse",
              "einheit": "kDa",
              "loesung": 16.5,
              "tol": 0.1
            }
          ],
          "erklaerung": "150 × 110 = 16.500 Da = 16,5 kDa. Dies ist ein mittleres Protein."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist eine fehlerhafte Primärstruktur oft tödlich?",
          "optionen": [
            {
              "t": "Weil die falsche Amino-Säure zu falscher Faltung führt und das Protein nicht funktioniert oder toxisch wird.",
              "ok": true
            },
            {
              "t": "Weil Primärstruktur das einzige ist, was zählt.",
              "ok": false,
              "warum": "Alle Ebenen zusammen bestimmen die Funktion."
            },
            {
              "t": "Weil die Sekundärstruktur sie korrigiert.",
              "ok": false,
              "warum": "Falsche Primär-Sequenz kann nicht später korrigiert werden."
            },
            {
              "t": "Weil Proteine keine Funktion haben.",
              "ok": false,
              "warum": "Proteine sind die Arbeitstiere der Zelle; ohne sie läuft nichts."
            }
          ],
          "erklaerung": "Bei Sichelzellanämie ist eine einzige Amino-Säure falsch (Valin statt Glutamat an Position 6 des β-Globins). Das reicht, um das Hämoglobin zu verformen."
        }
      ]
    },
    {
      "id": "Bc2",
      "titel": "Enzymkinetik: Michaelis-Menten",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Biochemie-Modulen, Enzymologie; Formeln und Zahlen konstruiert",
      "lernziel": "Mit der Michaelis-Menten-Gleichung Enzyme charakterisieren: Vmax und Km berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wie schnell ein Enzym arbeitet",
          "absaetze": [
            "Enzyme katalysieren Reaktionen. Vmax ist die maximale Geschwindigkeit (bei Sättigung). Km ist die Substrat-Konzentration bei halber maximaler Geschwindigkeit. Mit Vmax und Km kann man ein Enzym gut charakterisieren.",
            "v = (Vmax × [S]) / (Km + [S]) ist die Michaelis-Menten-Gleichung. Sie beschreibt, wie schnell die Reaktion bei gegebener Substrat-Konzentration [S] abläuft."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Enzym hat Vmax = 100 µmol/(min·ml) und Km = 2 mM. Wie schnell ist die Reaktion bei [S] = 2 mM? Bei [S] = 10 mM?",
          "hinweis": "v = (100 × [S]) / (2 + [S]). Einsetzen: v(2) = (100 × 2)/(2+2) und v(10).",
          "felder": [
            {
              "label": "v bei 2 mM",
              "einheit": "µmol/min/ml",
              "loesung": 50,
              "tol": 0
            },
            {
              "label": "v bei 10 mM",
              "einheit": "µmol/min/ml",
              "loesung": 83.3,
              "tol": 0.1
            }
          ],
          "erklaerung": "Bei 2 mM: 200/4 = 50. Bei 10 mM: 1000/12 ≈ 83,3. Bei Km läuft das Enzym auf halber Kraft; bei höherer Konz. schneller."
        },
        {
          "typ": "rechnen",
          "frage": "Ein anderes Enzym: Vmax = 50 und Km = 5. Bei einer Substrat-Konz. von 20 mM läuft es wie schnell?",
          "hinweis": "v = (50 × 20) / (5 + 20)",
          "felder": [
            {
              "label": "Reaktionsgeschwindigkeit",
              "einheit": "µmol/min",
              "loesung": 40,
              "tol": 0
            }
          ],
          "erklaerung": "1000 / 25 = 40 µmol/min. Das Enzym läuft bei 20 mM fast an Vmax (80 %)."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist Km ein wichtiger Parameter?",
          "optionen": [
            {
              "t": "Weil Km die Substratkonzentration angibt, bei der das Enzym halb so schnell arbeitet wie maximal; ein niedriges Km bedeutet hohe Affinität.",
              "ok": true
            },
            {
              "t": "Weil Km = Vmax ist.",
              "ok": false,
              "warum": "Das sind unabhängige Parameter."
            },
            {
              "t": "Weil Km immer positiv sein muss.",
              "ok": false,
              "warum": "Nicht ganz: Das ist nicht der Grund für Wichtigkeit."
            },
            {
              "t": "Weil Km nur in Versuchenn zählt, nicht in der Zelle.",
              "ok": false,
              "warum": "Auch in der Zelle ist Km relevant: Es sagt, wie effizient das Enzym bei physiologischen [S] ist."
            }
          ],
          "erklaerung": "Enzyme mit niedrigem Km sind effizient schon bei niedriger Substrat-Konz. (z.B. Glucose-Hexokinase im Gehirn); solche mit hohem Km brauchen viel Substrat."
        }
      ]
    },
    {
      "id": "Bc3",
      "titel": "Der Zitronensäure-Zyklus: Energie aus Zucker",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Biochemie-Lehrbüchern, Zellmembran und Metabolismus; Zahlen konstruiert",
      "lernziel": "Den Zitronensäure-Zyklus (Krebs-Zyklus) als Energie-Lieferant verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Schleife, die Energie befreit",
          "absaetze": [
            "Glucose wird in der Glykolyse zu Pyruvat zerbrochen (2 ATP, 2 NADH). Pyruvat geht in den Zitronensäure-Zyklus und wird in acht Schritten zu CO₂ oxidiert. Dabei entstehen NADH, FADH₂, und GTP (oder ATP). Diese Elektronendonatoren fahren die Atmungskette, die 30+ ATP pro Glucose erzeugt.",
            "Der Zyklus ist zentral: Ohne ihn keine Energie aus Nahrung."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Glucose → (Glykolyse) → 2 Pyruvat + 2 ATP + 2 NADH. Jedes Pyruvat → Zitronensäure-Zyklus → 3 NADH + 1 FADH₂ + 1 GTP + 3 CO₂. Wie viele NADH gesamt pro Glucose?",
          "hinweis": "2 (Glykolyse) + 2×3 (Zyklus). FADH₂ zählen nicht.",
          "felder": [
            {
              "label": "NADH gesamt pro Glucose",
              "einheit": "",
              "loesung": 8,
              "tol": 0
            }
          ],
          "erklaerung": "2 aus Glykolyse + 6 aus Zyklus (3 pro Pyruvat × 2) = 8 NADH."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Mitochondrie produziert 150 ATP pro Minute über die Atmungskette. 1 NADH liefert etwa 2,5 ATP. Wie viele NADH braucht die Atmungskette pro Minute? (Vereinfacht, ohne FADH₂)",
          "hinweis": "150 : 2,5",
          "felder": [
            {
              "label": "NADH pro Minute",
              "einheit": "",
              "loesung": 60,
              "tol": 0
            }
          ],
          "erklaerung": "150 : 2,5 = 60 NADH/Minute. Das ist relativ viel, also müssen Zellstoff-Quelle und Zyklus-Rate hoch sein."
        },
        {
          "typ": "einteilen",
          "frage": "Welche Aussagen stimmen?",
          "kategorien": [
            "Stimmt",
            "Stimmt nicht"
          ],
          "items": [
            {
              "t": "Der Zitronensäure-Zyklus findet im Mitochondrium statt.",
              "k": 0
            },
            {
              "t": "Ein NADH liefert sofort 2,5 ATP in der Zelle.",
              "k": 1
            },
            {
              "t": "Ohne Sauerstoff kann der Zyklus nicht laufen.",
              "k": 0
            },
            {
              "t": "CO₂ ist Abfallprodukt des Zyklus und wird ausgeatmet.",
              "k": 0
            }
          ],
          "hinweis": "Der Zyklus braucht Sauerstoff als finalen Elektronenakzeptor (Atmungskette). NADH liefert Elektronen; ATP wird später in der Atmungskette erzeugt. CO₂ ist tatsächlich Abfall.",
          "erklaerung": "Frage: Was würde passieren, wenn die Atmungskette blockiert ist?"
        }
      ]
    },
    {
      "id": "Bc4",
      "titel": "Enzym-Inhibition: Kompetitiv oder nicht?",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Enzymologie-Modulen; Hemmung und Kinetik; Zahlen konstruiert",
      "lernziel": "Kompetitive und nicht-kompetitive Inhibition unterscheiden und charakterisieren. Dies ist anspruchsvoll.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn ein Inhibitor das Enzym blockiert",
          "absaetze": [
            "Kompetitive Inhibition: Der Inhibitor konkurriert mit dem Substrat um das aktive Zentrum. Vmax sinkt nicht, aber Km steigt (braucht mehr Substrat). Nicht-kompetitive Inhibition: Der Inhibitor bindet an eine andere Stelle und senkt Vmax, aber Km bleibt gleich.",
            "Viele Medikamente sind Enzyme-Inhibitoren: Statine hemmen HMG-CoA-Reduktase (Cholesterin-Synthese), ACE-Hemmer blockieren ein Blutdruck-Enzym."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welche Art von Inhibition?",
          "paare": [
            {
              "links": "Der Inhibitor bindet am aktiven Zentrum und konkurriert mit dem Substrat.",
              "rechts": "Kompetitiv (Vmax gleich, Km steigt)"
            },
            {
              "links": "Der Inhibitor ändert die Form des Enzyms allosterisch, ohne aktives Zentrum zu blocken.",
              "rechts": "Nicht-kompetitiv (Vmax sinkt, Km gleich)"
            },
            {
              "links": "Vmax bleibt gleich, aber Km steigt.",
              "rechts": "Kompetitiv (kann durch mehr Substrat überwunden werden)"
            },
            {
              "links": "Vmax sinkt, aber Km bleibt gleich.",
              "rechts": "Nicht-kompetitiv (kann nicht durch Substrat überwunden werden)"
            }
          ],
          "erklaerung": "Kompetitiv: Konkurrenz um aktives Zentrum; Vmax gleich, Km steigt. Nicht-kompetitiv: Allosterische Bindung; Vmax sinkt, Km gleich."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Enzym ohne Inhibitor: Vmax = 100, Km = 5. Mit kompetitivem Inhibitor: Vmax = 100 (gleich!), neues Km = 15. Wie viel größer ist das neue Km?",
          "hinweis": "15 : 5",
          "felder": [
            {
              "label": "Faktor",
              "einheit": "",
              "loesung": 3,
              "tol": 0
            }
          ],
          "erklaerung": "Km ist um Faktor 3 gestiegen. Das ist typisch für kompetitiv: Vmax gleich, aber höheres Km."
        },
        {
          "typ": "wahl",
          "frage": "Ein neuer Inhibitor senkt Vmax auf 50, aber Km bleibt bei 5. Was ist es?",
          "optionen": [
            {
              "t": "Nicht-kompetitiv: Vmax sinkt, Km gleich. Der Inhibitor greift auf eine andere Weise an.",
              "ok": true
            },
            {
              "t": "Kompetitiv, weil ein bekannter Medikament-Typ.",
              "ok": false,
              "warum": "Die Kinetik sagt mehr als Vermutung."
            },
            {
              "t": "Nicht-kompetitiv, weil Vmax sinkt.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Nicht-kompetitiv: Vmax sinkt, Km gleich."
            },
            {
              "t": "Irrerversibel, weil Vmax sinkt.",
              "ok": false,
              "warum": "Es kann reversibel nicht-kompetitiv oder irreversibel sein; hier nicht genug Info."
            }
          ],
          "erklaerung": "Nicht-kompetitive Inhibition bedeutet: Das Enzym läuft langsamer, aber das Substrat konkurriert nicht. Dies ist oft wirksamer als kompetitiv, weil man die Inhibition nicht durch Substrat-Überschuss überwinden kann."
        }
      ]
    },
    {
      "id": "Bc5",
      "titel": "Protein-Mangel: Was geht schief?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach medizinische Biochemie; Krankheitsbeispiele; Fälle konstruiert",
      "lernziel": "Proteinmangel und Protein-Fehlproduktion als Ursache von Krankheiten verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn die Fabrik stillsteht",
          "absaetze": [
            "Bei Mukoviszidose ist das CFTR-Protein falsch gefaltet und wird in der Zelle abgebaut, statt an die Zelloberfläche zu gehen. Dann können Chlorid-Ionen nicht transportiert werden, Schleim wird dick. Bei Hämophilie fehlt ein Blutgerinnungs-Protein. Bei Marfan-Syndrom ist Fibrillin fehlerhaft, und Stützgewebe wird schwach.",
            "Viele Krankheiten haben eine biochemische Basis: fehlendes oder fehlerhaftes Protein."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Ist das ein Protein-Problem?",
          "kategorien": [
            "Ja, Protein-bedingt",
            "Nein, nicht direkt Protein"
          ],
          "items": [
            {
              "t": "Mutation in β-Globin führt zu Sichelzellen.",
              "k": 0
            },
            {
              "t": "Eine Entzündung durch Bakterien-Invasion.",
              "k": 1
            },
            {
              "t": "Fehlendes Insulin bei Typ-1-Diabetes.",
              "k": 0
            },
            {
              "t": "Zu hohe Cholesterin-Werte durch fettreiche Ernährung.",
              "k": 1
            }
          ],
          "hinweis": "Gene kodieren Proteine. Mutation = falsch Protein = Krankheit. Ernährung und Infektion sind andere Ursachen.",
          "erklaerung": "Frage: Welche Krankheiten aus deiner Familie könnten Protein-basiert sein?"
        },
        {
          "typ": "wahl",
          "frage": "Eine Person mit Phenylketonurie (PKU) kann die Aminosäure Phenylalanin nicht zu Tyrosin umwandeln (Enzym fehlend). Was passiert mit dem Phenylalanin?",
          "optionen": [
            {
              "t": "Es sammelt sich an und ist toxisch für das Gehirn; daher eine spezielle Diät ohne Phenylalanin.",
              "ok": true
            },
            {
              "t": "Es wird einfach ausgeschieden und ist harmlos.",
              "ok": false,
              "warum": "Nein, es akkumuliert und schadet dem Gehirn."
            },
            {
              "t": "Es wird in ein anderes Amino umgewandelt.",
              "ok": false,
              "warum": "Wenn das erste Enzym fehlt, geht das nicht."
            },
            {
              "t": "Es ist nicht wichtig für die Entwicklung.",
              "ok": false,
              "warum": "Phenylalanin-Mangel ist auch schlecht; Balance ist nötig."
            }
          ],
          "erklaerung": "PKU ist ein Beispiel für angeborene Stoffwechsel-Störung (Inborn Error of Metabolism, IEM). Frühe Diagnose (Screening) und Diät verhindern Hirnschaden."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Bc6",
      "titel": "Signalwege in der Zelle: Wie Hormone wirken (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: BSc Biochemie, typische Studienordnung (z.B. Freie Universität Berlin, Universität Tübingen). Der Studiengang dauert 3 Jahre.",
    "punkte": [
      "Im 1. Semester stehen Allgemeine Chemie (Atom, Bindung), Organische Chemie (Funktionelle Gruppen), Zellbiologie (Struktur, Mitochondrien), Biochemische Grundlagen (Aminosäuren, Lipide).",
      "Im 2. Semester: Protein-Biochemie, Enzyme, Energiemetabolismus (Glykolyse, Zitronensäure-Zyklus, Atmungskette), Praktika zur Proteinaufreinigung.",
      "Im 3. Semester: Nukleinsäure-Biochemie (DNA, RNA), Genexpression, Signalwege, Spezialisierungspraktika.",
      "Im 4.–6. Semester: Spezialmodule (Pharmakobio, Strukturbiologie), Praktika, Bachelorarbeit.",
      "Das Fach hat rund 9.037 Studierende, etwa 63 % Frauen und 23 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Arbeitsstunden. Im 1. Semester etwa 24 SWS; insgesamt 180 Punkte über 3 Jahre."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Viel Mathematik und Physik notwendig.",
        "Kinetik, Thermodynamik, Spektroskopie: ohne solide Natur-Wissenschaften wird es schwierig."
      ],
      [
        "Praktika sind intensive Laborbescheinigungen.",
        "Ab Semester 2 viel Laborbescheinigungen; Examen in Proteinaufreinigung und Chromatographie sind Standard."
      ],
      [
        "Biochemie ist Grund für viele andere Fächer.",
        "Pharmazie, Medizin, Biotechnologie nutzen diese Grundlagen; Biochemie ist das Fundament."
      ],
      [
        "Es gibt viele Anwendungen.",
        "Nicht nur Forschung; auch Lebensmittel-Industrie, Pharmazie, Diagnostik."
      ],
      [
        "Abbruch: 15–25 % im BSc Biochemie (Schätzung).",
        "Die Fächerkombination (viel Chemie, Mathematik, Labortechnik) ist nicht für jeden. Früher Abbruch allgemein: etwa 11,8 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Pharmazie und biomedizinische Forschung: Wirkstoff-Entwicklung.",
      "Klinische Biochemie: Blutanalysen, Diagnostik.",
      "Lebensmittel-Industrie: Fermentation, Konservierung, Qualitätskontrolle.",
      "Universitäts-Forschung: Strukturbiologie, Zell-Signalisierung.",
      "Stellen- und Gehaltszahlen nur für größere Gruppen; einzelne Fachzahlen liegen nicht vor."
    ],
    "zahlen": [
      [
        "9.037",
        "Studierende der Biochemie (Wintersemester 2025/26)"
      ],
      [
        "30",
        "Leistungspunkte pro Semester typisch"
      ],
      [
        "1",
        "Michaelis-Konstante-Wert pro Enzym (Parameter, nicht reale Menge)"
      ]
    ],
    "zahlenQuelle": "Quellen: Berg, Tymoczko & Stryer, Biochemie; Studienordnungen Biochemie (FU Berlin, Universität Tübingen); Statistisches Bundesamt."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "biotechnologie",
  "name": "Biotechnologie",
  "farbe": "#2d7f4a",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2c-2 0-4 2-4 4v3c0 1-.5 2-1.5 2-1 0-1.5-1-1.5-2V6c0-2-1.5-4-3.5-4-2 0-3.5 2-3.5 4v3c0 2-1.5 3-3 3H2v2h2c1.5 0 3 1.5 3 3v5c0 2 1 3 2.5 3h4v-3h2v3h4c1.5 0 2.5-1 2.5-3v-5c0-1.5 1.5-3 3-3h2v-2h-2c-1.5 0-3-1-3-3V6c0-2-1.5-4-3.5-4z\"/>",
  "dozent": "Prof. Dr. Lorenz",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert. Kein medizinischer Rat.",
  "kurz": "Mikroorganismen und Zellen produktiv nutzen.",
  "arbeitsweise": {
    "titel": "Wie Biotechnologie arbeitet",
    "absaetze": [
      "Biotechnologie nutzt lebende Organismen oder deren Teile für Produktion: Insulin aus Bakterien, Bier durch Fermentation, Antikörper im Labor. Der Bachelor dauert drei bis vier Jahre und verbindet Biologie, Chemie und Verfahrenstechnik.",
      "Schon im 1. Semester stehen Grundlagen: Zellbiologie, Biochemie, Mikrobiologie. Es ist viel Naturwissenschaft und auch Labortechnik.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Wachstum von Mikroorganismen verstehen: Phasen und Kinetik.",
      "Fermentation: Was passiert in einem Bioreaktor?",
      "Proteinaufreinigung: Wie trennt man Zielprotein von Verunreinigungen?",
      "Eine Produktionsstrategie planen: Von der Idee zur Herstellung.",
      "Nachhaltigkeit und Ethik: Welche Verfahren sind sauber?"
    ],
    "fussnote": "Quellen: Modulhandbuch BSc Molekulare Biotechnologie HSZG (2020); Trevan et al., Biotechnologie; Fachstudienordnungen. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Bt1",
      "titel": "Wachstum von Bakterien in Phasen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Biotechnologie-Modulen Mikrobiologie; Wachstumskurven; Zahlen konstruiert",
      "lernziel": "Die vier Phasen des Bakterienwachstums verstehen: Lag, Log, stationär, Absterbephase.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn Bakterien anfangen zu teilen",
          "absaetze": [
            "Werden Bakterien in Nährmedium gegeben, teilen sie sich nicht sofort. Erst passen sie sich an (Lag-Phase, 0–2 Std.), dann vermehren sie sich exponentiell (Log-Phase, exponentielles Wachstum), bis Nährstoffe knapp werden (stationäre Phase, Wachstum = Absterberate), dann sterben mehr ab als neu entstehen (Absterbephase). Diese Kurve ist sigmoidal.",
            "In der Biotechnologie ist die Log-Phase für Produktion wertvoll: Hier vermehren sich Zellen schnell und produzieren oft auch Zielprotein."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welche Phase ist gemeint?",
          "paare": [
            {
              "links": "Eine Kultur von Escherichia coli wird angeimpft; nach 1 Stunde ist OD = 0,05 (optische Dichte).",
              "rechts": "Lag-Phase"
            },
            {
              "links": "Nach 4 Stunden: OD verdoppelt sich stündlich auf 0,4, 0,8, 1,6.",
              "rechts": "Log-Phase (exponentiell)"
            },
            {
              "links": "Nach 8 Stunden: OD = 3,0 und ändert sich nicht mehr, Nährstoffe sind knapp.",
              "rechts": "Stationäre Phase"
            },
            {
              "links": "Nach 12 Stunden: OD sinkt auf 2,8, viele Zellen sind tot.",
              "rechts": "Absterbephase"
            }
          ],
          "erklaerung": "Lag: Anpassung. Log: exponentielle Vermehrung. Stationär: Gleichgewicht. Absterbephase: Rückgang."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Kultur startet mit 1.000 Zellen. In der Log-Phase beträgt die Verdopplungszeit 20 Minuten. Wie viele Zellen nach 1 Stunde? Nach 2 Stunden?",
          "hinweis": "Nach 20 min verdoppelt. Nach 1 Std = 3 Verdopplungen: 1000 × 2³.",
          "felder": [
            {
              "label": "Nach 1 Stunde",
              "einheit": "Zellen",
              "loesung": 8000,
              "tol": 0
            },
            {
              "label": "Nach 2 Stunden",
              "einheit": "Zellen",
              "loesung": 64000,
              "tol": 0
            }
          ],
          "erklaerung": "Nach 20 min: 2.000. Nach 40 min: 4.000. Nach 60 min: 8.000 Zellen. Nach 120 min: 64.000 Zellen."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist es wichtig, die Wachstumsphasen zu kennen?",
          "optionen": [
            {
              "t": "Weil man in der Log-Phase ernten sollte, wenn der Stoff am höchsten konzentriert ist; in der stationären Phase sinkt Produktivität.",
              "ok": true
            },
            {
              "t": "Weil alle Phasen gleich produktiv sind.",
              "ok": false,
              "warum": "Nein, die Log-Phase ist am produktivsten."
            },
            {
              "t": "Weil die Absterbephase gewünscht ist.",
              "ok": false,
              "warum": "In der Absterbephase sinkt die Produktion."
            },
            {
              "t": "Weil Fermentation zu schnell ist.",
              "ok": false,
              "warum": "Die Phasen-Kenntnis hilft, Fermentation zu kontrollieren."
            }
          ],
          "erklaerung": "In einem Bioreaktor mit Kontrolle kann man die Log-Phase verlängern, indem man Nährstoffe nachfüttert."
        }
      ]
    },
    {
      "id": "Bt2",
      "titel": "Ausbeute in der Fermentation berechnen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Fermentations-Modulen; Verfahrenstechnik; Zahlen konstruiert",
      "lernziel": "Ausbeute (yield) und Produktivität berechnen: wieviel Produkt pro eingesetzte Ressource?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Fermentation ist eine Fabrik im Miniaturformat",
          "absaetze": [
            "In einem Bioreaktor mit 10 Litern Nährmedium wachsen Bakterien und produzieren ein Protein. Nach 20 Stunden werden die Zellen geerntet. Aus dem Überstand wird das Protein aufgereinigt. Ausbeute = Produktmenge (g) geteilt durch Substratmenge (g). Produktivität = Produktmenge pro Liter pro Stunde.",
            "Eine hohe Ausbeute ist wirtschaftlich: je mehr Produkt pro Nährstoff, desto billiger. Daher optimieren Verfahrens-Ingenieure ständig."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Bioreaktor mit 10 Litern und 50 g Glucose (Substrat). Nach Fermentation: 15 g Zellmasse, davon 2 g Zielprotein. Wie hoch ist die Protein-Ausbeute bezogen auf Glucose (g Protein / g Glucose)?",
          "hinweis": "Ausbeute = 2 g : 50 g.",
          "felder": [
            {
              "label": "Protein-Ausbeute",
              "einheit": "g/g",
              "loesung": 0.04,
              "tol": 0.001
            }
          ],
          "erklaerung": "2 : 50 = 0,04 g Protein pro g Glucose. Das sind 4 %. Mit optimierten Stämmen kann man auf 10–15 % kommen."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Fermentation dauert 24 Stunden und liefert 480 ml Kulturflüssigkeit. Darin sind 1,2 g Zielprotein. Wie hoch ist die Produktivität (mg Protein pro Liter pro Stunde)?",
          "hinweis": "1,2 g = 1200 mg. 480 ml = 0,48 l. Produktivität = 1200 : (0,48 × 24).",
          "felder": [
            {
              "label": "Produktivität",
              "einheit": "mg/(l·h)",
              "loesung": 103.5,
              "tol": 0.5
            }
          ],
          "erklaerung": "0,48 l × 24 h = 11,52 Liter·Stunden. 1200 : 11,52 ≈ 104 mg/(l·h). Das ist noch niedrig; optimierte Prozesse erreichen 1–10 g/(l·h)."
        },
        {
          "typ": "einteilen",
          "frage": "Welche Aussagen stimmen?",
          "kategorien": [
            "Stimmt",
            "Stimmt nicht"
          ],
          "items": [
            {
              "t": "Je höher die Ausbeute, desto teurer das Produkt.",
              "k": 1
            },
            {
              "t": "Produktivität berücksichtigt Zeit und Volumen.",
              "k": 0
            },
            {
              "t": "Eine Ausbeute von 50 % ist realistisch für den ersten Versuch.",
              "k": 1
            },
            {
              "t": "Fermentationsprozesse sind reproduzierbar, wenn man Temperatur und pH kontrolliert.",
              "k": 0
            }
          ],
          "hinweis": "Ausbeute und Produktivität sind zentrale Metriken. Hohe Ausbeute = billiges Produkt. Hohe Produktivität = schnelle Herstellung.",
          "erklaerung": "Frage: Welche Faktoren könnte man ändern, um die Ausbeute zu erhöhen?"
        }
      ]
    },
    {
      "id": "Bt3",
      "titel": "Chromatographie: Trennen und Aufreinigen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Biotechnologie-Modulen Analytik und Proteinaufreinigung; Methoden und Zahlen konstruiert",
      "lernziel": "Mit Gel-Filtrations-Chromatographie Proteine nach Größe trennen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wie man ein Zielmolekül aus der Suppe isoliert",
          "absaetze": [
            "Nach einer Fermentation gibt es im Überstand das Zielprotein (z.B. 50 kDa, 2 g/l), daneben aber hunderte andere Proteine, Glucose-Reste, Salze. Mit Gel-Filtrations-Chromatographie (auch Größen-Ausschluss-Chromatographie genannt) kann man Proteine nach Größe trennen: große Moleküle eluieren zuerst, kleine zuletzt.",
            "Mit einer Säule und Pufferfluss kann man die Fraktionen sammeln und das Zielprotein isolieren."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Chromatographie-Säule mit 50 ml Volumen lädt man mit 10 ml Rohkulturüberstand (5 g/l Zielprotein). Nach Aufreinigung sammelt man 8 ml Fraktion mit 4 g/l Zielprotein. Wie hoch ist die Ausbeute dieser Aufreinigung (Zielprotein am Ende : am Anfang)?",
          "hinweis": "Anfang: 10 ml × 5 g/l = 50 mg. Ende: 8 ml × 4 g/l = 32 mg.",
          "felder": [
            {
              "label": "Ausbeute",
              "einheit": "%",
              "loesung": 64,
              "tol": 0
            }
          ],
          "erklaerung": "32 mg : 50 mg = 64 %. Die Ausbeute ist das Zielprotein am Ende geteilt durch das Zielprotein am Anfang. Realistisch liegt sie bei Aufreinigungen oft bei 50 bis 80 %."
        },
        {
          "typ": "rechnen",
          "frage": "Eine andere Aufreinigung: Anfang 5 g Zielprotein, Ende 3 g Zielprotein (60 % Ausbeute). Der Reinheitsgrad ist 60 %. Wie viel Prozent von den 3 g Endprodukt ist das Zielprotein?",
          "hinweis": "Reinheitsgrad = Zielprotein-Menge : Gesamtprotein-Menge. 60 % × 3 g.",
          "felder": [
            {
              "label": "Zielprotein im Endprodukt",
              "einheit": "%",
              "loesung": 60,
              "tol": 0
            }
          ],
          "erklaerung": "60 % Reinheit bedeutet: von den 3 g sind 0,6 × 3 = 1,8 g das Zielprotein, 1,2 g sind Verunreinigungen."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist Aufreinigung ein kostspieliger Schritt?",
          "optionen": [
            {
              "t": "Weil man mit teuren Materialien, Säulen und automatischen Systemen arbeitet und mehrere Schritte braucht für hohe Reinheit.",
              "ok": true
            },
            {
              "t": "Weil das Zielprotein giftig ist.",
              "ok": false,
              "warum": "Es geht um die Kosten der Aufreinigung, nicht um Toxizität."
            },
            {
              "t": "Weil Chromatographie immer 100 % Ausbeute hat.",
              "ok": false,
              "warum": "Realistische Ausbeute ist 50–80 %; die Verluste sind Kosten."
            },
            {
              "t": "Weil man die Säule danach wegwerfen muss.",
              "ok": false,
              "warum": "Säulen können oft regeneriert werden; der Kostenfaktor ist die Zeit und die Materialien."
            }
          ],
          "erklaerung": "In der Praxis ist Aufreinigung oft das Teuerste am ganzen Prozess. Daher versuchen Biotechnologen, Fermentation und Zelldesign zu optimieren, um die Aufreinigung zu vereinfachen."
        }
      ]
    },
    {
      "id": "Bt4",
      "titel": "Eine Produktionsstrategie: Vom Labor zum Bioreaktor",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Fermentations- und Produktions-Modulen; Fallstudien; Beispiele konstruiert",
      "lernziel": "Planen: Wie bringt man ein laborerprobtes Verfahren in die Produktion? Dies ist anspruchsvoll.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Scale-up ist nicht einfach",
          "absaetze": [
            "Ein Forscher hat im Labor einen Stamm entwickelt, der ein wertvolles Protein in Schüttelkolben mit 1 l Ausbeute 2 g/l produziert. Jetzt soll es in einen 100-l-Bioreaktor. Aber: Temperaturgradienten, Sauerstoff-Transfer, pH-Drift sind im großen Maßstab ganz anders. Der Prozess kann zusammenbrechen.",
            "Scale-up ist ein eigenes Handwerk: Modellbildung, Pilot-Experimente, Risikoanalyse, Validierung."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Was muss man überprüfen beim Scale-up?",
          "paare": [
            {
              "links": "Braucht man im großen Maßstab mehr oder weniger Belüftung?",
              "rechts": "Mehr: Größere Volumen brauchen höhere Sauerstoff-Versorgung"
            },
            {
              "links": "Kann man die gleiche Temperatur wie im Labor halten?",
              "rechts": "Ja, aber man muss eine Kühlanlage installieren"
            },
            {
              "links": "Ist der pH im 100-l-Reaktor überall gleich?",
              "rechts": "Nicht automatisch; man braucht gute Rührung und Puffersystem"
            },
            {
              "links": "Reicht die Menge des Nährmediums?",
              "rechts": "Nein, für 100 l braucht man 100-mal mehr Rohstoffe als 1 l"
            }
          ],
          "erklaerung": "Scale-up ist nicht nur Vergrößerung; die Physik ändert sich. Jede Größenordnung braucht neue Validierung."
        },
        {
          "typ": "rechnen",
          "frage": "Im Labor: 1 l Kultur, 2 g/l Protein, Dauer 24 h. Beim Scale-up: 100 l mit dem gleichen Stamm. Wie viel g Protein insgesamt? Wie viel muss aber abgezogen werden für Aufreinigungsverluste (angenommen 60 % Ausbeute)?",
          "hinweis": "100 l × 2 g/l = 200 g. Mit 60 % Ausbeute: 200 × 0,6.",
          "felder": [
            {
              "label": "Rohproduktion",
              "einheit": "g",
              "loesung": 200,
              "tol": 0
            },
            {
              "label": "Nach Aufreinigung (60%)",
              "einheit": "g",
              "loesung": 120,
              "tol": 0
            }
          ],
          "erklaerung": "100 l × 2 = 200 g. Mit 60 % Ausbeute nur 120 g Zielprotein am Ende. Die 80 g Verlust müssen kompensiert werden durch höhere Rohproduktion oder bessere Aufreinigung."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist ein Pilot-Maßstab (10–50 l) wichtig vor dem Scale-up zu 1.000 l?",
          "optionen": [
            {
              "t": "Weil man bei dieser Größe schon mit realistischen Problemen zu rechnen hat (Temperatur, Sauerstoff, pH) aber noch schnell neue Versuche machen kann.",
              "ok": true
            },
            {
              "t": "Weil man damit schon Profit macht.",
              "ok": false,
              "warum": "Ein Pilot-Reaktor ist Forschung, nicht Produktion."
            },
            {
              "t": "Weil der große Reaktor zu teuer ist.",
              "ok": false,
              "warum": "Es geht nicht ums Geld, sondern ums Verstehen der Physik."
            },
            {
              "t": "Weil Labore keine Förderpumpen haben.",
              "ok": false,
              "warum": "Mit einer Pilot-Anlage kann man Rührung, Lüftung, Kontrolle realitätsgetreu simulieren."
            }
          ],
          "erklaerung": "Scale-up ist eine der schwierigsten Aufgaben in der Biotechnologie. Pilot-Maßstab ist das Brückenstück zwischen Labor und Fabrik."
        }
      ]
    },
    {
      "id": "Bt5",
      "titel": "Nachhaltigkeit: Grüne Biotechnologie",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Modulen Nachhaltigkeit und Ethik in der Biotechnologie; Fallstudien",
      "lernziel": "Biotechnologische Verfahren bewerten: Sind sie sauber? Wirtschaftlich? Fair?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Nicht alle Fermentationen sind grün",
          "absaetze": [
            "Biotechnologie als ‚grüne Chemie' verspricht: statt erdölbasierter Synthese mit giftigen Lösemitteln einfach Zellen arbeiten lassen. Aber: Ein Bioreaktor braucht viel Wasser, Energie zum Rühren und Kühlen, Rohstoffe (Zucker). Wenn die Energie aus Kohle kommt, ist die Bilanz nicht grüner als klassische Chemie.",
            "Echte Nachhaltigkeit heißt: Erneuerbare Energien, Abfallminderung, faire Rohstoffbeschaffung."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Ist das ein nachhaltiger Prozess?",
          "kategorien": [
            "Ja",
            "Nein"
          ],
          "items": [
            {
              "t": "Insulin-Herstellung via Gentech-Bakterien statt Schweine-Bauchspeicheldrüsen",
              "k": 0
            },
            {
              "t": "Ein Bioreaktor, betrieben mit Kohle-Strom und billigem Mais von Monokulturen",
              "k": 1
            },
            {
              "t": "Ein Prozess, der 50 % weniger Wasser braucht und die Abfälle recycelt",
              "k": 0
            },
            {
              "t": "Biotechnologie-Rohstoffe aus Palmöl-Plantagen mit Regenwald-Rodung",
              "k": 1
            }
          ],
          "hinweis": "Nachhaltig = umweltschonend + wirtschaftlich + sozial gerecht. Biotechnologie ist nur dann grün, wenn alle drei Säulen passen.",
          "erklaerung": "Frage: Wo könnte dein Land Biotechnologie nachhaltig nutzen?"
        },
        {
          "typ": "wahl",
          "frage": "Ein Unternehmen hat zwei Optionen: A) Protein aus Bioreaktor (Strom aus Wind, Zucker aus lokalem Anbau), B) Protein aus Bakterien-Fermentation (Strom aus Kohle, Glucose von Großplantagen). Welche sollte es wählen?",
          "optionen": [
            {
              "t": "A ist nachhaltiger, auch wenn sie anfangs teurer ist. B ist billiger kurzfristig, schadet aber langfristig.",
              "ok": true
            },
            {
              "t": "B ist grüner weil es Biotechnologie ist.",
              "ok": false,
              "warum": "Biotechnologie ist nicht automatisch grün; die Energie-Quelle zählt."
            },
            {
              "t": "A ist besser, aber nur wenn der Preis gleich ist.",
              "ok": false,
              "warum": "Langfristig ist A besser, selbst wenn sie teurer ist; Nachhaltigkeit hat einen Wert."
            },
            {
              "t": "Beide sind gleich, weil Fermentation immer grün ist.",
              "ok": false,
              "warum": "Fermentation mit Kohle-Strom ist nicht grüner als klassische Chemie."
            }
          ],
          "erklaerung": "Biotechnologie kann Teil der Lösung für Nachhaltigkeit sein – aber nur mit erneuerbarer Energie, gerechter Rohstoffbeschaffung und Abfall-Management."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Bt6",
      "titel": "Bioreaktor-Steuerung: Wie man die Parameter reguliert (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: BSc Molekulare Biotechnologie, HSZG Zittau/Görlitz (2020). Der Studiengang ist bundesweit sehr ähnlich; Regelstudienzeit 3 Jahre.",
    "punkte": [
      "Im 1. Semester stehen Zellbiologie, Biochemie (Grundlagen), Mathematik und Physik für Biotechnologen, Einführung in die Biotechnologie.",
      "Im 2. Semester: Mikrobiologie, Biochemie Vertiefung, Analytische Chemie, Biotechnologie Praktika.",
      "Im 3. Semester: Fermentation und Bioreaktor-Praxis, Genetik, Protein-Aufreinigung, Labortechnik.",
      "Im 4.–6. Semester: Spezialmodule (Zell-Kultur, Genomik), Praktika, Bachelorarbeit.",
      "Das Fach hat rund 13.409 Studierende, etwa 60 % Frauen und 28 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Arbeitsstunden. Im 1. Semester etwa 30 SWS; insgesamt 180 Punkte über 3 Jahre."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Es ist nicht Medizin und nicht pure Biologie.",
        "Biotechnologie ist Handwerk mit Naturwissenschaft: Labor ist zentral."
      ],
      [
        "Praktika sind vom 1. Semester an dabei.",
        "Es ist nicht nur Vorlesung; ab Sem. 2 gibt es Laborbescheinigungen."
      ],
      [
        "Mathematik und Modelle sind wichtig.",
        "Fermentation braucht Verständnis für Kinetik, Thermodynamik, Bilanzierung."
      ],
      [
        "Es gibt viele Karrierepfade: Pharma, Chemie, Umwelt.",
        "Nicht nur Fermentation; auch Zell-Kultur, Gentech, grüne Verfahren."
      ],
      [
        "Abbruch: 15–20 % im BSc Biotechnologie (Schätzung).",
        "Manche mögen Laborbescheinigungen nicht, andere finden die Mathematik zu schwer. Früher Abbruch allgemein: etwa 11,8 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Pharmazie und Biotech-Industrie: Protein-Produktion, Zelltherapie.",
      "Chemische Industrie: Green Chemistry, Bio-basierte Rohstoffe.",
      "Umweltbiotechnologie: Kläranlage, Bodenreparatur.",
      "Forschung: Universitäts-Labs, Forschungsinstitute.",
      "Stellen- und Gehaltszahlen nur für größere Gruppen; einzelne Fachzahlen liegen nicht vor."
    ],
    "zahlen": [
      [
        "13.409",
        "Studierende der Biotechnologie (Wintersemester 2025/26)"
      ],
      [
        "3",
        "Jahre Regelstudienzeit (Bachelor)"
      ],
      [
        "24",
        "Punkte Praktika typisch pro Semester in BSc-Programmen"
      ]
    ],
    "zahlenQuelle": "Quellen: Modulhandbuch BSc Molekulare Biotechnologie HSZG (2020); Statistisches Bundesamt (Studierende); Biotechnologie-Fachverbände."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "ernaehrung",
  "name": "Ernährungswissenschaft",
  "farbe": "#d4c89f",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 2v12M2 8h12M14 8c0 1 1 2 1 2s1-1 1-2\"/><path d=\"M4 14l1 2M12 14l-1 2\"/>",
  "dozent": "Prof. Dr. Leitzmann",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert. Kein medizinischer Rat.",
  "kurz": "Nährstoffe verstehen, Menschen gesünder ernähren.",
  "arbeitsweise": {
    "titel": "Wie Ernährungswissenschaft arbeitet",
    "absaetze": [
      "Ernährungswissenschaft ist Biochemie + Epidemiologie + Beratung: Wie wirken Nährstoffe im Körper, wie ist die Versorgung in Bevölkerungen, wie begleitet man Menschen zu gesünderer Ernährung? Der Bachelor dauert 3–4 Jahre.",
      "Im 1. Semester stehen Biochemie, Anatomie, allgemeine Ernährungslehre und Lebensmittelchemie. Es ist viel Naturwissenschaft und auch Statistik.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Nährstoff-Bedarfe berechnen: Kalorien, Proteine, Fett, Kohlenhydrate.",
      "Eine Ernährungsbilanz machen: Einnahmen und Ausgaben.",
      "Mangelsymptome erkennen: Eisenmangel, Vitamin-D-Mangel und andere.",
      "Eine Ernährungsberatung planen: Ziele setzen, Hürden erkennen.",
      "Epidemiologie: Adipositas, Mangelernährung, Diät-Mythen."
    ],
    "fussnote": "Quellen: Elmadfa & Leitzmann, Ernährung des Menschen; WHO Ernährungsleitlinien; Studienordnungen. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "En1",
      "titel": "Energiebedarf berechnen: Basal und aktiv",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Ernährungswissenschaft-Modulen; Harris-Benedict, PAL-Faktor; Zahlen konstruiert",
      "lernziel": "Den Grund- und Gesamtumsatz einer Person schätzen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jeder Mensch braucht unterschiedlich viel",
          "absaetze": [
            "Der Grundumsatz ist die Energie, die der Körper in Ruhe braucht (Herzschlag, Atmung, Zellarbeit). Eine 65 kg-Frau hat ungefähr 1.400 kcal/Tag Grundumsatz, ein 80 kg-Mann etwa 1.800. Dazu kommt die Aktivität: Mit Sport 1,5× höher, ohne Sport 1,2× höher. So ergibt sich der Gesamtumsatz.",
            "Mit diesem Wert kann der Ernährungsberater dann sagen: Für Gewichtsverlust iss 500 kcal weniger täglich, das ist sicher und führt zu etwa 0,5 kg pro Woche Gewichtsverlust."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Frau, 55 Jahre, 60 kg, Grundumsatz etwa 1.400 kcal/Tag. Sie sitzt viel (PAL 1,3). Was ist ihr Gesamtumsatz?",
          "hinweis": "1.400 × 1,3",
          "felder": [
            {
              "label": "Gesamtumsatz",
              "einheit": "kcal/Tag",
              "loesung": 1820,
              "tol": 0
            }
          ],
          "erklaerung": "1.400 × 1,3 = 1.820 kcal/Tag. Für Gewichtsverlust: 1.820 − 500 = 1.320 kcal/Tag führt zu 0,5 kg/Woche Gewichtsverlust (3.500 kcal = 0,5 kg Fett)."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Mann, 45 Jahre, 85 kg, sitzt tagsüber und trainiert 3× pro Woche (PAL 1,6). Grundumsatz etwa 1.850. Gesamtumsatz?",
          "hinweis": "1.850 × 1,6",
          "felder": [
            {
              "label": "Gesamtumsatz",
              "einheit": "kcal/Tag",
              "loesung": 2960,
              "tol": 0
            }
          ],
          "erklaerung": "1.850 × 1,6 = 2.960 kcal/Tag. Ein höherer PAL-Faktor (Bewegung, Sport) erhöht den Bedarf deutlich."
        },
        {
          "typ": "wahl",
          "frage": "Ein Ernährungsberater sagt zu einem Patienten: ‚Sie brauchen 2.000 kcal pro Tag.' Ist das individualisiert?",
          "optionen": [
            {
              "t": "Nein, das ist eine Faustregel; der Bedarf hängt von Alter, Gewicht, Aktivität und Stoffwechsel ab.",
              "ok": true
            },
            {
              "t": "Ja, das ist der Standard für alle.",
              "ok": false,
              "warum": "2.000 kcal ist eine Faustregel für Erwachsene, aber nicht individualisiert."
            },
            {
              "t": "Nein, aber auch nicht falsch für viele Menschen.",
              "ok": false,
              "warum": "Vielen passt 2.000, aber es kann 1.500–3.000 sein; zu ungenau."
            },
            {
              "t": "Ja, aber nur für Frauen.",
              "ok": false,
              "warum": "Auch das ist nicht generalisierbar."
            }
          ],
          "erklaerung": "Ernährungsberatung sollte immer individualisiert sein. Erst berechnen, dann planen."
        }
      ]
    },
    {
      "id": "En2",
      "titel": "Nährstoff-Zusammensetzung: Makro und Mikro",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Ernährungslehre; Nährstoff-Tabellen; Zahlen konstruiert",
      "lernziel": "Protein, Fett, Kohlenhydrate und wichtige Vitamine in einer Mahlzeit berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Balance für Gesundheit",
          "absaetze": [
            "Eine erwachsene Person braucht täglich etwa 50–60 g Protein, 50–70 g Fett, 200–300 g Kohlenhydrate (je nach Aktivität). Dazu Vitamine (Vitamin C, D, B12 besonders wichtig) und Mineralstoffe (Eisen, Calcium, Jod, Magnesium).",
            "Mit einer ausgewogenen Ernährung (Obst, Gemüse, Vollkorn, Milch, Fisch/Fleisch) deckt man die meisten Bedarfe. Aber: Manche Menschen (Veganer, Schwangere, Raucher) brauchen spezielle Aufmerksamkeit."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Mahlzeit: 150 g Hähnchen-Brust (25 g Protein), 200 g Kartoffeln (5 g Protein, 50 g Kohlenhydrate), 50 g Öl (45 g Fett). Summe Makros in dieser Mahlzeit?",
          "hinweis": "Protein: 25 + 5. Fett: 45. Kohlenhydrate: 50.",
          "felder": [
            {
              "label": "Protein",
              "einheit": "g",
              "loesung": 30,
              "tol": 0
            },
            {
              "label": "Fett",
              "einheit": "g",
              "loesung": 45,
              "tol": 0
            },
            {
              "label": "Kohlenhydrate",
              "einheit": "g",
              "loesung": 50,
              "tol": 0
            }
          ],
          "erklaerung": "30 g Protein + 45 g Fett + 50 g Kohlenhydrate. Energetisch: 30×4 + 45×9 + 50×4 = 120 + 405 + 200 = 725 kcal."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Person konsumiert täglich: 1.800 kcal, davon 50 % Kohlenhydrate, 20 % Protein, 30 % Fett. Wie viel Gramm pro Makro? (1 g Kohlenhydrat / Protein = 4 kcal, 1 g Fett = 9 kcal)",
          "hinweis": "KH: 1800 × 0,5 : 4. Protein: 1800 × 0,2 : 4. Fett: 1800 × 0,3 : 9.",
          "felder": [
            {
              "label": "Kohlenhydrate",
              "einheit": "g",
              "loesung": 225,
              "tol": 0
            },
            {
              "label": "Protein",
              "einheit": "g",
              "loesung": 90,
              "tol": 0
            },
            {
              "label": "Fett",
              "einheit": "g",
              "loesung": 60,
              "tol": 0
            }
          ],
          "erklaerung": "900 : 4 = 225 g KH. 360 : 4 = 90 g Protein. 540 : 9 = 60 g Fett. Summe: 225×4 + 90×4 + 60×9 = 1.800 kcal."
        },
        {
          "typ": "wahl",
          "frage": "Ein Marketing-Text sagt: ‚Fettfrei = Gesund.' Ist das richtig?",
          "optionen": [
            {
              "t": "Nein, der Körper braucht Fett für Hormone und Vitamin-Resorption; das Problem ist zu viel Fett und die Art.",
              "ok": true
            },
            {
              "t": "Ja, Fett ist immer schlecht.",
              "ok": false,
              "warum": "Nein, Fett ist essentiell; Menge und Typ zählen."
            },
            {
              "t": "Nein, aber schlecht ist Zucker-Frei, nicht Fett-Frei.",
              "ok": false,
              "warum": "Zu viel Zucker ist auch problematisch, aber Fett ist nicht grundsätzlich schlecht."
            },
            {
              "t": "Fett-frei Produkte haben oft mehr Zucker statt Fett.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Nein, der Körper braucht Fett für Hormone und Vitamin-Resorption; das Problem ist zu viel Fett und die Art."
            }
          ],
          "erklaerung": "Ernährung ist Ausgleich: nicht zu viel von einem, nicht zu wenig von einem anderen. Fett ist lebenswichtig; die Wahl der Quelle zählt (Omega-3, nicht Transfette)."
        }
      ]
    },
    {
      "id": "En3",
      "titel": "Vitaminmangel-Symptome erkennen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Ernährungslehre und Klinische Ernährung; Mangelsymptome; Beispiele konstruiert",
      "lernziel": "Typische Symptome von Vitamin- und Mineralstoff-Mangel zuordnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn die Nährstoffe fehlen",
          "absaetze": [
            "Vitamin-C-Mangel (Skorbut): Zahnfleischbluten, Wund-Heilung gestört. Vitamin-D-Mangel: Knochenerweichung (Rachitis bei Kindern, Osteomalazie bei Erwachsenen), Muskelschwäche. Eisenmangel: Anämie, Müdigkeit, blasse Haut. B12-Mangel: Nervenschäden, Gedächtnisstörung.",
            "Diese Symptome können auf viele Ursachen hinweisen; aber bei bestimmten Gruppen (Veganer, alte Menschen, schlechte Ernährung) sollte man an Mangel denken."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welches Vitamin ist gemeint?",
          "paare": [
            {
              "links": "Zahnfleisch blutet, schlechte Wundheilung",
              "rechts": "Vitamin C"
            },
            {
              "links": "Knochenschmerz, Muskelschwäche, erhöhtes Infektrisiko",
              "rechts": "Vitamin D"
            },
            {
              "links": "Nervenschmerzen in den Händen, Gedächtnis schlecht",
              "rechts": "Vitamin B12"
            },
            {
              "links": "Müdigkeit, Atemnot, blasse Haut, Haarausfall",
              "rechts": "Eisen (Mineral, nicht Vitamin)"
            }
          ],
          "erklaerung": "Jeder Nährstoff hat spezifische Symptome. Bluttest bestätigt den Verdacht."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Veganierin hat Vitamin-B12-Spiegel von 150 pg/ml (normal > 200). Um wie viel ist er unter dem Normal-Minimum?",
          "hinweis": "200 − 150 = 50. (200 − 150) : 200",
          "felder": [
            {
              "label": "B12-Mangel",
              "einheit": "pg/ml",
              "loesung": 50,
              "tol": 0
            },
            {
              "label": "Prozentual unter Normal",
              "einheit": "%",
              "loesung": 25,
              "tol": 0
            }
          ],
          "erklaerung": "150 ist 50 pg/ml unter 200 (25 %). Dieser Veganer braucht B12-Supplementierung oder angereicherte Lebensmittel."
        },
        {
          "typ": "wahl",
          "frage": "Ein Arzt misst bei einem Patienten niedrige Vitamin-D-Spiegel (10 ng/ml, normal > 30). Der Patient sagt: ‚Ich sitze viel drinnen.' Ist das die Erklärung?",
          "optionen": [
            {
              "t": "Ja, wahrscheinlich; Vitamin D wird von UV-Strahlung in der Haut produziert, wenig Sonne = niedriges D.",
              "ok": true
            },
            {
              "t": "Nein, es ist sicher eine Nierenerkrankung.",
              "ok": false,
              "warum": "Möglich, aber weniger wahrscheinlich."
            },
            {
              "t": "Nein, Sonnenlicht hat mit Vitamin D nichts zu tun.",
              "ok": false,
              "warum": "Doch: Unter UV-Strahlung bildet die Haut Vitamin D, deshalb ist Sonnenlicht wichtig."
            },
            {
              "t": "Nein, Vitamin-D-Mangel gibt es nicht in diesem Jahrhundert.",
              "ok": false,
              "warum": "Leider gibt es ihn; viele Menschen sind betroffen."
            }
          ],
          "erklaerung": "Vitamin-D-Mangel ist weit verbreitet, auch in Industrieländern, weil viele drinnen arbeiten und wenig Fisch/Öl essen. 20–30 Minuten Sonne täglich hilft."
        }
      ]
    },
    {
      "id": "En4",
      "titel": "Eine Ernährungsberatung planen: Ziele, Hürden, Tracking",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Ernährungsberatungs-Modulen; Verhaltenswissenschaft; Fälle konstruiert",
      "lernziel": "Mit einem Patienten realistische Ziele setzen und Hindernisse überwinden. Dies ist anspruchsvoll.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wissen ist nicht genug",
          "absaetze": [
            "Ein Ernährungsberater sagt oft zu einem Adipösen: ‚Ess weniger, beweg dich mehr, verlier ein Kilogramm pro Woche.' Das funktioniert nicht. Warum? Der Patient kennt das schon; das Problem ist die Umsetzung. Hürden sind: Heißhunger, soziales Umfeld (Familie isst anders), wenig Zeit, Stress führt zu Comfort-Food.",
            "Gute Beratung schaut auf die Hürden: Was ist deine größte Herausforderung? Dann nicht Verbote, sondern Ersatz: Statt Chips, was kannst du stattdessen snacken?"
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Hürde → Strategie",
          "paare": [
            {
              "links": "Ich bin zu beschäftigt zum Kochen",
              "rechts": "Meal-Prep an Sonntag, einfache Rezepte, Tiefkühl-Gemüse"
            },
            {
              "links": "Meine Familie isst Junk-Food, ich fühle mich isoliert",
              "rechts": "Gemeinsame Ziele mit der Familie, langsame Umstellung, Kompromisse"
            },
            {
              "links": "Ich habe Heißhunger auf Süßes",
              "rechts": "Kleine Mengen erlauben statt verbot, langsam reduzieren, Ersatze (Obst)"
            },
            {
              "links": "Ich speise oft auswärts, keine Kontrolle",
              "rechts": "Mit Restaurant vorwählen, fragen nach Zubereitungsart, Portion-Kontrolle"
            }
          ],
          "erklaerung": "Jeder Mensch ist anders. Lösungen müssen zum Leben passen."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Patient wiegt 100 kg, Ziel ist 85 kg (15 kg Gewichtsverlust). Realistisch: 0,5 kg pro Woche. Wie viele Wochen braucht das? Wie viele Monate?",
          "hinweis": "15 : 0,5 = 30 Wochen. 30 : 4 ≈ 7,5 Monate.",
          "felder": [
            {
              "label": "Wochen",
              "einheit": "",
              "loesung": 30,
              "tol": 0
            },
            {
              "label": "Monate",
              "einheit": "",
              "loesung": 7.5,
              "tol": 0.5
            }
          ],
          "erklaerung": "0,5 kg pro Woche = 2 kg pro Monat. 15 kg : 2 = 7,5 Monate (etwa 30 Wochen). Das ist eine langfristige Reise, nicht schnell."
        },
        {
          "typ": "wahl",
          "frage": "Ein Patient sagt: ‚Ich halte das nicht durch, die Diät ist zu restriktiv.' Der Berater antwortet:",
          "optionen": [
            {
              "t": "‚Okay, was könntest du statt des ganzen Verzichts machen? Welche kleine Änderung ist realistisch?'",
              "ok": true
            },
            {
              "t": "'Du musst dich einfach zusammenreißen.'",
              "ok": false,
              "warum": "Das ist unsensibel und funktioniert nicht."
            },
            {
              "t": "'Mach eine andere Diät, vielleicht Low-Carb ist einfacher.'",
              "ok": false,
              "warum": "Diät-Hopping hilft nicht; das Problem ist Umsetzung, nicht die Methode."
            },
            {
              "t": "'Willst du denn abnehmen oder nicht?'",
              "ok": false,
              "warum": "Das ist eine Schuldige-Frage; nicht hilfreich."
            }
          ],
          "erklaerung": "Ernährungsberatung ist kein Schuldige, sondern Unterstützung. Der Berater arbeitet mit dem Patienten, nicht gegen ihn. Kleine, haltbare Änderungen schlagen groß ambitionierte Ziele."
        }
      ]
    },
    {
      "id": "En5",
      "titel": "Adipositas-Epidemiologie: Ein Phänomen verstehen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Epidemiologie und Public Health; Statistiken; Fallstudien",
      "lernziel": "Warum wurde Übergewicht ein großes Problem? Die Faktoren verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine stille Epidemie",
          "absaetze": [
            "In 1970 waren etwa 15 % der Deutschen übergewichtig (BMI > 25). Heute sind es etwa 60 %. Warum? Zucker und verarbeitete Lebensmittel überall, Portion-Größen sind gewachsen, Menschen sitzen viel (Autos, Büros), Stress und schlechte Schlaf führen zu Comfort-Food.",
            "Dies ist nicht ein Individuen-Problem (‚Leute sollten weniger essen'), sondern ein System-Problem (Lebensmittel-Industrie, Stadt-Planung, Arbeitskultur). Prävention ist Public Health, nicht nur Diät."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Wenn 60 % der Bevölkerung übergewichtig sind und 20 % adipös (BMI > 30), wie viele von 1.000 Menschen sind im Normal-Bereich (BMI 18,5–25)?",
          "hinweis": "100 % − 60 % = 40 % Normal-Bereich. 40 % × 1000.",
          "felder": [
            {
              "label": "Im Normal-Bereich",
              "einheit": "von 1.000",
              "loesung": 400,
              "tol": 0
            }
          ],
          "erklaerung": "60 % übergewichtig + 40 % gesundes Gewicht = 100 %. Also 400 von 1.000 im Normal-Bereich. Das ist weniger als die Hälfte; alarmierend."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Kampagne reduziert Adipositas-Rate in einer Stadt von 25 % auf 20 % (5 Prozentpunkte). Bei 500.000 Einwohnern, wie viele Menschen wurden vor Adipositas bewahrt?",
          "hinweis": "5 % × 500.000",
          "felder": [
            {
              "label": "Menschen geholfen",
              "einheit": "",
              "loesung": 25000,
              "tol": 0
            }
          ],
          "erklaerung": "5 % von 500.000 = 25.000 Menschen. Eine kleine Kampagne mit großem Impact."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist die Zucker-Industrie oft stärker als Public-Health-Kampagnen?",
          "optionen": [
            {
              "t": "Weil Zucker-Produkte profitabel sind und viel Geld in Werbung fließt; Public Health hat weniger Budget.",
              "ok": true
            },
            {
              "t": "Weil Zucker gesund ist.",
              "ok": false,
              "warum": "Nein, in Mengen problematisch."
            },
            {
              "t": "Weil Menschen nicht abnehmen wollen.",
              "ok": false,
              "warum": "Viele wollen, aber System-Faktoren machen es schwer."
            },
            {
              "t": "Weil Regierungen nicht investieren.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil Zucker-Produkte profitabel sind und viel Geld in Werbung fließt; Public Health hat weniger Budget."
            }
          ],
          "erklaerung": "Adipositas-Prävention braucht politische Unterstützung: Zuckersteuern, weniger Junk-Food-Werbung in Schulen, mehr Sport-Kurse, Stadt-Planung für Bewegung. Allein Ernährungsberatung ist nicht genug."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "En6",
      "titel": "Allergie und Intoleranz: Unterscheidung und Beratung (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: BSc Ernährungswissenschaft, typische Studienordnung (z.B. Universität Bonn, Friedrich-Schiller-Universität Jena). Der Studiengang dauert 3–4 Jahre.",
    "punkte": [
      "Im 1. Semester stehen Allgemeine Ernährungslehre, Lebensmittelchemie, Biochemie, Anatomi und Physiologie.",
      "Im 2. Semester: Ernährungsmedizin, Lebensmittel-Toxikologie, Epidemiologie und Statistik, Praktika (Lebensmittel-Analyse).",
      "Im 3. Semester: Ernährungsberatung und Kommunikation, Public Health Nutrition, Spezialisierungs-Praktika, Bachelor-Thesis.",
      "Das Fach hat rund 7.659 Studierende, etwa 81 % Frauen und 15 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Arbeitsstunden. Im 1. Semester etwa 24 SWS; insgesamt 180 Punkte über 3 Jahre."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Es ist nicht Kochen, sondern Wissenschaft.",
        "Ernährung ist Biochemie, Epidemiologie, Psychologie; Rezepte sind Werkzeuge, nicht Ziel."
      ],
      [
        "Praktika sind vom 1. Semester an dabei.",
        "Labor-Blutbilder analysieren, Lebensmittel untersuchen; nicht nur Vorlesung."
      ],
      [
        "Es gibt viele Karrierepfade: Beratung, Forschung, Industrie.",
        "Nicht nur Ernährungsberater; auch Lebensmittel-Entwicklung, Kampagnen, Wissenschaft."
      ],
      [
        "Adipositas und Mangel sind beide Probleme.",
        "Reiche Länder haben zu viel, arme Länder zu wenig; beide sind schlecht."
      ],
      [
        "Abbruch: 15–20 % im BSc Ernährungswissenschaft (Schätzung).",
        "Manche mögen nicht rechnen, andere finden die Statistik zu schwer. Früher Abbruch allgemein: etwa 11,8 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Ernährungsberatung in Praxen und Kliniken.",
      "Lebensmittel-Industrie: Produktentwicklung, Qualitätskontrolle.",
      "Public Health: Kampagnen, Leitlinien, Forschung.",
      "Universität: Forschung in Ernährung und Metabolismus.",
      "Stellen- und Gehaltszahlen nur für größere Gruppen; einzelne Fachzahlen liegen nicht vor."
    ],
    "zahlen": [
      [
        "7.659",
        "Studierende der Ernährungswissenschaft (Wintersemester 2025/26)"
      ],
      [
        "30",
        "Leistungspunkte pro Semester typisch"
      ],
      [
        "81 %",
        "Frauenanteil"
      ]
    ],
    "zahlenQuelle": "Quellen: Elmadfa & Leitzmann, Ernährung des Menschen; WHO Ernährungsleitlinien; Statistisches Bundesamt (Studierende); Ernährung-Fachverbände."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "fahrzeugtechnik",
  "name": "Fahrzeugtechnik",
  "farbe": "#a85628",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M5 11h14M7 11v3h10v-3\"/><circle cx=\"9\" cy=\"14\" r=\"1.5\" fill=\"currentColor\"/><circle cx=\"15\" cy=\"14\" r=\"1.5\" fill=\"currentColor\"/><path d=\"M6 9h2V7h8v2h2\"/>",
  "dozent": "Prof. Dr. Martin Fischer",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Zahlenbeispiele konstruiert, Werte nachgerechnet.",
  "kurz": "Autos von Motor bis Räder verstehen und entwickeln.",
  "arbeitsweise": {
    "titel": "Wie Fahrzeugtechnik arbeitet",
    "absaetze": [
      "Fahrzeugtechnik verbindet Thermodynamik (Motor), Mechanik (Fahrwerk, Getriebe), Aerodynamik (Luftwiderstand) und Elektronik (Steuerung, Assistenzsysteme). Im Studium rechnet man Verbrauch, Leistung, Fahrwiderstände. Die Projekte reichen von Motor-Simulationen bis zum kompletten Fahrzeug-Design (CAD, Prototyping).",
      "Die Aufgaben dieser Seite zeigen Motorleistung, Verbrauch, Fahrwiderstände (Rollen-, Luft-, Steigungswiderstand) und Effizienz.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Motorleistung und Verbrauch: Wie effizient ist ein Diesel gegen Benzin?",
      "Fahrwiderstände: Rollen-, Luft-, Steigungswiderstand addieren.",
      "Getriebe übersetzen: Warum nicht einfach immer den gleichen Gang?",
      "Bremsenergie und Rekuperation: Das Bremsen ausnutzen.",
      "Fahrzeugsicherheit: Strukturen, Crashtest, Assistenzsysteme."
    ],
    "fussnote": "Quellen: Studienordnung Bachelor Automobilproduktion und -technik, TU Chemnitz (2018); Fahrwerkhandbuch (Springer, 7. Aufl. 2013), Kap. Grundlagen, Antrieb, Fahrwerk; Roloff/Matek, Maschinenelemente. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Fa1",
      "titel": "Motorleistung und Verbrauch",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Fahrwerkhandbuch, Kap. Antrieb (Motor, Leistung, Verbrauch); Zahlen konstruiert",
      "lernziel": "Verstehen, wie Motorleistung mit Verbrauch zusammenhängt.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Leistung und Verbrauch sind verwandt",
          "absaetze": [
            "Ein Motor mit hoher Leistung P (in kW oder PS; 1 PS = 0,735 kW) braucht viel Brennstoff. Die Effizienz η sagt, wie viel Brennstoff-Energie in Bewegung umgewandelt wird. Ein moderner Benziner hat η ≈ 30 %, ein Diesel η ≈ 35 %. Der Rest wird Wärme (Kühlsystem) und Abgase. Der Verbrauch V (in Litern pro 100 km) hängt von Leistung und Effizienz ab.",
            "Ein kleiner Motor (50 kW) braucht weniger Sprit als ein großer (150 kW). Aber auch die Fahrweise zählt: Ständiges Bremsen und Beschleunigen kostet mehr als ruhiges Fahren. Deshalb gibt es das Prüfverfahren WLTP (Worldwide Harmonized Light-Duty Test Procedure) für Verbrauchsmessungen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Auto mit 2 Liter Diesel-Motor hat Nennleistung 100 kW. Der Diesel hat typisch η = 35 % Effizienz. Bei vollständiger Verbrennung: 1 Liter Diesel = 36 MJ Energie. Wie viel Energie wird in 1 Stunde Betrieb bei Nennlast umgewandelt? Wie viel wird Wärme? Wie viel Liter Diesel pro Stunde?",
          "hinweis": "Nutzenergie = P · t = 100 kW · 3600 s. Zugeführte Energie = Nutz : η. Spritverbrauch = Zugeführt : 36 MJ.",
          "felder": [
            {
              "label": "Nutzenergie",
              "einheit": "MJ",
              "loesung": 360,
              "tol": 0
            },
            {
              "label": "Zugeführte Energie",
              "einheit": "MJ",
              "loesung": 1028.6,
              "tol": 1
            },
            {
              "label": "Spritverbrauch",
              "einheit": "L/h",
              "loesung": 28.6,
              "tol": 0.5
            }
          ],
          "erklaerung": "P · t = 100 · 3600 = 360 MJ Nutzenergie. 360 : 0,35 ≈ 1028,6 MJ zugeführt. 1028,6 : 36 ≈ 28,6 Liter Diesel pro Stunde. Bei 100 km/h (100 km in 1 Stunde) wären das 28,6 L/100 km. Das ist sehr hoch, weil Volllast angenommen ist; im Alltag fährt man meist in Teillast."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Benziner (η = 30 %, 1 Liter Benzin = 34 MJ) und ein Diesel (η = 35 %, 1 Liter Diesel = 36 MJ) geben beide eine Stunde lang 50 kW an die Räder ab. Wie viel Liter Benzin und wie viel Liter Diesel brauchen sie pro Stunde?",
          "hinweis": "Nutzenergie = 50 kW · 3600 s = 180 MJ. Zugeführte Energie = Nutzenergie : η. Liter = Energie : Energiegehalt je Liter.",
          "felder": [
            {
              "label": "Benziner",
              "einheit": "L/h",
              "loesung": 17.6,
              "tol": 0.3
            },
            {
              "label": "Diesel",
              "einheit": "L/h",
              "loesung": 14.3,
              "tol": 0.3
            },
            {
              "label": "Mehrverbrauch des Benziners",
              "einheit": "%",
              "loesung": 23,
              "tol": 3
            }
          ],
          "erklaerung": "Nutzenergie 180 MJ. Benziner: 180 : 0,30 = 600 MJ, 600 : 34 ≈ 17,6 L/h. Diesel: 180 : 0,35 ≈ 514 MJ, 514 : 36 ≈ 14,3 L/h. Der Benziner braucht bei gleicher Leistung etwa 23 % mehr Kraftstoff, weil sein Wirkungsgrad niedriger ist und Benzin weniger Energie je Liter enthält."
        },
        {
          "typ": "wahl",
          "frage": "Warum hat ein Diesel-Auto besseren Verbrauch als ein Benziner (gleiche Leistung)?",
          "optionen": [
            {
              "t": "Weil Diesel eine höhere Effizienz hat (35 % vs. 30 %) und einen höheren Energiegehalt (36 MJ/L vs. 34 MJ/L). Das ist Physik: Dieselmotoren nutzen einen größeren Teil der Verbrennungsenergie.",
              "ok": true
            },
            {
              "t": "Weil Diesel-Autos schwerer sind.",
              "ok": false,
              "warum": "Das stimmt nicht als Grund: Ein Diesel ist meist sogar etwas schwerer, und das Gewicht erklärt den Unterschied bei gleicher Leistung nicht."
            },
            {
              "t": "Weil Dieselfahrer langsamer fahren.",
              "ok": false,
              "warum": "Das ist Fahrweise, nicht die Technik."
            },
            {
              "t": "Weil Diesel-Motoren kleiner sind.",
              "ok": false,
              "warum": "Bei gleicher Leistung ist ein Diesel nicht kleiner, oft sogar größer."
            }
          ],
          "erklaerung": "Thermodynamik: Diesel-Motoren (Kompressionszündung) haben höheres Kompressionsverhältnis als Benziner (Fremdzündung). Das erhöht die Effizienz. Deshalb: Diesel ≈ 35 % η, Benzin ≈ 30 % η. Dafür ist der Diesel schwerer und in der Anschaffung teurer."
        }
      ]
    },
    {
      "id": "Fa2",
      "titel": "Fahrwiderstände: Rollen-, Luft-, Steigungswiderstand",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Fahrwerkhandbuch, Kap. Fahrwerk (Widerstände, Kraft, Leistung); Zahlen konstruiert",
      "lernziel": "Verstehen, welche Kräfte beim Fahren bremsen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Drei Widerstände, drei Formeln",
          "absaetze": [
            "Rollwiderstand FR = c_r · m · g (c_r ≈ 0,015 für gute Reifen, m Masse, g Gravitation). Luftwiderstand FL = 0,5 · ρ · A · cw · v² (ρ Luftdichte 1,2 kg/m³, A Stirnfläche ≈ 2 m², cw Widerstandsbeiwert ≈ 0,3, v Geschwindigkeit). Steigungswiderstand FS = m · g · sin(α) (α Steigungswinkel). Die Gesamtkraft ist F = FR + FL + FS. Die Leistung ist P = F · v.",
            "Bei 50 km/h ist der Rollwiderstand größer. Bei 100 km/h ist der Luftwiderstand größer (∝ v²). Bei einer Steigung kann der Steigungswiderstand alles überlagern. Ein Motor muss alle drei Widerstände überwinden."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Auto (Masse 1200 kg) fährt auf ebener Straße (α = 0) mit 100 km/h (27,8 m/s). c_r = 0,015, cw = 0,3, A = 2,2 m². Rollwiderstand FR = ? Luftwiderstand FL = ? Gesamtkraft F = ? Leistung P = ?",
          "hinweis": "FR = 0,015 · 1200 · 10 (g ≈ 10). FL = 0,5 · 1,2 · 2,2 · 0,3 · 27,8². F = FR + FL. P = F · v.",
          "felder": [
            {
              "label": "Rollwiderstand",
              "einheit": "N",
              "loesung": 180,
              "tol": 0
            },
            {
              "label": "Luftwiderstand",
              "einheit": "N",
              "loesung": 306,
              "tol": 5
            },
            {
              "label": "Gesamtkraft",
              "einheit": "N",
              "loesung": 486,
              "tol": 6
            },
            {
              "label": "Leistung",
              "einheit": "kW",
              "loesung": 13.5,
              "tol": 0.3
            }
          ],
          "erklaerung": "FR = 0,015 · 1200 · 10 = 180 N. FL = 0,5 · 1,2 · 2,2 · 0,3 · 773 ≈ 306 N. F = 180 + 306 = 486 N. P = 486 · 27,8 ≈ 13,5 kW. Ein 100-kW-Motor läuft damit nur mit rund 14 % Last – genug für ruhiges Fahren."
        },
        {
          "typ": "rechnen",
          "frage": "Dasselbe Auto fährt jetzt eine Steigung mit dem Winkel α = 5° hinauf (sin(5°) ≈ 0,087) mit 50 km/h (13,9 m/s). Rollwiderstand FR = 180 N (bleibt gleich). Luftwiderstand FL = 0,5 · 1,2 · 2,2 · 0,3 · 13,9² ≈ 76 N. Steigungswiderstand FS = 1200 · 10 · 0,087 ≈ ? Gesamtkraft F = ? Leistung P = ?",
          "hinweis": "FS = m · g · sin(5°). F = FR + FL + FS. P = F · v.",
          "felder": [
            {
              "label": "Steigungswiderstand",
              "einheit": "N",
              "loesung": 1044,
              "tol": 10
            },
            {
              "label": "Gesamtkraft",
              "einheit": "N",
              "loesung": 1300,
              "tol": 20
            },
            {
              "label": "Leistung",
              "einheit": "kW",
              "loesung": 18.1,
              "tol": 0.5
            }
          ],
          "erklaerung": "FS = 1200 · 10 · 0,087 = 1.044 N. F = 180 + 76 + 1.044 = 1.300 N. P = 1.300 · 13,9 ≈ 18,1 kW. Obwohl die Geschwindigkeit nur halb so hoch ist, braucht das Auto mehr Leistung als auf der Ebene bei 100 km/h (13,5 kW). Das ist das Problem bei Bergen: Der Motor muss deutlich mehr leisten."
        },
        {
          "typ": "wahl",
          "frage": "Warum wird ein Auto langsamer, wenn man eine Steigung hinauffährt und das Gaspedal gleich lässt?",
          "optionen": [
            {
              "t": "Weil der Steigungswiderstand größer wird und mehr Leistung braucht. Der Motor hat eine Maximal-Leistung. Bei gleicher Leistung können aber Kraft und Geschwindigkeit nicht beide gleich bleiben (P = F · v). Wenn F steigt, sinkt v.",
              "ok": true
            },
            {
              "t": "Weil der Motor schlechter läuft.",
              "ok": false,
              "warum": "Der Motor läuft nicht schlechter; er muss nur mehr Widerstand überwinden."
            },
            {
              "t": "Weil Luft dünn wird in der Höhe.",
              "ok": false,
              "warum": "Bei normalen Steigungen ist der Einfluss der dünneren Luft vernachlässigbar."
            },
            {
              "t": "Weil der Fahrer Angst hat.",
              "ok": false,
              "warum": "Das ist keine physikalische Erklärung."
            }
          ],
          "erklaerung": "P = F · v ist konstant (bei gleicher Drosselung). Wenn F (Steigungswiderstand) steigt, muss v sinken, um P gleich zu halten. Mathematik: Mit größerem F und gleichem P sinkt v automatisch. Das ist kein Versagen des Motors, sondern die Leistungsbilanz."
        }
      ]
    },
    {
      "id": "Fa3",
      "titel": "Getriebe übersetzen: Gang, Drehmoment, Effizienz",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Roloff/Matek, Maschinenelemente, Zahnräder und Getriebe; Zahlen konstruiert",
      "lernziel": "Verstehen, warum verschiedene Gänge nötig sind.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jeder Gang übersetzt anders",
          "absaetze": [
            "Der 1. Gang hat hohe Übersetzung i (z.B. i = 4): Der Motor dreht schnell (5000 U/min), das Rad dreht langsam. Das Drehmoment wird 4× verstärkt. Ideal zum Anfahren oder Bergauffahren. Der 5. Gang hat niedrige Übersetzung (z.B. i = 1): Motor und Rad drehen ähnlich schnell. Nicht viel Drehmoment, aber hohe Geschwindigkeit. Ideal für Autobahn. Ein manuelles Getriebe hat 5–6 Gänge, ein Automatik-Getriebe hat oft 8–10 (Effizienz und Feingranularität).",
            "Die Wahl des Gangs bestimmt Leistung und Verbrauch. Wenn man im 1. Gang auf der Autobahn fährt (Motor dreht sehr hoch), steigt der Spritverbrauch. Wenn man im 5. Gang an der Ampel anfahren will, wird der Motor abgewürgt (zu wenig Drehmoment). Eine Automatik wählt den Gang selbst; beim Schaltgetriebe entscheidet der Fahrer."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Motor mit 200 N·m Drehmoment und 1. Gang (i = 4). Wie viel Drehmoment am Rad? Ein anderer Motor mit 100 N·m und 2. Gang (i = 2). Wie viel Drehmoment am Rad? Welcher hat mehr Zugkraft?",
          "hinweis": "M_rad = M_motor · i. Erste: 200 · 4. Zweite: 100 · 2.",
          "felder": [
            {
              "label": "1. Gang: Drehmoment am Rad",
              "einheit": "N·m",
              "loesung": 800,
              "tol": 0
            },
            {
              "label": "2. Gang anderer Motor",
              "einheit": "N·m",
              "loesung": 200,
              "tol": 0
            }
          ],
          "erklaerung": "M_rad = 200 · 4 = 800 N·m (1. Gang). M_rad = 100 · 2 = 200 N·m (2. Gang). Der 1. Gang hat 4× mehr Drehmoment am Rad – perfekt zum Anfahren oder Bergauf. Der 2. Gang ist schwächer, aber schneller."
        },
        {
          "typ": "rechnen",
          "frage": "Der Motor dreht mit 3000 U/min. Die Gesamtübersetzung vom Motor bis zum Rad (1. Gang mal Achsantrieb) beträgt i = 12. Der Raddurchmesser ist 0,6 m. Welche Raddrehzahl und welche Fahrgeschwindigkeit ergeben sich?",
          "hinweis": "Rad-U/min = Motor-U/min : i. Geschwindigkeit = Rad-U/min · Radumfang (π · d) · 60 : 1000.",
          "felder": [
            {
              "label": "Raddrehzahl",
              "einheit": "U/min",
              "loesung": 250,
              "tol": 0
            },
            {
              "label": "Fahrgeschwindigkeit",
              "einheit": "km/h",
              "loesung": 28.3,
              "tol": 0.5
            }
          ],
          "erklaerung": "3000 : 12 = 250 U/min am Rad. Radumfang = π · 0,6 m ≈ 1,885 m. 250 · 1,885 = 471 m/min ≈ 28,3 km/h. Das passt zum Anfahren im 1. Gang: viel Zugkraft, wenig Tempo."
        }
      ]
    },
    {
      "id": "Fa4",
      "titel": "Bremsenergie und Rekuperation: Das Bremsen ausnutzen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Fahrwerkhandbuch, Kap. Bremsanlage und Elektronik; Zahlen konstruiert",
      "lernziel": "Verstehen, wie Bremsenergie bei E-Autos zurückgewonnen wird.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Bremsen verschwenden Energie (normalerweise)",
          "absaetze": [
            "Wenn man bremst, wird kinetische Energie (E = 0,5 · m · v²) als Wärme in den Bremsbelägen vernichtet. Das ist Verschwendung. Bei E-Autos: Der Motor wird zum Generator, der die Batterie lädt – das heißt Rekuperation (Rückgewinnung). Ein Hybrid-Auto bremst mit beiden: Zuerst Rekuperation (elektromechanisch), dann mechanische Bremsen (bei stärkerer Bremsung, wenn der Motor nicht schnell genug bremsen kann). Ein reines Benzin-Auto hat keine Rekuperation – nur Wärmeverschwendung.",
            "Die Effizienz der Rekuperation liegt bei 50–90 %, je nach Batterie und Motor-Generator. Das spart bei Stadtverkehr (viel Bremsen) bis 30 % Energie."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Auto (Masse 1500 kg) bremst von 100 km/h (27,8 m/s) auf 0. Kinetische Energie E = 0,5 · 1500 · 27,8² = ? Bei Rekuperation mit 70 % Effizienz: Wie viel Energie geht in die Batterie? Ein zweites Auto bremst 10x pro Tag (je 100 km/h zu 0). Wie viel Energie pro Tag?",
          "hinweis": "E = 0,5 · m · v². Rekuperation = E · 0,7. Dann mal 10.",
          "felder": [
            {
              "label": "Bremsenergie",
              "einheit": "MJ",
              "loesung": 0.579,
              "tol": 0.05
            },
            {
              "label": "In die Batterie",
              "einheit": "MJ",
              "loesung": 0.405,
              "tol": 0.05
            },
            {
              "label": "Energie pro Tag (10 Bremsungen)",
              "einheit": "MJ",
              "loesung": 4.05,
              "tol": 0.1
            }
          ],
          "erklaerung": "E = 0,5 · 1500 · 773 ≈ 580.000 J = 0,58 MJ = 0,161 kWh. Mit 70 % Effizienz ≈ 0,113 kWh zurück in die Batterie. 10 Bremsungen = 1,13 kWh. Das ist etwa 5–10 % des Tagesverbrauchs eines E-Autos – kleine, aber wichtige Ersparnis."
        },
        {
          "typ": "wahl",
          "frage": "Warum funktioniert Rekuperation bei E-Autos so gut, bei Hybrid-Autos aber weniger?",
          "optionen": [
            {
              "t": "Bei E-Autos ist der Motor (Generator) groß und stark genug, um die meiste Bremsenergie zurückzugewinnen. Bei Hybrid-Autos ist der E-Motor kleiner und kann nur bis zu einer bestimmten Bremsintensität rekuperieren. Zu harte Bremsung erfordert die mechanische Bremsanlage.",
              "ok": true
            },
            {
              "t": "Weil Hybrid-Autos weniger wiegen.",
              "ok": false,
              "warum": "Das ist nicht der Grund; Hybridautos sind sogar etwas schwerer als vergleichbare Benziner."
            },
            {
              "t": "Weil E-Autos mit Batterie schneller bremsen können.",
              "ok": false,
              "warum": "Nein, die Batterie kann nur begrenzt schnell geladen werden; das ist eher eine Grenze."
            },
            {
              "t": "Weil Hybridautos keine Bremsen haben.",
              "ok": false,
              "warum": "Doch, jedes Hybridauto hat zusätzlich eine mechanische Bremsanlage."
            }
          ],
          "erklaerung": "Ein großer E-Motor kann hohe Leistung beim Bremsen handhaben und dabei laden. Ein kleiner E-Motor (im Hybrid) stößt schneller an seine Grenzen. Bei harter Bremsung (z. B. Vollbremsung) muss die mechanische Bremsanlage einspringen, auch beim E-Auto. Deshalb arbeiten beide Systeme zusammen."
        }
      ]
    },
    {
      "id": "Fa5",
      "titel": "Fahrzeugsicherheit: Strukturen, Crashtest, Assistenzsysteme",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Fahrwerkhandbuch, Kap. Fahrzeugstruktur und Sicherheit; Standards nach Euro NCAP, NHTSA",
      "lernziel": "Verstehen, wie Autos Unfälle überstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Drei Ebenen der Sicherheit",
          "absaetze": [
            "Passive Sicherheit: Das Auto muss einen Crash aushalten – Knautschzonen, Stahlkäfig um die Insassen, Airbags. Beim Frontalaufprall bremst die Knautschzone vor der Kabine den Wagen ab; der Stahlkäfig schützt die Insassen; Airbags fangen Kopf und Oberkörper auf. Die Deceleration sollte < 60 g (60× Gravitationsbeschleunigung) sein, sonst überlasten Kräfte den Körper.",
            "Aktive Sicherheit: Das Auto vermeidet Unfälle – ABS (Anti-Lock), ESP (Electronic Stability), Spurassistenz, automatisches Bremsen bei Hindernissen. Moderne Autos haben Kameras und Radar, um Objekte zu erkennen. Assistenzsysteme greifen ein, bevor der Fahrer reagiert. Euro NCAP testet beide Ebenen und vergibt Sterne (1–5)."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Auto (1500 kg) fährt mit 100 km/h (27,8 m/s) gegen eine Wand. Die Knautschzone wird um 0,8 m verkürzt (zusammengedrückt). Wie groß ist die Deceleration? Wie viel g ist das (g = 10 m/s²)? Die Unfallphysik: v² = u² + 2 a s, also a = (v² − u²) : (2 s). u = 27,8, v = 0, s = 0,8 m.",
          "hinweis": "a = (0 − 27,8²) : (2 · 0,8) = −772,8 : 1,6 = −483 m/s². g-Faktor = 483 : 10.",
          "felder": [
            {
              "label": "Deceleration",
              "einheit": "m/s²",
              "loesung": 483,
              "tol": 10
            },
            {
              "label": "G-Faktor",
              "einheit": "−",
              "loesung": 48.3,
              "tol": 1
            }
          ],
          "erklaerung": "a = −483 m/s² (negativ = Bremsen). g-Faktor = 483 : 10 ≈ 48,3 g. Das liegt unter 60 g (Grenzwert), also überlebbar. Eine längere Knautschzone (z. B. 1,0 m statt 0,8) würde a = 385 m/s² = 38,5 g geben – noch sicherer."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Auto mit automatischer Notbremsung. Die Kamera erkennt ein Hindernis 2 Sekunden vor dem Aufprall. Die Bremsbeschleunigung ist a = 7 m/s² (starke Bremsung). Kann das Auto von 100 km/h (27,8 m/s) auf 0 bremsen in 2 Sekunden? Bremsweg s = v · t − 0,5 · a · t².",
          "hinweis": "v = 27,8 m/s, t = 2 s, a = 7 m/s². v_final = v − a · t = 27,8 − 7 · 2 = 13,8 m/s. Bremsweg s = 27,8 · 2 − 0,5 · 7 · 4 = 55,6 − 14 = 41,6 m. Auto steht nicht in 2 s mit a=7!",
          "felder": [
            {
              "label": "Geschwindigkeit nach 2 s",
              "einheit": "m/s",
              "loesung": 13.8,
              "tol": 0.2
            },
            {
              "label": "Bremsweg 2 s",
              "einheit": "m",
              "loesung": 41.6,
              "tol": 0.5
            }
          ],
          "erklaerung": "Nach 2 Sekunden mit a = 7 m/s² ist v = 13,8 m/s noch 50 km/h. Die Automatik kann nicht in 2 Sekunden stoppen; das Auto würde mit 50 km/h treffen. Besser: Der Fahrer reagiert auch (psychologische Reaktionszeit ≈ 1 Sekunde, dann Bremsen). Oder: a = 10 m/s² (höhere Bremskraft). Dann v = 27,8 − 10 · 2 = 7,8 m/s = 28 km/h noch. Aktive Sicherheit reduziert Unfallfolgen, verhindert aber nicht alle."
        },
        {
          "typ": "wahl",
          "frage": "Warum hat ein modernes Auto 10 Airbags, obwohl früher 2 Airbags ausreichten?",
          "optionen": [
            {
              "t": "Weil verschiedene Unfallarten verschiedene Airbags brauchen: Kopf, Oberkörper, Seite und Knie werden getrennt geschützt. Ein Frontalaufprall braucht andere Airbags als ein Seitenaufprall. Moderne Autos sind sicherer, weil redundante Systeme bestimmte Körperregionen abdecken.",
              "ok": true
            },
            {
              "t": "Weil Airbags billiger geworden sind.",
              "ok": false,
              "warum": "Das mag stimmen, erklärt aber nicht, wozu die zusätzlichen Airbags nötig sind."
            },
            {
              "t": "Weil Versicherungen es verlangen.",
              "ok": false,
              "warum": "Versicherungen schreiben keine Airbag-Anzahl vor."
            },
            {
              "t": "Weil Airbags nur zur Zierde dienen.",
              "ok": false,
              "warum": "Nein, jeder Airbag schützt eine bestimmte Körperregion."
            }
          ],
          "erklaerung": "Frontalairbags (Fahrer, Beifahrer) schützen vor Frontalaufprall. Seitenairbags schützen den Oberkörper bei Seitenaufprall. Kopf-Airbags schützen den Kopf. Knie-Airbags schützen die Beine vor Dashboard-Kontakt. Jeder Airbag hat seinen Platz. Mehrere Airbags decken zusammen mehr Unfallarten und Sitzpositionen ab."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Fa6",
      "titel": "Elektromobilität und zukünftige Antriebe (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Chemnitz, Bachelor Automobilproduktion und -technik (2018). Modulhandbuch nicht ausführlich gelesen; Anfangsinhalte aus Studienordnung und Fahrwerkhandbuch.",
    "punkte": [
      "Im 1. Semester stehen Module aus zwei Säulen: Maschinenbau (Mechanik, Konstruktion, Messtechnik) und Fahrzeugtechnik-Spezifik (Antriebstechnik, Fahrwerk, Fertigungstechnik).",
      "Die Regelstudienzeit beträgt sechs Semester für den Bachelor.",
      "Typische Projekte sind: Motor-Simulationen, Fahrwerk-Auslegung, Crash-Simulation (FEM), Fahrtests, CAD-Design.",
      "Zugang: allgemeine oder fachgebundene Hochschulreife.",
      "Das Fach hat rund 9.595 Studierende, etwa 8 % Frauen und 26 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Fahrzeugtechnik ist ein technisches Fach; typischer Aufwand 30 LP pro Semester, davon etwa 70 % Maschinenbau/Antrieb, 30 % Elektronik/Systeme."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Handwerk mit Höchstmaßstäben.",
        "Ein Auto muss nicht nur laufen, sondern auch nach 10 Jahren 200.000 km laufen. Toleranzen sind minimal (0,1 mm). Qualität ist nicht Luxus, sondern Existenz."
      ],
      [
        "Thermodynamik und Mechanik tanzen zusammen.",
        "Ein Motor ist Thermodynamik (Verbrennung, Effizienz), ein Getriebe ist Mechanik (Kraft, Drehzahl). Beide müssen perfekt aufeinander abgestimmt sein."
      ],
      [
        "Zulieferer sind 80 % der Arbeit.",
        "Ein großer Autohersteller baut das Chassis und das Cockpit; der Rest (Motor, Elektronik, Sitze) kommt von Zulieferfirmen. Supply-Chain-Management ist nötig."
      ],
      [
        "Elektromobilität ändert vieles, wenig bleibt gleich.",
        "E-Autos haben keinen Motor (Verbrennungs-), sondern E-Motor + Batterie. Viele klassische Jobs (Motor-Ingenieur, Getriebe-Designer) verschmelzen mit Batterie- und Elektronik-Expertise."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "4",
        ",",
        "6",
        " ",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "I",
        "n",
        "g",
        "e",
        "n",
        "i",
        "e",
        "u",
        "r",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ")",
        ".",
        " ",
        "F",
        "a",
        "c",
        "h",
        "z",
        "a",
        "h",
        "l",
        " ",
        "f",
        "ü",
        "r",
        " ",
        "F",
        "a",
        "h",
        "r",
        "z",
        "e",
        "u",
        "g",
        "t",
        "e",
        "c",
        "h",
        "n",
        "i",
        "k",
        " ",
        "n",
        "i",
        "c",
        "h",
        "t",
        " ",
        "b",
        "e",
        "l",
        "e",
        "g",
        "t",
        ";",
        " ",
        "G",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "i",
        "s",
        "t",
        " ",
        "d",
        "e",
        "r",
        " ",
        "M",
        "a",
        "ß",
        "s",
        "t",
        "a",
        "b",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt typische Einsatzfelder: Autohersteller (Daimler, BMW, Volkswagen, Audi), Zulieferer (Bosch, Continental, Schaeffler), Engineering-Büros (Mahle, IAV), Forschung und Entwicklung.",
      "E-Mobilität ist das neue Feld: Batterie-Management, elektrische Antriebe, drahtloses Laden, autonomes Fahren (Sensorik, Software).",
      "Eine Stellen- oder Gehaltszahl speziell für Fahrzeugtechnik liegt hier nicht vor. Für die Gruppe Ingenieurwissenschaften (Bachelor Uni) schätzt das DZHW eine Abbruchquote von 35 %; Fachwerte nur für Maschinenbau (33 %), Elektrotechnik (44 %), Informatik (42 %)."
    ],
    "zahlen": [
      [
        "9.595",
        "Studierende der Fahrzeugtechnik (Wintersemester 2025/26)"
      ],
      [
        "6",
        "Semester Regelstudienzeit (Bachelor)"
      ],
      [
        "0,015",
        "Rollwiderstandsbeiwert c_r für gute Reifen"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Bachelor Automobilproduktion und -technik, TU Chemnitz (2018); Fahrwerkhandbuch (Springer, 7. Auflage 2013); Roloff/Matek, Maschinenelemente (Hanser, 2019)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "forst",
  "name": "Forstwissenschaft",
  "farbe": "#558b2f",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2L8 8h8l-4-6zM12 8L7 14h10l-5-6zM12 14L6 20h12l-6-6z\"/><path d=\"M5 20h14M11 18v2M13 18v2\"/>",
  "dozent": "Dr. Langbein",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Wälder messen, ihr Wachstum vorhersagen und nachhaltig nutzen.",
  "arbeitsweise": {
    "titel": "Wie Forstwissenschaft arbeitet",
    "absaetze": [
      "Forstwissenschaft ist Waldkunde, Wachstumsprognose und Nachhaltigkeit in einem. Sie verbindet Ökologie (Waldtypen, Bodenleben, Wasserspeicher) mit Betriebswirtschaft (Holzernte, Marktpreise) und Messkunst (Vermessung, Inventuren). Im 1. Semester lernt man Baumarten, Waldbau-Verfahren und erste Rechnungen.",
      "Das Studium lebt von Exkursionen in Wälder und Forstrevieren. Ohne Feldarbeit und das Erkennen von Bäumen und Schäden geht es nicht.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Waldbauverfahren und Waldtypen unterscheiden.",
      "Bestände erfassen: Bäume zählen, vermessen, Alter schätzen.",
      "Zuwachs und Vorrat berechnen (zentrale Größen).",
      "Nachhaltige Nutzung planen (zäh: Prognose über 50 Jahre).",
      "Risiken (Pest, Sturm, Klima) in der Planung berücksichtigen."
    ],
    "fussnote": "Quellen: Studienordnung BSc Forstwissenschaften TU Dresden (2025); Pretzsch, Grundlagen der Waldwachstumsforschung (2. Aufl. 2009); Zundel, Einführung in die Forstwissenschaft (UTB). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Fo1",
      "titel": "Baumarten und Waldtypen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Waldtyp-Bestimmungsschlüssel; Beispiele konstruiert",
      "lernziel": "Häufige Baumarten nach Merkmalen erkennen und Waldtypen einordnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Fichte, Kiefer, Eiche",
          "absaetze": [
            "Der Forstwirt muss Bäume sehen und unterscheiden: Nadelwald (Fichte, Kiefer, Lärche) oder Laubwald (Eiche, Buche, Esche)? Nadelwälder wachsen oft schneller, Laubwälder sind weniger anfällig für Schäden. Die Baumart sagt viel über den Boden: Fichte liebt Feuchte und saure Böden, Kiefer braucht Trockenheit.",
            "Ein Waldtyp ist eine Einheit mit Baumarten, Bodenvegetation und Bodentyp. Es gibt Eichen-Hainbuchen-Wälder, Fichten-Tannen-Wälder, Kiefern-Traubeneichen-Wälder. Die Klassifikation hilft, Lücken richtig zu füllen."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Warum kann Fichte nicht in sehr trockenen Sandböden wachsen?",
          "optionen": [
            {
              "t": "Weil Fichte Feuchte im Boden braucht, ihr Wurzelsystem ist flach, und trockener Sand hält Wasser nicht.",
              "ok": true
            },
            {
              "t": "Weil Forstleute Fichte nicht pflanzen.",
              "ok": false,
              "warum": "Sie können, aber die Bäume überleben nicht."
            },
            {
              "t": "Weil Fichte vom Menschen verdrängt wurde.",
              "ok": false,
              "warum": "Nein, es ist eine Frage der Bodeneigenschaften."
            },
            {
              "t": "Weil Kiefer schneller wächst.",
              "ok": false,
              "warum": "Das ist wahr, aber der Grund ist die Bodenfeuchte."
            }
          ],
          "erklaerung": "Fichte passt zu frischen, nährstoffreichen Böden; Kiefer ist spezialisiert auf trockene, nährstoffarme Böden."
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne Baumart und typischen Boden zu.",
          "paare": [
            {
              "links": "Fichte",
              "rechts": "Feuchter, saurer Boden, kühl"
            },
            {
              "links": "Kiefer",
              "rechts": "Trockener, nährstoffarmer Sandboden"
            },
            {
              "links": "Buche",
              "rechts": "Lehmhaltiger, moderater Boden, mild"
            },
            {
              "links": "Eiche",
              "rechts": "Trockener bis frischer Boden, nährstoffarm"
            }
          ],
          "erklaerung": "Jede Baumart hat ökologische Ansprüche, die an Bodentyp und Klima gebunden sind."
        }
      ]
    },
    {
      "id": "Fo2",
      "titel": "Bestandsaufnahme: Bäume messen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Waldwachstums-Verfahren; Daten konstruiert",
      "lernziel": "Einen Waldbestand erfassen: Stammzahl, Durchmesser, Alter.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Was hat der Wald?",
          "absaetze": [
            "Ein Forstwirt führt regelmäßig Inventur durch: Wie viele Bäume je Hektar? Wie dick sind sie (Brusthöhendurchmesser, BHD)? Wie alt ist der Bestand? Aus diesen Daten folgt der Holzvorrat (m³/ha) und der zu erwartende Zuwachs.",
            "Eine Stichprobe (Probefläche) reicht oft: 500 m² auf einem großen Revier gibt schon ein Bild. Dann hochrechnen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Probefläche von 500 m² (Hektar = 10.000 m²) zählt 60 Bäume. Wie viele Bäume pro Hektar? Der Durchschnittsdurchmesser ist 35 cm, das Durchschnittsalter 65 Jahre. Ist das ein alter oder junger Bestand?",
          "hinweis": "60 : 500 × 10.000 = 60 × 20. 65 Jahre und BHD 35 cm → Reife.",
          "felder": [
            {
              "label": "Bäume pro Hektar",
              "einheit": "Stück",
              "loesung": 1200,
              "tol": 0
            }
          ],
          "erklaerung": "60 : 0,05 ha = 1200 Bäume/ha. Bei BHD 35 cm und 65 Jahren ist das ein mittelalter bis alter Bestand, bereit zur Ernte."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist eine Stichprobe (Probefläche) sinnvoller als jedes Baum-Zählen auf 100 ha?",
          "optionen": [
            {
              "t": "Weil Hochrechnung von Stichproben statistisch zuverlässig ist und Zeit spart, ohne dass große Fehler entstehen.",
              "ok": true
            },
            {
              "t": "Weil Forstleute zu faul sind.",
              "ok": false,
              "warum": "Praktizität, nicht Faulheit."
            },
            {
              "t": "Weil alle Bäume sowieso gleich sind.",
              "ok": false,
              "warum": "Nein, aber die Stichprobe mittelt die Unterschiede."
            },
            {
              "t": "Weil Genauigkeit unwichtig ist.",
              "ok": false,
              "warum": "Sie ist wichtig, und Stichproben liefern ausreichende Genauigkeit."
            }
          ],
          "erklaerung": "Waldinventur nutzt Stichprobenverfahren; die Statistik zeigt, wie groß der Stichprobenfehler ist."
        }
      ]
    },
    {
      "id": "Fo3",
      "titel": "Zuwachs und Vorrat",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Waldwachstums-Grundlagen; Rechnungen aus Pretzsch",
      "lernziel": "Unterschied zwischen Holzvorrat und Zuwachs verstehen und rechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Was hat der Wald, was gewinnt er dazu",
          "absaetze": [
            "Der Holzvorrat ist das, was jetzt im Wald steht: Kubikmeter Holz pro Hektar. Der Zuwachs ist das Wachstum pro Jahr: wie viel neues Holz entsteht. Bei jungen Beständen ist der Zuwachs relativ groß (viele kleine Bäume), bei alten Beständen klein (Wachstum verlangsamt sich).",
            "Eine Faustregel: Zuwachs und Vorrat sind nicht proportional. Ein alter Wald mit großem Vorrat kann einen kleinen Zuwachs haben (Wachstum verlangsamt sich mit Alter)."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Bestand A: Vorrat 400 m³/ha, Alter 60 Jahre. Bestand B: Vorrat 300 m³/ha, Alter 40 Jahre. Welcher Bestand hat wahrscheinlich den größeren jährlichen Zuwachs (einfache Regel: Zuwachs ≈ Vorrat : Alter)?",
          "hinweis": "A: 400 : 60 ≈ 6,7 m³/ha/Jahr. B: 300 : 40 = 7,5 m³/ha/Jahr. B ist jünger, wächst schneller.",
          "felder": [
            {
              "label": "Zuwachs Bestand A (m³/ha/Jahr)",
              "einheit": "m³/ha/Jahr",
              "loesung": 6.7,
              "tol": 0.1
            },
            {
              "label": "Zuwachs Bestand B (m³/ha/Jahr)",
              "einheit": "m³/ha/Jahr",
              "loesung": 7.5,
              "tol": 0.1
            }
          ],
          "erklaerung": "Der jüngere Bestand B hat einen besseren Zuwachs, obwohl sein Vorrat kleiner ist. Das ist typisch: Mit Alter sinkt der Zuwachs."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Betrieb erntet pro Jahr ein Drittel des Zuwachses, um nachhaltig zu wirtschaften. Der Zuwachs über alle Bestände ist 500 m³/ha/Jahr. Wie viel darf jährlich geerntet werden (m³/Jahr)?",
          "hinweis": "Ein Drittel von 500.",
          "felder": [
            {
              "label": "Jährliche Ernte (m³/Jahr)",
              "einheit": "m³/Jahr",
              "loesung": 166.7,
              "tol": 1.0
            }
          ],
          "erklaerung": "500 : 3 ≈ 167 m³ pro Jahr Dauerentnahme auf nachhaltige Weise. Forstwirtschaft rechnet über Generationen."
        }
      ]
    },
    {
      "id": "Fo4",
      "titel": "Nachhaltige Nutzung über Jahrzehnte",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Waldwachstums-Perspektiven (Station 4 anspruchsvoll).",
      "lernziel": "Waldentwicklung über 50 Jahre planen unter Unsicherheit.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Plan über drei Generationen",
          "absaetze": [
            "Ein Waldwirtschaftsplan gilt meist 10 Jahre, wird aber gedacht als 50-Jahres-Szenario: Welche Bestände ernte ich wann? Welche schone ich für spätere Nutzung? Welche lasse ich zur Wildnis werden (Naturschutz)? Dazu kommt: Klimawandel ändert, was wächst.",
            "Ein Forstleiter heute kennt die Ernte, die 2050 stattfindet, nicht. Aber Szenarien zu rechnen - 'Was wenn Trockenheit häufiger?' oder 'Was wenn Käfer Fichte zerstört?' - gehört zum modernen Handwerk."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was ist entscheidbar heute, was nicht?",
          "kategorien": [
            "Entscheidbar heute",
            "Nicht sicher vorhersagbar"
          ],
          "items": [
            {
              "t": "Nachholzung nach Ernte mit welcher Art?",
              "k": 0
            },
            {
              "t": "Genauer Erntezeitpunkt in 2049",
              "k": 1
            },
            {
              "t": "Waldtyp auf dieser Fläche über 50 Jahre",
              "k": 1
            },
            {
              "t": "Welcher Bestand jetzt bereit zur Ernte",
              "k": 0
            },
            {
              "t": "Klimawandel und Schädlingsjahre",
              "k": 1
            }
          ],
          "hinweis": "Entscheidungen: lokale Daten, Waldtyp, vorhandene Bestände. Unsicherheiten: Klima, Schädlinge, Märkte.",
          "erklaerung": "Frage: Was hängt von mir ab, was von äußeren Faktoren?"
        },
        {
          "typ": "wahl",
          "frage": "Warum sollte ein Forstplan auch Bestände bezeichnen, die man NICHT erntet?",
          "optionen": [
            {
              "t": "Weil Naturschutz und Totholz-Erhalt für Biodiversität wichtig sind, und weil ein Plan zeigen muss, welche Ziele (Produktion, Schutz) wo gelten.",
              "ok": true
            },
            {
              "t": "Weil nicht-erntete Bestände kostenlos sind.",
              "ok": false,
              "warum": "Sie kosten Wartung und Nutzungsverzicht."
            },
            {
              "t": "Weil der Plan sonst nur Zahlen hat.",
              "ok": false,
              "warum": "Der Plan muss räumlich konkret sein, nicht nur Volumenprognosen."
            },
            {
              "t": "Weil Flächen ohne Plan unbrauchbar sind.",
              "ok": false,
              "warum": "Ein Plan mit Zielen (nicht nur Ernte) ist nachhaltiger."
            }
          ],
          "erklaerung": "Moderner Waldmanagement integriert Produktion, Schutz und Erholung räumlich."
        }
      ]
    },
    {
      "id": "Fo5",
      "titel": "Risiken: Schädlinge und Klima",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Waldwachstums-Literatur; Fälle konstruiert",
      "lernziel": "Risiken erkennen, die Waldpläne unsicher machen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Fichte und der Borkenkäfer",
          "absaetze": [
            "In Trockenperioden (2018, 2019 in Deutschland) schwächt Trockenstress Fichten. Der Borkenkäfer kann dann massenhaft eindringen, die Bäume werden rotbraun und sterben ab. Ein paar Hunderttausend Festmeter Holz können in einer Saison verloren gehen. Der Plan von 2015 ist obsolet.",
            "Der Klimawandel ändert, was wächst: Arten, die heute noch passen, passen 2070 nicht mehr. Der Forstleiter muss jetzt schon mit gemischten Beständen arbeiten, weniger mono-Fichte."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Fichte-Monokultur von 500 ha wird 2030 geerntet (geplant 2010). Der Zuwachs ist 10 m³/ha/Jahr. Ohne Risiko: 500 × 10 × 20 = 100.000 m³ Ernte. Aber ein Drittel könnte Käferschaden sein. Wie viel bleibt sicher?",
          "hinweis": "Ein Drittel Ausfall: zwei Drittel von 100.000.",
          "felder": [
            {
              "label": "Sichere Ernte (m³) mit Risiko",
              "einheit": "m³",
              "loesung": 66700,
              "tol": 0
            }
          ],
          "erklaerung": "500 × 10 × 20 × 2/3 ≈ 67.000 m³. Risiko ist real in der Waldbilanz."
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne Baumart und Klima-Anfälligkeit zu.",
          "paare": [
            {
              "links": "Fichte",
              "rechts": "Anfällig für Trockenheit, Borkenkäfer im Stress"
            },
            {
              "links": "Kiefer",
              "rechts": "Trockenresistent, langlebig, aber weniger Zuwachs"
            },
            {
              "links": "Lärche",
              "rechts": "Licht, frosthart, aber auch nährstoffabhängig"
            },
            {
              "links": "Buche",
              "rechts": "Trockenempfindlich, aber weniger Schädlinge, langlebig"
            }
          ],
          "erklaerung": "Verschiedene Arten haben unterschiedliche Klima-Risiken. Diversität hilft."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Fo6",
      "titel": "Pflegeverfahren und Dickungspflege (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Bachelor Forstwissenschaften (2025). Das Studium verbindet Waldökologie, Betriebswirtschaft und Verfahren; Studienbeginn nur zum Wintersemester.",
    "punkte": [
      "Im 1. Semester stehen: Dendroflora (Baum-Artenkunde, 4 Leistungspunkte, Exkursion), Waldkunde (5 LP), Waldwachstumslehre (5 LP), Forstliche Betriebswirtschaft (5 LP). Summe: 19 LP.",
      "Praktika sind verpflichtend: 4 Wochen auf einem Forstamt oder in der Waldwirtschaft.",
      "Im 2.–6. Semester folgen Waldbau-Verfahren, Ressourcenschonung, Naturschutz und spezialisierte Module. Die Regelstudienzeit beträgt 6 Semester (3 Jahre).",
      "Besonderheit: Viele Studierende arbeiten vor dem Studium bereits in Forstbetrieben oder besuchen Forstschulen; das ist typisch und erspart manchem Anfang.",
      "Das Fach hat rund 6.593 Studierende, etwa 41 % Frauen und 12 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden Arbeit. 19 Punkte im 1. Semester = 570 Stunden, je Woche etwa 14 Stunden bei einer 40-Stunden-Woche."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Es ist nicht nur Theorie: Exkursion und Feldarbeit machen die Hälfte aus.",
        "Wer ungerne raus geht oder schmutzig wird, hat Probleme."
      ],
      [
        "Waldbau ist langfristig; Ergebnisse sieht man nicht sofort.",
        "Entscheidungen treffen für eine Ernte, die in 50 Jahren ist – das ist abstrakt."
      ],
      [
        "Klima ändert die Spielregeln.",
        "Fichte war lange Standard, ist aber heute ein Risiko. Weniger Sicherheit in der Planung."
      ],
      [
        "Marktpreise schwanken wild.",
        "Holzpreise sind volatil. Ernte in Schwächejahren ist unrentabel."
      ],
      [
        "Abbruch: Schätzung 20 % im Uni-Bachelor Agrar- und Forstwissenschaften.",
        "DZHW schätzt 20 % ohne Abschluss, 24 % ohne Verbleib (Absolventenjahrgang 2020, nur Deutsche)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Forstamt (Behörde), Privatwaldverwaltung, Naturschutzverbände, Holzwirtschaft, Beratung, Waldpädagogik, Forschung.",
      "Forstamtsleiter, Revierförster oder Waldökologe sind typische Positionen.",
      "Stellen- und Gehaltszahlen nur für größere Gruppen (Agrar-, Forst- und Fischerei) verfügbar."
    ],
    "zahlen": [
      [
        "6.593",
        "Studierende der Forstwissenschaft (Wintersemester 2025/26)"
      ],
      [
        "6",
        "Semester Regelstudienzeit"
      ],
      [
        "4",
        "Wochen Praktikum, Pflicht"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung BSc Forstwissenschaften, TU Dresden (2025); Pretzsch, Grundlagen der Waldwachstumsforschung (Springer, 2009); Zundel, Einführung in die Forstwissenschaft (UTB); Statistisches Bundesamt (Studierende); DZHW Brief 05/2022 (Abbruch)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "geowissenschaften",
  "name": "Geowissenschaften",
  "farbe": "#6d4c41",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zM12 4c3 0 5.5 2 6.5 4.5h-13c1-2.5 3.5-4.5 6.5-4.5zM5.5 10h13c0 2-1 3.8-2.5 5h-8c-1.5-1.2-2.5-3-2.5-5z\"/>",
  "dozent": "Prof. Dr. Hirschfeld",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Gesteine, Mineralien und Erdgeschichte verstehen.",
  "arbeitsweise": {
    "titel": "Wie Geowissenschaften arbeitet",
    "absaetze": [
      "Geowissenschaften = Geologie + Mineralogie + Erdgeschichte. Die Frage ist: Wie ist die Erde aufgebaut? Welche Prozesse formen sie? Wie alt sind Gesteine, und warum? Im 1. Semester lernt man Mineralien bestimmen (chemische Zusammensetzung, Kristallform), Gesteine ordnen (magmatisch, sedimentär, metamorph) und erste radiometrische Datierungen.",
      "Das Studium ist Hand- und Kopfwerk: Gesteine anfassen, mit Hammer und Lupe untersuchen, aber auch Messungen und Modelle verstehen.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Mineralien und ihre Eigenschaften erkennen.",
      "Gesteine klassifizieren.",
      "Radiometrische Altersbestimmung anwenden.",
      "Tektonische Prozesse und Plattengrenzen verstehen (zäh).",
      "Paläontologie: Fossilien lesen und Alter bestimmen."
    ],
    "fussnote": "Quellen: Studienordnung BSc Geowissenschaften Göttingen (2025); Geologische Grundlagen-Lehrbücher. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Ge1",
      "titel": "Mineralien bestimmen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Mineralogie-Klassifikationen; Beispiele konstruiert",
      "lernziel": "Mineralien nach Aussehen, Spaltung und Strichfarbe erkennen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Drei schnelle Tests",
          "absaetze": [
            "Ein Mineralogenstudent bekommt ein Stück Stein. Drei Tests geben schnell Hinweise: (1) Strichfarbe (auf Porzellantafel kratzen), (2) Glanz (Metallglanz? Glasglanz?), (3) Spaltung (wie bricht das Mineral?). Quarz sieht grau aus, aber sein Strich ist weiß; Hämatit ist glänzend, sein Strich ist rot.",
            "Mit der chemischen Zusammensetzung und Kristallform kommt dann die Bestimmung. Feldspat ist die häufigste Gruppe; Quarz und Glimmer sind auch allgegenwärtig."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Warum ist die Strichfarbe oft anders als die Mineralfarbe?",
          "optionen": [
            {
              "t": "Weil die Oberfläche oxidiert sein kann oder Verunreinigungen hat, aber der frische Strich zeigt die reine Farbe des Minerals.",
              "ok": true
            },
            {
              "t": "Weil das Mineral beim Kratzen reagiert.",
              "ok": false,
              "warum": "Nein, Kratzen zerstört nicht."
            },
            {
              "t": "Weil Lichtverhältnisse die Farbe ändern.",
              "ok": false,
              "warum": "Das spielte eine Rolle, aber der Grund ist tiefer."
            },
            {
              "t": "Weil Porenraum die Farbe verfälscht.",
              "ok": false,
              "warum": "Mineralien sind dicht, Poren spielen hier keine Rolle."
            }
          ],
          "erklaerung": "Verwitterte Oberflächen täuschen. Der Strichtest gibt die wahre Mineralfarbe."
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne Mineralien zu ihren Eigenschaften.",
          "paare": [
            {
              "links": "Quarz",
              "rechts": "Härte 7, weiße Strichfarbe, Glasglanz, keine Spaltung"
            },
            {
              "links": "Feldspat",
              "rechts": "Härte 6, weiße Strichfarbe, Glasglanz, Spaltung nach 90 Grad"
            },
            {
              "links": "Hämatit",
              "rechts": "Härte 6, rote Strichfarbe, Metallglanz, Eisenerz"
            },
            {
              "links": "Glimmer",
              "rechts": "Härte 2–3, weiße/farbige Strichfarbe, blättrig spaltbar"
            }
          ],
          "erklaerung": "Mit Strichfarbe und Spaltung lassen sich häufige Mineralien schnell ordnen."
        }
      ]
    },
    {
      "id": "Ge2",
      "titel": "Gesteine klassifizieren",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Petrographie-Grundlagen; Beispiele konstruiert",
      "lernziel": "Magmatite, Sedimente und Metamorphite unterscheiden.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Drei Entstehungen",
          "absaetze": [
            "Magmatit: erstarrt aus Magma. Schnell erstarrt → kleine Kristalle (Basalt), langsam → große (Granit).",
            "Sediment: Verwitterung, Ablagerung, Verfestigung. Sandstein aus Sand, Kalkstein aus Schalen.",
            "Metamorphit: durch Druck und Hitze umgebildet. Marmor ist metamorphisierter Kalkstein, Schiefer ist metamorphisiertes Tongestein."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Gesteine entstehen wie?",
          "kategorien": [
            "Magmatisch",
            "Sedimentär",
            "Metamorph"
          ],
          "items": [
            {
              "t": "Granit: große Feldspat- und Quarz-Kristalle",
              "k": 0
            },
            {
              "t": "Sandstein: Quarzkörner zementiert",
              "k": 1
            },
            {
              "t": "Schiefer: Tongestein unter Druck zu feinen Blättern gepresst",
              "k": 2
            },
            {
              "t": "Basalt: schnell erstarrt, dicht, dunkle Farbe",
              "k": 0
            },
            {
              "t": "Kalkstein: Muscheltrümmer und Kalk verfestigt",
              "k": 1
            }
          ],
          "hinweis": "Magmatite: Kristalle aus Magma. Sedimente: Verwitterung + Druck. Metamorphite: Umbildung durch Tektonik.",
          "erklaerung": "Frage: Wo entstehen die Kristalle, wo lagern sich Körner ab, wo wird das Gestein umgewandelt?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Schicht Sandstein ist 500 m mächtig, durchschnittliche Körnerporosität 30 %. Das bedeutet, wie viel m³ Quarzkörner sind darin (je 100 m² Fläche)?",
          "hinweis": "500 m Höhe, 30 % sind Körner: 500 × 0,3 × 100 m² = ...",
          "felder": [
            {
              "label": "Volumen Quarzkörner (m³, je 100 m² Grund)",
              "einheit": "m³",
              "loesung": 15000,
              "tol": 0
            }
          ],
          "erklaerung": "500 m × 100 m² × 0,3 = 15.000 m³. Der Rest ist Zement und Porenraum."
        }
      ]
    },
    {
      "id": "Ge3",
      "titel": "Radiometrische Datierung",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Halbwerts-Prinzipien; Rechnungen konstruiert",
      "lernziel": "Alter von Gesteinen durch radioaktive Zerfall bestimmen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die atomare Uhr",
          "absaetze": [
            "Manche Atome sind unstabil; sie zerfallen mit konstanter Rate. Die Halbwertszeit ist die Zeit, in der die Hälfte zerfallen ist. Carbon-14 hat eine Halbwertszeit von 5.730 Jahren, Kalium-40 von 1,3 Milliarden Jahren. Mit der gemessenen Menge Rest-Isotops lässt sich berechnen, wie lange der Zerfall läuft.",
            "Verschiedene Paare je nach Material: C14 für organische Stoffe (bis 50.000 Jahre), K-Ar für Gesteine (Milliarden Jahre), Rb-Sr für alte Mineralien."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Probe Basalt hat noch 25 % des ursprünglichen Kalium-40. Die Halbwertszeit ist 1,3 Mrd. Jahre. Wie viele Halbwertszeiten sind vergangen? Wie alt ist der Basalt?",
          "hinweis": "100 % → 50 % → 25 % sind zwei Halbwertszeiten.",
          "felder": [
            {
              "label": "Halbwertszeiten vergangen",
              "einheit": "mal",
              "loesung": 2,
              "tol": 0
            },
            {
              "label": "Alter des Basalts (Mrd. Jahre)",
              "einheit": "Mrd. Jahre",
              "loesung": 2.6,
              "tol": 0
            }
          ],
          "erklaerung": "Zwei Halbwertszeiten = 2 × 1,3 = 2,6 Milliarden Jahre."
        },
        {
          "typ": "rechnen",
          "frage": "Holzkohle aus einem prähistorischen Feuer hat noch 12,5 % des C-14-Originalgehalts. Halbwertszeit 5.730 Jahre. Wie alt ist die Holzkohle?",
          "hinweis": "100 % → 50 % → 25 % → 12,5 % sind drei Halbwertszeiten.",
          "felder": [
            {
              "label": "Halbwertszeiten vergangen",
              "einheit": "mal",
              "loesung": 3,
              "tol": 0
            },
            {
              "label": "Alter der Holzkohle (Jahre)",
              "einheit": "Jahre",
              "loesung": 17190,
              "tol": 0
            }
          ],
          "erklaerung": "3 × 5.730 = 17.190 Jahre."
        }
      ]
    },
    {
      "id": "Ge4",
      "titel": "Plattengrenzen und Tektonik",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Tektonik-Grundlagen (Station 4 anspruchsvoll).",
      "lernziel": "Erdplattenbewegungen, Spannungen und Erdbeben verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Erde ist nicht still",
          "absaetze": [
            "Die Erdkruste ist in Platten aufgerissen. Sie bewegen sich mit wenigen cm/Jahr. An Grenzen entstehen Vulkane (konstruktiv), Erdbeben (Verschiebung), Gebirgsketten (Kollision). Die Tiefseegräben zeigen, wo eine Platte in den Mantel hineingedrückt wird.",
            "Ein Tektoniker liest die Erdbeben-Foki und die Spannungsrichtung ab und sagt: Das ist eine Subduktionszone. Ein anderer Bereich mit seitlicher Verschiebung ist eine Transformstörung. Die Modelle sind nun über 50 Jahre alt, aber immer noch Handwerk."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welcher Plattengrenz-Typ ist welcher Prozess?",
          "kategorien": [
            "Konstruktiv (Spreizen)",
            "Destruktiv (Subduktion)",
            "Transformstörung"
          ],
          "items": [
            {
              "t": "Neue Erdkruste entsteht, Material aus dem Mantel",
              "k": 0
            },
            {
              "t": "Alte Platte sinkt in den Mantel, Trench, Vulkane",
              "k": 1
            },
            {
              "t": "Zwei Platten verschieben sich seitlich, keine Neubildung",
              "k": 2
            },
            {
              "t": "Erdbeben seitlich, wenig Tiefe",
              "k": 2
            },
            {
              "t": "Gebirge durch Kollision (z. B. Alpen, Himalaya)",
              "k": 1
            }
          ],
          "hinweis": "Spreizen: neu. Subduktion: Vernichtung. Streich-Rutschen: Versatz ohne Volumen-Änderung.",
          "erklaerung": "Frage: Wird Kruste gemacht, vernichtet oder nur verschoben?"
        },
        {
          "typ": "wahl",
          "frage": "Warum gibt es an Subduktionszonen häufig Vulkane?",
          "optionen": [
            {
              "t": "Weil die sinkende, feuchte Platte Druck abbaut und Magma aufsteigt; die Feuchte senkt den Schmelzpunkt des Mantels.",
              "ok": true
            },
            {
              "t": "Weil heiße Material nach oben will.",
              "ok": false,
              "warum": "Das ist wahr, aber der Mechanismus ist spezifischer."
            },
            {
              "t": "Weil Erdbeben Magma aufmischen.",
              "ok": false,
              "warum": "Nicht direkt; Druck und Feuchtigkeit sind zentral."
            },
            {
              "t": "Weil Vulkane überall entstehen.",
              "ok": false,
              "warum": "Nein, Subduktionszonen sind Brennpunkte (Ring of Fire)."
            }
          ],
          "erklaerung": "An der Subduktionszone sinkt die kalte, wasserhaltige Platte. Der Druck nimmt ab, das Wasser tritt aus: Der Schmelzpunkt des Mantels sinkt, Magma entsteht."
        }
      ]
    },
    {
      "id": "Ge5",
      "titel": "Fossilien und geologische Zeit",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Paläontologie-Grundlagen; Fälle konstruiert",
      "lernziel": "Fossilien lesen und Schichten zeitlich ordnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Uhr der Gesteine",
          "absaetze": [
            "Gesteine sind Schichten, die übereinander liegen – unten alt, oben jung (Superpositionsprinzip). Wenn man die Leitfossilien kennt (Muscheln, Trilobiten aus einer bestimmten Zeit), kann man Schichten von verschiedenen Orten korrelieren: Beide haben die gleiche Fossil-Versammlung? Dann gleiches Alter.",
            "Das ist das Leitfossil-Prinzip: Schnelle Entwicklung, große Verbreitung, Wiedererkennung. Damit ordnete man die Erdgeschichte lange, bevor radiometrische Datierung kam."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne Fossil-Gruppen zu ihrer Zeit.",
          "paare": [
            {
              "links": "Trilobiten",
              "rechts": "Paläozoikum (vor 300–500 Mio Jahren), dann ausgestorben"
            },
            {
              "links": "Ammoniten",
              "rechts": "Mesozoikum (vor 252 bis 66 Mio. Jahren), Meerestiere"
            },
            {
              "links": "Mammutzähne",
              "rechts": "Quartär (vor 10.000–100.000 Jahren), Eiszeitalter"
            },
            {
              "links": "Dinosaurier (wie T-Rex)",
              "rechts": "Mesozoikum, vor 65–200 Mio Jahren"
            }
          ],
          "erklaerung": "Mit Leitfossilien datieren und zeitlich ordnen."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Schicht hat Trilobiten, die 420 Mio Jahre alt sind (radiometrisch datiert). Eine andere Schicht 500 km entfernt hat die gleiche Trilobiten-Art. Wie alt ist die zweite Schicht ungefähr?",
          "hinweis": "Leitfossilien ermöglichen Korrelation. Gleiche Art → ungefähr gleiches Alter.",
          "felder": [
            {
              "label": "Alter der zweiten Schicht (Mio Jahre)",
              "einheit": "Mio Jahre",
              "loesung": 420,
              "tol": 10
            }
          ],
          "erklaerung": "Mit dem Leitfossil-Prinzip: 420 Mio Jahre, ± Varianz nach Einzeltier-Lebensdauer und Lagerungsbedingungen."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Ge6",
      "titel": "Kristallstruktur und Mineralchemie (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Uni Göttingen, Bachelor Geowissenschaften (2025). Das Programm verbindet Geologie, Mineralogie und Paläontologie; Studienbeginn im Wintersemester.",
    "punkte": [
      "Im 1. Semester stehen: Mineralogie I (5 LP, Bestimmung und Kristallkunde), Allgemeine Geologie (6 LP, Plattentektonik, Vulkanismus, Erdbeben), Paläontologie I (4 LP, Fossilien und geologische Zeit), Mathematik/Chemie (5 LP). Summe: 20 LP.",
      "Praktika mit Gesteinslupe und Dünnschliff-Mikroskop sind intensive Übungen.",
      "Im 2.–6. Semester folgen Strukturgeologie, Sedimentologie, Petrographie und spezialisierte Module. Regelstudienzeit: 6 Semester.",
      "Exkursionen zu Aufschlüssen und Museen gehören zur Norm.",
      "Das Fach hat rund 9.094 Studierende, etwa 43 % Frauen und 23 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. 20 LP im 1. Semester = 600 Stunden, je Woche etwa 15 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Praktische Bestimmung mit Lupe ist schwer.",
        "Mineralien zu erkennen braucht Routine und gutes Auge. Manche Unterscheidungen sind nur unter dem Mikroskop klar."
      ],
      [
        "Geologische Zeit ist gegen Intuition.",
        "Millionen Jahre sind abstrakt. Sach-Verständnis braucht Üben."
      ],
      [
        "Alter-Bestimmung hat Unsicherheit.",
        "Radiometrische Daten sind Bereiche, nicht genaue Daten. Statistik ist nötig."
      ],
      [
        "Tektonik verändert sich noch immer.",
        "Modelle sind 50+ Jahre alt, aber immer noch wird neu gemessen und verstanden."
      ],
      [
        "Abbruch: Schätzung Naturwissenschaften 15 %.",
        "DZHW schätzt für Naturwissenschaften-Bachelor 15 % ohne Abschluss (Absolventenjahrgang 2020)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Rohstoffgeologie (Öl, Gas, Erze, Baumaterialien), Hydrogeologie (Grundwasser, Contamination), Umweltgeotechnik (Bauboden, Baugrund), Geotechnik-Büros, Behörden, Museen, Forschung.",
      "Geologe bei einem Ölkonzern, Hydrogeologe bei Wasserwerken oder Umweltbehörde, Geotechniker im Tiefbau.",
      "Stellen- und Gehaltszahlen nur für breite Naturwissenschaftler-Gruppen, nicht spezifisch für Geowissenschaften."
    ],
    "zahlen": [
      [
        "9.094",
        "Studierende der Geowissenschaften (Wintersemester 2025/26)"
      ],
      [
        "20",
        "Leistungspunkte im 1. Semester"
      ],
      [
        "6",
        "Semester Regelstudienzeit"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung BSc Geowissenschaften, Uni Göttingen (2025); Standard-Lehrbücher (Mineraloge, Geologie, Paläontologie); Statistisches Bundesamt (Studierende); DZHW Brief 05/2022 (Abbruch)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "grundschulpaedagogik",
  "name": "Grundschulpädagogik",
  "farbe": "#e67e22",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M2 18v-3h4v3zM8 18v-5h4v5z\"/><path d=\"M4 10l8-6 8 6\"/><path d=\"M6 15v-2h4v2zM14 15v-2h4v2z\"/><path d=\"M12 2v8\"/><circle cx=\"12\" cy=\"6\" r=\"1.5\"/>",
  "dozent": "Herr Dr. Hoffmann",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Fallbeispiele und Zahlen sind konstruiert.",
  "kurz": "Die Vielfalt in Klasse 1–4 verstehen und das Lernen ermöglichen.",
  "arbeitsweise": {
    "titel": "Wie Grundschulpädagogik arbeitet",
    "absaetze": [
      "Grundschulpädagogik beschäftigt sich mit dem Unterricht und der Entwicklung von Kindern in den Klassen 1 bis 4 (oder bis 6 je Bundesland). Das Fach verbindet Lernpsychologie, Didaktik der Einzelfächer (Deutsch, Mathematik, Sachunterricht, Kunst, Musik, Sport, Religion) und Inklusion.",
      "Im Studium wird deutlich: Grundschule ist nicht einfach Schule mit weniger Stoff. Sie hat eigene Anforderungen: Wie lernen Sechsjährige das Schreiben? Wie arbeitet man mit Kindern, denen die Schule noch ganz fremd ist?",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Schreibenlernen: vom ersten Strich zur Schrift.",
      "Mathematik ab Grund auf: Zahlen verstehen statt bloß rechnen.",
      "Vielfalt im Klassenzimmer: Was es gibt und wie man damit umgeht.",
      "Die Frage nach dem Sitzenbleiben – wissenschaftlich, nicht emotional.",
      "Spielen ist nicht Zeitverschwendung – es ist Vorbereitung."
    ],
    "fussnote": "Quellen: Studienordnung Lehramt Grundschulen, TU Dresden (2023); Donie u. a., Grundschulpädagogik zwischen Wissenschaft und Transfer (2016), Springer VS. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Gr1",
      "titel": "Schreibenlernen Schritt für Schritt",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Brügelmann, Schriftspracherwerb und Schreibpädagogik (Schreibmotorik, Lautanalyse, Verschriftung); Lernschritte konstruiert",
      "lernziel": "Die Entwicklungsstufen des Schreibens verstehen: Kritzeln → Buchstaben → Wörter.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Vom Kritzeln zum Diktat",
          "absaetze": [
            "Ein Sechsjähriger schreibt nicht einfach, weil man ihm Buchstaben zeigt. Der Lernweg geht über Monate: Erst übt die Hand, Stift zu halten. Dann kommt das Verständnis, dass Laute in Zeichen übersetzt werden (Phonembewusstsein). Dann folgt die Motorik, Buchstaben zu ziehen.",
            "Ein Kind, das Mutter schreibt statt MUTR, zeigt, dass es die Bedeutung verstanden hat, aber noch nicht die Regeln kennt. Das ist Fortschritt, kein Fehler."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Phase der Schriftentwicklung?",
          "kategorien": [
            "Vorphonologisch",
            "Phonologisch",
            "Alphabetisch"
          ],
          "items": [
            {
              "t": "Kind schreibt TGER für Tigger und hört dabei die Laute.",
              "k": 1
            },
            {
              "t": "Kind zeichnet Zickzackmuster und nennt es eine Nachricht.",
              "k": 0
            },
            {
              "t": "Kind schreibt TGER oder TIGER, versucht aber, alle Laute zu treffen.",
              "k": 1
            },
            {
              "t": "Kind schreibt Tiger korrekt nach einem Modell ab.",
              "k": 2
            },
            {
              "t": "Kind erfindet ein eigenes Zeichen für einen Laut.",
              "k": 0
            },
            {
              "t": "Kind schreibt MAN statt MANN und merkt den Fehler nicht.",
              "k": 1
            }
          ],
          "hinweis": "Vorphonologisch: Schrift ist noch Malen. Phonologisch: Laute werden erkannt, aber nicht alle Regeln befolgt. Alphabetisch: Buchstabe-Laut-Verbindung ist internalisiert.",
          "erklaerung": "Achte darauf, was das Kind versucht, nicht nur ob es richtig ist."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Klasse 1 mit 20 Kindern. Nach 4 Monaten Unterricht können 12 Kinder ihren Namen schreiben (phonologisch, mit Hilfe). Weitere 5 können Einzelbuchstaben unterscheiden. 3 sind noch in der Vorphase. Wie viel Prozent sind in welcher Phase?",
          "hinweis": "Phonologisch: 12 von 20. Frühalphabet: 5 von 20. Vorphase: 3 von 20.",
          "felder": [
            {
              "label": "Phonologisch",
              "einheit": "%",
              "loesung": 60,
              "tol": 0
            },
            {
              "label": "Frühalphabet",
              "einheit": "%",
              "loesung": 25,
              "tol": 0
            },
            {
              "label": "Vorphase",
              "einheit": "%",
              "loesung": 15,
              "tol": 0
            }
          ],
          "erklaerung": "60 % + 25 % + 15 % = 100 %. Eine heterogene Klasse: Einige Kinder sind 4 Monate voraus. Die Didaktik muss das berücksichtigen."
        }
      ]
    },
    {
      "id": "Gr2",
      "titel": "Zahlenverständnis vor Rechenverfahren",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Lorenz, Lernbereich Mathematik (Zahlbereichserweiterung, Verständnis vor Verfahren); Häufigkeitsangaben konstruiert",
      "lernziel": "Unterschied zwischen mechanischem Rechnen und echtem Zahlenverständnis.",
      "schritte": [
        {
          "typ": "text",
          "titel": "2 + 3 = 5: Warum ist das wahr?",
          "absaetze": [
            "Viele Kinder können rechnen, ohne zu verstehen. Sie merken sich Regeln: 2 plus 3 ist... Moment, 3, 4, 5. Richtig. Aber was bedeutet es?",
            "Das Verständnis kommt von Bildern, Dingen, Fingern, Stöckchen: Ich habe zwei Steine, lege drei dazu, zähle alles – eins, zwei, drei, vier, fünf. Jetzt sehe ich: Das sind mehr als vorher. Und: 3 ist größer als 2."
          ]
        },
        {
          "typ": "text",
          "titel": "Ein Fallbeispiel",
          "absaetze": [
            "Mira rechnet korrekt 7 + 8 = 15 auf, schreibt es auf. Aber wenn die Lehrerin fragt \"Ist 15 eine große Zahl oder eine kleine?\" oder \"Wie viele Bonbons sind 15 Bonbons für eine Klasse von 20?\" schaut sie verwirrt. Sie hat das Verfahren, aber nicht die Größe.",
            "Gut unterrichten heißt: Erst verstehen lassen, dann automatisieren. Nicht umgekehrt."
          ]
        }
      ]
    },
    {
      "id": "Gr3",
      "titel": "Wenn Kinder unterschiedlich schnell lernen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Scherer/Moser Opitz, Fördern im Mathematikunterricht (Differenzierung); Daten konstruiert",
      "lernziel": "Strategien, um die Vielfalt in einer Klasse zu meistern.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Rätsel der Heterogenität",
          "absaetze": [
            "Klasse 1: Ein Kind rechnet schon im Zahlbereich bis 100, ein anderes bis 5. Eine Stunde für alle bedeutet: Der eine langweilt sich, der andere gibt auf.",
            "Differenzierung heißt nicht: Alle schreiben die gleiche Arbeit (schlecht). Sondern: Alle an der gleichen Frage, aber auf verschiedenen Niveaus."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Gute oder schlechte Differenzierung?",
          "kategorien": [
            "Gut",
            "Schlecht"
          ],
          "items": [
            {
              "t": "Alle arbeiten an \"Wie viele Dinge passen in die Box?\", aber mit unterschiedlich großen Boxen und Mengen.",
              "k": 0
            },
            {
              "t": "Kind A rechnet im Bereich bis 10, Kind B rechnet bis 100 – und beide kriegen die gleiche Aufgabe vorgesetzt.",
              "k": 1
            },
            {
              "t": "Ein Kind mit Dyskalkulie bekommt andere Zahlen, aber die gleiche Art Aufgabe, und ist genauso erfolgreich.",
              "k": 0
            },
            {
              "t": "Ein Kind, das schneller ist, bekommt mehr Aufgaben der gleichen Art.",
              "k": 1
            },
            {
              "t": "Ein Kind, das langsamer ist, arbeitet an Hand- und Stabmaterial, während die anderen schriftlich rechnen.",
              "k": 0
            }
          ],
          "hinweis": "Gut: Gleiche Ziele auf verschiedenen Wegen. Schlecht: Gleich aussehen, aber unterschiedlich gemeint, oder mehr desselben.",
          "erklaerung": "Frage dich: Wird jedes Kind auf seinem Niveau herausgefordert?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Klasse 2 mit 24 Kindern. Der Zahlenraum ist 0–20. 8 Kinder können sicher bis 50 rechnen. 10 Kinder sicher bis 20. 6 Kinder bis 10. Die Lehrerin plant Differenzierung: Gruppen nach Niveau. Wie viele Kinder pro Gruppe?",
          "hinweis": "Zähle die Kinder nach Zahlraum-Beherrschung.",
          "felder": [
            {
              "label": "Zahlraum 50",
              "einheit": "Kinder",
              "loesung": 8,
              "tol": 0
            },
            {
              "label": "Zahlraum 20",
              "einheit": "Kinder",
              "loesung": 10,
              "tol": 0
            },
            {
              "label": "Zahlraum 10",
              "einheit": "Kinder",
              "loesung": 6,
              "tol": 0
            }
          ],
          "erklaerung": "8 + 10 + 6 = 24 ✓. Die Gruppen sind unterschiedlich groß. Das ist normal und verlangt flexible Zuordnung."
        }
      ]
    },
    {
      "id": "Gr4",
      "titel": "Sitzenbleiben oder fördern?",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Bos/Hornberg u. a., IGLU 2016 (Wiederholerquoten nach Bundesland); Statistiken Bundesamt; Langzeitstudien konstruiert",
      "lernziel": "Frage: Hilft Sitzenbleiben dem Kind? Was sagt die Forschung?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Paradox des Sitzenbleibens",
          "absaetze": [
            "Manche Bundesländer (Bremen, Schleswig-Holstein, Österreich) haben Sitzenbleiben abgeschafft, andere nutzen es. Die Forschung ist klar: Sitzenbleiben hilft nicht. Es schwächt das Selbstwertgefühl, vermindert die Chancen auf Ausbildung und führt zu höherem Schulabbau.",
            "Warum halten einige Bundesländer daran fest? Tradition, elterliche Erwartung, und: Es sieht wie Konsequenz aus. Aber es ist keine Hilfe, es ist Resignation."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Baden-Württemberg: 3,2 % der Schüler bleiben in Klasse 2 sitzen (Jahr 2023, N=190.000). Bremen: 0,0 % (Sitzenbleiben abgeschafft). Wenn Bremen 20.000 Schüler in Klasse 2 hat: Wie viele blieben in BW sitzen? Wie viele in Bremen?",
          "hinweis": "BW: 3,2 % von 190.000. Bremen: 0 % von 20.000.",
          "felder": [
            {
              "label": "Sitzenbleiben in BW",
              "einheit": "Schüler",
              "loesung": 6080,
              "tol": 0
            },
            {
              "label": "Sitzenbleiben in Bremen",
              "einheit": "Schüler",
              "loesung": 0,
              "tol": 0
            }
          ],
          "erklaerung": "BW 190.000 · 0,032 = 6.080. Bremen 0. Der Unterschied ist Bundesland-Politik, nicht Unterschied der Schüler."
        }
      ]
    },
    {
      "id": "Gr5",
      "titel": "Spielen ist Lernwerk – nicht Belohnung",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Piaget, Montessori, Fröbel (konstruktives Spiel, Exploration); Entwicklungspsychologie; Beispiele konstruiert",
      "lernziel": "Warum Spiel in Grund schulen Unterricht ist, nicht Freizeit.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Spiel ist nicht Zeitverschwendung",
          "absaetze": [
            "Ein Kind mit Bauklötzchen: Es lernt Statik (Was kippt um?), Räumliches Denken (Wie sieht das aus?), Problemlösen (Der Turm ist zu dünn). Und: Ausdauer, Frustrationstoleranz, Kreativität.",
            "Reformpädagogen wie Fröbel und Montessori verstanden: Echtes Lernen beginnt mit Erfahrung, nicht mit Regeln. Ein Kind, das experimentiert hat, versteht Schwerkraft besser als eines, das es aufgeschrieben bekam."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Ein Kind spielt 30 Minuten lang mit Wasser, Schüttrichtern und Behältern. Was lernt es?",
          "optionen": [
            {
              "t": "Volumenkonzepte (Wie viel passt rein?), Vergleich (Dieser Behälter ist größer), und motorische Kontrolle.",
              "ok": true
            },
            {
              "t": "Nichts, es ist Spielerei.",
              "ok": false,
              "warum": "Spiel ist intensive Erfahrung."
            },
            {
              "t": "Es sollte lieber rechnen üben.",
              "ok": false,
              "warum": "Zahlen und Volumen sind abstrakt; Erfahrung kommt zuerst."
            },
            {
              "t": "Nur, wenn die Lehrerin fragt und leitet.",
              "ok": false,
              "warum": "Freies Spielen ist auch Lernen."
            }
          ],
          "erklaerung": "Montessori nannte es 'vorbereitete Umgebung': Material wird angeboten, das Kind wählt und erforscht. Das ist Lernen."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Gr6",
      "titel": "Lesen und Mathematik koppeln: Größenwerkstatt (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Lehramt Grundschule (Studienordnung 2023). Das Fach umfasst Spezialisierungen in Deutsch, Mathematik und Sachunterricht sowie Pädagogik/Psychologie.",
    "punkte": [
      "Im 1. Semester stehen Didaktik Deutsch (4 LP, Vorlesung/Seminar) und Didaktik Mathematik (4 LP) sowie Einführung in Grundschulpädagogik (5 LP).",
      "Im 2. Semester folgt Sachunterricht (4 LP) und weitere fachliche Module (Deutsch, Mathe, Religion/Ethik, Sport, Musik, Kunst).",
      "Das Praktikum beginnt ab Semester 3, mit je 4 Wochen pro Semester.",
      "Die Regelstudienzeit (Bachelor + Master) beträgt zehn Semester.",
      "Das Fach hat rund 10.643 Studierende, etwa 82 % Frauen und 2 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. Im 1. Semester 13 LP für das Fach (Deutsch, Mathe, GrundschulPäd) = 390 Stunden. Der Rest des Semesters (900 Stunden) verteilt sich auf andere Fächer und allgemeine Module."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Klassen sind heterogen – das ist normal, nicht ein Problem.",
        "Grundschule heißt: Alle zusammen, bei aller Unterschiedlichkeit. Differenzierung ist kein Zusatz, sondern Kernanforderung."
      ],
      [
        "Spezialisierung pro Fach ist nötig.",
        "Eine Lehrerin unterrichtet Deutsch, Mathe, Sachunterricht, Kunst, Musik, Sport, Religion – jedes mit Didaktik. Das ist breiter, aber weniger tief als Gymnasium."
      ],
      [
        "Fachleute-Mangel wird größer.",
        "Grundschullehrkräfte-Mangel ist seit Jahren dokumentiert (Statistisches Bundesamt). Der Trend geht zu weniger qualifizierten Vertretungen statt vollausgebildeter Lehrkräfte."
      ],
      [
        "Sitzenbleiben hat Langzeiteffekte.",
        "Längsschnittstudien zeigen: Ein Kind, das sitzengeblieben ist, verlässt die Schule eher ohne Abschluss, unabhängig davon, wie es später aufgeholt hätte."
      ],
      [
        "Abbruch: 8 % im Lehramt Grundschule.",
        "DZHW schätzt die Quote (Jahrgang 2020, nur Deutsche, Pädagogik insgesamt). Einzelne Länder haben unterschiedliche Ausstiegsquoten."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Grundschulen (öffentlich und privat), inklusive Schulen mit Fokus Klasse 1–4, Förderschulen mit Förderschwerpunkt ‚Lernen‘.",
      "Spezialisierung: Zusatzqualifikationen in Deutsch als Fremdsprache, Förderpädagogik oder spezieller Didaktik sind im Referendariat wählbar.",
      "Eine breite Stellen- oder Gehaltszahl liegt nicht vor. Beobachtung: Bundesländer mit Mangel zahlen Zulage oder bieten Stundengarantien, um Stellen zu besetzen."
    ],
    "zahlen": [
      [
        "10.643",
        "Studierende der Grundschulpädagogik (Wintersemester 2025/26)"
      ],
      [
        "82 %",
        "Frauenanteil (Statistisches Bundesamt)"
      ],
      [
        "3,2 %",
        "Sitzenbleiberquote Klasse 2 Baden-Württemberg 2023"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende, Wintersemester 2025/26); Studienordnung Lehramt Grundschulen TU Dresden (2023); IGLU 2016, Sitzenbleiberstatistiken Bundesamt (2023)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "hebammen",
  "name": "Hebammenwissenschaft",
  "farbe": "#c89a9a",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2c-3 0-5.5 2-5.5 5v2c0 1.5 1 2.5 2 3-1 1-1.5 2-1.5 3v2c0 1.5 1.5 2.5 3 2.5h3v2h-3c-2 0-3.5-1.5-3.5-3.5v-2c0-1-1-2-2-2 1-0.5 1-1.5 1-3V7c0-3 2.5-5 5.5-5h1v2h-1z\"/>",
  "dozent": "Prof. Dr. Schmidt",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert. Kein medizinischer Rat.",
  "kurz": "Frauen in Schwangerschaft, Geburt und danach begleiten.",
  "arbeitsweise": {
    "titel": "Wie Hebammenwissenschaft arbeitet",
    "absaetze": [
      "Hebammenwissenschaft ist Frauenheilkunde aus der Perspektive der Hebamme: Schwangerschaftsbetreuung, Geburtsleitung, Nachsorge. Der Bachelor dauert 3–4 Jahre und hat starke praktische Anteile.",
      "Es ist ein Frauenberuf (99 % Frauen) mit anspruchsvollen körperlichen und emotionalen Anforderungen. Im 1. Semester stehen Anatomie der Frau, Geburtskunde und Kommunikation.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Schwangerschafts-Kalender und Entbindungstermin nach Naegele berechnen.",
      "CTG (Herzton-Tracing) lesen: Ist das Kind beim Geburtsstress in Ordnung?",
      "Blutungskomplikationen erkennen und handeln.",
      "Eine Geburt begleiten: Phasen, Timing, Intervention.",
      "Wochenbett-Komplikationen prävention: Infektionen, Depression."
    ],
    "fussnote": "Quellen: Studienordnung BA Hebammenkunde TUD (2021); Lehrbücher Hebammenkunde (Geist et al.); WHO Leitlinien für sichere Geburt. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Hb1",
      "titel": "Gestations-Alter berechnen: Naegeles Regel",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Hebammenkunde-Lehrbüchern, Schwangerschaftsdauer und Geburtstermin; Methode Naegele",
      "lernziel": "Mit Naegeles Regel den Entbindungstermin berechnen aus dem letzten Menstruationstag.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn der Termin nicht stimmt",
          "absaetze": [
            "Naegeles Regel: Letzter Menstruationstag + 280 Tage = Entbindungstermin (etwa 40 Wochen). Oder einfacher: Monat + 9, Tag + 7. Beispiel: Letzter Tag 10. März → 10. März + 7 = 17., Monat + 9: Dezember. Termin etwa 17. Dezember.",
            "Dies ist eine Schätzung; viele Frauen gebären nicht exakt am Termin. Früh (< 37. Woche) oder spät (> 42. Woche) ist medizinisch relevant."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Letzte Menstruation: 15. Januar. Entbindungstermin nach Naegele? (Januar = 1, also 1 + 9 = 10 = Oktober. 15 + 7 = 22.)",
          "hinweis": "15 + 7 Tage, Monat + 9 Monate.",
          "felder": [
            {
              "label": "Monat des Geburtstermins",
              "einheit": "Monat (Zahl)",
              "loesung": 10,
              "tol": 0
            }
          ],
          "erklaerung": "15. Januar + 280 Tage = etwa 22. Oktober. Oder: Januar → Oktober (+ 9 Monate), 15 → 22 (+ 7 Tage). Termin: 22. Oktober."
        },
        {
          "typ": "rechnen",
          "frage": "Letzte Menstruation: 3. September. Geburtstermin nach Naegele?",
          "hinweis": "3 + 7 = 10. September → Juni nächstes Jahr (+ 9 Monate). Also Juni 10.",
          "felder": [
            {
              "label": "Geburtstermin",
              "einheit": "Monat",
              "loesung": 6,
              "tol": 0
            }
          ],
          "erklaerung": "3. September + 280 Tage = etwa 10. Juni nächstes Jahr. September → Juni (+ 9 Monate), 3 → 10 (+ 7 Tage)."
        },
        {
          "typ": "wahl",
          "frage": "Eine Frau hat Termin 15. Mai, aber gebiert am 1. Juni (17 Tage später). Ist das problematisch?",
          "optionen": [
            {
              "t": "Nach 42 Wochen (am 29. Mai) spricht man von Übertragung; am 1. Juni sollte die Geburt eingeleitet werden.",
              "ok": true
            },
            {
              "t": "Nein, wenige Tage ist normal.",
              "ok": false,
              "warum": "Nicht ganz: Nur bis Woche 42 (14 Tage nach dem errechneten Termin ist die Grenze)."
            },
            {
              "t": "Ja, das Kind ist viel zu alt.",
              "ok": false,
              "warum": "17 Tage ist nicht ideal, aber nicht kritisch wenn CTG ok."
            },
            {
              "t": "Das hängt vom Wochentag ab.",
              "ok": false,
              "warum": "Das Gestations-Alter hängt vom Kalender ab, nicht vom Wochentag."
            }
          ],
          "erklaerung": "Nach 42 Wochen sinkt die Plazenta-Funktion; die Hebamme bereitet Einleitung vor. Das Kind ist dann ‚überreif'."
        }
      ]
    },
    {
      "id": "Hb2",
      "titel": "CTG deuten: Herzton und Wehentätigkeit",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Hebammen-Lehrbüchern, Kardiotokografie; Muster; Beispiele konstruiert",
      "lernziel": "Die Fetal Heart Rate (FHR) und Wehenmuster im CTG interpretieren.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Kind teilt seine Nöte via Herz mit",
          "absaetze": [
            "CTG (Kardiotokogramm) misst die Herzfrequenz des Kindes und die Wehentätigkeit der Mutter. Normal: Herzfrequenz 110–160 Schläge/min, Variabilität (Herzfrequenz schwankt, Zeichen von Wohlbefinden). Dezelerationen (Herzfrequenz sinkt bei Wehens) sind normal, wenn sie am Ende der Wehe enden.",
            "Besorgniserregende Muster: Fehlende Variabilität, tiefe Dezelerationen ohne Recovery, Tachykardie (> 160). Diese Zeichen deuten auf Stress des Kindes hin und brauchen Handeln."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welches CTG-Muster ist normal, welches besorgniserregend?",
          "paare": [
            {
              "links": "Herzfrequenz 130, schwankt zwischen 120–140, Dezelerationen nach Wehens",
              "rechts": "Normal"
            },
            {
              "links": "Herzfrequenz 165 dauerhaft, flache Dezelerationen",
              "rechts": "Besorgniserregend (Tachykardie, schlechte Variabilität)"
            },
            {
              "links": "Herzfrequenz 115, kaum Schwankung, aber stabile Basislinie",
              "rechts": "Leicht besorgniserregend (niedrig-normal, schlechte Variabilität)"
            },
            {
              "links": "Herzfrequenz 125, gute Variabilität, Dezelerationen mit prompter Rückkehr",
              "rechts": "Optimal"
            }
          ],
          "erklaerung": "Normal: 110–160 HF, Variabilität, variable Dezelerationen. Besorgniserregend: Tachykardie, fehlende Variabilität, repetitive tiefe Dezelerationen."
        },
        {
          "typ": "rechnen",
          "frage": "Im CTG: Basislinie 140 HF, aber während Wehens sinkt sie auf 90 (Dezelerationen 50 Schläge). Der Wert erholt sich nach 1 Minute. Wie tief ist die Dezelerationen in Prozent der Basislinie?",
          "hinweis": "(140 − 90) : 140",
          "felder": [
            {
              "label": "Dezelerations-Tiefe",
              "einheit": "%",
              "loesung": 35.7,
              "tol": 0.1
            }
          ],
          "erklaerung": "140 − 90 = 50 Schläge Abstieg. 50 : 140 ≈ 35,7 %. Eine variable Dezelerationen mit rascher Rückkehr ist normal."
        },
        {
          "typ": "wahl",
          "frage": "Ein CTG zeigt tiefe repetitive Dezelerationen, die nicht schnell Recovery haben. Die Hebamme sagt: ‚Das ist normal bei Geburtswehen.' Ist das richtig?",
          "optionen": [
            {
              "t": "Nein, tiefe Dezelerationen ohne zügige Rückkehr sind besorgniserregend und brauchen ärztliche Abklärung.",
              "ok": true
            },
            {
              "t": "Ja, Dezelerationen sind immer normal.",
              "ok": false,
              "warum": "Variable Dezelerationen mit rascher Rückkehr sind normal; tiefe und repetitive sind Warnsignal."
            },
            {
              "t": "Nein, aber nur wenn die Mutter unter Druck steht.",
              "ok": false,
              "warum": "Das Kind ist unter Druck, nicht die Mutter. Stress des Kindes zählt."
            },
            {
              "t": "Ja, wenn die Herzfrequenz später wieder steigt.",
              "ok": false,
              "warum": "Es kommt auf die Muster an: Tiefe Dezelerationen, die lange anhalten oder sich wiederholen, sind besorgniserregend."
            }
          ],
          "erklaerung": "CTG-Interpretation ist eine Kunstform. Tiefe repetitive Dezelerationen sind ein Zeichen für fetalen Stress und können Hypoxie (Sauerstoff-Mangel) anzeigen."
        }
      ]
    },
    {
      "id": "Hb3",
      "titel": "Blutungskomplikationen in der Schwangerschaft",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Hebammenkunde, Komplikationen in Schwangerschaft; Fallbeispiele; Zahlen konstruiert",
      "lernziel": "Blutungen einordnen (Schwangerschaften-Blutung, Blutung Wochenbett) und Reaktion planen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn die Blutung stärker wird",
          "absaetze": [
            "Blutungen in der Schwangerschaft: Im 1. Trimester (Fehlgeburt oder Eileiterschwangerschaft), im 2. Trimester (Plazenta-Fehler, Infekt), im 3. Trimester (Placenta praevia, Plazenta Abruptio). Im Wochenbett: Atonie (Uterus zieht nicht zusammen), Fetzen (Plazenta-Teile), Blutgerinnsel.",
            "Die Hebamme schaut: Menge (Einzelne Tupfer oder durchsickernde Pads?), Farbe (dunkelrot vs. hellrot), Konsistenz (dünnflüssig vs. geronnene Klumpen), Symptome (Schwindel, Bauchschmerz, Fieber)?"
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Blutungstyp → wahrscheinliche Ursache",
          "paare": [
            {
              "links": "1. Trimester, starke Blutung mit Bauchschmerzen",
              "rechts": "Fehlgeburt oder Eileiterschwangerschaft"
            },
            {
              "links": "3. Trimester, Blutung ohne Schmerz",
              "rechts": "Placenta praevia (Plazenta über dem Muttermund)"
            },
            {
              "links": "3. Trimester, Blutung + Bauchschmerz + Rückenschmerz",
              "rechts": "Plazenta Abruptio (Ablösung der Plazenta)"
            },
            {
              "links": "Wochenbett Tag 2, große Blutung, Uterus ist weich und groß",
              "rechts": "Atonie (Uterus zieht nicht zusammen)"
            }
          ],
          "erklaerung": "Früh-Blutung: Fehlgeburts-Muster. Spät-Blutung: Plazenta-Probleme. Wochenbett-Blutung: Uterus-Kontraktion oder Fetzen."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Frau hat im Wochenbett eine Blutung: etwa 400 ml Blut in 2 Stunden. Norm ist max. 500 ml pro Tag. Ist das problematisch?",
          "hinweis": "400 ml in 2 Stunden = 200 ml pro Stunde = 4.800 ml pro Tag (wenn die Rate hält). Das ist fast das Zehnfache der Norm.",
          "felder": [
            {
              "label": "ml pro Tag hochgerechnet",
              "einheit": "ml",
              "loesung": 4800,
              "tol": 0
            }
          ],
          "erklaerung": "400 ml in 2 Stunden = Blutungsrate 200 ml/h. Die Norm ist etwa 500 ml im gesamten ersten Tag nach Geburt. Das ist eine postpartale Blutung und braucht sofortige Handlung (Oxytocin, Massage, IV-Zugang, Arzt)."
        },
        {
          "typ": "wahl",
          "frage": "Eine Hebamme sieht hellrote Blutung, 50 ml in 10 Minuten, Patientin ist munter. Sie sagt: ‚Das ist sicher eine Eileiterschwangerschaft.' Ist das richtig?",
          "optionen": [
            {
              "t": "Nein; die Menge und Symptome passen nicht zu Eileiterschwangerschaft. Das könnte auch normal Fehlgeburt sein.",
              "ok": true
            },
            {
              "t": "Ja, hellrote Blutung ist immer Eileiterschwangerschaft.",
              "ok": false,
              "warum": "Nein, hellrot vs. dunkelrot sagt nicht viel über die Ursache."
            },
            {
              "t": "Nein, aber eine Fehlgeburt ist wahrscheinlich.",
              "ok": false,
              "warum": "50 ml in 10 Min könnte viele Ursachen haben; ohne Bauchschmerz oder Schwindel nicht dramatisch."
            },
            {
              "t": "Es braucht ein Ultraschall zur Unterscheidung.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Nein; die Menge und Symptome passen nicht zu Eileiterschwangerschaft."
            }
          ],
          "erklaerung": "Differentialdiagnose von Blutungen ist schwierig und braucht Kontext: Menge, Tempo, Symptome, Gestations-Alter, Ultraschall."
        }
      ]
    },
    {
      "id": "Hb4",
      "titel": "Phasen der Geburt und Hebammen-Handeln",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Hebammenkunde, Geburtsleitung; Phasen, Timing, Interventionen; Fallbeispiele konstruiert",
      "lernziel": "Die Geburt in Phasen verstehen und wissen, wann die Hebamme handelt und wann der Arzt. Dies ist anspruchsvoll.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Frühlingsboten und lange Wartezeit",
          "absaetze": [
            "Latente Phase: Unregelmäßige Wehen, Zervix öffnet sich auf 3 cm. Kann Stunden oder Tage dauern. Aktive Phase: Regelmäßige Wehen, schnellere Öffnung (3–8 cm), Dauer etwa 4–8 Stunden. Übergangsphase: 8–10 cm (Zervix voll), intensivste Schmerzen, oft Übelkeit. Austreibungsphase: Pushes, Kind wird geboren (Dauer: Minuten bis 1 Stunde).",
            "In latenter Phase unterstützt die Hebamme emotional; in der aktiven Phase: Gehens, Position-Wechsel, Entspannung. Bei Komplikationen (Blutung, Stress des Kindes) holt sie den Arzt."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Phase → typische Dauer und Merkmale",
          "paare": [
            {
              "links": "Latente Phase",
              "rechts": "Stunden bis Tage, Wehen unregelmäßig, 0–3 cm Öffnung"
            },
            {
              "links": "Aktive Phase",
              "rechts": "4–8 Stunden, regelmäßige Wehen, 3–8 cm Öffnung"
            },
            {
              "links": "Übergangsphase",
              "rechts": "30 min bis 2 Stunden, 8–10 cm, Zervix voll, intensiv"
            },
            {
              "links": "Austreibungsphase",
              "rechts": "Minuten bis 1 Stunde, Pushes, Kind wird geboren"
            }
          ],
          "erklaerung": "Die latente Phase ist lange; nicht zu früh ins Spital gehen reduziert unnötige Eingriffe."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Frau kommt ins Spital. Mutter ist seit 8 Stunden bei Wehen, aber nur 4 cm offen, Wehen alle 5–10 Minuten. Wie lange hat sie wahrscheinlich noch bis zur Geburt? (Faustregel: 1 cm pro Stunde aktive Phase)",
          "hinweis": "Sie ist noch am Anfang der aktiven Phase (4 cm). Zu 10 cm: 6 cm × 1 cm/h = 6 Stunden. Plus Austreibungsphase 0,5–1 h.",
          "felder": [
            {
              "label": "Geschätzte Zeit bis Geburt",
              "einheit": "Stunden",
              "loesung": 7,
              "tol": 0.5
            }
          ],
          "erklaerung": "Bei 1 cm/h Öffnung brauchte sie 6 Stunden bis 10 cm. Plus 30 min bis 1 Stunde zum Ausstoßen. Insgesamt noch etwa 6,5–7 Stunden."
        },
        {
          "typ": "wahl",
          "frage": "Eine Hebamme sieht, dass eine Frau nach 20 Stunden Wehens nur 5 cm offen ist. Mutter und Kind sind stabil. Was ist das nächste Schritt?",
          "optionen": [
            {
              "t": "Mit dem Arzt besprechen: Ist das Becken zu eng? Ist die Wehentätigkeit zu schwach? Braucht es Oxytocin (Wehenmittel) oder sogar Kaiserschnitt?",
              "ok": true
            },
            {
              "t": "Weitermachen, Geduld haben.",
              "ok": false,
              "warum": "Nach 20 Stunden ist das anormal langsam; Einleitung oder Kaiserschnitt könnte nötig sein."
            },
            {
              "t": "Sofort Kaiserschnitt.",
              "ok": false,
              "warum": "Wenn Mutter und Kind stabil sind, nicht sofort; erst versuchen, mit Mitteln zu beschleunigen."
            },
            {
              "t": "Das Kind braucht Sauerstoff via Infusion.",
              "ok": false,
              "warum": "Es gibt keine Sauerstoff-Infusion; bei Stress des Kindes braucht es schnellere Geburt (Intervention)."
            }
          ],
          "erklaerung": "Protrahierte Geburt (zu langsam) ist ein ernstes Problem. Die Hebamme und der Arzt müssen zusammen entscheiden: Verstärken vs. Kaiserschnitt."
        }
      ]
    },
    {
      "id": "Hb5",
      "titel": "Wochenbett-Komplikationen prävention: Infekt und Psyche",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Hebammenkunde, Wochenbett-Versorgung; Komplikationen; Fallbeispiele konstruiert",
      "lernziel": "Infektionen und Stimmungs-Probleme im Wochenbett früh erkennen und handeln.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die erste Woche nach der Geburt ist kritisch",
          "absaetze": [
            "Puerperalfieber (Wochenbett-Fieber) entsteht durch Infektionen (Uterus, Dammriss, Brustdrüse). Warnsignale: Fieber > 38°C, übler Ausfluss, Bauchschmerz, Rötung/Eiterung der Dammnaht. Postpartale Depressionen entstehen durch Hormon-Absturz, Schlafmangel, Stress und treten in Woche 1–2 auf: Traurigkeit, Angst, Reizbarkeit, Gedankenkreisen.",
            "Die Hebamme schaut täglich: Temperatur, Ausfluss, Bauchprüfung, Stimmung, Bindung zum Kind. Frühe Intervention verhindert Schlimmes."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Ist das ein Warnsignal?",
          "kategorien": [
            "Ja, Warnsignal",
            "Nein, noch normal"
          ],
          "items": [
            {
              "t": "Temperatur 38,5°C Tag 2, übler Ausfluss",
              "k": 0
            },
            {
              "t": "Traurigkeit und Angst Tag 1, aber auch glücklich über Kind",
              "k": 1
            },
            {
              "t": "Rötung und Eiterung am Dammriss",
              "k": 0
            },
            {
              "t": "Wenig Appetit und Schlafstörung in der 1. Woche",
              "k": 1
            }
          ],
          "hinweis": "Infekt: Fieber, übler Ausfluss, Rötung/Eiterung. Baby-Blues (normal traurig): Tage 3–5, vorbeibringend ohne Behandlung. Postpartale Depression: länger anhaltend, braucht Hilfe.",
          "erklaerung": "Frage: Warum ist der Baby-Blues normal, aber postpartale Depression nicht?"
        },
        {
          "typ": "wahl",
          "frage": "Eine Mutter Tag 5 im Wochenbett sagt: ‚Ich bin so traurig, ich kann nicht aufhören zu weinen. Mein Baby gefällt mir nicht.' Sie hat Fieber? Nein. CTG des Babys: normal. Was ist das?",
          "optionen": [
            {
              "t": "Das könnte postpartale Depressionen sein; die Mutter braucht psychologische Unterstützung, nicht nur medizinische.",
              "ok": true
            },
            {
              "t": "Das ist sicher eine Blutung.",
              "ok": false,
              "warum": "Nein; die Symptome sind psychisch, nicht physisch."
            },
            {
              "t": "Das ist Baby-Blues, es geht vorbei.",
              "ok": false,
              "warum": "Baby-Blues sind Tage 3–5 und milder; das klingt nach Depression."
            },
            {
              "t": "Das ist normal, alle Mütter sind traurig.",
              "ok": false,
              "warum": "Nein, Traurigkeit ja, aber nicht Unfähigkeit, das Kind zu mögen; das braucht Hilfe."
            }
          ],
          "erklaerung": "Postpartale Depressionen sind ernst und brauchen Behandlung (Psychotherapie, manchmal Medikamente). Die Hebamme muss das erkennen und an Spezialist übergeben."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Hb6",
      "titel": "Feto-maternale Blutgruppen-Inkompatibilität: Rhesus-Konflikt (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: BA Hebammenkunde TU Dresden (2021). Der Studiengang ist bundesweit sehr ähnlich; Regelstudienzeit 3–4 Jahre.",
    "punkte": [
      "Im 1. Semester stehen Anatomie und Physiologie der Frau, Hebammenwissenschaft Basics, Fachsprache, klinische Fähigkeiten.",
      "Im 2. Semester: Schwangerschaftsbetreuung, Komplikationen in Schwangerschaft, CTG-Deuten, Kommunikation mit Paaren.",
      "Im 3. Semester: Geburtsleitung, Wochenbett-Versorgung, Neugeborenen-Besonderheiten, Praktika in Kliniken.",
      "Im 4. Semester: Vertiefung Praktika, Bachelor-Thesis.",
      "Das Fach hat rund 6.457 Studierende, etwa 99 % Frauen und 3 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Arbeitsstunden. Im 1. Semester etwa 24 SWS; insgesamt 120 Punkte über 4 Jahre."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Es ist ein 100%-Frauenberuf praktisch.",
        "99 % Frauen; Männer werden selten, aber sind willkommen."
      ],
      [
        "Praktika sind vom 1. Semester an dabei.",
        "Schon im 1. Semester: Fachklinik, Gebärhaus-Besuch, Kommunikations-Training."
      ],
      [
        "Emotionale Belastung ist real.",
        "Geburtshilfe ist wunderbar, aber auch: Fehlgeburten, Komplikationen, Trauer. Selbstpflege ist nötig."
      ],
      [
        "Hebammen sind Spezialist für Normale.",
        "Komplikationen sind Ärzte; Hebammen für unkomplizierte Schwangerschaft und Geburt."
      ],
      [
        "Abbruch: 10–15 % im BA Hebammen (Schätzung).",
        "Manche mögen nicht mit Blut arbeiten, andere finden emotional anstrengend. Früher Abbruch allgemein: etwa 11,8 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Klinik-Hebamme: Geburt in Spital, Wochenbett-Station.",
      "Freiberufliche Hebamme: Hausgeburten, Nachsorge zu Hause.",
      "Hebamme mit Spezialisierung: Perinatalverluste, Trauma-Verarbeitung, etc.",
      "Universität: Forschung, Lehre, Verbesserung der Geburtshilfe.",
      "Stellen- und Gehaltszahlen nur für größere Gruppen; einzelne Fachzahlen liegen nicht vor."
    ],
    "zahlen": [
      [
        "6.457",
        "Studierende der Hebammenwissenschaft (Wintersemester 2025/26)"
      ],
      [
        "280",
        "Tage Schwangerschaftsdauer (Naegeles Regel)"
      ],
      [
        "99 %",
        "Frauenanteil"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung BA Hebammenkunde TU Dresden (2021); Geist et al., Hebammenkunde; WHO Leitlinien für sichere Geburt; Statistisches Bundesamt (Studierende)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "industriedesign",
  "name": "Industriedesign",
  "farbe": "#d81b60",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M3 8c0-2 1.5-3 3-3h2v2H6V5h8v2h-2V5h2c1.5 0 3 1 3 3v8c0 2-1.5 3-3 3H6c-1.5 0-3-1-3-3V8zM7 10h6v4H7v-4z\"/><circle cx=\"10\" cy=\"12\" r=\"1\"/>",
  "dozent": "Prof. Hesse-Jacobi",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Objekte entwerfen und ihre Haptik und Funktion gestalten.",
  "arbeitsweise": {
    "titel": "Wie Industriedesign arbeitet",
    "absaetze": [
      "Industriedesign ist Objekt-Design: Wie sieht eine Stuhllehne aus? Wie liegt ein Griff in der Hand? Wie transportiere ich ein Möbel? Das Fach verbindet Ergonomie (menschliche Maße), Material (Holz, Kunststoff, Metall) und Ästhetik. Im 1. Semester: Zeichnen, Material-Kunde, Ergonomie-Messungen, Entwurf von einfachen Objekten.",
      "Das Studium ist körperlich: Skizzieren viel, Modelle bauen, aber auch physische Tests (passt die Höhe? ist die Kraft nötig?)",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Menschliche Körpermaße und Ergonomie verstehen.",
      "Material-Eigenschaften kennen (Festigkeit, Gewicht, Kosten).",
      "Proportions-Regeln und Gestaltung anwenden.",
      "Komplexe Entwürfe mit technischen Zeichnungen (zäh).",
      "Prototyp bauen und evaluieren."
    ],
    "fussnote": "Quellen: Ergonomie-Handbücher; Design-Theorie; Material-Datenblätter. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Id1",
      "titel": "Ergonomie und Menschliche Maße",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Ergonomie-Standards (DIN, ISO); Daten konstruiert",
      "lernziel": "Sitzhöhe, Griffgröße und Reichweite dimensionieren.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Hand des Menschen",
          "absaetze": [
            "Eine Sitzhöhe von 38 bis 40 cm passt einem Kind, 42 bis 48 cm den meisten Erwachsenen; Barhocker liegen mit 65 bis 75 cm deutlich darüber. Ein Griff sollte 2–3 cm Durchmesser haben. Eine Türklinke sitzt 100–120 cm über dem Boden, damit Kinder und Erwachsene sie greifen können.",
            "Ergonomie ist nicht eine Größe für alle; es gibt Perzentil-Tabellen: 5. Perzentil (kleine Menschen), 50. Perzentil (Durchschnitt), 95. Perzentil (große Menschen). Ein Design für P5 bis P95 passt 90 % der Bevölkerung."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "5. Perzentil Frau: Sitzhöhe-Bedarf 38 cm (Oberschenkel 38 cm, Ferse 0). 95. Perzentil Mann: Sitzhöhe 48 cm. Ein Stuhl hat Sitzhöhe 42 cm. Passt er P5-Frauen und P95-Männer?",
          "hinweis": "P5 braucht 38, bekommt 42: OK (zu hoch, aber tragbar). P95 braucht 48, bekommt 42: Zu niedrig, Oberschenkel 48 − 42 = 6 cm zu hoch.",
          "felder": [
            {
              "label": "P5-Frau: Unterschied (cm)",
              "einheit": "cm",
              "loesung": 4,
              "tol": 0
            },
            {
              "label": "P95-Mann: Unterschied (cm, negativ=zu niedrig)",
              "einheit": "cm",
              "loesung": -6,
              "tol": 0
            }
          ],
          "erklaerung": "P5 kann mit 42 leben (+4 cm). P95 hat Problem (−6 cm = Oberschenkel kommen unter Schreibtisch). Design braucht Kompromiss oder Verstellbarkeit."
        },
        {
          "typ": "wahl",
          "frage": "Warum sind Perzentil-Tabellen besser als ‚Durchschnitt'?",
          "optionen": [
            {
              "t": "Weil sie zeigen, dass nicht alle gleich groß sind; nur P50 ist der Durchschnitt. P5 und P95 sind die Extreme, und zwischen ihnen ist Vielfalt.",
              "ok": true
            },
            {
              "t": "Weil Durchschnitt leichter zu rechnen ist.",
              "ok": false,
              "warum": "Nicht ganz: Design braucht Realität."
            },
            {
              "t": "Weil Menschen alle unterschiedlich sind.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil sie zeigen, dass nicht alle gleich groß sind; nur P50 ist der Durchschnitt."
            },
            {
              "t": "Weil Kleine und Große benachteiligt sind.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil sie zeigen, dass nicht alle gleich groß sind; nur P50 ist der Durchschnitt."
            }
          ],
          "erklaerung": "P5 bis P95 ist Design für 90 %, nicht für eins Idealtyp."
        }
      ]
    },
    {
      "id": "Id2",
      "titel": "Materialwahl und Festigkeit",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Material-Datenblättern; Rechnungen konstruiert",
      "lernziel": "Material nach Festigkeit, Gewicht und Kosten auswählen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Holz oder Kunststoff oder Metall?",
          "absaetze": [
            "Holz: Schöne Haptik, temperaturgerecht, aber Verformung nach Feuchte. Festigkeit 10–15 N/mm² Zug. Kunststoff (ABS, PP): Leicht, formbar, aber weniger steif. Metall (Stahl): Hart, schwer, teuer.",
            "Eine Rückenlehne braucht Steifheit (gegen Verformung). Stahl bringt das beste Verhältnis, aber Gewicht. Kunststoff ist leicht; aber schon kleine Lasten verformen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Rückenlehne 1 m hoch, 2 cm breit, belastet mit 100 kg Druck oben. Durchbiegung Kunststoff (Elastizitätsmodul E = 3000 N/mm²) vs. Stahl (E = 210.000 N/mm²). Faktor?",
          "hinweis": "Durchbiegung ∝ 1/E. Stahl biegt weniger: Kunststoff biegt (210.000 : 3.000) = 70-mal mehr.",
          "felder": [
            {
              "label": "Steifheits-Verhältnis Kunststoff:Stahl",
              "einheit": "mal",
              "loesung": 70,
              "tol": 1
            }
          ],
          "erklaerung": "Kunststoff (3.000 N/mm²) biegt bei gleicher Last 70-mal mehr als Stahl (210.000 N/mm²). Verstärkung nötig."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist Kunststoff trotzdem oft in Möbeln?",
          "optionen": [
            {
              "t": "Weil Kunststoff leicht (Transport billiger), einfach zu formen (Komplexe Formen möglich), günstiger in Massenproduktion und Recycling möglich ist.",
              "ok": true
            },
            {
              "t": "Weil Kunststoff besser aussieht.",
              "ok": false,
              "warum": "Das ist Meinung, nicht Grund."
            },
            {
              "t": "Weil Stahl nicht sein kann.",
              "ok": false,
              "warum": "Stahl wird auch verbaut, nur teurer."
            },
            {
              "t": "Weil es keine Verformung gibt.",
              "ok": false,
              "warum": "Das ist falsch; Kunststoff verformt mehr."
            }
          ],
          "erklaerung": "Kunststoff = Kompromiss: weniger Steifheit, dafür billiger, leichter, schneller hergestellt."
        }
      ]
    },
    {
      "id": "Id3",
      "titel": "Proportionen und Gestalt-Harmonie",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Proportions-Regeln (Goldener Schnitt, Module); Daten konstruiert",
      "lernziel": "Oberflächen und Volumen mit ästhetischen Regeln proportionieren.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Auge mag Harmonie",
          "absaetze": [
            "Der Goldene Schnitt (φ ≈ 1,618) ist über die Jahrtausende als ‚harmonisch' empfunden. Ein Rechteck 1 × 1,618 wirkt ausgewogener als 1 × 2. Modular-Proportionen (1 : 2, 2 : 3, 3 : 5) sind auch beruhigend.",
            "Bei Objekten: Verhältnis Höhe zu Breite, Dicke der Wand zu Öffnung, Radius zu Durchmesser – solche Regeln folgen oft diesen Verhältnissen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Türe: Breite 0,8 m, Höhe 2,0 m. Verhältnis H:B? Golden schnitt wäre 1,618. Wie oft ist das Verhältnis davon abweicht?",
          "hinweis": "H:B = 2,0 : 0,8 = 2,5. Goldener Schnitt 1,618. Differenz 2,5 : 1,618 ≈ 1,545 (zu breit).",
          "felder": [
            {
              "label": "Höhe:Breite-Verhältnis (dimensionslos)",
              "einheit": "Verhältnis",
              "loesung": 2.5,
              "tol": 0.1
            },
            {
              "label": "Abweichung vom GS (Faktor)",
              "einheit": "Mal",
              "loesung": 1.54,
              "tol": 0.01
            }
          ],
          "erklaerung": "2,0 : 0,8 = 2,5. Das ist nicht golden, aber Standard-Türmaße sind pragmatisch."
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne Objekt und typisches Verhältnis H:B oder L:B.",
          "paare": [
            {
              "links": "Stuhllehne (hoch, schmal)",
              "rechts": "ca. 1,2 bis 1,5"
            },
            {
              "links": "Sitzbrett (flach, breit)",
              "rechts": "ca. 0,3 bis 0,5"
            },
            {
              "links": "Seitenschrank (hoch, mittel)",
              "rechts": "ca. 1,8 bis 2,2"
            },
            {
              "links": "Nachttisch (mittel, klein)",
              "rechts": "ca. 1,0 bis 1,2"
            }
          ],
          "erklaerung": "Verschiedene Objekte haben bewährte Proportionen."
        }
      ]
    },
    {
      "id": "Id4",
      "titel": "Technische Zeichnung und Toleranzen",
      "dauer": "ca. 25 Min.",
      "quelle": "nach CAD/Zeichnungs-Standards (Station 4 anspruchsvoll).",
      "lernziel": "Entwurf technisch dokumentieren und Fertigungstoleranzen verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Zeichnung für die Fabrik",
          "absaetze": [
            "Eine Skizze ist für den Designer. Die technische Zeichnung (CAD-Plan) ist für die Fabrik: Maße, Toleranzen, Oberflächen-Rauhheit, Material. Toleranzen sind wichtig: Ein Loch sollte nicht ±0,1 mm variieren (zu teuer), sondern ±0,5 mm (machbar).",
            "ISO-Standards regeln: Wie zeichne ich Bohrungen? Wie gebe ich Nuten an? Welche Toleranz ist Standard?"
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was ist in der technischen Zeichnung zu genau oder zu ungenau?",
          "kategorien": [
            "Zu genau (zu teuer)",
            "OK (machbar, wirtschaftlich)"
          ],
          "items": [
            {
              "t": "Loch ±0,05 mm",
              "k": 0
            },
            {
              "t": "Loch ±0,5 mm",
              "k": 1
            },
            {
              "t": "Oberfläche rau Ra 1,6 µm (poliert)",
              "k": 0
            },
            {
              "t": "Oberfläche rau Ra 10 µm (normal)",
              "k": 1
            },
            {
              "t": "Radius 5,0000 mm",
              "k": 0
            },
            {
              "t": "Radius 5 mm",
              "k": 1
            }
          ],
          "hinweis": "Enge Toleranzen kosten. Standard-Toleranzen sind wirtschaftlich.",
          "erklaerung": "Frage: Was muss exakt, was kann rau sein?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Schraube Gewinde M6 (Durchmesser 6 mm). Toleranz ±0,3 mm Durchmesser je Schraube: Wie ist die Verteilung nach 1000 Schrauben (Normal-Verteilung, Mittelwert 6,0, Standardabweichung 0,15)?",
          "hinweis": "σ = 0,15 mm. ±0,3 mm = ±2σ. Bei Normalverteilung sind 95 % im Bereich ±2σ.",
          "felder": [
            {
              "label": "Standardabw. (mm)",
              "einheit": "mm",
              "loesung": 0.15,
              "tol": 0.01
            },
            {
              "label": "Prozent im Toleranz-Bereich (%)",
              "einheit": "%",
              "loesung": 95,
              "tol": 1
            }
          ],
          "erklaerung": "Wenn σ = 0,15 und Toleranz ±0,3 = ±2σ, passen 95 % (rund 950 von 1000) ins Fenster."
        }
      ]
    },
    {
      "id": "Id5",
      "titel": "Prototyp und Testbericht",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Design-Praxis; Fälle konstruiert",
      "lernziel": "Entwurf bauen, testen und bewerten.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Vom Plan zur Realität",
          "absaetze": [
            "Nach dem Entwurf kommt der Prototyp: Modell aus Pappe, 3D-Druck, oder Handwerk. Der Prototyp zeigt: Passt die Ergonomie? Fühlt sich das Material gut an? Sind die Oberflächen okay? Der Test ist qualitativ (Aussage) und quantitativ (Messung).",
            "Ein Testbericht dokumentiert: Was funktioniert? Was nicht? Was überrascht? Das leitet den nächsten Entwurf."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne Test-Frage und Test-Typ zu.",
          "paare": [
            {
              "links": "Passt der Griff in die Hand?",
              "rechts": "Ergonomie-Test mit Probanden"
            },
            {
              "links": "Hält die Verbindung bei Last 100 kg?",
              "rechts": "Festigkeits-Test, Messung"
            },
            {
              "links": "Wie sieht die Oberfläche nach 1000 Reibungen aus?",
              "rechts": "Dauerhaltbarkeits-Test"
            },
            {
              "links": "Ist das Design schön?",
              "rechts": "Subjektive Bewertung/Design-Review"
            }
          ],
          "erklaerung": "Verschiedene Tests für verschiedene Fragen."
        },
        {
          "typ": "rechnen",
          "frage": "Prototyp-Kosten: Material 500 €, Arbeitszeit 40 Stunden à 25 €/h = 1.000 €. Dazu CAD + Modell-Druck 300 €. Summe? Wenn Stückzahl 10.000, Kosten je Stück?",
          "hinweis": "500 + 1000 + 300 = 1800. Je 10.000 Stück: 1800 : 10000 = 0,18 €/Stück (nur Prototyp-Kosten).",
          "felder": [
            {
              "label": "Prototyp-Kosten total (€)",
              "einheit": "€",
              "loesung": 1800,
              "tol": 0
            },
            {
              "label": "Je Stück (10.000) (€/Stück)",
              "einheit": "€/Stück",
              "loesung": 0.18,
              "tol": 0.01
            }
          ],
          "erklaerung": "Prototyp 1.800 €. Auf 10.000 Stück umgerechnet: 0,18 € je Stück (aber Fabrik-Kosten kommen dazu)."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Id6",
      "titel": "Nachhaltige Materialien und Recycling-Design (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Universität, Bachelor Industriedesign (2025). Das Programm verbindet Entwurf, Ergonomie und Verfahren; Studienbeginn im Wintersemester.",
    "punkte": [
      "Im 1. Semester stehen: Einführung Design (5 LP), Zeichnen und Präsentation (5 LP), Material und Verfahren (5 LP), Ergonomie-Basics (4 LP). Summe: 19 LP.",
      "Workshops mit echten Materialien und Werkstatt-Arbeit sind zentral.",
      "Im 2.–6. Semester: Komplexe Objekt-Entwürfe, CAD/3D-Druck, Fabrikationsverfahren, User-Testing. Regelstudienzeit: 6 Semester.",
      "Praktika in Design-Büros oder Industriebetrieben sind üblich.",
      "Das Fach hat rund 4.425 Studierende, etwa 53 % Frauen und 17 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. 19 LP im 1. Semester = 570 Stunden; bei 26 Semesterwochen etwa 22 Stunden pro Woche."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Schönes Design ist nicht ausreichend.",
        "Funktionalität, Fertigbarkeit und Kosten sind oft wichtiger als Ästhetik."
      ],
      [
        "Material-Grenzen sind Gestalt-Regeln.",
        "Ein Metall-Objekt sieht anders aus als Kunststoff; das Material sagt mit."
      ],
      [
        "Toleranzen verstehen ist Handwerk.",
        "Zu eng kosten, zu locker funktioniert nicht. Die Mitte ist schwer."
      ],
      [
        "Ergonomie widerspricht Design oft.",
        "Ein ergonomisches Loch ist hässlich; das zu verstecken ist Craft."
      ],
      [
        "Abbruch: Schätzung Technik 15–20 %.",
        "DZHW schätzt für Ingenieur-Bachelor 15–20 % ohne Abschluss (Absolventenjahrgang 2020)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Design-Büros (Möbel, Elektronik, Haushalt), Industriebetriebe (Produktentwicklung), Startups, Beratung, Forschung (Human Factors, Materials).",
      "Designer im Büro, Produktentwickler im Unternehmen, UX/UI-Designer digital.",
      "Stellen- und Gehaltszahlen nur für breite Ingenieur-Gruppen."
    ],
    "zahlen": [
      [
        "4.425",
        "Studierende des Industriedesigns (Wintersemester 2025/26)"
      ],
      [
        "19",
        "Leistungspunkte im 1. Semester"
      ],
      [
        "6",
        "Semester Regelstudienzeit"
      ]
    ],
    "zahlenQuelle": "Quellen: Ergonomie-Standards (DIN, ISO); Material-Handbücher; Design-Theorie; Statistisches Bundesamt (Studierende); DZHW Brief 05/2022 (Abbruch)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "innenarchitektur",
  "name": "Innenarchitektur",
  "farbe": "#c2185b",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M2 2h20v20H2V2zM5 5v14h4V8h2v11h2V6h2v13h4V5H5zM6 10h2v3H6v-3zM12 10h2v5h-2v-5z\"/><path d=\"M4 4h16M4 20h16\"/>",
  "dozent": "Prof. Dr. Fabré",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Innenräume funktional und ästhetisch gestalten.",
  "arbeitsweise": {
    "titel": "Wie Innenarchitektur arbeitet",
    "absaetze": [
      "Innenarchitektur gestaltet den Raum, in dem Menschen leben und arbeiten. Sie verbindet Raumgefühl (Proportionen, Licht, Farbe), Funktionalität (Möbel-Platzierung, Zirkulation, Lagerung) und Materialien (Bodenbelag, Wand, Textilien). Im 1. Semester: Raumzeichnung, Farbenlehre, Raumarten (Wohnung, Büro, Laden), erste Möbel-Planung.",
      "Das Studium ist handwerklich und kognitiv: Skizzieren, Modelle bauen, aber auch Raumakustik, Beleuchtung und Statik verstehen.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Raumproportionen und Perspektive verstehen.",
      "Farbe und Licht gestalterisch nutzen.",
      "Möbel und Ausstattung arrangieren.",
      "Raum-Nutzung und Zirkulation planen (zäh).",
      "Entwurfs-Pläne und Renderings erstellen."
    ],
    "fussnote": "Quellen: Innenarchitektur-Lehrwerke; Farb- und Licht-Theorie. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "In1",
      "titel": "Raumproportionen und Raum-Eindruck",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Raum-Proportions-Regeln; Daten konstruiert",
      "lernziel": "Höhe, Breite, Länge eines Raums gestalterisch bewerten.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Der Raum spricht",
          "absaetze": [
            "Ein Raum 3 m × 3 m × 2,5 m hoch wirkt gemütlich-quadratisch. Ein Raum 10 m × 5 m × 2,8 m wirkt gestreckt. Ein Raum 4 m × 4 m × 4 m (würfelig) wirkt neutral. Ein Raum, der höher als breit ist, wirkt erhaben (Kirchen, Hallen). Ein niedriger Raum wirkt knapp.",
            "Proportions-Regeln (z. B. goldener Schnitt, Modulo) helfen, aber vor allem zählt der Eindruck. Ein Raum, der zu groß für seine Funktion ist, wirkt kalt; einer, der zu klein, wirkt bedrängend."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Raum A: 6 m × 4 m × 2,8 m hoch. Raum B: 6 m × 6 m × 2,8 m hoch. Welcher ist quadratischer (L:B näher zu 1)?",
          "hinweis": "A: L:B = 6:4 = 1,5. B: L:B = 6:6 = 1,0. B ist quadratischer.",
          "felder": [
            {
              "label": "Raum A: Länge:Breite-Verhältnis",
              "einheit": "Verhältnis",
              "loesung": 1.5,
              "tol": 0.1
            },
            {
              "label": "Raum B: Länge:Breite-Verhältnis",
              "einheit": "Verhältnis",
              "loesung": 1.0,
              "tol": 0.1
            }
          ],
          "erklaerung": "A ist gestreckt (1,5 : 1), B quadratisch (1 : 1). A wirkt offener, B sammelt die Aufmerksamkeit."
        },
        {
          "typ": "wahl",
          "frage": "Warum wirkt ein Raum mit sehr hohen Decken (z. B. 5 m) erhabener als 2,5 m?",
          "optionen": [
            {
              "t": "Weil die Höhe Raum über dem Kopf schafft, das Auge nach oben führt und Ausdehnung signalisiert – psychologisch eine Erweiterung, die beeindruckt.",
              "ok": true
            },
            {
              "t": "Weil mehr Luft kühler ist.",
              "ok": false,
              "warum": "Temperatur spielt eine Rolle, aber nicht die ästhetische."
            },
            {
              "t": "Weil Höhe mehr Fläche heißt.",
              "ok": false,
              "warum": "Fläche selbst, nein; der Raumeindruck."
            },
            {
              "t": "Weil der Blick weitere Wege gehen kann.",
              "ok": false,
              "warum": "Nicht ganz: Der Eindruck entsteht durch die Höhe über dem Kopf, nicht durch weite Wege."
            }
          ],
          "erklaerung": "Höhe = Perspektive-Raum. Das Auge sieht weiter, es wirkt expansiv."
        }
      ]
    },
    {
      "id": "In2",
      "titel": "Farbe und Licht",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Farbenlehre und Licht-Wahrnehmung; Beispiele konstruiert",
      "lernziel": "Farbe und Licht nutzen, um Raum zu transformieren.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Macht der Farbe",
          "absaetze": [
            "Warme Farben (Rot, Orange, Gelb) machen einen Raum gemütlich, aber visuell kleiner. Kalte Farben (Blau, Grün) wirken weiter, aber auch kälter emotional. Helle Räume wirken offener, dunkle intimer.",
            "Licht (natürlich, warm-weiß, kalt-weiß) ändert, wie Farben aussehen. Die gleiche Wandfarbe unter Neon-Licht sieht anders aus als unter Glühbirne."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Farb-Psychologie passt zu welchem Raum?",
          "kategorien": [
            "Warm/Rot-Orange/Gemütlich",
            "Kühl/Blau-Grün/Offen",
            "Neutral/Grau-Beige"
          ],
          "items": [
            {
              "t": "Schlafzimmer, entspannend",
              "k": 0
            },
            {
              "t": "Büro, konzentrierend",
              "k": 1
            },
            {
              "t": "Flur, neutral durchgehend",
              "k": 2
            },
            {
              "t": "Küche, appetitanregend (Rot/Orange)",
              "k": 0
            },
            {
              "t": "Badezimmer, kühl-frisch (Blau)",
              "k": 1
            }
          ],
          "hinweis": "Warm zu Ruhe/Gemütlichkeit, Kühl zu Klarheit/Offenheit, Neutral zu Durchgang.",
          "erklaerung": "Frage: Welche Stimmung brauchst du?"
        },
        {
          "typ": "rechnen",
          "frage": "Ein Raum 4 m × 4 m × 2,5 m hoch. Wände grau (Reflexion 50 %), Decke weiß (90 %), Boden grün (30 %). Eine Lampe 500 Lux. Wie viel Licht wird von Wänden zurück geworfen (einfache Schätzung)?",
          "hinweis": "Vier Wände, je 4 m × 2,5 m = 10 m²: zusammen 40 m². Mittel Reflexion etwa 50 %. Zurück geworfen: gering ohne komplexe Raytracing-Rechnung, aber Wände mit 50 % helfen.",
          "felder": [
            {
              "label": "Wandfläche (m²)",
              "einheit": "m²",
              "loesung": 40,
              "tol": 0
            },
            {
              "label": "Avg. Reflexion (%)",
              "einheit": "%",
              "loesung": 50,
              "tol": 0
            }
          ],
          "erklaerung": "Wandfläche: 4 Wände × (4 × 2,5) = 40 m². Decke und Boden kommen mit je 16 m² noch dazu. Helle Wände verteilen Licht, dunkle schlucken es."
        }
      ]
    },
    {
      "id": "In3",
      "titel": "Möbel-Platzierung und Zirkulation",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Möbel-Planungs-Regeln; Daten konstruiert",
      "lernziel": "Möbel so anordnen, dass Raum nutzbar und schön ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wohnzimmer-Puzzle",
          "absaetze": [
            "Ein Sofa sollte 2–3 m Abstand zu anderem Sitzmöbel haben (Sichtline, nicht beklemmend). Ein Gehweg braucht mindestens 0,8 m Breite (normal 1,2 m). Ein Tisch sollte nicht direkt beim Eingang sein (versperrt den Blick). Das Sofa sieht meist zur Tür oder zur besten Aussicht.",
            "Zirkulation ist wichtig: Der Raum sollte sich durchqueren lassen ohne Hindernisse."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Wohnzimmer 5 m × 4 m. Sofa 2 m lang, Tisch 1,2 m × 0,8 m, Schrank 1,5 m breit. Gehweg brauchbar 1 m Breite. Ist ein Layout möglich ohne Gehweg zu versperren?",
          "hinweis": "5 m × 4 m = 20 m² Fläche. Möbel belegen: Sofa ~2 m², Tisch ~1 m², Schrank ~1,5 m². Summe ca. 4,5 m². Platz für Zirkulation: 20 − 4,5 ≈ 15,5 m² frei. Ja, möglich.",
          "felder": [
            {
              "label": "Raum-Fläche (m²)",
              "einheit": "m²",
              "loesung": 20,
              "tol": 0
            },
            {
              "label": "Möbel-Fläche ca. (m²)",
              "einheit": "m²",
              "loesung": 4.5,
              "tol": 0.5
            },
            {
              "label": "Zirkulations-Fläche frei (m²)",
              "einheit": "m²",
              "loesung": 15.5,
              "tol": 1.0
            }
          ],
          "erklaerung": "20 m² − 4,5 m² Möbel = 15,5 m² für Wege und Luft. Das ist großzügig."
        }
      ]
    },
    {
      "id": "In4",
      "titel": "Raum-Nutzung und Funktionale Zonen",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Raum-Programm-Prinzipien (Station 4 anspruchsvoll).",
      "lernziel": "Ein Raum in Zonen für verschiedene Funktionen einteilen und optimieren.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Zonen ohne Mauern",
          "absaetze": [
            "Ein offenes Loft muss verschiedene Funktionen haben (Schlafen, Arbeiten, Kochen, Entspannung), ohne Türen zu haben. Raumtrenner (Regal, Farbe, Bodenerhöhung, Vorhang) helfen, ohne Fläche zu versperren.",
            "Eine Zone sollte mindestens 10–15 m² für Schlaf oder Arbeiten sein, 5–10 m² für Kochen. Die Zonen-Größe folgt nicht nur Funktion, sondern auch psychologisches Wohlbefinden."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was braucht eine Zone zum funktionieren?",
          "kategorien": [
            "Essentiell",
            "Hilfreich, aber nicht nötig"
          ],
          "items": [
            {
              "t": "Ausreichende Fläche für die Funktion",
              "k": 0
            },
            {
              "t": "Licht (natürlich oder künstlich)",
              "k": 0
            },
            {
              "t": "Raumtrenner vom Rest",
              "k": 0
            },
            {
              "t": "Ruhige Lage weg von Lärm",
              "k": 1
            },
            {
              "t": "Zugang zu Versorgung (Strom, Wasser)",
              "k": 0
            },
            {
              "t": "Deko und farbliche Differenzierung",
              "k": 1
            }
          ],
          "hinweis": "Funktional braucht es Fläche, Licht, Zugang, Ruhe. Raumtrenner und Deko helfen der Psyche.",
          "erklaerung": "Frage: Was muss ein Raum können, was ist Zusatz?"
        },
        {
          "typ": "rechnen",
          "frage": "Studio 40 m²: Schlaf-Zone 12 m² (isolierbar), Arbeits-Zone 10 m², Koch-Essbereich 8 m², Wohnbereich 10 m². Summe über 40? Nein, 40 − (12+10+8+10) = 0. Verkehr/Ausstattung?",
          "hinweis": "12 + 10 + 8 + 10 = 40. Das ist eng; 20 % der Fläche für Zirkulation wären besser = 48 m² nötig.",
          "felder": [
            {
              "label": "Zone-Summe (m²)",
              "einheit": "m²",
              "loesung": 40,
              "tol": 0
            },
            {
              "label": "Zirkulations-Puffer fehlt (m²)",
              "einheit": "m²",
              "loesung": 8,
              "tol": 0
            }
          ],
          "erklaerung": "Zonen-Summen bis 40 sind eng. 48 m² (40 + 8 Puffer) wären komfortabler."
        }
      ]
    },
    {
      "id": "In5",
      "titel": "Licht und Beleuchtungs-Planung",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Licht-Entwurf-Grundlagen; Daten konstruiert",
      "lernziel": "Natürliches und künstliches Licht gestalterisch nutzen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Licht-Drehbuch",
          "absaetze": [
            "Natürliches Licht (von Fenstern) ist kostenlos und macht den Raum lebendig (Farben ändern je Tag/Jahreszeit). Aber: im Winter schwach, ungleichmäßig. Künstliches Licht (LED, Halogen) ist kontrollierbar, gibt es überall.",
            "Ein Raum braucht: Allgemein-Beleuchtung (z. B. Deckenleuchte, 300 Lux für Flur), Arbeits-Beleuchtung (Schreibtisch, 500 Lux), Akzent-Beleuchtung (Bild, Regal, gemütlich). Farb-Temperatur: Warm-weiß (3000K, gemütlich), Natur-weiß (4000K, neutral), Kaltweiß (6000K, konzentrierend)."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne Raum und Licht-Strategie.",
          "paare": [
            {
              "links": "Schlafzimmer",
              "rechts": "Warm-weiß, dimmbar, indirekt"
            },
            {
              "links": "Büro/Arbeitsplatz",
              "rechts": "Natur- bis Kaltweiß, 500 Lux, gezielt"
            },
            {
              "links": "Flur",
              "rechts": "Neutral, 200–300 Lux, Allgemein"
            },
            {
              "links": "Wohnzimmer",
              "rechts": "Misch (Allgemein + Akzent), dimmbar, Farb-Temp variabel"
            }
          ],
          "erklaerung": "Raum-Funktion bestimmt Licht-Farbe und -Menge."
        },
        {
          "typ": "rechnen",
          "frage": "Büro-Raum 4 m × 3 m × 2,8 m hoch. Anforderung 500 Lux Arbeits-Beleuchtung. Eine LED-Leuchte 1000 lm. Wie viele Leuchten für gute Ausleuchtung?",
          "hinweis": "Lumen = Lux × Fläche: 500 lx × 12 m² = 6000 lm. Eine Leuchte liefert 1000 lm (vereinfacht ohne Verluste).",
          "felder": [
            {
              "label": "Raum-Fläche (m²)",
              "einheit": "m²",
              "loesung": 12,
              "tol": 0
            },
            {
              "label": "Leuchten (Anzahl) mindestens",
              "einheit": "Stück",
              "loesung": 6,
              "tol": 0
            }
          ],
          "erklaerung": "500 lx × 12 m² = 6000 lm, also 6 Leuchten mit je 1000 lm. In der Praxis braucht man wegen Verlusten (Wände, Leuchtenwirkungsgrad) eher mehr."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "In6",
      "titel": "Nachhaltige Materialien und Zertifikation (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Universität, Bachelor Innenarchitektur (2025). Das Programm verbindet Entwurf, Raum-Gestaltung und Handwerk; Studienbeginn im Wintersemester.",
    "punkte": [
      "Im 1. Semester stehen: Einführung Innenarchitektur (5 LP), Raumzeichnung und CAD (5 LP), Farbe und Material (5 LP), Raumgestaltungs-Basics (4 LP). Summe: 19 LP.",
      "Workshops mit echten Materialmustern und Licht-Demonstrationen sind zentral.",
      "Im 2.–6. Semester: Komplexe Raum-Entwürfe (Wohnung, Büro, Laden), Licht-Planung, Möbel-Design, Baurecht. Regelstudienzeit: 6 Semester.",
      "Praktika bei Architektur-Büros oder Design-Firmen sind üblich.",
      "Das Fach hat rund 4.574 Studierende, etwa 88 % Frauen und 13 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. 19 LP im 1. Semester = 570 Stunden, je Woche etwa 14 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Schöne Räume funktionieren nicht automatisch.",
        "Ein Instagram-Raum kann unbequem sein; Funktion und Schönheit müssen zusammen kommen."
      ],
      [
        "Maße und Handwerk sind wichtig.",
        "Eine schöne Idee scheitert, wenn die Verbindung zur Wand nicht exakt ist oder Farb-Material falsch kombiniert."
      ],
      [
        "Budget begrenzt Ideen.",
        "Der schönste Entwurf muss gebaut werden können. Oft ist Billig = Kompromiss."
      ],
      [
        "Psychologie ist unterschätzt.",
        "Farbe, Licht, Raum-Größe beeinflussen Stimmung stärker als Dekoration."
      ],
      [
        "Abbruch: Schätzung Technik/Design 15–25 %.",
        "DZHW schätzt für Ingenieur-Bachelor 15–20 % und Design-Studiengänge 20–25 % ohne Abschluss."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Innenarchitektur-Büros (Privatkunden und Projekte), Bauunternehmen mit Design-Team, Möbel- und Ausstattungs-Firmen, Ladenbau, Warenhäuser (Design-Abteilung), Forschung (Raum-Wahrnehmung, Nachhaltigkeits-Zertifikation).",
      "Innenarchitekt/in im Büro, Projekt-Manager in Umbau-Firmen, Designer in Möbel-Unternehmen.",
      "Stellen- und Gehaltszahlen nur für breite Ingenieur-/Design-Gruppen."
    ],
    "zahlen": [
      [
        "4.574",
        "Studierende der Innenarchitektur (Wintersemester 2025/26)"
      ],
      [
        "19",
        "Leistungspunkte im 1. Semester"
      ],
      [
        "6",
        "Semester Regelstudienzeit"
      ]
    ],
    "zahlenQuelle": "Quellen: Innenarchitektur-Lehrwerke; Farb- und Licht-Theorie; Raum-Gestaltungs-Grundlagen; Statistisches Bundesamt (Studierende); DZHW Brief 05/2022 (Abbruch)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "kindheitspaedagogik",
  "name": "Kindheitspädagogik",
  "farbe": "#f39c12",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<circle cx=\"8\" cy=\"8\" r=\"3\"/><path d=\"M8 11v3\"/><path d=\"M5 13h6\"/><path d=\"M6 16v2M10 16v2\"/><path d=\"M4 6h8v2H4z\"/><circle cx=\"12\" cy=\"6\" r=\"2.5\"/><circle cx=\"16\" cy=\"8\" r=\"2.5\"/><path d=\"M13 9v3M17 10v3\"/><path d=\"M14 12h3M16 15v1\"/>",
  "dozent": "Dr. Meier",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Fälle und Zahlen sind konstruiert.",
  "kurz": "Frühe Entwicklung verstehen, Räume zum Spielen schaffen.",
  "arbeitsweise": {
    "titel": "Wie Kindheitspädagogik arbeitet",
    "absaetze": [
      "Kindheitspädagogik ist das Studium der Erziehung und Bildung in den ersten Lebensjahren (0–6 oder 0–8). Das Fach verbindet Entwicklungspsychologie, Spieltheorie, Didaktik und spezialisierte Pädagogiken (Waldorf, Montessori, Reggio Emilia).",
      "Das Studium umfasst: Wie kommunizieren Babys? Was ist der Unterschied zwischen Erziehung und Bildung? Wie schafft man Räume, in denen Kinder selbstständig wachsen?",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Entwicklung in den ersten 1000 Tagen: Was passiert?",
      "Bindung und Sicherheit als Fundament.",
      "Spiel ist der Motor: Warum forscht das Kind?",
      "Räume gestalten für Entdeckung.",
      "Vielfalt und Übergänge: Wie kommen Kinder in die Schule?"
    ],
    "fussnote": "Quellen: Modulhandbuch BA Kindheitspädagogik, HSZG (2019); Volkert, Kindertagesstätte als Bildungseinrichtung (2010), VS Verlag. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Ki1",
      "titel": "Die ersten 1000 Tage sind Fundament",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Heckman, The Economics of Human Capability Formation; Papousek u. a., Frühe Kindheit (Gehirnentwicklung, Synaptogenese); Daten konstruiert",
      "lernziel": "Verstehen, warum die ersten drei Jahre entscheidend sind.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum nicht später kompensierbar",
          "absaetze": [
            "Ein Neugeborenes hat etwa 100 Milliarden Nervenzellen – so viele wie im Erwachsenengehirn. Aber nur etwa 25 % sind verbunden. Die Verbindungen entstehen durch Erfahrung: Jedes Mal, wenn die Mutter antwortet, wenn das Kind erforscht, wird eine Synapse gefestigt.",
            "Nach etwa 1000 Tagen (3 Jahren) ist das Grundmuster gelegt. Spätere Erfahrungen können vieles ändern, aber nicht alles. Frühe Nichtbeachtung oder Trauma hinterlassen Spuren."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Kita hat 60 Kinder: 15 Babys (0–1 Jahr), 25 Kleinkinder (1–3 Jahre), 20 Vorschulkinder (3–6 Jahre). Welcher Anteil ist in den ersten 1000 Tagen (0–3 Jahre)?",
          "hinweis": "0–3 Jahre: 15 + 25 = 40. Anteil: 40 : 60.",
          "felder": [
            {
              "label": "Babys und Kleinkinder",
              "einheit": "Kinder",
              "loesung": 40,
              "tol": 0
            },
            {
              "label": "Anteil in ersten 1000 Tagen",
              "einheit": "%",
              "loesung": 66.7,
              "tol": 0.1
            }
          ],
          "erklaerung": "15 + 25 = 40 Kinder, 40 : 60 ≈ 66,7 %. In dieser Kita sind zwei Drittel in der ‚kritischen Phase'."
        }
      ]
    },
    {
      "id": "Ki2",
      "titel": "Sichere Bindung als Basis",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Bowlby/Ainsworth, Attachment-Theorie (sichere, unsichere Bindung, Strange-Situation-Test); Fallbeispiele konstruiert",
      "lernziel": "Warum Vertrautheit mit der Bezugsperson der Motor der Entwicklung ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Lager-Experiment und die Folgen",
          "absaetze": [
            "Nachkrieg-Forschung zeigte: Babys in Heimen mit wenig Kontakt entwickelten weniger als solche mit einer Bezugsperson, selbst wenn alle physischen Grundbedarf erfüllt wurden. Bowlby schlussfolgerte: Bindung ist nicht Luxus, sie ist die Basis.",
            "Eine sichere Bindung heißt: Das Kind kann sich auf die Bezugsperson verlassen. Es geht fort zu erkunden und kehrt immer wieder zu ihr zurück. Eine unsichere Bindung heißt: Das Kind weiß nicht, ob die Person verfügbar ist, und ist vorsichtiger – oder klammert."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Bindungsart?",
          "kategorien": [
            "Sicher",
            "Unsicher-ambivalent",
            "Unsicher-vermeidend"
          ],
          "items": [
            {
              "t": "Kind erforscht den Raum, schaut Mutter an, kehrt zurück, wenn Angst kommt.",
              "k": 0
            },
            {
              "t": "Kind weint beim Abschied, lässt sich schwer trösten, auch wenn Mutter zurückkommt.",
              "k": 1
            },
            {
              "t": "Kind kümmert sich wenig um die Mutter, erkundet aber auch nicht selbstständig.",
              "k": 2
            },
            {
              "t": "Kind spielt sicher, kann alleine Zeit im Raum verbringen, sucht Blickkontakt.",
              "k": 0
            },
            {
              "t": "Kind sitzt auf dem Schoß und weigert sich, herunterzusteigen oder zu spielen.",
              "k": 1
            }
          ],
          "hinweis": "Sichere Bindung: Vertrauen und Erkundung in Balance. Unsicher: Entweder Angst oder Unbeteiligung.",
          "erklaerung": "Achte auf: Kann das Kind sich trauen, die Bezugsperson zu verlassen?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Kita-Gruppe hat 12 Kindern. 8 zeigen Zeichen sicherer Bindung. 3 zeigen unsicher-ambivalente, 1 zeigt unsicher-vermeidende Zeichen. Wie viel Prozent in jeder Kategorie?",
          "hinweis": "Sicher: 8:12. Unsicher-ambivalent: 3:12. Unsicher-vermeidend: 1:12.",
          "felder": [
            {
              "label": "Sichere Bindung",
              "einheit": "%",
              "loesung": 66.7,
              "tol": 0.1
            },
            {
              "label": "Unsicher-ambivalent",
              "einheit": "%",
              "loesung": 25,
              "tol": 0
            },
            {
              "label": "Unsicher-vermeidend",
              "einheit": "%",
              "loesung": 8.3,
              "tol": 0.1
            }
          ],
          "erklaerung": "8:12 ≈ 66,7 %; 3:12 = 25 %; 1:12 ≈ 8,3 %. Das Verhältnis 60–70 % sicher ist typisch."
        }
      ]
    },
    {
      "id": "Ki3",
      "titel": "Spiel ist Forschung, nicht Zeitverschwendung",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Piaget, The Language and Thought of the Child (sensorisch-motorische Phase, exploratories Spiel); Entwicklungspsychologie; Beispiele konstruiert",
      "lernziel": "Unterschied zwischen Spiel und Lernen, und warum Spiel Lernen ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum ein Baby mit Schnee spielt",
          "absaetze": [
            "Ein Zweijähriger wirft Schnee, tastet ihn, lässt ihn schmelzen. Das ist nicht Spielerei, das ist intensive Forschung: Wie verhält sich dieser Stoff? Wie kalt ist er? Was passiert, wenn ich es drücke?",
            "Piaget nannte das ‚Sensorisch-motorisches Spiel'. Das Kind entwickelt Verständnis durch Erfahrung. Wenn die Pädagogin sagt ‚Schnee ist kalt, schau nicht hin!', beendet sie die Forschung."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Ein Kind sitzt 15 Minuten und sortiert Steine nach Größe, Farbe, Gewicht. Ist das Spiel oder Lernen?",
          "optionen": [
            {
              "t": "Beides. Es ist freies Spiel mit innerer Struktur – das Kind erfindet die Regeln. Und es lernt Klassifizieren.",
              "ok": true
            },
            {
              "t": "Nur Spiel, kein echtes Lernen.",
              "ok": false,
              "warum": "Es lernt dabei: Kategorien, Vergleich, Ausdauer."
            },
            {
              "t": "Nur Lernen, wenn die Pädagogin fragt.",
              "ok": false,
              "warum": "Das Kind forscht selbstständig, das ist tiefere Lernform."
            },
            {
              "t": "Eine Verschwendung von Zeit.",
              "ok": false,
              "warum": "Zeit zu eigenem Tempo ist wertvoll."
            }
          ],
          "erklaerung": "Freies Spiel ist innere Motivation und echtes Lernen zugleich."
        }
      ]
    },
    {
      "id": "Ki4",
      "titel": "Räume für Entwicklung gestalten",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Montessori, Child is the Teacher (vorbereitete Umgebung); Reggio Emilia (Raum als dritter Pädagoge); Raumkonzepte konstruiert",
      "lernziel": "Warum der Raum selbst Pädagoge ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die vorbereitete Umgebung",
          "absaetze": [
            "Montessori begriff: Ein Raum, in dem alles oben ist, zwingt das Kind zu fragen. Ein Raum, in dem die Dinge auf Augenhöhe sind, lädt zum Zugreifen ein. Reggio-Pädagogen sagen: Der Raum ist der dritte Pädagoge (neben Fachkraft und Peer).",
            "Ein guter Kita-Raum: Ecken für unterschiedliche Aktivitäten, Materialien erreichbar für Kinder, Ruheecken, Spielzonen, offene Flächen zum Laufen."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Raum-Merkmale unterstützen Entwicklung?",
          "kategorien": [
            "Gut",
            "Kontraproduktiv"
          ],
          "items": [
            {
              "t": "Alle Spielmaterialien sind in Schachteln auf dem Regal auf Kinderhöhe sichtbar.",
              "k": 0
            },
            {
              "t": "Ein Kuschel-Ruheecke mit Polstern und schwachem Licht.",
              "k": 0
            },
            {
              "t": "Alles ist grau und neutral, um Overstimulation zu vermeiden.",
              "k": 1
            },
            {
              "t": "Ein Bereich für Wasser-, Sand-, Schmutz-Spiel mit leicht zu reinigenden Materialien.",
              "k": 0
            },
            {
              "t": "Regeln an der Wand: Nicht laufen, nicht schreien, Spielzeug aufräumen.",
              "k": 1
            },
            {
              "t": "Fenster mit Blick nach außen, Pflanzen, natürliches Licht.",
              "k": 0
            }
          ],
          "hinweis": "Gut: Raumordnung unterstützt Erkundung. Schlecht: Raum kontrolliert oder langweilt Kinder.",
          "erklaerung": "Frage dich: Kann das Kind selbstständig ‚Ja' sagen zu Aktivitäten?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Kita plant einen neuen Raum für 20 Kinder (3–6 Jahre). Fachstab empfehlt: 1 Quadratmeter Innenfläche pro Kind PLUS 1 Quadratmeter für Möbel/Ecken. Wie viel Fläche wird gebraucht?",
          "hinweis": "Innenfläche: 20 m². Möbel-Zusatz: 20 m². Total.",
          "felder": [
            {
              "label": "Innenfläche für Kinder",
              "einheit": "m²",
              "loesung": 20,
              "tol": 0
            },
            {
              "label": "Möbel/Ecken-Zusatz",
              "einheit": "m²",
              "loesung": 20,
              "tol": 0
            },
            {
              "label": "Gesamtfläche",
              "einheit": "m²",
              "loesung": 40,
              "tol": 0
            }
          ],
          "erklaerung": "20 + 20 = 40 m². Das sind etwa 20 × 2 Meter. Ein großer Raum oder zwei mittelgroße."
        }
      ]
    },
    {
      "id": "Ki5",
      "titel": "Der Übergang in die Schule: ein großer Schritt",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Fthenakis, Übergänge (Transition, Kontinuität, Diskontinuität); Daten konstruiert",
      "lernziel": "Warum Vorbereitung auf die Schule mehr ist als Buchstaben üben.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Übergänge sind Entwicklungskrisen",
          "absaetze": [
            "Ein Kind verlässt die Kita und kommt in eine Schule: Neuer Raum, neue Regeln, neue Lehrkraft. Das ist nicht einfach ein Wechsel, es ist eine Transition. Das Kind muss neue Rollen verhandeln: Ich bin nicht mehr das größte Kind, ich bin jetzt klein. Ich spiele nicht mehr, ich sitze still.",
            "Gute Übergänge: Kita und Schule schaffen Kontinuität. Das Kind kennt die Schule, die Lehrerin hat das Kind schon in der Kita besucht. So ist der Sprung nicht ins Leere."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Eine Schule sagt: \"Vorlesen, schreiben, Mathematik bis 100 – das müssen die Erstklässler können.\" Eine andere sagt: \"Neugierde, Ausdauer, Freundschaften – das ist wichtig.\" Welche Vorbereitung ist richtig?",
          "optionen": [
            {
              "t": "Die zweite. Schulreife ist nicht Wissen, sondern Fähigkeit (Ausdauer, Regeleinhaltung, Sozialverhalten).",
              "ok": true
            },
            {
              "t": "Die erste, klare Anforderungen sind wichtig.",
              "ok": false,
              "warum": "Vorbereitung auf Tests schadet; Motivation leidet."
            },
            {
              "t": "Beide gleich.",
              "ok": false,
              "warum": "Nein, erst werden Fundamente gelegt."
            },
            {
              "t": "Es kommt auf das Kind an.",
              "ok": false,
              "warum": "Manche brauchen mehr Zeit, aber allen hilft emotionale Vorbereitung."
            }
          ],
          "erklaerung": "Schulreife ist nicht Wissen-Reife, sondern Entwicklungs-Reife (Konzentration, Frustrationstoleranz, Rücksicht)."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Ki6",
      "titel": "Ein Portfolio führen: Entwicklung dokumentieren (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: HSZG Zittau/Görlitz, BA Kindheitspädagogik (Modulhandbuch 2019). Das Fach umfasst Spezialisierungen in Frühen Kindheit (0–3 Jahre) und Vorschule (3–6 Jahre).",
    "punkte": [
      "Im 1. Semester stehen Einführung in Kindheitspädagogik (5 LP, Seminar 2 Wochenstunden) und Entwicklungspsychologie (5 LP).",
      "Im 2. Semester folgen Didaktik und spezialisierte Module (Spiel, Sprache, Naturwissenschaften).",
      "Praktika beginnen ab Semester 3 und sind eng an Kitas gebunden, insgesamt 450 bis 600 Stunden.",
      "Die Regelstudienzeit beträgt sechs Semester für den BA.",
      "Das Fach hat rund 6.390 Studierende, etwa 87 % Frauen und 8 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. Im 1. Semester sind Einführung und Entwicklung zusammen 10 LP = 300 Stunden, ein Drittel des Semesters (900 Stunden)."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Die ersten 1000 Tage sind kritisch – später nicht kompensierbar.",
        "Das ist eine vereinfachte Aussage. Frühe Erfahrung ist wichtig, aber Neuroplastizität ermöglicht später auch Veränderungen. Wichtig: Früh ist billiger und leichter als später."
      ],
      [
        "Bindung ist alles.",
        "Bindung ist fundamental, aber auch: Freunde, Räume, Aktivitäten, Sprache. Es ist kein Einzel-Faktor."
      ],
      [
        "Manche brauchen frühere Einschulung, manche später.",
        "Schulreife variiert mit Entwicklung. Länder mit flexibler Einschulung haben bessere Ergebnisse (Längsschnittstudien)."
      ],
      [
        "Fachleute-Mangel wächst.",
        "Kitaplätze fehlen, Fachkräfte fehlen. Die Quote ungelernter Betreuer wächst."
      ],
      [
        "Abbruch: 7 % im BA Kindheitspädagogik.",
        "DZHW schätzt für vergleichbare pädagogische BA-Programme (Jahrgang 2020, nur Deutsche)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Kindertagesstätten (öffentlich, privat, kirchlich), Kindertagespflege, Hort, offene Kinder- und Jugendarbeit, spezialisierte Frühförderung, Fachleitung.",
      "Spezialisierung: Zusatzqualifikationen in Sprachen, Naturwissenschaften oder speziellen Pädagogiken (Waldorf, Montessori, Reggio) sind möglich.",
      "Stellen- und Gehaltszahl nicht verfügbar. Beobachtung: Kita-Mangel führt zu besseren Einstellungschancen, aber nicht automatisch zu besseren Löhnen."
    ],
    "zahlen": [
      [
        "6.390",
        "Studierende der Kindheitspädagogik (Wintersemester 2025/26)"
      ],
      [
        "87 %",
        "Frauenanteil (Statistisches Bundesamt)"
      ],
      [
        "450–600",
        "Praktikumsstunden im BA"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende, Wintersemester 2025/26); Modulhandbuch BA Kindheitspädagogik HSZG (2019); Volkert (2010), Kindertagesstätte als Bildungseinrichtung."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "kommunikationswissenschaft",
  "name": "Kommunikationswissenschaft",
  "farbe": "#d1734f",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M2 12h7l2 3v-6M15 12h7l-2 3v-6M9 9l3 3l3-3\"/><circle cx=\"12\" cy=\"6\" r=\"2\"/><path d=\"M5 20h14\"/><circle cx=\"12\" cy=\"20\" r=\"1.5\"/>",
  "dozent": "Frau Prof. Lindner",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Verstehen, wie Menschen sich verständigen – und es scheitert.",
  "arbeitsweise": {
    "titel": "Wie Kommunikationswissenschaft arbeitet",
    "absaetze": [
      "Kommunikationswissenschaft fragt: Wie verstehen Menschen sich gegenseitig? Wie funktioniert Journalismus, Werbung, Public Relations? Was geht schief, wenn Menschen aneinander vorbei reden? Das Fach verbindet Theorie (Wie arbeitet Kommunikation?) mit Empirie (Wie messen wir Verständigung?) und Praxis (Wie mache ich gute Kommunikation?).",
      "Im ersten Studienjahr werden Grundbegriffe gelernt: Sender-Empfänger, Kanal, Störung (Rauschen), Feedback. Dann folgen Medienanalyse und erste Praktika.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Ein Modell der Kommunikation verstehen: Shannon & Weaver.",
      "Unterschiedliche Kommunikationsarten: Zweiweg vs. Massenmedia.",
      "Störungen erkennen: Warum verstehen wir uns nicht?",
      "Medienformate analysieren: Wie wirkt eine Headline?",
      "Kampagnen planen: Zielgruppe, Botschaft, Kanal, Erfolgs-Messung."
    ],
    "fussnote": "Quellen: Studienordnung BA Kommunikationswissenschaft, TU Dresden (Variante Medienforschung, 2023); Einführungsbuch Klaus Beck, Kommunikationswissenschaft (2010). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Ko1",
      "titel": "Wie Kommunikation funktioniert",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Shannon & Weaver, mathematische Kommunikationstheorie (1949), vereinfacht; Beispiele konstruiert",
      "lernziel": "Das Sender-Empfänger-Modell verstehen und seine Grenzen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Nachricht auf Reisen",
          "absaetze": [
            "Shannon & Weaver beschreiben Kommunikation so: Sender hat eine Botschaft (z. B. \"Das ist unsicher\"), kodiert sie (Sprache, Schrift, Bild), sendet sie über einen Kanal (Luft, Papier, Lichtwelle), Empfänger dekodiert sie und versteht (hoffentlich) das Gleiche.",
            "Das Modell hat ein großes Problem: Rauschen. Das ist jede Störung zwischen Sender und Empfänger – Lärm, schlechte Aussprache, Missverständnisse, unterschiedliche Erfahrung. Je mehr Rauschen, desto mehr Fehlverständigung."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welches Element passt in welche Rolle?",
          "paare": [
            {
              "links": "Eine Mutter sagt ihrem Kind: \"Räum dein Zimmer auf.\"",
              "rechts": "Sender: Mutter"
            },
            {
              "links": "Das Kind hört \"R-ä-u-m dein Z-i-m-m-e-r a-u-f\".",
              "rechts": "Dekodierung"
            },
            {
              "links": "Das Kind denkt: \"Das ist unfair, die Schwester muss nicht räumen.\"",
              "rechts": "Verstehen (mit Rauschen)"
            },
            {
              "links": "Das Telefon ist schlecht, Worte fallen aus.",
              "rechts": "Rauschen"
            },
            {
              "links": "Das Kind sagt: \"Okay, danach spielen wir?\" – Die Mutter versteht: Das Kind akzeptiert.",
              "rechts": "Feedback"
            }
          ],
          "erklaerung": "Jedes Element kann Fehler bringen. Die Mutter meint Ordnung, das Kind hört Unfairness. Das ist kein Modell-Fehler; es ist Leben."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist Feedback in Kommunikation wichtig?",
          "optionen": [
            {
              "t": "Weil der Sender sonst nicht weiß, ob die Nachricht angekommen ist oder falsch verstanden wurde.",
              "ok": true
            },
            {
              "t": "Weil es höflich ist.",
              "ok": false,
              "warum": "Höflichkeit ist ein Grund, aber nicht der Kern."
            },
            {
              "t": "Weil Empfänger immer fehlerfrei dekodieren.",
              "ok": false,
              "warum": "Nein, Dekodierung ist fehleranfällig."
            },
            {
              "t": "Weil Sender ihre Meinung ändern.",
              "ok": false,
              "warum": "Das ist nicht die Funktion von Feedback."
            }
          ],
          "erklaerung": "Ohne Feedback ist Kommunikation eine Einbahnstraße. Mit Feedback kann der Sender nachsteuern: \"Das habe ich gemeint, nicht verstanden?\""
        }
      ]
    },
    {
      "id": "Ko2",
      "titel": "Unterschiedliche Kommunikationsarten",
      "dauer": "ca. 20 Min.",
      "quelle": "nach allgemeiner Kommunikationstheorie; Beispiele konstruiert",
      "lernziel": "Zweiweg-Kommunikation von Massenmedia unterscheiden.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Zuhörer oder Publikum?",
          "absaetze": [
            "Zweiweg-Kommunikation (Gespräch): A spricht, B antwortet, A hört. Das Feedback ist direkt. Eine Radioansprache: Der Sprecher redet zu Tausenden. Feedback kommt später (Briefe, Anrufe) oder gar nicht.",
            "Massenmedia (Fernsehen, Zeitung, Social Media) haben ein Publikum, nicht einen Zuhörer. Der Sender versteht das Publikum oft nicht genau. Je größer das Publikum, desto weniger Einheit (unterschiedliche Altersgruppen, Kulturen, Erfahrungen). Das ist der Preis der Massenkommunikation."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Kommunikationsart ist eher Zweiweg, welche eher Massenmedia?",
          "kategorien": [
            "Eher Zweiweg",
            "Eher Massenmedia"
          ],
          "items": [
            {
              "t": "Ein Chat zwischen zwei Freunden.",
              "k": 0
            },
            {
              "t": "Eine Fernsehsendung mit Zuschauer-Abstimmung per App (ja/nein).",
              "k": 1
            },
            {
              "t": "Ein TikTok-Video mit Kommentaren.",
              "k": 1
            },
            {
              "t": "Ein Paargespräch im Restaurant.",
              "k": 0
            },
            {
              "t": "Eine Zeitung mit Leserbrief-Seite.",
              "k": 1
            },
            {
              "t": "Ein Podcast mit anschließender Diskussion (online).",
              "k": 1
            }
          ],
          "hinweis": "Zweiweg: spontan, Feedback sofort. Massenmedia: geplant, Feedback verzögert oder aggregiert (Zahlen statt Stimmen).",
          "erklaerung": "Heuristik: Kann der Sender die Reaktion jedes Einzelnen sehen?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Fernsehsendung erreicht 2 Millionen Zuschauer. 50.000 schreiben Mails, davon sind 48.000 positiv, 2.000 negativ. Der Sender sieht: 96 % Zustimmung. Ist das ein korrektes Bild?",
          "hinweis": "2% Response-Rate ist extrem niedrig. Von den 2 Mio. schreiben nur 0,0025 %. Wer schreibt? Wer nicht?",
          "felder": [
            {
              "label": "Response-Rate",
              "einheit": "%",
              "loesung": 2.5,
              "tol": 0.1
            },
            {
              "label": "Risiko: Verzerrung?",
              "einheit": "ja=1, nein=0",
              "loesung": 1,
              "tol": 0
            }
          ],
          "erklaerung": "50.000 : 2.000.000 = 0,025 = 2,5 %. Das ist extrem niedrig. Wer schreibt? Menschen mit sehr starken Gefühlen (begeistert oder wütend). Normale Zuschauer schreiben nicht. Die 96 %-Quote ist also verzerrt: die Stille Mitte fehlt. Der Sender sieht nicht die echte Reaktion."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist Social Media eine Mischung aus Zweiweg und Massenmedia?",
          "optionen": [
            {
              "t": "Weil jeder publizieren kann (wie Massenmedia), aber es gibt Feedback (wie Zweiweg), aber das Feedback ist aggregiert (Likes, nicht persönliche Reaktionen).",
              "ok": true
            },
            {
              "t": "Weil jeder sprechen darf.",
              "ok": false,
              "warum": "Das ist nur ein Grund."
            },
            {
              "t": "Weil es schnell ist.",
              "ok": false,
              "warum": "Geschwindigkeit ist nicht die Unterscheidung."
            },
            {
              "t": "Weil Algorithmen steuern, wer sieht.",
              "ok": false,
              "warum": "Das ist wahr, aber nicht die Kern-Unterscheidung zu Zweiweg vs. Massenmedia."
            }
          ],
          "erklaerung": "Social Media ist: niedrig dosierte Rückmeldung (Likes), sichtbar für eine Menge (nicht nur einen), aber kein echtes Gespräch. Es ist Hybrid."
        }
      ]
    },
    {
      "id": "Ko3",
      "titel": "Störungen in der Kommunikation",
      "dauer": "ca. 20 Min.",
      "quelle": "nach allgemeiner Kommunikationstheorie und Linguistik; Beispiele konstruiert",
      "lernziel": "Warum Menschen aneinander vorbei reden und wie man es bemerkt.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Stumme Verständigung",
          "absaetze": [
            "Kommunikation scheitert oft nicht an Worten, sondern an unsichtbaren Unterschieden: Erfahrung (ein Senior versteht \"digital\" anders als ein Kind), Kultur (Augenkontakt ist höflich oder aufdringlich je nach Kultur), Emotion (Angst färbt die Wahrnehmung), Kontext (\"Das ist nicht möglich\" in der Firma = andere Bedeutung als \"Das ist nicht möglich\" beim Zahnarzt).",
            "Diese Unterschiede sind unsichtbar. Man merkt Missverständnis erst, wenn etwas schiefgeht (Person tut das Gegenteil). Dann ist es zu spät."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welche Art von Störung liegt vor?",
          "paare": [
            {
              "links": "Der Chef sagt: \"Das sollten wir schnell machen.\" Der Mitarbeiter hört: \"Das muss morgen fertig sein.\" Der Chef meinte: \"Diese Woche.\"",
              "rechts": "Unterschiedliche Deutung desselben Wortes (Kontext)"
            },
            {
              "links": "Ein Bewerber versteht Puenktlichkeit ist wichtig als absolut (auf die Minute). Die Firma meint: Zuverlaessig im Allgemeinen. Der Bewerber kommt 5 Min. frueher, jeden Tag.",
              "rechts": "Unterschiedliche Kultur / Genauigkeit"
            },
            {
              "links": "Eine Mutter sagt: \"Das Mittagessen ist in einer Stunde.\" Das Kind hört: \"Jetzt nicht spielen.\" Die Mutter sagt: \"Ja, spiel noch 50 Minuten.\"",
              "rechts": "Unterschiedliche Emotion / Fokus"
            },
            {
              "links": "Ein Kunde fragt: \"Ist das teuer?\" Der Verkäufer versteht: \"Passt in dein Budget?\" Der Kunde fragt: \"Ist es eine gute Qualität für den Preis?\"",
              "rechts": "Unterschiedliche Frage hinter der Frage"
            }
          ],
          "erklaerung": "Störungen sind unsichtbar, bis sie sichtbar werden (Handlung nicht getan, unerwartete Reaktion). Dann ist Reparatur schwer."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Firma hat 100 Mitarbeiter. Bei 20 % ist die Kommunikation so schlecht, dass sie die Aufgaben falsch verstehen (20 Mitarbeiter). Von diesen machen 80 % ihren Fehler selbst. 20 % merken es nicht, und die Arbeit muss wiederholt werden. Wie viele Wiederholungen pro Woche bei 10 Aufgaben pro Mitarbeiter pro Woche?",
          "hinweis": "20 Mitarbeiter · 20% · 10 Aufgaben pro Woche = Fehler, die nicht merkt.",
          "felder": [
            {
              "label": "Mitarbeiter mit schlechter Kommunikation",
              "einheit": "Mitarbeiter",
              "loesung": 20,
              "tol": 0
            },
            {
              "label": "Davon merken Fehler nicht (20%)",
              "einheit": "Mitarbeiter",
              "loesung": 4,
              "tol": 0
            },
            {
              "label": "Wiederholungs-Aufgaben pro Woche",
              "einheit": "Aufgaben",
              "loesung": 40,
              "tol": 10
            }
          ],
          "erklaerung": "20 Mitarbeiter mit schlechter Kommunikation; 20 % (= 4) merken Fehler nicht. Bei 10 Aufgaben pro Woche: 4 · 10 = 40 Aufgaben müssen wiederholt werden. Das ist 40 / 100 / 10 = 4 % Ausschuss. Klein, aber teuer."
        },
        {
          "typ": "wahl",
          "frage": "Eine Firma möchte Missverständnisse reduzieren. Sollte sie mehr E-Mails schreiben (dokumentiert) oder mehr Meetings (direkt)? Oder beides?",
          "optionen": [
            {
              "t": "Beides: Wichtiges schriftlich + kurzes Meeting zum Verständnis-Check (\"Hast du das richtig verstanden?\").",
              "ok": true
            },
            {
              "t": "Nur E-Mails, das ist nachweisbar.",
              "ok": false,
              "warum": "E-Mail dokumentiert, aber Verständnis ist noch unklar."
            },
            {
              "t": "Nur Meetings, das ist persönlich.",
              "ok": false,
              "warum": "Meetings sind kurz vergessen; Rückfragen sind teuer."
            },
            {
              "t": "Nichts hilft; Missverständnisse sind normal.",
              "ok": false,
              "warum": "Normal ja, aber reduzierbar."
            }
          ],
          "erklaerung": "Schriftlich + mündliches Check-Back ist das bewährte Modell. Die Schrift dokumentiert, das Gespräch klärt."
        }
      ]
    },
    {
      "id": "Ko4",
      "titel": "Medienformate analysieren und wirken (zäh)",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Medienwirkungsforschung und Content-Analyse; Beispiele konstruiert",
      "lernziel": "Wie Wortwahl und Format die Wahrnehmung steuern – und wie man es misst.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Macht der Formulierung",
          "absaetze": [
            "Zwei Meldungen, zwei Effekte: \"Regierung sagt Zusagen ab\" vs. \"Regierung bricht Versprechen\". Gleiche Tatsache, unterschiedliche Emotion. Das ist Framing – die Wahl des Rahmens steuert die Wahrnehmung.",
            "Format verstärkt den Effekt: Eine Schlagzeile erzeugt andere Reaktionen als ein ganzer Artikel. Ein Video erzeugt andere Reaktionen als Text. Forscher messen das mit Experimenten: Gruppe A liest Text A, Gruppe B liest Text B, dann Frage. Die Unterschiede zeigen die Wirkung des Frames."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welches Frame erzeugt welches Gefühl?",
          "paare": [
            {
              "links": "\"Eine Firma spart Kosten durch Automatisierung.\"",
              "rechts": "Effizienz-Frame (neutral bis positiv)"
            },
            {
              "links": "\"Tausend Jobs fallen weg durch Automatisierung.\"",
              "rechts": "Verlust-Frame (negativ)"
            },
            {
              "links": "\"Dank Automatisierung kann die Firma günstigere Preise anbieten.\"",
              "rechts": "Vorteil-Frame (positiv für Verbraucher)"
            },
            {
              "links": "\"Automatisierung braucht neue Fähigkeiten.\"",
              "rechts": "Wandel-Frame (offen, Herausforderung)"
            }
          ],
          "erklaerung": "Gleiche Tatsache (Automatisierung), vier Frames, vier Reaktionen. Journalisten und PR-Leute wählen Frames bewusst."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Studie testet zwei Schlagzeilen zu Klimawandel bei je 200 Lesern. Schlagzeile A: \"Klimawandel ist menschengemacht (95 % Wissenschaft)\" – 70 % besorgt, 15 % ängstlich. Schlagzeile B: \"Wenn wir jetzt handeln, können wir die Erwärmung auf 1,5 Grad halten\" – 60 % besorgt, 5 % ängstlich, 35 % motiviert. Welche Schlagzeile wirkt angst-treibend, welche handlungs-motivierend?",
          "hinweis": "Vergleiche: Angst (ängstlich), Motivation (motiviert).",
          "felder": [
            {
              "label": "A: Angst-Faktor",
              "einheit": "%",
              "loesung": 15,
              "tol": 0
            },
            {
              "label": "B: Motivations-Faktor",
              "einheit": "%",
              "loesung": 35,
              "tol": 0
            },
            {
              "label": "A wirkt eher:",
              "einheit": "angst=1, hoffnung=0",
              "loesung": 1,
              "tol": 0
            }
          ],
          "erklaerung": "A hat 15 % Angst-Rate; B hat 5 % Angst-Rate und 35 % Motivation. A ist angst-getrieben (auch wenn 70 % Besorgnis ist, das ist nicht dasselbe wie Angst); B ist handlungs-motivierend. Media-Ethik: Welche Schlagzeile ist verantwortungsvoller?"
        },
        {
          "typ": "wahl",
          "frage": "Eine Nachricht wird auf TikTok 10 Millionen Mal angesehen, in der Zeitung lesen 50.000 Menschen. Welche hat mehr Wirkung?",
          "optionen": [
            {
              "t": "Das hängt davon ab, ob 10 Mio. kurz hinschauen (Dauer 5 Sekunden) oder 50.000 lange lesen (Dauer 5 Minuten). Dauer und Tiefe zählen mehr als Reichweite.",
              "ok": true
            },
            {
              "t": "TikTok, weil mehr Augen.",
              "ok": false,
              "warum": "Blick ist nicht Verständnis."
            },
            {
              "t": "Zeitung, weil mehr Zeit zum Lesen.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Das hängt davon ab, ob 10 Mio."
            },
            {
              "t": "Immer das Medium mit dem größeren Publikum.",
              "ok": false,
              "warum": "Nicht ganz: Reichweite allein sagt nichts über Verständnis oder Wirkung."
            }
          ],
          "erklaerung": "Massenkommunikation ist Breitenwirkung, Tiefenwirkung ist Individualkommunikation. Kampagnen-Erfolg hängt ab vom Ziel: Markenbekanntheit (Breite) oder Verstehen (Tiefe)."
        }
      ]
    },
    {
      "id": "Ko5",
      "titel": "Kampagnen planen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach allgemeiner Kampagnen-Planung (PR, Marketing, Social Media); Beispiele konstruiert",
      "lernziel": "Ziele, Botschaft, Kanal und Messung in einer Kampagne verknüpfen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Kampagne ist kein Plakat",
          "absaetze": [
            "Eine erfolgreiche Kampagne hat vier Teile: Ziel (Was soll sich ändern? Wissen, Meinung, Verhalten?), Zielgruppe (Wer soll es verstehen?), Botschaft (Was ist der Kern?), Kanal (Wo erreiche ich die Zielgruppe?), Messung (Wie weiß ich, ob es wirkt?).",
            "Ein Beispiel: Ziel = junge Menschen fahren weniger Auto, mehr Fahrrad. Zielgruppe = 18–35 Jahre, Stadt. Botschaft = \"Dein Rad, deine Freiheit, kein Stau.\" Kanal = Instagram, TikTok, Plakate an Bushaltestellen (wo Auto-Besitzer warten). Messung = Fahrrad-Verkäufe, Social-Media-Engagement, Umfrage."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Kampagne kostet 20.000 Euro. Sie soll junge Menschen zum Fahrrad-Kauf bewegen. Die Zielgruppe ist 50.000 (Einwohner 18–35 in der Stadt). Reaktion: 1.000 schreiben auf Social Media, 50 kaufen dann ein Fahrrad (das sind die \"Konversionen\"). Wie viel kostet ein Konversions-Hit?",
          "hinweis": "Budget geteilt durch Konversionen.",
          "felder": [
            {
              "label": "Kosten pro Konversion",
              "einheit": "Euro",
              "loesung": 400,
              "tol": 0
            },
            {
              "label": "Reaktions-Rate (Engagement)",
              "einheit": "%",
              "loesung": 2,
              "tol": 0.1
            }
          ],
          "erklaerung": "20.000 Euro : 50 Konversionen = 400 Euro pro Fahrrad-Kauf. Eine normale Online-Kampagne liegt bei 50–300 Euro (z. B. Google Ads). Das ist realistisch. Engagement-Rate: 1.000 : 50.000 = 2 %. Auch realistisch."
        },
        {
          "typ": "rechnen",
          "frage": "Jetzt Langfristigkeit: Der Fahrrad-Preis ist 1.500 Euro, Gewinn pro Verkauf 400 Euro (27 %). Nach einem Jahr haben 50 Käufer Freunde empfohlen, und 100 weitere Fahrräder sind verkauft (organisches Wachstum, kein Kampagnen-Geld). Wie viel Gewinn nach einem Jahr?",
          "hinweis": "Erste Kampagne: 50 Fahrräder · 400 Euro. Plus Empfehlungen: 100 · 400 Euro.",
          "felder": [
            {
              "label": "Gewinn aus Kampagne direkt",
              "einheit": "Euro",
              "loesung": 20000,
              "tol": 0
            },
            {
              "label": "Gewinn aus Empfehlungen (organisch)",
              "einheit": "Euro",
              "loesung": 40000,
              "tol": 0
            },
            {
              "label": "Total",
              "einheit": "Euro",
              "loesung": 60000,
              "tol": 0
            }
          ],
          "erklaerung": "Direkt: 50 · 400 = 20.000 Euro. Empfehlungen: 100 · 400 = 40.000 Euro. Total: 60.000 Euro Gewinn bei 20.000 Euro Kampagnen-Invest. ROI = 3:1 (Dreifach). Das ist erfolgreich."
        },
        {
          "typ": "wahl",
          "frage": "Eine Kampagne ist nach 3 Wochen \"schlecht\": nur 500 statt 1.000 erwartet Aufrufe. Sollte man abbrechen?",
          "optionen": [
            {
              "t": "Nein, zunächst verstehen, warum: Falsche Zielgruppe? Falscher Kanal? Falscher Timing? Dann nachsteuern.",
              "ok": true
            },
            {
              "t": "Ja, das Budget ist verschwendet.",
              "ok": false,
              "warum": "Nach 3 Wochen sind noch 90 % des Budgets offen; Nachsteuerung ist sinnvoll."
            },
            {
              "t": "Ja, die Botschaft ist schlecht.",
              "ok": false,
              "warum": "Vielleicht; aber es könnte auch der Kanal sein."
            },
            {
              "t": "Nein, aber ohne Messung geht es nicht.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Nein, zunächst verstehen, warum: Falsche Zielgruppe?"
            }
          ],
          "erklaerung": "Kampagnen sind iterativ: Plan, starten, messen, lernen, optimieren. Die erste Woche ist kein Urteil über Erfolg oder Misserfolg – es ist Daten."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Ko6",
      "titel": "Eine Kampagne für eine NGO schreiben (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Bachelor Kommunikationswissenschaft, Variante Medienforschung (2023). Das ist ein reines Kommunikations-Studium mit den Schwerpunkten Journalismus und Medienforschung. Regelstudienzeit sechs Semester, 180 Leistungspunkte, etwa 35 Stunden pro Woche.",
    "punkte": [
      "Im 1. Semester stehen Einführung in die Kommunikationswissenschaft, Mediengeschichte und -landschaft, Grundlagen Statistik/Empirische Methoden, Praktische Ausbildung (Schreiben, Interview, Recherche).",
      "Das Studium verbindet Theorie (Wie wirkt Kommunikation?) mit Praxis (Wie schreibe ich Artikel? Wie mache ich Video?).",
      "Praktika sind integral; viele Studierende arbeiten parallel für Medien oder Agenturen.",
      "Typische Orte: Zeitungen, Online-Redaktionen, Rundfunk, PR-Agenturen, Werbung, Medienforschung, NGOs, Verbände.",
      "Das Fach hat rund 16.833 Studierende, etwa 75 % Frauen und 8 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Das Studium hat 180 LP, also 5.400 Stunden insgesamt; pro Semester etwa 900 Stunden oder 35 Stunden pro Woche über 26 Wochen."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Kommunikation ist nicht Versprechen, sondern Verständigung.",
        "Du redest nicht nur; du musst verstanden werden. Das Ankommen ist nicht das Ziel."
      ],
      [
        "Alles wirkt, auch das, was du nicht sagen willst.",
        "Deine Wortwahl, dein Frame, dein Timing – alles steuert die Wahrnehmung. Das ist Verantwortung."
      ],
      [
        "Massenmedia sind mächtig und manipulierbar.",
        "Dein Job ist, die Macht zu verstehen und ethisch zu nutzen, nicht auszunutzen."
      ],
      [
        "Zahlen lügen, aber Fragen auch.",
        "Statistiken und Umfragen sind nur so gut wie ihre Fragen und ihre Stichproben. Skepsis ist klug."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "6",
        ",",
        "6",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "G",
        "e",
        "i",
        "s",
        "t",
        "e",
        "s",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "n",
        "u",
        "r",
        " ",
        "D",
        "e",
        "u",
        "t",
        "s",
        "c",
        "h",
        "e",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ")",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Journalismus: Redaktion, Freie, Ressortleitung.",
      "PR und Kampagnen: PR-Agenturen, Öffentlichkeitsarbeit in Firmen / NGOs / Behörden.",
      "Marketing und Werbung: Agenturen, Marken-Management, Content-Strategie.",
      "Medienforschung: Institut, Meinungsforschung, Impact-Messung.",
      "Digital und Social Media: Social-Media-Manager, Content-Creator, Community-Management."
    ],
    "zahlen": [
      [
        "16.833",
        "Studierende der Kommunikationswissenschaft/Publizistik (Wintersemester 2025/26)"
      ],
      [
        "6",
        "Semester Regelstudienzeit im Beispiel TU Dresden"
      ],
      [
        "30",
        "Leistungspunkte pro Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung BA Kommunikationswissenschaft (Medienforschung), TU Dresden (2023); Klaus Beck, Kommunikationswissenschaft (2010). Statistisches Bundesamt (Studierende, Wintersemester 2025/26)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "kunstgeschichte",
  "name": "Kunstgeschichte",
  "farbe": "#c0392b",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M2 18h16M4 10l4-5 3 4 4-6 3 5H4z\"/><path d=\"M6 8c1 0 1-2 0-2s-1 2 0 2zM14 7c0.5 0 0.5-1.5 0-1.5s-0.5 1.5 0 1.5z\"/><path d=\"M2 2h16v14H2z\"/>",
  "dozent": "Frau Dr. Eisele",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Werke sind benannt, nicht abgebildet.",
  "kurz": "Kunstwerke in ihrer Zeit verstehen und kritisch sehen.",
  "arbeitsweise": {
    "titel": "Wie Kunstgeschichte arbeitet",
    "absaetze": [
      "Kunstgeschichte ist nicht Kunstkritik oder Kunstmachen – es ist die Frage nach Kontext, Absicht und Wirkung. Warum malte Rembrandt so? Warum zeichnete Picasso Kubismus? Was bedeutet das für seine Zeit?",
      "Im Studium wird deutlich: Ein Kunstwerk ist nie selbstverständlich. Es antwortet auf Fragen der Zeit, nutzt Techniken, die verfeinert sind, und wird verstanden durch Wissen, nicht nur Gefühl.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Kontext ist alles: Ein Werk ohne Zeit ist sinnlos.",
      "Von der Antike zur Moderne: Epochen und Brüche.",
      "Künstler-Leben und Künstler-Werk: Sind sie trennbar?",
      "Bildvergleiche: Warum passt dieses Werk zu jenem Jahrhundert?",
      "Kunstgeschichte erzählen: Wessen Kunstwerk zählt?"
    ],
    "fussnote": "Quellen: Studienordnung BA Kunstgeschichte, TU Dresden (2023); Michalski, Einführung in die Kunstgeschichte (2015), wbg Academic. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Kg1",
      "titel": "Kontext: Ein Werk ist nicht zeitlos",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Kunstgeschichte-Grundlagen (politisch-sozial-technologisch-künstlerischer Kontext); Beispiele konstruiert",
      "lernziel": "Verstehen, dass ein Kunstwerk immer eine Antwort auf seine Zeit ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum Leonardo Flugmaschinen zeichnete",
          "absaetze": [
            "Leonardo war Künstler und Ingenieur zugleich. Er zeichnete Flugmaschinen nicht, weil er Visionär war, sondern weil sein Jahrhundert fragte: Wie fliegt ein Vogel? Leonardo antwortete mit Bildern. Die Technik war nicht bereit, aber die Frage war gestellt.",
            "Kunstgeschichte heißt: Ein Werk verstehen bedeutet, die Fragen zu kennen, die es stellt. Ohne Kontext ist es schöne Dekoration."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Künstler A lebte 1500–1520 (20 Jahre aktiv). Künstler B lebte 1620–1700 (80 Jahre aktiv). Welcher hatte mehr Jahrzehnte, um sein Werk zu entwickeln?",
          "hinweis": "A: 20 Jahre ÷ 10 = 2 Jahrzehnte. B: 80 Jahre ÷ 10 = 8 Jahrzehnte.",
          "felder": [
            {
              "label": "Jahrzehnte Künstler A",
              "einheit": "Jahrzehnte",
              "loesung": 2,
              "tol": 0
            },
            {
              "label": "Jahrzehnte Künstler B",
              "einheit": "Jahrzehnte",
              "loesung": 8,
              "tol": 0
            }
          ],
          "erklaerung": "20 ÷ 10 = 2; 80 ÷ 10 = 8. B hatte viermal so lange für die Entwicklung. Das ermöglicht tiefere Stil-Veränderung."
        }
      ]
    },
    {
      "id": "Kg2",
      "titel": "Epochen der Kunstgeschichte: Antike bis Heute",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Kunstgeschichte-Überblick (Antike, Mittelalter, Renaissance, Barock, Aufklärung, Moderne, Gegenwart); Künstler benannt",
      "lernziel": "Unterschiede zwischen Epochen erkennen: Worin unterscheiden sich antike und gotische Kunst?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum Gotik nicht Renaissance ist",
          "absaetze": [
            "Gotische Kunst (1200–1500) strebte nach Höhe: Spitzbögen, Lichträume, Himmelswölbung. Sie zeigt Gott. Renaissance-Kunst (1400–1600) strebte nach Klassik: Proportion, menschliche Gestalt, Einzelheit. Sie zeigt den Menschen.",
            "Die Bruchstelle ist nicht ein Künstler, sondern ein Bewusstseinswechsel. Die Renaissance entdeckte antike Schriften wieder, und mit ihnen: Humanus – der Mensch als Maß."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Kunst passt zu welcher Epoche?",
          "kategorien": [
            "Antike",
            "Mittelalter/Gotik",
            "Renaissance",
            "Barock",
            "Moderne"
          ],
          "items": [
            {
              "t": "Realistische Marmor-Skulpturen von Göttern und Bürgern",
              "k": 0
            },
            {
              "t": "Gold-Ikonen auf dunklem Grund; nur Symbole, kein Realismus",
              "k": 1
            },
            {
              "t": "Perspektive-Gemälde mit anatomisch korrekten Figuren",
              "k": 2
            },
            {
              "t": "Hell-Dunkel-Kontraste; dramatische Spannung",
              "k": 3
            },
            {
              "t": "Abstraktion; keine gegenständliche Form",
              "k": 4
            },
            {
              "t": "Gotische Spitzbögen und Licht-Räume",
              "k": 1
            }
          ],
          "hinweis": "Antike: Realismus. Mittelalter: Symbol. Renaissance: Perspektive. Barock: Drama. Moderne: Abstraktion.",
          "erklaerung": "Achte auf: Wie wird die Wirklichkeit dargestellt?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Kunstgeschichte umfasst 2000 Jahre (Antike bis heute). Antike: 500 Jahre, Mittelalter: 1000 Jahre, Neuzeit (Renaissance–Heute): 500 Jahre. Welcher Anteil der Zeit ist jede Epoche?",
          "hinweis": "Antike: 500÷2000. Mittelalter: 1000÷2000. Neuzeit: 500÷2000.",
          "felder": [
            {
              "label": "Antike (Jahre)",
              "einheit": "Jahre",
              "loesung": 500,
              "tol": 0
            },
            {
              "label": "Mittelalter (Jahre)",
              "einheit": "Jahre",
              "loesung": 1000,
              "tol": 0
            },
            {
              "label": "Neuzeit (Jahre)",
              "einheit": "Jahre",
              "loesung": 500,
              "tol": 0
            },
            {
              "label": "Anteil Mittelalter",
              "einheit": "%",
              "loesung": 50,
              "tol": 0
            }
          ],
          "erklaerung": "500 ÷ 2000 = 25 %; 1000 ÷ 2000 = 50 %; 500 ÷ 2000 = 25 %. Das Mittelalter nimmt die Hälfte der Zeit ein."
        }
      ]
    },
    {
      "id": "Kg3",
      "titel": "Künstler-Biografie und Werk: Trennbar?",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Künstler-Leben-Forschung (intentionale Fallacy; Werk vs. Biografie); Beispiele konstruiert",
      "lernziel": "Warum ‚Der Künstler ist der Kunstwerk nicht' – oder doch?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Caravaggio und die Frage nach Authentizität",
          "absaetze": [
            "Caravaggio war ein Raufbold, ein Mörder und ein Flüchtling. Seine Bilder sind von Schönheit überwältigend. Ist das Kunst-Genie trotz Tugendlosigkeit? Oder gerade deshalb? Die Kunstgeschichte streitet: Zählt nur das Werk (und die Biografie nicht) oder müssen wir beide verstehen?",
            "Neuere Ansätze sagen: Das Werk ist nicht autobiografisch, aber es ist geprägt von Erfahrung. Seine Dunkeltechnik kommt aus innerer Angst, nicht Kunstwahl allein."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Ein Schüler sagt: ‚Wenn der Künstler schlecht ist, ist die Kunst auch schlecht.' Richtig?",
          "optionen": [
            {
              "t": "Nein, das ist eine Verwirrung. Das Werk hat Qualität unabhängig von moralischer Tugend des Künstlers. Aber: Die Biografie kann Verständnis vertiefen.",
              "ok": true
            },
            {
              "t": "Ja, schlechter Mensch = schlechter Künstler.",
              "ok": false,
              "warum": "Falsch. Qualität und Moral sind nicht verkoppelt."
            },
            {
              "t": "Nein, Art ist nie biografisch.",
              "ok": false,
              "warum": "Das ist zu weit. Erfahrung prägt den Stil – aber nicht direkt."
            },
            {
              "t": "Ja, aber nur für einige Kunstformen (wie Musik).",
              "ok": false,
              "warum": "Nein, gilt überall – und überall wird es bestritten."
            }
          ],
          "erklaerung": "Kunstgeschichte unterscheidet: intentional fallacy (Absicht ≠ Resultat) und biographical fallacy (Leben ≠ Werk). Beides ist wahr und falsch zugleich."
        }
      ]
    },
    {
      "id": "Kg4",
      "titel": "Bildvergleiche: Wie steht ein Werk in seiner Zeit?",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Bildvergleich-Methode (Formal vs. Ikonografisch); zwei konstruierte oder benannte Werke",
      "lernziel": "Zwei Werke vergleichen und ihre Zeit-Differenz sehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Michelangelo ‚David' (1504) vs. Rodin ‚Der Denker' (1880)",
          "absaetze": [
            "Michelangelos David: Perfekt, muskulös, Kontrapost, Sieger. Rodins Denker: Angespannt, Hand im Gesicht, Rückenschmerz. Der David sagt: Ich bin Vollendung. Der Denker sagt: Ich bin Frage.",
            "400 Jahre liegen zwischen ihnen. Die Renaissance idealisiert; die Moderne zweifelt. Beide sind Kunstwerke der Höchstklasse, aber sie antworten auf verschiedene Welten."
          ]
        }
      ]
    },
    {
      "id": "Kg5",
      "titel": "Kunstgeschichte erzählen: Canonical und postcolonial",
      "dauer": "ca. 15 Min.",
      "quelle": "nach feministischer und postkolonialer Kunstgeschichte (Kanon-Frage, Eurozentrismus); Kunstgeschichte-Neuschreibung",
      "lernziel": "Warum die Kunstgeschichte, die wir kennen, unvollständig ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wer fehlt in der Kunstgeschichte?",
          "absaetze": [
            "Die klassische Kunstgeschichte kennt Künstler von Giotto bis Picasso. Fast alle sind männlich, fast alle europäisch. Aber: Kunstwerke entstanden überall. Warum kennen wir afrikanische Skulptur erst seit dem 20. Jahrhundert (und dann oft falschen Namen zugeordnet)?",
            "Kunstgeschichte erzählen ist Machtfrage. Wer wird erinnert, wer vergessen? Die Neuschreibung fängt an: Künstlerinnen, nicht-europäische Traditionen, postkoloniale Kunstkritik."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Kritik ist berechtigt?",
          "kategorien": [
            "Ja, berechtigte Kritik",
            "Nein, Ablenkung"
          ],
          "items": [
            {
              "t": "Die klassische Kunstgeschichte ist männlich dominiert.",
              "k": 0
            },
            {
              "t": "Afrikanische Kunst war lange als ‚primitiv' abgetan.",
              "k": 0
            },
            {
              "t": "Kunstgeschichte ist objektiv; neue Gruppen erzwungen Veränderung.",
              "k": 1
            },
            {
              "t": "Frauen-Künstler waren systematisch ausgeschlossen.",
              "k": 0
            },
            {
              "t": "Kunstgeschichte kennt alle Kulturen gleich.",
              "k": 1
            },
            {
              "t": "Dekolonisierung der Kunstgeschichte ist notwendig.",
              "k": 0
            }
          ],
          "hinweis": "Die Kritik ist zentral: Kunstgeschichte war eurozentrisch, männlich, und das ändert sich jetzt.",
          "erklaerung": "Frage dich: Wer spricht die Kunstgeschichte? Wessen Perspektive ist unsichtbar?"
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Kg6",
      "titel": "Ein Museum kuratieren: Perspektive und Ausstellung (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, 1. Hauptfach Kunstgeschichte im Bachelor Geistes-, Kultur- und Sozialwissenschaften (Modulhandbuch 2023).",
    "punkte": [
      "Im 1. Semester stehen Kunstgeschichte I: Antike bis Mittelalter (5 LP, Vorlesung/Seminar) und Kunstgeschichte II: Renaissance bis Moderne (5 LP).",
      "Im 2. Semester folgen spezialisierte Seminare (Monografie, Kunstmaterial, Konservierung).",
      "Praktika in Museen und Archiven ab Semester 3.",
      "Das Fach wird oft mit einem zweiten Hauptfach kombiniert (Geschichte, Archäologie, Germanistik).",
      "Das Fach (Kunstgeschichte gezählt) hat rund 9.738 Studierende, etwa 79 % Frauen und 12 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. Im 1. Semester sind Kunstgeschichte I und II = 10 LP = 300 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Kunstgeschichte ist Wissen, nicht Geschmack.",
        "Jeder hat Geschmack. Kunstgeschichte hilft, Werke zu verstehen und zu kontextualisieren. Das ist Wissen."
      ],
      [
        "Epochen sind nicht fixiert.",
        "Kunsthistoriker streiten über Übergänge. 1500 ist kein magisches Jahr. Epochen sind Konzepte, keine Realität."
      ],
      [
        "Kunstgeschichte verändert sich ständig.",
        "Neue Forschung und neue Perspektiven schreiben Geschichte um. Das ist nicht Mangel, sondern Stärke."
      ],
      [
        "Museumskuratieren ist kunsthistorisches Handwerk.",
        "Auswahl, Hängung, Kontext – das sind Entscheidungen mit Kunstgeschichte-Wissen."
      ],
      [
        "Abbruch: 10 % im BA Kunstgeschichte.",
        "DZHW schätzt für Kunstgeschichte-Programme (Jahrgang 2020, nur Deutsche)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Museen (Kuratieren, Vermittlung), Hochschullehre und Forschung, Kunsthandel und Auktionshäuser, Denkmalschutz, Restaurierung, Kunstkritik.",
      "Spezialisierung: Zusatzqualifikationen in Konservierung, Ausstellungsdesign, spezialisierter Kunstgeschichte (Fotografie, Medienkunst) oder Kunstkritik möglich.",
      "Stellen- und Gehaltszahl speziell für Kunstgeschichte nicht verfügbar. Beobachtung: Museum-Stellen sind begrenzt; Kunsthandel und freie Kunstkritik sind Alternativen, brauchen aber oft Networking."
    ],
    "zahlen": [
      [
        "9.738",
        "Studierende der Kunstgeschichte (Wintersemester 2025/26)"
      ],
      [
        "79 %",
        "Frauenanteil (Statistisches Bundesamt)"
      ],
      [
        "10 LP",
        "Kunstgeschichte I+II im 1. Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende, Wintersemester 2025/26); Michalski, Einführung in die Kunstgeschichte (2015), wbg Academic; Modulhandbuch Kunstgeschichte, TU Dresden (2023)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "kunstpaedagogik",
  "name": "Kunstpädagogik",
  "farbe": "#e74c3c",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M3 15l3-6 3 4 3-5 3 6\"/><circle cx=\"6\" cy=\"8\" r=\"1\"/><path d=\"M2 18h16M2 2h16v14H2z\"/><path d=\"M10 6v8M6 10h8\"/>",
  "dozent": "Herr Prof. Richter",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Fälle und Kunstwerke sind konstruiert oder nach Original benannt.",
  "kurz": "Kreativität lehren und Kunstgeschichte verstehen.",
  "arbeitsweise": {
    "titel": "Wie Kunstpädagogik arbeitet",
    "absaetze": [
      "Kunstpädagogik verbindet zwei Seiten: Wie man selbst künstlerisch tätig ist (Malen, Zeichnen, Skulptur) und wie man Kunst anderen vermittelt. Das Fach ist nicht nur für ‚künstlerisch Begabte' – es geht um Ausdrucksfähigkeit, Wahrnehmung und kritisches Sehen.",
      "Im Studium wird deutlich: Kunstunterricht ist nicht Dekoration des Klassenzimmers. Es ist das Trainieren des ästhetischen Blicks, das Verstehen von Kunstgeschichte und die Entwicklung der eigenen künstlerischen Stimme.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Die Kunstgeschichte eines Werkes lesen: Kontext statt Geheimnisse.",
      "Entwurf und Skizze: Das Werk vor dem Werk.",
      "Farbe und Form in Balance bringen.",
      "Kunstgeschichte von Künstlern erzählt.",
      "Kunstunterricht in heterogenen Klassen."
    ],
    "fussnote": "Quellen: Studienordnung Lehramt Gymnasien (Fach Kunst), TU Dresden (2023); Peez, Einführung in die Kunstpädagogik (2022), Kohlhammer. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Kp1",
      "titel": "Kunstgeschichte deuten: Ein Werk in seiner Zeit",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Peez und Kunstgeschichte-Grundlagen (Kontext, Künstler-Intention, Betrachter-Rezeption); Werke benannt, nicht abgebildet",
      "lernziel": "Verstehen, dass ein Kunstwerk nicht zeitlos ist, sondern eine Geschichte hat.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum nicht einfach nur anschauen?",
          "absaetze": [
            "Ein Gemälde von Rembrandt ist nicht einfach ‚schön' – es ist eine Antwort auf theologische Fragen des 17. Jahrhunderts, es nutzt Lichttechnik, die Rembrandt verfeinert hat, es zeigt seinen Stil.",
            "Kunstgeschichte ist das Handwerk, diese Schichten zu sehen: Wer malte? Wann? Warum? Welche Mittel? Welche Fragen stellte die Zeit?"
          ]
        },
        {
          "typ": "wahl",
          "frage": "Ein Schüler sagt zu Rembrandts ‚Bathseba': ‚Das ist nicht realistisch, die Proportionen sind falsch.' Was ist die richtige Antwort?",
          "optionen": [
            {
              "t": "Der Schüler hat etwas beobachtet. Aber: Rembrandt malte bewusst so, um Zartheit und Lichtwirkung zu zeigen. Es ist kein Fehler, sondern Absicht.",
              "ok": true
            },
            {
              "t": "Rembrandt war nicht gut im Zeichnen.",
              "ok": false,
              "warum": "Rembrandt war meisterhaft; der Stil war Wahl."
            },
            {
              "t": "Kunstgeschichte kennt keine falschen Proportionen.",
              "ok": false,
              "warum": "Doch, es gibt Konventionen. Aber Künstler brechen sie absichtsvoll."
            },
            {
              "t": "Das ist moderne Kunstkritik, damals sah man es anders.",
              "ok": false,
              "warum": "Damals verstand man auch schon: Stil ist Wahl."
            }
          ],
          "erklaerung": "Kunstgeschichte heißt: Verstehen, warum der Künstler so entschied, nicht nur sehen, wie es aussieht."
        }
      ]
    },
    {
      "id": "Kp2",
      "titel": "Farbe und Form in Balance",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Kandinsky, Über das Geistige in der Kunst (Farbe und Emotion); Farbenlehre (Itten, Goethe); Beispiele konstruiert",
      "lernziel": "Warum Farbe nicht nur schmückt, sondern bedeutet.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Rot ist nicht Rot",
          "absaetze": [
            "Ein helles Rot wirkt anders als ein dunkles Rot, ein reines Rot anders als ein grauiges. Und: Rot neben Blau wirkt anders als Rot neben Orange. Kandinsky verband Farben mit Gefühlen – Blau ist kalt, Rot ist warm – aber auch mit Tönen (Blau ist tief, Gelb ist hell).",
            "In Kunstunterricht lernt man: Farbe ist Werkzeug. Wer ein Gemälde macht und nicht über Farbe nachdenkt, macht nur Zufall."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Kombination wirkt wie?",
          "kategorien": [
            "Harmonisch/Beruhigend",
            "Spannungsvoll/Aufgeregt",
            "Kühl/Distanziert"
          ],
          "items": [
            {
              "t": "Pastellfarben nebeneinander, Blau mit Grün.",
              "k": 0
            },
            {
              "t": "Schwarz mit leuchtendem Neongelb.",
              "k": 1
            },
            {
              "t": "Viele Grautöne mit dezentem Rot.",
              "k": 2
            },
            {
              "t": "Orange und Rot nebeneinander in voller Sättigung.",
              "k": 1
            },
            {
              "t": "Himmelblau mit Weiß und leichtem Grün.",
              "k": 0
            }
          ],
          "hinweis": "Harmonie: ähnliche Farben, sanfte Übergänge. Spannung: komplementäre Farben. Kühle: Blau-Grau-Töne.",
          "erklaerung": "Achte darauf: Mit Farbe stellt der Künstler eine Frage an deine Emotion."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Schülerin malt ein Bild mit sieben verschiedenen Farben: 2 Rottöne, 2 Blautöne, 1 Gelb, 1 Grün, 1 Schwarz. Wie viele Farb-Paare (Kombinationen von zwei Farben) sind möglich?",
          "hinweis": "Kombinationen aus 7: C(7,2) = 7·6/2.",
          "felder": [
            {
              "label": "Verschiedene Farben",
              "einheit": "Farben",
              "loesung": 7,
              "tol": 0
            },
            {
              "label": "Mögliche Paarungen",
              "einheit": "Paare",
              "loesung": 21,
              "tol": 0
            }
          ],
          "erklaerung": "7 · 6 ÷ 2 = 21 Paare. Jede Paarung hat andere Wirkung."
        }
      ]
    },
    {
      "id": "Kp3",
      "titel": "Kunstgeschichte von Künstlerinnen erzählt",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Peez und feministischer Kunstgeschichte (Künstlerinnen-Kanon, Perspektive); Werke und Künstler benannt",
      "lernziel": "Warum Kunstgeschichte lange Frauen übersehen hat – und wie das wechselt.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum Rembrandt berühmt ist, Artemisia Gentileschi aber lange unbekannt",
          "absaetze": [
            "Kunstgeschichte war lange Männer-Geschichte. Frauen malten, aber ihre Werke wurden als ‚Handwerk' oder Ehemänner zugeschrieben. Artemisia Gentileschi war eine der besten Barock-Malerinnen – aber ihr Name steht seit 100 Jahren wieder in Kunstbüchern.",
            "Moderner Kunstunterricht erzählt anders: Welche Künstlerinnen kenne ich? Warum kenne ich sie nicht? Was hat das mit Macht und Geschichte zu tun?"
          ]
        },
        {
          "typ": "wahl",
          "frage": "Eine Kunstgeschichte kennt nur drei Kunstrichtungen (Mittelalter, Renaissance, Barock) und alle Künstler darin sind Männer. Welche Frage sollte man stellen?",
          "optionen": [
            {
              "t": "Welche Frauen waren auch Künstlerinnen, und warum sind sie nicht in dieser Geschichte erwähnt?",
              "ok": true
            },
            {
              "t": "Die Kunstgeschichte ist einfach vollständig.",
              "ok": false,
              "warum": "Nein, es ist eine Auswahl – und eine verzerrte."
            },
            {
              "t": "Frauen konnten damals nicht künstlerisch arbeiten.",
              "ok": false,
              "warum": "Viele konnten und taten es – aber ihre Werke wurden nicht anerkannt oder ihnen zugeordnet."
            },
            {
              "t": "Es ist nicht wichtig, das zu ändern.",
              "ok": false,
              "warum": "Es ist wichtig, Machtstrukturen zu verstehen."
            }
          ],
          "erklaerung": "Kunstgeschichte erzählen ist Machtfrage. Wer ist sichtbar, wer unsichtbar? Das ändert sich mit neuem Forschen."
        }
      ]
    },
    {
      "id": "Kp4",
      "titel": "Ein Kunstwerk entsteht: Entwurf statt Vollendung",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Peez und künstlerischem Prozess (Skizzen, Entwürfe, Rückmeldung, Überarbeitung); Prozess konstruiert",
      "lernziel": "Warum Skizzen und Fehlversuche Teil des Kunstmachens sind.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Skizze ist das Werk, nicht nur die Vorbereitung",
          "absaetze": [
            "Leonardo da Vinci hat tausende Skizzen hinterlassen, mehr als Gemälde. Sie zeigen: Kunstmachen ist Fragen stellen, Prüfen, Verwerfen, Neu-anfangen. Die ‚Vollendung' ist oft nur eine Variante, nicht das Ziel.",
            "Kunstunterricht, der nur auf das Resultat schaut, verstellt den Blick auf den Prozess. Es geht um: Versuch, Feedback, Überarbeitung."
          ]
        },
        {
          "typ": "text",
          "titel": "Ein Fallbeispiel",
          "absaetze": [
            "Jono (13 Jahre) zeichnet ein Porträt. Die Nase stimmt nicht. Die erste Reaktion ist: Wegwerfen. Die bessere Antwort ist: Warum stimmt sie nicht? (Zu groß? Falsche Position?) Üben. Wieder versuchen, und die zweite Fassung ist nicht perfekt, aber bewusster."
          ]
        }
      ]
    },
    {
      "id": "Kp5",
      "titel": "Kunstunterricht in heterogenen Klassen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Peez (Differenzierung im Kunstunterricht); Fähigkeiten sind vielfältig; Fallbeispiele konstruiert",
      "lernziel": "Warum Kunstunterricht alle einbezieht, nicht nur die ‚Talentierten'.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Nicht alle werden Künstler – aber alle sehen Kunstwerke",
          "absaetze": [
            "Kunstpädagogik ist nicht Ausbildung von Künstlern. Sie ist Ausbildung des ästhetischen Blicks, der Ausdrucksfähigkeit, der Kritik. Ein Kind, das nicht zeichnet, kann Kunstgeschichte verstehen und eigene Positionen einnehmen.",
            "Heterogenität ist normal: Manche haben feine Motorik, manche groß, manche zögern, manche sind schnell. Der Unterricht muss alle Wege erlauben."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Differenzierung ist gut?",
          "kategorien": [
            "Gut",
            "Nicht gut"
          ],
          "items": [
            {
              "t": "Alle arbeiten am gleichen Thema, aber: Diese Gruppe zeichnet mit Bleistift, jene mit Kohle.",
              "k": 0
            },
            {
              "t": "Ein Kind malt ein Kunstwerk, ein anderes schreibt eine Kunstgeschichte zu demselben Thema.",
              "k": 0
            },
            {
              "t": "Alle müssen gleich schön malen, sonst sind sie falsch.",
              "k": 1
            },
            {
              "t": "Ein Kind mit motorischen Schwierigkeiten benutzt große Papiere und dicke Stifte.",
              "k": 0
            },
            {
              "t": "Kunstunterricht ist nur für die Begabten; die anderen machen Handarbeit.",
              "k": 1
            }
          ],
          "hinweis": "Differenzierung in Kunst: Gleiche Ziele (Kreativität, Blick), verschiedene Wege (Technik, Material, Format).",
          "erklaerung": "Frage dich: Kann jedes Kind an der Kunstfrage arbeiten?"
        },
        {
          "typ": "wahl",
          "frage": "Eine Schülerin sagt: ‚Ich kann nicht zeichnen.' Was ist die richtige Antwort?",
          "optionen": [
            {
              "t": "‚Du kannst Kunstgeschichte verstehen, Farbe einsetzen, Kritik üben – das ist auch Kunst. Zeichnung ist eine Technik, die man übt, keine Gabe.'",
              "ok": true
            },
            {
              "t": "Du musst nur üben, dann klappt es.",
              "ok": false,
              "warum": "Das kann entmutigend klingen, wenn sie merkt, dass üben nicht reicht."
            },
            {
              "t": "Kunstunterricht ist nicht für dich.",
              "ok": false,
              "warum": "Das ist falsch. Kunst ist für alle."
            },
            {
              "t": "Talent ist alles, entweder du hast es oder nicht.",
              "ok": false,
              "warum": "Talent ist ein Teil, aber nicht alles."
            }
          ],
          "erklaerung": "Kunstfähigkeit ist vielfältig. Nicht alle malen – aber alle können künstlerisch denken."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Kp6",
      "titel": "Eine Kunstausstellung kuratieren (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Lehramt Gymnasien (Fach Kunst, Studienordnung 2023). Das Fach umfasst Kunstgeschichte, künstlerische Praxis und Kunstpädagogik.",
    "punkte": [
      "Im 1. Semester stehen Einführung Kunstgeschichte (5 LP, Vorlesung/Seminar) und künstlerische Grundlagen (5 LP, Praktikum/Projekt).",
      "Im 2. Semester folgen Kunstgeschichte vertieft (5 LP) und spezialisierte Projekte in Malerei, Grafik oder Skulptur.",
      "Kunstdidaktik steht ab Semester 3 mit direktem Praxis-Bezug zur Schule.",
      "Regelstudienzeit (Bachelor + Master Lehramt) beträgt zehn Semester.",
      "Das Fach hat rund 6.281 Studierende, etwa 82 % Frauen und 8 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. Im 1. Semester sind Kunstgeschichte und künstlerische Grundlagen 10 LP = 300 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Kunstgeschichte ist nicht Elite-Wissen.",
        "Jeder Mensch sieht täglich Bilder. Kunstgeschichte hilft, sie zu verstehen und zu kritisieren."
      ],
      [
        "Talent allein reicht nicht.",
        "Kunstmachen braucht Handwerk, Wissen, Mut und Ausdauer. Talent ist ein Teil."
      ],
      [
        "Die Kunst-Kanon ändert sich.",
        "Was als Kunstwerk gilt, ändert sich mit der Zeit. Feministisch, postkolonial, queer – neue Perspektiven öffnen neue Kunstgeschichten."
      ],
      [
        "Kunstunterricht bereichert andere Fächer.",
        "Ästhetik und Kreativität helfen in Mathematik, Naturwissenschaften, Sprachen. Es ist kein Zusatz."
      ],
      [
        "Abbruch: 9 % im Lehramt Kunst.",
        "DZHW schätzt für Kunstpädagogik-Programme (Jahrgang 2020, nur Deutsche)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Schulen (Klasse 5–12), Museen (Vermittlung, Kuratierung), Kunsthochschulen, freie künstlerische Arbeit (oft kombiniert mit Lehre).",
      "Spezialisierung: Zusatzqualifikationen in Kunstgeschichte, Kunsttherapie oder spezialisierten Kunstformen möglich.",
      "Stellen- und Gehaltszahl speziell für Kunstpädagogik nicht verfügbar. Beobachtung: Kunstlehrerstellen in Schulen sind begrenzt, freie Kunstarbeit braucht oft Nebenerwerb."
    ],
    "zahlen": [
      [
        "6.281",
        "Studierende der Kunstpädagogik (Wintersemester 2025/26)"
      ],
      [
        "82 %",
        "Frauenanteil (Statistisches Bundesamt)"
      ],
      [
        "10 LP",
        "künstlerische Grundlagen im 1. Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende, Wintersemester 2025/26); Peez, Einführung in die Kunstpädagogik (2022), Kohlhammer; Studienordnung Lehramt Gymnasien TU Dresden (2023)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "landschaftsarchitektur",
  "name": "Landschaftsarchitektur",
  "farbe": "#2e7d32",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M2 18c2-3 4-6 6-8 2 2 4 1 6 2s2 4 4 5 2-2 4-3 2 1 2 3h-22zM8 10l2-3 2 3M14 7l2-2 2 2M5 20h14v2H5v-2\"/>",
  "dozent": "Prof. Schönbauer",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Parks, Gärten und Freiräume entwerfen und bauen.",
  "arbeitsweise": {
    "titel": "Wie Landschaftsarchitektur arbeitet",
    "absaetze": [
      "Landschaftsarchitektur ist Freiraum-Design: Parks, Gärten, Plätze, Grünzüge. Sie verbindet Ökologie (Pflanzenauswahl, Biodiversität, Wasserhaushalt) mit Gestaltung (Formen, Material, Perspektive) und Nutzung (Erholung, Spielen, Bewegung). Im 1. Semester: Pflanzenkunde, Raumgestaltung, Projekte-Analyse, Plänzeichnen.",
      "Das Studium ist Hand- und Kopfwerk: Skizzieren, Modellbau, aber auch Fachstudium (Hortkultur, Bodenkunde, Regenwasser-Systeme).",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Pflanzen bestimmen und ihre Eignung prüfen.",
      "Raumproportionen und Perspektive verstehen.",
      "Flächen-Bilanzierung für Parks und Plätze.",
      "Nachhaltige Freiraum-Planung (z. B. Regenwasser, Biodiversität) (zäh).",
      "Entwurfszeichnungen und Pläne anfertigen."
    ],
    "fussnote": "Quellen: Landschaftsarchitektur-Lehrwerke; Pflanzen-Handbücher. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "La1",
      "titel": "Pflanzenauswahl und Standorte",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Pflanzengeographie-Prinzipien; Daten konstruiert",
      "lernziel": "Passende Pflanzen für Standort (Licht, Wasser, Boden) auswählen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Pflanze an ihren Platz",
          "absaetze": [
            "Ein Baum braucht Licht, Wasser, durchwurzelbaren Boden. Ein Baum unter einer Fassade mit nur 2 Stunden Sonne wird nicht alt. Eine Pflanze in gestautem Wasser fault. Der Landschaftsarchitekt kennt Standort und Stresstoleranz: Was verträgt Streusalz? Was hält Hitze aus? Was ist trittfest?",
            "Pflanzen-Listenanforderungen je Standort: Halbschatten + trocken → andere Arten als Halbschatten + nass."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Pflanze passt zu welchem Standort?",
          "kategorien": [
            "Lichter Platz, trocken",
            "Schattiger Platz, feucht",
            "Halbschatten, normal"
          ],
          "items": [
            {
              "t": "Birke, Lärche",
              "k": 0
            },
            {
              "t": "Erle, Eberesche",
              "k": 1
            },
            {
              "t": "Buche, Esche",
              "k": 2
            },
            {
              "t": "Kiefer in der Sonne",
              "k": 0
            },
            {
              "t": "Efeu im Schatten, bodendeckend",
              "k": 1
            }
          ],
          "hinweis": "Licht und Feuchte bestimmen Auswahl. Trockenheit = Birke/Kiefer. Nässe = Erle. Mittel = Buche.",
          "erklaerung": "Frage: Wie viel Licht kommt, wie ist der Wasserhaushalt?"
        },
        {
          "typ": "rechnen",
          "frage": "Ein Park hat 10.000 m² Fläche. Davon 6.000 m² offene Wiese (Licht, trocken), 2.000 m² Halbschatten unter großen Bäumen (normal feuchtig), 2.000 m² reiner Schatten (am Bach, nass). Wie viel Prozent je Standort-Typ?",
          "hinweis": "6.000 : 10.000 = 60%. 2.000 : 10.000 = 20%. 2.000 : 10.000 = 20%.",
          "felder": [
            {
              "label": "Offene Fläche (%)",
              "einheit": "%",
              "loesung": 60,
              "tol": 0
            },
            {
              "label": "Halbschatten (%)",
              "einheit": "%",
              "loesung": 20,
              "tol": 0
            },
            {
              "label": "Schatten (%)",
              "einheit": "%",
              "loesung": 20,
              "tol": 0
            }
          ],
          "erklaerung": "Wiese 60 %, Halb­schatten 20 %, Schatten 20 %. Jede Zone braucht andere Pflanzen."
        }
      ]
    },
    {
      "id": "La2",
      "titel": "Raumproportion und Perspektive",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Raum-Gestaltungs-Prinzipien; Entwürfe konstruiert",
      "lernziel": "Platz- und Park-Größen gestalten und Blicklinien lenken.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Größe des Platzes",
          "absaetze": [
            "Ein Platz soll einen menschlichen Maßstab haben. Ein Platz von 10 m × 10 m fühlt sich intim, ein Platz von 100 m × 100 m wirkt monumental und leer. Ein Platz 30–50 m × 50–80 m erlaubt Nutzung und dennoch Raum-Wahrnehmung.",
            "Blicklinien sind zentral: Ein Baum am Platz-Ende lenkt den Blick, gibt Ziel und Ruhe. Flache Perspektive (alles offen) wirkt chaotisch; Tiefenstaffelung (vorn Raum, hinten Kulisse) wirkt beruhigend."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein rechteckiger Platz 50 m × 80 m. Ein zentraler Baum in der Mitte wird gepflanzt. Blicklinien zu Baum: von welchen Ecken (Nord, Süd, Ost, West)? Welche Entfernung zum Baum von einer Ecke (Pythagoras)?",
          "hinweis": "Baum Mitte: (25, 40). Ecke (0, 0) → Distanz √(25² + 40²) = √(625 + 1600) = √2225 ≈ 47 m.",
          "felder": [
            {
              "label": "Blick-Ecken (Anzahl)",
              "einheit": "Stück",
              "loesung": 4,
              "tol": 0
            },
            {
              "label": "Entfernung Baum–Ecke (m)",
              "einheit": "m",
              "loesung": 47.2,
              "tol": 0.5
            }
          ],
          "erklaerung": "Vier Ecken, jeweils rund 47 m zum zentralen Baum."
        }
      ]
    },
    {
      "id": "La3",
      "titel": "Flächenbedarfe und Ausstattung",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Park-Planungs-Faustregel; Daten konstruiert",
      "lernziel": "Park mit Bereichen (Spielplatz, Wiese, Gehölz) und Ausstattung planen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Was in den Park?",
          "absaetze": [
            "Ein Park braucht verschiedene Bereiche: Wiese zum Spiel und Ruhe (mindestens 50 % der Fläche), Baum- und Strauchgruppen für Schatten und Schutz (25–30 %), Gehwege zum Spazieren (5–10 %), Spielplatz (falls für Kinder: mindestens 400 m²), Bänke, Mülleimer, eventuell WC.",
            "Faustregel: Ein Park unter 5 ha braucht wenig, ein Park über 20 ha kann spezialisierte Bereiche (Hund, Sport, Naturschutz) haben."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Park 3 ha (30.000 m²): 60 % Wiese, 25 % Gehölz, 10 % Gehwege, 5 % Ausstattung (Spielplatz, Pavillons). Wie viel m² je Kategorie?",
          "hinweis": "Wiese: 30.000 × 0,6 = 18.000. Gehölz: 30.000 × 0,25 = 7.500. Gehwege: 30.000 × 0,10 = 3.000. Ausstattung: 30.000 × 0,05 = 1.500.",
          "felder": [
            {
              "label": "Wiese (m²)",
              "einheit": "m²",
              "loesung": 18000,
              "tol": 0
            },
            {
              "label": "Gehölz (m²)",
              "einheit": "m²",
              "loesung": 7500,
              "tol": 0
            },
            {
              "label": "Gehwege (m²)",
              "einheit": "m²",
              "loesung": 3000,
              "tol": 0
            }
          ],
          "erklaerung": "60 × 300 = 18.000 m² Wiese, 7.500 m² Gehölz, 3.000 m² Gehwege, 1.500 m² Ausstattung."
        },
        {
          "typ": "wahl",
          "frage": "Warum sind Baumgruppen (nicht Einzelbäume) wichtiger für kleine Parks?",
          "optionen": [
            {
              "t": "Weil Gruppen Raum und Tiefenwirkung geben, Windschutz bieten und ökologisch besser sind (Nistplätze, Futterangebot, Bodenschutz als Gruppe).",
              "ok": true
            },
            {
              "t": "Weil mehrere Bäume billiger pro m² Holz sind.",
              "ok": false,
              "warum": "Das ist falsch; eine Gruppe kostet mehr."
            },
            {
              "t": "Weil Einzelbäume unbequem zu warten sind.",
              "ok": false,
              "warum": "Wartung ist nicht der Design-Grund."
            },
            {
              "t": "Weil Bäume im Raum eine Kulisse brauchen.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil Gruppen Raum und Tiefenwirkung geben, Windschutz bieten und ökologisch besser sind (Nistplätze, Futterangebot, Bodenschutz als Gruppe)."
            }
          ],
          "erklaerung": "Eine Baumgruppe hat Wirkung: räumlich, ökologisch, und bietet Raum-Tiefe."
        }
      ]
    },
    {
      "id": "La4",
      "titel": "Nachhaltige Freiraum-Planung mit Wasser und Biodiversität",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Nachhaltigkeits-Prinzipien (Station 4 anspruchsvoll).",
      "lernziel": "Regenwasser-Systeme, Bodenschutz und Biotop-Vernetzung integrieren.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Regenwasser speichern, nicht ableiten",
          "absaetze": [
            "Ein Regen fällt auf Fläche. Früher: alles in die Kanalisation. Heute: Regenwasser speichern für Bewässerung, in Bodenvegetation einfiltrieren, in Becken sammeln. Das spart Trinkwasser, schützt vor Hochwasser und hilft Pflanzen.",
            "Dazu: Bodenschutz (nicht verdichten, nicht versiegeln), Blütenreichtum für Bestäuber, Totholz für Insekten, Stille für Vögel."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was hilft Biodiversität in Parks?",
          "kategorien": [
            "Hilft",
            "Schadet oder neutral"
          ],
          "items": [
            {
              "t": "Verschiedene Baum- und Straucharten mit unterschiedlichen Blütezeiten",
              "k": 0
            },
            {
              "t": "Rasen-Monokultur mit Herbiziden",
              "k": 1
            },
            {
              "t": "Totholz-Haufen und liegende Bäume",
              "k": 0
            },
            {
              "t": "Stille Zonen ohne Wege",
              "k": 0
            },
            {
              "t": "Regelmäßiger Schnitt aller Strukturen",
              "k": 1
            },
            {
              "t": "Wildblumen-Wiese mit Magerrasen",
              "k": 0
            }
          ],
          "hinweis": "Diversität, Struktur-Vielfalt, Wildnis-Bereiche helfen. Monokultur und intensive Pflege schaden.",
          "erklaerung": "Frage: Was bietet Unterschlupf, Futter, Ruhe?"
        },
        {
          "typ": "rechnen",
          "frage": "Park 2 ha mit Regenwasser-Rückhalt: 1 ha versiegelt (Platz, Wege), 1 ha bepflanzt. Regen 100 mm: Wasser 1 ha × 100 mm = 1.000 m³ Regenwasser, aber 70 % versickert (gute Durchlässigkeit). Wie viel verbleibt zur Ableitung?",
          "hinweis": "1 ha = 10.000 m²; 10.000 m² × 0,1 m = 1.000 m³. 1.000 m³ × 0,3 = 300 m³, der Rest versickert ins Grundwasser.",
          "felder": [
            {
              "label": "Regenwasser gesamt (m³)",
              "einheit": "m³",
              "loesung": 1000,
              "tol": 0
            },
            {
              "label": "Davon versickert (%)",
              "einheit": "%",
              "loesung": 70,
              "tol": 0
            },
            {
              "label": "Zur Ableitung nötig (m³)",
              "einheit": "m³",
              "loesung": 300,
              "tol": 0
            }
          ],
          "erklaerung": "1.000 m³ Regen, 700 m³ versickern, nur 300 m³ müssen abgeleitet werden. Das entlastet die Kanalisation."
        }
      ]
    },
    {
      "id": "La5",
      "titel": "Entwurf und Material",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Design-Praxis; Skizzen und Material-Auswahl konstruiert",
      "lernziel": "Freiraum-Entwurf zeichnen und Material-Eigenschaften auswählen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Skizze und Plan",
          "absaetze": [
            "Ein Entwurf beginnt mit Skizzen: Raum spüren, Ideen festhalten. Dann folgt der Generalplan (Maßstab 1:200, 1:100): Bäume, Wege, Bänke, Beleuchtung genau positioniert. Material-Auswahl folgt: Gehwege aus Granitpflaster (teuer, dauerhaft) oder Asphalt (billig, braucht Instandhaltung)? Bänke aus Holz (warm, aber Verwitterung) oder Stahl (robust, aber kalt)?",
            "Der Entwurf zeigt auch Perspektive-Skizzen: Wie sieht es von der Bank aus? Welchen Blick hat man?"
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne Material und Eigenschaften zu.",
          "paare": [
            {
              "links": "Granitpflaster",
              "rechts": "Teuer, dauerhaft (50+ Jahre), rutschig bei Nässe"
            },
            {
              "links": "Asphalt",
              "rechts": "Billig, braucht Erhalt alle 20 Jahre, warm im Sommer"
            },
            {
              "links": "Holzdecks",
              "rechts": "Warm, natürlich, braucht Behandlung, Lebensdauer 15–25 Jahre"
            },
            {
              "links": "Gehölz (Baum)",
              "rechts": "Langlebig (50–150 Jahre), Wartung nötig, Raum-Effekt"
            }
          ],
          "erklaerung": "Jedes Material hat Kosten und Lebensdauer."
        },
        {
          "typ": "rechnen",
          "frage": "Park-Gehwege 500 m Länge, 2,5 m Breite. Granitpflaster 80 Euro/m² (Material + Einbau), Lebensdauer 50 Jahre. Asphalt 25 Euro/m², Erneuerung alle 20 Jahre. Kosten je Jahrzehnt Granitpflaster?",
          "hinweis": "Fläche 500 × 2,5 = 1.250 m². Granit 1.250 × 80 = 100.000 Euro auf 50 Jahre. Pro 10 Jahre: 100.000 : 5 = 20.000 Euro.",
          "felder": [
            {
              "label": "Gehweg-Fläche (m²)",
              "einheit": "m²",
              "loesung": 1250,
              "tol": 0
            },
            {
              "label": "Kosten Granit je 10 Jahre (€)",
              "einheit": "€",
              "loesung": 20000,
              "tol": 0
            }
          ],
          "erklaerung": "1.250 m² × 80 €/m² = 100.000 € auf 50 Jahre = 20.000 € pro Jahrzehnt. Asphalt: 1.250 × 25 = 31.250, alle 20 Jahre = 15.625 €/Jahrzehnt."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "La6",
      "titel": "Denkmalschutz und historische Gärten (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Universität, Bachelor Landschaftsarchitektur (2025). Das Programm verbindet Entwurf, Ökologie und Hortologie; Studienbeginn im Wintersemester.",
    "punkte": [
      "Im 1. Semester stehen: Einführung Landschaftsarchitektur (5 LP), Pflanzenbestimmung und Hortologie (5 LP), Entwurf Grundlagen (5 LP), Zeichnen/CAD (4 LP). Summe: 19 LP.",
      "Exkursionen zu Parks und Gärten sind Pflicht.",
      "Im 2.–6. Semester: Spezialisierte Entwürfe (Stadt, Land, Rehabilitation), Baumanagement, Biodiversität-Planung. Regelstudienzeit: 6 Semester.",
      "Praktika bei Landschafts-Büros oder Parks sind Standard.",
      "Das Fach hat rund 5.130 Studierende, etwa 60 % Frauen und 8 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. 19 LP im 1. Semester = 570 Stunden, je Woche etwa 14 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Skizzieren ist nicht optional.",
        "Entwurfsideen funktionieren nur, wenn sie gezeichnet und diskutiert werden."
      ],
      [
        "Pflanzen-Realität ist nicht Entwurf.",
        "Ein Baum braucht 20 Jahre zum Wachsen; die schöne Perspektive-Skizze ist erst in 20 Jahren da."
      ],
      [
        "Nachhaltigkeitsideen sind teuer oder konfliktreich.",
        "Regenwasser-Rückhalt spart Kanal, aber ein Becken braucht Raum und pflege."
      ],
      [
        "Handwerk und Entwurf zusammen.",
        "Gut aussehen reicht nicht; es muss gebaut werden können, haltbar sein, gepflegt werden."
      ],
      [
        "Abbruch: Schätzung Technik 15–20 %.",
        "DZHW schätzt für Ingenieur-Bachelor 15–20 % ohne Abschluss (Absolventenjahrgang 2020)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Landschafts-Büros (Entwurf, Planung), Städtische Grünflächenämter, Naturschutzverbände, Tourismus-Entwicklung, Forschung (Vegetationsökologie, Klimaanpassung).",
      "Landschaftsarchitekt im Büro, Park-Manager in der Stadt, Planer in Naturschutzgebieten.",
      "Stellen- und Gehaltszahlen nur für breite Ingenieur-Gruppen."
    ],
    "zahlen": [
      [
        "5.130",
        "Studierende der Landschaftsarchitektur (Wintersemester 2025/26)"
      ],
      [
        "19",
        "Leistungspunkte im 1. Semester"
      ],
      [
        "6",
        "Semester Regelstudienzeit"
      ]
    ],
    "zahlenQuelle": "Quellen: Landschaftsarchitektur-Lehrwerke; Pflanzen-Handbücher; Nachhaltigkeits-Standards; Statistisches Bundesamt (Studierende); DZHW Brief 05/2022 (Abbruch)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "luftraumfahrt",
  "name": "Luft- und Raumfahrttechnik",
  "farbe": "#6b4c8a",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2l8 6v2l-8 1-8-1v-2l8-6z\"/><path d=\"M4 10h16v2H4z\"/><circle cx=\"6\" cy=\"16\" r=\"1.5\" fill=\"currentColor\"/><circle cx=\"18\" cy=\"16\" r=\"1.5\" fill=\"currentColor\"/>",
  "dozent": "Prof. Dr. John D. Anderson",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Zahlenbeispiele konstruiert, Werte nachgerechnet.",
  "kurz": "Flugzeuge und Raketen durch die Luft und ins All.",
  "arbeitsweise": {
    "titel": "Wie Luft- und Raumfahrttechnik arbeitet",
    "absaetze": [
      "Luft- und Raumfahrttechnik verbindet Aerodynamik (Auftrieb, Widerstand), Thermodynamik (Triebwerk), Strukturmechanik (Leichtbau) und Bahnmechanik (Orbits). Ein Flugzeug muss leicht und stabil sein; eine Rakete muss extrem viel Treibstoff-Energie umsetzen. Im Studium rechnet man Fluggeschwindigkeiten, Schubkräfte, Bahnenergie und Strukturlasten.",
      "Die Aufgaben dieser Seite zeigen Auftrieb und Widerstand, Triebwerk-Schub, Raketengleichung und Bahnmechanik (Orbits).",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Auftrieb und Widerstand: Warum fliegen Flugzeuge?",
      "Triebwerk und Schub: Turbinen-Effizienz und Brennkammer-Temperatur.",
      "Die Raketengleichung von Tsiolkovsky: Wie schnell muss eine Rakete sein?",
      "Bahnmechanik: Orbits und Bahngeschwindigkeit.",
      "Leichtbau und Materialien: Titan, Composites, wie stark muss es sein?"
    ],
    "fussnote": "Quellen: Studienordnung Diplom Maschinenbau (Luft- und Raumfahrttechnik-Profil), TU Dresden (2026); Anderson, Introduction to Flight (McGraw-Hill, 2021), Kap. 1–5 (Grundlagen, Aerodynamik, Triebwerk); Sutton & Biblarz, Rocket Propulsion Elements (Wiley, 9. Aufl. 2017). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Lu1",
      "titel": "Auftrieb und Widerstand: Warum fliegen Flugzeuge?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Anderson, Introduction to Flight, Kap. 2–3 (Aerodynamik, Auftrieb, Widerstand); Zahlen konstruiert",
      "lernziel": "Verstehen, wie Flügel Auftrieb erzeugen und wie Widerstand bremst.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Dynamischer Auftrieb durch Druckverteilung",
          "absaetze": [
            "Ein Flügel ist oben gewölbt, unten flach. Die Luft strömt um den Flügel und wird oben schneller, unten langsamer (Bernoulli-Effekt). Schnellere Luft = niedrigerer Druck. Der Druckunterschied ergibt Auftrieb L = 0,5 · ρ · v² · A · cL (ρ Luftdichte 1,2 kg/m³, v Fluggeschwindigkeit, A Flügelfläche, cL Auftriebsbeiwert ≈ 1 bei normalem Flug). Der Widerstand D = 0,5 · ρ · v² · A · cD (cD Widerstandsbeiwert ≈ 0,05 bei gutem Profil).",
            "Je schneller oder je größer die Flügel, desto mehr Auftrieb. Ein Hubschrauber-Rotor hat lange Blätter, weil er sich vergleichsweise langsam dreht. Ein schnelles Flugzeug kommt mit kleineren Flügeln aus."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Flugzeug (Masse 50.000 kg, Flügelfläche 150 m², cL = 0,8) fliegt mit 200 m/s. ρ = 1,2 kg/m³. Wie groß ist der Auftrieb L? Der Flugzustand braucht L = m · g ≈ 50.000 · 10 = 500.000 N zum Halten. Reicht das aus? Wie groß ist der Widerstand D (cD = 0,05)?",
          "hinweis": "L = 0,5 · 1,2 · 200² · 150 · 0,8. D = 0,5 · 1,2 · 200² · 150 · 0,05.",
          "felder": [
            {
              "label": "Auftrieb",
              "einheit": "MN",
              "loesung": 2.88,
              "tol": 0.1
            },
            {
              "label": "Gewicht",
              "einheit": "MN",
              "loesung": 0.5,
              "tol": 0
            },
            {
              "label": "Widerstand",
              "einheit": "MN",
              "loesung": 0.18,
              "tol": 0.05
            }
          ],
          "erklaerung": "L = 0,5 · 1,2 · 40.000 · 150 · 0,8 = 2,88 MN. Das ist über 5× das Gewicht (0,5 MN) – das Flugzeug würde schnell klettern. D ≈ 0,18 MN. Das Triebwerk muss den Widerstand überwinden (nicht den Auftrieb, der ist kostenlos bei Flug)."
        },
        {
          "typ": "rechnen",
          "frage": "Das Flugzeug (Gewicht 500.000 N, Flügelfläche 150 m², ρ = 1,2 kg/m³) fliegt im Landeanflug mit 70 m/s. Welchen Auftriebsbeiwert cL braucht es, damit der Auftrieb dem Gewicht entspricht? Mit ausgefahrenen Klappen sind höchstens cL = 2,0 möglich. Wie langsam darf es dann höchstens fliegen (Mindestgeschwindigkeit)?",
          "hinweis": "L = 0,5 · ρ · v² · A · cL muss 500.000 N sein. Erst cL bei 70 m/s, dann v = √(L : (0,5 · ρ · A · cL)) mit cL = 2,0.",
          "felder": [
            {
              "label": "cL bei 70 m/s",
              "einheit": "−",
              "loesung": 1.13,
              "tol": 0.03
            },
            {
              "label": "Mindestgeschwindigkeit mit cL = 2,0",
              "einheit": "m/s",
              "loesung": 52.7,
              "tol": 1
            }
          ],
          "erklaerung": "Bei 70 m/s: 0,5 · 1,2 · 4.900 · 150 = 441.000 N bei cL = 1. Also cL = 500.000 : 441.000 ≈ 1,13. Das geht nur mit Klappen. Mindestgeschwindigkeit: v = √(500.000 : (0,5 · 1,2 · 150 · 2,0)) = √2.778 ≈ 52,7 m/s (190 km/h). Fliegt das Flugzeug langsamer, reicht der Auftrieb nicht mehr: Die Strömung reißt ab (Überziehen, englisch Stall)."
        },
        {
          "typ": "wahl",
          "frage": "Warum kann ein Hubschrauber auf der Stelle fliegen (Geschwindigkeit 0), ein Flugzeug aber nicht?",
          "optionen": [
            {
              "t": "Weil die Rotorblätter eines Hubschraubers selbst wie drehende Flügel durch die Luft laufen und so Auftrieb erzeugen, auch wenn der Hubschrauber am Ort steht. Ein Flugzeug braucht Vorwärtsflug für Auftrieb. Bei v = 0 ist L = 0, das Flugzeug fällt.",
              "ok": true
            },
            {
              "t": "Weil Hubschrauber leichter als Luft sind.",
              "ok": false,
              "warum": "Nein, ein Hubschrauber ist deutlich schwerer als Luft."
            },
            {
              "t": "Weil Hubschrauber langsamer fliegen.",
              "ok": false,
              "warum": "Das ist nicht der Grund; die Rotorblätter bewegen sich schnell."
            },
            {
              "t": "Weil Hubschrauber mehr Gewicht tragen.",
              "ok": false,
              "warum": "Das erklärt das Schweben nicht; auch ein schwerer Hubschrauber kann schweben."
            }
          ],
          "erklaerung": "Ein Hubschrauber-Rotor ist wie ein Flügel, der sich schnell dreht (z. B. 400 U/min). Die Spitze des Rotors fliegt mit hoher Geschwindigkeit (Radius · Winkelgeschwindigkeit). Das erzeugt Auftrieb, auch wenn der Hubschrauber steht. Ein Flugzeug-Flügel bewegt sich mit dem Rumpf (Vorwärtsflug). Ohne Vorwärtsflug = keine Luft über dem Flügel = kein Auftrieb = Absturz."
        }
      ]
    },
    {
      "id": "Lu2",
      "titel": "Triebwerk-Schub: Turbinen und Verbrennungskammer",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Anderson, Introduction to Flight, Kap. 4 (Propulsion, Jet Engines); Zahlen konstruiert",
      "lernziel": "Verstehen, wie ein Flugzeugtriebwerk Schub erzeugt.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Luft rein, heiße Gase raus",
          "absaetze": [
            "Ein Triebwerk (Jet Engine) nimmt Luft auf, komprimiert sie (Verdichter), vermischt sie mit Treibstoff und zündet (Brennkammer), dann strömen heiße Gase mit hoher Geschwindigkeit aus (Düse). Der Schub ist F = ṁ · v_exit (ṁ Massenstrom Luft, v_exit Ausgangsgeschwindigkeit). Ein modernes High-Bypass-Turbofan hat zwei Reihen: Eine Turbine hinter der Brennkammer treibt den Verdichter und einen großen Lüfter (bypass fan) an. Der Lüfter leitet die meiste Luft um die Brennkammer herum; nur ein kleiner Teil geht durch den Kern. Das erhöht die Effizienz.",
            "Die Temperatur in der Brennkammer ist über 1500 K. Moderne Schaufeln sind aus Nickel-Superlegierungen und brauchen Kühlluft, damit sie nicht schmelzen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Turbofan mit 150.000 kg/h Luftmassenstrom insgesamt. 80 % ist bypass (um die Brennkammer), 20 % ist core (Verbrennung). Die Ausgangsgeschwindigkeit der bypass-Luft ist 300 m/s, die core-Luft ist 600 m/s. Wie groß ist der Schub F = ṁ · v?",
          "hinweis": "F = ṁ_bypass · v_bypass + ṁ_core · v_core. ṁ_bypass = 150.000 · 0,8 : 3600. ṁ_core = 150.000 · 0,2 : 3600.",
          "felder": [
            {
              "label": "Bypass-Massenstrom",
              "einheit": "kg/s",
              "loesung": 33.3,
              "tol": 0.5
            },
            {
              "label": "Core-Massenstrom",
              "einheit": "kg/s",
              "loesung": 8.33,
              "tol": 0.2
            },
            {
              "label": "Gesamtschub",
              "einheit": "kN",
              "loesung": 15.0,
              "tol": 0.3
            }
          ],
          "erklaerung": "ṁ_bypass = 150.000 · 0,8 : 3600 ≈ 33,3 kg/s. ṁ_core = 150.000 · 0,2 : 3600 ≈ 8,33 kg/s. F = 33,3 · 300 + 8,33 · 600 = 9.990 + 5.000 ≈ 15 kN. (Vereinfacht, für ein Triebwerk im Stand. Im Flug zählt der Unterschied zwischen Ausströmgeschwindigkeit und Fluggeschwindigkeit.)"
        },
        {
          "typ": "rechnen",
          "frage": "Schub entsteht als Rückstoß: F = ṁ · v. Triebwerk 1 stößt 50.000 kg/h Luft mit 400 m/s aus. Triebwerk 2 (moderner Turbofan) stößt 100.000 kg/h mit 350 m/s aus. Welchen Schub hat jedes, und welches ist stärker?",
          "hinweis": "F = ṁ · v. 50.000 : 3600 · 400. 100.000 : 3600 · 350.",
          "felder": [
            {
              "label": "Triebwerk 1",
              "einheit": "kN",
              "loesung": 5.56,
              "tol": 0.2
            },
            {
              "label": "Triebwerk 2",
              "einheit": "kN",
              "loesung": 9.72,
              "tol": 0.3
            }
          ],
          "erklaerung": "F₁ = 50.000 : 3600 · 400 ≈ 5,56 kN. F₂ = 100.000 : 3600 · 350 ≈ 9,72 kN. Triebwerk 2 ist fast doppelt so stark, weil 2× Massenstrom trotz niedrigerer Geschwindigkeit. Der Kompromiss: viel langsame Luft oder wenig schnelle Luft; langsamere Luft ist im Flug meist effizienter."
        }
      ]
    },
    {
      "id": "Lu3",
      "titel": "Die Raketengleichung von Tsiolkovsky",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Sutton & Biblarz, Rocket Propulsion Elements, Kap. 2 (Rocket Performance); Zahlen konstruiert",
      "lernziel": "Verstehen, wie viel Treibstoff eine Rakete braucht, um die Fluchtgeschwindigkeit zu erreichen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jede Rakete ist ein Rückstoß-System",
          "absaetze": [
            "Eine Rakete wirft Treibstoff hinten heraus und wird von der Reaktion nach vorne beschleunigt. Je schneller der Ausstoß und je mehr Treibstoff, desto schneller die Rakete. Die Tsiolkovsky-Gleichung ist v_final = v_exhaust · ln(m_initial : m_final), wobei m_initial die Startmasse (Rakete + Treibstoff) und m_final die Endmasse (nur Rakete) ist. Der Logarithmus zeigt: Jede Verdopplung des Massenverhältnisses bringt nur den gleichen Zuwachs von v_exhaust · ln 2; dafür braucht man aber immer mehr Treibstoff.",
            "Die Fluchtgeschwindigkeit aus der Erde ist etwa 11,2 km/s. Eine einstufige Rakete schafft das in der Praxis nicht – deshalb Mehrstufigkeit: Erste Stufe steigt und fällt ab, zweite Stufe zündet und steigt weiter. Jede Stufe ist optimiert."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Rakete (Startmasse 100 Tonnen Treibstoff + 1 Tonne Kapsel = 101 Tonnen) mit Ausstoßgeschwindigkeit 3 km/s. Nach dem Abbrennen: 1 Tonne Rest. Welche Endgeschwindigkeit (Tsiolkovsky-Gleichung v = v_e · ln(m_i : m_f))?",
          "hinweis": "v = 3000 m/s · ln(101 : 1) = 3000 · ln(101) ≈ 3000 · 4,615.",
          "felder": [
            {
              "label": "Endgeschwindigkeit",
              "einheit": "km/s",
              "loesung": 13.8,
              "tol": 0.3
            }
          ],
          "erklaerung": "v = 3000 · ln(101) ≈ 3000 · 4,615 ≈ 13.845 m/s ≈ 13,8 km/s. Das wäre in dieser Idealrechnung mehr als die Fluchtgeschwindigkeit (11,2 km/s). Aber: Schwerkraft und Luftwiderstand kosten beim Start viel Geschwindigkeit, und eine Rakete, die zu 99 % aus Treibstoff besteht, lässt sich nicht bauen. Der Tank und die Triebwerke wiegen selbst viel."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Rakete mit chemischem Triebwerk (v_e = 4,5 km/s, real mit Verlusten ≈ 3,5 km/s effektiv). Ziel: 10 km/s Endgeschwindigkeit (für Mondmission). Wie viel Massenverhältnis m_i : m_f braucht das (v = v_e · ln(m_i : m_f))?",
          "hinweis": "10.000 = 3500 · ln(m_i : m_f). ln(m_i : m_f) = 10.000 : 3500. m_i : m_f = e^2.857.",
          "felder": [
            {
              "label": "Massenverhältnis",
              "einheit": "−",
              "loesung": 17.4,
              "tol": 0.5
            }
          ],
          "erklaerung": "ln(m_i : m_f) = 10.000 : 3500 ≈ 2,857. e^2,857 ≈ 17,4. Das heißt: Der Treibstoff ist 16,4 Teile, die Kapsel + Struktur ist 1 Teil. Das ist das Problem von Raketen: 94 % ist Treibstoff! So ein Massenverhältnis ist mit einer einzigen Stufe kaum zu bauen. Deshalb Mehrstufigkeit: Leere Tanks werden abgeworfen, und jede Stufe braucht nur ein kleineres Massenverhältnis."
        }
      ]
    },
    {
      "id": "Lu4",
      "titel": "Bahnmechanik: Orbits und Bahngeschwindigkeit",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Anderson, Introduction to Flight, Kap. 10 (Spaceflight); Zahlen konstruiert",
      "lernziel": "Verstehen, wie Satelliten in Orbits bleiben und wie schnell sie sein müssen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Schwerkraft und Bahngeschwindigkeit im Gleichgewicht",
          "absaetze": [
            "Ein Satellit im Orbit fällt ständig zur Erde, aber er ist seitlich so schnell, dass er die Erde dabei immer verfehlt (vereinfacht). Die Bahngeschwindigkeit ist v_orbit = √(GM : r), wobei G die Gravitationskonstante, M die Erdmasse und r der Orbit-Radius (Erde + Höhe) ist.",
            "Ein niedriger Orbit (z. B. 400 km, wie ISS) braucht v ≈ 7,7 km/s und eine Umlaufzeit von 90 Minuten. Ein Geostationärer Orbit (36.000 km, Synchron mit Erddrehung) braucht v ≈ 3,07 km/s und 24-Stunden Umlauf."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "ISS in 400 km Höhe über der Erde (Erde-Radius 6.371 km, also r = 6.771 km). Bahngeschwindigkeit v = √(GM : r). GM ≈ 3,986 · 10^14 m³/s². Wie groß ist die Bahngeschwindigkeit? Wie lange dauert eine Umdrehung (Umfang = 2π · r)?",
          "hinweis": "v = √(3,986 · 10^14 : 6.771.000). Umfang = 2π · 6.771.000. Umlaufzeit T = Umfang : v.",
          "felder": [
            {
              "label": "Bahngeschwindigkeit ISS",
              "einheit": "km/s",
              "loesung": 7.68,
              "tol": 0.1
            },
            {
              "label": "Umlaufzeit",
              "einheit": "Minuten",
              "loesung": 92,
              "tol": 2
            }
          ],
          "erklaerung": "v = √(3,986 · 10^14 : 6,771 · 10^6) ≈ √(5,88 · 10^7) ≈ 7,67 km/s. Umfang ≈ 42,6 · 10^6 m. T ≈ 42,6 · 10^6 : 7.670 ≈ 5.550 s ≈ 92,5 Minuten. Die ISS umkreist die Erde alle 90 Minuten."
        },
        {
          "typ": "wahl",
          "frage": "Warum braucht ein Satellit im geostationären Orbit (36.000 km) 24 Stunden für eine Umrundung, ein Satellit im niedrigen Orbit (400 km) aber nur 90 Minuten?",
          "optionen": [
            {
              "t": "Weil der Weg länger ist und die Bahngeschwindigkeit mit größerem Radius abnimmt (v ∝ 1/√r). Der geostationäre Orbit ist so gewählt, dass die 24-Stunden-Umlaufzeit zur Erddrehung passt.",
              "ok": true
            },
            {
              "t": "Weil sich die Erde in der Höhe langsamer dreht.",
              "ok": false,
              "warum": "Nein, die Erde dreht sich für alle Orbits gleich; die Umlaufzeit hängt vom Orbit ab."
            },
            {
              "t": "Weil im All keine Schwerkraft wirkt.",
              "ok": false,
              "warum": "Doch, auch in 36.000 km Höhe wirkt sie noch, nur schwächer; sie hält den Satelliten auf der Bahn."
            }
          ],
          "erklaerung": "v_orbit = √(GM:r). Mit höherem r wird v kleiner. Der Umfang wird größer (2πr). T = Umfang : v. Bei geostationär: Erdradius + 35.786 km (nicht 36.000 km, aber nah). T = 24 h ist die Definition – exakt synchron mit der Erddrehung. Der Satellit bleibt über dem gleichen Punkt auf der Erde."
        }
      ]
    },
    {
      "id": "Lu5",
      "titel": "Leichtbau: Titan, Composites, und wie stark muss es sein?",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Anderson, Introduction to Flight, Kap. 7 (Structures); Zahlen konstruiert",
      "lernziel": "Verstehen, warum Leichtbau essentiell ist und welche Materialien funktionieren.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jedes Kilogramm zählt",
          "absaetze": [
            "Ein Flugzeug muss leicht sein: Ein schwereres Flugzeug braucht mehr Auftrieb, mehr Triebwerk-Schub, mehr Treibstoff. Das schaukelt sich wie ein Schneeballeffekt auf. Deshalb nutzt man Leichtmaterialien: Aluminium (ρ ≈ 2,7 g/cm³), Titan (ρ ≈ 4,5 g/cm³, aber stärker), Composites (Kohlenstofffaser + Harz, ρ ≈ 1,6 g/cm³, sehr stark). Ein modernes Flugzeug (z. B. Boeing 787) besteht zu etwa 50 % aus Composites, 20 % Aluminium und 15 % Titan; der Rest ist vor allem Stahl.",
            "Die Struktur muss auch Lasten aushalten: Flügel müssen Auftrieb tragen (oben Zug, unten Druck), Rumpf muss Fluglasten und Druck halten, Fahrwerk muss Landekräfte absorbieren. Alles muss mit minimaler Masse geschehen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Flügel-Struktur aus Aluminium (σ_yield = 300 MPa) muss 10 Meganewton Zug halten. Welche Querschnittsfläche A (F = σ · A)? Ein gleichwertiger Flügel aus Titan (σ_yield = 880 MPa) mit der gleichen Kraft: Wie viel Fläche? Wenn Aluminium 2,7 g/cm³ und Titan 4,5 g/cm³ wiegt: Welches ist leichter für den gleichen Flügel?",
          "hinweis": "A = F : σ. Aluminium: A = 10^7 : 300 · 10^6. Titan: A = 10^7 : 880 · 10^6. Gewicht = ρ · A. Vergleich.",
          "felder": [
            {
              "label": "Aluminium-Fläche",
              "einheit": "cm²",
              "loesung": 333,
              "tol": 10
            },
            {
              "label": "Titan-Fläche",
              "einheit": "cm²",
              "loesung": 114,
              "tol": 5
            },
            {
              "label": "Titan-Gewicht im Vergleich zu Aluminium",
              "einheit": "%",
              "loesung": 57,
              "tol": 2
            }
          ],
          "erklaerung": "A_Al = 10^7 : (300 · 10^6) ≈ 0,033 m² = 333 cm². A_Ti = 10^7 : (880 · 10^6) ≈ 0,0114 m² = 114 cm². Gewicht je cm Länge: Al ≈ 2,7 · 333 ≈ 900 g, Ti ≈ 4,5 · 114 ≈ 511 g. Das Titan-Teil wiegt nur etwa 57 % des Aluminium-Teils, ist also rund 43 % leichter! Aber Titan kostet mehr und ist härter zu verarbeiten. Deshalb gemischte Strukturen: Al für unkritische Stellen, Ti für hohe Lasten."
        },
        {
          "typ": "wahl",
          "frage": "Warum nutzen moderne Flugzeuge (z. B. Boeing 787) so viel Composite, wenn Metalle bewährt sind?",
          "optionen": [
            {
              "t": "Weil Composites (Kohlenstofffaser-Harz) noch leichter sind als Titan, korrosionsresistent und ermüdungsresistenter. Außerdem kann man sie in komplexe Formen pressen (z. B. gebogener Rumpf ohne Niete).",
              "ok": true
            },
            {
              "t": "Weil Composites billiger sind.",
              "ok": false,
              "warum": "Nein, Composites sind teurer in der Herstellung."
            },
            {
              "t": "Weil Metalle nicht funktionieren.",
              "ok": false,
              "warum": "Metalle funktionieren weiterhin, aber Composites sparen zusätzlich Gewicht."
            },
            {
              "t": "Weil Composites sich leichter recyceln lassen als Metalle.",
              "ok": false,
              "warum": "Nein, das Recycling von Verbundwerkstoffen ist eher schwieriger."
            }
          ],
          "erklaerung": "Composites haben hohes Festigkeits-zu-Gewichts-Verhältnis. Der Rumpf der Boeing 787 besteht aus Composite-Schalen und kommt mit deutlich weniger Nieten aus. Das spart Gewicht und Fertigungskosten. Der Preis ist höher, aber die Effizienz über die Lebensdauer zahlt sich aus (Treibstoff-Ersparnis, weniger Wartung)."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Lu6",
      "titel": "Raumfahrt-Missionen und Bahnmechanik (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Diplom Maschinenbau (Profil Luft- und Raumfahrttechnik, 2026). Modulhandbuch nicht ausführlich gelesen; Anfangsinhalte aus Studienordnung und Anderson/Sutton-Lehrbüchern.",
    "punkte": [
      "Im 1. Semester stehen Module aus zwei Säulen: Grundlagen (Mechanik, Thermodynamik, Mathematik) und Luft-/Raumfahrt-Spezifik (Aerodynamik, Triebwerk, Strukturen).",
      "Die Regelstudienzeit ist nicht genau angegeben, aber typisch zehn Semester für einen Diplomstudiengang.",
      "Typische Projekte sind: Flugzeug-Design (CAD, Aerodynamik-Simulation), Triebwerk-Thermodynamik, Bahnberechnungen, strukturelle Analysen (FEM).",
      "Zugang: allgemeine oder fachgebundene Hochschulreife.",
      "Das Fach hat rund 8.285 Studierende, etwa 17 % Frauen und 26 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Luft- und Raumfahrttechnik ist ein Maschinenbau-Profil; typischer Aufwand 30 LP pro Semester, davon etwa 60 % Mechanik/Thermo, 40 % Luft-/Raumfahrt-Spezifik."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Es ist noch nicht zu spät für die Raumfahrt.",
        "Viele denken, Raumfahrt ist vorbei. Falsch: SpaceX, Blue Origin, europäische und chinesische Raumfahrt expandieren."
      ],
      [
        "Mathematik sitzt unter allem.",
        "Bahnmechanik, Triebwerk-Thermodynamik, Strukturmechanik – alles Mathematik. Wer das meidet, wird schwach."
      ],
      [
        "Simulation ersetzt teure Tests.",
        "Ein Flugzeug-Design wird in CAD entworfen, in CFD (Computational Fluid Dynamics) simuliert, bevor das erste Modell fliegt. Die Simulationen sind gute Näherungen und ersparen viele Prototyp-Fehler, ersetzen aber nie vollständig den realen Test."
      ],
      [
        "Internationale Kooperation ist normal.",
        "ESA (Europäische Raumfahrtagentur) arbeitet mit NASA, Roskosmos, JAXA. Ein Luft-/Raumfahrt-Ingenieur wird weltweit gebraucht."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "4",
        ",",
        "6",
        " ",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "I",
        "n",
        "g",
        "e",
        "n",
        "i",
        "e",
        "u",
        "r",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ")",
        ".",
        " ",
        "F",
        "a",
        "c",
        "h",
        "z",
        "a",
        "h",
        "l",
        " ",
        "f",
        "ü",
        "r",
        " ",
        "L",
        "u",
        "f",
        "t",
        "-",
        "/",
        "R",
        "a",
        "u",
        "m",
        "f",
        "a",
        "h",
        "r",
        "t",
        "t",
        "e",
        "c",
        "h",
        "n",
        "i",
        "k",
        " ",
        "n",
        "i",
        "c",
        "h",
        "t",
        " ",
        "b",
        "e",
        "l",
        "e",
        "g",
        "t",
        ";",
        " ",
        "G",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "i",
        "s",
        "t",
        " ",
        "d",
        "e",
        "r",
        " ",
        "M",
        "a",
        "ß",
        "s",
        "t",
        "a",
        "b",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt typische Einsatzfelder: Flugzeughersteller (Airbus, Boeing), Triebwerk-Hersteller (Rolls-Royce, GE, MTU), Raumfahrtagenturen (NASA, ESA, DLR), Zulieferer (Leitwerke, Fahrwerke, Avionik), Forschung (Max-Planck, DLR-Institute).",
      "Neue Felder: Private Raumfahrt (SpaceX, Blue Origin), Luft-Taxis (eVTOL), Hyperschall-Flugzeuge (zivil).",
      "Eine Stellen- oder Gehaltszahl speziell für Luft-/Raumfahrttechnik liegt hier nicht vor. Für die Gruppe Ingenieurwissenschaften (Bachelor Uni) schätzt das DZHW eine Abbruchquote von 35 %; Fachwerte nur für Maschinenbau (33 %), Elektrotechnik (44 %), Informatik (42 %)."
    ],
    "zahlen": [
      [
        "8.285",
        "Studierende der Luft- und Raumfahrttechnik (Wintersemester 2025/26)"
      ],
      [
        "10",
        "Semester Regelstudienzeit (Diplomstudiengang, typisch)"
      ],
      [
        "11,2",
        "km/s Fluchtgeschwindigkeit aus der Erde"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Diplom Maschinenbau, TU Dresden (2026); Anderson, Introduction to Flight (McGraw-Hill, 7. Auflage 2021); Sutton & Biblarz, Rocket Propulsion Elements (Wiley, 9. Auflage 2017)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "mechatronik",
  "name": "Mechatronik",
  "farbe": "#c94c4c",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M5 8h2v2H5zM5 14h2v2H5zM17 8h2v2h-2zM17 14h2v2h-2z\"/><rect x=\"9\" y=\"10\" width=\"6\" height=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><path d=\"M12 10V8M12 14v2M10 12H8M14 12h2\"/>",
  "dozent": "Prof. Dr. Reinartz",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert, Werte nachgerechnet.",
  "kurz": "Mechanik und Elektronik in einem System genau aufbauen.",
  "arbeitsweise": {
    "titel": "Wie Mechatronik arbeitet",
    "absaetze": [
      "Mechatronik verbindet Maschinenbau (Mechanik, Kinematik), Elektrotechnik (Sensoren, Aktoren) und Informatik (Steuerung, Regelung). Ein mechatronisches System ist mehr als die Summe seiner Teile: Ein Motor muss nicht nur kraft-, sondern auch regelgenau arbeiten, und ein Sensor braucht eine Elektronik, um seine Messwerte zu nutzen.",
      "Im Studium arbeitet man immer mit Systemen: Ein Roboter ist Maschine plus Motor plus Steuerung. Die Aufgaben dieser Seite zeigen, wie Größen wie Drehmoment, Leistung, Beschleunigung und Regelfehler zusammenhängen.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Drehmoment und Kraft: von der Schraube zum Roboterarm.",
      "Leistung berechnen: Wenn der Motor zu schwach ist.",
      "Ist der Regelkreis stabil? Zustand abfragen und korrigieren.",
      "Zahnräder übersetzen: Was bedeutet Übersetzung für Drehmoment und Drehzahl?",
      "Trägheit beschleunigen: Wieviel Zeit braucht die Last?"
    ],
    "fussnote": "Quellen: Studienordnung Diplom Mechatronik, TU Dresden (2024); Czichos, Mechatronik (Springer, 2008), Kap. 1–3 (Grundlagen, Sensoren, Aktoren); Roloff/Matek, Maschinenelemente (Hanser, 2019), Kap. Zahnräder. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Me1",
      "titel": "Drehmoment und Kraft am Hebel",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Roloff/Matek, Maschinenelemente, Kap. Grundlagen (Hebelgesetz); Zahlen konstruiert",
      "lernziel": "Kraft, Hebelarm und Drehmoment zusammenhängen verstehen und berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Drehmoment ist Kraft mal Hebelarm",
          "absaetze": [
            "Ein Drehmoment M entsteht, wenn eine Kraft F senkrecht auf einen Hebelarm r wirkt. Die Formel heißt M = r · F. Sie wird in Newtonmeter (N·m) gemessen. Ein Roboterarm mit 50 cm Länge und einer Last von 20 Newton benötigt ein Drehmoment von 0,5 m · 20 N = 10 N·m am Gelenk.",
            "Je länger der Hebelarm, desto größer das Drehmoment bei gleicher Kraft. Deshalb ist ein langer Roboterarm kraftaufwändig: Das Gelenk muss mehr leisten."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Roboter muss eine Last von 15 Newton halten, die 60 Zentimeter vom Gelenk entfernt ist. Wie groß muss das Drehmoment sein (in N·m)? Ein anderer Roboter hat ein Gelenk mit 8 N·m Kapazität und einen 40 cm langen Arm. Wie viel Newton kann er halten?",
          "hinweis": "M = r · F. Erst: 0,6 m · 15 N. Zweit: F = M : r, also 8 : 0,4.",
          "felder": [
            {
              "label": "Drehmoment",
              "einheit": "N·m",
              "loesung": 9,
              "tol": 0
            },
            {
              "label": "Kraft bei 40 cm",
              "einheit": "Newton",
              "loesung": 20,
              "tol": 0
            }
          ],
          "erklaerung": "0,6 · 15 = 9 N·m. Für die zweite Last: 8 : 0,4 = 20 Newton. Der kürzere Arm kann deshalb die größere Last halten."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Schraube wird mit 2 Newton auf einen 15 Zentimeter langen Schraubenschlüssel gezogen. Welches Drehmoment wirkt auf die Schraube (in N·m, eine Dezimalstelle)? Ein Schraubendreher mit 8 Zentimetern Hebelarm soll dasselbe Drehmoment bringen. Welche Kraft muss man aufbringen (in Newton, eine Dezimalstelle)?",
          "hinweis": "M = 0,15 m · 2 N. Dann: F = M : r = M : 0,08.",
          "felder": [
            {
              "label": "Schraubendrehmoment",
              "einheit": "N·m",
              "loesung": 0.3,
              "tol": 0.1
            },
            {
              "label": "Kraft am Schraubendreher",
              "einheit": "Newton",
              "loesung": 3.75,
              "tol": 0.1
            }
          ],
          "erklaerung": "0,15 · 2 = 0,3 N·m. 0,3 : 0,08 = 3,75 Newton. Der kürzere Hebelarm braucht mehr Kraft für das gleiche Drehmoment."
        },
        {
          "typ": "wahl",
          "frage": "Warum kann man eine Schraube mit einem Schraubenschlüssel leichter drehen als mit der Hand?",
          "optionen": [
            {
              "t": "Weil der Schraubenschlüssel einen längeren Hebelarm bietet. Die gleiche Kraft erzeugt ein größeres Drehmoment.",
              "ok": true
            },
            {
              "t": "Weil der Schraubenschlüssel schwerer ist.",
              "ok": false,
              "warum": "Das Gewicht allein bringt nichts. Es kommt auf die Hebelwirkung an."
            },
            {
              "t": "Weil Schraubenschlüssel aus Stahl sind.",
              "ok": false,
              "warum": "Das Material ändert nicht die Hebelwirkung."
            },
            {
              "t": "Weil der Schraubenschlüssel die Schraube festhält.",
              "ok": false,
              "warum": "Nein: Der Schlüssel hält die Schraube nicht fest, er verlängert den Hebelarm."
            }
          ],
          "erklaerung": "Je länger der Hebelarm, desto größer das Drehmoment bei gleicher Kraft. Das ist das Hebelgesetz, es gilt überall in der Mechanik."
        }
      ]
    },
    {
      "id": "Me2",
      "titel": "Leistung ist Kraft mal Geschwindigkeit",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Czichos, Mechatronik, Kap. 2 (Grundlagen); Zahlen konstruiert",
      "lernziel": "Leistung berechnen und verstehen, warum ein Motor schnell sein muss oder kräftig.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine kleine Last schnell oder eine große Last langsam",
          "absaetze": [
            "Die Leistung P ist das Drehmoment M mal die Drehzahl n (in Rad/s): P = M · n. Man misst Leistung in Watt (W). Ein Motor mit 10 N·m Drehmoment und 100 Umdrehungen pro Minute hat eine bestimmte Leistung. Ein Motor mit 20 N·m und 50 U/min hat die gleiche Leistung – aber er ist kräftiger und langsamer.",
            "Die Umrechnung ist: n (Rad/s) = (U/min · 2π) : 60. Ein Roboter braucht so viel Leistung, wie sein Motor liefern kann. Wenn Motor und Last nicht passen, läuft er heiss oder zieht keine Last."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Motor liefert 5 N·m Drehmoment und dreht sich 300 U/min. Wieviel Watt sind das (n = U/min · 2π / 60)? Ein zweiter Motor hat nur 2,5 N·m, aber 600 U/min. Wieviel Watt leistet er? Welcher arbeitet schneller?",
          "hinweis": "n₁ = 300 · 2π / 60 ≈ 31,4 Rad/s. P₁ = 5 · 31,4. n₂ = 600 · 2π / 60 ≈ 62,8 Rad/s. P₂ = 2,5 · 62,8. Welcher hat größeres n?",
          "felder": [
            {
              "label": "Leistung Motor 1",
              "einheit": "W",
              "loesung": 157,
              "tol": 0
            },
            {
              "label": "Leistung Motor 2",
              "einheit": "W",
              "loesung": 157,
              "tol": 0
            },
            {
              "label": "Der schnellere Motor",
              "einheit": "Nr.",
              "loesung": 2,
              "tol": 0
            }
          ],
          "erklaerung": "P₁ ≈ 5 · 31,4 ≈ 157 W. P₂ ≈ 2,5 · 62,8 ≈ 157 W. Gleiche Leistung! Motor 2 dreht schneller, Motor 1 dreht kräftiger. Bei gleicher Leistung gibt es einen Handel: mehr Kraft oder mehr Drehzahl."
        },
        {
          "typ": "rechnen",
          "frage": "Eine hydraulische Pumpe soll 100 Liter pro Minute bei 200 Bar (20 MPa) liefern. Die Leistung ist P = p · V, wobei p der Druck (in Pascal) und V der Volumenstrom (in m³/s) ist. 100 L/min = 100/60.000 m³/s ≈ 0,00167 m³/s. Wie groß ist die Leistung (in kW, eine Dezimalstelle)?",
          "hinweis": "P = p · V. 20.000.000 Pa · 0,00167 m³/s. Teile das Ergebnis durch 1.000 für Kilowatt.",
          "felder": [
            {
              "label": "Leistung",
              "einheit": "kW",
              "loesung": 33.4,
              "tol": 0.5
            }
          ],
          "erklaerung": "20.000.000 · 0,00167 ≈ 33.400 W ≈ 33,4 kW. Eine starke Pumpe braucht einen starken Antrieb."
        },
        {
          "typ": "wahl",
          "frage": "Warum kann ein schwacher Motor nicht an die Schraube, die ein starker Motor anzieht?",
          "optionen": [
            {
              "t": "Weil die Leistung P = M · n nicht ausreicht. Der schwache Motor hat weniger Drehmoment oder Drehzahl oder beides.",
              "ok": true
            },
            {
              "t": "Weil schwache Motoren aus billigerem Material sind.",
              "ok": false,
              "warum": "Das Material macht nicht den Unterschied. Die Leistung zählt."
            },
            {
              "t": "Weil der Motor zu lange Kupferdrähte hat.",
              "ok": false,
              "warum": "Die Leiterlänge ändert die Leistung nicht entscheidend."
            },
            {
              "t": "Weil starke und schwache Motoren aus verschiedenen Fabrikaten sind.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil die Leistung P = M · n nicht ausreicht."
            }
          ],
          "erklaerung": "Leistung ist das Produkt aus Drehmoment und Drehzahl. Weniger Leistung heißt: weniger Kraft, weniger Geschwindigkeit oder beides."
        }
      ]
    },
    {
      "id": "Me3",
      "titel": "Der Regelkreis muss stabil sein",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Czichos, Mechatronik, Kap. 3 (Steuerung und Regelung); Beispiel konstruiert",
      "lernziel": "Verstehen, warum Regeln nötig ist und was stabil heißt.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Messen, vergleichen, korrigieren",
          "absaetze": [
            "Ein einfacher Regelkreis hat vier Teile: Sollwert (Zieltemperatur), Sensor (Thermometer), Regler (Vergleich Ist-Soll), Aktor (Heizelement). Der Regler misst die Abweichung e = Sollwert − Ist-Wert und befiehlt dem Aktor eine Korrektur.",
            "Stabil heißt: Der Ist-Wert nähert sich dem Sollwert, ohne zu oszillieren (hin und her zu pendeln). Wenn der Regler zu aggressiv ist, schießt die Temperatur über das Ziel hinaus und fällt dann zu weit ab – das ist Instabilität. Der Regler muss die richtige Verstärkung K haben."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Ordne zu: Stabil oder instabil?",
          "kategorien": [
            "Stabil",
            "Instabil"
          ],
          "items": [
            {
              "t": "Raumtemperatur soll 22 °C sein, pendelt zwischen 20 und 24 °C, und mittelt 22.",
              "k": 0
            },
            {
              "t": "Raumtemperatur soll 22 °C sein, pendelt zwischen 15 und 29 °C, schwingt immer heftiger.",
              "k": 1
            },
            {
              "t": "Roboterarm greift eine Position an, zittert kurz, sitzt dann fest.",
              "k": 0
            },
            {
              "t": "Roboterarm dreht sich immer weiter, obwohl das Ziel erreicht ist.",
              "k": 1
            }
          ],
          "hinweis": "Stabil: Der Fehler e wird klein und bleibt klein. Instabil: Der Fehler wächst oder oszilliert.",
          "erklaerung": "Stelle dir vor: Hältst du ein Tablett? Kleine Schwankungen sind ok (du korrigierst schnell), aber Oszillation ist gefährlich."
        },
        {
          "typ": "wahl",
          "frage": "Ein Heizregler hat Verstärkung K = 1 (schwach) und dann K = 10 (stark). Welcher pendelt eher?",
          "optionen": [
            {
              "t": "Der starke mit K = 10. Er überkorrigiert jede kleine Abweichung und bringt das System zum Schwingen.",
              "ok": true
            },
            {
              "t": "Der schwache mit K = 1, weil er langsamer ist.",
              "ok": false,
              "warum": "Langsam ist nicht gleich instabil. Zu stark ist das Problem."
            },
            {
              "t": "Beide gleich, es hängt vom Objekt ab.",
              "ok": false,
              "warum": "K ist entscheidend: Zu hoch → Schwingung."
            },
            {
              "t": "Keiner, wenn die Sensoren gut sind.",
              "ok": false,
              "warum": "Der beste Sensor hilft nicht, wenn K falsch ist."
            }
          ],
          "erklaerung": "Zu hohe Verstärkung K führt zu Überkorrektur und Oszillation. Der optimale Regler ist schnell genug, aber nicht übertrieben aggressiv (das nennt sich Dämpfung)."
        }
      ]
    },
    {
      "id": "Me4",
      "titel": "Zahnräder übersetzen: Kraft gegen Drehzahl",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Roloff/Matek, Maschinenelemente, Zahnräder; Zahlen konstruiert",
      "lernziel": "Übersetzungen und Zahnräder berechnen und verstehen, wie man Kraft und Drehzahl anpasst.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine kleine Zahnzahl, eine große",
          "absaetze": [
            "Zwei Zahnräder verzahnen sich: Zahnrad 1 (klein) mit z₁ Zähnen dreht sich n₁ mal pro Minute, Zahnrad 2 (gross) mit z₂ Zähnen dreht sich n₂ mal pro Minute. Die Übersetzung i = z₂ : z₁ sagt, wie viel langsamer das große Rad dreht: n₂ = n₁ : i. Das Drehmoment wird um den Faktor i verstärkt (die Macht geht hoch, die Drehzahl runter).",
            "In einem Roboter sind oft mehrere Zahnräder in Reihe. Ein Motor mit hoher Drehzahl treibt über Getriebe ein Gelenk an, das langsam und kräftig drehen soll. Die Summe aller Übersetzungen ergibt die Gesamtübersetzung."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Zahnrad 1 (Motor) hat 20 Zähne und dreht sich 3000 U/min. Zahnrad 2 hat 60 Zähne. Wie groß ist die Übersetzung? Wie schnell dreht sich Zahnrad 2 (in U/min)? Wenn Motor 1 ein Drehmoment von 1 N·m hat, wie groß ist das Drehmoment an Zahnrad 2 (in N·m)?",
          "hinweis": "i = z₂ : z₁ = 60 : 20. n₂ = n₁ : i = 3000 : i. M₂ = M₁ · i (vereinfacht, ohne Reibung).",
          "felder": [
            {
              "label": "Übersetzung",
              "einheit": "−",
              "loesung": 3,
              "tol": 0
            },
            {
              "label": "Drehzahl Rad 2",
              "einheit": "U/min",
              "loesung": 1000,
              "tol": 0
            },
            {
              "label": "Drehmoment Rad 2",
              "einheit": "N·m",
              "loesung": 3,
              "tol": 0
            }
          ],
          "erklaerung": "i = 60 : 20 = 3. n₂ = 3000 : 3 = 1000 U/min. M₂ = 1 · 3 = 3 N·m. Der Motor ist schnell und schwach, das Gelenk ist langsam und kräftig."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Gelenk soll 100 N·m liefern. Der Motor liefert 2 N·m und 5000 U/min. Wie groß muss die Gesamtübersetzung sein? Mit dieser Übersetzung, wie schnell dreht sich das Gelenk (in U/min)?",
          "hinweis": "i = M₂ : M₁ = 100 : 2. Dann: n₂ = n₁ : i.",
          "felder": [
            {
              "label": "Übersetzung",
              "einheit": "−",
              "loesung": 50,
              "tol": 0
            },
            {
              "label": "Drehzahl Gelenk",
              "einheit": "U/min",
              "loesung": 100,
              "tol": 0
            }
          ],
          "erklaerung": "i = 100 : 2 = 50. Das Gelenk dreht sich 5000 : 50 = 100 U/min. Ein großes Getriebe mit Übersetzung 50 ist nötig – das macht den Roboter langsam, aber kraft."
        },
        {
          "typ": "wahl",
          "frage": "Warum hat ein Roboter-Greifer ein Getriebe? Ein Motor könnte doch direkt angreifen?",
          "optionen": [
            {
              "t": "Weil ein Motor schnell und schwach ist (viele U/min, wenig N·m), ein Greifer aber langsam und kräftig sein muss. Das Getriebe übersetzt.",
              "ok": true
            },
            {
              "t": "Weil Motoren in Robotern verboten sind.",
              "ok": false,
              "warum": "Motoren sind nötig, aber ihre Eigenschaften passen nicht zum Greifer."
            },
            {
              "t": "Weil der Greifer sonst zu heiß wird.",
              "ok": false,
              "warum": "Hitze kommt von Reibung, nicht vom fehlenden Getriebe."
            },
            {
              "t": "Um das Gewicht zu sparen.",
              "ok": false,
              "warum": "Ein Getriebe wird schwerer, nicht leichter, aber es ist nötig."
            }
          ],
          "erklaerung": "Ein einfacher Motor (z. B. 5000 U/min, 2 N·m) passt nicht zu einem Greifer, der 50 U/min und 100 N·m braucht. Das Getriebe wandelt um."
        }
      ]
    },
    {
      "id": "Me5",
      "titel": "Trägheit beschleunigen: von Newton bis zum Roboterarm",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Czichos, Mechatronik, Kap. 1 (Kinematik, Dynamik); Zahlen konstruiert",
      "lernziel": "Trägheit (Massenträgheitsmoment) und Beschleunigung zusammenhängen verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Nicht nur Masse, sondern auch Verteilung",
          "absaetze": [
            "Ein Auto zu beschleunigen kostet Kraft; ein Objekt zu drehen kostet ein Drehmoment. Die Schwierigkeit hängt von der Masse ab – aber auch davon, wie weit die Masse vom Drehpunkt weg ist. Das heißt Trägheitsmoment J. Es wird in kg·m² gemessen. Je größer J, desto schwächer die Winkelbeschleunigung α bei gegebenem Drehmoment: M = J · α (eine Variante von Newtons Gesetz F = m · a).",
            "Ein Roboterarm mit einer Last am Ende braucht viel Drehmoment, um zu beschleunigen. Der Motor muss nicht nur die Last hochheben, sondern sie auch beschleunigen. Zeit und Kraft hängen zusammen: Willst du schnell beschleunigen, brauchst du ein großes Drehmoment. Willst du sparen, musst du langsam fahren."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Roboterarm hat ein Trägheitsmoment J = 2 kg·m² (Last enthalten). Das Gelenk soll in 1 Sekunde von 0 auf 10 Rad/s beschleunigen. Wie groß ist die Winkelbeschleunigung α (in Rad/s², Einheit erklärt als Winkeländerung pro Sekunde je Sekunde)? Wie groß muss das Drehmoment sein (in N·m)?",
          "hinweis": "α = Δn : Δt = 10 : 1. M = J · α.",
          "felder": [
            {
              "label": "Winkelbeschleunigung",
              "einheit": "Rad/s²",
              "loesung": 10,
              "tol": 0
            },
            {
              "label": "Drehmoment",
              "einheit": "N·m",
              "loesung": 20,
              "tol": 0
            }
          ],
          "erklaerung": "α = (10 − 0) : 1 = 10 Rad/s². M = 2 · 10 = 20 N·m. Das ist kräftig; für einen schnellen Roboter ist ein großes Getriebe nötig."
        },
        {
          "typ": "rechnen",
          "frage": "Der Motor hat 15 N·m. Wie groß ist die Winkelbeschleunigung des Arms (J = 2 kg·m²) mit diesem Motor? Wie lange braucht der Arm, um auf 10 Rad/s zu beschleunigen?",
          "hinweis": "α = M : J = 15 : 2. Zeit t = Δn : α.",
          "felder": [
            {
              "label": "Winkelbeschleunigung",
              "einheit": "Rad/s²",
              "loesung": 7.5,
              "tol": 0
            },
            {
              "label": "Beschleunigungszeit",
              "einheit": "Sekunden",
              "loesung": 1.33,
              "tol": 0.05
            }
          ],
          "erklaerung": "α = 15 : 2 = 7,5 Rad/s². t = 10 : 7,5 ≈ 1,33 Sekunden. Mit weniger Drehmoment geht es langsamer – aber es geht."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist ein Roboterarm mit einer Last am Ende (weit weg vom Gelenk) schwerer zu beschleunigen als ein kurzer Arm?",
          "optionen": [
            {
              "t": "Weil die Trägheit mit dem Quadrat der Entfernung wächst: J ∝ m · r². Eine Last weit weg hat ein großes J.",
              "ok": true
            },
            {
              "t": "Weil die Last schwerer ist.",
              "ok": false,
              "warum": "Nicht ganz: Der Grund ist die Trägheit r weit weg, nicht nur die Masse."
            },
            {
              "t": "Weil lange Arme schneller brechen.",
              "ok": false,
              "warum": "Das ist nicht die physikalische Begründung."
            },
            {
              "t": "Weil der Motor am Arm weit entfernt ist.",
              "ok": false,
              "warum": "Der Motor ist am Gelenk. Der Arm ist das Problem."
            }
          ],
          "erklaerung": "Das Trägheitsmoment J = Σ m · r² ist das Maß für die Drehträgheit. Ein langarmiger Roboter braucht ein großes Drehmoment zum Beschleunigen – deshalb sind langsame Arme oft der Kompromiss."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Me6",
      "titel": "Sensoren und Messignale (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Diplom Mechatronik (Lesefassung 2024). Das Fach ist ein Diplomstudiengang mit sieben Semestern, nicht ein Bachelor. Modulhandbuch nicht gelesen; Anfangsinhalte aus der Studienordnung.",
    "punkte": [
      "Im 1. Semester stehen laut Studienordnung Module aus den drei Säulen: Mechanik (Technische Mechanik, Maschinenelemente, CAD), Elektronik (Grundlagen der Elektrotechnik, Elektronik-Labor), Informatik (Programmierung, Grundlagen der Automatisierungstechnik).",
      "Die Regelstudienzeit beträgt sieben Semester, kein Bachelor. Der Abschluss ist ein Diplom (Dipl.-Ing.).",
      "Typische Projekte sind Roboter, Antriebssysteme und automatische Fertigungsanlagen: Mechatronik verbindet Fachbereiche.",
      "Zugang: allgemeine oder fachgebundene Hochschulreife; vorgesehen ist ein Vorpraktikum von acht Wochen.",
      "Das Fach hat rund 16.852 Studierende, etwa 12 % Frauen und 41 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Ein Diplomstudiengang ist breiter angelegt als ein Bachelor; Mechatronik verbindet Maschinenbau (rund 40 %), Elektrotechnik (30 %), Informatik/Steuerung (30 %)."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Drei Disziplinen gleichzeitig lernen.",
        "Maschinenbau, Elektrotechnik, Informatik sind alle Pflicht. Wer ein Fach nicht mag, wird im anderen schnell sichtbar schwach."
      ],
      [
        "Schnittstellen sind knifflig.",
        "Ein Motor muss nicht nur kraftreich, sondern auch regelgenau sein. Die Sensoren liefern Signale, die Elektronik verarbeitet sie, ein Regler trifft Entscheidungen. Viele Stellen, wo es schiefgehen kann."
      ],
      [
        "Es ist ein Diplomstudium, nicht Bachelor.",
        "Sieben Semester, nicht sechs. Viel mehr Zeit, aber auch viel mehr Stoff."
      ],
      [
        "Typischer Einsatz: Automatisierung.",
        "Roboter, Fertigungsanlagen, Antriebssysteme – überall reguliert ein Regler, was ein Sensor misst."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "4",
        ",",
        "6",
        " ",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "I",
        "n",
        "g",
        "e",
        "n",
        "i",
        "e",
        "u",
        "r",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ")",
        ".",
        " ",
        "F",
        "a",
        "c",
        "h",
        "z",
        "a",
        "h",
        "l",
        " ",
        "f",
        "ü",
        "r",
        " ",
        "M",
        "e",
        "c",
        "h",
        "a",
        "t",
        "r",
        "o",
        "n",
        "i",
        "k",
        " ",
        "n",
        "i",
        "c",
        "h",
        "t",
        " ",
        "b",
        "e",
        "l",
        "e",
        "g",
        "t",
        ";",
        " ",
        "G",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "i",
        "s",
        "t",
        " ",
        "d",
        "e",
        "r",
        " ",
        "M",
        "a",
        "ß",
        "s",
        "t",
        "a",
        "b",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt typische Einsatzfelder: Fertigungstechnik, Antriebstechnik, Automatisierungstechnik, Messtechnik und Medizintechnik.",
      "Ein Roboter ist ein Produkt der Mechatronik; Hersteller wie KUKA, ABB, Stäubli suchen Ingenieure.",
      "Eine Stellen- oder Gehaltszahl speziell für Mechatronik liegt hier nicht vor. Für die Gruppe Ingenieurwissenschaften (Bachelor Uni) schätzt das DZHW eine Abbruchquote von 35 %; Fachwerte nur für Maschinenbau (33 %), Elektrotechnik (44 %), Informatik (42 %)."
    ],
    "zahlen": [
      [
        "16.852",
        "Studierende der Mechatronik (Wintersemester 2025/26)"
      ],
      [
        "7",
        "Semester Regelstudienzeit (Diplomstudiengang)"
      ],
      [
        "9",
        "N·m Drehmoment im Beispiel: 15 N Last, 0,6 m Hebelarm (konstruiert)"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Diplom Mechatronik, TU Dresden (2024); Czichos, Mechatronik – Grundlagen und Anwendungen technischer Systeme (Springer, 2008), Kap. 1–3; Roloff/Matek, Maschinenelemente (Hanser, 2019)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "medieninformatik",
  "name": "Medieninformatik",
  "farbe": "#8b5a7c",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<circle cx=\"8\" cy=\"8\" r=\"2\"/><circle cx=\"16\" cy=\"8\" r=\"2\"/><path d=\"M5 14h3v3H5zM8 14h3v3H8zM11 14h3v3h-3z\"/><rect x=\"4\" y=\"4\" width=\"16\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/>",
  "dozent": "Prof. Dr. Micaela Herczeg",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Zahlenbeispiele konstruiert, Werte nachgerechnet.",
  "kurz": "Bilder, Töne, Videos verarbeiten und verstehen.",
  "arbeitsweise": {
    "titel": "Wie Medieninformatik arbeitet",
    "absaetze": [
      "Medieninformatik vereint Informatik und Mediengestaltung: Bilder digitalisieren, komprimieren und bearbeiten. Der Kern sind Abtastung (wie feinkörnig scannt man?), Farbraum (RGB, CMYK, YUV) und Kompression (warum ist JPEG kleiner als BMP?). Im Studium programmiert man oft mit Grafik-Bibliotheken und bearbeitet Video- und Audiodaten.",
      "Die Aufgaben dieser Seite zeigen Bildauflösung, Farbkanäle, Abtastfrequenz von Audio und Kompressionsverfahren.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Bildauflösung und Speichergröße: Pixel und Bits zählen.",
      "Farben speichern: RGB, CMYK, und warum es Unterschiede gibt.",
      "Audio abtasten: Wie viele Häkchen pro Sekunde?",
      "Kompression: JPEG gegen BMP und PNG.",
      "Bildformate erkennen und anwenden: Was ist das richtige Format?"
    ],
    "fussnote": "Quellen: Studienordnung Bachelor Medieninformatik, TU Dresden (2016); Herczeg, Einführung in die Medieninformatik (Oldenbourg, 2007), Kap. 2–4 (Bildverarbeitung, Farbe, Audio); Schmitz u.a., Kompendium Medieninformatik (X.media.press, 2007). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Mi1",
      "titel": "Bildauflösung: Pixel, Größe und Speicher",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Herczeg, Einführung in die Medieninformatik, Kap. 2 (Digitale Bilder); Zahlen konstruiert",
      "lernziel": "Verstehen, wie Auflösung, Farbtiefe und Speicherbedarf zusammenhängen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jedes Pixel ist eine kleine Farbe",
          "absaetze": [
            "Ein digitales Bild ist eine Tabelle von Pixeln (Bildpunkten). Die Auflösung ist Breite × Höhe in Pixeln, etwa 1920 × 1080. Die Farbtiefe ist die Anzahl Bits pro Pixel: 8 Bit = 256 Farben, 24 Bit = 16 Millionen Farben (8 Bit Rot, 8 Bit Grün, 8 Bit Blau). Der Speicher ist Breite × Höhe × Bytes pro Pixel.",
            "Ein modernes Smartphone hat 2160 × 1440 Pixel und 24 Bit pro Pixel (3 Bytes). Das unkomprimierte Bild braucht 2160 · 1440 · 3 ≈ 9 MB. JPEG-Kompression reduziert das auf 1–2 MB."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Bild hat 2560 × 1440 Pixel und 24 Bit pro Pixel. Wie viel Speicher braucht es (in Megabyte, eine Dezimalstelle)? Ein anderes Bild hat 800 × 600 Pixel und nur 8 Bit (Graustufen). Wie viel ist das (in Kilobyte)?",
          "hinweis": "2560 · 1440 · 3 : 1.000.000. 800 · 600 · 1 : 1.000.",
          "felder": [
            {
              "label": "Speicher 2560×1440",
              "einheit": "MB",
              "loesung": 11.1,
              "tol": 0.1
            },
            {
              "label": "Speicher 800×600",
              "einheit": "KB",
              "loesung": 480,
              "tol": 0
            }
          ],
          "erklaerung": "2560 · 1440 · 3 = 11.059.200 Bytes ≈ 11,1 MB. 800 · 600 · 1 = 480.000 Bytes = 480 KB. Farbtiefe und Auflösung machen den Unterschied."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Kamera macht 100 Fotos zu 8 MB jeweils. Wie viel Gigabyte sind das? Eine Speicherkarte hat 32 GB. Wie viele Fotos passen darauf (bei 8 MB pro Foto)?",
          "hinweis": "100 · 8 MB = 800 MB = 0,8 GB. 32 GB = 32.000 MB. 32.000 : 8.",
          "felder": [
            {
              "label": "100 Fotos",
              "einheit": "GB",
              "loesung": 0.8,
              "tol": 0
            },
            {
              "label": "Fotos auf 32 GB",
              "einheit": "−",
              "loesung": 4000,
              "tol": 0
            }
          ],
          "erklaerung": "800 MB = 0,8 GB. 32.000 MB : 8 MB = 4.000 Fotos. Eine 32-GB-Karte speichert etwa 4.000 unkomprimierte Fotos – oder 20.000 mit JPEG-Kompression."
        },
        {
          "typ": "wahl",
          "frage": "Warum verwendet man nicht immer 24-Bit Farbe? Eine Schwarz-Weiß-Fotografie braucht nur 1 Bit (schwarz oder weiß), oder?",
          "optionen": [
            {
              "t": "Weil Graustufen und Farben Übergänge sind. 1 Bit ist nur schwarz und weiß ohne Abstufung. 8 Bit Graustufen (0–255) zeigen Übergänge. 24 Bit RGB zeigt 16 Millionen Farben – für Fotos nötig, für Icons oder Text aber Overkill.",
              "ok": true
            },
            {
              "t": "Weil 24 Bit immer gespeichert wird.",
              "ok": false,
              "warum": "Falsch, man kann weniger nutzen."
            },
            {
              "t": "Weil der Monitor alle 24 Bits zeigt.",
              "ok": false,
              "warum": "Der Monitor zeigt nur das, was der Inhalt hergibt."
            },
            {
              "t": "Weil Übergänge und Mischfarben Bits brauchen.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil Graustufen und Farben Übergänge sind."
            }
          ],
          "erklaerung": "Schwarz-Weiß mit 1 Bit ist hart und pixelig. Graustufenbilder nutzen 8 Bit pro Pixel (256 Grautöne). Farbfotos nutzen 24 Bit (3 × 8 Bits pro RGB-Kanal). Jedes Format hat seinen Platz."
        }
      ]
    },
    {
      "id": "Mi2",
      "titel": "Farbraum: RGB, CMYK und warum es Unterschiede gibt",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Herczeg, Einführung in die Medieninformatik, Kap. 3 (Farbe); Zahlen konstruiert",
      "lernziel": "Verstehen, wie Farben digital und im Druck unterschiedlich dargestellt werden.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Bildschirm leuchtet, Papier reflektiert",
          "absaetze": [
            "RGB (Rot, Grün, Blau) ist für Bildschirme: Der Bildschirm mischt Licht; weiß ist RGB(255, 255, 255), schwarz ist RGB(0, 0, 0). CMYK (Cyan, Magenta, Yellow, blacK) ist für Drucker: Der Drucker mischt Tinte; weiß ist kein Druck (leeres Papier), schwarz ist CMYK(0, 0, 0, 100). YUV ist für Video: Y ist Helligkeit (Luma), U und V sind Farbanteile (Chroma) – das spart Bits, weil das Auge Farbe weniger genau sieht als Helligkeit.",
            "RGB und CMYK sind nicht kompatibel. Eine rote Rose auf dem Bildschirm (rot ist RGB(255, 0, 0)) ist auf dem Papier anders – der Drucker hat nicht die gleiche rote Tinte. Das heißt Farbmanagement."
          ]
        },
        {
          "typ": "text",
          "titel": "Zum Nachdenken",
          "absaetze": [
            "Rot im RGB-Bildschirm ist RGB(255, 0, 0). Im CMYK-Drucker ist das etwa CMYK(0, 100, 100, 0) (100 % Magenta und Yellow, kein Cyan, kein Schwarz). Blau ist RGB(0, 0, 255). Im CMYK-Drucker? Schwarz ist RGB(0, 0, 0). Im CMYK-Drucker?",
            "Blau (viel Farbe) = Cyan + Magenta ohne Yellow. Schwarz (keine Farbe) = nur Schwarz-Tinte (K). Das Farbprofil (Standard wie sRGB oder Adobe RGB) bestimmt die Umrechnung genau."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Warum kann ein Drucker keine leuchtend neongrüne Farbe auf Papier drucken, auch wenn der Monitor sie anzeigt?",
          "optionen": [
            {
              "t": "Weil Druckerfarben eine begrenzte Farbpalette haben (Gamut). RGB-Bildschirme haben einen größeren Farbraum als CMYK-Drucker. Manche RGB-Farben sind im CMYK-Raum nicht darstellbar.",
              "ok": true
            },
            {
              "t": "Weil der Drucker zu langsam ist.",
              "ok": false,
              "warum": "Geschwindigkeit ist nicht das Problem."
            },
            {
              "t": "Weil Papier nicht leuchten kann.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil Druckerfarben eine begrenzte Farbpalette haben (Gamut)."
            },
            {
              "t": "Weil Neon-Tinte teuer ist.",
              "ok": false,
              "warum": "Es gibt Neon-Tinten, aber der echte Grund ist die Physik: Papier reflektiert nur, was Licht es anstrahlt."
            }
          ],
          "erklaerung": "Leuchtend Neongrün ist auf einem RGB-Monitor möglich, weil der Bildschirm selbst Licht ausstrahlt. Papier reflektiert nur Licht – es kann nicht leuchten wie ein Monitor. Deshalb ist die Neonfarbe unmöglich (oder nur mit Spezialtinten, und auch dann nicht so leuchtend)."
        }
      ]
    },
    {
      "id": "Mi3",
      "titel": "Audio abtasten: Wie viel Häkchen pro Sekunde?",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Herczeg, Einführung in die Medieninformatik, Kap. 4 (Audio); Zahlen konstruiert",
      "lernziel": "Das Nyquist-Shannon-Abtasttheorem verstehen: Warum 44 kHz für CD-Musik?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Schallwellen sind kontinuierlich, Daten sind diskret",
          "absaetze": [
            "Ein Mikrofon zeichnet eine Schallwelle auf. Die Welle ist kontinuierlich (unendlich viele Werte). Um sie digital zu speichern, muss man sie abtasten: Alle 1/(44.000) Sekunden wird die Amplitude gemessen und als Zahl gespeichert (z. B. 16 Bit). Das heißt Sampling mit 44 kHz (44.000 Samples pro Sekunde).",
            "Nach dem Nyquist-Shannon-Satz kann man Frequenzen bis zur halben Abtastfrequenz korrekt speichern. Bei 44 kHz kann man Frequenzen bis 22 kHz speichern. Das menschliche Ohr hört bis etwa 20 kHz, deshalb reicht 44 kHz für Musik. Zu niedrig (z. B. 8 kHz) ergibt Aliasing: hohe Frequenzen werden als tiefe Töne gespeichert."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine CD speichert Musik mit 44 kHz, Stereo (2 Kanäle), 16 Bit pro Sample. Wie viele Bytes pro Sekunde ist das? Ein Lied dauert 3 Minuten. Wie viele Megabyte braucht das Lied (unkomprimiert)?",
          "hinweis": "Bytes/s = 44.000 · 2 · 2 (16 Bit = 2 Bytes). Dann mal 180 Sekunden.",
          "felder": [
            {
              "label": "Bytes pro Sekunde",
              "einheit": "−",
              "loesung": 176000,
              "tol": 0
            },
            {
              "label": "3-Minuten-Lied",
              "einheit": "MB",
              "loesung": 31.7,
              "tol": 0.1
            }
          ],
          "erklaerung": "44.000 · 2 · 2 = 176.000 Bytes/s. 176.000 · 180 = 31.680.000 Bytes ≈ 31,7 MB pro Lied. Eine Audio-CD (700 MB) passt etwa 22 Lieder (unkomprimiert). Mit MP3-Kompression passen über 100."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Sprach-Codec (Zoom, Teams) nutzt oft 16 kHz (niedrig, aber für Sprache ausreichend) mit 1 Kanal und 16 Bit. Wie viele Bytes pro Sekunde? Ein Gespräch dauert 10 Minuten. Wie viel Daten werden übertragen (in Megabyte)?",
          "hinweis": "Bytes/s = 16.000 · 1 · 2. Mal 600 Sekunden. Teile durch 1.000.000.",
          "felder": [
            {
              "label": "Bytes pro Sekunde",
              "einheit": "−",
              "loesung": 32000,
              "tol": 0
            },
            {
              "label": "10-Minuten-Gespräch",
              "einheit": "MB",
              "loesung": 19.2,
              "tol": 0.1
            }
          ],
          "erklaerung": "16.000 · 2 = 32.000 Bytes/s. 32.000 · 600 = 19.200.000 Bytes ≈ 19,2 MB. Ohne Kompression ist das noch handhabbar (mobiles Datenvolumen). Mit Opus oder AAC-Codec sinkt das auf etwa 1 MB (rund 20× Kompression)."
        },
        {
          "typ": "wahl",
          "frage": "Warum verwendet man für Musik 44 kHz und nicht 22 kHz? Das menschliche Ohr hört nur bis 20 kHz?",
          "optionen": [
            {
              "t": "Weil man Sicherheitsmarge braucht. 22 kHz wäre exakt an der Grenze (Nyquist bei 11 kHz). Mit Filter und Rauschen wäre das unsauber. 44 kHz bietet ein 2:1-Polster und ist der Standard für CD.",
              "ok": true
            },
            {
              "t": "Weil der Standard es so vorsieht.",
              "ok": false,
              "warum": "Der Standard setzt auf das Nyquist-Theorem, aber es gibt einen Grund."
            },
            {
              "t": "Weil 44 kHz eine Primzahl ist.",
              "ok": false,
              "warum": "44 ist nicht prim (4 · 11). Aber 44 kHz hat historische Gründe (Video-Fernsehen)."
            },
            {
              "t": "Weil Ohren 44 kHz bevorzugen.",
              "ok": false,
              "warum": "Das ist nicht so. Die Physik (Nyquist, Marge) erklärt es."
            }
          ],
          "erklaerung": "Nyquist sagt: mit 44 kHz kann man bis 22 kHz speichern. Mit Analogfilter, Rauschen und Übergängen ist 20 kHz praktisch unerreichbar. 44 kHz ist ein bewährter Kompromiss; manche Studios nutzen 48 kHz (auch für Video) oder 96 kHz (für Archivierung)."
        }
      ]
    },
    {
      "id": "Mi4",
      "titel": "Bildkompression: JPEG gegen BMP und PNG",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Schmitz u.a., Kompendium Medieninformatik, Kap. Datenformate; Zahlen konstruiert",
      "lernziel": "Verlustfreie und verlustbehaftete Kompression verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Perfekt oder gut genug?",
          "absaetze": [
            "BMP (Bitmap) speichert jedes Pixel einzeln – keine Kompression. PNG (Portable Network Graphics) nutzt LZ77-Kompression (verlustfrei): Die Daten werden kleiner, aber kein Pixel geht verloren. JPEG nutzt DCT (Diskrete Kosinustransformation, verlustbehaftet): Kleine Details, die das Auge nicht sieht, werden gelöscht – das Bild wird deutlich kleiner, aber nicht perfekt.",
            "Für Fotos: JPEG ist Standard (10:1 bis 100:1 Kompression). Für Grafiken und Icons: PNG ist besser, weil es verlustfrei ist. BMP vermeidest du heute (zu groß, kein Standard mehr)."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Foto als BMP: 2560 × 1440 × 3 Bytes = 11,1 MB. Als JPEG mit 50 % Qualität: etwa 1,5 MB. Als PNG: etwa 4 MB (nicht so gut wie JPEG für Fotos, aber verlustfrei). Welches Format ist am kleinsten? Um wie viel Prozent ist JPEG kleiner als BMP?",
          "hinweis": "JPEG : BMP = 1,5 : 11,1. Prozentual: (11,1 − 1,5) : 11,1.",
          "felder": [
            {
              "label": "JPEG kleiner als BMP",
              "einheit": "%",
              "loesung": 86.5,
              "tol": 0.5
            }
          ],
          "erklaerung": "JPEG ist etwa 1,5 : 11,1 ≈ 13,5 % der BMP-Größe. Das ist 86,5 % Einsparung. Die Reduktion sieht man beim Zoomen (Blockartefakte) oder bei feinen Details."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist JPEG nicht ideal für Logo und Schriftarten?",
          "optionen": [
            {
              "t": "Weil JPEG verlustbehaftet ist. Logos haben scharfe Kanten – JPEG zerstört die mit Blockartefakten. PNG behält scharfe Kanten, weil es verlustfrei ist.",
              "ok": true
            },
            {
              "t": "Weil JPEG langsamer ist als PNG.",
              "ok": false,
              "warum": "Geschwindigkeit ist nicht das Problem."
            },
            {
              "t": "Weil JPEG mehr Farben braucht.",
              "ok": false,
              "warum": "Logos nutzen wenig Farben; JPEG ist nicht für Logos gedacht."
            },
            {
              "t": "Weil JPEG für Photos gut ist, nicht für Grafik.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil JPEG verlustbehaftet ist."
            }
          ],
          "erklaerung": "JPEG ist für natürliche Bilder (Fotos) optimiert. Es nutzt DCT, die hohe Frequenzen löscht (kleine Details). Logo und Text sind hochfrequent – JPEG zerstört sie sichtbar. PNG mit LZ77 behält alles (verlustfrei) und ist ideal für Grafik."
        }
      ]
    },
    {
      "id": "Mi5",
      "titel": "Bildformat wählen: Wann BMP, PNG, JPEG, WebP?",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Schmitz u.a., Kompendium Medieninformatik; Zahlen konstruiert",
      "lernziel": "Verstehen, welches Format für welchen Zweck passt.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jedes Format hat seinen Platz",
          "absaetze": [
            "BMP: unkomprimiert, sehr groß, kaum noch genutzt. PNG: verlustfrei, gut für Grafik, Icons, Screenshots (8 Bit oder 24 Bit + Alpha-Transparenz). JPEG: verlustbehaftet, sehr klein, perfekt für Fotos und Naturbilder. WebP: neu, verlustbehaftet oder verlustfrei, noch kleiner als JPEG, aber nicht alle Browser unterstützen es. GIF: Animation und alte Icons (256 Farben, verlustfrei, aber groß).",
            "Die Regel: Foto → JPEG oder WebP. Grafik/Logo/Icon → PNG. Animation → WebP oder GIF. Alles andere → PNG. Vergiss BMP."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welches Format?",
          "kategorien": [
            "PNG",
            "JPEG",
            "WebP",
            "GIF"
          ],
          "items": [
            {
              "t": "Ein Produktfoto für einen Online-Shop (schnell laden, kleines Dateivolumen).",
              "k": 1
            },
            {
              "t": "Ein Firmenlogo (scharfe Kanten, verlustfrei, Transparenz im Hintergrund).",
              "k": 0
            },
            {
              "t": "Eine animierte Grafik (Zahnrad dreht sich, 100 Frames).",
              "k": 3
            },
            {
              "t": "Ein natürliches Naturlandschaftsfoto (Berge, Himmel, Wald).",
              "k": 1
            },
            {
              "t": "Ein Screenshot eines Texteditors (scharfer Text, verlustfrei).",
              "k": 0
            }
          ],
          "hinweis": "JPEG/WebP für Fotos (kleine Dateien, verlustbehaftet ok). PNG für Grafik/Icons (verlustfrei, Transparenz). GIF für Animation (einfache Loops).",
          "erklaerung": "Frage dich: Ist es ein natürliches Bild (Foto) oder Grafik (Icon, Logo, Screenshot)? Braucht es Transparenz? Braucht es Animation? Die Antwort bestimmt das Format."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Website hat 50 Produktfotos, je 2 MB als BMP. Der Webserver muss 50 × 2 = 100 MB übertragen. Mit JPEG (90 % Kompression) sind es nur 10 MB. Die Webseite lädt bei 10 Mbit/s. Wie lange dauert es mit BMP? Mit JPEG?",
          "hinweis": "Zeit = Größe : Bandbreite. 100 MB : 10 Mbit/s. 10 MB : 10 Mbit/s. Bits und Bytes: 1 Byte = 8 Bits.",
          "felder": [
            {
              "label": "Zeit mit BMP",
              "einheit": "Sekunden",
              "loesung": 80,
              "tol": 0
            },
            {
              "label": "Zeit mit JPEG",
              "einheit": "Sekunden",
              "loesung": 8,
              "tol": 0
            }
          ],
          "erklaerung": "100 MB = 800 Megabit : 10 Mbit/s = 80 Sekunden. 10 MB = 80 Megabit : 10 Mbit/s = 8 Sekunden. JPEG ist 10× schneller. Bei mobilen Nutzern ist das essentiell."
        },
        {
          "typ": "wahl",
          "frage": "Warum kann man WebP nicht überall verwenden, wenn es so klein ist?",
          "optionen": [
            {
              "t": "Weil nicht alle Browser und Programme es unterstützen. PNG und JPEG sind 30 Jahre alt und überall Standard. WebP ist 2010 eingeführt; ältere Browser (und manche Drucker) kennen es nicht.",
              "ok": true
            },
            {
              "t": "Weil WebP teurer ist.",
              "ok": false,
              "warum": "WebP ist frei und offen (von Google). Kosten ist kein Grund."
            },
            {
              "t": "Weil WebP schwächer komprimiert als JPEG.",
              "ok": false,
              "warum": "Falsch – WebP komprimiert meist besser."
            },
            {
              "t": "Weil alte Systeme es nicht dekodieren können.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil nicht alle Browser und Programme es unterstützen."
            }
          ],
          "erklaerung": "WebP ist technisch besser (25–35 % kleiner als JPEG bei gleicher Qualität). Aber Browser-Unterstützung (2010er Jahre, still not universal in 2026) und Fallbacks (PNG/JPEG) sind nötig für Webseiten. Deshalb nutzt man oft <picture>-Tags im HTML: WebP für neue Browser, JPEG für alte."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Mi6",
      "titel": "Videocodec und Streaming (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Bachelor Medieninformatik (2016). Modulhandbuch nicht ausführlich gelesen; Anfangsinhalte aus Studienordnung und Lehrbüchern.",
    "punkte": [
      "Im 1. Semester stehen Module aus zwei Säulen: Informatik (Programmierung, Algorithmen, Mathematik) und Medien (Einführung Medieninformatik, Bildbearbeitung, Web).",
      "Die Regelstudienzeit beträgt sechs Semester für den Bachelor.",
      "Typische Projekte sind: Web-Apps mit Grafik, Bildverarbeitung (Filter, Erkennung), Videobearbeitung, interaktive Medien.",
      "Zugang: allgemeine oder fachgebundene Hochschulreife.",
      "Das Fach hat rund 15.757 Studierende, etwa 39 % Frauen und 17 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Medieninformatik ist ein Informatik-Schwerpunkt; typischer Aufwand 30 LP pro Semester, davon etwa zwei Drittel Informatik, ein Drittel Gestaltung/Medien."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Zwei Fachkulturen überlagern sich.",
        "Informatiker und Designer denken anders. Informatiker mögen Struktur und Code, Designer mögen Ästhetik und Intuition. Beide Seite zu verstehen ist die Stärke – und die Schwierigkeit."
      ],
      [
        "Grafik-Programmierung ist neben dem Standard-Handwerk.",
        "Wer nur mit Photoshop und Premiere arbeitet, lernt die Basics. Wer mit WebGL, OpenGL oder GPU-Computing programmiert, geht tiefer – und wird schwierig."
      ],
      [
        "Viel Mathematik unter der Haube.",
        "JPEG-Kompression ist DCT (Transformation), Video ist Motion Compensation, 3D ist Lineare Algebra. Wer die Mathe nicht macht, bleibt bei der Oberfläche."
      ],
      [
        "Projekte sind Präsentationen.",
        "Informatik wird mit Tests und Code-Reviews bewertet, Medien mit Show. Präsentation und Demo sind im Medienbereich gleich wichtig wie der Code."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "7",
        ",",
        "3",
        " ",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "M",
        "a",
        "t",
        "h",
        "e",
        "m",
        "a",
        "t",
        "i",
        "k",
        ",",
        " ",
        "N",
        "a",
        "t",
        "u",
        "r",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ")",
        ".",
        " ",
        "F",
        "a",
        "c",
        "h",
        "z",
        "a",
        "h",
        "l",
        " ",
        "f",
        "ü",
        "r",
        " ",
        "M",
        "e",
        "d",
        "i",
        "e",
        "n",
        "i",
        "n",
        "f",
        "o",
        "r",
        "m",
        "a",
        "t",
        "i",
        "k",
        " ",
        "n",
        "i",
        "c",
        "h",
        "t",
        " ",
        "b",
        "e",
        "l",
        "e",
        "g",
        "t",
        ";",
        " ",
        "f",
        "ü",
        "r",
        " ",
        "I",
        "n",
        "f",
        "o",
        "r",
        "m",
        "a",
        "t",
        "i",
        "k",
        " ",
        "(",
        "U",
        "n",
        "i",
        "-",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ")",
        " ",
        "s",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "t",
        " ",
        "d",
        "a",
        "s",
        " ",
        "D",
        "Z",
        "H",
        "W",
        " ",
        "4",
        "2",
        " ",
        "%",
        " ",
        "(",
        "A",
        "b",
        "s",
        "o",
        "l",
        "v",
        "e",
        "n",
        "t",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        "g",
        "a",
        "n",
        "g",
        " ",
        "2",
        "0",
        "2",
        "0",
        ")",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt typische Einsatzfelder: Web-Design und -Entwicklung, Multimedia-Produktion, Game-Development, Augmented Reality (AR), Virtual Reality (VR), Datenvisualisierung.",
      "Firmen wie Netflix, YouTube, Adobe und Gaming-Studios (Unreal, Unity) suchen Medieninformatiker.",
      "Eine Stellen- oder Gehaltszahl speziell für Medieninformatik liegt hier nicht vor. Für Informatik insgesamt (Uni-Bachelor) schätzt das DZHW eine Abbruchquote von 42 % (Absolventenjahrgang 2020)."
    ],
    "zahlen": [
      [
        "15.757",
        "Studierende der Medieninformatik (Wintersemester 2025/26)"
      ],
      [
        "6",
        "Semester Regelstudienzeit (Bachelor)"
      ],
      [
        "2.560 × 1440",
        "Bildpunkte einer WQHD-Auflösung (konstruiert)"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Bachelor Medieninformatik, TU Dresden (2016); Herczeg, Einführung in die Medieninformatik (Oldenbourg, 2007); Schmitz u.a., Kompendium Medieninformatik (X.media.press, 2007)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "medientechnik",
  "name": "Medientechnik",
  "farbe": "#d97e3c",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M5 7h2v8H5zM9 5h2v10H9zM13 8h2v7h-2zM17 6h2v9h-2z\"/><circle cx=\"12\" cy=\"20\" r=\"1.5\" fill=\"currentColor\"/>",
  "dozent": "Prof. Dr. Ulrich Schmidt",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Zahlenbeispiele konstruiert, Werte nachgerechnet.",
  "kurz": "Kameras, Bildschirme und Studios technisch verstehen.",
  "arbeitsweise": {
    "titel": "Wie Medientechnik arbeitet",
    "absaetze": [
      "Medientechnik verbindet Elektronik, Optik und Signalverarbeitung: Wie entstehen Fernsehbilder? Wie funktionieren 4K-Kameras? Was ist der Unterschied zwischen SD, HD, Full-HD? Im Studium programmiert und simuliert man weniger als in Informatik, man baut und misst dafür an echten Geräten.",
      "Die Aufgaben dieser Seite zeigen Bildauflösungen (SD bis 8K), Bild-Bilderfolge (24 bis 120 fps), Dynamikumfang (Belichtung) und Farbdarstellung in Studios.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Videostandards: SD, HD, Full-HD und 4K unterscheiden.",
      "Bilderfolge und Bewegungsunschärfe: Warum 24 fps für Film, 50 für TV?",
      "Dynamikumfang: Von dunkelster bis hellster Stelle.",
      "Drei-Chip-Kameras gegen Eins-Chip: Professionelle Unterschiede.",
      "Signal und Synchronisation: Warum Bildsignal nötig ist."
    ],
    "fussnote": "Quellen: Studienordnung Bachelor Print and Media Technology, TU Chemnitz (2010); Schmidt, Professionelle Videotechnik (Springer, 2021), Kap. 1–5 (Grundlagen, Aufnahmetechnik, Bildformate); ITU-R BT.709 (Standard für HDTV). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Mk1",
      "titel": "Videostandards: SD, HD, Full-HD und 4K",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Schmidt, Professionelle Videotechnik, Kap. 1 (Bildformate); Zahlen nach ITU-R BT.709 und SMPTE-Standards",
      "lernziel": "Verschiedene Videoauflösungen kennen und berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jeder Standard hat eine festgelegte Auflösung",
          "absaetze": [
            "SD (Standard Definition) = 720 × 576 Pixel (PAL, Europa) oder 720 × 480 (NTSC, USA). HD Ready = 1280 × 720 (seltener). Full-HD oder 1080p = 1920 × 1080. 4K oder Ultra-HD = 3840 × 2160 (viermal die Pixel von Full-HD). 8K = 7680 × 4320. Die Pixel sind nicht quadratisch; das Seitenverhältnis ist 16:9 seit HD.",
            "Jeder Standard bestimmt auch die Datenrate (wie schnell müssen Daten fließen) und die Bilderfolge (24, 25, 30, 50, 60 fps je nach Standard und Anwendung)."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Full-HD (1920 × 1080) mit 25 Bildern pro Sekunde, Stereo (2 Kanäle), 8 Bit pro Kanal. Wie viele Megabyte pro Sekunde ist das (3 Bytes pro Pixel für RGB)? Eine Sendung dauert 90 Minuten. Wie viel Gigabyte braucht das?",
          "hinweis": "1920 · 1080 · 3 Bytes · 25 fps : 1.000.000. Dann mal 5400 Sekunden : 1.000.000.000.",
          "felder": [
            {
              "label": "Megabyte pro Sekunde",
              "einheit": "MB/s",
              "loesung": 155.52,
              "tol": 0.1
            },
            {
              "label": "90-Minuten-Sendung",
              "einheit": "GB",
              "loesung": 840,
              "tol": 1
            }
          ],
          "erklaerung": "1920 · 1080 · 3 · 25 = 155.520.000 Bytes/s ≈ 155,5 MB/s. 155.520.000 · 5400 s = 839.808.000.000 Bytes ≈ 840 GB. Das ist riesig – deshalb komprimiert man mit H.264 oder H.265 (10:1 bis 50:1)."
        },
        {
          "typ": "rechnen",
          "frage": "4K (3840 × 2160) braucht pro Pixel das Vierfache der Daten als Full-HD. Eine 4K-Sendung in Full-HD-Auflösung kopiert (nicht wirklich 4K). Wie viel Speicher sparen Sie? Eine 4K-Sendung von 2 Stunden unkomprimiert (H.264 etwa 50:1 Kompression): Wie viel Gigabyte?",
          "hinweis": "4K = 4× Pixel von Full-HD = 4 × 155,52 MB/s ≈ 622 MB/s. 2 Stunden = 7200 s. Dann durch 50 teilen.",
          "felder": [
            {
              "label": "Full-HD statt 4K, Ersparnis",
              "einheit": "%",
              "loesung": 75,
              "tol": 0
            },
            {
              "label": "2 Std. 4K mit H.264",
              "einheit": "GB",
              "loesung": 90,
              "tol": 3
            }
          ],
          "erklaerung": "4K hat 4× Pixel, also 4× Speicher: rund 622 MB/s, in 90 Minuten etwa 3.360 GB ohne Kompression. Full-HD ist 1/4 davon, spart also 75 %. Für 2 Stunden sind es 622 MB/s · 7200 s ≈ 4.480 GB; mit H.264 (50:1) bleiben etwa 90 GB."
        },
        {
          "typ": "wahl",
          "frage": "Warum zeigen sich alte SD-DVDs auf modernen 4K-Fernsehern \"pixelig\", während 4K-Inhalte scharf sind?",
          "optionen": [
            {
              "t": "Weil SD nur 720 × 480 (oder 720 × 576) hat und der 4K-TV das auf 3840 × 2160 hochskaliert. Das ist wie Zoomen – die 480 Zeilen werden gestreckt, das sieht pixelig aus. 4K-Inhalte haben native 2160 Zeilen und mehr Details.",
              "ok": true
            },
            {
              "t": "Weil alte Fernseher schlechter waren.",
              "ok": false,
              "warum": "Das ist nicht der Grund. Der Grund ist die Auflösung."
            },
            {
              "t": "Weil DVD-Spieler langsamer sind.",
              "ok": false,
              "warum": "Die Geschwindigkeit zählt nicht für die Bildschärfe."
            },
            {
              "t": "Weil 4K-Inhalte das digitale Zoomen nutzen.",
              "ok": false,
              "warum": "Das Gegenteil: SD nutzt digitales Zoomen auf dem TV, 4K nutzt native Pixel."
            }
          ],
          "erklaerung": "SD (720 × 480) auf einen 4K-TV (3840 × 2160) hochskaliert ist wie ein 100×100 Pixel Bild auf 480×480 zu zeigen – pixelig. Nativ 4K mit 3840 × 2160 zeigt jedes Detail scharf."
        }
      ]
    },
    {
      "id": "Mk2",
      "titel": "Bilderfolge: 24 fps Film, 25 fps PAL-Fernsehen, 60 fps Sport",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Schmidt, Professionelle Videotechnik, Kap. 1 (Standards, Bilderfolge); Standards nach ITU, SMPTE",
      "lernziel": "Verstehen, warum verschiedene Bilderfolgen für verschiedene Inhalte genutzt werden.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jede Bildfrequenz hat ihren Grund",
          "absaetze": [
            "Film nutzt 24 fps (seit den 1920ern, Kino-Standard). PAL-Fernsehen (Europa, Afrika, Teile Asiens) nutzt 25 fps, NTSC (USA, Japan) nutzt 29,97 fps (aus Gründen der Farbfernsehen-Kompatibilität). Hochfrequenz-Video nutzt 50 fps (PAL) oder 60 fps (NTSC) für weniger Bewegungsunschärfe – wichtig für Sport, Spiele, schnelle Verfolgungen.",
            "Je höher die Bilderfolge, desto größer die Datenmenge, desto teurer die Speicherung und Übertragung. 24 fps spart Speicher und ist für Film ausreichend (das Auge nimmt 24 unterschiedliche Bilder pro Sekunde als Bewegung wahr). Sport mit 50/60 fps zeigt schnelle Bewegungen schärfer."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Filmsequenz mit 24 fps, Full-HD, Stereo, H.264-Kompression etwa 10:1. Wie viel Speicher pro Sekunde? Ein Film-Clip dauert 2 Minuten. Eine 50-fps-Variante (Sport) mit gleicher Kompression: Wie viel Speicher für die gleichen 2 Minuten?",
          "hinweis": "Full-HD unkomprimiert ≈ 155 MB/s. 24 fps : 25 fps · 155 MB/s : 10. Dann mal 120 s. 50 fps Version: gleich, aber 50 fps statt 24.",
          "felder": [
            {
              "label": "24-fps Film pro Sekunde",
              "einheit": "MB",
              "loesung": 15.55,
              "tol": 0.1
            },
            {
              "label": "2-Min Film 24 fps",
              "einheit": "GB",
              "loesung": 1.87,
              "tol": 0.1
            },
            {
              "label": "2-Min Sport 50 fps",
              "einheit": "GB",
              "loesung": 3.9,
              "tol": 0.2
            }
          ],
          "erklaerung": "24 fps Full-HD ≈ 1920 · 1080 · 3 · 24 : 10 : 1.000.000 ≈ 15,55 MB/s (H.264 10:1). 2 Min = 120 s · 15,55 ≈ 1,87 GB. 50 fps Version: 50:24 × 1,87 ≈ 3,9 GB. Der Preis für weniger Bewegungsunschärfe ist doppelt so große Datei."
        },
        {
          "typ": "wahl",
          "frage": "Warum zeigt ein Sportereignis auf TV mit 50/60 fps flüssiger aus als ein Film mit 24 fps, auch wenn der Film auf der gleichen Auflösung gezeigt wird?",
          "optionen": [
            {
              "t": "Weil 50/60 fps pro Sekunde mehr Bilder zeigen. Mit 24 fps kann das Auge bei schnellen Bewegungen Zitterungen sehen (Motion Blur). Mit 50 fps sind die Übergänge flüssiger.",
              "ok": true
            },
            {
              "t": "Weil Sportkameras bessere Sensoren haben.",
              "ok": false,
              "warum": "Das ist nicht der Grund. Die Bilderfolge zählt."
            },
            {
              "t": "Weil der Fernseher 50/60 Hz nutzt.",
              "ok": false,
              "warum": "Der TV nutzt 50/60 Hz, aber der Film ist bei 24 fps auch gezittert, wenn er nativ so gesendet wird."
            },
            {
              "t": "Weil Sport schneller abläuft.",
              "ok": false,
              "warum": "Sport läuft nicht schneller ab. Aber schnelle Bewegungen zeigen Bewegungsunschärfe bei niedriger fps."
            }
          ],
          "erklaerung": "Das menschliche Auge sieht Bewegung wegen Trägheit. Bei 24 fps sind die Sprünge zwischen Frames größer – bei schnellen Bewegungen sieht man Flackern. 50/60 fps reduziert die Sprünge, Bewegungen sehen flüssiger aus. Deshalb Film = 24 fps, Sport = 50/60 fps."
        }
      ]
    },
    {
      "id": "Mk3",
      "titel": "Dynamikumfang und Belichtung: Von dunkelster bis hellster Stelle",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Schmidt, Professionelle Videotechnik, Kap. 2 (Aufnahmetechnik, Dynamikumfang); Zahlen konstruiert",
      "lernziel": "Verstehen, wie die Kamera Licht von dunkel bis hell erfasst.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Kamera sieht weniger als ein Auge",
          "absaetze": [
            "Das menschliche Auge sieht einen Dynamikumfang (Verhältnis hellst zu dunkelst) von etwa 100.000:1 (rund 17 Blendenstufen). Eine HD-TV-Kamera sieht etwa 1.000:1 (10 Blendenstufen). Das heißt: In einer Szene mit Fenster (hell) und Schrank (dunkel) muss die Kamera entscheiden: Belichte auf das Fenster (dann ist der Schrank schwarz) oder auf den Schrank (dann ist das Fenster weiß). Das ist der Belichtungs-Trade-off.",
            "Mit HDR (High Dynamic Range, moderne 4K-Kameras) sind es 100.000:1 oder mehr – fast wie das Auge. Aber auch HDR hat Grenzen, und die Speicherung ist größer."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Blendenstufe verdoppelt oder halbiert das Licht. Blende 1:1,4 lässt doppelt so viel Licht durch wie Blende 1:2. Eine Szene mit Fenster (500 Lux) und Schrank (5 Lux) – wie viele Blendenstufen Unterschied? Eine Kamera mit 10 Blendenstufen Dynamikumfang: Welche Stelle (Fenster oder Schrank) wird überexponiert (weiß) oder unterexponiert (schwarz)?",
          "hinweis": "Dynamikumfang = log₂(hellst : dunkelst) = log₂(500 : 5) = log₂(100). 2¹⁰ = 1024 ≈ 100. Die Kamera kann 10 Stufen, die Szene braucht nur etwa 6,6; sie passt also gut hinein.",
          "felder": [
            {
              "label": "Blendenstufen Unterschied",
              "einheit": "−",
              "loesung": 6.64,
              "tol": 0.1
            }
          ],
          "erklaerung": "500 : 5 = 100 = 2^x. x = log₂(100) ≈ 6,64 Blendenstufen. Eine Kamera mit 10 Stufen kann das speichern, mit Reserve. Kritisch wird es erst, wenn die Szene mehr als 10 Stufen umfasst; dann muss man sich zwischen Fenster und Schrank entscheiden."
        },
        {
          "typ": "wahl",
          "frage": "Warum zeigen sich weiße Hemden im Fernsehen manchmal überstrahlt (leuchtend weiß) und schwarze Anzüge manchmal tintenschwarz, auch wenn der Moderator live dort sitzt?",
          "optionen": [
            {
              "t": "Weil die Kamera nicht den ganzen Dynamikumfang des Auges hat. Der Hemdenbereich reizt die Sensoren (Übersteuerung), der Anzugbereich ist dunkel unterbelichtet.",
              "ok": true
            },
            {
              "t": "Weil die Beleuchtung im Studio schlecht ist.",
              "ok": false,
              "warum": "Das ist ein Grund, aber das ist genau das Dynamikumfang-Problem."
            },
            {
              "t": "Weil alte Kameras schlechter sind.",
              "ok": false,
              "warum": "Alte HD-Kameras haben etwa 10 Stufen, 4K-HDR etwa 14. Der Unterschied erklärt ein Teil."
            },
            {
              "t": "Weil der Moderator zu helle Kleidung trägt.",
              "ok": false,
              "warum": "Der Moderator sitzt vor der Kamera, die Kamera ist schuld, nicht die Kleidung."
            }
          ],
          "erklaerung": "Studio-Beleuchtung muss den Dynamikumfang der Kamera (etwa 10 Stufen, 1000:1) beachten. Licht auf hellst und dunkelst darf sich nicht um mehr als 10 Blendenstufen unterscheiden, sonst überbelichtet oder unterbelichtet etwas. HDR-Kameras (14+ Stufen) sind flexibler."
        }
      ]
    },
    {
      "id": "Mk4",
      "titel": "Drei-Chip gegen Ein-Chip: Professionelle Unterschiede",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Schmidt, Professionelle Videotechnik, Kap. 2 (Sensoren, Optik); Zahlen konstruiert",
      "lernziel": "Verstehen, warum professionelle Kameras drei Sensoren haben.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Kamera hat einen oder drei Sensoren",
          "absaetze": [
            "Eine preiswerte Kamera (Smartphone, Consumer) hat einen Chip (Sensor), der rot, grün und blau (Bayer-Filter) gemischt erfasst – das Bild wird interpoliert. Eine professionelle Kamera (Broadcast, Film) hat drei Chips: einen für Rot (R), einen für Grün (G), einen für Blau (B). Das Licht wird mit einem dichroitischen Prisma aufgespalten, jeder Chip kriegt die reine Farbe. Das Ergebnis ist schärfer und präziser.",
            "Drei-Chip-Kameras kosten das Fünffache, sind schwerer und brauchen mehr Licht. Aber: Jeder Chip mit voller Auflösung (Full Resolution) statt Interpolation. Das ist der Unterschied zwischen Consumer und Broadcast."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Ein-Chip oder Drei-Chip?",
          "kategorien": [
            "Ein-Chip (Consumer)",
            "Drei-Chip (Professionell)"
          ],
          "items": [
            {
              "t": "Eine Smartphonekamera (klein, preiswert).",
              "k": 0
            },
            {
              "t": "Eine Kamera für eine Fernsehsendung (Broadcast).",
              "k": 1
            },
            {
              "t": "Eine Action-Kamera (GoPro, Helm-Kamera).",
              "k": 0
            },
            {
              "t": "Eine Filmkamera für einen Spielfilm (Hollywood).",
              "k": 1
            },
            {
              "t": "Eine Überwachungskamera (security).",
              "k": 0
            }
          ],
          "hinweis": "Ein-Chip: preiswert, kompakt, Interpolation nötig. Drei-Chip: teuer, schwer, vollständige Farbinformation, professionelle Qualität.",
          "erklaerung": "Consumer-Geräte optimieren auf Preis und Größe. Broadcast und Film optimieren auf Qualität – und Drei-Chip liefert die beste Farbauflösung."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Ein-Chip-Kamera mit Bayer-Filter: 1920 × 1080 Pixel, aber nur 1/4 der Pixel sind rot, 1/4 sind blau, 1/2 sind grün (Bayer-Muster). Die rote Komponente wird interpoliert: 1920 × 1080 : 4 = ? rote Sensoren. Eine Drei-Chip-Kamera hat 1920 × 1080 rote Sensoren. Der Unterschied?",
          "hinweis": "Ein-Chip rot: 1920 · 1080 : 4 = 518.400. Drei-Chip: 1920 · 1080 = 2.073.600 rot.",
          "felder": [
            {
              "label": "Ein-Chip rote Sensoren",
              "einheit": "−",
              "loesung": 518400,
              "tol": 0
            },
            {
              "label": "Drei-Chip rote Sensoren",
              "einheit": "−",
              "loesung": 2073600,
              "tol": 0
            },
            {
              "label": "Faktor Unterschied",
              "einheit": "×",
              "loesung": 4,
              "tol": 0
            }
          ],
          "erklaerung": "Ein-Chip hat nur 1/4 echte rote Sensoren; der Rest wird berechnet. Drei-Chip hat alle roten Sensoren echt. Das ist 4× mehr Information für rot – und besser für Farbgenauigkeit, besonders bei roten und blauen Objekten (z. B. Flaggen, Uniformen)."
        }
      ]
    },
    {
      "id": "Mk5",
      "titel": "Signal und Synchronisation: Warum Bildsignal nötig ist",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Schmidt, Professionelle Videotechnik, Kap. 1 (Bildsignale, Synchronisation); Standards nach ITU, SMPTE",
      "lernziel": "Verstehen, wie Kamera und Monitor synchronisiert werden.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Bild wird Zeile für Zeile gesendet",
          "absaetze": [
            "Das Bildsignal sendet nicht einfach die Farben. Es sendet: eine Bildreihe (1920 × 1080), dann ein Synchronisationssignal (Hsync, Vsync), das dem Monitor sagt, dass eine neue Zeile kommt, dann dass ein neues Bild kommt. Ohne Sync würde der Monitor nicht wissen, wo eine Zeile endet und die nächste beginnt.",
            "Das ist nicht nur Farb-Information, sondern auch Zeit-Information. Bei Live-Übertragung (Fernsehen) müssen Kamera und Monitor synchron sein, sonst zittert das Bild. Deshalb: Genlock (synchronisieren alle Kameras einer Sendung auf das gleiche Bildsignal)."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Sendung zeigt mehrere Kameras (Studioaufnahme). Alle drei Kameras müssen zum gleichen Zeitpunkt ein Bild liefern, sonst gibt es beim Schnitt Sprünge. Die Genlock-Referenz ist das 25-fps-Bildtakt-Signal (PAL). Welches Zeitintervall zwischen zwei Bildern (in Millisekunden)? Drei Kameras, jede mit einer Versatz von 1 ms (Laufzeit Kabel): Wie groß ist der sichtbare Versatz auf dem Monitor (1920 Pixel Breite)?",
          "hinweis": "Bildintervall = 1 : 25 = 40 ms. 1 ms Versatz auf 40 ms Bildrate = Versatz : Bildbreite. 1 ms : 40 ms = 1 : 40 der Bildbreite.",
          "felder": [
            {
              "label": "Bildintervall",
              "einheit": "ms",
              "loesung": 40,
              "tol": 0
            },
            {
              "label": "Versatz 1 ms in Pixeln",
              "einheit": "Pixel",
              "loesung": 48,
              "tol": 0
            }
          ],
          "erklaerung": "25 fps = 40 ms pro Bild. 1 ms Versatz = 1:40 des Bildes = 1920 : 40 = 48 Pixel. Der Schnitt zeigt einen 48-Pixel-Versatz zwischen Kameras – sichtbar! Deshalb Genlock: alle Kameras müssen zum gleichen Hsync / Vsync synchronisiert sein."
        },
        {
          "typ": "wahl",
          "frage": "Warum kann man nicht einfach drei USB-Kameras in einen Computer stecken und alle drei gleichzeitig aufnehmen, ohne Genlock?",
          "optionen": [
            {
              "t": "Weil die USB-Kameras unabhängig sind und nicht synchronisiert werden. Jede Kamera hat ihren eigenen Takt. Beim Schnitt zittern die Übergänge zwischen Kameras.",
              "ok": true
            },
            {
              "t": "Weil USB zu langsam ist.",
              "ok": false,
              "warum": "USB 3.0 und höher ist schnell genug für Video."
            },
            {
              "t": "Weil Consumer-Kameras schlecht sind.",
              "ok": false,
              "warum": "Das ist nicht der Grund. Auch gute USB-Kameras haben unabhängige Takte."
            },
            {
              "t": "Weil Genlock ein professionelles Merkmal ist.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil die USB-Kameras unabhängig sind und nicht synchronisiert werden."
            }
          ],
          "erklaerung": "Professional Broadcast nutzt Genlock: alle Geräte (Kameras, Mischer, Recorder) synchronisieren sich auf ein gemeinsames Referenzsignal (Bildtakt). USB-Kameras sind asynchron, das führt zu Jitter und Zittern beim Schnitt. Deshalb in Studios SDI oder über professionelle Genlock-Netzwerke."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Mk6",
      "titel": "Live-Übertragung und Streaming (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Chemnitz, Bachelor Print and Media Technology (2010). Modulhandbuch nicht ausführlich gelesen; Anfangsinhalte aus Studienordnung und Schmidt-Lehrbuch.",
    "punkte": [
      "Im 1. Semester stehen Module aus zwei Säulen: Technik (Elektronik, Messtechnik, Optik) und Media-Grundlagen (Bildformate, Farbe, Videostandards).",
      "Die Regelstudienzeit beträgt sechs Semester für den Bachelor.",
      "Typische Projekte sind: Studioaufbau, Videoaufnahmen, Bildbearbeitung, Live-Übertragung, Streaming-Systeme.",
      "Zugang: allgemeine oder fachgebundene Hochschulreife.",
      "Das Fach hat rund 6.686 Studierende, etwa 38 % Frauen und 12 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Medientechnik ist ein technisches Fach; typischer Aufwand 30 LP pro Semester, davon etwa 70 % Technik/Elektronik, 30 % Medien/Video."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Handwerk ist nötig.",
        "Wer nur Theorie liebt, wird im Labor schwach. Kameras, Mischer, Lichttechnik – alles braucht Anfassen und Troubleshooting."
      ],
      [
        "Alte und neue Standards nebeneinander.",
        "SDI und HDMI existieren parallel. analog und digital nebeneinander. Wer SDI-Stecker nicht kennt, bleibt im Studio verloren."
      ],
      [
        "Licht ist die Hälfte der Arbeit.",
        "Eine schöne Kamera filmt nichts ohne gutes Licht. Studio-Beleuchtung ist Handwerk und Physik."
      ],
      [
        "Standards ändern sich langsam.",
        "ITU-Standards seit den 1950ern, SMPTE seit den 1920ern. Wer ein Fernsehstudio baut, liest Standards – nicht erfindet sie neu."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "4",
        ",",
        "6",
        " ",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "I",
        "n",
        "g",
        "e",
        "n",
        "i",
        "e",
        "u",
        "r",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ")",
        ".",
        " ",
        "F",
        "a",
        "c",
        "h",
        "z",
        "a",
        "h",
        "l",
        " ",
        "f",
        "ü",
        "r",
        " ",
        "M",
        "e",
        "d",
        "i",
        "e",
        "n",
        "t",
        "e",
        "c",
        "h",
        "n",
        "i",
        "k",
        " ",
        "n",
        "i",
        "c",
        "h",
        "t",
        " ",
        "b",
        "e",
        "l",
        "e",
        "g",
        "t",
        ";",
        " ",
        "G",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "i",
        "s",
        "t",
        " ",
        "d",
        "e",
        "r",
        " ",
        "M",
        "a",
        "ß",
        "s",
        "t",
        "a",
        "b",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt typische Einsatzfelder: Fernsehstationen (Öffentliche Rundfunk, Private), Filmproduktion (Studios, Post-Production), Live-Events (Sport, Konzerte), Streaming-Plattformen (YouTube, Netflix), Broadcast-Equipment-Hersteller.",
      "Firmen wie Grass Valley, Sony, Panasonic und Rohde & Schwarz bauen Broadcast-Equipment – sie suchen Ingenieure.",
      "Eine Stellen- oder Gehaltszahl speziell für Medientechnik liegt hier nicht vor. Für die Gruppe Ingenieurwissenschaften (Bachelor Uni) schätzt das DZHW eine Abbruchquote von 35 %; Fachwerte nur für Maschinenbau (33 %), Elektrotechnik (44 %), Informatik (42 %)."
    ],
    "zahlen": [
      [
        "6.686",
        "Studierende der Medientechnik (Wintersemester 2025/26)"
      ],
      [
        "6",
        "Semester Regelstudienzeit (Bachelor)"
      ],
      [
        "1920 × 1080",
        "Auflösung Full-HD (Standard seit 2000ern)"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Bachelor Print and Media Technology, TU Chemnitz (2010); Schmidt, Professionelle Videotechnik – Grundlagen, Filmtechnik, Fernsehtechnik, Geräte- und Studiotechnik in SD, HD, UHD, HDR, IP (Springer Vieweg, 2021)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "medienwissenschaft",
  "name": "Medienwissenschaft",
  "farbe": "#e88b7b",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<rect x=\"3\" y=\"4\" width=\"8\" height=\"12\"/><rect x=\"13\" y=\"6\" width=\"8\" height=\"10\"/><path d=\"M4 10h6M14 12h6\"/><circle cx=\"20\" cy=\"12\" r=\"1\"/>",
  "dozent": "Frau Dr. Fröhlich",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Verstehen, wie Medien Wirklichkeit formen – und formen dich.",
  "arbeitsweise": {
    "titel": "Wie Medienwissenschaft arbeitet",
    "absaetze": [
      "Medienwissenschaft fragt: Wie arbeiten Medien? Wie formen sie unsere Wahrnehmung? Was ist der Unterschied zwischen Film und Fernsehen, zwischen Print und Digital, zwischen Wahrheit und Fiktion? Das Fach verbindet Mediengeschichte (Wie ist das Fernsehen entstanden?), Medientheorie (Was tun Medien mit uns?) und Medienanalyse (Wie liest man einen Film?).",
      "Im ersten Studienjahr wird Basis-Wissen gelegt: Mediengeräte, Genres, Narration. Dann folgen Bildanalyse und erste Produktionen (Video, Audio, Grafik).",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Mediengeräte und ihre Effekte: Papier vs. Bildschirm.",
      "Genre und Konvention: Warum sieht man Liebesfilm anders als Horrorfilm?",
      "Narration: Wie erzählt ein Film oder Roman eine Geschichte?",
      "Repräsentation und Bias: Wie werden Menschen in Medien dargestellt?",
      "Medienwirkung: Macht Medien-Nutzung süchtig oder schlau?"
    ],
    "fussnote": "Quellen: Studienordnung BA Kommunikationswissenschaft (Medienforschung), TU Chemnitz (2024); Einführungsbuch Rusch (Hrsg.), Einführung in die Medienwissenschaft (2007). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Md1",
      "titel": "Was ist ein Medium?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Medientheorie (McLuhan, Kittler); Beispiele konstruiert",
      "lernziel": "Medium als Überbringer und Prägekraft verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Medium ist nicht die Botschaft, aber es färbt sie",
          "absaetze": [
            "Ein Medium ist ein Werkzeug, das Informationen überträgt: Papier, Radio, Fernsehen, Internet. Jedes Medium hat Stärken und Schwächen. Papier erlaubt langes Lesen, aber kein Livefeeling. Radio ist Sprachraum, Fernsehen ist Bild + Ton. Das Internet kann alles, aber es zersplittert die Aufmerksamkeit.",
            "Marshall McLuhan sagte \"The medium is the message\": Die Art der Übertragung prägt die Botschaft stärker als der Inhalt. Ein Liebesgeständnis per Brief wirkt anders als per Snap-Video. Die Medienform gab vor, wie wir die Welt sehen."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welches Medium hat welche Stärke?",
          "paare": [
            {
              "links": "Lesen eines Romans über 300 Seiten; tiefes Verständnis einer Figur.",
              "rechts": "Papier / Buch"
            },
            {
              "links": "Eine politische Rede mit Bilder und Musik; Emotionale Wirkung.",
              "rechts": "Film / Fernsehen"
            },
            {
              "links": "Eine Breaking News; schnelle Verbreitung an Millionen.",
              "rechts": "Internet / Social Media"
            },
            {
              "links": "Ein Hörbuch; Multitasking (Autofahren, zuhören).",
              "rechts": "Audio / Podcast"
            },
            {
              "links": "Eine Infografik; Daten verständlich machen.",
              "rechts": "Grafik / Dataviz (hybrid)"
            }
          ],
          "erklaerung": "Jedes Medium hat ein anderes Tempo, eine andere Tiefe, eine andere Publizität."
        },
        {
          "typ": "wahl",
          "frage": "Warum wirkt ein Video von einer Tragödie stärker als ein Zeitungsbericht?",
          "optionen": [
            {
              "t": "Weil das Video Authentizität suggeriert (du siehst es selbst), und Bilder + Ton wirken auf Emotion, nicht nur Verstand.",
              "ok": true
            },
            {
              "t": "Weil Video billiger herzustellen ist.",
              "ok": false,
              "warum": "Das ist ein Grund, nicht die Wirkung."
            },
            {
              "t": "Weil Menschen nicht gerne lesen.",
              "ok": false,
              "warum": "Manche nicht, aber das ist nicht der Kern-Grund."
            },
            {
              "t": "Weil Video die einzige Wahrheit ist.",
              "ok": false,
              "warum": "Video kann lügen wie Text; es wirkt nur authentischer."
            }
          ],
          "erklaerung": "Video hat eine Unmittelbarkeit, die Text nicht hat. Das ist nicht böse, aber es ist mächtig und manipulierbar."
        }
      ]
    },
    {
      "id": "Md2",
      "titel": "Genre und Erwartungshaltung",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Filmtheorie und Genreforschung; Beispiele konstruiert",
      "lernziel": "Genre als Vertrag zwischen Zuschauer und Film verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jedes Genre macht Versprechen",
          "absaetze": [
            "Horror verspricht: Du wirst erschreckt. Liebesfilm verspricht: Zwei Leute verstehen sich am Ende. Western verspricht: Ein Konflikt zwischen Gut und Böse wird geklärt. Wenn der Film das Versprechen bricht (Happy Ending bei Horror), ist der Zuschauer verwirrt oder verärgert.",
            "Genre ist ein Vertrag: Der Zuschauer erkennt Codes (Musik, Beleuchtung, Schnitt, Dialoge) und weiß, was ihm bevorsteht. Das ist nicht schlecht; es ist Wirtschaft und Spiellust. Manchmal brechen Regisseure den Vertrag bewusst auf."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Szene passt zu welchem Genre?",
          "kategorien": [
            "Passt",
            "Passt nicht"
          ],
          "items": [
            {
              "t": "Horror: Ein Mensch wacht allein in einem dunkeln Haus auf, hört Geräusche.",
              "k": 0
            },
            {
              "t": "Liebesfilm: Das Paar trennt sich, weil sie zu unterschiedlich sind.",
              "k": 1
            },
            {
              "t": "Western: Der Sheriff schießt den Schurken nieder.",
              "k": 0
            },
            {
              "t": "Komödie: Der Chef fällt beim Präsentieren hin und alle lachen.",
              "k": 0
            },
            {
              "t": "Thriller: Der Detektiv findet sofort den Mörder auf Seite 20.",
              "k": 1
            }
          ],
          "hinweis": "Genre hat Konventionen. Horror = Angst, Liebe = Hoffnung, Western = Konflikt-Klärung, Komödie = Lachen, Thriller = Spannung bis Schluss.",
          "erklaerung": "Heuristik: Erfüllt die Szene die emotionale Erwartung des Genres?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Filmproduktion dreht einen Film und zeigt zwei Versionen: Version A ist Horror (düster, Jump Scares, Musik), Version B ist Komödie (gleiche Szenen, aber mit lustigem Timing, Musik, Zoom). Eine Test-Gruppe (100 Personen) schaut beide. Bei Horror sind 70 erschrocken; bei Komödie sind 60 amüsiert. Der gleiche Rohfilm wirkt anders – warum?",
          "hinweis": "Vergleiche die Reaktions-Rates: Angst bei Horror 70%, Lachen bei Komödie 60%.",
          "felder": [
            {
              "label": "Horror: Angst-Rate",
              "einheit": "%",
              "loesung": 70,
              "tol": 0
            },
            {
              "label": "Komödie: Amüsement-Rate",
              "einheit": "%",
              "loesung": 60,
              "tol": 0
            },
            {
              "label": "Same film, different genre = different effect?",
              "einheit": "ja=1, nein=0",
              "loesung": 1,
              "tol": 0
            }
          ],
          "erklaerung": "Ja, der gleiche Rohfilm wirkt unterschiedlich, je nachdem wie er geschnitten, vertont und beleuchtet wird. Genre ist nicht im Stoff, sondern in der Gestaltung. Das zeigt die Macht der formalen Mittel."
        },
        {
          "typ": "wahl",
          "frage": "Warum halten sich Genres so stabil? (Horror seit 100 Jahren, Liebesfilm seit 100 Jahren, Western seit 100 Jahren)",
          "optionen": [
            {
              "t": "Weil die emotionalen Grundbedürfnisse stabil sind: Angst, Hoffnung auf Liebe, Kampf zwischen Gut und Böse. So lange Menschen diese Gefühle haben, gibt es diese Genres.",
              "ok": true
            },
            {
              "t": "Weil Filme teuer sind.",
              "ok": false,
              "warum": "Das ist kein Grund für Genre-Stabilität; es ist ein Grund für Risiko-Vermeidung."
            },
            {
              "t": "Weil Regisseure alte Filme kopieren.",
              "ok": false,
              "warum": "Sie orientieren sich daran, aber es ist tiefer als Nachahmung."
            },
            {
              "t": "Weil Hollywood dominiert.",
              "ok": false,
              "warum": "Hollywood verstärkt es, aber Genre existierte vor Hollywood."
            }
          ],
          "erklaerung": "Genre ist nicht etwas Arbiträres; es ist eine Reaktion auf dauerhafte menschliche Gefühle und Konflikte. Deshalb überdauern sie."
        }
      ]
    },
    {
      "id": "Md3",
      "titel": "Repräsentation und Bias in Medien",
      "dauer": "ca. 20 Min.",
      "quelle": "nach kritischen Medienanalysedatenforschung; Beispiele konstruiert",
      "lernziel": "Erkenne, wie Medien Gruppen darstellen und wen sie ignorieren.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Medien zeigen nicht die Welt, sondern eine Auswahl",
          "absaetze": [
            "Welche Berufe sieht man in Serien? Oft: Arzt, Anwalt, Polizei, Lehrer. Wenig: Schreiner, Busfahrer, Putzfrau. Das ist Repräsentation. Welche Kulturen? Oft: weiß, wohlhabend. Wenig: arm, nicht-europäisch. Welche Körper? Oft: schlank, jung, ohne Behinderung. Das ist Bias.",
            "Repräsentation prägt Verständnis: Wenn alle Schurken dunkel sind, vergisst der Zuschauer die weißen Schurken. Wenn alle Frauen jung sind, wirkt Älterwerden wie ein Fehler. Medienvertreter mit Bias haben Macht."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Fernsehserie zeigt über alle Episoden insgesamt 50 Berufsdarstellungen: 20 Ärzte, 12 Anwälte, 8 Polizisten, 5 Handwerker, 5 Arbeitslose. Die reale Verteilung ist 5 % Ärzte, 2 % Anwälte, 2 % Polizisten, 25 % Handwerker, 5 % Arbeitslose. Welche Gruppe ist überrepräsentiert, welche unterschätzt?",
          "hinweis": "Vergleiche Serien-Rate mit Realität.",
          "felder": [
            {
              "label": "Ärzte: Anteil in der Serie",
              "einheit": "%",
              "loesung": 40,
              "tol": 2
            },
            {
              "label": "Handwerker: Anteil in der Serie",
              "einheit": "%",
              "loesung": 10,
              "tol": 2
            },
            {
              "label": "Unterschätzt am meisten:",
              "einheit": "Handwerker",
              "loesung": 0,
              "tol": 0
            }
          ],
          "erklaerung": "Serie: Ärzte 40 %, Anwälte 24 %, Polizisten 16 %, Handwerker 10 %, Arbeitslose 10 %. Realität: Ärzte 5 %, Anwälte 2 %, Polizisten 2 %, Handwerker 25 %, Arbeitslose 5 %. Ärzte und Anwälte sind überrepräsentiert (8x, 12x), Handwerker unterschätzt (2,5x weniger). Das formt das Verständnis: Prestige-Berufe sichtbar, Handwerk unsichtbar."
        },
        {
          "typ": "zuordnen",
          "frage": "Welche Art von Bias liegt vor?",
          "paare": [
            {
              "links": "Eine Serie zeigt immer Arme als kriminell und Reiche als Opfer.",
              "rechts": "Klassen-Bias"
            },
            {
              "links": "Frauen werden in Naturwissenschaften fast nicht gezeigt; Männer dominieren.",
              "rechts": "Geschlechts-Bias"
            },
            {
              "links": "Menschen mit Behinderung kommen als \"inspirational porn\" vor (überwindend) oder gar nicht.",
              "rechts": "Bias durch Stereotypisierung oder Auslassung"
            },
            {
              "links": "Menschen mit African Heritage werden überrepräsentiert in Rollen als Sportstars oder Sänger, unterrepräsentiert als Lehrer oder Ärzte.",
              "rechts": "Stereotype-Bias (ethnische Fachzuweisung)"
            },
            {
              "links": "Alte Menschen kommen als weise Großmütter vor oder als senile Objekte, nicht als Karriereleute.",
              "rechts": "Alters-Bias"
            }
          ],
          "erklaerung": "Bias ist Auswahl + Verdichtung. Auswahlbias (wer wird gezeigt) und Verdichtungs-Bias (in welcher Rolle)."
        },
        {
          "typ": "wahl",
          "frage": "Sollten Medien ihre Repräsentation ändern, um vielfältiger zu sein?",
          "optionen": [
            {
              "t": "Ja, aber nicht erzwungen: Authentische Vielfalt (echte Vielfalt im Drehbuch, echte Darsteller) ist überzeugender als Quote-Besetzung.",
              "ok": true
            },
            {
              "t": "Ja, Vielfalt ist das Ziel.",
              "ok": false,
              "warum": "Vielfalt ist kein Ziel per se; Authentizität ist das Ziel."
            },
            {
              "t": "Nein, künstlerische Freiheit ist wichtiger.",
              "ok": false,
              "warum": "Künstlerische Freiheit ist wichtig, aber sie hat Nebenwirkungen auf die Gesellschaft."
            },
            {
              "t": "Es kommt auf das Genre an.",
              "ok": false,
              "warum": "Es kommt auf den Effekt an: Was lernen Zuschauer über die Welt?"
            }
          ],
          "erklaerung": "Medien haben eine Verantwortung: Sie lehren implizit, wer sichtbar ist, wer mächtig, wer arm, wer kriminell. Wer diese Macht nutzt, sollte sich fragen: Wer fehlt? Warum?"
        }
      ]
    },
    {
      "id": "Md4",
      "titel": "Bildanalyse: Wie ein Foto lügt (zäh)",
      "dauer": "ca. 25 Min.",
      "quelle": "nach kritischer Bildwissenschaft; Beispiele konstruiert",
      "lernziel": "Erkenne, wie Komposition, Licht und Schnitt die Wahrnehmung steuern.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Kamera zeigt nicht die Wahrheit",
          "absaetze": [
            "Eine Kamera hat ein Objektiv mit Brennweite. Eine Weitwinkel-Linse (20 mm) verzerrt die Perspektive (Ohren groß, Nase klein). Ein Tele-Objektiv (200 mm) bearbeitet den Raum und macht weit entfernte Dinge größer. Dazu kommt Licht: Ein von oben beleuchtetes Gesicht wirkt Autorität, von unten beleuchtet wirkt es unheimlich. Hintergrund: scharfgestellt wirkt nah, unscharf wirkt entfernt.",
            "Diese formalen Mittel sind nicht böse, sondern Werkzeug. Ein Journalist kann einerseits einen Politiker verherrlichen (Gegenlicht, Weitwinkel, dramatische Musik) oder zerstören (Schnappschuss mit schiefer Miene, Unflattering Beleuchtung). Der Rohstoff (die Realität) ist das gleiche, aber die Aussage ist eine andere."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche formale Wahl stärkt, welche schwächt die Darstellung?",
          "kategorien": [
            "Stärkt (macht groß, würdevoll)",
            "Schwächt (macht klein, lächerlich)"
          ],
          "items": [
            {
              "t": "Gegenlicht hinter der Person, dunkle Vordergrund",
              "k": 0
            },
            {
              "t": "Von oben herab fotografiert (Kamera über Kopf)",
              "k": 1
            },
            {
              "t": "Scharf fokussiert auf die Person, Hintergrund unscharf",
              "k": 0
            },
            {
              "t": "Flache Beleuchtung (Blitzlicht), keine Schatten",
              "k": 1
            },
            {
              "t": "Kamera auf Augenhöhe oder leicht darunter, Blick zur Seite",
              "k": 0
            }
          ],
          "hinweis": "Stärkt: Gegenlicht, Augenhöhe, Schärfe auf Person. Schwächt: Von oben, Flachheit, Unflattering Winkel. Das sind Standard-Techniken in Propaganda und Journalismus.",
          "erklaerung": "Merkregel: Wie würdest du deine Feinde fotografieren? So fotografieren andere deine Freunde nicht."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Nachrichtenagentur hat ein Foto eines Politikers: Kamera 30° von oben (Schwächung), schlechte Beleuchtung von links (Schatten), Hintergrund unscharf. Ein anderes Photo von einem Rivalen: Kamera 15° von unten (Verstärkung), Gegenlicht dramatisch, Hintergrund dunkel. Der Journalist arrangiert: Erste zeigen, oder zweite? Die erste schwächt den Rivalen. Warum ist das ein ethisches Problem?",
          "hinweis": "Fotografieren ist nicht neutral; Bildwahl ist Redaktion (Wahrheit wählen).",
          "felder": [
            {
              "label": "Bildwahl ist Meinung",
              "einheit": "ja=1, nein=0",
              "loesung": 1,
              "tol": 0
            },
            {
              "label": "Ethik: beide zeigen, oder eine wählen?",
              "einheit": "1=beide, 2=wahl",
              "loesung": 1,
              "tol": 0
            }
          ],
          "erklaerung": "Bildwahl ist redaktionelle Entscheidung = Meinung. Ein ethischer Journalist würde beide zeigen oder erklären, dass beide nicht echt sind (Beleuchtung, Winkel sind Entscheidungen). Bildauswahl prägt Wahlverhalten. Das ist mächtig."
        },
        {
          "typ": "wahl",
          "frage": "Eine Influencerin postet immer mit bestem Licht, besten Winkeln, besten Make-up. Ist das Lüge?",
          "optionen": [
            {
              "t": "Es ist Kuratierung, nicht Lüge. Aber es schafft eine Illusion, dass Realität so aussieht. Das ist immer noch mächtig.",
              "ok": true
            },
            {
              "t": "Ja, das ist Betrug.",
              "ok": false,
              "warum": "Es ist Auswahl, nicht Betrug (wenn sie nicht sagt, es ist ungefiltert)."
            },
            {
              "t": "Nein, jeder tut das.",
              "ok": false,
              "warum": "Massivität ändert nicht die Effekt."
            },
            {
              "t": "Ja, aber nur weil andere Influencer ehrlicher sind.",
              "ok": false,
              "warum": "Ehrlichkeit wäre, auch ungefilterte Fotos zu zeigen."
            }
          ],
          "erklaerung": "Bildkultur ist Kuratierung. Das ist nicht schlecht, aber es ist nicht Realität. Zuschauer sollten wissen: Was ich sehe, ist Auswahl. Das ist Media Literacy."
        }
      ]
    },
    {
      "id": "Md5",
      "titel": "Mediennutzung und Effekte",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Medienpsychologie; Daten konstruiert",
      "lernziel": "Verstehen, wie Medienkonsum wirkt – auf Aufmerksamkeit, Lernfähigkeit, Schlaf, Stimmung.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Medienkonsum ist nicht neutral",
          "absaetze": [
            "Zu viel Bildschirmzeit (> 3 Stunden pro Tag) ist mit schlechterem Schlaf, geringerer Aufmerksamkeit, höherer Angst (bei Drama, News) und mehr Einsamkeit (Pseudo-Kontakt statt echte Freunde) verknüpft. Zu wenig Bildschirm (< 20 Min. Lesen pro Tag) ist mit geringerer Lesekompetenz verknüpft. Es gibt ein Optimum, wahrscheinlich 60–90 Min. pro Tag, aufgeteilt auf verschiedene Medien.",
            "Algorithmen verstärken Effekte: Wenn du Horror schaust, zeigt dir Netflix mehr Horror. Wenn du politische Videos schaust, zeigt dir YouTube immer Extremeres. Das ist nicht böse, es ist Business. Aber es hat Effekt auf Wahrnehmung, Angst, Isolation."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Schule hat 200 Schüler. Eine Umfrage zeigt: 40 % nutzen Bildschirme > 4 Stunden pro Tag. Von diesen 40 % schlafen 60 % schlecht (< 7 Stunden). Von den 60 % mit normalem Bildschirm-Konsum schlafen 20 % schlecht. Wie viel Prozent aller Schüler schlafen schlecht, aufgebrochen nach Bildschirm-Nutzung?",
          "hinweis": "200 Schüler, 40 % viel Bildschirm, davon 60 % schlecht schlafend. Dann 60 %, davon 20 % schlecht.",
          "felder": [
            {
              "label": "Viel-Bildschirm, schlecht schlafend",
              "einheit": "Schüler",
              "loesung": 48,
              "tol": 0
            },
            {
              "label": "Normal-Bildschirm, schlecht schlafend",
              "einheit": "Schüler",
              "loesung": 24,
              "tol": 0
            },
            {
              "label": "Total schlecht schlafend",
              "einheit": "Schüler",
              "loesung": 72,
              "tol": 0
            },
            {
              "label": "Davon durch Bildschirm beeinflusst? (%), estimate",
              "einheit": "%",
              "loesung": 67,
              "tol": 2
            }
          ],
          "erklaerung": "200 · 0,4 = 80 Schüler viel Bildschirm; 80 · 0,6 = 48 schlecht schlafend. 200 · 0,6 = 120 normal; 120 · 0,2 = 24 schlecht schlafend. Total: 72 schlecht. Anteil Viel-Bildschirm: 48 / 72 = 67 %. Bildschirmzeit ist ein Risikofaktor, aber nicht der einzige."
        },
        {
          "typ": "zuordnen",
          "frage": "Welche Mediennutzung hat welchen Effekt?",
          "paare": [
            {
              "links": "2 Stunden Fernsehen Drama pro Nacht vor dem Schlaf",
              "rechts": "Schlechter Schlaf (Erregung)"
            },
            {
              "links": "30 Minuten Lesen vor dem Schlaf",
              "rechts": "Besser Schlaf (Entspannung)"
            },
            {
              "links": "6 Stunden Handy pro Tag (Instagram, TikTok)",
              "rechts": "Isolation, Angst, Vergleich"
            },
            {
              "links": "1 Stunde YouTube Educational (Sprache, Handwerk) pro Tag",
              "rechts": "Bessere Lernfähigkeit"
            },
            {
              "links": "3 Stunden News-Konsum pro Tag, besonders vor dem Schlaf",
              "rechts": "Angst, Besorgnis"
            }
          ],
          "erklaerung": "Medientyp und Zeit wirken zusammen. Drama + Schlafenszeit = schlecht. Bildung + Mittag = gut. News + vor Schlaf = Angst."
        },
        {
          "typ": "wahl",
          "frage": "Sollte die Schule Bildschirm-Nutzung regulieren?",
          "optionen": [
            {
              "t": "Ja, aber durch Aufklärung (Media Literacy) und Vorbild (Lehrer), nicht durch Verbot.",
              "ok": true
            },
            {
              "t": "Ja, Verbot in der Schule.",
              "ok": false,
              "warum": "Verbot schafft nur Heimlichkeit."
            },
            {
              "t": "Nein, Eltern sollten regeln.",
              "ok": false,
              "warum": "Eltern sind auch belastet und brauchen Hilfe."
            },
            {
              "t": "Nein, Schüler wissen selbst, was gut ist.",
              "ok": false,
              "warum": "Neurowissenschaft zeigt: Hirnentwicklung bis 25; Selbstregulation ist schwer."
            }
          ],
          "erklaerung": "Bildschirmzeit ist wie Ernährung: zu viel Zucker ist schädlich, aber zu wenig ist auch falsch. Das optimale Verhältnis ist Thema der Pädagogik und der Familie, und die Schule kann helfen."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Md6",
      "titel": "Ein Film-Drehbuch analysieren (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Chemnitz, Bachelor Medienkommunikation (2024). Das ist ein reines Medienforschungs-Studium mit Schwerpunkte Film, Fernsehen, Digital. Regelstudienzeit sechs Semester, 180 Leistungspunkte, etwa 35 Stunden pro Woche.",
    "punkte": [
      "Im 1. Semester stehen Einführung in die Medienwissenschaft, Mediengeschichte, Bildanalyse, Praktische Ausbildung (Video, Fotografie, Schnitt).",
      "Das Studium verbindet Theorie (Wie wirkt Film?) mit Praxis (Wie drehe und schneide ich einen Film?).",
      "Praktika und Produktionen sind integral; viele Studierende arbeiten in Filmproduktion oder Sendeanstalten.",
      "Typische Orte: Fernsehsendeanstalten, Filmproduktion, Filmfestivals, Streaming-Dienste, Werbung, Dokumentation, Archiv.",
      "Das Fach hat rund 13.350 Studierende, etwa 74 % Frauen und 10 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Das Studium hat 180 LP, also 5.400 Stunden insgesamt; pro Semester etwa 900 Stunden oder 35 Stunden pro Woche über 26 Wochen."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Medien sind mächtig und formen die Welt.",
        "Dein Job ist, diese Macht zu verstehen und verantwortungsvoll zu nutzen."
      ],
      [
        "Objektivität ist unmöglich; Transparenz ist das Ziel.",
        "Es gibt kein neutrales Bild. Aber du kannst sagen: Das ist meine Auswahl, mein Blick, meine Entscheidung."
      ],
      [
        "Repräsentation wirkt. Unterschätze nicht, wen du zeigst und wen du nicht.",
        "Medien lehren implizit, wer mächtig ist, wer sichtbar, wer normal."
      ],
      [
        "Zuschauer sind nicht dumm, aber auch nicht allwissend.",
        "Media Literacy ist ein Lernziel, nicht eine Voraussetzung. Du kannst Zuschauer helfen, Bilder zu lesen."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "6",
        ",",
        "6",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "G",
        "e",
        "i",
        "s",
        "t",
        "e",
        "s",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "n",
        "u",
        "r",
        " ",
        "D",
        "e",
        "u",
        "t",
        "s",
        "c",
        "h",
        "e",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ")",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Fernsehen und Film: Redaktion, Kamera, Schnitt, Produktion, Regie.",
      "Streaming und Digital: Content-Strategie, Datenanalyse, Algorithmen-Verständnis.",
      "Kino und Festivals: Programmieren, Kuratieren, Kommunikation.",
      "Archiv und Dokumentation: Wahrung von Medienkultur, Zugang, Analyse.",
      "Nachbar-Felder: Werbung, Marketing, Journalismus, PR (mit Video)."
    ],
    "zahlen": [
      [
        "13.350",
        "Studierende der Medienwissenschaft (Wintersemester 2025/26)"
      ],
      [
        "6",
        "Semester Regelstudienzeit im Beispiel TU Chemnitz"
      ],
      [
        "30",
        "Leistungspunkte pro Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung BA Medienkommunikation, TU Chemnitz (2024); Rusch (Hrsg.), Einführung in die Medienwissenschaft (2007). Statistisches Bundesamt (Studierende, Wintersemester 2025/26)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "medizintechnik",
  "name": "Medizintechnik",
  "farbe": "#b8465c",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 3v8M8 7h8\"/><circle cx=\"12\" cy=\"14\" r=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><path d=\"M12 11v6M9 14h6\"/>",
  "dozent": "Prof. Dr. Rüdiger Kramme",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Zahlenbeispiele konstruiert, Werte nachgerechnet.",
  "kurz": "Geräte bauen, die Menschen helfen und heilen.",
  "arbeitsweise": {
    "titel": "Wie Medizintechnik arbeitet",
    "absaetze": [
      "Medizintechnik verbindet Elektrotechnik, Mechanik und Biologie: Ein EKG-Gerät misst schwache Herzströme, ein CT-Scanner erzeugt 3D-Bilder aus Röntgenstrahlung, eine künstliche Hüfte ist Mechanik plus Biokompatibilität. Im Studium arbeitet man mit echten Biosignalen, Bildverarbeitung und Norm-Anforderungen (CE-Zertifizierung, Sicherheit).",
      "Die Aufgaben dieser Seite zeigen Biosignale (EKG, Puls), Bildverarbeitung (CT, MRT), Messgenauigkeit und Sicherheitsaspekte.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Biosignale erfassen: EKG, EMG, EEG und die Messprobleme.",
      "Abtastung und Filterung: Hochfrequenz-Rauschen aus Biosignalen entfernen.",
      "Bildgebung: CT und MRT verstehen (Datenmengen, Auflösung).",
      "Implantate und Biokompatibilität: Was macht Material sicher?",
      "Zulassung und Sicherheit: Warum ist Medizintechnik so streng reguliert?"
    ],
    "fussnote": "Quellen: Studienordnung Diplom Biomedizinische Technik, TU Dresden (2024); Kramme (Hrsg.), Medizintechnik – Verfahren, Systeme, Informationsverarbeitung (Springer, 5. Aufl. 2016), Kap. 1–5 (Grundlagen, Sensoren, Bildgebung). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Mz1",
      "titel": "Biosignale erfassen: EKG-Messung und Probleme",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Kramme, Medizintechnik, Kap. 2 (Sensoren, Biosignale); Zahlen konstruiert",
      "lernziel": "Verstehen, wie Herzströme gemessen werden und warum es schwierig ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Herz erzeugt schwache Ströme",
          "absaetze": [
            "Ein EKG (Elektrokardiogramm) misst elektrische Spannungen an der Körperoberfläche, die vom Herzmuskel stammen. Die Spannung ist klein (etwa 1 Millivolt = 0,001 Volt) und braucht verstärkt zu werden. Dazu kommt Rauschen: 50-Hz-Netzstrom (Strom aus der Steckdose), Muskelzuckungen, Bewegungsartefakte. Das EKG-Gerät muss das 50-Hz-Rauschen filtern, ohne die Herzfrequenz (etwa 1 Hz = 60 bpm) zu zerstören.",
            "Ein modernes EKG-Gerät verstärkt das Signal 1000× bis 10.000× und filtert das Rauschen mit einem Hochpass (ab 0,1 Hz), einem Tiefpass (bis etwa 100 Hz) und einem Kerbfilter (Notch), der gezielt 50 Hz sperrt. Die Abtastfrequenz ist mindestens 500 Hz (nach Nyquist: 2× Bandbreite)."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine EKG-Messung: Rohsignal am Sensor 1 mV (sehr schwach), 50 Hz Netzstrom überlagert (auch etwa 1 mV). Das Gerät verstärkt 1000×, beide werden zu 1 Volt. Ein Hochpass sperrt sehr tiefe Frequenzen (unter 0,1 Hz), ein Tiefpass sperrt über 100 Hz, und ein Kerbfilter sperrt genau 50 Hz. Wie viel Verstärkung bleibt für das 1-Hz-Herzfrequenz-Signal (vereinfacht)?",
          "hinweis": "Hochpass (ab 0,1 Hz) lässt 1 Hz durch. Tiefpass (bis 100 Hz) lässt 1 Hz durch. Der Kerbfilter sperrt 50 Hz. Verstärkung = 1000 (vereinfacht).",
          "felder": [
            {
              "label": "EKG-Signal nach Verstärkung",
              "einheit": "V",
              "loesung": 1,
              "tol": 0
            },
            {
              "label": "50-Hz-Netzstrom nach Verstärkung",
              "einheit": "V",
              "loesung": 0,
              "tol": 0
            }
          ],
          "erklaerung": "Das 1 mV EKG-Signal wird zu 1 V verstärkt (lesbar). Der 50-Hz-Netzstrom wird gefiltert (nicht sichtbar). Das Ergebnis zeigt den Herzschlag sauber. Das ist die Grundlage aller Biosignal-Elektronik."
        },
        {
          "typ": "wahl",
          "frage": "Warum kann ein EKG-Gerät nicht einfach den Sensor direkt an einen Computer anstecken, ohne Verstärkung und Filter?",
          "optionen": [
            {
              "t": "Weil das EKG-Signal zu schwach ist (wenige Millivolt) und das Rauschen gleich stark wie das Signal. Der Computer braucht verstärkte (Volt-Bereich) und gefilterte Daten.",
              "ok": true
            },
            {
              "t": "Weil USB zu langsam ist.",
              "ok": false,
              "warum": "USB ist für Datenübertragung ok, aber das analoge Signal muss erst verarbeitet werden."
            },
            {
              "t": "Weil Rohsignale immer rauschig sind.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil das EKG-Signal zu schwach ist (wenige Millivolt) und das Rauschen gleich stark wie das Signal."
            },
            {
              "t": "Weil der Computer Volt-Bereiche mag.",
              "ok": false,
              "warum": "Der Computer kennt nur Bits (Zahlen). Das analoge Signal muss verstärkt und dann digitalisiert werden."
            }
          ],
          "erklaerung": "Biosignale sind schwach (mV-Bereich) und rauschig. Ein Analog-Front-End (Verstärker + Filter) bereitet das Signal auf, dann wird es digitalisiert (ADC). Ein bloßes USB-Anstecken würde reine Rausch-Zahlen liefern."
        }
      ]
    },
    {
      "id": "Mz2",
      "titel": "Computergestützte Tomographie (CT): Bilder aus Daten",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Kramme, Medizintechnik, Kap. 5 (Bildgebung, CT); Zahlen konstruiert",
      "lernziel": "Verstehen, wie CT-Scans entstehen und wie viel Daten sie brauchen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "360-Grad-Röntgenaufnahmen und Rechenpower",
          "absaetze": [
            "Ein CT-Scanner dreht eine Röntgenröhre 360 Grad um den Patienten und macht hunderte Aufnahmen. Ein Computer berechnet aus allen Aufnahmen (Rekonstruktion) ein 3D-Bild des Inneren. Die Auflösung ist etwa 0,5 mm (man sieht kleine Strukturen). Ein moderner CT macht Spiral-Scans: Der Patient fährt durch die Röhre während sie dreht (schneller, weniger Bestrahlung).",
            "Die Rechenzeit war früher Hours (1980er), heute Sekunden. Ein CT-Scan braucht 500–1000 Aufnahmen zu je 512 × 512 Pixeln. Das sind mehrere hundert Megabyte Daten pro Scan."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein CT-Scan: 500 Aufnahmen, je 512 × 512 Pixel, 16 Bit. Wie viel Megabyte? Ein Patient bekommt drei Scans. Wie viel Gigabyte braucht die Speicherung?",
          "hinweis": "500 · 512 · 512 · 2 Bytes (16 Bit) : 1.000.000. Dann mal 3.",
          "felder": [
            {
              "label": "Ein CT-Scan",
              "einheit": "MB",
              "loesung": 256,
              "tol": 0
            },
            {
              "label": "Drei Scans",
              "einheit": "GB",
              "loesung": 0.768,
              "tol": 0.1
            }
          ],
          "erklaerung": "500 · 512² · 2 = 262.144.000 Bytes ≈ 256 MB pro Scan. Drei Scans ≈ 768 MB ≈ 0,77 GB. Mit Kompression (z.B. JPEG 10:1) sinkt das auf 25–75 MB pro Scan."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Radiologe bewertet eine CT und braucht 10 Minuten pro Scan. Wie viele Schichten pro Minute, wenn er zielgerichtet etwa 100 von 500 schaut?",
          "hinweis": "10 Minuten für 100 relevante Schichten = 100 : 10.",
          "felder": [
            {
              "label": "Schichten pro Minute",
              "einheit": "−",
              "loesung": 10,
              "tol": 0
            }
          ],
          "erklaerung": "Ein Radiologe schaut nicht alle 500 Schichten. Er navigiert durch 100-200 relevante Schichten. 100 : 10 = 10 Schichten/Min. Die anderen sind unwichtig (Luft, Knochen). Das ist realistisch für klinisches Lesen."
        },
        {
          "typ": "wahl",
          "frage": "Warum kann man eine CT nicht einfach als ein großes 2D-Bild speichern statt 500 einzelne Schichten?",
          "optionen": [
            {
              "t": "Weil CT ein 3D-Volumen ist. Das 2D-Bild würde nur einen Schnitt zeigen. 500 Schichten zusammen ergeben das 3D-Bild. Du brauchst alle Schichten, um durchzunavigieren und die räumliche Struktur zu verstehen.",
              "ok": true
            },
            {
              "t": "Weil 500 Schichten mehr Daten sind.",
              "ok": false,
              "warum": "Nicht ganz: Deshalb speichert man sie, weil sie 3D-Information tragen."
            },
            {
              "t": "Weil Ärzte nur Einzelschichten lesen.",
              "ok": false,
              "warum": "Falsch, Ärzte navigieren durch 3D und verstehen Strukturen räumlich."
            },
            {
              "t": "Weil ein großes Bild pixelig würde.",
              "ok": false,
              "warum": "Das ist nicht der Grund. Der Grund ist die 3D-Information."
            }
          ],
          "erklaerung": "Ein CT ist ein 3D-Datensatz (Volumen), nicht ein 2D-Bild. 500 Schichten sind eine 3D-Datenstruktur. Der Arzt navigiert durch dieses Volumen und versteht die räumliche Lage von Tumoren, Brüchen, Entzündungen. Ein einzelnes 2D-Bild würde das nicht zeigen."
        }
      ]
    },
    {
      "id": "Mz3",
      "titel": "Implantate und Biokompatibilität",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Kramme, Medizintechnik, Kap. 1 und 3 (Materialien, Implantate); Fälle konstruiert",
      "lernziel": "Verstehen, warum manche Materialien im Körper sicher sind, andere nicht.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Der Körper ist eine raue Umgebung",
          "absaetze": [
            "Eine künstliche Hüfte sitzt im Körper, Jahrzehnte lang. Das Material muss biokompatibel sein: Der Körper darf nicht reagieren (Entzündung, Abstoßung) und das Material darf nicht zerfallen (Korrosion, Freisetzung giftiger Ionen). Typisch: Titan (sehr stabil), Stahl (Edelstahl medizinisch), Kunststoff (Polyethylen). Zu vermeiden: Nickel (giftig), billiges Eisen (rostet).",
            "Die Prüfung ist streng: ISO 10993 (Biokompatibilität) verlangt Tests auf Zytotoxizität, Sensibilisierung, Reizung und Resorption. Ein Implantat muss 10+ Jahre halten, ohne den Körper zu schädigen."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Biokompatibel oder nicht?",
          "kategorien": [
            "Ja, in Ordnung",
            "Nein, Risiko"
          ],
          "items": [
            {
              "t": "Chirurgischer Stahl (Edelstahl) in einer künstlichen Hüfte.",
              "k": 0
            },
            {
              "t": "Reines Kupfer als Implantat.",
              "k": 1
            },
            {
              "t": "Titan in einem Zahnimplantat.",
              "k": 0
            },
            {
              "t": "Nickellegierung ohne Oberflächenbeschichtung.",
              "k": 1
            },
            {
              "t": "Polyethylen (PE) als Hüftpfanne.",
              "k": 0
            }
          ],
          "hinweis": "Stahl und Titan: Bewährt, inert. Kupfer: Zu reaktiv, gibt giftige Ionen ab. Nickel: Allergen, triggert Reaktionen. PE: Stabil und inert.",
          "erklaerung": "Biokompatibilität ist Material + Verarbeitung. Ein Material kann gut sein, aber eine raue Oberfläche oder Kratzer können Korrosion triggern. Deshalb Polieren und Passivierung."
        },
        {
          "typ": "rechnen",
          "frage": "Eine künstliche Hüfte aus Titan wiegt 150 g und wird operiert. Der Körper baut nach 5 Jahren 2 % der Masse durch Korrosion ab (winzige Menge Titan-Ionen gelöst). Wie viel Gramm Titan gehen verloren? Welcher Prozentanteil der ursprünglichen 150 g bleibt?",
          "hinweis": "2 % von 150 g. 100 % − 2 %.",
          "felder": [
            {
              "label": "Titan-Verlust",
              "einheit": "g",
              "loesung": 3,
              "tol": 0
            },
            {
              "label": "Verbleibender Titan",
              "einheit": "%",
              "loesung": 98,
              "tol": 0
            }
          ],
          "erklaerung": "2 % · 150 = 3 g Titan gelöst in 5 Jahren. Das klingt viel, ist aber über Jahre verteilt winzig (0,6 g/Jahr). Der Körper kann das verkraften. Die Hüfte bleibt 150 − 3 = 147 g, also 98 % der ursprünglichen Masse."
        },
        {
          "typ": "wahl",
          "frage": "Warum wird eine Zahnkrone aus Gold statt Silber hergestellt, auch wenn Silber günstiger ist?",
          "optionen": [
            {
              "t": "Weil Gold noble (inert) ist und nicht korrodiert. Silber reagiert leicht mit Schwefelverbindungen im Mund (Verfärbung, Korrosion). Gold ist teurer, aber hält ein Leben lang ohne Probleme.",
              "ok": true
            },
            {
              "t": "Weil Gold schöner aussieht.",
              "ok": false,
              "warum": "Das ist ein Grund, aber der Hauptgrund ist chemische Stabilität."
            },
            {
              "t": "Weil Silber zu weich ist.",
              "ok": false,
              "warum": "Gold ist auch weich; beide werden mit anderen Metallen legiert."
            },
            {
              "t": "Weil Silber allergische Reaktionen auslöst.",
              "ok": false,
              "warum": "Gold löst bei einigen auch Allergien aus, aber weniger häufig."
            }
          ],
          "erklaerung": "Gold ist ein edles Metall: Es rostet und korrodiert nicht. Eine Goldzahnkrone kann 20+ Jahre halten ohne Probleme. Silber würde anlaufen und möglicherweise korrodieren. Biokompatibilität bedeutet: sicher, haltbar, keine Reaktionen mit dem Körper."
        }
      ]
    },
    {
      "id": "Mz4",
      "titel": "Zulassung und Sicherheit: CE-Zeichen und FDA",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Kramme, Medizintechnik, Kap. 1 (Regulierung, Normen); Standards nach EU-MDR, FDA",
      "lernziel": "Verstehen, warum Medizintechnik so streng reguliert ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum nicht einfach ein neues Gerät bauen und verkaufen?",
          "absaetze": [
            "Medizintechnik rettet Leben, kann aber auch Schaden anrichten (z. B. falsch kalibrierter Blutdruckmesser). Die EU verlangt CE-Kennzeichnung (Konformitätserklärung), die USA verlangt FDA-Freigabe (Food and Drug Administration). Jedes Gerät muss testen lassen auf: Funktion, Sicherheit, Zuverlässigkeit, Langzeitfestigkeit, Nebenwirkungen. Ein Defibrillator oder eine Infusionspumpe muss fehlerlos funktionieren – Menschen hängen davon ab.",
            "Die Prüfung kostet hunderttausende Euro und braucht Monate bis Jahre. Kleine Startups bauen deshalb nicht allein Medizintechnik – es ist zu teuer und zu streng. Der Grund ist berechtigt: Sicherheit ist nicht verhandelbar."
          ]
        },
        {
          "typ": "text",
          "titel": "Zum Nachdenken",
          "absaetze": [
            "Eine Blutdruckmanschette zeigt 120 mmHg an. Der wahre Wert ist 118 mmHg. Die Abweichung ist 2 mmHg. Der Standard DIN 51 859 (Blutdruck-Messgenauigkeit) verlangt ±5 mmHg Genauigkeit. Ist das Gerät konform? Ein neues Gerät misst 120 mmHg mit ±3 mmHg Genauigkeit. Ist das besser?",
            "2 mmHg Fehler liegt in beiden Toleranzbereichen (±5 und ±3), also beide Geräte sind konform. ±3 mmHg ist klinisch besser, weil näher am wahren Wert. Aber beide dürfen verkauft werden."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Warum dauert die CE-Zertifizierung lange, wenn die Tests klar sind?",
          "optionen": [
            {
              "t": "Weil viele Tests nötig sind (Sicherheit, Lebensdauer, Nebenwirkungen, Kalibrierung, Wartbarkeit), Dokumentation akribisch sein muss, und Benannte Stellen (externe Prüfer) alles kontrollieren. Der Aufwand ist berechtigt: Ein Fehler kann Menschenleben kosten.",
              "ok": true
            },
            {
              "t": "Weil Behörden langsam sind.",
              "ok": false,
              "warum": "Nicht ganz: Die Gründe sind seriös: Thorheit kostet."
            },
            {
              "t": "Weil die Hersteller absichtlich bremsen.",
              "ok": false,
              "warum": "Nein, die wollen schneller auf den Markt."
            },
            {
              "t": "Weil viele Tests nötig sind.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil viele Tests nötig sind (Sicherheit, Lebensdauer, Nebenwirkungen, Kalibrierung, Wartbarkeit), Dokumentation akribisch sein muss, und Benannte Stellen (externe Prüfer) alles kontrollieren."
            }
          ],
          "erklaerung": "Ein Medizingerät muss klinisch erprobt sein: Tierstudien, Labor-Tests, klinische Versuche mit Patienten, Langzeitdaten. Das dauert. Eine neue Zahnbürste kann in Monaten zertifiziert werden, ein neuer Herzschrittmacher braucht Jahre. Sicherheit ist nicht zu beeilen."
        }
      ]
    },
    {
      "id": "Mz5",
      "titel": "Medizintechnik als Karriere: Von der Entwicklung zur Medizinprodukt-Firma",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Kramme, Medizintechnik, Vorwort und Kapitel zu Anwendungsgebieten; Zahlen konstruiert",
      "lernziel": "Verstehen, wie Medizintechnik-Karrieren ablaufen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Medizintechnik gibt es überall im Krankenhaus",
          "absaetze": [
            "Kardiologie: EKG, Herzschrittmacher, Defibrillator. Radiologie: CT, MRT, Röntgen, Ultraschall. Chirurgie: Roboter (da Vinci), Laparoskope, Blutdruck-Monitore. Orthopädie: künstliche Gelenke (Hüfte, Knie, Schulter), Implantate, Externe Fixateure. Neurologie: Elektroden für Gehirn-Computer-Schnittstellen, tiefe Hirnstimulation. Die Branchen sind spezialisiert: Ein Hersteller baut Implantate, ein anderer Bildgebung, ein dritter Perfusoren (Infusionspumpen).",
            "Eine Karriere könnte sein: Ingenieur in der Entwicklung (Prototyp), dann Produktmanager (Was braucht der Markt?), dann Geschäftsführung oder Gründung einer Start-up. Oder: Klinischer Ingenieur im Krankenhaus (Wartung, Schulung, Auswahl neuer Geräte)."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welches Gerät, welches Fachgebiet?",
          "kategorien": [
            "Kardiologie",
            "Orthopädie",
            "Radiologie",
            "Chirurgie"
          ],
          "items": [
            {
              "t": "Ein künstliches Kniegelenk aus Titan und Polyethylen.",
              "k": 1
            },
            {
              "t": "Ein CT-Scanner zur 3D-Bildgebung.",
              "k": 2
            },
            {
              "t": "Ein Herzschrittmacher, der die Herzfrequenz reguliert.",
              "k": 0
            },
            {
              "t": "Ein Roboter-Instrument mit Fernsteuerung für laparoskopische Eingriffe.",
              "k": 3
            },
            {
              "t": "Ein Ultraschallgerät zur Blutfluss-Messung in der Karotis.",
              "k": 0
            }
          ],
          "hinweis": "Herzschrittmacher und Blutfluss: Kardiologie. Knie: Orthopädie. CT: Radiologie. Roboter: Chirurgie. Jedes Gerät hilft in seinen Fachbereich.",
          "erklaerung": "Medizintechniker spezialisieren sich oft. Jemand, der nur Orthopädie kennt, arbeitet anders als ein Radiologie-Spezialist. Breit zu wissen hilft bei Karriere."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Medizintechnik-Firma stellt Infusionspumpen her. Eine Pumpe kostet den Hersteller 500 Euro in der Produktion. Der Verkaufspreis ist 2.000 Euro (einschließlich Entwicklung, Zulassung, Vertrieb, Gewinn). Ein Krankenhaus mit 100 Patienten nutzt 50 Pumpen gleichzeitig. Jede wird nach 5 Jahren ersetzt. Wie viele Pumpen kauft das Krankenhaus in 10 Jahren?",
          "hinweis": "50 Pumpen alle 5 Jahre. 10 Jahre = zwei Kaufzyklen. Oder: 50 : 5 = 10 pro Jahr · 10 = 100.",
          "felder": [
            {
              "label": "Pumpen in 10 Jahren",
              "einheit": "−",
              "loesung": 100,
              "tol": 0
            }
          ],
          "erklaerung": "50 Pumpen, Lebensdauer 5 Jahre. In 10 Jahren: 50 (nach 5 J) + 50 (nach 10 J) = 100 Pumpen insgesamt. Der Hersteller hat einen stabilen Absatz (Rückersatzgeschäft)."
        },
        {
          "typ": "wahl",
          "frage": "Warum gründet nicht jeder Medizintechnik-Ingenieur sofort eine Startup-Firma?",
          "optionen": [
            {
              "t": "Weil CE-Zulassung sehr teuer ist (100k–1M Euro) und lange dauert (1–3 Jahre). Ein Einzelner kann das nicht zahlen. Deshalb arbeitet man erst in etablierten Firmen, lernt die Regulierung, und spinnt dann Pläne für Gründung mit Investoren und Co-Gründern.",
              "ok": true
            },
            {
              "t": "Weil es zu langweilig ist.",
              "ok": false,
              "warum": "Das ist subjektiv, aber nicht der Hauptgrund."
            },
            {
              "t": "Weil die Ideen zu schlecht sind.",
              "ok": false,
              "warum": "Es gibt gute Ideen, aber der Markteintritt ist blockiert."
            },
            {
              "t": "Weil Zulassung so teuer und lange ist.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil CE-Zulassung sehr teuer ist (100k–1M Euro) und lange dauert (1–3 Jahre)."
            }
          ],
          "erklaerung": "Ein Medizintechnik-Startup braucht Millionen für Zulassung und Vertriebs-Aufbau. Ein App-Startup braucht 10k und ist am Start. Deshalb arbeiten viele Medizintechniker zuerst für große Hersteller (Siemens, GE, Philips), dann gründen sie mit Kapital und Team."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Mz6",
      "titel": "Prothetik und Brain-Computer-Interfaces (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Diplom Biomedizinische Technik (2024). Modulhandbuch nicht ausführlich gelesen; Anfangsinhalte aus Studienordnung und Kramme-Lehrbuch. Medizintechnik ist nicht in der Destatis-Rangliste belegt (Rang 101, fiktiv).",
    "punkte": [
      "Im 1. Semester stehen Module aus zwei Säulen: Technik (Elektronik, Messtechnik, Mathematik) und Medizin-Grundlagen (Anatomie, Physiologie, Biosignale).",
      "Die Regelstudienzeit beträgt sieben Semester für den Diplomstudiengang.",
      "Typische Projekte sind: Biosignal-Verarbeitung (EKG, EMG), Bildverarbeitung (CT, MRT), Implantate-Design, klinische Versuche.",
      "Zugang: allgemeine oder fachgebundene Hochschulreife.",
      "Das Fach hat keine separat gezählte Studierendenzahl (Destatis-Rang 101); oft unter Maschinenbau oder Elektrotechnik subsumiert."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Medizintechnik ist ein technisches Fach; typischer Aufwand 30 LP pro Semester, davon etwa 60 % Technik/Elektronik, 40 % Medizin/Biologie."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Medizin ist nicht optional.",
        "Ohne Verständnis von Anatomie und Physiologie wirst du ein schlechter Medizintechniker. EKG ohne Kardiologie zu verstehen ist blind."
      ],
      [
        "Regulierung bestimmt alles.",
        "CE-Zertifizierung, FDA, ISO-Normen, Datenschutz – das ist kein Nebenkram, sondern das Kerngeschäft. Wer das ignoriert, wird nicht zertifiziert."
      ],
      [
        "Klinische Erfahrung ist wertvoll.",
        "Ein Praktikum im Krankenhaus (Radiologie, OP, Station) zeigt, wie Geräte wirklich genutzt werden – nicht wie das Datenblatt sagt."
      ],
      [
        "Ethik sitzt mit am Tisch.",
        "Ein implantierbarer Neurostimulator rettet Millionen Leben, kann aber auch missbraucht werden. Medizintechnik-Ethik ist ein Thema."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "4",
        ",",
        "6",
        " ",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "I",
        "n",
        "g",
        "e",
        "n",
        "i",
        "e",
        "u",
        "r",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ")",
        ".",
        " ",
        "F",
        "a",
        "c",
        "h",
        "z",
        "a",
        "h",
        "l",
        " ",
        "f",
        "ü",
        "r",
        " ",
        "M",
        "e",
        "d",
        "i",
        "z",
        "i",
        "n",
        "t",
        "e",
        "c",
        "h",
        "n",
        "i",
        "k",
        " ",
        "n",
        "i",
        "c",
        "h",
        "t",
        " ",
        "b",
        "e",
        "l",
        "e",
        "g",
        "t",
        ";",
        " ",
        "G",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "i",
        "s",
        "t",
        " ",
        "d",
        "e",
        "r",
        " ",
        "M",
        "a",
        "ß",
        "s",
        "t",
        "a",
        "b",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt typische Einsatzfelder: Medizingeräte-Hersteller (Siemens, GE Healthcare, Philips, Stryker), spezialisierte Zulieferer (Sensoren, Elektronik), Softwarefirmen (Bildverarbeitung, Datenmanagement), Kliniken (Biomedizintechniker, Wartung).",
      "Start-ups im Bereich AR/VR für Chirurgie, KI für Diagnose, mobile Health, Brain-Computer-Interfaces sind aktiv und wachsen.",
      "Eine Stellen- oder Gehaltszahl speziell für Medizintechnik liegt hier nicht vor. Für die Gruppe Ingenieurwissenschaften (Bachelor Uni) schätzt das DZHW eine Abbruchquote von 35 %; Fachwerte nur für Maschinenbau (33 %), Elektrotechnik (44 %), Informatik (42 %)."
    ],
    "zahlen": [
      [
        "Keine Zahl",
        "Medizintechnik ist nicht in Destatis separat aufgeführt (Rang 101 angenommen)"
      ],
      [
        "7",
        "Semester Regelstudienzeit (Diplomstudiengang)"
      ],
      [
        "±5",
        "mmHg Toleranz für Blutdruck-Messgenauigkeit (DIN 51859)"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende nicht separate Zahl); Studienordnung Diplom Biomedizinische Technik, TU Dresden (2024); Kramme, Rüdiger (Hrsg.), Medizintechnik – Verfahren, Systeme, Informationsverarbeitung (Springer Reference Technik, 5. Auflage, 2016), Kap. 1–5."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "musik",
  "name": "Musik",
  "farbe": "#8e44ad",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2v10m-2 0h4\"/><ellipse cx=\"12\" cy=\"14\" rx=\"3\" ry=\"2.5\"/><path d=\"M18 4l-3 2.5M18 8l-3 2.5\"/><path d=\"M5 10l3-2 3 1 2-1.5 3 2 2-1\"/><path d=\"M4 16h12\"/>",
  "dozent": "Frau Dr. Klinger",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Noten und Beispiele sind konstruiert.",
  "kurz": "Intervalle hören, Musik verstehen, Fachleute ausbilden.",
  "arbeitsweise": {
    "titel": "Wie Musik arbeitet",
    "absaetze": [
      "Musik als akademisches Fach verbindet drei Säulen: Musikgeschichte (wie hat sich Musik entwickelt?), Musiktheorie (wie funktioniert Musik?) und Musikpädagogik (wie vermittle ich das?). Das Studium ist nicht nur für Virtuosen – es geht um Musikalität, Verständnis und Fähigkeit zu lehren.",
      "Im Studium wird deutlich: Musik ist Sprache. Sie hat Grammatik (Harmonie, Rhythmus), Geschichte (Bach bis heute) und Effekt (warum rührt Musik?).",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Intervalle: Das Fundament des Hörens.",
      "Rhythmus rechnen – Takte und Tempi.",
      "Harmonien verstehen: von Akkorden zu Funktionen.",
      "Musikgeschichte in Epochen: Was hat sich geändert?",
      "Ein Orchester aufschlüsseln und Instrumente erkennen."
    ],
    "fussnote": "Quellen: Studienordnung BA Musik Lehramt, Universität Potsdam (2022); Ziegenrücker, ABC Musik (2017), Breitkopf & Härtel. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Mu1",
      "titel": "Intervalle hören und bestimmen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Ziegenrücker und Gehörbildung (Intervall-Namen, Hör-Charakteristiken, musikalisch relevante Intervalle); Noten und Hörbeispiele konstruiert",
      "lernziel": "Unterschiede zwischen Intervallen kennenlernen: Prime bis Oktave, rein/groß/klein/vermindert/übermäßig.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum ist eine kleine Terz keine große Terz?",
          "absaetze": [
            "Eine Quarte (C zu F) klingt offen. Eine Quinte (C zu G) klingt vollständig. Eine große Terz (C zu E) klingt hell, eine kleine Terz (C zu Es) klingt warm. Das sind nicht Haarspaltereien – das sind unterschiedliche klangliche Welten.",
            "Das Ohr lernt, diese Unterschiede zu hören. Am Anfang sind alle ‚hoch'-Noten. Nach Training: Das ist eine Quarte, das eine Quinte. Der Unterschied wird hörbar."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Skala startet auf C. Die Noten lauten C–D–E–F–G–A–B–C. Wie viele Halbtöne sind von C zu E? Zu G? Zu B?",
          "hinweis": "C zu D: 2 Halbtöne. C zu E: 4. C zu G: 7. C zu B: 11.",
          "felder": [
            {
              "label": "Halbtöne C zu D",
              "einheit": "Halbtöne",
              "loesung": 2,
              "tol": 0
            },
            {
              "label": "Halbtöne C zu E",
              "einheit": "Halbtöne",
              "loesung": 4,
              "tol": 0
            },
            {
              "label": "Halbtöne C zu G",
              "einheit": "Halbtöne",
              "loesung": 7,
              "tol": 0
            },
            {
              "label": "Halbtöne C zu B",
              "einheit": "Halbtöne",
              "loesung": 11,
              "tol": 0
            }
          ],
          "erklaerung": "C–C#–D = 2; C–C#–D–D#–E = 4; +F, F#, G = 7 total; +G#, A, A#, B = 11. Intervall-Namen folgen aus Halbtönen."
        }
      ]
    },
    {
      "id": "Mu2",
      "titel": "Rhythmus und Takt rechnen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Ziegenrücker (Notenwerte, Taktarten); Beats und Rhythmen konstruiert",
      "lernziel": "Verstehen, wie Rhythmus von Mathematik abhängt.",
      "schritte": [
        {
          "typ": "text",
          "titel": "4/4-Takt ist nicht zufällig",
          "absaetze": [
            "4/4-Takt heißt: Vier Viertel-Noten pro Takt. Eine ganze Note dauert genauso lange wie vier Viertel-Noten. Ein Takt ist ein Zeitpaket, und die Zahlen beschreiben: wie viele Einheiten passen rein?",
            "Im Walzer (3/4) sind es drei Viertel pro Takt. Im 6/8-Takt sind es sechs Achtel-Noten. Die Musik-Mathematik ist eindeutig."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Notenkombination passt in einen 4/4-Takt?",
          "kategorien": [
            "Passt",
            "Passt nicht"
          ],
          "items": [
            {
              "t": "4 Viertel-Noten",
              "k": 0
            },
            {
              "t": "2 halbe Noten",
              "k": 0
            },
            {
              "t": "1 ganze Note",
              "k": 0
            },
            {
              "t": "5 Viertel-Noten",
              "k": 1
            },
            {
              "t": "3 Viertel-Noten und 2 Achtel",
              "k": 0
            },
            {
              "t": "2 Viertel und 2 Achtel",
              "k": 1
            }
          ],
          "hinweis": "4/4-Takt = 4 Viertel-Einheiten. Alles, was genau 4 Viertel füllt, passt.",
          "erklaerung": "Rechne nach: Welchen Wert haben die Noten zusammen?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Komposition hat 32 Takte à 4/4. Das Tempo ist 60 BPM, also dauert jede Viertelnote 1 Sekunde. Wie lange ist die ganze Komposition in Sekunden? In Minuten?",
          "hinweis": "Ein 4/4-Takt hat 4 Viertel, dauert also 4 Sekunden. 32 Takte · 4 Sekunden. Dann in Minuten teilen.",
          "felder": [
            {
              "label": "Dauer in Sekunden",
              "einheit": "Sekunden",
              "loesung": 128,
              "tol": 0
            },
            {
              "label": "Dauer in Minuten",
              "einheit": "Minuten",
              "loesung": 2.13,
              "tol": 0.01
            }
          ],
          "erklaerung": "32 Takte · 4 Sekunden = 128 Sekunden. 128 ÷ 60 ≈ 2,13 Minuten. Bei 120 BPM dauert eine Viertelnote 0,5 Sekunden, ein Takt 2 Sekunden und die ganze Komposition 64 Sekunden."
        }
      ]
    },
    {
      "id": "Mu3",
      "titel": "Akkorde und Harmonielehre verstehen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Harmonielehre-Grundlagen (Dreiklänge: Dur, Moll; Funktionen: I, IV, V); Akkord-Folgen konstruiert",
      "lernziel": "Warum manche Akkord-Folgen natürlich klingen und andere überraschend.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Dur oder Moll ist nicht Zufall",
          "absaetze": [
            "Ein C-Dur-Dreiklang besteht aus C–E–G (Grundton, große Terz, Quinte). Ein C-Moll-Dreiklang besteht aus C–Es–G (Grundton, kleine Terz, Quinte). Der Unterschied: eine Taste. Aber die klangliche Welt ist anders. Dur wirkt hell, Moll wirkt dunkel.",
            "Harmonie-Funktionen (I = Tonika, IV = Subdominante, V = Dominante) sind nicht Regeln, sondern Muster: Diese Akkord-Folgen kehren wieder, daher erkennt das Ohr sie."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welcher Akkord passt zu welcher Funktion?",
          "paare": [
            {
              "links": "C–E–G (C Dur)",
              "rechts": "Tonika (I)"
            },
            {
              "links": "F–A–C (F Dur)",
              "rechts": "Subdominante (IV)"
            },
            {
              "links": "G–B–D (G Dur)",
              "rechts": "Dominante (V)"
            },
            {
              "links": "C–Es–G (C Moll)",
              "rechts": "Tonika Moll"
            },
            {
              "links": "A–C–E (A Moll)",
              "rechts": "relative Moll zu C"
            }
          ],
          "erklaerung": "Tonika: Heimat. Subdominante: Spannungs-Vorbereitung. Dominante: Spannungs-Auflösung zu Tonika. Moll: gleiche Funktionen, dunkler Klang."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Akkord-Folge: I–IV–V–I (C–F–G–C). Wie oft wiederholt sich diese Folge in 8 Takten zu je 1 Akkord pro Takt?",
          "hinweis": "Folge braucht 4 Takte. 8 Takte ÷ 4 = 2.",
          "felder": [
            {
              "label": "Takte pro Folge",
              "einheit": "Takte",
              "loesung": 4,
              "tol": 0
            },
            {
              "label": "Wiederholungen",
              "einheit": "Wiederholungen",
              "loesung": 2,
              "tol": 0
            }
          ],
          "erklaerung": "I–IV–V–I = 4 Akkorde = 4 Takte (je 1 Takt pro Akkord). 8 Takte ÷ 4 = 2 Wiederholungen. Diese Folge ist in populärer Musik sehr häufig."
        }
      ]
    },
    {
      "id": "Mu4",
      "titel": "Die Musikgeschichte in Epochen",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Ziegenrücker und Musikgeschichte-Überblick (Barock, Klassik, Romantik, Moderne); Komponisten benannt, nicht Noten",
      "lernziel": "Verstehen, dass Musik sich mit ihrer Zeit ändert.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum Bach anders klingt als Beethoven anders als Debussy",
          "absaetze": [
            "Bach (1685–1750) nutzte Kontrapunkt: viele Stimmen verwoben, mathematisch. Beethoven (1770–1827) nutzte Harmonie und Drama: Spannung und Auflösung. Debussy (1862–1918) nutzte Klangfarbe und Auflösung: Das Farbliche statt der Struktur.",
            "Jede Epoche antwortet auf ihre Fragen. Bach fragte: Wie kann Musik eine Architektur sein? Beethoven: Wie kann Musik Emotion sein? Debussy: Wie kann Musik Natur sein?"
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Musik passt zu welcher Epoche?",
          "kategorien": [
            "Barock",
            "Klassik/Romantik",
            "Moderne"
          ],
          "items": [
            {
              "t": "Viele Stimmen verwoben, Fugen, mathematisch",
              "k": 0
            },
            {
              "t": "Sinfonie mit klarem Aufbau und dramatischem Höhepunkt",
              "k": 1
            },
            {
              "t": "Atonal, keine klare Melodie, klangliche Farben",
              "k": 2
            },
            {
              "t": "Eine Melodie mit Akkord-Begleitung, Motiv-Entwicklung",
              "k": 1
            },
            {
              "t": "Präludium für Klavier mit impressionistischem Klang",
              "k": 2
            },
            {
              "t": "Orchester-Suite mit tanzbaren Rhythmen",
              "k": 0
            }
          ],
          "hinweis": "Barock: Kontrapunkt. Klassik/Romantik: Melodie und Harmonie. Moderne: Klang und Experiment.",
          "erklaerung": "Achte auf: Wie viele Stimmen? Wie ist die Form? Welche Instrumente?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Musikgeschichte-Lehrveranstaltung behandelt 400 Jahre (1650–2050, hypothetisch). Barock: 150 Jahre, Klassik/Romantik: 150 Jahre, Moderne: 100 Jahre (bis heute). Welcher Anteil ist jede Epoche?",
          "hinweis": "Barock: 150÷400. Klassik: 150÷400. Moderne: 100÷400.",
          "felder": [
            {
              "label": "Barock",
              "einheit": "%",
              "loesung": 37.5,
              "tol": 0
            },
            {
              "label": "Klassik/Romantik",
              "einheit": "%",
              "loesung": 37.5,
              "tol": 0
            },
            {
              "label": "Moderne",
              "einheit": "%",
              "loesung": 25,
              "tol": 0
            }
          ],
          "erklaerung": "150 + 150 + 100 = 400. Barock und Klassik/Romantik je 37,5 %, Moderne 25 %. In der Schule wird Barock oft unterrepräsentiert."
        }
      ]
    },
    {
      "id": "Mu5",
      "titel": "Ein Orchester lesen und Instrumente unterscheiden",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Ziegenrücker und Instrumente-Kunde (Streicher, Bläser, Schlag, Tasten); Klänge und Orchester-Arrangements konstruiert",
      "lernziel": "Warum nicht alle Instrumente gleich klingen und wie man sie unterscheidet.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Violine und Bratsche sind nicht dasselbe",
          "absaetze": [
            "Beide sind Streichinstrumente, aber die Bratsche ist größer, klingt tiefer und wärmer. Eine Violine klingt brillant und scharf. Das ist nicht Zufall: Die Größe und die Besaitung bestimmen den Klang.",
            "In einem Orchester-Arrangement stehen Instrumente nicht zufällig – sie sind sortiert: Oboe hat die Melodie, Violine stützt, Cellisten geben Tiefe. Der Arrangeur nutzt die Stärke jedes Instruments."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Ein Schüler hört: Ein hohes, dünnes Instrument. Welches ist es am wahrscheinlichsten?",
          "optionen": [
            {
              "t": "Piccolo-Flöte (kleine Flöte, spielte als Solist) oder Violine in hoher Lage. Am wahrscheinlichsten: Flöte oder Violine.",
              "ok": true
            },
            {
              "t": "Fagott.",
              "ok": false,
              "warum": "Fagott ist tief und warm."
            },
            {
              "t": "Posaune.",
              "ok": false,
              "warum": "Posaune ist tief und breit."
            },
            {
              "t": "Oboe.",
              "ok": false,
              "warum": "Oboe ist höher als die zwei oben, aber nicht die höchste."
            }
          ],
          "erklaerung": "Höhe ist Eigenschaft des Instruments. Flöte und Violine sind sehr hoch, Fagott und Posaune sind tief."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Mu6",
      "titel": "Ein Orchester-Werk dirigieren (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Universität Potsdam, BA Musik Lehramt (Studienordnung 2022). Das Fach umfasst Musikgeschichte, Harmonielehre, Gehörbildung und Musikpädagogik.",
    "punkte": [
      "Im 1. Semester stehen Musikgeschichte I (5 LP, Vorlesung) und Harmonielehre I (5 LP, Seminar/Übung) sowie Gehörbildung (3 LP).",
      "Im 2. Semester folgen Musikgeschichte II und Harmonielehre II, dazu spezialisierte Instrumente oder Gesang (Wahlbereich).",
      "Musikpädagogik und Didaktik beginnen ab Semester 3.",
      "Praktika in Schulen und Museen ab Semester 4.",
      "Regelstudienzeit (Bachelor + Master Lehramt) beträgt zehn Semester.",
      "Das Fach (als Musikpädagogik gezählt) hat rund 8.066 Studierende, etwa 56 % Frauen und 12 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. Im 1. Semester sind Musikgeschichte + Harmonielehre + Gehörbildung = 13 LP = 390 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Musik ist Sprache mit Grammatik.",
        "Musiktheorie ist Sprachlehre. Ohne sie ist Musik Lücke. Mit ihr wird Musik tiefe."
      ],
      [
        "Gehörbildung ist Trainierbar.",
        "Das Ohr lernt Intervalle, Akkorde, Rhythmen. Es ist nicht genetisch fixiert."
      ],
      [
        "Musikgeschichte wiederholt sich nicht, aber sie reimt sich.",
        "Konventionen kehren wieder. Das Wissen darum hilft beim Hören."
      ],
      [
        "Musik und Mathematik sind nah beieinander.",
        "Rhythmus, Harmonie, Intervalle sind mathematisch. Aber: Musik ist nicht Mathematik, es ist Kunstform mit Emotion."
      ],
      [
        "Abbruch: 11 % im BA Musik Lehramt.",
        "DZHW schätzt für Musik-Programme (Jahrgang 2020, nur Deutsche)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Schulen (Musik unterrichten), Orchester und Ensembles (Spieler oder Dirigent), Musik-Hochschulen (Lehre), freischaffend (Komposition, Produktion).",
      "Spezialisierung: Zusatzqualifikationen in Komposition, Dirigieren, spezialisiertem Instrument oder Musiktherapie möglich.",
      "Stellen- und Gehaltszahl speziell für Musikpädagogik nicht verfügbar. Beobachtung: Musikstellen in Schulen sind begrenzt; viele Musiker kombinieren Schule mit freischaffender Arbeit."
    ],
    "zahlen": [
      [
        "8.066",
        "Studierende der Musikpädagogik (Wintersemester 2025/26)"
      ],
      [
        "56 %",
        "Frauenanteil (Statistisches Bundesamt)"
      ],
      [
        "13 LP",
        "Musikgeschichte, Harmonielehre und Gehörbildung im 1. Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende, Wintersemester 2025/26); Ziegenrücker, ABC Musik (2017), Breitkopf & Härtel; Studienordnung BA Musik Lehramt Universität Potsdam (2022)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "pflege",
  "name": "Pflegewissenschaft",
  "farbe": "#d4a373",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 3c-2 0-4 2-4 4v3c0 1-1 2-2 2H3v2h3c1 0 2 1 2 2v6c0 1 1 2 2 2h2v2h-2v2h4v-2h2c1 0 2-1 2-2v-6c0-1 1-2 2-2h3v-2h-3c-1 0-2-1-2-2V7c0-2-2-4-4-4zm4 7v6h4v-6h-4z\"/>",
  "dozent": "Prof. Dr. Knoll",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert. Kein medizinischer Rat.",
  "kurz": "Menschen in schwierigen Lebenssituationen verstehen und versorgen.",
  "arbeitsweise": {
    "titel": "Wie Pflegewissenschaft arbeitet",
    "absaetze": [
      "Pflegewissenschaft ist angewandte Wissenschaft für die Versorgung von Menschen in Gesundheit und Krankheit. Sie verbindet medizinische Kenntnisse (Anatomie, Physiologie, Pathologie) mit Kommunikation, Ethik und Forschung. Der Bachelor Angewandte Pflegewissenschaft dauert sieben Semester und verlangt auch praktische Ausbildung.",
      "Schon im 1. Semester stehen Biomedizinische Grundlagen, Basiskompetenzen der Pflegepraxis und Verständnis für die Vielfalt des Pflegehandelns. Das ist viel Stoff auf einmal.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Menschen in unterschiedlichen Lebenslagen einschätzen: Faktoren und Ressourcen.",
      "Mit Blutdruck- und Blutzuckerwerten arbeiten.",
      "Medikamentendosierung nach Körpergewicht berechnen.",
      "Eine Pflegediagnose stellen: von der Beobachtung zur Einschätzung.",
      "Ethische Konflikte in der Pflege erkennen und benennen."
    ],
    "fussnote": "Quellen: Modulhandbuch BSc Angewandte Pflegewissenschaft, HSZG (2024); Handbuch Pflegewissenschaft; Schäffer & Schwandt, Pflegepädagogik. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Pf1",
      "titel": "Risiko erkennen: Was ändert sich im Alter?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Modulhandbuch HSZG, Modul Biomedizinische Grundlagen 1 und 2; Beispiele konstruiert",
      "lernziel": "Risiken und Ressourcen von älteren Menschen einschätzen: körperlich, sozial, psychisch.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn der Körper weniger Puffer hat",
          "absaetze": [
            "Mit dem Alter sinkt die Fähigkeit des Körpers, schnell auf Veränderungen zu reagieren. Der Blutdruck kann leichter schwanken, das Gleichgewicht schwächer werden, der Schlaf unruhiger. Aber nicht alle älteren Menschen sind gleich: Manche leben aktiv bis 85, andere sind mit 70 schon hochgradig gebrechlich.",
            "Pflegefachpersonen müssen daher genau hinschauen und fragen: Welche Stärken hat diese Person? Wo braucht sie Unterstützung?"
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne jedem Risiko die Kategorie zu.",
          "paare": [
            {
              "links": "Ein 78-Jähriger fällt häufig hin und fürchtet sich vor weiteren Stürzen.",
              "rechts": "physisches Risiko mit psychischer Folge"
            },
            {
              "links": "Eine 82-Jährige lebt allein, ihr Sohn ist im Ausland.",
              "rechts": "soziales Risiko"
            },
            {
              "links": "Ein 75-Jähriger hat Bauchschmerzen, traut sich aber nicht, zum Arzt zu gehen.",
              "rechts": "psychisches Risiko (Angst, Vertrauensmangel)"
            },
            {
              "links": "Eine Frau, 80, kocht täglich, besucht den Gym, hat Freunde.",
              "rechts": "Ressource"
            }
          ],
          "erklaerung": "Physisch: körperliche Veränderungen. Sozial: Netzwerk, Unterstützung, Isolation. Psychisch: Angst, Trauer, Hoffnung, Mut. Ressourcen sind die Stärken."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist es wichtig, zuerst die Ressourcen zu sehen?",
          "optionen": [
            {
              "t": "Weil die Pflege nicht nur Mängel ausgleichen soll, sondern die Person in ihrem Handeln unterstützen und stärken soll.",
              "ok": true
            },
            {
              "t": "Weil alte Menschen nicht mehr ihre Fähigkeiten brauchen.",
              "ok": false,
              "warum": "Gerade weil die Fähigkeiten weniger werden, müssen die restlichen gepflegt werden."
            },
            {
              "t": "Weil Probleme dann von selbst verschwinden.",
              "ok": false,
              "warum": "Ressourcen und Probleme nebeneinander richtig sehen ist das Ziel."
            },
            {
              "t": "Weil die Pflege sich nur mit Ressourcen befasst.",
              "ok": false,
              "warum": "Pflegewissenschaft betrachtet Person, Umwelt und Gesundheit zusammen."
            }
          ],
          "erklaerung": "Das Pflegeprozessmodell beginnt mit einer Bestandsaufnahme: Stärken und Schwächen. Nur so kann Pflege gerecht und wirksam sein."
        }
      ]
    },
    {
      "id": "Pf2",
      "titel": "Labornormalwerte verstehen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Schäffer & Schwandt, Pflegepädagogik; Werte konstruiert; Normalwerte nach klinischem Standard",
      "lernziel": "Blutglucose- und Blutdruckwerte interpretieren und mit Normalwerten vergleichen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn Zahlen die Gesundheit verraten",
          "absaetze": [
            "Blutdruck und Blutzucker sind zwei der am häufigsten gemessenen Werte. Ein Blutdruck von 140/90 mmHg ist für einen Erwachsenen erhöht (normal: etwa 120/80). Ein Blutzucker nüchtern über 100 mg/dl deutet auf gestörte Nüchternglucose hin (normal: 70–100). Pflegefachpersonen müssen diese Werte lesen, verstehen und weitergeben können.",
            "Es geht nicht ums Diagnostizieren (das macht der Arzt), sondern um Beobachtung, Messung und Kommunikation."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Bei einer Patientin werden folgende Werte gemessen: Blutdruck 165/95 mmHg, Blutzucker 118 mg/dl (nüchtern). Wie viele Punkte über dem Normalbereich liegen diese Werte? (systolisch/diastolisch/Blutzucker; je einen Wert)",
          "hinweis": "Normal: etwa 120/80 mmHg und 70–100 mg/dl.",
          "felder": [
            {
              "label": "Systolisch über Normal",
              "einheit": "mmHg",
              "loesung": 45,
              "tol": 0
            },
            {
              "label": "Diastolisch über Normal",
              "einheit": "mmHg",
              "loesung": 15,
              "tol": 0
            },
            {
              "label": "Blutzucker über Normal",
              "einheit": "mg/dl",
              "loesung": 18,
              "tol": 0
            }
          ],
          "erklaerung": "165 − 120 = 45 mmHg systolisch. 95 − 80 = 15 mmHg diastolisch. 118 − 100 = 18 mg/dl."
        },
        {
          "typ": "rechnen",
          "frage": "Die gleiche Patientin wird zwei Stunden nach einer Mahlzeit erneut gemessen: Blutzucker 156 mg/dl (postprandial). Wie hoch ist der Unterschied zu dem nüchternen Wert? Das ist erhöht (postprandial normal: unter 140 mg/dl). Um wie viel Prozent ist der Nüchternwert gestiegen?",
          "hinweis": "Differenz: 156 − 118. Prozent: Differenz durch Nüchternwert.",
          "felder": [
            {
              "label": "Anstieg",
              "einheit": "mg/dl",
              "loesung": 38,
              "tol": 0
            },
            {
              "label": "Relativer Anstieg",
              "einheit": "%",
              "loesung": 32.2,
              "tol": 0.1
            }
          ],
          "erklaerung": "156 − 118 = 38 mg/dl. 38 : 118 ≈ 32,2 %. Nach der Mahlzeit ist ein Anstieg normal, aber der Wert sollte rasch wieder sinken."
        },
        {
          "typ": "wahl",
          "frage": "Was bedeutet es, wenn ein Wert außerhalb des Normalbereichs liegt?",
          "optionen": [
            {
              "t": "Es ist ein Hinweis, den man beobachten und an die Ärztin weitergeben sollte; es ist nicht automatisch eine Diagnose.",
              "ok": true
            },
            {
              "t": "Dann ist die Person krank.",
              "ok": false,
              "warum": "Ein erhöhter Wert kann viele Ursachen haben; die Ärztin stellt die Diagnose."
            },
            {
              "t": "Dann braucht es sofort ein Medikament.",
              "ok": false,
              "warum": "Erst beobachten, messen, weitergeben; die Ärztin entscheidet."
            },
            {
              "t": "Normalwerte gelten für alle Menschen gleich.",
              "ok": false,
              "warum": "Es gibt auch individuelle Besonderheiten; Pflegefachpersonen lernen, das richtig einzuordnen."
            }
          ],
          "erklaerung": "Normalwerte sind Bereiche, nicht exakte Zahlen. Die Rolle der Pflegefachperson ist Beobachtung und Kommunikation, nicht Diagnose."
        }
      ]
    },
    {
      "id": "Pf3",
      "titel": "Medikament für das Körpergewicht dosieren",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Modulhandbuch HSZG, Modul Pflegepädagogik und Arzneimitteltherapie; Dosierungen konstruiert",
      "lernziel": "Eine Medikamentendosis auf Basis des Körpergewichts berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Je schwerer der Körper, desto stärker die Dosis",
          "absaetze": [
            "Bei Kindern und manchmal auch bei erwachsenen Patienten mit besonderem Gewicht wird die Medikamentendosis in mg oder ml pro kg Körpergewicht angegeben. Eine Ärztin verordnet etwa: Paracetamol 15 mg/kg. Der Patient wiegt 40 kg. Dann braucht es 15 × 40 = 600 mg. Pflegefachpersonen müssen diese Rechnung beherrschen und kontrollieren, ob die Dosis stimmt.",
            "Fehler in der Dosierung können schwere Folgen haben. Daher gibt es das Vier-Augen-Prinzip und Checklisten."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Ärztin verordnet für einen 8-jährigen Jungen (Gewicht 28 kg) ein Antibiotikum mit 25 mg/kg pro Tag. Die Tagesdosis soll in drei gleiche Einzeldosen aufgeteilt werden. Wie hoch ist die Tagesdosis? Wie hoch ist jede Einzeldosis?",
          "hinweis": "Tagesdosis = 25 × 28. Einzeldosis = Tagesdosis : 3.",
          "felder": [
            {
              "label": "Tagesdosis",
              "einheit": "mg",
              "loesung": 700,
              "tol": 0
            },
            {
              "label": "Einzeldosis",
              "einheit": "mg",
              "loesung": 233.3,
              "tol": 0.1
            }
          ],
          "erklaerung": "25 × 28 = 700 mg pro Tag. 700 : 3 ≈ 233 mg pro Dosis."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Schmerzmittel wird mit 0,5 ml pro kg verordnet. Der Patient wiegt 70 kg. Wie viel Milliliter insgesamt? Die Tagesdosis wird in vier Dosen aufgeteilt. Wie viel pro Dosis?",
          "hinweis": "Gesamtmenge = 0,5 × 70. Dann durch 4 teilen.",
          "felder": [
            {
              "label": "Gesamtmenge",
              "einheit": "ml",
              "loesung": 35,
              "tol": 0
            },
            {
              "label": "Eine Dosis",
              "einheit": "ml",
              "loesung": 8.75,
              "tol": 0.01
            }
          ],
          "erklaerung": "0,5 × 70 = 35 ml. 35 : 4 = 8,75 ml pro Dosis."
        },
        {
          "typ": "einteilen",
          "frage": "Welche Aussagen stimmen?",
          "kategorien": [
            "Stimmt",
            "Stimmt nicht"
          ],
          "items": [
            {
              "t": "Je schwerer der Patient, desto höher die Dosis in mg absolut.",
              "k": 0
            },
            {
              "t": "Wenn ich die Tagesdosis durch 4 teile, bekomme ich immer die richtige Einzeldosis.",
              "k": 1
            },
            {
              "t": "Ein Fehler bei der Dosierung sollte sofort gemeldet werden.",
              "k": 0
            },
            {
              "t": "Kinder bekommen immer weniger Medikament als Erwachsene.",
              "k": 1
            }
          ],
          "hinweis": "Die Dosis hängt vom Körpergewicht ab, aber auch von Nieren- und Leberfunktion, Alter und anderen Faktoren. Niemals raten, immer nachschlagen und kontrollieren.",
          "erklaerung": "Frage: Ist das Körpergewicht der einzige Faktor für die Dosierung? Was könnte noch eine Rolle spielen?"
        }
      ]
    },
    {
      "id": "Pf4",
      "titel": "Eine Pflegediagnose stellen",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Modulhandbuch, Modul Basiskompetenzen; NANDA-I-Pflegediagnosen; Beispiele konstruiert",
      "lernziel": "Von der Beobachtung über die Einschätzung zur Pflegediagnose. Dies ist die schwierigste Station.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Vom Symptom zur Diagnose",
          "absaetze": [
            "Ein Patient sagt: ‚Ich bin so müde, ich schlafe kaum noch.' Das ist eine Aussage, kein Handlungswissen. Die Pflegefachperson muss dann fragen: Seit wann? Warum? Schmerzen? Sorgen? Ist der Schlafrhythmus durcheinander? Hat sich etwas geändert?",
            "Erst wenn genug Information da ist, kann die Pflegefachperson eine Pflegediagnose stellen, etwa: ‚Schlafmuster, gestört, verknüpft mit nächtlichem Rückenschmerz'. Das ist Fachsprache, damit Pflegende überall wissen, worum es geht."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne jede Beobachtung der richtigen Kategorie zu.",
          "paare": [
            {
              "links": "Eine Patientin hat nach der Operation starke Bauchschmerzen und ist angespannt.",
              "rechts": "körperliches Problem (Schmerz)"
            },
            {
              "links": "Ein Patient sagt, er schämt sich vor den anderen im Zimmer zu essen.",
              "rechts": "psychosoziales Problem (Würde, Selbstbild)"
            },
            {
              "links": "Ein Bewohner eines Altenheims hat keine Besuche mehr; sein Sohn ist weggezogen.",
              "rechts": "soziales Problem (Isolation)"
            },
            {
              "links": "Eine Frau nach einem Schlaganfall kann ihren rechten Arm kaum bewegen.",
              "rechts": "körperliches Problem (Mobilität)"
            }
          ],
          "erklaerung": "Körperlich: Schmerz, Atemnot, Ausscheidung, Ernährung, Bewegung, Schlaf. Psychisch: Angst, Trauer, Verwirrung, Würde. Sozial: Beziehungen, Isolierung, Rollen."
        },
        {
          "typ": "wahl",
          "frage": "Eine Pflegefachperson beobachtet, dass ein Patient nach dem Essen immer hustet. Sie sagt: ‚Das könnte eine Schluckstörung sein.' Was ist der nächste richtige Schritt?",
          "optionen": [
            {
              "t": "Ärztliche Abklärung anfordern, aber zunächst selbst weiter beobachten: beim Trinken? Bei fester Nahrung? Oder nur manchmal?",
              "ok": true
            },
            {
              "t": "Die Diagnose stellen.",
              "ok": false,
              "warum": "Das darf nur der Arzt. Die Pflegefachperson stellt Pflegediagnosen, nicht ärztliche."
            },
            {
              "t": "Nichts tun, das geht vorbei.",
              "ok": false,
              "warum": "Husten beim Essen kann ein Zeichen sein und braucht Aufmerksamkeit."
            },
            {
              "t": "Sofort das Essen verbieten.",
              "ok": false,
              "warum": "Erst beobachten und einschätzen, dann handeln."
            }
          ],
          "erklaerung": "Pflegediagnosen sind klinische Urteile über Reaktionen von Menschen auf Gesundheitszustände oder Lebensprozesse. Sie sind die Basis für den Pflegeplan."
        }
      ]
    },
    {
      "id": "Pf5",
      "titel": "Ethik in der Pflege: Autonomie und Schutz",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Modulhandbuch HSZG, Modul Pflegeethik; Fälle konstruiert",
      "lernziel": "Konflikte zwischen dem Recht des Patienten auf Selbstbestimmung und dem Schutz vor Schaden erkennen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn die beste Absicht auf Widerstand trifft",
          "absaetze": [
            "Ein 85-Jähriger mit Demenz möchte nicht ins Bad. Die Pflegefachperson weiß, dass er bald Infektionen bekommt, wenn er nicht gewaschen wird. Aber: Darf man ihn gegen seinen Willen waschen? Ein anderer Patient lehnt eine Bluttransfusion aus religiösen Gründen ab, obwohl er ohne sie sterben könnte.",
            "Pflegefachpersonen müssen solche Konflikte aushalten und transparent machen: Was ist meine Pflicht? Was ist der Wille des Patienten? Wie gehe ich mit dem Konflikt um?"
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was ist der ethische Grundsatz?",
          "kategorien": [
            "Autonomie (Selbstbestimmung)",
            "Nonmalefizenz (Nicht-Schaden)"
          ],
          "items": [
            {
              "t": "Ein Patient lehnt ein Medikament ab, obwohl es ihm helfen könnte.",
              "k": 0
            },
            {
              "t": "Eine Pflegefachperson wäscht einen widerstrebenden Patienten, weil sie Infektionen verhindern will.",
              "k": 1
            },
            {
              "t": "Ein Kind darf mitentscheiden, wie die Verbandswechsel ablaufen sollen.",
              "k": 0
            },
            {
              "t": "Eine Pflegefachperson legt Sturzmatten und Hüftprotektoren an, damit sich ein sturzgefährdeter Patient nicht verletzt.",
              "k": 1
            }
          ],
          "hinweis": "Autonomie ist das Recht auf Selbstbestimmung. Nonmalefizenz ist der Schutz vor Schaden. Diese können in Konflikt geraten.",
          "erklaerung": "Frage: Wie würdest du mit dem Konflikt umgehen, wenn ein Patient etwas ablehnt, das ihm schadet?"
        },
        {
          "typ": "wahl",
          "frage": "Eine Pflegefachperson erfährt, dass eine ältere Patientin von ihrem Sohn nicht zu den Arztbesuchen mitgenommen wird, obwohl sie es möchte. Was ist der ethische Schritt?",
          "optionen": [
            {
              "t": "Mit der Patientin reden, verstehen, ob sie selbst entscheiden kann, und die Situation dokumentieren und weitergeben.",
              "ok": true
            },
            {
              "t": "Den Sohn unter Druck setzen.",
              "ok": false,
              "warum": "Das hilft nicht und kann die Situation verschlimmern."
            },
            {
              "t": "Nichts tun, es ist Familienangelegenheit.",
              "ok": false,
              "warum": "Wenn eine Patientin in ihrer Autonomie eingeschränkt wird, ist die Pflege gefordert."
            },
            {
              "t": "Sofort die Polizei anrufen.",
              "ok": false,
              "warum": "Erst Information sammeln und Transparenz schaffen; nicht sofort eskalieren."
            }
          ],
          "erklaerung": "Pflegeethik heißt: die Person verstehen, ihre Rechte schützen und gleichzeitig vertrauensvoll zusammenarbeiten."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Pf6",
      "titel": "Palliative Care: Wenn Heilen nicht mehr möglich ist (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: HSZG, Bachelor Angewandte Pflegewissenschaft (2024, 7 Semester). Das Fach hat starke praktische Anteile und ist bundesweit ähnlich strukturiert.",
    "punkte": [
      "Im 1. Semester stehen laut Modulhandbuch Biomedizinische Grundlagen 1 (6 Punkte, Vorlesung), Basiskompetenzen der Pflegepraxis (12 Punkte, Seminar und Praktikum) und Gesellschaftlicher Kontext Gesundheit/Krankheit (5 Punkte, Seminar).",
      "Im 2. Semester folgen Biomedizinische Grundlagen 2 (6 Punkte), Pflegekommunikation und Professionalisierung (5 Punkte) und Vertiefung Pflegepraxis (12 Punkte).",
      "Praktikumsphasen sind von Anfang an integriert, nicht erst später.",
      "Im 5. und 6. Semester können Wahlmodule zur Spezialisierung belegt werden (Pflege im Alter, Palliative Care, Public Health).",
      "Das Fach hat rund 16.065 Studierende, etwa 76 % Frauen und 8 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Arbeitsstunden. Im 1. Semester 23 Punkte = 690 Stunden bei 7 Semestern insgesamt."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Es ist nicht nur Theorie.",
        "Schon im 1. Semester geht es in die Praxis. Pflegefachpersonen müssen beides können: verstehen und tun."
      ],
      [
        "Menschen sind unterschiedlich.",
        "Jeder Patient, jede Patientin ist einzigartig. Standardprotokolle helfen, aber die Person zählt."
      ],
      [
        "Es ist emotional anspruchsvoll.",
        "Mit Leid, Angst und Tod umzugehen und gleichzeitig professionell und mitfühlend zu bleiben ist schwer und braucht Training."
      ],
      [
        "Kommunikation ist zentral.",
        "Nur wer gut zuhört und spricht, kann verstehen, was der Patient wirklich braucht."
      ],
      [
        "Abbruch: 15–20 % im Pflegestudium (Schätzung).",
        "Manche merken, dass es nicht das Richtige ist, andere haben private oder finanzielle Gründe. Früher Abbruch in Gesundheitswissenschaften allgemein: 11,8 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Pflegeberufe: Krankenpflege, Altenpflege, Psychiatrische Pflege in Kliniken, Heimen und ambulanten Diensten.",
      "Spezialisierungen: Palliative Care, Intensivpflege, Pädiatrische Pflege, Gemeindepflege, Pflegemanagement, Pflegeforschung.",
      "Stellen- und Gehaltszahlen nur für größere Gruppen; einzelne Fachzahlen liegen nicht vor."
    ],
    "zahlen": [
      [
        "16.065",
        "Studierende der Pflegewissenschaft (Wintersemester 2025/26)"
      ],
      [
        "23",
        "Leistungspunkte im 1. Semester, HSZG-Beispiel"
      ],
      [
        "12",
        "Punkte für Basiskompetenzen der Pflegepraxis (Seminar + Praktikum)"
      ]
    ],
    "zahlenQuelle": "Quellen: Modulhandbuch BSc Angewandte Pflegewissenschaft, HSZG (2024); Statistisches Bundesamt (Studierende); Pflegefachverbände."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "pharmazie",
  "name": "Pharmazie",
  "farbe": "#c8524e",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2l-2 3v2h-2v2h2v8c0 2-2 3-4 3H2v-2h4c1 0 2-1 2-2v-8h2V7h-2V4l2-2zm-2 10v-4h4v4h-4zm8-8l2 3v2h2v2h-2v8c0 2 2 3 4 3h4v-2h-4c-1 0-2-1-2-2v-8h-2V7h2V4l-2-2z\"/>",
  "dozent": "Dr. Fischer",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert. Kein medizinischer Rat.",
  "kurz": "Wirkstoffe verstehen und ihre Wirkung berechnen.",
  "arbeitsweise": {
    "titel": "Wie Pharmazie arbeitet",
    "absaetze": [
      "Pharmazie verbindet Chemie, Biologie und Medizin: Wie wirken Stoffe im Körper? Wie muss man sie zubereiten, damit sie wirken? Die Pharmazie schult, Wirkstoffe zu verstehen, Konzentrationen zu berechnen und Rezepturen herzustellen. Der Staatsexamen-Studiengang dauert vier Jahre plus praktisches Jahr.",
      "Schon im 1. Semester geht es um Chemie, Botanik und die Mathematik der Konzentrationen. Das ist viel Naturwissenschaft auf einmal.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Konzentrationen und Lösungen berechnen: mg/ml, Prozent, Molarität.",
      "Eine Verdünnung durchrechnen: Ausgangskonzentration zur Zielkonzentration.",
      "Halbwertszeiten verstehen: Wie schnell wird ein Wirkstoff abgebaut?",
      "Eine Rezeptur herstellen: von der Verordnung zur Herstellung.",
      "Wechselwirkungen erkennen: Wenn zwei Stoffe nicht zusammenpassen."
    ],
    "fussnote": "Quellen: Studienordnung Staatsexamen Pharmazie (Mainz 2018, ähnlich bundesweit); Lüllmann, Hein & Fischer, Taschenatlas Pharmakologie; Studienbücher Pharmazeutische Chemie. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Pz1",
      "titel": "Lösungskonzentration: Prozent und mg/ml",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Pharmazie-Studiengängen, Modul Pharmazeutische Chemie; Konzentrationen konstruiert",
      "lernziel": "Eine Konzentration in verschiedenen Einheiten ausdrücken: Prozent, mg/ml.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn der Wirkstoff verdünnt wird",
          "absaetze": [
            "Eine Infusionslösung mit einem Medikament enthält 2 g des Wirkstoffs gelöst in 500 ml Flüssigkeit. Das ist eine Konzentration: 2 g auf 500 ml, oder 4 g/l, oder 0,4 %. Die gleiche Information lässt sich in verschiedenen Einheiten ausdrücken. Pharmazeuten müssen zwischen diesen Ausdrücken sicher wechseln können.",
            "0,4 % bedeutet: 0,4 g pro 100 ml. 4 mg/ml bedeutet: 4 Milligramm pro Milliliter. 4 g/l bedeutet: 4 Gramm pro Liter."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Creme mit 2 g des Wirkstoffs wird in 100 g Grundlage gelöst. Wie hoch ist die Konzentration in Prozent? Ein Patient braucht 20 mg. Wie viel Creme (in g)?",
          "hinweis": "Prozent: 2 g : 100 g = 2 %. Dann: 20 mg : 20 mg/g = 1 g Creme.",
          "felder": [
            {
              "label": "Konzentration",
              "einheit": "%",
              "loesung": 2,
              "tol": 0
            },
            {
              "label": "Menge für 20 mg",
              "einheit": "g",
              "loesung": 1,
              "tol": 0
            }
          ],
          "erklaerung": "2 g : 100 g = 0,02 = 2 %. Die Creme enthält also 20 mg pro Gramm (20 mg/g). 20 mg : 20 = 1 g Creme."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Augentropfen-Lösung hat eine Konzentration von 5 mg/ml. Der Patient soll täglich 2 Tropfen à 0,05 ml bekommen. Wie viel Milligramm täglich? Wie viel mg pro Woche?",
          "hinweis": "Täglich: 5 mg/ml × 0,1 ml (zwei Tropfen). Pro Woche: täglich × 7.",
          "felder": [
            {
              "label": "Täglich",
              "einheit": "mg",
              "loesung": 0.5,
              "tol": 0.01
            },
            {
              "label": "Pro Woche",
              "einheit": "mg",
              "loesung": 3.5,
              "tol": 0.1
            }
          ],
          "erklaerung": "5 mg/ml × 0,1 ml = 0,5 mg pro Tag. 0,5 × 7 = 3,5 mg pro Woche."
        },
        {
          "typ": "wahl",
          "frage": "Warum gibt es verschiedene Arten, eine Konzentration auszudrücken?",
          "optionen": [
            {
              "t": "Weil in verschiedenen Bereichen unterschiedliche Einheiten üblich sind und schnell verständlicher wirken.",
              "ok": true
            },
            {
              "t": "Weil die verschiedenen Ausdrücke unterschiedliche Werte bedeuten.",
              "ok": false,
              "warum": "Sie bedeuten das Gleiche, nur in anderen Einheiten."
            },
            {
              "t": "Weil Pharmazeuten mathematisch testen werden wollen.",
              "ok": false,
              "warum": "Es ist praktisch: Für kleine Mengen nutzt man mg/ml, für große g/l."
            },
            {
              "t": "Weil es keine Umrechnung gibt.",
              "ok": false,
              "warum": "Es gibt Umrechnung: 1 g/l = 0,1 %; 1 mg/ml = 0,1 %; sie sind gleich."
            }
          ],
          "erklaerung": "In der Praxis: Augentropfen in mg/ml, Infusionen oft in g/l oder Prozent. Sicherer Wechsel ist nötig."
        }
      ]
    },
    {
      "id": "Pz2",
      "titel": "Verdünnen: Von konzentriert zu verdünnt",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Pharmazie-Modulen Pharmazeutische Technologie; Formeln und Zahlen konstruiert",
      "lernziel": "Mit der Verdünnungsformel arbeiten: c₁ · v₁ = c₂ · v₂.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn die Konzentration zu hoch ist",
          "absaetze": [
            "Ein Pharmazeut hat eine Stammlösung mit 10 % Wirkstoff. Für eine Salbe braucht er 2 %. Er muss verdünnen. Die Formel ist: Ausgangskonzentration × Ausgangsvolumen = Zielkonzentration × Zielvolumen, kurz c₁ · v₁ = c₂ · v₂.",
            "Wenn c₁ = 10 %, v₁ = ? (das, was man nimmt), c₂ = 2 %, v₂ = 100 ml (das, was man haben will), dann: 10 × v₁ = 2 × 100, also v₁ = 20 ml."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Infusionslösung mit 50 mg/ml soll auf 2,5 mg/ml verdünnt werden. Man will 500 ml der schwächeren Lösung. Wie viel der Stammlösung braucht man? Wie viel Verdünnungsflüssigkeit muss hinzugefügt werden?",
          "hinweis": "c₁ · v₁ = c₂ · v₂: 50 × v₁ = 2,5 × 500. Dann: Verdünnungsflüssigkeit = 500 − v₁.",
          "felder": [
            {
              "label": "Stammlösung",
              "einheit": "ml",
              "loesung": 25,
              "tol": 0
            },
            {
              "label": "Verdünnungsflüssigkeit",
              "einheit": "ml",
              "loesung": 475,
              "tol": 0
            }
          ],
          "erklaerung": "50 × v₁ = 2,5 × 500 = 1250. v₁ = 1250 : 50 = 25 ml. Dann: 500 − 25 = 475 ml Verdünnungsflüssigkeit."
        },
        {
          "typ": "rechnen",
          "frage": "Für eine Mundspülung braucht man 0,5 % Lösung aus einer 20 % Stammlösung. Wie viel Stammlösung (ml) und Wasser (ml) für 200 ml Mundspülung?",
          "hinweis": "20 × v₁ = 0,5 × 200. v₁ in ml. Wasser = 200 − v₁.",
          "felder": [
            {
              "label": "Stammlösung",
              "einheit": "ml",
              "loesung": 5,
              "tol": 0
            },
            {
              "label": "Wasser",
              "einheit": "ml",
              "loesung": 195,
              "tol": 0
            }
          ],
          "erklaerung": "20 × v₁ = 100, also v₁ = 5 ml. Wasser = 200 − 5 = 195 ml. Die Stammlösung wird auf 1/40 verdünnt."
        },
        {
          "typ": "einteilen",
          "frage": "Was ist richtig? Falsch?",
          "kategorien": [
            "Richtig",
            "Falsch"
          ],
          "items": [
            {
              "t": "Je mehr ich verdünne, desto schwächer wird die Konzentration.",
              "k": 0
            },
            {
              "t": "Verdünnen heißt immer, die gleiche Menge Wasser hinzufügen.",
              "k": 1
            },
            {
              "t": "Die Formel c₁ · v₁ = c₂ · v₂ hilft, die richtige Menge auszurechnen.",
              "k": 0
            },
            {
              "t": "Wenn ich falsch verdünne, bemerkt das später niemand.",
              "k": 1
            }
          ],
          "hinweis": "Verdünnen ist zentral in der Pharmazie. Ein Fehler kann dazu führen, dass ein Patient zu viel oder zu wenig Wirkstoff bekommt.",
          "erklaerung": "Prüfung: Welche Rolle spielt doppeltes Kontrollieren?"
        }
      ]
    },
    {
      "id": "Pz3",
      "titel": "Halbwertszeit verstehen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Lüllmann & Fischer, Pharmakologie; Farmakokinetik; Zahlen konstruiert",
      "lernziel": "Die Halbwertszeit berechnen und verstehen, warum sie für die Dosierung wichtig ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wie schnell baut der Körper den Stoff ab",
          "absaetze": [
            "Ein Medikament mit einer Halbwertszeit von 6 Stunden: Wenn 100 mg gegeben werden, sind nach 6 Stunden noch 50 mg im Körper, nach 12 Stunden 25 mg, nach 18 Stunden 12,5 mg. Der Körper baut den Stoff kontinuierlich ab.",
            "Manche Medikamente haben eine Halbwertszeit von Minuten (wie Adrenalin), manche von Tagen (wie manche Antibiotika). Das bestimmt, wie oft man dosieren muss und wann ein Medikament aus dem Körper ist."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Medikament mit Halbwertszeit 8 Stunden wird in einer Dosis von 200 mg gegeben. Wie viel ist nach 8, 16 und 24 Stunden noch im Körper?",
          "hinweis": "Nach jeder Halbwertszeit halbiert sich die Menge.",
          "felder": [
            {
              "label": "Nach 8 Stunden",
              "einheit": "mg",
              "loesung": 100,
              "tol": 0
            },
            {
              "label": "Nach 16 Stunden",
              "einheit": "mg",
              "loesung": 50,
              "tol": 0
            },
            {
              "label": "Nach 24 Stunden",
              "einheit": "mg",
              "loesung": 25,
              "tol": 0
            }
          ],
          "erklaerung": "Jede 8 Stunden: 200 → 100 → 50 → 25 mg. Nach 24 Stunden (3 Halbwertszeiten) sind noch 1/8 = 25 mg übrig."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Schmerzmittel mit Halbwertszeit 4 Stunden wird täglich alle 6 Stunden gegeben (also 4 Dosen à je 100 mg). Nach wie vielen Stunden ist ungefähr die Hälfte der ersten Dosis abgebaut? Wie viel ist ungefähr nach 12 Stunden noch vom ersten Medikament im Körper?",
          "hinweis": "Halbwertszeit ist 4 Stunden. Nach 12 Stunden sind 3 Halbwertszeiten vergangen.",
          "felder": [
            {
              "label": "Halbwertszeit",
              "einheit": "Stunden",
              "loesung": 4,
              "tol": 0
            },
            {
              "label": "Nach 12 Std. noch im Körper",
              "einheit": "mg",
              "loesung": 12.5,
              "tol": 0.1
            }
          ],
          "erklaerung": "Nach 4 Stunden: 50 mg. Nach 8 Stunden: 25 mg. Nach 12 Stunden: 12,5 mg von der ersten Dosis. Dazu kommt aber der Stoff aus den nächsten Dosen."
        },
        {
          "typ": "wahl",
          "frage": "Ein Medikament mit Halbwertszeit 24 Stunden wird vergessen. Kann es nach 72 Stunden noch im Körper sein?",
          "optionen": [
            {
              "t": "Ja, aber nur noch 1/8 der ursprünglichen Dosis; das ist meist nicht mehr wirksam.",
              "ok": true
            },
            {
              "t": "Nein, nach 24 Stunden ist alles weg.",
              "ok": false,
              "warum": "Nach einer Halbwertszeit sind noch 50 %, nach zwei noch 25 %, nach drei noch 12,5 %."
            },
            {
              "t": "Ja, für immer, es ist giftig.",
              "ok": false,
              "warum": "Mit jeder Halbwertszeit sinkt die Menge, bis sie biologisch irrelevant ist."
            },
            {
              "t": "Es kommt auf die Farbe an.",
              "ok": false,
              "warum": "Die Halbwertszeit ist eine Eigenschaft des Stoffs, nicht seiner Farbe."
            }
          ],
          "erklaerung": "Nach 3 Halbwertszeiten (72 Stunden) sind noch 12,5 % vorhanden. Das ist der Grund für regelmäßige Dosierung."
        }
      ]
    },
    {
      "id": "Pz4",
      "titel": "Rezeptur herstellen: Von der Verordnung zur Zubereitung",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Modulhandbuch Pharmazeutische Technologie; Rezepturen konstruiert",
      "lernziel": "Eine Verordnung von Arzt zu einer fertigen Zubereitung machen; dies ist die anspruchsvollste Station.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Rezeptur ist wie ein Rezept in der Küche",
          "absaetze": [
            "Ein Arzt verordnet: ‚Zinksalbe 10 g, enthält 2 % Zinkoxid.' Der Pharmazeut muss das herstellen: Wie viel Zinkoxid braucht es? Ist die Menge insgesamt 10 g oder nur der Wirkstoff? Welche Grundlage? Wie wird es gemischt?",
            "Es gibt Regeln: Zuerst potente Wirkstoffe abwiegen, dann verdünnen, dann mit der Grundlage mischen. Doppelkontrolle ist nötig. Der Aufdruck auf der Schachtel muss stimmen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Verordnung: Ichthyol-Salbe 50 g, Gehalt 10 %. Wie viel Ichthyol braucht man? Wie viel Grundlage (z. B. Vaseline) muss dazu?",
          "hinweis": "10 % heißt 10 g pro 100 g. Bei 50 g: 50 × 10 : 100.",
          "felder": [
            {
              "label": "Ichthyol",
              "einheit": "g",
              "loesung": 5,
              "tol": 0
            },
            {
              "label": "Grundlage",
              "einheit": "g",
              "loesung": 45,
              "tol": 0
            }
          ],
          "erklaerung": "50 g × 0,1 = 5 g Ichthyol. Die Grundlage ist 50 − 5 = 45 g Vaseline (oder ähnlich)."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Verordnung: Corticoid-Creme 100 g mit Dexamethason 0,05 %. Die Creme wird in 5 g Dosen in kleine Döschen abgefüllt. Wie viel Dexamethason ist in jeder 5-g-Dose? Wie viele Döschen können gefüllt werden?",
          "hinweis": "Dexamethason gesamt: 100 × 0,0005. Pro 5 g: das durch 20.",
          "felder": [
            {
              "label": "Dexamethason pro Dose",
              "einheit": "mg",
              "loesung": 2.5,
              "tol": 0.1
            },
            {
              "label": "Anzahl der Döschen",
              "einheit": "Stück",
              "loesung": 20,
              "tol": 0
            }
          ],
          "erklaerung": "100 g × 0,0005 = 0,05 g = 50 mg Dexamethason. Pro 5-g-Dose: 50 : 20 = 2,5 mg. Insgesamt: 100 : 5 = 20 Döschen."
        },
        {
          "typ": "wahl",
          "frage": "Ein Pharmazeut soll eine Salbe mit 1 g Antibiotikum pro 100 ml (1 %) herstellen. Der Arzt hat geschrieben: ‚100 ml Salbe, 1 g Antibiotikum.' Was prüft der Pharmazeut sofort?",
          "optionen": [
            {
              "t": "Ob 1 g auf 100 ml oder auf 100 g gemeint ist; Salben sind fest, keine Flüssigkeiten; wahrscheinlich 100 g.",
              "ok": true
            },
            {
              "t": "Nichts, es ist klar.",
              "ok": false,
              "warum": "Es ist nicht eindeutig: ml oder g? Der Pharmazeut fragt nach."
            },
            {
              "t": "Er macht eine Salbe nach Volumen statt nach Masse.",
              "ok": false,
              "warum": "Falsch: Salben werden nach Masse abgewogen."
            },
            {
              "t": "Er nimmt an, der Arzt meine 100 ml.",
              "ok": false,
              "warum": "Wahrscheinlich ein Schreibfehler; der Pharmazeut reklamiert."
            }
          ],
          "erklaerung": "Ambiguität ist gefährlich in der Pharmazie. Der Pharmazeut hat eine Kontrollfunktion: Er fragt nach, wenn etwas nicht eindeutig ist."
        }
      ]
    },
    {
      "id": "Pz5",
      "titel": "Wechselwirkung: Wenn zwei Stoffe nicht passen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Lüllmann & Fischer, Pharmakologie, Kapitel Arzneimittelinteraktionen; Fälle konstruiert",
      "lernziel": "Typische Wechselwirkungen erkennen und die Risiken abwägen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn die Wirkung stärker oder schwächer wird",
          "absaetze": [
            "Ein Patient nimmt ein Blutdruckmedikament und ein bestimmtes Antibiotikum. Das Antibiotikum hemmt den Abbau des Blutdruckmedikaments im Körper. Die Konzentration wird zu hoch, der Blutdruck fällt zu sehr. Der Patient wird schwindlig.",
            "Pharmazeuten überprüfen die Rezepte auf solche Wechselwirkungen. Manchmal geht's auch, wenn man die Dosis anpasst. Manchmal muss ein anderes Medikament gewählt werden."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne die Situation der richtigen Kategorie zu.",
          "paare": [
            {
              "links": "Ein Patient nimmt Warfarin (Blutgerinnungshemmer) und fängt an, viel Brokkoli zu essen (viel Vitamin K).",
              "rechts": "Reduktion der Wirkung"
            },
            {
              "links": "Ein Schmerzmittel wird mit einem bestimmten Stoff kombiniert, der seinen Abbau hemmt.",
              "rechts": "Verstärkung der Wirkung"
            },
            {
              "links": "Zwei Medikamente werden zusammen giftig für die Nieren, obwohl sie einzeln sicher sind.",
              "rechts": "Zusätzliche Toxizität"
            },
            {
              "links": "Ein Medikament wird mit Alkohol kombiniert; die Benommenheit wird verstärkt.",
              "rechts": "Verstärkung der Nebenwirkung"
            }
          ],
          "erklaerung": "Wechselwirkungen können die Wirkung verstärken oder schwächen, neue Nebenwirkungen verursachen oder die Toxizität erhöhen."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist es wichtig, dass der Pharmazeut alle Medikamente eines Patienten kennt?",
          "optionen": [
            {
              "t": "Weil nur so Wechselwirkungen erkannt und gewarnt werden können; der Arzt schreibt manchmal nicht alle auf.",
              "ok": true
            },
            {
              "t": "Weil der Pharmazeut die Medikamente verbieten kann.",
              "ok": false,
              "warum": "Der Pharmazeut kann warnen und vorschlagen; entscheiden tut der Arzt."
            },
            {
              "t": "Weil der Apotheker Geheimnisse liebt.",
              "ok": false,
              "warum": "Es geht um Patientensicherheit, nicht um Geheimnisse."
            },
            {
              "t": "Weil Wechselwirkungen immer tödlich sind.",
              "ok": false,
              "warum": "Viele Kombinationen sind sicher; der Pharmazeut überprüft und warnt bei Risiken."
            }
          ],
          "erklaerung": "Der Pharmazeut ist der letzte Checkpoint vor dem Patienten. Diese Kontrollfunktion ist zentral für die Sicherheit."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Pz6",
      "titel": "Arzneistoffgehalte in einem komplexen Präparat (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Staatsexamen Pharmazie nach Studienordnung (Mainz 2018, ähnlich bundesweit). Der Studiengang ist bundesweit sehr ähnlich; Regelstudienzeit 4 Jahre plus praktisches Jahr.",
    "punkte": [
      "Im 1. Semester stehen laut typischen Studienabläufen Allgemeine Chemie (Vorlesung und Übung), Botanik und Zoologie (Vorlesung), Einführung in die Pharmazie (Seminar).",
      "Im 2. Semester: Analytik I und II (Vorlesungen), Pharmazeutische Chemie I (Vorlesung und Praktikum), Biologie.",
      "Ab dem 2. Semester kommen Pharmakokinetik, Pharmakologie und Pharmazeutische Technologie dazu.",
      "Im 4. Semester folgt die Staatsprüfung I (schriftlich), danach das praktische Jahr in Apotheken.",
      "Das Fach hat rund 15.845 Studierende, etwa 72 % Frauen und 21 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Arbeitsstunden. Im 1. Semester etwa 50 SWS Vorlesungen und Praktika; insgesamt 240 Punkte über 4 Jahre."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Viel Mathematik und Chemie.",
        "Schon im 1. Semester Allgemeine Chemie und Analytik. Wer mit Chemie nichts anfangen kann, wird Probleme haben."
      ],
      [
        "Es ist ein Staatsexamen, keine Bachelor-Noten.",
        "Am Ende zählt die schriftliche Prüfung I und II, nicht die Noten der einzelnen Fächer. Das ist stressig."
      ],
      [
        "Praktikum ist Pflicht.",
        "Neben der Theorie viel Labor und Praktikum. Es ist handwerklich."
      ],
      [
        "Es gibt Spezialisierungen.",
        "Pharmazie der Natur, Medizinalberufe, Industriepharmazie, Klinische Pharmazie: viele Wege danach."
      ],
      [
        "Abbruch: 15–20 % im Staatsexamen Pharmazie (Schätzung).",
        "Manche schaffen die Prüfungen nicht, andere finden das Fach zu spezialisiert. Früher Abbruch allgemein: etwa 11,8 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Klinische Pharmazie: in Krankenhäusern und Arztpraxen.",
      "Offizin-Pharmazie: in öffentlichen Apotheken vor Ort.",
      "Industriepharmazie: Entwicklung und Herstellung bei Pharma-Firmen.",
      "Pharmazie der Naturstoffe: Phytotherapeutika, Homöopathie.",
      "Stellen- und Gehaltszahlen nur für größere Berufsgruppen; einzelne Fachzahlen liegen nicht vor."
    ],
    "zahlen": [
      [
        "15.845",
        "Studierende der Pharmazie (Wintersemester 2025/26)"
      ],
      [
        "4",
        "Jahre Regelstudienzeit ohne praktisches Jahr"
      ],
      [
        "1",
        "Jahr praktische Ausbildung nach dem Staatsexamen"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung Staatsexamen Pharmazie (Mainz 2018); Statistisches Bundesamt (Studierende); Pharmazie-Fachverbände."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "physiotherapie",
  "name": "Physiotherapie",
  "farbe": "#6b9d6e",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2l-3 4h2V7h2v-1h2l-3-4zm0 8c-2 0-4 2-4 4v5h2v-5c0-1 1-2 2-2s2 1 2 2v5h2v-5c0-2-2-4-4-4zm-6 2c-1 0-2 1-2 2v8c0 1 1 2 2 2h2v-2h-2v-8h2v-2h-2zm14 0c-1 0-2 1-2 2v8c0 1 1 2 2 2h2v-2h-2v-8h2v-2h-2z\"/>",
  "dozent": "Dr. Müller",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert. Kein medizinischer Rat.",
  "kurz": "Bewegung wieder ermöglichen und Schmerz lindern.",
  "arbeitsweise": {
    "titel": "Wie Physiotherapie arbeitet",
    "absaetze": [
      "Physiotherapie ist Bewegungsmedizin: Mit Übungen, Mobilität und Training Menschen bei Verletzungen und Erkrankungen helfen. Der Bachelor dauert 3–4 Jahre und verbindet Anatomie, Biomechanik und Praxis.",
      "Physiotherapeuten arbeiten mit Patienten nach Unfällen (Prellungen, Brüche), nach Operationen (Reha), bei chronischen Erkrankungen (Rückenschmerz, Arthrose) und zur Prävention.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Bewegungsumfang (ROM) messen und normalisieren.",
      "Muskelkraft nach Manual-Muscle-Test bewerten.",
      "Eine Trainingsplanung machen: Ziele, Übungen, Progression.",
      "Schmerz-Verarbeitung verstehen: Nozizeption vs. Schmerz-Wahrnehmung.",
      "Langfristige Haftung erreichen: Warum halten Menschen nicht an Übungen?"
    ],
    "fussnote": "Quellen: Studienordnung BA Physiotherapie (z.B. Bochum 2026); Lehrbücher Anatomie und Biomechanik; WHO ICF (Internationale Klassifikation Funktionsfähigkeit). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Pt1",
      "titel": "Bewegungsumfang messen: ROM und Normalwerte",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Physiotherapie-Modulen, Untersuchung und Messung; Goniometer; Normalwerte konstruiert",
      "lernziel": "Mit Goniometer Gelenkbeweglichkeit messen und mit Normal-Werten vergleichen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn die Schulter nicht mehr hebt",
          "absaetze": [
            "ROM (Range of Motion) ist der Bewegungsumfang eines Gelenks. Eine normale Schulter hebt in Flexion (Vorne) bis etwa 170–180°, in Abduktion (Seite) bis etwa 160–180°, in Außenrotation etwa 80–90°. Nach einer Schulter-OP ist ROM oft eingeschränkt, und der Physiotherapeut misst täglich. Mit dem Goniometer (Winkelmesser) wird präzise gemessen.",
            "Wenn die ROM steigt (z.B. von 100° auf 130° in 2 Wochen), ist das Zeichen von Fortschritt. Der Patient kann wieder mehr."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Schulter nach OP: Flexion 60°. Normal ist 170°. Wie viel Grad fehlen? In Prozent der Norm?",
          "hinweis": "(170 − 60) : 170",
          "felder": [
            {
              "label": "Fehlender Umfang",
              "einheit": "Grad",
              "loesung": 110,
              "tol": 0
            },
            {
              "label": "Prozentual",
              "einheit": "%",
              "loesung": 64.7,
              "tol": 0.1
            }
          ],
          "erklaerung": "170 − 60 = 110° Unterschied. 110 : 170 ≈ 64,7 %. Die Schulter ist also nur 35,3 % ihrer normalen Beweglichkeit frei."
        },
        {
          "typ": "rechnen",
          "frage": "Nach 4 Wochen Training: Flexion 110°. Wie viel Grad Besserung? Wie viel Prozent der Norm (170°) fehlen jetzt noch?",
          "hinweis": "110 − 60 = 50° Besserung. 50 : 110 (neue Baseline) oder (110 − 60) : 170 (Norm).",
          "felder": [
            {
              "label": "Besserung",
              "einheit": "Grad",
              "loesung": 50,
              "tol": 0
            },
            {
              "label": "Noch fehlend zur Norm",
              "einheit": "%",
              "loesung": 35.3,
              "tol": 0.1
            }
          ],
          "erklaerung": "50° Besserung in 4 Wochen ist guter Fortschritt. 110 : 170 ≈ 64,7 % der Norm, also 100 − 64,7 = 35,3 % fehlen noch."
        },
        {
          "typ": "wahl",
          "frage": "Ein Physiotherapeut misst Hüft-Flexion: 80° (normal 110°). Das ist 73 % der Norm. Die Patientin sagt: ‚Meine andere Hüfte ist normal, warum unterscheidet sich diese so?'",
          "optionen": [
            {
              "t": "Nach einer Verletzung oder OP ist ROM eingeschränkt; das ist normal und wird mit Training wiederhergestellt.",
              "ok": true
            },
            {
              "t": "Weil eine Hüfte immer anders ist.",
              "ok": false,
              "warum": "Wenn vorher beide normal waren, ist der Unterschied pathologisch."
            },
            {
              "t": "Weil die ROM-Tabelle falsch ist.",
              "ok": false,
              "warum": "WHO-Standard ROM ist zuverlässig."
            },
            {
              "t": "Das ist normal, nichts zu machen.",
              "ok": false,
              "warum": "Nein, Training kann ROM wiederherstellen; der Therapeut muss aktiv sein."
            }
          ],
          "erklaerung": "ROM-Unterschied zwischen Seiten ist ein Zeichen für Dysfunktion. Der Physiotherapeut bereitet Übungen vor, um symmetrisch wiederherzustellen."
        }
      ]
    },
    {
      "id": "Pt2",
      "titel": "Muskelkraft testen: Manual Muscle Test (MMT)",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Physiotherapie-Modulen, Untersuchung und Testung; MMT-Skala 0–5; Zahlen konstruiert",
      "lernziel": "Mit dem Manual Muscle Test Muskelkraft messen und Schwäche erkennen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn der Patient nicht mehr greifen kann",
          "absaetze": [
            "MMT bewertet Muskelkraft auf Skala 0–5: 0 = keine Kontraktion, 1 = sichtbare/tastbare Kontraktion (aber kein Bewegung), 2 = Bewegung gegen Schwerkraft nicht möglich, 3 = Bewegung gegen Schwerkraft möglich (normal bei aktivem), 4 = Bewegung gegen Widerstand, aber schwächer als normal (Fachbegriff: Medical Research Council Grade 4), 5 = normale Kraft.",
            "Mit diesem einfachen Test kann der Therapeut schnell sehen: Welcher Muskel ist schwach? Hat der Patient Fortschritt? Das leitet die Übungswahl."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Kraft-Grad → Situation",
          "paare": [
            {
              "links": "MMT 0",
              "rechts": "Keine Kontraktion; komplette Lähmung"
            },
            {
              "links": "MMT 2",
              "rechts": "Patient bewegt den Arm nur, wenn die Schwerkraft ausgeschaltet ist (z. B. waagerecht gestützt), hebt ihn aber nicht gegen sie"
            },
            {
              "links": "MMT 3",
              "rechts": "Patient hebt Arm gegen Schwerkraft, aber kein Zusatz-Widerstand möglich"
            },
            {
              "links": "MMT 4",
              "rechts": "Patient hebt Arm gegen Zusatz-Widerstand, aber schwächer als normal"
            },
            {
              "links": "MMT 5",
              "rechts": "Normale Kraft, vollständiger Widerstand möglich"
            }
          ],
          "erklaerung": "0–1: Schwere Lähmung. 2–3: Erhebliche Schwäche. 4: Milde Schwäche. 5: Normal."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Patient nach Schlag (Stroke): Obere Extremität (Arm/Hand) MMT 2 (kann nicht gegen Schwerkraft heben). Nach 6 Wochen Training: MMT 4 (hebt gegen Widerstand, aber schwächer als normal). Wie viele Grade Besserung auf der MMT-Skala?",
          "hinweis": "4 − 2 = 2 Grade.",
          "felder": [
            {
              "label": "Kraft-Besserung",
              "einheit": "MMT-Grade",
              "loesung": 2,
              "tol": 0
            }
          ],
          "erklaerung": "2 Grades Besserung ist signifikant bei Schlag-Reha. Der Patient geht von schwerer Lähmung zu milder Schwäche."
        },
        {
          "typ": "wahl",
          "frage": "Ein Physiotherapeut testet einen Patienten mit Rücken-OP. Die Kraft der Oberschenkel-Strecke (Quadrizeps) ist MMT 3 (gegen Schwerkraft normal, aber kein Zusatz-Widerstand). Warum ist das ein Problem?",
          "optionen": [
            {
              "t": "Weil der Patient allein kaum aufstehen kann; MMT 4–5 ist nötig für tägliche Aktivität.",
              "ok": true
            },
            {
              "t": "Das ist normal, Schmerz macht das.",
              "ok": false,
              "warum": "Schmerz kann Rolle spielen, aber MMT 3 reicht nicht für Alltagsaktivität."
            },
            {
              "t": "Das ist okay, Training wird es besser.",
              "ok": false,
              "warum": "Nicht ganz: Nicht okay jetzt; der Patient braucht Hilfe beim Aufstehen."
            },
            {
              "t": "Das bedeutet, die OP war falsch.",
              "ok": false,
              "warum": "Nein, Post-OP-Schwäche ist normal; Training stellt wieder her."
            }
          ],
          "erklaerung": "MMT 3–4 ist der kritische Bereich: Der Patient funktioniert mit Schwierigkeiten. Ziel: MMT 5 (normal) für Unabhängigkeit."
        }
      ]
    },
    {
      "id": "Pt3",
      "titel": "Trainingsplan: Ziele, Übungen, Progression",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Physiotherapie, Trainingstheorie; Prinzipien, Individualisation; Beispiele konstruiert",
      "lernziel": "Einen strukturierten Trainingsplan machen: Was, wie oft, wann steigern?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Nicht alle Übungen sind gleich",
          "absaetze": [
            "Ein guter Plan hat: 1) Ziele (z.B. ‚Treppenlaufen ohne Schmerz'), 2) Spezifische Übungen (z.B. Bein-Presse, Treppen-Steigen), 3) Wiederholungen und Sätze (z.B. 3 Sätze à 10 Wiederholungen), 4) Häufigkeit (3× pro Woche), 5) Progression (Steigerung der Belastung).",
            "Der Therapeut passt an: Ist die Übung zu leicht (kein Fortschritt)? Zu schwer (Frustration, Verletzung)? Jede Woche wird überlegt: Erhöhen oder halten?"
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Patient soll Bein-Presse machen: 3 Sätze à 10 Wiederholungen, 2× pro Woche. Wie viele Wiederholungen pro Woche insgesamt?",
          "hinweis": "3 × 10 × 2 = ?",
          "felder": [
            {
              "label": "Wiederholungen pro Woche",
              "einheit": "",
              "loesung": 60,
              "tol": 0
            }
          ],
          "erklaerung": "30 Wiederholungen pro Trainingstag × 2 Tage = 60 Wiederholungen pro Woche."
        },
        {
          "typ": "rechnen",
          "frage": "Nach 2 Wochen: Der Patient findet die Übung zu leicht. Der Therapeut erhöht auf 4 Sätze à 12 Wiederholungen. Wie viele Wiederholungen ist das neu? Wie viel Prozent mehr?",
          "hinweis": "4 × 12 = 48 pro Tag. 48 × 2 = 96 pro Woche. (96 − 60) : 60",
          "felder": [
            {
              "label": "Neu pro Woche",
              "einheit": "",
              "loesung": 96,
              "tol": 0
            },
            {
              "label": "Steigerung",
              "einheit": "%",
              "loesung": 60,
              "tol": 0
            }
          ],
          "erklaerung": "96 Wiederholungen pro Woche ist 60 % mehr als 60. Das ist eine angemessene Steigerung."
        },
        {
          "typ": "wahl",
          "frage": "Ein Patient sagt nach 3 Wochen Training: ‚Die Übungen sind noch genau so schwer wie am Anfang. Ich habe kein Fortschritt.' Was könnte der Therapeut überprüfen?",
          "optionen": [
            {
              "t": "Macht der Patient die Übungen richtig? Ist die Belastung zu niedrig? Hat der Patient genug Schlaf und Ernährung? Was sind die konkreten Ziele?",
              "ok": true
            },
            {
              "t": "Der Patient ist nicht trainierbar.",
              "ok": false,
              "warum": "Jeder kann trainieren; die Strategie ist vielleicht falsch."
            },
            {
              "t": "3 Wochen ist nicht genug Zeit.",
              "ok": false,
              "warum": "Für manche Ziele ja, aber der Patient sollte erste kleine Fortschritte sehen."
            },
            {
              "t": "Es braucht eine andere Übung.",
              "ok": false,
              "warum": "Vielleicht, aber Wiederholung und Progression sind wichtiger als Abwechslung."
            }
          ],
          "erklaerung": "Plateaus sind normal; der Therapeut muss aktiv anpassen. Ohne Fortschritt verliert der Patient Motivation. Regelmäßige Rückmeldung und Anpassung sind Schlüssel."
        }
      ]
    },
    {
      "id": "Pt4",
      "titel": "Schmerz-Verarbeitung: Nozizeption vs. Schmerz-Wahrnehmung",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Schmerz-Neurowissenschaften, Schmerzpsychologie; Modelle; Fallbeispiele konstruiert",
      "lernziel": "Verstehen, dass Schmerz nicht gleich Verletzung ist. Dies ist anspruchsvoll.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum Schmerz nicht Schaden bedeutet",
          "absaetze": [
            "Nozizeption ist das Signal von Schmerz-Rezeptoren (Nociceptoren) zur Rückenmark und Gehirn: ‚Es ist heiß/spitz/überanstrengt.' Schmerz-Wahrnehmung ist das, was das Gehirn daraus macht. Der Gehirn kann das Signal amplify (verstärken, Angst, vorherige Erlebnis) oder dampen (dämpfen, Ablenkung, Vertrauen).",
            "Ein Beispiel: Ein Soldat im Kampf hat einen Schuss-Wunde, aber kein Schmerz (Angst überlagert Nozizeption). Ein Patient mit Bandscheibenvorfall hat starken Schmerz, aber der MRT zeigt eine kleine Bulge (Angst verstärkt das Signal). Training und Wiederbelebung können Schmerz senken, ohne die Struktur zu ändern."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ist das Nozizeption oder Schmerz-Wahrnehmung?",
          "paare": [
            {
              "links": "Hitzereiz an der Haut, Nociceptor-Signal",
              "rechts": "Nozizeption"
            },
            {
              "links": "Ein Patient mit kleinem MRT-Befund, aber starkem Schmerz und Angst",
              "rechts": "Schmerz-Wahrnehmung (verstärkt)"
            },
            {
              "links": "Ein Soldat mit Verletzung, aber kein Schmerz wegen Stress-Hormone",
              "rechts": "Nozizeption, aber Wahrnehmung gedämpft"
            },
            {
              "links": "Ein chronischer Rücken-Patient, der mit Training und Psycho-Therapie weniger Schmerz hat",
              "rechts": "Wahrnehmung ist reduziert, obwohl Struktur gleich bleibt"
            }
          ],
          "erklaerung": "Nozizeption ist Input. Wahrnehmung ist Output des Gehirns. Therapeut kann Wahrnehmung ändern, auch ohne Struktur zu ändern."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Patient hat 8/10 Schmerz-Skala zu Beginn. Nach 8 Wochen Training und Psycho-Education: 3/10. Die MRT-Bildgebung zeigt keinen Unterschied in der Struktur. Wie viel Schmerz-Reduktion?",
          "hinweis": "8 − 3 = 5 auf der Skala.",
          "felder": [
            {
              "label": "Schmerz-Reduktion",
              "einheit": "Punkte",
              "loesung": 5,
              "tol": 0
            },
            {
              "label": "Prozentual",
              "einheit": "%",
              "loesung": 62.5,
              "tol": 0.1
            }
          ],
          "erklaerung": "8 − 3 = 5 Punkte (62,5 % Reduktion). Das ist klinisch signifikant und zeigt die Kraft der Wahrnehmungs-Veränderung ohne strukturelle Heilung."
        },
        {
          "typ": "wahl",
          "frage": "Ein Patient mit chronischem Rücken-Schmerz hat gelernt: ‚Schmerz bedeutet nicht Schaden; Bewegung ist sicher.' Das verändert seine Schmerzwahrnehmung. Was ist passiert?",
          "optionen": [
            {
              "t": "Das Gehirn hat gelernt, Schmerz-Signal weniger zu verstärken; der Patient hat weniger Angst und mehr Vertrauen.",
              "ok": true
            },
            {
              "t": "Der Patient ignoriert echte Verletzung.",
              "ok": false,
              "warum": "Nein, der Patient unterscheidet zwischen Nozizeption (Signal) und Gefahr."
            },
            {
              "t": "Der Patient ist dumm, Schmerz ist immer schlecht.",
              "ok": false,
              "warum": "Das ist ein alter Mythos; die moderne Schmerzwissenschaft zeigt: Wahrnehmung ist veränderbar."
            },
            {
              "t": "Das funktioniert nicht bei echtem Schmerz.",
              "ok": false,
              "warum": "Doch, bei chronischem Schmerz ist Neuralplastizität die Grundlage der Heilung."
            }
          ],
          "erklaerung": "Modernes Schmerzverständnis: Schmerz ist ein Gehirn-Output, nicht nur ein Signal von Schaden. Training, Psycho-Therapie und Vertrauen können Schmerz reduzieren, auch wenn die Struktur unverändert ist. Das ist nicht ‚sich einbilden', sondern echte Neuralplastizität."
        }
      ]
    },
    {
      "id": "Pt5",
      "titel": "Therapie-Haftung: Warum halten Menschen nicht an Übungen?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Verhaltensmedizin und Adhärenz-Forschung; Barrieren und Strategien",
      "lernziel": "Verstehen, warum Patienten nicht trainieren und wie man das ändert.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das größte Problem ist nicht die Übung, sondern die Langfristigkeit",
          "absaetze": [
            "50–70 % der Patienten hören auf zu trainieren, bevor sie Ziel erreichen. Warum? Zu viel Schmerz zu Anfang, zu langweilig, zu stressig, Ergebnis nicht sichtbar, Therapeut-Beziehung schlecht, Lebensstress (Job, Familie).",
            "Ein guter Therapeut baut Haftung ein: Ziele gemeinsam setzen, kleine Erfolge feiern, regelmäßiges Feedback, Flexibilität (wenn Schmerz zu hoch: anpassen, nicht abbrechen), sozialen Support einspannen (Familie, Freunde)."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was hilft, was schadet der Haftung?",
          "kategorien": [
            "Hilft",
            "Schadet"
          ],
          "items": [
            {
              "t": "Den Patienten fragen, was sein Ziel ist (z.B. wieder Fußball spielen)",
              "k": 0
            },
            {
              "t": "Dem Patienten sagen: ‚Das ist der Standard-Plan, du machst das'",
              "k": 1
            },
            {
              "t": "Jede Woche eine SMS/Anruf zur Erinnerung und Unterstützung",
              "k": 0
            },
            {
              "t": "Dem Patienten sagen: ‚Wenn du Schmerz hast, musst du tougher sein'",
              "k": 1
            }
          ],
          "hinweis": "Mitbestimmung und Ziel-Beteiligung helfen. Druck und Ignoranz der Schmerzen schaden.",
          "erklaerung": "Frage: Was würde dich motivieren, an Übungen zu bleiben?"
        },
        {
          "typ": "wahl",
          "frage": "Ein Physiotherapeut merkt, dass ein Patient nach 4 Wochen nicht die Hausaufgaben macht. Der Patient sagt: ‚Ich bin zu beschäftigt.' Der Therapeut sollte:",
          "optionen": [
            {
              "t": "Nachfragen: Was genau ist zu stressig? Wie viel Zeit hast du wirklich? Können wir die Übung vereinfachen oder Dauer reduzieren?",
              "ok": true
            },
            {
              "t": "Den Patienten ablehnen, weil er nicht mitspielt.",
              "ok": false,
              "warum": "Das ist unfair; der Therapeut muss flexibel sein."
            },
            {
              "t": "Den gleichen Plan fortsetzen und hoffen, es wird besser.",
              "ok": false,
              "warum": "Es wird nicht besser, wenn die Hürden gleich sind."
            },
            {
              "t": "Eine ganz andere Übung vorschlagen.",
              "ok": false,
              "warum": "Vielleicht, aber erst verstehen, was die echte Hürde ist."
            }
          ],
          "erklaerung": "Haftung ist nicht Patient-Schuld, sondern therapeutisches Problem. Der Therapeut muss aktiv anpassen und motivieren. Dies ist der Unterschied zwischen guter und mittelmäßiger Therapie."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Pt6",
      "titel": "Prävention von Sportverletzungen: Training und Prävention (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: BA Physiotherapie Bochum (2026). Der Studiengang ist bundesweit sehr ähnlich; Regelstudienzeit 3–4 Jahre.",
    "punkte": [
      "Im 1. Semester stehen Anatomie und Biomechanik, Physiologie, Medizinische Psychologie, Einführung in Physiotherapie.",
      "Im 2. Semester: Untersuchung und Testung, Therapeutische Verfahren (Massage, manuelle Therapie), Trainings-Theorie, Praktika.",
      "Im 3. Semester: Spezielle Themen (Orthopädie, Neurologie, Kardiologie), Trainingsplanung, Fallbearbeitungen.",
      "Im 4. Semester: Vertiefungs-Praktika, Bachelor-Thesis.",
      "Das Fach hat rund 4.471 Studierende, etwa 63 % Frauen und 10 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Arbeitsstunden. Im 1. Semester etwa 24 SWS; insgesamt 120–180 Punkte über 3–4 Jahre."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Es ist nicht Massage, sondern Wissenschaft.",
        "Massage ist ein Werkzeug; Physiotherapie ist Trainings-, Bewegungs-, Schmerz-Wissenschaft."
      ],
      [
        "Praktika beginnen früh und sind intensiv.",
        "Schon ab Sem. 2 echte Patienten-Behandlung in Klinik oder Praxis."
      ],
      [
        "Langzeiteffekt ist das Ziel.",
        "Nicht nur Schmerz weg, sondern Patient kann wieder Sport, Alltagsaktivität; Haftung ist zentral."
      ],
      [
        "Psychologie und Verhalten sind genauso wichtig wie Anatomie.",
        "Motivation, Angst-Vermeidung, Stress: diese beeinflussen Ergebnis stark."
      ],
      [
        "Abbruch: 15–20 % im BA Physiotherapie (Schätzung).",
        "Manche mögen nicht mit Patienten arbeiten, andere finden die Wissenschaft zu schwer. Früher Abbruch allgemein: etwa 11,8 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Klinische Physiotherapie: Klinik, Reha-Kliniken, chronische Patienten.",
      "Ambulante Praxis: Privatpatienten, Versicherte, flexibles Timing.",
      "Sport-Physiotherapie: Athleten, Prävention, Leistungs-Optimierung.",
      "Spezialisten: Pädiatrie, Neurologie, Kardio, Beckengesundheit.",
      "Stellen- und Gehaltszahlen nur für größere Gruppen; einzelne Fachzahlen liegen nicht vor."
    ],
    "zahlen": [
      [
        "4.471",
        "Studierende der Physiotherapie (Wintersemester 2025/26)"
      ],
      [
        "180",
        "Maximal Leistungspunkte über 3–4 Jahre"
      ],
      [
        "63 %",
        "Frauenanteil"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung BA Physiotherapie Bochum (2026); Lehrbücher Anatomie, Biomechanik, Trainingstheorie; WHO ICF; Statistisches Bundesamt (Studierende)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "raumplanung",
  "name": "Raumplanung",
  "farbe": "#01579b",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M2 2h20v20H2V2zM5 5h4v4H5V5zM11 5h4v4h-4V5zM17 5h2v14h-2V5zM5 11h4v4H5v-4zM11 11h4v4h-4v-4zM5 17h4v2H5v-2zM11 17h4v2h-4v-2z\"/>",
  "dozent": "Prof. Dr. Leclercq",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Städte, Regionen und Flächen zukunftsfähig planen.",
  "arbeitsweise": {
    "titel": "Wie Raumplanung arbeitet",
    "absaetze": [
      "Raumplanung ist Stadtplanung + Regionalplanung + Nachhaltigkeitsdenken. Sie fragt: Wo baue ich Wohnungen, Gewerbe, Parks? Wie vermeidet man Zersiedelung? Wie macht eine Region sich zukunftsfest? Im 1. Semester: Kartenlesen, Stadt- und Regionalgeschichte, erste Planungsgesetze, Demografische Daten.",
      "Das Fach ist kreativ und regulatorisch zugleich: Pläne zeichnen, aber auch Baurecht, Beteiligungsverfahren, Interessenkonflikte verstehen.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Raumstruktur analysieren und Karten lesen.",
      "Demografische Trends und Daten interpretieren.",
      "Flächenbilanz rechnen (Wohnung, Verkehr, Grün).",
      "Nachhaltigkeitsziele in Planungskonzepte umsetzen (zäh).",
      "Konflikte und Beteiligungsprozesse managen."
    ],
    "fussnote": "Quellen: Raumplanungs-Lehrbücher; Planungsgesetze; Statistiken. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Ra1",
      "titel": "Raumstruktur-Typen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Stadt-Geographie-Klassifikationen; Beispiele konstruiert",
      "lernziel": "Städte und Regionen nach Struktur und Funktion ordnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Stadt hat Muster",
          "absaetze": [
            "Eine Weltstadt (z. B. Berlin, London) hat ein großes Hinterland, Wohn- und Gewerbeflächenmix, öffentliche Verkehre. Eine Mittelstadt (z. B. 50.000–100.000 Einwohner) ist oft Zentrum für Handwerk, Dienstleistung und Handel für ihr Umland. Ein Dorf (unter 5.000) hat weniger Funktionen.",
            "Diese Typologien helfen bei Planung: Was braucht welche Stadt? Ein Dorf braucht keine U-Bahn, eine Weltstadt nicht nur Parkplätze."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Funktion hat welcher Stadt-Typ?",
          "kategorien": [
            "Weltstadt",
            "Mittelstadt",
            "Dorf"
          ],
          "items": [
            {
              "t": "Regionales Handelszentrum für 200.000 Menschen",
              "k": 1
            },
            {
              "t": "Bahnhof mit internationalen Verbindungen",
              "k": 0
            },
            {
              "t": "Lokale Grund- und Mittelschule",
              "k": 2
            },
            {
              "t": "Spezialisierte Fachkliniken, Universität",
              "k": 0
            },
            {
              "t": "Lokale Handwerksbetriebe, Metzger, Bäcker",
              "k": 2
            }
          ],
          "hinweis": "Weltstädte sind Zentren; Mittelstädte bedienen Regionen; Dörfer sind lokal.",
          "erklaerung": "Frage: Welcher Radius wird bedient?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Region hat 1 Mio. Einwohner. Davon 400.000 in der Hauptstadt, 200.000 in zwei Mittelstädten à 100.000, Rest in Dörfern. Wie viel Prozent in Weltstadt, wie viel dezentral?",
          "hinweis": "Weltstadt 400.000 : 1.000.000 = 40 %. Dezentral 60 %.",
          "felder": [
            {
              "label": "Anteil Weltstadt (%)",
              "einheit": "%",
              "loesung": 40,
              "tol": 0
            },
            {
              "label": "Anteil dezentral (%)",
              "einheit": "%",
              "loesung": 60,
              "tol": 0
            }
          ],
          "erklaerung": "400.000 : 1.000.000 = 0,4 = 40 %. Das ist typisch für viele europäische Länder."
        }
      ]
    },
    {
      "id": "Ra2",
      "titel": "Demografische Trends und Flächenbedarf",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Statistischen Methoden; Daten konstruiert",
      "lernziel": "Bevölkerungsprognose rechnen und Flächen-Konsequenzen ableiten.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wohnungen für wen?",
          "absaetze": [
            "Eine Stadt wächst von 100.000 auf 120.000 Einwohner. Die Familie wird kleiner (2,5 Personen pro Haushalt bisher, künftig 2,0). Wie viele Wohnungen braucht es? Bisher 100.000 : 2,5 = 40.000 Wohnungen. Künftig 120.000 : 2,0 = 60.000. Also 20.000 neue, nicht 20.000 × 2,5 = 50.000.",
            "Fläche folgt: Ein Einfamilienhaus mit Garten braucht 400 m² Bauland, eine Wohnung in der Platte 60 m² Wohnfläche + 100 m² Anteil Verkehr/Grün."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Stadt mit 100.000 Einwohnern, Haushaltsgröße 2,0 Personen, braucht 50.000 Wohnungen. Durchschnitt 70 m² Wohnfläche pro Wohnung. Wie viel Brutto-Wohnfläche insgesamt? Der Flächenbedarf (mit Verkehr, Grün) ist 1,5-fach die Wohnfläche. Wie viel Fläche insgesamt (m²)?",
          "hinweis": "50.000 × 70 = 3.500.000 m² Wohnfläche. × 1,5 = 5.250.000 m² = 525 Hektar.",
          "felder": [
            {
              "label": "Brutto-Wohnfläche (m²)",
              "einheit": "m²",
              "loesung": 3500000,
              "tol": 0
            },
            {
              "label": "Flächenbedarf mit Infrastruktur (Hektar)",
              "einheit": "ha",
              "loesung": 525,
              "tol": 0
            }
          ],
          "erklaerung": "50.000 × 70 = 3.500.000 m² reine Wohnfläche. Mit Straßen, Parks, Schulen (Faktor 1,5) sind es 5,25 Millionen m² = 525 ha."
        }
      ]
    },
    {
      "id": "Ra3",
      "titel": "Flächennutzungsplan-Bilanz",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Planungs-Rechengesetzen; Daten konstruiert",
      "lernziel": "Flächenkategorien (Wohnen, Gewerbe, Grün, Verkehr) berechnen und optimieren.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wie viel von welcher Fläche?",
          "absaetze": [
            "Ein Flächennutzungsplan zeigt: So viel Prozent für Wohnen (z. B. 35 %), Gewerbe (15 %), Verkehr (12 %), Grün (25 %), Sonstiges. Die Bilanz muss 100 % ergeben. Eine Balance zwischen Wohnen, Arbeiten und Regeneration ist das Ziel.",
            "Zu viel Verkehr erstickt die Stadt. Zu wenig Grün macht sie ungesund. Nachhaltige Pläne balancieren."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Stadt 50 km² Fläche: 20 km² Wohnen, 8 km² Gewerbe, 6 km² Verkehr, 10 km² Grün, Rest Sonstiges. Prozentanteile?",
          "hinweis": "Total 50 km². Wohnen 20:50=40%, Gewerbe 8:50=16%, Verkehr 6:50=12%, Grün 10:50=20%, Sonstiges 6:50=12%.",
          "felder": [
            {
              "label": "Wohnen (%)",
              "einheit": "%",
              "loesung": 40,
              "tol": 0
            },
            {
              "label": "Verkehr (%)",
              "einheit": "%",
              "loesung": 12,
              "tol": 0
            },
            {
              "label": "Grün (%)",
              "einheit": "%",
              "loesung": 20,
              "tol": 0
            }
          ],
          "erklaerung": "20+8+6+10+6=50. Prozente: 40%, 16%, 12%, 20%, 12%."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist ein niedriger Verkehrsflächenanteil (z. B. 10 %) ein Nachhaltigkeitsziel?",
          "optionen": [
            {
              "t": "Weil weniger Straße mehr Platz für Grün und Wohnen freilässt, und weil kompakte Städte ÖPNV ermöglichen und Autoabhängigkeit reduzieren.",
              "ok": true
            },
            {
              "t": "Weil Autos unbequem sind.",
              "ok": false,
              "warum": "Das spielte eine Rolle, aber es geht um Flächeneffizienz."
            },
            {
              "t": "Weil Straßenbau teuer ist.",
              "ok": false,
              "warum": "Nicht ganz: Nachhaltigkeit ist nicht nur wirtschaftlich."
            },
            {
              "t": "Weil Fußgänger mehr zählen als Autofahrer.",
              "ok": false,
              "warum": "Ethisch wahr; hier ist es Platzeffizienz."
            }
          ],
          "erklaerung": "Kompakte Mischnutzung spart Fläche und ermöglicht Mobilität ohne Auto."
        }
      ]
    },
    {
      "id": "Ra4",
      "titel": "Nachhaltige Entwicklung und Konflikte",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Agenda 2030 und Planungs-Ethik (Station 4 anspruchsvoll).",
      "lernziel": "Zielkonflikte zwischen Wachstum, Nachhaltig­keit und Interessensgruppen abwägen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Alles möglich ist nicht möglich",
          "absaetze": [
            "Jede Stadt will mehr Einwohner (Wachstum = Steuern, Arbeitsplätze), weniger Verkehr (Emissionen) und mehr Grün (Lebensqualität). Das widerspricht sich: Mehr Menschen brauchen mehr Raum. Prioritäten setzen heißt, einen Konflikt zu lösen oder zu verschieben.",
            "SDG 11 (Nachhaltige Städte) sagt: Bezahlbar, sicher, inklusiv, umweltfreundlich. Aber Bezahlbar und zentral-urban sind oft Gegensätze (teure Innenstädte, günstige Peripherie)."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was ist Interessens-Konflikt in der Raumplanung?",
          "kategorien": [
            "Zielkonflikt (Ziele widersprechen)",
            "Interessengruppe tritt nicht auf"
          ],
          "items": [
            {
              "t": "Junge Familien wollen große Wohnungen, aber Bodenpreis ist hoch.",
              "k": 0
            },
            {
              "t": "Autofahrer wollen breite Straßen, Fußgänger wollen Gehwege.",
              "k": 0
            },
            {
              "t": "Industrie braucht Fläche, Naturschutz braucht Ruhe.",
              "k": 0
            },
            {
              "t": "Investor will dichtes Bauen (Rendite), Bewohner wollen Parks und Licht.",
              "k": 0
            },
            {
              "t": "Regierung plant, keiner macht Einwände.",
              "k": 1
            }
          ],
          "hinweis": "Raumplanung ist Konflikt-Management unter Zielkonflikten.",
          "erklaerung": "Frage: Welche Gruppen sind betroffen, welche Ziele stehen gegen welche?"
        },
        {
          "typ": "wahl",
          "frage": "Warum ist Beteiligung ('Partizipation') in modernem Planen zentral?",
          "optionen": [
            {
              "t": "Weil Konflikte offene Debatten brauchen, um nachhaltig lösbar zu sein; Top-down Pläne treffen auf Widerstand und zerfallen, wenn nicht mitgenommen wurde.",
              "ok": true
            },
            {
              "t": "Weil Demokratie Wahlen sind.",
              "ok": false,
              "warum": "Partizipation ist mehr als Wahlen."
            },
            {
              "t": "Weil Konflikte böse sind und vermieden werden sollten.",
              "ok": false,
              "warum": "Konflikte sind natürlich; offene Debatten sind konstruktiv."
            },
            {
              "t": "Weil Planer allein nicht alles können.",
              "ok": false,
              "warum": "Das auch; lokales Wissen der Bewohner ist wertvoll."
            }
          ],
          "erklaerung": "Pläne, die Betroffene einbeziehen, haben höhere Akzeptanz und weniger Rechtsstreit."
        }
      ]
    },
    {
      "id": "Ra5",
      "titel": "Verkehr und Mobilität in der Stadt",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Stadt-Verkehrs-Planung; Fallstudien konstruiert",
      "lernziel": "Mobilitätskonzepte mit Verkehrsmitteln und Flächen-Bilanzierung verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Auto ist König, braucht aber Platz",
          "absaetze": [
            "Ein Auto braucht beim Fahren 5–7 m² Straßenfläche, beim Parken 25 m² (inkl. Zufahrten, Wendeflächen). Ein Pkw befördert 1–2 Menschen; ein Bus befördert 50 und braucht deutlich weniger Fläche pro Person-km. Nachhaltige Mobilität setzt auf Öpnv, Fahrrad, zu Fuß.",
            "Aber: Flächensparen ist nicht böse gegen Autofahrer, sondern Realität. Fläche ist endlich."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Stadt 100.000 Einwohner, 40 % haben Auto (40.000 Autos). Parkplatz-Faustform: 1,5 Plätze pro Auto (1 Privat, 0,5 öffentlich) = 60.000 Plätze. Jeder Platz 25 m². Wie viel ha Parkfläche?",
          "hinweis": "60.000 × 25 = 1.500.000 m² = 150 ha.",
          "felder": [
            {
              "label": "Parkfläche (ha)",
              "einheit": "ha",
              "loesung": 150,
              "tol": 0
            }
          ],
          "erklaerung": "60.000 Plätze × 25 m²/Platz = 1,5 Millionen m² = 150 Hektar. Eine durchschnittliche Stadt verliert eine ganze Ortschaft an Parkplätze."
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne Mobilitäts-Option und Flächenbedarf.",
          "paare": [
            {
              "links": "Auto (inkl. Parkplatz)",
              "rechts": "Höher als ÖPNV, höher als Rad"
            },
            {
              "links": "ÖPNV (Bus, Straßenbahn)",
              "rechts": "Deutlich niedriger als Auto"
            },
            {
              "links": "Fahrrad",
              "rechts": "Niedrig, Bike-Parkplatz klein"
            },
            {
              "links": "Zu Fuß",
              "rechts": "Nur Gehweg (gering)"
            }
          ],
          "erklaerung": "Auto braucht Fläche (Fahrbahn + Parkplatz). ÖPNV ist platzsparend."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Ra6",
      "titel": "Freiraum-Planung und Klimaanpassung (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Universität, Bachelor Raumplanung (2025). Das Programm verbindet Theorie (Geographie, Geschichte, Recht) mit Entwurf (Pläne, CAD); Studienbeginn im Wintersemester.",
    "punkte": [
      "Im 1. Semester stehen: Einführung Raumplanung (5 LP), Kartographie und Geoinformation (5 LP), Stadt- und Regionalgeschichte (4 LP), Einführung Planungsrecht (4 LP). Summe: 18 LP.",
      "Entwurf-Workshops parallel, in denen Studierende einfache Flächenpläne zeichnen.",
      "Im 2.–6. Semester: Spezialverfahren (Freiraum, Verkehr, Nachhaltigkeitsplanungen), Recht, Planungspraxis. Regelstudienzeit: 6 Semester.",
      "Praktika in Planungsbüros sind üblich und wichtig.",
      "Das Fach hat rund 6.455 Studierende, etwa 55 % Frauen und 23 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. 18 LP im 1. Semester = 540 Stunden; bei 26 Semesterwochen etwa 21 Stunden pro Woche."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Pläne sind politisch, nicht neutral.",
        "Ein Plan bevorteilt die eine Gruppe, benachteiligt die andere. Wert-Neutralität ist unmöglich."
      ],
      [
        "Konflikte sind die Norm, nicht die Ausnahme.",
        "Beteiligungsprozesse können lange dauern und enden ohne Einigung."
      ],
      [
        "Recht ist komplex: BauGB, Regionalplanung, Denkmalschutz.",
        "Eine kleine Änderung am Plan braucht oft monatelange Verfahren."
      ],
      [
        "Fachleute haben begrenzte Macht.",
        "Politische Entscheidung kann gegen Fachplanung gehen; das ist demokratisch, aber frustrierend."
      ],
      [
        "Abbruch: Schätzung Technik 15–20 %.",
        "DZHW schätzt für Ingenieur-Bachelor 15–20 % ohne Abschluss (Absolventenjahrgang 2020)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Stadtplanungs- und Raumordnungsbehörden, Privatplanungsbüros, Architekturbüros mit Planungs-Team, Immobilienentwicklung, Naturschutzverbände, Verkehrs- und Infrastruktur-Planung, Forschung.",
      "Raumplaner bei einer Stadtverwaltung, Planer im Büro, Projektmanager in der Entwicklung.",
      "Stellen- und Gehaltszahlen nur für breite Ingenieur-Gruppen."
    ],
    "zahlen": [
      [
        "6.455",
        "Studierende der Raumplanung (Wintersemester 2025/26)"
      ],
      [
        "18",
        "Leistungspunkte im 1. Semester"
      ],
      [
        "6",
        "Semester Regelstudienzeit"
      ]
    ],
    "zahlenQuelle": "Quellen: Raumplanungs-Lehrbücher; Baugesetzbuch und RegionalplanungsVO; Statistisches Bundesamt (Studierende); DZHW Brief 05/2022 (Abbruch)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "sonderpaedagogik",
  "name": "Sonderpädagogik",
  "farbe": "#9b59a1",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<circle cx=\"8\" cy=\"6\" r=\"2\"/><circle cx=\"16\" cy=\"6\" r=\"2\"/><path d=\"M5 10h3M16 10h3\"/><path d=\"M7 14h2M17 14h2\"/><path d=\"M6 18h3M15 18h3\"/><path d=\"M12 11v8\"/><path d=\"M9 15h6\"/>",
  "dozent": "Frau Prof. Dr. Becker",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Begriffe und Fallbeispiele sind konstruiert.",
  "kurz": "Verschiedenheit als Normalfall, Barrieren abbauen.",
  "arbeitsweise": {
    "titel": "Wie Sonderpädagogik arbeitet",
    "absaetze": [
      "Sonderpädagogik beschäftigt sich mit Erziehung, Bildung und Entwicklungsförderung von Kindern und Jugendlichen mit Behinderungen oder Beeinträchtigungen. Das Fach ist nicht auf Defizite fixiert, sondern auf Ressourcen und Partizipation: Wie lässt sich Inklusion umsetzen? Welche Barrieren gibt es?",
      "Das Studium verbindet Theorie (Behinderungsbegriffe, Lernbehinderung, körperliche Beeinträchtigung, emotionale und soziale Entwicklung) mit Praxis (Diagnostik, Förderplanung, spezialisierte Unterrichtsmethoden).",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Behinderung: ein Merkmal oder ein Ergebnis von Barrieren?",
      "Einzelnen fördern und die Gruppe zusammenhält: Inklusion.",
      "Mit Tests Förderbedarf feststellen – und danach?",
      "Wenn die Schule nicht passt: Alternativen erkunden.",
      "Wer bestimmt Erfolg? Noten messen nicht alles."
    ],
    "fussnote": "Quellen: Modulhandbuch BA Heilpädagogik Inclusion Studies, HSZG (2022); Borchert, Einführung in die Sonderpädagogik (2007), Oldenbourg Verlag. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Sd1",
      "titel": "Behinderung oder Barriere?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Modulhandbuch HSZG und Borchert, Kapitel 1 (Behinderungsbegriffe: medizinisches vs. soziales Modell); Fälle konstruiert",
      "lernziel": "Den Unterschied zwischen medizinischem und sozialem Behinderungsbegriff verstehen und anwenden.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Dasselbe Kind, zwei Blickwinkel",
          "absaetze": [
            "Ein Kind sitzt im Rollstuhl. Das medizinische Modell sieht: ein körperliches Merkmal, ein Defizit, das Erziehung erfordert. Das soziale Modell sieht: die Treppen an der Schule, die fehlende Rampe, die Haltung der Mitschüler. Behinderung entsteht nicht allein durch die Körperform, sondern durch Barrieren in der Umwelt.",
            "Neuere Ansätze verbinden beide Perspektiven: Die körperliche Situation ist real, aber wie die Gesellschaft darauf reagiert, ist gestaltbar."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Ein Schüler hat Leseschwäche. Nach welchem Modell ist das ein Problem des Schülers allein?",
          "optionen": [
            {
              "t": "Nach dem medizinischen Modell: Das Merkmal sitzt im Kind.",
              "ok": true
            },
            {
              "t": "Nach dem sozialen Modell, denn es mangelt an guten Leselernmethoden.",
              "ok": false,
              "warum": "Das soziale Modell sieht Barrieren in Strukturen und Umwelt, nicht im Kind."
            },
            {
              "t": "Beide Modelle sehen das gleich.",
              "ok": false,
              "warum": "Nein, sie unterscheiden sich grundlegend."
            },
            {
              "t": "Das hängt davon ab, wie schlecht die Leseschwäche ist.",
              "ok": false,
              "warum": "Das Modell ist philosophisch, nicht von der Schweregrad abhängig."
            }
          ],
          "erklaerung": "Das medizinische Modell fragt: Was ist mit dem Kind nicht in Ordnung? Das soziale Modell fragt: Wie baut die Schule Barrieren auf, und wie lassen sie sich abbauen?"
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne jedem Beispiel das passende Modell zu.",
          "paare": [
            {
              "links": "Ein Kind mit Lernbehinderung bekommt den gleichen Unterricht wie alle, aber mit mehr Zeit und anderen Materialien.",
              "rechts": "sozial: Umwelt wird angepasst"
            },
            {
              "links": "Ein Kind mit körperlicher Beeinträchtigung wird täglich trainiert, um seine Motorik zu verbessern.",
              "rechts": "medizinisch: Fokus auf das Merkmal"
            },
            {
              "links": "Eine Schule hat keine Toilette für Rollstuhlfahrer, deshalb können solche Schüler nicht angemeldet werden.",
              "rechts": "sozial: Barriere in der Struktur"
            },
            {
              "links": "Ein Kind wird diagnostiziert und erhält einen Förderplan mit klaren Zielen.",
              "rechts": "medizinisch: Diagnose und Behandlung"
            }
          ],
          "erklaerung": "Das medizinische Modell sieht Behandlung und Therapie vor, das soziale Modell sieht Partizipation und Umgestaltung."
        }
      ]
    },
    {
      "id": "Sd2",
      "titel": "Förderschwerpunkt erkennen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Borchert, Kapitel 3 (Lernbehinderung, körperliche und motorische Behinderung, Sinnesbehinderung, emotionale und soziale Entwicklung); Häufigkeitsangaben konstruiert",
      "lernziel": "Die wichtigsten Förderschwerpunkte unterscheiden und Merkmale zuordnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Fünf Wege der Unterstützung",
          "absaetze": [
            "Das deutsche Schulsystem unterscheidet mehrere Förderschwerpunkte: Lernen, körperliche und motorische Entwicklung, Hören, Sehen, emotionale und soziale Entwicklung und Sprache. Jeder Schwerpunkt erfordert andere Mittel.",
            "Inklusion heißt nicht, alle im gleichen Klassenzimmer zu unterrichten. Es heißt, jedem Kind gerecht zu werden – in der gleichen Schule, wenn möglich, oder in spezialisierten Schulen, wenn das besser passt."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welcher Schwerpunkt passt zu welchen Merkmalen?",
          "kategorien": [
            "Lernbehinderung",
            "Körperlich-motorisch",
            "Sinnesbehind. (Hören/Sehen)",
            "Emotional-sozial"
          ],
          "items": [
            {
              "t": "Kind braucht veränderte Lernziele und speziell strukturierten Unterricht.",
              "k": 0
            },
            {
              "t": "Kind braucht Rampen, barrierefreien Zugang, spezialisierte Materialien.",
              "k": 1
            },
            {
              "t": "Kind braucht Gebärdensprachdolmetscher oder Brailledrucker.",
              "k": 2
            },
            {
              "t": "Kind zeigt Verhaltensprobleme, Aggressivität oder Angststörungen.",
              "k": 3
            },
            {
              "t": "Kind hat kognitiv unbegrenzte Fähigkeiten, aber motorische Einschränkungen.",
              "k": 1
            },
            {
              "t": "Kind zieht sich zurück, hat Angst vor der Gruppe und weint oft.",
              "k": 3
            }
          ],
          "hinweis": "Jeder Schwerpunkt verlangt spezialisierte Lehrkräfte und Ressourcen.",
          "erklaerung": "Achte darauf, was konkret Hilfe benötigt: Lernprozesse, physische Umwelt, Wahrnehmung oder Verhalten?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Schule hat 400 Schüler. 10 % erhalten eine Diagnose ,Lernbehinderung'. Von diesen lernen 60 % an der gleichen Schule mit Förderplan, 40 % besuchen eine Förderschule. Wie viele sind das je Gruppe? Wie viel Prozent aller 400 sind an der Förderschule?",
          "hinweis": "10 % von 400. Dann 60 % davon im gleichen Ort, 40 % außerhalb. Zuletzt: Schule-Schüler durch 400.",
          "felder": [
            {
              "label": "Lernbehinderung diagnostiziert",
              "einheit": "Schüler",
              "loesung": 40,
              "tol": 0
            },
            {
              "label": "Davon an dieser Schule",
              "einheit": "Schüler",
              "loesung": 24,
              "tol": 0
            },
            {
              "label": "Davon an Förderschule",
              "einheit": "Schüler",
              "loesung": 16,
              "tol": 0
            },
            {
              "label": "Förderschule-Anteil aller",
              "einheit": "%",
              "loesung": 4,
              "tol": 0
            }
          ],
          "erklaerung": "400 · 0,1 = 40 Schüler; davon 60 % = 24, 40 % = 16. 16 : 400 = 4 %. Dies ist ein vereinfachtes Beispiel; die Quote variiert je Bundesland stark."
        }
      ]
    },
    {
      "id": "Sd3",
      "titel": "Förderplan schreiben",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Modulhandbuch HSZG, Modul Diagnostik und Förderung (Zielformulierung, Methoden, Evaluation); Beispiel konstruiert",
      "lernziel": "Für ein Kind mit Lernbehinderung einen Förderplan mit Zielen und Maßnahmen aufstellen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Was ein Plan braucht",
          "absaetze": [
            "Ein Förderplan ist kein Vermerk im Pass: Er ist ein Arbeitspapier mit klaren Aussagen: Was kann das Kind schon? Welches Ziel ist realistisch? Welche Methoden helfen? Wie wird überprüft, ob es funktioniert?",
            "Ein Kind mit Lernbehinderung im Fach Mathematik könnte das Ziel haben, Grundrechenarten bis 100 zu verstehen – während das Regelcurriculum schon im dreistelligen Bereich ist. Der Plan dokumentiert diesen Schritt."
          ]
        },
        {
          "typ": "text",
          "titel": "Ein Fallbeispiel",
          "absaetze": [
            "Jona ist 9 Jahre alt, sitzt im dritten Schuljahr und rechnet noch mit Fingern im Bereich bis 20. Der Förderplan für Jona sieht für das 1. Halbjahr vor:",
            "– Lernziel: Addition im Bereich bis 30 verstehen und ohne Finger rechnen.\n– Methode: Tägliche Übung mit Rechenrahmen (Stab mit Kugeln), taktile Erfahrung.\n– Überprüfung: Monatliche Testwerte protokollieren.\n– Zusätzlich: Regelmäßige Rückmeldung an die Familie (Elterngespräche)."
          ]
        }
      ]
    },
    {
      "id": "Sd4",
      "titel": "Inklusion scheitert – warum?",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Borchert, Kapitel 7 (Barrieren in Schulen); und Modulhandbuch HSZG (Sicherung von Chancengleichheit); Daten konstruiert",
      "lernziel": "Strukturelle und personelle Barrieren für inklusive Schulen erkennen und benennen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Drei Ebenen von Barrieren",
          "absaetze": [
            "Inklusion scheitert selten an der Idee, sondern an der Umsetzung. Es gibt Barrieren auf drei Ebenen: Räumlich (Treppen, enge Flure), personell (Lehrkräfte ohne Spezialausbildung, zu wenig Zeit) und institutionell (Budgets, Lehrpläne, Prüfungsvorgaben).",
            "Ein Schüler im Rollstuhl braucht nicht nur eine Rampe, sondern auch: eine Lehrkraft, die Inklusion als Ziel versteht; genug Zeit für individuelle Förderung; ein Curriculum, das flexible Ziele erlaubt."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne jedem Problem die Art der Barriere zu.",
          "paare": [
            {
              "links": "Die Schule hat drei Treppen, einen Fahrstuhl gibt es nicht.",
              "rechts": "Bauliche Hindernisse (räumlich)"
            },
            {
              "links": "Die Lehrkraft hat 28 Schüler und 2 Stunden pro Woche für Spezialförderung.",
              "rechts": "Haltung und Ressourcen der Fachleute (personell)"
            },
            {
              "links": "Schüler mit Förderschwerpunkt ‚Lernen' dürfen nicht am Regelunterricht teilnehmen.",
              "rechts": "Regeln und Systeme (institutionell)"
            },
            {
              "links": "Der Raum für Rückzug und Ruhe fehlt; das Kind wird überfordert.",
              "rechts": "Raumgestaltung und Ausstattung (räumlich)"
            },
            {
              "links": "Lehrkräfte kennen Inklusionsmethoden nicht und sind skeptisch.",
              "rechts": "Fortbildung und Haltung der Person (personell)"
            }
          ],
          "erklaerung": "Räumlich: Bauliche Hindernisse und Ausstattung. Personell: Haltung und Ressourcen der Menschen. Institutionell: Regeln und Systeme."
        },
        {
          "typ": "wahl",
          "frage": "Warum hat Deutschland trotz Inklusionsidee noch viele Förderschulen?",
          "optionen": [
            {
              "t": "Weil Inklusion Geld, Zeit und Umgestaltung von Schulen verlangt. Das ist machbar, braucht aber Umbau, Fortbildung und eine Umverteilung der Mittel.",
              "ok": true
            },
            {
              "t": "Weil Kinder mit Behinderung nicht in Regelschulen lernen können.",
              "ok": false,
              "warum": "Das stimmt nicht; viele können, wenn die Barrieren weg sind."
            },
            {
              "t": "Weil Förderschulen per Gesetz verpflichtend sind.",
              "ok": false,
              "warum": "Es gibt Vorgaben, aber auch Länder mit Inklusionsquoten."
            },
            {
              "t": "Weil Lehrer Inklusion ablehnen.",
              "ok": false,
              "warum": "Manche ja, manche nein. Es ist ein Systemproblem, nicht nur ein Willensproblem."
            }
          ],
          "erklaerung": "Spezialisierte Schulen haben einen Platz, kosten aber systemisch das Gleiche. Inklusion verlangt Umverteilung von Mitteln, nicht nur Summen mehr."
        }
      ]
    },
    {
      "id": "Sd5",
      "titel": "Fördern heißt nicht gleichmachen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Borchert, Kapitel 2 (Individualisierung, Differenzierung); und Modulhandbuch HSZG (Differenziertes Lernen); Beispiele konstruiert",
      "lernziel": "Unterschied zwischen gleichmachen und individualisieren verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Differenzieren, nicht uniformieren",
          "absaetze": [
            "Es ist das Missverständnis der Inklusion: Alle schreiben die gleiche Arbeit, aber wir halten ein Auge zu. Das ist nicht Inklusion, sondern Verwahrlosung.",
            "Inklusion heißt: Ein Kind mit motorischen Schwierigkeiten schreibt den Text auf dem Computer. Ein Kind mit Lernbehinderung arbeitet an anderen Zielen, an der gleichen Frage, aber mit einfacheren Worten. Alle drei arbeiten an Mathematik – aber auf verschiedenen Niveaus."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was ist gute Differenzierung, was nicht?",
          "kategorien": [
            "Gut differenzieren",
            "Nicht gut (Alibi-Inklusion)"
          ],
          "items": [
            {
              "t": "Ein Kind mit Hörbehinderung sitzt im gleichen Unterricht und hat einen Gebärdensprachdolmetscher.",
              "k": 0
            },
            {
              "t": "Ein Kind mit Lernbehinderung bekommt Arbeitsblätter für eine Klasse tiefer, bei gleicher Qualität.",
              "k": 0
            },
            {
              "t": "Ein Kind mit motorischen Problemen kann mit dem Tablet tippen statt zu schreiben.",
              "k": 0
            },
            {
              "t": "Ein Kind wird in die Ecke gesetzt und bekommt ältere Aufgaben zu machen.",
              "k": 1
            },
            {
              "t": "Ein Kind mit Behinderung sitzt im gleichen Klassenzimmer, aber bearbeitet völlig andere, sinnlose Aufgaben.",
              "k": 1
            },
            {
              "t": "Eine Schule liest einem Kind die Prüfung vor; das Kind antwortet mündlich.",
              "k": 0
            }
          ],
          "hinweis": "Gute Differenzierung: Gleiche Ziele auf verschiedenen Wegen, oder unterschiedliche Ziele mit gleicher Würde.",
          "erklaerung": "Frage dich: Wird das Kind mit Respekt und echtem Lernziel behandelt, oder bloß verwahrt?"
        },
        {
          "typ": "wahl",
          "frage": "Ein Schüler mit Dyslexie soll im gleichen Mathematikunterricht dabei sein. Was ist das Minimum an Unterstützung?",
          "optionen": [
            {
              "t": "Dass die Aufgaben vorgelesen werden, und das Kind Sprechzeit hat – gleiches Ziel, andere Form.",
              "ok": true
            },
            {
              "t": "Der Schüler sitzt zwar im Raum, bekommt aber keine Aufgaben.",
              "ok": false,
              "warum": "Das ist Verwahrlosung, nicht Inklusion."
            },
            {
              "t": "Der Schüler muss gleiches schreiben wie alle, ohne Hilfe.",
              "ok": false,
              "warum": "Das ist nicht individualisiert; es ignoriert die Dyslexie."
            },
            {
              "t": "Der Schüler arbeitet an völlig anderen Aufgaben, unabhängig vom Thema.",
              "ok": false,
              "warum": "Das ist thematische Ausgrenzung."
            }
          ],
          "erklaerung": "Differenzieren heißt: Gleiche oder ähnliche Lernziele, aber angepasste Formen des Zugangs und der Bearbeitung."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Sd6",
      "titel": "Ein Risiko-Index für eine Schule (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: HSZG Zittau/Görlitz, BA Heilpädagogik Inclusion Studies (Modulhandbuch 2022). Das Fach ist praxisorientiert und umfasst Grundlagen der Behinderungswissenschaft, spezialisierte Pädagogiken und schulpraktische Studien in Förderschulen und inklusiven Klassen.",
    "punkte": [
      "Im 1. Semester stehen laut Modulhandbuch Einführung Sonderpädagogik (5 LP, Seminar 2 Wochenstunden) und Didaktik der Lernbehinderung (5 LP, Seminar 2 Wochenstunden).",
      "Im 2. Semester folgen Körperlich-motorische Entwicklung (5 LP) und ein weiteres Spezialisierungsmodul.",
      "Praxisanteile sind ab dem 1. Semester vorgesehen, insgesamt vier Praktika während des Studiums à je 150 bis 300 Stunden.",
      "Die Regelstudienzeit beträgt sechs Semester für den BA.",
      "Das Fach hat rund 17.078 Studierende, etwa 82 % Frauen und 2 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden, also 900 Stunden je Semester. Im 1. Semester sind Einführung und Didaktik zusammen 10 LP, das sind 300 Stunden, ein Drittel des Semesters."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Praxis ist kein Zusatz, sondern Kern des Studiums.",
        "Das Modulhandbuch sieht vier spezialisierte Praktika vor. Ohne Praxiserfahrung in inklusiven Schulen ist das Studium unvollständig."
      ],
      [
        "Dauer und Kosten: Spezialisierung braucht Zeit.",
        "Wenn Inklusion mehr als ein Zusatz sein soll, benötigen spezialisierte Lehrkräfte eine tiefere Ausbildung als im Regelschullehramt."
      ],
      [
        "Fachleute-Mangel: Zu wenig Lehrkräfte für inklusive Schulen.",
        "2024/25 fehlen ausgebildete Sonderpädagogen in den Schulen. Der Anteil an Förderschülern wächst, obwohl die Inklusionsquote steigen soll."
      ],
      [
        "Wie Politik das Studium formt.",
        "Manche Bundesländer verpflichten alle Lehrkräfte auf Inklusion, andere haben Spezialisten. Das Studium ist unterschiedlich intensiv."
      ],
      [
        "Abbruch: 15 % im BA Heilpädagogik/Sonderpädagogik.",
        "Schätzung DZHW für vergleichbare Pädagogik-Programme (Mittel aus Lehramt und BA Pädagogik, Jahrgang 2020, nur Deutsche)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Förderschulen, inklusive Schulen, heilpädagogische Tagesstätten, Frühförderung, Heime und Werkstätten für Menschen mit Behinderung.",
      "Spezialisierung: Einzelne Länder vergeben Stellen erst nach Zusatzqualifikation (etwa Zertifikat in Autismus-Spektrum-Störung oder Gehörlosenpädagogik).",
      "Eine regionale Stellenzahl liegt nicht vor. Einigungsaussagen: Förderschulen brauchen mehr Lehrkräfte als reguläre Schulen je Schüler; Inklusion würde diese Mittel umverteilen, nicht vermehren."
    ],
    "zahlen": [
      [
        "17.078",
        "Studierende der Sonderpädagogik (Wintersemester 2025/26)"
      ],
      [
        "82 %",
        "Frauenanteil (Statistisches Bundesamt)"
      ],
      [
        "4",
        "verpflichtende Praktika im BA Heilpädagogik/Sonderpädagogik"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende, Wintersemester 2025/26); Modulhandbuch BA Heilpädagogik Inclusion Studies, HSZG (2022); Borchert, Einführung in die Sonderpädagogik (2007)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "soziologie",
  "name": "Soziologie",
  "farbe": "#b5446e",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<circle cx=\"7\" cy=\"7\" r=\"2.5\"/><circle cx=\"17\" cy=\"7\" r=\"2.5\"/><circle cx=\"12\" cy=\"14\" r=\"2.5\"/><path d=\"M9.3 8.5l2 3.5M14.7 8.5l-2 3.5M9.5 7h5\"/><path d=\"M4 21c0-3 1.5-5 3-5M20 21c0-3-1.5-5-3-5M8.5 21c0-2.5 1.5-4 3.5-4s3.5 1.5 3.5 4\"/>",
  "dozent": "Herr Dr. Ahrens",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Gesellschaft deuten und mit Zahlen prüfen.",
  "arbeitsweise": {
    "titel": "Wie Soziologie arbeitet",
    "absaetze": [
      "Soziologie fragt, warum Menschen so handeln, wie sie handeln, und warum daraus Ordnung, Ungleichheit oder Konflikt entsteht. Sie verbindet zwei Seiten: Theorie (Begriffe wie soziales Handeln, Rolle, Norm) und Empirie (Befragungen, Statistik, Interviews). Die Studienordnung der TU Dresden nennt als Inhalt quantitative und qualitative Methoden einschließlich Statistik, soziologische Theorien, Mikro- und Makrosoziologie und spezielle Soziologien.",
      "Wichtig für den Alltag: Schon im 1. Semester steht neben der Einführung ein Statistikmodul. Es geht nicht nur ums Lesen, sondern auch ums Rechnen.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Ein Begriff genau fassen: Was heißt „soziales Handeln“?",
      "Mit Anteilen und Prozentpunkten richtig rechnen.",
      "Abweichung erklären: Ziele und Mittel nach Merton.",
      "Eine Kreuztabelle in der richtigen Richtung lesen.",
      "Rolle und Ich: wie ein Kind Perspektiven übernimmt (Mead)."
    ],
    "fussnote": "Quellen: Studienordnung 1. Hauptfach Soziologie, TU Dresden (2023); Abels, Einführung in die Soziologie, Band 2; Weber, Soziologische Grundbegriffe (gemeinfrei). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "So1",
      "titel": "Was ist soziales Handeln?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Weber, Wirtschaft und Gesellschaft, Teil 1, Kap. I § 1 und § 2 (gemeinfrei); Beispiele konstruiert",
      "lernziel": "Einen Grundbegriff genau anwenden: Wann ist Handeln „sozial“, und welcher Typ liegt vor?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Ein Begriff, der genau sein muss",
          "absaetze": [
            "Max Weber legt am Anfang fest, was Soziologie sein soll. Alltagssprache reicht nicht, weil jedes Wort Spielraum hat. Er unterscheidet Verhalten, das bloß abläuft, von Handeln, mit dem jemand einen Sinn verbindet. Sozial heißt es, wenn dieser Sinn auf das Verhalten anderer bezogen ist."
          ],
          "zitat": "Soziologie soll heißen: eine Wissenschaft, welche soziales Handeln deutend verstehen und dadurch in seinem Ablauf und seinen Wirkungen ursächlich erklären will.",
          "zitatQuelle": "Max Weber, Wirtschaft und Gesellschaft (1922), Kap. I § 1"
        },
        {
          "typ": "wahl",
          "frage": "Auf der Straße beginnt es zu regnen, und viele Menschen spannen gleichzeitig ihren Schirm auf. Ist das nach Weber soziales Handeln?",
          "optionen": [
            {
              "t": "Nein, jeder reagiert auf den Regen. Das Handeln ist gleichartig, aber nicht am Verhalten der anderen orientiert.",
              "ok": true
            },
            {
              "t": "Ja, denn viele Menschen tun dasselbe.",
              "ok": false,
              "warum": "Gleichartiges Handeln vieler ist noch nicht an anderen orientiert."
            },
            {
              "t": "Ja, denn Schirme sind Gegenstände der Gesellschaft.",
              "ok": false,
              "warum": "Es kommt nicht auf den Gegenstand an, sondern auf die Orientierung am Verhalten anderer."
            },
            {
              "t": "Nein, weil Regen ein Naturereignis ist und man darüber nicht sprechen kann.",
              "ok": false,
              "warum": "Auch Naturereignisse können Anlass sein; entscheidend ist, woran sich das Handeln orientiert."
            }
          ],
          "erklaerung": "Weber nennt genau dieses Beispiel: Das Handeln aller ist gleichartig am Bedürfnis nach Schutz gegen die Nässe orientiert, nicht am Handeln der anderen."
        },
        {
          "typ": "zuordnen",
          "frage": "Weber unterscheidet vier Typen des Handelns. Ordne jedem Beispiel den Typ zu.",
          "paare": [
            {
              "links": "Jemand rechnet aus, welcher Handytarif für ihn am billigsten ist.",
              "rechts": "zweckrational"
            },
            {
              "links": "Eine Ärztin hilft einem Verletzten, obwohl es ihr Mühe macht, weil sie es für ihre Pflicht hält.",
              "rechts": "wertrational"
            },
            {
              "links": "Jemand wirft aus Wut die Tür zu.",
              "rechts": "affektuell"
            },
            {
              "links": "Eine Familie isst jedes Jahr an Heiligabend dasselbe Gericht, weil es immer so war.",
              "rechts": "traditional"
            }
          ],
          "erklaerung": "Zweckrational: Ziel, Mittel und Nebenfolgen abwägen. Wertrational: nach einem Wert handeln, unabhängig vom Erfolg. Affektuell: aus einem Gefühl. Traditional: aus eingelebter Gewohnheit."
        }
      ]
    },
    {
      "id": "So2",
      "titel": "Anteile und Prozentpunkte",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Studienordnung TU Dresden, Modul Methoden der Deskriptiv- und Inferenzstatistik (Anteile, Stichprobe, Konfidenzintervall); Zahlen konstruiert",
      "lernziel": "Anteile, Prozentpunkte und die Unsicherheit einer Stichprobe ausrechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine kleine Umfrage",
          "absaetze": [
            "Eine Stichprobe von 400 Studierenden wird gefragt, ob sie neben dem Studium arbeiten. 140 sagen ja. Im Vorjahr waren es bei 400 Befragten 120.",
            "Das Statistikmodul im 1. Semester verlangt solches Rechnen: Daten aufbereiten, Kennwerte berechnen, Schätzen und Testen mit Stichprobendaten."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Wie hoch ist der Anteil in diesem Jahr und im Vorjahr (in Prozent)? Um wie viele Prozentpunkte hat er sich verändert? Um wie viel Prozent ist er relativ gestiegen (eine Stelle)?",
          "hinweis": "Anteil = Ja-Antworten : Befragte. Prozentpunkte: Differenz der beiden Anteile. Relativ: Differenz : alter Anteil.",
          "felder": [
            {
              "label": "Anteil dieses Jahr",
              "einheit": "%",
              "loesung": 35,
              "tol": 0
            },
            {
              "label": "Anteil Vorjahr",
              "einheit": "%",
              "loesung": 30,
              "tol": 0
            },
            {
              "label": "Veränderung",
              "einheit": "Prozentpunkte",
              "loesung": 5,
              "tol": 0
            },
            {
              "label": "Relativer Anstieg",
              "einheit": "%",
              "loesung": 16.7,
              "tol": 0.1
            }
          ],
          "erklaerung": "140 : 400 = 35 %, 120 : 400 = 30 %. Die Differenz sind 5 Prozentpunkte, 5 : 30 ≈ 16,7 Prozent relativer Anstieg. Wer „5 Prozent mehr“ sagt, meint etwas anderes."
        },
        {
          "typ": "rechnen",
          "frage": "Der Standardfehler eines Anteils p ist die Wurzel aus p · (1 − p) : n. Wie groß ist er für p = 0,35 und n = 400 (in Prozentpunkten, zwei Stellen)? Wie weit reicht das 95-Prozent-Intervall nach oben und unten (Standardfehler · 1,96, eine Stelle)?",
          "hinweis": "0,35 · 0,65 = 0,2275. Teile durch 400, ziehe die Wurzel.",
          "felder": [
            {
              "label": "Standardfehler",
              "einheit": "Prozentpunkte",
              "loesung": 2.38,
              "tol": 0.02
            },
            {
              "label": "Halbe Intervallbreite",
              "einheit": "Prozentpunkte",
              "loesung": 4.7,
              "tol": 0.1
            }
          ],
          "erklaerung": "0,2275 : 400 = 0,000569; Wurzel ≈ 0,0238, also 2,38 Prozentpunkte. Mal 1,96 sind es ± 4,7 Punkte: Der wahre Anteil liegt wahrscheinlich zwischen etwa 30,3 und 39,7 Prozent."
        },
        {
          "typ": "wahl",
          "frage": "War der Anstieg von 30 auf 35 Prozent also ein sicherer Beleg dafür, dass mehr Studierende arbeiten?",
          "optionen": [
            {
              "t": "Nein: Die Intervalle beider Jahre überlappen sich; der Unterschied kann zufällig sein.",
              "ok": true
            },
            {
              "t": "Ja, 35 ist größer als 30.",
              "ok": false,
              "warum": "Eine Stichprobe schwankt. Der Unterschied muss größer sein als die Unsicherheit."
            },
            {
              "t": "Ja, weil 400 Befragte immer genug sind.",
              "ok": false,
              "warum": "Die Größe allein entscheidet nicht; es kommt auf die Streuung an."
            },
            {
              "t": "Nein, weil Anteile nie verglichen werden dürfen.",
              "ok": false,
              "warum": "Anteile dürfen verglichen werden, nur unter Beachtung der Unsicherheit."
            }
          ],
          "erklaerung": "Beide Intervalle haben etwa ± 4,5 bis 4,7 Punkte Breite. 30 ± 4,5 und 35 ± 4,7 überlappen. Mit einem Test lässt sich das genauer prüfen."
        }
      ]
    },
    {
      "id": "So3",
      "titel": "Ziele und Mittel",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Abels, Einführung in die Soziologie, Band 2, Abschnitt zu Mertons Anomie-Theorie (Tabelle Verhaltensformen, S. 116); Beispiele konstruiert",
      "lernziel": "Eine Theorie als Raster anwenden: Verhaltensformen aus Zielen und Mitteln ableiten.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn das Ziel für alle gilt, die Mittel aber nicht",
          "absaetze": [
            "Robert K. Merton fragte nicht, warum alle den Regeln folgen, sondern warum viele es nicht tun. Seine Antwort: Eine Gesellschaft setzt kulturelle Ziele (etwa Erfolg) und erlaubt bestimmte Mittel dafür (etwa Bildung, Arbeit). Wer das Ziel akzeptiert, aber nicht über die erlaubten Mittel verfügt, sucht andere Wege.",
            "Aus zwei Fragen, „Ziel anerkannt?“ und „erlaubtes Mittel anerkannt?“, ergibt sich ein Raster mit fünf Verhaltensformen: Konformität, Innovation, Ritualismus, Rückzug und Rebellion."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne jedem Beispiel die Verhaltensform zu.",
          "paare": [
            {
              "links": "Er will Karriere machen und tut dafür, was erwartet wird: lernen, Praktika, Bewerbungen.",
              "rechts": "Konformität"
            },
            {
              "links": "Er will Karriere machen, aber ohne den langen Weg und fälscht Zeugnisse.",
              "rechts": "Innovation"
            },
            {
              "links": "Sie macht seit Jahren pflichtbewusst Dienst nach Vorschrift und hat das Ziel längst aus dem Blick verloren.",
              "rechts": "Ritualismus"
            },
            {
              "links": "Sie hält Karriereziele wie Vorschriften für sinnlos und zieht sich resigniert zurück.",
              "rechts": "Rückzug"
            },
            {
              "links": "Sie hält das System für falsch und will es verändern.",
              "rechts": "Rebellion"
            }
          ],
          "erklaerung": "Konformität: Ziel und Mittel an. Innovation: Ziel an, Mittel ab (kann Reform oder Kriminalität sein). Ritualismus: Ziel ab, Mittel an. Rückzug: beide ab. Rebellion: neue Ziele und Mittel."
        },
        {
          "typ": "wahl",
          "frage": "Was ist Mertons wichtigster Einwand gegen Parsons?",
          "optionen": [
            {
              "t": "Die Werte gelten nicht für alle gleich, und vielen fehlen die Mittel, sie zu erreichen. Dann verlieren Rollen ihre normative Kraft.",
              "ok": true
            },
            {
              "t": "Parsons habe die Rollen zu streng beschrieben.",
              "ok": false,
              "warum": "Der Einwand betrifft nicht die Strenge, sondern die ungleichen Mittel."
            },
            {
              "t": "Gesellschaften kennen keine Werte.",
              "ok": false,
              "warum": "Merton setzt kulturelle Ziele und Werte gerade voraus."
            },
            {
              "t": "Individuen folgen immer ihren Rollen, daher gibt es keine Abweichung.",
              "ok": false,
              "warum": "Das ist die Annahme, die Merton bestreitet."
            }
          ],
          "erklaerung": "Wenn einem beträchtlichen Teil der Gesellschaft die Mittel fehlen, verlieren die Rollen ihre normative Kraft. Abweichung wird dann häufiger."
        }
      ]
    },
    {
      "id": "So4",
      "titel": "Die Kreuztabelle richtig lesen",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Studienordnung TU Dresden, Module Methoden der empirischen Sozialforschung und Statistik (Kreuztabellen, bivariate Zusammenhänge); Zahlen konstruiert",
      "lernziel": "Zeilen- und Spaltenprozente unterscheiden und eine Aussage nicht aus der falschen Richtung ableiten.",
      "schritte": [
        {
          "typ": "text",
          "titel": "1.000 junge Erwachsene",
          "absaetze": [
            "Eine Studie befragt 1.000 junge Erwachsene. 200 haben Eltern mit Hochschulabschluss, 800 nicht. Von den 200 studieren 120. Von den 800 studieren 240. Eine Kreuztabelle lässt sich auf zwei Arten prozentuieren: in Richtung der Ursache (Elternabschluss) oder in Richtung der Wirkung. Nur die erste beantwortet die Frage „Wie verändert der Elternabschluss die Chance zu studieren?“."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Wie viel Prozent der Kinder mit akademischen Eltern studieren? Wie viel Prozent der anderen? Wie viele Prozentpunkte Unterschied sind das? Wievielmal so hoch ist die erste Quote?",
          "hinweis": "Teile jeweils die Studierenden durch die Gruppengröße (200 bzw. 800).",
          "felder": [
            {
              "label": "Kinder akademischer Eltern",
              "einheit": "%",
              "loesung": 60,
              "tol": 0
            },
            {
              "label": "Übrige",
              "einheit": "%",
              "loesung": 30,
              "tol": 0
            },
            {
              "label": "Unterschied",
              "einheit": "Prozentpunkte",
              "loesung": 30,
              "tol": 0
            },
            {
              "label": "Verhältnis",
              "einheit": "mal",
              "loesung": 2,
              "tol": 0
            }
          ],
          "erklaerung": "120 : 200 = 60 %, 240 : 800 = 30 %. Der Unterschied sind 30 Prozentpunkte, die Quote ist doppelt so hoch."
        },
        {
          "typ": "rechnen",
          "frage": "Wie viele Studierende gibt es in der Stichprobe insgesamt? Wie hoch ist der Anteil der Kinder akademischer Eltern unter ihnen (eine Stelle)?",
          "hinweis": "Addiere die Studierenden beider Gruppen. Teile dann 120 durch die Summe.",
          "felder": [
            {
              "label": "Studierende insgesamt",
              "einheit": "Personen",
              "loesung": 360,
              "tol": 0
            },
            {
              "label": "Anteil Akademikerkinder",
              "einheit": "%",
              "loesung": 33.3,
              "tol": 0.1
            }
          ],
          "erklaerung": "120 + 240 = 360. 120 : 360 ≈ 33,3 %. Dieser Wert beantwortet eine andere Frage: Er sagt, woher die Studierenden kommen, nicht wie die Chancen verteilt sind."
        },
        {
          "typ": "wahl",
          "frage": "Eine Schlagzeile lautet: „Zwei Drittel der Studierenden haben Eltern ohne Hochschulabschluss.“ Was stimmt?",
          "optionen": [
            {
              "t": "Die Zahl stimmt (240 von 360), aber sie sagt nichts über die Chancen. Die Quote der anderen ist trotzdem nur halb so hoch.",
              "ok": true
            },
            {
              "t": "Das widerlegt, dass der Elternabschluss eine Rolle spielt.",
              "ok": false,
              "warum": "Die Mehrheit in den Spaltenprozenten entsteht nur, weil es viel mehr Kinder ohne akademische Eltern gibt."
            },
            {
              "t": "Die Rechnung ist falsch, es müssten 50 Prozent sein.",
              "ok": false,
              "warum": "240 : 360 sind tatsächlich zwei Drittel."
            },
            {
              "t": "Spaltenprozente und Zeilenprozente sind dasselbe.",
              "ok": false,
              "warum": "Sie haben verschiedene Nenner und beantworten verschiedene Fragen."
            }
          ],
          "erklaerung": "240 : 360 ≈ 66,7 %. Beide Aussagen stimmen: Die Mehrheit der Studierenden kommt aus nicht akademischen Familien (weil es viele davon gibt), aber ihre Chance liegt bei 30 statt 60 Prozent."
        }
      ]
    },
    {
      "id": "So5",
      "titel": "Wie ein Kind die Rollen anderer lernt",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Abels, Einführung in die Soziologie, Band 2, Abschnitt zu Mead (play und game); Beispiele konstruiert",
      "lernziel": "Zwei Stufen der Rollenübernahme unterscheiden: play und game.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Spielen heißt Perspektive üben",
          "absaetze": [
            "George Herbert Mead beschreibt, wie ein Kind zu einem Ich wird: Es denkt sich in die Rolle anderer hinein. Im play spielt das Kind die Rolle wichtiger Bezugspersonen (Mutter, Lehrerin). Im game, etwa einem Fußballspiel, muss es die Rollen aller Mitspieler zugleich mitdenken und die Regeln des Ganzen kennen."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Ordne zu: play oder game?",
          "kategorien": [
            "play",
            "game"
          ],
          "items": [
            {
              "t": "Ein Kind spielt mit der Puppe „Mutter“ und spricht in ihrer Rolle.",
              "k": 0
            },
            {
              "t": "Ein Kind spielt Verkäufer, sein Bruder den Kunden, und es redet in der Rolle des Verkäufers.",
              "k": 0
            },
            {
              "t": "Bei einem Fußballspiel muss jeder wissen, was Torwart, Verteidiger und Gegner tun.",
              "k": 1
            },
            {
              "t": "Beim Brettspiel mit festen Regeln berücksichtigt jeder, wie die anderen reagieren könnten.",
              "k": 1
            }
          ],
          "hinweis": "Im play wird eine einzelne Rolle nachgespielt, im game muss man die Erwartungen mehrerer zugleich vorwegnehmen.",
          "erklaerung": "Frage dich: Spielt das Kind eine einzelne Rolle, oder muss es viele Rollen und ein Regelwerk zugleich im Kopf haben?"
        },
        {
          "typ": "wahl",
          "frage": "Warum ist das game für das Ich wichtiger als das play?",
          "optionen": [
            {
              "t": "Weil das Kind lernt, sich selbst aus der Sicht des „verallgemeinerten Anderen“, der ganzen Gruppe, zu sehen.",
              "ok": true
            },
            {
              "t": "Weil beim game gewonnen wird.",
              "ok": false,
              "warum": "Es geht nicht um den Sieg, sondern um die Perspektive."
            },
            {
              "t": "Weil das play verboten ist.",
              "ok": false,
              "warum": "Das play ist eine notwendige erste Stufe."
            },
            {
              "t": "Weil das game ohne andere Menschen auskommt.",
              "ok": false,
              "warum": "Gerade andere Menschen sind nötig."
            }
          ],
          "erklaerung": "Wer im game mitspielen will, muss die Erwartungen aller antizipieren. So entsteht die Fähigkeit, das eigene Handeln an gemeinsamen Regeln zu messen."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "So6",
      "titel": "Soziale Ungleichheit: Gini-Koeffizient (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, 1. Hauptfach Soziologie im Bachelor Geistes-, Kultur- und Sozialwissenschaften (Studienordnung 2023). Das Fach wird dort mit einem zweiten Hauptfach kombiniert.",
    "punkte": [
      "Im 1. Semester stehen laut Studienablaufplan zwei Module aus dem Fach: Einführung in die Soziologie (10 Punkte, Vorlesung, Seminar und Tutorium zu je 2 Wochenstunden) und Methoden der Deskriptiv- und Inferenzstatistik (5 Punkte, Vorlesung und Übung zu je 2 Wochenstunden).",
      "Die Einführung wird mit einer komplexen Leistung von 100 Stunden geprüft und nur zum Wintersemester angeboten. Das Modul umfasst 300 Arbeitsstunden.",
      "Im 2. Semester folgen soziologische Theorien (erster Teil), begriffliche und thematische Grundlagen sowie Methoden der multivariaten Statistik (jeweils 5 Punkte).",
      "Methoden sind ein Schwerpunkt: Neben zwei Statistikmodulen gibt es Module zu qualitativen und quantitativen Methoden sowie zu Verfahren der empirischen Sozialforschung.",
      "Ein Berufspraktikum gehört zum Studium: 300 Stunden, davon 240 Stunden im Praktikum.",
      "Das Fach hat rund 17.851 Studierende, etwa 68 % Frauen und 12 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden, also 900 Stunden je Semester. Das 1. Hauptfach liefert im 1. Semester 15 Punkte (450 Stunden); der Rest kommt aus dem zweiten Hauptfach und allgemeinen Qualifikationen."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Statistik gehört von Anfang an dazu.",
        "Schon im 1. Semester steht Deskriptiv- und Inferenzstatistik mit Vorlesung und Übung. Im 2. Semester folgt multivariate Statistik. Wer Zahlen meidet, wird im Fach nicht glücklich."
      ],
      [
        "Fachtexte sind schwer.",
        "Das Modul Einführung verlangt, komplexe Fachtexte zu verstehen und sich ihre Inhalte als aktives Wissen anzueignen (Qualifikationsziel der Studienordnung). Soziologische Theorie ist abstrakt."
      ],
      [
        "Es ist ein Teil eines Kombi-Studiums.",
        "Soziologie ist hier das 1. Hauptfach im Bachelor Geistes-, Kultur- und Sozialwissenschaften. Das zweite Hauptfach prägt das Studium mit."
      ],
      [
        "Die Berufsbilder sind breit, nicht festgelegt.",
        "Die Studienordnung nennt Referentenstellen in Organisationen, Vereinen und Parteien, empirische Markt- und Sozialforschung und Assistenzstellen im Wissenschaftsmanagement. Einen einzelnen Berufstitel gibt es nicht."
      ],
      [
        "Abbruch: 24 % im Uni-Bachelor Sozialwissenschaften.",
        "Das DZHW schätzt für Universitäts-Bachelor der Sozialwissenschaften 24 % ohne Abschluss, 32 % ohne Berücksichtigung des Verbleibs (Absolventenjahrgang 2020, nur Deutsche, Schätzung). Früher Abbruch in der Gruppe Rechts-, Wirtschafts- und Sozialwissenschaften: 10,9 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt als Einsatzfelder Referentenstellen in Organisationen, Vereinen und Parteien, empirische Markt- und Sozialforschung, Wissenschaftsmanagement und Hochschulverwaltung.",
      "Ein Masterstudium der Soziologie oder eines verwandten Fachs ist ausdrücklich vorgesehen.",
      "Eine Stellen- oder Gehaltszahl nur für Soziologie liegt hier nicht vor. Zahlen gibt es nur für größere Gruppen; sie stehen nicht in dieser App, um nichts zu behaupten, was nicht belegt ist."
    ],
    "zahlen": [
      [
        "17.851",
        "Studierende der Soziologie (Wintersemester 2025/26)"
      ],
      [
        "15",
        "Leistungspunkte im 1. Semester aus dem Fach, TU Dresden"
      ],
      [
        "24 %",
        "geschätzter Abbruch im Uni-Bachelor Sozialwissenschaften (DZHW)"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende); Studienordnung 1. Hauptfach Soziologie, TU Dresden (2023); DZHW Brief 05/2022 (Abbruch, Gruppenzahl)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "sprachwissenschaft",
  "name": "Sprachwissenschaft",
  "farbe": "#7cb9e8",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M2 12h20M5 8l2 4 2-4M13 8l2 4 2-4\"/><path d=\"M4 16l1-2h2l1 2M12 16l1-2h2l1 2\"/><circle cx=\"6.5\" cy=\"10\" r=\"0.5\"/><circle cx=\"14.5\" cy=\"10\" r=\"0.5\"/>",
  "dozent": "Herr Prof. Eisenhauer",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Verstehen, wie Sprache funktioniert – in Laut, Sinn und Gesellschaft.",
  "arbeitsweise": {
    "titel": "Wie Sprachwissenschaft arbeitet",
    "absaetze": [
      "Sprachwissenschaft ist die Wissenschaft der Sprache selbst. Sie fragt: Wie sind Laute organisiert (Phonologie)? Wie entstehen Worte und Sätze (Grammatik, Syntax)? Wie gewinnen Worte Bedeutung (Semantik)? Wie verändert sich Sprache über Zeit (Sprachgeschichte)? Wie unterscheiden sich Sprachen oder Dialekte? Das Fach verbindet Naturwissenschaft (Wie funktioniert das Sprechenzentrum?) mit Geisteswissenschaft (Was ist der kulturelle Sinn?).",
      "Im ersten Studienjahr werden die Bausteine gelernt: Lautlehre, Wortbildung, Satzlehre, ein wenig Sprachgeschichte. Dann spezialisieren sich Studierende: Manche auf Spracherwerb, manche auf Dialektologie, manche auf Sprachentwicklung.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Laute und Phoneme unterscheiden.",
      "Wörter bauen: Morpheme.",
      "Bedeutung: Warum hat ein Wort mehrere Sinne?",
      "Sprachen vergleichen: Was ist überall gleich?",
      "Sprache in der Gesellschaft: Warum redet die Nachbarstadt anders?"
    ],
    "fussnote": "Quellen: Studienordnung MA Europäische Sprachen, TU Dresden (2020); Einführungsbuch (nicht vorhanden, Ersatz: Allgemeine Sprachwissenschaft nach Standard-Kursen). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Sw1",
      "titel": "Laute und Phoneme verstehen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Phonologie und Phonetik (Einführungswissen); Beispiele konstruiert",
      "lernziel": "Den Unterschied zwischen Laut und Phonem erkennen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Nicht jeder Lautunterschied ändert ein Wort",
          "absaetze": [
            "Ein Laut ist das, was man tatsächlich hört, zum Beispiel [p] oder [b]. Ein Phonem ist die kleinste Einheit, die in einer Sprache Wörter unterscheidet. Im Deutschen unterscheiden /p/ und /b/ die Wörter „Pass“ und „Bass“. Also sind /p/ und /b/ im Deutschen zwei Phoneme.",
            "Manche Lautunterschiede ändern kein Wort. Das „ch“ klingt nach „i“ wie in „ich“ anders als nach „a“ wie in „ach“. Diese beiden Laute sind Varianten (Allophone) desselben Phonems, denn niemand hört sie als Wortunterschied. Phonetik beschreibt Laute und wie man sie bildet. Phonologie beschreibt, welche Laute in einer Sprache Bedeutung unterscheiden."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Was ist hier jeweils der Fall?",
          "paare": [
            {
              "links": "Deutsch: Kamm – kann (m – n)",
              "rechts": "Zwei verschiedene Phoneme"
            },
            {
              "links": "Deutsch: ich – ach (ç – x)",
              "rechts": "Ein Phonem, zwei Varianten"
            },
            {
              "links": "Chinesisch: mā (Mutter) – mà (schimpfen)",
              "rechts": "Der Ton unterscheidet Wörter"
            },
            {
              "links": "Englisch: pin (mit Hauchlaut) – spin (ohne)",
              "rechts": "Variante ohne Bedeutungsunterschied"
            }
          ],
          "erklaerung": "Ein Minimalpaar (zwei Wörter, die sich nur in einem Laut unterscheiden) zeigt, dass es zwei Phoneme sind. Allophone sind Varianten derselben Einheit. In Sprachen mit Tönen kann auch die Tonhöhe Wörter unterscheiden."
        },
        {
          "typ": "wahl",
          "frage": "Warum fällt es Lernenden oft schwer, bestimmte Laute einer Fremdsprache zu unterscheiden?",
          "optionen": [
            {
              "t": "Weil ihre Muttersprache diesen Unterschied nicht als Phonem kennt und ihr Gehör ihn daher überhört.",
              "ok": true
            },
            {
              "t": "Weil Fremdsprachen grundsätzlich schwerer sind.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil ihre Muttersprache diesen Unterschied nicht als Phonem kennt und ihr Gehör ihn daher überhört."
            },
            {
              "t": "Weil Erwachsene schlechtere Ohren haben.",
              "ok": false,
              "warum": "Nein, das Gehör ist nicht das Problem, sondern die Gewöhnung an die eigenen Phoneme."
            },
            {
              "t": "Weil man zu wenig konzentriert zuhört.",
              "ok": false,
              "warum": "Konzentration hilft, erklärt aber nicht, warum der Unterschied überhört wird."
            }
          ],
          "erklaerung": "Phoneme werden früh gelernt. Das Japanische zum Beispiel unterscheidet /r/ und /l/ nicht als zwei Phoneme. Japanische Lernende hören den Unterschied zwischen „right“ und „light“ deshalb zunächst schwer. Mit Training lässt sich das Gehör umstellen."
        }
      ]
    },
    {
      "id": "Sw2",
      "titel": "Morpheme und Wortbildung",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Morphologie (Einführungswissen); Beispiele konstruiert",
      "lernziel": "Erkennen, wie Wörter aus kleineren Einheiten bestehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wörter sind aus Bausteinen gebaut",
          "absaetze": [
            "Ein Morphem ist die kleinste Einheit mit Bedeutung oder grammatischer Funktion. „Unglücklichkeit“ besteht aus vier Morphemen: un- (Verneinung), Glück (Stamm), -lich (macht ein Adjektiv) und -keit (macht ein Substantiv).",
            "Freie Morpheme wie „Haus“ können allein stehen. Gebundene Morpheme wie un- oder -keit stehen nie allein. Wer Morpheme erkennt, versteht auch Wörter, die er noch nie gehört hat, zum Beispiel „Fahrradhelmpflicht“: Fahr + Rad + Helm + Pflicht."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Teile sind Morpheme, welche nicht?",
          "kategorien": [
            "Ist ein Morphem",
            "Ist kein Morphem"
          ],
          "items": [
            {
              "t": "un- in „unglücklich“ (Verneinung)",
              "k": 0
            },
            {
              "t": "-lich in „glücklich“ (bildet ein Adjektiv)",
              "k": 0
            },
            {
              "t": "Glück in „Glücksfall“ (Stamm)",
              "k": 0
            },
            {
              "t": "-en in „arbeiten“ (Endung des Infinitivs)",
              "k": 0
            },
            {
              "t": "„lück“ in „Glück“ (Lautfolge ohne eigene Bedeutung)",
              "k": 1
            },
            {
              "t": "„rb“ in „Arbeit“ (Lautfolge ohne eigene Bedeutung)",
              "k": 1
            },
            {
              "t": "„Hau“ in „Haus“ (nur ein Stück des Wortes)",
              "k": 1
            }
          ],
          "hinweis": "Ein Morphem hat eine eigene Bedeutung oder Funktion. Bloße Lautfolgen oder Wortstücke ohne Funktion sind keine Morpheme.",
          "erklaerung": "Heuristik: Kann ich das Stück in anderen Wörtern wiederfinden, und trägt es dort dieselbe Bedeutung oder Funktion?"
        },
        {
          "typ": "rechnen",
          "frage": "Wie viele Morpheme haben diese Wörter? Glück – unglücklich (un-, Glück, -lich) – Unglücklichkeit – Fahrradhelmpflicht.",
          "hinweis": "Zähle Stämme und Affixe (Vor- und Nachsilben mit Funktion).",
          "felder": [
            {
              "label": "Glück",
              "einheit": "Morpheme",
              "loesung": 1,
              "tol": 0
            },
            {
              "label": "unglücklich",
              "einheit": "Morpheme",
              "loesung": 3,
              "tol": 0
            },
            {
              "label": "Unglücklichkeit",
              "einheit": "Morpheme",
              "loesung": 4,
              "tol": 0
            },
            {
              "label": "Fahrradhelmpflicht",
              "einheit": "Morpheme",
              "loesung": 4,
              "tol": 0
            }
          ],
          "erklaerung": "Glück = 1. unglücklich = un- + Glück + -lich = 3. Unglücklichkeit = un- + Glück + -lich + -keit = 4. Fahrradhelmpflicht = Fahr + Rad + Helm + Pflicht = 4. Aus wenigen Morphemen lassen sich sehr viele Wörter bauen."
        },
        {
          "typ": "wahl",
          "frage": "Warum hilft Morphologie beim Sprachenlernen?",
          "optionen": [
            {
              "t": "Weil man unbekannte Wörter aus bekannten Teilen erschließen und selbst neue Wörter bilden kann.",
              "ok": true
            },
            {
              "t": "Weil man dann keine Vokabeln mehr lernen muss.",
              "ok": false,
              "warum": "Nein, man muss weiterhin Stämme und ihre Bedeutung lernen; Morphologie hilft beim Erschließen."
            },
            {
              "t": "Weil Grammatik dann nicht mehr nötig ist.",
              "ok": false,
              "warum": "Nein, die Morphologie ist selbst ein Teil der Grammatik."
            },
            {
              "t": "Weil alle Sprachen gleich viele Morpheme pro Wort haben.",
              "ok": false,
              "warum": "Nein, das schwankt stark: Chinesische Wörter haben meist nur ein bis zwei, finnische oft viele."
            }
          ],
          "erklaerung": "Morphologie macht Sprache produktiv: Mit einigen tausend Morphemen kann man Hunderttausende Wörter bilden und verstehen."
        }
      ]
    },
    {
      "id": "Sw3",
      "titel": "Bedeutung: Wörter mit mehreren Sinnen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Semantik (Einführungswissen); Beispiele konstruiert",
      "lernziel": "Erkennen, warum Wörter mehrere Bedeutungen haben.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Ein Wort, viele Bedeutungen",
          "absaetze": [
            "Polysemie heißt: Ein Wort hat mehrere verwandte Bedeutungen. „Schule“ bedeutet das Gebäude, die Institution und den Unterricht. Homonymie heißt: Zwei verschiedene Wörter klingen und schreiben sich gleich, haben aber nichts miteinander zu tun. „Kiefer“ ist ein Baum und ein Knochen im Gesicht.",
            "Homophonie heißt: Gleich ausgesprochen, aber anders geschrieben, zum Beispiel „Meer“ und „mehr“. Bei der Metonymie steht ein Ausdruck für etwas, das eng damit zusammenhängt: „Das Kanzleramt hat entschieden“ meint die Menschen, die dort arbeiten."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "In einer Stichprobe von 200 Sätzen mit dem Wort „Schule“ meint das Wort in 120 Sätzen das Gebäude, in 50 die Institution und in 30 den Unterricht. Welchen Anteil hat jede Bedeutung in Prozent?",
          "hinweis": "Anteil = Anzahl : 200 · 100.",
          "felder": [
            {
              "label": "Gebäude",
              "einheit": "%",
              "loesung": 60,
              "tol": 0
            },
            {
              "label": "Institution",
              "einheit": "%",
              "loesung": 25,
              "tol": 0
            },
            {
              "label": "Unterricht",
              "einheit": "%",
              "loesung": 15,
              "tol": 0
            }
          ],
          "erklaerung": "120 : 200 = 60 %, 50 : 200 = 25 %, 30 : 200 = 15 %. Die Bedeutungen kommen unterschiedlich oft vor; die häufigste prägt, was Sprecher zuerst verstehen. Solche Zählungen heißen Korpusanalysen."
        },
        {
          "typ": "zuordnen",
          "frage": "Welche Erscheinung liegt jeweils vor?",
          "paare": [
            {
              "links": "„Kiefer“ (Baum) und „Kiefer“ (Knochen)",
              "rechts": "Homonymie"
            },
            {
              "links": "„Meer“ und „mehr“",
              "rechts": "Homophonie"
            },
            {
              "links": "„Schule“ als Gebäude und als Institution",
              "rechts": "Polysemie"
            },
            {
              "links": "„Das Kanzleramt hat entschieden.“",
              "rechts": "Metonymie"
            }
          ],
          "erklaerung": "Homonymie: zwei unabhängige Wörter mit gleicher Form. Homophonie: gleiche Aussprache, andere Schreibung. Polysemie: ein Wort mit verwandten Bedeutungen. Metonymie: ein Ausdruck steht für etwas Zusammenhängendes."
        },
        {
          "typ": "wahl",
          "frage": "Ein Lernender fragt, warum „Maus“ ein Tier und ein Computergerät ist. Wie erklärst du das?",
          "optionen": [
            {
              "t": "Das Gerät wurde nach dem Tier benannt, wegen der ähnlichen Form und des „Schwanzes“ (Kabel). Ein bekanntes Wort bekommt so eine neue, verwandte Bedeutung.",
              "ok": true
            },
            {
              "t": "Weil die Sprache Fehler hat.",
              "ok": false,
              "warum": "Nein, Bedeutungswandel ist normal und kein Fehler."
            },
            {
              "t": "Weil der Zufall zwei Wörter gleich gemacht hat.",
              "ok": false,
              "warum": "Hier nicht: Die Bedeutungen sind verwandt, das ist Polysemie und nicht zufällige Homonymie."
            },
            {
              "t": "Weil Computertechniker Tiere mögen.",
              "ok": false,
              "warum": "Der Grund liegt in der Ähnlichkeit, nicht im Geschmack."
            }
          ],
          "erklaerung": "Viele Wörter entwickeln neue Bedeutungen durch Bildhaftigkeit (Metapher) oder Nähe (Metonymie). So wächst der Wortschatz, ohne dass ständig neue Wörter nötig sind."
        }
      ]
    },
    {
      "id": "Sw4",
      "titel": "Sprachen vergleichen: Universalien und Variation (zäh)",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Sprachvergleich und Typologie (Einführungswissen); Daten konstruiert",
      "lernziel": "Erkennen, wie Sprachen sich unterscheiden und was sie gemeinsam haben.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Sprachen unterscheiden sich, aber nicht beliebig",
          "absaetze": [
            "Ein Satz hat Subjekt (S), Verb (V) und Objekt (O). Englisch stellt sie meist S-V-O: „The dog bites the man“. Japanisch stellt sie S-O-V: Hund Mann beißt. Das klassische Arabisch und das Walisische stellen das Verb vorn (V-S-O). Weltweit sind SOV und SVO die häufigsten Ordnungen. Im Deutschen steht das Verb im Hauptsatz an zweiter Stelle, im Nebensatz am Ende: „…weil der Hund den Mann beißt“.",
            "Die Typologie vergleicht Sprachen und sucht Muster. Universalien sind Eigenschaften, die (fast) alle Sprachen teilen, zum Beispiel können alle Sprachen verneinen und Fragen stellen. Andere Eigenschaften sind variabel, etwa Wortstellung, Fälle oder Artikel."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was gilt für alle Sprachen (universal), was nur für manche (variabel)?",
          "kategorien": [
            "Universal",
            "Variabel"
          ],
          "items": [
            {
              "t": "Jede Sprache kann etwas verneinen.",
              "k": 0
            },
            {
              "t": "Jede Sprache kann Fragen stellen.",
              "k": 0
            },
            {
              "t": "Jede Sprache kann über Vergangenes sprechen.",
              "k": 0
            },
            {
              "t": "Jede Sprache hat Artikel wie „der, die, das“.",
              "k": 1
            },
            {
              "t": "Jede Sprache hat Fälle wie Nominativ und Akkusativ.",
              "k": 1
            },
            {
              "t": "Jede Sprache stellt das Verb an die zweite Stelle.",
              "k": 1
            }
          ],
          "hinweis": "Universal: Verneinung, Fragen, Bezug auf Vergangenes. Variabel: Artikel (Latein und Russisch haben keine), Fälle (Chinesisch hat keine), Wortstellung.",
          "erklaerung": "Heuristik: Gibt es eine Sprache ohne diese Eigenschaft? Wenn ja, ist sie variabel."
        },
        {
          "typ": "rechnen",
          "frage": "In einer Stichprobe von 100 Sprachen haben 45 die Wortstellung SOV, 40 SVO, 10 VSO und 5 andere. Bei Gleichverteilung wären es 25 pro Gruppe. Berechne Chi-Quadrat = Summe aus (beobachtet − erwartet)² : erwartet über alle vier Gruppen.",
          "hinweis": "Vier Summanden: (45−25)² : 25, (40−25)² : 25, (10−25)² : 25, (5−25)² : 25. Bei 3 Freiheitsgraden gilt Chi-Quadrat über 7,8 als „nicht zufällig“ (5 %).",
          "felder": [
            {
              "label": "Erwartet je Gruppe",
              "einheit": "Sprachen",
              "loesung": 25,
              "tol": 0
            },
            {
              "label": "Beitrag SOV",
              "einheit": "−",
              "loesung": 16,
              "tol": 0
            },
            {
              "label": "Chi-Quadrat gesamt",
              "einheit": "−",
              "loesung": 50,
              "tol": 0.5
            }
          ],
          "erklaerung": "SOV: 400 : 25 = 16. SVO: 225 : 25 = 9. VSO: 225 : 25 = 9. Andere: 400 : 25 = 16. Summe = 50. Das liegt weit über 7,8; die Verteilung ist also nicht gleichmäßig. Vorsicht: Sprachen derselben Familie sind verwandt, die Stichprobe ist nicht wirklich unabhängig."
        },
        {
          "typ": "wahl",
          "frage": "Warum sind SOV und SVO häufiger als andere Wortstellungen?",
          "optionen": [
            {
              "t": "Das ist nicht abschließend geklärt. Vermutet werden Gründe der Sprachverarbeitung (das Subjekt zuerst) und die Geschichte der Sprachfamilien.",
              "ok": true
            },
            {
              "t": "Weil nur diese beiden Ordnungen grammatisch möglich sind.",
              "ok": false,
              "warum": "Nein, es gibt auch VSO, VOS und andere, zum Beispiel im Walisischen."
            },
            {
              "t": "Weil Englisch und Chinesisch so einflussreich sind.",
              "ok": false,
              "warum": "Nein, die Verteilung ist viel älter, und viele SOV-Sprachen haben nur wenige Sprecher."
            },
            {
              "t": "Weil andere Wortstellungen unlogisch sind.",
              "ok": false,
              "warum": "Nein, jede Wortstellung funktioniert für die Verständigung gleich gut."
            }
          ],
          "erklaerung": "Die Häufigkeiten lassen sich nicht allein aus Logik erklären. Typologen prüfen Hypothesen über Verarbeitung, Sprachkontakt und Verwandtschaft. Das ist ein aktives Forschungsfeld."
        }
      ]
    },
    {
      "id": "Sw5",
      "titel": "Dialekte und Variation in der Gesellschaft",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Soziolinguistik (Einführungswissen); Beispiele konstruiert",
      "lernziel": "Erkennen, wie Sprache nach Region, Alter und Situation variiert.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Sprache ist nicht einheitlich",
          "absaetze": [
            "Innerhalb einer Sprache gibt es Varietäten: Dialekte (nach Region), Soziolekte (nach sozialer Gruppe, Alter oder Beruf) und Register (formell oder informell). Die Soziolinguistik misst, wie oft Sprecher eine Variante nutzen, und findet Muster: Alter, Gruppe und Situation spielen eine Rolle.",
            "Übernimmt die junge Generation eine Variante, kann sie nach einigen Jahrzehnten zur Norm werden. So verändert sich Sprache. Dialekte sind nicht schlechter als der Standard. Sie zeigen Herkunft und Zugehörigkeit."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "In einer Stadtstudie sprechen 50 ältere Personen zu durchschnittlich 95 % das Zungenspitzen-r, 50 jüngere zu durchschnittlich 30 %. Das übrige r ist das Zäpfchen-r. Wie hoch ist der Anteil des Zäpfchen-r bei den Jüngeren? Um wie viele Prozentpunkte unterscheiden sich die Generationen? Wie hoch ist der Durchschnitt des Zungenspitzen-r über alle 100 Personen?",
          "hinweis": "Zäpfchen-r = 100 % − Zungenspitzen-r. Unterschied = 95 − 30. Durchschnitt = (95 + 30) : 2, weil beide Gruppen gleich groß sind.",
          "felder": [
            {
              "label": "Zäpfchen-r bei den Jüngeren",
              "einheit": "%",
              "loesung": 70,
              "tol": 0
            },
            {
              "label": "Unterschied der Generationen",
              "einheit": "Prozentpunkte",
              "loesung": 65,
              "tol": 0
            },
            {
              "label": "Zungenspitzen-r über alle",
              "einheit": "%",
              "loesung": 62.5,
              "tol": 0.5
            }
          ],
          "erklaerung": "100 − 30 = 70 % Zäpfchen-r bei den Jüngeren. 95 − 30 = 65 Prozentpunkte Unterschied. (95 + 30) : 2 = 62,5 %. Ein solcher Unterschied zwischen den Generationen deutet auf einen Sprachwandel hin."
        },
        {
          "typ": "zuordnen",
          "frage": "Welche Art von Varietät ist das jeweils?",
          "paare": [
            {
              "links": "Das Dialektwort „Grumbeere“ für Kartoffel",
              "rechts": "Regionale Varietät (Dialekt)"
            },
            {
              "links": "Jugendsprache wie „cringe“",
              "rechts": "Altersgebundene Varietät"
            },
            {
              "links": "„Sehr geehrte Damen und Herren“",
              "rechts": "Formelles Register"
            },
            {
              "links": "„Anamnese“ im Arztgespräch",
              "rechts": "Berufsgebundene Fachsprache"
            }
          ],
          "erklaerung": "Variation folgt Mustern: Region (Dialekt), Alter (Jugendsprache), Situation (formell oder informell) und Beruf (Fachsprache)."
        },
        {
          "typ": "wahl",
          "frage": "Ein Dialekt stirbt aus, weil immer weniger Junge ihn sprechen. Ist das ein Problem?",
          "optionen": [
            {
              "t": "Das hängt von der Sicht ab: Sprachlich geht Vielfalt verloren, sozial kann Identität schwinden, praktisch wird die Verständigung einfacher.",
              "ok": true
            },
            {
              "t": "Nein, der Standard ist besser als jeder Dialekt.",
              "ok": false,
              "warum": "Kein Dialekt ist sprachlich besser oder schlechter; der Standard ist eine vereinbarte Norm."
            },
            {
              "t": "Ja, und man kann nichts dagegen tun.",
              "ok": false,
              "warum": "Doch: Schule, Medien und Sprachpolitik können Dialekte stützen."
            },
            {
              "t": "Nein, Sprache verändert sich ohnehin ständig.",
              "ok": false,
              "warum": "Wandel ist normal, doch viele Sprecher empfinden den Verlust ihres Dialekts als echten Verlust."
            }
          ],
          "erklaerung": "Sprachwandel ist normal, aber bewusste Sprachpolitik kann Dialekte erhalten. Manche Regionen unterrichten ihren Dialekt in der Schule, andere lassen ihn auslaufen. Das ist auch eine gesellschaftliche Entscheidung."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Sw6",
      "titel": "Sprachgeschichte: Warum sich Laute und Wörter im Lauf der Zeit verändern (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Master Europäische Sprachen (2020). Das ist ein Sprachen-Masterstudium mit den Schwerpunkten Sprachwissenschaft und Sprachvergleich. Regelstudienzeit vier Semester, 120 Leistungspunkte, etwa 35 Stunden pro Woche.",
    "punkte": [
      "Im 1. Semester stehen Einführung in die Sprachwissenschaft (wenn Vorkenntnisse fehlen), Sprachforschungs-Methoden, ein Spezialisierungs-Seminar (z. B. Phonologie, Morphologie, Historische Sprachwissenschaft).",
      "Das Studium verbindet Theorie (Wie arbeitet Sprache?) mit Empirie (Wie messe und analysiere ich Sprache?).",
      "Praktika in Sprachlaboren oder mit Datenbanken sind integral.",
      "Typische Orte: Universitäts-Sprachwissenschaft, Sprachheilkunde, Automatische Sprachverarbeitung (AI/NLP), Lexikografie, Sprachen-Dokumentation, Fremdsprachen-Unterricht.",
      "Das Fach hat rund 5.072 Studierende, etwa 72 % Frauen und 28 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Das Masterstudium hat 120 LP, also 3.600 Stunden insgesamt; pro Semester etwa 900 Stunden oder 35 Stunden pro Woche über 26 Wochen."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Sprache ist nicht von Natur vorgegeben; sie ist sozial konstruiert.",
        "Dein Job ist, diese Konstruktion zu verstehen und zu dokumentieren."
      ],
      [
        "Jede Sprache, jeden Dialekt ist gleichwertig.",
        "Es gibt kein besseres oder schlechteres System. Es gibt nur mehr oder weniger gut an den Kontext angepasste Systeme."
      ],
      [
        "Sprache verändert sich ständig.",
        "Sprache ist lebendig. Wer Sprache konservieren will, verstopft sie."
      ],
      [
        "Variabilität ist das Normale, nicht die Ausnahme.",
        "Uniforme Sprache ist ein Mythos. Jeder Sprecher ist variabel, und alle Sprecher zusammen sind hochgradig variabel."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "6",
        ",",
        "6",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "G",
        "e",
        "i",
        "s",
        "t",
        "e",
        "s",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "n",
        "u",
        "r",
        " ",
        "D",
        "e",
        "u",
        "t",
        "s",
        "c",
        "h",
        "e",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ")",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Universitäts-Sprachwissenschaft: Forschung, Lehre, Publikation.",
      "Sprachheilkunde und Sprachtherapie: Sprachentwicklungsverzögerungen, Stimm- und Sprechstörungen, Aphasie nach einem Schlaganfall, Lese-Rechtschreib-Schwäche.",
      "Automatic Language Processing (NLP): Sprachverarbeitung für AI, Chatbots, Maschinelle Übersetzung, Sprachanalyse.",
      "Lexikografie: Wörterbücher erstellen und updaten.",
      "Sprachen-Dokumentation: Aussterbende Sprachen aufzeichnen und archivieren.",
      "Fremdsprachen-Unterricht: Sprachkurse, Lehrwerke, Lehr-Methoden."
    ],
    "zahlen": [
      [
        "5.072",
        "Studierende der Allgemeinen Sprachwissenschaft (Wintersemester 2025/26)"
      ],
      [
        "4",
        "Semester Regelstudienzeit im Beispiel TU Dresden (Master)"
      ],
      [
        "30",
        "Leistungspunkte pro Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung MA Europäische Sprachen, TU Dresden (2020); Allgemeine Sprachwissenschaft nach Standard-Lehr-Konventionen. Statistisches Bundesamt (Studierende, Wintersemester 2025/26)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "technischeinformatik",
  "name": "Technische Informatik",
  "farbe": "#2c5cb8",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M5 7h2v8H5zM9 5h2v10H9zM13 6h2v9h-2zM17 8h2v7h-2z\"/><path d=\"M4 16h16\"/>",
  "dozent": "Prof. Dr. Wendelin",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Zahlenbeispiele konstruiert, Werte nachgerechnet.",
  "kurz": "Wie Computer Daten speichern, verarbeiten und steuern.",
  "arbeitsweise": {
    "titel": "Wie Technische Informatik arbeitet",
    "absaetze": [
      "Technische Informatik fragt nicht nach Software allein, sondern nach Hardware: Wie speichert ein Computer Daten? Wie schnell läuft ein Prozessor? Welche Signale fließen zwischen Bausteinen? Im Studium verbindet man Schaltungen (Elektronik) mit Zahlensystemen (Binär, Hexadezimal) und Logik.",
      "Die Aufgaben dieser Seite zeigen Binärzahlen, Logikgatter, Taktfrequenzen und Datenmengen – das sind die Grundbausteine, auf denen alles Steuern aufbaut.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Binärzahlen: vom Dezimal in die Null-und-Eins-Welt.",
      "Logikgatter UND, ODER, NICHT: kleine Schaltungen, große Wirkung.",
      "Wie schnell tickt der Prozessor? Taktfrequenz und Rechenzeit.",
      "Datenmengen speichern: von Bit über Byte zu Megabyte.",
      "Zahlendarstellung im Computer: Positive, negative, sehr große Zahlen."
    ],
    "fussnote": "Quellen: Studienordnung Diplom Informationssystemtechnik, TU Dresden (2025); Hoffmann, Grundlagen der Technischen Informatik (Hanser, 2014), Kap. 1–4 (Zahlensysteme, Boolesche Algebra, Logikgatter); Heise Fachbuch Speichertechnik. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Ti1",
      "titel": "Binärzahlen: Dezimal und Binär umrechnen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Hoffmann, Grundlagen der Technischen Informatik, Kap. 1 (Zahlensysteme); Zahlen konstruiert",
      "lernziel": "Dezimalzahlen ins Binärsystem übersetzen und zurück.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jede Stelle ist eine Potenz von 2",
          "absaetze": [
            "Im Dezimalsystem ist 345 = 3·100 + 4·10 + 5·1 (Potenzen von 10). Im Binärsystem ist 101 = 1·4 + 0·2 + 1·1 (Potenzen von 2). Jede Binärstelle ist ein Bit (0 oder 1). Ein Computer speichert alles so: Buchstaben, Zahlen, Farben – alles wird zu Binärcode.",
            "Die Umrechnung: Dezimal zu Binär dividiert man immer wieder durch 2 und notiert die Reste. Binär zu Dezimal multipliziert man jede Stelle mit ihrer Potenz von 2 und addiert."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Wandle 23 ins Binärsystem um. Dann: Was ist die Binärzahl 10110 im Dezimalsystem?",
          "hinweis": "23 : 2 = 11 Rest 1; 11 : 2 = 5 Rest 1; 5 : 2 = 2 Rest 1; 2 : 2 = 1 Rest 0; 1 : 2 = 0 Rest 1. Von unten gelesen: 10111. Rückwärts: 1·16 + 0·8 + 1·4 + 1·2 + 0·1.",
          "felder": [
            {
              "label": "23 im Binär",
              "einheit": "−",
              "loesung": 10111,
              "tol": 0
            },
            {
              "label": "10110 im Dezimal",
              "einheit": "−",
              "loesung": 22,
              "tol": 0
            }
          ],
          "erklaerung": "23 = 16 + 4 + 2 + 1 = 2⁴ + 2² + 2¹ + 2⁰ = 10111. Rückwärts: 10110 = 16 + 4 + 2 = 22. Kontrolle: 1·2⁴ + 0·2³ + 1·2² + 1·2¹ + 0·2⁰ = 16 + 4 + 2 = 22. ✓"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Farbe wird im Computer als RGB gespeichert: je Kanal (Rot, Grün, Blau) ein Byte (8 Bit). Das Byte 11010010 für Rot – was ist das als Dezimalzahl (0–255)? Ein Bild hat 1920 × 1080 Pixel, je Pixel 3 Bytes (RGB). Wie viele Megabyte sind das (1 MB = 1.000.000 Bytes)?",
          "hinweis": "Byte: 1·128 + 1·64 + 0·32 + 1·16 + 0·8 + 0·4 + 1·2 + 0·1. Bilddaten: 1920 · 1080 · 3.",
          "felder": [
            {
              "label": "Rotwert",
              "einheit": "−",
              "loesung": 210,
              "tol": 0
            },
            {
              "label": "Bilddaten",
              "einheit": "MB",
              "loesung": 6.22,
              "tol": 0.05
            }
          ],
          "erklaerung": "11010010 = 128 + 64 + 16 + 2 = 210. 1920 · 1080 · 3 = 6.220.800 Bytes ≈ 6,22 MB. Ein unkomprimiertes Bild ist groß; deshalb gibt es JPEG, PNG."
        },
        {
          "typ": "wahl",
          "frage": "Warum verwendet ein Computer Binärzahlen und nicht direkt Dezimal?",
          "optionen": [
            {
              "t": "Weil ein Computer nur zwei Zustände kennt: Strom an (1) oder aus (0). Dezimal mit zehn Zuständen wäre viel schwieriger zu bauen.",
              "ok": true
            },
            {
              "t": "Weil Binär schneller ist.",
              "ok": false,
              "warum": "Es ist nicht schneller, aber einfacher zu bauen."
            },
            {
              "t": "Weil Dezimal zu viele Ziffern hat.",
              "ok": false,
              "warum": "Mit zehn Zuständen je Stelle wäre es möglich, aber teuer."
            },
            {
              "t": "Weil Menschen Binär besser verstehen.",
              "ok": false,
              "warum": "Menschen verstehen Dezimal besser. Computer verstehen nur zwei Zustände."
            }
          ],
          "erklaerung": "In einem Transistor fließt Strom oder nicht – das ist 1 oder 0. Millionen Transistoren bilden Speicher und Prozessor. Dezimal mit zehn Zuständen wäre physikalisch aufwändig."
        }
      ]
    },
    {
      "id": "Ti2",
      "titel": "Logikgatter: UND, ODER, NICHT kombinieren",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Hoffmann, Grundlagen der Technischen Informatik, Kap. 2–3 (Boolesche Algebra, Logikgatter); Fälle konstruiert",
      "lernziel": "Wahrheitstabellen verstehen und einfache Schaltungen bauen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Kleine Schaltungen, große Wirkung",
          "absaetze": [
            "Ein Logikgatter ist ein winziger Schaltkreis mit zwei Eingängen (je 0 oder 1) und einem Ausgang. Das UND-Gatter (AND) gibt 1 aus, wenn beide Eingänge 1 sind, sonst 0. Das ODER-Gatter (OR) gibt 1 aus, wenn wenigstens einer der Eingänge 1 ist. Das NICHT-Gatter (NOT) kehrt um: Eingang 1 wird zu Ausgang 0 und umgekehrt.",
            "Millionen solcher Gatter sind in einem Prozessor verdrahtet. Sie bilden Addierer (zwei Zahlen addieren), Speicher (eine 1 oder 0 merken) und Steuerung (Wenn A, dann B). Jeder Computer ist letztlich eine riesige Sammlung von UND-, ODER- und NICHT-Gattern."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welches Gatter passt?",
          "kategorien": [
            "UND",
            "ODER",
            "NICHT"
          ],
          "items": [
            {
              "t": "Ein Roboter soll einen Gegenstand greifen, wenn ein Sensor ODER am Anfang eine Start-Taste betätigt wird.",
              "k": 1
            },
            {
              "t": "Ein Tresor öffnet sich nur, wenn Sensor 1 UND Sensor 2 UND Sensor 3 alle 1 sind.",
              "k": 0
            },
            {
              "t": "Ein Zustand ist 0, und das NICHT-Gatter kehrt ihn um: Ausgang ist 1.",
              "k": 2
            },
            {
              "t": "Eine Ampel ist grün, wenn Detektor 1 (Auto) ODER Detektor 2 (Fußgänger) einen Bedarf meldet.",
              "k": 1
            }
          ],
          "hinweis": "UND: Alle müssen 1 sein. ODER: Wenigstens einer muss 1 sein. NICHT: 0 wird zu 1, 1 wird zu 0.",
          "erklaerung": "Boolesche Logik ist das ABC der Digitaltechnik. Jede Entscheidung in einem Computer läuft darauf hinaus: Ist A UND B wahr? Oder A ODER B?"
        },
        {
          "typ": "rechnen",
          "frage": "Wahrheitstabelle: UND-Gatter mit Eingängen A und B. Wie viele Ausgänge sind 1? Wahrheitstabelle ODER: Wie viele? Wahrheitstabelle NOT: Eingang A, Ausgang X – wie viele 1en in der Spalte X?",
          "hinweis": "UND: (0,0)→0, (0,1)→0, (1,0)→0, (1,1)→1. ODER: (0,0)→0, (0,1)→1, (1,0)→1, (1,1)→1. NOT: (0)→1, (1)→0.",
          "felder": [
            {
              "label": "UND: Zahl der 1en",
              "einheit": "−",
              "loesung": 1,
              "tol": 0
            },
            {
              "label": "ODER: Zahl der 1en",
              "einheit": "−",
              "loesung": 3,
              "tol": 0
            },
            {
              "label": "NOT: Zahl der 1en",
              "einheit": "−",
              "loesung": 1,
              "tol": 0
            }
          ],
          "erklaerung": "UND gibt nur bei (1,1) eine 1 aus: 1 Eins. ODER gibt bei (0,1), (1,0), (1,1) je eine 1 aus: 3 Einsen. NOT kehrt um: Ein Eingang 0 wird 1, ein Eingang 1 wird 0: 1 Eins."
        },
        {
          "typ": "wahl",
          "frage": "Ein Zugriffskontrollsystem sperrt die Tür, wenn NICHT (Chip korrekt UND Passwort korrekt). Was heißt das?",
          "optionen": [
            {
              "t": "Die Tür öffnet sich nur, wenn Chip korrekt UND Passwort korrekt. Wenn eines fehlt, bleibt die Tür zu.",
              "ok": true
            },
            {
              "t": "Die Tür öffnet sich immer.",
              "ok": false,
              "warum": "Das NICHT kehrt um: Wenn die innere Bedingung falsch ist, ist die Sperre aktiv."
            },
            {
              "t": "Die Tür öffnet sich, wenn nur der Chip korrekt ist.",
              "ok": false,
              "warum": "Nein, es braucht beides."
            },
            {
              "t": "Zweite Sicherheit: mindestens zwei Faktoren.",
              "ok": false,
              "warum": "Das ist das Prinzip, aber formal ist es ein NICHT von einem UND."
            }
          ],
          "erklaerung": "Dies ist eine sogenannte De-Morgan-Regel: NOT (A UND B) = (NOT A) ODER (NOT B). Sperren sichert sich so: Wenn nicht alles stimmt, bleibt zu."
        }
      ]
    },
    {
      "id": "Ti3",
      "titel": "Taktfrequenz: Wie schnell tickt der Prozessor?",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Hoffmann, Grundlagen der Technischen Informatik, Kap. 4 (Synchrone Schaltungen, Takt); Zahlen konstruiert",
      "lernziel": "Verstehen, warum Taktfrequenz wichtig ist und wie Rechenzeit und Takt zusammenhängen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Ein Metronom für die Schaltung",
          "absaetze": [
            "Ein Prozessor arbeitet im Takt: Ein Quarzoszillator erzeugt eine Taktfrequenz f (in Megahertz oder Gigahertz). Bei jedem Takt können Daten sich einen Schritt weiter bewegen. Eine Rechenoperation braucht mehrere Takte. Die Taktperiode T = 1 : f (in Nanosekunden). Ein moderner Prozessor mit 3 GHz tickt alle T = 1 : 3.000.000.000 ≈ 0,33 Nanosekunden.",
            "Je höher die Frequenz, desto schneller der Computer – aber auch desto heißer. Überhitzung begrenzt die Frequenz. Ein Prozessor braucht also einen Kühlkörper. Eine Multiplikation braucht vielleicht 10 Takte, also 10 : f Sekunden."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Prozessor hat Taktfrequenz f = 2 GHz. Was ist die Taktperiode T (in Nanosekunden, Einheit ns)? Eine Multiplikation dauert 20 Takte. Wie lange ist das (in Nanosekunden)?",
          "hinweis": "T = 1 : f = 1 : (2 · 10⁹ Hz) = 0,5 ns. Zeit = 20 · T.",
          "felder": [
            {
              "label": "Taktperiode",
              "einheit": "ns",
              "loesung": 0.5,
              "tol": 0
            },
            {
              "label": "Zeit für 20 Takte",
              "einheit": "ns",
              "loesung": 10,
              "tol": 0
            }
          ],
          "erklaerung": "T = 1 : (2 · 10⁹) = 0,5 Nanosekunden. 20 · 0,5 = 10 ns. Das ist unfassbar schnell – eine Milliardstel Sekunde."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Prozessor mit 3 GHz berechnet eine Funktion in 60 Takten. Wie lange dauert das in Mikrosekunden (1 μs = 1000 ns)? Ein anderer Prozessor mit 1,5 GHz braucht 40 Takte. Welcher ist schneller?",
          "hinweis": "T₁ = 1 : (3 · 10⁹) ≈ 0,333 ns. Zeit₁ = 60 · T₁. T₂ = 1 : (1,5 · 10⁹) ≈ 0,667 ns. Zeit₂ = 40 · T₂.",
          "felder": [
            {
              "label": "Zeit bei 3 GHz",
              "einheit": "μs",
              "loesung": 0.02,
              "tol": 0.001
            },
            {
              "label": "Zeit bei 1,5 GHz",
              "einheit": "μs",
              "loesung": 0.0267,
              "tol": 0.001
            },
            {
              "label": "Der schnellere",
              "einheit": "GHz",
              "loesung": 3,
              "tol": 0
            }
          ],
          "erklaerung": "Zeit₁ = 60 · (1 : 3 · 10⁹) = 60 : (3 · 10⁹) ≈ 20 ns = 0,02 μs. Zeit₂ = 40 : (1,5 · 10⁹) ≈ 26,7 ns ≈ 0,0267 μs. Der 3-GHz-Prozessor ist schneller, obwohl er mehr Takte braucht."
        },
        {
          "typ": "wahl",
          "frage": "Warum kann man die Taktfrequenz nicht unbegrenzt erhöhen?",
          "optionen": [
            {
              "t": "Weil höhere Frequenz mehr Strom und Hitze erzeugt. Der Kühlkörper kann nicht unbegrenzt Wärme abführen. Überhitzung zerstört den Chip.",
              "ok": true
            },
            {
              "t": "Weil die Batterie leer wird.",
              "ok": false,
              "warum": "Bei stationären Computern ist das kein Grund."
            },
            {
              "t": "Weil die Atome sich auflösen.",
              "ok": false,
              "warum": "So schnell nicht – aber der Chip wird zu heiß."
            },
            {
              "t": "Weil Quarze nicht schneller schwingen können.",
              "ok": false,
              "warum": "Moderne Quarze sind schnell genug; es ist die Physik des Chips (Leistung, Hitze)."
            }
          ],
          "erklaerung": "Leistung P ∝ f (Frequenz) und P ∝ U² (Spannung). Ein 10 GHz Prozessor wäre unglaublich heiß und teuer. Deshalb nutzt man heutzutage Multi-Core (mehrere Kerne parallel statt einen sehr schnellen Kern)."
        }
      ]
    },
    {
      "id": "Ti4",
      "titel": "Speichergrößen: von Bit zu Terabyte",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Hoffmann, Grundlagen der Technischen Informatik; Zahlen konstruiert",
      "lernziel": "Speichereinheiten verstehen und rechnen: Wie viel Platz braucht ein Video, eine Festplatte?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jede Einheit ist tausendmal die vorherige",
          "absaetze": [
            "1 Byte = 8 Bit. 1 KB (Kilobyte) = 1.000 Byte. 1 MB (Megabyte) = 1.000 KB = 1.000.000 Byte. 1 GB (Gigabyte) = 1.000 MB. 1 TB (Terabyte) = 1.000 GB. (Manche Systeme zählen binär: 1 KiB = 1.024 Byte; hier verwenden wir die dezimale Definition mit 1.000.)",
            "Ein Video braucht viel Speicher. Eine Minute Video in Full HD (1920 × 1080) mit 30 Bildern pro Sekunde und 3 Bytes pro Pixel (RGB) ohne Kompression sind riesig. Ein Smartphone mit 128 GB kann vielleicht tausend Fotos speichern oder einige Stunden Video (unkomprimiert oder mit CODEC komprimiert)."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Text-Datei enthält 10.000 Zeichen. Ein Zeichen ist meist 1 Byte. Wie viele Kilobyte sind das? Ein Lied in CD-Qualität (44 kHz, Stereo, 16 Bit) dauert 4 Minuten. Wie viele Megabyte sind das?",
          "hinweis": "10.000 Bytes : 1.000 = ? KB. 44.000 Samples/s · 2 (Stereo) · 2 Bytes (16 Bit) · 240 Sekunden : 1.000.000.",
          "felder": [
            {
              "label": "Textdatei",
              "einheit": "KB",
              "loesung": 10,
              "tol": 0
            },
            {
              "label": "Lied",
              "einheit": "MB",
              "loesung": 42.24,
              "tol": 0.1
            }
          ],
          "erklaerung": "Text: 10.000 : 1.000 = 10 KB. Lied: 44 kHz · 2 Kanäle · 2 Bytes · 240 s = 44.000 · 2 · 2 · 240 = 42.240.000 Bytes ≈ 42,24 MB."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Smartphone hat 128 GB Speicher. Das Betriebssystem belegt 20 GB. Fotos sind durchschnittlich 3 MB, Videos 500 MB. Wie viele Fotos passen auf den verfügbaren Speicher (wenn nur Fotos gespeichert werden)? Wie viele Videos?",
          "hinweis": "Verfügbar: 128 − 20 = 108 GB = 108.000 MB. Fotos: 108.000 : 3. Videos: 108.000 : 500.",
          "felder": [
            {
              "label": "Fotos",
              "einheit": "−",
              "loesung": 36000,
              "tol": 0
            },
            {
              "label": "Videos",
              "einheit": "−",
              "loesung": 216,
              "tol": 0
            }
          ],
          "erklaerung": "108.000 MB : 3 MB = 36.000 Fotos. 108.000 MB : 500 MB = 216 Videos. Fotos sind klein, Videos gigantisch – deshalb komprimiert man Videos (CODEC wie H.264)."
        },
        {
          "typ": "wahl",
          "frage": "Warum sind Videos größer als Fotos, obwohl beide Bilder sind?",
          "optionen": [
            {
              "t": "Weil ein Video Dutzende oder Hunderte Bilder pro Sekunde sind. 30 Bilder/s · 60 Sekunden = 1800 Bilder für eine Minute Video, aber nur 1 Foto.",
              "ok": true
            },
            {
              "t": "Weil Videokameras bessere Sensoren haben.",
              "ok": false,
              "warum": "Das ist nicht der Grund für Größe."
            },
            {
              "t": "Weil Video auch Ton speichert.",
              "ok": false,
              "warum": "Der Ton ist klein (einige MB). Das Bild ist das Problem."
            },
            {
              "t": "Weil unkomprimierte Video nicht komprimiert werden kann.",
              "ok": false,
              "warum": "Video wird genauso komprimiert wie Fotos (CODEC), ist aber viel größer."
            }
          ],
          "erklaerung": "1 Minute Video mit 30 fps sind 1800 Frames. Wenn jedes Frame 3 MB ist (wie ein Foto), sind das 5.400 MB. Kompression hilft: H.264 reduziert das auf 50–500 MB pro Minute."
        }
      ]
    },
    {
      "id": "Ti5",
      "titel": "Zahlendarstellung: Positiv, negativ und sehr groß",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Hoffmann, Grundlagen der Technischen Informatik, Kap. 1 (Zahlendarstellung); Zahlen konstruiert",
      "lernziel": "Verstehen, wie ein Computer negative Zahlen und Dezimalzahlen speichert.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jede Zahl braucht ein Format",
          "absaetze": [
            "Mit n Bits kann man 2ⁿ verschiedene Muster speichern. Mit 8 Bits kann man 256 Muster machen. Für positive Zahlen: 0 bis 255. Für positive und negative Zahlen: −128 bis 127 (eine Variante heißt Zweierkomplement). Für Dezimalzahlen: ein Bit für Vorzeichen, Bits für Mantisse (Ziffern), Bits für Exponent (Position des Kommas) – das heißt Floating-Point nach IEEE 754.",
            "Jedes Format hat Grenzen. Eine 8-Bit-Zahl kann maximal 127 sein (Zweierkomplement). Wer die Grenze überschreitet, bekommt Überlauf – eine falsche Antwort. Deshalb Vorsicht bei Rechnungen im Computer."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Mit 8 Bits (Zweierkomplement) kann man Zahlen von −128 bis 127 speichern. Der Bereich ist 127 − (−128) = ? Im Dezimalsystem mit zwei Stellen kann man 0 bis 99 speichern. Der Bereich ist ?",
          "hinweis": "255 = 2⁸ − 1. 100 = 10² − 1.",
          "felder": [
            {
              "label": "8-Bit-Bereich",
              "einheit": "−",
              "loesung": 255,
              "tol": 0
            },
            {
              "label": "2-Stelle-Dezimal-Bereich",
              "einheit": "−",
              "loesung": 99,
              "tol": 0
            }
          ],
          "erklaerung": "Mit 8 Bits gibt es 2⁸ = 256 Muster; der Wertebereich −128 bis 127 umfasst 256 Zahlen. Die Spanne 127 − (−128) = 255 ist nur der Abstand zwischen den Grenzwerten. Mit 2 Dezimalstellen: 99 − 0 = 99 verschiedene positive Muster (plus Negationen). Das Prinzip ist gleich: 2ⁿ Muster = Bereich + 1 (ungefähr)."
        },
        {
          "typ": "rechnen",
          "frage": "Eine 32-Bit-Ganzzahl (Integer, vorzeichenbehaftet) kann bis 2.147.483.647 speichern. Addierst du 1 dazu, gibt es Überlauf: Das Ergebnis springt zu −2.147.483.648. Was ist der Grund? Wie viele verschiedene 32-Bit-Muster gibt es insgesamt?",
          "hinweis": "Mit 32 Bits kann man 2³² verschiedene Muster machen. Die Hälfte ist positiv, die Hälfte negativ (Zweierkomplement).",
          "felder": [
            {
              "label": "Maximum positive Zahl",
              "einheit": "−",
              "loesung": 2147483647,
              "tol": 0
            },
            {
              "label": "Verschiedene 32-Bit-Muster",
              "einheit": "−",
              "loesung": 4294967296,
              "tol": 0
            },
            {
              "label": "Die Hälfte",
              "einheit": "−",
              "loesung": 2147483648,
              "tol": 0
            }
          ],
          "erklaerung": "2³² = 4.294.967.296 verschiedene Muster. Die Hälfte (2³¹) ist für Positiv (0 bis 2.147.483.647), die Hälfte für Negativ (−2.147.483.648 bis −1). Addierst du 1 zu 2.147.483.647, zykliert es zurück zu −2.147.483.648. Das Zweierkomplement ist zirkulär."
        },
        {
          "typ": "wahl",
          "frage": "Warum speichert man Dezimalzahlen (wie 3,14) nicht einfach als Paar (3, 14) von ganzen Zahlen?",
          "optionen": [
            {
              "t": "Weil man die Position des Kommas nicht festlegen kann. 3,14 könnte auch 31,4 oder 0,314 sein. Floating-Point mit Exponent löst das: Zahl = Mantisse · 10^Exponent.",
              "ok": true
            },
            {
              "t": "Weil Dezimalzahlen unklar sind.",
              "ok": false,
              "warum": "Nein, 3,14 ist klar – aber wie speichert man 0,000314 oder 3.140.000?"
            },
            {
              "t": "Weil der Computer nur Bits kennt.",
              "ok": false,
              "warum": "Der Computer speichert alles als Bits; die Frage ist das Format."
            },
            {
              "t": "Weil ganze Zahlen im Computer nicht funktionieren.",
              "ok": false,
              "warum": "Nein: Ganze Zahlen sind das Grundformat des Computers; die Frage ist, wo das Komma steht."
            }
          ],
          "erklaerung": "Floating-Point (IEEE 754) nutzt Exponent: 3,14 = 314 · 10⁻². Ein 32-Bit-Float kann von 10⁻³⁸ bis 10³⁸ speichern – viel größer als Integer. Der Preis: weniger Präzision (nicht alle Dezimalzahlen sind exakt darstellbar)."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Ti6",
      "titel": "Von-Neumann-Architektur und Speicherhierarchie (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Diplom Informationssystemtechnik (2025). Das Fach ist ein Diplomstudiengang (Informatik mit Schwerpunkt Hardware). Modulhandbuch nicht gelesen; Anfangsinhalte aus Studienordnung und Lehrbuch Hoffmann.",
    "punkte": [
      "Im 1. Semester stehen Module aus zwei Säulen: Mathematik (Lineare Algebra, Analysis) und Informatik (Programmierung, Grundlagen Technische Informatik, Diskrete Strukturen).",
      "Die Regelstudienzeit ist nicht genau definiert im gelesenen Teil; typisch für Diplomstudiengänge sind etwa fünf Jahre.",
      "Typische Projekte sind: Prozessordesign (Schaltungssimulation), Betriebssystem-Entwicklung, Embedded Systems (Mikrocontroller für Sensoren und Aktoren).",
      "Zugang: allgemeine oder fachgebundene Hochschulreife.",
      "Das Fach hat rund 16.084 Studierende, etwa 19 % Frauen und 38 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Technische Informatik verbindet Mathematik (rund 20 %) und Informatik/Hardware (80 %). Im Gegensatz zu reiner Informatik liegt der Schwerpunkt auf Hardware und Betriebssystemen."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Mathematik sitzt überall.",
        "Boolesche Algebra, Binäre Arithmetik, Komplexitätstheorie – wer das meidet, wird in der ersten Klausur sichtbar schwach."
      ],
      [
        "Schaltungen sind sperrig am Anfang.",
        "UND-, ODER-, NICHT-Gatter sind winzig gedacht, aber eine Million davon bilden einen Prozessor. Der Sprung von Einzelgatter zu Chip ist groß."
      ],
      [
        "Hardware ist unveränderlich.",
        "Bei Software: Das Programm ändern und neu starten. Bei Hardware: Der Chip ist fertig; Fehler kosten eine Schleife auf dem Board oder den Neubau eines ASICs."
      ],
      [
        "Viel Speichern und Vergessen ist das Handwerk.",
        "Register, Cache, RAM, Festplatte, Netzwerk – alles Speicher mit unterschiedlicher Geschwindigkeit und Größe. Der Trick ist, die richtige Hierarchie zu nutzen."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "7",
        ",",
        "3",
        " ",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "M",
        "a",
        "t",
        "h",
        "e",
        "m",
        "a",
        "t",
        "i",
        "k",
        ",",
        " ",
        "N",
        "a",
        "t",
        "u",
        "r",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ")",
        ".",
        " ",
        "F",
        "a",
        "c",
        "h",
        "z",
        "a",
        "h",
        "l",
        " ",
        "f",
        "ü",
        "r",
        " ",
        "T",
        "e",
        "c",
        "h",
        "n",
        "i",
        "s",
        "c",
        "h",
        "e",
        " ",
        "I",
        "n",
        "f",
        "o",
        "r",
        "m",
        "a",
        "t",
        "i",
        "k",
        " ",
        "n",
        "i",
        "c",
        "h",
        "t",
        " ",
        "b",
        "e",
        "l",
        "e",
        "g",
        "t",
        ";",
        " ",
        "f",
        "ü",
        "r",
        " ",
        "I",
        "n",
        "f",
        "o",
        "r",
        "m",
        "a",
        "t",
        "i",
        "k",
        " ",
        "(",
        "U",
        "n",
        "i",
        "-",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ")",
        " ",
        "s",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "t",
        " ",
        "d",
        "a",
        "s",
        " ",
        "D",
        "Z",
        "H",
        "W",
        " ",
        "4",
        "2",
        " ",
        "%",
        " ",
        "(",
        "A",
        "b",
        "s",
        "o",
        "l",
        "v",
        "e",
        "n",
        "t",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        "g",
        "a",
        "n",
        "g",
        " ",
        "2",
        "0",
        "2",
        "0",
        ")",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt typische Einsatzfelder: Prozessorhersteller (Intel, AMD, ARM), Halbleiterfirmen (TSMC, Samsung), Telekommunikation (5G, Netzwerk-Chips), Automobil (Steuergeräte).",
      "Ein Roboter, ein Auto, ein Smartphone – alle brauchen Hardware-Ingenieure für Chips und Steuerung.",
      "Eine Stellen- oder Gehaltszahl speziell für Technische Informatik liegt hier nicht vor. Für Informatik insgesamt (Uni-Bachelor) schätzt das DZHW eine Abbruchquote von 42 % (Absolventenjahrgang 2020)."
    ],
    "zahlen": [
      [
        "16.084",
        "Studierende der Technischen Informatik (Wintersemester 2025/26)"
      ],
      [
        "10",
        "Semester typische Regelstudienzeit (Diplomstudiengang, etwa fünf Jahre)"
      ],
      [
        "2",
        "Säulen: Mathematik und Informatik/Hardware"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Diplom Informationssystemtechnik, TU Dresden (2025); Hoffmann, Grundlagen der Technischen Informatik (Hanser, 2014), Kap. 1–4."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "theologie",
  "name": "Evangelische Theologie",
  "farbe": "#34495e",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2l5 7h-10z\"/><path d=\"M7 9h10\"/><rect x=\"8\" y=\"10\" width=\"8\" height=\"6\" rx=\"1\"/><path d=\"M10 16v2M12 16v2M14 16v2\"/><path d=\"M9 10l-2-1M15 10l2-1\"/>",
  "dozent": "Herr Prof. Schäfer",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Zitate sind gemeinfrei oder neu formuliert.",
  "kurz": "Bibeltexte lesen, Interpretationen kritisch prüfen.",
  "arbeitsweise": {
    "titel": "Wie Evangelische Theologie arbeitet",
    "absaetze": [
      "Evangelische Theologie ist das akademische Studium der christlichen Tradition, insbesondere des Protestantismus. Das Fach verbindet: Exegese (Wie liest man Bibeltexte?), Dogmatik (Was glaubt man?) und praktische Theologie (Wie vermittelt man das?).",
      "Im Studium wird deutlich: Theologie ist nicht Dogma, sondern Frage. Wie entsteht Glaube? Welche Interpretationen sind plausibel? Wie spreche ich über Gott ohne Klischees?",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Bibeltexte historisch-kritisch lesen.",
      "Evangelien vergleichen: Warum erzählt Markus anders als Lukas?",
      "Hoffnung und Angst in Psalmen verstehen.",
      "Ethische Fragen theologisch durchdenken.",
      "Konfessionalität und Pluralität: Was trennt, was eint?"
    ],
    "fussnote": "Quellen: Modulhandbuch 1. Hauptfach Evangelische Theologie, TU Dresden (2023); Conzelmann/Lindemann, Arbeitsbuch zum Neuen Testament (1991), Mohr Siebeck. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Th1",
      "titel": "Die vier Evangelien vergleichen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Conzelmann/Lindemann und Synoptische Frage (Markus, Matthäus, Lukas – Abhängigkeiten und Unterschiede); Zitate verkürzt und konstruiert",
      "lernziel": "Verstehen, dass die vier Evangelien verschiedene Jesusbilder zeichnen – und warum das so ist.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum erzählt Markus die Passionsgeschichte anders als Lukas?",
          "absaetze": [
            "Markus betont Leiden und Unbewältigung. Lukas betont Mitleid und Vergebung. Das ist nicht Fehler oder Wahrheit – das ist perspektivische Auswahl. Jeder Evangelist antwortet auf Fragen seiner Zeit und Gemeinde.",
            "Die Synoptische Frage: Markus ist am frühesten, Matthäus und Lukas nutzen Markus und eine zweite Quelle (Q). Johannes erzählt ganz eigenständig. Das ist nicht Betrug – das ist antike Literatur-Konvention."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welches Evangelium hat diese Besonderheit?",
          "paare": [
            {
              "links": "Betont Leiden Jesu; Ende ist roh (Flucht der Jünger)",
              "rechts": "Markus (Passion-Fokus)"
            },
            {
              "links": "Betont Mitleid und Vergebung Jesu; Auferstehung versöhnlich",
              "rechts": "Lukas (Mitleid-Fokus)"
            },
            {
              "links": "Betont Jesus als Logos (Wort Gottes) in hoher Würde; theologisch vertieft",
              "rechts": "Johannes (Logos-Fokus)"
            },
            {
              "links": "Betont Jesus als Erfüller der AT-Prophezeiungen; messianisch",
              "rechts": "Matthäus (Messias-Fokus)"
            },
            {
              "links": "Erzählt Zitate und Gespräche in hoher Dichte, weniger Raum für Handlung",
              "rechts": "Johannes (Diskurs-Fokus)"
            }
          ],
          "erklaerung": "Markus: Leid. Lukas: Mitgefühl. Matthäus: Erfüllung. Johannes: Logos und Tiefe. Jeder hat seinen Schwerpunkt."
        },
        {
          "typ": "rechnen",
          "frage": "Synoptische Frage: Markus hat 16 Kapitel. Matthäus hat 28 Kapitel. Lukas hat 24 Kapitel. Wie viel Prozent ist Markus gegenüber Matthäus und Lukas durchschnittlich?",
          "hinweis": "Matthäus + Lukas = 52. Durchschnitt: 26. Markus gegen Durchschnitt.",
          "felder": [
            {
              "label": "Kapitel Matthäus",
              "einheit": "Kapitel",
              "loesung": 28,
              "tol": 0
            },
            {
              "label": "Kapitel Lukas",
              "einheit": "Kapitel",
              "loesung": 24,
              "tol": 0
            },
            {
              "label": "Durchschnitt M. und L.",
              "einheit": "Kapitel",
              "loesung": 26,
              "tol": 0
            },
            {
              "label": "Markus als % des Durchschnitts",
              "einheit": "%",
              "loesung": 61.5,
              "tol": 0.1
            }
          ],
          "erklaerung": "28 + 24 = 52. Durchschnitt: 52 ÷ 2 = 26. Markus (16) ÷ Durchschnitt (26) ≈ 61,5 %. Markus ist deutlich kürzer."
        }
      ]
    },
    {
      "id": "Th2",
      "titel": "Einen Psalm lesen: Hoffnung und Angst",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Psalmen-Exegese (Lamento-Psalme, Lob-Psalme, Struktur); Psalm 23 und Psalm 88 als Kontrast; Zitate gemeinfrei",
      "lernziel": "Unterschied zwischen Hoffnungs- und Klagen-Psalmen verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Psalm 23 und Psalm 88: Zwei Welten",
          "absaetze": [
            "Psalm 23 (‚Der Herr ist mein Hirte') ist Zuversicht: Der Hirte führt, schützt, gibt Rast. Psalm 88 ist Klage: Gott hat vergessen, die Nacht ist finster, keine Hoffnung. Beide sind Gebete. Beide sind wahr.",
            "Exegese heißt: Nicht nur Psalm 23 lesen (das ist einfach), sondern auch verstehen, dass Klage ein legitimes Gebet ist. Der Psalter ist voll davon."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Psalm-Art?",
          "kategorien": [
            "Lob/Hoffnung",
            "Klage/Lamento"
          ],
          "items": [
            {
              "t": "Der Herr ist mein Hirte; mir wird nichts mangeln.",
              "k": 0
            },
            {
              "t": "Mein Gott, warum hast du mich verlassen?",
              "k": 1
            },
            {
              "t": "Singet dem Herren ein neues Lied.",
              "k": 0
            },
            {
              "t": "Wie lange noch, Herr, bis du mich siehst?",
              "k": 1
            },
            {
              "t": "Du setzest mir einen Tisch vor meinen Feinden.",
              "k": 0
            },
            {
              "t": "In der Nacht rufe ich, aber es ist kein Erbarmen.",
              "k": 1
            }
          ],
          "hinweis": "Lob: Zuversicht, Dankbarkeit, Ruhm. Klage: Frage, Klage, Vertrauenssuche.",
          "erklaerung": "Achte auf: Wie ist der Ton – dankbar oder verzweifelt?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Psalmen-Sammlung hat 150 Psalmen. Davon sind 50 Lob-Psalme, 60 Klage-Psalmen, 40 andere. Welcher Anteil ist jede Gruppe?",
          "hinweis": "Lob: 50:150. Klage: 60:150. Andere: 40:150.",
          "felder": [
            {
              "label": "Lob-Psalme",
              "einheit": "%",
              "loesung": 33.3,
              "tol": 0.1
            },
            {
              "label": "Klage-Psalmen",
              "einheit": "%",
              "loesung": 40,
              "tol": 0
            },
            {
              "label": "Andere Psalme",
              "einheit": "%",
              "loesung": 26.7,
              "tol": 0.1
            }
          ],
          "erklaerung": "50:150 ≈ 33,3 %; 60:150 = 40 %; 40:150 ≈ 26,7 %. Die Klage ist die größte Gruppe."
        }
      ]
    },
    {
      "id": "Th3",
      "titel": "Matthäus 5–7 (Bergpredigt) als ethische Herausforderung",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Bergpredigt-Exegese (Seligpreisungen, Nächstenliebe, Feindesliebe); Zitate verkürzt, gemeinfrei",
      "lernziel": "Warum ethische Forderungen theologisch, nicht einfach motivierend sind.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Liebet eure Feinde – ist das umsetzbar?",
          "absaetze": [
            "Die Bergpredigt fordert radikal: Nicht nur nicht töten, auch nicht zürnen. Nicht nur nicht ehebrechen, auch nicht lüstern blicken. Nicht nur Freunde lieben, auch Feinde. Die Frage ist: Ist das ein Ideal oder Gebot?",
            "Theologisch ist das umstritten: Ist es eine Unmöglichkeit, die zeigte, dass nur Gott retten kann? Oder eine erreichbare Ethik? Luther hielt es für unmöglich, Katholiken sahen eine Möglichkeit durch die Gnade."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Ein Schüler fragt: ‚Muss ich wirklich meinen Feind lieben? Das ist unmöglich.' Wie antwortet ein Theologe?",
          "optionen": [
            {
              "t": "‚Das ist eine tiefe theologische Frage. Luther sagt: unmöglich, daher Gnade nötig. Andere sagen: Liebe ist nicht Emotion, sondern Haltung, daher möglich. Welche Position überzeugst du?'",
              "ok": true
            },
            {
              "t": "'Ja, und es ist nicht unmöglich, nur schwer.'",
              "ok": false,
              "warum": "Das kann zu einfach sein; die theologische Tiefe fehlt."
            },
            {
              "t": "'Nein, das war für die Ur-Gemeinde gemeint, nicht heute.'",
              "ok": false,
              "warum": "Das ist historisierend, aber: Was bedeutet diese Haltung HEUTE theologisch?"
            },
            {
              "t": "'Das ist Metapher für innere Haltung, nicht wörtlich.'",
              "ok": false,
              "warum": "Das kann stimmen, aber: Wie definierst du die Grenze zwischen Metapher und Wörtlich?"
            }
          ],
          "erklaerung": "Exegese und Theologie unterscheiden sich: Exegese fragt, was der Text SAGTE. Theologie fragt, was er UNS SAGT."
        }
      ]
    },
    {
      "id": "Th4",
      "titel": "Konfessionen vergleichen: Was trennt, was eint?",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Konfessionalismus und Ökumenismus (lutherisch, reformiert, Pfingstler); Unterschiede und Parallelen konstruiert",
      "lernziel": "Verstehen, dass ‚evangelisch' nicht einfach ist, sondern viele Varianten hat.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Warum nicht alle Protestanten gleich sind",
          "absaetze": [
            "Evangelische Theologie ist ein Dachbegriff: Luthertum, Reformiertentum, Freikirchentum – alle sind evangelisch, aber unterschiedlich. Lutheraner betonen Gnade, Reformierte betonen Prädestination (Gott hat schon gewählt), Freikirchler betonen freie Entscheidung. Alle berufen sich auf die Bibel.",
            "Die Ökumenische Bewegung versuchte, Unterschiede zu überbrücken. 1973: Leuenberg-Konkordie – Lutheraner und Reformierte einigen sich. Aber: Spannungen bleiben (Sakramente, Autorität)."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Aussage passt zu welcher Konfession?",
          "kategorien": [
            "Lutherisch",
            "Reformiert",
            "Gemeinsam"
          ],
          "items": [
            {
              "t": "Gnade allein, nicht Werke – sola gratia",
              "k": 2
            },
            {
              "t": "Allein die Schrift – sola scriptura",
              "k": 2
            },
            {
              "t": "Gott hat bereits alles bestimmt; Prädestination",
              "k": 1
            },
            {
              "t": "Allein durch den Glauben – sola fide",
              "k": 2
            },
            {
              "t": "Sakrament (Abendmahl) ist echte Gegenwart Christi",
              "k": 0
            },
            {
              "t": "Sakrament ist Gedächtnis und Symbol",
              "k": 1
            }
          ],
          "hinweis": "Gemeinsam: Schrift und Gnade. Unterschied: Sakrament-Verständnis und Prädestination.",
          "erklaerung": "Achte darauf: Was ist gemeinsam, und wo ist der Kern des Unterschieds?"
        },
        {
          "typ": "rechnen",
          "frage": "Evangelische Kirche in Deutschland (EKD) hat 20 Millionen Mitglieder. Davon sind 40 % lutherisch (bundesweit durchschnitt), 25 % reformiert, 35 % Brüdergemeinden und andere. Wie viele in jeder Gruppe?",
          "hinweis": "Lutherisch: 40 % von 20 Mio. Reformiert: 25 %. Andere: 35 %.",
          "felder": [
            {
              "label": "Lutherische Mitglieder",
              "einheit": "Millionen",
              "loesung": 8,
              "tol": 0
            },
            {
              "label": "Reformierte Mitglieder",
              "einheit": "Millionen",
              "loesung": 5,
              "tol": 0
            },
            {
              "label": "Andere evangelische",
              "einheit": "Millionen",
              "loesung": 7,
              "tol": 0
            }
          ],
          "erklaerung": "40 % · 20 = 8; 25 % · 20 = 5; 35 % · 20 = 7. Zusammen: 8 + 5 + 7 = 20 ✓. Zahlen sind angenähert."
        }
      ]
    },
    {
      "id": "Th5",
      "titel": "Theodizee: Warum gibt es Leid?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Theodizee-Frage (Leibniz, aber auch antike und biblische Versionen); Hiob als Beispiel; Zitate teils gemeinfrei",
      "lernziel": "Warum ‚Gott ist gut' und ‚Es gibt Böses' nicht einfach zusammen passen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Buch Hiob: Warum trifft Gott einen Unschuldigen?",
          "absaetze": [
            "Hiob ist gerecht, aber leidet. Seine Freunde sagen: Das kann nicht sein, du musst schuldig sein. Hiob sagt: Ich bin unschuldig. Gott antwortet: Ich bin größer, als ihr versteht. Die Theodizee-Frage bleibt offen.",
            "Theologisch gibt es Antworten: Gott ist nicht allmächtig (endlich-Gott-These). Oder: Leid ist Preis der Freiheit. Oder: Das Böse ist Mangel, kein Wesen. Oder: Gott leidet mit. Jede Antwort hat Probleme."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Ein Kind leidet an schwerer Krankheit. Eine Person sagt: ‚Gott prüft euren Glauben.' Warum ist das theologisch problematisch?",
          "optionen": [
            {
              "t": "Weil es das Leid moralisiert (Sünde/Prüfung) und Gott als Sadist darstellt. Das ist nicht Theologie, das ist Trost-Kitsch.",
              "ok": true
            },
            {
              "t": "Das ist klassische Theologie.",
              "ok": false,
              "warum": "Es ist alt, aber nicht richtig."
            },
            {
              "t": "Das ist Mitgefühl.",
              "ok": false,
              "warum": "Es ist Mangel an philosophischer Tiefe."
            },
            {
              "t": "Es besagt nicht, dass Gott liebevoll ist.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil es das Leid moralisiert (Sünde/Prüfung) und Gott als Sadist darstellt."
            }
          ],
          "erklaerung": "Theodizee kann nicht gelöst werden, nur durchlitten. Glaube ist nicht Erklärung, sondern Vertrauen trotz Rätsel."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Th6",
      "titel": "Reformations-Theologie: Warum Luther ausbricht (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, 1. Hauptfach Evangelische Theologie im Bachelor Geistes-, Kultur- und Sozialwissenschaften (Modulhandbuch 2023). Das Fach ist lutherisch geprägt.",
    "punkte": [
      "Im 1. Semester stehen Altes Testament (Einführung, 5 LP, Vorlesung/Seminar) und Neues Testament (Einführung, 5 LP).",
      "Im 2. Semester folgen Kirchengeschichte (5 LP) und systematische Theologie (5 LP).",
      "Praktisches: Praktische Theologie, Homiletik (Predigten) und Pfarrpraxis ab Semester 3.",
      "Das Fach wird oft mit einem zweiten Hauptfach kombiniert (Geschichte, Philosophie, Germanistik).",
      "Das Fach (als Evangelische Theologie gezählt) hat rund 6.783 Studierende, etwa 58 % Frauen und 6 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. Im 1. Semester sind Altes Testament und Neues Testament = 10 LP = 300 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Theologie ist Frage, nicht Dogma.",
        "Ein guter Theologe zweifelt, prüft, und argumentiert. Dogmatismus ist Mangel an Tiefe."
      ],
      [
        "Exegese und Dogmatik spannen unterschiedlich.",
        "Exegese fragt: Was SAGT der Text? Dogmatik: Was BEDEUTET das theologisch? Beides ist nötig."
      ],
      [
        "Reformations-Erbe ist mächtig.",
        "Sola scriptura und sola gratia haben die Welt geprägt. Aber: Das sind 500-jährige Positionen, nicht zeitlose Wahrheiten."
      ],
      [
        "Ökumenismus ist schwerer als Einheit.",
        "Unterschiede in Sakramenten, Prädestination und Autorität sitzen tief. Echte Einheit verlangt theologische Neupositionierung."
      ],
      [
        "Abbruch: 12 % im BA Evangelische Theologie.",
        "DZHW schätzt für Theologie-Programme (Jahrgang 2020, nur Deutsche)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Pfarrer/Pastorin (Gemeinde oder Spezialseelsorge), Hochschullehre und Forschung, Religionsunterricht in Schulen, Diakon/Diakonin (Soziale Arbeit mit theologischem Hintergrund).",
      "Spezialisierung: Zusatzqualifikationen in Predigtlehre, Religionspädagogik, Ökumenismus oder Judaistik möglich.",
      "Stellen- und Gehaltszahl speziell für Theologie nicht verfügbar. Beobachtung: Pfarrer-Stellen in Deutschland werden weniger (Säkularisierung), aber kirchliche Dienste expand."
    ],
    "zahlen": [
      [
        "6.783",
        "Studierende der Evangelischen Theologie (Wintersemester 2025/26)"
      ],
      [
        "58 %",
        "Frauenanteil (Statistisches Bundesamt)"
      ],
      [
        "10 LP",
        "Altes und Neues Testament im 1. Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende, Wintersemester 2025/26); Modulhandbuch Evangelische Theologie, TU Dresden (2023); Conzelmann/Lindemann (1991), Arbeitsbuch zum Neuen Testament."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "tiermedizin",
  "name": "Tiermedizin",
  "farbe": "#a8714e",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2c-1 0-2 1-2 2v2c0 .5-1 1-2 1s-2-.5-2-1V4c0-1-1-2-2-2-1 0-2 1-2 2v2c0 1-1 2-2 2H2v2h2c1 0 2 1 2 2v6c0 1 1 2 2 2h8c1 0 2-1 2-2v-6c0-1 1-2 2-2h2v-2h-2c-1 0-2-1-2-2V4c0-1-1-2-2-2zm2 6c.5 0 1 .5 1 1s-.5 1-1 1-1-.5-1-1 .5-1 1-1z\"/>",
  "dozent": "Prof. Dr. Meißner",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert. Kein medizinischer Rat.",
  "kurz": "Tiere und ihre Krankheiten verstehen; Prävention und Heilung.",
  "arbeitsweise": {
    "titel": "Wie Tiermedizin arbeitet",
    "absaetze": [
      "Tiermedizin ist Veterinärmedizin: Diagnostik und Behandlung von Erkrankungen bei Tieren. Der Staatsexamen-Studiengang dauert in der Regel fünfeinhalb Jahre (11 Semester) und verbindet Anatomie, Pathologie, Pharmakologie und Praxis.",
      "Tierärzte arbeiten mit Haustieren (Katzen, Hunde), Nutztieren (Rinder, Schweine, Geflügel) und manchmal auch Wildtieren. Schon im 1. Semester stehen Anatomie und allgemeine Biologie.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Tieranatomie verstehen: Verschiedene Körperbaupläne bei verschiedenen Arten.",
      "Medikamentendosis pro Kilogramm berechnen: Rind, Pferd, Hund.",
      "Blutbilder interpretieren: Erythrozyten, Leukozyten bei Tieren.",
      "Eine Diagnose stellen: Symptome sammeln, Tests, Handeln.",
      "Ethik und Praxis: Tierwohl und Wirtschaftlichkeit abwägen."
    ],
    "fussnote": "Quellen: Curriculum Tiermedizin TiHo Hannover; Lehrbücher Veterinär-Anatomie und Pathologie; Studienbefunde. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Tm1",
      "titel": "Tier-Anatomie: Das Pferd ist kein großer Hund",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Veterinär-Anatomie-Lehrbüchern; Artunterschiede; Beispiele konstruiert",
      "lernziel": "Unterschiede in Körperbau und Funktion zwischen Tierarten erkennen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jede Art ist unterschiedlich gebaut",
          "absaetze": [
            "Ein Pferd hat ein größeres Herz (etwa 4–5 kg) als ein Rind (etwa 2,5–3,5 kg), obwohl beide ähnlich groß sind. Warum? Das Pferd ist Flüchter, braucht schnelle Ausdauer. Ein Schwein hat einen anderen Magen als eine Kuh: Schweine sind Monogastrier (einkammrig), Kühe sind Wiederkäuer (vierkammrig). Das Verdauungssystem ist völlig anders.",
            "Ein Tierarzt muss jede Art kennen, nicht nur die Größe. Sonst gibt man einer Katze die falsche Dosis oder operiert den Magen eines Pferdes wie ein Auto-Motor."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welches Merkmal passt zu welcher Art?",
          "paare": [
            {
              "links": "Vierkammriger Magen, Wiederkäuer",
              "rechts": "Rind"
            },
            {
              "links": "Monogastrier, kürzerer Darm",
              "rechts": "Schwein"
            },
            {
              "links": "Zahnformel: 42 Zähne (Incisoren, Molaren), Fleischfresser",
              "rechts": "Hund"
            },
            {
              "links": "Zahnformel: 30 Zähne, Fleischfresser (Carnivore)",
              "rechts": "Katze"
            }
          ],
          "erklaerung": "Jede Art hat spezialisierte Fähigkeiten: Rinder für Gras, Schweine für Allesfresser, Hunde für Fleisch, Katzen für schnelle Jagd."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Kuh wiegt 600 kg, ein Hund 25 kg. Der Herzschlag einer Kuh ist 60/min, ein Hund 100/min. Wie ist das Verhältnis der Herzfrequenzen?",
          "hinweis": "100 : 60 = 5:3",
          "felder": [
            {
              "label": "Herzfrequenz-Verhältnis",
              "einheit": "",
              "loesung": 1.67,
              "tol": 0.01
            }
          ],
          "erklaerung": "Kleinere Tiere haben höhere Herzfrequenz; das ist biologisch (Stoffwechsel, Oberfläche). 100 : 60 ≈ 1,67."
        },
        {
          "typ": "wahl",
          "frage": "Ein Tierarzt soll eine Ratte (100 g) und ein Schwein (100 kg) operieren. Der Fehler: Er nutzt die gleiche Narkose-Dosis für beide. Was passiert?",
          "optionen": [
            {
              "t": "Die Ratte wird überdosiert und könnte sterben; das Schwein bleibt vielleicht wach.",
              "ok": true
            },
            {
              "t": "Nichts, wenn die Dosis in mg gleich ist.",
              "ok": false,
              "warum": "Nein, die Dosis muss pro kg berechnet werden."
            },
            {
              "t": "Beide bekommen die gleiche Dosis, das ist fair.",
              "ok": false,
              "warum": "Fairness ist nicht die Medizin; Pharmakokinetik ist."
            },
            {
              "t": "Der Tierarzt nimmt die Hälfte für die Ratte.",
              "ok": false,
              "warum": "1000:1 Gewichtsverhältnis = 1000:1 Dosisunterschied, nicht 2:1."
            }
          ],
          "erklaerung": "Dosierung ist nicht proportional zur Größe, sondern zum Gewicht oder zur Körperoberfläche. Ein großer Fehler mit großen Folgen."
        }
      ]
    },
    {
      "id": "Tm2",
      "titel": "Medikamentendosis: Pro Kilogramm Körpergewicht",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Tiermedizin-Modulen Pharmakologie; Dosierungsrichtlinien; Zahlen konstruiert",
      "lernziel": "Tiermedikamente korrekt dosieren: Unterschied zu Menschen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Tabelle, ein Gewicht, eine Dosis",
          "absaetze": [
            "In der Tiermedizin werden Medikamente oft als mg/kg oder ml/kg dosiert. Beispiel: Ein Antibiotikum wird mit 10 mg/kg gegeben. Ein 50 kg Hund braucht 500 mg. Ein 500 kg Rind braucht 5000 mg. Der Faktor ist 10:1 bei Gewicht.",
            "Dies ist einfacher und sicherer als bei Menschen, wo oft Einzeldosen gelten. Der Tierarzt muss aber das Gewicht richtig schätzen; hier entstehen viele Fehler."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Schmerzmittel wird mit 2 mg/kg eingegeben. Ein Pferd wiegt 450 kg. Wie viel Milligramm insgesamt? Wenn das Mittel in einer Konzentration von 50 mg/ml vorliegt, wie viel Milliliter?",
          "hinweis": "450 × 2 = 900 mg. 900 : 50 = 18 ml.",
          "felder": [
            {
              "label": "Dosis",
              "einheit": "mg",
              "loesung": 900,
              "tol": 0
            },
            {
              "label": "Volumen",
              "einheit": "ml",
              "loesung": 18,
              "tol": 0
            }
          ],
          "erklaerung": "2 × 450 = 900 mg. Bei 50 mg/ml sind das 18 ml. Die Nadel sollte groß genug sein, damit die Infusion nicht zu lange dauert."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Tierarzt gibt folgende Medikation vor: 5 mg/kg für einen Hund (20 kg), zweimal täglich, 7 Tage. Wie viel mg sind die Tagesdosis? Wie viel Milligramm insgesamt in 7 Tagen?",
          "hinweis": "Einzeldosis: 20 × 5 = 100 mg. Tagesdosis: 100 × 2. Wochendosis: Tagesdosis × 7.",
          "felder": [
            {
              "label": "Tagesdosis",
              "einheit": "mg",
              "loesung": 200,
              "tol": 0
            },
            {
              "label": "Gesamtdosis 7 Tage",
              "einheit": "mg",
              "loesung": 1400,
              "tol": 0
            }
          ],
          "erklaerung": "100 mg × 2 = 200 mg pro Tag. 200 × 7 = 1.400 mg in der Woche."
        },
        {
          "typ": "einteilen",
          "frage": "Welche Aussagen stimmen?",
          "kategorien": [
            "Wahr",
            "Falsch"
          ],
          "items": [
            {
              "t": "Je schwerer das Tier, desto höher die absolute Dosis.",
              "k": 0
            },
            {
              "t": "Alle Arten bekommen die gleiche Dosis pro kg.",
              "k": 1
            },
            {
              "t": "Ein Fehler von 10 % beim Gewicht ändert die Dosis um 10 %.",
              "k": 0
            },
            {
              "t": "Eine Überdosis ist selten, wenn man die Tabelle liest.",
              "k": 1
            }
          ],
          "hinweis": "Dosierung ist kritisch. Rinder und Pferde vertragen manche Medikamente nicht, die Hunde bekommen. Eine Waage ist essentiell.",
          "erklaerung": "Prüfung: Wie kann man das Tier-Gewicht schnell schätzen, wenn keine Waage da ist?"
        }
      ]
    },
    {
      "id": "Tm3",
      "titel": "Blutbild des Hundes: Normale und kritische Werte",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Veterinär-Hämatologie; Referenzwerte für Hunde; Zahlen konstruiert",
      "lernziel": "Blutanalyseergebnisse bei Tieren interpretieren: Was ist normal, was alarmierend?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Blut sagt viel über Gesundheit",
          "absaetze": [
            "Ein Blutbild zeigt: Erythrozyten (RBC), Hämoglobin (Hb), Leukozyten (WBC), Thrombozyten (Blutplättchen). Normale Werte beim Hund: RBC ca. 5–8 × 10⁶/µl, Hb 12–18 g/dl, WBC 6–17 × 10³/µl. Wenn WBC zu hoch: Infektion. Wenn Hb zu niedrig: Anämie. Der Tierarzt nutzt diese Werte für Diagnose.",
            "Unterschiedliche Tierarten haben unterschiedliche Bereiche. Die Referenzwerte müssen zum Tier passen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Hund mit Verdacht auf Infekt hat folgende Werte: RBC = 6 × 10⁶/µl (normal), Hb = 14 g/dl (normal), WBC = 22 × 10³/µl (hoch). Wie viel Prozent über dem normalen Maximum (17)?",
          "hinweis": "(22 − 17) : 17",
          "felder": [
            {
              "label": "WBC Erhöhung",
              "einheit": "%",
              "loesung": 29.4,
              "tol": 0.1
            }
          ],
          "erklaerung": "22 ist 29,4 % über 17. Das deutet auf eine ernsthafte Infektion oder Stress hin."
        },
        {
          "typ": "rechnen",
          "frage": "Eine alte Hündin hat Hb = 10 g/dl (niedrig). Normal ist 12–18. Um wie viel ist der Wert unter dem Minimum?",
          "hinweis": "12 − 10 = 2. (12 − 10) : 12",
          "felder": [
            {
              "label": "Hb-Mangel",
              "einheit": "g/dl",
              "loesung": 2,
              "tol": 0
            },
            {
              "label": "Prozentual unter Normal",
              "einheit": "%",
              "loesung": 16.7,
              "tol": 0.1
            }
          ],
          "erklaerung": "10 ist 2 Punkte unter 12 (16,7 %). Das deutet auf Anämie hin; Eisenpräparat oder Transfusion könnte nötig sein."
        },
        {
          "typ": "wahl",
          "frage": "Ein Bluttest zeigt normale Werte, aber der Hund ist völlig apathisch. Was könnte noch nicht stimmen?",
          "optionen": [
            {
              "t": "Das Blutbild ist nur ein Baustein; Organische Erkrankungen (Leber, Niere, Herz) zeigen sich da nicht.",
              "ok": true
            },
            {
              "t": "Der Hund ist einfach faul.",
              "ok": false,
              "warum": "Apathie ist nicht normal; der Tierarzt sucht die Ursache."
            },
            {
              "t": "Das Blutbild lügt nie.",
              "ok": false,
              "warum": "Ein Blutbild zeigt nur Blut; nicht Leber- oder Nierenfunktion (braucht andere Tests)."
            },
            {
              "t": "Der Hund braucht eine Ruhepause.",
              "ok": false,
              "warum": "Vielleicht, aber ohne Diagnose ist das fahrlässig."
            }
          ],
          "erklaerung": "Blutbild ist wichtig, aber nicht vollständig. Klinische Untersuchung, Urin, Ultraschall, und spezifische Tests gehören dazu."
        }
      ]
    },
    {
      "id": "Tm4",
      "titel": "Eine tierärztliche Diagnose stellen: Das ist schwierig",
      "dauer": "ca. 25 Min.",
      "quelle": "nach klinischen Tiermedizin-Modulen; Fallsammlungen; Beispiele konstruiert",
      "lernziel": "Von Symptom über Hypothesen zu Diagnose und Handlung. Dies ist anspruchsvoll.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Hündin ist lustlos, frisst nicht, erbricht",
          "absaetze": [
            "Der Tierarzt prüft: Temperatur (normal), Bauch (etwas Schmerz beim Tasten), Herzschlag (normal), Zahnfleisch (blass). Blutbild: WBC erhöht, Hb normal, Nieren-Werte schlecht (Kreatinin 2,0 mg/dl, normal < 1,8). Hypothesen: 1) Nierenprobleme, 2) Toxine (z.B. Gift), 3) Infekt mit Beteiligung der Nieren, 4) Pankreatitis.",
            "Der Tierarzt wählt Tests: Ultraschall der Bauchorgane, Urin-Test. Basierend auf Ergebnissen wird die Diagnose verfeinert und die Therapie geplant."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Symptom → wahrscheinliche Ursache",
          "paare": [
            {
              "links": "Hund lahmt auf vorderem rechten Bein, kein Ödem",
              "rechts": "Arthrose oder Fraktur"
            },
            {
              "links": "Katze speichelt stark, Zahnfleisch rot, Atemgeruch",
              "rechts": "Zahnerkrankung oder Stomatitis"
            },
            {
              "links": "Vogel ist aufgeplustert, sitzt stumm",
              "rechts": "Ernsthafte Erkrankung, wahrscheinlich systemisch"
            },
            {
              "links": "Pferd frisst nicht, ist unruhig, bricht leicht Schweiß aus",
              "rechts": "Kolik (Bauchschmerz) oder Lunge"
            }
          ],
          "erklaerung": "Symptome sind Pfeile, die auf Systeme hinweisen. Der Tierarzt schaut auf das Gesamtbild."
        },
        {
          "typ": "rechnen",
          "frage": "Diagnostische Testgenauigkeit: Ein Bluttest für Häufiger-Erkrankung hat 90 % Sensitivität (true-positive-Rate) und 95 % Spezifität (true-negative-Rate). Bei 1.000 Hunden, davon 100 krank und 900 gesund, wie viele werden richtig diagnostiziert?",
          "hinweis": "True positive: 100 × 0,9. True negative: 900 × 0,95. Summe richtig.",
          "felder": [
            {
              "label": "Richtig diagnostiziert",
              "einheit": "Hunde",
              "loesung": 945,
              "tol": 0
            }
          ],
          "erklaerung": "90 krank erkannt + 855 gesund erkannt = 945 richtig. 10 Kranke nicht erkannt (Falsch-negativ) + 45 Gesunde als krank markiert (Falsch-positiv) = 55 falsch. 945 : 1000 = 94,5 % Genauigkeit."
        },
        {
          "typ": "wahl",
          "frage": "Ein junger Hund mit normal Blutbild frisst aber schlecht. Der Tierarzt denkt zuerst an psychologische Gründe (Stress, Trennungsangst). Ist das richtig?",
          "optionen": [
            {
              "t": "Psychische Faktoren spielen eine Rolle, aber organische Probleme müssen zuerst ausgeschlossen werden (Rule-out wichtiger Erkrankungen).",
              "ok": true
            },
            {
              "t": "Ja, psychische Probleme sind oft die Ursache bei jungen Hunden.",
              "ok": false,
              "warum": "Das ist ein Bias; schlechtes Fressen ist immer ernst zu nehmen."
            },
            {
              "t": "Nein, ein Tierarzt schaut immer zuerst auf Organisches.",
              "ok": false,
              "warum": "In der Praxis mischen sich Psyche und Körper; keine strikte Reihenfolge."
            },
            {
              "t": "Ja, aber nur wenn das Blutbild normal ist.",
              "ok": false,
              "warum": "Auch mit normalem Blutbild können Erkrankungen übersehen werden (z.B. Bauchspeicheldrüse)."
            }
          ],
          "erklaerung": "Differentialdiagnose ist ein Prozess: 1) Wichtige Erkrankungen ausschließen, 2) Die wahrscheinlichsten übrig testen, 3) Therapie und Monitoring. Psychologie kommt später."
        }
      ]
    },
    {
      "id": "Tm5",
      "titel": "Tierwohl und Wirtschaft: Ein Tierarzt-Dilemma",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Ethik-Modulen der Tiermedizin; Fallstudien",
      "lernziel": "Ethische Konflikte zwischen dem Wohl des Tieres und wirtschaftlichen Realitäten.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wenn Ethik und Rechnung kollidieren",
          "absaetze": [
            "Ein Rind auf einem Bauernhof hat Mastitis (Euterentzündung). Optimal: Antibiotika plus 2 Wochen Ruhe und bessere Haltung. Praktisch: Der Bauer verdient während dieser Zeit nicht, Futter kostet, Kuh gibt keine Milch. Der Tierarzt kann nur kurz Antibiotika geben und hoffen.",
            "Bei Haustieren ist das Dilemma anders: Ein alter Hund mit Krebs könnte noch 6 Monate leben, aber die Chemo kostet €5.000. Der Besitzer kann sich das nicht leisten. Der Tierarzt muss realistisch sein, aber auch das Tierwohl im Blick halten."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Situation ist ethisch vertretbar?",
          "kategorien": [
            "Ja, vertretbar",
            "Nein, ethische Bedenken"
          ],
          "items": [
            {
              "t": "Eine Kuh mit Lahmheit wird zum Metzger gebracht, statt behandelt zu werden, weil Therapie teuer wäre.",
              "k": 1
            },
            {
              "t": "Ein Besitzer kann die Chemo nicht zahlen; der Tierarzt bietet Schmerz-Management statt OP.",
              "k": 0
            },
            {
              "t": "Ein Schwein mit Lungenentzündung bekommt kein Antibiotika, weil es ein Zuchtschwein ist und die Zucht-Kosten sparen soll.",
              "k": 1
            },
            {
              "t": "Ein Tierarzt empfiehlt eine teurere, aber bessere Therapie, und lässt den Besitzer selbst entscheiden.",
              "k": 0
            }
          ],
          "hinweis": "Ethik heißt nicht immer perfekt; manchmal ist das Beste, was realistisch möglich ist, gut genug. Aber nicht-Behandlung aus Kostengründen ist problematisch.",
          "erklaerung": "Frage: Wo würdest du die Grenze ziehen?"
        },
        {
          "typ": "wahl",
          "frage": "Ein Veterinär in einem armen Land hat ein Pferd mit Kolik. Chirurgische Intervention kostet €1.000, was der Besitzer nicht zahlen kann. Das Pferd wird in 2 Stunden sterben. Ist es ethisch, das Pferd einzuschläfern?",
          "optionen": [
            {
              "t": "Ja, wenn Leid lindern das Ziel ist und Heilung nicht möglich ist.",
              "ok": true
            },
            {
              "t": "Nein, ein Veterinär sollte immer heilen.",
              "ok": false,
              "warum": "Manchmal ist Einschläfern der humanste Weg."
            },
            {
              "t": "Ja, aber nur wenn das Pferd selbst bittet.",
              "ok": false,
              "warum": "Tiere können nicht bitten; der Veterinär spricht für das Tier."
            },
            {
              "t": "Vielleicht sollte der Besitzer alles verkaufen, um zu zahlen.",
              "ok": false,
              "warum": "Unmöglich und unrealistisch; nicht sein Veterinär soll ihm das aufzwingen."
            }
          ],
          "erklaerung": "Veterinary Medicine ist nicht nur Heilen; auch Leid-Linderung ist Teil der Ethik. Ein humanes Einschläfern ist manchmal die beste Wahl."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Tm6",
      "titel": "Epidemiologie: Krankheits-Ausbreitung in Herden (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Staatsexamen Veterinärmedizin TiHo Hannover (3–5. Sem.). Der Studiengang ist bundesweit sehr ähnlich; Regelstudienzeit 5 Jahre.",
    "punkte": [
      "Im 1. Semester stehen Anatomie der Haustiere (Pferd, Rind, Schwein, Hund, Katze), Zellbiologie, allgemeine Zoologie, chemische und physikalische Grundlagen.",
      "Im 2.–3. Semester: Pathologie, Pharmazie/Toxikologie, Tiermedizinische Paraklinisch (Blutbild, Urologie, Hormonologie), Bakteriologie, Virologie.",
      "Im 4.–5. Semester: Innere Medizin der Tierarten, Chirurgie, Reproduktionsmedizin, Klinische Fallbearbeitungen, Staatsexamen.",
      "Das Fach hat rund 7.888 Studierende, etwa 87 % Frauen und 8 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Arbeitsstunden. Im 1. Semester etwa 24 SWS; insgesamt 300 Punkte über 5 Jahre."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Tiermedizin ist praxis-orientiert von Anfang an.",
        "Schon im 1. Semester gibt es Tierkontakt; im Labor mit echten Patienten ist am wichtigsten."
      ],
      [
        "Die meisten sind Frauen, aber der Beruf ist für alle.",
        "87 % Frauenanteil ist hoch; es ist ein Frauenberuf, aber auch Männer sind willkommen."
      ],
      [
        "Es gibt nur eine Tierspezies, aber viele Karrieren.",
        "Hunde/Katzen (Praxis), Rinder/Schweine (Wirtschafts-Veterinär), Wildtiere (Zoo, Schutz), Labortiere (Forschung)."
      ],
      [
        "Verdienstmöglichkeiten sind moderat, aber vielfältig.",
        "Praxis-Veterinäre verdienen gut, Veterinäre im öffentlichen Dienst eher weniger."
      ],
      [
        "Abbruch: 15–20 % im Staatsexamen Veterinärmedizin (Schätzung).",
        "Manche mögen keine Tiere töten (Einschläfern), andere finden die Noten-Anforderung zu hoch. Früher Abbruch allgemein: etwa 11,8 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Kleintier-Veterinär: Hunde, Katzen, Exoten in Praxen.",
      "Groß-Tierarzt: Rinder, Pferde, Schweine in Praxen und auf Höfen.",
      "Futter-Kontrolle und Tierschutz: Öffentlicher Dienst.",
      "Veterinär-Pathologin: Laborbescheinigungen, Obdukation.",
      "Stellen- und Gehaltszahlen nur für größere Gruppen; einzelne Fachzahlen liegen nicht vor."
    ],
    "zahlen": [
      [
        "7.888",
        "Studierende der Tiermedizin (Wintersemester 2025/26)"
      ],
      [
        "5",
        "Jahre Regelstudienzeit"
      ],
      [
        "87 %",
        "Frauenanteil (höchster unter Medizin-Fächern)"
      ]
    ],
    "zahlenQuelle": "Quellen: Curriculum Tiermedizin TiHo Hannover; Lehrbücher Veterinär-Anatomie und Pathologie; Statistisches Bundesamt (Studierende)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "tourismus",
  "name": "Tourismus",
  "farbe": "#e08a3c",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<circle cx=\"8\" cy=\"8\" r=\"3\"/><path d=\"M12 2v14M6 10h12M2 20h20\"/><path d=\"M4 16l16-4\"/><circle cx=\"20\" cy=\"12\" r=\"2\"/>",
  "dozent": "Frau Dr. Härtl",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Reisen planen, Wirtschaft rechnen, Menschen verstehen.",
  "arbeitsweise": {
    "titel": "Wie Tourismus arbeitet",
    "absaetze": [
      "Tourismus ist ein Wirtschaftssektor mit eigenem Gesicht: Hotels, Restaurants, Reisebüros, Fluggesellschaften, Destination Management. Zugleich ist Tourismus Kulturkontakt und Nachhaltigkeit. Das Studium verbindet Betriebswirtschaft (wie führt man ein Hotel?), Marketing und Geografie (wohin reisen Menschen?), Nachhaltigkeitsmanagement und Gastrecht.",
      "Im ersten Studienjahr wird das Handwerk gelernt: Wie bucht man eine Reise, wie kalkuliert man Preise, wie arbeitet eine Destination Marketing Organisation?",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Nachfrage verstehen: Warum reist ein Mensch?",
      "Ein Produkt kalkulieren: Was kostet die Reisewoche?",
      "Zielgruppen segmentieren: Für wen ist das Angebot?",
      "Nachhaltig wirtschaften: Wie schütze ich die Destination?",
      "Kulinarik als Tourismusfaktor: Warum essen Touristen mit dem Auge?"
    ],
    "fussnote": "Quellen: Studienordnung BA Tourismusmanagement, Hochschule Zittau/Görlitz (2023); Freyer, Tourismus – Einführung in die Fremdenverkehrsökonomie (2015). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "To1",
      "titel": "Warum Menschen reisen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Freyer, Wirtschaftsgeografie des Tourismus, Kapitel 2–3 (Reisemotive); Typologien selbst formuliert",
      "lernziel": "Reisemotive verstehen und Zielgruppen unterscheiden.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jeder reist aus anderen Gründen",
          "absaetze": [
            "Die Tourismuswirtschaft unterscheidet mehrere Haupt-Motive: Erholung (Sonne, Strand, Ruhe), Abenteuer (Wandern, Extremsport), Kultur (Museen, Geschichte, Sprache), Besuch von Familie (Verwandte, Freunde), Business-Reisen (Messe, Konferenz). Ein Reisender kann mehrere Motive haben.",
            "Aus den Motiven entstehen Zielgruppen: Beach-Touristen, Abenteuer-Touristen, Kulturreisende. Jede Gruppe hat unterschiedliche Ansprüche an Preis, Komfort, Sprache und Service. Die DMO (Destination Marketing Organisation) richtet Angebot und Werbung auf die Zielgruppe aus."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welches Reisemotiv passt zu welchem Reisenden?",
          "paare": [
            {
              "links": "Eine Pensionärin mit Enkel besucht die Schwester in Großbritannien.",
              "rechts": "Familienbesuch"
            },
            {
              "links": "Ein Paar möchte in der Wüste Kamele reiten.",
              "rechts": "Abenteuer"
            },
            {
              "links": "Ein Geschäftsführer muss zu einer Konferenz nach Hamburg.",
              "rechts": "Business"
            },
            {
              "links": "Eine Kunsthistorikerin besucht alle Museen von Rom.",
              "rechts": "Kultur"
            },
            {
              "links": "Eine Familie bucht Strandhotel, All-Inclusive, 3 Wochen.",
              "rechts": "Erholung"
            }
          ],
          "erklaerung": "Die Motive bestimmen die Art der Reise. Eine DMO passt Flughafen, Hotel, Restaurant und Werbung an die Zielgruppe an."
        },
        {
          "typ": "wahl",
          "frage": "Warum segmentiert eine Destination ihre Touristen nach Motiven?",
          "optionen": [
            {
              "t": "Weil jede Gruppe unterschiedliche Angebote braucht und mit unterschiedlichen Mitteln zu erreichen ist (z. B. Kulturreisende lesen andere Magazine als Strandtouristen).",
              "ok": true
            },
            {
              "t": "Weil es billiger ist.",
              "ok": false,
              "warum": "Nein, es ist aufwendiger, aber die Ausnutzung der Kapazität ist besser."
            },
            {
              "t": "Weil Unterschiede in der Ethnie liegen.",
              "ok": false,
              "warum": "Motive und Zielgruppen sind wirtschaftliche Kategorien, nicht ethnische."
            },
            {
              "t": "Weil es keine gemischten Gruppen gibt.",
              "ok": false,
              "warum": "Es gibt sie, aber Marketing funktioniert zielgerichteter."
            }
          ],
          "erklaerung": "Zielgruppensegmentierung ermöglicht, Angebot und Marketing genau zu dosieren und Konflikte zwischen Touristen-Arten zu vermeiden (z. B. Party-Touristen vs. Stille-Sucher)."
        }
      ]
    },
    {
      "id": "To2",
      "titel": "Preis und Kosten kalkulieren",
      "dauer": "ca. 20 Min.",
      "quelle": "nach allgemeiner Betriebswirtschaft, Kostenrechnung; Zahlen konstruiert",
      "lernziel": "Vollkosten und Gewinn im Pauschalpreis berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Vom Kostenblatt zum Preis",
          "absaetze": [
            "Ein Reiseveranstalter bucht Hotel, Transport, Führung und Versicherung ein. Der Preis muss die Summe der Kosten übersteigen. Typischerweise plant ein Reiseveranstalter eine Gewinnmarge von 15 bis 20 Prozent.",
            "Besonderheit des Tourismus: Manche Kosten sind fix (der Bus kostet gleich, ob 30 oder 50 Personen fahren), andere variabel (Mahlzeiten, Guide-Honorare). Will man Auslastung kalkulieren, muss man beide trennen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Reise kostet brutto: Hotel 40 Euro pro Person/Nacht (3 Nächte), Flug 150 Euro, Versicherung 30 Euro, Guide 200 Euro (auf 20 Personen verteilt). Wie hoch ist die Summe? Mit einer Marge von 20 Prozent, was kostet die Reise?",
          "hinweis": "Hotel 40 mal 3, Flug pauschal 150, Versicherung 30, Guide pauschal. Addiere. Dann: plus 20 Prozent.",
          "felder": [
            {
              "label": "Kosten pro Person",
              "einheit": "Euro",
              "loesung": 310,
              "tol": 0
            },
            {
              "label": "Verkaufspreis mit 20% Marge",
              "einheit": "Euro",
              "loesung": 372,
              "tol": 0
            }
          ],
          "erklaerung": "Hotel 40 mal 3 = 120; Flug 150; Versicherung 30; Guide 200 : 20 = 10; Summe 310 Euro pro Person. Mit 20 % Marge (Aufschlag): 310 mal 1,2 = 372 Euro. Das ist der Pauschalpreis für die Reise."
        },
        {
          "typ": "rechnen",
          "frage": "Jetzt ein anderes Szenario: Ein Hotel bekommt 50 Buchungen à 100 Euro (5.000 Euro). Die fixen Kosten für den Betrieb (Personal, Miete) sind 2.000 Euro monatlich. Die variablen Kosten pro Gast (Essen, Reinigung, Bettwäsche) sind 40 Euro. Wie groß ist der Gewinn nach einem Monat, wenn alle 50 Zimmer belegt sind?",
          "hinweis": "Umsatz 5.000; fix Kosten 2.000; variabel 50 mal 40.",
          "felder": [
            {
              "label": "Einnahmen",
              "einheit": "Euro",
              "loesung": 5000,
              "tol": 0
            },
            {
              "label": "Fixkosten",
              "einheit": "Euro",
              "loesung": 2000,
              "tol": 0
            },
            {
              "label": "Variablekosten",
              "einheit": "Euro",
              "loesung": 2000,
              "tol": 0
            },
            {
              "label": "Gewinn",
              "einheit": "Euro",
              "loesung": 1000,
              "tol": 0
            }
          ],
          "erklaerung": "Einnahmen: 50 mal 100 = 5.000 Euro; Fixkosten: 2.000 Euro; Variablekosten: 50 mal 40 = 2.000 Euro; Gewinn = 5.000 - 2.000 - 2.000 = 1.000 Euro. Wenn nur 30 Zimmer belegt sind, sinkt der Gewinn auf 30 mal 100 - 2.000 - 30 mal 40 = 3.000 - 2.000 - 1.200 = -200 Euro (Verlust)."
        },
        {
          "typ": "wahl",
          "frage": "Ein Reiseveranstalter senkt die Marge. Ist das ein Fehler?",
          "optionen": [
            {
              "t": "Ja: Mit sinkender Marge bleibt weniger für Marketing, Reserve und Gewinn. Dann ist das Geschäftsmodell in Gefahr.",
              "ok": true
            },
            {
              "t": "Nein, niedrigere Preise sind immer besser.",
              "ok": false,
              "warum": "Nicht für den Veranstalter; die Marge ist sein Polster."
            },
            {
              "t": "Ja, aber nur wegen Konkurrenz.",
              "ok": false,
              "warum": "Das kann der Grund sein, ist aber mittelfristig nicht tragbar."
            },
            {
              "t": "Nein, Marge ist ein Marketingtrick.",
              "ok": false,
              "warum": "Marge ist der Unterschied zwischen Kosten und Verkaufspreis – wirtschaftlich notwendig."
            }
          ],
          "erklaerung": "Eine sinkende Marge drückt auf die Rentabilität, zwingt zu weniger Qualität oder führt zu Insolvenz. Veranstalter geraten unter Druck, wenn große Online-Plattformen die Preise drücken."
        }
      ]
    },
    {
      "id": "To3",
      "titel": "Zielgruppe segmentieren und ansprechen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Freyer, Zielgruppensegmentierung im Tourismus; Daten konstruiert",
      "lernziel": "Zielgruppen definieren und mit Daten arbeiten.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Eine Destination für alle ist für niemanden da",
          "absaetze": [
            "Eine DMO definiert Zielgruppen nach: Alter, Einkommen, Hobby/Interesse, Reisedauer, Budget. Ein Beispiel: Pärchen 25–35 Jahre, Einkommen 2.500–3.500 Euro, Interesse Wandern und Kulinarik, 10–14 Tage, Budget 2.000–3.000 Euro. Eine andere: Familien mit Kindern, 1–2 Wochen, Budget 2.000 Euro total.",
            "Für jede Gruppe werden Angebote (Wanderrouten mit Hütten-Übernachtung vs. Kinderhotels) und Marketingkanäle (Fachzeitschrift vs. Facebook) anders gewählt. Erfolg entsteht durch Passgenauigkeit."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Region möchte Pärchen zwischen 25 und 40 Jahren ansprechen. Die Bevölkerung in dieser Altersgruppe ist 150.000 (Destatis). 70 Prozent sind als Pärchen verreist (Daten einer Befragung). 15 Prozent davon interessieren sich für Aktiv-Urlaub. Von diesen haben 40 Prozent genug Einkommen für teurere Angebote. Wie viele Personen sind das (als Paare gezählt)?",
          "hinweis": "150.000 mal 0,7 (Pärchen) mal 0,15 (Aktiv) mal 0,4 (Budget). Teile durch 2 für Paaranzahl.",
          "felder": [
            {
              "label": "Zielpersonen",
              "einheit": "Personen",
              "loesung": 6300,
              "tol": 0
            },
            {
              "label": "Zielpaare",
              "einheit": "Paare",
              "loesung": 3150,
              "tol": 0
            }
          ],
          "erklaerung": "150.000 mal 0,7 = 105.000 Personen, die als Paar verreisen. 105.000 mal 0,15 = 15.750 mit Aktiv-Interesse. 15.750 mal 0,4 = 6.300 mit Budget. Das sind 6.300 Personen oder 3.150 Paare. Eine kleine Zielgruppe, aber präzise."
        },
        {
          "typ": "rechnen",
          "frage": "Jetzt zu Marketing: Eine Anzeige in einem Wandermagazin kostet 5.000 Euro und erreicht 50.000 Leser. Wie viele dieser Leser sind aus der definierten Zielgruppe (3.150 Zielpaare), wenn die Leserschaft der Region zu 2 Prozent ähnlich segmentiert ist?",
          "hinweis": "50.000 Leser mal 0,02 Zielgruppen-Anteil (Schätzung).",
          "felder": [
            {
              "label": "Erreichte Zielgruppe",
              "einheit": "Personen",
              "loesung": 1000,
              "tol": 100
            }
          ],
          "erklaerung": "50.000 mal 0,02 = 1.000 Zielgruppen-Personen erreicht (500 Paare von 3.150 Zielpaaren). Das ist noch kein Bucher; es sind nur Kontakte. Der ROI hängt davon ab, wie viele buchen. 2 Prozent Conversion wären 20 Paare, 4 Prozent Conversion 40 Paare. Bei 2 Buchungen je Paar ein Gewinn von 2.000 Euro pro Paar = 40.000 bis 80.000 Euro bei 4 Prozent Conversion – der Anzeige lohnt sich."
        },
        {
          "typ": "wahl",
          "frage": "Eine kleine Destination hat begrenzte Marketing-Mittel. Sollte sie mehrere Zielgruppen ansprechen oder auf eine Nische fokussieren?",
          "optionen": [
            {
              "t": "Mit kleinem Budget: auf eine Nische fokussieren und das gut machen, nicht viel Geld auf viele Gruppen verteilen.",
              "ok": true
            },
            {
              "t": "Mehrere Gruppen sind sicherer.",
              "ok": false,
              "warum": "Mit kleinem Budget ist Fokus sicherer; Ressourcen-Streuung führt zu keinem Erfolg."
            },
            {
              "t": "Eine Nische ist elitär.",
              "ok": false,
              "warum": "Nischenfokus ist wirtschaftlich, nicht elitär. Jeder Gast wird gut bedient."
            },
            {
              "t": "Es kommt auf die Jahreszeit an.",
              "ok": false,
              "warum": "Saisonen sind ein eigenes Problem; Zielgruppen-Fokus ist das andere."
            }
          ],
          "erklaerung": "Mit kleinem Budget entsteht Erfolg durch hohe Konzentration auf eine Zielgruppe und Authentizität, nicht durch breite Streuung."
        }
      ]
    },
    {
      "id": "To4",
      "titel": "Nachhaltig wirtschaften (zäh)",
      "dauer": "ca. 25 Min.",
      "quelle": "nach allgemeiner Managementlehre und UNESCO-Definition Nachhaltigkeit; Fallstudien selbst formuliert",
      "lernziel": "Zielkonflikte zwischen Besucherzahl, Naturschutz und Rentabilität erkennen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Tourismus zerstört, was er liebt",
          "absaetze": [
            "Ein Beispiel: Ein Wandergebiet wird berühmt, die Besucherzahl steigt, Wege erosionieren, Pflanzen werden zertrampelt, Ruhezonen für Tiere verschwinden. Die DMO möchte mehr Besucher (Umsatz), die Umwelt verträgt weniger. Das ist der Zielkonflikt.",
            "Nachhaltige Strategien: Lenkung der Besucher (Markierte Wege, nicht überall erlaubt), Besucherlimit (Pro Tag max. 500 Wanderer), Regeln (Keine Hunde in der Brut-Saison), ökologische Betriebsweise in Hotels (Öko-Strom, weniger Abfall), Partizipation der Gemeinde (Einnahmen verteilen)."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Massnahme ist fuer wen rentabel?",
          "kategorien": [
            "Kurzfristig rentabel",
            "Langfristig rentabel, aber kurzfristig kostspielig"
          ],
          "items": [
            {
              "t": "Besucherlimit senken",
              "k": 1
            },
            {
              "t": "Mehr Bustouren für Massentourismus",
              "k": 0
            },
            {
              "t": "Öko-Zertifikat für Hotels erwerben",
              "k": 1
            },
            {
              "t": "Keine Restaurierung von Wegen, um Kosten zu sparen",
              "k": 0
            },
            {
              "t": "Partizipation: Gemeindeführung bei Einnahmeverteilung",
              "k": 1
            }
          ],
          "hinweis": "Nachhaltige Massnahmen kosten kurzfristig, zahlen sich aber langfristig aus durch Reputation, höhere Preise und stabile Ressourcen.",
          "erklaerung": "Nachhaltige Massnahmen sind Investitionen."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Destination hat 100.000 Jahresbesucher. Der Gewinn pro Besucher liegt bei 5 Euro. Total 500.000 Euro. Jetzt plant man ein Nachhaltigkeitszertifikat, das den Gewinn kurzfristig um 20 Prozent senkt (100.000 Euro), aber die Besucherzahl stabilisiert (statt Rückgang um 30 Prozent ohne Massnahme). Wie viele Besucher hätte die Destination in 3 Jahren ohne und mit Massnahme, wenn die Besucherzahl pro Jahr um 30 Prozent sinkt ohne Zertifikat und konstant bleibt mit?",
          "hinweis": "Ohne: 100.000 mal (1 - 0,3)^3. Mit: 100.000.",
          "felder": [
            {
              "label": "Besucher im 3. Jahr ohne Nachhaltigkeitsmassnahme",
              "einheit": "Personen",
              "loesung": 34300,
              "tol": 100
            },
            {
              "label": "Besucher im 3. Jahr mit Massnahme",
              "einheit": "Personen",
              "loesung": 100000,
              "tol": 0
            }
          ],
          "erklaerung": "Ohne Massnahme: Jahr 1: 100.000 mal 0,7 = 70.000; Jahr 2: 70.000 mal 0,7 = 49.000; Jahr 3: 49.000 mal 0,7 = 34.300. Mit Massnahme: stabil 100.000. Der Gewinn mit Massnahme nach 3 Jahren: (100.000 mal 5 - 100.000) mal 3 = 1.200.000 Euro. Ohne: (100.000 mal 5 - 0 Zertifikat) mal 1 + (70.000 mal 5) mal 1 + (49.000 mal 5) mal 1 = 500.000 + 350.000 + 245.000 = 1.095.000 Euro. Die Massnahme bringt in 3 Jahren 105.000 Euro mehr Gewinn."
        },
        {
          "typ": "wahl",
          "frage": "Eine kleine DMO sagt, Nachhaltigkeit sei zu teuer. Warum ist das trotzdem falsch?",
          "optionen": [
            {
              "t": "Weil die Alternative (Degradation, Rückgang) langfristig teurer ist als die Investition in Nachhaltigkeit.",
              "ok": true
            },
            {
              "t": "Weil jeder reisen muss.",
              "ok": false,
              "warum": "Das ist nicht die Frage."
            },
            {
              "t": "Weil Tourismus nicht nachhaltig sein kann.",
              "ok": false,
              "warum": "Doch, mit Massnahmen und Lenkung."
            },
            {
              "t": "Weil das Zertifikat sowieso nie kommt.",
              "ok": false,
              "warum": "Es gibt viele Zertifikate; die Frage ist, ob sie lohnen."
            }
          ],
          "erklaerung": "Nachhaltig ist nicht teurer, wenn man die Gesamtkostenrechnung macht: Degradation führt zu Besucherrückgang, Reputation-Schaden und Konflikten mit der Gemeinde. Die Investition in Nachhaltigkeit ist ein Geschäftsmodell."
        }
      ]
    },
    {
      "id": "To5",
      "titel": "Gastlichkeit als Produkt",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Hospitality-Management, Psychologie des Service; Fallstudien selbst formuliert",
      "lernziel": "Erlebnis-Marketing: Warum Menschen für eine Erfahrung zahlen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Das Produkt ist nicht das Zimmer, sondern das Gefühl",
          "absaetze": [
            "Ein Hotel belegte Zimmer gegen 40 Euro und das gleiche Zimmer gegen 150 Euro. Der Preis-Unterschied ist nicht die Bettwäsche, sondern der Service: Personalisierung, Aufmerksamkeit, Timing, kleine Überraschungen. Eine Gastlichkeitskultur entsteht durch Details.",
            "Service-Psychologie: Ankommen, willkommen sein, wahrgenommen sein, verstanden sein, betreut werden, verabschiedet werden. In jedem Moment kann es gut oder schlecht gehen. Eine Beschwerde beim Checkin färbt den ganzen Aufenthalt grau. Eine kleine Geste am Ende wird erinnert."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welche Massnahme schafft welches Gefühl?",
          "paare": [
            {
              "links": "Der Concierge merkt sich den Namen des Gastes und die letzte Frage, die er hatte.",
              "rechts": "Wahrgenommen sein"
            },
            {
              "links": "Das Frühstück ist immer à la carte ohne Zusatzkosten.",
              "rechts": "Großzügigkeit"
            },
            {
              "links": "Das Zimmer ist buchstäblich warm geheizt, wenn der Gast eintrifft.",
              "rechts": "Aufmerksamkeit"
            },
            {
              "links": "Ein Brief im Zimmer, Hand-geschrieben, verabschiedet sich persönlich.",
              "rechts": "Erinnert werden, Kultiviertheit"
            },
            {
              "links": "Beim Checkout wird die Frage gestellt: Was hat Ihnen nicht gefallen?",
              "rechts": "Gehört werden"
            }
          ],
          "erklaerung": "Gastlichkeit ist nicht Luxus; es ist Aufmerksamkeit und Timing. Kleine Gesten kosten wenig, wirken aber wie alles."
        },
        {
          "typ": "wahl",
          "frage": "Ein Hotel mit 100 Zimmern hat 80 Prozent Auslastung. Das bedeutet 20 Leerplätze pro Nacht. Das Hotel bietet den Leerplätzen Freunden des Personals kostenlos an, um die Gastlichkeitskultur zu trainieren. Ist das wirtschaftlich klug?",
          "optionen": [
            {
              "t": "Ja: Trainieren und Routine für Service-Excellence kosten wenig und zahlen sich in höheren Preisen aus.",
              "ok": true
            },
            {
              "t": "Nein, es ist Ressourcen-Verschwendung.",
              "ok": false,
              "warum": "Es ist Training; günstiger als externe Trainer."
            },
            {
              "t": "Ja, aber nur für das Management.",
              "ok": false,
              "warum": "Service ist für jeden, und alle müssen trainiert sein."
            },
            {
              "t": "Nein, Freunde sind Lücken im Marketing.",
              "ok": false,
              "warum": "Marketing ist eine Frage; Kultur ist das andere."
            }
          ],
          "erklaerung": "Erlebnis-Wirtschaft lebt davon, dass jeder Gast das Gefühl hat, gesehen und betreut zu sein. Das trainiert man, und die niedrigen Nutzungskosten der leeren Zimmer sind der beste Ort dafür."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "To6",
      "titel": "Ein Destination-Marketing-Plan schreiben (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Hochschule Zittau/Görlitz, Bachelor Tourismusmanagement (2023). Das ist ein reines Tourismus-Studium mit den Schwerpunkten Destinationsmanagement und Hospitality. Regelstudienzeit sechs Semester, 180 Leistungspunkte, etwa 35 Stunden pro Woche.",
    "punkte": [
      "Im 1. Semester stehen Grundlagen des Tourismus (Geschichte, Marktsegmente), Betriebswirtschaft für Tourismus, Freizeitgeografie und Gastrecht und interkulturelle Kommunikation.",
      "Das Studium verbindet Theorie (Wie funktioniert der Tourismusmarkt?) mit Praxis (Praktika in Hotels, DMOs, Reisebüros).",
      "Ein Auslandssemester wird empfohlen und ist oft Teil des Plans.",
      "Typische Orte: Destination Marketing Organisationen, Hotels, Reiseveranstalter, Reisebüros, Freizeitparks, Verkehrsbetriebe.",
      "Das Fach hat rund 8.565 Studierende, etwa 75 Prozent Frauen und 15 Prozent Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Das Studium hat 180 LP, also 5.400 Stunden insgesamt; pro Semester etwa 900 Stunden oder 35 Stunden pro Woche über 26 Wochen."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Menschen brauchen Urlaub und Erlebnis – das ist der wirtschaftliche Motor.",
        "Eine stabile Nachfrage macht das Fach robust, aber auch abhängig von Konjunktur und Sicherheit."
      ],
      [
        "Wirtschaft ist verflochten mit Ethik und Ökologie.",
        "Zu viel Tourismus schädigt die Destination. Balance ist das Handwerk."
      ],
      [
        "Service ist keine Nebensache, sondern der Kern.",
        "Wer gutes Service bietet, kann höhere Preise nehmen und hat zufriedene Kunden."
      ],
      [
        "Zielgruppen-Fokus schlägt Massenbetrieb.",
        "Mit kleinen Budgets entsteht Erfolg durch hohe Konzentration und gute Ausführung."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "0",
        ",",
        "9",
        " ",
        "P",
        "r",
        "o",
        "z",
        "e",
        "n",
        "t",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "R",
        "e",
        "c",
        "h",
        "t",
        "s",
        "-",
        ",",
        " ",
        "W",
        "i",
        "r",
        "t",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "s",
        "-",
        " ",
        "u",
        "n",
        "d",
        " ",
        "S",
        "o",
        "z",
        "i",
        "a",
        "l",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "n",
        "u",
        "r",
        " ",
        "D",
        "e",
        "u",
        "t",
        "s",
        "c",
        "h",
        "e",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ")",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Destination Management Organisationen (DMOs): Vermarkter von Städten, Regionen, Ländern.",
      "Hotels und Gastronomiebetriebe: Hotelmanagement, F&B-Management, Housekeeping-Leitung.",
      "Reiseveranstalter und Reisebüros: Paketierung, Verkauf, Beratung.",
      "Nachbargebiete: Events und Veranstaltungsmanagement, Freizeitparks, Fluggesellschaften, Bahngesellschaften."
    ],
    "zahlen": [
      [
        "8.565",
        "Studierende der Tourismuswirtschaft (Wintersemester 2025/26)"
      ],
      [
        "6",
        "Semester Regelstudienzeit im Beispiel Hochschule Zittau/Görlitz"
      ],
      [
        "30",
        "Leistungspunkte pro Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung BA Tourismusmanagement, Hochschule Zittau/Görlitz (2023); Freyer, Walter, Tourismus – Einführung in die Fremdenverkehrsökonomie (2015). Statistisches Bundesamt (Studierende, Wintersemester 2025/26)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "umwelttechnik",
  "name": "Umwelttechnik",
  "farbe": "#00695c",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2L2 7v9c0 4 2 6 10 7 8-1 10-3 10-7V7l-10-5zM7 12l3 3 5-5\"/><circle cx=\"12\" cy=\"6\" r=\"1.5\"/>",
  "dozent": "Prof. Waldbronn",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Abwasser, Luft und Abfall mit Technik reinigen.",
  "arbeitsweise": {
    "titel": "Wie Umwelttechnik arbeitet",
    "absaetze": [
      "Umwelttechnik ist Ingenieurwesen mit Fokus Reinigung: Wie kläre ich Abwasser technisch? Wie filter ich Luft? Wie recycle oder deponiere ich Abfall? Im 1. Semester stehen Grundlagen: Chemie (pH, Säure-Base), Verfahrenstechnik (Destillation, Filtration), Bilanzierung (Input–Output) und die ersten biologischen Prozesse.",
      "Das Studium arbeitet mit Formeln und Messungen: Ein Klärbecken hat bestimmte Dimensionen, wie viel Schlamm fällt je Zeit an? Wie lange braucht Abbau? Das rechnet man, nicht erfunden.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "pH-Wert und Säure-Base-Reaktionen.",
      "Klärtechniken und Klärungsprozesse verstehen.",
      "Stoff- und Energiebilanzen aufstellen.",
      "Reaktionskinetik und Abbaubarkeitszeiträume rechnen (zäh).",
      "Nachhaltigkeitsbewertung von Verfahren."
    ],
    "fussnote": "Quellen: Umwelttechnik-Lehrwerke; Verfahrenstechnik-Grundlagen. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Um1",
      "titel": "pH-Wert und Puffersysteme",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Chemie-Grundlagen; Beispiele konstruiert",
      "lernziel": "pH-Wert verstehen und Säure-Base-Reaktionen in der Abwassertechnik anwenden.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Was ist pH?",
          "absaetze": [
            "pH = -lg[H+], wobei [H+] die Konzentration der Wasserstoff-Ionen ist. pH 7 ist neutral, unter 7 sauer, über 7 basisch. Ein großes Sprungfeld: pH 1 ist eine Million mal saurer als pH 7.",
            "In der Kläranlage muss der pH passen: Biologische Reinigung braucht pH 6–8. Ist das Wasser zu sauer oder basisch, muss man mit Kalk oder Säure anpassen. Puffer (wie Carbonat-System) halten pH stabil."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Abwasser hat pH 3 (Fabrik mit Säure). Wie viel mol H+ pro Liter ist das ungefähr? (Faustregel: pH n ≈ 10^(-n) mol/L). Um pH 7 zu erreichen, wie viel mol NaOH brauchen wir je Liter?",
          "hinweis": "pH 3 = 10^(-3) = 0,001 mol/L H+. Um zu pH 7 (10^(-7) mol/L) zu kommen, musst du 10^(-3) - 10^(-7) ≈ 0,001 mol H+ neutralisieren. Je 1 Mol H+ brauchst du 1 Mol OH-.",
          "felder": [
            {
              "label": "[H+] bei pH 3 (mol/L)",
              "einheit": "mol/L",
              "loesung": 0.001,
              "tol": 0
            },
            {
              "label": "NaOH zur Neutralisierung auf pH 7 (mol/L)",
              "einheit": "mol/L",
              "loesung": 0.001,
              "tol": 0
            }
          ],
          "erklaerung": "pH 3 = 10^(-3) mol/L. Um auf pH 7 zu kommen: 0,001 mol NaOH je Liter. Der Rest der Differenz (10^(-7)) ist klein."
        }
      ]
    },
    {
      "id": "Um2",
      "titel": "Klärung und Sedimentation",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Klärtechnik-Grundlagen; Rechnungen konstruiert",
      "lernziel": "Abwasser in Klärbecken mechanisch und biologisch reinigen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Drei Stufen im Becken",
          "absaetze": [
            "Mechanisch: Siebe filtern Grobes, Sandfänger lassen Sand sinken, Setzbecken lassen Schlamm sedimentieren.",
            "Biologisch: Mikroorganismen bauen gelöste organische Stoffe ab. Belüftete Becken (Belebtschlamm-Verfahren) mit Luft sind schneller, Faulräume anaerob langsamer.",
            "Chemisch (Zusatz): Flockung mit Aluminiumsulfat hilft, Feinstanteile zu fällen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Setzbecken ist 100 m lang, 10 m breit, 2 m tief. Abwasser-Zustrom: 100 m³/Tag. Wie lange bleibt das Wasser durchschnittlich im Becken (Verweilzeit, in Stunden)?",
          "hinweis": "Volumen = 100 × 10 × 2 = 2000 m³. Zeit = Volumen : Durchsatz.",
          "felder": [
            {
              "label": "Verweilzeit (Stunden)",
              "einheit": "Stunden",
              "loesung": 480,
              "tol": 0
            }
          ],
          "erklaerung": "2000 m³ : (100 m³/Tag) = 20 Tage. Bei Durchsatz 100 m³/Tag = 100/24 m³/h: 2000 : (100/24) = 480 Stunden."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist Belüftung in biologischen Becken wichtig?",
          "optionen": [
            {
              "t": "Weil aerobe Bakterien Sauerstoff zur Atmung brauchen und damit organische Stoffe schneller abbauen als unter anaeroben Bedingungen.",
              "ok": true
            },
            {
              "t": "Weil Luft den Schlamm lockert.",
              "ok": false,
              "warum": "Mechanisch ja, biologisch ist Sauerstoff zentral."
            },
            {
              "t": "Weil ohne Luft der Gestank unerträglich wäre.",
              "ok": false,
              "warum": "Nicht ganz: Der biologische Grund ist der Abbau."
            },
            {
              "t": "Weil aerobe Abbau energieintensiv ist.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil aerobe Bakterien Sauerstoff zur Atmung brauchen und damit organische Stoffe schneller abbauen als unter anaeroben Bedingungen."
            }
          ],
          "erklaerung": "Aerobe Mikroben atmen Sauerstoff und verbrauchen Substrate schneller. Anaerob geht es, braucht aber länger."
        }
      ]
    },
    {
      "id": "Um3",
      "titel": "Stoff- und Energiebilanz eines Verfahrens",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Verfahrenstechnik-Prinzipien; Daten konstruiert",
      "lernziel": "Input und Output eines Reinigungsprozesses bilanzieren und Effizienz berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Was reinigt, was kostet",
          "absaetze": [
            "Jeder Reinigungsprozess hat Input (Rohstoff, Energie, Chemikalien) und Output (geklärtes Wasser, Schlamm, Gase). Eine Bilanz zeigt: Für 1 m³ Abwasser verbrauche ich X Kilowattstunden Strom und Y kg Flockungsmittel, und ich erzeuge Z kg Schlamm, der gelagert werden muss.",
            "Effizienz ist: Reduzierung des Zielstoffs geteilt durch Energieaufwand. Je höher dieser Quotient, umso besser."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Kläranlage behandelt 1000 m³ Abwasser/Tag. Belüftung kostet 500 kWh/Tag, chemische Zusätze 200 kg á 5 Euro/kg = 1000 Euro. Schlamm-Entsorgung 100 kg/Tag × 50 Euro/t = 5 Euro/Tag, rund 1.825 Euro/Jahr. Wie hoch ist der Betriebskostenanteil Belüftung je m³?",
          "hinweis": "500 kWh : 1000 m³ = 0,5 kWh/m³. Strom kostet etwa 20 Cent/kWh: 0,1 Euro/m³.",
          "felder": [
            {
              "label": "Belüftungs-Betriebskosten je m³ (€/m³)",
              "einheit": "€/m³",
              "loesung": 0.1,
              "tol": 0.01
            }
          ],
          "erklaerung": "500 kWh/Tag ÷ 1000 m³/Tag = 0,5 kWh/m³. Bei 20 Cent/kWh = 10 Cent/m³."
        },
        {
          "typ": "rechnen",
          "frage": "Rohwasser hat 300 mg/L Chlorid. Nach Umkehr-Osmose: 50 mg/L. Wirkungsgrad der Aufreinigung?",
          "hinweis": "Reduzierung: 300 - 50 = 250 mg/L entfernt. Wirkungsgrad = 250 : 300.",
          "felder": [
            {
              "label": "Reduzierung (mg/L)",
              "einheit": "mg/L",
              "loesung": 250,
              "tol": 0
            },
            {
              "label": "Wirkungsgrad (%)",
              "einheit": "%",
              "loesung": 83.3,
              "tol": 0.1
            }
          ],
          "erklaerung": "250 : 300 ≈ 83 %. Das ist gut für eine erste Stufe."
        }
      ]
    },
    {
      "id": "Um4",
      "titel": "Reaktionskinetik und Halbwertszeiten in der Klärtechnik",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Reaktionskinetik-Modellen (Station 4 anspruchsvoll).",
      "lernziel": "Abbaugeschwindigkeit von Schadstoffen modellieren und Behandlungszeiten prognostizieren.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Abbau-Kurve",
          "absaetze": [
            "Ein Schadstoff (Kohlenstoff, Nitrat) wird mit einer Rate abgebaut, die oft exponentiell ist (1. Ordnung) oder linear (0. Ordnung). Mit der Rate kann man vorhersagen: Nach wie viel Zeit ist 50 % weg? 90 %? Davon hängt die Becken-Größe ab.",
            "Halbwertszeit (Verweilzeit zum Halbabbau) ist konstant bei 1. Ordnung. Bei einer Reaktion nullter Ordnung ist die Abbaurate konstant, die Halbwertszeit hängt dort von der Ausgangsmenge ab – eine andere Mathematik."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Stoff hat Abbau-Rate k = 0,1 pro Tag (1. Ordnung, N(t) = N0 × e^(-k×t)). Halbwertszeit = ln(2)/k = 0,693/0,1 ≈ 7 Tage. Verweilzeit im Becken: 10 Tage. Wie viel Prozent ist nach 10 Tagen abgebaut?",
          "hinweis": "N(10) = N0 × e^(-0,1 × 10) = N0 × e^(-1) ≈ N0 × 0,368. Rest 36,8 %. Abgebaut 63,2 %.",
          "felder": [
            {
              "label": "Rest-Menge (% von N0)",
              "einheit": "%",
              "loesung": 36.8,
              "tol": 0.1
            },
            {
              "label": "Abbau-Menge (%)",
              "einheit": "%",
              "loesung": 63.2,
              "tol": 0.1
            }
          ],
          "erklaerung": "e^(-1) ≈ 0,368. Nach 10 Tagen bei k=0,1 ist noch gut ein Drittel da."
        }
      ]
    },
    {
      "id": "Um5",
      "titel": "Nachhaltigkeitsbewertung von Verfahren",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Lebenszyklusanalyse-Prinzipien; Fälle konstruiert",
      "lernziel": "Verschiedene Reinigungsverfahren nach Umweltkosten vergleichen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Nicht nur am Ende zählen",
          "absaetze": [
            "Ein Verfahren mag viel Abfall reinigen, kostet aber Energie in der Herstellung (Chemikalien, Membranen). Ein anderes braucht viel Strom im Betrieb. Nachhaltig ist das Verfahren mit dem geringsten Fußabdruck über den ganzen Lebenszyklus.",
            "Dazu zählt: Rohstoffabbau, Transport, Betrieb (Strom, Wasser, Chemikalien), Entsorgung von Abfällen und Altgeräten."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was gehört zur Lebenszyklusanalyse, was ist außer Scope?",
          "kategorien": [
            "Gehört dazu",
            "Nicht im Fokus"
          ],
          "items": [
            {
              "t": "Strom-Verbrauch in der Betriebsphase",
              "k": 0
            },
            {
              "t": "Rohstoffe für Membranen oder Filter",
              "k": 0
            },
            {
              "t": "Lagerung und Transport zum Ort",
              "k": 0
            },
            {
              "t": "Reparatur, falls etwas bricht",
              "k": 0
            },
            {
              "t": "Reparaturkosten in Monatsbudget planen",
              "k": 1
            },
            {
              "t": "Finale Entsorgung oder Recycling",
              "k": 0
            }
          ],
          "hinweis": "LCA umfasst Material, Betrieb, Entsorgung. Betriebswirtschaft (Budget) ist nicht Teil.",
          "erklaerung": "Frage: Was ist Umwelt-bezogen, was wirtschaftlich?"
        },
        {
          "typ": "wahl",
          "frage": "Warum ist die Betriebsphase oft der Hotspot (größter Anteil) in der Lebenszyklusanalyse?",
          "optionen": [
            {
              "t": "Weil die Betriebsdauer oft 20–30 Jahre ist, und täglich Strom/Wasser/Chemikalien konsumiert werden, was über Jahre viel summiert.",
              "ok": true
            },
            {
              "t": "Weil Hersteller böse sind und Verschwendung planen.",
              "ok": false,
              "warum": "Nicht böse, aber Langzeit hat große Summen."
            },
            {
              "t": "Weil Rohstoffe teuer sind.",
              "ok": false,
              "warum": "Nicht ganz: Betrieb läuft lange."
            },
            {
              "t": "Weil Entsorgung am meisten kostet.",
              "ok": false,
              "warum": "Oft nein; Betrieb dominiert Zeit-Dimension."
            }
          ],
          "erklaerung": "20 Jahre × 365 Tage × 24 Stunden: Summe über Zeit ist meist groß."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Um6",
      "titel": "Advanced Oxidation Processes (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Universität, Bachelor Umwelttechnik (2025). Das Programm verbindet Verfahrenstechnik, Chemie und Betriebswirtschaft; Studienbeginn im Wintersemester.",
    "punkte": [
      "Im 1. Semester stehen: Mathematik und Physik (5 LP), Chemie I (5 LP, Säure-Base, Stöchiometrie), Verfahrenstechnik I (5 LP, Bilanzierung, Trennung), Einführung Umwelttechnik (4 LP). Summe: 19 LP.",
      "Praktika mit realen Laboranlagen (Filtration, Destillation, pH-Messung) sind Teil.",
      "Im 2.–6. Semester: Spezialverfahren (Umkehr-Osmose, Ionentausch), Biologische Verfahren, Abfallwirtschaft, Verfahrensoptimierung. Regelstudienzeit: 6 Semester.",
      "Praktika in Kläranlagen sind üblich.",
      "Das Fach hat rund 5.766 Studierende, etwa 41 % Frauen und 22 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. 19 LP im 1. Semester = 570 Stunden, je Woche etwa 14 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Bilanzdenken ist wichtig: Input–Output.",
        "Viele Anfänger denken noch linear. Umwelttechnik braucht System-Blick."
      ],
      [
        "Chemie-Formeln und Stöchiometrie brauchen Sicherheit.",
        "Viele Aufgaben hängen an richtiger Bilanzierung."
      ],
      [
        "Betriebsrealität widerspricht der Idealwelt.",
        "Im Labor laufen Verfahren glatt. In Anlagen: Ausfallzeiten, Verschleiß, Schadstoffmischungen."
      ],
      [
        "Verfahrensauswahl ist nie eindeutig.",
        "Verschiedene Techniken haben Vor- und Nachteile. Es gibt oft keine optimale Lösung, nur Kompromisse."
      ],
      [
        "Abbruch: Schätzung Technik 15–20 %.",
        "DZHW schätzt für Ingenieur-Bachelor 15–20 % ohne Abschluss (Absolventenjahrgang 2020)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Klär- und Wasserwerke, Abfallwirtschaftsbetriebe, Industrielle Umweltschutzbüros, Behörden, Beratung, Forschung.",
      "Klär-Betriebsleiter, Verfahrensingenieur in der Industrie, Umwelt-Auditor.",
      "Stellen- und Gehaltszahlen nur für breite Ingenieur-Gruppen."
    ],
    "zahlen": [
      [
        "5.766",
        "Studierende der Umwelttechnik (Wintersemester 2025/26)"
      ],
      [
        "19",
        "Leistungspunkte im 1. Semester"
      ],
      [
        "6",
        "Semester Regelstudienzeit"
      ]
    ],
    "zahlenQuelle": "Quellen: Umwelttechnik-Lehrwerke; Verfahrenstechnik-Grundlagen; Statistisches Bundesamt (Studierende); DZHW Brief 05/2022 (Abbruch)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "verfahrenstechnik",
  "name": "Verfahrenstechnik",
  "farbe": "#6b7f52",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<circle cx=\"8\" cy=\"10\" r=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><circle cx=\"16\" cy=\"10\" r=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><path d=\"M11 10h2\"/><path d=\"M8 7V4h8v3\"/><path d=\"M8 13v3h8v-3\"/>",
  "dozent": "Prof. Dr. Karl Schwister",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Zahlenbeispiele konstruiert, Werte nachgerechnet.",
  "kurz": "Rohstoffe in Produkte umwandeln: Chemie im großen Maßstab.",
  "arbeitsweise": {
    "titel": "Wie Verfahrenstechnik arbeitet",
    "absaetze": [
      "Verfahrenstechnik verbindet Chemie mit Mechanik und Thermodynamik: Wie destilliert man Öl in Fraktionen? Wie kristallisiert man Salz? Wie gärt Zucker zu Ethanol? Im Studium rechnet man Stoff- und Energiebilanzen, Reaktionskinetik, Trennprozesse und Wirtschaftlichkeit. Die Projekte reichen von Labor-Synthese bis zur Fabrik-Auslegung.",
      "Die Aufgaben dieser Seite zeigen Stoff- und Energiebilanzen, Reaktionsgrad, Destillation und Ausbeute-Berechnung.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Stoff- und Energiebilanzen: Was rein, was raus?",
      "Reaktionskinetik: Wie schnell verläuft eine Reaktion?",
      "Destillation und Trennprozesse: Flüssig und Dampf trennen.",
      "Ausbeute und Effizienz: Wie viel Produkt bekomme ich wirklich?",
      "Reaktoren auslegen: Rührkessel, Rohrbündel, Festbett."
    ],
    "fussnote": "Quellen: Studienordnung Bachelor Verfahrenstechnik und Naturstofftechnik, TU Dresden (2026); Schwister & Leven, Verfahrenstechnik für Ingenieure (Hanser, 2. Aufl. 2014), Kap. 1–5 (Grundlagen, Stoff- und Energiebilanzen, Reaktionen); Rasnake & Schatz, Chemical Reaction Engineering. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Vf1",
      "titel": "Stoff- und Energiebilanzen: Was rein, was raus?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Schwister & Leven, Verfahrenstechnik für Ingenieure, Kap. 2 (Stoff- und Energiebilanzen); Zahlen konstruiert",
      "lernziel": "Verstehen, wie Massen und Energien in Prozessen erhalten bleiben.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Konservation: Was rein, das muss raus",
          "absaetze": [
            "Ein Verfahren hat Ein- und Ausgänge: Input (Rohstoffe, Wärme, Wasser), Output (Produkt, Nebenprodukte, Abwasser, Abluft). Die Stoff-Bilanz sagt: Summe rein = Summe raus (Massenerhaltung). Die Energie-Bilanz sagt: Wärmezufuhr + Reaktionswärme = Wärmeabfuhr + Arbeit. Damit rechnet man den Gesamtprozess durch: Wie viel Rohstoff brauche ich für 1 kg Produkt? Wie viel Wasser? Wie viel Wärme?",
            "Eine Destillations-Kolonne bei Erdöl: Rohöl rein (unten, am Kolonnenfuß), leichte Fraktionen (Benzin, Diesel) raus (oben), schwere Fraktionen (Heizöl, Bitumen) raus (unten). Die Bilanz: Rohöl rein = leicht raus + schwer raus (Masse). Dampf rein (Wärme) = Verdampfung + Kondensation (Energie)."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Zucker-Fermentation: 100 kg Zuckerlösung (10 % Zucker, 90 % Wasser) mit Hefe wird zu Ethanol fermentiert. Ausbeute: 100 kg Input → 5,1 kg Ethanol + 90 kg Wasser + CO₂ (die Hefe wird vernachlässigt). Wie groß ist die Summe Output ohne das Gas? Wie viel CO₂ wird frei?",
          "hinweis": "Input = 100 kg. Output (fest/flüssig) = 5,1 + 90 = 95,1 kg. CO₂ ist ein Gas und steht nicht in dieser Summe, aber: Zucker C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂ (Molmasse: 180 → 92 + 88 kg). Von 10 kg Zucker: 92 : 180 · 10 ≈ 5,1 kg Ethanol, 88 : 180 · 10 ≈ 4,9 kg CO₂.",
          "felder": [
            {
              "label": "Output fest/flüssig",
              "einheit": "kg",
              "loesung": 95.1,
              "tol": 0.2
            },
            {
              "label": "CO₂ aus 10 kg Zucker",
              "einheit": "kg",
              "loesung": 4.9,
              "tol": 0.2
            }
          ],
          "erklaerung": "Stoff-Bilanz: 100 kg Input = 5,1 kg Ethanol + 90 kg Wasser + 4,9 kg CO₂. Ohne das entweichende Gas bleiben 95,1 kg fest/flüssig; die fehlenden 4,9 kg sind das CO₂. So geht keine Masse verloren."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Eindampfungs-Anlage: 1000 L Salzlösung (5 % NaCl, Dichte 1,03 g/mL) wird erhitzt. Wasser verdunstet, Salz bleibt. 60 % des Wassers werden verdampft (als Dampf raus). Wie viel Salz bleibt?",
          "hinweis": "Input: 1000 L · 1,03 g/mL = 1030 kg. Davon 5 % Salz = 51,5 kg. Wasser = 1030 − 51,5 = 978,5 kg; 60 % davon = 587 kg Dampf. Salz bleibt = 51,5 kg (Salz verdampft nicht).",
          "felder": [
            {
              "label": "Salzlösung Input",
              "einheit": "kg",
              "loesung": 1030,
              "tol": 0
            },
            {
              "label": "Salz im Input",
              "einheit": "kg",
              "loesung": 51.5,
              "tol": 0.5
            },
            {
              "label": "Wasser verdampft",
              "einheit": "kg",
              "loesung": 587.1,
              "tol": 0.5
            },
            {
              "label": "Salz im Output",
              "einheit": "kg",
              "loesung": 51.5,
              "tol": 0.5
            }
          ],
          "erklaerung": "5 % von 1030 kg = 51,5 kg Salz rein. Wasser: 1030 − 51,5 = 978,5 kg. 60 % davon = 587 kg verdampft, 391,5 kg Wasser bleibt. Output: 51,5 kg Salz + 391,5 kg Wasser = 443 kg Salzlösung (konzentrierter). Bilanz: 1030 kg (rein) = 587 kg Dampf (raus) + 443 kg Salzlösung (raus) ✓."
        },
        {
          "typ": "wahl",
          "frage": "Warum trennt man Salz und Wasser meist durch Verdampfen und nicht einfach durch Einfrieren?",
          "optionen": [
            {
              "t": "Weil beim Einfrieren nur ein Teil des Wassers als Eis ausfällt; das Salz reichert sich in der Restlösung an. So bekommt man nicht das trockene Salz. Verdampfung trennt Salz (fest) von Wasser (Dampf).",
              "ok": true
            },
            {
              "t": "Weil Einfrieren zu teuer ist.",
              "ok": false,
              "warum": "Das ist ein Grund, aber nicht der hauptsächliche."
            },
            {
              "t": "Weil Salz-Kristalle bei Gefrieren zerfallen.",
              "ok": false,
              "warum": "Nein, das ist nicht physikalisch."
            },
            {
              "t": "Weil Salz bei jeder Temperatur flüssig bleibt.",
              "ok": false,
              "warum": "Nein: Salz ist ein Feststoff; es löst sich im Wasser und kann auskristallisieren."
            }
          ],
          "erklaerung": "Das ist die Gefrierpunkt-Erniedrigung. Salzlösung gefriert später als reines Wasser. Eine 5 % Salzlösung gefriert bei etwa −0,3°C, nicht 0°C. Wenn man auf −10°C abkühlt, gefriert Wasser zu Eis, aber die Salzlösung konzentriert sich in der Restflüssigkeit (eutectic point). Eine echte Trennung braucht Verdampfung oder Kristallisation durch andere Mittel (z. B. Sprühen, Kühlen unter eutectic)."
        }
      ]
    },
    {
      "id": "Vf2",
      "titel": "Reaktionskinetik: Wie schnell verläuft eine Reaktion?",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Schwister & Leven, Verfahrenstechnik, Kap. 3 (Reaktionskinetik); Zahlen konstruiert",
      "lernziel": "Verstehen, wie Temperatur und Konzentration die Reaktionsgeschwindigkeit beeinflussen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Reaktionsgeschwindigkeit steigt mit Temperatur und Konzentration",
          "absaetze": [
            "Eine Reaktionsrate r ist oft proportional zur Konzentration: r = k · c oder r = k · c² (je nach Reaktionsordnung). Die Geschwindigkeitskonstante k steigt exponentiell mit Temperatur nach Arrhenius: k = A · e^(−E_a : RT). Kleine Temperatur-Erhöhung → große Steigerung der Reaktionsgeschwindigkeit. Eine Faustregel: Jedes 10°C erhöhen die Reaktionsgeschwindigkeit um Faktor 2–4 (Temperaturkoeffizient Q10).",
            "In einem Reaktor muss man die Verweilzeit (wie lange der Stoff im Reaktor bleibt) so anpassen, dass die Reaktion vollständig verläuft. Bei niedrigen Temperaturen braucht man lange Verweilzeit oder einen großen Reaktor; bei hohen Temperaturen geht es schneller, kostet aber mehr Wärmeenergie."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Reaktion 1. Ordnung: c(t) = c₀ · e^(−k·t). c₀ = 100 mol/m³ (Anfangskonzentration), k = 0,1 h⁻¹ (Geschwindigkeitskonstante). Wie lange dauert es, bis c = 50 mol/m³ (Halbwertszeit)?",
          "hinweis": "50 = 100 · e^(−0,1 · t). 0,5 = e^(−0,1 · t). ln(0,5) = −0,1 · t. t = −ln(0,5) : 0,1 = ln(2) : 0,1 ≈ 0,693 : 0,1.",
          "felder": [
            {
              "label": "Halbwertszeit",
              "einheit": "h",
              "loesung": 6.93,
              "tol": 0.1
            }
          ],
          "erklaerung": "ln(0,5) = −0,693. t = 0,693 : 0,1 = 6,93 h. Eine Reaktion 1. Ordnung hat konstante Halbwertszeit: Alle 7 h halbiert sich die Konzentration, unabhängig davon, bei welcher Konzentration man anfängt."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Reaktion mit Arrhenius-Konstante A = 10^12 1/h und Aktivierungsenergie E_a = 50 kJ/mol. Geschwindigkeitskonstante k bei 20°C und bei 30°C? R = 8,314 J/(mol·K) = 0,008314 kJ/(mol·K). T₁ = 293 K, T₂ = 303 K.",
          "hinweis": "k = A · e^(−E_a : (R·T)). k₁ = 10^12 · e^(−50 : (0,008314 · 293)). k₂ = 10^12 · e^(−50 : (0,008314 · 303)). Verhältnis k₂ : k₁.",
          "felder": [
            {
              "label": "k bei 20°C",
              "einheit": "1/h",
              "loesung": 1219,
              "tol": 10
            },
            {
              "label": "k bei 30°C",
              "einheit": "1/h",
              "loesung": 2399,
              "tol": 10
            },
            {
              "label": "Faktor für 10 K",
              "einheit": "−",
              "loesung": 1.97,
              "tol": 0.05
            }
          ],
          "erklaerung": "k₁ = 10^12 · e^(−50 : (0,008314 · 293)) = 10^12 · e^(−20,5) ≈ 1,2 · 10³ 1/h. k₂ = 10^12 · e^(−50 : (0,008314 · 303)) ≈ 2,4 · 10³ 1/h. Der Faktor für 10 K Temperaturerhöhung ist etwa 2 (Faustregel: 2 bis 3 pro 10 K, die RGT-Regel)."
        },
        {
          "typ": "wahl",
          "frage": "Warum kann man nicht einfach die Temperatur auf 100°C erhöhen, um alles schneller zu machen?",
          "optionen": [
            {
              "t": "Weil hohe Temperatur Energie kostet, Nebenprodukte entstehen und Rohstoffe thermisch instabil werden. Der Kompromiss ist optimal: Geschwindigkeit vs. Energiekosten.",
              "ok": true
            },
            {
              "t": "Technisch geht 100°C, aber es ist teuer.",
              "ok": false,
              "warum": "Der Grund ist ökonomisch, nicht technisch."
            },
            {
              "t": "Ein Katalysator ist die bessere Lösung.",
              "ok": false,
              "warum": "Katalysator hilft auch, kostet aber auch."
            },
            {
              "t": "Höhere Temperatur verursacht Zersetzung.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil hohe Temperatur Energie kostet, Nebenprodukte entstehen und Rohstoffe thermisch instabil werden."
            }
          ],
          "erklaerung": "Ein Verfahrenstechniker sucht das Optimum: Ausbeute × Geschwindigkeit − Energiekosten. 50°C: wenig Nebenprodukte, wenig Energie. 80°C optimal: gute Geschwindigkeit, akzeptable Ausbeute. 100°C: zu heiß, viel Zersetzung, hohe Kosten. Die Optimierung hängt vom Verfahren ab."
        }
      ]
    },
    {
      "id": "Vf3",
      "titel": "Destillation und Trennprozesse: Flüssig und Dampf trennen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Schwister & Leven, Verfahrenstechnik, Kap. 5 (Destillation, Trennung); Zahlen konstruiert",
      "lernziel": "Verstehen, wie Flüssigkeitsgemische in reine Stoffe getrennt werden.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Unterschiedliche Siedepunkte nutzen",
          "absaetze": [
            "Eine Destillations-Kolonne nutzt die unterschiedlichen Siedepunkte. Ethanol siedet bei 78°C, Wasser bei 100°C. Wenn man ein Ethanol-Wasser-Gemisch erhitzt, verdampft Ethanol früher. Der Dampf oben in der Kolonne ist ethanol-reich, die Flüssigkeit unten ist wasser-reich. Mit vielen Böden oder mit Verpackung werden hunderte kleiner Trennschritte gestapelt – das Ergebnis ist sehr reiner Stoff (Ethanol bis etwa 95,6 %; dort bildet es mit Wasser ein Azeotrop, weiter geht es nur mit Schleppmittel).",
            "Die Effizienz heißt Trennschärfe oder Auflösungsvermögen. Eine einfache Destillation (einmalige Erhitzung und Kondensation) ist schwach; eine Kolonne mit 50+ Böden ist stark. Die Kosten steigen mit Trennschärfe – es ist ein Kompromiss zwischen Reinheit und Wirtschaftlichkeit."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine binäre Destillation: Ethanol-Wasser-Gemisch mit 50 % Ethanol rein. Die relative Flüchtigkeit (Leichtigkeit im Dampf) ist α = 10 (Ethanol ist 10× leichter). Mit N = 5 theoretischen Böden und einem Reflux-Verhältnis von 2 (oben wird 2 Teile zurückgeführt, 1 Teil gezogen), wie rein ist das Destillat? Stark vereinfacht: Jeder Boden erhöht die Ethanol-Reinheit um etwa 10 % (Modellierung).",
          "hinweis": "Mit 5 Böden und α = 10: Ergebnis hängt vom genauen Design (Fenske-Gleichung). Vereinfacht: 5 Böden mit α = 10 können 50 % Input zu etwa 90–95 % Output in Destillat führen.",
          "felder": [
            {
              "label": "Böden",
              "einheit": "−",
              "loesung": 5,
              "tol": 0
            },
            {
              "label": "Destillat-Reinheit",
              "einheit": "%",
              "loesung": 90,
              "tol": 5
            },
            {
              "label": "Rückstand-Ethanol",
              "einheit": "%",
              "loesung": 5,
              "tol": 2
            }
          ],
          "erklaerung": "Eine exakte Berechnung braucht Fenske-Gleichung und NRTL/Wilson-Modelle für die Flüssig-Dampf-Gleichgewichte. Vereinfacht: 5 Böden mit Reflux 2:1 und α = 10 geben Destillat ≈ 90–95 % Ethanol, Rückstand ≈ 5 % Ethanol. Die Reinheit hängt stark vom Design und Betrieb ab."
        },
        {
          "typ": "rechnen",
          "frage": "Destillations-Kolonne: 1000 L/h Feed (50 % Ethanol), 500 L/h Destillat (90 % Ethanol), Rückstand (10 % Ethanol). Stoff-Bilanz: Input = Destillat + Rückstand? Ethanol-Bilanz?",
          "hinweis": "Massenstrom Ethanol rein: 1000 · 0,5 = 500. Destillat Ethanol: 500 · 0,9 = 450. Rückstand Ethanol: 1000 − 450 = 550 (aber sollte 500 − 450 = 50 sein). Prüfung: 1000 L : 2 ≈ 500 kg (annehmend ρ ≈ 1 kg/L). Feed 500 kg = Destillat 500 kg + Rückstand? Hier fehlt Rückstand = 0 kg? Falsch. Massenstrom korrigieren.",
          "felder": [
            {
              "label": "Feed Input",
              "einheit": "kg",
              "loesung": 1000,
              "tol": 0
            },
            {
              "label": "Ethanol Input",
              "einheit": "kg",
              "loesung": 500,
              "tol": 0
            },
            {
              "label": "Destillat 90 %",
              "einheit": "kg",
              "loesung": 450,
              "tol": 0
            },
            {
              "label": "Rückstand Output",
              "einheit": "kg",
              "loesung": 500,
              "tol": 0
            },
            {
              "label": "Ethanol in Rückstand",
              "einheit": "kg",
              "loesung": 50,
              "tol": 0
            }
          ],
          "erklaerung": "Feed = 1000 kg (1000 L · 1 kg/L). Ethanol = 500 kg. Destillat = ? (nicht gegeben als Masse, nur Konzentration). Wenn Destillat 450 kg Ethanol enthält und Input 500 kg ist, dann Output Ethanol = 500 − 450 = 50 kg (im Rückstand). Rückstand = Input − Destillat = 1000 − D. Rückstand Ethanol = 50 kg. Rückstand Konzentration = 50 : (1000 − D). Mit Rückstand-Ethanol = 10 % (gegeben): 50 : (1000 − D) = 0,1 → 1000 − D = 500 → D = 500 kg. Check: 500 kg Destillat mit 90 % = 450 kg Ethanol. ✓"
        },
        {
          "typ": "wahl",
          "frage": "Warum kann man nicht einfach die Kolonne kürzer machen (weniger Böden), um Kosten zu sparen?",
          "optionen": [
            {
              "t": "Weil weniger Böden schlechtere Trennschärfe bedeuten. Mit weniger Böden ist das Destillat weniger rein (z. B. 70 % statt 90 % Ethanol). Wenn man reine Ethanol braucht, muss die Kolonne groß sein.",
              "ok": true
            },
            {
              "t": "Weil kurze Kolonnen nicht funktionieren.",
              "ok": false,
              "warum": "Sie funktionieren, aber schlecht."
            },
            {
              "t": "Weil Ethanol verdampft, wenn man zu viel kocht.",
              "ok": false,
              "warum": "Das ist nicht der Grund für Trennschärfe."
            },
            {
              "t": "Weil Reinheit Trennschritte braucht, und mehr Böden = mehr Trennschritte.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil weniger Böden schlechtere Trennschärfe bedeuten."
            }
          ],
          "erklaerung": "Destillationsqualität = Zahl der Trennstufen. Jeder Boden ist eine Equilibration (Flüssig-Dampf-Gleichgewicht). Mehr Böden = mehr Equilibrationen = höhere Reinheit. Eine billige, kurze Kolonne gibt 70–80 % Reinheit; eine teure, lange Kolonne gibt 95–99 %. Der Kompromiss hängt ab von: Was brauchst du? Ethanol für Brennstoff (95 %)? Ethanol für Medizin (99,9 %)? Der Marktpreis bestimmt, wie rein lohnt."
        }
      ]
    },
    {
      "id": "Vf4",
      "titel": "Ausbeute und Effizienz: Wie viel Produkt bekomme ich wirklich?",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Schwister & Leven, Verfahrenstechnik, Kap. 1 und 2; Zahlen konstruiert",
      "lernziel": "Verstehen, wie viel eines Produkts aus Rohstoffen hergestellt werden kann.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Theoretisch vs. praktisch",
          "absaetze": [
            "Ein Verfahren hat theoretische Ausbeute (100 %, wenn alle Reaktion verläuft) und praktische Ausbeute (weniger, wegen Nebenreaktionen, unvollständiger Reaktion, Trennverluste). Die Ausbeute Y = Praktisches Produkt : Theoretisches Produkt. Eine gute Ausbeute ist 80–95 %; eine schlechte ist <70 %. Eine Effizienz kann sich auch auf Energie beziehen: Wie viel Wärme brauchte ich pro kg Produkt, und wie viel verschwindet als Abwärme?",
            "In großen Anlagen ist Rohstoffeffizienz und Energieeffizienz gleich wichtig wie Reinheit. Eine kleine Synthetik im Labor mit 60 % Ausbeute ist vielleicht ok; eine Fabrik mit 10.000 t/Jahr und 60 % Ausbeute produziert 4.000 t Abfall – das ist teuer und ökologisch problematisch."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Zucker-Fermentation: 1000 kg Zucker (C₆H₁₂O₆, Molmasse 180) sollen zu Ethanol (C₂H₅OH, Molmasse 46) fermentiert werden. Die theoretische Stöchiometrie ist: 1 Mol Zucker → 2 Mol Ethanol. Molarer Ertrag: 2 · 46 : 180 = 92 : 180 ≈ 51 %. 1000 kg Zucker ergibt theoretisch ? kg Ethanol. Die praktische Ausbeute ist 85 %. Wie viel Ethanol wird erhalten?",
          "hinweis": "Theoretisch: 1000 · 0,51 = 510 kg. Praktisch: 510 · 0,85.",
          "felder": [
            {
              "label": "Theoretischer Ertrag",
              "einheit": "kg",
              "loesung": 511,
              "tol": 1
            },
            {
              "label": "Praktischer Ertrag bei 85 % Ausbeute",
              "einheit": "kg",
              "loesung": 433.5,
              "tol": 5
            }
          ],
          "erklaerung": "1 Mol C₆H₁₂O₆ (180 g) → 2 Mol C₂H₅OH (2 · 46 = 92 g). Ausbeute 1 kg Zucker → 92/180 kg = 0,511 kg Ethanol theoretisch. 1000 kg → 511 kg. Mit 85 % Praxis → 434 kg Ethanol. Der Rest (1000 − 434 ≈ 566 kg) ist Wasser, Hefe, Nebenprodukte, Verluste."
        },
        {
          "typ": "rechnen",
          "frage": "Eine chemische Synthese: 100 kg Rohstoff A wird in Produkt B umgewandelt. Die Stöchiometrie ist 1:1 Mol, aber die Molmasse unterscheidet sich (A: 100 g/mol, B: 150 g/mol). Theoretisch: 100 kg A → ? kg B. Die praktische Ausbeute ist 70 %. Wie viel B wird hergestellt?",
          "hinweis": "Theoretisch: 100 kg A · (150 : 100) = 150 kg B. Mit 70 % Ausbeute: 150 · 0,7.",
          "felder": [
            {
              "label": "Theoretisches Produkt",
              "einheit": "kg",
              "loesung": 150,
              "tol": 0
            },
            {
              "label": "Praktisches Produkt bei 70 %",
              "einheit": "kg",
              "loesung": 105,
              "tol": 0
            }
          ],
          "erklaerung": "Stöchiometrie: 1 Mol A (100 g) → 1 Mol B (150 g). 100 kg A → 150 kg B theoretisch (Massenverstärkung durch höhere Molmasse). Mit 70 % Ausbeute → 105 kg B. Der Verlust (45 kg) geht in Nebenprodukte, Rückstände, Trennverluste."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist Ausbeute in der Fabrik wichtiger als im Labor?",
          "optionen": [
            {
              "t": "Weil Fabrik große Mengen produziert (z. B. 1000 t/Jahr). 10 % Ausbeuteunterschied sind 100 Tonnen Rohstoff-Verschwendung. Im Labor (1 kg) ist das nur 100 g – tolerierbar. In der Fabrik muss die Ausbeute optimiert sein.",
              "ok": true
            },
            {
              "t": "Weil Labor-Chemiker faul sind.",
              "ok": false,
              "warum": "Das ist nicht fair und nicht sachlich."
            },
            {
              "t": "Weil Fabrik-Chemie schwieriger ist.",
              "ok": false,
              "warum": "Nein, die Chemie ist gleich; der Maßstab ist anders."
            },
            {
              "t": "Weil 1 % Unterschied bei großer Menge viel kostet.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil Fabrik große Mengen produziert (z."
            }
          ],
          "erklaerung": "Fabrik-Effizienz: 100 t Rohstoff mit 90 % Ausbeute → 90 t Produkt. Mit 80 % Ausbeute → 80 t Produkt. Die Differenz (10 t) ist Rohstoff-Kosten + Entsorgungskosten + Energiekosten für verlorene Rohstoffe. Bei 10.000 t/Jahr und 1 % Ausbeuteunterschied sind das 100 t/Jahr = Hunderttausende Euro. Deshalb Optimierung."
        }
      ]
    },
    {
      "id": "Vf5",
      "titel": "Reaktoren auslegen: Rührkessel, Rohrbündel, Festbett",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Schwister & Leven, Verfahrenstechnik, Kap. 4 (Reaktoren); Zahlen konstruiert",
      "lernziel": "Verstehen, wie man den richtigen Reaktor-Typ und die richtige Größe wählt.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Verschiedene Reaktor-Typen, verschiedene Eigenschaften",
          "absaetze": [
            "Ein Rührkessel (CSTR = Continuous Stirred-Tank Reactor) mischt den Inhalt perfekt. Eingang hat volle Konzentration, aber schnell wird es durch die Mischung verdünnt. Ein Plug-Flow-Reaktor (PFR, lange Röhre) hat Gradienten: Vorne hohe Konzentration, hinten niedrig. Der Stoff fließt hindurch wie ein Pfropfen, Verweilzeit ist konstant. Ein Festbett (Fixed-Bed) hat Katalysator-Körner, Flüssigkeit/Gas fließt daran vorbei. Jeder Typ ist optimal für verschiedene Reaktionen: Schnelle Reaktionen brauchen PFR (kurze Verweilzeit). Langsame Reaktionen brauchen große CSTR (lange Verweilzeit). Katalytische Reaktionen brauchen Festbett.",
            "Die Größe folgt aus der Reaktionskinetik: r = k · f(c). Die Verweilzeit τ = V : Q (V Volumen, Q Durchsatz). Aus τ kann man V berechnen. Größere Reaktor = höherer Durchsatz oder längere Verweilzeit."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Reaktion 1. Ordnung k = 0,1 h⁻¹. Anfangskonzentration c₀ = 100 mol/m³, Zielkonzentration c = 50 mol/m³ (50 % Konversion). Für einen Rührkessel (CSTR) gilt τ = (c₀ − c) : (k · c). Für einen PFR gilt τ = ln(c₀ : c) : k. Wie lange Verweilzeit braucht ein PFR?",
          "hinweis": "PFR: τ = ln(100 : 50) : 0,1 = ln(2) : 0,1 ≈ 0,693 : 0,1. (Der CSTR bräuchte (100 − 50) : (0,1 · 50) = 10 h.)",
          "felder": [
            {
              "label": "Verweilzeit",
              "einheit": "h",
              "loesung": 6.93,
              "tol": 0.1
            }
          ],
          "erklaerung": "Im PFR: τ ≈ 7 Stunden für 50 % Konversion (im CSTR wären es 10 Stunden). Wenn Durchsatz Q = 100 L/h, dann Volumen V = τ · Q = 7 h · 100 L/h = 700 L = 0,7 m³. Der Reaktor muss mindestens 700 L groß sein."
        },
        {
          "typ": "rechnen",
          "frage": "Zwei Reaktor-Optionen: (1) Ein großer CSTR (1 m³) mit Q = 100 L/h. (2) Ein PFR mit 0,5 m³ und Q = 50 L/h. Welcher braucht mehr Zeit für die gleiche Konversion? Verweilzeit τ = V : Q.",
          "hinweis": "CSTR: τ = 1000 L : 100 L/h = 10 h. PFR: τ = 500 L : 50 L/h = 10 h. Verweilzeit ist gleich, aber?",
          "felder": [
            {
              "label": "CSTR Verweilzeit",
              "einheit": "h",
              "loesung": 10,
              "tol": 0
            },
            {
              "label": "PFR Verweilzeit",
              "einheit": "h",
              "loesung": 10,
              "tol": 0
            }
          ],
          "erklaerung": "Verweilzeit ist gleich (10 h), aber Konversion unterschiedlich: Ein CSTR mit 10 h ergibt 50 % Konversion (bei k=0,1). Ein PFR mit 10 h ergibt dagegen 1 − e^(−1) ≈ 63 %. Aber für Reaktionen höherer Ordnung (z. B. 2. Ordnung) unterscheiden sie sich deutlich: Der PFR ist besser, weil hohe Anfangskonzentration schnell reagiert. Der CSTR wird sofort verdünnt – ineffizient für hohe Ordnungen."
        },
        {
          "typ": "wahl",
          "frage": "Warum verwendet man nicht immer den kleinsten Reaktor (zu sparen)?",
          "optionen": [
            {
              "t": "Weil zu kurze Verweilzeit zu niedriger Konversion führt. Der Stoff reagiert nicht genug, das Produkt ist schlecht. Ein wirtschaftlicher Reaktor ist optimal zwischen Größe (Kosten) und Verweilzeit (Leistung).",
              "ok": true
            },
            {
              "t": "Weil große Reaktoren besser mischen.",
              "ok": false,
              "warum": "Das ist ein Grund, aber nicht der Hauptgrund."
            },
            {
              "t": "Weil zu kurze Verweilzeit niedrige Konversion ergibt.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil zu kurze Verweilzeit zu niedriger Konversion führt."
            }
          ],
          "erklaerung": "Reaktor-Design ist ein Kompromiss: Zu klein → viel Output, schlechte Konversion (z. B. 20 % statt 90 %), das Produkt ist verdünnt oder roh. Zu groß → teuer zu bauen und zu betreiben, aber hohe Konversion. Der optimale Punkt liegt dazwischen. Für eine Fabrik mit 1000 t/Jahr bestimmt die Reaktionskinetik, welche Verweilzeit und Volumen nötig ist."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Vf6",
      "titel": "Nachhaltige Verfahrenstechnik und Kreislaufprozesse (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Bachelor Verfahrenstechnik und Naturstofftechnik (2026). Modulhandbuch nicht ausführlich gelesen; Anfangsinhalte aus Studienordnung und Schwister/Leven-Lehrbuch.",
    "punkte": [
      "Im 1. Semester stehen Module aus zwei Säulen: Grundlagen (Mathematik, Chemie, Physik) und Verfahrenstechnik-Spezifik (Stoff- und Energiebilanzen, thermodynamische Grundlagen, Verfahren).",
      "Die Regelstudienzeit beträgt sechs Semester für den Bachelor.",
      "Typische Projekte sind: Stoff- und Energiebilanzen für industrielle Prozesse, Reaktor-Sizing, Destillations-Design, Wirtschaftlichkeits-Analysen.",
      "Zugang: allgemeine oder fachgebundene Hochschulreife.",
      "Das Fach hat rund 7.818 Studierende, etwa 41 % Frauen und 29 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Verfahrenstechnik ist ein technisches Fach; typischer Aufwand 30 LP pro Semester, davon etwa 50 % Maschinenbau/Bilanz, 50 % Chemie/Verfahren."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Bilanzrechnung ist das ABC.",
        "Jedes Verfahren läuft auf Stoff- und Energiebilanzen hinaus. Wer die nicht sicher beherrscht, wird im Fach nicht glücklich."
      ],
      [
        "Skalen-up ist die große Lücke.",
        "Ein Labormethode funktioniert; aber die 1000× größere Fabrik-Version nicht. Der Grund sind Turbulenz, Wärmeleitung, Mischung – alle nicht linear. Scale-up ist Handwerk und Erfahrung."
      ],
      [
        "Nachhaltigkeit sitzt mit am Tisch.",
        "Spritverbrauch, Abfallmengen, Recycling – moderne Verfahrenstechnik optimiert Rohstoff und Energie, nicht nur Output."
      ],
      [
        "Wirtschaftlichkeit zählt.",
        "Eine perfekte Synthese, die zu teuer ist, baut niemand. Der beste Reaktor ist billig, robust und effizient."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "4",
        ",",
        "6",
        " ",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "I",
        "n",
        "g",
        "e",
        "n",
        "i",
        "e",
        "u",
        "r",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ")",
        ".",
        " ",
        "F",
        "a",
        "c",
        "h",
        "z",
        "a",
        "h",
        "l",
        " ",
        "f",
        "ü",
        "r",
        " ",
        "V",
        "e",
        "r",
        "f",
        "a",
        "h",
        "r",
        "e",
        "n",
        "s",
        "t",
        "e",
        "c",
        "h",
        "n",
        "i",
        "k",
        " ",
        "n",
        "i",
        "c",
        "h",
        "t",
        " ",
        "b",
        "e",
        "l",
        "e",
        "g",
        "t",
        ";",
        " ",
        "G",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "i",
        "s",
        "t",
        " ",
        "d",
        "e",
        "r",
        " ",
        "M",
        "a",
        "ß",
        "s",
        "t",
        "a",
        "b",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt typische Einsatzfelder: Chemische Industrie (BASF, Bayer, Covestro), Pharmazie (Pfizer, Roche, Novartis), Lebensmittel (Nestlé, Danone), Öl und Gas (Shell, BP, OMV), Wasser und Abwasser (Betreiber, Ingenieursbüros), Umweltschutz (Filter, Separation, Recycling).",
      "Neue Felder: Circular Economy, Bioverfahren (Zucker zu Chemikalien), Power-to-Chemicals (CO₂ zu Ethylen mit Strom), Wasserstoff-Produktion.",
      "Eine Stellen- oder Gehaltszahl speziell für Verfahrenstechnik liegt hier nicht vor. Für die Gruppe Ingenieurwissenschaften (Bachelor Uni) schätzt das DZHW eine Abbruchquote von 35 %; Fachwerte nur für Maschinenbau (33 %), Elektrotechnik (44 %), Informatik (42 %)."
    ],
    "zahlen": [
      [
        "7.818",
        "Studierende der Verfahrenstechnik (Wintersemester 2025/26)"
      ],
      [
        "6",
        "Semester Regelstudienzeit (Bachelor)"
      ],
      [
        "0,1",
        "h⁻¹ Reaktions-Geschwindigkeitskonstante (Beispiel 1. Ordnung)"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Bachelor Verfahrenstechnik und Naturstofftechnik, TU Dresden (2026); Schwister, Karl & Leven, Volker, Verfahrenstechnik für Ingenieure – Ein Lehr- und Übungsbuch (Hanser, 2. Auflage 2014); Sutton & Biblarz, Rocket Propulsion Elements (für Reaktions-Vergleiche)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "vermessung",
  "name": "Vermessungswesen",
  "farbe": "#0277bd",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M2 2h20v20H2V2zM5 5v14M19 5v14M5 8h14M5 11h14M5 14h14M5 17h14\"/><path d=\"M6 6l3 3M18 6l-3 3\"/>",
  "dozent": "Prof. Merkwürdig",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Die Erde vermessen und räumlich darstellen.",
  "arbeitsweise": {
    "titel": "Wie Vermessungswesen arbeitet",
    "absaetze": [
      "Vermessungswesen (Geodäsie) verbindet Mathematik, Physik und Informatik: Wie messe ich Höhen, Abstände, Flächen genau? Wie stelle ich sie dar (Karten, digitale Modelle)? Im 1. Semester: Trigonometrie, erste Messgeräte (Theodolit, Nivellier), Koordinatensysteme, Landkarten-Projektion.",
      "Das Fach ist handwerklich und digital: Im Feld mit Messgerät arbeiten, aber auch CAD und Kartographie-Software im Büro.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Trigonometrie und Höhenmessung.",
      "Koordinaten-Systeme und Transformation.",
      "Flächen aus Messungen berechnen.",
      "Kartenprojektion und Genauigkeitsgrenzen verstehen (zäh).",
      "Digitale Geoinformation und GIS."
    ],
    "fussnote": "Quellen: Vermessungs-Lehrwerke; Geodäsie-Grundlagen. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Ve1",
      "titel": "Trigonometrische Höhenmessung",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Trigonometrie-Prinzipien; Messungen konstruiert",
      "lernziel": "Höhe und Entfernung mit Winkeln berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Winkel und Höhe",
          "absaetze": [
            "Ein Vermesser sieht eine Kirche aus 100 m Entfernung unter einem Höhenwinkel (Erhebungswinkel) von 30 Grad. Mit Trigonometrie: tan(30°) = Höhe / Entfernung = Höhe / 100 m. Also Höhe = 100 × tan(30°) ≈ 57,7 m. Das ist genauer als Schätzen.",
            "Messungen vom Boden aus sind ständig; die Höhe der Augenpunkts (etwa 1,6 m für einen stehenden Menschen) muss man addieren."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Von Position A sieht man einen Berg unter Höhenwinkel 20 Grad, Entfernung 500 m. Wie hoch ist der Berg über A?",
          "hinweis": "tan(20°) = Höhe : 500. tan(20°) ≈ 0,364.",
          "felder": [
            {
              "label": "Höhe des Bergs (m)",
              "einheit": "m",
              "loesung": 182,
              "tol": 1
            }
          ],
          "erklaerung": "500 × tan(20°) ≈ 500 × 0,364 = 182 m."
        },
        {
          "typ": "wahl",
          "frage": "Warum muss die Augenhöhe addiert werden?",
          "optionen": [
            {
              "t": "Weil der Höhenwinkel vom Auge des Vermessers gemessen wird, nicht vom Boden. Die Höhe vom Boden ist also Höhenunterschied + Augenhöhe.",
              "ok": true
            },
            {
              "t": "Weil man sonst den Berg zu hoch misst.",
              "ok": false,
              "warum": "Nein: Ohne die Augenhöhe würde man die Höhe zu niedrig ansetzen."
            },
            {
              "t": "Weil man sonst die Winkel falsch ablesen würde.",
              "ok": false,
              "warum": "Nein: Die Winkel sind richtig; es fehlt nur der Höhenanteil unterhalb der Messlinie."
            },
            {
              "t": "Weil Augen nicht genau messen.",
              "ok": false,
              "warum": "Das ist falsch; es ist geometrisch nötig."
            }
          ],
          "erklaerung": "Trigonometrie misst von der Augenhöhe. Absolute Höhe = tan(α) × Entfernung + Augenhöhe."
        }
      ]
    },
    {
      "id": "Ve2",
      "titel": "Koordinaten-Systeme und Transformation",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Geodäsie-Grundlagen; Rechnungen konstruiert",
      "lernziel": "Geografische und rechtwinklige Koordinaten umrechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Breitengrad und Rechtswert",
          "absaetze": [
            "Geografische Koordinaten (Breitengrad φ, Längengrad λ) sind weltweit gebräuchlich, aber für Vermessung ungenau über Abstände. Deshalb Landes-Koordinatensysteme: Rechtswert X (Easting), Höhenwert Y (Northing). Deutschland hat Gauß-Krüger-Koordinaten. Die Transformation ist mathematisch (Projektion).",
            "In modernen Systemen (UTM, Web Mercator) sind Transformationen Software-Jobs, aber der Vermesser muss verstehen, dass jede Projektion verzerrt."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Punkt P in Deutschland: geografisch φ = 51° 2' N, λ = 10° 30' E. In Gauß-Krüger (Zone 4, Mittelmeridian 12° E) ist der Punkt etwa R = 4.520.000 m, H = 5.656.000 m. Ein anderer Punkt Q: R = 4.521.000, H = 5.657.000. Abstand?",
          "hinweis": "ΔR = 1000 m, ΔH = 1000 m. Abstand = √(1000² + 1000²) = 1000√2.",
          "felder": [
            {
              "label": "Abstand P–Q (m)",
              "einheit": "m",
              "loesung": 1414.2,
              "tol": 1.0
            }
          ],
          "erklaerung": "√(1000² + 1000²) ≈ 1414 m."
        },
        {
          "typ": "wahl",
          "frage": "Warum kann man nicht einfach geografische Koordinaten für Vermessung nehmen?",
          "optionen": [
            {
              "t": "Weil die Erddistanzen in geografischen Graden nicht konstant sind: 1° Breitengrad ist überall etwa 111 km, aber 1° Längengrad am Äquator 111 km, in Deutschland aber viel weniger.",
              "ok": true
            },
            {
              "t": "Weil GPS nicht genau ist.",
              "ok": false,
              "warum": "GPS kann genau sein; das Problem ist die Projektion."
            },
            {
              "t": "Weil Vermessungen immer rechtwinklig sein müssen.",
              "ok": false,
              "warum": "Nicht ganz: Rechtwinklige Koordinaten sind das Ziel der Projektion, aber nicht der Grund des Problems."
            },
            {
              "t": "Weil Längengrade bei Pole zusammenlaufen.",
              "ok": false,
              "warum": "Das ist der tiefere Grund."
            }
          ],
          "erklaerung": "Am Äquator: 1° Länge ≈ 111 km. Bei 50° Breite: 1° Länge ≈ 111 × cos(50°) ≈ 71 km. Die Projektion in rechtwinklige Koordinaten ist nötig."
        }
      ]
    },
    {
      "id": "Ve3",
      "titel": "Flächen aus Koordinaten berechnen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Gauß-Flächenformeln; Daten konstruiert",
      "lernziel": "Polygon-Fläche aus Eckpunkten berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Gauß-Formel",
          "absaetze": [
            "Ein Grundstück ist ein Polygon mit Eckpunkten P1, P2, P3, P4. Die Fläche rechnet man mit der Gauß-Formel: 2A = Σ(Xi(Yi+1 - Yi-1)). Das ist schnell und genau. Im Amt werden damit Grundstücks-Flächen bestätigt.",
            "Für ein einfaches Viereck kann man auch die Shoelace-Formel nutzen: A = 0,5 × |Σ(Xi × Yi+1 - Xi+1 × Yi)|."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Rechteck mit Ecken: P1(0, 0), P2(100, 0), P3(100, 50), P4(0, 50). Fläche nach Shoelace: A = 0,5 × |X1×Y2 - X2×Y1 + X2×Y3 - X3×Y2 + X3×Y4 - X4×Y3 + X4×Y1 - X1×Y4|",
          "hinweis": "X1Y2 - X2Y1 = 0×0 - 100×0 = 0. X2Y3 - X3Y2 = 100×50 - 100×0 = 5000. X3Y4 - X4Y3 = 100×50 - 0×50 = 5000. X4Y1 - X1Y4 = 0×0 - 0×50 = 0. Summe = 10.000. A = 10.000 : 2.",
          "felder": [
            {
              "label": "Fläche (m²)",
              "einheit": "m²",
              "loesung": 5000,
              "tol": 0
            }
          ],
          "erklaerung": "Shoelace: 0,5 × |10.000| = 5.000 m² (100 × 50 = 5.000, stimmt)."
        },
        {
          "typ": "wahl",
          "frage": "Warum sind Koordinaten-basierte Flächenberechnungen besser als Absteck-Verfahren vor Ort?",
          "optionen": [
            {
              "t": "Weil sie unabhängig von Wetter, Bodenform und Messgenauigkeit vor Ort sind und digital dokumentiert bleiben.",
              "ok": true
            },
            {
              "t": "Weil Messung im Büro billiger ist.",
              "ok": false,
              "warum": "Das auch, aber Genauigkeit ist zentral."
            },
            {
              "t": "Weil alte Verfahren zu ungenau sind.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil sie unabhängig von Wetter, Bodenform und Messgenauigkeit vor Ort sind und digital dokumentiert bleiben."
            },
            {
              "t": "Weil Koordinaten rechtlich bindend sind.",
              "ok": false,
              "warum": "Nicht ganz. Besser passt: Weil sie unabhängig von Wetter, Bodenform und Messgenauigkeit vor Ort sind und digital dokumentiert bleiben."
            }
          ],
          "erklaerung": "Digitale Vermessung ist standfest: Daten bleiben, können revidiert werden, sind für Gerichte verwertbar."
        }
      ]
    },
    {
      "id": "Ve4",
      "titel": "Kartenprojektion und Verzerrung",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Kartographie-Grundlagen (Station 4 anspruchsvoll).",
      "lernziel": "Verschiedene Projektionen und ihre Fehler verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Erdkugel auf das Papier",
          "absaetze": [
            "Es gibt keine Weltkarte ohne Verzerrung: Konform (Winkel wahr, aber Flächen verzerrt), flächentreu (Flächen wahr, aber Winkel verzerrt) oder Kompromisse. Mercator ist konform (Navigation liebt das), aber tropische Länder sind zu groß. Mollweide ist flächentreu, aber Länder sind verzerrt.",
            "Für lokale Vermessung (ein Land, ein Bundesland) wählt man eine Projektion mit minimalen Verzerrungen (z. B. Gauß-Krüger, Transverse Mercator)."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Eigenschaften hat welche Projektion?",
          "kategorien": [
            "Winkel wahr (konform)",
            "Flächen wahr (flächentreu)",
            "Kompromiss"
          ],
          "items": [
            {
              "t": "Mercator-Projektion",
              "k": 0
            },
            {
              "t": "Mollweide-Projektion",
              "k": 1
            },
            {
              "t": "Gauß-Krüger (für Lokalgebiet)",
              "k": 2
            },
            {
              "t": "Orthographisch (wie Globus von einer Stelle)",
              "k": 2
            }
          ],
          "hinweis": "Konform: Navigation. Flächentreu: Statistik. Gauß-Krüger: Mittelding für Länder.",
          "erklaerung": "Frage: Für Navigation brauchen wir Winkel. Für statistische Karten brauchen wir Flächen."
        },
        {
          "typ": "rechnen",
          "frage": "Kartographische Vergrößerung M = 1:50.000 bedeutet, 1 cm Karte = 50.000 cm Natur = 500 m. Ein Grundstück von 400 m × 300 m: Wie groß auf der Karte?",
          "hinweis": "400 m : 500 m/cm = 0,8 cm. 300 m : 500 m/cm = 0,6 cm.",
          "felder": [
            {
              "label": "Länge auf der Karte (cm)",
              "einheit": "cm",
              "loesung": 0.8,
              "tol": 0.01
            },
            {
              "label": "Breite auf der Karte (cm)",
              "einheit": "cm",
              "loesung": 0.6,
              "tol": 0.01
            }
          ],
          "erklaerung": "400 m × (1/500.000 m/cm) = 0,8 cm. Die Fläche ist dann 0,8 × 0,6 = 0,48 cm²."
        }
      ]
    },
    {
      "id": "Ve5",
      "titel": "GIS und digitale Geodaten",
      "dauer": "ca. 20 Min.",
      "quelle": "nach GIS-Einführung; Fälle konstruiert",
      "lernziel": "Geografische Informationssysteme nutzen und räumliche Fragen beantworten.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Karten mit Daten verknüpfen",
          "absaetze": [
            "Ein GIS (z. B. ArcGIS, QGIS) verbindet Geometrie (Punkte, Linien, Flächen) mit Attributen (Name, Fläche, Besitzer). Man kann fragen: Welche Grundstücke sind älter als 100 Jahre? Welche liegen in Hochwasserzone? Die Antwort kommt aus räumlichen Abfragen.",
            "Open Data (Kataster, Topographische Karten, Luftbilder) sind oft kostenlos verfügbar."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne GIS-Frage und Datentyp zu.",
          "paare": [
            {
              "links": "Wie viele Häuser in Flutgebiet?",
              "rechts": "Raster + Vektorgeometrie + Attribute"
            },
            {
              "links": "Größte Waldflächenzu-/Abnahme seit 2010?",
              "rechts": "Zeitreihen von Satellitendaten"
            },
            {
              "links": "Welcher Weg ist am kürzesten zum nächsten Bahnhof?",
              "rechts": "Netzwerk (Routing)"
            },
            {
              "links": "Temperaturverteilung im Stadtgebiet?",
              "rechts": "Raster-Interpolation"
            }
          ],
          "erklaerung": "GIS-Fragen entsprechen bestimmten Datentypen und Methoden."
        },
        {
          "typ": "wahl",
          "frage": "Warum sind offene Geodaten (OpenStreetMap, Kataster) wichtig für Vermessung?",
          "optionen": [
            {
              "t": "Weil sie als Grundlage und Kontrolle dienen: Neu gemessene Daten können mit bewährten Datensätzen abgeglichen werden, und Änderungen sind transparent zu dokumentieren.",
              "ok": true
            },
            {
              "t": "Weil es kostenlos ist.",
              "ok": false,
              "warum": "Das auch, aber wissenschaftlich/rechtlich ist Transparenz wichtiger."
            },
            {
              "t": "Weil kommerzielle Daten schlecht sind.",
              "ok": false,
              "warum": "Nein, aber offen Daten sind reproduzierbar."
            },
            {
              "t": "Weil Privatleute nicht vermessen dürfen.",
              "ok": false,
              "warum": "Vermessung braucht Lizenz; Daten-Nutzung ist eine andere Frage."
            }
          ],
          "erklaerung": "Open Data ermöglicht Überprüfung und Nachnutzung."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Ve6",
      "titel": "Höhenmessung mit GNSS und Nivellement (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Universität, Bachelor Vermessungswesen oder Geodäsie (2025). Das Programm verbindet Theorie (Mathematik, Kartographie) mit Praxis (Feldmessungen, Software); Studienbeginn im Wintersemester.",
    "punkte": [
      "Im 1. Semester stehen: Mathematik und Informatik (5 LP), Vermessungskunde I (5 LP, Instrumente, trigonometrische Höhenmessung), Topographie und Kartographie (5 LP), Koordinatensysteme (4 LP). Summe: 19 LP.",
      "Feldpraktika sind integriert: Mit Theodoliten und Nivellieren messen.",
      "Im 2.–6. Semester: Höhere Vermessung, Photogrammetrie, GIS, Kataster-Verwaltung, Liegenschaftsvermessung. Regelstudienzeit: 6 Semester.",
      "Prüfungen beinhalten praktische Messungen und Berechnungen.",
      "Das Fach hat rund 4.922 Studierende, etwa 30 % Frauen und 30 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Stunden. 19 LP im 1. Semester = 570 Stunden, je Woche etwa 14 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Trigonometrie und Koordinaten-Rechnung sind täglich.",
        "Wer hier schwach ist, wird es schwer haben."
      ],
      [
        "Feldarbeit braucht Ausdauer.",
        "Messungen im Regen, bei Hitze; nicht immer angenehm."
      ],
      [
        "Kleine Fehler summieren.",
        "Eine Messung um 5 cm falsch kann sich über km hochschaukeln (Fehlerfortpflanzung)."
      ],
      [
        "Software und Standards ändern.",
        "GIS-Software wird aktualisiert, Koordinaten-Systeme wechseln (z. B. von Gauß-Krüger zu ETRS89). Flexibilität ist nötig."
      ],
      [
        "Abbruch: Schätzung Technik 15–20 %.",
        "DZHW schätzt für Ingenieur-Bachelor 15–20 % ohne Abschluss (Absolventenjahrgang 2020)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsfelder: Vermessungs- und Katasterbehörden, öffentlicher Dienst (Liegenschaftsverwaltung), Privatvermessungs-Büros, Tiefbau (Absteckung), Versicherungen (Schadenermittlung), GIS-Spezialist in Firmen.",
      "Vermessungs-Techniker, Kartograph, GIS-Analytiker, Kataster-Leiter.",
      "Stellen- und Gehaltszahlen nur für breite Ingenieur-Gruppen."
    ],
    "zahlen": [
      [
        "4.922",
        "Studierende des Vermessungswesens (Wintersemester 2025/26)"
      ],
      [
        "19",
        "Leistungspunkte im 1. Semester"
      ],
      [
        "6",
        "Semester Regelstudienzeit"
      ]
    ],
    "zahlenQuelle": "Quellen: Vermessungs-Lehrwerke; Geodäsie-Grundlagen; GIS-Einführungen; Statistisches Bundesamt (Studierende); DZHW Brief 05/2022 (Abbruch)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "verwaltung",
  "name": "Verwaltung",
  "farbe": "#1a5f4a",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M3 6h18M3 10h18M3 14h18M3 18h18M6 2v20M12 2v20M18 2v20\"/><rect x=\"8\" y=\"8\" width=\"4\" height=\"4\"/><rect x=\"14\" y=\"12\" width=\"4\" height=\"4\"/>",
  "dozent": "Herr Prof. Kauselmann",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Regeln geben, durchsetzen und überprüfen.",
  "arbeitsweise": {
    "titel": "Wie Verwaltung arbeitet",
    "absaetze": [
      "Verwaltung ist der Staat in Aktion: Behörden fassen Entscheidungen nach Regeln, und sie müssen diese Entscheidungen begründen und einklagen können. Verwaltungswissenschaft studiert, wie dieser Prozess funktioniert, welche Strukturen Entscheidungen treffen und wie man überprüft, ob sie rechtmäßig sind. Die Studienordnung nennt Verwaltungsrecht, Organisationslehre, Verwaltungsgeschichte und Policyforschung als Bausteine.",
      "Im ersten Studienjahr lesen Studierende Gesetze, arbeiten mit Fällen und analysieren, wie Behördenentscheidungen zustande kommen.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Ein Fall vor Gericht: Kann die Gemeinde das verbieten?",
      "Zuständigkeit prüfen: Wer darf entscheiden?",
      "Ermessen richtig nutzen: Muss der Staat immer gleichbehandeln?",
      "Ein Verwaltungsakt anfechten: Verfahrensfehler finden.",
      "Partizipation im Verfahren: Wem muss man zuhören?"
    ],
    "fussnote": "Quellen: Studienordnung Public Sector Management, TU Chemnitz (2026); Einführungsbuch Bogumil/Jann, Verwaltung und Verwaltungswissenschaft in Deutschland (2007). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Vw1",
      "titel": "Ist die Entscheidung erlaubt?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach allgemeinem Verwaltungsrecht (Vorbereitung auf VwV); Fälle konstruiert",
      "lernziel": "Einen Verwaltungsakt in seine Bausteine zerlegen: Kompetenz, Verfahren, Material.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Drei Prüfungsebenen",
          "absaetze": [
            "Ein Verwaltungsakt (die schriftliche Entscheidung einer Behörde) ist rechtmäßig, wenn drei Dinge stimmen: Zuerst die Kompetenz – war es die richtige Behörde? Dann das Verfahren – wurde alles vorgeschrieben Schritt für Schritt getan? Schließlich die Sache selbst, die Materialität – steht die Entscheidung auf einer gültigen Norm?",
            "Ein Beispiel: Die Stadt verbietet den Markt, weil die Markmeisterin das für richtig hält. Kompetenz: stimmt? Die Stadt verwaltet öffentliche Plätze. Verfahren: Wurde der Markmeister gehört? Wahrscheinlich nicht. Material: Welches Gesetz erlaubt der Stadt das Verbot? Ohne Gesetz geht es nicht."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne jedem Problem die richtige Kategorie zu.",
          "paare": [
            {
              "links": "Die Gemeinde will verbieten, aber kein Gesetz gibt ihr diese Befugnis.",
              "rechts": "Material"
            },
            {
              "links": "Dem Bauherr wird nicht erlaubt, die Bauunterlagen einzusehen.",
              "rechts": "Verfahren"
            },
            {
              "links": "Die Bezirksregierung trifft eine Entscheidung nach dem Schulgesetz, obwohl das Bauministerium zuständig ist.",
              "rechts": "Kompetenz"
            },
            {
              "links": "Ein Verbot wird schriftlich verfügt, die Gründe werden genannt, und alle Voraussetzungen sind erfüllt.",
              "rechts": "Kein Fehler"
            }
          ],
          "erklaerung": "Kompetenz: die richtige Stelle. Verfahren: die richtigen Schritte. Material: die richtige Norm und ihre Anwendung. Im letzten Fall ist nichts falsch gelaufen."
        },
        {
          "typ": "wahl",
          "frage": "Eine Gemeinde verbietet das Flugblattverteilen auf der Straße. Der Grund: Angst vor Verschmutzung. Ist das Verbot in Ordnung?",
          "optionen": [
            {
              "t": "Nein: Es gibt kein Gesetz, das der Gemeinde dieses Verbot erlaubt (Redefreiheit ist grundrechtlich geschützt). Das ist ein Materialfehler.",
              "ok": true
            },
            {
              "t": "Ja, die Gemeinde darf ihre Plätze schützen.",
              "ok": false,
              "warum": "Sie kann das nur, wenn ein Gesetz es ihr erlaubt. Angst vor Müll ist kein Grund ohne Norm."
            },
            {
              "t": "Nein, aber nur weil der Markmeister nicht gehört wurde.",
              "ok": false,
              "warum": "Das ist richtig, aber der grundsätzlichere Fehler ist die fehlende Norm."
            },
            {
              "t": "Es kommt auf den Einzelfall an.",
              "ok": false,
              "warum": "Die Norm muss da sein, nicht erst der Einzelfall."
            }
          ],
          "erklaerung": "Redefreiheit ist ein Grundrecht. Die Gemeinde kann nur eingreifen, wenn ein Gesetz das vorsieht (z. B. Versammlungsgesetz oder Ordnungsrecht). Hier gibt es kein solches Gesetz."
        }
      ]
    },
    {
      "id": "Vw2",
      "titel": "Wer ist zuständig?",
      "dauer": "ca. 20 Min.",
      "quelle": "nach allgemeinem Verwaltungsrecht, Zuständigkeitslehre; Fälle konstruiert",
      "lernziel": "Zuständigkeitsregeln lesen und anwenden: sachlich, räumlich, örtlich.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Kompetenz ist nicht gleich Zuständigkeit",
          "absaetze": [
            "Kompetenz: Das Schulministerium hat Kompetenz für das Schulrecht – es kann Normen setzen. Zuständigkeit: Der Schulleiter vor Ort ist zuständig, die Schule zu leiten – er handelt. Der Unterschied ist wichtig.",
            "Es gibt räumliche Zuständigkeit (wer: Gemeinde oder Land?), örtliche Zuständigkeit (welche Behörde genau?) und sachliche Zuständigkeit (Schulamt oder Finanzamt?). Jede dieser Ebenen hat Regeln, die in Gesetzen stehen."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Schülerin möchte wissen, warum ihr Gymnasium die Klassenfahrt verbietet. Wer entscheidet darüber? Sachlich: Schulamt. Örtlich: Das Gymnasium selbst. Räumlich: Sachsen. Wie viele Zuständigkeitsebenen sind das?",
          "hinweis": "Zähle: sachlich, örtlich, räumlich. Oder: Was ist die Norm, die das erlaubt?",
          "felder": [
            {
              "label": "Zuständigkeitsebenen",
              "einheit": "Ebenen",
              "loesung": 3,
              "tol": 0
            }
          ],
          "erklaerung": "Es sind drei getrennte Fragen: Welcher Behördentyp? Welche einzelne Behörde? In welchem Land oder Bezirk? Die Antwort auf jede steht in anderen Gesetzen."
        },
        {
          "typ": "text",
          "titel": "Zum Nachdenken",
          "absaetze": [
            "Eine Gemeinde meldet der Bezirksregierung: 480 Schüler ohne Platz in Oberschulen. Die Bezirksregierung sagt, das sei eine Gemeinde-Aufgabe (Daseinsvorsorge). Die Gemeinde sagt, es sei eine Landes-Aufgabe (Schulrecht). Welches Land könnte sich jetzt nicht aus der Verantwortung stehlen?",
            "In der Realität wurde diese Frage vor Gericht geklärt: Das Land Sachsen muss die Schulplätze finanzieren, auch wenn es die Gemeinde anfordert. Die Frage ist: Wer zahlt, und wer entscheidet? Das steht im Schulgesetz und im Gemeindefinanzrecht."
          ]
        },
        {
          "typ": "wahl",
          "frage": "Zuständigkeiten sind oft geklärt, aber nicht immer eindeutig. Warum ist das ein Problem?",
          "optionen": [
            {
              "t": "Weil Bürger nicht wissen, bei wem sie Beschwerde einreichen sollen, und Behörden sich die Aufgabe zuschieben können.",
              "ok": true
            },
            {
              "t": "Weil es zu viele Gesetze gibt.",
              "ok": false,
              "warum": "Es gibt viele Gesetze, aber das Problem ist nicht Menge, sondern Klarheit."
            },
            {
              "t": "Weil die Gemeinde immer Recht hat.",
              "ok": false,
              "warum": "Das ist nicht wahr; es gibt kein einfaches Hierarchie-Prinzip."
            },
            {
              "t": "Weil Sachsen klein ist.",
              "ok": false,
              "warum": "Die Größe eines Landes ist nicht das Thema hier."
            }
          ],
          "erklaerung": "Wenn der Bürger nicht weiß, an wen er sich wenden soll, oder wenn Behörden Zuständigkeit ablehnen, entstehen Verzögerungen und Rechtsunsicherheit."
        }
      ]
    },
    {
      "id": "Vw3",
      "titel": "Ermessen nutzen, nicht missbrauchen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach allgemeinem Verwaltungsrecht, Ermessenslehre; Beispiele konstruiert",
      "lernziel": "Ermessen richtig deuten: Wo kann die Behörde frei entscheiden, wo nicht?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Gebunden oder frei?",
          "absaetze": [
            "Ein Gesetz kann einer Behörde genau vorschreiben, was sie tun muss (gebunden), oder ihr Spielraum geben (Ermessen). Beispiel gebunden: Die Fahrschule wird zugelassen, wenn sie alle Anforderungen erfüllt. Beispiel Ermessen: Die Behörde kann eine Ausnahme genehmigen, wenn die öffentlichen Belange nicht entgegenstehen.",
            "Wer Ermessen hat, darf nicht tun, was ihm in den Sinn kommt. Er muss Ermessen fehlerfrei ausüben: den Zweck des Gesetzes beachten, keine sachfremden Gründe haben, nicht willkürlich sein, beide Seiten hören."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welche Entscheidung ist gebunden, welche frei?",
          "paare": [
            {
              "links": "Eine Fahrschule erfüllt alle Anforderungen. Die Behörde lehnt ab, weil dem Chef der Fahrschüler nicht passt.",
              "rechts": "Ermessensmissbrauch (sachfremder Grund)"
            },
            {
              "links": "Eine Baustelle muss nach Bauordnung 100 Meter von Wohnhäusern entfernt sein. Eine Baustelle ist 95 Meter entfernt. Die Behörde lehnt ab.",
              "rechts": "Gebunden (Norm verletzt)"
            },
            {
              "links": "Eine Nachbarschaft beschwert sich gegen zu viel Verkehr. Die Behörde hat das Recht, Beschränkungen zu setzen, wenn sie nötig sind. Sie setzt Nachtfahrtverbote.",
              "rechts": "Ermessen richtig genutzt"
            },
            {
              "links": "Ein Antrag erfüllt die Anforderungen nicht. Die Behörde lehnt ab.",
              "rechts": "Gebunden"
            }
          ],
          "erklaerung": "Gebunden = kein Spielraum. Ermessen = Spielraum, aber an Grenzen gebunden: nicht beliebig, nicht sachfremde Gründe, nicht Willkür."
        },
        {
          "typ": "wahl",
          "frage": "Eine Gemeinde vergibt den einzigen Marktstand an die Bewerberin, deren Familie dort seit 20 Jahren lebt. Die Konkurrentin ist besser qualifiziert. Ist das Ermessensmissbrauch?",
          "optionen": [
            {
              "t": "Ja: Ein sachfremder Grund (Familie) wurde wichtiger als die Sachfrage (Qualifikation und öffentliches Interesse).",
              "ok": true
            },
            {
              "t": "Nein, die Gemeinde darf eine Tradition unterstützen.",
              "ok": false,
              "warum": "Traditionspflege ist kein Grund, wenn es um Sachkompetenz und öffentliche Belange geht."
            },
            {
              "t": "Ja, aber weil zu wenig Konkurrenz entstand.",
              "ok": false,
              "warum": "Das ist richtig, aber der Grund ist nicht die Konkurrenz, sondern die sachfremde Begünstigung."
            },
            {
              "t": "Nein, Ermessen ist privat.",
              "ok": false,
              "warum": "Ermessen ist nicht privat; es ist an Zweck und Fairness gebunden."
            }
          ],
          "erklaerung": "Wenn ein öffentliches Amt seinen Spielraum nutzt, muss es die öffentlichen Belange beachten und darf Familie, Freundschaft oder Tradition nicht entscheidend sein lassen."
        }
      ]
    },
    {
      "id": "Vw4",
      "titel": "Ein Verwaltungsakt anfechten",
      "dauer": "ca. 25 Min.",
      "quelle": "nach allgemeinem Verwaltungsrecht, Verwaltungsprozess; Fälle konstruiert",
      "lernziel": "Den Weg der Beschwerde kennen: Einspruch, Klage, Fristen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die Hierarchie der Anfechtung",
          "absaetze": [
            "Wer mit einer Verwaltungsentscheidung nicht einverstanden ist, kann formal Einspruch (auch Widerspruch genannt) einreichen – bei der gleichen Behörde oder ihrer höheren Stelle. Wenn das nichts bringt, kann er vor Gericht Klage einreichen. Der Verwaltungsrichter prüft dann, ob die Behörde die Norm richtig angewendet hat.",
            "Es gibt Fristen: Meistens einen Monat, um Einspruch zu erheben. Wenn keine schriftliche Begründung folgt, kann die Behörde den Einspruch ausnahmsweise nicht annehmen. Der Richter prüft sachlich, nicht die Form, aber Form und Frist sind im Verwaltungsprozess streng."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Schüler wurde verwiesen, weil er Mitschüler bedroht hat. Der Verweisungsgrund: ein Verstoß gegen die Schulordnung. Er möchte klagen. Wie lange läuft die Frist für den Widerspruch, wenn sie einen Monat beträgt?",
          "hinweis": "Ein Monat ab dem Tag nach Zugang des Schreibens.",
          "felder": [
            {
              "label": "Frist in Tagen",
              "einheit": "Tage",
              "loesung": 30,
              "tol": 1
            },
            {
              "label": "Verkürzt bei Schule?",
              "einheit": "nein=0, ja=1",
              "loesung": 0,
              "tol": 0
            }
          ],
          "erklaerung": "Ein Monat bedeutet: bis zum Ende des entsprechenden Folgetags (z. B. vom 15. Juli bis 15. August). Die Schule kann von einer Ausnahmeregelung nicht absehen; die Frist ist streng."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Betrieb bekommt eine Geldbuße von 5.000 Euro für eine Ordnungswidrigkeit. Die Behörde begründet: zu schnell gefahren. Der Betriebsleiter war es nicht. Die Frist für Einspruch ist einen Monat. Er schreibt erst nach 35 Tagen. Ist der Einspruch zulässig?",
          "hinweis": "Zähle die Tage ab. Zu spät?",
          "felder": [
            {
              "label": "Einspruch zulässig?",
              "einheit": "ja=1, nein=0",
              "loesung": 0,
              "tol": 0
            }
          ],
          "erklaerung": "Nach 35 Tagen ist die Ein-Monats-Frist abgelaufen. Der Einspruch ist zu spät und wird nicht angenommen. Das ist streng, aber das Verwaltungsrecht schützt die Behörde vor endlosen Verfahren durch Fristen. Eine Ausnahme gibt es nur bei beachtlichem Grund (z. B. ärztlicher Notfall)."
        },
        {
          "typ": "wahl",
          "frage": "Ein Verwaltungsrichter sagt: „Die Behörde hat das Ermessen richtig genutzt, und ich stelle das nicht in Frage.“ Ist das normal?",
          "optionen": [
            {
              "t": "Ja: Der Richter prüft nur auf Ermessensfehler (sachfremd, Willkür), nicht ob er die gleiche Entscheidung hätte getroffen.",
              "ok": true
            },
            {
              "t": "Nein, der Richter muss die beste Lösung finden.",
              "ok": false,
              "warum": "Der Richter ist nicht der bessere Verwalter; er prüft auf Fehlerhaftigkeit."
            },
            {
              "t": "Nein, der Richter kann jede Entscheidung ändern.",
              "ok": false,
              "warum": "Das ist nicht wahr. Er darf nur fehlerhaft angewendete Norm aufheben."
            },
            {
              "t": "Ja, aber nur wenn es keine andere Meinung gibt.",
              "ok": false,
              "warum": "Es kommt nicht auf Meinung an, sondern auf Norm und Ermessensfehler."
            }
          ],
          "erklaerung": "Der Verwaltungsrichter ist Kontrollinstanz, nicht zweiter Verwalter. Er hebt Entscheidungen auf, wenn sie gegen Recht verstoßen, lässt sie aber stehen, wenn die Behörde Ermessen richtig genutzt hat, auch wenn er selbst anders entschieden hätte."
        }
      ]
    },
    {
      "id": "Vw5",
      "titel": "Mitwirkungsrechte im Verfahren",
      "dauer": "ca. 20 Min.",
      "quelle": "nach allgemeinem Verwaltungsrecht, Verfahrensgrundsätze; Fälle konstruiert",
      "lernziel": "Partizipation verstehen: Wem muss die Behörde zuhören?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Niemand wird ohne gehört verurteilt",
          "absaetze": [
            "Ein Grundsatz der Verwaltung ist: Bevor die Behörde eine Entscheidung trifft, die einen trifft, muss sie ihm Gelegenheit geben, sich zu äußern. Man nennt das „Partizipation“ oder „Anhörungsrecht“. Das steht im Gesetz.",
            "Unterschied: Ein betroffener Nachbar hat oft Mitwirkungsrecht (z. B. bei Baugenehmigungen). Eine zufällig interessierte Person nicht. Die Behörde muss prüfen, wer „betroffen“ ist. Das ist nicht immer einfach."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Wem muss die Behörde anhören, bevor sie entscheidet?",
          "kategorien": [
            "Anhörung erforderlich",
            "Anhörung nicht erforderlich"
          ],
          "items": [
            {
              "t": "Der Bauherr, der eine Genehmigung beantragt hat.",
              "k": 0
            },
            {
              "t": "Der Nachbar, der gegen die Baustelle klagen will.",
              "k": 0
            },
            {
              "t": "Der Passant, der daran vorbei läuft.",
              "k": 1
            },
            {
              "t": "Ein Naturschutzverband, wenn Natur betroffen ist.",
              "k": 0
            },
            {
              "t": "Ein Busunternehmer, den die Baustelle nichts angeht.",
              "k": 1
            }
          ],
          "hinweis": "Betroffen ist, wer ein rechtliches oder legitimes Interesse hat. Der Passant hat keines, der Busunternehmer auch nicht (es sei denn, die Strecke betroffen).",
          "erklaerung": "Lese die Gesetze: Wer hat ein Mitspracherecht? Baugesetzbuch für Nachbarn, Naturschutzgesetz für Verbände, Verwaltungsverfahrensgesetz für Beteiligte."
        },
        {
          "typ": "wahl",
          "frage": "Eine Stadt plant einen Fahrradweg. Sie hört den Einzelhandel an, nicht die Autofahrer. Ist das richtig?",
          "optionen": [
            {
              "t": "Das ist schwierig: Autofahrer sind möglicherweise gar nicht „betroffen“ (können umlegen), der Einzelhandel dagegen ja (Parkplätze fallen weg).",
              "ok": true
            },
            {
              "t": "Ja, Autofahrer sind nicht betroffen, da gibt es Alternativen.",
              "ok": false,
              "warum": "Das kann stimmen, aber im Einzelfall muss man prüfen."
            },
            {
              "t": "Nein, Autofahrer müssen beteiligt sein.",
              "ok": false,
              "warum": "Sie könnten Mitwirkungsrecht haben, wenn sie „betroffen“ sind."
            },
            {
              "t": "Es kommt auf das Parkplatz-Konzept an.",
              "ok": false,
              "warum": "Nicht ganz: Entscheidend ist nicht das Parkplatz-Konzept, sondern wer tatsächlich betroffen ist."
            }
          ],
          "erklaerung": "Mitwirkungsrecht entsteht, wenn jemand von der Entscheidung in seinen Rechten oder Interessen berührt wird. Das ist eine Einzelfall-Prüfung, nicht eine allgemeine Regel."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Vw6",
      "titel": "Ein Gesetzesvorhaben verhandeln (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Chemnitz, Bachelor Public Sector Management (2026). Das ist ein Verwaltungs-Studiengang für öffentliche Verwaltung auf den Ebenen Gemeinde, Land und Bund. Die Regelstudienzeit beträgt sechs Semester, Arbeitsbelastung pro Semester etwa 35 Stunden pro Woche.",
    "punkte": [
      "Im 1. Semester stehen Grundzüge des deutschen Staates, Gemeinderecht und allgemeines Verwaltungsrecht (Verwaltungshandeln, Verfahrensrecht).",
      "Das Studium verbindet Theorie (Wie funktioniert ein Rechtsstaat?) mit Handwerk (Welche Norm gilt wann?); Praxisstationen gehören dazu.",
      "Typische Orte für Praktika: Gemeinde, Landesbehörde, Bezirksregierung, Kommunale Unternehmen, Jobcenter.",
      "Zugang: allgemeine oder fachgebundene Hochschulreife; manche Bundesländer haben einen Numerus Clausus.",
      "Das Fach hat rund 19.448 Studierende, etwa 58 % Frauen und 4 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Das Studium hat 180 LP, also 5.400 Stunden insgesamt; pro Semester sind das 900 Stunden oder etwa 35 Stunden pro Woche über 26 Wochen."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Gesetze sind dein Werkzeug, nicht deine Schranke.",
        "Im Studium lernst du, Gesetze auszulegen und anzuwenden, nicht sie zu fürchten. Die Norm gibt dir Halt."
      ],
      [
        "Verfahren sind nicht böse gemeint.",
        "Sie wirken langsam, aber sie schützen die Beteiligten. Ohne Anhörung, Frist und Begründung entsteht Willkür."
      ],
      [
        "Rechtsicherheit braucht Eindeutigkeit.",
        "Wenn Zuständigkeiten unklar sind, entstehen Konflikte. Die Norm muss präzise sein."
      ],
      [
        "Ermessen ist eine Last und eine Chance.",
        "Spielraum ist wichtig für Fairness im Einzelfall, aber es birgt auch das Risiko der Willkür. Kontrolle ist nötig."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "0",
        ",",
        "9",
        " ",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "R",
        "e",
        "c",
        "h",
        "t",
        "s",
        "-",
        ",",
        " ",
        "W",
        "i",
        "r",
        "t",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "s",
        "-",
        " ",
        "u",
        "n",
        "d",
        " ",
        "S",
        "o",
        "z",
        "i",
        "a",
        "l",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "n",
        "u",
        "r",
        " ",
        "D",
        "e",
        "u",
        "t",
        "s",
        "c",
        "h",
        "e",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ")",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Öffentliche Verwaltung: Gemeinden, Landkreise, Länder, Bund, Behörden vor Ort.",
      "Kommunale Unternehmen: Stadtwerke, Verkehrbetriebe, Wohnungsbaugesellschaften.",
      "Verbände und Organisationen, die mit dem Staat zusammenarbeiten.",
      "Nichtadministrative Laufbahn: Viele Verwaltungsakademien bilden auf drei Ebenen aus (einfacher, mittlerer, höherer Dienst); ein reiner Jurist ist nicht nötig."
    ],
    "zahlen": [
      [
        "19.448",
        "Studierende der Verwaltungswissenschaft/-wesen (Wintersemester 2025/26)"
      ],
      [
        "6",
        "Semester Regelstudienzeit im Beispiel TU Chemnitz"
      ],
      [
        "30",
        "Leistungspunkte pro Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung Bachelor Public Sector Management, TU Chemnitz (2026); Einführungsbuch Bogumil/Jann, Verwaltung und Verwaltungswissenschaft in Deutschland (2007). Statistisches Bundesamt (Studierende, Wintersemester 2025/26)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "wirtschaftspaedagogik",
  "name": "Wirtschaftspädagogik",
  "farbe": "#7b6ba8",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M2 8h20M6 4v16M12 4v16M18 4v16M4 12l16-2v2l-16 2\"/><circle cx=\"6\" cy=\"10\" r=\"1.5\"/><circle cx=\"12\" cy=\"10\" r=\"1.5\"/><circle cx=\"18\" cy=\"10\" r=\"1.5\"/>",
  "dozent": "Prof. Böttcher",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert.",
  "kurz": "Handwerk und Betriebe unterrichten, Ausbildung planen.",
  "arbeitsweise": {
    "titel": "Wie Wirtschaftspädagogik arbeitet",
    "absaetze": [
      "Wirtschaftspädagogik ist das Fach für Berufsschullehrer und Ausbildungsmanager. Sie verbindet Betriebswirtschaft (Wie funktioniert ein Betrieb?) mit Pädagogik (Wie lehrt man Handwerk?) und Didaktik (Wie vermittelt man komplexe Inhalte?). Das Studium bereitet auf Berufsschulen vor, auf betriebliche Ausbildungsstätten und auf Organisations-Entwicklung.",
      "Im ersten Studienjahr wird das Doppelte gelernt: Wirtschaft und Lehren; das Praxissemester verbindet beides.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Ausbildungsberufe verstehen: Handwerk, Handel, Industrie.",
      "Den Lernenden als Person sehen: Lerntypen und Barrieren.",
      "Unterrichtsplanung: Von der Lernziel-Analyse zum Stundenablauf.",
      "Betriebliche Ausbildung dokumentieren: Ausbildungsplan und Prüfung.",
      "Digitalisierung in der Berufsausbildung: Wie ändert sich das Handwerk?"
    ],
    "fussnote": "Quellen: Studienordnung MA Wirtschaftspädagogik, TU Dresden (2026); Einführungsbuch Rebmann/Tenfelde, Berufs- und Wirtschaftspädagogik (2008). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Wp1",
      "titel": "Ein Ausbildungsberuf verstehen",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Ausbildungsordnungen (BBiG, HwO) und Berufsbilder; Beispiel Mechatroniker/in",
      "lernziel": "Die Struktur eines Ausbildungsberufs lesen: Ausbildungsinhalte, Prüfung, Spezialisierungen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jeder Beruf hat eine Ordnung",
          "absaetze": [
            "Die Ausbildungsordnung (AO) ist eine Verordnung, die beschreibt, was ein Lehrling im Betrieb und in der Berufsschule lernt. Sie hat vier Teile: Ausbildungsdauer, Ausbildungsziele, Ausbildungsinhalte (Fertigkeiten und Kenntnisse), Prüfungsanforderungen (Zwischen- und Abschlussprüfung).",
            "Ein Beispiel: Kauffrau/Kaufmann im Einzelhandel, 3 Jahre, Ausbildungsinhalte z. B. Warenwirtschaft, Kassenhandling, Kundenkommunikation, Rechnungswesen; Zwischen- und Abschlussprüfung schriftlich und praktisch."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welches Element gehört in welchen Teil der Ausbildungsordnung?",
          "paare": [
            {
              "links": "Drei Jahre, zweieinhalb Jahre oder länger.",
              "rechts": "Ausbildungsdauer"
            },
            {
              "links": "Der Lehrling kann an der Barkasse Zahlen und Überweisungen verbuchen.",
              "rechts": "Ausbildungsinhalte"
            },
            {
              "links": "Schriftliche Prüfung über 90 Minuten zum Thema Bestandteile eines Vertrags.",
              "rechts": "Prüfungsanforderungen"
            },
            {
              "links": "Der Betrieb ergänzt mit Spezialisierungen: Schwerpunkt Digital, Schwerpunkt Nachhaltige Rohstoffe.",
              "rechts": "Spezialisierungen (je Beruf verschieden)"
            },
            {
              "links": "Ein vergleichender Test zeigt, ob der Lehrling die Leistung erbracht hat.",
              "rechts": "Zwischen- oder Abschlussprüfung"
            }
          ],
          "erklaerung": "Jede AO hat einen gleichen Aufbau: Dauer, Ziele, Inhalte, Prüfung."
        },
        {
          "typ": "wahl",
          "frage": "Warum hat der Staat Ausbildungsordnungen und nicht jeder Betrieb trainiert, wie er will?",
          "optionen": [
            {
              "t": "Weil die Qualität standardisiert sein muss: Ein/e Mechatroniker/in soll überall die gleichen Fähigkeiten haben.",
              "ok": true
            },
            {
              "t": "Weil der Staat kontrollieren will.",
              "ok": false,
              "warum": "Kontrolle ist ein Teil, aber der Grund ist Qualitätssicherung."
            },
            {
              "t": "Weil Betriebe zu lange brauchen würden.",
              "ok": false,
              "warum": "Zeit ist ein Grund, aber nicht der Haupt-Grund."
            },
            {
              "t": "Weil es die Prüfung einfacher macht.",
              "ok": false,
              "warum": "Prüfung ist eine Folge, nicht der Grund für Standardisierung."
            }
          ],
          "erklaerung": "Ohne Standard könnte ein Lehrling überqualifiziert oder unterqualifiziert aus dem Betrieb gehen. Der Standard schützt den Lehrling, den Betrieb und die Gesellschaft."
        }
      ]
    },
    {
      "id": "Wp2",
      "titel": "Den Lernenden als Person sehen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach allgemeiner Pädagogik und Psychologie; Beispiele konstruiert",
      "lernziel": "Unterschiedliche Lerntypen und Barrieren im Handwerk erkennen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Nicht alle lernen gleich",
          "absaetze": [
            "Es gibt Lerntypen: Visuell (sieht ein Modell), Auditiv (hört Erklärung), kinästhetisch (macht selbst). Es gibt Lerngeschwindigkeiten: schnell, mittel, langsam. Es gibt Barrieren: Legasthenie, Dyskalkulie, körperliche Behinderung, psychische Belastung, kulturelles Vorwissen.",
            "Der Ausbildungsmeister muss bemerken, wenn ein Lehrling anders tickt, und differenzieren: andere Aufgaben, andere Tempo, andere Hilfsmittel, andere Lernorte (im Betrieb, zu Hause, in der Schule)."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Situation ist in der Ausbildung eine Barriere, welche ein Merkmal des Lernenden?",
          "kategorien": [
            "Eine Barriere, die Anpassung braucht",
            "Ein Merkmal, das man erkennt und differenziert"
          ],
          "items": [
            {
              "t": "Ein 19-Jähriger lernt kinästhetisch besser, wenn er selbst die Maschine bedient.",
              "k": 1
            },
            {
              "t": "Ein Lehrling hat Dyskalkulie und braucht Zahlenkarten statt Kopfrechnen.",
              "k": 0
            },
            {
              "t": "Eine Lehrling ist gehörlos und braucht einen Gebärdensprachdolmetscher.",
              "k": 0
            },
            {
              "t": "Ein Lehrling ist visuell, lernt Farben und Formen schneller als Text.",
              "k": 1
            },
            {
              "t": "Ein Lehrling hat ADHS und ist unruhig, wenn er nicht bewegt werden kann.",
              "k": 0
            }
          ],
          "hinweis": "Barrieren sind Dinge, die man anpassen muss. Merkmale sind Dinge, die man nutzt.",
          "erklaerung": "Heuristik: Wer profitiert von einer Anpassung oder Hilfsmittel, und wer schadet, wenn es wegfällt?"
        },
        {
          "typ": "rechnen",
          "frage": "Eine Berufsschule mit 480 Lehrlingen schätzt: 10 % haben eine Lernbehinderung (Dyskalkulie, Legasthenie), 5 % sind körperlich behindert, 2 % sind psychisch belastet (Depression, Angststörung). 15 % sind Schüler mit Migrationshintergrund, die Deutsch als Zweitsprache lernen. Wie viele Lehrlinge brauchen ein differenziertes Angebot?",
          "hinweis": "Addiere die Prozente: 10 + 5 + 2 + 15. Aber pass auf Überschneidungen auf.",
          "felder": [
            {
              "label": "Lehrling mit Lernbehinderung",
              "einheit": "Lehrling",
              "loesung": 48,
              "tol": 0
            },
            {
              "label": "Lehrling mit körperlicher Behinderung",
              "einheit": "Lehrling",
              "loesung": 24,
              "tol": 0
            },
            {
              "label": "Lehrling mit psychischer Belastung",
              "einheit": "Lehrling",
              "loesung": 10,
              "tol": 0
            },
            {
              "label": "Lehrling mit DaZ (vereinfacht)",
              "einheit": "Lehrling",
              "loesung": 72,
              "tol": 0
            },
            {
              "label": "Total etwa",
              "einheit": "Lehrling",
              "loesung": 150,
              "tol": 20
            }
          ],
          "erklaerung": "480 · 0,10 = 48; 480 · 0,05 = 24; 480 · 0,02 = 10; 480 · 0,15 = 72. Ohne Überschneidungen: 48 + 24 + 10 + 72 = 154. Mit Überschneidungen (z. B. Legasthenie + Migration) weniger. Eine konservative Schätzung: 150. Das ist ein Drittel der Klasse, die Differenzierung braucht."
        },
        {
          "typ": "wahl",
          "frage": "Ein Meister sagt: Manche Lehrlinge sind einfach faul, wenn sie nicht verstehen. Ist das fair?",
          "optionen": [
            {
              "t": "Nein: Es könnte eine Barriere sein (zu schnell erklärt, nicht visuelle Anschauung, Angst vor Fehlern).",
              "ok": true
            },
            {
              "t": "Ja, Fleiß ist wichtig.",
              "ok": false,
              "warum": "Fleiß hilft, aber nicht ohne Verständnis."
            },
            {
              "t": "Es kommt auf den Beruf an.",
              "ok": false,
              "warum": "Das ist nicht die Frage."
            },
            {
              "t": "Nein, aber nur Talent ist entscheidend.",
              "ok": false,
              "warum": "Talent und Methoden zusammen."
            }
          ],
          "erklaerung": "Faulheit ist oft eine Reaktion auf Frustration oder das Gefühl, nicht verstanden zu werden. Der Meister sollte verschiedene Wege versuchen, bevor er auf Faulheit schließt."
        }
      ]
    },
    {
      "id": "Wp3",
      "titel": "Unterricht planen und durchführen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach allgemeiner Didaktik, Stundenplanung; Beispiel Kaufleute im Einzelhandel",
      "lernziel": "Eine Unterrichtsstunde von der Zielformulierung bis zur Erfolgskontrolle planen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Die vier Fragen der Didaktik",
          "absaetze": [
            "Warum unterrichte ich das (Ziel)? Was unterrichte ich (Inhalte)? Wie unterrichte ich (Methoden)? Wie prüfe ich den Erfolg (Evaluation)?",
            "Ein Beispiel: Ziel: Der Lehrling kann ein Rezept bei gegebenen Preis-Vorgaben kalkulieren. Inhalte: Rohstoffe, Gewicht, Preis, Zubereitung. Methoden: Demo, Partnerarbeit, eigene Rechnung. Prüfung: Der Schüler kalkuliert ein neues Rezept."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Stundenplanung hat folgende Teile: 5 Min. Einstieg, 15 Min. Erklärung mit Beispiel, 20 Min. Partnerarbeit, 10 Min. Präsentation und Feedback. Wie lange dauert die Stunde insgesamt? Bleibt Zeit für Wiederholung?",
          "hinweis": "Addiere: 5 + 15 + 20 + 10. Eine Schulstunde ist üblicherweise 45 Minuten.",
          "felder": [
            {
              "label": "Dauer der Stunde",
              "einheit": "Minuten",
              "loesung": 50,
              "tol": 0
            },
            {
              "label": "Überlauf?",
              "einheit": "ja=1, nein=0",
              "loesung": 1,
              "tol": 0
            }
          ],
          "erklaerung": "Summe: 5 + 15 + 20 + 10 = 50 Minuten. Eine Stunde ist 45 Minuten. Die Planung ist 5 Minuten zu lang. Entweder Erklärung kürzen (13 statt 15 Min.) oder Partnerarbeit kürzen (18 statt 20 Min.)."
        },
        {
          "typ": "zuordnen",
          "frage": "Welcher Lernmoment gehört zu welcher Phase?",
          "paare": [
            {
              "links": "Der Lehrer zeigt ein Beispiel einer Preis-Erhöhung von 20 %; ein Schüler macht es vor.",
              "rechts": "Erklärung"
            },
            {
              "links": "Zwei Schüler arbeiten zusammen und kalkulieren eine neue Rezept (Kartoffelsalat statt Nudelsalat).",
              "rechts": "Partnerarbeit"
            },
            {
              "links": "Ein Schüler präsentiert sein Ergebnis an der Tafel, die Klasse korrigiert gemeinsam.",
              "rechts": "Präsentation und Feedback"
            },
            {
              "links": "Der Lehrer fragt: Was wisst ihr über Verkaufspreise? Ein Schüler sagt: Zu hoch, keiner kauft.",
              "rechts": "Einstieg"
            }
          ],
          "erklaerung": "Jede Phase hat eine Aufgabe: Interesse wecken, lernen, üben, zeigen, verbessern. Die Balance ist wichtig."
        },
        {
          "typ": "wahl",
          "frage": "Ein Lehrer plant eine 45-Minuten-Stunde und gibt am Ende keine Zeit für Feedback. Warum ist das ein Fehler?",
          "optionen": [
            {
              "t": "Ohne Feedback weiß der Schüler nicht, ob sein Verständnis richtig ist, und der Lehrer sieht nicht, was nicht verstanden wurde.",
              "ok": true
            },
            {
              "t": "Weil die Schüler zu müde sind.",
              "ok": false,
              "warum": "Das ist kein Grund für fehlende Prüfung."
            },
            {
              "t": "Weil Feedback Zeit für die nächste Stunde ist.",
              "ok": false,
              "warum": "Nein, Feedback muss in die Stunde selbst."
            },
            {
              "t": "Weil der Stoff zu viel ist.",
              "ok": false,
              "warum": "Das ist ein Grund, den Stoff zu reduzieren, nicht die Prüfung zu streichen."
            }
          ],
          "erklaerung": "Ohne Feedback entsteht eine Lücke zwischen Plan und Realität. Der Lehrer weiß nicht, ob Präsentation und Partnerarbeit fruchtbar waren."
        }
      ]
    },
    {
      "id": "Wp4",
      "titel": "Ausbildung dokumentieren und prüfen",
      "dauer": "ca. 25 Min.",
      "quelle": "nach BBiG, Ausbildungsordnungen und Prüfungsregeln; Beispiele konstruiert",
      "lernziel": "Ausbildungspläne schreiben und Zwischen-/Abschlussprüfungen verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Jeder Betrieb muss einen Plan haben",
          "absaetze": [
            "Der Ausbildungsplan beschreibt, welche Fertigkeiten und Kenntnisse der Lehrling in welcher Zeit und an welchem Ort (Betrieb, Berufsschule, überbetriebliche Stätte) lernt. Der Plan muss mit der Ausbildungsordnung (AO) übereinstimmen und wird dem Lehrling zu Ausbildungsbeginn ausgehändigt.",
            "Die Prüfungen sind staatlicherseits reguliert: Zwischen-Prüfung etwa zur Hälfte der Ausbildungszeit, Abschlussprüfung am Ende. Eine Fachperson prüft, nicht nur der Betriebsmeister."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Betrieb mit 60 Lehrlingen hat eine Personalquote: Für jeden Ausbilder dürfen höchstens fünf Lehrlinge zuständig sein (Handwerk 1:3, Industrie 1:5). Wie viele Ausbilder braucht der Betrieb mindestens?",
          "hinweis": "60 Lehrlinge geteilt durch 5 pro Ausbilder.",
          "felder": [
            {
              "label": "Ausbilder mindestens",
              "einheit": "Personen",
              "loesung": 12,
              "tol": 0
            }
          ],
          "erklaerung": "60 : 5 = 12 Ausbilder. Das ist ein Mindest-Verhältnis. Wenn jeder Ausbilder 20 Lehrlinge hätte, würde die Ausbildungsqualität sinken."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Abschlussprüfung hat drei Teile: Schriftlich (120 Minuten), praktisch (90 Minuten), und Präsentation eines Projekts (30 Minuten Vorbereitung, 10 Minuten Präsentation). Die Gewichtung ist: Schriftlich 40 %, Praktisch 50 %, Projekt 10 %. Ein Prüfling erreicht Schriftlich 65 Punkte (von 100), Praktisch 72 Punkte, Projekt 55 Punkte. Wie ist die Gesamtnote?",
          "hinweis": "Gewichtung: 0,4 · 65 + 0,5 · 72 + 0,1 · 55.",
          "felder": [
            {
              "label": "Gesamtnote",
              "einheit": "Punkte",
              "loesung": 67.5,
              "tol": 0.5
            }
          ],
          "erklaerung": "0,4 · 65 = 26; 0,5 · 72 = 36; 0,1 · 55 = 5,5. Summe: 26 + 36 + 5,5 = 67,5. Die Gesamtnote ist 67,5 Punkte. Die Noten-Skala: 90–100 = 1, 80–90 = 2, 70–80 = 3, 60–70 = 4, 50–60 = 5, unter 50 = 6. Die Note ist also 4 (Ausreichend). Ein bestandenes Examen, aber nicht gut."
        },
        {
          "typ": "wahl",
          "frage": "Eine Prüferin sagt beim mündlichen Prüfungsgespräch: Du antwortest zu schnell, das wirkt unsicher. Ist das fair?",
          "optionen": [
            {
              "t": "Teilweise: Das Prüfungs-Verhalten ist ein Merkmal, aber die Prüferin sollte auf den Inhalt prüfen, nicht die Geschwindigkeit.",
              "ok": true
            },
            {
              "t": "Ja, Tempo ist ein Merkmal von Kompetenz.",
              "ok": false,
              "warum": "Nicht direkt; auch langsame Denker sind kompetent."
            },
            {
              "t": "Nein, nur Inhalte zählen.",
              "ok": false,
              "warum": "Ausdrucksfähigkeit ist auch wichtig, aber nicht Tempo."
            },
            {
              "t": "Nein, aber die Prüferin hat Recht auf Eindruck.",
              "ok": false,
              "warum": "Der Eindruck ist nicht das Prüfungskriterium; der Inhalt ist."
            }
          ],
          "erklaerung": "Prüfungen sollten auf Fähigkeiten prüfen, nicht auf Temperament oder Stil. Eine schnelle Antwort kann falsch sein, eine langsame richtig. Die Prüferin sollte nachfragen, nicht urteilen."
        }
      ]
    },
    {
      "id": "Wp5",
      "titel": "Digitalisierung in der Berufsausbildung",
      "dauer": "ca. 20 Min.",
      "quelle": "nach allgemeiner Digitalisierungs-Didaktik; Beispiele konstruiert",
      "lernziel": "Wie verändert sich das Handwerk durch Digitalität? Wie lehrt man es?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Handwerk ist nicht mehr analog",
          "absaetze": [
            "Ein Elektroinstallateur braucht heute nicht nur Schaltpläne auf Papier, sondern auch CAD-Software. Ein Friseur nutzt Farb-Mischer-Apps. Ein Koch kalkuliert Nährstoffe mit Datenbank-Tools. Die Ausbildung muss sich anpassen.",
            "Gleichzeitig bleibt das Handwerk wörtlich: die Feinmotorik, das Material-Verständnis, die Erfahrung können nicht nur virtuell gelernt werden. Blended Learning (halb digital, halb vor Ort) wird zum Standard."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Welche Fähigkeit ist rein digital zu lernen, welche hybrid (digital + vor Ort)?",
          "kategorien": [
            "Rein digital möglich",
            "Hybrid (digital + vor Ort) notwendig"
          ],
          "items": [
            {
              "t": "Wie man eine CNC-Maschine bedient: Software verstehen, Code lesen.",
              "k": 1
            },
            {
              "t": "Wie man Holz richtig zuspricht: Kraft, Winkel, Material-Verhalten spüren.",
              "k": 1
            },
            {
              "t": "Wie man ein Video eines komplexen Prozesses dreht und dokumentiert.",
              "k": 0
            },
            {
              "t": "Wie man Messungen durchführt und fehlerfrei dokumentiert.",
              "k": 1
            },
            {
              "t": "Wie man mit Frust umgeht, wenn etwas schiefgeht (Resilienz im Handwerk).",
              "k": 1
            }
          ],
          "hinweis": "Kognitives Wissen kann digital sein. Motorische Fertigkeiten, Reflexe und Resilienz brauchen Praxis vor Ort.",
          "erklaerung": "Digital = Theorie, Praxis = Hand. Kombinieren ist das neue Handwerk."
        },
        {
          "typ": "wahl",
          "frage": "Eine Schule bietet einen Online-Kurs über Maschinenbau-Grundlagen an. 40 % der Lehrlinge bestehen die Online-Prüfung, aber nur 10 % behalten das Wissen ein Jahr später. Warum?",
          "optionen": [
            {
              "t": "Weil Online-Learning ohne praktische Wiederholung schnell vergessen wird. Handwerk braucht Wieder-Erlebnis.",
              "ok": true
            },
            {
              "t": "Weil Online-Prüfungen zu einfach sind.",
              "ok": false,
              "warum": "Das könnte ein Grund sein, ist aber nicht der Haupt-Grund."
            },
            {
              "t": "Weil die Lehrlinge faul sind.",
              "ok": false,
              "warum": "Das ist nicht fair; es ist ein Lernpsychologie-Problem."
            },
            {
              "t": "Weil Maschinenbau zu schwer ist.",
              "ok": false,
              "warum": "Nein, die Frage ist das Lernformat."
            }
          ],
          "erklaerung": "Ohne praktische Anwendung sinkt die Merkleistung nach Wochen stark ab. Digitale Inhalte müssen in Praxis-Projekte führen, sonst bleibt nichts."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Wp6",
      "titel": "Ein Drehbuch für eine Unterrichtsstunde schreiben (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Master Wirtschaftspädagogik (2026). Das ist ein reines Pädagogik-Masterstudium für Berufsschullehrer, Ausbildungsmanager und Organisations-Entwickler. Regelstudienzeit vier Semester, 120 Leistungspunkte, etwa 35 Stunden pro Woche.",
    "punkte": [
      "Im 1. Semester stehen Einführung in die Wirtschaftspädagogik, Didaktik beruflicher Lehr-Lernprozesse, Handwerk und Handelsberufe, Psychologie des Lernens.",
      "Ein Praxis-Semester in einem Betrieb oder einer Schule ist Teil des Plans.",
      "Typische Orte: Berufsschulen, Betriebe (Ausbildungsabteilung), Verbände, Bildungsträger, Hochschulen.",
      "Der Master führt zu Lehramt an Berufsschulen (mit Referendariat) oder zu Positionen in Ausbildungsmanagement und Organisations-Entwicklung.",
      "Das Fach hat rund 5.312 Studierende, etwa 62 % Frauen und 5 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. Das Masterstudium hat 120 LP, also 3.600 Stunden insgesamt; pro Semester etwa 900 Stunden oder 35 Stunden pro Woche über 26 Wochen."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Handwerk ist nicht Wissen, sondern Können mit Verständnis.",
        "Dein Job ist nicht, Stoff zu unterrichten, sondern Lernende zu befähigen."
      ],
      [
        "Pädagogik ist angewandte Psychologie.",
        "Es reicht nicht, einen Stoff zu kennen; du musst verstehen, wie Menschen lernen."
      ],
      [
        "Unterschiede sind die Norm, nicht die Ausnahme.",
        "In jeder Klasse sind Lernende mit unterschiedlichen Tempo, Barrieren, Interessen. Das ist kein Problem; es ist der Alltag."
      ],
      [
        "Prüfungen sind Kontrolle, nicht Strafe.",
        "Sie zeigen dir, wo du nächste Woche anknüpfen musst, nicht wo der Schüler schlecht ist."
      ],
      [
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        ":",
        " ",
        "1",
        "0",
        ",",
        "9",
        "%",
        " ",
        "f",
        "r",
        "ü",
        "h",
        "e",
        "r",
        " ",
        "A",
        "b",
        "b",
        "r",
        "u",
        "c",
        "h",
        " ",
        "i",
        "n",
        " ",
        "d",
        "e",
        "r",
        " ",
        "F",
        "ä",
        "c",
        "h",
        "e",
        "r",
        "g",
        "r",
        "u",
        "p",
        "p",
        "e",
        " ",
        "R",
        "e",
        "c",
        "h",
        "t",
        "s",
        "-",
        ",",
        " ",
        "W",
        "i",
        "r",
        "t",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "s",
        "-",
        " ",
        "u",
        "n",
        "d",
        " ",
        "S",
        "o",
        "z",
        "i",
        "a",
        "l",
        "w",
        "i",
        "s",
        "s",
        "e",
        "n",
        "s",
        "c",
        "h",
        "a",
        "f",
        "t",
        "e",
        "n",
        " ",
        "(",
        "D",
        "e",
        "s",
        "t",
        "a",
        "t",
        "i",
        "s",
        ",",
        " ",
        "S",
        "c",
        "h",
        "ä",
        "t",
        "z",
        "u",
        "n",
        "g",
        ",",
        " ",
        "n",
        "u",
        "r",
        " ",
        "D",
        "e",
        "u",
        "t",
        "s",
        "c",
        "h",
        "e",
        ",",
        " ",
        "B",
        "a",
        "c",
        "h",
        "e",
        "l",
        "o",
        "r",
        ",",
        " ",
        "S",
        "t",
        "u",
        "d",
        "i",
        "e",
        "n",
        "j",
        "a",
        "h",
        "r",
        " ",
        "2",
        "0",
        "2",
        "1",
        ")",
        "."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Berufsschulen und Berufskollegs: Lehrer, Schulleitung, Didaktik-Entwicklung.",
      "Betriebliche Ausbildung: Ausbildungsmeister/in, Ausbildungsleitung, Personalentwicklung.",
      "Verbände und Kammern: Ausbildungsordnung entwickeln, Prüfungen durchführen, Beratung.",
      "Bildungsträger und Erwachsenenbildung: Umschulungen, Weiterbildungen, Projekte.",
      "Nachbar-Felder: Organisations-Entwicklung, HR-Entwicklung, Coaching."
    ],
    "zahlen": [
      [
        "5.312",
        "Studierende der Wirtschaftspädagogik (Wintersemester 2025/26)"
      ],
      [
        "4",
        "Semester Regelstudienzeit im Beispiel TU Dresden (Master)"
      ],
      [
        "30",
        "Leistungspunkte pro Semester"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung MA Wirtschaftspädagogik, TU Dresden (2026); Rebmann/Tenfelde, Berufs- und Wirtschaftspädagogik (2008). Statistisches Bundesamt (Studierende, Wintersemester 2025/26). Bundesinstitut für Berufsbildung (BBiG und Handwerksordnung HwO, aktuelle Fassungen)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "wirtschaftsrecht",
  "name": "Wirtschaftsrecht",
  "farbe": "#2c6e8f",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 3v18M7 21h10M5 7h14\"/><path d=\"M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z\"/>",
  "dozent": "Frau Dr. Brenner",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Keine Rechtsberatung; die Beispiele sind konstruiert, die Zinssätze erfunden.",
  "kurz": "Verträge, Fristen und Firmen genau nach Gesetz.",
  "arbeitsweise": {
    "titel": "Wie Wirtschaftsrecht arbeitet",
    "absaetze": [
      "Wirtschaftsrecht verbindet Zivilrecht (Verträge, Schuldrecht) mit Handels- und Gesellschaftsrecht. Man liest Gesetze genau, zerlegt einen Fall in Voraussetzungen und rechnet Fristen und Beträge aus. Die Beispiele dieser Seite benutzen BGB, HGB und GmbHG im Wortlaut.",
      "Als Beispiel dient der Studiengang Law in Context der TU Dresden (Bachelor of Laws, Juristische Fakultät, Studienordnung 2017). Er heißt nicht Wirtschaftsrecht, hat aber Unternehmensrecht im Pflichtbereich. Andere Hochschulen bieten einen Studiengang Wirtschaftsrecht an; die Ordnung dort kann abweichen.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Vertragsschluss: Angebot und Annahme mit dem Gesetz in der Hand.",
      "Fristen rechnen: Verjährung bei Forderungen und Mängeln.",
      "Zinsen berechnen: Verzug zwischen Unternehmern und mit Verbrauchern.",
      "Eine GmbH gründen: Stammkapital, Einzahlung, Geschäftsanteile.",
      "Unter Kaufleuten gilt eine Rügepflicht: das Handelsgesetzbuch genau lesen."
    ],
    "fussnote": "Quellen: Studienordnung Bachelor Law in Context, TU Dresden (2017); Bürgerliches Gesetzbuch §§ 130, 147, 195, 199, 288, 438; GmbHG §§ 5, 7; HGB § 377 (alle Gesetze im Wortlaut aus books/wirtschaftsrecht/quellen-frei). In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Wr1",
      "titel": "Angebot und Annahme",
      "dauer": "ca. 15 Min.",
      "quelle": "nach BGB §§ 130, 147 (Antrag, Annahmefrist, Zugang); Fälle konstruiert",
      "lernziel": "Einen Vertrag in Angebot und Annahme zerlegen und die Annahmefrist bestimmen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Ein Vertrag besteht aus zwei Erklärungen",
          "absaetze": [
            "Ein Vertrag kommt zustande, wenn eine Seite einen Antrag macht und die andere ihn annimmt. Das Gesetz sagt, wie lange man annehmen kann: Dem Anwesenden gemachte Anträge, auch am Telefon, kann man nur sofort annehmen (§ 147 Abs. 1). Einem Abwesenden gegenüber gilt die Annahme bis zu dem Zeitpunkt, in dem der Antragende die Antwort unter regelmäßigen Umständen erwarten darf (§ 147 Abs. 2).",
            "Eine Willenserklärung gegenüber Abwesenden wird wirksam, wenn sie dem anderen zugeht (§ 130 Abs. 1). Sie wird nicht wirksam, wenn vorher oder gleichzeitig ein Widerruf zugeht."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne jedem Fall die richtige Aussage zu.",
          "paare": [
            {
              "links": "Am Telefon bietet A dem B einen Gebrauchtwagen für 8.000 Euro an. B sagt am nächsten Tag zu.",
              "rechts": "Zu spät, die Annahme hätte sofort erfolgen müssen."
            },
            {
              "links": "A schickt B einen Brief mit einem Angebot. B antwortet nach zwei Tagen per Post.",
              "rechts": "Kann noch rechtzeitig sein, wenn A die Antwort dann erwarten darf."
            },
            {
              "links": "A sendet ein Angebot per Brief und gleich danach einen Widerruf, der früher zugeht.",
              "rechts": "Das Angebot wird nicht wirksam."
            },
            {
              "links": "A erklärt B persönlich, er biete ihm sein Rad für 50 Euro an. B sagt sofort: Abgemacht.",
              "rechts": "Der Vertrag ist zustande gekommen."
            }
          ],
          "erklaerung": "Anwesende müssen sofort annehmen, Abwesende innerhalb der Frist, in der der Antragende eine Antwort erwarten darf. Geht ein Widerruf vorher oder gleichzeitig zu, wird die Erklärung nicht wirksam."
        },
        {
          "typ": "wahl",
          "frage": "Warum sagt § 147 nicht einfach „drei Tage“ für Abwesende?",
          "optionen": [
            {
              "t": "Weil es auf die Umstände ankommt: Entfernung, Art der Übermittlung und Wichtigkeit des Geschäfts bestimmen, wann man eine Antwort erwarten darf.",
              "ok": true
            },
            {
              "t": "Weil der Gesetzgeber keine Fristen mag.",
              "ok": false,
              "warum": "Das Gesetz kennt viele feste Fristen; hier ist eine flexible Frist gewollt."
            },
            {
              "t": "Weil Briefe immer genau einen Tag brauchen.",
              "ok": false,
              "warum": "Die Übermittlungsdauer ist gerade nicht immer gleich."
            },
            {
              "t": "Weil für Abwesende gar keine Frist gilt.",
              "ok": false,
              "warum": "Es gibt eine Frist, sie ergibt sich aus den Umständen."
            }
          ],
          "erklaerung": "Das Gesetz stellt auf die „regelmäßigen Umstände“ ab. Bei einer E-Mail rechnet man mit Stunden, bei einem Brief mit einigen Tagen."
        }
      ]
    },
    {
      "id": "Wr2",
      "titel": "Wann verjährt der Anspruch?",
      "dauer": "ca. 20 Min.",
      "quelle": "nach BGB §§ 195, 199 Abs. 1 (regelmäßige Verjährung), § 438 Abs. 1 Nr. 3 und Abs. 2 (Mängelansprüche); Daten konstruiert",
      "lernziel": "Fristbeginn und Fristende bei der regelmäßigen Verjährung und bei Sachmängeln bestimmen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Zwei Fristen, zwei Anfänge",
          "absaetze": [
            "Die regelmäßige Verjährungsfrist beträgt drei Jahre (§ 195). Sie beginnt mit dem Schluss des Jahres, in dem der Anspruch entstanden ist und der Gläubiger von den Umständen und der Person des Schuldners Kenntnis erlangt hat oder erlangen müsste (§ 199 Abs. 1).",
            "Mängelansprüche beim Kauf verjähren nach § 438 Abs. 1 Nr. 3 in zwei Jahren, bei einem Bauwerk in fünf Jahren (Nr. 2). Die Frist beginnt bei beweglichen Sachen mit der Ablieferung (Abs. 2)."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Ein Kunde hat am 10. März 2023 eine Rechnung über 4.800 Euro nicht bezahlt. Der Händler kennt Kunden und Rechnung. In welchem Jahr beginnt die Verjährungsfrist? Wie lange läuft sie in Jahren? In welchem Jahr endet sie (mit dem Ablauf des 31. Dezember)?",
          "hinweis": "Die Frist beginnt erst am Jahresende, nicht am Tag des Anspruchs. Addiere die Jahre vom Jahresende an.",
          "felder": [
            {
              "label": "Beginn im Jahr (zum Jahresende)",
              "einheit": "Jahr",
              "loesung": 2023,
              "tol": 0
            },
            {
              "label": "Dauer",
              "einheit": "Jahre",
              "loesung": 3,
              "tol": 0
            },
            {
              "label": "Ende im Jahr",
              "einheit": "Jahr",
              "loesung": 2026,
              "tol": 0
            }
          ],
          "erklaerung": "Anspruch 2023 entstanden, Frist beginnt mit dem Schluss des Jahres 2023 (31.12.2023) und läuft drei Jahre bis zum 31.12.2026. Wer am 5. Januar 2027 klagt, trifft auf die Einrede der Verjährung."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Maschine wird am 15. Mai 2024 abgeliefert. Nach wie vielen Jahren verjähren die Mängelansprüche (bewegliche Sache)? In welchem Jahr endet die Frist? Wie viele Monate sind das insgesamt?",
          "hinweis": "Nr. 3: zwei Jahre ab Ablieferung.",
          "felder": [
            {
              "label": "Dauer",
              "einheit": "Jahre",
              "loesung": 2,
              "tol": 0
            },
            {
              "label": "Ende im Jahr",
              "einheit": "Jahr",
              "loesung": 2026,
              "tol": 0
            },
            {
              "label": "Dauer in Monaten",
              "einheit": "Monate",
              "loesung": 24,
              "tol": 0
            }
          ],
          "erklaerung": "Zwei Jahre ab dem 15.05.2024 ergeben das Fristende am 15.05.2026. 2 · 12 = 24 Monate. Bei arglistig verschwiegenem Mangel gilt stattdessen die regelmäßige Frist (§ 438 Abs. 3)."
        },
        {
          "typ": "wahl",
          "frage": "Ein Verkäufer hat einen Mangel arglistig verschwiegen. Was gilt für die Verjährung?",
          "optionen": [
            {
              "t": "Es gilt die regelmäßige Frist von drei Jahren, die erst mit dem Jahresende und der Kenntnis des Käufers beginnt.",
              "ok": true
            },
            {
              "t": "Es bleibt bei zwei Jahren ab Ablieferung.",
              "ok": false,
              "warum": "Bei Arglist verweist § 438 Abs. 3 auf die regelmäßige Verjährung."
            },
            {
              "t": "Der Anspruch verjährt nie.",
              "ok": false,
              "warum": "Auch hier gibt es Fristen, nur die längeren der §§ 195, 199."
            },
            {
              "t": "Die Frist halbiert sich.",
              "ok": false,
              "warum": "Das Gesetz kürzt hier nichts."
            }
          ],
          "erklaerung": "§ 438 Abs. 3: Hat der Verkäufer den Mangel arglistig verschwiegen, verjähren die Ansprüche in der regelmäßigen Frist (bei Bauwerken nicht vor Ablauf der fünf Jahre)."
        }
      ]
    },
    {
      "id": "Wr3",
      "titel": "Verzugszinsen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach BGB § 288 Abs. 1 und 2 (Verzugszinssatz 5 bzw. 9 Prozentpunkte über dem Basiszinssatz); Beträge und Basiszinssatz konstruiert",
      "lernziel": "Den Verzugszinssatz je nach Beteiligten bestimmen und Zinsen berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wer zu spät zahlt, zahlt mehr",
          "absaetze": [
            "Eine Geldschuld ist im Verzug zu verzinsen. Der Satz beträgt fünf Prozentpunkte über dem Basiszinssatz (§ 288 Abs. 1). Bei Rechtsgeschäften, an denen kein Verbraucher beteiligt ist, sind es für Entgeltforderungen neun Prozentpunkte über dem Basiszinssatz (§ 288 Abs. 2).",
            "Der Basiszinssatz ändert sich halbjährlich. In dieser Aufgabe wird er mit 2,5 Prozent angenommen. Er ist erfunden, damit die Zahlen einfach bleiben."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Eine Firma bezahlt die Rechnung einer anderen Firma über 12.000 Euro nicht. Wie hoch ist der Verzugszinssatz (in Prozent)? Wie hoch sind die Zinsen für ein volles Jahr (in Euro)? Und für ein Vierteljahr?",
          "hinweis": "Beide sind Unternehmer, es geht um eine Entgeltforderung: Absatz 2. Zinssatz: 2,5 + 9. Zins für ein Jahr: Betrag mal Zinssatz.",
          "felder": [
            {
              "label": "Zinssatz",
              "einheit": "%",
              "loesung": 11.5,
              "tol": 0
            },
            {
              "label": "Zinsen für ein Jahr",
              "einheit": "€",
              "loesung": 1380,
              "tol": 0
            },
            {
              "label": "Zinsen für ein Vierteljahr",
              "einheit": "€",
              "loesung": 345,
              "tol": 0
            }
          ],
          "erklaerung": "2,5 + 9 = 11,5 Prozent. 12.000 · 0,115 = 1.380 Euro im Jahr, ein Viertel davon sind 345 Euro."
        },
        {
          "typ": "rechnen",
          "frage": "Dieselbe Rechnung über 12.000 Euro wird von einem Verbraucher nicht gezahlt. Wie hoch ist jetzt der Zinssatz (in Prozent)? Wie hoch sind die Zinsen für ein Vierteljahr (in Euro)?",
          "hinweis": "Bei Verbrauchern gilt Absatz 1: fünf Prozentpunkte. 12.000 · Zinssatz : 4.",
          "felder": [
            {
              "label": "Zinssatz",
              "einheit": "%",
              "loesung": 7.5,
              "tol": 0
            },
            {
              "label": "Zinsen für ein Vierteljahr",
              "einheit": "€",
              "loesung": 225,
              "tol": 0
            }
          ],
          "erklaerung": "2,5 + 5 = 7,5 Prozent. 12.000 · 0,075 : 4 = 225 Euro. Der Unterschied zum Fall unter Unternehmern liegt bei 120 Euro im Vierteljahr."
        },
        {
          "typ": "wahl",
          "frage": "Warum sind die Zinsen unter Unternehmern höher als bei Verbrauchern?",
          "optionen": [
            {
              "t": "Weil das Gesetz Unternehmer im Geschäftsverkehr strenger an pünktliche Zahlung bindet und der Verbraucher mehr geschützt wird.",
              "ok": true
            },
            {
              "t": "Weil der Basiszinssatz für Unternehmer höher ist.",
              "ok": false,
              "warum": "Der Basiszinssatz ist derselbe, nur der Aufschlag unterscheidet sich."
            },
            {
              "t": "Weil Verbraucher nie in Verzug geraten können.",
              "ok": false,
              "warum": "Auch Verbraucher können in Verzug geraten, es gilt der Satz nach Absatz 1."
            },
            {
              "t": "Weil Entgeltforderungen immer zehn Prozent betragen.",
              "ok": false,
              "warum": "Der Satz richtet sich nach dem Basiszinssatz plus Aufschlag."
            }
          ],
          "erklaerung": "Das Gesetz unterscheidet nach den Beteiligten: Kein Verbraucher beteiligt, dann Basiszinssatz plus 9 Prozentpunkte, sonst plus 5."
        }
      ]
    },
    {
      "id": "Wr4",
      "titel": "Eine GmbH gründen",
      "dauer": "ca. 20 Min.",
      "quelle": "nach GmbHG § 5 Abs. 1 bis 3 (Stammkapital, Geschäftsanteile) und § 7 Abs. 2 (Mindesteinzahlung); Zahlen konstruiert",
      "lernziel": "Stammkapital, Geschäftsanteile und die Mindesteinzahlung bei der Anmeldung berechnen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Mindestkapital und erste Einzahlung",
          "absaetze": [
            "Das Stammkapital einer GmbH muss mindestens 25.000 Euro betragen (§ 5 Abs. 1). Die Nennbeträge der Geschäftsanteile lauten auf volle Euro; ihre Summe muss dem Stammkapital entsprechen (§ 5 Abs. 2 und 3).",
            "Bei der Anmeldung zum Handelsregister muss auf jeden Anteil mindestens ein Viertel eingezahlt sein, insgesamt mindestens die Hälfte des Mindeststammkapitals (§ 7 Abs. 2). Es zählen also zwei Bedingungen zugleich."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Drei Gründer halten Anteile von 30.000, 20.000 und 10.000 Euro. Wie hoch ist das Stammkapital? Wie viel muss mindestens auf alle Anteile zusammen eingezahlt sein, wenn man ein Viertel jedes Anteils rechnet? Wie viel verlangt die Hälfte des Mindeststammkapitals?",
          "hinweis": "Addiere die Anteile. Ein Viertel der Summe. Die Hälfte von 25.000.",
          "felder": [
            {
              "label": "Stammkapital",
              "einheit": "€",
              "loesung": 60000,
              "tol": 0
            },
            {
              "label": "Viertel aller Anteile",
              "einheit": "€",
              "loesung": 15000,
              "tol": 0
            },
            {
              "label": "Hälfte des Mindeststammkapitals",
              "einheit": "€",
              "loesung": 12500,
              "tol": 0
            }
          ],
          "erklaerung": "30.000 + 20.000 + 10.000 = 60.000 Euro. Ein Viertel davon sind 15.000 Euro; die Hälfte von 25.000 sind 12.500 Euro. Die Anmeldung braucht beide Bedingungen, also mindestens 15.000 Euro."
        },
        {
          "typ": "rechnen",
          "frage": "Zwei Gründer halten je 12.500 Euro, das Stammkapital ist also 25.000. Wie viel muss mindestens eingezahlt sein (Viertel je Anteil gegen Hälfte des Mindestkapitals, der größere Wert)?",
          "hinweis": "Viertel von 25.000 sind 6.250. Hälfte von 25.000 sind 12.500. Nimm den größeren.",
          "felder": [
            {
              "label": "Viertel aller Anteile",
              "einheit": "€",
              "loesung": 6250,
              "tol": 0
            },
            {
              "label": "Mindesteinzahlung",
              "einheit": "€",
              "loesung": 12500,
              "tol": 0
            }
          ],
          "erklaerung": "Das Viertel ergibt nur 6.250 Euro, die Hälfte des Mindeststammkapitals aber 12.500 Euro. Es gilt der größere Wert: 12.500 Euro."
        },
        {
          "typ": "einteilen",
          "frage": "Was ist laut Text erlaubt und was nicht?",
          "kategorien": [
            "Erlaubt",
            "Nicht erlaubt"
          ],
          "items": [
            {
              "t": "Anteile mit unterschiedlichen Nennbeträgen, etwa 30.000 und 10.000 Euro.",
              "k": 0
            },
            {
              "t": "Ein Geschäftsanteil mit dem Nennbetrag 10,50 Euro.",
              "k": 1
            },
            {
              "t": "Ein Gründer übernimmt bei der Gründung mehrere Anteile.",
              "k": 0
            },
            {
              "t": "Stammkapital von 20.000 Euro.",
              "k": 1
            }
          ],
          "hinweis": "Nennbeträge lauten auf volle Euro, dürfen unterschiedlich sein, und ein Gesellschafter kann mehrere Anteile übernehmen.",
          "erklaerung": "Prüfe: § 5 Abs. 1 (Mindestbetrag), Abs. 2 (volle Euro, mehrere Anteile) und Abs. 3 (verschiedene Höhe)."
        }
      ]
    },
    {
      "id": "Wr5",
      "titel": "Zahl nicht, wenn du zu spät rügst",
      "dauer": "ca. 25 Min.",
      "quelle": "nach HGB § 377 Abs. 1 bis 5 (Untersuchungs- und Rügepflicht beim Handelskauf); Fälle konstruiert",
      "lernziel": "Eine Rügepflicht anwenden: Wann gilt Ware als genehmigt, wann nicht?",
      "schritte": [
        {
          "typ": "text",
          "titel": "Zwischen Kaufleuten gilt es genauer",
          "absaetze": [
            "Ist der Kauf für beide Seiten ein Handelsgeschäft, muss der Käufer die Ware unverzüglich untersuchen und einen Mangel dem Verkäufer unverzüglich anzeigen (§ 377 Abs. 1). Unterlässt er das, gilt die Ware als genehmigt, es sei denn, der Mangel war bei der Untersuchung nicht erkennbar (Abs. 2). Zeigt sich ein solcher Mangel später, muss er unverzüglich nach der Entdeckung angezeigt werden (Abs. 3).",
            "Zur Erhaltung der Rechte genügt die rechtzeitige Absendung der Anzeige (Abs. 4). Wer den Mangel arglistig verschwiegen hat, kann sich auf diese Regeln nicht berufen (Abs. 5)."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne jedem Fall die Rechtsfolge zu.",
          "paare": [
            {
              "links": "Zwei Händler: Die Ware kommt mit einem sichtbaren Kratzer an. Der Käufer meldet sich nach drei Monaten.",
              "rechts": "Die Ware gilt als genehmigt."
            },
            {
              "links": "Zwei Händler: Nach einem Monat läuft die Maschine nicht, der Fehler war von außen nicht erkennbar. Der Käufer meldet sich am Tag der Entdeckung.",
              "rechts": "Die Rüge ist rechtzeitig."
            },
            {
              "links": "Eine Privatperson kauft beim Händler und meldet einen Mangel erst nach vier Wochen.",
              "rechts": "§ 377 HGB gilt hier nicht."
            },
            {
              "links": "Der Verkäufer hat den Mangel arglistig verschwiegen, der Käufer rügt spät.",
              "rechts": "Der Verkäufer kann sich nicht auf § 377 berufen."
            }
          ],
          "erklaerung": "§ 377 gilt nur, wenn der Kauf für beide Seiten ein Handelsgeschäft ist. Sichtbare Mängel müssen unverzüglich gerügt werden, verdeckte unverzüglich nach der Entdeckung. Bei Arglist entfällt die Rügepflicht."
        },
        {
          "typ": "wahl",
          "frage": "Der Käufer wirft die Anzeige rechtzeitig in den Briefkasten, sie kommt aber erst drei Tage später an. Ist die Rüge noch rechtzeitig?",
          "optionen": [
            {
              "t": "Ja, nach Absatz 4 genügt die rechtzeitige Absendung der Anzeige.",
              "ok": true
            },
            {
              "t": "Nein, sie muss dem Verkäufer zugehen.",
              "ok": false,
              "warum": "Bei § 377 genügt die Absendung, das regelt Abs. 4 ausdrücklich."
            },
            {
              "t": "Nein, Anzeigen müssen immer persönlich übergeben werden.",
              "ok": false,
              "warum": "Eine Form wird im Gesetzestext nicht verlangt."
            },
            {
              "t": "Ja, aber nur wenn der Brief zurückkommt.",
              "ok": false,
              "warum": "Darauf kommt es nicht an."
            }
          ],
          "erklaerung": "§ 377 Abs. 4: Zur Erhaltung der Rechte des Käufers genügt die rechtzeitige Absendung der Anzeige. Das ist eine Ausnahme von der Regel, dass Erklärungen zugehen müssen (vgl. § 130 BGB)."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Wr6",
      "titel": "Gutachtenstil an einem Fall (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: TU Dresden, Bachelor Law in Context (LL.B., Juristische Fakultät, Studienordnung 2017). Es ist ein Jurastudium mit Bezügen zu Technik, Politik und Wirtschaft; die Regelstudienzeit beträgt sechs Semester, Studienbeginn nur zum Wintersemester.",
    "punkte": [
      "Im 1. Semester stehen laut Studienablaufplan Zivilrecht (Vorlesung 4 und Übung 2 Wochenstunden, gesamtes Modul 18 Leistungspunkte über zwei Semester) und Verfassungsrecht (4 und 2 Wochenstunden, 9 Punkte).",
      "Im Pflichtbereich folgen Verwaltungsrecht (13 Punkte), Strafrecht (18 Punkte), Unternehmensrecht I und II (6 und 9 Punkte), Vertiefung Unternehmensrecht (10 Punkte) und Europarecht (6 Punkte).",
      "Lehr- und Lernformen sind Vorlesungen, Seminare, Workshops, Übungen, Tutorien, Sprachkurse und Praktika. Betreute Praxiszeiten gehören zum Studium.",
      "Zugang: allgemeine oder fachgebundene Hochschulreife; ein Auswahlverfahren steht nicht im gelesenen Teil.",
      "Das Fach hat rund 22.460 Studierende, etwa 62 % Frauen und 8 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt steht für 30 Stunden. 18 Punkte Zivilrecht entsprechen 540 Stunden, 9 Punkte Verfassungsrecht 270 Stunden."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Gesetze lesen heißt genau lesen.",
        "Jedes Wort zählt: „unverzüglich“, „Entgeltforderung“, „ohne grobe Fahrlässigkeit“. Aufgaben verlangen, Paragrafen exakt anzuwenden."
      ],
      [
        "Der Stoff wächst stetig.",
        "Zivilrecht allein hat 18 Punkte, dazu kommen Verfassungs-, Verwaltungs-, Straf- und Unternehmensrecht (Studienordnung TU Dresden)."
      ],
      [
        "Es ist ein Jurastudium, nicht „BWL mit Gesetzen“.",
        "Das Beispielstudium hat Zivil-, Verfassungs-, Straf- und Verwaltungsrecht als Pflicht. Wirtschaftliches Wissen kommt dazu."
      ],
      [
        "Studiengänge heißen anders.",
        "An manchen Hochschulen heißt der Studiengang Wirtschaftsrecht, an anderen Law in Context, Recht und Wirtschaft oder ähnlich. Vergleiche Modulpläne, nicht nur Namen."
      ],
      [
        "Abbruch: 23 % im HAW-Bachelor Rechtswissenschaft.",
        "Das DZHW schätzt für Hochschulen für angewandte Wissenschaften (Rechtswissenschaften) 23 % ohne Abschluss, 25 % ohne Berücksichtigung des Verbleibs (Absolventenjahrgang 2020, nur Deutsche, Schätzung). Früher Abbruch in Rechts-, Wirtschafts- und Sozialwissenschaften: 10,9 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Die Studienordnung nennt als Berufsfeld juristische Aufgabenstellungen in der Praxis, ergänzt durch Schwerpunkte, die auf spätere Aufgabengebiete vorbereiten.",
      "Typische Einsatzfelder lassen sich aus den Modulen ableiten: Unternehmensrecht, Verwaltung, Europarecht. Das ist ein Hinweis aus dem Studienplan, keine Berufsstatistik.",
      "Für Wirtschaftsrecht als eigenes Fach liegt hier keine Stellen- oder Gehaltszahl vor. Es wird nichts behauptet, was nicht belegt ist."
    ],
    "zahlen": [
      [
        "22.460",
        "Studierende im Fach Wirtschaftsrecht (Wintersemester 2025/26)"
      ],
      [
        "6",
        "Semester Regelstudienzeit im Beispiel TU Dresden"
      ],
      [
        "18",
        "Punkte für das Zivilrecht im Beispiel TU Dresden"
      ]
    ],
    "zahlenQuelle": "Quellen: Statistisches Bundesamt (Studierende); Studienordnung Bachelor Law in Context, TU Dresden (2017); DZHW Brief 05/2022 (Abbruch, Gruppenzahl)."
  }
}]);
  window.FAECHER = window.FAECHER.concat([{
  "id": "zahnmedizin",
  "name": "Zahnmedizin",
  "farbe": "#7f5a4a",
  "symbol": "",
  "aktiv": true,
  "symbolSvg": "<path d=\"M12 2c-1.5 0-3 1-3 2.5v2c0 .5-.5 1-1 1s-1-.5-1-1V4.5c0-1.5-1.5-2.5-3-2.5-1.5 0-3 1-3 2.5v2c0 1-1 2-2 2H2v2h2c1 0 2 1 2 2v6c0 1.5 1 3 2.5 3h9c1.5 0 2.5-1.5 2.5-3v-6c0-1 1-2 2-2h2v-2h-2c-1 0-2-1-2-2v-2c0-1.5-1.5-2.5-3-2.5zm0 4v2c0 .5.5 1 1 1s1-.5 1-1V6c0-.5-.5-1-1-1-1 0-1 .5-1 1zm-6 0v2c0 .5.5 1 1 1s1-.5 1-1V6c0-.5-.5-1-1-1-1 0-1 .5-1 1z\"/>",
  "dozent": "Prof. Dr. Hoffmann",
  "hinweis": "Übungsaufgabe, KI-gestützt gebaut, keine Garantie, künftige Änderungen möglich. Die Zahlenbeispiele sind konstruiert. Kein medizinischer Rat.",
  "kurz": "Zahnstrukturen verstehen und zahnmedizinisches Denken üben.",
  "arbeitsweise": {
    "titel": "Wie Zahnmedizin arbeitet",
    "absaetze": [
      "Zahnmedizin verbindet Naturwissenschaften, Handwerk und Kommunikation. Zahnärzte müssen die Anatomie der Zähne, die Erkrankungen und die Techniken der Behandlung verstehen. Der Staatsexamen-Studiengang dauert fünf Jahre.",
      "Das 1. Semester beginnt mit Anatomie, Biochemie und den Grundlagen der Zahnmedizin. Es ist parallel zu Medizin, aber spezialisierter.",
      "Die Aufgaben dieser Seite üben fünf Arbeitsweisen:"
    ],
    "punkte": [
      "Zahnformeln und Zahnzahlen auswendig kennen: FDI und Palmers.",
      "Parodontale Indizes verstehen: Wie misst man Zahnfleischentzündung?",
      "Den DMFT-Index bei Karies berechnen.",
      "Eine Behandlungsplanung machen: Was muss zuerst, was später?",
      "Ethik und Angst: Wie spricht man mit einer zahnängstlichen Person?"
    ],
    "fussnote": "Quellen: Studienordnung Staatsexamen Zahnmedizin TUD (2011/2021); Gängler, Hoffmann & Willershausen, Zahn-Mund-Kiefer-Heilkunde; Wolf et al., Parodontologie. In eigenen Worten zusammengefasst."
  },
  "stationen": [
    {
      "id": "Zm1",
      "titel": "Zahnformeln: Welcher Zahn ist gemeint?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach Zahnmedizin-Studiengängen, Modul Zahnmedizin für Anfänger; Zähne konstruiert",
      "lernziel": "Mit Zahnformeln arbeiten: FDI-System und Palmers Notation verstehen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wie Zahnärzte Zähne benennen",
          "absaetze": [
            "Ein Zahnarzt schreibt: 16, 17, 18, 11, 12, 13. Das ist das FDI-System: Erste Ziffer ist der Quadrant (1 = oben rechts, 2 = oben links, 3 = unten links, 4 = unten rechts), zweite Ziffer ist die Position im Kiefer (1 = Schneidezahn Mitte, 8 = Backenzahn hinten).",
            "So ist 16 der obere rechte erste Molar, 11 der obere rechte mittlere Schneidezahn. Palmers Notation nutzt Symbole: Zeile oben/unten, Zahn von Mitte nach außen. Beide sind international akzeptiert."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Welcher Zahn ist gemeint?",
          "paare": [
            {
              "links": "Zahn 24",
              "rechts": "oberer linker erster Prämolar (Bicuspid)"
            },
            {
              "links": "Zahn 36",
              "rechts": "unterer linker erster Molar"
            },
            {
              "links": "Zahn 11",
              "rechts": "oberer rechter mittlerer Schneidezahn (Incisor)"
            },
            {
              "links": "Zahn 45",
              "rechts": "unterer rechter zweiter Prämolar"
            }
          ],
          "erklaerung": "Erste Ziffer: Quadrant (1=oben rechts, 2=oben links, 3=unten links, 4=unten rechts). Zweite Ziffer: Position (1–8 von Mitte nach außen). Molaren: 6, 7, 8; Prämolaren: 4, 5; Schneidezähne: 1, 2, 3."
        },
        {
          "typ": "rechnen",
          "frage": "Ein Patient hat Zahn 26 (oberer linker erster Molar) und Zahn 46 (unterer rechter erster Molar) mit Karies. Wie viele Molaren davon sind oben, wie viele unten?",
          "hinweis": "26 beginnt mit 2 = oben. 46 beginnt mit 4 = unten.",
          "felder": [
            {
              "label": "Molaren oben",
              "einheit": "Stück",
              "loesung": 1,
              "tol": 0
            },
            {
              "label": "Molaren unten",
              "einheit": "Stück",
              "loesung": 1,
              "tol": 0
            }
          ],
          "erklaerung": "26 ist oben, 46 ist unten. Insgesamt 1 oben, 1 unten."
        },
        {
          "typ": "wahl",
          "frage": "Ein Zahnarzt sagt zu einem Assistenten: ‚Zahn 11 und 21.' Wie viele Zähne sind das, und wo sitzen sie?",
          "optionen": [
            {
              "t": "Zwei Zähne, beide obere mittlere Schneidezähne (oben rechts und oben links).",
              "ok": true
            },
            {
              "t": "Ein Zahn, unten.",
              "ok": false,
              "warum": "11 und 21 sind zwei verschiedene Zähne, beide oben."
            },
            {
              "t": "Vier Zähne, gemischt oben und unten.",
              "ok": false,
              "warum": "Nein, 11 ist oben rechts, 21 ist oben links."
            },
            {
              "t": "Zwei Zähne, beide Backenzähne.",
              "ok": false,
              "warum": "11 und 21 sind Schneidezähne (Incisoren), nicht Molaren."
            }
          ],
          "erklaerung": "11 und 21 sind die mittleren oberen Schneidezähne rechts und links: zwei Zähne, beide oben, Positionen 1 und 1."
        }
      ]
    },
    {
      "id": "Zm2",
      "titel": "Der Zahnfleischindex: Wenn das Zahnfleisch anschwillt",
      "dauer": "ca. 20 Min.",
      "quelle": "nach Wolf et al., Parodontologie; Lehrbeispiele",
      "lernziel": "Zahnfleischgesundheit mit dem GI (Gingival Index) einschätzen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Zahnfleischbluten deutet auf Entzündung",
          "absaetze": [
            "Der Gingival Index (GI) ist ein einfaches Maß: 0 = gesund (kein Bluten), 1 = Rötung (aber kein Bluten), 2 = Rötung und Bluten beim Sondieren (vorsichtig untersuchen), 3 = spontanes Bluten und Blutungen. Damit können Zahnärzte schnell sehen, wie krank das Zahnfleisch ist.",
            "Bei Gingivitis (Zahnfleischentzündung) ist der Index erhöht. Bei guter Mundhygiene sinkt er. Es ist ein Früh-Warnsignal."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Bei einer Patientin werden 32 Zähne untersucht. 28 Zähne haben GI = 0, 4 Zähne haben GI = 1. Der Durchschnitt ist (0×28 + 1×4) : 32. Wie hoch ist der mittlere GI?",
          "hinweis": "Summe aller Werte durch Anzahl.",
          "felder": [
            {
              "label": "Mittlerer GI",
              "einheit": "",
              "loesung": 0.125,
              "tol": 0.001
            }
          ],
          "erklaerung": "0 + 4 = 4 Punkte insgesamt. 4 : 32 = 0,125. Dies ist noch ein sehr guter Wert (gesund)."
        },
        {
          "typ": "rechnen",
          "frage": "Bei einem anderen Patienten: 32 Zähne, GI-Verteilung: 10 Zähne GI=0, 12 Zähne GI=1, 10 Zähne GI=2. Wie hoch ist der mittlere GI? Um wie viel Prozent weicht er vom vorherigen Patienten ab?",
          "hinweis": "Summe: 0×10 + 1×12 + 2×10 = 32. Dann durch 32. Prozent: (neuer − alter) : alter.",
          "felder": [
            {
              "label": "Mittlerer GI",
              "einheit": "",
              "loesung": 1,
              "tol": 0
            },
            {
              "label": "Unterschied zum anderen",
              "einheit": "%",
              "loesung": 700,
              "tol": 1
            }
          ],
          "erklaerung": "0 + 12 + 20 = 32. 32 : 32 = 1,0. Das ist ein vielfach schlechterer Wert. (1 − 0,125) : 0,125 = 700 %."
        },
        {
          "typ": "wahl",
          "frage": "Warum ist der GI kein diagnostisches Mittel, sondern nur ein Screening-Wert?",
          "optionen": [
            {
              "t": "Weil er nur die Entzündung misst, nicht die Ursache (Plaque, Rauchen, Erkrankung) und nicht die Tiefe der Taschen.",
              "ok": true
            },
            {
              "t": "Weil er zu genau ist.",
              "ok": false,
              "warum": "Nein, es ist eher ein einfacher Screening-Wert."
            },
            {
              "t": "Weil Zahnfleischentzündung nie ernst ist.",
              "ok": false,
              "warum": "Gingivitis kann zu Parodontitis und Zahnverlust führen."
            },
            {
              "t": "Weil Zahnarzt und Assistent unterschiedliche Ergebnisse machen.",
              "ok": false,
              "warum": "Es ist ein subjektiver Wert, daher wichtig zu standardisieren."
            }
          ],
          "erklaerung": "Der GI zeigt an, dass etwas nicht stimmt. Der Zahnarzt muss dann tiefer untersuchen (Sondierungstiefe, Blutungsneigung, Plaque)."
        }
      ]
    },
    {
      "id": "Zm3",
      "titel": "Karieszahlen: Der DMFT-Index",
      "dauer": "ca. 20 Min.",
      "quelle": "nach epidemiologischen Zahnmedizin-Modulen; WHO-Index; Zahlen konstruiert",
      "lernziel": "Mit dem DMFT-Index Karieszahlen in einer Population einschätzen.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Wie viele Zähne sind betroffen?",
          "absaetze": [
            "DMFT steht für: D = Decayed (kariös), M = Missing (fehlend durch Karies), F = Filled (gefüllt nach Karies). Der Index zählt für jeden Patienten, wie viele der 32 Zähne insgesamt betroffen sind (0–32). Ein DMFT von 0 ist perfekt, 32 ist alle Zähne.",
            "Damit können Zahnarzt und Epidemiologe schnell sehen, wie es um die Zahngesundheit einer Person oder ganzen Gruppe steht."
          ]
        },
        {
          "typ": "rechnen",
          "frage": "Bei einem 25-Jährigen: 2 Zähne sind kariös, 1 ist aus Karies-Gründen fehlend, 3 sind gefüllt. 26 sind gesund. Wie hoch ist sein DMFT?",
          "hinweis": "DMFT = D + M + F = 2 + 1 + 3.",
          "felder": [
            {
              "label": "DMFT",
              "einheit": "",
              "loesung": 6,
              "tol": 0
            }
          ],
          "erklaerung": "2 (kariös) + 1 (fehlend) + 3 (gefüllt) = 6. Von 32 Zähnen insgesamt sind 6 betroffen."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Gruppe von 100 Kindern (12 Jahre, Schuluntersuchung). Summe aller DMFT-Werte: 150. 20 Kinder haben DMFT = 0. Wie hoch ist der durchschnittliche DMFT? Wie viel Prozent der Kinder haben perfekte Zähne?",
          "hinweis": "Durchschnitt = 150 : 100. Prozent = 20 : 100.",
          "felder": [
            {
              "label": "Durchschnittlicher DMFT",
              "einheit": "",
              "loesung": 1.5,
              "tol": 0
            },
            {
              "label": "Kinder mit DMFT=0",
              "einheit": "%",
              "loesung": 20,
              "tol": 0
            }
          ],
          "erklaerung": "150 : 100 = 1,5. Das ist für Kinder dieser Altersgruppe noch nicht gut (WHO-Ziel: unter 1). 20 : 100 = 20 %."
        },
        {
          "typ": "wahl",
          "frage": "Eine Population hat durchschnittlich DMFT = 5. Was könnte das bedeuten?",
          "optionen": [
            {
              "t": "Dass die Zahngesundheit schlecht ist und mehr Prävention und Zahnbehandlung nötig ist.",
              "ok": true
            },
            {
              "t": "Dass Karies keine Rolle spielt.",
              "ok": false,
              "warum": "DMFT = 5 ist erhöht; Karies ist ein Problem."
            },
            {
              "t": "Dass alle Zähne fehlend sind.",
              "ok": false,
              "warum": "DMFT = 5 bedeutet 5 von 32 Zähnen betroffen, nicht alle."
            },
            {
              "t": "Dass Zahnpflege perfekt ist.",
              "ok": false,
              "warum": "DMFT = 5 deutet auf Verbesserungsbedarf hin, nicht auf Perfektion."
            }
          ],
          "erklaerung": "WHO-Ziele für 12-Jährige: DMFT ≤ 1 (sehr gut) bis 3 (akzeptabel). DMFT = 5 ist ein Warnsignal für Public Health."
        }
      ]
    },
    {
      "id": "Zm4",
      "titel": "Eine Behandlungsplanung: Zahnreihenfolge logisch denken",
      "dauer": "ca. 25 Min.",
      "quelle": "nach Zahnmedizin-Studiengängen, klinisches Denken; Fälle konstruiert",
      "lernziel": "Eine Patientin hat mehrere Zahnprobleme: Was behandelt man zuerst, warum? Dies ist anspruchsvoll.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Nicht alle Zähne sind gleich wichtig",
          "absaetze": [
            "Eine Patientin kommt zur Untersuchung. Sie hat: 1) zwei kariöse Backenzähne unten links, 2) Zahnfleischblutung überall, 3) fehlende obere Schneidezähne (Brücke nötig), 4) enge Zahnzwischenräume.",
            "Der Zahnarzt muss priorisieren. Zuerst: Ausbildung in Mundhygiene und Entzündung bekämpfen (sonst sickert Speichel in die neuen Füllungen). Dann: Karieszähne füllen. Später: Brücke. Last: Enge Lücken, wenn überhaupt."
          ]
        },
        {
          "typ": "zuordnen",
          "frage": "Ordne die Behandlungsschritte der richtigen Priorität zu.",
          "paare": [
            {
              "links": "Kariöse Zähne füllen",
              "rechts": "2"
            },
            {
              "links": "Mundhygiene trainieren und Zahnfleischentzündung behandeln",
              "rechts": "1"
            },
            {
              "links": "Lücke schließen (Brücke/Implantat)",
              "rechts": "3"
            },
            {
              "links": "Zahnzwischenraum-Reinigung optimieren",
              "rechts": "2 oder 3"
            }
          ],
          "erklaerung": "1) Zuerst Entzündung und Hygiene. 2) Dann Karieszähne. 3) Dann fehlende Zähne ersetzen. Ästhetik kommt später."
        },
        {
          "typ": "rechnen",
          "frage": "Eine Patientin hat 3 Backenzähne zu füllen (je 1 Stunde), Gingivitis-Behandlung (2 Stunden), 1 Brücken-Probe (45 Minuten). Der Zahnarzt arbeitet mit 1 Assistentin, maximal 7 Stunden pro Halbtag. Wie viele Halbtage sind mindestens nötig? Welche Reihenfolge?",
          "hinweis": "Summe: 3 + 2 + 0,75 = 5,75 Stunden. Das passt in 1 Halbtag, aber: Reihenfolge ist wichtig.",
          "felder": [
            {
              "label": "Halbtage mindestens",
              "einheit": "",
              "loesung": 1,
              "tol": 0
            },
            {
              "label": "Zuerst: Gingivitis-Behandlung",
              "einheit": "",
              "loesung": 1,
              "tol": 0
            }
          ],
          "erklaerung": "5,75 Stunden passen in einen Halbtag von 7 Stunden. Die Reihenfolge ist trotzdem wichtig: zuerst die Gingivitis-Behandlung, dann die Füllungen, zuletzt die Brücken-Probe."
        },
        {
          "typ": "wahl",
          "frage": "Eine Patientin sagt: ‚Mein oberer Schneidezahn ist dunkelgrau und ästhetisch hässlich. Kann der weg?' Ein Zahnarzt prüft den Zahn und stellt fest: Er ist noch stabil, nicht kariös, Nerv ist tot aber nicht entzündet. Wie sollte der Zahnarzt reagieren?",
          "optionen": [
            {
              "t": "Der Zahnarzt sollte eine Zahnbleichung oder Verblendung anbieten, nicht extrahieren, wenn der Zahn noch funktionell ist.",
              "ok": true
            },
            {
              "t": "Sofort extrahieren, um die Ästhetik zu retten.",
              "ok": false,
              "warum": "Erhalten ist besser als extrahieren. Es gibt konservative Optionen."
            },
            {
              "t": "Nichts tun, der Zahn ist ja nicht kariös.",
              "ok": false,
              "warum": "Der Patient hat ein ästhetisches Problem, das ernst zu nehmen ist."
            },
            {
              "t": "Eine Brücke oder ein Implantat planen.",
              "ok": false,
              "warum": "Das ist zu invasiv, wenn noch einfachere Lösungen existieren (Bleichung, Verblendung)."
            }
          ],
          "erklaerung": "In der modernen Zahnmedizin gilt: Erhalten ist besser als ersetzen. Ästhetik durch Bleichung ist reversibel und günstiger als eine Brücke."
        }
      ]
    },
    {
      "id": "Zm5",
      "titel": "Zahnangst: Wie spricht man mit dem Patienten?",
      "dauer": "ca. 15 Min.",
      "quelle": "nach psychosozialen Modulen der Zahnmedizin; Kommunikation; Fälle konstruiert",
      "lernziel": "Zahnangst erkennen und professionell damit umgehen; dies ist nicht nur Technik.",
      "schritte": [
        {
          "typ": "text",
          "titel": "Viele Menschen fürchten sich",
          "absaetze": [
            "Etwa 15 % der Patienten haben ausgeprägte Zahnangst; eine krankhafte Dentalphobie ist deutlich seltener. Sie vermeiden Zahnarzt-Besuche, bis der Schmerz unerträglich ist. Der Zahnarzt muss die Angst ernst nehmen, nicht lachen oder ungeduldig werden. Eine ruhige Stimme, klare Ankündigungen (‚Jetzt kommt der Bohrer') und Pausen helfen.",
            "Mit weniger ängstlichen Patienten zu arbeiten ist einfacher und besser für beide Seiten. Daher ist Kommunikation eine Kernkompetenz."
          ]
        },
        {
          "typ": "einteilen",
          "frage": "Was hilft, was schadet?",
          "kategorien": [
            "Hilft",
            "Schadet"
          ],
          "items": [
            {
              "t": "Den Patienten vorbereiten: ‚Jetzt macht es vielleicht ein Geräusch.'",
              "k": 0
            },
            {
              "t": "Dem Patienten sagen: ‚Das ist harmlos, warum angst?'",
              "k": 1
            },
            {
              "t": "Hand heben-Zeichen vereinbaren (Patient kann so anhalten)",
              "k": 0
            },
            {
              "t": "Zu schnell arbeiten, damit es vorbei ist",
              "k": 1
            }
          ],
          "hinweis": "Transparenz, Zeit nehmen und Kontrolle dem Patienten geben hilft. Ungeduld und Herabwürdigung der Angst schadet.",
          "erklaerung": "Frage: Was würde dich beim Zahnarztbesuch beruhigen?"
        },
        {
          "typ": "wahl",
          "frage": "Ein Kind sitzt beim Zahnarzt, zittert, und möchte nicht in den Mund schauen. Der Zahnarzt könnte sagen:",
          "optionen": [
            {
              "t": "‚Ich sehe, dass du nervös bist. Das ist völlig okay. Wir können eine kleine Pause machen oder eine Hand-Signal-Regel machen, damit du bestimmst, wann es zu viel wird.'",
              "ok": true
            },
            {
              "t": "'Jetzt stell dich nicht so an, Zähne hat jeder!'",
              "ok": false,
              "warum": "Das verstärkt die Angst; der Zahnarzt wird als unsensibel wahrgenommen."
            },
            {
              "t": "Nichts sagen und einfach anfangen",
              "ok": false,
              "warum": "Der Patient wird noch ängstlicher; Vertrauen sinkt."
            },
            {
              "t": "'Du bist zu alt für Zahnangst'",
              "ok": false,
              "warum": "Alter spielt keine Rolle; Angst ist real, unabhängig vom Alter."
            }
          ],
          "erklaerung": "Mit Angst professionell umzugehen bedeutet: validieren, verlangsamen, kontrollieren geben. So sinkt die Angst, und zukünftige Besuche werden leichter."
        }
      ]
    }
  ],
  "bonus": [
    {
      "id": "Zm6",
      "titel": "Parodontale Chirurgie: Wenn das Zahnfleisch nicht reicht (Bonus, später)"
    }
  ],
  "alltag": {
    "titel": "Alltag im ersten Studienjahr",
    "beispiel": "Beispiel: Staatsexamen Zahnmedizin TU Dresden (2011, aktualisiert 2021). Der Studiengang ist bundesweit sehr ähnlich; Regelstudienzeit 5 Jahre.",
    "punkte": [
      "Im 1. Semester stehen Zahnmedizinische Propädeutik (Einführung), Zahnersatzkunde I (Prothesen), Allgemeine Chirurgie und Zahnimplantologie.",
      "Im 2. Semester: Zahnmedizin Prothetik I und II, Parodontologie, Infektionsschutz.",
      "Im 3. Semester: Zahnmedizin Prothetik III, Zahnerhaltung (Füllungen, Wurzelbehandlung).",
      "Im 4.–5. Semester: Klinische Ausbildung, Zahnmedizin Prothetik Klinik, Oralchirurgie Klinik, Parodontologie Klinik, Staatsexamen.",
      "Das Fach hat rund 15.753 Studierende, etwa 69 % Frauen und 14 % Ausländer (Statistisches Bundesamt, Wintersemester 2025/26)."
    ],
    "wochenlast": "Rechnung: 1 Leistungspunkt = 30 Arbeitsstunden. Im 1. Semester etwa 24 SWS; insgesamt 300 Punkte über 5 Jahre."
  },
  "zaeh": {
    "titel": "Das Unbequeme",
    "punkte": [
      [
        "Handwerk und Naturwissenschaft gleich wichtig.",
        "Zahnmedizin ist nicht nur Theorie; ab dem 1. Semester geht es in den Phantomkopf und die Klinik."
      ],
      [
        "Patienten sind unterschiedlich.",
        "Manche Patienten sind dankbar, manche fordernd, manche ängstlich. Empathie ist nötig."
      ],
      [
        "Wirtschaftlicher Druck.",
        "Zahnärzte haben eigene Praxen oder arbeiten angestellt; der Druck, Patienten zu gewinnen und Rechnungen zu schreiben, ist groß."
      ],
      [
        "Es ist praktisch und gut planbar.",
        "Zahnärzte können selbstständig arbeiten und haben stabile Einkommen."
      ],
      [
        "Abbruch: 10–15 % im Zahnmedizin-Staatsexamen (Schätzung).",
        "Manche schaffen praktische Prüfungen nicht, andere finden die Routine langweilig. Früher Abbruch allgemein: etwa 11,8 % (Statistisches Bundesamt)."
      ]
    ]
  },
  "berufswege": {
    "titel": "Wohin kann das führen?",
    "punkte": [
      "Zahnarztpraxis (am häufigsten): Zahnbehandlung von Patienten vor Ort.",
      "Oralchirurgie: Zahnneurodendochirurgie, Implantologie, Parodontologie.",
      "Zahnersatzkunde: Prothetik, Implantologie.",
      "Öffentlicher Dienst: Zahnmedizinische Dienste, Uni-Kliniken.",
      "Stellen- und Gehaltszahlen nur für größere Gruppen; einzelne Fachzahlen liegen nicht vor."
    ],
    "zahlen": [
      [
        "15.753",
        "Studierende der Zahnmedizin (Wintersemester 2025/26)"
      ],
      [
        "5",
        "Jahre Regelstudienzeit ohne Praktisches Jahr"
      ],
      [
        "32",
        "Zähne hat ein erwachsener Mensch (bei Zahnmigration)"
      ]
    ],
    "zahlenQuelle": "Quellen: Studienordnung Staatsexamen Zahnmedizin TU Dresden (2021); Statistisches Bundesamt (Studierende); Zahnmedizin-Fachverbände."
  }
}]);
})();
