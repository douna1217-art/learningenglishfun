  /* ================= game 3: The Kites. One kite alone falls down; the child picks a second kite, and the string ties itself as ", and" ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g65(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = 287, u0 = 0;
    world(lay59(["bg", "kt", "bo"]) + [0, 1, 2].map(function (i) { return '<g id="p' + i + '" class="tapc"></g>'; }).join("") + lay59(["se", "fly", "fx", "st", "sf"])); in28("st", bar65(6 + r + (r > 3 ? 0 : 0)));
    function bolt(o) { in28("bo", gAt(300, 258, 0.62, fr59("Bolt", o || {}))); }
    function lw(t) { return Math.max(88, wd20(t, 23) + 30); }
    function item() { it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); ["se", "fx", "fly", "kt"].forEach(function (k) { in28(k, ""); }); in28("bg", wsk65()); bolt(); var ws = it.O.map(lw), g = 20, x = 300 - (ws.reduce(function (a, b) { return a + b; }, 0) + 2 * g) / 2; X = ws.map(function (w) { var m = x + w / 2; x += w + g; return m; }); ask(); }
    function one(g) { var y = 168 + 16 * Math.sin(g / 420), a = 9 * Math.sin(g / 260); return '<path d="M168 ' + (y + 60) + " Q196 236 282 " + 232 + '" fill="none"' + s19("#7A3C00", 5) + '/><g transform="translate(168 ' + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ')"><g id="ka"></g></g>'; }
    var K1 = "";
    lop55(function (g) { if (S.busy || !it) return; if (!$("ka")) in28("kt", one(g).replace('<g id="ka"></g>', '<g id="ka">' + K1 + "</g>")); else { var y = 168 + 16 * Math.sin(g / 420); $("ka").parentNode.setAttribute("transform", "translate(168 " + y.toFixed(1) + ") rotate(" + (9 * Math.sin(g / 260)).toFixed(1) + ")"); $("kt").firstChild.setAttribute("d", "M168 " + (y + 60).toFixed(1) + " Q196 236 282 232"); } });
    function sent(ok) { var W = [it.A, ", and", it.B2 || it.w, "."]; in28("se", snt64(W, 300, 58, { fs: 27, max: 580, c: ok ? { 1: "and" } : { 1: "and" }, hide: ok ? undefined : 2, pop: ok })); }
    function lbl(t) { return gAt(0, -4, 1, '<path d="M0 -40 L26 -14 L0 12 L-26 -14Z" fill="#FFF3D6"' + s19("#1E2A4A", 4) + "/>") + pl64(t, "plain", { fs: 23, w: lw(t), h: 42 }); }
    function ask() { S.over = false; K1 = kte65(KA65[it.id][0](), KC65[it.id][0], 0.86); in28("kt", ""); in28("fx", ""); in28("fly", ""); bolt(); sent(0); it.O.forEach(function (t, i) { in28("p" + i, (S.wv ? '<g class="wav65">' : "<g>") + gAt(0, 8, 1, lbl(t)) + "</g>" + hitAt(0, 0, lw(t) + 6, 80)); pos40("p" + i, X[i], Y, 1); }); S.wv = 0; S.busy = false; say("q3_" + it.id); }
    [0, 1, 2].forEach(function (i) { ends37("p", i, function () { if (can28(my, S)) pick(i); }); });
    function pick(i) {
      S.busy = true; hush(); note(""); var t = it.O[i], ok = t === it.w; SFX.whoosh(); $("sv").appendChild($("p" + i)); $("sv").appendChild($("st")); in28("p" + i, gAt(0, 8, 1, lbl(t)));
      run37(T(560), function (v) { var e = es39(v); $("p" + i).setAttribute("transform", "translate(" + mix47(X[i], 432, e).toFixed(1) + " " + (mix47(Y, ok ? 170 : 130, e) - 30 * Math.sin(v * 3.14)).toFixed(1) + ") rotate(" + (18 * Math.sin(v * 12)).toFixed(1) + ")"); }, function () { ok ? good(i) : bad(i, t); });
    }
    // both kites fly, tied together; what hangs on the string gets bigger from round to round
    function good(i) {
      S.over = true; mark(!miss, rcq55(it, "kt-")); [0, 1, 2].forEach(function (j) { in28("p" + j, ""); }); in28("kt", ""); SFX.pop39(); SFX.sqz33(); sent(1); ok31("<b>" + it.vt + "</b>"); SFX.chime(); var n = r, w = wait60(2, next); say("a3_" + it.id, w); if (r === 2) in28("bo", ""); else in28("bo", gAt(60, 300, 0.62, fr59("Bolt", { up: 1, f: "laugh" })));
      run37(T(900), function (v) { var e = es39(v); in28("kt", '<g transform="translate(0 ' + (70 * (1 - e)).toFixed(1) + ')">' + '<g transform="translate(24 -4) scale(.92)">' + kts65(it.id, n, 158, 158) + "</g></g>"); }, function () { SFX.whoosh(); if (r === 3) SFX.brk65(); $("kt").firstChild && 0; in28("kt", '<g transform="translate(24 -4) scale(.92)"><g id="kk">' + kts65(it.id, n, 158, 158) + "</g></g>"); run37(T(2400), function (v) { $("kk") && $("kk").setAttribute("transform", "translate(0 " + (-14 * Math.sin(v * 9)).toFixed(1) + ")"); }, w); });
    }
    function next() { run37(T(800), function (v) { $("kk") && $("kk").setAttribute("transform", "translate(" + (90 * v).toFixed(1) + " " + (-330 * v * v).toFixed(1) + ")"); }, function () { in28("kt", ""); in28("se", ""); bolt(); page65(it.id, function () { fst65(6 + r, 300, 170, function () { confetti(12); later(function () { r++; r < R3.length ? item() : last(); }, T(300)); }); }); }); }
    // only a part of a sentence: no wind, and it flops down on the head of Bolt
    function bad(i, t) {
      miss = true; SFX.pff57(); run37(T(900), function (v) { $("p" + i).setAttribute("transform", "translate(" + (mix47(432, 300, v) + 26 * Math.sin(v * 10)).toFixed(1) + " " + mix47(130, 176, v * v).toFixed(1) + ") rotate(" + (30 * Math.sin(v * 9)).toFixed(1) + ")"); }, function () {
        SFX.boi55(); bolt({ f: "o" }); $("p" + i).setAttribute("transform", "translate(300 186) rotate(-9)"); in28("fx", '<path d="M224 160 l-16 -10 M376 160 l16 -10 M232 204 h-18 M368 204 h18"' + s19("#FFB020", 6) + "/>"); later(function () { S.wv = 1; say(wrong33("e3_" + it.id + (t === it.n ? "_n" : "_p")), ask); }, T(400)); });
    }
    function last() { S.busy = true; ["se", "fx", "fly", "bo"].forEach(function (k) { in28(k, ""); }); confetti(40); SFX.fanfare(); in28("bg", wsk65(gAt(300, 262, 1, tab65(90, 30)) + "").replace(/<g transform="translate\(300 262\)[\s\S]*$/, "")); run37(T(3000), function (v) { in28("kt", R3.map(function (q, i) { return gAt(60 + i * 130, 330 - 330 * v * 0.9 - 20 * i, 0.42, kts65(q.id, i, 120, 120)); }).join("")); }); say("fin3", function () { later(done, T(900)); }); }
    pn31("<b>Pick the second kite!</b>", "选第二只风筝，和第一只系在一起，才能飞起来！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: [Y, Y, Y], O: it.O, w: it.w, r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    it = R3[r]; item();
  }
  function open3g65(cb) {
    world(wsk65() + lay59(["kt", "bo", "fx", "hd", "st"])); in28("st", bar65(6)); in28("bo", gAt(300, 262, 0.62, fr59("Bolt", { up: 1 }))); var K = kte65("", "#FFC93C", 0.86);
    run37(T(2000), function (v) { in28("kt", '<path d="M168 200 Q220 250 300 210" fill="none"' + s19("#7A3C00", 5) + '/><g transform="translate(168 ' + (v < 0.5 ? 150 : 150 + 90 * (v - 0.5) * 2).toFixed(1) + ") rotate(" + (24 * Math.sin(v * 14)).toFixed(1) + ')">' + K + "</g>"); }, function () { SFX.boi55(); });
    opn60("i3", 2, [[2500, function () { in28("fx", [0, 1, 2].map(function (i) { return gAt(120 + i * 180, 290, 1, pl64("?", "plain", { w: 130, h: 42 })); }).join("")); }], [3000, function () { hnd60(320, 266); }], [4300, function () { SFX.whoosh(); in28("kt", '<path d="M168 200 Q300 250 432 200" fill="none"' + s19("#7A3C00", 12) + '/><path d="M168 200 Q300 250 432 200" fill="none"' + s19("#FFB04D", 6) + "/>" + gAt(168, 150, 1, '<g class="kfl65">' + K + "</g>") + gAt(432, 150, 1, '<g class="kfl65 b">' + kte65("", "#7CC4EE", 0.86) + "</g>")); }]], cb);
  }
