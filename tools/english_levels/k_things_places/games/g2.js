  /* ================= game 2: Bus Driver. The bus goes to the place, and the place wakes up ================= */
  function awk71(n) { return ["school", "home", "park"].slice(0, n); }
  // the four places, the ones that are awake move (a few pictures a second)
  function liv71(y, W) { var l = -999; function d(t) { TW71.forEach(function (w, i) { var on = W.indexOf(w) >= 0; if (t === 0 || on) in28("p" + i, gAt(TX71[i], y, TK71, plc71(w, on, t / 1000))); }); } d(0); lop55(function (g) { if (g - l < 70) return; l = g; d(g || 1); }); return d; }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g71(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, W = awk71(r), x = r ? TX71[TW71.indexOf(R2[r - 1].id)] : 76, f = 1, go = 0, hold = 0, off = 0, x0 = x, hat = "", hy = 0, lx = x, hon = 0;
    world('<g pointer-events="none">' + twn71(228, 1) + "</g>" + lay59(["p0", "p1", "p2", "p3", "bs", "fx"]) + hits69(4) + '<g id="en" class="tapc" style="touch-action:none;cursor:grab"></g>' + lay59(["st", "sf"])); in28("st", bar69(3 + r)); liv71(228, W);
    TX71.forEach(function (q, i) { in28("t" + i, hitAt(q, 142, 149, 180)); ends37("t", i, function () { if (can28(my, S) && !hold) stop(i); }); });
    function drw() { in28("bs", '<g transform="translate(' + x.toFixed(1) + " " + (318 - (go ? 1.5 + 1.5 * Math.sin(x / 7) : 0)).toFixed(1) + ') scale(0.8)">' + (hat ? gAt(-10, -96 - hy, 1, hat) : "") + '<g transform="scale(' + f + ' 1)">' + bus70({ ted: 1, run: go, lit: go }) + "</g></g>"); }
    function grab() { in28("en", S.busy ? "" : hitAt(Math.max(84, Math.min(516, x)), 280, 168, 100)); }
    function roll(b, cb) { var a = x; if (Math.abs(b - a) > 3) f = b < a ? -1 : 1; go = 1; SFX.eng71(); run37(T(Math.max(260, Math.min(1200, Math.abs(b - a) * 2.8))), function (v) { x = mix47(a, b, es39(v)); drw(); }, function () { go = 0; drw(); cb(); }); }
    function item() { it = R2[r]; miss = false; x0 = x; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fx", ""); drw(); ask(); }
    function ask() { S.busy = false; grab(); ask69(my, S, "q2_" + it.id); }
    // drag the bus: only the place where it is let go counts
    drag60("en", function (px) { if (!can28(my, S)) return false; hold = 1; off = x - px; lx = hon = x; }, function (px) { if (!hold || !can28(my, S)) return; var n = Math.max(40, Math.min(560, px + off)); if (Math.abs(n - x) > 1) f = n < x ? -1 : 1; x = n; go = 1; if (Math.abs(x - hon) > 60) { hon = x; SFX.eng71(); } drw(); }, function (px, py, no) {
      if (!hold) return; hold = 0; go = 0; if (!can28(my, S)) return; if (Math.abs(x - lx) < 12) { SFX.hrn55(); x = lx; return drw(); } var b = 0; TX71.forEach(function (q, i) { if (Math.abs(q - x) < Math.abs(TX71[b] - x)) b = i; }); if (no) { S.busy = true; return roll(x0, function () { S.busy = false; grab(); }); } stop(b); });
    function stop(i) { S.busy = true; grab(); hush(); note(""); SFX.hrn55(); roll(TX71[i], function () { TW71[i] === it.id ? right(i) : wrong(i); }); }
    function right(i) {
      var w = it.id, n = wait60(2, next); mark(!miss, rcq55(it, "bd-")); W.push(w); in28("p" + i, gAt(TX71[i], 228, TK71, plc71(w, 1, 0))); snd71(w); confetti(20); yes71(w); in28("fx", tag69(w, Math.min(520, TX71[i]), 66, 0.9) + shn69(TX71[i] - 62, 120) + shn69(TX71[i] + 60, 104)); say("a2_" + w, n); later(function () { fst69(3 + r, TX71[i], 130, n); }, T(700));
      function next() { later(function () { r++; r < R2.length ? item() : last(); }, T(450)); }
    }
    // the wrong place gives the bus something for its roof, and the bus drives back
    function wrong(i) {
      miss = true; no69(); var w = TW71[i]; hat = { store: bag71(), school: '<circle cy="-22" r="22" fill="#E5324E"' + s19(K19, 5) + '/><path d="M-20 -28 Q0 -12 20 -28" fill="none"' + s19("#fff", 6) + "/>", home: gAt(0, 0, 0.75, who68("cat", {})), park: gAt(0, 0, 0.85, who68("duck", {})) }[w]; w === "home" ? SFX.meow() : w === "park" ? SFX.quack() : snd71(w);
      run37(T(520), function (v) { hy = 150 * (1 - v) * (1 - v); drw(); }, function () { hy = 0; drw(); SFX.boi55(); say("x_" + w, function () { roll(x0, function () { run37(T(300), function (v) { hy = 160 * v; drw(); }, function () { hat = ""; f = 1; drw(); ask(); }); }); }); });
    }
    function last() { S.busy = true; in28("fx", W.map(function (w) { var X = TX71[TW71.indexOf(w)]; return tag69(w, X, 66, 0.9); }).join("")); confetti(40); SFX.fanfare(); say("fin2", function () { later(done, T(400)); }); }
    pnl69("听一听要开到哪里，把小巴士拖过去（点一点那个地方也行）！", my, S, function () { ask69(my, S, "q2_" + it.id); });
    window.__b = function () { return hook71(S, my, TX71, 150, TW71, { w: it.id, r: r, id: it.id, B: [Math.max(84, Math.min(516, x)), 282], bx: x }); };
    item();
  }
  function bag71() { return '<path d="M-22 0 L-26 -40 H26 L22 0Z" fill="#FFF3D6"' + s19(K19, 5) + '/><path d="M-12 -40 q12 -22 24 0" fill="none"' + s19(K19, 5) + '/><path d="M-4 -42 Q-10 -62 4 -64 M8 -42 Q16 -60 24 -52" fill="none"' + s19("#1F9D57", 8) + '/><circle cy="-20" r="8" fill="#E5324E"/>'; }
  function open2g71(cb) {
    world('<g pointer-events="none">' + twn71(228, 1) + "</g>" + lay59(["p0", "p1", "p2", "p3", "bs", "st"])); in28("st", bar69(3)); liv71(228, []);
    opn60("i2", 1, [[60, function () { SFX.eng71(); run37(T(1600), function (v) { in28("bs", gAt(mix47(-90, 76, es39(v)).toFixed(1), 318, 0.8, bus70({ ted: 1, run: v < 1, lit: 1 }))); }, function () { SFX.hrn55(); }); }], [2600, function () { SFX.gig64(); }]], cb);
  }
