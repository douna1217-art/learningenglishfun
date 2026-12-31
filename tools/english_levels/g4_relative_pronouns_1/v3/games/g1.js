  /* ================= game 1: Memory Tubes. A memory flies out of Bolt; its little word says which tube it needs ================= */
  var SL4 = [-76, 6, 88, -62, 44]; // where the memories stand in their room: boy, girl, Dino; clock, cat
  function bbl4(L, w, bad) { // the words in the bubble
    var h = '<ellipse rx="196" ry="56" fill="#fff"' + s19("#4FA3E0", 5) + '/><path d="M-160 -20 Q-140 -42 -96 -46" fill="none"' + s19("#BFE3FA", 7) + "/>";
    return h + L.map(function (t, i) { return row4(t.split(" _").reduce(function (a, p, j) { if (j) a.push(w ? [w, bad ? "x" : "w"] : ["", "gap"]); if (p) a.push([p, ""]); return a; }, []), 0, i ? 26 : -20, 28, 350).h; }).join("");
  }
  function rms4(r, u, sk) { // the memories that are home already
    var P = [["", ""], ["", ""]], S = [[0, -80, 0.58], [1, -62, 0.86], [1, 44, 0.8], [0, 4, 0.5], [0, 88, 0.52]]; for (var i = 0; i < r; i++) if (i !== sk) P[S[i][0]][0] += at4(S[i][1], 312, i === 0 ? '<g transform="translate(-6 0)">' + IT4[0](u) + "</g>" : IT4[i](i === 4 ? 0.9 : u), S[i][2] * (i === 0 ? 0.9 : 1)); return [P[0][0], P[1][0]];
  }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g4(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, home = r, big = null, ux = [131, 469], bp = [300, 60], p0 = null, mvd = 0, face = "";
    world('<g pointer-events="none">' + '<g id="bg"></g>' + lay59(["u0", "u1", "bo", "fx", "bb"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0" class="tapc"/>');
    in28("bg", R30(0, 0, 600, 330, 0, "#33406B") + [[40, 30], [560, 36], [28, 100], [576, 104], [90, 60], [514, 70]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4" fill="#8FA2DC"/>'; }).join("") + '<path d="M262 326 H338"' + s19("#1D2340", 12) + "/>");
    [0, 1].forEach(function (k) { in28("u" + k, tub4(k) + '<g id="c' + k + '"></g><g id="x' + k + '"></g>'); });
    function put() { [0, 1].forEach(function (k) { mv73("u" + k, ux[k], 0, 1); }); }
    function bub(k, a) { mv73("bb", bp[0], bp[1], k == null ? 1 : k, a || 0); }
    mov4(function (u) { var H = rms4(home, u * 0.5); [0, 1].forEach(function (k) { if ($("c" + k)) in28("c" + k, H[k]); }); if (big) in28("x" + big.k, R30(-121, 211, 242, 112, 6, big.ok ? "#FFF8DC" : "#FFE1DB") + at4(big.x || 0, 316, big.f((u - (big.t = big.t == null ? u : big.t)) * (big.ok === 2 ? 1 : 0.7)), big.s)); in28("bo", at4(300, 326, bolt4({ face: face }), 0.66)); });
    function side(cb) { var a = it.left ? 131 : 469, b = ux.slice(); if (b[0] === a) return cb(); SFX.whoosh(); run106(T(800), function (u) { var v = es39(u); ux = [mix47(b[0], a, v), mix47(b[1], 600 - a, v)]; put(); }, cb); }
    function item() {
      it = R1[r]; miss = false; big = null; face = ""; title(GAMES[0], (r + 1) + " / 5"); note(""); ["x0", "x1", "bb"].forEach(function (k) { in28(k, ""); }); put();
      side(function () { in28("bb", bbl4(it.L)); SFX.pop(); run106(T(600), function (u) { bp = [300, mix47(196, 60, es39(u))]; bub(0.15 + 0.85 * u); }, ask); });
    }
    function ask() { bp = [300, 60]; bub(); ask4(my, S, "q1_" + it.n); }
    function at(p) { return p[1] < 110 ? -1 : Math.abs(p[0] - ux[0]) < 134 ? 0 : Math.abs(p[0] - ux[1]) < 134 ? 1 : -1; }
    drg97(my, function () { return can28(my, S); }, function (p) { p0 = p; mvd = 0; }, function (p) { if (!p0 || S.busy) return; if (Math.hypot(p[0] - p0[0], p[1] - p0[1]) > 14 && p0[1] < 122) mvd = 1; if (mvd) { bp = [300 + p[0] - p0[0], 60 + p[1] - p0[1]]; bub(0.8); } }, function (ok, p) { if (!p0 || S.busy) return; p0 = null; if (!ok) { bp = [300, 60]; return bub(); } var k = at(mvd ? [p[0], Math.max(p[1], bp[1] + 50)] : p); if (k < 0) { bp = [300, 60]; return bub(); } go(k); });
    function go(k) {
      S.busy = true; hush(); note(""); S.tk++; var w = k ? "which" : "who", ok = w === it.w, a = bp.slice(); in28("bb", bbl4(it.L, w, !ok)); SFX.tap();
      // the words stay to be read, the memory itself (a small ball) flies through the tube
      later(function () { SFX.whoosh(); run106(T(900), function (u) { if (u < 0.15) { bp = [mix47(a[0], 300, u / 0.15), mix47(a[1], 60, u / 0.15)]; bub(); } else { bp = [300, 60]; bub(); } var x, y, z; if (u < 0.6) { var v = es39(u / 0.6); x = mix47(Math.abs(a[0] - 300) > 40 ? a[0] : 300, ux[k], v); y = mix47(100, 130, v) - 30 * Math.sin(v * 3.14); z = 1; } else { z = (u - 0.6) / 0.4; x = ux[k]; y = mix47(130, 250, z); z = 0.8; } in28("fx", at4(x, y, bub4(24, tt9("?", 0, 11, 30, "#2F6FD6", 800)), z)); }, function () { in28("fx", ""); ok ? right(k) : wrong(k); }); }, T(350));
    }
    var BG = [[0.94, 0], [1.18, 0], [1.12, -2], [0.86, -20], [0.98, -6]];
    function right(k) {
      mark(!miss, rc4(it.id, "a", it.q, ["who", "which"], it.w, D.TX["n1_" + it.n][0])); note('<span class="ok">✓</span>'); face = "joy"; confetti(18); big = { k: k, ok: it.id === "dino" ? 2 : 1, f: IT4[r], s: BG[r][0], x: BG[r][1] };
      if (it.id === "clock") SFX.ring4(); else if (it.id === "boy") SFX.drip4(); else if (it.id === "dino") later(function () { SFX.crk4(); }, T(620)); else SFX.chime();
      say("f1_" + it.n, function () { later(function () { big = null; home = r + 1; in28("x" + k, ""); SFX.pop(); r++; later(r < 5 ? item : last, T(500)); }, T(700)); });
    }
    function wrong(k) {
      miss = true; face = "lost"; SFX.boing(); big = { k: k, ok: 0, f: function (u) { return wro4(it.n, u); }, s: it.n === 5 ? 0.92 : 0.98 }; if (it.n === 2) SFX.ring4();
      later(function () { no4("n1_" + it.n); say("n1_" + it.n, function () { later(function () { big = null; in28("x" + k, ""); face = ""; SFX.whoosh(); run106(T(600), function (u) { var v = es39(u); in28("fx", at4(mix47(ux[k], 300, v), mix47(150, 100, v), bub4(24, tt9("?", 0, 11, 30, "#2F6FD6", 800)))); }, function () { in28("fx", ""); in28("bb", bbl4(it.L)); SFX.pop(); ask(); }); }, T(500)); }); }, T(900));
    }
    function last() { S.over = true; H4 = null; SFX.fanfare(); confetti(40); later(done, T(1300)); }
    pnl4("<b>Pick the right tube!</b>", "这段记忆该进哪根管子？点一点，或者把泡泡拖进去！", "", my, S); $("hear").classList.add("sm4");
    H4 = function () { return it ? hk4(1, r, my, S, it.id, 0, [["who", it.w === "who", [ux[0], 260]], ["which", it.w === "which", [ux[1], 260]]]) : null; };
    item();
  }
  SFX.crk4 = function () { [1900, 1300, 2300, 900, 1600].forEach(function (f, i) { bz(f, i * 0.05, 0.06, "square", 0.12); }); bz(90, 0, 0.2, "sine", 0.6); };
  // the last picture of the lesson; the memories go on flying out of Bolt
  var open1g4 = opn4("i1", 0, function () { return shp4({ plain: 1 }) + at4(230, 320, '<g id="ob"></g>', 1.1) + at4(390, 320, din51({ L: [-40, -70], R: [40, -70] }), 1.2); }, function (u) {
    in28("ob", bolt4({ face: "lost" })); var h = "", i; for (i = 0; i < 5; i++) { var v = u - i * 0.4, a, x, y; if (v > 0) { a = es39(Math.min(1, v / 1.4)); x = mix47(230, [70, 176, 300, 420, 528][i], a); y = mix47(150, [74, 52, 58, 54, 88][i], a) + 8 * Math.sin(u * 2 + i); h += at4(x, y, bub4(44, at4([4, 0, -2, -8, 4][i], 30, IT4[i](0.95), [0.5, 0.72, 0.42, 0.42, 0.6][i])), 0.3 + 0.7 * a); } } in28("o0", h);
  });
