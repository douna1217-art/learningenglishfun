  /* ================= game 2: The Runaway Yarn. The ball rolls after the finger, the yarn stays as the way ================= */
  var RD97 = []; // the red ways on the map: they stay to the end of the level
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) { RD97 = []; return open2g97(function () { playG2(0, done, 0, 1); }); }
    var my = run, S = { busy: true }, it, miss = false, A = ["farm", "store", "house", "sea"], X = A.map(function (a) { return PL97[a][0]; }), Y = A.map(function (a) { return PL97[a][1]; }), st = null, P = [], held = 0, B = [300, 214], G = [300, 214], roll = 0, hop = null;
    world('<g pointer-events="none">' + map97() + '<g id="rd"></g><g id="yn"></g><g id="kn"></g><g id="ca"></g><g id="gm"></g><g id="fl"></g><g id="yb"></g></g>' + A.map(function (a, i) { return '<g id="t' + i + '" class="tapc">' + hitAt(X[i], Y[i], 160, 148) + "</g>"; }).join("") + lay59(["fx", "ov", "st", "sf"])); in28("st", bar69(3 + r));
    function reds() { in28("rd", RD97.map(function (p) { return yrn97(p, 1); }).join("")); }
    function cat(m, x, y, f) { in28("ca", m === "run" ? qud46("cat", { run: 1 }) : sit46("cat")); mv73("ca", x === undefined ? 300 : x, y === undefined ? 128 : y, m === "run" ? 0.6 : 0.62, 0, f); }
    function ball(x, y) { roll += (x - B[0]) * 2.4; B = [x, y]; if (!$("yb").firstChild) in28("yb", yar96()); mv73("yb", x, y, 1, roll); }
    function item() { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / 3"); note(""); ["fx", "fl", "gm"].forEach(function (k) { in28(k, ""); }); reset(); ask(); }
    function reset() { st = null; P = []; in28("yn", ""); in28("kn", ""); reds(); cat(); ball(300, r === 2 ? 252 : 214); G = B.slice(); S.X = X; S.Y = Y; }
    function ask() { S.busy = false; if (hop) hop.on = 0; hop = lop55(function (g, h) { if (!$("yb")) { h.on = 0; return; } if (S.busy) return; step(); }); ask97(my, S, it.s, it.q); }
    function at(p) { var i, a; for (i = 0; i < 4; i++) { a = PL97[A[i]]; if (Math.abs(p[0] - a[0]) < 74 && Math.abs(p[1] - a[1]) < 72) return A[i]; } return null; }
    // the ball rolls after the finger
    function step() { if (!held) return; var dx = G[0] - B[0], dy = G[1] - B[1], l = Math.hypot(dx, dy); if (l < 1) return; var v = Math.min(1, FAST ? 1 : Math.max(0.3, 26 / l)); ball(B[0] + dx * v, B[1] + dy * v); draw(); }
    function draw() { if (st) in28("yn", yrn97([AN97[st]].concat(P, held && !at(G) ? [G] : []))); }
    drg97(my, function (p) { if (!can28(my, S)) return; held = 1; go(p); }, function (p) { if (held && can28(my, S)) go(p); }, function () { held = 0; });
    function go(p) {
      p = [Math.max(16, Math.min(584, p[0])), Math.max(40, Math.min(314, p[1]))]; G = p; var a = at(p);
      if (!st) { if (a) { st = a; P = []; SFX.on93(); in28("kn", knt97(AN97[a])); G = AN97[a].slice(); ball(G[0], G[1]); SFX.rol97(); S.tk = (S.tk || 0) + 1; hush(); } return; }
      if (a && a !== st) return end(a); if (a === st) { G = AN97[st].slice(); if (P.length < 3) P = []; return; } var q = P.length ? P[P.length - 1] : AN97[st]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 9) { P.push(p); if (P.length % 6 === 0) SFX.rub55(); }
    }
    function end(b) {
      S.busy = true; held = 0; hush(); note(""); var a = st, w = P.length < 3 ? wig97(AN97[a], AN97[b]) : [AN97[a]].concat(P, [AN97[b]]), L, ok = a === it.a && b === it.b, b0 = B.slice(); if (P.length < 3) P = []; L = len97(w); var drawn = P.length; SFX.rol97(); if (ok) { mark(!miss, rcq55(it, "kc-")); yes97(it); } else { miss = true; no69(); }
      run37(T(drawn ? 260 : 900), function (u) { if (drawn) { ball(mix47(b0[0], AN97[b][0], u), mix47(b0[1], AN97[b][1], u)); in28("yn", yrn97(w.slice(0, -1).concat([B]))); } else { var q = at97(w, L, u); ball(q.p[0], q.p[1]); in28("yn", yrn97(cut97(w, L, u))); } }, function () { in28("yn", yrn97(w)); ball(AN97[b][0], AN97[b][1]); ok ? right(w, L) : wrong(w, L, a, b); });
    }
    // the cat rolls the whole ball up again
    function wrong(w, L, a, b) {
      SFX.pop39(); later(function () { say("w_" + a + "_" + b, function () { say(a !== it.a ? "ru_from" : "ru_to", function () {
        var c0 = [300, 128], c1 = AN97[b]; run37(T(420), function (u) { cat("run", mix47(c0[0], c1[0], u), mix47(c0[1], c1[1] + 22, u), c1[0] < 300); }, function () { SFX.gig55(); run37(T(1100), function (u) { var q = at97(w, L, 1 - u); ball(q.p[0], q.p[1]); if ((run37.z = (run37.z || 0) + 1) % 3 === 0) { in28("yn", yrn97(cut97(w, L, 1 - u))); mv73("ca", q.p[0] + (q.f ? -34 : 34), q.p[1] + 22, 0.6, 0, !q.f); } }, function () { in28("yn", ""); in28("kn", ""); var e = AN97[a]; run37(T(420), function (u) { ball(mix47(e[0], 300, u), mix47(e[1], r === 2 ? 252 : 214, u)); mv73("ca", mix47(e[0], 300, u), mix47(e[1] + 22, 150, u), 0.6, 0, e[0] > 300); }, function () { SFX.tap97(); reset(); ask(); }); }); });
      }); }); }, T(200));
    }
    // Grandma rides on her bicycle along the yarn
    function right(w, L) {
      var n = wait60(3, fin), g = [bsw97(), gAt(0, -30, 0.95, bsk96(0)), skk97()][r]; confetti(12); in28("fl", fla97("from", AN97[it.a][0] + (it.a === "store" ? 6 : -8), AN97[it.a][1] - 6, 0.62) + fla97("to", AN97[it.b][0] + (it.b === "sea" ? 30 : 40), AN97[it.b][1] - 6, 0.62)); SFX.frm96(); say("a2_" + it.id, n); fst69(3 + r, AN97[it.b][0], AN97[it.b][1], n); in28("gm", grb96({ roll: 1, h: g })); mv73("gm", w[0][0], w[0][1] + 8, 0.44, 0, w[w.length - 1][0] < w[0][0]);
      in28("yb", ""); var ff = w[w.length - 1][0] < w[0][0]; run37(T(1900), function (u) { var q = at97(w, L, u), z = at97(w, L, Math.min(1, u + 0.04)); if (Math.abs(z.p[0] - q.p[0]) > 1.6) ff = z.p[0] < q.p[0]; mv73("gm", q.p[0], q.p[1] + 8, 0.44, 0, ff); }, function () { SFX.to96(); in28("gm", grb96({ h: g })); later(n, T(500)); });
      function fin() { RD97.push(w); later(function () { r++; r < R2.length ? item() : last(); }, T(300)); }
    }
    function last() { S.busy = S.over = true; ["fx", "fl", "gm", "yn", "kn", "yb", "ca"].forEach(function (k) { in28(k, ""); }); reds(); SFX.fanfare(); confetti(26); in28("ov", "<g>" + shr97() + gAt(150, 316, 1.35, gma97("wave")) + [270, 370, 470].map(function (x, i) { return '<g class="hop97" style="animation-delay:' + i * -0.2 + 's">' + gAt(x, 300, 2, sok96({})) + "</g>"; }).join("") + "</g>"); say("fin2", function () { later(done, T(400)); }); }
    pnl69("听一听，用手指从一个地方画到另一个地方！也可以先点出发的地方，再点到达的地方！", my, S, function () { ask97(my, S, it.s, it.q); });
    window.__b = function () { return hk73(S, my, X, Y, A, { w: it.a + "_" + it.b, r: r, id: it.id, a: it.a, b: it.b, st: st, B: B, red: RD97.length }); };
    item();
  }
  function bsw97() { return '<g transform="translate(0 -34)">' + gAt(-10, -4, 0.8, wlp97()) + gAt(12, -6, 0.8, wlp97()) + "</g>"; }
  function skk97() { return [-14, 2, 18].map(function (x) { return gAt(x, -26, 0.72, sok96({})); }).join(""); }
  // the shore, near: evening light comes later
  function shr97() { return bea96({ t: "day" }); }
  function open2g97(cb) {
    world('<g pointer-events="none">' + map97() + '<g id="yb">' + yar96() + '</g><g id="ca">' + qud46("cat", { run: 1 }) + "</g></g>" + lay59(["st"])); in28("st", bar69(3)); SFX.rol97();
    run37(T(2600), function (u) { var P = [[-30, 190], [180, 210], [300, 250], [420, 160], [300, 214]], L = len97(P), q = at97(P, L, es39(u)), z = at97(P, L, es39(Math.max(0, u - 0.1))); mv73("yb", q.p[0], q.p[1], 1, 900 * u); mv73("ca", z.p[0] - 10, z.p[1] + 12, 0.6, 0, z.f); }, function () { in28("ca", sit46("cat")); mv73("ca", 300, 128, 0.62); }); opn60("i2", 1, [], cb);
  }
