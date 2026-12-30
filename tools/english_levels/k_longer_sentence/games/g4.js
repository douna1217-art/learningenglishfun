  /* ================= game 4: Owl's Light. Every new part makes the light smaller; as soon as only one frog is in it, Owl flies ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g106(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, st = 0, lit = [], O = [256, 88], WX = [88, 424];
    world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["fg", "co", "ow", "b0", "b1"]) + hits69(2) + lay59(["fx", "tg", "st", "sf"])); in28("st", bar69(9 + r)); [0, 1].forEach(function (i) { ends37("t", i, tap); });
    function item() { it = R4[r]; miss = false; st = 0; lit = []; title(GAMES[3], (r + 1) + " / 3"); note(""); in28("tg", ""); in28("fx", ""); pond([]); frogs(-1); owl({}); in28("co", cor106(9, bab105({ op: 1 }))); clr(); S.X = [O[0]]; S.Y = [O[1]]; in28("t0", hitAt(O[0], O[1], 190, 150)); in28("t1", ""); S.busy = false; ask106(my, S, [fro, sy106("t4")]); }
    function fro(nx) { SFX.fro105(); later(nx, T(700)); }
    function owl(o) { in28("ow", '<g id="oo">' + gAt(0, 0, 0.92, owl106(o)) + "</g>"); mv73("oo", O[0], O[1], 1); }
    function clr() { in28("b0", ""); in28("b1", ""); }
    function pond(L) { in28("bg", pon105({ lt: L.map(function (i) { var f = it.N[i], p = FP106[f[0]]; return [p[0], p[1] + 2, f[1] ? 82 : 50]; }) }).replace('cx="520" cy="56"', 'cx="354" cy="50"')); }
    function rays(L) { in28("fx", L.map(function (i) { var p = FP106[it.N[i][0]], w = it.N[i][1] ? 60 : 34; return '<path d="M' + O[0] + " " + (O[1] + 66) + " L" + (p[0] - w) + " " + (p[1] - 4) + " M" + O[0] + " " + (O[1] + 66) + " L" + (p[0] + w) + " " + (p[1] - 4) + '"' + s19("#FFE98A", 4) + "/>"; }).join("")); }
    function frogs(a) { in28("fg", frs106(it.N, a)); }
    // the light falls on all frogs that fit the sentence so far
    function light(L) { lit = L; pond(L); rays(L); SFX.gro105(3 - Math.min(2, L.length)); }
    function fits(q, a) { return lit.filter(function (i) { var f = it.N[i]; return q.k === "which" ? f[1] === (a === "big" ? 1 : 0) : f[0].indexOf(a) === 0; }); }
    function words() { var q = it.Q[st - 1]; S.X = WX; S.Y = [92, 92]; q.A.forEach(function (a, i) { worm(i, 0); in28("t" + i, hitAt(WX[i], 92, 160, 150)); }); }
    function lab(a) { return it.Q[st - 1].k === "where" ? "on the " + a : a; }
    function worm(i, on, g) { in28("b" + i, gAt(WX[i], 92, 1, wrm106(lab(it.Q[st - 1].A[i]), on, g))); }
    function askq() { var q = it.Q[st - 1]; S.busy = false; ask106(my, S, [function (nx) { q.A.forEach(function (a, i) { worm(i, 0); }); nx(); }, sy106("q4_" + q.k)].concat(q.A.map(function (a, i) { return function (nx) { worm(i, 1); say(q.k === "which" ? "w_" + a : "p4_" + a, function () { if (S.busy) return; worm(i, 0); nx(); }); }; }))); }
    // one frog in the light: enough. More: one more part
    function next() { if (lit.length === 1) return fly(); st++; words(); askq(); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; S.tk++; hush(); note(""); SFX.tap97();
      if (st === 0) { in28("t0", ""); owl({ fly: 1 }); light(it.N.map(function (f, k) { return k; })); say("t4", function () { if (it.N.length === 1) say("e4", next); else next(); }); return; }
      var q = it.Q[st - 1], a = q.A[i], ok = a === q.w; worm(i, 1, 1); in28("b" + (1 - i), ""); in28("t0", ""); in28("t1", "");
      if (ok) { light(fits(q, a)); if (lit.length === 1) later(function () { clr(); next(); }, T(400)); else say("h4", function () { clr(); next(); }); return; }
      miss = true; no106(q.k === "which" ? 0 : 2); var was = lit, b = fits(q, a)[0]; light([b]); later(function () { SFX.fro105(); frogs(b); later(SFX.fro105, T(700)); say("x4_" + a, function () { lit = was; frogs(-1); light(was); words(); askq(); }); }, T(500));
    }
    function fly() {
      var i = lit[0], p = FP106[it.N[i][0]], y0 = O[1], x0 = O[0]; mark(!miss, rcq55(it, "kf-")); yes106(it); in28("fx", ""); in28("t0", ""); in28("t1", ""); SFX.cho102(); confetti(12); var tx = p[0] > 300 ? p[0] - 108 : 318, ty = p[1] - 78; in28("tg", sen106(it.P, 246, 66, it.P.length > 4 ? 0.78 : 0.9));
      var n = wait60(3, function () { later(function () { r++; if (r < R4.length) { O = [256, 88]; item(); } else last(); }, T(500)); }); say("a4_" + it.id, function () { quiet(n); }); fst69(9 + r, p[0], p[1] - 50, n);
      run106(T(1000), function (u) { var q = arcp([x0, y0], [tx, ty], es39(u), 16); mv73("oo", q[0], q[1], 1); }, n);
    }
    // Shh! The frog closes its eyes, the baby bird, too
    function quiet(n) { say("shh", function () { frogs("all"); in28("co", cor106(9, bab105({ shut: 1 }))); SFX.ding(); later(n, T(500)); }); }
    function last() { S.busy = S.over = true; ["tg", "co", "ow", "fg", "b0", "b1", "t0", "t1"].forEach(function (k) { in28(k, ""); }); in28("bg", brn105({ dark: 1, nx: 300, nest: nh106(1.5, bab105({ shut: 1 })), h: gAt(120, 312, 1.5, owl82({})) + gAt(496, 312, 1.4, brd105("mom", "stand", { flip: 1, still: 1 })) })); in28("fx", txt80("z", 372, 118, 34, "#FFF3B0") + txt80("z", 398, 92, 26, "#FFF3B0")); confetti(40); say("fin4", function () { later(function () { fre106(done); }, T(500)); }); }
    pnl106("谁在唱歌？点一点猫头鹰！再点萤火虫带来的词，灯光会越来越小！", my, S);
    window.__d = function () { var q = st ? it.Q[st - 1] : null; return hk73(S, my, S.X, S.Y, q ? q.A : ["owl"], { w: q ? q.w : "owl", r: r, id: it.id, st: st }); };
    item();
  }
  function nh106(k, h) { return '<path d="M-44 0 V' + 62 * k + " M44 0 V" + 62 * k + '"' + s19("#6E4A1E", 9) + '/><path d="M-44 0 V' + 62 * k + " M44 0 V" + 62 * k + '"' + s19("#E3B66E", 4.4) + "/>" + gAt(0, 100 * k, k, nst106(6, h)); }
  function open4g106(cb) { world('<g pointer-events="none">' + brn105({ dark: 1, nx: 330, nest: nh106(1.7, bab105({ op: 1 })), h: gAt(510, 312, 1.5, brd105("mom", "stand", { flip: 1 })) + gAt(110, 312, 1.7, owl82({})) }) + "</g>" + lay59(["st"])); in28("st", bar69(9)); [300, 1700, 3100].forEach(function (t) { later(function () { if (window.__o === "i4") SFX.fro105(); }, T(t)); }); opn60("i4", 3, [], cb); }
  /* ---- free: Your Photo. The paws: which one (or not), the map: where (or not), the round sign: the animal. Every photo comes out ---- */
  function fre106(done) {
    run++; var my = run, S = { busy: true }, F = D.FREE, a = 0, k = 0, w = 0, n = 0, X = [80, 80, 520, 520], Y = [104, 252, 104, 252]; title(GAMES[3], "📷");
    world('<g pointer-events="none">' + R30(0, 0, 600, 334, 0, "#5B6F96") + '<path d="M0 90 H600 M0 180 H600 M0 270 H600"' + s19("#4D5F84", 4) + '/><g id="ph"></g>' + gAt(80, 104, 2, sig105(0)) + gAt(80, 252, 2, sig105(1)) + R30(456, 42, 128, 124, 20, "#fff", K19, 5) + '<g id="an"></g><g class="glo97">' + R30(454, 194, 132, 116, 18, "#FFE14D", K19, 7) + tt9("🎸 Song ▶", 520, 260, 24, "#1E2A4A", 800) + "</g></g>" + [0, 1, 2, 3].map(function (i) { return '<g id="t' + i + '" class="tapc">' + hitAt(X[i], Y[i], 156, 148) + "</g>"; }).join("") + lay59(["fx"]));
    function key() { return "f_" + F.an[a] + "_" + (F.ki[k] || "x") + "_" + (F.wo[w] || "x"); }
    function pic(c) { var q = F.S[key()], b = (F.ki[k] ? ["b", "g", "o"] : ["b", "o"]).concat(F.wo[w] ? ["g"] : []), v = F.an[(a + 1) % 3]; in28("ph", gAt(300, 154, 1.36, '<g class="' + (c ? "pop69" : "") + '">' + pht105(ph106(F.an[a], F.ki[k], F.wo[w]), { bar: b }) + "</g>")); in28("an", '<svg x="462" y="48" width="116" height="112" viewBox="-62 -92 124 112">' + (v === "dog" ? gAt(-3, 2, 0.6, dog105(1, "stand", { still: 1 })) : v === "frog" ? gAt(0, 4, 0.8, frg105(1, "stand", { still: 1 })) : gAt(0, 4, 0.66, rab105(1, "stand", { still: 1 }))) + "</svg>"); return q; }
    function go(i) { if (!can28(my, S)) return; if (i === 3) { S.busy = S.over = true; hush(); SFX.fanfare(); return end106(done); } hush(); S.tk = (S.tk || 0) + 1; n++; if (i === 0) k = (k + 1) % 3; else if (i === 1) w = (w + 1) % 3; else a = (a + 1) % 3; SFX.gro105((F.ki[k] ? 1 : 0) + (F.wo[w] ? 1 : 0)); var q = pic(1); note('<span class="wd69">' + col106(q[1]) + "</span>"); my17.pic = [F.an[a], F.ki[k], F.wo[w]]; say(key()); }
    [0, 1, 2, 3].forEach(function (i) { ends37("t", i, go); }); pic(0); S.busy = false;
    pnl106("脚印：哪一只；地图：去哪儿；右边：换一只动物。长句子、短句子都对！点黄色的大牌子，一起唱歌！", my, S); ask106(my, S, [sy106("free")]);
    window.__d = function () { return hk73(S, my, X, Y, ["which", "where", "animal", "song"], { w: "song", fr: 0, on: n, an: F.an[a], ki: F.ki[k], wo: F.wo[w], r: -1 }); };
  }
