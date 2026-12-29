  /* ---------- lesson pictures of level k-1 ---------- */
  PR64.item = ["#2F6FD6", "#E4EEFF", "#163E86"]; PR64.ppl = ["#D6477A", "#FFE6EF", "#8A1F48"]; PR64.anm = ["#1F9D57", "#E3FBEA", "#0E5A30"];
  var PPL68 = ["mom", "dad", "grandma", "baby"], ANM68 = ["dog", "cat", "duck", "rabbit"];
  function kd68(w) { return PPL68.indexOf(w) < 0 ? "anm" : "ppl"; }
  // a window with one of the eight: people from the waist up, animals and the baby whole
  function win68(w, x, y, W, H, o) { var p = PPL68.indexOf(w), v = w === "baby" ? "-68 -112 136 118" : p >= 0 ? "-52 -186 104 108" : w === "rabbit" ? "-70 -124 140 122" : w === "duck" ? "-60 -92 120 104" : "-66 -110 132 115"; return '<svg x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" viewBox="' + (o && o.vb || v) + '">' + who68(w, o) + "</svg>"; }
  // the learned words at the left side; hi = the one that is read now
  function sde68(L, hi) { return L.map(function (w, i) { var c = PR64[kd68(w)]; return gAt(10, 8 + i * 80, 1, R30(0, 0, 122, 74, 12, i === hi ? "#FFF3B0" : "#fff", c[0], 5) + win68(w, 30, 4, 62, 46, { vb: { mom: "-50 -164 100 74", dad: "-50 -178 100 74", grandma: "-50 -170 100 82" }[w] }) + tt9(w, 61, 68, 20, c[2], 800)); }).join(""); }
  // a card with a picture, middle at (0, 0), W wide, 170 high
  function crd68(w, W, word, o) { var c = PR64[kd68(w)]; W = W || 132; return R30(-W / 2, -85, W, 170, 16, "#fff", word ? c[0] : "#5B6B86", 6) + win68(w, -W / 2 + 6, -76, W - 12, word ? 116 : 152, o || {}) + (word ? tt9(w, 0, 72, 29, c[2], 800) : ""); }
  function spt68(x, y, k, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + (r || 0) + ") scale(" + k + ')">' + hnd68() + "</g>"; }
  /* the living room; o.trail = how many marks on the floor (0..1) */
  var TRL68 = [[214, 296, 60], [276, 306, 100], [338, 290, 75], [402, 302, 100], [462, 284, 70], [512, 268, 80]];
  function liv68(h, o) {
    o = o || {}; var n = Math.round((o.trail || 0) * 6);
    return R30(0, 0, 600, 330, 0, "#FFE9C7") + R30(0, 244, 600, 86, 0, "#D9A86A") + '<path d="M0 244 H600 M0 274 H600 M0 304 H600"' + s19("#B98247", 4) + "/>" +
      R30(476, 60, 96, 186, 6, "#6A5A8C", "#5A3410", 7) + R30(488, 74, 72, 172, 0, "#8A78B4") + '<path d="M488 246 L506 222 H560 V246Z" fill="#B98247"/>' +
      R30(330, 44, 108, 84, 6, "#A9E0FB", "#8A5628", 6) + '<path d="M384 44 V128 M330 86 H438"' + s19("#8A5628", 5) + '/><circle cx="356" cy="66" r="11" fill="#FFD84D"/>' +
      '<path d="M26 252 V170 Q26 140 60 140 H124 Q158 140 158 170 V252Z" fill="#4FA3D9"' + s19("#174A74", 5) + "/>" + R30(12, 184, 32, 74, 12, "#7CC4EE", "#174A74", 5) + R30(140, 184, 32, 74, 12, "#7CC4EE", "#174A74", 5) + R30(44, 206, 96, 34, 9, "#7CC4EE", "#174A74", 5) +
      TRL68.slice(0, n).map(function (p) { return '<g transform="translate(' + p[0] + " " + p[1] + ") scale(.4 .26) rotate(" + p[2] + ')">' + hnd68() + "</g>"; }).join("") + (h || "");
  }
  // the open album, middle at (0, 0), 260 wide; four photos with marks; o.sq = the first mark is squished
  function alb68(o) {
    o = o || {}; function ph(x, y, w) { return R30(x - 42, y - 38, 84, 76, 5, "#fff", "#5B6B86", 4) + win68(w, x - 37, y - 33, 74, 66, {}); }
    return R30(-136, -92, 272, 184, 10, "#8E2F4E", "#4A1226", 6) + R30(-126, -84, 124, 168, 5, "#FFF6E0", "#8A5628", 4) + R30(2, -84, 124, 168, 5, "#FFF6E0", "#8A5628", 4) +
      ph(-64, -42, "mom") + ph(-64, 42, "dad") + ph(64, -42, "grandma") + R30(22, 4, 84, 76, 5, "#fff", "#5B6B86", 4) + R30(27, 9, 74, 66, 0, "#9BD0F2") + '<path d="M34 75 Q30 36 64 32 Q98 36 94 75Z" fill="#FFD9E6"' + s19("#C2378A", 3) + "/>" +
      '<g id="mk0">' + spt68(-64, -44, o.sq ? 1.15 : 0.82, -12) + "</g>" + spt68(-60, 40, 0.8, 20) + spt68(66, -44, 0.8, 8);
  }
  function tab68(h) { return R30(0, 0, 600, 330, 0, "#B97A45") + '<path d="M0 60 H600 M0 150 H600 M0 240 H600"' + s19("#8F5A2E", 4) + "/>" + (h || ""); }
  /* the living album: one big photo */
  function pag68(h, o) { o = o || {}; return R30(0, 0, 600, 330, 0, "#F6E3BE") + R30(146, 14, 440, 304, 14, "#FFF8E8", "#C79A5B", 6) + '<g transform="rotate(' + (o.r || 0) + ' 366 165)">' + R30(214, 30, 304, 270, 10, "#fff", "#5B6B86", 6) + R30(228, 44, 276, 242, 4, o.c || "#BFE6F7") + h + "</g>" + [[214, 30], [518, 30]].map(function (p) { return '<path d="M' + (p[0] - 16) + " " + (p[1] + 8) + ' l32 -16"' + s19("#FFD84D", 14) + "/>"; }).join(""); }
  function bph68(w, o) { if (w !== "baby") o.vb = "-70 -188 140 122"; return win68(w, 228, 44, 276, 242, o); }
  // jam over a face in the photo, u = 0 (all) .. 1 (rubbed away), with the cloth
  function jmo68(u) { var n = [[322, 90, 58], [412, 96, 60], [366, 76, 50], [370, 128, 62]].map(function (p) { var r = p[2] * (1 - u); return r < 3 ? "" : '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r.toFixed(1) + '" fill="#D9203F"/>'; }).join(""); return n + (u < 0.05 ? spt68(368, 110, 1.3, 0).replace(/#D9203F/g, "#A8122D") : ""); }
  function clt68(x, y) { return gAt(x, y, 1, '<path d="M-44 -24 Q-10 -40 40 -28 Q54 0 42 28 Q0 42 -42 28 Q-54 0 -44 -24Z" fill="#8FE0E8"' + s19("#1E6F7A", 5) + '/><path d="M-30 -6 Q0 -16 28 -6 M-28 12 Q0 4 28 12" fill="none"' + s19("#1E6F7A", 4) + "/>"); }
  function blk68(u) { return '<g transform="translate(0 ' + (210 * u).toFixed(0) + ')"><path d="M240 286 Q236 110 300 92 Q366 70 430 92 Q496 110 492 286Z" fill="#FFD9E6"' + s19("#C2378A", 5) + '/><path d="M290 130 q10 -12 20 0 t20 0 M400 150 q10 -12 20 0 t20 0 M320 210 q10 -12 20 0 t20 0 M420 236 q10 -12 20 0 t20 0" fill="none"' + s19("#C2378A", 5) + "/></g>"; }
  function hrt68(x, y, k) { return gAt(x, y, k, '<path d="M0 16 Q-26 -4 -14 -16 Q-4 -22 0 -10 Q4 -22 14 -16 Q26 -4 0 16Z" fill="#E5324E"' + s19("#7E1230", 4) + "/>"); }
  /* the garden */
  var BX68 = [196, 304, 412, 520];
  function bus68(i, st, sh) { // st: 0 closed, a part looks out | 1 empty
    var P = ["", '<path d="M26 -62 Q54 -86 34 -112" fill="none"' + s19("#8A4B0C", 19) + '/><path d="M26 -62 Q54 -86 34 -112" fill="none"' + s19("#F7A23B", 12) + '/><path d="M36 -76 l12 5 M38 -92 l12 0 M33 -106 l11 -5"' + s19("#8A4B0C", 5) + "/>", '<path d="M12 -62 L6 -84 Q26 -98 38 -82 L40 -62Z" fill="#FFD84D"' + s19("#A85A08", 4) + '/><circle cx="24" cy="-80" r="3.6" fill="#1E2A4A"/><path d="M36 -84 L66 -78 L38 -68Z" fill="#FF9F3D"' + s19("#A85A08", 4) + "/>", '<path d="M-9 -66 Q-28 -112 -14 -116 Q2 -114 -1 -68Z M9 -66 Q28 -112 14 -116 Q-2 -114 1 -68Z" fill="#D9C6B8"' + s19("#6B5A52", 4) + '/><path d="M-9 -74 Q-18 -104 -12 -107 Q-6 -104 -6 -76Z M9 -74 Q18 -104 12 -107 Q6 -104 6 -76Z" fill="#FFB3C0"/>'][i];
    return '<g class="' + (sh ? "shiver" : "") + '">' + (st ? "" : P) + '<path d="M-46 4 Q-64 -34 -34 -48 Q-24 -80 8 -70 Q42 -76 42 -42 Q64 -26 46 4Z" fill="#4FAE58"' + s19("#1F6B33", 5) + '/><path d="M-26 -22 q8 -10 16 0 M6 -44 q8 -10 16 0 M10 -14 q8 -10 16 0" fill="none"' + s19("#2F8A42", 5) + "/></g>";
  }
  function gar68(h) { return R30(0, 0, 600, 330, 0, "#A9E0FB") + '<circle cx="548" cy="44" r="26" fill="#FFD84D"' + s19("#E08A00", 5) + "/>" + cld65(250, 50, 0.6, "#fff") + cld65(430, 38, 0.5, "#fff") + '<path d="M0 176 Q150 156 300 172 T600 168 V330 H0Z" fill="#8FD36B"' + s19("#4C9A3A", 5) + "/>" + [[160, 200], [350, 318], [470, 322], [580, 206], [250, 196]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + ["#FF9BB3", "#FFD84D", "#fff"][i % 3] + '"/>'; }).join("") + (h || ""); }
  // the four bushes; out = how many animals are out (they sit in front), sh = the bush that shakes, X = [i, y, extra] drawn instead
  function row68(out, sh) { return BX68.map(function (x, i) { return gAt(x, 212, 0.98, bus68(i, i < out ? 1 : 0, i === sh || sh === 9)); }).join("") + ANM68.slice(0, out).map(function (w, i) { return gAt(BX68[i], 308, 0.92, ani68(w)); }).join(""); }
  function ani68(w, o) { return w === "dog" ? who68("dog", {}) + mou68() : who68(w, o); }
  function mou68() { return '<path d="M-17 -57 Q-22 -48 -15 -44 Q-12 -37 -4 -40 Q2 -35 7 -40 Q15 -38 16 -45 Q22 -50 16 -57 Q0 -46 -17 -57Z" fill="#E5324E"/><path d="M-7 -53 Q0 -46 7 -53" fill="none"' + s19("#1E2A4A", 2.6) + '/><circle cx="-20" cy="-42" r="2.6" fill="#E5324E"/><circle cx="21" cy="-41" r="2" fill="#E5324E"/>'; }
  function str68() { return '<path d="M0 14 Q-20 -2 -13 -14 Q0 -20 13 -14 Q20 -2 0 14Z" fill="#E5324E"' + s19("#7E1230", 4) + '/><path d="M-9 -16 L0 -10 L9 -16 M0 -10 V-24" fill="none"' + s19("#1F9D57", 5) + '/><path d="M-5 -5 v2 M5 -5 v2 M0 4 v2"' + s19("#FFE98A", 3.4) + "/>"; }
  /* the detective table */
  function det68(h) { return R30(0, 0, 600, 330, 0, "#2B3466") + [0, 1].map(function (s) { var x = s ? 470 : 0; return R30(x, 0, 130, 190, 0, "#8E2F4E", "#4A1226", 5) + '<path d="M' + (x + 32) + " 0 V186 M" + (x + 65) + " 0 V186 M" + (x + 98) + ' 0 V186"' + s19("#4A1226", 5) + "/>"; }).join("") + '<path d="M300 0 V26"' + s19("#141C44", 7) + '/><path d="M250 62 Q256 26 300 26 Q344 26 350 62Z" fill="#1F9D57"' + s19("#0E4A2A", 5) + '/><path d="M256 64 H344 L470 200 H130Z" fill="#4A5594"/><path d="M0 200 H600 V330 H0Z" fill="#A8692F"/><path d="M0 200 H600"' + s19("#5A3410", 7) + "/>" + (h || ""); }
  function ppr68(x, y, k, h) { return gAt(x, y, k, R30(-78, -78, 156, 156, 8, "#fff", "#5B6B86", 5) + h); }
  function lup68(h) { return '<path d="M66 66 L118 118"' + s19(K19, 27) + '/><path d="M66 66 L118 118"' + s19("#8A5628", 16) + '/><circle r="88" fill="#fff"' + s19(K19, 16) + '/><circle r="88" fill="none"' + s19("#FFC93C", 7) + "/>" + h; }
  // a stamp: a wooden handle, a picture of the owner on it; foot at (0, 0)
  function stm68(w) { return '<path d="M-13 -48 V-20 H13 V-48Z" fill="#C98A45"' + s19("#5A3410", 5) + "/>" + R30(-46, -22, 92, 22, 6, "#5B6B86", "#1E2A4A", 5) + '<circle cy="-92" r="48" fill="#FFF3D6"' + s19("#5A3410", 5) + "/>" + win68(w, -40, -134, 80, 80, {}); }
  /* the floor from very near: u = how far we have gone along the trail */
  function flr68(u, h) { var i, s = R30(0, 0, 600, 330, 0, "#8A78B4") + R30(0, 96, 600, 22, 0, "#F4EFE2", "#5B4A7E", 4) + '<path d="M0 120 H600 V330 H0Z" fill="#D9A86A"/>' + [150, 194, 256].map(function (y) { return '<path d="M0 ' + y + ' H600"' + s19("#B98247", 5) + "/>"; }).join(""); for (i = 0; i < 12; i++) { var x = 90 + i * 150 - u * 900; if (x > -90 && x < 700) s += '<g transform="translate(' + x.toFixed(0) + " " + (i % 2 ? 286 : 222) + ") scale(1.05 .62) rotate(" + (i % 2 ? 100 : 78) + ')">' + hnd68() + "</g>"; } return s + (h || ""); }
  // the cat sleeps, rolled up, foot at (0, 0), 130 wide
  function csl68() { var K = s19("#8A4B0C", 4); return '<path d="M-62 -4 Q-74 -58 -8 -62 Q58 -62 62 -20 Q62 0 40 0 H-44 Q-60 0 -62 -4Z" fill="#F7A23B"' + K + '/><path d="M-24 -60 q8 12 4 22 M0 -62 q8 12 4 22 M24 -58 q6 10 2 20"' + s19("#8A4B0C", 5) + ' fill="none"/><path d="M58 -18 Q40 2 -4 -6" fill="none"' + s19("#8A4B0C", 19) + '/><path d="M58 -18 Q40 2 -4 -6" fill="none"' + s19("#F7A23B", 12) + "/>" + gAt(-46, -24, 1, '<path d="M-22 -12 L-24 -38 L-6 -24Z M8 -24 L24 -36 L22 -10Z" fill="#F7A23B"' + K + '/><ellipse rx="27" ry="23" fill="#F7A23B"' + K + '/><path d="M-16 -1 q5 6 10 0 M6 -1 q5 6 10 0 M-4 11 q4 4 8 0" fill="none"' + s19(K19, 3.4) + '/><path d="M-4 5 H4 L0 9Z" fill="#E5637A"/><path d="M-3 -21 v8 M4 -21 v8"' + s19("#8A4B0C", 4) + "/>"); }
  // the curtain at the end of the hall, 240 wide, from x; u = pulled open
  function cur68(x, u, sh) { var w = 240 * (1 - 0.74 * u), i, s = ""; for (i = 1; i < 5; i++) s += '<path d="M' + (x + w * i / 5).toFixed(0) + ' 22 V288"' + s19("#7E1230", 5) + "/>"; return '<path d="M' + (x - 14) + " 16 H" + (x + 254) + '"' + s19("#5A3410", 11) + '/><g class="' + (sh ? "shiver" : "") + '">' + R30(x, 20, w, 272, 6, "#D9334F", "#7E1230", 6) + s + "</g>"; }
  function sun68(h) { return R30(0, 0, 600, 330, 0, "#FFF1C9") + R30(0, 270, 600, 60, 0, "#D9A86A", "#B98247", 5) + R30(40, 34, 130, 110, 8, "#A9E0FB", "#8A5628", 6) + '<path d="M105 34 V144 M40 88 H170"' + s19("#8A5628", 5) + "/>" + (h || ""); }
  // the rule as a formula: picture card + word
  function rl68(w, x, y, t) { var c = PR64[kd68(w)]; return gAt(x, y, 1, crd68(w, 150, 1)) + R30(x - 66, y + 90, 132, 36, 12, "#fff", c[0], 4) + tt9(t, x, y + 116, 25, c[0], 800); }
  /* ---------- the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38 tmap39 tmap40 tmap44 tmap45 tmap47 tmap48 tmap50 tmap51 tmap54 tmap58 tmap59 tmap62 tmap63 tmap64 tmap65 tmap68" id="poster"></div>'); pst68(); }
  function pst68() {
    function row(n, k, q, r) { return '<div class="prow r61 r68" id="pr_' + n + '" style="border-color:' + PR64[k][0] + ';background:#fff"><span class="q65" style="color:' + PR64[k][2] + '">' + q + '</span><span class="w68">' + r + "</span></div>"; }
    function P(L) { return L.map(function (w) { return '<i class="p68"><svg viewBox="0 0 80 70">' + kill19(win68(w, 0, 0, 80, 70, {})) + "</svg>" + w + "</i>"; }).join(""); }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-40 -50 80 84">' + kill19(hnd68()) + "</svg>NAMING WORDS</div>" + row(1, "ppl", "a name for a person", P(PPL68)) + row(2, "anm", "a name for an animal", P(ANM68)) + row(3, "item", "naming word", '<b class="n68">= noun</b>');
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(liv68(gAt(360, 316, 1.15, fam68("dad", { face: "o" })) + gAt(250, 316, 1.15, fam68("mom", { face: "o" })) + gAt(478, 318, 1.15, fam68("grandma", { face: "o" })) + gAt(96, 318, 1.15, sit46("dog", {})) + spt68(300, 86, 1.3, -10) + spt68(430, 74, 1, 14) + spt68(180, 100, 1, -20), {})) + "</svg>"; }
  MUS46.hom68 = [[523, 0, 659, 0, 784, 0, 659, 0, 698, 0, 784, 698, 659, 0, 0, 0, 587, 0, 698, 0, 880, 0, 698, 0, 784, 0, 659, 587, 523, 0, 0, 0], [131, 196, 175, 196, 147, 175, 196, 131], 165, "triangle"];
  MUS46.det68 = [[330, 0, 0, 392, 0, 0, 370, 0, 330, 0, 0, 294, 0, 0, 311, 0, 330, 0, 0, 392, 0, 0, 494, 0, 466, 0, 440, 0, 392, 0, 0, 0], [82, 98, 92, 98, 82, 98, 123, 92], 165, "sine"];
  MUS46.gar68 = [[784, 0, 880, 988, 1175, 0, 988, 0, 880, 0, 784, 880, 988, 0, 0, 0, 659, 0, 784, 880, 988, 0, 880, 0, 784, 0, 740, 0, 784, 0, 0, 0], [98, 147, 131, 147, 82, 123, 147, 98], 150, "triangle"];
  MUS46.tip68 = [[440, 0, 0, 0, 523, 0, 0, 0, 494, 0, 440, 0, 415, 0, 0, 0, 440, 0, 0, 0, 659, 0, 0, 0, 587, 0, 523, 0, 494, 0, 0, 0], [110, 110, 82, 82, 110, 110, 87, 82], 160, "sine"];
