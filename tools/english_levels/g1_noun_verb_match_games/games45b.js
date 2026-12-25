  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  if (!SFX.honk) SFX.honk = function () { [0, 0.24].forEach(function (d) { beepX(349, d, 0.16, "square"); beepX(440, d, 0.16, "square"); }); };
  SFX.key45 = function () { for (var i = 0; i < 7; i++) beepX(1500 + (i % 2) * 300, i * 0.07, 0.05, "square"); };
  SFX.clap45 = function () { var c = ac(), i; if (c) for (i = 0; i < 26; i++) hit4(c, c.destination, c.currentTime + i * 0.055 + Math.random() * 0.03, "bandpass", 1300 + Math.random() * 700, 0.07, 0.22); };
  SFX.pluck45 = function (f, d, v) { beepX(f, d, v || 0.16, "triangle"); beepX(f * 2, d, (v || 0.16) * 0.4, "sine"); };
  SFX.ins45 = function (k) {
    var c = ac(); if (!c) return; var t = c.currentTime, i;
    if (k === "drum") [0, 0.22, 0.44, 0.55, 0.66, 0.88].forEach(function (d, i) { hit4(c, c.destination, t + d, "lowpass", 260, 0.2, 1); beepX(i % 2 ? 120 : 90, d, 0.5, "sine"); });
    else if (k === "horn") [[523, 0], [659, 0.18], [784, 0.36], [1047, 0.54]].forEach(function (n) { beepX(n[0], n[1], 0.13, "sawtooth"); beepX(n[0], n[1] + 0.09, 0.08, "sawtooth"); });
    else if (k === "guitar") [262, 330, 392, 523, 392, 523, 659].forEach(function (f, i) { SFX.pluck45(f, i * 0.13, 0.3); });
    else for (i = 0; i < 8; i++) { beepX(2100 + (i % 2) * 260, i * 0.13, 0.12, "sine"); beepX(3150, i * 0.13, 0.05, "sine"); }
  };

  /* ---------- the soft music behind the games: every instrument that was won brings one more part. It is silent while the voice speaks and while the game is paused ---------- */
  var GRV45 = { on: false, n: 0, out: null, next: 0, k: 0 }, GB45 = 60 / 138;
  function grv45(n) { GRV45.on = n >= 0; if (n >= 0) GRV45.n = n; if (GRV45.out && n < 0) GRV45.out.gain.setTargetAtTime(0.0001, AC.currentTime, 0.05); }
  window.__grv = function () { return [GRV45.on, GRV45.n, GRV45.out ? GRV45.out.gain.value : -1]; };
  if (!FAST) setInterval(function () {
    var g = GRV45; if (!g.on || !AC || AC.state !== "running") return; var c = AC, t = c.currentTime;
    if (!g.out) { g.out = c.createGain(); g.out.gain.value = 0.0001; g.out.connect(c.destination); }
    var quiet = paused || document.hidden || !player.paused; g.out.gain.setTargetAtTime(quiet ? 0.0001 : 0.5, t, quiet ? 0.03 : 0.35);
    if (paused || document.hidden) { g.next = 0; return; } if (g.next < t) g.next = t + 0.05;
    function note(f, at, len, vol, type) { var o = c.createOscillator(), q = c.createGain(); o.type = type; o.frequency.value = f; o.connect(q); q.connect(g.out); env(c, q, at, 0.008, vol, len); o.start(at); o.stop(at + len + 0.05); }
    while (g.next < t + 0.3) { // one half beat after the other: C F G C, two bars of four beats
      var h = g.k % 32, b = h >> 1, off = h % 2, r = [48, 53, 55, 48][b >> 2], fq = function (m) { return 440 * Math.pow(2, (m - 69) / 12); }, at = g.next;
      if (!off) note(fq(r - 12 + [0, 4, 7, 9][b % 4]), at, 0.22, 0.16, "triangle");
      if (g.n > 0) { if (!off && b % 4 === 2) note(70, at, 0.16, 0.5, "sine"); if (!off && b % 2) hit4(c, g.out, at, "bandpass", 1900, 0.05, 0.22); hit4(c, g.out, at, "highpass", 7000, 0.03, off ? 0.1 : 0.05); }
      if (g.n > 1) { var m = { 0: 67, 3: 67, 4: 72, 7: 71, 8: 69, 24: 67, 27: 64, 28: 60 }[h]; if (m) note(fq(m), at, 0.16, 0.035, "sawtooth"); }
      if (g.n > 2 && off) [12, 16, 19].forEach(function (z) { note(fq(r + z), at, 0.07, 0.05, "square"); });
      if (g.n > 3 && !off) { note(2350, at, 0.06, 0.05, "sine"); note(3500, at, 0.04, 0.03, "sine"); }
      g.k++; g.next += GB45 / 2;
    }
  }, 90);

  function both45(f) { var n = 0; return function () { if (++n === 2) f(); }; }

  /* ================= game 1: Wind-Up Escape. From the toy box to the theatre: each key makes the toys do something ================= */
  function playG1(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [196, 408], Y = 284, miss = false, sx, XB, big = 0.76; grv45(0);
    world('<g id="wd"><g id="scr"></g><g id="ob"></g><g id="ty"></g></g><g id="cl"></g><g id="se"></g><g id="ky"></g><g id="fx" pointer-events="none"></g>'); in28("scr", [0, 1, 2, 3, 4].map(function (i) { return gAt(i * 600, 0, 1, scr45(i)); }).join(""));
    function obs(u) { in28("ob", R1.map(function (q, i) { return gAt(i * 600 + 390, FL45, q.w === "pig" ? 0.8 : q.w === "frog" ? 0.74 : 1, q.w === "pig" ? snd45(i < r ? 1 : i === r ? u || 0 : 0) : q.w === "frog" ? bks45g() : q.w === "duck" ? tub45() : hol45()); }).join("")); }
    function cam(x) { sx = x; $("wd").setAttribute("transform", "translate(" + -x.toFixed(1) + " 0)"); }
    function put(m) { big = it.w === "dog" ? 0.62 : it.w === "frog" ? 0.68 : 0.76; XB = it.n === 1 ? [140] : it.w === "dog" ? [56, 137, 218] : [70, 144, 218]; in28("ty", XB.map(function (x, i) { return '<g id="t' + i + '">' + toy45(it.w, it.v, m || "", i) + "</g>"; }).join("")); XB.forEach(function (x, i) { pos(i, x, 0, 0); }); }
    function mode(i, m) { if (!S["m" + i] || S["m" + i] !== m) { S["m" + i] = m; in28("t" + i, toy45(it.w, it.v, m, i)); } }
    function pos(i, x, y, a, s) { pos40("t" + i, r * 600 + x, FL45 - y, s || big, a || 0); }
    function sent(full) { in28("se", gAt(290, 34, 1, (full ? '<g class="pop28">' : "<g>") + snt45({ n: "The " + it.w, ns: it.n > 1 ? 1 : 0, v: it.v, vs: it.n > 1 ? 0 : 1, vh: full ? 0 : 1 }, { fs: 40 }) + "</g>")); }
    function keys(k) { in28("ky", O.map(function (t, i) { return k === i ? "" : btn40("kk" + i, X[i], Y, '<g class="' + (k == null ? "bobp34" : "") + '" style="animation-delay:-' + i * 0.7 + 's">' + key45(t, i) + "</g>", 190, 82); }).join("")); O.forEach(function (t, i) { ends37("kk", i, go); }); }
    function ask(pre) { S = { busy: false, told: S.told }; put(); obs(0); keys(); sayAll((pre || []).concat(["q1_" + it.id])); }
    function item(walk) {
      it = R1[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); in28("cl", ck45(0, r)); sent(0); in28("ky", ""); var pre = first && !S.told ? ["i1"] : []; S.told = 1; if (!walk) { cam(r * 600); return ask(pre); }
      put("run"); obs(0); run37(T(900), function (u) { cam((r - 1 + es39(u)) * 600); }, function () { ask(pre); });
    }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var t = O[i], ok = t === it.ans, k = it.n - 1, x1 = XB[k] - 40, y1 = FL45 - 40; SFX.pop39(); keys(i); in28("fx", '<g id="kf">' + key45(t, i) + "</g>");
      if (ok) { S.over = true; mark(!miss, rcq31(it, "wu-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      run37(T(520), function (u) { pos40("kf", X[i] + (x1 - X[i]) * es39(u), Y + (y1 - Y) * es39(u) - 40 * Math.sin(u * 3.14), 1 - 0.5 * u); }, function () { SFX.key45(); run37(T(620), function (u) { pos40("kf", x1, y1, 0.5, 0); $("kf").setAttribute("transform", "translate(" + x1 + " " + y1 + ") scale(.5 " + (0.5 * Math.cos(u * 25)).toFixed(3) + ")"); }, function () { if (ok) { in28("fx", ""); in28("ky", ""); act(); } else it.n === 1 ? spring(i, t, x1, y1) : solo(); }); });
    }
    // ---- right: the way over, through or across; u goes from 0 to 1
    var HOP = [[0, 140], [0.28, 262], [0.56, 390], [0.84, 520], [1, 700]];
    function act() {
      var end = both45(function () { r++; if (r >= R1.length) return home(); item(true); }); sent(1); say("a1_" + it.id, end); var ms = { frog: 2600, duck: 3000, pig: 4000, dog: 2600 }[it.w]; if (it.w === "pig") SFX.boom19();
      run37(T(ms), function (u) { step(u); }, function () { SFX.cheer(); end(); });
    }
    function step(u) {
      var i, v, k; if (it.w === "frog") { mode(0, "act"); for (k = 0; k < 3 && u > HOP[k + 1][0]; k++); v = (u - HOP[k][0]) / (HOP[k + 1][0] - HOP[k][0]); if (S.h !== k) { S.h = k; SFX.boing(); } var y0 = k === 2 ? 77 : 0, y1 = k === 1 ? 77 : 0; return pos(0, HOP[k][1] + (HOP[k + 1][1] - HOP[k][1]) * v, y0 + (y1 - y0) * v + (k === 1 || k === 2 ? 18 : 56) * Math.sin(v * 3.14)); }
      if (it.w === "duck") { var x = 140 + 560 * u, inn = x > 292 && x < 488; mode(0, inn ? "act" : "run"); if (inn && !S.h) { S.h = 1; SFX.spl34(); } return pos(0, x, inn ? -3 : x > 262 && x < 292 ? (x - 262) * 0.9 : x >= 488 && x < 518 ? (518 - x) * 0.9 : 0); }
      if (it.w === "pig") { if (u < 0.72) { v = u / 0.72; var head = 250 + 240 * v; obs(Math.max(0, Math.min(1, (head - 312) / 158))); if (Math.floor(u * 16) !== S.h) { S.h = Math.floor(u * 16); SFX.shut38(); } for (i = 0; i < 3; i++) { mode(i, "act"); pos(i, head - 52 - (2 - i) * 74, 0, 0, 0.62); } } else { obs(1); v = (u - 0.72) / 0.28; for (i = 0; i < 3; i++) { mode(i, "run"); pos(i, 438 - (2 - i) * 74 + 360 * v, 0, 0, 0.62); } } return; }
      for (i = 0; i < 3; i++) { v = Math.max(0, Math.min(1, (u - (2 - i) * 0.14) / 0.72)); var X0 = XB[i], xx = X0 + (720 - X0) * v, j = (xx - 290) / 200, up = j > 0 && j < 1; if (up && !S["j" + i]) { S["j" + i] = 1; SFX.boing(); } mode(i, "run"); pos(i, xx, up ? 84 * Math.sin(j * 3.14) : 0, up ? -14 + 28 * j : 0); }
    }
    // ---- wrong, one toy: the key spins and spins, then it flies away; the toy stays where it is
    function spring(i, t, x1, y1) {
      SFX.zoom40(); mode(0, "o"); var duck = it.w === "duck", y = 0; run37(T(1300), function (u) {
        if (duck) { $("t0").setAttribute("transform", "translate(" + (r * 600 + 140) + " " + FL45 + ") scale(" + (big * Math.cos(u * 19)).toFixed(3) + " " + big + ")"); pos40("kf", x1 + (392 - x1) * u, y1 - 190 * Math.sin(u * 3.14) + 30 * u, 0.5 * (1 - u * 0.4), 900 * u); }
        else { pos(0, 140, 4 * Math.abs(Math.sin(u * 40)), 4 * Math.sin(u * 50)); pos40("kf", x1 - 30 * Math.sin(u * 9), y1 - 330 * u * u, 0.5, 1080 * u); }
      }, function () { in28("fx", gAt(128, 130, 0.9, '<g class="pop28">' + tt9("?", 0, 0, 58, "#7A3FD0", 800) + "</g>")); if (duck) { SFX.spl34(); pos(0, 140, 0); } say(wrong33("e1_" + it.id), back); });
    }
    // ---- wrong, three toys: only one of them moves
    function solo() {
      in28("fx", ""); var pig = it.w === "pig", hit = 0; SFX.zoom40();
      run37(T(1900), function (u) {
        var a = Math.min(1, u / 0.5), b = Math.max(0, Math.min(1, (u - 0.36) / 0.3)), c = Math.max(0, Math.min(1, (u - 0.68) / 0.32));
        if (pig) { mode(2, "act"); obs(0.42 * Math.max(0, (u - 0.18) / 0.82)); pos(2, 218 + 88 * Math.min(1, u * 1.4) + 16 * u, 0, 0, 0.62); } else { mode(2, "run"); var x = 218 + 420 * a, j = (x - 290) / 200; pos(2, x, j > 0 && j < 1 ? 84 * Math.sin(j * 3.14) : 0); }
        [0, 1].forEach(function (i) { mode(i, c > 0 ? "o" : b > 0 ? "run" : ""); });
        if (b >= 1 && !hit) { hit = 1; SFX.boom19(); SFX.kick40(); }
        if (pig) { pos(1, 144 + 84 * b - 34 * c, 0, -82 * c); pos(0, 70 + 60 * b - 20 * c, 0, -78 * Math.max(0, c * 1.6 - 0.6)); }
        else { pos(1, 144 + 128 * b + 78 * c, -20 * c, 96 * c); pos(0, 70 + 116 * b + 32 * c, 0, 74 * Math.max(0, c * 1.6 - 0.6)); }
      }, function () { SFX.boing(); if (!pig) { rm("t2"); in28("fx", gAt(548, FL45, big, '<g class="hop38">' + toy45("dog", "jump", "", 0) + "</g>")); } say(wrong33("e1_" + it.id), back); });
    }
    function back() { in28("fx", ""); SFX.whoosh(); sent(0); ask(); }
    // ---- the last screen: the theatre, all the toys and a drum
    function home() {
      in28("se", ""); in28("cl", ""); in28("ob", ""); in28("ty", R1.map(function (q, k) { return '<g id="h' + k + '">' + (q.n > 1 ? [0, 1, 2] : [0]).map(function (i) { return gAt(i * (q.w === "dog" ? 62 : 58), 0, q.w === "dog" ? 0.46 : 0.52, toy45(q.w, q.v, "run", i)); }).join("") + "</g>"; }).join("") + '<g id="dr"></g>'); var XE = [90, 144, 206, 430]; SFX.whoosh();
      run37(T(1900), function (u) { cam((3 + es39(Math.min(1, u * 1.5))) * 600); R1.forEach(function (q, k) { pos40("h" + k, 2400 + XE[k] - 760 * (1 - es39(u)), 314, 1); }); }, function () { in28("dr", gAt(2776, 318, 0.72, '<g class="pop28">' + ins45("drum") + "</g>")); SFX.fanfare(); confetti(40); say("fin1", function () { later(done, T(500)); }); });
    }
    pn31("<b>Wind up the toys! Which key fits?</b>", "给玩具上发条！哪把钥匙合适？点一把！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item();
  }

  /* ================= game 2: Honk! The goose honks over the noun; only the verb tells who it is ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X, Y, miss = false; grv45(1);
    world('<g id="bg"></g><g id="gr"></g><g id="go"></g><g id="cl"></g><g id="se"></g><g id="fx" pointer-events="none"></g>');
    function goose(h) { in28("go", gAt(300, 322, 0.86, (h ? '<g class="shv40">' : "<g>") + gos45({}) + "</g>") + (h ? gAt(300, 206, 0.86, '<g class="wof45">' + R30(-52, -22, 104, 44, 14, "#fff", "#1E2A4A", 4) + tt9("HONK!", 0, 9, 28, "#D92B1C", 800) + "</g>") : "")); }
    function sent(full) { var p = it.P[0], q = { n: "The " + p[0], ns: p[2] > 1 ? 1 : 0, v: p[1], vs: p[2] > 1 ? 0 : 1, nh: full ? 0 : 1 }; in28("se", gAt(290, 34, 1, (full ? '<g class="pop28">' : "<g>") + snt45(q, { fs: 40 }) + "</g>")); }
    function show(on, o) { // on: the lit place
      in28("bg", drk45(r, on, r + (o && o.ok ? 1 : 0))); in28("gr", O.map(function (n, i) { var p = P(n), q = SL45[i], h = i === on ? gr2p45(p, o) : dim45(gr2p45(p, on != null ? { still: 1 } : {})); return btn40("gp" + i, q[0], q[1] - 36, gAt(0, 36, 1, h), 240, 124); }).join("")); O.forEach(function (n, i) { ends37("gp", i, go); });
    }
    function P(n) { return it.P.filter(function (p) { return p.join("_") === n; })[0]; }
    function ask(pre) { show(null); S.busy = false; goose(1); var my2 = SAYN; sayAll((pre || []).concat(["q2_" + it.id]), function () { goose(0); }); }
    function item() { it = R2[r]; O = shuffle(it.P.map(function (p) { return p.join("_"); })); X = SL45.map(function (q) { return q[0]; }); Y = SL45.map(function (q) { return q[1] - 36; }); miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fx", ""); in28("cl", ck45(1, r)); sent(0); ask(first && !S.told ? ["i2"] : []); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); goose(0); var p = P(O[i]), ok = p === it.P[0]; SFX.shut38(); SFX.ding();
      if (ok) { S.over = true; mark(!miss, rcq31(it, "hk-")); ok31("<b>" + it.vt + "</b>"); show(i, { ok: 1 }); sent(1); sparkle(SL45[i][0], SL45[i][1] - 60, true); SFX.clap45(); var end = both45(function () { r++; if (r >= R2.length) return last(); item(); }); later(function () { say("a2_" + it.id, end); }, T(300)); return later(end, T(2300)); }
      miss = true; show(i, { wave: 1 }); SFX.boing(); later(function () { say(wrong33("e2_" + it.id + (p[1] === it.v ? "_n" : "_v")), function () { ask(); }); }, T(700));
    }
    function last() { in28("se", ""); in28("gr", ""); in28("cl", ""); in28("go", ""); in28("bg", drk45(3, null, 4)); in28("fx", '<ellipse cx="300" cy="306" rx="190" ry="20" fill="#FFF0A8"/><path d="M288 92 H312 L488 306 H112Z" fill="#FFF0A8"/>' + gAt(240, 306, 1.5, goose18({})) + gAt(402, 262, 1.5, '<g class="pop28">' + ins45("horn") + "</g>")); SFX.fanfare(); confetti(40); say("fin2", function () { later(done, T(500)); }); }
    pn31("<b>Honk! Who is it? Shine the light!</b>", "鹅把名词盖住了！听一听，看一看，把灯照在谁身上？", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); goose(1); say("q2_" + it.id, function () { goose(0); }); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.P[0].join("_"), r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    item();
  }

  /* ================= game 3: Water Slide. The sign tells who may slide ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [150, 338], Y = 262, miss = false, W = sli45(), RS = 0.46; grv45(2);
    world('<g id="bg"></g><g id="cd"></g><g id="rd"></g><g id="wv"></g><g id="cl"></g><g id="se"></g><g id="fx" pointer-events="none"></g>');
    function wrd(t, x) { return gAt(x, 310, 1, R30(-74, -18, 148, 36, 9, "#fff", "#5B6B86", 4) + tt9(t, 0, 10, 28, K19, 800)); }
    function cands(k, wet) { in28("cd", O.map(function (t, i) { return btn40("wc" + i, X[i], Y, (k === i ? "" : gAt(0, 26, 0.56, (wet ? '<g class="shv40">' : '<g class="bobp34" style="animation-delay:-' + i * 0.6 + 's">') + wai45(t, wet ? { arm: "up", face: "o" } : {}) + "</g>")) + (wet && k !== i ? drp45([[-50, -30], [-14, -46], [26, -24], [56, -40]]) : "") + wrd(t, 0).replace("translate(0 310)", "translate(0 48)"), 180, 126); }).join("")); O.forEach(function (t, i) { ends37("wc", i, go); }); }
    function sent(full) { var one = it.n === 1, m = /^The/.test(it.one), q = { n: m ? it.one : full ? it.ans : "", ns: m && !one ? 1 : 0, v: "slide", vs: one ? 1 : 0, nh: full ? 0 : 1 }; if (!full) q.n = ""; in28("se", gAt(300, 36, 1, (full ? '<g class="pop28">' : "<g>") + snt45(q, { fs: 40 }) + "</g>")); }
    function ask(pre) { in28("rd", ""); in28("wv", ""); in28("fx", ""); cands(); S.busy = false; sayAll((pre || []).concat(["q3_" + it.id])); }
    function item() { it = R3[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("bg", pol45(r)); in28("cl", ck45(2, r)); sent(0); ask(first && !S.told ? ["i3"] : []); S.told = 1; }
    function riders(t, o) { in28("rd", who45(t).map(function (w, i) { return '<g id="r' + i + '">' + rid45(w, o || { arm: "up" }) + "</g>"; }).join("")); }
    function on(i, s, dy) { var p = W.at(s); pos40("r" + i, p[0], p[1] - (dy || 0), RS, p[2]); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var t = O[i], ok = t === it.ans, n = who45(t).length, x0 = X[i]; SFX.pop39(); cands(i); riders(t);
      if (ok) { S.over = true; mark(!miss, rcq31(it, "ws-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      run37(T(800), function (u) { for (var k = 0; k < n; k++) { var a = x0 + (k - (n - 1) / 2) * 48, b = 48 + (n - 1 - k) * 0; pos40("r" + k, a + (54 - a) * es39(u), 288 + (88 - 288) * es39(u) - 50 * Math.sin(u * 3.14), RS); } }, function () { ok ? ride(t, n, i) : stuck(t, n, i); });
    }
    function ride(t, n, ci) {
      var end = both45(function () { later(function () { r++; if (r >= R3.length) return last(); item(); }, T(700)); }), gap = 74, wet = 0; sent(1); say("a3_" + it.id, end); SFX.zoom40();
      run37(T(3600), function (u) { var s = -20 + (W.L + 330 + gap * (n - 1)) * (0.25 * u + 0.75 * u * u); for (var k = 0; k < n; k++) { var q = s - k * gap; if (q <= W.L) on(k, Math.max(0, q)); else { var v = Math.min(1, (q - W.L) / 150), x1 = 518 + (k - (n - 1) / 2) * 44; if (v >= 1 && !S["w" + k]) { S["w" + k] = 1; SFX.spl34(); in28("wv", spl(518)); if (!wet) { wet = 1; cands(ci, 1); } } pos40("r" + k, 462 + (x1 - 462) * v, 184 + (286 + (k % 2) * 12 - 184) * v - 46 * Math.sin(v * 3.14), RS); } } }, function () { for (var k = 0; k < n; k++) S["w" + k] = 0; SFX.cheer(); in28("wv", spl(518)); cands(ci, 1); end(); });
    }
    function spl(x) { return '<g class="pop28">' + [-70, -40, -12, 18, 46, 72].map(function (d, i) { return '<path d="M' + (x + d) + " 262 q" + d * 0.3 + " " + -(60 + (i % 3) * 26) + " " + d * 0.9 + " " + -(20 + (i % 2) * 30) + '" fill="none"' + s19("#fff", 12) + '/><path d="M' + (x + d) + " 262 q" + d * 0.3 + " " + -(60 + (i % 3) * 26) + " " + d * 0.9 + " " + -(20 + (i % 2) * 30) + '" fill="none"' + s19("#5FB4EE", 7) + "/>"; }).join("") + "</g>"; }
    // the wrong riders get stuck, then a big wave comes down
    function stuck(t, n, ci) {
      var st0 = 154; SFX.zoom40(); riders(t, { arm: "up", face: "o" });
      run37(T(900), function (u) { for (var k = 0; k < n; k++) on(k, Math.max(0, (st0 + (n - 1) * 17 - k * 34) * es39(u) - 0)); }, function () {
        SFX.shut38(); SFX.boing(); run37(T(1000), function (u) { for (var k = 0; k < n; k++) on(k, st0 + (n - 1) * 17 - k * 34 + 4 * Math.sin(u * 30 + k)); }, function () {
          SFX.spl34(); SFX.whoosh(); run37(T(1000), function (u) { var s = W.L * u, d = [], z, p; for (z = Math.max(0, s - 170); z <= s; z += 6) { p = W.at(z); d.push(p[0].toFixed(1) + " " + (p[1] - 8).toFixed(1)); } in28("wv", '<path d="M' + d.join(" L") + '" fill="none"' + s19("#fff", 40) + '/><path d="M' + d.join(" L") + '" fill="none"' + s19("#5FB4EE", 30) + "/>"); for (var k = 0; k < n; k++) on(k, Math.min(W.L, Math.max(st0 + (n - 1) * 17 - k * 34, s - 40 - k * 34))); }, function () {
            SFX.spl34(); in28("rd", ""); in28("wv", spl(518)); cands(null, 1); say(wrong33("e3_" + it.id), function () { ask(); }); }); }); });
    }
    function last() { in28("cd", ""); in28("se", ""); in28("cl", ""); in28("rd", ""); in28("wv", ""); in28("fx", '<g id="gt">' + rng45() + gAt(4, -26, 1, ins45("guitar")) + "</g>"); SFX.zoom40(); run37(T(2200), function (u) { var s = (W.L + 150) * (0.3 * u + 0.7 * u * u), p; if (s < W.L) { p = W.at(s); pos40("gt", p[0], p[1], 0.62, p[2]); } else { var v = (s - W.L) / 150; pos40("gt", 462 + 56 * v, 184 + 104 * v - 50 * Math.sin(v * 3.14), 0.62 + 0.3 * v); } }, function () { in28("wv", spl(518)); SFX.spl34(); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(500)); }); }); }
    pn31("<b>Who goes down the slide? Read the sign!</b>", "读一读牌子：谁可以滑下去？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }

  /* ================= game 4: S Coaster. The letter S takes one of the two seats ================= */
  function playG4(r, done, first) {
    run++; var my = run, S = { busy: true }, it, X = [0, 0], O = ["noun", "verb"], Y = 236, CX = 304, miss = false, HX = 42, HY = 270, CC = ["#4C8CE8", "#5DB85A", "#F2B02E", "#8C5BD9"]; grv45(3);
    world('<g id="bg"></g><g id="pc"></g><g id="cl"></g><g id="tr"></g><g id="ss"></g><g id="fx" pointer-events="none"></g>');
    function snake(f) { in28("ss", '<g id="sn">' + snake27({ face: f || "" }) + "</g>"); }
    function train(full, c) { in28("tr", '<g id="tn">' + '<g class="' + (c || "") + '">' + trn45(it, full) + (full ? "" : O.map(function (o, i) { return btn40("st" + i, X[i] - CX, 0, "", 92, 92); }).join("")) + "</g></g>"); pos40("tn", CX, Y); if (!full) O.forEach(function (o, i) { ends37("st", i, go); }); }
    function ask(pre) { train(0); snake(); pos40("sn", HX, HY, 0.78); S.busy = false; sayAll((pre || []).concat(["q4_" + it.id])); }
    function item() {
      it = R4[r]; var c = sea45(it); CX = 104 + wid45(it) / 2; X = [CX + c[0], CX + c[1]]; miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); in28("fx", ""); in28("bg", sta45(r)); in28("cl", ck45(3, r)); in28("pc", gAt(it.v === "dig" ? 288 : 304, 166, it.w === "dog" ? 0.84 : 1, grp45(it.w, it.v, it.n, { gap: it.w === "dog" ? 1.04 : 1.12 }))); snake(); pos40("sn", HX, HY, 0.78);
      train(0); var pre = first && !S.told ? ["i4"] : []; S.told = 1; SFX.eng40(); run37(T(800), function (u) { pos40("tn", CX - 620 * (1 - es39(u)), Y); }, function () { ask(pre); });
    }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var ok = (O[i] === "noun") === (it.n > 1), x1 = X[i]; SFX.boing(); snake("o");
      if (ok) { S.over = true; mark(!miss, rcq31(it, "sc-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      run37(T(620), function (u) { pos40("sn", HX + (x1 - HX) * u, HY + ((ok ? Y + 6 : Y - 30) - HY) * u - 120 * Math.sin(u * 3.14), 0.78 - (ok ? 0.4 : 0.24) * u); }, function () { ok ? sit(x1) : cork(x1); });
    }
    function sit(x1) { SFX.shut38(); SFX.ding(); train(1); snake(); pos40("sn", x1, Y - 34, 0.46); sparkle(x1, Y - 30, true); say("a4_" + it.id, function () { SFX.eng40(); run37(T(700), function (u) { pos40("tn", CX + 700 * u * u, Y); pos40("sn", x1 + 700 * u * u, Y - 34, 0.46); }, race); }); }
    function race() {
      var k = r + 1, W = trk45(k), end = r === R4.length - 1; in28("pc", ""); in28("ss", ""); in28("cl", ""); in28("bg", cst45(k, end));
      var A = [snake27({ face: "o" })].concat(it.n > 1 ? [0, 1, 2].map(function () { return pic38(it.w, { arm: "up" }); }) : [pic38(it.w, { arm: "up" })]); in28("tr", A.map(function (h, i) { return '<g id="c' + i + '">' + car45(h, CC[i]) + "</g>"; }).join("")); SFX.zoom40(); SFX.eng40();
      run37(T(2300 + k * 500), function (u) { var s = (W.L - 10 + A.length * 52) * (0.35 * u + 0.65 * es39(u)); A.forEach(function (h, i) { var q = s - i * 52, p = W.at(q); pos40("c" + i, p[0], p[1] - 4 * Math.cos(p[2] / 57.3), q > 0 ? 1 : 0.001, p[2]); }); }, function () { SFX.cheer(); r++; if (!end) return item(); last(); });
    }
    // the wrong seat: S pops out like a cork before the letter can join the word
    function cork(x1) {
      SFX.shut38(); run37(T(260), function (u) { pos40("sn", x1, Y - 30 + 8 * u, 0.6 - 0.1 * u, 10 * Math.sin(u * 40)); }, function () { SFX.bang40(); SFX.zoom40(); in28("fx", gAt(x1, Y - 40, 1, '<g class="pop28">' + star31(0, 0, 30, "#FFD84D", "#C9562E") + tt9("Pop!", 0, 7, 20, K19, 800) + "</g>")); snake("o");
        run37(T(1300), function (u) { pos40("sn", x1 + (HX - x1) * u, Y - 30 + (HY - Y + 30) * u - 330 * Math.sin(u * 3.14) * (1 - 0.25 * u), 0.6 + 0.18 * u, -1080 * u); }, function () { in28("fx", ""); SFX.kick40(); snake("sad"); pos40("sn", HX, HY, 0.78); say(wrong33("e4_" + it.id), function () { ask(); }); }); });
    }
    function last() { in28("tr", ""); in28("bg", tht45({ t: 7.95 })); in28("pc", gAt(312, 316, 0.84, snake27({})) + gAt(172, 318, 0.7, grp45("frog", "hop", 3, { still: 1 })) + gAt(434, 180, 1, '<g class="hwv41">' + ins45("bells") + "</g>")); SFX.ins45("bells"); confetti(40); say("fin4", function () { later(function () { clue31(3, function () { end45(done); }); }, T(500)); }); }
    pn31("<b>Find a seat for S!</b>", "小 S 该坐哪个座位？看图，点一个空位！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.n > 1 ? "noun" : "verb", r: r, over: S.over, id: it.id, n: "q4_" + it.id }; };
    item();
  }

  /* ---------- after each game: one more instrument behind the stage; one tap plays it ---------- */
  var IN45 = ["drum", "horn", "guitar", "bells"], IX45 = [[92, 296], [204, 262], [420, 262], [526, 214]], IS45 = [0.94, 0.94, 0.94, 0.94];
  function clue31(n, cb) {
    run++; var my = run, d = 0, open = false, T5 = [["A drum!", "一面鼓！点一点，敲一敲！", "One drum! One player?"], ["A trumpet!", "一把小号！点一点，吹一吹！", "A drum and a trumpet! Two players?"], ["A guitar, too!", "还有一把吉他！点一点，弹一弹！", "Three instruments! Three players?"], ["Little bells!", "一串小铃铛！点一点，摇一摇！", "Four instruments! How many players?"]][n]; grv45(n); window.__d = null;
    gtitle.innerHTML = "<b>🎵 Behind the stage</b><span>舞台后面</span>"; function old() { return IN45.slice(0, n).map(function (k, i) { return gAt(IX45[i][0], IX45[i][1], IS45[i], '<g class="' + (d ? "bmp45" : "") + '">' + ins45(k) + "</g>"); }).join(""); }
    world(bks45(R30(382, 268, 80, 34, 4, "#8A5A2E", "#4A2A10", 4) + R30(166, 268, 80, 34, 4, "#8A5A2E", "#4A2A10", 4) + R30(258, 252, 108, 56, 4, "#A9713A", "#4A2A10", 4)) + '<g id="ol">' + old() + '</g><g id="tp" class="tapc"><g class="bobp34">' + gAt(312, 252, 1.8, ins45(IN45[n])) + "</g>" + hitAt(312, 196, 240, 190) + '</g><g id="ex"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>" + T5[0] + "</b> Tap it!", T5[1]); say("c" + (n + 1));
    $("tp").addEventListener("click", function () { if (my !== run || locked() || d) return; d = 1; hush(); in28("tp", '<g class="bmp45">' + gAt(312, 252, 1.8, ins45(IN45[n])) + "</g>"); in28("ol", old()); SFX.ins45(IN45[n]); sparkle(312, 170, true); panel.querySelector(".task").innerHTML = "<b>" + T5[2] + "</b><small>" + ["一面鼓，一个人演奏？", "鼓和小号，两个人演奏？", "三样乐器，三个人演奏？", "四样乐器，到底有几个人演奏？"][n] + "</small>"; later(function () { grv45(n + 1); say("c" + (n + 1) + "b", function () { open = true; if (n < 3) nx32(cb); else nextBtn(cb, "To the stage ▶ <small>去舞台</small>", true); }); }, T(1000)); });
    window.__q = function () { return { can: my === run && !d, P: [312, 200], open: open, n: n }; };
  }

  /* ---------- the end: one chair or ten? Then the curtain opens ---------- */
  function end45(done) {
    run++; var my = run, S = { busy: false }, open = false, X = [236, 450], Y = 242, O = shuffle(["one chair", "ten chairs"]), st = 0; window.__q = null; grv45(4); gtitle.innerHTML = "<b>🎭 The show</b><span>演出开始</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    world('<g id="bg">' + stg45({}) + '</g><g id="ps"></g><g id="ck"></g><g id="tp"></g><g id="md"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>One chair or ten? Read the poster!</b>", "还差一分钟八点！台上放几把椅子？读一读海报！", listen17()); hear17(function () { return my === run && !S.busy && !locked(); }, function () { hush(); say("g0"); });
    function clock(t) { in28("ck", gAt(552, 74, 0.96, clk44(t))); }
    function poster(w, c) { in28("ps", gAt(104, 96, 0.84, '<g class="' + (c || "") + '">' + pst45({ word: w }) + "</g>")); }
    function choose(k) { in28("tp", O.map(function (t, i) { return k === i ? "" : btn40("ch" + i, X[i], Y, R30(-98, -72, 196, 150, 14, "#fff", "#5B6B86", 5) + (t === "one chair" ? gAt(0, 34, 0.98, chr45()) : gAt(0, 34, 0.52, chn45(10))) + tt9(t, 0, 66, 28, K19, 800), 196, 150); }).join("")); O.forEach(function (t, i) { ends37("ch", i, go); }); }
    clock(7.983); poster(); choose(); say("g0");
    function go(i) { if (my !== run || locked() || S.busy) return; S.busy = true; hush(); note(""); SFX.pop39(); if (O[i] === "ten chairs") return ten(); st = 1; ok31("<b>One chair!</b>"); one(); }
    function ten() {
      in28("tp", ""); in28("md", '<g id="tc">' + chn45(10) + "</g>"); SFX.kick40(); SFX.boom19(); in28("fx", gAt(330, 78, 1, '<g class="wof45">' + bub40("Ha ha ha!", 0, 0, 34) + "</g>")); [0, 0.18, 0.36, 0.8, 0.98, 1.16].forEach(function (d) { beepX(520, d, 0.12, "triangle"); beepX(430, d + 0.08, 0.1, "triangle"); });
      run37(T(1500), function (u) { $("bg").setAttribute("transform", "translate(" + (7 * Math.sin(u * 60)).toFixed(1) + " 0)"); pos40("tc", 330 + 4 * Math.sin(u * 50), 312, 0.98, 0); }, function () { $("bg").removeAttribute("transform"); poster("", "hop38"); say(wrong33("g1"), function () { in28("fx", ""); in28("md", ""); poster(); SFX.whoosh(); choose(); S.busy = false; say("g0"); }); });
    }
    function one() { var hb = $("hear"); if (hb) hb.style.visibility = "hidden"; later(function () { note(""); }, T(1500));
      in28("tp", ""); in28("md", '<g id="oc">' + chr45() + "</g>"); SFX.shut38(); task("One chair!", "一把椅子！幕布要拉开啦！"); var end = both45(shadow); say("g2", end);
      run37(T(1100), function (u) { pos40("oc", 340, 120 + 190 * u * u, 1); clock(7.983 + 0.017 * u); }, function () { SFX.chime(); end(); });
    }
    function shadow() {
      st = 2; in28("md", ""); in28("ps", ""); in28("ck", ""); SFX.eng40(); in28("bg", stg45({ open: 0 })); run37(T(500), function (u) {}, function () { in28("bg", stg45({ sh: gAt(336, 262, 1.36, '<g class="bmp45">' + sha45(mky45({})) + "</g>") })); task("Who is it?", "好大的影子！到底是谁？"); [[523, 0], [659, 0.15], [784, 0.3], [659, 0.45], [784, 0.6], [1047, 0.75]].forEach(function (n) { SFX.pluck45(n[0], n[1], 0.2); }); say("g3", function () { later(star, T(500)); }); });
    }
    function star() {
      st = 3; SFX.fanfare(); SFX.clap45(); confetti(50); in28("bg", stg45({ open: 1, on: '<path d="M250 34 H350 L440 300 H160Z" fill="#FFF0A8"/><ellipse cx="300" cy="300" rx="140" ry="16" fill="#FFE27A"/>' })); in28("md", '<g id="mk">' + gAt(-92, 0, 0.9, chr45()) + mky45({ play: 1 }) + "</g>"); pos40("mk", 330, 300, 1.42); task("The monkey plays!", "原来是一只小猴子！");
      say("g4"); later(function () { SFX.ins45("drum"); SFX.ins45("horn"); }, T(700)); later(function () { // the word goes into the hole of the poster
        in28("ps", gAt(110, 118, 0.94, '<g class="pop28">' + pst45({}) + "</g>")); in28("fx", '<g id="wm">' + R30(-59, -19, 118, 38, 6, "#FFE98A", "#E08A00", 4) + tt9("monkey", 0, 9, 27, K19, 800) + "</g>"); run37(T(900), function (u) { pos40("wm", 330 + (134 - 330) * es39(u), 150 + (89 - 150) * es39(u) - 50 * Math.sin(u * 3.14), 1.5 - 0.56 * u); }, function () { in28("fx", ""); SFX.ding(); in28("ps", gAt(110, 118, 0.94, pst45({ word: "monkey" }))); sparkle(134, 90, true); say("g5", all); }); }, T(1900));
    }
    function pl(q, k) { return gAt(q[1], q[2], q[3], '<g class="ska45' + (k % 2 ? " b" : "") + '">' + (/^(Dad|Kim|Mia|Ben)$/.test(q[0]) ? person17(q[0], { arm: "up" }) : pic38(q[0], { arm: "up" })) + "</g>"); }
    function all() {
      st = 4; SFX.cheer(); in28("ps", ""); in28("md", ""); in28("bg", stg45({ open: 1, on: '<path d="M200 34 H400 L560 300 H40Z" fill="#FFF0A8"/>' })); var L = [["Dad", 100, 296, 0.9], ["Kim", 168, 302, 0.9], ["Mia", 424, 302, 0.9], ["Ben", 494, 298, 0.9], ["frog", 214, 322, 0.8], ["pig", 384, 322, 0.8]]; in28("md", L.map(function (q, k) { return '<g id="al' + k + '">' + pl([q[0], 0, 0, q[3]], k) + "</g>"; }).join("") + gAt(300, 286, 1, mky45({ play: 1 })) + '<g id="sd"></g>'); in28("fx", gAt(300, 62, 1, '<g class="pop28">' + snt45({ n: "We", v: "play", end: "!" }, { fs: 46 }) + "</g>")); task("We play!", "大家一起上台！我们一起演奏！");
      run37(T(1200), function (u) { L.forEach(function (q, k) { var x0 = q[1] < 300 ? -80 : 680; pos40("al" + k, x0 + (q[1] - x0) * es39(u), q[2] - 14 * Math.abs(Math.sin(u * 14 + k)), 1); }); });
      say("g6", function () { in28("sd", gAt(300, 326, 0.72, '<g class="ska45">' + snake27({ face: "o" }) + "</g>")); SFX.hop45 && SFX.hop45(); task("We play! I can dance tonight!", "We play 不用加 s，小 S 今晚休息，可以跳舞啦！"); say("g7", function () { if (my !== run) return; open = true; nextBtn(function () { song37(done); }, "Dance the ska ▶ <small>一起跳斯卡舞</small>", true); }); });
    }
    window.__p = function () { return { can: my === run && !S.busy && !open, open: open, X: X, Y: [Y, Y], O: O, w: "one chair", st: st, n: st }; };
  }
