  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  if (!SFX.honk) SFX.honk = function () { [0, 0.24].forEach(function (d) { beepX(311, d, 0.2, "square"); beepX(392, d, 0.2, "square"); }); };
  SFX.hiss44 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "highpass", 5200, 0.12, 0.7); };

  /* ================= game 1: Toy Rain. Only by ear: one, or more than one? ================= */
  function playG1(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [198, 416], Y = 66, F = [214, 400], miss = false, WG = [];
    world(lwn39() + '<g id="am"></g><g id="wn"></g><g id="fr"></g><g id="nt"></g><g id="rn"></g><g id="cl"></g><g id="fx" pointer-events="none"></g>');
    function frogs(o) { in28("fr", F.map(function (x) { return gAt(x, 306, 0.9, pic38("frog", o || { arm: "up" })); }).join("")); }
    function net(d) { in28("nt", gAt(307, 306, 1, net44(d || 0))); }
    function clouds(k) { in28("cl", O.map(function (w, i) { return btn40("cc" + i, X[i], Y, '<g class="' + (k === i ? "wob39" : "bobp34") + '" style="animation-delay:-' + i * 0.7 + 's">' + gAt(0, 0, 0.92, cld44(it.id, w === it.id ? "" : "s", { plain: 1, fs: 46 })) + "</g>", 200, 96); }).join("")); O.forEach(function (w, i) { ends37("cc", i, go); }); }
    function wag() { in28("wn", gAt(116, 318, 1, wag44(WG))); }
    function ask(pre) { frogs(); net(); clouds(); in28("rn", ""); S.busy = false; sayAll((pre || []).concat(["q1_" + it.id])); }
    function item() { it = R1[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); in28("am", amb44(V44(0, r))); wag(); ask(first && !S.told ? ["i1"] : []); S.told = 1; }
    // n things fall out of cloud i into the net
    function rain(i, n, cb) { in28("rn", '<g id="r0"></g><g id="r1"></g><g id="r2"></g>'); var P = n === 1 ? [307] : [252, 307, 362], k; for (k = 0; k < n; k++) in28("r" + k, thg44(it.id, { i: k })); SFX.whoosh();
      run37(T(1000), function (u) { for (k = 0; k < n; k++) { var v = Math.max(0, Math.min(1, u * 1.4 - k * 0.14)), y = 90 + 176 * v * v; pos40("r" + k, X[i] + (P[k] - X[i]) * v, y, 0.62, 200 * v); } net(u > 0.7 ? 10 * Math.sin((u - 0.7) * 10) : 0); }, function () { for (k = 0; k < n; k++) pos40("r" + k, P[k], 268, 0.62); net(4); SFX.boing(); cb(P); }); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.w, n = w === it.id ? 1 : 3; SFX.pop39(); clouds(i);
      if (ok) { S.over = true; mark(!miss, rcq31(it, "tr-")); ok31("<b>" + it.w + "</b>"); return rain(i, n, function (P) { right(n, P); }); }
      miss = true; if (n === 1) return rain(i, 1, function () { lonely(); }); flood(i);
    }
    function right(n, P) {
      SFX.ding(); in28("fx", gAt(307, 176, 1, '<g class="pop28">' + wcd44(it.id, n > 1 ? "s" : "", { fs: 46 }) + "</g>")); say("q1_" + it.id); SFX.cheer(); in28("am", amb44(V44(0, r + 1)));
      later(function () { run37(T(700), function (u) { for (var k = 0; k < n; k++) { var x1 = 74 + ((WG.length + k) % 4) * 28, y1 = WG.length + k < 4 ? 288 : 260; pos40("r" + k, P[k] + (x1 - P[k]) * u, 268 + (y1 - 268) * u - 120 * Math.sin(u * 3.14), 0.62 - 0.2 * u); } }, function () { for (var k = 0; k < n; k++) WG.push(it.id); in28("rn", ""); wag(); SFX.pop(); r++; if (r >= R1.length) return last(); later(item, T(500)); }); }, T(900));
    }
    function last() { in28("fx", ""); in28("cl", ""); SFX.cheer(); confetti(40); run37(T(1700), function (u) { frogsUp(u); in28("wn", gAt(116 + 540 * u * u, 318, 1, wag44(WG))); }, function () { done(); }); }
    function frogsUp(u) { in28("fr", F.map(function (x, i) { return gAt(x, 306 - 40 * Math.abs(Math.sin(u * 9.4 + i)), 0.9, pic38("frog", { arm: "up", face: "o" })); }).join("")); }
    // only one comes: it lands on the head of one frog, the net stays empty
    function lonely() { run37(T(700), function (u) { pos40("r0", 307 + (F[0] - 307) * u, 268 + (228 - 268) * u - 90 * Math.sin(u * 3.14), 0.62, 360 * u); }, function () { SFX.shut38(); frogs({ face: "o" }); net(); in28("fx", gAt(307, 214, 1, '<g class="pop28">' + tt9("?", 0, 0, 64, "#7A3FD0", 800) + "</g>")); say(wrong33("e1_" + it.id), function () { in28("fx", ""); ask(); }); }); }
    // far too many: they bury the frogs, only the eyes look out
    function flood(i) {
      var P = [], a, b; for (a = 0; a < 4; a++) for (b = 0; b < 7 - (a % 2); b++) P.push([176 + (a % 2) * 22 + b * 44, 312 - a * 34]); in28("rn", P.map(function (q, k) { return '<g id="r' + k + '"></g>'; }).join("")); P.forEach(function (q, k) { in28("r" + k, thg44(it.id, { i: k })); pos40("r" + k, X[i], -60, 0.6); }); SFX.zoom40();
      run37(T(1700), function (u) { P.forEach(function (q, k) { var v = Math.max(0, Math.min(1, u * 2.6 - k * 0.062)); pos40("r" + k, X[i] + (q[0] - X[i]) * v, v === 0 ? -60 : 80 + (q[1] - 80) * v * v, 0.6, 30 * Math.sin(k * 9) + 180 * (1 - v)); }); }, function () { SFX.boom19(); in28("fx", F.map(function (x, k) { return '<g class="bobp34" style="animation-delay:-' + k * 0.6 + 's">' + eys44(x, 222) + "</g>"; }).join("")); say(wrong33("e1_" + it.id), function () { in28("fx", ""); SFX.whoosh(); ask(); }); });
    }
    pn31("<b>Listen! Tap the right cloud!</b>", "听一听：是一个，还是一个以上？点一朵云！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item();
  }

  /* ================= game 2: Catch the S! It hides behind the word that means more than one ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, X = [], Y = 40, miss = false, WW = [];
    world('<g id="bg"></g><g id="sn"></g><g id="wd"></g><g id="fx" pointer-events="none"></g>');
    function lay() { var gp = 9, t; WW = it.W.map(function (w) { return Math.max(80, wd20(w, 36) + 26); }); t = WW.reduce(function (a, b) { return a + b; }, 0) + gp * (WW.length - 1); var x = Math.max(78, 306 - t / 2); X = WW.map(function (w) { var c = x + w / 2; x += w + gp; return c; }); }
    function card(i, o) { return R30(-WW[i] / 2, -27, WW[i], 54, 12, o ? K44.more[2] : "#fff", o ? K44.more[0] : "#5B6B86", 5) + tt9(it.W[i] + (i === it.W.length - 1 ? it.end : ""), 0, 13, 36, K19, 800); }
    function words() { in28("wd", it.W.map(function (w, i) { return btn40("ww" + i, X[i], Y, card(i), WW[i], 80); }).join("")); it.W.forEach(function (w, i) { ends37("ww", i, go); }); }
    function scene(n) { in28("bg", drk44(it.id, n, V44(1, r))); }
    function ask(pre) { words(); S.busy = false; sayAll((pre || []).concat(["q2_" + it.id])); }
    function item() { it = R2[r]; miss = false; S.over = false; lay(); title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fx", ""); in28("sn", ""); scene(3); ask(first && !S.told ? ["i2"] : []); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = it.W[i], ok = w === it.w; SFX.pop39(); if (ok) { S.over = true; mark(!miss, rcq31(it, "cs-")); ok31("<b>" + it.w + "</b>"); return right(i); }
      miss = true; var k = w === "bus" || w === "dress" || w === "has" || w === "two" ? w : "x";
      // the card flies up: nobody is behind it
      run37(T(600), function (u) { var e = $("ww" + i); if (e) e.setAttribute("transform", "translate(0 " + (84 * Math.sin(u * 3.14)).toFixed(1) + ") rotate(" + (360 * u).toFixed(1) + " " + X[i].toFixed(1) + " " + Y + ")"); }, function () { SFX.boing();
        var g = $("bg"); if (w === "bus") { SFX.honk(); run37(T(700), function (u) { g.setAttribute("transform", "translate(" + 6 * Math.sin(u * 50) + " 0)"); }, function () { g.removeAttribute("transform"); }); }
        in28("fx", gAt(X[i], 118, 1, '<g class="pop28">' + R30(-86, -24, 172, 48, 12, "#fff", "#7A3FD0", 4) + tt9(w === "bus" ? "one bus" : w === "dress" ? "one dress" : "nobody!", 0, 11, 32, "#7A3FD0", 800) + "</g>"));
        say(wrong33("e2_" + k), function () { in28("fx", ""); ask(); });
      });
    }
    function right(i) {
      var x = X[i]; in28("ww" + i, gAt(X[i], Y, 1, card(i, 1))); in28("sn", '<g id="s9">' + snake27({ face: "o" }) + "</g>"); SFX.hiss44();
      run37(T(650), function (u) { pos40("s9", x + (x < 330 ? 60 : -60) * u, 60 + 150 * u - 50 * Math.sin(u * 3.14), 0.4 + 0.5 * u); }, function () {
        in28("fx", gAt(x, 122, 1.05, '<g class="pop28">' + his44() + "</g>")); say("hey", function () {
          in28("fx", ""); var sx = x + (x < 330 ? 60 : -60); SFX.zoom40(); run37(T(900), function (u) { pos40("s9", sx + (660 - sx) * u * u, 210 + 90 * Math.min(1, u * 2) - 26 * Math.abs(Math.sin(u * 14)), 0.9); }, function () {
            in28("sn", ""); SFX.pop(); sparkle(306, 200, true); in28("bg", drk44(it.id, 1, V44(1, r + 1))); var W = Math.max(120, wd20(it.W2, 36) + 40);
            in28("wd", gAt(306, Y, 1, '<g class="pop28">' + R30(-W / 2, -27, W, 54, 12, K44.one[2], K44.one[0], 5) + tt9(it.W2, 0, 13, 36, K19, 800) + "</g>")); ok31("<b>" + it.w + " → " + it.sg + "</b>");
            say("a2_" + it.id, function () { later(function () { r++; if (r >= R2.length) { SFX.cheer(); confetti(40); return say("gone2", function () { later(done, T(500)); }); } item(); }, T(600)); }); }); }); });
    }
    pn31("<b>Find S! Which word means more than one?</b>", "小 S 藏在一个单词后面！哪个词表示“一个以上”？点它！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: it.W, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    item();
  }

  /* ================= game 3: Rocket Move. The engine s or es clicks onto the word and the rocket flies on ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [212, 412], Y = 274, miss = false, RX = 306, RY = 142;
    world('<g id="bg"></g><g id="rk"></g><g id="en"></g><g id="fx" pointer-events="none"></g>');
    function toys(c) { return gAt(18, -40, 1, '<g class="' + (c || "") + '">' + gAt(0, 0, 0.66, row44(it.id, 3, { gap: 1.02 })) + "</g>"); }
    function rocket(end, c, eng) { in28("rk", '<g id="ro">' + (eng ? gAt(196, 0, 0.9, eng44(eng, eng)) : "") + roc44(it.id, end, toys(c)) + "</g>"); pos40("ro", RX, RY); }
    function engines(k) { in28("en", O.map(function (t, i) { return k === i ? "" : btn40("eg" + i, X[i], Y, '<g class="' + (k == null ? "bobp34" : "") + '" style="animation-delay:-' + i * 0.6 + 's">' + gAt(0, 0, 1.12, eng44(t)) + "</g>", 130, 92); }).join("")); O.forEach(function (t, i) { ends37("eg", i, go); }); }
    function sky(k) { in28("bg", gnd44(r) + (r === 3 ? gAt(114, 240, 0.62, hom44()) : "") + amb44(V44(2, r + (k || 0)))); }
    function ask(pre) { rocket("", ""); engines(); S.busy = false; sayAll((pre || []).concat(["q3_" + it.id])); }
    function item() {
      it = R3[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("fx", ""); in28("en", ""); sky(); if (first && !S.told) { S.told = 1; return ask(["i3"]); }
      rocket("", ""); SFX.eng40(); run37(T(1000), function (u) { pos40("ro", 860 + (RX - 860) * es39(u), RY + 10 * Math.sin(u * 9)); }, function () { ask(); });
    }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var t = O[i], ok = t === it.ans; SFX.pop39(); engines(i); in28("fx", '<g id="ef">' + eng44(t) + "</g>");
      if (ok) { S.over = true; mark(!miss, rcq31(it, "rm-")); ok31("<b>" + it.id + " + " + it.e + " = " + plu44(it.id) + "</b>"); } else miss = true;
      var x1 = ok ? RX + 196 : RX + 246; run37(T(560), function (u) { pos40("ef", X[i] + (x1 - X[i]) * es39(u), Y + (RY - Y) * es39(u), 1.12 - 0.22 * u, ok ? 0 : 20 * Math.sin(u * 20)); }, function () { ok ? fly() : cough(t); });
    }
    function fly() {
      SFX.shut38(); SFX.ding(); in28("fx", ""); rocket(it.e, "hop38", it.e); sparkle(RX + 90, RY, true); in28("en", "");
      say("a3_" + it.id, function () { sky(1); SFX.zoom40(); SFX.eng40(); if (r >= R3.length - 1) return home();
        run37(T(1300), function (u) { pos40("ro", RX - 700 * u * u, RY - 60 * u * u, 1, 4 * u); }, function () { r++; item(); }); });
    }
    function home() { SFX.cheer(); in28("rk", '<g id="ro">' + roc44(it.id, it.e, "") + gAt(196, 0, 0.9, eng44(it.e)) + "</g>"); pos40("ro", 356, 128); confetti(40);
      in28("fx", R3.map(function (q, k) { return '<g id="hh' + k + '">' + gAt(0, 0, 0.34, row44(q.id, 3)) + "</g>"; }).join("")); run37(T(1400), function (u) { R3.forEach(function (q, k) { pos40("hh" + k, 230 + k * 60 + (150 + k * 106 - 230 - k * 60) * u, 90 + 214 * u - 60 * Math.sin(u * 3.14)); }); }, function () { SFX.fanfare(); say("fin3", function () { later(done, T(600)); }); }); }
    // the wrong engine never touches the word: it coughs, pops off and whistles away
    function cough(t) {
      var x0 = RX + 246, puf = function (k) { return gAt(x0 - 40, RY - 40 - k * 16, 1, foam41([[0, 0, 14], [18, -10, 18], [38, 0, 13]])); }; SFX.kick40(); in28("fx", '<g id="ef">' + eng44(t) + '</g><g id="pf">' + puf(0) + "</g>"); pos40("ef", x0, RY, 0.9);
      run37(T(600), function (u) { pos40("ef", x0 + 5 * Math.sin(u * 50), RY, 0.9, 8 * Math.sin(u * 40)); }, function () { SFX.bang40(); rocket("", "shv40"); SFX.zoom40(); in28("pf", puf(1));
        run37(T(1300), function (u) { pos40("ef", x0 - 260 * Math.sin(u * 5) - 60 * u, RY - 210 * u + 60 * Math.sin(u * 14), 0.9 - 0.5 * u, 1080 * u); }, function () { in28("fx", ""); rocket("", ""); }); say(wrong33("e3_" + it.id), function () { in28("fx", ""); ask(); }); });
    }
    pn31("<b>Which engine fits the word?</b> Tap it!", "给火箭装上发动机！这个单词要加 s 还是 es？点一个！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }

  /* ================= game 4: My Opening Party. The child fills its own party table ================= */
  var SL44 = [[180], [228, 278], [326], [374, 424]];
  function own44() { return my17.e && my17.e.length === 4 ? my17.e : ["cake", "hat", "ball", "box"]; }
  function onT44(E, n, sk) { return E.slice(0, n).map(function (w, i) { return i === sk ? "" : SL44[i].map(function (x, k) { return gAt(x, 238, 0.52, thg44(w, { i: k + i })); }).join(""); }).join(""); }
  function pty44(E, n, v, o, sk) { return frt44({ t: 8.8 }) + amb44(v) + gst44(98, "cat", o) + gst44(504, "bear", o) + tbl44() + onT44(E, n, sk); }
  function playG4(r, done, first) {
    var it = R4[r]; if (r === 0 || !my17.e) my17.e = [];
    pick37({ t: ["4. My Opening Party · " + (r + 1) + " / 4", "我的开门派对", "<b>Your party!</b> What do you want on the table? Pick one!", "你的派对你做主！桌上摆什么？选一个！"], k: "pw", O: it.A, X: [166, 434], w: 220, h: 226, y: 176, bg: frt44({ t: 8.8 }), pic: function (v) { return gAt(0, 46, 1.35, thg44(v)) + tt9(v, 0, 96, 40, K19, 800); }, say: function (v) { return "w_" + v; }, cb: function (w) { tab44g(r, w, done); } });
    if (r === 0 && first) say("i4");
  }
  function tab44g(r, w, done) {
    run++; var my = run, it = R4[r], S = { busy: true }, miss = false, X = [206, 394], Y = 288, P = plu44(w), A = it.n === 1 ? w : P, O = shuffle([w, P]), nn = it.n === 1 ? "one" : "two", E = my17.e, fs = 36;
    title(GAMES[3], (r + 1) + " / 4"); world('<g id="bg"></g><g id="rn"></g><g id="tg"></g><g id="se"></g><g id="fx" pointer-events="none"></g>');
    function sent(full) { var a = "I see " + nn, wa = wd20(a, fs) + 12, g = full ? wd20(A, fs) : 110, wd = wa + g + 52, x = -wd / 2 + 20; S.gp = 300 + x + wa + g / 2; in28("se", gAt(300, 34, 1, (full ? '<g class="pop28">' : "<g>") + R30(-wd / 2, -30, wd, 60, 13, "#fff", full ? "#1F9E5A" : K19, 5) + '<text x="' + x + '" y="13" font-size="' + fs + '" font-weight="800" fill="' + K19 + '" style="font-family:Fredoka,sans-serif">' + a + "</text>" + (full ? wrd44(w, it.n === 1 ? "" : ES44[w] ? "es" : "s", x + wa + g / 2, 13, { fs: fs }) : R30(x + wa, -22, g, 44, 9, "#FFF3B0", "#E08A00", 4)) + tt9(".", x + wa + g + 8, 13, fs, K19, 800) + "</g>")); }
    function crd(t) { return wcd44(w, t === w ? "" : ES44[w] ? "es" : "s", { plain: 1, fs: 36, w: 172 }); }
    function cards(k) { in28("tg", O.map(function (t, i) { return k === i ? "" : btn40("gc" + i, X[i], Y, crd(t), 180, 80); }).join("")); O.forEach(function (t, i) { ends37("gc", i, go); }); }
    function base(o) { in28("bg", pty44(E, r, V44(3, r), o)); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var t = O[i], ok = t === A; SFX.pop39(); cards(i); in28("fx", '<g id="fc">' + crd(t) + "</g>");
      if (ok) { S.over = true; mark(!miss, rcq31({ id: it.id, tag: it.tag, q: "I see " + nn + " ☐. Which word fits?", opts: [w, P], ans: A, vt: up1(nn) + " " + A + "." }, "mp-")); ok31("<b>I see " + nn + " " + A + ".</b>"); my17.e = my17.e.slice(0, r).concat([w]); E = my17.e; } else miss = true;
      run37(T(480), function (u) { pos40("fc", X[i] + (S.gp - X[i]) * es39(u), Y + ((ok ? 34 : 104) - Y) * es39(u), 1 - 0.3 * u); }, function () { in28("fx", ""); ok ? right() : it.n === 1 ? many() : tug(); });
    }
    function right() {
      SFX.ding(); sent(1); base({ arm: "up" }); in28("tg", ""); in28("rn", '<g id="r0">' + thg44(w, { i: r }) + "</g>" + (it.n === 2 ? '<g id="r1">' + thg44(w, { i: r + 1 }) + "</g>" : "")); SFX.whoosh();
      run37(T(900), function (u) { SL44[r].forEach(function (x, k) { var v = Math.min(1, Math.max(0, u * 1.25 - k * 0.25)); pos40("r" + k, 300 + (it.n === 2 ? (k ? 60 : -60) : 0) * (1 - v) + (x - 300) * v, 160 - 60 * Math.sin(v * 3.14) + 78 * v, 1 - 0.48 * v); }); }, function () { SFX.pop(); in28("rn", ""); in28("bg", pty44(E, r + 1, V44(3, r + 1), { arm: "up" })); sparkle(SL44[r][0], 210, true); });
      say("s4_" + w, function () { later(function () { if (r + 1 >= R4.length) return show44(done); playG4(r + 1, done, false); }, T(700)); });
    }
    // one was asked, many come: they roll over the whole table
    function many() {
      var Q = [], a, b; for (a = 0; a < 3; a++) for (b = 0; b < 7 - a; b++) Q.push([150 + a * 24 + b * 50, 236 - a * 34]); base({ face: "o" }); in28("rn", Q.map(function (q, k) { return '<g id="r' + k + '">' + thg44(w, { i: k }) + "</g>"; }).join("")); SFX.zoom40();
      run37(T(1500), function (u) { Q.forEach(function (q, k) { var v = Math.max(0, Math.min(1, u * 2.4 - k * 0.075)); pos40("r" + k, q[0], -90 + (q[1] + 90) * v * v, 0.6, 14 * Math.sin(k * 7) + 90 * (1 - v)); }); }, function () { SFX.boom19(); say(wrong33("e4_" + w), again); });
    }
    // two were asked, only one comes: both friends pull at it
    function tug() {
      in28("bg", frt44({ t: 8.8 }) + amb44(V44(3, r))); in28("rn", '<g id="ga">' + pic39("cat", { arm: "up", face: "o" }) + '</g><g id="gb">' + pic39("bear", { arm: "up", face: "o" }) + "</g>" + tbl44() + onT44(E, r) + '<g id="r0">' + thg44(w, { i: 1 }) + "</g>"); SFX.boing(); var pull = function (u) { var d = 16 * Math.sin(u * 38); pos40("ga", 206 + d, 268, 1.25, -8 + d / 3); pos40("gb", 394 + d, 268, 1.25, 8 + d / 3); pos40("r0", 300 + d, w === "balloon" ? 236 : 200, 1.05, d / 2); };
      run37(T(3600), pull); say(wrong33("e4_" + w), again);
    }
    function again() { in28("rn", ""); in28("fx", ""); SFX.whoosh(); base(); sent(0); cards(); S.busy = false; say("q4_" + w); }
    base(); sent(0); cards(); S.busy = false; pn31("<b>Which word fits?</b> Tap it!", "一个，还是一个以上？点一个单词！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + w); }); say("q4_" + w);
    window.__d = function () { return { can: can28(my, S), id: it.id, O: O, w: A, X: X, Y: Y, r: r, over: S.over, n: "q4_" + w }; };
  }
  // the whole table, thing by thing
  function show44(done) {
    run++; var my = run, E = own44(); gtitle.innerHTML = "<b>🎉 My Opening Party</b><span>我的开门派对</span>"; window.__d = null; window.__f = 0; world('<g id="bg">' + pty44(E, 4, 0.9, { arm: "up" }) + '</g><g id="cd"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Look at your party!</b>", "看看你亲手布置的派对！"); confetti(30); SFX.cheer();
    say("party", function () { (function nx(i) { if (my !== run) return; if (i === 4) { SFX.fanfare(); confetti(40); in28("cd", ""); in28("bg", pty44(E, 4, 0.9, { arm: "up" })); return later(function () { end44(done); }, T(1500)); } var it = D.G4[i], w = E[i]; window.__f = i + 1; SFX.pop(); in28("bg", pty44(E, 4, 0.9, { arm: "up" }, i)); in28("cd", '<g class="pop28">' + gAt(300, 40, 1, R30(-150, -32, 300, 64, 14, it.n === 1 ? K44.one[2] : K44.more[2], it.n === 1 ? K44.one[0] : K44.more[0], 5) + tt9(it.n === 1 ? "one" : "two", -84, 14, 40, K19, 800) + wrd44(w, it.n === 1 ? "" : ES44[w] ? "es" : "s", 46, 14, { fs: 40 })) + "</g>" + SL44[i].map(function (x, k) { return gAt(x, 238, 1, '<g class="hop38">' + gAt(0, 0, 0.74, thg44(w, { i: k + i })) + "</g>"); }).join("")); say("p4_" + w, function () { later(function () { nx(i + 1); }, T(700)); }); })(0); });
  }

  /* ---------- the clues: one tap each ---------- */
  function clu44(n, bg, P, h, en, zh, ok, says, cb) {
    run++; var my = run, d = 0, open = false; cT31("Clue " + (n + 1), "线索" + "一二三"[n]); world(bg + '<g id="tp" class="tapc">' + h + hitAt(P[0], P[1], 280, 200) + '</g><g id="ex"></g><g id="fx" pointer-events="none"></g>'); pn31(en, zh); say("c" + (n + 1)); if (n === 1) SFX.hiss44();
    $("tp").addEventListener("click", function () { if (my !== run || locked() || d) return; d = 1; hush(); SFX.chime(); ok(); in28("ex", gAt(496, 310, 1.15, mo37()) + gAt(470, 118, 1, '<g class="pop28">' + bub40(says, 0, 0, 27) + "</g>")); panel.querySelector(".task").innerHTML = "<b>" + says + "</b>"; say("c" + (n + 1) + "b", function () { open = true; nx32(cb); }); });
    window.__q = function () { return { can: my === run && !d, P: P, open: open }; };
  }
  function crv44(o) { return '<path d="M60 296 q26 -34 52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0" fill="none"' + s19(o ? "#8A5A2E" : "#A87446", o ? 12 : 9) + "/>"; }
  function clue1(cb) { clu44(0, shp44({}), [236, 236], '<g id="ft">' + crv44() + "</g>", "<b>What is this?</b> Tap it!", "地板上有一条弯弯的线！点一点，看清楚！", function () { in28("ft", crv44(1) + gAt(210, 146, 0.9, '<g class="pop28">' + mag39('<path d="M-66 12 q22 -52 44 0 t44 0 t44 0" fill="none"' + s19("#A33A14", 20) + '/><path d="M-66 12 q22 -52 44 0 t44 0 t44 0" fill="none"' + s19("#FFB08A", 9) + "/>") + "</g>")); }, "Who was here?", cb); }
  function clue2(cb) { clu44(1, shp44({ night: 1 }) + '<ellipse cx="220" cy="300" rx="150" ry="22" fill="#FFF0BE"/>', [220, 220], '<g id="bx"><g class="shv40">' + gAt(220, 304, 1.9, thg44("box")) + "</g>" + gAt(290, 118, 1.1, '<g class="bobp34">' + his44() + "</g>") + "</g>", "<b>What says ssss?</b> Tap the box!", "盒子里有声音！点一点，打开看看！", function () { SFX.hiss44(); in28("bx", gAt(220, 304, 1.9, '<g class="pop28">' + thg44("box") + "</g>") + '<g id="tl44">' + gAt(0, 0, 0.7, snake27({})) + "</g>"); run37(T(900), function (u) { pos40("tl44", 260 + 400 * u * u, 250 - 120 * Math.sin(Math.min(1, u * 1.4) * 3.14) + 50 * u); }, function () { rm("tl44"); }); }, "Empty!", cb); }
  function clue3(cb) { clu44(2, shp44({}) , [230, 210], '<g id="nn">' + gAt(230, 292, 1, '<g class="bobp34">' + gAt(0, -22, 0.9, nte44("one S")) + "</g>") + "</g>", "<b>A wet note!</b> Tap it!", "一张湿湿的纸条！点一点，读一读！", function () { in28("nn", gAt(230, 196, 1.75, '<g class="pop28">' + nte44("one S") + "</g>")); }, "Only one S!", cb); }
  function clue31(i, cb) { return [clue1, clue2, clue3][i](cb); }

  /* ---------- the end: S is alone; behind the word friend S finds friends ---------- */
  function end44(done) {
    run++; var my = run, st = 0, open = false, X = [], Y = [], O = [], ans = "", FR = ["cat", "dog", "pig", "bear"]; window.__q = null; gtitle.innerHTML = "<b>🐍 One S!</b><span>孤单的小 S</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    function inn(o) { return shp44({ empty: 1 }) + gAt(536, 60, 1, clk44(o.t || 8.967)) + gAt(38, 310, 0.96, rul44(o.v == null ? 1 : o.v)); }
    world('<g id="bg">' + inn({}) + '</g><g id="lf"></g><g id="tp"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Who cries here?</b> Tap the box!", "还差两分钟九点！谁在箱子后面哭？点一点！");
    in28("tp", btn40("o0", 320, 240, '<g class="bobp34">' + gAt(0, 66, 2, thg44("box")) + "</g>" + gAt(96, -92, 1, bub40("Boo-hoo!", 0, 0, 28)), 220, 190)); X = [320]; Y = [240]; O = ["box"]; ans = "box"; ends37("o", 0, function () { if (my !== run || locked() || st) return; st = 1; O = []; hush(); sad(); }); say("g0");
    function sad() { SFX.pop(); in28("tp", ""); in28("lf", gAt(200, 306, 1.6, snake27({ face: "sad" })) + '<g id="b9"></g>'); task("I am only one! I want a friend!", "原来是小 S！它躲在单词后面，因为它太孤单了！"); later(function () { in28("b9", gAt(410, 306, 1, '<g class="pop28">' + row44("frog", 3, { gap: 0.8 }) + gAt(0, -120, 1, wcd44("frog", "s", { fs: 38 })) + "</g>")); }, T(1700)); say("f1", put); }
    function put() {
      st = 2; task("Put S behind the word friend!", "把小 S 拖到 friend 后面！（点一下也可以）"); in28("lf", gAt(270, 140, 1, wcd44("friend", "", { fs: 58, w: 230 })) + R30(396, 98, 70, 84, 12, "#FFF3B0", "#E08A00", 5) + gAt(270, 306, 1.05, pic39("cat", {}))); X = [470]; Y = [250]; O = ["S"]; ans = "S";
      in28("tp", '<g id="o0" class="tapc">' + snake27({ face: "sad" }) + hitAt(0, -48, 110, 120) + "</g>"); pos40("o0", 470, 300, 1.1); say("g1"); var e = $("o0"), sv = $("sv"), dn = null, mv = 0, p = [470, 300];
      function at(ev) { var q = sv.getBoundingClientRect(); return [(ev.clientX - q.left) / q.width * 600, (ev.clientY - q.top) / q.width * 600]; }
      e.style.touchAction = "none"; e.addEventListener("pointerdown", function (ev) { if (st !== 2 || locked()) return; dn = at(ev); mv = 0; try { e.setPointerCapture(ev.pointerId); } catch (x) {} });
      e.addEventListener("pointermove", function (ev) { if (!dn || st !== 2) return; var q = at(ev); mv = Math.max(mv, Math.abs(q[0] - dn[0]) + Math.abs(q[1] - dn[1])); if (mv > 8) { p = [470 + q[0] - dn[0], 300 + q[1] - dn[1]]; pos40("o0", p[0], p[1], 1.1); } });
      function drop() { if (!dn || st !== 2) return; dn = null; if (mv < 9 || (Math.abs(p[0] - 430) < 110 && Math.abs(p[1] - 180) < 90)) return join(p); var a = p.slice(); run37(T(300), function (u) { p = [a[0] + (470 - a[0]) * u, a[1] + (300 - a[1]) * u]; pos40("o0", p[0], p[1], 1.1); }); say("g1"); }
      e.addEventListener("pointerup", drop); e.addEventListener("pointercancel", drop);
    }
    function join(p) {
      st = 3; O = []; hush(); run37(T(400), function (u) { pos40("o0", p[0] + (430 - p[0]) * u, p[1] + (176 - p[1]) * u, 1.1 - 0.2 * u); }, function () { in28("tp", ""); SFX.fanfare(); confetti(40); ok31("<b>friend + s = friends</b>"); mrk(); });
      function mrk() { task("Friends!", "friend + s = friends！朋友们都来了！"); in28("lf", gAt(312, 84, 1, '<g class="pop28">' + wcd44("friend", "s", { fs: 60 }) + "</g>") + FR.map(function (w, i) { return '<g id="fr' + i + '">' + pic39(w, { arm: "up" }) + "</g>"; }).join("") + gAt(312, 308, 1.05, '<g class="hop38">' + snake27({}) + "</g>")); var TX = [166, 236, 390, 462];
        run37(T(1300), function (u) { FR.forEach(function (w, i) { var x0 = i < 2 ? -80 - i * 40 : 680 + i * 40; pos40("fr" + i, x0 + (TX[i] - x0) * es39(u), 308 - 16 * Math.abs(Math.sin(u * 16 + i)), 1.05); }); }, function () { sparkle(312, 230, true); }); say("f2", function () { task("Thank you!", "小 S 有朋友啦！"); say("f3", tidy); }); }
    }
    function tidy() { // every frog goes home into its box, the ruler falls to zero, the clock strikes nine
      task("One frog, one box!", "一只青蛙，一个盒子！青蛙们回家啦！"); var B = [150, 250, 350, 450]; in28("lf", B.map(function (x, i) { return '<g id="fb' + i + '">' + thg44("frog") + "</g>" + gAt(x, 316, 0.98, thg44("box")); }).join("")); var h2 = 0, on = function () { if (++h2 === 2) shop(); }; say("g2", on);
      run37(T(3200), function (u) { B.forEach(function (x, i) { var v = Math.max(0, Math.min(1, u * 2.2 - i * 0.36)); pos40("fb" + i, x, 214 - 110 * Math.sin(v * 3.14) + 88 * v, 0.72 - 0.3 * v); }); in28("bg", inn({ v: 1 - u, t: 8.967 + 0.033 * u })); }, function () { B.forEach(function (x, i) { rm("fb" + i); }); SFX.chime(); on(); });
    }
    function shop() { SFX.ding(); SFX.cheer(); in28("bg", frt44({ t: 9, open: 1 })); in28("lf", gAt(300, 296, 0.86, snake27({})) + [["Kim", 96], ["Ben", 176], ["Mia", 430], ["cat", 506]].map(function (q) { return gAt(q[1], 322, 1.05, '<g class="hop38">' + (KD40[q[0]] ? kid40(q[0], { arm: "up" }) : pic39(q[0], { arm: "up" })) + "</g>"); }).join("")); confetti(40); task("Nine o’clock! The shop is open!", "九点到！玩具店开门啦！"); say("g3", function () { if (my !== run) return; open = true; nextBtn(function () { song37(done); }, "Dance the conga ▶ <small>一起跳康加舞</small>", true); }); }
    window.__p = function () { return { can: my === run && st % 2 === 0 && O.length > 0 && !open, open: open, X: X, Y: Y, O: O, w: ans, st: st, n: st }; };
  }
