  /* ================= game 1: The Pop-Up Book. Three flaps with pictures; the right one opens and the thing comes out of the book ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g83(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = XF83, Y = YF83;
    world('<g pointer-events="none">' + mor83() + bok83() + '<g id="b0"></g><g id="b1"></g><g id="b2"></g><g id="ca"></g><g id="ra"></g></g>' + lay59(["fly", "pg", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(r)); [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(X[i], 124, 184, 190)); ends37("t", i, tap); });
    function cart(n, v) { in28("ca", gAt(CX83, 322, 0.94, crt83(n))); in28("ra", rab83(v)); }
    function flap(i, u, h) { in28("b" + i, gAt(X[i], Y, 1, (u > 0 ? h || beh83(it.A[i], Math.max(0, (u - 0.5) * 2)) : "") + flp83(it.A[i], u))); }
    function has(n) { return n === 0 ? 0 : n < 3 ? 1 : 2; }
    function item(old) {
      it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); in28("fly", ""); cart(has(r));
      if (!old) { [0, 1, 2].forEach(function (i) { flap(i, 0); }); return ask(); }
      // the page is turned over
      SFX.pag38(); var sw = 0; run37(T(620), function (u) { if (!sw && u > 0.5) { sw = 1; [0, 1, 2].forEach(function (i) { flap(i, 0); }); } var k = Math.cos(u * 3.1416); in28("pg", '<path d="M300 32 L' + (300 + 290 * k).toFixed(0) + " " + (32 - 26 * Math.sin(u * 3.14)).toFixed(0) + " V" + (208 - 26 * Math.sin(u * 3.14)).toFixed(0) + ' L300 216Z" fill="#F3E4BE"' + s19("#D9B98A", 4) + "/>"); }, function () { in28("pg", ""); ask(); });
    }
    function ask() { S.busy = false; ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.pag38(); var ok = it.A[i] === it.w; run37(T(760), function (u) { flap(i, Math.min(1, u * 1.5)); if (u > 0.5) flap(i, 1, beh83(it.A[i], (u - 0.4) / 0.6)); }, function () { flap(i, 1, beh83(it.A[i], 1)); ok ? right(i) : wrong(i); }); }
    // the wrong picture does its own funny thing, then the flap closes
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], k = kin83(w); if (w === "night") SFX.snr64(); else if (w === "morning") SFX.roo83(); else if (w === "school") SFX.bel57(0.3); else if (w === "store") SFX.din66(); else { w === "balloon" ? SFX.whoosh() : SFX.boi55(); }
      // a thing hops out onto Rabbit's head, the rooster onto the pole of the cart, Duck comes out of the school; the snoring shakes the page
      var out = k === "thing" || w === "morning" || w === "school", h = k === "thing" ? thi82(w) : w === "school" ? dck62({ laugh: 1 }) : roo83(), a = [X[i], Y + 10], b = k === "thing" ? [248, w === "balloon" ? 190 : w === "shoe" ? 216 : 202] : [w === "school" ? 150 : 480, 322], K = k === "thing" ? 0.8 : 1, on = 1;
      in28("b" + i, gAt(X[i], Y, 1, '<g id="wb">' + beh83(w, 1, w !== "school") + "</g>" + flp83(w, 1))); if (w === "night") in28("b" + i, gAt(X[i], Y, 1, '<g id="wb">' + beh83(w, 1) + "</g>" + flp83(w, 1)));
      if (out) { in28("fly", '<g id="ot">' + h + "</g>"); run37(T(700), function (u) { mv73("ot", mix47(a[0], b[0], u), mix47(a[1], b[1], es39(u)) - 50 * Math.sin(u * 3.14), mix47(0.7, K, u), k === "thing" ? 360 * u : 0); }, function () { if (w === "morning") SFX.roo83(); lop55(function (g, L) { if (!on || !$("ot")) { L.on = 0; return; } mv73("ot", b[0], b[1] - (k === "thing" ? 3 : 9) * Math.abs(Math.sin(g / 260)), K, 5 * Math.sin(g / 260)); }); }); }
      else lop55(function (g, L) { if (!on || !$("wb")) { L.on = 0; return; } mv73("wb", 0, 0, 1 + 0.03 * Math.sin(g / 330)); });
      say(it.X[w], function () { on = 0; SFX.pag38(); run37(T(480), function (u) { if (out) mv73("ot", mix47(b[0], a[0], u), mix47(b[1], a[1], u) - 40 * Math.sin(u * 3.14), mix47(K, 0.3, u)); if (u > 0.4) { flap(i, 1 - (u - 0.4) / 0.6, beh83(w, 1, out && w !== "school")); } }, function () { in28("fly", ""); flap(i, 0); ask(); }); });
    }
    function right(i) {
      var n = wait60(3, next), w = it.w; mark(!miss, rcq55(it, "ps-")); yes83(it, w); in28("fx", tag83(it.k, w, X[i], 202, 0.72) + shn69(X[i] - 74, 60) + shn69(X[i] + 74, 74)); confetti(18); if (it.id === "drum") { SFX.bom57(); SFX.drm83(); } else SFX.chime(); say("a1_" + it.id, n); fst69(r, X[i], 110, n);
      if (it.id === "picnic") { cart(1, "clap"); SFX.gig55(); return later(n, T(1500)); }
      // the cake or the drum jumps out of the book onto the cart
      var h = it.id === "cake" ? cak82() : tng80("drum"), b = it.id === "cake" ? [CX83 - 28, 285] : [CX83 + 32, 285];
      later(function () { SFX.whoosh(); in28("fly", '<g id="rl">' + h + "</g>"); run37(T(1100), function (u) { var v = es39(u); mv73("rl", mix47(X[i], b[0], v), mix47(Y + 40, b[1], v) - 60 * Math.sin(v * 3.14), mix47(0.3, 0.68, v), 0); }, function () { SFX.pop39(); in28("fly", ""); cart(has(r + 1), "clap"); n(); }); }, T(500));
    }
    function next() { later(function () { r++; r < R1.length ? item(1) : last(); }, T(500)); }
    function last() { S.busy = S.over = true; in28("fx", ""); cart(2, "clap"); [0, 1, 2].forEach(function (i) { in28("b" + i, ""); }); in28("fx", gAt(120, 200, 1.15, wal83("clap", "monkey")) + gAt(300, 200, 1.5, dck62({ laugh: 1 })) + gAt(490, 200, 0.94, ber82("stand", { L: [-54, -98], R: [54, -98], face: "yum" }))); SFX.fanfare(); confetti(36); say("fin1", function () { later(done, T(500)); }); }
    pnl69("听一听，点一点书里的一幅图！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__a = function () { return hk73(S, my, X, [124, 124, 124], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  var CX83 = 380;
  function kin83(w) { return PLA82.indexOf(w) >= 0 ? "where" : TIM82.indexOf(w) >= 0 ? "when" : "thing"; }
  // Rabbit with the cart: one hand holds the pole
  function rab83(v) { return gAt(248, 326, 0.86, '<g transform="scale(-1 1)">' + per80("rabbit", v === "clap" ? "wave" : "stand", {}) + "</g>"); }
  function open1g83(cb) {
    world('<g pointer-events="none">' + mor83() + '<g id="bk">' + bok83() + "</g></g>" + lay59(["fx", "cv", "ca", "ra", "st"])); in28("st", bar69(0)); in28("ca", gAt(CX83, 322, 0.94, crt83(0))); in28("ra", rab83()); mv73("ca", 0, 0, 1);
    function cov(k) { return '<path d="M300 24 L' + (300 + 296 * k).toFixed(0) + " " + (24 + 10 * Math.abs(k)).toFixed(0) + " V" + (224 - 10 * Math.abs(k)).toFixed(0) + ' L300 214Z" fill="#D9583A"' + s19(K19, 5) + "/>"; }
    in28("cv", '<path d="M300 24 L596 34 V224 L300 214Z" fill="#D9583A"' + s19(K19, 5) + "/>" + gAt(448, 126, 1.2, cak82())); in28("bk", mor83()); run37(T(1200), function () {}, function () { in28("bk", bok83()); SFX.pag38(); run37(T(700), function (u) { var k = Math.cos(u * 3.1416); in28("cv", cov(k)); }, function () { in28("cv", ""); SFX.pop39(); in28("fx", R1[0].A.map(function (w, i) { return gAt(XF83[i], YF83, 1, flp83(w, 0)); }).join("")); }); });
    opn60("i1", 0, [], cb);
  }
