  // the beep of the shared sounds (if/walkie.js): f, start, length, kind, loudness
  function bz(f, at, len, type, vol) { var c = ac(), o, g, t; if (!c) return; t = c.currentTime + (at || 0); o = c.createOscillator(); g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.008, vol || 0.1, len || 0.1); o.start(t); o.stop(t + (len || 0.1) + 0.05); }
  SFX.fall47 = function () { for (var i = 0; i < 9; i++) beepX(900 - i * 85, i * 0.07, 0.08, "triangle"); };
  function both47(f) { var n = 0; return function () { if (++n === 2) f(); }; }
  function mix47(a, b, u) { return a + (b - a) * u; }

  function rcq50(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.ro.slice()), it.ra, it.vt); }
  function key50(w) { return w.toLowerCase().replace(" ", ""); }
  function sen50(it, fs, x, y, end) { return function (w) { return gAt(x, y, 1, (w ? '<g class="pop28">' : "<g>") + snt50(w || "Everything", it.r, { fs: fs, end: end || "!", hide: w ? 0 : 1, gap: 4 }) + "</g>"); }; }
  // the marks of the mistakes on the cake; a game that was not played gives the full set
  function mrk50() { var m = my17.m || {}; return { boot: my17.p2 ? m.boot : 1, dent: m.dent, tilt: my17.p2 || my17.p3 ? m.tilt : 1, nose: my17.p3 ? m.nose : my17.p4 ? 1 : 0 }; }
  function go50(n) { my17["p" + n] = 1; if (!my17.m) my17.m = {}; }

  /* ================= game 1: Night Train. The train rolls by; the child taps the carriage that fits the sentence, and it brings something for the cake ================= */
  function playG1(r, done, first) {
    run++; go50(1); var my = run, S = { busy: true }, it, O, Q, X = [0, 0, 0, 0, 0], RY = 238, P = 248, off = -130, miss = false, got = R1.slice(0, r).map(function (q) { return q.g; }), lt = 0;
    world('<g id="bg">' + ngt50() + '</g><g id="tr"></g><g id="se"></g><g id="ba"></g><g id="fx" pointer-events="none"></g>');
    function basket() { in28("ba", gAt(98, 322, 0.8, bsk50(got))); }
    function put(i) { var e = $("tr" + i); if (e) e.setAttribute("transform", "translate(" + X[i].toFixed(1) + " " + RY + ")"); }
    function lay() { for (var i = 0; i < 5; i++) { var x = off - P * i, L = P * 5; while (x > 740) x -= L; X[i] = x; put(i); } }
    // f: another state for all carriages, sl: the engine sleeps
    function train(f, sl) { in28("tr", '<g id="tr0">' + eng50(sl) + "</g>" + Q.map(function (q, i) { return '<g id="tr' + (i + 1) + '">' + btn37g("ca" + i, '<g id="cr' + i + '">' + car50(q, f) + "</g>" + hitAt(0, -78, 246, 156)) + "</g>"; }).join("")); for (var i = 0; i < 5; i++) put(i); Q.forEach(function (q, i) { ends37("ca", i, go); }); }
    function roll(t) { if (my !== run) return; if (!paused && lt && S.roll) { off += Math.min(60, t - lt) * (FAST ? 0.5 : 0.105); if (off > P * 5 + 740) off -= P * 5; lay(); } lt = t; window.requestAnimationFrame(roll); }
    function sent() { in28("se", gAt(300, 36, 1, snt50(it.p, it.v, { fs: 36 }))); }
    function ask(pre) { train(); S.roll = true; S.busy = false; SFX.chu50(); sayAll((pre || []).concat(["q1_" + it.id])); }
    function item() {
      it = R1[r]; O = shuffle(it.opts.slice()); if (O[0] === it.ans) O.push(O.shift()); var W = shuffle(PS50.slice()), C = shuffle([0, 1, 2, 3]); Q = O.map(function (k, i) { return { k: k, W: W.slice(i * 4, i * 4 + 4), i: Math.floor(Math.random() * 4), c: C[i], v: it.v }; });
      miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); basket(); sent(); off = -40; train(); lay(); SFX.whi50(); var pre = first && !S.told ? ["i1"] : []; S.told = 1; ask(pre);
    }
    // the train brakes, the carriage stands in the middle
    function brake(i, cb) { S.roll = false; var Z = X.slice(), d = 300 - X[i + 1]; run37(T(500), function (u) { X.forEach(function (x, k) { X[k] = Z[k] + d * es39(u); put(k); }); }, cb); off += d; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var k = O[i], ok = k === it.ans; SFX.click();
      if (ok) { S.over = true; mark(!miss, rcq50(it, "nt-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      brake(i, function () { if (!ok) return wrong(i, k); it.v === "sings" ? SFX.lala50() : SFX.sno50(); sparkle(300, 90, true); var end = both47(function () { bring(i); }); say("q1_" + it.id, end); later(end, T(1700)); });
    }
    // sleeping people wake up and throw their pillows; loud people yawn, and the whole train falls asleep
    function wrong(i, k) {
      var pil = it.v === "sings" ? k === "zero" || k === "blind" : k === "three" || k === "blind", W = [-81, -27, 27, 81], n = k === "blind" ? [Q[i].i] : [0, 1, 2, 3], tell = function () { train(); in28("fx", ""); say(wrong33("e1_" + it.id + "_" + k), function () { in28("fx", ""); SFX.whi50(); ask(); }); };
      if (pil) { var h = car50(Q[i], k === "blind" ? "" : "awake"); if (k === "blind") h = h.replace(win50(W[n[0]], Q[i].W[n[0]], "blind", CL50[Q[i].c][1]), win50(W[n[0]], Q[i].W[n[0]], "awake", CL50[Q[i].c][1])); in28("cr" + i, h); SFX.boing(); in28("fx", n.map(function (j) { return '<g id="pl' + j + '">' + plw50() + "</g>"; }).join("")); var G = [[110, 96], [240, 206], [370, 96], [500, 206]]; if (n.length < 2) G[n[0]] = [300, 150];
        return run37(T(750), function (u) { n.forEach(function (j) { pos40("pl" + j, mix47(300 + W[j], G[j][0], u), mix47(RY - 78, G[j][1], u) - 60 * Math.sin(u * 3.14), mix47(0.4, 2.1, u), 300 * u); }); }, function () { SFX.kick40(); in28("fx", n.map(function (j) { return fth50(G[j][0], G[j][1]) + gAt(G[j][0], G[j][1], 2.1, plw50()); }).join("")); later(function () { in28("fx", n.map(function (j) { return fth50(G[j][0], G[j][1] + 20); }).join("")); }, T(900)); later(tell, T(1500)); }); }
      SFX.yawn34(); in28("cr" + i, car50(Q[i], "yawn")); later(function () { SFX.yawn34(); train("yawn", 1); run37(T(700), function (u) { [0, 1, 2, 3, 4].forEach(function (j) { var e = $("tr" + j); if (e) e.setAttribute("transform", "translate(" + X[j].toFixed(1) + " " + RY + ") scale(1 " + (1 - 0.07 * Math.sin(u * 3.14)).toFixed(3) + ")"); }); }, function () { later(tell, T(600)); }); }, T(800));
    }
    // uncoupled: the others roll away, the roof opens, and the thing hops into the basket
    function bring(i) {
      var Z = X.slice(), q = it; SFX.clang ? SFX.clang() : SFX.kick40(); SFX.chu50();
      run37(T(900), function (u) { X.forEach(function (x, k) { if (k !== i + 1) { X[k] = Z[k] + (Z[k] < 300 ? -900 : 900) * u * u; put(k); } }); }, function () {
        SFX.pop39(); in28("fx", '<g id="gd">' + gds50(q.g) + "</g>"); run37(T(850), function (u) { pos40("gd", mix47(300, 104, u), mix47(96, 268, u) - 70 * Math.sin(u * 3.14), 0.84, 0); }, function () { in28("fx", ""); SFX.plop34(); got.push(q.g); basket(); SFX.chime(); confetti(10);
          SFX.chu50(); run37(T(800), function (u) { X[i + 1] = 300 + 560 * u * u; put(i + 1); }, function () { r++; if (r >= R1.length) return last(); item(); }); }); });
    }
    function last() { in28("tr", ""); in28("se", ""); in28("ba", '<g class="bobp34">' + gAt(300, 316, 1.7, bsk50(got)) + "</g>"); SFX.fanfare(); confetti(40); say("fin1", function () { later(done, T(500)); }); }
    pn31("<b>We need an egg, milk, flour, and sugar for a new cake! They are on the train. Listen, and tap the right carriage!</b>", "做新蛋糕要用的东西都在火车上。听句子，看看哪节车厢和句子说的一样，就点哪节，它会把东西送进篮子。<br>窗帘拉下来的车厢看不见里面，要用耳朵听！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: X.slice(1), Y: 165, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item(); window.requestAnimationFrame(roll);
  }

  /* ================= game 2: Robot Chef. The card shows the goal; the robot does exactly what the word says ================= */
  function playG2(r, done, first) {
    run++; go50(2); var my = run, S = { busy: true }, it, O, H = {}, X = [105, 300, 495], Y = 293, TY = 240, BX = 300, UX = 398, miss = false, OX = 517, OY = 258, NX = [];
    world('<g id="bg">' + kit50() + '</g><g id="ov"></g><g id="rb"></g><g id="tb">' + tbl50() + '</g><g id="bw"></g><g id="th"></g><g id="ar"></g><g id="cd"></g><g id="se"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>');
    function rob(e) { S.e = e || ""; in28("rb", rbt50({ e: S.e })); }
    function arms(L, R) { H = { L: L || [238, 208], R: R || [362, 208] }; in28("ar", rar50(H)); }
    function bowl(lid) { in28("bw", it.id === "bowl" || it.id === "boots" ? '<g id="bb">' + gAt(BX, TY + 8, 1, bwl50(it.id === "boots" || S.fill ? "#F7D9A0" : "", lid)) + "</g>" : ""); }
    function oven(o) { in28("ov", gAt(OX, OY, 1, ovn50(o))); }
    function tk(k) { return k === "tin" ? "" : k === "egg" ? 1.3 : k === "boot" ? 1.05 : 1.02; }
    // the middle of thing i, and its top for the hand
    function thing(k, i) { return k === "tin" ? gAt(0, 22, 1, tin50(i)) : k === "bdl" ? gAt(0, 22, 1, bdl49()) : gAt(0, 0, tk(k), thg50(k)); }
    function hy(k) { return k === "tin" ? 40 : k === "bdl" ? 48 : 56 * tk(k) * 0.5; }
    function yy(k) { return k === "tin" ? TY - 14 : k === "bdl" ? TY - 14 : TY + 6 - 26 * tk(k); }
    function things() { NX = it.T.length === 4 ? [42, 94, 146, 196] : it.T.length ? (it.T[0] === "tin" ? [50, 134, 202] : [46, 108, 170]) : []; in28("th", it.T.map(function (k, i) { return '<g id="t' + i + '">' + thing(k, i) + "</g>"; }).join("") + (it.id === "bag" ? '<g id="fb"></g>' : '<g id="tu">' + thing("bdl") + "</g>")); it.T.forEach(function (k, i) { pos40("t" + i, NX[i], yy(k)); }); pos40("tu", UX, yy("bdl")); if (it.id === "bag") { S.bag = 1; S.bk2 = (S.bk2 || 0) + 1; bag(S.bk2); } }
    function bag(k) { if (my !== run || !S.bag || k !== S.bk2) return; S.bt = (S.bt || 0) + 1; in28("fb", fbg50(-34 + 15 * Math.sin(S.bt * 0.5))); pos40("fb", 112 + 2 * Math.sin(S.bt * 1.1), TY + 6, 1.24, 3 * Math.sin(S.bt * 0.8)); later(function () { bag(k); }, 70); }
    function sent(w) { in28("se", gAt(198, 34, 1, (w ? '<g class="pop28">' : "<g>") + snt50(w || "Everything", it.r, { fs: 24.5, hide: w ? 0 : 1, gap: 4.4 }) + "</g>")); }
    function keys(k) { in28("bs", O.map(function (p, i) { return btn40("wb" + i, X[i], Y, wbt50(p, k === i, 176), 184, 78); }).join("")); O.forEach(function (p, i) { ends37("wb", i, go); }); }
    function ask(q) { S.fill = 0; S.bag = 0; in28("fx", ""); rob(); arms(); bowl(); oven({ open: it.id === "oven" }); things(); sent(); in28("cd", gAt(497, 50, 1, gol50(it.id))); keys(); S.busy = false; sayAll((q || []).concat(["q2_" + it.id])); }
    function item() { it = R2[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); var q = first && !S.told ? ["i2"] : []; S.told = 1; ask(q); }
    // the hand goes to thing #id, takes it, brings it to P and lets it go
    function carry(id, k, x, y, P, hand, cb) {
      var h0 = H[hand].slice(), hh = hy(k), o = function (p) { var a = { L: H.L, R: H.R }; a[hand] = p; arms(a.L, a.R); };
      run37(T(280), function (u) { o([mix47(h0[0], x, u), mix47(h0[1], y - hh, u)]); }, function () { SFX.click(); run37(T(520), function (u) { var a = mix47(x, P[0], u), b = mix47(y, P[1], u) - 56 * Math.sin(u * 3.14); pos40(id, a, b); o([a, b - hh]); }, function () { SFX.plop34(); var e = $(id); if (e) e.style.display = "none"; cb(); }); });
    }
    function all(P, cb, each2) { var i = 0; (function one() { if (i >= it.T.length) { arms(); return cb(); } carry("t" + i, it.T[i], NX[i], yy(it.T[i]), P, P[0] > 400 ? "R" : "L", function () { i++; if (each2) each2(i); one(); }); })(); }
    function bundle(P, cb) { rob("shut"); carry("tu", "bdl", UX, yy("bdl"), P, "R", function () { arms(); cb(); }); }
    function shake(id, cb) { run37(T(700), function (u) { var e = $(id); if (e) e.setAttribute("transform", "translate(" + (5 * Math.sin(u * 40) * (1 - u)).toFixed(1) + " 0)"); }, cb); }
    // the explanation talks about the bag: the child sees it again while the voice reads
    function tell(p) { if (it.id === "bag") return later(function () { in28("fx", ""); rob(); arms(); things(); tell2(p); }, T(900)); tell2(p); }
    function tell2(p) { say(wrong33("e2_" + it.id + "_" + key50(p)), function () { SFX.whoosh(); ask(); }); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans, f; keys(i); SFX.pop39(); sent(p);
      if (ok) { S.over = true; mark(!miss, rcq50(it, "rc-")); ok31("<b>" + it.vt + "</b>"); var end = both47(next); say("a2_" + it.id, end); f = function () { SFX.cheer(); confetti(14); later(end, T(900)); }; return RIGHT[it.id](f); }
      miss = true; WRONG[it.id][p](function () { tell(p); });
    }
    var RIGHT = {
      bowl: function (f) { all([BX, TY - 34], function () { S.fill = 1; bowl(); f(); }); },
      // a lid on the bowl: the boots hop, and bounce off
      boots: function (f) { bowl(1); SFX.clang ? SFX.clang() : SFX.kick40(); var i = 0; (function one() { if (i > 2) return f(); var x = NX[i], y = yy("boot"), k = i; SFX.boing(); run37(T(620), function (u) { var a = u < 0.5 ? u * 2 : 2 - u * 2; pos40("t" + k, mix47(x, 238, a), mix47(y, TY - 78, a) - 26 * Math.sin(u * 6.28 > 3.14 ? 0 : u * 6.28), 1, 340 * u); if (u > 0.5 && S.bk !== k) { S.bk = k; SFX.kick40(); } }, function () { pos40("t" + k, x, y); i++; one(); }); })(); },
      bag: function (f) { S.bag = 0; arms([112, 128]); SFX.wnd50(); in28("fx", flr50(112, 150) + '<g id="bd">' + brd50() + "</g>"); in28("fb", fbg50()); pos40("fb", 112, TY + 6, 1.24); run37(T(2100), function (u) { var x = u < 0.8 ? mix47(112, 420, u / 0.8) : mix47(420, 440, (u - 0.8) / 0.2), y = 160 - 60 * Math.sin(u * 9.4) - 10 * u; pos40("bd", x, Math.max(136, y), 1, 10 * Math.sin(u * 30)); if (u > 0.25 && !S.fl) { S.fl = 1; SFX.wnd50(); } }, function () { S.fl = 0; f(); }); },
      oven: function (f) { oven({ open: 1 }); all([OX, OY - 50], function () { oven({ n: 3 }); SFX.shut38(); f(); }, function (n) { oven({ open: 1, n: n }); }); }
    };
    function still(cb) { rob("o"); arms([250, 226], [350, 226]); later(function () { SFX.bang40(); oven({ fire: 1, smoke: 1 }); later(cb, T(1100)); }, T(700)); }
    var WRONG = {
      bowl: { Nothing: still, Something: function (cb) { bundle([BX, TY - 34], function () { SFX.boom19(); in28("fx", gAt(BX, 170, 1.1, '<g class="pop28">' + star31(0, 0, 60, "#8C5BD9", "#46258F") + tt9("?", 0, 18, 54, "#FFE98A", 800) + "</g>")); rob("o"); shake("bb", cb); }); } },
      boots: { Everything: function (cb) { my17.m.boot = 1; rob("o"); arms([246, 150], [354, 150]); in28("fx", '<g id="lm">' + thing("lamp") + "</g>"); SFX.whoosh(); var L = it.T.map(function (k, i) { return ["t" + i, NX[i], yy(k)]; }).concat([["lm", 430, 150]]); run37(T(900), function (u) { L.forEach(function (q, i) { var v = Math.max(0, Math.min(1, u * 1.6 - i * 0.18)), e; pos40(q[0], mix47(q[1], BX, v), mix47(q[2], TY - 40, v) - 90 * Math.sin(v * 3.14), 1, 360 * v); if (v >= 1 && (e = $(q[0])) && e.style.display !== "none") { e.style.display = "none"; SFX.spl34(); } }); }, function () { L.forEach(function (q) { var e = $(q[0]); if (e) e.style.display = "none"; }); in28("fx", '<g transform="translate(268 184) rotate(-24)">' + thg50("boot") + "</g>" + gAt(326, 200, 0.8, lmp50())); shake("bb", cb); }); },
        Something: function (cb) { my17.m.dent = 1; bundle([BX, TY - 34], function () { SFX.spl34(); in28("fx", [[-60, -20], [-30, -52], [26, -56], [62, -24], [0, -80]].map(function (q) { return '<circle cx="' + (BX + q[0]) + '" cy="' + (TY - 40 + q[1]) + '" r="9" fill="#F7D9A0"' + s19("#8A5A34", 3) + "/>"; }).join("")); rob("o"); shake("bb", cb); }); } },
      bag: { Nothing: function (cb) { S.bag = 0; var h = '<g id="fb2">' + fbg50(-30) + "</g>"; in28("fb", ""); in28("fx", h); SFX.whoosh(); run37(T(700), function (u) { pos40("fb2", mix47(112, 214, u), mix47(TY + 6, 96, u), 1, 150 * u); arms([mix47(112, 214, u), mix47(170, 130, u)]); }, function () { SFX.spl34(); rob("flour"); in28("fx", h + flr50(284, 116, 0.8) + flr50(330, 200, 0.9)); pos40("fb2", 214, 96, 1, 150); later(function () { in28("fx", h + flr50(300, 236, 1.1)); pos40("fb2", 214, 96, 1, 150); cb(); }, T(900)); }); },
        Everything: function (cb) { S.bag = 0; var L = ["lamp", "boot", "ball", "book", "cup"]; rob("o"); arms([200, 170], [330, 160]); in28("fx", L.map(function (k, i) { return '<g id="f' + i + '">' + gAt(0, 0, 0.95, thg50(k)) + "</g>"; }).join("")); SFX.whoosh(); run37(T(1200), function (u) { L.forEach(function (k, i) { var v = Math.max(0, Math.min(1, u * 1.9 - i * 0.2)), e; pos40("f" + i, mix47([330, 420, 380, 250, 430][i], 112, v), mix47([110, 150, 210, 100, 100][i], 150, v) - 40 * Math.sin(v * 3.14), 1, 240 * v); if (v >= 1 && (e = $("f" + i))) e.style.display = "none"; }); pos40("fb", 112, TY + 6, 1.24 + 0.36 * u); }, function () { SFX.bang40(); in28("fb", ""); in28("fx", flr50(112, 190, 1.7) + L.map(function (k, i) { return gAt([30, 84, 150, 206, 118][i], [130, 200, 126, 190, 96][i], 0.95, thg50(k)); }).join("")); later(cb, T(700)); }); } },
      oven: { Nothing: still, Something: function (cb) { my17.m.tilt = 1; bundle([OX, OY - 50], function () { SFX.shut38(); oven({ fire: 1 }); later(function () { SFX.bang40(); rob("o"); oven({ open: 1, smoke: 1 }); in28("fx", gAt(OX, 170, 1.1, '<g class="pop28">' + star31(0, 0, 58, "#8C5BD9", "#46258F") + tt9("?", 0, 18, 54, "#FFE98A", 800) + "</g>")); later(cb, T(600)); }, T(700)); }); } }
    };
    function next() { r++; if (r >= R2.length) return last(); SFX.whoosh(); item(); }
    function last() { it = R2[3]; ["se", "bs", "cd", "th", "bw"].forEach(function (k) { in28(k, ""); }); in28("ov", gAt(OX, OY, 1.1, '<g class="bp39">' + ovn50({ n: 3 }) + "</g>")); rob(); arms([210, 130], [390, 130]); SFX.fanfare(); confetti(40); say("fin2", function () { later(done, T(500)); }); }
    pn31("<b>The robot bakes the cake! Look at the card, and tap the word. The robot does it!</b>", "材料齐了，机器人要做蛋糕！看看卡片上画了什么，点一个词，让句子和卡片一样，机器人就照着句子做。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    item();
  }

  /* ================= game 3: Fog Bridge. Nobody can see anything: the tower calls, the child drives ================= */
  function playG3(r, done, first) {
    run++; go50(3); var my = run, S = { busy: true }, it, O = ["GO", "HORN", "CRANE"], X = [104, 300, 496], Y = 294, hot = -1, DY = 232, TX = 104, FX = 372, WP = { one: ["king"], all: ["king", "wizard", "farmer"] }, TW = { one: "captain", thing: "Mom", all: "queen", free: "girl" }, miss = false;
    world('<g id="bg"></g><g id="cr"></g><g id="pe"></g><g id="tk"></g><g id="fg"></g><g id="cf"></g><g id="tw"></g><g id="se"></g><g id="db">' + dsh50() + '</g><g id="bs"></g><g id="fx" pointer-events="none"></g>');
    function truck(x, o) { o = o || {}; o.ch = r > 1 || !!S.ch; in28("tk", '<g id="tg">' + trk50(o) + "</g>"); pos40("tg", x, DY); S.x = x; }
    function drive(a, b, ms, cb) { SFX.chu50(); run37(ms, function (u) { S.x = mix47(a, b, u); pos40("tg", S.x, DY - 1.5 * Math.abs(Math.sin(u * 22))); }, cb); }
    function fog(k) { in28("fg", k >= 1 ? "" : '<g id="fo">' + fog50() + "</g>"); if (k < 1) pos40("fo", FX, 158 - 330 * k, 1); }
    function lift(ms, cb) { SFX.whoosh(); run37(ms, function (u) { var e = $("fo"); if (e) pos40("fo", FX, 158 - 330 * u * u, 1); }, function () { fog(1); if (cb) cb(); }); }
    function px(i) { return it.id === "one" ? FX : FX - 66 + i * 66; }
    // m: "way" on the road, "side" at the railing, "cream"
    function people(m) { var L = WP[it.id]; if (!L) return in28("pe", it.id === "thing" && m !== "none" ? gAt(FX, DY - 20, 1.2, chr50()) : ""); in28("pe", m === "none" ? "" : L.map(function (w, i) { var d = it.id === "all" && m !== "cream"; return gAt(px(i), m === "side" ? 224 : DY, m === "side" ? 0.88 : 1, '<g class="' + (d ? "bha50" + (i % 2 ? " b" : "") : "") + '">' + (m === "cream" ? cre50(w, { arm: "up", face: "o" }) : per48(w, { arm: "up", face: m === "way" ? "o" : "" })) + "</g>"); }).join("")); }
    // everybody walks out of the lane to the front edge of the bridge and waves; the truck passes behind them
    function aside(cb) {
      var L = WP[it.id], n = L.length < 2 ? 84 : 34; SFX.boing(); in28("pe", ""); in28("cf", L.map(function (w, i) { return '<g id="as' + i + '">' + per48(w, { arm: "up" }) + "</g>"; }).join(""));
      run37(T(800), function (u) { L.forEach(function (w, i) { pos40("as" + i, px(i) + n * u, DY + 11 * u - 5 * Math.abs(Math.sin(u * 9.4)), 1 + 0.08 * u); }); }, cb);
    }
    function crane(t, y, h) { in28("cr", crn50(t, y, h)); }
    function sent() {
      var h = it.id === "free" ? gAt(268, 24, 1, snt50("No one", it.r, { fs: 25 })) + gAt(268, 70, 1, snt50("Nothing", it.r, { fs: 25 })) : gAt(272, 30, 1, snt50(it.w, it.r, { fs: 28 }));
      in28("se", '<path d="M' + (it.id === "free" ? "380 30 L536 138 L380 84Z" : "420 20 L534 138 L380 40Z") + '" fill="#fff"' + s19("#5B6B86", 5) + "/>" + h);
    }
    function keys(k) { in28("bs", O.map(function (p, i) { return btn40("dv" + i, X[i], Y, '<g' + (hot === i ? ' class="wav56"' : "") + ">" + dbt50(p, k === i || hot === i) + "</g>", 176, 78); }).join("")); O.forEach(function (p, i) { ends37("dv", i, go); }); }
    function task() { pn31("<b>The truck must cross the bridge! What does the driver do?</b>", "雾太大，司机看不见路。听瞭望塔说桥上有什么，再替司机选一个按钮：<br>有人（people）：按 HORN，请他们让开<br>有东西（things）：用 CRANE 吊走<br>桥是空的（empty）：按 GO 开过去", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); }); }
    // the story first: where the truck goes, who can see, and what each button is for. A tap on the picture skips it
    function story() {
      pn31("<b>The cake truck goes to the party. So much fog!</b>", "蛋糕车要过桥去派对，可是雾太大，司机什么也看不见！瞭望塔上的人看得见，会告诉司机桥上有什么：<br>有人（people）：按 HORN，请他们让开<br>有东西（things）：用 CRANE 吊走<br>桥是空的（empty）：按 GO 开过去", "");
      in28("bg", brg50()); in28("fx", ""); in28("cf", ""); in28("se", ""); people("none"); crane(FX, 98); truck(TX); fog(0); in28("tw", twr50("queen")); keys();
      var on = 1, sv = $("sv"), go2 = function () { if (!on) return; on = 0; sv.removeEventListener("click", skip); if (my !== run) return; hush(); task(); ask(); }, skip = function () { if (!paused) go2(); };
      /* the times (ms) of People, thing, empty in i3.mp3 */ [[10432, 1, per48("king", { arm: "up" })], [14554, 2, gAt(0, -18, 1.3, chr50())], [17902, 0, '<path d="M-66 -24 H66"' + s19("#8A4B2E", 16) + '/><path d="M-66 -52 H66 M-54 -52 V-30 M0 -52 V-30 M54 -52 V-30"' + s19("#8A2A1C", 6) + "/>"]].forEach(function (q) { later(function () { if (!on) return; hot = q[1]; keys(); hot = -1; SFX.pop39(); in28("cf", gAt(FX, 232, 1, '<g class="pop28">' + R30(-92, -132, 184, 142, 18, "#fff", "#5B6B86", 5) + q[2] + "</g>")); }, T(q[0])); });
      say("i3", function () { later(go2, T(700)); }); later(function () { sv.addEventListener("click", skip); }, T(600));
    }
    function ask(q) { in28("bg", brg50()); in28("fx", ""); in28("cf", ""); people("none"); crane(FX, 98); truck(TX); fog(0); in28("tw", twr50(TW[it.id])); sent(); keys(); S.busy = false; sayAll((q || []).concat(["q3_" + it.id])); }
    function item() { it = R3[r]; miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); hot = -1; if (first && !S.told) { S.told = 1; S.busy = true; story(); } else { S.told = 1; ask(); } drive(-120, TX, T(700)); }
    function toot() { SFX.toot50(); in28("fx", wav50(TX + 96, DY - 42)); }
    function star(x, y, t) { return gAt(x, y, 1, '<g class="pop28">' + star31(0, 0, 40, "#FFD84D", "#C9562E") + tt9(t, 0, 7, 19, K19, 800) + "</g>"); }
    function tell(p) { say(wrong33("e3_" + it.id + "_" + p), function () { SFX.whoosh(); hot = O.indexOf(it.ans); ask(); }); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); hot = -1; var p = O[i], ok = p === it.ans; keys(i); SFX.pop39();
      if (ok) { S.over = true; mark(!miss, rcq50(it, "fb-")); ok31("<b>" + it.why + "</b><br><small>" + it.whz + "</small>"); var end = both47(next); say("w3_" + it.id, end); return right(end); }
      miss = true; ({ GO: bump, HORN: horn, CRANE: hook })[p](p);
    }
    function pass(end) { SFX.cheer(); confetti(14); drive(TX, 760, T(1700), end); }
    function right(end) {
      if (it.ans === "HORN") { toot(); people("way"); return lift(T(900), function () { in28("fx", ""); aside(function () { later(function () { pass(end); }, T(300)); }); }); }
      if (it.ans === "GO") { in28("bg", brg50(1)); return lift(T(900), function () { SFX.chime(); pass(end); }); }
      // the hook goes down into the fog and comes up with a big cherry: right for the top of the cake
      var CH = gAt(0, 41, 1.2, chr50()), k = mrk50().tilt, x1 = TX - 36 + (k ? 9 : 0), y1 = DY - 38 - 0.46 * 172; SFX.zip49 ? SFX.zip49() : 0;
      run37(T(700), function (u) { crane(FX, mix47(98, DY - 60, u)); }, function () { people("none"); lift(T(1000)); run37(T(800), function (u) { crane(FX, mix47(DY - 60, 98, u), CH); }, function () { run37(T(1000), function (u) { crane(mix47(FX, x1, es39(u)), 98, gAt(0, 0, mix47(1, 0.5, u), CH)); }, function () { run37(T(300), function (u) { crane(x1, mix47(98, y1 - 20, u), gAt(0, 0, 0.5, CH)); }, function () { S.ch = 1; SFX.plop34(); SFX.chime(); truck(TX); crane(x1, 96); sparkle(x1, y1, true); later(function () { pass(end); }, T(500)); }); }); }); });
    }
    // straight into the fog: bump
    function bump(p) {
      drive(TX, 236, T(700), function () { SFX.kick40(); SFX.boing(); it.id === "thing" ? my17.m.tilt = 1 : my17.m.nose = 1; truck(222, { nose: it.id === "thing" }); people(it.id === "thing" ? "" : "cream"); fog(1); in28("fx", star(it.id === "all" ? 286 : 312, 186, "Bump!") + blo50(330, 130, 1) + blo50(290, 110, 0.8)); run37(T(500), function (u) { pos40("tg", 222 - 14 * Math.sin(u * 3.14), DY - 10 * Math.sin(u * 3.14), 1, -5 * Math.sin(u * 3.14)); }, function () { tell(p); }); });
    }
    function horn(p) {
      if (it.id === "free") { SFX.ech50(); in28("fx", wav50(TX + 96, DY - 42)); my17.m.dent = 1; return run37(T(2200), function (u) { pos40("tg", TX + 3 * Math.sin(u * 60) * (1 - u), DY, 1, 1.5 * Math.sin(u * 44) * (1 - u)); }, function () { in28("fx", gAt(FX, 150, 1, '<g class="pop28">' + tt9("... toot ...", 0, 0, 34, "#5B6B86", 800) + "</g>")); truck(TX); later(function () { tell(p); }, T(500)); }); }
      // a thing cannot hear: silence, bump, cream on the nose of the driver
      toot(); later(function () { in28("fx", ""); lift(T(700), function () { later(function () { drive(TX, 240, T(700), function () { SFX.kick40(); SFX.spl34(); truck(232, { nose: 1 }); in28("fx", star(312, 186, "Bump!")); later(function () { tell(p); }, T(500)); }); }, T(700)); }); people(""); }, T(700));
    }
    function hook(p) {
      SFX.zip49 ? SFX.zip49() : 0; run37(T(700), function (u) { crane(FX, mix47(98, 168, u)); }, function () {
        if (it.id === "free") return run37(T(600), function (u) { crane(FX, mix47(168, 98, u)); }, function () { // an empty hook: it takes the truck
          SFX.boing(); run37(T(900), function (u) { crane(mix47(FX, TX + 40, es39(u)), 98); }, function () { my17.m.tilt = 1; run37(T(400), function (u) { crane(TX + 40, mix47(98, DY - 74, u)); }, function () { SFX.clang ? SFX.clang() : 0; truck(TX, { nose: 1 }); in28("cf", '<g id="hk"></g>'); run37(T(800), function (u) { var y = 46 * u; pos40("tg", TX, DY - y); crane(TX + 40, DY - 74 - y); }, function () { tell(p); }); }); }); });
        var L = WP[it.id], h = L.length < 2 ? gAt(0, 0, 0.84, hng50(L[0])) : '<path d="M-94 9 H94"' + s19("#24103F", 9) + '/><path d="M-94 9 H94"' + s19("#8794AD", 4) + "/>" + L.map(function (w, i) { return gAt(-62 + i * 62, 26, 0.8, hng50(w)); }).join(""); people("none"); lift(T(800)); SFX.boing(); run37(T(800), function (u) { crane(FX, mix47(168, L.length < 2 ? 142 : 122, u), h); }, function () { tell(p); }); });
    }
    function next() { r++; if (r >= R3.length) return last(); item(); }
    function last() { it = R3[3]; ["se", "bs", "fg", "cr", "tw", "db"].forEach(function (k) { in28(k, ""); }); in28("bg", brg50(1) + '<path d="M150 200 A150 150 0 0 1 450 200" fill="none"' + s19("#E5533D", 12) + '/><path d="M162 200 A138 138 0 0 1 438 200" fill="none"' + s19("#FFD84D", 12) + '/><path d="M174 200 A126 126 0 0 1 426 200" fill="none"' + s19("#4FA3F0", 12) + "/>"); S.ch = 1; r = 4; truck(-140); SFX.fanfare(); confetti(40); drive(-140, 300, T(1500), function () { in28("tk", gAt(300, DY, 1.6, trk50({ ch: 1 }))); }); say("fin3", function () { later(done, T(700)); }); }
    if (!first) task();
    window.__c = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }

  /* ================= game 4: Magic Party Hall. The wand does what the word says: with people, with things ================= */
  function playG4(r, done, first) {
    run++; go50(4); var my = run, S = { busy: true }, it, O, X = [105, 300, 495], Y = 295, FY = 254, PX = [152, 214, 272, 324], QX = [396, 456, 532], WX = 48, DX = 478, miss = false;
    world('<g id="bg">' + hal50() + '</g><g id="bl"></g><g id="dr"></g><g id="tt"></g><g id="pp"></g><g id="wz"></g><g id="rg"></g><g id="cd"></g><g id="se"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>');
    function wiz(t) { in28("wz", gAt(WX, FY, 0.86, wiz50(t))); }
    function people(o) { o = o || {}; in28("pp", PE50.map(function (w, i) { var h = r > 0 || o.hats ? hat50(w, CC50[i], { arm: o.up ? "up" : "", face: o.face }) : per48(w, { arm: o.up ? "up" : "", face: o.face }); if (o.green) h = gAt(0, -84, 1, sun50(42, "#5CE08A")) + h.replace(/#F6C9A0/g, "#8FE08A"); return gAt(PX[i], FY, 0.84, (o.up ? '<g class="jmp45">' : "<g>") + h + "</g>"); }).join("")); }
    function objs(o) { o = o || {}; in28("tt", it.id === "door" ? gAt(564, FY, 0.86, gAt(0, -42, 1, sun50(50)) + obj50("lamp")) : TI50.map(function (w, i) { return gAt(QX[i], FY, 1, (r > 1 || o.glow ? gAt(0, w === "teapot" ? -28 : -42, 1, sun50(w === "teapot" ? 50 : 54)) : "") + '<g class="' + (o.glow || o.hats ? "wob39" : "") + '">' + obj50(w) + (o.hats ? gAt(0, OT50[w], 0.8, con49(CC50[i])) : "") + "</g>"); }).join("")); }
    function ball(y) { in28("bl", bul50(90) + (r > 2 || y != null ? '<path d="M394 0 V' + ((y == null ? 118 : y) - 24) + '"' + s19("#24103F", 4) + "/>" + gAt(394, y == null ? 118 : y, 1, bal50(26)) : "")); }
    function rug(k) { if (my !== run || !S.rug || k !== S.rk) return; S.rt = (S.rt || 0) + 1; in28("rg", gAt(318, FY + 10, 1, rug50(360, 104 * Math.sin(S.rt * 0.13)))); later(function () { rug(k); }, 60); }
    function roll() { S.rug = 0; in28("rg", ""); if (it.id === "rug") { S.rug = 1; S.rk = (S.rk || 0) + 1; rug(S.rk); } }
    function door(o) { in28("dr", it.id === "door" ? gAt(DX, FY, 0.88, dor50(o || { walk: 1 })) : ""); }
    function sent(w) { in28("se", gAt(196, 34, 1, (w ? '<g class="pop28">' : "<g>") + snt50(w || "Everything", it.r, { fs: it.r.length > 12 ? 25 : 30, hide: w ? 0 : 1, gap: 4.4 }) + "</g>")); }
    function word(p) { return '<ellipse rx="92" ry="33" fill="#fff"' + s19("#7A4FD8", 5) + '/><path d="M-74 -10 Q-62 -24 -34 -27" fill="none"' + s19("#D8C8FF", 5) + "/>" + tt9(p, 0, 10, 29, K19, 800); }
    function keys(k) { in28("bs", O.map(function (p, i) { return k === i ? "" : btn40("mg" + i, X[i], Y, '<g class="' + (k == null ? "bp50" : "") + '">' + word(p) + "</g>", 184, 78); }).join("")); O.forEach(function (p, i) { ends37("mg", i, go); }); }
    function ask(q) { in28("fx", ""); ball(); wiz(); door(); objs(); people(); roll(); sent(); in28("cd", gAt(500, 50, 1, gol50(it.id))); keys(); S.busy = false; if (it.id === "door") SFX.stp50(); sayAll((q || []).concat(["q4_" + it.id])); }
    function item() { it = R4[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); var q = first && !S.told ? ["i4"] : []; S.told = 1; ask(q); }
    // the word flies to the star of the wand; the star shoots sparks at the places P
    function magic(i, P, cb) {
      in28("fx", '<g id="wf">' + word(O[i]) + "</g>"); var tx = WX + 58, ty = FY - 100; run37(T(420), function (u) { pos40("wf", mix47(X[i], tx, u), mix47(Y, ty, u) - 30 * Math.sin(u * 3.14), 1 - 0.8 * u); }, function () { SFX.zap20(); wiz(1); in28("fx", P.map(function (p, k) { return '<g id="sp' + k + '">' + star31(0, 0, 15, MC[k % 5], K19) + "</g>"; }).join("")); run37(T(620), function (u) { P.forEach(function (p, k) { pos40("sp" + k, mix47(tx, p[0], u), mix47(ty, p[1], u) - 50 * Math.sin(u * 3.14), 1, 360 * u); }); }, function () { in28("fx", ""); wiz(); cb(); }); });
    }
    function PP() { return PX.map(function (x) { return [x, 150]; }); } function QQ() { return QX.map(function (x) { return [x, 190]; }); }
    // the explanation talks about the bump or the shadow: the child sees it again while the voice reads
    function tell(p) { if (it.id === "rug" || it.id === "door") { in28("fx", ""); objs(); people(); door(); roll(); if (it.id === "door") SFX.stp50(); } say(wrong33("e4_" + it.id + "_" + key50(p)), function () { SFX.whoosh(); ask(); }); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans; keys(i); SFX.pop39(); sent(p);
      if (ok) { S.over = true; mark(!miss, rcq50(it, "mh-")); ok31("<b>" + it.vt + "</b>"); var end = both47(next); say("a4_" + it.id, end); return RIGHT[it.id](i, function () { SFX.cheer(); confetti(14); later(end, T(1100)); }); }
      miss = true; WRONG[it.id][p](i, function () { later(function () { tell(p); }, T(it.id === "rug" || it.id === "door" ? 1700 : 700)); });
    }
    var RIGHT = {
      hat: function (i, f) { magic(i, PP(), function () { SFX.pop39(); people({ hats: 1, up: 1 }); f(); }); },
      shine: function (i, f) { magic(i, QQ(), function () { SFX.chime(); objs({ glow: 1 }); people({ up: 1 }); f(); }); },
      rug: function (i, f) { magic(i, [[318, FY - 20]], function () { S.rug = 0; in28("rg", ""); SFX.whoosh(); in28("fx", '<g id="rf">' + rug50(360, 0) + '</g><g id="db0">' + bal50(26) + "</g>"); run37(T(700), function (u) { pos40("rf", 318 + 420 * u * u, FY + 10 - 190 * u, 1, 24 * u); pos40("db0", 318, FY - 16, 1); }, function () { SFX.chime(); run37(T(900), function (u) { pos40("db0", mix47(318, 394, es39(u)), mix47(FY - 16, 118, es39(u)), 1); }, function () { in28("fx", ""); ball(118); sparkle(394, 118, true); people({ up: 1 }); f(); }); }); }); },
      door: function (i, f) { magic(i, [[DX, 170]], function () { SFX.knk50(); people({ face: "o" }); door({ walk: 1 }); f(); }); }
    };
    var WRONG = {
      hat: { Everything: function (i, f) { magic(i, QQ(), function () { SFX.boing(); objs({ hats: 1 }); people({ face: "o" }); f(); }); },
        Someone: function (i, f) { magic(i, [[376, 130]], function () { SFX.boing(); people({ face: "o" }); in28("fx", gAt(366, FY + 8, 0.86, '<g class="wob39">' + sht50({ walk: 1 }) + gAt(0, -118, 1, con49("#FF9DBB")) + "</g>")); f(); }); } },
      shine: { Everyone: function (i, f) { magic(i, PP(), function () { SFX.boing(); people({ green: 1, face: "o" }); f(); }); },
        Something: function (i, f) { magic(i, [[366, 190]], function () { SFX.pop39(); people({ face: "o" }); in28("fx", gAt(362, FY - 40, 0.9, sun50(56) + gAt(0, 18, 1.1, bdl49()))); f(); }); } },
      rug: { Someone: function (i, f) { S.rug = 0; magic(i, [[318, FY - 20]], function () { SFX.boing(); in28("rg", gAt(318, FY + 10, 1, '<g class="shv40">' + [0, 1].map(function (k) { return gAt(178 + k * 10, k ? -26 : 4, 1.5, '<g transform="rotate(' + (k ? -78 : -96) + ')"><path d="M0 -20 V-4"' + s19("#1E2A4A", 13) + '/><ellipse cx="5" cy="0" rx="13" ry="8" fill="#4FA3F0"' + s19("#1E2A4A", 3.4) + "/></g>"); }).join("") + '<path d="M-180 0 H-60 Q-40 -46 20 -44 Q90 -38 120 -34 Q170 -30 180 0 V14 H-180Z" fill="#C7302B"' + s19("#5E0F0C", 5) + '/><path d="M-166 7 H166"' + s19("#FFD84D", 4) + "/></g>") + gAt(384, FY + 2, 1, tt9("Hee hee!", 0, 0, 24, "#fff", 800))); f(); }); },
        Everything: function (i, f) { S.rug = 0; magic(i, QQ(), function () { SFX.whoosh(); in28("fx", QQ().map(function (q, k) { return '<g id="gl' + k + '">' + obj50(TI50[k]) + "</g>"; }).join("")); in28("tt", ""); run37(T(700), function (u) { QX.forEach(function (x, k) { pos40("gl" + k, mix47(x, 318, u), FY, mix47(1, 0.8, u), 40 * u); }); }, function () { SFX.bump50(); in28("fx", ""); people({ face: "o" }); in28("rg", gAt(318, FY + 10, 1, '<g class="shv40"><path d="M-30 -120 l-8 -26 h36 l-8 26Z" fill="#7FD0F0"' + s19("#1D4F8F", 5) + '/><path d="M-180 0 H-120 Q-100 -70 -60 -84 Q-30 -132 10 -104 Q60 -116 84 -62 Q110 -50 122 0 H180 V14 H-180Z" fill="#C7302B"' + s19("#5E0F0C", 5) + '/><path d="M-166 7 H166"' + s19("#FFD84D", 4) + "/></g>")); f(); }); }); } },
      door: { Something: function (i, f) { magic(i, [[DX, 170]], function () { SFX.shut38(); door({ open: 1, bg: "#2A2F6B" }); people({ face: "o" }); in28("fx", '<g id="bx">' + box47() + "</g>"); SFX.boing(); run37(T(900), function (u) { pos40("bx", mix47(DX, 400, u), FY + 6 - 40 * Math.abs(Math.sin(u * 6.28)), 0.62, 8 * Math.sin(u * 12)); }, f); }); },
        Everyone: function (i, f) { magic(i, [[DX, 170]], function () { SFX.shut38(); SFX.bump50(); door({ open: 1, h: '<g class="shv40">' + [["captain", -22, -58, 0.7], ["queen", 22, -62, 0.7], ["farmer", -20, -4, 0.8], ["king", 22, 0, 0.8]].map(function (q) { return gAt(q[1], q[2], q[3], per48(q[0], { face: "o" })); }).join("") + "</g>" }); people({ face: "o" }); f(); }); } }
    };
    function next() { r++; if (r >= R4.length) return last(); item(); }
    function last() { it = R4[3]; r = 4; ["se", "bs", "cd"].forEach(function (k) { in28(k, ""); }); S.rug = 0; people(); door({ walk: 1 }); SFX.stp50(); say("fin4", function () { later(function () { clue31(3, function () { end50(done); }); }, T(400)); }); }
    pn31("<b>The party starts soon! Look at the card, and tap the magic word. The wizard does the magic!</b>", "派对就要开始了，魔法师来帮忙布置！看看卡片上画了什么，点一个词，让句子和卡片一样，魔法师就照着句子变。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q4_" + it.id }; };
    item();
  }
