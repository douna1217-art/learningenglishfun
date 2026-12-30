  /* ================= game 3: Little Cooks. Only for and with tell where the second friend goes ================= */
  var A3 = ["pot", "table", "sofa"];
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g100(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [160, 358, 522], Y = [200, 210, 220], p = { x: 262, y: 328, tx: 262, ty: 328 }, held = 0, L = null, mv = 0, K = 0.96;
    world('<g pointer-events="none"><g id="ki"></g><g id="ck"></g><g id="fr"></g></g>' + '<g id="t0" class="tapc">' + hitAt(152, 190, 196, 220) + '</g><g id="t1" class="tapc">' + hitAt(350, 190, 170, 220) + '</g><g id="t2" class="tapc">' + hitAt(520, 190, 160, 220) + "</g>" + lay59(["fx", "st", "sf"])); in28("st", bar69(6 + r));
    function kit(o, side) { in28("ki", kit99(o || {})); in28("ck", side || cok100(it.a, 0)); }
    function item() { it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / 3"); note(""); in28("fx", ""); S.X = X; S.Y = Y; reset(); ask(); }
    function reset() { kit(); in28("fx", ""); p.x = p.tx = 262; p.y = p.ty = 328; mv = 0; in28("fr", '<g id="bb">' + frn100(it.b) + "</g>"); walk(); }
    function ask() { S.busy = false; ask100(my, S, it.s, it.q); }
    function step(f) { if (f !== mv) { mv = f; in28("bb", frn100(it.b, f)); } mv73("bb", p.x, p.y, K, 0, it.b === "cat" && f && p.tx < p.x); }
    function walk() { if (L) L.on = 0; L = lop55(function (g, h) { if (!$("bb")) { h.on = 0; return; } var dx = p.tx - p.x, dy = p.ty - p.y, l = Math.sqrt(dx * dx + dy * dy), v = Math.min(l, 11 * (FAST ? 5 : 1)); if (l > 1) { p.x += dx / l * v; p.y += dy / l * v; } step(l > 3 ? 1 : 0); }); }
    function home() { p.tx = 262; p.ty = 328; }
    drg97(my, function (q) { if (!can28(my, S)) return; held = 1; lead(q); }, function (q) { if (held && can28(my, S)) lead(q); }, function (ok, q) { if (!held) return; held = 0; if (!ok || !can28(my, S)) return home(); near(q); });
    function lead(q) { p.tx = Math.max(40, Math.min(560, q[0])); p.ty = Math.max(300, Math.min(332, q[1] + 60)); }
    function near(q) { if (q[1] > 304 && Math.abs(q[0] - 262) < 40) return home(); tap(q[0] < 254 ? 0 : q[0] < 438 ? 1 : 2); }
    function tap(i) { S.busy = true; hush(); note(""); SFX.tap97(); if (L) L.on = 0; var w = A3[i], ok = w === it.w, x0 = p.x, y0 = p.y, ex = [214, 392, 512][i]; p.tx = ex; if (ok) { mark(!miss, rcq55(it, "kd-")); yes100(it); } else { miss = true; no69(); } run37(T(Math.max(260, Math.abs(ex - x0) * 3)), function (u) { p.x = mix47(x0, ex, u); p.y = mix47(y0, 322, u); step(1); }, function () { in28("fr", ""); ok ? right(w) : wrong(w); }); }
    function wrong(w) {
      var b = it.b, a = it.a, go = function () { say(it.X[w], function () { SFX.whoosh(); reset(); ask(); }); };
      if (w === "pot") { // so wild that the foam climbs out of the pot
        SFX.bub99(); var c = cok100(a, 0) + cok100(b, 1, 1), k = -1; in28("ck", c); run37(T(1000), function (u) { var q = Math.floor(u * 8); if (q !== k) { k = q; in28("ki", kit99({ foam: Math.max(0.01, u) })); } }, function () { in28("ki", kit99({ foam: 1 })); SFX.boi55(); go(); });
      } else if (w === "table") { // the cat waits with a spoon, Frog alone lets the carrots roll
        kit({ sit: gAt(0, 0, 0.92, cat100s()) }); [0, 0.3, 0.6].forEach(function (d) { bz(150, d, 0.1, "triangle", 0.3); }); run37(T(1100), function (u) { in28("fx", [0, 1, 2].map(function (i) { var v = Math.max(0, Math.min(1, u * 1.4 - i * 0.2)); return v > 0 ? crr100(70 + v * (90 + i * 46), 262 + 50 * Math.min(1, v * 2) - (v > 0.5 ? 8 * Math.abs(Math.sin(v * 12)) : 0), v * 540 + i * 30) : ""; }).join("")); }, go);
      } else { kit(); in28("fx", (b === "cat" ? gAt(512, 266, 1, cur100("cat")) : gAt(512, 262, b === "bear" ? 0.96 : 1.1, fig99(b, "sleep", {})) + zz100(b === "bear" ? 556 : 546, b === "bear" ? 150 : 180))); later(go, T(500)); }
    }
    function right(w) {
      var b = it.b, n = wait60(2, function () { later(function () { r++; r < R3.length ? item() : last(); }, T(500)); });
      if (it.k === "for") { SFX.for99(); run37(T(800), function (u) { in28("fx", rib99(150, 150, 356, 170, u)); }, function () { SFX.ding(); in28("ki", kit99({ soup: 1, sit: '<g class="hop97">' + fig99(b, "sit", { bib: 1 }) + "</g>" })); in28("fx", tag100(sen100(it), 300, 62, 0.8)); }); kit({ sit: fig99(b, "sit", { bib: 1 }) }); }
      else { SFX.wit99(); SFX.bub99(); in28("ck", cok100(it.a, 0) + cok100(b, 1)); in28("fx", tag100(sen100(it), 300, 62, 0.86) + '<g class="pop69">' + rin99(330, 150, 1.2) + "</g>"); }
      confetti(14); say("a3_" + it.id, n); later(function () { fst69(6 + r, X[A3.indexOf(w)], 170, n); }, T(300));
    }
    function last() { S.busy = S.over = true; if (L) L.on = 0; in28("fr", ""); in28("ki", kit99({ steam: 1 })); in28("ck", cok100("frog", 0) + cok100("cat", 1)); in28("fx", gAt(360, 318, 0.86, crt99({ lid: 1, steam: 3 }))); SFX.fanfare(); confetti(30); later(done, T(1500)); }
    pnl100("听一听，带小伙伴去对的地方！点一点锅、桌子或者沙发，也可以用手指带着走！", my, S, function () { ask100(my, S, it.s, it.q); });
    window.__c = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function cat100s() { return sit46("cat", {}) + '<path d="M22 -34 L38 -46" fill="none"' + s19("#8A4B0C", 15) + '/><path d="M22 -34 L38 -46" fill="none"' + s19("#F7A23B", 8) + '/><path d="M40 -30 V-66"' + s19(K19, 8) + '/><path d="M40 -30 V-66"' + s19("#C9D2E3", 4) + '/><ellipse cx="40" cy="-72" rx="8" ry="10" fill="#C9D2E3"' + s19(K19, 3.6) + "/>"; }
  function open3g100(cb) { world('<g pointer-events="none">' + kit99({}) + cok100("frog", 0) + '<g id="o0"></g><g id="o1"></g></g>' + lay59(["st"])); in28("st", bar69(6)); SFX.bub99(); in28("o0", fig99("bear", "dance", { t: 0.6 })); in28("o1", fig99("duck", "dance", { t: 0.6 })); run37(T(2200), function (u) { mv73("o0", mix47(680, 330, u), 326, 0.96); mv73("o1", mix47(760, 430, u), 326, 0.96); }, function () { in28("o0", fig99("bear", "wave", {})); in28("o1", fig99("duck", "wave", {})); }); opn60("i3", 2, [], cb); }
