  /* ================= game 4: The Walking Boxes. Three boxes walk through the shop, now and then they all stand stiff; the child catches the right friend ================= */
  var GR91 = ["duck", "monkey", "mouse"], LL91 = ["robot", "teddy", "ball", "", "", "", "", "", ""], NT91 = [["duck", "star"], ["car", "blocks"], ["drum", "train"]];
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g91(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = [], P = {}, B = {}, L = null, wk = -1, pos = 0, spd = 0;
    world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["p0", "p1", "p2"]) + hits69(3) + '<g pointer-events="none">' + dor91(0) + dor91(1) + "</g>" + lay59(["fly", "fx", "st", "sf"])); in28("st", bar69(9 + r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function toys(n) { var A = LL91.slice(), i; for (i = 0; i < n * 2; i++) A[3 + i] = NT91[i >> 1][i % 2]; return A; }
    function shop(L) { in28("bg", shp90({ t: "eve", L: L || toys(r) })); }
    function inn(w) { return it.k === "in" ? w === it.w : w !== it.w; }
    function gi(w) { return "p" + it.A.indexOf(w); }
    function fig(w, walk, o) { in28(gi(w), grp91(w, inn(w), walk, o)); }
    function item() { it = R4[r]; r = ["one", "two", "three"].indexOf(it.id); miss = false; title(GAMES[3], (r + 1) + " / 3"); note(""); in28("fx", ""); in28("fly", ""); shop(); wk = -1; pos = 0; it.A.forEach(function (w, i) { B[w] = [40, 285, 530][i]; P[w] = B[w]; in28("t" + i, hitAt(0, -72, wid91(w, inn(w)), 150)); }); S.X = X = [0, 0, 0]; S.Y = Y = [248, 248, 248]; it.A.forEach(function (w, i) { X[i] = P[w]; }); mov(1); enter(ask); }
    function mv(w, x, y, rot) { P[w] = x; var i = it.A.indexOf(w); mv73("p" + i, x, y || 320, 1, rot || 0); mv73("t" + i, x, 320, 1); X[i] = Math.max(16, Math.min(584, x)); }
    function mov(on) { if (on === wk) return; wk = on; it.A.forEach(function (w) { fig(w, on); }); }
    // they come in through the left door
    function enter(cb) { it.A.forEach(function (w) { mv(w, B[w] - 700); }); SFX.stp61 && SFX.stp61(); run37(T(1300), function (u) { it.A.forEach(function (w) { mv(w, B[w] - 700 * (1 - u)); }); }, cb); }
    function away(cb) { var a = {}; it.A.forEach(function (w) { a[w] = P[w]; }); mov(1); run37(T(800), function (u) { it.A.forEach(function (w) { mv(w, a[w] + 760 * u * u); }); }, cb); }
    // 3.6 s walking, 1.5 s stiff, round and round through both doors
    function start() {
      if (L) L.on = 0; var g1 = -1, a = {}; it.A.forEach(function (w) { a[w] = P[w]; }); var d = 0;
      L = lop55(function (g, h) { if (!$("p0")) { h.on = 0; return; } var t = g % 5100, w8 = t < 3600; if (g1 < 0) g1 = g; if (w8) d += (g - g1) * 0.045; g1 = g; mov(w8 ? 1 : 0); it.A.forEach(function (w) { mv(w, ((a[w] + d + 68) % 735 + 735) % 735 - 68); }); });
    }
    function ask() { start(); S.busy = false; ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap91(); if (L) L.on = 0; mov(0); it.A[i] === it.w ? right() : wrong(it.A[i]); }
    // the wrong box trots away through the door, giggles, and comes back
    function wrong(w) {
      miss = true; no69(); inn(w) ? SFX.plp91() : SFX.pop91(); var x = P[w], x0 = x, tr = 0; run37(T(300), function (u) { mv(w, x, 320 - 26 * Math.sin(u * 3.14)); }, function () {
        fig(w, 1); SFX.gig55(); var q = 0; later(function () { if (tr !== 9) go(); }, T(900)); function go() { tr = 1; run37(T(1000), function (u) { mv(w, mix47(x0, 760, u * u), 320 - 8 * Math.abs(Math.sin(u * 20))); }, function () { tr = 2; run37(T(1100), function (u) { mv(w, mix47(-160, x0, es39(u)), 320 - 8 * Math.abs(Math.sin(u * 20))); }, function () { fig(w, 0); tr = 9; if (q) fin(); }); }); }
        function fin() { wk = -1; mov(1); ask(); } say(it.X[w], function () { q = 1; if (tr === 9) fin(); });
      });
    }
    function right() {
      var w = it.w, n = wait60(3, next), T0 = NT91[r], c = Math.max(150, Math.min(450, P[w])), x0 = P[w], on = 1, A0 = Object.assign({}, P); mark(!miss, rcq55(it, "ps-"));
      run37(T(260), function (u) { mv(w, mix47(x0, c, es39(u))); it.A.forEach(function (z) { if (z !== w) mv(z, A0[z] + (c - x0) * es39(u)); }); }, function () {
        inn(w) ? SFX.plp91() : SFX.pop91(); fig(w, 0, { open: 1, toy: T0[0] }); yes91(it); SFX.chime(); confetti(14); in28("fx", tag91(it, 300, 50, 0.86)); say("a4_" + it.id, n); fst69(9 + r, c, 200, n);
        later(function () { SFX.whoosh(); fig(w, 0, { open: 1 }); in28("fly", '<g id="y0">' + toy90(T0[0]) + '</g><g id="y1">' + toy90(T0[1]) + "</g>"); var Q = [0, 1].map(function (j) { var s = 3 + r * 2 + j; return s < 5 ? [196 + 76 * (s + 0.5), 82] : [196 + 95 * (s - 4.5), 168]; }), bx = c + (inn(w) ? 0 : -44); run37(T(1000), function (u) { [0, 1].forEach(function (j) { var v = es39(Math.max(0, Math.min(1, u * 1.3 - j * 0.3))); mv73("y" + j, mix47(bx, Q[j][0], v), mix47(236, Q[j][1], v) - 70 * Math.sin(v * 3.14), 0.8, 360 * v); }); }, function () { SFX.tap91(); in28("fly", ""); shop(toys(r + 1)); on = 0; mv(w, c); later(n, T(500)); }); lop55(function (g, h) { if (!on || !$("p0")) { h.on = 0; return; } mv(w, c, 320 - 10 * Math.abs(Math.sin(g / 130))); }); }, T(1100));
      });
    }
    function next() { in28("fx", ""); away(function () { r++; r < R4.length ? item() : last(); }); }
    // the shelves are full, the friends climb out: the shop is ready
    function last() {
      S.busy = S.over = true; if (L) L.on = 0; r = 3; ["p0", "p1", "p2", "fly", "fx"].forEach(function (k) { in28(k, ""); mv73(k, 0, 0, 1); }); shop(toys(3)); in28("p0", gAt(180, 318, 1, act72("clap", "monkey", { bare: 1 })) + gAt(300, 318, 1.24, dck62({ laugh: 1 })) + gAt(420, 318, 1.35, mou91())); SFX.fanfare(); confetti(40); say("fin4", function () { later(function () { fre91(done); }, T(600)); });
    }
    pnl69("听一听，点一点一个小伙伴！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__d = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  // the two doors of the shop at the sides, with red curtains; whoever walks through them is hidden behind the curtain
  function dor91(s) { var x = s ? 556 : -10; return R30(x, 176, 54, 170, 0, "#C93A4C", K19, 5) + [12, 26, 40].map(function (d) { return '<path d="M' + (x + d) + ' 186 V340"' + s19("#8E2234", 4) + "/>"; }).join("") + R30(x - 6, 168, 66, 14, 5, "#C98A4B", K19, 4); }
  function open4g91(cb) {
    world('<g pointer-events="none">' + shp90({ t: "eve", L: LL91 }) + "</g>" + lay59(["cw"]) + '<g pointer-events="none">' + dor91(0) + dor91(1) + "</g>" + lay59(["st"])); in28("st", bar69(9)); in28("cw", '<g id="cc">' + gAt(0, 0, 0.95, box90({ feet: "m", walk: 1, c: 0, s: "ball" })) + gAt(-160, 0, 0.85, box90({ feet: "d", walk: 1, c: 1 })) + gAt(-300, 0, 0.7, box90({ feet: "u", walk: 1, c: 2, s: "car" })) + "</g>"); SFX.stp61 && SFX.stp61(); run37(T(3600), function (u) { mv73("cc", mix47(-60, 470, u), 320, 1); }, function () { in28("cc", in90s()); });
    function in90s() { return gAt(0, 0, 0.95, box90({ feet: "m", c: 0, s: "ball" })) + gAt(-160, 0, 0.85, box90({ feet: "d", c: 1 })) + gAt(-300, 0, 0.7, box90({ feet: "u", c: 2, s: "car" })); }
    opn60("i4", 3, [[1700, function () { SFX.gig55(); }]], cb);
  }
  /* ---- free: Everybody In! Every tap on a friend: in, out, in. The box gets fuller and fatter; the big yellow sign starts the song ---- */
  var FR91 = ["monkey", "duck", "rabbit", "mouse"], FX91 = [76, 226, 374, 524];
  function fri91(w, v) { return w === "duck" ? gAt(0, 0, 1.3, dck62({ laugh: v ? 1 : 0 })) : w === "mouse" ? gAt(0, 0, 1.6, mou91()) : gAt(0, 0, 0.96, act72(v || "stand", w, v ? { bare: 1 } : { bare: 1, still: 1 })); }
  function yin91(w) { return w === "duck" ? 238 : w === "mouse" ? 248 : w === "monkey" ? 246 : 258; }
  function fre91(done) {
    run++; var my = run, S = { busy: true }, I = [0, 0, 0, 0], M = [0, 0, 0, 0], n = 0, X = FX91.concat([500]), Y = [250, 250, 250, 250, 78]; title(GAMES[3], "🎁");
    world('<g pointer-events="none">' + shp90({ t: "eve", L: ["robot", "teddy", "ball", "", "", "", "", "", ""] }).replace(/$/, "") + bgb91() + "</g>" + lay59(["b0", "b1", "b2", "b3", "bf", "f0", "f1", "f2", "f3"]) + hits69(5) + '<g pointer-events="none"><g class="glo91">' + R30(410, 20, 180, 112, 18, "#FFE14D", K19, 7) + tt9("🎹 Song ▶", 500, 88, 34, "#1E2A4A", 800) + "</g></g>");
    function draw(i) { in28("b" + i, I[i] ? fri91(FR91[i]) : ""); in28("f" + i, I[i] ? "" : fri91(FR91[i])); mv73("b" + i, FX91[i], yin91(FR91[i]), 1); mv73("f" + i, FX91[i], 322, 1); in28("bf", bgf91(I[0] + I[1] + I[2] + I[3])); }
    FR91.forEach(function (w, i) { draw(i); in28("t" + i, hitAt(FX91[i], 242, 148, 172)); ends37("t", i, function () { hop(i); }); }); in28("t4", hitAt(500, 76, 196, 150)); ends37("t", 4, function () { if (!can28(my, S)) return; S.busy = S.over = true; hush(); SFX.fanfare(); end91(done); });
    // a high jump over the rim: the friends jump each for themselves, also at the same time
    function hop(i) {
      if (!can28(my, S) || M[i]) return; M[i] = 1; n++; S.tk = (S.tk || 0) + 1; var to = I[i] ? 0 : 1, w = FR91[i], a = to ? 322 : yin91(w), b = to ? yin91(w) : 322, done1 = 0; SFX.tap91();
      run37(T(520), function (u) { var y = mix47(a, b, u) - (w === "mouse" ? 90 : 124) * Math.sin(u * 3.14), be = to ? u > 0.5 : u < 0.5; if (be !== !!I[i]) { I[i] = be ? 1 : 0; draw(i); } if (u > (to ? 0.85 : 0.2) && !done1) { done1 = 1; to ? SFX.plp91() : SFX.pop91(); } mv73((I[i] ? "b" : "f") + i, FX91[i], y, 1); }, function () { I[i] = to; draw(i); M[i] = 0; if (to && I[0] + I[1] + I[2] + I[3] === 4) { SFX.gig55(); confetti(16); } });
    }
    S.busy = false; pnl69("点一点小伙伴，看看会怎么样！点黄色的大牌子，一起唱歌！", my, S, function () { ask69(my, S, "free"); }); ask69(my, S, "free");
    window.__d = function () { return hk73(S, my, X, Y, FR91.concat(["song"]), { w: "song", fr: 0, on: n, sp: I.join(""), mv: M.join(""), r: -1 }); };
  }
