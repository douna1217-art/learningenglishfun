  /* ---------- between the games: the barn; the nest grows ---------- */
  function bar106(n, t, o) { o = o || {}; var h = n > 8; return brn105({ door: t !== "night", dark: t === "night", hay: h ? 0 : 520, nx: 330, nest: h ? nh106(1.5, o.b) : "", h: (h ? "" : gAt(330, 304, 1.7, nst106(n))) + gAt(h ? 486 : 480, 312, 1.4, brd105("mom", "stand", { flip: 1 })) + (o.h || "") }); }
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var my = run, n = [3, 6, 9][i], N = ["鸟窝变软了！", "鸟窝变结实了！", "鸟窝又挂起来了！"][i]; gtitle.innerHTML = "<b>🪺 The nest</b><span>" + N + "</span>";
    world('<g pointer-events="none"><g id="bg">' + bar106([0, 3, 6][i], "day") + "</g></g>" + lay59(["fx", "st"])); in28("st", bar69(3 * i + 3)); pn31("<b>Look and listen!</b>", N);
    later(function () { SFX.ham102(); in28("bg", bar106(n, "day", { h: gAt(150, 312, 1.7, dck106({ hop: 1 })) })); confetti(20); say("fin" + (i + 1), function () { later(cb, T(700)); }); }, T(900));
  }
  /* ---------- the party in front of the barn ---------- */
  function lan106() { return '<path d="M-6 40 Q150 92 330 40 T606 44" fill="none"' + s19(K19, 4) + "/>" + [40, 110, 190, 262, 380, 460, 540].map(function (x, i) { return gAt(x, [55, 65, 62, 53, 32, 30, 36][i], 1, '<path d="M-13 -4 H13 L0 22Z" fill="' + ["#FFD23F", "#C2255C", "#6FC0F0"][i % 3] + '"' + s19(K19, 3.6) + "/>"); }).join(""); }
  function pro106() { return R30(0, 0, 600, 334, 0, "#FFD9A8") + '<circle cx="70" cy="110" r="28" fill="#FFC93C"/><path d="M-4 200 Q150 160 320 200 T604 190 V334 H-4Z" fill="#C4E59A"/>' + brn76(496, 250, 1.06, { open: 1 }) + '<path d="M-4 250 Q300 238 604 250 V334 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + "/>" + lan106(); }
  var CR106 = ["bear", "frog", "duck", "monkey"], XD106 = [58, 138, 480, 548];
  function frn106(w, v, o) { return w === "bear" || w === "frog" || w === "duck" ? fig99(w, v, o || {}) : act72(v, w, o || {}); }
  function end106(done) {
    run++; var my = run; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🎸 The nest party!</b><span>鸟窝派对！</span>"; window.__p = function () { return { can: false, open: false, X: [], Y: [], O: [], st: 0 }; };
    world('<g pointer-events="none">' + pro106() + CR106.map(function (w, i) { return gAt(XD106[i], 320, 1, frn106(w, "wave", { off: i * 0.3 })); }).join("") + gAt(300, 316, 1.1, dog105(0, "stand", {})) + "</g>" + lay59(["st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！"); confetti(40); SFX.apl60(); say("g1", function () { if (my === run) later(function () { song106(done); }, T(300)); });
  }
  /* ---------- the song: rumba flamenca. song_plain.mp3 (our own words, beat and tune); the lines start at these beats ---------- */
  var SB106 = 0.34, IN106 = 4, ST106 = [0, 7.6, 15, 23.6, 30.6, 39, 50];
  function song106(done) {
    run++; var my = run, open = false, lz = 0, now = -9, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎸 Which dog? Where?</b><span>鸟窝派对的歌</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + pro106() + lay59(["mi", "d0", "d1", "d2", "d3"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🎸 <b>Sing and dance with us!</b><small>跟着音乐一起唱，一起跳！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200));
    // the picture of a line: the gray shape in the fog, two dogs, the little dog, where?, the barn
    function pho(h, o) { return '<g class="pop69" style="transform-origin:300px 170px">' + gAt(300, 176, 1.28, pht105(h, o)) + "</g>"; }
    function set(l) {
      CR106.forEach(function (w, i) { in28("d" + i, frn106(w, l === 1 || l === 3 ? "stand" : i % 2 ? "jump" : "wave", { off: i * 0.18 })); });
      var B = ["b", "g", "o", "g"], h = l === 0 ? pho("", { fog: 3, sil: dph106(0), bar: ["b", "o"] }) : l === 1 ? '<g class="pop69" style="transform-origin:300px 250px">' + gAt(226, 312, 1, dog105(1, "stand", {})) + gAt(386, 312, 1, dog105(0, "stand", {})) + gAt(300, 150, 1.3, sig105(0)) + "</g>" : l === 2 ? pho(dph106(1), { fog: 1, bar: B.slice(0, 3) }) : l === 3 ? gAt(292, 312, 1.6, dog105(0, "run", {})) + '<g class="pop69" style="transform-origin:300px 150px">' + gAt(300, 150, 1.5, sig105(1)) + "</g>" : l === 4 || l === 5 ? pho(dph106(3), { bar: B }) : gAt(300, 316, 1.4, dog105(0, "run", {}));
      in28("mi", h);
    }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB106 - IN106, t = Date.now(), l = -1, i; for (i = 0; i < 7; i++) if (b >= ST106[i]) l = i;
      if (!open && t - lz > 30) { lz = t; if (l !== now) { if (l === 5) confetti(50); set(l); now = l; } var u = Math.abs(Math.sin(b * 1.5708)); CR106.forEach(function (w, i) { mv73("d" + i, XD106[i], 320 - 9 * (i % 2 ? 1 - u : u), 1); }); }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function after() { open = true; set(-1); CR106.forEach(function (w, i) { mv73("d" + i, XD106[i], 320, 1); }); confetti(40); SFX.apl60(); note("🎸 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }
    function sing() { open = false; now = -9; note(""); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.tap97(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the finish page: the nest, the boot, the last foggy photo, the card ---------- */
  function mine17() { return null; }
  function all106() { var q = my17.pic || ["dog", "little", ""], a = q[0], g = q[1] === "big" ? 1 : 0, F = { dog: dog105, frog: frg105, rabbit: rab105 }[a]; return R30(0, 0, 340, 220, 0, "#CFEBFF") + '<path d="M0 126 Q170 110 340 126 V224 H0Z" fill="#A9DC7E"' + s19("#4C9A3A", 4) + "/>" + [["bear", 44], ["frog", 102], ["duck", 240], ["monkey", 298]].map(function (w) { return gAt(w[1], 178, 0.86, frn106(w[0], "wave", { still: 1 })); }).join("") + gAt(170, 208, g ? 0.68 : 0.86, F(g, "stand", { still: 1 })); }
  // n 2: all fog, 1: only the heads and the feet are still in it, 0: clear
  function fog106(n) { return n < 1 ? "" : [[30, 30], [120, 60], [220, 34], [310, 70], [60, 120], [170, 130], [280, 140], [20, 190], [120, 200], [220, 190], [320, 204], [170, 24]].map(function (p, i) { return n < 2 && (i > 3 && i !== 7 && i !== 10) ? "" : '<ellipse class="swg106" style="animation-duration:' + (1.6 + i % 5 * 0.4) + 's" cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (n < 2 ? 70 : 88) + '" ry="' + (n < 2 ? 34 : 46) + '" fill="' + (i % 2 ? "#EDF2F6" : "#CFDAE3") + '"/>'; }).join(""); }
  function lph106(n) { return R30(0, 0, 600, 330, 0, "#C98A4B") + '<path d="M0 86 H600 M0 172 H600 M0 258 H600"' + s19("#AE7238", 4) + "/>" + R30(112, 14, 376, 302, 12, "#fff", K19, 6) + '<svg x="130" y="32" width="340" height="220" viewBox="0 0 340 220">' + (n > 1 ? R30(0, 0, 340, 220, 0, "#DDE5EC") : all106()) + fog106(n) + '</svg><path d="M130 32 H470 V252 H130Z" fill="none"' + s19(K19, 5) + "/>" + gAt(300, 284, 1.2, bar105([["b", "g", "o", "g"], ["b", "o", "g"], ["b", "o"]][n], 46)); }
  function fpc106(o) {
    var h; if (o === 0) h = brn105({ door: 1, nx: 330, nest: nh106(1.35, gAt(-24, 0, 1, bab105({ op: 1 })) + gAt(20, 16, 0.62, brd105("mom", "stand", { flip: 1, still: 1 }))), h: gAt(300, 316, 1.2, btb105({ empty: 1, bf: 1 })) + gAt(96, 312, 1.7, dck106({})) + gAt(500, 314, 1.7, dog105(0, "stand", { flip: 1 })) });
    else if (o === 1) h = R30(0, 0, 600, 330, 0, "#D99A5A") + '<path d="M60 0 V262 M180 0 V262 M300 0 V262 M420 0 V262 M540 0 V262"' + s19("#B97A3E", 4) + "/>" + R30(-6, 262, 612, 80, 0, "#F2CF7A", "#B98F4E", 5) + gAt(210, 312, 2.3, '<g class="hop97">' + fig99("duck", "wave", { still: 1 }) + gAt(-16, 2, 0.9, bt106()) + gAt(16, 2, 0.9, bt106()) + "</g>") + gAt(328, 108, 1.5, '<g><path d="M-30 -2 Q-12 -34 32 -32 Q26 -4 -12 -4Z" fill="#4FA3F2"' + s19(K19, 4) + '/><path d="M-36 2 Q-8 -10 24 -28" fill="none"' + s19("#fff", 3) + "/></g>");
    else if (o < 5) h = lph106([0, 0, 2, 1, 0][o]);
    else h = R30(0, 0, 600, 330, 0, "#BFE0F7") + gAt(76, 316, 1.3, act72("wave", "monkey", {})) + gAt(520, 316, 1.3, fig99("bear", "wave", {})) + '<g transform="rotate(-2 306 160)">' + R30(150, 44, 312, 214, 10, "#fff", K19, 6) + gAt(306, 140, 1.1, brd105("mom", "stand", { still: 1 })) + '<g font-family="Fredoka, sans-serif" font-weight="800"><text x="180" y="190" font-size="13" fill="#1E2A4A">w</text><text x="191" y="190" font-size="42" fill="#1E2A4A">e like you.</text></g>' + '<path d="M176 208 H436"' + s19("#C6D3E6", 4) + "/></g>";
    return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + h + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>";
  }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + fpc106(0) + "</g>"; }
  function tzr67() { return '<div id="tzt" style="font-weight:800;margin-top:4px">Tap the red boot! <small>点一点红靴子！</small></div>'; }
  function tz67() {
    var o = 0, mv = 0, my = run, fp = $("fp"); window.__fb = function () { return mv; }; window.__fo = function () { return o; };
    if (fp) fp.addEventListener("click", function () {
      if (mv || my !== run) return; hush(); mv = 1; o = (o + 1) % 6; if ($("tzt")) $("tzt").innerHTML = o ? "Tap the picture! <small>点一点图片！</small>" : "Tap the red boot! <small>点一点红靴子！</small>"; fp.innerHTML = fpc106(o); later(function () { mv = 0; }, T(700));
      if (o === 1) { SFX.apl60(); say("z_boot"); } else if (o === 2) { SFX.cam29(); say("z_fog"); } else if (o === 3) { SFX.gro105(1); say("z_mid"); } else if (o === 4) { SFX.gro105(2); SFX.apl60(); say("z_all"); } else if (o === 5) { SFX.flp102(); say("z_next"); } else say("tz1");
    });
    say("tz1");
  }
  function her106() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(1.14)">' + brn105({ door: 1 }) + "</g>" + gAt(300, 366, 1.9, nst106(6, bab105({ op: 1 }))) + gAt(96, 360, 1.7, dck106({})) + gAt(496, 362, 1.5, dog105(0, "stand", { flip: 1, mouth: gAt(16, 10, 0.56, thg105("straw")) })) + gAt(494, 118, 0.62, '<g transform="rotate(7)">' + pht105("", { fog: 3, sil: dph106(0) }) + "</g>") + "</g></svg>"; }
  window.__party = function () { my17 = {}; end106(function () { __lefTest.startGame(4, 0); }); };
