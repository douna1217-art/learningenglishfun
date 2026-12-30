  /* ================= K level 18: the end marks. Three Strange Tracks, shared art (prefix 114) =================
     needs everything up to kg17/tall.js. Colours C114: "." blue, "?" purple, "!" red. In a question all marks have ONE colour (K19 or o.c), so that nobody picks by colour.
     mrk114(k, x, y, z, o)   an end mark k "." "?" "!", middle at x, base line y, size z like a font size (0.8 z high); o.c colour, o.e with a white edge; o.part "dot" | "top": only one part
     wm114(k, z)             its width.   NAM114[k] = its name
     lin114(L, k, x, y, z, o) a sentence: L = [["The"], ["dog"], ["runs"]] (as lin111, without the period), k = its end mark (or ""), o.mc colour of the mark (default: C114[k]), o.mz its size (1.15 z), o.g; lin114.X, .W words; lin114.M = middle x of the mark; lin114.x0, .x1 the ends
     til114(k, o)            a tile 96 x 96 with the mark, middle at (0, 0); o.n with its name below (then 150 x 122), o.c, o.b
     trk114(k, P, o)         a track in the sand along the points P [[x, y], ...]: one mark every o.d (60), size o.z (40; o.z1 = size at the end), o.c colour (default: pressed sand), o.u 0..1 how far, o.up: the marks stay upright (default: they turn with the way, their top to the front), o.from: start distance.   at114(P, u) = [x, y, angle] on the way
     whl114(k, r, a, o)      balloon wheel from the side, middle at (0, 0), radius r, turned by a degrees; its mark on the hub stays upright (o.nm no mark) and as a thick stamp on the tread
     wal114(v, o)            Walrus from the front, feet at (0, 0), about 150 high; v stand wave call point laugh sit(sits in the sand, 118 high) clap; o.arm (html in the raised right flipper), o.still
     tri114(o)               the tricycle from the side, looks to the right, wheels at y = 0, 190 wide; o.w [far ".", front "?", near "!"] 1 = is on, o.a angle of the wheels, o.who: Walrus rides (about 210 high), o.wave, o.h2 (html on the back rack at (0, 0) = its floor)
     top114(o)               tricycle with Walrus seen from above, goes up, wheels at x -34 "." (back left), 0 "?" (front), 34 "!" (back right)
     dun114(o)               the beach with dunes 600 x 330, sand from y = 190; o.t "night" | "dawn" | "day" | "eve"; o.pier: the long pier far away; o.ring: the end of the sand ring at the left; o.h.  SND114[t] = colour of a mark pressed into this sand
     fog114(x, y, k)         a fog bank, middle bottom at (x, y), about 300 x 170
     umb114(o)               a closed umbrella, its tip down at (0, 0), 118 high, the handle is a hook; o.r degrees
     sea114(o), puf114(o)    Seahorse, a hook like in a question mark (middle x 0, from y -150 to y -52), Pufferfish, a ball (middle at (0, -14), r 21): together they are a question mark 150 high; o.lit
     und114(o)               under water 600 x 330; o.h
     hst114(u, o)            the high striker, foot at (0, 0), 262 high: a round lamp (the dot) and over it the light that goes up to the bell, u 0..1; o.hit: the lamp is lit; o.c colour of the light
     fer114(o) car114(o) swb114(o)   Ferris wheel (210 high, 180 wide), carousel (178 high, 190 wide), swing boat (168 high, 180 wide), foot at (0, 0); o.on: lamps lit and it moves (css), o.r = list of riders [html, ...] (feet at (0, 0), about 100 high; they are made smaller)
     far114(o)               the fair on the pier 600 x 330, boards from y = 268; o.t "day" | "eve" (dark), o.on [wheel, carousel, boat], o.no: without rides, o.h
     cer114(o)               the card "You finished Kindergarten!", 380 x 216, middle at (0, 0): photo o.me (0..3), the lines "I sing." "Who is it?" "I jump!"; o.n = how many marks are stamped (0..3)
     SFX.per114 bump, SFX.que114 whoop and bump, SFX.exc114 up, ding and bump (SFS114[k]()), SFX.bel114 the bell of the tricycle, SFX.fog114 */
  var C114 = { ".": "#2F6FD6", "?": "#8C3FD0", "!": "#E5432E" }, NAM114 = { ".": "period", "?": "question mark", "!": "exclamation mark" }, SND114 = { night: "#454672", dawn: "#B5733A", day: "#B27A30", eve: "#8E5236" };
  SFX.per114 = function () { bz(150, 0, 0.09, "sine", 0.55); bz(95, 0.05, 0.14, "sine", 0.55); };
  SFX.que114 = function () { for (var i = 0; i < 12; i++) bz(300 + 520 * Math.sin(i / 11 * 2.3), i * 0.035, 0.05, "triangle", 0.22); bz(150, 0.5, 0.09, "sine", 0.55); bz(95, 0.55, 0.14, "sine", 0.55); };
  SFX.exc114 = function () { for (var i = 0; i < 9; i++) bz(340 + i * 110, i * 0.022, 0.03, "triangle", 0.2); bz(1568, 0.22, 0.3, "sine", 0.3); bz(2350, 0.22, 0.2, "sine", 0.1); bz(150, 0.5, 0.09, "sine", 0.55); bz(95, 0.55, 0.14, "sine", 0.55); };
  var SFS114 = { ".": function () { SFX.per114(); }, "?": function () { SFX.que114(); }, "!": function () { SFX.exc114(); } };
  SFX.bel114 = function () { [0, 0.24].forEach(function (t) { bz(1980, t, 0.22, "sine", 0.24); bz(2960, t, 0.16, "sine", 0.1); }); };
  SFX.fog114 = function () { for (var i = 0; i < 22; i++) bz(120 + 40 * Math.sin(i * 0.4), i * 0.07, 0.09, "sine", 0.08); };
  function wm114(k, z) { return z * (k === "?" ? 0.52 : 0.21); }
  function mrk114(k, x, y, z, o) {
    o = o || {}; var c = o.c || K19, n = function (v) { return Math.round(v * z * 10) / 10; }, d = k === "?" ? "M" + n(-0.19) + " " + n(-0.57) + " C" + n(-0.19) + " " + n(-0.77) + " " + n(0.2) + " " + n(-0.77) + " " + n(0.2) + " " + n(-0.57) + " C" + n(0.2) + " " + n(-0.45) + " 0 " + n(-0.47) + " 0 " + n(-0.34) : "M0 " + n(-0.71) + " V" + n(-0.37), p = o.part;
    var dr = function (a, col) { return (k === "." || p === "dot" ? "" : '<path d="' + d + '" fill="none"' + s19(col, n(0.155) + a) + "/>") + (p === "top" ? "" : '<circle cy="' + n(-0.1) + '" r="' + (n(0.1) + a / 2) + '" fill="' + col + '"/>'); };
    return '<g transform="translate(' + x + " " + y + ')">' + (o.e ? dr(Math.max(5, z * 0.09), "#fff") : "") + dr(0, c) + "</g>";
  }
  function wd114(t, z) { return wd111(t, z) - (t === "it" ? 0.16 : t === "is" ? 0.08 : t === "sing" || t === "swim" ? 0.06 : 0) * z; }
  function lin114(L, k, x, y, z, o) {
    o = o || {}; var g = o.g == null ? z * 0.34 : o.g, mz = o.mz || z * 1.15, m = k ? wm114(k, mz) + z * 0.1 : 0, w = L.map(function (q) { return wd114(q[0], z); }), W = w.reduce(function (a, b) { return a + b; }, 0) + g * (L.length - 1),  p = x - m / 2 - W / 2, X = [], s = L.map(function (q, i) { var c = p + w[i] / 2; p += w[i] + g; X.push(c); return wrd111(q[0], c, y, z, { c: q[0] === "I" ? K19 : q[1], c2: q[2], f: o.f }); }).join("");
    if (o.max && W + m > o.max) { var q1 = o.max / (W + m) * 0.995, o2 = {}, k1; for (k1 in o) o2[k1] = o[k1]; o2.max = 0; o2.mz = mz * q1; o2.g = g * q1; return lin114(L, k, x, y, z * q1, o2); } lin114.X = X; lin114.W = w; lin114.x0 = x - m / 2 - W / 2; lin114.M = x - m / 2 + W / 2 + z * 0.1 + wm114(k || ".", mz) / 2; lin114.x1 = x + W / 2 + m / 2;
    return s + (k && !o.no ? mrk114(k, lin114.M, y, mz, { c: o.mc || C114[k] }) : "");
  }
  function til114(k, o) { o = o || {}; return o.n ? R30(-88, -58, 176, 118, 16, o.b || "#fff", o.c || C114[k], 5) + mrk114(k, 0, 18, 88, { c: o.c || C114[k] }) + txt80(NAM114[k], 0, 46, k === "!" ? 18 : 20, K19) : R30(-48, -48, 96, 96, 16, o.b || "#fff", K19, 5) + mrk114(k, 0, 32, 80, { c: o.c || C114[k] }); }
  function len114(P) { var l = 0, i; for (i = 1; i < P.length; i++) l += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return l; }
  function dst114(P, d) { var i, l; for (i = 1; i < P.length; i++) { l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d <= l || i === P.length - 1) { var v = l ? d / l : 0; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * v, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * v, Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]) * 57.3 + 90]; } d -= l; } }
  function at114(P, u) { return dst114(P, u * len114(P)); }
  function crv114(P) { var o = [], i, t; for (i = 0; i < P.length - 1; i++) { var a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (t = 0; t < 1; t += 0.125) o.push([0, 1].map(function (j) { return 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); })); } o.push(P[P.length - 1]); return o; }
  function trk114(k, P, o) {
    o = o || {}; var l = len114(P), z = o.z || 40, z1 = o.z1 || z, d = o.from || 0, s = "", st = o.d || 60, u = o.u == null ? 1 : o.u;
    while (d <= l * u + 0.01) { var a = dst114(P, d), q = z + (z1 - z) * d / l; s += '<g transform="translate(' + a[0].toFixed(1) + " " + a[1].toFixed(1) + ")" + (o.up ? "" : " rotate(" + a[2].toFixed(1) + ")") + '">' + mrk114(k, 0, q * 0.4, q, { c: o.c || SND114[o.t || "day"], e: o.e }) + "</g>"; d += st * q / z; }
    return s;
  }
  function whl114(k, r, a, o) {
    o = o || {}; var w = r * 0.36, i, s = '<g transform="rotate(' + (a || 0) + ')"><g transform="translate(0 ' + (-r + 1) + ')">' + R30(-r * 0.3, -r * 0.06, r * 0.6, r * 0.3, 3, C114[k], K19, 3) + '</g><circle r="' + (r - w / 2) + '" fill="#E9F1FA"' + s19(K19, w + 5) + '/><circle r="' + (r - w / 2) + '" fill="none"' + s19("#5B6B86", w) + "/>";
    for (i = 0; i < 6; i++) s += '<path d="M0 0 V' + -(r - w) + '" transform="rotate(' + i * 60 + ')"' + s19("#8FA0B8", 3) + "/>";
    return s + '</g><circle r="' + r * 0.46 + '" fill="#fff"' + s19(K19, 3.6) + "/>" + (o.nm ? "" : mrk114(k, 0, r * 0.29, r * 0.74, { c: C114[k] }));
  }
  function wlf114(p, o) { // Walrus: p.A left flipper, p.B right flipper end, p.op mouth open, p.sit, p.ride
    var D = K19, C = "#B98A6A", L = "#EBCFB4", s = "", A = p.A || [-62, -50], B = p.B || [62, -50];
    var arm = function (x, q) { return lim102("M" + x + " -78 Q" + (x + q[0]) / 1.8 + " " + ((-78 + q[1]) / 2 + 8) + " " + q[0] + " " + q[1], C, 19, D); };
    s += p.sit ? '<ellipse cx="-34" cy="-10" rx="30" ry="13" fill="#A67757"' + s19(D, 4) + '/><ellipse cx="34" cy="-10" rx="30" ry="13" fill="#A67757"' + s19(D, 4) + "/>" : '<ellipse cx="-24" cy="-8" rx="24" ry="10" fill="#A67757"' + s19(D, 4) + '/><ellipse cx="24" cy="-8" rx="24" ry="10" fill="#A67757"' + s19(D, 4) + "/>";
    s += '<path d="M-46 -14 Q-66 -70 -34 -98 Q0 -114 34 -98 Q66 -70 46 -14 Q0 0 -46 -14Z" fill="' + C + '"' + s19(D, 5) + "/>";
    s += '<path d="M-30 -84 H30 L40 -20 Q0 -8 -40 -20Z" fill="#3A7FC4"' + s19(D, 4) + '/><path d="M-22 -52 H22 V-32 Q0 -24 -22 -32Z" fill="#6FA9E0"' + s19(D, 3.4) + "/>" + mrk114(".", -11, -36, 14, { c: "#fff" }) + mrk114("?", 0, -33, 17, { c: "#fff" }) + mrk114("!", 12, -36, 14, { c: "#fff" });
    s += arm(-36, A) + arm(36, B) + (o.arm ? gAt(B[0], B[1], 1, o.arm) : "");
    s += '<circle cy="-112" r="35" fill="' + C + '"' + s19(D, 5) + '/><path d="M-32 -126 Q-28 -152 0 -152 Q28 -152 32 -126 Q0 -136 -32 -126Z" fill="#F2A33A"' + s19(D, 4) + '/><path d="M-37 -124 Q0 -137 37 -124" fill="none"' + s19(D, 7) + '/><path d="M-37 -124 Q0 -137 37 -124" fill="none"' + s19("#FFD27A", 3) + "/>";
    s += [-13, 13].map(function (x) { return p.shut ? '<path d="M' + (x - 5) + " -113 q5 -6 10 0" + '" fill="none"' + s19(D, 3.4) + "/>" : '<circle cx="' + x + '" cy="-114" r="4.400" fill="#1E2A4A"/><circle cx="' + (x + 1.500) + '" cy="-115.500" r="1.500" fill="#fff"/>'; }).join("");
    s += (p.op ? '<ellipse cy="-82" rx="11" ry="9" fill="#7A1F2B"' + s19(D, 3) + "/>" : "") + '<path d="M-14 -90 L-10 -62 L-5 -90Z M14 -90 L10 -62 L5 -90Z" fill="#fff"' + s19(D, 3) + '/><ellipse cx="-12" cy="-94" rx="15" ry="11" fill="' + L + '"' + s19(D, 3.4) + '/><ellipse cx="12" cy="-94" rx="15" ry="11" fill="' + L + '"' + s19(D, 3.4) + '/><ellipse cy="-104" rx="7" ry="5" fill="#3A2A2A"/><path d="M-26 -94 l-17 -5 M-26 -89 l-16 4 M26 -94 l17 -5 M26 -89 l16 4"' + s19(D, 2.600) + "/>";
    return s;
  }
  function wal114(v, o) {
    o = o || {}; var P = { wave: [{ B: [60, -124] }, { B: [74, -114] }], call: [{ op: 1, A: [-60, -96] }, { A: [-62, -90] }], point: [{ B: [84, -92] }], laugh: [{ op: 1, shut: 1, A: [-30, -46], B: [30, -46] }, { op: 1, shut: 1, A: [-32, -42], B: [32, -42] }], sit: [{ sit: 1, op: 1, shut: 1, A: [-56, -36], B: [56, -36] }], clap: [{ A: [-10, -64], B: [10, -64], op: 1 }, { A: [-36, -60], B: [36, -60], op: 1 }] }[v] || [{}];
    if (o.arm && !P[0].B) P = [{ B: [62, -112] }];
    if (o.still || P.length === 1) return wlf114(P[0], o);
    return fr74([0, 1, 2, 3], o.t || 0.9, o.off, function (z, i) { return wlf114(P[i % 2], o); });
  }
  function tri114(o) {
    o = o || {}; var w = o.w || [1, 1, 1], a = o.a || 0, D = K19, r = "#E5432E", s = "";
    s += (w[0] ? gAt(-24, -36, 1, whl114(".", 26, a)) : "") + '<path d="M-58 -32 L-24 -40 M-58 -32 L-34 -72 L36 -76 L64 -34" fill="none"' + s19(D, 14) + '/><path d="M-58 -32 L-24 -40 M-58 -32 L-34 -72 L36 -76 L64 -34" fill="none"' + s19(r, 7) + "/>";
    s += '<path d="M36 -76 L28 -112 M14 -114 L40 -112" fill="none"' + s19(D, 12) + '/><path d="M36 -76 L28 -112 M14 -114 L40 -112" fill="none"' + s19("#C9D3E6", 5) + '/><circle cx="40" cy="-118" r="8" fill="#FFD84D"' + s19(D, 3.4) + "/>";
    s += R30(-100, -62, 46, 10, 4, "#C98A4B", D, 4) + (o.h2 ? gAt(-78, -62, 1, o.h2) : "") + R30(-54, -84, 42, 12, 6, "#3A2A2A", D, 3);
    s += (w[1] ? gAt(64, -31, 1, whl114("?", 31, a)) : "");
    if (o.who) {
      var C = "#B98A6A", b = wlf114({ A: [-200, -200], B: [-200, -200], op: o.op }, {});
      b = '<path d="M-46 -14 Q-66 -70 -34 -98 Q0 -114 34 -98 Q66 -70 46 -14 Q0 0 -46 -14Z" fill="' + C + '"' + s19(D, 5) + "/>" + b.slice(b.indexOf('<path d="M-30 -84')).replace(/<path d="M-?36 -78[^>]*>/g, "");
      s += '<g transform="translate(-30 -74) scale(.86)">' + b + "</g>" + lim102("M-8 -88 Q34 -84 60 -36", C, 17, D) + '<ellipse cx="66" cy="-30" rx="16" ry="8" fill="#A67757"' + s19(D, 4) + "/>" + (o.wave ? lim102("M-4 -146 Q34 -150 44 -192", C, 15, D) : lim102("M-4 -144 Q10 -118 24 -114", C, 15, D));
    }
    return s + (w[2] ? gAt(-58, -31, 1, whl114("!", 31, a)) : "");
  }
  function top114(o) {
    o = o || {}; var D = K19, W = function (x, y) { return R30(x - 7, y - 16, 14, 32, 6, "#5B6B86", D, 4); };
    return W(-34, 18) + W(34, 18) + W(0, -36) + '<path d="M-30 18 H30 M0 18 V-34 M-18 -20 H18"' + s19(D, 9) + '/><path d="M-30 18 H30 M0 18 V-34 M-18 -20 H18"' + s19("#E5432E", 4) + '/><ellipse cy="10" rx="24" ry="20" fill="#B98A6A"' + s19(D, 4) + '/><path d="M-18 4 L-14 -18 M18 4 L14 -18"' + s19(D, 12) + '/><path d="M-18 4 L-14 -18 M18 4 L14 -18"' + s19("#B98A6A", 6) + '/><circle cy="2" r="16" fill="#F2A33A"' + s19(D, 4) + '/><circle cy="2" r="6" fill="#FFD27A"/>';
  }
  function gra114(x, y, k) { return '<path d="M' + x + " " + y + " q" + -6 * k + " " + -18 * k + " " + -14 * k + " " + -26 * k + " M" + x + " " + y + " q" + -1 * k + " " + -22 * k + " " + 2 * k + " " + -34 * k + " M" + x + " " + y + " q" + 6 * k + " " + -16 * k + " " + 16 * k + " " + -24 * k + '" fill="none"' + s19("#5E9A45", 4.500 * k) + "/>"; }
  function dun114(o) {
    o = o || {}; var t = o.t || "day", C = { night: ["#27305E", "#3A4A86", "#7F80A8", "#6E6F9A", "#54557E"], dawn: ["#FFD3A6", "#7FC3E0", "#F6D49A", "#EDC283", "#C4935A"], day: ["#BDE6FB", "#5FB4EA", "#F8DFA3", "#F0CF8B", "#C99B4A"], eve: ["#F7A37A", "#5C7FB8", "#E3B27C", "#D79F69", "#A56E45"] }[t];
    var s = R30(0, 0, 600, 330, 0, C[0]) + (t === "night" ? '<circle cx="506" cy="52" r="26" fill="#FFF3C4"/><circle cx="494" cy="46" r="23" fill="' + C[0] + '"/>' + [[60, 40], [150, 72], [236, 30], [330, 60], [420, 34], [570, 104]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3C4"/>'; }).join("") : t === "day" ? '<circle cx="66" cy="50" r="27" fill="#FFC93C"/>' + cld65(200, 46, 0.6, "#fff") + cld65(440, 40, 0.7, "#fff") : '<circle cx="' + (t === "dawn" ? 420 : 190) + '" cy="138" r="34" fill="' + (t === "dawn" ? "#FFE58A" : "#FFD84D") + '"/>');
    s += R30(0, 140, 600, 70, 0, C[1]) + '<path d="M20 158 h50 M130 170 h60 M330 156 h70 M470 172 h50"' + s19("#fff", 4) + "/>";
    if (o.pier) s += '<path d="M250 146 H604"' + s19(K19, 13) + '/><path d="M250 146 H604"' + s19("#B98A56", 7) + "/>" + [270, 330, 390, 450, 510, 570].map(function (x) { return '<path d="M' + x + ' 150 V188"' + s19(K19, 6) + "/>"; }).join("") + '<circle cx="430" cy="92" r="38" fill="none"' + s19(K19, 5) + '/><path d="M430 92 L408 142 M430 92 L452 142 M430 54 V130 M392 92 H468"' + s19(K19, 4) + '/><path d="M500 142 V112 H566 V142" fill="#FFF1D6"' + s19(K19, 4) + '/><path d="M490 114 L533 84 L576 114Z" fill="#E5533D"' + s19(K19, 4) + "/>";
    s += '<path d="M-6 334 V196 Q60 128 150 176 Q220 212 300 200 Q420 186 480 158 Q550 128 606 176 V334Z" fill="' + C[2] + '"' + s19(C[4], 5) + '/><path d="M150 176 Q120 190 116 214 Q160 200 220 200 Z M480 158 Q500 176 540 184 Q470 196 420 190Z" fill="' + C[3] + '"/>' + gra114(48, 172, 1) + gra114(76, 164, 0.8) + gra114(560, 158, 1);
    if (o.ring) s += '<ellipse cx="-20" cy="262" rx="126" ry="36" fill="' + C[3] + '"' + s19(C[4], 5) + "/>";
    return s + (o.h || "");
  }
  function fog114(x, y, k) { return gAt(x, y, k || 1, [[-120, -40, 44], [-70, -84, 52], [-10, -106, 58], [56, -84, 54], [116, -44, 46], [-60, -34, 50], [0, -44, 58], [62, -34, 50]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="#DDE3F0"/>'; }).join("") + '<path d="M-116 -30 q30 -16 60 0 t60 0 t60 0 M-70 -76 q26 -14 50 0 t50 0 M-20 -120 q18 -10 36 0" fill="none"' + s19("#B9C3DA", 6) + "/>"); }
  function umb114(o) { o = o || {}; return '<g transform="rotate(' + (o.r || 0) + ')"><path d="M0 0 V-14 M0 -74 V-96 Q0 -114 -14 -114 Q-27 -114 -27 -100" fill="none"' + s19(K19, 13) + '/><path d="M0 0 V-14"' + s19("#8FA0B8", 6) + '/><path d="M0 -74 V-96 Q0 -114 -14 -114 Q-27 -114 -27 -100" fill="none"' + s19("#C98A4B", 6) + '/><path d="M0 -10 Q-17 -50 -9 -80 H9 Q17 -50 0 -10Z" fill="#FFC93C"' + s19(K19, 4) + '/><path d="M0 -12 V-78"' + s19("#E08A00", 3) + "/></g>"; }
  function sea114(o) {
    o = o || {}; var d = "M-34 -112 C-34 -156 40 -156 40 -110 C40 -84 0 -90 0 -60", D = K19, c = o.c || "#FFA64D";
    return (o.lit ? '<path d="' + d + '" fill="none"' + s19("#FFF6A8", 58) + "/>" : "") + [[-10, -154, -20], [14, -153, 8], [38, -138, 40], [48, -114, 76], [36, -92, 120]].map(function (q) { return '<path d="M-8 4 L0 -13 L8 4Z" transform="translate(' + q[0] + " " + q[1] + ") rotate(" + q[2] + ')" fill="#FFD84D"' + s19(D, 3) + "/>"; }).join("") + '<path d="' + d + '" fill="none"' + s19(D, 32) + '/><path d="M-34 -110 L-60 -104"' + s19(D, 17) + '/><path d="' + d + '" fill="none"' + s19(c, 23) + '/><path d="M-32 -110 L-59 -104"' + s19(c, 9) + '/><path d="M26 -124 q8 6 6 16 M12 -86 q6 4 10 2" fill="none"' + s19("#E07A1E", 3.500) + '/><circle cx="-32" cy="-117" r="5.500" fill="#1E2A4A"/><circle cx="-30" cy="-119" r="1.900" fill="#fff"/>';
  }
  function puf114(o) { o = o || {}; var i, s = o.lit ? '<circle cy="-14" r="34" fill="#FFF6A8"/>' : ""; for (i = 0; i < 12; i++) s += '<path d="M0 -19 V-27" transform="translate(0 -14) rotate(' + i * 30 + ')"' + s19(K19, 4) + "/>"; return s + '<circle cy="-14" r="20" fill="#FFD84D"' + s19(K19, 4) + '/><circle cx="-7" cy="-18" r="3.600" fill="#1E2A4A"/><circle cx="7" cy="-18" r="3.600" fill="#1E2A4A"/><ellipse cy="-7" rx="4" ry="3" fill="#E5533D"/>'; }
  function und114(o) {
    o = o || {}; var s = R30(0, 0, 600, 330, 0, "#5CB3E4") + R30(0, 0, 600, 60, 0, "#8FD2F4") + '<path d="M0 60 q25 14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V0 H0Z" fill="#8FD2F4"/><path d="M-4 300 Q150 268 300 296 T604 288 V334 H-4Z" fill="#F0CF8B"' + s19("#C99B4A", 5) + "/>";
    s += [[40, 300, 90, "#3DAA5C"], [66, 304, 62, "#6FC36F"], [556, 296, 100, "#3DAA5C"], [580, 300, 66, "#6FC36F"]].map(function (q) { return '<path d="M' + q[0] + " " + q[1] + " q-14 " + -q[2] / 4 + " 0 " + -q[2] / 2 + " t0 " + -q[2] / 2 + '" fill="none"' + s19(q[3], 11) + "/>"; }).join("") + '<path d="M112 300 v-26 m0 10 l-14 -14 m14 6 l13 -16 M480 296 v-22 m0 8 l12 -14 m-12 8 l-12 -14"' + s19("#E5738A", 8) + "/>";
    return s + (o.h || "");
  }
  function hst114(u, o) {
    o = o || {}; var c = o.c || "#FFD84D", y = -62 - 148 * u;
    return R30(-54, -14, 108, 14, 6, "#8A5A34", K19, 5) + R30(-25, -224, 50, 214, 12, "#3B4A8C", K19, 5) + '<path d="M0 -208 V-64"' + s19("#26305E", 25) + "/>" + (u > 0 ? '<path d="M0 -66 V' + Math.min(-67, y + 2) + '"' + s19(c, 22) + "/>" : "") + '<circle cy="-33" r="15" fill="' + (o.hit ? c : "#26305E") + '"/>' + '<path d="M-20 -222 Q-20 -254 0 -256 Q20 -254 20 -222Z" fill="#FFC21F"' + s19(K19, 5) + '/><circle cy="-218" r="6" fill="#E08A00"' + s19(K19, 3) + "/>" + (o.hit ? '<path d="M-34 -250 l-12 -8 M34 -250 l12 -8 M-34 -230 h-14 M34 -230 h14"' + s19("#FFB52E", 6) + "/>" : "");
  }
  function lmp114(L, on) { return L.map(function (q, i) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (on ? 5.500 : 4.500) + '" fill="' + (on ? ["#FFE34D", "#FF8FB3", "#8FF0C4"][i % 3] : "#8C93A8") + '"' + s19(K19, 2.400) + "/>"; }).join(""); }
  function fer114(o) {
    o = o || {}; var i, s = "", c = ["#E5533D", "#2F6FD6", "#3DAA5C", "#FFC93C", "#8C5BD9", "#F27FA8"], L = [], r = o.r || [];
    s += '<path d="M0 -112 L-48 0 M0 -112 L48 0"' + s19(K19, 14) + '/><path d="M0 -112 L-48 0 M0 -112 L48 0"' + s19("#F2F5FA", 7) + "/>" + R30(-66, -8, 132, 10, 4, "#8A5A34", K19, 4);
    s += '<g class="' + (o.on ? "spn114" : "") + '" style="transform-origin:0px -112px"><circle cy="-112" r="68" fill="none"' + s19(K19, 11) + '/><circle cy="-112" r="68" fill="none"' + s19(o.on ? "#FFF3C8" : "#C9D3E6", 5) + "/>";
    for (i = 0; i < 6; i++) { var a = i * 60 / 57.2958, x = 68 * Math.sin(a), y = -112 - 68 * Math.cos(a); s += '<path d="M0 -112 L' + x.toFixed(1) + " " + y.toFixed(1) + '"' + s19(K19, 4) + "/>"; L.push([68 * Math.sin(a + 0.52), -112 - 68 * Math.cos(a + 0.52)]); }
    s += lmp114(L, o.on);
    for (i = 0; i < 6; i++) { a = i * 60 / 57.2958; x = 68 * Math.sin(a); y = -112 - 68 * Math.cos(a); s += '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ')"><g class="' + (o.on ? "spr114" : "") + '" style="transform-origin:0px 0px">' + (r[i] ? gAt(0, 14, 0.36, r[i]) : "") + '<path d="M-19 4 H19 L15 24 H-15Z" fill="' + c[i] + '"' + s19(K19, 3.600) + "/></g></g>"; }
    return s + '</g><circle cy="-112" r="10" fill="#FFC93C"' + s19(K19, 4) + "/>";
  }
  function hor114(c) { var P = '<path d="M-14 6 L-22 20 M-8 8 L-10 23 M10 8 L18 20 M14 4 L26 12"'; return '<path d="M-20 -4 Q-34 -2 -32 14" fill="none"' + s19(K19, 9) + P + s19(K19, 10) + '/><path d="M-20 -4 Q-34 -2 -32 14" fill="none"' + s19("#B5733A", 4) + "/>" + P + s19(c, 4) + '/><path d="M-20 -6 Q-22 9 -8 9 H10 Q20 8 21 -6 L25 -16 L34 -11 Q41 -12 39 -19 L27 -33 L24 -39 L20 -32 Q11 -26 9 -9 Q-4 -4 -20 -6Z" fill="' + c + '"' + s19(K19, 3.6) + '/><path d="M20 -31 Q10 -26 8 -10" fill="none"' + s19("#B5733A", 5) + '/><circle cx="27" cy="-23" r="2.400" fill="#1E2A4A"/><path d="M-10 -6 Q-2 2 6 -8" fill="none"' + s19("#E5432E", 6) + "/>"; }
  function car114(o) {
    o = o || {}; var r = o.r || [], s = '<path d="M0 -10 V-128"' + s19(K19, 24) + '/><path d="M0 -10 V-128"' + s19("#FFF1D6", 16) + "/>" + R30(-92, -14, 184, 16, 7, "#C24A7A", K19, 5);
    s += [-62, 0, 62].map(function (x, i) { return '<path d="M' + x + ' -14 V-118"' + s19(K19, 7) + '/><path d="M' + x + ' -14 V-118"' + s19("#FFC93C", 3) + "/>" + '<g class="' + (o.on ? "bob114" : "") + '" style="animation-delay:' + -i * 0.5 + 's">' + (r[i] ? gAt(x - 2, -38, 0.46, r[i]) : "") + '' + gAt(x, -40, 1, hor114(["#fff", "#8FD2F4", "#FFDF8A"][i])) + "</g>"; }).join("");
    s += '<path d="M-96 -112 Q0 -132 96 -112 L0 -174Z" fill="#FFF1D6"' + s19(K19, 5) + '/><path d="M-60 -116 L0 -174 L-26 -120Z M60 -116 L0 -174 L26 -120Z" fill="#E5533D"/><path d="M-96 -112 Q0 -132 96 -112 L0 -174Z" fill="none"' + s19(K19, 5) + "/>";
    return s + lmp114([[-88, -108], [-59, -113], [-30, -117], [0, -118], [30, -117], [59, -113], [88, -108]], o.on) + '<circle cy="-176" r="7" fill="#FFC93C"' + s19(K19, 3.600) + "/>";
  }
  function swb114(o) {
    o = o || {}; var r = o.r || []; return '<path d="M0 -154 L-66 0 M0 -154 L66 0"' + s19(K19, 14) + '/><path d="M0 -154 L-66 0 M0 -154 L66 0"' + s19("#F2F5FA", 7) + "/>" + '<g class="' + (o.on ? "swg114" : "") + '" style="transform-origin:0px -152px"><path d="M0 -152 L-52 -62 M0 -152 L52 -62"' + s19(K19, 6) + "/>" + (r[0] ? gAt(-24, -46, 0.46, r[0]) : "") + (r[1] ? gAt(24, -46, 0.46, r[1]) : "") + '<path d="M-78 -70 Q-60 -54 -44 -54 H44 Q60 -54 78 -70 Q70 -22 30 -20 H-30 Q-70 -22 -78 -70Z" fill="#3DAA5C"' + s19(K19, 5) + '/><path d="M-62 -42 Q0 -30 62 -42" fill="none"' + s19("#FFC93C", 6) + "/>" + lmp114([[-48, -40], [-24, -36], [0, -35], [24, -36], [48, -40]], o.on) + '</g><circle cy="-154" r="10" fill="#FFC93C"' + s19(K19, 4) + "/>";
  }
  function far114(o) {
    o = o || {}; var e = o.t === "eve", on = o.on || [], s = R30(0, 0, 600, 330, 0, e ? "#2E2F63" : "#BDE6FB") + (e ? [[40, 30], [120, 60], [250, 24], [330, 50], [470, 28], [560, 60]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3C4"/>'; }).join("") : cld65(130, 36, 0.5, "#fff") + cld65(420, 30, 0.6, "#fff")) + R30(0, 222, 600, 50, 0, e ? "#3E5A96" : "#5FB4EA") + '<path d="M10 240 h50 M210 246 h50 M390 240 h60 M540 250 h40"' + s19(e ? "#8FA8DC" : "#fff", 4) + "/>";
    s += R30(-8, 268, 616, 70, 0, e ? "#7A5638" : "#C98F58", K19, 5) + '<path d="M70 270 V330 M160 270 V330 M250 270 V330 M340 270 V330 M430 270 V330 M520 270 V330"' + s19(e ? "#5B3B22" : "#9C6A3A", 4) + "/>";
    if (!o.no) s += gAt(104, 274, 1, fer114({ on: on[0], r: o.r && o.r[0] })) + gAt(300, 274, 1, car114({ on: on[1], r: o.r && o.r[1] })) + gAt(496, 274, 1, swb114({ on: on[2], r: o.r && o.r[2] }));
    return s + (o.h || "");
  }
  function cer114(o) {
    o = o || {}; var n = o.n == null ? 3 : o.n, L = [[["I"], ["sing"]], [["Who"], ["is"], ["it"]], [["I"], ["jump"]]], K = [".", "?", "!"], s = R30(-190, -108, 380, 216, 14, "#FFFDF4", "#C98A2E", 9) + R30(-178, -96, 356, 192, 9, "#FFFDF4", "#FFC93C", 4) + txt80("You finished Kindergarten!", 0, -64, 25, "#C0243C") + R30(-164, -46, 124, 130, 8, "#BDE6FB", K19, 5) + (o.me == null ? "" : gAt(-102, 78, 0.92, me111(o.me, "stand", {})));
    L.forEach(function (q, i) { var w = q.reduce(function (a, b) { return a + wd111(b[0], 32) + 11; }, 0); s += lin114(q, K[i], -18 + w / 2 + 6, -14 + i * 44, 32, { no: i >= n }); });
    return s;
  }
