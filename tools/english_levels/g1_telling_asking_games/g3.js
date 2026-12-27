  /* ================= game 3: Sky Tower. A plane brings a sentence without its end mark. The child flies it onto the round landing place, the period, or through the curl of clouds, the question mark ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g63(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, hold = 0, hx = 0, hy = 0, x = 300, y = 206, px = 300, fl = 0, a = 0, O = [".", "?"], X = [100, 500], Y = [280, 150], o = {};
    world('<g id="bg"></g>' + lay59(["st", "tw", "ld", "cl", "fl"]) + '<g id="p0" class="tapc"></g><g id="p1" class="tapc"></g><g id="pl" class="tapc" style="touch-action:none;cursor:pointer"></g>' + lay59(["pp", "se", "fx", "sf"])); in28("st", bar63g(8 + r));
    lop55(function (g) { if (S.stop) return; a = g * 1.4; if (!S.busy && !hold) y = S.y0 + 6 * Math.sin(g / 420); plane(); });
    function plane() { in28("pl", pln63(Object.assign({ a: a }, o)) + (S.busy ? "" : hitAt(0, 0, 176, 104))); flp55("pl", x, y, 0.9, fl, S.rot || 0); }
    function item() {
      it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("bg", sky63(it.id)); ["pp", "fx", "fl"].forEach(function (k) { in28(k, ""); }); X = it.side ? [500, 100] : [100, 500]; Y = [286, 158]; S.stop = 0; o = { shut: it.id === "pilot" }; sent();
      in28("ld", gAt(X[0], Y[0], 1, lnd63())); in28("cl", gAt(X[1], Y[1], 0.82, crl63())); taps();
      fl = 0; SFX.eng62(); var y1 = 206; run37(T(1200), function (v) { x = mix47(-120, 300, es39(v)); y = mix47(110, y1, v); }, ask);
    }
    function taps() { [0, 1].forEach(function (i) { in28("p" + i, hitAt(X[i], i ? 164 : 270, 200, i ? 170 : 110)); }); }
    function sent(m) { in28("se", m ? say63(it.s + m, m === "." ? "tell" : "ask", 300, 58, 560, 1) : gcd61(it.s + " \u2610", 300, 58, 32, { plain: 1 })); }
    function ask() { S.over = false; hold = 0; S.rot = 0; S.stop = 0; fl = 0; o.f = ""; S.y0 = 206; x = 300; y = 206; in28("fx", ""); in28("pp", ""); in28("ld", gAt(X[0], Y[0], 1, lnd63())); in28("cl", gAt(X[1], Y[1], 0.82, crl63())); sent(); taps(); S.busy = false; plane(); say("q3_" + it.id); }
    [0, 1].forEach(function (i) { ends37("p", i, function () { if (can28(my, S) && !hold) go(i); }); });
    drag60("pl", function (u, v) { if (!can28(my, S) || hold) return false; hold = 1; hx = x - u; hy = y - v; SFX.eng62(); return true; }, function (u, v) { if (!hold || S.busy) return; var n = Math.max(50, Math.min(550, u + hx)); if (Math.abs(n - x) > 0.8) fl = n < x ? 1 : 0; x = n; y = Math.max(90, Math.min(268, v + hy)); if (Math.abs(x - X[0]) < 70 && y > 206) { hold = 0; go(0); } else if (Math.abs(x - X[1]) < 60 && y < 214) { hold = 0; go(1); } }, function () { if (!hold) return; hold = 0; if (S.busy) return; var x0 = x, y0 = y; run37(T(300), function (v) { if (S.busy || hold) return; x = mix47(x0, 300, v); S.y0 = mix47(y0, 206, v); }); });
    function fly(P, ms, cb) { var Q = [[x, y]].concat(P), L = [0], i; for (i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); run37(T(ms), function (v) { var d = v * L[L.length - 1], z = 1; while (z < L.length - 1 && L[z] < d) z++; var u = (d - L[z - 1]) / Math.max(1, L[z] - L[z - 1]), nx = mix47(Q[z - 1][0], Q[z][0], u); y = mix47(Q[z - 1][1], Q[z][1], u); if (Math.abs(nx - x) > 0.3) fl = nx < x ? 1 : 0; x = nx; }, cb); }
    function curl() { return [[X[1] - 38, 176]].concat(CL63.map(function (p) { return [X[1] + p[0] * 0.82, Y[1] + p[1] * 0.82]; })).concat([[X[1], 240]]); }
    function go(i) {
      S.busy = true; hush(); note(""); var ok = O[i] === it.ra; SFX.eng62(); in28("p0", ""); in28("p1", "");
      if (ok) { S.over = true; mark(!miss, rcq55(it, "sk-")); } else miss = true;
      if (i === 0) fly([[X[0] + (X[0] > 300 ? -60 : 60), 206], [X[0], Y[0] - 40]], 900, function () { SFX.bmp63(); in28("ld", gAt(X[0], Y[0], 1, lnd63(1))); sent("."); ok ? landed() : waits(); });
      else fly(curl(), 1700, function () { SFX.up63(); in28("cl", gAt(X[1], Y[1], 0.82, crl63(1))); sent("?"); ok ? answer() : again(1); });
    }
    function zu(q) { in28("pp", gAt(300, 322, 0.72, zuz63(q || {}))); }
    // Zuzu asks, the pilot reads the answer
    function landed() {
      ok31("<b>" + it.vt + "</b>"); S.y0 = y; zu(); say("q3_" + it.id, function () { zu({ ask: 1 }); in28("fx", cue61({ sun: "Is the sun hot?", clouds: "Are the clouds white?" }[it.id], 300, 192, 300, 254, 25)); say("z3_" + it.id, function () { zu(); in28("fx", cue61(it.vt, X[0] > 300 ? 440 : 160, 178, X[0] + (X[0] > 300 ? 4 : -4), 218, 25)); say("p3_" + it.id, function () { in28("fx", ""); star(X[0], 210); }); }); });
    }
    // out of the curl: the plane comes back with the answer on board
    function answer() {
      ok31("<b>" + it.vt + "</b>"); var pil = it.id === "pilot"; say("q3_" + it.id, function () {
        fly([[X[1] > 300 ? 720 : -120, 240]], 700, function () { S.stop = 1; in28("pl", ""); in28("fl", frm62(300, 190, 320, '<g id="pi">' + PIC63[it.id](0) + "</g>")); in28("cl", ""); in28("ld", ""); SFX.pop39(); if (pil) { SFX.snr59 && SFX.snr59(0.35); later(function () { SFX.snr59 && SFX.snr59(0.35); }, T(1300)); } else SFX.moo62(0.5);
          run37(T(2600), function (v) { in28("pi", PIC63[it.id](v)); }); later(function () { in28("fx", gAt(500, 120, 0.9, ans63(pil))); say(pil ? "yes" : "no", function () { later(function () { star(300, 190); }, T(900)); }); }, T(900)); });
      });
    }
    function star(u, v) { fst63(8 + r, u, v, function () { confetti(12); later(function () { S.stop = 0; in28("fx", ""); in28("fl", ""); var nx = function () { r++; r < R3.length ? item() : last(); }; if (it.ans === "tell") { zu(); fly([[X[0] > 300 ? 720 : -120, 130]], 700, nx); } else nx(); }, T(250)); }); }
    // a question has landed: everybody waits for an answer, and the spiders come
    function waits() {
      S.y0 = y; zu({ f: "o" }); S.stop = 1; [0, 1, 2, 3, 4, 5].forEach(function (i) { later(function () { bz(i % 2 ? 700 : 950, 0, 0.04, "square", 0.1); }, T(i * 420)); });
      run37(T(2600), function (v) { in28("fx", (v > 0.3 ? web63(x - 40, y - 6, 0.9) : "") + (v > 0.55 ? web63(x + 34, y + 6, 0.8) : "") + (v > 0.75 ? web63(300, 290, 0.8) : "") + gAt(x + 4, mix47(34, y - 66, Math.min(1, v * 1.6)), 0.95, spd63()) + tt9([".", "..", "..."][Math.floor(v * 8) % 3], 300, 236, 60, "#33425E", 800)); }, function () { say(wrong33("e3_" + it.id), ask); });
    }
    // a statement in the curl: round and round, until the pilot is green
    function again(n) { if (n === 3) { o.f = "green"; o.shut = 0; S.y0 = y; plane(); SFX.fall47(); in28("fx", [0, 1, 2].map(function (i) { return gAt(x - 30 + i * 30, y - 64 - (i % 2) * 12, 0.7, '<path d="M0 -13 L4 -4 L13 -3 L6 3 L8 12 L0 7 L-8 12 L-6 3 L-13 -3 L-4 -4Z" fill="#FFE14D"' + s19("#C98A00", 3) + "/>"); }).join("")); return later(function () { say(wrong33("e3_" + it.id), ask); }, T(900)); } SFX.whoosh(); fly(curl(), 1000 - n * 200, function () { again(n + 1); }); }
    function last() { S.stop = 1; world(sky63("sun") + lay59(["st"]) + twr63(80, 286, 1) + '<g id="lp"></g>' + gAt(300, 322, 0.95, zuz63({ up: 1 })) + gAt(400, 322, 1, fr59("Mia", { up: 1, f: "laugh" })) + gAt(210, 322, 1, fr59("Bolt", { up: 1 }))); in28("st", bar63g(12)); confetti(40); SFX.fanfare(); run37(T(3600), function (v) { in28("lp", gAt(mix47(-60, 470, es39(Math.min(1, v * 1.2))), 170 + 8 * Math.sin(v * 20), 1.4, pln63({ f: "sleep", par: 1, a: 5000 * v }))); }); say("fin3", function () { later(done, T(500)); }); }
    pn31("<b>Fly to the period, or to the question mark!</b>", "把飞机开到句号，或者开到问号！点一下也可以。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: [286, 166], O: O, w: it.ra, r: r, over: S.over, id: it.id, n: "q3_" + it.id, M: [x, y] }; };
    item();
  }
  function open3g63(cb) {
    world(sky63("sun") + lay59(["st"]) + twr63(300, 284, 0.8) + gAt(100, 286, 1, lnd63()) + gAt(500, 158, 0.82, crl63()) + '<g id="pl"></g>' + lay59(["fx", "hd"])); in28("st", bar63g(8)); SFX.eng62();
    run37(T(2600), function (v) { in28("pl", pln63({ a: 4000 * v })); pos40("pl", mix47(-120, 300, es39(v)), 170 + 8 * Math.sin(v * 12), 0.9); });
    opn60("i3", 2, [[2700, function () { in28("fx", gAt(300, 62, 1, R30(-34, -26, 68, 52, 10, "#FFF3B0", "#E08A00", 5))); }], [4300, function () { hnd60(110, 262); }], [6000, function () { hnd60(506, 130); }]], cb);
  }
