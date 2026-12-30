  /* ================= game 1: Who Says I? The child hangs the empty speech bubble on the one who speaks; then the two really do it ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g112(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X, HX = [300, 78], bp = HX.slice(), dr = 0, p0 = null, mvd = 0;
    world('<g pointer-events="none"><g id="wd"><g id="bg"></g><g id="wt"></g></g><g id="gp"></g></g>' + hits69(3) + lay59(["fx", "bb", "bd", "st", "sf"])); in28("st", bar69(r));
    function bub(x, y, tx, ty, s) { x = Math.max(84, Math.min(516, x)); bp = [x, y]; in28("bb", '<g id="bu">' + bbl111(x, y, 150, 86, tx, ty, s || "") + "</g>"); }
    function home() { bub(HX[0], HX[1], HX[0], 142); $("bu").setAttribute("class", "glo97"); }
    function item() {
      it = R1[r]; miss = false; X = X1[it.id]; S.X = X; title(GAMES[0], (r + 1) + " / 3"); note(""); ["fx", "bd"].forEach(function (k) { in28(k, ""); }); $("wd").setAttribute("transform", ""); in28("bg", it.id === "rope" ? hil111({ u: 0 }) : mea112(0) + '<g transform="translate(600 0)">' + hil111({ u: 1, sand: 1 }) + "</g>" + '<path d="M586 235 Q606 238 630 247 V334 H586Z" fill="#A9DC7E"/><path d="M586 235 Q606 238 630 247" fill="none"' + s19("#4C9A3A", 5) + "/>");
      in28("wt", wat112(it.id)); in28("gp", grp112(it.id, 0)); X.forEach(function (x, i) { in28("t" + i, hitAt(x, 218, 148, 200)); }); home(); SFX.win102(); later(ask, T(700));
    }
    function ask() { S.busy = false; home(); ask106(my, S, [sy106(it.s), sy106("q1")]); }
    drg97(my, function () { return can28(my, S); }, function (p) { p0 = p; mvd = 0; dr = Math.abs(p[0] - bp[0]) < 90 && Math.abs(p[1] - bp[1]) < 70; }, function (p) { if (!p0 || S.busy) return; if (Math.hypot(p[0] - p0[0], p[1] - p0[1]) > 10) mvd = 1; if (dr && mvd) bub(p[0], Math.max(60, p[1] - 30), p[0], Math.max(60, p[1] - 30) + 62); }, function (ok, p) {
      if (!p0 || S.busy) return; p0 = null; if (!ok) return home(); if (dr && !mvd) { SFX.boi55(); return; } var b = -1, d = 999; X.forEach(function (x, i) { var q = Math.abs(x - p[0]); if (q < d) { d = q; b = i; } }); if (p[1] < 112 || d > 84) { if (dr) home(); return; } tap(b);
    });
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap97(); var w = it.A[i], ok = w === it.w, x = X[i], a = bp.slice();
      if (ok) { mark(!miss, rcq55(it, "kh-")); yes112(it); } else { miss = true; no112("Who says I? 谁在说 I？再听一听！"); }
      run106(T(420), function (u) { u = es39(u); bub(mix47(a[0], x, u), mix47(a[1], 74, u), x, mix47(a[1] + 62, 136, u)); }, function () { ok ? right(x) : w === it.a ? twin(x, w) : idle(x, w); });
    }
    function right(x) { SFX.ri111(); confetti(12); bub(x, 74, x, 136, '<g class="pop69">' + gI111(0, 25, 70) + "</g>"); say(it.y, act); }
    function act() {
      in28("gp", '<g id="gg">' + grp112(it.id, 1) + "</g>"); var n = wait60(2, over), D = T(3200); later(function () { in28("bb", ""); in28("bd", brd112(it.ra, 300, 86, 42)); say(it.s, n); }, T(900));
      if (it.id === "rope") { SFX.crk111(); later(SFX.crk111, T(1100)); run106(D, function (u) { in28("bg", hil111({ u: es39(u), h: "" })); mv73("gg", 14 * Math.sin(u * 22) + 20 * u, 0, 1); }, n); }
      else { for (var t = 0; t < 2900; t += 700) later(it.id === "drum" ? SFX.drm109 : SFX.tot109, T(t)); run106(D, function (u) { $("wd").setAttribute("transform", "translate(" + (-600 * es39(u)).toFixed(1) + " 0)"); }, n); }
    }
    function over() { later(function () { fst69(r, 300, 150, function () { later(function () { r++; r < R1.length ? item() : last(); }, T(400)); }); }, T(900)); }
    function twin(x, w) { SFX.boi66(); in28("fx", gAt(w === "cat" ? 60 : 140, 180, 0.6, mir112(w, 206))); say(it.X[w], back); }
    function idle(x, w) { SFX.wrg69(); in28("wt", wat112(it.id, 1)); say(it.X[w], function () { in28("wt", wat112(it.id)); back(); }); }
    function back() { in28("fx", ""); ask(); }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); later(done, T(1200)); }
    pnl106("听句子：谁在说话？把说话泡泡拖给谁，或者点一点谁！", my, S);
    window.__a = function () { return hk73(S, my, X || [], [218, 218, 218], it ? it.A : [], { w: it && it.w, r: r, id: it && it.id, bp: bp }); };
    item();
  }
  // the opening: first the child chooses its own picture, when the lesson has not asked before
  function open1g112(cb) {
    if (!has112()) return own112(function () { open1g112(cb); });
    world('<g pointer-events="none">' + mea112(0) + [[70, "bear"], [180, "cat"], [300, "me"], [420, "frog"], [530, "monkey"]].map(function (q) { return gAt(q[0], 306, 1, who112(q[1], q[1] === "me" ? "wave" : "stand", { still: q[1] === "me" ? 0 : 1 })); }).join("") + '<g id="ow"></g></g>' + lay59(["st"])); in28("st", bar69(0));
    later(function () { if (window.__o === "i1") { SFX.boi55(); in28("ow", '<g class="pop69">' + R30(150, 44, 300, 90, 16, "#FFFDF4", K19, 5) + gAt(230, 104, 1, str112(1)) + gAt(370, 116, 0.42, ten112(1)) + '<path d="M290 88 h22 m-9 -10 l10 10 l-10 10" fill="none"' + s19(K19, 5) + "/></g>"); } }, T(1200)); opn60("i1", 0, [], cb);
  }
  function own112(cb) {
    var my = run, S = { busy: false }; title(GAMES[0], ""); world(R30(0, 0, 600, 330, 0, "#FFE9B8") + [0, 1, 2, 3].map(function (i) { return '<g id="m' + i + '" class="tapc">' + R30(4 + i * 149, 70, 145, 210, 18, "#fff", K19, 5) + '<g pointer-events="none">' + gAt(78 + i * 148, 262, 1.35, me111(i, "stand", {})) + "</g></g>"; }).join("")); pn31("<b>👂 Listen!</b>", "点一点你自己！", lis69()); $("hear").onclick = function () { if (!S.busy) { hush(); say("who"); } };
    [0, 1, 2, 3].forEach(function (i) { ends37("m", i, function () { if (S.busy || locked() || my !== run) return; S.busy = true; hush(); kme112(i); SFX.ri111(); $("m" + i).setAttribute("class", "sel12"); $("m" + i).style.transformOrigin = 78 + i * 148 + "px 175px"; later(function () { run++; window.__m = 0; cb(); }, T(900)); }); }); window.__m = 1; say("who");
  }
