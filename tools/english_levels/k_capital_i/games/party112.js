  /* ---------- between the games: the place of the show fills up ---------- */
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var my = run, N = ["幕布、大鼓和圈都准备好了！", "大帐篷搭好了！", "彩灯运到了！"][i]; gtitle.innerHTML = "<b>🎪 The big show</b><span>" + N + "</span>";
    world('<g pointer-events="none"><g id="bg">' + fair112(i) + "</g></g>" + lay59(["fx", "st"])); in28("st", bar69(3 * i + 3)); pn31("<b>Look and listen!</b>", N);
    later(function () { SFX.pop105(); SFX.cho102(); in28("bg", fair112(i + 1, { h: gAt(210, 318, 0.95, who112("me", "jump", {})) })); confetti(20); say("fin" + (i + 1), function () { later(cb, T(700)); }); }, T(900));
  }
  /* ---------- evening: everything that was made ready is used in the show ---------- */
  function rng112(h, u) { return hil111({ t: "eve", sand: 1, u: u == null ? 1 : u }) + lgt112() + (h || ""); }
  function lgt112() { var i, x, s = "", C = ["#FFD23F", "#FF8FA8", "#7CC4EE", "#9BE07A"]; for (i = 0; i < 6; i++) { x = 158 + i * 57; s += '<circle cx="' + x + '" cy="' + (108 + 3 * Math.sin(i)) + '" r="10" fill="' + C[i % 4] + '"' + s19(K19, 4) + "/>"; } return s; }
  function bdr112() { return gAt(-40, 0, 1, frg99("bear", { A: [-24, -44], B: [30, -44] }, {}, 0)); }
  // Bear behind the big drum, one stick up, one stick down
  function bbd112() { return fr74([0, 1, 2, 3], 0.36, 0, function (z, i) { var a = i % 2 ? [-46, -104] : [-34, -74], b = i % 2 ? [34, -74] : [46, -104]; return gAt(0, -8, 1.1, frg99("bear", { A: a, B: b, x: [a, b].map(function (q, j) { var m = j ? -1 : 1; return '<path d="M' + q[0] + " " + q[1] + " l" + m * 16 + " " + (q[1] < -90 ? -16 : 12) + '"' + s19(K19, 9) + '/><path d="M' + q[0] + " " + q[1] + " l" + m * 16 + " " + (q[1] < -90 ? -16 : 12) + '"' + s19("#FFE08A", 4) + "/>"; }).join("") }, { op: i % 2 }, i)) + gAt(0, 0, 0.72, drm93()); }); }
  function shw112(cb) {
    var my = run; gtitle.innerHTML = "<b>🎪 The big show!</b><span>演出开始了！</span>"; pn31("<b>Look and listen!</b>", "看一看，听一听！"); window.__d = null;
    function sc(h) { world('<g pointer-events="none"><g id="bg">' + h + "</g></g>" + lay59(["fx", "st"])); in28("st", bar69(12)); }
    var pull = '<g id="pl">' + gAt(150, 312, 1, '<g transform="scale(-1 1)">' + who112("cat", "stand") + "</g>") + "</g>";
    sc(rng112("", 0) + pull); SFX.crk111(); say("fin4", function () { if (my !== run) return; one(); }); run106(T(2200), function (u) { in28("bg", rng112('<g transform="translate(' + (14 * Math.sin(u * 20)).toFixed(1) + ' 0)"><path d="M96 92 L118 246 L250 262" fill="none"' + s19("#6E4A1E", 9) + '/><path d="M96 92 L118 246 L250 262" fill="none"' + s19("#E0B26A", 4) + "/>" + gAt(172, 306, 1, '<g transform="scale(-1 1)">' + qudc112() + "</g>") + gAt(310, 308, 1.05, '<g transform="scale(-1 1)">' + act74("dog", "stand", { bare: 1, still: 1 }) + "</g>") + "</g>", es39(u))); });
    function one() { sc(rng112(gAt(300, 300, 1.25, bbd112()))); SFX.drm109(); later(SFX.drm109, T(700)); later(SFX.drm109, T(1400)); later(two, T(2200)); }
    function two() { sc(rng112(gAt(320, 300, 1.35, hop111(0)) + '<g id="dg">' + act74("dog", "run", { bare: 1 }) + "</g>" + gAt(320, 300, 1.35, hop111(1)))); SFX.bar111(); run106(T(1900), function (u) { var x = mix47(60, 560, u), d = Math.max(0, 1 - Math.pow((x - 320) / 130, 2)); mv73("dg", x, 300 - 70 * d, 0.92, x < 320 ? -12 * d : 12 * d); }, function () { SFX.apl60(); confetti(16); three(); }); }
    function three() { sc(rng112([[190, "frog"], [410, "monkey"]].map(function (q, i) { return '<path d="M' + (q[0] - 84) + " 276 v28 M" + (q[0] + 84) + ' 276 v28"' + s19(K19, 11) + '/><ellipse cx="' + q[0] + '" cy="276" rx="92" ry="17" fill="#CFE2FF"' + s19("#2F6FD6", 9) + "/>" + gAt(q[0], 274, 1, '<g class="tmp112" style="animation-delay:-' + i * 0.45 + 's">' + (q[1] === "frog" ? gAt(0, 0, 1.2, fig99("frog", "wave", { still: 1, op: 1 })) : gAt(0, 0, 1.1, act72("wave", "monkey", { still: 1, bare: 1 }))) + "</g>"); }).join("") + gAt(300, 128, 0.9, str112(1)))); SFX.boi111(); later(SFX.boi111, T(900)); later(SFX.apl60, T(1200)); later(cb, T(2600)); }
  }
  function qudc112() { return gAt(0, 0, 1.2, qud46("cat", {})); }
  /* ---------- the free part: the child's own show ---------- */
  function fre112(done) {
    run++; var my = run, S = { busy: true }, ph = 0, a = null, n = 0, F = D.FREE; gtitle.innerHTML = "<b>⭐ Your show!</b><span>你的节目</span>";
    world('<g pointer-events="none"><g id="bg"></g></g>' + hits69(4) + lay59(["fx", "bd", "st"])); in28("st", bar69(12)); [0, 1, 2, 3].forEach(function (i) { ends37("t", i, function () { tap(i); }); });
    function crd(x, w, h) { return '<g class="pop69" style="transform-origin:' + x + 'px 220px">' + R30(x - w / 2, 122, w, 188, 16, "#fff", K19, 5) + h + "</g>"; }
    function pan() { pn31("<b>👂 Listen!</b>", ph ? "你们两个做什么？点一点！" : "点一点你的朋友！", lis69()); $("hear").onclick = function () { if (can28(my, S)) { hush(); say(ph ? "fdo" : "free"); } }; if (n) { nextBtn(function () { run++; hush(); end112(done); }, "Party! ▶ <small>去派对</small>", true); } }
    function show(p) {
      ph = p; in28("bd", ""); in28("bg", rng112()); S.X = p ? [110, 300, 490] : [77, 226, 374, 523]; S.Y = S.X.map(function () { return 216; });
      [0, 1, 2, 3].forEach(function (i) { var x = S.X[i]; in28("t" + i, x == null ? "" : crd(x, p ? 176 : 145, p ? gAt(x, 268, 0.96, me111(ME112, F.do[i], {})) + lin111([[F.do[i], 0]], x, 300, 32) : gAt(x, 268, F.an[i] === "bear" ? 0.86 : F.an[i] === "duck" ? 1 : 0.86, who112(F.an[i], "stand", { still: 1 })) + lin111([[F.an[i], 0]], x, 300, 32))); });
      pan(); S.busy = false; say(p ? "fdo" : "free");
    }
    function tap(i) {
      if (!can28(my, S) || S.X[i] == null) return; SFX.tap97(); hush(); if (!ph) { a = F.an[i]; SFX.pop105(); return show(1); } S.busy = true; var v = F.do[i], k = "f_" + a + "_" + v; my17.card = [a, v]; n++;
      [0, 1, 2, 3].forEach(function (j) { in28("t" + j, ""); }); in28("bg", rng112(two112(a, v))); in28("bd", brd112(F.S[k], 300, 78, 38)); SFX.ri111(); confetti(24); if (v === "sing") SFX.lal112(); else SFX.tot109(); note(cp112(F.S[k])); S.last = F.S[k]; say(k, function () { later(function () { SFX.apl60(); later(function () { show(0); }, T(1500)); }, T(900)); });
    }
    window.__d = function () { var q = hk73(S, my, S.X || [], S.Y || [], ph ? F.do : F.an, {}); q.fr = ph; q.n = n; q.c = my17.card; q.txt = S.last; return q; }; show(0);
  }
  function two112(a, v) { return gAt(200, 312, a === "bear" ? 0.94 : 1.04, who112(a, v, {})) + gAt(404, 312, 1.02, who112("me", v, {})) + (v === "sing" ? not109(300, 200, 40, "#2F6FD6") + not109(488, 190, 36, "#E5324E") : ""); }
  /* ---------- the party ---------- */
  var CR112 = ["bear", "duck", "frog", "monkey"], XD112 = [62, 152, 450, 536];
  function end112(done) {
    run++; var my = run; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🎶 The show party!</b><span>演出派对！</span>"; window.__p = function () { return { can: false, open: false, X: [], Y: [], O: [], st: 0 }; };
    world('<g pointer-events="none">' + rng112() + CR112.map(function (w, i) { return gAt(XD112[i], 318, 0.92, who112(w, "wave", {})); }).join("") + gAt(300, 312, 1.15, who112("me", "wave", {})) + "</g>" + lay59(["st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！"); confetti(40); SFX.apl60(); say("g1", function () { if (my === run) later(function () { song112(done); }, T(300)); });
  }
  /* ---------- the song: soca. song_plain.mp3 (our own words, beat and tune); the lines start at these beats ---------- */
  var SB112 = 0.4, IN112 = 4, SL112 = [0, 4, 8, 12, 15.5, 23.5, 32, 36, 40];
  function song112(done) {
    run++; var my = run, open = false, lz = 0, now = -9, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎶 Stand up tall!</b><span>演出派对的歌</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + rng112() + lay59(["mi", "d0", "d1", "d2", "d3"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🎶 <b>Sing and dance with us!</b><small>跟着音乐一起唱，一起跳！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200));
    function set(l) {
      var up = l === 1 || l === 6 || l === 7 || l === 8; CR112.forEach(function (w, i) { in28("d" + i, who112(w, up ? "wave" : l === 2 ? "clap" : "dance", {})); }); var me = function (v, x) { return gAt(x || 300, 312, 1.08, who112("me", v, {})); }, big = function (k) { return '<g class="pop69" style="transform-origin:300px 180px">' + gI111(300, 128, 104, { k: k || 1 }) + "</g>"; };
      in28("mi", l === 0 ? bbl111(300, 84, 150, 88, 300, 150, "") + me("dance") : l === 1 || l === 6 || l === 7 ? bbl111(300, 84, 130, 100, 300, 154, gI111(0, 34, 92)) + me("wave") : l === 2 ? '<g class="gro112">' + gI111(210, 190, 130) + "</g>" + me("jump", 330) : l === 3 ? gI111(210, 190, 150) + me("wave", 330) : l === 4 || l === 5 ? brd112(l === 4 ? "The cat and I jump!" : "The dog and I jump!", 300, 66, 34) + gAt(222, 318, 0.86, who112(l === 4 ? "cat" : "dog", "jump", {})) + gAt(372, 318, 0.86, who112("me", "jump", {})) : big() + gAt(300, 318, 0.86, who112("me", "jump", {})));
    }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB112 - IN112, t = Date.now(), l = -1, i; for (i = 0; i < 9; i++) if (b >= SL112[i]) l = i;
      if (!open && t - lz > 30) { lz = t; if (l !== now) { if (l === 4 || l === 8) confetti(50); set(l); now = l; } var u = Math.abs(Math.sin(b * 1.5708)); CR112.forEach(function (w, i) { mv73("d" + i, XD112[i], 320 - 14 * (i % 2 ? 1 - u : u), 0.82); }); }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function after() { open = true; set(-1); CR112.forEach(function (w, i) { mv73("d" + i, XD112[i], 320, 0.82); }); confetti(40); SFX.apl60(); note("🎶 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }
    function sing() { open = false; now = -9; note(""); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.tap97(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the finish page: the dog signs the old card, a card for the child, three tracks in the sand ---------- */
  function mine17() { return null; }
  function trk112(k, x, y, z) { var c = "#A87B35", d = '<circle cy="0" r="7" fill="' + c + '"/>'; return gAt(x, y, z, k === 0 ? d : k === 1 ? d + '<path d="M-13 -40 Q-12 -58 2 -58 Q18 -56 16 -42 Q14 -30 2 -26 V-17" fill="none"' + s19(c, 9) + "/>" : d + '<path d="M0 -58 V-19"' + s19(c, 10) + "/>"); }
  function fpc112(o) {
    var h, C = my17.card || ["duck", "dance"]; if (o === 0) h = tre111({ h: gAt(250, 290, 1.1, who112("dog", "stand", { still: 1 })) + gAt(330, 100, 0.78, crd111({})) });
    else if (o === 1) h = R30(0, 0, 600, 330, 0, "#FFE9B8") + gAt(300, 122, 1.2, crd111({ sig: 1, gold: 1 })) + gAt(120, 326, 1.15, act74("dog", "stand", { bare: 1, still: 1 }));
    else if (o === 2) h = R30(0, 0, 600, 330, 0, "#8C6FB8") + R30(70, 14, 460, 302, 22, "#FFFDF4", K19, 6) + gI111(300, 236, 230) + gAt(182, 236, 0.92, who112(C[0], C[1], {})) + gAt(418, 236, 0.98, who112("me", C[1], {})) + (C[1] === "sing" ? not109(238, 80, 32) + not109(470, 76, 32, "#E5324E") : "") + lin111(("The " + C[0] + " and I " + C[1] + "!").split(" ").map(function (w) { return [w, 0]; }), 300, 290, 37);
    else { h = R30(0, 0, 600, 330, 0, "#BDE6FB") + R30(0, 60, 600, 60, 0, "#4FA3DC") + '<path d="M0 84 h70 M160 96 h80 M330 82 h70 M470 98 h80"' + s19("#fff", 4) + '/><path d="M-4 118 Q300 100 604 118 V334 H-4Z" fill="#F5DE9B"' + s19("#C99B4A", 5) + "/>"; [0, 1, 2].forEach(function (k) { [[318, 1.5], [246, 1.1], [190, 0.8], [146, 0.56]].forEach(function (q, i) { h += trk112(k, 300 + (k - 1) * [170, 128, 96, 70][i] + (i % 2 ? 14 : -10), q[0] - 8, q[1]); }); }); }
    return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + h + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>";
  }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + fpc112(0) + "</g>"; }
  function tzr67() { return '<div id="tzt" style="font-weight:800;margin-top:4px">Tap the old card! <small>点一点旧卡片！</small></div>'; }
  function tz67() {
    var o = 0, mv = 0, my = run, fp = $("fp"); window.__fb = function () { return mv; }; window.__fo = function () { return o; };
    if (fp) fp.addEventListener("click", function () {
      if (mv || my !== run) return; hush(); mv = 1; o = (o + 1) % 4; if ($("tzt")) $("tzt").innerHTML = o ? "Tap the picture! <small>点一点图片！</small>" : "Tap the old card! <small>点一点旧卡片！</small>"; fp.innerHTML = fpc112(o); later(function () { mv = 0; }, T(700));
      if (o === 1) { SFX.bar111(); say("z_sign"); } else if (o === 2) { SFX.ri111(); say("z_own", function () { var c = my17.card || ["duck", "dance"]; if (o === 2) say("f_" + c[0] + "_" + c[1]); }); } else if (o === 3) { SFX.wav96(); say("z_next"); } else say("tz1");
    });
    say("tz1");
  }
  function her112() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(1.14)">' + hil111({ u: 1, sand: 1 }) + "</g>" + gI111(300, 312, 300) + gAt(120, 356, 1.2, who112("frog", "wave", { still: 1 })) + gAt(214, 362, 0.9, who112("cat", "stand", { still: 1 })) + gAt(412, 362, 1.15, who112("me", "wave", { still: 1 })) + gAt(526, 360, 1.1, who112("monkey", "wave", { still: 1 })) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end112(function () { __lefTest.startGame(4, 0); }); };
