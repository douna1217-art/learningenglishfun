  /* ===================== Too Many Frogs! shared by the lesson and the games (Grade 1, level 4; needs everything up to ic/pond.js and od/day.js) =====================
     One toy frog became many. Orange = one (singular noun), green = more than one (plural noun). The small S is snake27, the S of Grade 2 "S Takes a Day Off".
     Things stand on (0, 0); all places are 600 x 330, the floor at y = 300. */
  var K44 = { one: ["#F5A623", "#8A5A08", "#FFF3C9"], more: ["#2FA36B", "#14603B", "#DDF7E7"], e: ["#7A3FD0", "#3E1A7A"] };
  var ES44 = { fox: 1, box: 1, bus: 1, dish: 1, peach: 1, glass: 1 };
  function plu44(w) { return w + (ES44[w] ? "es" : "s"); }
  // a word as ONE text: the ending (s green, es: e purple + s green) in its colour; end: "" | "s" | "es"
  function wrd44(w, end, x, y, o) {
    o = o || {}; var fs = o.fs || 40, t = function (s, f) { return '<tspan fill="' + f + '">' + s + "</tspan>"; };
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" style="font-family:Fredoka,sans-serif">' + t(w, K19) + (end ? o.plain ? t(end, K19) : (end === "es" ? t("e", K44.e[0]) : "") + t("s", "#0F8A4E") : "") + "</text>";
  }
  function wcd44(w, end, o) { // the word on a card
    o = o || {}; var fs = o.fs || 40, W = o.w || wd20(w + (end || ""), fs) + 34, h = fs * 1.55, c = o.plain ? ["#5B6B86", "#5B6B86", "#fff"] : end ? K44.more : K44.one;
    return R30(-W / 2, -h / 2, W, h, 12, o.plain ? "#fff" : c[2], c[0], 5) + wrd44(w, end, 0, fs * 0.34, o);
  }
  function lbl44(t, k) { return R30(-wd20(t, 24) / 2 - 12, -18, wd20(t, 24) + 24, 36, 9, K44[k][0], K44[k][1], 4) + tt9(t, 0, 8, 24, k === "one" ? "#3A2400" : "#fff", 800); }
  /* ---------- things ---------- */
  var TH44 = {
    frog: function () { return '<path d="M26 -40 h16 M42 -52 v24" ' + s19("#8A5A08", 13) + '/><path d="M26 -40 h16 M42 -52 v24"' + s19("#FFD84D", 6) + "/>" + pic38("frog", {}); }, // a toy frog with a key
    box: function () { return '<path d="M-38 -58 L-54 -76 H-10 L0 -58 L10 -76 H54 L38 -58Z" fill="#E8BE8A"' + s19("#7A4A1E", 4) + "/>" + R30(-38, -58, 76, 58, 3, "#D9A25F", "#7A4A1E", 4) + '<path d="M-10 -58 V-34 H10 V-58" fill="#F3DDB8"' + s19("#7A4A1E", 3) + "/>"; },
    dish: function () { return '<path d="M-46 -20 Q-34 0 0 0 Q34 0 46 -20Z" fill="#8FC6F5"' + s19("#1D4F8F", 4) + '/><ellipse cy="-20" rx="46" ry="11" fill="#fff"' + s19("#1D4F8F", 4) + '/><ellipse cy="-20" rx="28" ry="5" fill="#CFE6FA"/>'; },
    peach: function () { return '<path d="M0 -62 Q34 -78 38 -40 Q36 0 0 0 Q-36 0 -38 -40 Q-34 -78 0 -62Z" fill="#FFB08A"' + s19("#A33A14", 4) + '/><path d="M0 -62 Q-14 -34 0 -4" fill="none"' + s19("#E5533D", 4) + '/><path d="M0 -62 Q6 -88 32 -84 Q26 -62 0 -62Z" fill="#5DB85A"' + s19("#1F5A24", 4) + "/>"; },
    cake: function () { return R30(-40, -40, 80, 40, 6, "#FF9DB8", "#8A2F55", 4) + '<path d="M-40 -40 Q-40 -58 -20 -58 H20 Q40 -58 40 -40 v8 q-8 12 -16 0 t-16 0 t-16 0 t-16 0 t-16 0Z" fill="#FFF6E8"' + s19("#8A2F55", 4) + '/><path d="M0 -58 V-80"' + s19("#4C8DF0", 8) + '/><path d="M0 -100 Q10 -90 0 -82 Q-10 -90 0 -100Z" fill="#FFD84D"' + s19("#C8641B", 3) + "/>"; },
    balloon: function (o) { var c = [["#E5533D", "#7A1D10"], ["#4C8DF0", "#1D3F8A"], ["#8C5BD9", "#3D2585"], ["#F5A623", "#8A5A08"]][((o || {}).i || 0) % 4]; return '<path d="M0 -44 Q-10 -24 4 0" fill="none"' + s19("#5B6B86", 4) + '/><path d="M-8 -36 L0 -48 L8 -36Z" fill="' + c[0] + '"' + s19(c[1], 4) + '/><ellipse cy="-82" rx="30" ry="36" fill="' + c[0] + '"' + s19(c[1], 4) + '/><path d="M-14 -96 Q-10 -106 0 -108" fill="none"' + s19("#fff", 6) + "/>"; },
    duck: function () { return pic39("duck", {}); }, hat: function () { return TG39.hat(); }, cup: function () { return TG39.cup(); }, ball: function () { return pic39("ball", {}); }, bus: function () { return pic39("bus", {}); }, fox: function () { return pic38("fox", {}); }, friend: function (o) { return pic38(["bear", "cat", "dog", "pig"][((o || {}).i || 0) % 4], {}); }
  };
  var WD44 = { frog: 88, box: 114, dish: 100, peach: 84, cake: 92, balloon: 72, duck: 78, hat: 96, cup: 92, ball: 70, bus: 116, fox: 92, friend: 88 };
  function thg44(w, o) { return TH44[w](o); }
  // n things in a row, the middle at (0, 0); o.gap factor, o.pile: dishes on top of each other
  function row44(w, n, o) { o = o || {}; var g = WD44[w] * (o.gap || 1), h = "", i; for (i = 0; i < n; i++) h += o.pile ? gAt(0, -i * 17, 1, thg44(w, { i: i })) : gAt((i - (n - 1) / 2) * g, 0, 1, thg44(w, { i: i })); return h; }
  /* ---------- the flood of toy frogs: f = 0 empty ... 1 up to the ceiling ---------- */
  function fld44(f, o) {
    o = o || {}; var h = "", rows = Math.round(f * 9), r, i, F = o.x0 || 0, T = o.x1 || 600;
    for (r = rows - 1; r >= 0; r--) for (i = 0; F + i * 66 + (r % 2) * 33 < T + 30; i++) h += '<g transform="translate(' + (F + i * 66 + (r % 2) * 33 + (i * 7 % 5) * 2) + " " + (330 - r * 34 + (i * 5 % 4) * 3) + ") rotate(" + ((i * 37 + r * 53) % 40 - 20) + ') scale(.86)">' + pic38("frog", {}).replace(/ id="[^"]*"/g, "") + "</g>";
    return h;
  }
  // the frog ruler on the wall: v = 0 (no frogs) ... 8 (up to the ceiling); 46 wide, 226 high, the zero at (0, 0)
  function rul44(v) { var h = R30(-23, -218, 46, 232, 8, "#FFF6E0", "#8A5A08", 5), i; for (i = 0; i <= 8; i++) h += '<path d="M-20 ' + -i * 25 + " h" + (i % 4 ? 12 : 20) + '"' + s19("#8A5A08", 4) + "/>"; return h + (v > 0 ? R30(4, -v * 25, 14, v * 25, 4, "#5DBB4A", "#1F5A24", 3) : "") + '<path d="M22 ' + -v * 25 + ' l20 -12 v24Z" fill="#E5533D"' + s19("#7A1D10", 3) + "/>"; }
  /* ---------- the toy shop ---------- */
  function shp44(o) { // inside; o.night; o.f flood; o.v ruler (undefined: no ruler); o.empty: no toys on the shelves
    o = o || {}; var n = o.night, i, h = R30(0, 0, 600, 330, 0, n ? "#2B3A6B" : "#FFE9C7"); for (i = 0; i < 12; i += 2) h += '<path d="M' + i * 50 + ' 0 h50 V268 h-50Z" fill="' + (n ? "#26335F" : "#FFDFAF") + '"/>';
    h += '<path d="M0 268 H600 V330 H0Z" fill="' + (n ? "#3A2A4A" : "#C98F5E") + '"/><path d="M0 268 H600"' + s19(n ? "#1E1530" : "#8A5A2E", 5) + "/>";
    [96, 176].forEach(function (y, r) { h += '<path d="M150 ' + y + ' H584"' + s19(n ? "#1E1530" : "#8A5A2E", 11) + "/>"; if (!o.empty) [["ball", "hat", "cup", "duck", "box", "ball"], ["box", "peach", "ball", "cup", "hat", "dish"]][r].forEach(function (w, j) { h += gAt(190 + j * 72, y - 6, 0.56, thg44(w)); }); });
    return h + (o.v == null ? "" : gAt(60, 262, 1, rul44(o.v))) + (o.f ? fld44(o.f) : "");
  }
  // the shop from outside, the door in the middle; o.sign, o.t: hour on the clock, o.open, o.in: what is seen behind the door and the windows
  function frt44(o) {
    o = o || {}; var i, a = ""; for (i = 0; i < 10; i++) a += '<path d="M' + (60 + i * 48) + ' 78 h48 v22 q-24 20 -48 0Z" fill="' + (i % 2 ? "#fff" : "#E5533D") + '"' + s19("#7A1D10", 4) + "/>";
    return R30(0, 0, 600, 330, 0, "#BDE6FF") + '<path d="M0 296 H600 V330 H0Z" fill="#B9C2D0"/>' + R30(60, 20, 480, 278, 4, "#FFC861", "#8A5A08", 5) + [84, 384].map(function (x) { return R30(x, 124, 132, 128, 5, "#FFF6E0", "#8A5A08", 5) + (o.win || ""); }).join("") + R30(250, 124, 100, 174, 4, o.open ? "#FFF6E0" : "#4C8DF0", "#1D3F8A", 5) + (o.open ? "" : R30(266, 142, 68, 70, 4, "#DDF1FF", "#1D3F8A", 4) + '<circle cx="334" cy="230" r="6" fill="#FFD84D"' + s19("#8A5A08", 3) + "/>") + a + R30(176, 30, 248, 44, 8, "#fff", "#8A5A08", 4) + tt9("TOY SHOP", 300, 64, 34, "#7A1D10", 800) + (o.t == null ? "" : gAt(494, 50, 0.74, clk44(o.t)));
  }
  function clk44(t) { var a = (t % 12) * 30, m = (t % 1) * 360; return '<circle r="34" fill="#fff"' + s19("#1E2A4A", 6) + "/>" + tt9("12", 0, -17, 13, K19, 800) + tt9("3", 25, 5, 13, K19, 800) + tt9("6", 0, 28, 13, K19, 800) + tt9("9", -25, 5, 13, K19, 800) + '<path d="M0 0 V-15" transform="rotate(' + a + ')"' + s19("#1E2A4A", 6) + '/><path d="M0 0 V-24" transform="rotate(' + m + ')"' + s19("#D91E3A", 4) + '/><circle r="4" fill="#1E2A4A"/>'; }
  /* ---------- the letter E, who plays the drum and helps with -es; about 100 high ---------- */
  function lte44(o) { o = o || {}; var k = K44.e[1]; return '<path d="M-14 0 v14 M14 0 v14"' + s19(k, 8) + '/><path d="M-30 -96 H32 V-72 H-4 V-60 H26 V-38 H-4 V-24 H34 V0 H-30Z" fill="' + K44.e[0] + '"' + s19(k, 5) + '/><path d="M-30 -52 L-56 ' + (o.arm === "up" ? "-84" : "-34") + " M30 -48 L56 " + (o.arm === "up" ? "-80" : "-32") + '"' + s19(k, 8) + '/><circle cx="-16" cy="-80" r="9" fill="#fff"' + s19(k, 3) + '/><circle cx="8" cy="-80" r="9" fill="#fff"' + s19(k, 3) + '/><circle cx="-15" cy="-79" r="4" fill="#1E2A4A"/><circle cx="9" cy="-79" r="4" fill="#1E2A4A"/>' + (o.face === "o" ? '<ellipse cx="-14" cy="-54" rx="6" ry="8" fill="#fff"' + s19(k, 3) + "/>" : '<path d="M-23 -58 Q-14 -46 -5 -58" fill="none"' + s19("#fff", 5) + "/>"); }
  function drm44() { return R30(-44, -52, 88, 52, 8, "#E5533D", "#7A1D10", 5) + '<path d="M-44 -44 L-15 -8 L15 -44 L44 -8" fill="none"' + s19("#FFD84D", 5) + '/><ellipse cy="-52" rx="44" ry="12" fill="#fff"' + s19("#7A1D10", 5) + "/>"; }
  function his44(o) { return R30(-46, -24, 92, 46, 20, "#fff", "#1E2A4A", 4) + '<path d="M-30 20 l-10 18 l26 -18Z" fill="#fff"' + s19("#1E2A4A", 4) + '/><path d="M-28 17 h20" ' + s19("#fff", 6) + "/>" + tt9((o || {}).t || "ssss", 0, 9, 28, "#0F8A4E", 800); }
  function cld44(w, end, o) { // a rain cloud with a word
    o = o || {}; return '<path d="M-84 26 Q-116 20 -108 -8 Q-100 -34 -68 -28 Q-56 -62 -16 -56 Q8 -78 40 -56 Q74 -62 82 -30 Q114 -30 112 0 Q108 26 82 26Z" fill="#fff"' + s19("#5B6B86", 5) + "/>" + wrd44(w, end, 0, 12, { fs: o.fs || 40, plain: o.plain });
  }
  function nte44(t) { return '<g transform="rotate(-5)">' + R30(-80, -46, 160, 92, 4, "#FFF6CE", "#8A5A08", 4) + tt9(t || "one S", 0, 12, 40, "#2F6FD6", 800) + [[-58, 28], [48, -26], [60, 26]].map(function (q) { return '<path d="M' + q[0] + " " + (q[1] - 10) + ' q9 12 0 16 q-9 -4 0 -16Z" fill="#6DC1F5"' + s19("#1D6FB0", 2.5) + "/>"; }).join("") + "</g>"; }
