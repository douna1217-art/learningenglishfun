  /* ---------- between the games: Duck looks out of the window; the tree house grows ---------- */
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var my = run, n = [4, 7, 10][i], b = [2, 4, 7][i], t = ["morning", "day", "eve"][i], N = ["墙盖好了！", "有屋顶、门和钥匙了！", "刷了漆，挂了灯，地也扫干净了！"][i]; gtitle.innerHTML = "<b>🪟 The window</b><span>" + N + "</span>";
    world('<g pointer-events="none"><g id="bg">' + bdr102({ n: b, t: t, red: i < 2 }) + "</g></g>" + lay59(["fx", "st"])); in28("st", bar69(3 * i + 3)); pn31("<b>Look and listen!</b>", N);
    // the picture in the window grows and comes nearer
    later(function () { SFX.ham102(); in28("bg", bdr102({ n: n, t: t, red: i < 2, f: "op" })); in28("fx", gAt(464, 186, 0.8, '<g class="pop69">' + R30(-150, -146, 300, 290, 12, "#fff", K19, 7) + '<svg x="-140" y="-136" width="280" height="270" viewBox="250 34 300 290">' + yrd102({ t: t }) + gAt(400, 312, 0.78, thr102(n, { lit: i === 2 })) + "</svg></g>")); confetti(20); say("fin" + (i + 1), function () { later(cb, T(700)); }); }, T(900));
  }
  /* ---------- the party under the tree ---------- */
  function lan103() { return '<path d="M-6 40 Q150 84 330 40" fill="none"' + s19(K19, 4) + "/>" + [40, 110, 190, 262].map(function (x, i) { return gAt(x, [54, 64, 60, 50][i], 1, '<path d="M-13 -4 H13 L0 22Z" fill="' + ["#FFD23F", "#C2255C", "#6FC0F0"][i % 3] + '"' + s19(K19, 3.6) + "/>"); }).join(""); }
  function pro103() { return sit103({ t: "day", n: 12, x: 470 }) + lan103(); }
  var CR103 = ["frog", "monkey", "bear", "rabbit"], XD103 = [40, 108, 352, 566];
  function end103(done) {
    run++; var my = run; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🎹 The tree house party!</b><span>树屋派对！</span>"; window.__p = function () { return { can: false, open: false, X: [], Y: [], O: [], st: 0 }; };
    world('<g pointer-events="none">' + pro103() + CR103.map(function (w, i) { return gAt(XD103[i], 322, 1, wrk102(w, "wave", { off: i * 0.3 })); }).join("") + "</g>" + lay59(["st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！"); confetti(40); SFX.apl60(); say("g1", function () { if (my === run) later(function () { song103(done); }, T(300)); });
  }
  /* ---------- the song: ragtime. song_plain.mp3 (our own words, beat and tune): a line every 8 beats ---------- */
  var SB103 = 0.36, IN103 = 4, LS103 = [["frog", "paint"], ["monkey", "lamp"], ["bear", "rope"], ["rabbit", "sweep"], ["", ""], ["duck", "open"]];
  function song103(done) {
    run++; var my = run, open = false, lz = 0, now = -9, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎹 Who opens the door?</b><span>树屋派对的歌</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + pro103() + lay59(["d0", "d1", "d2", "d3", "mi"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🎹 <b>Sing and dance with us!</b><small>跟着音乐一起唱，一起跳！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200));
    // l the line of the song: its friend does it in the middle, the others clap and hop
    function set(l) {
      CR103.forEach(function (w, i) { var on = l >= 0 && l < 4 && LS103[l][0] === w; in28("d" + i, on ? "" : wrk102(w, l === 4 ? "stand" : l < 0 ? "wave" : i % 2 ? "jump" : "wave", { still: l === 4 ? 1 : 0, op: l === 4 || l > 5, t: 0.72, off: i * 0.18 })); });
      if (l >= 0 && l < 4) in28("mi", '<g class="pop69" style="transform-origin:240px 200px">' + (l === 3 ? plk103(238) : "") + gAt(214, l === 3 ? 312 : 322, 1.25, wrk102(LS103[l][0], LS103[l][1], { t: 0.72, rx: 170 / 1.25, ry: -246 / 1.25 })) + "</g>" + (l === 2 ? '<path d="M394 80 V130"' + s19("#8A5628", 7) + '/><path d="M394 80 V130"' + s19("#F1D9A8", 3) + '/><circle cx="386" cy="76" r="11" fill="#C9D2E3"' + s19(K19, 4.4) + "/>" + gAt(394, 222, 0.7, bsk103("")) : ""));
      else if (l === 4) in28("mi", '<g class="hop97">' + gAt(240, 200, 1.1, pag102("", "open", { q: 1, still: 1 })) + "</g>");
      else if (l === 5) in28("mi", '<g class="pop69" style="transform-origin:240px 180px">' + gAt(240, 200, 1.25, pag102("duck", "open", { col: 1 })) + "</g>"); else in28("mi", "");
    }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB103 - IN103, t = Date.now(), l = b < 0 ? -1 : Math.min(6, Math.floor(b / 8));
      if (!open && t - lz > 30) { lz = t; if (l !== now) { if (l === 5) confetti(50); set(l); now = l; } var u = Math.abs(Math.sin(b * 1.5708)); CR103.forEach(function (w, i) { mv73("d" + i, XD103[i], 322 - (now === 4 ? 0 : 9 * (i % 2 ? 1 - u : u)), 0.95); }); }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function after() { open = true; set(-1); CR103.forEach(function (w, i) { mv73("d" + i, XD103[i], 322, 1); }); confetti(40); SFX.apl60(); note("🎹 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }
    function sing() { open = false; now = -9; note(""); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.tap97(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the finish page: Duck is well and opens the door ---------- */
  function mine17() { return null; }
  function dor103(u) { // the front of the tree house, very near; Duck opens the red door
    return R30(0, 0, 600, 330, 0, "#E8B77C") + '<path d="M0 60 H600 M0 120 H600 M0 180 H600 M0 240 H600"' + s19("#C08A50", 4) + "/>" + R30(-6, 306, 612, 40, 0, "#B97F45", K19, 5) + gAt(500, 40, 1.9, lan102({ lit: 1 })) + gAt(230, 306, 2.35, wrk102("duck", "open", { u: u, still: 1 })) + (u < 0.1 ? gAt(536, 306, 1.5, flip103(wrk102("rabbit", "key", {}))) : ""); }
  function pap103(q, x, y, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')">' + gAt(0, 0, 0.62, pag102(q[0], q[1], { col: 1, still: 1 })) + '<circle cy="-66" r="5" fill="#E5324E"' + s19(K19, 3) + "/></g>"; }
  function fpc103(o) {
    var h, P = (my17.page || []).slice(); while (P.length < 2) P.push([["bear", "carry"], ["monkey", "climb"]][P.length]);
    if (o === 0) h = dor103(0); else if (o === 1) h = dor103(0.85);
    else if (o === 2) h = R30(0, 0, 600, 330, 0, "#F9E3BC") + '<path d="M0 70 H600 M0 140 H600 M0 210 H600"' + s19("#EBCB95", 4) + "/>" + R30(-6, 292, 612, 50, 0, "#B97F45", K19, 5) + pap103(P[0], 214, 92, -4) + pap103(P[1], 336, 92, 4) + [["bear", "wave", 220], ["frog", "sing", 316], ["rabbit", "wave", 420], ["monkey", "cake", 520]].map(function (q, i) { return gAt(q[2], 318, 1.05, wrk102(q[0], q[1], { off: i * 0.2 })); }).join("") + gAt(92, 318, 1.25, wrk102("duck", "jump", { boots: 1 }));
    else if (o === 3) h = R30(0, 0, 600, 330, 0, "#F9E3BC") + '<path d="M0 70 H600 M0 140 H600 M0 210 H600"' + s19("#EBCB95", 4) + "/>" + R30(-6, 292, 612, 50, 0, "#B97F45", K19, 5) + gAt(190, 318, 1.6, wrk102("duck", "wave", { boots: 1 })) + '<g class="hop97">' + gAt(418, 288, 2.2, bok102(1)) + "</g>";
    else h = R30(0, 0, 600, 330, 0, "#BFE0F7") + gAt(96, 318, 1.25, wrk102("monkey", "point", {})) + '<g transform="rotate(3 380 165)">' + R30(200, 24, 372, 286, 8, "#fff", K19, 6) + R30(220, 44, 332, 220, 3, "#D5DEEA") + '<svg x="222" y="46" width="328" height="216" viewBox="0 0 328 216">' + ["#CAD4E1", "#DDE4ED", "#CFD8E4", "#E3E9F1", "#D3DCE7"].map(function (c, i) { return '<path class="sha103" style="animation-duration:' + (2.4 + i * 0.5) + 's" d="M-20 ' + (18 + i * 42) + ' q30 -22 62 0 t62 0 t62 0 t62 0 t62 0 t62 0 V240 H-20Z" fill="' + c + '"/>'; }).join("") + "</svg>" + "</g>";
    return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + h + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>";
  }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + fpc103(0) + "</g>"; }
  function tzr67() { return '<div id="tzt" style="font-weight:800;margin-top:4px">Tap the key! <small>点一点钥匙！</small></div>'; }
  function tz67() {
    var o = 0, mv = 0, my = run, fp = $("fp"); window.__fb = function () { return mv; }; window.__fo = function () { return o; };
    if (fp) fp.addEventListener("click", function () {
      if (mv || my !== run) return; hush(); mv = 1; o = (o + 1) % 5; if ($("tzt")) $("tzt").innerHTML = o ? "Tap the picture! <small>点一点图片！</small>" : "Tap the key! <small>点一点钥匙！</small>"; fp.innerHTML = fpc103(o === 1 ? 0 : o);
      if (o === 1) { SFX.cli102(); var k = -1; run103(T(700), function (u) { var q = Math.floor(u * 10); if (q !== k) { k = q; fp.innerHTML = '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + dor103(0.12 + 0.73 * u) + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>"; } }, function () { mv = 0; }); } else later(function () { mv = 0; }, T(700));
      if (o === 1) say("z_door"); else if (o === 2) { SFX.apl60(); say("z_in"); } else if (o === 3) { SFX.flp102(); say("z_book"); } else if (o === 4) { SFX.cli102(); say("z_next"); } else say("tz1");
    });
    say("tz1");
  }
  function her103() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(1.14)">' + sit103({ t: "day", n: 7, x: 420 }) + "</g>" + gAt(86, 356, 1.25, wrk102("bear", "carry", {})) + gAt(236, 360, 1.35, wrk102("rabbit", "wall", {})) + gAt(362, 362, 1.3, wrk102("frog", "wave", {})) + gAt(536, 362, 1, bok102(0)) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end103(function () { __lefTest.startGame(4, 0); }); };
