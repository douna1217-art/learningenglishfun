  /* ---------- between the games: one morning goes on ---------- */
  var FL69 = [["To the garden!", "去花园里洗澡！"], ["Who makes the music?", "谁在放音乐？"], ["Picture time!", "拍照时间到！"]];
  function fly69(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var N = FL69[i], my = run; gtitle.innerHTML = "<b>" + N[0] + "</b><span>" + N[1] + "</span>"; world('<g id="bg" pointer-events="none"></g>' + lay59(["fr", "st"])); in28("st", bar69([3, 6, 9][i])); pn31("<b>Look and listen!</b>", N[1]); in28("bg", gar69(i ? rai69() : "")); var end = wait60(2, cb); say("f" + (i + 1), end);
    if (i === 0) return run37(T(4300), function (u) { in28("fr", [["mom", -104, 0.95], ["baby", 0, 1.15], ["duck", 116, 1.1], ["dog", 232, 1.1], ["rabbit", 344, 1.05], ["cat", 456, 1.1]].map(function (p) { return trv69(p[0], mix47(-520, 790, u) + p[1], 306, p[2], 1, u, 22, { j: 2 }); }).join("")); }, end);
    if (i === 1) { SFX.toot69(); mus69(function () { return []; }); return run37(T(4600), function (u) { in28("fr", [["duck", 80], ["dog", 200], ["baby", 340], ["dad", 480]].map(function (p) { return gAt(p[1], 270 - (u > 0.35 ? 8 * Math.abs(Math.sin(u * 34 + p[1])) : 0), 1.05, u > 0.35 ? gla69(p[0], {}) : ppl69(p[0], {})); }).join("") + (u > 0.35 ? tra69(mix47(-90, 420, es39((u - 0.35) / 0.65)), 317, [], 1, { t: u * 5 }) : "")); }, function () { moff69(); end(); }); }
    mus69(function () { return R3.map(function (q) { return q.id; }); }); run37(T(3600), function (u) { var P = ["grandma", "rabbit", "duck"]; in28("fr", tra69(mix47(-60, 440, es39(Math.min(1, u * 1.25))), 317, P, 0, { m: Math.sin(u * 44), t: u * 4 })); }, function () { moff69(); end(); });
  }
  /* ---------- the ending: the clean album, and somebody with jam behind the curtain ---------- */
  function al1() { return grp69(my17.ph1 || ["dad", "cat", "mom"], 1); } function al2() { return grp69(my17.ph2 || ["dad", "mom", "cat", "rabbit", "grandma", "dog", "duck"], 1); }
  function end69(done) {
    run++; moff69(); var my = run, B = 1, open = false; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>📖 The new album</b><span>干干净净的新相册</span>";
    world('<g id="bg" pointer-events="none">' + liv69() + "</g>" + lay59(["cu", "ab", "fly", "fx"]) + '<g id="e0" class="tapc"></g>' + lay59(["st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！");
    function cu(u, h) { in28("cu", gAt(494, 268, 1, cur69(u, h))); } function ab(x, y, k) { in28("ab", gAt(x.toFixed(1), y.toFixed(1), k.toFixed(2), alb69(pho69(al1(), -3), pho69(al2(), 3)))); }
    function bby(w) { return gAt(0, -4, 1.12, who68("baby", { jam: 1, toast: 1, face: "laugh", R: [30, -50], L: w ? [-36, -58] : undefined })); }
    cu(0); run37(T(500), function (v) { ab(300, mix47(-120, 158, es39(v)), 1.3); }, function () { SFX.pop39(); }); say("g0", function () {
      run37(T(600), function (v) { var e = es39(v); ab(mix47(300, 206, e), mix47(158, 150, e), mix47(1.3, 0.98, e)); }, function () { SFX.gig55(); (function wig() { if (B === 2) return; run37(T(900), function (v) { if (B !== 2) in28("cu", '<g transform="translate(494 268) skewX(' + (2.4 * Math.sin(v * 12.6)).toFixed(2) + ')">' + cur69(0) + "</g>"); }, function () { later(wig, T(300)); }); })();
        in28("e0", hitAt(494, 160, 180, 270)); pn31("<b>👂 Listen and tap!</b>", "点一点窗帘，看看谁在后面！", lis69()); $("hear").addEventListener("click", function () { if (!B && !locked()) say("g1"); }); B = 0; say("g1"); }); });
    ends37("e", 0, function () { if (my !== run || B || locked()) return; B = 2; hush(); in28("e0", ""); SFX.whoosh(); run37(T(500), function (v) { cu(v, bby()); }, function () { cu(1, bby(1)); SFX.gig55(); in28("fx", tag69("baby", 494, 300)); confetti(30); say("g2", function () { in28("fx", tag69("baby", 494, 300) + '<g class="pop69">' + gAt(206, 150, 1, hnd68(0.8)) + "</g>"); SFX.spl34(); say("g3", function () { if (my !== run) return; open = true; nextBtn(function () { song69(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }); }); });
    window.__p = function () { return { can: my === run && !B && !locked(), open: open, X: [494], Y: [160], O: ["curtain"], st: 0 }; };
  }

  /* ---------- the song: a tiptoe tango. The one who is named steps forward and dances. song_plain.mp3 (our own words and tune) ---------- */
  var BT69 = 0.55, IN69 = 4, NM69 = [[2, 2.9, "mom"], [3, 4, "dad"], [4, 8, "grandma"], [5, 8, "baby"], [10, 11, "dog"], [11, 12, "cat"], [12, 16, "duck"], [13, 16, "rabbit"], [28, 32, "baby"]], X69 = { mom: 54, dog: 120, dad: 192, cat: 264, baby: 336, rabbit: 408, grandma: 480, duck: 544 };
  function dnc69(b) {
    var OLE = b >= 32 && b < 35.4, all = (b >= 16 && b < 24), who = NM69.filter(function (q) { return b >= q[0] - 0.12 && b < q[1]; }).map(function (q) { return q[2]; }), jam = b >= 30;
    function one(w) {
      var on = who.indexOf(w) >= 0, k = (AD69[w] ? 0.8 : 0.95) * (on || OLE ? 1.18 : 1), s = Math.sin(b * 3.1416), up = Math.abs(s), i = Object.keys(X69).indexOf(w), sn = 9 * Math.sin(b * 1.5708), x = X69[w] + (b >= 0 && !OLE ? sn : 0), y = AD69[w] ? 276 : 312, r, o = { j: jam && w !== "baby" ? 1 : 0 }, h;
      if (OLE) h = gla69(w, w === "baby" ? { j: 2 } : o); else if (on) h = w === "baby" ? who68("baby", { jam: 1, toast: 1, face: "laugh", R: [38, -52], L: [-34, -40 - 14 * up] }) : gla69(w, o); else { if (AD69[w]) { o.L = [-26, (w === "dad" ? -92 : -78) - 5 * s]; o.R = [26, (w === "dad" ? -92 : -78) + 5 * s]; if (all) { o.L = [-10, -86]; o.R = [10 + 16 * up, -86]; o.face = "laugh"; } } if (w === "baby") o.jam = 1; h = w === "baby" ? who68("baby", o) : ppl69(w, o); }
      r = on ? 7 * Math.sin(b * 3.1416) : OLE ? 0 : 3.5 * Math.sin(b * 1.5708 + i); return '<g transform="translate(' + x.toFixed(1) + " " + (y - (on ? 12 : OLE ? 16 * Math.abs(Math.sin((b - 32) * 3.1416)) : 5) * up).toFixed(1) + ") rotate(" + r.toFixed(1) + ") scale(" + k.toFixed(2) + ')">' + h + "</g>" + (on ? tag69(w, Math.min(528, Math.max(76, X69[w])), 62) : "");
    }
    var A = Object.keys(X69), g = A.filter(function (w) { return AD69[w]; }), a = A.filter(function (w) { return !AD69[w]; }), f = function (z) { return who.indexOf(z) >= 0 ? 1 : 0; }, by = function (p, q) { return f(p) - f(q); };
    return g.sort(by).map(one).join("") + a.sort(by).map(one).join("");
  }
  function ros69(b) { return b >= 32 && b < 35.4 ? [[60, 70], [540, 70]].map(function (p) { return gAt(p[0], p[1], 1, '<g class="pop69"><path d="M0 8 V44"' + s19("#2B7A45", 6) + '/><circle r="17" fill="#E5324E"' + s19("#7A0F25", 4) + '/><path d="M-8 0 q8 -12 14 0 q-4 10 -10 4" fill="none"' + s19("#7A0F25", 4) + "/></g>"); }).join("") + tag69("Olé!", 300, 62, 1.3) : ""; }
  function song69(done) {
    run++; var my = run, open = false, S1 = 0, lz = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🌹 Tiptoe Tango</b><span>踮脚探戈</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + liv69() + '</g><g id="ln"></g><g id="sgn"></g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🌹 <b>Sing and dance!</b><small>踮起脚尖一起跳！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT69 - IN69, t = Date.now(); if (!open && t - lz > 30) { lz = t; in28("ln", dnc69(b)); in28("sgn", ros69(b)); } if (b > 32 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; S1 = 0; note(""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", dnc69(-4)); note("🌹 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: the own picture (a tap: everybody cheers) ---------- */
  function mine17() { return null; }
  function pho17(u) { return liv69() + gAt(300, 160, 2.15, pho69(u ? grp69(my17.ph2 || OR69, 1).replace(/class="fam68"/g, 'class="fam68 hop69"') + shn69(-110, -100) + shn69(110, -96) : al2(), -2)); }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + pho17(0) + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Tap your picture! <small>点一点你拍的照片！</small></div>'; }
  function tz67() { var J = 0, fp = $("fp"); if (fp) fp.addEventListener("click", function () { J++; SFX.cam38(); SFX.cheer(); fp.innerHTML = pho17(1); }); window.__fb = function () { return J; }; say("tz1"); }
  function her69() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(1 1.15)">' + liv69() + "</g>" + [[84, 70, -16], [216, 44, 12], [400, 50, -8], [530, 84, 18]].map(function (p) { return '<g transform="translate(' + p[0] + " " + p[1] + ") rotate(" + p[2] + ')">' + hnd68(0.8) + "</g>"; }).join("") + gAt(96, 326, 1.15, fam68("mom", { face: "o", R: [30, -112] })) + gAt(500, 330, 1.12, fam68("dad", { face: "o", L: [-34, -122] })) + gAt(196, 352, 1.15, who68("dog", { face: "o" })) + gAt(412, 352, 1.1, who68("cat", { face: "o" })) + gAt(304, 358, 2.05, who68("baby", { jam: 1, toast: 1, face: "laugh", R: [38, -56] })) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end69(function () { __lefTest.startGame(4, 0); }); };
