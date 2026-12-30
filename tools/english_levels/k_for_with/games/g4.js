  /* ================= game 4: The Get-Well Show. The poster the child taps is the show that is played ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g100(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [104, 300, 496], Y = [128, 128, 128], no = {};
    world('<g pointer-events="none"><g id="bg"></g></g><g id="wo" pointer-events="none">' + lay59(["p0", "p1", "p2"]) + "</g>" + [0, 1, 2].map(function (i) { return '<g id="t' + i + '" class="tapc">' + hitAt(X[i], 128, 190, 196) + "</g>"; }).join("") + lay59(["cu", "fx", "st", "sf"])); in28("st", bar69(9 + r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function item() { it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / 3"); note(""); S.X = X; S.Y = Y; wall(); ask(); }
    function wall() { in28("cu", ""); in28("fx", ""); in28("bg", aud100()); it.A.forEach(function (v, i) { in28("p" + i, gAt(X[i], 128, 1, pos100(it.id, v))); }); }
    function ask() { S.busy = false; ask100(my, S, it.s, it.q); }
    function snd() { it.id === "jump" ? SFX.boi55() : it.id === "sing" ? SFX.mus100() : SFX.dru100(); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap97(); var v = it.A[i], ok = v === it.w; in28("p" + i, gAt(X[i], 128, 1.04, pos100(it.id, v, 1))); if (ok) { mark(!miss, rcq55(it, "kd-")); yes100(it); } else { miss = true; no69(); }
      later(function () { var h = gAt(300, 266, 1.12, sho100(it.id, v)), k = -1; run37(T(620), function (u) { var q = Math.floor(u * 12); if (q !== k) { k = q; in28("cu", cur99(es39(u), h)); } }, function () { in28("cu", cur99(1, h)); snd(); ok ? right() : later(function () { snd(); wrong(v); }, T(900)); }); }, T(260));
    }
    function wrong(v) { var h = gAt(300, 266, 1.12, sho100(it.id, v)); say(it.X[v], function () { SFX.whoosh(); run37(T(300), function (u) { in28("cu", cur99(1 - u, h)); }, function () { SFX.boi55(); in28("cu", cur99(0, "") + '<g class="sha100">' + nos100(it.id) + "</g>"); later(function () { wall(); ask(); }, T(1000)); }); }); }
    function right() {
      var n = wait60(3, function () { in28("fx", ""); r++; r < R4.length ? shut(item) : last(); }); confetti(20); if (it.k === "with") SFX.wit99(); else SFX.for99(); in28("fx", (it.k === "with" ? '<g class="pop69">' + rin99(it.id === "jump" ? 214 : 300, 78, 0.9) + "</g>" : '<g class="pop69">' + rib99(238, 128, 322, 178) + "</g>") + gAt(0, 246, 1, tag100(sen100(it), 300, 52, 0.8)));
      say("a4_" + it.id, n); later(snd, T(1500)); later(n, T(3000)); fst69(9 + r, 300, 120, n);
    }
    function shut(f) { SFX.whoosh(); run37(T(320), function (u) { in28("cu", cur99(1 - u, "")); }, f); }
    function last() { S.busy = S.over = true; SFX.apl60(); confetti(40); later(function () { sick100(4, function () { fre100(done); }); }, T(700)); }
    pnl100("听一听，点一点对的节目！点哪一张，就演哪一个！", my, S, function () { ask100(my, S, it.s, it.q); });
    window.__d = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function aud100() { return rom99({ t: "night" }).replace(/<rect x="452"[^]*$/, "") + R30(-6, 268, 612, 72, 0, "#C98A4B", K19, 5) + gAt(300, 340, 0.5, bed99({ red: 1, mouse: 1, wave: 1, face: "happy" })); }
  function open4g100(cb) { world('<g pointer-events="none"><g id="cv">' + cur99(0, "") + "</g>" + gAt(118, 330, 0.44, bed99({ red: 1, mouse: 1, wave: 1, face: "happy" })) + "</g>" + lay59(["st"])); in28("st", bar69(9)); SFX.mus100(); var h = [["bear", 250], ["frog", 338], ["duck", 408]].map(function (q) { return gAt(q[1], 266, 1.1, fig99(q[0], "wave", {})); }).join("") + gAt(474, 266, 0.86, sit46("cat", {})), k = -1; later(function () { run37(T(700), function (u) { var q = Math.floor(u * 12); if (q !== k) { k = q; in28("cv", cur99(u, h)); } }, null); }, T(1200)); opn60("i4", 3, [], cb); }
  /* ---- free: Your Card. A gift, a friend, and the word switch ---- */
  var GF100 = ["kite", "ball", "drum"], FR100 = ["bear", "frog", "duck"];
  function gft100(g, k) { return g === "ball" ? gAt(0, -22 * k, k * 1.1, toy90b()) : gAt(0, 0, k, tng80(g, {})); }
  function toy90b() { return '<circle r="22" fill="#2F7FD9"' + s19(K19, 4.4) + '/><path d="M-21 -4 Q0 10 21 -4" fill="none"' + s19("#fff", 6) + '/><circle cx="-7" cy="-11" r="4" fill="#fff"/>'; }
  function hav100(w, g, on) { // a friend with the gift; on: it plays
    var h = g === "drum" ? gAt(0, 6, 0.62, tng80("drum", {})) : g === "ball" ? gAt(0, -12, 0.62, toy90b()) : gAt(F99[w].sh[0] * -1 + F99[w].A * 0.8, F99[w].sh[1] - F99[w].A * 0.4, 0.62, tng80("kite", {}));
    return g === "kite" ? hnd100(w, [F99[w].sh[0] * -1 + F99[w].A * 0.8, F99[w].sh[1] - F99[w].A * 0.4]) + h : fig99(w, on ? "wave" : "stand", on ? { t: 0.5 } : { still: 1 }) + h;
  }
  function fre100(done) {
    run++; var my = run, S = { busy: true }, X = [76, 226, 374, 524, 76, 226, 374, 524], Y = [104, 104, 104, 104, 254, 254, 254, 254], gi = -1, fr = -1, sw = 0, n = 0; title(GAMES[3], "🎁");
    world('<g pointer-events="none">' + rom99({ t: "night" }).replace(/<rect x="452"[^]*$/, "") + R30(-6, 268, 612, 72, 0, "#C98A4B", K19, 5) + '</g><g pointer-events="none">' + lay59(["g0", "g1", "g2", "sw", "w0", "w1", "w2"]) + '<g class="glo97">' + R30(456, 194, 136, 126, 18, "#FFE14D", K19, 7) + tt9("🎸 Song ▶", 524, 264, 25, "#1E2A4A", 800) + '</g></g><g pointer-events="none">' + lay59(["rd", "go"]) + "</g>" + hits69(8) + lay59(["fx"]));
    X.forEach(function (x, i) { in28("t" + i, hitAt(x, i < 4 ? 104 : 256, 148, 148)); ends37("t", i, function () { i < 3 ? gift(i) : i === 3 ? turn() : i < 7 ? give(i - 4) : song(); }); }); $("t7").setAttribute("id", "en"); [0, 1, 2].forEach(function (i) { box(i); pal(i); }); lev();
    function box(i) { in28("g" + i, gAt(X[i], 0, 1, R30(-68, 40, 136, 128, 18, i === gi && fr < 0 ? "#FFE14D" : "#fff", "#8A5628", 5) + (i === gi && fr >= 0 ? "" : '<g class="' + (i === gi ? "hop97" : "") + '">' + gAt(0, i === 0 ? 152 : 146, i === 0 ? 1.12 : 1.25, gft100(GF100[i], 1)) + "</g>"))); }
    function pal(i) { var a = fr === i, p = a && sw ? (i === 0 ? 2 : 0) : -1, w = FR100[i], away = fr >= 0 && sw && i === (fr === 0 ? 2 : 0), h = away ? "" : a ? (p >= 0 ? gAt(-34, 0, 0.62, hav100(w, GF100[gi], 1)) + gAt(34, 0, 0.62, fig99(FR100[p], "dance", { t: 0.6 })) : '<g class="hop97">' + gAt(0, 0, 0.84, hav100(w, GF100[gi])) + "</g>") : gAt(0, 0, 0.84, fig99(w, "stand", { still: 1 })); in28("w" + i, gAt(X[4 + i], 316, 1, R30(-71, -124, 142, 132, 18, a ? "#FFE8F0" : "#EAF6FE", a ? C99[sw] : "#5D8CC0", a ? 8 : 5) + h)); }
    function lev() { in28("sw", gAt(524, 106, 0.54, swi99(sw, { words: 1 }))); }
    function song() { if (!can28(my, S)) return; S.busy = S.over = true; hush(); SFX.fanfare(); if (gi >= 0 && fr >= 0) my17.gift = GF100[gi]; end100(done); }
    function gift(i) { if (!can28(my, S)) return; hush(); SFX.tap97(); fr = -1; sw = 0; gi = i; in28("rd", ""); in28("fx", ""); note(""); [0, 1, 2].forEach(function (j) { box(j); pal(j); }); lev(); ask69(my, S, "m_fr"); }
    function card(cb) { var w = WH100[FR100[fr]], t = sw ? (fr === 0 ? "Duck" : "Bear") + " plays with " + w + "!" : "The " + GF100[gi] + " is for " + w + "!"; note('<span class="wd69">' + col100(t) + "</span>"); n++; say(sw ? "p_" + FR100[fr] : "c_" + GF100[gi] + "_" + FR100[fr], cb); }
    function give(i) {
      if (!can28(my, S)) return; hush(); S.tk = (S.tk || 0) + 1; if (gi < 0) { SFX.boi55(); say("m_gi"); return; } SFX.tap97(); S.busy = true; fr = -1; sw = 0; [0, 1, 2].forEach(pal); lev(); fr = i; box(gi); fr = -1; var g = GF100[gi]; in28("go", '<g id="tv">' + gft100(g, 1) + "</g>"); SFX.for99();
      run37(T(700), function (u) { u = es39(u); var q = arcp([X[gi], 140], [X[4 + i], 290], u, 18); mv73("tv", q[0], q[1], mix47(1.2, 0.8, u)); in28("rd", rib99(X[gi], 150, X[4 + i] - 52, 284, u)); }, function () { in28("go", ""); fr = i; [0, 1, 2].forEach(pal); confetti(10); my17.gift = g; card(function () { in28("rd", ""); S.busy = false; if (n < 3) ask69(my, S, "m_sw"); }); });
    }
    function turn() { if (!can28(my, S)) return; hush(); S.tk = (S.tk || 0) + 1; if (fr < 0) { SFX.boi55(); say(gi < 0 ? "m_gi" : "m_fr"); return; } S.busy = true; sw = 1 - sw; SFX.clo55(); lev(); in28("rd", sw ? '<g class="pop69">' + rin99(X[4 + fr], 200, 0.7) + "</g>" : ""); SFX[sw ? "wit99" : "for99"](); [0, 1, 2].forEach(pal); card(function () { S.busy = false; }); }
    S.busy = false; pnl69("点一个礼物，再点一个小伙伴！然后点一点单词拉杆，看看会怎么样！点黄色的大牌子，一起唱歌！", my, S, function () { ask69(my, S, fr >= 0 ? "m_sw" : gi >= 0 ? "m_fr" : "free"); }); ask69(my, S, "free");
    window.__d = function () { return hk73(S, my, X, Y, GF100.concat(["switch"], FR100, ["song"]), { w: "song", fr: 0, on: n, gi: gi, who: fr, sw: sw, r: -1 }); };
  }
