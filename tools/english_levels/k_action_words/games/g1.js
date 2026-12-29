  /* ================= game 1: Jungle Path. The parrot sees what is behind the leaves; the monkey does what the tapped picture shows ================= */
  var GY73 = 180, OB73 = { jump: 348, climb: 356, run: 86 };
  function obs73(w, x, y) { return w === "jump" ? wtr73(x, y) : w === "climb" ? wll73(x, y) : ""; }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g73(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [104, 300, 496], Y = 266, mx = 80, opn = 0;
    world('<g pointer-events="none">' + jgl73(GY73) + "</g>" + lay59(["ob", "ml", "mk", "wt", "lf", "pr"]) + '<g pointer-events="none">' + R30(-6, 200, 612, 140, 0, "#2F6B3E", "#1C4A28", 5) + "</g>" + lay59(["c0", "c1", "c2", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function set(v, o) { in28("mk", act73(v, "", o)); } function pos(x, y, rr, f) { mx = x; mv73("mk", x, y === undefined ? GY73 : y, 0.92, rr, f); }
    function leaf(u) { opn = u; in28("lf", lvs73(OB73[it.id], GY73, u)); }
    function open(cb) { if (opn) return cb && cb(); SFX.whoosh(); in28("ob", obs73(it.id, OB73[it.id], GY73)); run37(T(420), function (v) { leaf(v); }, cb); }
    function card(i, c) { in28("c" + i, crd73(it.A[i], "", X[i] - 92, 206, 184, 120, c)); }
    function item(old) {
      it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); in28("ob", ""); in28("wt", ""); in28("ml", ""); leaf(0); in28("pr", prr73(520, 76, 0.86, 0)); [0, 1, 2].forEach(function (i) { card(i); }); hot73(X, 256, 190, 148); var to = it.id === "run" ? 236 : 80;
      if (!old) { set("stand"); pos(to); return ask(); } set("run"); SFX.stp73(); run37(T(700), function (v) { pos(mix47(-50, to, v)); }, function () { set("stand"); ask(); });
    }
    function ask() { S.busy = false; in28("pr", prr73(520, 76, 0.86, 1)); ask69(my, S, "q1_" + it.id); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = it.A[i]; SFX.pop(); card(i, "#FFF08A"); w === it.id ? right(i, w) : wrong(i, w); }
    function go(x, cb) { var a = mx; if (Math.abs(x - a) < 4) return cb(); set("run"); SFX.stp73(); run37(T(Math.abs(x - a) * 3.2), function (v) { pos(mix47(a, x, v), GY73, 0, x < a); }, cb); }
    function right(i, w) {
      var n = wait60(3, next); mark(!miss, rcq55(it, "jp-")); say("a1_" + w, n); yes73(w); in28("fx", tag69(w, 168, 64, 0.95)); open();
      function end() { set("wave"); confetti(20); SFX.cheer(); n(); later(function () { fst69(r, mx, 110, n); }, T(100)); }
      if (w === "jump") return go(258, function () { set("jump", { still: 1, bare: 1 }); SFX.boi55(); run37(T(760), function (v) { var p = arcp([258, GY73], [446, GY73], v, 46); pos(p[0], p[1] + 20); }, function () { SFX.clo55(); end(); }); });
      if (w === "climb") return go(290, function () { set("climb", { bare: 1 }); SFX.stp73(); run37(T(1200), function (v) { pos(300, mix47(GY73, 128, v)); }, function () { set("jump", { still: 1, bare: 1 }); run37(T(560), function (v) { var p = arcp([336, 112], [452, GY73], v, 8); pos(p[0], p[1] + 20 * (1 - v)); }, function () { SFX.clo55(); end(); }); }); });
      set("run"); SFX.stp73(); later(SFX.stp73, T(600)); run37(T(1700), function (v) { pos(mix47(236, 520, Math.min(1, v * 1.15))); in28("ml", mln73(mix47(OB73.run, 426, v), GY73, 34, v * 620)); }, function () { SFX.bom57(); in28("ml", mln73(426, GY73, 34, 620) + sts73(426, 96)); end(); });
    }
    // the wrong action is really done, and it does not help here
    function wrong(i, w) {
      miss = true; no69(); open(); var at = it.id === "run" ? 236 : it.id === "jump" ? 250 : 284;
      function back() { in28("fx", ""); in28("wt", ""); go(it.id === "run" ? 236 : 80, function () { set("stand"); pos(mx); card(i); ask(); }); }
      function talk() { say("x_" + w, back); }
      go(at, function () { set(w, w === "climb" ? { wall: 92 } : {}); pos(at); snd73(w); later(function () {
        if (it.id === "jump") { set("jump", { still: 1, bare: 1 }); SFX.whoosh(); return run37(T(480), function (v) { var p = arcp([at, GY73], [348, GY73 + 40], v, 30); pos(p[0], p[1], 50 * v); }, function () { SFX.spl68(); in28("mk", ""); run37(T(620), function (v) { in28("wt", spl73(348, GY73 + 4, v)); }, function () { set("stand"); pos(262, GY73); in28("wt", drp69(236, 120, 1) + drp69(290, 112, 1) + drp69(262, 66, 1) + drp69(244, 164, 1)); talk(); }); }); }
        if (it.id === "climb") { set("run"); return run37(T(260), function (v) { pos(mix47(at, 296, v)); }, function () { SFX.bom57(); set("sit"); in28("fx", sts73(270, 76)); run37(T(300), function (v) { pos(mix47(296, 262, v)); }, talk); }); }
        run37(T(620), function (v) { in28("ml", mln73(mix47(OB73.run, 184, v), GY73, 34, v * 200)); }, function () { SFX.boi55(); set("jump", { still: 1, bare: 1 }); run37(T(560), function (v) { var p = arcp([236, GY73], [380, GY73], v, 56); pos(p[0], p[1] + 20, 360 * v); in28("ml", mln73(mix47(184, 230, v), GY73, 34, 200 + v * 90)); }, function () { set("sit"); pos(380); in28("fx", sts73(380, 84)); say("x_" + w, function () { run37(T(420), function (v) { in28("ml", mln73(mix47(230, OB73.run, v), GY73, 34, 290 * (1 - v))); }, back); }); }); });
      }, T(1000)); });
    }
    function next() { later(function () { r++; if (r >= R1.length) return last(); set("run"); SFX.stp73(); var a = mx; run37(T((660 - a) * 3), function (v) { pos(mix47(a, 660, v)); }, function () { item(1); }); }, T(400)); }
    // the whole way once more without a stop
    function last() {
      S.busy = true; [0, 1, 2].forEach(function (i) { in28("c" + i, ""); in28("t" + i, ""); }); lng73(done);
    }
    pnl69("听一听鹦鹉让小猴做什么，点一点那幅图！", my, S, function () { ask69(my, S, "q1_" + it.id); });
    window.__a = function () { return hk73(S, my, X, [Y, Y, Y], it.A, { w: it.id, r: r, id: it.id }); };
    item();
  }
  var GYL = 262;
  function lng73(done) {
    var my = run, G = GYL, n; world('<g pointer-events="none">' + jgl73(G) + wtr73(160, G) + wll73(330, G) + '<path d="M556 ' + G + " V128 M640 " + G + ' V128"' + s19("#5A3410", 12) + "/>" + flg72(470, 104, 604, 104, 5, 10) + "</g>" + lay59(["ml", "mk", "fx", "st", "sf"])); in28("st", bar69(3)); n = wait60(2, function () { later(done, T(500)); });
    function set(v, o) { in28("mk", act73(v, "", o)); } function pos(x, y, a) { mv73("mk", x, y === undefined ? G : y, 0.92, a); } say("fin1", n); set("run"); SFX.stp73();
    run37(T(420), function (v) { pos(mix47(-30, 76, v)); }, function () { set("jump", { still: 1, bare: 1 }); SFX.boi55(); run37(T(620), function (v) { var p = arcp([76, G], [254, G], v, 78); pos(p[0], p[1] + 24); }, function () { in28("fx", tag69("jump", 160, 84, 0.8)); set("climb", { bare: 1 }); SFX.stp73(); run37(T(800), function (v) { pos(278, mix47(G, G - 58, v)); }, function () { in28("fx", tag69("jump", 160, 84, 0.8) + tag69("climb", 330, 84, 0.8));
      set("run"); SFX.whoosh(); run37(T(260), function (v) { var p = arcp([330, G - 76], [404, G], v, 10); pos(p[0], p[1]); }, function () { SFX.stp73(); run37(T(900), function (v) { pos(mix47(404, 540, v)); in28("ml", mln73(mix47(372, 470, v), G - (1 - Math.min(1, v * 4)) * 60, 30, v * 300)); }, function () { set("clap"); SFX.fanfare(); confetti(40); in28("fx", tag69("jump", 160, 84, 0.8) + tag69("climb", 330, 84, 0.8) + tag69("run", 484, 76, 0.8)); n(); }); }); }); }); });
  }
  // the lesson ends like this: the monkey, its home, the flags and both keepers; then the monkey is off to the jungle
  function open1g73(cb) {
    var hat = '<g transform="translate(300 118) rotate(24)"><g transform="translate(0 101)"><path d="M-12 -101 L0 -130 L12 -101 Q0 -96 -12 -101Z" fill="#FFC93C"' + s19(K19, 2.8) + '/><path d="M-6 -108 L5 -113 M-9 -102 L9 -106" fill="none"' + s19("#E5324E", 3) + '/><circle cy="-131" r="4.500" fill="#E5324E"' + s19(K19, 2.4) + "/></g></g>";
    world('<g pointer-events="none" id="bg">' + zoo72(gAt(300, 290, 0.9, hom72("", 1)) + cnf72(30, 30, 276, 540, 44), { party: 1 }) + R30(150, 68, 300, 46, 12, "#fff", "#C2378A", 6) + tt9("Happy birthday, Monkey!", 300, 99, 23, "#8E1F62", 800) + gAt(84, 312, 1.25, act72("clap", "ann", { hat: 1 })) + gAt(516, 312, 1.25, act72("clap", "tom", { hat: 1 })) + "</g>" + lay59(["ht", "mk", "lf", "pr", "st"])); in28("st", bar69(0)); in28("mk", act72("dance", "monkey", { hat: 1, bare: 1 })); mv73("mk", 300, 254, 0.9);
    opn60("i1", 0, [[1900, function () { SFX.boi55(); in28("mk", act73("jump", "", { still: 1, bare: 1 })); in28("ht", gAt(0, 132, 1, hat)); run37(T(700), function (v) { var p = arcp([300, 254], [404, 316], v, 30); mv73("mk", p[0], p[1], 0.95); }, function () { in28("mk", act73("wave", "")); }); }], [3600, function () { in28("ht", ""); in28("bg", jgl73(262)); in28("mk", act73("run", "")); SFX.stp73(); in28("pr", prr73(500, 110, 1.1, 0)); in28("lf", lvs73(330, 262, 0)); run37(T(900), function (v) { mv73("mk", mix47(-40, 120, v), 262, 1.05); }, function () { in28("mk", act73("stand", "")); }); }], [5600, function () { SFX.pop39(); in28("pr", '<g class="hop69">' + prr73(500, 110, 1.1, 1) + "</g>"); }]], cb);
  }
