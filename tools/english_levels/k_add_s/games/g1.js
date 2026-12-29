  /* ================= game 1: Tickle the Tail! Only the tails look out of the hay; who is tickled runs out ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g77(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, hold = -1, way = 0, lx = 0, ly = 0;
    world('<g pointer-events="none">' + frm76("", { t: "day", bx: 210, bk: 0.8 }) + "</g>" + lay59(["hen", "hf", "ha", "lt", "a0", "a1", "a2", "bk", "ck", "fx"]) + [0, 1, 2].map(function (i) { return '<g id="t' + i + '" class="tapc" style="touch-action:none;cursor:grab">' + hitAt(XF75[i], 256, 190, 148) + "</g>"; }).join("") + lay59(["st", "sf"])); in28("st", bar69(r)); hom77(0); in28("ha", hil77(HT77[r]));
    function put(i) { in28("a" + i, bum77(it.A[i], "b" + i)); mv73("a" + i, XF75[i], 316, 1); }
    function wig(i, n) { for (var j = 0; j < 3; j++) { var e = $("b" + i + j); if (e) e.setAttribute("transform", n ? "rotate(" + (9 * Math.sin(n + j)).toFixed(1) + " -6 -30)" : ""); } }
    function item(old) { it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); ["fx", "bk", "lt"].forEach(function (k) { in28(k, ""); }); it.A.forEach(function (w, i) { put(i); }); if (old) SFX.pop39(); ask(); }
    function ask() { S.busy = false; ask69(my, S, "q1_" + it.id); }
    [0, 1, 2].forEach(function (i) {
      drag60("t" + i, function (x, y) { if (!can28(my, S) || hold >= 0) return false; hold = i; way = 0; lx = x; ly = y; SFX.rub55(); wig(i, 1); }, function (x, y) { if (hold !== i || !can28(my, S)) return; var d = Math.abs(x - lx) + Math.abs(y - ly); if (d < 7) return; way += d; lx = x; ly = y; SFX.rub55(); wig(i, way / 9); if (way > 170) { hold = -1; pick(i); } }, function (x, y, no) { if (hold !== i) return; hold = -1; wig(i, 0); if (no || !can28(my, S)) return; pick(i); });
    });
    // somebody giggles in the hay, then they come
    function pick(i) { S.busy = true; hush(); note(""); in28("lt", ""); SFX.gig55(); in28("fx", tt9("Ha ha!", XF75[i], 196, 30, "#8E2415", 800)); run37(T(650), function (u) { wig(i, 1 + u * 34); }, function () { in28("fx", ""); it.A[i] === it.w ? right(i) : wrong(i); }); }
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], k = kg77(w), many = m77(w); SFX.poof(); in28("a" + i, grp77(w, "run")); snd77(w);
      run37(T(420), function (u) { mv73("a" + i, XF75[i] - 6, 322 - 40 * Math.sin(u * 3.14), k * mix47(0.7, 1, u)); }, function () {
        // one: hay on its head, and it sneezes it off; more than one: they stretch, and hop
        in28("a" + i, grp77(w, "stand")); if (!many) in28("bk", '<g id="hd"><path d="M-26 6 Q-20 -18 4 -18 Q28 -16 28 6Z" fill="#F6CE62"' + s19("#A8741E", 4) + "/></g>"); var hx = XF75[i] - 6 + (b77(w) === "dog" ? 40 : 36) * k, hy = 322 - (HGT76[b77(w)] - 2) * k; if (!many) pos40("hd", hx, hy, 1);
        later(function () {
          if (many) { SFX.yawn34(); return run37(T(800), function (u) { mv73("a" + i, XF75[i] - 6, 322 - 16 * Math.abs(Math.sin(u * 9.4)), k); }, tell); }
          SFX.achoo(); run37(T(620), function (u) { mv73("a" + i, XF75[i] - 6 + 8 * Math.sin(u * 30) * (1 - u), 322, k); pos40("hd", hx + 50 * u, hy - 120 * u + 200 * u * u, 1); }, function () { in28("bk", ""); tell(); });
        }, T(300));
      });
      function tell() { both77(it, i, XF75, function () { SFX.whoosh(); in28("a" + i, grp77(w, "run")); run37(T(420), function (u) { mv73("a" + i, XF75[i], 322 - 46 * Math.sin(u * 3.14), k * mix47(1, 0.7, u)); }, function () { put(i); ask(); }); }); }
    }
    function right(i) {
      var w = it.w, k = kg77(w) * 1.05, n = wait60(3, next), b = b77(w), sp = m77(w) ? 112 : 0; mark(!miss, rcq55(it, "ps-")); yes77(w); SFX.poof(); snd77(w);
      // a whole train of them, or just one; it goes by in front of the hay
      function tr(v) { return m77(w) ? [2, 1, 0].map(function (j) { return gAt((j - 1) * sp, 0, 1, ani76(b, v, { off: j * 0.13 })); }).join("") : ani76(b, v); }
      in28("a" + i, ""); in28("bk", tr("run")); say("a1_" + it.id, n);
      run37(T(1000), function (u) { mv73("bk", mix47(XF75[i] - 60 - sp, 290, es39(u)), 316 - (u < 0.3 ? 60 * Math.sin(u / 0.3 * 3.14) : 0), k); }, function () {
        in28("bk", tr("sing")); in28("fx", tag77(w, 300, 196, 1.05)); snd77(w); confetti(16); fst69(r, 300, 170, n);
        later(function () { in28("bk", tr("run")); in28("fx", ""); run37(T(1100), function (u) { mv73("bk", mix47(290, 760 + sp, u), 316, k); }, function () { in28("bk", ""); [0, 1, 2].forEach(function (q) { in28("a" + q, ""); }); SFX.whoosh(); run37(T(500), function (u) { in28("ha", hil77(mix47(HT77[r], HT77[r + 1], es39(u)))); }, n); }); }, T(1500));
      });
    }
    function next() { later(function () { r++; r < R1.length ? item(1) : last(); }, T(250)); }
    function last() { S.busy = S.over = true; in28("ck", '<g class="hop69">' + ani76("chick", "sing") + "</g>"); SFX.pip77(); run37(T(500), function (u) { mv73("ck", 214, mix47(260, 190, es39(u)), 1.5); }); SFX.fanfare(); confetti(36); say("fin1", function () { run77(214, 190, 1.5, 1, function () { later(done, T(300)); }); }); }
    pnl69("听一听，在它的尾巴上挠一挠！（点一点也行）", my, S, function () { ask69(my, S, "q1_" + it.id); });
    window.__a = function () { return hk73(S, my, XF75, [256, 256, 256], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open1g77(cb) {
    world('<g pointer-events="none">' + frm76("", { t: "day", bx: 210, bk: 0.8 }) + "</g>" + lay59(["hen", "hf", "ck", "ha", "a0", "a1", "a2", "st"])); in28("st", bar69(0)); hom77(0); in28("ha", hil77(HT77[0])); SFX.pip77(); in28("ck", ani76("chick", "run"));
    run37(T(1700), function (u) { mv73("ck", mix47(HX77 - 40, 392, u), mix47(206, 196, u) - 12 * Math.abs(Math.sin(u * 16)), 0.95, 0, 1); }, function () { SFX.whoosh(); in28("ck", ""); });
    opn60("i1", 0, [[3600, function () { SFX.pop39(); R1[0].A.forEach(function (w, i) { in28("a" + i, '<g class="sng12">' + bum77(w, "b" + i) + "</g>"); mv73("a" + i, XF75[i], 316, 1); }); }], [5600, function () { SFX.zzp64 && SFX.zzp64(); }]], cb);
  }
