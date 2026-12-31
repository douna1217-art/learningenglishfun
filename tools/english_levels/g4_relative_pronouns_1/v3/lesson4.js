  /* ===================== The Robot Who Forgot Everyone: scenes of the lesson ===================== */
  var Q4 = { n: ["#1D5FB8", "#DCEBFF"], r: ["#C2255C", "#FFE0EA"], c: ["#1E7A40", "#DDF5E4"], v: ["#8A4B00", "#FFE9C2"], g: ["#8A93A5", "#EEF1F6"] };
  // a sentence, middle at (x, y). P: [[word(s), kind]]; lit: the kinds that are lit ("nrc"). noun and relative pronoun get their name below, the relative clause a bracket above
  function sen4(P, x, y, fs, lit, o) {
    o = o || {}; lit = lit || ""; var g = fs * 0.3, W = P.map(function (p) { return p[0] === "_" ? fs * 2 : wd20(p[0], fs); }), T = W.reduce(function (a, b) { return a + b; }, 0) + g * (P.length - 1), X = x - T / 2, h = "", c0 = null, c1 = 0, H = R30(x - T / 2 - 16, y - fs * 0.95, T + 32, fs * 1.5, 14, o.bg || "#fff", K19, 4);
    P.forEach(function (p, i) {
      var k = p[1], on = k && lit.indexOf(k) >= 0, C = Q4[k] || ["", ""], m = X + W[i] / 2;
      if (p[0] === "_") h += R30(X + 3, y - fs * 0.78, W[i] - 6, fs * 1.1, 8, "#FFF3B0", "#E0A500", 4);
      else { if (on) h += R30(X - 5, y - fs * 0.8, W[i] + 10, fs * 1.14, 9, C[1], C[0], 3); h += tt9(p[0], m, y + fs * 0.06, fs, on ? C[0] : K19, 800); }
      if ((k === "r" || k === "c") && lit.indexOf("c") >= 0) { if (c0 == null) c0 = X; c1 = X + W[i]; }
      if (on && !o.nolab && (k === "n" || k === "r")) { var t = k === "n" ? "noun" : "relative pronoun", w = wd20(t, 19) + 16; m = k === "n" ? X + W[i] - w / 2 + 2 : Math.max(m, X + w / 2 - 2); h += R30(m - w / 2, y + fs * 0.66, w, 27, 8, C[0], C[0], 1) + tt9(t, m, y + fs * 0.66 + 20, 19, "#fff", 700); }
      X += W[i] + g;
    });
    if (c0 != null && !o.nolab) { var a = y - fs * 1.12, q = (c0 + c1) / 2, z = wd20("relative clause", 19) + 18; h += '<path d="M' + (c0 - 4) + " " + (a + 6) + " V" + (a - 6) + " H" + (c1 + 4) + " V" + (a + 6) + '" fill="none"' + s19(Q4.c[0], 4) + "/>" + R30(q - z / 2, a - 34, z, 27, 8, Q4.c[0], Q4.c[0], 1) + tt9("relative clause", q, a - 14, 19, "#fff", 700); }
    return H + h;
  }
  function say4(t, x, y, fs, tx, ty) { var w = wd20(t, fs) + 32, a = tx > x ? 14 : -14; return '<path d="M' + (x + a - 10) + " " + (y + fs * 0.6) + " L" + tx + " " + ty + " L" + (x + a + 14) + " " + (y + fs * 0.6) + 'Z" fill="#fff"' + s19(K19, 4) + "/>" + R30(x - w / 2, y - fs, w, fs * 1.7, 16, "#fff", K19, 4) + '<path d="M' + (x + a - 7) + " " + (y + fs * 0.69) + " H" + (x + a + 11) + '"' + s19("#fff", 5) + "/>" + tt9(t, x, y + fs * 0.2, fs, K19, 800); }
  // a picture inside a frame; inner is drawn for 0..w, 0..h
  function win4(x, y, w, h, inner, k, bg) { return R30(x - 7, y - 7, w + 14, h + 14, 12, k || "#5B6B86", K19, 4) + '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' + R30(0, 0, w, h, 0, bg || "#CDEEFF") + inner + "</svg>"; }
  // looking out through the two round eyes of Bolt; u: how wide they are open
  function eye4(u, inner) { var r = 138, v = Math.max(0.01, r * u), e = function (x) { return "M" + (x - r) + " 165 A" + r + " " + v + " 0 1 0 " + (x + r) + " 165 A" + r + " " + v + " 0 1 0 " + (x - r) + " 165Z"; }; return inner + '<path fill-rule="evenodd" d="M0 0 H600 V330 H0Z ' + e(152) + " " + e(448) + '" fill="#131A30"/><path d="' + e(152) + " " + e(448) + '" fill="none"' + s19("#4AA9A7", 8) + "/>"; }
  function nnf4(x, y) { return R30(x - 53, y - 20, 106, 42, 6, "#2A0F18", "#FF5A6E", 3) + tt9("NAME", x, y - 2, 17, "#FF8C9A", 800) + tt9("NOT FOUND", x, y + 16, 17, "#FF8C9A", 800); }
  function frn4(n) { var A = [["Kim", 94, {}], ["Ben", 210, { face: "o" }], ["Lily", 390, {}], ["Leo", 506, { face: "o" }]]; return shp4({ plain: 1 }) + A.map(function (a, i) { return gAt(a[1], 306, 1.25, fr4(a[0], a[2])) + (i < n ? nnf4(a[1], 130) : ""); }).join(""); }
  function not4(t, x, y, a) { var w = wd20(t, 30) + 44; return '<g transform="translate(' + x + " " + y + ") rotate(" + (a || 0) + ')">' + R30(-w / 2, -36, w, 72, 4, "#FFF3B0", "#B58A00", 4) + '<circle cy="-28" r="7" fill="#E5533D"' + s19(K19, 3) + "/>" + tt9(t, 0, 16, 30, K19, 800) + "</g>"; }
  function one4(k) { return shp4({ plain: 1, dark: k === 1 }) + gAt(110, 316, 1.2, bolt4({ face: "lost" })) + (k >= 1 ? "" : ""); }
  // the control room inside Bolt: many gray screens and one big one
  function mem4(inner, o) {
    o = o || {}; var h = R30(0, 0, 600, 330, 0, "#1F2B52"), i, X = [[14, 14], [14, 92], [14, 170], [504, 14], [504, 92], [504, 170]];
    X.forEach(function (p, i) { h += R30(p[0], p[1], 82, 62, 8, i < (o.ok || 0) ? "#BFEFD0" : "#8A93A5", "#0E1430", 5) + tt9(i < (o.ok || 0) ? "✓" : "?", p[0] + 41, p[1] + 44, 38, i < (o.ok || 0) ? "#1E7A40" : "#4A5266", 800); });
    for (i = 0; i < 12; i++) h += '<circle cx="' + (30 + i * 49) + '" cy="312" r="7" fill="' + ["#FFD84D", "#E5533D", "#2FB36B"][i % 3] + '"/>';
    return h + win4(116, 18, 368, 172, gAt(30, 0, 0.836, inner), "#4AA9A7", "#EAF7FF");
  }
  function kimfix4(u) { return '<path d="M0 176 H368 V206 H0Z" fill="#8FD07A"/>' + gAt(176, 190, 1.22, fix4("Kim", u)); }
  function drm4(u) { var a = Math.abs(Math.sin(u * 6.283)), b = Math.abs(Math.cos(u * 6.283)), st = function (x, y, p, q) { return '<path d="M' + x + " " + y + " L" + p + " " + q + '"' + s19(K19, 9) + '/><path d="M' + x + " " + y + " L" + p + " " + q + '"' + s19("#F2C48B", 5) + "/>"; }, l = -44 - 16 * a, r = -44 - 16 * b;
    return fr4("Ben", { L: [-40, l], R: [40, r], face: "joy" }) + gAt(-26, -26, 0.9, thg4("drum")) + gAt(26, -26, 0.9, thg4("drum")) + st(-40, l, -16, -38 - 34 * a) + st(40, r, 16, -38 - 34 * b) + '<circle cx="-40" cy="' + l + '" r="6" fill="#F6C9A0"' + s19(K19, 2.6) + '/><circle cx="40" cy="' + r + '" r="6" fill="#F6C9A0"' + s19(K19, 2.6) + "/>"; }
  function drmS4(u) { return '<path d="M0 176 H368 V206 H0Z" fill="#E9B56B"/>' + gAt(184, 196, 1.45, drm4(u)); }
  function fedS4(u) { var t = Math.sin(u * 6.283) * 4; return '<path d="M0 176 H368 V206 H0Z" fill="#E9B56B"/>' + gAt(130, 196, 1.4, fr4("Ben", { R: [42, -26 + t], face: "" })) + gAt(202, 160 + t * 1.4, 0.7, thg4("bowl")) + gAt(268, 196, 1.35, cat4({})); }
  function tor4(x, y, tx, ty) { var a = Math.atan2(ty - y, tx - x) * 57.3; return '<g transform="translate(' + x + " " + y + ") rotate(" + a.toFixed(0) + ')">' + R30(-56, -11, 52, 22, 6, "#E5533D", K19, 4) + '<path d="M-4 -11 L14 -20 V20 L-4 11Z" fill="#FFD84D"' + s19(K19, 4) + "/></g>"; }
  // the sentence for the flashlight: three parts, the lit one is yellow
  var FL4 = [["Ben is", 96, 116], ["the boy", 220, 122], ["who feeds the cat", 424, 270]];
  function fls4(i) { var h = ""; if (i != null) { var f = FL4[i]; h += '<path d="M300 306 L' + (f[1] - f[2] / 2) + " 262 H" + (f[1] + f[2] / 2) + 'Z" fill="#FFF3B0"/>'; } h += FL4.map(function (f, j) { return R30(f[1] - f[2] / 2, 228, f[2], 48, 12, i === j ? "#FFF3B0" : "#fff", i === j ? "#E0A500" : "#8FA0BA", i === j ? 6 : 3) + tt9(f[0], f[1], 262, 31, K19, 800); }).join(""); return h + (i == null ? tor4(300, 306, 300, 200) : tor4(300, 306, FL4[i][1], 262)); }
  // the TV studio; B: the spotlights [x, ...]
  function tvs4(B, h) { var i, c = ""; for (i = 0; i < 9; i++) c += '<path d="M' + i * 70 + " 0 H" + (i * 70 + 70) + " V236 H" + i * 70 + 'Z" fill="' + (i % 2 ? "#5B2A86" : "#4A2070") + '"/>'; return c + (B || []).map(function (x) { return '<path d="M' + (x < 200 ? 110 : x < 400 ? 290 : 470) + " 16 H" + (x < 200 ? 130 : x < 400 ? 310 : 490) + " L" + (x + 88) + " 292 H" + (x - 88) + 'Z" fill="#F7E08A"/>'; }).join("") + '<path d="M0 236 H600 V330 H0Z" fill="#2A1548"/>' + (B || []).map(function (x) { return '<ellipse cx="' + x + '" cy="294" rx="92" ry="24" fill="#FFF3B0"/>'; }).join("") + R30(0, 0, 600, 14, 0, "#1A0D2E") + [120, 300, 480].map(function (x) { return R30(x - 16, 4, 32, 22, 6, "#8FA0BA", K19, 4); }).join("") + h; }
  function gir4(u, o) { o = o || {}; return gAt(104, 298, 1.18, rid4("Kim", u, { hat: "#E5533D" })) + gAt(310, 298, 1.18, rid4("Ava", u, { bike: "#2F6FD6" })) + gAt(505, 300, 1.3, chr4() + fr4("Lily", { sit: 1, L: [-16, -54], R: [16, -54] }) + gAt(0, -52, 0.86, thg4("book"))) + (o.nam ? ["Kim", "Ava", "Lily"].map(function (n, i) { return gAt([104, 310, 505][i], 316, 1, tag40(n, { fs: 20 })); }).join("") : ""); }
  function two4(n) { // the two questions
    function b(i, y, t, h) { return R30(40, y, 520, 118, 18, "#fff", ["#C2255C", "#1E7A40"][i], 6) + '<circle cx="84" cy="' + (y + 59) + '" r="27" fill="' + ["#C2255C", "#1E7A40"][i] + '"/>' + tt9(i + 1, 84, y + 71, 34, "#fff", 800) + tx30(t, 128, y + 71, 34) + h; }
    return R30(0, 0, 600, 330, 0, "#4A2070") + (n > 0 ? b(0, 32, "Person or thing?", gAt(446, 142, 0.82, fr4("Leo")) + gAt(512, 138, 0.8, thg4("clock"))) : "") + (n > 1 ? b(1, 178, "Only one?", '<path d="M418 190 h24 l26 92 h-76Z" fill="#F7E08A"/>' + gAt(430, 288, 0.78, fr4("Kim", { hat: "#E5533D" }))) : "");
  }
  // the comic page: left the Chinese order, right the English order
  function cmc4(n) {
    var L = "", R = ""; function pn(x, bg) { return R30(x, 20, 276, 290, 4, bg, K19, 6); }
    if (n > 0) L = R30(26, 226, 128, 56, 10, Q4.c[1], Q4.c[0], 4) + tt9("修自行车的", 90, 262, 23, Q4.c[0], 800) + '<path d="M160 254 h22 m-9 -9 l9 9 l-9 9" fill="none"' + s19(K19, 5) + "/>" + R30(192, 226, 78, 56, 10, Q4.n[1], Q4.n[0], 4) + tt9("女孩", 231, 262, 23, Q4.n[0], 800);
    if (n > 1) R = R30(322, 226, 82, 56, 10, Q4.n[1], Q4.n[0], 4) + tt9("the girl", 363, 261, 21, Q4.n[0], 800) + '<path d="M410 254 h20 m-8 -9 l8 9 l-8 9" fill="none"' + s19(K19, 5) + "/>" + R30(438, 226, 142, 56, 10, Q4.c[1], Q4.c[0], 4) + tt9("who fixes bikes", 509, 261, 19, Q4.c[0], 800);
    return R30(0, 0, 600, 330, 0, "#FFC928") + pn(14, "#FFE3EA") + pn(310, "#D9F0FF") + tt9("中文", 60, 54, 22, K19, 800) + tt9("English", 366, 54, 22, K19, 800) + gAt(144, 212, 1.05, fix4("Kim", 0.2)) + gAt(440, 212, 1.05, fix4("Kim", 0.2)) + L + R;
  }
  // the page that Mo mixed up: the clause has to go behind the noun
  function mix4(k) { return R30(0, 0, 600, 330, 0, "#FFC928") + R30(14, 14, 572, 302, 4, "#D9F0FF", K19, 6) + (k ? gAt(220, 196, 1.2, fr4("Ben", { R: [42, -26] })) + gAt(281, 164, 0.62, thg4("bowl")) + gAt(340, 196, 1.2, cat4({})) : gAt(230, 196, 1.2, fr4("Ben", { face: "sad" })) + gAt(400, 196, 1.2, cat4({})) + gAt(520, 196, 1.2, np23(mo(0, 0, 1)))) + (k ? "" : R30(252, 224, 130, 58, 10, Q4.n[1], Q4.n[0], 4) + tt9("the boy", 317, 262, 29, Q4.n[0], 800) + R30(392, 224, 180, 58, 10, "#fff", "#8FA0BA", 5)); }
  function cls4() { return R30(28, 224, 214, 58, 10, Q4.c[1], Q4.c[0], 5) + tt9("who feeds the cat", 135, 261, 24, Q4.c[0], 800); }
  // the pantry; o.lit, o.u ticking, o.cake: 1 crumbs, o.h
  function pan4(o) {
    o = o || {}; var n = !o.lit, W = n ? "#0F1426" : "#FFE9C8", h = R30(0, 0, 600, 330, 0, W), S = n ? "#1B2138" : "#C98A45", E = n ? "#2A3252" : "#8A5A20", i;
    [96, 176].forEach(function (y) { h += R30(20, y, 420, 13, 3, S, E, 4); });
    for (i = 0; i < 6; i++) h += R30(36 + i * 68, 56, 38, 40, 7, n ? "#1B2138" : ["#E5533D", "#5DB85A", "#FFD84D", "#4FA3F0", "#F27BB0", "#F08A24"][i], E, 4) + R30(36 + i * 68, 46, 38, 11, 3, n ? "#222A48" : "#fff", E, 3);
    for (i = 0; i < 4; i++) h += '<path d="M' + (44 + i * 96) + " 176 v-34 q0 -10 10 -12 v-12 h16 v12 q10 2 10 12 v34Z" + '" fill="' + (n ? "#1B2138" : ["#BFE3A8", "#F7C6D9", "#FFE08A", "#BBD9F7"][i]) + '"' + s19(E, 4) + "/>";
    h += R30(0, 268, 600, 62, 0, n ? "#171C30" : "#D9A25F") + '<path d="M0 268 H600"' + s19(E, 6) + "/>" + R30(500, 104, 44, 62, 8, n ? "#2A3252" : "#fff", n ? "#5B6B9A" : K19, 4) + R30(513, o.lit ? 112 : 136, 18, 24, 4, o.lit ? "#FFD84D" : "#8FA0BA", K19, 3);
    return h + (o.h || "");
  }
  function tck4(x, y, n) { return tt9("tick", x, y, 30, "#FFD84D", 800) + (n > 1 ? tt9("tick", x + 74, y - 26, 26, "#FFD84D", 800) : ""); }
  function crm4(x, y) { return gAt(x, y, 1, '<ellipse rx="60" ry="11" fill="#fff"' + s19(K19, 4) + "/>" + [[-34, -3], [-12, 1], [4, -4], [22, 1], [36, -3], [-22, 3]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.500" fill="#F2A8C0"' + s19("#A83E62", 2) + "/>"; }).join("")); }
  function crmD4() { return din51({}) + [[-17, -60, 6], [-10, -54, 5], [15, -56, 6], [20, -63, 4.5]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#fff"' + s19("#C9A0B0", 2) + "/>"; }).join(""); }
  function rul4(n) { // person: who; thing or animal: which, that
    function col(x, c, t, h, w) { return R30(x, 22, 272, 286, 18, "#fff", c, 6) + tt9(t, x + 136, 60, 26, K19, 800) + h + R30(x + 24, 226, 224, 66, 14, c, c, 2) + tt9(w, x + 136, 271, 35, "#fff", 800); }
    return R30(0, 0, 600, 330, 0, "#FFE9C8") + col(18, "#C2255C", "person", gAt(98, 206, 1.05, fr4("Kim")) + gAt(210, 206, 1.05, fr4("Leo")), n > 0 ? "who" : "?") + col(310, "#1D5FB8", "thing or animal", gAt(390, 206, 0.76, box4({ tick: 1, u: 0.1 })) + gAt(514, 206, 1.4, cat4({})), n > 1 ? "which / that" : "?");
  }
  // the clock who rings: it grows legs and a school bag
  function clw4(u) { return u ? gAt(0, -34, 1, thg4("clock")) + lim4(-10, -36, -12 + 12 * Math.sin(u * 12), -4, "#33437F", 8, 18, -1) + lim4(10, -36, 12 - 12 * Math.sin(u * 12), -4, "#33437F", 8, 18, 1) + R30(-52, -84, 20, 40, 8, "#4FA3F0", K19, 4) + '<circle cx="-9" cy="-42" r="4" fill="' + K19 + '"/><circle cx="9" cy="-42" r="4" fill="' + K19 + '"/>' : thg4("clock"); }
  function bll4(x, y) { return gAt(x, y, 1, '<path d="M-44 0 H44 Q40 -46 0 -48 Q-40 -46 -44 0Z" fill="#FFC928"' + s19(K19, 5) + "/>" + R30(-52, -4, 104, 15, 6, "#8E2415", K19, 4) + '<circle cy="-54" r="9" fill="#E5533D"' + s19(K19, 4) + "/>"); }
  // the sentence factory: gears, a belt
  function fct4(a, h) { function gr(x, y, r, c, d) { var i, s = ""; for (i = 0; i < 8; i++) s += '<rect x="-7" y="' + (-r - 10) + '" width="14" height="16" rx="3" fill="' + c + '" transform="rotate(' + i * 45 + ')"/>'; return '<g transform="translate(' + x + " " + y + ") rotate(" + d + ')">' + s + '<circle r="' + r + '" fill="' + c + '"/><circle r="' + r * 0.36 + '" fill="#DDE6F2"/></g>'; } var i, b = ""; for (i = 0; i < 10; i++) b += '<circle cx="' + (30 + i * 60) + '" cy="306" r="12" fill="#8FA0BA"' + s19(K19, 4) + "/>"; return R30(0, 0, 600, 330, 0, "#DDE6F2") + gr(56, 50, 32, "#B4C3D9", a) + gr(120, 84, 20, "#C6D2E4", -a * 1.6) + gr(552, 58, 36, "#B4C3D9", -a) + R30(0, 282, 600, 46, 0, "#5B6B86") + '<path d="M0 284 H600"' + s19(K19, 8) + "/>" + b + h; }
  // a word that sits on a chair or stands beside it
  function wrp4(t, c, sit) { var w = wd20(t, 28) + 26; return (sit ? "" : lim4(-10, -34, -12, -4, c, 7, 18, 1) + lim4(10, -34, 12, -4, c, 7, 18, -1)) + R30(-w / 2, -74, w, 44, 12, "#fff", c, 5) + tt9(t, 0, -42, 28, c, 800) + (sit ? lim4(-10, -30, -14, -4, c, 7, 16, 1) + lim4(10, -30, 14, -4, c, 7, 16, -1) : ""); }
  function chp4(k, u) { // k: 0 two sentences, 1 it and which at one chair, 2 it leaves (u), 3 done
    var s = k === 0 ? sen4([["Mia opens the box.", ""]], 190, 78, 27, "") + sen4([["It ticks.", "r"]], 478, 78, 27, "") : k === 3 ? sen4([["Mia opens the", ""], ["box", "n"], ["which", "r"], ["ticks", "c"], [".", ""]], 300, 92, 31, "nrc") : sen4([["Mia opens the box", ""], ["_", ""], ["ticks.", ""]], 300, 78, 31, "");
    var pic = k === 0 || k === 3 ? gAt(180, 278, 1.15, sd4("Mia", { R: [42, -58], L: [38, -50] })) + gAt(292, 278, 1.05, box4({ tick: 1, u: u || 0 })) : gAt(300, 278, 1.1, chr4());
    return fct4((u || 0) * 180, s + pic + (k === 1 ? gAt(180, 278, 1.15, wrp4("it", "#8A4B00")) + gAt(420, 278, 1.15, wrp4("which", Q4.r[0])) : k === 2 ? gAt(180 - 260 * u, 278, 1.15, wrp4("it", "#8A4B00")) + gAt(300, 262, 1.1, wrp4("which", Q4.r[0], 1)) : ""));
  }
  function vrb4(k) { var P = k < 2 ? [["The", ""], ["girl", "n"], ["who fixes" + (k ? " bikes" : ""), "c"]].concat(k ? [] : [["bikes", "g"]], [["is", "v"], ["my friend.", ""]]) : null; return fct4(0, sen4(P, 300, 92, 28, k ? "ncv" : "gv", { nolab: k ? 0 : 1 }) + gAt(214, 278, 1.05, fix4("Kim", 0.2)) + gAt(480, 278, 0.8, bolt4({}))); }
  function isa4(w) { return fct4(0, sen4([["The", ""], ["girl", "n"], ["who has two cats", "c"], [w ? w : "_", "v"], ["happy.", ""]], 300, 78, 28, w ? "nv" : "", { nolab: 1 }) + gAt(210, 278, 1.2, fr4("Lily", { face: "joy" })) + gAt(110, 278, 1.05, cat4({})) + gAt(306, 278, 1.05, cat4({ c: "#B9C2D0" }))); }
  // wrong picks: with "are" the cats think that they are meant; with "it" the sentence breaks in two
  function are4() { return fct4(0, sen4([["The", ""], ["girl who has two", ""], ["cats", "n"], ["are", "v"], ["happy.", ""]], 300, 78, 28, "nv", { nolab: 1 }) + gAt(210, 278, 1.2, fr4("Lily", { face: "sad" })) + gAt(110, 268, 1.05, cat4({})) + gAt(306, 268, 1.05, cat4({ c: "#B9C2D0" })) + '<path d="M66 190 L54 178 M110 182 V166 M154 190 L166 178 M262 190 L250 178 M306 182 V166 M350 190 L362 178"' + s19("#E0A500", 6) + "/>"); }
  function brk4() { return fct4(0, '<g transform="rotate(-5 170 90)">' + sen4([["Mia opens the box", ""]], 170, 92, 29, "") + '</g><g transform="rotate(6 470 90)">' + sen4([["it ticks.", ""]], 470, 92, 29, "") + '</g><path d="M326 48 L340 74 L322 92 L338 122" fill="none"' + s19("#E5533D", 7) + "/>" + gAt(300, 278, 1.1, chr4()) + gAt(300, 262, 1.1, wrp4("it", "#8A4B00", 1)) + gAt(420, 278, 1.15, wrp4("which", Q4.r[0]))); }
  // the film: black and white by changing every colour
  function gry4(h) { return h.replace(/#([0-9A-Fa-f]{6})\b/g, function (m, c) { var v = Math.round(parseInt(c.slice(0, 2), 16) * 0.3 + parseInt(c.slice(2, 4), 16) * 0.59 + parseInt(c.slice(4), 16) * 0.11), s = ("0" + v.toString(16)).slice(-2); return "#" + s + s + s; }); }
  var SU4 = [["Mia", [1, 0, 1]], ["Ben", [1, 0, 0]], ["Mo", [1, 1, 0]], ["Dino", [1, 1, 1]], ["Kim", [0, 1, 1]]];
  function who4(w, o) { return w === "Mo" ? np23(mo(0, 0, 0.92)).replace(' id="mo"', "") : w === "Dino" ? gAt(0, 0, 0.86, din51(o || {})) : fr4(w, o); }
  function hid4() { return '<circle cy="-4" r="19" fill="#F6C9A0"' + s19(K19, 3.4) + '/><circle cx="-7" cy="-9" r="5.500" fill="#fff"' + s19(K19, 2.6) + '/><circle cx="7" cy="-9" r="5.500" fill="#fff"' + s19(K19, 2.6) + '/><circle cx="-6" cy="-9" r="2.400" fill="' + K19 + '"/><circle cx="8" cy="-9" r="2.400" fill="' + K19 + '"/>' + R30(-27, 0, 54, 25, 3, "#B9763A", K19, 3.6) + '<path d="M-27 12 H27"' + s19(K19, 2.6) + "/>"; }
  // gone: the names that have left; row: the clue that is lit
  function sus4(gone, row, mk) { var h = R30(0, 0, 600, 330, 0, "#C9CCD2") + '<path d="M0 158 H600 V200 H0Z" fill="#9A9FA8"/>', r;
    if (row >= 0) { var T = ["the friend who painted", "the friend who painted and ate a banana", "the friend who painted, ate a banana, and played hide-and-seek"][row]; h += R30(6, 4, 588, 40, 10, "#fff", K19, 4) + tt9(T, 300, 32, [27, 26, 19.5][row], K19, 800); }
    SU4.forEach(function (s, i) { var x = 118 + i * 104, out = gone.indexOf(s[0]) >= 0; h += R30(x - 48, 50, 96, 126, 8, out ? "#8A8F99" : "#F4F5F7", K19, 4) + (out ? "" : '<svg x="' + (x - 45) + '" y="52" width="90" height="104" viewBox="0 0 90 104">' + gAt(45, 101, 0.76, who4(s[0], { face: "o" })) + "</svg>") + tt9(s[0], x, 172, 18, K19, 800); });
    ["brush", "banana", "hide"].forEach(function (k, j) { var y = 202 + j * 45; h += R30(8, y - 21, 584, 42, 8, row === j ? "#FFFFFF" : "#DADDE2", K19, row === j ? 5 : 3) + gAt(36, y, k === "hide" ? 0.72 : 0.9, k === "hide" ? hid4() : k === "brush" ? '<g transform="rotate(50) translate(0 6)">' + thg4(k) + "</g>" : thg4(k)); if (j <= row) SU4.forEach(function (s, i) { var x = 118 + i * 104; h += s[1][j] ? '<path d="M' + (x - 13) + " " + y + ' l9 10 l17 -20" fill="none"' + s19("#1E2A4A", 7) + "/>" : '<path d="M' + (x - 10) + " " + (y - 10) + " l20 20 m0 -20 l-20 20" + '"' + s19("#8A8F99", 5) + "/>"; }); });
    (mk || []).forEach(function (i) { h += '<circle cx="' + (118 + i * 104) + '" cy="' + (202 + row * 45) + '" r="20" fill="none"' + s19(K19, 6) + "/>"; });
    return gry4(h);
  }
  // last night: Dino hides behind Bolt and leans on the button; u 0..1, c: in colour
  function ngt4(u, c) { var h = shp4({ dark: 1 }) + gAt(420 - 50 * u, 318, 1.1, din51({ L: [-52 - 10 * u, -52], face: "" })) + gAt(300, 318, 1.12, bolt4({ face: u > 0.9 ? "lost" : "" })) + '<circle cx="349" cy="262" r="9" fill="' + (u > 0.9 ? "#FFD84D" : "#E5533D") + '"' + s19(K19, 3) + "/>" + gAt(110, 318, 1.15, fr4("Kim", { L: [-7, -86], R: [7, -86] })); return c ? h : gry4(h); }
  function flt4(u) { var m = [[70, 70, gAt(0, 26, 0.42, fr4("Kim"))], [176, 50, gAt(0, 12, 0.42, thg4("clock"))], [420, 54, gAt(0, 22, 0.55, cat4({}))], [528, 84, gAt(0, 26, 0.42, fr4("Leo"))]]; return shp4({ plain: 1 }) + m.map(function (p, i) { return gAt(p[0], p[1] + 10 * Math.sin(u * 6.283 + i), 1, bub4(40, p[2])); }).join("") + gAt(230, 320, 1.1, bolt4({ face: "lost" })) + gAt(390, 320, 1.2, din51({ L: [-40, -70], R: [40, -70] })); }
  function hero4() { return '<svg viewBox="0 0 600 330">' + shp4({ plain: 1 }) + gAt(76, 320, 1.25, fr4("Kim", { face: "o" })) + gAt(176, 320, 1.25, fr4("Ben", { R: [38, -92] })) + gAt(320, 318, 1.55, bolt4({ face: "lost" })) + gAt(454, 320, 1.25, fr4("Ava", { face: "o" })) + gAt(546, 322, 1.2, cat4({})) + "</svg>"; }
  function pst4() {
    function row(n, k, a, b) { return '<div class="prow r4" id="pr_' + n + '" style="border-color:' + Q4[k][0] + ';background:#fff"><span class="m4" style="color:' + Q4[k][0] + '">' + a + '</span><span class="x4">' + b + "</span></div>"; }
    function i(k, t) { return '<b style="color:' + Q4[k][0] + '">' + t + "</b>"; }
    $("poster").innerHTML = '<div class="zhead">RELATIVE CLAUSES</div>' + row(1, "c", "noun + relative clause", "the " + i("n", "girl") + " " + i("c", "who fixes bikes")) + row(2, "r", "person → who", "the boy " + i("r", "who") + " feeds the cat") + row(3, "n", "thing, animal → which, that", "the box " + i("r", "which") + " ticks<br>the box " + i("r", "that") + " ticks") + row(4, "c", "Does it fit only one?", "the girl " + i("c", "who wears a red hat")) + row(5, "v", "The verb goes with the noun.", "The " + i("n", "girl") + " who has two cats " + i("v", "is") + " happy.");
  }
