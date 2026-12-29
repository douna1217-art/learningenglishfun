  /* ================= game 3: Click! The friend jumps out of its place and in again; the child takes the photo at the right moment ================= */
  SFX.cam91 = function () { bz(1500, 0, 0.03, "square", 0.2); bz(700, 0.06, 0.05, "square", 0.16); bz(420, 0.1, 0.05, "triangle", 0.2); };
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g91(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, bad = 0, X = [500, 500], Y = [236, 236], now = "in", L = null, g0 = 0, sh = "", J = 99999;
    world('<g pointer-events="none"><g id="bg"></g><g id="fd"></g><g id="ph"></g></g><g class="tapc" id="t0"><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["cm", "big", "fx", "st", "sf"])); in28("st", bar69(6 + r)); ends37("t", 0, tap);
    function camera() { in28("cm", glo91(516, 228, 72) + gAt(516, 300, 1.4, cam91())); }
    function frames() { in28("ph", [0, 1, 2].map(function (i) { var p = FRM91(i); return i < r ? gAt(p[0], p[1], 0.62, pht91(R3A[i], "ok")) : gAt(p[0], p[1], 0.62, R30(-60, -52, 120, 104, 5, "#fff", "#8A96B0", 5)); }).join("")); }
    function item() { it = R3[r]; r = R3A.indexOf(it.id); miss = false; bad = 0; title(GAMES[2], (r + 1) + " / 3"); note(""); ["big", "fx"].forEach(function (k) { in28(k, ""); }); in28("bg", bck91(it.id)); frames(); camera(); now = it.w === "in" ? "out" : "in"; S.X = X; S.Y = Y; go(); ask(); }
    // u: 0 in ... 1 out, on a high arc
    function pose(u) { var a = pos91(it.id, "in"), b = pos91(it.id, "out"), ins = u < 0.42, k = ins ? "i" : "o", x = mix47(a[0], b[0], u), y = mix47(a[1], b[1], u) - (it.id === "monkey" ? 118 : 96) * Math.sin(u * 3.14); if (u > 0 && u < 0.42) x = mix47(a[0], b[0], u * 0.35); in28("fd", pai91(it.id, x, y, ins)); sh = k; }
    function show() { pose(now === "in" ? 0 : 1); }
    // 2.5 s in every state, the jump takes 0.36 s of it; it goes on while the voice reads
    function go() { if (L) L.on = 0; var c = 0, st = now, moving = 0; J = 99999; show(); L = lop55(function (g, h) { if (!$("fd")) { h.on = 0; return; } var t = g - g0; if (g < g0) { g0 = 0; t = g; } if (!c) { c = 1; g0 = g; t = 0; } if (!moving && t >= 2500) { moving = 1; g0 = g; t = 0; st = now; now = now === "in" ? "out" : "in"; } J = moving || now !== st ? t : 99999; if (moving) { var u = Math.min(1, t / 360); pose(now === "out" ? u : 1 - u); if (u >= 1) { moving = 0; } } }); }
    function ask() { S.busy = false; ask69(my, S, it.s, it.q); }
    function tap() {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); if (L) L.on = 0; var ok = now === it.w || J < 500; if (ok) now = it.w; show(); SFX.cam91(); in28("cm", gAt(516, 300, 1.4, cam91())); in28("fx", gAt(516, 198, 1, '<path d="M0 -76 L14 -26 L58 -52 L30 -10 L80 4 L30 16 L56 58 L12 32 L0 80 L-12 32 L-56 58 L-30 16 L-80 4 L-30 -10 L-58 -52 L-14 -26Z" fill="#fff"' + s19("#FFC21F", 6) + "/>")); if (!ok) { miss = true; bad++; no69(); }
      later(function () { in28("fx", ""); in28("cm", ""); later(function () { now === "in" ? SFX.plp91() : SFX.pop91(); }, T(120)); in28("big", '<g id="pt">' + pht91(it.id, ok ? "ok" : "no") + "</g>"); run37(T(480), function (u) { u = es39(u); mv73("pt", mix47(516, 300, u), mix47(200, 178, u), mix47(0.3, 2.5, u), -360 * (1 - u)); }, ok ? right : wrong); }, T(260));
    }
    function wrong() { SFX.gig55(); var on = 1; lop55(function (g, h) { if (!on || !$("pt")) { h.on = 0; return; } mv73("pt", 300, 178, 2.5, 3 * Math.sin(g / 240)); }); say(it.X[now], function () { on = 0; SFX.whoosh(); run37(T(420), function (u) { mv73("pt", 300 - 80 * u, 178 + 340 * u * u, 2.5 - u, -70 * u); }, function () { in28("big", ""); camera(); if (bad > 1) now = it.w; go(); ask(); }); }); }
    function right() {
      var n = wait60(2, fly); mark(!miss, rcq55(it, "ps-")); yes91(it); confetti(14); SFX.chime(); in28("fx", tag91(it, 300, 284, 0.94)); say("a3_" + it.id, n); fst69(6 + r, 300, 170, n);
      function fly() { later(function () { in28("fx", ""); var p = FRM91(r); SFX.whoosh(); run37(T(560), function (u) { u = es39(u); mv73("pt", mix47(300, p[0], u), mix47(178, p[1], u), mix47(2.5, 0.62, u)); }, function () { SFX.tap91(); r++; r < R3.length ? item() : last(); }); }, T(300)); }
    }
    // the three photos hang in the shop window; on the last one somebody walks away
    function last() {
      S.busy = S.over = true; if (L) L.on = 0; r = 3; ["big", "fx", "cm", "fd"].forEach(function (k) { in28(k, ""); }); in28("ph", ""); in28("bg", R30(0, 0, 600, 340, 0, "#C93A4C") + R30(20, 40, 560, 262, 8, "#FFF1CF", K19, 7) + '<path d="M20 78 H580"' + s19(K19, 5) + "/>"); SFX.fanfare(); confetti(24);
      in28("big", [0, 1, 2].map(function (i) { return '<g id="w' + i + '">' + '<path d="M0 -52 V-110"' + s19(K19, 4) + "/>" + pht91(R3A[i], "ok", { box: i === 2 }) + "</g>"; }).join("")); [0, 1, 2].forEach(function (i) { mv73("w" + i, 116 + i * 184, 180, 1.36); });
      later(function () { SFX.whoosh(); run37(T(900), function (u) { u = es39(u); [0, 1].forEach(function (i) { mv73("w" + i, 116 + i * 184 - 420 * u, 180, 1.36); }); mv73("w2", mix47(484, 300, u), mix47(180, 176, u), mix47(1.36, 2.6, u)); }, function () { SFX.gig55(); }); }, T(2300)); say("fin3", function () { later(done, T(900)); });
    }
    pnl69("听一听，在对的时候点一下照相机！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__c = function () { return hk73(S, my, X, Y, ["in", "out"], { w: it.w, r: r, id: it.id, now: J < 500 || now === it.w ? it.w : now, st: 0 }); };
    item();
  }
  var R3A = ["duck", "mouse", "monkey"];
  function FRM91(i) { return [392 + i * 80, 74]; }
  function open3g91(cb) {
    world('<g pointer-events="none">' + R30(0, 0, 600, 270, 0, "#FFE3C2") + R30(0, 262, 600, 80, 0, "#D9A06A", "#8A5628", 5) + gAt(98, 316, 0.84, con90("tub", "")) + gAt(262, 316, 1, con90("cup", "")) + gAt(404, 316, 1.05, con90("pot", "")) + [0, 1, 2].map(function (i) { return gAt(216 + i * 84, 96, 0.66, R30(-60, -52, 120, 104, 5, "#fff", "#8A96B0", 5)); }).join("") + "</g>" + lay59(["cw", "st"])); in28("st", bar69(6)); in28("cw", '<g id="cc">' + cam91() + "</g>"); SFX.stp61 && SFX.stp61(); run37(T(1300), function (u) { mv73("cc", mix47(680, 520, es39(u)), 306 - 14 * Math.abs(Math.sin(u * 12)), 1.4); });
    opn60("i3", 2, [[1500, function () { SFX.cam91(); }]], cb);
  }
