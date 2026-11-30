/* Einführung (Onboarding), Deutsch/Englisch.
   Zwei Teile, Idee wie die Tour in BuchTutor (Spotlight + Tooltip + Punkte + „Verstanden“), aber ohne dessen Abhängigkeiten (Tailwind, lucide):
   1. willkommen(fertig, erzwingen): Vollbild-Folien vor dem Studentenausweis, nur beim ersten Start.
   2. tour(): Spotlight-Rundgang auf „Entdecken“ (Modus-Karten, Reiter Orbit, Reiter Ich), einmalig.
   Merker in localStorage (whatstudy_onb = {w:1,t:1}); „Ich → Einführung“ setzt ihn zurück.
   Texte stehen hier selbst in beiden Sprachen (kein Eintrag in i18n_en.js nötig). Läuft nicht im Testmodus (?test=1), außer mit ?onb=1. */
(function () {
  "use strict";
  var KEY = "whatstudy_onb";
  var DE = window.LANG !== "en";
  function X(de, en) { return DE ? de : en; }
  function lies() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function schreibe(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function svg(inner) { var s = el("span", { "class": "onb-sym", "aria-hidden": "true" }); s.innerHTML = '<svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>'; return s; }
  function aus() { var a = document.getElementById("onb"); if (a) a.remove(); document.removeEventListener("keydown", taste, true); }
  var onEsc = null, onBack = null;
  function taste(ev) { if (ev.key === "Escape" && onEsc) { ev.preventDefault(); onEsc(); } }
  function aktiv() { return !/[?&]test=1/.test(location.search) || /[?&]onb=1/.test(location.search); }

  /* ---------- 1. Willkommen-Folien ---------- */
  var FOLIEN = [
    { sym: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-25 12 12)"/>',
      t: X("Willkommen bei WhatStudy", "Welcome to WhatStudy"),
      p: X("Fächer ausprobieren, bevor du dich entscheidest. Kleine echte Aufgaben aus dem ersten Studienjahr, ehrliche Fakten, keine Noten.", "Try out subjects before you decide. Small, real tasks from the first year of study, honest facts, no grades.") },
    { sym: '<rect x="5" y="4" width="14" height="16" rx="2.5"/><path d="M9 12l2 2 4-4"/>',
      t: X("1. Eindruck: Karten wischen", "First impression: swipe cards"),
      p: X("Pro Fach ein paar kurze Karten, etwa 30 Sekunden je Karte: Was wäre unbequem? Könntest du damit leben? Du entscheidest mit Ja oder Nein.", "A few short cards per subject, about 30 seconds each: What would be uncomfortable? Could you live with it? You answer yes or no.") },
    { sym: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>',
      t: X("Ausprobieren", "Try it out"),
      p: X("Eine echte erste Aufgabe aus dem Studium, etwa 10 Minuten je Fach. So merkst du, wie sich das Fach wirklich anfühlt.", "A real first task from the course, about 10 minutes per subject. You find out how the subject really feels.") },
    { sym: '<circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="10"/><circle cx="18.2" cy="8.4" r="1.4" fill="currentColor"/><circle cx="6.4" cy="15.6" r="1.1" fill="currentColor"/>',
      t: X("Dein Orbit", "Your orbit"),
      p: X("Aus deinen Antworten entsteht dein Orbit: Fächer, die zu dir passen, kreisen nah um dich. Du kannst Fachgebiete selbst gewichten.", "Your answers build your orbit: subjects that suit you circle close to you. You can weight subject areas yourself.") },
    { sym: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
      t: X("Bleibt bei dir", "Stays with you"),
      p: X("Ohne Konto, dein Verlauf bleibt auf diesem Gerät. Das ist eine Orientierung, keine Beratung. Die Fälle sind konstruiert und KI-gestützt gebaut. Sie sind keine Garantie und können künftig angepasst werden.", "No account, your progress stays on this device. This is orientation, not advice. The cases are constructed and built with AI support. They are no guarantee and may be adjusted in future.") }
  ];

  function willkommen(fertig, erzwingen) {
    var o = lies();
    var i = 0, nachSprachwechsel = false;
    try { var gi = parseInt(sessionStorage.getItem("whatstudy_onb_i"), 10); if (gi >= 0 && gi < FOLIEN.length) { i = gi; nachSprachwechsel = true; } sessionStorage.removeItem("whatstudy_onb_i"); } catch (e) {}
    if (!erzwingen && !nachSprachwechsel && (o.w || !aktiv())) { if (fertig) fertig(); return; }
    if (!erzwingen && aktiv() && !o.w) { o.w = 1; schreibe(o); }   /* Merker schon beim Zeigen: Abbruch/App-Ende zeigt die Einführung nicht erneut */
    aus();
    var root = el("div", { id: "onb", "class": "onb onb-voll", role: "dialog", "aria-modal": "true", "aria-label": X("Einführung", "Introduction") });
    function ende() { var n = lies(); n.w = 1; schreibe(n); aus(); onEsc = null; onBack = null; if (fertig) fertig(); }
    onEsc = ende; onBack = function () { if (i > 0) { i--; zeichne(); } else ende(); };
    document.addEventListener("keydown", taste, true);
    function zeichne() {
      while (root.firstChild) root.removeChild(root.firstChild);
      var f = FOLIEN[i], letzte = i === FOLIEN.length - 1;
      var weiter = el("button", { type: "button", "class": "knopf gross onb-weiter", text: letzte ? X("Los geht’s", "Let’s go") : X("Weiter", "Next"), onclick: function () { if (letzte) ende(); else { i++; zeichne(); } } });
      root.appendChild(el("div", { "class": "onb-kopf" }, [
        i > 0 ? el("button", { type: "button", "class": "onb-link", text: "← " + X("Zurück", "Back"), onclick: function () { i--; zeichne(); } }) : el("span"),
        letzte ? el("span") : el("button", { type: "button", "class": "onb-link", text: X("Überspringen", "Skip"), onclick: ende })
      ]));
      root.appendChild(el("div", { "class": "wahlchips sprachwahl onb-sprache", role: "group", "aria-label": "Sprache / Language" }, [["de", "Deutsch"], ["en", "English"]].map(function (x) {
        return el("button", { type: "button", lang: x[0], "class": "wahlchip" + (window.LANG === x[0] ? " an" : ""), "aria-pressed": String(window.LANG === x[0]), text: x[1], onclick: function () {
          if (window.LANG === x[0] || !window.spracheWechseln) return;
          try { sessionStorage.setItem("whatstudy_onb_i", String(i)); } catch (e) {}   /* gleiche Folie nach dem Neuladen */
          window.spracheWechseln(x[0]);
        } });
      })));
      root.appendChild(el("div", { "class": "onb-mitte" }, [
        svg(f.sym),
        el("h2", { text: f.t }),
        el("p", { text: f.p })
      ]));
      var punkte = el("div", { "class": "onb-punkte", "aria-hidden": "true" }, FOLIEN.map(function (_, k) { return el("span", { "class": k === i ? "an" : "" }); }));
      root.appendChild(el("div", { "class": "onb-fuss" }, [punkte, weiter, el("div", { "class": "klein onb-zaehler", text: (i + 1) + " / " + FOLIEN.length })]));
      weiter.focus();
    }
    zeichne();
    document.body.appendChild(root);
  }

  /* ---------- 2. Spotlight-Rundgang ---------- */
  var SCHRITTE = [
    { sel: ".modus.a-flirt", pos: "unten", t: X("1. Eindruck", "First impression"), p: X("Wische schnell durch kurze Karten eines Fachs, etwa 30 Sekunden je Karte. Ideal zum Anfangen.", "Swipe quickly through short cards of a subject, about 30 seconds each. A good way to start.") },
    { sel: ".modus.a-date", pos: "unten", t: X("Ausprobieren", "Try it out"), p: X("Eine echte erste Aufgabe aus dem Studium, etwa 10 Minuten je Fach. Danach weißt du mehr.", "A real first task from the course, about 10 minutes per subject. Afterwards you know more.") },
    { sel: ".reiter-knopf.r-orbit", pos: "oben", t: X("Orbit", "Orbit"), p: X("Hier siehst du, welche Fächer zu dir passen. Er wird genauer, je mehr du beantwortest.", "Here you see which subjects suit you. It gets more accurate the more you answer.") },
    { sel: ".reiter-knopf.r-ich", pos: "oben", t: X("Ich", "Me"), p: X("Punkte, Gewichtung, Einstellungen, und diese Einführung zum Wiederholen.", "Points, weighting, settings, and this introduction to watch again.") }
  ];

  function tour(erzwingen) {
    var o = lies();
    if (!erzwingen && (o.t || !aktiv())) return;
    if (document.getElementById("onb")) return;
    var schritte = SCHRITTE.filter(function (s) { var e = document.querySelector(s.sel); return e && e.offsetParent !== null; });
    if (!schritte.length) return;
    var i = 0, root = el("div", { id: "onb", "class": "onb onb-tour", role: "dialog", "aria-modal": "true", "aria-label": X("Rundgang", "Tour") });
    var loch = el("div", { "class": "onb-loch" }), tip = el("div", { "class": "onb-tip" });
    root.appendChild(loch); root.appendChild(tip);
    function ende() { var n = lies(); n.t = 1; schreibe(n); aus(); onEsc = null; onBack = null; window.removeEventListener("resize", lege); }
    onEsc = ende; onBack = function () { if (i > 0) { i--; zeichne(); } else ende(); };
    document.addEventListener("keydown", taste, true);
    function lege() {
      var s = schritte[i], ziel = document.querySelector(s.sel); if (!ziel) { ende(); return; }
      var r = ziel.getBoundingClientRect(), pad = 6;
      loch.style.cssText = "transform:translate(" + (r.left - pad) + "px," + (r.top - pad) + "px);width:" + (r.width + 2 * pad) + "px;height:" + (r.height + 2 * pad) + "px";
      var vw = window.innerWidth, vh = window.innerHeight, tb = Math.min(320, vw - 32);
      tip.style.width = tb + "px";
      var th = tip.offsetHeight, top = s.pos === "oben" ? r.top - pad - th - 14 : r.bottom + pad + 14;
      if (top + th > vh - 8) top = r.top - pad - th - 14;
      if (top < 8) top = Math.min(vh - th - 8, r.bottom + pad + 14);
      var left = Math.max(16, Math.min(vw - tb - 16, r.left + r.width / 2 - tb / 2));
      tip.style.top = Math.max(8, top) + "px"; tip.style.left = left + "px"; tip.style.visibility = "visible";
    }
    function zeichne() {
      var s = schritte[i], ziel = document.querySelector(s.sel), letzte = i === schritte.length - 1;
      if (ziel && ziel.scrollIntoView && !ziel.closest(".reiter")) { try { ziel.scrollIntoView({ block: "center" }); } catch (e) {} }
      while (tip.firstChild) tip.removeChild(tip.firstChild);
      var weiter = el("button", { type: "button", "class": "knopf gross onb-weiter", text: letzte ? X("Verstanden", "Got it") : X("Weiter", "Next"), onclick: function () { if (letzte) ende(); else { i++; zeichne(); } } });
      tip.appendChild(el("div", { "class": "onb-tip-t", text: s.t }));
      tip.appendChild(el("p", { text: s.p }));
      tip.appendChild(el("div", { "class": "onb-punkte klein", "aria-hidden": "true" }, schritte.map(function (_, k) { return el("span", { "class": k === i ? "an" : "" }); })));
      tip.appendChild(el("div", { "class": "onb-tip-knoepfe" }, [letzte ? null : el("button", { type: "button", "class": "onb-link", text: X("Überspringen", "Skip"), onclick: ende }), weiter]));
      setTimeout(function () { lege(); weiter.focus(); }, 60);
    }
    window.addEventListener("resize", lege);
    document.body.appendChild(root);
    zeichne();
  }

  /* „Ich → Einführung“: alles zurücksetzen, Folien zeigen, danach Entdecken mit Rundgang */
  function wiederholen(danach) { schreibe({}); willkommen(function () { if (danach) danach(); }, true); }
  function gesehen() { return !!lies().w; }
  function alsGesehen() { var n = lies(); n.w = 1; n.t = 1; schreibe(n); }
  /* Android-Zurück: true = Einführung hat es verbraucht (eine Folie/ein Schritt zurück oder beendet) */
  function zurueck() { if (!document.getElementById("onb")) return false; if (onBack) onBack(); else aus(); return true; }
  window.Onboarding = { zurueck: zurueck, willkommen: willkommen, tour: tour, wiederholen: wiederholen, gesehen: gesehen, alsGesehen: alsGesehen, aktiv: aktiv };
})();
