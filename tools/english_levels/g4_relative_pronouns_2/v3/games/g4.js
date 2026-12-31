  /* ================= game 4: Read It Right! The card says who gets the present; drag it there or tap the friend ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g4(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, now = 0, H = [300, 124], bp = H.slice(), p0 = null, mvd = 0, F = {}, op = null, hid = 0;
    if (r > 3) return last5();
    world('<g pointer-events="none">' + lay59(["pc", "sn", "bx"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0" class="tapc"/>');
    mov4(function (u) { if (!p0) now = u; if (it) { in28("pc", pic42(r, now, F)); in28("bx", hid ? "" : op ? opened(u) : at4(bp[0], bp[1], A42X.pre42x(["#D9A05B", "#FFFFFF"]), 0.95, p0 ? 0 : 5 * sn4(u, 0.7))); } });
    function opened(u) { return at4(op.x, op.y, '<circle r="46" fill="#fff"' + s19(op.ok ? "#1F9D55" : "#E5533D", 5) + "/>" + at4(0, 17, gft2(it.g), 1.1)); }
    function line() { in28("sn", sen2(lit4(it.c.replace(/ (who.*)$/, " *$1*").trim()), 32, 30)); }
    function item() { it = R4[r]; miss = false; F = {}; op = null; hid = 0; H = [[60, 124], [300, 124], [470, 124], [470, 124]][r]; bp = H.slice(); title(GAMES[3], (r + 1) + " / 5"); note(""); line(); ask4(my, S, "q4_" + it.n); }
    function at(p) { var k = null, z = 62; if (p[1] < 150) return null; Z42[r].forEach(function (q) { var d = Math.abs(q[1] - p[0]); if (d < z) { z = d; k = q; } }); return k; }
    drg97(my, function () { return can28(my, S); }, function (p) { p0 = p; mvd = 0; }, function (p) { if (!p0 || S.busy) return; if (Math.hypot(p[0] - p0[0], p[1] - p0[1]) > 14 && Math.hypot(p0[0] - H[0], p0[1] - H[1] + 24) < 54) mvd = 1; if (mvd) bp = [H[0] + p[0] - p0[0], H[1] + p[1] - p0[1]]; }, function (ok, p) { if (!p0 || S.busy) return; p0 = null; var k = ok ? at(p) : null; if (!k) { bp = H.slice(); return; } go(k); });
    function go(q) {
      S.busy = true; hush(); note(""); S.tk++; SFX.tap(); var a = bp.slice(), w = q[0], ok = w === it.w; SFX.whoosh(); run106(T(600), function (u) { var v = es39(u); bp = [mix47(a[0], q[1], v), mix47(a[1], 250, v) - 30 * Math.sin(v * 3.14)]; }, function () {
        SFX.pop(); op = { x: Math.min(545, Math.max(55, q[1])), y: 116, ok: ok }; F = {}; F[w] = ok ? "joy" : "o"; ok ? right() : wrong(w);
      });
    }
    var QR = ["Mo pulls the kite of Ben. Who gets the present? To the friend whose kite Mo pulls.", "Kim fixes the bike of Dino. Who gets the present? To the friend whose bike Kim fixes.", "Kim fixes the bike of Dino. Who gets the present? To the friend who fixes Dino's bike.", "Mo gives Kim a flower. Who gets the present? To the friend who gives Kim a flower."], QC = [["Ben", "Mo"], ["Dino", "Kim"], ["Dino", "Kim"], ["Kim", "Mo"]];
    function right() { mark(!miss, rc4(it.id, "d", QR[r], QC[r], it.w, it.n < 3 ? "Whose means belongs to: " + it.w + "'s " + it.id + "." : "Who does it? " + it.w + "!")); note('<span class="ok">✓</span> ' + it.w); SFX.chime(); confetti(22); later(function () { hid = 0; r++; r < 4 ? item() : playG4(4, done, 0, 1); }, T(2000)); }
    function wrong(w) { miss = true; SFX.boing(); later(function () { no4("n4_" + it.n + w); say("n4_" + it.n + w, function () { op = null; F = {}; SFX.whoosh(); var a = bp.slice(); run106(T(500), function (u) { bp = [mix47(a[0], H[0], u), mix47(a[1], H[1], u)]; }, function () { bp = H.slice(); ask4(my, S, "q4_" + it.n); }); }); }, T(700)); }
    pnl4("<b>Who gets this present?</b>", "读卡片，把礼物拖给对的朋友，也可以点一点朋友！", "", my, S); $("hear").classList.add("sm4");
    H4 = function () { return it ? hk4(4, r, my, S, it.id, 0, Z42[r].map(function (q) { return [q[0], q[0] === it.w, [q[1], 262]]; })) : null; }; item();
    /* the last card: the child writes it */
    function last5() {
      it = R4[4]; var n = 0, X = [], T7 = it.T, B = {}, joy = 0; title(GAMES[3], "5 / 5"); world('<g pointer-events="none"><g id="sc"></g>' + R30(0, 190, 600, 140, 0, "#C98A45") + '<path d="M0 190 H600"' + s19("#8A5A20", 6) + "/>" + '<g id="sl"></g><g id="tl"></g></g><g id="ta"></g>'); pnl4("<b>Write a card for Mia!</b>", "按顺序点词块，写出给 Mia 的卡片！", "", my, S); $("hear").classList.add("sm4"); mov4(function (u) { in28("sc", lst2(u, joy)); });
      var ws = T7.map(function (t) { return Math.max(88, wd20(t, 28) + 28); }); [[0, 1, 2], [3, 4, 5]].forEach(function (q, j) { var s = q.reduce(function (a, i) { return a + ws[i] + 14; }, -14), x = 300 - s / 2; q.forEach(function (i) { X[i] = [x + ws[i] / 2, 262 + j * 46, ws[i]]; x += ws[i] + 14; }); });
      function K(w) { return w === "whose" ? "w" : w === "box" ? "n" : w === "made" ? "v" : ""; }
      function draw() { in28("sl", R30(12, 196, 576, 42, 10, "#FFFDF4", K19, 3) + row4(it.S.slice(0, n).map(function (w) { return [w + (n === 5 && w === "us happy" ? "." : ""), K(w)]; }).concat(n < 5 ? [["", "gap"]] : []), 300, 217, 27, 560).h.replace(/height="45\.9[^"]*"/g, 'height="38"')); in28("tl", T7.map(function (t, i) { return B[i] || n === 5 ? "" : R30(X[i][0] - X[i][2] / 2, X[i][1] - 20, X[i][2], 40, 10, "#fff", K19, 4) + tt9(t, X[i][0], X[i][1] + 10, 28, K19, 700); }).join("")); }
      $("ta").innerHTML = T7.map(function (t, i) { return '<rect id="h' + i + '" class="tapc" x="' + (X[i][0] - X[i][2] / 2 - 6) + '" y="' + (X[i][1] - 23) + '" width="' + (X[i][2] + 12) + '" height="46" fill="#fff" fill-opacity="0"/>'; }).join(""); T7.forEach(function (t, i) { $("h" + i).addEventListener("click", function () { put(i); }); });
      function put(i) {
        if (!can28(my, S) || B[i]) return; hush(); S.tk++; note(""); var t = T7[i]; if (t === it.S[n]) { B[i] = 1; n++; SFX.pop(); bz(392 * Math.pow(1.122, n), 0, 0.14, "triangle", 0.2); draw(); if (n === 5) { S.busy = true; solved(); } return; }
        S.busy = true; miss = true; SFX.boing(); run106(T(400), function (u) { $("sl").setAttribute("transform", "translate(" + (6 * Math.sin(u * 25)).toFixed(1) + " 0)"); }, function () { $("sl").setAttribute("transform", ""); }); var k = t === "who" && n === 1 ? "n4_5w" : "n4_5" + n; no4(k); say(k, function () { ask4(my, S, S.k); });
      }
      function solved() { $("ta").innerHTML = ""; mark(!miss, rc4("build", "d", "Mia is the friend ___ box made us happy.", ["who", "whose"], "whose", "After the gap comes box. Box is a noun, so we use whose.")); note('<span class="ok">✓</span>'); confetti(30); SFX.fanfare(); joy = 1; say("f4_5", function () { later(function () { end4(function () { par4(done); }); }, T(300)); }); }
      draw(); H4 = function () { return hk4(4, 4, my, S, "build", n, T7.map(function (t, i) { return B[i] ? null : [t, t === it.S[n], [X[i][0], X[i][1]]]; }).filter(function (q) { return q; })); }; ask4(my, S, "q4_5");
    }
  }
  // the ending: the friends bring Mia a present, too
  function end4(done) {
    run++; var my = run, v = 0; H4 = null; world('<g pointer-events="none">' + gdn2(220, 1) + lmp2(30) + lay59(["o0", "o1"]) + "</g>"); pn31("<b>Look and listen!</b>", "看一看，听一听！"); gtitle.innerHTML = "<b>🎁 A present for Mia</b><span>给 Mia 的礼物</span>";
    mov4(function (u) { in28("o0", [["Kim", 56], ["Ben", 142], ["Dino", 370], ["Mo", 450]].map(function (q) { return at4(q[1], 312, v < 2 ? gif2(q[0]) : who2(q[0], { face: q[0] === "Dino" ? "" : "joy", L: [-42, -92], R: [42, -92] }), q[0] === "Mo" ? 0.95 : 0.98); }).join("") + at4(545, 314, bolt4({ face: "joy", R: v > 1 ? [38, -110] : [50, -14] }), 0.72)); in28("o1", at4(256, 316, v ? gif2("Mia") : fr4("Mia", { face: "o" }), 1.22)); });
    SFX.whoosh(); later(function () { v = 1; SFX.chime(); confetti(30); say("b1", function () { v = 2; say("b2", function () { later(done, T(700)); }); }); }, T(700));
  }
  var open4g4 = opn4("i4", 3, function () { return gdn2(206, 1) + lmp2(14); }, function (u) { in28("o0", at4(300, 318, bolt4({ face: "joy", L: [-52, -76], R: [52, -76] }), 1.15) + ["Kim", "Ben", "Dino", "Mo"].map(function (w, i) { var x = [80, 170, 430, 520][i]; return at4(x, 306, A42X.pre42x(["#D9A05B", "#FFFFFF"]), 1.05, 4 * sn4(u + i * 0.3)) + at4(x, 206 + 3 * sn4(u + i * 0.2), R30(-34, -22, 68, 44, 6, "#FFFDF4", K19, 4) + '<path d="M-20 -7 H20 M-20 6 H8"' + s19("#C2255C", 4) + "/>"); }).join("")); });
