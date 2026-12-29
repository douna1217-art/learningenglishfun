  /* ================= game 2: The Drumming Door. The fox drums behind the door: one beat or two; the thing with the same beats is pushed out ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g79(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true, tk: 0 }, it, miss = false;
    world('<g pointer-events="none"><g id="bg"></g><g id="dr"></g></g>' + lay59(["lt", "a0", "a1", "a2", "tr", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(3 + r)); [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(XF75[i], 256, 190, 148)); ends37("t", i, tap); });
    function put(i, y) { in28("a" + i, grp79(it.A[i])); mv73("a" + i, XF75[i], 312 - (y || 0), kg79(it.A[i])); }
    function door(a, on) { in28("dr", dor79(a, on)); }
    function item(old) { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); ["fx", "lt", "tr"].forEach(function (k) { in28(k, ""); }); in28("bg", din79(r)); door(0, 0); it.A.forEach(function (w, i) { put(i); }); if (old) SFX.pop39(); ask(1); }
    // so many beats, and with every beat one lamp goes on; f(j) = what moves with it
    function drum(n, ok, cb, f) { door(0, 0); for (var j = 0; j < n; j++) (function (j) { later(function () { if (!ok()) return; SFX.tin78(); door(0, j + 1); run37(T(170), function (u) { if (ok()) mv73("dr", 3 * Math.sin(u * 12.6), 0, 1); }); if (f) f(); }, T(200 + j * BT79)); })(j); later(function () { if (ok()) cb(); }, T(200 + n * BT79 + 380)); }
    function hop(i, n) { var w = it.A[i], k = kg79(w); run37(T(n * 300), function (u) { mv73("a" + i, XF75[i], 312 - 24 * Math.abs(Math.sin(u * n * 3.1416)), k); }); }
    // the drum, the three names, the question, the drum again
    function ask(nm) {
      var t = ++S.tk, c = 0, ok = function () { return my === run && S.tk === t && !S.busy; }; S.busy = false; S.k = "q2";
      function names(j, cb) { if (!ok()) return; if (j > 2) return cb(); hop(j, n79(it.A[j])); say("n_" + it.A[j], function () { if (ok()) names(j + 1, cb); }); }
      function q() { if (ok()) say("q2", function () { if (ok()) drum(it.n, ok, idle); }); }
      function idle() { later(function () { if (ok() && !paused && ++c < 3) drum(it.n, ok, function () { names(0, q); }); }, T(FAST ? 90000 : 8500)); }
      nm ? drum(it.n, ok, function () { names(0, q); }) : q();
    }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; S.tk++; hush(); note(""); in28("lt", ""); [0, 1, 2].forEach(function (j) { put(j); }); mv73("dr", 0, 0, 1); SFX.pop(); it.A[i] === it.w ? right(i) : wrong(i); }
    // bonk: the door stays shut. Then both are drummed slowly
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], k = kg79(w), on = it.n, ok = function () { return my === run; };
      run37(T(380), function (u) { mv73("a" + i, mix47(XF75[i], 300, u), mix47(312, 186, u), k * mix47(1, 0.7, u)); }, function () {
        SFX.bom57(); SFX.boi55(); in28("fx", '<g class="pop69" style="transform-origin:300px 130px">' + [0, 60, 120, 180, 240, 300].map(function (a) { return '<path d="M0 -40 V-58" transform="translate(300 140) rotate(' + a + ')"' + s19("#FFC93C", 7) + "/>"; }).join("") + "</g>");
        run37(T(620), function (u) { mv73("dr", 4 * Math.sin(u * 30) * (1 - u), 0, 1); mv73("a" + i, mix47(300, XF75[i], u), mix47(186, 312, u) - 70 * Math.sin(u * 3.14), k * mix47(0.7, 1, u), 360 * u * (i > 1 ? 1 : -1)); }, function () { in28("fx", ""); mv73("dr", 0, 0, 1); put(i); beat(i, function () { later(function () { beat(it.A.indexOf(it.w), function () { in28("lt", ""); door(0, on); ask(0); }); }, T(200)); }); });
      });
      function beat(j, cb) { in28("lt", lit79(XF75[j], 257, 188, 140)); drum(n79(it.A[j]), ok, function () { say("bt_" + it.A[j], cb); }, function () { run37(T(260), function (u) { mv73("a" + j, XF75[j], 312 - 20 * Math.sin(u * 3.1416), kg79(it.A[j])); }); }); }
    }
    function right(i) {
      var w = it.w, k = kg79(w), n = wait60(3, next), L = w === "glasses", D0 = L ? 1 : 0, kk = 0.62 * (w === "box" ? 1.1 : 1); mark(!miss, rcq55(it, "ps-")); yes79(w); SFX.chime(); say("a2_" + it.id, n); door(0, it.n);
      run37(T(420), function (u) { mv73("a" + i, mix47(XF75[i], 300, u), mix47(312, 188, u), k * mix47(1, 0.66, u)); door(es39(u), it.n); }, function () {
        in28("a" + i, ""); SFX.whoosh(); in28("tr", fox78("psh79") + tro79(gAt(0, 0, kk, grp79(w, { bare: 1 })))); var tx = L ? 268 : 332, wy = 0;
        run37(T(1000), function (u) { flp55("tr", mix47(300, tx, u), mix47(188, 226, u), mix47(0.76, 1.05, u), D0); if (u * 6 > wy) { wy++; SFX.chu79(); } door(1 - es39(Math.max(0, u * 1.6 - 0.6)), it.n); }, function () {
          in28("tr", fox78("stand") + tro79("")); flp55("tr", tx, 226, 1.05, D0); [0, 1, 2].forEach(function (j) { in28("a" + j, ""); }); in28("fx", w === "box" ? gAt(430, 196, 1, grp79("box")) : ""); SFX.pop39();
          run37(T(500), function (u) { if (w !== "box") { in28("fx", grp79(w, { bare: 1 })); mv73("fx", mix47(tx + (L ? -105 : 105), L ? 112 : 488, u), mix47(196, 146, u) - 40 * Math.sin(u * 3.14), 0.78); } else mv73("fx", 6 * Math.sin(u * 30), 0, 1); }, function () {
            mv73("fx", 0, 0, 1); in28("bg", din79(r + 1)); SFX.sqz33(); in28("fx", tag79(w, 300, 276, 1.1) + (L ? shn69(70, 120) + shn69(158, 126) : w === "box" ? shn69(90, 70) + shn69(500, 70) : shn69(440, 120) + shn69(536, 126))); confetti(18); fst69(3 + r, L ? 112 : 488, 140, n);
            later(function () { in28("tr", fox78("run") + tro79("")); run37(T(800), function (u) { flp55("tr", mix47(tx, L ? -170 : 720, u), 226, 1.05, D0); }, function () { in28("tr", ""); n(); }); }, T(900));
          });
        });
      });
    }
    function next() { later(function () { r++; r < R2.length ? item(1) : last(); }, T(300)); }
    function last() { S.busy = S.over = true; in28("fx", ""); [0, 1, 2].forEach(function (i) { in28("a" + i, ""); }); in28("tr", fox78("dance")); mv73("tr", 300, 316, 1.05); SFX.fanfare(); confetti(36); say("fin2", function () { later(done, T(500)); }); }
    pnl69("听一听小狐狸敲了几下，点一点和它一样的！", my, S, function () { [0, 1, 2].forEach(function (j) { put(j); }); ask(1); });
    window.__b = function () { return hk73(S, my, XF75, [256, 256, 256], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open2g79(cb) {
    world('<g pointer-events="none">' + din79(0) + '<g id="dr"></g></g>' + lay59(["ck", "st"])); in28("st", bar69(3)); in28("dr", dor79(0, 0)); in28("ck", fox78("run", { spoons: 1 }));
    // the fox runs through the swinging door into the kitchen
    run37(T(1300), function (u) { flp55("ck", mix47(-60, 300, u), mix47(300, 200, u), mix47(1.05, 0.8, u), 0); }, function () { SFX.whoosh(); in28("ck", ""); run37(T(700), function (u) { in28("dr", dor79(Math.abs(Math.sin(u * 6.28)) * (1 - u) * 0.8, 0)); }); });
    opn60("i2", 1, [[2300, function () { SFX.tin78(); in28("dr", dor79(0, 1)); }], [2300 + BT79, function () { SFX.tin78(); in28("dr", dor79(0, 2)); }], [3500, function () { in28("dr", dor79(0, 0)); }]], cb);
  }
