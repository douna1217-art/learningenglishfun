  /* ================= game 4: Which Dog? The sentence must say exactly enough, and the lantern finds the one dog with the star ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g65(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = 291, st = 0, O = [], lx = 300, kd = "", stars = r;
    world(lay59(["bg", "po", "ln", "se"]) + [0, 1, 2].map(function (i) { return '<g id="p' + i + '" class="tapc"></g>'; }).join("") + lay59(["fly", "fx", "st", "sf"])); in28("st", bar65(10 + r));
    function gd(o) { in28("bg", gdd65(it.Z, Object.assign({ lx: lx }, o || {}))); }
    function lan(on) { in28("ln", '<path d="M0 92 H440"' + s19("#1E2A4A", 4) + "/>" + lan65(lx, on)); }
    function ax() { return it.S[st]; }
    function W() { var w = ["The"], c = {}, h; if (it.S.indexOf("kind") >= 0) { if (st > 0 || ax() !== "kind") { c[1] = "kind"; w.push(kd); } else { h = 1; w.push("spotted"); } } w.push("dog", "sleeps"); if (ax() === "where") { h = w.length; w.push("under the table"); } w.push("."); return [w, c, h]; }
    function sent(a) { var q = W(), n = q[2]; if (a) { q[0][n] = a; q[1][n] = ax(); } in28("se", snt64(q[0], 300, 58, { c: q[1], hide: a ? undefined : n, max: 580, fs: 28, pop: !!a })); }
    function item() { it = R4[r]; miss = false; st = 0; kd = ""; lx = 300; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); ["fx", "fly", "se"].forEach(function (k) { in28(k, ""); }); in28("po", gAt(500, 148, 0.92, pst65n(it.Z, it.t))); ask(); }
    function tray(on) { O = ax() === "kind" ? D.KI : D.PL; var ws = O.map(function (t) { return wd20(t, ax() === "kind" ? 24 : 22) + (ax() === "kind" ? 34 : 20); }), g = ax() === "kind" ? 18 : 9, x = 300 - (ws.reduce(function (a, b) { return a + b; }, 0) + 2 * g) / 2; X = ws.map(function (w) { var m = x + w / 2; x += w + g; return m; }); [0, 1, 2].forEach(function (i) { in28("p" + i, on ? (S.wv ? '<g class="wav65">' : "<g>") + pl64(O[i], "plain", { fs: ax() === "kind" ? 24 : 22, w: ws[i], h: 48 }) + "</g>" + hitAt(0, 0, ws[i] + 8, 78) : ""); pos40("p" + i, X[i], Y, 1); }); }
    function ask() { S.over = false; gd(st ? { lt: twin() } : {}); lan(st > 0); in28("fx", ""); sent(); tray(1); S.wv = 0; S.busy = false; say(st ? "m4_" + it.id : "q4_" + it.id); }
    function twin() { return it.Z.map(function (z, i) { return z[0] === kd ? i : -1; }).filter(function (i) { return i >= 0; }); }
    [0, 1, 2].forEach(function (i) { ends37("p", i, function () { if (can28(my, S)) pick(i); }); });
    function swing(to, cb) { var x0 = lx; SFX.whoosh(); run37(T(700), function (v) { lx = mix47(x0, to, es39(v)) + 16 * Math.sin(v * 9.4) * (1 - v); lan(0); }, function () { lx = to; lan(1); SFX.chime(); cb(); }); }
    function px(i) { return Math.min(430, dps65(it.Z)[i][0]); }
    function pick(i) {
      S.busy = true; hush(); note(""); var a = O[i], k = ax(), t = it.Z[it.t], ok = t[k === "kind" ? 0 : 1] === a, x0 = X[i], q = W(), tx = bx64(q[0], q[2], 300, { max: 580, fs: 28 }); tray(0); gd({}); SFX.pop39();
      run37(T(380), function (v) { in28("fly", gAt(mix47(x0, tx, es39(v)), mix47(Y, 58, es39(v)), 1, pl64(a, k, { fs: 24 }))); }, function () {
        in28("fly", ""); sent(a); SFX.clk61(); if (ok) { if (st < it.S.length - 1) { kd = a; st++; var L = twin(); return swing(300, function () { gd({ lt: L }); SFX.eng62 && 0; later(ask, T(500)); }); } S.over = true; mark(!miss, rcq55(it, "dg-")); ok31("<b>" + it.vt + "</b>"); return swing(px(it.t), found); }
        miss = true; var c = it.Z.findIndex(function (z) { return z[k === "kind" ? 0 : 1] === a && (k === "kind" || !kd || z[0] === kd); }); if (c < 0) return swing(a === "under the table" ? 130 : 430, function () { SFX.boi55(); in28("fx", tt9("?", a === "under the table" ? 130 : 470, 200, 46, "#FFE14D", 800)); later(function () { sent(); }, T(700)); S.wv = 1; say(wrong33("e4_n_" + kd), back); });
        // the wrong dog yawns and turns over
        swing(px(c), function () { gd({ lt: [c] }); later(function () { gd({ lt: [c], yw: c }); bz(300, 0, 0.5, "triangle", 0.2); bz(220, 0.4, 0.5, "triangle", 0.2); later(function () { gd({ lt: [c], yt: c }); SFX.boi55(); S.wv = 1; say(wrong33("e4_" + a.replace(/ /g, "_")), back); }, T(1000)); }, T(400)); });
      });
    }
    function back() { in28("po", '<g class="shk64">' + gAt(500, 148, 0.92, pst65n(it.Z, it.t)) + "</g>"); ask(); later(function () { if (my === run && $("po") && !S.over) in28("po", gAt(500, 148, 0.92, pst65n(it.Z, it.t))); }, T(1600)); }
    function found() {
      gd({ lt: [it.t], st: it.t }); SFX.bel57(0.3); confetti(16); var w = wait60(2, next); say("a4_" + it.id, w); var p = dps65(it.Z)[it.t], s = '<path d="M0 -26 L7 -8 L26 -6 L12 6 L16 25 L0 14 L-16 25 L-12 6 L-26 -6 L-7 -8Z" fill="#FFE14D"' + s19("#C98A00", 3) + "/>";
      later(function () { SFX.grw65(); run37(T(1500), function (v) { var e = es39(v), tx = 60 + 110 * r; in28("fx", '<g transform="translate(' + mix47(p[0] + 16, tx, e).toFixed(1) + " " + (mix47(p[1] - 20, 124, e) - 50 * Math.sin(v * 3.14)).toFixed(1) + ") rotate(" + (360 * e).toFixed(0) + ') scale(' + mix47(0.6, 1, Math.min(1, v * 2)).toFixed(2) + ')">' + s + "</g>"); }, w); }, T(1200));
    }
    function next() { page65(it.id, function () { fst65(10 + r, 300, 170, function () { confetti(12); later(function () { r++; r < R4.length ? item() : last(); }, T(300)); }); }); }
    function last() { S.busy = true; var s = function (x, i) { return gAt(x, 130, 1, '<g class="chm65"><path d="M0 -26 L7 -8 L26 -6 L12 6 L16 25 L0 14 L-16 25 L-12 6 L-26 -6 L-7 -8Z" fill="#FFE14D"' + s19("#C98A00", 3) + "/></g>"); }; ["po", "ln", "se", "fx", "p0", "p1", "p2"].forEach(function (k) { in28(k, ""); }); in28("bg", gdd65(it.Z, {})); in28("fx", [120, 220, 320, 420].map(s).join("")); confetti(30); SFX.fanfare(); say("fin4", function () { later(function () { end65g(done); }, T(500)); }); }
    pn31("<b>Which dog has the star? Tap the word!</b>", "哪只狗找到了星星？看看海报，点一个词，灯笼就会去找它！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say(st ? "m4_" + it.id : "q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: [Y, Y, Y], O: O, w: it.Z[it.t][ax() === "kind" ? 0 : 1], r: r, st: st, steps: it.S.length, over: S.over, id: it.id, n: st ? "m4_" + it.id : "q4_" + it.id }; };
    it = R4[r]; item();
  }
  function open4g65(cb) {
    var Z = D.G4[0].Z; world('<g id="bg">' + gdd65(Z, {}) + "</g>" + lay59(["ln", "po", "fx", "hd", "st"])); in28("st", bar65(10)); function lan(x, on) { in28("ln", '<path d="M0 92 H440"' + s19("#1E2A4A", 4) + "/>" + lan65(x, on)); } lan(60, 0);
    opn60("i4", 3, [[1200, function () { SFX.chime(); in28("po", '<g class="pop28">' + gAt(500, 148, 0.92, pst65n(Z, 1)) + "</g>"); }], [2800, function () { in28("fx", [0, 1, 2].map(function (i) { return gAt(130 + i * 170, 291, 1, pl64("?", "plain", { w: 120, h: 48 })); }).join("")); hnd60(310, 266); }], [4200, function () { SFX.whoosh(); run37(T(1300), function (v) { lan(60 + 330 * Math.sin(v * 3.14), v > 0.1 && v < 0.95); }); }]], cb);
  }
