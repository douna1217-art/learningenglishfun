  /* ================= game 2: Dress the Scarecrow. What is picked really goes on the scarecrow ================= */
  function bg2g77() { return frm76("", { t: "morning", bx: 96, bk: 0.78 }); }
  function mat77(x) { return '<ellipse cx="' + x + '" cy="312" rx="92" ry="15" fill="#8FCB74"' + s19("#4C9A3A", 4) + "/>"; }
  var SC77 = [300, 90, 0.72];
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g77(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, hold = -1, sx = 0, sy = 0, ON = {};
    world('<g pointer-events="none">' + bg2g77() + "</g>" + lay59(["hen", "hf", "sc", "mt", "lt", "a0", "a1", "a2", "ov", "ck", "fx"]) + [0, 1, 2].map(function (i) { return '<g id="t' + i + '" class="tapc" style="touch-action:none;cursor:grab">' + hitAt(XF75[i], 256, 190, 148) + "</g>"; }).join("") + lay59(["st", "sf"])); in28("st", bar69(3 + r)); hom77(1); in28("mt", XF75.map(mat77).join("")); mv73("ov", SC77[0], SC77[1], SC77[2]);
    ON = { nose: r > 0, coat: r > 1 };
    function scr(o) { in28("sc", scr77(Object.assign({}, ON, o || {}))); mv73("sc", SC77[0], SC77[1], SC77[2]); }
    function put(i) { in28("a" + i, grp77(it.A[i])); mv73("a" + i, XF75[i], 312, kg77(it.A[i])); }
    function item(old) { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); ["fx", "lt", "ov"].forEach(function (k) { in28(k, ""); }); scr(); it.A.forEach(function (w, i) { put(i); }); if (old) SFX.pop39(); ask(); }
    function ask() { S.busy = false; ask69(my, S, "q2_" + it.id); }
    [0, 1, 2].forEach(function (i) {
      drag60("t" + i, function (x, y) { if (!can28(my, S) || hold >= 0) return false; hold = i; sx = x; sy = y; }, function (x, y) { if (hold !== i || !can28(my, S)) return; mv73("a" + i, XF75[i] + x - sx, 312 + y - sy, kg77(it.A[i]) * 1.04); }, function (x, y, no) { if (hold !== i) return; hold = -1; if (!can28(my, S)) return; var d = Math.abs(x - sx) + Math.abs(y - sy); if (no || d > 14 && y > 214) return put(i); pick(i, d > 14 ? [XF75[i] + x - sx, 312 + y - sy] : [XF75[i], 312]); });
    });
    function pick(i, p) { S.busy = true; hush(); note(""); in28("lt", ""); SFX.pop(); var w = it.A[i], b = b77(w), ok = w === it.w, k = kg77(w), to = b === "carrot" && it.w !== "hats" ? [300, 122] : b === "hat" && it.w === "hats" || b === "carrot" ? [300, 90] : [b === "hat" ? 226 : 300, b === "hat" ? 152 : 176]; run37(T(520), function (u) { var q = arcp(p, to, es39(u), 24); mv73("a" + i, q[0], q[1], k * mix47(1, 0.72, u)); }, function () { in28("a" + i, ""); ok ? right(i) : wrong(i); }); }
    // it really wears the wrong thing; then it sneezes, giggles or shakes it off
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], k = kg77(w); SFX.boi55();
      function off(h, x, y, kk, snz) { // h flies off
        in28("ov", '<g id="ov1">' + h + "</g>"); pos40("ov1", x, y, kk); scr({ eyes: snz ? "shut" : "down", mouth: "o" });
        later(function () { SFX.gig55(); run37(T(650), function (u) { mv73("sc", 300 + 5 * Math.sin(u * 32), SC77[1], SC77[2], 3 * Math.sin(u * 26)); pos40("ov1", x + 4 * Math.sin(u * 30), y, kk); }, function () { snz ? SFX.achoo() : SFX.boi55(); scr({ eyes: snz ? "shut" : "", mouth: "o" }); run37(T(620), function (u) { pos40("ov1", mix47(x, (XF75[i] - 300) / SC77[2], u), mix47(y, 306, u * u) - 120 * u * (1 - u), mix47(kk, k / SC77[2], u)); }, function () { in28("ov", ""); scr(); put(i); both77(it, i, XF75, ask); }); }); }, T(450));
      }
      var b = b77(w), many = m77(w);
      if (it.w === "carrot") return b === "carrot" ? off([-24, 0, 24].map(function (x, j) { return '<g transform="translate(' + x + " " + (52 - j % 2 * 6) + ") rotate(" + x * 0.5 + ')">' + thg76("carrot") + "</g>"; }).join(""), 0, 0, 1, 1) : off(gAt(0, 80, 0.9, thg76("flower")), 0, 0, 1, 1);
      if (it.w === "flower") return b === "flower" ? off([-30, 2, 32].map(function (x, j) { return gAt(x, 56 - j % 2 * 8, 0.9, thg76("flower")); }).join(""), 0, 92, 1, 0) : off(thg76("hat"), -100, 86, 1, 0);
      // one hat falls over the eyes; carrots stand on the head like hair
      return many ? off([-22, 0, 22].map(function (x) { return '<g transform="translate(' + x + " " + (-4 - (x ? 0 : 6)) + ") rotate(" + x * 0.9 + ')">' + thg76("carrot") + "</g>"; }).join(""), 0, 0, 1, 0) : off('<g transform="scale(1.900 1.500)">' + thg76("hat") + "</g>", 0, 34, 1, 0);
    }
    function right(i) {
      var w = it.w, n = wait60(3, next); mark(!miss, rcq55(it, "ps-")); yes77(w); SFX.chime(); say("a2_" + it.id, n);
      if (w === "hats") { [1, 2, 3].forEach(function (h) { later(function () { SFX.pop39(); scr({ hats: h, eyes: "up", mouth: "o" }); }, T(h * 170)); }); later(function () { SFX.boi55(); run37(T(1100), function (u) { scr({ hats: 3, eyes: "up", wob: 13 * Math.sin(u * 15) * (1 - u) }); }, n); }, T(650)); }
      else { ON[w === "carrot" ? "nose" : "coat"] = true; scr({ eyes: "down" }); if (w === "carrot") SFX.sqz33(); run37(T(1100), function (u) { mv73("sc", 300, SC77[1] - 10 * Math.abs(Math.sin(u * 9.4)), SC77[2], 4 * Math.sin(u * 12)); }, function () { scr(); n(); }); }
      in28("fx", tag77(w, 440, 76, 0.95) + shn69(262, 116) + shn69(346, 110)); confetti(18); fst69(3 + r, 300, 120, n);
    }
    function next() { later(function () { r++; r < R2.length ? item(1) : last(); }, T(500)); }
    function last() { S.busy = S.over = true; in28("fx", ""); [0, 1, 2].forEach(function (i) { in28("a" + i, ""); }); in28("mt", ""); SFX.pip77(); say("fin2", function () { scr({ hats: 3, eyes: "up" }); run77(300, 62, 0.95, 2, function () { later(done, T(300)); }); }); later(function () { SFX.pip77(); run37(T(700), function (u) { scr({ hats: 3, eyes: "up", mouth: u > 0.5 ? "o" : "", lift: 1 + 27 * es39(u) }); }, function () { SFX.fanfare(); confetti(36); }); }, T(1500)); }
    pnl69("听一听稻草人想要什么，点一点它！（拖过去也行）", my, S, function () { ask69(my, S, "q2_" + it.id); });
    window.__b = function () { return hk73(S, my, XF75, [256, 256, 256], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open2g77(cb) {
    world('<g pointer-events="none">' + bg2g77() + "</g>" + lay59(["hen", "hf", "sc", "mt", "ck", "a0", "a1", "a2", "st"])); in28("st", bar69(3)); hom77(1); in28("mt", mat77(300)); in28("a0", grp77("hats")); mv73("a0", 300, 312, 1.2); in28("sc", scr77({})); mv73("sc", 300, SC77[1], SC77[2]); in28("ck", ani76("chick", "run"));
    // the chick runs in and hides under the hat in the middle
    run37(T(1500), function (u) { mv73("ck", mix47(620, 316, u), 316 - 8 * Math.abs(Math.sin(u * 16)), 1.1, 0, 1); }, function () { SFX.whoosh(); in28("ck", ""); run37(T(500), function (u) { mv73("a0", 300, 312 - 12 * Math.sin(u * 3.14), 1.2); }); });
    opn60("i2", 1, [[600, function () { SFX.pip77(); }], [2500, function () { SFX.chime(); in28("sc", scr77({ mouth: "o" })); run37(T(1600), function (u) { mv73("sc", 300, SC77[1] - 6 * Math.abs(Math.sin(u * 9.4)), SC77[2], 4 * Math.sin(u * 12)); }, function () { in28("sc", scr77({})); }); }]], cb);
  }
