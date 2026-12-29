  /* ================= game 2: Splash! Put the right one into the washtub, Dad washes it ================= */
  var XW69 = [294, 412, 530], TB69 = [142, 318, 1.34], DD69 = 50;
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g69(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = XW69, Y = 304, K = 1.06, p = 0, B = [TB69[0], 200], hi = -1, mv = 0, st, of, A = [];
    world('<g pointer-events="none">' + gar69() + "</g>" + lay59(["dd", "tb", "tw", "tf", "sp", "c0", "c1", "c2", "fly", "fx"]) + '<g id="hw" class="tapc" style="touch-action:none">' + hitAt(300, 165, 600, 330) + "</g>" + lay59(["st", "sf"])); in28("st", bar69(3 + r));
    function dad(o) { o = o || {}; in28("dd", gAt(DD69, 284, 1, dds69(o))); in28("sp", gAt(DD69, 284, 1, scr69(o))); }
    function tub(a) { in28("tb", tbk69(a)); in28("tf", tfr69(a)); }
    function jam(w) { return w === it.id ? Math.ceil(3 * (1 - p)) : 3; }
    function one(i, o) { var w = A[i]; in28("c" + i, w ? gAt(X[i], Y, K, (o || ppl69)(w, { j: jam(w) })) : ""); }
    function dep(w) { return w === "duck" ? 270 : w === "baby" ? 274 : 286; }
    function put(l, x, y, h) { in28(l, gAt(x.toFixed(1), y.toFixed(1), K, h)); }
    function item(old) {
      it = R2[r]; miss = false; p = 0; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fx", ""); in28("tw", ""); hi = -1; dad(); tub(0); var N = it.A;
      // who is still sticky moves to the new place, the others come from the right
      if (old) { [0, 1, 2].forEach(function (i) { in28("c" + i, ""); }); run37(T(900), function (v) { in28("fly", N.map(function (w, i) { var a = old.indexOf(w); a = a < 0 ? 680 + i * 30 : X[a]; return Math.abs(a - X[i]) < 2 ? gAt(X[i], Y, K, ppl69(w, { j: 3 })) : trv69(w, mix47(a, X[i], es39(v)), Y, K, a > X[i] ? -1 : 1, v, 7, { j: 3 }); }).join("")); }, set); } else set();
      function set() { in28("fly", ""); A = N.slice(); [0, 1, 2].forEach(function (i) { one(i); }); ask(); }
    }
    function ask() { S.busy = false; ask69(my, S, "q2_" + it.id); }
    function near(x, y) { var i, b = -1, d = 62; if (y < 130) return -1; for (i = 0; i < 3; i++) if (A[i] && Math.abs(x - X[i]) < d) { d = Math.abs(x - X[i]); b = i; } return b; }
    // drag somebody into the tub, or tap: then it jumps in alone
    drag60("hw", function (x, y) { var i = near(x, y); if (hi >= 0 || i < 0 || !can28(my, S)) return false; hi = i; mv = 0; st = [x, y]; of = [X[i] - x, Y - y]; note(""); }, function (x, y) {
      if (hi < 0 || !can28(my, S)) return; mv = Math.max(mv, Math.hypot(x - st[0], y - st[1])); if (mv < 8) return; in28("c" + hi, ""); put("fly", x + of[0], Math.min(316, y + of[1]), ppl69(A[hi], { j: 3 }));
    }, function (x, y, no) { if (hi < 0) return; var i = hi, a = [x + of[0], Math.min(316, y + of[1])]; hi = -1; if (!can28(my, S)) return; if (mv < 8 && !no) return go(i, [X[i], Y]); if (no || x > 222) return home(i, a); go(i, a); });
    function home(i, a) { S.busy = true; run37(T(260), function (v) { put("fly", mix47(a[0], X[i], v), mix47(a[1], Y, v), ppl69(A[i], { j: 3 })); }, function () { in28("fly", ""); one(i); S.busy = false; }); }
    // over the rim, then down into the water
    function go(i, a) {
      S.busy = true; hush(); in28("c" + i, ""); var w = A[i], ok = w === it.id, m = [TB69[0], 226], d = Math.abs(a[0] - m[0]);
      run37(T(240 + d * 1.2), function (v) { var q = arcp(a, m, v, 20 + d / 5); put("fly", q[0], q[1], (ok ? ppl69 : omg69)(w, { j: 3 })); }, function () {
        in28("fly", ""); SFX.spl34(); run37(T(260), function (v) { put("tw", TB69[0], mix47(226, dep(w), v), (ok ? ppl69 : omg69)(w, { j: 3 })); in28("fx", spr69(TB69[0], 232, v, 12, 100, 60)); }, function () { in28("fx", ""); ok ? wash(i) : wrong(i); }); });
    }
    // Dad rubs with the sponge: more and more foam, less and less jam
    function wash(i) {
      var w = A[i], snd = 0; mark(!miss, rcq55(it, "sp-"));
      run37(T(2100), function (v) { p = Math.min(1, v * 1.15); var a = v * 34; dad({ face: "laugh", R: [90 + 17 * Math.sin(a), dep(w) - 284 - HT69[w] * K * 0.62 + 10 + 12 * Math.cos(a * 0.7)] }); if (v - snd > 0.09) { snd = v; SFX.rub55(); } put("tw", TB69[0] + 1.6 * Math.sin(a), dep(w), (v > 0.3 ? gla69 : ppl69)(w, { j: jam(w) }) + foa69(w, p)); }, function () { right(i); });
    }
    function right(i) {
      var w = it.id, n = wait60(2, next), a = [TB69[0], 226]; p = 1; dad({ face: "laugh" }); SFX.shk69(); SFX.spl34();
      run37(T(650), function (v) { put("tw", TB69[0], mix47(dep(w), 226, v), gla69(w, {}) + foa69(w, 1 - v)); in28("fx", spr69(TB69[0], 210, v, 14, 150, 80)); }, function () { in28("tw", ""); in28("fx", ""); SFX.pop39();
        run37(T(480), function (v) { var q = arcp(a, [X[i], Y], v, 40); put("fly", q[0], q[1], gla69(w, {})); }, function () { in28("fly", "");
          in28("c" + i, gAt(X[i], Y, K, gla69(w, {}))); in28("fx", shn69(X[i] - 50, Y - 86) + shn69(X[i] + 46, Y - 104) + shn69(X[i] + 50, Y - 30) + tag69(w, X[i], 311, 0.74)); snd69(w); yes69(it); confetti(16); say("a2_" + w, n); later(function () { fst69(3 + r, X[i], 200, n); }, T(500)); }); });
      function next() { later(function () { note(""); in28("fx", ""); in28("c" + i, ""); var y = X[i]; SFX.pop39(); run37(T(700), function (v) { in28("fly", trv69(w, mix47(y, 720, v * v), Y, K, 1, v, 6)); }, function () { in28("fly", ""); var old = A.slice(); old[i] = ""; r++; r < R2.length ? item(old) : last(); }); }, T(500)); }
    }
    // the wrong one splashes Dad and jumps out again, still sticky
    function wrong(i) {
      miss = true; no69(); var w = A[i], b = [TB69[0], 226], a = [X[i], Y]; snd69(w); SFX.clo55(); dad({ wet: 1, face: "o" });
      run37(T(520), function (v) { tub(-9 * Math.sin(v * 3.14)); in28("fx", spr69(100, 190, v, 14, 90, 110)); }, function () { in28("fx", ""); tub(0);
        say("x_" + w, function () { run37(T(220), function (v) { put("tw", b[0], mix47(dep(w), 226, v), omg69(w, { j: 3 })); }, function () { in28("tw", ""); SFX.spl34();
          run37(T(480), function (v) { var q = arcp(b, a, v, 40); put("fly", q[0], q[1], ppl69(w, { j: 3 })); }, function () { in28("fly", ""); one(i); dad(); ask(); }); }); }); });
    }
    function last() { S.busy = true; ["c0", "c1", "c2", "fly", "fx", "tw"].forEach(function (k) { in28(k, ""); }); dad({ face: "laugh" }); in28("fx", [["dog", X[0]], ["duck", X[1]], ["baby", X[2]]].map(function (q) { return gAt(q[1], 274, K, gla69(q[0], {})) + shn69(q[1] - 50, 190) + shn69(q[1] + 52, 210) + tag69(q[0], q[1], 306, 0.8); }).join("")); confetti(40); SFX.fanfare(); say("fin2", function () { later(done, T(400)); }); }
    pnl69("听一听要洗谁，把它拖进洗澡桶（点一点也行），爸爸来洗！", my, S, function () { ask69(my, S, "q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S) && hi < 0, X: X, Y: [262, 262, 262], O: A, w: it.id, r: r, id: it.id, p: p, B: B, k: S.k }; };
    item();
  }
  function open2g69(cb) {
    var A = R2[0].A, X = XW69; world('<g pointer-events="none">' + gar69() + "</g>" + lay59(["dd", "pp", "hd", "st"])); in28("st", bar69(3)); function row(f) { in28("pp", A.map(function (w, i) { return gAt(X[i], 304, 1.06, f(w, { j: 3 })); }).join("")); } row(ppl69);
    function dd(x) { in28("dd", '<g transform="translate(' + x.toFixed(1) + ' 0)">' + gAt(DD69, 284, 1, dds69({})) + tbk69(0) + tfr69(0) + gAt(DD69, 284, 1, scr69({})) + "</g>"); }
    opn60("i2", 1, [[60, function () { run37(T(1000), function (v) { dd(-250 * (1 - es39(v))); }, function () { dd(0); SFX.spl34(); }); }], [1300, function () { SFX.wrg69(); row(omg69); }]], cb);
  }
