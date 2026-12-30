  /* ================= game 4: The Fair Wakes Up. Walrus calls the names; the switch only works at the name of the mark on the sign ================= */
  var CT4 = 3000;
  // the music of the rides: carousel (waltz), Ferris wheel (soft bells), swing boat (up and down)
  SFX.rid115 = function (k) { var M = { ".": [[523, 659, 659, 494, 587, 587, 523, 659, 659, 392, 494, 494], 0.17], "?": [[523, 784, 659, 1047, 784, 659, 587, 880, 698, 1047, 988, 784], 0.2], "!": [[392, 523, 659, 784, 1047, 784, 659, 523, 440, 587, 698, 880], 0.15] }[k]; M[0].forEach(function (f, i) { bz(f, i * M[1], 0.22, "triangle", 0.2); if (i % 3 === 0) bz(f / 4, i * M[1], 0.24, "sine", 0.3); }); };
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g115(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, ls = -1, g0 = 0, nw = -1, on = 0, cyc = 0;
    world('<g pointer-events="none">' + nig115() + lay59(["rd", "sw", "wa"]) + "</g>" + hits69(2) + lay59(["fx", "st", "sf"])); [0, 1].forEach(function (i) { ends37("t", i, tap); });
    function wal(v) { in28("wa", gAt(498, 312, 1.08, wal114(v || "stand", v === "call" ? { t: 0.8 } : {}))); }
    function pic(a, c) { in28("rd", gAt(it.k === "?" ? 126 : 128, 296, 1.14, rid115(it.k, a))); in28("sw", gAt(328, 306, 1.05, swi115(it.k, a, c))); }
    function item() { it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / 3"); note(""); in28("st", bar69(9 + r)); in28("fx", ""); pic(0); wal(); in28("t0", hitAt(328, 190, 158, 250)); in28("t1", hitAt(124, 190, 246, 250)); SFX.swi112(); later(ask, T(600)); }
    // the names again and again; a tap counts for the last name until half a second into the next one
    function ask() { S.busy = false; on = 0; nw = -1; cyc++; var me = cyc; ask106(my, S, [function (nx) { on = 0; nw = -1; wal(); say("q4", nx); }, function () { if (cyc !== me) return; S.tk++; ls = -1; g0 = -1; on = 1; }]); }
    lop55(function (g) {
      if (!on || S.busy || S.over) return; if (g0 < 0) g0 = g; var t = g - g0, i = Math.floor(t / CT4); nw = t < CT4 + 500 ? 0 : Math.floor((t - 500) / CT4); S.k9 = it.C[nw % 3];
      if (i !== ls) { ls = i; if (i > 11) return ask(); wal("call"); say("c_" + KY115[it.C[i % 3]], function () { if (!S.busy && on) wal(); }); }
    });
    function tap() {
      if (!can28(my, S)) return; if (!on || nw < 0) { SFX.boi55(); return; } S.busy = true; on = 0; cyc++; S.tk++; hush(); note(""); SFX.tap97(); var k = it.C[nw % 3], ok = k === it.k;
      if (ok) { mark(!miss, rcq55(it, "ki-")); yes112(it); in28("sw", gAt(328, 306, 1.05, swi115(it.k, 1, C114[it.k]))); SFX.lit112(); later(right, T(450)); return; }
      miss = true; it = Object.assign({}, it, { C: it.C.slice(1).concat(it.C[0]) }); no112("Not this name! 不是这个名字，再听一听！"); in28("sw", gAt(328, 306, 1.05, swi115(it.k, 1).replace(/class="glo97"/, 'style="display:none"').replace("#FFF6C9", "#D3D9E8"))); SFX.crk115(); in28("fx", spk115(328, 236) + spk115(130, 250)); wal("laugh"); $("rd").setAttribute("class", "wig106");
      later(function () { in28("fx", ""); $("rd").setAttribute("class", ""); pic(0); SFX.swi112(); wal(); say("n4_" + KY115[it.k], ask); }, T(1100));
    }
    function right() { pic(1, C114[it.k]); wal("clap"); confetti(30); SFX.cho102(); SFX.rid115(it.k); later(function () { SFX.rid115(it.k); }, T(2400)); later(function () { say("ho", function () { later(function () { fst69(9 + r, 300, 150, function () { later(function () { r++; r < R4.length ? item() : last(); }, T(600)); }); }, T(900)); }); }, T(500)); }
    function last() { S.busy = S.over = true; confetti(50); SFX.fanfare(); in28("t0", ""); in28("t1", ""); in28("sw", ""); in28("wa", ""); in28("rd", allf115(3)); say("fin4", function () { later(function () { fre115(done); }, T(900)); }); }
    pnl106("听海象喊名字！喊对牌子上标点的名字时，马上拉开关！", my, S);
    window.__d = function () { return hk73(S, my, [328, 124], [190, 190], it ? it.C : [], { w: it && it.k, r: r, id: it && it.id, now: on && nw >= 0 ? S.k9 : "", on: on }); };
    item();
  }
  function open4g115(cb) { world('<g pointer-events="none">' + '<g id="ow">' + allf115(0) + "</g>" + gAt(214, 322, 0.8, who112("me", "wave", {})) + "</g>" + lay59(["st"])); in28("st", bar69(9)); opn60("i4", 3, [], cb); }
