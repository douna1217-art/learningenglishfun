  /* ================= game 4: Splash Show. Two cards: first who, then what; exactly that happens in the show ================= */
  var GY75 = 172;
  // w does v in the show; what it cannot do is a funny try
  function sho75(w, v, cb) {
    var ok = !(v === "fly" && w !== "bird" || v === "climb" && w !== "monkey"), k = 0.86, st = w === "fish" ? "swim" : "stand", x = w === "fish" ? 240 : 170, y = w === "fish" ? GY75 + 4 : GY75; function pf(a, b) { SFX.bom57(); in28("fz", sts73(a, b)); } function bye() { later(function () { in28("fz", ""); in28("hp", ""); cb && cb(); }, T(500)); }
    in28("fz", ""); in28("hp", ""); snd75(v);
    if (v === "swim") return run75("ac", w, k, [[0, w === "fish" ? 200 : 150, y, w === "dog" ? "jump" : "swim", { still: w === "dog", bare: 1 }], [360, 220, 176, w === "dog" ? "jump" : "swim", { still: w === "dog", bare: 1 }, 0, 0, 40], [620, 350, 180, "swim"], [600, 390, 180, "swim", {}, 0, 0, w === "dog" ? 0 : 82, 0, w === "dog" ? 0 : -50]], function () { SFX.spl68(); run37(T(900), function (u) { var h = "", i; for (i = 0; i < 26; i++) h += drp69((i * 97 + 20) % 600, 330 * Math.min(1, u * 1.25) - 130 - (i * 53) % 120 + 60, 1.3); in28("fz", h); }, bye); });
    if (v === "run") return run75("ac", w, k, [[0, 60, GY75 + 8, "run"], [900, 560, GY75 + 8, "run"], [800, 150, GY75 + 8, "run", {}, 0, 1]], bye);
    if (v === "jump") { in28("hp", hop75(300, 92)); return run75("ac", w, k, [[0, 90, GY75, "run"], [360, 180, GY75, "run"], [820, 420, GY75, "jump", { still: 1, bare: 1 }, 0, 0, 62, SFX.boi55]], function () { SFX.cheer(); in28("ac", fig75(w, "stand")); bye(); }); }
    if (v === "eat" || v === "sleep") return run75("ac", w, 1, [[0, 300, 158, "stand"], [100, 300, 158, "stand"], [1500, 300, 158, v]], bye);
    if (v === "fly" && ok) return run75("ac", w, k, [[0, 130, GY75, "stand"], [200, 130, GY75, "stand"], [800, 420, 140, "fly", {}, 0, 0, 14], [700, 200, 130, "fly", {}, 0, 1, 6], [600, 400, 142, "fly", {}, 0, 0, 6]], bye);
    if (v === "climb" && ok) return run75("ac", w, k, [[0, 330, GY75, "run"], [420, 472, GY75, "run"], [1000, 472, 112, "climb", { bare: 1 }]], bye);
    // the funny tries: a hop and plop; up the pole and down again
    if (v === "fly") return run75("ac", w, k, [[0, w === "fish" ? 220 : 200, y, w === "fish" ? "swim" : "fly"], [500, w === "fish" ? 220 : 200, y, w === "fish" ? "swim" : "fly"], [700, 320, 178, w === "fish" ? "swim" : "fly", {}, w === "dog" ? 40 : 60, 0, 74]], function () { SFX.spl68(); run37(T(500), function (u) { in28("fz", spl73(320, 174, u)); }, function () { in28("ac", fig75(w, w === "penguin" ? "sad" : st, w === "penguin" ? { wet: 1 } : {})); mv73("ac", 320, w === "fish" ? 176 : 170, k); in28("fz", sts73(320, 62)); bye(); }); });
    run75("ac", w, k, w === "fish" ? [[0, 240, y, "swim"], [600, 452, 128, "swim", {}, -60, 0, 40], [700, 452, 178, "swim", {}, -60]] : [[0, 390, GY75, "stand"], [260, 456, GY75, "slide"], [520, 456, 128, "slide"], [700, 456, GY75, "slide"]], function () { pf(456, 70); in28("ac", fig75(w, w === "fish" ? "swim" : "sad", { wet: 1 })); mv73("ac", 440, GY75 + 4, k); bye(); });
  }
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g75(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, st = 0, A = [], X = [], W = "", tq = "", fr = -1, SET;
    world('<g pointer-events="none">' + bch75() + "</g>" + lay59(["cp", "hp", "ac", "fz"]) + '<g pointer-events="none">' + R30(-6, 186, 612, 150, 0, "#8FCB74", "#4C9A3A", 5) + "</g>" + lay59(["c0", "c1", "c2", "c3", "fx"]) + hits69(4) + lay59(["st", "sf"])); in28("st", bar69(9 + r)); [0, 1, 2, 3].forEach(function (i) { ends37("t", i, tap); }); in28("cp", gAt(52, 176, 0.72, cap74("clap")));
    function cards(L) { A = L; X = L.length === 4 ? GX73 : XF75; var w = L.length === 4 ? 140 : 184; [0, 1, 2, 3].forEach(function (i) { in28("c" + i, L[i] ? '<g class="pop69" style="transform-origin:' + X[i] + 'px 256px">' + card(i, w) + "</g>" : ""); in28("t" + i, L[i] ? hitAt(X[i], 256, L.length === 4 ? 149 : 190, 148) : ""); }); }
    function card(i, w, c) { return crd75(st ? W : A[i], st ? A[i] : A[i] === "fish" ? "swim" : "stand", X[i] - w / 2, 194, w, 130, c, st ? 0 : { still: 1, bare: 1 }); }
    function wait() { in28("ac", ""); in28("fx", ""); in28("hp", ""); }
    function item() { it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); wait(); tq = "q4_" + it.id; who(); }
    function who() { st = 0; W = ""; in28("ac", ""); cards(it.A); ask(); }
    function what() { st = 1; in28("ac", fig75(W, W === "fish" ? "swim" : "stand")); mv73("ac", W === "fish" ? 300 : 170, W === "fish" ? 178 : GY75, 0.86); cards(fr >= 0 ? SET[W] : it.B); ask(); }
    function ask() { S.busy = false; ask69(my, S, fr >= 0 ? (st ? "what" : fr ? "more" : "free") : tq); }
    function tap(i) {
      if (!can28(my, S) || !A[i]) return; S.busy = true; hush(); note(""); SFX.pop(); var z = A[i]; in28("c" + i, card(i, A.length === 4 ? 140 : 184, "#FFF08A"));
      if (!st) { W = z; if (fr >= 0 || z === it.w) { SFX.chime(); in28("ac", '<g class="hop69">' + fig75(z, z === "fish" ? "swim" : "stand") + "</g>"); mv73("ac", z === "fish" ? 300 : 170, z === "fish" ? 178 : GY75, 0.86); return later(what, T(650)); } miss = true; no75(); var n = wait60(2, function () { tq = "r4_" + it.id; who(); }); say("o_" + z, n); return sho75(z, CAN74[z], n); }
      if (fr >= 0) return own(z);
      z === it.v ? right(z) : wrong(z);
    }
    // the two cards fly together, "can" comes between them
    function join(w, v) { [0, 1, 2, 3].forEach(function (i) { in28("c" + i, ""); in28("t" + i, ""); }); in28("fx", '<g class="pop69" style="transform-origin:300px 258px">' + sen75(w, v, 300, 228, 1) + "</g>"); }
    function right(v) { var n = wait60(3, next); mark(!miss, rcq55(it, "ss-")); yes75(W, v); join(W, v); say("a4_" + it.id, n); sho75(W, v, function () { SFX.cheer(); confetti(24); in28("cp", gAt(52, 176, 0.72, cap74("wave"))); n(); }); later(function () { fst69(9 + r, 300, 100, n); }, T(1200)); }
    function wrong(v) { miss = true; no75(); var n = wait60(2, function () { tq = "r4_" + it.id; what(); }); say(W === "penguin" ? "s_penguin_" + v : "y_" + W + "_" + v, n); sho75(W, v, n); }
    function next() { later(function () { r++; r < R4.length ? item() : free(0); }, T(400)); }
    // two shows of the child: a checked list, nothing is wrong
    function free(k) { fr = k; SET = D.T.F[k]; title(GAMES[3], "🎁"); note(""); wait(); var e = panel.querySelector(".task"); if (e) e.innerHTML = "<b>🎁 You choose!</b><small>这次你来安排！先点谁，再点做什么！</small>"; st = 0; W = ""; cards(Object.keys(SET)); ask(); }
    function own(v) { var w = W, can = !(v === "fly" && w !== "bird" || v === "climb" && w !== "monkey"), n = wait60(2, function () { confetti(20); SFX.cheer(); later(function () { fr === 0 ? free(1) : last(); }, T(500)); }); my17.log = [w, v]; if (can) join(w, v); else { [0, 1, 2, 3].forEach(function (i) { in28("c" + i, ""); in28("t" + i, ""); }); in28("fx", crd75(w, v, 208, 194, 184, 130, "#FFF08A")); } say("s_" + w + "_" + v, n); sho75(w, v, n); }
    function last() { S.busy = S.over = true; wait(); confetti(40); SFX.fanfare(); in28("cp", gAt(52, 176, 0.72, cap74("clap"))); [0, 1, 2, 3].forEach(function (i) { in28("c" + i, ""); in28("t" + i, ""); }); in28("fx", [["dog", 90, "jump"], ["rabbit", 200, "clap"], ["penguin", 304, "happy"], ["monkey", 410, "clap"], ["bird", 520, "fly"]].map(function (q) { return gAt(q[1], 318, 0.9, fig75(q[0], q[2])); }).join("")); say("fin4", function () { later(function () { end75(done); }, T(400)); }); }
    pnl69("听一听，先点谁，再点做什么！", my, S, function () { ask69(my, S, S.k); });
    window.__d = function () { return hk73(S, my, X, X.map(function () { return 256; }), A, { w: fr >= 0 ? A[0] : st ? it.v : it.w, r: r, id: fr >= 0 ? "free" : it.id, st: st, fr: fr }); };
    item();
  }
  function open4g75(cb) {
    world('<g pointer-events="none">' + bch75() + "</g>" + lay59(["cp", "hp", "ac", "fz"]) + '<g pointer-events="none">' + R30(-6, 186, 612, 150, 0, "#8FCB74", "#4C9A3A", 5) + "</g>" + lay59(["fx", "st"])); in28("st", bar69(9)); in28("cp", gAt(52, 176, 0.72, cap74("wave"))); in28("ac", gAt(300, 158, 0.9, fig75("penguin", "happy"))); in28("fx", [["dog", 110], ["rabbit", 240], ["monkey", 370], ["bird", 500]].map(function (q) { return gAt(q[1], 318, 0.95, fig75(q[0], q[0] === "bird" || q[0] === "dog" ? "stand" : "clap")); }).join("")); SFX.drm71(); SFX.cheer();
    // a sample of the two places: a friend and an action
    opn60("i4", 3, [[3600, function () { in28("fx", R30(140, 200, 140, 118, 16, "#fff", PR64.item[0], 7) + R30(320, 200, 140, 118, 16, "#fff", PR64.act[0], 7) + '<g class="hop69">' + tt9("?", 210, 276, 60, PR64.item[2], 800) + '</g><g class="hop69" style="animation-delay:-.3s">' + tt9("?", 390, 276, 60, PR64.act[2], 800) + "</g>"); SFX.pop39(); }]], cb);
  }
