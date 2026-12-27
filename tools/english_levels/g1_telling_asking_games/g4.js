  /* ================= game 4: Zuzu in Town. One walk without a stop. The child builds the whole sentence from word cards, Zuzu says it, and the town does it at once ================= */
  var SY63 = 97, CY63 = 172;
  // what Zuzu wants to know, as a picture in a thinking cloud
  function thk63(h, w) { return '<circle cx="190" cy="262" r="6" fill="#fff"' + s19("#5B6B86", 4) + '/><circle cx="205" cy="250" r="8" fill="#fff"' + s19("#5B6B86", 4) + "/>" + R30(210, 206, w || 118, 58, 27, "#fff", "#5B6B86", 5) + h; }
  function bwl63(x, hot) { return gAt(x, 248, 1, '<path d="M-17 -16 H17 Q15 4 0 4 Q-15 4 -17 -16Z" fill="' + (hot ? "#E5533D" : "#5AB0F0") + '"' + s19("#1E2A4A", 3.500) + "/>" + (hot ? '<path d="M-7 -21 q-5 -5 0 -10 M7 -21 q-5 -5 0 -10" fill="none"' + s19("#E5533D", 3.500) + "/>" : R30(-9, -26, 9, 9, 2, "#D6F0FF", "#1E5F9A", 2.500) + R30(2, -24, 8, 8, 2, "#D6F0FF", "#1E5F9A", 2.500))); }
  function frs63(o) { return gAt(420, 312, 0.95, fr59("Mia", o)) + gAt(480, 312, 0.95, fr59("Mo", o)) + gAt(546, 312, 0.95, fr59("Ben", o)); }
  // a video call: the little phone is in the hand, Mia shows large in the round-cornered window, like in a comic
  function vid63(h) { return '<path d="M196 238 L402 150 V296 L196 262Z" fill="#FFE3EF"/>' + R30(392, 142, 176, 164, 24, "#FFE3EF", "#33425E", 7) + '<path d="M404 270 H556 V290 Q556 298 548 298 H412 Q404 298 404 290Z" fill="#F6B9D2"/>' + gAt(480, 292, 1.12, h); }
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g63(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, zx = 130, zy = 312, PL = [], cw = [], hx = 0, hy = 0, hold = -1, QT = [];
    world('<g id="bg"></g>' + lay59(["st", "th", "sl", "zu", "jb", "bb"]) + [0, 1, 2, 3].map(function (i) { return '<g id="p' + i + '" class="tapc" style="touch-action:none;cursor:pointer"></g>'; }).join("") + lay59(["se", "fx", "sf"])); in28("st", bar63g(12 + r));
    function zu(o, y) { in28("zu", (it.id === "here" ? gAt(zx - 78, 312 - (y || 0), 0.92, fr59("Bolt")) : "") + gAt(zx, zy - (y || 0), 0.95, zuz63(o || {}) + gAt(0, -73, 0.9, rht63())) + (it.id === "hat" && $("th").innerHTML ? '<g transform="rotate(12 ' + (zx + 54) + " " + (zy - 58 - (y || 0)) + ')">' + R30(zx + 40, zy - 82 - (y || 0), 28, 46, 6, "#33425E", "#1B2740", 5) + R30(zx + 45, zy - 76 - (y || 0), 18, 30, 2, "#FFE3EF") + "</g>" : "")); }
    // the other one of the talk; u: what happened (0 nothing yet, 1 right, 2 wrong)
    function th(u) {
      var k = it.id, h = k === "bus" ? '<path d="M34 286 V236"' + s19("#5B6B86", 8) + "/>" + R30(8, 208, 52, 36, 8, "#2F6FD6", "#143F86", 5) + tt9("BUS", 34, 233, 20, "#fff", 800) + (u ? "" : thk63(gAt(232, 257, 0.18, rok63({ of: 0, win: "?" })) + tt9("?", 261, 247, 32, PR63.ask[0], 800), 72)) + '<g id="bs">' + gAt(446, 316, 1, bus63()) + "</g>" : k === "hat" ? vid63(fr59("Mia", { f: u === 2 ? "o" : u === 1 ? "laugh" : "", up: u === 1 })) : k === "soup" ? (u ? "" : thk63(bwl63(236, 1) + tt9("?", 269, 247, 34, PR63.ask[0], 800) + bwl63(302, 0))) + '<g id="ck">' + gAt(u === 1 ? 526 : 506, 312, 1, cok62({ f: u === 1 ? "happy" : "" })) + '<g id="po">' + gAt(400, 266, 1, pot63(0)) + "</g></g>" + (u === 1 ? gAt(400, 266, 1, pot63(1)) : "") + R30(340, 266, 124, 12, 4, "#C98F5A", "#5A3410", 5) + '<path d="M352 278 V312 M452 278 V312"' + s19("#5A3410", 9) + "/>" : gAt(372, 296, 0.62, rok63({ of: 0, win: "?" })) + '<g id="fd">' + frs63(u === 1 ? { up: 1, f: "laugh" } : { f: "o" }) + "</g>" + (u ? "" : '<g pointer-events="none">' + gAt(0, 0, 1, '<path transform="translate(100 330) scale(1.27 .7)" d="M-86 0 q-26 -40 14 -52 q10 -34 48 -22 q30 -28 58 4 q46 0 38 38 q26 22 6 32Z" fill="#4FAE5B"' + s19("#1F6B33", 5) + "/>") + "</g>"); in28("th", h);
    }
    function item() {
      it = R4[r]; miss = false; zy = r ? 312 : 286; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); ["jb", "bb", "p0", "p1", "p2", "p3", "sl", "se", "fx", "th"].forEach(function (k) { in28(k, ""); });
      var n = 0; run37(T(1300), function (v) { in28("bg", gAt(-600 * es39(v), 0, 1, twn63(r ? r - 1 : 3)) + gAt(600 - 600 * es39(v), 0, 1, twn63(r, r === 0))); zx = mix47(-50, 130, v); zu({}, 8 * Math.abs(Math.sin(v * 22))); var k = Math.floor(v * 7); if (k > n) { n = k; SFX.stm59(); } }, function () { in28("bg", twn63(r, r === 0)); ask(); });
    }
    function bub() { in28("bb", it.id === "hat" ? cue61("Is your hat blue?", 474, 51, 480, 128, 21) : it.id === "here" ? cue61("Can you see the rocket?", 456, 51, 506, 216, 21) : ""); }
    // the row for the sentence: one place for every card, all of the same size, and one for the end mark
    function sw() { return it.C.length > 3 ? 84 : it.id === "hat" ? 104 : 112; }
    function cx() { return it.id === "hat" ? 206 : it.id === "here" ? 222 : it.id === "soup" ? 230 : 300; }
    function slx(n) { return cx() + (n - (it.C.length - 1) / 2) * (sw() + 7) - 20; }
    function tx(i) { var a = cw.reduce(function (x, y) { return x + y; }, 0) + 14 * (cw.length - 1), x = cx() - a / 2; for (var k = 0; k < i; k++) x += cw[k] + 14; return x + cw[i] / 2; }
    function row(mk) { var n = it.C.length, x0 = slx(0) - sw() / 2 - 9, x1 = slx(n - 1) + sw() / 2 + 45; in28("sl", R30(x0, SY63 - 29, x1 - x0, 58, 18, "#fff", "#33425E", 5) + it.C.map(function (_, k) { return R30(slx(k) - sw() / 2, SY63 - 20, sw(), 40, 10, k === PL.length ? "#FFE98A" : "#DDE5F2", "#9AA8C0", 3); }).join("") + R30(x1 - 38, SY63 - 20, 28, 40, 10, mk ? PR63[mk][1] : "#DDE5F2", mk ? PR63[mk][0] : "#9AA8C0", 3) + (mk ? '<g class="pop28">' + tt9(mk === "ask" ? "?" : ".", x1 - 24, SY63 + (mk === "ask" ? 12 : 9), mk === "ask" ? 34 : 44, PR63[mk][2], 800) + "</g>" : "")); }
    function card(i, o) { var n = PL.indexOf(i), w = n < 0 ? cw[i] : sw(), t = it.C[i]; if (n === 0) t = t.charAt(0).toUpperCase() + t.slice(1); in28("p" + i, pl63(t, "tell", { plain: 1, fs: n < 0 ? 31 : 25, w: w, h: n < 0 ? 58 : 42 }) + (o ? "" : hitAt(0, 0, Math.max(79, w + 6), 78))); }
    function home(i) { var n = PL.indexOf(i); return n < 0 ? [tx(i), CY63] : [slx(n), SY63]; }
    function put(i) { var h = home(i); card(i); pos40("p" + i, h[0], h[1], 1); }
    function ask() {
      S.over = false; zx = 130; PL = []; QT = []; S.fly = 0; hold = -1; cw = it.C.map(function (t) { return Math.max(72, wd20(t, 31) + 26); }); th(0); zu({ f: it.ans === "ask" ? "o" : "" }); if (it.id === "here") $("zu").parentNode.insertBefore($("zu"), $("th")); in28("fx", ""); in28("se", ""); in28("jb", job63(it.job, it.id === "here" ? 112 : 120, 47, 23)); bub(); row(); if (it.ans === "tell") SFX.up63();
      it.C.forEach(function (_, i) { put(i); }); S.busy = false; say("q4_" + it.id);
    }
    // a card is tapped, or pulled with the finger; a small slip counts as a tap
    [0, 1, 2, 3].forEach(function (i) {
      drag60("p" + i, function (x, y) { if (S.fly && my === run && !locked() && i < it.C.length) QT.push(i); if (!can28(my, S) || hold >= 0 || i >= it.C.length) return false; hold = i; hx = x; hy = y; return true; }, function (x, y) { if (hold !== i || S.busy) return; var h = home(i); pos40("p" + i, h[0] + x - hx, h[1] + y - hy, 1); }, function (x, y, c) {
        if (hold !== i) return; hold = -1; if (my !== run || S.busy) return; if (!can28(my, S)) return put(i); var far = Math.abs(x - hx) + Math.abs(y - hy) > 16, inn = PL.indexOf(i) >= 0, up = home(i)[1] + y - hy < 134;
        if (c || far && up === inn) return glide(i, home(i), T(180)); inn ? back(i) : lay(i);
      });
    });
    function glide(i, to, ms, cb) { var m = ($("p" + i).getAttribute("transform") || "").match(/-?[\d.]+/g).map(Number); run37(ms, function (v) { var e = es39(v); pos40("p" + i, mix47(m[0], to[0], e), mix47(m[1], to[1], e), 1); }, cb); }
    // a quick child taps the next card while this one still flies: the tap is kept, and played when the card has landed
    function free() { S.fly = 0; S.busy = false; while (QT.length) { var i = QT.shift(); if (PL.indexOf(i) < 0) return lay(i); } }
    function fits(L) { return [it.good, it.other].some(function (Q) { return L.every(function (c, k) { return it.C[c] === Q[k]; }); }); }
    // out of the row again, with the cards that came after it
    function back(i) { S.busy = true; S.fly = 1; QT = []; hush(); note(""); var L = PL.splice(PL.indexOf(i)), w = wait60(L.length, function () { row(); free(); }); SFX.pop39(); L.forEach(function (c) { card(c, 1); glide(c, home(c), T(260), function () { put(c); w(); }); }); }
    function lay(i) {
      S.busy = true; S.fly = 1; note(""); SFX.pop39(); PL.push(i); var h = home(i), ok = fits(PL); card(i, 1);
      glide(i, h, T(220), function () {
        if (!ok) { hush(); SFX.boi55(); QT = []; return run37(T(420), function (v) { pos40("p" + i, h[0] + 7 * Math.sin(v * 25), h[1], 1); }, function () { PL.pop(); card(i, 1); glide(i, home(i), T(300), function () { put(i); say(wrong33("e4_fit")); free(); }); }); }
        SFX.clk61(); put(i); row(); if (PL.length < it.C.length) return free(); S.fly = 0; QT = []; whole();
      });
    }
    // the sentence is complete: capital letter and end mark are there, and Zuzu says it
    function whole() {
      hush(); var R = PL[0] === it.C.indexOf(it.good[0]), t = it.ro ? (R ? it.vt : it.ro.filter(function (z) { return z !== it.vt; })[0]) : "", k = t.slice(-1) === "?" ? "ask" : "tell"; in28("jb", ""); in28("bb", "");
      if (R) { S.over = true; mark(!miss, rcq55(it, "zt-")); } else miss = true; zu({ ask: k === "ask" }); row(k);
      later(function () { it.C.forEach(function (_, i) { in28("p" + i, ""); }); in28("sl", ""); if (it.ans === "ask" && it.id !== "hat") th(R ? 0 : 2); k === "ask" ? SFX.up63() : SFX.bmp63(); in28("se", say63(t, k, it.id === "hat" ? 230 : 300, 78, 440, 1)); if (R) { ok31("<b>" + it.vt + "</b>"); say("a4_" + it.id, yes); } else say("w4_" + it.id, no); }, T(800));
    }
    function yes() {
      var K = it.id, end = function () { fst63(12 + r, 300, 150, function () { confetti(12); later(leave, T(200)); }); }; in28("bb", ""); zu({}); th(1);
      if (K === "bus") { in28("fx", cue61("Yes! Hop on!", 470, 128, 548, 194, 26)); say("drv", function () { in28("fx", ""); end(); }); }
      else if (K === "hat") { SFX.chime(); in28("fx", cue61("Thank you!", 330, 164, 436, 218, 26)); say("mia", function () { in28("fx", ""); end(); }); }
      else if (K === "soup") { SFX.clang(); SFX.pff57(); in28("fx", cue61("Yes! Very hot!", 470, 132, 514, 188, 26)); say("cok", function () { in28("fx", ""); end(); }); }
      else { in28("fx", cue61("We see you!", 470, 150, 480, 214, 26)); say("fr", function () { in28("fx", ""); end(); }); }
    }
    // the walk goes on without a stop: into the bus, past the cook, to the friends
    function leave() {
      in28("se", ""); var nx = function () { r++; r < R4.length ? item() : last(); };
      if (it.id === "bus") { SFX.boing(); return run37(T(700), function (v) { zx = mix47(130, 512, v); zu({}, 60 * Math.sin(v * 3.14)); }, function () { in28("zu", ""); in28("bs", gAt(446, 316, 1, bus63()) + gAt(456, 249, 0.36, zuz63({ f: "happy" }) + gAt(0, -73, 0.9, rht63()))); SFX.eng62(); later(SFX.hrn55, T(300)); run37(T(1100), function (v) { pos40("bs", 460 * v * v, 0, 1); }, nx); }); }
      if (it.id === "here") return nx(); run37(T(900), function (v) { zx = mix47(130, 680, v); zu({}, 8 * Math.abs(Math.sin(v * 22))); }, nx);
    }
    function no() {
      var K = it.id, ex = function () { say(wrong33("e4_" + K), ask); }; th(2);
      if (K === "bus") { in28("fx", cue61("Oh, good! Bye!", 470, 128, 548, 194, 26)); return say("nod", function () { in28("fx", ""); SFX.hrn55(); SFX.eng62(); zu({ f: "o" }); run37(T(1300), function (v) { pos40("bs", 480 * v * v, 0, 1); }, function () { zu({ f: "sad" }); later(ex, T(300)); }); }); }
      if (K === "soup") { in28("fx", cue61("Oh, good! Bye!", 470, 132, 514, 188, 26)); return say("nod2", function () { in28("fx", ""); var n = 0; run37(T(1500), function (v) { $("ck").setAttribute("transform", "translate(" + (260 * v).toFixed(1) + " " + (-5 * Math.abs(Math.sin(v * 24))).toFixed(1) + ")"); $("po").setAttribute("transform", "translate(" + (44 * Math.min(1, v * 6)).toFixed(1) + " -14)"); var k = Math.floor(v * 7); if (k > n) { n = k; SFX.stm59(); } }, function () { zu({ f: "sad" }); later(ex, T(300)); }); }); }
      in28("bb", ""); if (K === "hat") { in28("fx", cue61("I do not know!", 312, 164, 436, 218, 26) + tt9("?", 560, 150, 60, PR63.ask[0], 800)); return say("mia0", function () { later(ex, T(300)); }); }
      in28("fx", cue61("We do not know!", 456, 150, 480, 214, 26)); in28("bb", ""); say("fr0", function () { in28("fx", ""); SFX.whoosh(); run37(T(1700), function (v) { in28("fd", [["Mia", 420], ["Mo", 480], ["Ben", 546]].map(function (f, i) { return '<g transform="translate(' + (f[1] + 34 * Math.sin(v * 12 + i * 2)).toFixed(1) + " " + (312 - 6 * Math.abs(Math.sin(v * 30 + i))).toFixed(1) + ") scale(" + (Math.sin(v * 9 + i) > 0 ? 0.95 : -0.95) + ' .95)">' + fr59(f[0], { f: "o" }) + "</g>"; }).join("") + tt9("?", 440, 190, 44, "#8E2415", 800) + tt9("?", 540, 186, 44, "#8E2415", 800)); }, ex); });
    }
    function last() { var m = run; in28("st", bar63g(16)); in28("bg", prk63({})); in28("bb", ""); in28("jb", ""); in28("fx", ""); in28("th", gAt(300, 304, 1.12, rok63({ of: 0, win: "?", lamp: 1 }))); in28("zu", ""); confetti(40); SFX.fanfare(); run37(T(1500), function (v) { var e = es39(v); in28("zu", gAt(mix47(-60, 190, e), 312 - 8 * Math.abs(Math.sin(v * 24)), 0.95, zuz63({ up: 1 }) + gAt(0, -73, 0.9, rht63())) + gAt(mix47(660, 398, e), 312, 0.95, fr59("Mia", { f: "laugh", up: 1 })) + gAt(mix47(700, 470, e), 312, 0.95, fr59("Ben", { f: "laugh" })) + gAt(mix47(-160, 90, e), 312, 0.95, fr59("Mo")) + gAt(mix47(740, 550, e), 312, 0.95, fr59("Bolt"))); }); say("fin4", function () { if (m !== run) return; later(function () { end63g(done); }, T(500)); }); }
    pn31("<b>Put the words in order! Zuzu says the sentence!</b>", "按顺序点单词卡，拼成一句完整的话。放错了，点一下就能拿回来。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    // for the tests: O the two sentences, X / Y the next card to tap for each of them
    window.__d = function () { var nx = [it.good, it.other].map(function (Q) { var n = 0; while (n < PL.length && it.C[PL[n]] === Q[n]) n++; return home(n < PL.length ? PL[n] : it.C.indexOf(Q[Math.min(n, Q.length - 1)])); }), no = it.ro.filter(function (z) { return z !== it.vt; })[0]; return { can: can28(my, S), X: [nx[0][0], nx[1][0]], Y: [nx[0][1], nx[1][1]], O: [it.vt, no], w: it.vt, r: r, over: S.over, id: it.id, n: "q4_" + it.id, C: it.C, P: it.C.map(function (_, i) { return home(i); }), pl: PL.map(function (c) { return it.C[c]; }), M: [300, SY63] }; };
    it = R4[r]; item();
  }
  function open4g63(cb) {
    var W = [["we", 0, 330], ["go", 1, 212], ["now", 2, 450]];
    world('<g id="bg"></g>' + lay59(["st", "sl"]) + '<g id="zu"></g>' + W.map(function (w, i) { return '<g id="c' + i + '"></g>'; }).join("") + lay59(["fx", "hd"])); in28("st", bar63g(12));
    run37(T(2600), function (v) { in28("bg", gAt(-300 * v, 0, 1, twn63(3) + gAt(600, 0, 1, twn63(1)))); in28("zu", gAt(mix47(-50, 130, v), 312 - 8 * Math.abs(Math.sin(v * 30)), 1.05, zuz63({}) + gAt(0, -73, 0.9, rht63()))); });
    function crd(i, x, y, on) { in28("c" + i, pl63(on && !i ? "We" : W[i][0], "tell", { plain: 1, fs: on ? 25 : 31, w: on ? 112 : 92, h: on ? 42 : 58 })); pos40("c" + i, x, y, 1); }
    function fly(i) { SFX.pop39(); run37(T(420), function (v) { var e = es39(v); crd(i, mix47(W[i][2], 211 + 119 * i, e), mix47(CY63, SY63, e), v > 0.5); }, SFX.clk61); }
    opn60("i4", 3, [[1900, function () { in28("sl", R30(144, 63, 404, 58, 18, "#fff", "#33425E", 5) + [0, 1, 2].map(function (k) { return R30(155 + 119 * k, 72, 112, 40, 10, "#DDE5F2", "#9AA8C0", 3); }).join("") + R30(511, 72, 28, 40, 10, "#DDE5F2", "#9AA8C0", 3)); W.forEach(function (w, i) { crd(i, w[2], CY63); }); hnd60(W[0][2] + 6, CY63 + 14, function () { fly(0); }); }], [3300, function () { fly(1); }], [4000, function () { fly(2); }], [4700, function () { W.forEach(function (_, i) { in28("c" + i, ""); }); in28("sl", ""); in28("hd", ""); in28("fx", say63("We go now.", "tell", 300, 92, 440, 1)); SFX.bmp63(); }]], cb);
  }
