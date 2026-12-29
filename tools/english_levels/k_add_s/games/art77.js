  /* ===================== Who Says Peep?: art of the four games, prefix 77 (needs farm.js 76, act.js 72, art73.js, art75.js) ===================== */
  var XF75 = [104, 300, 496];
  var EM77 = { pig: "🐷", cat: "🐱", dog: "🐶", carrot: "🥕", flower: "🌸", hat: "🎩", frog: "🐸", duck: "🦆", cow: "🐮", chick: "🐤" };
  function b77(w) { return EM77[w] ? w : w.slice(0, -1); }
  function m77(w) { return !EM77[w]; }
  // the sounds of the farm (heard only after a pick)
  SFX.onk77 = function () { [0, 0.2].forEach(function (d) { for (var i = 0; i < 5; i++) bz(150 + (i % 2 ? 70 : 0), d + i * 0.028, 0.03, "sawtooth", 0.2); }); };
  SFX.pip77 = function () { [0, 0.16].forEach(function (d) { bz(2500, d, 0.05, "sine", 0.2); bz(3150, d + 0.04, 0.07, "sine", 0.22); }); };
  function one77(b) { ({ pig: SFX.onk77, cat: SFX.meow, dog: SFX.wof45, frog: SFX.rib39, duck: SFX.quack, cow: SFX.moo62, chick: SFX.pip77 }[b] || SFX.pop39)(); }
  function snd77(w) { var b = b77(w), i; one77(b); if (m77(w)) for (i = 1; i < 3; i++) later(function () { one77(b); }, T(i * 330)); }
  /* one or more than one: always three, every one as big as the single one. The middle of the feet is at (0, 0); f(j) = id of each part */
  var G77 = { frog: 56, duck: 52, dog: 38, pig: 42, cat: 40, cow: 38, hat: 56, carrot: 38, flower: 42, chick: 44 }, K77 = { frog: 1.06, duck: 1, dog: 0.86, pig: 0.9, cat: 0.86, cow: 0.74, hat: 1.05, carrot: 1.15, flower: 1.05, chick: 1.1 }, Q77 = { dog: 1, pig: 1, cat: 1, cow: 1 };
  function pos77(w, j) { var b = b77(w); return m77(w) ? [(j - 1) * G77[b], Q77[b] ? -j * 8 : j % 2 ? -7 : 0] : [b === "cow" ? -8 : 0, 0]; }
  function grp77(w, v, o, id) { var b = b77(w), n = m77(w) ? 3 : 1, s = "", j; o = o || {}; for (j = n - 1; j >= 0; j--) { var p = pos77(w, j), q = { off: j * 0.19 }, k; for (k in o) q[k] = o[k]; s += "<g" + (id ? ' id="' + id + j + '"' : "") + ' transform="translate(' + p[0] + " " + p[1] + ')">' + ani76(b, v || "stand", q) + "</g>"; } return s; }
  function kg77(w) { return K77[b77(w)]; }
  // the word, only after a right pick
  function tag77(w, x, y, k) { var W = Math.max(84, wd20(w, 40) + 40); return gAt(x, y, k || 1, '<g class="pop69"><path d="M' + -W / 2 + " -27 H" + W / 2 + " V27 H" + -W / 2 + 'Z" fill="#fff"' + s19("#43208A", 5) + "/>" + wrd76(b77(w), m77(w), 0, 13, 40) + "</g>"); }
  function yes77(w) { ok31('<span class="wd69">' + (m77(w) ? EM77[b77(w)] + EM77[b77(w)] + EM77[b77(w)] : EM77[w]) + " " + b77(w) + (m77(w) ? '<b style="color:#D9381E">s</b>' : "") + "</span>"); }
  // a warm frame behind the one that is named now
  function lit77(x, y, W, H) { return R30(x - W / 2, y - H / 2, W, H, 20, "#FFF3B0", "#FFC93C", 6); }
  /* after a mistake, slowly: this is what you took, that is the other one; L = layer behind the choices, X = places. Then the question comes again */
  function both77(it, i, X, cb) {
    var w = it.A[i], s = b77(w) === b77(it.w), t = it.A.indexOf(it.w); function li(j) { in28("lt", lit77(X[j], 257, 188, 140)); }
    li(i); say("is_" + w, function () { if (!s) { in28("lt", ""); return cb(); } later(function () { li(t); say("s_" + it.w, function () { in28("lt", ""); cb(); }); }, T(250)); });
  }
  /* ---------- Mama Hen: n chicks are home, their heads look out of the feathers ---------- */
  var OUT77 = [[-66, -50], [-27, -58], [12, -60]];
  function hed77(q, i, o) { return gAt(q[0], q[1], 1.45, '<svg x="-14" y="-54" width="46" height="35" viewBox="-14 -54 46 35">' + ani76("chick", o && o.sing ? "sing" : "stand", { still: !(o && o.sing) }) + "</svg>"); }
  // the heads look out behind the round back
  function hen77(n, o) { var h = OUT77.slice(0, n).map(function (q, i) { return hed77(q, i, o); }).join(""); return h + nst76(o || {}); }
  var HX77 = 530, HY77 = 190, HK77 = 0.64;
  function hom77(n, o) { in28("hen", gAt(HX77, HY77, HK77, hen77(n, o))); }
  // a chick runs home from (x, y): a hop, a run, and it is under the feathers
  function run77(x, y, k, n, cb) { SFX.pip77(); in28("ck", ani76("chick", "run")); run37(T(1300), function (u) { mv73("ck", mix47(x, HX77 - 62, u), mix47(y, HY77 + 14, u) - 26 * Math.abs(Math.sin(u * 12)) * (1 - u), mix47(k, 0.7, u), 0, HX77 - 62 < x); }, function () { in28("ck", ""); hom77(n); SFX.chime(); in28("hf", shn69(HX77 - 30, HY77 - 84) + shn69(HX77 + 6, HY77 - 98)); later(function () { in28("hf", ""); if (cb) cb(); }, T(400)); }); }
  /* ---------- game 1: the big hay; h = how high its top is ---------- */
  var HT77 = [72, 110, 146, 178];
  function hil77(h) {
    var s = "", i, y, x, L = h + 24; for (i = 0; i < 48 - (h - 72) * 0.4; i++) { x = 14 + i * 83 % 400; y = h + 34 + i * 47 % Math.max(20, 180 - h); s += "M" + x + " " + y + " l" + (i % 2 ? 17 : -13) + " -9 "; } for (i = 0; i < 22; i++) s += "M" + (20 + i * 131 % 560) + " " + (222 + i * 29 % 88) + " l" + (i % 2 ? 17 : -13) + " -9 ";
    return '<path d="M-10 340 V' + (h + 46) + " Q30 " + L + " 74 " + (h + 26) + " Q110 " + (h - 6) + " 178 " + (h + 6) + " Q250 " + (h - 10) + " 306 " + (h + 12) + " Q380 " + (h + 8) + " 418 " + (h + 48) + " Q" + (450 + (h > 150 ? 0 : 6)) + " " + mix47(h + 90, 204, 0.6) + ' 484 206 Q540 196 610 206 V340Z" fill="#F6CE62"' + s19("#A8741E", 6) + '/><path d="' + s + '"' + s19("#C9942E", 4) + "/>";
  }
  function tuf77(x, y, k) { return gAt(x, y, k || 1, '<path d="M-14 10 L-6 0 L-16 -8 L-5 -14 L-15 -24 L-4 -30 L-15 -40 L-3 -46 L-13 -58 L0 -60 L-6 -76 L14 -66 Q36 -40 34 10Z" fill="#F6CE62"/><path d="M-14 10 L-6 0 L-16 -8 L-5 -14 L-15 -24 L-4 -30 L-15 -40 L-3 -46 L-13 -58 L0 -60 L-6 -76" fill="none"' + s19("#C9942E", 4) + '/><path d="M6 -48 l12 -7 M4 -26 l13 7 M8 -6 l12 -6"' + s19("#C9942E", 4) + "/>"); }
  // a sleeper: only its back and its tail look out of the hay
  function bum77(w, id) { var b = b77(w), n = m77(w) ? 3 : 1, g = 58, s = "", j; for (j = 0; j < n; j++) s += gAt((j - (n - 1) / 2) * g + 22, 0, 1, '<g id="' + id + j + '"><svg x="-80" y="-100" width="75" height="92" viewBox="-80 -100 75 92">' + ani76(b, "stand", { still: 1 }) + "</svg></g>" + tuf77(0, 0, 1)); return s; }
  /* ---------- game 2: the scarecrow; o: nose, coat (flowers), hats (how many), wob (angle of the tower), eyes "up" | "shut", mouth "o", x (extra things) ---------- */
  function scr77(o) {
    o = o || {}; var i, s = '<path d="M0 206 V60"' + s19(K19, 17) + '/><path d="M0 206 V60"' + s19("#C98A45", 9) + '/><path d="M-104 88 H104"' + s19(K19, 17) + '/><path d="M-104 88 H104"' + s19("#C98A45", 9) + "/>", e = o.eyes;
    s += [-1, 1].map(function (q) { return '<path d="M' + q * 92 + " 78 l" + q * 26 + " -12 M" + q * 92 + " 88 l" + q * 32 + " 0 M" + q * 92 + " 98 l" + q * 24 + ' 12"' + s19("#E2AE3A", 6) + "/>"; }).join("") + '<path d="M-34 70 L-96 72 V104 L-36 106 L-40 160 H40 L36 106 L96 104 V72 L34 70 Q0 62 -34 70Z" fill="#3F82F0"' + s19(K19, 5) + '/><path d="M0 72 V158" ' + s19(K19, 3) + '/><circle cx="8" cy="96" r="4" fill="#FFC93C"' + s19(K19, 2) + '/><circle cx="8" cy="122" r="4" fill="#FFC93C"' + s19(K19, 2) + "/>" + R30(-92, 78, 18, 20, 2, "#FFC93C", K19, 3) + '<path d="M-26 66 L0 82 L26 66 L20 60 H-20Z" fill="#E5324E"' + s19(K19, 4) + "/>";
    s += '<path d="M-30 22 l-14 -8 M-32 34 l-16 2 M30 22 l14 -8 M32 34 l16 2 M-14 -4 l-6 -14 M0 -6 v-15 M14 -4 l6 -14"' + s19("#E2AE3A", 6) + '/><path d="M-32 30 Q-34 -8 0 -8 Q34 -8 32 30 Q30 64 0 64 Q-30 64 -32 30Z" fill="#F7E3B5"' + s19(K19, 5) + "/>" + [-13, 13].map(function (x) { return e === "shut" ? '<path d="M' + (x - 7) + ' 20 q7 7 14 0" fill="none"' + s19(K19, 4) + "/>" : '<circle cx="' + x + '" cy="20" r="7.500" fill="#fff"' + s19(K19, 3) + '/><circle cx="' + (x + (e === "side" ? 3 : 0)) + '" cy="' + (e === "up" ? 16 : e === "down" ? 23.5 : 20) + '" r="3.600" fill="#1E2A4A"/>'; }).join("") + (o.mouth === "o" ? '<ellipse cx="0" cy="50" rx="8" ry="7" fill="#8E2415"' + s19(K19, 3) + "/>" : '<path d="M-16 44 Q0 58 16 44" fill="none"' + s19(K19, 4) + '/><path d="M-9 45 v6 M0 48 v7 M9 45 v6"' + s19(K19, 2.6) + "/>") + '<circle cx="-23" cy="36" r="5" fill="#FF9BB3"/><circle cx="23" cy="36" r="5" fill="#FF9BB3"/>';
    if (o.nose) s += '<g transform="translate(-1 34) rotate(-76) scale(.62)"><path d="M-13 0 Q0 -10 13 0 Q10 34 0 52 Q-10 34 -13 0Z" fill="#FF8A2E"' + s19(K19, 5) + '/><path d="M-8 12 h9 M0 24 h7"' + s19("#C2571E", 4) + "/></g>";
    if (o.coat) s += gAt(-20, 132, 0.62, thg76("flower"));
    if (o.hats) for (i = 0; i < o.hats; i++) s += '<g transform="translate(' + ((o.wob || 0) * i * 0.7).toFixed(1) + " " + (2 - i * 24 - (i === o.hats - 1 && o.lift ? o.lift : 0)) + ") rotate(" + ((o.wob || 0) * (i + 1) * 0.5).toFixed(1) + ') scale(1.050)">' + (o.lift && i === o.hats - 1 ? '<svg x="-26" y="-3" width="60" height="' + (o.lift * 0.96).toFixed(1) + '" viewBox="-26 -48 60 ' + (o.lift * 0.96).toFixed(1) + '">' + ani76("chick", "stand", { still: 1 }) + "</svg>" : "") + thg76("hat") + "</g>";
    return s + (o.x || "");
  }
  /* ---------- game 3 and 4: the evening; an electric line goes round the tree and into the barn ---------- */
  var LS77 = [[218, 78, 12], [152, 104, 17], [70, 96, 25]];
  function lmp77(r, on, a) { var g = on ? "#FFE14D" : "#7E88A8"; return (on ? [0, 45, 90, 135, 180, 225, 270, 315].map(function (q) { return '<path d="M0 ' + -(r + 7) + " V" + -(r + 13) + '"' + s19("#FFC93C", 4) + ' transform="translate(0 ' + (r + 9) + ") rotate(" + q + ')"/>'; }).filter(function (z, i) { return i; }).join("") : "") + R30(-6, -4, 12, 11, 2, "#2F6FD6", K19, 3) + '<circle cx="0" cy="' + (r + 9) + '" r="' + r + '" fill="' + g + '"' + s19(K19, 3.6) + "/>" + (r > 20 ? '<path d="M' + -r * 0.1 + " " + (r * 0.36 + 9) + " A" + r * 0.7 + " " + r * 0.7 + " 0 1 0 " + r * 0.56 + " " + (r * 1.45 + 9) + " A" + r * 0.62 + " " + r * 0.62 + " 0 0 1 " + -r * 0.1 + " " + (r * 0.36 + 9) + 'Z" fill="' + (on ? "#FFF8D8" : "#A9B3CC") + '"' + s19(on ? "#E8A21B" : "#5E6A8E", 2.4) + "/>" : "<path d=\"M" + -r * 0.4 + " " + (r * 0.7 + 9) + " q" + r * 0.4 + " " + -r * 0.5 + " " + r * 0.8 + ' 0" fill="none"' + s19(on ? "#fff" : "#B5BED4", 3) + "/>"); }
  function tre77() { return '<path d="M96 200 L104 120 H132 L138 200 Q118 194 96 200Z" fill="#6E4526"' + s19("#3B2412", 5) + '/><path d="M10 104 Q-22 78 12 52 Q10 14 62 18 Q92 -6 134 14 Q186 -2 206 34 Q250 46 234 84 Q226 116 178 112 Q120 136 78 116 Q36 130 10 104Z" fill="#2F7A48"' + s19("#174A2A", 6) + '/><path d="M52 50 q12 -12 24 0 M112 38 q12 -12 24 0 M170 58 q12 -12 24 0 M92 78 q12 -12 24 0" fill="none"' + s19("#174A2A", 4) + "/>"; }
  function lin77() { var d = "M446 150 Q330 96 218 78 Q186 96 152 104 Q110 110 70 96 Q30 74 44 44 Q96 22 150 30 Q206 36 218 78"; return '<path d="' + d + '" fill="none"' + s19("#141A33", 5) + '/><path d="' + d + '" fill="none"' + s19("#8FA0B8", 1.8) + "/>" + R30(438, 144, 14, 14, 3, "#FFC93C", K19, 3); }
  // n lamps burn; the light of the moon lamp falls on the grass
  function eve77(n, h, t) { return frm76("", { t: t || "evening", bx: 474, bk: 0.62 }) + (n > 2 ? '<ellipse cx="96" cy="204" rx="104" ry="20" fill="#E9D98A"/>' : "") + tre77() + bsh76(40, 208, 0.3) + lin77() + LS77.slice(0, n).map(function (q) { return gAt(q[0], q[1], 1, lmp77(q[2], 1)); }).join("") + (h || ""); }
  // the seesaw: a = angle of the board, right end down is plus
  var SX77 = 304, SY77 = 158, SL77 = 112;
  function brd77(a) { return '<path d="M' + (SX77 - 26) + " 190 L" + SX77 + " " + (SY77 + 3) + " L" + (SX77 + 26) + ' 190Z" fill="#8A5628"' + s19(K19, 5) + '/><g transform="translate(' + SX77 + " " + SY77 + ") rotate(" + a.toFixed(1) + ')">' + R30(-SL77 - 12, -6, 2 * SL77 + 24, 12, 5, "#E5324E", K19, 4.6) + R30(-SL77 - 10, -9, 40, 5, 2, "#FFC93C", K19, 2.6) + R30(SL77 - 30, -9, 40, 5, 2, "#FFC93C", K19, 2.6) + "</g>"; }
  function end77y(a, s) { return SY77 - 8 + s * Math.sin(a * Math.PI / 180); }
  /* ---------- game 4 ---------- */
  function pip77(x, y) { return '<g class="pop69" style="transform-origin:' + x + "px " + y + 'px"><path d="M' + (x - 46) + " " + (y - 20) + " H" + (x + 46) + " V" + (y + 16) + " H" + (x + 4) + " L" + (x - 8) + " " + (y + 30) + " L" + (x - 14) + " " + (y + 16) + " H" + (x - 46) + 'Z" fill="#fff"' + s19(K19, 4) + "/>" + tt9("Peep!", x, y + 8, 25, "#D9381E", 800) + "</g>"; }
  function nts77(x, y, bad) { return [0, 1, 2].map(function (i) { var c = bad ? "#7E88A8" : ["#E5324E", "#FFC93C", "#3FA653"][i]; return gAt(x - 34 + i * 34, y - (i % 2) * 14, 1.1, '<g class="hop69" style="animation-delay:-' + i * 0.2 + 's"><g transform="rotate(' + (bad ? 40 - i * 55 : 0) + ')"><path d="M4 0 V-22 L16 -26 V-6" fill="none"' + s19(c, 4) + '/><circle cx="0" cy="0" r="5" fill="' + c + '"/><circle cx="12" cy="-5" r="5" fill="' + c + '"/></g></g>'); }).join(""); }
  // the farm band: every singer has a part; L = who sings; ms = how long
  var BP77 = { frog: [0, 3], pig: [2, 6], cow: [0], dog: [4, 7], duck: [2, 3], cat: [4] };
  function mus77(L, ms) { var my = run, n = 0; (function t() { if (my !== run || n * 210 > ms || FAST) return; if (!paused) { bz(n % 4 ? 98 : 131, 0, 0.13, "triangle", 0.4); if (n % 2) SFX.rub55(); L.forEach(function (w) { var b = b77(w); if ((BP77[b] || [1]).indexOf(n % 8) >= 0) one77(b); }); n++; } later(t, 210); })(); }
  /* the band of the song: the cow blows over the jug, farmer Ann plays the washboard */
  function jug77() { return '<path d="M-10 -58 H10 V-46 Q32 -38 28 -8 Q24 0 0 0 Q-24 0 -28 -8 Q-32 -38 -10 -46Z" fill="#B5652B"' + s19(K19, 5) + '/><path d="M10 -50 Q30 -52 26 -34" fill="none"' + s19(K19, 5) + '/><path d="M-22 -18 H22"' + s19("#F2CF7A", 6) + "/>"; }
  function cwj77() { return ani76("cow", "sing", { t: 0.8 }) + gAt(63, 2, 0.96, jug77()); }
  function wsh77() { return frr76("stand", { still: 1 }) + R30(-21, -54, 42, 46, 4, "#C98A45", K19, 4) + R30(-15, -44, 30, 32, 2, "#DDE4EF", K19, 3) + '<path d="M-13 -38 h26 M-13 -32 h26 M-13 -26 h26 M-13 -20 h26"' + s19("#8FA0B8", 3) + '/><g class="wsh77"><circle cx="-7" cy="-30" r="6" fill="#F6C9A0"' + s19(K19, 3) + '/></g><g class="wsh77" style="animation-delay:-.2s"><circle cx="8" cy="-30" r="6" fill="#F6C9A0"' + s19(K19, 3) + "/></g>"; }
