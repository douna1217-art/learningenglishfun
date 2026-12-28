  /* ================= game 1: Split It! Two words are stuck together, and Bolt brought the wrong thing. The comma splits it ================= */
  function stk67(k) { return k === "jellyfish" ? bkt67({}) : gAt(0, 0, 1.05, fod67(k)); }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g67(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = 66, W, st, XS = 282, XT = 430, FY = 296, BX = 538;
    world('<g pointer-events="none">' + bch67(blk67(346, 296, 1)) + "</g>" + lay59(["pe", "bo", "fd", "se"]) + [0, 1, 2, 3].map(function (i) { return '<g id="t' + i + '"></g>'; }).join("") + lay59(["fly", "fx", "st", "sf"])); in28("st", bar67(r));
    function drw(o) { var q = sg67(W, st, 300, Y, { tap: 1, pop: o && o.pop }); in28("se", q.h); return q.X; }
    function person(o) { in28("pe", gAt(62, 304, 0.94, who67(it.who, o)) + (o && o.nob ? "" : tho67(140, 146, 210, 74, it.L.map(function (t, i) { return gAt(76 + i * 64, 174, 0.62, fod67(t)); }).join(""), 74, 190))); }
    function bolt(x, o) { in28("bo", gAt(x, 304, 0.94, bot67(o))); }
    function food(h) { in28("fd", h + gAt(XT, FY, 0.95, fod67(it.L[2]))); }
    function item() { it = R1[r]; miss = false; W = [it.a, it.L[0], it.L[1], "and", it.L[2] + "."]; st = { 0: 0, 1: 0, 2: it.pre ? 1 : 0, 3: 0 }; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); idle(); ask("q1_" + it.id); }
    function idle() { person(); bolt(BX); food(gAt(XS, FY, 1, stk67(it.st))); in28("fly", ""); in28("fx", ""); }
    function ask(k) { S.over = false; var q = drw(); X = [0, 1, 2, 3].map(function (i) { return q[i]; }); X.forEach(function (x, i) { in28("t" + i, ""); if (!st[i]) in28("t" + i, gap67("p" + i, x, Y)); if (!st[i]) ends37("p", i, tap); }); S.busy = false; if (k) say(k); }
    function off() { S.busy = true; [0, 1, 2, 3].forEach(function (i) { in28("t" + i, ""); }); }
    function tap(i) { if (!can28(my, S)) return; off(); hush(); note(""); i === 1 || i === 2 ? right(i) : bad(i); }
    // the comma lands in the list, and at once the thing falls into two things
    function right(i) {
      st[i] = 1; SFX.com67(); drw({ pop: 1 }); var all = st[1] && st[2], w; if (all) { S.over = true; mark(!miss, rcq55(it, "sp-")); st = { 1: 1, 2: 1 }; drw(); ok31("<b>" + it.vt + "</b>"); w = wait60(2, next); say("a1_" + it.id, w); }
      function end() { if (all) { person({ up: 1, f: "laugh", nob: 1 }); SFX.cheer(); later(w, T(500)); } else ask(); }
      if (i === 2) { SFX.pop39(); return run37(T(420), function (v) { in28("fd", gAt(XS, FY, 1, S.sp ? "" : stk67(it.st)) + (S.sp || "") + gAt(XT, FY - 34 * Math.sin(v * 3.14), 0.95, fod67(it.L[2]))); }, function () { end(); }); }
      it.st === "jellyfish" ? fetch(end) : split(end);
    }
    function two(d) { return gAt(XS - 12 - d, FY, 0.95, fod67(it.L[0])) + gAt(XS + d, FY, 0.95, fod67(it.L[1])); }
    function split(end) {
      var h = it.st === "cornbread" ? 40 : 60; run37(T(300), function (v) { in28("fly", gAt(XS, mix47(90, FY - h, v * v), 0.8, com66(1))); }, function () {
        in28("fly", ""); in28("fx", brs67(XS, FY - 40, 0.9)); SFX.poof(); var d1 = 50; run37(T(520), function (v) { food('<g>' + two(d1 * es39(v)) + "</g>"); if (v > 0.5) in28("fx", ""); }, function () { in28("fx", ""); S.sp = two(d1); end(); }); });
    }
    // the jellyfish is a friend: Bolt carries the bucket away and brings a jar of jelly and a fish
    function fetch(end) {
      in28("fx", brs67(XS, FY - 60, 1)); SFX.poof(); function bk(x, u) { return gAt(x, 304 - 5 * Math.abs(Math.sin(u * 19)), 0.94, bot67({ L: [-44, -64], R: [30, -18] })); }
      run37(T(420), function (v) { bolt(mix47(BX, XS + 74, v), {}); if (v > 0.5) in28("fx", ""); }, function () { in28("fx", ""); SFX.pop39(); food("");
        run37(T(720), function (v) { var x = mix47(XS + 74, 700, v * v); in28("bo", bk(x, v)); in28("fly", gAt(x - 41, 304 - 60 + 74, 0.74, bkt67({ f: v < 0.5 ? "o" : "" }))); }, function () { in28("fly", "");
          run37(T(620), function (v) { var x = mix47(700, XS - 6, es39(v)); in28("bo", gAt(x, 304, 0.94, bot67({ L: [-46, -58], R: [46, -58] }))); in28("fly", gAt(x - 43, 304 - 58, 0.62, fod67("jelly")) + gAt(x + 43, 304 - 58, 0.62, fod67("fish"))); }, function () { in28("fly", ""); SFX.plop34(); food(two(50)); run37(T(420), function (v) { bolt(mix47(XS, BX, v), {}); }, end); }); }); });
    }
    function next() { fst67(r, XS, 200, function () { confetti(12); S.sp = ""; later(function () { r++; r < R1.length ? item() : last(); }, T(250)); }); }
    // no comma belongs there: it springs back and lands on a head
    function bad(i) {
      miss = true; var k = i === 0 ? "e1_a" : it.pre ? "e1_s" : "e1_d", x0 = X[i]; st[i] = 1; drw(); SFX.com67();
      later(function () { st[i] = 0; drw(); bnc67(x0, Y, BX, 172, function () { person({ f: "o" }); in28("fly", ""); var xx = BX, yy = 172;
        in28("fly", gAt(xx, yy, 0.7, com66(1))); say(wrong33(k), function () { run37(T(420), function (v) { in28("fly", '<g transform="translate(' + (xx + -40 * v).toFixed(1) + " " + (yy + 130 * v * v).toFixed(1) + ") rotate(" + (160 * v).toFixed(0) + ') scale(.7)">' + com66(1) + "</g>"); }, function () { in28("fly", ""); person(); ask("a1_" + it.id); }); }); }); }, T(260));
    }
    function last() { S.busy = true; ["fd", "se", "pe", "bo", "fx"].forEach(function (k) { in28(k, ""); }); in28("fd", gAt(346, 300, 1, row67(["jelly", "fish", "bread", "corn"], 62, 0.72)) + gAt(70, 306, 0.94, bkt67({}))); in28("bo", gAt(346, 246, 1, "") + [["Mia", 150], ["Ben", 214], ["Grandma", 480], ["Dad", 556]].map(function (p) { return gAt(p[1], p[1] < 300 ? 274 : 300, 0.92, who67(p[0], { up: 1, f: "laugh" })); }).join("")); confetti(40); SFX.fanfare(); say("fin1", function () { later(done, T(400)); }); }
    pn31("<b>Tap the place for the comma!</b>", "Bolt 又拿错了！点一个黄色空格，把逗号放进去，分开粘在一起的东西！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("a1_" + it.id); });
    window.__a = function () { var o = [0, 1, 2, 3].filter(function (i) { return !st[i]; }); return { can: can28(my, S), X: o.map(function (i) { return X[i]; }), Y: o.map(function () { return Y; }), O: o, w: !st[1] ? 1 : 2, W: [1, 2].filter(function (i) { return !st[i]; }), r: r, over: S.over, id: it.id, n: "a1_" + it.id, st: st }; };
    item();
  }
  function open1g67(cb) {
    var q = sg67(["Mia wants", "jelly", "fish", "and", "bread."], { 0: 0, 1: 0, 2: 1, 3: 0 }, 300, 66, { tap: 1 });
    world(bch67(blk67(346, 296, 1)) + lay59(["bo", "fd"]) + gAt(62, 304, 0.94, who67("Mia")) + lay59(["tl", "hd", "st"])); in28("st", bar67(0));
    opn60("i1", 0, [[100, function () { run37(T(1500), function (v) { var x = mix47(700, 380, es39(v)); in28("bo", gAt(x, 304 - 5 * Math.abs(Math.sin(v * 15)), 0.94, bot67({ L: [-44, -64], R: [30, -18] })) + gAt(x - 41, 318, 0.74, bkt67({}))); }, function () { in28("bo", gAt(538, 304, 0.94, bot67({}))); in28("fd", gAt(292, 296, 1, bkt67({}))); SFX.spl67(); in28("tl", tt9("?", 130, 190, 54, "#E5324E", 800)); }); }], [2600, function () { SFX.pop39(); in28("tl", q.h); }], [3600, function () { swp67([q.X[0], q.X[1], q.X[3]], 72); }]], cb);
  }
