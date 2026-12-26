  // the beep of the shared sounds (if/walkie.js): f, start, length, kind, loudness
  function bz(f, at, len, type, vol) { var c = ac(), o, g, t; if (!c) return; t = c.currentTime + (at || 0); o = c.createOscillator(); g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.008, vol || 0.1, len || 0.1); o.start(t); o.stop(t + (len || 0.1) + 0.05); }
  SFX.fall47 = function () { for (var i = 0; i < 9; i++) beepX(900 - i * 85, i * 0.07, 0.08, "triangle"); };
  function both47(f) { var n = 0; return function () { if (++n === 2) f(); }; }
  function mix47(a, b, u) { return a + (b - a) * u; }
  function rcq54(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.ro.slice()), it.ra, it.vt); }
  // the sentence card, never wider than max; o: time, hide, end
  function sen54(s, v, r, fs, max, o) { o = Object.assign({}, o || {}); var W = function (f) { return wd20((o.time ? o.time + ", " : "") + s + " " + (o.hide ? "" : v + " ") + (r || "") + "!", f) + (o.hide ? f * (o.gap || 4) : 0) + f * 1.3; }; while (W(fs) > max) fs *= 0.98; o.fs = fs; return snt53(s, v, r, o); }
  function fla54(cb) { SFX.cam51(); in28("fl", R30(0, 0, 600, 330, 0, "#fff", "#fff", 1)); later(function () { in28("fl", ""); if (cb) cb(); }, FAST ? 30 : 130); }
  // f(ms, handle) again and again until h.on = 0; stands still while the game is paused
  function lop54(f) { var my = run, l = 0, g = 0, h = { on: 1 }; function s(t) { if (my !== run || !h.on) return; if (!paused && l) g += Math.min(80, t - l) * (FAST ? 5 : 1); l = t; if (!paused) f(g, h); if (h.on) window.requestAnimationFrame(s); } window.requestAnimationFrame(s); return h; }
  // Dino's book in the corner: N54 = the photos so far; a new photo flies from (x, y) into it
  var BX54 = 543, BY54 = 45, BS54 = 1; function bkp54(x, y, s) { BX54 = x; BY54 = y; BS54 = s; }
  function book54(n) { in28("bk", '<g id="bb">' + gAt(BX54, BY54, BS54, bok54(n)) + "</g>"); }
  function fph54(inn, x, y, w, n, cb) { SFX.whoosh(); in28("fx", '<g id="ph">' + pho54("nph", inn, w) + "</g>"); run37(T(850), function (u) { var e = es39(u); pos40("ph", mix47(x, BX54, e), mix47(y, BY54, e) - 40 * Math.sin(u * 3.14), mix47(1, 0.16, e), 12 * Math.sin(u * 3.14)); }, function () { in28("fx", ""); SFX.pag38(); in28("bk", '<g class="pop28" style="transform-box:fill-box;transform-origin:50% 50%">' + gAt(BX54, BY54, BS54, bok54(n)) + "</g>"); confetti(12); if (cb) cb(); }); }

  /* ================= game 1: Bag or Dino? Dino gets ready for school: is the thing for now, or for later? The door is closed, only the sentence tells it ================= */
  SFX.rai54 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "highpass", 1800, 1.5, 0.16); };
  SFX.win54 = function () { var c = ac(); if (c) [0, 0.5, 1].forEach(function (d, i) { hit4(c, c.destination, c.currentTime + d, "bandpass", [420, 640, 500][i], 0.7, 0.5); }); };
  SFX.ket54 = function () { for (var i = 0; i < 9; i++) bz(1500 + i * 90, i * 0.09, 0.11, "sine", 0.1); };
  SFX.dor54 = function () { bz(150, 0, 0.3, "sawtooth", 0.06); bz(110, 0.28, 0.12, "triangle", 0.3); };
  function playG1(r, done, first) {
    bkp54(543, 45, 1);
    run++; var my = run, S = { busy: true }, it, miss = false, BG = [98, 288], DN = [316, 288], DS = 1.45, HD = [316 - 58 * 1.45, 288 - 58 * 1.45], X = [98, 316], Y = [236, 236], drag = null;
    world('<g id="bg">' + shl54() + '</g><g id="dr"></g>' + hor54() + '<g id="ld"></g><g id="ba"></g><g id="dn"></g><g id="sg" pointer-events="none"></g><g id="it"></g><g id="ou" pointer-events="none"></g><g id="se" pointer-events="none"></g><g id="bk" pointer-events="none"></g><g id="fx" pointer-events="none"></g><g id="fl" pointer-events="none"></g>');
    // what is in the bag now, what Dino wears, what leans on the wall
    function bag(x) { var inn = ""; if (x === "umb") inn += gAt(-6, -58, 0.62, '<g transform="rotate(-10)">' + umc53() + "</g>"); if (r > 1 && x !== "nohat" || x === "hat") inn += gAt(-14, -62, 0.6, '<g transform="rotate(-24)">' + hat53() + "</g>"); if (x === "scf") inn += gAt(16, -66, 0.54, '<g transform="rotate(48)">' + scf53() + "</g>"); in28("ba", '<g id="bb0" class="tapc">' + gAt(BG[0], BG[1], 1.42, bag53({ open: 1, inn: inn })) + hitAt(X[0], Y[0], 158, 176) + "</g>"); var e = $("bb0"); if (e) e.addEventListener("click", function () { go("bag"); }); }
    function dino(o) { o = Object.assign({ L: [-58, -58] }, o || {}); in28("dn", '<g id="dd0" class="tapc">' + gAt(DN[0], DN[1], DS, dsc53(o)) + hitAt(DN[0] + 12, Y[1], 150, 176) + "</g>"); var e = $("dd0"); if (e) e.addEventListener("click", function () { go("dino"); }); }
    function wall() { in28("ld", r > 0 ? gAt(414, 266, 0.92, '<g transform="rotate(7)">' + umc53() + "</g>") : ""); }
    // the two signs say what the two places mean: Dino = now, the bag = later; after a mistake the other place waves
    function signs(hot) { in28("sg", [["Later", X[0], "bag"], ["Now", X[1], "dino"]].map(function (q) { var on = hot === q[2]; return gAt(q[1], 308, 1, '<g class="' + (on ? "wav56" : "") + '">' + R30(-68, -17, 136, 36, 10, on ? "#FFE27A" : "#fff", on ? "#E08A00" : "#33425E", on ? 6 : 4) + tt9(q[0], 0, 10, 27, "#1E2A4A", 800) + (on ? '<path d="M96 -46 L76 -20 M76 -38 V-20 H94"' + s19("#E08A00", 7) + ' fill="none"/>' : "") + "</g>"); }).join("")); }
    function door(u, h) { in28("dr", dor54(u, h)); }
    function item(x, y, tw) { in28("it", '<g id="tg" class="drag6 tapc"><g class="' + (tw ? "tug51" : "") + '">' + thn54(it.th) + "</g>" + hitAt(0, it.th === "umb" ? -40 : 4, 104, it.th === "umb" ? 130 : 76) + "</g>"); pos40("tg", x, y, 1.1); hook(); }
    function xy(e) { var b = $("sv").getBoundingClientRect(); return [(e.clientX - b.left) * 600 / b.width, (e.clientY - b.top) * 330 / b.height]; }
    // the thing follows the finger; let go on Dino or on the bag
    function hook() {
      var g = $("tg"); if (!g) return; g.addEventListener("pointerdown", function (e) { if (!can28(my, S)) return; e.preventDefault(); var p = xy(e); drag = { p: p, m: 0 }; try { g.setPointerCapture(e.pointerId); } catch (z) {} });
      g.addEventListener("pointermove", function (e) { if (!drag || S.busy || paused) return; var p = xy(e); if (Math.abs(p[0] - drag.p[0]) + Math.abs(p[1] - drag.p[1]) > 9) drag.m = 1; if (drag.m) { drag.at = [HD[0] + p[0] - drag.p[0], HD[1] + p[1] - drag.p[1]]; pos40("tg", drag.at[0], drag.at[1], 1.1); } });
      var up = function (e) { var d = drag; if (!d) return; drag = null; if (!d.m || S.busy || paused) { pos40("tg", HD[0], HD[1], 1.1); return; } var x = xy(e)[0]; if (x < 178) go("bag", d.at); else if (x > 262 && x < 430) go("dino", d.at); else { SFX.boing(); pos40("tg", HD[0], HD[1], 1.1); } };
      g.addEventListener("pointerup", up); g.addEventListener("pointercancel", function () { drag = null; pos40("tg", HD[0], HD[1], 1.1); });
    }
    function sent(on) { in28("se", '<path d="M300 52 L346 104 L330 48Z" fill="#fff"' + s19("#5B6B86", 5) + "/>" + gAt(214, 38, 1, (on ? '<g class="pop28">' : "<g>") + sen54(it.s === "It" ? "It" : it.s, it.v, "", 34, 400) + "</g>")); }
    function ask(q) { in28("ou", ""); in28("fx", ""); drag = null; door(0); wall(); bag(); dino(); signs(miss ? it.ans : ""); item(HD[0], HD[1]); sent(); S.busy = false; sayAll((q || []).concat(["q1_" + it.id])); }
    function task() { pn31("<b>The " + it.nm + ": now or later?</b>", "现在就用，点小恐龙；以后才用，点书包！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); }); }
    // before the first question: where Dino goes and which three things there are; a tap on the picture goes on at once
    function story() {
      S.told = 1; pn31("<b>Dino goes to school! What does Dino need now? What is for later?</b>", "小恐龙要去上学。现在要用的，马上用；以后才用的，先放进书包。", "");
      in28("ou", ""); in28("ld", ""); door(0); bag(); dino({}); signs(""); in28("it", ["umb", "hat", "scf"].map(function (k, i) { return '<g id="st' + i + '" style="visibility:hidden">' + gAt([174, 262, 374][i], [128, 56, 48][i], 1, thn54(k)) + "</g>"; }).join(""));
      var on = 1, sv = $("sv"), go2 = function () { if (!on) return; on = 0; sv.removeEventListener("click", skip); if (my !== run) return; hush(); task(); ask(); }, skip = function () { if (!paused) go2(); };
      /* the times (ms) of umbrella, hat, scarf, now, later in i1.mp3 */ [3150, 4050, 4950].forEach(function (t, i) { later(function () { var e = $("st" + i); if (on && e) { e.style.visibility = "visible"; e.firstChild.classList.add("pop28"); SFX.pop39(); } }, T(t)); });
      [[7750, "dino"], [9800, "bag"]].forEach(function (q) { later(function () { if (on) signs(q[1]); }, T(q[0])); });
      say("i1", function () { later(go2, T(500)); }); later(function () { sv.addEventListener("click", skip); }, T(600));
    }
    function next() {
      it = R1[r]; miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); book54(r); task(); if (first && !S.told) return story(); S.told = 1; var q = [];
      if (it.id !== "blow") return ask(q);
      // Dino needs the scarf again: it comes out of the bag
      in28("ou", ""); door(0); wall(); bag("scf"); dino(); in28("it", ""); in28("se", ""); later(function () { SFX.pop39(); bag(); item(BG[0], 200); run37(T(600), function (u) { pos40("tg", mix47(BG[0] + 20, HD[0], u), mix47(200, HD[1], u) - 70 * Math.sin(u * 3.14), 1.1); }, function () { ask(q); }); }, T(500));
    }
    function go(k, at) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var ok = k === it.ans, a = at || HD, t = k === "bag" ? [BG[0], 170] : [DN[0], DN[1] - 80]; SFX.pop39();
      if (ok) { S.over = true; mark(!miss, rcq54(it, "bd-")); ok31("<b>" + it.why + '</b> <span class="zhs">' + it.whz + "</span>"); } else miss = true;
      run37(T(420), function (u) { pos40("tg", mix47(a[0], t[0], u), mix47(a[1], t[1], u) - (k === "bag" ? 60 : 20) * Math.sin(u * 3.14), mix47(1.1, 0.7, u)); }, function () {
        in28("it", ""); SFX.click(); if (k === "bag") { bag(it.th); dino({}); } else dino(it.th === "umb" ? { umb: 1 } : it.th === "hat" ? { hat: 1 } : { scarf: 1 });
        var H = out54(r, ok); later(function () { SFX.dor54(); run37(T(550), function (u) { door(u, stl54(H)); }, function () {
          in28("ou", '<g id="oz">' + H + "</g>"); in28("se", ""); run37(T(450), function (u) { var e = es39(u); pos40("oz", mix47(435, 0, e), mix47(110, 0, e), mix47(0.24, 1, e)); }, function () { snd(ok); if (ok) { SFX.chime(); in28("se", gAt(236, 36, 1, '<g class="pop28">' + sen54(it.s, it.v, "", 36, 440) + "</g>")); var end = both47(function () { keep(H); }); say("w1_" + it.id, end); return later(end, T(2600)); } later(function () { say(wrong33("e1_" + it.id), function () { SFX.whoosh(); ask(); }); }, T(1500)); }); }); }, T(250)); });
    }
    function snd(ok) { if (it.id === "blow") SFX.win54(); else SFX.rai54(); if (ok) return; later(function () { if (r === 0) SFX.spl34(); if (r === 1) { SFX.spl34(); SFX.quack(); } if (r === 2) SFX.ket54(); if (r === 3) for (var i = 0; i < 12; i++) bz(i % 2 ? 1500 : 1150, i * 0.07, 0.04, "square", 0.05); }, T(500)); }
    function keep(H) { fla54(function () { in28("se", ""); fph54(stl54(H), 300, 165, 300, r + 1, function () { r++; if (r >= R1.length) return last(); in28("ou", ""); later(next, T(200)); }); }); }
    function last() { r = 3; in28("ou", ""); in28("it", ""); in28("ba", ""); in28("se", ""); in28("ld", ""); in28("sg", ""); it = R1[3]; in28("dn", gAt(DN[0], DN[1], DS, pek54("hat") + dsc53({ bag: 1, scarf: 1, umb: 1, L: [-42, -50] }))); SFX.fanfare(); confetti(40); say("fin1", function () { later(done, T(500)); }); }
    window.__a = function () { return { can: can28(my, S), X: X, Y: [Y[0], 200], O: ["bag", "dino"], w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id, H: HD }; };
    next();
  }

  /* ================= game 2: The Time Bus. The bus goes round and round until the child taps a gate; the word on it opens a world ================= */
  function playG2(r, done, first) {
    bkp54(50, 292, 0.86);
    run++; var my = run, S = { busy: true }, it, O, miss = false, bad2 = 0, th = 1.57, lp = null, duk = 0, B = { x: 0, y: 0, f: null, b: null }, SB = 0.41, X = [GX54 + 82, GX54 + 82, GX54 + 82], Y = GY54.map(function (y) { return y - 28; });
    world('<g id="bg">' + rod54() + '</g><g id="g0"></g><g id="b0"></g><g id="ps"></g><g id="b1"></g><g id="bs"></g><g id="wd" pointer-events="none"></g><g id="se" pointer-events="none"></g><g id="bk" pointer-events="none"></g><g id="fx" pointer-events="none"></g><g id="fl" pointer-events="none"></g>');
    function place(x, y, flip, back) { var k = (flip ? "f" : "") + (back ? "b" : "") + r + duk + (B.cut || ""); if (B.k !== k) { B.k = k; in28(back ? "b1" : "b0", ""); in28(back ? "b0" : "b1", '<g id="bu">' + bus54(r, { flip: flip, go: 1, lights: 1, ducks: duk }) + "</g>"); } B.x = x; B.y = y; B.flip = flip; B.back = back; pos40("bu", x, y, SB); }
    function at(t) { return [RB54[0] + RB54[2] * Math.cos(t), RB54[1] + RB54[3] * Math.sin(t)]; }
    function ring(t) { var p = at(t); place(p[0], p[1], Math.sin(t) < 0, Math.sin(t) < 0); }
    function circle() { if (lp) lp.on = 0; var o = 0; lp = lop54(function (g) { th -= (g - o) / 1500; o = g; ring(th); }); }
    function gates(k, up) { in28("g0", ""); in28("bs", O.map(function (w, i) { return btn37g("gt" + i, gAt(GX54, GY54[i], 1, gat54(w, k === i ? up : 0, k === i)) + hitAt(X[i], Y[i], 176, 80)); }).join("")); O.forEach(function (w, i) { ends37("gt", i, go); }); }
    function sent(w) { in28("se", gAt(300, 30, 1, (w ? '<g class="pop28">' : "<g>") + sen54(it.s, w || it.v, it.r, 32, 580, { time: it.t, hide: w ? 0 : 1, gap: 4.4 }) + "</g>")); }
    function ask(q) { in28("wd", ""); book54(4 + r); in28("fx", ""); B.k = null; in28("ps", gAt(RB54[0], RB54[1] + 2, 1, pos54(it.t, act54(it.id)))); sent(); gates(); th = 2.4; circle(); S.busy = false; sayAll((q || []).concat(["q2_" + it.id])); }
    function item() { it = R2[r]; O = shuffle(it.opts.slice()); miss = false; bad2 = 0; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); book54(4 + r); var q = first && !S.told ? ["i2"] : []; S.told = 1; ask(q); }
    // round to the right side, then along the lane into the tunnel
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.ans; S.p = w; if (lp) lp.on = 0; SFX.hrn53(get53("h")); gates(i, 0);
      if (ok) { S.over = true; sent(w); mark(!miss, rcq54(it, "tb-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      var a = th, d = ((a - 0.55) % 6.2832 + 6.2832) % 6.2832; run37(T(Math.max(60, d * 330)), function (u) { th = a - d * u; ring(th); }, function () {
        var x0 = B.x, y0 = B.y, y1 = GY54[i] + 4; place(x0, y0, 0, 0); in28("b0", '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330"><clipPath id="tcl"><rect x="-200" y="0" width="' + (GX54 + 208) + '" height="330"/></clipPath><g clip-path="url(#tcl)"><g id="bu">' + bus54(r, { go: 1, lights: 1, ducks: duk }) + "</g></g></svg>"); in28("b1", ""); B.k = "cut"; SFX.eng40();
        run37(T(1250), function (u) { var e = u * u * (2 - u) , x = mix47(x0, GX54 + 120, e), v = Math.min(1, Math.max(0, (x - x0) / (GX54 - 74 - x0))); pos40("bu", x, mix47(y0, y1, es39(v)), SB); if (u > 0.3) gates(i, Math.min(1, (u - 0.3) * 3)); }, function () { ok ? world2() : bad2++ % 2 ? pond() : wash(); }); });
    }
    // right: the world of this time, and one more child gets on
    function world2() {
      var X1 = 150, Y1 = 306, z = 0.76, who = RD54[r]; duk = 0; in28("bk", ""); in28("wd", wld54(it) + '<g id="bw"></g><g id="rd"></g>'); in28("fx", ""); if (it.t === "Yesterday") SFX.cam51(); else SFX.chime();
      var end = both47(function () { keep(); }); say("a2_" + it.id, end); in28("bw", '<g id="bv">' + bus54(r, { go: 1 }) + "</g>");
      run37(T(1100), function (u) { pos40("bv", mix47(-150, X1, es39(u)), Y1, z); }, function () { in28("bw", '<g id="bv">' + bus54(r, { open: 1, face: "o" }) + "</g>"); pos40("bv", X1, Y1, z); SFX.dor54(); later(function () {
        SFX.boing(); var pz = per48(who, { arm: "up" }), x0 = it.id === "row" ? 296 : it.id === "wall" ? 500 : 350, y0 = 300; in28("rd", '<g id="rr">' + wst54(it.t, pz) + "</g>");
        run37(T(900), function (u) { if (u > 0.5 && !S["c" + r]) { S["c" + r] = 1; in28("rr", pz); } pos40("rr", mix47(x0, X1 + 72 * z, u), mix47(y0, Y1 - 10, u) - 50 * Math.abs(Math.sin(u * 6.28)), mix47(1, 0.72, u)); }, function () { in28("rd", ""); SFX.pop39(); in28("bw", '<g id="bv">' + bus54(r + 1, {}) + "</g>"); pos40("bv", X1, Y1, z); SFX.hrn53(get53("h")); later(end, T(1100)); }); }, T(500)); });
    }
    function keep() { fla54(function () { in28("se", ""); fph54(wld54(it, 1), 300, 165, 300, 5 + r, function () { r++; if (r >= R2.length) return last(); item(); }); }); }
    // wrong: a car wash, then a duck pond
    function wash() { in28("bk", ""); in28("se", ""); in28("wd", was54() + rol54(150, "#E5486A", 0) + '<g id="bw"><g id="bv">' + bus54(r, { go: 1, ducks: duk }) + "</g></g>" + rol54(330, "#4C8FE0", 1) + rol54(500, "#5CC48A", 2)); SFX.bub48(); var c = 0; run37(T(2300), function (u) { if (u > 0.45 && !c) { c = 1; SFX.spl34(); in28("bw", '<g id="bv">' + bus54(r, { go: 1, foam: 1, face: "o" }) + "</g>"); } pos40("bv", mix47(-170, 400, u), 300 - 5 * Math.abs(Math.sin(u * 40)), 1); }, function () { tell(); }); }
    function pond() { in28("bk", ""); in28("se", ""); duk = 1; in28("wd", pnd54() + '<g id="bw"><g id="bv">' + bus54(r, { face: "o" }) + "</g></g>" + wav54(262)); SFX.spl34(); var c = 0; run37(T(2300), function (u) { if (u > 0.5 && !c) { c = 1; SFX.quack(); in28("bw", '<g id="bv">' + bus54(r, { ducks: 1, face: "o" }) + "</g>"); } pos40("bv", mix47(-170, 330, es39(Math.min(1, u * 1.3))), 288 + 7 * Math.sin(u * 14), 1, 3 * Math.sin(u * 14)); }, function () { SFX.quack(); tell(); }); }
    function tell() { S.k = null; say(wrong33("e2_" + it.id + "_" + it.opts.indexOf(S.p)), function () { SFX.whoosh(); ask(); }); }
    function last() { r = 4; if (lp) lp.on = 0; in28("se", ""); in28("wd", sky54({ sch: [440, 262, 1.02], gray: 1 }) + '<path d="M0 284 H600 V330 H0Z" fill="#7C8798"/><path d="M0 284 H600"' + s19("#4A5568", 5) + "/>" + rai54() + '<g id="bw"><g id="bv">' + bus54(4, { go: 1, lights: 1 }) + "</g></g>"); SFX.fanfare(); confetti(40); run37(T(1500), function (u) { pos40("bv", mix47(-160, 176, es39(u)), 318, 0.98); }, function () { SFX.hrn53(get53("h")); }); say("fin2", function () { later(done, T(500)); }); }
    pn31("<b>Which gate? Tap it!</b>", "看看句子，选一个词！点一点大门，校车就开进去！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    item();
  }

  /* ================= game 3: Just in Time. Three of a kind: one wobbles on the edge, one is in the air, one is safe ================= */
  function playG3(r, done, first) {
    bkp54(552, 38, 0.84);
    run++; var my = run, S = { busy: true }, it, O, miss = false, HX = 72, TW = R3.slice(0, r).map(function (q) { return q.id; }), lp = null, FA = 0, Y0 = SY54 + 42, Y1 = FY54 - 74, X = CX54, Y = [196, 196, 196];
    world('<g id="bg">' + cls54() + '</g><g id="sh"></g><g id="ob"></g><g id="bs"></g><g id="dn" pointer-events="none"></g><g id="se" pointer-events="none"></g><g id="bk" pointer-events="none"></g><g id="fx" pointer-events="none"></g><g id="fl" pointer-events="none"></g>');
    function dino(x, y, o) { o = o || {}; S.x = x; in28("dn", gAt(x, y == null ? FY54 : y, 1, '<g transform="rotate(' + (o.rot || 0) + ')">' + din54(TW, o.d, o.flip) + (o.add || "") + "</g>")); }
    function ex(x) { return x + 38; } // the free end of a shelf
    function things(q) {
      q = q || {}; in28("sh", CX54.map(function (x, i) { return shf54(x) + (it.id === "loon" ? (q.noc === i ? "" : cac54(x + 40)) : "") + (it.id === "loon" && i !== 1 ? "" : ""); }).join("") + CX54.map(function (x) { return ppt54(x - 44, r); }).join(""));
      in28("ob", O.map(function (k, i) { var x = CX54[i], h = obj54(it.id), t = q[k]; if (t === "off") return ""; if (k === "safe" || t === "back") return gAt(x - 12, SY54 - 3, 1, h + (it.id === "loon" ? '<path d="M-3 6 Q2 12 -1 18 M-24 16 H22 M-1 16 q-13 -13 -13 0 q0 9 13 0 q13 -13 13 0 q0 9 -13 0"' + s19("#C7302B", 4) + ' fill="none"/>' : "")); if (k === "will") return gAt(x + 32, SY54 - 3, 1, '<g class="wob54">' + gAt(-2, 0, 1, h) + "</g>") + '<path d="M' + (x + 66) + " " + (SY54 - 48) + " q10 12 6 26 M" + (x + 78) + " " + (SY54 - 54) + ' q13 16 8 36" fill="none"' + s19("#8A5A2E", 4) + "/>"; return '<g id="fa">' + '<path d="M-14 ' + (-OH54[it.id] - 30) + " v18 M0 " + (-OH54[it.id] - 40) + " v24 M14 " + (-OH54[it.id] - 30) + ' v18"' + s19("#8A5A2E", 4) + "/>" + '<g transform="rotate(12)">' + h + "</g></g>"; }).join(""));
      fall(FA);
    }
    function fall(u) { FA = u; var i = O.indexOf("falls"), e = $("fa"); if (e) pos40("fa", ex(CX54[i]) + 6 * Math.sin(u * 9), mix47(Y0, Y1, u), 1); }
    function loop() { if (lp) lp.on = 0; lp = lop54(function (g) { fall((g % 3400) / 3400); }); }
    function sent(on) { in28("se", gAt(290, 34, 1, (on ? '<g class="pop28">' : "<g>") + sen54("The " + it.n, it.v, "", 34, 380) + "</g>")); }
    function taps() { in28("bs", O.map(function (k, i) { return '<g id="tp' + i + '" class="tapc">' + hitAt(X[i] + 14, 184, 138, 244) + "</g>"; }).join("")); O.forEach(function (k, i) { ends37("tp", i, go); }); }
    function ask(q) { in28("fx", ""); dino(HX); things(); taps(); loop(); sent(); S.busy = false; sayAll((q || []).concat(["q3_" + it.id])); }
    function item() { it = R3[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); book54(8 + r); var q = first && !S.told ? ["i3"] : []; S.told = 1; ask(q); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var k = O[i], ok = k === it.ans, x = ex(CX54[i]); SFX.click();
      if (ok) { S.over = true; mark(!miss, rcq54(it, "jt-")); ok31("<b>" + it.vt + "</b>"); } else miss = true; if (!ok) return dive(i, k);
      var end = both47(function () { keep(); }); say("q3_" + it.id, end); SFX.whoosh(); if (k === "will") push(x, i, end); else tail(x, i, end);
    }
    // there is still time: a cushion under it, then it comes down softly
    function push(x, i, end) {
      var c = '<g id="cu">' + csh54() + "</g>"; in28("fx", c); run37(T(700), function (u) { var q = mix47(HX, x - 84, u); dino(q, FY54 - 5 * Math.abs(Math.sin(u * 19)), { d: { walk: 1, lean: 8, hand: [42, -34], hand2: [40, -40] } }); pos40("cu", q + 84, FY54 - 6); }, function () {
        dino(x - 84, null, { d: { hand: [36, -34], face: "o" } }); things({ will: "off", noc: i }); in28("fx", '<g id="cu">' + csh54() + '</g><g id="fo">' + obj54(it.id) + "</g>"); pos40("cu", x, FY54 - 6); SFX.fall47();
        run37(T(1100), function (u) { pos40("fo", x, mix47(SY54, FY54 - 34, u * u), 1, 40 * u); }, function () { SFX.boing(); other(); toss(x, FY54 - 34, x - 84, end); }); });
    }
    // no time to lose: the tail is under it
    function tail(x, i, end) {
      var u0 = FA; if (lp) lp.on = 0; run37(T(520), function (u) { dino(mix47(HX, x - 62, u), FY54 - 6 * Math.abs(Math.sin(u * 14)), { d: { walk: 1 } }); fall(Math.min(1, u0 + u * 0.2)); }, function () {
        var X2 = x - 78, a = FA; dino(X2, null, { flip: 1, d: { face: "o" } }); run37(T(420), function (u) { fall(mix47(a, 1.18, u)); }, function () { things({ falls: "off" }); in28("fx", '<g id="fo">' + obj54(it.id) + "</g>"); SFX.boing(); other(); toss(x, FY54 - 40, X2, end, 1); }); });
    }
    // up on Dino's head: the tower grows
    function toss(x, y, X2, end, flip) { var top = 104 + TW.reduce(function (a, k) { return a + OH54[k] * 0.86 - 1; }, 0); run37(T(800), function (u) { pos40("fo", mix47(x, X2 + (flip ? -6 : 6), u), mix47(y, FY54 - top, u) - 60 * Math.sin(u * 3.14), mix47(1, 0.86, u), 360 * u); }, function () { TW.push(it.id); in28("fx", ""); in28("cz", ""); S.X2 = X2; S.fl = flip; dino(X2, null, { flip: flip, d: { hand: [38, -58], hand2: [-30, -58] } }); SFX.cheer(); confetti(12); later(end, T(900)); }); }
    // the other one is saved, too: a classmate is there
    function other() {
      var k = it.ans === "will" ? "falls" : "will", i = O.indexOf(k), x = ex(CX54[i]), w = k === "falls" ? "Mia" : "Ben"; if (lp) lp.on = 0; if (k === "falls") { var h = {}; h.falls = "off"; h[it.ans] = "off"; h.noc = O.indexOf(it.ans); things(h); } else things({ falls: "off", will: "back" });
      in28("bs", gAt(x, FY54, 0.94, per48(w, { arm: "up" }) + (k === "falls" ? gAt(0, -124, 1, obj54(it.id)) + "" : "")));
    }
    function dive(i, k) {
      if (lp) lp.on = 0; if (k !== "falls" ) loop(); var x = CX54[i] - 44, c = PC54[r]; run37(T(650), function (u) { dino(mix47(HX, x, u), FY54 - 90 * Math.sin(u * 3.14), { rot: 78 * u, d: { hand: [52, -64], hand2: [50, -52], face: "o" } }); }, function () {
        SFX.spl34(); SFX.squ51(); dino(x + 30, FY54, { d: { face: "o", hand: [40, -60], hand2: [-34, -58] }, add: splt51([[2, -72, c, 0.9], [-12, -34, c, 1], [34, -58, c, 0.6], [-46, -26, c, 0.6], [18, -14, c, 0.7]]) + gAt(-52, -52, 0.9, '<g transform="rotate(158)">' + pot51(c) + "</g>") }); in28("fx", splt51([[x - 6, FY54 + 4, c, 1.7], [x + 74, FY54 + 2, c, 1.2]]));
        later(function () { say(wrong33("e3_" + it.id + "_" + k), function () { SFX.whoosh(); ask(); }); }, T(900)); });
    }
    function pic(q) { return cls54() + gAt(300, 322, 1.7, din54([q.id], { hand: [38, -58], hand2: [-30, -58] }, q.ans === "falls")) + (q.ans === "will" ? gAt(470, 314, 1.6, csh54()) : ""); }
    function keep() { fla54(function () { fph54(pic(it), 300, 165, 300, 9 + r, function () { in28("bs", ""); r++; if (r >= R3.length) return last(); var a = S.x; run37(T(450), function (u) { dino(mix47(a, HX, u), FY54 - 5 * Math.abs(Math.sin(u * 14)), { flip: 1, d: { walk: 1 } }); }, item); }); }); }
    function last() { r = 3; ["ob", "bs", "se", "fx"].forEach(function (k) { in28(k, ""); }); in28("sh", CX54.map(shf54).join("") + gAt(150, FY54, 1.05, per48("Ben", { arm: "up" })) + gAt(450, FY54, 1.05, per48("Mia", { arm: "up" }))); dino(300, null, { d: { hand: [38, -58], hand2: [-30, -58] } }); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(500)); }); }
    pn31("<b>Listen! Tap the right thing!</b>", "听一听，看一看：哪一个还没掉，哪一个正在掉？点对了，小恐龙就去救！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X.map(function (x) { return x + 14; }), Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }

  /* ================= game 4: The Class Photo. A short film, before, during, after; the finger goes down at the right moment ================= */
  SFX.rew54 = function () { for (var i = 0; i < 14; i++) bz(420 + (i * 173) % 700, i * 0.07, 0.05, "sawtooth", 0.05); };
  SFX.clk54 = function () { bz(1900, 0, 0.03, "square", 0.12); bz(900, 0.04, 0.05, "square", 0.12); };
  function playG4(r, done, first) {
    bkp54(543, 45, 1);
    run++; var my = run, S = { busy: true }, it, miss = false, lp = null, M = -1, ms = 0, CX = 530, CY = 206, LM = 3000, RW = 1300, fun = 0;
    world(R30(0, 0, 600, 330, 0, "#3B2F63") + '<path d="M0 286 H600 V330 H0Z" fill="#5A4A8A"/>' + R30(16, 66, 436, 246, 8, "#14102A", "#14102A", 6) + '<svg x="26" y="74" width="416" height="196" viewBox="0 22 600 283" id="scr"><g id="fm"></g></svg><g id="fr"></g><g id="cm"></g><g id="se" pointer-events="none"></g><g id="bk" pointer-events="none"></g><g id="fx" pointer-events="none"></g><g id="fl" pointer-events="none"></g>');
    // the strip under the film: which of the three moments runs now
    function strip(m, u) { in28("fr", [0, 1, 2].map(function (i) { var x = 34 + i * 136, on = m === i; return R30(x, 280, 128, 24, 5, on ? "#FFE98A" : "#5B6B86", on ? "#fff" : "#14102A", 3) + (on ? R30(x + 5, 297, 118 * (u || 0) + 1, 4, 1, "#C7402B", "#C7402B", 1) : "") + [0, 1, 2].slice(0, i + 1).map(function (j) { return '<circle cx="' + (x + 64 + (j - i / 2) * 18) + '" cy="289" r="5.500" fill="' + (on ? "#1E2A4A" : "#AAB4C6") + '"/>'; }).join(""); }).join("")); }
    function cam(on) { in28("cm", '<g id="cb0" class="tapc" style="touch-action:manipulation">' + gAt(CX, CY, 1.02, cmr54(on, S.lock)) + hitAt(CX, CY - 4, 140, 130) + "</g>"); var e = $("cb0"); e.addEventListener("pointerdown", press); e.addEventListener("click", function () { if (!S.pd) press(); S.pd = 0; }); }
    function sent(on) { in28("se", gAt(250, 34, 1, (on ? '<g class="pop28">' : "<g>") + sen54(it.s === "The girls" ? "The girls" : it.s, it.v, it.r, 31, 478) + "</g>")); }
    // each moment three seconds, a black flap and a click between them, then the film runs back
    function film() {
      if (lp) lp.on = 0; M = -1; lp = lop54(function (g) { var t = g % (3 * LM + RW), m = t < 3 * LM ? Math.floor(t / LM) : 3, k; ms = t - m * LM;
        if (m !== M) { M = m; S.lock = m === 3; if (m < 3) { SFX.clk54(); in28("fm", R30(0, 0, 600, 330, 0, "#000", "#000", 1)); S.dk = 1; } else { SFX.rew54(); strip(-1); } cam(0); }
        if (m < 3) { if (S.dk && ms > 170) { S.dk = 0; in28("fm", flm54(it.id, m)); } strip(m, ms / LM); } else { k = 2 - Math.min(2, Math.floor(ms / 420)); if (S.rk !== k) { S.rk = k; in28("fm", stl54(flm54(it.id, k)) + '<path d="M0 70 H600 M0 150 H600 M0 240 H600"' + s19("#fff", 5) + "/>" + '<path d="M290 110 L200 165 L290 220Z M400 110 L310 165 L400 220Z" fill="#fff"' + s19("#14102A", 8) + "/>"); } } if (m < 3) S.rk = -1; });
    }
    function ask(q) { in28("fx", ""); S.lock = 0; sent(); film(); S.busy = false; sayAll((q || []).concat(["q4_" + it.id])); }
    function item() { it = R4[r]; miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); book54(12 + r); var q = first && !S.told ? ["i4"] : []; S.told = 1; ask(q); }
    function press(e) {
      if (e) { S.pd = 1; if (e.preventDefault) e.preventDefault(); } if (!can28(my, S)) return; var m = M, late = (FAST ? 1 : 1) * 400;
      if (ms < late && m > 0 && m - 1 === it.a) m--; // the picture has only just changed
      if (m > 2 || m < 0) { SFX.clk54(); return; }
      S.busy = true; hush(); note(""); if (lp) lp.on = 0; var ok = m === it.a; S.m = m; cam(1); strip(m, 1);
      if (ok) { S.over = true; mark(!miss, rcq54(it, "cp-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      in28("fm", stl54(flm54(it.id, m))); fla54(function () { cam(0); ok ? good4() : funny(m); });
    }
    function funny(m) { var H = stl54(flm54(it.id, m)) + fun54(it.id === "brush" && fun % 4 === 2 ? (fun++, 0) : fun++); in28("fx", R30(0, 0, 600, 330, 0, "#3B2F63") + '<g id="ph">' + pho54("fnp", H, 440) + "</g>"); pos40("ph", 300, 165, 1, -3); [SFX.boing, SFX.quack, SFX.boing, SFX.squ51][(fun - 1) % 4](); later(function () { say(wrong33("e4_" + it.id + "_" + m), function () { SFX.rew54(); ask(); }); }, T(1100)); }
    // the photo, then the three moments run as a flip book
    function good4() {
      SFX.chime(); in28("fx", '<g id="ph">' + pho54("okp", stl54(flm54(it.id, it.a)), 366) + "</g>"); pos40("ph", 234, 193, 1, -2); var end = both47(function () { keep(); }); say("q4_" + it.id, end);
      later(function () { var i = 0; (function f() { if (i > 8) return end(); in28("ph", pho54("okp", stl54(flm54(it.id, i % 3)), 366)); strip(i % 3, 1); if (i % 3 === 0) SFX.pag38(); i++; later(f, T(i % 3 === 0 ? 420 : 260)); })(); }, T(1300));
    }
    function keep() { fph54(stl54(flm54(it.id, it.a)), 234, 193, 366, 13 + r, function () { r++; if (r >= R4.length) return last(); item(); }); }
    function last() { r = 3; in28("se", ""); in28("cm", ""); in28("fx", cls54() + gAt(300, 176, 0.94, spr54(R4.map(function (q) { return stl54(flm54(q.id, q.a)); })))); SFX.fanfare(); confetti(40); say("fin4", function () { later(function () { clue31(3, function () { end54(done); }); }, T(400)); }); }
    pn31("<b>Listen! Press the camera at the right moment!</b>", "小电影有三个时刻：做之前、正在做、做完了。听句子，在对的时刻按下相机！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: [CX, CX, CX], Y: CY, O: ["0", "1", "2"], w: String(it.a), r: r, over: S.over, id: it.id, n: "q4_" + it.id, m: M, ms: ms }; };
    item();
  }
