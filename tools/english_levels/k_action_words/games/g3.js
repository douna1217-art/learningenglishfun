  /* ================= game 3: Lights Out! The lamp shows who is in the dark garden; a tap on the pair that is seen: that is the answer ================= */
  var X3 = [105, 300, 495, 200, 400], Y3 = [178, 178, 178, 320, 320], H3 = [108, 108, 108, 256, 256];
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g73(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, V = [], lx = 300, ly = 246, hold = 0, mv = 0, sx = 0, sy = 0;
    world('<g pointer-events="none" id="bg"></g>' + lay59(["b0", "b1", "b2", "b3", "b4", "ff", "fx"]) + hits69(5) + '<g id="en" class="tapc" style="touch-action:none;cursor:grab"></g>' + lay59(["lm", "st", "sf"])); in28("st", bar69(6 + r)); in28("ff", fly73()); in28("lm", lmp73()); X3.forEach(function (x, i) { in28("t" + i, hitAt(x, H3[i], 190, 148)); ends37("t", i, tap); });
    function lamp(x, y) { lx = x; ly = y; mv73("lm", x, y, 1); in28("en", hitAt(x, y - 14, 150, 100)); }
    // nobody is in the garden twice: the ones who clap are free in this round
    function who(v) { return v === "clap" ? (it.id === "eat" ? ["rabbit", "rabbit"] : ["kim", "ben"]) : PR73[v]; }
    function one(i) { in28("b" + i, V[i] ? lit73(X3[i], Y3[i], it.A[i], who(it.A[i])) : bsh73(X3[i], Y3[i])); }
    function show(i) { if (V[i]) return; V[i] = 1; SFX.pop39(); one(i); }
    function near(x, y) { var b = -1; X3.forEach(function (q, i) { if (Math.abs(q - x) < 95 && Math.abs(H3[i] - y) < 74) b = i; }); return b; }
    function item() { it = R3[r]; miss = false; V = []; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("fx", ""); in28("bg", gdn73(r)); X3.forEach(function (x, i) { one(i); }); lamp(300, 262); ask(); }
    function ask() { S.busy = false; ask69(my, S, "q3_" + it.id); }
    // a dark place: the lamp goes there and shows who it is. A place that is lit: this pair is the answer
    function tap(i) { if (!can28(my, S)) return; if (V[i]) return pick(i); var a = lx, b = ly; show(i); mv = ++mv; var m = mv; run37(T(260), function (v) { if (m === mv && !hold) lamp(mix47(a, X3[i], es39(v)), mix47(b, Y3[i] - 4, es39(v))); }); }
    drag60("en", function (x, y) { if (!can28(my, S)) return false; hold = 1; mv++; sx = x; sy = y; }, function (x, y) { if (!hold || !can28(my, S)) return; lamp(Math.max(30, Math.min(570, x)), Math.max(80, Math.min(322, y + 14))); var i = near(x, y); if (i >= 0) show(i); }, function (x, y, no) { if (!hold) return; hold = 0; if (no || !can28(my, S)) return; if (Math.abs(x - sx) + Math.abs(y - sy) < 14) { var i = near(x, y); if (i >= 0) tap(i); } });
    function pick(i) { S.busy = true; mv++; hush(); note(""); it.A[i] === it.id ? right(i) : wrong(i); }
    function wrong(i) { miss = true; no69(); snd73(it.A[i]); in28("b" + i, '<g class="shk73">' + lit73(X3[i], Y3[i], it.A[i], who(it.A[i])) + "</g>"); later(function () { say("w_" + it.A[i], ask); }, T(500)); }
    function right(i) {
      var w = it.id, n = wait60(3, next); mark(!miss, rcq55(it, "lo-")); yes73(w); snd73(w); in28("fx", tag69(w, X3[i], i < 3 ? Y3[i] + 18 : Y3[i] - 112, 0.85)); say("a3_" + w, n); later(function () { fst69(6 + r, X3[i], Y3[i] - 40, n); }, T(300));
      // they stop, wave, and the next chain of lamps goes on
      later(function () { in28("b" + i, '<ellipse cx="' + X3[i] + '" cy="' + (Y3[i] - 38) + '" rx="96" ry="60" fill="#FFF3B0" stroke="#E8C84D" stroke-width="5"/><g class="hop69">' + gAt(X3[i], Y3[i], 1, two73("wave", PR73[w], 0.74, 45)) + "</g>"); SFX.bel57(0.3); in28("bg", gdn73(r + 1)); confetti(18); later(n, T(900)); }, T(1700));
      function next() { in28("en", ""); later(function () { r++; r < R3.length ? item() : last(); }, T(300)); }
    }
    function last() { S.busy = true; in28("en", ""); in28("lm", ""); in28("ff", ""); in28("fx", ""); [0, 1, 2, 3, 4].forEach(function (i) { in28("b" + i, ""); in28("t" + i, ""); }); in28("b0", [["mia", 110], ["leo", 184], ["ann", 416], ["tom", 490]].map(function (p, i) { return gAt(p[1], 226, 0.86, act72(i % 2 ? "clap" : "wave", p[0], { off: i * 0.14 })); }).join("") + [["rabbit", 74], ["rabbit", 142], ["kim", 206], ["ben", 394], ["bear", 462], ["bear", 536]].map(function (p, i) { return gAt(p[1], i % 5 ? 296 : 306, 1.05, act72(["jump", "clap", "wave", "wave", "clap", "jump"][i], p[0], { off: i * 0.1 })); }).join("")); in28("b1", gAt(300, 314, 1.3, act73("clap", "hvt"))); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(400)); }); }
    pnl69("拖着提灯照一照（点一点黑黑的地方也行），找到了就点一点他们！", my, S, function () { ask69(my, S, "q3_" + it.id); });
    window.__c = function () { return hk73(S, my, X3, Y3.map(function (y) { return y - 60; }), it.A, { w: it.id, r: r, id: it.id, V: V.slice(), B: [lx, ly - 14] }); };
    item();
  }
  function open3g73(cb) {
    world('<g pointer-events="none" id="bg">' + gdn73(3) + "</g>" + lay59(["b0", "b1", "b2", "b3", "b4", "ff", "mk", "lm", "st"])); in28("st", bar69(6)); in28("mk", act73("wave", "hvt")); mv73("mk", 300, 306, 1.3);
    opn60("i3", 2, [[300, function () { SFX.wrg69(); in28("bg", gdn73(0)); in28("ff", fly73()); X3.forEach(function (x, i) { in28("b" + i, bsh73(x, Y3[i])); }); in28("mk", act73("stand", "hvt")); }], [1400, function () { in28("mk", act73("point", "hvt")); }], [3400, function () { in28("lm", '<g class="hop69">' + lmp73() + "</g>"); mv73("lm", 372, 296, 1); SFX.chime(); }]], cb);
  }
