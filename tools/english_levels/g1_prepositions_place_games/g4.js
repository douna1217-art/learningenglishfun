  /* ================= game 4: Mo Hides Again. The child sees Mo and tells the friends the word; they run exactly where the word sends them ================= */
  // a friend who looks into the water: only the lower part is out
  function div59(n, x, y) { var c = { Kim: "#F6C9A0", Ben: "#2A3F78", dog: "#FFF6E8", Bolt: "#3E8E8C" }[n], q = { Kim: "#E5483D", Ben: "#E5483D", dog: "#fff", Bolt: "#5BC0BE" }[n]; return gAt(x, y, 0.85, '<g class="jig57"><path d="M-11 0 V-40 M11 0 V-40"' + s19("#1E2A4A", 16) + '/><path d="M-11 0 V-40 M11 0 V-40"' + s19(c, 9) + '/><path d="M-22 -44 Q-22 -58 -10 -57 Q0 -57 -2 -44Z M2 -44 Q0 -57 10 -57 Q22 -58 22 -44Z" fill="' + q + '"' + s19("#1E2A4A", 3) + '/></g><path d="M-34 0 q9 -9 17 0 t17 0 t17 0 t17 0 V14 H-34Z" fill="#5DB9EE"' + s19("#2D79A8", 3) + '/><circle class="flo59" cx="30" cy="-16" r="6" fill="#fff"' + s19("#2D79A8", 3) + "/>"); }
  function hrt59() { return '<path d="M0 14 Q-22 -2 -18 -14 Q-10 -26 0 -12 Q10 -26 18 -14 Q22 -2 0 14Z" fill="#E5324E"' + s19("#8E1230", 4) + "/>"; }
  function who59(w, m) { return w === "pigs" ? pgs59() : w === "cow" ? cwt59() : w === "goose" ? goo59({ no: 1, go: m }) : fr59(w); }
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g59(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, O, miss = false, X = [118, 286], Y = 92, PX = [36, 80, 124, 168], FY = 312, PR = ["goose", "pigs", "cow", "frog"].slice(0, r + 1), TX = 430, lp = null, MX = 0;
    world(lay59(["bg", "pa", "ab", "th", "ac", "rn", "fr", "nw"]) + '<g id="tp"></g>' + lay59(["se", "fx", "ax"]));
    function act(id, h) { return '<g id="' + id + '">' + h + "</g>"; }
    function parade() { var v = it.id === "river"; in28("pa", PR.map(function (w, i) { return gAt((v ? [500, 556, 340] : [34, 100, 164, 212])[i], v ? 316 : 236, w === "goose" ? 0.6 : 0.56, who59(w)); }).join("")); }
    function qm(x, y) { return txt57("?", x, y, 32, "#8A3FD1").replace("<text", '<text stroke="#fff" stroke-width="7" paint-order="stroke"'); }
    function stand(q) { in28("fr", FR59.map(function (n, i) { return gAt(PX[i], FY - (i % 2) * 6, 0.82, fr59(n)); }).join("") + gAt(200, FY - 34, 0.3, wlk47({ on: 1 })) + (q && r < 3 ? qm(208, 244) : "")); }
    function hen(l) { var p = { barn: [TX, 118], wagon: [TX + 74, 172], river: [474, 176], run: [560, 232] }[it.id]; return gAt(p[0], p[1], 0.8, hen59(l)) + (l ? hah59(p[0] - 52, p[1] - 28) + (it.id === "run" ? "" : hah59(p[0] + 54, p[1] - 36)) : ""); }
    function thing(l) { in28("th", (it.id === "barn" ? gAt(TX, 316, 1, bar59()) : it.id === "wagon" ? gAt(TX, 316, 1.22, TH59.wagon()) : it.id === "river" ? gAt(430, 240, 1, brs59()) : "") + hen(l)); }
    function moAt() {
      in28("ac", ""); in28("ab", ""); if (lp) lp.on = 0; if (it.id === "barn") in28("ab", gAt(TX + 104, 266, 0.86, fr59("Mo"))); if (it.id === "wagon") in28("ac", gAt(TX, 314, 0.74, fr59("Mo"))); if (it.id === "river") in28("ab", gAt(230, 202, 0.52, fr59("Mo", { up: 1 })));
      if (it.id === "run") { in28("ac", act("mm", fr59("Mo", { run: 1 }))); lp = lop55(function (g) { MX = 560 - 150 * (1 - Math.exp(-g / 9000)); flp55("mm", MX, 312 - 3 * Math.abs(Math.sin(g / 90)), 0.95, 1); }); }
    }
    function sent(on) { in28("se", cd59(it.vt, 300, 32, 34, { hide: !on, pop: on, max: 520 })); }
    function plates() { in28("tp", O.map(function (w, i) { return '<g id="pt' + i + '" class="tapc"><g class="' + (miss ? "wve59" : "") + '">' + plt59(w, { plain: 1, fs: 38, w: 156, h: 62 }) + "</g>" + hitAt(0, 0, 166, 80) + "</g>"; }).join("")); O.forEach(function (w, i) { pos40("pt" + i, X[i], Y, 1); ends37("pt", i, pick); }); }
    function ask() { in28("fx", ""); in28("nw", ""); in28("rn", ""); thing(); moAt(); stand(1); sent(0); plates(); S.busy = false; say("q4_" + it.id); }
    function item() { it = R4[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); in28("bg", mea59({ r: it.id === "river" }) + gAt(560, 128, 0.2, '<g class="flo59">' + bln59([], { nomo: 1 }) + "</g>")); parade(); ask(); }
    // every friend runs along points [x, y, k]
    function go(PP, ms, cb) { in28("fr", ""); in28("rn", FR59.map(function (n, i) { return act("rr" + i, run59(n)); }).join("")); SFX.whoosh(); run37(T(ms), function (u) { FR59.forEach(function (n, i) { var P = PP(i), m = P.length - 1, v = Math.max(0, Math.min(1, u * 1.18 - (3 - i) * 0.06)) * m, j = Math.min(m - 1, Math.floor(v)), e = v - j; flp55("rr" + i, mix47(P[j][0], P[j + 1][0], e), mix47(P[j][1], P[j + 1][1], e), mix47(P[j][2], P[j + 1][2], e), P[j + 1][0] < P[j][0]); }); }, function () { in28("rn", ""); cb(); }); }
    function st(i) { return [PX[i], FY - (i % 2) * 6, 0.82]; }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.ans; SFX.kra59(); if (ok) { S.over = true; mark(!miss, rcq55(it, "mh-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      var e = $("pt" + (1 - i)); if (e) e.innerHTML = ""; run37(T(300), function (u) { pos40("pt" + i, X[i], Y - 10 * u, 1 + 0.12 * Math.sin(u * 3.14)); }, function () { in28("tp", ""); if (ok) { sent(1); SFX.chime(); good4(); } else { in28("se", ""); bad4(); } });
    }
    // Mo slips away
    function slip(x0, y0, k, x1, ms) { SFX.gig55(); in28("nw", act("mm", fr59("Mo", { run: 1 }))); run37(T(ms), function (u) { flp55("mm", mix47(x0, x1, u), y0 - 8 * Math.abs(Math.sin(u * 20)), k, x1 < x0); }, function () { in28("nw", ""); }); }
    // the friends in the place; f: their faces
    function inn(w, f) {
      var b = w === "behind", ba = it.id === "barn", H = FR59.map(function (n, j) { return b ? gAt(TX - (ba ? 66 : 74) + j * (ba ? 44 : 48), ba ? 262 : 282, ba ? 0.84 : 1, fr59(n, { f: f || "" })) : gAt(TX - (ba ? 60 : 42) + j * (ba ? 40 : 28), 314, 0.84, low59(n, f || "")); }).join("");
      if (b) in28("ab", H); else in28("ac", H + (f || ba ? "" : "")); if (f && ba) in28("ab", gAt(TX + 112, 300, 0.86, fr59("Mo", { f: "laugh" }))); if (f && !ba) in28("ac", gAt(TX, 314, 0.74, fr59("Mo", { f: "laugh" })));
    }
    function good4() {
      var end = both47(function () { if (it.id === "run") return last(); joins(); }); say("a4_" + it.id, end);
      if (it.id === "barn") go(function (j) { return [st(j), [TX - 66 + j * 44, 262, 0.82]]; }, 1300, function () { inn("behind"); slip(TX + 108, 270, 0.86, 700, 900); later(end, T(1000)); });
      if (it.id === "wagon") go(function (j) { return [st(j), [TX - 42 + j * 28, 312, 0.82]]; }, 1300, function () { inn("under"); slip(TX + 60, 314, 0.8, 700, 900); later(end, T(1000)); });
      if (it.id === "river") go(function (j) { return [st(j), [430, 304, 0.78], [430, 192, 0.56], [290 + j * 28, 204, 0.54]]; }, 2700, function () { in28("ab", ""); in28("ac", FR59.map(function (n, j) { return gAt(290 + j * 28, 204, 0.54, fr59(n, { up: 1 })); }).join("")); slip(230, 202, 0.52, -40, 1000); later(end, T(1100)); });
      if (it.id === "run") { if (lp) lp.on = 0; stand(0); var x0 = MX; run37(T(1300), function (u) { flp55("mm", mix47(x0, 236, u), 312 - 10 * Math.abs(Math.sin(u * 16)), 0.95, 1); }, function () { SFX.kis59(); end(); }); }
    }
    // the one who lives there comes along
    function joins() {
      var w = ["pigs", "cow", "frog"][r], rv = it.id === "river", sn = r === 1; if (r === 0) SFX.pop39(); if (r === 1) SFX.trp59(); if (r === 2) SFX.rib39(); in28("ac", ""); in28("rn", "");
      in28("ab", w === "pigs" ? gAt(TX + 104, 304, 0.86, pgs59()) : w === "cow" ? gAt(TX, 246, 0.9, '<g class="hpy57">' + cwt59() + "</g>") : gAt(220, 204, 0.6, '<g class="hpy57">' + fr59("frog", { up: 1 }) + "</g>"));
      in28("nw", FR59.map(function (n, j) { return gAt(rv ? 290 + j * 28 : 150 + j * 46, rv ? 204 : 314, rv ? 0.54 : 0.86, '<g class="hpy57' + (j % 2 ? " b" : "") + '">' + fr59(n, { up: 1 }) + "</g>"); }).join("")); confetti(12);
      later(function () { if (w === "cow") SFX.trp59(); in28("ab", ""); PR.push(w); in28("nw", act("al", FR59.map(function (n, j) { return gAt(-j * 50, 0, 0.82, run59(n)); }).join("") + gAt(-236, 0, 0.8, '<g class="jig57">' + who59(w) + "</g>"))); if (sn) in28("fx", '<g id="sna">' + snl59() + "</g>"); run37(T(sn ? 2600 : 1900), function (u) { flp55("al", mix47(300, 940, u), 314, 1, 0); if (sn) pos40("sna", mix47(60, 160, u), 327, 0.95); }, function () { in28("nw", ""); in28("fx", ""); r++; item(); }); }, T(1500));
    }
    function bad4() {
      function tell() { thing(1); in28("fx", ""); SFX.hen59(); later(SFX.hen59, T(1100)); later(function () { say(wrong33("e4_" + it.id), function () { if (it.id === "run") return ask(); in28("ac", ""); in28("fx", ""); thing(); moAt(); go(function (j) { return [it.id === "river" ? [100 + j * 66, 290, 0.8] : [TX - 60 + j * 38, 312, 0.82], st(j)]; }, 900, ask); }); }, T(1100)); }
      function bang(x, y) { SFX.bang40(); in28("fx", bmp59(x - 60, y) + bmp59(x + 40, y - 6)); later(tell, T(500)); }
      if (it.id === "barn" || it.id === "wagon") { var w = it.id === "barn" ? "under" : "behind"; return go(function (j) { return [st(j), [TX - 60 + j * 38, w === "under" ? 314 : 300, 0.82]]; }, 1300, function () { inn(w, "o"); if (w === "behind") in28("ab", FR59.map(function (n, j) { return gAt(TX - 74 + j * 48, 250, 1, fr59(n, { f: "o" })); }).join("")); bang(TX, it.id === "barn" ? 250 : 142); }); }
      if (it.id === "river") return go(function (j) { return [st(j), [100 + j * 66, 270, 0.78], [100 + j * 66, 244, 0.74]]; }, 1300, function () { SFX.spl34(); in28("fx", spw59(130, 236) + spw59(270, 236)); later(function () { in28("fx", ""); in28("ac", FR59.map(function (n, j) { return div59(n, 100 + j * 66, 246); }).join("")); if (SFX.bub48) SFX.bub48(); later(tell, T(500)); }, T(600)); });
      // Mo slides under the friends: everybody jumps, then the heads bump
      if (lp) lp.on = 0; var x0 = MX; in28("ac", act("mm", '<g transform="translate(0 -10) rotate(74)">' + fr59("Mo", { run: 1 }) + "</g>")); in28("fr", FR59.map(function (n, j) { return act("jp" + j, fr59(n, { f: "o" })); }).join("")); SFX.whoosh(); run37(T(1700), function (u) { flp55("mm", mix47(x0, -120, u), 316, 0.72, 1); FR59.forEach(function (n, j) { pos40("jp" + j, PX[j] + 6 * (1.5 - j) * u, FY - 74 * Math.sin(Math.max(0, Math.min(1, u * 1.7 - 0.6)) * 3.14), 0.82); }); }, function () { in28("ac", ""); bang(110, 208); });
    }
    // the parade is complete, everybody hugs Mo
    function last() {
      r = 3; if (lp) lp.on = 0; ["se", "tp", "th", "ab", "ac", "rn", "fr", "nw", "fx", "ax", "pa"].forEach(function (k) { in28(k, ""); }); in28("bg", mea59()); in28("pa", gAt(56, 246, 0.92, goo59({ no: 1 })) + gAt(168, 240, 0.86, pgs59()) + gAt(430, 240, 0.9, cwt59()) + gAt(530, 240, 0.9, fr59("frog", { up: 1 })));
      in28("nw", gAt(214, 318, 1.12, fr59("Kim", { f: "laugh", up: 1 })) + gAt(386, 318, 1.12, fr59("Ben", { f: "laugh", up: 1 })) + gAt(128, 318, 1.05, fr59("dog")) + gAt(478, 318, 1.1, fr59("Bolt")) + gAt(300, 312, 1.3, '<g class="jig57">' + fr59("Mo", { up: 1 }) + "</g>") + [[236, 146], [366, 142], [300, 120]].map(function (q) { return gAt(q[0], q[1], 1.1, '<g class="wve59">' + hrt59() + "</g>"); }).join("")); SFX.fanfare(); SFX.cheer(); confetti(50); say("fin4", function () { later(function () { end59(done); }, T(700)); });
    }
    pn31("<b>Where is Mo? Tap the word!</b>", "你看得见 Mo！哪个词合适？点一点，告诉朋友们！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: [Y, Y], O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q4_" + it.id }; };
    item();
  }
  function open4g59(cb) {
    world(mea59() + '<g id="ba"></g><g id="ab"></g><g id="th"></g><g id="fr"></g><g id="fx" pointer-events="none"></g><g id="hd" pointer-events="none"></g>'); in28("ba", '<g id="bb">' + bln59([]) + "</g>"); SFX.his59();
    var fr = function (o, q) { in28("fr", FR59.map(function (n, i) { return gAt(40 + i * 52, 312, 0.95, fr59(n, o)); }).join("") + (q ? txt57("?", 70, 190, 40, "#8A3FD1") + txt57("?", 176, 186, 40, "#8A3FD1") : "")); }; fr({ up: 1 });
    opn59("i4", 3, [[1900, function () { in28("ba", gAt(400, 308, 0.66, bln59([], { nomo: 1 }))); in28("ab", '<g id="mm">' + fr59("Mo", { run: 1 }) + "</g>"); in28("th", gAt(520, 316, 0.9, TH59.bush())); SFX.gig55(); run37(T(1300), function (u) { flp55("mm", mix47(400, 566, u), 306, 0.9, 0); }, function () { in28("ab", gAt(566, 304, 0.9, fr59("Mo"))); }); }], [3900, function () { fr({ f: "o" }, 1); in28("fx", arw57(566, 200)); }], [4800, function () { in28("fx", [0, 1].map(function (i) { return gAt([190, 370][i], 80, 1, plt59("", { plain: 1, w: 150, h: 62 }) + '<path d="M-36 0 H36"' + s19("#5B6B86", 9) + "/>"); }).join("")); hnd59(204, 92, function () { in28("hd", ""); SFX.kra59(); fr({ f: "laugh", up: 1 }); }); }]], cb);
    run37(T(1400), function (u) { pos40("bb", 400, mix47(190, 308, u * u), 0.66); });
  }
