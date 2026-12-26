  // the beep of the shared sounds (if/walkie.js): f, start, length, kind, loudness
  function bz(f, at, len, type, vol) { var c = ac(), o, g, t; if (!c) return; t = c.currentTime + (at || 0); o = c.createOscillator(); g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.008, vol || 0.1, len || 0.1); o.start(t); o.stop(t + (len || 0.1) + 0.05); }
  SFX.fall47 = function () { for (var i = 0; i < 9; i++) beepX(900 - i * 85, i * 0.07, 0.08, "triangle"); };
  SFX.run47 = function () { for (var i = 0; i < 6; i++) beepX(i % 2 ? 210 : 170, i * 0.12, 0.04, "triangle"); };
  function both47(f) { var n = 0; return function () { if (++n === 2) f(); }; }
  function mix47(a, b, u) { return a + (b - a) * u; }

  /* ================= game 1: Bubble Pop. Four bubbles over the roofs; the pronoun says whose bubble has to pop. Everybody who is safe jumps on the trampoline ================= */
  function playG1(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [76, 225, 375, 524], Y = 128, Q = 63, miss = false, IN = R1.slice(0, r).map(function (q) { return q.P[0]; });
    world('<g id="bg">' + sky48() + '</g><g id="fa"></g><g id="tr">' + trm48() + '</g><g id="in"></g><g id="bb"></g><g id="fd"></g><g id="fo">' + fom48() + '</g><g id="se"></g><g id="fx" pointer-events="none"></g>');
    function safe(h) { in28("in", IN.map(function (w, i) { var q = SL148[i]; return gAt(q[0] + 300, 276 + q[1], q[2], '<g class="bnc48" style="--h:-' + (h || 6 + IN.length * 5) + "px;animation-delay:-" + (i * 0.23).toFixed(2) + 's">' + any48(w, { arm: "up" }) + "</g>"); }).join("")); }
    function sent(p) { in28("se", gAt(300, 31, 1, (p ? '<g class="pop28">' : "<g>") + snt48("", it.v, it.p, { fs: 35, end: "!" }) + "</g>")); }
    function bubs(k) { in28("bb", it.L.map(function (w, i) { return k === i ? "" : btn40("cd" + i, X[i], Y, '<g class="flo48" style="animation-delay:-' + i * 0.9 + 's">' + bub48(Q, w) + "</g>", 138, 138); }).join("")); it.L.forEach(function (w, i) { ends37("cd", i, go); }); }
    function ask(pre) { bubs(); sent(); S.busy = false; sayAll((pre || []).concat(["q1_" + it.id])); }
    function item() {
      it = R1[r]; it.L = shuffle(it.P.slice()); O = it.L.map(function (w) { return w === it.P[0] ? it.ans : w; }); miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); in28("fd", ""); in28("se", ""); safe(); var pre = first && !S.told ? ["i1"] : []; S.told = 1;
      in28("bb", '<g id="ri">' + it.L.map(function (w, i) { return gAt(X[i], Y, 1, bub48(Q, w)); }).join("") + "</g>"); SFX.bub48(); run37(T(1100), function (u) { pos40("ri", 0, 330 * (1 - es39(u)), 1); }, function () { ask(pre); });
    }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = it.L[i], ok = w === it.P[0]; bubs(i); SFX.pop48(); in28("fx", gAt(X[i], Y, 1, '<g class="pop28">' + drops() + "</g>")); later(function () { in28("fx", ""); }, T(330));
      ok ? right(w, i) : wrong(w, i);
    }
    function drops() { var k, h = ""; for (k = 0; k < 9; k++) h += '<circle cx="' + (76 * Math.cos(k * 0.7)).toFixed(0) + '" cy="' + (76 * Math.sin(k * 0.7)).toFixed(0) + '" r="' + (5 + k % 3 * 2) + '" fill="#DDF4FF"' + s19("#3F9CCB", 3) + "/>"; return h; }
    function fall(w, i, x2, y2, s2, cb) { var s = fit48(w) * Q / 74, y0 = Y + 48; in28("fd", '<g id="fp">' + any48(w, { arm: "up", face: "o" }) + "</g>"); run37(T(750), function (u) { pos40("fp", mix47(X[i], x2, u), y0 + (y2 - y0) * u * u - 26 * Math.sin(u * 3.14), mix47(s, s2, u)); }, cb); }
    function right(w, i) {
      S.over = true; mark(!miss, rcq31(it, "bp-")); ok31("<b>" + it.vt + "</b>"); var q = SL148[r];
      fall(w, i, 300 + q[0], 276 + q[1], q[2], function () { SFX.boing(); in28("fd", ""); IN.push(w); safe(46); SFX.cheer(); sent(1); confetti(14); in28("bb", '<g id="ri">' + it.L.map(function (z, k) { return k === i ? "" : gAt(X[k], Y, 1, bub48(Q, z)); }).join("") + "</g>"); run37(T(1500), function (u) { pos40("ri", 0, -260 * u * u, 1); });
        var end = both47(function () { r++; if (r >= R1.length) return last(); item(); }); say("q1_" + it.id, end); later(end, T(2300)); });
    }
    // the wrong bubble: splash, into the foam, and up again with a wig of foam
    function wrong(w, i) {
      miss = true; var x2 = X[i] < 300 ? 84 : 516, s2 = fit48(w), foam = "";
      fall(w, i, x2, 372, s2, function () { SFX.spl34(); in28("fx", gAt(x2, 286, 1, '<g class="pop28">' + blb48([[-46, -8, 13], [-20, -34, 16], [16, -38, 14], [44, -12, 15]]) + "</g>")); later(function () { in28("fx", ""); SFX.boing(); in28("fd", '<g id="fp">' + any48(w, { arm: "up", face: "o", foam: 1 }) + "</g>"); run37(T(600), function (u) { pos40("fp", x2, (/^(frogs|pigs|clock|ball|umbrella)$/.test(w) ? 356 : 372) - (/^(frogs|pigs)$/.test(w) ? 88 : 60) * es39(u) - 12 * Math.sin(u * 3.14), s2); }, function () { say(wrong33("e1_" + it.id + "_" + w), function () { back(w, i, x2, s2); }); }); }, T(500)); });
    }
    function back(w, i, x2, s2) { SFX.bub48(); in28("fo", ""); in28("fa", fom48()); in28("fd", '<g id="fp">' + bub48(Q, w) + "</g>"); run37(T(800), function (u) { pos40("fp", mix47(x2, X[i], es39(u)), mix47(270, Y, es39(u)), 1); }, function () { in28("fd", ""); in28("fa", ""); in28("fo", fom48()); ask(); }); }
    function last() { in28("se", ""); in28("bb", ""); safe(150); SFX.fanfare(); confetti(40); say("fin1", function () { later(done, T(900)); }); }
    pn31("<b>Who or what is it? Pop the bubble!</b>", "听一听：说的是谁？戳破那个泡泡！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item();
  }

  /* ================= game 2: Foam Cannon. The cannon shoots the pronoun into the place after the verb; whoever is pulled out helps the next one ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [122, 300, 478], Y = 284, CX = 396, FY = 228, miss = false, mv = r * 300;
    world('<g id="bg"></g><g id="ac"></g><g id="cn">' + gAt(76, 236, 1, can48()) + '</g><g id="rv">' + riv48() + '</g><g id="cd"></g><g id="wp"></g><g id="se"></g><g id="fx" pointer-events="none"></g>');
    function card(p) { in28("se", gAt(300, 36, 1, (p ? '<g class="pop28">' : "<g>") + snt48(it.A, "helps", p || "", { fs: 38, hide: p ? 0 : 1 }) + "</g>")); }
    function gap() { var fs = 38, g = fs * 0.3, a = wd20(it.A, fs), v = wd20("helps", fs), h = fs * 2.1, T1 = a + v + h + 2 * g; return 300 - T1 / 2 + a + v + 2 * g + h / 2 - wd20(".", fs) / 2; }
    function scene(o) { in28("ac", gAt(CX, FY, 1, hlp48(it.a, it.b, o))); }
    function soap(k) { in28("cd", O.map(function (p, i) { return k === i ? "" : btn40("so" + i, X[i], Y, '<g class="swm48" style="animation-delay:-' + i * 1.1 + 's">' + soa48(p, SO48[i]) + "</g>", 142, 94); }).join("")); O.forEach(function (p, i) { ends37("so", i, go); }); }
    function ask(pre) { in28("wp", ""); in28("fx", ""); card(); scene(); soap(); S.busy = false; sayAll((pre || []).concat(["q2_" + it.id])); }
    function item() { it = R2[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("bg", str48(mv)); var pre = first && !S.told ? ["i2"] : []; S.told = 1; ask(pre); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans, gx = gap(); soap(i); SFX.plop34(); if (ok) { S.over = true; mark(!miss, rcq31(it, "fc-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      in28("fx", '<g id="ba">' + soa48(p, SO48[i]) + "</g>");
      run37(T(480), function (u) { pos40("ba", mix47(X[i], 124, es39(u)), mix47(Y, 158, u) - 70 * Math.sin(u * 3.14), mix47(1, 0.36, u)); }, function () {
        in28("fx", '<g class="pop28">' + gAt(128, 152, 1, blb48([[-14, 8, 12], [12, -10, 14], [18, 14, 10]])) + '</g><g id="ba">' + prn47(p, { fs: 36, plain: 1 }) + "</g>"); in28("cn", gAt(76, 236, 1, can48(16))); SFX.bang40(); later(function () { in28("cn", gAt(76, 236, 1, can48())); }, T(200));
        run37(T(420), function (u) { pos40("ba", mix47(128, gx, u), mix47(150, 36, es39(u)), 0.6 + 0.4 * u); }, function () { ok ? stick(p) : p === it.opts[1] ? beard(p, gx) : other(p, gx); }); });
    }
    // the pronoun sticks and the one it means comes out of the foam
    function stick(p) {
      in28("fx", ""); card(p); SFX.kick40(); SFX.chime(); var end = both47(function () { r++; if (r >= R2.length) return last(); walk(); });
      say("a2_" + it.id, end); later(function () { SFX.tug48(); later(function () { SFX.plop34(); SFX.spl34(); scene({ out: 1 }); run37(T(700), function (u) { var e = es39(u), y = -46 * Math.sin(u * 3.14); $("pr").setAttribute("transform", "translate(" + (-88 * e).toFixed(1) + " " + y.toFixed(1) + ")"); $("pa").setAttribute("transform", "translate(" + (-88 * e).toFixed(1) + " " + y.toFixed(1) + ")"); }, function () { SFX.cheer(); confetti(16); later(end, T(1300)); }); }, T(500)); }, T(700));
    }
    // he, she and they fly off the place after the verb, and the helper has a beard of foam
    function beard(p, gx) {
      SFX.boing(); var bx = CX - 58, by = FY - 76; run37(T(650), function (u) { pos40("ba", mix47(gx, bx, u), mix47(40, by, u * u) - 30 * Math.sin(u * 3.14), 1 - 0.5 * u, 300 * u); }, function () { SFX.spl34(); in28("fx", ""); scene({ beard: 1 }); say(wrong33("e2_" + it.id + "_" + p), function () { ask(); }); });
    }
    // somebody else jumps out of the foam
    function other(p, gx) {
      SFX.boing(); run37(T(600), function (u) { pos40("ba", mix47(gx, 190, u), mix47(40, 300, u * u) - 20 * Math.sin(u * 3.14), 1 - 0.3 * u, -260 * u); }, function () {
        in28("fx", gAt(190, 262, 1, '<g class="pop28">' + blb48([[-50, 0, 14], [-24, -28, 17], [18, -32, 15], [48, -4, 16]]) + "</g>")); SFX.spl34(); in28("cd", ""); var w = it.pop, s = fit48(w) * 1.06; in28("wp", '<g id="wq">' + any48(w, { arm: "up", face: "o", foam: 1 }) + "</g>" + gAt(190, 344, 1, hil48(w === "ducks" ? 230 : 180, 44)));
        run37(T(600), function (u) { pos40("wq", 190, mix47(420, w === "ducks" ? 300 : 322, es39(u)) - 26 * Math.sin(u * 3.14), s); }, function () { in28("fx", ""); say(wrong33("e2_" + it.id + "_" + p), function () { SFX.plop34(); run37(T(400), function (u) { pos40("wq", 190, 315 + 130 * u, s); }, function () { ask(); }); }); }); });
    }
    // on to the next hill of foam: the one who was pulled out is the next helper
    function walk() {
      var old = it, n = R2[r]; in28("se", ""); in28("cd", ""); SFX.run47(); var g = old.b, m0 = mv; it = n; in28("ac", '<g id="o1">' + gAt(CX - 154, FY, 1, per48(old.a, { arm: "up" })) + '</g><g id="o2">' + gAt(0, 0, 1, '<g class="stp40">' + per48(g, {}) + "</g>") + '</g><g id="o3">' + gAt(CX + (grp48(n.b) ? 96 : 78), FY - 2, 1, who48(n.b, { arm: "up", face: "o" })) + gAt(CX + (grp48(n.b) ? 100 : 90), FY + 6, 1, hil48(grp48(n.b) ? 190 : 140, 52)) + "</g>");
      run37(T(1500), function (u) { var e = es39(u); mv = m0 + 300 * e; in28("bg", str48(mv)); pos40("o1", -420 * e, 0, 1); pos40("o2", mix47(CX - 10, CX - 66, e), FY, 1); pos40("o3", 300 * (1 - e), 0, 1); }, function () { item(); });
    }
    function last() { in28("se", ""); in28("cd", ""); in28("ac", [["Grandma", 200], ["king", 276], ["queen", 352], ["farmer", 428]].map(function (q, i) { return gAt(q[1], FY, 1, '<g class="jmp45" style="animation-delay:-' + i * 0.2 + 's">' + per48(q[0], { arm: "up" }) + "</g>"); }).join("") + gAt(528, FY, 1, '<g class="jmp45">' + who48("boys", { arm: "up" }) + "</g>")); SFX.fanfare(); confetti(40); say("fin2", function () { later(done, T(600)); }); }
    pn31("<b>Which pronoun fits? Fire the cannon!</b>", "看图：谁得到帮助？点一块肥皂，把代词打到动词后面！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    item();
  }

  /* ================= game 3: Runaway Bathtub. The tub races down the street; the child steers it into one of three pillows. Who shouts decides ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [104, 300, 496], Y = 285, miss = false, V = { s: 0, sp: 1, t: 0, x: 300, k: 0.94 }, TY = 226, H = [], i, WL = null, LN = [];
    world('<g id="bg">' + sun48() + '</g><g id="ln"></g><g id="ho"></g><g id="wl"></g><g id="ki"></g><g id="tb"></g><g id="wf"></g><g id="cd"></g><g id="bb"></g><g id="fx" pointer-events="none"></g>');
    in28("ln", [0, 1, 2, 3, 4, 5].map(function (k) { return '<path id="l' + k + '" d="M-1 0 H1" vector-effect="non-scaling-stroke"' + s19("#6E628F", 5) + "/>"; }).join("")); in28("ho", [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return '<g id="h' + k + '">' + hou48(k) + "</g>"; }).join(""));
    for (i = 0; i < 8; i++) H.push(0);
    // everything on the road gets smaller and smaller behind the tub. The houses stand still, the tub races
    function street() {
      var k, d, e, L = [];
      for (k = 0; k < 6; k++) { d = 1 + ((k * 0.9 + V.s) % 5.4); e = $("l" + k); if (!e) return; e.setAttribute("transform", "translate(300 " + hi48(d).toFixed(1) + ") scale(" + (338 / d).toFixed(1) + " 1)"); }
      for (k = 0; k < 8; k++) { d = 1.02 + (((k >> 1) * 1.35 + (k % 2) * 0.6 + V.s) % 5.4); if (d < H[k]) { e = $("h" + k); e.parentNode.appendChild(e); } H[k] = d; $("h" + k).setAttribute("transform", "translate(" + (300 + (k % 2 ? 1 : -1) * 452 / d).toFixed(1) + " " + hi48(d).toFixed(1) + ") scale(" + (1 / d).toFixed(3) + ")"); }
      var w = V.sp > 0.05 ? Math.sin(V.t * 13) * 2.4 * V.sp : 0; pos40("tb", V.x, TY + Math.abs(w), V.k, w * 0.7 + (V.r || 0)); if (V.kim) pos40("ki", 66, 224 + Math.abs(Math.sin(V.t * 11)) * 2.4 * V.sp, 1.02);
    }
    // the clock of the street: runs all the time, stops when the game is paused
    (function () { var t0 = 0; run37(3600000, function (u) { var t = u * 3600, dt = Math.min(0.1, t - t0); t0 = t; V.t += dt; V.s += dt * V.sp * 1.5; street(); }); })();
    function riders(o) { o = o || {}; in28("tb", rid48(o.R || it.R, o)); }
    function mouths() { var X3 = RX48[it.R.length]; return it.id === "you" ? [[88, 138]] : it.s.map(function (w) { return [V.x + X3[it.R.indexOf(w)] * V.k, TY - 134 * V.k]; }); }
    function bubble(p) { in28("bb", bbl48g(it.v, p, it.id === "you" ? 240 : V.x, 33, mouths())); }
    function birds(k) { in28("cd", O.map(function (p, i) { return k === i ? "" : btn40("pl" + i, X[i], Y, '<g class="hwv41" style="animation-delay:-' + i * 0.6 + 's">' + fly48(p, i) + "</g>", 164, 92); }).join("")); O.forEach(function (p, i) { ends37("pl", i, go); }); }
    function kim() { V.kim = it.id === "you"; in28("ki", V.kim ? '<path d="M-34 -4 H34"' + s19("#1E2A4A", 13) + '/><path d="M-34 -4 H34"' + s19("#2FA36B", 7) + '/><circle cx="-22" cy="6" r="7" fill="#FFC93C"' + s19("#1E2A4A", 4) + '/><circle cx="22" cy="6" r="7" fill="#FFC93C"' + s19("#1E2A4A", 4) + "/>" + gAt(0, -8, 1, pnt48("Kim")) : ""); }
    function ask(pre) { V.sp = 1; V.x = 300; V.r = 0; V.k = 0.94; in28("fx", ""); in28("wf", ""); riders({ s: it.s }); kim(); bubble(); birds(); S.busy = false; sayAll((pre || []).concat(["q3_" + it.id])); }
    function item() { it = R3[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); var pre = first && !S.told ? ["i3"] : []; S.told = 1; ask(pre); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans, x2 = 300 + (i - 1) * 100; birds(i); in28("fx", '<g id="pw">' + fly48(p, i) + "</g>"); pos40("pw", X[i], Y, 1); SFX.zoom40();
      if (ok) { S.over = true; mark(!miss, rcq31(it, "rb-")); ok31("<b>" + it.vt + "</b>"); } else { miss = true; in28("bb", ""); }
      run37(T(520), function (u) { V.x = mix47(300, x2, es39(u)); V.r = (i - 1) * 9 * Math.sin(u * 3.14); if (ok) bubble(); }, function () { V.r = 0; ok ? stop(p, i, x2) : line(p, i, x2); });
    }
    // the bird lets the pillow go; it stays on the road and the tub runs into it
    function stop(p, i, x2) {
      in28("fx", '<g id="pb">' + bir48(i) + '</g><g id="pw">' + pil48(p) + "</g>"); in28("cd", "");
      run37(T(420), function (u) { pos40("pw", mix47(X[i], x2, u), mix47(Y, 246, u), mix47(1, 0.62, u)); pos40("pb", X[i] + 200 * u, Y - 58 - 260 * u, 1); }, function () {
        SFX.kick40(); SFX.boing(); in28("fx", gAt(x2, 232, 1, fea48(16))); bubble(p); riders({}); var end = both47(function () { r++; if (r >= R3.length) return last(); next(); });
        run37(T(500), function (u) { V.sp = 1 - u; V.x = x2; V.r = 5 * Math.sin(u * 16) * (1 - u); }, function () { V.sp = 0; SFX.cheer(); confetti(14); }); say("a3_" + it.id, end); later(end, T(2200)); });
    }
    // the story between: new riders, and the tub rolls again
    function next() {
      in28("bb", ""); in28("fx", ""); it = R3[r]; var x0 = V.x, id = it.id;
      if (id === "us") { // Mia and Ben run to Kim and jump into the tub
        SFX.run47(); in28("fx", '<g id="ma">' + per48("Mia", { arm: "up" }) + '</g><g id="be">' + per48("Ben", { arm: "up" }) + "</g>"); in28("tb", rid48(["Kim"], {}));
        return run37(T(1000), function (u) { V.x = mix47(x0, 300, es39(u)); pos40("ma", mix47(-40, V.x - 80, u), 262 - 50 * Math.sin(Math.max(0, u - 0.6) * 7.8), 0.94); pos40("be", mix47(640, V.x + 80, u), 262 - 50 * Math.sin(Math.max(0, u - 0.6) * 7.8), 0.94); }, roll);
      }
      if (id === "you") { // Kim and Mia climb out; Kim takes her skateboard
        SFX.run47(); in28("tb", rid48(["Ben"], {})); in28("fx", '<g id="ma">' + per48("Mia", { arm: "up" }) + '</g><g id="be">' + per48("Kim", { arm: "up" }) + "</g>"); return run37(T(1000), function (u) { V.x = mix47(x0, 300, es39(u)); pos40("ma", mix47(V.x + 60, 650, u), 262 - 40 * Math.sin(Math.min(1, u * 2) * 3.14), 0.94); pos40("be", mix47(V.x - 60, 66, u), 246 - 40 * Math.sin(Math.min(1, u * 2) * 3.14), 0.98); }, roll);
      }
      if (V.kim) return run37(T(700), function (u) { V.x = mix47(x0, 300, es39(u)); }, roll);
      roll();
    }
    function roll() { in28("fx", ""); SFX.eng40(); var x0 = V.x; riders({}); kim(); run37(T(700), function (u) { V.sp = u; V.x = mix47(x0, 300, es39(u)); }, item); }
    // the wrong pillow: the bird flies off with it, and the tub runs through a washing line
    function line(p, i, x2) {
      SFX.whoosh(); in28("cd", ""); run37(T(500), function (u) { pos40("pw", X[i] + (i - 1 || 1) * 80 * u, Y - 380 * u * u, 1); }, function () { in28("fx", ""); }); in28("wf", '<g id="wq">' + wln48() + "</g>");
      run37(T(1100), function (u) { var d = mix47(0.62, 1.74, u); pos40("wq", 300, hi48(d), 1 / d); }, function () {
        SFX.spl34(); SFX.boing(); riders({ sock: 1 }); in28("wl", '<g id="wr">' + wln48().replace(/<g transform[^]*<\/g>/, "") + "</g>"); in28("wf", ""); run37(T(900), function (u) { var d = mix47(1.74, 6, u * u); pos40("wr", 300, hi48(d), 1 / d); V.r = 9 * Math.sin(u * 22) * (1 - u); }, function () { in28("wl", ""); });
        say(wrong33("e3_" + it.id + "_" + p), function () { var x0 = V.x; run37(T(450), function (u) { V.x = mix47(x0, 300, es39(u)); }, function () { ask(); }); }); });
    }
    function last() { in28("bb", ""); in28("cd", ""); in28("fx", ""); V.kim = false; in28("ki", ""); in28("tb", rid48(["Ben"], {})); in28("fx", gAt(112, 268, 1, '<g class="jmp45">' + per48("Kim", { arm: "up" }) + "</g>") + gAt(488, 268, 1, '<g class="jmp45">' + per48("Mia", { arm: "up" }) + "</g>")); var x0 = V.x; run37(T(400), function (u) { V.x = mix47(x0, 300, u); }); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(500)); }); }
    pn31("<b>Stop the tub! Which pronoun fits?</b>", "看一看：谁在喊？点一个枕头，让浴缸撞上去！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }

  /* ================= game 4: Rescue Film. Who gets the action? The film shows what the child taps; the other way round is a funny mistake ================= */
  function playG4(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, miss = false; my17.w = my17.w || [];
    world('<g id="bg"></g><g id="ac"></g><g id="cm">' + gAt(300, 340, 0.8, "") + '</g><g id="se"></g><g id="cl"></g><g id="fx" pointer-events="none"></g>');
    function sent(p) { in28("se", gAt(300, 38, 1, (p ? '<g class="pop28">' : "<g>") + snt48(it.s, it.v, it.o, { fs: 40 }) + "</g>")); }
    function people() { return gAt(300, SY48, 1.1, prp48(it.v)) + it.S.map(function (w, i) { return btn40("pe" + i, SX48[i], SY48 - 74, gAt(0, 74, 1.22, per48(w, {})), 156, 184); }).join(""); }
    function ask(pre) { in28("fx", ""); in28("bg", std48(r)); in28("ac", people()); it.S.forEach(function (w, i) { ends37("pe", i, go); }); sent(); S.busy = false; sayAll((pre || []).concat(["q4_" + it.id, "w4"])); }
    function item() { it = R4[r]; O = it.S.map(function (w) { return w === it.b ? it.opts[0] : it.opts[1]; }); miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); var pre = first && !S.told ? ["i4"] : []; S.told = 1; ask(pre); }
    // the clapper hides the stage for a moment, then the film runs
    function clap(cb) { SFX.click(); in28("cl", '<g id="cb">' + clp48g(24) + "</g>"); run37(T(300), function (u) { pos40("cb", 300, mix47(480, 200, es39(u)), 1.9); }, function () { SFX.shut38(); in28("cb", clp48g(0)); later(function () { cb(); run37(T(260), function (u) { pos40("cb", 300, mix47(200, 520, u * u), 1.9); }, function () { in28("cl", ""); }); }, T(260)); }); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = it.S[i], ok = w === it.b; in28("se", ""); if (ok) { S.over = true; mark(!miss, rcq31(it, "rf-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      clap(function () { play48("ac", it, w, 1.12, ok ? "q4_" + it.id : "", function () { ok ? next() : cut(w); }, function () { if (ok) sent(1); }); });
    }
    function next() { r++; in28("bg", std48(r)); SFX.chime(); confetti(14); later(function () { r >= R4.length ? last() : item(); }, T(700)); }
    function cut(w) { if (my17.w.indexOf(it.id) < 0) my17.w.push(it.id); in28("fx", gAt(300, 48, 0.86, '<g class="pop28">' + star31(0, 0, 58, "#FFD84D", "#C9562E") + tt9("CUT!", 0, 11, 34, K19, 800) + "</g>")); SFX.buzz && SFX.buzz(); say(wrong33("e4_" + it.id + "_" + w), function () { ask(); }); }
    function last() { in28("se", ""); in28("ac", ["captain", "farmer", "queen", "wizard", "Mom", "Dad", "Grandma", "king"].map(function (w, i) { return gAt(66 + i * 67, 290 - (i % 2) * 22, 0.96, '<g class="bobp34" style="animation-delay:-' + i * 0.3 + 's">' + per48(w, { arm: "up" }) + "</g>"); }).join("")); SFX.fanfare(); confetti(40); say("fin4", function () { later(function () { clue31(3, function () { end48(done); }); }, T(500)); }); }
    pn31("<b>Who gets the action?</b>", "拍电影啦！听句子：谁接受动作？点一点这个人！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); sayAll(["q4_" + it.id, "w4"]); });
    window.__d = function () { return { can: can28(my, S), X: SX48, Y: SY48 - 70, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q4_" + it.id }; };
    item();
  }
  // one film: `got` gets the action. They really move: the cart rolls, the water flies, the one who hugs runs to the other first
  function play48(id, it, got, s, key, cb, show) {
    var i = it.S.indexOf(got), d = i ? -1 : 1, dir = it.v === "pulls" ? d : it.v === "pushes" ? -d : 0, end = both47(cb); // d: the doer stands on the other side of `got`
    function film() {
      in28(id, '<g id="' + id + 'f">' + flm48(it, got) + "</g>"); if (show) show(); (it.v === "splashes" ? SFX.wat48 : it.v === "hugs" ? SFX.chime : SFX.tug48)(); key ? say(key, end) : later(end, T(200)); later(function () { (it.v === "splashes" ? SFX.wat48 : it.v === "hugs" ? SFX.chime : SFX.tug48)(); }, T(900));
      run37(T(2300), function (u) { pos40(id + "f", 300 + dir * mix47(-64, 64, es39(u)), SY48, s); }, end);
    }
    if (it.v !== "hugs") return film();
    var doer = it.S[1 - i], a = i ? 0 : 1; SFX.run47(); in28(id, gAt(300 + (a ? -1 : 1) * 34 * s, SY48, s, per48(got, {})) + '<g id="' + id + 'd">' + per48(doer, a ? { L: [-46, -66], R: [-34, -52] } : { L: [34, -52], R: [46, -66] }) + "</g>");
    run37(T(800), function (u) { pos40(id + "d", mix47(SX48[1 - i] + (a ? 70 : -70), 300 + (a ? 1 : -1) * 30 * s, u), SY48 - 9 * Math.abs(Math.sin(u * 13)), s); }, film);
  }

  /* ---------- after each game: one more strange thing on the kitchen table; one tap ---------- */
  function clue31(n, cb) {
    run++; var my = run, d = 0, open = false, P5 = [[80, 0.62], [186, 0.62], [300, 0.72]], T5 = [["A dirty plate!", "一个脏盘子！点一点！", "Old party cake! Who washes the dishes?", "派对剩下的蛋糕！谁来洗碗呢？"], ["A brush!", "一把刷子！点一点！", "It makes bubbles! Strange!", "它会冒泡泡！真奇怪！"], ["A soap bottle!", "一个洗洁精瓶子！点一点！", "Empty! Who used all the soap?", "空的！谁把洗洁精全用光了？"], ["A dishwasher! Open it!", "一台洗碗机！点一点，打开它！", "So much foam! The bubbles come from here!", "好多泡沫！泡泡就是从这里来的！"]][n]; window.__d = null;
    gtitle.innerHTML = "<b>🔍 The found things</b><span>找到的东西</span>";
    function th(i, on) { return [plt48(), bru48(), btl48(on), dsw48(on ? 1 : 0, 1)][i]; }
    function old() { return [0, 1, 2].slice(0, n).map(function (i) { return gAt(P5[i][0], 230, P5[i][1], i === 2 ? btl48(1) : th(i)); }).join(""); }
    var CX = n === 0 ? 190 : n === 1 ? 260 : n === 2 ? 300 : 470, BY = n === 3 ? 292 : 230, SC = [1.4, 1.1, 1.25, 1.2][n]; world(kit48(tbl48() + '<g id="ol">' + old() + '</g><g id="tp" class="tapc"><g class="bobp34">' + gAt(CX, BY, SC, th(n)) + "</g>" + hitAt(CX, BY - 80, 210, 180) + '</g><g id="fx" pointer-events="none"></g>'));
    pn31("<b>" + T5[0] + "</b>", T5[1]); say("c" + (n + 1));
    function rise(k) { return Array.apply(null, Array(k)).map(function (_, i) { return '<g class="rsb48" style="animation-delay:-' + (i * 0.37).toFixed(2) + 's">' + gAt((i * 53) % 150 - 75, 0, 1, bbl48(9 + (i * 7) % 13).replace(/stroke-width="[84]"/g, 'stroke-width="2.4"')) + "</g>"; }).join(""); }
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || d) return; d = 1; hush(); in28("tp", '<g class="pop28">' + gAt(CX, BY, SC, th(n, 1)) + "</g>"); if (n === 1 || n === 3) { SFX.bub48(); later(SFX.bub48, T(500)); in28("fx", gAt(CX, n === 3 ? 250 : 190, 1, rise(n === 3 ? 9 : 6))); } else if (n === 2) { SFX.hic(); in28("tp", '<g id="bz">' + btl48(1) + "</g>"); run37(T(1300), function (u) { pos40("bz", CX, BY - 150 * SC / 2 * Math.sin(Math.min(1, u * 1.6) * 3.14) * 0.8, SC, 180 * Math.sin(u * 3.14)); }); } else { SFX.spl34(); SFX.chime(); }
      if (n !== 3) sparkle(CX, 150, true); panel.querySelector(".task").innerHTML = "<b>" + T5[2] + "</b><small>" + T5[3] + "</small>"; later(function () { say("c" + (n + 1) + "b", function () { open = true; if (n < 3) nx32(cb); else nextBtn(cb, "To the cinema ▶ <small>去电影院</small>", true); }); }, T(900));
    });
    window.__q = function () { return { can: my === run && !d, P: [CX, BY - 60], open: open, n: n }; };
  }

  /* ---------- the end: the cinema with the four films and the funny mistakes, then the kitchen ---------- */
  function end48(done) {
    run++; var my = run, S = { busy: false }, open = false, st = 0, F = D.G4, W = (my17.w && my17.w.length ? D.G4.filter(function (q) { return my17.w.indexOf(q.id) >= 0; }) : D.G4.slice(0, 3)); window.__q = null; gtitle.innerHTML = "<b>🎬 The cinema</b><span>电影院</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    var seat = [0, 1, 2, 3, 4, 5, 6].map(function (i) { var x = 30 + i * 90; return '<path d="M' + (x - 36) + " 334 V302 Q" + x + " 286 " + (x + 36) + ' 302 V334Z" fill="#C7302B"' + s19("#4A1010", 4) + "/>"; }).join(""), aud = [["Kim", 120], ["Mia", 210], ["Ben", 390], ["Dad", 480]].map(function (q) { return gAt(q[1], 384, 0.9, per48(q[0], {}).replace(/<ellipse[^>]*>/g, "")); }).join("");
    function cinema(h) { return R30(0, 0, 600, 330, 0, "#3A1420") + R30(84, 14, 432, 244, 4, "#FFFDF3", "#14102E", 7) + '<svg x="88" y="18" width="424" height="236" viewBox="0 12 600 318" preserveAspectRatio="none"><g id="sc">' + h + '</g></svg><path d="M0 0 H70 Q56 150 74 270 H0Z M600 0 H530 Q544 150 526 270 H600Z" fill="#C7302B"' + s19("#4A1010", 5) + "/>" + seat; }
    world('<g id="bg">' + cinema(R30(0, 0, 600, 340, 0, "#FFFDF3") + tt9("Our Rescue Film", 300, 150, 60, "#8E1F5B", 800) + tt9("▶", 300, 236, 70, "#C7302B", 800)) + '</g><g id="md"></g><g id="tp" class="tapc">' + hitAt(300, 136, 432, 244) + '</g><g id="se"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>First, the cinema! Tap the screen!</b>", "先看电影！点一点银幕！"); say("g0");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || S.busy) return; S.busy = true; st = 1; hush(); SFX.click(); rm("tp"); task("The films", "你拍的四段电影！"); roll(0, F, 0); });
    // the films, one after the other; b: the mistakes, with the sentence that says what really happens there
    function roll(i, L, b) {
      if (i >= L.length) return b ? kitchen() : blo(); var q = L[i], got = b ? q.S[1 - q.S.indexOf(q.b)] : q.b; SFX.shut38(); in28("sc", std48(b ? 0 : 4).replace(/<path d="M12 312 H200"[^]*$/, "") + '<g id="ff"></g><g id="fc"></g>');
      play48("ff", q, got, 1.12, (b ? "b4_" : "q4_") + q.id, function () { later(function () { roll(i + 1, L, b); }, T(350)); }, function () { in28("fc", gAt(300, 48, 1, snt48(b ? q.bs : q.s, q.v, b ? q.bo : q.o, { fs: 46, end: b ? "!" : "." }))); });
    }
    function blo() { st = 2; SFX.hic(); in28("sc", R30(0, 0, 600, 340, 0, "#FFE27A") + gAt(300, 120, 1, '<g class="wob39">' + tt9("Oops!", 0, 0, 96, "#C7302B", 800) + "</g>") + tt9("The funny mistakes", 300, 220, 52, "#8E1F5B", 800)); task("And now, the funny mistakes!", "再看看搞笑的拍错镜头！"); say("g1", function () { roll(0, W, 1); }); }
    function kitchen() {
      st = 3; gtitle.innerHTML = "<b>🫧 The bubbles</b><span>泡泡的秘密</span>"; SFX.bub48(); in28("bg", kit48('<g id="dw">' + gAt(452, 290, 1.24, dsw48(1, 1)) + "</g>")); in28("md", '<g id="gp">' + gAt(0, 0, 1.3, dsh48({ face: "o" })) + '</g><g id="gh">' + gAt(230, 196, 1, hil48(130, 50)) + gAt(230, 262, 1, hil48(200, 84)) + gAt(230, 330, 1, hil48(260, 90)) + "</g>"); pos40("gp", 230, 312, 1); in28("se", ""); task("Who made all the bubbles?", "是谁弄出了这么多泡泡？");
      say("g2", function () { SFX.plop34(); run37(T(900), function (u) { pos40("gh", 0, 230 * es39(u), 1); }, function () { in28("gh", ""); in28("fx", gAt(112, 304, 0.8, '<g class="pop28">' + btl48(1) + "</g>")); SFX.fanfare(); confetti(30); task("It was Grandpa!", "原来是爷爷！他洗派对的盘子，用了整整一瓶洗洁精！"); say("g3", function () { say("g4", ready); }); }); });
    }
    function ready() { st = 4; S.sw = 1; in28("tp", ""); in28("se", '<g id="tp" class="tapc"><g class="sel48">' + '<circle cx="512" cy="98" r="24" fill="#E5272B"' + s19("#5E0F0C", 6) + '/><path d="M512 86 V98" ' + s19("#fff", 6) + '/><path d="M504 91 A11 11 0 1 0 520 91" fill="none"' + s19("#fff", 4) + "/></g>" + hitAt(512, 98, 110, 110) + "</g>"); task("Help him! Press the red switch!", "帮帮他！按一下红色的开关！"); say("g5"); $("tp").addEventListener("click", function () { if (my !== run || locked() || S.sw !== 1) return; S.sw = 2; st = 5; hush(); burst(); }); }
    // one last burst: everybody floats out of the kitchen
    function burst() {
      SFX.shut38(); in28("se", ""); task("Up, up, up!", "最后一大串泡泡，把大家都带上天！"); SFX.bang40(); [0, 300, 600, 900].forEach(function (t) { later(SFX.bub48, T(t)); }); var A = [["Grandpa", 300, 98], ["Kim", 70, 112], ["Dad", 184, 190], ["queen", 530, 112], ["Ben", 416, 190]], x0 = $("fx"); in28("fx", ""); in28("md", A.map(function (q, i) { return '<g id="u' + i + '">' + sbb48(q[0], 74) + "</g>"; }).join("") + '<g id="ub">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return gAt(40 + (i * 131) % 540, 360 + (i * 71) % 240, 1, bbl48(18 + (i * 13) % 26)); }).join("") + "</g>");
      later(function () { say("g6", end); }, T(500)); var end = both47(function () { if (my !== run) return; open = true; nextBtn(function () { song48(done); }, "Sing the soul song ▶ <small>一起唱灵魂乐</small>", true); });
      run37(T(3400), function (u) { A.forEach(function (q, i) { var v = Math.max(0, Math.min(1, u * 1.5 - i * 0.1)); pos40("u" + i, mix47(i ? 440 : 230, q[1], Math.min(1, v * 2)), mix47(i ? 250 : 236, q[2], es39(v)), i ? 0.3 + 0.55 * Math.min(1, v * 2) : 0.95); }); pos40("ub", 0, -760 * es39(u), 1); }, end);
    }
    window.__p = function () { return { can: my === run && !open && (!S.busy && st === 0 || S.sw === 1), open: open, X: [st === 4 ? 512 : 300], Y: [st === 4 ? 98 : 136], O: ["go"], w: "go", st: st, n: st }; };
  }
  // somebody in a bubble, ready to sing
  function sbb48(w, r, o) { var g = w === "Grandpa"; return bbl48(r, gAt(0, r * 0.76, r / 74 * (g ? 0.86 : 0.92), g ? dsh48(o && o.L ? o : { L: [-34, -92], R: [34, -92] }) : any48(w, o || { arm: "up" }))); }
