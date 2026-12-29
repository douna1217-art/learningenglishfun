  /* ================= game 4: Teddy Machine. The toy that is tapped goes into the machine; then the red button ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g71(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [100, 300, 500], Y = 320, A = [], P = ["bed"].concat(R4.slice(0, r).map(function (q) { return q.id; })), st = 0, lit = "";
    world('<g pointer-events="none">' + rom71({ nowin: 1, pic: 0, y: 206 }) + "</g>" + lay59(["mc", "td", "c0", "c1", "c2", "c3", "fly", "fx"]) + hits69(4) + '<g id="e0" class="tapc"></g>' + lay59(["st", "sf"])); in28("st", bar69(9 + r)); [0, 1, 2, 3].forEach(function (i) { ends37("t", i, tap); }); ends37("e", 0, press);
    function mac(o) { in28("mc", mac71(P, !S.no && P.length < 4 && st % 2 === 0 ? P.length : -1, o)); }
    function wait() { in28("td", gAt(28, 124, 0.36, ted70({ hat: 1, scarf: 1, shoes: 2 }))); }
    function one(i) { in28("c" + i, A[i] ? gAt(X[i], Y, BK71[A[i]], toy71(A[i])) : ""); }
    function hot() { [0, 1, 2, 3].forEach(function (i) { in28("t" + i, A[i] ? hitAt(X[i], 256, X.length === 4 ? 149 : 190, 150) : ""); }); }
    function come(N, cb) { [0, 1, 2, 3].forEach(function (i) { in28("c" + i, ""); }); SFX.whoosh(); run37(T(520), function (v) { in28("fly", N.map(function (w, i) { return gAt(X[i], (Y + 150 * (1 - es39(v))).toFixed(1), BK71[w], toy71(w)); }).join("")); }, function () { in28("fly", ""); A = N.slice(); [0, 1, 2, 3].forEach(one); hot(); cb(); }); }
    function item() { it = R4[r]; miss = false; st = 0; X = [100, 300, 500]; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); in28("fx", ""); mac(); wait(); come(it.A, ask); }
    function ask() { S.busy = false; ask69(my, S, "q4_" + it.id); }
    function tap(i) { if (!can28(my, S) || !A[i]) return; S.busy = true; hush(); note(""); var w = A[i]; if (st === 2) return free(i, w); into(i, w, function () { w === it.id ? right(i, w) : wrong(i, w); }); }
    // the toy hops up into the free stand
    function into(i, w, cb) { var g = P.length, a = [X[i], Y], b = [MX71[g], MY71]; A[i] = ""; one(i); hot(); SFX.boi55(); run37(T(620), function (v) { var q = arcp(a, b, v, 34); in28("fly", rot71(q[0], q[1], mix47(BK71[w], MK71[w], v).toFixed(3), 14 * Math.sin(v * 6.28), toy71(w))); }, function () { in28("fly", ""); P.push(w); mac(); SFX.clo55(); cb(); }); }
    function act(g, w, ms, cb) { snd71(w); run37(T(ms), function (v) { var o = []; o[g] = { dx: w === "bus" ? 5 * Math.sin(v * 25) : 0, r: w === "bus" ? 0 : 4 * Math.sin(v * 25) * (1 - v), sp: w === "slide" ? Math.abs(Math.sin(v * 9.4)) : 0 }; mac(o); }, function () { mac(); cb && cb(); }); }
    function right(i, w) { var g = P.length - 1, n = wait60(2, next); mark(!miss, rcq55(it, "tm-")); act(g, w, 700); confetti(18); yes71(w); in28("fx", tag69(w, MX71[g], 212, 0.85)); say("a4_" + w, n); later(function () { fst69(9 + r, MX71[g], 110, n); }, T(600));
      function next() { later(function () { r++; r < R4.length ? item() : ready(); }, T(400)); } }
    // the wrong toy does its own thing once, then the machine throws it back
    function wrong(i, w) { miss = true; S.no = 1; no69(); var g = P.length - 1; mac(); act(g, w, 900, function () { say("x_" + w, function () { S.no = 0; P.pop(); mac(); SFX.boi55(); var a = [MX71[g], MY71], b = [X[i], Y]; run37(T(520), function (v) { var q = arcp(a, b, v, 30); in28("fly", rot71(q[0], q[1], mix47(MK71[w], BK71[w], v).toFixed(3), 360 * v, toy71(w))); }, function () { in28("fly", ""); A[i] = w; one(i); hot(); ask(); }); }); }); }
    function ready() { st = st === 0 ? 1 : 3; A = []; [0, 1, 2, 3].forEach(function (i) { in28("c" + i, ""); in28("t" + i, ""); }); in28("fx", ""); note(""); mac(); in28("c0", '<g class="blk71b">' + gAt(300, 262, 1.15, btn71(0)) + "</g>"); in28("e0", hitAt(300, 262, 200, 130)); SFX.pop39(); S.busy = false; var e = panel.querySelector(".task small"); if (e) e.innerHTML = "按一下红按钮，看小熊出发！"; ask69(my, S, "btn"); }
    function press() { if (!can28(my, S) || st % 2 === 0) return; S.busy = true; hush(); in28("e0", ""); SFX.clo55(); in28("c0", gAt(300, 262, 1.15, btn71(1))); if (st === 3) my17.ord = P.slice(); ride(0); }
    // Teddy goes through the whole machine, part by part, and lands at home
    function ride(g) {
      if (g === 0) return run37(T(420), function (v) { var q = arcp([28, 124], [58, MY71], v, 14); in28("td", td71(q[0], q[1])); }, function () { ride(1); });
      if (g > 4) return run37(T(520), function (v) { var q = arcp([490, MY71], [546, MY71 + 2], v, 26); in28("td", td71(q[0], q[1])); }, home);
      var w = P[g - 1], S1 = 0; if (w !== "bus" && w !== "slide" && w !== "bed") snd71(w); run37(T(w === "bed" ? 1500 : 1650), function (v) {
        var q = way71(w, g - 1, v), o = []; if (w === "bus" && v >= 0.18 && !S1) { S1 = 1; SFX.hrn55(); } if (w === "slide" && v >= 0.4 && !S1) { S1 = 1; SFX.sld57(); } if (w === "bed" && v >= 0.22 + 0.28 * S1 && S1 < 3) { S1++; SFX.boi55(); }
        o[g - 1] = { in_: q[3], run: q[3], dx: q[3] ? 16 * Math.sin((v - 0.18) / 0.64 * 6.28) : 0, sp: v < 0.14 ? 0.9 : 0 }; mac(o); in28("td", q[3] ? "" : td71(q[0], q[1], q[2])); }, function () { ride(g + 1); });
    }
    function home() { SFX.door71(); SFX.cheer(); confetti(50); run37(T(1500), function (v) { in28("td", td71(546, MY71 + 2 - 16 * Math.abs(Math.sin(v * 12.6)), 0)); }, function () { st === 1 ? choose() : last(); }); }
    // the free machine: any order, no pick is wrong
    function choose() { st = 2; P = []; title(GAMES[3], "🎁"); var e = panel.querySelector(".task"); if (e) e.innerHTML = "<b>🎁 You choose!</b><small>这次你来搭！按你喜欢的顺序点玩具，再按红按钮！</small>"; X = [76, 226, 376, 526]; mac(); wait(); in28("c0", ""); come(THG70, function () { S.busy = false; ask69(my, S, "free"); }); }
    function free(i, w) { say("n_" + w); into(i, w, function () { var g = P.length - 1; act(g, w, 500); in28("fx", tag69(w, MX71[g], 206, 0.75)); if (P.length === 4) return later(ready, T(500)); S.busy = false; later(function () { in28("fx", ""); if (!S.busy) ask69(my, S, "more"); }, T(900)); }); }
    function last() { S.busy = true; S.over = true; in28("c0", ""); confetti(40); SFX.fanfare(); say("fin4", function () { later(function () { end71(done); }, T(400)); }); }
    pnl69("听一听机关缺哪个玩具，点一点它！", my, S, function () { ask69(my, S, S.k); });
    window.__d = function () { if (st % 2) return { can: can28(my, S), X: [300], Y: [262], O: ["btn"], w: "btn", r: r, id: "st" + st, st: st, L: P.slice(), k: S.k }; var h = hook71(S, my, X, 256, A, { w: st ? "" : it.id, r: r, id: st ? "st2" : it.id, st: st, L: P.slice() }); if (st) h.w = h.O.filter(Boolean)[0]; return h; };
    item();
  }
  function open4g71(cb) {
    world('<g pointer-events="none">' + rom71({ nowin: 1, pic: 0, y: 206 }) + "</g>" + lay59(["mc", "td", "pp", "st"])); in28("st", bar69(9)); in28("mc", mac71(["bed"], -1)); in28("td", gAt(28, 124, 0.36, ted70({ hat: 1, scarf: 1, shoes: 2 })));
    opn60("i4", 3, [[60, function () { SFX.pop39(); run37(T(900), function (v) { in28("pp", gAt(mix47(700, 470, es39(v)).toFixed(1), 324 - 6 * Math.abs(Math.sin(v * 12)), 1.15, person17("Ben", {}))); }); }],
      [2400, function () { SFX.wrg69(); in28("mc", mac71(["bed"], 1)); }], [3000, function () { in28("mc", mac71(["bed"], 2)); }], [3600, function () { in28("mc", mac71(["bed"], 3)); in28("pp", gAt(470, 324, 1.15, person17("Ben", { face: "o" }))); }]], cb);
  }
