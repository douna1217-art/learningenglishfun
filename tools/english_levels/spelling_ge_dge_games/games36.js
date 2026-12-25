  D30.a = K36.s; D30.b = K36.l; D30.s = K36.d; D30.p = K36.g;
  /* ---------- a card with a choice, at the places o.X (all at the height o.y) ---------- */
  function pick36(o) {
    run++; var my = run, done = false; gtitle.innerHTML = "<b>" + o.t[0] + "</b><span>" + o.t[1] + "</span>"; var w = o.w, H = o.h, y = o.y;
    world(o.bg + o.O.map(function (v, i) { return '<g class="tapc pk10" data-i="' + i + '" transform="translate(' + o.X[i] + " " + y + ')"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="14" fill="#fff"' + s19("#FFB020", 5) + "/>" + o.pic(v) + "</g>"; }).join("") + '<g id="fx"></g>');
    pn31(o.t[2], o.t[3]); say(o.k);
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked() || done) return; done = true; SFX.chime(); var v = o.O[+e.getAttribute("data-i")]; e.querySelector("rect").setAttribute("stroke", "#1F9E5A"); e.querySelector("rect").setAttribute("fill", "#DDF7E8"); if (o.say) say(o.say(v), function () { o.cb(v); }); else later(function () { o.cb(v); }, T(450)); }); });
    window.__k = function () { return { can: my === run && !done, X: o.X, Y: y, k: o.k }; };
  }
  function guess36(cb) {
    pick36({ t: ["🔎 The midnight fudge", "半夜的软糖", "Who takes the fudge every night? <b>Guess!</b>", "每天半夜，城堡冰箱里的软糖都不见了！会是谁？猜一猜，点一点！"], k: "guess", O: ["queen", "knight", "cook"], X: [272, 398, 524], w: 118, h: 200, y: 172,
      bg: hallg36g({ t: "night" }) + gAt(84, 314, 1.32, fridge36(1, '<ellipse cy="-56" rx="28" ry="5" fill="#fff"' + s19("#5B7FA8", 3) + "/>")) + gAt(176, 316, 0.7, mos36g({ face: "o" })), pic: function (v) { return v === "queen" ? gAt(0, 84, 1.1, queen36({})) : v === "knight" ? gAt(0, 84, 0.82, knight36()) : gAt(0, 84, 1.1, cook36({})); }, say: function (v) { return "g_" + v; }, cb: function (v) { my17.g = v; cb(); } });
  }
  SFX.sing36 = function () { [659, 784, 1046, 784, 1046].forEach(function (f, i) { beepX(f, i * 0.12, 0.13, "triangle"); }); };
  SFX.snap36 = function () { var c = ac(); if (!c) return; hit4(c, c.destination, c.currentTime, "bandpass", 1900, 0.05, 1.1); hit4(c, c.destination, c.currentTime + 0.004, "highpass", 2800, 0.03, 0.6); };
  SFX.wob36 = function () { [0, 1, 2, 3, 4, 5].forEach(function (i) { beepX(i % 2 ? 240 : 330, i * 0.09, 0.12, "sine"); }); };
  function put36(id, x, y, ms) { var e = $(id); if (!e) return; if (!ms) { e.style.transition = "none"; moveTo(id, x, y, 0, 0); void e.getBoundingClientRect(); } else moveTo(id, x, y, 0, ms); }
  // runs f(u) from 0 to 1 in ms, then cb
  function run36(ms, f, cb) { var my = run, t0 = 0; function s(t) { if (my !== run) return; t0 = t0 || t; var u = Math.min(1, (t - t0) / Math.max(1, ms)); f(u); if (u < 1) window.requestAnimationFrame(s); else if (cb) cb(); } window.requestAnimationFrame(s); }
  function ends36(id, i, f) { var e = $(id + i); if (e) e.addEventListener("click", function () { f(i); }); }

  /* ================= game 1: Noodle Attack! The magic is on its way: let it pass (ge) or send the guard in (dge) ================= */
  function playG1(r, done, first) {
    if (first && !my17.g) return guess36(function () { playG1(r, done, first); });
    run++; var my = run, S = { busy: true }, it, q, long, miss = false, O = ["ge", "dge"], BX = [262, 410], BY = 292, M0 = [464, 32], HV = [404, 112], G1 = [446, 184];
    world(hallg36g({ t: "day" }) + '<path d="M0 262 H600"' + s19("#A5662D", 4) + "/>" + balc36g() + '<g id="th"></g><g id="lt"></g><g id="ee"></g><g id="g1"></g><g id="wd"></g><g id="mg"></g><g id="ex"></g><g id="bs"></g><g id="dd"></g><g id="fx" pointer-events="none"></g>');
    function word(e) { in28("wd", gAt(258, 56, 1, e ? '<g class="pop28">' + word36g(it.w, { v: 1, e: 1, fs: 50, sign: 1 }) + "</g>" : word36g(it.w, { v: 1, fs: 50 }))); }
    function cons(u, o) { var c = q[0].split(""); in28("lt", c.map(function (z, i) { return gAt(318 - 58 - (c.length - 1 - i) * 50, 250, 0.92, let36g(z)); }).join("") + '<g id="vw">' + gAt(318, 250, 0.92, plain36g(vow36(q[1], u, o))) + "</g>"); }
    function vow(u, o, c) { in28("vw", gAt(318, 250, 0.92, '<g class="' + (c || "") + '">' + (S.over && (!long || u > 0.5) ? vow36(q[1], u, o) : plain36g(vow36(q[1], u, o))) + "</g>")); }
    function mage(o, x, y) { $("ee").setAttribute("transform", "translate(" + (x || 548) + " " + (y || 118) + ")"); in28("ee", gAt(0, 0, 0.92, e36(o))); }
    function spark(a, b, u) { // one big star and a tail of small ones, from a to b
      var L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, h = "", i; for (i = 4; i >= 0; i--) { var v = u - i * 21 / L; if (v < 0 && i) continue; h += star31(+(a[0] + (b[0] - a[0]) * v).toFixed(1), +(a[1] + (b[1] - a[1]) * v + Math.sin(i * 2 + u * 9) * 5 * (i ? 1 : 0)).toFixed(1), [22, 15, 12, 9, 7][i], i % 2 ? "#FF9AD5" : "#FFE45C", i % 2 ? "#9C2A6C" : "#9C5E00"); } return h; }
    var FL = 0; function sparks(a, b, ms, cb) { var me = ++FL; run36(ms, function (u) { if (me === FL) in28("mg", spark(a, b, u)); }, function () { if (me === FL && cb) cb(); }); }
    var FL = 0; function sparks(a, b, ms, cb) { var me = ++FL; run36(ms, function (u) { if (me === FL) in28("mg", spark(a, b, u)); }, function () { if (me === FL && cb) cb(); }); }
    function comes() { in28("mg", ""); mage({ cast: 1 }); SFX.zap20(); sparks(M0, HV, T(1500), function () { if (!S.over && !S.busy) in28("mg", '<g class="bobp34">' + spark(M0, HV, 1) + "</g>"); }); }
    function btn(on) { in28("bs", on ? O.map(function (t, i) { return btn36g("ca" + i, gAt(BX[i], BY, 1, card36(t, { fs: 42, w: 124 }))); }).join("") : ""); if (on) O.forEach(function (t, i) { ends36("ca", i, go); }); }
    function set() { in28("ex", ""); in28("dd", ""); in28("g1", ""); in28("th", TH36g[it.w](0)); cons(0); word(); comes(); btn(1); }
    function item() { it = R1[r]; q = W36[it.w]; long = !!q[3]; miss = false; S.over = false; S.busy = false; O = r % 2 ? ["dge", "ge"] : ["ge", "dge"]; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); set(); sayAll((first && !S.told ? ["i1"] : []).concat(["w_" + it.w])); S.told = 1; }
    function line() { // g and the magician come down: the whole word stands there
      var gx = long ? 394 : 476; in28("g1", gAt(gx, 250, 0.92, '<g class="pop28">' + g36() + "</g>")); arc34("ee", [548, 118], [gx + 78, 250], 20, T(420)); in28("ee", gAt(0, 0, 0.92, e36({}))); word(1); SFX.ding(); ok31("<b>" + it.w + "</b>"); say("y_" + it.w); in28("th", TH36g[it.w](1)); sparkle(258, 56, true);
      later(function () { r++; if (r >= R1.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }, T(2500));
    }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var g = O[i] === "dge", ok = O[i] === it.ans; btn(0); FL++; in28("mg", ""); if (ok) { S.over = true; mark(!miss, rcq31(it, "na-")); word(1); }
      if (g && ok) { // the guard jumps in like a goalkeeper
        SFX.whoosh(); in28("dd", gAt(0, 0, 0.92, d36({ arm: "stop" }))); return arc34("dd", [520, 400], [402, 250], 90, T(420), function () { sparks(HV, G1, T(260), function () { SFX.boing(); in28("mg", ""); in28("ex", '<g class="pop28">' + boing36(458, 176) + "</g>"); vow(0, { sing: 1 }, "hop35"); later(function () { in28("ex", ""); in28("dd", gAt(0, 0, 0.92, d36({ arm: "salute" }))); vow(0, { sing: 1 }); line(); }, T(420)); }); });
      }
      if (ok) return sparks(HV, [318, 170], T(620), function () { in28("mg", ""); SFX.sing36(); run36(T(420), function (u) { vow(u, { sing: 1 }); }, function () { vow(1, { sing: 1 }); line(); }); });
      miss = true;
      if (g) { // no job for the guard: the magic flicks d into the water bucket
        in28("ex", gAt(556, 322, 0.96, bucket36g())); SFX.whoosh(); in28("dd", gAt(0, 0, 0.92, d36({ arm: "stop" })));
        arc34("dd", [330, 430], [430, 262], 40, T(420), function () { sparks(HV, [430, 180], T(200), function () { in28("mg", ""); SFX.boing(); in28("dd", gAt(0, 0, 0.92, '<g class="spin34"><g transform="translate(0 50)">' + d36({ arm: "up", face: "o" }) + "</g></g>")); arc34("dd", [430, 220], [556, 290], 80, T(520), function () {
          SFX.spl34(); in28("dd", ""); in28("ex", gAt(552, 280, 0.7, d36({ arm: "shrug", face: "sad" })) + gAt(556, 326, 0.96, bucket36g()) ); in28("fx", splash17(530, 250)); later(function () { in28("fx", ""); }, T(550)); oops(); }); }); });
      } else { // nobody stands in the way: the thing gets long and soft
        sparks(HV, [318, 190], T(520), function () { in28("mg", ""); SFX.wob36(); vow(0.45, { sing: 1 }, "shk34"); in28("th", '<g class="wob36g">' + TH36g[it.w](2) + "</g>"); in28("ex", '<g class="pop28">' + boing36(318, 122) + "</g>"); oops(); });
      }
    }
    function oops() { later(function () { say(wrong33("e_" + it.w), function () { set(); S.busy = false; say("w_" + it.w); }); }, T(1000)); }
    pn31("<b>The magic is coming!</b> Tap the right ending!", "魔法飞来了！听一听，点出正确的词尾！", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    window.__a = function () { return { can: can28(my, S), X: BX, Y: BY, w: O.indexOf(it.ans), r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 2: Moat Ride. Steer the raft under the right arch ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, miss = false, O = ["ge", "dge"], B0 = [300, 304], X0 = AX36g;
    world('<g id="bg"></g><g id="fi"></g><g id="sg"></g><g id="pl"></g><g id="ta"></g><g id="rf" class="mv drag6"></g><g id="fx" pointer-events="none"></g>');
    function raft(o, h) { in28("rf", '<g id="rfb" class="' + ((o || {}).c || "bobp34") + '">' + raft36g(r + ((o || {}).more || 0), it.w, (o || {}).done, o) + "</g>"); }
    function home(ms) { if (!ms) put36("rf", B0[0], B0[1]); else moveTo("rf", B0[0], B0[1], 0, ms); }
    function river() { in28("bg", moat36g()); in28("fi", ""); in28("sg", O.map(function (t, i) { return gAt(X0[i], 38, 1, card36(t, { fs: 42, w: 124 })); }).join("")); in28("pl", gAt(300, 182, 1, '<g class="' + (r ? "pop28" : "") + '">' + pal36g(it.w, 1) + "</g>"));
      in28("ta", X0.map(function (x, i) { return btn36g("ar" + i, '<rect x="' + (x - 82) + '" y="2" width="164" height="214" fill="#fff" fill-opacity="0"/>'); }).join("")); [0, 1].forEach(function (i) { ends36("ar", i, go); }); }
    function item() { it = R2[r]; miss = false; S.over = false; S.busy = false; O = r % 2 ? ["ge", "dge"] : ["dge", "ge"]; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); river(); raft(); home(); sayAll((first && !S.told ? ["i2"] : []).concat(["w_" + it.w])); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var ok = O[i] === it.ans, x = X0[i]; SFX.whoosh(); if (ok) { S.over = true; mark(!miss, rcq31(it, "mr-")); raft({ done: 1 }); SFX.ding(); ok31("<b>" + it.w + "</b>"); say("y_" + it.w); }
      void $("rf").getBoundingClientRect(); moveTo("rf", x, ok ? 196 : 250, ok ? 0.36 : 0.62, T(700));
      if (ok) return later(slide, T(850));
      miss = true; later(function () { in28("fi", gAt(x, 142, 1, '<g class="grow34">' + fish36g() + "</g>")); SFX.boing(); }, T(420));
      later(function () { in28("fi", gAt(x, 142, 1.06, '<g class="shk34">' + fish36g("z") + "</g>")); SFX.achoo(); if (!S.ach) say("achoo"); S.ach = 1; raft({ c: "spin36g", face: "o", wet: 1 }); in28("fx", gAt(x, 226, 1, splash17(0, 0))); later(function () { in28("fx", ""); }, T(600)); moveTo("rf", B0[0], B0[1], 1, T(700)); }, T(1050));
      later(function () { in28("fi", gAt(x, 142, 1, fish36g())); in28("fx", ""); raft({ wet: 1, face: "o" }); say(wrong33("e_" + it.w), function () { in28("fi", ""); raft(); home(); S.busy = false; say("w_" + it.w); }); }, T(2300));
    }
    function slide() { // down the water slide; the judge, the stage ... hops on board
      in28("bg", slide36g()); in28("sg", ""); in28("ta", ""); in28("fi", ""); var P = [520, 250]; in28("pl", R30(438, 246, 170, 24, 5, "#B9C0CE", "#4A5468", 5) + '<g id="pp" transform="translate(520 250)">' + pal36g(it.w, 0.9) + "</g>");
      in28("rf", '<g transform="rotate(27)">' + raft36g(r, it.w, 1, { face: "o" }) + "</g>"); $("rf").style.transition = "none"; $("rf").style.transform = "translate(-60px,58px) scale(.8)"; SFX.whoosh(); void $("rf").getBoundingClientRect(); $("rf").style.transition = "transform " + T(900) + "ms ease-in"; $("rf").style.transform = "translate(262px,232px) scale(.8)";
      later(function () { SFX.spl34(); in28("rf", raft36g(r, it.w, 1)); $("rf").style.transform = "translate(246px,306px) scale(.9)"; in28("fx", gAt(330, 304, 1.4, splash17(0, 0))); later(function () { in28("fx", ""); }, T(420)); }, T(950));
      later(function () { SFX.boing(); arc34("pp", P, [330, 270], 80, T(480), function () { in28("pp", ""); in28("fx", ""); raft({ more: 1, done: 1, c: "hop36g" }); SFX.tune(); sparkle(300, 170, true); }); }, T(1500));
      later(function () { r++; if (r >= R2.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }, T(3100));
    }
    pn31("<b>Steer the raft to the right ending!</b>", "把木筏划进正确的桥洞！拖一拖木筏，或者点一点桥洞！", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    drag12("rf", function () { return B0; }, function () { return can28(my, S); }, null, function (x, y) { var i = x < 300 ? 0 : 1; if (Math.abs(x - 300) > 60) go(i); else home(T(250)); });
    window.__b = function () { return { can: can28(my, S), X: X0, Y: 120, w: O.indexOf(it.ans), r: r, over: S.over, id: it.id, raft: [300, 296] }; };
    item();
  }

  /* ================= game 3: Castle Cannon. Spell the word, fire the real thing, build a tower ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, st = 0, m1 = false, miss = false, O = [], BX = [], BY = 296;
    world(field36g() + '<g id="tw"></g><g id="cn"></g><g id="mo"></g><g id="pn"></g><g id="sh"></g><g id="wd"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>');
    function tower(n, c) { in28("tw", '<g class="' + (c || "") + '">' + R3.slice(0, n).map(function (z) { var t = TW36g[z.w]; return gAt(t[0], t[1], t[2], pile36g(z.w)); }).join("") + "</g>"); }
    function cannon(c) { in28("cn", gAt(170, 266, 0.86, cann36g({ c: c }))); }
    function mo(o) { in28("mo", gAt(52, 266, 0.98, mos36g(o))); }
    function word() { in28("wd", gAt(216, 54, 1, word36g(it.w, { v: st > 0, e: st > 1, fs: 46, sign: st > 1 }))); }
    function btn() { var n = st ? 2 : 3; O = st ? (r % 2 ? ["ge", "dge"] : ["dge", "ge"]) : S.V; BX = st ? [230, 370] : [190, 300, 410]; in28("bs", O.map(function (t, i) { return btn36g("cb" + i, gAt(BX[i], BY, 1, card36(t, { fs: 40, w: st ? 122 : 92 }))); }).join("")); O.forEach(function (t, i) { ends36("cb", i, go); }); }
    function item() { it = R3[r]; S.V = shuffle(it.vs.slice()); st = 0; m1 = miss = false; S.over = false; S.busy = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); tower(r); cannon(); mo(); in28("sh", ""); in28("pn", gAt(76, 122, 0.84, plan36g(it.w))); word(); btn(); sayAll((first && !S.told ? ["i3"] : []).concat(["w_" + it.w])); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; hush(); var t = O[i], ok = t === (st ? it.ans : it.v);
      if (ok && !st) { st = 1; SFX.ding(); word(); btn(); sparkle(216, 54); note(""); if (!S.t2) say("i3b"); S.t2 = 1; return; }
      S.busy = true; in28("bs", "");
      if (ok) return fire();
      // the cannon coughs, puffs soot and spits the letter out
      if (st) miss = true; else m1 = true; cannon("shk34"); SFX.cough();
      later(function () { SFX.boom19(); in28("fx", puff36g(120, 196, "#4A5060", "#1E2233")); mo({ soot: 1 }); in28("sh", gAt(0, 0, 0.8, card36(t, { fs: 40, w: st ? 122 : 78 }))); arc34("sh", [215, 200], [310, 300], 70, T(520), function () { SFX.boing(); arc34("sh", [310, 300], [400, 380], 40, T(380)); }); }, T(480));
      later(function () { in28("fx", ""); cannon(); in28("sh", ""); sayAll((S.soot ? [] : ["soot"]).concat([wrong33((st ? "e_" : "v_") + it.w)]), function () { S.soot = 1; mo(); btn(); S.busy = false; say("w_" + it.w); }); }, T(1700));
    }
    function fire() {
      S.over = true; st = 2; mark(!miss && !m1, m1 && !miss ? rcq31(Object.assign({ id: it.id + "v" }, it.tv), "cc-") : rcq31(it, "cc-")); word(); SFX.ding(); ok31("<b>" + it.w + "</b>"); say("y_" + it.w); in28("pn", ""); cannon("kck36g");
      later(function () { SFX.boom19(); in28("fx", puff36g(222, 196, "#fff", "#8A93B0")); var t = TW36g[it.w]; in28("sh", gAt(0, 0, t[2], pile36g(it.w))); arc34("sh", [222, 200], [t[0], t[1]], it.w === "bridge" ? 30 : 50 + r * 14, T(800), function () { in28("sh", ""); tower(r + 1, "hit31"); SFX.boom19(); SFX.tune(); in28("fx", ""); sparkle(t[0], t[1] - 30, true); mo({}); }); }, T(420));
      later(function () { r++; if (r >= R3.length) { SFX.cheer(); confetti(40); return later(done, T(1400)); } item(); }, T(2900));
    }
    pn31("<b>Build a tower up to the window!</b> Tap the letters!", "用大炮搭一座高塔！先点元音，再点词尾！", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    window.__c = function () { return { can: can28(my, S), X: BX, Y: BY, O: O, w: st ? it.ans : it.v, st: st, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 4: My Silent Movie ================= */
  var NM36 = ["Pip", "Toto", "Zuzu"];
  function my36() { return { g: my17.g || "cook", s: my17.s || "cat", n: my17.n || "Pip" }; }
  function frm36g(h, n) { // the film frame, and the scenes that are done on a strip below
    return R30(98, 58, 404, 226, 8, "#1E2233", "#0B1226", 4) + '<svg x="108" y="68" width="384" height="206" viewBox="0 6 600 322">' + h + "</svg>";
  }
  function playG4(r, done, first) {
    var it = R4[r], tl = function (e, z) { return ["4. My Silent Movie", "我的无声电影", e, z]; }, bg = R30(0, 0, 600, 330, 0, "#5A2A5E") + '<rect y="262" width="600" height="68" fill="#3A1A3E"/>';
    if (!my17.s) return pick36({ t: tl("Pick <b>your movie star</b>!", "选一位电影明星！"), k: "pstar", w: 150, h: 180, y: 190, X: [130, 300, 470], O: ["cat", "dog", "monkey"], bg: bg + lite36g(), pic: function (v) { return gAt(0, 72, 1.35, side21(v, {})); }, cb: function (v) { my17.s = v; playG4(r, done, first); } });
    if (!my17.n) return pick36({ t: tl("Pick <b>a name</b>!", "给明星取个名字！"), k: "pname", w: 150, h: 92, y: 266, X: [130, 300, 470], O: NM36, bg: bg + lite36g() + gAt(300, 206, 1.5, star36g()), pic: function (v) { return star31(0, -26, 13, "#FFD84D", "#9C5E00") + tt9(v, 0, 28, 38, "#5A2A5E", 800); }, say: function (v) { return "n_" + v.toLowerCase(); }, cb: function (v) { my17.n = v; playG4(r, done, first); } });
    run++; var my = run, m = my36(), S = { busy: false }, miss = false, s = it.s.replace("N", m.n), key = "s_" + it.w + "_" + (it.w === "huge" ? "x" : m.n.toLowerCase()), O = r % 2 ? ["ge", "dge"] : ["dge", "ge"], BX = [48, 552], BY = 170;
    world(bg + '<g id="fr"></g><g id="sn"></g><g id="st"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>'); title(GAMES[3], (r + 1) + " / 4");
    function strip(n) { in28("st", perf36g(300) + [0, 1, 2, 3].map(function (i) { var x = 178 + i * 82; return R30(x - 36, 288, 72, 38, 4, i < n ? "#FFF3C4" : "#5B6B86", "#0B1226", 4) + (i < n ? star31(x, 307, 13, "#FFD84D", "#9C5E00") : tt9(i + 1, x, 315, 22, "#fff", 800)); }).join("")); }
    function sent(z) { in28("sn", sen36g(s, it.w, z, 300, 30, 33, 592)); }
    function btn(on) { in28("bs", on ? O.map(function (t, i) { return btn36g("cd" + i, gAt(BX[i], BY, 1, R30(-42, -62, 84, 124, 14, "#fff", (t === "dge" ? K36.d : K36.g)[0], 6) + (t === "dge" ? tt9("d", -wd20("ge", 36) / 2, 12, 36, K36.d[1], 800) + tt9("ge", wd20("d", 36) / 2, 12, 36, K36.g[1], 800) : tt9("ge", 0, 12, 36, K36.g[1], 800)))); }).join("") : ""); if (on) O.forEach(function (t, i) { ends36("cd", i, hit); }); }
    function pic(z) { in28("fr", frm36g(scn36g(it.w, z))); }
    pic(0); sent(0); strip(r); btn(1);
    pn31("<b>Finish your silent movie!</b> Tap the right ending!", "补好字幕，明星马上开演！点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { say(key); });
    function hit(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); btn(0);
      if (O[i] === it.ans) {
        S.over = true; mark(!miss, rcq31(it, "sm-")); SFX.ding(); sent(1); ok31("<b>" + it.w + "</b>"); pic(1); if (it.w === "stage") SFX.tune(); else if (it.w === "fudge") { SFX.whoosh(); later(SFX.spl34, T(700)); } else SFX.whoosh(); strip(r + 1);
        var t = Date.now(); return say(key, function () { later(function () { if (r + 1 >= R4.length) return show36(done); playG4(r + 1, done, false); }, Math.max(T(500), T(3200) - (Date.now() - t))); });
      }
      miss = true; pic(2); if (it.w === "huge") SFX.hiss(); else if (it.w === "bridge") SFX.wob36(); else { SFX.boing(); later(SFX.boom19, T(260)); }
      later(function () { sayAll((my17.cut ? [] : ["cut"]).concat([wrong33("e_" + it.w)]), function () { my17.cut = 1; pic(0); btn(1); S.busy = false; say(key); }); }, T(1500));
    }
    window.__d = function () { return { can: can28(my, S), id: it.w, O: O, w: it.ans, X: BX, Y: BY, r: r, over: S.over, n: key }; };
    sayAll((first && !my17.told ? ["i4"] : []).concat([key])); my17.told = 1;
  }
  function lite36g() { return [100, 300, 500].map(function (x) { return '<path d="M' + (x - 14) + " -4 L" + (x - 70) + " 262 H" + (x + 70) + " L" + (x + 14) + ' -4Z" fill="#7A3F7F"/>'; }).join("") + '<path d="M0 262 H600"' + s19("#2A1030", 5) + "/>" + perf36g(0) + perf36g(306); }
  // a piano for the silent movie: our own little ragtime, one step = 0.25 s, 48 steps
  var PN36 = [[72, 48], [76], [79, 55], [76], [81, 52], [79], [76, 55], [0], [74, 47], [77], [79, 55], [77], [76, 48], [72], [67, 55], [0], [69, 45], [72], [76, 52], [72], [74, 50], [77], [81, 57], [77], [79, 43], [78], [79, 55], [81], [83, 43], [79], [74, 55], [0], [72, 48], [76], [79, 55], [84], [83, 53], [81], [79, 57], [77], [76, 55], [79], [74, 43], [71], [72, 48], [79], [84, 60], [0]];
  function pno36(i) { (PN36[i] || []).forEach(function (m) { if (!m) return; var f = 440 * Math.pow(2, (m - 69) / 12); beepX(f, 0, m > 62 ? 0.2 : 0.24, "triangle"); beepX(f * 2, 0, 0.05, "sine"); }); }
  function side36g(x) { var h = "", i; for (i = 0; i < 9; i++) h += R30(x, 66 + i * 30, 28, 17, 4, "#fff"); return h; }
  function show36(done) { // the whole film once from the beginning, about 12 seconds, with a piano
    run++; var my = run, m = my36(), open = false; gtitle.innerHTML = "<b>🎬 " + m.n + "'s movie</b><span>你的电影上映了！</span>"; window.__d = null;
    world('<g id="fr"></g><g id="cp"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Enjoy your movie!</b>", "请欣赏你拍的电影！"); SFX.whir();
    function card() { in28("fr", R30(0, 0, 600, 330, 0, "#5A2A5E") + perf36g(0) + perf36g(306) + gAt(300, 268, 1.75, star36g()) + tt9("The star:", 150, 150, 32, "#FFD84D", 800) + tt9(m.n, 460, 178, 62, "#fff", 800) + star31(460, 80, 24, "#FFD84D", "#9C5E00") + star31(410, 96, 14, "#FFD84D", "#9C5E00") + star31(510, 96, 14, "#FFD84D", "#9C5E00")); }
    card(); say("film", function () {
      for (var i = 0; i < 48; i++) (function (i) { later(function () { if (!FAST) pno36(i); }, T(i * 250)); })(i);
      R4.forEach(function (it, i) { later(function () { in28("fr", R30(0, 0, 600, 330, 0, "#1E2233") + side36g(12) + side36g(560) + '<svg x="50" y="62" width="500" height="268" viewBox="0 6 600 322">' + scn36g(it.w, 1) + "</svg>"); in28("cp", sen36g(it.s.replace("N", m.n), it.w, 1, 300, 32, 32, 590)); window.__f = i + 1; }, T(i * 3000)); });
      later(function () { in28("cp", ""); in28("fr", R30(0, 0, 600, 330, 0, "#5A2A5E") + perf36g(0) + perf36g(306) + tt9("The End", 300, 128, 64, "#FFD84D", 800) + gAt(300, 292, 1.35, '<g class="hop35">' + star36g() + "</g>")); SFX.cheer(); confetti(50); }, T(12000));
      later(function () { open = true; clue4(done); }, T(14200));
    });
  }

  /* ---------- the clues ---------- */
  function clue1(cb) { // small sugar marks on a page; the glove of the Big Knight is much bigger
    run++; var my = run, n = 0, open = false; cT31("Clue 1", "线索一"); var mk = [[30, -96, -14], [58, -78, 10], [36, -52, 4]].map(function (p) { return '<g transform="translate(' + p[0] + " " + p[1] + ") rotate(" + p[2] + ') scale(.95)"><path d="M-3 -3 L-7 -8 M-1 -5 L-2 -12 M2 -5 L3 -12 M4 -3 L8 -8"' + s19("#3E93CC", 5) + '/><circle r="6" fill="#fff"' + s19("#3E93CC", 2.4) + '/><path d="M-3 -3 L-7 -8 M-1 -5 L-2 -12 M2 -5 L3 -12 M4 -3 L8 -8"' + s19("#fff", 2.4) + "/></g>"; }).join("");
    world(hallg36g({ t: "night", torch: 0 }) + gAt(200, 316, 1.72, page36({ h: '<path d="M-76 -96 H-18 M-76 -80 H-18 M-76 -64 H-30 M-76 -48 H-18"' + s19("#8FA4C4", 4) + "/>" + mk })) + '<g id="tp" class="tapc pk10"><g id="lf">' + gAt(480, 318, 1.12, knight36()) + '</g><rect x="390" y="80" width="190" height="246" fill="#fff" fill-opacity="0"/></g><g id="gl"></g><g id="bd"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Sugar on the book!</b> Tap the Big Knight, and look at the glove!", "书上有小小的糖手印！点一点大骑士，比一比手套！"); say("c1");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.whoosh(); in28("gl", glov36g()); $("gl").setAttribute("transform", "translate(480 200)"); arc34("gl", [430, 240], [130, 236], 50, T(700), function () { SFX.plop34(); }); say("c1b", function () { open = true; nx32(cb); }); later(function () { SFX.buzz(); in28("bd", sus36g(300, 52, 1, 0.92)); }, T(1900)); });
    window.__q = function () { return { can: my === run && !n, P: [480, 230], open: open }; };
  }
  function clue2(cb) { // little wet footprints; the pointed shoe of the queen does not fit
    run++; var my = run, n = 0, open = false; cT31("Clue 2", "线索二");
    world(R30(0, 0, 600, 330, 0, "#1E2560") + stars36g() + '<rect y="236" width="600" height="94" fill="#2A4C9A"/><path d="M0 236 H600"' + s19("#142A5E", 5) + "/>" + gAt(210, 316, 1.62, '<path d="M-128 0 V-34 Q0 -62 128 -34 V0 H92 Q88 -30 56 -30 Q24 -30 20 0 H-20 Q-24 -30 -56 -30 Q-88 -30 -92 0Z" fill="#B9C0CE"' + s19("#4A5468", 4) + '/><path d="M-130 -34 Q0 -62 130 -34 V-62 Q0 -96 -130 -62Z" fill="#DDE2EA"' + s19("#4A5468", 4) + "/>") + [[60, 234, 78], [98, 212, 82], [138, 212, 86], [178, 191, 88], [220, 199, 90], [262, 189, 92], [304, 210, 98], [344, 212, 102]].map(function (p) { return foot36g(p[0], p[1] + 4, p[2], 0.85); }).join("") + R30(424, 226, 190, 120, 6, "#3F7A4C", "#17352A", 5) + '<g id="tp" class="tapc pk10">' + gAt(508, 316, 1.38, queen36({})) + '<rect x="426" y="86" width="170" height="240" fill="#fff" fill-opacity="0"/></g><g id="gl"></g><g id="bd"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Little wet footprints!</b> Tap the queen, and look at the shoe!", "桥上有一串湿湿的小脚印！点一点女王，比一比鞋子！"); say("c2");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.whoosh(); in28("gl", shoe36g()); arc34("gl", [470, 300], [190, 188], 50, T(700), function () { SFX.plop34(); }); say("c2b", function () { open = true; nx32(cb); }); later(function () { SFX.buzz(); in28("bd", sus36g(210, 52, 2, 0.92)); }, T(1900)); });
    window.__q = function () { return { can: my === run && !n, P: [508, 210], open: open }; };
  }
  function stars36g() { return '<circle cx="556" cy="44" r="22" fill="#FFF3B0"/>' + [[40, 130], [90, 40], [380, 40], [430, 90], [330, 130], [500, 24]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#FFF3B0"/>'; }).join(""); }
  function clue3(cb) { // a huge shadow with wings at the window; the cook sleeps in the kitchen
    run++; var my = run, n = 0, open = false; cT31("Clue 3", "线索三"); var win = function (o) { return '<path d="M40 330 V150 Q170 -20 300 150 V330Z" fill="' + (o ? "#FFE07A" : "#8A5A2E") + '"' + s19("#2A3160", 12) + "/>"; };
    world(R30(0, 0, 600, 330, 0, "#8A93C4") + [[340, 60], [420, 110], [520, 60], [360, 300], [540, 310], [20, 60]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + ' h44"' + s19("#6A739F", 6) + "/>"; }).join("") + '<g id="tp" class="tapc pk10"><g id="lf">' + win(0) + '<path d="M170 72 V330 M56 250 H284 M56 170 H284"' + s19("#4A2410", 8) + '/><circle cx="150" cy="212" r="8" fill="#FFD84D"' + s19("#4A2410", 4) + '/><circle cx="190" cy="212" r="8" fill="#FFD84D"' + s19("#4A2410", 4) + '/></g><rect x="30" y="30" width="280" height="300" fill="#fff" fill-opacity="0"/></g><g id="gl"></g><g id="bd"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>We are at the window!</b> Tap it!", "爬到窗口啦！点一点，打开看看！"); say("c3");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.whoosh(); later(SFX.boom19, T(300)); in28("lf", win(1) + '<svg x="40" y="60" width="260" height="270" viewBox="40 60 260 270">' + gAt(170, 336, 3.5, '<g class="bob28">' + shad36g(dragon36({ arm: "up" })) + "</g>") + "</svg>" + '<path d="M40 330 V150 Q170 -20 300 150 V330" fill="none"' + s19("#2A3160", 12) + "/>"); later(function () { in28("gl", '<g class="pop28">' + R30(334, 112, 252, 202, 10, "#FFF7E3", "#5A3410", 6) + '<svg x="342" y="120" width="236" height="186" viewBox="0 60 330 260">' + hallg36g({ t: "night" }) + R30(24, 190, 292, 26, 5, "#C98A45", "#3A2410", 6) + gAt(170, 318, 1.7, cook36({ sleep: 1 })) + tt9("z", 232, 128, 40, "#fff", 800) + tt9("z", 262, 104, 48, "#fff", 800) + "</svg></g>"); }, T(2300));
      say("c3b", function () { SFX.buzz(); in28("bd", sus36g(460, 54, 3, 0.8)); say("c3c", function () { open = true; nx32(cb); }); }); });
    window.__q = function () { return { can: my === run && !n, P: [170, 200], open: open }; };
  }
  function clue4(done) { // a very small voice at night
    run++; var my = run, n = 0; cT31("Clue 4", "线索四");
    world(hallg36g({ t: "night", win: 1, torch: 1 }) + '<g id="tp" class="tapc pk10"><g id="lf">' + gAt(170, 312, 1.6, d36({})) + '</g><rect x="80" y="110" width="180" height="216" fill="#fff" fill-opacity="0"/></g>' + '<path d="M420 336 V120 H470 V336Z" fill="#4A5590"' + s19("#171C3E", 6) + '/><path d="M408 120 H482"' + s19("#171C3E", 14) + '/><path d="M408 120 H482"' + s19("#6A74B0", 6) + "/>" + '<g id="fx" pointer-events="none"></g>');
    pn31("<b>It is night.</b> Tap the guard, and listen!", "夜深了……点一点卫兵，听一听！"); say("c4");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.plop34(); in28("lf", gAt(170, 312, 1.6, d36({ arm: "bow" })) + gAt(300, 312, 1, fudge36())); in28("fx", '<g class="pop28">' + R30(330, 176, 128, 34, 12, "#fff", "#5B6B86", 4) + '<path d="M440 206 l22 26 l-36 -24Z" fill="#fff"' + s19("#5B6B86", 4) + "/>" + tt9("Thank you!", 394, 200, 22, "#1E2A4A", 800) + "</g>"); sayAll(["thx", "c4b"], function () { end36(done); }); });
    window.__q = function () { return { can: my === run && !n, P: [170, 230], open: !!n, id: "band" }; };
  }
  function lamp36g(k) { return '<path d="M0 0 V-86"' + s19("#5A3410", 12) + '/><path d="M-26 0 H26"' + s19("#5A3410", 12) + '/><circle cy="-108" r="' + (26 + k * 5) + '" fill="#FFF3B0"' + s19("#E0B63A", 5) + '/><path d="M-20 -86 H20 V-126 H-20Z" fill="#FFD84D"' + s19("#5A3410", 5) + '/><path d="M-8 -90 Q-12 -104 0 -118 Q12 -104 8 -90Z" fill="#FF9A3C"' + s19("#B4430A", 3) + '/><path d="M-24 -128 L0 -146 L24 -128Z" fill="#5A3410"/>'; }
  function end36(done) { // three taps on the lamp: the shadow gets smaller and smaller, then a tiny dragon
    run++; var my = run, n = 0, open = false, wt = false, tag = false; gtitle.innerHTML = "<b>💡 Who is it?</b><span>到底是谁拿走了软糖？</span>";
    var SZ = [5, 3.4, 2], wall = function () { return hallg36g({ t: "night" }) + '<ellipse cx="380" cy="190" rx="260" ry="196" fill="#F6D98A"/><path d="M0 236 H600 V330 H0Z" fill="#4A3C66"/><path d="M0 236 H600"' + s19("#171C3E", 6) + "/>"; };
    world('<g id="bg">' + wall() + '</g><g id="sw"></g><g id="tp" class="tapc pk10"><g id="lm">' + gAt(110, 316, 1.25, '<g class="hop36g">' + lamp36g(0) + "</g>") + '</g><rect x="30" y="110" width="170" height="216" fill="#fff" fill-opacity="0"/></g><g id="ex"></g><g id="fx" pointer-events="none"></g>');
    function sh() { in28("sw", gAt(390, 322, SZ[n], '<g class="' + (n ? "pop36g" : "") + '">' + shad36g(dragon36({ arm: "up" })) + "</g>")); } sh();
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    pn31("<b>Bring the light! Tap, tap, tap!</b>", "点三下灯，看看影子里是谁！"); say("end");
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || wt || n > 2) return; wt = true; hush(); n++; beepX(500 + n * 150, 0, 0.14, "triangle"); in28("lm", gAt(110 + n * 24, 316, 1.25, lamp36g(n)));
      if (n < 3) { sh(); return say("l" + n, function () { wt = false; }); }
      SFX.chime(); confetti(50); $("tp").style.pointerEvents = "none"; in28("sw", gAt(390, 306, 1.5, '<g class="rise34">' + dragon36({ arm: "plate" }) + "</g>")); task("A tiny dragon!", "原来是一只小小龙！");
      say("l3", function () {
        in28("lm", ""); in28("bg", hallg36g({ t: "night", win: 1, torch: 1 })); in28("sw", gAt(420, 312, 1.55, d36({}))); in28("ex", '<g class="wlk36g">' + gAt(200, 312, 1.35, '<g class="hop36g">' + dragon36({ arm: "plate" }) + "</g>") + "</g>"); task("Not for the dragon!", "软糖不是小小龙自己吃的！");
        say("d1", function () {
          in28("sw", gAt(430, 312, 2, d36({ arm: "hungry", face: "sad" }))); in28("ex", gAt(180, 312, 1.5, dragon36({ arm: "plate" }))); task("The hands say: I am hungry!", "只有小小龙看懂了卫兵的手势！");
          sayAll(["d2", "d3"], function () { // the queen has a present; the child sends d into the word
            in28("bg", hall36({ t: "day", win: 1, throne: 1 })); in28("ex", gAt(300, 44, 1, plain36g(wrd36("badge", { hole: "d", fs: 50 }).h)) + '<g id="lt" class="tapc">' + gAt(470, 314, 1.45, '<g class="hop36g">' + d36({}) + "</g>") + '<rect x="390" y="130" width="170" height="196" fill="#fff" fill-opacity="0"/></g>'); in28("sw", gAt(180, 312, 1.4, queen36({ arm: "point" })) + gAt(284, 206, 0.6, badge36())); task("Tap the guard!", "点一点卫兵，补好这个单词！"); 
            sayAll(["b1", "b2"]); tag = true;
            $("lt").addEventListener("click", function () { if (my !== run || locked() || !tag) return; tag = false; hush(); SFX.whoosh(); $("lt").style.pointerEvents = "none"; confetti(40);
              in28("ex", '<g class="pop28">' + gAt(300, 44, 1, wrd36("badge", { fs: 50, sign: 1 }).h) + "</g>" + gAt(430, 314, 1.6, '<g class="hop36g">' + d36({ arm: "salute", badge: 1 }) + "</g>")); in28("sw", gAt(180, 312, 1.4, queen36({ arm: "up" }))); SFX.fanfare(); task("A badge for the guard!", "女王把勋章送给了不说话的卫兵！");
              say("b3", function () { in28("sw", gAt(72, 312, 1, knight36()) + gAt(188, 312, 1.2, queen36({ arm: "up" })) + gAt(540, 312, 1.15, cook36({})) + gAt(296, 316, 1.5, dragon36({ arm: "plate" }))); in28("ex", '<g class="pop28">' + gAt(300, 44, 1, wrd36("badge", { fs: 50, sign: 1 }).h) + "</g>" + gAt(420, 314, 1.4, '<g class="hop36g">' + d36({ arm: "up", badge: 1 }) + "</g>")); say("b4", function () { if (my !== run) return; open = true; nextBtn(function () { song36(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); });
            });
          });
        });
      });
    });
    window.__p = function () { return { can: my === run && !wt && n < 3, open: open, S: [130, 220], n: n, tag: tag, m: my36() }; };
  }
