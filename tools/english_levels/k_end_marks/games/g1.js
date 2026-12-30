  /* ================= game 1: The Tangled Tracks. Frog's beach car follows one kind of marks: first the start, then the way behind the crossing ================= */
  function trl115(P, up) { // where the marks of a track begin and end (distances)
    var l = len114(P), a = -1, b = l, d, q; for (d = 0; d <= l; d += 4) { q = dst114(P, d); if (up) { if (a < 0 && Math.hypot(q[0] - 300, q[1] - 300) > 74) a = d; if (q[1] < 120 && b === l) b = d; } else { if (a < 0 && q[1] < 512) a = d; if (Math.hypot(q[0] - 300, q[1] - 300) < 76 && b === l) b = d; } } return { P: P, l: l, a: a, b: b };
  }
  function lay115(it) {
    var w = it.w, F = function (q, k, c) { return trk114(k, q.P, { from: q.a, u: q.b / q.l, d: 50, z: k === "." ? 74 : 58, up: 1, c: c || PM115 }); }, A = [0, 1, 2].map(function (i) { return trl115(low115(i, w)); }), B = [0, 1, 2].map(function (i) { return trl115(upp115(i, w), 1); });
    return { A: A, B: B, h: function (n, i, c) { return n ? F(B[i], it.B[i], c) : F(A[i], it.A[i], c); } };
  }
  var PM115 = "#7A4E1E";
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g115(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, ph = 0, W, cy = 0, p0 = null, mvd = 0, ln = -1, u0 = 0, us = 0, ls = -1, lt = 0;
    world('<g pointer-events="none"><g id="wd">' + snd115() + lay59(["a0", "a1", "a2", "b0", "b1", "b2"]) + pud115() + lay59(["h0", "h1", "h2", "b_0", "b_1", "b_2", "cr", "cb"]) + "</g></g>" + '<rect width="600" height="330" fill="#fff" fill-opacity="0" class="tapc"/>' + lay59(["fx", "st", "sf"])); in28("st", bar69(r));
    function cam(y) { cy = Math.max(0, Math.min(270, y)); $("wd").setAttribute("transform", "translate(0 " + (-cy).toFixed(1) + ")"); }
    function way(i) { return ph ? W.B[i] : W.A[i]; }
    // the car at u of the way i; the marks sound under the wheels
    function car(i, u, q) { var w = way(i), d = u * w.l, a = dst114(w.P, d), n = Math.floor((d - w.a) / 50); mv73("cr", a[0], a[1], 1, a[2]); if (q) return; if (d > w.a && d < w.b + 20 && n !== ls && Date.now() - lt > T(560)) { ls = n; lt = Date.now(); SFS114[(ph ? it.B : it.A)[i]](); } }
    function rest() { ls = -1; mv73("cr", 300, ph ? 292 : 572, 1, 0); }
    function item() {
      it = R1[r]; miss = false; ph = 0; W = lay115(it); title(GAMES[0], (r + 1) + " / 3"); note(""); in28("fx", ""); [0, 1, 2].forEach(function (i) { in28("a" + i, W.h(0, i)); in28("b" + i, W.h(1, i)); in28("h" + i, ""); in28("b_" + i, gAt(EX1[i], EY1, 1, bus115(0))); }); in28("cr", buy115()); in28("cb", ""); rest(); cam(0);
      later(function () { run106(T(1300), function (u) { cam(270 * es39(u)); }, ask); }, T(1000));
    }
    function ask() { S.busy = false; rest(); ask106(my, S, [sy106("q1_" + KY115[it.k])]); }
    function near(p) { var b = 0, d = 999, X = ph ? EX1 : LX1; X.forEach(function (x, i) { if (Math.abs(x - p[0]) < d) { d = Math.abs(x - p[0]); b = i; } }); return b; }
    function proj(i, w) { var q = way(i), b = 0, d = 1e9, j, a, e; for (j = 0; j <= 60; j++) { a = dst114(q.P, q.l * j / 60); e = Math.hypot(a[0] - w[0], a[1] - w[1]); if (e < d) { d = e; b = j / 60; } } return [b, d]; }
    drg97(my, function () { return can28(my, S); }, function (p) { p0 = p; mvd = 0; ln = -1; u0 = 0; }, function (p) {
      if (!p0 || S.busy) return; if (Math.hypot(p[0] - p0[0], p[1] - p0[1]) > 12) mvd = 1; if (!mvd) return; var w = [p[0], p[1] + cy], c = [300, ph ? 292 : 572];
      if (ln < 0) { if (Math.hypot(w[0] - c[0], w[1] - c[1]) < 70) return; var b = 1e9; [0, 1, 2].forEach(function (i) { var q = proj(i, w); if (q[1] < b) { b = q[1]; ln = i; } }); hush(); note(""); S.tk++; }
      var g = Math.min(0.72, proj(ln, w)[0]); u0 = Math.max(u0, Math.min(g, u0 + 0.2)); car(ln, u0);
    }, function (ok, p) { if (!p0 || S.busy) return; p0 = null; if (!ok) return back0(); if (mvd) { if (ln < 0) return; return u0 > 0.2 ? go(ln, u0) : back0(); } if (p[1] < 34) return; go(near(p), 0); });
    function back0() { if (ln < 0 || !u0) return rest(); S.busy = true; var a = u0; run106(T(400), function (u) { car(ln, a * (1 - u), 1); }, ask); }
    function go(i, a) {
      S.busy = true; hush(); note(""); SFX.hrn55(); var k = (ph ? it.B : it.A)[i], ok = k === it.k, e = ph ? 0.82 : ok ? 1 : 0.7, c0 = cy; us = i;
      if (!ok) { miss = true; no112("Look at the marks! 看一看印子的样子，再选一次！"); }
      run106(T(2300 * (e - a) + 300), function (u) { var v = mix47(a, e, u); car(i, v); if (!ph && ok) cam(mix47(c0, 0, es39(Math.max(0, Math.min(1, (v - 0.35) / 0.65))))); }, function () { ok ? ph ? found(i) : cross() : crab(i, k, e); });
    }
    function cross() { SFX.spl105(); ph = 1; confetti(6); later(ask, T(500)); }
    // Crab pinches the tyre: pffft; the marks of this track show what they are
    function crab(i, k, e) {
      var a = dst114(way(i).P, e * way(i).l), x = a[0] - 46, y = a[1] - 26; if (ph) { in28("h" + i, gAt(EX1[i], EY1, 1, hol115())); SFX.rub55(); run106(T(300), function (u) { in28("b_" + i, gAt(EX1[i], EY1, 1, bus115(u))); }); }
      in28("cb", '<g id="cc">' + gAt(0, 26, 0.86, crab21({ arm: "up" })) + "</g>"); SFX.pop105(); run106(T(500), function (u) { var q = arcp(ph ? [EX1[i], EY1 + 10] : [x - 60, y + 40], [x, y], u, 24); mv73("cc", q[0], q[1], 1); }, function () {
        SFX.tap97(); SFX.pff57(); in28("cr", buy115({ flat: 1 })); in28((ph ? "b" : "a") + i, W.h(ph, i, C114[k])); in28("fx", gAt(a[0] - 44, a[1] - cy + 34, 1, '<g class="pop69"><circle r="13" fill="#fff"' + s19(K19, 3.4) + '/><circle cx="-24" cy="10" r="9" fill="#fff"' + s19(K19, 3.4) + '/><circle cx="-6" cy="24" r="7" fill="#fff"' + s19(K19, 3.4) + "/></g>")); run106(T(700), function (u) { mv73("cr", a[0] + 3 * Math.sin(u * 40), a[1], 1, a[2] - 9 * u); });
        say("n1_" + KY115[k], function () { in28("fx", ""); in28((ph ? "b" : "a") + i, W.h(ph, i)); SFX.boi55(); run106(T(900), function (u) { car(i, e * (1 - es39(u)), 1); mv73("cc", x, y + 300 * u * u, 1); }, function () { in28("cb", ""); in28("cr", buy115()); in28("h" + i, ""); in28("b_" + i, gAt(EX1[i], EY1, 1, bus115(0))); ask(); }); });
      });
    }
    function found(i) {
      mark(!miss, rcq55(it, "ki-")); yes112(it); in28("h" + i, gAt(EX1[i], EY1, 1, hol115())); SFX.rub55(); in28("b" + i, W.h(1, i, C114[it.k])); run106(T(400), function (u) { in28("b_" + i, gAt(EX1[i], EY1, 1, bus115(u))); }, function () {
        in28("cb", gAt(EX1[i], EY1 + 2, 1, '<g class="pop69">' + whl114(it.k, 40, 0) + "</g>")); SFX.cho102(); confetti(24); say("y1_" + KY115[it.k], function () {
          var w = [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 1, 1]]; in28("fx", tpn115(w[r])); later(function () { SFX.clo55(); SFS114[it.k](); in28("fx", tpn115(w[r + 1], r === 2 ? "clap" : "wave")); confetti(16); later(function () { fst69(r, 300, 150, function () { later(function () { r++; r < R1.length ? item() : last(); }, T(500)); }); }, T(1500)); }, T(900));
        });
      });
    }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); later(done, T(1200)); }
    pnl106("跟着听到的标点走！先选起点，过了水坑再选路。点一点，或者用手指画过去！", my, S);
    window.__a = function () { return hk73(S, my, ph ? EX1 : LX1, ph ? [150, 150, 150] : [190, 190, 190], it ? ph ? it.B : it.A : [], { w: it && it.k, r: r, id: it && it.id, st: ph }); };
    item();
  }
  // the opening: first the child chooses its own picture, when the lesson has not asked before; then the three wheels roll away
  function open1g115(cb) {
    if (!has112()) return own112(function () { open1g115(cb); });
    var my; world('<g pointer-events="none">' + dun114({ t: "day", pier: 1 }) + gAt(150, 300, 1, tri114({ w: [0, 0, 0] })) + gAt(312, 304, 1, wal114("sit")) + lay59(["w0", "w1", "w2", "ov"]) + "</g>" + lay59(["st"])); in28("st", bar69(0)); my = run;
    MK115.forEach(function (k, i) { in28("w" + i, whl114(k, 28, 0)); mv73("w" + i, 400 + i * 62, 282, 1); }); var roll = function () { SFX.fall47(); run106(T(3600), function (u) { MK115.forEach(function (k, i) { var v = Math.max(0, u - i * 0.12), x = 400 + i * 62 + v * 420; in28("w" + i, whl114(k, 28, v * 860)); mv73("w" + i, x, 282 - 10 * Math.abs(Math.sin(v * 20)), 1); }); }, function () { if (window.__o !== "i1") return; var it = R1[0], W = lay115(it); in28("ov", '<g class="pop69"><g transform="translate(165 58) scale(.45)">' + snd115() + [0, 1, 2].map(function (i) { return W.h(0, i) + W.h(1, i); }).join("") + pud115() + [0, 1, 2].map(function (i) { return gAt(EX1[i], EY1, 1, bus115(0)); }).join("") + gAt(300, 560, 1, buy115()) + '<path d="M0 0 H600 V600 H0Z" fill="none"' + s19(K19, 14) + "/></g></g>"); }); };
    title(GAMES[0], ""); var st = 0, go = function () { if (st || my !== run) return; st = 1; window.__o = 0; hush(); run++; cb(); }; window.__o = "i1"; pn31("<b>Look and listen!</b>", "先看一看，听一听！点一下图，马上开始玩！"); $("sv").addEventListener("click", function () { if (!locked()) go(); }); say("wh", function () { roll(); say("i1", function () { later(go, T(500)); }); });
  }
  function own112(cb) {
    var my = run, S = { busy: false }; title(GAMES[0], ""); world(R30(0, 0, 600, 330, 0, "#FFE9B8") + [0, 1, 2, 3].map(function (i) { return '<g id="m' + i + '" class="tapc">' + R30(4 + i * 149, 70, 145, 210, 18, "#fff", K19, 5) + '<g pointer-events="none">' + gAt(78 + i * 148, 262, 1.35, me111(i, "stand", {})) + "</g></g>"; }).join("")); pn31("<b>👂 Listen!</b>", "点一点你自己！", lis69()); $("hear").onclick = function () { if (!S.busy) { hush(); say("who"); } };
    [0, 1, 2, 3].forEach(function (i) { ends37("m", i, function () { if (S.busy || locked() || my !== run) return; S.busy = true; hush(); kme112(i); SFX.ri111(); $("m" + i).setAttribute("class", "sel12"); $("m" + i).style.transformOrigin = 78 + i * 148 + "px 175px"; later(function () { run++; window.__m = 0; cb(); }, T(900)); }); }); window.__m = 1; say("who");
  }
