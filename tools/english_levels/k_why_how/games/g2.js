  /* ================= game 2: The Wool Sledge. The sledge drives along one long road; what the child taps pulls it, rolls out of the way or lights the tunnel ================= */
  var SX88 = [110, 870, 1600];
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g88(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X, Y, x = SX88[r];
    function wld() { world('<g pointer-events="none">' + rdg88() + '<g id="wo">' + way88() + "</g></g>" + lay59(["b0", "b1", "b2", "sl", "d0", "d1", "rp", "fly", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(3 + r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); }); }
    function sled(o) { in28("sl", sle88(o)); } function dogs(run_, hat) { if (r > 0 || S.dg) [0, 1].forEach(function (i) { in28("d" + i, dg88(run_, hat)); }); }
    function P(w, i) { return w === "tunnel" ? [494, 212, 180, 214] : w === "log" && it.id === "stop" ? [516, 262] : [[110, 96], [300, 96], [490, 96]][it.id === "hill" ? i : it.A.filter(function (z) { return z !== "tunnel" && !(z === "log" && it.id === "stop"); }).indexOf(w)]; }
    function thg(i, off) { var w = it.A[i], p = P(w, i); in28("b" + i, off ? "" : w === "tunnel" ? "" : glo88(p[0], p[1]) + (w === "dogs" ? gAt(p[0] - 14, p[1] + 38, 0.6, who68("dog", {})) + gAt(p[0] + 22, p[1] + 46, 0.6, who68("dog", {})) : gAt(p[0], p[1], w === "log" && it.id === "stop" ? 1.3 : 1.14, thi86(w)))); mv73("b" + i, 0, 0, 1); if (w === "tunnel" && !off) in28("b" + i, '<g class="glo88"><path d="M402 306 V226 Q406 134 494 130 Q582 134 586 226 V306" fill="none"' + s19("#FFC21F", 9) + "/></g>"); }
    function item() { it = R2[r]; r = ["hill", "stop", "tunnel"].indexOf(it.id); miss = false; S.dg = 0; x = SX88[r]; wld(); title(GAMES[1], (r + 1) + " / 3"); note(""); X = []; Y = []; it.A.forEach(function (w, i) { var p = P(w, i); X.push(p[0]); Y.push(p[1]); in28("t" + i, hitAt(p[0], p[1], p[2] || 148, p[3] || 148)); }); set(); ask(); }
    function set() { sled({}); dogs(0); put88(x, r > 0); [0, 1, 2].forEach(function (i) { thg(i); }); }
    function ask() { S.busy = false; ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.pop(); it.A[i] === it.w ? right(i) : wrong(i); }
    // the wrong thing goes to the sledge, the sledge slides back into the snow, everybody wears a white hat
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], a = [X[i], Y[i]], on = 1, hook = w === "lamp" || w === "apple", b = w === "cup" ? [262, 280] : w === "log" ? [264, 288] : w === "hat" ? [154, 196] : [203, 242], pre = w === "tunnel" ? dark : fly; pre();
      function fly() { thg(i, 1); in28("fly", '<g id="ot">' + thi86(w) + "</g>" + (w === "cup" ? '<path id="cr"' + s19("#5A3410", 6) + ' fill="none"/>' : "")); SFX.whoosh(); run37(T(620), function (u) { mv73("ot", mix47(a[0], b[0], es39(u)), mix47(a[1], b[1], es39(u)) - 30 * Math.sin(u * 3.14), mix47(1.3, hook || w === "hat" ? 0.62 : 1, u), w === "log" ? 360 * u : 0); }, function () { if (hook) { in28("fly", ""); sled(w === "lamp" ? { lamp: 1 } : { on: w }); } SFX.boi55(); slip(); }); }
      // into the dark tunnel: only eyes, boom, and out again
      function dark() { thg(i, 1); SFX.whoosh(); run37(T(600), function (u) { x = SX88[2] + 130 * u; put88(x, 1); }, function () { in28("fx", tun88(0)); SFX.cri62(); later(function () { SFX.slm88(); in28("fx", tun88(0) + gAt(300, 150, 2, '<path d="M0 -34 L9 -12 L32 -18 L16 0 L32 18 L9 12 L0 34 L-9 12 L-32 18 L-16 0 L-32 -18 L-9 -12Z" fill="#FFE14D"' + s19("#F2811D", 4) + "/>")); later(function () { in28("fx", ""); slip(); }, T(600)); }, T(800)); }); }
      // try to go on, slide back, poof
      function slip() {
        var x0 = SX88[r], f = r === 0 ? 260 : r === 1 ? 46 : x - x0, o = w === "lamp" ? { lamp: 1 } : w === "apple" ? { on: w } : {}; dogs(1); if (w === "cup") { mv73("ot", b[0], b[1], 1); tie(b[1]); }
        function tie(y) { var e = $("cr"); if (e) e.setAttribute("d", "M" + HK88[0].toFixed(1) + " " + HK88[1].toFixed(1) + " L" + (b[0] - 28) + " " + (y + 4).toFixed(1)); }
        run37(T(w === "tunnel" ? 10 : 520), function (u) { x = x0 + f * es39(w === "tunnel" ? 1 : u); put88(x, r > 0, 2 * Math.abs(Math.sin(u * 20))); tie(b[1]); }, function () { if (r === 1) SFX.boi55(); SFX.sld57(); run37(T(560), function (u) { x = x0 + f * (1 - u) - 34 * u; put88(x, r > 0); tie(b[1]); }, function () { SFX.poof(); o.hat = 1; sled(o); dogs(0, 1); in28("fx", '<path d="M-8 330 Q-6 268 24 262 Q48 250 66 276 Q92 290 96 330Z" fill="#fff"' + s19("#8FA9CC", 5) + "/>" + shn69(40, 236)); if (w === "hat" && $("ot")) mv73("ot", 154, 190, 0.62, -14);
          lop55(function (g, L) { if (!on) { L.on = 0; return; } put88(x, r > 0, 4 * Math.abs(Math.sin(g / 260))); if ((w === "cup" || w === "log" || w === "hat") && $("ot")) (tie(b[1] - 12 * Math.abs(Math.sin(g / 230))), mv73)("ot", b[0], b[1] - (w === "hat" ? 4 : 12) * Math.abs(Math.sin(g / 230)), w === "hat" ? 0.62 : 1, w === "log" ? g / 9 : 7 * Math.sin(g / 230)); }); }); });
      }
      say(it.X[w], function () { on = 0; later(function () { in28("fly", ""); in28("fx", ""); SFX.pop39(); x = SX88[r]; set(); ask(); }, T(60)); });
    }
    function right(i) {
      var n = wait60(3, next); mark(!miss, rcq55(it, "ps-")); yes88(it); confetti(16); SFX.chime(); say("a2_" + it.id, n); fst69(3 + r, X[i], Y[i], n); [0, 1, 2].forEach(function (j) { if (j !== i) thg(j, 1); }); in28("fx", tag88(it, 300, 60, 0.8));
      if (r === 0) { thg(i, 1); SFX.wof45(); S.dg = 1; dogs(1); run37(T(700), function (u) { [0, 1].forEach(function (j) { mv73("d" + j, mix47(90 + j * 50, 110 + DX88[j], es39(u)), mix47(140, 312, u), DK88); }); }, function () { SFX.wof45(); go(SX88[1], 1900, function () { dogs(0); SFX.boi55(); n(); }); }); }
      else if (r === 1) { thg(i, 1); in28("fly", '<g id="ot">' + thi86("log") + "</g>"); mv73("ot", 516, 268, 1.5); later(function () { SFX.rlg88(); run37(T(900), function (u) { mv73("ot", mix47(516, 730, u * u), mix47(268, 290, u), 1.5, 900 * u * u); }, function () { in28("fly", ""); SFX.poof(); SFX.wof45(); dogs(1); go(SX88[2], 1900, function () { dogs(0); n(); }); }); }, T(1900)); }
      else { thg(i, 1); in28("fly", '<g id="ot">' + thi86("lamp") + "</g>"); SFX.whoosh(); run37(T(520), function (u) { mv73("ot", mix47(X[i], 203, es39(u)), mix47(Y[i], 242, es39(u)), mix47(1.3, 0.62, u)); }, function () { in28("fly", ""); sled({ lamp: 1 }); SFX.chime(); dogs(1); go(SX88[2] + 150, 700, function () { [["sl", ""], ["d0", ""], ["d1", ""], ["rp", ""], ["b2", ""]].forEach(function (q) { in28(q[0], q[1]); }); SFX.chime(); in28("fx", tun88(1) + ins88({ lamp: 1 }) + tag88(it, 300, 60, 0.8)); run37(T(1500), function (u) { mv73("in", mix47(-60, 130, u), 0, 1); }, n); }); }); }
    }
    function go(to, ms, cb) { var a = x, k = 0; run37(T(ms), function (u) { x = mix47(a, to, es39(u)); put88(x, 1, 2 * Math.abs(Math.sin(u * 40))); if (Math.floor(u * 6) > k) { k = Math.floor(u * 6); SFX.stp61(); } }, function () { x = to; put88(x, 1); cb(); }); }
    function next() { later(function () { r++; r < R2.length ? item() : last(); }, T(400)); }
    function last() { S.busy = S.over = true; world('<g pointer-events="none">' + yrd88({ house: [430, 124, 168], warm: 0 }) + "</g>" + lay59(["fx", "st"])); in28("st", bar69(6)); SFX.fanfare(); confetti(36); in28("fx", ins88({ lamp: 1 }, 316)); run37(T(1500), function (u) { mv73("in", mix47(-330, 0, es39(u)), 0, 1); }, function () { SFX.wof45(); in28("fx", ins88({ lamp: 1 }, 316, 1)); }); say("fin2", function () { later(done, T(500)); }); }
    pnl69("听一听，点一点路边三个发亮的东西中的一个！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__b = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  // the sledge with the dogs on a flat road, everything in one group: "in"
  function ins88(o, y, still) { y = y || 304; var p = [[110 + 91, y - 14], [110 + 218, y - 33], [110 + 302, y - 33]], D = "M" + p.map(function (q) { return q.join(" "); }).join(" L"); return '<g id="in">' + gAt(110, y, 0.86, sle88(o)) + gAt(306, y, DK88, dg88(!still)) + gAt(390, y, DK88, dg88(!still)) + '<path d="' + D + '" fill="none"' + s19("#5A3410", 7) + '/><path d="' + D + '" fill="none"' + s19("#E0A555", 3) + "/></g>"; }
  function open2g88(cb) {
    world('<g pointer-events="none">' + rdg88() + '<g id="wo">' + way88() + "</g></g>" + lay59(["sl", "rp", "st"])); in28("st", bar69(3)); in28("sl", sle88({})); put88(-120, 0); SFX.whoosh(); run37(T(1700), function (u) { var X = mix47(-150, 110, es39(u)); put88(110, 0, 2 * Math.abs(Math.sin(u * 30))); mv73("sl", X, 312, 0.86); }, function () { });
    opn60("i2", 1, [[2600, function () { SFX.whoosh(); }]], cb);
  }
