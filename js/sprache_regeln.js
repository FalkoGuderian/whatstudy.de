/* Regeln, welche Zeichenketten der Fachdaten übersetzt werden. Läuft im Browser (window.SPRACHE_REGELN) und in Node (module.exports). */
(function (root) {
  var NICHT = { id: 1, typ: 1, farbe: 1, symbol: 1, symbolSvg: 1, fill: 1, stroke: 1, "stroke-width": 1, "stroke-linecap": 1, "stroke-dasharray": 1,
    x: 1, y: 1, x1: 1, x2: 1, y1: 1, y2: 1, f: 1, tag: 1, d: 1, viewBox: 1, width: 1, height: 1, rx: 1, ry: 1, cx: 1, cy: 1, r: 1,
    "font-size": 1, "text-anchor": 1, loesung: 1, rolle: 0, h: 1 };
  function uebersetzbar(s, k) {
    if (typeof s !== "string" || NICHT[k]) return false;
    if (!/[A-Za-zÄÖÜäöüß]{2}/.test(s)) return false;     /* Zahlen, Zeichen, Kürzel ohne Wort bleiben */
    if (/^#[0-9a-fA-F]{3,8}$/.test(s)) return false;
    return true;
  }
  var api = { uebersetzbar: uebersetzbar, NICHT: NICHT };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.SPRACHE_REGELN = api;
})(typeof window !== "undefined" ? window : this);
