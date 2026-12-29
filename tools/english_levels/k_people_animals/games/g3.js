  /* ================= game 3: Music Train. The free wagon stops at the right one ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g69(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [110, 300, 490], Y = 214, K = 0.86, P = [], x = -80, go = 0, hold = 0, off = 0, x0 = 0, j = 0, C = [];
    world('<g pointer-events="none">' + gar69() + plt69() + "</g>" + lay59(["c0", "c1", "c2"]) + '<g pointer-events="none">' + rai69() + "</g>" + lay59(["tr", "fly", "fx"]) + hits69(3) + '<g id="en" class="tapc" style="touch-action:none;cursor:grab"></g>' + lay59(["st", "sf"])); in28("st", bar69(6 + r));
    P = R3.slice(0, r).map(function (q) { return q.id; }); [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(X[i], 132, 188, 196)); ends37("t", i, function () { if (can28(my, S) && !hold) stop(i); }); });
    function n() { return P.length + 1; } function home() { return 140 + (n() - 1) * 86; } function at(i) { return X[i] + 96 + (n() - 1) * 86; }
    var full = 0, l0 = Date.now(); function drw() { var t = Date.now(); in28("tr", tra69(x, 317, P, full ? 0 : 1, { m: go ? Math.sin(t / 85) : 0, t: go ? t / 900 : undefined, j: j })); }
    function grab() { in28("en", S.busy ? "" : hitAt(Math.min(520, x), 278, 164, 104)); }
    function roll(b, ms, cb) { go = 1; var a = x; run37(T(ms), function (v) { x = mix47(a, b, es39(v)); drw(); }, function () { go = 0; drw(); cb && cb(); }); }
    function one(i, h) { in28("c" + i, C[i] || h ? gAt(X[i], Y, K, h || ppl69(C[i], {})) : ""); }
    function item() {
      it = R3[r]; miss = false; full = 0; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("fx", ""); C = it.A.slice(); [0, 1, 2].forEach(function (i) { one(i); }); SFX.pop39(); x = -80; SFX.toot69(); mus69(function () { return go ? P : []; });
      later(ready, T(500)); roll(home(), 1100, function () { if (S.ok) { S.busy = false; grab(); } S.in_ = 1; }); S.in_ = 0; S.ok = 0;
      function ready() { S.ok = 1; ask69(my, S, "q3_" + it.id); if (S.in_) { S.busy = false; grab(); } }
    }
    function ask() { S.busy = false; grab(); ask69(my, S, "q3_" + it.id); }
    // drag the train: only the place where it is let go counts, passing somebody never does
    drag60("en", function (px) { if (!can28(my, S)) return false; hold = 1; off = x - px; x0 = x; }, function (px) { if (!hold || !can28(my, S)) return; x = Math.max(home() - 20, Math.min(640, px + off)); go = 1; drw(); }, function (px, py, no) {
      if (!hold) return; hold = 0; go = 0; if (!can28(my, S)) return; if (Math.abs(x - x0) < 12) { SFX.toot69(); x = x0; return drw(); } var b = -1, d = 78; if (!no) X.forEach(function (q, i) { if (Math.abs(q - px) < d) { d = Math.abs(q - px); b = i; } }); if (b >= 0) return stop(b); S.busy = true; roll(home(), 400, function () { S.busy = false; grab(); }); });
    function stop(i) { S.busy = true; grab(); hush(); note(""); SFX.toot69(); roll(at(i), Math.max(420, Math.min(1100, Math.abs(at(i) - x) * 2.2)), function () { C[i] === it.id ? right(i) : wrong(i); }); }
    function right(i) {
      var w = it.id, k2 = AD69[w] ? 0.72 : 0.8, wx = wx69(x, n()), ty = 317 - (AD69[w] ? 14 : w === "duck" ? 40 : w === "rabbit" ? 46 : 30), e = wait60(2, next); C[i] = ""; one(i); mark(!miss, rcq55(it, "mt-")); SFX.boi55();
      run37(T(520), function (v) { var q = arcp([X[i], Y], [wx, ty], v, 26); in28("fly", gAt(q[0].toFixed(1), q[1].toFixed(1), mix47(K, k2, v).toFixed(2), gla69(w, {}))); }, function () {
        in28("fly", ""); P.push(w); full = 1; drw(); snd69(w); yes69(it); in28("fx", tag69(w, Math.min(512, Math.max(80, wx)), 296, 0.86)); confetti(18); go = 1; var o = 1; run37(T(1500), function () { if (o) drw(); }, function () { o = 0; }); say("a3_" + w, e); fst69(6 + r, wx, 230, e); });
      function next() { later(function () { in28("fx", ""); note(""); SFX.toot69(); var a = x, b = 700 + P.length * 86; go = 1; run37(T(1500), function (v) { x = mix47(a, b, v * v); drw(); [0, 1, 2].forEach(function (z) { if (C[z] && v > 0.05) one(z, AD69[C[z]] ? fam68(C[z], { face: "laugh", R: [44, -132 - 8 * Math.sin(v * 30)] }) : ppl69(C[z], { face: "laugh" })); }); }, function () { go = 0; r++; r < R3.length ? item() : last(); }); }, T(500)); }
    }
    // the wrong one blows a funny note, and the whole train jumps
    function wrong(i) {
      miss = true; no69(); var w = C[i], b = AD69[w], tx = { dog: [0, -52], cat: [0, -46], duck: [36, -54], rabbit: [0, -42], baby: [0, -54], mom: [0, -115], dad: [0, -128], grandma: [0, -106] }[w]; go = 1; one(i, omg69(w, b ? { R: [26, tx[1] + 8] } : {}) + trp69(tx[0], tx[1], 1)); SFX.wrg69();
      run37(T(1000), function (v) { j = v; drw(); in28("fx", '<g transform="translate(' + (X[i] + 54 + 30 * v).toFixed(0) + " " + (Y + tx[1] * K - 10 - 46 * v).toFixed(0) + ") rotate(" + (200 * v).toFixed(0) + ')">' + note19(0, 0, "#D6321E", 1.7) + "</g>"); }, function () { j = 0; go = 0; drw(); in28("fx", ""); snd69(w); say("x_" + w, function () { one(i); roll(home(), 500, ask); }); });
    }
    function last() { S.busy = true; moff69(); ["c0", "c1", "c2", "fx", "fly"].forEach(function (k) { in28(k, ""); }); full = 1; x = -100; go = 1; mus69(function () { return P; }); roll(432, 1200, function () { go = 1; var o = 1; run37(T(60000), function () { drw(); }); in28("fx", P.map(function (w, i) { return '<path d="M' + (336 - i * 86) + ' ' + (i % 2 ? 108 : 150) + ' V' + [176, 172, 206][i] + '"' + s19("#43208A", 5) + '/>' + tag69(w, 336 - i * 86 + (i ? 0 : 20), i % 2 ? 104 : 150, 0.9); }).join("")); confetti(40); SFX.cheer(); say("fin3", function () { later(function () { moff69(); done(); }, T(700)); }); }); }
    pnl69("听一听要接谁，点一点他（也可以拖动小火车去接）！", my, S, function () { ask69(my, S, "q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S) && !hold, X: X, Y: [140, 140, 140], O: C, w: it.id, r: r, id: it.id, T: [Math.min(520, x), 278], P: P.length, k: S.k }; };
    item();
  }
  function open3g69(cb) {
    world('<g pointer-events="none">' + gar69() + plt69() + R3[0].A.map(function (w, i) { return gAt([110, 300, 490][i], 214, 0.86, ppl69(w, {})); }).join("") + rai69() + "</g>" + lay59(["tr", "st"])); in28("st", bar69(6));
    opn60("i3", 2, [[60, function () { SFX.toot69(); mus69(function () { return []; }); run37(T(4600), function (v) { in28("tr", tra69(mix47(-80, 740, v), 317, [], 1, { t: v * 5 })); }, moff69); }]], function () { moff69(); cb(); });
  }
