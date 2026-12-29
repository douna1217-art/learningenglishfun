  /* ================= game 1: The Dark Truck. The torch glides over three blankets; the right one flies off ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g81(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = XT81, Y = YT81, lit = -2, lx = X[0], ly = 208, gt = 0, hold = 0, mv = 0, dn = 0, A = [], off = 0;
    world('<g pointer-events="none">' + yrd81() + trk81('<g id="be"></g>' + flr81() + '<g id="b0"></g><g id="b1"></g><g id="b2"></g><g id="bk"></g>') + rmp81() + '<g id="ou"></g><g id="to"></g></g>' + lay59(["fly", "fx"]) + '<g id="hw" class="tapc" style="touch-action:none">' + [0, 1, 2].map(function (i) { return '<g id="t' + i + '" class="tapc">' + hitAt(X[i], 172, 149, 236) + "</g>"; }).join("") + "</g>" + lay59(["st", "sf"])); in28("st", bar69(r));
    function one(i, on) { in28("b" + i, A[i] ? gAt(X[i], Y, 1, bln81(i, A[i], on)) : ""); }
    function light(x, y) { var i, n = -1; lx = x; ly = y; in28("be", spt81(x, y)); in28("to", trc81(Math.atan2(y - TR81[1], x - TR81[0]) * 57.3)); for (i = 0; i < 3; i++) if (Math.abs(x - X[i]) < 66) n = i; if (n !== lit) { lit = n; for (i = 0; i < 3; i++) one(i, i === n && !S.dark); } }
    function item(old) {
      it = R1[r]; miss = false; off = 0; A = it.A.slice(); title(GAMES[0], (r + 1) + " / " + R1.length); note(""); ["fx", "fly", "bk"].forEach(function (k) { in28(k, ""); }); in28("ou", out81(r)); lit = -2; gt = 0; light(X[0], 208); if (old) { SFX.whoosh(); run37(T(500), function (u) { [0, 1, 2].forEach(function (i) { mv73("b" + i, 480 * (1 - es39(u)), 0, 1); }); }, ask); } else ask();
    }
    function ask() { S.busy = false; ask69(my, S, it.s); }
    // the light goes slowly from one blanket to the next, waits there, and follows the finger
    lop55(function (g, h) { if (!$("be")) { h.on = 0; return; } if (S.busy || S.over || dn || paused) { hold = g; return; } if (g < hold + (mv ? 1500 : 0)) return; mv = 0; gt += 1; var q = [0, 1, 2, 1], p = (g - (S.g0 = S.g0 || g)) / 1250, a = q[Math.floor(p) % 4], b = q[Math.floor(p + 1) % 4], u = Math.max(0, (p % 1 - 0.62) / 0.38), x = mix47(X[a], X[b], es39(u)); light(lx + (x - lx) * 0.22, 208 + (ly - 208) * 0.8); });
    function cl(x, y) { return [Math.max(150, Math.min(580, x)), Math.max(110, Math.min(240, y))]; }
    drag60("hw", function (x, y) { if (!can28(my, S)) return false; dn = 1; mv = 0; S.p = [x, y]; }, function (x, y) { if (!dn || !can28(my, S)) return; if (Math.hypot(x - S.p[0], y - S.p[1]) > 16) mv = 1; if (mv) { var q = cl(x, y); light(q[0], q[1]); } }, function (x, y, no) { dn = 0; if (no || mv || !can28(my, S)) return; var i = [0, 1, 2].filter(function (j) { return Math.abs(x - X[j]) <= 75; })[0]; if (i == null) return; tap(i); });
    $("sv").addEventListener("pointermove", function (e) { if (dn || e.pointerType !== "mouse" || !can28(my, S)) return; var q = at60(e); if (q[0] > 140 && q[1] > 46) { q = cl(q[0], q[1]); mv = 1; hold = 1e12; light(q[0], q[1]); S.ms = 1; } });
    function tap(i) { S.busy = true; hush(); note(""); light(X[i], 208); SFX.whoosh(); var w = A[i], ok = w === it.w; in28("b" + i, ""); in28("bk", gAt(X[i], Y - 4, siz81(w, 104), one81(w, pp81(w) ? "clap" : "", { bare: 1 })));
      run37(T(480), function (u) { in28("fly", '<g transform="translate(' + X[i] + " " + (Y - 190 * es39(u)).toFixed(1) + ") rotate(" + (28 * u).toFixed(1) + ") scale(1 " + (1 - 0.4 * u).toFixed(2) + ')">' + bln81(i, w, 0).replace("#39427A", BC81[i]) + "</g>"); }, function () { ok ? right(i, w) : wrong(i, w); }); }
    // the wrong one: the clock rings and hops, a child laughs; then the blanket comes down again
    function wrong(i, w) {
      miss = true; no69(); var k = siz81(w, 104); w === "clock" ? SFX.rng81() : pp81(w) ? SFX.gig55() : SFX.boi55(); in28("bk", '<g id="hp"><g class="' + (pp81(w) ? "" : "rng81") + '">' + one81(w, pp81(w) ? "dance" : "", { bare: 1 }) + "</g></g>"); in28("fly", "");
      run37(T(900), function (u) { mv73("hp", X[i], Y - 4 - 30 * Math.abs(Math.sin(u * 9.4)), k); }, function () { in28("bk", gAt(X[i], Y - 4, k, one81(w, "stand", {}))); say(it.X[w], function () { SFX.whoosh(); run37(T(420), function (u) { in28("fly", gAt(X[i], Y - 190 * (1 - u), 1, bln81(i, w, 0).replace("#39427A", BC81[i]))); }, function () { in28("fly", ""); in28("bk", ""); lit = -2; light(X[i], 208); S.g0 = 0; hold = 0; ask(); }); }); });
    }
    function right(i, w) {
      var n = wait60(3, next), k = siz81(w, 104); mark(!miss, rcq55(it, "ps-")); yes81(it); in28("fly", ""); in28("fx", tag81(it.k, w, X[i], 74, 0.94) + shn69(X[i] - 60, 130) + shn69(X[i] + 60, 150)); confetti(18); say("a1_" + it.id, n); fst69(r, X[i], 130, n); if (pp81(w)) SFX.gig55(); else SFX.chime();
      later(function () {
        if (pp81(w)) { in28("bk", ""); var a = [X[i], Y - 4], b = HP81[w]; run37(T(1000), function (u) { var q = u < 0.55 ? [mix47(a[0], 176, u / 0.55), a[1] + 8] : [mix47(176, b[0], (u - 0.55) / 0.45), mix47(a[1] + 8, b[1], Math.min(1, (u - 0.55) / 0.3))]; if (!$("rn")) in28("fly", '<g id="rn"><g transform="scale(-1 1)">' + per80(w, "run", { t: 0.44 }) + "</g></g>"); mv73("rn", q[0], q[1], mix47(k, 0.7, u)); }, function () { in28("fly", ""); in28("ou", out81(r + 1)); n(); }); }
        else { in28("ou", out81(r, 0)); in28("fly", '<g id="rn">' + per80("gpa", "march", {}) + "</g>"); run37(T(700), function (u) { mv73("rn", mix47(38, X[i] - 60, u), mix47(250, Y + 14, Math.min(1, u * 1.6)), mix47(0.72, 0.86, u)); }, function () { in28("bk", ""); SFX.pop(); in28("fly", '<g id="rn">' + per80("gpa", "carry", { h: gAt(0, 18, 0.62, tng80("lamp")) }) + "</g>"); run37(T(850), function (u) { mv73("rn", mix47(X[i] - 60, 38, u), mix47(Y + 14, 250, Math.max(0, u * 1.6 - 0.6)), mix47(0.86, 0.72, u)); }, function () { in28("fly", ""); in28("ou", out81(r, 2)); n(); }); }); }
      }, T(850));
    }
    function next() { later(function () { r++; r < R1.length ? item(1) : last(); }, T(300)); }
    function last() { S.busy = S.over = true; in28("fx", ""); ["b0", "b1", "b2", "bk", "be", "to"].forEach(function (k) { in28(k, ""); }); in28("be", '<rect x="146" y="46" width="440" height="244" fill="#FFE9B8"/>'); in28("fx", ["sam", "zoe"].map(function (w, i) { return gAt(280 + i * 170, YT81 - 2, 0.98, per80(w, "clap", { bare: 1 })); }).join("")); in28("ou", out81(2, 2)); SFX.fanfare(); confetti(36); say("fin1", function () { later(done, T(500)); }); }
    pnl69("听一听，毯子下面要找的是人还是东西？点一点那条毯子！手指滑一滑，手电筒会跟着走。", my, S, function () { ask69(my, S, it.s); });
    window.__a = function () { return hk73(S, my, X, [200, 200, 200], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open1g81(cb) {
    var A = R1[0].A; world('<g pointer-events="none">' + yrd81() + trk81('<g id="be"></g>' + flr81() + '<g id="bb"></g>') + rmp81() + out81(0) + '<g id="to"></g></g>' + lay59(["hd", "fx", "st"])); in28("st", bar69(0)); in28("to", trc81(-20));
    in28("fx", '<g id="k0">' + per80("mia", "run", { t: 0.44 }) + "</g>"); SFX.gig55(); run37(T(1500), function (u) { mv73("k0", mix47(96, 420, u), mix47(318, 280, Math.min(1, u * 2)), 0.8); }, function () { in28("fx", ""); SFX.whoosh(); in28("bb", A.map(function (w, i) { return gAt(XT81[i], YT81, 1, bln81(i, w, 0)); }).join("")); });
    opn60("i1", 0, [[2900, function () { SFX.pop(); run37(T(9000), function (u) { var x = 363 - 170 * Math.cos(u * 12), y = 122; in28("be", spt81(x, y)); in28("to", trc81(Math.atan2(y - TR81[1], x - TR81[0]) * 57.3)); }); }]], cb);
  }
