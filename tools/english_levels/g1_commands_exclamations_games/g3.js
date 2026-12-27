  /* ================= game 3: The Firework Factory. Load the words into the rocket: What a + adjective + noun. The sky paints them, and the picture comes alive ================= */
  function pln64(id, u) { return id === "giraffe" ? gAt(294, 306, 1.12, gir64(0)) : id === "clown" ? gAt(300, 312, 1.1, clw64(0.1)) : id === "train" ? gAt(400, 230, 1.7, trn64(2)) : gAt(300, 314, 1.3, rob64(0)); }
  function pap64(id) { return gAt(96, 100, 1, '<g transform="rotate(-3)">' + R30(-84, -56, 168, 112, 6, "#F4F8FF", "#2F6FD6", 5) + '<svg x="-78" y="-50" width="156" height="100" viewBox="40 40 520 334">' + pln64(id) + "</svg></g>") + '<path d="M96 38 v12"' + s19("#E5324E", 9) + "/>"; }
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g64(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, P = [], O = [], X = [], Y = 286, n0 = 0;
    world(lay59(["bg", "rk"]) + [0, 1, 2, 3].map(function (i) { return '<g id="p' + i + '" class="tapc"></g>'; }).join("") + lay59(["se", "fly", "fx", "st", "sf"])); in28("st", bar64(8 + r));
    function wd(t) { return Math.max(82, wd20(t, 29) + 34); }
    function item() { it = R3[r]; miss = false; P = []; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); ["se", "fx", "fly"].forEach(function (k) { in28(k, ""); }); tray(it.O.slice()); in28("bg", yard()); SFX.eng62(); run37(T(900), function (v) { rk({ dx: 420 * (1 - es39(v)) }); }, ask); }
    function yard() { return ngt64() + gAt(330, 330, 0.62, hum64({ hat: tre64h(), look: [0, 0.8] })) + [230, 442, 500].map(function (x, i) { return gAt(x, -28, 1, hsk64(0, i)); }).join("") + '<path d="M0 250 H600 V330 H0Z" fill="#3A3560"/><path d="M0 250 H600"' + s19("#1E1A3A", 5) + "/>" + trk64() + gAt(108, -5, 0.85, pap64(it.id)) + gAt(568, 250, 0.5, fr59("Bolt", {})); }
    function rk(o) { o = o || {}; in28("rk", '<g transform="translate(' + (300 + (o.dx || 0)).toFixed(1) + " " + (168 + (o.dy || 0)).toFixed(1) + ") rotate(" + (o.a || 0).toFixed(1) + ')">' + rkt64(P, S.busy && !o.hi ? -1 : P.length, o) + "</g>"); }
    function tray(L) { O = L; var ws = O.map(wd), g = 16, all = ws.reduce(function (a, b) { return a + b; }, 0) + g * (O.length - 1), x = 300 - all / 2; X = ws.map(function (w) { var m = x + w / 2; x += w + g; return m; }); for (var i = 0; i < 4; i++) { in28("p" + i, i < O.length ? brl64(O[i], ws[i]) + hitAt(0, 0, ws[i] + 8, 78) : ""); if (i < O.length) pos40("p" + i, X[i], Y, 1); } }
    function ask() { S.over = false; S.busy = false; rk({ hi: 1 }); if (!P.length || S.again) say("q3_" + it.id); S.again = 0; }
    [0, 1, 2, 3].forEach(function (i) { ends37("p", i, function () { if (can28(my, S) && !S.free && i < O.length) load(i); }); });
    // the barrel rolls into the next free place
    function load(i) {
      S.busy = true; hush(); note(""); var w = O[i], k = P.length, ok = w === it.P[k], x0 = X[i]; SFX.rol61 ? SFX.rol61() : SFX.pop39(); $("sv").appendChild($("p" + i)); $("sv").appendChild($("fly")); $("sv").appendChild($("st"));
      run37(T(430), function (v) { var e = es39(v); $("p" + i).setAttribute("transform", "translate(" + mix47(x0, RX64[k], e).toFixed(1) + " " + (mix47(Y, 168, e) - 26 * Math.sin(v * 3.14)).toFixed(1) + ") rotate(" + (360 * e).toFixed(0) + ") scale(" + mix47(1, 0.8, e) + ")"); }, function () {
        in28("p" + i, ""); SFX.clk61(); if (!ok) { miss = true; S.w = w; S.k = k; P.push(w); return fizz(); }
        P.push(w); O.splice(i, 1); tray(O); if (P.length < 3) { S.busy = false; rk({ hi: 1 }); return; } S.over = true; mark(!miss, rcq55(it, "fw-")); fire();
      });
    }
    // three words, the nose is the mark: the fuse burns, and up
    function fire() {
      ok31("<b>" + it.vt + "</b>"); tray([]); SFX.siz61 && SFX.siz61(); run37(T(900), function (v) { rk({ spark: 1 - v }); }, function () { SFX.zoom40(); SFX.whoosh(); run37(T(1000), function (v) { var e = v * v; rk({ fire: 1, dx: 60 * v + 260 * e, dy: -60 * v - 330 * e, a: -62 * Math.min(1, v * 1.7) }); }, paint); });
    }
    function paint() {
      var K = it.id, SK = function (v) { return K === "giraffe" ? '<g transform="translate(33 33) scale(.89)">' + SKY64[K](v) + "</g>" : SKY64[K](v); }; in28("rk", ""); SFX.bang40(); SFX.ex64(); var hu = function (o) { return gAt(66, 326, 0.42, hum64(Object.assign({ sit: 1, hat: tre64h(), look: [1, -1], f: "o" }, o || {}))); }, bo = function (o) { return gAt(486, 318, 0.6, fr59("Bolt", o)); }, fr = '<g id="hu">' + hu() + "</g>" + '<g id="bo">' + (K === "robot" ? bo() : fr64("Bolt", 560, 318)) + "</g>" + fr64("Mia", 130, 322, { up: 1, f: "laugh" });
      in28("bg", sky64([210, 420, 520].map(hsk64).join("")) + '<g id="pc"></g>' + fr); in28("se", snt64(it.P.concat(["!"]), 300, 62, { c: WHA64, k: "exc", pop: 1 })); say("a3_" + K, function () { });
      run37(T(900), function (v) { in28("fx", brs64(300, 180, v, 1.1)); in28("pc", '<g transform="translate(' + (300 - 300 * es39(v)).toFixed(1) + " " + (190 - 190 * es39(v)).toFixed(1) + ") scale(" + es39(Math.max(0.02, v)).toFixed(3) + ')">' + SK(0) + "</g>"); }, function () {
        in28("fx", ""); in28("hu", hu({ f: "happy", L: [-19, -130], R: [19, -130] })); SFX.cheer(); if (K === "robot") later(function () { SFX.clang(); in28("bo", bo({ up: 1 })); }, T(1000)); if (K === "train") later(SFX.hrn55, T(500)); if (K === "giraffe") [0, 1, 2].forEach(function (z) { later(SFX.eat50 || SFX.pop39, T(300 + z * 760)); });
        var c = 0; run37(T(3400), function (v) { in28("pc", SK(v)); if (K === "robot" && v > 0.75 && !c) { c = 1; SFX.ice57(); in28("bo", bo({ up: 1 }) + gAt(486, 262, 1, scr64())); } var z = v * 3 % 1; in28("fx", gAt(0, 0, 1, v < 0.95 ? brs64([150, 470, 160][Math.floor(v * 3) % 3], [150, 130, 200][Math.floor(v * 3) % 3], z, 0.3) : "")); }, function () { in28("fx", ""); fst64(8 + r, 300, 180, function () { later(function () { r++; in28("bg", ""); r < R3.length ? item() : own(0); }, T(250)); }); }); });
    }
    // wrong order: never painted. The rocket coughs, turns round and paints Bolt
    function fizz() {
      SFX.siz61 && SFX.siz61(); var n = 0; run37(T(800), function (v) { rk({ spark: 1 - v, a: 3 * Math.sin(v * 40) }); var k = Math.floor(v * 4); if (k > n) { n = k; bz(140 + k * 20, 0, 0.12, "sawtooth", 0.1); } }, function () {
        P.pop(); SFX.pff57(); run37(T(1100), function (v) { rk({ fire: v < 0.8, a: 360 * es39(v), dy: -40 * Math.sin(v * 3.14), dx: 0 }); }, function () {
          SFX.splat(); rk({}); var C = ["#E5324E", "#FFC93C", "#4FBF7A", "#FF8FC0"]; in28("fx", gAt(568, 250, 0.5, C.concat(C).map(function (c, i) { return '<circle cx="' + [-22, 18, -6, 26, -30, 6, 24, -14][i] + '" cy="' + [-90, -70, -48, -34, -30, -84, -100, -14][i] + '" r="' + [15, 12, 16, 10, 11, 9, 8, 10][i] + '" fill="' + c + '"/>'; }).join("")) + '<path d="M534 196 l-12 -8 M540 180 l-6 -14 M596 180 l2 -14"' + s19("#FFB020", 5) + "/>"); in28("fly", gAt(RX64[S.k], 168, 1, pl64(S.w, "plain", { fs: 26 })));
          run37(T(700), function (v) { pos40("fly", 0, 150 * v * v, 1); }, function () { in28("fly", ""); pos40("fly", 0, 0, 1); tray(O); in28("p" + O.indexOf(S.w), brl64(S.w, wd(S.w)) + hitAt(0, 0, wd(S.w) + 8, 78)); var e = S.k === 0 && it.E[S.w] ? it.E[S.w] : "e3_" + Math.min(1, S.k); say(wrong33(e), function () { in28("fx", ""); S.again = 1; ask(); }); });
        });
      });
    }
    /* the free firework: one adjective, one noun, everything is right */
    var A = "", N = "", fs = 0;
    function own(k) {
      S.busy = true; fs = k; it = Object.assign({}, it, { id: "own" }); S.over = false; P = k ? ["What a", A] : ["What a"]; title(GAMES[2], ""); panel.querySelector(".task").innerHTML = "<b>Your own firework! Tap a word!</b><small>你自己的烟花！点一个词，选什么都对！</small>"; note(""); in28("se", ""); in28("bg", ngt64() + gAt(330, 330, 0.62, hum64({ hat: tre64h(), look: [0, 0.8] })) + [230, 442, 500].map(function (x, i) { return gAt(x, -28, 1, hsk64(0, i)); }).join("") + '<path d="M0 250 H600 V330 H0Z" fill="#3A3560"/><path d="M0 250 H600"' + s19("#1E1A3A", 5) + "/>" + trk64() + gAt(568, 250, 0.5, fr59("Bolt", {}))); tray([]); O = D.F[k]; X = [120, 300, 480]; Y = 286; O.forEach(function (w, i) { in28("p" + i, brl64(w, 140) + hitAt(0, 0, 150, 78)); pos40("p" + i, X[i], Y, 1); }); S.busy = false; rk({ hi: 1 }); S.free = 1; say(k ? "fin3b" : "fin3"); } 
    [0, 1, 2].forEach(function (i) { $("p" + i).addEventListener("click", function () { if (!S.free || S.busy || locked() || my !== run) return; S.busy = true; S.free = 0; hush(); var w = O[i], k = fs; $("sv").appendChild($("p" + i)); SFX.pop39(); run37(T(430), function (v) { $("p" + i) && $("p" + i).setAttribute("transform", "translate(" + mix47(X[i], RX64[k + 1], v) + " " + mix47(286, 168, v) + ") rotate(" + 360 * v + ") scale(" + mix47(1, 0.8, v) + ")"); }, function () { SFX.clk61(); in28("p" + i, ""); if (!k) { A = w; return own(1); } N = w; P = ["What a", A, N]; O = []; tray([]); show1(); }); }); });
    function show1() {
      S.busy = true; run37(T(700), function (v) { rk({ spark: 1 - v }); }, function () { SFX.zoom40(); SFX.whoosh(); run37(T(900), function (v) { var e = v * v; rk({ fire: 1, dx: 60 * v + 260 * e, dy: -60 * v - 330 * e, a: -62 * Math.min(1, v * 1.7) }); }, function () {
        in28("rk", ""); SFX.bang40(); SFX.ex64(); my17.fw = [A, N]; in28("bg", sky64([210, 420, 520].map(hsk64).join("")) + '<g id="pc"></g>' + gAt(66, 326, 0.42, hum64({ sit: 1, hat: tre64h(), look: [1, -1], L: [-19, -130], R: [19, -130] })) + fr64("Mia", 130, 322, { up: 1, f: "laugh" }) + fr64("Bolt", 560, 318)); in28("se", snt64(P.concat(["!"]), 300, 62, { c: WHA64, k: "exc", pop: 1 })); confetti(40); var w = wait60(2, function () { later(done, T(500)); }); say("o_" + A + "_" + N, w);
        run37(T(900), function (v) { in28("fx", brs64(300, 180, v, 1.1)); in28("pc", '<g transform="translate(' + (300 - 300 * es39(v)).toFixed(1) + " " + (200 - 200 * es39(v)).toFixed(1) + ") scale(" + es39(Math.max(0.02, v)).toFixed(3) + ')">' + own64(A, N, 0) + "</g>"); }, function () { SFX.cheer(); in28("fx", ""); run37(T(2600), function (v) { in28("pc", own64(A, N, v)); }, w); }); }); });
    }
    pn31("<b>Load the words into the rocket!</b>", "按顺序点词，把它们装进火箭！图纸上画着要放的烟花。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say(it.id === "own" ? "fin3" : "q3_" + it.id); });
    var can0 = function () { return can28(my, S); };
    window.__c = function () { return { can: can0(), X: X, Y: X.map(function () { return Y; }), O: O, w: S.free ? O[0] : it.P[P.length], r: S.free ? 4 : r, st: P.length, over: S.over, id: it.id, free: !!S.free, n: "q3_" + it.id }; };
    it = R3[r]; item();
  }
  function open3g64(cb) {
    var P = ["", "", ""]; world(ngt64() + gAt(330, 330, 0.62, hum64({ hat: tre64h(), look: [0, 0.8] })) + [230, 442, 500].map(function (x, i) { return gAt(x, -28, 1, hsk64(0, i)); }).join("") + '<path d="M0 250 H600 V330 H0Z" fill="#3A3560"/><path d="M0 250 H600"' + s19("#1E1A3A", 5) + "/>" + trk64() + gAt(568, 250, 0.5, fr59("Bolt", {})) + '<g id="rk"></g>' + lay59(["fx", "fy", "hd", "st"])); in28("st", bar64(8)); SFX.eng62();
    run37(T(1200), function (v) { in28("rk", gAt(300 + 420 * (1 - es39(v)), 168, 1, rkt64(P, 0))); }); opn60("i3", 2, [[1600, function () { in28("fx", [130, 300, 470].map(function (x) { return gAt(x, 286, 1, brl64("", 120)); }).join("")); }], [2300, function () { hnd60(140, 280); }], [4300, function () { SFX.ex64(); in28("fy", frw64(120, 90, "#E5324E", 1.2) + frw64(480, 80, "#4FBF7A", 1.2)); }]], cb);
  }
