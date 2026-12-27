  /* ================= game 3: On the Stage. The lion sings again and again; the child puts the finger down at the right time and holds it: the longer, the more happens ================= */
  var CW60 = [54, 324], TU60 = [67, 71, 74, 76, 74, 71, 72, 69, 71, 74, 79, 78, 76, 74, 76, 78, 79, 74, 71, 67], SP60 = ["#FF9EC4", "#8FD6FA", "#B8F08A", "#FFC46B", "#D3B5FF"];
  function gue60() { var s = "", i; for (i = 1; i < 8; i++) s += '<g id="gu' + i + '"></g>' + gAt(41 + i * 74, 308, 1, set60()); return s; }
  function kept60(n) { return (n > 1 ? [[92, 60, 17], [66, 96, 12], [508, 66, 18], [536, 104, 13], [118, 26, 10], [486, 24, 11]].map(function (q) { return bbl60(q[0], q[1], q[2]); }).join("") : "") + (n > 2 ? gAt(92, 236, 1.1, bou60()) + gAt(508, 236, 1.1, bou60()) : ""); }
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g60(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, t = 0, Z = "", st = 0, go = 0, held = 0, hz = "", hg = 0, tg = 0, tn = 0, lp, eN = 0, au = {}, PH = [1900, 5100, 8300], shk = 0, lastG = 0;
    world(gdn60() + lay59(["bk", "sp", "bm"]) + flo60() + '<g id="ac"></g><g id="cu"></g><g id="cx"></g>' + '<g id="la"></g>' + frm60() + lay59(["kp", "ef"]) + gue60() + lay59(["cr", "se", "ax", "fx"]) + '<g id="dz" class="tapc" style="touch-action:none;cursor:pointer">' + hitAt(300, 165, 600, 330) + "</g>");
    function phase(z) {
      if (Z === z) return; var o = Z; Z = z; if (z === "during") { SFX.crt60(); SFX.lon60(); tg = 0; tn = 0; } else if (z === "after") SFX.apl60(); else if (o) SFX.crt60();
      in28("bk", bak60(z === "during")); in28("la", lms60(z === "during") + (z === "after" ? enb60(0) : "")); in28("ac", z === "before" ? "" : gAt(300, 236, 1.12, sng60(z))); au.k = z === "after"; guests();
      var a = o === "" ? (z === "before" ? 0 : 1) : o === "before" ? 0 : 1, b = z === "before" ? 0 : 1; if (a === b) in28("cu", cur60(b)); else run37(T(420), function (u) { if (Z === z) in28("cu", cur60(mix47(a, b, u))); });
    }
    function guests() { for (var i = 1; i < 8; i++) { in28("gu" + i, SO60.indexOf(i) < (Z === "before" ? 6 : 8) ? stl54("<g>" + hbk60(HB60[i], {}) + "</g>").replace(/^/, "") : ""); if (au.k && $("gu" + i)) in28("gu" + i, hbk60(HB60[i], { up: 1, b: i % 2 })); pos40("gu" + i, 41 + i * 74, au.k ? 308 : 314, 1); } }
    function crew(on) { in28("cr", '<g class="' + (on ? "jig57" : "") + '">' + gAt(CW60[0], CW60[1], 1, crw60(it.id, on, SP60[eN % 5])) + "</g>"); }
    function sent(o) { in28("se", cd60(it.vt, 300, 23, 27, Object.assign({ plain: 1, max: 588 }, o))); }
    function sgn() { in28("ax", sgw59("Hold!", 150, 306, { fs: 24, cls: miss ? "wve59" : "" })); }
    function item() { it = R3[r]; miss = false; S.over = false; eN = 0; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("sp", r > 0 ? spots(5) : ""); in28("kp", kept60(r)); ask(); }
    function spots(n) { return [[150, 118], [452, 124], [196, 176], [406, 182], [300, 96]].slice(0, n).map(function (q, i) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (i % 2 ? 20 : 25) + '" fill="' + SP60[i] + '"' + s19("#fff", 4) + "/>"; }).join(""); }
    function ask() { ["bm", "ef", "fx", "cx"].forEach(function (k) { in28(k, ""); }); t = 0; phase("before"); st = 0; go = 0; crew(0); sgn(); sent(); S.busy = false; say("q3_" + it.id, function () { go = 1; }); }
    // the show runs again and again: before, the song, after
    lp = lop55(function (g) {
      var d = g - lastG, i, y; lastG = g; if (Z === "during" && !S.mute) { tg += d; if (tg >= tn * 250) { i = tn % 20; bz(440 * Math.pow(2, (TU60[i] - 69) / 12), 0, 0.24, "triangle", 0.26); if (i % 4 === 0) bz(440 * Math.pow(2, ([43, 45, 50, 48, 43][i / 4] - 57) / 12), 0, 0.3, "sine", 0.3); tn++; if (tn % 4 === 1 && !held) in28("fx", gAt(360 + (tn % 3) * 34, 118 - (tn % 5) * 7, 1, '<g class="pop28">' + nte57(0, 0, SP60[tn % 5]) + "</g>")); } }
      if (held) { hg += d; grow(); if (hg > 900 && !S.down || hg > 5200) finish(); return; }
      if (S.busy || !go) return; t += d; var z = t < PH[0] ? "before" : t < PH[1] ? "during" : "after"; if (t >= PH[2]) { t = -900; z = "before"; }
      if (z === "before" && t > PH[0] - 1000) { if (!shk) { shk = 1; SFX.boing(); } pos40("cu", 4 * Math.sin(t / 28), 0, 1); } else if (shk) { shk = 0; pos40("cu", 0, 0, 1); } if (z !== Z) { in28("fx", ""); phase(z); }
    });
    function sinceP() { return t - (t < PH[0] ? 0 : t < PH[1] ? PH[0] : PH[1]); }
    drag60("dz", function () { if (!can28(my, S) || held) return false; if (!go) { hush(); go = 1; return true; } if (t >= PH[0] && sinceP() < 350) return true; press(); return true; }, function () {}, function () { S.down = 0; });
    function press() {
      hz = Z; S.busy = true; S.down = 1; hush(); note(""); in28("ax", ""); var ok = hz === it.ans; if (!ok) { miss = true; return wrong(hz); }
      held = 1; hg = 0; eN = 0; S.over = true; mark(!miss, rcq55(it, "st-")); ok31("<b>" + it.vt + "</b>"); sent({ plain: 0, pop: 1 }); in28("fx", ""); crew(1); grow(1);
    }
    // the longer the finger stays down, the more happens; the guests do the wave
    function grow(first) {
      var n = 1 + Math.floor(hg / 380), i, y, w = it.id; for (i = 1; i < 8; i++) { y = Math.max(0, Math.sin(hg / 260 - i * 0.7)); pos40("gu" + i, 41 + i * 74, (au.k ? 308 : 314) - 26 * y, 1); }
      if (n === eN && !first) return; eN = n;
      if (w === "light") { crew(1); in28("bm", '<path d="M104 262 L' + (300 - 44 - n * 3) + " 104 L" + (300 + 48 + n * 3) + ' 212Z" fill="' + SP60[n % 5] + '"/><circle cx="300" cy="162" r="' + (62 + n * 3) + '" fill="' + SP60[n % 5] + '"' + s19("#fff", 4) + "/>"); in28("sp", spots(n)); SFX.lon60(); }
      if (w === "bubbles") { SFX.pop39(); in28("ef", Array.from({ length: Math.min(26, 2 + n * 2) }).map(function (q, i) { return '<g class="flo59" style="animation-delay:-' + (i * 0.37 % 2).toFixed(2) + 's">' + bbl60(130 + (i * 97) % 400, 226 - (i * 53) % 150, 9 + (i * 7) % 15) + "</g>"; }).join("")); }
      if (w === "flowers") { SFX.whoosh(); if (n % 2) in28("cr", gAt(CW60[0], CW60[1], 1, crw60(w, 1))); in28("ef", flr60(Math.min(14, n * 2)) + gAt(110 + (n * 83) % 360, 150, 0.9, '<g class="flo59">' + bou60() + "</g>")); }
      if (w === "drum") { SFX.bom57(); in28("cr", gAt(CW60[0], CW60[1], 1, crw60(w, n % 2))); in28("ef", n % 2 ? star31(20, 214, 10, "#FFD23F", "#8A5A00") + star31(96, 206, 12, "#FFD23F", "#8A5A00") : ""); }
    }
    function finish() {
      held = 0; S.mute = 1; in28("fx", ""); guests(); SFX.cheer(); confetti(14); if (it.id !== "bubbles") in28("ef", it.id === "flowers" ? flr60(9) : ""); if (it.id === "drum") crew(1);
      say("q3_" + it.id, function () { later(function () { S.mute = 0; r++; r < R3.length ? item() : last(); }, T(500)); });
    }
    function wrong(z) {
      var w = it.id, tell = function () { later(function () { say(wrong33("e3_" + it.ans + "_" + z), function () { S.mute = 0; ask(); }); }, T(1300)); }, L = function (h) { in28("ac", gAt(300, 236, 1.12, h)); }; S.mute = 1; crew(1); in28("fx", "");
      if (w === "light") { // the light finds something else
        if (z === "before") { in28("cx", '<path d="M104 262 L252 100 L352 216Z" fill="#FFF27A"/><circle cx="300" cy="158" r="70" fill="#FFF27A"' + s19("#fff", 4) + "/>" + gAt(300, 184, 1.5, snl60({}))); SFX.boing(); } else { in28("bm", '<path d="M104 262 L388 100 L470 216Z" fill="#FFF27A"/><circle cx="430" cy="160" r="66" fill="#FFF27A"' + s19("#fff", 4) + "/>"); in28("ac", gAt(300, 236, 1.12, bwg60(lio60({ bow: 1, crown: 1 }))) + gAt(434, 236, 1.1, '<g class="wob39">' + mky60({ arm: "wave", pop: 1, face: "o" }) + "</g>")); SFX.gig55(); }
        return tell();
      }
      if (w === "bubbles") {
        if (z === "during") { SFX.gurg60(); L(lio60({ bow: 1, crown: 1, arm: "out", face: "o" }) + gAt(38, 0, 0.92, mic19()) + bbl60(2, -66, 19) + bbl60(30, -98, 12) + bbl60(-30, -106, 10)); } else { SFX.boi55(); in28("ac", '<g id="lb">' + bbl60(0, 0, 76) + gAt(0, 52, 1, lio60({ bow: 1, crown: 1, arm: "up", face: "o" })) + "</g>"); run37(T(1300), function (u) { pos40("lb", 300 + 14 * Math.sin(u * 9), mix47(166, 132, u), 1); }); }
        return tell();
      }
      if (w === "flowers") {
        SFX.whoosh(); in28("ef", '<g id="bq">' + bou60() + "</g>"); var x = z === "during" ? 304 : 300, y = z === "during" ? 150 : 140;
        return run37(T(600), function (u) { pos40("bq", mix47(92, x, u), mix47(262, y, u) - 70 * Math.sin(u * 3.14), 1.3, 300 * u); }, function () {
          SFX.plop34(); if (z === "during") { in28("ef", ""); L(lio60({ bow: 1, crown: 1, arm: "out", face: "o" }) + gAt(38, 0, 0.92, mic19()) + gAt(0, -48, 0.95, bou60())); SFX.gurg60(); } else { run37(T(700), function (u) { pos40("bq", 300, mix47(140, 276, u * u), 1.3, 180); }, function () { SFX.boing(); in28("ef", [0, 1, 2].map(function (i) { return gAt(290 + i * 24, 262 - (i % 2) * 8, 1.3, flw60(FC60[i], i * 50)); }).join("")); }); } tell();
        });
      }
      SFX.bang40(); if (z === "before") { in28("ef", [120, 190, 262, 340, 410, 480, 550].map(function (x, i) { return gAt(x, 220 - (i % 3) * 16, 1, '<circle r="7" fill="#FFF6D6"' + s19("#C99A00", 2.4) + "/>"); }).join("")); run37(T(800), function (u) { for (var i = 1; i < 8; i++) pos40("gu" + i, 41 + i * 74, 314 - 60 * Math.sin(u * 3.14), 1); }, guests); tell(); }
      else { L(lio60({ bow: 1, face: "o", arm: "up" })); in28("ef", '<g id="cw">' + crn60() + "</g>"); run37(T(900), function (u) { pos40("ac", 0, -40 * Math.sin(u * 3.14), 1); pos40("cw", 300 + 90 * u, 100 + 126 * u - 120 * Math.sin(u * 3.14), 1.35, 420 * u); }); tell(); }
    }
    function last() { r = 3; if (lp) lp.on = 0; world(the60("during", { moon: false, act: spots(5) + gAt(300, 236, 1.12, '<g class="sng12">' + lio60({ bow: 1, crown: 1, arm: "up", face: "o" }) + "</g>"), top: kept60(4), noseats: 1, front: gAt(64, 322, 1.05, crw60("light", 1)) + gAt(186, 322, 1.05, crw60("bubbles", 1)) + gAt(300, 322, 1.05, crw60("flowers", 1)) + gAt(410, 318, 1, crw60("drum", 1)) + gAt(516, 320, 1, ber60()) })); SFX.fanfare(); confetti(40); later(snore60, T(1400)); say("fin3", function () { later(done, T(400)); }); }
    pn31("<b>Listen! Press at the right time, and hold!</b>", "听一听，等到对的时间，手指按住不放！按得越久越精彩！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id, function () { go = 1; }); });
    window.__c = function () { return { can: can28(my, S) && !!go && !held, X: [300, 300, 300], Y: [170, 170, 170], O: ["before", "during", "after"], w: it.ans, r: r, over: S.over, id: it.id, z: go && (t < PH[0] ? t < PH[0] - 500 : sinceP() > 450 && sinceP() < 2500) ? Z : "", n: "q3_" + it.id }; };
    item();
  }
  function open3g60(cb) {
    world('<g id="a1">' + the60("before", { moon: false, front: "" }) + "</g>" + lay59(["cr", "fx", "hd"])); in28("cr", gAt(CW60[0], CW60[1], 1, crw60("light", 0)));
    opn60("i3", 2, [[2300, function () { SFX.crt60(); SFX.lon60(); in28("a1", the60("during", { moon: false, act: gAt(300, 236, 1.12, sng60("during")) })); tun60(0); }], [4300, function () { in28("a1", the60("after", { moon: false, fl: 0, act: gAt(300, 236, 1.12, sng60("after")) })); SFX.apl60(); }], [5700, function () { hnd60(300, 180); }]], cb);
  }
