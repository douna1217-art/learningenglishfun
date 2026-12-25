  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function red41(own, thg, x, y, o) { return gAt(x, y, 1, '<g class="pop28">' + pcd41(own, thg, o) + "</g>"); }

  /* ================= game 1: Trampoline Catch. A helicopter brings a thing; the owner jumps up and catches it ================= */
  function playG1(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [110, 300, 490], Y = 246, G = 292, miss = false, hx = 300, dir = 1, last = 0, K = 0.95, W1 = {};
    world(lwn39() + '<g id="tp"></g><g id="an"></g><g id="he"></g><g id="th"></g><g id="ph"></g><g id="fx" pointer-events="none"></g>');
    function body(w, o) { return gAt(0, 0, K, pic39(w, o || {})) + (W1[w] ? gAt(0, -98, 1, hat41()) : ""); }
    function tramps(k, d) { in28("tp", X.map(function (x, i) { return gAt(x, 316, 1, trp41(i === k ? d : 0)); }).join("")); }
    function animals() { in28("an", O.map(function (w, i) { return btn37g("an" + i, '<g id="am' + i + '">' + body(w) + "</g>" + hitAt(0, -56, 150, 150)); }).join("")); O.forEach(function (w, i) { pos40("an" + i, X[i], G, 1); ends37("an", i, go); }); }
    function own(on) { in28("ph", gAt(300, 31, 1, '<g class="' + (on ? "pop28" : "") + '">' + pcd41(it.w, it.thg, { the: 1, plain: !on, fs: 36 }) + "</g>")); }
    // the helicopter flies slowly from side to side, the thing hangs below it
    function fly(t) { if (my !== run) return; var dt = Math.min(60, t - (last || t)); last = t; if (!paused && !S.busy) { hx += dir * dt * 0.045 * (FAST ? 3 : 1); if (hx > 410) dir = -1; if (hx < 190) dir = 1; place(); } window.requestAnimationFrame(fly); }
    function place() { pos40("hc", hx, 82, 0.62); pos40("tg", hx, HY(), 1); }
    function HY() { return it.thg === "hat" ? 188 : it.thg === "umbrella" ? 208 : 176; }
    function thing() { in28("he", '<g id="hc">' + (dir < 0 ? "" : '<g transform="scale(-1 1)">') + hel41() + (dir < 0 ? "" : "</g>") + "</g>"); in28("th", '<g id="tg">' + '<path d="M0 -' + (HY() - 98) + " V-" + (it.thg === "umbrella" ? 106 : 62) + '"' + s19("#5B6B86", 4) + "/>" + thg41(it.thg) + "</g>"); place(); }
    function ask(pre) { tramps(); animals(); own(0); thing(); S.busy = false; sayAll((pre || []).concat(["q1_" + it.id])); }
    function item() { it = R1[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; hx = 300; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); ask(first && !S.told ? ["i1"] : []); S.told = 1; }
    function off() { run37(T(700), function (u) { pos40("hc", hx + 520 * u * u * dir, 82 - 20 * u, 0.62); }, function () { in28("he", ""); }); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.w, x0 = X[i], y1 = 224, h0 = HY(); SFX.boing(); in28("am" + i, body(w, { arm: "up" }));
      if (ok) { S.over = true; mark(!miss, rcq31(it, "tc-")); ok31("<b>the " + it.w + "’s " + it.thg + "</b>"); own(1); }
      off();
      run37(T(260), function (u) { tramps(i, 20 * Math.sin(u * 3.14)); pos40("an" + i, x0, G + 14 * Math.sin(u * 3.14), 1); }, function () {
        in28("th", '<g id="tg">' + thg41(it.thg) + "</g>"); SFX.whoosh(); var P = put(w, ok), gx = hx;
        run37(T(720), function (u) { var y = G + (y1 - G) * Math.sin(u * 1.57); pos40("an" + i, x0, y, 1); pos40("tg", gx + (x0 + P[0] - gx) * u, h0 + (y + P[1] - h0) * u - 30 * Math.sin(u * 3.14), 1); }, function () { SFX.pop(); ok ? caught(i, P) : oops(i, w, P); });
      });
    }
    // where the thing sits on the animal, from its feet
    function put(w, ok) { return it.thg === "hat" ? [0, { cow: -98, pig: -34, duck: -12 }[w]] : it.thg === "umbrella" ? [{ pig: 38, dog: 0, cow: 44 }[w], { pig: -44, dog: -74, cow: -40 }[w]] : [0, { cow: -122, duck: -88, pig: -100, dog: -96 }[w]]; }
    function land(i, P, cb) { run37(T(620), function (u) { var y = 224 + (G - 224) * u * u; pos40("an" + i, X[i], y, 1); pos40("tg", X[i] + P[0], y + P[1], 1); }, function () { SFX.boing(); run37(T(420), function (u) { var y = G - 34 * Math.sin(u * 3.14); tramps(i, 18 * (1 - u)); pos40("an" + i, X[i], y, 1); pos40("tg", X[i] + P[0], y + P[1], 1); }, function () { tramps(); cb(); }); }); }
    function caught(i, P) {
      say("q1_" + it.id); land(i, P, function () {
        SFX.cheer(); confetti(18); if (it.thg === "hat") { W1.cow = 1; in28("th", ""); }
        // the owner is happy and jumps again and again
        in28("am" + i, body(it.w, { arm: "up" })); hop(i, P, 2, function () { r++; if (r >= R1.length) return last4(); item(); });
      });
    }
    function hop(i, P, n, cb) { if (!n) return cb(); run37(T(620), function (u) { var y = G - 46 * 4 * u * (1 - u); tramps(i, u < 0.15 || u > 0.85 ? 14 : 0); pos40("an" + i, X[i], y, 1); pos40("tg", X[i] + P[0], y + P[1], 1); }, function () { hop(i, P, n - 1, cb); }); }
    function last4() { SFX.cheer(); confetti(40); var W = {}; run37(T(1700), function (u) { O.forEach(function (w, i) { var v = (u * 3 + i * 0.3) % 1; pos40("an" + i, X[i], G - 60 * 4 * v * (1 - v), 1); if (w === it.w) pos40("tg", X[i], G - 60 * 4 * v * (1 - v) + put(w)[1], 1); }); }, function () { later(done, T(300)); }); }
    function oops(i, w, P) {
      miss = true;
      in28("am" + i, body(w, { arm: "up", face: "o" }));
      var exp = function () { say(wrong33("e1_" + it.id + "_" + w), function () { in28("fx", ""); in28("th", ""); hx = 300; ask(); }); };
      if (it.thg === "umbrella") { // the wind takes them up and away, and they fall down again
        SFX.whoosh(); return run37(T(900), function (u) { var y = 224 - 340 * u * u; pos40("an" + i, X[i] + 26 * Math.sin(u * 12), y, 1); pos40("tg", X[i] + P[0] + 26 * Math.sin(u * 12), y + P[1], 1); }, function () { in28("th", '<g id="tg"></g>'); later(function () {
          run37(T(520), function (u) { pos40("an" + i, X[i], -60 + (G + 60) * u * u, 1, 360 * u); }, function () { SFX.boing(); in28("am" + i, body(w, { face: "o" })); in28("fx", strs40(X[i], 130)); tramps(i, 20); later(function () { tramps(); }, T(200)); exp(); }); }, T(250)); }); }
      land(i, P, function () {
        if (it.thg === "hat") { SFX.shut38(); in28("tg", '<g class="wob39">' + hat41() + "</g>"); in28("fx", gAt(X[i] + 78, 178, 1, '<g class="pop28">' + tt9("?", 0, 0, 60, "#7A3FD0", 800) + "</g>")); return later(exp, T(700)); }
        // the toy winds up and rides round and round the wrong animal
        if (it.thg === "duck" && SFX.quack) SFX.quack(); else if (SFX.moo39) SFX.moo39(); var y0 = P[1]; in28("tg", '<g class="shv40">' + thg41(it.thg) + "</g>"); in28("fx", strs40(X[i], G - 150));
        run37(T(1500), function (u) { var a = u * 12.57 - 1.57, m = Math.min(1, u * 4) * (u > 0.85 ? (1 - u) / 0.15 : 1); pos40("tg", X[i] + 62 * Math.cos(a) * m, G + y0 * (1 - m) + (-24 + 22 * Math.sin(a)) * m, 1 - 0.2 * m); pos40("an" + i, X[i] + 5 * Math.sin(u * 60), G, 1); }, function () { pos40("an" + i, X[i], G, 1); }); exp();
      });
    }
    pn31("<b>Tap the owner!</b>", "东西是谁的？点一点它的主人！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item(); window.requestAnimationFrame(fly);
  }

  /* ================= game 2: Runaway Tails. The tails run round and round; the child catches the one with the right owner ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, L = [], AX = [], miss = false, a0 = 0, last = 0, K = 0.86, AY = 236;
    world(lwn39() + '<g id="tb"></g><g id="an"></g><g id="tf"></g><g id="ph"></g><g id="fx" pointer-events="none"></g>');
    function own(on) { in28("ph", gAt(300, 29, 1, '<g class="' + (on ? "pop28" : "") + '">' + pcd41(it.w, "tail", { the: 1, plain: !on, fs: 34 }) + "</g>")); }
    function animals(t, c) { in28("an", it.A.map(function (w, i) { return '<g id="aa' + w + '" transform="translate(' + AX[i] + " " + AY + ') scale(' + K + ')">' + bck41(w, w === it.w ? t : "", c) + "</g>"; }).join("")); }
    function spot(t) { var a = a0 + t.a, y = 222 + 88 * Math.sin(a); return [300 + 236 * Math.cos(a), y + 6 * Math.sin(a * 9 + t.a), y]; }
    function place() { L.forEach(function (t) { if (t.off) return; var p = spot(t), e = $("tl" + t.w), h = $(p[2] > 222 ? "tf" : "tb"); if (!e) return; if (e.parentNode !== h) h.appendChild(e); pos40("tl" + t.w, p[0], p[1], 0.94 + (p[2] - 222) / 820); }); }
    function loop(t) { if (my !== run) return; var dt = Math.min(60, t - (last || t)); last = t; if (!paused && !S.busy) { a0 += dt * 0.00034 * (FAST ? 2 : 1); place(); } window.requestAnimationFrame(loop); }
    function tails() {
      in28("tb", ""); L = it.T.map(function (w) { return { w: w }; }); L = shuffle(L); L.forEach(function (t, i) { t.a = i * 6.283 / L.length; });
      in28("tf", L.map(function (t) { return '<g id="tl' + t.w + '" class="tapc"><g id="ti' + t.w + '">' + run41(t.w) + "</g>" + hitAt(0, -38, 106, 106) + "</g>"; }).join(""));
      L.forEach(function (t) { var e = $("tl" + t.w), f = function (ev) { if (ev && ev.preventDefault && ev.type === "touchstart") ev.preventDefault(); go(t); }; e.addEventListener("pointerdown", f); e.addEventListener("click", f); }); place();
    }
    function ask(pre, keep) { animals(""); own(0); if (!keep) tails(); S.busy = false; sayAll((pre || []).concat(["q2_" + it.w])); }
    function item() { it = R2[r]; var n = it.A.length; AX = n === 1 ? [300] : n === 2 ? [246, 354] : [200, 300, 400]; miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fx", ""); ask(first && !S.told ? ["i2"] : []); S.told = 1; }
    function go(t) {
      if (!can28(my, S)) return; S.busy = true; S.t = Date.now(); hush(); note(""); var ok = t.w === it.w, p = spot(t), ax = AX[it.A.indexOf(it.w)], id = "tl" + t.w; SFX.pop39(); t.off = 1; $("tf").appendChild($(id)); in28("ti" + t.w, '<g class="sqz39">' + run41(t.w, 1) + "</g>");
      if (ok) { S.over = true; mark(!miss, rcq31(it, "rt-")); ok31("<b>the " + it.w + "’s tail</b>"); own(1); }
      later(function () { SFX.whoosh(); arc34(id, [p[0], p[1]], [ax, AY - 6], 90, T(620), function () { rm(id); ok ? right(ax) : wrong(t, ax); }); }, T(220));
    }
    function right(ax) {
      SFX.cheer(); sparkle(ax, AY - 40, true); animals(it.w, "wag41"); say("q2_" + it.w);
      run37(T(900), function (u) { pos40("aa" + it.w, ax, AY - 40 * Math.abs(Math.sin(u * 9.42)), K); }, function () {
        later(function () { r++; if (r >= R2.length) return fin(); item(); }, T(800)); });
    }
    function wrong(t, ax) {
      miss = true;
      animals(t.w, "wag41"); var id = "aa" + it.w;
      if (t.w === "peacock") { SFX.drum ? SFX.drum() : SFX.boing(); run37(T(500), function (u) { pos40(id, ax, AY, K, 4 * Math.sin(u * 40)); }, function () { SFX.boing(); run37(T(500), function (u) { pos40(id, ax, AY + 4 * u, K, 84 * u * u); }, function () { in28("fx", strs40(ax + 60, 150)); say9(t); }); }); return; }
      SFX.zoom40(); run37(T(1500), function (u) { pos40(id, ax + 26 * Math.sin(u * 19), AY - 24 * Math.abs(Math.sin(u * 12.5)), K, 1080 * es39(u)); }, function () { in28("fx", strs40(ax, 116)); }); later(function () { say9(t); }, T(700));
    }
    function say9(t) { say(wrong33("e2_" + it.w + "_" + t.w), function () { in28("fx", ""); SFX.whoosh(); ask(); }); }
    // the last tails find their animals alone; the peacock's tail likes Mo
    function fin() {
      S.over = true; in28("ph", ""); in28("fx", ""); var A = [["pig", 70], ["cat", 178], ["dog", 286], ["cow", 394], ["duck", 506]];
      in28("tb", ""); in28("tf", '<g id="tlx">' + run41("dog") + '</g><g id="tly">' + run41("peacock") + "</g>"); in28("an", A.map(function (q) { return gAt(q[1], 214, 0.86, bck41(q[0], q[0] === "dog" ? "" : q[0], "wag41")); }).join("") + gAt(430, 318, 0.8, mo37())); pos40("tly", 640, 316, 1);
      arc34("tlx", [80, 316], [286, 206], 60, T(900), function () { rm("tlx"); in28("an", A.map(function (q) { return gAt(q[1], 214, 0.86, bck41(q[0], q[0], "wag41")); }).join("") + '<g id="mo9">' + gAt(430, 318, 0.8, mo37()) + "</g>"); SFX.ding(); say("fin2");
        arc34("tly", [620, 316], [430, 300], 50, T(800), function () { rm("tly"); in28("mo9", gAt(430, 292, 0.8, tal41("peacock")) + gAt(430, 318, 0.8, '<g class="chc38">' + mo37() + "</g>")); SFX.cheer(); confetti(40); later(done, T(2300)); }); });
    }
    pn31("<b>Catch the right tail!</b>", "尾巴都跑啦！听一听，看一看，要抓谁的尾巴？", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.w); });
    window.__b = function () { return { can: can28(my, S), X: L.map(function (t) { return spot(t)[0]; }), Y: L.map(function (t) { return spot(t)[1] - 30; }), O: L.map(function (t) { return t.w; }), w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.w }; };
    item(); window.requestAnimationFrame(loop);
  }

  /* ================= game 3: Bubble Submarine. Steer through the pond; at every door one bubble has the right word ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [252, 252], Y = [136, 250], miss = false, p = 0, v = 0.05, last = 0, sx = 100, sy = 190, ty = 190, rot = 0, B = [], dive = false, dx = 760;
    world('<g id="wt"></g><g id="dr"></g><g id="bb"></g><g id="sb"></g><g id="se"></g><g id="wd"></g><g id="fx" pointer-events="none"></g>' + '<rect id="stp" width="600" height="330" fill="#fff" fill-opacity="0" pointer-events="none"/>');
    function place() { pos40("sm", sx, sy, 0.86, rot); }
    function sub(o) { in28("sb", '<g id="sm">' + sbm41({ o: o }) + "</g>"); place(); }
    function steer(e) { if (!dive || paused || my !== run) return; var q = $("sv").getBoundingClientRect(), c = e.touches ? e.touches[0] : e; if (!c) return; ty = Math.max(60, Math.min(262, (c.clientY - q.top) / q.width * 600)); S.st = 1; }
    ["pointerdown", "pointermove", "touchstart", "touchmove"].forEach(function (n) { $("sv").addEventListener(n, steer, { passive: true }); });
    function loop(t) {
      if (my !== run) return; var dt = Math.min(60, t - (last || t)); last = t;
      if (!paused) { p += dt * v * (FAST ? 5 : 1); in28("wt", wtr41(p));
        if (dive) { sy += (ty - sy) * Math.min(1, dt * 0.006 * (FAST ? 5 : 1)); rot = Math.max(-16, Math.min(16, (ty - sy) * 0.3)); place();
          B.forEach(function (b) { if (b.p) return; b.x -= dt * v * (FAST ? 5 : 1); pos40("ab" + b.i, b.x, b.y + 6 * Math.sin(b.x / 30), 1); if (Math.abs(b.x - sx - 30) < 56 && Math.abs(b.y - sy) < 48) { b.p = 1; SFX.pop39(); sparkle(b.x, b.y); rm("ab" + b.i); S.n = (S.n || 0) + 1; } }); } }
      window.requestAnimationFrame(loop);
    }
    // about three seconds of free diving, with air bubbles to catch, then the door comes
    function dive3(cb) {
      S.busy = true; dive = true; v = 0.2; dx = 760; in28("se", ""); in28("wd", ""); in28("dr", ""); in28("fx", ""); $("sv").style.touchAction = "none";
      panel.querySelector(".task").innerHTML = "<b>Steer the submarine!</b><small>手指上下移动，开潜水艇，撞破气泡，跟着湿脚印走！</small>"; note("");
      B = [0, 1, 2, 3, 4, 5].map(function (i) { return { i: i, x: 380 + i * 120, y: [100, 220, 150, 70, 240, 160][(i + r * 2) % 6] }; }); in28("bb", B.map(function (b) { return '<g id="ab' + b.i + '" transform="translate(' + b.x + " " + b.y + ')">' + bbl41(20) + "</g>"; }).join(""));
      later(function () { dive = false; $("sv").style.touchAction = ""; in28("bb", ""); in28("dr", '<g id="dd">' + dor41(["map", "waves", "boat", "swims"].indexOf(it.id)) + "</g>"); var y0 = sy; run37(T(900), function (u) { v = 0.2 * (1 - u) + 0.01; dx = 760 - 278 * es39(u); pos40("dd", dx, 194, 1); sy = y0 + (190 - y0) * es39(u); rot = 0; place(); }, function () { v = 0; cb(); }); }, T(3400));
    }
    // the sentence with a box for the missing word, or complete
    function sent(full, y) {
      var fs = 36, a = it.a, b = it.b, W = it.ans, wa = a ? wd20(a, fs) + 13 : 0, g = full ? wd20(W, fs) : 96, wb = wd20(b, fs) + 13, w = wa + g + wb + 40, x = -w / 2 + 20, h = R30(-w / 2, -31, w, 62, 14, "#fff", full ? "#1F9E5A" : K19, 5), tx = function (t, x, c) { return '<text x="' + x + '" y="13" font-size="' + fs + '" font-weight="800" fill="' + c + '" style="font-family:Fredoka,sans-serif">' + t + "</text>"; };
      S.gp = [300 + x + wa + g / 2, 34]; h += a ? tx(a, x, K19) : ""; h += full ? tx(it.own, x + wa, it.s ? K41.own[1] : K19) + (it.s ? tx("’s", x + wa + wd20(it.own, fs), K41.ap) : "") : R30(x + wa, -23, g, 46, 9, "#FFF3B0", "#E08A00", 4);
      return in28("se", gAt(300, 34, 1, (full ? '<g class="pop28">' : "<g>") + h + tx(b, x + wa + g + 13, full && it.s ? K41.thg[1] : K19) + "</g>"));
    }
    function words() { in28("wd", O.map(function (t, i) { return btn40("wb" + i, X[i], Y[i], '<g class="bobp34" style="animation-delay:-' + i * 0.3 + 's">' + wbb41(t, 53) + "</g>", 112, 112); }).join("")); O.forEach(function (t, i) { ends37("wb", i, go); }); }
    function ask(pre) { sent(0); words(); panel.querySelector(".task").innerHTML = "<b>Which bubble fits?</b> Tap it!<small>看看门上的图，句子里少了哪一个？点一个泡泡！</small>"; S.busy = false; sayAll((pre || []).concat(["q3_" + it.id])); }
    function item() { it = R3[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); sub(); if (r === 0 && first) say("i3"); dive3(function () { ask(r === 0 ? ["i3b"] : []); }); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var t = O[i], ok = t === it.ans; SFX.plop34(); in28("wd", gAt(X[1 - i], Y[1 - i], 1, wbb41(O[1 - i], 53))); in28("fx", '<g id="fy">' + wbb41(t, 53) + "</g>");
      if (ok) { S.over = true; mark(!miss, rcq31(it, "bs-")); }
      run37(T(560), function (u) { var e = es39(u); pos40("fy", X[i] + (S.gp[0] - X[i]) * e + 14 * Math.sin(u * 9), Y[i] + (S.gp[1] - Y[i]) * e, 1 - 0.3 * u); }, function () { ok ? open() : boom(t); });
    }
    function open() {
      SFX.pop39(); SFX.ding(); in28("fx", ""); in28("wd", ""); sent(1); ok31("<b>" + it.vt.replace("'", "’") + "</b>"); sparkle(S.gp[0], S.gp[1], true); var out = 0;
      function nx() { if (++out === 2) { r++; if (r >= R3.length) { SFX.cheer(); confetti(30); v = 0.02; return later(done, T(900)); } sx = 100; item(); } }
      later(function () { say("s3_" + it.id, function () { later(nx, T(200)); }); }, T(150));
      later(function () { SFX.eng40(); run37(T(700), function (u) { pos40("dd", dx, 194 - 330 * es39(u), 1); }, function () { SFX.whoosh(); run37(T(1200), function (u) { v = 0.25; sx = 100 + 600 * u * u; place(); }, function () { sx = -120; v = 0.2; if (r + 1 >= R3.length) sx = -200; run37(T(500), function (u) { sx = -120 + 220 * u; place(); }, nx); }); }); }, T(1500));
    }
    // the wrong bubble grows and grows and bounces the submarine back
    function boom(t) {
      miss = true; SFX.boing(); var g = S.gp; run37(T(700), function (u) { in28("fx", '<g id="fy">' + wbb41(t, 53) + "</g>"); pos40("fy", g[0] + (250 - g[0]) * u, g[1] + (186 - g[1]) * u, 0.7 + 1.5 * u); }, function () {
        SFX.bang40(); sub(1); run37(T(900), function (u) { sx = 100 - 210 * Math.sin(u * 3.14); rot = -720 * es39(u); place(); pos40("fy", 250 + 10 * Math.sin(u * 40), 186, 2.2 + 0.1 * Math.sin(u * 40)); }, function () { sx = 100; rot = 0; sub(1); in28("fx", ""); SFX.pop39(); sparkle(250, 186, true); sent(0); say(wrong33("e3_" + it.id), function () { sub(); ask(); }); }); });
    }
    pn31("<b>Steer the submarine!</b>", "手指上下移动，开潜水艇！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), dive: dive, X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q3_" + it.id, pops: S.n || 0, sy: sy }; };
    item(); window.requestAnimationFrame(loop);
  }

  /* ================= game 4: My Upside-Down Film. Pick who acts, then the title; the wrong title turns the scene over ================= */
  function own41() { return my17.e && my17.e.length === 4 ? my17.e : ["dog", "pig", "duck", "cow"]; }
  function playG4(r, done, first) {
    var it = R4[r]; if (r === 0 || !my17.e) my17.e = [];
    pick37({ t: ["4. My Upside-Down Film · " + (r + 1) + " / 4", "我的颠倒小电影", "<b>You are the film director!</b> Who is in the film? Pick one!", "你是导演！选一个，让谁来表演？"], k: "pwho", O: it.A, X: [166, 434], w: 220, h: 236, y: 172, bg: '<rect width="600" height="330" fill="#3B4A86"/><path d="M300 -40 L60 330 H540Z" fill="#6477BC"/><rect y="286" width="600" height="44" fill="#8A5A34"/>', pic: function (v) { return gAt(0, 56, /^(farmer|teacher)$/.test(v) ? 1.4 : 1.3, pic39(v, { arm: "up" })) + tt9(v, 0, 101, 38, K19, 800); }, say: function (v) { return "w_" + v; }, cb: function (w) { film41(r, w, done); } });
    if (r === 0 && first) sayAll(["i4", "pwho"]);
  }
  function film41(r, w, done) {
    run++; var my = run, it = R4[r], S = { busy: true }, miss = false, X = [152, 448], Y = 290, i4 = D.G4.indexOf(it), A = w + "’s " + it.thg, B = it.thg + "’s " + w, O = shuffle([A, B]), sk = "s4_" + it.id + "_" + w;
    title(GAMES[3], (r + 1) + " / 4"); world('<g id="bg"></g><g id="cd"></g><g id="cl"></g><g id="fx" pointer-events="none"></g>');
    var fs4 = Math.min(30, 30 * 258 / Math.max(phw41(w, it.thg, { the: 1, fs: 30 }), phw41(it.thg, w, { the: 1, fs: 30 }))); function pt(t) { return t === A ? [w, it.thg] : [it.thg, w]; }
    function cards() { in28("cd", O.map(function (t, i) { var q = pt(t); return btn40("tc" + i, X[i], Y, pcd41(q[0], q[1], { the: 1, plain: 1, fs: fs4, w: 284 }), 290, 78); }).join("")); O.forEach(function (t, i) { ends37("tc", i, go); }); }
    function photo() { in28("bg", '<rect width="600" height="330" fill="#3B4A86"/>' + frm41(cin41(i4, w, ""), 300, 126, 0.68)); cards(); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.pop39(); var t = O[i], q = pt(t), ok = t === A; in28("cd", gAt(X[i], Y, 1, '<g class="pop28">' + pcd41(q[0], q[1], { the: 1, plain: 1, fs: fs4, w: 284 }) + "</g>"));
      if (ok) { S.over = true; mark(!miss, rcq31({ id: it.id, tag: it.tag, q: "The " + w + " " + it.act + " the " + it.thg + ". Which title fits?", opts: ["the " + A, "the " + B], ans: "the " + A, vt: "The " + w + " is the owner: the " + A + "." }, "uf-")); ok31("<b>the " + A + "</b>"); my17.e = my17.e.slice(0, r).concat([w]); } else miss = true;
      in28("cl", gAt(300, 150, 1.25, '<g class="pop28">' + clp40(1) + "</g>")); later(function () { in28("cl", gAt(300, 150, 1.25, clp40(0))); SFX.shut38(); }, T(420));
      later(function () { in28("cl", ""); in28("cd", ""); in28("bg", '<g class="pop28">' + cin41(i4, w, ok ? "go" : "up") + "</g>"); in28("fx", red41(q[0], q[1], 300, 30, { the: 1, fs: 34 })); snd41(i4, ok); }, T(950));
      if (ok) return say("act", function () { var t0 = Date.now(); say("p4_" + it.id + "_" + w, function () { later(function () { if (r + 1 >= R4.length) return show41(done); playG4(r + 1, done, false); }, Math.max(T(500), T(3800) - (Date.now() - t0))); }); });
      later(function () { SFX.boing(); later(function () { say(wrong33("e4_" + it.id + "_" + w), function () { in28("fx", ""); photo(); S.busy = false; say(sk); }); }, T(900)); }, T(950));
    }
    photo(); S.busy = false; pn31("<b>Which title fits the picture?</b> Tap it!", "看看剧照，哪个片名才对？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say(sk); }); sayAll(r === 0 ? [sk, "i4b"] : [sk]);
    window.__d = function () { return { can: can28(my, S), id: it.id, O: O, w: A, X: X, Y: Y, r: r, over: S.over, n: sk }; };
  }
  function snd41(i, ok) { if (!ok) return; if (i === 0) [880, 1100, 880, 1100].forEach(function (f, k) { beepX(f, k * 0.14, 0.12, "triangle"); }); else if (i === 1) SFX.chime(); else if (i === 2) SFX.spl34(); else SFX.yawn34(); }
  // the film music: a small tune of our own
  var MU41 = [64, 0, 67, 0, 72, 0, 67, 0, 69, 0, 72, 0, 67, 0, 0, 0, 65, 0, 69, 0, 72, 0, 69, 0, 67, 0, 64, 0, 60, 0, 0, 0];
  function mus41(i) { var h = function (n) { return 440 * Math.pow(2, (n - 69) / 12); }; if (MU41[i]) beepX(h(MU41[i]), 0, 0.05, "triangle"); if (i % 4 === 0) beepX(h([48, 55, 53, 55, 53, 48, 55, 48][i / 4]), 0, 0.06, "triangle"); }
  function show41(done) {
    run++; var my = run, E = own41(); gtitle.innerHTML = "<b>🎬 My Upside-Down Film</b><span>我的颠倒小电影</span>"; window.__d = null; window.__f = 0;
    world('<g id="fr"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Enjoy your own film!</b>", "请欣赏你自己导演的小电影！"); in28("fr", R30(0, 0, 600, 330, 0, "#14264F") + R30(60, 60, 480, 206, 20, "#FFD84D", "#8A5A08", 8) + tt9("My Upside-", 300, 146, 66, K19, 800) + tt9("Down Film", 300, 226, 72, "#C2263F", 800));
    function card(i, u) { var g = D.G4[i].thg; return red41(u ? g : E[i], u ? E[i] : g, 300, 30, { the: 1, fs: 34 }); }
    say("film", function () {
      var over = false; (function beat(i) { if (over || my !== run) return; if (!FAST) mus41(i % 32); later(function () { beat(i + 1); }, T(250)); })(0);
      (function next(i) {
        if (i === 4) return oops(0); var t = Date.now(); in28("fr", '<g class="pop28">' + cin41(i, E[i], "go") + "</g>" + card(i)); window.__f = i + 1; say("p4_" + D.G4[i].id + "_" + E[i], function () { later(function () { next(i + 1); }, Math.max(T(300), T(3600) - (Date.now() - t))); });
      })(0);
      function oops() { SFX.boing(); panel.querySelector(".task").innerHTML = "<b>Oops! The film is upside down!</b><small>哎呀，放反了！</small>"; run37(T(700), function (u) { var e = $("fr"); if (e) e.setAttribute("transform", "rotate(" + 180 * es39(u) + " 300 165)"); }, function () { say("oops", function () { $("fr").removeAttribute("transform"); funny(0); }); }); }
      function funny(i) { if (i === 4) { over = true; SFX.cheer(); confetti(50); return later(function () { end41(done); }, T(1300)); } in28("fr", '<g class="pop28">' + cin41(i, E[i], "up") + "</g>" + card(i, 1)); window.__f = i + 5; SFX.boing(); var t = Date.now(); say("u4_" + D.G4[i].id + "_" + E[i], function () { later(function () { funny(i + 1); }, Math.max(T(200), T(2300) - (Date.now() - t))); }); }
    });
  }

  /* ---------- the clues: one tap each, then an animal says: Not my ...! ---------- */
  function clu41(n, bg, P, h, en, zh, ok, who, says, cb) {
    run++; var my = run, d = 0, open = false; cT31("Clue " + (n + 1), "线索" + "一二三"[n]); world('<g id="bg">' + bg + '</g><g id="tp" class="tapc pk10">' + h + hitAt(P[0], P[1], 280, 230) + '</g><g id="ex"></g><g id="fx" pointer-events="none"></g>');
    pn31(en, zh); say("c" + (n + 1)); $("tp").addEventListener("click", function () { if (my !== run || locked() || d) return; d = 1; hush(); SFX.chime(); ok(); sayAll([n === 2 ? "c3s" : "", "c" + (n + 1) + "b"], function () {
      SFX.pop(); in28("ex", gAt(478, 318, 1.6, '<g class="wob39">' + pic39(who, { arm: "up" }) + "</g>") + gAt(478, 74, 1, '<g class="pop28">' + bub40(says, 0, 0, 27) + "</g>")); panel.querySelector(".task").innerHTML = "<b>The " + who + " says: " + says + "</b>"; say("c" + (n + 1) + "m", function () { open = true; nx32(cb); }); }); });
    window.__q = function () { return { can: my === run && !d, P: P, open: open }; };
  }
  function pth41() { return lwn39() + [[40, 320, 60], [110, 300, 70], [540, 262, 60]].map(function (q) { return gAt(q[0], q[1], 0.7, '<g transform="rotate(' + q[2] + ')">' + prt41() + "</g>"); }).join(""); }
  function clue1(cb) { clu41(0, pth41(), [200, 230], '<g id="ft"><g class="bobp34">' + gAt(200, 268, 1.7, prt41()) + "</g></g>", "<b>What is this?</b> Tap it!", "地上有一个湿湿的脚印！点一点，看清楚！", function () { in28("ft", gAt(186, 176, 1.02, '<g class="pop28">' + mag39(gAt(0, 16, 3.3, prt41())) + "</g>")); }, "duck", "Not my foot!", cb); }
  function clue2(cb) { var rope = '<path d="M20 96 Q190 122 360 96"' + s19("#8A5A2E", 5) + ' fill="none"/><path d="M20 80 V300 M360 80 V300"' + s19("#6B4423", 12) + "/>", tw = function (c, d) { return '<g class="' + c + '">' + gAt(190, 178, 1.7, twl41()) + "</g>" + R30(140, 96, 12, 26, 4, "#FFD84D", "#8A5A08", 3) + R30(230, 96, 12, 26, 4, "#FFD84D", "#8A5A08", 3) + (d ? [[150, 268], [186, 284], [222, 266]].map(function (q) { return '<path d="M' + q[0] + " " + q[1] + ' q-9 14 0 18 q9 -4 0 -18Z" fill="#4AA8D8"' + s19("#2F86B8", 3) + "/>"; }).join("") : ""); }; clu41(1, pth41() + rope, [190, 190], '<g id="tw">' + tw("bobp34") + "</g>", "<b>What is this?</b> Tap it!", "池塘边的绳子上挂着什么？点一点！", function () { in28("tw", tw("", 1)); SFX.spl34(); }, "pig", "Not my towel!", cb); }
  function clue3(cb) { var f = function (o) { return foam41([[150, 250, 34], [205, 262, 30], [250, 246, 36], [180, 206, 32], [226, 196, 30]]) + (o ? note19(150, 140, "#E5533D", 1.9) + note19(212, 112, "#2F6FD6", 1.9) + note19(262, 150, "#8C5BD9", 1.9) : note19(200, 140, "#8C5BD9", 1.5)); }; clu41(2, pnd41(), [200, 200], '<g id="bu"><g class="bobp34">' + f(0) + "</g></g>", "<b>Who sings in the bubbles?</b> Tap them!", "泡泡里有人在唱歌！点一点！", function () { in28("bu", '<g class="wob39">' + f(1) + "</g>"); [523, 659, 587, 784].forEach(function (q, i) { beepX(q, i * 0.2, 0.18, "triangle"); }); }, "dog", "Not my song!", cb); }
  function clue31(i, cb) { return [clue1, clue2, clue3][i](cb); }

  /* ---------- the end: a guess, three bubbles, the frog in the cup, two name plates ---------- */
  function nm41() { return nam41(); }
  function end41(done) {
    run++; var my = run, st = 0, open = false, N = nm41(), X = [], Y = [], O = [], ans = "", gs = "duck", left = [0, 1, 2]; window.__q = null; gtitle.innerHTML = "<b>🏆 Where is the cup?</b><span>金杯在哪儿？</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    world('<g id="bg"></g><g id="lf"></g><g id="tp"></g><g id="fx" pointer-events="none"></g>');
    function opts(L, xs, y, card, w, h, a, f) { O = L; X = xs; Y = Array.isArray(y) ? y : L.map(function () { return y; }); ans = a; in28("tp", L.map(function (t, i) { return btn40("o" + i, X[i], Y[i], card(t, i), w, h); }).join("")); L.forEach(function (t, i) { ends37("o", i, function () { if (my !== run || locked() || st % 2) return; st++; hush(); note(""); f(t, i); }); }); }
    in28("bg", pnd41({ night: 1 })); pn31("<b>Who has the cup?</b> Tap a picture!", "谁拿了金杯？你猜一猜！点一张照片！");
    opts(SU41, [112, 300, 488], 170, function (t) { return gAt(0, 0, 1.3, sus41(t)); }, 160, 200, "duck", function (t, i) { gs = my17.gs = t; SFX.chime(); in28("tp", SU41.map(function (q, k) { return gAt([112, 300, 488][k], 170, 1.3, (k === i ? '<g class="pop28">' : "<g>") + sus41(q, { on: k === i }) + "</g>"); }).join("")); say("g1", bubbles); }); say("g0");
    /* three big bubbles over the cup */
    var BP = [[222, 116], [300, 74], [378, 116]];
    function cup(o) { return gAt(300, 316, 1, frc41(Object.assign({ name: N }, o))); }
    function bubbles() { st = 2; task("Pop the bubbles!", "池塘里好多泡泡！点一点，把大泡泡戳破！"); in28("lf", cup({ hid: 1 }) + [[150, 170, 12], [450, 200, 14], [120, 226, 9], [482, 140, 10]].map(function (b) { return gAt(b[0], b[1], 1, bbl41(b[2])); }).join("") + note19(140, 120, "#FFD84D", 1.5) + note19(462, 100, "#FF9DB5", 1.5)); show3(); say("g2"); }
    function show3() { opts(left.slice(), left.map(function (k) { return BP[k][0]; }), left.map(function (k) { return BP[k][1]; }), function (k) { return '<g class="bobp34" style="animation-delay:-' + k * 0.25 + 's">' + bbl41(46) + "</g>"; }, 104, 104, left[0], function (k) { SFX.pop39(); SFX.plop34(); sparkle(BP[k][0], BP[k][1], true); left = left.filter(function (q) { return q !== k; }); st = 2; if (left.length) return show3(); st = 3; in28("tp", ""); O = []; later(frog, T(500)); }); }
    function frog() { in28("lf", cup({ sing: 1 }) + note19(180, 90, "#FFD84D", 1.6) + note19(420, 80, "#FF9DB5", 1.6)); SFX.rib39(); task("La, la, la! Oh! Hello!", "咦，是谁在金杯里？"); confetti(24); say("f1", function () { in28("lf", cup({}) + gAt(100, 250, 1, sus41(gs))); task("Surprise! It was the little frog!", "没想到吧！原来是一只小青蛙，在金杯里洗澡！"); say("g_" + gs, hey); }); }
    function mag(o) { return gAt(108, 322, 1.35, pie39(o)); }
    function hey() { SFX.squeak && SFX.squeak(); in28("lf", cup({}) + mag({ arm: "up", face: "o" }) + gAt(150, 120, 1, '<g class="pop28">' + bub40("That is my cup!", 0, 0, 27) + "</g>")); task("Hey! That is my cup!", "小喜鹊来找自己的金杯了！"); say("h1", function () { in28("lf", cup({ sing: 1 }) + mag({ face: "" }) + gAt(452, 96, 1, '<g class="pop28">' + bub40(N + "?", 0, -34, 27, -30) + "</g>") + gAt(452, 122, 1, '<g class="pop28">' + tub41x() + "</g>")); task(N + " is the name of my bathtub!", "金杯上只写着 " + N + "，小青蛙以为这是浴缸的名字！"); say("f2_" + N, plates); }); }
    function tub41x() { return gAt(0, 74, 0.62, tub41({})); }
    function plates() { st = 4; in28("lf", cup({})); task("Which sign shows the owner?", "帮帮小喜鹊！哪块牌子能说明金杯是谁的？点一点！"); opts(shuffle([N, N + "’s cup"]), [108, 492], 236, function (t) { return '<g class="bobp34">' + (t === N ? pcd41(N, "", { ap: 0, plain: 1, fs: 38, w: 184 }) : pcd41(N, "cup", { plain: 1, fs: 34, w: 184 })) + "</g>"; }, 196, 90, N + "’s cup", plate); say("p_" + N); }
    function plate(t) {
      in28("tp", ""); if (t === N) { SFX.boing(); in28("lf", gAt(300, 316, 1, '<g class="wob39">' + frc41({ sing: 1, name: N }) + "</g>") + gAt(108, 210, 1, '<g class="pop28">' + bub40("My bathtub!", 0, 0, 27, 40) + "</g>") + gAt(492, 322, 1.3, pie39({ face: "sad" }))); return later(function () { say(wrong33("e5_" + N), plates); }, T(700)); }
      SFX.ding(); ok31("<b>" + N + "’s cup</b>"); in28("lf", cup({}) + gAt(492, 322, 1.3, '<g class="hop38">' + pie39({ arm: "up", face: "happy" }) + "</g>") + '<g id="pq">' + plq41(N, "cup", { fs: 32 }) + "</g>"); run37(T(700), function (u) { pos40("pq", 108 + 192 * u, 236 - 6 * u, 1); }, function () { SFX.chime(); sparkle(300, 226, true); confetti(16); say("v_" + N, sad); });
    }
    function sad() { task("Oh! Sorry!", "小青蛙知道错了。可是，去哪儿洗澡呢？"); in28("lf", gAt(398, 318, 0.86, cup40(N, { g: 1 }) + gAt(0, -72, 1, plq41(N, "cup", { fs: 26 }))) + gAt(536, 322, 1.05, pie39({ arm: "up", face: "happy" })) + gAt(180, 320, 1.7, '<g class="brt38">' + pic39("frog", {}).replace("M-17 -57 Q0 -38 17 -57", "M-13 -46 Q0 -58 13 -46") + "</g>") + gAt(196, 104, 1, '<g class="pop28">' + bub40("Oh! Sorry!", 0, 0, 28) + "</g>")); say("f3", bath); }
    function bath() { st = 6; task("Which sign fits the bath?", "Mia 和 Mo 搬来一个真正的浴缸！该挂哪块牌子？点一点！"); in28("lf", gAt(300, 318, 1.12, tub41({})) + gAt(150, 318, 1.15, kid40("Mia", { arm: "up" })) + gAt(446, 318, 0.9, mo37()) + gAt(540, 320, 1.25, pic39("frog", {}))); opts(shuffle(["frog", "bath"]), [150, 450], 74, function (t) { return '<g class="bobp34">' + pcd41(t, t === "frog" ? "bath" : "frog", { the: 1, plain: 1, fs: 32, w: 264 }) + "</g>"; }, 276, 92, "frog", tub); say("h3"); }
    function tub(t) {
      in28("tp", ""); if (t !== "frog") { SFX.boing(); in28("lf", gAt(300, 318, 1, wrp41("wob39", gAt(0, 0, 1.7, pic39("frog", { face: "o", arm: "up" })) + gAt(0, -128, 1.05, tub41({}) + fac41(0, -36, 1.1)))) + gAt(90, 318, 1.15, kid40("Mia", { face: "o" })) + gAt(510, 318, 0.9, mo37())); return later(function () { say(wrong33("e5_bath"), bath); }, T(700)); }
      SFX.fanfare(); confetti(50); ok31("<b>the frog’s bath</b>"); task("The frog’s bath!", "小青蛙有自己的浴缸啦！"); in28("lf", gAt(300, 318, 1.35, tub41({ who: gAt(0, -58, 1.05, wrp41("brt38", pic39("frog", { arm: "up" }))), sign: gAt(0, -34, 1, pcd41("frog", "bath", { the: 1, fs: 24 })) })) + gAt(84, 318, 1.2, kid40("Mia", { arm: "up" })) + gAt(510, 318, 0.95, '<g class="hop38">' + mo37() + "</g>")); sparkle(300, 150, true);
      say("f4", function () { SFX.cheer(); say("b4", function () { if (my !== run) return; open = true; nextBtn(function () { song37(done); }, "Surf and sing ▶ <small>一起冲浪唱歌</small>", true); }); });
    }
    window.__p = function () { return { can: my === run && st % 2 === 0 && O.length > 0 && !open, open: open, X: X, Y: Y, O: O, w: ans, st: st, n: st, left: left.length }; };
  }
