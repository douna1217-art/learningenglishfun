  /* ================= game 2: Surprise Team. The child puts one thing on the helper; only the surprise fits after but, and the helper does the job at once ================= */
  var HX61 = 118, HY61 = 314, IX61 = [446, 548], IY61 = 226;
  var IT61 = { strong: [dmb61, 1.25], little: [bow61, 1.4], quiet: [spr61, 1.25], fast: [skt61, 1.25], slow: [cne61, 1.1], loud: [meg61, 1.35] };
  function wrn61(w, on, o) { // the helper; on: the word of the thing it wears
    o = o || {}; var t = on ? IT61[on][0]() : "";
    if (w === "ant") return ant57({ run: o.run, face: o.f }) + (on ? (on === "strong" ? gAt(-6, -66, 0.8, t) : gAt(40, -84, 0.8, t)) : "");
    if (w === "bear") return gAt(0, 0, 1.55, side21("bear", { run: o.run, grab: o.grab || on === "strong" })) + (on === "strong" ? gAt(56, -78, 0.9, t) : on === "quiet" ? gAt(2, -6, 1.05, t) : "") + (o.grab ? gAt(66, -78, 1.05, fd61("cake")) : "");
    if (w === "turtle") return gAt(0, on === "fast" ? -17 : 0, 1.15, turt28({ go: o.run || "" })) + (on === "fast" ? gAt(-32, -18, 0.85, t) + gAt(32, -18, 0.85, t) : on === "slow" ? gAt(84, -36, 1.05, t) : "");
    return frog20() + (on === "loud" ? gAt(32, -50, 1.05, t) + '<circle cx="24" cy="-34" r="8" fill="#5CBF4A"' + s19("#1F6B2A", 3) + "/>" : on === "quiet" ? gAt(0, -8, 0.95, t) : "");
  }
  var WS61 = { ant: 0.9, bear: 1, turtle: 1, frog: 0.92 };
  function kpt61(n) { return (n > 2 ? gar61(64, 12) : "") + (n > 0 ? gAt(545, 262, 0.55, pno61()) : "") + (n > 1 ? gAt(452, 266, 0.5, tab61(gAt(0, -78, 1.3, fd61("cake")), { nochair: 1, n: 0 })) : ""); }
  function job61(w, k) { // the thing to do; k 1: done
    if (w === "ant") return gAt(298, 300, 0.8, pno61());
    if (w === "bear") return gAt(308, 306, 0.86, baby28(k === "cry" ? "cry" : "sleep"));
    if (w === "turtle") return gar61(64, k || 0);
    return dor61(k ? 1 : 0, "#E5533D", "", 0.9, 318, 262);
  }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g61(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, W = [], hold = -1, hx = 0, hy = 0;
    world(rst61({ nowin: 1, plain: 1 }) + lay59(["kp", "jb", "gs", "he", "fx"]) + '<g id="w0" class="tapc" style="touch-action:none;cursor:pointer"></g><g id="w1" class="tapc" style="touch-action:none;cursor:pointer"></g>' + lay59(["se", "tx"]));
    function hel(on, o, x, y) { in28("he", '<g id="hh">' + wrn61(it.id, on, o) + "</g>"); pos40("hh", x === undefined ? HX61 : x, y || HY61, WS61[it.id]); }
    function put(i) { in28("w" + i, R30(-47, -62, 94, 130, 12, "#fff", "#5B6B86", 5) + gAt(0, -14, IT61[W[i]][1] * (W[i] === "slow" ? 0.85 : 0.92), IT61[W[i]][0]()) + tt9(W[i], 0, 56, 26, K19, 800) + hitAt(0, 3, 100, 136)); pos40("w" + i, IX61[i], IY61, 1); }
    function item() { it = R2[r]; miss = false; W = r % 2 ? [it.x, it.r] : [it.r, it.x]; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("kp", kpt61(r)); in28("gs", ""); ask(); }
    function ask() { S.over = false; hold = -1; in28("fx", ""); in28("tx", ""); in28("jb", job61(it.id)); hel(); put(0); put(1); in28("se", gcd61(it.vt.replace(it.r + "!", "☐!"), 300, 27, 32)); S.busy = false; say("q2_" + it.id); }
    [0, 1].forEach(function (i) { drag60("w" + i, function (x, y) { if (!can28(my, S) || hold >= 0) return false; hold = i; hx = IX61[i] - x; hy = IY61 - y; SFX.pop39(); return true; }, function (x, y) { if (hold === i) pos40("w" + i, x + hx, y + hy, 1.06); }, function (x, y) { if (hold !== i) return; hold = -1; pick(i, x + hx, y + hy); }); });
    function pick(i, x0, y0) {
      S.busy = true; hush(); note(""); var w = W[i], ok = w === it.r; in28("w" + (1 - i), ""); in28("w" + i, gAt(0, 0, IT61[w][1], IT61[w][0]())); SFX.whoosh();
      run37(T(520), function (v) { pos40("w" + i, mix47(x0, HX61, v), mix47(y0, HY61 - 60, v) - 60 * Math.sin(v * 3.14), 1 - 0.2 * v, 360 * v); }, function () {
        in28("w" + i, ""); hel(w);
        if (!ok) { SFX.pop39(); miss = true; return wrong(w); }
        SFX.boing(); S.over = true; mark(!miss, rcq55(it, "sp-")); ok31("<b>" + it.vt + "</b>"); in28("se", gcd61(it.vt, 300, 27, 32, { pop: 1 })); in28("tx", gAt(HX61, HY61 - 130, 1, '<g class="pop28">' + star31(-50, 0, 12, "#FFD23F", "#8A5A00") + star31(0, -14, 15, "#FFD23F", "#8A5A00") + star31(50, 0, 12, "#FFD23F", "#8A5A00") + "</g>"));
        later(function () { in28("tx", ""); go(wait60(2, function () { r++; r < R2.length ? item() : last(); })); }, T(700));
      });
    }
    function steps(n, f) { var k = 0; return function (v) { var j = Math.floor(v * n); if (j > k) { k = j; f(k); } }; }
    // the surprise does the job
    function go(cb) {
      say("a2_" + it.id, function () { later(cb, T(400)); }); var w = it.id, q;
      if (w === "ant") { // the small ant lifts the piano and carries it to its place
        hel("strong", { run: 1 }); return run37(T(800), function (v) { pos40("hh", mix47(HX61, 312, v), HY61, 0.9); }, function () {
          SFX.pno61(); in28("jb", '<g id="pj">' + pno61() + "</g>"); in28("he", '<g id="hh">' + ant57({ run: 1 }) + "</g>"); q = steps(9, function () { SFX.tch60 ? SFX.tch60() : SFX.pop39(); });
          run37(T(2300), function (v) { q(v); var up = Math.min(1, v * 6), x = mix47(312, 520, Math.max(0, (v - 0.16) / 0.84)); pos40("hh", x, HY61, 0.9); pos40("pj", x, 300 - 50 * up + 3 * Math.sin(v * 60), 0.8); }, function () { SFX.bom57(); in28("he", '<g id="hh">' + ant57() + "</g>"); pos40("hh", 400, HY61, 0.9); run37(T(500), function (v) { pos40("pj", mix47(520, 545, v), mix47(250, 262, v), mix47(0.8, 0.55, v)); }, cb); });
        });
      }
      if (w === "bear") { // on soft slippers past the sleeping baby, with the cake
        hel("quiet", { run: 1, grab: 1 }); q = steps(8, function () { bz(180, 0, 0.05, "sine", 0.12); }); in28("tx", gAt(308, 160, 1, tt9("z z z", 0, 0, 28, "#4A2388", 800)));
        return run37(T(3000), function (v) { q(v); pos40("hh", mix47(HX61, 500, v), HY61 - 4 * Math.abs(Math.sin(v * 25)), 1); }, function () { in28("tx", ""); in28("he", '<g id="hh">' + wrn61("bear", "quiet") + "</g>"); pos40("hh", 500, HY61, 1); in28("kp", kpt61(2)); SFX.pop39(); cb(); });
      }
      if (w === "turtle") { // zoom! the lamps go on one after the other
        hel("fast", { run: "quick" }); SFX.pou61(); var l = 0;
        return run37(T(2600), function (v) { var a = v < 0.5 ? v * 2 : (v - 0.5) * 2, x = v < 0.5 ? mix47(HX61, 720, a) : mix47(-140, 300, es39(a)), n = Math.min(12, Math.floor(v < 0.5 ? a * 14 : 12)); if (n > l) { l = n; bz(523 + l * 60, 0, 0.12, "triangle", 0.2); in28("jb", job61("turtle", l)); } pos40("hh", x, HY61 - 3 * Math.abs(Math.sin(v * 40)), 1); in28("fx", v < 0.96 ? '<path d="M' + (x - 90) + " 250 h-50 M" + (x - 96) + " 274 h-70 M" + (x - 90) + ' 298 h-50"' + s19("#fff", 6) + "/>" : ""); }, function () { in28("jb", job61("turtle", 12)); in28("fx", ""); SFX.pou61(); cb(); });
      }
      // the baby frog calls the guests: they run in
      SFX.hrn55(); in28("tx", gAt(HX61 + 116, HY61 - 74, 1, '<g class="jig57">' + tt9("HELLO!", 34, 6, 38, "#C2308A", 800) + "</g>")); later(SFX.hrn55, T(600));
      later(function () { SFX.crk || SFX.pop39(); in28("jb", job61("frog", 1)); in28("tx", ""); in28("gs", ["pink", "red", "green"].map(function (k, i) { return '<g id="gg' + i + '">' + mon61(k, { arm: "up", mouth: "open" }) + "</g>"; }).join("")); q = steps(12, SFX.stp61); run37(T(2000), function (v) { q(v); [0, 1, 2].forEach(function (i) { var a = Math.max(0, Math.min(1, v * 1.6 - i * 0.28)); pos40("gg" + i, mix47(318, [545, 440, 325][i], a), mix47(258, 312, a) - 9 * Math.abs(Math.sin(a * 14)), a ? mix47(0.5, 0.9, a) : 0.001); }); }, cb); }, T(1200));
    }
    // no surprise: nothing gets better
    function wrong(on) {
      var w = it.id, tell = function () { later(function () { say(wrong33("e2_" + w), ask); }, T(500)); }, q;
      if (w === "ant") return run37(T(900), function (v) { pos40("hh", mix47(HX61, 214, v), HY61, 0.9); }, function () { SFX.gig55(); hel(on, { run: 1, f: "o" }, 214); in28("tx", '<path d="M226 238 l-6 -14 M246 230 v-15 M266 238 l7 -13"' + s19("#2F8FD0", 6) + "/>"); run37(T(1500), function (v) { pos40("hh", 214 + 3 * Math.sin(v * 70), HY61, 0.9); }, tell); });
      if (w === "bear") { hel(on, { run: 1 }); q = steps(5, function () { SFX.bom57(); }); return run37(T(1700), function (v) { q(v); pos40("hh", mix47(HX61, 176, v), HY61 - 16 * Math.abs(Math.sin(v * 15.7)), 1); $("jb").setAttribute("transform", "translate(0 " + (-5 * Math.abs(Math.sin(v * 31))).toFixed(1) + ")"); if (v > 0.5 && !S.c) { S.c = 1; in28("jb", job61("bear", "cry")); SFX.cry61(); } }, function () { S.c = 0; $("jb").removeAttribute("transform"); hel(on, {}, 176); SFX.cry61(); in28("tx", gAt(330, 170, 1, tt9("WAAAH!", 0, 0, 34, "#8E2415", 800))); tell(); }); }
      if (w === "turtle") { hel(on, { run: "slow" }); return run37(T(1500), function (v) { pos40("hh", mix47(HX61, 160, v), HY61, 1); }, function () { SFX.snr59(0.35); in28("he", '<g id="hh">' + wrn61("turtle", on).replace(/<circle/g, "<circle") + "</g>"); pos40("hh", 160, HY61, 1); in28("tx", '<g class="flo59">' + tt9("z", 262, 200, 30, "#4A2388", 800) + tt9("z", 286, 176, 38, "#4A2388", 800) + tt9("Z", 316, 146, 48, "#4A2388", 800) + "</g>"); later(tell, T(900)); }); }
      bz(620, 0.1, 0.1, "sine", 0.05); in28("tx", tt9("hello", HX61 + 70, HY61 - 64, 15, "#5B6B86", 800)); later(function () { bz(620, 0, 0.1, "sine", 0.05); in28("tx", tt9("hello", HX61 + 70, HY61 - 64, 15, "#5B6B86", 800) + tt9("?", 318, 180, 60, "#fff", 800)); }, T(900)); later(tell, T(1300));
    }
    function last() { world(rst61({ nowin: 1, plain: 1 }) + gar61(20, 12) + gAt(300, 262, 0.8, pno61()) + gAt(90, 316, 1.05, '<g class="hpy57">' + wrn61("bear", "quiet") + "</g>") + gAt(230, 318, 0.9, '<g class="hpy57 b">' + wrn61("ant", "strong") + "</g>") + gAt(370, 318, 0.9, '<g class="hpy57">' + wrn61("frog", "loud") + "</g>") + gAt(505, 316, 0.95, '<g class="hpy57 b">' + wrn61("turtle", "fast") + "</g>")); SFX.fanfare(); confetti(40); say("fin2", function () { later(done, T(400)); }); }
    pn31("<b>Find the surprise, and put it on!</b>", "哪一个让人意外？给它戴上！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: IX61, Y: [IY61, IY61], O: W, w: it.r, r: r, over: S.over, id: it.id, n: "q2_" + it.id, M: [HX61, HY61 - 60] }; };
    item();
  }
  function open2g61(cb) {
    var A = ["ant", "bear", "turtle", "frog"]; world(rst61({ nowin: 1, plain: 1 }) + A.map(function (w, i) { return '<g id="t' + i + '"></g>'; }).join("") + lay59(["fx", "hd"]));
    A.forEach(function (w, i) { in28("t" + i, wrn61(w)); pos40("t" + i, -200, 0, 1); }); SFX.stm59();
    opn60("i2", 1, [0, 1, 2, 3].map(function (i) { return [300 + i * 800, function () { SFX.pop39(); run37(T(700), function (v) { pos40("t" + i, mix47(-120, [505, 365, 225, 90][i], es39(v)), 316 - 8 * Math.abs(Math.sin(v * 12)), WS61[A[i]]); }); }]; }), cb);
  }
