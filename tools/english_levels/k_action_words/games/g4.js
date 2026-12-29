  /* ================= game 4: Monkey Show. The group that is tapped shows the action, the monkey does it, then everybody ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g73(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, st = 0, A = [], P = [], C = "hvt";
    world('<g pointer-events="none">' + stg73() + crt73(1) + "</g>" + lay59(["dr", "sl", "mk", "b0", "b1", "b2", "b3", "fx"]) + hits69(4) + lay59(["st", "sf"])); in28("st", bar69(9 + r)); GX73.forEach(function (x, i) { in28("t" + i, hitAt(x, 256, 149, 148)); ends37("t", i, tap); }); in28("dr", gAt(490, 184, 0.9, drm73(0)));
    function mk(v) { in28("mk", act73(v, C, { wall: 104 })); mv73("mk", 300, 184, st ? 0.53 : 0.98); }
    function grp(i, v, h) { in28("b" + i, '<g class="' + (h ? "hop69" : "") + '">' + gAt(GX73[i], 320, 1, two73(v, GR73[i], 0.66, 33)) + "</g>"); }
    function all(v) { [0, 1, 2, 3].forEach(function (i) { grp(i, v); }); }
    function item() { it = R4[r]; miss = false; A = it.A.slice(); title(GAMES[3], (r + 1) + " / " + R4.length); note(""); in28("fx", ""); in28("sl", ""); mk("stand"); A.forEach(function (v, i) { grp(i, v); }); ask(); }
    function ask() { S.busy = false; ask69(my, S, "q4_" + it.id); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.pop(); var w = A[i]; if (st) return free(i, w); grp(i, w, 1); later(function () { mk(w); snd73(w); later(function () { w === it.id ? right(i, w) : wrong(i, w); }, T(700)); }, T(250)); }
    function right(i, w) { var n = wait60(2, next); mark(!miss, rcq55(it, "ms-")); all(w); snd73(w); yes73(w); confetti(24); SFX.cheer(); in28("fx", tag69(w, 116, 70, 0.95)); say("a4_" + w, n); later(function () { fst69(9 + r, GX73[i], 250, n); }, T(900)); }
    function next() { later(function () { r++; r < R4.length ? item() : choose(); }, T(600)); }
    // the monkey copies the wrong group, and the drummer stumbles
    function wrong(i, w) { miss = true; no69(); in28("dr", gAt(490, 184, 0.9, drm73(1))); SFX.drm71(); SFX.wrg69(); later(function () { say("x_" + w, function () { in28("dr", gAt(490, 184, 0.9, drm73(0))); mk("stand"); grp(i, w); ask(); }); }, T(500)); }
    // the child's own dance: four taps, no pick is wrong, everything may come again
    function choose() { st = 2; P = []; A = ["clap", "kick", "dance", "jump"]; title(GAMES[3], "🎁"); in28("fx", ""); note(""); var e = panel.querySelector(".task"); if (e) e.innerHTML = "<b>🎁 You choose!</b><small>这次你来编舞！点四下，同一个动作可以点好几次！</small>"; in28("sl", slt73(P, C)); mk("stand"); A.forEach(function (v, i) { grp(i, v); }); S.busy = false; ask69(my, S, "free"); }
    function free(i, w) { P.push(w); S.tk = (S.tk || 0) + 1; say("n_" + w); snd73(w); mk(w); grp(i, w, 1); in28("sl", slt73(P, C)); if (P.length === 4) { my17.ord = P.slice(); return later(perf, T(1000)); } later(function () { grp(i, w); S.busy = false; later(function () { if (!S.busy && !S.over && P.length < 4) ask69(my, S, "more"); }, T(900)); }, T(450)); }
    // the dance is done twice, everybody copies the monkey
    function perf() { S.over = true; in28("fx", ""); [0, 1, 2, 3].forEach(function (i) { in28("t" + i, ""); }); var n = 0; function step() { if (n === 8) return last(); var v = P[n % 4]; mk(v); all(v); snd73(v); in28("sl", slt73(P, C, n % 4)); n++; later(step, T(n % 4 === 0 ? 1000 : 850)); } say("go", step); }
    function last() { confetti(40); SFX.fanfare(); mk("wave"); all("clap"); say("fin4", function () { later(function () { end73(done); }, T(400)); }); }
    pnl69("听一听小猴要学哪个动作，点一点正在做的那一组！", my, S, function () { ask69(my, S, S.k); });
    window.__d = function () { return hk73(S, my, GX73, [262, 262, 262, 262], A, { w: st ? A[0] : it.id, r: r, id: st ? "free" : it.id, st: st, L: P.slice() }); };
    item();
  }
  function open4g73(cb) {
    world('<g pointer-events="none">' + stg73() + "</g>" + lay59(["dr", "mk", "cu", "b0", "st"])); in28("st", bar69(9)); in28("cu", crt73(0)); in28("b0", [0, 1, 2, 3].map(function (i) { return gAt(GX73[i], 320, 1, two73(i % 2 ? "stand" : "clap", GR73[i], 0.66, 33)); }).join("")); in28("mk", act73("wave", "hvt")); mv73("mk", 300, 184, 0.98); in28("dr", gAt(490, 184, 0.9, drm73(0)));
    opn60("i4", 3, [[200, function () { SFX.drm71(); run37(T(1100), function (v) { in28("cu", crt73(es39(v))); }, function () { SFX.cheer(); }); }], [2900, function () { in28("b0", gAt(GX73[0], 320, 1, two73("clap", GR73[0], 0.66, 33)) + gAt(GX73[1], 320, 1, two73("run", GR73[1], 0.66, 33)) + gAt(GX73[2], 320, 1, two73("stand", GR73[2], 0.66, 33)) + gAt(GX73[3], 320, 1, two73("stand", GR73[3], 0.66, 33))); in28("mk", act73("point", "hvt")); }]], cb);
  }
