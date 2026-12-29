  /* ================= game 4: The Voice in the Tree. Three paper lanterns; the right one shines and lights a part of the dark park ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g83(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = XN83, Y = YN83;
    world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["vo", "b0", "b1", "b2", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(9 + r)); [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(X[i], 122, 148, 184)); ends37("t", i, tap); });
    function lan(i, on) { in28("b" + i, gAt(X[i], Y, 1, lan83(it.A[i], on))); mv73("b" + i, 0, 0, 1); }
    function item(old) { it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); in28("fx", ""); in28("bg", drk83(r, 0)); [0, 1, 2].forEach(function (i) { lan(i, 1); }); if (old) { SFX.pop39(); run37(T(500), function (u) { [0, 1, 2].forEach(function (i) { mv73("b" + i, 0, -190 * (1 - es39(u)), 1); }); }, ask); } else ask(); }
    // the voice comes out of the tree
    function ask() { S.busy = false; in28("vo", voi83()); ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); in28("vo", ""); SFX.pop(); it.A[i] === it.w ? right(i) : wrong(i); }
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], n = 0; SFX.bz83(); run37(T(1000), function (u) { var k = Math.floor(u * 9); if (k !== n) { n = k; lan(i, k % 2 ? 0 : 2); } mv73("b" + i, 3 * Math.sin(u * 40), 0, 1); }, function () { SFX.poof(); lan(i, 0); say(it.X[w], function () { SFX.pop39(); lan(i, 1); ask(); }); });
    }
    function right(i) {
      var n = wait60(3, next), w = it.w; mark(!miss, rcq55(it, "ps-")); yes83(it, w); lan(i, 2); SFX.chime(); confetti(16); in28("fx", shn69(X[i] - 76, 66) + shn69(X[i] + 76, 80) + tag83(it.k, w, X[i], 190, 0.72)); say("a4_" + it.id, n); fst69(9 + r, X[i], 110, n);
      later(function () { SFX.whoosh(); in28("bg", drk83(r + 1, 0, r === 1 ? "clap" : 0)); in28("fx", tag83(it.k, w, X[i], 190, 0.72) + shn69([238, 368, 520][r], 250) + shn69([190, 300, 440][r], 280)); if (r === 0) SFX.gig55(); else if (r === 1) SFX.bnd83(); else SFX.apl60(); later(n, T(1800)); }, T(800));
    }
    function next() { later(function () { r++; r < R4.length ? item(1) : last(); }, T(400)); }
    // all three lights: the two lines in the tree open
    function last() {
      S.busy = S.over = true; in28("fx", ""); [0, 1, 2].forEach(function (i) { lan(i, 2); }); in28("bg", drk83(3, 0)); say("fin4", function () { if (my !== run) return; SFX.owl83(); in28("bg", drk83(3, 1)); in28("fx", shn69(92, 140) + shn69(168, 140)); say("o_hi", function () { if (my !== run) return;
        SFX.whoosh(); in28("bg", drk83(3, 2, "clap")); in28("fx", '<g id="ow">' + owl82({ fly: 1 }) + "</g>"); confetti(40); run37(T(1300), function (u) { mv73("ow", mix47(130, 156, u), mix47(190, 316, es39(u)) - 40 * Math.sin(u * 3.14), mix47(0.5, 1.1, u)); }, function () { in28("fx", gAt(150, 316, 1.2, owl82({ wave: 1 }))); }); say("fin5", function () { if (my === run) later(function () { fre83(done); }, T(600)); }); }); });
    }
    pnl69("树里有个声音在说话！听一听，点一点一盏灯笼！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__d = function () { return hk73(S, my, X, [122, 122, 122], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  SFX.bz83 = function () { for (var i = 0; i < 8; i++) bz(i % 2 ? 90 : 120, i * 0.11, 0.07, "sawtooth", 0.14); };
  function voi83() { return '<g class="pop69" style="transform-origin:94px 162px"><path d="M92 146 q-10 16 0 32 M78 138 q-16 24 0 48" fill="none"' + s19("#FFF3B0", 5) + "/></g>"; }
  function open4g83(cb) {
    world('<g pointer-events="none">' + drk83(0, 0) + "</g>" + lay59(["vo", "b0", "b1", "b2", "st"])); in28("st", bar69(9)); SFX.cri62();
    opn60("i4", 3, [[1700, function () { SFX.owl83(); in28("vo", voi83()); }], [3600, function () { SFX.pop(); R4[0].A.forEach(function (w, i) { in28("b" + i, gAt(XN83[i], YN83, 1, lan83(w, 1))); }); }]], cb);
  }
  /* ---- free: Your Party Card. A place, a time, and the party is exactly there ---- */
  function fre83(done) {
    run++; var my = run, S = { busy: true }, st = 0, p = "", t = "", n = 0; title(GAMES[3], "🎁");
    function L() { return st === 0 ? PLA82 : TIM82; }
    // step 0: four places; step 1: three times
    function step(s) {
      st = s; S.busy = true; var A = L(), X = s ? [110, 300, 490] : [77, 226, 374, 523], K = 1.14; world('<g pointer-events="none">' + R30(0, 0, 600, 330, 0, "#33396F") + str82(40, 60, 9) + str82(560, 50, 9) + str82(96, 120, 6) + str82(520, 130, 6) + "</g>" + lay59(["cd", "b0", "b1", "b2", "b3", "fx"]) + hits69(4) + lay59(["st"])); in28("st", bar69(12)); in28("cd", gAt(300, 122, 0.92, crd82(p, t))); pan("点一点，选一幅图！");
      A.forEach(function (w, i) { in28("b" + i, gAt(X[i], 270, 1, pic82(w, K))); in28("t" + i, hitAt(X[i], 256, s ? 186 : 148, 148)); ends37("t", i, pick); }); S.busy = false; S.X = X; S.Y = 256; S.A = A; ask69(my, S, s ? "p_when" : "p_where");
      function pick(i) { if (!can28(my, S)) return; S.busy = true; S.tk = (S.tk || 0) + 1; hush(); SFX.pop(); var w = A[i]; if (s) t = w; else p = w; in28("b" + i, ""); in28("fx", '<g id="fc">' + pic82(w) + "</g>"); run37(T(520), function (u) { mv73("fc", mix47(X[i], s ? 366 : 234, es39(u)), mix47(270, 155, es39(u)), mix47(K, 0.86, u)); }, function () { SFX.pop39(); in28("fx", ""); in28("cd", gAt(300, 122, 0.92, crd82(p, t))); s ? later(party, T(350)) : later(function () { step(1); }, T(350)); }); }
    }
    function pan(zh) { pnl69(zh, my, S, function () { ask69(my, S, S.k); }); }
    // the party is there and then
    function party() {
      st = 2; n++; S.busy = true; world('<g pointer-events="none">' + pty83(p, t) + R30(0, 238, 600, 96, 0, "#33396F", K19, 5) + "</g>" + lay59(["fx", "sw"]) + hits69(2) + lay59(["st"])); in28("st", bar69(12)); pan("点一点卡片，再办一个派对！点一点黄色的大牌子，一起唱歌！"); confetti(30); mus83(3, 14);
      in28("sw", gAt(130, 285, 0.44, crd82(0, 0)) + '<g class="sng12">' + R30(308, 253, 224, 60, 16, "#FFE14D", K19, 6) + tt9("🥁 Song ▶", 420, 298, 38, "#1E2A4A", 800) + "</g>");
      in28("t0", hitAt(130, 256, 220, 148)); in28("t1", hitAt(420, 256, 290, 148)); ends37("t", 0, function () { if (!can28(my, S)) return; S.tk = (S.tk || 0) + 1; hush(); SFX.pop(); p = t = ""; step(0); }); ends37("t", 1, function () { if (!can28(my, S)) return; S.busy = S.over = true; hush(); SFX.fanfare(); end83(done); });
      S.X = [130, 420]; S.Y = 256; S.A = ["again", "song"]; S.busy = false; say("p_" + p, function () { if (my !== run || st !== 2 || S.busy) return; say("p_" + t, function () { if (my === run && st === 2 && !S.busy) ask69(my, S, "p_again"); }); });
    }
    window.__d = function () { return hk73(S, my, S.X || [], S.Y || 0, S.A || [], { w: "song", fr: 0, on: n, sp: st, r: -1 }); }; step(0);
  }
  // the party at the place p, at the time t: 600 x 238
  function pty83(p, t) { var N = t === "night"; return sky82(t, t === "morning" ? 900 : 800, 330, 176) + gAt(p === "home" ? 290 : 300, 196, p === "home" ? 1.16 : p === "school" ? 0.94 : 1.12, wht70(p)) + (N ? lmp82(-8, 34, 196, 60, 5, 1) : "") + gAt(66, 232, 0.9, wal83("dance", "monkey")) + gAt(146, 234, 0.8, per80("rabbit", "dance", { bare: 1 })) + gAt(218, 236, 0.6, tab82("#FF8FA8") + gAt(0, -53, 0.86, cak82())) + '<g class="bob6v">' + gAt(414, 234, 0.96, owl82({ hat: 1, wave: 1 })) + "</g>" + gAt(480, 234, 0.86, dck62({ laugh: 1 })) + gAt(548, 234, 0.72, ber82("stand", { L: [-52, -98], R: [52, -98], face: "yum" })); }
