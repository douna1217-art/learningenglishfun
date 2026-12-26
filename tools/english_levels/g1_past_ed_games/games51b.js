  // the beep of the shared sounds (if/walkie.js): f, start, length, kind, loudness
  function bz(f, at, len, type, vol) { var c = ac(), o, g, t; if (!c) return; t = c.currentTime + (at || 0); o = c.createOscillator(); g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.008, vol || 0.1, len || 0.1); o.start(t); o.stop(t + (len || 0.1) + 0.05); }
  SFX.fall47 = function () { for (var i = 0; i < 9; i++) beepX(900 - i * 85, i * 0.07, 0.08, "triangle"); };
  function both47(f) { var n = 0; return function () { if (++n === 2) f(); }; }
  function mix47(a, b, u) { return a + (b - a) * u; }

  function rcq51(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.ro.slice()), it.ra, it.vt); }
  // the sentence card, never wider than max; o: time, hide, end
  function sen51(s, v, r, fs, max, o) { o = Object.assign({}, o || {}); var W = function (f) { return wd20((o.time ? o.time + ", " : "") + s + " " + (o.hide ? "" : v + " ") + (r || "") + "!", f) + (o.hide ? f * (o.gap || 4) : 0) + f * 1.3; }; while (W(fs) > max) fs *= 0.98; o.fs = fs; return snt51(s, v, r, o); }
  // a plain word button, w wide
  function wbt51(t, on, w) { w = w || 176; return R30(-w / 2, -24, w, 58, 13, "#1E2A4A", "#1E2A4A", 3) + gAt(0, on ? 4 : 0, 1, R30(-w / 2, -30, w, 58, 13, on ? "#FFE98A" : "#fff", "#5B6B86", 5) + tt9(t, 0, 10, 31, K19, 800)); }
  function sz51(g, r) { return SZ51((g - 1) * 4 + r); }
  // Dino gets smaller before the child's eyes: f(size)
  function shr51(a, b, f, cb) { SFX.shr51(); run37(T(900), function (u) { f(mix47(a, b, es39(u)) + 0.1 * Math.sin(u * 18.8) * (1 - u)); }, function () { f(b); if (cb) cb(); }); }
  function fla51(cb) { SFX.cam51(); in28("fl", R30(0, 0, 600, 330, 0, "#fff", "#fff", 1)); later(function () { in28("fl", ""); if (cb) cb(); }, FAST ? 30 : 130); }
  // a new photo flies from (x, y) to its place (X, 8) on the line
  function fph51(P, x, y, X, Y, s, cb) { SFX.whoosh(); in28("fx", '<g id="ph">' + pht51("nph", P[1], { now: P[2] }) + "</g>"); run37(T(800), function (u) { var e = es39(u); pos40("ph", mix47(x, X, e), mix47(y, Y, e), mix47(1.5, s, e), 0); }, function () { in28("fx", ""); SFX.click(); cb(); }); }

  /* ================= game 1: Yesterday Lens. Four places in the garden; the lens shows if the action is over ================= */
  var XL51 = [34, 92, 508, 566], FR51 = ["Mia", "king", "farmer", "Ben"];
  function playG1(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, Q, z = sz51(1, r), PX = [103, 103, 497, 497], PY = [184, 314, 184, 314], miss = false;
    world('<g id="bg"></g><g id="dn" pointer-events="none"></g><g id="fr" pointer-events="none"></g><g id="pl"></g><g id="ln" pointer-events="none"></g><g id="wl" pointer-events="none"></g><g id="se" pointer-events="none"></g><g id="fx" pointer-events="none"></g><g id="fl" pointer-events="none"></g>');
    function by(q) { return 326 + (q - 1.6) * 46; }
    // Dino; o.lens: looks through the lens with one eye; o.on: something on the face
    function dino(o) { o = o || {}; S.o = o; var e = 12, k = 0.2; in28("dn", gAt(300, by(z), z, gAt(-96, 0, 0.5, cab51g(1)) + din51({ face: o.face, R: o.lens ? [e + 102 * k, -76 + 102 * k] : null }) + (o.lens ? gAt(e, -76, k, lns51("dl", 60, '<circle r="70" fill="#5CC48A"/><circle r="46" fill="#fff"' + s19("#14402A", 8) + '/><circle cx="4" r="27" fill="#1E2A4A"/><circle cx="-6" cy="-10" r="9" fill="#fff"/>', { now: 1 })) : "") + (o.on ? '<g class="pop28">' + o.on + "</g>" : ""))); }
    function friends(n) { in28("fr", FR51.slice(0, n).map(function (w, i) { return gAt([232, 276, 324, 368][i], 329, 0.6, '<g class="' + (i === S.nw ? "pop28" : "") + '">' + per48(w, i === S.nw ? { arm: "up" } : {}) + "</g>"); }).join("")); }
    function line(n) { in28("wl", wsl51(R1.slice(0, n).map(function (q) { return [q.ans, gAt(0, 40, 1, fil51(q.ans)), 0]; }), XL51, 0.36)); }
    function plc(k) { return k === "now" ? gAt(0, 0, 0.6, doi51(it.id)) : gAt(0, 0, 0.84, trc51(k)); }
    function places() { in28("pl", O.map(function (k, i) { return btn37g("pp" + i, gAt(PX[i], PY[i], 1, '<ellipse cy="1" rx="92" ry="9" fill="#86C06E"/>' + plc(k) + hitAt(0, -52, 188, 122))); }).join("")); O.forEach(function (k, i) { ends37("pp", i, go); }); }
    function sent() { in28("se", gAt(300, 30, 1, sen51(it.s, it.v, it.r, 28, 350))); }
    function ask(pre) { in28("ln", ""); in28("fx", ""); dino({ lens: 1 }); places(); sent(); S.busy = false; sayAll((pre || []).concat(["q1_" + it.id])); }
    function item(pan) {
      it = R1[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); var pre = first && !S.told ? ["i1"] : []; S.told = 1; S.nw = -1; friends(r); line(r);
      if (!pan) { in28("bg", gar51(r)); return ask(pre); }
      // the garden rolls on to the next corner
      in28("se", ""); in28("bg", '<g id="g0">' + gar51(r - 1) + '</g><g id="g1">' + gar51(r) + "</g>"); places(); dino(); SFX.whoosh(); run37(T(1000), function (u) { var e = es39(u); pos40("g0", -600 * e, 0); pos40("g1", 600 - 600 * e, 0); pos40("pl", 600 - 600 * e, 0); pos40("dn", 0, -9 * Math.abs(Math.sin(u * 12.6))); }, function () { pos40("dn", 0, 0); in28("bg", gar51(r)); ask(pre); });
    }
    function glass(x, y, s, h, now) { in28("ln", gAt(x, y, s, lns51("gl", 112, h, { now: now }))); }
    function film(k) { return '<rect x="-120" y="52" width="240" height="80" fill="#8FCB7A"/>' + gAt(0, 62, 0.74, k === "now" ? doi51(it.id) : fil51(k)); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var k = O[i], ok = k === it.ans, x = PX[i] < 300 ? 122 : 478, y = 190, now = k === "now"; SFX.click(); S.k = k; S.x = x;
      if (ok) { S.over = true; mark(!miss, rcq51(it, "yl-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      dino({ face: "" }); SFX.whoosh(); run37(T(550), function (u) { var e = es39(u); glass(mix47(331, x, e), mix47(by(z) - 76 * z, y, e), mix47(0.28, 1, e), "", 1); }, function () {
        glass(x, y, 1, film(k), now); if (now) SFX.pop39(); else SFX.cam51(); if (!ok) return wrong(k);
        if (k === "mud") SFX.squ51(); SFX.chime(); var end = both47(function () { keep(k); }); say("q1_" + it.id, end); later(end, T(2300)); });
    }
    // something flies out of the glass, right into Dino's face
    function wrong(k) {
      var B = { wash: hil48(74, 40), paint: splt51([[0, -14, "#3FB86A", 1.5]]), plant: gAt(-16, -4, 0.7, flr51("#FF7AB0", 0, 0, 1)) + gAt(16, -4, 0.7, flr51("#FFB02E", 0, 0, 1)), stomp: '<path d="M-34 0 Q-40 -26 -14 -28 Q4 -44 20 -28 Q42 -24 34 -2 Q30 18 12 10 Q4 24 -8 10 Q-30 18 -34 0Z" fill="#6B4A2A"' + s19("#3A2010", 4) + "/>", win: gAt(0, 6, 0.6, bal47()), rope: '<path d="M0 0 Q-16 -18 -34 0 Q-42 12 -52 0 M0 0 Q16 -18 34 0 Q42 12 52 0" fill="none"' + s19("#5A3410", 12) + '/><path d="M0 0 Q-16 -18 -34 0 Q-42 12 -52 0 M0 0 Q16 -18 34 0 Q42 12 52 0" fill="none"' + s19("#E2B06A", 6) + "/>", box: gAt(0, 0, 0.36, pic38("frog", { arm: "up" })), dog: hil48(74, 40), gate: splt51([[0, -14, "#3FB86A", 1.5]]), row: gAt(-16, -4, 0.7, flr51("#FF7AB0", 0, 0, 1)) + gAt(16, -4, 0.7, flr51("#FFB02E", 0, 0, 1)) }, q = k === "now" ? it.id : k, at = { wash: [0, -52], dog: [0, -52], paint: [0, -66], gate: [0, -66], stomp: [0, -66], plant: [0, -56], row: [0, -56], win: [0, -46], box: [0, -84], rope: [0, -60] }[q];
      later(function () { SFX.boing(); in28("fx", '<g id="bb">' + B[q] + "</g>"); run37(T(600), function (u) { pos40("bb", mix47(S.x, 300 + at[0] * z, u), mix47(190, by(z) + at[1] * z, u) - 70 * Math.sin(u * 3.14), mix47(0.7, z, u), q === "wash" || q === "dog" ? 0 : 360 * u); }, function () { SFX.spl34(); in28("fx", ""); dino({ face: "o", on: gAt(at[0], at[1], 1, B[q]) }); say(wrong33("e1_" + it.id + "_" + k), function () { SFX.whoosh(); ask(); }); }); }, T(1000));
    }
    // the film becomes a photo on the washing line, one more friend comes, and Dino gets smaller
    function keep(k) {
      fla51(function () { in28("ln", ""); fph51([k, gAt(0, 40, 1, fil51(k)), 0], S.x, 110, XL51[r], 8, 0.36, function () { line(r + 1); S.nw = r; friends(r + 1); SFX.cheer(); confetti(12); var a = z; shr51(a, sz51(1, r + 1), function (v) { z = v; dino({ face: "o" }); }, function () { r++; if (r >= R1.length) return last(); later(function () { item(1); }, T(500)); }); }); });
    }
    function last() { in28("pl", ""); in28("se", ""); dino({ lens: 1 }); SFX.fanfare(); confetti(40); say("fin1", function () { later(done, T(500)); }); }
    pn31("<b>Listen! Tap the right place!</b>", "听一听，把“昨天放大镜”放到对的地方！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: PX, Y: PY.map(function (v) { return v - 40; }), O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item();
  }

  /* ================= game 2: Time Cable Car. ed drives it to the gray valley of yesterday, without ed it goes to the valley of now ================= */
  var PS51 = ["wizard", "queen", "captain", "Grandma"], XM51 = [204, 268, 332, 396];
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, z = sz51(2, r), K = 0.62, X = [190, 410], Y = 297, C = { x: 300, y: 84 }, LX = 26, LY = 196, miss = false, O;
    world('<g id="bg">' + val51() + '</g><g id="wl"></g><g id="r0"></g><g id="vl"></g><g id="vr"></g><g id="ca"></g><g id="se"></g><g id="bs"></g><g id="fx" pointer-events="none"></g><g id="fl" pointer-events="none"></g>');
    function ropeY(x) { return 84 + Math.abs(x - 300) * 0.18; }
    // o: gray, beard, face, top (h stands on the roof), lit (little Dino sits inside)
    function car(x, y, o) { o = o || {}; C.x = x; C.y = y; var P = PS51.slice(0, r + 1).slice(-3); if (o.lit) P = P.concat(["Dino"]).slice(-3); in28("r0", '<path d="M0 138 L' + (x < 300 ? x + " " + y + " L300 84" : "300 84 L" + x + " " + y) + ' L600 138" fill="none"' + s19("#1E2A4A", 6) + "/>" + gAt(300, 84, 1, '<circle r="11" fill="#FFC93C"' + s19("#5A3410", 5) + "/>")); in28("ca", gAt(x, y, 0.8, (o.rot ? '<g transform="rotate(' + o.rot.toFixed(1) + ' 0 50)">' : "<g>") + (o.top ? gAt(0, 20, 1 / 0.8, o.top) : "") + car51(P, o) + "</g>")); }
    function ride(a, b, ms, o, cb) { SFX.chu50(); run37(ms, function (u) { var x = mix47(a, b, es39(u)); o.rot = 5 * Math.sin(u * 15) * (1 - u); car(x, ropeY(x), typeof o.f === "function" ? o.f(x) : o); }, cb); }
    function left(o) { o = o || {}; var d = it.s === "Dino"; in28("vl", '<g class="old51">' + (d || o.no ? "" : gAt(LX, LY, 0.45, din51({}))) + (d ? (o.no ? "" : gAt(100, 256, 1, act51g(it, 0.62))) : gAt(108, 258, 1, act51g(it, 0.62)) + "") + "</g>"); }
    function right(o) { o = o || {}; var d = it.s === "Dino", b = z * K; in28("vr", gAt(410, 262, 0.42 * z / 1.8, msh51g(1)) + (d ? (o.no ? "" : gAt(505, 256, 1, act51g(it, b))) : (o.no ? "" : gAt(540, 260, b, din51({ face: o.face }))) + gAt(490, 258, 1, act51g(it, b)))); }
    function line(n) { in28("wl", '<path d="M170 262 V190 M430 262 V190"' + s19("#5A3410", 8) + "/>" + gAt(170, 190, 1, lin51(0, 260)) + R2.slice(0, n).map(function (q, i) { return gAt(XM51[i], 198, 0.38, pht51("w2" + i, pic(q), { now: q.t === "Now" })); }).join("")); }
    function pic(q) { return q.id === "cart" ? gAt(6, 40, 0.98, gir51g()) : q.id === "dog" ? gAt(0, 40, 0.98, doi51("wash")) : gAt(0, 36, 1.3, act51(q.id === "drum" ? "play" : "kick")); }
    function sent(w) { in28("se", gAt(300, 33, 1, (w ? '<g class="pop28">' : "<g>") + sen51(it.s, w || it.v, it.r, 31, 580, { time: it.t, hide: w ? 0 : 1, gap: 4 }) + "</g>")); }
    function keys(k) { in28("bs", O.map(function (p, i) { return btn40("cw" + i, X[i], Y, wbt51(p, k === i, 190), 200, 84); }).join("")); O.forEach(function (p, i) { ends37("cw", i, go); }); }
    function ask(q) { in28("fx", ""); left(); right(); car(300, 84); sent(); keys(); S.busy = false; sayAll((q || []).concat(["q2_" + it.id])); }
    function item() { it = R2[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); line(r); var q = first && !S.told ? ["i2"] : []; S.told = 1; ask(q); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans, past = p === it.v; keys(i); SFX.pop39(); if (ok) sent(p); // a wrong word never joins the sentence
     
      if (ok) { S.over = true; mark(!miss, rcq51(it, "tc-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      var end = ok ? both47(next) : null; if (ok) say("a2_" + it.id, end);
      ride(300, past ? 205 : 395, T(1000), { f: function (x) { return { gray: past && x < 252, beard: past && !ok && x < 240, face: past && !ok && x < 240 ? "o" : "", rot: 4 * Math.sin(x * 0.12) }; } }, function () { ok ? (past ? fetch(end) : shoot(end)) : past ? beard() : big(); });
    }
    // little Dino hops into the car and comes along over the mountain
    function fetch(end) {
      var d = it.s === "Dino", x0 = d ? 100 : LX, y0 = d ? 258 : LY; SFX.boing(); later(function () { left({ no: 1 }); in28("fx", '<g class="old51"><g id="ld">' + din51({ L: [-44, -62], R: [42, -62] }) + "</g></g>"); run37(T(700), function (u) { pos40("ld", mix47(x0, 205, u), mix47(y0, 160, u) - 80 * Math.sin(u * 3.14), mix47(d ? 0.62 : 0.45, 0.3, u)); }, function () { in28("fx", ""); SFX.pop39(); ride(205, 300, T(1000), { f: function (x) { return { lit: 1, gray: x < 252, rot: 4 * Math.sin(x * 0.12) }; } }, function () { photo(end, { lit: 1 }); }); }); }, T(d ? 900 : 1200));
    }
    function shoot(end) { SFX.cheer(); later(function () { photo(end, {}); }, T(1100)); }
    function photo(end, o) { fla51(function () { fph51([it.id, pic(it), it.t === "Now"], C.x, 110, XM51[r], 198, 0.38, function () { line(r + 1); confetti(12); if (C.x !== 300) ride(C.x, 300, T(700), {}, function () { less(end); }); else less(end); }); }); }
    function less(end) { var a = z; shr51(a, sz51(2, r + 1), function (v) { z = v; right({ face: "o" }); }, end); }
    // big Dino wants a ride, too: the rope bends down to the ground and shoots the car away
    function big() {
      var h = function () { return gAt(0, 0, z * K, din51({ L: [-44, -62], R: [42, -62], face: "o" })); }, x0 = it.s === "Dino" ? 505 : 540; SFX.boing(); right({ no: 1 }); in28("fx", '<g id="bd">' + h() + "</g>");
      run37(T(700), function (u) { pos40("bd", mix47(x0, 395, u), mix47(262, 116, u) - 50 * Math.sin(u * 3.14)); }, function () { in28("fx", ""); SFX.kick40(); run37(T(800), function (u) { car(395, mix47(ropeY(395), 190, es39(u)), { top: h(), face: "o" }); }, function () { SFX.bang40(); car(395, 190, { top: h(), face: "o" }); in28("fx", gAt(395, 262, 0.8, dust38(0, 0, 1))); later(function () {
        SFX.spr51(); in28("fx", '<g id="bd">' + h() + "</g>"); run37(T(900), function (u) { car(mix47(395, 120, u), 190 - 380 * u, { face: "o", rot: 400 * u }); in28("r0", '<path d="M0 138 L300 84 L600 138" fill="none"' + s19("#1E2A4A", 6) + "/>"); pos40("bd", mix47(395, x0, u), mix47(206, 262, u) - 70 * Math.sin(u * 3.14)); }, function () { in28("fx", ""); right({ face: "o" }); tell(); }); }, T(500)); }); });
    }
    // everybody in the car is suddenly old and gray
    function beard() { SFX.rewind ? SFX.rewind() : SFX.yawn34(); car(205, ropeY(205), { gray: 1, beard: 1, face: "o" }); in28("fx", gAt(205, ropeY(205), 1.9, '<g class="old51"><g class="pop28"><circle cy="34" r="33" fill="#D5DADF"' + s19("#5B6472", 4) + "/>" + '<svg x="-30" y="4" width="60" height="60" viewBox="-30 -30 60 60">' + hed51(PS51[r], 0, 42, 0.72, { beard: 1 }) + "</svg></g></g>")); later(tell, T(1500)); }
    function tell() { say(wrong33("e2_" + it.id), function () { in28("fx", ""); if (C.x !== 300 && C.y > 0) ride(C.x, 300, T(600), {}, function () { ask(); }); else { SFX.whoosh(); ask(); } }); }
    function next() { r++; if (r >= R2.length) return last(); item(); }
    function last() { in28("se", ""); in28("bs", ""); r = 3; it = R2[0]; in28("vl", '<g class="old51">' + gAt(100, 262, 0.62, din51({ L: [-44, -62], R: [42, -62] })) + "</g>"); in28("vr", gAt(500, 262, z * K, din51({ L: [-44, -62], R: [42, -62] }))); SFX.fanfare(); confetti(40); ride(395, 205, T(1800), {}, null); say("fin2", function () { later(done, T(500)); }); }
    pn31("<b>Choose the word! It drives the cable car!</b>", "选一个词！你选的词会开动缆车：去昨天，还是去现在？", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    item();
  }

  /* ================= game 3: Memory Cloud. The cloud plays exactly the verb; only one explains the trace ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, z = sz51(3, r), X = [104, 300, 496], Y = 292, GY = 262, H = [0, 1, 2, 3, 4], FX = [418, 459, 500, 541, 580], WP = [[506, 64], [566, 64], [506, 118], [566, 118]], CX = 334, CY = 122, miss = false;
    world('<g id="bg">' + gde51(r) + '</g><g id="wl"></g><g id="dn"></g><g id="cl"></g><g id="tr"></g><g id="fr"></g><g id="se"></g><g id="bs"></g><g id="fx" pointer-events="none"></g><g id="fl" pointer-events="none"></g>');
    function dino(f, o) { in28("dn", gAt(30, GY - 4, 0.36 * z, msh51g(1)) + gAt(104, GY + 6, z, din51(Object.assign({ face: f, L: [-30, -30], R: [16, -44] }, o || {})))); }
    function cloud(h) { in28("cl", '<g id="cc">' + [[196, 92, 9], [180, 82, 6]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="#fff"' + s19("#5B6B86", 4) + "/>"; }).join("") + gAt(CX, CY, 0.88, clo51(h || tt9("?", 0, 34, 100, "#8A94A6", 800))) + "</g>"); }
    function friends(hats) { in28("fr", FH51.map(function (q, i) { return gAt(FX[i], GY, 0.6, nak49(q[0], { face: hats ? "o" : "" })+ (hats ? "" : gAt(0, hpl51(i), 0.94, hat49(FH51[H[i]][1])))); }).join("")); }
    function line(n) { in28("wl", [60, 114].map(function (y) { return gAt(470, y, 1, lin51(0, 140)); }).join("") + R3.slice(0, n).map(function (q, i) { return gAt(WP[i][0], WP[i][1], 0.36, pht51("w3" + i, gAt(0, 40, 1, clm51(q.id, q.ans)), {})); }).join("")); }
    function sent(w) { in28("se", gAt(300, 30, 1, (w ? '<g class="pop28">' : "<g>") + sen51("Dino", w || "planted", it.r, 30, 580, { time: "Yesterday", hide: w ? 0 : 1, gap: 4.6 }) + "</g>")); }
    function keys(k) { in28("bs", O.map(function (p, i) { return k === i ? "" : btn40("mc" + i, X[i], Y, '<g class="flt51" style="animation-delay:-' + i * 0.5 + 's">' + gAt(0, 0, 0.94, cwd51(p)) + "</g>", 188, 76); }).join("")); O.forEach(function (p, i) { ends37("mc", i, go); }); }
    function ask(q) { in28("fx", ""); in28("tr", (it.id === "ball" ? gAt(276, GY + 4, 0.54, gtr51("ball")) : gAt(292, GY - 4, 0.86, gtr51(it.id)))); dino(); cloud(); friends(); sent(); keys(); S.busy = false; sayAll((q || []).concat(["q3_" + it.id])); }
    function item() { it = R3[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; in28("bg", gde51(r)); title(GAMES[2], (r + 1) + " / " + R3.length); note(""); line(r); var q = first && !S.told ? ["i3"] : []; S.told = 1; ask(q); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans; keys(i); SFX.pop39(); sent(p);
      if (ok) { S.over = true; mark(!miss, rcq51(it, "mc-")); ok31("<b>" + it.vt + "</b>"); } else miss = true; var end = ok ? both47(function () { keep(); }) : null; if (ok) say("a3_" + it.id, end);
      in28("fx", '<g id="wf">' + cwd51(p, 1) + "</g>"); run37(T(500), function (u) { pos40("wf", mix47(X[i], CX, u), mix47(Y, CY, u), 1 - 0.6 * u); }, function () { in28("fx", ""); SFX.bub48 ? SFX.bub48() : SFX.chime(); cloud('<g class="pop28">' + (ok ? '<g class="old51">' : "<g>") + gAt(0, 56, 0.86, clm51(it.id, p)) + "</g></g>"); dino(ok ? "o" : "");
        if (ok) { SFX.chime(); sparkle(CX, CY, true); later(end, T(2300)); } else later(function () { sneeze(p); }, T(1500)); });
    }
    // the nose tickles, a storm of a sneeze: all the hats fly off and land on the wrong heads
    function sneeze(p) {
      dino("sleep", { R: [6, -62] }); SFX.snz51(); in28("fx", gAt(150, 150, 0.7, '<g class="shv40">' + flr51("#FF7AB0", 0, 0, 1) + "</g>")); later(function () {
        SFX.wnd50(); dino("o"); friends(1); var A = H.map(function (h, i) { return [FX[i], GY + hpl51(i) * 0.6, h]; }); H = H.map(function (h, i) { return H[(i + 1) % 5]; });
        in28("fx", '<g class="pop28">' + gAt(210, 214, 1, '<path d="M-20 0 H60 M-10 -22 H90 M0 22 H84"' + s19("#fff", 9) + "/>") + tt9("Achoo!", 250, 186, 40, "#C7302B", 800) + "</g>" + H.map(function (h) { return '<g id="ht' + h + '">' + hat49(FH51[h][1]) + "</g>"; }).join(""));
        run37(T(1500), function (u) { pos40("cc", 700 * Math.max(0, u * 1.5 - 0.1) * u, -40 * u); H.forEach(function (h, i) { var a = A.filter(function (q) { return q[2] === h; })[0]; pos40("ht" + h, mix47(a[0], FX[i], u), mix47(a[1], GY + hpl51(i) * 0.6, u) - (110 + 14 * h) * Math.sin(u * 3.14), 0.56, 720 * es39(u)); }); }, function () { in28("cl", ""); in28("fx", ""); SFX.plop34(); friends(); dino("o"); say(wrong33("e3_" + it.id + "_" + p), function () { SFX.whoosh(); ask(); }); });
      }, T(700));
    }
    function keep() {
      fla51(function () { cloud(); fph51([it.id, gAt(0, 40, 1, clm51(it.id, it.ans)), 0], CX, 60, WP[r][0], WP[r][1], 0.36, function () { line(r + 1); confetti(12); H = [0, 1, 2, 3, 4]; friends(); SFX.cheer(); var a = z; shr51(a, sz51(3, r + 1), function (v) { z = v; dino("o"); }, function () { r++; if (r >= R3.length) return last(); later(item, T(400)); }); }); });
    }
    function last() { ["se", "bs", "tr", "cl"].forEach(function (k) { in28(k, ""); }); dino("", { L: [-44, -62], R: [42, -62] }); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(500)); }); }
    pn31("<b>Look at the picture! Which word fits?</b>", "看看地上留下了什么。昨天小恐龙做了什么？点一朵小云！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }

  /* ================= game 4: Party Street. Thick doors: only the sentence tells if it is still going on ================= */
  var FS51 = ["Grandpa", "Dad", "Mom", "wizard"];
  function playG4(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, z = sz51(4, r), X = [190, 410], Y = 293, GY = 262, DX = 372, miss = false;
    world('<g id="st"><g id="bg"></g><g id="ha"></g><g id="fr"></g><g id="ms"></g><g id="dn"></g></g><g id="in"></g><g id="dr"></g><g id="wl"></g><g id="se"></g><g id="bs"></g><g id="fx" pointer-events="none"></g><g id="fl" pointer-events="none"></g>');
    function dino(x, h, f) { S.dx = x; in28("dn", gAt(x, GY + 4, z, din51({ face: f, R: h ? [40, -46] : null })) + (h ? gAt(x + 40 * z, GY + 4 - 46 * z, 1, hld(h)) : "")); }
    // long things are held upright, the others hang from the hand
    function hld(k) { return k === "sponge" || k === "ring" || k === "drum" ? thn51(k) : k === "bucket" ? gAt(0, 38, 1, thn51(k)) : thn51(k); }
    function friends(n) { in28("fr", FS51.slice(0, n).map(function (w, i) { return gAt([536, 572, 552, 590][i], [250, 256, 266, 270][i], 0.66, '<g class="' + (i % 2 ? "bobp34" : "") + '">' + per48(w) + "</g>"); }).join("")); }
    function pic(q) { return q.id === "band" ? gAt(-84, 40, 1, ban51("still")) : q.id === "king" ? gAt(60, 40, 1.1, pan51()) + gAt(-50, 40, 1.1, chf47(per48("king", { R: [44, -78] }))) + '<path d="M0 -46 L62 -50"' + s19("#5A3410", 8) + "/>" : q.id === "girls" ? gAt(0, -40, 1, pct51(0, 0, 1)) + gAt(-108, 44, 1, per48("Mia", { R: [44, -80] })) + gAt(108, 44, 1, per48("Kim", { L: [-44, -80] })) + gAt(-64, -36, 0.9, brt51(brs51("#E5486A"))) + gAt(64, -36, 0.9, brt51(brs51("#2F6FD6"), -58)) : '<ellipse cy="44" rx="160" ry="30" fill="#5BBDEB"/>' + [-90, 0, 90].map(function (x) { return gAt(x, 40, 1, pic38("duck", { arm: "up" })); }).join("") + drp51([[-130, -50], [-45, -80], [45, -80], [130, -50]]); }
    function line(n) { in28("wl", wsl51(R4.slice(0, n).map(function (q) { return ["d" + q.id, pic(q), !q.over]; }), XL51, 0.36)); }
    function sent(inside) { in28("se", (inside ? "" : '<path d="M246 40 L254 176 L286 40Z" fill="#fff"' + s19("#5B6B86", 5) + "/>") + gAt(300, 32, 1, snt51(it.s, it.over ? it.v : it.w, "", { fs: 32 }))); }
    function itm(k) { return gAt(0, 0, 0.92, k === "broom" || k === "mop" ? gAt(0, 0, 0.72, brt51(thn51(k), 72)) : k === "spoon" ? brt51(thn51(k), 72) : k === "drum" ? gAt(0, 2, 0.8, thn51(k)) : k === "ring" ? gAt(0, 0, 0.62, thn51(k)) : k === "bucket" ? gAt(0, 2, 0.74, thn51(k)) : k === "brush" ? brt51(thn51(k), 66) : gAt(0, 6, 0.95, thn51(k))); }
    function keys(k) { in28("bs", O.map(function (p, i) { return k === i ? "" : btn40("ps" + i, X[i], Y, R30(-88, -32, 176, 70, 15, "#1B1440", "#1B1440", 3) + R30(-88, -37, 176, 70, 15, "#fff", "#FFC93C", 5) + itm(p), 188, 84); }).join("")); O.forEach(function (p, i) { ends37("ps", i, go); }); }
    function mouse() { in28("ms", gAt(258, GY - 2, 0.66, mou51())); }
    function ask(q) { in28("fx", ""); in28("in", ""); in28("dr", ""); mouse(); dino(110); sent(); keys(); S.busy = false; sayAll((q || []).concat(["q4_" + it.id])); }
    function item(pan) {
      it = R4[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); line(r); friends(r); var q = first && !S.told ? ["i4"] : []; S.told = 1; in28("in", ""); in28("dr", ""); in28("bg", str51(r));
      if (!pan) { in28("ha", gAt(DX, GY, 1, hal51(r))); return ask(q); }
      in28("se", ""); in28("ms", ""); in28("ha", '<g id="h0">' + gAt(DX, GY, 1, hal51(r - 1)) + '</g><g id="h1">' + gAt(DX, GY, 1, hal51(r)) + "</g>"); SFX.stp50(); run37(T(1100), function (u) { var e = es39(u); pos40("h0", -620 * e, 0); pos40("h1", 620 - 620 * e, 0); dino(110); pos40("dn", 0, -7 * Math.abs(Math.sin(u * 12.6))); }, function () { pos40("dn", 0, 0); ask(q); });
    }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans; keys(i); SFX.pop39();
      if (ok) { S.over = true; mark(!miss, rcq51(it, "ps-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      in28("fx", '<g id="tf">' + itm(p) + "</g>"); run37(T(450), function (u) { pos40("tf", mix47(X[i], 110 + 40 * z, u), mix47(Y, GY - 46 * z, u) - 30 * Math.sin(u * 3.14)); }, function () { in28("fx", ""); SFX.stp50(); in28("bs", ""); sent(1); run37(T(900), function (u) { dino(mix47(110, 262, u), p); pos40("dn", 0, -6 * Math.abs(Math.sin(u * 15))); }, function () { SFX.knk50(); later(function () { open(p, ok); }, T(450)); }); });
    }
    // the thick door opens as wide as the stage, and now everybody hears what is inside
    function open(p, ok) {
      SFX.shut38(); sent(1); in28("in", ins51(r, ok ? "ok" : "no", z)); var d = function (s) { return R30(s < 0 ? 0 : 300, 0, 300, 330, 0, "#8A4B2E", "#3A2010", 8) + [40, 180].map(function (y) { return R30((s < 0 ? 0 : 300) + 50, y, 200, 110, 5, "#A8623C", "#3A2010", 6); }).join("") + '<circle cx="' + (300 + s * 24) + '" cy="165" r="13" fill="#FFD84D"' + s19("#5A3410", 5) + "/>"; };
      in28("dr", '<g id="d0">' + d(-1) + '</g><g id="d1">' + d(1) + "</g>"); run37(T(700), function (u) { pos40("d0", -310 * u * u, 0); pos40("d1", 310 * u * u, 0); }, function () { in28("dr", ""); sound(ok);
        if (ok) { SFX.cheer(); confetti(12); var end = both47(function () { keep(); }); say("q4_" + it.id, end); return later(end, T(3000)); }
        if (!it.over) S.fly = 1; later(function () { say(wrong33("e4_" + it.id), function () { in28("in", ""); dino(110); SFX.whoosh(); ask(); }); }, T(it.over ? 1900 : 1500)); });
    }
    function sound(ok) { if (it.id === "band") return ok ? SFX.ban51() : (SFX.ban51n(), SFX.whoosh()); if (it.id === "ducks") { if (ok) { SFX.spl50(); SFX.quack(); later(function () { SFX.spl50(); }, T(700)); } else SFX.quack(); return; } if (ok) return it.id === "king" ? SFX.bub48() : SFX.wat48(); SFX.crk51(); }
    function keep() { fla51(function () { fph51([it.id, pic(it), !it.over], 300, 90, XL51[r], 8, 0.36, function () { line(r + 1); in28("in", ""); mouse(); dino(110, "", "o"); sent(1); in28("se", ""); friends(r + 1); SFX.cheer(); var a = z; shr51(a, sz51(4, r + 1), function (v) { z = v; dino(110, "", "o"); }, function () { r++; if (r >= R4.length) return last(); later(function () { item(1); }, T(300)); }); }); }); }
    function last() { r = 3; SFX.fanfare(); confetti(40); dino(110); say("fin4", function () { later(function () { clue31(3, function () { end51(done); }); }, T(400)); }); }
    pn31("<b>Read! What does Dino need?</b>", "门太厚，听不到里面的声音！读一读气泡：还没结束，就带上东西去一起玩；已经结束了，就带上东西去打扫。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q4_" + it.id }; };
    item();
  }
  SFX.ban51n = function () { [72, 71, 67, 60, 55, 48].forEach(function (m, i) { bz(440 * Math.pow(2, (m - 69) / 12), i * 0.12, 0.14, "square", 0.06); }); };
