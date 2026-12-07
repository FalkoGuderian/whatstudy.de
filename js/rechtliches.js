/* Rechtliches in der App: Datenschutz und Impressum, Deutsch/Englisch (nach window.LANG).
   Texte gleich der Online-Seite (whatstudy.de/datenschutz-app.html, erzeugt von whatstudy.de/veroeffentlichen.py aus dieser Datei). */
(function () {
  var MAIL = "kontakt@whatstudy.de", MAIL_DS = "datenschutz@whatstudy.de", URL_ONLINE = "https://whatstudy.de/datenschutz.html";
  var TX = {
    de: {
      titel: "Rechtliches", datenschutz: "Datenschutz", impressum: "Impressum", schliessen: "Schließen",
      online: "Online-Fassung: ",
      ds: [
        ["h", "1. Verantwortlicher"], ["p", "Falko Guderian (Anschrift siehe Impressum), E-Mail: " + MAIL_DS],
        ["h", "2. Kurzfassung"], ["p", "WhatStudy erhebt, speichert und überträgt keine personenbezogenen Daten an den Entwickler. Die Seite benötigt keine Anmeldung und kein Konto, setzt keine Cookies und enthält keine Werbung. Beim Aufruf verarbeitet der Hosting-Anbieter technisch notwendige Verbindungsdaten (siehe Abschnitt 4b), eine cookielose Reichweitenmessung zählt anonym die Aufrufe (siehe Abschnitt 4c), und fachbezogene Vorlese-Stimmen werden nachgeladen (siehe Abschnitt 4a). Ausnahme: Wenn Sie uns selbst eine Nachricht senden, erhalten wir deren Inhalt (Abschnitt 5b)."],
        ["h", "3. Was auf dem Gerät gespeichert wird"],
        ["ul", ["Profile, Antworten, Bewertungen und Fortschritt, die Sie eingeben, bleiben ausschließlich lokal in Ihrem Browser (lokaler Speicher dieser Website).", "Diese Daten verlassen das Gerät nicht. Es gibt keinen Server für Ihre Daten, keinen Abgleich und keine Cloud-Sicherung.", "Sie können die Daten jederzeit löschen, indem Sie in Ihrem Browser die Website-Daten für whatstudy.de löschen. Dieser Speicher ist für die Funktion der Seite technisch erforderlich."]],
        ["h", "4. Dateien, die Sie selbst speichern"], ["p", "Wenn Sie in der App ein Ergebnis oder Zertifikat speichern, lädt Ihr Browser die Datei in Ihren Download-Ordner. Was Sie mit der Datei danach tun (zum Beispiel teilen), entscheiden Sie selbst. Die Seite sendet sie nirgends hin."],
        ["h", "4a. Vorlese-Stimmen aus dem Netz"], ["p", "Beim Vorlesen von fachbezogenen Texten lädt die Seite kurze Audiodateien von buchtutor-content.pages.dev (Cloudflare Pages) nach. Dabei werden keine Eingaben, Profile oder Ergebnisse übertragen, sondern nur der Abruf der Audiodatei. Technisch bedingt sieht der Hosting-Anbieter (Cloudflare) dabei Ihre IP-Adresse und übliche Verbindungsdaten. Der Entwickler wertet diese nicht aus. Ohne Netz oder bei ausgeschaltetem Ton spricht die Sprachausgabe Ihres Geräts, und die Seite bleibt vollständig nutzbar."],
        ["h", "4b. Hosting"], ["p", "Diese Seite liegt bei GitHub Pages (GitHub, Inc., USA). Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie IP-Adresse, Zeitpunkt und aufgerufene Datei, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren Bereitstellung (Art. 6 Abs. 1 lit. f DSGVO). Die Übermittlung in die USA stützt sich auf Standardvertragsklauseln. Der Entwickler wertet diese Daten nicht aus. Die Domain wird bei STRATO GmbH, Berlin, verwaltet."],
        ["h", "4c. Reichweitenmessung"], ["p", "Zur Messung der Reichweite nutzt diese Seite Cloudflare Web Analytics (Cloudflare, Inc., USA). Der Dienst setzt keine Cookies, speichert nichts auf Ihrem Gerät und erstellt keine Profile über mehrere Seiten hinweg. Er zählt Seitenaufrufe (auch innerhalb der App, zum Beispiel welches Fach geöffnet wird) und Besuche und wertet grobe Angaben wie Seite, Herkunftsseite, Land, Browser und Gerätetyp aus; die IP-Adresse wird dafür technisch kurzzeitig verarbeitet. Rechtsgrundlage ist unser berechtigtes Interesse an einer bedarfsgerechten Gestaltung (Art. 6 Abs. 1 lit. f DSGVO). Die Übermittlung in die USA stützt sich auf Standardvertragsklauseln. Widerspruch ist jederzeit möglich, zum Beispiel per E-Mail an die Adresse im Impressum oder mit einem Werbeblocker. Eingaben, Profile und Ergebnisse werden nicht übertragen."],
        ["h", "5. Berechtigungen"], ["p", "Die Seite fordert keine Berechtigung Ihres Browsers an (kein Standort, keine Kontakte, kein Mikrofon, keine Kamera)."],
        ["h", "5b. Fehler und Wünsche senden"], ["p", "Nur wenn Sie unter „Fehler & Wünsche“ selbst auf „Senden“ tippen, werden Ihre Nachricht, Ihre E-Mail-Adresse (freiwillig, für eine Antwort) und technische Angaben (App oder Web, Version, Sprache, Bildschirmgröße, Browserkennung) übertragen. Ein Dienst bei Cloudflare, Inc. (USA) reicht sie als E-Mail an unser Postfach bei STRATO GmbH, Berlin, weiter und speichert sie nicht; die IP-Adresse wird dabei kurzzeitig zum Schutz vor Missbrauch verarbeitet. Die E-Mail löschen wir, sobald das Anliegen erledigt ist, spätestens nach zwölf Monaten. Rechtsgrundlage ist unser berechtigtes Interesse, Rückmeldungen zu bearbeiten (Art. 6 Abs. 1 lit. f DSGVO); die Übermittlung in die USA stützt sich auf Standardvertragsklauseln."],
        ["h", "6. Ihre Rechte"], ["p", "Sie haben nach der DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außer Nachrichten, die Sie selbst senden (5b), erhält der Entwickler keine Daten über Sie. Bei Fragen schreiben Sie an die oben genannte Mailadresse. Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren."],
        ["h", "7. Hinweis zum Inhalt"], ["p", "WhatStudy ist eine Orientierungshilfe zum Ausprobieren von Studienfächern und ersetzt keine Studienberatung. Angaben zu Fächern, Zulassung und Berufen sind allgemein gehalten und können ungenau oder veraltet sein. Bitte prüfen Sie sie bei der jeweiligen Hochschule. Teile der Inhalte wurden mit Hilfe von KI-Werkzeugen erstellt und redaktionell durchgesehen."]
      ],
      im: [
        ["p", "Falko Guderian\nLudwig-Renn-Allee 17\n01217 Dresden\nDeutschland"], ["p", "E-Mail: " + MAIL],
        ["h", "Haftung für Inhalte"], ["p", "Die Inhalte der Seite wurden mit Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und Aktualität kann jedoch keine Gewähr übernommen werden."],
        ["h", "Urheberrecht"], ["p", "Die Inhalte der Seite unterliegen dem deutschen Urheberrecht. Vervielfältigung und Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung."]
      ]
    },
    en: {
      titel: "Legal", datenschutz: "Privacy", impressum: "Legal notice", schliessen: "Close",
      online: "Online version: ",
      ds: [
        ["h", "1. Controller"], ["p", "Falko Guderian (address: see Legal Notice), e-mail: " + MAIL_DS],
        ["h", "2. Summary"], ["p", "WhatStudy does not collect, store or transmit personal data to the developer. The site needs no sign-in and no account, sets no cookies and contains no advertising. When you open it, the hosting provider processes technically necessary connection data (see section 4b), a cookie-free audience measurement counts visits anonymously (see section 4c), and subject-related read-aloud voices are loaded (see section 4a). Exception: if you send us a message yourself, we receive its content (section 5b)."],
        ["h", "3. What is stored on your device"],
        ["ul", ["Profiles, answers, ratings and progress that you enter stay in your browser only (local storage of this website).", "This data does not leave your device. There is no server for your data, no sync and no cloud backup.", "You can delete it at any time by clearing the site data for whatstudy.de in your browser. This storage is technically required for the site to work."]],
        ["h", "4. Files you save yourself"], ["p", "If you save a result or certificate in the app, your browser downloads the file to your download folder. What you do with the file afterwards (for example sharing it) is up to you. The site does not send it anywhere."],
        ["h", "4a. Read-aloud voices from the network"], ["p", "When the site reads subject-related texts aloud, it downloads short audio files from buchtutor-content.pages.dev and whatstudy-voices-en.pages.dev (Cloudflare Pages). No input, profile or result is transmitted; only the audio file is requested. As is technically unavoidable, the hosting provider (Cloudflare) sees your IP address and usual connection data. The developer does not evaluate them. Offline, or with sound switched off, the text-to-speech of your device is used and the site stays fully usable."],
        ["h", "4b. Hosting"], ["p", "This site is hosted on GitHub Pages (GitHub, Inc., USA). When you open it, GitHub processes technically necessary data such as IP address, time and requested file in order to deliver the site and protect it against attacks. The legal basis is our legitimate interest in secure provision (Art. 6(1)(f) GDPR). Transfers to the USA rely on standard contractual clauses. The developer does not evaluate this data. The domain is managed by STRATO GmbH, Berlin."],
        ["h", "4c. Audience measurement"], ["p", "To measure reach, this site uses Cloudflare Web Analytics (Cloudflare, Inc., USA). The service sets no cookies, stores nothing on your device and builds no profiles across sites. It counts page views (also inside the app, for example which subject is opened) and visits and evaluates coarse data such as page, referrer, country, browser and device type; the IP address is processed only briefly for this. The legal basis is our legitimate interest in needs-based design (Art. 6(1)(f) GDPR). Transfers to the USA rely on standard contractual clauses. You can object at any time, for example by e-mail to the address in the legal notice or with an ad blocker. No input, profile or result is transmitted."],
        ["h", "5. Permissions"], ["p", "The site requests no browser permission (no location, contacts, microphone or camera)."],
        ["h", "5b. Sending bugs and ideas"], ["p", "Only if you tap \"Send\" yourself under \"Bugs & ideas\", your message, your e-mail address (optional, for a reply) and technical details (app or web, version, language, screen size, browser identifier) are transmitted. A service at Cloudflare, Inc. (USA) forwards them as an e-mail to our mailbox at STRATO GmbH, Berlin, and does not store them; the IP address is processed briefly to prevent abuse. We delete the e-mail once the matter is settled, at the latest after twelve months. The legal basis is our legitimate interest in handling feedback (Art. 6(1)(f) GDPR); transfers to the USA rely on standard contractual clauses."],
        ["h", "6. Your rights"], ["p", "Under the GDPR you have the right of access, rectification, erasure, restriction of processing, data portability and objection. Apart from messages you send yourself (5b), the developer receives no data about you. For questions write to the e-mail address above. You may also lodge a complaint with a data protection supervisory authority."],
        ["h", "7. Note on content"], ["p", "WhatStudy is an orientation aid for trying out fields of study and does not replace academic advice. Information on subjects, admission and careers is general and may be inaccurate or outdated; please check with the university concerned. Parts of the content were created with the help of AI tools and editorially reviewed."]
      ],
      im: [
        ["p", "Falko Guderian\nLudwig-Renn-Allee 17\n01217 Dresden\nGermany"], ["p", "E-mail: " + MAIL],
        ["p", "The content of the site was created with care, but no guarantee can be given for its accuracy, completeness or currency. The content is protected by German copyright law; reproduction or use beyond the limits of copyright law requires written consent."]
      ]
    }
  };
  function L() { return window.LANG === "en" ? TX.en : TX.de; }
  window.RECHTLICHES_TITEL = function () { return L().titel; };
  window.zeigeRechtliches = function (start) {
    var t = L(), alt = document.getElementById("dlg"); if (alt) alt.remove();
    var dlg = document.createElement("div"); dlg.id = "dlg"; dlg.className = "dialog"; dlg.setAttribute("role", "dialog"); dlg.setAttribute("aria-modal", "true");
    var box = document.createElement("div"); box.className = "dialog-box recht-box"; dlg.appendChild(box);
    var h = document.createElement("h2"); h.textContent = t.titel; box.appendChild(h);
    var tabs = document.createElement("div"); tabs.className = "wahlchips recht-tabs"; tabs.setAttribute("role", "group"); box.appendChild(tabs);
    var body = document.createElement("div"); body.className = "recht-text"; box.appendChild(body);
    var on = document.createElement("p"); on.className = "klein"; on.textContent = t.online + URL_ONLINE; box.appendChild(on);
    function zeige(welche) {
      body.textContent = ""; body.scrollTop = 0;
      (welche === "im" ? t.im : t.ds).forEach(function (b) {
        if (b[0] === "ul") { var ul = document.createElement("ul"); b[1].forEach(function (s) { var li = document.createElement("li"); li.textContent = s; ul.appendChild(li); }); body.appendChild(ul); }
        else { var e = document.createElement(b[0] === "h" ? "h3" : "p"); e.textContent = b[1]; if (b[0] === "p") e.style.whiteSpace = "pre-line"; body.appendChild(e); }
      });
      Array.prototype.forEach.call(tabs.children, function (k) { var an = k.getAttribute("data-w") === welche; k.className = "wahlchip" + (an ? " an" : ""); k.setAttribute("aria-pressed", String(an)); });
    }
    [["ds", t.datenschutz], ["im", t.impressum]].forEach(function (x) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("data-w", x[0]); b.textContent = x[1];
      b.addEventListener("click", function () { zeige(x[0]); }); tabs.appendChild(b);
    });
    var z = document.createElement("button"); z.type = "button"; z.className = "knopf gross"; z.textContent = t.schliessen;
    z.addEventListener("click", function () { dlg.remove(); }); box.appendChild(z);
    document.body.appendChild(dlg); zeige(start === "im" ? "im" : "ds");
  };
})();
