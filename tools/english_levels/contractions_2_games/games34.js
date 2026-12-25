  /* ===================== Who Took the n't? Four games, one garden, one hungry thief =====================
     A game is one mission without a stop. Nothing is explained before the child has tried; a mistake first does something funny,
     then one sentence explains it, then the voice reads again and the child tries again. Example sentences stay in English. */
  function can28(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  function in28(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  function rcq31(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.vt); }
  function pn31(en, zh, x) { panel.innerHTML = taskHTML(en, zh, x || ""); }
  function ok31(t) { note('<span class="ok">✓</span> ' + (t || "")); }
  function hush() { SAYN++; try { player.pause(); } catch (e) {} }
  function kim32() { return kid("k" + Math.floor(Math.random() * 1e6), 0, 0, 1, KIM); }
  function bolt32() { return prof(0, 0, 1).replace(/ id="[^"]*"/g, "").replace('class="pop"', ""); }
  function wrong33(k) { var x = D.X[k]; bad(x[1], x[2]); return x[0]; }
  function bear33(o) { return who22("bear")(o || "", ""); }
  SFX.clap33 = function () { var c = ac(); if (c) [0, 0.012].forEach(function (d) { hit4(c, c.destination, c.currentTime + d, "bandpass", 1500, 0.09, 0.5); }); };
  SFX.plop34 = function () { beepX(420, 0, 0.16, "sine"); beepX(210, 0.07, 0.2, "sine"); };
  SFX.spl34 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 700, 0.4, 0.7); SFX.plop34(); };
  SFX.honk34 = function () { [0, 0.24].forEach(function (t) { beepX(392, t, 0.09, "sawtooth"); beepX(494, t, 0.08, "sawtooth"); }); };
  SFX.yawn34 = function () { [330, 300, 260, 220, 190].forEach(function (f, i) { beepX(f, i * 0.14, 0.16, "triangle"); }); };
  // a card with a choice: O = values, pic(v), tapped once
  function pick31(o) {
    run++; var my = run, done = false; gtitle.innerHTML = "<b>" + o.t[0] + "</b><span>" + o.t[1] + "</span>";
    var n = o.O.length, w = o.w || Math.min(136, 560 / n - 12), H = o.h || 168;
    world(o.bg + o.O.map(function (v, i) { return '<g class="tapc pk10" data-i="' + i + '" transform="translate(' + (300 + (i - (n - 1) / 2) * (w + 14)) + " " + (o.y || 214) + ')"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="14" fill="#fff"' + s19("#FFB020", 5) + "/>" + o.pic(v) + "</g>"; }).join("") + '<g id="fx"></g>');
    pn31(o.t[2], o.t[3]); say(o.k);
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked() || done) return; done = true; SFX.chime(); var v = o.O[+e.getAttribute("data-i")]; e.querySelector("rect").setAttribute("stroke", "#1F9E5A"); if (o.say) say(o.say(v), function () { o.cb(v); }); else later(function () { o.cb(v); }, T(450)); }); });
    window.__k = function () { return { can: my === run && !done, X: o.O.map(function (_, i) { return 300 + (i - (n - 1) / 2) * (w + 14); }), Y: o.y || 214, k: o.k }; };
  }
  function guess34(cb) {
    pick31({ t: ["🔎 The n't thief", "n't 不见了，是谁拿走的？", "Every <b>n't</b> is gone! Who took them? <b>Guess!</b>", "牌子上的 n't 都不见了！猜一猜是谁拿走的，点一点！"], k: "guess", w: 150, O: ["bird", "bunny", "snail"], bg: gar34({ t: "dawn" }) + gAt(300, 206, 1, sg34("Frogs do☐ drive here!", { bite: 1, H: 142, fs: 26 })), y: 238, h: 150, pic: function (v) { return v === "bird" ? gAt(-6, 0, 1.4, bird16({ stand: 1 })) : v === "bunny" ? gAt(0, 64, 0.86, bun22({})) : gAt(0, 28, 1, snail34()); }, say: function (v) { return "g_" + v; }, cb: function (v) { my17.g = v; cb(); } });
  }
  // #id goes from a to b in an arc
  function arc34(id, a, b, hgt, ms, cb) { var my = run, t0 = 0; function f(t) { if (my !== run) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / Math.max(1, ms)), e = $(id); if (!e) return; e.setAttribute("transform", "translate(" + (a[0] + (b[0] - a[0]) * q).toFixed(1) + " " + (a[1] + (b[1] - a[1]) * q - hgt * 4 * q * (1 - q)).toFixed(1) + ")"); if (q < 1) window.requestAnimationFrame(f); else if (cb) cb(); } window.requestAnimationFrame(f); }
  function word34(id, t, x, y, fs, w) { return '<g id="' + id + '" class="tapc"><g transform="translate(' + x + " " + y + ')"><g id="' + id + 'b">' + R30(-w / 2, -28, w, 56, 14, "#fff", K33.p[0], 5) + tt9(t, 0, fs * 0.34, fs, K33.p[1], 800) + "</g></g></g>"; }

  /* ================= game 1: Frog Crossing. The letter that goes out makes room for the apostrophe ================= */
  function playG1(r, done, first) {
    if (first && !my17.g) return guess34(function () { playG1(r, done, first); });
    run++; var my = run, S = { busy: true }, it, miss = false, L = [], left = [], PY = 212, A0 = [32, 206], B0 = [566, 206], pw = 32;
    world(pond34({}) + '<path d="M0 186 Q40 176 62 196 Q74 222 58 250 Q30 262 0 256Z M600 186 Q560 176 538 196 Q526 222 542 250 Q570 262 600 256Z" fill="#9ADB72"' + s19("#2C6B1E", 5) + '/><g id="sg"></g><g id="pd"></g><g id="lt" pointer-events="none"></g><g id="wt">' + pad34("", "a", { w: 38 }).replace(/^/, '<g transform="translate(300 292)">') + '</g></g><g id="ap" transform="translate(300 284)">' + apo33(0.9, { up: 1 }) + '</g><g id="fr" transform="translate(32 206)"></g><g id="fx" pointer-events="none"></g>');
    function shelf(n) { in28("sg", R1.map(function (z, i) { return gAt(105 + i * 130, 52, 1, sg34(i < n ? z.w : "☐", { nostick: 1, H: 0, fs: 25, w: 122 })); }).join("")); }
    function pads(o) { // o.turt: this pad is a turtle
      o = o || {}; in28("pd", L.map(function (z, i) { return z.gone ? "" : '<g id="pa' + i + '" class="tapc"><g transform="translate(' + z.x + " " + PY + ')">' + (o.turt === i ? gAt(-6, 16, 0.62, '<g class="yawn34">' + turt28({ face: "o" }) + "</g>") : '<g class="bobp34" style="animation-delay:-' + i * 0.3 + 's">' + pad34(z.ch, z.c, { w: pw, on: z.on }) + "</g>") + hit20(pw * 2 + 6, 78) + "</g></g>"; }).join(""));
      L.forEach(function (z, i) { if (!z.gone) $("pa" + i).addEventListener("click", function () { go(i); }); });
    }
    function lay() { var a = it.a.split(""), n = a.length + 3, gp = Math.min(76, 410 / (n - 0.5)), w = gp * (n - 0.5), x = 300 - w / 2; pw = Math.min(33, gp * 0.46); L = a.map(function (c, i) { return { ch: c, c: "a", x: x + i * gp }; }).concat("not".split("").map(function (c, i) { return { ch: c, c: "b", x: x + (a.length + 0.5 + i) * gp, k: c }; })); left = it.two ? [a.length, a.length + 1] : [a.length + 1]; }
    function frog(o, x) { in28("fr", gAt(0, 0, 0.72, frog20(o || {}))); $("fr").setAttribute("transform", "translate(" + (x || A0).join(" ") + ")"); }
    function item() { it = R1[r]; miss = false; S.over = false; S.busy = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); lay(); in28("lt", ""); shelf(r); pads(); frog(); $("wt").style.visibility = ""; $("ap").setAttribute("transform", "translate(300 284)"); pn31(it.two ? "<b>Two letters</b> go out this time!" : "<b>Tap the letter that goes out!</b>", it.two ? "这次要去掉两个字母！点一点。" : "两个词要变成一个短词，帮青蛙过河。点一点要去掉的字母！", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.l); }); sayAll((it.two ? ["i1b"] : first && !S.told ? ["i1"] : []).concat([it.l])); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var z = L[i], p = [z.x, PY - 4];
      if (left.indexOf(i) < 0) { // the pad was a sleepy turtle
        miss = true; SFX.boing(); arc34("fr", A0, p, 60, T(480), function () { SFX.yawn34(); pads({ turt: i }); frog({ face: "o", arm: "up" }, [z.x, PY - 26]); later(function () { arc34("fr", [z.x, PY - 26], [z.x + 26, 300], 46, T(420), function () { SFX.spl34(); in28("fr", ""); in28("fx", splash17(z.x + 26, 292)); later(function () { in28("fx", ""); pads(); frog(); kick6("fr", "hit31", T(240)); say(wrong33(z.c === "a" ? "first" : z.ch), function () { S.busy = false; say(it.l); }); }, T(800)); }); }, T(900)); }); return;
      }
      left.splice(left.indexOf(i), 1); SFX.plop34(); in28("lt", '<g id="fl" transform="translate(' + z.x + " " + PY + ')"><g class="sink34">' + pad34(z.ch, z.c, { w: pw }) + "</g></g>"); z.gone = 1; pads(); later(function () { in28("lt", '<ellipse class="pop28" cx="' + z.x + '" cy="' + (PY + 4) + '" rx="26" ry="9" fill="none"' + s19("#D9F1FF", 4) + "/>"); }, T(480));
      if (left.length) { later(function () { S.busy = false; }, T(300)); return; }
      S.over = true; mark(!miss, rcq31(it, "fc-")); var gone = L.filter(function (q) { return q.gone; }), ax = gone.reduce(function (a, q) { return a + q.x; }, 0) / gone.length;
      later(function () { SFX.whoosh(); arc34("ap", [300, 284], [ax, PY - 2], 60, T(420), function () { in28("lt", gAt(ax, PY, 1, pad34("", "b", { w: pw }))); $("wt").style.visibility = "hidden"; SFX.ding(); sparkle(ax, PY - 20, true); ok31("<b>" + it.w + "</b>"); var cw = wd20(it.w, 40) + 48; in28("fx", gAt(300, 286, 1, '<g class="pop28">' + R30(-cw / 2, -30, cw, 60, 12, "#fff", "#8C4FE0", 5) + tt9(it.w, 0, 14, 40, K19, 800) + "</g>")); say(it.s); cross(); }); }, T(420));
      function cross() { // hop, hop, hop over the whole short word
        var P = L.filter(function (q) { return !q.gone; }).map(function (q) { return q.x; }).concat([ax]).sort(function (a, b) { return a - b; }).map(function (x) { return [x, PY - 6]; }).concat([B0]), k = 0, at = A0;
        (function hop() { var to = P[k]; beepX(330 + k * 55, 0, 0.14, "triangle"); arc34("fr", at, to, 34, T(240), function () { at = to; k++; if (k < P.length) return hop(); SFX.tune(); frog({ arm: "up" }, B0); shelf(r + 1); later(function () { r++; if (r >= R1.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } in28("fx", ""); item(); }, T(1100)); }); })();
      }
    }
    window.__a = function () { var P = {}; L.forEach(function (z, i) { if (!z.gone) P[i] = [z.x, PY]; }); return { can: can28(my, S), P: P, W: left.slice(), r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 2: Save Dad! The sign is right, or it needs n't ================= */
  function sdad34(o) { return gAt(0, 0, 1.12, side21("Ben", o || {}).split("#2F6FD6").join("#2FA36B").split("#33437F").join("#6E4E0C").split("#241A16").join("#5A3A1E")); }
  function dad34(o) { return "<g>" + person17("Dad", o || {}) + "</g>"; }
  function dads34() { // sits on a bench: the seat is at y = 0
    return '<svg x="-60" y="-104" width="120" height="110" viewBox="-60 -141 120 110">' + dad34({ arm: "up" }) + "</svg>" + [-13, 13].map(function (x) { return '<path d="M' + x + ' 0 V26"' + s19(K19, 20) + '/><path d="M' + x + ' 0 V26"' + s19("#6E4E0C", 14) + '/><ellipse cx="' + x + '" cy="32" rx="12" ry="7" fill="#1E2A4A"/>'; }).join(""); }
  function dadb34(paint) { return dad34() + '<circle cy="-92" r="23" fill="#5A3A1E"' + s19(K19, 3) + "/>" + (paint ? gAt(0, -30, 0.95, strp34()) + gAt(0, -58, 0.95, strp34()) : ""); }
  var SC34 = { // what stands on the way; s: 0 before, 1 after a right answer, 2 after a wrong answer; w: where Dad stops
    bench: { pic: function () { return gAt(456, 300, 1, benchw34()) + gAt(322, 306, 0.9, bucket34()); }, x: 250, ok: function () { return gAt(256, 306, 1, dad34({ arm: "up" })); }, bad: function () { return gAt(456, 312, 1.06, '<g class="shk34">' + dadb34(1) + "</g>"); }, sfx: "boing" },
    tea: { pic: function () { return gAt(440, 304, 1.15, tea34(1)); }, x: 300, ok: function () { return gAt(330, 306, 1, dad34()) ; }, bad: function () { return gAt(330, 306, 1, '<g class="shk34">' + dad34({ face: "o", arm: "up" }) + '<g fill="none"' + s19("#8FA4C4", 6) + '><path d="M-32 -96 q-16 -10 -24 -26 M32 -96 q16 -10 24 -26 M-34 -84 q-18 0 -30 -8 M34 -84 q18 0 30 -8"/></g></g>'); }, sfx: "hic" },
    bees: { pic: function (b) { return gAt(520, 302, 1.05, hive34()) + (b === 2 ? "" : bee34(430, 214, 1.1) + bee34(470, 176, 1) + bee34(556, 160, 1.05)); }, x: 210, ok: function () { return gAt(200, 306, 1, dad34({ arm: "wave" })); }, bad: function () { return '<g class="flee34">' + gAt(330, 306, 1, sdad34({ run: 1, face: "o" })) + bee34(236, 210, 1.1) + bee34(206, 250, 1) + bee34(250, 262, 1.05) + "</g>"; }, sfx: "whoosh" },
    bridge: { pic: function () { return gAt(430, 262, 1.1, creek34()) + gAt(430, 272, 1.1, bridge34(1)); }, x: 250, ok: function () { return '<g class="walkr34">' + gAt(250, 306, 1, sdad34()) + "</g>"; }, bad: function () { return gAt(430, 318, 1, '<g class="shk34">' + dad34({ wet: 1, face: "o" }) + "</g>") + splash17(430, 312); }, sfx: "spl34" },
    chairs: { pic: function () { return gAt(330, 300, 0.92, bench23()) + gAt(516, 300, 0.7, bench23()); }, x: 190, ok: function () { return gAt(330, 264, 1, dads34()); }, bad: function () { return '<g transform="translate(176 304) rotate(-90)">' + dad34() + "</g>" + zz19(96, 246); }, sfx: "yawn34" }
  };
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, miss = false, BX = { n: 236, k: 366 }, BY = 168;
    world(gar34({ bare: 1 }) + '<g id="bk"></g><g id="sn"></g><g id="dd" class="mv"></g><g id="ex"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>');
    function sign(n, on) { in28("sn", gAt(300, 214, 1, sg34(it.a + " " + it.v + (n ? "n't" : "") + " " + it.b + ".", { H: 144, fs: 31, bite: !on }))); }
    function btn(on) { in28("bs", on ? '<g id="bn" class="tapc"><g transform="translate(' + BX.n + " " + BY + ')"><g id="bnb">' + ntp34(1.3) + hit20(110, 66) + '</g></g></g><g id="bk2" class="tapc"><g transform="translate(' + BX.k + " " + BY + ')"><g id="bk2b">' + R30(-44, -28, 88, 56, 16, "#DFF7E3", "#1F7A3E", 5) + '<path d="M-16 0 L-4 13 L18 -13" fill="none"' + s19("#1F7A3E", 9) + "/>" + hit20(110, 66) + "</g></g></g>" : ""); if (on) { $("bn").addEventListener("click", function () { hit(1); }); $("bk2").addEventListener("click", function () { hit(0); }); } }
    function walk(x0, x, ms, cb) { in28("dd", sdad34()); $("dd").style.transition = "none"; moveTo("dd", x0, 306, 0, 0); void $("dd").getBoundingClientRect(); moveTo("dd", x, 306, 0, ms); if (cb) later(cb, ms + 40); }
    function item() { it = R2[r]; miss = false; S.over = false; S.busy = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("ex", ""); in28("bk", SC34[it.id].pic()); sign(0); btn(1); walk(-50, 84, T(1300), function () { if (!S.busy && !S.over) { in28("dd", dad34()); } }); sayAll((first && !S.told ? ["i2"] : []).concat([it.p])); S.told = 1; }
    function hit(n) {
      if (!can28(my, S)) return; S.busy = true; hush(); var c = SC34[it.id], right = n === it.need; kick6(n ? "bnb" : "bk2b", "hit31", T(240)); sign(n, right); SFX[right ? "ding" : "pop"]();
      if (right) { S.over = true; mark(!miss, rcq31(it, "sd-")); btn(0); ok31("<b>" + it.ans + "</b>"); say(it.f); walk(84, c.x, T(1000), function () { in28("dd", ""); in28("ex", c.ok()); confetti(12); SFX.tune(); later(function () { r++; if (r >= R2.length) { SFX.cheer(); confetti(40); return later(done, T(1000)); } item(); }, T(2300)); }); return; }
      miss = true; btn(0); walk(84, c.x, T(900), function () { in28("dd", ""); if (it.id === "bees") in28("bk", c.pic(2)); in28("ex", c.bad()); SFX[c.sfx](); later(function () { say(wrong33(it.id), function () { in28("ex", ""); in28("bk", c.pic()); in28("dd", dad34()); $("dd").style.transition = "none"; moveTo("dd", 84, 306, 0, 0); sign(0); btn(1); S.busy = false; say(it.p); }); }, T(1300)); });
    }
    pn31("<b>Save Dad! Is the sign right?</b>", "看看画面：牌子说得对，点 ✓；说得不对，点 n't 把它加上去。", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.p); });
    window.__b = function () { return { can: can28(my, S), X: [BX.n, BX.k], Y: BY, w: it.need ? 0 : 1, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 3: Magic Beanstalk. Water runs through the right word ================= */
  var PC34 = { // the small picture: 300 x 200
    fish: function () { return pic34(1) + gAt(150, 170, 1.15, '<g class="swm34">' + who21("fish")("", "") + "</g>"); },
    turtle: function () { return pic34() + '<path d="M0 170 H300" fill="none"' + s19("#C98A45", 26) + "/>" + gAt(140, 176, 1.25, turt28({ go: "slow" })); },
    ducks: function () { return pic34() + gAt(66, 164, 1.1, side21("duck", {})) + gAt(148, 164, 1.1, side21("duck", {})) + gAt(232, 172, 0.8, boots23()); },
    bunny: function (out) { return pic34() + (out ? "" : '<clipPath id="hol34"><rect x="0" y="0" width="300" height="150"/></clipPath>') + '<path d="M58 186 Q62 92 150 88 Q238 92 242 186Z" fill="#A8703A"' + s19("#5A3410", 5) + '/><path d="M96 186 Q98 112 150 110 Q202 112 204 186Z" fill="#3A2110"/>' + '<g clip-path="url(#hol34)">' + gAt(150, 206, 0.74, bun22({})) + '</g><path d="M96 186 Q98 158 150 158 Q202 158 204 186Z" fill="#A8703A"' + s19("#5A3410", 4) + "/>" + gAt(266, 172, 1.1, carr22()); }
  };
  function pic34(water) { return '<rect width="300" height="200" fill="#BFE8FF"/>' + (water ? '<path d="M0 60 Q38 50 75 60 T150 60 T225 60 T300 60 V200 H0Z" fill="#6EC1F2"' + s19("#2F7FC4", 5) + '/><path d="M40 200 Q30 170 44 150 M260 200 Q272 176 258 156"' + s19("#2C8A4A", 8) + ' fill="none"/>' : '<path d="M0 130 Q150 112 300 130 V200 H0Z" fill="#9ADB72"' + s19("#5DA83E", 4) + "/>"); }
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, miss = false, O = [], PY = [104, 165, 226], VX = 516, CX = 432, TY = 300;
    world(gar34({ bare: 1 }) + '<g id="pc"></g><path d="M' + CX + " 88 V296 H" + (VX - 14) + '" fill="none"' + s19("#5B6B86", 26) + '/><path d="M' + CX + " 88 V296 H" + (VX - 14) + '" fill="none"' + s19("#C4CFDF", 17) + '/><g id="ps"></g><g id="wt" pointer-events="none"></g><g id="vn"></g><g id="fr" transform="translate(' + VX + ' 300)"></g><g id="bo"></g><g id="sn"></g><g id="fx" pointer-events="none"></g>');
    function top(n) { return [VX, TY - (n ? n * 52 : 0)]; }
    function vine(n) { in28("vn", '<ellipse cx="' + VX + '" cy="302" rx="42" ry="10" fill="#8A5A34"' + s19("#4A2C12", 4) + "/>" + gAt(VX, TY, 0.9, vine34(n))); }
    function frog(n, o) { in28("fr", gAt(n ? 0 : 54, n ? 2 : 6, 0.6, frog20(o || {}))); var p = top(n); $("fr").setAttribute("transform", "translate(" + p.join(" ") + ")"); }
    function sent(w) { in28("sn", line30([[it.a, ""], [w ? it.w : "☐", w ? "s" : ""], [it.b + ".", ""]].reduce(function (a, z) { return a.concat(z[1] ? [z] : z[0].split(" ").map(function (q) { return [q, ""]; })); }, []), 228, 32, 29, 430).h); }
    function pipes(f) { // f: water runs in this one
      in28("ps", O.map(function (w, i) { var y = PY[i], on = f === i; return '<g id="pp' + i + '" class="tapc"><g id="pp' + i + 'b"><path d="M' + 240 + " " + y + " H" + (CX - 8) + '"' + s19("#5B6B86", 50) + '/><path d="M240 ' + y + " H" + (CX - 8) + '"' + s19(on ? "#8FD3F7" : "#fff", 41) + "/>" + tt9(w, 336, y + 10, 29, K33.p[1], 800) + '<g transform="translate(232 ' + y + ')"><g class="' + (on ? "spin34" : "") + '"><circle r="21" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M-13 0 H13 M0 -13 V13"' + s19("#fff", 6) + "/></g></g></g>" + '<rect x="204" y="' + (y - 29) + '" width="226" height="58" fill="#fff" fill-opacity="0"/></g>'; }).join("")); O.forEach(function (w, i) { $("pp" + i).addEventListener("click", function () { go(i); }); });
    }
    function bolt(wet) { in28("bo", gAt(108, 318, 0.6, '<g class="' + (wet ? "shk34" : "") + '">' + bolt32() + (wet ? wet17(150) : "") + "</g>")); }
    function pic() { in28("pc", R30(14, 72, 186, 126, 10, "#FFD84D", "#8A5A08", 4) + '<svg x="21" y="79" width="172" height="112" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice">' + PC34[it.id]() + "</svg>"); }
    function item() { it = R3[r]; miss = false; S.over = false; S.busy = false; O = shuffle(it.o.slice()); title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("wt", ""); in28("fx", ""); pic(); sent(); pipes(); bolt(); vine(r); frog(r); sayAll((first && !S.told ? ["i3"] : []).concat([it.p])); S.told = 1; }
    function water(d, ms, w) { in28("wt", '<path d="' + d + '" fill="none" class="flow34" pathLength="100" style="animation-duration:' + ms + 'ms"' + s19("#2F9BE8", w || 13) + "/>"); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var y = PY[i]; SFX.whoosh();
      if (O[i] === it.w) { S.over = true; mark(!miss, rcq31(it, "bs-")); pipes(i); sent(1); SFX.ding(); ok31("<b>" + it.a + " " + it.w + " " + it.b + ".</b>"); water("M" + CX + " " + y + " V296 H" + (VX - 14), T(800)); say(it.f);
        later(function () { vine(r + 1); kick6("vn", "grow34", T(700)); [392, 494, 587, 784].forEach(function (f, z) { beepX(f, z * 0.12, 0.16, "triangle"); }); frog(r, { arm: "up" }); var a = top(r), b = top(r + 1); arc34("fr", a, b, 26, T(700), function () { frog(r + 1, { arm: "up" }); sparkle(b[0], b[1] - 40, true); }); later(function () { r++; if (r >= R3.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }, T(2300)); }, T(850)); return; }
      miss = true; pipes(i); water("M210 " + y + " Q150 " + (y - 10) + " 112 236", T(480), 15); later(function () { SFX.spl34(); in28("fx", splash17(108, 238)); bolt(1); }, T(480));
      later(function () { in28("wt", ""); in28("fx", ""); pipes(); say(wrong33(/^(isn't|aren't)$/.test(O[i]) ? "be" : O[i] === "don't" ? "dont" : "doesnt"), function () { bolt(); S.busy = false; say(it.p); }); }, T(1500));
    }
    pn31("<b>Turn on the right water pipe!</b>", "空格里用哪个词？点一点对的水管，浇大豆藤！", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.p); });
    window.__c = function () { return { can: can28(my, S), X: [330, 330, 330], Ys: PY, O: O, w: it.w, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 4: My Funny Garden. The child makes the rules, the animals try ================= */
  var NM34 = { frog: "Frogs", duck: "Ducks", bear: "Bears", cat: "Cats" };
  function car34(who) { var f = function (x) { return '<svg x="' + (x - 40) + '" y="-104" width="80" height="78" viewBox="-60 -118 120 117">' + who21(who)("", "") + "</svg>"; }; return f(-24) + f(26) + '<path d="M-78 -14 Q-80 -42 -56 -44 H44 Q74 -42 84 -22 V-12 H-78Z" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M56 -44 L44 -66"' + s19("#5B6B86", 5) + '/><circle cx="76" cy="-26" r="6" fill="#FFE27A"' + s19("#8E2415", 3) + '/>' + [-46, 50].map(function (x) { return '<circle cx="' + x + '" cy="-10" r="15" fill="#2A3350"' + s19("#0E1630", 4) + '/><circle cx="' + x + '" cy="-10" r="6" fill="#E3E8F0"/>'; }).join(""); }
  function dog34(v) { return act20(function (a, f) { return pup20({ c: "W", arm: a, face: f }); }, v || ""); }
  function bea34(v) { return act20(function (a, f) { return who21("bear")(a, f); }, v || ""); }
  function pals34() { return { all: gAt(92, 312, 1, kim32()) + gAt(168, 314, 1, mo28({ still: 1 })) + gAt(442, 312, 0.9, frog20({ arm: "up" })) + gAt(522, 312, 1, bear33("up")) }; }
  function my34() { return { g: my17.g || "bird", who: my17.who || "frog", cat: my17.cat || "sing", you: my17.you || "sleep" }; }
  function rule34(id, w) { var m = my34(); return id === "who" ? NM34[m.who] + " " + w + " drive here!" : id === "cat" ? "The dog " + w + " " + m.cat + " here!" : id === "you" ? "You " + w + " " + m.you + " here!" : "We " + w + " sad here!"; }
  // the garden with the signs that stand already
  function mine34(n) { return gar34({}) + D.G4.slice(0, n).map(function (z, i) { return gAt([98, 300, 502, 300][i], 214, 1, sm34(z.id, z.w)); }).join(""); }
  function sm34(id, w) { return sg34(rule34(id, w).replace(/ (sing|dance|jump|sleep|drive) here/, "|$1 here"), { H: 54, fs: 18, w: 188 }); }
  function playG4(r, done, first) {
    var it = R4[r], id = it.id, nx = function (v) { my17[id] = v; playG4(r, done, first); }, tl = function (e, z) { return ["4. My Funny Garden", "我的搞笑花园 · " + (r + 1) + " / 4", e, z]; }, m, AC = ["sing", "dance", "jump", "sleep"];
    if (id !== "we" && !my17[id]) {
      if (id === "who") return pick31({ t: tl("Who <b>drives</b> into your garden?", "谁开着车来你的花园？选一选！"), k: "pwho", O: ["frog", "duck", "bear", "cat"], bg: mine34(r), y: 232, h: 150, pic: function (v) { return gAt(0, 40, 0.86, who21(v)("", "")) + tt9(NM34[v], 0, 66, 21, K19, 800); }, cb: nx });
      var o = id === "cat" ? AC.slice(0, 3) : AC.filter(function (v) { return v !== my17.cat; }).slice(-3);
      return pick31({ t: tl(id === "cat" ? "What does the <b>dog</b> do?" : "What does the <b>bear</b> do?", id === "cat" ? "小狗来你的花园做什么？选一选！" : "小熊来你的花园做什么？选一选！"), k: id === "cat" ? "pcat" : "pyou", O: o, bg: mine34(r), y: 232, h: 156, pic: function (v) { return gAt(0, 42, 0.78, (id === "cat" ? dog34 : bea34)(v)) + tt9(v, 0, 68, 22, K19, 800); }, cb: nx });
    }
    run++; m = my34(); var my = run, S = { busy: false }, miss = false, O = shuffle(it.o.slice()), BX = [172, 300, 428], BY = id === "we" ? 176 : 232, key = id === "who" ? "who_" + m.who : id === "cat" ? "cat_" + m.cat : id === "you" ? "you_" + m.you : "we", qk = "q_" + key, fk = "b_" + key;
    var card = { id: id, tag: it.tag, q: rule34(id, "☐"), ans: it.w, opts: it.o, vt: rule34(id, it.w) };
    world('<g id="mn">' + mine34(id === "we" ? 0 : r) + '</g><g id="sn"></g><g id="ac"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>'); title(GAMES[3], (r + 1) + " / 4");
    function sent(w) { in28("sn", gAt(300, 84, 1, sg34(rule34(id, w || "☐"), { nostick: 1, H: 0, fs: 35 }))); }
    function btns(on) { in28("bs", on ? O.map(function (w, i) { return word34("bq" + i, w, BX[i], BY, 27, 118); }).join("") : ""); if (on) O.forEach(function (w, i) { $("bq" + i).addEventListener("click", function () { hit(i); }); }); }
    function guest(v) { return id === "who" ? car34(m.who) : id === "cat" ? dog34(v ? m.cat : "") : bea34(v ? m.you : ""); }
    if (id === "we") in28("ac", pals34().all); sent(); btns(1);
    pn31("<b>Make your rule!</b> Tap the right word!", "给你的花园定规则！空格里用哪个词？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { say(qk); });
    function hit(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var w = O[i]; kick6("bq" + i + "b", "hit31", T(240));
      if (w === it.w) {
        S.over = true; mark(!miss, rcq31(card, "fg-")); SFX.ding(); sent(it.w); btns(0); ok31("<b>" + rule34(id, it.w).replace(/</g, "") + "</b>");
        if (id === "we") { in28("mn", mine34(3)); SFX.tune(); confetti(30); return say(fk, function () { SFX.cheer(); clue4(done); }); }
        return say(fk, function () { if (id === "who") SFX.honk34(); in28("ac", '<g class="in34">' + gAt(300, 314, 1.15, guest()) + "</g>"); later(function () { SFX.scr34(); in28("ac", gAt(300, 314, 1.15, guest()) + '<g class="pop28">' + R30(384, 176, 70, 50, 14, "#fff", "#B5431B", 4) + tt9("!", 419, 214, 38, "#D6321E", 800) + "</g>"); say(id === "cat" ? "no2" : "no1", function () { SFX.whoosh(); in28("ac", '<g class="out34">' + gAt(300, 314, 1.15, '<g transform="scale(-1 1)">' + guest() + "</g>") + "</g>"); later(function () { if (r + 1 >= R4.length) { SFX.cheer(); return clue4(done); } playG4(r + 1, done, false); }, T(1100)); }); }, T(1000)); });
      }
      miss = true; btns(0);
      if (id === "we") { SFX.hic(); in28("fx", '<g class="pop28">' + cloud31(300, 196, 2.1, "#9DB4CC", "#4A5B78") + [250, 280, 310, 340].map(function (x, k) { return '<path class="rn34" style="animation-delay:-' + k * 0.2 + 's" d="M' + x + ' 236 l-5 18"' + s19("#2F6FD6", 5) + "/>"; }).join("") + "</g>"); }
      else { if (id === "who") SFX.honk34(); else SFX.boing(); in28("ac", '<g class="' + (id === "who" ? "drv34" : "") + '">' + gAt(300, 314, 1.1, guest(1)) + "</g>"); }
      later(function () { say(wrong33(id === "we" ? (w === "isn't" ? "we1" : "we2") : id === "you" ? (w === "isn't" ? "be" : "you2") : /^(isn't|aren't)$/.test(w) ? "be" : w === "don't" ? "dont" : "doesnt"), function () { in28("fx", ""); if (id !== "we") in28("ac", ""); btns(1); S.busy = false; say(qk); }); }, T(1700));
    }
    window.__d = function () { return { can: can28(my, S), id: id, O: O, w: it.w, X: BX, Y: BY, r: r, over: S.over }; };
    sayAll((first && !my17.told ? ["i4"] : []).concat([qk])); my17.told = 1;
  }
  SFX.scr34 = function () { [900, 500, 1100, 300].forEach(function (f, i) { beepX(f, i * 0.07, 0.07, "sawtooth"); }); };

  /* ---------- the clues between the games ---------- */
  function clue31(i, cb) { return [clue1, clue2, clue3][i](cb); }
  function cT31(t, zh) { gtitle.innerHTML = "<b>🔍 " + t + "</b><span>" + zh + "</span>"; }
  function nx32(cb) { nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }
  function clue1(cb) { // a leaf with tiny bites
    run++; var my = run, n = 0, open = false; cT31("Clue 1", "线索一");
    world(gar34({}) + '<g id="tp" class="tapc pk10"><g id="lf">' + gAt(300, 262, 1, '<g class="bob28">' + gAt(0, 0, 0.9, cut34("M-50 26 Q-62 -36 0 -44 Q62 -36 56 6 Q20 40 -50 26Z", [], 4, "")) + "</g>") + '</g><rect x="200" y="170" width="200" height="140" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Look, a leaf!</b> Tap it!", "看，一片叶子！点一点，拿近看看！"); say("c1");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; [0, 0.16, 0.32].forEach(function (t) { beepX(1200, t, 0.06, "square"); beepX(700, t + 0.05, 0.05, "square"); }); in28("lf", '<g class="pop28"><circle cx="300" cy="170" r="128" fill="#FFFDF2"' + s19("#1E2A4A", 12) + '/><path d="M392 260 L446 312"' + s19("#1E2A4A", 22) + "/>" + bites34(296, 176, 1.65) + "</g>"); later(function () { say("c1b", function () { open = true; nx32(cb); }); }, T(500)); });
    window.__q = function () { return { can: my === run && !n, P: [300, 250], open: open }; };
  }
  function clue2(cb) { // a silk thread: three taps, up into the tree
    run++; var my = run, n = 0, open = false, SEG = ["M40 286 Q110 230 180 282", "M180 282 Q250 320 330 268", "M330 268 Q420 220 452 120"], PT = [[110, 262], [256, 296], [414, 212]]; cT31("Clue 2", "线索二");
    world(gar34({}) + tree20(470, 292, 2.1) + '<g id="th"></g><g id="fx" pointer-events="none"></g>');
    function draw() { in28("th", SEG.map(function (d, i) { return i < n ? thr34(d) : i === n ? '<g id="t' + i + '" class="tapc"><circle class="pls34" cx="' + PT[i][0] + '" cy="' + PT[i][1] + '" r="26" fill="#FFF3B0"' + s19("#E0B63A", 4) + "/>" + thr34(d) + '<path d="' + d + '" fill="none" stroke="#fff" stroke-opacity="0" stroke-width="60"/></g>' : ""; }).join("")); if (n < 3) $("t" + n).addEventListener("click", tap); }
    function tap() { if (my !== run || locked() || n > 2) return; n++; [660, 880, 1100].forEach(function (f, z) { beepX(f + n * 80, z * 0.07, 0.12, "sine"); }); draw(); if (n < 3) return; say("c2b", function () { open = true; nx32(cb); }); }
    pn31("<b>A long, soft thread!</b> Follow it! Tap, tap, tap!", "一根又长又软的丝线！点一点，跟着它走！"); draw(); say("c2");
    window.__q = function () { return { can: my === run && n < 3, P: PT[Math.min(n, 2)], open: open }; };
  }
  function clue3(cb) { // a bed made of n't under a leaf
    run++; var my = run, n = 0, open = false; cT31("Clue 3", "线索三");
    world(gar34({ t: "dawn" }) + '<g id="bd"></g><g id="tp" class="tapc pk10"><g id="lf">' + gAt(300, 268, 1, '<g class="bob28"><path d="M-150 26 Q-120 -86 0 -84 Q130 -80 156 22 Q0 52 -150 26Z" fill="#7CCB55"' + s19("#2C6B1E", 5) + '/><path d="M-140 24 Q0 -10 120 -18" fill="none"' + s19("#4E9A34", 5) + "/></g>") + '</g><rect x="140" y="170" width="320" height="140" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("Something is under this big leaf! <b>Tap it!</b>", "大叶子下面有东西！点一点，掀开看看！"); say("c3");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.whoosh(); in28("bd", gAt(300, 290, 1.7, bed34())); $("lf").innerHTML = ""; sparkle(300, 220, true); SFX.chime(); say("c3b", function () { open = true; nx32(cb); }); });
    window.__q = function () { return { can: my === run && !n, P: [300, 240], open: open }; };
  }
  function branch34(t) { return sky34(t || "") + '<path d="M0 252 Q150 230 300 246 T600 240 V330 H0Z" fill="#5CB35C"' + s19("#2C6B1E", 5) + '/><path d="M-10 62 Q200 40 380 70 T610 52"' + s19("#5A3410", 30) + ' fill="none"/><path d="M-10 62 Q200 40 380 70 T610 52"' + s19("#9A6233", 20) + ' fill="none"/>' + [[70, 40, -1], [180, 30, 1], [440, 48, -1], [540, 36, 1], [120, 78, 1], [500, 84, -1]].map(function (p) { return '<g transform="translate(' + p[0] + " " + p[1] + ") scale(" + p[2] + ' 1)"><path d="M0 0 Q18 -26 54 -12 Q34 14 0 0Z" fill="#A6DD72"' + s19("#2C6B1E", 4) + "/></g>"; }).join(""); }
  function clue4(done) { // the pouch on the branch moves
    run++; var my = run, n = 0; cT31("Clue 4", "线索四");
    world(branch34() + '<g id="tp" class="tapc pk10"><g transform="translate(300 66)"><g id="co">' + gAt(0, 0, 1.15, coc34(0)) + '</g></g><rect x="220" y="60" width="160" height="190" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Look up!</b> What is on the branch? Tap it!", "抬头看！树枝上挂着什么？点一点！"); say("c4");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; [0, 0.2, 0.4].forEach(function (t) { beepX(190, t, 0.1, "square"); }); $("co").setAttribute("class", "wig34"); say("c4b", function () { end31(done); }); });
    window.__q = function () { return { can: my === run && !n, P: [300, 160], open: !!n, id: "band" }; };
  }
  function end31(done) { // three taps: a butterfly
    run++; var my = run, n = 0, open = false, wt = false; gtitle.innerHTML = "<b>💡 Who is it?</b><span>到底是谁拿走了 n't？</span>";
    world('<g id="bg">' + branch34() + '</g><g id="tp" class="tapc pk10"><g transform="translate(300 66)"><g id="co">' + gAt(0, 0, 1.15, coc34(0)) + '</g></g><rect x="220" y="60" width="160" height="190" fill="#fff" fill-opacity="0"/></g><g id="bf"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Open it! Tap, tap, tap!</b>", "点三下，打开看看！"); say("end");
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || wt || n > 2) return; wt = true; hush(); n++; beepX(900, 0, 0.12, "square"); beepX(500, 0.05, 0.12, "square"); in28("co", gAt(0, 0, 1.15, coc34(n))); kick6("co", "wig34", T(500));
      if (n < 3) return say("e" + n, function () { wt = false; });
      SFX.cheer(); confetti(50); $("tp").style.pointerEvents = "none"; in28("bf", '<g class="rise34">' + gAt(300, 190, 1.35, bfly34({})) + "</g>"); panel.querySelector(".task").innerHTML = "<b>A butterfly!</b><small>是一只蝴蝶！</small>";
      say("e3", function () { // long ago, in gray: the caterpillar and its sign
        in28("bg", '<g class="old34">' + gar34({ bare: 1 }) + gAt(390, 214, 1, sg34("The caterpillar can't fly.", { H: 118, fs: 25 })) + gAt(150, 300, 1.7, cater34({ face: "sad" })) + "</g>"); $("tp").style.visibility = "hidden"; in28("bf", gAt(530, 262, 0.72, bfly34({}))); panel.querySelector(".task").innerHTML = "<b>I was a little caterpillar.</b><small>从前我是一条毛毛虫，看到这块牌子好难过！</small>";
        sayAll(["e4", "e5"], function () {
          in28("bg", gar34({}) + ["who", "cat", "you"].map(function (k, i) { return gAt([100, 300, 500][i], 262, 1, sm34(k, D.G4[i].w)); }).join("")); in28("bf", '<g class="fly34">' + gAt(300, 120, 1.2, bfly34({ nt: 1 })) + "</g>"); SFX.tune(); panel.querySelector(".task").innerHTML = "<b>Now I can fly! Here are your n't signs!</b><small>现在我会飞了！n't 都还给你们！</small>";
          sayAll(["e6", "e7"], function () { if (my !== run) return; open = true; nextBtn(function () { song31(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); });
        });
      });
    });
    window.__p = function () { return { can: my === run && !wt && n < 3, open: open, S: [300, 160], n: n, m: my34() }; };
  }
