  /* ================= game 1: Captain's Hat. The friend that can do it goes off, the camera follows and finds the hat ================= */
  var X75 = [226, 376, 526], CX75 = 74, GD75 = 304;
  function cpt75(hat, v) { return gAt(CX75, GD75, 1, cap74(v || "stand", { nohat: !hat })) + (hat > 1 ? str75(CX75, GD75 - 119) : ""); }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g75(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, sea = 0;
    world('<g pointer-events="none" id="bg"></g>' + lay59(["cp", "a0", "a1", "a2", "bk", "ht", "tv", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function base(i) { return it.A[i] === "fish" ? 316 : GD75; }
    function put(i, v) { in28("a" + i, fig75(it.A[i], v || (it.A[i] === "fish" ? "swim" : "stand"))); mv73("a" + i, X75[i], base(i), 1); }
    function item(old) {
      it = R1[r]; miss = false; sea = it.id === "swim"; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); ["fx", "bk", "ht", "tv"].forEach(function (k) { in28(k, ""); }); in28("bg", dck75(sea ? 452 : 600)); [0, 1, 2].forEach(function (i) { put(i); }); hot73(X75, 238, 149, 150);
      if (!old) { in28("cp", cpt75(0)); return ask(); }
      // whoosh: the wind takes the hat again
      in28("cp", cpt75(1)); later(function () { SFX.whoosh(); in28("cp", cpt75(0, "point")); run37(T(1000), function (u) { in28("fx", wnd75(u)); in28("ht", gAt(CX75 + 560 * u, GD75 - 119 - 210 * Math.sin(u * 2), 0.95, '<g transform="rotate(' + (u * 500).toFixed(0) + ')">' + hat74() + "</g>")); }, function () { in28("fx", ""); in28("ht", ""); in28("cp", cpt75(0)); ask(); }); }, T(500));
    }
    function ask() { S.busy = false; ask69(my, S, "q1_" + it.id); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.pop(); it.A[i] === it.w ? right(i) : wrong(i); }
    function right(i) {
      var w = it.w, n = wait60(3, next); mark(!miss, rcq55(it, "ch-")); yes75(w, it.id); snd75(it.id); in28("a" + i, '<g class="hop69">' + fig75(w, w === "fish" ? "swim" : "stand") + "</g>");
      later(function () { say("a1_" + it.id, n); trip(it.id, function () { fst69(r, CX75, 120, n); in28("cp", cpt75(1, "wave")); SFX.cheer(); confetti(16); put(i); later(n, T(700)); }); }, T(420));
    }
    // the long picture; the hat comes down to the captain
    function trip(v, cb) {
      var w = it.w, hx, hy, box; in28("tv", '<g id="cam">' + lng75(v) + '<g id="hh"></g><g id="aa"></g>' + "</g>"); in28("fx", sen75(w, v, 300, 288, 0.62)); in28("aa", gAt(0, 0, v === "swim" ? 1.3 : 1.35, w === "monkey" ? act74(w, "climb", { bare: 1 }) : act74(w, v)));
      box = v === "climb" ? [301, 700, 301, 232, 301, 86] : v === "swim" ? [90, 226, 1030, 226, 1130, 184] : [70, 640, 410, 264, 492, 290]; hx = box[4]; hy = box[5]; in28("hh", v === "swim" ? '<g class="bob75">' + gAt(hx, hy, 1.4, hat74()) + "</g>" : gAt(hx, hy, 1.4, hat74()));
      run37(T(2300), function (u) { var e = es39(u), x = mix47(box[0], box[2], e), y = mix47(box[1], box[3], e) + (v === "climb" ? 0 : 12 * Math.sin(u * 20)), c = v === "climb" ? [0, y - 266] : v === "swim" ? [Math.max(0, Math.min(700, x - 250)), 0] : [Math.max(0, Math.min(70, x - 250)), Math.max(0, Math.min(400, y - 190))]; mv73("aa", x, y, 1); $("cam").setAttribute("transform", "translate(" + -c[0].toFixed(1) + " " + -c[1].toFixed(1) + ")"); }, function () {
        SFX.chime(); in28("hh", ""); in28("aa", gAt(0, 0, 1.35, v === "climb" ? act73("wave", "") + gAt(0, -103, 1, hat74()) : v === "swim" ? act74(w, v) + gAt(16, -26, 1, hat74()) : act74(w, v) + gAt(6, 24, 1, hat74()))); if (v === "climb") mv73("aa", 301, 172, 1);
        later(function () { in28("tv", ""); in28("cp", cpt75(0, "wave")); put(it.A.indexOf(w)); run37(T(620), function (u) { in28("ht", gAt(mix47(v === "climb" ? 260 : 330, CX75, u), mix47(-20, GD75 - 119, u * u), 0.95, '<g transform="rotate(' + (360 * (1 - u)).toFixed(0) + ')">' + hat74() + "</g>")); }, function () { SFX.clo55(); in28("ht", ""); cb(); }); }, T(900));
      });
    }
    // the others show what they can do; the penguin tries to fly
    function wrong(i) {
      miss = true; no75(); var w = it.A[i], x = X75[i], y = GD75, n = wait60(2, function () { in28("bk", ""); in28("fx", ""); put(i); ask(); }); function bump(a, b) { SFX.bom57(); in28("fx", sts73(a, b)); }
      later(function () { say(w === "penguin" ? "s_penguin_fly" : "o_" + w, n); }, T(700)); snd75(CAN74[w] === "swim" ? "fly" : CAN74[w]);
      if (w === "rabbit") return run75("a" + i, w, 1, [[0, x, y, "stand"], [420, x, y, "jump", { still: 1, bare: 1 }, 0, 0, 70], [120, x, y, "stand"], [560, x, y - 14, "jump", { still: 1, bare: 1 }, 0, 0, 100, function () { SFX.boi55(); in28("bk", gAt(x, y + 14, 1.35, bkt75())); }]], function () { put(i); mv73("a" + i, x, y - 14, 1); bump(x, 172); later(n, T(900)); });
      if (w === "dog") return run75("a" + i, w, 1, [[0, x, y, "run"], [430, 660, y, "run"], [1, -60, y, "run"], [900, x - 0, y, "run"]], function () { put(i); later(n, T(500)); });
      if (w === "monkey") return run75("a" + i, w, 1, [[0, x, y, "run"], [260, 301, y, "run"], [560, 301, y - 74, "climb", { bare: 1 }], [500, 301, y, "climb", { bare: 1 }], [260, x, y, "run", {}, 0, x < 301]], function () { put(i); later(n, T(500)); });
      run75("a" + i, w, 1, [[0, x, y, "flap"], [700, x, y, "flap"], [460, x, y, "flap", {}, 0, 0, 44]], function () { bump(x, 176); in28("a" + i, fig75(w, "sad", { wet: 1 })); mv73("a" + i, x, y, 1); later(n, T(1200)); });
    }
    function next() { later(function () { in28("fx", ""); r++; r < R1.length ? item(1) : last(); }, T(500)); }
    function last() { S.busy = true; SFX.fanfare(); confetti(40); in28("fx", ""); in28("cp", cpt75(2, "wave")); [["monkey", 226, "wave"], ["bird", 376, "fly"], ["penguin", 526, "happy"]].forEach(function (q, i) { in28("a" + i, '<g class="hop69" style="animation-delay:-' + i * 0.2 + 's">' + fig75(q[0], q[2]) + "</g>"); mv73("a" + i, q[1], GD75, 1); }); say("fin1", function () { later(done, T(400)); }); }
    pnl69("听一听船长要找谁，点一点那个朋友！", my, S, function () { ask69(my, S, "q1_" + it.id); });
    window.__a = function () { return hk73(S, my, X75, [238, 238, 238], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  // the lesson ends like this: the ship at sea in front of the island, and the wind takes the hat
  function crw75(no) { return gAt(-196, 0, 0.7, act74("rabbit", "stand")) + gAt(-138, 0, 0.8, cap74("stand", { nohat: no })) + gAt(-76, 0, 0.72, act74("monkey", "wave")) + gAt(42, 0, 0.72, act74("dog", "stand")) + gAt(112, 0, 0.75, act74("penguin", "happy", { wet: 1 })) + gAt(-90, -152, 0.6, act74("bird", "stand")); }
  function open1g75(cb) {
    function shp(no) { in28("bg", sea74(gAt(290, 226, 0.86, shp74({ s1: 1, s2: 1, flag: 1, h: crw75(no) })), { isle: 540, ik: 0.5 })); }
    world('<g pointer-events="none" id="bg"></g>' + lay59(["cp", "a0", "a1", "a2", "ht", "fx", "st"])); shp(0); in28("st", bar69(0)); SFX.whoosh();
    opn60("i1", 0, [[700, function () { SFX.whoosh(); shp(1); run37(T(1700), function (u) { in28("fx", wnd75(u)); in28("ht", gAt(171 + 480 * u, 122 - 150 * Math.sin(u * 2.4), 0.8, '<g transform="rotate(' + (u * 400).toFixed(0) + ')">' + hat74() + "</g>")); }, function () { in28("fx", ""); in28("ht", ""); }); }], [3400, function () { in28("bg", dck75(600)); in28("cp", '<g class="hop69">' + cpt75(0, "point") + "</g>"); SFX.pop39(); }], [5200, function () { in28("cp", cpt75(0, "point")); R1[0].A.forEach(function (w, i) { in28("a" + i, '<g class="hop69" style="animation-delay:-' + i * 0.15 + 's">' + fig75(w, "stand") + "</g>"); mv73("a" + i, X75[i], GD75, 1); }); SFX.pop39(); }]], cb);
  }
