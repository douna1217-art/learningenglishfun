  /* ---------- between the games ---------- */
  var FL97 = [["Oh no!", "毛线球滚走了！"], ["Good night!", "奶奶把袜子放进小船！"], ["A party!", "火烈鸟想开舞会！蛋糕在哪里？"]];
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var my = run, N = FL97[i], end = wait60(2, function () { cb(); }); gtitle.innerHTML = "<b>" + N[0] + "</b><span>" + N[1] + "</span>"; world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["o0", "o1", "o2", "o3", "fx", "st"])); in28("st", bar69([3, 6, 9][i])); pn31("<b>Look and listen!</b>", N[1]); say("f" + (i + 1), end);
    if (i === 0) {
      in28("bg", mea97() + gAt(440, 318, 1.3, gma97("wave")) + gAt(352, 322, 1.1, bsk96(WOL96))); in28("o0", yar96()); in28("o1", qud46("dog", { run: 1 })); SFX.rol97(); run37(T(2300), function (u) { var x = 200 - 290 * u * u; mv73("o0", x, 296 - 22 * Math.abs(Math.sin(u * 9)) * (1 - u), 1.5, -900 * u * u); mv73("o1", Math.max(x + 96, 96), 318, 0.9, 0, 1); in28("o2", yrn97([[336, 286], [312, 320], [Math.max(-10, x), 322]])); }, function () { SFX.boi55(); in28("o1", qud46("dog", {})); later(end, T(400)); });
    } else if (i === 1) {
      in28("bg", bea96({ t: "eve" }) + gAt(76, 316, 1.25, gma97())); [0, 1, 2].forEach(function (j) { var x = 210 + j * 138; in28("o" + j, gAt(x, 232, 1.5, boa96({ sock: 0 }))); later(function () { in28("fx", '<g id="sk">' + sok96({}) + "</g>"); run37(T(480), function (u) { var q = arcp([104, 236], [x + 8, 200], u, 70); mv73("sk", q[0], q[1], 1.1, 360 * u); }, function () { in28("fx", ""); SFX.plop34(); in28("o" + j, gAt(x, 232, 1.5, boa96({}))); if (j === 2) later(end, T(500)); }); }, T(300 + j * 750)); });
    } else {
      in28("bg", bea96({ t: "day" }) + gAt(462, 322, 0.9, tbl97([], "cake"))); [0, 1, 2, 3].forEach(function (j) { in28("o" + j, '<g class="hop97" style="animation-delay:' + j * -0.17 + 's">' + gAt(44 + j * 72, 318 - (j % 2) * 20, 0.62, fla96({ s1: 1 })) + "</g>"); }); in28("fx", gAt(552, 324, 0.9, mon97("wave"))); SFX.gig55(); later(end, T(2200));
    }
  }
  /* ---------- the red thread: the whole trip in one picture, then the party on the beach ---------- */
  function end97(done) {
    run++; var my = run, i; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🧶 From the farm to the sea!</b><span>从农场来，到大海去！</span>"; var A = RD97[0] || wig97(AN97.farm, AN97.house), B = RD97[2] || wig97(AN97.house, AN97.sea), W = A.concat(B), L = len97(W);
    world('<g pointer-events="none"><g id="wo">' + map97() + '<g id="rd">' + [wig97(AN97.store, AN97.house), [[250, 60], [170, 74]], [[300, 92], [172, 104]], wig97([446, 150], [450, 216]), [[486, 262], [530, 252], [566, 240]], [[486, 290], [520, 300], [556, 298]]].concat(RD97[1] ? [RD97[1]] : []).slice(RD97[1] ? 1 : 0).map(function (p) { return yrn97(p, 1); }).join("") + gAt(256, 66, 0.3, she96({ bare: 1 })) + gAt(306, 100, 0.3, she96({ bare: 1 })) + gAt(576, 246, 0.4, boa96({})) + gAt(566, 304, 0.4, boa96({})) + '</g><g id="yn"></g><g id="fl"></g><g id="gm"></g></g></g>' + lay59(["fx", "st"])); in28("st", bar69(12)); pn31("<b>Look and say it with me!</b>", "看一看，跟着说一说！");
    window.__p = function () { return { can: false, open: false, X: [], Y: [], O: [], st: 0 }; }; var n = wait60(2, function () { later(party, T(500)); }); say("all", n); in28("gm", grb96({ roll: 1, h: skk97() })); in28("fl", fla97("from", 160, 128, 0.7)); SFX.frm96();
    run37(T(4600), function (u) { var k = mix47(2.3, 1, es39(Math.min(1, u * 1.15))), q = at97(W, L, Math.min(1, u * 1.08)), cx = Math.max(0, Math.min(600 - 600 / k, q.p[0] - 300 / k)), cy = Math.max(0, Math.min(330 - 330 / k, q.p[1] - 170 / k)); $("wo").setAttribute("transform", "scale(" + k.toFixed(3) + ") translate(" + (-cx).toFixed(1) + " " + (-cy).toFixed(1) + ")"); in28("yn", yrn97(cut97(W, L, Math.min(1, u * 1.08)))); mv73("gm", q.p[0], q.p[1] + 8, 0.44, 0, q.f); }, function () { in28("fl", fla97("from", 160, 128, 0.7) + fla97("to", 436, 272, 0.7)); in28("gm", grb96({ h: skk97() })); SFX.to96(); confetti(30); n(); });
    function party() { gtitle.innerHTML = "<b>🦩 The beach party!</b><span>海滩舞会！</span>"; world('<g pointer-events="none">' + pab97() + FX97.map(function (x, i) { return '<g class="hop97" style="animation-delay:' + i * -0.17 + 's">' + gAt(x, 306, 0.74, fla96({ s1: 1 })) + "</g>"; }).join("") + gAt(46, 322, 0.86, mon97("wave")) + gAt(560, 322, 0.86, act72("wave", "bear", { bare: 1 })) + "</g>" + lay59(["st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！"); confetti(40); SFX.apl60(); say("g1", function () { if (my === run) later(function () { song97(done); }, T(300)); }); }
  }
  var FX97 = [128, 238, 348, 458];
  function pab97() { return bea96({ t: "eve" }) + '<path d="M-6 46 Q150 92 300 46 T606 46" fill="none"' + s19(K19, 4) + "/>" + [[60, 66], [140, 72], [220, 62], [380, 34], [460, 30], [540, 40]].map(function (p, i) { return '<g class="' + (i % 2 ? "glo97" : "") + '">' + gAt(p[0], p[1] + 40, 0.9, R30(-11, -40, 22, 30, 7, ["#FFD23F", "#FF8FB3", "#6FC0F0"][i % 3], K19, 4) + R30(-8, -46, 16, 7, 2, "#8A5628", K19, 3) + R30(-8, -11, 16, 8, 2, "#8A5628", K19, 3)) + "</g>"; }).join("") + '<g id="ck">' + gAt(556, 236, 0.5, tbl93(gAt(0, 0, 1.3, cak82()), 130)) + "</g>" + gAt(50, 236, 0.34, drm93({})); }
  /* ---------- the song: cumbia with flute, scraper and hand drum. song_plain.mp3 (our own words, beat and tune) ---------- */
  var SB97 = 0.35, IN97 = 4;
  function word97(b) { return b < 0 || b >= 48 ? "" : b < 8 ? "from" : b < 12 ? "clap" : b < 20 ? "to" : b < 24 ? "tap" : b < 27.8 ? "from2" : b < 32 ? "to2" : b < 36 ? "hop" : b < 39.8 ? "from3" : b < 44 ? "to3" : "stop"; }
  function sgn97(k) { var c = CO97[k]; return R30(-104, -40, 208, 80, 16, "#fff", c, 7) + gAt(-78, 32, 0.76, flg96(k)) + tt9(k, 34, 16, 48, c, 800); }
  function song97(done) {
    run++; var my = run, open = false, lz = 0, now = "-", t0 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🥁 From the farm to the sea!</b><span>海滩昆比亚舞</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + pab97() + '<g id="bk"></g>' + lay59(["f0", "f1", "f2", "f3", "g0", "g1", "fr", "tg"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🥁 <b>Dance with the flamingos!</b><small>跟着音乐一起跳！拍拍手，跺跺脚，跳一跳，最后停住！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    function pose(v) { FX97.forEach(function (x, i) { in28("f" + i, fla96(v === "stop" ? { s1: 1, shut: 1 } : { pose: "dance", s1: 1, t: 1.4, off: i * 0.35 })); }); }
    function set(k) {
      var w = k.replace(/\d/, ""); if (now === "-" || k === "stop" || now === "stop") pose(k); in28("tg", w === "from" || w === "to" ? '<g class="pop69" style="transform-origin:300px 90px">' + gAt(w === "from" ? 150 : 450, 86, 0.94, sgn97(w)) + "</g>" : "");
      /* the sea is free for the boat */ if ($("ck")) $("ck").style.display = k === "from3" || k === "to3" || k === "stop" ? "none" : ""; in28("bk", k === "from" ? gAt(76, 232, 0.7, frm96()) : k === "to" ? "" : k === "from3" || k === "to3" || k === "stop" ? gAt(76, 232, 0.7, frm96()) + '<g id="sb">' + boa96({}) + "</g>" : ""); if (k === "from2" || k === "to2" || k === "hop") in28("fr", '<g>' + gAt(66, 326, 0.9, log97()) + gAt(540, 326, 1, flw97()) + '</g><g id="fg">' + ani76("frog", "stand", { still: 1 }) + "</g>"); else in28("fr", "");
      in28("g0", mon97(k === "clap" ? "clap" : k === "stop" ? "" : "dance")); in28("g1", act72(k === "clap" ? "clap" : k === "stop" ? "stand" : "dance", "bear", k === "stop" ? { bare: 1, still: 1 } : { bare: 1 })); mv73("g0", 40, 324, 0.8); mv73("g1", 562, 324, 0.8);
    }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB97 - IN97, t = Date.now(), k = word97(b);
      if (!open && t - lz > 30) {
        lz = t; if (k !== now) { if (k === "" && now !== "-") confetti(50); if (k || now === "-") { set(k || "-"); now = k; t0 = b; } }
        var beat = Math.abs(Math.sin(b * 1.5708)), hi = now === "hop" ? 26 : now === "tap" ? 5 : now === "stop" ? 0 : 10; FX97.forEach(function (x, i) { mv73("f" + i, x + (now === "stop" ? 0 : 8 * Math.sin(b * 1.5708)), 306 - hi * Math.abs(Math.sin(b * 1.5708 + (now === "hop" ? 0 : (i % 2) * 1.5708))), 0.74); });
        if ($("fg")) { var u = Math.max(0, Math.min(1, (b - 27.8) / 4)); mv73("fg", now === "from2" ? 118 : mix47(118, 486, u), 322 - (now === "to2" ? 60 * Math.abs(Math.sin(u * 9.42)) : now === "hop" ? 24 * beat : 0), 1.1); } if ($("sb")) mv73("sb", mix47(130, 540, Math.max(0, Math.min(1, (b - 36.4) / 7.4))), 214, 1.2, 4 * Math.sin(b * 2));
      }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function after() { open = true; if ($("ck")) $("ck").style.display = ""; in28("bk", ""); in28("tg", ""); in28("fr", ""); FX97.forEach(function (x, i) { in28("f" + i, fla96({ s1: 1 })); mv73("f" + i, x, 306, 0.74); }); confetti(40); SFX.apl60(); note("🥁 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }
    function sing() { open = false; now = "-"; note(""); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.tap97(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  function log97() { return '<path d="M-46 0 V-26 H34 V0Z" fill="#8A5A34"' + s19(K19, 5) + '/><ellipse cx="36" cy="-13" rx="10" ry="14" fill="#E9C594"' + s19(K19, 4) + '/><ellipse cx="36" cy="-13" rx="4" ry="6" fill="none"' + s19("#8A5A34", 3) + '/><path d="M-36 -17 H10 M-30 -8 H16"' + s19("#5A3410", 3) + "/>"; }
  function flw97() { return '<path d="M0 0 V-40 M0 -14 q12 -12 20 -6"' + s19("#2F8F46", 6) + ' fill="none"/>' + [0, 1, 2, 3, 4].map(function (i) { var a = i * 1.257 - 1.57; return '<circle cx="' + (13 * Math.cos(a)).toFixed(1) + '" cy="' + (-48 + 13 * Math.sin(a)).toFixed(1) + '" r="10" fill="#FF8FB3"' + s19(K19, 3.6) + "/>"; }).join("") + '<circle cy="-48" r="8" fill="#FFD23F"' + s19(K19, 3.6) + "/>"; }
  /* ---------- the finish page: night; the flamingos change legs; Grandma has four more socks; then a door ---------- */
  function mine17() { return null; }
  function bag97() { return '<path d="M-34 0 L-28 -44 H28 L34 0Z" fill="#8C5BC9"' + s19(K19, 5) + '/><path d="M-16 -44 Q0 -76 16 -44" fill="none"' + s19(K19, 5) + "/>"; }
  function mlk97() { return R30(-20, -44, 40, 44, 6, "#fff", K19, 5) + '<path d="M20 -34 q18 2 14 16 q-4 8 -14 6" fill="none"' + s19(K19, 5) + '/><ellipse cy="-44" rx="20" ry="6" fill="#FFFDF6"' + s19(K19, 4) + '/><path d="M-20 -22 H20"' + s19("#6FC0F0", 7) + "/>"; }
  function fpc97(o) {
    var h; if (o === 3) h = R30(0, 0, 600, 330, 0, "#1B2550") + str82(60, 60, 6) + str82(520, 50, 6) + str82(470, 120, 5) + R30(130, -10, 340, 296, 0, "#F2B98A", K19, 6) + gAt(300, 282, 1.36, doo97()) + R30(-10, 280, 620, 60, 0, "#5D8A5A", K19, 5) + R30(170, 284, 260, 26, 4, "#C9CFDD", K19, 5) + gAt(212, 290, 1.5, sou60()) + gAt(394, 290, 1.1, mlk97());
    else h = bea96({ t: "night" }) + (o === 2 ? [58, 126, 194, 262] : [64, 172, 280, 388]).map(function (x) { return gAt(x, 304, o === 2 ? 0.64 : 0.9, fla96({ s1: o !== 1, shut: o !== 1, o: o === 1 })); }).join("") + (o === 2 ? gAt(358, 312, 1.06, gma97("wave")) + [-24, -9, 7, 21].map(function (d, i) { return gAt(438 + d, 264 - (i % 2) * 7, 0.62, sok96({})); }).join("") + gAt(438, 314, 1.06, bag97()) + gAt(528, 314, 0.8, sna96({ sock: 1 })) : gAt(540, 318, 1.1, sna96({})));
    return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + h + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>";
  }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + fpc97(0) + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Good night! Tap the flamingos! <small>晚安！点一点火烈鸟！</small></div>'; }
  function tz67() {
    var o = 0, mv = 0, my = run, fp = $("fp"); window.__fb = function () { return mv; }; window.__fo = function () { return o; };
    if (fp) fp.addEventListener("click", function () {
      if (mv || my !== run) return; hush(); mv = 1; o = (o + 1) % 4; fp.innerHTML = '<g class="' + (o === 1 ? "hop97" : "") + '">' + fpc97(o) + "</g>"; later(function () { mv = 0; }, T(700)); if (o === 1) { SFX.boi55(); later(function () { if (my === run && o === 1) fp.innerHTML = fpc97(1); }, T(740)); say("z_cold", function () { say("z_four"); }); } else if (o === 2) { SFX.gig55(); say("z_know", function () { say("z_more"); }); } else if (o === 3) { SFX.chime(); say("z_next"); } else { SFX.whoosh(); say("tz1"); }
    });
    say("tz1");
  }
  function her97() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(1.14)">' + bea96({ t: "eve" }) + "</g>" + [70, 190].map(function (x, i) { return gAt(x, 352, 1.24, fla96({ s1: i === 0, shut: i })); }).join("") + gAt(388, 338, 3, boa96({})) + gAt(530, 366, 1.36, gma97("wave")) + gAt(300, 366, 1, sna96({ sock: 1 })) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end97(function () { __lefTest.startGame(4, 0); }); };
