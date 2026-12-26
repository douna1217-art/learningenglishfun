  // the beep of the shared sounds (if/walkie.js): f, start, length, kind, loudness
  function bz(f, at, len, type, vol) { var c = ac(), o, g, t; if (!c) return; t = c.currentTime + (at || 0); o = c.createOscillator(); g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.008, vol || 0.1, len || 0.1); o.start(t); o.stop(t + (len || 0.1) + 0.05); }
  SFX.fall47 = function () { for (var i = 0; i < 9; i++) beepX(900 - i * 85, i * 0.07, 0.08, "triangle"); };
  function both47(f) { var n = 0; return function () { if (++n === 2) f(); }; }
  function mix47(a, b, u) { return a + (b - a) * u; }

  /* ================= game 1: Hat Catapult. The word says who owns the hat; the hat flies onto the head the child taps and stays there ================= */
  function playG1(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, L, X = [240, 332, 432, 538], Y = 130, WY = 196, GY = 318, CX = 100, CY = 302, miss = false, W = [], won = [];
    world('<g id="bg">' + wal49() + '</g><g id="wl"></g><g id="gr"></g><g id="ct"></g><g id="se"></g><g id="fx" pointer-events="none"></g>');
    // who stands on the wall now: the owners of the rounds before are down in the street with their hats
    function setup() { W = ["king", "queen", "ducks", "car"]; won = []; R1.slice(0, r).forEach(function (q) { fill(q); }); }
    function fill(q) { var i = W.indexOf(q.P[0]); won.push([q.P[0], i]); W[i] = q.nw; }
    function sz(w) { return w === "ducks" ? 0.72 : w === "car" || w === "bike" ? 0.86 : 0.84; }
    function wall(hat, k, face) { in28("wl", W.map(function (w, i) { return !w ? "" : btn40("ow" + i, X[i], Y, gAt(0, WY - Y, sz(w), fig49(w, w === hat ? k : "", w === hat && w !== "ducks" ? { face: face } : {})), 96, 136); }).join("")); W.forEach(function (w, i) { ends37("ow", i, go); }); }
    function ground(h) { in28("gr", won.map(function (q) { return gAt(X[q[1]], GY, sz(q[0]) * 0.8, h ? '<g class="bobp34">' + fig49(q[0], HW49[q[0]], { arm: "up" }) + "</g>" : fig49(q[0], HW49[q[0]], {})); }).join("")); }
    function cat(a, on) { in28("ct", gAt(CX, CY, 0.94, cat49(a, on ? bdl49() : ""))); }
    function sent() { in28("se", gAt(116, 38, 1, pos49(it.p, it.th, { fs: 33, end: "!" }))); }
    function ask(pre) { wall(); cat(-14, 1); sent(); S.busy = false; sayAll((pre || []).concat(["q1_" + it.id])); }
    function item() { it = R1[r]; O = W.map(function (w) { var k = it.P.indexOf(w); return w === it.P[0] ? it.ans : k < 0 ? "" : it.opts[k]; }); miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); ground(); var pre = first && !S.told ? ["i1"] : []; S.told = 1; ask(pre); }
    function hx(i) { return [X[i], WY + top49(W[i]) * sz(W[i])]; }
    function hsz(w) { return sz(w) * (w === "car" ? 0.8 : w === "bike" ? 0.76 : 0.94); }
    function shoot(i, cb) {
      SFX.flg49(); run37(T(230), function (u) { cat(-14 + 92 * u * u, u < 0.8); }, function () { cat(78); SFX.whoosh(); var a = [CX - 18, CY - 130], b = hx(i), th = it.h === "three" && W[i] === "ducks"; in28("fx", '<g id="ht">' + (th ? CC49.map(function (c, k) { return '<g id="h' + k + '">' + con49(c) + "</g>"; }).join("") : hh49(it.h)) + "</g>");
        run37(T(800), function (u) { var y = mix47(a[1], b[1], u) - 96 * Math.sin(u * 3.14); pos40("ht", mix47(a[0], b[0], u), y, mix47(0.6, hsz(W[i]), u), 720 * (1 - u) * (th ? 0 : 1)); if (th) [0, 1, 2].forEach(function (k) { pos40("h" + k, [-46, 46, 0][k] * 0.8 * u, -26 * u + (k === 2 ? 6 : 0), 0.8, 360 * (1 - u)); }); }, function () { in28("fx", ""); cb(); }); });
    }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = W[i], ok = w === it.P[0];
      if (ok) { S.over = true; mark(!miss, rcq31(it, "hc-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      shoot(i, function () {
        SFX.kick40(); wall(w, it.h, ok ? "" : "o");
        if (!ok) { SFX.boing(); run37(T(900), function (u) { var e = $("ow" + i + "b"); if (e) e.setAttribute("transform", "rotate(" + (5 * Math.sin(u * 25) * (1 - u)).toFixed(1) + " " + X[i] + " " + WY + ")"); }, function () { say(wrong33("e1_" + it.id + "_" + w), function () { back(i); }); }); return; }
        SFX.cheer(); confetti(14); sparkle(X[i], 70, true); var end = both47(function () { down(i); }); say("q1_" + it.id, end); later(end, T(1500));
      });
    }
    // the wrong head: the hat jumps back into the catapult
    function back(i) { var a = hx(i); wall(); SFX.boing(); in28("fx", '<g id="ht">' + hh49(it.h) + "</g>"); run37(T(700), function (u) { pos40("ht", mix47(a[0], CX - 74, u), mix47(a[1], CY - 44, u) - 90 * Math.sin(u * 3.14), 0.8, -360 * u); cat(78 - 92 * u); }, function () { in28("fx", ""); SFX.plop34(); ask(); }); }
    // the owner hops down into the street with the hat; somebody else takes the place on the wall
    function down(i) {
      var q = it, w = W[i], h = fig49(w, q.h, {}), s = sz(w); W[i] = ""; wall(); in28("fx", '<g id="dn">' + h + "</g>"); SFX.boing();
      run37(T(600), function (u) { pos40("dn", X[i], mix47(WY, GY, u * u) - 40 * Math.sin(u * 3.14), s * mix47(1, 0.8, u)); }, function () { won.push([w, i]); ground(); W[i] = q.nw; r++; if (r >= R1.length) return last(); wall(); SFX.pop39(); item(); });
    }
    function last() { W = ["", "", "", ""]; wall(); cat(78); in28("se", ""); in28("fx", ""); ground(1); SFX.fanfare(); confetti(40); say("fin1", function () { later(done, T(500)); }); }
    pn31("<b>Whose hat flies? Tap the owner!</b>", "听一听：帽子是谁的？点主人！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: X.filter(function (x, i) { return W[i]; }), Y: Y, O: O.filter(function (x) { return x; }), w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    setup(); item();
  }

  /* ================= game 2: Magic Door Signs. The word on the sign changes the house ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [150, 300, 450], Y = 289, FY = 240, HX = 420, OX = 164, HS = 1.08, miss = false;
    world('<g id="bg">' + rdt49("", 236) + '</g><g id="hs"></g><g id="ow"></g><g id="se"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>');
    in28("bg", rdt49()); function gr(w) { return w === "car"; }
    function kk(p) { return p ? p.toLowerCase() : ""; }
    function pre(d) { return r ? gAt(HX - 540 + (d || 0), FY, HS, hou49(kk(R2[r - 1].ans), { g: gr(R2[r - 1].w) })) : ""; }
    function house(k, o) { o = o || {}; in28("hs", (o.old ? pre() : "") + gAt(HX, FY, HS, '<g id="hg">' + hou49(k, { g: gr(it.w), open: o.open }) + "</g>")); }
    function owner(o) { in28("ow", '<g id="og">' + fig49(it.w, HW49[it.w], o || {}) + "</g>"); pos40("og", OX, FY, os()); }
    function os() { return it.w === "ducks" ? 0.86 : it.w === "car" ? 1.05 : 0.98; }
    function sign(p) { in28("se", '<path d="M146 -4 V20 M286 -4 V20"' + s19("#5A3410", 5) + "/>" + gAt(216, 38, 1, (p ? '<g class="pop28">' : "<g>") + pos49(p || "His", it.th, { fs: 36, end: "!", hide: p ? 0 : 1 }) + "</g>")); }
    function keys(k) { in28("bs", O.map(function (p, i) { return btn40("wb" + i, X[i], Y, wbt49(p, k === i), 130, 80); }).join("")); O.forEach(function (p, i) { ends37("wb", i, go); }); }
    function ask(q) { house(""); owner(); sign(); keys(); S.busy = false; sayAll((q || []).concat(["q2_" + it.id])); }
    function item() { it = R2[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fx", ""); var q = first && !S.told ? ["i2"] : []; S.told = 1; ask(q); }
    function grow(k, cb) { SFX.zap20(); var d = 0; run37(T(620), function (u) { if (u > 0.45 && !d) { d = 1; house(k); } var z = 1 + 0.16 * Math.sin(u * 3.14 * 3) * (1 - u); $("hg").setAttribute("transform", "scale(" + (2 - z).toFixed(3) + " " + z.toFixed(3) + ")"); }, cb); }
    function walk(x, s, ms, cb) { var x0 = OX, n = 0; SFX.tip49(); run37(ms, function (u) { pos40("og", mix47(x0, x, u), FY - (it.w === "car" ? 0 : 7 * Math.abs(Math.sin(u * 15))), mix47(os(), s, u), it.w === "car" ? 0 : 4 * Math.sin(u * 15)); }, cb); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans; keys(i); SFX.pop39(); sign(p);
      if (ok) { S.over = true; mark(!miss, rcq31(it, "ds-")); ok31("<b>" + it.vt + "</b>"); var end = both47(next); say("a2_" + it.id, end); return grow(kk(p), function () { house(kk(p), { open: 1 }); walk(HX + (it.w === "ducks" ? 0 : 1), it.w === "ducks" ? 0.52 : it.w === "car" ? 0.6 : 0.44, T(1100), function () { SFX.cheer(); SFX.chime(); confetti(14); owner2(); later(end, T(900)); }); }); }
      miss = true; grow(kk(p), function () { house(kk(p), { open: 1 }); walk(it.w === "ducks" || it.w === "car" ? 270 : 300, os(), T(700), function () { slam(p); }); });
    }
    function owner2() { in28("ow", it.w === "ducks" ? [0, 1, 2].map(function (k) { return gAt(HX - 47 + k * 47, FY, 0.42, pic38("duck", { arm: "up" }) + gAt(0, -83, 0.8, con49(CC49[k]))); }).join("") : gAt(HX, FY, it.w === "ducks" ? 0.52 : it.w === "car" ? 0.6 : 0.44, fig49(it.w, HW49[it.w], it.w === "car" ? {} : { arm: "up" }))); }
    // it is somebody else's house: the door shuts in front of the nose
    function slam(p) {
      house(kk(p)); SFX.shut38(); SFX.boing(); var x0 = it.w === "ducks" || it.w === "car" ? 270 : 300; in28("ow", '<g id="og">' + fig49(it.w, HW49[it.w], { face: "o" }) + "</g>"); in28("fx", gAt(x0 + 34, 150, 1, '<g class="pop28">' + star31(0, 0, 30, "#FFD84D", "#C9562E") + "</g>"));
      run37(T(700), function (u) { pos40("og", mix47(x0, OX, es39(u)), FY - 26 * Math.sin(u * 3.14), os(), -12 * Math.sin(u * 3.14)); $("hg").setAttribute("transform", "rotate(" + (2 * Math.sin(u * 30) * (1 - u)).toFixed(1) + ")"); }, function () { in28("fx", ""); say(wrong33("e2_" + it.id + "_" + p), function () { SFX.boing(); ask(); }); });
    }
    // the street goes on to the next plain house
    function next() {
      r++; if (r >= R2.length) return last(); var a = $("hs").innerHTML + $("ow").innerHTML; it = R2[r]; in28("se", ""); in28("bs", ""); in28("ow", ""); SFX.whoosh(); in28("hs", '<g id="pn">' + a + gAt(HX + 540, FY, HS, hou49("", { g: gr(it.w) })) + gAt(OX + 540, FY, os(), fig49(it.w, HW49[it.w], {})) + "</g>"); run37(T(900), function (u) { pos40("pn", -540 * es39(u), 0, 1); }, item);
    }
    function last() { ["se", "bs", "ow"].forEach(function (k) { in28(k, ""); }); in28("hs", '<g class="pop28">' + stt49(238, 0.86) + "</g>" + ["king", "ducks", "queen", "car"].map(function (w, i) { return gAt(80 + i * 147, 318, w === "car" ? 0.72 : 0.62, '<g class="bobp34">' + fig49(w, HW49[w], { arm: "up" }) + "</g>"); }).join("")); SFX.fanfare(); confetti(40); say("fin2", function () { later(done, T(500)); }); }
    pn31("<b>Which word fits?</b>", "谁站在门前？给门牌选一个词！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    item();
  }

  /* ================= game 3: Pizza Drone. The red light and the waves show who speaks, the slip shows who gets the pizza; the drone flies where the word says ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O = ["My", "Your", "Our"], X = [160, 300, 440], Y = 289, PX = { Kim: 82, Ben: 518 }, FY = 252, SZ = 1.02, DX = 300, DY = 40, miss = false;
    world('<g id="bg">' + rdt49(244, 1) + stt49(244, 0.6) + '</g><g id="pp"></g><g id="tb">' + gAt(300, 256, 1, tbg49()) + '</g><g id="bb"></g><g id="dr"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>');
    function ot(w) { return w === "Kim" ? "Ben" : "Kim"; }
    function man(w, m) { return gAt(PX[w], FY, SZ, rad49(w, m, w === "Kim" ? 1 : -1)); }
    function people(m) { in28("pp", ["Kim", "Ben"].map(function (w) { return man(w, (m && m[w]) || (it.s === w ? "say" : "hear")); }).join("")); }
    function drone(x, y, box, slip) { in28("dr", '<g id="dg">' + (slip ? (box ? "" : '<path d="M-12 8 V40 M12 8 V40"' + s19("#5B6B86", 3) + "/>") + gAt(0, 68, 1, slp49(it.f)) : "") + drn49(box) + "</g>"); pos40("dg", x, y); }
    // the speech bubble; its tail ends at the mouth of the speaker
    function bubble(p) { var k = it.s === "Kim" ? 1 : -1, x = 300, mx = PX[it.s] + k * 13, my2 = FY - 72 * SZ; in28("bb", '<path d="M' + (x - k * 96) + " 172 L" + mx + " " + my2 + " L" + (x - k * 96) + ' 200Z" fill="#fff"' + s19("#5B6B86", 5) + "/>" + gAt(x, 180, 1, (p ? '<g class="pop28">' : "<g>") + pos49(p || "My", "pizza", { fs: 34, end: "!", hide: p ? 0 : 1 }) + "</g>")); }
    function keys(k) { in28("bs", O.map(function (p, i) { return btn40("pz" + i, X[i], Y, wbt49(p, k === i), 130, 80); }).join("")); O.forEach(function (p, i) { ends37("pz", i, go); }); }
    function ask(q) { people(); in28("fx", ""); drone(DX, DY, 1, 1); bubble(); keys(); S.busy = false; sayAll((q || []).concat(["q3_" + it.id])); }
    function item() { it = R3[r]; miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); var q = first && !S.told ? ["i3"] : []; S.told = 1; ask(q); }
    function who(p) { return p === "My" ? [it.s] : p === "Your" ? [ot(it.s)] : ["Kim", "Ben"]; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans, L = who(p); keys(i); SFX.pop39(); bubble(p);
      if (ok) { S.over = true; mark(!miss, rcq31(it, "pd-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      say("a3_" + p, function () { in28("bb", ""); if (L.length > 1) return ok ? drop([300], 200, function () { eat(L); }) : drop(["Kim", "Ben"].map(function (w) { return PX[w]; }), FY - 112 * SZ, function () { plop(L, p); }); drop([PX[L[0]]], ok ? FY - 56 * SZ : FY - 112 * SZ, function () { ok ? eat(L) : plop(L, p); }); });
    }
    // the drone flies over each place of P and lets the pizza fall down to the height y
    function drop(P, y, cb) {
      var j = 0, x0 = DX; (function one() { var x = P[j]; drone(x0, DY, 1, 1); SFX.drn49(); run37(T(700), function (u) { pos40("dg", mix47(x0, x, es39(u)), DY + 5 * Math.sin(u * 9)); }, function () { drone(x, DY, j < P.length - 1, 1); var b = document.createElementNS(NS, "g"); b.id = "pf" + j; b.innerHTML = piz49(); $("fx").appendChild(b); SFX.fall47(); run37(T(520), function (u) { pos40("pf" + j, x, mix47(DY + 18, y, u * u), 1); }, function () { SFX.plop34(); x0 = x; j++; if (j < P.length) one(); else { drone(x, DY, 0, 1); cb(); } }); }); })();
    }
    function eat(L) {
      in28("fx", ""); var m = {}; ["Kim", "Ben"].forEach(function (w) { m[w] = L.length > 1 ? "" : L[0] === w ? "eat" : "hear"; }); if (L.length > 1) { in28("pp", ["Kim", "Ben"].map(function (w) { var k = w === "Kim" ? 1 : -1; return gAt(w === "Kim" ? 206 : 394, FY, SZ, per48(w, k > 0 ? { L: [-32, -92], R: [38, -58] } : { L: [-38, -58], R: [32, -92] }) + gAt(k * 40, -62, 0.62, slc49())); }).join("")); in28("fx", gAt(300, 208, 1, piz49())); } else people(m);
      SFX.cheer(); SFX.chime(); confetti(14); sparkle(L.length > 1 ? 300 : PX[L[0]], 150, true); later(function () { SFX.whoosh(); run37(T(500), function (u) { pos40("dg", mix47(L.length > 1 ? 300 : PX[L[0]], DX, u), DY - 130 * Math.sin(u * 3.14)); }, function () { r++; if (r >= R3.length) return last(); item(); }); }, T(1500));
    }
    // plop: on the wrong head, with long strings of cheese
    function plop(L, p) {
      SFX.spl34(); var m = {}; L.forEach(function (w) { m[w] = "hit"; }); it.f.forEach(function (w) { if (!m[w]) m[w] = "hear"; }); people(m); var h = L.map(function (w, i) { return '<g id="pl' + i + '">' + plp49() + "</g>"; }).join(""); in28("fx", h); var dx = PX[L[L.length - 1]]; run37(T(600), function (u) { pos40("dg", mix47(dx, DX, es39(u)), DY - 30 * Math.sin(u * 3.14)); });
      run37(T(800), function (u) { L.forEach(function (w, i) { pos40("pl" + i, PX[w], FY - 104 * SZ + 6 * Math.sin(u * 20) * (1 - u), 0.94, 7 * Math.sin(u * 16) * (1 - u)); }); }, function () { say(wrong33("e3_" + it.id + "_" + p), function () { SFX.whoosh(); ask(); }); });
    }
    // one slice is left: the shy clock comes nearer, but everybody cheers and it runs away
    function last() {
      it = R3[3]; ["bb", "bs", "dr"].forEach(function (k) { in28(k, ""); }); in28("pp", gAt(66, FY, SZ, per48("Kim", {})) + gAt(140, FY, SZ, per48("Ben", {}))); in28("fx", '<g id="sl">' + slc49() + '</g><g id="ck">' + clo49({ R: 1, run: 1 }) + "</g>"); pos40("sl", 300, 206); pos40("ck", 660, 258, 0.66); say("fin3", both); SFX.lmp49(2); var n = 0; function both() { if (++n === 2) later(done, T(400)); }
      run37(T(2600), function (u) { pos40("ck", mix47(660, 372, u), 258 - 6 * Math.abs(Math.sin(u * 16)), 0.66, 6 * Math.sin(u * 16)); }, function () {
        in28("ck", clo49({ R: 1 })); later(function () { SFX.pop39(); in28("ck", clo49({ R: 1, face: "o" }) + gAt(-56, -46, 1.4, slc49())); in28("sl", ""); in28("pp", gAt(66, FY, SZ, per48("Kim", { arm: "up", face: "o" })) + gAt(140, FY, SZ, per48("Ben", { arm: "up", face: "o" }))); SFX.cheer();
          later(function () { in28("ck", clo49({ R: 1, run: 1, face: "o" }) + gAt(-56, -46, 1.4, slc49())); SFX.lmp49(1); run37(T(1100), function (u) { pos40("ck", mix47(372, 680, u * u), 258 - 10 * Math.abs(Math.sin(u * 14)), 0.66, 8); }, both); }, T(900)); }, T(700)); });
    }
    pn31("<b>Which word fits?</b>", "谁在说话？单子上是谁的脸？选一个词，无人机就飞过去！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }

  /* ================= game 4: Disguise Parade. The word means the owner, not the wearer. Nearer to the shy clock, and freeze when it turns round ================= */
  function playG4(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, L, X = [112, 300, 488], Y = 270, BY = 322, FY = 192, STEP = 54, miss = false, B = {}, A = [["Ben", "bow"], ["Kim", "cook"], ["king", "tophat"], ["queen", "bonnet"]], PS = 0, SW = 0.62;
    world('<g id="bg">' + rdt49(168) + stt49(172, 0.5) + '<path d="M0 206 H600 V330 H0Z" fill="#8FCB7A"/><path d="M0 206 H600"' + s19("#3F7A34", 5) + '/></g><g id="ck"></g><g id="pr"></g><g id="wn"></g><g id="se"></g><g id="fx" pointer-events="none"></g>');
    R4.slice(0, r).forEach(function (q) { B[q.wr] = q.K[0]; });
    function ax(i, s) { return 34 + i * 60 + s * STEP; }
    function clock(h) { in28("ck", gAt(562, FY + 4, 0.52, h || clr49({ R: 1 }) + "")); }
    // m: "" stand, "go" on tiptoe, "stop" silly poses like statues, "o" with open mouths
    function row(s, m, u, hide) {
      in28("pr", A.map(function (q, i) { var w = q[0], o = m === "stop" ? { L: [[-46, -96], [-18, -126], [-52, -52], [-44, -104]][i], R: [[44, -40], [40, -98], [20, -124], [48, -52]][i] } : { face: m === "o" ? "o" : "" }, d = m === "go" ? 7 * Math.sin(u * 12.56 + i) : m === "stop" ? [-11, 9, -8, 11][i] : 0, y = m === "go" ? -5 * Math.abs(Math.sin(u * 12.56 + i)) : 0; return '<g transform="translate(' + ax(i, s).toFixed(1) + " " + (FY + y).toFixed(1) + ") scale(" + SW + ") rotate(" + d.toFixed(1) + ')"' + (hide === w ? ' style="display:none"' : "") + ">" + wr49(w, q[1], B[w], o) + "</g>"; }).join(""));
    }
    function owners(open, gone) { in28("wn", L.map(function (w, i) { return btn40("on" + i, X[i], Y, gAt(-36, BY - Y, w === "boys" || w === "girls" || w === "ducks" ? 0.64 : 0.84, fig49(w, "", {})) + gAt(45, BY - Y, 0.92, (open === i && !gone ? gAt(0, -30, 0.8, bts49(kind(i))) : "") + box49(open === i, ["#E5533D", "#4FA3F0", "#FFC93C"][i])), 172, 116); }).join("")); L.forEach(function (w, i) { ends37("on", i, go); }); }
    function kind(i) { return it.K[it.P.indexOf(L[i])]; }
    function sent() { in28("se", gAt(276, 30, 1, pos49(it.p, "boots", { pre: it.pre, fs: 31, end: "." }))); }
    function ask(q) { row(r + PS); clock(); owners(); sent(); in28("fx", ""); S.busy = false; sayAll((q || []).concat(["q4_" + it.id])); }
    function item() { it = R4[r]; L = shuffle(it.P.slice()); O = L.map(function (w) { return it.opts[it.P.indexOf(w)]; }); miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); var q = first && !S.told ? ["i4"] : []; S.told = 1; ask(q); }
    // the boots walk out of the box, left, right, left, right, and jump onto the feet
    function boots(i, cb) {
      var k = kind(i), n = A.map(function (q) { return q[0]; }).indexOf(it.wr), x1 = ax(n, r), x0 = X[i] + 44; owners(i, 1); in28("fx", '<g id="b1">' + bts49(k) + "</g>"); SFX.stp49(3);
      run37(T(1300), function (u) { var v = Math.min(1, u / 0.72), e = Math.max(0, (u - 0.72) / 0.28); pos40("b1", mix47(x0, x1, Math.max(0, (v - 0.3) / 0.7)), mix47(BY - 40, FY + 6, Math.min(1, v / 0.3)) - 6 * Math.abs(Math.sin(u * 20)) - (6 * e + 14 * Math.sin(e * 3.14)), mix47(0.74, 0.5, v), 7 * Math.sin(u * 20) * (1 - e)); }, function () { in28("fx", ""); SFX.pop39(); B[it.wr] = k; row(r); cb(); });
    }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = L[i], ok = w === it.P[0]; SFX.click();
      if (ok) { S.over = true; mark(!miss, rcq31(it, "dp-")); ok31("<b>" + it.vt + "</b>"); say("q4_" + it.id); } else miss = true;
      boots(i, function () { ok ? creep() : slide(w); });
    }
    // one step nearer on tiptoe; tick: the clock turns round and everybody is a statue
    function creep() {
      SFX.tip49(); run37(T(1200), function (u) { row(r + u, "go", u); }, function () {
        row(r + 1, "stop"); SFX.tik49(1); clock(clo49({ R: 1, face: "o" })); note('<span class="ok">✓</span> <b>' + it.vt + "</b>"); later(function () { SFX.tik49(2); }, T(500));
        later(function () { r++; if (r >= R4.length) return last(); clock(); row(r); SFX.chime(); confetti(10); later(item, T(350)); }, T(1700)); });
    }
    // flippers or roller skates: past the clock and into the lamp
    function slide(w) {
      var n = A.map(function (q) { return q[0]; }).indexOf(it.wr), x0 = ax(n, r), k = B[it.wr], h = '<g id="sd">' + wr49(it.wr, A[n][1], k, { arm: "up", face: "o" }) + "</g>"; row(r, "o", 0, it.wr); in28("fx", h); SFX.zoom40();
      run37(T(1000), function (u) { var e = u * u; pos40("sd", mix47(x0, 566, e), FY + 6 * Math.sin(u * 20), SW, 10 * Math.sin(u * 16)); if (u > 0.8 && !S.k) { S.k = 1; clock(clo49({ R: 1, face: "o", up: 1 })); } }, function () {
        S.k = 0; SFX.kick40(); SFX.boom19(); in28("fx", '<g id="sd">' + wr49(it.wr, A[n][1], k, { arm: "up", face: "o" }) + "</g>" + gAt(560, 116, 1, '<g class="pop28">' + star31(0, 0, 34, "#FFD84D", "#C9562E") + tt9("Crash!", 0, 7, 17, K19, 800) + "</g>")); pos40("sd", 560, FY, SW, 24);
        later(function () { SFX.boing(); run37(T(800), function (u) { pos40("sd", mix47(560, ax(n, r), es39(u)), FY - 60 * Math.sin(u * 3.14), SW, 24 - 384 * u); row(r - 0.5 * Math.sin(u * 3.14), "o", 0, it.wr); }, function () { in28("fx", ""); row(r); say(wrong33("e4_" + it.id + "_" + w), function () { delete B[it.wr]; SFX.whoosh(); ask(); }); }); }, T(700)); });
    }
    function last() { it = R4[3]; in28("wn", ""); in28("se", ""); row(4, "stop"); clock(clo49({ R: 1, face: "shy" })); SFX.fanfare(); confetti(40); say("fin4", function () { later(function () { clue31(3, function () { end49(done); }); }, T(500)); }); }
    pn31("<b>Whose boots? Tap the owner!</b>", "靴子是谁的？点主人！别让害羞的闹钟发现！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q4_" + it.id }; };
    item();
  }

  /* ---------- after each game: one more thing about the owner of the shoe; one tap ---------- */
  function clue31(n, cb) {
    run++; var my = run, d = 0, open = false, P5 = [[196, 0.5], [286, 0.5], [366, 0.62]], T5 = [["A little tin! Open it!", "一个小铁盒！点一点，打开它！", "Red shoe polish! Who has a red shoe?", "红色鞋油！谁有红色的鞋子？"], ["A brush! Tap it!", "一把刷子！点一点！", "Shine, shine! Somebody loves the red shoes!", "擦一擦，亮晶晶！有人很爱惜这双红鞋！"], ["A photo! Turn it over!", "一张照片！点一点，翻过来！", "The clock dances! It has two red shoes!", "闹钟在跳舞！那时候它有两只红鞋！"], ["A shoe box! Open it!", "一个鞋盒！点一点，打开它！", "It is empty! For little feet!", "是空的！盒子上写着：给小脚丫！"]][n]; window.__d = null;
    gtitle.innerHTML = "<b>🔍 The found things</b><span>找到的东西</span>";
    function th(i, on) { return i === 0 ? plh49(on) : i === 1 ? bru49() : i === 2 ? (on ? pht49() : R30(-70, -112, 140, 112, 5, "#F2E8D4", "#5B6B86", 5) + tt9("?", 0, -34, 60, "#C9B48A", 800)) : sbx49(on); }
    function old() { return [0, 1, 2].slice(0, n).map(function (i) { return gAt(P5[i][0] - 130, 292, P5[i][1], th(i, i === 2)); }).join(""); }
    var CX = n ? 390 : 300, SC = [1.6, 1.5, 1.6, 1.5][n]; world(dsk49('<g id="ol">' + old() + '</g><g id="tp" class="tapc"><g class="bobp34">' + gAt(CX, 292, SC, th(n)) + "</g>" + hitAt(CX, 236, 220, 170) + '</g><g id="fx" pointer-events="none"></g>'));
    pn31("<b>" + T5[0] + "</b>", T5[1]); say("c" + (n + 1));
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || d) return; d = 1; hush(); if (n === 1) { SFX.zip49(); in28("tp", gAt(CX, 300, 1.5, sho49()) + '<g id="bz">' + bru49() + "</g>"); run37(T(1500), function (u) { pos40("bz", CX + 40 * Math.sin(u * 25), 262, 1); }); } else { SFX.pop39(); in28("tp", '<g class="pop28">' + gAt(CX, 292, SC, th(n, 1)) + "</g>"); } SFX.chime(); sparkle(CX, 190, true);
      panel.querySelector(".task").innerHTML = "<b>" + T5[2] + "</b><small>" + T5[3] + "</small>"; later(function () { say("c" + (n + 1) + "b", function () { open = true; if (n < 3) nx32(cb); else nextBtn(cb, "To the shy clock ▶ <small>去找害羞的闹钟</small>", true); }); }, T(900));
    });
    window.__q = function () { return { can: my === run && !d, P: [CX, 236], open: open, n: n }; };
  }

  /* ---------- the end: the shoe comes back; the film shows how it got under the plate ---------- */
  function end49(done) {
    run++; var my = run, open = false, st = 0, K = true; window.__q = null; gtitle.innerHTML = "<b>🕰️ Its shoe!</b><span>闹钟的鞋</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    function place() { return rdt49(228) + stt49(232, 0.76); }
    world('<g id="bg">' + place() + '</g><g id="pp">' + gAt(110, 326, 1.9, per48("Kim", { R: [38, -50] })) + '</g><g id="ck">' + gAt(430, 312, 1.4, '<g class="lim49">' + clo49({ R: 1, face: "shy" }) + "</g>") + '</g><g id="tp" class="tapc"><g class="bobp34">' + gAt(196, 238, 0.78, sho49()) + "</g>" + hitAt(196, 224, 130, 110) + '</g><g id="md"></g><g id="se"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Give the shoe back! Tap the shoe!</b>", "把鞋子还给它！点一点小红鞋！"); SFX.lmp49(2); say("g0");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || st) return; st = 1; hush(); in28("tp", '<g id="sf">' + sho49() + "</g>"); SFX.whoosh(); run37(T(900), function (u) { pos40("sf", mix47(196, 417, u), mix47(238, 312, u) - 90 * Math.sin(u * 3.14), 0.78, 360 * u); }, on); });
    function on() { rm("tp"); in28("pp", gAt(110, 326, 1.9, per48("Kim", { arm: "up" }))); in28("ck", gAt(430, 312, 1.4, '<g class="bobp34">' + clo49({ L: 1, R: 1, up: 1 }) + "</g>")); in28("se", gAt(300, 40, 1, '<g class="pop28">' + pos49("Its", "shoe", { fs: 40, end: "!" }) + "</g>")); sparkle(430, 200, true); confetti(30); task("Its shoe! Tick, tock, tick, tock!", "穿上啦！滴答声又整齐了！"); SFX.tik49(9); var end = both47(film); say("g1", end); later(end, T(3800)); }
    // the film of the party: the clock dances on the table, one shoe flies away, the plate jumps up and comes down on it
    function plate(x, y, a) { return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ')">' + plt49g() + "</g>"; }
    function bars() { return R30(0, 0, 600, 16, 0, "#141936") + R30(0, 314, 600, 16, 0, "#141936"); }
    function film() {
      st = 2; SFX.rewind(); in28("se", ""); in28("pp", ""); in28("ck", ""); in28("bg", prt49()); in28("se", bars()); task("How did the shoe get under the plate?", "鞋子是怎么跑到盘子下面的？看看派对上发生了什么！"); var c = true; in28("md", plate(400, 210, 0) + '<g id="dc">' + clo49({ L: 1, R: 1, up: 1, run: 1 }) + "</g>"); music();
      say("g2", function () { c = false; }); (function dance() { if (my !== run || st !== 2) return; run37(T(1600), function (u) { pos40("dc", 210 + 40 * Math.sin(u * 6.28), 222 - 22 * Math.abs(Math.sin(u * 12.56)), 1.1, 14 * Math.sin(u * 12.56)); }, function () { if (c) dance(); else fly(); }); })();
    }
    function music() { var i, N8 = [523, 659, 784, 659, 587, 698, 880, 698]; if (my !== run || st !== 2) return; for (i = 0; i < 8; i++) bz(N8[i], i * 0.2, 0.12, "triangle", 0.07); if (!FAST) later(music, 1650); }
    function fly() {
      st = 3; in28("dc", clo49({ R: 1, up: 1, face: "o" })); in28("md", '<g id="sf">' + sho49() + '</g><g id="pt">' + plt49g() + "</g>" + '<g id="dc">' + $("dc").innerHTML + "</g>"); pos40("dc", 210, 222, 1.1); SFX.boing(); SFX.fall47(); task("Hop! Its shoe flew under the plate!", "嗖！它的鞋子飞到盘子下面去了！"); var end = both47(guess); say("g3", end);
      run37(T(1500), function (u) { pos40("sf", mix47(200, 400, u), mix47(214, 219, u) - 120 * Math.sin(u * 3.14), 0.62, 720 * u); var v = Math.max(0, (u - 0.72) / 0.28); pos40("pt", 400, 210 - 64 * v, 1, 14 * Math.sin(v * 9)); }, function () { SFX.clang ? SFX.clang() : SFX.ding(); run37(T(420), function (u) { pos40("pt", 400, mix47(146, 196, u * u), 1, 0); }, function () { SFX.plop34(); in28("dc", clo49({ R: 1, face: "shy" })); later(end, T(1100)); }); });
    }
    // the children's first guess is one of these three
    function guess() {
      st = 4; in28("se", ""); in28("md", ""); in28("bg", place()); in28("ck", ""); in28("fx", ""); task("Not Kim! Not Mo! Not the duck!", "不是 Kim，不是 Mo，也不是鸭子！主人是闹钟！你一开始猜的是谁？");
      var G = [per48("Kim"), gAt(0, 0, 0.74, moR({})), gAt(0, -4, 1.1, pic38("duck", {}))], ph = function (h, x, k) { return gAt(x, 206, 1, '<g class="pop28">' + R30(-66, -160, 132, 166, 9, "#fff", "#5B6B86", 5) + gAt(0, -14, 1, h) + (k ? '<path d="M-50 -144 L50 -16 M50 -144 L-50 -16"' + s19("#D92B1C", 9) + "/>" : "") + "</g>"); };
      G.forEach(function (h, i) { later(function () { SFX.click(); in28("md", G.slice(0, i + 1).map(function (q, k) { return ph(q, 90 + k * 140, 1); }).join("")); }, T([100, 1200, 2300][i])); }); later(function () { SFX.chime(); in28("ck", gAt(518, 306, 1.24, '<g class="pop28">' + clo49({ L: 1, R: 1, up: 1 }) + "</g>")); }, T(3900)); var end = both47(ring); say("g4", end); later(end, T(5600));
    }
    function ring() {
      st = 5; in28("md", ""); in28("ck", ""); world('<g id="bg">' + place() + '</g><g id="md"></g><g id="tp" class="tapc"><g class="bobp34">' + gAt(300, 312, 1.6, clo49({ L: 1, R: 1 })) + "</g>" + hitAt(300, 210, 190, 220) + '</g><g id="fx" pointer-events="none"></g>'); task("Now ring the clock! Tap it!", "点一点闹钟，让它响起来！"); say("g5");
      $("tp").addEventListener("click", function () { if (my !== run || locked() || st !== 5) return; st = 6; hush(); rm("tp"); SFX.bell45 ? SFX.bell45() : 0; for (var i = 0; i < 16; i++) bz(i % 2 ? 1320 : 1660, i * 0.06, 0.05, "square", 0.07); in28("md", all49()); confetti(50); SFX.cheer(); task("Ding, dong! Everybody dances!", "叮咚！大家一起来跳舞！"); say("g6", function () { if (my !== run) return; open = true; nextBtn(function () { song49(done); }, "Dance the jig ▶ <small>一起跳吉格舞</small>", true); }); });
    }
    window.__p = function () { return { can: my === run && !open && (st === 0 || st === 5), open: open, X: [st ? 300 : 196], Y: [st ? 200 : 222], O: ["go"], w: "go", st: st, n: st }; };
  }
