  /* ---------- between the games: Zuzu and the friends go on, the row of stars comes with them ---------- */
  function fly63(i, cb) {
    run++; var N = [["To the pond!", "去池塘！"], ["To the tower!", "去机场塔台！"], ["To the town!", "去镇上！"]][i], n = 0; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; });
    gtitle.innerHTML = "<b>⭐ " + N[0] + "</b><span>" + N[1] + "</span>";
    world(prk63({ notree: 1 }) + '<g id="pn">' + [180, 420, 690, 930].map(function (x, j) { return tree63(x, 250, 0.7 + (j % 2) * 0.2); }).join("") + (i === 1 ? twr63(1080, 270, 1.1) : i === 0 ? '<ellipse cx="1090" cy="272" rx="110" ry="20" fill="#57B4E3"' + s19("#2F7FBF", 5) + "/>" + gAt(1070, 268, 0.6, pad63(60) + frg62(0, 0)) : [1010, 1100, 1190].map(function (x, j) { return R30(x - 40, 160 - j % 2 * 20, 80, 108 + j % 2 * 20, 0, ["#F7C59F", "#CFE8A9", "#D5E3F7"][j], "#7C6A5A", 5); }).join("")) + "</g>" + lay59(["st", "fr"])); in28("st", bar63g(4 * i + 4));
    in28("fr", ["zu", "mi", "mo", "bo"].map(function (k, j) { return '<g id="r' + j + '">' + (j === 0 ? zuz63({}) + (i === 2 ? gAt(0, -73, 0.9, rht63()) : "") : fr59(["", "Mia", "Mo", "Bolt"][j], j === 3 ? {} : { run: 1 })) + "</g>"; }).join(""));
    pn31("<b>Go with Zuzu!</b>", N[1]); var end = wait60(2, cb); say("f" + (i + 1), end);
    run37(T(3400), function (u) { var k = Math.floor(u * 13); if (k > n) { n = k; SFX.stm59(); } pos40("pn", -640 * u, 0, 1); [0, 1, 2, 3].forEach(function (j) { pos40("r" + j, 430 - j * 104 + 10 * Math.sin(u * 9 + j), 312 - (j % 3 ? 5 : 14) * Math.abs(Math.sin(u * 38 + j)), 1.1); }); }, end);
  }
  /* ---------- the ending: three own questions, the start of the rocket, the bright planet, the letter ---------- */
  function rbt63(on) { return '<ellipse cy="14" rx="58" ry="20" fill="#5B6B86"' + s19("#33425E", 5) + '/><ellipse cy="' + (on ? 8 : 0) + '" rx="42" ry="17" fill="#E5324E"' + s19("#8E1230", 5) + "/>" + tt9("START", 0, on ? 14 : 6, 17, "#fff", 800); }
  function own63(k, u) {
    var j = Math.abs(Math.sin(u * 12)), Z = function (o, y, h) { return gAt(300, 306 - (y || 0), 1.75, zuz63(o) + (h || "")); };
    if (k === "hungry") return Z({ f: "o" }, 0, gAt(38, -26, 0.5, fd61("cake"))); if (k === "sleepy") return Z({ f: "sleep" }) + zz63(372, 150).replace("bob30", "");
    if (k === "sing") return Z({ ask: 1, up: 1 }) + nte62([[420, 120], [180, 100], [460, 180]]); if (k === "jump") return Z({ up: 1 }, 74 * j);
    if (k === "friends") return Z({ up: 1 }) + gAt(170, 308, 1.5, fr59("Bolt")) + gAt(430, 308, 1.5, fr59("Mia", { up: 1, f: "laugh" })) + tt9("♥", 300, 110, 50, "#E5324E", 800);
    return gAt(120, 300, 0.92, rok63({ of: 0, win: "?", lamp: 1 })) + Z({ up: 1 }) + gAt(440, 308, 1.5, fr59("Ben", { up: 1, f: "laugh" }));
  }
  function end63g(done) {
    run++; var my = run, open = false, st = 0, B = 1, X = [160, 440], Y = 226, O = []; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🚀 The last three stars</b><span>最后三颗星星</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    world('<g id="bg"></g>' + lay59(["st", "sc"]) + '<g id="tp"></g>' + lay59(["se", "fx", "sf"])); pn31("<b>Ask your own question! Tap a picture!</b>", "提一个你自己的问题！点一张图，选什么都对！"); in28("st", bar63g(16)); in28("bg", prk63({}) + gAt(300, 304, 0.6, rok63({ of: 0, win: "?" }))); menu(); B = 0; say("g0");
    function menu() {
      O = D.Q[st][1].map(function (q) { return q[0]; }); Y = 226; in28("sc", ""); in28("bg", prk63({ notree: 1 }) + gAt(300, 262, 0.62, rok63({ of: 0, win: "?" }))); in28("se", gcd61(D.Q[st][0] + " \u2610?", 300, 58, 34, { plain: 1 }));
      in28("tp", O.map(function (k, i) { return '<g id="e' + i + '" class="tapc">' + frm62(X[i], 200, 190, prk63({ notree: 1 }) + own63(k, 0.13)) + gAt(X[i], 288, 1, pl63(k, "tell", { plain: 1, fs: 28, w: 170 })) + hitAt(X[i], 218, 206, 190) + "</g>"; }).join("")); [0, 1].forEach(function (i) { ends37("e", i, pick); });
    }
    function pick(i) {
      if (my !== run || locked() || B) return; hush(); SFX.pop39(); B = 1; if (st === 3) return start(); if (st === 4) return answer(i); var q = D.Q[st], k = O[i], s = q[1][i][1]; in28("tp", ""); in28("se", say63(q[0] + " " + k + "?", "ask", 300, 58, 520, 1)); SFX.up63();
      in28("sc", prk63({ notree: 1 }) + '<g id="ow">' + own63(k, 0) + "</g>"); in28("bg", ""); in28("st", bar63g(16 + st)); $("sv").insertBefore($("sc"), $("st"));
      say("c_" + k, function () { var w = wait60(2, function () { in28("fx", ""); fst63(16 + st, 300, 170, function () { confetti(14); st++; later(st < 3 ? function () { B = 0; menu(); } : button, T(400)); }); }); SFX.bmp63(); in28("se", say63(s, "tell", 300, 58, 520, 1)); say("d_" + k, w); if (k === "sing") [0, 1, 2, 3].forEach(function (z) { later(function () { bz([523, 659, 784, 1047][z], 0, 0.24, "triangle", 0.2); }, T(z * 260)); }); if (k === "jump") [0, 1, 2].forEach(function (z) { later(SFX.boing, T(z * 520)); }); if (k === "sleepy" && SFX.snr59) SFX.snr59(0.25); run37(T(1900), function (v) { in28("ow", own63(k, v)); }, w); });
    }
    function button() { task("Press the red button!", "按下红色按钮，火箭出发！"); gtitle.innerHTML = "<b>🚀 To the planet Huh!</b><span>去 Huh 星球！</span>"; in28("se", ""); in28("sc", prk63({ t: "night" }) + '<g id="rk">' + gAt(300, 304, 1.12, rok63({ of: 12, n: 12, win: zwin63(), lamp: 1 })) + "</g>" + gAt(120, 312, 1, fr59("Bolt")) + gAt(54, 312, 1, fr59("Mia", {}))); O = ["start"]; X = [470]; Y = 272; in28("tp", '<g id="e0" class="tapc wve59">' + gAt(470, 268, 1.25, rbt63()) + hitAt(470, 272, 170, 96) + "</g>"); ends37("e", 0, pick); say("g1", function () { }); B = 0; }
    function start() {
      in28("tp", gAt(470, 268, 1.25, rbt63(1))); SFX.clk61(); task("Three, two, one, go!", "三，二，一，出发！"); say("g2"); [0, 1, 2].forEach(function (i) { later(function () { in28("fx", pop63(tt9(3 - i, 470, 150, 96, "#FFE14D", 800))); }, T(100 + i * 700)); });
      later(function () { in28("fx", ""); SFX.pff57(); SFX.boom19(); in28("rk", '<g id="rf">' + gAt(300, 304, 1.12, rok63({ of: 12, n: 12, win: zwin63(), lamp: 1, fly: 1 })) + "</g>"); run37(T(1700), function (v) { $("rf") && $("rf").setAttribute("transform", "translate(" + (v < 0.3 ? 4 * Math.sin(v * 90) : 0).toFixed(1) + " " + (-440 * v * v).toFixed(1) + ")"); }, space); }, T(2300));
    }
    // the stars bring the light: one window after the other
    function space() {
      task("The dark planet gets light!", "黑黑的星球亮起来了！"); in28("tp", ""); var n = 0, w = wait60(2, plane); in28("sc", spc63('<g id="hu">' + gAt(420, 190, 1.24, hub63(0)) + '</g><g id="rs"></g>')); in28("st", bar63g(19)); say("g3", w);
      run37(T(1500), function (v) { in28("rs", '<g transform="translate(' + mix47(-60, 210, v) + " " + mix47(330, 210, v) + ") rotate(" + mix47(50, 62, v) + ') scale(.55)">' + gAt(0, 110, 1, rok63({ of: 12, n: 12, win: zwin63(), lamp: 1, fly: 1 })) + "</g>"); }, function () { run37(T(5200), function (v) { var k = Math.min(9, Math.floor(v * 10.5)); if (k > n) { n = k; bz(523 * Math.pow(2, k / 9), 0, 0.4, "triangle", 0.2); in28("hu", gAt(420, 190, 1.24, hub63(k))); } in28("fx", k < 9 ? [0, 1].map(function (j) { var u = (v * 10.5 + j * 0.5) % 1; return str63(mix47(230, 400, u), mix47(150, 180, u) - 50 * Math.sin(u * 3.14), 1, 1.1); }).join("") : ""); }, function () { in28("fx", ""); SFX.fanfare(); confetti(40); w(); }); });
    }
    function ltr63(t) { return R30(110, 62, 380, 110, 8, "#fff", "#8C96C0", 5) + '<path d="M110 62 L300 118 L490 62" fill="none"' + s19("#D5DCEB", 4) + "/>" + tt9(t[0], 300, 112, 32, PR63.tell[2], 800) + tt9(t[1], 300, 154, 32, PR63.ask[2], 800); }
    function plane() {
      task("A letter from Huh!", "Huh 星球寄来了一封信！"); in28("sc", prk63({})+ gAt(100, 312, 1, fr59("Bolt")) + gAt(500, 312, 1, fr59("Mia", { f: "o" }))); SFX.whoosh(); run37(T(1700), function (v) { in28("fx", '<g transform="translate(' + mix47(640, 300, v).toFixed(1) + " " + (mix47(60, 120, v) + 22 * Math.sin(v * 11)).toFixed(1) + ') scale(1.5)"><path d="M-46 0 L40 -26 L8 20 L-6 6Z" fill="#fff"' + s19("#5B6B86", 4) + '/><path d="M-6 6 L40 -26" fill="none"' + s19("#5B6B86", 3) + "/></g>"); });
      say("g4", function () { in28("fx", ""); in28("se", pop63(ltr63(["We are happy.", "Are you happy?"]))); SFX.up63(); say("lt", function () { task("Now you answer! Tap a sentence!", "轮到你回答了！点一句，选什么都对！"); O = D.LT; X = [158, 442]; Y = 232; st = 4; in28("tp", D.LT.map(function (t, i) { return '<g id="e' + i + '" class="tapc">' + gAt(X[i], 232, 1, pl63(t, "tell", { plain: 1, fs: 28, w: 262, h: 66 })) + hitAt(X[i], 232, 270, 84) + "</g>"; }).join("")); [0, 1].forEach(function (i) { ends37("e", i, pick); }); B = 0; say("g5"); }); });
    }
    function answer(i) { in28("tp", ""); in28("fx", gAt(300, 232, 1, pop63(pl63(D.LT[i], "tell", { fs: 32 })))); SFX.bmp63(); confetti(40); SFX.cheer(); say("lt" + i, function () { pn31("<b>Huh can ask, and answer!</b>", "Huh 星球学会了提问，也学会了回答！"); say("g6", function () { if (my !== run) return; open = true; nextBtn(function () { song63(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }); }
    window.__p = function () { return { can: my === run && !open && !B && !locked(), open: open, X: X, Y: X.map(function () { return Y; }), O: O, w: "", st: st, n: st }; };
  }

  /* ---------- the doo-wop. song_plain.mp3 (our own words and tune): BT63 seconds a beat, IN63 beats of intro, 8 beats a line; one side asks, the other side answers ---------- */
  var BT63 = 0.39, IN63 = 4, LT63 = [["Is it big?", "Yes, it is big!"], ["Can it dance?", "It can dance a jig!"], ["Is it blue?", "Yes, it is blue!"], ["Are we friends?", "Yes, me and you!"], ["", "Tell it low, and down we go!"], ["Ask it high! Are you ready? Oh!", ""]];
  function mic63() { return '<path d="M0 0 V-92 M-16 0 H16"' + s19("#33425E", 6) + '/><rect x="-13" y="-122" width="26" height="36" rx="11" fill="#D5DCE6"' + s19("#33425E", 5) + '/><path d="M-12 -110 H12 M-12 -100 H12"' + s19("#33425E", 3) + "/>"; }
  function sp63(q, u) {
    if (q === 0) return prk63({ notree: 1 }) + gAt(330, 316, 2.1, eleph16({})) + gAt(110, 316, 0.9, fr59("Mo"));
    if (q === 1) return R30(0, 0, 600, 346, 0, "#FFE8B0") + '<path d="M0 262 H600 V346 H0Z" fill="#E0A85A"/>' + gAt(300 + 60 * Math.sin(u * 20), 306 - 44 * Math.abs(Math.sin(u * 30)), 2.6, '<g transform="rotate(' + (14 * Math.sin(u * 30)).toFixed(1) + ')">' + dck62({ laugh: u > 0 }) + "</g>") + nte62([[60, 90], [170, 60], [440, 84], [550, 70]]); if (q === 2) return prk63({ notree: 1 }) + gAt(300, 322, 1.2, rok63({ of: 0, win: "?", lamp: 1 }));
    if (q === 3) return prk63({ notree: 1 }) + gAt(200, 308, 1.9, zuz63({ up: 1 })) + gAt(410, 308, 2, fr59("Bolt")) + tt9("♥", 306, 110, 64, "#E5324E", 800);
    if (q === 4) return R30(0, 0, 600, 346, 0, "#DCE8FF") + '<path d="M0 306 H600 V346 H0Z" fill="#8FB2F0"/>' + gAt(300, mix47(70, 306, Math.min(1, u * 1.15) * Math.min(1, u * 1.15)), 1.8, zuz63({ ball: 1 }));
    return R30(0, 0, 600, 346, 0, "#FFE6F4") + '<path d="M0 306 H600 V346 H0Z" fill="#F3A9CF"/>' + gAt(330, 306, 1.8, zuz63({ ask: 1, up: u > 0.8 })) + gAt(480, mix47(320, 110, Math.min(1, u * 1.2)), 1.1, qm63()) + gAt(110, mix47(360, 170, Math.min(1, u * 1.2)), 0.8, qm63());
  }
  function ln63(st, a) { // a: 0 the left side sings, 1 the right side, -1 nobody
    var i, s = R30(0, 0, 600, 330, 0, "#3A2B6B"), P = function (h, x, y, k, n) { return gAt(x, y, k, st ? h : '<g class="snp63' + (n % 2 ? " b" : "") + '">' + h + "</g>"); }; for (i = 0; i < 12; i++) s += R30(i * 50, 0, 25, 270, 0, "#46347F"); s += '<path d="M0 270 H600 V330 H0Z" fill="#7A3FB8"/><path d="M0 270 H600"' + s19("#FFD23F", 6) + "/>";
    s += a === 0 ? '<path d="M70 0 H130 L200 330 H10Z" fill="#6A55B0"/>' : a === 1 ? '<path d="M470 0 H530 L590 330 H400Z" fill="#6A55B0"/>' : ""; return s + P(fr59("Kim", { f: a === 0 ? "o" : "" }), 56, 308, 1.15, 0) + P(fr59("Mia", { f: a === 0 ? "o" : "" }), 150, 316, 1.2, 1) + gAt(104, 324, 1, mic63()) + P(fr59("Bolt"), 452, 316, 1.15, 0) + P(fr59("Ben", { f: a === 1 ? "o" : "" }), 548, 308, 1.15, 1) + gAt(502, 324, 1, mic63());
  }
  function song63(done) {
    run++; var my = run, open = false, cur = "", S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎙️ The Asking Song</b><span>一问一答歌</span>";
    world('<g class="tapc" id="swt"><g id="ln"></g><g id="sp"></g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["sgn", "fx"]));
    panel.innerHTML = '<div class="q"><div class="task">🎙️ <b>Snap your fingers and sing!</b><small>打响指，一起唱！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function idle() { in28("ln", ln63(0, -1)); in28("sp", frm62(300, 176, 236, sp63(3, 0), "#FFD23F")); in28("sgn", ""); }
    function words(b) {
      var q = b < -0.3 ? -1 : b > 51 ? 6 : Math.min(5, Math.floor((b + 0.45) / 8)), a = q < 0 || q > 5 ? -1 : q === 4 ? 1 : q === 5 ? 0 : b - 8 * q > 3.4 ? 1 : 0, k = q + "_" + a; if (k === cur) return; cur = k; if (q < 0 || q > 5) return idle(); in28("ln", ln63(0, a)); var L = LT63[q];
      in28("sgn", q > 3 ? say63(L[a], a ? "tell" : "ask", 300, 40, 560, 1) : say63(L[0], "ask", 152, 40, 280, !a) + (a ? say63(L[1], "tell", 446, 40, 292, 1) : "")); if (a && q === 3) confetti(30);
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT63 - IN63, q; if (!open) { words(b); q = Math.min(5, Math.floor((b + 0.45) / 8)); if (q >= 0 && b < 51) in28("sp", frm62(300, 176, 236, sp63(q, Math.max(0, Math.min(1, (b - 8 * q - (q > 3 ? 0 : 3.4)) / (q > 3 ? 7 : 4.4)))), "#FFD23F")); } if (b > 48 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; S1 = 0; note(""); idle(); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); idle(); note("🎙️ Tap the stage to sing again! 点一点舞台，再唱一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: the photo of the singers; then the volume knob of Bolt breaks (the teaser for the next level) ---------- */
  function mine17() { return null; }
  function photo17(id) { return photo25(id, stl54(ln63(1, -1) + frm62(300, 150, 220, sp63(3, 0), "#FFD23F") + bar63g(19)), "", 520); }
  function tzr63() { return '<div id="tz49" style="visibility:hidden"><svg id="tzs" viewBox="0 0 420 176" style="width:100%;max-width:440px;display:block;margin:6px auto 0"></svg></div>'; }
  function tz63() {
    function chr(x) { return gAt(x, 164, 0.8, '<path d="M-20 0 V-34 H20 V0 M-20 -34 V-78"' + s19("#5A3410", 13) + ' fill="none"/><path d="M-20 0 V-34 H20 V0 M-20 -34 V-78"' + s19("#D9A55B", 6) + ' fill="none"/>'); }
    function knob(c) { return '<path d="M112 148 Q132 164 152 150"' + s19("#33425E", 5) + ' fill="none"/>' + R30(150, 106, 54, 58, 7, "#B9C7DD", "#33425E", 4) + (c < 2 ? '<circle cx="177" cy="128" r="16" fill="#33425E"' + s19("#1E2A4A", 4) + '/><path d="M177 128 V117"' + s19("#FFD23F", 5) + "/>" + tt9("volume", 177, 159, 12, K19, 800) : '<g transform="rotate(130 216 88)"><circle cx="216" cy="88" r="16" fill="#33425E"' + s19("#1E2A4A", 4) + '/><path d="M216 88 V77"' + s19("#FFD23F", 5) + "/></g>" + '<path d="M177 130 q-9 -7 0 -12 q9 -6 0 -12 q-9 -6 0 -10" fill="none"' + s19("#5B6B86", 4) + "/>"); }
    function pic(c) { var up = c === 3; return R30(4, 4, 412, 168, 12, "#FFF3DC", "#33425E", 5) + '<path d="M8 150 H412 V166 Q412 168 408 168 H12 Q8 168 8 166Z" fill="#D9A55B"/>' + gAt(92, 164, 0.92, fr59("Bolt")) + knob(c) + chr(286) + chr(364) + (up ? gAt(290, 147, 0.7, fr59("Mo")) + gAt(368, 148, 0.7, fr59("Mia", { f: "o" })) : gAt(254, 164, 0.8, fr59("Mo")) + gAt(332, 164, 0.8, fr59("Mia", {}))) + (c === 1 ? cue61("Please sit down.", 118, 30, 96, 62, 16) : c >= 2 ? cue61("PLEASE SIT DOWN!", 212, 34, 212, 34, 32) + '<path d="M112 58 L112 80 L142 58" fill="#fff"' + s19(K19, 5) + '/><path d="M115 56 H139" stroke="#fff" stroke-width="7"/>' : ""); }
    later(function () { var e = $("tz49"); if (!e) return; in28("tzs", pic(0)); e.style.visibility = "visible"; later(function () { if (!$("tzs")) return; in28("tzs", pic(1)); say("tz1", function () { if (!$("tzs")) return; SFX.clang(); in28("tzs", pic(2)); say("tz2", function () { if (!$("tzs")) return; SFX.bom57(); in28("tzs", pic(3)); }); }); }, T(900)); }, T(1400));
  }
  // the start page: the rocket with the glowing question mark, the friends, Zuzu behind it
  function her63() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + gAt(0, 45, 1, prk63({ t: "night" })) + '<path d="M0 0 H600 V60 H0Z" fill="#1C2350"/>' + gAt(300, 352, 1.36, rok63({ win: "?", lamp: 1, n: 5 })) + gAt(136, 362, 1.3, zuz63({ ask: 1 })) + gAt(478, 362, 1.36, fr59("Mia", { f: "o" })) + gAt(552, 366, 1.1, fr59("Bolt")) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end63g(function () { __lefTest.startGame(4, 0); }); };
