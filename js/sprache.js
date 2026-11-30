/* Sprache (Deutsch/Englisch). Läuft nach den Fachdaten und vor app.js.
   - window.LANG = "de" | "en": gespeicherte Wahl (whatstudy_lang), sonst Gerätesprache (Deutsch nur bei deutschem Gerät), ?lang=de|en überschreibt.
   - window.T(text): Oberflächentext (Deutsch bleibt, Englisch aus I18N_EN.app).
   - Fachdaten (FAECHER, KARTEN, KARTEN_STUDIUM, FRAGEN_RUECKBLICK, KI_HINWEIS, LINKS) werden bei Englisch einmal beim Laden übersetzt (I18N_EN.daten), Schlüssel und Ids bleiben deutsch.
   - Spielstand und Ids sind sprachunabhängig, ein Wechsel verliert nichts. */
(function () {
  var L = "de";
  try {
    var g = localStorage.getItem("whatstudy_lang");
    if (g === "de" || g === "en") L = g; else L = /^de\b/i.test(navigator.language || "") ? "de" : "en";
  } catch (e) { L = /^de\b/i.test(navigator.language || "") ? "de" : "en"; }
  var q = /[?&]lang=(de|en)/.exec(location.search); if (q) L = q[1];
  if (L === "en" && !window.I18N_EN) L = "de";
  window.LANG = L;
  try { document.documentElement.lang = L; } catch (e2) {}
  var D = window.I18N_EN || { daten: {}, app: {} };

  window.T = function (s, ctx) {   /* ctx: nur nötig, wenn derselbe deutsche Bruchteil an zwei Stellen verschieden übersetzt werden muss (Schlüssel "Text|ctx") */
    if (L !== "en") return s;
    var v = ctx ? D.app[s + "|" + ctx] : undefined;
    if (v === undefined) v = D.app[s];
    return v === undefined ? s : v;
  };
  /* Sprache wechseln: merken und neu laden */
  window.spracheWechseln = function (neu) {
    try { localStorage.setItem("whatstudy_lang", neu); } catch (e) {}
    location.reload();
  };
  window.dezimal = function (zahl, stellen) {   /* 1,5 (de) / 1.5 (en) */
    var t = stellen == null ? String(zahl) : Number(zahl).toFixed(stellen);
    return L === "en" ? t : t.replace(".", ",");
  };
  window.LOCALE = L === "en" ? "en-GB" : "de-DE";

  if (L !== "en") return;
  var R = window.SPRACHE_REGELN, dd = D.daten;
  function ueb(o, k) {
    if (typeof o === "string") return R.uebersetzbar(o, k) && dd[o] !== undefined ? dd[o] : o;
    if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) o[i] = ueb(o[i], k); return o; }
    if (o && typeof o === "object") { for (var kk in o) if (Object.prototype.hasOwnProperty.call(o, kk)) o[kk] = ueb(o[kk], kk); return o; }
    return o;
  }
  (window.FAECHER || []).forEach(function (f) { ueb(f, ""); });
  ueb(window.KARTEN, "karte"); ueb(window.KARTEN_STUDIUM, "studium");
  ueb(window.FRAGEN_RUECKBLICK, "rueckblick");
  if (window.KI_HINWEIS) window.KI_HINWEIS = ueb(window.KI_HINWEIS, "ki");
  if (window.LINKS) window.LINKS.forEach(function (l) { l[0] = ueb(l[0], "link"); });
})();
