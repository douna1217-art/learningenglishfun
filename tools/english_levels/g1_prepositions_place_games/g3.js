  /* ================= game 3: Stop! Land! The balloon drifts by itself; the tap at the right moment lands it ================= */
  var LS59 = {
    pond: { art: function () { return pnd59(290, 296, 170); }, good: [440, 600], bush: 482, B: [130, 482, 566], zone: function (x) { return x > 384 ? "ok" : x > 196 ? "b" : "a"; } },
    trees: { art: function () { return gAt(206, 304, 1.25, tre58()) + gAt(448, 304, 1.25, tre58()); }, good: [292, 364], bush: 327, B: [94, 327, 550], zone: function (x) { return x > 246 && x < 408 ? "ok" : "a"; } },
    fence: { art: function () { return [186, 364].map(function (x) { return gAt(x, 306, 0.5, fence23()); }).join(""); }, good: [486, 600], bush: 520, B: [104, 275, 520], zone: function (x) { return x > 444 ? "ok" : x > 196 ? "b" : "a"; } }
  };
  var AN59 = [142, 188, 262, 360]; // where the arrow stops: the pond, the cow, the cloud, the lighthouse
  function spw59(x, y) { return drp57([[x - 60, y - 50], [x - 30, y - 74], [x, y - 84], [x + 34, y - 74], [x + 62, y - 50]], "#59B7F0", "#17507A") + '<path d="M' + (x - 56) + " " + (y + 6) + " q14 -14 28 0 t28 0 t28 0 t28 0 V" + (y + 24) + " H" + (x - 56) + 'Z" fill="#5DB9EE"' + s19("#2D79A8", 4) + "/>"; }
  function mea3g59() { return sky58("#A9DDFA", "#CDEEFF") + cld58(180, 80, 0.7) + cld58(420, 70, 0.8) + '<path d="M0 236 Q150 200 300 226 Q450 196 600 230 V330 H0Z" fill="#A6D98A"' + s19("#5E9A48", 4) + '/><path d="M0 268 Q300 256 600 268 V330 H0Z" fill="#8FCB62"' + s19("#4B8A32", 5) + "/>"; }
  function sea59() { return sky58("#FFC98F", "#FFE0B0") + '<circle cx="306" cy="238" r="34" fill="#FF9552"' + s19("#D9682A", 5) + '/><path d="M0 236 H600 V330 H0Z" fill="#5AA7CF"/><path d="M300 262 q14 -8 28 0 t28 0 M380 300 q14 -8 28 0 t28 0" fill="none"' + s19("#fff", 4) + '/><path d="M-10 330 V214 Q90 196 170 226 Q250 250 380 330Z" fill="#8DBB55"' + s19("#4B7A2C", 5) + "/>" + gAt(528, 262, 1.02, lh32()) + pnd59(196, 294, 130) + gAt(74, 262, 0.8, cow39()); }
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g59(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, WHO = ["frog", "owl", "hedgehog"], COL = ["#4DB848", "#E5483D", "#8A4FE0"], L, bx = 60, by = 200, K = 0.42, lp = null, now = "", g0 = 0, hd = 0, Z;
    world(lay59(["bg", "ld", "hm", "ar", "ba", "an"]) + '<g id="tp0" class="tapc" style="touch-action:manipulation">' + hitAt(300, 165, 600, 330) + "</g>" + lay59(["ca", "se", "fx", "ax"]));
    function ost(t) { in28("ca", r === 3 ? "" : gAt(38, 324, 0.6, ost57({ scarf: 1, arm: t ? "up" : "" })) + gAt(86, 270, 0.34, wlk47({ on: t ? 1 : 0 }))); }
    function draw() { in28("ba", '<g id="bl">' + bln59(L) + "</g>"); pos40("bl", bx, by, K); }
    function sent(o) { in28("se", cd59(it.vt, r === 3 ? 300 : 346, 26, 29, Object.assign({ max: r === 3 ? 580 : 440 }, o))); }
    // the same bushes everywhere: nobody sees where the home is
    function bus(open) { return Z.B.map(function (x) { return open && x === Z.bush ? "" : gAt(x, 318, 0.5, hedge36(120)); }).join(""); }
    function item() {
      it = R3[r]; Z = LS59[it.id]; miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); L = WHO.slice(r); in28("hm", ""); in28("bg", r === 3 ? sea59() : mea3g59()); in28("ld", r === 3 ? gAt(286, 84, 0.8, rcl59()) : Z.art() + bus());
      in28("ax", r < 3 ? gAt(50, 46, 0.8, '<g class="pop28">' + hph59(it.who, COL[r]) + "</g>") : ""); by = r === 3 ? 244 : 200 - r * 5; bx = r === 3 ? 300 : 60; K = 0.42; g0 = 0; draw(); ask();
    }
    function ask() { S.busy = false; sent({ plain: 1 }); ost(1); start(); say("q3_" + it.id); }
    function start() {
      if (lp) lp.on = 0;
      if (r === 3) { lp = lop55(function (g) { var n = Math.floor(g / 2400), e = g % 2400, a = AN59[n % 4], b = AN59[(n + 1) % 4] + (n % 4 === 3 ? 360 : 0), v = e < 1700 ? 0 : es39((e - 1700) / 700); hd = a + (b - a) * v; S.dir = v > 0.5 ? (n + 1) % 4 : n % 4; now = S.dir === 3 ? "ok" : "a"; arrow(); }); return; }
      lp = lop55(function (g) { var x = (60 + (g + g0) / 9000 * 500 + 60) % 720 - 60; bx = x; S.g = (g + g0) % 12960; now = x < 14 || x > 612 ? "" : Z.zone(x); pos40("bl", x, by + 5 * Math.sin(g / 420), K, 2 * Math.sin(g / 600)); });
    }
    function arrow() { var t = hd / 57.3, c = Math.cos(t), s = Math.sin(t); if (!$("awg")) in28("ar", '<g id="awg">' + pen59() + "</g>"); pos40("awg", 300 + 66 * c, 168 + 84 * s, 1, hd); pos40("bl", 300 + 12 * c, by + 9 * s, K, 5 * c); }
    function crown(x) { return it.id === "trees" && (Math.abs(x - 206) < 58 || Math.abs(x - 448) < 58); }
    function tap() {
      if (!can28(my, S) || !now) return; S.busy = true; hush(); note(""); if (lp) lp.on = 0; g0 = S.g || 0; var z = now, ok = z === "ok"; SFX.pop39(); if (ok) { S.over = true; mark(!miss, rcq55(it, "ld-")); ok31("<b>" + it.vt + "</b>"); sent({ pop: 1 }); } else miss = true;
      SFX.his59(); if (r === 3) return go4(ok); var y0 = by, x0 = bx, x1 = ok ? Math.max(Z.good[0], Math.min(Z.good[1], x0)) : x0, y1 = ok ? 304 : it.id === "pond" && z === "b" ? 300 : crown(x0) ? 206 : 254;
      run37(T(900), function (u) { bx = mix47(x0, x1, es39(u)); by = mix47(y0, y1, u * u); pos40("bl", bx, by, K, 3 * Math.sin(u * 9.42)); }, function () { ok ? home(y0) : wrong(z, y0); });
    }
    function home(y0) {
      var w = it.who, hx = Z.bush, d = it.id === "trees" ? (bx < hx ? 34 : -34) : bx < 516 ? 56 : -56, x2 = it.id === "trees" ? bx + (bx < hx ? -36 : 36) : bx + (bx < 516 ? -58 : 58); SFX.chime(); SFX.whoosh(); in28("ax", ""); in28("ld", Z.art() + bus(1)); in28("hm", gAt(it.id === "trees" ? hx + d : bx + d * 1.45, 300, it.id === "trees" ? 0.78 : 0.95, '<g class="pop28">' + hut59(w, COL[r]) + "</g>")); confetti(14);
      L = L.slice(1); draw(); in28("an", '<g id="ps">' + fr59(w, { up: 1 }) + "</g>"); if (w === "frog") SFX.rib39(); else SFX.pop39();
      run37(T(800), function (u) { pos40("ps", mix47(bx, x2, u), mix47(286, 320, u) - 60 * Math.sin(u * 3.14), 0.66); }, function () { in28("an", gAt(x2, 320, 0.66, '<g class="hpy57">' + fr59(w, { up: 1 }) + "</g>")); SFX.cheer(); run37(T(1500), function (u) { by = mix47(304, y0 - 6, es39(u)); pos40("bl", bx, by, K, 3 * Math.sin(u * 9.42)); }, function () { var nx = function () { r++; wipe(); }; if (r !== 1) return nx(); in28("fx", '<g id="sna">' + snl59() + "</g>"); run37(T(2300), function (u) { pos40("sna", mix47(100, 200, u), 324, 1); }, function () { in28("fx", ""); nx(); }); }); });
    }
    function wipe() { in28("se", ""); in28("ax", ""); SFX.whoosh(); run37(T(700), function (u) { ["ld", "hm", "an"].forEach(function (k) { pos40(k, -640 * es39(u), 0, 1); }); pos40("bl", mix47(bx, -90, es39(u)), by, K); }, function () { ["ld", "hm", "an"].forEach(function (k) { in28(k, ""); pos40(k, 0, 0, 1); }); item(); }); }
    function wrong(z, y0) {
      ost(0); var x = bx, y = by; if (it.id === "pond" && z === "b") { SFX.spl34(); in28("fx", spw59(x, 300)); }
      else { if (crown(x)) SFX.boi55(); else { SFX.moo39(); in28("an", gAt(x, 318, 0.86, cow39({ face: "o" }))); } run37(T(900), function (u) { pos40("bl", x, y - 30 * Math.abs(Math.sin(u * 9.42)) * (1 - u), K, 7 * Math.sin(u * 14) * (1 - u)); }); }
      later(function () { say(wrong33("e3_" + it.id + "_" + z), function () { in28("fx", ""); in28("an", ""); SFX.whoosh(); run37(T(700), function (u) { by = mix47(y, y0, es39(u)); pos40("bl", bx, by, K); }, ask); }); }, T(1100));
    }
    // round 4: the balloon really flies where the arrow shows
    function go4(ok) {
      in28("ar", ""); var k = S.dir, P = [[196, 300, 0.46], [104, 236, 0.46], [286, 226, 0.42], [440, 262, 0.36]][k]; run37(T(1500), function (u) { var e = es39(u); pos40("bl", mix47(300, P[0], e), mix47(by, P[1], e), mix47(K, P[2], e), 4 * Math.sin(u * 9.42)); }, function () {
        if (ok) { SFX.chime(); in28("fx", '<g class="wve59">' + star31(528, 74, 22, "#FFE98A", "#C98A1C") + "</g>"); return later(last, T(900)); }
        if (k === 0) { SFX.spl34(); in28("fx", spw59(196, 298)); } if (k === 1) SFX.moo39(); if (k === 2) { SFX.spl34(); in28("fx", gAt(286, 84, 0.8, rcl59()) + drops59(286, 100, 90, 12)); }
        later(function () { say(wrong33("e3_light_a"), function () { in28("fx", ""); SFX.whoosh(); run37(T(700), function (u) { var e = es39(u); pos40("bl", mix47(P[0], 300, e), mix47(P[1], by, e), mix47(P[2], K, e)); }, ask); }); }, T(1000)); });
    }
    function last() { r = 3; SFX.fanfare(); confetti(40); in28("se", ""); say("fin3", function () { later(done, T(500)); }); }
    $("tp0").addEventListener(window.PointerEvent ? "pointerdown" : "click", tap);
    pn31("<b>Listen! Tap at the right time!</b>", "听一听，在哪里降落？气球飞到那里，就点一下图！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: [300, 300], Y: [170, 170], O: ["ok", "no"], w: "ok", z: now === "ok" ? "ok" : now ? "no" : "", r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }
  function open3g59(cb) {
    world(sky58("#A9DDFA", "#CDEEFF") + cld58(480, 60, 0.8) + '<path d="M0 268 Q300 256 600 268 V330 H0Z" fill="#8FCB62"' + s19("#4B8A32", 5) + '/><g id="mk"></g><g id="ba"></g><g id="ph"></g><g id="fx" pointer-events="none"></g><g id="hd" pointer-events="none"></g>'); in28("ba", '<g id="bb">' + bln59(["frog", "owl", "hedgehog"]) + "</g>"); pos40("bb", 130, 300, 0.86);
    opn59("i3", 2, [[1000, function () { SFX.rib39(); in28("ph", [["frog", "#4DB848"], ["owl", "#E5483D"], ["hedgehog", "#8A4FE0"]].map(function (q, i) { return gAt(300 + i * 116, 130, 1.1, '<g class="pop28" style="animation-delay:' + i * 0.35 + 's">' + hph59(q[0], q[1]) + "</g>"); }).join("")); }], [4700, function () { in28("ph", ""); in28("mk", gAt(420, 296, 1, '<ellipse rx="86" ry="17" fill="#FFE98A"' + s19("#C98A1C", 5) + "/>")); run37(T(2700), function (u) { pos40("bb", mix47(100, 420, u), 226, 0.6); }); }], [7000, function () { hnd59(446, 150, function () { in28("hd", ""); SFX.pop39(); run37(T(700), function (u) { pos40("bb", 420, mix47(226, 296, u * u), 0.6); }, function () { SFX.chime(); }); }); }]], cb);
  }

