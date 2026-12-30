  /* ================= game 2: Cable Cars in the Rain. One car after the other; stop the right one ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g100(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, cur = 0, L = null, cx = 186, X = [230, 230, 230], Y = [170, 170, 170], RG = 238, K = 1.18, CC = ["#E5324E", "#2F7FD9", "#8C5BC9"];
    world('<g pointer-events="none">' + sky100() + '<g id="pl"></g><g id="ca"></g><g id="cl"></g></g><g id="t0" class="tapc">' + hitAt(300, 185, 600, 290) + "</g>" + lay59(["rn", "fx", "st", "sf"])); in28("st", bar69(3 + r)); ends37("t", 0, tap);
    function car(v, g) { var h = car100(it.id, v, g); in28("ca", '<g id="cb">' + cab99(h[0], { c: CC[it.A.indexOf(v)] }) + "</g>"); in28("pl", h[1]); put(); }
    function put() { mv73("cb", cx, 278, K, 0); }
    function item() { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / 3"); note(""); in28("fx", ""); in28("rn", ""); S.X = X; S.Y = Y; cur = 0; film(1); ask(); }
    function ask() { S.busy = false; ask100(my, S, it.s, it.q); }
    // a car stands still for three seconds, then a cloud drifts by and the next one is there
    function film(sw) {
      if (L) L.on = 0; var H = 3000, C = 900, base = 0, n = 0, chg = 0; in28("cl", '<g id="cd">' + gAt(0, 26, 3, fog100()) + "</g>"); mv73("cd", 900, 170, 1); cx = 170; if (sw) car(it.A[cur]);
      L = lop55(function (g, h) { if (!$("cd")) { h.on = 0; return; } var t = g % (H + C), k = Math.floor(g / (H + C)); if (t < H) { cx = 170 + 24 * t / H; put(); if (chg) { chg = 0; mv73("cd", 1000, 170, 1); } } else { var u = (t - H) / C; mv73("cd", mix47(940, -340, u), 170, 1); if (u >= 0.5 && !chg) { chg = 1; cur = (cur + 1) % it.A.length; cx = 170; car(it.A[cur]); } } });
    }
    function tap() { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap97(); if (L) L.on = 0; mv73("cd", 1000, 170, 1); var v = it.A[cur], ok = v === it.w; if (ok) { mark(!miss, rcq55(it, "kd-")); yes100(it); } else { miss = true; no69(); } SFX.clo55(); var x0 = cx; run37(T(260), function (u) { cx = mix47(x0, 190, u); put(); }, function () { ok ? right(v) : wrong(v); }); }
    // this car gets a rain cloud
    function wrong(v) { SFX.rai99(); in28("rn", '<g id="rc">' + gAt(0, 0, 1.7, fog100().replace("#F4F6FB", "#6C7A94").replace("#C5CFE2", "#4A5670")) + '</g><svg y="96" width="600" height="190" viewBox="0 96 600 190">' + drp99(38) + "</svg>"); run37(T(420), function (u) { mv73("rc", mix47(-200, 250, es39(u)), 78, 1); }, function () { if (v === "back") later(function () { car(v, 1); SFX.ding(); }, T(1300)); later(function () { say(it.X[v], function () { in28("rn", ""); cur = (cur + 1) % it.A.length; film(1); ask(); }); }, T(450)); }); }
    function right(v) {
      var n = wait60(2, function () { later(away, T(600)); }); confetti(14); in28("fx", tag100(sen100(it), 300, 62, 0.86));
      if (it.k === "with") { SFX.wit99(); in28("fx", tag100(sen100(it), 300, 62, 0.86) + '<g class="pop69">' + rin99(440, 190, 1.3) + "</g>"); if (it.id === "sing") SFX.mus100(); }
      else { SFX.for99(); run37(T(700), function (u) { in28("rn", rib99(284, 176, 340, 160, u)); }, function () { car(v, 1); SFX.ding(); }); }
      say("a2_" + it.id, n); fst69(3 + r, cx, 150, n);
    }
    function away() { in28("fx", ""); in28("rn", ""); SFX.whoosh(); var x0 = cx; run37(T(600), function (u) { cx = mix47(x0, 780, u * u); put(); }, function () { in28("pl", ""); r++; r < R2.length ? item() : last(); }); }
    function last() { S.busy = S.over = true; if (L) L.on = 0; in28("cl", ""); in28("pl", gAt(400, 262, 0.92, fig99("bear", "dance", {})) + gAt(482, 262, 1.1, fig99("frog", "dance", { off: 0.3 })) + gAt(556, 262, 1.06, fig99("duck", "dance", { off: 0.6 }))); it = R2[2]; in28("ca", gAt(190, 278, K, cab99(gAt(0, -14, 1, sit46("cat", {})), {}))); SFX.fanfare(); confetti(30); later(done, T(1500)); }
    pnl100("一辆一辆的缆车开过来。看到对的那一辆，就点一下！没看清也不要紧，它们会再来！", my, S, function () { ask100(my, S, it.s, it.q); });
    window.__b = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id, now: it.A[cur] }); };
    item();
  }
  function open2g100(cb) { world('<g pointer-events="none">' + sky100() + '<g id="o0">' + cab99(gAt(-42, -4, 0.96, fig99("bear", "wave", {})) + gAt(46, -4, 1.18, fig99("duck", "wave", {})), {}) + "</g></g>" + lay59(["rn", "st"])); in28("rn", drp99(22)); in28("st", bar69(3)); SFX.rai99(); run37(T(3000), function (u) { mv73("o0", mix47(-140, 190, es39(u)), 278, 1.18); }, null); opn60("i2", 1, [], cb); }
