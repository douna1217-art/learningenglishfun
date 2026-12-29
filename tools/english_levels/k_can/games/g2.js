  /* ================= game 2: Captain's Wheel. The picture at the arrow is what the friend does; all three are true, one is heard ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g75(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, A0 = 0, hold = 0, sx = 0, sy = 0, a0 = 0, tq = "", FY = 262, SX = 102;
    world('<g pointer-events="none" id="bg">' + sky75() + "</g>" + lay59(["sp", "rp", "bk", "fr", "wv", "wh", "w0", "w1", "w2", "ar", "fx"]) + '<g id="en" class="tapc" style="touch-action:none;cursor:grab">' + hitAt(WX75, WY75, 312, 312) + "</g>" + lay59(["st", "sf"])); in28("st", bar69(3 + r)); in28("wv", frw75()); in28("ar", arw75(0));
    var s1 = r > 0 ? 1 : 0, s2 = r > 1 ? 1 : 0;
    function ship() { in28("sp", shi75(s1, s2)); }
    function fr(v, x, y, o, f) { in28("fr", fig75(it.id, v, o)); mv73("fr", x, y === undefined ? FY : y, 0.86, 0, f); }
    function turn(a) { A0 = a; in28("wh", whl75(a)); it.A.forEach(function (v, i) { var p = whp75(a, i), e = $("w" + i); e.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")"); }); }
    function item() { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); ["fx", "bk", "rp"].forEach(function (k) { in28(k, ""); }); in28("ar", arw75(0)); ship(); it.A.forEach(function (v, i) { in28("w" + i, '<circle r="66" fill="#fff"' + s19(K19, 5) + "/>" + pic75(it.id, v, -47, -47, 94, 94)); }); turn(0); fr("stand", 56); tq = "q2_" + it.id; ask(); }
    function ask() { S.busy = false; ask69(my, S, tq); }
    function ang(x, y) { return Math.atan2(y - WY75, x - WX75) * 180 / Math.PI; }
    // the picture nearest to an angle
    function near(t) { var b = 0, m = 999; [0, 1, 2].forEach(function (i) { var d = Math.abs(((A0 + i * 120 - t) % 360 + 540) % 360 - 180); if (d < m) { m = d; b = i; } }); return b; }
    drag60("en", function (x, y) { if (!can28(my, S)) return false; hold = 1; sx = x; sy = y; a0 = A0; }, function (x, y) { if (!hold || !can28(my, S) || Math.abs(x - sx) + Math.abs(y - sy) < 14) return; var d = ((ang(x, y) - ang(sx, sy)) % 360 + 540) % 360 - 180; if (Math.abs(a0 + d - A0) > 14) SFX.clk75(); turn(a0 + d); }, function (x, y, no) { if (!hold) return; hold = 0; if (no || !can28(my, S)) return; var tp = Math.abs(x - sx) + Math.abs(y - sy) < 14; if (!tp && Math.abs(A0 - a0) < 25) return turn(a0); go(near(tp ? ang(x, y) : 180)); });
    function go(i) {
      S.busy = true; hush(); note(""); var a = A0, d = ((180 - i * 120 - a) % 360 + 540) % 360 - 180; SFX.crk73(); run37(T(160 + Math.abs(d) * 4), function (u) { turn(a + d * es39(u)); }, function () { SFX.clo55(); in28("ar", arw75(1)); it.A[i] === it.w ? right() : wrong(it.A[i]); });
    }
    function rope(x1, y1) { in28("rp", '<path d="M' + x1.toFixed(1) + " " + y1.toFixed(1) + " Q" + (SX + 14) + " 238 " + (SX + 10) + " 214 V" + 126 + '" fill="none"' + s19(K19, 9) + '/><path d="M' + x1.toFixed(1) + " " + y1.toFixed(1) + " Q" + (SX + 14) + " 238 " + (SX + 10) + ' 214 V126" fill="none"' + s19("#F0D49A", 4) + "/>"); }
    function right() {
      var n = wait60(3, next), id = it.id; mark(!miss, rcq55(it, "cw-")); yes75(id, it.w); say("a2_" + id, n); in28("fx", sen75(id, it.w, 140, 288, 0.5)); snd75(it.w);
      function end() { SFX.cheer(); confetti(18); fst69(3 + r, 140, 120, n); later(n, T(700)); }
      if (id === "dog") { fr("run", 60, FY, { rope: 1 }); return run37(T(1500), function (u) { var x = mix47(60, 222, u); mv73("fr", x, FY, 0.86); rope(x - 57, FY - 29); s1 = Math.max(0.02, u); ship(); }, function () { in28("rp", ""); fr("stand", 222); s1 = 1; ship(); end(); }); }
      if (id === "monkey") { fr("run", 56); return run37(T(300), function (u) { mv73("fr", mix47(56, SX - 4, u), FY, 0.86); }, function () { fr("climb", SX - 4, FY, { bare: 1 }); run37(T(1300), function (u) { mv73("fr", SX - 4, mix47(FY, 150, u), 0.86); if (u > 0.6) { s2 = Math.max(0.02, (u - 0.6) / 0.4); ship(); } }, function () { s2 = 1; ship(); end(); }); }); }
      fr("run", 56); run37(T(500), function (u) { mv73("fr", mix47(56, 232, u), FY, 0.86); }, function () { fr("jump", 232, FY, { still: 1, bare: 1 }); var k = 0; (function up() { if (k++ === 3) { fr("stand", 232); return end(); } SFX.bel75(); run37(T(480), function (u) { mv73("fr", 232, FY + 22 - 4 * 26 * u * (1 - u), 0.86); }, up); })(); });
    }
    // a wrong picture is true as well: the friend does it, but the sail stays where it is
    function wrong(v) {
      miss = true; no75(); var id = it.id, n = wait60(2, function () { in28("bk", ""); in28("fx", ""); in28("ar", arw75(0)); fr("stand", 56); run37(T(260), function (u) { turn(A0 + (Math.round(A0 / 120) * 120 - A0) * u); }); tq = "r2_" + id; ask(); }); say("y_" + id + "_" + v, n); snd75(v);
      if (v === "run") { fr("run", 56); return run37(T(1000), function (u) { mv73("fr", mix47(56, 236, u), FY, 0.86); }, function () { SFX.bom57(); in28("fx", sts73(236, 132)); fr("run", 236, FY, {}, 1); run37(T(900), function (u) { mv73("fr", mix47(236, 56, u), FY, 0.86, 0, 1); }, n); }); }
      if (v === "jump") { in28("bk", gAt(214, FY + 2, 0.72, brl74({ cloth: 0 }))); fr("jump", 56, FY, { still: 1, bare: 1 }); SFX.boi55(); return run37(T(800), function (u) { var p = arcp([56, FY], [214, FY - 34], u, 60); mv73("fr", p[0], p[1], 0.86); }, function () { SFX.bom57(); fr("stand", 214, FY - 34); in28("fx", sts73(214, 116)); later(n, T(1000)); }); }
      if (v === "eat") { fr("eat", 56); return later(n, T(1700)); }
      fr("jump", 56, FY, { still: 1, bare: 1 }); SFX.whoosh(); run37(T(600), function (u) { var p = arcp([56, FY], [70, 336], u, 50); mv73("fr", p[0], p[1], 0.86); }, function () { SFX.spl68(); in28("fr", ""); in28("fx", '<g id="sw"></g>'); in28("sw", fig75("dog", "swim")); run37(T(1500), function (u) { mv73("sw", mix47(70, 210, u), 318, 0.8); }, n); });
    }
    function next() { later(function () { r++; r < R2.length ? item() : last(); }, T(500)); }
    function last() { S.busy = true; ["en", "wh", "w0", "w1", "w2", "ar", "sp", "fr", "bk", "rp", "wv", "fx"].forEach(function (k) { in28(k, ""); }); SFX.fanfare(); confetti(30); run37(T(2600), function (u) { in28("bg", sea74(gAt(mix47(120, 300, es39(u)), 226, 0.86, shp74({ s1: 1, s2: 1, flag: 1, h: crw75(0) })), { isle: mix47(660, 560, u), ik: 0.5 + 0.35 * u })); }); say("fin2", function () { later(done, T(400)); }); }
    pnl69("听一听要做什么，点一点轮子上的图（转动轮子也行）！", my, S, function () { ask69(my, S, tq); });
    window.__b = function () { var P = [0, 1, 2].map(function (i) { return whp75(A0, i); }); return hk73(S, my, P.map(function (p) { return p[0]; }), P.map(function (p) { return p[1]; }), it.A, { w: it.w, r: r, id: it.id, a: A0 }); };
    item();
  }
  function sky75() { return R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(250, 60, 0.5, "#fff") + wvs74(232, "#4FB0EA", "#1F7FC0"); }
  function shi75(a, b) { return gAt(102, 262, 0.95, shp74({ s1: a, s2: b })); }
  function frw75() { return wvs74(306, "#2F93D6", "#1F6FB0"); }
  function open2g75(cb) {
    world('<g pointer-events="none" id="bg">' + sky75() + "</g>" + lay59(["sp", "fr", "wv", "wh", "w0", "w1", "w2", "ar", "st"])); in28("st", bar69(3)); in28("sp", shi75(0, 0)); in28("wv", frw75()); in28("fr", gAt(56, 262, 0.7, cap74("point")));
    opn60("i2", 1, [[2900, function () { SFX.chime(); in28("wh", '<g class="pop69">' + whl75(-90) + "</g>"); in28("ar", arw75(0)); }], [4300, function () { SFX.crk73(); run37(T(900), function (u) { in28("wh", whl75(-90 + 90 * es39(u))); }); }], [5400, function () { in28("fr", ""); in28("fr", fig75("dog", "stand")); mv73("fr", 56, 262, 0.86); SFX.pop39(); R2[0].A.forEach(function (v, i) { var p = whp75(0, i); in28("w" + i, gAt(p[0], p[1], 1, '<g class="pop69"><circle r="66" fill="#fff"' + s19(K19, 5) + "/>" + pic75("dog", v, -47, -47, 94, 94, { still: 1 }) + "</g>")); }); }]], cb);
  }
