
  /* ================= K level 16: small letter, capital letter. The Big Blue Letter, shared art (prefix 108) =================
     needs everything up to kf/foggy.js. Capital letters that matter are blue: C108. The other letters are plain dark: K19.
     wd108(t, z)                 width of a word in the size z
     wrd108(t, x, y, z, o)       a word, middle at x, base line y; o.c 1 = its first letter is a blue capital (html is changed, too: the -> The), 2 = the small first letter is red (wrong / asked), o.f = colour of the rest
     lin108(L, x, y, z, o)       a line of words, middle at x; L = [["the", 1], ["dog", 0] ...]; o.g gap (z * 0.4). Gives html; lin108.X = middles of the words, lin108.W = widths
     crd108(c1, c2, o)           the card "we like you. / the nest is warm.", 392 x 132, middle at (0, 0); c1, c2: 0 small, 1 blue capital; o.L1, o.L2 other lines; o.str: hangs on two strings of this length
     bnr108(o)                   the barn wall with the card on the beam (brn105): o.c1, o.c2, o.t "eve" | "night" | "day"; o.eyes: two eyes in the dark; o.h in front
     fth108(k, o)                a feather 110 long, its writing tip at (0, 0), leans to the right: k "brown" | "blue"; o.p: blue paint on its tip
     ftp108(k, c)                a footprint, middle at (0, 0), 60 high, toes up: "thin" (the bird: three thin toes, one back) "web" (Duck) "paw" (dog)
     big108(c, o)                one letter on a white tile 110 x 130, middle at (0, 0); o.c colour, o.b tile colour
     mom108(o)                   the mother bird: brd105("mom") ; pot108(): the pot with blue paint, bottom at (0, 0)
     sky108(t)                   a big tree at night (t "night") or in the evening (t "eve") with the nest place NP108 on its branch, ground y = 280; o.h
     SFX.scr108 scratch, scratch; SFX.cap108 a letter becomes a capital letter; SFX.sml108 a letter becomes small; SFX.cla108 clang; SFX.brs108 brush */
  var C108 = "#1F6FE0", NP108 = [404, 138];
  SFX.scr108 = function () { [0, 0.5].forEach(function (t) { for (var i = 0; i < 9; i++) bz(1500 + (i * 733) % 1700, t + i * 0.022, 0.016, "sawtooth", 0.05); }); };
  SFX.cap108 = function () { [392, 523, 784].forEach(function (f, i) { bz(f, i * 0.08, 0.24, "triangle", 0.26); }); };
  SFX.sml108 = function () { [659, 494, 392].forEach(function (f, i) { bz(f, i * 0.08, 0.16, "sine", 0.24); }); };
  SFX.cla108 = function () { [311, 466, 740, 1130].forEach(function (f) { bz(f, 0, 0.5, "square", 0.07); }); };
  SFX.brs108 = function () { for (var i = 0; i < 16; i++) bz(700 + (i * 517) % 900 + i * 30, i * 0.028, 0.03, "sine", 0.07); };
  function wd108(t, z) { var s = 0, i; for (i = 0; i < t.length; i++) s += /[ilj.,']/.test(t[i]) ? 0.28 : /[mwWM]/.test(t[i]) ? 0.88 : /[rtf]/.test(t[i]) ? 0.41 : /[A-Z]/.test(t[i]) ? 0.66 : 0.57; return s * z; }
  function wrd108(t, x, y, z, o) {
    o = o || {}; var a = t.charAt(0), r = t.slice(1); if (o.c === 1) a = a.toUpperCase();
    return txt80(o.c ? '<tspan fill="' + (o.c === 1 ? C108 : "#E5324E") + '">' + a + "</tspan>" + r : t, x, y, z, o.f || K19);
  }
  function lin108(L, x, y, z, o) {
    o = o || {}; var g = o.g == null ? z * 0.4 : o.g, w = L.map(function (q) { return wd108(q[0], z); }), W = w.reduce(function (a, b) { return a + b; }, 0) + g * (L.length - 1), p = x - W / 2;
    lin108.X = []; lin108.W = w; return L.map(function (q, i) { var m = p + w[i] / 2; p += w[i] + g; lin108.X.push(m); return wrd108(q[0], m, y, z, { c: q[1] }); }).join("");
  }
  function crd108(c1, c2, o) {
    o = o || {}; var z = o.z || 42;
    return (o.str ? '<path d="M-150 -62 V' + (-66 - o.str) + " M150 -62 V" + (-66 - o.str) + '"' + s19("#8A5A20", 4) + "/>" : "") + R30(-196, -66, 392, 132, 10, "#FFFDF4", K19, 5) + '<circle cx="-150" cy="-54" r="5" fill="#E5533D"/><circle cx="150" cy="-54" r="5" fill="#E5533D"/>' + lin108(o.L1 || [["we", c1], ["like", 0], ["you.", 0]], 0, -10, z) + lin108(o.L2 || [["the", c2], ["nest", 0], ["is", 0], ["warm.", 0]], 0, 44, z);
  }
  function eye108(x, y) { return '<g transform="translate(' + x + " " + y + ')">' + [-13, 13].map(function (d) { return '<ellipse cx="' + d + '" rx="9" ry="11" fill="#fff"/><circle cx="' + (d + 2) + '" cy="1" r="5" fill="#1E2A4A"/>'; }).join("") + "</g>"; }
  function bnr108(o) {
    o = o || {}; var s = brn105({ dark: o.t === "night" ? 1 : 0, door: o.t === "day" ? 1 : 0, h: "" });
    if (o.t === "eve") s = s.split("#D99A5A").join("#C98650") + '<path d="M66 62 V96" fill="none"' + s19(K19, 4) + "/>" + R30(48, 96, 36, 44, 8, "#FFE98A", K19, 5) + '<circle cx="66" cy="120" r="9" fill="#FFB52E"/>';
    return s + (o.t === "night" && !o.see ? gAt(362, 160, 1, R30(-196, -66, 392, 132, 10, "#6E5A78", "#33243A", 5) + '<path d="M-150 -62 V-92 M150 -62 V-92"' + s19("#33243A", 4) + "/>") : gAt(o.x || 362, 160, 1, crd108(o.c1, o.c2, { str: 26 }))) + (o.eyes ? eye108(340, 250) : "") + (o.h || "");
  }
  function fth108(k, o) {
    o = o || {}; var c = k === "blue" ? ["#4FA3F2", "#1F5FB5"] : ["#B07A4A", "#5F3A1C"];
    return '<g transform="rotate(38)"><path d="M0 -20 Q-20 -30 -17 -46 L-10 -44 L-18 -54 Q-18 -84 4 -108 Q20 -84 17 -62 L9 -58 L16 -50 Q16 -30 0 -20Z" fill="' + c[0] + '"' + s19(c[1], 4) + '/><path d="M-6 -20 q-9 2 -10 -7 M6 -20 q9 1 9 -8"' + s19(c[1], 3) + ' fill="none"/><path d="M0 2 Q-3 -50 4 -98" fill="none"' + s19("#fff", 4) + '/><path d="M0 2 L-1 -22"' + s19(c[1], 6) + "/>" + (o.p ? '<path d="M-5 -16 Q-9 2 0 8 Q9 2 5 -16Z" fill="' + C108 + '"' + s19("#123F8C", 3) + "/>" : "") + "</g>";
  }
  function ftp108(k, c) {
    c = c || C108;
    if (k === "thin") return '<path d="M0 6 L0 -28 M0 6 L-20 -20 M0 6 L20 -20 M0 6 V26"' + s19(c, 6) + ' fill="none"/>';
    if (k === "web") return '<path d="M0 26 L-32 -14 Q-16 -18 0 -28 Q16 -18 32 -14Z" fill="' + c + '"/><path d="M0 26 L-32 -16 M0 26 L0 -32 M0 26 L32 -16"' + s19(c, 10) + ' fill="none"/><path d="M-2 18 L-26 -13 M0 16 V-26 M2 18 L26 -13"' + s19("#fff", 3) + "/>";
    return paw105(1.4, c);
  }
  function big108(c, o) { o = o || {}; return R30(-55, -65, 110, 130, 16, o.b || "#fff", K19, 5) + txt80(c, 0, /[a-z]/.test(c) ? 32 : 36, o.z || 104, o.c || (/[A-Z]/.test(c) ? C108 : K19)); }
  function pot108() { return '<path d="M-26 -40 H26 L22 0 H-22Z" fill="#C9D3E6"' + s19(K19, 4.6) + '/><ellipse cy="-40" rx="26" ry="8" fill="' + C108 + '"' + s19(K19, 4.4) + '/><path d="M12 -36 q0 18 6 18 q6 -2 3 -20" fill="' + C108 + '"/>'; }
  function mom108(o) { o = o || {}; return brd105("mom", o.v || "stand", o); }
  function sky108(t, o) {
    o = o || {}; var n = t === "night", i, s = R30(0, 0, 600, 330, 0, n ? "#28386E" : "#FFC98A");
    if (n) s += mon65s105(84, 60) + [[180, 40], [30, 130], [250, 90], [150, 120], [560, 30]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3B0"/>'; }).join("");
    s += '<path d="M-4 280 Q300 262 604 280 V334 H-4Z" fill="' + (n ? "#2B5443" : "#A9DC7E") + '"' + s19(n ? "#1B3A2E" : "#4C9A3A", 5) + "/>";
    s += '<path d="M500 292 Q516 200 498 130 L470 60 H560 L556 140 Q556 220 580 292Z" fill="' + (n ? "#5A3F3A" : "#A8713A") + '"' + s19(n ? "#2B1E2A" : "#5B371B", 5) + '/><path d="M506 150 Q420 158 324 140" fill="none"' + s19(n ? "#2B1E2A" : "#5B371B", 25) + '/><path d="M506 150 Q420 158 324 140" fill="none"' + s19(n ? "#5A3F3A" : "#A8713A", 16) + "/>";
    for (i = 0; i < 6; i++) s += '<circle cx="' + [430, 500, 570, 470, 540, 600][i] + '" cy="' + [20, -6, 20, 50, 56, 60][i] + '" r="42" fill="' + (n ? ["#25523C", "#2F6349"][i % 2] : ["#5FBF6A", "#7CCB6A"][i % 2]) + '"/>';
    return s + (o.h || "");
  }
