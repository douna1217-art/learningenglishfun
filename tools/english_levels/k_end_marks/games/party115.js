  /* ---------- between the games: what was done helps in the next game ---------- */
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var my = run, N = ["三轮车又能骑了！", "小船都来了！", "朋友们都到了！"][i]; gtitle.innerHTML = "<b>🎡 To the fair!</b><span>" + N + "</span>";
    world('<g pointer-events="none"><g id="bg">' + (i === 0 ? dun114({ t: "eve", pier: 1 }) : i === 1 ? sea115() + '<g transform="translate(-40 0)">' + pie115() + "</g>" + gAt(540, 288, 0.94, fig99("frog", "wave", {})) : allf115(0)) + "</g>" + lay59(["m0", "m1", "m2", "m3", "m4", "m5"]) + "</g>" + lay59(["fx", "st"])); in28("st", bar69(3 * i + 3)); pn31("<b>Look and listen!</b>", N);
    if (i === 0) { var bag = R30(-20, -20, 40, 20, 5, "#C9D3E6", K19, 4) + '<path d="M-14 -34 H14 V-20 H-14Z" fill="#FFE34D"' + s19(K19, 4) + "/>" + '<path d="M-18 -44 H22"' + s19(K19, 17) + '/><path d="M-18 -44 H22"' + s19("#FFF1D6", 10) + "/>"; SFX.bel114(); later(SFX.bel114, T(2200)); run106(T(5200), function (u) { in28("m0", gAt(mix47(-130, 720, u), 306, 1.05, tri114({ who: 1, wave: 1, a: u * 1500, h2: bag }))); }); }
    else if (i === 1) { SFX.hrn115(); ["?", "!", "."].forEach(function (k, j) { in28("m" + j, boa115(FR115[k], { v: "wave", c: HU115[k] })); }); run106(T(3600), function (u) { [0, 1, 2].forEach(function (j) { mv73("m" + j, mix47(-30 - j * 170, 410 - j * 170, es39(u)), 170 + j * 58 + 3 * Math.sin(u * 16 + j), 1.05); }); }); }
    else { ["elephant", "mouse", "teddy", "dog", "duck", "rabbit"].forEach(function (w, j) { in28("m" + j, who115(w, w === "dog" ? "walk" : "stand", { still: w !== "dog" })); }); run106(T(4200), function (u) { [0, 1, 2, 3, 4, 5].forEach(function (j) { mv73("m" + j, mix47(-560 + j * 100, 60 + j * 98, es39(u)), 324 - (j === 3 ? 0 : 8 * Math.abs(Math.sin(u * 26 + j))), 0.76, j === 3 ? 0 : 4 * Math.sin(u * 26 + j)); }); }); }
    say("fin" + (i + 1), function () { later(cb, T(900)); }); confetti(12);
  }
  /* ---------- the free part: the child's own beach ---------- */
  function bch115(M) { return R30(-2, -2, 604, 334, 0, "#F8DFA3") + '<path d="M40 60 q20 -9 40 0 t40 0 M440 90 q20 -9 40 0 t40 0 M200 290 q20 -9 40 0 t40 0 M480 270 q16 -9 32 0 t32 0 M60 200 q16 -9 32 0 t32 0" fill="none"' + s19("#EBCB83", 5) + "/>" + '<path d="M-4 -4 H604 V14 q-25 12 -50 0 t-50 0 t-50 0 t-50 0 t-50 0 t-50 0 t-50 0 t-50 0 t-50 0 t-50 0 t-50 0 t-54 0Z" fill="#5FB4EA"' + s19("#fff", 5) + "/>" + shl115(570, 300, 20) + shl115(30, 306, -20, "#FFF1D6") + (M || []).map(function (m) { return mrk114(m[0], m[1], m[2] + 15, 40, { c: C114[m[0]] }); }).join(""); }
  function crt115(k) { return '<path d="M-6 -30 L-64 -52 M-8 -22 L-60 -38"' + s19(K19, 11) + '/><path d="M-6 -30 L-64 -52 M-8 -22 L-60 -38"' + s19("#C98A4B", 5) + "/>" + '<path d="M-44 -64 H14 L4 -34 H-34Z" fill="#E5432E"' + s19(K19, 4) + "/>" + gAt(4, -24, 1, whl114(k, 24, 0)); }
  function dmo115() { var M = [], i; for (i = 0; i < 12; i++) M.push(["?", 90 + i * 38, 170 - 60 * Math.sin(i / 11 * 3.14)]); [220, 380].forEach(function (x) { M.push([".", x, 190]); }); for (i = 0; i < 7; i++) M.push(["!", 210 + i * 30, 250 + 26 * Math.sin(i / 6 * 3.14)]); return M; }
  function fre115(done) {
    run++; var my = run, S = { busy: false }, k = "", M = [], ls = null, lt = 0, sd = {}, id = null, nb = 0; window.__d = null; my17.pic = M; gtitle.innerHTML = "<b>🏖️ My Beach</b><span>我的沙滩</span>"; world('<g pointer-events="none"><g id="bg">' + bch115([]) + '</g><g id="mk"></g><g id="ca"></g></g><rect width="600" height="330" fill="#fff" fill-opacity="0" class="tapc"/>');
    pn31("<b>👂 Listen!</b>", "选一个轮子，用手指在沙滩上画画！", lis69() + '<div class="whl115" id="wh">' + MK115.concat(["w"]).map(function (q) { return '<button data-k="' + q + '" aria-label="' + (q === "w" ? "wave" : NAM114[q]) + '"><svg viewBox="-50 -50 100 100">' + (q === "w" ? '<path d="M-46 30 V6 Q-30 -34 6 -26 Q36 -18 26 6 Q18 14 8 4 Q20 34 46 30Z" fill="#5FB4EA"' + s19(K19, 5) + "/>" : whl114(q, 42, 0)) + "</svg></button>"; }).join("") + "</div>");
    $("hear").onclick = function () { if (can28(my, S)) { hush(); say("free"); } };
    each(document.querySelectorAll("#wh button"), function (b) { b.addEventListener("click", function () { if (!can28(my, S)) return; var q = b.getAttribute("data-k"); hush(); if (q === "w") { SFX.wav96(); M.length = 0; in28("mk", ""); ls = null; return; } k = q; SFX.pop105(); each(document.querySelectorAll("#wh button"), function (z) { z.className = z === b ? "on" : ""; }); in28("ca", '<g id="cg">' + crt115(k) + "</g>"); mv73("cg", 300, 190, 1); say("c_" + KY115[k]); }); });
    function put(p, f) { mv73("cg", p[0], p[1], 1); if (!f && ls && Math.hypot(p[0] - ls[0], p[1] - ls[1]) < 42) return; var q = ls && !f ? Math.floor(Math.hypot(p[0] - ls[0], p[1] - ls[1]) / 42) : 1, a = ls && !f ? ls : p, i; for (i = 1; i <= Math.min(q, 14); i++) { var x = f || !ls ? p[0] : a[0] + (p[0] - a[0]) * i / q, y = f || !ls ? p[1] : a[1] + (p[1] - a[1]) * i / q; if (M.length >= 170) M.shift(); M.push([k, Math.round(x), Math.round(y)]); } ls = p; in28("mk", M.map(function (m) { return mrk114(m[0], m[1], m[2] + 15, 40, { c: C114[m[0]] }); }).join("")); if (Date.now() - lt > T(k === "." ? 260 : 700)) { lt = Date.now(); SFS114[k](); } if (M.length > 4 && !nb) { nb = 1; nextBtn(function () { run++; hush(); gra115(done); }, "Ready! ▶ <small>画好了</small>", true); } }
    function cl(p) { return [Math.max(20, Math.min(580, p[0])), Math.max(44, Math.min(312, p[1]))]; }
    drg97(my, function () { return can28(my, S); }, function (p) { if (!k) { SFX.boi55(); $("wh").className = "whl115 wig"; later(function () { if ($("wh")) $("wh").className = "whl115"; }, T(1400)); hush(); say("free"); return; } id = 1; ls = null; put(cl(p), 1); }, function (p) { if (id) put(cl(p)); }, function () { id = null; });
    window.__f = function () { return { can: can28(my, S), k: k, n: M.length }; }; say("free");
  }
  /* ---------- the graduation ---------- */
  function cap115(c) { return '<path d="M-22 -8 Q0 4 22 -8 V-20 H-22Z" fill="' + (c || "#3B4A8C") + '"' + s19(K19, 4) + '/><path d="M0 -36 L42 -22 L0 -8 L-42 -22Z" fill="' + (c || "#3B4A8C") + '"' + s19(K19, 4) + '/><path d="M0 -22 L30 -18 V0"' + s19("#FFC21F", 4) + ' fill="none"/><circle cx="30" cy="4" r="5" fill="#FFC21F"/>'; }
  var CAP115 = { elephant: -152, mouse: -58, teddy: -108, duck: -124, rabbit: -92, monkey: -124, bear: -146, frog: -118, me: -138, penguin: -112, walrus: -150 }, CCC115 = ["#3B4A8C", "#C0243C", "#2F7A36", "#8C3FD0"];
  function ban115() { return '<path d="M70 34 Q300 58 530 34" fill="none"' + s19("#FFF3C8", 5) + "/>" + MK115.map(function (k, i) { var x = 196 + i * 104; return R30(x - 38, 38, 76, 74, 8, "#FFFDF4", C114[k], 6) + mrk114(k, x, 102, 70, { c: C114[k] }); }).join(""); }
  function gst115(v, cap) { return [[44, "elephant", 0.62], [186, "teddy", 0.8], [114, "mouse", 0.95], [402, "monkey", 0.72], [470, "duck", 0.72], [548, "rabbit", 0.72]].map(function (q, i) { return gAt(q[0], 322, q[2], who115(q[1], v, {}) + (cap ? '<g class="' + (cap > 1 ? "cap115" : "") + '" style="transform-origin:0px ' + CAP115[q[1]] + "px;animation-delay:-" + i * 0.23 + 's">' + gAt(q[1] === "rabbit" ? 26 : 0, CAP115[q[1]] + 20, 0.9, cap115(CCC115[i % 4])) + "</g>" : "")); }).join(""); }
  function gra115(done) {
    run++; var my = run, S = { busy: true }, n = 0, G = {}; window.__f = null; gtitle.innerHTML = "<b>🎓 Graduation!</b><span>毕业典礼</span>"; world('<g pointer-events="none"><g id="bg">' + allf115(3, ban115(), 1) + gst115("wave", 1) + "</g>" + lay59(["wk"]) + "</g>" + lay59(["fx"])); pn31("<b>Look and listen!</b>", "看一看，听一听！"); SFX.fanfare(); confetti(30);
    var m = function (v, o) { return gAt(0, 0, 0.92, who115("me", v, o || {}) + gAt(0, -120, 0.95, cap115("#3B4A8C"))); }; in28("wk", '<g id="wm">' + m("walk") + "</g>"); run106(T(3400), function (u) { mv73("wm", mix47(-50, 288, u), 324, 1); }, function () { in28("wk", gAt(288, 324, 1, m("wave"))); SFX.apl60(); }); say("gr1", function () { later(card, T(1200)); });
    function pos(i) { var q = [[["I"], ["sing"]], [["Who"], ["is"], ["it"]], [["I"], ["jump"]]][i], w = q.reduce(function (a, b) { return a + wd111(b[0], 32) + 11; }, 0); lin114(q, MK115[i], -18 + w / 2 + 6, -14 + i * 44, 32, {}); return [300 + 0.98 * lin114.M, 114 + 0.98 * (-14 + i * 44)]; }
    function card() {
      if (my !== run) return; world('<g pointer-events="none">' + R30(0, 0, 600, 330, 0, "#8C6FB8") + gAt(300, 114, 0.98, cer114({ n: 0, me: ME112 })) + lay59(["m0", "m1", "m2"]) + "</g>" + hits69(3) + lay59(["fx"])); var O = [1, 2, 0]; S.X = [104, 300, 496]; S.Y = [274, 274, 274]; S.O = O.map(function (i) { return MK115[i]; });
      O.forEach(function (i, j) { in28("t" + j, R30(S.X[j] - 86, 224, 172, 102, 18, "#fff", K19, 5) + '<g pointer-events="none">' + mrk114(MK115[i], S.X[j], 312, 92, { c: C114[MK115[i]] }) + "</g>"); ends37("t", j, function () { stamp(j, i); }); });
      pnl106("卡片上少了三个标点！点一点它们！", my, S); S.busy = false; ask106(my, S, [sy106("gr2")]);
    }
    function stamp(j, i) {
      if (!can28(my, S) || G[i]) return; S.busy = true; S.tk++; G[i] = 1; n++; hush(); SFX.tap97(); var a = [S.X[j], 312], b = pos(i), k = MK115[i]; in28("t" + j, ""); run106(T(700), function (u) { u = es39(u); in28("fx", mrk114(k, mix47(a[0], b[0], u), mix47(a[1], b[1], u) - 40 * Math.sin(u * 3.14), mix47(92, 36.8 * 0.98, u), { c: C114[k] })); }, function () { in28("fx", ""); in28("m" + i, mrk114(k, b[0], b[1], 36.8 * 0.98, { c: C114[k] })); SFS114[k](); confetti(10); say("c_" + KY115[k], function () { say("s_c" + (i + 1), function () { S.busy = false; if (n === 3) { S.busy = true; caps(); } }); }); });
    }
    function caps() { SFX.fanfare(); world('<g pointer-events="none">' + allf115(3, ban115(), 1) + gst115("jump", 2) + gAt(288, 322, 0.86, who115("me", "jump", {}) + '<g class="cap115">' + gAt(0, -124, 0.95, cap115()) + "</g>") + "</g>" + lay59(["fx"])); pn31("<b>Hooray!</b>", "幼儿园毕业啦！"); confetti(80); SFX.apl60(); later(function () { confetti(60); }, T(1500)); say("gr3", function () { later(function () { end115(done); }, T(1800)); }); }
    window.__g = function () { return { can: can28(my, S) && !!S.X, X: S.X || [], Y: S.Y || [], O: S.O || [], n: n }; };
  }
  /* ---------- the party ---------- */
  var CR115 = ["bear", "penguin", "frog", "monkey"], XD115 = [54, 136, 464, 546];
  function end115(done) {
    run++; var my = run; ["__a", "__b", "__c", "__d", "__f", "__g"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🎶 The fair party!</b><span>游乐场派对！</span>"; window.__p = function () { return { can: false, open: false, X: [], Y: [], O: [], st: 0 }; };
    world('<g pointer-events="none">' + allf115(3) + CR115.map(function (w, i) { return gAt(XD115[i], 322, 0.8, who115(w, "wave", {})); }).join("") + gAt(300, 322, 0.95, who115("me", "wave", {})) + "</g>"); pn31("<b>Look and listen!</b>", "看一看，听一听！"); confetti(40); SFX.apl60(); say("g1", function () { if (my === run) later(function () { song115(done); }, T(300)); });
  }
  /* ---------- the song: bossa nova. song_plain.mp3 (our own words, beat and tune); the lines start at these beats ---------- */
  var SB115 = 0.4, IN115 = 4, SL115 = [0, 4, 8, 12, 16, 20, 26, 29, 32, 38], SN115 = [[[["I"], ["sing"]], "."], [[["Who"], ["is"], ["it"]], "?"], [[["I"], ["jump"]], "!"]];
  // the marks with the body: "." a hop, "?" one arm bent over the head, "!" one arm straight up
  function bdy115(k, i) {
    var P = k === "." ? 0 : k === "?" ? { A: [-30, -34], B: [6, -142], x: 1 } : { A: [-30, -34], B: [26, -150], op: 1 }; if (!P) return mef111(ME112, { y: i ? -26 : 0, A: [-34, -46], B: [34, -46], op: i, L: i ? [[-16, -4], [16, -4]] : [[-13, 0], [13, 0]] }, {});
    var C = ME111[ME112]; return mef111(ME112, { A: P.A, B: [22, -56], op: 1 }, {}) + (k === "?" ? lim102("M20 -60 Q70 -96 40 -134 Q24 -150 4 -142", C[1], 9, K19) + '<circle cx="4" cy="-142" r="7.5" fill="' + C[1] + '"' + s19(K19, 3.4) + "/>" : lim102("M20 -60 L38 -150", C[1], 9, K19) + '<circle cx="38" cy="-152" r="7.5" fill="' + C[1] + '"' + s19(K19, 3.4) + "/>");
  }
  function song115(done) {
    run++; var my = run, open = false, lz = 0, now = -9, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎶 At the end!</b><span>毕业派对的歌</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + allf115(3) + lay59(["mi", "d0", "d1", "d2", "d3"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🎶 <b>Sing and dance with us!</b><small>跟着音乐一起唱，一起跳！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200));
    function sig(k, dot) { return gAt(300, 84, 1, '<g class="pop69">' + R30(-66, -66, 132, 128, 18, "#FFFDF4", C114[k], 7) + mrk114(k, 0, 48, 122, { c: C114[k], part: dot ? "dot" : "" }) + "</g>"); }
    function set(l) {
      var k = l < 0 ? "" : l < 2 ? "." : l < 4 ? "?" : l < 6 ? "!" : "", ans = l % 2 === 1 && l < 6, q9 = SN115[l < 6 ? 0 : Math.min(2, l - 6)]; // one sentence, one end mark
      CR115.forEach(function (w, i) { in28("d" + i, who115(w, l < 0 || l === 9 ? "wave" : ans ? k === "." ? "jump" : "wave" : "dance", {})); });
      in28("mi", k ? (ans ? sig(k) : gAt(300, 84, 1, '<g class="pop69">' + R30(-66, -66, 132, 128, 18, "#FFFDF4", K19, 7) + mrk114(k, 0, 48, 122, { c: K19 }) + "</g>")) + gAt(300, 324, 0.98, fr74([0, 1, 2, 3], 0.8, 0, function (z, i) { return bdy115(k, i % 2); })) : l < 0 ? ban115() + gAt(300, 324, 0.98, who115("me", "dance", {})) : '<g class="pop69">' + R30(118, 40, 364, 76, 16, "#FFFDF4", K19, 5) + lin114(q9[0], q9[1], 300, 98, 56, {}) + "</g>" + gAt(300, 324, 0.98, who115("me", l > 7 ? "jump" : l === 7 ? "wave" : "clap", {})));
    }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB115 - IN115, t = Date.now(), l = -1, i; for (i = 0; i < 10; i++) if (b >= SL115[i]) l = i;
      if (!open && t - lz > 30) { lz = t; if (l !== now) { if (l === 1 || l === 3 || l === 5 || l === 9) confetti(30); set(l); now = l; } var u = Math.sin(b * 1.5708); CR115.forEach(function (w, i) { mv73("d" + i, XD115[i] + 7 * u * (i % 2 ? -1 : 1), 324 - 9 * Math.abs(Math.sin(b * 3.1416)), 0.72, 4 * u); }); }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function after() { open = true; set(-1); CR115.forEach(function (w, i) { mv73("d" + i, XD115[i], 324, 0.72); }); confetti(40); SFX.apl60(); note("🎶 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }
    function sing() { open = false; now = -9; note(""); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.tap97(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the finish page: the card, the child's own beach, three tracks to the gate of a little town ---------- */
  function mine17() { return null; }
  function gat115(u) { // the gate with the town behind it; u how far it is open
    var s = R30(0, 0, 600, 330, 0, "#F7A37A") + '<path d="M-4 120 Q300 80 604 120 V334 H-4Z" fill="#E3B27C"' + s19("#A56E45", 5) + "/>" + MK115.map(function (k, i) { return trk114(k, crv114([[120 + i * 180, 336], [170 + i * 130, 270], [262 + i * 38, 214]]), { z: 54, z1: 20, d: 62, c: "#8E5236", up: 1 }); }).join("");
    s += [[96, 96], [150, 74], [452, 74], [506, 98]].map(function (q, i) { return R30(q[0] - 26, q[1], 52, 212 - q[1], 3, ["#FFE1A8", "#CDEEFF", "#FFD9E4", "#D9F1C8"][i], K19, 5) + '<path d="M' + (q[0] - 34) + " " + q[1] + " L" + q[0] + " " + (q[1] - 36) + " L" + (q[0] + 34) + " " + q[1] + 'Z" fill="' + ["#E5533D", "#2F6FD6", "#3DAA5C", "#8C5BD9"][i] + '"' + s19(K19, 5) + "/>" + R30(q[0] - 9, q[1] + 14, 18, 20, 3, "#FFE34D", K19, 3.4); }).join("");
    s += R30(48, 140, 170, 76, 4, "#C9A27A", K19, 5) + R30(382, 140, 170, 76, 4, "#C9A27A", K19, 5) + '<path d="M50 164 H216 M50 190 H216 M384 164 H550 M384 190 H550 M90 142 V164 M150 142 V164 M120 164 V190 M190 164 V190 M430 142 V164 M500 142 V164 M460 164 V190 M530 164 V190"' + s19("#8A5A34", 3.4) + "/>" + '<path d="M214 218 V116 Q214 54 300 54 Q386 54 386 116 V218Z" fill="#C9A27A"' + s19(K19, 5) + '/><path d="M238 218 V122 Q238 78 300 78 Q362 78 362 122 V218Z" fill="#FFF3B0"' + s19(K19, 5) + "/>";
    if (u > 0.3) s += '<circle cx="294" cy="150" r="6" fill="#1E2A4A"/><circle cx="312" cy="150" r="6" fill="#1E2A4A"/>'; var w = 62 * (1 - 0.42 * u); return s + '<path d="M238 218 V122 Q240 84 ' + (238 + w) + " " + (78 + 10 * u) + " V" + (218 + 8 * u) + 'Z M362 218 V122 Q360 84 ' + (362 - w) + " " + (78 + 10 * u) + " V" + (218 + 8 * u) + 'Z" fill="#8A5A34"' + s19(K19, 5) + '/><circle cx="' + (228 + w) + '" cy="160" r="5" fill="#FFC21F"/><circle cx="' + (372 - w) + '" cy="160" r="5" fill="#FFC21F"/>';
  }
  function fpc115(o) {
    var M = my17.pic && my17.pic.length ? my17.pic : dmo115(), h; if (o === 0) h = R30(0, 0, 600, 330, 0, "#8C6FB8") + '<g transform="translate(446 226) rotate(6)">' + R30(-138, -84, 276, 168, 6, "#fff", K19, 5) + '<svg x="-128" y="-74" width="256" height="141" viewBox="0 0 600 330">' + bch115(M) + "</svg></g>" + '<g transform="translate(218 136) rotate(-3)">' + cer114({ me: ME112 }) + "</g>";
    else if (o === 1) h = R30(0, 0, 600, 330, 0, "#FFC93C") + '<svg x="24" y="14" width="552" height="303" viewBox="0 0 600 330">' + bch115(M) + "</svg>" + '<path d="M24 14 H576 V317 H24Z" fill="none"' + s19(K19, 5) + "/>"; else h = '<g id="gt">' + gat115(0) + "</g>";
    return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + h + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>";
  }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + fpc115(0) + "</g>"; }
  function tzr67() { return '<div id="tzt" style="font-weight:800;margin-top:4px">Tap your card! <small>点一点你的卡片！</small></div>'; }
  function tz67() {
    var o = 0, mv = 0, my = run, fp = $("fp"); window.__fb = function () { return mv; }; window.__fo = function () { return o; };
    if (fp) fp.addEventListener("click", function () {
      if (mv || my !== run) return; hush(); mv = 1; o = (o + 1) % 3; if ($("tzt")) $("tzt").innerHTML = o ? "Tap the picture! <small>点一点图片！</small>" : "Tap your card! <small>点一点你的卡片！</small>"; fp.innerHTML = fpc115(o); later(function () { mv = 0; }, T(700));
      if (o === 1) { SFX.wav96(); say("z_own"); } else if (o === 2) { SFX.que114(); say("z_next"); later(function () { if (o !== 2) return; SFX.crk111(); run106(T(1500), function (u) { if (o === 2) in28("gt", gat115(es39(u))); }); }, T(5200)); } else say("tz1");
    });
    say("tz1");
  }
  function her115() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(1.14)">' + dun114({ t: "dawn", h: MK115.map(function (k, i) { return trk114(k, crv114([[196 + i * 86, 322], [230 + i * 62, 262], [330 + i * 34, 212], [404 + i * 14, 182]]), { t: "dawn", z: 62, z1: 18, d: 66, up: 1 }); }).join("") }) + "</g>" + gAt(90, 356, 1.25, who112("me", "wave", { still: 1 })) + gAt(530, 358, 1.15, who112("monkey", "wave", { still: 1 })) + "</g></svg>"; }
  window.fre115T = function () { fre115(function () {}); };
  window.__party = function () { my17 = {}; end115(function () { __lefTest.startGame(4, 0); }); };
