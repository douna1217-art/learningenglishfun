  /* ===================== The Big Blue Letter: art and helpers of the four games, prefix 109 (needs kg16/letter.js 108 and everything before) ===================== */
  function txt80(t, x, y, z, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Fredoka, Baloo 2, sans-serif" font-weight="800" font-size="' + z + '" fill="' + c + '">' + t + "</text>"; }
  function sy106(k) { return function (nx) { say(k, nx); }; }
  function fx106(k, ms) { return function (nx) { SFX[k](); later(nx, T(ms)); }; }
  SFX.tap97 = function () { bz(900, 0, 0.03, "square", 0.08); bz(450, 0.01, 0.04, "triangle", 0.2); };
  function pt97(e) { var r = $("sv").getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 600 / r.width]; }
  function run106(ms, f, cb) { f(0); run37(ms, f, cb); }  // the first picture is right at once, too
  function flip106(h) { return '<g transform="scale(-1 1)">' + h + "</g>"; }
  SFX.cam29 = function () { bz(1500, 0, 0.03, "square", 0.12); bz(900, 0.08, 0.04, "square", 0.12); };
  function ask106(my, S, L) {
    var t = S.tk = (S.tk || 0) + 1, n = 0; S.L = L; if ($("qtx")) $("qtx").textContent = "";
    function go() { var i = 0; (function nx() { if (my !== run || S.tk !== t || S.busy || i >= L.length) return; L[i++](nx); })(); } go();
    (function w() { later(function () { if (S.tk !== t || S.busy || paused || ++n > 2) return; go(); w(); }, T(FAST ? 90000 : 16000)); })();
  }
  function pnl106(zh, my, S) { pn31("<b>👂 Listen!</b>", zh, lis69()); $("hear").onclick = function () { if (can28(my, S)) { hush(); ask106(my, S, S.L); } }; }
  function drg97(my, on, dn, mv, up) {
    var v = $("sv"), id = null; v.classList.add("dr97");
    v.addEventListener("pointerdown", function (e) { if (my !== run || !on() || locked() || id !== null) return; id = e.pointerId; try { v.setPointerCapture(id); } catch (x) {} dn(pt97(e)); });
    v.addEventListener("pointermove", function (e) { if (my === run && e.pointerId === id && !locked()) mv(pt97(e)); });
    ["pointerup", "pointercancel"].forEach(function (n) { v.addEventListener(n, function (e) { if (e.pointerId !== id) return; id = null; if (my === run) up(n === "pointerup" && !locked(), pt97(e)); }); });
  }
  // two or more taps of the same place: the words of the sentence with a blue first letter, for the text line
  function yes109(it) { ok31('<span class="wd69">' + it.vt.slice(0, it.vt.indexOf(" ")) + " " + it.ra.replace(/(^|[.] )([A-Z])/g, '$1<b class="cb109">$2</b>') + "</span>"); }
  function no109(t) { note('<span class="bad">✗</span> ' + t); }
  function cap109(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
  function red109(h) { return h.split("#C98645").join("#E8503C").split("#A86B32").join("#B93422").split("#FFC93C").join("#F0524E").split("#FF9A2E").join("#B8182F").split("#E5324E").join("#B8182F"); }
  // the animals as they really move; feet at (0, 0), fish and flying birds: the middle
  function one109(w, v, o) {
    o = o || {}; var h = w === "cat" ? (v === "jump" ? '<g class="jmp109">' + qud46("cat", { run: 1 }) + "</g>" : qud46("cat", { run: v === "run", face: v === "sing" ? "o" : "" })) : w === "dog" ? act74("dog", v === "sit" ? "stand" : v || "stand", { bare: 1, still: o.still, off: o.off, t: o.t }) : w === "bird" ? brd105("blue", v || "stand", { still: o.still, off: o.off }) : w === "fish" ? act74("fish", "swim", { bare: 1, still: o.still, off: o.off }) : w === "rabbit" ? gAt(0, 0, 1.5, rab105(0, v || "stand", { still: o.still, off: o.off })) : ani76(w, v || "stand", { still: o.still, off: o.off });
    if (o.red) h = red109(h); return o.flip ? '<g transform="scale(-1 1)">' + h + "</g>" : h;
  }
  function not109(x, y, z, c) { return '<g class="hop97">' + txt80("♪", x, y, z || 34, c || "#2F6FD6") + "</g>"; }
  function wav109(y) { return '<path d="M-36 ' + y + ' q9 -9 18 0 t18 0 t18 0 t18 0 V28 H-36Z" fill="#6FC0F0"' + s19("#1F7FC0", 3.4) + "/>"; }
  // the small picture of a word, middle at (0, 0), 64 x 56. What is done is always done by Monkey
  function pic109(w) {
    var m = function (v, k, y) { return gAt(0, y == null ? 27 : y, k || 0.48, act72(v, "monkey", { still: 1, bare: 1 }).replace(/<ellipse cx="0" cy="3"[^>]*>/, "")); };
    if (w === "two") return [-12, 12].map(function (x) { return '<circle cx="' + x + '" cy="' + -x + '" r="10" fill="' + K19 + '"/>'; }).join("");
    if (w === "dogs") return gAt(-13, 14, 0.4, one109("dog", "stand", { still: 1 })) + gAt(12, 26, 0.4, one109("dog", "stand", { still: 1 }));
    if (w === "dog") return gAt(0, 24, 0.56, one109("dog", "stand", { still: 1 }));
    if (w === "birds") return gAt(-15, 12, 0.5, one109("bird", "stand", { still: 1 })) + gAt(13, 27, 0.5, one109("bird", "stand", { still: 1 }));
    if (w === "bird") return gAt(-2, 26, 0.76, one109("bird", "stand", { still: 1 }));
    if (w === "ducks") return gAt(-14, 13, 0.42, one109("duck", "stand", { still: 1 })) + gAt(13, 27, 0.42, one109("duck", "stand", { still: 1 }));
    if (w === "frogs") return gAt(-15, 10, 0.44, one109("frog", "stand", { still: 1 })) + gAt(13, 27, 0.44, one109("frog", "stand", { still: 1 }));
    if (w === "frog") return gAt(0, 25, 0.66, one109("frog", "stand", { still: 1 }));
    if (w === "fish") return gAt(6, 0, 0.62, one109("fish", "swim", { still: 1 }));
    if (w === "red") return '<path d="M-24 6 Q-30 -20 -2 -20 Q30 -22 25 2 Q24 22 2 18 Q-20 24 -24 6Z" fill="#E5324E"' + s19(K19, 3.6) + "/>";
    if (w === "big") return '<circle cx="-25" cy="11" r="5" fill="#FFC93C"' + s19(K19, 3) + '/><circle cx="6" cy="-4" r="20" fill="#FFC93C"' + s19(K19, 3.6) + "/>";
    if (w === "baby") return gAt(0, 24, 1, bab105({ still: 1 }));
    if (w === "here") return '<path d="M0 27 Q-22 0 -20 -10 Q-16 -28 0 -28 Q16 -28 20 -10 Q22 0 0 27Z" fill="#E5324E"' + s19(K19, 3.8) + '/><circle cy="-9" r="7.500" fill="#fff"/>';
    if (w === "the") return gAt(-6, -12, 0.44, hnp57());
    if (w === "swim" || w === "swims") return '<svg x="-36" y="-30" width="72" height="44" viewBox="-36 -30 72 44">' + gAt(0, 50, 0.72, act72("stand", "monkey", { still: 1 })) + "</svg>" + wav109(8);
    if (w === "sing" || w === "sings") return '<svg x="-36" y="-28" width="72" height="56" viewBox="-36 -28 72 56">' + gAt(-8, 90, 1, act72("point", "monkey", { still: 1, bare: 1 })) + "</svg>" + txt80("♪", 26, 2, 30, "#2F6FD6");
    if (w === "naps") return gAt(8, 22, 0.44, act72("sleep", "monkey", { still: 1 }));
    return m({ run: "run", runs: "run", jumps: "jump", hop: "jump", sit: "sit" }[w], 0.47, /jump|hop/.test(w) ? 35 : 27);
  }
  function rnd109(w, r) { return '<circle r="' + (r || 35) + '" fill="#fff"' + s19(K19, 4) + "/>" + gAt(0, 0, (r || 35) / 44, pic109(w)); }
  // what the sentence says comes true, middle (0, 0) = the ground, about 220 wide; o.t: how far they have run (0 .. 1)
  function act109(id, o) {
    o = o || {}; var A = { two: ["dog", "run", 2, 122], birds: ["bird", "sing", 3, 62], red: ["fish", "swim", 3, 92, 1], frog: ["frog", "jump", 1, 0], fish: ["fish", "swim", 3, 92], rab: ["rabbit", "hop", 2, 112], jumps: ["frog", "jump", 1, 0], runs: ["dog", "run", 1, 0, 1], ducks: ["duck", "stand", 2, 88], frogs: ["frog", "stand", 2, 78], birds2: ["bird", "sing", 2, 70], dogs: ["dog", "run", 2, 122], fish2: ["fish", "swim", 2, 104, 1] }[id], s = "", i;
    if (id === "sings") return gAt(0, 0, 1.7, one109("bird", "sing")) + gAt(-74, 0, 0.7, one109("bird", "stand", { still: 1 })) + not109(72, -84, 40);
    if (id === "naps") return gAt(0, 0, 1.3, nst105({ tw: 3, h: gAt(0, 8, 1, bab105({ shut: 1 })) })) + txt80("z", 52, -70, 30, K19) + txt80("z", 74, -92, 22, K19);
    var wet = A[0] === "fish" || id === "ducks"; if (wet && !o.bare) s += '<g class="pon109">' + pnd65(260) + "</g>";
    for (i = 0; i < A[2]; i++) s += gAt((i - (A[2] - 1) / 2) * A[3], wet ? (id === "ducks" ? 2 : -6 + i % 2 * 12) : A[0] === "bird" ? -i % 2 * 8 : 0, A[0] === "fish" ? 0.72 : id === "frogs" ? 1.05 : A[0] === "frog" ? 1.5 : 0.92, (id === "ducks" ? '<g class="swg109">' : "<g>") + (id === "frogs" ? gAt(0, 0, 1, '<ellipse cy="2" rx="36" ry="9" fill="#5FBF6A"' + s19("#2F7D45", 4) + "/>") : "") + one109(A[0], A[1], { off: i * 0.23, red: A[4] }) + "</g>");
    if (id === "ducks") s += '<path d="M-100 6 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none"' + s19("#fff", 5) + "/>";
    if (A[1] === "run" || A[1] === "hop") s = '<g class="trv109"><g class="flp109">' + s + "</g></g>"; if (A[1] === "sing") s += not109(-A[3] * A[2] / 2 - 6, -66, 32) + not109(A[3] * A[2] / 2 + 14, -72, 36, "#D97A12");
    return s;
  }
  // a finished card of the bird post, middle at (0, 0), 92 x 60: the blue capital letter and who it is about. L109: the letter(s), and the picture word
  var L109 = { two: ["T", "dogs"], birds: ["B", "birds"], red: ["R", "fish", 1], frog: ["T", "frog"], fish: ["F", "fish"], rab: ["R", 0], jumps: ["T", "frog"], sings: ["T", "bird"], runs: ["T", "dog", 1], ducks: ["D F", 0], birds2: ["T D", 0], fish2: ["R T", 0] };
  var N109 = [["two", "birds", "red"], ["frog", "fish", "rab"], ["jumps", "sings", "runs"], ["ducks", "birds2", "fish2"]];
  function car109(id) { var q = L109[id], p = q[1] ? pic109(q[1]) : id === "rab" ? gAt(0, 24, 0.86, rab105(0, "stand", { still: 1 })) : ""; if (q[2]) p = red109(p); return R30(-46, -30, 92, 60, 7, "#FFFDF4", K19, 4) + '<circle cx="0" cy="-26" r="4" fill="#E5533D"/>' + (p ? txt80(q[0], -24, 15, 42, C108) + gAt(/dog/.test(q[1]) ? 17 : 18, 3, /dog|birds/.test(q[1]) ? 0.6 : 0.72, p) : txt80(q[0], 0, 14, 40, C108)); }
  // the line in the corner with the cards of this game
  function cor109(g, n) { return '<path d="M456 36 Q528 46 604 36" fill="none"' + s19("#6E4A1E", 4) + "/>" + N109[g].slice(0, n).map(function (id, i) { return gAt([482, 530, 576][i], 58, 0.46, car109(id)); }).join(""); }
  var KD109 = [[482, 58], [530, 58], [576, 58]];
  // the card flies to its place on the line; cb after the star
  function hang109(g, r, x, y, cb) { var id = N109[g][r]; in28("cf", '<g id="cc">' + car109(id) + "</g>"); SFX.flp102(); run106(T(700), function (u) { var q = arcp([x, y], KD109[r], es39(u), 14); mv73("cc", q[0], q[1], mix47(1.5, 0.46, es39(u))); }, function () { in28("cf", ""); in28("co", cor109(g, r + 1)); SFX.ding(); fst69(g * 3 + r, KD109[r][0], 60, cb); }); }
  /* ---- game 1: the band ---- */
  function hat109() { return '<g>' + '<path d="M-22 0 L-26 -52 H26 L22 0Z" fill="#E5324E"' + s19(K19, 4.4) + '/><path d="M-25 -40 L25 -12" fill="none"' + s19("#FFD23F", 6) + '/><path d="M-30 0 H30" fill="none"' + s19(K19, 9) + '/><path d="M-28 0 H28" fill="none"' + s19("#FFD23F", 4) + '/><path d="M0 -52 Q-16 -70 0 -88 Q16 -70 0 -52Z" fill="#fff"' + s19(K19, 4) + "/></g>"; }
  // a word that drums: feet at (0, 0), 132 wide, 156 high (without the hat). o.c: capital, o.hat, o.go: it marches and drums
  function drm109(w, o) {
    o = o || {}; var z = w.length > 4 ? 39 : 42, wt = wd108(w, z) > 112 ? z * 112 / wd108(w, z) : z;
    return '<g class="' + (o.go ? "hop97" : "") + '">' + '<path d="M-24 -14 V-3 H-38 M24 -14 V-3 H38" fill="none"' + s19(K19, 9) + "/>" + R30(-62, -78, 124, 64, 8, "#FFFDF4", K19, 5) + '<path d="M-62 -72 V-20 M62 -72 V-20"' + s19("#E5324E", 7) + '/><path d="M-60 -20 Q0 -10 60 -20" fill="none"' + s19("#E5324E", 7) + '/><ellipse cy="-78" rx="64" ry="13" fill="#F3E6CF"' + s19(K19, 5) + "/>" + wrd108(w, 0, -32, wt, { c: o.c ? 1 : 0 }) +
      '<g class="' + (o.go ? "stk109" : "") + '"><path d="M-50 -112 L-24 -82 M50 -112 L24 -82"' + s19("#8A5A20", 6) + "/></g>" + gAt(0, -124, 1, rnd109(w, 34)) + (o.hat ? gAt(0, -154, 1, hat109()) : "") + "</g>";
  }
  // the long meadow, 1240 wide: the group stands left, the pond with the narrow bridge is in the middle, the place where it comes true at the right
  // the band marches to the LEFT, so the line reads from left to right: bridge and pond wait on the left side
  function mir109(h) { return '<g transform="translate(600 0) scale(-1 1)">' + h + "</g>"; }
  function mea109() {
    return mir109(R30(-20, 0, 1300, 334, 0, "#BDE6FB") + '<circle cx="530" cy="66" r="24" fill="#FFC93C"/>' + cld65(330, 70, 0.6, "#fff") + cld65(700, 60, 0.7, "#fff") + cld65(980, 84, 0.5, "#fff") + '<path d="M-20 196 Q150 150 330 190 T680 176 T1000 190 T1280 170 V334 H-20Z" fill="#C4E59A"/><path d="M-20 232 H1280 V334 H-20Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + '/>' +
      '<path d="M-20 268 H560 M856 268 H1280" fill="none"' + s19("#F2DDAE", 34) + '/><path d="M548 238 Q706 222 862 238 Q900 300 862 336 H548 Q512 300 548 238Z" fill="#7CC4EE"' + s19("#2A6E9C", 6) + '/><path d="M600 318 h40 M760 316 h46 M690 326 h30"' + s19("#fff", 5) + "/>");
  }
  function brg109() { return '<path d="M536 268 Q706 226 876 268 L876 284 Q706 244 536 284Z" fill="#C98A4B"' + s19(K19, 5) + "/>" + [580, 624, 668, 712, 756, 800, 838].map(function (x) { var y = 268 - 21 * (1 - Math.pow((x - 706) / 170, 2)); return '<path d="M' + x + " " + y + ' v15"' + s19("#8A5A20", 4) + "/>"; }).join(""); }
  function bry109(x) { var u = (x - 706) / 170; return Math.abs(u) > 1 ? 276 : 276 - 21 * (1 - u * u); }
  function spl109(x, y) { return gAt(x, y, 1, '<path d="M-60 0 Q-70 -50 -84 -62 M-26 -6 Q-28 -70 -40 -92 M26 -6 Q28 -70 40 -92 M60 0 Q70 -50 84 -62" fill="none"' + s19("#fff", 9) + '/><path d="M-60 0 Q-70 -50 -84 -62 M-26 -6 Q-28 -70 -40 -92 M26 -6 Q28 -70 40 -92 M60 0 Q70 -50 84 -62" fill="none"' + s19("#4FB0EA", 5) + "/>"); }
  SFX.drm109 = function () { [0, 0.18, 0.27, 0.36, 0.54].forEach(function (t, i) { bz(i % 2 ? 210 : 150, t, 0.1, "triangle", 0.4); var c = ac(); if (c) hit4(c, c.destination, c.currentTime + t, "highpass", 1800, 0.05, 0.14); }); };
  /* ---- game 2: the barn full of letters ---- */
  // a stencil: a tin plate with one letter, all letters just as tall; middle at (0, 0), 92 x 104
  function stn109(c, o) { o = o || {}; var z = { t: 88, f: 80, r: 106 }[c] || 82; return R30(-46, -52, 92, 104, 10, "#D7DEE8", K19, 5) + '<circle cx="0" cy="-42" r="4" fill="' + K19 + '"/>' + txt80(c, 0, 33, z, o.b ? C108 : K19); }
  var SP109 = [[84, 232], [262, 262], [420, 252], [536, 150]]; // hay, box, ladder, hook
  function lad109() { return '<path d="M372 318 L388 96 M468 318 L452 96"' + s19(K19, 14) + '/><path d="M372 318 L388 96 M468 318 L452 96"' + s19("#C98A4B", 7) + "/>" + [130, 170, 210, 250, 290].map(function (y) { var d = (318 - y) * 0.072; return '<path d="M' + (373 + d) + " " + y + " H" + (467 - d) + '"' + s19(K19, 11) + '/><path d="M' + (375 + d) + " " + y + " H" + (465 - d) + '"' + s19("#E3B66E", 5) + "/>"; }).join(""); }
  function bn109() { return brn105({}) + hay76(84, 306, 1.02) + R30(208, 306, 108, 22, 4, "#A8713A", K19, 5) + lad109() + '<path d="M536 66 V92 q0 10 8 8" fill="none"' + s19(K19, 6) + "/>"; }
  // the card of game 2, 268 x 126, two lines; c: 0 small and asked (it glows), 1 capital
  function gcd109(W, c) { var L = [[], []]; W.forEach(function (w, i) { L[W.length > 2 ? (i < 2 ? 0 : 1) : i].push([w + (i === W.length - 1 ? "." : ""), i === 0 && c ? 1 : 0]); }); var h = lin108(L[0], 0, -8, 50), a = { t: 0.41, f: 0.41, r: 0.41, T: 0.66, F: 0.66, R: 0.66 }, x = lin108.X[0] - lin108.W[0] / 2 + 10; var h2 = lin108(L[1], 0, 46, 50); gcd109.x = x; return '<path d="M-96 -64 V-88 M96 -64 V-88"' + s19("#8A5A20", 4) + "/>" + R30(-134, -64, 268, 126, 10, "#FFFDF4", K19, 5) + (c ? "" : '<g class="glo97"><circle cx="' + x + '" cy="-25" r="23" fill="#FFE070"/></g>') + h + h2; }
  /* ---- game 3: the music box ---- */
  function ncp109() { return '<path d="M-26 0 Q-18 -34 14 -36 Q38 -34 40 -10 Q24 -24 22 0Z" fill="#8C5BC9"' + s19(K19, 4) + '/><path d="M-28 2 H26" ' + s19(K19, 12) + '/><path d="M-27 2 H25"' + s19("#fff", 6) + '/><circle cx="41" cy="-5" r="7" fill="#fff"' + s19(K19, 3.4) + "/>"; }
  // one slat of the drum, 138 x 96, middle at (0, 0). o.c blue start letter, o.cap: nightcap, o.on: it sounds, o.bang: it clangs
  function slt109(w, o) { o = o || {}; var z = 40, wt = Math.min(z, z * 116 / wd108(w, z)); return '<g class="' + (o.bang ? "wig106" : o.on ? "hop97" : "") + '">' + R30(-67, -46, 134, 92, 10, o.on ? "#FFF7B8" : "#FFFDF4", K19, 5) + wrd108(w, 0, 32, wt, { c: o.c ? 1 : 0 }) + gAt(0, -17, 0.76, pic109(w.toLowerCase().replace(".", ""))) + (o.cap ? gAt(-46, -38, 0.86, '<g transform="rotate(-14)">' + ncp109() + "</g>") : "") + "</g>"; }
  function box109(on) { return R30(4, 182, 592, 146, 18, "#A8713A", K19, 6) + R30(14, 190, 572, 128, 12, "#F0C04A", K19, 5) + [206, 302].map(function (y) { return ""; }).join("") + '<g class="' + (on ? "tik109" : "") + '">' + [40, 100, 160, 220, 280, 340, 400, 460, 520, 560].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (i % 2 ? 199 : 309) + '" r="5" fill="#B97A12"/>'; }).join("") + "</g>"; }
  function noo109() { return R30(0, 0, 600, 334, 0, "#DFF3FF") + '<circle cx="300" cy="58" r="0"/>' + '<path d="M-4 150 Q150 130 320 146 T604 140 V334 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + "/>" + '<path d="M-20 120 Q70 132 190 116" fill="none"' + s19("#5B371B", 23) + '/><path d="M-20 120 Q70 132 190 116" fill="none"' + s19("#A8713A", 14) + '/><circle cx="6" cy="60" r="40" fill="#5FBF6A"/><circle cx="-4" cy="96" r="30" fill="#7CCB6A"/>'; }
  // Bear on the stool: 0 sits and nods, 1 lies on the grass
  function ber109(o) { return o.fall ? gAt(0, -8, 1, '<path d="M-78 0 h-20 l6 -26" fill="none"' + s19("#8A5A20", 8) + '/><g transform="translate(-14 0) rotate(78)">' + act72("wave", "bear", { still: 1 }) + "</g>") : '<path d="M-16 -22 L-22 0 M16 -22 L22 0"' + s19(K19, 9) + '/><path d="M-26 -24 H26"' + s19(K19, 14) + '/><path d="M-25 -24 H25"' + s19("#C98A4B", 7) + '/><g class="' + (o.nod ? "swg109" : "") + '">' + gAt(0, -20, 0.92, act72("sit", "bear", { still: 1 })) + "</g>"; }
  SFX.lul109 = function (i) { var f = [523, 440, 494, 392][i % 4]; bz(f, 0, 0.5, "sine", 0.26); bz(f * 2, 0, 0.3, "sine", 0.1); bz(f * 4, 0, 0.08, "triangle", 0.05); };
  /* ---- game 4: the railway ---- */
  function whl109(x) { return '<circle cx="' + x + '" cy="-13" r="14" fill="#5B6F96"' + s19(K19, 5) + '/><circle cx="' + x + '" cy="-13" r="4" fill="#fff"/>'; }
  // a wagon, wheels at (0, 0), 164 wide, 128 high, its hook at the left; the word on its side, the picture sits in it. o.c blue capital, o.on: it is read now
  function wag109(w, o) { o = o || {}; var z = 44, wt = Math.min(z, z * 134 / wd108(w, z)); return '<path d="M-96 -30 H-78 M78 -30 H96"' + s19(K19, 9) + "/>" + gAt(0, -101, 0.96, rnd109(w.replace(".", ""), 34)) + R30(-80, -80, 160, 62, 8, o.on ? "#FFF3A8" : "#FFFDF4", K19, 5) + '<path d="M-78 -24 H78"' + s19("#8C6BC9", 7) + "/>" + wrd108(w, 0, -36, wt, { c: o.c ? 1 : 0 }) + whl109(-48) + whl109(48); }
  // an engine, it looks to the left; k colour 0 red, 1 green
  function eng109(k, o) { o = o || {}; var c = ["#E5533D", "#2FA36B"][k]; return '<path d="M70 -30 H96"' + s19(K19, 9) + "/>" + R30(-70, -66, 96, 48, 10, c, K19, 5) + R30(10, -104, 62, 86, 6, c, K19, 5) + R30(22, -92, 38, 32, 4, "#DDF1FF", K19, 4) + '<path d="M2 -104 H80"' + s19(K19, 10) + '/><path d="M-54 -66 L-58 -96 H-30 L-34 -66Z" fill="#33437F"' + s19(K19, 4.4) + '/><path d="M-84 -18 L-68 -40 V-18Z" fill="#FFD23F"' + s19(K19, 4.4) + '/><circle cx="-60" cy="-46" r="9" fill="#FFF3A8"' + s19(K19, 4) + "/>" + whl109(-46) + whl109(-8) + whl109(44) + (o.st ? '<g class="hop97"><circle cx="-34" cy="-116" r="13" fill="#fff"/><circle cx="-14" cy="-130" r="17" fill="#fff"/><circle cx="10" cy="-140" r="11" fill="#fff"/></g>' : ""); }
  function rai109(y, k) { k = k || 1; var s = "", i; for (i = 0; i < 17; i++) s += R30(i * 38 - 6, y + 4 * k, 22, 9 * k, 2, "#A8713A", "#6E4A1E", 3); return s + '<path d="M-10 ' + (y + 3 * k) + ' H610"' + s19("#4A5270", 7 * k) + "/>"; }
  function rly109() { return R30(0, 0, 600, 334, 0, "#FFB27A") + R30(0, 0, 600, 76, 0, "#FF9A6B") + '<circle cx="300" cy="150" r="52" fill="#FFE070"/><path d="M-4 176 Q130 128 290 168 T604 150 V334 H-4Z" fill="#B58AC9"/><path d="M-4 220 Q300 196 604 220 V334 H-4Z" fill="#8FBF6A"' + s19("#4C7A3A", 5) + "/>" + rai109(292); }
  function sta109(x, y, k, c) { return gAt(x, y, k, R30(-46, -70, 92, 70, 3, "#FFE2A8", K19, 5) + '<path d="M-58 -66 L0 -104 L58 -66Z" fill="' + c + '"' + s19(K19, 5) + "/>" + R30(-14, -42, 28, 42, 3, "#8A5628", K19, 4)); }
  SFX.trn109 = function () { for (var i = 0; i < 8; i++) { var c = ac(); if (c) hit4(c, c.destination, c.currentTime + i * 0.16, "bandpass", i % 2 ? 500 : 800, 0.07, 0.2); } };
  SFX.tot109 = function () { [0, 0.42].forEach(function (t) { [523, 659, 784].forEach(function (f) { bz(f, t, t ? 0.6 : 0.26, "triangle", 0.14); }); }); };
