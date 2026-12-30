  /* ================= game 4: The Parrots. Monkey does exactly what a parrot says ================= */
  var V97 = 0.6, GY97 = 312;
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g97(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = [], H = [], cam = [V97, 0, GY97], TH = ["cake", "drum", "lamps"], AT = { cake: "store", drum: "farm", lamps: "house" }, away = "", spk = 0;
    world('<g pointer-events="none"><g id="wo">' + eve97() + '<g id="gr"></g><g id="ta"></g><g id="fl"></g><g id="mo"></g><g id="cr"></g></g></g><g id="pa"><g pointer-events="none">' + prc97() + '</g><g id="pp" pointer-events="none"></g></g>' + hits69(3) + lay59(["fx", "st", "sf"])); in28("st", bar69(9 + r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function put(k, x, y) { cam = [k, x, y]; $("wo").setAttribute("transform", "translate(" + (-x * k).toFixed(1) + " " + y.toFixed(1) + ") scale(" + k.toFixed(4) + ")"); }
    function look(x) { return Math.max(0, Math.min(1000 - 600 / 0.96, x - 312)); }
    function camTo(k, x, y, ms, cb) { var a = cam.slice(); run37(T(ms), function (u) { u = es39(u); put(mix47(a[0], k, u), mix47(a[1], x, u), mix47(a[2], y, u)); mv73("pa", 0, -210 * (k > 0.7 ? u : 1 - u), 1); }, cb); }
    function ground() { in28("gr", TH.map(function (w) { return H.indexOf(w) >= 0 || away === w ? "" : gAt(GX97[AT[w]] + (w === "cake" ? -8 : 0), 22, w === "drum" ? 1.25 : 1.35, thi97(w, 0)); }).join("")); in28("ta", gAt(GX97.table, 14, 1, tbl97(H, it ? it.id : "cake"))); }
    function monk(v, x, y, f, h) { in28("mo", '<g id="mk">' + mon97(v, h) + "</g>"); mv73("mk", x, y, 1, 0, f); }
    function item() { it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / 3"); note(""); H = TH.slice(0, TH.indexOf(it.id)); X = it.A.length === 2 ? [180, 420] : [100, 300, 500]; Y = X.map(function () { return 104; }); S.X = X; S.Y = Y; [0, 1, 2].forEach(function (i) { in28("t" + i, X[i] ? hitAt(X[i], 104, 170, 150) : ""); }); scene(); ask(); }
    function scene() { away = ""; ["fx", "fl", "cr"].forEach(function (k) { in28(k, ""); }); ground(); put(V97, 0, GY97); mv73("pa", 0, 0, 1); monk("", 676, 26); birds(-1); }
    function birds(on) { in28("pp", it.A.map(function (z, i) { return gAt(X[i], 152, 1, i === on ? '<g class="hop97">' + par96(i, { up: 1, face: "o" }) + "</g>" : par96(i, {})); }).join("")); }
    // the voice tells what is missing; then every parrot says its trip
    function ask() { S.busy = false; if ($("qtx")) $("qtx").innerHTML = col97(it.q); if ($("qpr")) $("qpr").innerHTML = it.A.map(function (z, i) { return "<div><i style=\"background:" + PAR96[i][0] + '"></i>' + col97(it.ro[i]) + "</div>"; }).join(""); S.k = it.s; var t = S.tk = (S.tk || 0) + 1, n = 0; say(it.s, function () { talk(0); });
      function talk(i) { if (S.tk !== t || S.busy || my !== run) return; if (i >= it.A.length) { birds(-1); return later(function () { if (S.tk === t && !S.busy && !paused && ++n < 3) talk(0); }, T(FAST ? 90000 : 6500)); } birds(i); SFX.pip57(); say("v" + i + "_" + it.A[i], function () { if (S.tk !== t || S.busy) return; birds(-1); later(function () { talk(i + 1); }, T(250)); }); } }
    function tap(i) { if (!can28(my, S) || !it.A[i]) return; S.busy = true; hush(); note(""); SFX.tap97(); birds(i); var z = it.A[i], ok = z === it.w; if (ok) { mark(!miss, rcq55(it, "kc-")); yes97(it); } else { miss = true; no69(); } later(function () { go(z, ok); }, T(300)); }
    // Monkey runs to the start, takes what is there, and carries it to the end
    function go(z, ok) {
      var a = z.split("_")[0], b = z.split("_")[1], xa = GX97[a] + (a === "table" ? -168 : 0), xb = GX97[b] + (b === "table" ? -168 : a === "table" ? 96 : 0), h = a === "table" ? hld97(plt97()) : hld97(gAt(0, 0, 1.2, thi97(it.id, 0))), f0 = xa < 676, f = xb < xa;
      monk("run", 676, 26, f0); camTo(0.96, look(xa), 300, 420, function () { });
      run37(T(760), function (u) { u = es39(u); mv73("mk", mix47(676, xa, u), 26, 1, 0, f0); if (u > 0.55) in28("cr", ""); }, function () {
        in28("fl", fla97("from", xa - (f ? -58 : 66), 30, 0.9)); SFX.frm96(); if (a !== "table") { away = it.id; ground(); } SFX.pop39(); monk("run", xa, 26, f, h); var n = wait60(2, function () { ok ? right(xb) : wrong(z, xb, b); }); if (ok) { say("a4_" + it.id, n); in28("fx", tag97(sen97(it), 300, 62, 0.86)); } else n();
        later(function () { run37(T(1500), function (u) { u = es39(u); var x = mix47(xa, xb, u); mv73("mk", x, 26, 1, 0, f); put(0.96, look(x), 300); }, function () { in28("fl", ok ? fla97("from", xa - 66, 30, 0.9) + fla97("to", xb - 74, 30, 0.9) : ""); if (ok) { SFX.to96(); H.push(it.id); ground(); monk("clap", xb, 26, 0); confetti(16); } n(); }); }, T(250));
      });
    }
    function right(xb) { SFX.on93(); fst69(9 + r, 420, 190, function () { later(function () { r++; if (r >= R4.length) return last(); in28("fx", ""); camTo(V97, 0, GY97, 500, item); }, T(500)); }); }
    // the empty plate at the store; or the drum between the apples
    function wrong(z, xb, b) {
      SFX.boi55(); SFX.gig55(); var ap = b === "store" ? [-74, 74].map(function (d) { return gAt(GX97.store + d, 34, 0.9, apl97()); }).join("") : ""; if (z.split("_")[0] === "table") monk("", xb, 26, 0, hld97(plt97())); else { monk("", xb + 128, 26, 1); ap += gAt(GX97.store, 32, 1.3, thi97(it.id, 0)); }
      in28("cr", ap); later(function () { say(it.X[z], function () { SFX.whoosh(); in28("fl", ""); in28("cr", ""); away = ""; ground(); camTo(V97, 0, GY97, 460, function () { scene(); ask(); }); }); }, T(300));
    }
    function last() { S.busy = S.over = true; in28("fx", ""); in28("fl", ""); SFX.fanfare(); confetti(30); run37(T(400), function () {}, null); say("fin4", function () { later(function () { fre97(done); }, T(400)); }); }
    pn31("<b>👂 Listen and tap!</b>", "听一听鹦鹉说的话，点一点说得对的那一只！", lis69() + '<div class="say97" id="qpr"></div>'); $("hear").addEventListener("click", function () { if (can28(my, S)) { hush(); ask(); } });
    window.__d = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function prc97() { return '<path d="M-10 156 Q300 164 610 152"' + s19(K19, 15) + ' fill="none"/><path d="M-10 156 Q300 164 610 152"' + s19("#A5673F", 7) + ' fill="none"/>' + [[210, 162], [388, 162]].map(function (p) { return gAt(p[0], p[1], 0.7, '<path d="M0 0 Q20 -4 30 18 Q6 26 0 0Z" fill="#5DB85C"' + s19("#1F6B2A", 5) + "/>"); }).join(""); }
  function apl97() { return [[-14, -40], [2, -44], [16, -40]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + ["#E5324E", "#5DB85C", "#E5324E"][i] + '"' + s19(K19, 3.6) + "/>"; }).join("") + R30(-32, -36, 64, 34, 4, "#D9974F", K19, 4.6) + '<path d="M-30 -20 H30"' + s19("#A8653A", 4) + "/>"; }
  function open4g97(cb) {
    world('<g pointer-events="none"><g transform="translate(0 ' + GY97 + ") scale(" + V97 + ')">' + eve97() + gAt(GX97.table, 14, 1, tbl97([], "cake")) + ["cake", "drum", "lamps"].map(function (w, i) { return gAt([GX97.store - 8, GX97.farm, GX97.house][i], 22, i === 1 ? 1.25 : 1.35, thi97(w, 0)); }).join("") + gAt(676, 26, 1, mon97("wave")) + "</g>" + prc97() + '<g id="z0"></g><g id="z1"></g></g>' + lay59(["st"])); in28("st", bar69(9)); [0, 1].forEach(function (i) { in28("z" + i, par96(i, { up: 1 })); });
    SFX.pip57(); run37(T(1600), function (u) { u = es39(u); mv73("z0", mix47(-80, 180, u), 152 - 60 * (1 - u), 1); mv73("z1", mix47(680, 420, u), 152 - 80 * (1 - u), 1); }, function () { in28("z0", par96(0, {})); in28("z1", par96(1, {})); }); opn60("i4", 3, [], cb);
  }
  /* ---- free: Your Trip. A friend, a place, another place: 3 x 4 x 3 = 36 trips ---- */
  var FT97 = ["bear", "rabbit", "duck"], FP97 = ["farm", "house", "store", "tree"];
  function frn97(w, v) { return w === "duck" ? gAt(0, 0, 1.05, v ? side21("duck", { run: 1 }) : dck62({})) : gAt(0, 0, 0.86, act72(v || "stand", w, v ? { bare: 1, t: 0.5 } : { bare: 1, still: 1 })); }
  function fre97(done) {
    run++; var my = run, S = { busy: true }, X = [76, 226, 374, 524, 76, 226, 374, 524], Y = [104, 104, 104, 104, 254, 254, 254, 254], who = -1, st = -1, n = 0, wt = 0; title(GAMES[3], "🎁");
    world('<g pointer-events="none">' + R30(0, 0, 600, 340, 0, "#BFE8FB") + '<path d="M0 96 Q150 60 320 90 T600 80 V340 H0Z" fill="#A9DB8A"' + s19("#6DAA4E", 4) + '/><path d="M-6 128 Q300 120 606 128 V340 H-6Z" fill="#8FD071"/>' + R30(-6, 150, 612, 32, 0, "#F4DC8E", "#D9B263", 4) + gAt(76, 146, 0.86, frm96()) + gAt(226, 146, 0.86, hou96()) + gAt(374, 146, 0.86, sto96()) + tre72(524, 148, 0.82)
      + [0, 1, 2].map(function (i) { return R30(X[i] - 71, 192, 142, 132, 18, "#fff", "#5E9E45", 5); }).join("") + '</g><g pointer-events="none"><g class="glo97">' + R30(456, 194, 136, 126, 18, "#FFE14D", K19, 7) + tt9("🥁 Song ▶", 524, 264, 25, "#1E2A4A", 800) + '</g></g><g pointer-events="none"><g id="rd"></g><g id="fl"></g></g>' + lay59(["w0", "w1", "w2", "go"]) + hits69(8) + lay59(["fx"]));
    X.forEach(function (x, i) { in28("t" + i, hitAt(x, i < 4 ? 104 : 256, 148, 148)); ends37("t", i, function () { i < 4 ? place(i) : i < 7 ? pick(i - 4) : song(); }); }); $("t7").setAttribute("id", "en"); [0, 1, 2].forEach(rest);
    function rest(i) { in28("w" + i, gAt(X[4 + i], 316, 1, i === who ? '<g class="hop97">' + frn97(FT97[i]) + "</g>" : frn97(FT97[i]))); }
    function song() { if (!can28(my, S)) return; S.busy = S.over = true; hush(); SFX.fanfare(); end97(done); }
    function free(k) { S.busy = false; if (k) ask69(my, S, k); }
    function pick(i) { if (!can28(my, S)) return; hush(); SFX.tap97(); S.tk = (S.tk || 0) + 1; if (st >= 0 && who >= 0) { st = -1; in28("go", ""); in28("fl", ""); } var o = who; who = i; if (o >= 0) rest(o); rest(i); var c = ++wt; say("m_" + FT97[i], function () { if (c === wt && my === run && !S.busy) ask69(my, S, "m_st"); }); }
    function place(i) {
      if (!can28(my, S)) return; hush(); S.tk = (S.tk || 0) + 1; ++wt; if (who < 0) { SFX.boi55(); say("m_fr"); return; } if (st === i) { SFX.tap97(); ask69(my, S, "m_en"); return; }
      if (st < 0) { st = i; S.busy = true; in28("rd", ""); in28("w" + who, ""); in28("go", '<g id="tv">' + frn97(FT97[who]) + "</g>"); SFX.whoosh(); run37(T(420), function (u) { var q = arcp([X[4 + who], 316], [X[i], 176], es39(u), 30); mv73("tv", q[0], q[1], mix47(1, 0.72, u)); }, function () { in28("fl", fla97("from", X[i] - 62, 178, 0.7)); SFX.frm96(); free("m_en"); }); return; }
      // the trip
      S.busy = true; var a = st, w = who, f = i < a, D = 700 + 420 * Math.abs(i - a), c = wait60(2, function () { rest2(w); }); st = -1; in28("tv", frn97(FT97[w], w === 2 ? 1 : "run")); note(""); joi97("m_" + FT97[w] + "_" + FP97[a], "m_to_" + FP97[i], c);
      run37(T(Math.min(2000, D)), function (u) { var x = mix47(X[a], X[i], u); mv73("tv", x, 176, 0.72, 0, f); in28("rd", yrn97([[X[a], 172], [x, 172]])); }, function () { in28("tv", frn97(FT97[w])); mv73("tv", X[i], 176, 0.72); in28("fl", fla97("from", X[a] - 62, 178, 0.7) + fla97("to", X[i] - 62, 178, 0.7)); SFX.to96(); confetti(10); n++; note('<span class="wd69">' + col97("The " + FT97[w] + " goes from the " + FP97[a] + " to the " + FP97[i] + "!") + "</span>"); c(); });
    }
    function rest2(w) { later(function () { in28("go", ""); who = -1; [0, 1, 2].forEach(rest); S.busy = false; }, T(500)); }
    S.busy = false; pnl69("点一个小伙伴，再点两个地方！想旅行几次都可以！点黄色的大牌子，一起唱歌！", my, S, function () { ask69(my, S, who < 0 ? "free" : st < 0 ? "m_st" : "m_en"); }); ask69(my, S, "free");
    window.__d = function () { return hk73(S, my, X, Y, FP97.concat(FT97, ["song"]), { w: "song", fr: 0, on: n, who: who, st: st, r: -1 }); };
  }
  // two recorded pieces as one sentence: the second one begins when the first one ends
  function joi97(a, b, cb) { var d = 0, my = run, go = function () { if (d || my !== run) return; d = 1; if (e) e.on = 0; say(b, cb); }, e = null; say(a, go); if (!FAST) e = lop55(function () { if (window.__key === a && player.duration && player.currentTime > player.duration - 0.06) go(); }); }
