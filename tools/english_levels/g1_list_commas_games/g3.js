  /* ================= game 3: Catch the Hat! Without commas Dino does all three things at once and is a knot ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g67(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = 66, W, st, M = [300, 146], hold = 0;
    world('<g id="bg" pointer-events="none"></g>' + lay59(["mo", "dn", "ov", "ht", "se"]) + '<g id="hw" class="tapc" style="touch-action:none;cursor:grab"></g>' + [0, 1, 2, 3].map(function (i) { return '<g id="t' + i + '"></g>'; }).join("") + lay59(["fly", "fx", "st", "sf"])); in28("st", bar67(8 + r));
    function left() { return (st[1] ? 0 : 1) + (st[2] ? 0 : 1); }
    function drw(o) { o = o || {}; o.tap = 1; var q = sg67(W, st, 300, Y, o); in28("se", q.h); return q.X; }
    function hat(j, u) { var p = htp67(it.id, j, u); in28("ht", p ? gAt(p[0], p[1], 1, sth67(1.1, p[2])) : ""); }
    function sup() { var n = left(), h = ""; for (var i = 0; i < n; i++) h += gAt(M[0] + (i - (n - 1) / 2) * 58, M[1], 0.6, com66(1)); in28("hw", h + hitAt(M[0], M[1], 128, 77)); }
    function item() {
      it = R3[r]; miss = false; W = ["Dino", it.L[0], it.L[1], "and", it.L[2] + "."]; st = { 0: 0, 1: 0, 2: 0, 3: 0 }; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); var P = plc67(it.id); in28("bg", P[0]); in28("ov", P[1]); in28("mo", gAt(33, 256, 0.56, who67("Mo"))); in28("fly", ""); in28("fx", "");
      SFX.sld57(); run37(T(900), function (v) { var p = htp67(it.id, -1, 0), e = es39(v); in28("ht", gAt(mix47(27, p[0], e), mix47(204, p[1], e) - 60 * Math.sin(v * 3.14), 1, sth67(1.1, 360 * e))); }, function () { hat(-1, 0); }); ask("q3_" + it.id);
    }
    function ask(k) { S.over = false; in28("dn", gAt(128, 304, 0.95, knt67(left()))); sup(); var q = drw(); X = [0, 1, 2, 3].map(function (i) { return q[i]; }); X.forEach(function (x, i) { in28("t" + i, ""); if (st[i]) return; in28("t" + i, gap67("p" + i, x, Y)); ends37("p", i, tap); }); S.busy = false; if (k) say(k); }
    function off() { S.busy = true; hold = 0; [0, 1, 2, 3].forEach(function (i) { in28("t" + i, ""); }); in28("hw", ""); }
    // drag a comma into the list, or simply tap the place
    drag60("hw", function () { if (!can28(my, S)) return false; hold = 1; }, function (x, y) { if (!hold || !can28(my, S)) return; var n = left(); in28("hw", (n > 1 ? gAt(M[0], M[1], 0.6, com66(1)) : "") + gAt(x, y - 8, 0.72, com66(1))); }, function (x, y, no) { if (!hold || !can28(my, S)) return; hold = 0; var b = -1, d = 64; if (!no && y < 126) X.forEach(function (q, i) { if (!st[i] && Math.abs(q - x) < d) { d = Math.abs(q - x); b = i; } }); if (b < 0) return sup(); tap(b); });
    function tap(i) { if (!can28(my, S)) return; off(); hush(); note(""); i === 1 || i === 2 ? right(i) : bad(i); }
    function right(i) {
      st[i] = 1; SFX.com67(); drw({ pop: 1 }); if (left()) { SFX.boi55(); in28("fx", brs67(128, 250, 0.9)); in28("dn", gAt(128, 304, 0.95, knt67(1))); return later(function () { in28("fx", ""); ask(); }, T(420)); }
      S.over = true; mark(!miss, rcq55(it, "ht-")); st = { 1: 1, 2: 1 }; drw(); ok31("<b>" + it.vt + "</b>"); SFX.chime(); in28("dn", gAt(128, 304, 0.95, knt67(0))); var w = wait60(2, next), tm = it.tm, end = tm[2] + (it.id === "catch" ? 1500 : 1250), j0 = -1; say("a3_" + it.id, w);
      run37(T(end), function (v) { var t = v * end, j = t < tm[0] - 60 ? -1 : t < tm[1] - 60 ? 0 : t < tm[2] - 60 ? 1 : 2, a = j < 0 ? 0 : tm[j] - 60, b = j < 0 ? tm[0] : j < 2 ? tm[j + 1] - 60 : end, u = Math.min(1, Math.max(0, (t - a) / (b - a))); if (j !== j0) { j0 = j; drw({ hl: [1, 2, 4][j] }); snd(it.id, j); } if (j >= 0) in28("dn", act67(it.id, j, u)); hat(j, u); }, function () { if (it.id === "catch") { SFX.cheer(); confetti(30); } w(); });
    }
    function snd(id, j) { if (j < 0) return; var a = id + j; a === "run2" ? SFX.spl67() : a === "slide1" ? SFX.sld57() : a === "dig1" ? SFX.rub55() : a === "run1" || a === "catch1" || a === "dig2" || a === "slide2" ? SFX.boi55() : a === "catch2" ? SFX.fanfare() : SFX.pop39(); if (a === "dig1") [1, 2, 3].forEach(function (i) { later(function () { SFX.rub55(); }, T(200 * i)); }); }
    function next() { fst67(8 + r, 300, 220, function () { confetti(12); later(function () { r++; r < R3.length ? item() : last(); }, T(250)); }); }
    function bad(i) {
      miss = true; var n = left(); st[i] = 1; drw(); SFX.com67();
      later(function () { st[i] = 0; drw(); SFX.boi55();
        run37(T(1000), function (v) { var x, y, a; if (i === 0) { x = 128 + 330 * Math.sin(v * 3.14); y = 256; a = 720 * Math.sin(v * 3.14); } else { x = 128; y = 256 - 96 * Math.abs(Math.sin(v * 6.28)); a = 720 * v; } in28("dn", '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(0) + ')">' + gAt(0, 48, 0.95, knt67(n)) + "</g>"); in28("fly", gAt(x + 8, y - 84, 0.6, com66(1))); }, function () { SFX.clo55(); later(function () { say(wrong33(i ? "e3_d" : "e3_a"), function () { in28("fly", ""); ask("a3_" + it.id); }); }, T(150)); }); }, T(260));
    }
    function last() { S.busy = true; ["se", "ht", "ov", "fx", "mo", "dn"].forEach(function (k) { in28(k, ""); }); in28("bg", bch67(gAt(250, 304, 1.1, who67("Mo") + gAt(0, -86, 1.15, hat60())) + gAt(380, 304, 1.05, who67("Dino", { up: 1 })) + gAt(496, 304, 0.95, bot67({ L: [-42, -84], R: [42, -84] })) + gAt(110, 304, 0.95, who67("Mia", { up: 1, f: "laugh" })))); confetti(40); SFX.fanfare(); say("fin3", function () { later(done, T(400)); }); }
    pn31("<b>Put in the commas!</b>", "没有逗号，Dino 就把三个动作一起做，打成了结！把逗号拖到（或点）黄色空格，帮 Dino 追帽子！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("a3_" + it.id); });
    window.__c = function () { var o = [0, 1, 2, 3].filter(function (i) { return !st[i]; }); return { can: can28(my, S), X: o.map(function (i) { return X[i]; }), Y: o.map(function () { return Y; }), O: o, w: !st[1] ? 1 : 2, W: [1, 2].filter(function (i) { return !st[i]; }), M: M, r: r, over: S.over, id: it.id, n: "a3_" + it.id }; };
    item();
  }
  function open3g67(cb) {
    var P = plc67("run"), q = sg67(["Dino", "runs", "jumps", "and", "swims."], { 0: 0, 1: 0, 2: 0, 3: 0 }, 300, 66, { tap: 1 }); world(P[0] + lay59(["mo", "dn", "ht", "tl", "hd", "st"])); in28("st", bar67(8)); in28("mo", gAt(60, 304, 0.95, who67("Mo") + gAt(0, -86, 1.15, hat60())));
    opn60("i3", 2, [[300, function () { SFX.sld57(); in28("mo", gAt(60, 304, 0.95, who67("Mo"))); run37(T(1300), function (v) { var e = es39(v); in28("ht", gAt(mix47(60, 512, e), mix47(222, 262, e) - 90 * Math.sin(v * 3.14), 1, sth67(1.1, 360 * e))); }); }], [1900, function () { SFX.boi55(); in28("dn", gAt(180, 304, 0.95, knt67(2))); }], [3300, function () { SFX.pop39(); in28("tl", q.h + gAt(271, 146, 0.6, com66(1)) + gAt(329, 146, 0.6, com66(1))); }], [3700, function () { swp67([q.X[0], q.X[1], q.X[2], q.X[3]], 72); }]], cb);
  }
