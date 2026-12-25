  /* ---------- a card with a choice, at the places o.X (all at the height o.y) ---------- */
  function pick37(o) {
    run++; var my = run, done = false; gtitle.innerHTML = "<b>" + o.t[0] + "</b><span>" + o.t[1] + "</span>"; var w = o.w, H = o.h, y = o.y;
    world(o.bg + o.O.map(function (v, i) { return '<g class="tapc pk10" data-i="' + i + '" transform="translate(' + o.X[i] + " " + y + ')"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="14" fill="#fff"' + s19("#FFB020", 5) + "/>" + o.pic(v) + "</g>"; }).join("") + '<g id="fx"></g>');
    pn31(o.t[2], o.t[3]); say(o.k);
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked() || done) return; done = true; SFX.chime(); var v = o.O[+e.getAttribute("data-i")]; e.querySelector("rect").setAttribute("stroke", "#1F9E5A"); e.querySelector("rect").setAttribute("fill", "#DDF7E8"); if (o.say) say(o.say(v), function () { o.cb(v); }); else later(function () { o.cb(v); }, T(450)); }); });
    window.__k = function () { return { can: my === run && !done, X: o.X, Y: y, k: o.k }; };
  }
  // runs f(u) from 0 to 1 in ms, then cb
  function run37(ms, f, cb) { var my = run, t0 = 0; function s(t) { if (my !== run) return; t0 = t0 || t; var u = Math.min(1, (t - t0) / Math.max(1, ms)); f(u); if (u < 1) window.requestAnimationFrame(s); else if (cb) cb(); } window.requestAnimationFrame(s); }
  function ends37(id, i, f) { var e = $(id + i); if (e) e.addEventListener("click", function () { f(i); }); }

  function guess37(cb) {
    pick37({ t: ["🔎 The noise in the fog", "雾里的怪声音", "Who makes the noise? <b>Guess!</b>", "又听见雾里的怪声音了！会是谁？猜一猜，点一点！"], k: "guess", O: ["bolt", "gull", "else"], X: [120, 300, 480], w: 150, h: 180, y: 190,
      bg: har37({ t: "night", fog: [[70, 90, 1.5], [330, 76, 1.4], [540, 120, 1.3]], lh: false }), pic: function (v) { return v === "bolt" ? bol37g(0, 74, 0.86) : v === "gull" ? gAt(0, 52, 1.7, gull37()) : tt9("?", 0, 46, 130, "#7A3FD0", 800); }, say: function (v) { return "g_" + v; }, cb: function (v) { my17.g = v; cb(); } });
    SFX.noi37();
  }
  // the noise in the fog: a short sound from o to i, twice
  SFX.noi37 = function () { var c = ac(); if (!c || FAST) return; [0, 0.7].forEach(function (d, n) { var t = c.currentTime + d, o = c.createOscillator(), a = c.createBiquadFilter(), b = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(190, t); o.frequency.linearRampToValueAtTime(330, t + 0.32); a.type = b.type = "bandpass"; a.Q.value = 5; b.Q.value = 7; a.frequency.setValueAtTime(480, t); a.frequency.linearRampToValueAtTime(330, t + 0.32); b.frequency.setValueAtTime(800, t); b.frequency.linearRampToValueAtTime(1900, t + 0.32); o.connect(a); o.connect(b); a.connect(g); b.connect(g); g.connect(c.destination); env(c, g, t, 0.04, n ? 0.4 : 0.6, 0.42); o.start(t); o.stop(t + 0.5); }); };
  SFX.gul37 = function () { [0, 0.2, 0.4, 0.6].forEach(function (d) { beepX(1150, d, 0.08, "sawtooth"); beepX(850, d + 0.08, 0.09, "sawtooth"); }); };
  SFX.anc37 = function () { for (var i = 0; i < 7; i++) beepX(760 - i * 40, i * 0.05, 0.05, "square"); beepX(110, 0.4, 0.35, "triangle"); };
  SFX.bub37 = function () { [300, 420, 360, 520, 460, 640].forEach(function (f, i) { beepX(f, i * 0.07, 0.08, "sine"); }); };
  SFX.pop37 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "highpass", 900, 0.06, 0.9); };

  /* ================= game 1: Harbor Rush. The word boats sail in: drop the anchor (oy) or throw the hook for the next boats (oi) ================= */
  var DK37 = [30, 80, 122, 168], DS37 = { toy: 0.54, coin: 0.54, boy: 0.68, point: 0.46 };
  function playG1(r, done, first) {
    if (first && !my17.g) return guess37(function () { playG1(r, done, first); });
    run++; var my = run, S = { busy: true }, it, miss = false, O = ["oi", "oy"], BX = [320, 490], BY = 290, C0 = [402, 212], w;
    world(hbr37g() + '<g id="dk"></g><g id="rw"></g><g id="fr"></g><g id="pc"></g><g id="gu"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>');
    function dock(n) { in28("dk", R1.slice(0, n).map(function (z, i) { return gAt(DK37[i], 236, DS37[z.w], th37g(z.w)); }).join("")); }
    function sc() { return it.w === "point" ? 0.8 : 0.98; }
    function row(o, x) { o = o || {}; var q = { w: it.w, x: x === undefined ? C0[0] : x, y: C0[1], s: sc() }; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); var R = row37(q); in28("rw", '<g id="rwb" class="' + (o.c || "bobp34") + '">' + R.h + "</g>"); return R; }
    function pic(z) { in28("pc", gAt(402, 74, 1, R30(-62, -62, 124, 118, 14, "#fff", "#5B6B86", 4) + gAt(0, 46, it.w === "boy" ? 0.88 : 0.94, th37g(it.w, z)))); }
    function gull(l) { in28("gu", gAt(560, 126, 1, '<g class="' + (l ? "shk34" : "") + '">' + gull37({ laugh: l }) + "</g>") + '<path d="M530 128 H600"' + s19("#5A3410", 9) + "/>"); }
    function btn(on) { in28("bs", on ? O.map(function (t, i) { return btn37g("ca" + i, gAt(BX[i], BY, 1, mach37g(t))); }).join("") : ""); if (on) O.forEach(function (t, i) { ends37("ca", i, go); }); }
    function item() { it = R1[r]; w = W37[it.w]; miss = false; S.over = false; S.busy = false; O = r % 2 ? ["oy", "oi"] : ["oi", "oy"]; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); dock(r); pic(0); gull(0); btn(1); in28("fr", "");
      row({ hole: 1 }, C0[0]); var e = $("rw"), me = r; run37(T(900), function (u) { if (me === r && !S.over && !S.busy) e.setAttribute("transform", "translate(" + (300 * (1 - u) * (1 - u)).toFixed(1) + " 0)"); });
      sayAll((first && !S.told ? ["i1"] : []).concat(["w_" + it.w])); S.told = 1; }
    function next() { r++; if (r >= R1.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }
    function ashore() { // the thing hops from the picture to the dock
      var to = [DK37[r], 236]; in28("fr", gAt(0, 0, DS37[it.w], th37g(it.w, 1))); in28("pc", ""); SFX.whoosh(); arc34("fr", [402, 120], to, 60, T(600), function () { SFX.plop34(); in28("fr", ""); dock(r + 1); sparkle(to[0], to[1] - 30, true); }); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var y = O[i] === "oy", ok = O[i] === it.ans, e = $("rw"); e.setAttribute("transform", "translate(0 0)"); btn(0);
      if (ok) {
        S.over = true; mark(!miss, rcq31(it, "hr-")); ok31("<b>" + it.w + "</b>"); say("y_" + it.w); SFX.ding();
        if (y) { SFX.anc37(); run37(T(700), function (u) { row({ drop: u, c: "x" }); }, function () { row({ drop: 1, c: "x" }); sparkle(C0[0], C0[1] - 40, true); ashore(); }); return later(next, T(2700)); }
        SFX.clang(); row({ c: "hit31" }); sparkle(C0[0], C0[1] - 40, true); later(function () { SFX.honk(); ashore(); run37(T(1500), function (u) { e.setAttribute("transform", "translate(" + (-640 * u * u).toFixed(1) + " 0)"); }); }, T(900)); return later(next, T(2900));
      }
      miss = true;
      if (y) { // the anchor stops the word much too early: the last boats bump and splash
        SFX.anc37(); run37(T(500), function (u) { row({ mid: 1, drop: u, c: "x" }); }, function () { SFX.boom19(); row({ mid: 1, drop: 1, c: "shk34" }); in28("fx", splash17(C0[0] + 70, C0[1] - 10)); later(function () { in28("fx", ""); row({ mid: 1, drop: 1, c: "rok37g" }); }, T(450)); oops(); });
      } else { // the hook finds nobody behind the word: the boats spin round
        SFX.whoosh(); var R = row({ hole: 1, c: "x" }); in28("fr", '<g id="hk">' + gAt(0, 0, 1.7, hook37()) + "</g>"); arc34("hk", [R.last + 40, 200], [R.last + 86, 214], 50, T(420), function () { in28("fr", ""); SFX.boing(); row({ hole: 1, c: "rok37g" }); in28("fx", splash17(R.last + 90, 214)); later(function () { in28("fx", ""); }, T(550)); oops(); });
      }
    }
    function oops() { later(function () { gull(1); SFX.gul37(); }, T(300)); later(function () { sayAll((S.ha ? [] : ["haha"]).concat([wrong33("e_" + it.w)]), function () { S.ha = 1; gull(0); row({ hole: 1 }); btn(1); S.busy = false; say("w_" + it.w); }); }, T(1000)); }
    pn31("<b>The boats are coming!</b> Tap the anchor or the hook!", "小船来了！听一听：抛锚 oy，还是挂钩 oi？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    window.__a = function () { return { can: can28(my, S), X: BX, Y: BY, O: O, w: it.ans, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 2: Crazy Soup. Fish the letters in the right order; the thing jumps out of the pot ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, n, B, X = [174, 258, 342, 426], Y = [152, 162, 162, 152], m1 = false, miss = false, SH = [[112, 262], [552, 262], [496, 196], [104, 196], [300, 0]];
    world(gal37g() + '<g id="sh"></g><g id="bo"></g>' + big37g() + '<g id="bl"></g>' + lip37g() + '<g id="wd"></g><g id="fl"></g><g id="fx" pointer-events="none"></g>');
    function bolt(s) { in28("bo", bol37g(54, 326, 0.72, s)); }
    function shelf(k) { in28("sh", '<path d="M478 128 H600 M478 206 H600 M478 284 H600"' + s19("#5A3410", 11) + "/>" + R2.slice(0, k).map(function (z, i) { return gAt([512, 566, 512, 566, 540][i], [278, 278, 200, 200, 122][i], 0.5, th37g(z.w === "toy" ? "ducktoy" : z.w)); }).join("")); }
    function word() { var q = parts37g(it.p, n, 48); S.at = q.at; in28("wd", gAt(300, 48, 1, n === it.p.length ? wrd37(it.w, { fs: 50 }).h : q.h)); }
    function block(t, i) { return '<g id="sb' + i + '" class="tapc" transform="translate(' + X[i] + " " + Y[i] + ')"><g class="bobp34" style="animation-delay:-' + i * 0.4 + 's">' + R30(-38, -40, 76, 66, 12, "#fff", "#E08A00", 5) + tt9(t, 0, 7, 42, K37.c[1], 800) + "</g></g>"; }
    function blocks() { in28("bl", B.map(function (t, i) { return t ? block(t, i) : ""; }).join("")); B.forEach(function (t, i) { if (t) ends37("sb", i, go); }); }
    function item() { it = R2[r]; n = it.g; m1 = miss = false; S.over = false; S.busy = false; B = it.B.slice(); title(GAMES[1], (r + 1) + " / " + R2.length); note(""); shelf(r); bolt(0); word(); blocks(); in28("fl", ""); sayAll((first && !S.told ? ["i2"] : []).concat(["w_" + it.w])); S.told = 1; }
    function go(i) {
      if (!can28(my, S) || !B[i]) return; S.busy = true; hush(); var t = B[i], ok = t === it.p[n], v = /^o[iy]$/.test(it.p[n]), id = "sb" + i, k;
      if (ok) {
        SFX.pop(); B[i] = ""; arc34(id, [X[i], Y[i]], [300 + S.at[n], 60], 20, T(300), function () { n++; SFX.ding(); word(); blocks(); note(""); if (n < it.p.length) { S.busy = false; return; } jump(); }); return;
      }
      if (v) { if (/^o[iy]$/.test(t)) { miss = true; k = "e_" + it.w; } else { m1 = true; k = n === it.p.length - 1 ? "e_" + it.w : "first"; } } else { m1 = true; k = "v_" + it.w; }
      // the block jumps up, falls back: the soup splashes on Bolt
      SFX.boing(); arc34(id, [X[i], Y[i]], [X[i], 210], 90, T(520), function () { SFX.splat ? SFX.splat() : SFX.spl34(); in28("bl", B.map(function (t, j) { return t && j !== i ? block(t, j) : ""; }).join("")); in28("fl", '<ellipse rx="26" ry="20" fill="#8BD36B"' + s19("#3E7A28", 5) + "/>"); arc34("fl", [X[i], 140], [56, 236], 70, T(480), function () { in28("fl", ""); bolt(1); SFX.spl34(); }); });
      later(function () { sayAll((S.yk ? [] : ["yuck"]).concat([wrong33(k)]), function () { S.yk = 1; bolt(0); blocks(); S.busy = false; say("w_" + it.w); }); }, T(1500));
    }
    function jump() { // the real thing jumps out of the soup, onto the shelf
      S.over = true; mark(!miss && !m1, m1 && !miss ? rcq31(Object.assign({ id: it.id + "v" }, it.tv), "cs-") : rcq31(it, "cs-")); ok31("<b>" + it.w + "</b>"); say("y_" + it.w); in28("bl", ""); SFX.bub37(); sparkle(300, 48, true);
      later(function () { SFX.spl34(); in28("fx", gAt(300, 170, 1.3, splash17(0, 0))); in28("fl", gAt(0, 0, 1.05, th37g(it.w === "toy" ? "ducktoy" : it.w, 1))); arc34("fl", [300, 250], [300, 196], 30, T(500), function () { in28("fx", ""); later(function () { SFX.boing(); arc34("fl", [300, 196], [[512, 566, 512, 566, 540][r], [278, 278, 200, 200, 122][r]], 70, T(600), function () { in28("fl", ""); shelf(r + 1); SFX.tune(); }); }, T(700)); }); }, T(500));
      later(function () { r++; if (r >= R2.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }, T(3300));
    }
    pn31("<b>Fish the letters out of the soup,</b> in the right order!", "听一听，按顺序把字母从汤里捞出来！", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: 150, O: B, w: it.p[n], n: n, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 3: Fog Submarine. Find the thing on the dark sea floor, then open the chest with the right key ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, st = 0, miss = false, seen, L, O, PX = [104, 300, 496], BX = [118, 482], BY = 196, sx = 300;
    world(sea37({ dark: 1 }) + '<g id="lp"></g><g id="fl"></g><g id="sb"></g><g id="ob"></g><g id="wd"></g><g id="st"></g><g id="fx" pointer-events="none"></g>');
    function put(x, y) { sx = x; $("sb").setAttribute("transform", "translate(" + x + " " + y + ")"); }
    function strip(n) { in28("st", got37g(n)); }
    function floor() { in28("fl", L.map(function (k, i) { var g = gAt(PX[i], 304, 0.94, k === it.w ? th37g(k === "toy" ? "robot" : k) : sea37g(k)); return btn37g("tf" + i, (seen[i] ? g : '<g class="dim37g">' + g + "</g>") + '<rect x="' + (PX[i] - 88) + '" y="186" width="176" height="140" fill="#fff" fill-opacity="0"/>'); }).join("")); L.forEach(function (k, i) { ends37("tf", i, look); }); }
    function lamp(x) { in28("lp", x === undefined ? "" : '<path d="M' + (x - 16) + " 150 H" + (x + 16) + " L" + (x + 86) + " 312 H" + (x - 86) + 'Z" fill="#F7EFA6"/>'); }
    function item() { it = R3[r]; st = 0; seen = [0, 0, 0]; miss = false; S.over = false; S.busy = false; L = shuffle([it.w].concat(it.o)); O = r % 2 ? ["oi", "oy"] : ["oy", "oi"]; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); strip(r); lamp(); in28("wd", ""); in28("ob", ""); in28("sb", sub37({})); put(sx, 110); floor(); sayAll((first && !S.told ? ["i3"] : []).concat(["w_" + it.w])); S.told = 1; }
    function sail(x, cb) { var a = sx; run37(T(Math.max(260, Math.abs(x - a) * 1.7)), function (u) { put(a + (x - a) * u, 110 + 5 * Math.sin(u * 9)); }, cb); }
    function look(i) {
      if (!can28(my, S) || st) return; S.busy = true; hush(); SFX.bub37(); lamp(); sail(PX[i], function () {
        seen[i] = 1; lamp(PX[i]); floor(); SFX.beep(); if (L[i] !== it.w) { S.busy = false; return say("w_" + it.w); }
        SFX.chime(); sparkle(PX[i], 260, true); later(chest, T(900)); });
    }
    function chest() { // the thing goes into a chest with a lock: the word
      st = 1; lamp(); in28("fl", ""); sail(300, function () { put(300, 400); word(0); box(0); btn(1); S.busy = false; if (!S.t2) sayAll(["i3b", "w_" + it.w]); else say("w_" + it.w); S.t2 = 1; }); }
    function word(d) { in28("wd", gAt(206, 46, 1, wrd37(it.w, { fs: 50, hole: !d }).h)); }
    function box(o, c) { in28("fl", gAt(300, 306, 1.5, '<g class="' + (c || "") + '">' + chest37(o, o ? "" : 0) + "</g>")); }
    function btn(on) { in28("ob", on ? O.map(function (t, i) { return btn37g("ky" + i, gAt(BX[i], BY, 1, key37g(t) + hit20(190, 90))); }).join("") : ""); if (on) O.forEach(function (t, i) { ends37("ky", i, turn); }); }
    function turn(i) {
      if (!can28(my, S) || !st) return; S.busy = true; hush(); var ok = O[i] === it.ans; btn(0); in28("ob", '<g id="kk">' + gAt(0, 0, 0.8, key37g(O[i])) + "</g>"); SFX.whoosh();
      arc34("kk", [BX[i], BY], [300, 246], 40, T(420), function () {
        if (ok) { S.over = true; in28("ob", ""); mark(!miss, rcq31(it, "fs-")); word(1); SFX.ding(); SFX.clang(); ok31("<b>" + it.w + "</b>"); say("y_" + it.w); box(1, "hit31"); in28("ob", '<g id="th">' + gAt(0, 0, 1.15, th37g(it.w === "toy" ? "robot" : it.w, 1)) + "</g>"); arc34("th", [300, 240], [300, 196], 20, T(500)); sparkle(300, 170, true);
          later(function () { SFX.whoosh(); in28("ob", '<g id="th">' + gAt(0, 0, 0.5, th37g(it.w === "toy" ? "robot" : it.w)) + "</g>"); arc34("th", [300, 180], [402 + r * 54, 48], 40, T(500), function () { in28("ob", ""); strip(r + 1); SFX.tune(); }); }, T(1500));
          return later(function () { r++; if (r >= R3.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }, T(2700)); }
        // the chest shakes, blows bubbles and spits the key out
        miss = true; SFX.bub37(); box(0, "shk34"); later(function () { SFX.boing(); in28("fx", [[262, 170, 13], [300, 146, 17], [336, 172, 12], [282, 120, 9], [322, 112, 10]].map(function (p) { return '<circle class="pop28" cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#BFE8FF"' + s19("#fff", 4) + "/>"; }).join("")); arc34("kk", [300, 246], [i ? 560 : 40, 380], 170, T(700), function () { in28("ob", ""); in28("fx", ""); }); }, T(420));
        later(function () { say(wrong33("e_" + it.w), function () { box(0); btn(1); S.busy = false; say("w_" + it.w); }); }, T(1300)); });
    }
    pn31("<b>Which treasure is it?</b> Find it, and open the chest!", "听一听，在海底点出宝物，再用对的钥匙开宝箱！", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    window.__c = function () { return { can: can28(my, S), X: st ? BX : PX, Y: st ? BY : 260, O: st ? O : L, w: st ? it.ans : it.w, st: st, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 4: My Toy Parade ================= */
  var NM37 = ["Pip", "Toto", "Zuzu"];
  function my37() { return { g: my17.g || "bolt", s: my17.s || "bear", n: my17.n || "Pip" }; }
  function playG4(r, done, first) {
    var it = R4[r], tl = function (e, z) { return ["4. My Toy Parade", "我的玩具大游行", e, z]; };
    if (!my17.s) return pick37({ t: tl("Pick <b>your toy</b>!", "选一个玩具！"), k: "ptoy", w: 150, h: 170, y: 190, X: [130, 300, 470], O: ["bear", "robot", "duck"], bg: str37g(), pic: function (v) { return gAt(0, 66, 1.35, toy37(v)); }, cb: function (v) { my17.s = v; playG4(r, done, first); } });
    if (!my17.n) return pick37({ t: tl("Pick <b>a name</b>!", "给玩具取个名字！"), k: "pname", w: 150, h: 76, y: 286, X: [130, 300, 470], O: NM37, bg: str37g() + gAt(300, 236, 1.5, mytoy37g()), pic: function (v) { return tt9(v, 0, 14, 40, "#5A2A5E", 800); }, say: function (v) { return "n_" + v.toLowerCase(); }, cb: function (v) { my17.n = v; playG4(r, done, first); } });
    run++; var my = run, m = my37(), S = { busy: false }, miss = false, s = it.s.replace("N", m.n), key = "s_" + it.w + "_" + m.n.toLowerCase(), O = r % 2 ? ["oi", "oy"] : ["oy", "oi"], BX = [60, 540], BY = 134;
    world('<g id="fr"></g><g id="bs"></g><g id="sn"></g><g id="fx" pointer-events="none"></g>'); title(GAMES[3], (r + 1) + " / 4");
    function sent(z) { in28("sn", sen37g(s, it.w, z, 300, 34, 35, 592)); }
    function btn(on) { in28("bs", on ? O.map(function (t, i) { return btn37g("cd" + i, gAt(BX[i], BY, 1, '<g class="bobp34" style="animation-delay:-' + i + 's">' + ball37g(t) + "</g>" + hit20(110, 130))); }).join("") : ""); if (on) O.forEach(function (t, i) { ends37("cd", i, hit); }); }
    function pic(z) { in28("fr", scn37g(it.w, z)); }
    pic(0); sent(0); btn(1);
    pn31("<b>The parade starts!</b> Pop the right balloon!", "玩具游行开始啦！点破正确的气球，补好句子！", listen17()); hear17(function () { return can28(my, S); }, function () { say(key); });
    function hit(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); btn(0); SFX.pop37(); sparkle(BX[i], BY, true);
      if (O[i] === it.ans) {
        S.over = true; mark(!miss, rcq31(it, "tp-")); SFX.ding(); sent(1); ok31("<b>" + it.w + "</b>"); pic(1); if (it.w === "noise") [0, 180, 360, 720, 900, 1080].forEach(function (d) { later(SFX.drum, T(d)); }); else if (it.w === "cowboy") gal37s(7); else if (it.w === "coin") SFX.chime(); else SFX.cheer();
        var t = Date.now(); return say(key, function () { later(function () { if (r + 1 >= R4.length) return show37(done); playG4(r + 1, done, false); }, Math.max(T(500), T(3200) - (Date.now() - t))); });
      }
      miss = true; pic(2); SFX.whoosh(); later(function () { SFX.pop37(); }, T(1100)); later(SFX.boing, T(1700));
      later(function () { sayAll((my17.up ? [] : ["oops"]).concat([wrong33("e_" + it.w)]), function () { my17.up = 1; pic(0); btn(1); S.busy = false; say(key); }); }, T(2100));
    }
    window.__d = function () { return { can: can28(my, S), id: it.w, O: O, w: it.ans, X: BX, Y: BY, r: r, over: S.over, n: key }; };
    sayAll((first && !my17.told ? ["i4"] : []).concat([key])); my17.told = 1;
  }
  function gal37s(n) { for (var i = 0; i < n; i++) [0, 0.09, 0.18].forEach(function (d, k) { beepX(150 + k * 24, i * 0.38 + d, 0.05, "square"); }); }
  // a little march for the parade (our own), one step = 0.25 s, 48 steps
  var MR37 = [72, 0, 76, 76, 79, 0, 76, 0, 77, 0, 74, 74, 71, 0, 67, 0, 72, 0, 76, 76, 79, 0, 84, 0, 83, 81, 79, 77, 76, 0, 0, 0, 81, 0, 77, 77, 79, 0, 76, 0, 74, 76, 77, 74, 72, 0, 72, 0];
  function mar37(i) { var m = MR37[i], h = function (n) { return 440 * Math.pow(2, (n - 69) / 12); }; if (m) { beepX(h(m), 0, 0.045, "square"); beepX(h(m) * 2, 0, 0.02, "sine"); } if (i % 2 === 0) beepX(h([48, 55][i / 2 % 2]), 0, 0.07, "triangle"); }
  function show37(done) { // the whole parade once from the beginning, with a voice and a soft march
    run++; var my = run, m = my37(); gtitle.innerHTML = "<b>🎉 " + m.n + "'s parade</b><span>你的玩具大游行！</span>"; window.__d = null;
    world('<g id="fr"></g><g id="cp"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Enjoy your toy parade!</b>", "请欣赏你的玩具大游行！");
    in28("fr", str37g() + gAt(300, 312, 1.7, '<g class="mch37g">' + mytoy37g() + "</g>")); in28("cp", gAt(300, 40, 1, R30(-190, -32, 380, 64, 14, "#FFD84D", "#9C5E00", 5) + tt9("Here comes " + m.n + "!", 0, 13, 38, "#5A2A5E", 800)));
    say("film", function () {
      // soft music goes on while the voice tells what happens in the parade
      var over = false; (function beat(i) { if (over || my !== run) return; if (!FAST) mar37(i % 48); later(function () { beat(i + 1); }, T(250)); })(0);
      (function next(i) {
        if (i === R4.length) { over = true; in28("cp", ""); in28("fr", str37g() + gAt(110, 312, 1.1, '<g class="hop35">' + kid37g({ arm: "up" }) + "</g>") + gAt(490, 312, 1.1, '<g class="hop35">' + sailor37g({ arm: "up" }) + "</g>") + gAt(300, 308, 1.7, '<g class="mch37g">' + mytoy37g() + "</g>")); SFX.cheer(); confetti(50); return later(function () { clue4(done); }, T(2200)); }
        var it = R4[i], t = Date.now(); in28("fr", scn37g(it.w, 1)); in28("cp", sen37g(it.s.replace("N", m.n), it.w, 1, 300, 34, 35, 590)); window.__f = i + 1; say("s_" + it.w + "_" + m.n.toLowerCase(), function () { later(function () { next(i + 1); }, Math.max(T(300), T(3000) - (Date.now() - t))); });
      })(0);
    });
  }

  /* ---------- the clues ---------- */
  function clue1(cb) { // Bolt sleeps; in oil one letter follows, on the paper two
    run++; var my = run, n = 0, open = false; cT31("Clue 1", "线索一");
    world(har37({ t: "night", lh: false }) + dock37(276, 210) + gAt(424, 80, 1.12, pap37({ n: 2 })) + '<g id="tp" class="tapc pk10"><g id="lf">' + bol37g(100, 276, 1.05) + '</g><rect x="20" y="70" width="170" height="214" fill="#fff" fill-opacity="0"/></g><g id="gl"></g><g id="bd"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Bolt always asks for oil.</b> Tap Bolt!", "Bolt 老是要 oil。点一点 Bolt！"); say("c1");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.yawn34(); in28("lf", bol37g(100, 276, 1.05, "z")); in28("gl", '<g class="pop28">' + tt9("z", 170, 124, 34, "#fff", 800) + tt9("z", 192, 98, 44, "#fff", 800) + "</g>"); later(function () { SFX.plop34(); in28("fx", '<g class="pop28">' + gAt(424, 186, 1, wrd37("oil", { fs: 58 }).h) + "</g>"); }, T(1300));
      say("c1b", function () { open = true; nx32(cb); }); later(function () { SFX.buzz(); in28("fx", ""); in28("bd", sus37g(400, 236, 2, 1)); }, T(8200)); });
    window.__q = function () { return { can: my === run && !n, P: [100, 190], open: open }; };
  }
  function clue2(cb) { // the toy shop: the toy boat is gone
    run++; var my = run, n = 0, open = false; cT31("Clue 2", "线索二");
    world(R30(0, 0, 600, 330, 0, "#FFE3B8") + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M' + (i * 80 + 20) + ' 0 V330"' + s19("#F5CF96", 14) + "/>"; }).join("") + R30(20, 12, 560, 50, 10, "#E5533D", "#7A1D10", 5) + tt9("TOY SHOP", 300, 50, 36, "#fff", 800) + R30(20, 282, 560, 20, 4, "#C98A45", "#5A3410", 5) + [[96, "robot"], [232, "bear"], [504, "duck"]].map(function (p) { return gAt(p[0], 280, 1.35, toy37(p[1])); }).join("") + '<g id="tp" class="tapc pk10"><g id="lf">' + R30(300, 118, 136, 160, 14, "#FFF7E3", "#C2284B", 6) + tt9("?", 368, 230, 88, "#C2284B", 800) + '</g></g><g id="gl"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Something is gone!</b> Tap the empty place!", "玩具店里少了一样东西！点一点空的地方！"); say("c2");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.plop34(); in28("lf", '<g class="pop28">' + R30(300, 104, 136, 174, 14, "#FFF7E3", "#C2284B", 6) + gAt(368, 222, 0.92, tboat37()) + tt9("toy boat", 368, 264, 28, "#1E2A4A", 800) + "</g>"); say("c2b", function () { open = true; nx32(cb); }); });
    window.__q = function () { return { can: my === run && !n, P: [368, 200], open: open }; };
  }
  function clue3(cb) { // three clouds of fog; behind them a toy boat with a shadow
    run++; var my = run, n = 0, open = false, CX = [150, 300, 450]; cT31("Clue 3", "线索三");
    world(har37({ t: "night", lh: false }) + '<g id="gl">' + gAt(300, 258, 0.95, '<g class="bobp34">' + pigb37g({}, 1) + "</g>") + "</g>" + [0, 1, 2].map(function (i) { return '<g id="fg' + i + '" class="tapc" transform="translate(' + CX[i] + ' 196)">' + fog37([[0, 0, 2.1], [-20, 56, 1.7], [30, -56, 1.5]]) + hit20(150, 240) + "</g>"; }).join("") + '<g id="fx" pointer-events="none"></g>');
    pn31("<b>The fog goes up!</b> Tap the clouds away!", "雾要散了！把雾一团一团点开！"); say("c3");
    var gone = [0, 0, 0]; [0, 1, 2].forEach(function (i) { ends37("fg", i, function () { if (my !== run || locked() || gone[i]) return; gone[i] = 1; n++; SFX.whoosh(); arc34("fg" + i, [CX[i], 196], [CX[i] + (i - 1) * 160, -260], 0, T(700)); if (n === 3) { SFX.noi37(); later(function () { in28("gl", '<circle cx="276" cy="176" r="112" fill="#FFF3B0"' + s19("#E0B63A", 5) + "/>" + gAt(300, 270, 1.7, '<g class="bobp34">' + pigb37g({}, 1) + "</g>")); SFX.boing(); say("c3b", function () { open = true; nx32(cb); }); }, T(700)); } }); });
    window.__q = function () { return { can: my === run && n < 3, P: [CX[gone.indexOf(0)], 190], open: open }; };
  }
  function clue4(done) { // the noise comes from the toy boat
    run++; var my = run, n = 0; cT31("Clue 4", "线索四");
    world(har37({ t: "night", on: 0, fog: [[70, 236, 1.5], [420, 296, 1.5]] }) + '<g id="tp" class="tapc pk10"><g id="lf">' + gAt(230, 246, 0.8, '<g class="bobp34">' + pigb37g({}, 1) + "</g>") + '</g><rect x="150" y="130" width="160" height="150" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>It is night.</b> Tap the toy boat, and listen!", "又到晚上了，雾也来了……点一点玩具船，听一听！"); say("c4");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; hush(); SFX.noi37(); in28("fx", '<g class="pop28">' + [[1, 0], [1, 26], [-1, 0], [-1, 26]].map(function (p) { return '<path d="M' + (230 + p[0] * (52 + p[1])) + " 140 q" + p[0] * 16 + ' 22 0 44" fill="none"' + s19("#FFE45C", 7) + "/>"; }).join("") + "</g>"); later(function () { SFX.noi37(); say("c4b", function () { end37(done); }); }, T(1500)); });
    window.__q = function () { return { can: my === run && !n, P: [230, 220], open: !!n, id: "band" }; };
  }
  function end37(done) { // three taps on the lighthouse; the piglet; the last letters of the paper; home
    run++; var my = run, n = 0, open = false, wt = false, tag = false; gtitle.innerHTML = "<b>💡 Who is it?</b><span>到底是谁在叫？</span>";
    var PS = [[150, 0.75], [190, 1.05], [210, 1.35], [210, 1.75]];
    function boat(sh, o) { in28("sw", gAt(PS[n][0], 262 + n * 8, PS[n][1], '<g class="' + (n ? "pop36g" : "") + '"><g class="bobp34">' + pigb37g(o || {}, sh) + "</g></g>")); }
    function back() { in28("bg", har37({ t: "night", lh: false, fog: n > 1 ? 0 : n ? [[60, 240, 1.2]] : [[60, 236, 1.5], [330, 290, 1.5]] })); in28("bm", n ? '<path d="M490 58 L0 ' + [0, 170, 110, 40][n] + " V" + [0, 250, 280, 310][n] + ' L490 76Z" fill="#F7EFA6"/>' : ""); in28("lm", gAt(512, 262, 1.02, light37({ on: n }))); }
    world('<g id="bg"></g><g id="bm"></g><g id="sw"></g><g id="tp" class="tapc pk10"><g id="lm"></g><rect x="430" y="10" width="166" height="262" fill="#fff" fill-opacity="0"/></g><g id="ex"></g><g id="fx" pointer-events="none"></g>'); back(); boat(1);
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    pn31("<b>Light the lighthouse! Tap, tap, tap!</b>", "点三下灯塔，把海面照亮！"); say("end");
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || wt || n > 2) return; wt = true; hush(); n++; beepX(500 + n * 150, 0, 0.14, "triangle"); back(); boat(n < 3, { face: "sad" });
      if (n < 3) return say("l" + n, function () { wt = false; });
      SFX.chime(); confetti(40); $("tp").style.pointerEvents = "none"; task("A little piglet!", "原来是一只小猪！");
      say("l3", function () {
        boat(0, { face: "o", arm: "up" }); in28("ex", '<g class="pop28">' + R30(262, 74, 150, 60, 20, "#fff", "#5B6B86", 4) + tt9("Oink!", 337, 118, 40, "#A83E62", 800) + "</g>"); task("Oink! Oink!", "小猪只会说这一个词！");
        say("d1", function () { boat(0, { face: "sad" }); in28("ex", ""); sayAll(["d2", "d3"], function () { // the paper: the child puts the first letters back
          in28("ex", gAt(388, 48, 1, wrd37("oink", { hole: 1, fs: 58 }).h) + '<g id="lt" class="tapc">' + gAt(400, 180, 1.1, '<g class="hop36g">' + card37("oi", { fs: 52, w: 120 }) + "</g>") + hitAt(400, 180, 170, 110) + "</g>"); task("Finish the word!", "点一点字母，补好纸上的单词！"); say("b2"); tag = true;
          $("lt").addEventListener("click", function () { if (my !== run || locked() || !tag) return; tag = false; hush(); SFX.ding(); confetti(40); in28("ex", '<g class="pop28">' + gAt(388, 48, 1, wrd37("oink", { fs: 58, on: 1 }).h) + "</g>"); boat(0, { face: "o", arm: "up" }); SFX.fanfare(); task("You solved the case!", "你破案啦！");
            sayAll(["b3", "b3b"], function () { in28("bm", ""); in28("bg", har37({ t: "day", lh: false }) + dock37(286, 620)); in28("lm", ""); in28("ex", gAt(300, 48, 1, wrd37("oink", { fs: 50 }).h)); in28("sw", gAt(84, 284, 1.15, '<g class="hop36g">' + sailor37g({ arm: "up" }) + "</g>") + bol37g(500, 284, 0.95) + gAt(196, 284, 1.15, '<g class="hop36g">' + kid37g({ arm: "up" }) + "</g>") + gAt(300, 284, 1.45, '<g class="hop36g">' + pig37({ arm: "up" }) + "</g>") + gAt(400, 284, 1.05, mo37())); SFX.cheer(); task("Welcome home!", "小猪回家啦！");
              say("b4", function () { if (my !== run) return; open = true; nextBtn(function () { song37(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }); });
        }); });
      });
    });
    window.__p = function () { return { can: my === run && !wt && n < 3, open: open, S: [512, 140], n: n, tag: tag, m: my37() }; };
  }
  function hitAt(x, y, w, h) { return '<rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" fill="#fff" fill-opacity="0"/>'; }
