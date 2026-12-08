/* Motif dan PitaPola Wynstelle, versi tanpa React. Warna lewat token CSS agar ikut tema. */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var SPARK = "M24 4C25.6 17.2 30.8 22.4 44 24C30.8 25.6 25.6 30.8 24 44C22.4 30.8 17.2 25.6 4 24C17.2 22.4 22.4 17.2 24 4Z";
  function el(tag, attrs) { var n = document.createElementNS(NS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }
  function v(name) { return "var(--" + name + ")"; }
  function petal(x1, y1, x2, y2, fill, bulge) {
    var r = (Math.hypot(x2 - x1, y2 - y1) * (bulge || 0.72)).toFixed(2);
    return el("path", { fill: fill, d: "M" + x1 + " " + y1 + "A" + r + " " + r + " 0 0 1 " + x2 + " " + y2 + "A" + r + " " + r + " 0 0 1 " + x1 + " " + y1 + "Z" });
  }
  function shapes(nama, a, b, bg) {
    switch (nama) {
      case "kuadran": return [el("path", { fill: a, d: "M0 48V0A48 48 0 0 1 48 48Z" })];
      case "separuh": return [el("path", { fill: a, d: "M0 48A24 24 0 0 1 48 48Z" }), el("circle", { fill: b, cx: 24, cy: 48, r: 9 })];
      case "bulat": return [el("circle", { fill: a, cx: 24, cy: 24, r: 11 })];
      case "cincin": return [el("path", { fill: a, "fill-rule": "evenodd", d: "M24 9a15 15 0 1 1 0 30a15 15 0 1 1 0-30Zm0 9a6 6 0 1 0 0 12a6 6 0 1 0 0-12Z" }), el("circle", { fill: b, cx: 24, cy: 24, r: 3 })];
      case "empat-bulat": return [[14, 14, a], [34, 14, b], [14, 34, b], [34, 34, a]].map(function (p) { return el("circle", { cx: p[0], cy: p[1], r: 9.5, fill: p[2] }); });
      case "bintang": return [el("path", { fill: a, d: SPARK })];
      case "bingkai": return [el("path", { fill: a, "fill-rule": "evenodd", d: "M7 7H41V41H7ZM16 16V32H32V16Z" })];
      case "jendela": return [el("rect", { fill: a, x: 6, y: 6, width: 36, height: 36 }), el("path", { fill: b, d: SPARK, transform: "translate(10.8 10.8) scale(0.55)" })];
      case "segitiga": return [el("path", { fill: a, d: "M0 0H48L0 48Z" })];
      case "garis-tiga": return [el("rect", { fill: a, x: 7, y: 10, width: 34, height: 6.5 }), el("rect", { fill: b, x: 7, y: 20.75, width: 34, height: 6.5 }), el("rect", { fill: a, x: 7, y: 31.5, width: 34, height: 6.5 })];
      case "daun": return [petal(4, 44, 44, 4, a, 0.75)];
      case "kincir": return [petal(24, 24, 5, 5, a), petal(24, 24, 43, 5, b), petal(24, 24, 43, 43, a), petal(24, 24, 5, 43, b)];
      case "naik": return [el("rect", { fill: a, x: 6, y: 6, width: 36, height: 36 }), el("path", { fill: b, d: "M24 12L33 22H27.5V36H20.5V22H15Z" })];
      case "bulan": return [el("circle", { fill: a, cx: 24, cy: 24, r: 18 }), el("circle", { fill: bg, cx: 33, cy: 15, r: 14 })];
      default: return [];
    }
  }
  var NAMA = ["kuadran", "separuh", "bulat", "cincin", "empat-bulat", "bintang", "bingkai", "jendela", "segitiga", "garis-tiga", "daun", "kincir", "naik", "bulan"];
  var PASANGAN = { "kertas": ["samudra", "teluk", "bata-tua", "kunyit", "buih"], "kertas-2": ["samudra", "teluk", "bata-tua"], "samudra": ["kunyit", "buih", "kertas", "bata"], "teluk": ["kertas", "kunyit", "buih"], "buih": ["samudra", "teluk", "bata-tua"], "bata": ["kertas", "kunyit", "samudra"], "kunyit": ["samudra", "bata-tua", "kertas"] };
  var BOBOT = { ramai: [["kertas", 30], ["samudra", 18], ["teluk", 15], ["buih", 13], ["bata", 11], ["kunyit", 9], ["kertas-2", 4]], tenang: [["kertas", 62], ["kertas-2", 12], ["buih", 8], ["teluk", 6], ["samudra", 5], ["bata", 4], ["kunyit", 3]] };
  function acak(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
  function pilih(r, arr) { return arr[Math.floor(r() * arr.length)]; }

  function motif(node) {
    var d = node.dataset, ukuran = d.ukuran || 48, bg = v(d.latar || "kertas");
    var svg = el("svg", { "class": "motif", viewBox: "0 0 48 48", width: ukuran, height: ukuran, "aria-hidden": "true", focusable: "false" });
    if (d.latar) svg.appendChild(el("rect", { width: 48, height: 48, fill: bg }));
    var g = el("g", { transform: "rotate(" + (d.putar || 0) + " 24 24)" });
    shapes(d.motif, v(d.warna || "samudra"), v(d.warna2 || d.warna || "bata"), bg).forEach(function (s) { g.appendChild(s); });
    svg.appendChild(g); node.replaceWith(svg);
  }

  function pita(node) {
    var d = node.dataset, kolom = +d.kolom || 12, baris = +d.baris || 2, nada = d.nada || "ramai", r = acak(+d.benih || 7);
    var kantong = []; BOBOT[nada].forEach(function (p) { for (var i = 0; i < p[1]; i++) kantong.push(p[0]); });
    var grid = {}, svg = el("svg", { viewBox: "0 0 " + kolom * 48 + " " + baris * 48, width: kolom * 48, height: baris * 48, "aria-hidden": "true", focusable: "false", preserveAspectRatio: "xMinYMid slice" });
    for (var y = 0; y < baris; y++) for (var x = 0; x < kolom; x++) {
      var g; for (var t = 0; t < 40; t++) { g = pilih(r, kantong); if (g !== grid[(y - 1) + "," + x] && g !== grid[y + "," + (x - 1)]) break; }
      grid[y + "," + x] = g;
      var tinta = PASANGAN[g], a = pilih(r, tinta), b = pilih(r, tinta.filter(function (c) { return c !== a; }));
      var m = pilih(r, NAMA), putar = pilih(r, [0, 90, 180, 270]); if (m === "naik") putar = 0;
      var kosong = nada === "tenang" && r() < 0.35;
      var gx = (r() - 0.5) * 1.2, gy = (r() - 0.5) * 1.2, miring = (r() - 0.5) * 2.4;
      var tile = el("g", { transform: "translate(" + (x * 48 + gx).toFixed(2) + " " + (y * 48 + gy).toFixed(2) + ") rotate(" + miring.toFixed(2) + " 24 24)" });
      tile.appendChild(el("rect", { width: 48, height: 48, fill: v(g) }));
      if (!kosong) { var inner = el("g", { transform: "rotate(" + putar + " 24 24)" }); shapes(m, v(a), v(b), v(g)).forEach(function (s) { inner.appendChild(s); }); tile.appendChild(inner); }
      svg.appendChild(tile);
    }
    node.appendChild(svg);
  }

  document.querySelectorAll("[data-motif]").forEach(motif);
  document.querySelectorAll("[data-pita]").forEach(pita);
})();
