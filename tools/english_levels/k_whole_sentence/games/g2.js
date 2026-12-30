  /* ================= game 2: The Two Wires. Which part of the call is missing: who, does what, or nothing? ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g103(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [282, 282, 524], Y = [98, 236, 160], A = ["who", "job", "none"], N2 = { rope: 4, key: 5, door: 5 };
    world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["w0", "w1", "be", "du", "fx"]) + [[282, 96, 284, 149], [282, 246, 284, 149], [524, 180, 149, 270]].map(function (q, i) { return '<g id="t' + i + '" class="tapc">' + hitAt(q[0], q[1], q[2], q[3]) + "</g>"; }).join("") + lay59(["sc", "tg", "st", "sf"])); in28("st", bar69(3 + r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function line(a, b) { in28("w0", wir103(0, a || "")); in28("w1", wir103(1, b || "")); }
    function item() { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / 3"); note(""); in28("sc", ""); in28("tg", ""); S.X = X; S.Y = Y; in28("bg", yrd102({ t: "day" }) + pol103(136) + pol103(430)); line(); in28("be", bll103()); in28("du", caw103()); in28("fx", ""); SFX.tel102(); S.busy = false; ask(1); }
    function ask(ring) { S.busy = false; var c = sy103(it.c), k = fx103("cra102", 900), L = it.noise === "before" ? [k, c] : it.noise === "after" ? [c, k] : [c]; L = [function (nx) { in28("fx", bub103(gAt(98, 64, 1, txt80("👂", 0, 14, 40, K19)))); nx(); }].concat(L, [function (nx) { in28("fx", bub103(txt80("?", 98, 84, 60, K19))); nx(); }]); ask103(my, S, ring ? [function (nx) { later(nx, T(1500)); }].concat(L) : L); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap97(); in28("fx", ""); var v = A[i], ok = v === it.w; if (ok) { mark(!miss, rcq55(it, "ke-")); yes103(it); } else { miss = true; no103(); } ok ? right(i) : wrong(i, v);
    }
    // the good wire swings and hums; Duck guesses something silly
    function wrong(i, v) {
      if (i < 2) { SFX.boi55(); in28("w" + i, '<g class="swg103">' + wir103(i, "") + "</g>"); } else { SFX.oops(); in28("be", bll103(0)); in28("be", '<g class="sha103">' + bll103(0) + "</g>"); }
      in28("du", caw103({ f: "op" })); in28("fx", bub103(it.w === "who" ? gAt(100, 118, 0.42, ele99({ face: "happy" })) + '<path d="M126 82 L170 58"' + s19(K19, 7) + '/><path d="M126 82 L170 58"' + s19("#F1D9A8", 3) + "/>" : it.w === "job" ? gAt(98, 98, 0.72, wrk103("frog", "sleep", {})) : gAt(88, 106, 0.68, wrk102("rabbit", "key", {}))));
      later(function () { say(it.X[v], function () { line(); in28("be", bll103()); in28("du", caw103()); in28("fx", ""); ask(); }); }, T(700));
    }
    function right(i) {
      confetti(14); var n = wait60(2, function () { later(function () { r++; r < R2.length ? item() : last(); }, T(700)); });
      if (i === 2) { SFX.bel103(); in28("be", bll103(1)); line("ok", "ok"); later(see, T(1000)); }
      else { SFX.cra102(); line(i ? "" : "cut", i ? "cut" : ""); later(function () { SFX.cho102(); line("ok", "ok"); later(see, T(650)); }, T(650)); }
      function see() { SFX.cli102(); in28("fx", ""); scene(n); in28("tg", tag103(sen103(it), 160, 62, 0.95)); say("a2_" + it.id, n); }
    }
    // what the friends do at the tree
    function scene(n) {
      var b = it.id, end = function () { fst69(3 + r, 442, 90, n); };
      if (b === "rope") { // the rope runs from Bear's paws over the wheel in the tree down to the roof
        in28("sc", sit103({ n: 4 }) + '<path d="M442 34 H470 V10"' + s19(K19, 8) + ' fill="none"/><g id="rb"></g><g id="rr"></g>' + '<circle cx="442" cy="34" r="13" fill="#C9D2E3"' + s19(K19, 4.4) + '/><circle cx="442" cy="34" r="3" fill="#1E2A4A"/>' + gAt(150, 320, 1.05, wrk102("bear", "rope", { rx: 283 / 1.05, ry: -290 / 1.05 }))); SFX.pul103();
        run103(T(1700), function (u) { var d = 214 * (1 - es39(u)), y = 316 + d; in28("rb", '<path d="M451 38 V' + (y - 277).toFixed(0) + '"' + s19("#8A5628", 7) + '/><path d="M451 38 V' + (y - 277).toFixed(0) + '"' + s19("#F1D9A8", 3) + "/>"); in28("rr", gAt(442, y, 0.8, rof103())); }, function () { SFX.ham102(); in28("sc", sit103({ n: 5, h: gAt(150, 320, 1.05, wrk102("bear", "jump", {})) })); end(); });
      } else if (b === "key") { // the key lies in the grass; Rabbit comes, looks and picks it up
        var gr = '<path d="M170 322 q6 -26 14 0 q6 -34 16 0 q8 -24 14 0Z M286 322 q6 -26 14 0 q6 -34 16 0 q8 -24 14 0Z" fill="#4FAE5B"' + s19("#2F7D45", 4) + "/>"; in28("sc", sit103({ n: 5, h: '<g class="glo97">' + gAt(284, 296, 1, key102()) + '</g><g id="wd">' + wrk102("rabbit", "stand", { still: 2 }) + "</g>" + gr }));
        run103(T(1100), function (u) { mv73("wd", mix47(70, 236, u), 320 - 8 * Math.abs(Math.sin(u * 12)), 1.15); }, function () { in28("sc", sit103({ n: 5, h: gr + gAt(236, 320, 1.15, wrk102("rabbit", "key", {})) })); SFX.ding(); later(end, T(700)); });
      }
      else { in28("sc", sit103({ n: 5, h: '<g id="wd">' + wrk102("frog", "door", {}) + "</g>" })); run103(T(1500), function (u) { mv73("wd", mix47(60, 316, u), 320, 1.05); }, function () { SFX.ham102(); in28("sc", sit103({ n: 7, h: gAt(300, 320, 1.05, wrk102("frog", "jump", {})) })); end(); }); }
    }
    function last() { S.busy = S.over = true; in28("tg", ""); in28("sc", sit103({ n: 7, h: ["bear", "rabbit", "frog", "monkey"].map(function (w, i) { return gAt(80 + i * 76, 322, 0.94, wrk102(w, "jump", { off: i * 0.2 })); }).join("") })); SFX.fanfare(); confetti(30); later(done, T(1500)); }
    pnl103("听电话：缺了“谁”，点脸；缺了“做什么”，点拿锤子的手；都有了，点铃铛！", my, S);
    window.__b = function () { return hk73(S, my, X, Y, A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open2g103(cb) { world('<g pointer-events="none">' + yrd102({ t: "day" }) + pol103(136) + pol103(430) + "</g>" + lay59(["w0", "w1", "be", "fx", "st"]) + '<g pointer-events="none">' + caw103() + "</g>"); in28("w0", wir103(0, "")); in28("w1", wir103(1, "")); in28("be", bll103()); in28("st", bar69(3)); SFX.tel102();
    // each sign answers when the voice names it
    var hop = function (i) { return function () { in28("w0", (i === 0 ? '<g class="swg103">' : "<g>") + wir103(0, "") + "</g>"); in28("w1", (i === 1 ? '<g class="swg103">' : "<g>") + wir103(1, "") + "</g>"); in28("be", bll103(i === 2)); if (i === 2) SFX.bel103(); }; }; opn60("i2", 1, [[3900, hop(0)], [6300, hop(1)], [9100, hop(2)]], cb); }
