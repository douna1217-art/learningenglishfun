  /* ================= game 1: Call the Right One. Every horn says one word; exactly the animal that is called comes ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g106(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X, H, Y = 254, FY = 176;
    world('<g pointer-events="none"><g id="bg">' + yar106('<g id="aa"></g><g id="dk"></g>') + "</g></g>" + lay59(["co", "h0", "h1", "h2"]) + hits69(3) + lay59(["fx", "tg", "st", "sf"])); in28("st", bar69(r));
    [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function item() { it = R1[r]; miss = false; X = it.A.length > 2 ? [116, 300, 484] : [180, 420]; H = it.A.length > 2 ? [276, 360, 446] : it.an === "dog" ? [320, 452] : [310, 430]; S.X = X; S.Y = [Y, Y, Y]; title(GAMES[0], (r + 1) + " / 3"); note(""); in28("tg", ""); in28("fx", ""); in28("co", cor106(r)); duck(0); put(); [0, 1, 2].forEach(function (i) { in28("h" + i, ""); in28("t" + i, ""); }); later(bump, T(300)); }
    function duck(o) { in28("dk", gAt(62, FY + 2, 0.98, dck106({ hop: o === 2, blow: o === 1, op: o === 3 }))); }
    function one(i, o) { o = o || {}; return ani106(it.an, it.A[i], { th: it.A[i] === it.w && !o.nt ? it.id : "", pot: o.pot, go: o.go }); }
    function put() { in28("aa", it.A.map(function (a, i) { return '<g id="n' + i + '">' + gAt(0, 0, 1, one(i)) + "</g>"; }).join("")); it.A.forEach(function (a, i) { mv73("n" + i, H[i], FY, 1); }); }
    // nobody knows who is called: all come at once and bump
    function bump() {
      var n = wait60(2, function () { later(horns, T(250)); }); duck(3); say(it.c, n); it.A.forEach(function (a, i) { in28("n" + i, one(i, { go: 1 })); }); var c = it.A.length > 2 ? 250 : 262, d = it.A.length > 2 ? 40 : 58, L = it.A.length - 1;
      run106(T(900), function (u) { it.A.forEach(function (a, i) { var to = c + (i - L / 2) * d; mv73("n" + i, mix47(H[i], to, es39(u)), FY - (it.an === "dog" ? 0 : 14 * Math.abs(Math.sin(u * 9.4))), 1); }); }, function () {
        SFX.boi55(); in28("fx", gAt(c, 92, 1, '<path d="M-22 6 L-32 -14 M0 0 V-24 M22 6 L32 -14"' + s19("#FFB52E", 7) + "/>")); run106(T(700), function (u) { it.A.forEach(function (a, i) { var to = c + (i - L / 2) * d; mv73("n" + i, mix47(to, H[i], es39(u)), FY - 20 * Math.sin(u * 3.14), 1, 18 * Math.sin(u * 6.28)); }); if (u > 0.4) in28("fx", ""); }, function () { put(); n(); });
      });
    }
    function horns() { duck(0); it.A.forEach(function (a, i) { horn(i, 0); in28("t" + i, hitAt(X[i], Y, it.A.length > 2 ? 168 : 220, 150)); }); ask(); }
    function horn(i, on) { in28("h" + i, gAt(X[i], Y, 1, hor106(it.A[i], HC106[it.A[i]], on))); }
    function ask() { S.busy = false; var Q = [sy106(it.n)]; it.A.forEach(function (a, i) { Q.push(function (nx) { horn(i, 1); SFX.hrn105(i); later(function () { say("w_" + a, function () { if (S.busy) return; horn(i, 0); nx(); }); }, T(260)); }); }); ask106(my, S, [function (nx) { it.A.forEach(function (a, i) { horn(i, 0); }); nx(); }].concat(Q)); }
    function tap(i) {
      if (!can28(my, S) || !it.A[i]) return; S.busy = true; hush(); note(""); SFX.tap97(); var a = it.A[i], ok = a === it.w; if (ok) { mark(!miss, rcq55(it, "kf-")); yes106(it); } else { miss = true; no106(0); }
      it.A.forEach(function (b, k) { if (k !== i) in28("h" + k, ""); }); horn(i, 1); duck(1); SFX.hrn105(i); in28("n" + i, one(i, { go: 1, pot: !ok })); $("aa").appendChild($("n" + i));
      later(function () { var n = wait60(2, ok ? function () { give(i); } : function () { sorry(i, a); }); say((ok ? "a1_" : "b1_") + it.id + (ok ? "" : "_" + a), n); in28("h" + i, ""); if (ok) in28("tg", sen106(it.P, 300, 262, 1.1)); run106(T(1000), function (u) { mv73("n" + i, mix47(H[i], it.an === "bird" ? 158 : a === "big" && it.an === "dog" ? 222 : 184, es39(u)), FY - (it.an === "dog" ? 0 : 18 * Math.abs(Math.sin(u * 9.4))), 1); }, function () { duck(0); in28("n" + i, one(i, { pot: !ok })); n(); }); }, T(420));
    }
    // the thing flies into the nest in the corner
    function give(i) { SFX.cho102(); confetti(14); duck(2); in28("n" + i, one(i, { nt: 1 })); in28("fx", '<g id="tf">' + thg105(it.id) + "</g>"); run106(T(800), function (u) { var q = arcp([150, 130], [552, 76], es39(u), 30); mv73("tf", q[0], q[1], mix47(0.8, 0.5, u)); }, function () { in28("fx", ""); in28("co", cor106(r + 1)); SFX.ding(); fst69(r, 552, 80, function () { later(function () { r++; r < R1.length ? item() : last(); }, T(500)); }); }); }
    function sorry(i, a) { SFX.boi55(); in28("n" + i, '<g class="hop97">' + one(i, { pot: 1 }) + "</g>"); say(it.X[a], function () { in28("n" + i, one(i, { go: 1, pot: 1 })); run106(T(500), function (u) { mv73("n" + i, mix47(it.an === "bird" ? 158 : a === "big" && it.an === "dog" ? 222 : 184, H[i], u), FY, 1); }, function () { put(); duck(0); ask(); }); }); }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); in28("tg", ""); duck(2); later(done, T(1300)); }
    pnl106("听一听喇叭说的词，点一点能叫对小动物的喇叭！", my, S);
    window.__a = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function dck106(o) { return '<g class="' + (o.hop ? "hop97" : "") + '">' + fig99("duck", o.hop ? "wave" : "stand", { still: 1 }) + gAt(-16, 2, 0.9, bt106()) + (o.blow ? gAt(44, -56, 0.66, hrn105("#F0B429", { on: 1 })) : "") + "</g>"; }
  function open1g106(cb) { world('<g pointer-events="none">' + R30(0, 0, 600, 334, 0, "#BDE6FB") + '<path d="M-4 170 Q150 130 320 160 T604 150 V340 H-4Z" fill="#C4E59A"/><path d="M-4 250 Q300 236 604 250 V340 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + "/>" + gAt(300, 306, 1.9, nst106(0)) + gAt(96, 312, 1.7, dck106({})) + gAt(500, 312, 1.7, brd105("mom", "stand", { flip: 1 })) + "</g>" + lay59(["st"])); in28("st", bar69(0)); opn60("i1", 0, [], cb); }
