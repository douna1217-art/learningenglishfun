  /* ================= game 2: Birthday Toys. The key goes to a toy, the toy does its action, and a present falls from the shelf ================= */
  var TW73 = ["clap", "eat", "sleep", "kick", "dance"], TX73 = [302, 484, 228, 378, 528], TYY73 = [158, 158, 316, 316, 316], SX73 = { kick: 30, dance: 80, eat: 130 };
  function had73(r) { return R2.slice(0, r).map(function (q) { return PC73[q.id][0]; }).join(""); }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g73(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, C = had73(r), KX = 80, KY = 150, hold = 0;
    world('<g pointer-events="none">' + rom73() + "</g>" + lay59(["y0", "y1", "y2", "y3", "y4", "sh", "ps", "mk", "fly", "ky", "fx"]) + hits69(5) + '<g id="en" class="tapc" style="touch-action:none;cursor:grab"></g>' + lay59(["st", "sf"])); in28("st", bar69(3 + r)); TW73.forEach(function (w, i) { toy(i, 0); in28("t" + i, hitAt(TX73[i], TYY73[i] - 64, i < 2 ? 180 : 148, 148)); ends37("t", i, function () { if (can28(my, S) && !hold) use(i); }); });
    in28("mk", act73("stand", C)); mv73("mk", 66, 318, 0.92); shelf(0);
    function toy(i, on) { in28("y" + i, gAt(TX73[i], TYY73[i], 0.98, toy73(TW73[i], on))); }
    function shelf(a, skip) { in28("sh", shl73(a)); in28("ps", '<g transform="rotate(' + a.toFixed(1) + ' 80 106)">' + R2.slice(r).filter(function (q) { return q.id !== skip; }).map(function (q) { return gAt(SX73[q.id], 97, 1, prs73(PC73[q.id][1])); }).join("") + "</g>"); }
    function key(x, y, a, k) { in28("ky", gAt(x.toFixed(1), y.toFixed(1), k || 1, key73(a))); }
    function grab() { in28("en", S.busy ? "" : hitAt(KX, KY + 20, 150, 100)); }
    function item() { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fx", ""); shelf(0); ask(); }
    function ask() { S.busy = false; key(KX, KY, 0); grab(); ask69(my, S, "q2_" + it.id); }
    // drag the key: only the toy where it is let go counts
    drag60("en", function () { if (!can28(my, S)) return false; hold = 1; }, function (x, y) { if (hold && can28(my, S)) key(x, y, 0); }, function (x, y, no) { if (!hold) return; hold = 0; if (!can28(my, S)) return; var b = -1; TW73.forEach(function (w, i) { if (Math.abs(x - TX73[i]) < 84 && y > TYY73[i] - 146 && y < TYY73[i] + 14) b = i; }); if (no || b < 0) return key(KX, KY, 0); use(b, [x, y]); });
    function use(i, from) { S.busy = true; grab(); hush(); note(""); var a = from || [KX, KY], b = [TX73[i] - 52, TYY73[i] - 32]; run37(T(420), function (v) { key(mix47(a[0], b[0], es39(v)), mix47(a[1], b[1], es39(v)), 90 * v, mix47(1, 0.8, v)); }, function () { SFX.crk73(); run37(T(620), function (v) { key(b[0], b[1], 90 + 540 * v, 0.8); }, function () { toy(i, 1); snd73(TW73[i]); TW73[i] === it.id ? right(i) : wrong(i); }); }); }
    function wob(ms, cb, skip) { run37(T(ms), function (v) { shelf(4 * Math.sin(v * 31) * (1 - v), skip); }, cb); }
    function right(i) {
      var w = it.id, n = wait60(3, next), x0 = TX73[i], y0 = TYY73[i], S1 = [SX73[w], 84], pr = prs73(PC73[w][1]); mark(!miss, rcq55(it, "bt-")); yes73(w); say("a2_" + w, n); later(function () { fst69(3 + r, x0, y0 - 70, n); }, T(2600)); in28("fx", tag69(w, i < 2 ? 394 : Math.min(520, x0), i < 2 ? 62 : y0 - 140, 0.8));
      function hit() { SFX.bom57(); in28("fly", ""); run37(T(760), function (v) { shelf(4 * Math.sin(v * 31) * (1 - v), w); var p = arcp([SX73[w], 97], [146, 318], v, v < 0.3 ? 20 : 20); in28("fly", rot71(p[0], p[1], 1, 0, pr)); }, function () { SFX.clo55(); later(function () { SFX.poof(); C += PC73[w][0]; in28("fly", ""); in28("mk", '<g class="hop69">' + act73("clap", C) + "</g>"); in28("fx", tag69(w, i < 2 ? 394 : Math.min(520, x0), i < 2 ? 62 : y0 - 140, 0.8) + shn69(24, 210) + shn69(112, 214)); confetti(16); n(); }, T(420)); }); }
      if (w === "dance") return later(function () { SFX.tun73(); run37(T(900), function (v) { mv73("y" + i, mix47(0, 196 - x0, es39(v)), 0, 1); key(mix47(x0, 196, es39(v)) - 52, y0 - 32, 90, 0.8); }, function () { hit(); later(function () { SFX.tun73(); run37(T(800), function (v) { mv73("y" + i, mix47(196 - x0, 0, es39(v)), 0, 1); key(mix47(196, x0, es39(v)) - 52, y0 - 32, 90, 0.8); }); }, T(900)); }); }, T(300));
      later(function () { SFX.whoosh(); run37(T(620), function (v) { var p = arcp([x0 + 40, y0 - 50], S1, v, 66); in28("fly", gAt(p[0].toFixed(1), p[1].toFixed(1), 1, w === "kick" ? '<g transform="rotate(' + (-600 * v).toFixed(0) + ')">' + bal72(12) + "</g>" : '<circle r="11" fill="#E5324E"' + s19(K19, 3) + '/><path d="M0 -10 q1 -7 6 -8"' + s19("#5A3410", 3) + ' fill="none"/>')); }, hit); }, T(w === "eat" ? 900 : 500));
      function next() { in28("mk", act73("stand", C)); toy(i, 0); later(function () { r++; r < R2.length ? item() : last(); }, T(400)); }
    }
    // the wrong toy does its own thing; the present only wobbles
    function wrong(i) { miss = true; no69(); wob(1300, function () { say("x_" + TW73[i], function () { toy(i, 0); var b = [TX73[i] - 52, TYY73[i] - 32]; run37(T(320), function (v) { key(mix47(b[0], KX, v), mix47(b[1], KY, v), 0, mix47(0.8, 1, v)); }, ask); }); }); }
    function last() { S.busy = true; in28("fx", ""); in28("ky", ""); in28("en", ""); TW73.forEach(function (w, i) { toy(i, 1); }); in28("mk", act73("wave", C)); SFX.fanfare(); confetti(40); ["clap", "kick", "dance"].forEach(function (w, i) { later(function () { snd73(w); }, T(500 + i * 700)); }); say("fin2", function () { later(done, T(400)); }); }
    pnl69("听一听要给哪个玩具上发条，把钥匙拖过去（点一点那个玩具也行）！", my, S, function () { ask69(my, S, "q2_" + it.id); });
    window.__b = function () { return hk73(S, my, TX73, TYY73.map(function (y) { return y - 64; }), TW73, { w: it.id, r: r, id: it.id, B: [KX, KY] }); };
    item();
  }
  function open2g73(cb) {
    world('<g pointer-events="none">' + rom73() + TW73.map(function (w, i) { return gAt(TX73[i], TYY73[i], 0.98, toy73(w, 0)); }).join("") + shl73(0) + "</g>" + lay59(["ps", "mk", "ky", "st"])); in28("st", bar69(3)); in28("mk", act73("run", "")); SFX.stp73(); function ps(a) { in28("ps", ["kick", "dance", "eat"].map(function (w, i) { return '<g class="' + (a > i ? "hop69" : "") + '">' + gAt(SX73[w], 97, 1, prs73(PC73[w][1])) + "</g>"; }).join("")); } ps(0);
    opn60("i2", 1, [[60, function () { run37(T(800), function (v) { mv73("mk", mix47(-40, 66, v), 318, 0.92); }, function () { in28("mk", act73("point", "")); }); }], [900, function () { ps(3); SFX.chime(); }], [2600, function () { in28("mk", act73("jump", "")); SFX.boi55(); }], [4600, function () { in28("mk", act73("stand", "")); ps(0); SFX.pop39(); in28("ky", '<g transform="translate(80 150)"><g class="pop69">' + key73(0) + "</g></g>"); }]], cb);
  }
