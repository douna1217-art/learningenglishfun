  /* ================= game 1: Kite Post. The kite carries one half of a page; the child flies it to the roll with the other half ================= */
  var JB103 = { nails: "nails", ladder: "climb", wall: "wall", wood: "carry", hole: "dig" };
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g103(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [234, 378, 524], Y = [122, 172, 122], p = { x: 86, y: 130, tx: 86, ty: 130 }, held = 0, L = null, rl = [0, 1, 2], N1 = [2, 2, 3], sp = -1;
    world('<g pointer-events="none"><g id="ya"></g></g>' + lay59(["wk", "ss", "kt", "r0", "r1", "r2", "fx", "st", "sf"]) + [0, 1, 2].map(function (i) { return '<g id="t' + i + '" class="tapc">' + hitAt(X[i], Y[i], 149, 150) + "</g>"; }).join("")); in28("st", bar69(r));
    function yard(n) { in28("ya", sit103({ t: "morning", n: n, x: 470 }) + win103()); }
    function half(o) { var w = it.have === "who" ? it.who : "", j = it.have === "job" ? JB103[it.job] : ""; in28("kt", '<g id="kk">' + kit103(w, j, o) + "</g>"); }
    function item() { it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / 3"); note(""); S.X = X; S.Y = Y; N1 = { nails: 2, ladder: 2, wall: 3 }; back(1); }
    function back(neu) { yard(N1[it.job]); in28("wk", ""); in28("fx", ""); half({}); p.x = neu ? -60 : p.x; p.y = 130; home(); fly(); SFX.win102(); [0, 1, 2].forEach(function (i) { roll(i, 0); mv73("r" + i, 700, Y[i], 1); }); run103(T(620), function (u) { [0, 1, 2].forEach(function (i) { mv73("r" + i, mix47(690 + i * 30, X[i], es39(u)), Y[i], 1); }); }, ask); }
    function roll(i, on) { in28("r" + i, '<g class="' + (on ? "wig103" : "swg103") + '" style="animation-duration:' + (on ? 0.22 : 0.9 + i * 0.13) + 's">' + gAt(0, 0, 1.28, rol102()) + (on ? spk103() : "") + "</g>"); }
    function home() { p.tx = 86; p.ty = 130; }
    function ask() { S.busy = false; var Q = [sy103(it.h)]; if (r === 0 && !miss) Q.push(sy103("miss1")); it.A.forEach(function (a, i) { Q.push(function (nx) { sp = i; roll(i, 1); say("p_" + a, function () { if (S.busy) return; roll(i, 0); nx(); }); }); }); ask103(my, S, Q.slice(0, 1).concat([function (nx) { [0, 1, 2].forEach(function (i) { roll(i, 0); }); nx(); }], Q.slice(1))); }
    // without its other half the kite cannot fly straight
    function fly(calm) { if (L) L.on = 0; L = lop55(function (g, h) { if (!$("kk")) { h.on = 0; return; } var dx = p.tx - p.x, dy = p.ty - p.y, l = Math.sqrt(dx * dx + dy * dy), v = Math.min(l, held ? 22 : 9) * (FAST ? 4 : 1); if (v > l) v = l; if (l > 0.5) { p.x += dx / l * v; p.y += dy / l * v; } draw(calm ? 4 * Math.sin(g / 600) : 17 * Math.sin(g / 260) + 6 * Math.sin(g / 120)); }); }
    function draw(rot) { mv73("kk", p.x, p.y, 0.98, rot); var bx = p.x - Math.sin(rot / 57.3) * 86, by = p.y + Math.cos(rot / 57.3) * 86; in28("ss", '<path d="M62 268 Q' + ((62 + bx) / 2 + 14).toFixed(0) + " " + (Math.max(268, by) + 14).toFixed(0) + " " + bx.toFixed(0) + " " + by.toFixed(0) + '" fill="none"' + s19(K19, 3.4) + '/><circle cx="62" cy="268" r="8" fill="#FFD84D"' + s19("#7A5A08", 3.4) + "/>"); }
    drg97(my, function (q) { if (!can28(my, S)) return; held = 1; lead(q); }, function (q) { if (held && can28(my, S)) lead(q); }, function (ok, q) { if (!held) return; held = 0; if (!ok || !can28(my, S)) return home(); near(q); });
    function lead(q) { p.tx = Math.max(50, Math.min(550, q[0] - 6)); p.ty = Math.max(100, Math.min(230, q[1])); }
    function near(q) { var i, b = -1; for (i = 0; i < 3; i++) if (Math.abs(q[0] - X[i]) < 72 && Math.abs(q[1] - Y[i]) < 76) b = i; if (b < 0) return home(); tap(b); }
    function tap(i) {
      S.busy = true; hush(); note(""); SFX.tap97(); if (L) L.on = 0; var a = it.A[i], ok = a === it.w, x0 = p.x, y0 = p.y, ex = X[i] - (ok ? 0 : 74), ey = Math.max(104, Y[i] - 10); SFX.whoosh(); if (ok) { mark(!miss, rcq55(it, "ke-")); yes103(it); } else { miss = true; no103(); }
      [0, 1, 2].forEach(function (k) { if (k !== i) in28("r" + k, ""); }); roll(i, 0);
      run103(T(420), function (u) { u = es39(u); p.x = mix47(x0, ex, u); p.y = mix47(y0, ey, u); draw(10 * Math.sin(u * 6.28)); }, function () { in28("r" + i, ""); SFX.flp102(); ok ? right(i) : wrong(i, a); });
    }
    function right(i) {
      var w = it.who, j = JB103[it.job], n = wait60(3, function () { later(function () { r++; r < R1.length ? item() : last(); }, T(650)); }), x0 = p.x, y0 = p.y; confetti(14); SFX.cho102(); in28("kt", '<g id="kk">' + kit103(w, j, { col: 1, bow: 1 }) + "</g>"); in28("fx", tag103(sen103(it), 190, 60, 0.95));
      run103(T(800), function (u) { u = es39(u); p.x = mix47(x0, 226, u); p.y = mix47(y0, 186, u); draw(4 * Math.sin(u * 9)); }, function () {
        p.tx = p.x; p.ty = p.y; fly(1); SFX.ham102(); if (it.job === "ladder") { var lu = -1, up = function (v) { v = Math.floor(v * 11) / 11; if (v !== lu) { lu = v; in28("wk", clm103(w, v)); } }; run103(T(2300), up, function () { yard(3); SFX.ding(); n(); }); return; }
        in28("wk", '<g id="wo">' + wrk102(w, j, { still: 0 }) + "</g>");
        run103(T(1100), function (u) { mv73("wo", it.job === "nails" ? mix47(300, 372, u) : 366, 322, 1); }, function () { if (it.job !== "nails") yard(it.job === "wall" ? 4 : 3); SFX.ding(); n(); });
      });
      say("a1_" + it.id, n); later(function () { fst69(r, X[i], Y[i], n); }, T(300));
    }
    // two heads or two tails: the kites whirl round each other, and at the tree nobody knows what to do
    function wrong(i, a) {
      var ww = it.have === "who", h2 = ww ? kit103(a, "", { sad: 1 }) : kit103("", JB103[a], {}), cx = p.x + 66, cy = 132; in28("r" + i, '<g id="k2">' + h2 + "</g>"); SFX.boi55(); half({ sad: 1 }); in28("ss", "");
      run103(T(1000), function (u) { var q = u * 6.28 * 1.5, R = 66; mv73("kk", cx - R * Math.cos(q), cy - 26 * Math.sin(q), 0.7, 30 * Math.sin(u * 18)); mv73("k2", cx + R * Math.cos(q), cy + 26 * Math.sin(q), 0.7, -30 * Math.sin(u * 18)); }, function () {
        p.x = cx - 66; p.y = cy; in28("kt", ""); in28("r" + i, ""); SFX.whoosh();
        in28("wk", ww ? '<g class="sha103">' + gAt(236, 320, 1.05, wrk102(it.who, "point", { sad: 1 })) + '</g><g class="sha103" style="animation-delay:-.3s">' + gAt(372, 320, 1.05, flip103(wrk102(a, "point", { sad: 1 }))) + "</g>" + ask4103(304, 190) : crw103("stand"));
        say(it.X[a], function () { p.x = 86; p.y = 130; back(0); });
      });
    }
    function last() { S.busy = S.over = true; if (L) L.on = 0; in28("kt", ""); in28("ss", ""); in28("fx", ""); in28("wk", ["bear", "frog", "rabbit", "monkey"].map(function (w, i) { return gAt(140 + i * 66, 322, 0.84, wrk102(w, "jump", { off: i * 0.2 })); }).join("")); SFX.fanfare(); confetti(30); later(done, T(1500)); }
    pnl103("风筝上只有一半。听一听三个纸卷，点一点缺的那一半！也可以按住风筝飞过去。", my, S);
    window.__a = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open1g103(cb) { world('<g pointer-events="none">' + sit103({ t: "morning", n: 2, x: 470 }) + win103() + '<g id="s0"></g><g id="o0">' + kit103("bear", "carry", { col: 1, bow: 1 }) + "</g></g>" + lay59(["wk", "st"])); in28("st", bar69(0)); SFX.win102(); in28("wk", gAt(330, 322, 0.9, wrk102("rabbit", "wave", {})) + gAt(394, 322, 0.9, wrk102("frog", "wave", { off: 0.3 }))); run103(T(3600), function (u) { var x = mix47(118, 320, es39(u)), y = 128 - 14 * Math.sin(u * 8); mv73("o0", x, y, 0.8, 8 * Math.sin(u * 14)); in28("s0", '<path d="M62 268 Q' + (x / 2 + 40) + " 250 " + x.toFixed(0) + " " + (y + 70).toFixed(0) + '" fill="none"' + s19(K19, 3.4) + "/>"); }, null); opn60("i1", 0, [], cb); }
