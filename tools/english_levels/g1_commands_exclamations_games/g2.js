  /* ================= game 2: Loud or Soft? Bolt speaks into the megaphone. The child pulls the sound wave out: short is soft, long is loud. The end mark grows with the wave, and the wave really moves things ================= */
  var MX64 = 118, MY64 = 292, MB64 = 262;
  function bmg64(o) { return gAt(38, 328, 0.92, fr59("Bolt", {}).replace(/<rect class="tmouth"[^>]*>/, "")) + gAt(84, 262, 0.94, meg61().replace('<path d="M-10 6 V24 H2 V4" fill="none"' + s19("#8A4B0C", 5) + "/>", "")) + '<path d="M58 292 Q74 296 80 274"' + s19("#1E2A4A", 13) + ' fill="none"/><path d="M58 292 Q74 296 80 274"' + s19("#4AA9A7", 8) + ' fill="none"/><circle cx="81" cy="272" r="7" fill="#4AA9A7"' + s19("#1E2A4A", 2.6) + "/>"; }
  // the strip: a short blue field (soft), a long red field (loud)
  function pad64s(q) { return R30(124, 256, 130, 70, 16, q === 0 ? "#BFE0FF" : "#E4F1FF", "#2F6FD6", 5) + tt9("soft", 189, 298, 23, "#163E86", 800) + R30(262, 256, 332, 70, 16, q === 1 ? "#FFC2CB" : "#FFE9EC", "#E5324E", 5) + tt9("LOUD", 428, 304, 40, "#8E1230", 800); }
  function pwv64(x) { var i, s = "", n = Math.floor((x - 104) / 21); for (i = 0; i < n; i++) { var u = i * 21 + 114, h = 13 + (u - 104) * 0.13; s += wv64(u, 291, h, u < 258 ? "#2F6FD6" : "#E5324E", "#fff"); } return s + '<circle cx="' + x + '" cy="291" r="21" fill="#FFC93C"' + s19("#8A5A08", 5) + '/><path d="M' + (x - 8) + " 284 l-5 7 l5 7 M" + (x + 8) + ' 284 l5 7 l-5 7" fill="none"' + s19("#8A5A08", 5) + "/>"; }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g64(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, hold = 0, hx = 0, px = MX64, M0 = 0;
    world(lay59(["bg", "sc", "fr"]) + '<g id="p0" class="tapc"></g><g id="p1" class="tapc"></g>' + '<g id="hw" class="tapc" style="touch-action:none;cursor:pointer"></g>' + lay59(["bo", "wv", "se", "fx", "st", "sf"])); in28("st", bar64(4 + r));
    var rm = function () { return it.id === "door" || it.id === "song"; };
    function item() { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); ["sc", "fr", "wv", "se", "fx"].forEach(function (k) { in28(k, ""); }); in28("bo", bmg64()); ask(); }
    // u: 0 before, 1 after a right answer
    function scene(u, v) {
      var i = it.id; v = v || 0;
      if (rm()) { in28("bg", rom64() + cur64(150, 114, 1) + cur64(242, 114, -1) + gAt(306, 122, 1, lam64())); }
      if (i === "door") in28("sc", gAt(410, 252, 0.84, baby28("sleep")) + zzz64(384, 170, 0.8) + gAt(544, 252, 1, dor64(u ? Math.min(1, v) : 0)) + gAt(290, 256, 0.78, fr59("Mia", {})) + gAt(338, 258, 0.6, hat64(40)) + (u && v >= 1 ? "" : nte62([[504, 116], [586, 110]])));
      if (i === "song") in28("sc", gAt(480, 252, 0.95, baby28(u && v > 0.4 ? "sleep" : "cry")) + (u && v > 0.4 ? zzz64(450, 150, 0.9) : "") + gAt(330, 256, 0.84, fr59("Mia", { f: u ? "o" : "" })) + (u ? nte62([[370, 150], [410, 130], [366, 190]]) : ""));
      if (i === "fish") { in28("bg", lak64() + gAt(420, 210 + (u ? 0 : 0), 0.62, whl64({ o: !u })) + '<path d="M290 222 q20 -9 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none"' + s19("#2F7FBF", 5) + '/><path d="M288 222 q20 -9 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V262 H288Z" fill="#57B4E3"/>'); boat(u ? mix47(262, 520, es39(v)) : 262, u ? 248 - 14 * Math.sin(Math.min(1, v) * 3.14) + (v >= 1 ? 4 : 0) : 250, u); in28("fr", ""); }
      if (i === "stop") { in28("bg", R30(0, 200, 600, 130, 0, "#C8CFDA") + gAt(0, -76, 1, str64(118 * 2 + 30).replace(/height="330"/, 'height="330"') + hol64(420, 284, 150) + pil64(384, 284, "#FFD0DE", -8) + pil64(430, 288, "#CFE6FF", 6) + pil64(462, 284, "#FFF0B0", -4) + hol64(420, 284, 150, "#C8CFDA"))); if (!u) mo(262, { run: 1 }); }
    }
    function boat(x, y, u) { in28("sc", gAt(x, y, 0.86, boa64(gAt(-38, -18, 0.78, fr59("Mia", { f: u ? "o" : "", up: !!u })) + gAt(4, -18, 0.78, fr59("Kim", { f: u ? "o" : "", up: !!u })) + gAt(44, -18, 0.78, fr59("Ben", { f: u ? "o" : "", up: !!u })))) + lak64f()); }
    function mo(x, o, y, a) { in28("sc", '<g transform="translate(' + x.toFixed(1) + " " + ((y === undefined ? 288 : y) - 76).toFixed(1) + ") rotate(" + (a || 0) + ') scale(.86)">' + mo28(o || {}) + "</g>"); }
    function gmark(q) { var W = it.W, n = W.length - 1, x = bx64(W, n, 300), fs = ft64(W); in28("fx", q < 0 ? "" : q === 0 ? '<circle cx="' + x + '" cy="' + (60 + fs * 0.3) + '" r="6" fill="#0E5A30"/>' : gAt(x, 60 + 12 * q, 0.2 + 0.46 * q, ex64(1, "#E5324E"))); }
    function sent(o) { in28("se", snt64(it.W, 300, 60, o)); }
    function ask() { S.over = false; hold = 0; px = MX64; in28("fx", ""); in28("wv", ""); in28("bo", bmg64()); in28("fr", ""); scene(0); sent({ hide: it.W.length - 1 }); [0, 1].forEach(function (i) { in28("p" + i, i ? hitAt(428, 289, 332, 78) : hitAt(189, 289, 130, 78)); }); strip(); S.busy = false; if (it.id === "door") { SFX.dom62(); later(SFX.dom62, T(500)); } else if (it.id === "song") SFX.cry61 && SFX.cry61(); else if (it.id === "fish") SFX.spl50(); else SFX.stm59(); say("q2_" + it.id); }
    function strip(q) { in28("p0", (q === undefined ? pad64s(-1) : pad64s(q)) + hitAt(189, 289, 130, 78)); in28("p1", hitAt(428, 289, 332, 78)); in28("hw", pwv64(px) + hitAt(px, 289, 78, 78)); }
    function off() { ["p0", "p1", "hw"].forEach(function (k) { in28(k, ""); }); }
    [0, 1].forEach(function (i) { ends37("p", i, function () { if (can28(my, S) && !hold) auto(i); }); });
    drag60("hw", function (x) { if (!can28(my, S) || hold) return false; hold = 1; hx = px - x; M0 = x; SFX.rub55(); return true; }, function (x) { if (!hold || S.busy) return; px = Math.max(MX64, Math.min(566, x + hx)); var q = px < 140 ? -1 : px < 258 ? 0 : 1; strip(q); gmark(q < 1 ? q : (px - 200) / 366); }, function (x, y, c) { if (!hold) return; hold = 0; if (S.busy) return; if (c || px < 140) { px = MX64; strip(); return gmark(-1); } pick(px < 258 ? 0 : 1); });
    function auto(i) { S.busy = true; hush(); SFX.rub55(); var x0 = px, x1 = i ? 540 : 214; run37(T(420), function (v) { px = mix47(x0, x1, v); strip(px < 258 ? 0 : 1); gmark(px < 258 ? 0 : (px - 200) / 366); }, function () { pick(i); }); }
    function pick(i) {
      S.busy = true; hush(); note(""); var m = i ? "!" : ".", ok = m === it.ra, W = it.W.slice(0, -1).concat([m]); in28("fx", ""); off(); in28("se", snt64(W, 300, 60, { k: i ? "exc" : "cmd", pop: 1 }));
      if (ok) { S.over = true; mark(!miss, rcq55(it, "ls-")); ok31("<b>" + it.vt + "</b>"); } else miss = true; wave(i, ok); say((ok ? "a2_" : "w2_") + it.id, function () { }); i ? SFX.zap20() : SFX.pop39();
    }
    // the wave goes out of the megaphone: soft and small, or loud and big
    function wave(i, ok) {
      if (i) { SFX.roar64(); later(function () { if ($("bo")) in28("bo", '<g class="shk64">' + bmg64() + "</g>"); }, 10); }
      var stop = !i && !ok ? 240 : 610; run37(T(i ? 900 : 1300), function (v) { var X = mix47(110, stop, v), s = "", k; for (k = 0; k < (i ? 5 : 3); k++) { var x = X - k * (i ? 30 : 18); if (x > 108 && x < 600) s += wv64(x, i ? 200 : 236, i ? 60 + (x - 100) * 0.22 : 24, i ? "#E5324E" : "#2F6FD6"); } in28("wv", s); if (ok && i && it.id === "stop" && v > 0.4) mo(262 + 60 * Math.min(1, (v - 0.4) * 2), { still: 1, face: "o" }); }, function () { in28("wv", ""); in28("bo", bmg64()); ok ? good() : i ? blown() : dropped(); });
    }
    function end2() { fst64(4 + r, 300, 170, function () { confetti(12); later(function () { r++; r < R2.length ? item() : last(); }, T(500)); }); }
    function good() {
      var i = it.id;
      if (i === "door") run37(T(1000), function (v) { scene(1, v); }, function () { SFX.clk61(); later(end2, T(1100)); });
      else if (i === "song") { [523, 659, 587, 494, 523, 440, 392].forEach(function (f, k) { bz(f, k * 0.36, 0.34, "triangle", 0.16); }); run37(T(3000), function (v) { if (!S.f || (v > 0.4) !== S.g) { S.f = 1; S.g = v > 0.4; scene(1, v); } }, end2); }
      else if (i === "fish") { SFX.spl50(); run37(T(1500), function (v) { scene(1, v); }, function () { SFX.cheer(); later(end2, T(700)); }); }
      else { SFX.brake(); in28("fr", ""); run37(T(900), function (v) { mo(322 + 8 * Math.sin(v * 3.14), { still: 1, face: "o" }, 288, 7 * Math.sin(v * 9.4)); }, function () { mo(322, { still: 1 }); SFX.chime(); later(end2, T(700)); }); }
    }
    // much too loud: curtains, hats and friends fly up and hang on the lamp
    function blown() {
      var i = it.id, L = (sent({ hide: it.W.length - 1 }), i) === "door" ? [["Mia", 290, 0.78], ["hat", 338, 1]] : [["Mia", 330, 0.84]]; SFX.whoosh(); S.g = undefined;
      in28("bg", rom64({ f: "o" }) + gAt(306, 122, 1, lam64())); var base = (i === "door" ? gAt(410, 252, 0.84, baby28("cry")) + gAt(544, 252, 1, dor64(0)) : gAt(480, 252, 0.95, baby28("cry"))), P = i === "door" ? { Mia: [262, 214], hat: [306, 116], c0: [330, 132] } : { Mia: [272, 218], c0: [340, 128] };
      run37(T(900), function (v) { var e = es39(v), s = base; L.forEach(function (q) { var p = P[q[0]]; s += '<g transform="translate(' + mix47(q[1], p[0], e).toFixed(1) + " " + (mix47(256, p[1], e) - 30 * Math.sin(v * 3.14)).toFixed(1) + ") rotate(" + ((q[0] === "hat" ? 380 : 14) * e).toFixed(0) + ') scale(' + q[2] * (q[0] === "hat" ? 0.6 : 1) + ')">' + (q[0] === "hat" ? hat64(40) : fr59("Mia", { up: 1, f: "o" })) + "</g>"; }); s += '<g transform="translate(' + mix47(150, P.c0[0], e).toFixed(1) + " " + (mix47(114, P.c0[1], e) - 40 * Math.sin(v * 3.14)).toFixed(1) + ") rotate(" + (-300 * v + 300 * v * v).toFixed(0) + ')">' + cur64(0, 0, 1) + "</g>" + cur64(242, 114 + 150 * v, -1); in28("sc", s); }, function () {
        SFX.cry61 && SFX.cry61(); S.lamp = $("sc").innerHTML; var h = S.lamp; run37(T(1500), function (v) { $("sc") && $("sc").setAttribute("transform", "translate(" + (3 * Math.sin(v * 50)).toFixed(1) + " 0)"); }, function () { $("sc").setAttribute("transform", "translate(0 0)"); in28("fx", tt9("WAAAH!", i === "door" ? 440 : 500, i === "door" ? 140 : 132, 38, "#8E2415", 800)); say(wrong33("e2_" + i), ask); }); });
    }
    // too soft: the words drop down in front of the feet, and nobody hears
    function dropped() {
      var W = it.W.slice(0, -1), i = it.id; run37(T(900), function (v) { in28("wv", W.map(function (w, k) { return '<g transform="translate(' + (mix47(150, 132 + k * 78, v)).toFixed(1) + " " + (mix47(236, 306 - (k % 2) * 14, v * v)).toFixed(1) + ") rotate(" + ((k % 2 ? 16 : -14) * v) + ')">' + pl64(w, "plain", { fs: 25 }) + "</g>"; }).join("")); }, function () {
        SFX.plop34(); sent({ hide: it.W.length - 1 });
        if (i === "stop") { var n = 0; return run37(T(1000), function (v) { mo(mix47(262, 372, v), { run: 1 }); var k = Math.floor(v * 5); if (k > n) { n = k; SFX.stm59(); } }, function () { SFX.fall47(); run37(T(700), function (v) { mo(mix47(372, 420, v), { still: 1, face: "o" }, 288 - 40 * Math.sin(v * 3.14) + 26 * v, 70 * v); }, function () {
          SFX.pff57(); in28("sc", gAt(420, 230, 0.86, '<svg x="-60" y="-130" width="120" height="104" viewBox="-60 -130 120 104">' + fr59("Mo", {}) + "</svg>")); in28("fr", gAt(0, -76, 1, hol64(420, 284, 150, "#C8CFDA"))); run37(T(1500), function (v) { in28("fx", [0, 1, 2, 3, 4, 5, 6].map(function (k) { return '<path transform="translate(' + (350 + k * 24 + 12 * Math.sin(v * 9 + k)).toFixed(1) + " " + (190 - 80 * Math.sin(v * 2.6) - (k % 3) * 18).toFixed(1) + ') rotate(' + (v * 200 + k * 50).toFixed(0) + ')" d="M-12 0 Q0 -10 14 0 Q0 8 -12 0Z" fill="#fff"' + s19("#8C96A8", 3) + "/>"; }).join("")); }, function () { in28("fx", ""); say(wrong33("e2_" + i), ask); }); }); }); }
        // the fish says hello, and everybody is wet
        SFX.wat48 && SFX.wat48(); SFX.spl50(); run37(T(1600), function (v) { boat(262 + 8 * Math.sin(v * 20), 250 - 9 * Math.abs(Math.sin(v * 12)), 0); in28("fx", [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return '<path transform="translate(' + mix47(330, 200 + k * 20, Math.min(1, v * 1.4)).toFixed(1) + " " + (200 - 80 * Math.sin(Math.min(1, v * 1.4) * 3.14) + 20 * v).toFixed(1) + ') scale(1.2)" d="M0 -11 q-9 13 0 16 q9 -3 0 -16Z" fill="#8FDCFF"' + s19("#1E5F9A", 3) + "/>"; }).join("")); }, function () { in28("fx", ""); say(wrong33("e2_" + i), ask); });
      });
    }
    function last() { S.busy = true; world(str64(500) + lay59(["co", "st"])); in28("st", bar64(8)); confetti(40); SFX.fanfare(); run37(T(3800), function (v) { in28("co", par64(330, 318, v * 2.4, 4)); }); say("fin2", function () { later(done, T(500)); }); }
    pn31("<b>Pull the yellow ball: soft or loud?</b>", "把黄色小球往外拉：拉短是小声，拉长是大声！点一下也可以。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: [189, 420], Y: [291, 291], O: [".", "!"], w: it.ra, r: r, over: S.over, id: it.id, n: "q2_" + it.id, M: [MX64, 291] }; };
    it = R2[r]; item();
  }
  function open2g64(cb) {
    world(rom64() + cur64(150, 114, 1) + cur64(242, 114, -1) + gAt(306, 122, 1, lam64()) + gAt(480, 252, 0.95, baby28("")) + '<g id="p0"></g><g id="hw"></g><g id="hd"></g>' + bmg64() + lay59(["st"])); in28("st", bar64(4)); in28("p0", pad64s(-1)); in28("hw", pwv64(MX64));
    function pl(to, q) { run37(T(1100), function (v) { var x = mix47(MX64, to, es39(v)); in28("hw", pwv64(x)); in28("p0", pad64s(q)); in28("hd", gAt(x + 6, 300, 1, hnp57())); }); }
    opn60("i2", 1, [[1700, function () { SFX.pop39(); pl(212, 0); }], [3700, function () { SFX.zoom40(); pl(540, 1); }]], cb);
  }
