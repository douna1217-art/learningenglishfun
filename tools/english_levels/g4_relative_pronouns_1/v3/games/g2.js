  /* ================= game 2: One Chair! Bolt calls; everybody who fits comes ================= */
  var N24 = ["Mia", "Kim", "Ben", "Lily", "Leo", "Ava"], S24 = 0.84, Y24 = 288, CH4 = 470;
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g4(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, V = {}, cup = 0, C5 = null, O = [], ch = { r: 0 }, cold = 0, call = 0;
    function room() {
      world('<g pointer-events="none">' + bg24() + '<g id="es"></g><g id="nm">' + N24.map(function (w) { var a = wd20(w, 27) + 8; return R30(X24[w] - a / 2, 296, a, 29, 7, "#fff", K19, 2.6) + tt9(w, X24[w], 320, 27, K19, 700); }).join("") + '</g><g id="bo"></g><g id="ch"></g><g id="tb"></g>' + N24.map(function (w) { return '<g id="k' + w + '"></g>'; }).join("") + '<g id="fx"></g></g>');
      in28("es", at4(34, Y24, eas4(), 1.02)); N24.forEach(function (w) { V[w] = { x: X24[w], m: "std", u: 0 }; });
      mov4(function (u) {
        N24.forEach(function (w, i) { var v = V[w], h = v.m === "std" ? std4(w, u + i * 0.2) : v.m === "go" ? wlk4(w, v.u, 0) : v.m === "back" ? wlk4(w, v.u, 1) : v.m === "sit" ? sit4(w, u, v.eat ? { R: [30, -58 - 14 * Math.abs(sn4(u, 0.8))], face: sn4(u, 0.8) > 0.4 ? "o" : "joy" } : {}) + (v.eat ? at4(30, -58 - 14 * Math.abs(sn4(u, 0.8)), '<path d="M0 0 L-12 -10"' + s19("#8A96B0", 6) + "/>") : "") : fr4(w, mix4(K24[w], { face: "joy", L: [-36, -84 + 8 * sn4(u, 3)], R: [36, -84 - 8 * sn4(u, 3)] })); in28("k" + w, at4(v.x, (v.y || Y24), h, S24, v.r || 0)); });
        in28("tb", at4(540, 300, tab4(), 0.95) + at4(536, 250, sou4(u, cold), 0.8)); in28("bo", at4(520, 262, bolt4({ L: call ? [-44, -112] : [-30, -52], R: [52, -140], face: call ? "joy" : "" }), 0.6) + (it ? at4(551, 164, sig4(it.f, 96), 1, 1.5 * sn4(u)) : "") + (call ? at4(488, 186, thg4("speaker"), 0.72, 0, 1) + '<path transform="translate(-36 0)"  d="M494 176 L480 170 M490 188 L474 188 M494 200 L480 206"' + s19("#E5486A", 5) + "/>" : "")); in28("ch", '<g transform="rotate(' + (-ch.r).toFixed(1) + " " + (CH4 - 22) + " " + Y24 + ')">' + at4(CH4, Y24, chr4(), 0.92) + "</g>");
      });
    }
    // the friends W walk to the chair or back
    function walk(W, back, cb) { if (!W.length) return later(cb, T(300)); SFX.step4(); var A = W.map(function (w) { return V[w].x; }); W.forEach(function (w) { V[w].m = back ? "back" : "go"; V[w].r = 0; V[w].y = 0; }); run106(T(1300), function (u) { W.forEach(function (w, i) { V[w].x = mix47(A[i], back ? X24[w] : CH4 - 6 - i * 40, u); V[w].u = u * 2.5 + i * 0.3; }); }, function () { if (back) W.forEach(function (w) { V[w].m = "std"; }); cb(); }); }
    function item() {
      it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / 5"); cold = 0; if (r === 4) five();
      O = shuffle([0, 1, 2]); if (O[0] === 0 && r % 2) O.push(O.shift());
      pnl4(r < 4 ? "<b>Call only " + it.f + "!</b>" : "<b>Ask for this cup!</b>", r < 4 ? "Bolt 该喊哪一句，才会只来一个人？" : "图里的杯子只有一个。Bolt 该怎么说？", (it.pre ? '<div class="pre4">' + it.pre + "…</div>" : "") + '<div class="op4">' + O.map(function (o, i) { return '<button id="q' + i + '">📣 ' + (it.pre ? "… " : "") + it.O[o][0] + "</button>"; }).join("") + "</div>", my, S); O.forEach(function (o, i) { $("q" + i).onclick = function () { pick(i, o); }; }); ask4(my, S, "q2_" + it.n);
    }
    function pick(i, o) {
      if (!can28(my, S)) return; S.busy = true; hush(); S.tk++; note(""); SFX.tap(); $("q" + i).className = "now"; call = 1; if (r === 4) return cups(i, o);
      var W = it.O[o][1]; say("c2_" + it.n + o, function () { call = 0; walk(W, 0, function () { o ? W.length > 1 ? fall(i, o, W) : W.length ? alone(i, o, W[0]) : empty(i, o) : right(i, W[0]); }); });
    }
    function end(i) { if ($("q" + i)) $("q" + i).className = "no"; ask4(my, S, "q2_" + it.n); }
    function seat(w, k, n) { V[w].m = "sit"; V[w].x = CH4 + (n > 1 ? (k - (n - 1) / 2) * 25 : 0); V[w].y = Y24 - 3; }
    // too many on one chair: it tips over, they laugh and walk back
    function fall(i, o, W) {
      miss = true; W.forEach(function (w, k) { seat(w, k, W.length); }); SFX.boing(); later(function () {
        SFX.gig55(); run106(T(500), function (u) { ch.r = 82 * u * u; W.forEach(function (w, k) { V[w].x = mix47(CH4 + (k - 1) * 22, CH4 - 50 - k * 66, u); V[w].y = Y24 - 40 * Math.sin(u * 3.14); V[w].r = -78 * u; }); }, function () { SFX.bom57(); W.forEach(function (w) { V[w].m = "lie"; }); no4("n2_" + it.n + o); say("n2_" + it.n + o, function () { run106(T(300), function (u) { ch.r = 82 * (1 - u); W.forEach(function (w) { V[w].r = -78 * (1 - u); }); }, function () { walk(W, 1, function () { end(i); }); }); }); });
      }, T(550));
    }
    function alone(i, o, w) { miss = true; seat(w, 0, 1); SFX.boing(); no4("n2_" + it.n + o); say("n2_" + it.n + o, function () { walk([w], 1, function () { end(i); }); }); }
    function empty(i, o) { miss = true; cold = 1; SFX.ice57(); no4("n2_" + it.n + o); say("n2_" + it.n + o, function () { cold = 0; end(i); }); }
    function ex() { return rc4(it.id, "b", r < 4 ? it.n === 4 ? "Which friend is Kim? Kim wears a red hat and glasses. The girl who wears a red hat and..." : "Call only " + it.f + "! " + ["Kim, Ben, and Ava wear red hats. Ben is a boy.", "Kim and Ava wear red hats. Leo and Ava are reading. Leo is a boy.", "Mia, Kim, and Leo wear glasses. Mia is painting."][r] : "Two cups are blue. One blue cup has a star, and one red cup has a crack. Which words name only one blue cup?", it.O.map(function (q) { return q[0]; }), it.O[0][0], "The words must fit only one."); }
    function ok(i) { mark(!miss, ex()); $("q" + i).className = "yes"; SFX.ding(); confetti(20); note('<span class="ok">✓</span>'); }
    function next() { r++; r < 5 ? item() : last(); }
    function right(i, w) { ok(i); seat(w, 0, 1); later(function () { V[w].eat = 1; SFX.slp4(); later(SFX.slp4, T(900)); later(function () { V[w].eat = 0; r === 3 ? next() : walk([w], 1, next); }, T(1900)); }, T(400)); }
    /* the last call: five cups on a shelf; X = where they stand, the tray is on the right */
    function five() {
      C5 = [["#4FA3F0", { star: 1 }], ["#4FA3F0", {}], ["#E5533D", { crack: 1 }], ["#5DB85A", {}], ["#FFD84D", { stripe: 1 }]]; cup = [3, 1, 4, 0, 2].map(function (k, i) { return [k, 54 + i * 76]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (q) { return { x: q[1], x0: q[1], y: 238 }; }); S.leak = 0;
      world('<g pointer-events="none">' + bg24() + '<g id="bo"></g>' + R30(-6, 238, 612, 18, 4, "#C98A45", K19, 5) + R30(8, 256, 584, 80, 0, "#B5763A", K19, 5) + '<path d="M200 256 V330 M400 256 V330"' + s19("#8A5A20", 4) + "/>" + R30(396, 230, 96, 10, 5, "#8FA0BA", K19, 4) + '<g id="cu"></g></g>');
      mov4(function (u) { in28("bo", at4(522, 252, bolt4({ L: [-40, -60], R: [36, -158], face: S.leak ? "sad" : call || S.drk ? "joy" : "" }), 0.86) + at4(552, 92, sig4("cup", 86), 1) + (call ? at4(474, 164, thg4("speaker"), 0.86, 0, 1) : "")); in28("cu", C5.map(function (c, i) { var q = cup[i]; return at4(q.x, q.y, mug4(c[0], c[1]), 1.05, S.leak && i === 2 ? 3 * sn4(u, 4) : 0); }).join("") + (S.leak ? '<ellipse cx="' + cup[2].x + '" cy="244" rx="' + Math.min(78, 20 + 60 * S.leak) + '" ry="9" fill="#F2843C"' + s19(K19, 3) + "/>" + fal4(cup[2].x - 60, 252, -4, 324, u, "#F2843C") + fal4(cup[2].x + 58, 252, 4, 324, u + 0.13, "#F2843C") + fal4(cup[2].x - 6, 214, -10, 238, u, "#F2843C") : "")); });
    }
    function cups(i, o) {
      var W = it.O[o][1]; say("c2_" + it.n + o, function () { call = 0; SFX.sld57(); run106(T(1000), function (u) { W.forEach(function (c, k) { cup[c].x = mix47(cup[c].x0, W.length > 1 ? 424 + k * 48 : 444, es39(u)); cup[c].y = 238 - 8 * Math.min(1, u * 5) - 46 * Math.sin(u * 3.14); }); }, function () {
        if (!o) { ok(i); S.drk = 1; SFX.slp4(); return later(next, T(1500)); } miss = true; SFX.ice57(); if (W[0] === 2) { S.leak = 0.9; SFX.drip4(); } no4("n2_" + it.n + o); say("n2_" + it.n + o, function () { S.leak = 0; run106(T(700), function (u) { W.forEach(function (c, k) { cup[c].x = mix47(W.length > 1 ? 424 + k * 48 : 444, cup[c].x0, es39(u)); cup[c].y = 238 - 46 * Math.sin(u * 3.14); }); }, function () { end(i); }); });
      }); });
    }
    function last() { S.over = true; H4 = null; SFX.fanfare(); confetti(40); later(done, T(1200)); }
    room(); H4 = function () { return it ? hk4(2, r, my, S, it.id, 0, O.map(function (o, i) { return [it.O[o][0], !o, "q" + i]; })) : null; }; if (r === 4) { it = R2[4]; } item();
  }
  function bg24() { return R30(0, 0, 600, 240, 0, "#DDF3E4") + '<path d="M50 0 V238 M150 0 V238 M250 0 V238 M350 0 V238 M450 0 V238 M550 0 V238"' + s19("#C6E6D0", 4) + "/>" + R30(210, 26, 150, 100, 8, "#9BDCFF", "#8A5A20", 7) + '<circle cx="322" cy="58" r="15" fill="#FFD84D"/><path d="M214 122 Q250 92 285 114 Q320 90 356 118 V122Z" fill="#7CC96B"/><path d="M285 26 V126"' + s19("#8A5A20", 5) + "/>" + R30(30, 44, 130, 12, 4, "#C98A45", "#8A5A20", 4) + at4(60, 44, thg4("bowl"), 0.6) + at4(124, 44, thg4("plant"), 0.55) + R30(0, 238, 600, 92, 0, "#E9C48F") + '<path d="M0 238 H600"' + s19("#8A5A20", 6) + "/>"; }
  var open2g4 = opn4("i2", 1, function () { return bg24() + at4(470, 312, chr4(), 1.1); }, function (u) { in28("o0", at4(180, 316, bolt4({ L: [-50, -14], R: [60, -62], face: "joy" }), 1.1)); in28("o1", at4(310, 312, tab4(), 1.5) + at4(310, 234, sou4(u), 1.25)); in28("o2", '<path d="M246 246 L300 182"' + s19("#8A96B0", 7) + "/>"); });
