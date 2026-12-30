  /* ================= game 2: Hide and Seek. The small letter glows on the card; its capital letter is somewhere in the barn. Then the feather paints it blue ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g109(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, st = 0, CX = 254, CY = 136, rub = 0, at = null;
    world('<g pointer-events="none">' + bn109() + "</g>" + lay59(["co", "gc", "hn", "k0", "k1", "k2", "k3"]) + hits69(4) + lay59(["fx", "fe", "cf", "st", "sf"])); in28("st", bar69(3 + r)); in28("co", cor109(1, r));
    [0, 1, 2, 3].forEach(function (i) { ends37("t", i, tap); });
    drg97(my, function () { return st && !S.busy; }, function (p) { if (S.busy || !st) return; at = p; feather(p); }, function (p) { if (S.busy || !at) return; rub += Math.abs(p[0] - at[0]) + Math.abs(p[1] - at[1]); at = p; feather(p); SFX.rub55(); if (rub > 60) paint(); }, function (ok, p) { if (!S.busy && at && Math.abs(p[0] - S.X[0]) < 100 && Math.abs(p[1] - S.Y[0]) < 90) paint(); at = null; });
    function feather(p) { in28("fe", gAt(p[0], p[1], 1.1, fth108("brown", { p: 1 }))); }
    function stn(i, o) { in28("k" + i, '<g id="z' + i + '">' + stn109(it.A[i], o) + "</g>"); mv73("z" + i, SP109[i][0], SP109[i][1], 1); }
    function item() {
      it = R2[r]; miss = false; st = 0; rub = 0; at = null; S.X = SP109.map(function (p) { return p[0]; }); S.Y = SP109.map(function (p) { return p[1]; }); title(GAMES[1], (r + 1) + " / 3"); note(""); ["fx", "fe", "hn"].forEach(function (k) { in28(k, ""); }); in28("gc", gAt(CX, CY, 1, gcd109(it.W, 0))); SFX.win102();
      it.A.forEach(function (c, i) { stn(i); in28("t" + i, hitAt(SP109[i][0], SP109[i][1], 148, 149)); }); run106(T(1000), function (u) { it.A.forEach(function (c, i) { var p = SP109[i], v = Math.min(1, u * 1.3), q = arcp([-80, 60 + i * 50], p, es39(v), 40); mv73("z" + i, q[0], q[1], 1, 360 * (1 - es39(v))); }); }, ask);
    }
    function ask() { S.busy = false; ask106(my, S, [sy106(it.n)]); }
    function tap(i) {
      if (!can28(my, S) || st) return; S.busy = true; hush(); note(""); SFX.tap97(); var c = it.A[i], p = SP109[i];
      if (c !== it.w) { miss = true; no109("再找一找！"); return hen(i, c, p); }
      SFX.cap108(); [0, 1, 2, 3].forEach(function (k) { in28("t" + k, ""); }); var x = CX + gcd109.x; $("gc").parentNode.insertBefore($("k" + i), $("t0")); 
      run106(T(700), function (u) { var q = arcp(p, [x, CY - 25], es39(u), 40); mv73("z" + i, q[0], q[1], mix47(1, 0.74, u)); }, function () { S.i = i; say("y2_" + c, function () { st = 1; S.X = [x]; S.Y = [CY - 20]; feather([x + 26, CY - 6]); $("fe").firstChild.setAttribute("class", ""); in28("fe", '<g class="swg109">' + gAt(x + 14, CY - 4, 1.1, fth108("brown", { p: 1 })) + "</g>"); S.busy = false; ask106(my, S, [sy106("rub")]); }); });
    }
    // the hen comes out from behind the letter
    function hen(i, c, p) {
      var f = p[0] > 300 ? -1 : 1, lo = i === 1, hx = lo ? 170 : p[0] - f * 8, hy = lo ? 312 : p[1] - 54; ["k0", "k1", "k2", "k3"].forEach(function (k) { if (k !== "k" + i) $("k0").parentNode.insertBefore($(k), $("hn")); }); $("k0").parentNode.insertBefore($("k" + i), $("t0")); SFX.boi55(); in28("hn", '<g id="he">' + ani76("hen", "run", {}) + "</g>"); run106(T(700), function (u) { var v = Math.min(1, u * 1.5); mv73("he", mix47(p[0], hx, v), mix47(p[1] + 50, hy, v) - 26 * Math.sin(u * 3.14), 1.05, 0, f < 0); mv73("z" + i, p[0], p[1], 1, 12 * Math.sin(u * 19)); }, function () { in28("he", ani76("hen", "stand", {})); });
      say(it.X[c], function () { run106(T(400), function (u) { mv73("he", mix47(hx, p[0], u), mix47(hy, p[1] + 50, u * u), 1.05, 0, f < 0); }, function () { in28("hn", ""); ask(); }); });
    }
    function paint() {
      if (S.busy) return; S.busy = true; hush(); at = null; SFX.brs108(); in28("fe", ""); mark(!miss, rcq55(it, "kg-")); yes109(it); in28("gc", gAt(CX, CY, 1, gcd109(it.W, 1))); [0, 1, 2, 3].forEach(function (k) { if (k !== S.i) in28("k" + k, ""); });
      var x = S.X[0]; SFX.cho102(); confetti(12); run106(T(600), function (u) { mv73("z" + S.i, x, CY - 25 + 260 * u * u, 0.74, 50 * u); }, function () {
        in28("k" + S.i, ""); in28("fx", '<g class="pop69" style="transform-origin:420px 220px">' + win109(292, 128, 296, 184, act109(it.id)) + "</g>"); run106(T(300), function (u) { in28("gc", gAt(mix47(CX, 146, u), mix47(CY, 150, u), 1, gcd109(it.W, 1))); }, function () { SFX.pop105(); });
        say(it.s, function () { later(function () { hang109(1, r, 146, 150, function () { later(function () { r++; r < R2.length ? item() : last(); }, T(500)); }); }, T(900)); });
      });
    }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); later(done, T(1200)); }
    pnl106("看卡片上发光的小写字母，找到它的大写字母！再用羽毛笔涂一涂！", my, S);
    window.__b = function () { return hk73(S, my, S.X || [], S.Y || [], st ? ["rub"] : it ? it.A : [], { w: st ? "rub" : it && it.w, r: r, id: it && it.id, st: st }); };
    item();
  }
  // a window with a little meadow, where the card comes true
  function win109(x, y, w, h, s) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + -w / 2 + " " + (40 - h) + " " + w + " " + h + '">' + R30(-w / 2, 40 - h, w, h, 0, "#BDE6FB") + '<path d="M' + -w / 2 + " -22 Q0 -40 " + w / 2 + " -22 V44 H" + -w / 2 + 'Z" fill="#A9DC7E"' + s19("#4C9A3A", 4) + "/>" + gAt(0, 7, 1, s) + "</svg>" + '<path d="M' + x + " " + y + " h" + w + " v" + h + " h" + -w + 'Z" fill="none"' + s19("#8A5A20", 9) + "/>"; }
  function open2g109(cb) {
    world('<g pointer-events="none">' + bn109() + '<g id="fl"></g>' + gAt(120, 318, 1.5, brd105("mom", "stand", {})) + "</g>" + lay59(["st"])); in28("st", bar69(3)); var L = ["T", "f", "R", "F", "t", "r"]; in28("fl", L.map(function (c, i) { return '<g id="l' + i + '">' + stn109(c) + "</g>"; }).join(""));
    var t0 = 0; SFX.win102(); lop55(function (g, h) { if (window.__o !== "i2" || !$("l0")) { h.on = 0; return; } L.forEach(function (c, i) { var u = Math.min(1, g / 3600), a = i * 1.05 + u * 7; mv73("l" + i, 340 + 190 * Math.cos(a), 176 + 74 * Math.sin(a), 0.82, 40 * Math.sin(a * 2)); }); if (g - t0 > 1500 && g < 3000) { t0 = g; SFX.win102(); } }); opn60("i2", 1, [], cb);
  }
