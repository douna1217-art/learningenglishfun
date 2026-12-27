  /* ================= game 4: Zuzu in Town. One walk without a stop. The child taps the first word, the sentence completes itself, and the town does it at once ================= */
  var WX63 = [200, 400], WY63 = 128;
  function wrd63(w, k) { return pl63(w, k || "tell", { plain: !k, fs: 38, w: 158, h: 68 }); }
  function frs63(o) { return gAt(420, 312, 0.95, fr59("Mia", o)) + gAt(480, 312, 0.95, fr59("Mo", o)) + gAt(546, 312, 0.95, fr59("Ben", o)); }
  // a video call: the little phone is in the hand, Mia shows large in the round-cornered window, like in a comic
  function vid63(h) { return '<path d="M196 238 L402 150 V296 L196 262Z" fill="#FFE3EF"/>' + R30(392, 142, 176, 164, 24, "#FFE3EF", "#33425E", 7) + '<path d="M404 270 H556 V290 Q556 298 548 298 H412 Q404 298 404 290Z" fill="#F6B9D2"/>' + gAt(480, 292, 1.12, h); }
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g63(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, O = [], zx = 130, zy = 312;
    world('<g id="bg"></g>' + lay59(["st", "th", "zu", "jb", "bb"]) + '<g id="p0" class="tapc"></g><g id="p1" class="tapc"></g>' + lay59(["se", "fx", "sf"])); in28("st", bar63g(12 + r));
    function zu(o, y) { in28("zu", (it.id === "here" ? gAt(zx - 78, 312 - (y || 0), 0.92, fr59("Bolt")) : "") + gAt(zx, zy - (y || 0), 0.95, zuz63(o || {}) + gAt(0, -73, 0.9, rht63())) + (it.id === "hat" && $("th").innerHTML ? '<g transform="rotate(12 ' + (zx + 54) + " " + (zy - 58 - (y || 0)) + ')">' + R30(zx + 40, zy - 82 - (y || 0), 28, 46, 6, "#33425E", "#1B2740", 5) + R30(zx + 45, zy - 76 - (y || 0), 18, 30, 2, "#FFE3EF") + "</g>" : "")); }
    // the other one of the talk; u: what happened (0 nothing yet, 1 right, 2 wrong)
    function th(u) {
      var k = it.id, h = k === "bus" ? '<path d="M262 286 V196"' + s19("#5B6B86", 8) + "/>" + R30(236, 176, 52, 36, 8, "#2F6FD6", "#143F86", 5) + tt9("BUS", 262, 201, 20, "#fff", 800) + '<g id="bs">' + gAt(446, 316, 1, bus63()) + "</g>" : k === "hat" ? vid63(fr59("Mia", { f: u === 2 ? "o" : u === 1 ? "laugh" : "", up: u === 1 })) : k === "soup" ? '<g id="ck">' + gAt(u === 1 ? 526 : 506, 312, 1, cok62({ f: u === 1 ? "happy" : "" })) + '<g id="po">' + gAt(400, 266, 1, pot63(0)) + "</g></g>" + (u === 1 ? gAt(400, 266, 1, pot63(1)) : "") + R30(340, 266, 124, 12, 4, "#C98F5A", "#5A3410", 5) + '<path d="M352 278 V312 M452 278 V312"' + s19("#5A3410", 9) + "/>" : gAt(372, 296, 0.62, rok63({ of: 0, win: "?" })) + '<g id="fd">' + frs63(u === 1 ? { up: 1, f: "laugh" } : { f: "o" }) + "</g>" + (u ? "" : '<g pointer-events="none">' + gAt(100, 330, 1.27, '<path d="M-86 0 q-26 -40 14 -52 q10 -34 48 -22 q30 -28 58 4 q46 0 38 38 q26 22 6 32Z" fill="#4FAE5B"' + s19("#1F6B33", 5) + "/>") + "</g>"); in28("th", h);
    }
    function item() {
      it = R4[r]; miss = false; zy = r ? 312 : 286; O = it.side ? [it.f[1], it.f[0]] : [it.f[0], it.f[1]]; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); ["jb", "bb", "p0", "p1", "se", "fx", "th"].forEach(function (k) { in28(k, ""); });
      var n = 0; run37(T(1300), function (v) { in28("bg", gAt(-600 * es39(v), 0, 1, twn63(r ? r - 1 : 3)) + gAt(600 - 600 * es39(v), 0, 1, twn63(r, r === 0))); zx = mix47(-50, 130, v); zu({}, 8 * Math.abs(Math.sin(v * 22))); var k = Math.floor(v * 7); if (k > n) { n = k; SFX.stm59(); } }, function () { in28("bg", twn63(r, r === 0)); ask(); });
    }
    function bub() { in28("bb", it.id === "hat" ? cue61("Is your hat blue?", 462, 62, 470, 124, 24) : it.id === "here" ? cue61("Where are you?", 474, 186, 480, 222, 24) : ""); }
    function ask() {
      S.over = false; zx = 130; th(0); zu({ f: it.ans === "ask" ? "o" : "" }); if (it.id === "here") $("zu").parentNode.insertBefore($("zu"), $("th")); in28("fx", ""); in28("se", ""); in28("jb", job63(it.job, it.id === "here" ? 150 : 130, 60, 24)); bub(); if (it.ans === "tell") SFX.up63();
      [0, 1].forEach(function (i) { in28("p" + i, wrd63(O[i]) + hitAt(0, 0, 172, 82)); pos40("p" + i, it.id === "hat" ? [118, 296][i] : WX63[i], WY63, 1); }); S.busy = false; say("q4_" + it.id);
    }
    [0, 1].forEach(function (i) { ends37("p", i, function () { if (can28(my, S)) pick(i); }); });
    function px(i) { return it.id === "hat" ? [118, 296][i] : WX63[i]; }
    function pick(i) {
      S.busy = true; hush(); note(""); var ok = O[i] === it.f[0], t = O[i] + " " + it.rs[ok ? 0 : 1], k = t.slice(-1) === "?" ? "ask" : "tell"; SFX.pop39(); in28("p" + (1 - i), ""); in28("jb", ""); in28("p" + i, wrd63(O[i], k)); if (it.id !== "here") in28("bb", ""); zu({ ask: k === "ask" });
      if (ok) { S.over = true; mark(!miss, rcq55(it, "zt-")); } else miss = true; var W = t.split(" "), n = 1;
      run37(T(360), function (v) { pos40("p" + i, mix47(px(i), 210, v), mix47(WY63, 70, v), 1 - 0.2 * v); }, function () { in28("p" + i, ""); (function add() { if (my !== run) return; in28("se", say63(W.slice(0, n).join(" "), k, 300, 66, 480)); SFX.clk61(); if (n++ < W.length) return later(add, T(150)); k === "ask" ? SFX.up63() : SFX.bmp63(); in28("se", say63(t, k, 300, 66, 480, 1)); if (ok) { ok31("<b>" + it.vt + "</b>"); say("a4_" + it.id, yes); } else say("w4_" + it.id, no); })(); });
    }
    function yes() {
      var K = it.id, end = function () { fst63(12 + r, 300, 150, function () { confetti(12); later(leave, T(200)); }); }; in28("bb", ""); zu({}); th(1);
      if (K === "bus") { in28("fx", cue61("Yes! Come in!", 470, 128, 548, 194, 26)); say("drv", function () { in28("fx", ""); end(); }); }
      else if (K === "hat") { SFX.chime(); in28("fx", cue61("Thank you!", 330, 164, 436, 218, 26)); say("mia", function () { in28("fx", ""); end(); }); }
      else if (K === "soup") { SFX.clang(); SFX.pff57(); in28("fx", cue61("Yes! Very hot!", 470, 132, 514, 188, 26)); say("cok", function () { in28("fx", ""); end(); }); }
      else { in28("fx", cue61("We see you!", 470, 170, 480, 214, 26)); say("fr", function () { in28("fx", ""); end(); }); }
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
      in28("fx", cue61("We do not know!", 456, 170, 480, 214, 26)); say("fr0", function () { in28("fx", ""); SFX.whoosh(); run37(T(1700), function (v) { in28("fd", [["Mia", 420], ["Mo", 480], ["Ben", 546]].map(function (f, i) { return '<g transform="translate(' + (f[1] + 34 * Math.sin(v * 12 + i * 2)).toFixed(1) + " " + (312 - 6 * Math.abs(Math.sin(v * 30 + i))).toFixed(1) + ") scale(" + (Math.sin(v * 9 + i) > 0 ? 0.95 : -0.95) + ' .95)">' + fr59(f[0], { f: "o" }) + "</g>"; }).join("") + tt9("?", 440, 190, 44, "#8E2415", 800) + tt9("?", 540, 186, 44, "#8E2415", 800)); }, ex); });
    }
    function last() { var m = run; in28("st", bar63g(16)); in28("bg", prk63({})); in28("bb", ""); in28("jb", ""); in28("fx", ""); in28("th", gAt(300, 304, 1.12, rok63({ of: 0, win: "?", lamp: 1 }))); in28("zu", ""); confetti(40); SFX.fanfare(); run37(T(1500), function (v) { var e = es39(v); in28("zu", gAt(mix47(-60, 190, e), 312 - 8 * Math.abs(Math.sin(v * 24)), 0.95, zuz63({ up: 1 }) + gAt(0, -73, 0.9, rht63())) + gAt(mix47(660, 410, e), 312, 1, fr59("Mia", { f: "laugh", up: 1 })) + gAt(mix47(-160, 90, e), 312, 0.95, fr59("Mo")) + gAt(mix47(740, 500, e), 312, 0.95, fr59("Bolt"))); }); say("fin4", function () { if (m !== run) return; later(function () { end63g(done); }, T(500)); }); }
    pn31("<b>Tap the first word! Zuzu says the sentence!</b>", "点一下句子的第一个词，Zuzu 就会把整句说出来！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: [px(0), px(1)], Y: [WY63, WY63], O: O, w: it.f[0], r: r, over: S.over, id: it.id, n: "q4_" + it.id, M: [300, 70] }; };
    it = R4[r]; item();
  }
  function open4g63(cb) {
    world('<g id="bg"></g>' + lay59(["st"]) + '<g id="zu"></g>' + lay59(["fx", "hd"])); in28("st", bar63g(12));
    run37(T(2600), function (v) { in28("bg", gAt(-300 * v, 0, 1, twn63(3) + gAt(600, 0, 1, twn63(1)))); in28("zu", gAt(mix47(-50, 200, v), 312 - 8 * Math.abs(Math.sin(v * 30)), 1.05, zuz63({}) + gAt(0, -73, 0.9, rht63()))); });
    opn60("i4", 3, [[2700, function () { in28("fx", gAt(300, 110, 1, R30(-80, -34, 160, 68, 12, "#FFF3B0", "#E08A00", 5))); }], [3700, function () { hnd60(306, 120); }]], cb);
  }
