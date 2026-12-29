  /* ===================== The Robot Who Forgot Everyone (Grade 4, level 1: who, which, that; L.4.1.a) =====================
     Bolt lost his memory. His screen knows friends only by a description: "the girl who fixes bikes". Dino has only a name (never he, she, it). Every figure stands on its feet at (0, 0). */
  KD40.Ava = [1, "#1E1A24", "#F2A21D", "#8A5200", "#A87048"]; KD40.Lily = [1, "#8E3B1F", "#FFD84D", "#9C7A00", "#FFE0C4"];
  var C41 = { cl: ["#E8751A", "#8A3C00", "#FFF0E0"], no: ["#2F6FD6", "#16407F", "#E3EEFF"], ok: "#1F8F55", bad: "#D1331C", scr: "#16233F" };
  // a kid from the front, feet at (x, 322); o: arm, face; more: things in front
  function k41(w, x, s, o, more, y) { return gAt(x, y || 322, s || 1, kid40(w, o || {}) + (more || "")); }
  function bolt41(x, s, y) { return gAt(x, y || 322, s || 1, np23(prof(0, 0, 1)).replace(/ id="prof"/, "")); }
  function dino41(x, s, o, y) { return gAt(x, y || 322, s || 0.95, din51(o || {})); }
  function mo41(x, s, y) { return gAt(x, y || 322, s || 0.62, np23(mo(0, 0, 1))); }
  // the drum, the wrench, the bike wheel, a banana, a paint brush: little things held at (0, 0)
  function drm41() { return '<ellipse cx="0" cy="-8" rx="26" ry="8" fill="#F4F0E6"' + s19(K19, 3) + '/><path d="M-26 -8 V14 Q0 24 26 14 V-8" fill="#E5533D"' + s19(K19, 3) + '/><path d="M-26 0 L-12 14 L0 0 L12 14 L26 0" fill="none"' + s19("#FFD84D", 3) + "/>"; }
  function wrn41() { return '<path d="M-4 18 L4 -8" ' + s19("#8FA0BA", 7) + '/><circle cx="6" cy="-12" r="8" fill="#8FA0BA"' + s19(K19, 3) + '/><circle cx="8" cy="-15" r="3.500" fill="#fff"/>'; }
  function whl41() { return '<circle r="30" fill="none"' + s19(K19, 7) + '/><circle r="30" fill="none"' + s19("#5B6B86", 3) + '/><path d="M-30 0 H30 M0 -30 V30 M-21 -21 L21 21 M21 -21 L-21 21"' + s19("#8FA0BA", 2) + '/><circle r="5" fill="#FFD84D"' + s19(K19, 2) + "/>"; }
  function bnn41() { return '<path d="M-16 -4 Q-2 14 18 -8 Q4 4 -14 -8Z" fill="#FFE14D"' + s19("#9C7A00", 3) + "/>"; }
  function bsh41() { return '<path d="M-14 12 L8 -10"' + s19("#8A5A34", 5) + '/><path d="M6 -12 L14 -20 L18 -10 L10 -6Z" fill="#2FB36B"' + s19(K19, 2.4) + "/>"; }
  // the workshop; o.night (dark, a torch), o.dawn
  function shop41(o) {
    o = o || {}; var n = o.night;
    return R30(0, 0, 600, 330, 0, n ? "#1B2550" : "#F3E2C3") + R30(40, 34, 150, 110, 8, n ? "#0E1636" : "#FFC98A", K19, 6) + '<path d="M115 34 V144 M40 89 H190"' + s19(K19, 5) + "/>" + (n ? '<circle cx="80" cy="64" r="12" fill="#FFF3B0"/>' : '<circle cx="150" cy="120" r="22" fill="#FF8A3D"/>') +
      R30(0, 238, 600, 92, 0, n ? "#2B2F4A" : "#C98A45", K19, 5) + R30(214, 196, 150, 16, 4, n ? "#4A3A6A" : "#8A5A34", K19, 4) + '<path d="M226 212 V238 M352 212 V238"' + s19(K19, 6) + "/>" + gAt(250, 192, 0.6, wrn41()) + gAt(300, 186, 0.7, whl41());
  }
  // Bolt's memory screen: up to 3 lines; c: colour of the text; frame top-left at (x, y)
  function scr41(L, c, x, y, w) { x = x == null ? 360 : x; y = y == null ? 24 : y; w = w || 220; var h = 30 + L.length * 30; return gAt(x, y, 1, R30(0, 0, w, Math.max(h, 70), 12, C41.scr, "#5B6B86", 6) + '<circle cx="' + (w - 14) + '" cy="12" r="4" fill="' + (c || "#5CE0A0") + '"/>' + L.map(function (t, i) { return tt9(t, w / 2, 40 + i * 30, 22, c || "#5CE0A0", 800); }).join("")); }
  // a speech bubble pointing down to (tx, ty)
  function sb41(t, x, y, tx, ty, fs) { fs = fs || 24; var w = wd20(t, fs) + 34, h = fs * 1.7; return pop59('<path d="M' + (x - 12) + " " + (y + h / 2 - 2) + " L" + tx + " " + ty + " L" + (x + 12) + " " + (y + h / 2 - 2) + 'Z" fill="#fff"' + s19(K19, 4) + "/>" + R30(x - w / 2, y - h / 2, w, h, 16, "#fff", K19, 4) + '<path d="M' + (x - 11) + " " + (y + h / 2 - 2) + " H" + (x + 11) + '"' + s19("#fff", 6) + "/>" + tt9(t, x, y + fs * 0.35, fs, K19, 700)); }
  // a sentence with its parts lit: P = [[text, kind]] kind: "" plain, "no" noun, "cl" relative clause; labels under the lit parts; middle at (x, y)
  function snt41(P, x, y, fs, lab) {
    fs = fs || 30; var W = P.map(function (p) { return wd20(p[0], fs) + 14; }), tot = W.reduce(function (a, b) { return a + b; }, 0), cx = x - tot / 2, h = "";
    P.forEach(function (p, i) { var k = C41[p[1]], m = cx + W[i] / 2; if (k) h += R30(cx + 2, y - fs * 0.9, W[i] - 4, fs * 1.45, 10, k[2], k[0], 4); h += tt9(p[0], m, y + fs * 0.25, fs, k ? k[1] : K19, 800); if (lab && k) h += tt9(p[1] === "cl" ? "relative clause" : "noun", m, y + fs * 1.25, 17, k[0], 800); cx += W[i]; });
    return h;
  }
  // a framed photo on the wall: inn at its middle; lit glows yellow; label under it; middle top at (x, y)
  function pho41(x, y, inn, lab, lit, k) { return gAt(x, y, k || 1, (lit ? R30(-58, -6, 116, 128, 14, "#FFE14D", "#E0A800", 4) : "") + R30(-50, 2, 100, 112, 8, "#fff", K19, 5) + R30(-42, 10, 84, 80, 4, lit ? "#FFF6C9" : "#DCEBFA") + '<svg x="-42" y="10" width="84" height="80" viewBox="-60 -125 120 125">' + inn + "</svg>" + tt9(lab, 0, 106, 15, K19, 800)); }
  // six friends on the photo wall; lit: indices that glow
  var F41 = [["Ava", function () { return kid40("Ava", {}) + gAt(34, -18, 0.7, whl41()); }], ["Kim", function () { return kid40("Kim", {}) + gAt(34, -18, 0.7, whl41()) + gAt(-30, -40, 0.8, wrn41()); }], ["Ben", function () { return kid40("Ben", {}) + gAt(0, -22, 0.9, drm41()); }], ["Mia", function () { return kid40("Mia", {}) + gAt(26, -38, 0.9, bsh41()); }], ["Mo", function () { return gAt(0, 0, 0.6, np23(mo(0, 0, 1))) + gAt(26, -40, 0.8, bnn41()); }], ["Lily", function () { return gAt(0, 0, 0.72, kid40("Lily", {})); }], ["Dino", function () { return gAt(0, 0, 0.95, din51({})); }], ["Dino", function () { return gAt(0, 0, 0.95, din51({})) + gAt(-38, -40, 0.9, bsh41()) + gAt(40, -30, 0.9, bnn41()); }]];
  function wall41(ids, lit, top, night) { lit = lit || []; var n = ids.length, gap = Math.min(150, 570 / n); var k = Math.min(1.35, (gap - 8) / 116); return R30(0, 0, 600, 330, 0, night ? "#2B3366" : "#E9D7F5") + R30(0, 286, 600, 44, 0, night ? "#1B2550" : "#B89BD1", K19, 4) + ids.map(function (q, i) { var f = F41[q]; return pho41(300 + (i - (n - 1) / 2) * gap, 64, f[1](), f[0], lit.indexOf(q) >= 0, k); }).join("") + (top || ""); }
  // a word or sentence card the child can tap, middle at (x, y)
  function crd41(t, x, y, fs, c, w) { fs = fs || 28; w = w || wd20(t, fs) + 40; return gAt(x, y, 1, R30(-w / 2, -fs * 1.05, w, fs * 2.1, 16, "#fff", c || K19, 5) + tt9(t, 0, fs * 0.35, fs, c || K19, 800)); }
  function cw41(t, fs) { return wd20(t, fs) + 40; }
  // n cards: a row at y when they fit, else a column ending at y
  function lay41(t, y, fs) { var W = t.map(function (x) { return cw41(x, fs); }), sum = W.reduce(function (a, b) { return a + b; }, 0) + 30 * (t.length - 1); if (sum <= 580) { var x = 300 - sum / 2, P = []; W.forEach(function (w) { P.push([x + w / 2, y]); x += w + 30; }); return P; } return t.map(function (x, i) { return [300, y - (t.length - 1 - i) * fs * 2.4]; }); }
  // the parts of one sentence side by side, touching: P[i] = [x, y]
  function prt41(t, y, fs) { var W = t.map(function (x) { return cw41(x, fs) - 12; }), sum = W.reduce(function (a, b) { return a + b; }, 0), x = 300 - sum / 2; return W.map(function (w) { var p = [x + w / 2, y]; x += w; return p; }); }
  // Mia's easel with a flower painting, feet at (0, 0)
  function esl41() { return '<path d="M-30 0 L-6 -120 M30 0 L6 -120 M0 -120 V0"' + s19("#8A5A34", 6) + "/>" + R30(-44, -126, 88, 70, 4, "#fff", K19, 4) + '<path d="M-20 -66 V-90 M10 -66 V-96"' + s19("#2FA36B", 4) + '/><circle cx="-20" cy="-96" r="9" fill="#E5486A"' + s19(K19, 2) + '/><circle cx="10" cy="-102" r="9" fill="#FFD84D"' + s19(K19, 2) + "/>"; }
  // the comic page: two panels
  function cmc41(o) { o = o || {}; return R30(0, 0, 600, 330, 0, "#FFF8E8") + R30(16, 16, 278, 298, 10, "#fff", K19, 5) + R30(306, 16, 278, 298, 10, "#fff", K19, 5) + tt9("中文", 155, 52, 22, "#8A3C00", 800) + tt9("English", 445, 52, 22, "#16407F", 800) +
      gAt(155, 236, 1, kid40("Kim", {}) + gAt(36, -20, 0.7, whl41()) + gAt(-32, -40, 0.8, wrn41())) + gAt(445, 236, 1, kid40("Kim", {}) + gAt(36, -20, 0.7, whl41()) + gAt(-32, -40, 0.8, wrn41())) +
      (o.cn ? gAt(155, 280, 1, R30(-112, -22, 150, 36, 8, C41.cl[2], C41.cl[0], 3) + tt9("修自行车的", -37, 4, 22, C41.cl[1], 800) + R30(44, -22, 72, 36, 8, C41.no[2], C41.no[0], 3) + tt9("女孩", 80, 4, 22, C41.no[1], 800)) : "") +
      (o.en ? snt41([["the girl", "no"], ["who fixes bikes", "cl"]], 445, 286, 20) : ""); }
  // the kitchen: a box that ticks, a cake on a plate, a clock
  function box41(t) { return R30(-40, -64, 80, 64, 8, "#C98A45", K19, 4) + '<circle cx="0" cy="-32" r="18" fill="#fff"' + s19(K19, 3) + '/><path d="M0 -32 V-44 M0 -32 L' + (t ? 9 : 8) + ' -' + (t ? 28 : 36) + '"' + s19(K19, 3) + "/>"; }
  function cak41(gone) { return '<ellipse cx="0" cy="0" rx="52" ry="10" fill="#fff"' + s19(K19, 3) + "/>" + (gone ? '<path d="M-20 -4 Q0 -10 18 -4"' + s19("#8A5A34", 3) + "/>" : R30(-36, -50, 72, 46, 8, "#F7D9E6", K19, 4) + R30(-36, -32, 72, 10, 0, "#E5486A") + '<circle cx="0" cy="-56" r="7" fill="#E5533D"' + s19(K19, 2) + "/>"); }
  function ktc41(o) { o = o || {}; return R30(0, 0, 600, 330, 0, "#DDF2E9") + R30(0, 0, 600, 40, 0, "#BFE5D4") + '<circle cx="520" cy="80" r="34" fill="#fff"' + s19(K19, 5) + '/><path d="M520 80 V58 M520 80 L536 80"' + s19(K19, 4) + "/>" + R30(60, 222, 480, 22, 4, "#E0A555", K19, 5) + '<path d="M90 244 V322 M510 244 V322"' + s19(K19, 8) + "/>" + gAt(200, 222, 1.2, box41(o.tick)) + gAt(390, 222, 1.1, cak41(o.gone)) + (o.tick ? tt9("tick, tick", 200, 128, 22, "#8A3C00", 800) : ""); }
  // the sentence factory: in cards on the left, the machine, out card on the right
  function fac41(o) { o = o || {}; return R30(0, 0, 600, 330, 0, "#E3E8F2") + R30(0, 268, 600, 62, 0, "#9AA6BE", K19, 4) + '<g transform="translate(' + (o.mx || 0) + ' 0)">' + R30(200, 70, 200, 170, 16, "#5BC0BE", K19, 6) + '<circle cx="250" cy="110" r="16" fill="#FFD84D"' + s19(K19, 4) + '/><circle cx="350" cy="110" r="16" fill="#E5533D"' + s19(K19, 4) + "/>" + R30(226, 160, 148, 50, 10, C41.scr, K19, 4) + tt9(o.lab || "WHO / WHICH", 300, 192, 18, "#5CE0A0", 800) + (o.smoke ? '<g class="pop"><circle cx="270" cy="52" r="22" fill="#8C8C8C"/><circle cx="300" cy="36" r="28" fill="#9C9C9C"/><circle cx="334" cy="52" r="22" fill="#8C8C8C"/></g>' : "") + "</g>" + (o.inn || ""); }
  // the summary poster: Bolt's MEMORY CARD
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap" id="poster"></div>'); pst41(); }
  function pst41() {
    function row(n, q, r) { return '<div class="prow" id="pr_' + n + '" style="border:4px solid #E8751A;background:#fff;border-radius:14px;margin:6px 0;padding:8px 12px"><b style="color:#16407F">' + q + '</b><br><span style="color:#8A3C00">' + r + "</span></div>"; }
    $("poster").innerHTML = '<div class="zhead" style="font-weight:800;font-size:22px;color:#16233F">Bolt\'s MEMORY CARD 记忆卡</div>' + row(1, "A relative clause tells which one. It comes after the noun.", "the girl <u>who fixes bikes</u> <small>关系从句放在名词后面</small>") + row(2, "People: who", "the boy <u>who plays the drums</u> <small>人：who</small>") + row(3, "Things and animals: which or that", "the box <u>that ticks</u> <small>东西和动物：which / that</small>") + row(4, "A relative clause points to only one.", "<small>只指一个</small>") + row(5, "In the middle, the verb goes with the noun before it.", "The girl who fixes bikes <b>is</b> my friend. <small>动词跟着前面的名词</small>");
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(shop41({}) + bolt41(300, 1.25) + scr41(["the girl who …", "?"], "#5CE0A0", 380, 30, 200) + k41("Kim", 120, 1.2, { arm: "wave" }) + dino41(480, 1)) + "</svg>"; }
