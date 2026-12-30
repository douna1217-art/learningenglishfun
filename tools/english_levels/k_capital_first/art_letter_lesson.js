
  /* ================= K level 16, art of the lesson only (prefix 110) ================= */
  SFX.puf110 = function () { for (var i = 0; i < 8; i++) bz(300 + i * 90, i * 0.03, 0.04, "sine", 0.12); };
  // the friends stand left of the card and on the floor before it
  function frs110(o) { o = o || {}; return gAt(48, 314, 0.74, fig99("duck", "stand", { still: 1, sad: o.sad })) + gAt(118, 314, 0.7, fig99("bear", "stand", { still: 1, sad: o.sad })); }
  function mky110(x) { return gAt(x, 318, 0.62, act72("wave", "monkey", { still: 1 })); }
  function frg110(x) { return gAt(x, 318, 0.62, fig99("frog", "stand", { still: 1 })); }
  // the first line of the card from near: three pieces of paper; hi = which one glows, w = word order
  var W110 = ["we", "like", "you."], X110 = [106, 300, 494];
  function row110(y, c, hi, col) { return R30(12, y - 62, 576, 100, 12, col || "#FFFDF4", K19, 5) + W110.map(function (t, i) { return (hi === i ? R30(X110[i] - 88, y - 54, 176, 84, 14, "#FFE98A") : "") + wrd108(t, X110[i], y + 8, 72, { c: i ? 0 : c }); }).join(""); }
  function red110(L) { return R30(0, 0, 600, 330, 0, "#C98650") + row110(100, 0, L && L[0]) + gAt(120, 326, 1.15, fig99("bear", "stand", { still: 1 })) + (L ? R30(208, 186, 372, 96, 22, "#fff", K19, 5) + '<path d="M212 226 L176 238 L214 250Z" fill="#fff"' + s19(K19, 5) + '/><path d="M214 226 V250"' + s19("#fff", 8) + "/>" + lin108(L.map(function (i) { return [W110[i].replace(".", ""), 0]; }), 394, 250, 52) : ""); }
  function wcd110(i) { return gAt(102 + i * 198, 0, 1, R30(-90, 96, 180, 170, 18, "#FFFDF4", K19, 5) + txt80(W110[i], 0, 200, 64, K19)); }
  // the detective's desk
  function dsk110(h) { return R30(0, 0, 600, 330, 0, "#7A4E34") + '<path d="M0 66 H600 M0 150 H600 M0 234 H600"' + s19("#6A4029", 5) + "/>" + R30(16, 14, 568, 302, 14, "#2F6B4F", "#1D4634", 5) + (h || ""); }
  function lup110(x, y, k, h) { return gAt(x, y, k, '<path d="M62 62 L104 104"' + s19(K19, 24) + '/><path d="M64 64 L102 102"' + s19("#C98A4B", 13) + '/><circle r="84" fill="#F3FAFF"' + s19(K19, 11) + "/>" + (h || "") + '<path d="M-60 -36 Q-48 -56 -28 -64" fill="none"' + s19("#fff", 7) + "/>"); }
  function dfo110(n) { return dsk110(gAt(130, 296, 1.7, fig99("duck", "stand", { still: 1 })) + (n > 0 ? gAt(206, 196, 0.9, fth108("blue")) : "") + (n > 1 ? gAt(300, 0, 1, gAt(120, 130, 1, lup110(0, 0, 1, gAt(0, 2, 1.7, ftp108("web", "#F08A24"))))) : "")); }
  function prc110(k) { return function (i) { return gAt(170 + i * 260, 0, 1, R30(-112, 84, 224, 210, 18, "#fff", K19, 5) + gAt(0, 190, 2.4, ftp108(k[i], C108))); }; }
  function cmp110() { return dsk110([["thin", 170, C108], ["web", 430, "#F08A24"]].map(function (q) { return gAt(q[1], 0, 1, R30(-112, 60, 224, 210, 18, "#fff", K19, 5) + gAt(0, 166, 2.3, ftp108(q[0], q[2]))); }).join("") + '<path d="M286 146 H314 M286 170 H314 M284 184 L316 132"' + s19("#fff", 8) + "/>"); }
  function ph110(hi) { return dsk110('<g transform="translate(0 6) scale(1)">' + gAt(0, 0, 1, row110(80, 0, -1, "#E9E4D6")) + gAt(0, 0, 1, row110(224, 1, hi, "#FFFDF4")) + "</g>") + tag110(300, 144, "old card", "#8FA0B8") + tag110(300, 288, "new card", "#FFD23F"); }
  function tag110(x, y, t, c) { return R30(x - 76, y - 20, 152, 36, 18, c, K19, 4) + txt80(t, x, y + 7, 24, K19); }
  // the small letter goes behind the screen and comes out as a capital letter; u 0..1
  function scn110(a, u, done) {
    var A = a.toUpperCase(), x = u < 0.5 ? 116 + 368 * u : 116 + 368 * u, s = R30(0, 0, 600, 330, 0, "#FBE3C6") + R30(-6, 262, 612, 80, 0, "#E9B97A", K19, 5) + (done || "");
    var leg = '<path d="M-20 62 L' + (-20 + 9 * Math.sin(u * 40)) + " 92 M20 62 L" + (20 - 9 * Math.sin(u * 40)) + ' 92"' + s19(K19, 7) + "/>";
    s += gAt(x, 196, 1, leg + big108(u < 0.5 ? a : A));
    return s + gAt(300, 280, 1, [-74, 0, 74].map(function (d, i) { return '<path d="M' + (d - 37) + " " + (i % 2 ? 0 : 8) + " V-196 L" + (d + 37) + " " + (i % 2 ? -188 : -196) + " V" + (i % 2 ? 8 : 0) + 'Z" fill="' + (i % 2 ? "#8C5BD9" : "#A77BEA") + '"' + s19(K19, 5) + "/>" + '<path d="M' + d + ' -120 l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2Z" fill="#FFD84D"/>'; }).join(""));
  }
  function two110() { return R30(0, 0, 600, 330, 0, "#FBE3C6") + gAt(170, 150, 1.5, big108("w")) + txt80("small letter", 170, 300, 34, K19) + gAt(430, 150, 1.5, big108("W")) + txt80("capital letter", 430, 300, 34, C108); }
  function prs110(n) { return R30(0, 0, 600, 330, 0, "#FBE3C6") + ["t", "f", "r"].slice(0, n).map(function (a, i) { var x = n === 1 ? 300 : n === 2 ? 170 + i * 260 : 104 + i * 196; return gAt(x, 94, 0.78, big108(a)) + '<path d="M' + x + " 152 v16 m-10 -8 l10 11 10 -11" + '" fill="none"' + s19(C108, 7) + "/>" + gAt(x, 230, 0.78, big108(a.toUpperCase())); }).join("") + txt80("small letter", 300, 32, 27, K19) + txt80("capital letter", 300, 310, 27, C108); }
  function lcd110(L) { return function (i) { return gAt(104 + i * 196, 176, 1.32, big108(L[i], { c: K19 })); }; }
  // the puppet theatre: words on sticks, frogs in front. L like lin108, o.fr: "stand" | "jump", o.big (two big frogs), o.dx offset per word
  function pup110(L, o) {
    o = o || {}; var i, s = R30(0, 0, 600, 330, 0, "#5B2A6E") + '<path d="M70 26 H530 L570 330 H30Z" fill="#FFE9BE"/>', n = L.length, dx = o.dx || [], w = L.map(function (q) { return wd108(q[0], 40) + 30; }), W = w.reduce(function (a, b) { return a + b; }, 0) + 12 * (n - 1), p = 300 - W / 2;
    L.forEach(function (q, i) { var m = p + w[i] / 2 + (dx[i] || 0), y = 96 + (o.dy && o.dy[i] || 0); p += w[i] + 12; s += gAt(m, y, 1, '<path d="M0 34 V176"' + s19("#8A5A20", 9) + "/>" + R30(-w[i] / 2, -32, w[i], 66, 16, "#fff", K19, 5) + [-9, 9].map(function (d) { return '<circle cx="' + d + '" cy="-36" r="9" fill="#fff"' + s19(K19, 3.4) + '/><circle cx="' + (d + 2) + '" cy="-35" r="4" fill="' + K19 + '"/>'; }).join("") + wrd108(q[0], 0, 18, 40, { c: q[1] })); });
    s += (o.ck ? gAt(o.ck[0], o.ck[1], 1, '<circle r="23" fill="#D9A05A"' + s19("#8A5A20", 5) + '/><circle cx="-7" cy="-6" r="4" fill="#5B371B"/><circle cx="8" cy="-3" r="4" fill="#5B371B"/><circle cx="0" cy="9" r="4" fill="#5B371B"/>') : "") + R30(-10, 270, 620, 70, 0, "#A8325A", K19, 6);
    s += (o.fr ? [190, 410].map(function (x, i) { return gAt(x, 284, o.big ? 1 : 0.86, frg105(1, o.fr, { off: i * 0.3 })); }).join("") : "") + (o.h || "");
    for (i = 0; i < 2; i++) s += '<path d="' + (i ? "M606 0 H520 Q560 170 536 300 H606Z" : "M-6 0 H80 Q40 170 64 300 H-6Z") + '" fill="#D9304F"' + s19(K19, 5) + '/><path d="' + (i ? "M560 20 Q584 170 566 296" : "M40 20 Q16 170 34 296") + '" fill="none"' + s19("#A81E36", 5) + "/>";
    s += '<path d="M-6 -6 H606 V26 Q575 48 540 26 Q505 48 470 26 Q435 48 400 26 Q367 48 334 26 Q300 48 266 26 Q233 48 200 26 Q165 48 130 26 Q95 48 60 26 Q30 48 -6 26Z" fill="#D9304F"' + s19(K19, 5) + "/>";
    return s;
  }
  // a rule on a dark board: n lines
  function rul110(n) {
    var s = R30(0, 0, 600, 330, 0, "#EAF2FF") + R30(16, 14, 568, 302, 18, "#fff", K19, 5);
    s += lin108([["The", 1], ["dog", 0], ["runs.", 0]], 300, 92, 66); var x = lin108.X[0], w = lin108.W[0];
    s += '<path d="M' + (x - w / 2) + " 108 H" + (x + w / 2) + '"' + s19("#FFB52E", 8) + "/>" + '<path d="M' + x + " 134 v-14 m-9 8 l9 -10 9 10" + '" fill="none"' + s19("#FFB52E", 5) + "/>" + txt80("first word", x, 162, 30, "#B06A00");
    if (n > 0) s += '<g class="pop">' + R30(40, 196, 520, 90, 18, "#FFF3C8", "#FFB52E", 5) + txt80("first word", 156, 252, 36, "#B06A00") + '<path d="M262 241 H312 m-13 -13 l14 13 -14 13" fill="none"' + s19(K19, 7) + "/>" + txt80("capital letter", 438, 252, 36, C108) + "</g>";
    return s;
  }
  function two110(n) {
    var s = R30(0, 0, 600, 330, 0, "#EAF2FF") + R30(16, 14, 568, 302, 18, "#fff", K19, 5), a = lin108([["Dogs", 1], ["run.", 0]], 300, 92, 58, {}), i, z = 48;
    s += lin108([["Dogs", 1], ["run.", 0], ["Fish", n > 0 ? 1 : 0], ["swim.", 0]].map(function (q) { return n > 0 || q[0] !== "Fish" ? q : ["fish", 0]; }), 300, 96, z); var X = lin108.X.slice(), W = lin108.W.slice();
    [[0, 1, "one sentence"], [2, 3, "the next sentence"]].forEach(function (q, i) { if (i && n < 1) return; var a = X[q[0]] - W[q[0]] / 2, b = X[q[1]] + W[q[1]] / 2; s += '<path d="M' + a + " 116 v12 H" + b + ' v-12" fill="none"' + s19("#8FA0B8", 5) + "/>" + txt80(q[2], (a + b) / 2, 158, 24, K19); });
    if (n > 1) s += '<g class="pop">' + R30(36, 196, 528, 90, 18, "#FFF3C8", "#FFB52E", 5) + txt80("next sentence", 178, 252, 34, "#B06A00") + '<path d="M302 241 H338 m-13 -13 l14 13 -14 13" fill="none"' + s19(K19, 7) + "/>" + txt80("capital letter", 454, 252, 34, C108) + "</g>";
    return s;
  }
  function both110(n) { return R30(0, 0, 600, 330, 0, "#FFE9BE") + R30(20, 24, 560, 130, 18, "#fff", K19, 5) + lin108([["Big", 1], ["frogs", 0], ["jump.", 0]], 300, 108, 62) + mrk110(1) + (n > 0 ? '<g class="pop">' + R30(20, 178, 560, 130, 18, "#fff", K19, 5) + lin108([["Frogs", 1], ["jump.", 0]], 300, 262, 62) + mrk110(0) + "</g>" : ""); }
  function mrk110(i) { return '<path d="M' + (lin108.X[i] - lin108.W[i] / 2) + " " + (i ? 128 : 282) + " H" + (lin108.X[i] + lin108.W[i] / 2) + '"' + s19("#FFB52E", 7) + "/>"; }
  // a comic page. c = [capital?, ...] of the dog runs; o.b: speech bubbles
  function com110(c, o) {
    o = o || {}; var i, s = R30(0, 0, 600, 330, 0, "#FFD84D"); for (i = 0; i < 40; i++) s += '<circle cx="' + (i % 10 * 64 + (i / 10 | 0) % 2 * 32) + '" cy="' + ((i / 10 | 0) * 30 + 8) + '" r="7" fill="#FFC21F"/>';
    s += R30(14, 12, 572, 112, 6, "#fff", K19, 7) + ["the", "dog", "runs."].map(function (t, i) { return (o.hi === i ? R30([104, 300, 484][i] - 88, 22, 176, 92, 12, "#FFE98A") : "") + wrd108(t, [104, 300, 484][i], 92, 70, { c: c[i] }); }).join("") + R30(14, 138, 572, 180, 6, o.bg || "#BDE6FB", K19, 7);
    return s + (o.h || "");
  }
  function bub110(x, y, t, c, d) { var w = wd108(t, 22) + 30; return R30(x - w / 2, y - 24, w, 46, 20, "#fff", c, 5) + '<path d="M' + (x - 9) + " " + (y + 20) + " L" + (x + (d || 0)) + " " + (y + 40) + " L" + (x + 9) + " " + (y + 20) + '" fill="#fff"' + s19(c, 5) + "/>" + '<path d="M' + (x - 7) + " " + (y + 19) + " H" + (x + 7) + '"' + s19("#fff", 6) + "/>" + txt80(t, x, y + 7, 22, K19); }
  function thr110(m) { return (m ? bub110(112, 166, "The dog runs", "#B06A00") + bub110(312, 166, "Dog runs the", "#1C7038") + bub110(494, 166, "Runs the dog", "#C0243C") : "") + gAt(114, 312, 0.72, fig99("bear", "stand", { still: 1, sad: m })) + gAt(312, 312, 0.8, fig99("frog", "stand", { still: 1, sad: m })) + gAt(496, 312, 0.8, fig99("duck", "stand", { still: 1, sad: m })); }
  // three trails in the night; o.on: the lamp is on
  function trl110(o) {
    o = o || {}; var s = R30(0, 0, 600, 330, 0, "#28386E") + mon65s105(400, 34) + '<path d="M-4 76 Q300 56 604 76 V334 H-4Z" fill="' + (o.on ? "#3F7A58" : "#23483A") + '"' + s19("#1B3A2E", 5) + "/>";
    s += o.on ? '<ellipse id="lgt110" cx="300" cy="200" rx="104" ry="104" fill="#FFF0A8"/>' : "";
    s += [["web", 104], ["paw", 300], ["thin", 496]].map(function (q) { return [[0, 288], [16, 218], [-6, 150]].map(function (p, i) { return gAt(q[1] + p[0], p[1], 0.9 - i * 0.14, ftp108(q[0], o.on ? "#5B2F18" : "#1B3A2E")); }).join(""); }).join("");
    s += gAt(104, 84, 0.9, '<ellipse rx="74" ry="15" fill="#5FA0D6"' + s19("#1B3F6B", 5) + "/>") + gAt(300, 98, 0.62, '<path d="M-56 0 V-44 L0 -86 L56 -44 V0Z" fill="#E5533D"' + s19(K19, 7) + '/><path d="M-22 0 V-26 Q0 -52 22 -26 V0Z" fill="#3A2436"/>') + gAt(496, 100, 0.62, '<path d="M-16 0 V-50 H16 V0Z" fill="#A8713A"' + s19("#2B1E2A", 6) + '/><circle cx="-26" cy="-70" r="32" fill="#2F8F57"/><circle cx="26" cy="-70" r="32" fill="#2F8F57"/><circle cy="-96" r="32" fill="#3FA567"/>');
    return s + (o.h || "");
  }
  function lit110() { TK33++; var t = TK33, st = $("stage") || document; (function go() { var e = $("lgt110"); if (!e || t !== TK33) return; if (!lit110.p || vnow() - lit110.p[1] > 1500) { var u = vnow() / 1500; e.setAttribute("cx", 300 + 210 * Math.sin(u)); } later(go, 40); })(); }
  document.addEventListener("pointermove", function (ev) { var e = $("lgt110"); if (!e) return; var b = e.ownerSVGElement.getBoundingClientRect(), v = e.ownerSVGElement.viewBox.baseVal; e.setAttribute("cx", (ev.clientX - b.left) * v.width / b.width); lit110.p = [0, vnow()]; });
  function lmp110(x, y, k) { return gAt(x, y, k, '<path d="M-22 -46 Q0 -84 22 -46" fill="none"' + s19(K19, 6) + "/>" + R30(-28, -48, 56, 14, 5, "#E5533D", K19, 5) + R30(-24, -34, 48, 54, 8, "#6E7F99", K19, 5) + R30(-30, 20, 60, 16, 5, "#E5533D", K19, 5)); }
  // the nest at night; o.c1, o.c2 the card in the branch; o.t eve
  function nes110(o) {
    o = o || {}; return sky108(o.t || "night", { h: gAt(NP108[0] - 16, NP108[1], 1.1, nst105({ tw: 3, h: gAt(-14, 6, 1, bab105({ op: o.op })) })) + gAt(470, 142, 1.1, mom108({ flip: 1, v: o.v || "stand", still: 1 })) + '<path d="M340 146 V180 M480 152 V180"' + s19("#E3B66E", 4) + "/>" + gAt(408, 236, 0.88, crd108(o.c1 == null ? 1 : o.c1, o.c2 || 0, { L1: o.L1, L2: o.L2 })) + (o.h || "") });
  }
  function near110(c2, hi) { return R30(0, 0, 600, 330, 0, "#28386E") + R30(12, 22, 576, 286, 16, "#FFFDF4", K19, 6) + lin108([["we", 1], ["like", 0], ["you.", 0]], 300, 120, 68) + [["the", 88, 1], ["nest", 232, 0], ["is", 350, 0], ["warm.", 484, 0]].map(function (q, i) { return (hi === i ? R30(q[1] - 74, 188, 148, 84, 12, "#FFE98A") : "") + wrd108(q[0], q[1], 250, 60, { c: q[2] ? c2 : 0 }); }).join(""); }
  function wag110(c) { var P = [["dogs", dog105(0, "stand", { still: 1 }), 0.86], ["run.", dog105(0, "run", { still: 1 }), 0.86], ["fish", "", 1], ["swim.", "", 1]]; return R30(0, 0, 600, 330, 0, "#CFE6FF") + P.map(function (q, i) { var x = 78 + i * 148; return gAt(x, 0, 1, R30(-70, 74, 140, 180, 16, "#fff", K19, 5) + (i < 2 ? gAt(-6, 170, q[2], q[1]) : i === 2 ? gAt(0, 132, 0.72, fsw110(0)) : R30(-62, 92, 124, 84, 10, "#5FB5EE") + gAt(6, 134, 0.62, fsw110(1)) + '<path d="M-54 104 q9 -7 18 0 t18 0 t18 0 t18 0 t18 0" fill="none"' + s19("#fff", 4) + "/>") + wrd108(q[0], 0, 230, 44, { c: i === 0 ? 1 : i === 2 ? c : 0 })); }).join(""); }
  function fsw110(m) { return (m ? '<path d="M-82 -14 h-14 M-84 8 h-18"' + s19("#fff", 5) + "/>" : "") + '<path d="M-34 0 L-66 -26 V26Z" fill="#F0662E"' + s19(K19, 5) + '/><ellipse rx="44" ry="28" fill="#FF9A4A"' + s19(K19, 5) + '/><circle cx="22" cy="-7" r="6" fill="#1E2A4A"/><path d="M-6 -12 q-10 12 0 24" fill="none"' + s19(K19, 4) + "/>"; }
  function pil110(h) { return R30(0, 0, 600, 330, 0, "#FFC98A") + R30(-6, 262, 612, 80, 0, "#A9DC7E", "#4C9A3A", 5) + [[150, 276, -3, "fish swim."], [450, 278, 3, "rabbits hop."], [150, 186, 4, "dogs run."], [450, 188, -4, "birds sing."], [150, 92, -5, "the frog jumps."]].map(function (q) { return '<g transform="translate(' + q[0] + " " + q[1] + ") rotate(" + q[2] + ')">' + R30(-124, -36, 248, 72, 10, "#FFFDF4", K19, 5) + txt80(q[3], 0, 11, 32, K19) + "</g>"; }).join("") + gAt(450, 142, 1.5, mom108({ still: 1, flip: 1 })) + (h || ""); }
  function pst70() {
    function ic(h, b) { return '<svg viewBox="' + b + '">' + kill19(h) + "</svg>"; }
    function row(n, w, z, h) { return '<div class="prow r74" id="pr_' + n + '" style="border-color:' + C108 + ';background:#fff"><span class="w110"><b class="q85">' + w + "<small>" + z + "</small></b>" + h + "</span></div>"; }
    var T = function (a) { return '<span class="t110"><i>' + a + '</i> <i style="color:' + C108 + '">' + a.toUpperCase() + "</i></span>"; }, B = function (a, r) { return '<i style="color:' + C108 + '">' + a + "</i>" + r; };
    $("poster").innerHTML = '<div class="zhead">' + ic(fth108("brown", { p: 1 }), "-10 -92 90 100") + "CAPITAL LETTERS" + ic(big108("T"), "-62 -72 124 144") + "</div>" + row(1, "two forms", "小写字母，大写字母", '<span class="g110">' + T("t") + T("f") + T("r") + "</span>")
      + row(2, "first word", "句子第一个词", '<b class="s110">' + B("T", "he dog runs.") + "</b>") + row(3, "next sentence", "下一句开头又要大写", '<b class="s110">' + B("D", "ogs run. ") + B("F", "ish swim.") + "</b>");
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(gAt(300, 88, 1.18, crd108(0, 0, {})) + gAt(92, 312, 1.2, fig99("duck", "stand", { still: 1 })) + gAt(506, 312, 1.2, act72("wave", "monkey", { still: 1 })) + gAt(280, 300, 1, fth108("brown", {}))) + "</svg>"; }
