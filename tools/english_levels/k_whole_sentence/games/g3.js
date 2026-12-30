  /* ================= game 3: The Spyglass. Dark garden; the round glass shows the photos; one must hear who and what ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g103(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [104, 300, 496], Y = [172, 172, 172], p = { x: 300, y: 150, tx: 300, ty: 150 }, held = 0, dn = null, mvd = 0, L = null, lit = -1, C = 0;
    world('<g pointer-events="none"><g id="dk">' + dk103() + '</g><clipPath id="gl103"><circle id="gc" cx="300" cy="150" r="104"/></clipPath><g clip-path="url(#gl103)"><g id="br"></g></g><g id="gs"></g></g>' + [0, 1, 2].map(function (i) { return '<g id="t' + i + '" class="tapc">' + hitAt(X[i], 172, 184, 200) + "</g>"; }).join("") + lay59(["fx", "sc", "tg", "st", "sf"])); in28("st", bar69(6 + r));
    in28("gs", '<g id="gg">' + glo103() + "</g>");
    function pic(v) { var q = it.P[v]; return pho103(q[0], PJ103[q[1]]); }
    function photos(tw, h) { in28("br", R30(0, 0, 600, 334, 0, "#FFE9A8") + '<path d="M-4 240 Q300 214 604 240 V336 H-4Z" fill="#9BCB72"/>' + lin103(it.A.map(function (v, i) { return gAt(X[i], 170, 1, (i === tw ? '<g class="spn103">' : "<g>") + pic(v) + (i === tw ? h || "" : "") + "</g>") + clp103(94).replace("<rect", '<rect transform="translate(' + X[i] + ' 0)"'); }).join(""))); }
    function item() { it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / 3"); note(""); in28("sc", ""); in28("tg", ""); in28("fx", ""); S.X = X; S.Y = Y; photos(); p.x = p.tx = [300, 200, 400][r]; p.y = p.ty = [292, 296, 296][r]; put(); fly(); ask(); }
    function ask() { S.busy = false; ask103(my, S, [sy103(it.s)]); }
    function put() { $("gc").setAttribute("cx", p.x); $("gc").setAttribute("cy", p.y); mv73("gg", p.x, p.y, 1); lit = -1; X.forEach(function (x, i) { if (Math.abs(p.x - x) < 46 && Math.abs(p.y - 172) < 46) lit = i; }); }
    function fly() { if (L) L.on = 0; L = lop55(function (g, h) { if (!$("gg")) { h.on = 0; return; } var dx = p.tx - p.x, dy = p.ty - p.y, l = Math.sqrt(dx * dx + dy * dy), v = Math.min(l, Math.max(6, l * 0.24) * (FAST ? 4 : 1)); if (l > 0.5) { p.x += dx / l * v; p.y += dy / l * v; put(); } }); }
    function lead(q) { p.tx = Math.max(60, Math.min(540, q[0])); p.ty = Math.max(110, Math.min(270, q[1])); }
    // drag: the glass follows; a tap on a dark photo: the glass goes there; a tap on the photo in the light: this one
    drg97(my, function (q) { if (!can28(my, S)) return; held = 1; dn = q; mvd = 0; }, function (q) { if (!held || !can28(my, S)) return; if (Math.abs(q[0] - dn[0]) + Math.abs(q[1] - dn[1]) > 12) mvd = 1; if (mvd) lead(q); }, function (ok, q) { if (!held) return; held = 0; if (!ok || !can28(my, S)) return; var i, b = -1; for (i = 0; i < 3; i++) if (Math.abs(q[0] - X[i]) < 92 && Math.abs(q[1] - 172) < 100) b = i; if (mvd) { if (b >= 0) { p.tx = X[b]; p.ty = 172; } return; } if (b < 0) return lead(q); if (b === lit) return tap(b); SFX.whoosh(); p.tx = X[b]; p.ty = 172; });
    function tap(i) { S.busy = true; hush(); note(""); SFX.tap97(); p.x = p.tx = X[i]; p.y = p.ty = 172; put(); var v = it.A[i], ok = v === it.w; if (ok) { mark(!miss, rcq55(it, "ke-")); yes103(it); right(i); } else { miss = true; no103(); wrong(i, v); } }
    function wrong(i, v) { SFX.spl103(); photos(i); later(function () { photos(-1); in28("fx", gAt(X[i], 172, 1, '<g class="pop69">' + [[-60, -50, 13, "#E5324E"], [62, 40, 15, "#E5324E"], [-66, 48, 10, "#2F7FD9"], [58, -58, 9, "#FFD23F"], [-40, 74, 8, "#E5324E"], [72, -8, 8, "#2F7FD9"]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="' + q[3] + '"' + s19(K19, 3) + "/>"; }).join("") + "</g>")); say(it.X[v], function () { in28("fx", ""); ask(); }); }, T(700)); }
    function right(i) {
      var n = wait60(2, function () { later(function () { r++; r < R3.length ? item() : last(); }, T(700)); }), q = it.P.ok, j = PJ103[q[1]], x = { paint: 270, lamp: 250, sweep: 240 }[j]; confetti(14); SFX.cho102();
      later(function () {
        SFX.whoosh(); if (L) L.on = 0;
        if (j === "sweep") in28("sc", rom103(gAt(290, 312, 1.5, wrk102(q[0], j, {}))));
        else { in28("sc", site(j === "paint" ? 5 : 8, 0, gAt(x, 320, 1.12, wrk102(q[0], j, {})))); later(function () { if (S.over || !$("sc")) return; SFX.ham102(); in28("sc", site(8 + r, 1, gAt(x, 320, 1.12, wrk102(q[0], "jump", {})))); }, T(2300)); }
        in28("tg", tag103(sen103(it), 160, 62, 0.95)); say("a3_" + it.id, n); later(function () { fst69(6 + r, x, 200, n); }, T(j === "sweep" ? 500 : 2500));
      }, T(420));
    }
    // the tree house at dusk with the list of the evening jobs: the door and the lamp come to the house when the job is done
    function site(n, dn, h) { return sit103({ t: "eve", n: n, lit: n > 8, h: gAt(130, 320, 1, R30(-50, -92, 100, 78, 6, "#fff", K19, 5) + '<path d="M-30 -72 H8 M-30 -54 H8 M-30 -36 H8"' + s19("#B4BFD0", 6) + "/>" + [0, 1, 2].map(function (k) { return k < r + dn ? '<path d="M18 ' + (-74 + k * 18) + ' l6 7 l12 -14" fill="none"' + s19("#1F9D57", 6) + "/>" : ""; }).join("") + '<path d="M0 -14 V4"' + s19(K19, 9) + "/>") + h }); }
    function last() { S.busy = S.over = true; if (L) L.on = 0; in28("tg", ""); in28("sc", sit103({ t: "eve", n: 10, lit: 1, h: ["bear", "rabbit", "frog", "monkey"].map(function (w, i) { return gAt(80 + i * 76, 322, 0.94, wrk102(w, "jump", { off: i * 0.2 })); }).join("") })); SFX.fanfare(); confetti(30); later(done, T(1500)); }
    pnl103("用手指移动望远镜，看看照片。照片亮了，再点一下，就选它！", my, S);
    window.__c = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id, lit: lit >= 0 ? it.A[lit] : "", still: Math.abs(p.x - p.tx) + Math.abs(p.y - p.ty) < 1 }); };
    item();
  }
  function open3g103(cb) {
    var A = [["bear", "carry"], ["monkey", "climb"], ["rabbit", "dig"]], X = [104, 300, 496]; world('<g pointer-events="none">' + dk103() + '<clipPath id="gl103"><circle id="gc" cx="80" cy="172" r="104"/></clipPath><g clip-path="url(#gl103)">' + R30(0, 0, 600, 334, 0, "#FFE9A8") + '<path d="M-4 240 Q300 214 604 240 V336 H-4Z" fill="#9BCB72"/>' + lin103(A.map(function (q, i) { return gAt(X[i], 170, 1, pho103(q[0], q[1])); }).join("")) + '</g><g id="gg">' + glo103() + "</g></g>" + lay59(["st"])); in28("st", bar69(6));
    run103(T(6500), function (u) { var x = 300 - 200 * Math.cos(u * 9.42), y = 172 + 14 * Math.sin(u * 14); if ($("gc")) { $("gc").setAttribute("cx", x); $("gc").setAttribute("cy", y); } mv73("gg", x, y, 1); }, null); opn60("i3", 2, [], cb);
  }
