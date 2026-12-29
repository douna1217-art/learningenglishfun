  /* ---------- between the games ---------- */
  var FL94 = [["Dark!", "灯晃呀晃，灭了！玩具不见了！"], ["Good morning!", "小熊开着小火车送礼物！"], ["A good idea!", "桌子会发抖，我们来做一台机器！"]];
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var my = run, N = FL94[i], end = wait60(2, function () { cb(); }); gtitle.innerHTML = "<b>" + N[0] + "</b><span>" + N[1] + "</span>"; world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["fx", "st"])); in28("st", bar69([3, 6, 9][i])); pn31("<b>Look and listen!</b>", N[1]); say("f" + (i + 1), end);
    if (i === 0) {
      in28("bg", nig93({ cur: 0 }) + '<g class="shk93">' + shl93(30, 170, 330, gAt(90, 0, 1, tyy94("teddy")) + gAt(180, 0, 1, tyy94("car")) + gAt(270, 0, 1, tyy94("ball"))) + "</g>"); in28("fx", R30(262, 0, 76, 84, 0, "#33427C") + R30(262, 0, 14, 84, 0, "#3B4B8A") + R30(322, 0, 14, 84, 0, "#3B4B8A") + '<g id="lp"><path d="M0 0 V34"' + s19(K19, 5) + '/><path d="M-28 58 L-14 32 H14 L28 58Z" fill="#E5324E"' + s19(K19, 5) + '/><circle cy="62" r="11" fill="#FFF3B0"' + s19(K19, 3.4) + "/></g>"); mv73("lp", 300, 0, 1); SFX.rum93();
      run37(T(1500), function (u) { mv73("lp", 300, 0, 1, 26 * Math.sin(u * 16)); }, function () { SFX.tap94(); in28("bg", R30(0, 0, 600, 340, 0, "#1A2350")); in28("fx", [[120, 150], [300, 120], [460, 170]].map(function (p) { return '<g class="blk90"><circle cx="' + (p[0] - 13) + '" cy="' + p[1] + '" r="11" fill="#fff"/><circle cx="' + (p[0] + 13) + '" cy="' + p[1] + '" r="11" fill="#fff"/><circle cx="' + (p[0] - 11) + '" cy="' + p[1] + '" r="5" fill="#1E2A4A"/><circle cx="' + (p[0] + 15) + '" cy="' + p[1] + '" r="5" fill="#1E2A4A"/></g>'; }).join("")); SFX.gig55(); later(end, T(1500)); });
    } else if (i === 1) {
      in28("bg", land94()); in28("fx", '<g id="e1">' + eng93({ roll: 1, par: par94() }) + "</g>"); SFX.toot69(); run37(T(2200), function (u) { mv73("e1", mix47(-120, 150, es39(u)), 326, 1.3); }, function () { in28("e1", eng93({ par: par94() })); SFX.chime(); later(end, T(600)); });
    } else {
      in28("bg", R30(0, 0, 600, 340, 0, "#BFE6FB") + '<path d="M0 150 Q150 100 320 140 T600 130 V260 H0Z" fill="#9BD27F"/><g transform="translate(0 186)">' + rai93(600) + '</g><g id="tn">' + trn93(3, { roll: 1, day: 1 }) + "</g>" + R30(-6, 222, 612, 120, 0, "#E9D3A8", "#B98F4E", 5) + '<g id="tb">' + gAt(250, 322, 1.1, tbl93('<g id="bl"></g>', 260)) + "</g>"); in28("fx", gAt(506, 324, 1, mnk94("clap"))); shk94("tb", 1); SFX.rum93(); SFX.cho93(0.7);
      run37(T(2600), function (u) { mv73("tn", mix47(-180, 1100, u), 186, 0.96); }); in28("bl", ""); in28("fx", gAt(506, 324, 1, mnk94("clap")) + '<g id="b0">' + gAt(0, 36, 1.2, toy90("ball")) + "</g>"); run37(T(2600), function (u) { var v = Math.max(0, u - 0.62) / 0.38, x = mix47(150, 378, Math.min(1, u / 0.62)); mv73("b0", x + 40 * v, 180 - (u < 0.62 ? 8 * Math.abs(Math.sin(u * 40)) : 0) + 100 * v * v, 1, 700 * u); }, function () { shk94("tb", 0); SFX.zap20(); in28("fx", gAt(506, 324, 1, mnk94("clap")) + gAt(418, 316, 1.2, toy90("ball"))); later(end, T(700)); });
    }
  }
  /* ---------- the party at Toy Station: two big drums, a door ---------- */
  var DW94 = ["monkey", "rabbit", "bear", "duck"], DX94 = [78, 146, 454, 522], BX94 = [170, 226, 374, 434], AX94 = [30, 190, 410, 562];
  function sta95() { return R30(0, 0, 600, 340, 0, "#33427C") + str82(60, 40, 7) + str82(190, 26, 5) + str82(430, 36, 6) + str82(552, 70, 6) + '<circle cx="110" cy="62" r="17" fill="#FFF3B0"/>' + R30(210, 52, 180, 222, 6, "#C93A4C", K19, 6) + '<path d="M194 60 L300 8 L406 60Z" fill="#8E2234"' + s19(K19, 6) + "/>" + R30(-6, 262, 612, 80, 0, "#B98F4E", "#6B5A42", 5) + '<path d="M10 92 Q150 128 210 84 M390 84 Q460 128 594 92"' + s19(K19, 4) + ' fill="none"/>' + [[40, 100], [90, 108], [140, 110], [186, 98], [414, 98], [462, 110], [512, 108], [562, 100]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + (p[1] + 8) + '" r="8" fill="' + ["#FFD23F", "#FF8FB3", "#9BD27F", "#6FC0F0"][i % 4] + '"' + s19(K19, 3) + "/>"; }).join("") + tt9("TOY STATION", 300, 48, 21, "#fff", 800) + gAt(300, 278, 1.18, doo94()); }
  function frd94(w, v) { return w === "duck" ? gAt(0, 0, 1.12, dck62({ laugh: v ? 1 : 0 })) : gAt(0, 0, 0.84, act72(v || "stand", w, v ? { bare: 1 } : { bare: 1, still: 1 })); }
  function drs94() { return gAt(112, 306, 0.8, drm93({})) + gAt(488, 306, 0.8, drm93({})); }
  function end94(done) {
    run++; var my = run; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🚂 The station party!</b><span>玩具车站的舞会！</span>"; world('<g pointer-events="none">' + sta95() + drs94() + "</g>" + lay59(["ck", "st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！");
    in28("ck", DW94.map(function (w, i) { return gAt(DX94[i], 230, 1, frd94(w, "wave")); }).join("") + gAt(300, 326, 0.9, rob93({ cap: 1 }))); confetti(40); SFX.apl60();
    window.__p = function () { return { can: false, open: false, X: [], Y: [], O: [], st: 0 }; }; say("g1", function () { if (my !== run) return; later(function () { song94(done); }, T(300)); });
  }
  /* ---------- the song: bluegrass with banjo and fiddle in the rhythm of a train. song_plain.mp3 (our own words, beat and tune) ---------- */
  var SB94 = 0.35, IN94 = 4;
  function word94(b) { return b < 0 || b >= 48 ? "" : b < 12 ? "on" : b < 24 ? "off" : b < 36 ? "by" : b < 38 ? "on" : b < 40 ? "off" : b < 42 ? "by" : "all"; }
  function sgn94(k) { return R30(-70, -32, 140, 62, 16, "#fff", CO94[k], 7) + tt9(k, 0, 15, 46, CO94[k], 800); }
  function song94(done) {
    run++; var my = run, open = false, lz = 0, now = "-", fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🪕 On! Off! By!</b><span>玩具车站蓝草舞</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + sta95() + '<g id="dr"></g>' + lay59(["f0", "f1", "f2", "f3", "rb", "tg"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🪕 <b>Dance with the toys!</b><small>跟着音乐一起跳！听到 on、off、by，看看大家站在哪里！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    in28("dr", drs94()); var P0 = [], P1 = [], t0 = 0;
    function pl(k) { return DW94.map(function (w, i) { return k === "on" ? [DX94[i], 230] : k === "off" ? [AX94[i], 324] : k === "by" ? [BX94[i], 318] : [[60, 324], [226, 324], [374, 324], [540, 324]][i]; }); }
    function set(k) { DW94.forEach(function (w, i) { in28("f" + i, '<g>' + frd94(w, "dance") + "</g>"); }); P0 = P1.length ? P1 : pl("on"); P1 = pl(k || "on"); in28("tg", CO94[k] ? '<g class="pop69" style="transform-origin:300px 100px">' + gAt(300, 104, 1, sgn94(k)) + "</g>" : ""); }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB94 - IN94, t = Date.now(), k = word94(b);
      if (!open && t - lz > 30) {
        lz = t; if (k !== now) { if (k === "" && now !== "-") confetti(50); if (k || now === "-") { now = k; t0 = b; set(k); if (k === "off") confetti(8); } }
        var j = Math.max(0, Math.min(1, (b - t0) / 0.9)); DW94.forEach(function (w, i) { var beat = Math.abs(Math.sin(b * 1.5708 + (i % 2) * 1.5708)), q = P1.length ? arcp(P0[i], P1[i], es39(j), j < 1 ? 46 : 0) : [0, 0]; mv73("f" + i, q[0], q[1] - (now === "by" ? 6 : 12) * beat, 1, 5 * Math.sin(b * 3.1416)); });
        in28("rb", ""); in28("rb", gAt(300, 328 - 8 * Math.abs(Math.sin(b * 1.5708)), 0.74, rob93({ cap: 1, arms: Math.floor(b) % 2 === 0 })));
      }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function after() { open = true; in28("tg", ""); DW94.forEach(function (w, i) { in28("f" + i, frd94(w, "wave")); }); confetti(40); SFX.apl60(); note("🪕 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }
    function sing() { open = false; now = "-"; P1 = []; note(""); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.tap94(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the finish page: night again; only the cup falls, onto the plate on Duck's head; a boat hops off the train ---------- */
  function mine17() { return null; }
  // o 0: the cup at the edge; 1: on the plate; 2: the boat hops off the train
  function fpc94(o) {
    var st = '<svg x="312" y="44" width="260" height="142" viewBox="0 0 260 142">' + R30(0, 0, 260, 142, 0, "#17204A") + str82(40, 20, 5) + str82(214, 28, 5) + R30(0, 96, 260, 50, 0, "#23365A") + '<path d="M0 118 H260 V142 H0Z" fill="#4F9BE0"/><path d="M10 130 q10 -7 20 0 t20 0 M90 134 q10 -7 20 0 t20 0 M190 130 q10 -7 20 0 t20 0"' + s19("#fff", 3) + ' fill="none"/>' + '<g transform="translate(0 100) scale(.62)">' + rai93(430) + '</g><g id="ft">' + gAt(o === 2 ? 196 : 130, 100, 0.62, trn93(2, { roll: 1 })) + "</g>" + (o === 2 ? '<g id="fbo">' + gAt(0, 0, 0.8, gAt(-12, -26, 0.5, '<path d="M-12 -34 H10 V-10 Q30 -8 28 4 H-12Z" fill="#E5324E"' + s19(K19, 5) + '/><path d="M-12 -26 H10"' + s19("#fff", 6) + "/>") + toy90("boat")) + "</g>" : "") + "</svg>";
    return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + nig93({ no: 1 }) + st + '<path d="M312 44 H572 V186 H312Z" fill="none"' + s19(K19, 7) + "/>" + shl93(24, 128, 250, gAt(50, 0, 0.86, tyy94("teddy")) + gAt(126, 0, 0.86, tyy94("car")) + gAt(200, 0, 0.86, tyy94("ball")), 1)
      + gAt(150, 322, 1.18, tbl93("", 220)) + gAt(100, 208, 1, gls93(3)) + gAt(338, 322, 1.05, dck62({ laugh: o ? 1 : 0 })) + gAt(346, 240, 1, plt93()) + '<g id="fcu">' + (o ? gAt(346, 233, 1.1, cup93()) : gAt(248, 208, 1.1, cup93())) + "</g>" + gAt(480, 322, 0.94, rob93({ cap: 1 })) + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>";
  }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + fpc94(0) + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Night again! Tap the cup! <small>又到晚上了！点一点杯子！</small></div>'; }
  function tz67() {
    var o = 0, mv = 0, my = run, fp = $("fp"); window.__fb = function () { return mv; }; window.__fo = function () { return o; };
    if (fp) fp.addEventListener("click", function () {
      if (mv || my !== run) return; hush(); if (o === 2) { o = 0; fp.innerHTML = fpc94(0); SFX.whoosh(); return; }
      mv = 1; if (o === 0) { SFX.off93(); run37(T(900), function (u) { var a = Math.min(1, u / 0.3), v = Math.max(0, (u - 0.3) / 0.7); in28("fcu", '<g transform="translate(' + (mix47(248, 262, a) + 84 * v) + " " + (208 - 44 * Math.sin(v * 3.14) + 25 * v) + ") rotate(" + (18 * Math.sin(a * 9) + 360 * v) + ')">' + gAt(0, 0, 1.1, cup93()) + "</g>"); }, function () { o = 1; mv = 0; fp.innerHTML = fpc94(1); SFX.on93(); SFX.quack(); say("z_cup"); }); }
      else { o = 2; fp.innerHTML = fpc94(2); SFX.off93(); say("z_boat"); run37(T(1100), function (u) { var v = Math.min(1, u / 0.7), w = Math.max(0, (u - 0.7) / 0.3); mv73("fbo", 40 + 40 * v + 30 * w, 96 - 60 * Math.sin(v * 3.14) + 36 * v, 1, 14 * Math.sin(v * 6)); }, function () { SFX.plop34(); mv = 0; }); }
    });
    say("tz1");
  }
  function her94() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + '<g transform="translate(0 0) scale(1.14)">' + nig93({ cur: 1, win: R30(0, 0, 190, 130, 0, "#17204A") + str82(40, 24, 5) + gAt(120, 126, 0.86, trn93(1, {})) }) + '<g class="shk93">' + shl93(24, 146, 330, gAt(60, 0, 1.15, tyy94("duck")) + gAt(160, 0, 1.15, rob93({})) + gAt(262, 0, 1.1, tyy94("teddy"))) + "</g></g>" + gAt(116, 366, 1.2, mnk94("wave")) + gAt(262, 366, 1.16, bea94()) + gAt(430, 366, 1.2, cus93()) + '<g transform="translate(424 322) rotate(20)">' + gAt(0, 0, 1, tyy94("penguin")) + "</g></g></svg>"; }
  window.__party = function () { my17 = {}; end94(function () { __lefTest.startGame(4, 0); }); };
