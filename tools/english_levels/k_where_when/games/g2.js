  /* ================= game 2: The Little Director. Three picture buttons run the puppet play: the paper sky turns, the train drives to a place, Frog jumps out ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g83(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = XL83, Y = YL83, F = 156;
    world('<g pointer-events="none">' + thf83('<g id="ky"></g><g id="pl"></g><g id="ac"></g><g id="tr"></g><g id="cu"></g>') + dsk83() + '<g id="b0"></g><g id="b1"></g><g id="b2"></g></g>' + lay59(["fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(3 + r)); [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(X[i], 256, 176, 148)); ends37("t", i, tap); });
    function but(i, on) { in28("b" + i, gAt(X[i], Y + (on ? 7 : 0), 1, R30(-74, -50 + (on ? 0 : 8), 148, 108 - (on ? 6 : 0), 16, on ? "#B8770A" : "#2A1A38", K19, 4) + pic82(it.A[i], 1.08, { c: on ? "#FFE14D" : "#fff" }))); }
    // who stands on the stage before the answer comes
    function actors(m, x) { x = x || 0; return it.id === "breakfast" ? gAt(250 + x, F, 0.9, ber82("stand", { face: m === "yum" ? "yum" : m || "" })) + gAt(250 + x, F + 10, 1, tbl83() + gAt(0, -42, 0.94, bow83(m === "yum"))) : it.id === "band" ? gAt(120 + x, F, 0.9, ber82("stand", { face: m || "", R: [58, -96] })) : gAt(330 + x, F + 6, 1.06, m === "shut" ? bed83() : edb83()) + (m === "shut" ? "" : gAt(200 + x, F, 0.9, ber82("stand", { pj: 1, night: 1, face: m || "o", R: [16, -84] }))); }
    function base() { return it.id === "breakfast" ? 0 : it.id === "band" ? "morning" : "noon"; }
    function set(o) { o = o || {}; in28("ky", psk83(o.sky === undefined ? base() : o.sky)); mv73("ky", 0, 0, 1); in28("pl", o.pl || (it.id === "bed" ? gAt(456, 158, 0.86, wht70("home")) : "")); mv73("pl", 0, 0, 1); in28("ac", o.ac || actors(o.m)); mv73("ac", 0, 0, 1); in28("tr", ""); mv73("tr", 0, 0, 1); }
    function item(old) { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fx", ""); in28("cu", ""); set(); [0, 1, 2].forEach(function (i) { but(i, 0); }); if (old) { SFX.whoosh(); cur83(1, 0, ask); } else ask(); if (it.id === "bed") later(function () { SFX.yawn34(); }, T(200)); }
    function ask() { S.busy = false; ask69(my, S, it.s, it.q); }
    // the new paper sky comes down over the old one
    function sky(t, cb) { SFX.whir ? SFX.whir() : SFX.whoosh(); var o = $("ky").innerHTML; in28("ky", o + '<g id="nk">' + psk83(t) + "</g>"); run37(T(800), function (u) { mv73("nk", 0, -176 * (1 - es39(u)), 1); }, function () { in28("ky", psk83(t)); cb(); }); }
    // Bear rides in the wagon to the place
    function ride(p, cb) { SFX.chu50(); var pj = it.id === "bed", b = svw83(-90, -180, 104, 140, gAt(-39, -24, 0.7, ber82("stand", pj ? { pj: 1, night: 1, face: "o" } : { face: "o" }))); in28("ac", ""); in28("pl", gAt(420, 158, p === "school" ? 0.86 : 0.94, wht70(p))); in28("tr", trn83(b, 1)); run37(T(1500), function (u) { mv73("pl", 460 * (1 - es39(Math.min(1, u * 1.3))), 0, 1); mv73("tr", mix47(-60, 140, es39(u)), F + 8 + 1.5 * Math.sin(u * 50), 1); }, function () { cb(); }); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.pop(); but(i, 1); var w = it.A[i], ok = w === it.w, k = kin83(w);
      if (k === "when") sky(w, function () { ok ? right(i) : wrong(i); }); else if (k === "where") ride(w, function () { ok ? right(i) : wrong(i); });
      else { SFX.boi55(); in28("tr", '<g id="fr">' + frog20({}) + "</g>"); run37(T(900), function (u) { mv73("fr", mix47(560, 430, u), F + 6 - 70 * Math.abs(Math.sin(u * 6.28)), 1.1); }, function () { wrong(i); }); }
    }
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], k = kin83(w), pj = it.id === "bed" ? { pj: 1, night: 1 } : {};
      if (k === "thing") { SFX.gig55(); run37(T(1500), function (u) { mv73("fr", 430, F + 6, 1.1 * (1 - 0.0), -24 * Math.abs(Math.sin(u * 6.28))); }); }
      else if (k === "when") { SFX.snr64(); in28("ac", gAt(130, F, 0.9, ber82("sit", { face: "shut" })) + zzz83(176, 60)); }
      else { SFX.boi55(); in28("tr", ""); in28("ac", gAt(230, F + 4, 0.88, ber82("sit", Object.assign({ face: "o" }, pj))) + (it.id === "breakfast" ? gAt(306, F + 6, 0.9, bow83(0)) : "")); mv73("ac", 0, 0, 1); }
      say(it.X[w], function () { SFX.whoosh(); cur83(0, 1, function () { but(i, 0); set(); cur83(1, 0, ask); }); });
    }
    function right(i) {
      var n = wait60(3, next), w = it.w; mark(!miss, rcq55(it, "ps-")); yes83(it, w); in28("fx", tag83(it.k, w, X[i], 214, 0.7) + shn69(X[i] - 70, 232) + shn69(X[i] + 70, 232)); confetti(18);
      if (it.id === "breakfast") { SFX.roo83(); in28("ac", actors("yum")); in28("tr", '<g id="ro">' + gAt(96, F, 1.5, roo83()) + "</g>"); run37(T(1500), function (u) { mv73("ro", 0, -8 * Math.abs(Math.sin(u * 12)), 1); }, n); }
      else if (it.id === "band") { SFX.bnd83(); in28("ac", gAt(330, F + 8, 0.84, wal83("clap", "monkey")) + gAt(330, F + 12, 0.7, tng80("drum")) + gAt(430, F + 8, 0.84, per80("rabbit", "hold", { h: acc83() })) + not83(290, 60, "#1E2A4A") + not83(474, 56, "#1E2A4A")); later(function () { SFX.bnd83(); }, T(1300)); later(n, T(1900)); }
      else { in28("ac", actors("shut") + gAt(190, F + 6, 1.1, dck62({ sleep: 1 })) + zzz83(384, 74) + zzz83(226, 96)); SFX.snr64(); later(n, T(1900)); }
      say("a2_" + it.id, n); fst69(3 + r, X[i], 230, n);
    }
    function next() { later(function () { in28("fx", ""); SFX.whoosh(); cur83(0, 1, function () { r++; r < R2.length ? item(1) : last(); }); }, T(500)); }
    function last() { S.busy = S.over = true; SFX.apl60(); in28("ky", psk83("night")); in28("pl", ""); in28("ac", gAt(260, F, 0.96, ber82("stand", { L: [-54, -98], R: [54, -98] })) + gAt(120, F + 8, 0.9, wal83("wave", "monkey")) + gAt(400, F + 8, 1.1, frog20({}))); in28("tr", ""); cur83(1, 0, function () { confetti(36); SFX.fanfare(); }); say("fin2", function () { later(done, T(500)); }); }
    pnl69("听一听，点一点按钮上的一幅图，让木偶戏演下去！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__b = function () { return hk73(S, my, X, [256, 256, 256], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  // the red curtain of the little stage: from closed (1) to open (0) and back
  function cur83(a, b, cb) { function dr(v) { var W = 262 * v; in28("cu", v < 0.02 ? "" : [0, 1].map(function (s) { var x = s ? 520 - W : 0, i, h = R30(x, 0, W, 176, 0, "#D9334F", K19, 4); for (i = 1; i < 5; i++) h += '<path d="M' + (x + W * i / 5).toFixed(1) + ' 6 V172"' + s19("#8E1F38", 4) + "/>"; return h; }).join("")); } run37(T(420), function (u) { dr(mix47(a, b, es39(u))); }, cb); }
  function open2g83(cb) {
    world('<g pointer-events="none">' + thf83('<g id="ky"></g><g id="ac"></g><g id="cu"></g>') + dsk83() + "</g>" + lay59(["b0", "b1", "b2", "st"])); in28("st", bar69(3)); in28("ky", psk83(0)); in28("ac", gAt(250, 156, 0.9, ber82("stand", { L: [-54, -98] }))); cur83(1, 0.99);
    opn60("i2", 1, [[1300, function () { SFX.whoosh(); cur83(1, 0); }], [3000, function () { SFX.pop(); R2[0].A.forEach(function (w, i) { in28("b" + i, gAt(XL83[i], YL83, 1, '<g class="pop69" style="transform-origin:0 0">' + R30(-74, -42, 148, 108, 16, "#2A1A38", K19, 4) + pic82(w, 1.08) + "</g>")); }); }]], cb);
  }
