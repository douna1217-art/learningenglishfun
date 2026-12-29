  /* ================= game 2: Splash! Rub the right one with the sponge ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g69(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [230, 379, 526], Y = 304, K = 1.18, p = 0, acc = [0, 0, 0], B = [88, 236], at = B.slice(), lx, ly, mv, hold = 0, snd = 0, A = [];
    world('<g pointer-events="none">' + gar69() + "</g>" + lay59(["dd", "tb", "c0", "c1", "c2", "fly", "fx", "sp"]) + '<g id="hw" class="tapc" style="touch-action:none">' + hitAt(300, 165, 600, 330) + "</g>" + lay59(["st", "sf"])); in28("st", bar69(3 + r));
    function dad(o) { in28("dd", gAt(58, 284, 1, dad69(o))); } function tub(a) { in28("tb", gAt(88, 314, 1, tub69(a))); }
    function jam(w) { return w === it.id ? Math.ceil(3 * (1 - p)) : 3; }
    function one(i, o) { var w = A[i]; in28("c" + i, w ? gAt(X[i], Y, K, (o || ppl69)(w, { j: jam(w) }) + (w === it.id && p > 0 ? foa69(w, p) : "")) : ""); }
    function spo(x, y) { at = [x, y]; in28("sp", gAt(x.toFixed(1), y.toFixed(1), 1.1, spg69())); }
    function item(old) {
      it = R2[r]; miss = false; p = 0; acc = [0, 0, 0]; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fx", ""); dad(); tub(); spo(B[0], B[1]); var N = it.A;
      // who is still sticky moves to the new place, the others come from the right
      if (old) { [0, 1, 2].forEach(function (i) { in28("c" + i, ""); }); run37(T(900), function (v) { in28("fly", N.map(function (w, i) { var a = old.indexOf(w); a = a < 0 ? 680 + i * 30 : X[a]; return Math.abs(a - X[i]) < 2 ? gAt(X[i], Y, K, ppl69(w, { j: 3 })) : trv69(w, mix47(a, X[i], es39(v)), Y, K, a > X[i] ? -1 : 1, v, 7, { j: 3 }); }).join("")); }, set); } else set();
      function set() { in28("fly", ""); A = N.slice(); [0, 1, 2].forEach(function (i) { one(i); }); ask(); }
    }
    function ask() { S.busy = false; ask69(my, S, "q2_" + it.id); }
    function near(x, y) { var i, b = -1, d = 74; if (y < 130) return -1; for (i = 0; i < 3; i++) if (Math.abs(x - X[i]) < d) { d = Math.abs(x - X[i]); b = i; } return b; }
    drag60("hw", function (x, y) { if (!can28(my, S)) return false; hold = 1; mv = 0; note(""); lx = x; ly = y; spo(x, y - 6); }, function (x, y) {
      if (!hold || !can28(my, S)) return; var d = Math.min(60, Math.hypot(x - lx, y - ly)), i = near(x, y); lx = x; ly = y; mv += d; spo(x, y - 6); acc = acc.map(function (q, z) { return z === i || (A[z] === it.id && p > 0) ? q : 0; }); if (i < 0) return; acc[i] += d; rubs(d); /* only passing somebody does not count */
      if (A[i] !== it.id) { if (acc[i] > 240) { hold = 0; wrong(i); } return; }
      p = Math.max(0, Math.min(1, (acc[i] - 160) / 400)); one(i); if (p >= 1) { hold = 0; right(i); }
    }, function (x, y, no) { if (!hold || !can28(my, S)) return; hold = 0; var i = near(x, y); if (no || i < 0) return home(); if (A[i] !== it.id) return wrong(i); auto(i); /* let go on somebody: that is the choice, the sponge rubs on alone */ });
    function rubs(d) { snd += d; if (snd > 46) { snd = 0; SFX.rub55(); } }
    function home() { acc = acc.map(function (a, i) { return A[i] === it.id ? a : 0; }); if (S.busy) return; var a = at.slice(); run37(T(220), function (v) { if (hold || S.busy) return; spo(mix47(a[0], B[0], v), mix47(a[1], B[1], v)); }); }
    // one tap is enough, too: the sponge rubs alone
    function auto(i) { S.busy = true; var a = at.slice(), p0 = p; hush(); run37(T(1100), function (v) { var q = Math.min(1, v * 5), h = HT69[A[i]] * K; spo(mix47(a[0], X[i] + 34 * Math.sin(v * 26), q), mix47(a[1], Y - h * (0.25 + 0.5 * v), q)); rubs(9); p = p0 + (1 - p0) * v; one(i); }, function () { right(i); }); }
    function right(i) {
      S.busy = true; hush(); p = 1; mark(!miss, rcq55(it, "sp-")); var w = it.id, n = wait60(2, next), a = at.slice(), D = 0; SFX.spl34();
      run37(T(1150), function (v) { spo(mix47(a[0], B[0], Math.min(1, v * 3)), mix47(a[1], B[1], Math.min(1, v * 3))); if (v > 0.12 && !D) { D = 1; SFX.shk69(); SFX.spl34(); dad({ wet: 1, face: "laugh", L: [-48, -96] }); [0, 1, 2].forEach(function (j) { if (j !== i) one(j, omg69); }); }
        var s = w === "baby" ? 5 : 11; in28("c" + i, '<g transform="translate(' + X[i] + " " + Y + ") rotate(" + (s * Math.sin(v * 48) * (1 - v)).toFixed(1) + ') scale(' + K + ')">' + gla69(w, {}) + foa69(w, 1 - v) + "</g>"); if (v > 0.1) in28("fx", spr69(X[i], Y - 60, v, 16, 250, 90)); }, function () {
        in28("c" + i, gAt(X[i], Y, K, gla69(w, {}))); in28("fx", shn69(X[i] - 52, Y - 86) + shn69(X[i] + 50, Y - 104) + shn69(X[i] + 56, Y - 30) + tag69(w, X[i], 302)); snd69(w); yes69(it); confetti(16); say("a2_" + w, n); later(function () { fst69(3 + r, X[i], 200, n); }, T(500)); });
      function next() { later(function () { note(""); in28("fx", ""); in28("c" + i, ""); var y = X[i]; SFX.pop39(); run37(T(700), function (v) { in28("fly", trv69(w, mix47(y, 720, v * v), Y, K, 1, v, 6)); }, function () { in28("fly", ""); var old = A.slice(); old[i] = ""; r++; r < R2.length ? item(old) : last(); }); }, T(500)); }
    }
    // the wrong one does not want to: it jumps at the tub, and Dad gets wet
    function wrong(i) {
      S.busy = true; miss = true; hush(); no69(); var w = A[i], a = [X[i], Y], b = [150, 268], s = 0, from = at.slice(); in28("c" + i, ""); snd69(w); acc = [0, 0, 0].map(function (z, j) { return A[j] === it.id ? (p > 0 ? 160 + p * 400 : 0) : 0; });
      run37(T(520), function (v) { var q = arcp(a, b, v, 34); in28("fly", gAt(q[0].toFixed(1), q[1].toFixed(1), K, omg69(w, { j: 3 }))); spo(mix47(from[0], B[0], v), mix47(from[1], B[1], v)); }, function () {
        SFX.spl34(); SFX.clo55(); dad({ wet: 1, face: "o", L: [-48, -112] }); run37(T(520), function (v) { tub(-15 * Math.sin(v * 3.14)); in28("fx", spr69(60, 200, v, 14, 90, 110)); }, function () { in28("fx", ""); tub();
          say("x_" + w, function () { run37(T(420), function (v) { var q = arcp(b, a, v, 26); in28("fly", gAt(q[0].toFixed(1), q[1].toFixed(1), K, ppl69(w, { j: 3 }))); }, function () { in28("fly", ""); one(i); dad(); ask(); }); }); }); });
    }
    function last() { S.busy = true; ["c0", "c1", "c2", "fly", "fx", "sp"].forEach(function (k) { in28(k, ""); }); dad({ face: "laugh", L: [-50, -150] }); in28("fx", [["dog", X[0]], ["duck", X[1]], ["baby", X[2]]].map(function (q) { return gAt(q[1], 274, K, gla69(q[0], {})) + shn69(q[1] - 50, 190) + shn69(q[1] + 52, 210) + tag69(q[0], q[1], 300, 0.9); }).join("")); confetti(40); SFX.fanfare(); say("fin2", function () { later(done, T(400)); }); }
    pnl69("听一听要洗谁，把海绵拖到他身上搓一搓（点一点他也行）！", my, S, function () { ask69(my, S, "q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S) && !hold, X: X, Y: [250, 250, 250], O: A, w: it.id, r: r, id: it.id, p: p, B: B, k: S.k }; };
    item();
  }
  function open2g69(cb) {
    var A = R2[0].A, X = [230, 379, 526]; world('<g pointer-events="none">' + gar69() + "</g>" + lay59(["dd", "pp", "hd", "st"])); in28("st", bar69(3)); in28("pp", A.map(function (w, i) { return gAt(X[i], 304, 1.18, ppl69(w, { j: 3 })); }).join(""));
    function dd(x, o) { in28("dd", gAt((58 + x).toFixed(1), 284, 1, dad69(o || { R: [52, -44] })) + gAt((88 + x).toFixed(1), 314, 1, tub69(0)) + gAt((88 + x).toFixed(1), 236, 1.1, spg69())); }
    opn60("i2", 1, [[60, function () { run37(T(1000), function (v) { dd(-190 * (1 - es39(v))); }, function () { dd(0, {}); SFX.spl34(); }); }], [1300, function () { SFX.wrg69(); in28("pp", A.map(function (w, i) { return gAt(X[i], 304, 1.18, omg69(w, { j: 3 })); }).join("")); }]], cb);
  }
