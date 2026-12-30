  /* ================= game 3: Rabbit Run. Both parts are heard; the finger leads the right rabbit along the forked path to the right place ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g106(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, RB = ["big", "little"], PL = ["bridge", "house", "tree"], RX = [[82, 126], [76, 272]], AR = [[82, 104], [82, 254]], AP = [[306, 114], [512, 196], [330, 256]], sel = -1, dn = null, mvd = 0, u = 0, k = 0, tu = 0, tk = 0, L = null, held = 0;
    // the way of rabbit s to place k: from its home to the fork (a quarter of the way), then on
    var WY = [0, 1].map(function (s) { return [0, 1, 2].map(function (k) { var A = [], i, a = RX[s], j = JN106, e = [[306, 118], [s ? 468 : 432, 208], [s ? 322 : 284, 284]][k], c = [[214, 126], [330, 194], [214, 274]][k]; for (i = 0; i <= 10; i++) A.push([mix47(a[0], j[0], i / 10), mix47(a[1], j[1], i / 10)]); for (i = 1; i <= 30; i++) { var v = i / 30; A.push([(1 - v) * (1 - v) * j[0] + 2 * v * (1 - v) * c[0] + v * v * e[0], (1 - v) * (1 - v) * j[1] + 2 * v * (1 - v) * c[1] + v * v * e[1]]); } return A; }); });
    world('<g pointer-events="none">' + mea106() + "</g>" + lay59(["co", "n0", "n1"]) + [0, 1].map(function (i) { return '<g id="t' + i + '" class="tapc">' + hitAt(AR[i][0], AR[i][1], 150, 148) + "</g>"; }).join("") + AP.map(function (p, i) { return '<g id="t' + (i + 2) + '" class="tapc">' + hitAt(p[0], p[1], [170, 156, 190][i], [148, 176, 148][i]) + "</g>"; }).join("") + lay59(["fx", "tg", "st", "sf"])); in28("st", bar69(6 + r)); in28("co", cor106(6 + r));
    function item() { it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / 3"); note(""); in28("tg", ""); home(); ask(); }
    function sit(i) { in28("n" + i, gAt(RX[i][0], RX[i][1] + 14, 0.86, rab105(1 - i, "stand", {}))); }
    function home() { sel = -1; held = 0; u = 0; in28("fx", ""); sit(0); sit(1); in28("brg", brd106(0)); }
    function ask() { S.busy = false; ask106(my, S, [sy106(it.s)]); }
    function pick(i) { if (sel === i) return; if (sel >= 0) sit(sel); sel = i; u = 0; tu = 0; SFX.tap97(); in28("n" + i, '<g id="rr">' + rab105(1 - i, "hop", {}) + "</g>"); put(); if (L) L.on = 0; L = lop55(function (g, h) { if (sel < 0 || !$("rr")) { h.on = 0; return; } move(); }); }
    function pos() { var A = WY[sel][k], q = Math.min(39.99, u * 40), i = Math.floor(q), v = q - i; return [mix47(A[i][0], A[i + 1][0], v), mix47(A[i][1], A[i + 1][1], v)]; }
    function put() { var q = pos(); mv73("rr", q[0], q[1] + 12, 0.86); }
    // to another place it goes back to the fork first
    function move() { var st = 0.024 * (FAST ? 4 : 1), t; if (tk !== k && u > 0.25) t = 0.25; else { k = tk; t = tu; } if (Math.abs(t - u) < st) u = t; else u += t > u ? st : -st; put(); }
    function near(p) { var b = 1e9, i, j, d, B = [0, 0]; for (i = 0; i < 3; i++) for (j = 0; j <= 40; j++) { d = Math.pow(WY[sel][i][j][0] - p[0], 2) + Math.pow(WY[sel][i][j][1] - p[1], 2); if (d < b - 0.01) { b = d; B = [i, j / 40]; } } return B; }
    function at(p, A, w, h) { for (var i = 0; i < A.length; i++) if (Math.abs(p[0] - A[i][0]) < w[i] / 2 && Math.abs(p[1] - A[i][1]) < h[i] / 2) return i; return -1; }
    drg97(my, function (p) { if (!can28(my, S)) return; dn = p; mvd = 0; var i = at(p, AR, [150, 150], [148, 148]); held = i >= 0; if (held) { hush(); S.tk++; pick(i); } }, function (p) { if (!held || !dn || !can28(my, S)) return; if (Math.abs(p[0] - dn[0]) + Math.abs(p[1] - dn[1]) > 14) mvd = 1; if (mvd) { var B = near(p); tk = B[0]; tu = B[1]; } }, function (ok, p) {
      var d = dn; dn = null; if (!ok || !d || !can28(my, S)) { held = 0; tu = 0; return; } var a = at(p, AP, [170, 156, 190], [148, 176, 148]);
      if (held && mvd) { held = 0; if (a >= 0) go(a); else if (tu > 0.85) go(tk); else tu = 0; return; } held = 0;
      if (a >= 0) { if (sel < 0) { SFX.tap97(); hush(); ask106(my, S, [sy106("m3_who"), sy106(it.s)]); } else go(a); }
    });
    function go(a) {
      S.busy = true; hush(); S.tk++; note(""); var w = RB[sel], p = PL[a], ok = w === it.who && p === it.pl, s = sel; if (L) L.on = 0; if (ok) { mark(!miss, rcq55(it, "kf-")); yes106(it); } else { miss = true; no106(w !== it.who ? 0 : 1); }
      function on() { var u1 = u; run106(T(80 + 1300 * (1 - u1)), function (v) { u = mix47(u1, 1, v); put(); }, function () { ok ? right(a, s) : wrong(a, s, w, p); }); }
      if (k !== a && u > 0.25) { var u0 = u; run106(T(300 * (u - 0.25) + 60), function (v) { u = mix47(u0, 0.25, v); put(); }, function () { k = tk = a; on(); }); } else { k = tk = a; on(); }
    }
    function rab(s, o, c) { var q = pos(); in28("n" + s, gAt(q[0], q[1] + 12, 0.86, '<g class="' + (c || "") + '">' + rab105(1 - s, "stand", o || {}) + "</g>")); }
    function right(a, s) {
      var n = wait60(2, function () { later(function () { r++; r < R3.length ? item() : last(); }, T(600)); }), q = pos(); SFX.cho102(); confetti(14); rab(s, { rope: 1 }); in28("tg", sen106(it.P, a === 2 ? 312 : 262, a === 2 ? 190 : 304, 0.8)); say(it.s, n);
      later(function () { rab(s, {}); in28("fx", '<g id="tf">' + thg105("rope") + "</g>"); run106(T(700), function (v) { var z = arcp([q[0], q[1] - 40], [552, 60], es39(v), 26); mv73("tf", z[0], z[1], mix47(0.8, 0.5, v)); }, function () { in28("fx", ""); in28("co", cor106(7 + r)); SFX.ding(); fst69(6 + r, 552, 80, n); }); }, T(900));
    }
    // the big rabbit makes the bridge swing; at the wrong place there is only an onion
    function wrong(a, s, w, p) {
      var q = pos(); if (p === "bridge" && w === "big") { SFX.bom57(); run106(T(1100), function (v) { var d = 9 * Math.sin(v * 25) * (1 - v * 0.6); in28("brg", brd106(d)); in28("n" + s, '<g transform="translate(' + q[0] + " " + (q[1] + 12) + ") rotate(" + -d * 1.4 + ') scale(.86)">' + rab105(1, "stand", {}) + "</g>"); }, exp); }
      else { SFX.boi55(); rab(s, { onion: 1 }, "sha106"); in28("fx", [-16, 18].map(function (d) { return '<path class="swg106" d="M' + (q[0] + 34 + d) + " " + (q[1] - (s ? 26 : 62)) + ' q-8 13 0 17 q8 -4 0 -17" fill="#4FA3E8"' + s19("#2F6FD6", 3) + "/>"; }).join("")); later(exp, T(700)); }
      function exp() { say(w !== it.who ? it.XW : it.XP[p], function () { in28("fx", ""); SFX.whoosh(); home(); ask(); }); }
    }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); in28("tg", ""); [0, 1].forEach(function (i) { in28("n" + i, gAt(RX[i][0], RX[i][1] + 14, 0.86, rab105(1 - i, "hop", {}))); }); later(done, T(1300)); }
    pnl106("哪一只兔子？去哪儿？用手指带着它沿小路走，或者先点兔子，再点地方！", my, S);
    window.__c = function () { return hk73(S, my, [AR[0][0], AR[1][0], AP[0][0], AP[1][0], AP[2][0]], [AR[0][1], AR[1][1], AP[0][1], AP[1][1], AP[2][1]], RB.concat(PL), { w: sel < 0 || RB[sel] !== it.who ? it.who : it.pl, who: it.who, pl: it.pl, sel: sel, r: r, id: it.id }); };
    item();
  }
  function open3g106(cb) { world('<g pointer-events="none">' + mea106() + gAt(84, 140, 0.86, rab105(1, "hop", {})) + gAt(82, 290, 0.86, rab105(0, "hop", {})) + "</g>" + lay59(["co", "st"])); in28("st", bar69(6)); in28("co", cor106(6)); opn60("i3", 2, [], cb); }
