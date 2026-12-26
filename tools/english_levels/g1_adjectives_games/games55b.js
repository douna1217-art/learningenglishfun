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
  // the words on a card; the adjective is purple only when on. o: hide (a yellow box), end, max
  function crd55(t, adj, x, y, fs, on, o) { o = o || {}; var W = function (f) { return wd20(t + "!", f) + (o.hide ? f * 1.4 : 0) + f * 1.3; }; while (W(fs) > (o.max || 440)) fs *= 0.98; return gAt(x, y, 1, (on ? '<g class="pop28">' : "<g>") + phr54(t, on || o.hide ? adj.concat(adj.map(function (w) { return w[0].toUpperCase() + w.slice(1); })) : [], { fs: fs, end: o.end == null ? "!" : o.end, hide: o.hide }) + "</g>"); }
  // the corner stage; a pet jumps from (x, y) onto its place
  var CX55 = 528, CY55 = 42;
  function cor55(L, x, y) { CX55 = x || 528; CY55 = y || 42; in28("st", gAt(CX55, CY55, 1, stg55(L.map(mn55)))); }
  function arr55(id, x, y, L, cb) { SFX.whoosh(); var n = L.length; in28("fx", '<g id="ar">' + mn55(id) + "</g>"); run37(T(750), function (u) { var e = es39(u); pos40("ar", mix47(x, CX55 - 47 + n * 31.4, e), mix47(y, CY55 + 25, e) - 60 * Math.sin(u * 3.14), mix47(2.6, 1, e)); }, function () { in28("fx", ""); SFX.ding(); cor55(L.concat([id]), CX55, CY55); confetti(10); if (cb) cb(); }); }

  /* ================= game 1: The Pet Bus. Pets walk past; the one the voice calls hops into the bus ================= */
  function playG1(r, done, first) {
    run++; var my = run, S = { busy: true }, it, W, miss = false, BX = 306, BY = 214, GY = 318, X = [], lp = null, off = 0, dir = 1, half = 0, SE = R1.slice(0, r).map(function (q) { return q.W[0]; });
    world('<g id="bg">' + str55() + '</g><g id="ma"></g><g id="bs"></g><g id="wk"></g><g id="se" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    function man(f) { in28("ma", gAt(66, BY + 6, 0.92, art54({ face: f, arm: f ? "up" : "", noc: 1 }))); }
    function bus(o, x) { o = Object.assign({ seats: SE, ramp: 1 }, o || {}); in28("bs", '<g id="bu">' + pbs55(o) + "</g>"); pos40("bu", x == null ? BX : x, BY, 1); }
    function sent(on) { in28("se", crd55(it.t, it.adj, 232, 34, 38, on, { max: 440 })); }
    // the walkers side by side, together to the edge and back again
    function off55(ms) { var o0 = off; run37(T(ms), function (u) { off = o0 + 720 * u * u; dir = 1; put(); }); }
    function row(go) { var w = W.map(pw55), g = 30, t = w.reduce(function (a, b) { return a + b + g; }, -g), x = -t / 2; half = t / 2; S.at = w.map(function (q) { var m = x + q / 2; x += q + g; return m; }); in28("wk", W.map(function (q, i) { return '<g id="wk' + i + '" class="tapc">' + pet55(q, { go: go }) + hitAt(0, -Math.max(ph55(q), 76) / 2 + 4, Math.max(w[i], 92), Math.max(ph55(q) + 14, 88)) + "</g>"; }).join("")); W.forEach(function (q, i) { ends37("wk", i, pick); }); put(); }
    function put() { X = S.at.map(function (a) { return 300 + off + a; }); X.forEach(function (x, i) { if (S.gone !== i) flp55("wk" + i, x, GY, 1, dir < 0); }); }
    function walk() { if (lp) lp.on = 0; var l = 0, m = 290 - half; lp = lop55(function (g) { off += dir * (g - l) * 0.05; l = g; if (off > m) { off = m; dir = -1; } if (off < -m) { off = -m; dir = 1; } put(); }); }
    function ask(q) { in28("fx", ""); man(); S.gone = null; sent(); row(1); walk(); S.busy = false; sayAll((q || []).concat(["q1_" + it.id])); }
    function item() { it = R1[r]; W = shuffle(it.W.slice()); miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); man(); bus(); sent(); dir = 1; S.gone = null; row(1); var q = first && !S.told ? ["i1"] : [], a = -300 - half; S.told = 1; run37(T(1100), function (u) { off = mix47(a, 0, u); put(); }, function () { ask(q); }); }
    function again55() { dir = 1; S.gone = null; row(1); var a = -300 - half; run37(T(800), function (u) { off = mix47(a, 0, u); put(); }, function () { ask(); }); }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); if (lp) lp.on = 0; var q = W[i], ok = q[0] === it.ans, x0 = X[i], s = q[1] === "snake" ? 0.62 : 0.72; S.gone = i; SFX.pop39();
      if (ok) { S.over = true; mark(!miss, rcq55(it, "pb-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      if (ok) off55(1200);
      var top = $("wk" + i); if (top) top.parentNode.appendChild(top);
      run37(T(700), function (u) { flp55("wk" + i, mix47(x0, BX - 84, u), mix47(GY, BY + 6, u), mix47(1, 0.86, u), x0 > BX - 84); }, function () {
        run37(T(520), function (u) { flp55("wk" + i, mix47(BX - 84, BX - 2, u), mix47(BY + 6, BY - 22, u) - 20 * Math.abs(Math.sin(u * 9.4)), mix47(0.86, s * 0.6, u)); }, function () { var e = $("wk" + i); if (e) e.innerHTML = ""; if (ok) return good1(q); if (q[3] > 1 || q[1] === "snake" && q[3]) tip(q, i); else drive(q); }); });
    }
    function good1(q) {
      SE.push(q); bus({ ramp: 0 }); SFX.chime(); sent(1); sparkle(BX + 46 + (SE.length - 1) * 45, BY - 88, true); var end = both47(function () { r++; if (r >= R1.length) return last(); in28("wk", ""); item(); }); say("q1_" + it.id, end);
      run37(T(900), function (u) { pos40("bu", BX, BY - 9 * Math.abs(Math.sin(u * 12.5)), 1); }, function () { SFX.hrn55(); later(end, T(500)); });
    }
    // too big: the bus tips over backwards and everybody slides out
    function tip(q) {
      var A = [q].concat(SE); SFX.fall47(); man("o"); off55(900); run37(T(520), function (u) { var a = 27 * u * u, k = a / 57.3, x = 46, y = 0; pos40("bu", BX + x - (x * Math.cos(k) + y * Math.sin(k)), BY + x * Math.sin(k), 1, -a); }, function () {
        SFX.bang40(); bus({ seats: [] }); pos40("bu", BX + 46 - 46 * Math.cos(0.47), BY + 46 * Math.sin(0.47), 1, -27); in28("fx", A.map(function (p, j) { return '<g id="sl' + j + '">' + pet55(p, { face: "o" }) + "</g>"; }).join(""));
        run37(T(800), function (u) { A.forEach(function (p, j) { var v = Math.min(1, u * 1.25 - j * 0.06); if (v < 0) v = 0; flp55("sl" + j, mix47(BX - 20, j ? 226 + j * 106 : 126, es39(v)), mix47(BY - 10, GY, es39(v)) - 34 * Math.sin(v * 3.14), 1, 0, v < 1 ? -300 * v : 0); }); }, function () { SFX.boing(); later(tell, T(500)); }); });
    }
    // the wrong pet sits down at the wheel and drives off alone
    function drive(q) { bus({ ramp: 0, drv: hd55(q) + whl55() }); SFX.hrn55(); later(function () { man("o"); SFX.eng40(); run37(T(1300), function (u) { pos40("bu", BX + 420 * u * u, BY - 3 * Math.abs(Math.sin(u * 30)), 1); }, function () { SFX.hrn55(); in28("bs", ""); tell(1); }); }, T(500)); S.q = q; }
    function tell(back) { var k = W[S.gone][0]; say(wrong33("e1_" + it.id + "_" + k), function () { in28("fx", ""); if (!back) { SFX.plop34(); bus(); return again55(); } bus({ ramp: 0, drv: hd55(W[S.gone]) + whl55() }, -300); run37(T(700), function (u) { pos40("bu", mix47(-300, BX, es39(u)), BY, 1); }, function () { bus(); ask(); }); }); }
    function last() { r = 3; ["se", "ma", "bs", "wk"].forEach(function (k) { in28(k, ""); }); in28("bg", shw54()); in28("fx", SE.map(function (q, i) { return gAt([92, 196, 296, 456][i], 306 - (i % 2) * 6, 1, '<g class="hpy55' + (i % 2 ? " b" : "") + '">' + pet55(q[1] === "snake" ? q : [q[0], q[1], q[2], q[3] * 1.1]) + "</g>"); }).join("")); SFX.fanfare(); confetti(40); say("fin1", function () { later(done, T(500)); }); }
    pn31("<b>Listen! Which pet goes on the bus?</b>", "听一听，叫到哪只宠物？点一点，让它跳上车！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: X.map(function (x, i) { return GY - Math.min(40, ph55(W[i]) / 2); }), O: W.map(function (q) { return q[0]; }), w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item();
  }

  /* ================= game 2: Magic Sponges. Rub the pet: under the sponge it becomes exactly this word ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, miss = false, PX = 400, X = [110, 300, 490], SY = 294, L = R2.slice(0, r).map(function (q) { return q.id; }), dr = null, C = [], SC = { par: 1.1, dog: 1.5, pig: 1.1, shp: 1.34 }, FY = { par: 178, dog: 240, pig: 240, shp: 240 };
    world('<g id="bg">' + wal55() + '</g><g id="ph" pointer-events="none"></g><g id="p0" pointer-events="none"></g><g id="p1" pointer-events="none"></g><g id="bk" pointer-events="none"></g><g id="ac" pointer-events="none"></g><g id="st" pointer-events="none"></g><g id="sp"></g><g id="se" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    function pet(w, c, inn) { var y = FY[it.id]; return (it.id === "par" ? '<path d="M' + PX + " " + (y + 6) + ' V238"' + s19("#5A3410", 12) + '/><path d="M' + (PX - 34) + " 238 H" + (PX + 34) + '"' + s19("#5A3410", 12) + "/>" : "") + gAt(PX, y, SC[it.id], '<g class="' + (c || "") + '">' + wsh55(it.id, w) + (inn || "") + "</g>"); }
    function std() { return '<path d="M' + PX + " " + (FY.par + 6) + ' V238"' + s19("#5A3410", 12) + '/><path d="M' + (PX - 34) + " 238 H" + (PX + 34) + '"' + s19("#5A3410", 12) + "/>"; }
    function buck(cr) { in28("bk", it.id === "pig" ? gAt(0, 240, 1, bck55(PX + 118, 1.43, cr)) : ""); }
    function photo(x) { in28("ph", gAt(126, 162, 1, pht55(it.id, x))); }
    function sent(on) { in28("se", crd55("I want a " + it.ans + " " + it.n, [it.ans], 226, 34, 36, on, { hide: on ? 0 : 1, max: 440 })); }
    function spg(i, x, y, s) { flp55("sg" + i, x, y, s || 1.06, 0); }
    function sponges() { in28("sp", O.map(function (w, i) { return '<g id="sg' + i + '" class="drag6 tapc">' + spg54(w, { w: 140 }) + hitAt(0, 0, 152, 76) + "</g>"; }).join("")); O.forEach(function (w, i) { spg(i, X[i], SY); hook(i); }); }
    function xy(e) { var b = $("sv").getBoundingClientRect(); return [(e.clientX - b.left) * 600 / b.width, (e.clientY - b.top) * 330 / b.height]; }
    // the finger rubs; let go early and the sponge goes on by itself; a tap: it does everything by itself
    function hook(i) {
      var g = $("sg" + i); g.addEventListener("pointerdown", function (e) { if (!can28(my, S) || dr) return; e.preventDefault(); dr = { i: i, p: xy(e), m: 0 }; g.parentNode.appendChild(g); try { g.setPointerCapture(e.pointerId); } catch (z) {} });
      g.addEventListener("pointermove", function (e) { if (!dr || dr.i !== i || S.busy || paused) return; var p = xy(e); if (Math.abs(p[0] - dr.p[0]) + Math.abs(p[1] - dr.p[1]) > 9) dr.m = 1; if (!dr.m) return; dr.at = [X[i] + p[0] - dr.p[0], SY + p[1] - dr.p[1]]; spg(i, dr.at[0], dr.at[1], 1.12); if (Math.abs(dr.at[0] - PX) < 120 && dr.at[1] > 50 && dr.at[1] < 256) { if (!dr.d) { dr.d = 1; hush(); note(""); neu(i); } dab(dr.at[0], dr.at[1]); if (C.k > 0.62) { var a = dr.at; dr = null; rub(i, a, 1); } } });
      g.addEventListener("pointerup", function () { var d = dr; if (!d || d.i !== i) return; dr = null; if (S.busy || paused) return spg(i, X[i], SY); if (!d.m) return rub(i); if (d.d) return rub(i, d.at); spg(i, X[i], SY); });
      g.addEventListener("pointercancel", function () { var d = dr; if (!d) return; dr = null; if (d.d && !S.busy) return rub(i, d.at); spg(i, X[i], SY); });
    }
    function neu(i) { C = []; C.k = 0; C.g = {}; in28("p1", '<clipPath id="rvc"></clipPath><g clip-path="url(#rvc)">' + wal55() + pet(O[i]) + "</g>"); }
    function dab(x, y) { var z = C[C.length - 1], c = $("rvc"), a, b, n = 0; if (!c || z && Math.abs(z[0] - x) + Math.abs(z[1] - y) < 12) return; C.push([x, y]); if (C.length % 3 === 1) SFX.rub55(); c.insertAdjacentHTML("beforeend", '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="46"/>'); for (a = 0; a < 7; a++) for (b = 0; b < 7; b++) { var px = PX - 90 + a * 30, py = 70 + b * 28; if ((px - x) * (px - x) + (py - y) * (py - y) < 2100) C.g[a + "." + b] = 1; } for (a in C.g) n++; C.k = n / 49; }
    function rub(i, at, quick) {
      if (S.busy) return; S.busy = true; hush(); note(""); if (!at) neu(i); var w = O[i], ok = w === it.ans, a = at || [X[i], SY]; S.p = w; if (ok) { S.over = true; mark(!miss, rcq55(it, "ms-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      function zig() { run37(T(quick ? 350 : 1500), function (u) { var x = PX + 84 * Math.sin(u * 20), y = 84 + 150 * u; spg(i, x, y, 1.12); dab(x, y); }, function () { in28("p0", pet(w, w === "wet" ? "" : "")); in28("p1", ""); if (it.id === "pig" && w === "big") in28("p0", pet("0")); SFX.bub48(); var s = [PX, 234]; run37(T(320), function (u) { spg(i, mix47(s[0], X[i], u), mix47(s[1], SY, u), 1.06); }, function () { ok ? good2() : wrong(w); }); }); }
      if (at) return zig(); run37(T(320), function (u) { spg(i, mix47(a[0], PX, u), mix47(a[1], 84, u), 1.12); }, zig);
    }
    function ask(q) { ["ac", "p1", "fx"].forEach(function (k) { in28(k, ""); }); dr = null; photo(); buck(); in28("p0", pet("0")); sent(); sponges(); S.busy = false; sayAll((q || []).concat(["q2_" + it.id])); }
    function item() { it = R2[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); cor55(L); var q = first && !S.told ? ["i2"] : []; S.told = 1; ask(q); }
    function good2() {
      SFX.chime(); sent(1); var end = both47(function () { in28("p0", it.id === "par" ? std() : ""); in28("ac", ""); arr55(it.id, PX, FY[it.id], L, function () { L.push(it.id); r++; if (r >= R2.length) return last(); item(); }); }); say("a2_" + it.id, end); sparkle(PX, 150, true);
      if (it.id === "par") { in28("p0", pet("red", "jig55")); SFX.squ51(); return later(end, T(1500)); }
      if (it.id === "dog") { in28("p0", pet("happy", "jig55")); SFX.wof45(); return later(end, T(1500)); }
      if (it.id === "pig") { in28("p0", ""); in28("ac", '<g id="pg">' + gAt(0, 0, 1.1, wsh55("pig", "small")) + "</g>"); return run37(T(800), function (u) { pos40("pg", mix47(PX, PX + 118, u), 240 - 48 * u - 110 * Math.sin(u * 3.14), 1); }, function () { SFX.plop34(); later(end, T(900)); }); }
      bird(function () { SFX.pop39(); in28("ac", ""); in28("p0", pet("soft", "", snk55())); later(end, T(1000)); }, 170);
    }
    function bird(cb, y1) { in28("ac", '<g id="bd">' + brd54(1) + "</g>"); SFX.flt54(); run37(T(900), function (u) { flp55("bd", mix47(640, PX - 14, u), mix47(60, y1, es39(u)), 0.86, 1); }, cb); }
    function tell(ms) { later(function () { say(wrong33("e2_" + it.id + "_" + S.p), function () { SFX.whoosh(); ask(); }); }, T(ms || 700)); }
    function wrong(w) {
      if (it.id === "par") { SFX.squ51(); in28("p0", std() + '<g id="fl"><path d="M-57 4 H57"' + s19("#5A3410", 13) + "/>" + gAt(0, 0, 1.1, wsh55("par", w)) + "</g>"); return run37(T(1100), function (u) { pos40("fl", PX, FY.par, 1, 540 * es39(u)); }, function () { SFX.boing(); in28("ac", [[-50, 40, "blue"], [44, 60, "green"], [-20, 90, "blue"]].map(function (q) { return gAt(PX + q[0], 130 + q[1], 1, '<path d="M0 0 q14 -10 24 4 q-12 10 -24 -4Z" fill="' + COL54[w][0] + '"' + s19(COL54[w][1], 3) + "/>"); }).join("")); tell(); }); }
      if (it.id === "dog" && w === "sad") { in28("p0", pet("sad", "hwl55")); in28("ac", gAt(PX - 118, 244, 0.86, '<g class="hwl55">' + sit46("dog", { face: "o" }) + "</g>") + gAt(PX + 126, 244, 0.86, '<g class="hwl55">' + sit46("cat", { face: "o" }) + "</g>") + nte50(PX - 60, 120, "#17507A", 0) + nte50(PX + 70, 110, "#17507A", 0.3)); SFX.hwl55(); return tell(1500); }
      if (it.id === "dog") { in28("ac", '<g id="fg">' + frog20({ arm: "up" }) + "</g>"); if (SFX.rib39) SFX.rib39(); return run37(T(1200), function (u) { pos40("fg", mix47(640, PX + 82, u), 244 - 40 * Math.abs(Math.sin(u * 9.42)), 0.9); }, function () { SFX.kiss ? SFX.kiss() : SFX.pop39(); in28("fx", [[PX + 40, 96], [PX + 78, 122], [PX + 8, 80]].map(function (q) { return gAt(q[0], q[1], 1.3, '<path d="M0 8 Q-16 -4 -9 -12 Q-2 -16 0 -7 Q2 -16 9 -12 Q16 -4 0 8Z" fill="#FF6F9C"' + s19("#8E1F5B", 3) + "/>"); }).join("")); tell(); }); }
      if (it.id === "pig" && w === "big") { SFX.sqz33(); in28("p0", '<g id="bp">' + pig37() + "</g>"); return run37(T(700), function (u) { pos40("bp", PX, 240, mix47(1.1, 1.72, u)); }, function () { run37(T(700), function (u) { pos40("bp", mix47(PX, PX + 104, u), 240 - 12 * u - 60 * Math.sin(u * 3.14), 1.72); if (u > 0.96) buck(1); }, function () { SFX.bang40(); buck(1); in28("p0", gAt(PX + 104, 230, 1.72, pig37({ face: "o" }))); tell(); }); }); }
      if (it.id === "pig") { SFX.spl34(); in28("p0", pet("wet", "gig55")); in28("fx", drp55([[330, 90], [300, 130], [470, 80], [500, 120], [350, 60], [450, 50], [280, 170], [240, 110], [200, 150]].map(function (q) { return [q[0], q[1]]; })).replace(/M/g, "M")); return tell(1200); }
      if (w === "hard") return bird(function () { SFX.clo55(); run37(T(700), function (u) { flp55("bd", PX - 14 - 70 * u, 138 - 60 * Math.sin(u * 3.14) + 100 * u * u, 0.86, 1, 360 * u); }, function () { in28("ac", '<g id="bd">' + brd54() + [[0, -72], [22, -70], [42, -62]].map(function (q) { return star31(q[0], q[1], 9, "#FFD23F", "#8A5A00"); }).join("") + "</g>"); flp55("bd", PX - 84, 240, 0.86, 1); tell(); }); }, 138);
      bird(function () { SFX.spl34(); in28("ac", '<g id="bd">' + brd54() + drp55([[-40, -34], [-10, -36], [20, -30], [-24, -6]]) + "</g>"); flp55("bd", PX - 14, 172, 0.86, 1); tell(900); }, 172);
    }
    function last() { r = 3; ["ph", "p0", "p1", "bk", "ac", "se", "fx", "sp", "st"].forEach(function (k) { in28(k, ""); }); in28("bg", wal55().replace('cx="400" cy="240" rx="150"', 'cx="300" cy="244" rx="270"') + gAt(84, 204, 1, wsh55("par", "red")) + '<path d="M84 208 V250"' + s19("#5A3410", 12) + "/>" + gAt(214, 262, 1.2, '<g class="hpy55">' + dfl54("happy") + "</g>") + gAt(330, 262, 1, wsh55("pig", "small")) + bck55(384, 1.3).replace("translate(384 0)", "translate(384 262)") + gAt(498, 264, 1.1, shp54("soft") + snk55())); SFX.fanfare(); confetti(40); say("fin2", function () { later(done, T(500)); }); }
    pn31("<b>Look at the photo! Which sponge fits?</b>", "看看主人的照片，拿起合适的海绵，在宠物身上擦一擦！点一下，海绵也会自己擦！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: [SY, SY, SY], O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id, P: [PX, 150] }; };
    item();
  }

  /* ================= game 3: The Dark Tree House. The words on the rope are lanterns; each lights exactly what it says ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, W, miss = false, X = [], L = R3.slice(0, r).map(function (q) { return q.id; });
    world('<g id="bg">' + drk55() + '</g><g id="li"></g><g id="an"></g><g id="ey"></g><g id="rp"></g><g id="st" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    function rope(on, ok) { in28("rp", rop55(W, on, ok)); W.forEach(function (q, i) { if (q[2]) ends37("ln", i, pick); }); }
    function eyes(o) { o = o || {}; in28("ey", TW55[it.id].map(function (q, i) { return o.no === i ? "" : gAt(q.x, q.y, q.s, eys55(q, o.big, o.gig, i)); }).join("")); }
    function ask(q) { in28("li", ""); in28("an", ""); in28("fx", ""); eyes(); rope(); S.busy = false; sayAll((q || []).concat(["q3_" + it.id])); }
    function item() {
      it = R3[r]; O = it.opts; miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); cor55(L, 530, 294);
      var T0 = it.t.split(" "), wd = T0.map(function (w) { var b = O.indexOf(w.replace(/[^A-Za-z]/g, "")) >= 0; return [w, 0, b, b ? 2 * Math.max(46, wd20(w, 27) / 2 + 20) + 5 : wd20(w, 27) + 22]; }), g = 12, t; do { g--; t = wd.reduce(function (a, q) { return a + q[3] + g; }, -g); } while (t > 590 && g > 1); var x = 300 - t / 2; wd.forEach(function (q) { q[1] = x + q[3] / 2; x += q[3] + g; }); W = wd; X = O.map(function (o) { return W.filter(function (q) { return q[0].replace(/[^A-Za-z]/g, "") === o; })[0][1]; });
      var q = first && !S.told ? ["i3"] : []; S.told = 1; ask(q);
    }
    function pick(j) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = W[j][0].replace(/[^A-Za-z]/g, ""), ok = w === it.ans, A = TW55[it.id], th = w === "ball" || w === "hat", verb = w === "hides" || w === "Look"; SFX.click(); SFX.ding(); rope(j, ok);
      if (ok) { S.over = true; mark(!miss, rcq55(it, "th-")); ok31("<b>" + it.vt + "</b>"); return good3(A); } miss = true;
      if (verb) { eyes({ big: w === "Look", gig: 1 }); SFX.gig55(); later(function () { SFX.gig55(); }, T(700)); }
      else { in28("an", A.map(function (q, i) { return gAt(q.x, q.y, q.s, '<g class="jig55' + (i ? " b" : "") + '">' + out55(th ? q.t() : q.h()) + (th ? "" : eys55(q)) + "</g>"); }).join("")); if (!th) in28("ey", ""); SFX.zap20(); later(function () { SFX.gig55(); }, T(600)); }
      later(function () { say(wrong33("e3_" + it.id + "_" + w), function () { SFX.poof(); eyes({ gig: 1 }); in28("an", ""); in28("li", ""); later(ask, T(250)); }); }, T(1300));
    }
    function good3(A) {
      var i = A[0].k ? 0 : 1, q = A[i], c = q.c; in28("li", '<ellipse id="lt" cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + c[3] + '" fill="#FFF0B0"/>'); SFX.chime(); eyes({ no: i }); in28("an", gAt(q.x, q.y, q.s, '<g class="' + (it.id === "snk" ? "" : "hpy55") + '">' + q.h() + "</g>")); sparkle(c[0], c[1] - 40, true);
      var end = both47(function () { in28("an", ""); in28("li", ""); in28("ey", ""); arr55(it.id, c[0], q.y, L, function () { L.push(it.id); r++; if (r >= R3.length) return last(); item(); }); }); say("q3_" + it.id, end); later(end, T(1500));
    }
    function last() { r = 3; ["li", "an", "ey", "rp", "st", "fx"].forEach(function (k) { in28(k, ""); }); in28("bg", drk55().split("#1D1F42").join("#F6D9A8").split("#2A2D5A").join("#E3B978").split("#14152F").join("#B9763A").split("#34386B").join("#8A5A2E") + rop55([["Hello,", 206, 1, 100], ["everybody!", 370, 1, 170]], -1).replace(/fill="#5A5F86"/g, 'fill="#FFE98A"').replace(/fill="#fff">(Hello|every)/g, 'fill="#1E2A4A">$1') + ["snk", "mky", "cat", "frg"].map(function (k, i) { var q = TW55[k].filter(function (z) { return z.k; })[0]; return gAt([22, 330, 430, 530][i], 300 - (i % 2) * 4, 1, '<g class="hpy55' + (i % 2 ? " b" : "") + '">' + q.h() + "</g>"); }).join("")); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(500)); }); }
    pn31("<b>Which word tells what kind? Tap the lantern!</b>", "谁躲在黑屋子里？哪个词说的是“什么样的”？点亮那盏灯笼！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: X.map(function () { return 66; }), O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }

  /* ================= game 4: The Clay Pet. Pull one part; it snaps to one of its two ends ================= */
  function playG4(r, done, first) {
    run++; var my = run, S = { busy: true }, it = null, miss = false, CX = 366, CY = 294, K = 1.2, P = {}, V = 0.5, dr = null, st = 0, WX = 74, WY = 314, WS = 1.22;
    R4.slice(0, r).forEach(function (q) { P[q.id] = q.opts.indexOf(q.ans); });
    world('<g id="bg">' + wks55() + '</g><g id="wz" pointer-events="none"></g><g id="cl" pointer-events="none"></g><g id="ht" pointer-events="none"></g><g id="ab"></g><g id="hd"></g><g id="se" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    function wiz(hat, o) { in28("wz", gAt(WX, WY, WS, wiz55(hat, o || { R: [38, -70] }))); }
    function par(v) { var o = Object.assign({}, P); if (it) o[it.id] = v == null ? V : v; return o; }
    // where the handle is for the value v, in the measure of the clay pet
    function hp(v) { var k = it.id, H; if (k === "e") { H = 20 + v * 70; return [22 + H * 0.17, -112 - H]; } if (k === "t") { H = 14 + v * 74; return [44 + H, -26 - 0.5 * H]; } if (k === "n") return [58 + 52 * v, -84]; return [64, -62 - (v - 0.5) * 66]; }
    function st4(p) { return [CX + K * p[0], CY + K * p[1]]; }
    function draw() {
      var b = "", p, k = it && it.id, H; if (it && !S.set) { p = hp(V); if (k === "n") b = '<path d="M8 -84 H' + p[0] + '"' + s19("#8E1F16", 17) + '/><path d="M8 -84 H' + p[0] + '"' + s19("#E5483D", 9) + "/>"; if (k === "m") { H = (V - 0.4) * 24; b = '<path d="M17 ' + (-62 - H * 0.4) + " L" + p[0] + " " + p[1] + '"' + s19("#5A2410", 6) + "/>"; } }
      in28("cl", gAt(CX, CY, K, st ? cly54(par()) + b : cly54({}, { lump: 1 }))); if (it && !S.set) { p = st4(p); pos40("hn", p[0], p[1], 1); }
    }
    function hands() {
      var v = it.id === "e" || it.id === "m", a = v ? [[214, 232, 180], [214, 146, 0]] : [[180, 190, -90], [262, 190, 90]]; S.B = a; in28("ab", a.map(function (q, i) { return btn40("ar" + i, q[0], q[1], arw55(q[2]), 80, 80); }).join("")); [0, 1].forEach(function (i) { ends37("ar", i, function () { if (!can28(my, S)) return; set(i); }); });
      in28("hd", '<g id="hn" class="drag6 tapc"><g class="bob53">' + hnd55(v ? 0 : 90) + "</g>" + hitAt(0, 0, 108, 108) + "</g>"); var g = $("hn");
      g.addEventListener("pointerdown", function (e) { if (!can28(my, S)) return; e.preventDefault(); dr = { y: e.clientY, x: e.clientX, k: $("sv").getBoundingClientRect().width / 600 }; try { g.setPointerCapture(e.pointerId); } catch (z) {} });
      g.addEventListener("pointermove", function (e) { if (!dr || S.busy || paused) return; var d = v ? (dr.y - e.clientY) / dr.k : (e.clientX - dr.x) / dr.k, q = Math.max(0, Math.min(1, 0.5 + d / (K * { e: 70, t: 74, n: 52, m: 66 }[it.id]))); if (Math.abs(q - V) > 0.12 && Math.abs(q - (dr.s || 0.5)) > 0.2) { dr.s = q; SFX.pul54(); } V = q; draw(); });
      var up = function () { if (!dr) return; dr = null; if (S.busy) return; if (Math.abs(V - 0.5) < 0.06) { SFX.boing(); V = 0.5; return draw(); } set(V > 0.5 ? 1 : 0); }; g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up); draw();
    }
    function sent(on) { in28("se", crd55(it.t, [it.w], 176, 34, 38, on, { max: 320 })); }
    function ask(q) { in28("fx", ""); in28("ht", ""); wiz(1); V = 0.5; S.set = 0; dr = null; sent(); hands(); S.busy = false; sayAll((q || []).concat(["q4_" + it.id])); }
    function item() { it = R4[r]; miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); var q = first && !S.told ? ["i4"] : []; S.told = 1; ask(q); }
    function lump() {
      title(GAMES[3], ""); wiz(1); draw(); in28("hd", '<g id="lm" class="tapc">' + hitAt(CX, CY - 30, 170, 110) + "</g>"); $("lm").addEventListener("click", function () { if (my !== run || locked() || st) return; st = 1; hush(); in28("hd", ""); SFX.pul54(); run37(T(700), function (u) { in28("cl", gAt(CX, CY, 1, '<g transform="scale(' + K * (1 + 0.16 * Math.sin(u * 12)) + " " + K * (1 - 0.2 * Math.sin(u * 12)) + ')">' + cly54({}, { lump: 1 }) + "</g>")); }, function () { SFX.poof(); draw(); sparkle(CX, CY - 106, true); in28("se", crd55("A round head", ["round"], 176, 34, 38, 1, { max: 320 })); say("i4b", function () { later(item, T(300)); }); }); });
      say("i4a");
    }
    function set(i) {
      if (S.busy) return; S.busy = true; hush(); note(""); var w = it.opts[i], ok = w === it.ans, a = V; in28("ab", ""); $("hn").style.pointerEvents = "none"; SFX.pul54();
      if (ok) { S.over = true; mark(!miss, rcq55(it, "cl-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      run37(T(Math.max(120, 460 * Math.abs(i - a) * 2)), function (u) { V = mix47(a, i, u); draw(); }, function () { S.set = 1; in28("hd", ""); if (!ok) { draw(); return later(function () { spring(i); }, T(350)); } P[it.id] = i; draw(); SFX.chime(); sent(1); var p = st4(it.id === "n" ? [0, -84] : it.id === "m" ? [0, -62] : hp(i)); sparkle(p[0], p[1], true); var end = both47(function () { r++; if (r >= R4.length) return last(); item(); }); say("q4_" + it.id, end); later(end, T(1100)); });
    }
    // the clay springs back and takes the wizard's hat along
    function spring(i) {
      var h0 = [WX, WY - 101 * WS], q, my2 = it.id; if (my2 === "m") { wiz(1, { face: "o", arm: "up" }); SFX.spl34(); in28("fx", drp55([[CX - 40, 150], [CX - 70, 140], [CX - 104, 142], [CX - 140, 152], [CX - 172, 166], [CX - 204, 186], [CX - 232, 208], [CX + 40, 150], [CX + 70, 160]]) + gAt(WX, WY, 1, pdl55(70))); return later(function () { tell(i); }, T(1000)); }
      SFX.boi55(); wiz(0, { face: "o", arm: "up" }); in28("ht", '<g id="wh">' + gAt(0, 0, WS, wht55()) + "</g>"); q = st4(my2 === "e" ? [22, -118 - 20 - i * 70 + 12] : my2 === "t" ? hp(i) : [0, -122]); if (my2 === "t") q[0] -= 14;
      run37(T(1100), function (u) { V = i + (i ? -1 : 1) * 0.45 * Math.sin(u * 22) * (1 - u); V = Math.max(0, Math.min(1, V)); draw(); pos40("wh", mix47(h0[0], q[0], es39(u)), mix47(h0[1], q[1], es39(u)) - 70 * Math.sin(u * 3.14), 1, 360 * es39(u)); }, function () { V = i; draw(); SFX.boing(); tell(i); });
    }
    function tell(i) { say(wrong33("e4_" + it.id), function () { SFX.whoosh(); ask(); }); }
    function last() {
      r = 3; it = null; ["ab", "hd", "se", "ht"].forEach(function (k) { in28(k, ""); }); SFX.snz54(); run37(T(700), function (u) { in28("cl", gAt(CX, CY, 1, '<g transform="scale(' + K * (1 + 0.1 * Math.sin(u * 9.4)) + " " + K * (1 - 0.12 * Math.sin(u * 9.4)) + ')">' + clp55() + "</g>")); }, function () {
        SFX.bang40(); in28("fx", splt51([[CX - 84, CY + 6, "#F7A23B", 0.6], [CX - 196, CY + 14, "#F7A23B", 0.5], [CX + 92, CY + 8, "#F7A23B", 0.5]])); wiz(1, { face: "o", arm: "up" }); SFX.fanfare(); confetti(40); in28("cl", '<g id="cw"><g class="hpy55">' + gAt(0, 0, K, clp55()) + "</g></g>"); pos40("cw", CX, CY, 1); var end = both47(function () { fly55(3, function () { end55(done); }); }); say("fin4", end); later(function () { run37(T(1300), function (u) { pos40("cw", mix47(CX, 720, u), CY, 1); }, end); }, T(2000)); });
    }
    pn31("<b>Listen! Pull the clay!</b>", "巫师说它是什么样的？听一听，拉一拉黏土！点箭头也可以！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__k = function () { return { can: my === run && !st && !locked(), X: [CX], Y: CY - 30, k: "i4a" }; };
    window.__d = function () { var B = S.B || [[0, 0], [0, 0]]; return { can: !!it && can28(my, S), X: [B[0][0], B[1][0]], Y: [B[0][1], B[1][1]], O: it ? it.opts : [], w: it && it.ans, r: r, over: S.over, id: it && it.id, n: it && "q4_" + it.id, H: it && !S.set ? st4(hp(V)) : null, v: it && (it.id === "e" || it.id === "m") }; };
    if (r) { st = 1; draw(); item(); } else lump();
  }
