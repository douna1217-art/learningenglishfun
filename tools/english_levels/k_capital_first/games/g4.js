  /* ================= game 4: Two Little Trains. The long train rolls past; the wagon where the next sentence starts gets its own engine ================= */
  var AB109 = { ducks: ["ducks", "frogs"], birds2: ["birds2", "dogs"], fish2: ["fish2", "naps"] };
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g109(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, U = 192, Y = 282, n, off = 0, st = 0, D4, ln = null, lit = -1, dir = 0;
    world('<g pointer-events="none"><g id="bg"></g></g><g id="tr"></g>' + lay59(["ha", "wh", "co"]) + hits69(1).replace('id="t0"', 'id="tw"') + lay59(["fx", "cf", "st", "sf"])); in28("st", bar69(9 + r)); in28("co", cor109(3, r)); $("tw").addEventListener("click", function () { pull(); });
    function wx(i) { return 96 + U * (i + 1) - off + D4[i + 1]; }
    // everything at its place: the engine (-1) and the wagons; D4 = how far each one stands away from the train
    function place() { if (!$("w0")) return; mv73("en", 96 - off + D4[0], Y, 1); for (var i = 0; i < n; i++) mv73("w" + i, wx(i), Y, 1); }
    function wag(i, o) { in28("v" + i, wag109(it.W[i] + (i === it.n - 1 || i === n - 1 ? "." : ""), Object.assign({ c: i === 0 || (st && i === it.n) }, o || {})).replace(/^/, "")); }
    function light(k) { if (k === lit) return; var a = lit; lit = k; if (a >= 0) wag(a); if (k >= 0) wag(k, { on: 1 }); }
    function item() {
      it = R4[r]; n = it.W.length; miss = false; st = 0; off = 0; lit = -1; D4 = []; for (var i = 0; i <= n; i++) D4.push(0); title(GAMES[3], (r + 1) + " / 3"); note(""); ["ha", "wh", "fx", "tw"].forEach(function (k) { in28(k, ""); }); in28("bg", rly109()); in28("co", cor109(3, r));
      in28("tr", '<g id="en" pointer-events="none">' + eng109(0) + "</g>" + it.W.map(function (w, i) { return '<g id="w' + i + '"><g id="v' + i + '" pointer-events="none"></g><g id="t' + i + '" class="tapc">' + hitAt(0, -66, 186, 150) + "</g></g>"; }).join("")); it.W.forEach(function (w, i) { wag(i); ends37("t", i, tap); }); place(); S.busy = false; ask106(my, S, [read, sy106("q4"), roll]);
    }
    function stop() { if (ln) ln.on = 0; ln = null; light(-1); }
    var MX = function () { return U * (n - 2); };
    // the voice reads, and every word lights up in the same way; the train rolls along
    function read(nx) { stop(); var f = off; lop55(function (g, h) { if (!h.t) { h.t = 1; ln = h; } if (ln !== h) { h.on = 0; return; } var t = FAST ? g : (player.currentTime || 0) * 1000, k = -1, i; for (i = 0; i < n; i++) if (t >= it.T[i] - 40) k = i; light(k); var to = Math.max(0, Math.min(MX(), U * (k - 1))); off += Math.max(-7, Math.min(7, (to - off) * 0.08)); place(); }); say(it.s, function () { stop(); nx(); }); }
    // then it rolls slowly to and fro, with a rest at the places
    function roll(nx) { if (ln) return; var a = off, P = n > 5 ? [MX(), MX() / 2, 0, MX() / 2] : [MX(), 0], k = 0, b = off, t0 = 0; if (Math.abs(b - P[0]) < 9) k = 1; lop55(function (g, h) { if (!h.t) { h.t = 1; ln = h; } if (ln !== h || S.busy) { h.on = 0; return; } var u = Math.max(0, g - t0 - 2000) / (Math.abs(P[k] - b) * 6 + 1); if (u >= 1) { off = b = P[k]; k = (k + 1) % P.length; t0 = g; } else off = mix47(b, P[k], es39(u)); place(); }); if (nx) nx(); }
    function ask() { S.busy = false; ask106(my, S, [sy106("q4"), roll]); }
    function to(x, cb) { var a = off; run106(T(500), function (u) { off = mix47(a, x, es39(u)); place(); }, cb); }
    function tap(i) {
      if (!can28(my, S) || st) return; S.busy = true; hush(); stop(); note(""); SFX.tap97();
      if (i === it.n) { mark(!miss, rcq55(it, "kg-")); return cut(); }
      miss = true; no109(i ? "再听一听！" : "The first sentence! 第一句话！"); if (!i) return to(0, function () { SFX.tot109(); in28("en", eng109(0, { st: 1 })); say("x4_first", function () { in28("en", eng109(0)); ask(); }); });
      // cut at the wrong place: exactly this part is heard; it rolls back into the hay
      to(U * i - 30, function () { SFX.ice57(); in28("ha", gAt(580, 300, 0.9, hay76(0, 0, 1))); run106(T(500), function (u) { shift(i, 74 * es39(u)); }, function () {
        light(i); var t = i; (function nl() { later(function () { if (S.busy && lit >= 0 && t + 1 < n) { light(++t); nl(); } }, T(430)); })(); say(it.X[i], function () { light(-1); SFX.trn109(); run106(T(900), function (u) { shift(i, 74 + 190 * es39(u)); }, function () { SFX.boi55(); in28("fx", '<path d="M470 214 l-14 -20 M500 196 l-6 -26 M540 190 l4 -26 M576 200 l16 -22"' + s19("#C9942E", 7) + "/>"); say(it.E[i], function () { in28("fx", ""); run106(T(600), function (u) { shift(i, 264 * (1 - es39(u))); }, function () { in28("ha", ""); ask(); }); }); }); });
      }); });
    }
    function shift(i, d) { for (var k = i; k < n; k++) D4[k + 1] = d; place(); }
    // the right place: the first train drives on, a new engine comes in front of the wagon
    function cut() {
      to(U * it.n, function () { SFX.ice57(); SFX.trn109(); run106(T(1000), function (u) { for (var k = 0; k <= it.n; k++) D4[k] = -640 * u * u; place(); }, function () {
        in28("fx", '<g id="e2">' + eng109(1, { st: 1 }) + "</g>"); SFX.trn109(); run106(T(900), function (u) { mv73("e2", mix47(-110, 96, es39(u)), Y, 1); }, function () { st = 1; SFX.cap108(); wag(it.n); confetti(12); yes109(it); in28("e2", eng109(1)); in28("wh", rop109(0)); in28("tw", hitAt(424, 118, 180, 150)); S.busy = false; ask106(my, S, [sy106("pull")]); });
      }); });
    }
    function pull() { if (!can28(my, S) || !st) return; S.busy = true; hush(); in28("tw", ""); in28("wh", rop109(1)); SFX.tot109(); in28("e2", eng109(1, { st: 1 })); later(two, T(900)); }
    // two trains, two stations, two sentences
    function trn(a, b, k) { return eng109(k, { st: 1 }) + it.W.slice(a, b).map(function (w, i) { return gAt(U * (i + 1), 0, 1, wag109(w + (i === b - a - 1 ? "." : ""), { c: i === 0 })); }).join(""); }
    function two() {
      ["wh", "fx", "tr", "co"].forEach(function (k) { in28(k, ""); }); var z = 0.44; in28("co", cor109(3, r)); in28("bg", R30(0, 0, 600, 334, 0, "#FFB27A") + '<path d="M-4 104 Q300 84 604 104 V334 H-4Z" fill="#8FBF6A"' + s19("#4C7A3A", 5) + "/>" + sta109(76, 178, 0.9, "#E5533D") + sta109(76, 312, 0.9, "#2FA36B") + rai109(178, 0.7) + rai109(312, 0.7) + '<g id="a0"></g><g id="a1"></g><g id="r0">' + trn(0, it.n, 0) + '</g><g id="r1">' + trn(it.n, n, 1) + "</g>");
      SFX.trn109(); run106(T(1800), function (u) { [0, 1].forEach(function (k) { mv73("r" + k, mix47(660 + k * 60, 44, es39(u)), k ? 312 : 178, z); }); }, function () {
        var A = AB109[it.id], P = [[494, 140], [494, 278]]; in28("a0", gAt(P[0][0], P[0][1], 0.62, act109(A[0]))); say(it.a, function () { in28("a1", gAt(P[1][0], P[1][1], 0.62, act109(A[1]))); say(it.b, function () { later(function () { hang109(3, r, 300, 190, function () { later(function () { r++; r < R4.length ? item() : last(); }, T(500)); }); }, T(900)); }); });
      });
    }
    function last() { S.busy = S.over = true; ["tr", "co"].forEach(function (k) { in28(k, ""); }); in28("bg", lin109(12, 1)); confetti(40); SFX.fanfare(); say("fin4", function () { later(function () { fre109(done); }, T(500)); }); }
    pnl106("第二句话从哪节车厢开始？点一点那节车厢！", my, S);
    window.__d = function () { var X = [], O = [], i; if (st) return hk73(S, my, [424], [118], ["pull"], { w: "pull", r: r, id: it.id, st: 1 }); if (it) for (i = 0; i < n; i++) if (wx(i) > 30 && wx(i) < 570) { X.push(wx(i)); O.push(i); } return hk73(S, my, X, [216, 216, 216, 216], O, { w: it && it.n, r: r, id: it && it.id, st: 0, mv: !!ln }); };
    item();
  }
  function rop109(d) { return gAt(424, d ? 26 : 0, 1, '<path d="M0 -40 V88"' + s19("#6E4A1E", 9) + '/><path d="M0 -40 V88"' + s19("#E3B66E", 4) + '/><g class="' + (d ? "" : "glo97") + '">' + R30(-52, 86, 104, 34, 17, "#E5324E", K19, 5) + '<path d="M-34 97 h50"' + s19("#fff", 5) + "/></g>"); }
  function open4g109(cb) { world('<g pointer-events="none">' + rly109() + '<g id="ot">' + eng109(0, { st: 1 }) + ["ducks", "swim.", "frogs", "sit."].map(function (w, i) { return gAt(192 * (i + 1), 0, 1, wag109(w, { c: i === 0 })); }).join("") + "</g></g>" + lay59(["st"])); in28("st", bar69(9)); SFX.trn109(); lop55(function (g, h) { if (window.__o !== "i4" || !$("ot")) { h.on = 0; return; } var u = Math.min(1, g / 5600); mv73("ot", mix47(640, -300, es39(u)), 282, 1); if (!h.n || g - h.n > 1400) { h.n = g || 1; if (u < 1) SFX.trn109(); } }); opn60("i4", 3, [], cb); }
  /* ---- free: Your Card. Who, does what, a sticker; a tap on the first word makes its capital letter. Every card is right ---- */
  var ST109 = ["star", "heart", "sun"];
  function stk109(k) { return k === "star" ? '<path d="M0 -24 L7 -8 L24 -7 L11 4 L15 21 L0 12 L-15 21 L-11 4 L-24 -7 L-7 -8Z" fill="#FFC93C"' + s19(K19, 4) + "/>" : k === "heart" ? '<path d="M0 20 Q-28 0 -22 -14 Q-12 -26 0 -10 Q12 -26 22 -14 Q28 0 0 20Z" fill="#E5324E"' + s19(K19, 4) + "/>" : '<path d="M0 -26 V26 M-26 0 H26 M-18 -18 L18 18 M18 -18 L-18 18"' + s19("#F08A24", 6) + '/><circle r="15" fill="#FFC93C"' + s19(K19, 4) + "/>"; }
  function fan109(w, v) {
    v = { runs: "run", jumps: "jump", sings: "sing" }[v]; if (v === "run") return '<g class="trv109"><g class="flp109">' + one109(w, "run", {}) + "</g></g>";
    return w === "dog" && v === "sing" ? one109("dog", "stand") + '<path d="M52 -56 Q64 -52 72 -58 Q70 -38 58 -44Z" fill="#8E2415"' + s19(K19, 3) + "/>" : one109(w, v);
  }
  // the card of the child, 300 x 276, its middle at (0, 0); c: capital
  function own109(q, c, z) { z = z || 1; return R30(-150, -138, 300, 276, 14, "#FFFDF4", K19, 6) + '<svg x="-136" y="-124" width="272" height="160" viewBox="0 0 272 160">' + R30(0, 0, 272, 160, 0, "#CFEBFF") + '<path d="M0 116 Q136 104 272 116 V164 H0Z" fill="#A9DC7E"' + s19("#4C9A3A", 4) + "/>" + gAt(136, 146, q[0] === "cat" ? 0.84 : q[0] === "dog" ? 0.95 : 1.15, fan109(q[0], q[1])) + (q[1] === "sings" ? not109(214, 72, 40) : "") + '</svg><path d="M-136 -124 H136 V36 H-136Z" fill="none"' + s19(K19, 4) + "/>" + gAt(112, -104, 0.9, stk109(q[2])) + lin108([["the", c ? 1 : 0], [q[0], 0], [q[1] + ".", 0]], 0, 102, 37, { g: 12 }); }
  function fre109(done) {
    run++; var my = run, S = { busy: true }, F = D.FREE, I = [0, 0, 0], c = 0, n = 0, X = [76, 76, 524, 524, 300], Y = [104, 252, 104, 252, 262]; title(GAMES[3], "💌");
    world('<g pointer-events="none">' + R30(0, 0, 600, 334, 0, "#FFE0B0") + '<g id="ph"></g>' + [0, 1, 2].map(function (i) { return R30(X[i] - 66, Y[i] - 62, 132, 124, 20, "#fff", K19, 5) + '<g id="o' + i + '"></g>'; }).join("") + '<g class="glo97">' + R30(458, 194, 132, 116, 18, "#FFE14D", K19, 7) + tt9("🎶 Song ▶", 524, 260, 24, "#1E2A4A", 800) + "</g></g>" + [0, 1, 2, 3, 4].map(function (i) { return '<g id="t' + i + '" class="tapc">' + hitAt(X[i], Y[i], i === 4 ? 290 : 148, 149) + "</g>"; }).join("") + lay59(["fx"]));
    function q() { return [F.an[I[0]], F.do[I[1]], F.st[I[2]]]; }
    function nx(k) { var L = [F.an, F.do, F.st][k]; return L[(I[k] + 1) % 3]; }
    function pic(p) { var a = nx(0); in28("ph", gAt(300, 178, 1, '<g class="' + (p ? "pop69" : "") + '">' + own109(q(), c) + "</g>")); in28("o0", gAt(X[0] - (a === "dog" ? 8 : 0), Y[0] + 34, a === "duck" ? 1.2 : 0.86, one109(a, "stand", { still: 1 }))); in28("o1", gAt(X[1], Y[1], 1.6, pic109(nx(1)))); in28("o2", gAt(X[2], Y[2], 1.6, stk109(nx(2)))); }
    function go(i) {
      if (!can28(my, S)) return; hush(); if (i === 3) { S.busy = S.over = true; my17.card = q(); SFX.fanfare(); return end109(done); } S.tk = (S.tk || 0) + 1; n++;
      if (i === 4) { c = 1; SFX.cap108(); } else { I[i] = (I[i] + 1) % 3; SFX.pop105(); if (i < 2) c = 0; } pic(1); my17.card = q(); var t = "The " + q()[0] + " " + q()[1] + ".", s = "f_" + q()[0] + "_" + q()[1]; note('<span class="wd69">' + (c ? '<b class="cb109">T</b>' + t.slice(1) : low109(t)) + "</span>");
      if (i === 4) say("y2_T", function () { say(s); }); else say(s, function () { if (!c && n < 4) say("fcap"); });
    }
    [0, 1, 2, 3, 4].forEach(function (i) { ends37("t", i, go); }); pic(0); S.busy = false; my17.card = q();
    pnl106("选小动物，选它做什么，选贴纸；再点一点句子，让第一个字母变成大写！点黄色的大牌子，一起唱歌！", my, S); ask106(my, S, [sy106("free"), sy106("fcap")]);
    window.__d = function () { return hk73(S, my, X, Y, ["animal", "does", "sticker", "song", "cap"], { w: "song", fr: 0, on: n, q: q(), c: c, r: -1 }); };
  }
  function low109(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
