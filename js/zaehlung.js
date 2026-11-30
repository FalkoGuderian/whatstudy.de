/* Reichweitenmessung nur in der Android-App (Capacitor). Cloudflare Web Analytics, Site whatstudy.de.
   Die App läuft unter dem Hostnamen whatstudy.de (capacitor.config.json: server.hostname), damit das Beacon sie der Site
   zuordnet. Aufrufe der App tragen den Pfad-Präfix /android/, die Webseite benutzt /app/ (siehe veroeffentlichen.py).
   Im Browser, im Testmodus (?test=1) und ohne Capacitor passiert hier nichts. Keine Cookies, nichts im Speicher des Geräts. */
(function () {
  "use strict";
  var C = window.Capacitor;
  var nativ = C && (C.isNativePlatform ? C.isNativePlatform() : C.getPlatform && C.getPlatform() !== "web");
  if (!nativ || /[?&]test=1/.test(location.search)) return;
  var TOKEN = "1223af20e5304c40a3e29fd59fcd5bc5";
  try {
    /* relative Pfade (stimme/, js/) müssen nach dem Adresswechsel weiter von der Wurzel laden */
    var b = document.createElement("base"); b.href = "/"; document.head.insertBefore(b, document.head.firstChild);
    history.replaceState(null, "", "/android/");
    var s = document.createElement("script");
    s.defer = true; s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: TOKEN, spa: true }));
    document.head.appendChild(s);
  } catch (e) { return; }
  /* wird von app.js bei jedem Seitenwechsel aufgerufen; pfad kommt als /app/... */
  window.appZaehlung = function (pfad) {
    try { history.pushState(null, "", String(pfad).replace(/^\/app\//, "/android/")); } catch (e) {}
  };
})();
