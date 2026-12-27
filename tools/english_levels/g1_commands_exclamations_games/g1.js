  /* ================= game 1: The Giant's Remote. One walk along the street. The child taps the word that starts the command, and Hum does it at once ================= */
  var chuN64 = 0;
  function lin64(ids) { return lay59(["bg", "bk", "co", "hu", "fr", "rm"]) + (ids || [0, 1, 2]).map(function (i) { return '<g id="p' + i + '" class="tapc"></g>'; }).join("") + lay59(["se", "fly", "fx", "st", "sf"]); }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g64(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, hx = 215, hy = 322, wk = 118 * r, H = {}, BY = 0; if (r === 0) chuN64 = 0;
    world(lin64()); in28("st", bar64(r)); in28("bg", str64(wk));
    function hum(o) { H = o || {}; in28("hu", gAt(hx, hy, HK, hum64(Object.assign({ hot: 1, hat: r > 0 || S.hat ? tre64h() : "" }, H)))); }
    // what waits behind Hum: the bus, the train, the friends
    function comp() { var t = r === 3 ? gAt(58, 300, VK, trn64(1)) : ""; in28("co", t + (r > 1 ? gAt(r === 3 ? 96 : 60, r === 3 ? 326 : 300, VK, bus64({ driver: 1 })) : "")); }
    function frs(o) { return r === 0 ? fr64("Mia", 26, 322, o) + fr64("Bolt", 366, 324, o) + fr64("Mo", 390, 326, o) : r === 1 ? fr64("Mia", 18, 320, o) + fr64("Mo", 44, 324, o) + fr64("Bolt", 228, 325, o) : r === 2 ? fr64("Bolt", 112, 264, o) : fr64("Mia", 22, 324, o) + fr64("Bolt", 160, 326, o); }
    function item() {
      it = R1[r]; miss = false; S.hat = 0; hx = 215; hy = 322; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); ["se", "fx", "fly", "bk", "fr", "rm", "p0", "p1", "p2"].forEach(function (k) { in28(k, ""); });
      scene(); hum({ look: [r === 0 ? -1 : r === 2 ? -1 : 0.6, 1] }); ask();
    }
    function sl(x) { return x > 215 ? 302 : 302 + (215 - x) * 0.213; } // the hill of the train
    var TX = 104;
    function trn(rope) { var a = TX > 214 ? 0 : TX > 150 ? -12 * (214 - TX) / 64 : -12, y = TX > 214 ? 302 : sl(TX), t = a / 57.3, X = TX + VK * (62 * Math.cos(t) + 20 * Math.sin(t)), Y = y + VK * (62 * Math.sin(t) - 20 * Math.cos(t)); in28("co", '<g transform="translate(' + TX.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ") scale(" + VK + ')">' + (rope ? "" : '<g class="slp64">') + trn64(1, { go: 1 }) + (rope ? "" : "</g>") + "</g>" + (rope ? "" : "")); return [X, Y]; }
    function rope64(P) { return P.map(function (p, i) { return (i ? " L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(""); }
    function scene() {
      comp(); var i = it.id; in28("fx", ""); TX = 104;
      if (i === "tree") { in28("bk", wal64(100, 238) + '<g id="tr" transform="translate(100 238) scale(.5)"><g class="wob64">' + pot64() + "</g></g>"); in28("fr", frs({ f: "o" })); }
      if (i === "bus") { hx = 292; in28("bk", ""); in28("fr", mud64(136, 320) + '<g id="bs"><g class="shk64">' + gAt(136, 322, VK, bus64({ driver: 1, go: 1 })) + "</g></g>" + mud64(136, 322, 1) + frs({ f: "o" })); }
      if (i === "train") { hx = 300; hy = 306; in28("bk", '<path d="M-10 351 L215 302 H600 V340 H-10Z" fill="#8CCB6B"' + s19("#4B8A34", 5) + '/><path d="M-10 351 L215 302 H600" fill="none"' + s19("#5B6B86", 6) + "/>" + gAt(40, 262, VK, bus64({ driver: 1 }))); in28("co", ""); var p = trn(0); in28("fr", '<g class="slp64"><path d="M' + (p[0] + 1) + " " + p[1] + ' q10 12 40 6" fill="none"' + s19("#8A5628", 6) + "/></g>" + frs({})); }
      if (i === "birds") { in28("fr", frs({}) + [[296, 312], [332, 324], [372, 314]].map(function (q) { return gAt(q[0], q[1], 0.72, bir64(0, 1)); }).join("") + zzz64(306, 288, 0.7) + zzz64(384, 292, 0.7)); }
    }
    function ask() { S.over = false; hum({ look: [it.id !== "birds" ? -1 : it.id === "birds" ? 1 : 0, 1], f: it.id === "tree" ? "o" : "" }); in28("se", snt64(it.W, 300, 60, { hide: 0 })); in28("rm", rem64()); it.O.forEach(function (w, i) { in28("p" + i, btn64(w) + hitAt(0, 0, 172, 77)); pos40("p" + i, RB64.x, RB64.y[i], 1); }); if (it.id === "tree") SFX.oops(); else if (it.id === "bus") SFX.eng62(); else if (it.id === "train") SFX.eng62(); else SFX.tweet(); S.busy = false; say("q1_" + it.id); }
    [0, 1, 2].forEach(function (i) { ends37("p", i, function () { if (can28(my, S)) pick(i); }); });
    function away() { in28("rm", ""); [0, 1, 2].forEach(function (i) { in28("p" + i, ""); }); }
    function pick(i) {
      S.busy = true; hush(); note(""); var w = it.O[i], ok = w === it.v, bx = bx64(it.W, 0, 300); SFX.bip47(); in28("p" + i, btn64(w, ok ? "verb" : "plain"));
      if (ok) { S.over = true; mark(!miss, rcq55(it, "gr-")); later(away, T(260)); $("sv").appendChild($("p" + i)); run37(T(480), function (v) { in28("fly", gAt(mix47(RB64.x, bx, es39(v)), mix47(RB64.y[i], 60, es39(v)), mix47(1, 0.9, v), tt9(w, 0, 12, 34, PR64.verb[0], 800))); }, function () { in28("fly", ""); in28("se", snt64(it.W, 300, 60, { c: { 0: "verb" }, k: "cmd", pop: 1 })); ok31("<b>" + it.vt + "</b>"); SFX.chime(); say("a1_" + it.id, function () { ({ tree: hug, bus: lift, train: pull, birds: clap })[it.id](); }); }); }
      else { miss = true; S.w = w; bonk(w, i); }
    }
    // the wrong word bounces off the nose, Hum scratches the head, and something falls out of the hair
    function bonk(w, i) {
      var nx = hx, ny = hy - 200 * HK, c = PR64.plain, W = function (x, y, a) { in28("fly", '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(0) + ')">' + pl64(w, "plain", { fs: 27 }) + "</g>"); };
      run37(T(520), function (v) { W(mix47(RB64.x, nx + 14, v), mix47(RB64.y[i], ny, v) - 40 * Math.sin(v * 3.14), 0); }, function () { SFX.boi55(); hum({ f: "o", look: [0.4, 0.6] }); run37(T(700), function (v) { W(mix47(nx + 14, nx + 120, v), ny - 70 * Math.sin(v * 2.2) + 210 * v * v, 400 * v); }, function () { in28("fly", ""); scratch(); }); });
    }
    function scratch() {
      var n = chuN64++ % 3, x1 = hx + (it.id === "train" || it.id === "bus" ? 62 : it.id === "birds" ? 128 : 96), y0 = hy - 260 * HK, y1 = it.id === "train" ? 300 : it.id === "birds" ? 282 : 324, m = 0; run37(T(900), function (v) { hum({ f: "", look: [0.9, -1], R: [54 + 9 * Math.sin(v * 38), -262 + 6 * Math.cos(v * 38)] }); var k = Math.floor(v * 5); if (k > m) { m = k; SFX.rub55(); } }, function () {
        SFX.pop39(); SFX.fall47(); hum({ f: "o", look: [1, 0], R: [92, -110] }); run37(T(1900), function (v) { var s = Math.min(1, v * 3); in28("fx", '<g transform="translate(' + (mix47(hx + 20, x1, es39(Math.min(1, v * 1.4))) + 12 * Math.sin(v * 11)).toFixed(1) + " " + mix47(y0, y1, v).toFixed(1) + ") rotate(" + (7 * Math.sin(v * 11)).toFixed(1) + ") scale(" + mix47(0.35, 1, s).toFixed(2) + ')">' + chu64(n, 1) + "</g>"); }, function () {
          in28("fx", gAt(x1, y1, 1, chu64(n))); n === 0 ? SFX.moo62(0.5) : n === 1 ? SFX.baa() : SFX.pno61 && SFX.pno61(); hum({ f: "happy", look: [1, 1] }); later(function () { say(wrong33("e1_" + it.id + "_" + S.w), ask); }, T(700)); }); });
    }
    function U(x, y) { return [(x - hx) / HK, (y - hy) / HK]; } // a point of the stage, for the hands of Hum
    function finish1() { fst64(r, r === 0 ? hx : r === 1 ? 160 : r === 2 ? 200 : 260, r === 3 ? 110 : 220, function () { confetti(14); later(walk, T(350)); }); }
    // Hug the tree: off the wall, into both arms, and up into the hat
    function hug() {
      var a = U(100, 228), k = VK / HK; run37(T(650), function (v) { var e = es39(v); hum({ look: [-1, 0.6], L: [mix47(-92, a[0], e), mix47(-84, a[1], e)] }); }, function () {
        in28("bk", wal64(100, 238)); SFX.pop39(); run37(T(700), function (v) { var e = es39(v), x = mix47(a[0], 0, e), y = mix47(a[1] + 16, -92, e); hum({ look: [mix47(-1, 0, e), 1], L: [mix47(a[0], -34, e), mix47(a[1], -112, e)], R: [mix47(92, 34, e), mix47(-84, -112, e)], front: gAt(x, y, k, pot64()) }); }, function () {
          SFX.sqz33(); in28("fr", frs({ up: 1, f: "laugh" })); var w = wait60(2, hat); say("mm", w); run37(T(1900), function (v) { var q = 6 * Math.sin(v * 19); hum({ look: [0, 1], L: [-30, -112 + q], R: [30, -112 + q], front: gAt(0, -92 + q, k, pot64()) }); in28("fx", [0, 1, 2].map(function (i) { return hrt64(hx - 70 + i * 70, 190 - 70 * v - (i % 2) * 20, 0.8 + 0.4 * Math.sin(v * 9 + i)); }).join("")); }, w); });
      });
      function hat() { in28("fx", ""); SFX.whoosh(); run37(T(800), function (v) { var e = es39(v); hum({ look: [0, -1], L: [mix47(-30, -44, e), mix47(-112, -318, e)], R: [mix47(30, 44, e), mix47(-112, -318, e)], front: gAt(0, mix47(-92, -306, e), k, pot64()) }); }, function () { S.hat = 1; SFX.pop39(); hum({ look: [0, -1], R: [70, -240], L: [-70, -240] }); later(function () { hum({}); finish1(); }, T(500)); }); }
    }
    // Lift the bus: both hands under it, up out of the mud, down on the dry road
    function lift() {
      var k = VK / HK, B = function (y, x) { return { look: [0, 1], L: [-62, y - 8], R: [62, y - 8], front: gAt(0, y, k, bus64({ driver: 1 })) }; }, h0 = hx, nn = 0; run37(T(1100), function (v) { hx = mix47(h0, 136, es39(v)); hy = 322 - 9 * Math.abs(Math.sin(v * 9.4)); hum({ look: [-1, 1] }); var z = Math.floor(v * 3); if (z > nn) { nn = z; SFX.stm59(); } }, function () { hx = 136; hy = 322; run37(T(500), function (v) { hum({ look: [0, 1], L: [mix47(-92, -62, v), mix47(-84, -14, v)], R: [mix47(92, 62, v), mix47(-84, -14, v)] }); }, function () {
        in28("fr", mud64(136, 320) + frs({ f: "o" })); SFX.plop34(); hy = 322; run37(T(1100), function (v) { hum(B(mix47(4, -112, es39(v)))); in28("fx", [-50, -20, 14, 46].map(function (d, i) { return '<circle cx="' + (hx + d * 0.8) + '" cy="' + (268 + (v * 70 + i * 13) % 52).toFixed(1) + '" r="4" fill="#8A5A34"' + s19("#5A3410", 2.4) + "/>"; }).join("")); }, function () {
          in28("fx", ""); in28("fr", mud64(136, 320) + frs({ up: 1, f: "laugh" })); SFX.hrn55(); run37(T(2200), function (v) { hx = mix47(136, 330, es39(Math.min(1, v * 1.2))); hum(B(-112 - 5 * Math.abs(Math.sin(v * 12)))); }, function () { run37(T(700), function (v) { hum(B(mix47(-112, 0, es39(v)))); }, function () { SFX.stm59(); in28("fr", mud64(136, 320) + gAt(330, 322, VK, bus64({ driver: 1 })) + frs({ up: 1, f: "laugh" })); SFX.hrn55(); run37(T(800), function (v) { hx = mix47(330, 226, es39(v)); hum({ look: [1, 1] }); }, function () { hum({ look: [1, 1] }); say("thx", finish1); }); }); }); }); }); });
    }
    // Pull the train: the rope runs from the hook into both hands
    function pull() {
      function P(t, lay) { var p = trn(1), a = [mix47(-92, -96, t), mix47(-84, -58, t)], b = [mix47(92, -56, t), mix47(-84, -66, t)], h = U(p[0], p[1]), pts = t >= 1 ? [h, a, b, [b[0] + 24, b[1] + 26]] : [h, [h[0] + 20, h[1] + 14], [h[0] + 60, h[1] + 8]]; hum({ look: [-1, 0.7], f: lay ? "o" : "", L: a, R: b, front: '<path d="' + rope64(pts) + '" fill="none"' + s19("#5A3410", 13) + '/><path d="' + rope64(pts) + '" fill="none"' + s19("#D9A55B", 7) + "/>" }); }
      in28("fr", frs({ f: "o" })); run37(T(600), function (v) { P(Math.min(0.99, es39(v))); }, function () { P(1); SFX.rub55(); var x0 = hx, n = 0; run37(T(2900), function (v) { var g = v * 3, e = Math.min(3, Math.floor(g) + es39(Math.min(1, (g % 1) * 1.5))) / 3; if (v >= 1) e = 1; var k = Math.floor(g); if (k > n) { n = k; SFX.chu50 && SFX.chu50(); } hx = x0 + 126 * e; TX = 104 + 126 * e; P(1, 1); in28("fr", ""); }, function () { P(1); in28("fr", fr64("Bolt", 520, 304, { up: 1 })); SFX.hrn55(); confetti(10); later(function () { hum({}); say("thx", finish1); }, T(500)); }); });
    }
    // Clap your hands: the hands really meet, three times, and the birds wake up
    function clap() {
      var n = 0, B = [[296, 312], [332, 324], [372, 314]]; run37(T(1800), function (v) { var g = v * 3 % 1, d = v >= 1 ? 1 : Math.abs(Math.cos(g * 3.14)), k = Math.floor(v * 3 + 0.5); if (k > n) { n = k; SFX.clap33(); } hum({ L: [mix47(-19, -84, d), -128], R: [mix47(19, 84, d), -128], look: [1, 1] }); in28("fx", d < 0.35 ? '<path d="M' + (hx - 26) + " " + (hy - 110) + " l-16 -14 M" + hx + " " + (hy - 116) + " v-20 M" + (hx + 26) + " " + (hy - 110) + ' l16 -14"' + s19("#FFB020", 7) + "/>" : ""); }, function () {
        in28("fx", ""); in28("fr", frs({ up: 1, f: "laugh" })); [0, 1, 2, 3].forEach(function (i) { later(SFX.tweet, T(i * 300)); }); hum({ look: [0.6, -1] }); run37(T(2000), function (v) { in28("fx", B.map(function (b, i) { var e = es39(v); return gAt(mix47(b[0], 120 + i * 62, e) , mix47(b[1], 116 + (i % 2) * 26, e) - 40 * Math.sin(v * 3.14), 0.68, bir64(Math.sin(v * 60 + i))); }).join("")); }, finish1); });
    }
    // no stop: everybody walks on to the next corner
    function walk() {
      ["bk", "co", "hu", "fr", "se", "fx", "rm"].forEach(function (k) { in28(k, ""); }); var m = r + 1, w0 = wk, n = 0, fin = m >= R1.length, w = wait60(fin ? 2 : 1, function () { if (fin) return done(); r++; item(); }); if (fin) say("fin1", w);
      run37(T(fin ? 4200 : 1700), function (v) { wk = w0 + (fin ? 330 : 118) * v; in28("bg", str64(wk)); in28("co", par64(fin ? 330 : mix47(260, 330, v), 318, v * (fin ? 2.6 : 1.1), m)); var k = Math.floor(v * (fin ? 9 : 4)); if (k > n) { n = k; SFX.stm59(); } }, w);
    }
    pn31("<b>Tap the word that starts the command!</b>", "点一下能开始这个祈使句的词，Hum 马上照做！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: [RB64.x, RB64.x, RB64.x], Y: RB64.y, O: it.O, w: it.v, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    it = R1[r]; item();
  }
  function open1g64(cb) {
    world(lay59(["bg", "co", "fx", "hd", "st"])); in28("st", bar64(0)); SFX.siz61 && SFX.siz61();
    run37(T(5200), function (v) { in28("bg", str64(-160 + 160 * v)); in28("co", gAt(mix47(120, 215, v), 322 - 5 * Math.abs(Math.sin(v * 40)), HK, hsd64({ p: v * 40 })) + '<g class="stm64">' + gAt(mix47(120, 215, v) - 60, 306, 0.6, '<path d="M0 0 q-12 -12 0 -24 q10 -11 0 -22 M150 0 q-12 -12 0 -24 q10 -11 0 -22" fill="none"' + s19("#E5724E", 6) + "/>") + "</g>" + fr64("Mia", mix47(220, 330, v), 322, { run: 1 }) + fr64("Mo", mix47(256, 366, v), 324, { run: 1 })); });
    opn60("i1", 0, [[2900, function () { in28("fx", rem64() + ["", "", ""].map(function (w, i) { return gAt(RB64.x, RB64.y[i], 1, btn64(w)); }).join("")); }], [3600, function () { hnd60(RB64.x + 10, RB64.y[1]); }]], cb);
  }
