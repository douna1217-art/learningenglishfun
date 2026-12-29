  /* ================= game 1: Crane Truck. The hook lifts the toy that is tapped; the load becomes a high, wobbly tower ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g71(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [236, 380, 524], Y = 318, P = R1.slice(0, r).map(function (q) { return q.id; }), A = [], hx = 130, hy = 104, car = "", cy = 0, tilt = 0;
    world('<g pointer-events="none">' + rom71({ wx: 330 }) + "</g>" + lay59(["c0", "c1", "c2", "tk", "fly", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(r));
    [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    // the truck, the tower, the arm and what hangs on the hook, all in one: the toy always hangs on the rope
    function drw(still) { in28("tk", '<g transform="rotate(' + tilt.toFixed(1) + ' 118 296)">' + flat71() + twr71(P, still ? undefined : 0) + crn71(hx, hy) + (car ? gAt(hx.toFixed(1), (hy + top71(car) * K71).toFixed(1), K71, toy71(car)) : "") + "</g>"); }
    function one(i) { in28("c" + i, A[i] ? gAt(X[i], Y, K71, toy71(A[i])) : ""); }
    function hot() { [0, 1, 2].forEach(function (i) { in28("t" + i, A[i] ? hitAt(X[i], 230, 149, 196) : ""); }); }
    function arm(x, y, ms, cb) { var a = hx, b = hy; run37(T(ms), function (v) { var e = es39(v); hx = mix47(a, x, e); hy = mix47(b, y, e); drw(1); }, cb); }
    function item(old) {
      it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); drw();
      function set() { in28("fly", ""); A = it.A.slice(); [0, 1, 2].forEach(one); hot(); ask(); }
      if (!old) return set(); [0, 1, 2].forEach(function (i) { in28("c" + i, ""); }); SFX.whoosh();
      run37(T(650), function (v) { var e = es39(v); in28("fly", old.map(function (w, i) { return w ? gAt((X[i] + 460 * e).toFixed(1), Y, K71, toy71(w)) : ""; }).join("") + it.A.map(function (w, i) { return gAt((X[i] + 460 * (1 - e)).toFixed(1), Y - 150 * 4 * 0, K71, toy71(w)); }).join("")); }, set);
    }
    function ask() { S.busy = false; ask69(my, S, "q1_" + it.id); }
    function tap(i) { if (!can28(my, S) || !A[i]) return; S.busy = true; hush(); note(""); lift(i, A[i]); }
    // to the toy, down, up, over the truck, down on the tower
    function lift(i, w) {
      var h = top71(w) * K71, hi = Math.max(66, 260 - hgt71(P) - 12 - h), lo = 260 - hgt71(P) - h; SFX.eng71();
      arm(X[i], Y - h - 30, 420, function () { arm(X[i], Y - h, 200, function () { SFX.clo55(); car = w; A[i] = ""; one(i); hot(); arm(X[i], hi, 380, function () { SFX.eng71(); arm(82, hi, 520, function () { arm(82, lo, 260, function () { car = ""; w === it.id ? right(i, w) : wrong(i, w); }); }); }); }); });
    }
    function right(i, w) {
      var n = wait60(2, next); P.push(w); mark(!miss, rcq55(it, "ct-")); SFX.bom57(); drw(); snd71(w); confetti(18); yes71(w); in28("fx", tag69(w, 88, 300, 0.95)); say("a1_" + w, n); later(function () { fst69(r, 82, 150, n); }, T(600)); arm(130, 66, 400, function () { drw(); });
      function next() { later(function () { r++; r < R1.length ? item(A.slice()) : last(); }, T(400)); }
    }
    // too much: the truck tips, the toy slides off and hops back to its place
    function wrong(i, w) {
      miss = true; no69(); P.push(w); drw(1); SFX.wrg69(); var y0 = 260 - hgt71(P.slice(0, -1));
      run37(T(620), function (v) { tilt = 13 * Math.sin(v * 1.57); drw(1); }, function () {
        P.pop(); SFX.sld57(); var a = [100 + (260 - y0) * 0.1, y0 + 8], b = [X[i], Y]; run37(T(640), function (v) { var p = arcp(a, b, v * v, 26); tilt = 13 * (1 - v) * Math.cos(v * 9); in28("fly", rot71(p[0], p[1], K71, 13 * (1 - v) + 12 * Math.sin(v * 3.14), toy71(w))); drw(1); }, function () {
          tilt = 0; in28("fly", ""); A[i] = w; one(i); hot(); arm(130, 66, 200, function () { drw(); }); snd71(w); in28("c" + i, '<g class="hop69">' + gAt(X[i], Y, K71, toy71(w)) + "</g>"); say("x_" + w, function () { one(i); ask(); }); }); });
    }
    function last() { S.busy = true; [0, 1, 2].forEach(function (i) { in28("c" + i, ""); }); in28("fx", [["store", 122], ["desk", 186], ["bed", 238]].map(function (p) { return '<path d="M150 ' + p[1] + ' H200"' + s19("#43208A", 5) + "/>" + tag69(p[0], 256, p[1], 0.9); }).join("")); confetti(40); SFX.fanfare(); say("fin1", function () { later(done, T(400)); }); }
    pnl69("听一听要装哪个玩具，点一点它，吊车就把它装上车！", my, S, function () { ask69(my, S, "q1_" + it.id); });
    window.__a = function () { return hook71(S, my, X, 240, A, { w: it.id, r: r, id: it.id }); };
    item();
  }
  function hook71(S, my, X, y, A, o) { var L = X.map(function (x, i) { return i; }).filter(function (i) { return A[i]; }); o.can = can28(my, S); o.X = L.map(function (i) { return X[i]; }); o.Y = L.map(function () { return y; }); o.O = L.map(function (i) { return A[i]; }); o.k = S.k; return o; }
  // the lesson ends like this: Ben, Teddy and the toys on the carpet; then the crane truck comes
  function open1g71(cb) {
    world('<g pointer-events="none">' + rom71({ wx: 410 }) + "</g>" + lay59(["pp", "tk", "st"])); in28("st", bar69(0));
    function sc(h) { return gAt(186, 300, 0.7, hom70()) + gAt(306, 306, 0.55, bus70({})) + gAt(416, 304, 0.7, sld70()) + '<g class="' + (h ? "hop69" : "") + '">' + gAt(530, 322, 1.6, person17("Ben", h ? { arm: "up" } : {})) + "</g>" + gAt(66, 318, 0.95, ted70({ hat: 1, scarf: 1, shoes: 2 })); }
    in28("pp", sc(0));
    opn60("i1", 0, [[1300, function () { SFX.hrn55(); in28("pp", sc(1)); run37(T(500), function (v) { in28("pp", gAt(-10 * v, 0, 1, sc(1)) ); }); }], [1500, function () { SFX.eng71(); run37(T(1900), function (v) { var x = mix47(740, 330, es39(v)); in28("tk", '<g transform="translate(' + x.toFixed(1) + ' 18)">' + cab71(-v * 700) + flat71(-v * 700) + crn71(130, 86) + "</g>"); }, function () { SFX.hrn55(); }); }]], cb);
  }
