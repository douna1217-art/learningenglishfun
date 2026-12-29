  /* ---------- lesson pictures of level g1-23 ---------- */
  // a row of word cards; "_" = an empty yellow box (something is missing). o.fs, o.c {i: kind}, o.all: colour every part
  function kin67(t) { return t === "," ? "comma" : t === "and" ? "conj" : em64(t) ? "tell" : "item"; }
  function lay67(W, fs) { var ws = W.map(function (t) { return wsz66([t === "_" ? "," : t], fs)[0]; }), x = -(ws.reduce(function (a, b) { return a + b; }, 0) + 8 * (W.length - 1)) / 2; return ws.map(function (w) { var c = x + w / 2; x += w + 8; return { x: c, w: w }; }); }
  function gap67(fs) { var w = fs * 0.95; return R30(-w / 2, -fs * 0.8, w, fs * 1.6, 9, "#FFF3B0", "#E08A00", 5); }
  function sen67(y, W, o) { o = o || {}; var fs = o.fs || 40, L = lay67(W, fs); return W.map(function (t, i) { return gAt(300 + L[i].x, y, 1, t === "_" ? gap67(fs) : crd66(t, fs, (o.c || {})[i] || (o.all && !(o.not && o.not[i]) ? kin67(t) : "plain"))); }).join(""); }
  // names under the parts [[i, text, kind]]
  function nam67(y, W, fs, N) { var L = lay67(W, fs); return N.map(function (n) { var c = PR64[n[2]], x = 300 + L[n[0]].x, w = L[n[0]].w; return pop59('<path d="M' + (x - w / 2 + 4) + " " + y + " h" + (w - 8) + '"' + s19(c[0], 6) + "/>" + tt9(n[1], x, y + 30, 24, c[2], 800)); }).join(""); }
  // friends on the beach around the blanket
  function pic67(h, o) { o = o || {}; var q = { face: o.face || "" }; return bch67(gAt(496, 250, 0.95, umb67()) + blk67(306, 298, 1) + mia64(60, 300, 1.05, q) + ben64(124, 300, 1.05, q) + gma64(500, 304, 1.05, q) + (o.nomo ? "" : mo64(564, 312, 0.76)) + (h || ""), o); }
  function bub67(x, y, k, h, d) { return gAt(x, y, k, '<path d="M-14 38 L' + (d || 0) + ' 66 L16 38Z" fill="#fff"' + s19(K19, 5) + "/>" + R30(-54, -58, 108, 102, 26, "#fff", K19, 5) + '<path d="M-10 40 H12"' + s19("#fff", 8) + "/>" + gAt(0, 34, 1, h)); }
  function cov67() { return bkt67({ no: 1 }) + '<path d="M-52 -70 Q-26 -100 0 -92 Q28 -102 52 -70 L58 -34 L36 -46 L20 -28 L0 -46 L-20 -28 L-36 -46 L-58 -34Z" fill="#fff"' + s19("#1F6B2A", 5) + '/><path d="M-36 -84 L-42 -44 M0 -90 V-46 M36 -84 L42 -44 M-53 -62 Q0 -84 53 -62" fill="none"' + s19("#4DB36A", 8) + "/>"; }
  // Bolt with a bucket: the hand holds the handle
  function arm67(d, y) { return '<path d="' + d + '"' + s19("#1E5F63", 15) + ' fill="none"/><path d="' + d + '"' + s19("#4DB0AE", 8) + ' fill="none"/>'; }
  function bba67(x, y, k, h, br) { return gAt(x, y, k, gAt(52, 0, 0.62, h) + np23(prof(0, 0, 1)) + (br ? gAt(-40, -18, 0.62, fod67("bread")) + '<circle cx="-34" cy="-30" r="8" fill="#4DB0AE"' + s19("#1E5F63", 4) + "/>" : "") + arm67("M22 -48 Q46 -44 52 -62") + '<circle cx="52" cy="-62" r="8" fill="#4DB0AE"' + s19("#1E5F63", 4) + "/>"); }
  // Bolt pours the sea water out, to the left
  function por67(x, y, k) { return '<g transform="translate(' + x + " " + y + ") scale(" + -k + " " + k + ')">' + np23(prof(0, 0, 1)) + '<g transform="translate(112 -62) rotate(100) scale(.62) translate(0 72)">' + bkt67({ no: 1, emp: 1 }) + "</g>" + arm67("M22 -48 Q40 -40 66 -52") + '<circle cx="66" cy="-52" r="8" fill="#4DB0AE"' + s19("#1E5F63", 4) + "/></g>"; }
  function han67(x, y, c, d) { return '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + c + '"' + s19(d, 3.4) + "/>"; }
  // a table on the stage; the hat floats upside down over it (h = [x, y]) and the things fall out; it is gone before the question, only the things are left to count
  function tbl67(L, n, u, h) { return shw66(R30(24, 206, 552, 16, 5, "#8A5628", "#3A2010", 5) + L.slice(0, n).map(function (f, i) { var t = i === n - 1 && u != null ? u : 1; return gAt(150 + i * 150, 96 + 108 * t * t, 0.5 + 0.9 * t, fod67(f)); }).join("") + (h ? '<g transform="translate(' + h[0] + " " + h[1] + ') rotate(180) scale(1.15)">' + magicHat(0, 0, 1) + "</g>" : "")); }
  /* the comic page: three animals; n = lines drawn between them (0, 1, 2) */
  function cmc67(n, o) {
    o = o || {}; var X = n === 0 ? [236, 300, 364] : n === 1 ? [112, 370, 452] : [112, 300, 488], C = ["#FFE1A8", "#CDEBFF", "#D9F3C9"];
    function ani(i) { return gAt(X[i], 214, i === 2 ? 1.2 : 1.12, i === 2 ? dck62({}) : sit46(i ? "dog" : "cat", { face: n < 2 && !(i === 0 && n) ? "o" : "" })); }
    var P = n === 0 ? [[24, 552, "#FFE1A8"]] : n === 1 ? [[24, 178, C[0]], [212, 364, C[1]]] : [[24, 178, C[0]], [212, 178, C[1]], [400, 176, C[2]]];
    return R30(0, 0, 600, 330, 0, "#F4F6FA") + P.map(function (p) { return R30(p[0], 22, p[1], 208, 6, p[2], K19, 7); }).join("") + (n === 0 ? '<g class="shiver">' + ani(0) + ani(1) + ani(2) + "</g>" : ani(0) + ani(1) + ani(2)) + (o.h || "");
  }
  /* the magic show */
  function mgc67(h, y) { return shw66(gAt(110, 300, 1.35, np23(moM(0, 0, 1))) + (y === false ? "" : gAt(300, 316 - (y || 0), 1.5, magicHat(0, 0, 1))) + (h || "")); }
  /* the laboratory: a table with two glasses of water */
  function gls67(o) { o = o || {}; return '<path d="M-50 -112 L-42 0 H42 L50 -112" fill="#fff"' + s19("#5B6B86", 6) + '/><path d="M-47 -84 L-41 -4 H41 L47 -84Z" fill="' + (o.w || "#CDEEFF") + '"/>' + R30(-30, -66, 60, 48, 3, "#fff", "#5B6B86", 3) + (o.m || ""); }
  function lab67(h) { return R30(0, 0, 600, 330, 0, "#D7E3F7") + R30(30, 26, 150, 84, 8, "#23407F", "#141C44", 6) + '<path d="M50 60 q14 -20 28 0 t28 0 t28 0 t26 0" fill="none"' + s19("#8FD8FF", 5) + "/>" + [0, 1, 2].map(function (i) { return gAt(440 + i * 50, 104, 1, '<path d="M-7 -46 V-26 L-19 0 H19 L7 -26 V-46Z" fill="' + ["#FF9BB3", "#FFD84D", "#8FD8B0"][i] + '"' + s19(K19, 4) + "/>"); }).join("") + R30(400, 106, 180, 10, 3, "#8A5628", "#5A3410", 4) + R30(0, 270, 600, 60, 0, "#B98A5A", "#5A3410", 5) + (h || ""); }
  function wvy67(c) { return '<path d="M-20 -42 q7 -12 13 0 t13 0 t13 0" fill="none"' + s19(c, 7) + "/>"; }
  // the two tests: a the crayon, b the felt pen; st 0 before, 1 in the water
  function two67(st) { return gAt(180, 276, 1.2, gls67({ m: wvy67("#E5324E") })) + gAt(420, 276, 1.2, st ? gls67({ w: "#8DB4F5" }) : gls67({ m: wvy67("#2F6FD6") })) + gAt(180, 116, 1, cry67()) + gAt(420, 116, 1, mrk67()); }
  // blue fingers of Mo
  function fng67(h) { return R30(0, 0, 600, 330, 0, "#FFE3A3") + gAt(300, 318, 2.7, np23(mo(0, 0, 1))) + [[-1], [1]].map(function (p) { var s = p[0]; return gAt(300 + s * 152, 226, 1, '<path d="M' + -s * 74 + " 26 Q" + -s * 30 + ' 34 0 10"' + s19("#5A6478", 38) + ' fill="none"/><path d="M' + -s * 74 + " 26 Q" + -s * 30 + ' 34 0 10"' + s19("#AEB8C8", 27) + ' fill="none"/><circle r="31" fill="#AEB8C8"' + s19("#5A6478", 6) + "/>" + [[-26, -30], [0, -40], [26, -30]].map(function (q) { return '<path d="M' + q[0] * 0.6 + " " + q[1] * 0.45 + " L" + q[0] + " " + q[1] + '"' + s19("#5A6478", 27) + '/><path d="M' + q[0] * 0.6 + " " + q[1] * 0.45 + " L" + q[0] + " " + q[1] + '"' + s19("#AEB8C8", 17) + '/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" fill="#2F6FD6"' + s19("#163E86", 4) + "/>"; }).join("")); }).join("") + (h || ""); }
  function kit67(c) { return '<path d="M0 -88 L66 0 L0 100 L-66 0Z" fill="' + c[0] + '"/><path d="M-66 0 L0 -88 L66 0Z" fill="' + c[0] + '"/><path d="M-66 0 H66 L46 32 H-46Z" fill="' + c[1] + '"/><path d="M-46 32 H46 L0 100Z" fill="' + c[2] + '"/><path d="M0 -88 L66 0 L0 100 L-66 0Z M-66 0 H66 M-46 32 H46" fill="none"' + s19(K19, 6) + '/><path d="M0 100 q-26 24 0 46 q22 20 -4 42" fill="none"' + s19(K19, 5) + "/>"; }
  function bal67(c) { return '<circle r="46" fill="' + c[0] + '"/><path d="M-15 -43.500 A46 46 0 0 1 15 -43.500 L15 43.500 A46 46 0 0 1 -15 43.500Z" fill="' + c[1] + '"/><path d="M15 -43.500 A46 46 0 0 1 15 43.500Z" fill="' + c[2] + '"/><circle r="46" fill="none"' + s19(K19, 6) + '/><path d="M-15 -43 V43 M15 -43 V43"' + s19(K19, 5) + "/>"; }
  // Dino at the sports day: v = the action that runs now; "knot" = all at once
  function spo67(v) { return bch67(v === "swim" ? "" : v === "jump" ? gAt(330, 304, 1.5, dno67("jump")) : v === "knot" ? gAt(300, 304, 1.5, '<g class="shiver"><g transform="rotate(-62 0 -40)">' + din51({ L: [-52, -84], R: [54, -18], face: "o", leg: 1 }) + "</g></g>") + gAt(220, 210, 1, '<path d="M0 0 l12 12 M14 -14 l4 14"' + s19("#E08A00", 6) + "/>") : v ? gAt(260, 304, 1.5, dno67(v)) : gAt(150, 304, 1.4, dno67("")), { f: v === "swim" ? gAt(430, 196, 1.45, dno67("swim")) : "" }); }
  /* ---------- the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38 tmap39 tmap40 tmap44 tmap45 tmap47 tmap48 tmap50 tmap51 tmap54 tmap58 tmap59 tmap62 tmap63 tmap64 tmap65" id="poster"></div>'); pst67(); }
  function pst67() {
    var I = function (t) { return L64(t, "item"); }, C = L64(",", "comma") + " ", A = " " + L64("and", "conj") + " ";
    function row(n, k, q, r, e) { return '<div class="prow r61 r65" id="pr_' + n + '" style="border-color:' + PR64[k][0] + ';background:#fff"><span class="q65" style="color:' + PR64[k][2] + '">' + q + "</span><span>" + r + '</span><span class="e65">' + e + "</span></div>"; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-66 -146 132 152">' + kill19(bkt67({})) + "</svg>COMMA MAP</div>" +
      row(1, "comma", "A " + L64("comma", "comma"), "keeps the things in a list apart", I("jelly") + C + I("fish")) +
      row(2, "item", "Three things", I("A") + C + I("B") + C + A.slice(1) + I("C"), I("jelly") + C + I("fish") + C + A.slice(1) + I("bread")) +
      row(3, "conj", "Only two things", I("A") + A + I("B") + ": no comma", I("jelly") + A + I("bread")) +
      row(4, "verb", "Actions and colors", "can be a list, too", I("run") + C + I("jump") + C + A.slice(1) + I("swim"));
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(bch67(gAt(300, 300, 1.75, bkt67({ f: "o" })) + gAt(116, 312, 1.35, np23(prof(0, 0, 1))) + gAt(486, 312, 1.35, person17("Mia", { face: "o" })))) + "</svg>"; }
  MUS46.sea67 = [[523, 0, 659, 0, 784, 0, 0, 659, 698, 0, 880, 0, 784, 0, 0, 0, 659, 0, 784, 0, 1047, 0, 0, 880, 784, 0, 659, 0, 587, 0, 0, 0], [131, 196, 175, 196, 131, 220, 196, 147], 150, "triangle"];
  MUS46.fil67 = [[659, 0, 587, 659, 0, 523, 0, 440, 587, 0, 523, 587, 0, 494, 0, 392, 523, 587, 659, 0, 784, 0, 659, 0, 587, 0, 494, 0, 523, 0, 0, 0], [110, 165, 147, 98, 131, 165, 98, 131], 110, "square"];
  MUS46.mag67 = [[440, 0, 523, 0, 659, 0, 622, 0, 659, 0, 523, 0, 440, 0, 0, 0, 494, 0, 587, 0, 698, 0, 659, 0, 587, 0, 494, 0, 440, 0, 0, 0], [110, 165, 110, 165, 123, 165, 104, 110], 140, "sine"];
  MUS46.spo67 = [[784, 0, 784, 784, 1047, 0, 784, 0, 880, 0, 880, 880, 1047, 0, 0, 0, 698, 0, 698, 698, 880, 0, 698, 0, 784, 988, 1047, 0, 1047, 0, 0, 0], [131, 131, 175, 175, 147, 147, 196, 131], 115, "square"];
  MUS46.eve67 = [[659, 0, 0, 0, 784, 0, 0, 0, 880, 0, 784, 0, 659, 0, 0, 0, 587, 0, 0, 0, 659, 0, 0, 0, 523, 0, 0, 0, 0, 0, 0, 0], [131, 196, 175, 131, 147, 196, 131, 98], 190, "sine"];
