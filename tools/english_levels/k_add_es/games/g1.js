  /* ================= game 1: Cake Train. What is picked rides on the little train through the steam to the cook, and the cake grows ================= */
  var CK79 = [450, 202], TX79 = [42, 244], WG79 = 94;
  function bg1g79() { return kit79() + '<g id="cook"></g>' + ovn79(236) + top79() + rai79(); }
  // the arm of the cook that holds the brush
  function arm79(x, y, X, Y) { var d = "M" + x + " " + y + " Q" + ((x + X) / 2 + 6) + " " + (Math.max(y, Y) + 12) + " " + X.toFixed(1) + " " + Y; return '<path d="' + d + '" fill="none"' + s19("#3E2410", 19) + '/><path d="' + d + '" fill="none"' + s19("#8A5A34", 13) + '/><circle cx="' + X.toFixed(1) + '" cy="' + Y + '" r="9" fill="#8A5A34"' + s19("#3E2410", 3) + "/>"; }
  function coo79(v, r) { in28("cook", '<g transform="translate(542 240) rotate(' + (r || 0).toFixed(1) + ')">' + cok78(v === "one" ? "stand" : v || "stand", { still: !v || v === "one" }) + "</g>"); }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g79(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false;
    world('<g pointer-events="none">' + bg1g79() + "</g>" + lay59(["tr", "sm", "ck", "ov", "lt", "a0", "a1", "a2", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(r)); in28("sm", stm79(236, 146)); [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(XF75[i], 256, 190, 148)); ends37("t", i, tap); });
    function cake(s) { in28("ck", gAt(CK79[0], CK79[1], 1, cak79(s))); }
    function train(h, x) { in28("tr", trn79(h)); mv73("tr", x == null ? TX79[0] : x, 188, 1); }
    function put(i) { in28("a" + i, grp79(it.A[i], { k: 1 })); mv73("a" + i, XF75[i], 312, kg79(it.A[i])); }
    function item(old) { it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); ["fx", "ov", "lt"].forEach(function (k) { in28(k, ""); }); cake(r); coo79(); train(""); it.A.forEach(function (w, i) { put(i); }); if (old) SFX.pop39(); ask(); }
    function ask() { S.busy = false; ask69(my, S, "q1_" + it.id); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); in28("lt", ""); SFX.pop(); ride(i, function () { it.A[i] === it.w ? right(i) : wrong(i); }); }
    // onto the wagon, toot, through the steam to the cook
    function ride(i, cb) {
      var w = it.A[i], k = kg79(w), h = gAt(0, 0, k * 0.62, grp79(w, { k: 1 })), n = 0;
      run37(T(420), function (u) { mv73("a" + i, mix47(XF75[i], TX79[0] + WG79, u), mix47(312, 174, es39(u)) - 40 * Math.sin(u * 3.14), k * mix47(1, 0.62, u)); }, function () {
        in28("a" + i, ""); train(h); SFX.toot79(); run37(T(1150), function (u) { mv73("tr", mix47(TX79[0], TX79[1], es39(u)), 188 - (Math.floor(u * 18) % 2), 1); if (u * 8 > n) { n++; SFX.chu79(); } }, function () { train("", TX79[1]); cb(h); });
      });
    }
    function back() { run37(T(500), function (u) { mv73("tr", mix47(TX79[1], TX79[0], u), 188, 1); }); }
    // how it looks when the cook tries the wrong thing
    function odd(w) {
      var f = function (y, h) { return gAt(0, y, 1, h); };
      if (it.w === "dish") return w === "dishes" ? [0, 1, 2].map(function (j) { return f(-j * 13, thg78("dish", { flat: 1 })); }).join("") + f(-38, tin79()) : thg78("peach") + f(-46, tin79());
      if (it.w === "peaches") return cak79(1) + (w === "peach" ? f(-86, thg78("peach")) : '<g transform="translate(0 -78) rotate(12)">' + thg78("brush", { k: 1 }) + "</g>");
      return w === "cups" ? cak79(2) + [0, 1, 2].map(function (j) { return f(-104 - j * 20, gAt(0, 0, 0.62, thg78("cup"))); }).join("") : cak79(2) + [["#7A3FB8", -18], ["#E5324E", -46], ["#2F7FD9", -70]].map(function (q, j) { var a = [38, 27, 16][j]; return '<path d="M' + -a + " " + q[1] + " q" + a / 2 + " 14 " + a + " 0 t" + a + ' 0" fill="none"' + s19(q[0], 3) + "/>"; }).join("");
    }
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], k = kg79(w); SFX.boi55(); in28("ck", ""); in28("ov", odd(w)); mv73("ov", CK79[0], CK79[1], 1);
      run37(T(1300), function (u) { mv73("ov", CK79[0], CK79[1], 1, 6 * Math.sin(u * 25) * (0.4 + u)); coo79("", 7 * Math.sin(u * 25)); }, function () {
        SFX.poof(); in28("ov", ""); cake(r); coo79(); back(); in28("a" + i, grp79(w, { k: 1 })); run37(T(480), function (u) { mv73("a" + i, mix47(CK79[0], XF75[i], u), mix47(150, 312, u) - 60 * Math.sin(u * 3.14), k * mix47(0.62, 1, u)); }, function () { put(i); both79(it, i, XF75, ask); });
      });
    }
    function right(i) {
      var w = it.w, n = wait60(3, next); mark(!miss, rcq55(it, "ps-")); yes79(w); say("a1_" + it.id, n); in28("ov", grp79(w, { k: 1 }));
      run37(T(450), function (u) { mv73("ov", mix47(TX79[1] + WG79, CK79[0], u), mix47(172, w === "dish" ? 200 : 130, u) - 50 * Math.sin(u * 3.14), 0.75); }, function () {
        if (w === "brush") { in28("ov", thg78("brush", { k: 1 })); coo79("one"); SFX.rub55(); return run37(T(1100), function (u) { var x = CK79[0] - 42 + 34 * (1 - Math.cos(u * 9.4)), y = CK79[1] - 26; mv73("ov", x, y, 0.8, 100); in28("fx", arm79(526, 172, x + 47, y + 9)); if (Math.floor(u * 6) % 2 && Math.random() < 0.1) SFX.rub55(); }, grow); } grow();
      });
      function grow() { in28("ov", ""); SFX.chime(); SFX.pop39(); coo79("clap"); in28("ck", ""); in28("ov", cak79(r + 1)); in28("fx", tag79(w, 250, 66, 0.9) + shn69(CK79[0] - 52, 110) + shn69(CK79[0] + 50, 130)); confetti(18); fst69(r, CK79[0], 110, n); run37(T(600), function (u) { mv73("ov", CK79[0], CK79[1], 1 + 0.16 * Math.sin(u * 3.14)); }, function () { in28("ov", ""); cake(r + 1); back(); later(n, T(500)); }); }
    }
    function next() { later(function () { r++; r < R1.length ? item(1) : last(); }, T(350)); }
    function last() { S.busy = S.over = true; in28("fx", ""); [0, 1, 2].forEach(function (i) { in28("a" + i, ""); }); SFX.fanfare(); confetti(36); coo79("clap"); say("fin1", function () { later(done, T(500)); }); }
    pnl69("听一听大熊厨师要什么，点一点它！", my, S, function () { ask69(my, S, "q1_" + it.id); });
    window.__a = function () { return hk73(S, my, XF75, [256, 256, 256], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open1g79(cb) {
    world('<g pointer-events="none">' + bg1g79() + "</g>" + lay59(["tr", "sm", "ck", "a0", "a1", "a2", "st"])); in28("st", bar69(0)); in28("sm", stm79(236, 146)); coo79("clap"); in28("ck", gAt(CK79[0], CK79[1], 1, cak79(0))); SFX.toot79(); in28("tr", trn79(""));
    run37(T(1500), function (u) { mv73("tr", mix47(-190, TX79[0], es39(u)), 188, 1); }, function () { coo79(); });
    opn60("i1", 0, [[2300, function () { SFX.pop39(); R1[0].A.forEach(function (w, i) { in28("a" + i, '<g class="hop69">' + grp79(w, { k: 1 }) + "</g>"); mv73("a" + i, XF75[i], 312, kg79(w)); }); }]], cb);
  }
