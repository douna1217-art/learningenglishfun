  /* ================= game 3: Dog Mail. The card is the answer; the child finds the friend who asks for it ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g83(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true, tk: 0 }, it, miss = false, X = XW83, PK = [];
    world('<g pointer-events="none">' + set83() + "</g>" + lay59(["h0", "h1", "mv", "dg", "fx"]) + hits69(2) + lay59(["st", "sf"])); in28("st", bar69(6 + r)); [0, 1].forEach(function (i) { in28("t" + i, hitAt(X[i], 160, 218, 250)); ends37("t", i, tap); });
    function hou(i, o) { o = o || {}; var w = it.A[i]; in28("h" + i, hou83(i, o.out ? "" : bus83(w, o.v), it.K[i], o.on, o.st, o.bag || PK.indexOf(w) >= 0)); }
    function dog(x, run_, card) { in28("dg", '<g id="dd">' + dog83(card === 0 ? 0 : it.id, run_) + "</g>"); mv73("dd", x, 324, 1); }
    // the dog comes up the street with the next card
    function item(old) {
      it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("fx", ""); in28("mv", ""); hou(0); hou(1);
      SFX.wof45(); dog(-130, 1); run37(T(1200), function (u) { mv73("dd", mix47(-130, 250, u), 324, 1); }, function () { dog(250, 0); ask(); });
    }
    function ask() {
      var t = ++S.tk, c = 0, ok = function () { return my === run && S.tk === t && !S.busy; }; S.busy = false; S.k = it.s;
      function two(j, cb) { if (!ok()) return; if (j > 1) return cb(); hou(j, { on: 1 }); say("b" + R3IX(it) + "_" + it.A[j], function () { if (!ok()) return; hou(j); later(function () { if (ok()) two(j + 1, cb); }, T(260)); }); }
      function all(cb) { say(it.s, function () { two(0, function () { say("t3", cb); }); }); }
      function idle() { later(function () { if (ok() && !paused && ++c < 3) all(idle); }, T(FAST ? 90000 : 8000)); }
      all(function () { if (ok()) idle(); });
    }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; S.tk++; hush(); note(""); hou(0); hou(1); SFX.pop(); it.A[i] === it.w ? right(i) : wrong(i); }
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], x = X[i], say2 = wait60(2, back); say(it.X[w], say2);
      if (it.k === "where") { // the one with the wheel runs to the park, stands there alone and comes back
        SFX.whoosh(); hou(i, { out: 1 }); var a = [x + (i ? -60 : 60), 262], b = [330, 212], h = w === "duck" ? dck62({}) : per80(w, "run", { bare: 1, t: 0.44 });
        in28("mv", '<g id="du">' + h + "</g>"); run37(T(1000), function (u) { mv73("du", mix47(a[0], b[0], u), mix47(a[1], b[1], u) - 6 * Math.abs(Math.sin(u * 22)), mix47(1, 0.5, u), 0, w === "duck" ? i === 1 : i === 0); }, function () { SFX.cri62(); if (w !== "duck") in28("du", per80(w, "stand", {})); in28("fx", tt9("?", 330, 164, 36, "#fff", 800)); later(function () { in28("fx", ""); if (w !== "duck") in28("du", h); run37(T(900), function (u) { mv73("du", mix47(b[0], a[0], u), mix47(b[1], a[1], u) - 6 * Math.abs(Math.sin(u * 22)), mix47(0.5, 1, u), 0, w === "duck" ? i === 0 : i === 1); }, function () { in28("mv", ""); hou(i); say2(); }); }, T(900)); });
      } else { // the picture of a time is glued on the map
        in28("mv", '<g id="ps">' + pic82(it.id) + "</g>"); SFX.whoosh(); run37(T(700), function (u) { mv73("ps", mix47(358, x + 4, es39(u)), mix47(270, 212, u) - 40 * Math.sin(u * 3.14), 0.7, -12 * u); }, function () { SFX.boi55(); in28("mv", ""); hou(i, { st: it.id }); var e = wait60(1, say2); run37(T(900), function (u) { mv73("h" + i, 3 * Math.sin(u * 30) * (1 - u), 0, 1); }, e); });
      }
      function back() { hou(0); hou(1); mv73("h" + i, 0, 0, 1); in28("mv", ""); in28("fx", ""); ask(); }
    }
    function right(i) {
      var n = wait60(3, next), w = it.A[i]; mark(!miss, rcq55(it, "ps-")); yes83(it, it.id); confetti(18); SFX.wof45(); hou(i, { on: 1, v: "clap" }); say("a3_" + it.id, n); fst69(6 + r, X[i], 120, n);
      dog(250, 1, 0); in28("mv", '<g id="ps">' + pic82(it.id) + "</g>"); run37(T(750), function (u) { mv73("ps", mix47(358, X[i], es39(u)), mix47(270, 116, u) - 30 * Math.sin(u * 3.14), 0.84); mv73("dd", 250 + 0 * u, 324, 1); }, function () { in28("mv", ""); SFX.chime(); if (PK.indexOf(w) < 0) PK.push(w); hou(i, { on: 1, v: "clap", bag: 1 }); in28("fx", tag83(it.k, it.id, X[i], 266, 0.76) + shn69(X[i] - 80, 90) + shn69(X[i] + 80, 100)); run37(T(900), function (u) { mv73("dd", mix47(250, 720, u), 324, 1); }, function () { in28("dg", ""); n(); }); });
    }
    function next() { later(function () { r++; r < R3.length ? item(1) : last(); }, T(500)); }
    function last() { S.busy = S.over = true; in28("fx", ""); in28("mv", ""); PK = []; hou(0, { out: 1 }); hou(1, { out: 1 }); in28("dg", gAt(196, 324, 1.02, wal83("wave", "monkey")) + gAt(130, 324, 0.8, bag83()) + gAt(420, 324, 1.2, dck62({ laugh: 1 })) + gAt(480, 324, 0.8, bag83()) + gAt(306, 324, 0.9, who68("dog", {}))); SFX.fanfare(); confetti(36); say("fin3", function () { later(done, T(500)); }); }
    pnl69("小狗送来一张图。听一听两个朋友的问题，这张图该给谁？点一点那个窗户！", my, S, function () { S.tk++; ask(); });
    window.__c = function () { return hk73(S, my, X, [160, 160], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function R3IX(it) { return ["park", "night", "morning"].indexOf(it.id); }
  function open3g83(cb) {
    var it = R3[0]; world('<g pointer-events="none">' + set83() + hou83(0, bus83("monkey", "wave"), it.K[0]) + hou83(1, bus83("duck"), it.K[1]) + "</g>" + lay59(["rb", "dg", "st"])); in28("st", bar69(6)); in28("rb", gAt(176, 326, 0.86, per80("rabbit", "wave", {})) + gAt(250, 326, 0.7, ber82("stand", { R: [54, -98] }))); in28("dg", '<g id="dd">' + dog83(0, 0) + "</g>"); mv73("dd", 340, 324, 0.9);
    opn60("i3", 2, [[1200, function () { SFX.wof45(); in28("dg", '<g id="dd">' + dog83(0, 1) + "</g>"); run37(T(1500), function (u) { mv73("dd", mix47(340, 720, u), 324, 0.9); }); }], [3000, function () { in28("rb", ""); }]], cb);
  }
