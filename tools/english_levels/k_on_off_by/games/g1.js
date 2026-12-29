  /* ================= game 1: Catch! The train shakes the shelf, we see it in slow motion. The child sends Bear with the cushion ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g94(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = [], f = 1, L = null, U = 0, on = 1;
    world('<g pointer-events="none">' + nig93({ no: 1 }) + '<g id="sg">' + she94("") + "</g></g>" + lay59(["pon", "pby", "pof", "cu", "ro", "be", "bl"]) + hits69(3) + lay59(["gl", "fx", "st", "sf", "ov"])); in28("st", bar69(r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function mx(x) { return f > 0 ? x : 600 - x; }
    function item() {
      it = R1[r]; r = ["duck", "penguin", "boat"].indexOf(it.id); f = r === 1 ? -1 : 1; miss = false; title(GAMES[0], (r + 1) + " / 3"); note(""); ["fx", "gl", "bl", "cu"].forEach(function (k) { in28(k, ""); });
      ["pon", "pby", "pof"].forEach(function (k) { in28(k, tyy94(it.id)); }); mv73("pby", mx(126), 310, 1); X = [300, mx(474), mx(126)]; Y = [104, 184, 254]; S.X = X; S.Y = Y; [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(X[i], Y[i], 150, 148)); });
      in28("be", bea94()); mv73("be", mx(276), 324, 0.84); in28("ro", gAt(0, 0, 0.86, rob93({})) + gAt(0, -4, 0.5, cus93("#7CC7F2"))); mv73("ro", mx(352), 324, 1); cush(mx(276), 322); start(); ask();
    }
    function cush(x, y) { in28("cu", cus93()); mv73("cu", x, y, 0.8); }
    // the toy goes over the edge, falls half way, and the film runs back
    function off(u) { U = u; mv73("pof", mx(430 + 58 * u), 146 + 92 * u * u, 1, f * (20 + 44 * u), f < 0); }
    function start() {
      if (L) L.on = 0; on = 1; shk94("sg", 1); var bk = 0; L = lop55(function (g, h) { if (!$("pon")) { h.on = 0; return; } var t = g % 2500, b = t > 1500 && t < 2200; off(t < 1250 ? t / 1250 : t < 1500 ? 1 : b ? 1 - (t - 1500) / 700 : 0); if (b && !bk && !S.busy) SFX.whr94(); bk = b; mv73("pon", 300 + 26 * Math.sin(g / 520), 150 - (it.id === "penguin" ? 3 * Math.abs(Math.sin(g / 130)) : 0), 1, 0, Math.cos(g / 520) < 0 && it.id === "duck"); });
    }
    function ask() { S.busy = false; ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap94(); it.A[i] === it.w ? right(it.A[i]) : wrong(it.A[i]); }
    // where Bear and the cushion go
    function spot(w) { return w === "on" ? [300, 300] : w === "by" ? [mx(226), mx(210)] : [mx(560), mx(492)]; }
    function runB(w, cb) { var a = mx(276), b = spot(w), fl = b[0] < a; in28("be", act72("run", "bear", { bare: 1, t: 0.4 })); SFX.stp61 && SFX.stp61(); run37(T(520), function (u) { u = es39(u); mv73("be", mix47(a, b[0], u), 324, 0.84, 0, fl); mv73("cu", mix47(a, b[1], u), 322, 0.8); }, function () { in28("be", bea94()); mv73("be", b[0], 324, 0.84); cb(b); }); }
    // the pot of glitter lands on Bear's head
    function wrong(w) {
      miss = true; no69(); runB(w, function (b) {
        if (w === "on") snd94("on"); else if (w === "by") snd94("by"); in28("gl", '<g id="gp">' + con90("pot", "", { k: 0.4 }) + "</g>"); run37(T(420), function (u) { mv73("gp", b[0] + 20 * (1 - u), mix47(40, 232, u * u), 0.42, 180 * u); }, function () { SFX.boi55(); SFX.gig55(); in28("gl", gAt(b[0], 228, 1, gli94()) + gAt(b[0], 238, 0.42, '<g transform="translate(0 -40) rotate(180)">' + con90("pot", "") + "</g>")); });
        later(function () { say(it.X[w], function () { in28("gl", ""); SFX.whoosh(); run37(T(360), function (u) { mv73("be", mix47(b[0], mx(276), u), 324, 0.84); mv73("cu", mix47(b[1], mx(276), u), 322, 0.8); }, ask); }); }, T(500));
      });
    }
    function right(w) {
      mark(!miss, rcq55(it, "ps-")); var n = wait60(3, after), b = spot(w);
      if (w === "off") {
        var u0 = U, x0 = mx(430 + 58 * u0), y0 = 146 + 92 * u0 * u0, r0 = f * (20 + 44 * u0); L.on = 0; shk94("sg", 0); yes94(it); in28("fx", tag94(it, 300, 52, 0.8)); SFX.off93(); say("a1_" + it.id, function () { if (it.id === "duck") say2("n_dk", n); else n(); }); runB(w, function () { });
        run37(T(1500), function (u) { mv73("pof", mix47(x0, b[1], u), mix47(y0, 296, u * u), 1, mix47(r0, 0, u), f < 0); }, function () { SFX.plu94(); confetti(16); in28("be", bea94("clap")); run37(T(900), function (u) { mv73("pof", b[1], 296 - 46 * Math.abs(Math.sin(u * 6.28)) * (1 - u), 1, 0, f < 0); }, n); fst69(r, b[1], 220, n); });
        in28("pon", ""); in28("pby", "");
      } else {
        L.on = 0; shk94("sg", 0); in28("pon", ""); in28("pof", ""); yes94(it); in28("fx", tag94(it, 300, 52, 0.8)); snd94("by"); say("a1_" + it.id, function () { n(); save(); }); runB(w, function () { in28("be", bea94("wave")); }); confetti(12); fst69(r, mx(126), 230, n);
      }
      // a big ball rolls that way: Bear pulls the penguin onto the cushion, out of the way
      function save() { in28("fx", ""); SFX.rll94(); in28("bl", gAt(0, 34, 1, bal93(34, "#E5324E"))); in28("be", bea94()); mv73("be", mx(268), 324, 0.84); run37(T(1300), function (u) { var v = Math.max(0, Math.min(1, (u - 0.08) / 0.4)), x = Math.min(u / 0.66, 1), z = Math.max(0, (u - 0.66) / 0.34); mv73("pby", mix47(mx(126), mx(206), es39(v)), 310 - 14 * v - 40 * Math.sin(v * 3.14), 1); mv73("bl", mx(mix47(-50, 142, x) - 90 * z), 284, 1, f * (x * 330 - z * 130)); if (u > 0.66 && !S.b) { S.b = 1; SFX.plu94(); shk94("sg", 1); } }, function () { S.b = 0; shk94("sg", 0); SFX.chime(); in28("be", bea94("clap")); L.on = 0; later(n, T(400)); }); }
    }
    function say2(k, cb) { later(function () { SFX.quack(); say(k, cb); }, T(250)); }
    function after() { later(function () { in28("fx", ""); if (L) L.on = 0; if (r === 0) return cup94(my, "night", "cup", next); next(); }, T(250)); }
    function next() { r++; r < R1.length ? item() : last(); }
    function last() { S.busy = S.over = true; r = 3; if (L) L.on = 0; shk94("sg", 0); ["fx", "gl", "bl", "pon", "pby", "pof", "cu", "ro"].forEach(function (k) { in28(k, ""); mv73(k, 0, 0, 1); }); mv73("be", 0, 0, 1); in28("pon", gAt(230, 150, 1, tyy94("duck")) + gAt(300, 150, 1, tyy94("penguin")) + gAt(372, 150, 1, tyy94("boat"))); in28("be", gAt(116, 318, 1, bea94("clap")) + gAt(490, 318, 1, rob93({}))); SFX.fanfare(); confetti(30); say("fin1", function () { later(done, T(500)); }); }
    pnl69("听一听，点一点那个玩具！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__a = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  // night, the train runs past the window, the shelf shakes
  function open1g94(cb) {
    world('<g pointer-events="none">' + nig93({ cur: 1, swing: 1, win: R30(0, 0, 190, 130, 0, "#17204A") + str82(40, 24, 5) + str82(150, 30, 5) + '<g id="tn" transform="translate(-260 0)">' + gAt(0, 126, 0.86, trn93(3, { roll: 1 })) + "</g>" }) + '<g class="shk93">' + gAt(-30, 0, 1, she94(gAt(230, 0, 1, tyy94("duck")) + gAt(300, 0, 1, tyy94("penguin")) + gAt(374, 0, 1, tyy94("boat")))) + "</g>" + gAt(476, 324, 1, bea94()) + gAt(476, 322, 0.8, cus93()) + gAt(564, 324, 0.86, rob93({})) + "</g>" + lay59(["st"])); in28("st", bar69(0)); SFX.cho93(0.7);
    run37(T(4600), function (u) { mv73("tn", mix47(-160, 700, u), 0, 1); }); opn60("i1", 0, [[1300, function () { SFX.rum93(); }], [2900, function () { SFX.rum93(); }]], cb);
  }
