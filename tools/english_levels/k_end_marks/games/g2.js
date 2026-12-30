  /* ================= game 2: Shadow Signs. One tap: Frog makes the dot, the thing of a friend comes in from above; the boat sees the sign ================= */
  var X2 = [92, 300, 494], TH2 = { monkey: umb115, penguin: pad115 }, MK2 = { frog: ".", monkey: "?", penguin: "!" };
  function hnd115(w) { return w === "monkey" ? [36, -104] : [42, -76]; }  // the raised hand
  function frd115(w, x, st) { // st 0 the thing in the hand, 1 the string in the hand
    var h = hnd115(w), a = w === "monkey" ? act72("wave", "monkey", { still: 1 }) : who115("penguin", "point", { still: 1 }); return gAt(x, 256, 1, a + (st ? "" : gAt(h[0], h[1] - 4, 0.62, TH2[w]())));
  }
  function str115(w, x, y) { var h = hnd115(w), X = x + h[0], e = x < 300 ? 168 : 432, d = "M" + X + " " + (256 + h[1]) + " L" + e + " 34 L300 34 V" + y; return '<path d="' + d + '" fill="none"' + s19(K19, 5) + '/><circle cx="' + X + '" cy="' + (256 + h[1]) + '" r="7" fill="' + (w === "monkey" ? "#E9B98A" : "#3E4E78") + '"' + s19(K19, 3) + "/>"; }
  function sha115(w, y, c, dot) { return '<svg x="186" y="48" width="228" height="156" viewBox="186 48 228 156">' + (w === "frog" || y == null ? "" : '<path d="M300 30 V' + (y + 4) + '"' + s19(SH115, 4) + "/>" + gAt(300, y, 0.86, TH2[w](c || SH115))) + (dot ? dot115(c) : "") + "</svg>"; }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g115(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, bx = 556;
    world('<g pointer-events="none">' + bea115() + gAt(564, 158, 0.5, wal114("stand", { still: 1 })) + lay59(["sl", "f0", "f1", "f2", "sg", "th", "bo"]) + "</g>" + hits69(3) + lay59(["fx", "st", "sf"])); in28("st", bar69(3 + r)); [0, 1, 2].forEach(function (i) { ends37("t", i, function () { tap(i); }); });
    function boat(v) { in28("bo", '<g id="bt">' + boa115(it.F, { v: v }) + "</g>"); mv73("bt", bx, 304, 0.8, 0, 1); }
    function item() {
      it = R2[r]; miss = false; bx = 640; title(GAMES[1], (r + 1) + " / 3"); note(""); reset(); boat(); [0, 1, 2].forEach(function (i) { in28("t" + i, i === 1 ? hitAt(300, 160, 214, 236) : hitAt(X2[i], 170, 172, 200)); });
      SFX.wav96(); run106(T(900), function (u) { bx = mix47(700, 560, es39(u)); mv73("bt", bx, 304, 0.8, 0, 1); }, ask);
    }
    function reset() { in28("sl", sil115({ g: 1 })); in28("sg", ""); in28("th", ""); it.A.forEach(function (w, i) { in28("f" + i, w === "frog" ? gAt(300, 256, 0.62, fig99("frog", "stand", { still: 1 })) : frd115(w, X2[i], 0)); }); }
    function ask() { S.busy = false; ask106(my, S, [sy106("q2_" + KY115[it.k])]); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap97(); var w = it.A[i], k = MK2[w], ok = k === it.k, h; if (ok) { mark(!miss, rcq55(it, "ki-")); note('<span class="ok">✓</span> 💡'); } else { miss = true; no112("Look at the shadow! 看一看影子，再试一次！"); }
      // Frog hops behind the sail and curls up; the thing goes up over the beam and comes down on its string
      in28("f1", ""); in28("th", '<g id="fh">' + gAt(0, 0, 0.62, fig99("frog", "stand", { still: 1 })) + "</g>"); SFX.hop57();
      if (w !== "frog") { in28("f" + i, frd115(w, X2[i], 1)); h = hnd115(w); in28("fx", '<g id="fg">' + TH2[w]() + "</g>"); }
      run106(T(620), function (u) { mv73("fh", 300, 256 - 70 * Math.sin(u * 1.57), 1 - 0.55 * u); if (h) { var q = arcp([X2[i] + h[0], 252 + h[1]], [300, -120], u, 10); mv73("fg", q[0], q[1], mix47(0.62, 0.86, u)); } }, function () {
        in28("th", ""); in28("fx", ""); SFX.per114(); in28("sl", sil115({ g: 1, h: sha115(w, null, 0, 1) })); if (h) { SFX.crk111(); run106(T(900), function (u) { var y = mix47(-70, 60, es39(u)); in28("sl", sil115({ g: 1, h: sha115(w, y, 0, 1) })); in28("sg", str115(w, X2[i], 44)); }, function () { shown(w, k, ok); }); } else later(function () { shown(w, k, ok); }, T(500));
      });
    }
    function shown(w, k, ok) {
      SFS114[k](); if (ok) { in28("sl", sil115({ g: 1, h: sha115(w, 60, C114[k], 1) })); return later(right, T(700)); }
      SFX.boi66(); var n = wait60(2, function () { reset(); boat(); ask(); }), x0 = bx; say("n2_" + KY115[k], n); run106(T(2600), function (u) { var a = u * 12.57, c = Math.cos(a); mv73("bt", x0 - 50 + 50 * Math.cos(a), 300 + 12 * Math.sin(a), 0.8, 5 * Math.sin(u * 40), Math.sin(a) >= 0); }, function () { mv73("bt", x0, 304, 0.8, 0, 1); n(); });
    }
    function right() {
      SFX.hrn115(); boat("wave"); confetti(16); run106(T(1700), function (u) { mv73("bt", mix47(bx, 300, es39(u)), 304 - 2 * Math.sin(u * 20), mix47(0.8, 0.9, u), 0, 1); }, function () {
        in28("fx", '<g class="pop69">' + bbl111(474, 92, 74, 60, 544, 104, txt80("?", 0, 0, 1, "#fff") + '<path d="M-14 -4 h0.1 M0 -4 h0.1 M14 -4 h0.1"' + s19(K19, 8) + "/>") + "</g>");
        say("w2", function () { later(function () { in28("fx", ""); yes112(it); SFX.cho102(); confetti(30); say("a_" + KY115[it.k], function () { later(function () { fst69(3 + r, 300, 130, function () { later(function () { r++; r < R2.length ? item() : last(); }, T(400)); }); }, T(500)); }); }, T(1500)); });
      });
    }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); later(done, T(1200)); }
    pnl106("用影子做出听到的标点！点一点能帮忙的朋友。只要一个圆点，就点青蛙！", my, S);
    window.__b = function () { return hk73(S, my, X2, [180, 226, 180], it ? it.A.map(function (w) { return MK2[w]; }) : [], { w: it && it.k, r: r, id: it && it.id }); };
    item();
  }
  function open2g115(cb) {
    world('<g pointer-events="none">' + bea115() + lay59(["sl"]) + gAt(300, 256, 0.62, fig99("frog", "wave", {})) + frd115("penguin", 92, 0) + frd115("monkey", 494, 0) + gAt(564, 158, 0.5, wal114("stand", { still: 1 })) + '<g id="o1"></g><g id="o2"></g></g>' + lay59(["st"])); in28("st", bar69(3)); in28("sl", sil115({}));
    [["elephant", "mouse"], ["duck", "rabbit"]].forEach(function (F, i) { in28("o" + (i + 1), boa115(F)); mv73("o" + (i + 1), i ? 500 : 130, 308, 0.7, 0, i); }); later(function () { if (window.__o === "i2") { SFX.lit112(); in28("sl", sil115({ g: 1 })); } }, T(1700)); opn60("i2", 1, [], cb);
  }
