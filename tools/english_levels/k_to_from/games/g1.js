  /* ================= game 1: The Woolly Meadow. Three equal sheep, three ways; the child sends the dog ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g97(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [0, 0, 0], Y = [0, 0, 0], LY = [214, 268, 322], K = 0.72, W = [], L = null, dog = { x: 396, y: 146, f: 1, tx: 396, ty: 146 }, held = 0, bare = 0;
    world('<g pointer-events="none">' + mea97() + '<g id="ba"></g><g id="tr"></g><g id="fl"></g><g id="d0"></g><g id="sh0"></g><g id="sh1"></g><g id="sh2"></g><g id="do"></g></g>' + hits69(3) + lay59(["fx", "ov", "st", "sf"])); in28("st", bar69(r)); setDog(0);
    function PX(c, o) { return c === "b" ? 100 : c === "p" ? 456 : o === "b" ? 256 : 344; }
    // the way of a sheep: a, b = where it starts and where it stops
    function item() {
      it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / 3"); note(""); in28("fx", ""); in28("fl", ""); in28("ov", ""); W = it.A.map(function (w, i) { return { a: PX(w[0], w[1]), b: PX(w[1], w[0]), y: LY[i], x: 0, m: "" }; });
      in28("ba", [0, 1, 2].slice(0, bare).map(function (i) { return gAt([172, 218, 500][i], 156, 0.46, she96({ bare: 1, chew: 1 })); }).join("")); X = [0, 0, 0]; Y = LY.map(function (y) { return y - 34; }); S.X = X; S.Y = Y; home(); film(); ask();
    }
    function mode(i, m, h) { if (W[i].m === m) return; W[i].m = m; in28("sh" + i, h); }
    // every sheep walks, arrives, stops and eats; then the little film starts again
    function film() {
      if (L) L.on = 0; W.forEach(function (w) { w.m = ""; }); L = lop55(function (g, h) {
        if (!$("sh0")) { h.on = 0; return; } var D = 2300, Q = D + 1500, t = g % Q, tr = "";
        W.forEach(function (w, i) { var u = Math.min(1, Math.max(0, (t - 250) / D)), end = t > D + 250, pop = t < 200 ? t / 200 : t > Q - 160 ? Math.max(0.01, (Q - t) / 160) : 1; w.x = mix47(w.a, w.b, u); w.u = u; mode(i, end || u === 0 ? "e" : "w", end || u === 0 ? she96({ chew: end ? 1 : 0 }) : she96({ v: "walk", t: 0.5 })); mv73("sh" + i, w.x, w.y, K * pop, 0, w.b < w.a); X[i] = w.x; if (pop === 1) tr += hoo97(w.a, w.x, w.y); }); in28("tr", tr);
        [0, 1, 2].forEach(function (i) { var e = $("t" + i); if (e && !e.firstChild) e.innerHTML = hitAt(0, 0, 150, 148); if (e) e.setAttribute("transform", "translate(" + X[i].toFixed(1) + " " + Y[i] + ")"); }); pull();
      });
    }
    function setDog(m) { in28("do", m ? qud46("dog", { run: 1 }) : qud46("dog", {})); dog.m = m; mv73("do", dog.x, dog.y, 0.62, 0, dog.f < 0); }
    // the dog runs after the finger
    function pull() { var dx = dog.tx - dog.x, dy = dog.ty - dog.y, l = Math.sqrt(dx * dx + dy * dy); if (S.busy) return; if (l < 5) { if (dog.m) setDog(0); return; } if (!dog.m) setDog(1); var v = Math.min(l, FAST ? 60 : 13); dog.x += dx / l * v; dog.y += dy / l * v; if (Math.abs(dx) > 6) dog.f = dx < 0 ? -1 : 1; mv73("do", dog.x, dog.y, 0.62, 0, dog.f < 0); }
    function home() { dog.tx = 396; dog.ty = 146; }
    function ask() { S.busy = false; ask97(my, S, it.s, it.q); }
    drg97(my, function (p) { if (!can28(my, S)) return; held = 1; lead(p); }, function (p) { if (held && can28(my, S)) lead(p); }, function (ok, p) { if (!held) return; held = 0; if (!ok || !can28(my, S)) return home(); near(p); });
    function lead(p) { dog.tx = Math.max(40, Math.min(560, p[0])); dog.ty = Math.max(160, Math.min(322, p[1] + 20)); }
    // the sheep next to the finger
    function near(p) { var b = -1, m = 1e9; X.forEach(function (x, i) { var d = Math.hypot(p[0] - x, (p[1] - Y[i]) * 1.3); if (d < m) { m = d; b = i; } }); if (m > 125) return home(); tap(b); }
    function tap(i) {
      S.busy = true; hush(); note(""); SFX.tap97(); if (L) L.on = 0; var w = W[i], f = w.b < w.a ? -1 : 1, ok = it.A[i] === it.w, x0 = dog.x, y0 = dog.y; [0, 1, 2].forEach(function (j) { if (j !== i) mode(j, "e", she96({})); });
      in28("tr", hoo97(w.a, w.x, w.y)); if (ok) { mark(!miss, rcq55(it, "kc-")); yes97(it); } else { miss = true; no69(); }
      // the dog runs to it; then both walk the whole way to the end
      dog.f = w.x - f * 60 < dog.x ? -1 : 1; setDog(1); run37(T(420), function (u) { u = es39(u); dog.x = mix47(x0, w.x - f * 66, u); dog.y = mix47(y0, w.y + 2, u); mv73("do", dog.x, dog.y, 0.62, 0, dog.f < 0); }, function () {
        SFX.wof45(); dog.f = f; var xa = w.x, D = Math.max(200, Math.abs(w.b - xa) * 5.5); mode(i, "w", she96({ v: "walk", t: 0.4 })); setDog(1);
        run37(T(D), function (u) { w.x = X[i] = mix47(xa, w.b, u); mv73("sh" + i, w.x, w.y, K, 0, f < 0); dog.x = w.x - f * 66; mv73("do", dog.x, dog.y, 0.62, 0, f < 0); in28("tr", hoo97(w.a, w.x, w.y)); }, function () { setDog(0); ok ? right(i) : wrong(i); });
      });
    }
    // it sits down on the tail of the dog and chews
    function wrong(i) {
      var w = W[i], f = w.b < w.a ? -1 : 1; SFX.boi55(); run37(T(260), function (u) { mv73("sh" + i, w.x - f * 14 * u, w.y - 20 * Math.sin(u * 3.14), K, 0, f < 0); }, function () { mode(i, "z", she96({ v: "sit", chew: 1 })); $("do").parentNode.insertBefore($("do"), $("sh0")); dog.f = -f; dog.x = w.x - f * 74; setDog(0); SFX.hwl55(); later(function () { say(it.X[it.A[i]], function () { SFX.whoosh(); $("do").parentNode.appendChild($("do")); home(); film(); ask(); }); }, T(500)); });
    }
    function right(i) {
      var w = W[i], k = it.k, n = wait60(2, function () { later(cut, T(150)); }), ex = k === "to" ? w.b : w.a; in28("fl", fla97(k, ex + (ex < 200 ? -52 : ex > 400 ? 34 : ex > 300 ? 44 : -44), w.y - 2, 0.86, k === "to" && ex < 200)); SFX[k === "from" ? "frm96" : "to96"](); in28("fx", tag97(sen97(it), 300, 62, 0.86)); confetti(14); mode(i, "h", '<g class="hop97">' + she96({}) + "</g>"); say("a1_" + it.id, n); fst69(r, w.x, w.y - 40, n);
    }
    // to Grandma: snip, snip!
    function cut() {
      in28("fx", ""); SFX.whoosh(); bare = r + 1; in28("ov", "<g>" + mea97() + '<g id="gw">' + gAt(120, 322, 1.42, per80("gma", "knock", { still: 1 })) + '</g><g id="ow">' + gAt(330, 318, 1.7, she96({})) + '</g><g id="oc"></g><g id="of"></g><g id="ob">' + gAt(516, 318, 1.3, bsk96(0)) + "</g>" + [0, 1].slice(0, r).map(function (j) { return gAt(486 + j * 66, 236, 0.8, bsk96(WOL96)); }).join("") + "</g>");
      var c = -1; run37(T(1500), function (u) { var j = Math.min(2, Math.floor(u * 3)), v = u * 3 - j, z = ""; mv73("oc", 206, 188, 1.35, 22 + 16 * Math.sin(u * 30)); if (!$("oc").firstChild) in28("oc", gAt(27, 0, 1, pen97()) + '<circle cx="0" cy="0" r="8" fill="#F6C9A0"' + s19(K19, 3.4) + "/>"); if (j !== c) { c = j; SFX.snp97(); } for (var q = 0; q <= j; q++) { var t = Math.min(1, q < j ? 1 : v), P = arcp([300 + q * 26, 220], [496 + q * 20, 276], t, 60); if (t < 1) z += gAt(P[0], P[1], 1, wlp97()); } in28("of", z); if (u > 0.34) in28("ob", gAt(516, 318, 1.3, bsk96(WOL96))); }, function () {
        in28("of", ""); in28("oc", ""); in28("gw", gAt(120, 322, 1.42, gma97("wave"))); in28("ow", '<g class="hop97">' + gAt(330, 318, 1.7, she96({ bare: 1 })) + "</g>"); SFX.baa96(); SFX.gig55(); later(function () { in28("ov", ""); r++; r < R1.length ? (dog.x = 396, dog.y = 146, dog.f = 1, setDog(0), item()) : last(); }, T(1100));
      });
    }
    function last() {
      S.busy = S.over = true; if (L) L.on = 0; world('<g pointer-events="none">' + mea97() + gAt(236, 322, 1.2, gma97("wave")) + [[90, 236], [420, 236], [440, 318]].map(function (p, i) { return '<g class="hop97" style="animation-delay:' + i * -0.2 + 's">' + gAt(p[0], p[1], 0.94, she96({ bare: 1 })) + "</g>"; }).join("") + gAt(410, 148, 0.7, qud46("dog", {})) + [72, 142, 346].map(function (x) { return gAt(x, 322, 0.9, bsk96(WOL96)); }).join("") + "</g>" + lay59(["st"])); in28("st", bar69(3)); SFX.fanfare(); confetti(30); say("fin1", function () { later(done, T(400)); });
    }
    pnl69("听一听，点一点那只羊！也可以按住，用手指带着小狗跑！", my, S, function () { ask97(my, S, it.s, it.q); });
    window.__a = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function wlp97() { return '<path d="M-18 4 q-10 -8 2 -14 q4 -12 16 -6 q14 -4 14 8 q10 8 -2 14 q-8 8 -16 2 q-10 4 -14 -4Z" fill="' + WOL96 + '"' + s19(K19, 4) + "/>"; }
  function open1g97(cb) {
    world('<g pointer-events="none">' + mea97() + gAt(396, 146, 0.62, qud46("dog", {})) + gAt(196, 240, 0.9, gma97("wave")) + '<g id="o0"></g><g id="o1"></g><g id="o2"></g></g>' + lay59(["st"])); in28("st", bar69(0)); SFX.baa96(); [0, 1, 2].forEach(function (i) { in28("o" + i, she96({ v: "walk", t: 0.5 })); });
    run37(T(2600), function (u) { [[-60, 300, 262], [-160, 180, 318], [-260, 420, 318]].forEach(function (p, i) { mv73("o" + i, mix47(p[0], p[1], u), p[2], 0.8); }); }, function () { [[300, 262], [180, 318], [420, 318]].forEach(function (p, i) { in28("o" + i, she96({ chew: 1 })); mv73("o" + i, p[0], p[1], 0.8); }); }); opn60("i1", 0, [], cb);
  }
