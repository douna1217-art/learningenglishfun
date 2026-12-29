  /* ================= game 1: Peekaboo! Who hides in the basket, in the boot, behind the towel, in the cupboard? ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g69(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, H, X = PL69.map(function (p) { return p[0]; }), J = { j: 2 };
    world('<g pointer-events="none">' + lau69() + "</g>" + lay59(["p0", "p1", "p2", "p3", "fly", "fx"]) + hits69(4) + lay59(["st", "sf"])); in28("st", bar69(r));
    [0, 1, 2, 3].forEach(function (i) { in28("t" + i, hitAt(X[i], 180, 149, 280)); ends37("t", i, tap); });
    function drw(i, u, o) { in28("p" + i, gAt(X[i], 300, 1, plc69(i, H[i], u, o || J))); }
    function all() { [0, 1, 2, 3].forEach(function (i) { drw(i, 0); }); }
    function item() { it = R1[r]; miss = false; H = it.H.slice(); title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); all(); ask(); }
    function ask() { S.busy = false; ask69(my, S, "q1_" + it.id); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = H[i]; SFX.whoosh();
      if (!w) return run37(T(420), function (v) { drw(i, v); }, function () { SFX.wrg69(); say("nob", function () { run37(T(260), function (v) { drw(i, 1 - v); }, ask); }); });
      w === it.id ? right(i, w) : wrong(i, w);
    }
    function right(i, w) {
      var n = wait60(2, next), g = { "in": gla69(w, J) }; mark(!miss, rcq55(it, "pb-")); run37(T(460), function (v) { drw(i, es39(v), g); }, function () {
        drw(i, 1, g); snd69(w); confetti(22); yes69(it); in28("fx", tag69(it.id, Math.min(520, Math.max(80, X[i])), 300)); say("a1_" + w, n); later(function () { fst69(r, X[i], 130, n); }, T(700)); });
      function next() { later(function () { r++; if (r >= R1.length) return last(); in28("fx", ""); note(""); SFX.whoosh(); H = ["", "", "", ""]; run37(T(320), function (v) { drw(i, 1 - v); }, function () { all(); later(item, T(150)); }); }, T(500)); }
    }
    // the wrong one jumps out, makes its sound and hides again in the free place
    function wrong(i, w) {
      miss = true; var f = H.indexOf(""), to = fit69(f, w) ? f : i, k = 0.8; no69();
      run37(T(420), function (v) { drw(i, es39(v), { "in": omg69(w, J) }); }, function () { snd69(w); say("x_" + w, function () {
        H[i] = ""; drw(i, 1); SFX.boi55(); var a = [X[i], 262], b = [X[to], 262]; run37(T(560), function (v) { var p = arcp(a, b, v, to === i ? 60 : 34); in28("fly", gAt(p[0].toFixed(1), p[1].toFixed(1), k, omg69(w, J))); if (to !== i) { if (v < 0.6) drw(i, 1 - v / 0.6); drw(to, Math.min(1, v * 2)); } }, function () {
          in28("fly", ""); H[to] = w; SFX.pop39(); if (to !== i) drw(i, 0); run37(T(240), function (v) { drw(to, 1 - v); }, function () { drw(to, 0); ask(); }); }); }); });
    }
    function last() { S.busy = true; ["p0", "p1", "p2", "p3", "fx", "fly"].forEach(function (k) { in28(k, ""); }); in28("fx", [["rabbit", 120, 1.2], ["cat", 290, 1.2], ["mom", 470, 1.15]].map(function (p) { return gAt(p[1], 276, p[2], gla69(p[0], J)) + tag69(p[0], p[1], 300, 0.9); }).join("")); confetti(40); SFX.fanfare(); say("fin1", function () { later(done, T(400)); }); }
    pnl69("听一听要找谁，再点一点他躲的地方！", my, S, function () { ask69(my, S, "q1_" + it.id); });
    window.__a = function () { var o = [0, 1, 2, 3].filter(function (i) { return H[i]; }); return { can: can28(my, S), X: o.map(function (i) { return X[i]; }), Y: o.map(function () { return 230; }), O: o.map(function (i) { return H[i]; }), w: it.id, r: r, id: it.id, H: H.slice(), k: S.k }; };
    item();
  }
  // everybody is sticky; then all of them run and hide
  function open1g69(cb) {
    var A = [["dad", 70], ["cat", 178], ["mom", 420], ["duck", 520]]; world('<g pointer-events="none">' + lau69() + "</g>" + lay59(["pp", "st"])); in28("st", bar69(0));
    function sc(o, j) { return A.map(function (p) { return gAt(p[1], 300, AD69[p[0]] ? 1.05 : 1.15, (o ? omg69 : ppl69)(p[0], { j: j })); }).join("") + gAt(296, 302, 1.5, who68("baby", { jam: 1, toast: 1, face: "laugh", R: [38, -52] })); }
    in28("pp", sc(0, 3)); /* the lesson ends like this: the baby hugged everybody */
    opn60("i1", 0, [[1500, function () { SFX.wrg69(); in28("pp", sc(1, 3)); }], [2900, function () { SFX.whoosh(); run37(T(1500), function (v) { in28("pp", A.concat([["baby", 296]]).map(function (p, i) { var f = p[1] < 296 ? -1 : 1; return trv69(p[0], p[1] + f * 640 * v * v, 300, 1.1, f, v, 8, { j: 2 }); }).join("")); }, function () { in28("pp", [0, 1, 2, 3].map(function (i) { return gAt(PL69[i][0], 300, 1, plc69(i, R1[0].H[i], 0, { j: 2 })); }).join("")); SFX.pop39(); }); }]], cb);
  }
