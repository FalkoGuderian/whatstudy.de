/* Schnupperstudium – Oberfläche. Kein Framework. Spielstand lokal (localStorage). */
(function () {
  "use strict";
  var KEY = "probestudium_match_v1";
  var KEY_TEST = KEY + "_testprofil";
  function neuS() { return { name: "", stimme: true, erledigt: {}, sterne: {}, notizen: {}, vermutung: {}, swipe: { antw: {} }, gewicht: { gebiet: {}, fach: {} } }; }
  var S = neuS();
  var aktivTest = null;   /* gesetzt = Testmodus mit simuliertem Profil; der echte Spielstand bleibt unter KEY unberührt */
  var app = document.getElementById("app");
  var testModus = /[?&]test=1/.test(location.search);

  function laden() {
    try {
      var t = localStorage.getItem(KEY_TEST);
      if (t) { var to = JSON.parse(t); aktivTest = { id: to.id, name: to.name }; for (var k2 in to.state) S[k2] = to.state[k2]; return; }
      var r = localStorage.getItem(KEY); if (r) { var o = JSON.parse(r); for (var k in o) S[k] = o[k]; }
    } catch (e) {}
    try { var gg = S.gewicht && S.gewicht.gebiet; if (gg) [["Ingenieurwesen", "Technik"], ["Leben und Gesundheit", "Leben"]].forEach(function (u) { if (gg[u[0]] != null) { if (gg[u[1]] == null) gg[u[1]] = gg[u[0]]; delete gg[u[0]]; } }); } catch (e2) {}   /* Gebiete seit 2026-11-12 umbenannt */
  }
  function speichern() {
    try {
      if (aktivTest) localStorage.setItem(KEY_TEST, JSON.stringify({ id: aktivTest.id, name: aktivTest.name, state: S }));
      else localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
    punkteMelden();
  }

  /* Gebietsnamen sind Schlüssel im Spielstand (deutsch); nur die Anzeige wird übersetzt */
  var GEBIET_ANZ = {}; ["Geistig und Soziales", "Leben", "Natur", "Technik"].forEach(function (n) { GEBIET_ANZ[n] = T(n); });
  function anz(t) { return typeof t === "string" && GEBIET_ANZ[t] ? GEBIET_ANZ[t] : t; }
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k === "text") e.textContent = anz(attrs[k]);
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(anz(c)) : c); });
    return e;
  }
  function leeren() { while (app.firstChild) app.removeChild(app.firstChild); document.body.classList.remove("nacht", "farbkopf", "mit-reiter"); window.scrollTo(0, 0); sprechenStop(); }
  function btn(text, fn, cls) { return el("button", { "class": "knopf " + (cls || ""), type: "button", onclick: fn, text: text }); }
  function fach(id) { return FAECHER.filter(function (f) { return f.id === id; })[0]; }
  function mischen(arr, seed) {
    var a = arr.slice(), s = seed || 7;
    for (var i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; var j = Math.floor(s / 233280 * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* wie mischen, aber garantiert nicht die Ausgangsreihenfolge */
  function mischenAnders(arr, seed) {
    var a = mischen(arr, seed), gleich = a.every(function (x, i) { return x === arr[i]; });
    if (gleich && a.length > 1) a.push(a.shift());
    return a;
  }

  /* ---------- Stimme: Vorlesen aller Texte (aufgenommene Stimme, Ersatz: Sprachausgabe des Geräts) ---------- */
  var gesprochenLog = {};          /* nur für den Aufnahme-Lauf (?test=1) */
  var queueId = 0, spielt = null;
  function normText(t) { return String(t).replace(/\s+/g, " ").trim(); }
  function fnv(bytes, seed) { var h = seed >>> 0; for (var i = 0; i < bytes.length; i++) { h ^= bytes[i]; h = Math.imul(h, 16777619) >>> 0; } return ("00000000" + h.toString(16)).slice(-8); }
  function textId(t) { var b = new TextEncoder().encode(normText(t)); return fnv(b, 2166136261) + fnv(b, 0x9747b28c); }
  window.__textId = textId;
  function sprechenStop() {
    queueId++;
    try { if (spielt) { spielt.onended = spielt.onerror = null; spielt.pause(); spielt = null; } } catch (e) {}
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }
  function geraeteStimme(text, fertig) {
    try {
      if (!window.speechSynthesis) return fertig();
      var u = new SpeechSynthesisUtterance(text); u.lang = LANG === "en" ? "en-US" : "de-DE"; u.onend = u.onerror = fertig; speechSynthesis.speak(u);
    } catch (e) { fertig(); }
  }
  /* ---------- Stimmen aus der Cloud: Fach-Texte liegen nicht im App-Paket, sondern bei Cloudflare (BuchTutorContent/whatstudy) und werden nur im 1. Eindruck geladen ---------- */
  var CLOUD_URL = LANG === "en" ? window.STIMME_URL_EN : window.STIMME_URL, CLOUD_KEY = KEY + "_cloudver" + (LANG === "en" ? "_en" : ""), cloudVer = null, cloudP = null, vorgeladen = {};
  function imEindruck() { return !!app.querySelector("main.swipe"); }
  function cloudStart() {   /* version.json holen (immer frisch); offline gilt der zuletzt gemerkte Stand */
    if (cloudP) return cloudP;
    if (testModus || !CLOUD_URL) return (cloudP = Promise.resolve());
    cloudP = fetch(CLOUD_URL + "version.json", { cache: "no-store" }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { cloudVer = j; try { localStorage.setItem(CLOUD_KEY, JSON.stringify(j)); } catch (e) {} })
      .catch(function () { try { var g = localStorage.getItem(CLOUD_KEY); if (g) cloudVer = JSON.parse(g); } catch (e) {} cloudP = null; });
    return cloudP;
  }
  function cloudUrl(tid) {   /* ?v=<Hash der Datei>: neu gesprochene Stimmen werden neu geholt, unveränderte kommen aus dem Cache */
    var h = cloudVer && cloudVer.stimme && cloudVer.stimme[tid];
    return h ? CLOUD_URL + "stimme/" + tid + ".opus?v=" + h : null;
  }
  function cloudVorladen(texte) {
    if (!S.stimme || testModus || (navigator.onLine === false)) return;
    texte.forEach(function (t) {
      var u = cloudUrl(textId(t)); if (!u || vorgeladen[u]) return; vorgeladen[u] = 1;
      try { var a = new Audio(); a.preload = "auto"; a.src = u; } catch (e) {}
    });
  }
  function sprecheStueck(text, id, fertig) {
    var tid = textId(text), quelle = "stimme/" + (LANG === "en" ? "en/" : "") + tid + ".opus", fachSet = LANG === "en" ? window.STIMME_FACH_EN : window.STIMME_FACH;
    if (fachSet && fachSet[tid]) {   /* fachbezogen: Stimme kommt aus der Cloud (Wischkarten und Stationen), ohne Netz/Treffer Sprachausgabe des Geräts */
      cloudStart().then(function () {
        if (id !== queueId) return;
        var q = cloudUrl(tid);
        if (!q) { geraeteStimme(text, fertig); return; }
        spieleDatei(q, text, id, fertig);
      });
      return;
    }
    spieleDatei(quelle, text, id, fertig);
  }
  function spieleDatei(quelle, text, id, fertig) {
    var a = new Audio(quelle); spielt = a;
    var weiter = function () { if (a._fertig) return; a._fertig = true; if (spielt === a) spielt = null; fertig(); };
    a.onended = weiter;
    var fehl = function () { if (a._fertig) return; a._fertig = true; if (spielt === a) spielt = null; if (id === queueId) geraeteStimme(text, fertig); };
    a.onerror = fehl;
    var p = a.play(); if (p && p.catch) p.catch(fehl);   /* nicht a.onerror: sprechenStop() setzt es auf null */
  }
  function sprechenListe(texte, erzwingen) {   /* erzwingen: ausdrücklicher Knopfdruck, gilt auch bei ausgeschaltetem Ton */
    sprechenStop();
    if ((!S.stimme && !erzwingen) || testModus) return;
    var id = queueId, i = 0;
    (function los() { if (id !== queueId || i >= texte.length) return; var t = texte[i++]; sprecheStueck(t, id, function () { setTimeout(los, 120); }); })();
  }
  var AUSSCHLUSS = ".vorlese-stumm, .angaben, .kopf, .fkopf, .reiter, .himmel, .rang, .abschnitt, .weiter-karte, .orbit-karte, .modi, .gchips, .ki, .klein, .stroop, .vorrat, .leiste, .zeile, .dialog, .uhr, .rumpfbox, table, select, input, .vorlesen, .stimme-knopf";
  function stuecke(wurzel) {
    var sel = wurzel.querySelectorAll("h2, h3, p, li, blockquote, .opt, .kasten, .hinweis, .zahl, .zaeh, .ausweis-titel, .eintrag, .satz, .e-titel, .e-sub, .eitext, .fn");   /* .fk (Status „neu“ an den Fach-Kacheln) nicht vorlesen, sonst sagt die Stimme bei jedem Fach „neu“ */
    var out = [];
    Array.prototype.forEach.call(sel, function (e) {
      if (e.closest(AUSSCHLUSS)) return;
      if (!testModus && e.closest(".eintrag.stumm")) return;   /* Hörsaal: nur die erste offene Aufgabe vorlesen (im Aufnahme-Lauf trotzdem alles erfassen) */
      if (e.querySelector("h2, h3, p, li, blockquote, .opt, .kasten, .hinweis, .zahl, .zaeh, .eintrag, .satz, .e-titel")) return;   /* Eintrag mit Titel/Untertitel: nur die Teile lesen, nicht zusätzlich das Ganze */
      if (e.closest(".rueck") && e.parentNode.classList.contains("rueck") === false && e.tagName === "P") { /* nur direkte */ }
      var t = normText(e.textContent); if (t.length > 1) out.push(t);
    });
    return out;
  }
  function stueckeRueck(r) { return Array.prototype.map.call(r.children, function (c) { return normText(c.textContent); }).filter(function (t) { return t.length > 1; }); }
  var zuletztMain = null, rueckGelesen = new WeakSet(), debounce = null;
  function pruefeSeite() {
    var main = app.querySelector("main"); if (!main) return;
    var rueck = app.querySelector(".rueck");
    if (main !== zuletztMain) {
      zuletztMain = main;
      var l = stuecke(main).filter(function (t, i, a) { return true; });
      /* Rückmeldung, die schon dabei ist, nicht doppelt lesen */
      if (rueck) rueckGelesen.add(rueck);
      var rt = rueck ? stueckeRueck(rueck) : [];
      var fuer = l.filter(function (t) { return rt.indexOf(t) < 0; });
      if (testModus) fuer.concat(rt).forEach(function (t) { gesprochenLog[textId(t)] = t; });
      if (!main.classList.contains("menue") && !main.classList.contains("swipe")) sprechenListe(fuer);   /* Swipe-Karten: nie vorlesen, es soll schnell gehen */   /* Menüs werden nicht von selbst vorgelesen, nur auf Knopfdruck */
    } else if (rueck && !rueckGelesen.has(rueck)) {
      rueckGelesen.add(rueck);
      var rt2 = stueckeRueck(rueck);
      if (testModus) rt2.forEach(function (t) { gesprochenLog[textId(t)] = t; });
      sprechenListe(rt2);
    }
  }
  window.__gesprochen = function () { return gesprochenLog; };
  function stimmeIcon(b) {   /* Vektor-Symbol: an = Lautsprecher mit Wellen, aus = Lautsprecher durchgestrichen und blasser */
    var lsp = '<path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/>';
    var inner = S.stimme
      ? lsp + '<path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
      : lsp + '<path d="M16 9l6 6M22 9l-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 21L21 3" fill="none" stroke="#ff8a80" stroke-width="2.4" stroke-linecap="round"/>';
    b.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">' + inner + '</svg><span class="stimme-text" aria-hidden="true">' + T("Vorlesen") + '</span>';
    b.classList.toggle("aus", !S.stimme);
    b.setAttribute("aria-label", S.stimme ? T("Vorlesen ist an") : T("Vorlesen ist aus"));
    b.title = S.stimme ? T("Vorlesen an") : T("Vorlesen aus");
  }
  function stimmeKnopf() {
    var b = document.getElementById("stimmeknopf");
    if (!b) { b = el("button", { id: "stimmeknopf", "class": "stimme-knopf", type: "button", "aria-label": T("Vorlesen an oder aus") }); document.body.appendChild(b); }
    stimmeIcon(b);
    b.onclick = function () {   /* Tipp schaltet das Vorlesen ein oder aus; beim Einschalten wird die Seite gelesen */
      if (S.stimme) { S.stimme = false; speichern(); sprechenStop(); stimmeIcon(b); return; }
      S.stimme = true; speichern(); stimmeIcon(b);
      var main = app.querySelector("main");
      if (main) sprechenListe(main.classList.contains("swipe") && SW_CUR ? swipeTexte() : stuecke(main));
    };
  }
  function stimmeStart() {
    stimmeKnopf();
    new MutationObserver(function () { clearTimeout(debounce); debounce = setTimeout(pruefeSeite, testModus ? 0 : 200); }).observe(app, { childList: true, subtree: true });
  }
  function sprechen() {}
  function vorleseKnopf() { return null; }

  /* ---------- Orbit-Design: Farben, Kopfzeile, Reiter ---------- */
  function hexRgb(h) { h = String(h).replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function lum(c) { var a = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function kontrast(a, b) { var l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); }
  function rgbHex(c) { return "#" + c.map(function (v) { return ("0" + Math.round(v).toString(16)).slice(-2); }).join(""); }
  var farbCache = {};
  function fFlaeche(f) {   /* Fachfarbe als Fläche mit weißer Schrift: abdunkeln, bis der Kontrast 4,5 : 1 erreicht */
    var k = "f" + f.farbe; if (farbCache[k]) return farbCache[k];
    var c = hexRgb(f.farbe); for (var i = 0; i < 24 && kontrast(c, [255, 255, 255]) < 4.5; i++) c = c.map(function (v) { return v * 0.94; });
    return (farbCache[k] = rgbHex(c));
  }
  function fPlanet(f) {   /* Fachfarbe als Planet auf dem Nachthimmel: aufhellen, bis sie sich abhebt */
    var k = "p" + f.farbe; if (farbCache[k]) return farbCache[k];
    var c = hexRgb(f.farbe); for (var i = 0; i < 24 && kontrast(c, [13, 17, 34]) < 4.2; i++) c = c.map(function (v) { return v + (255 - v) * 0.12; });
    return (farbCache[k] = rgbHex(c));
  }
  /* schmale Kopfzeile: Zurück (oder Schließen bei Aufgaben), Titel oder Fortschrittssegmente, rechts Platz für den Lautsprecher */
  function kopf(titel, zurueck, zurueckText, mitte) {
    return el("header", { "class": "kopf" + (zurueck ? "" : " gross") }, [
      zurueck ? el("button", { "class": "zurueck", type: "button", "aria-label": mitte ? T("Schließen") : T("Zurück"), onclick: zurueck, text: mitte ? "✕" : "←" }) : null,
      mitte || el("h1", { text: titel }),
      el("span", { "class": "ton-platz" })
    ]);
  }
  function segmente(ist, n, label) {
    var d = el("div", { "class": "balken seg", role: "progressbar", "aria-valuemin": "1", "aria-valuemax": String(n), "aria-valuenow": String(ist), "aria-label": label + " " + ist + T(" von ") + n });
    for (var k = 1; k <= n; k++) d.appendChild(el("i", { "class": k <= ist ? "an" : "" }));
    return d;
  }
  var REITER_SYM = {
    entdecken: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    orbit: '<g stroke-width="1.5"><ellipse cx="12" cy="12" rx="3.2" ry="9.3"/><ellipse cx="12" cy="12" rx="9.3" ry="3.2"/></g><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="2.9" r="1.4" fill="currentColor" stroke="none"/><circle cx="21.1" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    ich: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'
  };
  function reiter(aktiv) {
    return el("nav", { "class": "reiter", "aria-label": T("Hauptbereiche") }, [["entdecken", T("Entdecken"), function () { zeigeKarte(); }], ["orbit", T("Orbit"), function () { zeigeAuswertung(); }], ["ich", T("Ich"), function () { zeigeIch(); }]].map(function (x) {
      var b = el("button", { type: "button", "class": "reiter-knopf r-" + x[0] + (aktiv === x[0] ? " an" : ""), onclick: x[2] });
      if (aktiv === x[0]) b.setAttribute("aria-current", "page");
      b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + REITER_SYM[x[0]] + '</svg>';
      b.appendChild(el("span", { text: x[1] })); return b;
    }));
  }
  /* kleiner Orbit als Bild (reines CSS): Du in der Mitte, Fächer als Planeten */
  function miniOrbit(pl, mitText) {
    var o = el("div", { "class": "orbit", "aria-hidden": "true" });
    [50, 86].forEach(function (w) { o.appendChild(el("div", { "class": "ring", style: "width:" + w + "%;height:" + w + "%" })); });
    pl.forEach(function (p) { o.appendChild(el("div", { "class": "orb" + (p.unsicher ? " unsicher" : ""), style: "--r:" + p.r + "%;--d:" + p.d + "s;--del:-" + p.del + "s;--c:" + p.c + ";--s:" + p.s + "%" }, [el("i")])); });
    o.appendChild(el("div", { "class": "du", text: mitText ? T("Du") : "" }));
    return o;
  }
  function orbitPlaneten(max) {
    var bw = FAECHER.filter(function (f) { return f.aktiv; }).map(bewerte).filter(function (b) { return b.p != null; }).sort(function (a, b) { return b.p - a.p; });
    if (!bw.length) return [];
    var hi = bw[0].p, lo = bw[bw.length - 1].p;
    return bw.slice(0, max).map(function (b, i) {
      var innen = (hi > lo ? (b.p - lo) / (hi - lo) : 0.5) >= 0.5;
      return { r: innen ? 25 : 43, d: innen ? 34 : 56, del: (i * 13) % 50, c: fPlanet(b.f), s: innen ? 15 : 12, unsicher: b.unsicher };
    });
  }
  var STAND = [["vor", T("Vor dem Abi")], ["nach", T("Abi geschafft")], ["studiere", T("Ich studiere schon")], ["neu", T("Ich orientiere mich neu")]];
  function standText() { var r = ""; STAND.forEach(function (x) { if (x[0] === S.stand) r = x[1]; }); return r; }

  /* ---------- Start ---------- */
  /* Sprachwahl Deutsch / English (merkt sich die Wahl und lädt neu; der Spielstand bleibt) */
  function sprachWahl() {
    return el("div", { "class": "wahlchips sprachwahl", role: "group", "aria-label": "Sprache / Language" }, [["de", "Deutsch"], ["en", "English"]].map(function (x) {
      return el("button", { type: "button", lang: x[0], "class": "wahlchip" + (LANG === x[0] ? " an" : ""), "aria-pressed": String(LANG === x[0]), text: x[1], onclick: function () { if (LANG !== x[0]) spracheWechseln(x[0]); } });
    }));
  }
  var startZiel = null;   /* woher der Studentenausweis geöffnet wurde (Ich); sonst Entdecken */
  function zeigeStart() {
    var zurS = startZiel; startZiel = null;
    leeren(); document.body.classList.add("nacht");
    var inp = el("input", { type: "text", id: "name", maxlength: "20", placeholder: T("Name (optional)"), value: S.name || "", "aria-label": T("Dein Spitzname") });
    var wahl = S.stand || null;
    var chips = el("div", { "class": "wahlchips", role: "group", "aria-label": T("Wo stehst du gerade?") });
    function zeichne() {
      while (chips.firstChild) chips.removeChild(chips.firstChild);
      STAND.forEach(function (x) { chips.appendChild(el("button", { type: "button", "class": "wahlchip" + (wahl === x[0] ? " an" : ""), "aria-pressed": String(wahl === x[0]), text: x[1], onclick: function () { wahl = wahl === x[0] ? null : x[0]; zeichne(); } })); });
    }
    zeichne();
    app.appendChild(el("main", { "class": "seite start" }, [
      zurS ? el("button", { "class": "start-zurueck", type: "button", "aria-label": T("Zurück"), onclick: function () { zurS(); }, text: "←" }) : null,
      miniOrbit([{ r: 25, d: 30, del: 0, c: "#d2479a", s: 13 }, { r: 43, d: 50, del: 20, c: "#5f85f0", s: 11 }, { r: 43, d: 50, del: 40, c: "#8fb84a", s: 10, unsicher: true }], true),
      sprachWahl(),
      el("div", { "class": "ausweis-titel", text: T("WhatStudy") }),
      el("p", { text: FAECHER.filter(function (f) { return f.aktiv; }).length + T(" Fächer ausprobieren, bevor du dich entscheidest. Kleine echte Aufgaben aus dem ersten Studienjahr, ehrliche Fakten, keine Noten.") }),
      inp,
      el("div", { "class": "klein stand-frage", text: T("Wo stehst du gerade?") }), chips,
      el("div", { "class": "start-fuss" }, [
        btn(zurS ? T("Fertig") : T("Los geht’s"), function () { S.name = inp.value.trim(); S.eingerichtet = true; if (wahl) S.stand = wahl; else delete S.stand; speichern(); (zurS || zeigeKarte)(); }, "gross"),
        el("div", { "class": "klein", text: T("Ohne Konto. Dein Verlauf bleibt auf diesem Gerät. Das ist eine Orientierung, keine Beratung. Die Fälle sind konstruiert und KI-gestützt gebaut. Sie sind keine Garantie und können künftig angepasst werden.") })
      ])
    ]));
  }

  /* Datei ausgeben: in der Android-App per eigenem Plugin in Downloads (Blob-Links gehen im WebView nicht), im Browser als normaler Download */
  function dateiAusgeben(blob, name, rueckmeldung) {
    var plugin = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.DateiSpeichern;
    function melde(text, ok) { if (rueckmeldung) rueckmeldung(text, ok); else toast(text); }
    if (plugin) {
      var fr = new FileReader();
      fr.onload = function () {
        var b64 = String(fr.result).split(",")[1] || "";
        plugin.speichern({ name: name, daten: b64, typ: blob.type || "application/octet-stream" })
          .then(function () { melde(T("Gespeichert in Downloads: ") + name, true); })
          .catch(function (e) { melde(T("Speichern fehlgeschlagen: ") + ((e && e.message) || e), false); });
      };
      fr.readAsDataURL(blob); return;
    }
    var a = el("a", { href: URL.createObjectURL(blob), download: name }); document.body.appendChild(a); a.click(); a.remove();
    melde(T("Heruntergeladen: ") + name, true);
  }


  /* Canvas als PDF (A4, jsPDF offline gebündelt): passt auf eine Seite, sonst an Blockgrenzen auf mehrere Seiten verteilt */
  function pdfAusgeben(c, name, grenzen, rueckmeldung) {
    function los() {
      var J = window.jspdf.jsPDF, doc = new J({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      var PW = 210, PH = 297, R = 10, bw = PW - 2 * R, bh = PH - 2 * R;
      var mm = bw / c.width, seitenPx = Math.floor(bh / mm);
      var starts = [0], y0 = 0;
      if (grenzen && c.height * mm > bh) {
        while (c.height - y0 > seitenPx) {
          var ende = y0 + seitenPx;
          (grenzen || []).forEach(function (gy) { if (gy > y0 + seitenPx * 0.4 && gy <= y0 + seitenPx) ende = gy; });
          y0 = ende; starts.push(y0);
        }
      }
      if (starts.length === 1) {                                   /* eine Seite: ganz, ggf. verkleinert, oben mittig */
        var s = Math.min(bw / c.width, bh / c.height), w = c.width * s, h = c.height * s;
        doc.addImage(c.toDataURL("image/jpeg", 0.92), "JPEG", (PW - w) / 2, R, w, h);
      } else {
        starts.forEach(function (st, i) {
          var en = i + 1 < starts.length ? starts[i + 1] : c.height, t = document.createElement("canvas");
          t.width = c.width; t.height = en - st; t.getContext("2d").drawImage(c, 0, st, c.width, en - st, 0, 0, c.width, en - st);
          if (i) doc.addPage();
          doc.addImage(t.toDataURL("image/jpeg", 0.92), "JPEG", R, R, bw, (en - st) * mm);
        });
      }
      dateiAusgeben(doc.output("blob"), name, rueckmeldung);
    }
    if (window.jspdf) { los(); return; }
    var sc = document.createElement("script"); sc.src = "js/jspdf.umd.min.js";
    sc.onload = los; sc.onerror = function () { (rueckmeldung || toast)(T("Speichern fehlgeschlagen: ") + "PDF", false); };
    document.head.appendChild(sc);
  }

  /* ---------- Verlauf importieren (Gegenstück zum Export) ---------- */
  function verlaufImportieren(dlg) {
    var inp = el("input", { type: "file", accept: "application/json,.json" });
    inp.style.display = "none"; document.body.appendChild(inp);
    inp.addEventListener("change", function () {
      var f = inp.files && inp.files[0]; inp.remove(); if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        var o = null;
        try { o = JSON.parse(String(fr.result)); } catch (e) {}
        var ok = o && typeof o === "object" && !Array.isArray(o) && o.erledigt && typeof o.erledigt === "object" && o.sterne && typeof o.sterne === "object";
        if (!ok) { toast(T("Das ist keine Verlaufsdatei von WhatStudy.")); return; }
        if (!confirm(T("Verlauf aus der Datei übernehmen? Dein jetziger Verlauf wird ersetzt."))) return;
        var n = neuS(); for (var k in o) n[k] = o[k];
        S = n; aktivTest = null; try { localStorage.removeItem(KEY_TEST); } catch (e2) {}
        speichern(); if (dlg) dlg.remove(); toast(T("Verlauf übernommen.")); zeigeKarte();
      };
      fr.onerror = function () { toast(T("Datei konnte nicht gelesen werden.")); };
      fr.readAsText(f);
    });
    inp.click();
  }

  /* ---------- Einstellungen ---------- */
  function zeigeEinstellungen() {
    var alt = document.getElementById("dlg"); if (alt) alt.remove();
    var cb = el("input", { type: "checkbox", id: "cbv" }); cb.checked = !!S.stimme;
    cb.addEventListener("change", function () { S.stimme = cb.checked; speichern(); if (!cb.checked) sprechenStop(); var b = document.getElementById("stimmeknopf"); if (b) stimmeIcon(b); });
    var dlg = el("div", { id: "dlg", "class": "dialog", role: "dialog", "aria-modal": "true" }, [
      el("div", { "class": "dialog-box" }, [
        el("h2", { text: T("Einstellungen") }),
        el("label", { "class": "zeile" }, [cb, T(" Alles vorlesen (Stimme)")]),
        sprachWahl(),
        el("p", { "class": "klein", text: T("Dein Verlauf liegt nur auf diesem Gerät. Exportiere ihn, um ihn zu sichern oder auf ein anderes Gerät zu bringen.") }),
        btn(T("Verlauf exportieren"), function () {
          var b = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
          dateiAusgeben(b, "whatstudy-verlauf.json");
        }, "zweit"),
        btn(T("Verlauf importieren"), function () { verlaufImportieren(dlg); }, "zweit"),
        btn(T("Alles zurücksetzen"), function () {
          if (confirm(T("Wirklich alles löschen (Name, Stempel, Sterne, Notizen)?"))) { try { localStorage.removeItem(KEY); } catch (e) {} S = neuS(); aktivTest = null; try { localStorage.removeItem(KEY_TEST); } catch (e2) {} dlg.remove(); zeigeStart(); }
        }, "zweit"),
        btn(T("Schließen"), function () { dlg.remove(); }, "gross")
      ])
    ]);
    document.body.appendChild(dlg);
  }

  /* ---------- Beenden ---------- */
  function beendenFrage() {
    var alt = document.getElementById("dlg"); if (alt) alt.remove();
    var dlg = el("div", { id: "dlg", "class": "dialog", role: "dialog", "aria-modal": "true" }, [
      el("div", { "class": "dialog-box" }, [
        el("h2", { text: T("App beenden?") }),
        el("p", { "class": "klein", text: T("Dein Fortschritt bleibt gespeichert.") }),
        btn(T("Beenden"), function () {
          try { if (window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App) { Capacitor.Plugins.App.exitApp(); return; } } catch (e) {}
          try { window.close(); } catch (e) {}
          dlg.remove();
        }, "gross"),
        btn(T("Weiter entdecken"), function () { dlg.remove(); }, "zweit")
      ])
    ]);
    document.body.appendChild(dlg);
  }

  /* ---------- Karte ---------- */
  function fortschritt(f) {
    if (!f.stationen) return { fertig: 0, gesamt: 0 };
    var n = 0; f.stationen.forEach(function (s) { if (S.erledigt[s.id]) n++; });
    return { fertig: n, gesamt: f.stationen.length };
  }
  /* Wegklickbarer Hinweis: × oben rechts, die Entscheidung bleibt je Schlüssel gespeichert (S.hz) */
  function schliessHinweis(key, text, klasse) {
    var h = el("div", { "class": "hinweis hinweis-zu" + (klasse ? " " + klasse : "") }, [
      el("button", { "class": "hinweis-x", type: "button", "aria-label": T("Hinweis schließen"), text: "×", onclick: function () { S.hz = S.hz || {}; S.hz[key] = true; speichern(); h.hidden = true; } }),
      el("span", { text: text })]);
    h.hidden = !!(S.hz && S.hz[key]);
    return h;
  }
  /* Wiedererkennung: dieselben Symbole für Wischen und Ausprobieren auf den Modus-Kacheln und in der Orbit-Detailkarte */
  var IC_WISCHEN = '<g transform="translate(1.9 2.2) scale(.82)"><path d="M10 14V5.2a1.7 1.7 0 0 1 3.4 0V11"/><path d="M13.4 11.5a1.5 1.5 0 0 1 3 0v1.2a1.5 1.5 0 0 1 3 0v4.3c0 3.2-2.4 5.5-5.5 5.5h-1.2c-2 0-3.2-.8-4.3-2.1L5.6 16a1.5 1.5 0 0 1 2.2-1.9L10 16"/></g><path d="M7 5.5H2M4.2 3.3L2 5.5l2.2 2.2"/><path d="M17 5.5h5M19.8 3.3L22 5.5l-2.2 2.2"/>';  /* Hand mit Zeigefinger, Pfeil links und rechts */
  var IC_PROBIEREN = '<g transform="translate(-2 -2.5) rotate(45 12 13)"><path d="M10.5 4h7"/><path d="M11.5 4v13.5a2.5 2.5 0 0 0 5 0V4"/><path d="M11.5 12h5"/></g><path d="M20 15c1.2 1.5 1.8 2.4 1.8 3.2a1.8 1.8 0 0 1-3.6 0c0-.8.6-1.7 1.8-3.2z"/>';  /* Reagenzglas mit Tropfen, Tropfen rechts */  /* Reagenzglas mit Tropfen */
  function icSvg(inner, px) { return '<svg viewBox="0 0 24 24" width="' + px + '" height="' + px + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>'; }
  function symbolBox(f) {   /* alle Fachsymbole gleich groß, gleicher Abstand; Kreuz als Vektor, damit keine Emoji-Schrift greift */
    var d = el("div", { "class": "sym", "aria-hidden": "true" });
    if (f.symbolSvg) d.innerHTML = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + f.symbolSvg + '</svg>';
    else if (f.symbol === "✚") d.innerHTML = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><rect x="9" y="3" width="6" height="18" rx="1"/><rect x="3" y="9" width="18" height="6" rx="1"/></svg>';
    else d.textContent = f.symbol;
    return d;
  }
  /* Anzeige-Nummer je Fach (Station 1 bis 5); die internen Kennungen (J1, J7 …) bleiben Schlüssel, werden aber nie angezeigt oder gesprochen */
  function menueVorlesen() {   /* kleines Lautsprecher-Symbol statt großem Knopf */
    var b = el("button", { "class": "vorlese-icon vorlesen", type: "button", "aria-label": T("Menü vorlesen"), title: T("Menü vorlesen"),
      onclick: function () { var m = app.querySelector("main"); if (m) sprechenListe(stuecke(m), true); } });
    b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    return b;
  }
  function stNr(f, s) { return T("Station ") + (f.stationen.indexOf(s) + 1); }
  var modus = "flirt", gebietFilter = null, rueckZiel = null;   /* gewählter Weg (Wischen oder Ausprobieren), Gebietsfilter, Ziel des Zurück-Knopfs in Unterseiten */
  function erlebt(f) { var ant = swipeAnt(); return swipeKartenFach(f.id).some(function (c) { return ant[c.id] != null; }) || (f.stationen || []).some(function (s) { return S.erledigt[s.id]; }); }
  function zeigeKarte() {
    SW_FACH = null; SW_LABEL = null; FL.einzel = false; rueckZiel = zeigeKarte;
    leeren(); document.body.classList.add("mit-reiter");
    var aktive = FAECHER.filter(function (f) { return f.aktiv; });
    var gruppen = GEBIETE.filter(function (g) { return g[1].map(fach).filter(function (f) { return f && f.aktiv; }).length > 0; });
    if (gebietFilter && !gruppen.some(function (g) { return g[0] === gebietFilter; })) gebietFilter = null;
    var LEAD = { studiere: T("Schau dir Nachbarfächer an und vergleiche ehrlich mit deinem jetzigen Fach."), neu: T("Verschaff dir einen realistischen Eindruck, bevor du Zeit und Geld investierst.") };
    var teile = [el("p", { "class": "lead", text: (LEAD[S.stand] || T("Wische dich durch ein Fach oder probiere es gleich aus.")) + (FAECHER.every(function (f) { return f.aktiv; }) ? "" : T(" In dieser Probefassung sind nicht alle Hörsäle geöffnet.")) })];
    if (auswertungMoeglich()) {
      teile.length = 0;   /* mit Orbit-Karte kein Einleitungssatz mehr: die Fächer sollen ohne Scrollen sichtbar sein */
      var beste = aktive.map(bewerte).filter(function (b) { return b.p != null; }).sort(function (a, b) { return b.p - a.p || a.f.name.localeCompare(b.f.name, LANG); })[0];
      teile.push(el("button", { "class": "orbit-karte", type: "button", "aria-label": T("Zu deinem Orbit"), onclick: function () { zeigeAuswertung(); } }, [
        miniOrbit(orbitPlaneten(6)),
        el("span", {}, [el("b", { text: T("Dein Orbit") }), el("small", { text: aktive.filter(erlebt).length + T(" von ") + aktive.length + T(" Fächern erlebt. Am nächsten: ") + beste.f.name + "." })]),
        el("span", { "class": "pfeil", "aria-hidden": "true", text: "›" })
      ]));
    }
    var z = S.zuletzt && fach(S.zuletzt);
    if (z && z.aktiv) {
      var fp = fortschritt(z), offen = z.stationen.filter(function (s) { return !S.erledigt[s.id]; })[0];
      if (offen) teile.push(el("button", { "class": "weiter-karte", type: "button", onclick: function () { zeigeHoersaal(z.id); } }, [
        el("span", { "class": "ringp", style: "--p:" + Math.round(100 * fp.fertig / Math.max(1, fp.gesamt)), "aria-hidden": "true" }, [el("span", { text: fp.fertig + "/" + fp.gesamt })]),
        el("span", {}, [el("span", { "class": "abschnitt", text: T("WEITER MACHEN") }), el("b", { text: z.name + " · " + stNr(z, offen) }), el("small", { text: offen.titel + " · " + offen.dauer })]),
        el("span", { "class": "pfeil", "aria-hidden": "true", text: "›" })
      ]));
    }
    var modi = el("div", { "class": "modi", role: "group", "aria-label": T("Was möchtest du tun?") }), chips = el("div", { "class": "gchips", role: "group", "aria-label": T("Fachgebiet") }), tippText = el("span"), tipp = el("div", { "class": "hinweis hinweis-zu tipp-karte" }, [el("button", { "class": "hinweis-x", type: "button", "aria-label": T("Hinweis schließen"), text: "×", onclick: function () { S.tippZu = true; speichern(); tipp.hidden = true; } }), tippText]), liste = el("div", { "class": "gruppen" });
    function imModus(f) {   /* gehört das Fach in die Liste des gewählten Modus? */
      if (modus === "flirt") return !swipeFachFertig(f.id) && fortschritt(f).fertig === 0;   /* 1. Eindruck: neu oder angefangen */
      return swipeFachFertig(f.id) || fortschritt(f).fertig > 0;   /* Ausprobieren: schon gesehen oder Stationen begonnen */
    }
    function modusFortschritt(art, alle) {   /* Status oben rechts in der Modus-Kachel: wie viele Fächer sind gesehen bzw. ausprobiert */
      var n = alle.filter(function (f) { if (art === "flirt") return swipeFachFertig(f.id); var fp = fortschritt(f); return fp.gesamt > 0 && fp.fertig >= fp.gesamt; }).length, gesamt = alle.length || 1;
      return el("span", { "class": "m-fort", role: "img", "aria-label": n + T(" von ") + alle.length + (art === "flirt" ? T(" Fächern gesehen") : T(" Fächern ausprobiert")) }, [el("i", { style: "width:" + Math.round(100 * n / gesamt) + "%" })]);
    }
    function tausche(k, kinder) { while (k.firstChild) k.removeChild(k.firstChild); kinder.forEach(function (c) { k.appendChild(c); }); }
    function zeichne() {
      tausche(modi, [["flirt", "a-flirt", T("30 Sek. je Karte"), T("1. Eindruck"), T("Was wäre unbequem? Könntest du damit leben?"), IC_WISCHEN], ["date", "a-date", T("~10 Min. je Fach"), T("Ausprobieren"), T("Eine echte erste Aufgabe aus dem Studium."), IC_PROBIEREN]].map(function (m) {
        return el("button", { type: "button", "class": "modus " + m[1] + (modus === m[0] ? " an" : ""), "aria-pressed": String(modus === m[0]), onclick: function () { modus = m[0]; zeichne(); } }, [el("span", { "class": "m-kopf" }, [el("span", { "class": "zeit", text: m[2] }), modusFortschritt(m[0], aktive)]), (function () { var bb = el("b"); bb.innerHTML = '<span class="m-sym">' + icSvg(m[5], 22) + "</span>"; bb.appendChild(document.createTextNode(m[3])); return bb; })(), el("span", { "class": "m-text", text: m[4] })]);
      }));
      var anzahl = function (g) { return (g ? g[1].map(fach).filter(function (f) { return f && f.aktiv; }) : aktive).filter(imModus).length; };   /* „Alle 27“ gilt nur zu Beginn: gezählt wird, was im gewählten Modus noch in der Liste steht */
      tausche(chips, [[null, T("Alle ") + anzahl(null), anzahl(null)]].concat(gruppen.map(function (g) { return [g[0], g[0], anzahl(g)]; })).map(function (c) {
        return el("button", { type: "button", "class": "gchip" + (gebietFilter === c[0] ? " an" : "") + (c[2] === 0 && gebietFilter !== c[0] ? " leer" : ""), "aria-pressed": String(gebietFilter === c[0]), "aria-label": c[0] ? c[1] + ", " + c[2] + (c[2] === 1 ? T(" Fach") : T(" Fächer")) : c[1] + (c[2] === 1 ? T(" Fach") : T(" Fächer")), text: c[0] ? String(c[1]).replace(T(" und "), "\n") : c[1] + T("\nFächer"), onclick: function () { gebietFilter = c[0]; zeichne(); } });
      }));
      tipp.hidden = !!S.tippZu; tippText.textContent = modus === "flirt" ? T("Hier stehen die Fächer, die du noch nicht gesehen hast. Tippe eines an und wische durch das, was daran unbequem ist.") : T("Hier stehen die Fächer, die du schon gesehen hast. Tippe eines an und löse eine echte erste Aufgabe.");
      var fs = [];
      gruppen.forEach(function (g) { if (!gebietFilter || gebietFilter === g[0]) g[1].map(fach).forEach(function (f) { if (f && f.aktiv) fs.push(f); }); });
      /* Ausprobieren: nur Fächer, bei denen der 1. Eindruck schon durch ist („gesehen“) oder die schon Stationen haben */
      /* 1. Eindruck: nur Fächer mit Stand „neu“ oder „angefangen“ (noch nicht ganz gesehen, noch keine Station) */
      fs = fs.filter(imModus);
      /* Sortierung je Modus getrennt. Wischen: Neues oben, dann Gewischtes, ganz unten Ausprobiertes.
         Ausprobieren: Gewischtes (und Angefangenes) oben, dann Neues, ganz unten Ausprobiertes. */
      var rang = function (f) {
        var fp = fortschritt(f), probiert = fp.gesamt > 0 && fp.fertig >= fp.gesamt, gewischt = swipeFachFertig(f.id);
        if (probiert) return 2;
        if (modus === "flirt") return erlebt(f) ? 1 : 0;   /* neu zuerst, dann angefangen */
        return (gewischt || fp.fertig) ? 0 : 1;
      };
      fs = fs.map(function (f, i) { return { f: f, i: i, r: rang(f) }; }).sort(function (x, y) { return x.r - y.r || x.i - y.i; }).map(function (x) { return x.f; });
      if (modus === "flirt" && !fs.length) { tausche(liste, [el("div", { "class": "leer-hinweis" }, [el("p", { text: gebietFilter ? T("In diesem Gebiet hast du alle Fächer schon gesehen. Weiter geht es mit dem Ausprobieren.") : T("Du hast alle Fächer schon gesehen. Weiter geht es mit dem Ausprobieren.") }), el("button", { "class": "knopf zweit", type: "button", text: T("Zum Ausprobieren"), onclick: function () { modus = "date"; zeichne(); } })])]); return; }
      if (modus === "date" && !fs.length) { tausche(liste, [el("div", { "class": "leer-hinweis" }, [el("p", { text: gebietFilter ? T("In diesem Gebiet hast du noch kein Fach gesehen. Mach erst den 1. Eindruck, dann kannst du es hier ausprobieren.") : T("Hier erscheinen Fächer, bei denen du den 1. Eindruck schon durch hast. Starte mit dem 1. Eindruck.") }), el("button", { "class": "knopf zweit", type: "button", text: T("Zum 1. Eindruck"), onclick: function () { modus = "flirt"; zeichne(); } })])]); return; }
      tausche(liste, fs.map(function (f) {
        var fertig = modus === "flirt" ? swipeFachFertig(f.id) : datumFertig(f.id), fp = fortschritt(f);
        var stand = fp.fertig >= fp.gesamt && fp.gesamt > 0 ? T("ausprobiert") : fp.fertig ? T("teils ausprobiert") : swipeFachFertig(f.id) ? T("gesehen") : erlebt(f) ? T("angefangen") : T("neu");
        return el("button", { "class": "fach-wahl kachel" + (fertig ? " fertig" : ""), type: "button", style: "--fc:" + fFlaeche(f),
          onclick: function () { if (modus === "flirt") starteFachFlirt(f.id); else if (datumFertig(f.id)) zeigeHoersaal(f.id); else starteEinzelDate(f.id); } }, [
          symbolBox(f), el("b", { text: f.name + (fertig ? " ✔" : "") }), el("span", { "class": "fk", text: stand })
        ]);
      }));
    }
    zeichne();
    teile.push(modi, chips, tipp, liste);
    app.appendChild(el("header", { "class": "kopf gross" }, [el("div", {}, [S.name ? el("div", { "class": "gruss", text: T("Hallo ") + S.name }) : null, el("h1", { text: T("Entdecken") })]), el("span", { "class": "ton-platz" })]));
    app.appendChild(el("main", { "class": "seite menue" }, teile));
    app.appendChild(reiter("entdecken"));
    if (window.Onboarding && !aktivTest) setTimeout(function () { window.Onboarding.tour(); }, 450);
  }

  /* ---------- Ich (früher Profil-Menü) ---------- */
  function zeigeIch() {
    leeren(); document.body.classList.add("mit-reiter"); rueckZiel = zeigeIch;
    var aktive = FAECHER.filter(function (f) { return f.aktiv; }), stationen = 0;
    aktive.forEach(function (f) { stationen += fortschritt(f).fertig; });
    var pt = punktzahl();
    function sym(inner) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>'; }
    var liste = el("div", { "class": "profil-liste" });
    [[T("Dein Eindruck"), zeigeEindruck, '<path d="M4 5h16v11H9l-4 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>'],
      [T("Deine Punkte"), zeigePunkte, '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'],
      [T("Fachgebiete gewichten"), function () { gewZiel = zeigeIch; zeigeGewichtung(); }, '<path d="M12 4v16M6 20h12M5 8h14"/><path d="M5 8l-2.5 6a2.5 2.5 0 0 0 5 0zM19 8l-2.5 6a2.5 2.5 0 0 0 5 0z"/>'],
      [T("Studentenausweis"), function () { startZiel = zeigeIch; zeigeStart(); }, '<rect x="2" y="5" width="20" height="14" rx="2.5"/><circle cx="8" cy="10.6" r="2"/><path d="M4.6 16.2c.5-1.9 1.9-2.8 3.4-2.8s2.9.9 3.4 2.8"/><path d="M14 10h5M14 13.4h3.5"/>'],
      [window.LANG === "en" ? "Introduction" : "Einführung", function () { window.Onboarding.wiederholen(zeigeKarte); }, '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/>'],
      [T("Einstellungen"), zeigeEinstellungen, '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>'],
      [window.FEEDBACK_TITEL(), function () { window.zeigeFeedback(); }, '<path d="M4 5h16v14H4z"/><path d="M4 6l8 7 8-7"/>'],
      [window.RECHTLICHES_TITEL(), function () { window.zeigeRechtliches(); }, '<path d="M12 3v18M6 21h12M5 7h14"/><path d="M5 7l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>'],
      [T("Testmodus"), zeigeTestmodus, '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>'],
      [T("App beenden"), beendenFrage, '<path d="M5 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17M3 21h18"/><path d="M16 6l3 1.2V20"/><circle cx="12.5" cy="12.5" r="1" fill="currentColor"/>']
    ].forEach(function (x) {
      var b = el("button", { "class": "profil-eintrag", type: "button", onclick: function () { x[1](); } }, [el("span", { text: x[0] })]);
      if (x[0] === "Studentenausweis") { b.setAttribute("aria-label", T("Studentenausweis ändern")); b.title = T("Studentenausweis ändern"); }
      var ic = el("span", { "class": "menue-sym", "aria-hidden": "true" }); ic.innerHTML = sym(x[2]); b.appendChild(ic);
      liste.appendChild(b);
    });
    app.appendChild(el("header", { "class": "kopf gross" }, [el("h1", { text: T("Ich") }), el("span", { "class": "ton-platz" })]));
    app.appendChild(el("main", { "class": "seite menue" }, [
      el("div", { "class": "ausweis-karte" }, [
        el("div", { "class": "ausweis-kopf", text: T("STUDENTENAUSWEIS") }),
        el("div", { "class": "aw-name", text: S.name || T("Ohne Namen") }),
        el("div", { "class": "aw-stand", text: [standText(), T("Stufe ") + (stufeVon(pt) + 1) + ": " + STUFEN[stufeVon(pt)][1]].filter(Boolean).join(" · ") }),
        el("div", { "class": "aw-zahlen" }, [[aktive.filter(erlebt).length, T("Fächer")], [stationen, T("Stationen")], [pt, T("Punkte")]].map(function (x) { return el("div", {}, [el("b", { text: String(x[0]) }), x[1]]); }))
      ]),
      liste
    ]));
    app.appendChild(reiter("ich"));
  }

  /* ---------- Hörsaal ---------- */
  function seitenIds(f) { return { arbeitsweise: "arbeitsweise-" + f.id, alltag: "alltag-" + f.id, zaeh: "zaeh-" + f.id, berufswege: "berufe-" + f.id }; }
  function zeigeHoersaal(id) {
    var f = fach(id), ids = seitenIds(f); leeren(); document.body.classList.add("farbkopf");
    var fp = fortschritt(f);
    app.appendChild(el("header", { "class": "fkopf", style: "--fc:" + fFlaeche(f) }, [
      symbolBox(f),
      el("button", { "class": "zurueck", type: "button", "aria-label": T("Zurück"), onclick: function () { zeigeKarte(); }, text: "←" }),
      el("h1", { text: f.name }),
      el("div", { "class": "fk-stand", text: fp.fertig + T(" von ") + fp.gesamt + T(" Stationen") })
    ]));
    var infos = el("div", { "class": "infos" }), liste = el("ol", { "class": "ablauf weg" });
    function eintrag(titel, sub, fn, fertig, klasse, zusatz) {
      return el("button", { "class": "eintrag" + (klasse ? " " + klasse : "") + (fertig ? " fertig" : ""), type: "button", onclick: fn }, [
        el("span", { "class": "e-titel", text: titel }), zusatz || null, el("span", { "class": "e-sub", text: sub }),
        el("span", { "class": "stempel", "aria-label": fertig ? "erledigt" : "offen", text: fertig ? "✔" : "" })
      ]);
    }
    infos.appendChild(eintrag(T("Wie ") + f.name + T(" arbeitet"), T("1 Minute lesen"), function () { zeigeInfo(f, "arbeitsweise"); }, !!S.erledigt[ids.arbeitsweise], "info"));
    infos.appendChild(eintrag(T("Alltag im ersten Studienjahr"), T("Beispiel mit Quelle"), function () { zeigeInfo(f, "alltag"); }, !!S.erledigt[ids.alltag], "info"));
    infos.appendChild(eintrag(T("Das Unbequeme"), T("Was zäh ist"), function () { zeigeInfo(f, "zaeh"); }, !!S.erledigt[ids.zaeh], "info zaehinfo"));
    infos.appendChild(eintrag(T("Wohin kann das führen?"), T("Berufswege und Arbeitsmarkt"), function () { zeigeInfo(f, "berufswege"); }, !!S.erledigt[ids.berufswege], "info"));
    var dran = false;
    f.stationen.forEach(function (s) {
      var fertig = !!S.erledigt[s.id], zaeh = /trocken|zäh/i.test(s.titel + " " + s.lernziel);
      var e = eintrag(stNr(f, s) + " · " + s.titel, s.dauer + " · " + s.lernziel, function () { starteStation(f, s); }, fertig, "", zaeh ? el("span", { "class": "tag-zaeh", text: T("zäh") }) : null);
      if (!fertig && !dran) { dran = true; e.classList.add("dran"); e.appendChild(el("span", { "class": "schein-knopf", "aria-hidden": "true", text: T("Starten") })); }
      liste.appendChild(el("li", {}, [e]));
    });
    var main = el("main", { "class": "seite menue" }, [
      el("div", { "class": "dozent" }, [el("b", { text: f.dozent + ", " + f.name + ": " }), "„" + f.kurz + T("“ Die Reihenfolge unten ist eine Empfehlung, kein Zwang.")]),
      infos, liste,
      f.bonus && f.bonus.length ? el("p", { "class": "klein", text: T("Weitere Bonus-Aufgaben kommen in einer späteren Fassung.") }) : null,
      btn(T("Dein Eindruck bisher"), zeigeEindruck, "zweit")
    ]);
    var erste = null;   /* erste noch nicht bearbeitete Aufgabe: nur sie wird vorgelesen */
    Array.prototype.forEach.call(main.querySelectorAll(".eintrag"), function (b) { if (!erste && !b.classList.contains("fertig")) erste = b; });
    Array.prototype.forEach.call(main.querySelectorAll(".eintrag"), function (b) { if (b !== erste) b.classList.add("stumm"); });
    app.appendChild(main);
  }

  /* ---------- Infoseiten ---------- */
  function markFertig(id) { if (!S.erledigt[id]) { S.erledigt[id] = true; speichern(); } }
  function zeigeInfo(f, art) {
    var ids = seitenIds(f); leeren();
    var d = f[art], teile = [];
    if (art === "arbeitsweise") {
      d.absaetze.forEach(function (t) { teile.push(el("p", { text: t })); });
      if (d.punkte) teile.push(el("ul", { "class": "liste" }, d.punkte.map(function (t) { return el("li", { text: t }); })));
      if (d.tabelle) {
        var tb = el("table", { "class": "tabelle" }, [el("thead", {}, [el("tr", {}, (d.kopf || [T("Schritt"), T("Aufgabe"), T("Signalwörter")]).map(function (h) { return el("th", { text: h }); }))])]);
        var body = el("tbody"); d.tabelle.forEach(function (r) { body.appendChild(el("tr", {}, r.map(function (c, i) { return el(i === 0 ? "th" : "td", { text: c }); }))); }); tb.appendChild(body);
        teile.push(el("div", { "class": "weit" }, [tb]));
      }
      teile.push(el("p", { "class": "klein", text: d.fussnote }));
    } else if (art === "alltag") {
      teile.push(el("p", { "class": "klein", text: d.beispiel }));
      teile.push(el("ul", { "class": "liste" }, d.punkte.map(function (t) { return el("li", { text: t }); })));
      teile.push(el("div", { "class": "kasten" }, [el("b", { text: T("Wie viel ist das pro Woche? ") }), d.wochenlast || T("Ein Semester hat im Bachelor typischerweise 30 Leistungspunkte, ein Punkt steht für etwa 30 Arbeitsstunden. Das sind rund 35 Stunden pro Woche inklusive Selbststudium. Ein Semester ist ein Vollzeitjob mit Selbstlernzeit. (Eigene Rechnung aus den Studienordnungen; die Zahlen können je Hochschule abweichen.)")]));
    } else if (art === "zaeh") {
      d.punkte.forEach(function (p) { teile.push(el("div", { "class": "zaeh" }, [el("b", { text: p[0] }), el("p", { text: p[1] })])); });
    } else {
      teile.push(el("ul", { "class": "liste" }, d.punkte.map(function (t) { return el("li", { text: t }); })));
      var z = el("div", { "class": "zahlen" }); d.zahlen.forEach(function (x) { z.appendChild(el("div", { "class": "zahl" }, [el("div", { "class": "zg", text: x[0] }), el("div", { "class": "zt", text: x[1] })])); });
      teile.push(z); teile.push(el("p", { "class": "klein", text: d.zahlenQuelle }));
    }
    markFertig(ids[art]);
    app.appendChild(kopf(d.titel, function () { zeigeHoersaal(f.id); }, f.name));
    var allText = function () { return d.titel + ". " + (d.absaetze ? d.absaetze.join(" ") : d.punkte.map(function (p) { return Array.isArray(p) ? p.join(". ") : p; }).join(". ")); };
    app.appendChild(el("main", { "class": "seite" }, [vorleseKnopf(allText)].concat(teile).concat([btn(T("Zurück zum Hörsaal"), function () { zeigeHoersaal(f.id); }, "gross")])));
  }

  /* ---------- Station ---------- */
  function starteStation(f, s) { zeigeSchritt(f, s, 0); }
  function fussHinweis(f, s) {
    return el("p", { "class": "ki", text: (f.hinweis || window.KI_HINWEIS) + T(" Quelle: ") + (s.quelle === "E" ? T("eigene Formulierung") : s.quelle) + "." });
  }
  function zeigeSchritt(f, s, i) {
    leeren();
    var st = s.schritte[i], ist = i + 1, n = s.schritte.length;
    window.__aktFach = f;
    if (S.zuletzt !== f.id) { S.zuletzt = f.id; speichern(); }
    app.appendChild(kopf("", function () { zeigeHoersaal(f.id); }, f.name, segmente(ist, n, T("Schritt"))));
    var weiter = function () { if (ist < n) zeigeSchritt(f, s, i + 1); else zeigeRueckblick(f, s); };
    var rahmen = el("main", { "class": "seite" }, [
      el("div", { "class": "klein st-zeile", style: "--fc:" + f.farbe, text: f.name + " · " + stNr(f, s) + " · " + s.titel })
    ]);
    app.appendChild(rahmen);
    var typen = { text: tText, vermutung: tVermutung, ordnen: tOrdnen, wahl: tWahl, abhaken: tAbhaken, zuordnen: tZuordnen, abwaegen: tAbwaegen,
      dialog: tDialog, ziehen: tZiehen, einteilen: tEinteilen, rechnen: tRechnen, mitmachen: tMitmachen, lernprobe: tLernprobe, schalter: tSchalter, raten: tRaten };
    typen[st.typ](rahmen, st, s, weiter);
    if (st.typ === "rechnen") {   /* Zurückgehen gibt es nicht: die Angaben des letzten Textschritts bleiben hier abrufbar */
      var vor = null; for (var k = i - 1; k >= 0; k--) if (s.schritte[k].typ === "text") { vor = s.schritte[k]; break; }
      if (vor) {
        var ang = el("details", { "class": "angaben" }, [el("summary", { text: T("Angaben nochmal ansehen") })]);
        vor.absaetze.concat(vor.absaetze2 || []).forEach(function (t) { ang.appendChild(el("p", { text: t })); });
        var h2 = rahmen.querySelector("h2"); if (h2 && h2.nextSibling) rahmen.insertBefore(ang, h2.nextSibling); else rahmen.appendChild(ang);
      }
    }
    rahmen.appendChild(fussHinweis(f, s));
  }
  function ergebnisBox(rahmen, ok, text, titel) {
    var alt = rahmen.querySelector(".rueck"); if (alt) alt.remove();
    var b = el("div", { "class": "rueck " + (ok === true ? "gut" : ok === false ? "nochnicht" : "neutral"), role: "status" }, [el("b", { text: titel || (ok ? T("Das passt.") : T("Noch nicht ganz.")) }), el("p", { text: text })]);
    rahmen.appendChild(b);
    if (!testModus && b.scrollIntoView) setTimeout(function () { if (b.isConnected) b.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 60);
    return b;
  }
  function sprechtext(st) { return [st.titel, st.absaetze && st.absaetze.join(" "), st.frage].filter(Boolean).join(". "); }

  function zeichneSvg(def, klasse) {   /* eigene Skizzen aus den Daten (Formen als Tag/Attribute) */
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", def.viewBox); svg.setAttribute("class", "rumpf " + (klasse || "")); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", def.beschreibung);
    def.formen.forEach(function (f) { var e = document.createElementNS(NS, f.tag); for (var k in f.a) e.setAttribute(k, f.a[k]); if (f.text) e.textContent = f.text; svg.appendChild(e); });
    return svg;
  }
  function tText(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.titel }));
    var v = vorleseKnopf(function () { return sprechtext(st); }); if (v) r.appendChild(v);
    st.absaetze.forEach(function (t) { r.appendChild(el("p", { "class": "fliess", text: t })); });
    if (st.svg) r.appendChild(el("div", { "class": "rumpfbox" }, [zeichneSvg(st.svg, "skizze")]));
    if (st.zitat) r.appendChild(el("blockquote", { "class": "zitat" }, [el("p", { text: st.zitat }), st.zitatQuelle ? el("footer", { text: st.zitatQuelle }) : null]));
    (st.absaetze2 || []).forEach(function (t) { r.appendChild(el("p", { "class": "fliess", text: t })); });
    r.appendChild(btn(T("Weiter"), weiter, "gross"));
  }
  function tVermutung(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    var v = vorleseKnopf(function () { return st.frage + ". " + st.optionen.join(". "); }); if (v) r.appendChild(v);
    r.appendChild(schliessHinweis("neugierHinweis", T("Neugier zuerst: Tipp ohne Wertung, es gibt hier kein Richtig oder Falsch.")));
    var box = el("div", { "class": "optionen" });
    st.optionen.forEach(function (o, k) {
      box.appendChild(el("button", { "class": "opt", type: "button", onclick: function () {
        S.vermutung[s.id + "-" + st.frage] = k; speichern();
        Array.prototype.forEach.call(box.children, function (c, j) { c.classList.toggle("gewaehlt", j === k); c.disabled = true; });
        ergebnisBox(r, null, st.aufloesung, T("Danke für deinen Tipp."));
        r.appendChild(btn(T("Weiter"), weiter, "gross"));
      }, text: o }));
    });
    r.appendChild(box);
  }
  function tWahl(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    var v = vorleseKnopf(function () { return st.frage + ". " + st.optionen.map(function (o) { return o.t; }).join(". "); }); if (v) r.appendChild(v);
    var versuche = 0, box = el("div", { "class": "optionen" }), fertig = false;
    st.optionen.forEach(function (o) {
      var b = el("button", { "class": "opt", type: "button", text: o.t, onclick: function () {
        if (fertig) return; versuche++;
        if (o.ok) {
          fertig = true; b.classList.add("richtig");
          Array.prototype.forEach.call(box.children, function (c) { c.disabled = true; });
          ergebnisBox(r, true, st.erklaerung || ""); r.appendChild(btn(T("Weiter"), weiter, "gross"));
        } else {
          b.classList.add("daneben"); b.disabled = true;
          if (versuche >= 2 || box.querySelectorAll(".opt:not(:disabled)").length === 1) {
            fertig = true; Array.prototype.forEach.call(box.children, function (c, j) { c.disabled = true; if (st.optionen[j].ok) c.classList.add("richtig"); });
            ergebnisBox(r, null, st.erklaerung || "", T("Hier ist die Lösung:")); r.appendChild(btn(T("Weiter"), weiter, "gross"));
          } else ergebnisBox(r, false, (o.warum ? o.warum + " " : "") + T("Versuch es noch einmal."));
        }
      } });
      box.appendChild(b);
    });
    r.appendChild(box);
  }
  function tOrdnen(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    var v = vorleseKnopf(function () { return st.frage + ". " + st.bausteine.map(function (b) { return b.t; }).join(". "); }); if (v) r.appendChild(v);
    var mix = mischenAnders(st.bausteine, 11 + s.id.length), gewaehlt = [], versuche = 0;
    var antwort = el("ol", { "class": "folge", "aria-label": T("Deine Reihenfolge") }), vorrat = el("div", { "class": "vorrat" });
    var pruefKnopf = btn(T("Prüfen"), pruefen, "gross"); pruefKnopf.disabled = true;
    function zeichne() {
      while (antwort.firstChild) antwort.removeChild(antwort.firstChild); while (vorrat.firstChild) vorrat.removeChild(vorrat.firstChild);
      gewaehlt.forEach(function (b, idx) {
        antwort.appendChild(el("li", {}, [el("button", { "class": "baustein gesetzt", type: "button", "aria-label": T("Entfernen: ") + b.t, onclick: function () { gewaehlt.splice(idx, 1); zeichne(); }, text: b.t })]));
      });
      if (!gewaehlt.length) antwort.appendChild(el("li", { "class": "leer", text: T("Noch leer. Tippe unten den ersten Baustein an.") }));
      mix.forEach(function (b) {
        if (gewaehlt.indexOf(b) < 0) vorrat.appendChild(el("button", { "class": "baustein", type: "button", onclick: function () { gewaehlt.push(b); zeichne(); }, text: b.t }));
      });
      pruefKnopf.disabled = gewaehlt.length !== st.bausteine.length;
    }
    function pruefen() {
      versuche++;
      var ok = gewaehlt.every(function (b, k) { return b === st.bausteine[k]; });
      if (ok) {
        pruefKnopf.disabled = true; ergebnisBox(r, true, st.erklaerung); r.appendChild(btn(T("Weiter"), weiter, "gross"));
      } else if (versuche >= 2) {
        gewaehlt.length = 0; st.bausteine.forEach(function (b) { gewaehlt.push(b); }); zeichne(); pruefKnopf.disabled = true;
        ergebnisBox(r, null, T("So sieht die Reihenfolge aus. ") + st.erklaerung, T("Hier ist die Lösung:")); r.appendChild(btn(T("Weiter"), weiter, "gross"));
      } else {
        ergebnisBox(r, false, (st.hinweis || "") + T(" Tippe auf einen gesetzten Baustein, um ihn wieder zu entfernen."));
      }
    }
    r.appendChild(el("h3", { text: T("Deine Reihenfolge") })); r.appendChild(antwort);
    r.appendChild(el("h3", { text: T("Bausteine") })); r.appendChild(vorrat); r.appendChild(pruefKnopf);
    zeichne();
  }
  function tAbhaken(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    var antw = st.zeilen.map(function () { return null; }), versuche = 0;
    var tab = el("div", { "class": "abhaken" }), pruefKnopf = btn(T("Prüfen"), pruefen, "gross"); pruefKnopf.disabled = true;
    st.zeilen.forEach(function (z, k) {
      var pT = st.plus || "+", mT = st.minus || "−";
      var plus = el("button", { "class": "pm" + (st.plus ? " breit" : ""), type: "button", "aria-label": z.merkmal + ": " + (st.plus || T("liegt vor")), text: pT });
      var minus = el("button", { "class": "pm" + (st.plus ? " breit" : ""), type: "button", "aria-label": z.merkmal + ": " + (st.minus || T("liegt nicht vor")), text: mT });
      function wahl(w, b) { antw[k] = w; plus.classList.toggle("an", w === "+"); minus.classList.toggle("an", w === "-"); pruefKnopf.disabled = antw.indexOf(null) >= 0; }
      plus.addEventListener("click", function () { wahl("+"); }); minus.addEventListener("click", function () { wahl("-"); });
      tab.appendChild(el("div", { "class": "az", "data-k": k }, [el("div", { "class": "am" }, [el("b", { text: z.merkmal }), el("span", { "class": "klein", text: z.hinweis })]), el("div", { "class": "pmbox" }, [plus, minus])]));
    });
    function pruefen() {
      versuche++; var falsch = [];
      st.zeilen.forEach(function (z, k) { if (antw[k] !== z.loesung) falsch.push(k); });
      Array.prototype.forEach.call(tab.children, function (row, k) { row.classList.remove("ok", "nein"); row.classList.add(falsch.indexOf(k) < 0 ? "ok" : "nein"); });
      if (!falsch.length) { pruefKnopf.disabled = true; ergebnisBox(r, true, st.erklaerung); r.appendChild(btn(T("Weiter"), weiter, "gross")); }
      else if (versuche >= 2) {
        pruefKnopf.disabled = true;
        Array.prototype.forEach.call(tab.querySelectorAll(".pm"), function (b) { b.disabled = true; });
        ergebnisBox(r, null, T("Lösung: ") + st.zeilen.map(function (z) { return z.merkmal + ": " + (z.loesung === "+" ? (st.plus || T("liegt vor (+)")) : (st.minus || T("liegt nicht vor (−)"))); }).join("; ") + ". " + st.erklaerung, T("Hier ist die Lösung:"));
        r.appendChild(btn(T("Weiter"), weiter, "gross"));
      } else ergebnisBox(r, false, T("Mindestens eine Zeile stimmt noch nicht (rot markiert). Lies noch einmal den Hinweis darunter."));
    }
    r.appendChild(tab); r.appendChild(pruefKnopf);
  }
  function tZuordnen(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    var rechts = mischenAnders(st.paare.map(function (p) { return p.rechts; }), 5 + st.paare.length);
    var selects = [], versuche = 0, tab = el("div", { "class": "zu" });
    var pruefKnopf = btn(T("Prüfen"), pruefen, "gross");
    st.paare.forEach(function (p, k) {
      var sel = el("select", { "aria-label": T("Bedeutung für ") + p.links }, [el("option", { value: "", text: T("– bitte wählen –") })].concat(rechts.map(function (t, j) { return el("option", { value: String(j), text: t }); })));
      selects.push(sel); tab.appendChild(el("div", { "class": "zr" }, [el("b", { "class": "zl", text: p.links }), sel]));
    });
    function pruefen() {
      versuche++; var falsch = [];
      st.paare.forEach(function (p, k) { var v = selects[k].value; if (v === "" || rechts[+v] !== p.rechts) falsch.push(k); });
      Array.prototype.forEach.call(tab.children, function (row, k) { row.classList.remove("ok", "nein"); row.classList.add(falsch.indexOf(k) < 0 ? "ok" : "nein"); });
      if (!falsch.length) { pruefKnopf.disabled = true; selects.forEach(function (x) { x.disabled = true; }); ergebnisBox(r, true, st.erklaerung); r.appendChild(btn(T("Weiter"), weiter, "gross")); }
      else if (versuche >= 2) {
        pruefKnopf.disabled = true;
        st.paare.forEach(function (p, k) { selects[k].value = String(rechts.indexOf(p.rechts)); selects[k].disabled = true; });
        Array.prototype.forEach.call(tab.children, function (row) { row.classList.remove("nein"); row.classList.add("ok"); });
        ergebnisBox(r, null, st.erklaerung, T("Hier ist die Lösung:")); r.appendChild(btn(T("Weiter"), weiter, "gross"));
      } else ergebnisBox(r, false, T("Rot markierte Zeilen passen noch nicht, oder sind noch leer. Versuch es noch einmal."));
    }
    r.appendChild(tab); r.appendChild(pruefKnopf);
  }
  function tAbwaegen(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    r.appendChild(schliessHinweis("offeneFrageHinweis", T("Dies ist eine offene Frage. Es gibt keine Musterantwort.")));
    var karten = el("div", { "class": "seiten" }), geklickt = false;
    function offen() {
      if (geklickt) return; geklickt = true;
      Array.prototype.forEach.call(karten.children, function (c) { c.classList.add("offen"); });
      ergebnisBox(r, null, st.rueckmeldung, T("Hier streiten Fachleute.")); r.appendChild(btn(T("Weiter"), weiter, "gross"));
    }
    st.seiten.forEach(function (x) {
      var k = el("button", { "class": "seitenkarte", type: "button", onclick: function () { k.classList.add("gewaehlt"); S.vermutung[s.id + "-abwaegen"] = x.id; speichern(); offen(); } }, [el("b", { text: x.titel }), el("span", { "class": "stext", text: x.text })]);
      karten.appendChild(k);
    });
    r.appendChild(karten);
    r.appendChild(btn(T("Ich bin unentschieden"), function () { S.vermutung[s.id + "-abwaegen"] = "-"; speichern(); offen(); }, "zweit"));
  }

  /* ---------- neue Aufgabentypen (Medizin, Philosophie, Psychologie) ---------- */
  function blase(wer, text) {
    return el("div", { "class": "blase " + wer }, [el("b", { "class": "wer", text: wer === "du" ? T("Du") : T("Patient:in") }), el("span", { text: text })]);
  }
  function tDialog(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.titel || T("Das Gespräch") }));
    var chat = el("div", { "class": "chat", "aria-live": "polite" }); chat.appendChild(blase("patient", st.einleitung)); r.appendChild(chat);
    r.appendChild(schliessHinweis("fragenwahlHinweis", T("Wähle ") + st.max + T(" Fragen aus. Im echten Sprechzimmer ist die Zeit knapp, du kannst nicht alles fragen.")));
    var box = el("div", { "class": "optionen" }), n = 0, gut = 0;
    st.fragen.forEach(function (q) {
      var b = el("button", { "class": "opt", type: "button", text: q.t, onclick: function () {
        if (n >= st.max || b.disabled) return; n++; if (q.gut) gut++;
        b.disabled = true; b.classList.add(q.gut ? "richtig" : "daneben");
        chat.appendChild(blase("du", q.t)); chat.appendChild(blase("patient", q.antwort));
        if (n >= st.max) {
          Array.prototype.forEach.call(box.children, function (c) { c.disabled = true; });
          ergebnisBox(r, gut === st.max ? true : null, T("Du hast ") + gut + T(" von ") + st.max + T(" Fragen gewählt, die viel Information bringen (grün). ") + st.erklaerung, gut === st.max ? T("Gut gefragt.") : T("Das Gespräch ist zu Ende."));
          r.appendChild(btn(T("Weiter"), weiter, "gross"));
        }
      } });
      box.appendChild(b);
    });
    r.appendChild(box);
  }

  function tZiehen(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    r.appendChild(schliessHinweis("organHinweis", T("Tippe erst ein Organ an, dann die Stelle auf der Skizze.")));
    var NS = "http://www.w3.org/2000/svg";
    function sv(tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); return e; }
    var svg = sv("svg", { viewBox: st.svg.viewBox, "class": "rumpf", role: "img", "aria-label": st.svg.beschreibung });
    st.svg.formen.forEach(function (f) { var e = sv(f.tag, f.a); if (f.text) e.textContent = f.text; svg.appendChild(e); });
    var gesetzt = {}, wahl = null, fehler = {}, rest = {}, offen = 0;
    st.organe.forEach(function (o) { rest[o.id] = o.n; offen += o.n; });
    var chips = el("div", { "class": "chips" }), zonen = {};
    st.svg.zonen.forEach(function (z, i) {
      var g = sv("g", { "class": "zone", tabindex: "0", role: "button", "aria-label": T("Zielfläche ") + (i + 1), "data-zone": z.id });
      g.appendChild(sv(z.tag, z.a)); zonen[z.id] = g; svg.appendChild(g);
      function tipp() { setze(z); }
      g.addEventListener("click", tipp);
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tipp(); } });
    });
    function chipsZeichnen() {
      while (chips.firstChild) chips.removeChild(chips.firstChild);
      st.organe.forEach(function (o) {
        if (!rest[o.id]) return;
        chips.appendChild(el("button", { "class": "chip" + (wahl === o ? " an" : ""), type: "button", "data-organ": o.id, onclick: function () { wahl = (wahl === o ? null : o); chipsZeichnen(); }, text: o.name + (rest[o.id] > 1 ? " ×" + rest[o.id] : "") }));
      });
    }
    function platzieren(o, z) {
      gesetzt[z.id] = o; rest[o.id]--; offen--;
      zonen[z.id].classList.add("gesetzt");
      var t = sv("text", { x: z.lx, y: z.ly, "text-anchor": "middle", "class": "zlabel" }); t.textContent = o.kurz || o.name; zonen[z.id].appendChild(t);
    }
    function fertigPruefen() {
      if (offen > 0) return;
      ergebnisBox(r, true, st.erklaerung); r.appendChild(btn(T("Weiter"), weiter, "gross"));
    }
    function setze(z) {
      if (offen <= 0 || gesetzt[z.id]) return;
      if (!wahl) { ergebnisBox(r, false, T("Wähle zuerst unten ein Organ aus."), T("Noch kein Organ gewählt.")); return; }
      var o = wahl;
      if (o.ziele.indexOf(z.id) >= 0) {
        platzieren(o, z); wahl = rest[o.id] ? o : null; chipsZeichnen();
        var alt = r.querySelector(".rueck"); if (alt) alt.remove(); fertigPruefen();
      } else {
        fehler[o.id] = (fehler[o.id] || 0) + 1;
        if (fehler[o.id] >= 3) {
          var frei = o.ziele.filter(function (id) { return !gesetzt[id]; })[0];
          var zz = st.svg.zonen.filter(function (x) { return x.id === frei; })[0];
          platzieren(o, zz); wahl = rest[o.id] ? o : null; chipsZeichnen();
          ergebnisBox(r, null, o.hinweis, T("Hier ist die Stelle für: ") + o.name); fertigPruefen();
        } else ergebnisBox(r, false, o.hinweis + T(" Versuch es noch einmal."));
      }
    }
    r.appendChild(el("div", { "class": "rumpfbox" }, [svg]));
    r.appendChild(chips); chipsZeichnen();
  }

  function tEinteilen(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    var antw = st.items.map(function () { return null; }), versuche = 0, tab = el("div", { "class": "einteilen" });
    var pruefKnopf = btn(T("Prüfen"), pruefen, "gross"); pruefKnopf.disabled = true;
    st.items.forEach(function (it, k) {
      var knoepfe = st.kategorien.map(function (kat, j) {
        var b = el("button", { "class": "kat", type: "button", text: kat, onclick: function () {
          antw[k] = j; Array.prototype.forEach.call(knoepfe, function (x, i) { x.classList.toggle("an", i === j); x.setAttribute("aria-pressed", String(i === j)); });
          pruefKnopf.disabled = antw.indexOf(null) >= 0;
        } });
        b.setAttribute("aria-pressed", "false"); return b;
      });
      tab.appendChild(el("div", { "class": "ei", "data-k": k }, [el("p", { "class": "eitext", text: it.t }), el("div", { "class": "katbox" }, knoepfe)]));
    });
    function pruefen() {
      versuche++; var falsch = [];
      st.items.forEach(function (it, k) { if (antw[k] !== it.k) falsch.push(k); });
      Array.prototype.forEach.call(tab.children, function (row, k) { row.classList.remove("ok", "nein"); row.classList.add(falsch.indexOf(k) < 0 ? "ok" : "nein"); });
      if (!falsch.length) { pruefKnopf.disabled = true; ergebnisBox(r, true, st.erklaerung); r.appendChild(btn(T("Weiter"), weiter, "gross")); }
      else if (versuche >= 2) {
        pruefKnopf.disabled = true; Array.prototype.forEach.call(tab.querySelectorAll(".kat"), function (b) { b.disabled = true; });
        ergebnisBox(r, null, st.items.map(function (it) { return "„" + it.t + "“ → " + st.kategorien[it.k]; }).join(" · ") + ". " + st.erklaerung, T("Hier ist die Lösung:"));
        r.appendChild(btn(T("Weiter"), weiter, "gross"));
      } else ergebnisBox(r, false, (st.hinweis || T("Mindestens eine Zeile stimmt noch nicht (rot markiert).")) + T(" Versuch es noch einmal."));
    }
    r.appendChild(tab); r.appendChild(pruefKnopf);
  }

  function zahlLesen(t) { var x = String(t).trim().replace(/\s/g, "").replace(",", "."); return x === "" || isNaN(Number(x)) ? null : Number(x); }
  function tRechnen(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    if (st.vorgabe) r.appendChild(el("p", { "class": "kasten", text: st.vorgabe }));
    var felder = [], versuche = 0, tab = el("div", { "class": "zu" });
    var pruefKnopf = btn(T("Prüfen"), pruefen, "gross");
    st.felder.forEach(function (f) {
      var inp = el("input", { type: "text", inputmode: "decimal", "aria-label": f.label, autocomplete: "off" });
      felder.push(inp);
      tab.appendChild(el("div", { "class": "zr" }, [el("b", { "class": "zl", text: f.label }), el("div", { "class": "zahlzeile" }, [inp, f.einheit ? el("span", { "class": "einheit", text: f.einheit }) : null]), f.hinweis ? el("span", { "class": "klein", text: f.hinweis }) : null]));
    });
    function pruefen() {
      versuche++; var falsch = [];
      st.felder.forEach(function (f, k) { var v = zahlLesen(felder[k].value); if (v == null || Math.abs(v - f.loesung) > (f.tol || 0)) falsch.push(k); });
      Array.prototype.forEach.call(tab.children, function (row, k) { row.classList.remove("ok", "nein"); row.classList.add(falsch.indexOf(k) < 0 ? "ok" : "nein"); });
      if (!falsch.length) { pruefKnopf.disabled = true; felder.forEach(function (x) { x.disabled = true; }); ergebnisBox(r, true, st.erklaerung); r.appendChild(btn(T("Weiter"), weiter, "gross")); }
      else if (versuche >= 2) {
        pruefKnopf.disabled = true; felder.forEach(function (x, k) { x.disabled = true; x.value = dezimal(st.felder[k].loesung); });
        Array.prototype.forEach.call(tab.children, function (row) { row.classList.remove("nein"); row.classList.add("ok"); });
        ergebnisBox(r, null, st.erklaerung, T("Hier ist die Lösung:")); r.appendChild(btn(T("Weiter"), weiter, "gross"));
      } else ergebnisBox(r, false, T("Mindestens eine Zahl stimmt noch nicht (rot markiert). ") + (st.hinweis || "") + T(" Rechne noch einmal."));
    }
    r.appendChild(tab); r.appendChild(pruefKnopf);
  }

  function tMitmachen(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    r.appendChild(el("p", { "class": "klein", text: st.einleitung }));
    var zeiten = [], karten = [];
    function ergebnis() {
      var d = zeiten[1] - zeiten[0];
      var f1 = dezimal(zeiten[0], 1), f2 = dezimal(zeiten[1], 1);
      var text = T("Runde 1: ") + f1 + T(" s. Runde 2: ") + f2 + " s. " + (d > 0 ? T("Runde 2 hat ") + dezimal(d, 1) + T(" s länger gedauert. ") : T("Bei dir war Runde 2 nicht langsamer. ")) + st.erklaerung;
      ergebnisBox(r, null, text, T("Dein Messwert")); r.appendChild(btn(T("Weiter"), weiter, "gross"));
    }
    st.runden.forEach(function (rd, i) {
      var feld = el("div", { "class": "stroop" }), start = btn(T("Start"), null, "gross"), fertig = btn(T("Fertig"), null, "zweit"), t0 = 0;
      fertig.hidden = true; feld.hidden = true;
      rd.items.forEach(function (w) { feld.appendChild(el("span", { style: "color:" + w.f, text: w.w })); });
      var karte = el("div", { "class": "runde" }, [el("h3", { text: rd.titel }), el("p", { text: rd.anweisung }), start, feld, fertig]);
      if (i > 0) start.disabled = true;
      start.addEventListener("click", function () { start.hidden = true; feld.hidden = false; fertig.hidden = false; t0 = performance.now(); });
      fertig.addEventListener("click", function () {
        zeiten[i] = (performance.now() - t0) / 1000; fertig.hidden = true; feld.hidden = true; karte.classList.add("fertig");
        karte.appendChild(el("p", { "class": "klein", text: T("Gemessen: ") + dezimal(zeiten[i], 1) + " s" }));
        if (karten[i + 1]) karten[i + 1].start.disabled = false; else ergebnis();
      });
      karten.push({ karte: karte, start: start }); r.appendChild(karte);
    });
  }

  function tLernprobe(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    var w = el("div"), tabelle = el("div", { "class": "lernliste" }), uhr = el("p", { "class": "uhr", text: "" }), rest = st.sekunden, timer = null;
    st.paare.forEach(function (p) { tabelle.appendChild(el("div", { "class": "lz" }, [el("b", { text: p.links }), el("span", { text: p.rechts })])); });
    var los = btn(T("Ich bin bereit: abfragen"), quiz, "gross");
    function tick() { if (!document.body.contains(uhr)) { clearInterval(timer); return; } rest--; uhr.textContent = rest > 0 ? T("Noch ") + rest + T(" Sekunden") : T("Die Zeit ist um."); if (rest <= 0) clearInterval(timer); }
    uhr.textContent = T("Noch ") + rest + T(" Sekunden"); timer = setInterval(tick, 1000);
    r.appendChild(w); w.appendChild(el("p", { "class": "klein", text: st.einleitung })); w.appendChild(uhr); w.appendChild(tabelle); w.appendChild(los);
    function quiz() {
      clearInterval(timer);
      while (w.firstChild) w.removeChild(w.firstChild);
      w.appendChild(el("h2", { text: T("Jetzt wird abgefragt") }));
      w.appendChild(el("p", { "class": "klein", text: st.pause }));
      var rechts = mischenAnders(st.paare.map(function (p) { return p.rechts; }), 9 + st.paare.length), selects = [], tab = el("div", { "class": "zu" });
      var pruef = btn(T("Prüfen"), pruefen, "gross");
      st.paare.forEach(function (p) {
        var sel = el("select", { "aria-label": T("Bedeutung für ") + p.links }, [el("option", { value: "", text: T("– bitte wählen –") })].concat(rechts.map(function (t, j) { return el("option", { value: String(j), text: t }); })));
        selects.push(sel); tab.appendChild(el("div", { "class": "zr" }, [el("b", { "class": "zl", text: p.links }), sel]));
      });
      function pruefen() {
        var richtig = 0;
        st.paare.forEach(function (p, k) { var v = selects[k].value, ok = v !== "" && rechts[+v] === p.rechts; if (ok) richtig++; tab.children[k].classList.add(ok ? "ok" : "nein"); selects[k].disabled = true; if (!ok) tab.children[k].appendChild(el("span", { "class": "klein", text: T("Richtig: ") + p.rechts })); });
        pruef.disabled = true;
        ergebnisBox(r, null, T("Du hast ", "behalten") + richtig + T(" von ") + st.paare.length + T(" behalten. ") + st.erklaerung, T("Dein Ergebnis"));
        r.appendChild(btn(T("Weiter"), weiter, "gross"));
      }
      w.appendChild(tab); w.appendChild(pruef);
    }
  }


  /* ---------- Informatik: Lampen (Dualsystem) und Zahl raten ---------- */
  function tSchalter(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    var nr = 0;
    function aufgabe() {
      var a = st.aufgaben[nr], an = a.werte.map(function () { return false; }), versuche = 0, box = el("div", { "class": "schalterbox" });
      var anzeige = el("p", { "class": "schalteranzeige", "aria-live": "polite" });
      var lampen = el("div", { "class": "lampen" });
      var pruef = btn(T("Prüfen"), pruefen, "gross");
      function summe() { var z = 0; a.werte.forEach(function (w, k) { if (an[k]) z += w; }); return z; }
      function zeige() { anzeige.textContent = T("Angezeigte Zahl: ") + summe(); }
      function beschriften() { Array.prototype.forEach.call(lampen.children, function (b, k) { b.classList.toggle("an", an[k]); b.setAttribute("aria-pressed", String(an[k])); b.lastChild.textContent = an[k] ? "an" : "aus"; }); }
      a.werte.forEach(function (w, k) {
        lampen.appendChild(el("button", { "class": "lampe", type: "button", "data-wert": String(w), "aria-pressed": "false", "aria-label": T("Lampe mit Wert ") + w, onclick: function () { an[k] = !an[k]; beschriften(); zeige(); } }, [el("span", { "class": "lw", text: String(w) }), el("span", { "class": "ls", text: "aus" })]));
      });
      function weiterKnopf() {
        var letzte = nr + 1 >= st.aufgaben.length;
        var k = btn(letzte ? T("Weiter") : T("Nächste Aufgabe"), function () {
          if (letzte) { weiter(); return; }
          nr++; box.remove(); k.remove(); var alt = r.querySelector(".rueck"); if (alt) alt.remove(); aufgabe();
        }, "gross");
        r.appendChild(k);
      }
      function pruefen() {
        versuche++;
        if (summe() === a.ziel) {
          pruef.disabled = true; Array.prototype.forEach.call(lampen.children, function (b) { b.disabled = true; });
          ergebnisBox(r, true, a.erklaerung); weiterKnopf();
        } else if (versuche >= 2) {
          var rest = a.ziel; a.werte.forEach(function (w, k) { an[k] = rest >= w; if (an[k]) rest -= w; });
          beschriften(); zeige(); pruef.disabled = true; Array.prototype.forEach.call(lampen.children, function (b) { b.disabled = true; });
          ergebnisBox(r, null, a.erklaerung, T("Hier ist die Lösung:")); weiterKnopf();
        } else ergebnisBox(r, false, (a.hinweis || T("Zähle die Werte der leuchtenden Lampen zusammen.")) + T(" Versuch es noch einmal."));
      }
      zeige();
      box.appendChild(el("p", { "class": "fliess", text: T("Aufgabe ") + (nr + 1) + T(" von ") + st.aufgaben.length + ": " + a.anweisung }));
      box.appendChild(lampen); box.appendChild(anzeige); box.appendChild(pruef);
      r.insertBefore(box, r.querySelector(".ki"));
    }
    aufgabe();
  }
  function tRaten(r, st, s, weiter) {
    r.appendChild(el("h2", { text: st.frage }));
    r.appendChild(el("p", { "class": "fliess", text: st.einleitung }));
    var versuche = 0, protokoll = el("ol", { "class": "ratenliste", "aria-live": "polite" }), fertig = false;
    var inp = el("input", { type: "text", inputmode: "numeric", "aria-label": T("Dein Tipp"), autocomplete: "off" });
    var zaehler = el("p", { "class": "klein", text: T("Noch kein Tipp.") });
    var los = btn(T("Tipp abgeben"), tipp, "gross");
    function tipp() {
      if (fertig) return;
      var v = zahlLesen(inp.value);
      if (v == null || v < st.von || v > st.bis || Math.round(v) !== v) { ergebnisBox(r, false, T("Gib eine ganze Zahl von ") + st.von + T(" bis ") + st.bis + T(" ein."), T("Das ist keine gültige Zahl.")); return; }
      versuche++;
      var antwort = v === st.ziel ? T("Treffer") : v < st.ziel ? T("Die gesuchte Zahl ist größer.") : T("Die gesuchte Zahl ist kleiner.");
      protokoll.appendChild(el("li", { text: v + ": " + antwort }));
      zaehler.textContent = versuche + (versuche === 1 ? T(" Tipp") : T(" Tipps")) + T(" bisher.");
      inp.value = "";
      if (v === st.ziel) {
        fertig = true; inp.disabled = true; los.disabled = true;
        ergebnisBox(r, true, T("Du hast die Zahl ") + st.ziel + T(" in ") + versuche + (versuche === 1 ? T(" Tipp") : T(" Tipps")) + T(" gefunden. ") + st.erklaerung);
        r.appendChild(btn(T("Weiter"), weiter, "gross"));
      } else { var alt = r.querySelector(".rueck"); if (alt) alt.remove(); }
    }
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") tipp(); });
    r.appendChild(el("div", { "class": "zahlzeile" }, [inp, los])); r.appendChild(zaehler); r.appendChild(protokoll);
  }

  /* ---------- Speed-Dating (Testfassung Match; intern weiter "Flirt" benannt) ---------- */
  var FLIRTS = [{ f: "jura", s: "J1" }, { f: "medizin", s: "M1" }, { f: "philosophie", s: "P1" }, { f: "psychologie", s: "Ps1" },
    { f: "bwl", s: "B1" }, { f: "informatik", s: "I1" }, { f: "sozialearbeit", s: "S1" }, { f: "maschinenbau", s: "Ma1" },
    { f: "wirtschaftsinformatik", s: "W1" }, { f: "elektrotechnik", s: "E1" }, { f: "germanistik", s: "G1" }, { f: "vwl", s: "V1" }, { f: "biologie", s: "Bi1" },
    { f: "mathematik", s: "Mt1" }, { f: "erziehung", s: "Ew1" }, { f: "physik", s: "Ph1" }, { f: "chemie", s: "Ch1" }, { f: "sport", s: "Sp1" }, { f: "geografie", s: "Gg1" }, { f: "geschichte", s: "Gs1" }, { f: "bauingenieur", s: "Bu1" }, { f: "anglistik", s: "An1" }, { f: "gesundheit", s: "Gw1" }, { f: "architektur", s: "Ar1" }, { f: "politik", s: "Pw1" }, { f: "grafikdesign", s: "Gd1" }, { f: "wirtschaftsingenieur", s: "Wt1" }, { f: "soziologie", s: "So1" }, { f: "wirtschaftsrecht", s: "Wr1" }, { f: "agrar", s: "Ag1" }, { f: "archaeologie", s: "Ac1" }, { f: "biochemie", s: "Bc1" }, { f: "biotechnologie", s: "Bt1" }, { f: "ernaehrung", s: "En1" }, { f: "fahrzeugtechnik", s: "Fa1" }, { f: "forst", s: "Fo1" }, { f: "geowissenschaften", s: "Ge1" }, { f: "grundschulpaedagogik", s: "Gr1" }, { f: "hebammen", s: "Hb1" }, { f: "industriedesign", s: "Id1" }, { f: "innenarchitektur", s: "In1" }, { f: "kindheitspaedagogik", s: "Ki1" }, { f: "kommunikationswissenschaft", s: "Ko1" }, { f: "kunstgeschichte", s: "Kg1" }, { f: "kunstpaedagogik", s: "Kp1" }, { f: "landschaftsarchitektur", s: "La1" }, { f: "luftraumfahrt", s: "Lu1" }, { f: "mechatronik", s: "Me1" }, { f: "medieninformatik", s: "Mi1" }, { f: "medientechnik", s: "Mk1" }, { f: "medienwissenschaft", s: "Md1" }, { f: "medizintechnik", s: "Mz1" }, { f: "musik", s: "Mu1" }, { f: "pflege", s: "Pf1" }, { f: "pharmazie", s: "Pz1" }, { f: "physiotherapie", s: "Pt1" }, { f: "raumplanung", s: "Ra1" }, { f: "sonderpaedagogik", s: "Sd1" }, { f: "sprachwissenschaft", s: "Sw1" }, { f: "technischeinformatik", s: "Ti1" }, { f: "theologie", s: "Th1" }, { f: "tiermedizin", s: "Tm1" }, { f: "tourismus", s: "To1" }, { f: "umwelttechnik", s: "Um1" }, { f: "verfahrenstechnik", s: "Vf1" }, { f: "vermessung", s: "Ve1" }, { f: "verwaltung", s: "Vw1" }, { f: "wirtschaftspaedagogik", s: "Wp1" }, { f: "zahnmedizin", s: "Zm1" }];
  var FL = { aktiv: false, einzel: false, reihe: null, rpos: 0, i: 0 };
  var SW_FACH = null, SW_LABEL = null, SW_CUR = null;   /* gesetzt = nur die Karten dieses Fachs (Knopf „Flirt“ an der Kachel) */
  function flirtStation(i) { var d = FLIRTS[i], f = fach(d.f); return { f: f, s: f.stationen.filter(function (x) { return x.id === d.s; })[0] }; }
  function nachRueckblick(f, s) {
    if (FL.aktiv && FLIRTS[FL.i] && FLIRTS[FL.i].s === s.id) {
      weiterFlirt(); return;
    }
    zeigeHoersaal(f.id);
  }
  function weiterFlirt() {
    if (FL.einzel) {
      FL.rpos++;
      if (FL.reihe && FL.rpos < FL.reihe.length) { var nx = -1; FLIRTS.forEach(function (d, k) { if (d.f === FL.reihe[FL.rpos]) nx = k; }); FL.i = nx; zeigeFlirtKarte(nx); return; }
      var einFach = FL.reihe && FL.reihe.length === 1 ? FL.reihe[0] : null;
      FL.einzel = false; FL.aktiv = false; if (einFach) zeigeHoersaal(einFach); else zeigeKarte(); return;
    }
    FL.aktiv = false; zeigeKarte();
  }
  function zeigeFlirtKarte(i) {
    leeren();
    var x = flirtStation(i);
    app.appendChild(kopf(T("Ausprobieren"), zeigeKarte, T("Entdecken")));
    app.appendChild(el("main", { "class": "seite menue" }, [
      el("div", { "class": "probe-karte", style: "--fc:" + fFlaeche(x.f) }, [symbolBox(x.f), el("b", { text: x.f.name }), el("p", { "class": "satz", text: x.f.dozent + ": „" + x.f.kurz + "“" })]),
      el("h2", { text: x.s.titel }),
      el("p", { "class": "lead", text: x.s.lernziel }),
      el("p", { "class": "klein", text: x.s.dauer }),
      btn(T("Jetzt ausprobieren"), function () { FL.aktiv = true; FL.i = i; starteStation(x.f, x.s); }, "gross")
    ]));
  }


  /* ---------- Swipen (Testfassung Match): Karten aus den Seiten „Das Unbequeme“, nur Vorsortierung der Dates ---------- */
  function fachKarten(f) {   /* alle Wischkarten eines Fachs: Datenpunkte (zaeh.punkte) und Studium-Karten (karten_studium.js) abwechselnd, beginnend mit dem ersten Datenpunkt */
    var z = [], s = [], kt = window.KARTEN || {}, ks = (window.KARTEN_STUDIUM || {})[f.id] || [];
    ((f.zaeh && f.zaeh.punkte) || []).forEach(function (p, k) { var kid = f.id + "-" + k; if (kt[kid] !== null) z.push({ id: kid, f: f, titel: kt[kid] || p[0], text: p[1] }); });   /* null = reine Datenlücke, keine Karte */
    ks.forEach(function (p, k) { s.push({ id: f.id + "-s" + k, f: f, titel: p[0], text: p[1] }); });
    var out = []; for (var i = 0; i < Math.max(z.length, s.length); i++) { if (z[i]) out.push(z[i]); if (s[i]) out.push(s[i]); }
    return out;
  }
  function swipeKarten(alle) {   /* ohne Argument: 4 Karten je Fach (große Runde); alle = true: jede Karte (Flirt mit einem Fach) */
    var out = [], fs = FAECHER.filter(function (f) { return f.aktiv; }), lists = fs.map(fachKarten);
    for (var k = 0; k < (alle ? 30 : 4); k++) lists.forEach(function (l) { if (l[k]) out.push(l[k]); });
    return out;
  }
  function swipeTexte() {   /* was der Lautsprecher auf der Wischkarte liest: Überschrift und den (immer sichtbaren) Text */
    return [SW_CUR.titel, SW_CUR.text];
  }
  function swipeAnt() { if (!S.swipe) S.swipe = { antw: {} }; if (!S.swipe.antw) S.swipe.antw = {}; return S.swipe.antw; }
  function ids(x) { return [].concat(x); }
  function swipeKartenFach(x) { var l = ids(x); return swipeKarten(true).filter(function (c) { return l.indexOf(c.f.id) >= 0; }); }
  function swipeFachFertig(x) { var k = swipeKartenFach(x), a = swipeAnt(); return k.length > 0 && k.every(function (c) { return a[c.id] != null; }); }
  function starteFachFlirt(x, label) { SW_FACH = ids(x); SW_LABEL = label || null; zeigeSwipeKarte(); }
  function datumFertig(x) { return ids(x).every(function (fid) { var d = FLIRTS.filter(function (e) { return e.f === fid; })[0]; return !d || !!S.erledigt[d.s]; }); }
  function starteEinzelDate(x) {
    var reihe = ids(x).filter(function (fid) { return FLIRTS.some(function (e) { return e.f === fid; }); });
    if (!reihe.length) return;
    /* in der Gruppe zuerst die noch offenen Dates */
    var offen = reihe.filter(function (fid) { return !datumFertig(fid); }); if (offen.length) reihe = offen;
    FL.einzel = true; FL.aktiv = true; FL.reihe = reihe; FL.rpos = 0;
    var idx = -1; FLIRTS.forEach(function (d, k) { if (d.f === reihe[0]) idx = k; });
    FL.i = idx; zeigeFlirtKarte(idx);
  }
  function zeigeFachFlirtErgebnis() {
    var liste = SW_FACH.map(fach); leeren();
    app.appendChild(kopf(T("1. Eindruck: ") + (SW_LABEL || liste[0].name), zeigeKarte, T("Entdecken")));
    app.appendChild(el("main", { "class": "seite menue" }, [
      el("h2", { text: T("Durchgewischt ✔") }),
      el("p", { "class": "lead", text: T("Willst du ") + (liste.length > 1 ? T("eines dieser Fächer") : liste[0].name) + T(" jetzt ausprobieren?") }),
      btn(T("Ausprobieren"), function () { starteEinzelDate(SW_FACH); }, "gross"),
      btn(T("Zurück"), zeigeKarte, "zweit")
    ]));
  }
  function zeigeSwipeKarte() {
    if (!SW_FACH) { zeigeKarte(); return; }
    var karten = swipeKartenFach(SW_FACH), ant = swipeAnt(), i = -1;
    karten.forEach(function (c, k) { if (i < 0 && ant[c.id] == null) i = k; });
    if (i < 0) { zeigeFachFlirtErgebnis(); return; }
    var c = karten[i], danach = karten.filter(function (x, k) { return k > i && ant[x.id] == null; })[0];
    SW_CUR = c;
    cloudStart().then(function () { if (SW_CUR === c && S.stimme && !testModus && app.querySelector(".swipe-karte")) sprechenListe(swipeTexte()); cloudVorladen(karten.slice(i, i + 3).reduce(function (a, x) { return a.concat([x.titel, x.text]); }, [])); });   /* diese und die nächsten zwei Karten vorladen */
    leeren();
    app.appendChild(kopf("", zeigeKarte, T("Entdecken"), segmente(i + 1, karten.length, T("Karte"))));
    var stJa = el("span", { "class": "stempel-ja", "aria-hidden": "true", text: T("JA, GEHT") }), stNein = el("span", { "class": "stempel-nein", "aria-hidden": "true", text: T("EHER NICHT") });
    var karte = el("div", { "class": "swipe-karte", style: "--fc:" + fFlaeche(c.f), "aria-live": "polite" }, [
      symbolBox(c.f), stJa, stNein,
      el("span", { "class": "swipe-fach", text: c.f.name }),
      el("h2", { text: c.titel }),
      el("p", { "class": "swipe-frage", text: T("Könntest du damit leben?") }),
      el("div", { "class": "swipe-mehr", open: "", onpointerdown: function (e) { e.stopPropagation(); } }, [el("div", { "class": "swipe-mehr-kopf" }, [el("span", { text: T("Mehr dazu") })]), el("p", { "class": "klein", text: c.text })])
    ]);
    var fertig = false;
    function stempel(dx) { stJa.style.opacity = Math.max(0, Math.min(1, dx / 70)); stNein.style.opacity = Math.max(0, Math.min(1, -dx / 70)); }
    function antwort(ja) {
      if (fertig) return; fertig = true;
      swipeAnt()[c.id] = ja; speichern();
      stempel(ja ? 100 : -100);
      karte.style.transform = ""; karte.classList.add(ja ? "weg-rechts" : "weg-links");
      setTimeout(zeigeSwipeKarte, testModus ? 0 : 260);
    }
    var x0 = null, dx = 0;
    karte.addEventListener("pointerdown", function (e) { x0 = e.clientX; dx = 0; try { karte.setPointerCapture(e.pointerId); } catch (er) {} karte.classList.add("zieht"); });
    karte.addEventListener("pointermove", function (e) {
      if (x0 == null) return; dx = e.clientX - x0;
      karte.style.transform = "translateX(" + dx + "px) rotate(" + (dx / 20) + "deg)"; stempel(dx);
    });
    function ende() {
      if (x0 == null) return; x0 = null; karte.classList.remove("zieht");
      if (dx > 90) antwort(true); else if (dx < -90) antwort(false); else { karte.style.transform = ""; stempel(0); }
    }
    karte.addEventListener("pointerup", ende); karte.addEventListener("pointercancel", ende);
    function rund(ja) {
      var b = el("button", { "class": "rund" + (ja ? " ja" : ""), type: "button", "aria-label": ja ? T("Ja, geht") : T("Eher nicht"), onclick: function () { antwort(ja); } });
      b.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ja ? '<path d="M5 12.5l4.5 4.5L19 7.5"/>' : '<path d="M6 6l12 12M18 6L6 18"/>') + '</svg>';
      return el("div", {}, [b, el("span", { "aria-hidden": "true", text: ja ? T("Ja, geht") : T("Eher nicht") })]);
    }
    app.appendChild(el("main", { "class": "seite swipe" }, [
      el("div", { "class": "swipe-buehne" }, [danach ? el("div", { "class": "swipe-hinten", style: "--fc:" + fFlaeche(danach.f), "aria-hidden": "true" }) : null, karte]),
      el("div", { "class": "swipe-knoepfe" }, [rund(false), rund(true)])
    ]));
  }
  /* ---------- Rückblick ---------- */
  function zeigeRueckblick(f, s) {
    leeren();
    app.appendChild(kopf(T("Rückblick"), function () { zeigeHoersaal(f.id); }, f.name));
    var cur = S.sterne[s.id] || {}, neu = {}; for (var k in cur) neu[k] = cur[k];
    var fragen = el("div");
    FRAGEN_RUECKBLICK.forEach(function (q) {
      var reihe = el("div", { "class": "sterne", role: "radiogroup", "aria-label": q.text });
      function zeichne() {
        while (reihe.firstChild) reihe.removeChild(reihe.firstChild);
        for (var i = 1; i <= 5; i++) (function (i) {
          reihe.appendChild(el("button", { "class": "stern" + (neu[q.id] >= i ? " an" : ""), type: "button", role: "radio", "aria-checked": String(neu[q.id] === i), "aria-label": i + T(" von 5"), onclick: function () { neu[q.id] = i; zeichne(); }, text: neu[q.id] >= i ? "★" : "☆" }));
        })(i);
      }
      zeichne(); fragen.appendChild(el("div", { "class": "frage" }, [el("p", { text: q.text }), reihe]));
    });
    var ta = el("textarea", { rows: "3", placeholder: T("Notiz für dich (optional)"), "aria-label": T("Notiz") }); ta.value = S.notizen[s.id] || "";
    app.appendChild(el("main", { "class": "seite" }, [
      el("h2", { text: T("Wie war das für dich?") }),
      schliessHinweis("sterneHinweis", T("1 Stern = gar nicht, 5 Sterne = sehr. Ehrlich antworten: Zäh ist erlaubt. Das wird nur für deinen Eindruck gezählt.")),
      fragen, ta,
      btn(T("Station abstempeln"), function () {
        if (Object.keys(neu).length) S.sterne[s.id] = neu; S.notizen[s.id] = ta.value; S.erledigt[s.id] = true; speichern(); nachRueckblick(f, s);
      }, "gross"),
      btn(T("Ohne Bewertung abstempeln"), function () { S.notizen[s.id] = ta.value; S.erledigt[s.id] = true; speichern(); nachRueckblick(f, s); }, "zweit")
    ]));
  }

  /* ---------- Eindruck ---------- */
  function mittel(f, qid) {
    var summe = 0, n = 0; f.stationen.forEach(function (s) { var v = S.sterne[s.id]; if (v && v[qid]) { summe += v[qid]; n++; } });
    return n ? summe / n : null;
  }
  function ganz(m) { if (m == null) return "–"; var n = Math.round(m); return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); }   /* Sterne statt „x von 5“ */
  function ganzLabel(m) { return m == null ? T("keine Angabe") : Math.round(m) + T(" von 5 Sternen"); }   /* Sterne sind ganze Zahlen: Mittelwerte auf ganze Sterne runden */
  function gesamt(f) {   /* Gesamteindruck: Spaß und „mehr davon“ zählen positiv, zäh und Arbeit umgekehrt (6 − Wert); Mittel der vorhandenen Werte */
    var w = [];
    [["spass", false], ["mehr", false], ["zaeh", true], ["arbeit", true]].forEach(function (q) { var m = mittel(f, q[0]); if (m != null) w.push(q[1] ? 6 - m : m); });
    return w.length ? w.reduce(function (a, b) { return a + b; }, 0) / w.length : null;
  }
  function bearbeitet(f) { return fortschritt(f).fertig > 0 || mittel(f, "spass") != null; }
  function eindrucksSatz(f) {
    var sp = mittel(f, "spass"), za = mittel(f, "zaeh"), me = mittel(f, "mehr"), ar = mittel(f, "arbeit");
    if (sp == null) return T("Noch keine Einschätzungen. Löse eine Station und bewerte sie, dann erscheint hier dein Eindruck.");
    var teile = [];
    if (sp >= 3.5) teile.push(T("Dir hat ") + f.name + T(" Spaß gemacht")); else if (sp <= 2.5) teile.push(T("Dir hat ") + f.name + T(" bisher wenig Spaß gemacht")); else teile.push(f.name + T(" war für dich gemischt"));
    if (me != null) teile.push(me >= 3.5 ? T("du würdest gern mehr davon machen") : me <= 2.5 ? T("mehr davon willst du eher nicht") : T("bei „mehr davon“ bist du unentschieden"));
    var s = teile.join(", ") + ".";
    if (za != null && za >= 3.5) s += T(" Zäh war es auch. Das ist ein ehrlicher Hinweis: Im Studium ist es oft länger und größer.");
    else if (za != null && za <= 2) s += T(" Zäh war es für dich kaum.");
    if (ar != null && ar >= 3.5) s += T(" Es fühlte sich nach Arbeit an. Ein Studium ist meistens so: Frag dich, ob dich das stört oder nicht.");
    return s;
  }
  function zeigeEindruck() {
    leeren();
    var zur = rueckZiel || zeigeKarte;
    app.appendChild(kopf(T("Dein Eindruck"), zur, T("Zurück")));
    var inhalt = [];
    if (!S.eindruckHilfeZu) { var eh = el("div", { "class": "hinweis hinweis-zu" }, [el("button", { "class": "hinweis-x", type: "button", "aria-label": T("Hinweis schließen"), text: "×", onclick: function () { S.eindruckHilfeZu = true; speichern(); eh.hidden = true; } }), el("p", { "class": "lead", text: T("Keine Note und kein Typ. Nur das, was du selbst gesagt hast.") })]); inhalt.push(eh); }
    var offen = FAECHER.filter(function (f) { return f.aktiv && !bearbeitet(f); });
    if (offen.length === FAECHER.filter(function (f) { return f.aktiv; }).length) inhalt.push(el("p", { "class": "klein", text: T("Noch nichts bearbeitet. Löse eine Station und bewerte sie, dann erscheint hier dein Eindruck.") }));
    FAECHER.forEach(function (f) {
      if (!f.aktiv || !bearbeitet(f)) return;
      var p = fortschritt(f);
      var bal = el("div", { "class": "mittel" });
      var gm = gesamt(f);
      bal.appendChild(el("div", { "class": "mz" }, [el("span", { text: T("Gesamteindruck") }), el("span", { "class": "mw", text: ganz(gm), role: "img", "aria-label": ganzLabel(gm) })]));
      inhalt.push(el("div", { "class": "eindruck", style: "--fc:" + f.farbe }, [el("b", { text: f.name }), el("div", { "class": "fp-zeile" }, [
        el("div", { "class": "fortschritt", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(p.gesamt), "aria-valuenow": String(p.fertig), "aria-label": T("Stationen bearbeitet") }, [
          el("div", { "class": "fuell", style: "width:" + Math.round(100 * p.fertig / Math.max(1, p.gesamt)) + "%" })
        ]),
        el("span", { "class": "fp-text", text: p.fertig + T(" von ") + p.gesamt + T(" Stationen") })
      ]), bal, el("p", { "class": "satz", text: eindrucksSatz(f) })]));
    });
    if (offen.length && offen.length < FAECHER.filter(function (f) { return f.aktiv; }).length) inhalt.push(el("p", { "class": "klein", text: T("Noch nicht bearbeitet: ") + offen.length + (offen.length === 1 ? T(" Fach.") : T(" Fächer.")) }));
    if (!S.wichtigZu) {
      var wk = el("div", { "class": "kasten hinweis-zu" });
      var wkKnopf = el("button", { "class": "hinweis-x", type: "button", "aria-label": T("Hinweis schließen"), text: "×", onclick: function () { S.wichtigZu = true; speichern(); sprechenStop(); wk.hidden = true; } });
      [wkKnopf, el("b", { text: T("Wichtig: ") }), T("Diese App ersetzt keinen Schnuppertag. Geh in eine echte Vorlesung und sprich mit Studierenden. Studienwahl fällt oft aus dem Bauch – prüfe beides, Gefühl und Fakten.")].forEach(function (c) { wk.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
      inhalt.push(wk);
    }
    inhalt.push(btn(T("Als PDF speichern"), bildSpeichern, "zweit"));
    inhalt.push(btn(T("Zurück"), zur, "gross"));
    app.appendChild(el("main", { "class": "seite" }, inhalt));
  }
  function umbruch(g, text, breite) {
    var wort = text.split(" "), zeilen = [], zeile = "";
    wort.forEach(function (w) { var t = zeile ? zeile + " " + w : w; if (g.measureText(t).width > breite && zeile) { zeilen.push(zeile); zeile = w; } else zeile = t; });
    if (zeile) zeilen.push(zeile); return zeilen;
  }
  function bildSpeichern() {
    var aktive = FAECHER.filter(function (f) { return f.aktiv && bearbeitet(f); });
    var c = document.createElement("canvas"); c.width = 1200; var g = c.getContext("2d");
    g.font = "26px Segoe UI, sans-serif";
    var bloecke = aktive.map(function (f) { return { f: f, zeilen: umbruch(g, eindrucksSatz(f), 1120) }; });
    var h = 140, grenzen = []; bloecke.forEach(function (b) { grenzen.push(h - 40); b.sw = { n: 0 }; b.zusatz = b.sw.n ? 40 : 0; b.hoehe = 60 + 40 + b.zusatz + 20 + b.zeilen.length * 36 + 30; h += b.hoehe; });
    g.font = "22px Segoe UI, sans-serif";
    var fuss = umbruch(g, T("Keine Note, keine Diagnose. ") + new Date().toLocaleDateString(LOCALE) + T(". Hinweis: KI-gestützt gebaute Übungsaufgaben, keine Garantie, künftige Änderungen möglich."), 1120);
    h += 40 + fuss.length * 30; c.height = h; g = c.getContext("2d");
    g.fillStyle = "#f6f1e7"; g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = "#1f2a44"; g.fillRect(0, 0, c.width, 90);
    g.fillStyle = "#fff"; g.font = "bold 40px Segoe UI, sans-serif"; g.fillText(T("WhatStudy · Dein Eindruck") + (S.name ? " · " + S.name : ""), 40, 60);
    var y = 140;
    bloecke.forEach(function (b) {
      g.fillStyle = b.f.farbe; g.fillRect(40, y - 36, 10, 44 + 40 + b.zusatz);
      g.fillStyle = "#222"; g.font = "bold 34px Segoe UI, sans-serif"; g.fillText(b.f.name, 66, y); y += 20;
      g.font = "26px Segoe UI, sans-serif";
      y += 40; g.fillText(T("Gesamteindruck  ") + ganz(gesamt(b.f)), 66, y);
      y += 24; b.zeilen.forEach(function (z) { y += 36; g.fillText(z, 40, y); }); y += 46;
    });
    g.font = "22px Segoe UI, sans-serif"; g.fillStyle = "#555";
    fuss.forEach(function (z, i) { g.fillText(z, 40, c.height - 14 - (fuss.length - 1 - i) * 30); });
    pdfAusgeben(c, T("WhatStudy-Eindruck") + ".pdf", grenzen);
  }

  /* ---------- Gebiete, Gewichtung, Auswertung (Entscheidungshilfe) ---------- */
  var GEBIETE = [
    ["Geistig und Soziales", ["germanistik", "philosophie", "psychologie", "sozialearbeit", "bwl", "vwl", "jura", "erziehung", "geschichte", "anglistik", "politik", "grafikdesign", "soziologie", "wirtschaftsrecht", "archaeologie", "grundschulpaedagogik", "kindheitspaedagogik", "kommunikationswissenschaft", "kunstgeschichte", "kunstpaedagogik", "medienwissenschaft", "musik", "sonderpaedagogik", "sprachwissenschaft", "theologie", "tourismus", "verwaltung", "wirtschaftspaedagogik"]],
    ["Leben", ["medizin", "sport", "gesundheit", "ernaehrung", "hebammen", "pflege", "pharmazie", "physiotherapie", "tiermedizin", "zahnmedizin"]],
    ["Natur", ["biologie", "mathematik", "physik", "chemie", "geografie", "agrar", "biochemie", "biotechnologie", "forst", "geowissenschaften"]],
    ["Technik", ["informatik", "wirtschaftsinformatik", "elektrotechnik", "maschinenbau", "bauingenieur", "architektur", "wirtschaftsingenieur", "fahrzeugtechnik", "industriedesign", "innenarchitektur", "landschaftsarchitektur", "luftraumfahrt", "mechatronik", "medieninformatik", "medientechnik", "medizintechnik", "raumplanung", "technischeinformatik", "umwelttechnik", "verfahrenstechnik", "vermessung"]]
  ];
  function gebietVon(f) { var r = ""; GEBIETE.forEach(function (g) { if (g[1].indexOf(f.id) >= 0) r = g[0]; }); return r; }
  function gew() { if (!S.gewicht) S.gewicht = { gebiet: {}, fach: {} }; if (!S.gewicht.gebiet) S.gewicht.gebiet = {}; if (S.gewicht.gebiet["Geist und Soziales"]) { S.gewicht.gebiet["Geistig und Soziales"] = S.gewicht.gebiet["Geist und Soziales"]; delete S.gewicht.gebiet["Geist und Soziales"]; } if (!S.gewicht.fach) S.gewicht.fach = {}; return S.gewicht; }
  function komma(x) { return dezimal(x, 1); }

  /* Schätzung je Fach. Lust kommt nur aus Spaß und „mehr davon“ (nie aus Lösungsquote oder Zeit, siehe E4). */
  function bewerte(f) {
    var g = gew(), gw = g.gebiet[gebietVon(f)], fw = null;   /* nur noch Gebiete gewichten */
    var karten = swipeKarten(true).filter(function (c) { return c.f.id === f.id; }), ant = swipeAnt();
    var beantw = karten.filter(function (c) { return ant[c.id] != null; }), ja = beantw.filter(function (c) { return ant[c.id] === true; }).length;
    var lSum = 0, lN = 0;
    (f.stationen || []).forEach(function (s) { var v = S.sterne[s.id]; if (v) ["spass", "mehr"].forEach(function (q) { if (v[q]) { lSum += v[q]; lN++; } }); });
    var lust = lN ? lSum / lN : null;
    var kQ = beantw.length ? ja / beantw.length : null, ck = karten.length ? 0.35 * beantw.length / karten.length : 0, cm = lust != null ? 0.6 : 0;
    var gN = gw ? (gw - 1) / 4 : 0.5, wN = fw ? (fw - 1) / 4 : null;
    var v0 = wN == null ? gN : 0.35 * gN + 0.65 * wN;
    var c = 1 - (1 - ck) * (1 - cm), e = null;
    if (kQ != null && lust != null) e = (ck * kQ + cm * ((lust - 1) / 4)) / (ck + cm); else if (kQ != null) e = kQ; else if (lust != null) e = (lust - 1) / 4;
    var s = e == null ? v0 : (1 - c) * v0 + c * e;
    var sp = 0.5 + (s - 0.5) * (0.65 + 0.35 * c);
    var info = !!(gw || fw || e != null);
    var p = info ? Math.round((0.10 + 0.80 * sp) * 100 / 5) * 5 : null;
    return { f: f, p: p, c: c, gw: gw || null, fw: fw || null, ja: ja, kn: beantw.length, kz: karten.length, lust: lust, unsicher: c < 0.3 };
  }
  function sicherheit(b) { return b.c >= 0.6 ? T("etwas höher") : b.c >= 0.3 ? "mittel" : T("gering"); }

  /* Sterne-Auswahl 1 bis 5 mit „?“ zum Zurücknehmen; setzt direkt in S.gewicht */
  function gewichtsReihe(label, hol, setze) {
    var reihe = el("div", { "class": "sterne", role: "radiogroup", "aria-label": label });
    function zeichne() {
      while (reihe.firstChild) reihe.removeChild(reihe.firstChild);
      var w = hol();
      for (var i = 1; i <= 5; i++) (function (i) {
        reihe.appendChild(el("button", { "class": "stern" + (w >= i ? " an" : ""), type: "button", role: "radio", "aria-checked": String(w === i), "aria-label": label + ": " + i + T(" von 5"), onclick: function () { setze(i); speichern(); zeichne(); }, text: w >= i ? "★" : "☆" }));
      })(i);
      reihe.appendChild(el("button", { "class": "stern frei", type: "button", "aria-label": label + T(": keine Angabe"), title: T("Keine Angabe"), onclick: function () { setze(null); speichern(); zeichne(); }, text: "?" }));
    }
    zeichne(); return reihe;
  }
  var gewZiel = null;   /* woher die Gewichtung geöffnet wurde (Ich); sonst Orbit */
  function zeigeGewichtung() {
    var zurG = gewZiel || zeigeAuswertung; gewZiel = null;
    leeren();
    app.appendChild(kopf(T("Gewichten"), function () { zurG(); }, zurG === zeigeIch ? T("Ich") : T("Orbit")));
    var teile = [
      el("p", { "class": "lead", text: T("Wie wichtig ist dir jedes Fachgebiet? Schiebe nach rechts für wichtiger. Ganz links heißt: keine Angabe.") })
    ];
    GEBIETE.forEach(function (g) {
      var fs = g[1].map(fach).filter(function (f) { return f && f.aktiv; });
      var wert = el("span", { "class": "schieber-wert", "aria-hidden": "true" });
      function zeigeWert(v) { wert.textContent = v ? "★★★★★".slice(0, v) + "☆☆☆☆☆".slice(0, 5 - v) : T("keine Angabe"); }
      var reg = el("input", { type: "range", min: "0", max: "5", step: "1", value: String(gew().gebiet[g[0]] || 0), "class": "schieber", "aria-label": g[0] + T(": Wichtigkeit von 0 (keine Angabe) bis 5") });
      zeigeWert(gew().gebiet[g[0]] || 0);
      reg.addEventListener("input", function () { var v = parseInt(reg.value, 10) || 0; zeigeWert(v); if (v) gew().gebiet[g[0]] = v; else delete gew().gebiet[g[0]]; speichern(); });
      teile.push(el("div", { "class": "gewicht-zeile gebiet-zeile" }, [
        el("div", { "class": "gz-kopf" }, [el("b", { text: g[0] }), wert]),
        reg,
        el("span", { "class": "klein", text: fs.map(function (f) { return f.name; }).join(", ") })
      ]));
    });
    teile.push(btn(zurG === zeigeIch ? T("Fertig") : T("Fertig: zum Orbit"), function () { zurG(); }, "gross"));
    app.appendChild(el("main", { "class": "seite menue" }, teile));
  }
  var IC_AUSW = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="2 3"/><g class="umlauf"><circle cx="20.5" cy="12" r="2.2" fill="currentColor"/></g></svg>';
  function auswertungKnopf() {   /* gleiche Form wie Kurzcheck und Miniexamen: runde Kanten, animiertes Symbol */
    var k = el("button", { "class": "aktion zur-auswertung", type: "button", "aria-label": T("Zur Auswertung"), onclick: zeigeAuswertung });
    k.innerHTML = IC_URKUNDE; k.appendChild(el("span", { text: T("Zur Auswertung") })); return k;
  }
  /* Urkunden-Rolle mit Stern und Band (eigene Zeichnung) */
  var IC_URKUNDE = '<svg viewBox="0 0 48 34" aria-hidden="true"><defs><linearGradient id="upap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f6efdc"/><stop offset="1" stop-color="#cdbb8e"/></linearGradient><linearGradient id="urot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5485a"/><stop offset="1" stop-color="#a11a2e"/></linearGradient><radialGradient id="ugold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".6" stop-color="#e0a82e"/><stop offset="1" stop-color="#a8741a"/></radialGradient></defs><path d="M9 6H40A3 8.5 0 0 1 40 23H9Z" fill="url(#upap)" stroke="#8f6b2c" stroke-width="1" stroke-linejoin="round"/><path d="M12 8.6H37" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="9" cy="14.5" rx="5" ry="8.5" fill="#fffdf4" stroke="#8f6b2c" stroke-width="1"/><path d="M9.79 15.25 L9.74 15.52 L9.64 15.76 L9.52 15.98 L9.36 16.15 L9.18 16.27 L8.99 16.31 L8.78 16.28 L8.57 16.16 L8.38 15.96 L8.20 15.68 L8.05 15.33 L7.94 14.91 L7.87 14.44 L7.86 13.94 L7.90 13.43 L8.00 12.92 L8.16 12.46 L8.37 12.05 L8.63 11.71 L8.93 11.47 L9.26 11.35 L9.60 11.35 L9.95 11.48 L10.28 11.74 L10.59 12.12 L10.85 12.63 L11.06 13.24 L11.21 13.92 L11.28 14.67 L11.26 15.44 L11.17 16.21 L10.99 16.94 L10.72 17.60 L10.39 18.17 L9.99 18.61 L9.55 18.91 L9.07 19.03 L8.58 18.98 L8.10 18.75 L7.64 18.34 L7.23 17.75 L6.88 17.02 L6.62 16.16 L6.44 15.20 L6.38 14.18 L6.42 13.14 L6.58 12.12 L6.84 11.16 L7.21 10.30 L7.67 9.59 L8.21 9.05 L8.80 8.71 L9.43 8.59 L10.06 8.70 L10.68 9.05 L11.26 9.62 L11.77 10.41 L12.20 11.38 L12.51 12.50 L12.71 13.73 L12.77 15.03 L12.69 16.33 L12.47 17.60 L12.11 18.78 L11.63 19.82 L11.04 20.68 L10.36 21.31 L9.63 21.68 L8.85 21.78 L8.07 21.60" fill="none" stroke="#9a7a3a" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 5.4Q25 14.5 23 23.6H29Q31 14.5 29 5.4Z" fill="url(#urot)" stroke="#7d1424" stroke-width=".7" stroke-linejoin="round"/><path d="M23.4 23.2L20.4 31.6 23.7 29.9 25.2 32.2 26.4 23.4Z" fill="url(#urot)" stroke="#7d1424" stroke-width=".7" stroke-linejoin="round"/><path d="M26.4 23.4L28.4 32.2 29.8 29.8 32.8 31.5 29.3 23.2Z" fill="url(#urot)" stroke="#7d1424" stroke-width=".7" stroke-linejoin="round"/><circle cx="26" cy="14.5" r="5.4" fill="url(#ugold)" stroke="#8a5d12" stroke-width=".8"/><path class="stern-zert" d="M26.00 9.40 L27.18 12.48 L30.47 12.65 L27.90 14.72 L28.76 17.90 L26.00 16.10 L23.24 17.90 L24.10 14.72 L21.53 12.65 L24.82 12.48Z" fill="#fff6c9" stroke="#8a5d12" stroke-width=".35" stroke-linejoin="round"/></svg>';
  var zertMeldung = null;
  function zertifikatKnopf() {
    var k = el("button", { "class": "aktion zert", type: "button", "aria-label": T("Zertifikat als PDF speichern"), onclick: zertifikatSpeichern });
    k.innerHTML = IC_URKUNDE; k.appendChild(el("span", { text: T("Zertifikat als PDF speichern") })); return k;
  }
  function auswertungMoeglich() { return FAECHER.some(function (f) { return f.aktiv && bewerte(f).p != null; }); }   /* mindestens eine Angabe: Gewichtung, Kurzcheck oder Miniexamen */
  var AUSW_HINWEIS = T("Das sind grobe Schätzungen aus deinen eigenen Angaben, keine berechneten Ergebnisse. Die Prozentzahlen sind Anhaltspunkte mit großer Unsicherheit, für Fächer ohne 1. Eindruck oder Ausprobieren sind sie besonders unsicher. Es ist keine Eignungsprüfung, kein Test und keine Beratung, und niemand kann dir daraus eine Studienentscheidung garantieren. Sprich mit Studierenden, besuche eine Vorlesung und entscheide selbst.");
  var auswWahl = null;   /* gewähltes Fach (id), bleibt beim Wechsel der Ansicht erhalten */
  function zeigeAuswertung(behalten) {
    if (behalten !== true) auswWahl = null;
    leeren(); document.body.classList.add("nacht", "mit-reiter"); rueckZiel = zeigeKarte;
    if (!S.auswertungGesehen) { S.auswertungGesehen = true; speichern(); }
    var bw = FAECHER.filter(function (f) { return f.aktiv; }).map(bewerte);
    var mitP = bw.filter(function (b) { return b.p != null; }).sort(function (a, b) { return b.p - a.p || a.f.name.localeCompare(b.f.name, LANG); });
    var ohne = bw.filter(function (b) { return b.p == null; });
    var detail = el("div", { "class": "ausw-detail", "aria-live": "polite" });
    function zeigeDetail(b, still) {
      auswWahl = b.f.id;
      Array.prototype.slice.call(document.querySelectorAll(".tipp")).forEach(function (t) { t.remove(); });   /* Tipp-Hinweis nur, solange noch nichts gewählt ist */
      while (detail.firstChild) detail.removeChild(detail.firstChild);
      function balken(anteil, label) { return el("div", { "class": "fortschritt", role: "img", "aria-label": label }, [el("div", { "class": "fuell", style: "width:" + Math.round(100 * Math.max(0, Math.min(1, anteil))) + "%" })]); }
      function sterne(m, label) { return el("span", { "class": "mw", text: ganz(m), role: "img", "aria-label": label + ": " + ganzLabel(m) }); }
      function zeile(label, inhalt) { return el("div", { "class": "mz" }, [el("span", { text: label }), inhalt]); }
      var fp = fortschritt(b.f), sk = b.c >= 0.6 ? 3 : b.c >= 0.3 ? 2 : 1;
      var zeilen = [];
      if (b.p != null) {
        zeilen.push(zeile(T("Passung"), balken(b.p / 100, T("Passung zu deinem Profil"))));
        zeilen.push(zeile(T("Sicherheit"), el("span", { "class": "mw", text: "●●●".slice(0, sk) + "○○○".slice(0, 3 - sk), role: "img", "aria-label": T("Sicherheit: ") + sicherheit(b) })));
      }
      zeilen.push(zeile(T("Gebiet wichtig"), sterne(b.gw || null, T("Gebiet ") + gebietVon(b.f))));
      if (b.kn) zeilen.push(zeile(T("1. Eindruck"), balken(b.ja / b.kn, T("1. Eindruck: Anteil „Ja, geht“"))));
      if (fp.gesamt) zeilen.push(zeile(T("Stationen"), balken(fp.fertig / fp.gesamt, T("Stationen bearbeitet"))));
      var gm = gesamt(b.f);
      if (gm != null) zeilen.push(zeile(T("Gesamteindruck"), sterne(gm, T("Gesamteindruck"))));
      var rest = [el("b", { text: b.f.name + (b.p != null ? " " + b.p + "%" : "") }),el("div", { "class": "mittel" }, zeilen)];
      if (b.p == null) rest.push(el("p", { "class": "klein", text: T("Dazu fehlen noch Angaben von dir. Gewichte das Fach oder probiere es aus.") }));
      var akt = [], fid = b.f.id;   /* Wischen / Ausprobieren direkt aus der Karte starten, solange noch nicht beendet */
      function aktion(sym, text, label, los) { var k = el("button", { "class": "detail-aktion", type: "button", style: "--fc:" + fFlaeche(b.f), "aria-label": label, onclick: los }); k.innerHTML = icSvg(sym, 22); k.appendChild(el("span", { text: text })); return k; }
      if (swipeKartenFach(fid).length && !swipeFachFertig(fid)) akt.push(aktion(IC_WISCHEN, T("1. Eindruck"), b.f.name + T(": 1. Eindruck gewinnen"), function () { rueckZiel = zeigeAuswertung; starteFachFlirt(fid); }));
      if (FLIRTS.some(function (e) { return ids(fid).indexOf(e.f) >= 0; }) && !datumFertig(fid)) akt.push(aktion(IC_PROBIEREN, T("Ausprobieren"), b.f.name + T(" ausprobieren"), function () { rueckZiel = zeigeAuswertung; starteEinzelDate(fid); }));
      if (akt.length) rest.push(el("div", { "class": "detail-aktionen" }, akt));
      detail.appendChild(el("div", { "class": "kasten eindruck", style: "border-left:8px solid " + b.f.farbe + ";--fc:" + b.f.farbe }, rest));
      if (!still && detail.scrollIntoView) detail.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    var max = mitP.length ? mitP[0].p : 0, min = mitP.length ? mitP[mitP.length - 1].p : 0;
    var anzahl = S.auswAnzahl === 10 || S.auswAnzahl === 0 ? S.auswAnzahl : 25;   /* Planeten und Wolke: beste 10, beste 25 oder alle (0) */
    var sicht = anzahl ? mitP.slice(0, anzahl) : mitP;
    var raster = el("div", { "class": "ausw-raster" });
    mitP.forEach(function (b) {
      var rel = max > min ? (b.p - min) / (max - min) : 0.5;   /* 0 bis 1: größer und kräftiger = näher an deinem Profil */
      var px = (0.92 + 0.3 * rel).toFixed(2), gross = rel >= 0.66 ? " gross" : rel >= 0.33 ? " mittel" : "";
      var k = el("button", { "class": "ausw-kachel" + gross + (b.unsicher ? " unsicher" : ""), type: "button", style: "--fc:" + b.f.farbe + ";font-size:" + px + "rem;opacity:" + (0.62 + 0.38 * rel).toFixed(2), "aria-label": b.f.name + T(", etwa ") + b.p + T(" Prozent") + (b.unsicher ? T(", unsicher") : ""), onclick: function () { zeigeDetail(b); } }, [
        el("span", { "class": "ak-name", text: b.f.name })
      ]);
      raster.appendChild(k);
    });
    var hilfeText = el("div", { "class": "hinweis hinweis-zu", id: "ausw-hilfe" }, [el("button", { "class": "hinweis-x", type: "button", "aria-label": T("Hinweis schließen"), text: "×", onclick: function () { S.hilfeZu = true; speichern(); hilfeText.hidden = true; } }), el("b", { text: T("So lesen: ") }), T("Je näher ein Planet an der Sonne kreist (bei Wolke und Kacheln: je größer ein Fach), desto näher liegt es an dem, was du angegeben hast. Gestrichelt heißt: noch unsicher. Tippe ein Fach an, dann siehst du, woraus die Schätzung entsteht.")]);
    var teile = [];
    var wolke = el("div", { "class": "ausw-wolke radial", role: "list" });
    var wolkeIch = el("span", { "class": "wolke-ich", "aria-hidden": "true", text: T("Ich") });
    wolke.appendChild(wolkeIch);
    sicht.forEach(function (b) {   /* beste Passung zuerst: sie liegt dann am nächsten am „Ich“ in der Mitte */
      var rel = max > min ? (b.p - min) / (max - min) : 0.5;
      wolke.appendChild(el("button", { "class": "wolke-wort" + (b.unsicher ? " unsicher" : ""), type: "button", role: "listitem", style: "color:" + b.f.farbe + ";font-size:" + Math.min(0.95 + 1.9 * rel, 30 / b.f.name.length).toFixed(2) + "rem;opacity:" + (0.55 + 0.45 * rel).toFixed(2), "aria-label": b.f.name + T(", etwa ") + b.p + T(" Prozent"), onclick: function () { zeigeDetail(b); } }, [
        b.f.name
      ]));
    });
    function wolkeLegen() {   /* „Ich“ in die Mitte, Fächer nach Passung spiralförmig nach außen, ohne Überlappung */
      if (!wolke.isConnected) return;
      var W = wolke.clientWidth;
      if (!W) { requestAnimationFrame(wolkeLegen); return; }
      var worte = Array.prototype.slice.call(wolke.querySelectorAll(".wolke-wort"));
      var boxen = [], GAP = 6, minY = 0, maxY = 0;
      function frei(x, y, w, h) {
        if (Math.abs(x) + w / 2 > W / 2 - 2) return false;
        for (var i = 0; i < boxen.length; i++) { var o = boxen[i]; if (Math.abs(x - o.x) < (w + o.w) / 2 + GAP && Math.abs(y - o.y) < (h + o.h) / 2 + GAP) return false; }
        return true;
      }
      var iw = wolkeIch.offsetWidth, ih = wolkeIch.offsetHeight;
      boxen.push({ x: 0, y: 0, w: iw, h: ih }); minY = -ih / 2; maxY = ih / 2;
      var plaetze = [{ e: wolkeIch, x: 0, y: 0, w: iw, h: ih }];
      worte.forEach(function (e) {
        var w = e.offsetWidth, h = e.offsetHeight, px = 0, py = 0;
        for (var t = 0; t < 6000; t += 0.25) {
          var r = 2.2 * t, x = r * Math.cos(t) * 1.25, y = r * Math.sin(t) * 0.8;
          if (frei(x, y, w, h)) { px = x; py = y; break; }
        }
        boxen.push({ x: px, y: py, w: w, h: h }); plaetze.push({ e: e, x: px, y: py, w: w, h: h });
        minY = Math.min(minY, py - h / 2); maxY = Math.max(maxY, py + h / 2);
      });
      var PAD = 10;
      wolke.style.height = Math.ceil(maxY - minY + 2 * PAD) + "px";
      var erstes = !wolke.dataset.gelegt; wolke.dataset.gelegt = "1";
      plaetze.forEach(function (p) { p.e.style.left = Math.round(W / 2 + p.x - p.w / 2) + "px"; p.e.style.top = Math.round(PAD + p.y - minY - p.h / 2) + "px"; });
      if (erstes) { try { wolkeIch.scrollIntoView({ block: "center", behavior: "instant" }); } catch (e) {} }   /* beim Öffnen der Wolke zuerst zur Mitte („Ich“) springen */
    }
    function fachSymbolSvg(f, gr, NS) {   /* Symbol in dunklem Nachtblau auf dem hellen Planeten; Textsymbole (§, Φ, Ψ, 01) als Text */
      var farbe = "#0d1122", e;
      if (f.symbolSvg) {
        e = document.createElementNS(NS, "svg"); e.setAttribute("viewBox", "0 0 24 24"); e.setAttribute("width", gr * 1.5); e.setAttribute("height", gr * 1.5);
        e.setAttribute("fill", "none"); e.setAttribute("stroke", farbe); e.setAttribute("stroke-width", "2"); e.setAttribute("stroke-linecap", "round"); e.setAttribute("stroke-linejoin", "round");
        e.innerHTML = f.symbolSvg;
      } else if (f.symbol === "✚") {
        e = document.createElementNS(NS, "svg"); e.setAttribute("viewBox", "0 0 24 24"); e.setAttribute("width", gr * 1.5); e.setAttribute("height", gr * 1.5);
        e.setAttribute("fill", "none"); e.setAttribute("stroke", farbe); e.setAttribute("stroke-width", "2"); e.setAttribute("stroke-linecap", "round"); e.setAttribute("stroke-linejoin", "round");
        e.innerHTML = '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="' + farbe + '" stroke-width="1"/>';
      } else {
        e = document.createElementNS(NS, "text"); e.textContent = f.symbol; e.setAttribute("text-anchor", "middle"); e.setAttribute("dominant-baseline", "central");
        e.style.cssText = "font-size:" + (gr * (String(f.symbol).length > 1 ? 1.0 : 1.25)).toFixed(1) + "px;font-weight:800;fill:" + farbe + ";stroke:none";
      }
      e.setAttribute("class", "psym"); return e;
    }
    function setzeSymbol(q, x, y) {
      if (q.sy.tagName === "text") { q.sy.setAttribute("x", x.toFixed(2)); q.sy.setAttribute("y", y.toFixed(2)); }
      else { var w = q.gr * 1.5; q.sy.setAttribute("x", (x - w / 2).toFixed(2)); q.sy.setAttribute("y", (y - w / 2).toFixed(2)); }
    }
    function planetenBild() {   /* Sonne = dein Profil; je näher ein Fach kreist, desto besser passt es */
      var NS = "http://www.w3.org/2000/svg", F = 1, C = 180 * F, svg = document.createElementNS(NS, "svg");   /* bei vielen Fächern größere Bahnen */
      var PAD = 0, VX = C - 238 - PAD, VY = C - 218 - PAD, VW = 476 + 2 * (C - 180) + 2 * PAD, VH = 436 + 2 * (C - 180) + 2 * PAD;
      svg.setAttribute("viewBox", VX + " " + VY + " " + VW + " " + VH); svg.setAttribute("class", "planeten"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", T("Planetensystem: je näher ein Fach an der Sonne (deinem Profil), desto besser passt es"));
      function neu(tag, at, text) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; svg.appendChild(e); return e; }
      [64, 106, 148, 176].forEach(function (r) { neu("circle", { cx: C, cy: C, r: r * F, "class": "bahn" }); });
      neu("circle", { cx: C, cy: C, r: 30, "class": "sonne" }); neu("text", { x: C, y: C + 4, "text-anchor": "middle", "class": "sonne-t" }, T("Du"));
      var gebNamen = GEBIETE.map(function (g) { return g[0]; });
      var reihe = sicht.slice().sort(function (x, y) { return gebNamen.indexOf(gebietVon(x.f)) - gebNamen.indexOf(gebietVon(y.f)) || x.f.name.localeCompare(y.f.name, LANG); });
      var nachP = sicht.slice();   /* Rang statt nur Prozentwert: gleichmäßigere Bahnen, weniger Gedränge innen */
      var pl = reihe.map(function (b, i) {
        var rel = max > min ? (b.p - min) / (max - min) : 0.5, rang = nachP.length > 1 ? 1 - nachP.indexOf(b) / (nachP.length - 1) : 0.5, relM = 0.5 * rel + 0.5 * rang;
        var r = Math.min(176, 64 + (1 - relM) * 112 + (i % 3) * 9) * F, w = -Math.PI / 2 + i * 2 * Math.PI / reihe.length + (i % 2) * 0.12;
        if (sicht.length > 25) { var k = nachP.indexOf(b); r = 44 + 160 * Math.sqrt((k + 0.5) / nachP.length); w = -Math.PI / 2 + k * 2.39996; }   /* viele Fächer: Sonnenblumenmuster, Rang = Abstand zur Sonne */
        return { b: b, rel: rel, x: C + r * Math.cos(w), y: C + r * Math.sin(w), gr: (sicht.length > 40 ? 8 + 6 * rel : sicht.length > 12 ? 11 + 8 * rel : 14 + 10 * rel), r0: r, w0: w };
      });
      (function entzerren() {   /* Planeten auseinanderschieben, bis sich keine mehr überlappen; Bahn (Abstand zur Sonne) bleibt ungefähr erhalten */
        var LUFT = 3, RMAX = 212;
        for (var it = 0; it < 400; it++) {
          var bewegt = false;
          for (var i = 0; i < pl.length; i++) for (var j = i + 1; j < pl.length; j++) {
            var a = pl[i], b2 = pl[j], dx = b2.x - a.x, dy = b2.y - a.y, d = Math.sqrt(dx * dx + dy * dy), soll = a.gr + b2.gr + LUFT;
            if (d >= soll) continue;
            if (d < 0.01) { dx = Math.cos(i + j); dy = Math.sin(i + j); d = 1; }
            var m = (soll - d) / 2 + 0.01; dx /= d; dy /= d;
            a.x -= dx * m; a.y -= dy * m; b2.x += dx * m; b2.y += dy * m; bewegt = true;
          }
          pl.forEach(function (q) {
            var dx = q.x - C, dy = q.y - C, d = Math.sqrt(dx * dx + dy * dy) || 1, z = d;
            z += (q.r0 - d) * 0.02;   /* sanft zur eigenen Bahn zurück */
            z = Math.max(30 + q.gr + LUFT, Math.min(RMAX - q.gr, z));
            if (Math.abs(z - d) > 0.001) { q.x = C + dx / d * z; q.y = C + dy / d * z; if (Math.abs(z - d) > 0.05) bewegt = true; }
          });
          if (!bewegt) break;
        }
      })();
      var kreise = pl.map(function (q) { return { x1: q.x - q.gr, y1: q.y - q.gr, x2: q.x + q.gr, y2: q.y + q.gr }; });
      kreise.push({ x1: C - 30, y1: C - 30, x2: C + 30, y2: C + 30 });
      function schnitt(a, b) { return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2); }
      pl.forEach(function (q) {   /* Kreise zuerst, Beschriftungen danach darüber */
        var g = document.createElementNS(NS, "g"); g.setAttribute("class", "planet" + (q.b.unsicher ? " unsicher" : "")); g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", q.b.f.name + T(", etwa ") + q.b.p + T(" Prozent"));
        var tr = document.createElementNS(NS, "circle"); tr.setAttribute("cx", q.x); tr.setAttribute("cy", q.y); tr.setAttribute("r", Math.max(q.gr, 15)); tr.setAttribute("fill", "transparent"); q.tr = tr; g.appendChild(tr);
        var ci = document.createElementNS(NS, "circle"); q.ci = ci; ci.setAttribute("cx", q.x); ci.setAttribute("cy", q.y); ci.setAttribute("r", q.gr); ci.setAttribute("fill", fPlanet(q.b.f)); g.appendChild(ci);
        q.sy = fachSymbolSvg(q.b.f, q.gr, NS); q.sy.setAttribute("pointer-events", "none"); g.appendChild(q.sy); setzeSymbol(q, q.x, q.y);   /* Fachsymbol statt leerem Kreis */
        g.addEventListener("click", function () { zeigeDetail(q.b); }); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); zeigeDetail(q.b); } });
        svg.appendChild(g);
      });
      var gelegt = [], MAXLABEL = sicht.length <= 10 ? 10 : 8;
      pl.slice().sort(function (a, b) { return b.rel - a.rel; }).slice(0, MAXLABEL).forEach(function (q) {   /* nur die passendsten beschriften, alle übrigen stehen in der Liste darunter */
        var pn = (q.b.f.kurzname || q.b.f.name), w = Math.max(pn.length * 8.2, 46), h = 20, y0 = q.y - 11;
        var kand = [];
        [4, 18, 34, 52].forEach(function (d) {   /* Abstand zum Planeten wächst, falls es eng wird; weiter weg wird nicht beschriftet */
          var a = q.gr + d;
          kand.push({ x1: q.x + a, y1: y0, anker: "start", tx: q.x + a });
          kand.push({ x1: q.x - a - w, y1: y0, anker: "end", tx: q.x - a });
          kand.push({ x1: q.x - w / 2, y1: q.y + a, anker: "middle", tx: q.x });
          kand.push({ x1: q.x - w / 2, y1: q.y - a - h, anker: "middle", tx: q.x });
          kand.push({ x1: q.x + a * 0.7, y1: q.y + a * 0.7, anker: "start", tx: q.x + a * 0.7 });
          kand.push({ x1: q.x + a * 0.7, y1: q.y - a * 0.7 - h, anker: "start", tx: q.x + a * 0.7 });
          kand.push({ x1: q.x - a * 0.7 - w, y1: q.y + a * 0.7, anker: "end", tx: q.x - a * 0.7 });
          kand.push({ x1: q.x - a * 0.7 - w, y1: q.y - a * 0.7 - h, anker: "end", tx: q.x - a * 0.7 });
        });
        var wahl = null, besser = null, bestN = 1e9;
        kand.forEach(function (k) {
          k.x2 = k.x1 + w; k.y2 = k.y1 + h;
          var innen = k.x1 >= VX + 2 && k.x2 <= VX + VW - 2 && k.y1 >= VY + 2 && k.y2 <= VY + VH - 2;
          var n = kreise.filter(function (c, m) { return pl[m] !== q && schnitt(k, c); }).length + gelegt.filter(function (o) { return schnitt(k, o); }).length;
          if (innen && n === 0 && !wahl) wahl = k;
          if (innen && n < bestN) { bestN = n; besser = k; }
        });
        if (!wahl) return;   /* kein freier Platz nahe am Planeten: ohne Beschriftung, Name steht in der Liste und im Detail */
        gelegt.push(wahl);
        var t = neu("text", { x: wahl.tx, y: wahl.y1 + 11, "text-anchor": wahl.anker, "class": "plabel" });
        var t1 = document.createElementNS(NS, "tspan"); t1.setAttribute("x", wahl.tx); t1.textContent = pn; t.appendChild(t1);
        var t2 = t1;
        t.addEventListener("click", function () { zeigeDetail(q.b); });
        q.t = t; q.t1 = t1; q.t2 = t2; q.dx = wahl.tx - q.x; q.dy = wahl.y1 + 11 - q.y; q.anker = wahl.anker; q.lw = w;
      });
      /* langsame Umlaufbewegung (starr, damit die Beschriftungen nicht aufeinander laufen); Text bleibt aufrecht und im Bild */
      var stillgelegt = window.matchMedia && window.matchMedia(T("(prefers-reduced-motion: reduce)")).matches;
      if (!stillgelegt) {
        var t0 = null, UMLAUF = 240000;   /* ms pro Umdrehung */
        (function schritt(ts) {
          if (!svg.isConnected && t0 !== null) return;
          if (t0 === null) t0 = ts;
          var a = ((ts - t0) / UMLAUF) * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a);
          pl.forEach(function (q) {
            var rx = q.x - C, ry = q.y - C, x = C + rx * ca - ry * sa, y = C + rx * sa + ry * ca;
            q.ci.setAttribute("cx", x.toFixed(2)); q.ci.setAttribute("cy", y.toFixed(2)); setzeSymbol(q, x, y); q.tr.setAttribute("cx", x.toFixed(2)); q.tr.setAttribute("cy", y.toFixed(2));
            if (!q.t) return;
            var tx = x + q.dx, lo = q.anker === "start" ? 0 : q.anker === "end" ? q.lw : q.lw / 2, hi = q.lw - lo;
            tx = Math.max(VX + 2 + lo, Math.min(VX + VW - 2 - hi, tx));
            q.t.setAttribute("x", tx.toFixed(2)); q.t.setAttribute("y", Math.max(VY + 12, Math.min(VY + VH - 4, y + q.dy)).toFixed(2));
            q.t1.setAttribute("x", tx.toFixed(2)); q.t2.setAttribute("x", tx.toFixed(2));
          });
          requestAnimationFrame(schritt);
        })(performance.now());
      }
      return el("div", { "class": "planeten-box" }, [svg, schliessHinweis("orbitTipp", T("Tippe einen Planeten an, dann siehst du unten die Details. Beschriftet sind die passendsten Fächer."), "tipp tipp-nacht")]);
    }
    var ansicht = S.auswAnsicht === "wolke" ? "wolke" : S.auswAnsicht === "kacheln" ? "kacheln" : "planeten";   /* Standard: Planeten */
    function symSvg(art) {   /* kleine Symbole statt Namen: Planeten, Wolke, Liste */
      var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("width", "22"); svg.setAttribute("height", "22"); svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("fill", "none"); svg.setAttribute("stroke", "currentColor"); svg.setAttribute("stroke-width", "1.8"); svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("stroke-linejoin", "round");
      var d = { planeten: ["circle:12,12,1.7", "ellipse:12,12,3.2,9.3", "ellipse:12,12,9.3,3.2", "circle:12,2.9,1.4", "circle:21.1,12,1.4"], wolke: ["path:M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4.2 4.2 0 0 1 .5 8.5z"], kacheln: ["path:M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"] }[art] || [];
      d.forEach(function (x) { var k = x.indexOf(":"), t = x.slice(0, k), v = x.slice(k + 1), e = document.createElementNS(NS, t); if (t === "circle") { var c = v.split(","); e.setAttribute("cx", c[0]); e.setAttribute("cy", c[1]); e.setAttribute("r", c[2]); if (c[2] < 3) { e.setAttribute("fill", "currentColor"); e.setAttribute("stroke", "none"); } else e.setAttribute("stroke-width", "1.5"); } else if (t === "ellipse") { var q = v.split(","); e.setAttribute("cx", q[0]); e.setAttribute("cy", q[1]); e.setAttribute("rx", q[2]); e.setAttribute("ry", q[3]); e.setAttribute("stroke-width", "1.5"); } else e.setAttribute("d", v); svg.appendChild(e); });
      return svg;
    }
    function umschalter() {
      return el("div", { "class": "ansicht-schalter", role: "group", "aria-label": T("Ansicht") }, [["planeten", T("Planeten")], ["wolke", T("Wolke")], ["kacheln", T("Liste")]].map(function (x) {
        var b = el("button", { type: "button", "class": "knopf zweit" + (ansicht === x[0] ? " aktiv" : ""), "aria-pressed": String(ansicht === x[0]), "aria-label": x[1], title: x[1], onclick: function () { S.auswAnsicht = x[0]; speichern(); zeigeAuswertung(true); } });
        b.appendChild(symSvg(x[0])); return b;
      }));
    }
    function anzahlSchalter() {
      return el("div", { "class": "ansicht-schalter anzahl-schalter", role: "group", "aria-label": T("Anzahl der Fächer") }, [[10, T("Beste 10"), "10"], [25, T("Beste 25"), "25"], [0, T("Alle"), T("Alle")]].map(function (x) {
        return el("button", { type: "button", "class": "knopf zweit" + (anzahl === x[0] ? " aktiv" : ""), "aria-pressed": String(anzahl === x[0]), "aria-label": x[1], title: x[1], text: x[2], onclick: function () { S.auswAnzahl = x[0]; speichern(); zeigeAuswertung(true); } });
      }));
    }
    var wolkeBox = el("div", { "class": "wolke-box" }, [wolke, schliessHinweis("orbitTipp", T("Tippe ein Fach an, dann siehst du unten die Details. Je näher am „Ich“ und je größer die Schrift, desto besser passt es zu dir."), "tipp tipp-nacht")]);
    var aktiveF = FAECHER.filter(function (f) { return f.aktiv; });
    var himmel = el("div", { "class": "himmel" }, [el("div", { "class": "h-kopf" }, [el("h1", { text: T("Dein Orbit") }), el("span", { "class": "h-stand", text: aktiveF.filter(erlebt).length + T(" von ") + aktiveF.length + T(" erlebt") })])]);
    if (mitP.length) { var zeile = el("div", { "class": "schalter-zeile" }, [umschalter()]); if (ansicht !== "kacheln" && mitP.length > 10) zeile.appendChild(anzahlSchalter()); himmel.appendChild(zeile); if (ansicht === "planeten") himmel.appendChild(planetenBild()); }
    else himmel.appendChild(el("p", { "class": "lead", text: T("Noch ist nichts zu sehen. Wische durch ein Fach, probiere eines aus oder gewichte die Fachgebiete.") }));
    if (mitP.length && ansicht === "wolke") teile.push(wolkeBox);
    if (mitP.length && ansicht === "kacheln") teile.push(raster);
    teile.push(detail);
    if (mitP.length && ansicht === "wolke") { requestAnimationFrame(wolkeLegen); var wrz = null; window.addEventListener("resize", function () { if (!wolke.isConnected) return; clearTimeout(wrz); wrz = setTimeout(wolkeLegen, 120); }); }
    var vorher = auswWahl && bw.filter(function (b) { return b.f.id === auswWahl; })[0];
    if (vorher) zeigeDetail(vorher, true);
    if (mitP.length) {
      teile.push(el("div", { "class": "abschnitt", text: T("AM NÄCHSTEN") }));
      mitP.slice(0, 3).forEach(function (b) {
        var sk = b.c >= 0.6 ? 3 : b.c >= 0.3 ? 2 : 1;
        teile.push(el("button", { "class": "rang", type: "button", style: "--fc:" + b.f.farbe, "aria-label": b.f.name + T(", etwa ") + b.p + T(" Prozent, Sicherheit ") + sicherheit(b), onclick: function () { zeigeDetail(b); } }, [
          el("i"), el("span", {}, [el("b", { text: b.f.name }), el("span", { "class": "r-bal" }, [el("span", { style: "width:" + b.p + "%" })])]),
          el("span", { "class": "r-zahl" }, [el("b", { text: b.p + (LANG === "en" ? "%" : " %") }), el("span", { "class": "sich", text: "●●●".slice(0, sk) + "○○○".slice(0, 3 - sk) })])
        ]));
      });
    }
    if (!S.hilfeZu) teile.push(hilfeText);
    if (!Object.keys(gew().gebiet).length) teile.push(btn(T("Fachgebiete gewichten"), zeigeGewichtung, "gross"));   /* nur bis zur ersten Gewichtung; danach nur noch im Profil-Menü */
    if (mitP.length) { teile.push(zertifikatKnopf()); zertMeldung = el("p", { "class": "speicher-meldung", role: "status", "aria-live": "polite" }); teile.push(zertMeldung); }
    teile.push(el("details", { "class": "kasten hinweis-mehr" }, [
      el("summary", {}, [el("span", {}, [el("b", { text: T("Wichtig: ") }), T("Nur grobe Schätzungen, keine Beratung.")]), el("span", { "class": "mehr-link" }, [el("span", { "class": "ml-zu", text: T("Mehr lesen") }), el("span", { "class": "ml-auf", text: T("Weniger") }), el("i", { "aria-hidden": "true" })])]),
      el("p", { text: AUSW_HINWEIS + T(" Das Zertifikat trägt den vollständigen Haftungsausschluss.") })
    ]));
    app.appendChild(el("main", { "class": "seite menue orbit" }, [himmel, el("div", { "class": "zug" }, teile)]));
    app.appendChild(reiter("orbit"));
  }

  /* ---------- Zertifikat (Bild) mit Ergebnis und Haftungsausschluss ---------- */
  var HAFTUNG = T("Haftungsausschluss: Dieses Zertifikat bestätigt nur, dass die genannte Person die WhatStudy-App genutzt hat. Die Prozentwerte sind grobe Schätzungen allein aus den eigenen Angaben der Person (Gewichtung, 1. Eindruck, Ausprobieren). Sie sind keine berechneten oder wissenschaftlich geprüften Ergebnisse, keine Eignungsfeststellung, kein Test und keine Studien- oder Berufsberatung. Für Fächer ohne 1. Eindruck oder Ausprobieren sind sie besonders unsicher. Die Übungsaufgaben wurden KI-gestützt gebaut, sind keine Garantie und können künftig angepasst werden. Aus dem Zertifikat lassen sich keine Ansprüche, Zusagen oder Haftung für eine Studien- oder Berufsentscheidung ableiten; der Herausgeber übernimmt dafür keine Gewähr. Informiere dich zusätzlich bei Hochschulen, Studierenden und der Studienberatung.");
  function zertifikatSpeichern() {
    var bw = FAECHER.filter(function (f) { return f.aktiv; }).map(bewerte);
    var mitP = bw.filter(function (b) { return b.p != null; }).sort(function (a, b) { return b.p - a.p || a.f.name.localeCompare(b.f.name, LANG); });
    var ohne = bw.filter(function (b) { return b.p == null; });
    var pt = punktzahl(), stufe = STUFEN[stufeVon(pt)][1];
    var ZMAX = 10, alleP = mitP.length; mitP = mitP.filter(function (b, i, l) { return l.findIndex(function (x) { return x.f.id === b.f.id || x.f.name === b.f.name; }) === i; }).slice(0, ZMAX);   /* nur die passendsten Fächer, sonst wird das PDF bei vielen Fächern viel zu lang */
    var c = document.createElement("canvas"); c.width = 1200; var g = c.getContext("2d");
    g.font = "22px Segoe UI, sans-serif";
    var hz = umbruch(g, HAFTUNG, 1080), oz = [];
    if (alleP > ZMAX) oz.push(T("Aufgeführt sind die ") + ZMAX + T(" am besten passenden von ") + alleP + T(" Fächern mit Auswertung."));
    if (ohne.length) oz.push(T("Ohne Angaben noch offen: ") + ohne.length + T(" Fächer."));
    var h = 330 + mitP.length * 54 + 20 + oz.length * 30 + 50 + hz.length * 29 + 90;
    c.height = h; g = c.getContext("2d");
    g.fillStyle = "#fbf7ee"; g.fillRect(0, 0, c.width, h);
    g.strokeStyle = "#c58b1b"; g.lineWidth = 8; g.strokeRect(24, 24, c.width - 48, h - 48);
    g.strokeStyle = "#1f2a44"; g.lineWidth = 2; g.strokeRect(40, 40, c.width - 80, h - 80);
    g.textAlign = "center"; g.fillStyle = "#1f2a44";
    g.font = "bold 54px Georgia, serif"; g.fillText(T("Zertifikat"), 600, 125);
    g.font = "26px Segoe UI, sans-serif"; g.fillText(T("WhatStudy · Entscheidungshilfe"), 600, 168);
    g.font = "24px Segoe UI, sans-serif"; g.fillStyle = "#4b5368"; g.fillText(T("hat die Studienorientierung absolviert:"), 600, 215);
    g.font = "bold 44px Georgia, serif"; g.fillStyle = "#1c2233"; g.fillText(S.name || T("Teilnehmer/in"), 600, 270);
    g.font = "20px Segoe UI, sans-serif"; g.fillStyle = "#4b5368";
    g.fillText(new Date().toLocaleDateString(LOCALE) + " · " + pt + T(" Punkte · Stufe „") + stufe + "“" + (aktivTest ? T(" · Testprofil (simuliert)") : ""), 600, 305);
    g.textAlign = "left"; var y = 350;
    mitP.forEach(function (b) {
      g.fillStyle = "#1c2233"; var fs = 26; g.font = "bold " + fs + "px Segoe UI, sans-serif";
      while (fs > 16 && g.measureText(b.f.name).width > 310) { fs--; g.font = "bold " + fs + "px Segoe UI, sans-serif"; }   /* lange Fachnamen verkleinern statt unter den Balken laufen */
      g.fillText(b.f.name, 90, y);
      var x0 = 420, bw2 = 390; g.fillStyle = "#e7ecf6"; g.fillRect(x0, y - 24, bw2, 28);
      g.fillStyle = b.f.farbe; g.globalAlpha = b.unsicher ? 0.55 : 1; g.fillRect(x0, y - 24, bw2 * b.p / 100, 28); g.globalAlpha = 1;
      g.fillStyle = "#1c2233"; g.font = "24px Segoe UI, sans-serif"; g.fillText((b.unsicher ? T("ca. ") : T("etwa ")) + b.p + (LANG === "en" ? "%" : " %") + (b.unsicher ? (LANG === "en" ? " (uncertain)" : " (unsicher)") : ""), x0 + bw2 + 16, y);
      y += 54;
    });
    if (!mitP.length) { g.fillStyle = "#4b5368"; g.font = "24px Segoe UI, sans-serif"; g.fillText(T("Noch keine Angaben für eine Auswertung."), 90, y); y += 54; }
    y += 10; g.fillStyle = "#4b5368"; g.font = "22px Segoe UI, sans-serif";
    oz.forEach(function (z) { g.fillText(z, 60, y); y += 30; });
    y += 30; g.strokeStyle = "#d9d2c2"; g.lineWidth = 2; g.beginPath(); g.moveTo(60, y - 18); g.lineTo(1140, y - 18); g.stroke();
    g.fillStyle = "#4b5368"; g.font = "22px Segoe UI, sans-serif";
    hz.forEach(function (z) { g.fillText(z, 60, y + 8); y += 29; });
    pdfAusgeben(c, T("WhatStudy-Zertifikat") + (S.name ? "-" + S.name : "") + ".pdf", null, function (text, ok) {
      if (!zertMeldung || !document.body.contains(zertMeldung)) return;
      zertMeldung.textContent = (ok ? "✔ " : "✖ ") + text; zertMeldung.className = "speicher-meldung " + (ok ? "ok" : "fehler");
      try { zertMeldung.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
    });
  }

  /* ---------- Belohnungssystem: Punkte, Stufen, Abzeichen (aus dem Spielstand abgeleitet, nie doppelt gezählt) ---------- */
  var STUFEN = [[0, T("Neugierig")], [30, T("Gast im Hörsaal")], [80, T("Erstsemester")], [160, T("Fortgeschritten")], [300, T("Studienkenner")], [500, T("Campus-Profi")]];
  function punkteAufstellung() {
    var stationen = 0, bewertet = 0, infos = 0, karten = 0, faecherKurz = 0, gewichtet = 0, p = [];
    FAECHER.filter(function (f) { return f.aktiv; }).forEach(function (f) {
      (f.stationen || []).forEach(function (s) { if (S.erledigt[s.id]) stationen++; if (S.sterne[s.id] && Object.keys(S.sterne[s.id]).length) bewertet++; });
      var ids = seitenIds(f); for (var k in ids) if (S.erledigt[ids[k]]) infos++;
      if (swipeFachFertig(f.id)) faecherKurz++;
      if (gew().fach[f.id]) gewichtet++;
    });
    var ant = swipeAnt(); for (var c in ant) if (ant[c] != null) karten++;
    var gg = Object.keys(gew().gebiet).length;
    p.push([T("Stationen abgestempelt"), stationen, 10], [T("Stationen bewertet"), bewertet, 2], [T("Infoseiten gelesen"), infos, 2], [T("Wischkarten"), karten, 1], [T("Fächer durchgewischt"), faecherKurz, 5], [T("Gebiete gewichtet"), gg, 1], [T("Orbit angesehen"), S.auswertungGesehen ? 1 : 0, 5]);
    return p;
  }
  function punktzahl() { return punkteAufstellung().reduce(function (a, x) { return a + x[1] * x[2]; }, 0); }
  function stufeVon(pt) { var i = 0; STUFEN.forEach(function (s, k) { if (pt >= s[0]) i = k; }); return i; }
  function abzeichen() {
    var aktive = FAECHER.filter(function (f) { return f.aktiv; }), ant = swipeAnt();
    var erlebt = aktive.filter(function (f) { return swipeKartenFach(f.id).some(function (c) { return ant[c.id] != null; }) || (f.stationen || []).some(function (s) { return S.erledigt[s.id]; }); }).length;
    var bew = 0; aktive.forEach(function (f) { (f.stationen || []).forEach(function (s) { if (S.sterne[s.id]) bew++; }); });
    return [
      [T("Erster Wisch"), T("Eine Karte beantwortet."), Object.keys(ant).some(function (k) { return ant[k] != null; })],
      [T("Erste Probe"), T("Eine Station abgestempelt."), aktive.some(function (f) { return (f.stationen || []).some(function (s) { return S.erledigt[s.id]; }); })],
      [T("Ehrlich bewertet"), T("Drei Stationen mit Sternen bewertet."), bew >= 3],
      [T("Drei Fächer erlebt"), T("In drei Fächern etwas ausprobiert."), erlebt >= 3],
      [T("Gebiet erkundet"), T("In einem Gebiet jedes Fach durchgewischt."), GEBIETE.some(function (g) { var fs = g[1].map(fach).filter(function (f) { return f && f.aktiv; }); return fs.length && fs.every(function (f) { return swipeFachFertig(f.id); }); })],
      [T("Durchhalter"), T("Alle fünf Stationen eines Fachs geschafft."), aktive.some(function (f) { return f.stationen && f.stationen.length && f.stationen.every(function (s) { return S.erledigt[s.id]; }); })],
      [T("Alles gewichtet"), T("Alle vier Fachgebiete gewichtet."), GEBIETE.every(function (g) { return gew().gebiet[g[0]]; })],
      [T("Entscheidungshilfe"), T("Deinen Orbit angesehen."), !!S.auswertungGesehen]
    ];
  }
  var lastPunkte = null;
  function punkteMelden() {
    var p = punktzahl();
    if (lastPunkte != null && p > lastPunkte) toast("+" + (p - lastPunkte) + T(" Punkte") + (stufeVon(p) > stufeVon(lastPunkte) ? T(" · neue Stufe: ") + STUFEN[stufeVon(p)][1] + "!" : ""));
    lastPunkte = p;
  }
  function toast(text) {
    var t = document.getElementById("toast"); if (!t) { t = el("div", { id: "toast", role: "status", "aria-live": "polite" }); document.body.appendChild(t); }
    t.textContent = "⭐ " + text; t.classList.add("zu"); void t.offsetWidth; t.classList.remove("zu");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.add("zu"); }, 2600);
  }
  function zeigePunkte() {
    leeren();
    var zur = rueckZiel || zeigeKarte;
    app.appendChild(kopf(T("Deine Punkte"), zur, T("Zurück")));
    var pt = punktzahl(), i = stufeVon(pt), nxt = STUFEN[i + 1];
    var anteil = nxt ? (pt - STUFEN[i][0]) / (nxt[0] - STUFEN[i][0]) : 1;
    var ab = abzeichen(), erreicht = ab.filter(function (a) { return a[2]; }).length;
    var tab = el("table", { "class": "tabelle" }, [el("thead", {}, [el("tr", {}, [T("Was"), T("Anzahl"), T("Punkte")].map(function (h) { return el("th", { text: h }); }))])]);
    var body = el("tbody"); punkteAufstellung().forEach(function (x) { body.appendChild(el("tr", {}, [el("th", { text: x[0] }), el("td", { text: String(x[1]) }), el("td", { text: String(x[1] * x[2]) })])); }); tab.appendChild(body);
    var liste = el("div", { "class": "abzeichen" });
    ab.forEach(function (a) { liste.appendChild(el("div", { "class": "abz" + (a[2] ? " da" : "") }, [el("span", { "class": "abz-sym", "aria-hidden": "true", text: a[2] ? "★" : "☆" }), el("span", {}, [el("b", { text: a[0] }), el("span", { "class": "klein", text: " " + a[1] + (a[2] ? "" : T(" (noch offen)")) })])])); });
    app.appendChild(el("main", { "class": "seite menue" }, [
      el("div", { "class": "punkte-kopf" }, [el("div", { "class": "punkte-zahl", text: pt + T(" Punkte") }), el("div", { "class": "punkte-stufe", text: T("Stufe ") + (i + 1) + ": " + STUFEN[i][1] })]),
      el("div", { "class": "balken", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(Math.round(anteil * 100)) }, [el("div", { style: "width:" + Math.round(anteil * 100) + "%" })]),
      el("p", { "class": "klein", text: nxt ? T("Noch ", "punkte") + (nxt[0] - pt) + T(" Punkte bis „") + nxt[1] + "“." : T("Höchste Stufe erreicht.") }),
      el("h3", { text: T("Abzeichen (") + erreicht + T(" von ") + ab.length + ")" }), liste,
      el("h3", { text: T("Woher die Punkte kommen") }), el("div", { "class": "weit" }, [tab]),
      el("p", { "class": "klein", text: T("Punkte gibt es fürs Ausprobieren und Nachdenken, nicht für richtige Antworten und nicht für bestimmte Fächer. Sie sagen nichts über Eignung.") }),
      btn(T("Zurück"), zur, "gross")
    ]));
  }

  /* ---------- Testmodus (Profil-Menü): simulierte Beispielprofile ---------- */
  function streu(w, schluessel) {   /* Testprofile: je Station und Frage um −1, 0 oder +1 abweichen (fest aus dem Namen berechnet), damit die Bewertungen nicht gleichförmig sind */
    var h = 7; for (var i = 0; i < schluessel.length; i++) h = (h * 31 + schluessel.charCodeAt(i)) % 9973;
    return Math.max(1, Math.min(5, w + (h % 3) - 1));
  }
  function baueProfil(p) {
    var n = neuS(); n.name = p.name; n.stimme = S.stimme;
    var gebiete = {}; for (var gk in p.gebiet) gebiete[gk] = p.gebiet[gk];
    var fw = {}; for (var fk in p.fach) fw[fk] = p.fach[fk];
    n.gewicht = { gebiet: gebiete, fach: fw };
    FAECHER.filter(function (f) { return f.aktiv; }).forEach(function (f) {
      var kk = p.kurz[f.id];
      if (kk != null) { var ks = swipeKarten(true).filter(function (c) { return c.f.id === f.id; }), jaN = Math.round(kk * ks.length); ks.forEach(function (c, i) { n.swipe.antw[c.id] = i < jaN; }); }
      var m = p.mini[f.id];
      if (m && f.stationen) f.stationen.slice(0, Math.min(f.stationen.length, 2 + ((p.id + f.id).split("").reduce(function (a, c) { return a + c.charCodeAt(0); }, 0) % 4))).forEach(function (st) { n.erledigt[st.id] = true; n.sterne[st.id] = { spass: streu(m[0], p.id + st.id + "a"), mehr: streu(m[1], p.id + st.id + "b"), zaeh: streu(m[2], p.id + st.id + "c"), arbeit: streu(m[3], p.id + st.id + "d") }; });
    });
    return n;
  }
  function testBand() {
    var b = document.getElementById("testband");
    if (!aktivTest) { if (b) b.remove(); document.body.classList.remove("mit-testband"); return; }
    if (!b) { b = el("div", { id: "testband", role: "status" }); document.body.appendChild(b); }
    while (b.firstChild) b.removeChild(b.firstChild);
    b.appendChild(el("span", { text: T("Testmodus: Profil „") + aktivTest.name + T("“ (simuliert)") }));
    b.appendChild(el("button", { type: "button", "class": "tb-knopf", text: T("Beenden"), onclick: testBeenden }));
    document.body.classList.add("mit-testband");
    function mass() { if (b.isConnected) document.documentElement.style.setProperty("--tb", b.offsetHeight + "px"); }   /* Höhe des Testbands (mit Geräterand unten) für Reiter, Toast und „Weiter“ */
    mass(); setTimeout(mass, 300); if (!testBand.horcht) { testBand.horcht = true; window.addEventListener("resize", function () { var t = document.getElementById("testband"); if (t) document.documentElement.style.setProperty("--tb", t.offsetHeight + "px"); }); }
  }
  function testStarten(p) {
    aktivTest = { id: p.id, name: p.name }; S = baueProfil(p); lastPunkte = null; speichern(); lastPunkte = punktzahl(); testBand(); zeigeKarte();
  }
  function testBeenden() {
    aktivTest = null; try { localStorage.removeItem(KEY_TEST); } catch (e) {}
    S = neuS(); laden(); lastPunkte = punktzahl(); testBand();
    if (S.name || Object.keys(S.erledigt).length) zeigeKarte(); else zeigeStart();
  }
  function zeigeTestmodus() {
    var alt = document.getElementById("dlg"); if (alt) alt.remove();
    var dlg;
    var teile = [el("div", { "class": "dlg-kopf" }, [el("button", { "class": "zurueck", type: "button", "aria-label": T("Zurück"), onclick: function () { dlg.remove(); }, text: "←" }), el("h2", { text: T("Testmodus") })]),
      el("p", { "class": "klein", text: T("Wähle ein simuliertes Beispielprofil. Dein eigener Spielstand bleibt unberührt und kommt zurück, sobald du den Testmodus beendest.") })];
    window.TESTPROFILE.forEach(function (p) {
      teile.push(el("button", { "class": "knopf zweit profil-wahl", type: "button", onclick: function () { dlg.remove(); testStarten(p); } }, [el("b", { text: p.name + (aktivTest && aktivTest.id === p.id ? " ✔" : "") }), el("span", { "class": "klein", text: " " + T(p.text) })]));
    });
    if (aktivTest) teile.push(btn(T("Testmodus beenden"), function () { dlg.remove(); testBeenden(); }, "gross"));
    teile.push(btn(T("Schließen"), function () { dlg.remove(); }, aktivTest ? "zweit" : "gross"));
    dlg = el("div", { id: "dlg", "class": "dialog", role: "dialog", "aria-modal": "true" }, [el("div", { "class": "dialog-box" }, teile)]);
    document.body.appendChild(dlg);
  }

  /* ---------- Start ---------- */
  if (testModus) { try { localStorage.removeItem(KEY_TEST); } catch (e) {} }
  laden();
  /* ---------- Verlauf der Seitenwechsel (Android-Zurück / Browser-Zurück) ----------
     Jede Seite ist eine Funktion; die Hüllen unten merken sich Aufruf + Zustand. Gleiche Gruppe oben im Stapel = ersetzen
     (z. B. nächste Wischkarte), Seite schon weiter unten = dorthin zurückgehen, Hauptreiter setzen den Stapel neu. */
  var NAV = [], navReplay = false, navTiefe = 0, NAV_CAP = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.App;
  function navSnap() { return { rz: rueckZiel, gz: gewZiel, sz: startZiel, sf: SW_FACH, sl: SW_LABEL, sc: SW_CUR, fl: Object.assign({}, FL) }; }
  function navHerstellen(x) { rueckZiel = x.rz; gewZiel = x.gz; startZiel = x.sz; SW_FACH = x.sf; SW_LABEL = x.sl; SW_CUR = x.sc; Object.assign(FL, x.fl); }
  /* Adresse je Seite für die Reichweitenmessung (Web: veroeffentlichen.py, App: js/zaehlung.js) */
  function webPfad(e) {
    try {
      var g = e.g, a = e.a || [];
      if (g === "zeigeHoersaal") return "/app/fach/" + a[0];
      if (g === "schritt") return "/app/fach/" + a[0].id + "/" + a[1].id;
      if (g === "zeigeKarte") return "/app/karte";
      if (g === "zeigeAuswertung") return "/app/orbit";
      if (g === "wischen") return "/app/wischen";
      return "/app/" + g.replace(/^zeige/, "").toLowerCase();
    } catch (x) { return "/app/"; }
  }
  function navMerken(e) {
    var k = -1; NAV.forEach(function (x, j) { if (k < 0 && x.g === e.g) k = j; });
    if (e.tab) NAV = e.g === "zeigeKarte" ? [] : [{ g: "zeigeKarte", fn: zeigeKarte, a: [], s: navSnap(), tab: true }];
    else if (k >= 0) NAV.length = k;
    NAV.push(e);
    if (!NAV_CAP && window.history && history.pushState) { try { history.pushState({ n: NAV.length }, "", webPfad(e)); } catch (x) {} }
    else if (NAV_CAP && window.appZaehlung) { try { window.appZaehlung(webPfad(e)); } catch (x) {} }
  }
  function navHuelle(name, fn, gruppe, tab) {
    return function () {
      if (navReplay || navTiefe > 0) { navTiefe++; try { return fn.apply(this, arguments); } finally { navTiefe--; } }
      var e = { g: gruppe || name, fn: fn, a: Array.prototype.slice.call(arguments), s: navSnap(), tab: !!tab };
      navMerken(e);
      navTiefe++; try { return fn.apply(this, arguments); } finally { navTiefe--; }
    };
  }
  zeigeStart = navHuelle("zeigeStart", zeigeStart); zeigeEinstellungen = navHuelle("zeigeEinstellungen", zeigeEinstellungen);
  zeigeKarte = navHuelle("zeigeKarte", zeigeKarte, null, true); zeigeAuswertung = navHuelle("zeigeAuswertung", zeigeAuswertung, null, true); zeigeIch = navHuelle("zeigeIch", zeigeIch, null, true);
  zeigeHoersaal = navHuelle("zeigeHoersaal", zeigeHoersaal); zeigeInfo = navHuelle("zeigeInfo", zeigeInfo);
  zeigeSchritt = navHuelle("zeigeSchritt", zeigeSchritt, "schritt"); zeigeRueckblick = navHuelle("zeigeRueckblick", zeigeRueckblick, "schritt");
  zeigeFlirtKarte = navHuelle("zeigeFlirtKarte", zeigeFlirtKarte, "wischen"); zeigeSwipeKarte = navHuelle("zeigeSwipeKarte", zeigeSwipeKarte, "wischen"); zeigeFachFlirtErgebnis = navHuelle("zeigeFachFlirtErgebnis", zeigeFachFlirtErgebnis, "wischen");
  zeigeEindruck = navHuelle("zeigeEindruck", zeigeEindruck); zeigeGewichtung = navHuelle("zeigeGewichtung", zeigeGewichtung); zeigePunkte = navHuelle("zeigePunkte", zeigePunkte);
  /* eine Ebene zurück; true = etwas wurde geschlossen/zurückgegangen */
  function zurueckGehen(ausBrowser) {
    if (window.Onboarding && window.Onboarding.zurueck()) return true;
    var dlg = document.getElementById("dlg"); if (dlg) { dlg.remove(); return true; }
    if (NAV.length > 1) {
      NAV.pop(); var e = NAV[NAV.length - 1];
      navReplay = true; try { navHerstellen(e.s); e.fn.apply(null, e.a); } finally { navReplay = false; }
      return true;
    }
    if (!ausBrowser) beendenFrage();
    return false;
  }
  if (NAV_CAP && NAV_CAP.addListener) { try { NAV_CAP.addListener("backButton", function () { zurueckGehen(false); }); } catch (e) {} }
  else window.addEventListener("popstate", function () { zurueckGehen(true); });
  window.zurueckGehen = zurueckGehen;

  window.__probe = { zeigeStart: zeigeStart, zeigeKarte: zeigeKarte, zeigeHoersaal: zeigeHoersaal,
    starte: function (id, i, fid) { var f = fach(fid || "jura"); var st = f.stationen.filter(function (x) { return x.id === id; })[0]; zeigeSchritt(f, st, i || 0); },
    rueckblick: function (id, fid) { var f = fach(fid || "jura"); zeigeRueckblick(f, f.stationen.filter(function (x) { return x.id === id; })[0]); },
    alleGesehen: function () { var a = swipeAnt(); swipeKarten(true).forEach(function (c) { a[c.id] = a[c.id] != null ? a[c.id] : 1; }); speichern(); },   /* nur für Tests */
    eindruck: zeigeEindruck, FL: FL, info: function (a, fid) { zeigeInfo(fach(fid || "jura"), a); } };
  if (testModus) { try { localStorage.removeItem(KEY); localStorage.removeItem(KEY_TEST); } catch (e) {} aktivTest = null; }
  Object.defineProperty(window.__probe, "S", { get: function () { return S; } });
  window.__probe.auswertung = zeigeAuswertung; window.__probe.ich = zeigeIch; window.__probe.punkte = zeigePunkte; window.__probe.testmodus = zeigeTestmodus;
  window.__probe.berechne = function () { return FAECHER.filter(function (f) { return f.aktiv; }).map(function (f) { var b = bewerte(f); return { id: f.id, p: b.p, c: b.c }; }); };
  window.__probe.speichern = speichern; window.__probe.punktzahl = function () { return punktzahl(); };
  lastPunkte = punktzahl();
  testBand();
  stimmeStart();
  var direktFach = null;
  try { var dq = new URLSearchParams(location.search).get("fach"); var df = dq && fach(dq); if (df && df.aktiv) direktFach = df.id; } catch (e) {}
  if (direktFach && !testModus) { zeigeKarte(); zeigeHoersaal(direktFach); }
  else {
  var hatVerlauf = !!(S.name || S.eingerichtet || (!testModus && Object.keys(S.erledigt).length));
  if (hatVerlauf) { if (window.Onboarding && !window.Onboarding.gesehen()) window.Onboarding.alsGesehen(); zeigeKarte(); }
  else if (window.Onboarding) window.Onboarding.willkommen(zeigeStart); else zeigeStart();
  }
  if ("serviceWorker" in navigator && !window.Capacitor && location.protocol.indexOf("http") === 0 && !testModus) navigator.serviceWorker.register("sw.js").catch(function () {});
})();
