/* Fachsymbole – alle 69 Faecher, Vektorsymbole zentriert um (12,12) in viewBox 0 0 24 24.
   Strichstil (stroke, stroke-width, stroke-linecap, stroke-linejoin) wird vom
   umgebenden <svg> gesetzt; hier nur der SVG-Inhalt (path, circle, rect …).
   Eingebunden nach daten99.js, ueberschreibt symbolSvg jedes Fachs. */
window.FACH_SYMBOLE = {

  /* ── Wirtschaft & Recht ──────────────────────────────────────────── */

  /* BWL – Zwei Muenzstapel */
  bwl: '<ellipse cx="7.5" cy="6" rx="4.2" ry="2"/><path d="M3.3 6v12c0 1.1 1.9 2 4.2 2s4.2-.9 4.2-2V6"/><path d="M3.3 10c0 1.1 1.9 2 4.2 2s4.2-.9 4.2-2M3.3 14c0 1.1 1.9 2 4.2 2s4.2-.9 4.2-2"/><ellipse cx="16.5" cy="10" rx="4.2" ry="2"/><path d="M12.3 10v8c0 1.1 1.9 2 4.2 2s4.2-.9 4.2-2v-8"/><path d="M12.3 14c0 1.1 1.9 2 4.2 2s4.2-.9 4.2-2"/>',

  /* VWL – Linienchart mit Achsen */
  vwl: '<path d="M3 3v18h18"/><path d="M7 17l4-6 4 3 5-8"/>',

  /* Wirtschaftsrecht – Dokument mit Siegel */
  wirtschaftsrecht: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 10h6M9 13h3"/><circle cx="15" cy="17" r="2.5"/>',

  /* Wirtschaftsingenieurwesen – Zahnrad unter steigender Kurve */
  wirtschaftsingenieur: '<g transform="translate(0.5 -0.125)"><circle cx="12" cy="16" r="3.5"/><circle cx="12" cy="16" r="1"/><path d="M12 10.5V11.5M12 20.5v1M6.5 16h1M16.5 16h1M8.1 12.1l.7.7M15.2 19.2l.7.7M15.9 12.1l-.7.7M8.8 19.2l-.7.7"/><path d="M3 9l5-4 4 3 8-5"/><path d="M16 3h4v4"/></g>',

  /* Wirtschaftsinformatik – Monitor mit Balkendiagramm */
  wirtschaftsinformatik: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/><path d="M7 13V9M11 13V7M15 13V10"/>',

  /* Wirtschaftspaedagogik – Doktorhut */
  wirtschaftspaedagogik: '<path d="M3 9l9-4 9 4-9 4z"/><path d="M6 11v5c0 2 3 4 6 4s6-2 6-4v-5"/><path d="M21 9v7"/>',

  /* Verwaltung – Klemmbrett mit Haken */
  verwaltung: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="M9 11l2 2 4-4"/>',

  /* Tourismus – Flugzeug */
  tourismus: '<g transform="translate(1.375 -1.375)"><path d="M12 2.5c1 0 1.5 1 1.5 2.5v5l7.5 4.5v2l-7.5-2.5v4.5l2.5 2v1.5l-4-1-4 1V20l2.5-2v-4.5L3 16v-2l7.5-4.5V5c0-1.5.5-2.5 1.5-2.5z" transform="rotate(45 12 12)"/></g>',

  /* ── Informatik & Technik ────────────────────────────────────────── */

  /* Informatik – Code-Klammern </> */
  informatik: '<path d="M7 5L3 12l4 7"/><path d="M17 5l4 7-4 7"/><path d="M14 3l-4 18"/>',

  /* Technische Informatik – CPU-Chip */
  technischeinformatik: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 5V3M15 5V3M9 19v2M15 19v2M5 9H3M5 15H3M19 9h2M19 15h2"/>',

  /* Medieninformatik – Monitor mit Klammern */
  medieninformatik: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/><path d="M9 9l-2 2 2 2"/><path d="M15 9l2 2-2 2"/>',

  /* Medientechnik – Videokamera */
  medientechnik: '<rect x="3" y="5" width="12" height="11" rx="2"/><path d="M15 8l6-3v10l-6-3"/><path d="M9 18v2M6 20h6"/>',

  /* Mechatronik – Roboterarm */
  mechatronik: '<g transform="translate(0.5 0.125)"><path d="M3 21h4V14"/><circle cx="7" cy="14" r="2"/><path d="M9 13l5-5"/><circle cx="14" cy="8" r="2"/><path d="M16 7l4-4M20 3v4h-4"/></g>',

  /* Elektrotechnik – Blitz */
  elektrotechnik: '<path d="M13 3L6 12h4.5l-2.5 9 10-12H13z" fill="currentColor" stroke="none"/>',

  /* Fahrzeugtechnik – Auto */
  fahrzeugtechnik: '<g transform="translate(-0 1)"><path d="M7 8h10l-1.5-5h-7z"/><rect x="4" y="8" width="16" height="5" rx="2"/><circle cx="8" cy="15" r="2.5"/><circle cx="16" cy="15" r="2.5"/><path d="M3 19h18"/></g>',

  /* Luft- und Raumfahrttechnik – Rakete */
  luftraumfahrt: '<path d="M12 3c-2 0-3 2.5-3 6v4H6l6 8 6-8h-3V9c0-3.5-1-6-3-6z"/><circle cx="12" cy="10" r="1.5" fill="currentColor"/>',

  /* Verfahrenstechnik – Rohre und Reaktor */
  verfahrenstechnik: '<path d="M4 4h4v5h8V4h4"/><path d="M4 4v3M20 4v3"/><rect x="8" y="9" width="8" height="6" rx="1"/><path d="M12 15v6"/><circle cx="12" cy="12" r="2"/>',

  /* Maschinenbau – Zahnrad */
  maschinenbau: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.5"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',

  /* ── Medizin & Gesundheit ────────────────────────────────────────── */

  /* Medizin – Stethoskop */
  medizin: '<g transform="translate(0.75 0.5)"><path d="M4 3v5a5 5 0 0 0 10 0V3"/><path d="M3 3h2M13 3h2"/><path d="M9 13v3a4 4 0 0 0 8 0v-1.5"/><circle cx="17" cy="12" r="2.5"/></g>',

  /* Zahnmedizin – Zahn */
  zahnmedizin: '<path d="M7 3c-2 0-3.5 1.5-3.5 3.5C3.5 9 5.5 12 6.5 15c.5 2 1 6 2 6s2-3 3.5-6c1.5 3 2.5 6 3.5 6s1.5-4 2-6c1-3 3-6 3-8.5C20.5 4.5 19 3 17 3c-2 0-3 1-5 3-2-2-3-3-5-3z"/>',

  /* Tiermedizin – Pfotenabdruck */
  tiermedizin: '<circle cx="8.5" cy="6" r="2" fill="currentColor"/><circle cx="15.5" cy="6" r="2" fill="currentColor"/><circle cx="5.5" cy="11.5" r="2" fill="currentColor"/><circle cx="18.5" cy="11.5" r="2" fill="currentColor"/><ellipse cx="12" cy="17" rx="4" ry="3.5" fill="currentColor"/>',

  /* Medizintechnik – Monitor mit Herzlinie */
  medizintechnik: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 11h2l1.5-3 3 6 1.5-3H17"/><path d="M12 17v2M9 21h6"/>',

  /* Gesundheitswissenschaften – Herz mit Puls */
  gesundheit: '<g transform="translate(-0 -1.25)"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/><path d="M8 12h2l1-2 2 4 1-2h2"/></g>',

  /* Pflegewissenschaft – Herz ueber gewoelbten Haenden */
  pflege: '<path d="M12 6c-2-2.5-5-2-5 1 0 3 5 5.5 5 5.5s5-2.5 5-5.5c0-3-3-3.5-5-1"/><path d="M5 16c0-2 3-4 7-4s7 2 7 4"/><path d="M4 20c0-1 3-3 8-3s8 2 8 3"/>',

  /* Pharmazie – Moerser mit Stoessel */
  pharmazie: '<path d="M5 11c0 5 3 10 7 10s7-5 7-10"/><path d="M3 11h18"/><path d="M15 3l-7 8"/>',

  /* Hebammenwissenschaft – Baby im Tuch */
  hebammen: '<circle cx="12" cy="6" r="3.5"/><path d="M6 12c0 0 2.5-2 6-2s6 2 6 2"/><path d="M6 12v5c0 2.5 2.7 4 6 4s6-1.5 6-4v-5"/><path d="M9 15h6"/>',

  /* Physiotherapie – Person mit Bewegungsbogen */
  physiotherapie: '<circle cx="12" cy="4.5" r="2.5"/><path d="M12 7v5"/><path d="M8 10h8"/><path d="M12 12l-4 9M12 12l4 9"/><path d="M4 7c0 4 3 6.5 6 7.5"/><path d="M20 7c0 4-3 6.5-6 7.5"/>',

  /* Ernaehrungswissenschaft – Apfel */
  ernaehrung: '<path d="M12 6C8 6 5 9.5 5 14c0 3.5 3 7 7 7s7-3.5 7-7c0-4.5-3-8-7-8z"/><path d="M12 3v3"/><path d="M14 4c1.5-1 3-.5 3.5.5"/>',

  /* ── Naturwissenschaften ─────────────────────────────────────────── */

  /* Psychologie – Kopf im Profil mit Psi */
  psychologie: '<path d="M14 21v-3h2a2 2 0 0 0 2-2v-3l1.5-1L18 9c0-4-3-6-7-6S4 6 4 10c0 2.5 1 4 2 5v6"/><path d="M8.5 8v1.5a2.5 2.5 0 0 0 5 0V8M11 7v7"/>',

  /* Physik – Atom (3 Ellipsen + Kern) */
  physik: '<ellipse cx="12" cy="12" rx="9" ry="3.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',

  /* Chemie – Erlenmeyerkolben */
  chemie: '<path d="M9 3h6"/><path d="M10 3v6L5 19a2 2 0 0 0 1.8 2.8h10.4A2 2 0 0 0 19 19L14 9V3"/><path d="M7 15h10"/>',

  /* Biologie – Blatt mit Blattadern */
  biologie: '<path d="M4.5 19.5C4.5 10.5 9.5 4.5 19.5 4.5c0 10-6 15-15 15z"/><path d="M4.5 19.5l9-9M8.5 15.5h4M10.5 13.5v-4"/>',

  /* Biochemie – Benzolring (Doppelhexagon) */
  biochemie: '<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><path d="M12 7l4.3 2.5v5L12 17l-4.3-2.5v-5z"/>',

  /* Biotechnologie – DNA-Doppelhelix */
  biotechnologie: '<path d="M6 3q6 5 0 9t0 9"/><path d="M18 3q-6 5 0 9t0 9"/><path d="M8.5 7.5h7M6 12h12M8.5 16.5h7"/>',

  /* Geowissenschaften – Kristall / Diamant */
  geowissenschaften: '<path d="M12 3l7 8-7 10-7-10z"/><path d="M5 11h14"/><path d="M9 11l3-8 3 8"/>',

  /* Mathematik – Sigma + Klammer */
  mathematik: '<path d="M4 4h8l-6 8 6 8H4"/><path d="M16 7l4 5-4 5"/>',

  /* ── Geistes- & Sozialwissenschaften ─────────────────────────────── */

  /* Philosophie – Gluehbirne (Erkenntnis) */
  philosophie: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M5 10a7 7 0 1 1 14 0c0 3-2 5.2-3 7H8c-1-1.8-3-4-3-7z"/>',

  /* Germanistik – Offenes Buch */
  germanistik: '<path d="M12 6C10 4.5 7 4 4 4v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/>',

  /* Anglistik – Sprechblase mit Textzeilen */
  anglistik: '<g transform="translate(-0 -0.625)"><path d="M3 5h18v10H10l-7 5z"/><path d="M7 9h10M7 12h6"/></g>',

  /* Geschichte – Sanduhr */
  geschichte: '<path d="M6 3h12"/><path d="M6 3l6 9-6 9"/><path d="M18 3l-6 9 6 9"/><path d="M6 21h12"/>',

  /* Politikwissenschaft – Kuppelbau mit Flagge */
  politik: '<path d="M7 10a5 5 0 0 1 10 0"/><path d="M12 5V2.5h3.5l-1 1 1 1H12"/><path d="M4 10h16"/><path d="M6 10v8.5M10 10v8.5M14 10v8.5M18 10v8.5"/><path d="M4 18.5h16M3 21h18"/>',

  /* Soziologie – Netzwerk (3 Knoten) */
  soziologie: '<circle cx="12" cy="6" r="2.5"/><circle cx="5.5" cy="18" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M10 8L7.5 16M14 8l2.5 8M8 18h8"/>',

  /* Evangelische Theologie – Kreuz auf Sockel */
  theologie: '<path d="M12 3v15"/><path d="M6 8h12"/><path d="M8 21h8M12 18v3"/>',

  /* Archaeologie – Ruinen / Grabungsschichten */
  archaeologie: '<path d="M3 21h18"/><path d="M5 21V13M9 21V7M13 21V10M17 21V5"/><path d="M3 5l3-2 4 2 4-2 4 2 3-2"/>',

  /* Sprachwissenschaft – Zwei Sprechblasen */
  sprachwissenschaft: '<path d="M3 4h10v7H8l-5 4z"/><path d="M11 10h10v7h-5l-5 4z"/>',

  /* ── Paedagogik ──────────────────────────────────────────────────── */

  /* Erziehungswissenschaft – Apfel auf offenem Buch */
  erziehung: '<path d="M3 13.5c3 0 6 .5 9 2 3-1.5 6-2 9-2v6c-3 0-6 .5-9 2-3-1.5-6-2-9-2z"/><path d="M12 15.5v6"/><path d="M12 6c-1.5-1-5-1-5 2.5 0 2.5 2 4.5 3.5 4.5.6 0 1-.3 1.5-.3s.9.3 1.5.3c1.5 0 3.5-2 3.5-4.5 0-3.5-3.5-3.5-5-2.5z"/><path d="M12 6V3.5M12 4c1-1.5 2.5-1.5 3-1"/>',

  /* Grundschulpaedagogik – Wandtafel */
  grundschulpaedagogik: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 8h3M7 11h4M13 8h4M13 11h3"/><path d="M9 20h6M9 17v3M15 17v3"/>',

  /* Kindheitspaedagogik – Baukloetze */
  kindheitspaedagogik: '<g transform="translate(-0.25 0.75)"><rect x="4" y="12" width="7" height="7"/><rect x="13" y="14" width="7" height="5"/><rect x="6" y="5" width="7" height="7"/><circle cx="17" cy="7" r="3.5"/></g>',

  /* Sonderpaedagogik – Figur mit erhobenen, offenen Armen */
  sonderpaedagogik: '<circle cx="12" cy="5" r="2.5"/><path d="M5 7l4 4h6l4-4"/><path d="M12 11v4"/><path d="M12 15l-3 6M12 15l3 6"/>',

  /* Kunstpaedagogik – Farbpalette mit Pinsel */
  kunstpaedagogik: '<g transform="translate(-0 0.625)"><ellipse cx="12" cy="14" rx="8.5" ry="6"/><circle cx="8" cy="13" r="1.3" fill="currentColor"/><circle cx="12" cy="11.5" r="1.3" fill="currentColor"/><circle cx="16" cy="13" r="1.3" fill="currentColor"/><path d="M16 6l2-3M16 6v8"/></g>',

  /* ── Bauen & Planen ──────────────────────────────────────────────── */

  /* Architektur – Zirkel / A-Rahmen */
  architektur: '<path d="M12 3L4 21"/><path d="M12 3l8 18"/><path d="M6 15h12"/>',

  /* Bauingenieurwesen – Haengebruecke */
  bauingenieur: '<path d="M3 16h18"/><path d="M7 5v14M17 5v14"/><path d="M3 12c2 0 4-2 4-7 0 6 3 8 5 8s5-2 5-8c0 5 2 7 4 7"/><path d="M9.5 11.2V16M12 13v3M14.5 11.2V16"/>',

  /* Innenarchitektur – Sofa */
  innenarchitektur: '<path d="M5 8h14v5H5z"/><path d="M3 11v5h18v-5"/><path d="M3 16v3M21 16v3"/><path d="M7 8V6h10v2"/>',

  /* Landschaftsarchitektur – Baumkrone mit Stamm und Gartenweg */
  landschaftsarchitektur: '<path d="M6 13a3.5 3.5 0 0 1-1-6.5A4 4 0 0 1 12 4.5a3.5 3.5 0 0 1 1.5 6.5A3 3 0 0 1 11 13z"/><path d="M8.5 13v8M8.5 16l-2-2M8.5 15l2-2"/><path d="M3 21h18"/><path d="M13 21l2.5-6M20.5 21L19 15"/>',

  /* Raumplanung – Stadtplanraster */
  raumplanung: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',

  /* Vermessungswesen – Theodolit auf Stativ */
  vermessung: '<circle cx="12" cy="6" r="3"/><path d="M12 9v3"/><path d="M12 12l-6 9M12 12l6 9"/><path d="M8 17h8"/>',

  /* ── Medien & Kommunikation ──────────────────────────────────────── */

  /* Kommunikationswissenschaft – Megafon mit Schallwellen */
  kommunikationswissenschaft: '<path d="M3 9v6h3l7 6V3L6 9z"/><path d="M16 9c1 1 1.5 2 1.5 3s-.5 2-1.5 3"/><path d="M19 7c1.5 1.5 2.5 3 2.5 5s-1 3.5-2.5 5"/>',

  /* Medienwissenschaft – Filmklappe */
  medienwissenschaft: '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 8l3-5h12l3 5"/><path d="M6 3l3 5M11 3l3 5M16 3l3 5"/><path d="M10 14v4l4-2z" fill="currentColor"/>',

  /* ── Kunst & Design ──────────────────────────────────────────────── */

  /* Grafikdesign – Zeichenstift-Cursor */
  grafikdesign: '<path d="M12 3l-7 14h4v4h6v-4h4z"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',

  /* Kunstgeschichte – Bilderrahmen */
  kunstgeschichte: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M6 15l3-4 3 3 3-5 3 4"/><circle cx="8" cy="9" r="1.5" fill="currentColor"/>',

  /* Industriedesign – 3D-Wuerfel (isometrisch) */
  industriedesign: '<path d="M12 3l8 5v8l-8 5-8-5V8z"/><path d="M12 3v10l8-5"/><path d="M12 13l-8-5"/>',

  /* Musik – Achtelnoten */
  musik: '<circle cx="7" cy="18" r="3" fill="currentColor"/><circle cx="17" cy="16" r="3" fill="currentColor"/><path d="M10 18V5l10-2v15"/>',

  /* Sportwissenschaft – Laeufer mit Kopf */
  sport: '<g transform="translate(-0 0.5)"><circle cx="15" cy="4.5" r="2.5" fill="currentColor"/><path d="M14 8l-3 6"/><path d="M14 8l-4 1-2 3M14 8l3 2.5 3-1.5"/><path d="M11 14l4 2v5M11 14l-2 4H4"/></g>',

  /* ── Natur & Umwelt ──────────────────────────────────────────────── */

  /* Agrarwissenschaft – Aehre */
  agrar: '<path d="M12 21V8"/><path d="M9 7c0-2 1.5-4 3-4s3 2 3 4"/><path d="M8 11l4-3 4 3"/><path d="M7 14l5-3 5 3"/><path d="M6 17l6-3 6 3"/>',

  /* Forstwissenschaft – Tanne */
  forst: '<path d="M12 3l-5 6h3l-4 5h3l-5 7h16l-5-7h3l-4-5h3z"/><path d="M11 21h2"/>',

  /* Umwelttechnik – Zahnrad mit Blatt */
  umwelttechnik: '<circle cx="12" cy="12" r="6.5"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/><path d="M9 15c0-4 2-6 6-7-4 1-6 3-6 7z" fill="currentColor"/>',

  /* Geografie – Globus */
  geografie: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><ellipse cx="12" cy="12" rx="4" ry="9"/>',

  /* ── Soziales & Jura ─────────────────────────────────────────────── */

  /* Jura – Waage der Gerechtigkeit mit Aufhaengung */
  jura: '<path d="M12 3v18M8 21h8"/><path d="M5 7h14"/><path d="M3 13l2-6 2 6M17 13l2-6 2 6"/><path d="M3 13a2 2 0 0 0 4 0M17 13a2 2 0 0 0 4 0"/>',

  /* Soziale Arbeit – Haus mit Herz */
  sozialearbeit: '<path d="M3 10l9-7 9 7"/><rect x="5" y="10" width="14" height="11" rx="1"/><path d="M12 19c-3-2.5-4-4-4-5.5a2 2 0 0 1 4-.5 2 2 0 0 1 4 .5c0 1.5-1 3-4 5.5"/>'

};

/* Ueberschreibung: symbolSvg jedes Fachs durch neues Symbol ersetzen */
(function () {
  "use strict";
  if (!window.FAECHER) return;
  var S = window.FACH_SYMBOLE;
  window.FAECHER.forEach(function (f) {
    if (S[f.id]) f.symbolSvg = S[f.id];
  });
})();
