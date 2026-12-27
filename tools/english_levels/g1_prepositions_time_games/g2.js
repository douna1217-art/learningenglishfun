  /* ================= game 2: Draw the Rails. The finger draws the rails from the train to one of three windows; the train really rides every loop ================= */
  var WY60 = [92, 186, 280], WX60 = 518, WW60 = 134, TR60 = [78, 226];
  var OR60 = [["during", "before", "after"], ["after", "before", "during"], ["after", "during", "before"], ["during", "after", "before"]];
  function wnd60(h, W, id) { var H = W * 0.6; return R30(-W / 2 - 5, -H / 2 - 5, W + 10, H + 10, 7, "#FFF6E0", "#5A3410", 5) + sbx60(h, "72 12 456 273.600", -W / 2, -H / 2, W, H, id); }
  function got60(id, z) { var L = lac60(id); return id === "crown" ? mom60(z, L + gAt(34, 0, 0.92, mic19()), { top: nte57(170, 120, "#E5324E") + nte57(410, 110, "#8A4FE0") }) : mom60(z, L, id === "spaghetti" ? { tbl: gAt(398, 246, 1.15, spg60()) } : {}); }
  function bad60(id, z) { var L = lwr60(id, z); return mom60(z, z === "during" ? L + gAt(40, 0, 0.92, mic19()) : L); }
  function mea60() { return R30(0, 0, 600, 330, 0, "#8FCB62") + '<path d="M0 46 H600 V0 H0Z" fill="#575BA8"/><path d="M0 46 Q300 34 600 46" fill="none"' + s19("#2F6B38", 5) + "/>" + [[150, 120], [252, 90], [330, 200], [214, 170], [396, 110], [300, 250], [120, 90]].map(function (p, i) { return gAt(p[0], p[1], 0.42, TH58.flower(i % 2 ? "#FFD23F" : "#fff")); }).join("") + '<path d="M170 210 l6 -10 l6 10 M360 140 l6 -10 l6 10 M80 130 l6 -10 l6 10 M284 140 l6 -10 l6 10"' + ' fill="none"' + s19("#4B8A32", 4) + "/>" + R30(8, 268, 416, 60, 8, "#C98A45", "#5A3410", 5); }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g60(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, O, miss = false, P = [], pt = [];
    world(mea60() + lay59(["ph", "rl", "wi"]) + '<g id="dz" style="touch-action:none;cursor:crosshair">' + hitAt(222, 156, 444, 216) + '</g><g id="tp"></g>' + lay59(["tr", "se", "zz", "fx"]));
    function photos() { in28("ph", [0, 1, 2, 3].map(function (i) { return gAt(60 + i * 104, 298, 1, i < r ? stl54(wnd60(got60(R2[i].id, R2[i].ans), 82)) : R30(-44, -26, 88, 52, 6, "#A8722F", "#5A3410", 3)); }).join("")); }
    function train(x, y, a, h) { if (h !== undefined) in28("tr", '<g id="tn">' + trn60(h ? IT60[it.id]() : "") + "</g>"); pos40("tn", x, y, 1, a || 0); }
    function wins() { in28("wi", O.map(function (z, i) { return gAt(WX60, WY60[i], 1, '<g class="' + (miss ? "wve59" : "") + '">' + stl54(wnd60(lwi60(z), WW60)) + "</g>"); }).join("")); in28("tp", O.map(function (z, i) { return '<g id="wn' + i + '" class="tapc">' + hitAt(WX60, WY60[i], 156, 92) + "</g>"; }).join("")); O.forEach(function (z, i) { ends37("wn", i, function (i) { if (!can28(my, S) || S.dr) return; auto(i); }); }); }
    function sent(o) { in28("se", cd60(it.vt, 300, 22, 26, Object.assign({ plain: 1, max: 588 }, o))); }
    function item() { it = R2[r]; O = OR60[r]; miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("rl", ""); photos(); wins(); in28("se", ""); train(-80, TR60[1], 0, 1); SFX.tch60(); run37(T(900), function (u) { train(mix47(-80, TR60[0], es39(u)), TR60[1]); }, ask); }
    function ask() { in28("rl", ""); in28("zz", ""); in28("fx", ""); wins(); train(TR60[0], TR60[1], 0, 1); sent(); S.busy = false; S.dr = 0; say("q2_" + it.id); }
    function dstr(P) { return "M" + P.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L"); }
    drag60("dz", function (x, y) { if (!can28(my, S) || S.dr) return false; S.dr = 1; hush(); P = [[TR60[0], TR60[1]]]; pt = [x, y]; if (Math.hypot(x - TR60[0], y - TR60[1]) > 60) add(x, y); return true; }, function (x, y) { if (S.dr !== 1 || !can28(my, S)) return; add(x, y); if (x > 448) end(x, y); }, function (x, y, c) { if (S.dr !== 1) return; if (!can28(my, S)) { S.dr = 0; return; } end(x, y, c); });
    // the way to the finger, in short pieces
    function add(x, y) { x = Math.max(16, Math.min(452, x)); y = Math.max(56, Math.min(258, y)); var l = P[P.length - 1], d = Math.hypot(x - l[0], y - l[1]), n, i; if (d < 6 || P.length > 700) return; n = Math.ceil(d / 9); for (i = 1; i <= n; i++) P.push([mix47(l[0], x, i / n), mix47(l[1], y, i / n)]); in28("rl", rai60(dstr(P))); if (P.length % 6 === 0) SFX.crk60(); }
    function end(x, y, c) {
      S.dr = 0; if (!c && (x > 400 || P[P.length - 1][0] > 400)) { var i = y < 139 ? 0 : y < 233 ? 1 : 2; return ride(i); }
      if (P.length > 6) { SFX.fall47(); SFX.poof(); } in28("rl", ""); // the rails do not reach a window: nothing is chosen
    }
    function auto(i) { hush(); var y = Math.min(256, WY60[i]), k; P = []; for (k = 0; k <= 60; k++) { var u = k / 60; P.push([mix47(TR60[0], 440, u), mix47(TR60[1], y, es39(u)) - (i === 2 ? 40 * Math.sin(u * 3.14) : 0)]); } ride(i); }
    function ride(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var y = WY60[i], l = P[P.length - 1], k, ey = Math.abs(l[1] - y) < 34 ? l[1] : y, n = Math.max(2, Math.ceil(Math.hypot(446 - l[0], ey - l[1]) / 9)), Q, A = [0]; for (k = 1; k <= n; k++) P.push([mix47(l[0], 446, k / n), mix47(l[1], ey, k / n)]);
      for (n = 0; n < 5; n++) P = P.map(function (q, j) { return j && j < P.length - 1 ? [(P[j - 1][0] + 2 * q[0] + P[j + 1][0]) / 4, (P[j - 1][1] + 2 * q[1] + P[j + 1][1]) / 4] : q; }); Q = P; for (k = 1; k < Q.length; k++) A.push(A[k - 1] + Math.hypot(Q[k][0] - Q[k - 1][0], Q[k][1] - Q[k - 1][1]));
      in28("rl", rai60(dstr(Q))); in28("tp", ""); var L = A[A.length - 1], at = function (s) { s = Math.max(0, Math.min(L, s)); var a = 0, b = A.length - 1, m; while (b - a > 1) { m = (a + b) >> 1; if (A[m] <= s) a = m; else b = m; } var e = (s - A[a]) / Math.max(0.01, A[b] - A[a]); return [mix47(Q[a][0], Q[b][0], e), mix47(Q[a][1], Q[b][1], e)]; }, tick = 0; SFX.hoo60();
      run37(T(Math.max(1500, Math.min(5200, L * 3.4))), function (u) { var s = u * L, c = at(s), b = at(s - 16), f = at(s + 16), t = Math.atan2(f[1] - b[1], f[0] - b[0]); pos40("tn", c[0], c[1], 1, t * 57.3); if (Math.floor(s / 46) > tick) { tick++; SFX.tch60(); } }, function () { arrive(i); });
    }
    function arrive(i) {
      var z = O[i], ok = z === it.ans; if (ok) { S.over = true; mark(!miss, rcq55(it, "dr-")); ok31("<b>" + it.vt + "</b>"); sent({ plain: 0, pop: 1 }); } else miss = true;
      SFX.hoo60(); SFX.whoosh(); in28("zz", '<g id="zm">' + wnd60(ok ? got60(it.id, z) : bad60(it.id, z), 400) + "</g>"); in28("tr", "");
      zoom(1, i, function () { if (ok) { SFX.chime(); if (it.id === "crown") tun60(0); if (it.id === "tea") SFX.sip60(); if (it.id === "comb") SFX.rub55(); if (it.id === "spaghetti") SFX.chomp(); confetti(16); say("q2_" + it.id, function () { later(keep, T(500)); }); }
        else { if (it.id === "tea") { SFX.gurg60(); } else if (it.id === "crown") SFX.clo55(); else SFX.boi55(); if (z === "during") later(function () { tun60(1); }, T(500)); later(function () { say(wrong33("e2_" + it.ans + "_" + z), function () { SFX.whoosh(); zoom(0, i, ask); }); }, T(1500)); } });
    }
    function zoom(d, i, cb) { run37(T(550), function (u) { var e = es39(d ? u : 1 - u); pos40("zm", mix47(WX60, 266, e), mix47(WY60[i], 176, e), mix47(0.335, 1, e)); }, cb); }
    // the picture stays: it flies down into the album
    function keep() { SFX.whoosh(); run37(T(650), function (u) { var e = es39(u); pos40("zm", mix47(266, 60 + r * 104, e), mix47(176, 298, e), mix47(1, 0.205, e)); }, function () { r++; in28("zz", ""); photos(); SFX.pop39(); r < R2.length ? item() : last(); }); }
    function last() { r = 3; world(the60("before", { cur: 1, lamps: 0, moon: false, noseats: 1, act: gAt(300, 238, 1.15, '<g class="wob39">' + lio60({ bow: 1, crown: 1, arm: "up" }) + "</g>"), front: gAt(76, 318, 1.1, mky60({ arm: "up" })) + gAt(156, 318, 1.1, fr59("Mia", { up: 1, f: "laugh" })) + gAt(330, 326, 1, trn60("")) + gAt(490, 318, 1.15, ber60()) })); SFX.fanfare(); confetti(40); later(snore60, T(1400)); say("fin2", function () { later(done, T(400)); }); }
    pn31("<b>Listen! Draw the rails!</b>", "听一听，用手指从小火车画铁轨，画到对的窗户！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S) && !S.dr, X: [WX60, WX60, WX60], Y: WY60, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id, H: TR60 }; };
    item();
  }
  SFX.tch60 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 1500, 0.07, 0.22); };
  SFX.hoo60 = function () { [0, 0.32].forEach(function (d) { bz(523, d, 0.24, "triangle", 0.2); bz(659, d, 0.24, "triangle", 0.16); }); };
  SFX.sip60 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 2200, 0.5, 0.25); bz(300, 0.55, 0.12, "sine", 0.3); };
  SFX.gurg60 = function () { for (var i = 0; i < 12; i++) bz(260 + 150 * Math.sin(i * 1.9), i * 0.1, 0.09, "sine", 0.3); };
  // a short piece of the lion's song; b: it goes wrong
  function tun60(b) { [67, 71, 74, 72, 71, 74, 79].forEach(function (m, i) { bz(440 * Math.pow(2, (m - 69) / 12) * (b && i > 1 ? 0.94 + 0.06 * Math.sin(i * 2) : 1), i * 0.2, 0.22, b ? "sawtooth" : "triangle", b ? 0.09 : 0.22); }); }
  function open2g60(cb) {
    world(mea60() + lay59(["wi", "rl", "tr", "fx", "hd"])); in28("wi", ["during", "before", "after"].map(function (z, i) { return gAt(WX60, WY60[i], 1, stl54(wnd60(lwi60(z), WW60))); }).join("")); in28("fx", gAt(210, 246, 1.5, lio60({ mess: 1, face: "o" })));
    in28("tr", '<g id="tn">' + trn60("") + "</g>"); pos40("tn", -90, TR60[1], 1); var Q = [], k; for (k = 0; k <= 80; k++) { var u = k / 80, l = u > 0.35 && u < 0.7 ? (u - 0.35) / 0.35 : 0; Q.push([mix47(TR60[0], 440, u) + 34 * Math.sin(l * 6.283), mix47(TR60[1], 106, es39(u)) - 34 * (1 - Math.cos(l * 6.283))]); }
    opn60("i2", 1, [[1900, function () { SFX.tch60(); SFX.hoo60(); run37(T(900), function (u) { pos40("tn", mix47(-90, TR60[0], es39(u)), TR60[1], 1); }); }], [3900, function () { in28("fx", ""); in28("hd", '<g id="hn">' + hnp57() + "</g>"); run37(T(2300), function (u) { var n = Math.max(2, Math.floor(u * 80) + 1), q = Q[Math.min(80, n - 1)]; in28("rl", rai60("M" + Q.slice(0, n).map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"))); pos40("hn", q[0], q[1], 1); }, function () { in28("hd", ""); SFX.hoo60(); run37(T(1500), function (u) { var i = Math.min(79, Math.floor(u * 80)), a = Q[Math.max(0, i - 1)], b = Q[i + 1]; pos40("tn", Q[i][0], Q[i][1], 1, Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3); }); }); }]], cb);
  }
