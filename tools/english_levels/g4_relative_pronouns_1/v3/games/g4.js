  /* ================= game 4: Step Forward! Four clues, six friends; who fits steps forward, until one friend is left ================= */
  var N44 = ["Mia", "Kim", "Ben", "Leo", "Lily", "Dino"], P44 = [[2, 0], [0, 0], [1, 1], [1, 0], [0, 1], [2, 1]];
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g4(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, ST = {}, inn = N44.slice(), F = [], bad = null;
    if (r) inn = R4[Math.min(r, 4) - 1].F.slice();
    function pos(w) { var q = P44[N44.indexOf(w)]; return [101 + q[0] * 199, 84 + q[1] * 163]; }
    function board() {
      world('<g pointer-events="none">' + R30(0, 0, 600, 330, 0, "#2A3154") + lay59(N44.map(function (w) { return "c" + w; }).concat("fx")) + "</g>" + N44.map(function (w, i) { var p = pos(w); return '<rect id="h' + i + '" class="tapc" x="' + (p[0] - 98) + '" y="' + (p[1] - 81) + '" width="196" height="162" fill="#fff" fill-opacity="0"/>'; }).join("")); N44.forEach(function (w, i) { $("h" + i).addEventListener("click", function () { tap(w); }); });
      mov4(function (u) { N44.forEach(function (w) { var p = pos(w), x = p[0] + (bad === w ? 5 * sn4(u, 4) : 0); in28("c" + w, at4(x, p[1], crd4(w, ST[w], u), ST[w] === "on" ? 1.02 : 1)); }); });
    }
    function item() {
      it = R4[r]; if (r === 4) return build(); miss = false; F = []; note(""); title(GAMES[3], (r + 1) + " / 5"); N44.forEach(function (w) { ST[w] = inn.indexOf(w) < 0 ? "out" : ""; }); in28("fx", "");
      pnl4('<span class="ev4">' + evi4(it.n) + "<span>" + it.ev + "</span></span><b>" + it.ask + "</b>", r === 3 ? "只有一个朋友符合，点一点！" : "符合的朋友可能不止一个，都要点出来！", "", my, S); $("hear").classList.add("sm4"); if (r === 3) SFX.tick4(); ask4(my, S, "q4_" + it.n);
    }
    function tap(w) {
      if (!can28(my, S) || r > 3) return; if (ST[w] === "out") { SFX.boi55(); bad = w; return later(function () { bad = null; }, T(300)); } if (ST[w] === "on") return SFX.pop(); hush(); S.tk++; note("");
      if (it.F.indexOf(w) >= 0) { ST[w] = "on"; F.push(w); SFX.chime(); if (F.length < it.F.length) { var t = S.tk; return later(function () { if (S.tk === t && can28(my, S)) say("more"); }, T(FAST ? 90000 : 6000)); } S.busy = true; return later(all, T(500)); }
      S.busy = true; miss = true; bad = w; SFX.boing(); later(function () { bad = null; }, T(700)); ring(w); no4("n4_" + it.n + w); say("n4_" + it.n + w, function () { in28("fx", ""); ask4(my, S, "q4_" + it.n); });
    }
    // the ring shows the place that does not fit
    function ring(w) { var p = pos(w), q = r === 0 ? [w === "Dino" ? -46 : -56, 66, 34, 17] : r === 1 ? [20, 52, 32, 27] : r === 2 ? [8, 14, 32, 26] : [62, 52, 38, 34]; in28("fx", '<ellipse cx="' + (p[0] + q[0]) + '" cy="' + (p[1] + q[1]) + '" rx="' + q[2] + '" ry="' + q[3] + '" fill="none"' + s19("#E5324E", 7) + "/>"); }
    var EX = [["the friend ___ wears boots", ["who", "which"], "who"], ["Which friend has a cat? The friend ___ has a cat.", ["who", "which"], "who"], ["a cat ___ wears a hat", ["that", "who"], "that"], ["the box ___ ticks", ["that", "who"], "that"]];
    function all() { mark(!miss, rc4(it.id, "d", EX[r][0], EX[r][1], EX[r][2], EX[r][2] === "who" ? "A friend is a person, so we use who." : "For a thing or an animal we use that or which.")); note('<span class="ok">✓</span> ' + it.F.join(", ")); SFX.ding(); confetti(16); N44.forEach(function (w) { if (it.F.indexOf(w) < 0) ST[w] = "out"; }); inn = it.F.slice(); later(function () { r++; item(); }, T(1500)); }
    /* the last page: the sentence that solves the case */
    function build() {
      miss = false; run++; my = run; var n = 0, X = [], T7 = it.T, sh = 0, B = {}, tie = 0; title(GAMES[3], "5 / 5"); S = { busy: true };
      world('<g pointer-events="none"><g id="sc"></g>' + R30(0, 192, 600, 138, 0, "#26305A") + '<path d="M0 192 H600"' + s19("#141A33", 6) + "/>" + '<g id="sl"></g><g id="tl"></g></g><g id="ta"></g>'); pnl4("<b>Who took the bow tie?</b>", "谁拿走了领结？按顺序点词块，写出破案的句子！", "", my, S); $("hear").classList.add("sm4");
      mov4(function (u) { in28("sc", '<g transform="translate(0 -46)">' + lin4({ tie: S.sheet > 0, sheet: S.sheet || 0 }) + "</g>" + at4(180, 186, buc4(), 0.9) + at4(112, 184, fr4("Mia", { boots: BO4, face: S.sheet ? "joy" : "o", L: S.sheet ? [-42, -92] : [-10, -46], R: S.sheet ? [42, -92] : [10, -46] }), 0.98) + at4(484, 186, bolt4({ tie: 0, face: S.sheet ? "joy" : "" }), 0.82)); });
      // two rows of tiles, the sentence grows above them
      var ws = T7.map(function (t) { return Math.max(84, wd20(t, 27) + 26); }), R = [[0, 1, 2, 3], [4, 5, 6]]; R.forEach(function (q, j) { var s = q.reduce(function (a, i) { return a + ws[i] + 10; }, -10), x = 300 - s / 2; q.forEach(function (i) { X[i] = [x + ws[i] / 2, 255 + j * 47, ws[i]]; x += ws[i] + 10; }); });
      function draw() { in28("sl", row4(it.S.slice(0, n).map(function (w) { return [w + (n === 6 && w === "the bow tie" ? "." : ""), w === "who" ? "w" : ""]; }).concat(n < 6 ? [["", "gap"]] : []), 300, 212, 27, 570, "#fff").h); in28("tl", T7.map(function (t, i) { return B[i] || n === 6 ? "" : R30(X[i][0] - X[i][2] / 2, X[i][1] - 20, X[i][2], 40, 10, "#fff", "#8FA2DC", 4) + tt9(t, X[i][0], X[i][1] + 10, 27, K19, 700); }).join("")); }
      $("ta").innerHTML = T7.map(function (t, i) { return '<rect id="h' + i + '" class="tapc" x="' + (X[i][0] - X[i][2] / 2 - 4) + '" y="' + (X[i][1] - 23) + '" width="' + (X[i][2] + 8) + '" height="46" fill="#fff" fill-opacity="0"/>'; }).join(""); T7.forEach(function (t, i) { $("h" + i).addEventListener("click", function () { put(i); }); });
      function put(i) {
        if (!can28(my, S) || B[i]) return; hush(); S.tk++; note(""); var t = T7[i]; if (t === it.S[n]) { B[i] = 1; n++; SFX.pop(); bz(392 * Math.pow(1.122, n), 0, 0.14, "triangle", 0.2); draw(); if (n === 6) { S.busy = true; solved(); } return; }
        S.busy = true; miss = true; SFX.zap4(); run106(T(400), function (u) { $("sl").setAttribute("transform", "translate(" + (6 * Math.sin(u * 25)).toFixed(1) + " 0)"); }, function () { $("sl").setAttribute("transform", ""); }); var k = t === "which" && n === 3 ? "n4_5w" : "n4_5" + n; no4(k); say(k, function () { S.busy = false; });
      }
      function solved() {
        $("ta").innerHTML = ""; mark(!miss, rc4(it.id, "d", "Mia is the friend ___ took the bow tie.", ["who", "which"], "who", "Mia is a person, so we use who.")); note('<span class="ok">✓</span>'); confetti(30); SFX.fanfare(); say("f4_5", function () { SFX.whoosh(); run106(T(900), function (u) { S.sheet = 420 * es39(u); }, function () { SFX.drip4(); say("y4", function () { later(function () { end4(function () { par4(done); }); }, T(300)); }); }); });
      }
      draw(); H4 = function () { return hk4(4, 4, my, S, "build", n, T7.map(function (t, i) { return B[i] ? null : [t, t === it.S[n], [X[i][0], X[i][1]]]; }).filter(function (q) { return q; })); }; ask4(my, S, "q4_5");
    }
    if (r < 4) board(); H4 = function () { return it && r < 4 ? hk4(4, r, my, S, it.id, F.length, N44.filter(function (w) { return ST[w] === ""; }).map(function (w) { return [w, it.F.indexOf(w) >= 0, pos(w)]; })) : null; }; item();
  }
  // the ending: Bolt has the bow tie again and turns to the child
  function end4(done) {
    run++; var my = run, S = { v: 0 }; H4 = null; world('<g pointer-events="none">' + shp4({ plain: 1 }) + lay59(["o0", "o1", "o2"]) + "</g>"); pn31("<b>Look and listen!</b>", "看一看，听一听！"); gtitle.innerHTML = "<b>💛 The last memory</b><span>最后一段记忆</span>";
    mov4(function (u) {
      var a = S.v < 1 ? 0 : S.v < 2 ? S.t : 1; in28("o0", (a < 1 ? at4(mix47(430, 700, a), 314, fr4("Mia", { boots: BO4, face: "joy", L: S.v ? [-29, -23] : [-44, -64] }), 1.1) + at4(mix47(520, 780, a), 314, din51({ face: "" }), 1.1) : "")); if (!S.v) in28("o1", at4(374, 244, tie4(), 1.1)); else in28("o1", "");
      in28("o2", at4(mix47(200, 206, a), mix47(314, 322, a), bolt4({ tie: S.v ? 1 : 0, face: "joy", R: S.v === 2 ? [58, -86] : S.v ? [50, -14] : [58, -58] }), mix47(1.1, 1.62, a)) + (S.v === 2 ? at4(452, 150, you4(u), 1) : ""));
    });
    say("b1", function () { S.v = 1; S.t = 0; SFX.on4(); later(function () { SFX.whoosh(); run106(T(800), function (u) { S.t = es39(u); }, function () { S.v = 2; SFX.chime(); confetti(40); say("b2", function () { later(done, T(1200)); }); }); }, T(500)); });
  }
  function you4(u) { return '<g transform="rotate(' + (2 * sn4(u, 0.6)).toFixed(1) + ')">' + R30(-104, -104, 208, 208, 12, "#FFD84D", "#8A5A08", 6) + R30(-84, -84, 168, 168, 6, "#EAF6FF", "#8A5A08", 4) + ray4(66, 78, 14, "#FFB62E") + star31(0, -10, 56, "#FFD84D", "#C98A1C") + tt9("YOU", 0, 66, 40, "#C2261B", 800) + "</g>"; }
  var open4g4 = opn4("i4", 3, function () { return shp4({}); }, function (u) { in28("o0", at4(300, 318, bolt4({ tie: 0, face: "sad", L: [-22, -66], R: [22, -66] }), 1.25) + tt9("?", 200, 130 + 5 * sn4(u), 74, "#E5533D", 800) + tt9("?", 404, 116 - 5 * sn4(u), 58, "#2F6FD6", 800)); });
