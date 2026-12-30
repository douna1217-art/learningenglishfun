  /* ================= K level 18, art of the lesson only (prefix 116) ================= */
  var ME113 = 0, FLG116 = 0;
  function cpI113(t) { return String(t).split(/(<[^>]*>)/).map(function (p) { return p.charAt(0) === "<" ? p : p.replace(/(^|[^A-Za-z'’])I(?![A-Za-z'’])/g, '$1<span class="I113">I</span>'); }).join(""); }
  try { ME113 = +(localStorage.getItem("lef_k17_me") || 0) || 0; } catch (e) { }
  function brd116(h) { return R30(0, 0, 600, 330, 0, "#EAF2FF") + R30(16, 14, 568, 302, 18, "#fff", K19, 5) + (h || ""); }
  // a second line beside a line: d0 px away at the start, d1 at the end
  function ofs116(P, d0, d1) { return P.map(function (p, i) { var a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = d0 + (d1 - d0) * i / (P.length - 1); return [p[0] - (b[1] - a[1]) / l * d, p[1] + (b[0] - a[0]) / l * d]; }); }
  var WAY116 = crv114([[196, 336], [236, 290], [306, 252], [330, 224], [322, 202]]);
  function trs116(t, o) { o = o || {}; return [".", "?", "!"].map(function (k, i) { return trk114(k, ofs116(WAY116, (i - 1) * 62, (i - 1) * 26), { t: t, z: 50, z1: 15, d: 54, c: o.c && o.c[i], e: o.e && o.e[i] }); }).join(""); }
  function slp116(w, x, k) { return gAt(x, 316, k, fig99(w, "sleep", { still: 1 })); }
  function nig116(n, fx) { return dun114({ t: "night", h: (n ? trs116("night") : "") + slp116("frog", 58, 0.8) + slp116("bear", 520, 0.72) + (fx == null ? "" : fog114(fx, 330, 1.12)) }); }
  function flg116(n, x, y, k) { return gAt(x, y, k || 1, '<path d="M0 0 V-96"' + s19(K19, 9) + '/><path d="M0 0 V-96"' + s19("#C98A4B", 4) + '/><path d="M4 -96 H70 L56 -72 L70 -48 H4Z" fill="' + ["#FFC93C", "#7CCBF2", "#A9DC7E"][n] + '"' + s19(K19, 4.500) + "/>" + txt80(n + 1, 30, -60, 36, K19)); }
  function gss116(i) { return gAt(118 + i * 182, 0, 1, R30(-80, 60, 160, 220, 18, "#fff", K19, 5) + flg116(i, -28, 262, 1.62)); }
  function mor116(o) { o = o || {}; return dun114({ t: "dawn", pier: 1, h: trs116("dawn", o) + (o.f === 0 ? "" : flg116(FLG116, 516, 312, 0.9)) + (o.h || "") }); }
  function lps116(n) { // three round glasses, one for each track
    return dun114({ t: "dawn", h: [".", "?", "!"].map(function (k, i) { return i < n ? gAt(110 + i * 190, 148, 1, '<path d="M0 90 V172"' + s19(K19, 30) + '/><path d="M0 96 V170"' + s19("#C98A4B", 18) + '/><circle r="86" fill="#F6D49A"' + s19(K19, 11) + "/>" + mrk114(k, 0, 56, 140, { c: "#9A5A24" }) + '<path d="M-62 -34 Q-50 -54 -30 -62" fill="none"' + s19("#fff", 7) + "/>") : ""; }).join("") });
  }
  function ftp116(x, y, k) { return gAt(x, y, k, '<g fill="#9A5A24"><ellipse cx="0" cy="8" rx="9" ry="14"/><circle cx="-10" cy="-10" r="4"/><circle cx="-3" cy="-13" r="4"/><circle cx="4" cy="-13" r="4"/><circle cx="11" cy="-9" r="4"/></g>'); }
  function umt116(n) { // Monkey and the umbrella: the tip makes dots, but the feet leave prints, too
    var i, s = ""; if (n) for (i = 0; i < 5; i++) s += mrk114(".", 78 + i * 62, 296, 70, { c: "#9A5A24" }) + ftp116(100 + i * 62, 262 + (i % 2) * 14, 0.9);
    return dun114({ t: "dawn", pier: 1, h: s + gAt(n ? 440 : 250, 306, 1.35, act72("wave", "monkey", { still: 1 })) + gAt(n ? 495 : 305, 300, 1.18, umb114({ r: 8 })) + '<circle cx="' + (n ? 481 : 291) + '" cy="186" r="10" fill="#F6D2A2"' + s19("#4A2410", 4.5) + "/>" });
  }
  /* the dog that cannot stop */
  var DOT116 = [52, 300, 548];
  // the running dog of the sentence: the place on the road picks one of the four pictures of the stride; st 1: it stands still
  function rdg116(x, y, st, air) {
    var f = air ? 0 : ((Math.floor(x / 34) % 4) + 4) % 4, H = st ? dog105(1, "stand", { still: 1 }) : rdg116.F[f] || (rdg116.F[f] = gAt(0, 0, K105[1], frm76116(f)));
    return '<ellipse cx="' + (x - 4) + '" cy="292" rx="58" ry="7" fill="#74859F"/>' + gAt(x, y, 1.05, H);
  }
  rdg116.F = {};
  function frm76116(f) { var h = ani76("dog", "run", { off: 0 }), d = document.createElement("div"); d.innerHTML = "<svg>" + h + "</svg>"; var g = d.querySelectorAll(".fr72"); return g.length ? g[f % g.length].innerHTML : h; }
  function rod116(x, o) {
    o = o || {}; var s = R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(90, 30, 0.5, "#fff") + cld65(520, 28, 0.5, "#fff") + R30(0, 176, 600, 40, 0, "#5FB4EA") + '<path d="M-6 214 Q300 196 606 214 V334 H-6Z" fill="#F8DFA3"' + s19("#C99B4A", 5) + "/>" + R30(-10, 286, 620, 60, 0, "#8FA0B8", K19, 5) + '<path d="M20 318 H90 M150 318 H220 M280 318 H350 M410 318 H480 M540 318 H590"' + s19("#fff", 6) + "/>";
    s += R30(14, 38, 572, 104, 18, "#fff", K19, 5) + lin114([["The"], ["dog"], ["runs"]], o.end ? "." : "", 300, 112, 74, { g: 44, mz: 100 });
    if (o.dot != null) s += '<circle cx="' + DOT116[o.dot] + '" cy="280" r="17" fill="' + C114["."] + '"' + s19(K19, 5) + "/>";
    return s + (o.wait ? gAt(300, 174 + 5 * Math.sin(x / 45), 1, '<circle r="24" fill="' + C114["."] + '"' + s19(K19, 5) + "/>") : "") + rdg116(x, 290 - (o.up || 0), o.end, o.up);
  }
  function rid116(from, to, ms, o, hop, end) { mov98(ms, function (u) { var x = from + (to - from) * u, d = hop == null ? 999 : Math.abs(x - hop); o.up = d < 90 ? 34 * Math.cos(d / 90 * 1.57) : 0; return rod116(x, o); }, end); }
  function rlp116(ms, o, hop) { rid116(-80, 690, ms, o || {}, hop, function () { rlp116(ms, o, hop); }); }
  function per116(n) {
    var s = brd116(lin114([["The"], ["dog"], ["runs"]], ".", 300, 122, 78, { g: 30, mz: 110, max: 500 })), M = lin114.M;
    if (n > 0) s += '<g class="pop"><path d="M' + M + " 178 V136 m-13 14 l13 -15 13 15" + '" fill="none"' + s19(C114["."], 8) + "/>" + R30(Math.min(M, 440) - 118, 184, 236, 60, 14, "#E3EDFF", C114["."], 5) + txt80(n > 1 ? "the end" : "period", Math.min(M, 440), 226, 38, C114["."]) + "</g>" + gAt(180, 300, 0.9, dog105(1, "run", { still: 1 }));
    return s;
  }
  function frm116(n) { // capital letter ... end mark
    var s = lin114([["The"], ["dog"], ["runs"]], ".", 300, 120, 78, { g: 30, mz: 110, max: 510 }), x0 = lin114.x0 + 22, M = lin114.M, t = R30(x0 - 28, 50, 54, 84, 10, "#FFF0B8");
    s = brd116((n > 0 ? t : "") + (n > 1 ? R30(M - 26, 84, 52, 50, 10, "#CFE0FF") : "") + s);
    if (n > 0) s += '<g class="' + (n === 1 ? "pop" : "") + '"><path d="M' + (x0 + 20) + ' 184 V148 m-12 12 l12 -13 12 13" fill="none"' + s19("#E08A00", 7) + "/>" + R30(34, 190, 236, 62, 14, "#FFF3C8", "#E08A00", 5) + txt80("capital letter", 152, 231, 31, "#8A5200") + "</g>";
    if (n > 1) s += '<g class="pop"><path d="M' + M + ' 184 V148 m-12 12 l12 -13 12 13" fill="none"' + s19(C114["."], 7) + "/>" + R30(360, 190, 206, 62, 14, "#E3EDFF", C114["."], 5) + txt80("end mark", 463, 232, 34, C114["."]) + '<path d="M284 221 H342 m-14 -13 l15 13 -15 13" fill="none"' + s19(K19, 7) + "/></g>";
    return s;
  }
  // one sentence with its picture; m the mark is lit
  function lit116(k, y, mz) { var w = k === "?" ? mz * 0.62 : k === "!" ? mz * 0.36 : mz * 0.4, h = k === "." ? mz * 0.4 : mz * 0.98; return '<g class="pop">' + R30(lin114.M - w / 2, y + mz * 0.08 - h, w, h, 10, "#FFE36B") + "</g>"; }
  function exa116(L, k, pic, bg, m, zz) { var z = zz || 70, t = lin114(L, k, 300, 92, z, { g: 26, mz: z * 1.2, no: !m, max: 500 }); return R30(0, 0, 600, 330, 0, bg) + pic + R30(24, 14, 552, 108, 18, "#fff", K19, 5) + (m ? lit116(k, 92, Math.min(z, 70) * 1.2) : "") + t; }
  function wat116(h) { return h + '<path d="M-10 262 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V334 H-10Z" fill="#7CC8F2"' + s19("#fff", 5) + "/>"; }
  function exS116(m) { return exa116([["I"], ["swim"]], ".", wat116(gAt(300, 262, 1.3, me111(ME113, "swim", {}).replace(/<ellipse cy="-79" rx="6" ry="7"[^>]*>/g, '<path d="M-8 -82 q8 9 16 0" fill="none" stroke="#1E2A4A" stroke-width="3.2" stroke-linecap="round"/>'))), "#BDE6FB", m); }
  function exW116(m) { return exa116([["Who"], ["is"], ["it"]], "?", '<path d="M-10 262 Q300 226 610 262 V340 H-10Z" fill="#E9C27E"/><path d="M190 322 C170 200 240 176 250 216 C262 160 340 160 346 214 C366 176 432 206 414 322Z" fill="#3DAA5C"' + s19("#1F7A45", 6) + '/><ellipse cx="276" cy="262" rx="19" ry="21" fill="#fff"' + s19(K19, 5) + '/><ellipse cx="326" cy="262" rx="19" ry="21" fill="#fff"' + s19(K19, 5) + '/><circle cx="280" cy="265" r="8" fill="#1E2A4A"/><circle cx="330" cy="265" r="8" fill="#1E2A4A"/>', "#BDE6FB", m); }
  function exC116(m) { return exa116([["Where"], ["is"], ["the"], ["cat"]], "?", R30(0, 276, 600, 60, 0, "#C98F58", K19, 5) + gAt(150, 312, 1.3, fig99("duck", "stand", { still: 1 })) + '<path d="M448 300 q34 -10 30 -50" fill="none"' + s19(K19, 17) + '/><path d="M448 300 q34 -10 30 -50" fill="none"' + s19("#F2A33A", 9) + "/>" + R30(330, 196, 124, 116, 8, "#D9A066", K19, 5) + '<path d="M330 232 H454 M392 196 V232"' + s19("#8A5A34", 5) + "/>", "#FFE3C4", m, 56); }
  function cjp116(m) { var s = lin114([["The"], ["cat"], ["jumps"]], ".", 300, 112, 80, { g: 30, mz: 112, max: 510, mc: m ? C114["."] : K19 }), M = lin114.M; return R30(0, 0, 600, 330, 0, "#D6F0C6") + R30(0, 284, 600, 50, 0, "#8ED06A", K19, 5) + '<ellipse cx="300" cy="300" rx="52" ry="8" fill="#6DB24C"/><g class="jmp116">' + gAt(300, 300, 1, qud46("cat", {})) + "</g>" + R30(16, 22, 568, 128, 18, "#fff", K19, 5) + (m ? lit116(".", 112, 100) : "") + s; }
  /* under water */
  function glb116(x, y, k) { return gAt(x, y, k, '<circle cy="-6" r="92" fill="#DDF2FF"' + s19("#fff", 7) + "/>" + gAt(-34, 58, 0.92, me111(ME113, "stand", {})) + gAt(40, 58, 0.92, fig99("duck", "stand", { still: 1 })) + '<path d="M-92 24 H92 Q84 88 40 92 H-40 Q-84 88 -92 24Z" fill="#FFC93C"' + s19(K19, 6) + '/><circle cx="104" cy="34" r="15" fill="#FFF6A8"' + s19(K19, 5) + "/>"); }
  function deep116(n) { // n 0 far away, 1 near, 2 in the light, 3 and the mark beside it
    var s = n > 1 ? '<path d="M216 236 L500 26 V322Z" fill="#8FD2F4"/>' : "";
    return und114({ h: s + glb116(112, 214, 0.98) + (n ? gAt(n > 2 ? 324 : 404, 284, 1.34, sea114({ lit: n > 1 }) + puf114({ lit: n > 1 })) : gAt(440, 236, 0.62, sea114() + puf114())) + (n > 2 ? '<g class="pop">' + R30(436, 62, 140, 226, 18, "#fff", C114["?"], 6) + mrk114("?", 506, 256, 224, { c: C114["?"] }) + "</g>" : "") });
  }
  // one mark with its name
  function nam116(k, h) { return R30(0, 0, 600, 330, 0, { "?": "#5CB3E4", "!": "#BDE6FB" }[k]) + h + '<g class="pop">' + R30(276, 26, 300, 278, 22, "#fff", C114[k], 7) + mrk114(k, 426, 214, 210, { c: C114[k] }) + txt80(NAM114[k], 426, 278, k === "!" ? 32 : 36, K19) + "</g>"; }
  // when do we use it? the mark -> what it shows, with pictures; n 0 only the mark, 1 with the meaning, 2 with all pictures
  var USE116 = { ".": "tells something", "?": "asks something", "!": "strong feeling" };
  function vig116(x, h, t, w, nw) { return '<g class="' + (nw ? "pop" : "") + '"><svg x="' + (x - w / 2) + '" y="112" width="' + w + '" height="150" viewBox="' + -w / 2 + ' -150 ' + w + ' 150">' + R30(-w / 2 + 3, -147, w - 6, 144, 20, "#DDF2FF", K19, 5) + h + "</svg>" + (t ? txt80(t, x, 296, 32, K19) : "") + "</g>"; }
  function srp116() { return mef111(ME113, { A: [-25, -78], B: [25, -78], op: 1, x: '<circle cx="-10" cy="-93" r="7.500" fill="#fff"' + s19(K19, 2.6) + '/><circle cx="10" cy="-93" r="7.500" fill="#fff"' + s19(K19, 2.6) + '/><circle cx="-10" cy="-93" r="3.400" fill="#1E2A4A"/><circle cx="10" cy="-93" r="3.400" fill="#1E2A4A"/><ellipse cy="-76" rx="7" ry="8" fill="#7A1F2B"' + s19(K19, 2.6) + "/>" }, {}); }
  function use116(k, n) {
    var c = C114[k], s = brd116(R30(38, 40, 140, 250, 18, "#fff", c, 7) + mrk114(k, 108, 236, 190, { c: c }));
    if (n > 0) s += '<g class="' + (n === 1 ? "pop" : "") + '"><path d="M190 72 H228 m-13 -13 l14 13 -14 13" fill="none"' + s19(K19, 7) + "/>" + R30(240, 40, 326, 62, 16, { ".": "#E3EDFF", "?": "#F0E3FF", "!": "#FFE6E1" }[k], c, 5) + txt80(USE116[k], 403, 83, 38, c) + "</g>";
    if (k === "!") s += (n > 1 ? vig116(320, gAt(0, 48, 1.4, mef111(ME113, { A: [-40, -92], B: [40, -92], x: '<path d="M-13 -85 H13 Q12 -69 0 -69 Q-12 -69 -13 -85Z" fill="#7A1F2B"' + s19(K19, 2.6) + '/><path d="M-10 -83.500 H10 V-80 H-10Z" fill="#fff"/>' }, {})), "happy", 156, n === 2) : "") + (n > 2 ? vig116(488, gAt(0, 48, 1.4, srp116()), "surprised", 156, 1) : "");
    else if (n > 1) s += k === "." ? '<g class="pop">' + R30(240, 126, 326, 166, 20, "#D6F0C6", K19, 5) + gAt(400, 272, 1, dog105(1, "run", { still: 1 })) + "</g>" : '<g class="pop">' + R30(240, 126, 326, 166, 20, "#FFE9CF", K19, 5) + gAt(326, 278, 1, act72("point", "monkey", { still: 1 })) + mrk114("?", 440, 252, 96, { c: c }) + "</g>";
    return s;
  }
  // the same words twice: calm, and with a strong feeling
  function two116(n) {
    function pan(x, bg, on, k, h) { return R30(x, 16, 276, 298, 20, on ? bg : "#fff", K19, 5) + (on ? h + R30(x + 14, 30, 248, 84, 16, "#fff", K19, 5) + lin114([["I"], ["jump"]], k, x + 138, 92, 54, { g: 18, mz: 66 }) : txt80(k === "." ? "1" : "2", x + 138, 206, 120, K19)); }
    return R30(0, 0, 600, 330, 0, "#EAF2FF") + pan(16, "#DDE6EE", n > 0, ".", '<path d="M18 306 H290"' + s19("#8FA0B8", 6) + '/><ellipse cx="154" cy="306" rx="42" ry="6" fill="#8FA0B8"/><g class="hp116">' + gAt(154, 304, 1.1, me111(ME113, "stand", {})) + "</g>") + pan(308, "#FFE36B", n > 1, "!", (n > 1 ? '<path d="M346 150 l-14 -12 M338 190 h-18 M546 150 l14 -12 M554 190 h18"' + s19(C114["!"], 7) + "/>" : "") + gAt(446, 304, 1.1, me111(ME113, "jump", {})));
  }
  var FX116 = [];
  function fish116(m, hi) {
    var L = [["The"], ["fish"], ["swims"]], z = 78, s = lin114(L, ".", 300, 134, z, { g: 30, mz: 104, mc: K19, max: 510 }), X = lin114.X, W = lin114.W; FX116 = [X[1] - W[1] * 0.13, X[2] + W[2] * 0.075, lin114.M];
    return und114({ h: R30(16, 40, 568, 128, 18, "#fff", K19, 5) + (m ? lit116(".", 134, 92) : "") + s.replace(">fish<", '>f<tspan dx=".1em">ish</tspan><') + gAt(300, 262, 0.9, fsw110(1)) });
  }
  /* the pier */
  function ham116(a) { return '<g transform="rotate(' + a + ')"><path d="M0 0 V-92"' + s19(K19, 13) + '/><path d="M0 0 V-92"' + s19("#C98A4B", 6) + "/>" + R30(-34, -122, 68, 36, 8, "#E5533D", K19, 5) + "</g>"; }
  function hit116(u, down, h) { return far114({ h: R30(150, 302, 86, 16, 6, "#FFC93C", K19, 5) + '<path d="M236 312 H330"' + s19(K19, 7) + "/>" + gAt(376, 322, 1.15, hst114(u, { hit: down, c: C114["!"] })) + gAt(96, 322, 1.12, me111(ME113, "stand", {})) + gAt(134, 282, 1, ham116(down ? 72 : -14)) + (h || "") }); }
  function exJ116(m) { return exa116([["I"], ["jump"]], "!", R30(0, 292, 600, 40, 0, "#C98F58", K19, 5) + gAt(300, 306, 1.05, me111(ME113, "jump", {})), "#BDE6FB", m); }
  function exK116(m) { return exa116([["The"], ["cat"], ["and"], ["I"], ["jump"]], "!", R30(0, 292, 600, 40, 0, "#C98F58", K19, 5) + '<ellipse cx="180" cy="306" rx="60" ry="8" fill="#A06B3A"/><g class="jmp116">' + gAt(180, 306, 1.2, qud46("cat", {})) + "</g>" + gAt(400, 304, 1.2, me111(ME113, "jump", {})), "#BDE6FB", m, 56); }
  function thr116(hi) { return R30(0, 0, 600, 330, 0, "#FFE9CF") + ["!", ".", "?"].map(function (k, i) { return gAt(110 + i * 190, 170, 1, R30(-80, -118, 160, 236, 20, "#fff", hi === i ? "#FFB52E" : K19, hi === i ? 9 : 5) + mrk114(k, 0, 74, 190, { c: hi === i ? C114[k] : K19 })); }).join(""); }
  /* from above */
  var TOP116 = crv114([[300, 420], [300, 330], [214, 262], [250, 180], [370, 150], [400, 84], [330, 40]]);
  function abv116(o) {
    o = o || {}; var e = TOP116[TOP116.length - 1], s = R30(-300, -200, 1200, 800, 0, "#F6D49A") + R30(-300, -200, 1200, 192, 0, "#5FB4EA") + '<path d="M-300 -8 q30 14 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none"' + s19("#fff", 7) + '/><ellipse cx="300" cy="356" rx="150" ry="46" fill="#EDC283"' + s19("#C4935A", 5) + "/>" + [[70, 60], [96, 84], [520, 220], [540, 250], [100, 250], [500, 60]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="13" fill="#7DBA5A"' + s19("#4C9A3A", 4) + "/>"; }).join("");
    s += [".", "?", "!"].map(function (k, i) { return trk114(k, ofs116(TOP116, (i - 1) * 25, (i - 1) * 25), { t: "dawn", z: 24, d: 27 }); }).join("");
    return s + (o.tri ? '<g class="pop" style="transform-origin:' + e[0] + "px " + e[1] + 'px"><g transform="translate(' + e[0] + " " + e[1] + ') rotate(-50) scale(.74)">' + top114() + "</g></g>" : "") + (o.h || "");
  }
  function kit116() { return gAt(300, 150, 1, '<path d="M0 60 Q-20 120 -6 190" fill="none"' + s19(K19, 4) + '/><path d="M0 -84 L62 -8 L0 62 L-62 -8Z" fill="#FF8FB3"' + s19(K19, 6) + '/><path d="M0 -84 V62 M-62 -8 H62"' + s19(K19, 4) + "/>" + R30(-26, -30, 52, 40, 8, "#3B4A8C", K19, 5) + '<circle cy="-10" r="13" fill="#BDE6FB"' + s19(K19, 5) + "/>"); }
  function low116() { return dun114({ t: "day", h: trs116("day") + flg116(FLG116, 516, 312, 0.9) + kit116() + gAt(294, 326, 0.7, me111(ME113, "stand", {})) }); }
  function drv116(u) { // near, from above: every wheel prints its own track
    var y = 262 - 150 * u, s = R30(0, 0, 600, 330, 0, "#F6D49A"), k = 2.1; [".", "?", "!"].forEach(function (m, i) { var x = 300 + (i - 1) * 34 * k, w = y + (i === 1 ? -36 : 18) * k, q; for (q = 372; q > w - 6; q -= 58) s += mrk114(m, x, q, 48, { c: "#9A5A24" }); });
    return s + gAt(300, y, k, top114());
  }
  function wlr116(o) { o = o || {}; return dun114({ t: "day", pier: 1, h: flg116(FLG116, 516, 314, 0.9) + gAt(o.x || 190, 316, 1.12, tri114({ who: 1, wave: o.wave, a: o.a })) + (o.h || "") }); }
  function crd116(n) { return dun114({ t: "day", h: gAt(96, 318, 1.04, wal114("stand", {})) + '<g class="pop">' + gAt(388, 164, 1.06, cer114({ me: ME113, n: 3 })) + "</g>" }); }
  function acc116(u) { // down the dune: bump, the wheels roll away
    var s = "", a = 700 * u, W = [[".", 250, -190], ["?", 330, 210], ["!", 280, 250]];
    if (u < 0.42) { var v = u / 0.42; return dun114({ t: "day", h: '<ellipse cx="330" cy="304" rx="30" ry="14" fill="#8FA0B8"' + s19(K19, 5) + "/>" + '<g transform="translate(' + (60 + 200 * v) + " " + (250 + 50 * v) + ') rotate(8)">' + tri114({ who: 1, a: 500 * v }) + "</g>" }); }
    var w = (u - 0.42) / 0.58; s = '<ellipse cx="330" cy="304" rx="30" ry="14" fill="#8FA0B8"' + s19(K19, 5) + "/>" + gAt(452, 318 - 46 * Math.sin(Math.PI * Math.min(1, w * 1.6)), 1, wal114("sit")) + gAt(262, 318, 0.95, tri114({ w: [0, 0, 0] }));
    s += W.map(function (q, i) { return gAt(q[1] + q[2] * w * 1.7, 250 - 36 * Math.abs(Math.sin(w * 7 + i)) - 34 * w * (i === 2 ? 1.6 : 1) + (i === 0 ? 24 : 0), 0.95 - 0.3 * w, whl114(q[0], 34, a * (i ? 1 : -1))); }).join("");
    return dun114({ t: "day", h: s });
  }
  function hel116() { return acc116(0.8); }
  function pst70() {
    function ic(h, b) { return '<svg viewBox="' + b + '">' + kill19(h) + "</svg>"; }
    function row(n, k, z, L, w) { var c = C114[k], h = lin114(L, k, 0, 0, 42, { mz: 58 }); return '<div class="prow r74 r116" id="pr_' + n + '" style="border-color:' + c + ';background:#fff"><span class="w116">' + ic(mrk114(k, 0, 0, 100, { c: c }), "-36 -86 72 92") + '<b class="q85">' + NAM114[k] + '<u style="color:' + c + '">' + USE116[k] + "</u><small>" + z + "</small></b>" + ic(h, -w / 2 + " -44 " + w + " 56").replace("<svg", '<svg class="s116"') + "</span></div>"; }
    $("poster").innerHTML = '<div class="zhead">THE END MARKS</div>'
      + '<div class="prow r74 r116" id="pr_1" style="border-color:#E08A00;background:#fff"><span class="w116 f116"><b class="q85">capital letter<small>大写字母</small></b><i>…</i><b class="q85">end mark<small>句末标点</small></b></span></div>'
      + row(2, ".", "句号 · 说一件事", [["The"], ["dog"], ["runs"]], 280) + row(3, "?", "问号 · 提问", [["Who"], ["is"], ["it"]], 220) + row(4, "!", "感叹号 · 强烈的感情", [["I"], ["jump"]], 170);
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(R30(10, 60, 580, 262, 30, "#F6D49A", "#C4935A", 7) + [".", "?", "!"].map(function (k, i) { return trk114(k, ofs116(crv114([[190, 316], [250, 230], [380, 180], [420, 84]]), (i - 1) * 70, (i - 1) * 56), { t: "dawn", z: 62, z1: 46, d: 78 }); }).join("") + gAt(84, 312, 1.12, act72("wave", "monkey", { still: 1 })) + gAt(520, 312, 1.12, fig99("frog", "stand", { still: 1 }))) + "</svg>"; }
