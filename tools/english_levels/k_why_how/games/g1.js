  /* ================= game 1: The Cold House. The reason itself is in the room: tap it, and it goes away; tap the way, and it is used ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g88(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X, Y, B = [[296, "cold"], [296, "cold"], [318, "warm"]];
    world('<g pointer-events="none"><g id="rm"></g></g>' + lay59(["be", "fly", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function st(o) { return Object.assign(r === 0 ? { door: 0, bl: 1, tw: 1 } : r === 1 ? { door: 1, sb: 1, bl: 1, tw: 1 } : { door: 1, sb: 1, tw: 1, bu: 1, wet: 1 }, o || {}); }
    function room(o) { in28("rm", rm88(st(o))); }
    function bear(m, f, x) { in28("be", '<g id="bb">' + bea88(m, f) + "</g>"); mv73("bb", x || B[r][0], 318, 0.98); }
    function item() { it = R1[r]; r = ["cold", "warm", "wet"].indexOf(it.id); miss = false; title(GAMES[0], (r + 1) + " / 3"); note(""); in28("fx", ""); in28("fly", ""); X = it.A.map(function (w) { return P188[w][0]; }); Y = it.A.map(function (w) { return P188[w][1]; }); it.A.forEach(function (w, i) { in28("t" + i, hitAt(X[i], Y[i], P188[w][2] || 148, P188[w][3] || 148)); }); S.X = X; S.Y = Y; set(); ask(); }
    function set(o) { room(Object.assign({ g: it.A }, o || {})); bear(B[r][1]); }
    function ask() { S.busy = false; ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.pop(); it.A[i] === it.w ? right(i) : wrong(i); }
    // the wrong thing jumps to Bear, something funny happens, and it goes back to its place
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], o = {}, on = 1, a = [X[i], Y[i]], hx = B[r][0], b = w === "drum" ? [420, 252] : w === "blanket" ? [hx, 190] : w === "towel" ? [hx, 186] : w === "snowball" ? [hx, 160] : [hx, w === "kite" ? 140 : 146], K = w === "blanket" ? 1.5 : w === "drum" ? 1.05 : w === "towel" ? 1.1 : 0.95;
      o[{ blanket: "bl", towel: "tw", apple: "apple", kite: "kite", drum: "drum", snowball: "sb" }[w]] = 0; o.g = it.A.filter(function (z) { return z !== w; }); room(o); in28("fly", '<g id="ot">' + (w === "drum" ? gAt(0, 48, 0.92, tng80("drum")) : thi86(w)) + "</g>"); SFX.whoosh();
      run37(T(650), function (u) { mv73("ot", mix47(a[0], b[0], es39(u)), mix47(a[1], b[1], es39(u)) - 40 * Math.sin(u * 3.14), mix47(1, K, u), w === "drum" ? 0 : 360 * u); }, function () {
        if (w === "snowball") { SFX.spl34(); in28("fly", '<g id="ot">' + cap88(0, 26, 1.25) + drp88(-24, 40) + drp88(26, 44) + "</g>"); } else if (w === "drum") { SFX.bom57(); SFX.drm83(); } else if (w === "blanket") SFX.wnd88(); else { SFX.boi55(); bear(r === 2 ? "warm" : "cold", "o"); }
        lop55(function (g, L) { if (!on || !$("ot")) { L.on = 0; return; } var q = Math.sin(g / 210); if (w === "blanket") mv73("ot", b[0] + 34 * q, b[1] - 16 * Math.abs(Math.sin(g / 330)), K, 12 * q); else if (w === "drum") { mv73("ot", b[0], b[1] - 20 * Math.abs(q), K, 7 * q); } else if (w === "snowball") mv73("ot", b[0] + 2 * Math.sin(g / 40), b[1], 1); else mv73("ot", b[0], b[1] - 13 * Math.abs(q), K, 8 * q); if (w === "drum" || w === "towel") mv73("bb", hx, 318 - 5 * Math.abs(q), 0.98, 3 * q); });
      });
      say(it.X[w], function () { on = 0; SFX.whoosh(); if (w === "snowball") in28("fly", '<g id="ot">' + thi86(w) + "</g>"); run37(T(480), function (u) { mv73("ot", mix47(b[0], a[0], es39(u)), mix47(b[1], a[1], es39(u)) - 40 * Math.sin(u * 3.14), mix47(K, 1, u), w === "drum" ? 0 : -360 * u); }, function () { in28("fly", ""); set(); ask(); }); });
    }
    function right(i) {
      var n = wait60(3, next); mark(!miss, rcq55(it, "ps-")); yes88(it); confetti(16); say("a1_" + it.id, n); fst69(r, X[i], Y[i], n);
      function good() { SFX.chime(); in28("fx", tag88(it, 468, 176, 0.7) + (r === 0 ? shn69(150, 100) + shn69(30, 80) : r === 1 ? shn69(240, 180) + shn69(236, 230) : shn69(100, 200) + shn69(226, 210))); }
      if (r === 0) { good(); SFX.wnd88(); later(function () { SFX.whoosh(); run37(T(620), function (u) { room({ door: Math.min(0.99, u * u) }); }, function () { SFX.slm88(); room({ door: 1 }); mv73("rm", 0, 0, 1); in28("fx", shn69(150, 100) + shn69(30, 80)); run37(T(500), function (u) { mv73("rm", 5 * Math.sin(u * 30) * (1 - u), 0, 1); }, function () { later(n, T(500)); }); }); }, T(2000)); }
      else if (r === 1) {
        room({ bl: 0 }); in28("fly", '<g id="ot">' + thi86("blanket") + "</g>"); SFX.whoosh(); run37(T(560), function (u) { mv73("ot", mix47(375, 296, es39(u)), mix47(69, 230, es39(u)), mix47(1, 1.4, u), 180 * u); }, function () {
          in28("fly", ""); bear("warm"); good(); SFX.gig55(); later(function () { SFX.rlg88(); in28("fx", ""); run37(T(900), function (u) { mv73("bb", mix47(296, 226, es39(u)), 318 - 44 * Math.sin(u * 3.14), 0.98, 0); var e = $("bb"); if (e) e.firstElementChild.parentNode.setAttribute("transform", "translate(" + mix47(296, 226, u).toFixed(1) + " " + (262 - 10 * Math.sin(u * 9)).toFixed(1) + ") rotate(" + (-360 * u).toFixed(1) + ") scale(.98) translate(0 -60)"); }, function () {
            SFX.clang(); SFX.splash(); r === 1 && in28("rm", rm88(st({ bl: 0, bu: 1, wet: 0.7 }))); bear("warm", "o", 250); in28("fx", tag88(it, 468, 176, 0.7)); in28("fly", [[-60, -50], [-20, -80], [30, -70], [70, -40]].map(function (p, j) { return '<g id="sp' + j + '">' + drp88(0, 0) + "</g>"; }).join("")); run37(T(700), function (u) { [[-60, 90], [-20, 130], [30, 120], [70, 80]].forEach(function (p, j) { mv73("sp" + j, 170 + p[0] * u * 1.6, 262 - p[1] * Math.sin(u * 3.14), 1.5); }); mv73("bb", mix47(250, 318, es39(u)), 318, 0.98, 0); }, function () { in28("fly", ""); in28("rm", rm88(st({ bl: 0, bu: 1, wet: 1 }))); later(n, T(500)); }); }); }, T(650)); });
      } else { good(); later(function () {
        SFX.whoosh(); room({ bu: 9 }); in28("fly", '<g id="ot">' + bkt88(1) + "</g>"); run37(T(600), function (u) { mv73("ot", mix47(150, 164, u), 300 - 26 * Math.sin(u * 3.14), 1, 84 * es39(u)); }, function () {
          SFX.clang(); in28("fly", ""); room({ bu: 2 }); later(function () { SFX.sws60(); in28("fly", '<g id="ot">' + thi86("towel") + "</g>"); in28("rm", rm88(st({ bu: 2, tw: 0 }))); run37(T(1100), function (u) { var v = Math.max(0, (u - 0.3) / 0.7); mv73("ot", u < 0.3 ? mix47(375, 150, u / 0.3) : mix47(150, 300, v), u < 0.3 ? mix47(84, 280, u / 0.3) : 282, 1.1, u < 0.3 ? 0 : 6 * Math.sin(v * 25)); if (u >= 0.3) { var e = Math.max(0.05, 1 - v); if (Math.floor(v * 8) !== S.wz) { S.wz = Math.floor(v * 8); in28("rm", rm88(st({ bu: 2, tw: 0, wet: e }))); } } }, function () { SFX.squeak(); in28("rm", rm88(st({ bu: 2, tw: 0, wet: 0 }))); later(n, T(300)); }); }, T(300)); }); }, T(1700));
      }
    }
    function next() { later(function () { r++; r < R1.length ? item() : last(); }, T(400)); }
    function last() { S.busy = S.over = true; in28("fly", ""); in28("rm", rm88({ door: 1, sb: 1, tw: 1, bu: 2 })); SFX.fanfare(); confetti(36); in28("be", gAt(330, 320, 1, wrp88("yum"))); in28("fx", gAt(228, 320, 1.05, act72("clap", "monkey", { bare: 1 })) + '<g id="wk">' + bsk88() + "</g>"); run37(T(900), function (u) { mv73("wk", mix47(330, 430, es39(u)), 324 - 40 * Math.sin(u * 3.14), 1.1); }); say("fin1", function () { later(done, T(500)); }); }
    pnl69("听一听，点一点屋子里三个发亮的东西中的一个！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__a = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open1g88(cb) {
    world('<g pointer-events="none">' + rm88({ door: 0, bl: 1, tw: 1 }) + "</g>" + lay59(["be", "mo", "st"])); in28("st", bar69(0)); in28("be", gAt(296, 318, 0.98, bea88("cold"))); in28("mo", gAt(430, 322, 0.9, bsk88())); SFX.wnd88();
    opn60("i1", 0, [[1800, function () { SFX.wnd88(); }], [3600, function () { SFX.wnd88(); }]], cb);
  }
