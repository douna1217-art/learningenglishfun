  /* ================= game 3: Balloon Teddy. Teddy flies over the town, about 3 seconds over each place; a tap: Teddy lands ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g71(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, GY = 300, SY = 168, W = awk71(3).concat(r ? ["store"] : []), x = r ? TX71[TW71.indexOf(R3[r - 1].id)] : 76, V = 0.05, g0 = 0, lay = "tdb", swg = 0;
    world('<g pointer-events="none">' + twn71(GY, 0) + "</g>" + lay59(["p0", "p1", "p2", "p3", "td", "fx"]) + '<g id="sky" class="tapc">' + hitAt(300, 92, 600, 124) + "</g>" + hits69(4) + lay59(["st", "sf"])); in28("st", bar69(6 + r)); liv71(GY, W);
    TX71.forEach(function (q, i) { in28("t" + i, hitAt(q, 242, 149, 172)); ends37("t", i, function () { if (can28(my, S)) land(i); }); }); ends37("sk", "y", tapT);
    function tdy(y, n, o, r2) { in28("td", (x > 520 ? rot71(x - 600, y, 0.58, r2 || 0, bln71(n, o)) : x < 80 ? rot71(x + 600, y, 0.58, r2 || 0, bln71(n, o)) : "") + rot71(x, y, 0.58, r2 || 0, bln71(n, o))); }
    function sit(y, o) { in28("td", gAt(x.toFixed(1), y.toFixed(1), 0.58, ted70(o || { hat: 1, scarf: 1, shoes: 2, fly: 1 }))); }
    lop55(function (g) { var d = g - g0; g0 = g; if (S.busy) return; x += d * V; if (x > 600) x -= 600; swg *= 0.97; tdy(SY - 5 * Math.sin(g / 420), 3, {}, 3 * Math.sin(g / 600) + swg * Math.sin(g / 90)); });
    function at() { var b = 0; TX71.forEach(function (q, i) { if (Math.abs(q - x) < Math.abs(TX71[b] - x)) b = i; }); return b; }
    function item(up) { it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("fx", ""); if (up) return rise(GY + 18, ask); ask(); }
    function rise(y0, cb) { SFX.pop39(); run37(T(700), function (v) { tdy(mix47(y0, SY, es39(v)), 3, {}); }, cb); }
    function ask() { S.busy = false; ask69(my, S, "q3_" + it.id); }
    // a tap on Teddy or anywhere in the sky: down here. Right between two places Teddy only swings.
    function tapT() { if (!can28(my, S)) return; var i = at(); if (Math.abs(TX71[i] - x) > 60) { swg = 26; SFX.boi55(); hush(); note(""); S.tk = (S.tk || 0) + 1; return say("btw", function () { if (!S.busy) ask69(my, S, "q3_" + it.id); }); } land(i); }
    function land(i) { S.busy = true; hush(); note(""); var a = x, w = TW71[i], y1 = w === it.id ? GY + 18 : GY - top71(w) * TK71 + (w === "park" ? 4 : 6); run37(T(Math.min(700, Math.abs(TX71[i] - a) * 2.4)), function (v) { x = mix47(a, TX71[i], es39(v)); tdy(SY, 3, {}); }, function () { SFX.pop(); later(SFX.pop, 130); later(SFX.pop, 260); run37(T(620), function (v) { x = TX71[i]; tdy(mix47(SY, y1, v * v), v < 0.2 ? 3 : v < 0.4 ? 2 : v < 0.6 ? 1 : 0, { face: "o" }); }, function () { w === it.id ? right(i, w) : wrong(i, w, y1); }); }); }
    function right(i, w) {
      var n = wait60(2, next); if (W.indexOf(w) < 0) W.push(w); mark(!miss, rcq55(it, "bt-")); in28("p" + i, gAt(TX71[i], GY, TK71, plc71(w, 1, 0))); SFX.clo55(); snd71(w); later(SFX.cheer, T(500)); confetti(22); yes71(w); in28("fx", tag69(w, Math.min(520, TX71[i]), 152, 0.9) + shn69(TX71[i] - 58, 196) + shn69(TX71[i] + 58, 184)); run37(T(1500), function (v) { sit(GY + 18 - 12 * Math.abs(Math.sin(v * 12.6))); }, function () { sit(GY + 18); }); say("a3_" + w, n); later(function () { fst69(6 + r, TX71[i], 230, n); }, T(700));
      function next() { later(function () { r++; r < R3.length ? item(1) : last(); }, T(400)); }
    }
    // the wrong roof: boing, boing, new balloons, up again; the word is said while Teddy hangs over that place
    function wrong(i, w, y) { miss = true; no69(); SFX.boi55(); snd71(w); run37(T(1000), function (v) { sit(y - 46 * Math.abs(Math.sin(v * 6.28)) * (1 - v * 0.5), { hat: 1, scarf: 1, shoes: 2, fly: 1, face: "o" }); }, function () { rise(y, function () { tdy(SY, 3, {}); say("x_" + w, ask); }); }); }
    function last() { S.busy = true; in28("fx", R3.map(function (q) { var X = TX71[TW71.indexOf(q.id)]; return tag69(q.id, X, 152, 0.9); }).join("")); confetti(40); SFX.fanfare(); say("fin3", function () { later(done, T(400)); }); }
    pnl69("听一听要在哪里降落。小熊飞到那里的上空时，点一点小熊（直接点那个地方也行）！", my, S, function () { ask69(my, S, "q3_" + it.id); });
    window.__c = function () { return hook71(S, my, TX71, 246, TW71, { w: it.id, r: r, id: it.id, tx: x, ty: 110, at: Math.abs(TX71[at()] - x) > 60 ? "" : TW71[at()] }); };
    item();
  }
  function open3g71(cb) {
    world('<g pointer-events="none">' + twn71(300, 0) + "</g>" + lay59(["p0", "p1", "p2", "p3", "td", "st"])); in28("st", bar69(6)); liv71(300, awk71(3));
    opn60("i3", 2, [[60, function () { run37(T(9200), function (v) { in28("td", rot71(mix47(-60, 660, v), 168 - 8 * Math.sin(v * 22), 0.58, 4 * Math.sin(v * 16), bln71(3))); }); }]], cb);
  }
