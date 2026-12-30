  /* ================= game 3: Turtle Stones. The sentence is the way over the stream, word by word; the wrong form of a word is a turtle that sleeps ================= */
  var SX3 = [300, 480], SY3 = 226, HX3 = 112;
  function str3112() { return R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(130, 116, 0.5, "#fff") + cld65(500, 128, 0.5, "#fff") + '<path d="M-4 200 Q150 166 300 190 T604 184 V250 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + "/>" + R30(0, 224, 600, 110, 0, "#6FC0F0") + '<path d="M0 224 H600"' + s19("#4C9A3A", 5) + '/><path d="M60 250 h44 M210 262 h50 M390 246 h40 M520 264 h44"' + s19("#fff", 5) + "/>"; }
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g112(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, k = 0, O = [], px = 92;
    world('<g pointer-events="none">' + str3112() + '<svg x="0" y="0" width="600" height="314" viewBox="0 0 600 314"><g id="bk">' + bnk112(-1) + '</g><g id="be"></g><g id="sc"></g><g id="k0"></g><g id="k1"></g></svg><g id="tr"></g><g id="tu"></g><path d="M-4 334 V312 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V334Z" fill="#8FD0F7"' + s19("#fff", 5) + "/></g>" + hits69(2) + lay59(["wo", "fx", "st", "sf"])); in28("st", bar69(6 + r)); ends37("t", 0, function () { tap(0); }); ends37("t", 1, function () { tap(1); });
    function line(n) { in28("wo", n ? R30(34, 32, 532, 50, 14, "#FFFDF4", K19, 5) + lin111(it.W.slice(0, n).map(function (w, i) { return [i === it.W.length - 1 ? w + "." : w, 0]; }), 300, 71, 40) : ""); }
    function trv(v, x, y, a) { in28("tr", '<g id="tv">' + trv112(it.id, v) + "</g>"); mv73("tv", x, y, 1, a || 0); }
    function item() { it = R3[r]; miss = false; k = 0; px = 92; title(GAMES[2], (r + 1) + " / 3"); note(""); ["fx", "be", "sc", "k0", "k1", "tu"].forEach(function (q) { in28(q, ""); }); $("bk").setAttribute("transform", ""); line(0); trv("stand", px, 224); later(step, T(500)); }
    function twin(w, i) { return w === "I" ? "i" : i ? cap112(w) : w.toLowerCase(); }
    function step() {
      var w = it.W[k], two = it.C.indexOf(k) >= 0; O = two ? (it.id.charCodeAt(0) + k + r) % 2 ? [w, twin(w, k)] : [twin(w, k), w] : [w]; S.X = two ? SX3 : [SX3[0]]; S.Y = [252, 252]; [0, 1].forEach(function (i) { in28("t" + i, ""); in28("k" + i, O[i] ? '<g id="z' + i + '">' + stn112(O[i]) + "</g>" : ""); }); SFX.bub48();
      run106(T(600), function (u) { O.forEach(function (o, i) { mv73("z" + i, SX3[i], SY3 + 100 * (1 - es39(u)), 1); }); }, function () { if (two) { O.forEach(function (o, i) { in28("t" + i, hitAt(SX3[i], 250, 166, 150)); }); ask(); } else say("w_" + w.toLowerCase(), function () { go(0); }); });
    }
    function ask() { S.busy = false; ask106(my, S, (k ? [] : [sy106(it.s), sy106("q3")]).concat([sy106("w_" + it.W[k].toLowerCase())])); }
    function jump(x, y, cb) { var a = px, b = 226; SFX.hop57(); trv("hop", a, b); run106(T(620), function (u) { var q = arcp([a, b], [x, y], u, 30); mv73("tv", q[0], q[1], 1); }, function () { px = x; SFX.tap(); cb(); }); }
    function tap(i) {
      if (!can28(my, S) || O.length < 2) return; S.busy = true; hush(); note(""); SFX.tap97(); if (O[i] === it.W[k]) return go(i); miss = true; no112(it.W[k] === "I" ? "The word I is tall! 单词 I 要大写！" : k ? "Not the first word! 不是第一个词，用小写！" : "The first word! 第一个词要大写！");
      jump(SX3[i], SY3 + 8, function () { wake(i); });
    }
    // on the right stone: the way moves on, the used stones sink
    function go(i) {
      ["t0", "t1"].forEach(function (q) { in28(q, ""); }); jump(SX3[i], SY3 + 8, function () {
        SFX.ding(); k++; line(k); trv("stand", px, SY3 + 8); if (it.W[k - 1] === "I") { SFX.ri111(); confetti(8); } var d = SX3[i] - HX3, b0 = k === 1 ? 0 : -900;
        run106(T(700), function (u) { u = es39(u); mv73("bk", b0 - d * u - (k === 1 ? 160 * u : 0), 0, 1); mv73("tv", SX3[i] - d * u, SY3 + 8, 1); mv73("z" + i, SX3[i] - d * u, SY3, 1); if (O[1 - i]) mv73("z" + (1 - i), SX3[1 - i] - d * u, SY3 + 120 * u, 1); var c = $("sz"); if (c) mv73("sz", HX3 - d * u, SY3 + 120 * u, 1); }, function () { px = HX3; in28("sc", '<g id="sz" transform="translate(' + HX3 + " " + SY3 + ')">' + stn112(it.W[k - 1]) + "</g>"); in28("k0", ""); in28("k1", ""); k < it.W.length ? step() : land(); });
      });
    }
    function wake(i) {
      in28("k" + i, ""); in28("tu", '<g id="tt">' + tur112() + "</g>"); mv73("tt", SX3[i], SY3, 1); SFX.boi66(); var n = wait60(2, function () { say(it.W[k] === "I" ? "x3_i" : "x3_" + it.W[k].toLowerCase(), dry); }), dry = function () { in28("fx", ""); px = k ? HX3 : 92; in28("tr", '<g class="dry112">' + gAt(px, k ? SY3 + 8 : 224, 1, trv112(it.id, "stand")) + "</g>"); SFX.sha112(); later(function () { trv("stand", px, k ? SY3 + 8 : 224); step(); }, T(800)); };
      say("oh", n); run106(T(700), function (u) { mv73("tt", SX3[i], SY3 - 10 * Math.abs(Math.sin(u * 9)), 1, 4 * Math.sin(u * 22)); mv73("tv", px, SY3 - 10 * Math.abs(Math.sin(u * 9)), 1, 8 * Math.sin(u * 22)); }, function () {
        SFX.spl105(); in28("fx", spl109(px, 300)); in28("tr", gAt(Math.min(px, 440), 306, 1, wet112(it.id))); later(function () { in28("fx", ""); if (it.id === "fhop") SFX.gig55(); }, T(500)); run106(T(1500), function (u) { mv73("tt", mix47(SX3[i], 780, u * u), SY3 + 14 * u, 1, 3 * Math.sin(u * 14)); }, function () { in28("tu", ""); in28("k" + (1 - i), ""); n(); });
      });
    }
    // the other side: everybody hops for joy
    function land() {
      mark(!miss, rcq55(it, "kh-")); yes112(it); in28("be", bnk112(1)); mv73("be", 640, 0, 1); run106(T(700), function (u) { mv73("be", mix47(640, 250, es39(u)), 0, 1); }, function () {
        jump(360, 224, function () { in28("tr", ""); SFX.cho102(); confetti(24); var f = it.id === "fhop" ? "frog" : it.id === "rhop" ? "rabbit" : 0; in28("tr", gAt(540, 296, 1.1, box112(1)) + gAt(f ? 430 : 400, 290, 1.15, who112("me", "hop", {})) + (f ? gAt(306, 292, 1.1, who112(f, "hop", {})) : "")); say(it.s, function () { later(function () { fst69(6 + r, 400, 150, function () { later(function () { r++; r < R3.length ? item() : last(); }, T(400)); }); }, T(900)); }); });
      });
    }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); later(done, T(1200)); }
    pnl106("听一听下一个词，点一点写得对的石头，跳过小河！", my, S);
    window.__c = function () { return hk73(S, my, S.X || [], S.Y || [], O, { w: it && it.W[k], r: r, id: it && it.id, st: k }); };
    item();
  }
  function open3g112(cb) { world('<g pointer-events="none">' + str3112() + bnk112(-1) + gAt(92, 224, 1, trv112("ihop", "stand")) + ["", "", ""].map(function (w, i) { return '<g id="o' + i + '">' + stn112("") + "</g>"; }).join("") + '<g id="ow"></g><path d="M-4 334 V312 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V334Z" fill="#8FD0F7"' + s19("#fff", 5) + "/></g>" + lay59(["st"])); in28("st", bar69(6)); [240, 392, 540].forEach(function (x, i) { mv73("o" + i, x, SY3 + 6, 0.86); }); later(function () { if (window.__o === "i3") { SFX.boi55(); in28("o1", tur112()); later(function () { if (window.__o === "i3") in28("o1", stn112("")); }, T(1300)); } }, T(5200)); opn60("i3", 2, [], cb); }
