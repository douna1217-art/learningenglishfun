  /* ================= game 3: Stop the Boat. The end mark is the post at the back of the boat; the rope only holds there ================= */
  var BY3 = [108, 224], BX3 = 278, FH3 = [530, 236];
  function frt115(v) { var p = v === "pull" ? { A: [-34, -50], B: [-26, -40] } : { A: [-34, -52], B: [30, -40] }; return gAt(566, 288, 0.94, frg99("frog", p, {}, 0)); }
  function coi115() { return '<ellipse cx="' + (FH3[0] - 4) + '" cy="' + (FH3[1] + 14) + '" rx="15" ry="19" fill="none"' + s19("#6E4A1E", 10) + '/><ellipse cx="' + (FH3[0] - 4) + '" cy="' + (FH3[1] + 14) + '" rx="15" ry="19" fill="none"' + s19("#E0B26A", 5) + "/>"; }
  function brl115(x, y) { return gAt(x, y, 1, '<path d="M-40 0 Q-52 -42 -38 -84 H38 Q52 -42 40 0Z" fill="#B5733A"' + s19(K19, 5) + '/><path d="M-44 -22 H44 M-44 -62 H44"' + s19("#5B6B86", 7) + '/><path d="M-14 -82 Q-20 -42 -14 -2 M14 -82 Q20 -42 14 -2" fill="none"' + s19("#8A5226", 4) + "/>"); }
  // the friends are on the pier; what the sentence says happens; u 0..1
  function scn115(k, u) {
    var F = FR115[k], end = k === "!", s = R30(0, 0, 600, 330, 0, "#C27A8E") + R30(0, 0, 600, 60, 0, "#8C6FB8") + R30(0, 176, 600, 160, 0, "#5C7FB8") + '<path d="M20 200 h50 M470 206 h50 M380 230 h40"' + s19("#8FA8DC", 5) + "/>" + R30(-8, 256, end ? 340 : 616, 90, 0, "#B98A56", K19, 5) + '<path d="M60 258 V330 M150 258 V330 M240 258 V330' + (end ? "" : " M330 258 V330 M420 258 V330 M510 258 V330") + '"' + s19("#8A5A34", 4) + "/>";
    if (k === ".") s += gAt(84, 306, 0.95, who115("teddy", "wave")) + gAt(mix47(-90, 700, u), 312, 1.5, act74("dog", "run", { bare: 1 }));
    else if (k === "?") s += gAt(110, 304, 0.86, who115("elephant", "stand")) + gAt(212, 306, 1.3, who115("mouse", "wave")) + (u > 0.62 ? gAt(446, 288, 1, '<svg x="-8" y="-110" width="100" height="92" viewBox="-8 -110 100 92">' + gAt(-20, 0, 1.2, qud46("cat", { face: "o" })) + "</svg>") : gAt(456, 220, 1, '<g class="wig106"><path d="M0 6 Q-10 -20 8 -34" fill="none"' + s19(K19, 14) + '/><path d="M0 6 Q-10 -20 8 -34" fill="none"' + s19("#F2A33A", 7) + "/></g>")) + brl115(480, 312) + (u < 0.62 ? '<g class="hop97">' + mrk114("?", 300, 200, 60, { c: "#fff" }) + "</g>" : "");
    else s += gAt(54, 304, 0.8, who115("duck", "clap")) + gAt(128, 304, 0.8, who115("rabbit", "stand", { still: 1 })) + gAt(256, 316, 0.9, who115("me", "jump", {})) + gAt(462, 296, 1.35, act74("fish", "fly", { bare: 1, t: 0.8 })) + '<path d="M340 298 q14 -9 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V334 H340Z" fill="#5C7FB8"' + s19("#fff", 5) + "/>";
    var L = D.S[k].map(function (w) { return [w, 0]; }), z = 44, h = lin114(L, k, 0, 15, z, {}), W = lin114.x1 - lin114.x0; return s + gAt(300, 80, 1, R30(-W / 2 - 24, -38, W + 48, 76, 16, "#FFFDF4", K19, 5) + fsh115(h));
  }
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g115(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, bx = [BX3, BX3], ro = [0, 0], tm = 0, Z = [], frz = 0;
    world('<g pointer-events="none"><g id="sc">' + sea115() + pie115() + lay59(["q0", "q1", "rp", "fr"]) + "</g></g>" + '<g id="t0" class="tapc"></g><g id="t1" class="tapc"></g><g id="t2" class="tapc"></g><g id="t3" class="tapc"></g><g id="t4" class="tapc"></g><g id="t5" class="tapc"></g>' + lay59(["fx", "st", "sf"])); in28("st", bar69(6 + r)); [0, 1, 2, 3, 4, 5].forEach(function (i) { ends37("t", i, function () { tap(i); }); });
    function put(b) { var e = $("q" + b); if (e) e.setAttribute("transform", "translate(" + bx[b].toFixed(1) + " " + (BY3[b] + 2 * Math.sin(tm / 500 + b)).toFixed(1) + ") rotate(" + ro[b].toFixed(1) + " -240 30)"); }
    function idle() { in28("rp", coi115()); in28("fr", frt115()); }
    function zon(b) { var s = snt115(it.O[b]), a = Math.max(s.X[0] + s.W[0] / 2 + 5, -104); return [[-262, a], [a, 136], [136, 292]]; }
    function item() {
      it = R3[r]; miss = false; ro = [0, 0]; title(GAMES[2], (r + 1) + " / 3"); note(""); in28("fx", ""); idle(); Z = []; it.O.forEach(function (k, b) { in28("q" + b, lng115(k)); bx[b] = 900; put(b); zon(b).forEach(function (q, j) { Z.push([(q[0] + q[1]) / 2 + BX3, b ? 238 : 102]); in28("t" + (b * 3 + j), hitAt((q[0] + q[1]) / 2 + BX3, b ? 254 : 104, q[1] - q[0], b ? 150 : 148)); }); });
      SFX.wav96(); run106(T(1500), function (u) { bx = [mix47(900, BX3, es39(u)), mix47(1000, BX3, es39(u))]; put(0); put(1); }, function () { frz = 0; ask(); });
    }
    var lp = lop55(function (g) { tm = g; if (!frz && it && !S.over) { [0, 1].forEach(function (b) { if (Math.abs(bx[b] - BX3) < 12) bx[b] = BX3 + 5 * Math.sin(g / 900 + b * 2) * Math.min(1, g / 3000); put(b); }); } });
    function ask() { S.busy = false; ask106(my, S, [sy106("q3_" + KY115[it.k])]); }
    // the rope from Frog's hand to a point; n how far it has flown
    function rope(x, y, n, loop) { var a = FH3, X = mix47(a[0], x, n), Y = mix47(a[1], y, n) - 50 * Math.sin(n * 3.14); in28("rp", rpe115("M" + a[0] + " " + a[1] + " Q" + ((a[0] + X) / 2).toFixed(1) + " " + ((a[1] + Y) / 2 + (n === 1 ? 24 : -20)).toFixed(1) + " " + X.toFixed(1) + " " + Y.toFixed(1)) + (loop === 0 ? "" : '<ellipse cx="' + X.toFixed(1) + '" cy="' + Y.toFixed(1) + '" rx="' + (loop || 15) + '" ry="' + (loop ? loop * 0.6 : 10) + '" fill="none"' + s19("#6E4A1E", 9) + '/><ellipse cx="' + X.toFixed(1) + '" cy="' + Y.toFixed(1) + '" rx="' + (loop || 15) + '" ry="' + (loop ? loop * 0.6 : 10) + '" fill="none"' + s19("#E0B26A", 4) + "/>")); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap97(); frz = 1; var b = i > 2 ? 1 : 0, z = i % 3, k = it.O[b], ok = z === 2 && k === it.k, P = z === 2 ? [201, -34] : z === 0 ? [-240, -2] : idt115(k), x = bx[b] + P[0], y = BY3[b] + P[1];
      if (ok) { mark(!miss, rcq55(it, "ki-")); yes112(it); } else { miss = true; no112(z === 2 ? "Another boat! 不是这条船，再找一找！" : "Find the end mark! 句末标点在哪里？再找一找！"); }
      in28("fr", frt115("pull")); SFX.whoosh(); run106(T(560), function (u) { rope(x, y, u, 14); }, function () { SFX.tap(); ok ? right(b, k, x, y) : z === 2 ? other(b, k, x, y) : z === 0 ? front(b, x, y) : inside(b, k, x, y); });
    }
    function again() { in28("fx", ""); idle(); it.O.forEach(function (k, b) { in28("q" + b, lng115(k)); }); var a = bx.slice(), c = ro.slice(); run106(T(500), function (u) { bx = [mix47(a[0], BX3, u), mix47(a[1], BX3, u)]; ro = [c[0] * (1 - u), c[1] * (1 - u)]; put(0); put(1); }, function () { frz = 0; ask(); }); }
    // the front is held, the back swings out: nobody can get off
    function front(b, x, y) { SFX.boi66(); var n = wait60(2, again), s = snt115(it.O[b]); in28("q" + b, lng115(it.O[b], { v: "wave" }) + '<ellipse cx="' + (s.x0 + 14) + '" cy="29" rx="24" ry="27" fill="none"' + s19("#E5324E", 6) + "/>"); run106(T(1500), function (u) { ro[b] = (b ? 15 : 17) * Math.sin(u * 1.57) * (b ? -1 : 1) + 2 * Math.sin(u * 30); put(b); rope(x, y, 1, 14); }, n); say("n3_a", n); }
    // the loop slides off the dot of the small i: splash
    function inside(b, k, x, y) { SFX.fall47(); in28("fx", '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="15" fill="none"' + s19("#E5324E", 6) + "/>"); var n = wait60(2, again); run106(T(1000), function (u) { var v = Math.max(0, u - 0.4) / 0.6; rope(x + 30 * v, y + (BY3[b] + 74 - y) * v * v, 1, 13); }, function () { SFX.spl105(); in28("rp", rpe115("M" + FH3[0] + " " + FH3[1] + " Q" + (x + 160) + " " + (BY3[b] + 50) + " " + (x + 30) + " " + (BY3[b] + 74)) + gAt(x + 30, BY3[b] + 78, 0.5, spl109(0, 0))); n(); }); say("n3_i", n); }
    // another boat: it sails on and pulls Frog into the water
    function other(b, k, x, y) {
      in28("q" + b, lng115(k, { v: "wave", c: C114[k] })); SFS114[k](); var n = wait60(2, again), a = bx[b]; run106(T(1500), function (u) { bx[b] = a - 90 * es39(u); put(b); var X = x - 90 * es39(u); if (u < 0.45) { rope(X, y, 1, 14); return; } var v = (u - 0.45) / 0.55; in28("fr", v < 0.7 ? '<g transform="translate(' + (-60 * v).toFixed(1) + " " + (30 * v * v).toFixed(1) + ') rotate(' + (-50 * v).toFixed(1) + ' 566 288)">' + frt115("pull") + "</g>" : ""); in28("rp", rpe115("M" + (FH3[0] - 60 * v).toFixed(1) + " " + (FH3[1] + 50 * v).toFixed(1) + " Q" + ((X + FH3[0]) / 2).toFixed(1) + " " + ((y + FH3[1]) / 2 + 30).toFixed(1) + " " + X.toFixed(1) + " " + y)); }, function () { SFX.spl105(); in28("fr", gAt(500, 312, 0.8, '<g class="bob30">' + frg112() + "</g>") + spl109(500, 320)); in28("rp", ""); n(); });
      say("n3_" + KY115[k], n);
    }
    function right(b, k, x, y) {
      SFX.ri111(); SFS114[k](); confetti(20); in28("q" + b, lng115(k, { v: "wave", c: C114[k] })); var a = bx[b], o = 1 - b, a2 = bx[o]; run106(T(1500), function (u) { bx[b] = a + 14 * es39(u); put(b); bx[o] = mix47(a2, -620, u * u); put(o); rope(x + 14 * es39(u), y, 1, 14); }, function () {
        later(function () { S.scn = 1; in28("sc", scn115(k, 0)); SFX.cho102(); if (k === ".") SFX.bar111(); if (k === "!") SFX.spl105(); var n = wait60(2, function () { later(function () { fst69(6 + r, 300, 200, function () { later(function () { if (r + 1 < R3.length) { run++; playG3(r + 1, done, 0, 1); } else last(); }, T(500)); }); }, T(600)); }), z = 0; later(function () { say("s_" + KY115[k], n); }, T(350)); if (k === "!") later(n, T(2600)); else run106(T(3000), function (u) { if (k === "." || (u > 0.62 && !z)) { if (k === "?") { z = 1; SFX.pop105(); } in28("sc", scn115(k, u)); } }, n); }, T(500));
      });
    }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); later(done, T(1200)); }
    pnl106("听一听是哪条船，点一点船尾的句末标点，绳子就会把船拉住！", my, S);
    window.__c = function () { return hk73(S, my, Z.map(function (q) { return q[0]; }), Z.map(function (q) { return q[1]; }), it ? [0, 1, 2, 3, 4, 5].map(function (i) { return it.O[i > 2 ? 1 : 0] + i % 3; }) : [], { w: it && it.k + "2", r: r, id: it && it.id }); };
    item();
  }
  function open3g115(cb) {
    world('<g pointer-events="none">' + sea115() + pie115() + coi115() + frt115() + '<g id="o0"></g><g id="o1"></g></g>' + lay59(["st"])); in28("st", bar69(6)); ["?", "!"].forEach(function (k, i) { in28("o" + i, boa115(FR115[k], {})); mv73("o" + i, 760, 150 + i * 90, 1.1, 0, 1); }); run106(T(2600), function (u) { [0, 1].forEach(function (i) { mv73("o" + i, mix47(760, 190 + i * 170, es39(u)), 150 + i * 90 + 3 * Math.sin(u * 14), 1.1, 0, 1); }); }); opn60("i3", 2, [], cb);
  }
