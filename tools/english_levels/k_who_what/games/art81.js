  /* ===================== Knock, Knock! Who Is It?: art of the four games, prefix 81 (needs knock.js 80, fox.js 78, act.js 72, art69.js) ===================== */
  WHO72.sam = { a: "#58B96A", b: "#58B96A", l: "#33437F", s: "#8A5A3C", h: "#1E1A24", f: "#fff" };
  WHO72.zoe = { a: "#F2A21D", b: "#F2A21D", l: "#5A3FA0", s: "#F6C9A0", h: "#E9B93C", f: "#fff", g: 1 };
  var CO81 = { who: "#D9381E", what: "#1F6FD0" }, WQ81 = { who: "Who?", what: "What?" };
  var NM81 = { mia: "Mia", ben: "Ben", sam: "Sam", zoe: "Zoe", gpa: "Grandpa", gma: "Grandma", bak: "baker", mal: "mail carrier", leo: "Leo", kim: "Kim", clock: "clock", chair: "chair", plant: "plant", lamp: "lamp", parcel: "parcel", box: "box", kite: "kite", drum: "drum", balloons: "balloons" };
  function pp81(w) { return !!WHO72[w]; }
  function big81(w) { return w === "gpa" || w === "gma" || w === "bak" || w === "mal"; }
  // a person or a thing, bottom at (0, 0); every one about 96 high at K81
  var K81 = { clock: 1.4, chair: 1, plant: 1.16, lamp: 1.06, parcel: 1.16, box: 0.98, kite: 1.1, drum: 1.16, balloons: 0.86 };
  function one81(w, v, o) { return pp81(w) ? per80(w, v || "stand", o || {}) : tng80(w, o); }
  function siz81(w, h) { return pp81(w) ? h / (big81(w) ? 152 : 112) : K81[w] * h / 96; }
  SFX.knk81 = function () { [0, 0.2, 0.5, 0.7].forEach(function (t) { bz(150, t, 0.07, "triangle", 0.5); bz(95, t, 0.09, "sine", 0.5); bz(420, t, 0.02, "square", 0.08); }); };
  SFX.rng81 = function () { for (var i = 0; i < 9; i++) bz(i % 2 ? 1760 : 2093, i * 0.07, 0.07, "square", 0.07); };
  SFX.buz81 = function () { for (var i = 0; i < 8; i++) bz(330 + 60 * (i % 3), i * 0.06, 0.06, "triangle", 0.18); };
  SFX.drm81 = function () { [0, 0.2, 0.3, 0.5].forEach(function (t, i) { bz(i % 2 ? 190 : 120, t, 0.16, "sine", 0.6); bz(260, t, 0.05, "triangle", 0.2); }); };
  // the word, only after a right pick: the question word in its colour, the answer beside it
  function tag81(k, w, x, y, s) { var a = wd20(WQ81[k], 30) + 26, b = wd20(NM81[w], 34) + 30, W = a + b; return gAt(Math.max(W * (s || 1) / 2 + 6, Math.min(594 - W * (s || 1) / 2, x)), y, s || 1, '<g class="pop69">' + R30(-W / 2, -26, W, 52, 12, "#fff", CO81[k], 5) + '<path d="M' + -W / 2 + " -26 h" + a + " v52 h" + -a + 'Z" fill="' + CO81[k] + '"/>' + tt9(WQ81[k], -W / 2 + a / 2, 10, 30, "#fff", 800) + tt9(NM81[w], -W / 2 + a + b / 2, 11, 34, "#1E2A4A", 800) + "</g>"); }
  function yes81(it) { ok31('<span class="wd69"><b style="color:' + CO81[it.k] + '">' + WQ81[it.k] + "</b> " + it.vt.split(" ")[0] + " " + NM81[it.id] + "</span>"); }

  /* ---------- game 1: the dark truck, wide open at the back; the light shines through the blankets ---------- */
  var XT81 = [214, 363, 512], YT81 = 282, BC81 = ["#8E7BE0", "#5FB7E8", "#F59AB5"];
  function yrd81() { return R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(70, 66, 0.6, "#fff") + R30(0, 210, 600, 130, 0, "#8FCB74", "#4E8F45", 4); }
  // in: what is in the dark
  function trk81(h) {
    return R30(166, 296, 40, 30, 8, "#2A2F45", K19, 5) + R30(530, 296, 40, 30, 8, "#2A2F45", K19, 5) + R30(134, 34, 464, 270, 10, "#E8743B", K19, 6) + '<svg x="146" y="46" width="440" height="244" viewBox="146 46 440 244"><rect x="146" y="46" width="440" height="244" fill="#1B2145"/>' + (h || "") + "</svg>" + R30(146, 46, 440, 244, 4, "none", K19, 5) + R30(150, 292, 26, 9, 3, "#FFE14D", K19, 2.6) + R30(556, 292, 26, 9, 3, "#FFE14D", K19, 2.6);
  }
  function rmp81() { return '<path d="M146 292 H206 L150 330 H70Z" fill="#B9C3D6"' + s19(K19, 5) + '/><path d="M134 302 H188 M112 314 H172"' + s19("#7F8BA6", 4) + "/>"; }
  function flr81() { return '<path d="M146 262 H586 V290 H146Z" fill="#10142E"/>'; }
  // one blanket over somebody or something; on: the light is on it
  function bln81(i, w, on) {
    var c = on ? BC81[i] : "#39427A", k = on ? K19 : "#0E1230", d = "M-64 0 Q-62 -52 -46 -86 Q-32 -118 0 -118 Q32 -118 46 -86 Q62 -52 64 0 Q48 8 32 0 Q16 8 0 0 Q-16 8 -32 0 Q-48 8 -64 0Z";
    return '<path d="' + d + '" fill="' + c + '"' + s19(k, 4.5) + "/>" + (on ? gAt(0, -5, siz81(w, 92), shd80(one81(w, "stand", { still: 1 }), "#3A2F78")) : '<path d="M-38 -70 Q-34 -34 -46 -10 M36 -74 Q34 -36 44 -12 M-4 -108 Q-8 -60 0 -14" fill="none"' + s19("#2C3466", 4) + "/>");
  }
  // the light: a round spot at (x, y) and its beam from the torch
  var TR81 = [152, 262];
  function spt81(x, y) { return '<path d="M' + TR81[0] + " " + TR81[1] + " L" + x.toFixed(1) + " " + (y - 74).toFixed(1) + " V" + (y + 74).toFixed(1) + 'Z" fill="#7C7A66"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="80" fill="#FFEFB0"/>'; }
  function trc81(a) { return '<g transform="translate(140 262) rotate(' + a.toFixed(1) + ')">' + R30(-14, -6, 20, 12, 4, "#E5324E", K19, 3) + '<path d="M6 -7 L18 -11 V11 L6 7Z" fill="#FFC93C"' + s19(K19, 3) + "/></g>" + '<circle cx="136" cy="264" r="6" fill="#F6C9A0"' + s19(K19, 2.6) + "/>"; }
  // who stands outside: Grandpa, Kim with the torch, and the children who are found
  var HP81 = { mia: [58, 326], ben: [20, 326] };
  function out81(r, g) { return (g === 0 ? "" : gAt(38, 250, 0.72, per80("gpa", g === 2 ? "hold" : "stand", g === 2 ? { h: gAt(0, 18, 0.62, tng80("lamp")) } : {}))) + gAt(102, 322, 0.86, per80("kim", "knock", { still: 1 })) + (r > 0 ? gAt(HP81.mia[0], HP81.mia[1], 0.7, per80("mia", "stand")) : "") + (r > 1 ? gAt(HP81.ben[0], HP81.ben[1], 0.7, per80("ben", "stand")) : ""); }

  /* ---------- game 2: the house, Kim above at a little window, Leo behind the poster ---------- */
  var XH81 = [74, 222, 370], YH81 = 298, PO81 = [522, 236];
  function win81(x, w, h) { return R30(x - w / 2, 118, w, 126, 4, "#5A7BB0", K19, 5) + '<svg x="' + (x - w / 2 + 3) + '" y="121" width="' + (w - 6) + '" height="120" viewBox="' + (x - w / 2 + 3) + " 121 " + (w - 6) + ' 120">' + h + "</svg>" + '<path d="M' + (x - w / 2 - 8) + " 246 H" + (x + w / 2 + 8) + '"' + s19(K19, 13) + '/><path d="M' + (x - w / 2 - 7) + " 246 H" + (x + w / 2 + 7) + '"' + s19("#fff", 6) + "/>"; }
  function dr81(x, w) { return R30(x - w / 2, 112, w, 178, 5, "#2F7FD9", K19, 5) + R30(x - w / 2 + 12, 128, w - 24, 54, 4, "#5B9BE6", "#1E4A8A", 4) + '<circle cx="' + (x + w / 2 - 12) + '" cy="210" r="6" fill="#FFC93C"' + s19(K19, 3) + "/>"; }
  // where the three are: 1 and 2: at the door, 3: at the window (round 3: 1 at the door, 2 and 3 at the window)
  function hou81(r, A, o) {
    var W = r === 2 ? 1 : 0, s = R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(520, 60, 0.6, "#fff") + R30(0, 268, 600, 70, 0, "#8FCB74", "#4E8F45", 4) + R30(-10, 32, 452, 262, 4, "#FFD9A0", K19, 5) + '<path d="M-10 34 H456" ' + s19("#B5432C", 12) + "/>";
    function a(i) { var w = A[i], h = o && o[i] != null ? o[i] : one81(w); return h; }
    s += W ? dr81(74, 92) + win81(296, 268, gAt(222, 243, 1.24, a(1)) + gAt(370, 262, 0.86, a(2))) : dr81(148, 92) + win81(370, 122, gAt(370, pp81(A[2]) ? 262 : 243, pp81(A[2]) ? 0.86 : 1.24, a(2)));
    s += R30(-6, 288, W ? 150 : 296, 14, 3, "#C9CEDA", K19, 4); (W ? [0] : [0, 1]).forEach(function (i) { s += gAt(XH81[i], YH81, pp81(A[i]) ? 0.98 : 1.24, a(i)); });
    return s + kiw81();
  }
  // Kim at the little window above
  function kiw81() { return R30(182, 40, 84, 66, 4, "#5A7BB0", K19, 5) + '<svg x="185" y="43" width="78" height="60" viewBox="185 43 78 60">' + gAt(207, 124, 0.72, per80("kim", "ear", { still: 1 })) + "</svg>" + '<path d="M176 108 H272"' + s19(K19, 10) + '/><path d="M177 108 H271"' + s19("#fff", 4.500) + "/>"; }
  var ST81 = [243, 64, 470, 138];
  function pic81(w, o) { return gAt(0, 0, siz81(w, 62), one81(w, "stand", Object.assign({ still: 1 }, o || {}))); }
  var SL81 = [[-36, 4], [36, 4], [0, 72]];
  // the poster with Leo behind it; L: what is on it
  function pos81(L, h) { return gAt(PO81[0], PO81[1] - 10, 1.04, '<g transform="scale(-1 1)">' + per80("leo", "ear", { still: 1 }) + "</g>") + '<path d="M470 300 V328 M574 300 V328"' + s19(K19, 11) + '/><path d="M470 300 V328 M574 300 V328"' + s19("#C98A4B", 5) + "/>" + R30(PO81[0] - 74, PO81[1] - 72, 148, 152, 6, "#fff", "#8A5628", 6) + L.map(function (w, i) { return gAt(PO81[0] + SL81[i][0], PO81[1] + SL81[i][1], 1, pic81(w)); }).join("") + (h || ""); }
  function brh81(x, y) { return '<path d="M533 153 Q562 178 ' + (x + 22) + " " + (y - 18) + '" fill="none"' + s19(K19, 13) + '/><path d="M533 153 Q562 178 ' + (x + 22) + " " + (y - 18) + '" fill="none"' + s19("#1F9D8F", 8) + '/><path d="M' + (x + 26) + " " + (y - 24) + " L" + (x + 6) + " " + (y - 5) + '"' + s19(K19, 9) + '/><path d="M' + (x + 26) + " " + (y - 24) + " L" + (x + 6) + " " + (y - 5) + '"' + s19("#E0A555", 4) + '/><circle cx="' + x + '" cy="' + y + '" r="7" fill="#E5324E"' + s19(K19, 3) + '/><circle cx="' + (x + 22) + '" cy="' + (y - 18) + '" r="6" fill="#F6C9A0"' + s19(K19, 2.6) + "/>"; }
  // painted wrong: a person as a parcel, a thing as a person
  function odd81(w) {
    var k = siz81(w, 62), y = -62 * 0.42; if (pp81(w)) return pic81(w) + '<path d="M-19 ' + y + ' H19 M0 -44 V-4"' + s19("#8E1230", 9) + '/><path d="M-19 ' + y + ' H19 M0 -44 V-4"' + s19("#FFD84D", 5) + "/>" + gAt(0, -44, 0.5, '<path d="M0 0 Q-22 -26 -24 -6 Q-22 6 0 0 Q22 -26 24 -6 Q22 6 0 0Z" fill="#FFD84D"' + s19(K19, 5) + "/>");
    return '<path d="M-10 -14 V0 M10 -14 V0"' + s19(K19, 5) + '/><ellipse cx="-13" cy="0" rx="7" ry="4" fill="#E5324E"' + s19(K19, 2.4) + '/><ellipse cx="13" cy="0" rx="7" ry="4" fill="#E5324E"' + s19(K19, 2.4) + "/>" + gAt(0, -10, k * 0.8, tng80(w)) + '<circle cx="-7" cy="-32" r="3.4" fill="#1E2A4A"/><circle cx="7" cy="-32" r="3.4" fill="#1E2A4A"/><path d="M-6 -24 Q0 -18 6 -24" fill="none"' + s19(K19, 2.6) + "/>";
  }

  /* ---------- game 3: two questions, two bubbles that look the same ---------- */
  var XB81 = [106, 494], YB81 = 112;
  function bub81(i, on, k) {
    var d = i ? "M-40 58 L-96 84 L-66 48Z" : "M40 58 L96 84 L66 48Z", c = on ? "#FFE98A" : "#fff";
    return '<g transform="scale(' + (on ? 1.06 : 1) + ')">' + R30(-94, -60, 188, 120, 30, c, K19, 6) + '<path d="' + d + '" fill="' + c + '"' + s19(K19, 6) + '/><path d="M' + (i ? "-40 55 L-63 46" : "40 55 L63 46") + '"' + s19(c, 9) + "/>" + (k ? tt9(WQ81[k].slice(0, -1), 0, -6, 46, CO81[k], 800) + tt9("is it?", 0, 34, 36, "#1E2A4A", 800) : '<path d="M-34 -12 h14 l18 -16 v52 l-18 -16 h-14Z" fill="#7A4FD8"' + s19(K19, 4.5) + '/><path d="M12 -12 q9 10 0 20 M24 -22 q18 20 0 40"' + ' fill="none"' + s19(K19, 5) + "/>") + "</g>";
  }
  function rom81(o) { o = o || {}; o.mat = 1; return dor80(o) + gAt(556, 316, 1.05, tng80("plant")); }
  function tuf81() { return '<svg x="285" y="77" width="30" height="30" viewBox="-15 -15 30 30"><circle r="15" fill="#BDE6FB"/><path d="M-9 15 Q-14 1 -4 6 Q-4 -7 4 4 Q14 -2 9 15Z" fill="#D9481E"' + s19(K19, 2.4) + "/></svg>"; }
  function lef81() { return '<path d="M0 0 Q-16 -6 -14 -22 Q4 -20 0 0Z" fill="#58B96A"' + s19(K19, 3) + "/>"; }

  /* ---------- game 4: the street in the evening ---------- */
  var XP81 = [76, 225, 375, 524], YP81 = 322, OW81 = { gpa: "drum", bak: "kite", mal: "balloons", gma: "lamp" };
  function str81(h) { return R30(0, 0, 600, 330, 0, "#5B62AE") + [[40, 40], [120, 34], [300, 36], [470, 34], [560, 44]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3B0"/>'; }).join("") + [["#FFD9A0", "#D9583A"], ["#CFE8C4", "#3E9B5B"], ["#F6C6D4", "#8C5BC9"], ["#BFE0F2", "#2F7FD9"], ["#FFE59A", "#D97A12"]].map(function (c, i) { return hse80(62 + i * 120, 114, 0.4, { lit: 1, c: c[0], r: c[1] }); }).join("") + R30(-6, 112, 612, 230, 0, "#8A86A8", "#4A4670", 5) + '<path d="M0 178 H600" ' + s19("#A5A1C2", 4) + "/>" + (h || ""); }
  // the last cart: a very big box, Kim and Leo sit behind it and see only the box
  function crt81(x, y, k, o) { o = o || {}; return gAt(x, y, k, gAt(-22, -58, 1, per80("kim", "stand", { still: 1 })) + gAt(26, -58, 1, per80("leo", "stand", { still: 1 })) + (o.box === 0 ? "" : R30(-62, -142, 124, 112, 6, "#D9A15A", K19, 6) + '<path d="M0 -142 V-30"' + s19("#EFD3A0", 14) + "/>" + (o.wig ? "" : "")) + R30(-76, -34, 152, 18, 5, "#E5324E", K19, 5) + [-48, 48].map(function (d) { return '<circle cx="' + d + '" cy="-9" r="13" fill="#FFC93C"' + s19(K19, 5) + "/>"; }).join("")); }
  // somebody and the thing: p at x, the thing at x + d; v = what the person does; m: 0 the string only
  function lnk81(p, px, tx, y, k) {
    var s = tx > px ? 1 : -1, hx = px + s * 27 * k, hy = y - 47 * k, t = OW81[p], c = t === "kite" ? [tx, y - 82 * k] : t === "balloons" ? [tx, y - 72 * k] : [tx - s * 40 * k, y - 18 * k], g = t === "kite" || t === "balloons" ? 14 * k : 6 * k, d = "M" + hx + " " + hy + " Q" + (hx + c[0]) / 2 + " " + (Math.max(hy, c[1]) + g) + " " + c[0] + " " + c[1];
    return '<path d="' + d + '" fill="none"' + s19(K19, 5 * k) + '/><path d="' + d + '" fill="none"' + s19("#FFE98A", 2.4 * k) + "/>";
  }
  function tp81(t) { return t === "drum" ? [-28, 1.06] : t === "kite" ? [-90, 1.1] : t === "balloons" ? [-72, 1] : [-28, 0.98]; }
  // the drum and the lamp ride on a little wagon
  function wag81(x, y, k) { return gAt(x, y, k, R30(-42, -28, 84, 14, 4, "#2F9FE0", K19, 4.5) + [-24, 24].map(function (d) { return '<circle cx="' + d + '" cy="-8" r="9" fill="#FFC93C"' + s19(K19, 4) + "/>"; }).join("")); }
  function thp81(t, x, y, k) { var q = tp81(t); return (q[0] === -28 ? wag81(x, y, k) : "") + gAt(x, y + q[0] * k, q[1] * k, tng80(t)); }
  function pai81(p, px, tx, y, k, v) { return lnk81(p, px, tx, y, k) + gAt(px, y, 0.94 * k, per80(p, v || "stand")) + thp81(OW81[p], tx, y, k); }
  // the parade far down the street, behind it the last cart; n = how many march already
  var OR81 = ["gpa", "bak", "mal", "gma"];
  function row81(n, v) { return crt81(58, 172, 0.46) + OR81.slice(0, n).map(function (p, i) { var x = 508 - i * 118; return pai81(p, x, x + 46, 170, 0.36, v || "march"); }).join(""); }
  // music: with every right pick one more instrument
  var MU81 = 0;
  function mus81(n, len) { var me = ++MU81, my = run, i = 0, M = [523, 659, 784, 880, 784, 659, 587, 659]; (function t() { if (me !== MU81 || my !== run || i > len) return; if (!FAST && !paused) { var c = ac(); if (i % 2 === 0) { bz(i % 4 ? 180 : 95, 0, 0.14, "sine", 0.4); bz(i % 4 ? 330 : 190, 0, 0.05, "triangle", 0.16); } if (n > 1) bz(M[i % 8], 0, 0.16, "triangle", 0.13); if (n > 2 && c) hit4(c, c.destination, c.currentTime, "highpass", 4600, 0.05, i % 2 ? 0.16 : 0.08); if (n > 3 && i % 4 === 2) bz(M[i % 8] / 2, 0, 0.3, "sawtooth", 0.06); } i++; later(t, T(180)); })(); }
