  /* ================= game 4: My Picnic. The child orders: the food, the commas, and Bolt brings exactly what is written ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g67(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = 66, F = [], P = [], st = {}, stage = 0, A = my17.food || (my17.food = []), BX = 344, KX = 474, KY = 292, B = my17.set || (my17.set = {});
    world('<g pointer-events="none">' + bch67("") + "</g>" + lay59(["fr", "bk", "sd"]) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<g id="k' + i + '"></g>'; }).join("") + '<g id="go" class="tapc"></g>' + lay59(["bo", "se"]) + [0, 1, 2, 3].map(function (i) { return '<g id="t' + i + '"></g>'; }).join("") + lay59(["fly", "fx", "st", "sf"])); in28("st", bar67(12 + r)); in28("sd", std67());
    function words() { var n = it.N, w = P.map(fdt67), i; for (i = w.length; i < n; i++) w.push("____"); w[n - 1] += "."; return ["I want"].concat(w.slice(0, n - 1), ["and", w[n - 1]]); }
    function drw(o) { o = o || {}; o.tap = 1; o.max = 572; var q = sg67(words(), stage ? st : {}, 300, Y, o); in28("se", q.h); return q; }
    function blank() { in28("bk", blk67(KX, KY, 0.8) + bnk67(A, KX, KY, 0.86)); in28("fr", [["Mo", 412], ["Mia", 462], ["Kim", 512], ["Ben", 562]].slice(0, [1, 2, 4, 4][r]).map(function (p) { return gAt(p[1], 262, 0.62, sit64(p[0])); }).join("")); }
    function bolt(x, o, sg) { in28("bo", gAt(x, 306, 0.9, bot67(sg ? { R: [34, -62] } : o || {})) + (sg ? gAt(x + 31, 264, 0.9, sgn67()) : "")); }
    function card(i) { var p = stp67(i), c = P.indexOf(F[i]) >= 0; in28("k" + i, F[i] ? '<g id="kk' + i + '" class="tapc">' + (c ? R30(p[0] - 42, p[1] - 45, 84, 90, 9, "#FFE88A", "#E08A00", 6) : "") + gAt(p[0], p[1] + 20, 0.68, fdd67(F[i])) + tt9(fdt67(F[i]), p[0], p[1] + 38, 16, K19, 800) + hitAt(p[0], p[1], 88, 94) + "</g>" : ""); if (F[i]) ends37("kk", i, food); }
    function chips() { return P.map(function (t) { return [t, F.indexOf(t)]; }); }
    // only the food of the rounds before this one lies on the blanket: whoever plays a round again finds a full stand
    function put() { A.length = 0; for (var i = 0; i < R4.length; i++) { if (i >= r) delete B[i]; else (B[i] || []).forEach(function (t) { if (A.indexOf(t) < 0) A.push(t); }); } }
    function item() {
      it = {}; for (var z in R4[r]) it[z] = R4[r][z]; miss = false; P = []; stage = 0; put(); F = it.F.filter(function (t) { return A.indexOf(t) < 0; }); Object.keys(D.FOOD).forEach(function (t) { if (F.length < 6 && F.indexOf(t) < 0 && A.indexOf(t) < 0) F.push(t); }); title(GAMES[3], (r + 1) + " / " + R4.length); note(""); task(0); blank(); bolt(BX); in28("go", ""); [0, 1, 2, 3].forEach(function (i) { in28("t" + i, ""); }); [0, 1, 2, 3, 4, 5].forEach(card); drw({ pop: 1 }); S.over = false; S.busy = false; say("q4_" + it.id);
    }
    function task(k) { var e = panel.querySelector(".task"); if (e) e.innerHTML = k ? "<b>Commas? Tap a yellow box! No comma? Tap Go!</b><small>看看清单：要加逗号，就点黄色空格；不用加逗号，就点 Go! 牌子。</small>" : "<b>Tap " + (it.N === 2 ? "two" : "three") + " things!</b><small>你想吃什么？点" + (it.N === 2 ? "两" : "三") + "样，词会自己飞进清单！</small>"; }
    function food(i) {
      if (!can28(my, S) || stage || P.indexOf(F[i]) >= 0) return; S.busy = true; hush(); note(""); var t = F[i], p = stp67(i); P.push(t); var q = sg67(words(), {}, 300, Y, { tap: 1, max: 572 }), j = P.length === it.N ? it.N + 1 : P.length, x1 = q.P[j]; card(i); SFX.pop39(); say("w_" + t);
      run37(T(420), function (v) { in28("fly", tt9(fdt67(t), mix47(p[0], x1, es39(v)), mix47(p[1], Y + 10, es39(v)) - 24 * Math.sin(v * 3.14), 30, "#1F55B5", 800)); }, function () { in28("fly", ""); drw(); S.busy = false; if (P.length === it.N) { S.busy = true; later(list, T(650)); } });
    }
    function list() { stage = 1; st = it.N === 2 ? { 0: 0, 1: 0, 2: 0 } : { 0: 0, 1: 0, 2: 0, 3: 0 }; it.vt = it.N === 2 ? "I want " + fdt67(P[0]) + " and " + fdt67(P[1]) + "." : "I want " + fdt67(P[0]) + ", " + fdt67(P[1]) + ", and " + fdt67(P[2]) + "."; [0, 1, 2, 3, 4, 5].forEach(function (i) { var h = $("k" + i); if (h) h.style.pointerEvents = "none"; }); task(1); ask("c4"); }
    function ask(k) {
      S.over = false; bolt(BX, {}, 1); in28("go", hitAt(BX + 14, 232, 92, 170)); var q = drw().X; X = [0, 1, 2, 3].map(function (i) { return q[i]; }); X.forEach(function (x, i) { in28("t" + i, ""); if (st[i] !== 0) return; in28("t" + i, gap67("p" + i, x, Y)); ends37("p", i, tap); }); S.busy = false; if (k === "read") read(); else if (k) say(k);
    }
    function read(cb) { say("l_" + P[0], function () { if (it.N === 2) return say("z_" + P[1], cb); say("n_" + P[1], function () { say("z_" + P[2], cb); }); }); }
    function off() { S.busy = true; [0, 1, 2, 3].forEach(function (i) { in28("t" + i, ""); }); in28("go", ""); }
    function tap(i) { if (!can28(my, S) || !stage) return; off(); hush(); note(""); if (it.N === 3 && (i === 1 || i === 2)) { st[i] = 1; SFX.com67(); drw({ pop: 1 }); return later(function () { st[1] && st[2] ? (st = { 1: 1, 2: 1 }, drw(), later(go, T(450))) : ask(); }, T(200)); } bad(i); }
    function bad(i) { miss = true; st[i] = 1; drw(); SFX.com67(); later(function () { st[i] = 0; drw(); bnc67(X[i], Y, BX, 190, function () { bolt(BX, { L: [-34, -84], R: [34, -84] }); in28("fly", gAt(BX, 184, 0.7, com66(1))); say(wrong33(it.N === 2 ? "e4_2" : i ? "e4_d" : "e4_a"), function () { in28("fly", ""); ask("read"); }); }); }, T(260)); }
    $("go").addEventListener("click", function () { if (can28(my, S) && stage) go(); });
    // Bolt takes the things from the stand and brings them to the blanket, just as the list says
    function go() {
      off(); hush(); note(""); var ok = it.N === 2 || (st[1] && st[2]), g = grp67(P, it.N === 2 ? { 1: 1 } : st); if (ok) { S.over = true; mark(!miss, rcq55(it, "pi-")); st = it.N === 2 ? {} : { 1: 1, 2: 1 }; drw({ pop: 1 }); ok31("<b>" + it.vt + "</b>"); SFX.chime(); } var w = ok ? wait60(2, next) : null; if (ok) read(w);
      function hold(x, y) { in28("bo", gAt(x, 306, 0.9, bot67({ L: [-40, -112], R: [40, -112] })) + gAt(x, (y || 0) + 204, 0.62, g.h) + R30(x - 78, (y || 0) + 200, 156, 8, 4, "#C98A45", "#5A3410", 4)); }
      SFX.whoosh(); run37(T(360), function (v) { bolt(mix47(BX, 170, es39(v))); }, function () { SFX.pop39(); hold(170); [0, 1, 2, 3, 4, 5].forEach(function (i) { if (P.indexOf(F[i]) >= 0) in28("k" + i, ""); });
        run37(T(720), function (v) { hold(mix47(170, KX, es39(v)), -5 * Math.abs(Math.sin(v * 16))); }, function () { SFX.plop34();
          if (ok) { P.forEach(function (t) { A.push(t); }); B[r] = P.slice(); my17.food = A; bolt(KX + 76); in28("bk", blk67(KX, KY, 0.8) + bnk67(A, KX, KY, 0.86)); confetti(10); run37(T(300), function (v) { bolt(mix47(KX, BX, v)); }, w); }
          else { miss = true; run37(T(260), function (v) { bolt(mix47(KX, BX, v)); in28("fx", gAt(KX, 306, 0.9, g.h)); }, function () { SFX.boi55(); in28("fx", '<g class="chm65">' + gAt(KX, 306, 0.9, g.h) + "</g>" + tt9("?", KX - 90, 204, 44, "#E5324E", 800) + tt9("?", KX + 90, 204, 44, "#E5324E", 800)); later(function () { say(wrong33("e4_g"), function () { in28("fx", ""); [0, 1, 2, 3, 4, 5].forEach(function (i) { card(i); }); ask("read"); }); }, T(500)); }); }
        }); });
    }
    function next() { fst67(12 + r, KX, 230, function () { confetti(12); later(function () { r++; r < R4.length ? (again(), item()) : last(); }, T(250)); }); }
    function again() { [0, 1, 2, 3, 4, 5].forEach(function (i) { var h = $("k" + i); if (h) h.style.pointerEvents = ""; }); }
    function last() { S.busy = true; ["sd", "se", "bo", "bk", "k0", "k1", "k2", "k3", "k4", "k5"].forEach(function (k) { in28(k, ""); }); in28("fr", [["Mo", 150], ["Mia", 226], ["Kim", 374], ["Ben", 450]].map(function (p) { return gAt(p[1], 246, 0.86, sit64(p[0], { f: "laugh" })); }).join("") + blk67(300, 292, 1) + bnk67(A, 300, 292, 1.08) + gAt(66, 306, 0.9, bot67({ L: [-40, -84], R: [40, -84] })) + gAt(534, 306, 0.9, who67("Dino", { up: 1 }))); confetti(50); SFX.fanfare(); say("fin4", function () { later(function () { end67g(done); }, T(400)); }); }
    pn31("<b>Order your picnic!</b>", "点你想吃的东西！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); stage ? read() : say("q4_" + it.id); });
    window.__d = function () { var o = [0, 1, 2, 3].filter(function (i) { return st[i] === 0; }); return { can: can28(my, S), st: stage, N: it.N, F: F.filter(function (t) { return P.indexOf(t) < 0; }), X: stage ? o.map(function (i) { return X[i]; }) : F.map(function (t, i) { return [stp67(i)[0], t]; }).filter(function (q) { return P.indexOf(q[1]) < 0; }).map(function (q) { return q[0]; }), Y: stage ? o.map(function () { return Y; }) : F.map(function (t, i) { return [stp67(i)[1], t]; }).filter(function (q) { return P.indexOf(q[1]) < 0; }).map(function (q) { return q[0]; }), O: o, W: it.N === 3 ? [1, 2].filter(function (i) { return !st[i]; }) : [], G: [BX + 14, 232], r: r, over: S.over, id: it.id, n: "l_" + P[0], vt: it.vt }; };
    item();
  }
  function open4g67(cb) {
    var F = ["milk", "fish", "cheese", "berries", "eggs", "cookies"]; world(bch67(blk67(474, 292, 0.8)) + std67() + F.map(function (t, i) { var p = stp67(i); return gAt(p[0], p[1] + 20, 0.68, fdd67(t)) + tt9(fdt67(t), p[0], p[1] + 38, 16, K19, 800); }).join("") + lay59(["bo", "tl", "hd", "st"])); in28("st", bar67(12)); in28("bo", gAt(344, 306, 0.9, bot67({})));
    opn60("i4", 3, [[900, function () { swp67([62, 242], 180); }], [2100, function () { SFX.pop39(); in28("tl", sg67(["I want", "____", "and", "____."], {}, 300, 66, {}).h); }], [3500, function () { SFX.pop39(); in28("hd", ""); in28("bo", gAt(344, 306, 0.9, bot67({ R: [34, -62] })) + gAt(375, 264, 0.9, sgn67())); }], [4000, function () { hnd60(352, 236); }]], cb);
  }
