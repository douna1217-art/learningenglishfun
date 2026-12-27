  /* ================= game 4: The Giant Foot. The foot hangs in the air until the sentence has its end mark ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g64(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = 288, hold = -1, hx = 0, hy = 0, fx0 = 0, fy = 196, FX = 300, TX = 0;
    world(lay59(["bg", "th", "ft", "nr", "se"]) + [0, 1, 2].map(function (i) { return '<g id="p' + i + '" class="tapc" style="touch-action:none;cursor:pointer"></g>'; }).join("") + lay59(["fly", "fx", "st", "sf"])); in28("st", bar64(12 + r));
    var FT = { cat: 330, gate: 170, hole: 330, bridge: 120 }, wob = 1;
    function foot(x, y, a) { FX = x; in28("ft", '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a || 0).toFixed(1) + ') scale(.86)"><g transform="translate(0 -190)"><path d="M-48 0 V-200"' + s19("#1D3F7A", 86) + '/><path d="M-48 0 V-200"' + s19("#4A90E2", 73) + "/></g>" + fot64() + '<path d="M-20 -86 q16 -14 4 -28 M10 -58 q16 -14 4 -28" fill="none"' + s19("#E5724E", 6) + "/></g>"); }
    lop55(function (g) { if (!S.busy && !S.stop) foot(FT[it.id] + 5 * Math.sin(g / 300), fy + 7 * Math.sin(g / 420), 3 * Math.sin(g / 260)); });
    function th(u, v) {
      var i = it.id, h = ""; v = v || 0; if (i === "cat") h = gAt(336, 252, 0.62, sit46("cat", { face: u === 0 ? "o" : "" })); if (i === "gate") h = gAt(430, 250, 0.9, gte64(u > 0)) + gAt(320, 256, 0.66, dsl64()) + zzz64(296, 220, 0.75); if (i === "hole") h = '<ellipse cx="350" cy="258" rx="104" ry="24" fill="#33251A"' + s19("#5A3410", 6) + '/><path d="M256 262 Q350 300 444 262 Q440 240 350 238 Q262 240 256 262Z" fill="#33251A"/><path d="M262 250 Q350 276 438 250"' + s19("#5E4128", 7) + ' fill="none"/>'; if (i === "bridge") h = riv64(340, 246, u ? 1 - v : 1); in28("th", h);
    }
    function item() {
      it = R4[r]; miss = false; X = it.id === "hole" ? [48, 130, 212] : it.id === "bridge" ? [60, 150] : [60, 150, 240]; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); ["fx", "fly", "nr", "p0", "p1", "p2", "se"].forEach(function (k) { in28(k, ""); }); in28("bg", rdg64(it.id)); th(0); fy = it.id === "gate" || it.id === "bridge" ? 200 : it.id === "cat" ? 174 : 192;
      SFX.whoosh(); S.stop = 0; run37(T(1000), function (v) { var e = es39(v); foot(mix47(-180, FT[it.id], e), fy - 60 * Math.sin(v * 3.14)); }, ask);
    }
    function sent() { in28("se", snt64(it.W, 300, 60, { hide: it.W.length - 1, max: 584 })); TX = bx64(it.W, it.W.length - 1, 300, { max: 584 }); }
    function put(i) { in28("p" + i, i < it.O.length ? mst64(it.O[i]) + hitAt(0, 0, 81, 78) : ""); if (i < it.O.length) pos40("p" + i, X[i], Y, 1); }
    function ask() { S.over = false; hold = -1; th(0); in28("fx", ""); in28("bg", rdg64(it.id)); in28("nr", ""); sent(); [0, 1, 2].forEach(put); S.busy = false; say("q4_" + it.id); }
    [0, 1, 2].forEach(function (i) { drag60("p" + i, function (x, y) { if (!can28(my, S) || hold >= 0 || i >= it.O.length) return false; hold = i; hx = X[i] - x; hy = Y - y; SFX.pop39(); $("p" + i).parentNode.insertBefore($("p" + i), $("fly")); return true; }, function (x, y) { if (hold === i && !S.busy) pos40("p" + i, x + hx, y + hy, 1); }, function (x, y, c) { if (hold !== i) return; hold = -1; if (S.busy) return; var d = Math.hypot(x + hx - X[i], y + hy - Y); if (c || (d > 16 && y + hy > 190)) return put(i); pick(i, x + hx, y + hy); }); });
    function pick(i, x0, y0) {
      S.busy = true; hush(); note(""); var m = it.O[i], ok = m === it.ra, k = m === "?" ? "ask" : m === "!" ? "exc" : it.tag === "a" ? "cmd" : "tell"; run37(T(360), function (v) { var e = es39(v); pos40("p" + i, mix47(x0, TX, e), mix47(y0, 60, e), mix47(1, 0.62, e)); }, function () {
        [0, 1, 2].forEach(function (j) { in28("p" + j, ""); }); SFX.clk61(); if (ok) { S.over = true; in28("se", snt64(it.W, 300, 60, { k: k, max: 584, pop: 1, c: it.id === "hole" ? { 0: "what", 1: "what", 2: "adj", 3: "noun" } : it.id === "gate" ? { 1: "verb" } : null })); mark(!miss, rcq55(it, "gf-")); ok31("<b>" + it.vt + "</b>"); SFX.chime(); say("a4_" + it.id, function () { ({ cat: look, gate: gate, hole: back, bridge: dry })[it.id](); }); }
        else { miss = true; in28("fly", gAt(TX, 60, 0.62, mst64(m, "#E5324E"))); SFX.boi55(); run37(T(700), function (v) { pos40("fly", 60 * v, -50 * Math.sin(v * 3) + 330 * v * v, 1); }, function () { in28("fly", ""); pos40("fly", 0, 0, 1); boing(); }); }
      });
    }
    function next() { r++; r < R4.length ? item() : last(); }
    function step(cb) { var x0 = FX; SFX.whoosh(); in28("nr", ""); run37(T(900), function (v) { foot(mix47(x0, 760, v * v), fy - 70 * Math.sin(v * 3.14)); }, cb); }
    function end4(cb) { fst64(12 + r, 300, 150, function () { confetti(12); cb ? cb() : step(next); }); }
    // Hum looks under the foot: the head comes down, and the foot steps over the cat
    function look() {
      SFX.whoosh(); run37(T(900), function (v) { foot(mix47(FT.cat, 170, es39(v)), fy - 20 * Math.sin(v * 3.14)); in28("nr", '<g transform="translate(' + mix47(760, 500, es39(v)).toFixed(1) + ' 330) scale(.86)"><svg x="-120" y="-330" width="240" height="260" viewBox="-120 -330 240 200">' + hum64({ look: [-1, 1], hat: "", R: [300, 0], L: [-300, 0] }) + "</svg></g>"); }, function () { th(1); SFX.meow(); in28("fly", cue61("Yes!", 398, 128, 436, 178, 30)); say("yes", function () { in28("fly", ""); run37(T(500), function (v) { $("nr") && $("nr").setAttribute("transform", "translate(" + 300 * v + " 0)"); }, function () { in28("nr", ""); $("nr").setAttribute("transform", ""); end4(function () { over(); }); }); }); });
      function over() { var x0 = FX; run37(T(1300), function (v) { foot(mix47(x0, 760, v), fy - 16 - 90 * Math.sin(Math.min(1, v * 1.3) * 3.14)); }, next); }
    }
    // one finger opens the gate, and the dog sleeps on
    function gate() { run37(T(900), function (v) { var e = es39(v); in28("fx", gAt(mix47(700, 446, e), mix47(60, 204, e), 0.72, fin64())); }, function () { SFX.crk60 && SFX.crk60(); SFX.wood; th(1); run37(T(900), function (v) { in28("fx", gAt(446 + 16 * v, 204, 0.72, fin64())); }, function () { run37(T(500), function (v) { in28("fx", gAt(462 + 240 * v, 204 - 140 * v, 0.72, fin64())); }, function () { in28("fx", ""); end4(); }); }); }); }
    // the foot jumps back from the edge
    function back() { var x0 = FX; SFX.brake(); run37(T(700), function (v) { foot(mix47(x0, 120, es39(v)), fy - 60 * Math.sin(v * 3.14)); }, function () { SFX.stm59(); SFX.fall47(); foot(120, 250); run37(T(1200), function (v) { in28("fx", '<circle cx="' + (262 + 70 * v) + '" cy="' + (232 - 50 * Math.sin(Math.min(1, v * 1.6) * 3.14) + 20 * v).toFixed(1) + '" r="' + (9 - 7 * v).toFixed(1) + '" fill="#8C96A8"' + s19("#4A5878", 3) + "/>"); }, function () { in28("fx", ""); SFX.plop34(); end4(function () { over2(); }); }); }); }
    function over2() { run37(T(1300), function (v) { foot(mix47(120, 780, v), 250 - 130 * Math.sin(Math.min(1, v * 1.2) * 3.14)); }, next); }
    // the scarf wipes the bridge dry
    function dry() { var n = 0; run37(T(500), function (v) { sc(mix47(0, 1, v), 262); }, function () { run37(T(2100), function (v) { var x = 340 + 84 * Math.cos(v * 12.57 + 3.14); sc(1, x - 0); th(1, Math.min(1, v * 1.1)); var k = Math.floor(v * 4); if (k > n) { n = k; SFX.rub55(); } }, function () { th(1, 1); run37(T(400), function (v) { sc(1 - v, 340); }, function () { in28("nr", ""); SFX.chime(); end4(); }); }); });
      function sc(u, x) { var y = 228 + 0.0024 * (x - 340) * (x - 340), t = mix47(-60, y, u), q = "M" + (x + 26) + " " + (t - 250) + " Q" + (x + 60) + " " + (t - 110) + " " + x + " " + (t - 26) + " L" + (x - 4) + " " + t; in28("nr", '<path d="' + q + '" fill="none"' + s19("#8E1230", 50) + '/><path d="' + q + '" fill="none"' + s19("#E5324E", 38) + '/><path d="M' + (x - 22) + " " + (t + 18) + " v12 M" + (x - 8) + " " + (t + 22) + " v12 M" + (x + 6) + " " + (t + 21) + ' v12"' + s19("#8E1230", 6) + "/>"); } }
    // Hum does not understand: more and more wobbling, then Hum sits down, and the houses hop
    function boing() {
      S.stop = 1; var tx = $("se").innerHTML; ["ft", "nr", "th", "fx"].forEach(function (k) { in28(k, ""); });
      function town(d) { return R30(0, 0, 600, 330, 0, "#BDE6FF") + cld64(120, 116, 0.5) + cld64(480, 110, 0.42) + '<path d="M0 250 Q160 232 330 246 T600 240 V330 H0Z" fill="#9AD678"/>' + [40, 118, 480, 556].map(function (x, i) { return hs64(x, 300 - d * (22 + (i % 2) * 12), i); }).join("") + '<path d="M0 300 H600 V330 H0Z" fill="#7ABB57"/>'; }
      var hu = function (a, y, o) { return '<g transform="translate(300 ' + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ') scale(.6)">' + hum64(Object.assign({ hat: tre64h(), hot: 1 }, o)) + "</g>"; }, n = 0;
      run37(T(1900), function (v) { var a = 13 * v * Math.sin(v * 24); in28("bg", town(0)); in28("fx", hu(a, 322, { f: "o", look: [0, 1], L: [-120, -150 - 40 * Math.sin(v * 24)], R: [120, -150 + 40 * Math.sin(v * 24)] }) + tt9("?", 210, 160, 54, "#8E2415", 800) + tt9("?", 392, 150, 54, "#8E2415", 800)); var k = Math.floor(v * 6); if (k > n) { n = k; bz(300 + (k % 2) * 90, 0, 0.12, "triangle", 0.15); } }, function () {
        SFX.fall47(); run37(T(350), function (v) { in28("fx", hu(0, 322 - 20 * Math.sin(v * 3.14), { f: "o", sit: v > 0.5 ? 1 : 0 })); }, function () { SFX.bom57(); SFX.boi55(); run37(T(1300), function (v) { var b = Math.abs(Math.sin(v * 9.4)) * (1 - v); in28("bg", town(b)); in28("fx", hu(0, 322 - 34 * b, { f: "o", sit: 1, look: [0, 0.6] })); }, function () { say(wrong33("e4_" + it.id), function () { in28("fx", ""); S.stop = 0; ask(); }); }); }); });
      in28("se", tx);
    }
    function last() {
      var m = run, n = 0; in28("fx", ""); in28("th", ""); in28("nr", ""); in28("se", ""); S.stop = 1; in28("ft", ""); SFX.wav && SFX.wav(); confetti(30); var w = wait60(2, function () { if (m === run) end64g(done); });
      run37(T(3600), function (v) { var x = 600 - 470 * es39(v); in28("bg", str64(700 + 200 * v) + '<path d="M' + x.toFixed(1) + " 262 Q" + (x + 70).toFixed(1) + " 236 760 236 V330 H" + (x - 60).toFixed(1) + 'Z" fill="#F6DDA0"/><path d="M' + (x + 130).toFixed(1) + ' 236 H760 V290 H' + (x + 90).toFixed(1) + 'Z" fill="#4FB0E3"' + s19("#fff", 5) + "/>"); in28("th", par64(mix47(230, 300, v), 318, v * 2.4, 4)); var k = Math.floor(v * 8); if (k > n) { n = k; SFX.stm59(); } }, w); say("fin4", w);
    }
    pn31("<b>Put the right end mark into the yellow box!</b>", "把对的标点拖进黄色格子里！点一下也可以。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: X.map(function () { return Y; }), O: it.O, w: it.ra, r: r, over: S.over, id: it.id, n: "q4_" + it.id, M: [TX, 60] }; };
    it = R4[r]; item();
  }
  function open4g64(cb) {
    world('<g id="bg">' + rdg64("x") + "</g>" + '<g id="ft"></g>' + lay59(["fx", "hd", "st"])); in28("st", bar64(12)); SFX.stm59();
    function f(x, y) { in28("ft", gAt(x, y, 0.86, gAt(0, -190, 1, '<path d="M-48 0 V-200"' + s19("#1D3F7A", 86) + '/><path d="M-48 0 V-200"' + s19("#4A90E2", 73) + "/>") + fot64())); }
    run37(T(1500), function (v) { f(mix47(-180, 320, v), 246 - 90 * Math.abs(Math.sin(v * 6.28))); }, function () { SFX.stm59(); run37(T(500), function (v) { f(320, 246 - 50 * v); }); });
    opn60("i4", 3, [[2300, function () { in28("fx", R30(410, 32, 60, 56, 11, "#FFF3B0", "#E08A00", 5) + [".", "?", "!"].map(function (m, i) { return gAt(60 + i * 90, 288, 1, mst64(m)); }).join("")); }], [3400, function () { hnd60(160, 280); }]], cb);
  }
