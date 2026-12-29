  /* ===================== Who Made the Sticky Marks?: art of the four games, prefix 69; the people and animals come from jam.js (68) ===================== */
  var HT69 = { mom: 160, dad: 178, grandma: 167, baby: 104, dog: 93, cat: 104, duck: 82, rabbit: 117 }, AD69 = { mom: 1, dad: 1, grandma: 1 };
  // jam on somebody: small hand marks of the baby; j = how many are still there (3 = all)
  var JM69 = { dog: [[-2, -24, 0.36], [16, -52, 0.2], [-20, -66, 0.2]], cat: [[2, -22, 0.36], [-19, -56, 0.2], [18, -70, 0.2]], duck: [[-6, -28, 0.36], [14, -44, 0.2], [2, -68, 0.2]], rabbit: [[0, -18, 0.34], [-17, -48, 0.2], [14, -68, 0.2]], mom: [[6, -46, 0.42]], dad: [[-13, -84, 0.42]], grandma: [[12, -48, 0.42]] };
  function ppl69(w, o) {
    o = o || {}; var j = o.j === undefined ? 0 : o.j, q = {}, k; for (k in o) q[k] = o[k];
    if (w === "baby") { q.jam = j > 1; return who68(w, q) + (j === 1 ? '<circle cx="' + (q.L ? q.L[0] : -33) + '" cy="' + (q.L ? q.L[1] : -26) + '" r="7" fill="#D9203F"/>' : ""); }
    q.jam = AD69[w] && j > 0; var M = JM69[w]; return who68(w, q) + M.slice(0, j).map(function (m) { return gAt(m[0], m[1], m[2], hnd68(1)); }).join("");
  }
  // glad: arms up, mouth open
  function gla69(w, o) { o = o || {}; var q = {}, k; for (k in o) q[k] = o[k]; if (AD69[w]) { q.face = "laugh"; q.L = w === "dad" ? [-50, -150] : [-46, -138]; q.R = w === "dad" ? [50, -150] : [46, -138]; if (w === "grandma") { q.L = [-46, -126]; q.R = [46, -126]; } } if (w === "baby") { q.face = "laugh"; q.L = [-38, -56]; q.R = [38, -56]; } if (w === "duck") q.laugh = 1; return ppl69(w, q); }
  function omg69(w, o) { o = o || {}; var q = {}, k; for (k in o) q[k] = o[k]; q.face = "o"; return ppl69(w, q); }
  // the word on a tag
  function tag69(t, x, y, k) { var w = Math.max(96, wd20(t, 34) + 40); return gAt(x, y, k || 1, '<g class="pop69"><path d="M' + -w / 2 + ' -24 H' + w / 2 + ' V24 H' + -w / 2 + 'Z" fill="#fff"' + s19("#43208A", 5) + '/>' + tt9(t, 0, 12, 34, "#43208A", 800) + "</g>"); }
  function star69(c) { return '<path d="M0 -10 L3 -3.500 L10 -3 L4.500 1.800 L6.500 9 L0 5 L-6.500 9 L-4.500 1.800 L-10 -3 L-3 -3.500Z" fill="' + c + '"' + s19(c === "#fff" ? "#8A96B0" : "#8A5A08", 2.4) + "/>"; }
  function bar69(n) { var h = "", i; for (i = 0; i < 12; i++) h += gAt(300 + (i - 5.5) * 26, 15, 1, star69(i < n ? "#FFC93C" : "#fff")); return R30(134, 1, 332, 28, 14, "#EAF1FB", "#8A96B0", 3) + h; }
  function fst69(n, x, y, cb) { SFX.chime(); in28("sf", '<g id="s1">' + star69("#FFC93C") + "</g>"); run37(T(560), function (v) { pos40("s1", mix47(x, 300 + (n - 5.5) * 26, es39(v)), mix47(y, 15, es39(v)) - 26 * Math.sin(v * 3.14), mix47(3.4, 1, v)); }, function () { in28("sf", ""); in28("st", bar69(n + 1)); cb(); }); }
  function snd69(w) { w === "dog" ? SFX.bark(true) : w === "cat" ? SFX.meow() : w === "duck" ? SFX.quack() : w === "rabbit" ? SFX.squ69() : w === "dad" ? SFX.gig64() : SFX.gig55(); }
  SFX.squ69 = function () { [0, 0.16, 0.28].forEach(function (d) { bz(1500, d, 0.05, "sine", 0.16); bz(1850, d + 0.04, 0.05, "sine", 0.14); }); };
  SFX.toot69 = function () { [0, 0.34].forEach(function (d) { [523, 659, 784].forEach(function (f) { bz(f, d, d ? 0.42 : 0.2, "triangle", 0.16); }); }); };
  SFX.shk69 = function () { for (var i = 0; i < 9; i++) later(SFX.rub55, i * 60); };
  SFX.wrg69 = function () { for (var i = 0; i < 14; i++) bz(330 + 60 * Math.sin(i * 2.1) - i * 11, i * 0.07, 0.08, "sawtooth", 0.12); };

  /* ---------- game 1: the laundry room. Four places on the floor, the ground at y = 0 ---------- */
  function lau69() {
    var h = R30(0, 0, 600, 330, 0, "#D3ECF5") + [60, 180, 300, 420, 540].map(function (x) { return '<path d="M' + x + ' 0 V266"' + s19("#BFE0EC", 5) + "/>"; }).join("") + '<path d="M0 150 H600"' + s19("#BFE0EC", 5) + "/>" + R30(-6, 262, 612, 74, 0, "#F0D9A8", "#B8863B", 5) + '<path d="M0 296 H600 M120 264 L96 330 M300 264 V330 M480 264 L504 330"' + s19("#DDBF83", 4) + "/>";
    // a shelf with the washing powder and towels, high above
    return h + '<path d="M20 92 H240"' + s19("#8A5628", 10) + "/>" + R30(40, 50, 34, 38, 5, "#FF9F3D", "#7A4412", 4) + tt9("♥", 57, 77, 20, "#fff", 800) + R30(92, 70, 56, 18, 6, "#8FC5F5", "#1E4A7A", 4) + R30(96, 54, 48, 16, 6, "#FFC2D2", "#8E3455", 4) + R30(172, 44, 26, 44, 9, "#7DD6A6", "#14532D", 4) + R30(178, 36, 14, 9, 3, "#fff", "#14532D", 3);
  }
  // somebody in the box above a rim: only the part above y = rim is drawn; up = how much shows
  function abv69(w, rim, up, k, o) { var H = HT69[w] * k; return '<svg x="-74" y="-292" width="148" height="' + (292 + rim) + '" viewBox="-74 -292 148 ' + (292 + rim) + '"><g transform="translate(0 ' + (rim - up + H).toFixed(1) + ") scale(" + k + ')">' + (o.in || ppl69(w, o)) + "</g></svg>"; }
  // how much of everybody shows while hiding
  var PK69 = { rabbit: 40, duck: 27, cat: 24, dog: 26, baby: 17, mom: 17, dad: 17, grandma: 30 };
  function clo69(x, y, c, r) { return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (r || 0).toFixed(0) + ')"><path d="M-26 8 Q-30 -14 -6 -14 Q18 -18 26 -4 Q32 10 12 10Z" fill="' + c + '"' + s19(K19, 4) + "/></g>"; }
  function bsk69(w, u, o) {
    var h = '<path d="M-60 -82 Q0 -104 60 -82 Q0 -66 -60 -82Z" fill="#8A5628"' + s19("#5A3410", 5) + "/>", k = 0.86;
    if (w) h += '<g class="' + (u ? "" : "wig69") + '">' + abv69(w, -78, mix47(PK69[w] + 20, Math.min(HT69[w] * k * 0.95, 128), u), k, o) + "</g>";
    var C = [[-34, "#8FC5F5"], [2, "#FFC2D2"], [36, "#FFE08A"]]; h += C.map(function (c, i) { var a = u * 3.14; return u < 1 ? clo69(c[0] + (i - 1) * 46 * u, -82 - 70 * Math.sin(a) + 60 * u * u, c[1], (i - 1) * 160 * u) : clo69((i - 1) * 62 + (i === 1 ? 26 : 0), -6, c[1], 0); }).join("");
    var f = '<path d="M-62 -82 Q0 -60 62 -82 L48 0 H-48Z" fill="#D9A05B"' + s19("#5A3410", 5) + '/><path d="M-57 -54 Q0 -34 57 -54 M-52 -28 Q0 -12 52 -28 M-30 -70 L-24 -2 M0 -66 V-2 M30 -70 L24 -2"' + s19("#8A5628", 4) + ' fill="none"/>'; return u >= 1 ? h.replace(/$/, "") + f : h + f;
  }
  function boo69(w, u, o) {
    var h = '<path d="M-42 -150 Q0 -166 42 -150 Q0 -134 -42 -150Z" fill="#14532D"' + s19("#0E3A20", 5) + "/>", k = 0.86;
    if (w) h += '<g class="' + (u ? "" : "wig69") + '">' + abv69(w, -146, mix47(PK69[w], Math.min(HT69[w] * k * 0.88, 100), u), k, o) + "</g>";
    return h + '<path d="M-42 -150 Q0 -132 42 -150 L38 -62 Q80 -54 72 -14 H-40 Q-46 -40 -36 -66Z" fill="#2FA36B"' + s19("#0E3A20", 5) + '/><path d="M-44 -14 H74 V0 H-44Z" fill="#14532D"' + s19("#0E3A20", 5) + '/><path d="M-41 -130 Q0 -112 40 -130"' + s19("#7DD6A6", 7) + ' fill="none"/>';
  }
  function tow69(w, u, o) {
    var h = '<path d="M-68 -214 V0 M68 -214 V0 M-80 0 H-56 M56 0 H80"' + s19("#8A5628", 8) + "/>"; if (w) h += '<g class="' + (u ? "" : "wig69") + '">' + gAt(0, -2, 0.92, o.in || ppl69(w, o)) + "</g>";
    var r = mix47(62, -36, es39(u)), b = -36 - 6 * Math.sin(u * 9), S = [], i; for (i = 0; i < 5; i++) S.push('<path d="M' + mix47(-62, r, (i + 0.5) / 5).toFixed(1) + " -208 V" + (b - 4).toFixed(1) + '"' + s19(i % 2 ? "#8FC5F5" : "#fff", (r + 62) / 5 - 3) + "/>");
    return h + '<path d="M-62 -212 H' + r.toFixed(1) + " V" + b.toFixed(1) + ' H-62Z" fill="#fff"' + s19("#1E4A7A", 5) + "/>" + S.join("").replace(/stroke-linecap="round"/g, 'stroke-linecap="butt"') + '<path d="M-78 -214 H78"' + s19("#8A5628", 9) + "/>" + [-46, r - 12].map(function (x) { return R30(x - 5, -222, 10, 22, 3, "#FFC93C", "#7A4A08", 3); }).join("");
  }
  function cup69(w, u, o) {
    var h = R30(-70, -236, 140, 236, 8, "#5A3A22", "#3A2412", 6), g = w ? 1 : 0; if (w) h += '<g class="' + (u ? "" : "wig69b") + '">' + gAt(0, -8, 0.92, o.in || ppl69(w, o)) + "</g>";
    // the two doors: shut, or a small gap when somebody is in there; they swing open
    var e = es39(u), a = mix47(g ? 4 : 0, -56, e), b = mix47(g ? 34 : 0, 56, e);
    h += R30(-68, -234, a + 68, 230, 4, "#F2A65A", "#5A3410", 5) + R30(b, -234, 68 - b, 230, 4, "#F2A65A", "#5A3410", 5); if (u < 0.5) h += R30(-56, -218, Math.max(4, a + 44), 90, 5, "#FFC98A", "#8A5628", 3) + R30(-56, -112, Math.max(4, a + 44), 92, 5, "#FFC98A", "#8A5628", 3) + '<circle cx="' + (a - 9) + '" cy="-118" r="5.500" fill="#FFE08A"' + s19("#5A3410", 3) + '/><circle cx="' + (b + 9) + '" cy="-118" r="5.500" fill="#FFE08A"' + s19("#5A3410", 3) + "/>";
    return h + '<path d="M-76 -238 H76"' + s19("#3A2412", 10) + '/><path d="M-60 0 V8 M60 0 V8"' + s19("#3A2412", 10) + "/>";
  }
  var PL69 = [[76, bsk69], [224, boo69], [372, tow69], [524, cup69]];
  function plc69(i, w, u, o) { return PL69[i][1](w, u || 0, o || {}); }
  // only the small ones fit into the boot
  function fit69(i, w) { return i !== 1 || w === "duck" || w === "cat" || w === "rabbit"; }

  /* ---------- the garden: a fence, a hedge, grass; a house far away ---------- */
  function gar69(x) {
    var i, h = R30(0, 0, 600, 330, 0, "#BFE8FF") + '<circle cx="548" cy="62" r="24" fill="#FFD84D"' + s19("#E8A21A", 5) + "/>" + gAt(110, 66, 1, '<path d="M-34 12 Q-44 -8 -20 -10 Q-10 -28 10 -16 Q34 -18 32 4 Q34 12 24 12Z" fill="#fff"/>') + gAt(404, 74, 0.8, '<path d="M-34 12 Q-44 -8 -20 -10 Q-10 -28 10 -16 Q34 -18 32 4 Q34 12 24 12Z" fill="#fff"/>');
    h += '<path d="M-10 214 Q20 172 60 196 Q90 160 140 190 Q180 164 226 192 Q270 160 318 190 Q360 164 404 194 Q450 160 498 190 Q550 164 610 200 V240 H-10Z" fill="#4FAE62"' + s19("#2B7A45", 5) + "/>";
    for (i = 0; i < 16; i++) h += '<path d="M' + (4 + i * 40) + " 236 V194 L" + (14 + i * 40) + " 184 L" + (24 + i * 40) + ' 194 V236Z" fill="#fff"' + s19("#8A96B0", 3) + "/>"; h += '<path d="M0 206 H600 M0 224 H600"' + s19("#8A96B0", 3) + "/>";
    return h + R30(-6, 232, 612, 104, 0, "#8FD673", "#4E9A3C", 5) + [[40, 258], [196, 250], [334, 256], [468, 250], [578, 264]].map(function (p, j) { return gAt(p[0], p[1], 0.8, '<path d="M0 0 V14"' + s19("#3F8A34", 4) + '/><circle r="7" fill="' + ["#FF7A9C", "#fff", "#FFC93C"][j % 3] + '"' + s19(K19, 2.6) + '/><circle r="2.600" fill="#FF9F3D"/>'); }).join("") + (x || "");
  }
  // the washtub, the middle of its foot at (0, 0); r = it tips (degrees)
  function tub69(r) { return '<g transform="rotate(' + (r || 0).toFixed(1) + ' -50 0)"><path d="M-62 -58 Q0 -76 62 -58 Q0 -42 -62 -58Z" fill="#6DC5F2"' + s19("#33437F", 5) + '/><circle cx="-24" cy="-60" r="9" fill="#fff"' + s19("#8FC5F5", 3) + '/><circle cx="-8" cy="-64" r="7" fill="#fff"' + s19("#8FC5F5", 3) + '/><path d="M-62 -58 Q0 -40 62 -58 L52 0 H-52Z" fill="#B9C6DA"' + s19("#33437F", 5) + '/><path d="M-59 -38 Q0 -22 59 -38 M-55 -16 Q0 -4 55 -16"' + s19("#7C8CA8", 4) + ' fill="none"/></g>'; }
  // game 2: the big tub in two parts, somebody can sit between them (the water with foam behind, the wall in front); Dad with the sponge
  function tin69(r, h) { return '<g transform="translate(' + TB69[0] + " " + TB69[1] + ") scale(" + TB69[2] + ") rotate(" + (r || 0).toFixed(1) + ' 0 0)">' + h + "</g>"; }
  function tbk69(r) { return tin69(r, '<path d="M-62 -58 Q0 -76 62 -58 Q0 -42 -62 -58Z" fill="#6DC5F2"' + s19("#33437F", 5) + "/>" + bub69(-34, -60, 8) + bub69(34, -61, 9)); }
  function tfr69(r) { return tin69(r, bub69(-42, -54, 8) + bub69(-26, -50, 9) + bub69(-8, -49, 7) + bub69(10, -49, 9) + bub69(28, -50, 8) + bub69(44, -54, 7) + '<path d="M-62 -58 Q0 -40 62 -58 L52 0 H-52Z" fill="#B9C6DA"' + s19("#33437F", 5) + '/><path d="M-59 -38 Q0 -22 59 -38 M-55 -16 Q0 -4 55 -16"' + s19("#7C8CA8", 4) + ' fill="none"/>'); }
  function dds69(o) { return fam68("dad", { face: o.face || "", L: [-42, -62], R: o.R || [46, -92] }) + (o.wet ? [[-20, -150], [18, -162], [-30, -112], [24, -116], [4, -134], [-12, -92], [14, -84]].map(function (p) { return drp69(p[0], p[1], 1); }).join("") : ""); }
  // the arm with the sponge, in front of the one who is washed
  function scr69(o) { var R = o.R || [46, -92]; return arm68(26, -106, R, "#2F7FD9") + gAt(R[0] + 5, R[1] + 7, 0.72, spg69()) + '<circle cx="' + (R[0] - 4).toFixed(1) + '" cy="' + (R[1] - 3).toFixed(1) + '" r="8" fill="' + SK68 + '"' + s19(K19, 3.4) + "/>"; }
  function spg69(k) { return gAt(0, 0, k || 1, '<rect x="-30" y="-19" width="60" height="38" rx="11" fill="#FFD84D"' + s19("#8A5A08", 5) + '/><circle cx="-14" cy="-6" r="4" fill="#E8A21A"/><circle cx="6" cy="6" r="5" fill="#E8A21A"/><circle cx="16" cy="-8" r="3.500" fill="#E8A21A"/><circle cx="-10" cy="9" r="3" fill="#E8A21A"/>'); }
  function bub69(x, y, r) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#fff"' + s19("#7FB4E0", 3) + "/>"; }
  // foam on somebody; the baby gets it only on the hands and the face
  var FO69 = [[-4, -0.34, 13], [16, -0.62, 12], [-18, -0.62, 12], [18, -0.26, 13], [-20, -0.2, 13], [2, -0.82, 13], [-26, -0.42, 11], [26, -0.44, 11], [4, -0.52, 12], [-10, -0.12, 11], [14, -0.1, 11], [-12, -0.92, 9], [16, -0.9, 9]], FB69 = [[-33, -26, 12], [33, -26, 12], [-10, -56, 9], [12, -56, 9], [-40, -36, 9], [40, -36, 9], [0, -48, 10], [-26, -17, 9], [26, -17, 9], [-20, -66, 8], [20, -66, 8], [-6, -92, 9], [9, -90, 8]];
  function foa69(w, p) { var n = Math.round(p * 13), H = HT69[w]; return (w === "baby" ? FB69 : FO69).slice(0, n).map(function (b) { return bub69(b[0], w === "baby" ? b[1] : b[1] * H, b[2]); }).join(""); }
  function drp69(x, y, k) { return gAt(x, y, k || 1, '<path d="M0 -10 Q9 2 0 8 Q-9 2 0 -10Z" fill="#6DC5F2"' + s19("#1E5E9E", 2.6) + "/>"); }
  // drops that fly from (x, y) in all directions, u 0 ... 1
  function spr69(x, y, u, n, rx, ry) { var h = "", i, a; for (i = 0; i < n; i++) { a = i / n * 6.283 + i * 0.7; h += drp69(x + Math.cos(a) * rx * u * (0.6 + (i % 3) * 0.25), y + Math.sin(a) * ry * u * (0.6 + (i % 2) * 0.4) + 60 * u * u, 1.1); } return h; }
  // Dad with a towel over the arm; wet = the water runs down
  function dad69(o) { o = o || {}; return fam68("dad", { face: o.face || "", L: o.L || [-46, -62], R: o.R || [44, -66] }) + gAt(o.R ? o.R[0] : 44, o.R ? o.R[1] + 8 : -58, 1, '<path d="M-15 -8 Q0 -16 15 -8 V34 H-15Z" fill="#fff"' + s19("#1E4A7A", 4) + '/><path d="M-15 24 H15"' + s19("#8FC5F5", 5) + "/>") + (o.wet ? [[-20, -150], [18, -162], [-30, -112], [24, -116], [4, -134], [-12, -92], [14, -84]].map(function (p) { return drp69(p[0], p[1], 1); }).join("") : ""); }
  function shn69(x, y) { return gAt(x, y, 1, '<path class="twk69" d="M0 -15 L4 -4 L15 0 L4 4 L0 15 L-4 4 L-15 0 L-4 -4Z" fill="#fff"' + s19("#E8A21A", 3) + "/>"); }

  /* ---------- game 3: the music train, the rails at y = 0, it goes to the right ---------- */
  function whl69(x, r, a) { return '<g transform="translate(' + x + " " + -r + ") rotate(" + (a || 0).toFixed(0) + ')"><circle r="' + r + '" fill="#FFC93C"' + s19("#5A3410", 5) + '/><path d="M' + -r + " 0 H" + r + " M0 " + -r + " V" + r + '"' + s19("#5A3410", 3.4) + '/><circle r="4" fill="#5A3410"/></g>'; }
  function eng69(a, o) { o = o || {}; return '<path d="M-46 -84 H-8 V-24 H-46Z" fill="#3D8BFF"' + s19(K19, 5) + '/><path d="M-36 -74 H-18 V-52 H-36Z" fill="#fff"' + s19(K19, 4) + '/><path d="M-54 -86 H0"' + s19("#D9334F", 10) + '/><path d="M20 -62 L16 -88 H38 L34 -62Z" fill="#33437F"' + s19(K19, 4) + '/><path d="M-10 -62 H34 Q52 -62 52 -42 Q52 -24 34 -24 H-10Z" fill="#E5533D"' + s19(K19, 5) + '/><circle cx="50" cy="-43" r="7" fill="#FFE08A"' + s19(K19, 3) + '/><path d="M-50 -20 H52 L64 -4 H46"' + s19(K19, 7) + ' fill="none"/><circle cx="14" cy="-47" r="3.600" fill="' + K19 + '"/><circle cx="30" cy="-47" r="3.600" fill="' + K19 + '"/>' + (o.o ? '<ellipse cx="22" cy="-34" rx="5" ry="5" fill="#8E2415"/>' : '<path d="M14 -37 q8 8 16 0" fill="none"' + s19(K19, 3) + "/>") + whl69(-32, 14, a) + whl69(4, 11, a) + whl69(34, 11, a); }
  var WG69 = ["#2FB36B", "#8C5BD9", "#FF9F3D"];
  // a wagon with somebody in it; mu = the instrument plays (0 ... 1 swing)
  function wag69(i, w, a, mu) { var b = '<path d="M-39 -20 H39"' + s19(K19, 7) + "/>", k = AD69[w] ? 0.72 : 0.8, f = '<path d="M-39 -52 H39 L35 -18 H-35Z" fill="' + WG69[i] + '"' + s19(K19, 5) + '/><path d="M-36 -40 H36"' + s19("#fff", 4) + "/>"; return b + (w ? gAt(0, AD69[w] ? -14 : w === "duck" ? -40 : w === "rabbit" ? -46 : -30, k, psg69(w, mu)) : '<path d="M-36 -52 Q0 -62 36 -52Z" fill="#5A3410"' + s19(K19, 4) + "/>") + f + whl69(-20, 11, a) + whl69(20, 11, a); }
  function mar69(x, y, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')"><path d="M0 0 V-16"' + s19("#8A5628", 7) + '/><ellipse cy="-26" rx="11" ry="13" fill="#FF7A9C"' + s19(K19, 4) + '/><path d="M-9 -26 H9"' + s19("#FFE08A", 4) + "/></g>"; }
  function trp69(x, y, k) { return gAt(x, y, k || 1, '<path d="M0 0 H34 L52 -14 V14 L34 0" fill="#FFC93C"' + s19("#7A4A08", 4) + '/><path d="M0 0 H34"' + s19("#7A4A08", 9) + '/><path d="M0 0 H36"' + s19("#FFC93C", 4) + '/><path d="M10 -3 V-12 M18 -3 V-12 M26 -3 V-12"' + s19("#7A4A08", 4) + "/>"); }
  function dru69(x, y) { return gAt(x, y, 1, '<path d="M-26 -22 V2 Q0 14 26 2 V-22Z" fill="#E5533D"' + s19(K19, 4) + '/><path d="M-26 -18 L-13 6 L0 -12 L13 6 L26 -18" fill="none"' + s19("#FFE08A", 3) + '/><ellipse cy="-22" rx="26" ry="8" fill="#fff"' + s19(K19, 4) + "/>"); }
  // everybody plays the own instrument: Grandma shakes the maracas, the rabbit beats the drum, the duck blows the trumpet
  function psg69(w, m) {
    m = m || 0; if (w === "grandma") { var a = 9 * m; return fam68("grandma", { face: m ? "laugh" : "", L: [-46, -108 - a], R: [46, -108 + a] }) + mar69(-46, -112 - a, -14 - a) + mar69(46, -112 + a, 14 - a); }
    if (w === "rabbit") return rbt68({}) + dru69(0, -14) + [[-1, m], [1, -m]].map(function (p) { return '<path d="M' + p[0] * 30 + " -46 L" + p[0] * 11 + " " + (-40 - 8 * p[1]).toFixed(1) + '"' + s19("#5A3410", 5) + '/><circle cx="' + p[0] * 31 + '" cy="-47" r="8" fill="#fff"' + s19("#6B5A52", 4) + "/>"; }).join("");
    if (w === "duck") return dck62({}) + trp69(38, -52 - 3 * m, 0.8); return ppl69(w, {});
  }
  function smk69(x, y, t) { return [0, 1, 2].map(function (i) { var v = (t + i / 3) % 1; return v < 0.04 ? "" : '<circle cx="' + (x - 46 * v).toFixed(1) + '" cy="' + (y - 40 * v).toFixed(1) + '" r="' + (6 + 9 * v).toFixed(1) + '" fill="#fff"' + s19("#AEB8C8", 3) + "/>"; }).join(""); }
  // the whole train: P = who sits in it (from the engine back), then one free wagon (free = 0: none). x = the engine
  function tra69(x, y, P, free, o) { o = o || {}; var n = P.length + (free === 0 ? 0 : 1), a = x * 4, h = "", i, cx; for (i = n - 1; i >= 0; i--) { cx = x - 96 - i * 86; h += '<path d="M' + (cx + 38) + " " + (y - 20) + " H" + (cx + 50) + '"' + s19(K19, 7) + "/>" + gAt(cx.toFixed(1), y - (o.j ? 14 * Math.abs(Math.sin(o.j * 9 + i)) : 0), 1, wag69(i, P[i], a, o.m)); } return h + (o.t === undefined ? "" : smk69(x + 26, y - 96, o.t)) + gAt(x.toFixed(1), y - (o.j ? 16 * Math.abs(Math.sin(o.j * 9 + 1)) : 0), 1, eng69(a, { o: o.j })); }
  function wx69(x, n) { return x - 96 - (n - 1) * 86; } // the middle of wagon number n
  function rai69() { var h = "", i; for (i = 0; i < 16; i++) h += '<path d="M' + (12 + i * 40) + ' 312 V328"' + s19("#8A5628", 9) + "/>"; return h + '<path d="M-6 317 H606"' + s19("#5B6B86", 6) + "/>"; }
  function plt69() { return R30(-8, 208, 616, 38, 0, "#F0D9A8", "#8A5628", 5) + '<path d="M-6 220 H606"' + s19("#D9A05B", 5) + "/>" + [60, 180, 300, 420, 540].map(function (x) { return '<path d="M' + x + ' 224 V244"' + s19("#D9A05B", 4) + "/>"; }).join(""); }

  /* ---------- game 4: the family picture ---------- */
  // where everybody stands in the picture (feet), the ground of the picture at y = 0; the small ones sit in front
  var PO69 = { dad: [-62, 0, 0.66], mom: [4, 0, 0.66], grandma: [68, 0, 0.66], cat: [-28, 12, 0.62], dog: [36, 12, 0.62], duck: [94, 14, 0.62], rabbit: [-98, 12, 0.62] }, OR69 = ["dad", "mom", "grandma", "rabbit", "cat", "dog", "duck"];
  function mum69(o) { o = o || {}; return fam68("mom", { face: o.face || "", L: [-32, -68], R: [16, -60], hold: gAt(-26, -58, 0.86, bab68("arm", { face: o.bf || "laugh", R: [30, -40], L: [-30, -46] })) }); }
  function pic69(w, o) { return w === "mom" ? mum69(o) : AD69[w] ? fam68(w, o || {}) : ppl69(w, o || {}); }
  function grp69(L, g) { return OR69.filter(function (w) { return L.indexOf(w) >= 0; }).map(function (w) { var p = PO69[w]; return gAt(p[0], p[1], p[2], pic69(w, g && AD69[w] ? { face: "laugh" } : {})); }).join(""); }
  // the place for the picture: a flower arch in the garden; the middle of the ground at (300, 200)
  function arc69() { var h = '<path d="M168 212 V92 Q168 44 230 44 H370 Q432 44 432 92 V212" fill="none"', i, P = [[168, 200], [168, 168], [168, 136], [168, 104], [178, 70], [204, 50], [240, 44], [280, 44], [320, 44], [360, 44], [396, 50], [422, 70], [432, 104], [432, 136], [432, 168], [432, 200]]; return h + s19("#2B7A45", 13) + "/>" + h + s19("#4FAE62", 6) + "/>" + P.map(function (p, j) { return gAt(p[0], p[1], 0.95, '<circle r="9" fill="' + ["#FF7A9C", "#fff", "#FFC93C"][j % 3] + '"' + s19(K19, 3) + '/><circle r="3.400" fill="#FF9F3D"/>'); }).join(""); }
  // a printed photo, the middle at (0, 0), 152 x 116; h = what is on it (ground at y = 38)
  function pho69(h, r) { return '<g transform="rotate(' + (r || 0) + ')"><rect x="-82" y="-62" width="164" height="124" rx="6" fill="#fff"' + s19("#5B6B86", 4) + '/><svg x="-74" y="-54" width="148" height="100" viewBox="-130 -124 260 156" preserveAspectRatio="xMidYMid slice"><rect x="-150" y="-140" width="300" height="200" fill="#BFE8FF"/><rect x="-150" y="-8" width="300" height="60" fill="#8FD673"/>' + h + "</svg></g>"; }
  // the camera on its legs, seen from behind, with a big red button; the feet at (0, 0)
  function cam69(L) { return '<path d="M0 -62 L-30 0 M0 -62 L30 0 M0 -62 V0"' + s19("#5A3410", 8) + "/>" + R30(-50, -130, 100, 70, 12, "#33437F", K19, 5) + R30(-36, -146, 34, 18, 5, "#33437F", K19, 4) + R30(-38, -118, 50, 44, 6, "#BFE8FF", K19, 4) + (L ? gAt(-13, -82, 0.21, grp69(L)) : "") + '<circle cx="31" cy="-96" r="14" fill="#E5324E"' + s19(K19, 4) + '/><circle cx="31" cy="-96" r="6" fill="#FF9BB0"/>'; }
  function fls69() { return '<g class="fls69"><rect width="600" height="330" fill="#fff"/></g>'; }

  /* ---------- the living room and the album (after the games) ---------- */
  function cur69(u, h) { // the curtain, foot at (0, 0); u 0 shut ... 1 open; h = who stands behind it
    var a = mix47(76, 16, es39(u)), f = function (x, w, c) { return '<path d="M' + x + " -226 H" + (x + w) + " Q" + (x + w + 5) + " -110 " + (x + w) + " 0 H" + x + " Q" + (x - 5) + " -110 " + x + ' -226Z" fill="' + c + '"' + s19("#5A3FA0", 4) + "/>"; }, w = a / 2;
    return R30(-78, -226, 156, 226, 0, "#F2B872", "#8A5628", 5) + R30(-78, -34, 156, 34, 0, "#C98A45", "#8A5628", 4) + '<path d="M-52 -150 H52"' + s19("#8A5628", 8) + "/>" + R30(-40, -186, 24, 32, 4, "#4FA3E8", "#1E4A7A", 4) + '<circle cx="8" cy="-167" r="13" fill="#FFD84D"' + s19("#8A5A08", 4) + "/>" + R30(28, -178, 18, 24, 4, "#7DD6A6", "#14532D", 4) + (h || "") + f(-80, w, "#B79BE8") + f(-80 + w, w, "#9A78DB") + f(80 - w, w, "#B79BE8") + f(80 - 2 * w, w, "#9A78DB") + '<path d="M-90 -230 H90"' + s19("#8A5628", 9) + "/>";
  }
  function liv69(x) { return R30(0, 0, 600, 330, 0, "#FFE3B8") + [30, 110, 190, 270, 350, 430, 510, 590].map(function (q) { return '<path d="M' + q + ' 0 V252"' + s19("#FFD69A", 8) + "/>"; }).join("") + R30(-6, 250, 612, 86, 0, "#C98A45", "#7A4412", 5) + '<path d="M0 278 H600 M0 306 H600"' + s19("#B0752F", 4) + '/><ellipse cx="300" cy="298" rx="230" ry="24" fill="#E5637A"' + s19("#8E3455", 5) + '/><ellipse cx="300" cy="298" rx="190" ry="16" fill="none"' + s19("#FFC2D2", 5) + "/>" + (x || ""); }
  // the open album, the middle at (0, 0), 380 x 170
  function alb69(a, b) { return '<path d="M-196 -84 Q-100 -98 0 -82 Q100 -98 196 -84 V84 Q100 70 0 86 Q-100 70 -196 84Z" fill="#8E3455"' + s19("#5A0F2E", 6) + '/><path d="M-186 -78 Q-94 -90 0 -74 V78 Q-94 62 -186 76Z M186 -78 Q94 -90 0 -74 V78 Q94 62 186 76Z" fill="#FFF6E0"' + s19("#B8863B", 4) + "/>" + gAt(-94, -4, 0.98, a) + gAt(94, -4, 0.98, b); }
