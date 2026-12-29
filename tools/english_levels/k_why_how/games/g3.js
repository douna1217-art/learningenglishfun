  /* ================= game 3: The Story Knitting Machine. The picture the child picks makes the whole story play as a film; the film becomes a stripe of the scarf ================= */
  var SC88 = [];
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g88(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = X388, Y = Y388;
    world('<g pointer-events="none"><g id="ma"></g><g id="sc"></g>' + R30(8, 222, 584, 114, 14, "#5A3A6C", K19, 5) + '<g id="b0"></g><g id="b1"></g><g id="b2"></g>' + fil88() + "</g>" + lay59(["wl", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(6 + r)); [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(X[i], 256, 176, 148)); ends37("t", i, tap); });
    function but(i, on) { in28("b" + i, gAt(X[i], Y + (on ? 6 : 0), 1, R30(-74, -50 + (on ? 0 : 6), 148, 106 - (on ? 6 : 0), 16, on ? "#B8770A" : "#2A1A38", K19, 4) + pic86(it.A[i], 1.02, { c: on ? "#FFE14D" : "#fff" }))); }
    function wrk(on) { in28("ma", mch88(on)); }
    function scr(h, g) { in28("fi", h); var e = $("fi"); if (e) e.setAttribute("class", g ? "gry88" : ""); }
    function base() { scr(fst88(it.id)); zom88(0); }
    function item() { it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / 3"); note(""); in28("fx", ""); in28("wl", ""); wrk(0); in28("sc", sca88(["boat", "nose", "car"].slice(0, ["boat", "nose", "car"].indexOf(it.id)))); mv73("sc", 0, 0, 1); [0, 1, 2].forEach(function (i) { but(i, 0); }); base(); ask(); }
    function ask() { S.busy = false; ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.pop(); but(i, 1); wrk(1); it.A[i] === it.w ? right(i) : wrong(i); }
    // the silly story really plays, the machine coughs, wool flies about
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], on = 1; SFX.cla88(); scr(sil88(it.id, w)); run37(T(400), function (u) { zom88(es39(u)); }, function () { SFX.gig55(); });
      lop55(function (g, L) { if (!on || !$("wi")) { L.on = 0; return; } mov88(w, g); }); 
      say(it.X[w], function () { on = 0; run37(T(300), function (u) { zom88(1 - u); }, function () { base(); SFX.cough(); wrk(0); in28("wl", [0, 1, 4].map(function (c, j) { return '<g id="w' + j + '">' + wol88(c, 1.2) + "</g>"; }).join("")); run37(T(900), function (u) { [[-120, 150], [60, 190], [150, 120]].forEach(function (p, j) { mv73("w" + j, 424 + p[0] * u, 60 + 260 * u * u - p[1] * u * (1 - u) * 1.6, 1, 500 * u); }); }, function () { in28("wl", ""); but(i, 0); ask(); }); }); });
    }
    function right(i) {
      var n = wait60(3, next), id = it.id, last_ = -1; mark(!miss, rcq55(it, "ps-")); yes88(it); SFX.cla88(); fst69(6 + r, X[i], 230, n); say("a3_" + id, n);
      if (it.k === "why") SFX.rwd88(); scr(tru88(id, 0), it.k === "why");
      run37(T(420), function (u) { zom88(es39(u)); }, function () {
        in28("fx", tag88(it, 300, 304, 0.74)); if (id === "nose") SFX.bee88(); else if (id === "car") SFX.sws60(); else SFX.pou61();
        run37(T(2300), function (u) { var k = Math.floor(u * 28); if (k === last_) return; last_ = k; if (id === "nose" && k === 14) SFX.boi55(); if (id === "car" && k % 9 === 5) SFX.sws60(); scr(tru88(id, u), it.k === "why" && u < 0.94); }, function () {
          confetti(18); SFX.chime(); later(function () { in28("fx", ""); run37(T(350), function (u) { zom88(1 - es39(u)); }, function () { SFX.cla88(); in28("sc", sca88(["boat", "nose", "car"].slice(0, ["boat", "nose", "car"].indexOf(id) + 1))); run37(T(800), function (u) { mv73("sc", 0, -54 * (1 - u), 1); }, function () { wrk(0); SFX.pop39(); in28("fx", shn69(478, 60) + shn69(586, 86)); n(); }); }); }, T(700)); }); });
    }
    function next() { later(function () { r++; r < R3.length ? item() : last(); }, T(400)); }
    function last() { S.busy = S.over = true; in28("fx", ""); in28("zb", ""); in28("ma", R30(0, 0, 600, 330, 0, "#F3D9B0") + R30(0, 262, 600, 80, 0, "#C98A5A", "#8A5628", 4)); in28("sc", ""); [0, 1, 2].forEach(function (i) { in28("b" + i, ""); }); SFX.fanfare(); confetti(36);
      world('<g pointer-events="none">' + R30(0, 0, 600, 330, 0, "#F3D9B0") + R30(0, 252, 600, 90, 0, "#C98A5A", "#8A5628", 4) + gAt(94, 316, 1.16, per80("monkey", "wave", {})) + gAt(506, 316, 1.06, ber82("stand", { L: [-60, -96], face: "yum" })) + "</g>" + lay59(["sc", "st"])); in28("st", bar69(9)); in28("sc", '<g id="lg">' + ["boat", "nose", "car"].map(function (id, i) { return gAt(170 + i * 130, 150, 1.14, stp88(id)); }).join("") + "</g>"); run37(T(700), function (u) { mv73("lg", 0, -120 * (1 - es39(u)), 1); }); say("fin3", function () { later(done, T(500)); }); }
    pnl69("看一看小电影，听一听问题，点一点一幅图！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__c = function () { return hk73(S, my, X, [256, 256, 256], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function fil88() { return '<g id="zb"><svg x="0" y="0" width="600" height="300" viewBox="0 0 600 300"><g id="fi"></g></svg>' + R30(0, 0, 600, 300, 0, "none", "#1B1B26", 14) + "</g>"; }
  function zom88(u) { mv73("zb", mix47(FS88[0], 0, u), mix47(FS88[1], 16, u), mix47(FS88[2], 1, u)); }
  // the true story, u 0 .. 1
  function tru88(id, u) {
    if (id === "boat") return bot88(es39(Math.max(0, (u - 0.2) / 0.8)) * 0.62, { hole: 1, jet: u > 0.1 });
    if (id === "nose") { var a = u < 0.5 ? es39(u / 0.5) : 1, x = u < 0.5 ? mix47(560, 372, a) : mix47(372, 520, (u - 0.5) * 2), y = u < 0.5 ? mix47(40, 178, a) + 14 * Math.sin(u * 40) : mix47(178, 70, (u - 0.5) * 2); return nos88(u < 0.5 ? 1 : 1 + 2.6 * Math.min(1, (u - 0.5) * 2.6), { oh: u > 0.5, h: gAt(x, y, 2, '<g transform="scale(-1 1)">' + thi86("bee") + "</g>") + (u > 0.48 && u < 0.6 ? '<path d="M340 140 l-10 -34 M362 142 l12 -32 M382 158 l30 -16"' + s19("#E5324E", 9) + "/>" : "") }); }
    var s = mix47(90, 560, es39(Math.min(1, u * 1.12))); return u > 0.92 ? car88(0, 0, { h: [[120, 90], [420, 80], [300, 40], [540, 130]].map(function (p) { return gAt(p[0], p[1], 2, shn69(0, 0)); }).join("") }) : car88(1, s);
  }
  // the silly story of a wrong picture; the group "wi" moves
  function sil88(id, w) {
    var W = function (h) { return '<g id="wi">' + h + "</g>"; }, oar = function (d) { return '<g id="o' + (d > 0 ? 1 : 0) + '"><path d="M0 0 L' + d * 96 + ' 70"' + s19(K19, 17) + '/><path d="M0 0 L' + d * 96 + ' 70"' + s19("#E0A555", 9) + '/><ellipse cx="' + d * 104 + '" cy="78" rx="24" ry="13" fill="#FFD23F"' + s19(K19, 5) + "/></g>"; };
    if (w === "kite") return bot88(1, { who: gAt(300, 100, 2.1, thi86("kite")) + '<circle cx="288" cy="82" r="6" fill="#1E2A4A"/><circle cx="314" cy="82" r="6" fill="#1E2A4A"/><path d="M288 98 q13 12 26 0" fill="none"' + s19(K19, 5) + "/>" }) + W(gAt(190, 150, 1, oar(-1)) + gAt(410, 150, 1, oar(1)));
    if (w === "paddle") return bot88(1) + W(gAt(0, 0, 2.3, thi86("paddle")));
    if (w === "ice") return nos88(3.6, { blue: 1, oh: 1 }) + W(thi86("ice"));
    if (w === "book") return nos88(3.6, { oh: 1 }) + W(thi86("book"));
    if (w === "mud") return car88(1.35) + W(thi86("mud"));
    return car88(1, 0, { h: [192, 242, 292, 338].map(function (x, i) { return '<path d="M' + x + " " + (i % 2 ? 60 : 66) + ' q18 -10 34 0 q4 14 -12 12 q-24 4 -22 -12Z" fill="#4A2A12"/>'; }).join("") }) + W(thi86("shoe"));
  }
  function mov88(w, g) {
    var s = Math.sin(g / 240), a = Math.abs(s);
    if (w === "kite") { pos40("wi", 0, 0, 1); mv73("wb", 12 * s, 0, 1, 2.5 * s); mv73("o0", 0, -16 * a, 1, 18 * s); mv73("o1", 0, -16 * a, 1, -18 * s); }
    else if (w === "paddle") { mv73("wi", 500 + 26 * s, 140 + 18 * Math.cos(g / 240), 2.3 / 2.3, 26 * s); mv73("wb", 16 * s, 0, 1, 3 * s); }
    else if (w === "ice") { mv73("wi", 300, 130 - 5 * a, 1.7, 5 * s); mv73("wb", 3 * Math.sin(g / 34), 0, 1); }
    else if (w === "book") { var u = Math.min(1, g / 700); mv73("wi", 300, mix47(-40, 206, u) - (u === 1 ? 8 * a : 0), 2.7, 4 * s); }
    else if (w === "mud") { var v = (g % 900) / 900; mv73("wi", 130 + 330 * ((Math.floor(g / 900) * 0.37) % 1), mix47(-40, 150, v * v), 1.7); }
    else { var t = (g % 1800) / 1800; mv73("wi", mix47(180, 380, t), 50 - 22 * Math.abs(Math.sin(t * 12.56)), 1.15, 14 * Math.sin(t * 25)); }
  }
  function open3g88(cb) {
    world('<g pointer-events="none"><g id="ma">' + mch88(1) + "</g>" + R30(8, 222, 584, 114, 14, "#5A3A6C", K19, 5) + '<g id="b0"></g><g id="b1"></g><g id="b2"></g>' + fil88() + "</g>" + lay59(["st"])); in28("st", bar69(6)); zom88(0); in28("fi", R30(0, 0, 600, 300, 0, "#26346A") + '<circle cx="300" cy="150" r="80" fill="#fff"' + s19("#FFC93C", 8) + "/>" + gAt(300, 150, 3.2, wol88(0))); SFX.cla88();
    opn60("i3", 2, [[1600, function () { SFX.cla88(); in28("fi", fst88(R3[0].id)); }], [3600, function () { in28("ma", mch88(0)); SFX.pop(); R3[0].A.forEach(function (w, i) { in28("b" + i, gAt(X388[i], Y388, 1, '<g class="pop69" style="transform-origin:0 0">' + R30(-74, -44, 148, 106, 16, "#2A1A38", K19, 4) + pic86(w, 1.02) + "</g>")); }); }]], cb);
  }
