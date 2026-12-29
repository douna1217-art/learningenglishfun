  /* ================= game 3: What Do We Ask? Two bubbles look the same and say their question; the child picks the one that fits ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g81(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true, tk: 0 }, it, miss = false, X = XB81, Y = YB81;
    world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["ki", "pa", "b0", "b1", "fx"]) + hits69(2) + lay59(["st", "sf"])); in28("st", bar69(6 + r)); [0, 1].forEach(function (i) { in28("t" + i, hitAt(X[i], Y + 4, 200, 160)); ends37("t", i, tap); });
    function bub(i, on, k) { in28("b" + i, bub81(i, on, k)); mv73("b" + i, X[i], Y, 1); }
    function kim(v) { in28("ki", gAt(it.id === "leo" ? 300 : 256, 322, it.id === "leo" ? 0.98 : 1.16, per80("kim", v || "stand", { bare: 1 }))); }
    function room(o) { in28("bg", rom81(o || { h: it.id === "leo" ? tuf81() : "" })); }
    function par(rot) { in28("pa", it.id === "leo" ? "" : '<g transform="translate(352 326) rotate(' + (rot || 0).toFixed(1) + ') scale(1.06)">' + tng80("parcel", { c: r ? "#7CC48A" : "#B28BE0" }) + "</g>"); }
    function item(old) {
      it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("fx", ""); room(); kim(); par(); bub(0); bub(1);
      if (old && R3[r - 1].A[0] !== it.A[0]) { SFX.whoosh(); in28("b0", bub81(1)); in28("b1", bub81(0)); run37(T(650), function (u) { var v = es39(u), y = 34 * Math.sin(u * 3.14); mv73("b0", mix47(X[1], X[0], v), Y - y, 1); mv73("b1", mix47(X[0], X[1], v), Y + y, 1); }, function () { bub(0); bub(1); ask(); }); } else ask();
    }
    // the task, then both bubbles say their question and light up; again after a while
    function ask() {
      var t = ++S.tk, c = 0, ok = function () { return my === run && S.tk === t && !S.busy; }; S.busy = false; S.k = it.id === "leo" ? "k3" : "q3";
      function two(j, cb) { if (!ok()) return; if (j > 1) return cb(); bub(j, 1); say("b_" + it.A[j], function () { if (!ok()) return; bub(j); later(function () { if (ok()) two(j + 1, cb); }, T(260)); }); }
      function idle() { later(function () { if (ok() && !paused && ++c < 3) say(S.k, function () { two(0, idle); }); }, T(FAST ? 90000 : 8500)); }
      if (it.id === "leo") SFX.knk81(); say(S.k, function () { if (ok()) two(0, idle); });
    }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; S.tk++; hush(); note(""); bub(0); bub(1); SFX.pop(); it.A[i] === it.w ? right(i) : wrong(i); }
    function wrong(i) {
      miss = true; no69(); var w = it.A[i]; bub(i, 1); kim("point");
      if (it.id === "leo") { say("b_" + w, function () { later(function () { SFX.knk81(); in28("bg", '<g id="sh">' + rom81({ h: tuf81() }) + "</g>"); run37(T(700), function (u) { mv73("sh", 4 * Math.sin(u * 40), 0, 1); }); say("x3_leo", function () { say("x3_what", back); }); }, T(250)); }); }
      else say("b_" + w, function () { in28("fx", '<g id="lf">' + lef81() + "</g>"); bz(1500, 0.5, 0.06, "sine", 0.1); bz(1500, 0.62, 0.06, "sine", 0.1); run37(T(1700), function (u) { mv73("lf", 556 - 60 * u + 16 * Math.sin(u * 14), mix47(236, 316, u), 1.2, 50 * Math.sin(u * 14)); }, function () { say("x3_who", back); }); });
      function back() { in28("fx", ""); room(); kim(); bub(i); ask(); }
    }
    function right(i) {
      var n = wait60(2, next); mark(!miss, rcq55(it, "ps-")); yes81(it); bub(i, 1, it.k); in28("b" + (1 - i), ""); kim("point");
      say("b_" + it.k, function () { it.id === "leo" ? leo() : burst(); });
      function burst() { SFX.pop39(); run37(T(650), function (u) { par(9 * Math.sin(u * 30) * u); }, function () {
        SFX.poof(); SFX.tada && SFX.tada(); in28("pa", ""); kim("clap"); var P = [0, 1, 2, 3, 4, 5, 6, 7, 8]; run37(T(700), function (u) { in28("fx", P.map(function (j) { var a = j * 0.7; return '<g transform="translate(' + (352 + 150 * u * Math.cos(a)).toFixed(1) + " " + (290 - 110 * u * Math.abs(Math.sin(a)) + 70 * u * u).toFixed(1) + ") rotate(" + (u * 300 + j * 40).toFixed(0) + ')"><path d="M-13 -9 L12 -12 L9 11 L-9 9Z" fill="' + ["#B28BE0", "#FFD84D", "#7CC48A"][j % 3] + '"' + s19(K19, 3) + "/></g>"; }).join("")); }, function () { in28("fx", tag81("what", it.id, 340, 304, 0.94)); });
        in28("pa", gAt(352, it.id === "kite" ? 296 : 274, 1.3, '<g class="pop69">' + tng80(it.id) + "</g>")); confetti(18); if (it.id === "drum") SFX.drm81(); else SFX.chime(); say("a3_" + it.id, n); fst69(6 + r, 300, 200, n); }); }
      function leo() { SFX.door71(); in28("ki", ""); in28("b0", ""); in28("b1", ""); in28("bg", rom81({ open: 1, who: gAt(300, 280, 1.2, per80("leo", "wave")) }) + gAt(462, 320, 1.1, per80("kim", "clap", { bare: 1 }))); in28("fx", tag81("who", "leo", 300, 306, 0.94)); confetti(24); say("a3_leo", n); fst69(6 + r, 300, 150, n); }
    }
    function next() { later(function () { r++; r < R3.length ? item(1) : last(); }, T(700)); }
    function last() { S.busy = S.over = true; ["b0", "b1", "fx", "ki", "pa"].forEach(function (k) { in28(k, ""); }); in28("bg", rom81({ open: 1 }) + gAt(230, 320, 1.2, per80("leo", "wave")) + gAt(380, 320, 1.2, per80("kim", "clap", { bare: 1 })) + gAt(92, 318, 1.16, tng80("drum")) + gAt(500, 300, 1, tng80("kite"))); SFX.fanfare(); confetti(36); say("fin3", function () { later(done, T(500)); }); }
    pnl69("听一听两个问题，该问哪一句？点一点那个气泡！", my, S, function () { S.tk++; ask(); });
    window.__c = function () { return hk73(S, my, X, [Y, Y], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open3g81(cb) {
    world('<g pointer-events="none">' + rom81({}) + gAt(256, 322, 1.16, per80("kim", "stand")) + "</g>" + lay59(["pa", "b0", "b1", "st"])); in28("st", bar69(6)); in28("pa", tng80("parcel")); SFX.roll && SFX.roll(); run37(T(1100), function (u) { mv73("pa", mix47(660, 352, es39(u)), 326, 1.06); }, function () { SFX.pop39(); });
    opn60("i3", 2, [[1500, function () { SFX.pop(); in28("b0", bub81(0)); mv73("b0", XB81[0], YB81, 1); }], [2100, function () { SFX.pop(); in28("b1", bub81(1)); mv73("b1", XB81[1], YB81, 1); }]], cb);
  }
