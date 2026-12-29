  function rop81(x, y, a, b) { var d = "M" + x + " " + y + " Q" + (x + a) / 2 + " " + (Math.max(y, b) + 14) + " " + a + " " + b; return '<path d="' + d + '" fill="none"' + s19(K19, 5) + '/><path d="' + d + '" fill="none"' + s19("#FFE98A", 2.4) + "/>"; }
  /* ================= game 4: The Street Parade. Person and thing in one picture; the right pick sends them into the parade ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g81(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = XP81, Y = YP81, PR = [];
    world('<g pointer-events="none"><g id="bg">' + str81() + '</g><g id="ro"></g></g>' + lay59(["p0", "p1", "lt", "fx"]) + hits69(4) + lay59(["st", "sf"])); in28("st", bar69(9 + r)); [0, 1, 2, 3].forEach(function (i) { in28("t" + i, hitAt(X[i], 230, 149, 198)); ends37("t", i, tap); });
    // the two pairs of the round: [person, place of the person, place of the thing]
    function pairs() { PR = [0, 2].map(function (j) { var a = it.A[j], b = it.A[j + 1]; return pp81(a) ? [a, j, j + 1] : [b, j + 1, j]; }); }
    function pair(j, v) { var q = PR[j]; in28("p" + j, q ? pai81(q[0], X[q[1]], X[q[2]], Y, 1, v) : ""); mv73("p" + j, 0, 0, 1); }
    function item(old) { it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); in28("fx", ""); pairs(); in28("ro", row81(r)); pair(0); pair(1); if (old) SFX.pop39(); ask(); }
    function ask() { S.busy = false; ask69(my, S, it.s); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.pop(); it.A[i] === it.w ? right(i) : wrong(i); }
    function who(i) { return i < 2 ? 0 : 1; }
    // the thing rolls or flies away alone and comes back; somebody hops; the wrong two shake
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], j = who(i), q = PR[j], kind = (it.k === "who") === pp81(w), t = OW81[q[0]], a = tp81(t);
      if (!kind && !pp81(w)) { in28("p" + j, gAt(X[q[1]], Y, 0.94, per80(q[0], "stand")) + '<g id="ls"></g><g id="al"></g>'); in28("al", (a[0] === -28 ? wag81(0, 28 / a[1], 1 / a[1]) : "") + tng80(w)); w === "drum" ? SFX.drm81() : SFX.whoosh(); run37(T(1700), function (u) { var d = Math.sin(u * 3.1416), dx = [70, 90, -90, -90][i] * d; if (a[0] !== -28) in28("ls", rop81(X[q[1]] + (q[2] > q[1] ? 27 : -27), Y - 47, X[i] + dx, Y + a[0] + (w === "kite" ? 8 : 0) - 60 * d)); mv73("al", X[i] + dx, Y + a[0] - (w === "drum" || w === "lamp" ? 0 : 60 * d), a[1], w === "drum" || w === "lamp" ? 0 : 20 * Math.sin(u * 12)); }, tell); }
      else { SFX.boi55(); if (pp81(w)) pair(j, "dance"); run37(T(1100), function (u) { mv73("p" + j, 0, -16 * Math.abs(Math.sin(u * 9.4)), 1); }, tell); }
      function tell() { pair(j, pp81(w) ? "wave" : "stand"); in28("lt", R30(X[i] - 71, 138, 142, 188, 18, "none", "#FFE14D", 7)); say(it.X[w], function () { in28("lt", ""); pair(j); ask(); }); }
    }
    function right(i) {
      var j = who(i), n = wait60(3, next), w = it.w; mark(!miss, rcq55(it, "ps-")); yes81(it); confetti(20); pair(j, "clap"); in28("fx", tag81(it.k, w, X[i], pp81(w) ? 164 : 292, 0.9) + shn69(X[i] - 60, 206) + shn69(X[i] + 60, 220)); if (w === "gpa") SFX.drm81(); else SFX.chime(); say("a4_" + it.id, n); fst69(9 + r, X[i], 200, n);
      later(function () { mus81(r + 1, 14); if (w === "kite") fly(j); else go(j); }, T(900));
      function fly(j) { var q = PR[j], x = X[q[2]]; run37(T(700), function (u) { var y = Y - 90 - 40 * es39(u); in28("p" + j, '<path d="M' + (X[q[1]] - 27) + " " + (Y - 47) + " L" + x + " " + (y + 8) + '"' + s19(K19, 5) + '/><path d="M' + (X[q[1]] - 27) + " " + (Y - 47) + " L" + x + " " + (y + 8) + '"' + s19("#FFE98A", 2.4) + "/>" + gAt(X[q[1]], Y, 0.94, per80(q[0], "clap", { bare: 1 })) + gAt(x, y, 1.1, tng80("kite"))); }, function () { go(j); }); }
      // off they march, and they come into the parade far down the street
      function go(j) { in28("fx", ""); pair(j, "march"); run37(T(1200), function (u) { mv73("p" + j, 620 * u * u * (j ? 1 : 1) + (j ? 0 : 0), -5 * Math.abs(Math.sin(u * 16)), 1); }, function () { in28("p" + j, ""); in28("ro", row81(r + 1)); SFX.pop39(); n(); }); }
    }
    function next() { later(function () { r++; r < R4.length ? item(1) : last(); }, T(500)); }
    function last() {
      S.busy = S.over = true; ["fx", "lt"].forEach(function (k) { in28(k, ""); }); in28("p0", ""); in28("p1", ""); in28("ro", row81(4)); in28("p0", pai81("gma", 180, 330, Y, 1, "wave")); mus81(4, 26); confetti(40);
      say("fin4", function () { if (my !== run) return; box81(done); });
    }
    pnl69("听一听，问的是人还是东西？点一点！帮帮看不见的 Kim 和 Leo！", my, S, function () { ask69(my, S, it.s); });
    window.__d = function () { return hk73(S, my, X, [230, 230, 230, 230], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open4g81(cb) {
    world('<g pointer-events="none"><g id="bg">' + str81() + '</g><g id="big"></g></g>' + lay59(["fx", "st"])); in28("st", bar69(9)); in28("big", crt81(0, 0, 1)); SFX.whoosh(); run37(T(1200), function (u) { mv73("big", mix47(-140, 300, es39(u)), 318, 1.5); });
    opn60("i4", 3, [[2200, function () { SFX.pop(); in28("fx", tt9("?", 236, 78, 50, "#FFE14D", 800) + tt9("?", 372, 78, 50, "#FFE14D", 800)); }], [3200, function () { in28("fx", ""); SFX.pop39(); in28("bg", str81(row81(0))); in28("big", ""); mv73("big", 0, 0, 1); in28("big", pai81("gpa", XP81[0], XP81[1], YP81, 1) + pai81("bak", XP81[2], XP81[3], YP81, 1)); }]], cb);
  }
  /* ---- the last surprise: the big box rattles. Cups and strings! ---- */
  function box81(done) {
    run++; var my = run; window.__d = null; title(GAMES[3], "🎁"); world('<g pointer-events="none">' + str81() + '<g id="kl"></g><g id="bx"></g></g>' + lay59(["fx", "st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！"); in28("kl", gAt(96, 318, 1.3, per80("kim", "stand")) + gAt(504, 318, 1.3, per80("leo", "stand")));
    in28("bx", R30(-92, -170, 184, 170, 8, "#D9A15A", K19, 7) + '<path d="M0 -170 V0"' + s19("#EFD3A0", 20) + "/>"); mv73("bx", 300, 316, 1); SFX.rub55(); SFX.drm81(); run37(T(1700), function (u) { mv73("bx", 300, 316 - 9 * Math.abs(Math.sin(u * 22)), 1, 4 * Math.sin(u * 40)); });
    say("g0", function () { if (my !== run) return; SFX.poof(); confetti(40); in28("bx", '<path d="M-92 -120 L-150 -170 M92 -120 L150 -170"' + s19(K19, 13) + '/><path d="M-92 -120 L-150 -170 M92 -120 L150 -170"' + s19("#D9A15A", 6) + "/>" + [-60, -20, 22, 62].map(function (x, i) { return gAt(x, -106 - (i % 2) * 14, 1, tng80("cup", { c: ["#FFC93C", "#7DD6A6", "#FF9DB4", "#8CC4F5"][i] })); }).join("") + '<path d="M-70 -118 q30 40 60 0 t60 0" fill="none"' + s19("#FF4A5F", 4) + "/>" + R30(-92, -124, 184, 124, 8, "#D9A15A", K19, 7) + '<path d="M0 -124 V0"' + s19("#EFD3A0", 20) + "/>"); in28("kl", gAt(96, 318, 1.3, per80("kim", "clap", { bare: 1 })) + gAt(504, 318, 1.3, per80("leo", "clap", { bare: 1 }))); later(function () { fre81(done); }, T(1300)); });
  }
  /* ---- free: tap a window, the string goes tight, a voice says hello; the yellow sign starts the song ---- */
  var FR81 = ["gma", "bak", "mal", "gpa"];
  function hom81(p, i, on) { var C = [["#FFD9A0", "#D9583A"], ["#CFE8C4", "#3E9B5B"], ["#F6C6D4", "#8C5BC9"], ["#BFE0F2", "#2F7FD9"]][i], x = XP81[i]; return R30(x - 73, 66, 146, 148, 4, C[0], K19, 5) + '<path d="M' + (x - 82) + " 70 L" + x + " 32 L" + (x + 82) + ' 70Z" fill="' + C[1] + '"' + s19(K19, 5) + "/>" + R30(x - 52, 84, 104, 98, 5, on ? "#FFE98A" : "#3B4680", K19, 5) + '<svg x="' + (x - 49) + '" y="87" width="98" height="92" viewBox="' + (x - 49) + ' 87 98 92">' + gAt(x, 220, 0.86, (on ? per80(p, "ear", { still: 1 }) : shd80(per80(p, "stand", { still: 1 }), "#26346A"))) + "</svg>" + '<path d="M' + (x - 60) + " 184 H" + (x + 60) + '"' + s19(K19, 12) + '/><path d="M' + (x - 59) + " 184 H" + (x + 59) + '"' + s19("#fff", 5) + "/>"; }
  function fre81(done) {
    run++; var my = run, S = { busy: false }, tok = 0, ON = {}; title(GAMES[3], "🎁");
    world('<g pointer-events="none">' + R30(0, 0, 600, 330, 0, "#33396F") + [[40, 40], [150, 30], [300, 44], [450, 32], [566, 42]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3B0"/>'; }).join("") + R30(-6, 206, 612, 130, 0, "#6A6790", "#3B3964", 5) + "</g>" + lay59(["h0", "h1", "h2", "h3", "kl", "sr", "fx", "sw"]) + hits69(5) + lay59(["st"])); in28("st", bar69(12));
    FR81.forEach(function (p, i) { in28("h" + i, hom81(p, i, 0)); in28("t" + i, hitAt(XP81[i], 107, 149, 150)); ends37("t", i, tap); }); in28("t4", hitAt(300, 256, 250, 148)); ends37("t", 4, go);
    in28("kl", gAt(96, 324, 1, per80("kim", "ear")) + gAt(504, 324, 1, '<g transform="scale(-1 1)">' + per80("leo", "ear") + "</g>"));
    in28("sw", '<g class="sng12" style="transform-origin:300px 270px">' + R30(192, 232, 216, 74, 18, "#FFE14D", K19, 6) + tt9("🎸 Song ▶", 300, 281, 38, "#1E2A4A", 800) + "</g>");
    pnl69("点一点窗户，打个电话！点一点黄色的大牌子，一起唱歌！", my, S, function () { ask69(my, S, "free"); });
    function tap(i) { if (!can28(my, S)) return; S.tk = (S.tk || 0) + 1; hush(); var k = ++tok, p = FR81[i], L = i < 2, a = L ? [146, 240] : [454, 240], b = [XP81[i] + 0.86 * 1.36 * 50, 220 - 0.86 * 1.36 * 83.5]; ON[p] = 1; SFX.pop(); in28("h" + i, hom81(p, i, 1)); SFX.buz81(); run37(T(500), function (u) { if (tok === k) in28("sr", str80(a[0], a[1], b[0], b[1], 80 * (1 - es39(u)))); }, function () { if (tok !== k) return; run37(T(1200), function (u) { if (tok === k) in28("sr", str80(a[0], a[1], b[0], b[1], 7 * Math.sin(u * 60) * (1 - u))); }); }); say("h_" + p); confetti(8); }
    function go() { if (!can28(my, S)) return; S.busy = S.over = true; hush(); SFX.fanfare(); end81(done); }
    window.__d = function () { return hk73(S, my, XP81.concat([300]), [122, 122, 122, 122, 266], FR81.concat(["song"]), { w: "song", fr: 0, on: tok }); }; ask69(my, S, "free");
  }
