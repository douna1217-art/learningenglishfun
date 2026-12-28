  /* ===================== The Hungry Sentence: art of the games, prefix 65n ===================== */
  function flp65(h, x, y, k) { return '<g transform="translate(' + x + " " + y + ") scale(" + -k + " " + k + ')">' + h + "</g>"; }
  function mdw65(h, n) { return R30(0, 0, 600, 330, 0, n ? "#1C2350" : "#BDE6FF") + (n ? str65([[40, 110], [150, 130], [250, 104], [380, 126], [470, 104]]) : cld64(120, 126, 0.5) + cld64(470, 116, 0.4)) + '<path d="M0 224 Q160 200 330 222 T600 216 V330 H0Z" fill="' + (n ? "#2F6B4A" : "#9AD678") + '"/><path d="M0 254 Q300 240 600 254 V330 H0Z" fill="' + (n ? "#27583D" : "#7ABB57") + '"/>' + (h || ""); }
  function nst65() { return '<path d="M-34 0 Q-30 22 0 22 Q30 22 34 0Z" fill="#B5813A"' + s19("#5A3410", 5) + '/><path d="M-24 8 l18 6 M4 14 l18 -6"' + s19("#5A3410", 3) + "/>"; }
  // the bear lies in the bed, the head on the pillow
  function brb65() { return bed65(250) + '<svg x="-116" y="-122" width="86" height="74" viewBox="-43 -104 86 74">' + who22("bear")("", "sleep") + "</svg>" + '<path d="M-60 -58 H115 V-16 H-60Z" fill="#6FA8F0"' + s19("#2A4E94", 5) + "/>" + zzz64(-56, -112, 0.8); }
  function lun65(full) { return tab65(150, 80) + '<ellipse cx="-18" cy="-91" rx="34" ry="8" fill="#fff"' + s19("#5B6B86", 4) + "/>" + (full ? '<circle cx="-30" cy="-104" r="11" fill="#E5723A"' + s19("#8A3A10", 4) + '/><circle cx="-10" cy="-104" r="11" fill="#FFC93C"' + s19("#8A5A08", 4) + "/>" : "") + '<path d="M36 -88 h20"' + s19("#5B6B86", 6) + "/>"; }
  function wnd65(n) { return R30(-46, -40, 92, 76, 5, n ? "#1C2350" : "#BFE6FB", "#5A3410", 6) + (n ? gAt(18, -14, 1, mon65(11)) + '<circle cx="-22" cy="-16" r="3" fill="#fff"/><circle cx="-8" cy="12" r="3" fill="#fff"/>' : '<circle cx="16" cy="-12" r="11" fill="#FFD84D"/>') + '<path d="M0 -38 V34"' + s19("#5A3410", 4) + "/>"; }
  function ban65(o) { o = o || {}; var m = o.m ? { f: "laugh" } : {}; return '<g class="' + (o.m ? "jig57" : "") + '">' + gAt(-72, 0, 0.86, fr59("Kim", m) + gAt(26, -62, 0.62, horn33(1))) + "</g>" + '<g class="' + (o.m ? "jig57 b" : "") + '">' + gAt(6, 0, 0.86, fr59("Mia", m) + gAt(0, -8, 0.62, drm44())) + "</g>" + '<g class="' + (o.m ? "jig57" : "") + '">' + gAt(76, 0, 0.86, fr59("Ben", m) + gAt(26, -62, 0.62, horn33(1))) + "</g>"; }
  function bch65() { return '<path d="M-60 -30 H60 M-60 -56 H60 M-46 -30 V0 M46 -30 V0 M-46 -60 V-30 M46 -60 V-30"' + s19("#5A3410", 13) + '/><path d="M-60 -30 H60 M-60 -56 H60"' + s19("#C98A45", 6) + "/>"; }
  function fnt65() { return '<path d="M-54 -22 H54 L42 0 H-42Z" fill="#C9D1DE"' + s19("#5B6B86", 5) + '/><path d="M0 -24 V-62" ' + s19("#5B6B86", 11) + '/><path d="M0 -64 Q-30 -90 -40 -30 M0 -64 Q30 -90 40 -30" fill="none"' + s19("#5AB4EE", 6) + "/>"; }
  /* ---------- game 3: a kite with somebody on it ---------- */
  function kte65(h, c, k) { return gAt(0, 0, k || 1, '<path d="M0 -92 L84 -4 L0 92 L-84 -4Z" fill="' + c + '"' + s19("#1E2A4A", 6) + '/><path d="M0 -92 V92 M-84 -4 H84"' + s19("#fff", 4) + '/><path d="M0 92 q18 16 0 32 q-16 12 0 26" fill="none"' + s19("#1E2A4A", 5) + '/><path d="M-14 116 l28 14 v-14 l-28 14Z" fill="#fff"' + s19("#1E2A4A", 3) + "/>" + (h || "")); }
  var KA65 = {
    cat: [function () { return gAt(4, 34, 1.02, nap65("black")); }, function () { return gAt(-14, 34, 0.86, plyd65()); }],
    bird3: [function () { return gAt(-10, 34, 1, brd65({ sing: 1 })); }, function () { return '<g class="jmp65s">' + gAt(0, 36, 0.94, frog20({ arm: "up" })) + "</g>"; }],
    pig3: [function () { return '<g class="dan65">' + gAt(0, 34, 1.12, pig65()) + "</g>"; }, function () { return clb65(); }],
    sun: [function () { return gAt(0, -4, 1.1, '<g class="chm65">' + sun64s(0, 0, 1, 1) + "</g>"); }, function () { return bee34(0, 0, 1.9); }]
  }, KC65 = { cat: ["#FFC93C", "#7CC4EE"], bird3: ["#8CD86B", "#FFB3D1"], pig3: ["#7CC4EE", "#FFC93C"], sun: ["#4A90E2", "#8CD86B"] };
  // the bear claps: the two paws meet in front
  function clb65() { return gAt(0, 48, 0.9, who22("bear")("", "")) + '<path d="M-34 -6 l-12 -8 M34 -6 l12 -8 M0 -26 v-1"' + s19("#fff", 6) + '/><g class="clA65">' + '<path d="M-24 6 L-4 -2" ' + s19("#5A3410", 17) + '/><path d="M-24 6 L-4 -2"' + s19("#B5763A", 9) + "/></g>" + '<g class="clB65"><path d="M24 6 L4 -2"' + s19("#5A3410", 17) + '/><path d="M24 6 L4 -2"' + s19("#B5763A", 9) + "/></g>"; }
  function crg65(n) { return n === 0 ? R30(-28, 0, 56, 38, 4, "#fff", "#5B6B86", 5) + '<path d="M-27 2 L0 22 L27 2" fill="none"' + s19("#5B6B86", 4) + '/><path d="M0 34 C-12 24 -6 18 0 24 C6 18 12 24 0 34Z" fill="#E5324E"/>' : n === 1 ? gAt(0, 74, 0.72, fr59("Mo", { up: 1 })) : n === 2 ? gAt(0, 80, 0.68, fr59("Bolt", { up: 1 })) : gAt(0, 98, 1.25, hs64(0, 0, 1)) + gAt(0, 66, 0.36, fr59("Mia", { up: 1 })); }
  // two kites in the air, tied together with ", and"; what hangs on the string n; ya, yb: how high
  function kts65(id, n, ya, yb, u) {
    var A = KA65[id], C = KC65[id], xa = 168, xb = 432, m = 300, ys = Math.max(ya, yb) + 44; return '<path d="M' + xa + " " + (ya + 60) + " Q" + m + " " + (ys + 34) + " " + xb + " " + (yb + 60) + '" fill="none"' + s19("#7A3C00", 12) + '/><path d="M' + xa + " " + (ya + 60) + " Q" + m + " " + (ys + 34) + " " + xb + " " + (yb + 60) + '" fill="none"' + s19("#FFB04D", 6) + "/>" + (n < 0 ? "" : '<path d="M' + m + " " + (ys + 26) + " V" + (ys + 62) + '"' + s19("#7A3C00", 6) + "/>" + gAt(m, ys + 56, 0.9, crg65(n))) + gAt(xa, ya, 1, '<g class="kfl65">' + kte65(A[0](), C[0], 0.86) + "</g>") + gAt(xb, yb, 1, '<g class="kfl65 b">' + kte65(A[1](), C[1], 0.86) + "</g>") + gAt(m, ys + 16, 0.9, R30(-50, -22, 100, 44, 12, PR64.and[1], PR64.and[0], 5) + tt9(", and", 0, 10, 28, PR64.and[2], 800));
  }
  function wsk65(h) { return R30(0, 0, 600, 330, 0, "#A9DDF7") + cld64(70, 120, 0.7) + cld64(540, 108, 0.6) + cld64(310, 100, 0.4) + '<path d="M0 262 Q150 236 330 256 T600 250 V330 H0Z" fill="#8CCB6B"' + s19("#5FA344", 4) + "/>" + (h || ""); }
  /* ---------- game 4: the garden at dusk. Z the dogs [kind, place], lt the lit dogs, st the dog with the star, yw the dog that yawns ---------- */
  var DK65 = 0.66, GY65 = 246;
  function dps65(Z) { // where the dogs lie: [x, y, face]
    var n = {}, tot = {}; Z.forEach(function (z) { tot[z[1]] = (tot[z[1]] || 0) + 1; }); return Z.map(function (z, i) { var p = z[1], j = n[p] = (n[p] || 0) + 1, two = tot[p] > 1, d = two ? (j === 1 ? -1 : 1) : 0; if (p === "grass") return [90 + (j - 1) * 160, 240, 1]; if (p === "under the table") return [130 + d * 50, GY65, 1]; if (p === "on the bench") return [334 + d * 52, GY65 - 45, 1]; return [494 + (two ? d * 50 : 10), GY65 - 2, two && d < 0 ? -1 : 1]; });
  }
  function dgk65(z, o) { return sld65(z[0], o || {}); }
  function bnc65(w) { return R30(-w / 2, -44, w, 15, 5, "#C98A45", "#5A3410", 5) + '<path d="M' + (-w / 2 + 18) + " -28 V0 M" + (w / 2 - 18) + ' -28 V0"' + s19("#5A3410", 12) + "/>"; }
  function crw65() { return '<path d="M-92 -96 Q-112 -150 -60 -164 Q-36 -204 10 -188 Q66 -200 78 -156 Q110 -130 84 -96 Q0 -76 -92 -96Z" fill="#3F8F4E"' + s19("#1F5B33", 6) + "/>"; }
  function gdd65(Z, o) {
    o = o || {}; var P = dps65(Z), grass = Z[0][1] === "grass", K = grass ? 0.9 : DK65, dog = function (i) { var p = P[i], w = [(o.st === i ? 1 : 0), (o.yw === i ? 1 : 0)]; return '<g transform="translate(' + p[0] + " " + p[1] + ") scale(" + p[2] * K * (o.yt === i ? -1 : 1) + " " + K + ')">' + sld65(Z[i][0], { star: w[0], f: w[1] ? "o" : "" }) + "</g>"; }, of = function (q) { return Z.map(function (z, i) { return z[1] === q ? dog(i) : ""; }).join(""); };
    var h = R30(0, 0, 600, 330, 0, "#4A4C8C") + '<path d="M0 150 H600 V220 H0Z" fill="#8A6BA8"/>' + str65([[40, 104], [180, 116], [300, 100], [400, 122]]) + '<path d="M0 196 Q160 176 330 194 T600 188 V330 H0Z" fill="#3E7A56"/><path d="M0 232 H600 V330 H0Z" fill="#2F6B4A"/>';
    h += (o.lt || []).map(function (i) { var p = P[i]; return '<path d="M' + (o.lx === undefined ? p[0] - 12 : o.lx - 12) + " 122 h24 L" + (p[0] + 66) + " " + (p[1] + 4) + " H" + (p[0] - 66) + 'Z" fill="#FFE98A"/><ellipse cx="' + p[0] + '" cy="' + (p[1] + 2) + '" rx="66" ry="10" fill="#FFF3B0"/>'; }).join("");
    if (grass) h += gAt(494, GY65, 1, '<path d="M0 0 V-100"' + s19("#5A3410", 40) + '/><path d="M0 0 V-100"' + s19("#8A5628", 29) + "/>" + crw65()) + of("grass");
    else h += of("behind the tree") + gAt(494, GY65, 1, '<path d="M0 0 V-100"' + s19("#5A3410", 40) + '/><path d="M0 0 V-100"' + s19("#8A5628", 29) + "/>" + crw65()) + gAt(334, GY65, 1, bnc65(212)) + of("on the bench") + of("under the table") + gAt(130, GY65, 1, tab65(216, 80));
    return h;
  }
  // the poster on the tree: the dog with the star, large and clear
  function pst65n(Z, t) { var z = Z[t], p = z[1], d = function (x, y, k) { return gAt(x, y, k, sld65(z[0], { star: 1 })); }, h = p === "grass" ? d(0, 26, 0.86) : p === "under the table" ? d(-2, 34, 0.64) + gAt(0, 36, 1, tab65(120, 66)) : p === "on the bench" ? gAt(0, 38, 1, bnc65(128)) + d(0, -8, 0.7) : d(8, 34, 0.64) + gAt(0, 36, 1, '<path d="M0 0 V-44"' + s19("#5A3410", 28) + '/><path d="M0 0 V-44"' + s19("#8A5628", 18) + '/><path d="M-50 -38 Q-56 -72 0 -76 Q56 -72 50 -38 Q0 -28 -50 -38Z" fill="#3F8F4E"' + s19("#1F5B33", 4) + "/>"); return '<g transform="rotate(2)">' + R30(-72, -50, 144, 100, 5, "#FFF6DC", "#8A5628", 5) + '<path d="M-68 38 H68 V46 H-68Z" fill="#7ABB57"/>' + h + '<circle cy="-46" r="6" fill="#E5324E"' + s19("#8E1230", 3) + "/></g>"; }
  function lan65(x, on) { return '<path d="M' + x + ' 92 V104"' + s19("#1E2A4A", 5) + "/>" + gAt(x, 104, 1, '<path d="M-14 0 H14 L18 22 H-18Z" fill="' + (on ? "#FFE14D" : "#C9A93A") + '"' + s19("#5A3410", 5) + '/><path d="M-18 0 H18"' + s19("#5A3410", 6) + "/>"); }
  /* ---------- the pictures of the book, 600 x 330, the ground at 300 ---------- */
  function pcl65(x) { return '<path d="M' + x + ' 298 V130"' + s19("#5A3410", 11) + "/>" + gAt(x, 112, 0.5, clk65(13)); }
  function own65(a, b, c) { // a: tiny huge green; b: moon bed park; c: night lunch
    var p = pig65(); if (a === 2) p = p.replace(/#FFB3C7|#FFB0C6|#FFAFC4|#FFB1C6|#FFD6E2|#FF9BB5|#FF8FB0/g, "#8CD86B").replace(/#A83E62|#8E3A5C/g, "#2F7A2A"); var k = a === 0 ? 0.62 : a === 1 ? 2.4 : 1.6, P = function (x, y) { return '<g class="dan65">' + gAt(x, y, k, p) + "</g>"; }, T = c ? gAt(130, 300, 0.9, lun65(0)) + pcl65(490) : "";
    if (b === 0) return mns65((c ? gAt(150, 292, 0.7, lun65(0)) + pcl65(490) : gAt(480, 84, 0.8, '<path d="M0 -26 L7 -8 L26 -6 L12 6 L16 25 L0 14 L-16 25 L-12 6 L-26 -6 L-7 -8Z" fill="#FFE14D"/>')) + P(310, 292));
    if (b === 1) return room65(gAt(110, 110, 1, wnd65(!c)) + gAt(486, 100, 0.6, clk65(c ? 13 : 22)) + gAt(300, 300, 1.2, bed65(300)) + P(300, 236), c ? "" : "#B9B4DA");
    return prk63({ t: c ? "day" : "night" }) + (c ? T : gAt(490, 70, 1, mon65(28))) + P(310, 302);
  }
  var PC65 = {
    pig: function () { return prk63({}) + gAt(270, 302, 2.3, pig65({ sing: 1 })); },
    bird: function () { return prk63({}) + gAt(400, 302, 1.9, pig65()) + gAt(210, 280, 1, nst65() + gAt(0, 4, 0.82, brd65({ sing: 1 }))) + '<path d="M210 302 V330"' + s19("#5A3410", 12) + "/>"; },
    frog: function () { return P65.frogbed(); }, bear: function () { return P65.bearlunch().replace(/translate\(530[ ,]140\)/, "translate(486 110)").replace(/translate\(130[ ,]290\)/, "translate(160 290)"); },
    frog2: function () { return nig65(gAt(110, 70, 1, mon65(30)) + yrd65(1) + gAt(300, 304, 1.4, log65(210)) + gAt(290, 246, 1.25, frog20({ face: "sleep" })) + zzz64(356, 120, 1, "#FFE14D")); },
    band: function () { return prk63({}) + gAt(130, 250, 0.9, fnt65()) + gAt(300, 304, 1.55, ban65({ m: 1 })) + pcl65(500); },
    d1: function () { return gbk65(0); }, d2: function () { return gbk65(1); }, d3: function () { return gbk65(2); }, d4: function () { return gbk65(3); },
    own: function () { var e = my17.e || [0, 0, 0]; return own65(e[0], e[1], e[2]); }
  };
  ["cat", "bird3", "pig3", "sun"].forEach(function (k, i) { PC65[k] = function () { return wsk65(gAt(30, 0, 0.9, kts65(k, i, 120, 120))); }; });
  function gbk65(i) { var q = D.G4[i], z = q.Z[q.t], X = { grass: 1, "under the table": 1, "on the bench": 1, "behind the tree": 1 }, h = R30(0, 0, 600, 330, 0, "#4A4C8C") + str65([[110, 60], [240, 40], [380, 66], [500, 40]]) + '<path d="M0 230 Q300 206 600 230 V330 H0Z" fill="#2F6B4A"/><ellipse cx="300" cy="300" rx="190" ry="22" fill="#FFE98A"/>', d = function (x, y, k) { return gAt(x, y, k, sld65(z[0], { star: 1 })); }; return h + (z[1] === "grass" ? d(290, 302, 1.9) : z[1] === "under the table" ? d(290, 304, 1.25) + gAt(290, 304, 1.5, tab65(230, 104)) : z[1] === "on the bench" ? gAt(290, 304, 1.6, bnc65(200)) + d(290, 232, 1.3) : d(316, 302, 1.4) + gAt(290, 306, 1.5, '<path d="M0 0 V-100"' + s19("#5A3410", 40) + '/><path d="M0 0 V-100"' + s19("#8A5628", 29) + "/>" + crw65())); }
  var ORD65 = ["pig", "bird", "frog", "bear", "frog2", "band", "cat", "bird3", "pig3", "sun", "d1", "d2", "d3", "d4", "own"];
  function txo65(k) { if (k !== "own") return D.T[k]; var e = my17.e || [0, 0, 0]; return "The " + D.E[0][e[0]] + " pig dances " + D.E[1][e[1]] + " " + D.E[2][e[2]] + "."; }
  function vko65(k) { var e = my17.e || [0, 0, 0]; return k === "own" ? "o_" + e.join("") : k === "frog2" ? "a2_frogt" : k === "band" ? "a2_bandt" : (/^(pig|bird|frog|bear)$/.test(k) ? "a1_" : /^d/.test(k) ? "a4_" : "a3_") + k; }
  function pgo65(k) { return k ? { pic: PC65[k](), t: txo65(k) } : null; }
  function sprd65(j) { return opn65(pgo65(ORD65[2 * j]), j === 7 ? { pic: gdn65("") + gAt(300, 322, 1.35, pot65(my17.c || 0, my17.s || 0)) + gAt(300, 236, 1, plt65(66, { f: "happy", leaf: 2 })), t: "The End" } : pgo65(ORD65[2 * j + 1])); }
  /* ---------- 15 little pages on top: how full the book is ---------- */
  function sx65(i) { return 60 + i * 34; }
  function bar65(n) { var i, s = R30(3, 2, 594, 28, 13, "#FFF6DC", "#8A5628", 3) + gAt(24, 27, 0.3, pot65(my17.c || 0, my17.s || 0)) + gAt(576, 28, 0.125, bok65(my17.c || 0, my17.s || 0)); for (i = 0; i < 15; i++) s += gAt(sx65(i), 16, 1, R30(-9, -10, 18, 20, 3, i < n ? ["#BDF0F2", "#C9F2D6", "#FFE0B8", "#E0CCFF"][i < 4 ? 0 : i < 6 ? 1 : i < 10 ? 2 : 3] : "#fff", i < n ? "#1E2A4A" : "#C9B48A", 3) + (i < n ? '<path d="M-4 5 H4"' + s19("#1E2A4A", 2.4) + '/><circle cy="-3" r="3.4" fill="#1E2A4A"/>' : "")); return s; }
  function fst65(n, x, y, cb) { SFX.chime(); in28("sf", '<g id="s1">' + R30(-9, -10, 18, 20, 3, "#FFE14D", "#1E2A4A", 3) + "</g>"); run37(T(650), function (v) { pos40("s1", mix47(x, sx65(n), es39(v)), mix47(y, 16, es39(v)) - 26 * Math.sin(v * 3.14), mix47(3, 1, v)); }, function () { in28("sf", ""); in28("st", bar65(n + 1)); cb(); }); }
  /* ---------- a new page: the book comes up, the page turns, the picture lives in it; read once more; a tap goes on ---------- */
  function page65(k, cb) {
    var i = ORD65.indexOf(k), L = i % 2 === 0, j = i >> 1, my = run, done = 0; SFX.whoosh(); var A = L ? null : pgo65(ORD65[i - 1]), N = pgo65(k); in28("sf", '<rect id="pgt" width="600" height="330" fill="#fff" fill-opacity="0"/><g id="pgb"></g>');
    function dr(v, u) { in28("pgb", '<g transform="translate(300 ' + mix47(480, 184, es39(v)).toFixed(1) + ') scale(1.14)">' + opn65(L ? null : A, null) + "</g>"); }
    run37(T(450), function (v) { dr(v); }, function () { SFX.sld57(); in28("pgb", '<g transform="translate(300 184) scale(1.14)">' + opn65(L ? N : A, L ? null : N) + '<g id="pgf"></g></g>'); run37(T(450), function (v) { var w = 192 * Math.cos(v * 3.14); in28("pgf", v > 0.97 ? "" : '<path d="M0 -112 L' + w.toFixed(1) + " " + (-112 - 16 * Math.sin(v * 3.14)).toFixed(1) + " V" + (112 - 16 * Math.sin(v * 3.14)).toFixed(1) + ' L0 112Z" fill="#FFF3D6"' + s19("#5A3410", 4) + "/>"); }, function () { in28("pgf", ""); SFX.chime(); later(out, T(1900)); }); });
    function out() { if (done || my !== run) return; done = 1; in28("sf", ""); cb(); }
    $("pgt").addEventListener("click", function () { if (!locked()) out(); });
  }
