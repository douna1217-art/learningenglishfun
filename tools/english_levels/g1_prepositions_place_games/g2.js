  /* ================= game 2: Balloon Pilot. One flight; the child pulls the balloon onto one of two ways ================= */
  // for every place: the middle of the thing on the screen, where the balloon waits; the two ways: sign s, tap areas z, flight fl; b: drawn before the thing, f: after it
  var SC59 = [430, 432, 346, 324], WX59 = [92, 92, 92, 84];
  var WY59 = [
    { behind: { s: [262, 34], b: function () { return way59("M-196 66 Q-150 8 -70 36 L-34 74", -24, 88, 52); }, z: [[395, 82, 400, 160]], fl: [[-150, 170, 0.5], [6, 196, 0.5]] }, under: { s: [256, 300], f: function () { return way59("M-190 262 Q-140 236 -84 244 L10 244", 20, 244, 0); }, z: [[395, 248, 400, 160]], fl: [[-150, 312, 0.5], [0, 316, 0.5]] } },
    { behind: { s: [270, 34], b: function () { return way59("M-250 66 Q-220 140 -176 178 L-100 190", -92, 192, 6); }, z: [[270, 60, 260, 116], [262, 170, 110, 120]], fl: [[-190, 250, 0.5], [-134, 262, 0.5]] }, between: { s: [286, 304], f: function () { return way59("M-170 262 Q-60 268 -10 240 L0 214", 1, 204, -88); }, z: [[400, 290, 400, 80], [434, 160, 96, 190]], fl: [[-150, 300, 0.5], [0, 300, 0.48]] } },
    { behind: { s: [236, 30], b: function () { return way59("M-130 60 Q-60 20 20 50 Q150 100 206 150", 212, 160, 62); }, z: [[375, 70, 430, 140], [560, 200, 80, 180]], fl: [[-60, 170, 0.5], [198, 244, 0.5]] }, under: { s: [230, 302], f: function () { return way59("M-130 262 Q-100 232 -60 240 L-20 240", -10, 240, 0); }, z: [[300, 260, 230, 140]], fl: [[-110, 312, 0.5], [-10, 316, 0.5]] } },
    { beyond: { s: [250, 34], b: function () { return way59("M-130 66 Q-20 10 110 60 Q170 90 190 130", 194, 144, 76); }, z: [[395, 56, 400, 112], [530, 170, 140, 130]], fl: [[-90, 150, 0.42], [60, 96, 0.34], [206, 204, 0.2]] }, under: { s: [236, 304], f: function () { return way59("M-130 262 Q-90 238 -50 244 L0 244", 10, 244, 0); }, z: [[330, 260, 250, 140]], fl: [[-90, 312, 0.5], [0, 318, 0.5]] } }
  ];
  function gnd59() { // the long land under the flight
    var s = '<path d="M-400 250 ' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function () { return "q80 -44 160 -10 t160 6"; }).join(" ") + ' V700 H-400Z" fill="#A6D98A"' + s19("#5E9A48", 4) + "/>", i;
    for (i = 0; i < 15; i++) s += gAt(i * 230 - 100, 268, 0.42, i % 3 === 1 ? TH59.barn() : tre58());
    return s + '<path d="M-400 292 Q1000 280 1700 292 T3600 290 V700 H-400Z" fill="#8FCB62"' + s19("#4B8A32", 5) + "/>";
  }
  function far59() { return '<path d="M96 212 Q200 166 330 206 L330 262 H60Z" fill="#C9EBA2"' + s19("#5E9A48", 4) + "/>" + [120, 146, 172, 238, 264, 290].map(function (x, i) { return gAt(x, 216 + (i % 2) * 10, 0.3, TH58.flower(i % 2 ? "#FFD23F" : null)); }).join("") + '<circle cx="262" cy="96" r="24" fill="#FFE27A"' + s19("#E0A21A", 5) + "/>"; }
  function fth59(x) { return [[-50, 180], [40, 220], [10, 160], [-30, 260], [64, 170]].map(function (q) { return gAt(x + q[0], q[1], 1, '<path d="M-12 4 Q0 -10 13 -5 Q4 8 -12 4Z" fill="#fff"' + s19("#5B6B86", 2.6) + "/>"); }).join(""); }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g59(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, O, W, miss = false, PS = [["frog", 40, 320], ["owl", 92, 196], ["hedgehog", 96, 74]], B = { x: 0, y: 236, k: 0.5, o: {}, L: ["frog", "owl", "hedgehog"].slice(0, r), z: "f" }, OX = [430, 1130, 1830, 2530], cx = 0, X, Y, bob = null, at = function (i) { return OX[i] - SC59[i] + WX59[i]; };
    world('<g pointer-events="none">' + sky58("#A9DDFA", "#CDEEFF") + '<g id="cl">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return cld58(120 + i * 210, 40 + (i % 3) * 22, 0.7); }).join("") + '</g><g id="hw">' + gnd59() + OX.map(function (x, i) { return '<g transform="translate(' + x + ' 0)">' + (i === 3 ? far59() : "") + OB59[i].b() + '<g id="wb' + i + '"></g></g>'; }).join("") + '<g id="bB"></g><g id="ov"></g>' + OX.map(function (x, i) { return '<g transform="translate(' + x + ' 0)">' + OB59[i].f() + '<g id="ps' + i + '"></g><g id="wf' + i + '"></g></g>'; }).join("") + '<g id="sna">' + gAt(OX[1] + 178, 324, 1, snl59()) + '</g><g id="bF"></g><g id="o2"></g></g></g><g id="tp"></g><g id="dg"></g>' + lay59(["sg", "os", "se", "fx", "hd"]));
    PS.forEach(function (q, i) { if (i >= r) in28("ps" + i, gAt(q[1], q[2], 0.62, fr59(q[0]))); });
    function put() { var cy = Math.min(0, B.y - 340 * B.k - 8); if (B.nc) cy = 0; pos40("hw", -cx, -cy, 1); pos40("cl", -cx * 0.2, 0, 1); pos40("bl", B.x, B.y, B.k, B.a || 0); }
    function draw() { var h = '<g id="bl">' + bln59(B.L, B.o) + "</g>"; in28("bB", B.z === "b" ? h : ""); in28("bF", B.z === "f" ? h : ""); put(); }
    // the balloon flies along the points [x, y, k]; cam: where the picture goes
    function fly(P, ms, cb, cam) { var A = [[B.x, B.y, B.k]].concat(P), n = A.length - 1, c0 = cx; run37(T(ms), function (u) { var v = es39(u) * n, i = Math.min(n - 1, Math.floor(v)), e = v - i, a = A[i], b = A[i + 1]; B.x = mix47(a[0], b[0], e); B.y = mix47(a[1], b[1], e); B.k = mix47(a[2], b[2], e); B.a = 5 * Math.sin(u * 9.42); if (cam != null) cx = mix47(c0, cam, es39(u)); put(); }, cb); }
    function hangs() { if (bob) bob.on = 0; bob = lop55(function (g) { if (!S.drag) pos40("bl", B.x, B.y + 5 * Math.sin(g / 500), B.k, 2 * Math.sin(g / 700)); }); }
    function ost(t) { in28("os", gAt(46, 290, 0.86, '<circle r="44" fill="#FFF3D6"' + s19("#6E4310", 5) + '/><svg x="-40" y="-40" width="80" height="80" viewBox="-40 -40 80 80">' + gAt(-4, 168, 0.82, ost57({ scarf: 1, face: t ? "laugh" : "" })) + "</svg>" + gAt(36, 40, 0.36, wlk47({ on: t ? 1 : 0 })))); }
    function item() { it = R2[r]; O = it.opts.slice(); W = WY59[r]; miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("se", ""); B.z = "f"; B.nc = 0; draw(); ost(0); fly([[at(r), 236, 0.5]], 1700, ask, OX[r] - SC59[r]); }
    function signs() {
      O.forEach(function (w) { var q = W[w]; in28((q.b ? "wb" : "wf") + r, (q.b || q.f)()); }); in28("sg", O.map(function (w) { return sgw59(w + " " + it.th, W[w].s[0], W[w].s[1], { fs: 23, max: 250, cls: miss ? "wve59" : "" }); }).join(""));
      in28("tp", O.map(function (w, i) { return '<g id="pl' + i + '" class="tapc">' + rct59(W[w].z.concat([[W[w].s[0], W[w].s[1], 230, 60]])) + "</g>"; }).join("")); X = O.map(function (w) { return W[w].s[0]; }); Y = O.map(function (w) { return W[w].s[1]; }); O.forEach(function (w, i) { ends37("pl", i, pick); });
      in28("dg", '<g id="dgh" style="touch-action:none;cursor:grab">' + hitAt(WX59[r], 150, 104, 180) + "</g>"); drags();
    }
    function clear() { in28("wb" + r, ""); in28("wf" + r, ""); in28("sg", ""); in28("tp", ""); in28("dg", ""); if (bob) bob.on = 0; }
    function ask() { B.x = at(r); B.y = 236; B.k = 0.5; B.a = 0; B.o = {}; B.z = "f"; B.nc = 0; cx = OX[r] - SC59[r]; draw(); in28("ov", ""); in28("o2", ""); signs(); hangs(); ost(1); S.busy = false; SFX.kra59(); say("q2_" + it.id); }
    // the finger pulls the balloon; let go near one of the two ways
    function drags() {
      var g = $("dgh"); g.addEventListener("pointerdown", function (e) {
        if (!can28(my, S) || S.drag) return; e.preventDefault(); var id = e.pointerId, k = 600 / $("sv").getBoundingClientRect().width, x0 = e.clientX, y0 = e.clientY, bx = B.x, by = B.y, dx = 0, dy = 0; S.drag = 1;
        function mv(ev) { if (ev.pointerId !== id || !can28(my, S)) return; dx = (ev.clientX - x0) * k; dy = (ev.clientY - y0) * k; pos40("bl", bx + dx, by + dy, 0.5, Math.max(-14, Math.min(14, dx * 0.05))); }
        function up(ev) {
          if (ev.pointerId !== id) return; window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); S.drag = 0; if (!can28(my, S) || ev.type !== "pointerup") return;
          if (dx < 40 && Math.abs(dy) < 45) return; var sx = bx + dx - cx, sy = by + dy - 85, b = 0, m = 1e9; O.forEach(function (w, i) { W[w].z.forEach(function (z) { var d = Math.hypot(Math.max(0, Math.abs(sx - z[0]) - z[2] / 2), Math.max(0, Math.abs(sy - z[1]) - z[3] / 2)); if (d < m) { m = d; b = i; } }); }); B.x = bx + dx; B.y = by + dy; pick(b);
        }
        window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
      });
    }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], q = W[w], ok = w === it.ans; SFX.pop39(); clear(); SFX.whoosh(); SFX.his59();
      if (ok) { S.over = true; mark(!miss, rcq55(it, "bp-")); ok31("<b>" + it.vt + "</b>"); in28("se", cd59(it.vt, 300, 30, 30, { pop: 1 })); } else miss = true;
      B.z = q.b ? "b" : "f"; B.nc = 1; draw(); fly(q.fl.map(function (p) { return [OX[r] + p[0], p[1], p[2]]; }), r === 3 && ok ? 2600 : 1500, function () { ok ? good2() : wrong(); });
    }
    function hop(cb) { var q = PS[r], x0 = OX[r] + q[1], y0 = q[2]; in28("ps" + r, ""); in28("o2", '<g id="hp">' + fr59(q[0], { up: 1 }) + "</g>"); SFX.boing(); run37(T(750), function (u) { pos40("hp", mix47(x0, B.x + 6, u), mix47(y0, B.y - 12, u) - 60 * Math.sin(u * 3.14), 0.62 - 0.3 * u); }, function () { in28("o2", ""); SFX.plop34(); B.L = B.L.concat([q[0]]); draw(); var y = B.y; run37(T(400), function (u) { B.y = y + 9 * Math.sin(u * 3.14); put(); }, cb); }); }
    function good2() {
      SFX.chime(); if (r === 3) { SFX.tweet && SFX.tweet(); return later(last, T(1300)); }
      if (r === 0) SFX.rib39(); hop(function () { later(function () { in28("se", ""); B.nc = 0; var o = r, P = [[[150, 300, 0.5], [230, 236, 0.5]], [[0, 90, 0.48], [120, 100, 0.5], [230, 200, 0.5]], [[300, 236, 0.5]]][o].map(function (p) { return [OX[o] + p[0], p[1], p[2]]; }); r++; fly(P, o === 1 ? 2200 : 1300, item, OX[o] - 200); }, T(500)); });
    }
    function wrong() {
      if (r === 0) { in28("ov", gAt(B.x + 10, 40, 1, rcl59()) + drops59(B.x, 60, 100, 12)); SFX.spl34(); later(SFX.spl34, T(600)); }
      if (r === 1) { SFX.gig55(); in28("ov", '<g id="bt">' + bat59(0) + "</g>"); run37(T(700), function (u) { pos40("bt", mix47(B.x - 60, B.x + 4, u), mix47(120, B.y - 50, u), 0.8); }, function () { B.o = { ns: 1 }; draw(); SFX.pop39(); in28("ov", '<g id="bt">' + bat59(1) + "</g>"); run37(T(900), function (u) { pos40("bt", mix47(B.x + 4, B.x - 50, u), mix47(B.y - 50, 100, u) + 14 * Math.sin(u * 14), 0.9); }); }); }
      if (r === 2) { SFX.quack(); later(SFX.quack, T(450)); later(SFX.quack, T(900)); in28("o2", [0, 1, 2, 3, 4].map(function (i) { return '<g id="du' + i + '">' + dfl59() + "</g>"; }).join("")); run37(T(1700), function (u) { [0, 1, 2, 3, 4].forEach(function (i) { var v = Math.max(0, Math.min(1, u * 1.5 - i * 0.12)); flp55("du" + i, B.x + 170 - 380 * v, 196 + (i * 53 % 90) - 20 * Math.sin(v * 6), v > 0 && v < 1 ? 0.85 : 0.001, 1); }); pos40("bl", B.x, B.y, B.k, 12 * Math.sin(u * 26) * (1 - u)); }, function () { in28("o2", fth59(B.x)); }); }
      if (r === 3) { in28("o2", drops59(B.x - 16, 140, 90, 12)); SFX.spl34(); later(SFX.spl34, T(600)); }
      later(function () { say(wrong33("e2_" + it.id), function () { in28("ov", ""); in28("o2", ""); SFX.whoosh(); B.o = {}; draw(); fly([[at(r), 236, 0.5]], 900, ask); }); }, T(r === 1 ? 1750 : r === 2 ? 1800 : 1300));
    }
    function last() { r = 3; if (bob) bob.on = 0; world(sky58("#A9DDFA", "#CDEEFF") + cld58(90, 60) + cld58(520, 80, 0.8) + '<path d="M0 282 Q300 262 600 282 V330 H0Z" fill="#8FCB62"' + s19("#4B8A32", 5) + "/>" + [40, 130, 470, 560].map(function (x, i) { return gAt(x, 312, 0.7, TH58.flower(i % 2 ? "#FFD23F" : null)); }).join("") + '<g class="flo59">' + gAt(300, 316, 0.95, bln59(["frog", "owl", "hedgehog"])) + '</g><g id="fx" pointer-events="none"></g>'); SFX.fanfare(); confetti(40); say("fin2", function () { later(done, T(500)); }); }
    pn31("<b>Listen! Pull the balloon!</b>", "听一听，往哪边飞？把气球拉过去，点一点也可以！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id, B: [B.x - cx, 150] }; };
    cx = r ? OX[r] - SC59[r] - 260 : 0; B.x = cx - 60; item();
  }
  function open2g59(cb) {
    world(sky58("#A9DDFA", "#CDEEFF") + cld58(110, 60) + cld58(520, 40, 0.8) + '<path d="M0 286 Q300 266 600 286 V330 H0Z" fill="#8FCB62"' + s19("#4B8A32", 5) + '/><g id="w1"></g><g id="ba"></g><g id="os"></g><g id="fx" pointer-events="none"></g><g id="hd" pointer-events="none"></g>');
    var ost = function (on) { in28("os", gAt(70, 322, 0.72, ost57({ scarf: 1, arm: "up", face: on ? "laugh" : "" })) + gAt(126, 254, 0.42, wlk47({ on: on }))); }; ost(0); in28("ba", '<g id="bb">' + bln59([]) + "</g>"); pos40("bb", 330, 262, 0.72);
    opn59("i2", 1, [[300, function () { SFX.kra59(); ost(1); }], [3000, function () { SFX.kra59(); run37(T(900), function (u) { pos40("bb", mix47(330, 250, es39(u)), 262, 0.72); }); }], [4300, function () { in28("w1", gAt(330, 0, 1, way59("M-20 150 Q40 80 140 82", 152, 82, 0) + way59("M-20 210 Q40 262 140 262", 152, 262, 0))); SFX.pop39(); }], [5000, function () { hnd59(262, 190, function () { run37(T(1200), function (u) { var e = es39(u); pos40("bb", mix47(250, 420, e), mix47(262, 252, e), mix47(0.72, 0.6, e)); pos40("hn", mix47(262, 432, e), mix47(190, 180, e), 1); }, function () { in28("hd", ""); SFX.chime(); }); }); }]], cb);
  }

