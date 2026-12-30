  /* ================= game 1: Umbrella Post. The child steers the parcel to a window ================= */
  var A1 = ["elephant", "mouse", "mom"], GOT1 = {}, CU1 = { blanket: "#E5324E", pillow: "#2F7FD9", drawing: "#1F9D57" };
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g100(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [150, 312, 500], Y = [170, 226, 176], p = { x: 352, y: -20, tx: 352, ty: 132 }, held = 0, L = null, wild = 0; if (r === 0) GOT1 = {}; R1.slice(0, r).forEach(function (q) { GOT1[q.w] = 1; });
    world('<g pointer-events="none"><g id="ho"></g><g id="fr"></g></g><g id="t0" class="tapc">' + hitAt(143, 172, 200, 180) + '</g><g id="t1" class="tapc">' + hitAt(318, 228, 150, 148) + '</g><g id="t2" class="tapc">' + hitAt(502, 180, 196, 180) + "</g>" + lay59(["pc", "fx", "st", "sf"])); in28("st", bar69(r)); house([]);
    function house(op, z) { in28("ho", hou99({ open: op, z: z || {} }) + sig100()); }
    function item() { it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / 3"); note(""); in28("fx", ""); in28("fr", ""); house([]); in28("pc", '<g id="pp">' + umb99(CU1[it.id]) + "</g>"); p.x = 352; p.y = -20; home(); S.X = X; S.Y = Y; fly(); ask(); }
    function home() { p.tx = 352; p.ty = 132; }
    function ask() { S.busy = false; ask100(my, S, it.s, it.q); }
    // the parcel swings in the wind, or it follows the finger
    function fly() { if (L) L.on = 0; L = lop55(function (g, h) { if (!$("pp")) { h.on = 0; return; } var dx = p.tx - p.x, dy = p.ty - p.y, l = Math.sqrt(dx * dx + dy * dy), v = Math.min(l, held ? 20 : 7) * (FAST ? 4 : 1); if (v > l) v = l; if (l > 0.5) { p.x += dx / l * v; p.y += dy / l * v; } draw(held ? 0 : 9 * Math.sin(g / 700), held ? 0 : 5 * Math.sin(g / 460), Math.max(-14, Math.min(14, dx * 0.12)) + (held ? 0 : 5 * Math.sin(g / 700 + 1))); }); }
    function draw(a, b, rot) { mv73("pp", p.x + a, p.y + b, 0.56, rot); }
    drg97(my, function (q) { if (!can28(my, S)) return; held = 1; lead(q); }, function (q) { if (held && can28(my, S)) lead(q); }, function (ok, q) { if (!held) return; held = 0; if (!ok || !can28(my, S)) return home(); near(q); });
    function lead(q) { p.tx = Math.max(34, Math.min(566, q[0])); p.ty = Math.max(96, Math.min(300, q[1] + 24)); }
    function near(q) { var b = -1, m = 1e9; X.forEach(function (x, i) { var w = [100, 66, 98][i], h = [92, 74, 92][i], dx = Math.abs(q[0] - x) / w, dy = Math.abs(q[1] - Y[i]) / h, d = Math.max(dx, dy); if (d < m) { m = d; b = i; } }); if (m > 1.06) return home(); tap(b); }
    function tap(i) {
      S.busy = true; hush(); note(""); SFX.tap97(); if (L) L.on = 0; var w = A1[i], ok = w === it.w, x0 = p.x, y0 = p.y, ex = X[i], ey = [250, 254, 226][i]; SFX.whoosh(); if (ok) { mark(!miss, rcq55(it, "kd-")); yes100(it); } else { miss = true; no69(); }
      run37(T(520), function (u) { u = es39(u); p.x = mix47(x0, ex, u); p.y = mix47(y0, ey, u); draw(0, 0, 8 * Math.sin(u * 6.28)); }, function () { ok ? right(i, w) : wrong(i, w); });
    }
    function wrong(i, w) {
      var z = {}; z[w] = win100(w, { no: 1, got: GOT1[w] }); house([w], z); SFX.pop39(); in28("fx", gAt(X[i], Y[i], [1.1, 0.7, 0.9][i], fth100())); SFX.boi55();
      var x0 = p.x, y0 = p.y; later(function () { SFX.win100(); run37(T(700), function (u) { u = es39(u); p.x = mix47(x0, 384, u); p.y = mix47(y0, 118, u); draw(0, 0, 360 * u); }, function () { p.tx = p.x; p.ty = p.y; fly(); }); }, T(350)); later(function () { in28("fx", ""); }, T(1100));
      later(function () { say(it.X[w], function () { house([]); home(); ask(); }); }, T(500));
    }
    // both windows are open: the ribbon runs from the giver to the one who gets it
    function right(i, w) {
      var z = {}, f = A1.indexOf(it.fr), n = wait60(3, function () { later(next, T(450)); }); z[w] = win100(w, { got: 1, hop: 1 }); z[it.fr] = win100(it.fr, { wave: 1, got: 0 }); GOT1[w] = 1; SFX.pop39(); in28("pc", '<g id="pp">' + umb99(CU1[it.id], " ") + "</g>"); house([w, it.fr], z); SFX.for99(); confetti(14);
      var a = [[214, 190], [344, 232], [446, i === 1 ? 232 : 196]], q0 = a[f][0], q1 = a[f][1], q = [[236, 116], [366, 216], [434, 232]][i]; run37(T(800), function (u) { in28("fr", rib99(q0, q1, q[0], q[1], u)); }, n); run37(T(900), function (u) { mv73("pp", X[i], mix47([250, 254, 226][i], -10, u * u), 0.56, 14 * Math.sin(u * 9)); }, function () { in28("pc", ""); });
      say("a1_" + it.id, n); in28("fx", tag100(sen100(it), 300, 62, 0.86)); fst69(r, X[i], Y[i] - 40, n);
    }
    function next() { r++; r < R1.length ? item() : last(); }
    function last() { S.busy = S.over = true; if (L) L.on = 0; var z = {}; A1.forEach(function (w) { z[w] = win100(w, { got: 1, hop: 1 }); }); in28("fr", ""); in28("fx", ""); house(A1, z); SFX.fanfare(); confetti(30); later(done, T(1500)); }
    pnl100("听一听，点一点那扇窗！也可以按住包裹，用手指带着它飞！", my, S, function () { ask100(my, S, it.s, it.q); });
    window.__a = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open1g100(cb) {
    var z = { elephant: win100("elephant", {}), mouse: win100("mouse", { wave: 1 }), mom: win100("mom", { wave: 1 }) }; world('<g pointer-events="none">' + hou99({ open: A1, z: z }) + sig100() + '<g id="o0">' + umb99("#E5324E") + '</g><g id="o1">' + umb99("#2F7FD9") + '</g><g id="o2">' + umb99("#1F9D57") + "</g></g>" + lay59(["st"])); in28("st", bar69(0)); SFX.win100();
    run37(T(4200), function (u) { [[-60, 660, 100, 0], [-160, 560, 128, 1], [-280, 440, 92, 2]].forEach(function (q, i) { mv73("o" + i, mix47(q[0], q[1], u), q[2] + 16 * Math.sin(u * 9 + i * 2), 0.5, 10 * Math.sin(u * 14 + i)); }); }, null); opn60("i1", 0, [], cb);
  }
