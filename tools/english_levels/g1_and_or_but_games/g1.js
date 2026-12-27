  /* ================= game 1: Feed the Monster. The child throws the food into the mouth; the mouth closes by itself. and: both must fly in; or: only one, whichever the child likes ================= */
  var MX61 = 470, MY61 = 318, MS61 = 1.5, FX61 = [92, 206], FY61 = 206, FL61 = [[46, 136], [132, 140], [300, 140], [560, 130]];
  function flt61(k, i) { return gAt(0, 0, 0.5, gAt(-58, -92, 1.05, bln61(BC61[i][0], BC61[i][1])) + mon61(k, { fat: 1.3, arm: "up" })); }
  function rum61() { return rst61({ nowin: 1, plain: 1 }) + lmp61(215, 88) + lmp61(385, 88); }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g61(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, n = 0, gone = [0, 0], fly = 0, hold = -1, tc = 0, u = 1, lp, hx = 0, hy = 0;
    world(rum61() + lay59(["kp"]) + '<g id="ck" pointer-events="none"></g><g id="tb" pointer-events="none">' + gAt(150, 316, 1.3, tab61("", { nochair: 1, n: 0 })) + "</g>" + '<g id="mo"></g>' + lay59(["ha"]) + '<g id="f0" class="tapc" style="touch-action:none;cursor:pointer"></g><g id="f1" class="tapc" style="touch-action:none;cursor:pointer"></g>' + lay59(["se", "fx"]));
    function kept(k) { return FL61.slice(0, k).map(function (p, i) { return gAt(p[0], p[1], 1, '<g class="flo59" style="animation-delay:-' + i * 0.5 + 's">' + flt61(D.G1[i].m, i) + "</g>"); }).join(""); }
    function cook(a, b, o) { in28("ck", gAt(318, 306, 0.92, cok61(Object.assign({ a: a, b: b }, o || {})))); }
    function mon(q, o) { in28("mo", gAt(MX61, MY61, MS61, mth61(it.m, q, Object.assign({ fat: 0.86, look: -3 }, o || {})))); }
    function sent(o) { in28("se", gcd61(it.vt, 300, 27, 32, Object.assign({ plain: 1 }, o || {}))); }
    function put(i) { gone[i] = 0; in28("f" + i, gAt(0, 0, 1.4, fd61(it.f[i])) + hitAt(0, -36, 104, 110)); pos40("f" + i, FX61[i], FY61, 1); }
    function item() { it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("kp", kept(r)); in28("ha", ""); ask(); }
    function ask() { S.over = false; n = 0; fly = 0; tc = 0; u = 1; hold = -1; in28("fx", ""); in28("ha", ""); cook("o", ""); put(0); put(1); mon(1); sent(); S.busy = false; say("q1_" + it.id); }
    lp = lop55(function (g, h) { var d = g - (h.l || 0); h.l = g; if (S.busy || !it || n !== 1 || fly || hold >= 0) return; tc += d; u = Math.max(0, 1 - tc / 3200); mon(u); if (tc >= 3200) shut(); });
    [0, 1].forEach(function (i) {
      drag60("f" + i, function (x, y) { if (!can28(my, S) || gone[i] || hold >= 0) return false; hold = i; hx = FX61[i] - x; hy = FY61 - y; SFX.pop39(); return true; }, function (x, y) { if (hold === i) pos40("f" + i, x + hx, y + hy, 1.08); }, function (x, y) { if (hold !== i) return; hold = -1; if (S.busy) return; fling(i, x + hx, y + hy); });
    });
    function fling(i, x0, y0) {
      gone[i] = 1; fly++; tc = 0; u = 1; mon(1); note(""); SFX.whoosh(); var tx = MX61, ty = MY61 - 44 * MS61 + 26;
      run37(T(560), function (v) { pos40("f" + i, mix47(x0, tx, v), mix47(y0, ty, v) - 90 * Math.sin(v * 3.14), 1 - 0.55 * v, 360 * v); }, function () { in28("f" + i, ""); fly--; n++; SFX.gul61(); if (n === 2) it.ans === "and" ? right() : wrong(); });
    }
    function shut() { SFX.clk61(); it.ans === "or" ? right() : wrong(); }
    // full: the monster chews, grows round, floats up and ties a balloon to the ceiling
    function right() {
      S.busy = true; S.over = true; hush(); mark(!miss, rcq55(it, "fm-")); ok31("<b>" + it.vt + "</b>"); sent({ plain: 0, pop: 1 }); cook("happy", "happy"); var k = 0, P = FL61[r], B = BC61[r], w = wait60(2, function () { r++; r < R1.length ? item() : last(); });
      run37(T(900), function (v) { k = v; mon(0.1 + 0.32 * Math.abs(Math.sin(v * 12))); }, function () {
        SFX.gul61(); run37(T(700), function (v) { mon(0, { fat: mix47(0.86, 1.3, es39(v)), arm: "up" }); }, function () {
          SFX.fly55 ? SFX.fly55() : SFX.whoosh(); in28("mo", '<g id="mf">' + gAt(0, 0, 2, flt61(it.m, r)) + "</g>"); confetti(18); run37(T(1500), function (v) { var e = es39(v); pos40("mf", mix47(MX61, P[0], e) + 14 * Math.sin(v * 9), mix47(MY61, P[1], e), mix47(MS61, 1, e)); }, function () { SFX.clk61(); in28("mo", ""); in28("kp", kept(r + 1)); w(); });
        });
      });
      say("q1_" + it.id, function () { later(w, T(300)); });
    }
    function wrong() {
      S.busy = true; miss = true; hush(); note(""); cook("o", "mad"); var tell = function () { later(function () { say(wrong33("e1_" + it.id), ask); }, T(500)); };
      if (it.ans === "or") { // two things: a giant burp blows all the hats onto the lamps
        mon(0, { fat: 1.25 }); var H = [[MX61, 156, 120, 88, 1.3], [291, 156, 215, 62, 1], [345, 156, 385, 62, 1]]; in28("ha", H.map(function (h, i) { return '<g id="h' + i + '">' + hat61(BC61[i][0]) + "</g>"; }).join("")); H.forEach(function (h, i) { pos40("h" + i, h[0], h[1], h[4]); }); H[0][2] = 590;
        later(function () {
          SFX.brp61(); in28("fx", '<g class="jig57">' + gAt(330, 196, 1, '<path d="M66 20 Q-10 -30 -40 6 Q-70 -14 -62 26 Q-86 44 -44 50 Q-20 74 10 48 Q40 60 66 30Z" fill="#D7F0A8"' + s19("#5F8A1E", 4) + "/>" + tt9("BURP!", -6, 34, 28, "#3F6B10", 800)) + "</g>");
          run37(T(1300), function (v) { mon(0.9, { fat: 1.25 - 0.3 * v }); H.forEach(function (h, i) { pos40("h" + i, mix47(h[0], i ? h[2] : 560, v) + (i ? 0 : 20 * Math.sin(v * 9)), mix47(h[1], i ? h[3] : 60, es39(v)) - 26 * Math.sin(v * 3.14), h[4], i ? 720 * v : 200 * v); }); }, tell);
        }, T(500)); return;
      }
      SFX.grw61(); later(SFX.grw61, T(900)); in28("fx", gAt(MX61, 284, 1, '<g class="jig57">' + tt9("GRRR!", 0, 0, 31, "#8E2415", 800) + "</g>")); // the stomach growls, the plate dances
      run37(T(2000), function (v) { mon(0, { sad: 1, fat: 0.86 + 0.05 * Math.sin(v * 60) }); [0, 1].forEach(function (i) { if (!gone[i]) pos40("f" + i, FX61[i] + 7 * Math.sin(v * 70), FY61 - 16 * Math.abs(Math.sin(v * 34)), 1, 9 * Math.sin(v * 50)); }); $("tb").setAttribute("transform", "translate(" + (4 * Math.sin(v * 80)).toFixed(1) + " 0)"); }, function () { $("tb").removeAttribute("transform"); [0, 1].forEach(function (i) { if (!gone[i]) pos40("f" + i, FX61[i], FY61, 1); }); tell(); });
    }
    function last() { if (lp) lp.on = 0; world(rum61() + FL61.map(function (p, i) { return gAt([90, 230, 370, 510][i], 236 - (i % 2) * 26, 1.9, '<g class="flo59" style="animation-delay:-' + i * 0.5 + 's">' + flt61(D.G1[i].m, i) + "</g>"); }).join("") + gAt(300, 322, 0.9, cok61({ a: "happy", b: "happy", L: [-62, -120], R: [62, -120] }))); SFX.fanfare(); confetti(40); say("fin1", function () { later(done, T(400)); }); }
    pn31("<b>Listen! Throw the food into the mouth!</b>", "听一听，把食物扔进嘴里！过一会儿嘴巴会自己合上。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S) && !fly && !n, X: [FX61[0], FX61[1]], Y: [FY61 - 36, FY61 - 36], O: ["and", "or"], w: it.ans, r: r, over: S.over, id: it.id, k: n, n: "q1_" + it.id, M: [MX61, MY61 - 66] }; };
    item();
  }
  function open1g61(cb) {
    world(rum61() + gAt(318, 306, 0.92, cok61({ a: "o", b: "o" })) + gAt(150, 316, 1.3, tab61("", { nochair: 1, n: 0 })) + '<g id="mo">' + gAt(MX61, MY61, MS61, mth61("blue", 0, { fat: 0.86 })) + "</g>" + lay59(["fx", "hd"])); SFX.grw61(); in28("fx", gAt(300, 60, 1, cue61("Hungry!", 60, -20, 130, 70, 30)));
    opn60("i1", 0, [[1500, function () { SFX.grw61(); in28("mo", gAt(MX61, MY61, MS61, mth61("blue", 1, { fat: 0.86, arm: "up" }))); }], [3000, function () { in28("fx", ""); hnd60(MX61, MY61 - 60); }]], cb);
  }
