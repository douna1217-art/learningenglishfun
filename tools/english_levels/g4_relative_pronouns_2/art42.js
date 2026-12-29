  /* ===================== Whose Name Is in the Time Capsule? (Grade 4, level 2: whose, whom; L.4.1.a) =====================
     Bolt digs up last year's time capsule: four postcards, no names. Every clue is a whose or whom phrase. Dino has only a name (never he, she, it). Every figure stands on its feet at (0, 0). */
  var C42 = { wh: ["#7A3FC4", "#4A1F86", "#F1E6FF"] };
  C41.wh = C42.wh;
  // the two dogs: Rex (Ben's, dark) and Pip (Mia's, brown)
  function rex42() { return dog16(); }
  function pip42() { return dog16().split("#3A3F55").join("#D9964E").split("#3A2A1E").join("#8A5228"); }
  function dg42(w, x, s, y) { return gAt(x, y || 322, s || 1, w === "Pip" ? pip42() : rex42()); }
  // a green pencil, a red hat, a kite, a ball, a scarf: held or lying at (0, 0)
  function pcl42() { return '<g transform="rotate(-35)"><rect x="-5" y="-30" width="10" height="44" fill="#2FB36B"' + s19(K19, 2.4) + '/><path d="M-5 14 L0 26 L5 14Z" fill="#F6D9A8"' + s19(K19, 2.4) + '/><path d="M-1.5 22 L0 26 L1.5 22Z" fill="#1F7A45"/><rect x="-5" y="-36" width="10" height="7" fill="#F48FB1"' + s19(K19, 2.4) + "/></g>"; }
  function hat42() { return '<path d="M-26 0 Q0 -8 26 0 Q14 -6 14 -18 Q0 -30 -14 -18 Q-14 -6 -26 0Z" fill="#E5533D"' + s19(K19, 3) + "/>"; }
  function kit42(c) { c = c || "#FFD84D"; return '<path d="M0 -30 L20 0 L0 34 L-20 0Z" fill="' + c + '"' + s19(K19, 3) + '/><path d="M0 -30 V34 M-20 0 H20"' + s19(K19, 2) + '/><path d="M0 34 q-10 10 0 18 t0 18"' + s19(K19, 2.4) + ' fill="none"/>'; }
  function bal42() { return '<circle cx="0" cy="-12" r="12" fill="#5BC0BE"' + s19(K19, 3) + '/><path d="M-11 -14 Q0 -6 11 -14"' + s19("#fff", 3) + ' fill="none"/>'; }
  function nts42() { return '<path d="M0 0 V-22 L12 -26 V-6" fill="none"' + s19(K19, 3) + '/><circle cx="-3" cy="0" r="5" fill="' + K19 + '"/><circle cx="9" cy="-4" r="5" fill="' + K19 + '"/>'; }
  // a kid with things: w, x, s, o (arm, face), more in front
  function kh42(w, x, s, o, more) { return k41(w, x, s, o, more); }
  function kim42(x, s, o) { return k41("Kim", x, s, o, gAt(0, -101, 1, hat42())); }
  function mia42(x, s, o, pcl) { return k41("Mia", x, s, o, pcl === false ? "" : gAt(28, -40, 0.9, pcl42())); }
  function dno42(x, s, pcl) { return gAt(x, 322, s || 0.95, din51({}) + (pcl === false ? "" : gAt(-36, -48, 1, pcl42()))); }
  // Mo walking dogs on leads: who = ["Pip", "Rex"]
  function mow42(x, who, s) { s = s || 1; var h = mo41(x, 0.62 * s); (who || []).forEach(function (d, i) { var dx = x + (i ? 90 : 70) * s * (i ? 1 : -1); h += '<path d="M' + (x + (i ? 14 : -14) * s) + " " + (322 - 40 * s) + " Q" + ((x + dx) / 2) + " " + (322 - 20 * s) + " " + (dx + (i ? -2 : 2) * s) + " " + (322 - 42 * s) + '"' + s19("#E5533D", 3) + ' fill="none"/>' + gAt(dx, 322, 0.78 * s, i ? rex42() : '<g transform="scale(-1 1)">' + pip42() + "</g>"); }); return h; }
  // the school garden; o.sun: sunset; o.hole: a dug hole with the box in it
  function gdn42(o) {
    o = o || {}; var sky = o.sun ? "#FFB37A" : "#BFE6FF";
    return R30(0, 0, 600, 330, 0, sky) + (o.sun ? '<circle cx="470" cy="210" r="44" fill="#FF7A3D"/>' : '<circle cx="530" cy="56" r="26" fill="#FFD84D"/>') + R30(0, 232, 600, 98, 0, o.sun ? "#8FBF5A" : "#9BD56A", K19, 5) +
      [[60, 252], [120, 262], [500, 256], [560, 266]].map(function (p) { return '<path d="M' + p[0] + " " + (p[1] + 14) + " V" + p[1] + '"' + s19("#2FA36B", 4) + '/><circle cx="' + p[0] + '" cy="' + (p[1] - 6) + '" r="8" fill="#F48FB1"' + s19(K19, 2.4) + "/>"; }).join("") +
      (o.hole ? '<ellipse cx="420" cy="292" rx="70" ry="16" fill="#6B4423"' + s19(K19, 3) + "/>" : "");
  }
  // the time capsule: a metal box, middle bottom at (0, 0); open shows four postcards
  function cap42(open) { return (open ? '<path d="M-46 -40 L-40 -86 H40 L46 -40Z" fill="#B8C4D6"' + s19(K19, 4) + "/>" + [-24, -8, 8, 24].map(function (x, i) { return '<g transform="translate(' + x + " -46) rotate(" + (i * 9 - 14) + ')">' + R30(-12, -22, 24, 30, 3, "#FFF8E8", K19, 2) + "</g>"; }).join("") : "") + R30(-46, -40, 92, 40, 6, "#9AA8BE", K19, 4) + (open ? "" : R30(-50, -50, 100, 14, 5, "#B8C4D6", K19, 4)) + '<circle cx="-34" cy="-14" r="3" fill="' + K19 + '"/><circle cx="34" cy="-14" r="3" fill="' + K19 + '"/>'; }
  // a postcard with words, middle at (x, y): a stamp in its corner
  function pc42(t, x, y, fs, c, w) { fs = fs || 22; w = w || wd20(t, fs) + 70; var h = fs * 2.4; return gAt(x, y, 1, R30(-w / 2, -h / 2, w, h, 8, "#FFF8E8", c || "#8A5A34", 5) + R30(w / 2 - 30, -h / 2 + 7, 20, 24, 2, "#F48FB1", K19, 2) + tt9(t, -12, fs * 0.35, fs, c || K19, 800)); }
  // a tree; k: kites stuck in it (0, 1 or 2)
  function tre42(k) { return '<path d="M-14 0 V-120 H14 V0Z" fill="#8A5A34"' + s19(K19, 4) + "/>" + '<circle cx="-50" cy="-150" r="56" fill="#3FA35B"' + s19(K19, 4) + '/><circle cx="50" cy="-150" r="56" fill="#3FA35B"' + s19(K19, 4) + '/><circle cx="0" cy="-196" r="62" fill="#4CB868"' + s19(K19, 4) + "/>" + (k ? gAt(-36, -178, 0.9, kit42("#FFD84D")) : "") + (k > 1 ? gAt(44, -150, 0.9, kit42("#5BC0BE")) : ""); }
  // a sentence with parts lit: P = [[text, kind, label]]; kind: "no" noun, "cl" orange, "wh" purple
  function snt42(P, x, y, fs) {
    fs = fs || 28; var W = P.map(function (p) { return wd20(p[0], fs) + 14; }), tot = W.reduce(function (a, b) { return a + b; }, 0), cx = x - tot / 2, h = "";
    P.forEach(function (p, i) { var k = C41[p[1]], m = cx + W[i] / 2; if (k) h += R30(cx + 2, y - fs * 0.9, W[i] - 4, fs * 1.45, 10, k[2], k[0], 4); h += tt9(p[0], m, y + fs * 0.25, fs, k ? k[1] : K19, 800); if (p[2] && k) h += tt9(p[2], m, y + fs * 1.25, 17, k[0], 800); cx += W[i]; });
    return h;
  }
  // a rule box, middle at (x, y)
  function rul42(t, x, y, k, fs) { fs = fs || 24; k = k || C41.wh; var w = wd20(t, fs) + 44; return gAt(x, y, 1, R30(-w / 2, -fs * 1.05, w, fs * 2.1, 12, "#fff", k[0], 4) + tt9(t, 0, fs * 0.35, fs, k[1], 800)); }
  // the balance scale: two pans with their words; tilt: 0 level
  function scl42(L, R, dy) { return '<g transform="translate(0 ' + (dy || 0) + ')">' + '<path d="M300 300 V120 M260 300 H340"' + s19(K19, 8) + '/><path d="M150 120 H450"' + s19(K19, 7) + '/><circle cx="300" cy="120" r="10" fill="#FFD84D"' + s19(K19, 4) + "/>" + [[150, L], [450, R]].map(function (q) { return '<path d="M' + q[0] + " 120 L" + (q[0] - 70) + " 220 M" + q[0] + " 120 L" + (q[0] + 70) + ' 220"' + s19("#5B6B86", 3) + "/>" + '<path d="M' + (q[0] - 90) + " 220 H" + (q[0] + 90) + " Q" + q[0] + " 262 " + (q[0] - 90) + ' 220Z" fill="#E0A555"' + s19(K19, 4) + "/>" + tt9(q[1][0], q[0], 178, 24, C41[q[1][2]][1], 800) + tt9(q[1][1], q[0], 238, 24, K19, 800); }).join("") + "</g>"; }
  // the street: houses, a path; o.dusk
  function str42(o) { o = o || {}; return R30(0, 0, 600, 330, 0, "#CFEAFF") + [[20, 60, 120, "#FFD8A8", "#E5533D"], [170, 80, 110, "#CDE7FF", "#2F6FD6"], [420, 70, 120, "#FFE08A", "#8C5BC9"]].map(function (h) { return R30(h[0], 236 - h[2], h[1] + 60, h[2], 4, h[3], K19, 4) + '<path d="M' + (h[0] - 10) + " " + (236 - h[2]) + " L" + (h[0] + (h[1] + 60) / 2) + " " + (236 - h[2] - 46) + " L" + (h[0] + h[1] + 70) + " " + (236 - h[2]) + 'Z" fill="' + h[4] + '"' + s19(K19, 4) + "/>" + R30(h[0] + 18, 236 - h[2] + 22, 30, 30, 3, "#fff", K19, 3); }).join("") + R30(0, 236, 600, 94, 0, "#C8C2B8", K19, 5) + '<path d="M0 282 H600"' + s19("#fff", 4) + "/>"; }
  // a mailbox with a word on it, feet at (0, 0)
  function mbx42(t, c) { c = c || C41.wh; return '<path d="M-6 0 V-60 H6 V0Z" fill="#5B6B86"' + s19(K19, 3) + "/>" + R30(-52, -130, 104, 74, 30, c[2], c[0], 5) + R30(-30, -104, 60, 8, 4, K19) + tt9(t, 0, -72, 24, c[1], 800); }
  function pdl42() { return '<ellipse cx="0" cy="0" rx="58" ry="14" fill="#7FB8E0"' + s19("#3F7CB0", 3) + "/>"; }
  // the card table under a lamp, at night
  function tbl42() { return R30(0, 0, 600, 330, 0, "#2B3366") + '<path d="M300 0 V60"' + s19("#8FA0BA", 4) + '/><path d="M250 92 L276 58 H324 L350 92Z" fill="#FFD84D"' + s19(K19, 4) + '/><path d="M140 300 L250 92 H350 L460 300Z" fill="#3E4A80"/>' + R30(90, 238, 420, 22, 4, "#C98A45", K19, 5) + '<path d="M120 260 V330 M480 260 V330"' + s19(K19, 8) + "/>"; }
  // the photo wall for the mystery: Mia, Ben, Dino, Ava, Lily
  var F42 = [["Mia", function () { return kid40("Mia", {}) + gAt(26, -40, 0.9, pcl42()) + gAt(-32, 0, 0.36, '<g transform="scale(-1 1)">' + pip42() + "</g>"); }], ["Ben", function () { return kid40("Ben", {}) + gAt(34, 0, 0.36, rex42()); }], ["Dino", function () { return gAt(0, 0, 0.95, din51({})) + gAt(-36, -48, 1, pcl42()); }], ["Ava", function () { return kid40("Ava", {}) + gAt(34, -18, 0.7, whl41()); }], ["Lily", function () { return gAt(0, 0, 0.72, kid40("Lily", {})); }]];
  function wall42(ids, lit, top, sun) { lit = lit || []; var n = ids.length, gap = Math.min(150, 570 / n); var k = Math.min(1.35, (gap - 8) / 116); return R30(0, 0, 600, 330, 0, sun ? "#FFC79A" : "#E9D7F5") + R30(0, 286, 600, 44, 0, sun ? "#C98A45" : "#B89BD1", K19, 4) + ids.map(function (q, i) { var f = F42[q]; return pho41(300 + (i - (n - 1) / 2) * gap, 64, f[1](), f[0], lit.indexOf(q) >= 0, k); }).join("") + (top || ""); }
  // the summary poster: the TIME CAPSULE CARD
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap" id="poster"></div>'); pst42(); }
  function pst42() {
    function row(n, q, r) { return '<div class="prow" id="pr_' + n + '" style="border:4px solid #7A3FC4;background:#fff;border-radius:14px;margin:6px 0;padding:8px 12px"><b style="color:#4A1F86">' + q + '</b><br><span style="color:#16407F">' + r + "</span></div>"; }
    $("poster").innerHTML = '<div class="zhead" style="font-weight:800;font-size:22px;color:#16233F">The TIME CAPSULE CARD 时间胶囊卡</div>' + row(1, "Whose means belongs to. A noun comes after it.", "the boy <u>whose kite</u> is stuck <small>whose = 谁的，后面跟名词</small>") + row(2, "Noun next: whose. Verb next: who.", "the girl <u>whose hat</u> is red · the girl <u>who sings</u> <small>看下一个词</small>") + row(3, "Two verbs, two jobs.", "The boy whose kites <b>are</b> stuck <b>is</b> sad. <small>两个动词各管各的</small>") + row(4, "After to, for or with, use whom.", "the friend <u>with whom</u> I walk home <small>to / for / with + whom</small>") + row(5, "Read the grammar to find the right person.", "whose dog = the owner of the dog <small>读对语法才能找对人</small>");
  }
  function hero21() { return '<svg viewBox="0 0 600 330">' + kill19(gdn42({ hole: 1 }) + bolt41(250, 1.1) + gAt(420, 296, 1.2, cap42(1)) + pc42("To the boy whose kite …", 300, 60, 22) + kim42(90, 1.05, { arm: "wave" }) + dno42(530, 0.85, false)) + "</svg>"; }
