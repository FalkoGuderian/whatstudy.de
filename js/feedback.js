/* Fehler und Wünsche senden: Dialog, der an den Worker whatstudy-feedback (feedback-server/) postet; der schickt eine Mail.
   Gesendet wird nur auf Knopfdruck. Texte Deutsch/Englisch nach window.LANG. */
(function () {
  "use strict";
  var ZIEL = "https://whatstudy-feedback.falko-guderian.workers.dev/v1/feedback", MAIL = "kontakt@whatstudy.de";
  var TX = {
    de: {
      titel: "Fehler & Wünsche", fehler: "Fehler", wunsch: "Wunsch", sonstiges: "Sonstiges",
      text: "Deine Nachricht", platz: { fehler: "Was ist passiert? Wo in der App?", wunsch: "Was wünschst du dir?", sonstiges: "Was möchtest du uns sagen?" },
      email: "E-Mail für eine Antwort (freiwillig)",
      hinweis: "Beim Senden gehen deine Nachricht, die Adresse (falls angegeben) und technische Angaben (App oder Web, Version, Sprache, Bildschirmgröße, Browser) per E-Mail an uns. Dein Verlauf wird nicht mitgeschickt.",
      senden: "Senden", sendet: "Wird gesendet …", abbrechen: "Abbrechen", schliessen: "Schließen",
      danke: "Danke! Deine Nachricht ist angekommen.",
      kurz: "Bitte schreib mindestens ein paar Wörter.", falschmail: "Die E-Mail-Adresse sieht nicht richtig aus.",
      zuoft: "Zu viele Nachrichten. Bitte warte eine Minute.",
      kaputt: "Das Senden hat nicht geklappt. Bitte versuche es später oder schreib an " + MAIL + "."
    },
    en: {
      titel: "Bugs & ideas", fehler: "Bug", wunsch: "Idea", sonstiges: "Other",
      text: "Your message", platz: { fehler: "What happened? Where in the app?", wunsch: "What would you like to see?", sonstiges: "What would you like to tell us?" },
      email: "E-mail for a reply (optional)",
      hinweis: "When you send, your message, the address (if given) and technical details (app or web, version, language, screen size, browser) reach us by e-mail. Your history is not sent.",
      senden: "Send", sendet: "Sending …", abbrechen: "Cancel", schliessen: "Close",
      danke: "Thank you! Your message has arrived.",
      kurz: "Please write at least a few words.", falschmail: "The e-mail address does not look right.",
      zuoft: "Too many messages. Please wait a minute.",
      kaputt: "Sending failed. Please try again later or write to " + MAIL + "."
    }
  };
  function L() { return window.LANG === "en" ? TX.en : TX.de; }
  window.FEEDBACK_TITEL = function () { return L().titel; };

  function neu(tag, eig) { var e = document.createElement(tag); for (var k in eig) { if (k === "text") e.textContent = eig[k]; else e.setAttribute(k, eig[k]); } return e; }

  function angaben() {
    var i = {
      plattform: window.Capacitor && (!Capacitor.isNativePlatform || Capacitor.isNativePlatform()) ? "Android-App" : "Webapp",
      sprache: window.LANG === "en" ? "en" : "de",
      bildschirm: window.innerWidth + "x" + window.innerHeight,
      browser: navigator.userAgent
    };
    var P = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App;
    if (i.plattform !== "Android-App" || !P || !P.getInfo) return Promise.resolve(i);
    return P.getInfo().then(function (a) { i.version = a.version + " (" + a.build + ")"; return i; }, function () { return i; });
  }

  window.zeigeFeedback = function () {
    var t = L(), alt = document.getElementById("dlg"); if (alt) alt.remove();
    var art = "fehler";
    var dlg = neu("div", { id: "dlg", "class": "dialog", role: "dialog", "aria-modal": "true" });
    var box = neu("form", { "class": "dialog-box feedback-box", novalidate: "" }); dlg.appendChild(box);
    box.appendChild(neu("h2", { text: t.titel }));
    var chips = neu("div", { "class": "wahlchips recht-tabs", role: "group" }); box.appendChild(chips);
    var lt = neu("label", { "for": "fb-text", "class": "klein", text: t.text }); box.appendChild(lt);
    var feld = neu("textarea", { id: "fb-text", rows: "5", maxlength: "4000" }); box.appendChild(feld);
    box.appendChild(neu("label", { "for": "fb-mail", "class": "klein", text: t.email }));
    var mail = neu("input", { id: "fb-mail", type: "email", maxlength: "254", autocomplete: "email" }); box.appendChild(mail);
    var koeder = neu("input", { type: "text", name: "website", tabindex: "-1", autocomplete: "off", "aria-hidden": "true", "class": "fb-koeder" }); box.appendChild(koeder);
    box.appendChild(neu("p", { "class": "klein", text: t.hinweis }));
    var meldung = neu("p", { "class": "fb-meldung", role: "status" }); box.appendChild(meldung);
    var ok = neu("button", { type: "submit", "class": "knopf gross", text: t.senden }); box.appendChild(ok);
    var zu = neu("button", { type: "button", "class": "knopf zweit", text: t.abbrechen }); box.appendChild(zu);
    zu.addEventListener("click", function () { dlg.remove(); });

    function waehle(w) {
      art = w; feld.setAttribute("placeholder", t.platz[w]);
      Array.prototype.forEach.call(chips.children, function (k) { var an = k.getAttribute("data-w") === w; k.className = "wahlchip" + (an ? " an" : ""); k.setAttribute("aria-pressed", String(an)); });
    }
    ["fehler", "wunsch", "sonstiges"].forEach(function (w) {
      var b = neu("button", { type: "button", "data-w": w, text: t[w] });
      b.addEventListener("click", function () { waehle(w); }); chips.appendChild(b);
    });

    box.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var text = feld.value.trim(), adr = mail.value.trim();
      if (text.length < 5) { meldung.textContent = t.kurz; feld.focus(); return; }
      if (adr && !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(adr)) { meldung.textContent = t.falschmail; mail.focus(); return; }
      ok.disabled = true; meldung.textContent = t.sendet;
      var ab = window.AbortController ? new AbortController() : null;
      var uhr = setTimeout(function () { if (ab) ab.abort(); }, 30000);
      angaben().then(function (info) {
        return fetch(ZIEL, { method: "POST", headers: { "Content-Type": "application/json" }, signal: ab ? ab.signal : undefined,
          body: JSON.stringify({ art: art, text: text, email: adr, info: info, website: koeder.value }) });
      }).then(function (r) {
        clearTimeout(uhr);
        if (!r.ok) throw r.status;
        meldung.textContent = t.danke; feld.value = ""; ok.remove(); zu.textContent = t.schliessen; zu.className = "knopf gross";
      }).catch(function (s) {
        clearTimeout(uhr); ok.disabled = false; meldung.textContent = s === 429 ? t.zuoft : t.kaputt;   /* Text bleibt stehen */
      });
    });
    document.body.appendChild(dlg); waehle("fehler");
  };
})();
