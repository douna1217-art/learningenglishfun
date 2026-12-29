  /* ================= game 3: Seesaw Lights. Who is called jumps on the board, and the lamp flies ================= */
  // what happens with the wrong ones: nod (the lamp only nods), half (up a little, down again), over (over the tree and back), sky (out of the picture, back with a plop)
  var KD77 = { frogs: { frog: "nod", ducks: "over" }, ducks: { duck: "half", cows: "sky" }, cow: { cows: "over", frog: "tram" } }, LX77 = 194;
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g77(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, A0 = -11, ang = A0;
    world('<g pointer-events="none" id="bg"></g>' + lay59(["ey", "hen", "hf", "bd", "lm", "gr", "lt", "a0", "a1", "a2", "ck", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(6 + r)); hom77(2); in28("gr", ""); [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(XF75[i], 256, 190, 148)); ends37("t", i, tap); });
    function sky(n) { in28("bg", eve77(n)); } function board(a) { ang = a; in28("bd", brd77(a)); }
    function lamp(on) { var L = LS77[r]; in28("lm", lmp77(L[2], on)); } function rest(a) { var L = LS77[r]; pos40("lm", LX77, end77y(a, LX77 - SX77) - 2 * L[2] - 10, 1); }
    function put(i) { in28("a" + i, grp77(it.A[i], "stand", 0, "m" + i)); mv73("a" + i, XF75[i], 316, kg77(it.A[i])); }
    // where part j of the group stands on the right end of the board (inside the layer a_i)
    function spot(i, j, a) { var w = it.A[i], k = kg77(w), b = b77(w), kk = Q77[b] ? 0.72 : 0.8, g = m77(w) ? (Q77[b] ? 20 : 30) : 0, x = 402 + (j - 1) * g * (m77(w) ? 1 : 0) - (m77(w) ? 6 : 0), y = end77y(a, x - SX77); return [(x - XF75[i]) / k, (y - 316) / k, kk]; }
    function set(i, j, x, y, k) { var e = $("m" + i + j); if (e) e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + k.toFixed(3) + ")"); }
    function hop(i, back, cb) { // one after the other: hop, hop, hop
      var w = it.A[i], n = m77(w) ? 3 : 1, last = -1; in28("a" + i, grp77(w, b77(w) === "frog" ? "jump" : "run", 0, "m" + i)); run37(T(n > 1 ? 1050 : 650), function (u) { for (var j = 0; j < n; j++) { var q = n > 1 ? Math.max(0, Math.min(1, u * 1.9 - j * 0.45)) : u, p = pos77(w, j), s = spot(i, j, ang), a = back ? [s[0], s[1]] : p, b = back ? p : [s[0], s[1]], z = arcp(a, b, q, 44); if (q > 0 && last < j) { last = j; SFX.pop39(); } set(i, j, z[0], z[1], back ? mix47(s[2], 1, q) : mix47(1, s[2], q)); } }, function () { in28("a" + i, grp77(w, "stand", 0, "m" + i)); for (var j = 0; j < n; j++) { var p = pos77(w, j), s = spot(i, j, ang); back ? set(i, j, p[0], p[1], 1) : set(i, j, s[0], s[1], s[2]); } cb(); });
    }
    function ride(i) { var n = m77(it.A[i]) ? 3 : 1, j; for (j = 0; j < n; j++) { var s = spot(i, j, ang); set(i, j, s[0], s[1], s[2]); } }
    function tilt(i, to, ms, cb, lampToo) { var a = ang; run37(T(ms), function (u) { board(mix47(a, to, es39(u))); ride(i); if (lampToo) rest(ang); }, cb); }
    function item(old) { it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); ["fx", "lt"].forEach(function (k) { in28(k, ""); }); sky(r); in28("ey", eys76(42, 184, 0.62)); board(A0); lamp(0); rest(A0); it.A.forEach(function (w, i) { put(i); }); if (old) SFX.pop39(); ask(); }
    function ask() { S.busy = false; ask69(my, S, "q3_" + it.id); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); in28("lt", ""); SFX.pop(); hop(i, 0, function () { snd77(it.A[i]); it.A[i] === it.w ? right(i) : wrong(i, (KD77[it.w] || {})[it.A[i]] || "nod"); }); }
    function wrong(i, kd) {
      miss = true; no69(); var L = LS77[r], y0 = end77y(A0, LX77 - SX77) - 2 * L[2] - 10;
      function end() { later(function () { hop(i, 1, function () { board(A0); rest(A0); put(i); both77(it, i, XF75, ask); }); }, T(250)); }
      if (kd === "nod" || kd === "tram") { var n = 0; SFX.boi55(); return run37(T(kd === "nod" ? 900 : 1300), function (u) { var j = Math.sin(u * 19) * (1 - u); board(A0 + 2.2 * Math.abs(j)); ride(i); pos40("lm", LX77 + 5 * j, y0, 1); if (kd === "tram") { var s = spot(i, 0, ang); set(i, 0, s[0], s[1] - 60 * Math.abs(Math.sin(u * 9.42)) * (1 - u * 0.5), s[2]); } }, end); }
      if (kd === "half") { return tilt(i, 0, 260, function () { SFX.boi55(); run37(T(700), function (u) { pos40("lm", LX77, mix47(end77y(0, LX77 - SX77) - 2 * L[2] - 10, y0, u) - 150 * u * (1 - u), 1); if (u > 0.5) { board(A0 * (u - 0.5) * 2); ride(i); } }, end); }, 1); }
      // too many, too heavy: it flies away
      SFX.bom57(); tilt(i, -A0, 200, function () {
        SFX.whoosh(); var P = kd === "over" ? function (u) { return u < 0.5 ? [mix47(LX77, -60, u * 2), y0 - 190 * Math.sin(u * 3.14 * 1.2) + (u > 0.4 ? 0 : 0)] : [mix47(-60, LX77, u * 2 - 1), mix47(-40, y0, (u * 2 - 1) * (u * 2 - 1))]; } : function (u) { return [LX77, u < 0.35 ? mix47(y0, -90, u / 0.35) : u < 0.6 ? -90 : mix47(-90, y0, Math.pow((u - 0.6) / 0.4, 2))]; }, f = 0;
        run37(T(kd === "over" ? 1700 : 1900), function (u) { var p = P(u); pos40("lm", p[0], p[1], 1); if (u > 0.55 && !f) { f = 1; SFX.fall47(); } if (u > 0.85) { board(mix47(-A0, A0, (u - 0.85) / 0.15)); ride(i); } }, function () { SFX.boi55(); in28("fx", sts73(LX77, 118)); later(function () { in28("fx", ""); }, T(500)); end(); });
      }, 0);
    }
    function right(i) {
      var w = it.w, L = LS77[r], n = wait60(3, next), y0; mark(!miss, rcq55(it, "ps-")); yes77(w); say("a3_" + it.id, n); SFX.bom57();
      tilt(i, -A0, 200, function () {
        SFX.whoosh(); y0 = end77y(A0, LX77 - SX77) - 2 * L[2] - 10; run37(T(850), function (u) { var p = arcp([LX77, y0], [L[0], L[1]], es39(u), 26); pos40("lm", p[0], Math.max(16, p[1]), 1); }, function () {
          SFX.bel57(); lamp(1); in28("bg", eve77(r)); in28("fx", tag77(w, 330, 60, 1)); confetti(18); fst69(6 + r, 300, 130, n); later(function () { sky(r + 1); in28("lm", ""); snd77(w); hop(i, 1, function () { put(i); n(); }); }, T(700));
        });
      }, 0);
    }
    function next() { later(function () { r++; r < R3.length ? item(1) : last(); }, T(500)); }
    // the light of the moon lamp falls on somebody under the tree
    function last() { S.busy = S.over = true; ["fx", "lm", "ey"].forEach(function (k) { in28(k, ""); }); board(A0); in28("ck", '<g class="hop69">' + ani76("chick", "sing") + "</g>"); mv73("ck", 92, 212, 1.15); in28("fx", shn69(66, 158) + shn69(136, 166)); SFX.pip77(); SFX.fanfare(); confetti(36); say("fin3", function () { in28("fx", ""); run77(92, 212, 1.15, 3, function () { later(done, T(300)); }); }); }
    pnl69("听一听叫谁来，点一点它！", my, S, function () { ask69(my, S, "q3_" + it.id); });
    window.__c = function () { return hk73(S, my, XF75, [256, 256, 256], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open3g77(cb) {
    world('<g pointer-events="none">' + eve77(0) + "</g>" + lay59(["ey", "hen", "hf", "bd", "lm", "l2", "l3", "st"])); in28("st", bar69(6)); hom77(2); in28("bd", brd77(-11)); in28("ey", eys76(42, 184, 0.62));
    opn60("i3", 2, [[500, function () { SFX.pip77(); }], [3400, function () { SFX.chime(); [["lm", 210, 0], ["l2", 300, 1], ["l3", 400, 2]].forEach(function (q) { in28(q[0], '<g class="hop69" style="animation-delay:-' + q[2] * 0.2 + 's">' + gAt(0, -LS77[q[2]][2] * 2 - 20, 1.3, lmp77(LS77[q[2]][2], 0)) + "</g>"); pos40(q[0], q[1], 318, 1); }); }]], cb);
  }
