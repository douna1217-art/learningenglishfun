  /* ================= game 2: The Shop Lift. Everybody shows the first steps again and again: the way they walk is the question ================= */
  // the ways: [feet y, first x, x with one foot over the edge, x at the end, looks to the left, target x, target y]
  var WY91 = { inL: [316, 62, 124, 256, 0, 98, 250], inR: [262, 536, 450, 346, 1, 490, 200], outB: [200, 276, 212, 112, 1, 238, 110], outF: [316, 262, 174, 58, 1, 214, 260], outR: [262, 330, 412, 528, 0, 376, 200] };
  var LV91 = [{ bear: "inL", cat: "outB", dog: "outR" }, { bear: "outB", frog: "inL", penguin: "inR" }, { rabbit: "inR", frog: "outB", penguin: "outF" }];
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g91(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = [], M = {}, L = null;
    world('<g pointer-events="none"><g id="fl"></g><g id="li">' + lft91() + "</g></g>" + lay59(["sp2", "sp0", "sp1", "p2", "p0", "p1"]) + hits69(3) + lay59(["fx", "st", "sf"])); in28("st", bar69(r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    // back lane first, so that who stands in front is drawn last
    function lay() { return it.A.slice().sort(function (a, b) { return M[a][0] - M[b][0]; }); }
    function at(w, x, dy, rot, flip, rise) { mv73("s" + S.g[w], x, M[w][0] + (rise || 0) - 2, dep91(M[w][0])); mv73(S.g[w], x, M[w][0] + (dy || 0) + (rise || 0), dep91(M[w][0]), rot || 0, flip === undefined ? M[w][4] : flip); }
    function fig(w, h) { in28(S.g[w], h); in28("s" + S.g[w], h ? sdw91(w) : ""); }
    function item() {
      it = R2[r]; r = ["ground", "one", "two"].indexOf(it.id); miss = false; title(GAMES[1], (r + 1) + " / 3"); note(""); in28("fx", ""); in28("fl", flo91(r, 1)); mv73("fl", 0, 0, 1); M = {}; S.g = {}; it.A.forEach(function (w) { M[w] = WY91[LV91[r][w]]; }); X = it.A.map(function (w) { return M[w][5]; }); Y = it.A.map(function (w) { return M[w][6]; });
      lay().forEach(function (w, i) { S.g[w] = "p" + ["2", "0", "1"][i]; }); it.A.forEach(function (w, i) { in28("t" + i, hitAt(X[i], Y[i], 176, 148)); }); S.X = X; S.Y = Y; ask();
    }
    function steps() {
      it.A.forEach(function (w) { fig(w, wlk91(w)); at(w, M[w][1]); }); if (L) L.on = 0;
      L = lop55(function (g, h) { if (!$("p0")) { h.on = 0; return; } it.A.forEach(function (w, i) { var t = (g + i * 260) % 2000, m = M[w]; if (t < 1300) at(w, mix47(m[1], m[2], t / 1300)); else if (t < 1560) at(w, m[2]); else { var u = (t - 1560) / 440; at(w, mix47(m[2], m[1], es39(u)), -16 * Math.sin(u * 3.14)); } }); });
    }
    function ask() { steps(); S.busy = false; ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap91(); if (L) L.on = 0; it.A[i] === it.w ? right(i) : wrong(it.A[i]); }
    function isIn(w) { return LV91[r][w].slice(0, 2) === "in"; }
    function walk(w, ms, cb) { var m = M[w], e = $(S.g[w]), a = e && /translate\(([-\d.]+)/.exec(e.getAttribute("transform")), x = a ? +a[1] : m[2], b = 0; run37(T(ms), function (u) { at(w, mix47(x, m[3], u)); if (!b && u > 0.55) { b = 1; isIn(w) ? SFX.plp91() : SFX.pop91(); } }, cb); }
    // the wrong friend really goes in or out, turns round, the tummies bump, everybody sits on the floor
    function wrong(w) {
      miss = true; no69(); var on = 1, O = it.A.filter(function (z) { return z !== w; });
      walk(w, 620, function () {
        SFX.whoosh(); run37(T(300), function (u) { at(w, mix47(M[w][3], mix47(M[w][3], M[w][2], 0.5), u), 0, 0, M[w][4] ? 0 : 1); }, function () { SFX.boi55(); in28("fx", [[-26, 0], [26, 0], [0, -20]].map(function (p) { return shn69(300 + p[0] * 3, 120 + p[1]); }).join("")); it.A.forEach(function (z) { fig(z, sit91(z)); var x = z === w ? M[w][3] : M[z][1]; S[z] = x; at(z, x, 0, 0, 0); });
          lop55(function (g, h) { if (!on || !$("p0")) { h.on = 0; return; } if (g > 900) in28("fx", ""); var q = Math.max(0, 1 - g / 700); it.A.forEach(function (z, i) { at(z, S[z], -14 * Math.abs(Math.sin(g / 110)) * q, 4 * Math.sin(g / 260 + i), 0); }); }); later(function () { SFX.gig55(); }, T(700)); });
        say(it.X[w], function () { on = 0; in28("fx", ""); SFX.whoosh(); ask(); });
      });
    }
    function right(i) {
      var n = wait60(3, up), w = it.w, o = it.A.filter(function (z) { return z !== w; }); mark(!miss, rcq55(it, "ps-"));
      walk(w, 560, function () { yes91(it); confetti(14); SFX.chime(); in28("fx", tag91(it, 300, 52, 0.8)); say("a2_" + it.id, n); fst69(r, X[i], Y[i], n); fig(w, stn91(w)); at(w, M[w][3], 0, 0, 0); later(function () { walk(o[0], 700, function () { fig(o[0], stn91(o[0])); at(o[0], M[o[0]][3], 0, 0, 0); }); walk(o[1], 760, function () { fig(o[1], stn91(o[1])); at(o[1], M[o[1]][3], 0, 0, 0); later(n, T(300)); }); }, T(600)); });
    }
    // the lift goes up: the floor goes down with everybody who is out
    function up() {
      in28("fx", ""); var out = it.A.filter(function (w) { return !isIn(w); }), P = $("fl"); if (P) P.innerHTML = '<g>' + flo91(r, 1) + "</g>" + gAt(0, -334, 1, '<g id="nf">' + flo91(r + 1, 0) + "</g>"); SFX.ele91();
      run37(T(1500), function (u) { var d = 334 * es39(u); mv73("fl", 0, d, 1); out.forEach(function (w) { at(w, M[w][3], 0, 0, 0, d); }); }, function () { SFX.bel57(0.2); in28("nf", flo91(r + 1, 1)); [0, SFX.mbx91, SFX.toot69 || SFX.hrn55, SFX.pip57][r + 1](); SFX.chime(); out.forEach(function (w) { fig(w, ""); }); later(next, T(1000)); });
    }
    function next() { r++; r < R2.length ? item() : last(); }
    // Rabbit is at the top, and there stands the camera
    function last() {
      S.busy = S.over = true; if (L) L.on = 0; in28("fl", flo91(3, 1)); mv73("fl", 0, 0, 1); ["p0", "p1", "p2", "sp0", "sp1", "sp2", "fx"].forEach(function (k) { in28(k, ""); }); in28("p0", wlk91("rabbit")); SFX.fanfare(); confetti(30); SFX.pip57(); in28("sp0", sdw91("rabbit")); mv73("p0", 346, 262, 0.92); mv73("sp0", 346, 260, 0.92); run37(T(1400), function (u) { var x = mix47(346, 440, es39(u)), y = mix47(262, 312, u); mv73("p0", x, y, dep91(y)); mv73("sp0", x, y - 2, dep91(y)); }, function () { in28("p0", act72("clap", "rabbit", { bare: 1 })); SFX.pip57(); }); say("fin2", function () { later(done, T(500)); });
    }
    pnl69("听一听，点一点一个小伙伴！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__b = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function stn91(w) { return w === "bear" || w === "rabbit" ? act72("stand", w, { bare: 1, still: 1 }) : w === "frog" ? gAt(0, 0, 1.1, ani76("frog", "stand", { still: 1 })) : w === "penguin" ? gAt(0, 0, 0.92, act74("penguin", "stand", { still: 1 })) : gAt(0, 0, 0.92, sit46(w, {})); }
  function open2g91(cb) {
    world('<g pointer-events="none">' + flo91(0, 1) + lft91() + "</g>" + lay59(["ky", "p0", "p1", "p2", "p3", "st"])); in28("st", bar69(3)); in28("p0", [["bear", 74, 316], ["cat", 254, 310], ["dog", 352, 310], ["rabbit", 520, 316]].map(function (q) { return gAt(q[1], q[2] - 2, 1, sdw91(q[0])) + gAt(q[1], q[2], 1, q[0] === "bear" || q[0] === "rabbit" ? act72("wave", q[0], { bare: 1 }) : gAt(0, 0, 0.92, sit46(q[0], {}))); }).join(""));
    opn60("i2", 1, [[1300, function () { SFX.bel57(0.2); }]], cb);
  }
