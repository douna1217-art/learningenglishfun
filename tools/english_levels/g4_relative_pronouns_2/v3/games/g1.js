  /* ================= game 1: Windy Day. Two words fly on paper birds; the caught word goes into the gap, then the picture shows what it did ================= */
  function sen2(L, y, fs, max, white) { var r = row4(L, 300, y, fs, max || 556); return R30(8, y - 28, 584, 56, 14, "#FFFDF4", "#C98A45", 4) + r.h; }
  function gps2(it, w, k) { return [[it.a, ""], w ? [it.a ? w : w[0].toUpperCase() + w.slice(1), k || "w"] : ["", "gap"], [it.b, ""]].filter(function (p) { return p[0] || p[1]; }); }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g4(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, B = [], pic = null, fly = null, t0 = 0, now = 0, W = ["who", "whose"], cat = 0;
    world('<g pointer-events="none"><g id="bg"></g>' + lay59(["wn", "pc", "bd", "sn"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0" class="tapc"/>'); in28("bg", gdn2(214));
    // where the birds are: two lanes, each one glides slowly from side to side
    function bird(i, u) { var up = (r + i) % 2, a = u * 0.42 + (up ? 0 : 3.1) + r * 0.9; return [252 + 138 * Math.sin(a), (up ? 112 : 196) + 9 * Math.sin(u * 1.3 + i), Math.cos(a) < 0]; }
    function show() {
      if (pic) { var v = now - pic.t; in28("pc", pic12(it.n, v, pic.bad, pic.got)); } else in28("pc", at4(500, 314, bolt4({ face: "" }), 0.95) + (it && it.n === 5 ? at4(92 + 14 * sn4(now, 0.3), 292, umb2(), 0.95, 14 * sn4(now, 0.4)) : ""));
      in28("bd", B.map(function (b, i) { if (b.gone) return ""; var p = b.to ? b.to : bird(i, now); b.p = p; return at4(p[0], p[1], brd2(W[i], b.to ? 0.2 : now, p[2]), b.z || 1); }).join("") + (fly ? at4(fly[0], fly[1], prs2(fly[2]), 0.9, 30 * sn4(now, 0.9)) : ""));
    }
    mov4(function (u) { now = u; in28("wn", wnd2(u * 0.6)); show(); });
    function line(w, k) { in28("sn", sen2(gps2(it, w, k), 34, 30)); }
    function item() { it = R1[r]; miss = false; pic = null; fly = null; title(GAMES[0], (r + 1) + " / 5"); note(""); SFX.wnd50(); ask(); }
    function ask() { pic = null; B = W.map(function () { return {}; }); line(); show(); ask4(my, S, "q1_" + it.n); }
    $("sv").addEventListener("click", function (e) { if (my !== run || locked() || !can28(my, S) || !it) return; var p = pt97(e), k = -1, z = 1e9; B.forEach(function (b, i) { var d = Math.hypot((p[0] - b.p[0]) / 1.5, p[1] - b.p[1]); if (d < 62 && d < z) { z = d; k = i; } }); if (k >= 0) go(k); });
    function go(k) {
      S.busy = true; hush(); note(""); S.tk++; SFX.tap(); var b = B[k], a = b.p.slice(), ok = W[k] === it.w, gx = it.a ? 300 : 90; B[1 - k].gone = 1; b.to = a;
      later(function () { SFX.whoosh(); run106(T(550), function (u) { var v = es39(u); b.to = [mix47(a[0], gx, v), mix47(a[1], 46, v), a[2]]; b.z = 1 - 0.5 * v; }, function () { b.gone = 1; line(W[k], ok ? "w" : "f"); SFX.pop(); pic = { t: now, bad: !ok, got: 0 }; ok ? right() : wrong(); }); }, T(150));
    }
    function right() {
      mark(!miss, rc4(it.id, "a", (it.a ? it.a + " ___ " : "___ ") + it.b, ["who", "whose"], it.w, D.TX["n1_" + it.n][0])); note('<span class="ok">✓</span>'); confetti(18); SFX.chime();
      say("f1_" + it.n, function () {
        if (it.n === 5) return say("y1", nx);
        var w = ["Kim", "Ben", "Dino", "Mo"][it.n - 1], X = [210, 210, 210, 320][it.n - 1]; SFX.whoosh(); run106(T(1000), function (u) { fly = [mix47(-60, X, u), mix47(110, 268, u * u), w]; }, function () { fly = null; pic.got = 1; SFX.ding(); confetti(12); nx(); });
      });
    }
    function nx() { later(function () { r++; r < 5 ? item() : last(); }, T(1000)); }
    function wrong() { miss = true; SFX.boing(); later(function () { if (it.n === 2) SFX.plop34(); no4("n1_" + it.n); say("n1_" + it.n, function () { later(ask, T(400)); }); }, T(1100)); }
    function last() { S.over = true; H4 = null; SFX.fanfare(); confetti(40); later(done, T(1200)); }
    pnl4("<b>Catch the right word!</b>", "纸鸟带着词飞，点一点，抓住合适的词！", "", my, S); $("hear").classList.add("sm4");
    H4 = function () { return it && B.length ? hk4(1, r, my, S, it.id, 0, W.map(function (w, i) { var p = B[i].p || bird(i, now); return [w, w === it.w, [p[0], p[1]]]; })) : null; };
    item();
  }
  var open1g4 = opn4("i1", 0, function () { return gdn2(214); }, function (u) {
    // as at the end of the lesson: the wind takes the presents out of everybody's hands
    in28("o0", wnd2(u, [92, 160]) + [["Kim", 70], ["Ben", 166], ["Dino", 270], ["Mo", 372]].map(function (q) { return at4(q[1], 314, q[0] === "Mo" ? clp2("Mo", 0, 1) : who2(q[0], q[0] === "Dino" ? { face: "o", L: [-44, -70], R: [44, -70] } : { face: "o", L: [-40, -92], R: [40, -92] }), 1.05); }).join("") + at4(500, 314, bolt4({ face: "lost", L: [-56, -96], R: [56, -96] }), 0.95));
    in28("o1", ["Kim", "Ben", "Dino", "Mo"].map(function (w, i) { var v = es39(cl2((u - 0.3 - i * 0.3) / 1.6)), x = [70, 166, 270, 372][i]; return at4(mix47(x, [180, 290, 400, 500][i], v), mix47(302, [110, 62, 96, 70][i], v) + 8 * sn4(u + i * 0.3, 0.8), prs2(w), 0.85, 360 * v + 14 * sn4(u + i, 0.6)); }).join(""));
  });
