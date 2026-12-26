  SFX.kis59 = function () { bz(700, 0, 0.05, "sine", 0.3); bz(1500, 0.05, 0.07, "sine", 0.35); bz(2100, 0.11, 0.05, "sine", 0.2); };
  SFX.stm59 = function () { bz(95, 0, 0.12, "sine", 0.7); bz(150, 0, 0.05, "triangle", 0.3); };
  SFX.snf59 = function () { var c = ac(); if (c) [0, 0.16, 0.32].forEach(function (d) { hit4(c, c.destination, c.currentTime + d, "highpass", 1800, 0.08, 0.25); }); };
  SFX.kra59 = function () { for (var i = 0; i < 12; i++) bz(1200 + (i * 971) % 2200, i * 0.04, 0.03, "square", 0.05); bz(880, 0.55, 0.12, "sine", 0.2); }; // the radio
  SFX.trp59 = function () { [392, 523, 659, 784].forEach(function (f, i) { bz(f, i * 0.13, i > 2 ? 0.4 : 0.12, "sawtooth", 0.14); }); };
  SFX.hen59 = function () { for (var i = 0; i < 9; i++) bz(i % 3 === 2 ? 900 : 620, i * 0.12, 0.07, "square", 0.12); };
  function lay59(L) { return L.map(function (k) { return '<g id="' + k + '" pointer-events="none"></g>'; }).join(""); }
  function rct59(R) { return R.map(function (q) { return hitAt(q[0], q[1], q[2], q[3]); }).join(""); }
  function bmp59(x, y) { return [[-20, 0], [4, -14], [28, 0]].map(function (q) { return star31(x + q[0], y + q[1], 9, "#FFD23F", "#8A5A00"); }).join(""); }
  function cd59(t, x, y, fs, o) { o = o || {}; var w = function (f) { return t.split(" ").reduce(function (s, q) { return s + (o.hide && prp59(q) ? f * 3.2 : wd20(q, f)) + f * 0.28; }, f * 0.9); }; while (w(fs) > (o.max || 560)) fs *= 0.98; return gAt(x, y, 1, '<g class="' + (o.pop ? "pop28" : "") + '">' + crd59(t, Object.assign({ fs: fs }, o)) + "</g>"); }

  /* ================= game 1: Sh! The Goose! Listen, tap the hiding place; everybody runs there and squeezes in, the goose comes, looks and goes on ================= */
  var FR59 = ["Kim", "Ben", "dog", "Bolt"], FX159 = [132, 166, 200, 234], GW59 = [[34, 250, 0.44], [38, 264, 0.56], [44, 280, 0.72], [54, 298, 0.92]];
  // for every thing: its middle, size, top, and for each place where the friends are: [x, how they stand]
  var HD59 = {
    cart: { x: 420, k: 1.2, top: 135, sx: 262, p: { behind: [[386, 0], [420, 0], [452, 0], [440, 0]], under: [[380, 1], [406, 1], [432, 1], [460, 1]] } },
    table: { x: 430, k: 1.2, top: 172, sx: 270, p: { behind: [[364, 2], [408, 2], [452, 2], [496, 2]], under: [[372, 1], [410, 1], [448, 1], [486, 1]] } },
    hay: { x: 424, k: 0.95, top: 184, sx: 184, p: { behind: [[298, 3], [338, 3], [510, 3], [550, 3]], between: [[394, 4], [414, 4], [434, 4], [454, 4]] } },
    boat: { x: 432, k: 1.3, top: 198, sx: 250, p: { behind: [[364, 5], [408, 5], [452, 5], [496, 5]], under: [[362, 1], [404, 1], [448, 1], [492, 1]] } }
  };
  function thi59(id, up) { var h = HD59[id]; return id === "hay" ? gAt(h.x - 106, 286, h.k, TH59.hay()) + gAt(h.x + 106, 286, h.k, TH59.hay()) : gAt(h.x, 286 - (up || 0), h.k, id === "table" ? tcl59() : TH59[id]()); }
  // the friends in their hiding place
  function hdn59(id, w, f) {
    var s = HD59[id].p[w].map(function (q, i) { var n = FR59[i], z = q[1]; return id === "cart" && z === 0 && n === "dog" ? "" : z === 1 ? gAt(q[0], id === "boat" ? 286 : 284, 0.85, low59(n, f)) : gAt(q[0], 286 - [34, 0, 44, 34, 4, 34][z], [0.9, 0, 1.02, 0.98, 0.82, 0.98][z], n === "dog" ? sit46("dog", { face: f || "" }) : fr59(n, { f: f })); }).join("");
    return id === "cart" && w === "behind" ? gAt(520, 200, 1, tal59("dog")) + s : s;
  }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g59(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, O, H, X, Y, GW, kiss = 0;
    world(lay59(["bg", "hb", "rn", "th", "fr", "go"]) + '<g id="tp"></g>' + lay59(["se", "fx", "ax"]));
    function goose(x, y, k, o) { o = o || {}; in28("go", '<g id="gg">' + goo59(o) + "</g>"); flp55("gg", x, y, k, o.l); }
    function walk(x0, y0, k0, x1, y1, k1, ms, cb) { var n = 0; goose(x0, y0, k0, { go: 1 }); run37(T(ms), function (u) { flp55("gg", mix47(x0, x1, u), mix47(y0, y1, u), mix47(k0, k1, u), x1 < x0); if (Math.floor(u * ms / 260) > n) { n++; SFX.stm59(); } }, cb); }
    function stand(f) { in28("fr", FR59.map(function (n, i) { return gAt(FX159[i], 300 - (i % 2) * 7, 0.82, (n === "dog" ? sit46("dog", { face: f || "" }) : fr59(n, { f: f })) + (kiss ? kis59(n === "dog" ? 14 : 12, n === "Bolt" ? -70 : -76, 0.9) : "")); }).join("")); }
    // all friends really run, one behind the other
    function runs(A, B, y, ms, cb) { in28("fr", ""); in28("rn", FR59.map(function (n, i) { return '<g id="rr' + i + '">' + run59(n) + "</g>"; }).join("")); SFX.whoosh(); run37(T(ms), function (u) { FR59.forEach(function (n, i) { var v = Math.max(0, Math.min(1, u * 1.24 - (3 - i) * 0.08)); flp55("rr" + i, mix47(A[i], B[i], v), y, 0.82, B[i] < A[i]); }); }, function () { in28("rn", ""); if (cb) cb(); }); }
    function spots(w) { return HD59[it.id].p[w].map(function (q) { return q[0]; }); }
    function signs() {
      var id = it.id, t = H.top - 48;
      in28("tp", O.map(function (w, i) { var b = w === "behind"; return '<g id="pl' + i + '" class="tapc"><g class="' + (miss ? "wve59" : "") + '">' + (b ? sgw59(w + " " + it.th, H.x, t, { a: "d", ax: id === "hay" ? [-104, 104] : [0] }) : sgw59(w + " " + it.th, H.x, 309, { a: "u" })) + "</g>" + rct59(b ? id === "hay" ? [[H.x, t + 10, 290, 76], [H.x - 106, 215, 130, 90], [H.x + 106, 215, 130, 90]] : [[H.x, (t - 24 + H.top + 52) / 2, 250, H.top + 76 - t]] : id === "hay" ? [[H.x, 228, 100, 116], [H.x, 306, 270, 48]] : [[H.x, (H.top + 384) / 2, 250, 276 - H.top]]) + "</g>"; }).join(""));
      X = O.map(function () { return H.x; }); Y = O.map(function (w) { return w === "behind" ? t : 306; }); O.forEach(function (w, i) { ends37("pl", i, pick); });
    }
    function item() {
      it = R1[r]; O = it.opts.slice(); H = HD59[it.id]; GW = GW59[r]; miss = false; kiss = 0; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("bg", frm59(r) + gAt(300 + r * 40, 104, 0.24, '<g class="flo59">' + bln59([]) + "</g>")); in28("th", thi59(it.id)); goose(GW[0], GW[1], GW[2]);
      runs([-150, -110, -70, -30], FX159, 300, 1100, ask);
    }
    function ask() { in28("fx", ""); in28("hb", ""); in28("th", thi59(it.id)); signs(); goose(GW[0], GW[1], GW[2]); stand("o"); S.busy = false; say("q1_" + it.id); }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.ans; SFX.pop39(); in28("tp", "");
      if (ok) { S.over = true; kiss = 0; mark(!miss, rcq55(it, "go-")); ok31("<b>" + it.vt + "</b>"); in28("se", cd59(it.vt, 300, 32, 32, { pop: 1 })); } else miss = true;
      runs(FX159, spots(w), 294, 1000, function () { SFX.plop34(); squeeze(w); ok ? good1() : wrong(w); });
    }
    function squeeze(w) { var b = it.id === "boat" && w === "under"; if (b) in28("th", thi59("boat", 34)); in28("hb", '<g class="gig57">' + hdn59(it.id, w) + "</g>"); later(function () { in28("hb", hdn59(it.id, w)); if (b) in28("th", thi59("boat", 10)); }, T(450)); }
    function good1() {
      var x = H.sx, L = r === R1.length - 1, end = both47(function () { in28("se", ""); if (L) return radio(); leave(r === 1, function () { r++; item(); }); }); say("sh", end);
      walk(GW[0], GW[1], GW[2], x, 306, 1, 1300, function () { goose(x, 306, 1); SFX.snf59(); later(function () { goose(x, 306, 1, { l: 1 }); later(function () { goose(x, 306, 1); SFX.kra59(); if (L) return end(); later(function () { walk(x, 306, 1, 690, 312, 1.06, 1500, function () { in28("go", ""); end(); }); }, T(350)); }, T(420)); }, T(520)); });
    }
    // everybody comes out and runs on; once the snail crosses the way
    function leave(sn, cb) { in28("hb", ""); in28("th", thi59(it.id)); if (sn) { in28("ax", '<g id="sna">' + snl59() + "</g>"); run37(T(2600), function (u) { pos40("sna", mix47(90, 200, u), 322, 1); }, function () { in28("ax", ""); }); } runs(spots(it.ans), [700, 740, 780, 820], 300, sn ? 1500 : 1100, function () { later(cb, T(sn ? 1150 : 50)); }); }
    // the goose finds them and gives everybody a kiss
    function wrong(w) {
      var x = H.sx, hy = it.id === "hay", P = H.p[w]; if (hy) { later(SFX.snz58, T(300)); later(function () { in28("fx", spots(w).map(function (q) { return bmp59(q - 4, 160); }).join("")); }, T(750)); }
      later(function () { in28("fx", ""); in28("hb", hdn59(it.id, w, "o")); walk(GW[0], GW[1], GW[2], x, 306, 1, 1000, function () {
        SFX.hnk59(); var n = 0, Q = P.map(function (q, i) { return [q[0] + 10, 286 - [40, 50, 124, 112, 64, 108][q[1]] + (FR59[i] === "dog" ? 14 : 0)]; }), K = [];
        (function next() { if (n >= Q.length) return later(function () { say(wrong33("e1_" + it.id), back); }, T(350)); var q = Q[n], a = n ? Q[n - 1][0] - 70 : x; run37(T(330), function (u) { flp55("gg", mix47(a, q[0] - 70, u), 306 - 24 * Math.sin(u * 3.14), 1, 0); }, function () { SFX.kis59(); K.push(kis59(q[0], q[1])); in28("fx", K.join("")); n++; next(); }); })();
      }); }, T(hy ? 1500 : 350));
      function back() { in28("fx", ""); in28("hb", ""); in28("th", thi59(it.id)); kiss = 1; walk(x, 306, 1, GW[0], GW[1], GW[2], 900); runs(spots(w), FX159, 300, 950, ask); }
    }
    // the secret of the goose
    function radio() {
      SFX.knk50(); later(function () { SFX.whoosh(); run37(T(600), function (u) { in28("th", u < 1 ? thi59("boat", 10 + 330 * u * u) : ""); }, function () {
        r = 3; in28("hb", ""); in28("fx", [["Kim", 330], ["Ben", 392], ["dog", 548]].map(function (q, i) { return gAt(q[1], 304, 1.05, '<g class="hpy57' + (i % 2 ? " b" : "") + '">' + fr59(q[0], { f: q[0] === "dog" ? "" : "laugh", up: 1 }) + "</g>"); }).join("") + gAt(464, 304, 1.05, fr59("Bolt"))); goose(220, 306, 1.35, { on: 1 }); SFX.kra59(); confetti(20);
        later(function () { goose(220, 306, 1.35, { no: 1 }); in28("ax", '<g id="rd">' + wlk47({ on: 1 }) + "</g>"); SFX.whoosh(); run37(T(900), function (u) { pos40("rd", mix47(322, 500, u), mix47(236, 262, u) - 90 * Math.sin(u * 3.14), 0.5); }, function () { SFX.chime(); }); }, T(3300));
        say("fin1", function () { later(done, T(500)); }); }); }, T(700));
    }
    pn31("<b>Listen! Tap the place to hide!</b>", "大鹅来了！听一听，躲到哪里？点一点那个地方！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item();
  }
  function open1g59(cb) {
    world('<g id="bg">' + frm59(0) + "</g>" + '<g id="ba"></g><g id="ab"></g><g id="fr"></g><g id="go"></g><g id="th"></g><g id="fx" pointer-events="none"></g><g id="hd" pointer-events="none"></g>'); in28("ba", '<g id="bb">' + bln59([]) + "</g>");
    var fr = function (x, d, k, o) { in28("fr", FR59.map(function (n, i) { return gAt(x + i * d, 302 - (i % 2) * 7, k, n === "dog" && o.f ? sit46("dog", { face: "o" }) : fr59(n, o)); }).join("")); }; fr(300, 60, 0.95, { up: 1 }); run37(T(2700), function (u) { pos40("bb", mix47(200, 470, u), mix47(290, 150, es39(u)), mix47(0.62, 0.34, u)); });
    opn59("i1", 0, [[2900, function () { SFX.hnk59(); in28("go", '<g id="gg">' + goo59({ go: 1 }) + "</g>"); run37(T(1700), function (u) { flp55("gg", mix47(-60, 130, u), 306, 1, 0); }); }], [3900, function () { fr(300, 60, 0.95, { f: "o" }); }], [6100, function () { SFX.pop39(); fr(200, 34, 0.82, {}); in28("go", gAt(66, 306, 0.9, goo59())); in28("th", gAt(450, 300, 1.15, TH59.bush()) + sgw59("Hide!", 450, 200, { a: "d" })); }], [7100, function () { hnd59(462, 262, function () { in28("hd", ""); in28("fr", ""); in28("ab", [398, 434, 470, 504].map(function (x, i) { return gAt(x, 290, 0.82, fr59(FR59[i])); }).join("")); in28("th", gAt(450, 304, 1.15, TH59.bush())); SFX.plop34(); }); }]], cb);
  }

