  /* ===================== Who Drums in the Kitchen?: art of the four games, prefix 79 (needs fox.js 78, farm.js 76, act.js 72, art73.js, art75.js) ===================== */
  var XF75 = [104, 300, 496];
  var EM79 = { dish: "🍽️", peach: "🍑", brush: "🖌️", cup: "☕", glass: "🥛", box: "📦", fox: "🦊", bus: "🚌" };
  function b79(w) { return EM79[w] ? w : w === "cups" ? "cup" : w.slice(0, -2); }
  function m79(w) { return !EM79[w]; }
  function n79(w) { return EM79[w] || w === "cups" ? 1 : 2; }
  // the drum of the little fox: a spoon on a pan; the beats are 420 ms apart, like in the lesson
  SFX.tin78 = SFX.tin78 || function () { bz(740, 0, 0.16, "triangle", 0.34); bz(1870, 0, 0.09, "sine", 0.16); bz(210, 0, 0.05, "square", 0.12); };
  SFX.bkt79 = function () { bz(196, 0, 0.2, "sine", 0.7); bz(318, 0, 0.09, "triangle", 0.3); bz(120, 0, 0.12, "triangle", 0.4); };
  SFX.toot79 = function () { [0, 0.26].forEach(function (d) { bz(740, d, 0.18, "triangle", 0.16); bz(932, d, 0.18, "triangle", 0.14); }); };
  SFX.chu79 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 1300, 0.09, 0.22); };
  SFX.bus79 = function () { bz(392, 0, 0.22, "sawtooth", 0.1); bz(494, 0, 0.22, "sawtooth", 0.09); };
  var BT79 = 420;
  /* one or more than one: always three, every one as big as the single one; feet at (0, 0) */
  var G79 = { dish: 60, brush: 48, glass: 46, box: 74, peach: 48, cup: 60, fox: 62 }, K79 = { dish: 0.94, brush: 1.2, glass: 1.24, box: 0.74, peach: 1.2, cup: 0.98, fox: 0.86, bus: 0.6 };
  function std79() { return '<path d="M-17 1 L-9 -9 H9 L17 1Z" fill="#B97A3E"' + s19(K19, 3) + "/>"; }
  function grp79(w, o) {
    var b = b79(w), n = m79(w) ? 3 : 1, s = "", j, q, z; o = o || {};
    if (b === "bus") return n === 1 ? thg78("bus") : gAt(-20, -76, 1, thg78("bus", { c: "#FF7A9C" })) + gAt(26, -38, 1, thg78("bus", { c: "#58C36A" })) + gAt(-12, 0, 1, thg78("bus"));
    for (j = 0; j < n; j++) { q = {}; for (z in o) q[z] = o[z]; q.off = j * 0.13; if (b === "fox") q.who = n > 1 ? j : o.who || 0; if (b === "brush" && o.k === 2) q.c = ["#E5324E", "#FFC93C", "#2F7FD9"][j]; s += gAt((j - (n - 1) / 2) * G79[b], j % 2 ? -5 : 0, 1, b === "dish" && !o.bare ? std79() + gAt(0, -5, 1, thg78(b, q)) : thg78(b, q)); }
    return s;
  }
  function kg79(w) { return K79[b79(w)]; }
  function wd79(w) { return b79(w) + (m79(w) ? (b79(w) === "cup" ? "s" : "es") : ""); }
  // the word, only after a right pick
  function tag79(w, x, y, k) { var W = Math.max(90, wd20(wd79(w), 40) + 44); return gAt(x, y, k || 1, '<g class="pop69"><path d="M' + -W / 2 + " -27 H" + W / 2 + " V27 H" + -W / 2 + 'Z" fill="#fff"' + s19("#43208A", 5) + "/>" + wrd78(b79(w), m79(w), 0, 13, 40) + "</g>"); }
  function yes79(w) { var e = EM79[b79(w)]; ok31('<span class="wd69">' + (m79(w) ? e + e + e : e) + " " + b79(w) + (m79(w) ? '<b style="color:#D9381E">' + (b79(w) === "cup" ? "s" : "es") + "</b>" : "") + "</span>"); }
  function lit79(x, y, W, H) { return R30(x - W / 2, y - H / 2, W, H, 20, "#FFF3B0", "#FFC93C", 6); }
  // after a mistake, slowly: this is what you took; that is the other one; then the question comes again
  function both79(it, i, X, cb, fr) {
    var w = it.A[i], s = b79(w) === b79(it.w), t = it.A.indexOf(it.w); function li(j) { in28("lt", fr ? '<path d="M' + (X[j] - 91) + " 186 h182 v136 h-182Z" + '" fill="none"' + s19("#FFC93C", 11) + "/>" : lit79(X[j], 257, 188, 140)); }
    li(i); say("is_" + w, function () { if (!s) { in28("lt", ""); return cb(); } later(function () { li(t); say("s_" + it.w, function () { in28("lt", ""); cb(); }); }, T(250)); });
  }
  /* ---------- the cake, bottom in the middle at (0, 0). s: 0 the first layer in its tin, 1 a tower on the dish, 2 with peaches, 3 with the stripe of icing ---------- */
  function lay79(y, w, h) { return '<path d="M' + -w + " " + y + " V" + (y - h) + " H" + w + " V" + y + 'Z" fill="#F2C27A"' + s19(K19, 4) + '/><path d="M' + -w + " " + (y - h) + " H" + w + " V" + (y - h + 8) + " q" + -w / 6 + " 8 " + -w / 3 + " 0 t" + -w / 3 + " 0 t" + -w / 3 + " 0 t" + -w / 3 + " 0 t" + -w / 3 + " 0 t" + -w / 3 + ' 0Z" fill="#FFF3E0"' + s19(K19, 3.4) + "/>"; }
  function tin79() { return '<path d="M-30 -24 Q-22 -46 0 -44 Q22 -46 30 -24Z" fill="#F2C27A"' + s19(K19, 4) + "/>" + R30(-34, -26, 68, 24, 4, "#9FB0C8", K19, 4); }
  function twr79(s) {
    var h = lay79(-14, 40, 28) + lay79(-42, 28, 25) + lay79(-67, 17, 20), q = '<path d="M-36 -24 q9 9 18 0 t18 0 t18 0 t18 0" fill="none"';
    if (s > 2) h += q + s19(K19, 11) + "/>" + q + s19("#FF7A9C", 6) + "/>";
    if (s > 1) h += [[-34, -41], [34, -41], [-22, -66], [22, -66], [0, -86]].map(function (p) { return gAt(p[0], p[1], 0.44, thg78("peach")); }).join("");
    return h;
  }
  function cak79(s) { return s ? gAt(0, 0, 1.6, thg78("dish", { flat: 1 })) + twr79(s) : tin79(); }
  function kit79() { return ktc78("", {}) + R30(300, 40, 150, 12, 4, "#C98A45", K19, 4) + [330, 374, 418].map(function (x, i) { return gAt(x, 40, 0.5, thg78(["glass", "cup", "glass"][i])); }).join(""); }
  /* ---------- game 1: the little train ---------- */
  function whe79(x) { return '<g transform="translate(' + x + ' -7)"><g class="rol78"><circle r="8" fill="#33437F"' + s19(K19, 3.4) + '/><path d="M-6 0 H6 M0 -6 V6"' + s19("#C9D2E3", 2.4) + "/></g></g>"; }
  function eng79() { return '<path d="M-34 -10 V-34 H-30 V-46 H-34 V-60 H6 V-46 H2 V-34 H26 Q38 -34 38 -22 V-10Z" fill="#E5324E"' + s19(K19, 4) + "/>" + R30(-24, -52, 20, 16, 2, "#BDE6FB", K19, 3) + '<path d="M18 -36 V-52 M11 -53 H26"' + s19(K19, 7) + '/><circle cx="37" cy="-20" r="5" fill="#FFE14D"' + s19(K19, 3) + "/>" + [-20, 4, 26].map(whe79).join(""); }
  function wag79(h) { return '<path d="M-44 -14 H-62"' + s19(K19, 6) + "/>" + (h ? gAt(0, -14, 1, h) : "") + '<path d="M-48 -26 H48 L42 -10 H-42Z" fill="#3F82F0"' + s19(K19, 4) + "/>" + whe79(-26) + whe79(26); }
  // the engine pushes its wagon, so the load arrives first
  function trn79(h) { return eng79() + gAt(94, 0, 1, wag79(h)); }
  function rai79() { return '<path d="M-10 186 H610"' + s19(K19, 7) + '/><path d="M-10 186 H610"' + s19("#9FB0C8", 3) + "/>"; }
  function stm79(x, y) { return [[-22, 0, 20], [18, -6, 22], [0, -28, 26], [-20, -52, 19], [18, -54, 21], [0, -78, 17]].map(function (q, i) { return '<circle class="stm79" style="animation-delay:-' + i * 0.23 + 's" cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" r="' + q[2] + '" fill="#fff"' + s19("#C9D9E8", 4) + "/>"; }).join(""); }
  // a pot that boils on the stove; its steam is drawn in front of the train
  function ovn79(x) { return gAt(x, 186, 1, R30(-38, -34, 76, 34, 4, "#5B6B86", K19, 4) + '<path d="M-18 -20 H18"' + s19("#FF8A2E", 6) + "/>" + R30(-26, -70, 52, 34, 6, "#C9D2E3", K19, 4) + '<path d="M-30 -70 H30"' + s19(K19, 7) + "/>"); }
  function top79() { return R30(-10, 186, 620, 150, 0, "#E0A555", "#8A5628", 5) + '<path d="M0 212 H600 M0 318 H600"' + s19("#CF9246", 4) + "/>"; }
  /* ---------- game 2: the swinging door; a = how wide it is open (0 ... 1), on = lamps that burn, n = how many lamps ---------- */
  function dor79(a, on) {
    var w = 108 * (1 - 0.74 * a), s = R30(236, 22, 128, 168, 6, "#8A5628", K19, 5) + R30(246, 82, 108, 108, 0, "#FFE9A8") + (a > 0.1 ? R30(286, 130, 60, 58, 3, "#9FB0C8", K19, 4) + '<path d="M294 142 H338"' + s19(K19, 4) + "/>" : "");
    s += '<g transform="translate(246 0) skewY(' + (a * 10).toFixed(1) + ')">' + R30(0, 80, w, 108, 3, "#3F8F62", K19, 4) + '<ellipse cx="' + w / 2 + '" cy="120" rx="' + (22 * w / 108).toFixed(1) + '" ry="22" fill="#FFF6C8"' + s19(K19, 4) + '/><path d="M' + (w - 14 * w / 108) + ' 146 V170"' + s19("#FFC93C", 6) + "/></g>";
    return s + R30(244, 28, 112, 50, 12, "#fff", K19, 4) + bts78(2, 300, 53, on, 0.86);
  }
  function bul79(on) { var L = [[30, 36], [82, 44], [134, 46], [186, 40], [414, 40], [466, 46], [518, 44], [570, 36]]; return !on ? "" : '<path d="M0 24 Q116 58 226 26 M374 26 Q484 58 600 24" fill="none"' + s19("#5A3410", 4) + "/>" + L.map(function (q, i) { return '<circle cx="' + q[0] + '" cy="' + (q[1] + 12) + '" r="10" fill="' + ["#FFE14D", "#FF7A9C", "#7CC4EE", "#8FE08A"][i % 4] + '"' + s19(K19, 3.4) + "/>"; }).join(""); }
  // r: 1 glasses, 2 the lamps out of the box, 3 dishes
  function din79(r) {
    return R30(0, 0, 600, 330, 0, "#FFE3C2") + R30(0, 186, 600, 150, 0, "#D99A5A", "#8A5628", 5) + '<path d="M0 74 H600 M0 110 H600 M0 146 H600"' + s19("#F4CFA0", 3) + "/>" + '<path d="M0 222 H600 M0 262 H600 M0 300 H600"' + s19("#C98945", 3) + "/>" + bul79(r > 1) +
      gAt(112, 200, 1.36, tbl78(r > 0 ? gAt(0, 2, 0.62, mny78("glass", { gap: 52 })) : "")) + gAt(488, 200, 1.36, tbl78(r > 2 ? gAt(0, 2, 0.62, grp79("dishes")) : ""));
  }
  // the fox pushes: both hands on the bar of the trolley
  (function () { var R = POS72.run, q = function (i, y) { var o = {}, k; for (k in R[i]) o[k] = R[i][k]; o.r = 6; o.y = y; o.A = [[12, -44], [34, -46]]; o.B = [[24, -44], [36, -42]]; return o; }; POS72.psh79 = [q(0, -3), q(1, 0), q(2, -3), q(3, 0)]; STL72.psh79 = 1; SPD72.psh79 = 0.44; })();
  function tro79(h) { return '<path d="M40 -46 H50 L58 -8 M50 -40 V-8" fill="none"' + s19(K19, 6) + "/>" + [64, 144].map(function (x) { return '<path d="M' + x + ' -20 V-8"' + s19(K19, 5) + '/><circle cx="' + x + '" cy="-6" r="7" fill="#33437F"' + s19(K19, 3) + "/>"; }).join("") + R30(48, -28, 114, 9, 3, "#C9D2E3", K19, 4) + gAt(105, -29, 1, h || ""); }
  /* ---------- game 3: the sign, middle at (0, 0), 260 x 80; r: 1 fox, 2 peach, 3 rainbow and the name ---------- */
  function rnb79(n) { return ["#E5324E", "#FF9A2E", "#FFD84D", "#58C36A", "#2F7FD9", "#8A4FE0"].slice(0, n || 6).map(function (c, i) { var a = 116 - i * 6, y = -32 + i * 7; return '<path d="M' + -a + " 34 C" + -a * 0.9 + " " + (y - 4) + " " + a * 0.9 + " " + (y - 4) + " " + a + ' 34" fill="none"' + s19(c, 7.6) + "/>"; }).join(""); }
  function pcs79(k) { return k === "fox" ? gAt(-98, 36, 0.58, fox78("stand", { still: 1 })) : k === "peach" ? gAt(98, 33, 1.08, thg78("peach")) : rnb79(); }
  function sgn79(r) { return (r > 2 ? rnb79() : "") + (r > 0 ? pcs79("fox") : "") + (r > 1 ? pcs79("peach") : "") + (r > 2 ? R30(-66, -8, 132, 45, 8, "#FFF6E2", "#8A5628", 3) + tt9("The Fox", 0, 11, 21, "#1E2A4A", 800) + tt9("and Peach", 0, 31, 21, "#1E2A4A", 800) : ""); }
  // the front of the restaurant; the cake and the tables are seen in its windows
  function rst79(r, t, door) { return rst78("", { sign: sgn79(r), t: t, door: door }) + gAt(182, 225, 0.6, cak79(3)) + gAt(400, 225, 0.62, thg78("dish")) + gAt(438, 225, 0.62, thg78("glass")); }
  var SGX = [300, 100, 1.45];
  function nea79(r, t) { return '<g transform="translate(' + (300 - 300 * 1.45) + " " + (100 - 102 * 1.45).toFixed(1) + ') scale(1.45)">' + rst79(r, t) + "</g>"; }
  function crd79(w, x) { return R30(x - 91, 186, 182, 136, 14, "#fff", K19, 5) + gAt(x, 312, kg79(w) * (b79(w) === "fox" ? 0.94 : 1), grp79(w, { still: 1, bare: 1, k: 2 })); }
  /* ---------- game 4: the evening before the restaurant, three gates; r: 1 the bus has come, 2 the buses, 3 the foxes ---------- */
  var WH79 = [["kim", "ben"], ["mia", "leo"], ["rabbit", "ann"], ["monkey", "tom"]], TB79 = [[50, 176], [138, 176], [462, 176], [550, 176]];
  function gst79(r, u, L) { return (L || TB79).map(function (q, i) { var on = r > 1 || r > 0 && i === 1; return (on ? [-20, 20].map(function (d, j) { return gAt(q[0] + d, q[1] + 2, 0.56, act72(u || "stand", WH79[i][j], { bare: 1, still: !u, off: 0.2 * j })); }).join("") : "") + gAt(q[0], q[1] + 10, 0.62, tbl78(gAt(-24, 2, 0.5, thg78("glass")) + gAt(24, 2, 0.5, thg78("glass")) + gAt(0, 2, 0.5, thg78("dish", { flat: 1 })))); }).join(""); }
  function lmp79(x) { return '<path d="M' + x + ' 160 V86"' + s19(K19, 7) + '/><circle cx="' + x + '" cy="78" r="12" fill="#FFE14D"' + s19(K19, 4) + "/>"; }
  function roa79() { return XF75.map(function (x) { return '<path d="M' + (x - 74) + " 340 L" + (mix47(x, 300, 0.12) - 58).toFixed(0) + " 196 h116 L" + (x + 74) + ' 340Z" fill="#77708F"/>'; }).join("") + R30(-10, 184, 620, 18, 0, "#77708F"); }
  function eve79(r, u) { return R30(0, 0, 600, 330, 0, "#6A6FB8") + [[30, 44], [86, 60], [140, 40], [462, 44], [520, 62], [574, 40]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3B0"/>'; }).join("") + R30(-6, 150, 612, 190, 0, "#4E8060", "#2C5440", 5) + '<svg x="184" y="30" width="232" height="146" viewBox="84 6 432 272">' + rst79(3, "evening", 1) + "</svg>" + lmp79(14) + lmp79(94) + lmp79(506) + lmp79(586) + roa79() + gst79(r, u); }
  // a gate: u = how far its bar is up
  function gat79(x, u) { var a = x - 82; return '<g transform="translate(' + a + " 200) rotate(" + (-74 * u).toFixed(1) + ')"><path d="M0 0 H162"' + s19(K19, 13) + '/><path d="M0 0 H162"' + s19("#fff", 7) + '/><path d="M16 0 H42 M68 0 H94 M120 0 H146"' + s19("#E5324E", 7) + '/></g><path d="M' + a + ' 226 V190"' + s19(K19, 14) + '/><path d="M' + a + ' 225 V191"' + s19("#FFC93C", 7) + "/>"; }
  function bck79(x, y, k, c) { return gAt(x, y, k, '<path d="M-30 -44 H30 L24 0 H-24Z" fill="' + (c || "#FFC93C") + '"' + s19(K19, 5) + '/><ellipse cy="-44" rx="30" ry="8" fill="#fff"' + s19(K19, 4) + "/>"); }
  // a fox behind its bucket
  function drf79(who, c, v, o) { return fox78(v || "stand", Object.assign({ who: who, spoons: 1 }, o || {})) + bck79(0, 4, 0.8, c); }
  var CB79 = ["#FFC93C", "#58C36A", "#FF7A9C"];
  function bnd79(v, y, o) { return [[1, 170], [0, 300], [2, 430]].map(function (q) { var oo = { hat: q[0] ? 0 : 1, off: q[0] * 0.13 }, k; for (k in o || {}) if (k !== "hat" || !q[0]) oo[k] = o[k]; return gAt(q[1], y, 1.05, drf79(q[0], CB79[q[0]], v, oo)); }).join(""); }
  function bag79(x, y, k) { return gAt(x, y, k, '<path d="M-12 -34 Q0 -52 12 -34" fill="none"' + s19(K19, 5) + '/><path d="M-22 -34 H22 L26 0 H-26Z" fill="#8A5628"' + s19(K19, 4) + '/><path d="M-22 -20 H24"' + s19("#C98A45", 4) + "/>"); }
  /* ---------- the stage in the restaurant; u = how far the curtain is open ---------- */
  function cur79(u) { var s = "", w = 300 * (1 - 0.84 * u); [0, 1].forEach(function (q) { s += '<g transform="' + (q ? "translate(600 0) scale(-1 1)" : "") + '">' + R30(-8, 14, w + 8, 224, 6, "#D9381E", "#7E1D10", 5); for (var i = 1; i < 5; i++) s += '<path d="M' + (w * i / 5).toFixed(1) + ' 20 V234"' + s19("#A52A18", 5) + "/>"; s += "</g>"; }); return s + '<path d="M-10 4 H610 V30 Q575 50 540 30 T470 30 T400 30 T330 30 T260 30 T190 30 T120 30 T50 30 T-20 30Z" fill="#FFC93C"' + s19("#A5700A", 4) + "/>"; }
  function flo79() { return R30(-6, 236, 612, 100, 0, "#E0A555", "#8A5628", 5) + '<path d="M0 270 H600 M0 302 H600"' + s19("#B98247", 3) + "/>"; }
  function sta79() { return R30(0, 0, 600, 330, 0, "#5B3F7A") + gAt(300, 92, 1.1, R30(-130, -42, 260, 84, 10, "#FFF6E2", "#8A5628", 7) + sgn79(3)) + flo79(); }
  function brm79(x, y, k, a) { return '<g transform="translate(' + x + " " + y + ") scale(" + (k || 1) + ") rotate(" + (a || 0) + ')"><path d="M0 -20 V-96"' + s19(K19, 10) + '/><path d="M0 -20 V-96"' + s19("#E0A555", 5) + '/><path d="M-14 -24 H14 L22 0 H-22Z" fill="#FFC93C"' + s19(K19, 4) + '/><path d="M-8 -18 L-11 -4 M0 -18 V-4 M8 -18 L11 -4"' + s19("#C9942E", 3) + "/></g>"; }
  function nts79(x, y, bad) { return [0, 1, 2].map(function (i) { var c = bad ? "#7E88A8" : ["#E5324E", "#FFC93C", "#3FA653"][i]; return gAt(x - 34 + i * 34, y - (i % 2) * 14, 1.1, '<g class="hop69" style="animation-delay:-' + i * 0.2 + 's"><g transform="rotate(' + (bad ? 40 - i * 55 : 0) + ')"><path d="M4 0 V-22 L16 -26 V-6" fill="none"' + s19(c, 4) + '/><circle cx="0" cy="0" r="5" fill="' + c + '"/><circle cx="12" cy="-5" r="5" fill="' + c + '"/></g></g>'); }).join(""); }
  // the cook with the broom in its hand
  function swp79(x, y) { return gAt(x, y, 1, cok78("stand", { still: 1 })) + brm79(x + 27, y + 2, 1.2, 0) + '<circle cx="' + (x + 27) + '" cy="' + (y - 42) + '" r="7" fill="#8A5A34"' + s19("#3E2410", 3) + "/>"; }
  // the cake after the first pieces are cut: its top is gone
  function cut79() { return gAt(0, 0, 1.6, thg78("dish", { flat: 1 })) + lay79(-14, 40, 28) + '<path d="M-28 -42 V-67 H10 L4 -54 L10 -42Z" fill="#F2C27A"' + s19(K19, 4) + '/><path d="M-28 -67 H10 L7 -58 q-9 6 -17 0 t-18 0Z" fill="#FFF3E0"' + s19(K19, 3.4) + "/>" + [[-34, -41], [34, -41], [-18, -66]].map(function (p) { return gAt(p[0], p[1], 0.44, thg78("peach")); }).join(""); }
