const V = "whatstudy-web-218cd2fcfe";
const DATEIEN = ["./", "index.html", "style.css", "js/daten.js", "js/daten2.js", "js/daten3.js", "js/daten4.js", "js/daten5.js", "js/daten6.js", "js/daten7.js", "js/daten8.js", "js/daten9.js", "js/karten.js", "js/stimme_fach.js", "js/daten10.js", "js/daten11.js", "js/daten12.js", "js/daten13.js", "js/daten14.js", "js/daten99.js", "js/symbole.js", "js/karten_studium.js", "js/sprache_regeln.js", "js/i18n_en.js", "js/stimme_fach_en.js", "js/sprache.js", "js/rechtliches.js", "js/feedback.js", "js/profile.js", "js/onboarding.js", "js/app.js", "js/jspdf.umd.min.js", "schrift/bricolage.woff2", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  if (e.request.mode === "navigate") { e.respondWith(fetch(e.request).catch(() => caches.match("index.html"))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
