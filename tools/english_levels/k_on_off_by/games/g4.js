  /* ================= game 4: The Shaking Machine. After every pick the train rumbles past and the machine really runs, as far as it is built =================
     world: ramp 50 .. 236, table 240 .. 540 (top 200), bucket on the rope x 596, Jack's box x 800, bell x 900, sign x 1130; floor y = 306 */
  function mbg94() { var i, h = R30(-200, -320, 1600, 680, 0, "#BFE6FB") + '<path d="M-200 150 Q100 96 420 142 T1000 130 T1400 150 V340 H-200Z" fill="#9BD27F"/>'; h += '<g transform="translate(-200 176)">' + rai93(1600) + "</g>" + '<g id="bt"></g>'; h += R30(-200, 222, 1600, 280, 0, "#E9D3A8", "#B98F4E", 5); for (i = -160; i < 1400; i += 120) h += '<path d="M' + i + ' 226 L' + (i - 80) + ' 494"' + s19("#D9BE8A", 4) + "/>"; return h; }
  // o: ball, car = [x, y, rotation]; road; sink 0..1; lid open; jack u, lean; bell "" | by | on | in; sign u, bow
  function mch94(o) {
    return ram94() + gAt(390, 306, 1, '<path d="M-134 -100 V-4 M134 -100 V-4"' + s19(K19, 17) + '/><path d="M-134 -100 V-5 M134 -100 V-5"' + s19("#B87738", 8) + "/>" + R30(-150, -106, 300, 17, 5, "#D9974F", K19, 5)) + gAt(494, 200, 0.92, lmp94()) + (o.road ? gAt(390, 200, 1, '<path d="M-116 -3 H146"' + s19("#5B6585", 12) + '/><path d="M-110 -3 H142"' + s19("#fff", 2.4) + "/>") : "")
      + '<path d="M670 306 V52"' + s19(K19, 15) + '/><path d="M670 304 V54"' + s19("#C98A4B", 7) + "/>" + R30(580, 46, 240, 15, 5, "#C98A4B", K19, 5) + '<g id="mr"></g>' + '<g id="mj"></g>' + '<g id="mb"></g>' + '<g id="rd"></g><g id="mc"></g>' + '<g id="ms">' + gAt(1130, 306, 1, sig94(0, 1)) + "</g>" + '<g id="ml"></g>';
  }
  var VW94 = [[1.2, -72, 40], [0.84, 40, 62], [1.72, 692, 122]];
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g94(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = [], V = [1, 0, 0], M = {};
    world('<g pointer-events="none"><g id="wo"><g id="mk">' + mbg94() + '</g><g id="mm"></g><g id="gg"></g></g></g>' + '<g id="dc"><g pointer-events="none"><g id="dq"></g></g>' + '<g id="cd" pointer-events="none"></g></g>' + hits69(3) + lay59(["fx", "st", "sf", "ov"])); in28("st", bar69(9 + r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function put(s, x, y) { V = [s, x, y]; $("wo").setAttribute("transform", "scale(" + s.toFixed(4) + ") translate(" + (-x).toFixed(1) + " " + (-y).toFixed(1) + ")"); }
    function camTo(s, x, y, ms, cb) { var a = V.slice(); run37(T(ms), function (u) { u = es39(u); put(mix47(a[0], s, u), mix47(a[1], x, u), mix47(a[2], y, u)); }, cb); }
    // ---- the parts that move
    function ball(x, y, rot) { M.bx = x; M.by = y; in28("ml", gAt(0, 0, 1, '<g transform="translate(' + x + " " + (y - 23) + ") rotate(" + (rot || 0) + ') translate(0 23)">' + gAt(0, 0, 0.86, toy90("ball")) + "</g>")); }
    function car(x, y, rot) { in28("mc", '<g transform="translate(' + x + " " + y + ") rotate(" + (rot || 0) + ')">' + gAt(0, 0, 0.92, toy90("car")) + "</g>" + (y > 204 ? "" : "")); }
    function buck(k, h) { var y = 236 + 46 * k; in28("mr", '<path d="M596 ' + (y - 52) + " V58 M596 58 H800 M800 58 V" + (M.op ? 100 : 196) + '"' + s19(K19, 4) + ' fill="none"/>' + pul94(596, 60) + pul94(800, 60) + gAt(596, y + 60, 1, con90("bucket", h || "", { dy: 30 })) + '<path d="M556 ' + (y - 12) + " L596 " + (y - 52) + " L636 " + (y - 12) + '" fill="none"' + s19(K19, 4) + "/>"); }
    function jack(u, l) { M.op = u > 0 || M.lid; in28("mj", gAt(800, 306, 1, jbx94(u > 0 ? gAt(0, -20, 0.84, jac94(u, l)) + (M.bell === "in" ? gAt((l || 0) * 0.84, -20 - 0.84 * (34 + 84 * u) - 48, 0.8, bll94()) : "") : "", M.op)) + (M.op ? '<g transform="translate(800 80) rotate(-10)">' + R30(-84, -8, 168, 18, 4, "#CB9A5F", K19, 5) + "</g>" : "")); }
    function bell(k, rot) { M.bell = k; in28("mb", k === "by" ? '<g transform="translate(922 306) rotate(' + (rot || 0) + ')">' + bll94(1) + "</g>" : k === "on" ? '<g transform="translate(800 200) rotate(' + (rot || 0) + ')">' + bll94(1) + "</g>" : ""); }
    function sign(u, bow) { in28("ms", gAt(1130, 306, 1, sig94(u, bow))); }
    function setup() { M = { bell: "" }; in28("mm", mch94({ road: r > 1 })); shk94("mm", 0); in28("bt", ""); buck(0); jack(0, 0); if (r > 0) ball(82, 110); car(292, 197); bell(""); in28("gg", ""); if (r === 0) in28("gg", gAt(330, 306, 0.94, con90("bucket", "")) ); if (r === 2) in28("gg", ""); }
    // the places (rounds 1 and 3) are light rings right in the machine; round 2 has three pictures of roads
    var PL = [{ by: [2, 306, 0, -24], on: [82, 110, 0, -26], in: [330, 270, 0, -16] }, {}, { on: [800, 200, 0, -28], by: [922, 306, 0, -28], in: [800, 306, 0, -40] }];
    function toy() { return r === 0 ? gAt(0, 0, 0.86, toy90("ball")) : bll94(1); }
    function item() {
      it = R4[r]; r = ["ball", "car", "bell"].indexOf(it.id); miss = false; title(GAMES[3], (r + 1) + " / 3"); note(""); ["fx", "cd", "dq"].forEach(function (k) { in28(k, ""); }); setup(); var v = VW94[r]; put(v[0], v[1], v[2]); choices();
      S.X = X; S.Y = Y; it.A.forEach(function (w, i) { in28("t" + i, hitAt(X[i], Y[i], r === 1 ? 176 : 150, 148)); }); ask();
    }
    function choices() {
      var v = VW94[r]; if (r === 1) { X = [104, 300, 496]; Y = [253, 253, 253]; in28("dq", R30(-6, 174, 612, 170, 10, "#5B6585", K19, 5)); in28("cd", it.A.map(function (w, i) { return R30(X[i] - 88, 179, 176, 148, 14, "#fff", "#FFC21F", 6) + gAt(X[i] - 6, 312, 0.9, pcr94(w)); }).join("")); mv73("dc", 0, 0, 1); return; }
      mv73("dc", 0, 0, 1); X = it.A.map(function (w) { return Math.max(76, Math.min(524, (PL[r][w][0] - v[1]) * v[0])); }); Y = it.A.map(function (w) { var p = PL[r][w]; return Math.max(76, Math.min(256, (p[1] + p[3] - v[2]) * v[0])); });
      in28("cd", it.A.map(function (w, i) { return '<g class="glo94"><circle cx="' + X[i] + '" cy="' + Y[i] + '" r="50" fill="#FFF3B0"' + s19("#FFC21F", 7) + "/></g>" + gAt(X[i], Y[i] + (r ? 35 : 30), r ? 1.1 : 1.15, toy()); }).join(""));
    }
    function ask() { S.busy = false; ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap94(); var w = it.A[i], ok = w === it.w; if (!ok) { miss = true; no69(); }
      if (r === 1) { run37(T(360), function (u) { mv73("dc", 0, 170 * u, 1); }); } else in28("cd", ""); place(w); if (ok) { mark(!miss, rcq55(it, "ps-")); yes94(it); } ok ? right() : wrong(w); }
    function place(w) {
      var p = PL[r][w]; if (r === 0) { if (w === "in") in28("gg", gAt(330, 306, 0.94, con90("bucket", gAt(0, 0, 0.92, toy90("ball")), { dy: 40 }))); else ball(p[0], p[1]); w === "on" ? SFX.on93() : w === "by" ? SFX.by93() : SFX.plu94(); } else if (r === 1) in28("rd", w === "off" ? gAt(390, 200, 1, '<path d="M-116 -3 H146"' + s19("#5B6585", 12) + '/><path d="M-110 -3 H142"' + s19("#fff", 2.4) + "/>") : w === "by" ? gAt(390, 200, 1, '<path d="M-116 -3 H66"' + s19("#5B6585", 12) + '/><path d="M-110 -3 H62"' + s19("#fff", 2.4) + "/>") : gAt(350, 200, 1, '<ellipse cy="-3" rx="84" ry="11" fill="none"' + s19("#5B6585", 12) + "/>")); else { bell(w); w === "on" ? SFX.on93() : w === "by" ? SFX.by93() : SFX.plu94(); if (w === "in") in28("mb", ""); }
    }
    // the big train rumbles past, everything shakes
    function train(cb) { SFX.rum93(); SFX.cho93(0.5); in28("bt", '<g id="tn">' + gAt(0, 176, 0.92, trn93(2, { roll: 1, day: 1 })) + "</g>"); shk94("mm", 1); var x = V[1], w = 600 / V[0]; run37(T(1500), function (u) { mv73("tn", mix47(x - 170, x + w + 330, u), 0, 1); }, function () { in28("bt", ""); }); later(function () { shk94("mm", 0); cb(); }, T(900)); }
    function rollB(cb) { SFX.rll94(); run37(T(620), function (u) { u = u * u; var x = mix47(82, 254, u); ball(x, x < 104 ? 110 : Math.min(200, 110 + (x - 104) * 0.682), u * 420); }, function () { SFX.tap94(); SFX.boi55(); cb(); }); }
    function wrong(w) {
      function tell(f) { say(it.X[w], function () { if (f) return f(again); again(); }); }
      function again() { SFX.whoosh(); if (r === 1) { setup(); run37(T(360), function (u) { mv73("dc", 0, 170 * (1 - u), 1); }); } else { setup(); choices(); } var v = VW94[r]; put(v[0], v[1], v[2]); ask(); }
      if (r === 0) return train(function () { if (w === "by") run37(T(700), function (u) { ball(2, 306 - 14 * Math.abs(Math.sin(u * 9.4)), 14 * Math.sin(u * 9.4)); }); later(tell, T(500)); });
      if (r === 1) { return camTo(1.05, 30, 20, 420, function () { train(function () { rollB(function () { if (w === "on") { SFX.rll94(); run37(T(2200), function (u) { var a = -2.4 + u * 12.57; car(350 + 84 * Math.cos(a), 197 + 9 * Math.sin(a), 0); }); later(tell, T(700)); } else run37(T(700), function (u) { car(mix47(292, 444, es39(u)), 197); }, function () { SFX.by93(); tell(); }); }); }); }); }
      // on: the bell stands on the lid while the voice reads; then Jack throws it off. in: the lid springs open, the bell looks out of the box
      return train(function () {
        if (w === "on") return later(function () { tell(function (cb) { M.lid = 1; SFX.sqz33(); run37(T(600), function (u) { jack(Math.max(0.01, es39(u) * 0.5), 0); in28("mb", '<g transform="translate(' + (800 - 110 * u) + " " + (200 + 100 * u * u - 60 * Math.sin(u * 3.14)) + ") rotate(" + -200 * u + ')">' + bll94(1) + "</g>"); }, function () { SFX.boi55(); SFX.gig55(); later(cb, T(500)); }); }); }, T(300));
        SFX.sqz33(); M.op = 1; buck(0); run37(T(600), function (u) { in28("mj", gAt(800, 306, 1, jbx94(gAt(0, -8 - 38 * es39(u), 0.84, bll94(1)), 1))); }, function () { SFX.gig55(); tell(); });
      });
    }
    function right() {
      var n = wait60(3, more); confetti(12); in28("fx", tag94(it, 300, r ? 56 : 300, 0.86)); say("a4_" + it.id, n); fst69(9 + r, X[it.A.indexOf(it.w)], Y[it.A.indexOf(it.w)], n);
      later(function () {
        if (r === 0) return camTo(1.05, 0, 20, 420, function () { train(function () { rollB(function () { run37(T(500), function (u) { car(mix47(292, 372, es39(u)), 197); }, function () { SFX.gig55(); later(n, T(700)); }); }); }); });
        camTo(1, 0, 6, 420, function () { train(function () { rollB(function () { drive(function () { r === 1 ? empty() : ding(); }); }); }); });
      }, T(500));
      // the car over the edge into the bucket, the bucket sinks, the rope opens the lid, Jack springs out
      function drive(cb) {
        SFX.rll94(); run37(T(700), function (u) { u = u * u; car(mix47(292, 548, u), 197); }, function () { SFX.off93(); run37(T(520), function (u) { car(mix47(548, 596, u), 197 + 70 * u * u, 70 * u); }, function () { SFX.plu94(); in28("mc", ""); var h = '<g transform="rotate(40)">' + gAt(0, 0, 0.8, toy90("car")) + "</g>"; camTo(1, 420, 6, 500); run37(T(420), function (u) { buck(es39(u), h); }, function () { M.lid = 1; M.op = 1; buck(1, h); SFX.sqz33(); run37(T(420), function (u) { jack(Math.max(0.01, es39(u)), 0); }, cb); }); }); });
      }
      function empty() { SFX.gig55(); run37(T(900), function (u) { jack(1, 40 * Math.sin(u * 6.28)); }, function () { later(n, T(500)); }); }
      function ding() { run37(T(420), function (u) { jack(1 - 0.3 * es39(u), 96 * u * u); }, function () { SFX.bel57(0.5); later(function () { SFX.bel57(0.4); }, T(320)); run37(T(700), function (u) { bell("by", 16 * Math.sin(u * 25) * (1 - u)); }); camTo(1, 640, 6, 600, function () { SFX.whoosh(); in28("gg", '<g id="bw"><path d="M0 0 Q-34 -30 -32 2 Q-32 20 0 2 Q32 20 32 2 Q34 -30 0 0Z" fill="#FF8FB3"' + s19(K19, 4) + "/></g>"); run37(T(700), function (u) { sign(es39(u), 0); mv73("bw", 1130 - 30 * u, 118 + 180 * u * u, 1, 90 * u); }, function () { SFX.on93(); SFX.fanfare(); confetti(24); later(n, T(500)); }); }); }); }
    }
    function more() { later(function () { in28("fx", ""); r++; if (r >= R4.length) return last(); if (r === 1) return cup94(my, "day", "cup", item); item(); }, T(300)); }
    // Robot is the station master; the first train stops here
    function last() {
      S.busy = S.over = true; r = 3; ["fx", "cd", "dq", "gg"].forEach(function (k) { in28(k, ""); }); [0, 1, 2].forEach(function (i) { in28("t" + i, ""); }); world('<g pointer-events="none">' + sta94() + '<g id="tn"></g>' + gAt(300, 268, 0.9, sig94(1, 0)) + "</g>" + lay59(["p0", "st"])); in28("st", bar69(12)); in28("tn", trn93(3, { day: 1, roll: 1 })); in28("p0", gAt(474, 326, 1.05, rob93({ cap: 1 })) + '<g id="hb">' + bll94(0.62) + "</g>" + gAt(110, 326, 0.8, bea94("wave")) + gAt(196, 326, 0.78, rab94("clap")) + gAt(386, 326, 0.78, mnk94("clap"))); SFX.cho93(0.9);
      run37(T(1900), function (u) { mv73("tn", mix47(-180, 470, 1 - (1 - u) * (1 - u)), 214, 1); mv73("hb", 520, 300, 1, 14 * Math.sin(u * 40)); }, function () { in28("tn", trn93(3, { day: 1 })); SFX.bel57(0.5); confetti(30); }); SFX.bel57(0.4); say("fin4", function () { later(function () { fre94(done); }, T(700)); });
    }
    pnl69("听一听，点一点那个地方！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__d = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function sta94() { return R30(0, 0, 600, 340, 0, "#BFE6FB") + '<path d="M0 150 Q150 100 320 140 T600 130 V260 H0Z" fill="#9BD27F"/><g transform="translate(0 214)">' + rai93(600) + "</g>" + R30(-6, 240, 612, 100, 0, "#E9D3A8", "#B98F4E", 5); }
  function open4g94(cb) {
    world('<g pointer-events="none"><g transform="scale(.6) translate(-20 170)">' + mbg94() + mch94({ road: 0 }) + "</g></g>" + lay59(["st"])); in28("st", bar69(9)); in28("mr", '<path d="M596 184 V58 H800 V196"' + s19(K19, 4) + ' fill="none"/>' + pul94(596, 60) + pul94(800, 60) + gAt(596, 296, 1, con90("bucket", "")) + '<path d="M556 224 L596 184 L636 224" fill="none"' + s19(K19, 4) + "/>"); in28("mj", gAt(800, 306, 1, jbx94("", 0))); in28("mc", gAt(292, 197, 0.92, toy90("car"))); SFX.rum93();
    in28("bt", '<g id="tn">' + gAt(0, 176, 0.92, trn93(3, { roll: 1, day: 1 })) + "</g>"); run37(T(3600), function (u) { mv73("tn", mix47(-200, 1700, u), 0, 1); }); opn60("i4", 3, [], cb);
  }
  /* ---- free: My Table. A tap puts a toy there, a second one on top of it; then the train comes, everything shakes ---- */
  var FT94 = ["duck", "robot", "car", "teddy", "boat", "penguin", "drum", "ball"], FP94 = [[232, 196], [368, 196], [74, 318], [526, 318]];
  function fre94(done) {
    run++; var my = run, S = { busy: true }, A = [[], [], [], []], n = 0, X = [226, 374, 76, 524, 76, 524], Y = [128, 128, 254, 254, 98, 98]; title(GAMES[3], "🎁");
    world('<g pointer-events="none">' + nig93({ day: 1, no: 1 }) + '<g id="fb"></g>' + gAt(300, 318, 1.27, tbl93("", 246)) + "</g>" + lay59(["a0", "a1", "a2", "a3", "fy"]) + hits69(6) + '<g pointer-events="none"><g class="glo94">' + R30(8, 40, 136, 96, 16, "#BFE6FB", K19, 7) + gAt(66, 116, 0.36, trn93(1, { day: 1 })) + '</g><g class="glo94">' + R30(456, 40, 136, 96, 16, "#FFE14D", K19, 7) + tt9("🪕 Song ▶", 524, 98, 26, "#1E2A4A", 800) + "</g></g>");
    function pile(i) { in28("a" + i, A[i].map(function (w, j) { return gAt(FP94[i][0], FP94[i][1] - j * 62, 0.92, tyy94(w)); }).join("")); }
    [[150, 148], [150, 148], [148, 148], [148, 148], [148, 148], [148, 148]].forEach(function (s, i) { in28("t" + i, hitAt(X[i], i < 2 ? 128 : Y[i], s[0], i > 3 ? 148 : s[1])); ends37("t", i, function () { i < 4 ? put(i) : i === 4 ? train() : song(); }); });
    function song() { if (!can28(my, S)) return; S.busy = S.over = true; hush(); SFX.fanfare(); end94(done); }
    function put(i) {
      if (!can28(my, S)) return; S.busy = true; S.tk = (S.tk || 0) + 1; hush(); if (A[i].length > 1 || (i > 1 && A[i].length)) A[i] = []; var w = FT94[n++ % FT94.length], k = A[i].length; pile(i); var p = [FP94[i][0], FP94[i][1] - k * 62]; in28("fy", '<g id="fz">' + tyy94(w) + "</g>"); SFX.whoosh(); run37(T(420), function (u) { var q = arcp([300, 30], p, es39(u), 10); mv73("fz", q[0], q[1], 0.92); }, function () { in28("fy", ""); A[i].push(w); pile(i); i < 2 ? SFX.on93() : SFX.by93(); S.busy = false; say(i > 1 ? "p_by" : k ? "p_top" : "p_on"); });
    }
    // what stands on another toy, and a ball or a car, hops off; the others hold tight
    function train() {
      if (!can28(my, S)) return; S.busy = true; S.tk = (S.tk || 0) + 1; hush(); if (!A[0].length && !A[1].length) { say("p_no"); S.busy = false; return; } SFX.rum93(); SFX.cho93(0.8); [0, 1, 2, 3].forEach(function (i) { shk94("a" + i, 1); });
      later(function () { var F = []; [0, 1].forEach(function (i) { A[i].forEach(function (w, j) { if (j || w === "ball" || w === "car") F.push([i, w, j]); }); A[i] = A[i].filter(function (w, j) { return !(j || w === "ball" || w === "car"); }); pile(i); }); in28("fy", F.map(function (f, j) { return '<g id="z' + j + '">' + tyy94(f[1]) + "</g>"; }).join("")); if (F.length) SFX.off93(); run37(T(900), function (u) { F.forEach(function (f, j) { var s = f[0] ? 1 : -1, a = FP94[f[0]], v = Math.max(0, Math.min(1, u * 1.15 - j * 0.07)); mv73("z" + j, a[0] + s * (92 * v + 30 * v * v), a[1] - f[2] * 62 - 50 * Math.sin(v * 3.14) + (124 + f[2] * 62) * v * v, 0.92, s * 360 * v); }); }, function () { [0, 1, 2, 3].forEach(function (i) { shk94("a" + i, 0); }); if (F.length) SFX.plu94(); S.busy = false; say(F.length ? "p_off" : "p_all"); later(function () { if (!S.busy && my === run) in28("fy", ""); }, T(900)); }); }, T(900));
    }
    S.busy = false; pnl69("点一点，把玩具放上去！点小火车，桌子就会发抖！点黄色的大牌子，一起唱歌！", my, S, function () { ask69(my, S, "free"); }); ask69(my, S, "free");
    window.__d = function () { return hk73(S, my, X, Y, ["0", "1", "2", "3", "train", "song"], { w: "song", fr: 0, on: n, sp: A.map(function (a) { return a.length; }).join(""), r: -1 }); };
  }
