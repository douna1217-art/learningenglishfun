  /* ================= game 2: The Shop Elevator. Everybody shows the first steps again and again: the way they walk is the question ================= */
  // the ways: [from x, y, to x, y, looks to the left, target x]. In: from the shop into the elevator; out: from the elevator into the shop
  var WY91 = { inL: [66, 314, 222, 224, 0, 104], inR: [534, 314, 380, 224, 1, 496], outL: [222, 224, 66, 314, 1, 176], outR: [382, 224, 534, 314, 0, 452], outA: [292, 226, 356, 326, 0, 300], outB: [312, 226, 244, 326, 1, 340], outC: [300, 224, 330, 326, 0, 300] };
  var LV91 = [{ bear: "inL", cat: "outR", dog: "outA" }, { bear: "outC", frog: "inL", penguin: "inR" }, { rabbit: "inR", frog: "outL", penguin: "outB" }];
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g91(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = [], M = {}, L = null;
    world('<g pointer-events="none"><g id="fl"></g><clipPath id="lfc"><rect x="150" y="40" width="300" height="205"/></clipPath><g clip-path="url(#lfc)"><g id="inn"></g></g><g id="dr"></g><g id="out"></g></g>' + hits69(3) + lay59(["fx", "st", "sf"])); in28("inn", lay59(["sp2", "sp0", "sp1", "p2", "p0", "p1"])); in28("st", bar69(r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    // back lane first, so that who stands in front is drawn last
    var P = {};
    function lay() { return it.A.slice().sort(function (a, b) { return M[a][3] - M[b][3]; }); }
    function at(w, x, y, dy, rot, flip) { P[w] = [x, y]; mv73("s" + S.g[w], x, y - 2, dep91(y)); mv73(S.g[w], x, y + (dy || 0), dep91(y), rot || 0, flip === undefined ? M[w][4] : flip); }
    function on(w, u, dy) { var m = M[w]; at(w, mix47(m[0], m[2], u), mix47(m[1], m[3], u), dy); }
    // who is in the elevator stands behind the doors, who is in the shop in front of them
    function side(w, inn) { var b = $(inn ? "inn" : "out"); ["s" + S.g[w], S.g[w]].forEach(function (k) { var e = $(k); if (e && e.parentNode !== b) b.appendChild(e); }); }
    function door(a, b, ms, cb) { SFX.whoosh(); run37(T(ms), function (u) { in28("dr", lfd91(mix47(a, b, es39(u)))); }, cb); }
    function fig(w, h) { in28(S.g[w], h); in28("s" + S.g[w], h ? sdw91(w) : ""); }
    function item() {
      it = R2[r]; r = ["ground", "one", "two"].indexOf(it.id); miss = false; title(GAMES[1], (r + 1) + " / 3"); note(""); in28("fx", ""); in28("fl", flo91(r, 1)); mv73("fl", 0, 0, 1); M = {}; S.g = {}; it.A.forEach(function (w) { M[w] = WY91[LV91[r][w]]; }); X = it.A.map(function (w) { return M[w][5]; }); Y = X.map(function () { return 246; });
      lay().forEach(function (w, i) { S.g[w] = "p" + ["2", "0", "1"][i]; }); it.A.forEach(function (w, i) { in28("t" + i, hitAt(X[i], Y[i], 150, 170)); }); S.X = X; S.Y = Y; in28("dr", lfd91(0));
      lay().forEach(function (w) { side(w, !isIn(w)); fig(w, stn91(w)); on(w, 0); }); door(0, 1, 600, function () { SFX.bel57(0.2); ask(); });
    }
    // the first steps again and again: over the edge of the elevator and back
    function steps() {
      it.A.forEach(function (w) { side(w, !isIn(w)); fig(w, wlk91(w)); on(w, 0); }); if (L) L.on = 0;
      L = lop55(function (g, h) { if (!$("p0")) { h.on = 0; return; } it.A.forEach(function (w, i) { var t = (g + i * 260) % 2200, e = isIn(w) ? 0.8 : 0.52, v = t < 1400 ? e * t / 1400 : t < 1700 ? e : e * (1 - es39((t - 1700) / 500)); side(w, isIn(w) ? false : mix47(M[w][1], M[w][3], v) < 238); on(w, v, t > 1700 ? -14 * Math.sin((t - 1700) / 500 * 3.14) : 0); }); });
    }
    function ask() { steps(); S.busy = false; ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap91(); if (L) L.on = 0; it.A[i] === it.w ? right(i) : wrong(it.A[i]); }
    function isIn(w) { return LV91[r][w].slice(0, 2) === "in"; }
    function walk(w, ms, cb) { var m = M[w], a = P[w], u0 = a ? (a[1] - m[1]) / (m[3] - m[1]) : 0, b = 0; run37(T(ms), function (u) { var v = mix47(u0, 1, u); on(w, v); side(w, mix47(m[1], m[3], v) < 238); if (!b && u > 0.55) { b = 1; isIn(w) ? SFX.plp91() : SFX.pop91(); } }, cb); }
    // the wrong friend really goes in or out, everybody is surprised and sits down on the floor
    function wrong(w) {
      miss = true; no69(); var go = 1, O = it.A.filter(function (z) { return z !== w; });
      walk(w, 620, function () {
        SFX.boi55(); in28("fx", [[-60, 0], [60, 0], [0, -14]].map(function (p) { return shn69(300 + p[0], 112 + p[1]); }).join("")); O.forEach(function (z) { on(z, 0); side(z, !isIn(z)); }); it.A.forEach(function (z) { fig(z, sit91(z)); S[z] = P[z].slice(); });
        lop55(function (g, h) { if (!go || !$("p0")) { h.on = 0; return; } if (g > 900) in28("fx", ""); var q = Math.max(0, 1 - g / 700); it.A.forEach(function (z, i) { at(z, S[z][0], S[z][1], -14 * Math.abs(Math.sin(g / 110)) * q, 4 * Math.sin(g / 260 + i), 0); }); }); later(function () { SFX.gig55(); }, T(700));
        say(it.X[w], function () { go = 0; in28("fx", ""); SFX.whoosh(); ask(); });
      });
    }
    function right(i) {
      var n = wait60(3, up), w = it.w, o = it.A.filter(function (z) { return z !== w; }), end = function (z) { fig(z, stn91(z)); at(z, M[z][2], M[z][3], 0, 0, 0); }; mark(!miss, rcq55(it, "ps-"));
      walk(w, 700, function () { yes91(it); confetti(14); SFX.chime(); in28("fx", tag91(it, 300, 92, 0.72)); say("a2_" + it.id, n); fst69(r, X[i], Y[i], n); end(w); later(function () { walk(o[0], 700, function () { end(o[0]); }); walk(o[1], 760, function () { end(o[1]); later(n, T(300)); }); }, T(600)); });
    }
    // the doors close, the elevator goes up: the floor goes down with everybody who is out, and the doors open on the next floor
    function up() {
      in28("fx", ""); var out = it.A.filter(function (w) { return !isIn(w); });
      door(1, 0, 600, function () {
        it.A.forEach(function (w) { if (isIn(w)) fig(w, ""); }); in28("dr", ""); in28("fl", flo91(r, 1) + lfd91(0) + gAt(0, -334, 1, '<g id="nf">' + flo91(r + 1, 0) + lfd91(0) + "</g>")); SFX.ele91(); out.forEach(function (w) { S[w] = P[w].slice(); });
        run37(T(1500), function (u) { var d = 334 * es39(u); mv73("fl", 0, d, 1); out.forEach(function (w) { mv73(S.g[w], S[w][0], S[w][1] + d, dep91(S[w][1])); mv73("s" + S.g[w], S[w][0], S[w][1] + d - 2, dep91(S[w][1])); }); }, function () { SFX.bel57(0.2); in28("nf", flo91(r + 1, 1) + lfd91(0)); [0, SFX.mbx91, SFX.toot69 || SFX.hrn55, SFX.pip57][r + 1](); SFX.chime(); out.forEach(function (w) { fig(w, ""); }); later(next, T(800)); });
      });
    }
    function next() { r++; r < R2.length ? item() : last(); }
    // Rabbit is at the top, and there stands the camera
    function last() {
      S.busy = S.over = true; if (L) L.on = 0; in28("fl", flo91(3, 1)); mv73("fl", 0, 0, 1); ["p0", "p1", "p2", "sp0", "sp1", "sp2", "fx"].forEach(function (k) { in28(k, ""); }); in28("dr", lfd91(0)); $("inn").appendChild($("sp0")); $("inn").appendChild($("p0")); in28("p0", act72("wave", "rabbit", { bare: 1 })); in28("sp0", sdw91("rabbit")); mv73("p0", 330, 224, dep91(224)); mv73("sp0", 330, 222, dep91(224));
      door(0, 1, 600, function () { SFX.fanfare(); confetti(30); SFX.pip57(); in28("p0", wlk91("rabbit")); run37(T(1500), function (u) { var x = mix47(330, 440, u), y = mix47(224, 318, u); if (y > 238 && $("p0").parentNode !== $("out")) { $("out").appendChild($("sp0")); $("out").appendChild($("p0")); } mv73("p0", x, y, dep91(y)); mv73("sp0", x, y - 2, dep91(y)); }, function () { in28("p0", act72("clap", "rabbit", { bare: 1 })); SFX.pip57(); }); }); say("fin2", function () { later(done, T(500)); });
    }
    pnl69("听一听，点一点一个小伙伴！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__b = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function stn91(w) { return w === "bear" || w === "rabbit" ? act72("stand", w, { bare: 1, still: 1 }) : w === "frog" ? gAt(0, 0, 1.1, ani76("frog", "stand", { still: 1 })) : w === "penguin" ? gAt(0, 0, 0.92, act74("penguin", "stand", { still: 1 })) : gAt(0, 0, 0.92, sit46(w, {})); }
  function open2g91(cb) {
    world('<g pointer-events="none">' + flo91(0, 1) + '<g id="dr">' + lfd91(0) + "</g></g>" + lay59(["ky", "p0", "p1", "p2", "p3", "st"])); in28("st", bar69(3)); in28("p0", [["bear", 74, 316], ["cat", 196, 318], ["dog", 404, 318], ["rabbit", 526, 316]].map(function (q) { return gAt(q[1], q[2] - 2, 1, sdw91(q[0])) + gAt(q[1], q[2], 1, q[0] === "bear" || q[0] === "rabbit" ? act72("wave", q[0], { bare: 1 }) : gAt(0, 0, 0.92, sit46(q[0], {}))); }).join(""));
    opn60("i2", 1, [[1300, function () { SFX.bel57(0.2); run37(T(700), function (u) { in28("dr", lfd91(es39(u))); }); }]], cb);
  }
