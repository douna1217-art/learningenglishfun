  // the beep of the shared sounds (if/walkie.js): f, start, length, kind, loudness
  function bz(f, at, len, type, vol) { var c = ac(), o, g, t; if (!c) return; t = c.currentTime + (at || 0); o = c.createOscillator(); g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.008, vol || 0.1, len || 0.1); o.start(t); o.stop(t + (len || 0.1) + 0.05); }
  SFX.fall47 = function () { for (var i = 0; i < 9; i++) beepX(900 - i * 85, i * 0.07, 0.08, "triangle"); };
  if (!SFX.poof) SFX.poof = function () { SFX.whoosh(); SFX.pop(); };
  SFX.sqz33 = SFX.sqz33 || function () { [262, 330, 392, 523].forEach(function (f, i) { bz(f, i * 0.09, 0.3, "triangle", 0.12); }); };
  SFX.wof45 = SFX.wof45 || function () { bz(420, 0, 0.07, "sawtooth", 0.12); bz(260, 0.07, 0.12, "sawtooth", 0.12); };
  SFX.hrn55 = function () { [0, 0.24].forEach(function (d) { bz(392, d, 0.16, "sawtooth", 0.12); bz(494, d, 0.16, "sawtooth", 0.1); }); };
  SFX.rub55 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 1900 + Math.random() * 900, 0.09, 0.22); };
  SFX.hwl55 = function () { [0, 0.5].forEach(function (d) { for (var i = 0; i < 8; i++) bz(420 + 190 * Math.sin(i / 7 * 3.14), d + i * 0.055, 0.08, "triangle", 0.16); }); };
  SFX.gig55 = function () { for (var i = 0; i < 7; i++) bz(780 + (i % 2 ? 190 : 0) + i * 14, i * 0.085, 0.06, "triangle", 0.16); };
  SFX.boi55 = function () { for (var i = 0; i < 9; i++) bz(200 + 170 * Math.abs(Math.sin(i * 1.3)) * (1 - i / 10), i * 0.07, 0.08, "triangle", 0.24); };
  SFX.clo55 = function () { bz(700, 0, 0.06, "square", 0.12); bz(350, 0.05, 0.14, "triangle", 0.3); };
  function both47(f) { var n = 0; return function () { if (++n === 2) f(); }; }
  function mix47(a, b, u) { return a + (b - a) * u; }
  function rcq55(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.ro.slice()), it.ra, it.vt); }
  // f(ms, handle) again and again until h.on = 0; stands still while the game is paused
  function lop55(f) { var my = run, l = 0, g = 0, h = { on: 1 }; function s(t) { if (my !== run || !h.on) return; if (!paused && l) g += Math.min(80, t - l) * (FAST ? 5 : 1); l = t; if (!paused) f(g, h); if (h.on) window.requestAnimationFrame(s); } window.requestAnimationFrame(s); return h; }
  function flp55(id, x, y, s, f, r) { var e = $(id); if (e) e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + (f ? -s : s) + " " + s + ")" + (r ? " rotate(" + r.toFixed(1) + ")" : "")); }
  SFX.pip57 = function () { for (var i = 0; i < 6; i++) bz(900 + Math.random() * 700, i * 0.07 + Math.random() * 0.04, 0.04, "square", 0.07); };
  SFX.bel57 = function (v) { [1318, 2637, 3310].forEach(function (f, i) { bz(f, 0, 0.7 - i * 0.18, "sine", (v || 0.3) / (i + 1)); }); };
  SFX.bom57 = function () { bz(80, 0, 0.35, "sine", 0.8); bz(130, 0, 0.12, "triangle", 0.4); };
  SFX.pff57 = function () { for (var i = 0; i < 16; i++) bz(300 + 160 * Math.sin(i * 1.7) - i * 9, i * 0.08, 0.09, "sawtooth", 0.09); };
  SFX.ice57 = function () { bz(1900, 0, 0.05, "square", 0.12); bz(900, 0.03, 0.12, "triangle", 0.4); };
  SFX.sld57 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 1500, 0.9, 0.2); };
  var M57 = {}; // the mistakes that come back at the end of the theatre
  // the table in the corner; a thing jumps from (x, y) onto its place
  var TX57 = 531, TY57 = 41;
  function tbl57(L, x, y) { TX57 = x || 531; TY57 = y || 41; in28("st", gAt(TX57, TY57, 1, tab57(L))); }
  function arr57(id, x, y, L, cb, s0) { SFX.whoosh(); var n = L.length; in28("ax", '<g id="ar">' + mn57(id) + "</g>"); run37(T(800), function (u) { var e = es39(u); pos40("ar", mix47(x, TX57 - 46 + n * 31, e), mix47(y, TY57 + 20, e) - 60 * Math.sin(u * 3.14), mix47(s0 || 2.6, 1, e)); }, function () { in28("ax", ""); SFX.ding(); tbl57(L.concat([id]), TX57, TY57); confetti(10); if (cb) cb(); }); }
  // the scene before a game: the voice tells, the picture shows it at the same moment; a tap on the picture skips it. Q: [ms, what happens]
  function opn57(key, i, Q, cb) {
    var my = run, st = 0, go = function () { if (st || my !== run) return; st = 1; window.__o = 0; hush(); run++; cb(); }; title(GAMES[i], ""); window.__o = key;
    pn31("<b>Look and listen!</b>", "先看一看，听一听！点一下图，马上开始玩！"); $("sv").addEventListener("click", function () { if (!locked()) go(); }); Q.forEach(function (q) { later(function () { if (!st) q[1](); }, T(q[0])); }); say(key, function () { later(go, T(500)); });
  }
  function hnp57() { return '<path d="M-7 26 V4 Q-7 -4 0 -4 Q7 -4 7 4 V22 L26 27 Q36 30 34 42 L30 64 H-2 Q-14 50 -20 38 Q-18 28 -7 36Z" fill="#F6C9A0"' + s19("#1E2A4A", 4.4) + '/><path d="M-4 64 H32 V76 H-4Z" fill="#3F82F0"' + s19("#1E2A4A", 4.4) + "/>"; }
  function hnd57(x, y, to) { in28("hd", '<g id="hn">' + hnp57() + "</g>"); run37(T(500), function (u) { pos40("hn", mix47(x + 50, x, es39(u)), mix47(y + 60, y, es39(u)), 1); }, function () { SFX.pop39(); run37(T(560), function (u) { pos40("hn", x, y, 1 - 0.22 * Math.sin(Math.min(1, u * 2) * 3.14)); }, to); }); }

  /* ================= game 1: Under the Cloth. The things are shown, the cloths fall, two baskets swap once; the word a or an tells which basket ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g57(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, O, C, miss = false, X = [214, 364, 514], GY = 304, P = [0, 1, 2], L = R1.slice(0, r).map(function (q) { return q.ans; }), HX = 76, HY = 98;
    world('<g id="bg">' + mkt57() + '</g><g id="sl" pointer-events="none"></g><g id="bk"></g><g id="se" pointer-events="none"></g><g id="st" pointer-events="none"></g><g id="fx" pointer-events="none"></g><g id="ax" pointer-events="none"></g>');
    function sel(f, up) { in28("sl", gAt(HX, GY, 0.8, ost57({ hat: 1, scarf: 1, face: f, arm: up ? "up" : "" }))); }
    function art(w) { return w === "ostrich" ? gAt(0, 0, 0.72, bab57({ arm: "up", face: "laugh" })) : w === "hat" ? gAt(0, -26, 1.1, thg57(w)) : thg57(w); }
    function bsk(i, u, hop, gig) { in28("bs" + i, '<g class="' + (gig ? "gig57" : "") + '">' + bsk57(C[i], { h: u > 0.12 && S.out !== i ? '<g class="' + (hop ? "hop57" : "") + '">' + art(O[i]) + "</g>" : "", up: u, bump: O[i] === "ostrich" ? 44 : 26 }) + "</g>"); }
    function put(i, x, y, s) { pos40("bk" + i, x, y, s || 1); }
    function secret(i) { return O[i] === "ostrich" && !S.won; }
    function sent(t) { in28("se", t ? sc57(t, 306, 40, 38, { max: 300, pop: 1 }) : ""); }
    function item() {
      it = R1[r]; O = shuffle(it.opts.slice()); C = shuffle(["red", "blue", "green", "yellow", "purple", "pink"]).slice(0, 3); P = [0, 1, 2]; miss = false; S.over = false; S.won = 0; S.out = -1; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); tbl57(L); sel("", 0); sent("");
      in28("bk", [0, 1, 2].map(function (i) { return '<g id="bk' + i + '" class="tapc"><g id="bs' + i + '"></g>' + hitAt(0, -56, 142, 124) + "</g>"; }).join("")); [0, 1, 2].forEach(function (i) { ends37("bk", i, pick); bsk(i, secret(i) ? 0 : 1); put(i, X[i], GY); }); SFX.pop39(); later(function () { show(0); }, T(300));
    }
    // every thing hops while the voice names it; the secret basket only giggles
    function show(i) { if (i > 2) return fall(function () { swap(); }); if (secret(i)) { bsk(i, 0, 0, 1); SFX.gig55(); return later(function () { bsk(i, 0); show(i + 1); }, T(1100)); } bsk(i, 1, 1); say("n_" + O[i], function () { bsk(i, 1); show(i + 1); }); }
    function fall(cb) { SFX.whoosh(); run37(T(500), function (u) { [0, 1, 2].forEach(function (i) { if (!secret(i)) bsk(i, 1 - es39(u)); }); }, function () { SFX.plop34(); [0, 1, 2].forEach(function (i) { bsk(i, 0); }); later(cb, T(350)); }); }
    function swap() { var a = O.indexOf(it.ans), b = (a + 1 + Math.floor(Math.random() * 2)) % 3, xa = X[P[a]], xb = X[P[b]], t = P[a], e = $("bk" + a); e.parentNode.appendChild(e); SFX.whoosh(); run37(T(1600), function (u) { var v = es39(u), h = Math.sin(u * 3.14); put(a, mix47(xa, xb, v), GY + 16 * h, 1 + 0.06 * h); put(b, mix47(xb, xa, v), GY - 34 * h, 1 - 0.1 * h); }, function () { P[a] = P[b]; P[b] = t; later(ask, T(150)); }); }
    function ask() { in28("fx", ""); sel("", 0); sent("I have " + it.art + " ...!"); S.busy = false; say("q1_" + it.art); }
    function lift(i, cb) { SFX.whoosh(); run37(T(420), function (u) { bsk(i, es39(u)); }, cb); }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.ans, x = X[P[i]]; SFX.pop39(); if (ok) S.won = 1;
      if (ok) { S.over = true; mark(!miss, rcq55(it, "uc-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      lift(i, function () { bsk(i, 1, ok); if (!ok) return later(function () { wrong(i, w, x); }, T(450)); SFX.chime(); if (w === "ostrich") SFX.pep57(); sent(it.vt); sel("laugh", 1); sparkle(x, 200, true); var end = both47(function () { S.out = i; bsk(i, 1); arr57(w, x, 246, L, function () { L.push(w); r++; if (r >= R1.length) return last(); item(); }); }); say("a1_" + w, end); later(end, T(1000)); });
    }
    // the wrong thing lands on the seller
    function wrong(i, w, x) {
      S.out = i; bsk(i, 1); in28("fx", '<g id="ff">' + thg57(w) + "</g>"); sel("o", 1); SFX.fall47();
      run37(T(750), function (u) { pos40("ff", mix47(x, HX, u), mix47(246, HY, u) - 90 * Math.sin(u * 3.14), 1 - 0.3 * u, w === "egg" || w === "orange" ? -360 * u : 0); }, function () { effect(w, function () { say(wrong33("e1_" + w), function () { look(i, w, x); }); }); });
    }
    function effect(w, cb) {
      if (w === "ball") { SFX.boi55(); return run37(T(1000), function (u) { pos40("ff", HX, HY - 46 * Math.abs(Math.sin(u * 9.42)) * (1 - u * 0.6), 0.7); }, cb); }
      if (w === "drum") { SFX.bom57(); later(SFX.bom57, T(300)); later(SFX.bom57, T(600)); return run37(T(900), function (u) { pos40("ff", HX, HY, 0.7 + 0.1 * Math.abs(Math.sin(u * 9.42))); }, cb); }
      if (w === "egg") { SFX.splat(); in28("fx", gAt(HX, HY + 6, 1, '<path d="M-36 2 Q-40 -10 -20 -11 Q0 -20 22 -11 Q42 -8 36 4 Q32 16 26 4 Q18 24 10 6 Q-2 30 -12 6 Q-22 18 -36 2Z" fill="#fff"' + s19("#8A6A3A", 3.4) + '/><circle cx="0" cy="-8" r="12" fill="#FFB02E"' + s19("#8A5A08", 3.4) + "/>")); return later(cb, T(900)); }
      if (w === "cup") { SFX.spl34(); in28("fx", gAt(HX + 14, HY - 10, 0.7, '<g transform="rotate(118)">' + thg57("cup") + "</g>") + drp57([[52, 96], [76, 104], [98, 98], [60, 126], [90, 130]], "#8A4B1E", "#5A2E10")); return later(cb, T(1000)); }
      if (w === "map") { SFX.pag38(); return run37(T(500), function (u) { pos40("ff", HX, mix47(HY, HY + 62, u), 0.7 + 0.12 * u, 6 * Math.sin(u * 12)); }, function () { later(cb, T(400)); }); }
      SFX.boing(); run37(T(700), function (u) { pos40("ff", HX, HY, 0.7, (1 - u) * 16 * Math.sin(u * 20)); }, cb);
    }
    // the thing jumps back, all cloths go up for a moment, the child looks again
    function look(i, w, x) { SFX.whoosh(); in28("fx", '<g id="ff">' + thg57(w) + "</g>"); sel("", 0); run37(T(550), function (u) { pos40("ff", mix47(HX, x, u), mix47(HY, 246, u) - 80 * Math.sin(u * 3.14), mix47(0.7, 1, u)); }, function () { in28("fx", ""); S.out = -1; bsk(i, 1); run37(T(400), function (u) { [0, 1, 2].forEach(function (j) { if (j !== i && !secret(j)) bsk(j, es39(u)); }); }, function () { var k = O.indexOf("ostrich"); [0, 1, 2].forEach(function (j) { bsk(j, secret(j) ? 0 : 1, 0, secret(j)); }); if (k >= 0) SFX.gig55(); later(function () { fall(ask); }, T(1500)); }); }); }
    function last() { r = 3; ["se", "sl", "bk", "fx", "st"].forEach(function (k) { in28(k, ""); }); in28("fx", ["apple", "kite", "umbrella"].map(function (w, i) { return gAt([84, 208, 330][i], 300 - (i % 2) * 6, 1.25, '<g class="hpy57' + (i % 2 ? " b" : "") + '">' + thg57(w) + "</g>"); }).join("") + gAt(480, 304, 1.3, '<g class="hpy57 b">' + bab57({ arm: "up", face: "laugh" }) + "</g>")); SFX.fanfare(); confetti(40); say("fin1", function () { later(done, T(500)); }); }
    pn31("<b>Listen! Tap the basket!</b>", "看清楚篮子里有什么，再听一听卖家说的话，点一点那个篮子！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.art); });
    window.__a = function () { return { can: can28(my, S), X: P.map(function (p) { return X[p]; }), Y: X.map(function () { return GY - 56; }), O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.art }; };
    item();
  }
  function open1g57(cb) {
    world(mkt57() + '<g id="sl"></g><g id="ba"></g><g id="b0"></g><g id="st"></g><g id="fx" pointer-events="none"></g><g id="ax"></g><g id="hd" pointer-events="none"></g>'); tbl57([]);
    function sel(f, up) { in28("sl", gAt(84, 304, 0.8, ost57({ hat: 1, scarf: 1, face: f, arm: up ? "up" : "" }))); } sel("", 1); in28("ba", gAt(480, 304, 1.1, '<g class="hpy57">' + bab57({ face: "laugh", arm: "up" }) + "</g>")); in28("fx", gAt(290, 92, 1, inv57(1)).replace("scale(1)", "scale(0.8)"));
    var bk = function (u, h) { in28("b0", gAt(290, 304, 1, bsk57("green", { h: h && u > 0.12 ? thg57("pear") : "", up: u }))); };
    opn57("i1", 0, [[2500, function () { in28("fx", ""); sel(); SFX.pop39(); bk(1, 1); }], [4100, function () { SFX.whoosh(); run37(T(500), function (u) { bk(1 - es39(u), 1); }); }], [6500, function () { sel("o", 1); }], [7000, function () { hnd57(306, 268, function () { in28("hd", ""); SFX.whoosh(); run37(T(450), function (u) { bk(es39(u), 1); }); }); }], [9700, function () { bk(1); arr57("pear", 290, 246, []); in28("ba", gAt(480, 304, 1.1, '<g class="jig57">' + bab57({ face: "laugh", arm: "up" }) + "</g>")); }]], cb);
  }

  /* ================= game 2: The Sled Ride. The baby shoots down the hill; every hole needs the piece of ice with the word that fits ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g57(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, O, miss = false, L = R2.slice(0, r).map(function (q) { return q.id; }), X = [130, 318], Y = 283, V = snow57(), G = GX57[r], cr = null, C = [0, 1];
    V.st = L.slice();
    function sent(t) { in28("se", t ? sc57(t, 344, 38, 40, { max: 226, hide: t === it.vt && !S.over, pop: S.over }) : ""); }
    function item() {
      it = R2[r]; G = GX57[r]; O = shuffle(it.opts.slice()); C = shuffle([0, 1]); miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); tbl57(L, 531, 291); in28("se", ""); in28("ic", ""); setup(); V.fog(G + 20); V.go(V.s, sat57(G - 158), T(r === 2 ? 3300 : r ? 1700 : 1900), function () { V.clear(ask); });
    }
    function setup() { V.sel(it.ans === "a" ? G + 205 : null, !M57.hat); in28("gp", ""); in28("tg", gAt(G + 104, yat57(G + 104), 0.8, thg57(it.id))); }
    function creep() { var s0 = sat57(G - 158); cr = lop55(function (g) { V.at(s0 + 30 * (1 - Math.exp(-g / 5000))); }); }
    function ask() { S.busy = false; sent(it.vt); in28("ic", O.map(function (w, i) { return '<g id="pc' + i + '" class="tapc">' + ice57(w, C[i]) + hitAt(0, 0, 164, 88) + "</g>"; }).join("")); O.forEach(function (w, i) { pos40("pc" + i, X[i], Y, 1); ends37("pc", i, pick); }); if (cr) cr.on = 0; creep(); say("q2_" + it.id); }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.ans; if (cr) cr.on = 0; SFX.whoosh();
      if (ok) { S.over = true; mark(!miss, rcq55(it, "sr-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      var e = $("pc" + (1 - i)); if (e) e.innerHTML = ""; var c = V.cam(), gx = G - c[0], gy = yat57(G) - c[1] + 29;
      run37(T(420), function (u) { pos40("pc" + i, mix47(X[i], gx, es39(u)), mix47(Y, gy, es39(u)) - 40 * Math.sin(u * 3.14), mix47(1, 0.73, u)); }, function () { SFX.ice57(); in28("ic", ""); ok ? good2(w, C[i]) : w === "a" ? sink(C[i]) : ramp(C[i]); });
    }
    function lay(w, c, k) { in28("gp", gAt(G, yat57(G) + 29, k || 0.73, ice57(w, c))); }
    function good2(w, c) {
      lay(w, c); sent(it.vt); SFX.chime(); var got = 0, end = both47(function () { arr57(it.id, V.scr()[0], V.scr()[1] - 110, L, function () { L.push(it.id); r++; if (r >= R2.length) return last(); item(); }, 1.6); });
      say("a2_" + it.id, end); SFX.sld57(); V.go(V.s, sat57(G + 300), T(1200), end, function () { if (!got && V.x > G + 70) { got = 1; in28("tg", ""); V.st.push(it.id); V.face = "laugh"; V.draw(); SFX.pop39(); } });
    }
    // a, but the thing begins with a vowel sound: the piece is too small, the baby sinks into the snow up to the beak
    function sink(c) {
      SFX.fall47(); run37(T(500), function (u) { in28("gp", gAt(G, yat57(G) + 29 + 40 * u, 0.73 * (1 - 0.72 * u), ice57("a", c))); }, function () { SFX.sld57(); V.go(V.s, sat57(G), T(450), function () { SFX.plop34(); V.face = "o"; V.snow = 1; V.dy = 24; V.draw(); in28("gp", ""); M57.snow = 1; later(function () { say(wrong33("e2_" + it.id), function () { V.snow = 0; V.dy = 0; V.face = ""; V.draw(); hopback(V.x); }); }, T(700)); }); });
    }
    function hopback(x0) { SFX.boing(); setup(); var s1 = sat57(G - 158), x1 = G - 158; run37(T(700), function (u) { V.free(mix47(x0, x1, u), yat57(G) - 70 * Math.sin(u * 3.14), 0, x1); }, function () { V.at(s1); ask(); }); }
    // an, but the thing begins with a consonant sound: the letter n jumps up as a ramp, the baby flies over the seller
    function ramp(c) {
      var y = yat57(G), my2 = V.cam()[0]; lay("a", c); SFX.boing(); run37(T(350), function (u) { in28("rm", gAt(G - 30, y + 6, 1, '<g transform="rotate(' + -20 * u + ') scale(' + (0.4 + u) + ')">' + txt57("n", 0, 0, 78, ICE57[c][1]) + "</g>")); }, function () {
        SFX.sld57(); run37(T(380), function (u) { V.free(mix47(V.x0 || G - 140, G - 40, u), y - 34 * u * u, -24 * u, null, my2); }, function () { in28("se", ""); SFX.fall47(); V.face = "o"; run37(T(1100), function (u) { var x = mix47(G - 40, G + 520, u); V.free(x, y - 34 - 150 * Math.sin(u * 3.14), -24 + 50 * u, null, my2, 152 * Math.sin(u * 3.14)); if (!V.hat && x > G + 180) { V.hat = 1; M57.hat = 1; SFX.pop39(); V.sel(G + 205, 0, "o"); } }, function () {
          in28("rm", ""); in28("gp", ""); SFX.whoosh(); run37(T(800), function (u) { V.free(mix47(G - 480, G - 158, es39(u)), y - 90 * (1 - u) * (1 - u), 8 * (1 - u), null, G - 328); }, function () { SFX.plop34(); V.face = ""; V.at(sat57(G - 158)); sent(it.vt); say(wrong33("e2_" + it.id), function () { ask(); }); }); }); }); });
    }
    function last() { r = 3; ["se", "ic", "gp", "tg", "sr"].forEach(function (k) { in28(k, ""); }); V.go(V.s, sat57(EX57 - 110), T(1700), function () { V.face = "laugh"; V.draw(); SFX.fanfare(); confetti(40); say("fin2", function () { later(done, T(500)); }); }); }
    pn31("<b>Which word fits? Tap the ice!</b>", "洞前面有什么？哪个词合适？点一点那块冰！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: [Y, Y], O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    V.at(r ? sat57(GX57[r - 1] + 300) : sat57(-60)); item();
  }
  // the snow hill with its camera: at(s) puts the baby on the track, go(...) lets it slide, free(...) lets it fly
  function snow57() {
    world('<g pointer-events="none">' + sky57() + '<g id="mt">' + mou57() + '</g><g id="hw">' + hill57() + '<g id="tg"></g><g id="sr"></g><g id="gp"></g><g id="rm"></g><g id="sd"></g><g id="fg"></g></g>' + flk57() + '</g><g id="ic"></g><g id="se" pointer-events="none"></g><g id="st" pointer-events="none"></g><g id="fx" pointer-events="none"></g><g id="ax" pointer-events="none"></g><g id="hd" pointer-events="none"></g>');
    var V = { s: 0, x: 0, y: 0, a: 0, st: [], cx: 0, cy: 0, dy: 0 };
    V.draw = function () { in28("sd", '<g id="sdg">' + sld57({ st: V.st, hat: V.hat, face: V.face, snow: 0 }) + "</g>" + (V.snow ? gAt(V.x, V.y, 1, mnd57()) : "")); V.put(); };
    V.put = function () { pos40("sdg", V.x, V.y + V.dy, 1, V.a); pos40("hw", -V.cx, -V.cy, 1); pos40("mt", -Math.min(700, Math.max(0, V.cx * 0.15)), 0, 1); };
    V.at = function (s) { var p = pt57(s), a = Math.abs(p[0] - LX57) < LR57 + 4 && s > sat57(LX57 - 40); V.s = s; V.x = V.x0 = p[0]; V.y = p[1]; V.a = p[2]; V.cx = p[0] - 172; V.cy = yat57(p[0] < LX57 + 100 && p[0] > LX57 - 100 ? LX57 - 120 : p[0]) - 196; if (a) V.cy = yat57(LX57 - 120) - 205; V.put(); };
    V.go = function (a, b, ms, cb, f) { run37(ms, function (u) { V.at(mix47(a, b, u * u * (3 - 2 * u))); if (f) f(u); }, cb); };
    V.free = function (x, y, a, x1, cx, up) { V.cy = yat57(x1 != null ? x1 : cx != null ? cx + 172 : x) - 196 - (up || 0); V.x = x; V.y = y; V.a = a; if (cx != null) V.cx = cx; else if (x1 != null) V.cx += (x1 - 172 - V.cx) * 0.12; V.put(); };
    V.cam = function () { return [V.cx, V.cy]; }; V.scr = function () { return [V.x - V.cx, V.y - V.cy]; };
    V.fog = function (x) { in28("fg", '<g id="fgg">' + fog57(0).replace(/^<g transform="[^"]*"/, "<g") + "</g>"); V.fx = x; pos40("fgg", x, yat57(x), 1.5); };
    V.clear = function (cb) { SFX.whoosh(); run37(T(650), function (u) { pos40("fgg", V.fx + 260 * u * u, yat57(V.fx) - 60 * u, 1.5 - 1.1 * u); }, function () { in28("fg", ""); cb(); }); };
    V.sel = function (x, hat, f) { in28("sr", x == null ? "" : gAt(x, yat57(x), 0.62, ost57({ hat: hat, scarf: 1, face: f }))); }; V.draw(); return V;
  }
  function open2g57(cb) {
    M57 = {}; var V = snow57(), G = GX57[0]; tbl57([], 531, 291); V.at(sat57(-60)); in28("tg", gAt(G + 104, yat57(G + 104), 0.8, thg57("cup")));
    var pcs = function () { in28("ic", [0, 1].map(function (i) { return '<g id="pc' + i + '">' + ice57("", i) + "</g>"; }).join("")); pos40("pc0", 130, 283, 1); pos40("pc1", 318, 283, 1); };
    opn57("i2", 1, [[100, function () { V.go(V.s, sat57(G - 158), T(2500), function () { V.face = "o"; V.draw(); }); }], [5000, function () { pcs(); }], [6500, function () { in28("fx", gAt(446, 108, 1, '<g class="hop57">' + arw57(0, 0).replace('class="hop57"', "") + "</g>")); }], [7800, function () { in28("fx", ""); hnd57(150, 262, function () { in28("hd", ""); SFX.whoosh(); run37(T(420), function (u) { pos40("pc0", mix47(130, 330, es39(u)), mix47(283, 225, u), mix47(1, 0.73, u)); }, function () { SFX.ice57(); in28("ic", ""); in28("gp", gAt(G, yat57(G) + 29, 0.73, ice57("", 0))); }); }); }], [9850, function () { V.face = "laugh"; V.draw(); SFX.sld57(); var k = 0; V.go(V.s, sat57(G + 230), T(1200), function () {}, function () { if (!k && V.x > G + 70) { k = 1; in28("tg", ""); SFX.pop39(); V.st = ["cup"]; V.draw(); } }); }]], cb);
  }

  /* ================= game 3: The Claw Machine. a box: any box; the box: the one we know ================= */
  var U57 = 0.8;
  function claw57() { var c = { x: 240, y: 100, o: 1 }; c.draw = function () { in28("cw", '<path d="M' + c.x + " 82 V" + (c.y - 14) + '"' + s19("#33425E", 5) + "/>" + R30(c.x - 20, 72, 40, 16, 5, "#E5483D", "#33425E", 4) + gAt(c.x, c.y, 1, clw57(c.o))); }; c.to = function (x, y, ms, cb, f) { var a = c.x, b = c.y; run37(T(ms), function (u) { c.x = mix47(a, x, es39(u)); c.y = mix47(b, y, es39(u)); c.draw(); if (f) f(c); }, cb); }; c.draw(); return c; }
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g57(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = CX357, FY = 262, L = R3.slice(0, r).map(function (q) { return q.th; }), W = 0, c;
    world(mac57() + '<g id="by" pointer-events="none"></g><g id="un"></g><g id="wv" pointer-events="none"></g><g id="cw" pointer-events="none"></g><g id="se" pointer-events="none"></g><g id="st" pointer-events="none"></g><g id="fx" pointer-events="none"></g><g id="ax" pointer-events="none"></g>'); c = claw57();
    function baby(f, up) { in28("by", gAt(540, 300, 0.92, (f === "laugh" ? '<g class="jig57">' : "<g>") + bab57({ face: f, arm: up ? "up" : "" }) + "</g>")); }
    function sent(a, b) { in28("se", (a ? sc57(a, b ? 146 : 244, 36, 26, { max: 260, plain: 1 }) : "") + (b ? sc57(b, a ? 373 : 244, 36, a ? 26 : 32, { max: a ? 182 : 300, plain: 1, pop: 1 }) : "")); }
    function wh(i) { return i === W ? it.who : ""; }
    function unit(i, wv) { in28("ui" + i, gAt(0, 0, U57, un57(it.th, S.sat ? wh(i) : "", { wave: wv }))); }
    function all() { in28("un", X.map(function (x, i) { return '<g id="un' + i + '" class="tapc"><g id="ui' + i + '"></g>' + hitAt(0, -62, 106, 148) + "</g>"; }).join("")); X.forEach(function (x, i) { pos40("un" + i, x, FY, 1); unit(i); ends37("un", i, pick); }); }
    function item() {
      it = R3[r]; W = Math.floor(Math.random() * 4); if (it.who && r === 1 && W === 3) W = 2; miss = false; S.over = false; S.sat = 0; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); tbl57(L); baby("", 0); sent(); all(); c.o = 1; c.x = 240; c.y = 100; c.draw(); X.forEach(function (x, i) { run37(T(400 + i * 90), function (u) { pos40("un" + i, x, FY - 60 * (1 - u) * (1 - u), 1); }); }); SFX.pop39(); later(it.who ? act : function () { ask(); }, T(800));
    }
    // the sentence is played: the animal comes and sits on the box, or takes the bell or the balloon
    function act() {
      sent(it.s); say("s3_" + it.id, function () { ask(1); }); var h = { cat: gAt(0, 0, 0.56 * U57, sit46("cat")), frog: gAt(0, 0, 0.92 * U57, frog20({})), duck: gAt(0, 0, 0.95 * U57, duck18({})) }[it.who], x1 = X[W], y1 = it.who === "cat" ? FY - 80 * U57 : FY; in28("wv", '<g id="an">' + h + "</g>");
      run37(T(850), function (u) { pos40("an", mix47(W > 1 ? 50 : 440, x1 + (it.who === "cat" ? 0 : -10), u), mix47(FY, y1, u) - 70 * Math.abs(Math.sin(u * 9.42)) * (1 - 0.3 * u), 1); }, function () { SFX[it.who === "cat" ? "meow" : it.who === "frog" ? "rib39" : "quack"](); S.sat = 1; in28("wv", ""); unit(W, 1); S.busy = false; });
    }
    function ask(q) { in28("fx", ""); in28("wv", ""); sent(it.s, it.t); S.busy = false; sayAll([q ? "" : it.s ? "s3_" + it.id : "", "q3_" + it.id]); }
    function hold(i) { return function (c) { pos40("un" + i, c.x, c.y + 26 + uh57(it.th, wh(i)) * U57, 1); }; }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); sent(it.s, it.t); var ok = !it.who || i === W, h = uh57(it.th, wh(i)) * U57, top = $("un" + i); top.parentNode.appendChild(top); SFX.click(); if (it.who) unit(W, 0);
      if (ok) { S.over = true; mark(!miss, rcq55(it, "cm-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      SFX.eng40(); c.to(X[i], 96, 450 + Math.abs(X[i] - c.x), function () { c.to(X[i], FY - h - 26, 500, function () { c.o = 0; c.draw(); SFX.clo55(); later(function () { ok ? good3(i) : wrong(i); }, T(200)); }); });
    }
    function good3(i) {
      var h = uh57(it.th, wh(i)) * U57, end = both47(function () { in28("un" + i, ""); in28("wv", it.who ? '<g id="an">' + gAt(0, 0, U57, { cat: gAt(0, 0, 0.56, sit46("cat")), frog: frog20({ arm: "up" }), duck: duck18({}) }[it.who]) + "</g>" : ""); pos40("an", 470, 300, 1); arr57(it.th, 540, 230, L, function () { L.push(it.th); r++; if (r >= R3.length) return last(); item(); }, 2.2); });
      SFX.chime(); unit(i, 1); say("a3_" + it.id, end); c.to(X[i], 92, 450, function () { c.to(540, 92, 500 + (540 - X[i]) * 1.6, function () { baby("laugh", 1); c.to(540, Math.max(92, 172 - h), 300, function () { c.o = 1; c.draw(); SFX.pop39(); sparkle(540, 200, true); end(); }, hold(i)); }, hold(i)); }, hold(i));
    }
    function wrong(i) {
      var x = X[i]; c.to(x, 92, 450, function () {
        if (it.th === "box") { SFX.pip57(); later(SFX.pip57, T(450)); in28("un" + i, ""); in28("ui" + i, ""); var B = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (k) { return [x - 26 + (k % 5) * 13, (k * 37 % 90) - 45, k / 14 * 0.5]; }); in28("un" + i, gAt(0, 0, U57, R30(-38, -62, 76, 62, 5, "#59B7F0", "#17507A", 5) + '<path d="M-38 -2 L-62 26 M38 -2 L62 26"' + s19("#17507A", 14) + '/><path d="M-38 -2 L-62 26 M38 -2 L62 26"' + s19("#8FD3F7", 7) + "/>")); in28("fx", B.map(function (b, k) { return '<g id="pb' + k + '">' + png57(k) + "</g>"; }).join("")); return run37(T(1500), function (u) { B.forEach(function (b, k) { var v = Math.max(0, Math.min(1, (u - b[2]) * 2)), y = v < 0.5 ? mix47(196, 253, v * v * 4) : 253 - 60 * Math.sin((v - 0.5) * 6.28) * (k % 2 ? 1 : 0.6); pos40("pb" + k, Math.max(32, Math.min(456, b[0] + b[1] * v * 1.6)), y, u < b[2] ? 0.01 : 1); }); }, function () { tell(i); }); }
        if (it.th === "bell") { SFX.bel57(0.5); later(function () { SFX.bel57(0.5); }, T(350)); in28("wv", '<svg x="20" y="66" width="448" height="196" viewBox="20 66 448 196"><g id="br">' + ber57() + "</g></svg>"); return run37(T(1000), function (u) { pos40("br", x, FY + 90 * (1 - es39(u)), 0.68); pos40("un" + i, c.x + 5 * Math.sin(u * 30), c.y + 26 + 78 * U57, 1, 8 * Math.sin(u * 30)); }, function () { SFX.yawn34(); tell(i); }); }
        SFX.pff57(); c.o = 1; c.draw(); run37(T(1700), function (u) { var a = u * 15, k = 1 - 0.75 * u; pos40("un" + i, 244 + (170 * (1 - 0.4 * u)) * Math.sin(a + 0.7) * (0.3 + u), 178 + 58 * Math.cos(a * 1.4), k, a * 57); }, function () { in28("ui" + i, ""); tell(i); });
      }, hold(i));
    }
    function tell(i) { baby("o", 0); say(wrong33("e3_" + it.id), function () { SFX.whoosh(); in28("fx", ""); in28("wv", ""); baby("", 0); c.o = 1; c.x = X[i]; c.y = 96; c.draw(); all(); unit(W, 1); ask(); }); }
    function last() { r = 3; ["un", "se", "st", "fx", "wv", "by"].forEach(function (k) { in28(k, ""); }); in28("fx", R30(24, 70, 440, 190, 6, "#DDF2FF") + [["box", 84], ["box", 188], ["bell", 292], ["balloon", 396]].map(function (q, i) { return gAt(q[1], 256, 1.1, '<g class="hpy57' + (i % 2 ? " b" : "") + '">' + un57(q[0]) + "</g>"); }).join("") + gAt(540, 300, 0.92, '<g class="jig57">' + bab57({ arm: "up", face: "laugh" }) + "</g>")); in28("cw", ""); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(500)); }); }
    pn31("<b>Listen! Tap the thing!</b>", "听一听，抓哪一个？点一点，爪子就去抓！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); sayAll([it.s ? "s3_" + it.id : "", "q3_" + it.id]); });
    window.__c = function () { var g = it.who ? "good" : "good"; return { can: can28(my, S), X: X, Y: X.map(function () { return FY - 40; }), O: X.map(function (x, i) { return !it.who || i === W ? g : "no" + i; }), w: g, r: r, over: S.over, id: it.id, n: (it.s ? "s3_" : "q3_") + it.id }; };
    item();
  }
  function open3g57(cb) {
    world(mac57() + '<g id="by"></g><g id="un"></g><g id="cw"></g><g id="st"></g><g id="fx" pointer-events="none"></g><g id="ax"></g><g id="hd" pointer-events="none"></g>'); tbl57([]); var c = claw57(), T3 = ["pear", "cup", "ball", "hat"];
    in28("un", T3.map(function (w, i) { return '<g id="un' + i + '">' + gAt(0, 0, U57, '<g class="hop57">' + thg57(w) + "</g>") + "</g>"; }).join("")); T3.forEach(function (w, i) { pos40("un" + i, CX357[i], 262, 1); }); in28("by", gAt(540, 300, 0.92, '<g class="hpy57">' + bab57({ arm: "up", face: "laugh" }) + "</g>")); var hold = function (c) { pos40("un1", c.x, c.y + 26 + 50, 1); };
    opn57("i3", 2, [[3300, function () { in28("un", in28.x = $("un").innerHTML.replace(/class="hop57"/g, "")); }], [4000, function () { hnd57(200, 256, function () { in28("hd", ""); }); }], [5400, function () { SFX.eng40(); c.to(188, 96, 500, function () { c.to(188, 262 - 76, 500, function () { c.o = 0; c.draw(); SFX.clo55(); c.to(188, 92, 500, function () { c.to(540, 92, 900, function () { c.to(540, 104, 300, function () { c.o = 1; c.draw(); in28("un1", ""); arr57("cup", 540, 230, []); }, hold); }, hold); }, hold); }); }); }]], cb);
  }

  /* ================= game 4: Theatre Time. The poster shows the next scene; the word calls the actors ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g57(function () { playG4(0, done, 0, 1); }); if (r === 0) M57 = Object.assign({}, { hat: M57.hat, snow: M57.snow });
    var my = run, S = { busy: true }, it, O, miss = false, X = [320, 474], Y = 118, FY = 274, AX = 372, RW = { ant1: "ant2", ant2: "cake", dog1: "dog", dog2: "flw" }, L = R4.slice(0, r).map(function (q) { return RW[q.id]; });
    world(thr57() + '<g id="bd" pointer-events="none"></g><g id="ac" pointer-events="none"></g><g id="nw" pointer-events="none"></g><g id="po" pointer-events="none"></g><g id="pl"></g><g id="se" pointer-events="none"></g><g id="st" pointer-events="none"></g><g id="fx" pointer-events="none"></g><g id="ax" pointer-events="none"></g>');
    function act(id, h) { return '<g id="' + id + '">' + h + "</g>"; }
    function brown() { in28("bd", gAt(232, 316, 0.9, slp57()) + '<g class="hop57">' + txt57("z", 292, 262, 26, "#BFE6FF") + txt57("z", 310, 244, 20, "#BFE6FF") + "</g>"); }
    function rant(run2) { in28("ac", act("aa", ant57({ hat: "red", run: run2 }))); }
    function sent(on) { in28("se", sc57(it.t, 398, 48, 34, { max: 370, hide: !on, pop: on })); }
    function stand() { in28("nw", ""); if (it.id === "ant1" || it.id === "dog1") in28("ac", ""); else if (it.id === "ant2") { rant(); flp55("aa", AX, FY, 1, 1); } else { in28("ac", act("aa", dog57("white"))); flp55("aa", AX, FY, 1, 1); } brown(); }
    function plates() { in28("pl", O.map(function (w, i) { return '<g id="pt' + i + '" class="tapc">' + plt57(w, { plain: 1, fs: 48, w: 132, h: 78 }) + hitAt(0, 0, 144, 88) + "</g>"; }).join("")); O.forEach(function (w, i) { pos40("pt" + i, X[i], Y, 1); ends37("pt", i, pick); }); }
    function ask() { in28("fx", ""); stand(); sent(0); plates(); S.busy = false; say("q4_" + it.id); }
    function item() { it = R4[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); tbl57(L, 84, 286); in28("po", gAt(98, 106, 1, '<g class="pop28">' + pos57(it.id) + "</g>")); SFX.pag38(); ask(); }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.ans; SFX.bel57(0.3); if (ok) { S.over = true; mark(!miss, rcq55(it, "th-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      var e = $("pt" + (1 - i)); if (e) e.innerHTML = ""; run37(T(300), function (u) { pos40("pt" + i, X[i], Y - 10 * u, 1 + 0.12 * Math.sin(u * 3.14)); }, function () { if (ok) { in28("pl", ""); sent(1); SFX.chime(); return good4(); } SFX.fall47(); run37(T(350), function (u) { pos40("pt" + i, X[i], mix47(Y, 380, u * u), 1, 80 * u); }, function () { in28("pl", ""); bad4(); }); });
    }
    function walk(id, x0, x1, ms, cb, f) { run37(T(ms), function (u) { flp55(id, mix47(x0, x1, u), FY, 1, f == null ? x1 < x0 : f); }, cb); }
    function good4() {
      var end = both47(function () { var p = { ant1: [AX, FY], ant2: [470, FY - 20], dog1: [AX, FY], dog2: [AX, 200] }[it.id]; if (it.id === "ant2") in28("ac", act("aa", pul57({ no: 1 }))), flp55("aa", 334, FY, 1, 1); arr57(RW[it.id], p[0], p[1], L, function () { L.push(RW[it.id]); r++; if (r >= R4.length) return last(); if (it.id === "ant2") { in28("ac", act("aa", pul57({ run: 1, no: 1 }))); return walk("aa", 334, 760, 900, item, true); } item(); }, 2.8); }); say("a4_" + it.id, end);
      if (it.id === "ant1") { rant(1); return walk("aa", 660, AX, 1300, function () { rant(); flp55("aa", AX, FY, 1, 1); SFX.clap(); later(end, T(500)); }); }
      if (it.id === "ant2") { in28("nw", act("ct", crt57())); return run37(T(700), function (u) { flp55("ct", mix47(720, AX + 132, u), FY, 1, 1); }, function () { in28("nw", ""); in28("ac", act("aa", pul57({ run: 1 }))); walk("aa", AX, 334, 900, function () { in28("ac", act("aa", pul57())); flp55("aa", 334, FY, 1, 1); SFX.clap(); later(end, T(500)); }); }); }
      if (it.id === "dog1") { in28("ac", act("aa", dog57("white", { run: 1 }))); SFX.wof45(); return walk("aa", 670, AX, 900, function () { in28("ac", act("aa", '<g class="jig57">' + dog57("white", { run: 1 }) + "</g>") + nte57(300, 176, "#FF7AB0") + nte57(452, 168, "#FFD23F")); flp55("aa", AX, FY, 1, 1); SFX.tune ? SFX.tune() : SFX.chime(); later(end, T(1700)); }); }
      SFX.wof45(); in28("ac", act("aa", dog57("white", { run: 1 }))); run37(T(1500), function (u) { flp55("aa", AX, FY - 74 * Math.abs(Math.sin(u * 9.42)), 1, 1); }, function () { SFX.clap(); in28("nw", gAt(AX - 30, 214, 1, flw57())); later(end, T(300)); });
    }
    function tell() { say(wrong33("e4_" + it.id), function () { SFX.whoosh(); ask(); }); }
    function bump(x) { return [[-16, -98], [6, -112], [28, -98]].map(function (q) { return star31(x + q[0], FY + q[1], 9, "#FFD23F", "#8A5A00"); }).join(""); }
    function bad4() {
      if (it.id === "ant1") { M57.king = 1; in28("nw", act("kk", per48("king", { arm: "up" })) + gAt(AX - 6, FY + 6, 0.8, '<path d="M-26 -4 Q0 14 26 -8 Q20 14 0 14 Q-20 12 -26 -4Z" fill="#FFD23F"' + s19("#8A5A08", 4) + "/>")); SFX.fanfare(); return walk("kk", 650, AX + 6, 1100, function () { SFX.fall47(); run37(T(500), function (u) { pos40("kk", AX - 30 * u, FY - 46 * Math.sin(u * 3.14), 1, 88 * u); }, function () { SFX.bang40(); in28("fx", bump(AX + 60)); later(tell, T(500)); }); }, false); }
      if (it.id === "ant2") { M57.ant = 1; in28("nw", act("n2", pul57({ run: 1 }).replace(ant57({ hat: "red", run: 1 }), ant57({ hat: "blue", run: 1 })))); return walk("n2", 640, AX + 104, 1000, function () { SFX.bang40(); in28("nw", act("n2", pul57({ no: 1 }).replace(ant57({ hat: "red" }), ant57({ hat: "blue", face: "o" }))) + act("ck", cak57())); flp55("n2", AX + 104, FY, 1, 1); run37(T(900), function (u) { flp55("aa", AX - 20 * Math.sin(u * 3.14), FY, 1, 1); pos40("ck", mix47(AX + 236, AX - 30, u), mix47(FY - 22, FY - 62, u) - 90 * Math.sin(u * 3.14), 0.74, -360 * u); }, function () { SFX.splat(); in28("nw", act("n2", pul57({ no: 1 }).replace(ant57({ hat: "red" }), ant57({ hat: "blue", face: "o" })))); flp55("n2", AX + 104, FY, 1, 1); in28("fx", crm57(AX - 52, FY - 44) + crm57(AX - 32, FY - 92) + crm57(AX + 52, FY - 44) + crm57(AX - 14, FY - 60) + bump(AX + 30)); later(tell, T(500)); }); }); }
      if (it.id === "dog1") { M57.brown = 1; in28("bd", act("bb", brw57({ run: 1 }))); SFX.wof45(); return run37(T(700), function (u) { flp55("bb", mix47(236, AX, u), mix47(316, FY, u) - 40 * Math.sin(u * 3.14), 1, 0); }, function () { in28("bd", act("bb", '<g class="jig57">' + brw57({ run: 1 }) + "</g>") + nte57(300, 176, "#FF7AB0") + nte57(452, 168, "#FFD23F")); flp55("bb", AX, FY, 1, 0); SFX.tune ? SFX.tune() : SFX.chime(); later(tell, T(1500)); }); }
      M57.black = 1; in28("nw", act("n2", dog57("black", { run: 1 }))); SFX.wof45(); walk("n2", 670, AX + 120, 800, function () { SFX.bang40(); run37(T(500), function (u) { flp55("n2", AX + 120, FY - 60 * Math.sin(u * 3.14), 1, 1, 20 * Math.sin(u * 6)); flp55("aa", AX - 40 * u, FY - 24 * Math.sin(u * 3.14), 1, 1); }, function () { in28("nw", act("n2", dog57("black"))); flp55("n2", AX + 120, FY, 1, 1); in28("fx", bump(AX + 40) + bump(AX - 90)); later(tell, T(500)); }); });
    }
    // everybody who was on the stage takes a bow, the ones who came by mistake too, with cream on the nose
    function last() {
      r = 3; ["se", "pl", "po", "st", "bd", "ac", "nw", "fx"].forEach(function (k) { in28(k, ""); }); var A = [[ant57({ hat: "red" }), 130]]; if (M57.ant) A.push([ant57({ hat: "blue" }) + crm57(54, -40), 130]); if (M57.king) A.push([per48("king", {}) + crm57(0, -66), 124]); A.push([dog57("white"), 130]); A.push([brw57() + (M57.brown ? crm57(56, -62) : ""), 130]); if (M57.black) A.push([dog57("black") + crm57(56, -62), 130]);
      var t = A.reduce(function (s, a) { return s + a[1]; }, 0), k = Math.min(1.25, 560 / t), x = 300 - t * k / 2; in28("ac", A.map(function (a, i) { var m = x + a[1] * k / 2; x += a[1] * k; return gAt(m, i % 2 ? 306 : 288, k, '<g class="bow57' + (i % 2 ? " b" : "") + '">' + a[0] + "</g>"); }).join("")); SFX.fanfare(); SFX.cheer(); confetti(50); say("fin4", function () { later(function () { fly57(3, function () { end57(done); }); }, T(1200)); });
    }
    pn31("<b>Look at the poster! Tap the word!</b>", "看一看海报，下一幕是什么？哪个词合适？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: [Y, Y], O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q4_" + it.id }; };
    item();
  }
  function open4g57(cb) {
    world(thr57() + '<g id="cu"><path d="M0 24 H560 V330 H0Z" fill="#E0463C"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<path d="M' + (40 + i * 80) + ' 24 V330"' + s19("#7A1210", 5) + "/>"; }).join("") + '</g><g id="ac"></g><g id="po"></g><g id="pl"></g><g id="hd" pointer-events="none"></g>');
    opn57("i4", 3, [[300, function () { SFX.clap(); run37(T(1500), function (u) { pos40("cu", -640 * es39(u), 0, 1); }); }], [2000, function () { SFX.pag38(); in28("po", gAt(98, 106, 1, '<g class="pop28">' + pos57("ant1").replace(/<svg x="-78"[\s\S]*<\/svg>/, '<svg x="-78" y="-58" width="156" height="116" viewBox="-78 -58 156 116">' + R30(-78, -58, 156, 116, 0, "#FFF6E0") + gAt(0, 44, 1.1, gAt(0, 0, 1, '<g transform="scale(-1 1)">' + duck18({}) + "</g>")) + "</svg>") + "</g>")); }], [5000, function () { in28("pl", [0, 1].map(function (i) { return gAt([320, 474][i], 118, 1, plt57("", { plain: 1, w: 132, h: 78 }) + '<path d="M-34 0 H34"' + s19("#5B6B86", 9) + "/>"); }).join("")); hnd57(334, 128, function () { in28("hd", ""); }); }], [8250, function () { SFX.bel57(0.3); in28("pl", ""); in28("ac", '<g id="aa">' + duck18({}) + "</g>"); SFX.quack(); run37(T(1400), function (u) { flp55("aa", mix47(660, 380, u), 274 - 12 * Math.abs(Math.sin(u * 22)), 1.2, 1); }, function () { SFX.clap(); }); }]], cb);
  }
