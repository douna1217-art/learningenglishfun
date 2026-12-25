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

  function guess38(cb) {
    pick37({ t: ["🔎 The empty place", "空着的位置", "Who lives between pig and puppy? <b>Guess!</b>", "P 页上还有一个位置空着！会是谁？猜一猜，点一点！"], k: "guess", O: ["parrot", "penguin", "else"], X: [120, 300, 480], w: 160, h: 180, y: 208,
      bg: lib38() + gAt(300, 62, 1, R30(-190, -34, 380, 68, 14, "#FFFDF3", "#8A6A3A", 5) + tt9("pig, ?, puppy", 0, 14, 42, K19, 800)), pic: function (v) { return v === "else" ? tt9("?", 0, 46, 130, "#7A3FD0", 800) : gAt(0, 44, 1.12, ani38(v)) + tt9(v, 0, 76, 29, K19, 800); }, say: function (v) { return "g_" + v; }, cb: function (v) { my17.g = v; cb(); } });
  }

  /* ================= game 1: Catch the Words! The words fly about; a tap on the right drawer catches the word ================= */
  function playG1(r, done, first) {
    if (first && !my17.g) return guess38(function () { playG1(r, done, first); });
    run++; var my = run, S = { busy: true }, it, miss = false, N, W, X, BY = 276, pos = [400, 122], t0 = Date.now();
    world(lib38() + '<g id="hm"></g><g id="dc"></g><g id="bs"></g><g id="ab"></g><g id="wd"></g><g id="fx" pointer-events="none"></g>');
    function dic(f, c) { in28("dc", gAt(98, 232, 0.74, '<g class="' + (c || "brt38") + '">' + dic38({ face: f, arm: f === "ach" ? "up" : "" }) + "</g>")); }
    function row(open) { in28("bs", '<rect y="230" width="600" height="100" fill="#6B4526"/><path d="M0 230 H600"' + s19("#2B1A10", 5) + "/>" + it.opts.map(function (t, i) { return btn37g("ca" + i, gAt(X[i], BY, 1, drw38(t, W, open === i))); }).join("")); it.opts.forEach(function (t, i) { ends37("ca", i, go); }); }
    function put(x, y, s) { var e = $("wd"); if (e) e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + (s || 1) + ")"); }
    function fly() { if (my !== run) return; if (S.fly && !paused) { var t = (Date.now() - t0) / 1000; pos = [404 + 78 * Math.sin(t * 0.8), 124 + 12 * Math.sin(t * 1.7)]; put(pos[0], pos[1]); } window.requestAnimationFrame(fly); }
    function item() { it = R1[r]; N = it.opts.length; W = N === 3 ? 180 : 140; X = it.opts.map(function (t, i) { return 300 + (i - (N - 1) / 2) * (W + 8); }); miss = false; S.over = false; S.busy = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("hm", home38(R1.map(function (z) { return z.w; }), r, 30)); in28("ab", ""); dic("tick"); row(); in28("wd", wing38(it.w)); put(404, 124); S.fly = true;
      sayAll((first && !S.told ? ["i1"] : []).concat(["w_" + it.w])); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); S.fly = false; var ok = it.opts[i] === it.ans, a = pos.slice(), b = [X[i], BY - 24]; row(i); SFX.whoosh();
      run37(T(520), function (u) { put(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 60 * 4 * u * (1 - u), 1 - 0.72 * u); }, function () {
        in28("wd", ""); row(); SFX.shut38();
        if (ok) { S.over = true; mark(!miss, rcq31(it, "cw-")); ok31("<b>" + it.w + "</b>"); say("y_" + it.w); SFX.ding(); sparkle(X[i], BY - 20, true); dic("happy", "hop38"); in28("hm", home38(R1.map(function (z) { return z.w; }), r + 1, 30));
          return later(function () { r++; if (r >= R1.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }, T(1900)); }
        miss = true; later(function () { // the drawer tickles: the dictionary sneezes and the word shoots out again
          SFX.ach38(); dic("ach", "snz38"); row(i); in28("fx", dust38(X[i], BY - 56, 1.2)); in28("wd", wing38(it.w)); run37(T(700), function (u) { put(X[i] + (404 - X[i]) * u, BY - 40 + (124 - BY + 40) * u - 40 * Math.sin(u * 3.14), 0.3 + 0.7 * u); }, function () { S.fly = true; in28("fx", ""); row(); });
          later(function () { sayAll((S.ac ? [] : ["achoo"]).concat([wrong33("e1_" + it.w)]), function () { S.ac = 1; dic("tick"); S.busy = false; say("w_" + it.w); }); in28("ab", '<g class="pop28">' + abc38(it.lit[0], it.lit[1], 404, 206, 34 * (it.lit[1].charCodeAt(0) - it.lit[0].charCodeAt(0) + 1), [it.lit[2]]) + "</g>"); }, T(900)); }, T(350)); });
    }
    pn31("<b>Catch the words!</b> Tap the right drawer!", "单词到处飞！点一点，它该回哪个抽屉？", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: BY, O: it.opts, w: it.ans, r: r, over: S.over, id: it.id }; };
    item(); fly();
  }

  /* ================= game 2: Squeeze In! The class photo: the new animal goes into the right gap ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, miss = false, X3 = [150, 300, 450], X4 = [88, 230, 372, 514], GX = [58, 225, 375, 542], GY = 232, FY = 290;
    world(lib38({ day: 1 }) + '<g id="rw"></g><g id="gp"></g><g id="nw"></g><g id="nm"></g><g id="fx" pointer-events="none"></g>');
    function one(w, x, on, c, d) { return gAt(x, FY, 0.86, '<g class="' + (c || "") + '" style="animation-delay:' + (d || 0) + 's">' + ani38(w, c === "dom38" ? { arm: "up", face: "o" } : c === "hop38" ? { arm: "up" } : {}) + "</g>") + gAt(x, 310, 1, wrd38(w, { fs: 25, on: on }).h); }
    function row(on, c) { in28("rw", it.R.map(function (w, i) { return one(w, X3[i], on, c, i * 0.16); }).join("")); }
    function newc(on, x, y, hold) { in28("nw", hold === false ? "" : gAt(0, 0, 0.86, ani38(it.w, {})) + gAt(86, -40, 1, wrd38(it.w, { fs: 32, on: on }).h)); $("nw").setAttribute("transform", "translate(" + (x || 262) + " " + (y || 122) + ")"); }
    function gaps(on) { in28("gp", R30(186, 118, 152, 14, 5, "#B9763A", "#3A2410", 5) + (on ? GX.map(function (x, i) { return btn37g("gq" + i, gAt(x, GY, 1, '<g class="bobp34" style="animation-delay:-' + i * 0.3 + 's">' + gap38(i) + "</g>" + hitAt(0, 14, 74, 130))); }).join("") : "")); if (on) GX.forEach(function (x, i) { ends37("gq", i, go); }); }
    function item() { it = R2[r]; miss = false; S.over = false; S.busy = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); row(0); newc(0); gaps(1); in28("fx", ""); sayAll((first && !S.told ? ["i2"] : []).concat(["w_" + it.w])); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var ok = i === it.ans, lit = it.tag === "b" ? 2 : 1, A = it.R.slice(); A.splice(i, 0, it.w); gaps(0); SFX.whoosh();
      in28("nw", gAt(0, 0, 0.86, ani38(it.w, { arm: "up" })));
      if (ok) in28("rw", ""), run37(T(500), function (u) { in28("rw", it.R.map(function (w, k) { return one(w, X3[k] + (X4[k < i ? k : k + 1] - X3[k]) * u, 0); }).join("")); });
      arc34("nw", [262, 122], [ok ? X4[i] : GX[i], FY], 50, T(520), function () {
        if (ok) { S.over = true; mark(!miss, rcq31(Object.assign({}, it, { ans: it.opts[it.ans] }), "sq-")); ok31("<b>" + A.join(", ") + "</b>"); newc(0, 0, 0, false); in28("rw", A.map(function (w, k) { return one(w, X4[k], lit); }).join("")); SFX.ding(); say("r_" + it.w);
          later(function () { SFX.cam38(); in28("fx", '<rect width="600" height="330" fill="#fff"/>'); }, T(1300)); later(function () { in28("fx", ""); in28("gp", gAt(300, 60, 1, R30(-150, -34, 300, 62, 12, "#FFD84D", "#8A5A08", 5) + tt9("Class photo!", 0, 11, 40, K19, 800))); in28("rw", A.map(function (w, k) { return one(w, X4[k], lit, "hop38", -k * 0.2); }).join("")); SFX.cheer(); }, T(1420));
          return later(function () { r++; if (r >= R2.length) { confetti(40); return later(done, T(900)); } item(); }, T(3900)); }
        miss = true; SFX.boing(); row(0, "dom38"); [0, 160, 320].forEach(function (d) { later(SFX.shut38, T(380 + d)); }); later(function () { newc(lit); arc34("nw", [GX[i], FY], [262, 122], 60, T(600)); SFX.boing(); }, T(1500));
        later(function () { row(lit); newc(lit); sayAll((S.ow ? [] : ["ouch"]).concat([wrong33("e2_" + it.w)]), function () { S.ow = 1; gaps(1); S.busy = false; say("w_" + it.w); }); }, T(2350)); });
    }
    pn31("<b>Class photo!</b> They stand in alphabetical order. Tap the right gap!", "拍合照啦！大家按字母顺序站。新来的该站哪儿？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    window.__b = function () { return { can: can28(my, S), X: GX, Y: GY, O: [0, 1, 2, 3], w: it.ans, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 3: Page Surfer. Surf back or forward to the right page, look at the word, then write it right ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, st = 0, k = 0, cur = "M", p = 0, miss = false, AX = [80, 520], AY = 150, TX = [250, 380, 510], TY = 254, O;
    world('<g id="bk"></g><g id="bo"></g><g id="fr"></g><g id="lt"></g><g id="cd"></g><g id="ob"></g><g id="ab"></g><g id="fx" pointer-events="none"></g>');
    function sea(q) { p = q; in28("bk", srf38(p)); in28("fr", frn38(p)); }
    function bolt(c, d) { in28("bo", gAt(300, 240, 1, '<g class="' + (c || "") + '">' + (d < 0 ? '<g transform="scale(-1 1)">' + brd38g() + "</g>" : brd38g()) + "</g>")); }
    function sign(l, on) { cur = l; in28("lt", '<path d="M300 80 V120"' + s19("#5A3410", 9) + "/>" + gAt(300, 48, 1, ltr38(l, { s: 78, on: on }))); }
    function card(f) { var c = crd38(it.w, it.hole, f); in28("cd", st ? gAt(394, 146, it.w === "because" ? 1.06 : 1.2, c.h) : gAt(330, 288, 0.95, c.h)); }
    function arrows(on) { in28("ob", on ? [-1, 1].map(function (d, i) { return btn37g("ar" + i, gAt(AX[i], AY, 1, arw38(d) + hitAt(0, 0, 140, 110))); }).join("") : ""); if (on) [0, 1].forEach(function (i) { ends37("ar", i, surf); }); }
    function item() { it = R3[r]; st = 0; k = 0; miss = false; S.over = false; S.busy = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("ab", ""); sea(p); bolt(); sign(it.P[0]); card(); arrows(1); $("tk").innerHTML = '<b>Surf to the right page!</b> Back, or forward?<small>它在哪一页？往回翻，还是往后翻？点一点！</small>'; sayAll((first && !S.told ? ["i3"] : []).concat(["w_" + it.w])); S.told = 1; }
    // rides letter by letter from the page to the letter z
    function ride(z, cb) { var a = cur.charCodeAt(0), b = z.charCodeAt(0), d = b > a ? 1 : -1, n = Math.abs(b - a), p0 = p, last = 0; bolt("bobp34", d); run37(T(Math.max(500, n * 110)), function (u) { sea(p0 + d * n * 70 * u); var i = Math.round(u * n); if (i !== last) { last = i; sign(String.fromCharCode(a + d * i)); beepX(420 + (a + d * i - 65) * 24, 0, 0.05, "triangle"); } }, cb); }
    function surf(i) {
      if (!can28(my, S) || st) return; S.busy = true; hush(); var d = i ? "on" : "back", ok = d === it.S[k], from = it.P[k], to = it.P[k + 1] || it.w[0].toUpperCase(); arrows(0); SFX.whoosh();
      if (ok) return ride(to, function () { in28("ab", ""); k++; if (k < it.P.length) { S.busy = false; arrows(1); say("w_" + it.w); return; } SFX.chime(); sign(to, 1); sparkle(300, 60, true); later(entry, T(700)); });
      miss = true; var c = from.charCodeAt(0) + (i ? 4 : -4); c = Math.max(65, Math.min(90, c)); ride(String.fromCharCode(c), function () { // the wave breaks: into the fold between two pages
        bolt("tum38", i ? 1 : -1); SFX.boing(); later(function () { SFX.shut38(); in28("fx", dust38(300, 250, 1.6)); }, T(700)); later(function () { in28("fx", ""); in28("bo", ""); }, T(1100));
        later(function () { bolt("pop28"); sign(from); SFX.pop(); in28("ab", '<g class="pop28">' + R30(12, 108, 576, 40, 10, "#fff", "#5B6B86", 4) + abc38("a", "z", 300, 128, 560, [from.toLowerCase(), it.w[0]]) + "</g>"); sayAll((S.fo ? [] : ["fold"]).concat([wrong33("n_" + from + "_" + it.w[0].toUpperCase())]), function () { S.fo = 1; in28("ab", ""); arrows(1); S.busy = false; say("w_" + it.w); }); }, T(1500)); });
    }
    function show(cb) { // the page opens, the child looks at the word; then it closes
      in28("bk", lib38({ day: 1 })); in28("fx", ""); in28("ob", ""); in28("cd", ""); in28("ab", '<g class="pop28">' + gAt(300, 276, 1.3, opn38(it.w)) + "</g>"); SFX.pag38(); if (cb) cb(); }
    function entry() { in28("bk", lib38({ day: 1 })); in28("fr", ""); in28("bo", ""); in28("lt", ""); var t = Date.now(); show(); sayAll((S.lk ? [] : ["look"]).concat(["y_" + it.w]), function () { S.lk = 1; later(write, Math.max(T(500), T(3000) - (Date.now() - t))); }); }
    function write() { st = 1; SFX.pag38(); O = r % 3 === 0 ? [it.opts[1], it.opts[0], it.opts[2]] : r % 3 === 1 ? it.opts.slice() : [it.opts[2], it.opts[1], it.opts[0]]; in28("ab", ""); in28("bk", lib38({ day: 1 }) + gAt(88, 318, 0.92, dic38({ face: "o" }))); card(); tiles(1); $("tk").innerHTML = '<b>Which letters are missing?</b> Tap them!<small>缺哪两个字母？点一点！</small>'; S.busy = false; if (!S.t2) sayAll(["i3b", "w_" + it.w]); else say("w_" + it.w); S.t2 = 1; }
    function tile(t) { return R30(-52, -36, 104, 72, 14, "#fff", "#5B6B86", 6) + tt9(t, 0, 15, 48, K19, 800); }
    function tiles(on) { in28("ob", on ? O.map(function (t, i) { return btn37g("tl" + i, gAt(TX[i], TY, 1, tile(t))); }).join("") : ""); if (on) O.forEach(function (t, i) { ends37("tl", i, fill); }); }
    function fill(i) {
      if (!can28(my, S) || !st) return; S.busy = true; hush(); var ok = O[i] === it.ans; tiles(0); in28("fx", '<g id="ti">' + tile(O[i]) + "</g>"); SFX.whoosh();
      arc34("ti", [TX[i], TY], [420, ok ? 150 : 196], 20, T(320), function () {
        if (ok) { S.over = true; in28("fx", ""); card(1); mark(!miss, rcq31(it, "ps-")); SFX.ding(); SFX.tune(); sparkle(400, 150, true); ok31("<b>" + it.w + "</b>"); say("y_" + it.w); in28("bk", lib38({ day: 1 }) + gAt(88, 318, 0.92, '<g class="hop38">' + dic38({ face: "happy", arm: "up" }) + "</g>"));
          return later(function () { r++; if (r >= R3.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }, T(2300)); }
        miss = true; SFX.boing(); card(); arc34("ti", [420, 196], [i === 0 ? 180 : 560, 400], 120, T(600), function () { in28("fx", ""); }); in28("bk", lib38({ day: 1 }) + gAt(88, 318, 0.92, '<g class="shk34">' + dic38({ face: "sad" }) + "</g>"));
        later(function () { show(); say(wrong33("e3_" + it.w), function () { in28("ab", ""); in28("bk", lib38({ day: 1 }) + gAt(88, 318, 0.92, dic38({ face: "o" }))); card(); tiles(1); S.busy = false; SFX.pag38(); say("w_" + it.w); }); }, T(900)); });
    }
    panel.innerHTML = taskHTML("", "", listen17()).replace('class="task"', 'class="task" id="tk"'); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    window.__c = function () { return { can: can28(my, S), X: st ? TX : AX, Y: st ? TY : AY, O: st ? O : ["back", "on"], w: st ? it.ans : it.S[k], st: st, k: k, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 4: My Silly Dictionary. The child picks an animal and what it does; the word goes to its place; the page comes alive ================= */
  function ent38g() { return (my17.e || [{ w: "cat", c: "skate", s: "rides a skateboard" }, { w: "owl", c: "fly", s: "flies with three balloons" }, { w: "seal", c: "cup", s: "swims in a teacup" }, { w: "bug", c: "dino", s: "rides on a dinosaur" }]).slice().sort(function (a, b) { return a.w < b.w ? -1 : 1; }); }
  function playG4(r, done, first) {
    var it = R4[r], tl = function (e, z) { return ["4. My Silly Dictionary · " + (r + 1) + " / 4", "我的搞笑字典", e, z]; }; if (r === 0 || !my17.e) my17.e = [];
    pick37({ t: tl("Pick <b>an animal</b>!", "选一个动物！"), k: "pani", w: 160, h: 190, y: 180, X: [110, 300, 490], O: it.A, bg: lib38({ day: 1 }), pic: function (v) { return gAt(0, 36, v === "seal" || v === "bat" || v === "snake" ? 1.12 : 1.18, ani38(v)) + tt9(v, 0, 78, 34, K19, 800); }, say: function (v) { return "y_" + v; }, cb: function (w) {
      pick37({ t: tl("What does the <b>" + w + "</b> do? Pick!", "它要做什么搞笑的事？选一个！"), k: "pact", w: 262, h: 262, y: 166, X: [158, 442], O: it.C, bg: lib38({ day: 1 }), pic: function (c) { return R30(-118, -120, 236, 196, 10, BGS38[c], "#8A6A3A", 3) + '<clipPath id="pc' + c + '"><rect x="-118" y="-120" width="236" height="196" rx="10"/></clipPath><g clip-path="url(#pc' + c + ')">' + gAt(0, 68, ({ fly: 0.9, moon: 0.9, jug: 0.94, cake: 0.9 })[c] || 1, sil38(w, c, 0)) + "</g>" + tt9(it.S[c], 0, 109, Math.min(30, 236 / wd20(it.S[c], 1)), K19, 800); }, cb: function (c) { place38(r, w, c, done, first); } }); } });
    if (r === 0 && first) sayAll(["i4", "pani"]);
  }
  function place38(r, w, c, done, first) {
    run++; var my = run, it = R4[r], S = { busy: false }, miss = false, e = { w: w, c: c, s: it.S[c] }, two = it.tag === "b", key = "s_" + w + "_" + c, A = two ? it.T.concat([w]).sort() : null, ans = two ? A.indexOf(w) : it.T.indexOf(w[0].toUpperCase()), O = two ? [0, 1, 2] : [0, 1, 2, 3], X = two ? [410, 410, 410] : [90, 230, 370, 510], Y = two ? [58, 166, 274] : 222, at = two ? [120, 236] : [300, 92];
    title(GAMES[3], (r + 1) + " / 4"); world(lib38({ day: 1 }) + '<g id="pg"></g><g id="an"></g><g id="fx" pointer-events="none"></g>');
    function page(on, lit, z) {
      if (!two) { in28("pg", it.T.map(function (t, i) { return btn37g("sl" + i, gAt(X[i], Y, 1, '<g class="' + (z === i ? "shk34" : "") + '">' + R30(-60, -66, 120, 150, 9, "#FFFDF3", "#8A6A3A", 5) + lin38(3, 84, 34) + gAt(0, -14, 1, ltr38(t, { s: 72 })) + "</g>")); }).join("")); }
      else in28("pg", R30(224, 4, 366, 322, 12, "#FFFDF3", "#8A6A3A", 6) + gAt(252, 34, 1, ltr38(w[0].toUpperCase(), { s: 46 })) + it.T.map(function (t, i) { return gAt(X[0], 112 + i * 108, 1, wrd38(t, { fs: 34, on: lit ? 2 : 0, bg: false }).h); }).join("") + O.map(function (i) { return btn37g("sl" + i, gAt(X[0], Y[i], 1, '<g class="' + (z === i ? "shk34" : "") + '">' + R30(-116, -28, 232, 56, 12, "#FFE98A", "#E08A00", 5) + tt9("?", 0, 14, 40, "#8A5A08", 800) + "</g>" + hitAt(0, 0, 250, 72))); }).join(""));
      O.forEach(function (i) { ends37("sl", i, go); });
    }
    function anim(lit, o) { in28("an", gAt(0, two ? 10 : 26, two ? 1.2 : 0.96, ani38(w, o || {})) + gAt(two ? 0 : 104, two ? 44 : 0, 1, wrd38(w, { fs: 36, on: lit ? 2 : 0 }).h)); $("an").setAttribute("transform", "translate(" + at[0] + " " + at[1] + ")"); }
    page(1); anim();
    pn31("<b>Where does the word go?</b> Tap the right place!", two ? "这个词该放在哪个位置？点一点！" : "这个词该放在哪一页？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + w); });
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); SFX.whoosh(); var y = two ? Y[i] : Y; in28("an", gAt(0, 30, 0.7, ani38(w, { arm: "up" })));
      arc34("an", at, [X[i], y], 40, T(450), function () {
        in28("an", ""); 
        if (i === ans) { S.over = true; mark(!miss, rcq31({ id: w, tag: it.tag, q: two ? "Which row is in alphabetical order?" : "On which page is the word " + w + "?", opts: two ? O.map(function (j) { var a = it.T.slice(); a.splice(j, 0, w); return a.join(", "); }) : it.T, ans: two ? A.join(", ") : it.T[ans], vt: w }, "sd-")); ok31("<b>" + w + "</b>"); SFX.pag38(); SFX.ding(); my17.e = my17.e.filter(function (q) { return A ? q.w[0] !== w[0] || q.w === w && 0 : true; }).slice(0, r).concat([e]); in28("pg", '<g class="pop28">' + slp38(e, 1) + "</g>"); snd38(c); var t = Date.now();
          return say(key, function () { later(function () { if (r + 1 >= R4.length) return show38(done); playG4(r + 1, done, false); }, Math.max(T(600), T(4000) - (Date.now() - t))); }); }
        miss = true; SFX.shut38(); page(0, 0, i); later(function () { SFX.ach38(); in28("fx", dust38(X[i], y - 10, 1.3)); in28("an", gAt(0, two ? 10 : 26, 0.96, ani38(w, { arm: "up", face: "o" }))); arc34("an", [X[i], y], at, 80, T(620), function () { in28("fx", ""); }); }, T(520));
        later(function () { page(0, two); anim(two); say(wrong33("e4_" + w), function () { S.busy = false; say("w_" + w); }); }, T(1500)); });
    }
    window.__d = function () { return { can: can28(my, S), id: w, O: O, w: ans, X: X, Y: Y, r: r, over: S.over, n: "w_" + w }; };
    sayAll((my17.told ? [] : ["pplace"]).concat(["w_" + w])); my17.told = 1;
  }
  function snd38(c) { if (c === "drum") [0, 240, 480, 960, 1200, 1440].forEach(function (d) { later(SFX.drum, T(d)); }); else if (c === "cup") SFX.spl34(); else if (c === "cake") SFX.boing(); else if (c === "moon") SFX.whoosh(); else SFX.chime(); }
  // a funny little tune for the book (our own), one step = 0.25 s, 48 steps
  var MR38 = [67, 0, 71, 0, 74, 74, 0, 72, 71, 0, 67, 0, 69, 0, 72, 0, 76, 76, 0, 74, 72, 0, 69, 0, 71, 0, 74, 0, 79, 79, 0, 78, 76, 0, 74, 72, 71, 0, 69, 0, 74, 0, 71, 0, 67, 0, 67, 0];
  function mar38(i) { var m = MR38[i], h = function (n) { return 440 * Math.pow(2, (n - 69) / 12); }; if (m) { beepX(h(m), 0, 0.06, "triangle"); beepX(h(m + 12), 0, 0.02, "square"); } if (i % 2 === 0) beepX(h([43, 50][i / 2 % 2]), 0, 0.07, "triangle"); }
  function show38(done) { // the whole little book from A to Z, read aloud
    run++; var my = run, E = ent38g(); gtitle.innerHTML = "<b>📖 My Silly Dictionary</b><span>我的搞笑字典</span>"; window.__d = null;
    world('<g id="fr"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Enjoy your silly dictionary!</b>", "请欣赏你自己做的字典！");
    in28("fr", lib38({ day: 1 }) + '<g class="pop28">' + gAt(300, 322, 1.6, dic38({ face: "happy", t: "SILLY" })) + "</g>");
    say("film", function () {
      // soft music goes on while the voice reads every page
      var over = false; (function beat(i) { if (over || my !== run) return; if (!FAST) mar38(i % 48); later(function () { beat(i + 1); }, T(250)); })(0);
      (function next(i) {
        if (i === E.length) { over = true; SFX.cheer(); confetti(50); return later(function () { clue4(done); }, T(2000)); }
        var t = Date.now(); in28("fr", '<g class="pop28">' + slp38(E[i], 1) + "</g>"); SFX.pag38(); window.__f = i + 1; say("s_" + E[i].w + "_" + E[i].c, function () { later(function () { next(i + 1); }, Math.max(T(300), T(3000) - (Date.now() - t))); });
      })(0);
    });
  }

  /* ---------- the clues ---------- */
  function claim38(i, w, L0, L1, cb) { // the animal stands before the empty place; a tap: it goes to its own place before pig
    run++; var my = run, n = 0, open = false, to = CX38[1]; cT31("Clue " + (i + 1), "线索" + "一二"[i]);
    world(lib38() + '<g id="rw">' + crw38(L0) + '</g><g id="tp" class="tapc pk10"><g id="lf"><g class="hop38">' + gAt(0, 0, 1.05, ani38(w, { arm: "up", face: "o" })) + "</g></g>" + hitAt(0, -50, 130, 170) + '</g><g id="fx" pointer-events="none"></g>'); $("tp").setAttribute("transform", "translate(412 300)");
    pn31("<b>“That is my place!”</b> Tap the " + w + "!", "它说：“那是我的位置！” 点一点它！"); say("c" + (i + 1));
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; hush(); SFX.whoosh(); in28("rw", crw38(L1.map(function (q) { return q === w ? "" : q; }))); arc34("tp", [412, 300], [to, 200], 90, T(700), function () { SFX.plop34(); $("tp").innerHTML = ""; in28("rw", crw38(L1, { on: 2 })); sparkle(to, 150, true); });
      say("c" + (i + 1) + "b", function () { open = true; nx32(cb); }); });
    window.__q = function () { return { can: my === run && !n, P: [412, 250], open: open }; };
  }
  function clue1(cb) { claim38(0, "parrot", ["", "", "pig", "?", "puppy"], ["", "parrot", "pig", "?", "puppy"], cb); }
  function clue2(cb) { claim38(1, "penguin", ["", "parrot", "pig", "?", "puppy"], ["parrot", "penguin", "pig", "?", "puppy"], cb); }
  function wbx38(n) { var i, h = tt9("pl", -166, 26, 76, K19, 800); for (i = 0; i < 6; i++) h += R30(-118 + i * 54, -32, 46, 64, 8, "#F1F4FA", "#8A93B0", 4); return R30(-226, -58, 452, 116, 14, "#FFFDF3", "#8A6A3A", 6) + h; }
  function clue3(cb) { // three breaths blow the dust away
    run++; var my = run, n = 0, open = false, DX = [[134, 150], [300, 140], [470, 152]]; cT31("Clue 3", "线索三");
    world(lib38() + gAt(300, 148, 1, wbx38()) + DX.map(function (q, i) { return '<g id="ds' + i + '" class="tapc" transform="translate(' + q[0] + " " + q[1] + ')">' + gAt(0, 10, 3, dust38(0, 0).replace("pop28", "")) + "</g>"; }).join("") + '<g id="ab"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>So much dust!</b> Tap the dust away!", "空位置上全是灰尘！把灰尘一团一团点开！"); say("c3"); var gone = [0, 0, 0];
    [0, 1, 2].forEach(function (i) { ends37("ds", i, function () { if (my !== run || locked() || gone[i]) return; gone[i] = 1; n++; SFX.whoosh(); arc34("ds" + i, DX[i], [DX[i][0] + (i - 1) * 260 + 40, -160], 0, T(700)); if (n === 3) { hush(); SFX.chime(); say("c3b", function () { open = true; nx32(cb); }); later(function () { in28("ab", '<g class="pop28">' + abc38("i", "u", 300, 262, 540, ["i", "l", "u"]) + "</g>"); }, T(3000)); } }); });
    window.__q = function () { return { can: my === run && n < 3, P: DX[Math.max(0, gone.indexOf(0))], open: open }; };
  }
  var LN38 = ["An animal with a bill like a duck.", "This animal swims very well.", "This animal lays eggs."];
  function clue4(done) { // the meaning, line by line; then the egg
    run++; var my = run, n = 0, wt = false, egg = false; cT31("Clue 4", "线索四");
    function pg() { in28("pg", R30(60, 8, 480, 314, 12, "#FFFDF3", "#8A6A3A", 6) + gAt(300, 68, 0.76, wbx38()) + LN38.map(function (t, i) { var y = 152 + i * 62; return i < n ? tt9(t, 300, y + 10, 27, K19, 700) : i === n ? R30(90, y - 25, 420, 50, 12, "#FFD84D", "#8A5A08", 5) + tt9("👆 " + (i + 1), 300, y + 11, 30, "#8A5A08", 800) : R30(90, y - 25, 420, 50, 12, "#E6ECF6", "#8A93B0", 4) + tt9(i + 1, 300, y + 11, 30, "#5B6B86", 800); }).join("")); }
    world(lib38() + '<g id="tp" class="tapc"><g id="pg"></g></g><g id="fx" pointer-events="none"></g>'); pg();
    pn31("<b>What does the word mean?</b> Tap and read!", "这个词是什么意思？一行一行点开，读一读！"); say("c4");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || wt || n > 2) return; wt = true; hush(); n++; SFX.pag38(); pg(); say("m" + n, function () { wt = false; if (n < 3) return; wt = true; in28("pg", '<g class="pop28">' + crw38(["", "", "pig", "", "puppy"]) + gAt(412, 226, 1, egg38({})) + gAt(412, 180, 1, mag38(gAt(0, 34, 2.3, '<g class="jig38">' + egg38({}) + "</g>"), 58)) + "</g>"); SFX.boing(); say("c4b", function () { end37(done); }); }); });
    window.__q = function () { return { can: my === run && !wt && n < 3, P: [300, 152 + Math.min(n, 2) * 62], open: n > 2, id: "band" }; };
  }
  function end37(done) { // three taps on the egg; the last word; everybody comes; the certificate
    run++; var my = run, n = 0, open = false, wt = false, tag = false; window.__q = null; gtitle.innerHTML = "<b>🥚 Who is it?</b><span>到底是谁？</span>";
    function egg() { in28("lf", gAt(300, 176, 1, mag38(gAt(0, 74, 6, '<g class="' + (n ? "jig38" : "brt38") + '">' + egg38({ crack: n }) + "</g>"), 122))); }
    world('<g id="bg">' + lib38() + '</g><g id="tp" class="tapc pk10">' + hitAt(300, 170, 260, 270) + '<g id="lf"></g></g><g id="ex"></g><g id="fx" pointer-events="none"></g>'); egg();
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    pn31("<b>Help the egg! Tap, tap, tap!</b>", "小蛋在动！点三下，帮帮它！"); say("end");
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || wt || n > 2) return; wt = true; hush(); n++; SFX.shut38(); beepX(500 + n * 150, 0, 0.14, "triangle"); if (n < 3) { egg(); return say("l" + n, function () { wt = false; }); }
      $("tp").style.pointerEvents = "none"; SFX.pop(); SFX.chime(); confetti(40); in28("lf", gAt(300, 176, 1, mag38('<g class="pop28">' + gAt(0, 88, 1.7, ani38("platypus", {})) + '<path d="M-60 92 L-48 62 L-34 78 L-18 60 L0 78 L18 60 L34 78 L48 62 L60 92Z" fill="#FFF7E6"' + s19("#8A6A3A", 5) + "/></g>", 122))); task("Somebody hatched!", "孵出来啦！这是谁呀？");
      say("l3", function () {
        in28("lf", gAt(300, 300, 2.2, '<g class="hop38">' + ani38("platypus", { arm: "up" }) + "</g>")); in28("ex", gAt(300, 40, 1, wrd38("platypus", { fs: 46 }).h)); task("I am the platypus!", "我是 platypus！"); SFX.fanfare();
        sayAll(["d1", "d2"], function () {
          in28("ex", ""); in28("lf", crw38(["", "", "pig", "?", "puppy"]) + '<g id="lt" class="tapc">' + gAt(300, 296, 1, '<g class="hop36g">' + wrd38("platypus", { fs: 42 }).h + "</g>") + hitAt(300, 296, 260, 66) + "</g>"); $("tp").style.pointerEvents = ""; task("Tap the last word!", "点一点最后一个单词，送它回家！"); say("d3"); tag = true;
          $("lt").addEventListener("click", function () { if (my !== run || locked() || !tag) return; tag = false; hush(); SFX.ding(); in28("lf", '<g class="pop28">' + crw38(["", "", "pig", "platypus", "puppy"], { on: 2, a: 1 }) + "</g>"); sparkle(412, 160, true); SFX.fanfare(); task("pig, platypus, puppy!", "最后一个单词回家了！案子破了！");
            later(function () { in28("bg", lib38({ day: 1 })); in28("lf", gAt(300, 322, 1.55, '<g class="brt38">' + dic38({ face: "happy", arm: "up" }) + "</g>")); task("All the words are home!", "所有的单词都回家了！"); say("b3", function () {
              in28("bg", lib38({ day: 1 }) + gar38()); in28("lf", dan38(PT38)); SFX.cheer(); confetti(60); task("Hooray! Your friends are here!", "二年级的朋友们都来庆祝啦！"); say("b4", function () {
                in28("lf", '<g class="pop28">' + cert38(nam38()) + "</g>"); SFX.fanfare(); confetti(60); task("Your certificate!", "这是你的二年级毕业证书！"); say("b5", function () { if (my !== run) return; open = true; nextBtn(function () { song37(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }); }); }, T(2200)); });
        }); });
    });
    window.__p = function () { return { can: my === run && !wt && n < 3, open: open, S: [300, 170], n: n, tag: tag }; };
  }
  var PT38 = [["boom", 92, 236, 0.86], ["gma", 196, 226, 0.95], ["dragon", 300, 214, 1], ["owl", 396, 226, 0.95], ["mo", 500, 232, 0.95], ["pig", 62, 322, 1.05], ["Kim", 152, 322, 0.95], ["puppy", 240, 322, 0.86], ["platypus", 330, 322, 1.05], ["Ben", 424, 322, 0.95], ["bolt", 530, 322, 0.62]];
