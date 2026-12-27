  /* ================= game 1: Good Night, Farm! In the wild barn everything makes noise like a mad band. The sentence names two things; only stopping the reason brings silence ================= */
  var PL62 = { music: [64, 262, 104, 118, 64, 190], dog: [184, 272, 116, 104, 196, 190], window: [84, 118, 124, 112, 84, 194], lamp: [226, 98, 96, 112, 226, 158], tap: [548, 214, 96, 96, 516, 176], frog: [452, 272, 92, 104, 440, 218], fan: [532, 114, 102, 100, 532, 182], bells: [398, 88, 146, 92, 398, 140] };
  var OD62 = ["music", "window", "tap", "fan"];
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g62(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, O = [], ld = 0.3, B = { m: 0, w: 0 }, lp, bt = -1;
    world('<g id="bg"></g>' + lay59(["zz", "wa", "la", "be", "fa", "ta", "ro", "mu", "do", "fr", "fx"]) + '<g id="p0" class="tapc"></g><g id="p1" class="tapc"></g>' + lay59(["se", "tx"]));
    function on(k) { return OD62.indexOf(k) >= r && !(S.off === k); }
    // everything that stands still or sleeps; what moves is drawn by the loop
    function room() {
      in28("bg", ins62({ dark: r > 1 }) + (r > 2 ? "" : "")); in28("wa", gAt(84, 118, 1, wdw62(on("window")))); in28("ro", back()); in28("mu", gAt(64, 306, 1, mbx62(on("music"))) + (on("music") ? nte62([[28, 190], [104, 206]]) : "")); dog(); frg(); in28("ta", gAt(548, 218, 1, tap62(on("tap")) + "") + gAt(548, 314, 1, bkt62("#4C9BE8", 1))); fan(0); bel(0, 0); lam(0);
      in28("zz", ""); in28("fx", zz());
    }
    function zz() { return (on("music") ? "" : zzw62(150, 258, 0.8)) + (r > 1 ? zzw62(352, 216, 0.62) : "") + (on("tap") ? "" : zzw62(478, 220, 0.75)) + (r > 3 ? zzw62(300, 200, 0.62) : ""); }
    function back() { return gAt(262, 274, 0.66, goat62({ f: r > 3 ? "sleep" : "o" })) + gAt(352, 274, 0.72, pig62({ f: r > 1 ? "sleep" : "o" })); }
    function dog(c) { in28("do", on("music") ? gAt(184, 312, 0.98, '<g class="' + (c ? "" : "jig57") + '">' + dog62({ face: "o" }) + "</g>" + (c ? '<g transform="rotate(8 40 -74)">' + gAt(32, -76, 0.8, cap62()) + "</g>" : "")) : gAt(184, 312, 0.98, dgs62())); }
    function frg(h) { in28("fr", gAt(452, 314, 0.86, on("tap") ? '<g class="jig57">' + frg62(0, 1) + "</g>" + (h || "") : frg62(1)) + (on("tap") && !h ? nte62([[408, 240], [500, 246]]) : "")); }
    function fan(a) { in28("fa", '<path d="M532 114 V44"' + s19("#33425E", 7) + "/>" + gAt(532, 114, 1, fan62(a))); }
    function bel(a, s) { in28("be", '<path d="M338 48 H458"' + s19("#5A3410", 8) + "/>" + [356, 398, 440].map(function (x, i) { return gAt(x, 50, 0.95, bel62(a * Math.cos(i * 1.4), s)); }).join("")); }
    function lam(a) { in28("la", '<g transform="translate(226 44) rotate(' + a.toFixed(1) + ')">' + gAt(0, 0, 0.98, lnt62(1)) + "</g>"); }
    // the mad band: a soft beat; louder when the voice is quiet
    lp = lop55(function (g, h) {
      if (S.hold) return; var b = Math.floor(g / 430), v = ld; if (on("window")) { lam((S.wild || 24) * Math.sin(g / 260)); } if (on("fan")) { fan(g * 0.7); bel(17 * Math.sin(g / 130), S.sock); }
      if (on("tap")) { var d = (g % 900) / 900; in28("tx", '<path d="M548 ' + (214 + 52 * d * d).toFixed(0) + ' q-9 14 0 17 q9 -3 0 -17Z" fill="#6FC3F7"' + s19("#1E5F9A", 3) + "/>"); } else in28("tx", "");
      if (b === bt) return; bt = b; if (window.__quiet || g - (S.t0 || 0) > 15000) return; var z = b % 8; if (on("music")) { SFX.mbx62(z, 0.16 * v); if (z % 2 === 0) SFX.yip62(0.14 * v); } if (on("window") && z % 4 === 1) { bz(1500, 0, 0.05, "triangle", 0.1 * v); bz(1250, 0.1, 0.06, "triangle", 0.1 * v); } if (on("tap") && z % 4 === 3) { bz(190, 0, 0.09, "square", 0.09 * v); bz(230, 0.1, 0.12, "square", 0.09 * v); } if (on("fan") && z % 2) bz(1318 + 260 * (z % 3), 0, 0.3, "sine", 0.1 * v);
      if (!on("fan") && z % 4 === 0) SFX.cri62();
    });
    function lab(k) { var q = PL62[k]; return '<g class="wve59">' + sgw59(k, q[4], q[5], { fs: 22 }) + "</g>"; }
    function item() { it = R1[r]; miss = false; S.off = 0; O = r % 2 ? [it.re, it.rs] : [it.rs, it.re]; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); ask(); }
    function ask() { S.over = false; S.hold = 0; S.wild = 0; S.sock = 0; S.t0 = 1e9; room(); O.forEach(function (k, i) { var q = PL62[k]; in28("p" + i, lab(k) + hitAt(q[0], q[1], q[2], q[3])); }); in28("se", gcd61(it.vt, 300, 27, 32, { plain: 1 })); S.busy = false; ld = 0.3; say("q1_" + it.id, function () { ld = 1; }); }
    [0, 1].forEach(function (i) { ends37("p", i, function () { if (!can28(my, S)) return; S.busy = true; hush(); ld = 0.6; in28("p0", ""); in28("p1", ""); note(""); O[i] === it.rs ? right() : wrong(); }); });
    function right() {
      S.over = true; mark(!miss, rcq55(it, "gn-")); ok31("<b>" + it.vt + "</b>"); in28("se", gcd61(it.vt, 300, 27, 32, { pop: 1 })); var w = wait60(2, function () { r++; r < R1.length ? item() : last(); }), k = it.rs; ld = 0.25;
      var stop = function () { S.off = k; room(); confetti(12); later(function () { SFX.yawn34 ? SFX.yawn34() : 0; }, T(350)); later(SFX.snr59 ? function () { SFX.snr59(0.25); } : function () { }, T(1100)); };
      if (k === "music") { SFX.clk61(); stop(); } else if (k === "window") { SFX.slm61(); S.off = k; run37(T(700), function (v) { lam(24 * (1 - v) * Math.sin(v * 12)); }, stop); in28("wa", gAt(84, 118, 1, wdw62(0))); }
      else if (k === "tap") { SFX.squeak && SFX.squeak(); stop(); } else { SFX.clk61(); S.off = k; run37(T(900), function (v) { fan(500 * v * (2 - v)); bel(17 * (1 - v) * Math.sin(v * 16), 0); }, stop); }
      later(w, T(2100)); say("q1_" + it.id, function () { later(w, T(300)); });
    }
    // the child quiets the wrong thing: the reason goes on, and it gets even louder
    function wrong() {
      miss = true; var tell = function () { ld = 0.2; later(function () { say(wrong33("e1_" + it.id), ask); }, T(400)); }, k = it.re, H;
      if (k === "dog") { SFX.pop39(); dog(1); later(function () { SFX.hwl55(); in28("fx", zz() + gAt(262, 190, 1, '<g class="jig57">' + tt9("AWOOO!", 30, 0, 34, "#fff", 800) + "</g>")); run37(T(1500), function (v) { $("do").setAttribute("transform", "translate(0 " + (-12 * Math.abs(Math.sin(v * 19))).toFixed(1) + ")"); }, function () { $("do").removeAttribute("transform"); tell(); }); }, T(600)); return; }
      if (k === "lamp") { S.hold = 1; SFX.clk61(); lam(0); in28("fx", zz() + gAt(226, 140, 1, hnp57())); later(function () { S.hold = 0; in28("fx", zz() + wnd62(210, 170, 0.8)); SFX.whoosh(); SFX.wnd50 && SFX.wnd50(); S.hold = 1; run37(T(1700), function (v) { lam(76 * Math.sin(v * 22)); }, function () { S.hold = 0; S.wild = 40; in28("fx", zz()); tell(); }); }, T(700)); return; }
      if (k === "frog") { H = '<g id="hb">' + '<g transform="translate(0 -100) rotate(180)">' + gAt(0, 0, 1.75, bkt62("#F08A3C", 1)) + "</g></g>"; SFX.pop39(); frg(H); later(function () { SFX.frg58 && SFX.frg58(); later(function () { SFX.frg58 && SFX.frg58(); }, T(500)); run37(T(1500), function (v) { if ($("hb")) $("hb").setAttribute("transform", "translate(0 " + (-52 * Math.abs(Math.sin(v * 16))).toFixed(1) + ") rotate(" + (9 * Math.sin(v * 30)).toFixed(1) + ")"); }, function () { SFX.boing(); run37(T(500), function (v) { if ($("hb")) $("hb").setAttribute("transform", "translate(" + (90 * v).toFixed(1) + " " + (-330 * v).toFixed(1) + ") rotate(" + 200 * v + ")"); }, function () { frg(); tell(); }); }); }, T(400)); return; }
      S.sock = 1; SFX.pop39(); later(function () { SFX.whoosh(); S.sock = 0; var P = [[356, 236, 258], [398, 294, 204], [440, 386, 218]]; in28("fx", zz() + P.map(function (p, i) { return '<g id="sk' + i + '">' + gAt(0, -42, 1, '<path d="M-23 22 H23 V54 Q23 62 12 62 H-12 Q-23 62 -23 54Z" fill="#FF7AB8"' + s19("#A81F62", 4) + '/><path d="M-22 34 H22"' + s19("#fff", 6) + "/>") + "</g>"; }).join("")); [0, 0.12, 0.24].forEach(function (t) { later(function () { SFX.bel57(0.2); }, T(t * 1000)); }); run37(T(1500), function (v) { P.forEach(function (p, i) { pos40("sk" + i, mix47(p[0], p[1], v), mix47(100, p[2], v) - 60 * Math.sin(v * 3.14), 0.9, 360 * v); }); }, tell); }, T(700));
    }
    function last() {
      if (lp) lp.on = 0; world(fbg62({ t: "night" }) + gAt(452, 300, 0.94, barn62({ night: 1 })) + gAt(110, 304, 0.9, cow62({ sleep: 1, chk: 1 })) + gAt(238, 312, 0.72, pig62({ f: "sleep" })) + gAt(320, 312, 0.72, goat62({ f: "sleep" })) + gAt(196, 328, 0.72, dgs62()) + gAt(420, 326, 0.66, shp62({ sleep: 1 })) + gAt(520, 324, 0.66, dck62({ sleep: 1 })) + zzw62(150, 176, 0.9) + zzw62(270, 230, 0.7) + zzw62(350, 214, 0.7)); [0, 900, 1800, 2700].forEach(function (t) { later(SFX.cri62, T(t)); }); say("fin1", function () { later(done, T(700)); });
    }
    pn31("<b>What a noise! Find the reason, and stop it!</b>", "好吵啊！找出原因，点一下，让它停下来！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); ld = 0.3; say("q1_" + it.id, function () { ld = 1; }); });
    window.__a = function () { return { can: can28(my, S), X: O.map(function (k) { return PL62[k][0]; }), Y: O.map(function (k) { return PL62[k][1]; }), O: O, w: it.rs, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item();
  }
  function open1g62(cb) {
    world(ins62({}) + gAt(84, 118, 1, wdw62(1)) + '<path d="M532 114 V44"' + s19("#33425E", 7) + "/>" + '<g id="of"></g><g id="ol"></g><g id="ob"></g>' + gAt(262, 274, 0.66, goat62({ f: "o" })) + gAt(352, 274, 0.72, pig62({ f: "o" })) + gAt(64, 306, 1, mbx62(1)) + nte62([[28, 190], [104, 206]]) + gAt(184, 312, 0.98, '<g class="jig57">' + dog62({ face: "o" }) + "</g>") + gAt(452, 314, 0.86, '<g class="jig57">' + frg62(0, 1) + "</g>") + gAt(548, 218, 1, tap62(1)) + gAt(548, 314, 1, bkt62("#4C9BE8", 1)) + lay59(["fx", "hd"]));
    lop55(function (g) { in28("of", gAt(532, 114, 1, fan62(g * 0.7))); in28("ol", '<g transform="translate(226 44) rotate(' + (24 * Math.sin(g / 260)).toFixed(1) + ')">' + gAt(0, 0, 0.98, lnt62(1)) + "</g>"); in28("ob", '<path d="M338 48 H458"' + s19("#5A3410", 8) + "/>" + [356, 398, 440].map(function (x, i) { return gAt(x, 50, 0.95, bel62(17 * Math.sin(g / 130 + i), 0)); }).join("")); });
    [0, 1, 2, 3, 4, 5].forEach(function (i) { later(function () { if (window.__o) { SFX.mbx62(i, 0.05); i % 2 || SFX.yip62(0.04); } }, T(i * 430)); });
    opn60("i1", 0, [], cb);
  }
