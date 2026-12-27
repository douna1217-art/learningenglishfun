  /* ================= game 1: The Talking Boxes. Zuzu's bags hop round the station. Two bubbles with the same words: one asks, one tells. The right one goes into the mouth of the box, and the box opens ================= */
  var BB63 = [128, 472], BY63 = 128;
  function bub63g(t, k, w) { var h = 58, fs = 30; w = w || 232; while (wd20(t, fs) + 30 > w) fs -= 1; var c = k ? PR63[k] : ["#5B6B86", "#fff", K19]; return '<path d="M-12 24 L0 48 L16 24Z" fill="' + c[1] + '"' + s19(c[0], 5) + "/>" + R30(-w / 2, -h / 2, w, h, 22, c[1], c[0], 5) + '<path d="M-7 26 H11" stroke="' + c[1] + '" stroke-width="8"/>' + tt9(t, 0, fs * 0.35, fs, c[2], 800); }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g63(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, P = [], hold = -1, hx = 0, hy = 0, bx = 300, by = 304, nk = 0;
    world(sta63() + lay59(["st", "ty", "wh", "jb", "bo", "ke", "bb"]) + '<g id="p0" class="tapc" style="touch-action:none;cursor:pointer"></g><g id="p1" class="tapc" style="touch-action:none;cursor:pointer"></g>' + lay59(["se", "fx", "sf"])); in28("st", bar63g(r));
    function box(o) { in28("bo", box63(BX63[r], Object.assign({ lock: r === 2 }, o || {}))); pos40("bo", bx, by, 1); }
    function zu(o, y) { in28("wh", gAt(92, 310 - (y || 0), 0.92, zuz63(o || {})) + gAt(546, 312, 0.98, fr59("Mia", {}))); in28("ke", it && it.id === "key" ? gAt(140, 262 - (y || 0), 0.72, key63()) : ""); }
    function toys(n) { var s = ""; for (var i = 0; i < n; i++) s += gAt([410, 450, 488, 446][i], [262, 252, 262, 306][i], 0.72, ty63(i)); in28("ty", s); }
    // boom, boom: what is in the box is heard and seen from outside
    function noise() { var h = ""; if (it.id === "drum") h = tt9("BOOM!", 168, 190, 28, "#8E2415", 800) + tt9("BOOM!", 432, 206, 28, "#8E2415", 800); else if (it.id === "fly") h = '<path d="M200 226 q14 -14 28 0 q14 14 28 0 M352 206 q14 -14 28 0 q14 14 28 0" fill="none"' + s19("#5B6B86", 6) + "/>"; else h = gAt(300, 0, 1, cue61(it.id === "key" ? "Is the key red?" : "Can Zuzu jump?", 36, 58, 0, 184, 25)); in28("bb", h); }
    function item() { it = R1[r]; miss = false; P = it.side ? [it.bad, it.vt] : [it.vt, it.bad]; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); toys(r); zu(); ["se", "fx", "bb", "jb"].forEach(function (k) { in28(k, ""); }); bx = -90; box(); hop(300, 1100, ask); }
    function hop(x, ms, cb) { var a = bx, n = 0; run37(T(ms), function (v) { var k = Math.floor(v * 4); if (k > n) { n = k; SFX.boi55(); } bx = mix47(a, x, v); pos40("bo", bx, by - 46 * Math.abs(Math.sin(v * 12.57)), 1, 6 * Math.sin(v * 12.57)); }, function () { pos40("bo", bx, by, 1); cb && cb(); }); }
    function put(i) { in28("p" + i, bub63g(P[i]) + hitAt(0, 6, 236, 78)); pos40("p" + i, BB63[i], BY63, 1); }
    function ask() { S.over = false; hold = -1; box(); zu(); in28("fx", ""); in28("se", ""); in28("jb", job63(it.job, 300, it.ans === "tell" ? 176 - 0 : 56, 26)); if (it.ans === "tell") in28("jb", job63(it.job, 104, 56, 22)); noise(); if (it.id === "drum") { SFX.dom62(); later(SFX.dom62, T(420)); } else if (it.id === "fly") SFX.whoosh(); else SFX.up63(); put(0); put(1); S.busy = false; say("q1_" + it.id); shake(); }
    function shake() { var q = ++nk; run37(T(1500), function (v) { if (q === nk && !S.busy) pos40("bo", bx + 4 * Math.sin(v * 44) * (1 - v), by, 1); }); }
    [0, 1].forEach(function (i) { drag60("p" + i, function (x, y) { if (!can28(my, S) || hold >= 0) return false; hold = i; hx = BB63[i] - x; hy = BY63 - y; SFX.pop39(); return true; }, function (x, y) { if (hold === i) pos40("p" + i, x + hx, y + hy, 1.04); }, function (x, y, c) { if (hold !== i) return; hold = -1; if (S.busy) return; if (c) return put(i); pick(i, x + hx, y + hy); }); });
    function pick(i, x0, y0) {
      S.busy = true; nk++; hush(); note(""); var ok = P[i] === it.vt, k = P[i].slice(-1) === "?" ? "ask" : "tell"; in28("p" + (1 - i), ""); in28("jb", ""); in28("p" + i, bub63g(P[i], k)); zu({ ask: k === "ask" }); SFX.whoosh(); if (it.ans === "ask") in28("bb", "");
      run37(T(620), function (v) { var e = es39(v); pos40("p" + i, mix47(x0, bx, e), mix47(y0, by - 44, e), mix47(1, 0.12, v * v)); }, function () { in28("p" + i, ""); SFX.pop39(); k === "ask" ? SFX.up63() : SFX.bmp63(); in28("bb", ""); in28("se", say63(P[i], k, 300, 62, 420, 1)); if (ok) { S.over = true; mark(!miss, rcq55(it, "tb-")); ok31("<b>" + it.vt + "</b>"); right(); } else { miss = true; it.ans === "ask" ? yawn() : echo(); } });
    }
    function right() {
      say("a1_" + it.id, function () { if (it.ans === "ask") { box({ f: "o" }); in28("bb", cue61("Yes!", 418, 122, 350, 214, 34)); say("box", open); } else if (it.id === "key") { SFX.clk61(); run37(T(800), function (v) { in28("ke", gAt(mix47(140, bx - 6, v), mix47(262, by - 14, v) - 40 * Math.sin(v * 3.14), 0.72, key63())); }, open); } else { zu({ up: 1 }); var n = 0; run37(T(1900), function (v) { var k = Math.floor(v * 3); if (k > n) { n = k; SFX.boing(); } in28("wh", gAt(92, 310 - 96 * Math.abs(Math.sin(v * 9.42)), 0.92, zuz63({ up: 1 })) + gAt(546, 312, 0.98, fr59("Mia", { up: 1, f: "laugh" }))); }, open); } });
    }
    function open() {
      in28("ke", ""); if (it.id === "key") it = Object.assign({}, it, { id: "done" }); SFX.clang(); box({ open: 1, f: "o", lock: 0 }); in28("bb", ""); confetti(14); var tx = [410, 450, 488, 446][r], ty = [262, 252, 262, 306][r]; ({ 0: SFX.dom62, 1: SFX.whoosh, 2: function () { SFX.bel57(0.4); }, 3: SFX.quack }[r])();
      run37(T(1000), function (v) { in28("fx", gAt(mix47(300, tx, v), mix47(190, ty, v) - 90 * Math.sin(v * 3.14), mix47(0.9, 0.72, v), ty63(r))); }, function () { in28("fx", ""); toys(r + 1); fst63(r, 300, 190, function () { bx = 300; in28("se", ""); var go = function () { r++; r < R1.length ? item() : last(); }; run37(T(420), function (v) { pos40("bo", bx - 420 * v, by, 1); }, go); }); });
    }
    // told something, the box only yawns and hops away
    function yawn() { say("w1_" + it.id, function () { box({ f: "yawn" }); in28("bb", cue61("Oh.", 410, 128, 350, 216, 34)); SFX.yawn34(); say("oh", function () { in28("bb", ""); box({ f: "sleep" }); hop(700, 1300, function () { box({}); say(wrong33("e1_" + it.id), function () { bx = 700; hop(300, 900, ask); }); }); }); }); }
    // asked back, the box asks again: both ask faster and faster until they fall over
    function echo() {
      say("w1_" + it.id, function () { var q = P[P[0] === it.vt ? 1 : 0], n = 0; in28("se", ""); (function go() { if (my !== run) return; in28("bb", n % 2 ? gAt(150, 160, 0.86, bub63g(q, "ask")) : gAt(404, 104, 0.86, bub63g(q, "ask"))); SFX.up63(); n++; if (n < 9) return later(go, T(760 - n * 75)); in28("bb", ""); SFX.fall47(); run37(T(600), function (v) { pos40("bo", bx, by - 58 * v, 1, 84 * v); in28("wh", '<g transform="translate(92 ' + (310 - 26 * v) + ") rotate(" + -80 * v + ') scale(.92)">' + zuz63({ f: "o" }) + "</g>" + gAt(546, 312, 0.98, fr59("Mia", { f: "o" }))); }, function () { SFX.bom57(); if (it.id === "key") in28("ke", gAt(170, 306, 0.72, key63())); in28("fx", tt9("?", 250, 160, 60, PR63.ask[0], 800) + tt9("?", 330, 140, 60, PR63.ask[0], 800) + tt9("?", 170, 200, 60, PR63.ask[0], 800)); later(function () { say(wrong33("e1_" + it.id), ask); }, T(500)); }); })(); });
    }
    function last() { world(sta63() + lay59(["st"]) + [0, 1, 2, 3].map(function (i) { return '<g id="t' + i + '"></g>'; }).join("") + gAt(556, 312, 0.98, fr59("Mia", { up: 1, f: "laugh" })) + '<g id="zz"></g>'); in28("st", bar63g(4)); confetti(40); [0, 1, 2, 3, 4, 5].forEach(function (i) { later(function () { i % 2 ? SFX.bel57(0.2) : SFX.dom62(); }, T(i * 420)); }); run37(T(3600), function (v) { [0, 1, 2, 3].forEach(function (i) { in28("t" + i, gAt(mix47(-60, 470 - i * 104, Math.min(1, v * 1.3)), 306 - 16 * Math.abs(Math.sin(v * 30 + i)), 1.2, ty63(i))); }); in28("zz", gAt(70, 270 - 12 * Math.abs(Math.sin(v * 24)), 0.8, zuz63({ up: 1 }))); }); say("fin1", function () { later(done, T(600)); }); }
    pn31("<b>Push the right sentence into the box!</b>", "把对的句子推进箱子的嘴里！点一下也可以。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: BB63, Y: [BY63, BY63], O: P, w: it.vt, r: r, over: S.over, id: R1[Math.min(3, r)].id, n: "q1_" + R1[Math.min(3, r)].id, M: [300, 260] }; };
    item();
  }
  function open1g63(cb) {
    world(sta63() + lay59(["st"]) + gAt(92, 310, 0.92, zuz63({ ask: 1 })) + gAt(546, 312, 0.98, fr59("Mia", {})) + '<g id="b0"></g><g id="b1"></g><g id="b2"></g>' + lay59(["fx", "hd"])); in28("st", bar63g(0));
    [0, 1, 2].forEach(function (i) { in28("b" + i, box63(BX63[i + 0], { f: "o" })); });
    run37(T(5200), function (v) { [0, 1, 2].forEach(function (i) { pos40("b" + i, [200, 330, 450][i] + 26 * Math.sin(v * 9 + i * 2), [262, 312, 262][i] - 34 * Math.abs(Math.sin(v * 22 + i)), i === 1 ? 0.95 : 0.7, 6 * Math.sin(v * 22 + i)); }); });
    opn60("i1", 0, [[300, SFX.boi55], [1300, SFX.boi55], [2400, SFX.boi55]], cb);
  }
