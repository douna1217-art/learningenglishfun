  /* ================= game 4: The Basket Lift. First tap who, then the floor with the job; every pair is said and played ================= */
  var JP103 = { window: "point", cake: "cake", flag: "flag" };
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g103(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, F = ["monkey", "frog", "rabbit"], J = ["flag", "window", "cake"], XF = [76, 226, 376], X2 = [390, 390, 390], st = 0, who = "", dn = {}, by = 300; R4.slice(0, r).forEach(function (q) { dn[q.job] = 1; });
    world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["w0", "w1", "w2", "bk"]) + hits69(3) + lay59(["wk", "fx", "tg", "st", "sf"])); in28("st", bar69(9 + r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function item() { it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / 3"); note(""); in28("tg", ""); in28("fx", ""); down(); ask(); }
    // on the ground: three friends wait, the basket is empty
    function down() { st = 0; who = ""; S.X = XF; S.Y = [220, 220, 220]; in28("wk", ""); in28("bg", yr4103(dn.window ? 11 : 10)); F.forEach(function (w, i) { in28("w" + i, gAt(XF[i], 316, 1.18, wrk102(w, "stand", { still: 1 }))); in28("t" + i, hitAt(XF[i], 210, 149, 236)); }); in28("bk", gAt(482, 318, 1, '<path d="M0 -132 V-330"' + s19("#8A5628", 6) + "/>" + bsk103("")) + gAt(553, 322, 0.76, wrk102("bear", "wave", {}))); }
    function up() { S.X = X2; S.Y = [78, 174, 269]; in28("bg", flo103(dn)); [0, 1, 2].forEach(function (i) { in28("w" + i, ""); in28("t" + i, hitAt(390, 78 + i * 95.5, 408, 95)); }); bas(318, 0, 1); }
    function bas(y, mv, full) { by = y; in28("bk", lif103(y, mv) + gAt(132, y, 0.94, bsk103(full ? who : ""))); }
    function ask() { S.busy = false; ask103(my, S, [sy103(it.s)]); }
    function tap(i) {
      if (!can28(my, S)) return; SFX.tap97();
      if (st === 0) { S.busy = true; hush(); S.tk++; note(""); who = F[i]; in28("w" + i, ""); in28("wk", '<g id="jp">' + wrk102(who, "jump", { still: 2 }) + "</g>"); SFX.boi55(); run103(T(480), function (u) { var q = arcp([XF[i], 316], [482, 300], u, 60); mv73("jp", q[0], q[1], mix47(1.18, 0.68, u)); }, function () { in28("wk", ""); st = 1; SFX.whoosh(); up(); S.busy = false; if (r === 0 && !miss) ask103(my, S, [sy103("m4_job"), sy103(it.s)]); else S.L = [sy103(it.s)]; }); return; }
      S.busy = true; hush(); note(""); var j = J[i], ok = who === it.who && j === it.job; if (ok) { mark(!miss, rcq55(it, "ke-")); yes103(it); } else { miss = true; no103(); }
      var y0 = by, y1 = FY103[i], k = -1; SFX.pul103(); bas(y0, 1, 1); run103(T(900), function (u) { var q = Math.floor(u * 24); if (q !== k) { k = q; bas(mix47(y0, y1, es39(u)), 1, 1); } }, function () { bas(y1, 0, 0); act(i, j, ok); });
    }
    // the friend steps out and does the job
    function act(i, j, ok) {
      var y = FY103[i], x1 = { window: 344, cake: 330, flag: 404 }[j], was = dn[j], d = {}, k; for (k in dn) d[k] = dn[k];
      in28("wk", '<g id="jw">' + wrk102(who, j === "window" ? "stand" : JP103[j], {}) + "</g>"); if (j !== "window") in28("bg", flo103(d, j));
      run103(T(600), function (u) { mv73("jw", mix47(150, x1, u), y - 2 - 5 * Math.abs(Math.sin(u * 12)), 0.6); }, function () {
        if (j === "window") { d.window = !was; in28("wk", gAt(x1, y - 2, 0.6, wrk102(who, "point", {}))); SFX.cli102(); if (was) { d.window = 0; in28("bg", flo103(d)); later(function () { d.window = 1; in28("bg", flo103(d)); }, T(500)); } else in28("bg", flo103(d)); }
        else if (j === "cake") { d.cake = 1; in28("bg", flo103(d)); in28("wk", gAt(x1, y - 2, 0.6, wrk102(who, "wave", {}))); SFX.ding(); } else { d.flag = 1; in28("bg", flo103(d)); in28("wk", gAt(x1 - 40, y - 2, 0.6, wrk102(who, "wave", {}))); SFX.whoosh(); }
        var s = "s4_" + who + "_" + j;
        if (ok) { dn = d; var n = wait60(2, function () { later(function () { r++; r < R4.length ? item() : last(); }, T(700)); }); confetti(16); SFX.cho102(); in28("tg", tag103(sen103(it), 390, i === 0 ? 160 : 66, 0.92)); say(s, n); fst69(9 + r, x1, y - 60, n); }
        else say(s, function () { SFX.oops(); say("plan4", function () { SFX.whoosh(); down(); ask(); }); });
      });
    }
    function last() { S.busy = S.over = true; in28("tg", ""); in28("wk", ""); in28("bk", ""); hits0(); in28("bg", sit103({ t: "day", n: 12, h: ["bear", "rabbit", "frog", "monkey"].map(function (w, i) { return gAt(80 + i * 76, 322, 0.94, wrk102(w, "jump", { off: i * 0.2 })); }).join("") })); SFX.fanfare(); confetti(50); say("fin4", function () { later(function () { fre103(done); }, T(500)); }); }
    function hits0() { [0, 1, 2].forEach(function (i) { in28("t" + i, ""); in28("w" + i, ""); }); }
    pnl103("先点一点小伙伴，再点一点那一层楼。谁？做什么？", my, S);
    window.__d = function () { return hk73(S, my, S.X, S.Y, st ? J : F, { w: st ? it.job : it.who, r: r, id: it.id, st: st, who: who }); };
    item();
  }
  function open4g103(cb) { world('<g pointer-events="none">' + sit103({ t: "morning", n: 10, x: 470 }) + "</g>" + lay59(["o0", "st"])); in28("st", bar69(9)); in28("o0", ["monkey", "frog", "rabbit"].map(function (w, i) { return gAt(90 + i * 92, 320, 1.1, wrk102(w, "wave", { off: i * 0.3 })); }).join("")); opn60("i4", 3, [], cb); }
  /* ---- free: Your Plan. Tap the head: a new friend; tap the body: a new job. Every page is a sentence and happens at the tree ---- */
  var FJ103 = { lamp: "lamp", sing: "sing", cake: "cake", sleep: "sleep", jump: "jump", sweep: "sweep" }, FT103 = { lamp: "hangs the lamp", sing: "sings a song", cake: "brings the cake", sleep: "sleeps", jump: "jumps", sweep: "sweeps the floor" }, WN103 = { bear: "Bear", frog: "Frog", rabbit: "Rabbit", monkey: "Monkey" };
  function fre103(done) {
    run++; var my = run, S = { busy: true }, W = D.FREE.who, J = D.FREE.job, a = 0, b = 0, n = 0, X = [118, 118, 522], Y = [110, 258, 256]; title(GAMES[3], "📖");
    world('<g pointer-events="none">' + sit103({ t: "day", n: 12, x: 452 }) + "</g>" + lay59(["wk", "pg", "a0", "a1"]) + '<g pointer-events="none"><g class="glo97">' + R30(456, 208, 138, 112, 18, "#FFE14D", K19, 7) + tt9("🎹 Song ▶", 525, 273, 25, "#1E2A4A", 800) + '</g></g><g id="t0" class="tapc">' + hitAt(118, 109, 226, 149) + '</g><g id="t1" class="tapc">' + hitAt(118, 258, 226, 149) + '</g><g id="en" class="tapc">' + hitAt(524, 255, 151, 149) + "</g>" + lay59(["fx"]));
    function page() { in28("pg", gAt(118, 184, 1.2, pag102(W[a], FJ103[J[b]], { col: 1 }))); }
    function act() { var fl = J[b] === "sweep"; in28("wk", (fl ? plk103(306) : "") + gAt(302, fl ? 309 : 318, 1.12, wrk103(W[a], FJ103[J[b]], {}))); }
    function go(k) { if (!can28(my, S)) return; hush(); S.tk = (S.tk || 0) + 1; n++; if (k === 0) { a = (a + 1) % W.length; SFX.who102(); } else { b = (b + 1) % J.length; SFX.doe102(); } SFX.flp102(); page(); act(); var t = WN103[W[a]] + " " + FT103[J[b]] + "!"; note('<span class="wd69">' + col103(t) + "</span>"); my17.page = my17.page || []; my17.page.push([W[a], FJ103[J[b]]]); if (my17.page.length > 2) my17.page.shift(); say("f_" + W[a] + "_" + J[b]); }
    function song() { if (!can28(my, S)) return; S.busy = S.over = true; hush(); SFX.fanfare(); end103(done); }
    $("t0").addEventListener("click", function () { go(0); }); $("t1").addEventListener("click", function () { go(1); }); $("en").addEventListener("click", song); page(); act(); S.busy = false;
    pnl103("点一点头，换一个小伙伴；点一点身体，换一件事！点黄色的大牌子，一起唱歌！", my, S); ask103(my, S, [sy103("free")]);
    window.__d = function () { return hk73(S, my, X, Y, ["head", "body", "song"], { w: "song", fr: 0, on: n, who: W[a], job: J[b], r: -1 }); };
  }
