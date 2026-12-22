  /* ===================== Bolt's Sentence Train: simple, compound and complex sentences ===================== */
  var SPK9 = { a2: "m", p2: "m", p2ok: "m" };
  var RED = 0, BLU = 1, GRN = 2, PUR = 3, YEL = 4;
  var DECO = '<rect x="-46" y="26" width="52" height="44" rx="8" fill="#CFEFFF" stroke="#1E2A4A" stroke-width="3"/><rect x="18" y="26" width="52" height="44" rx="8" fill="#CFEFFF" stroke="#1E2A4A" stroke-width="3"/><path d="M-58 88 H78" stroke="#FFD84D" stroke-width="8" stroke-linecap="round"/>';
  function E1(id, cx, t, p, c, o) { o = o || {}; o.c = c || 0; return tr9(id, "E", cx, t, p, o); }
  function W1(id, cx, t, p, o) { return tr9(id, "W", cx, t, p, o); }
  function act(h) { setG("act", h); }
  function in9(ids, ms) { ids.forEach(function (i) { var e = $(i); if (!e) return; e.style.transition = "none"; e.style.transform = "translate(620px,0px)"; void e.getBoundingClientRect(); tgo(i, 0, ms || 1500); }); SFX.chug(6); }
  // a sentence on one engine; the child pulls the whistle and it goes
  function ONE(key, en, zh, cx, t, p, c, w, ok, okzh, extra) {
    return [key, en, zh, function () { tclean(); moOn = true; act(E1("e1", cx, t, p, c, { w: w })); moT(cx + 21, 129, 0.5); in9(["e1"]); var m = $("moT"); m.style.transform = "translate(" + (cx + 641) + "px,129px)"; void m.getBoundingClientRect(); moGo(cx + 21, 129, 1500); if (extra) extra(); hold9((DUR[key] || 3000) + 400); },
      { act9: "pull", doit: function () { return leave9(["e1"], 2600); }, at: 900, ok: [key + "ok", ok, okzh] }];
  }
  // pick a sentence from two buttons; then its train rolls in. o = { q, zh, opts:[t0,t1], ans, show:[f0,f1], ok, no }
  function PICK(key, o) {
    return [key, o.q, o.zh, function () { tclean(); moOn = false; act('<g class="pop">' + mini9(o.k, 270, 214, 3.1) + "</g>" + tt9("?", 270, 100, 60, "#7A4FD8", 800)); moT(70, 300, 0.7); },
      { opts: o.opts, ans: o.ans, ok: [key + "ok"].concat(o.ok), no: [key + "no"].concat(o.no), after: function (g, l) { var i = o.opts.indexOf(l); act(""); setG("trav", ""); moOn = false; return o.show[i](); } }];
  }
  function show1(t, p, c, stay) { return function () { act(E1("e1", 250, t, p, c)); in9(["e1"], 1100); if (!stay) later(function () { leave9(["e1"], 3000); }, 3000); return 1300; }; }
  function showW(t, p) { return function () { act(W1("w1", 250, t, p)); in9(["w1"], 900); later(SFX.toot, 1100); later(function () { stuck9("w1"); moT(470, 288, 0.7); moGo(405, 288, 500); later(function () { cls("moT", "pushT"); }, 520); later(function () { cls("moT", "pushT", false); cls("moT", "sitT"); SFX.boing(); }, 2300); }, 1500); return 1900; }; }
  function show2(a, w, b, kind) { return function () { act(two(a, w, b, kind)); in9(["e1", "h1", "e2"], 1200); if (kind === "E" || kind === "W") later(function () { leave9(["e1", "h1", "e2"], 3200); }, 3600); return 1400; }; }
  // two parts, hooked together. a, b = [text, picture, colour]
  function two(a, w, b, kind, sh) { return E1("e1", 130, a[0], a[1], a[2] == null ? RED : a[2]) + (kind === "W" ? W1("e2", 400, b[0], b[1], { shr: sh }) : E1("e2", 416, b[0], b[1], b[2] == null ? GRN : b[2])) + hook9("h1", kind === "W" ? 264 : 270, w); }
  // which half is the engine? two closed cars
  function HALF(key, o) {
    return [key, o.q, o.zh, function () { tclean(); moOn = false; act(box9t("x0", 128, o.a[0], o.a[1]) + box9t("x1", 384, o.b[0], o.b[1])); in9(["x0", "x1"], 1100); hold9(1800); },
      { act9: "car", tp: true, items: ["x0", "x1"], ans: o.ans, hint: "Tap the engine! <small>点出火车头</small>",
        good: function (i) { var P = i ? o.b : o.a, x = i ? 384 : 128; swap9("x" + i, E1("x" + i, x, P[0], P[1], BLU, { fl: i })); sparkle(x, 150, true); var j = 1 - i, Q = j ? o.b : o.a; later(function () { swap9("x" + j, W1("x" + j, j ? 384 : 128, Q[0], Q[1], { shr: 1 })); SFX.pop(); }, 500); return 900; },
        bad: function (i) { var P = i ? o.b : o.a, x = i ? 384 : 128; swap9("x" + i, W1("x" + i, x, P[0], P[1], { shr: 1 })); later(SFX.toot, 100); later(function () { stuck9("x" + i); }, 600); return 900; },
        ok: [key + "ok"].concat(o.ok), no: [key + "no"].concat(o.no) }];
  }
  // hook two engines with a joining word (drag the hook down)
  function JOIN(key, en, zh, a, w, b, ok, okzh, o) {
    o = o || {}; var ws = o.ws || [w], xs = ws.length > 1 ? [180, 350] : [273];
    return [key, en, zh, function () {
      tclean(); moOn = false; act(E1("e1", 122, a[0], a[1], a[2]) + E1("e2", 424, b[0], b[1], b[2])); in9(["e1", "e2"], 1300);
      if (o.t2) { $("e2").style.visibility = "hidden"; atW(key, o.t2, function () { var e = $("e2"); if (e) { e.style.visibility = ""; in9(["e2"], 900); } }, o.n2 || 1, -300); }
      later(function () { setG("ui", arrowDn(273, 216) + ws.map(function (x, i) { return hookW("k" + i, xs[i], 92, x); }).join("")); SFX.pop(); }, Math.max(1500, (DUR[key] || 3000) - 900)); hold9((DUR[key] || 3000) + 500);
    }, { act9: "car", items: ws.map(function (x, i) { return "k" + i; }), ans: ws.indexOf(w), at: xs.map(function (x) { return [273 - x, 170]; }), r: 110,
      good: function (i) { setG("ui", ""); $("act").insertAdjacentHTML("beforeend", hook9("h1", 273, w)); moveTo("e1", 14, 0, 0, 300); moveTo("e2", -14, 0, 0, 300); setSign("e1", o.at1 || a[0].replace(/[.?]$/, "") + ","); setSign("e2", o.bt || b[0]); SFX.clang(); sparkle(273, 240, true); later(SFX.toot, 500); moT(157, 129, 0.5); moOn = true; return 900; },
      bad: function (i) { stuck9("e1"); stuck9("e2"); SFX.boing(); return 700; }, hint: "Drag the hook down, or tap it <small>把挂钩拖下来，也可以直接点</small>",
      onOk: function () { later(function () { leave9(["e1", "h1", "e2"], 2800); }, (DUR[key + "ok"] || 3000) - 300); hold9((DUR[key + "ok"] || 3000) + 2900); }, ok: [key + "ok", ok, okzh], no: o.no ? [key + "no"].concat(o.no) : null }];
  }
  // hook the wagon behind the engine
  function WAG(key, en, zh, a, b, ok, okzh, keep) {
    return [key, en, zh, function () { tclean(); act(E1("e1", 124, a[0], a[1], a[2]) + W1("e2", 484, b[0], b[1])); in9(["e1", "e2"], 1300); setG("ui", arrowDn(330, 226)); $("ui").style.visibility = "hidden"; later(function () { $("ui").style.visibility = ""; }, DUR[key] || 2500); moT(145, 129, 0.5); moOn = true; $("moT").style.visibility = "hidden"; later(function () { $("moT").style.visibility = ""; SFX.pop(); }, 1350); hold9((DUR[key] || 3000) + 300); },
      { act9: "car", items: ["e2"], ans: 0, at: [[-98, 0]], r: 70, hint: "Drag the wagon to the engine, or tap it <small>把小车厢拖到火车头后面，也可以直接点</small>",
        good: function () { setG("ui", ""); $("act").insertAdjacentHTML("beforeend", hook9("h1", 254)); SFX.clang(); sparkle(254, 250, true); later(SFX.toot, 400); return 800; },
        onOk: function () { later(function () { leave9(["e1", "h1", "e2"], 2800); }, (DUR[key + "ok"] || 3000) - 300); hold9((DUR[key + "ok"] || 3000) + 2900); }, ok: [key + "ok", ok, okzh] }];
  }
  function MEM(key, k, en, zh) {
    return [key, en, zh, function () { tclean(); var K = KC9[k]; setG("far", ""); act('<g class="pop">' + stat9("st1", k, 420, 262, 1.15) + "</g>"); var tx = plain(en), m = tx.indexOf("?") + 1; setG("ui", '<g id="mean"><g class="pop"><rect x="60" y="14" width="400" height="92" rx="22" fill="' + K[1] + '" stroke="' + K[0] + '" stroke-width="5"/>' + tt9(tx.slice(0, m), 260, 51, 28, K[0], 800) + tt9(tx.slice(m + 1), 260, 87, 28, "#1E2A4A", 800) + "</g></g>"); moT(200, 290, 0.95); later(function () { hop("moT"); SFX.cheer(); sparkle(420, 200, true); }, 1300); hold9(Math.max(2600, (DUR[key] || 2600) + 600)); }];
  }
  // a covered train and stations to tap. cars = html of the open train, ids to move
  function MIX(key, q, zh, text, k, spec, ok, okzh, no, nozh, three) {
    var KS = three ? ["simple", "compound", "complex"] : ["simple", "compound"], xs = three ? [88, 236, 384] : [140, 330], ids = ["sA", "sB", "sC"].slice(0, KS.length);
    return [key, q, zh, function () { tclean(); moOn = false; setG("far", ""); act(ids.map(function (d, i) { return stat9(d, KS[i], xs[i], 104, 0.94); }).join("") + cover9("cv", text)); in9(["cv"], 1200); hold9(1900); },
      { act9: "car", tp: true, items: ids, ans: KS.indexOf(k), hint: "Tap the station! <small>点一个车站</small>",
        good: function (i) { var c = $("cv"); c.style.transition = "transform .7s ease-in"; c.style.transform = "translate(0px,-330px)"; SFX.whoosh(); var t = spec(); $("act").insertAdjacentHTML("beforeend", '<g id="open9">' + t + "</g>"); $("act").appendChild(c); return 800; },
        onOk: function () { var d = DUR[key + "ok"] || 3000; later(function () { leave9(["e1", "h1", "e2"], 2600); }, d - 200); hold9(d + 2900); },
        bad: function (i) { var c = $("cv"); setG("dip", mudpit9(270)); c.style.transition = "transform .5s ease-in"; c.style.transform = "translate(-10px,16px) rotate(-2deg)"; SFX.splat(); splat9(270); later(function () { $("dip").insertAdjacentHTML("beforeend", '<g class="pop"><g transform="translate(270 300)">' + frog(0, 0, 0.8) + "</g></g>"); SFX.boing(); }, 600); return 1300; },
        back: function () { var c = $("cv"); setG("dip", ""); c.style.transform = "translate(0px,0px)"; SFX.whoosh(); }, ok: [key + "ok", ok, okzh], no: [key + "no", no, nozh] }];
  }
  function splat9(x) { fx('<g fill="#8A5A20">' + [[-70, -20, 9], [-40, -44, 7], [-10, -56, 10], [26, -46, 7], [60, -26, 9], [84, -8, 6]].map(function (p) { return '<circle class="pop" cx="' + (x + p[0]) + '" cy="' + (290 + p[1]) + '" r="' + p[2] + '"/>'; }).join("") + "</g>"); }
  function gifts9(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g><rect x="-40" y="-34" width="38" height="34" rx="4" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="2.5"/><path d="M-21 -34 V0 M-40 -20 H-2" stroke="#FFD84D" stroke-width="5"/><rect x="2" y="-28" width="32" height="28" rx="4" fill="#E5533D" stroke="#A32A18" stroke-width="2.5"/><path d="M18 -28 V0" stroke="#fff" stroke-width="5"/><rect x="-20" y="-58" width="34" height="26" rx="4" fill="#2FB36B" stroke="#16733F" stroke-width="2.5"/><path d="M-3 -58 V-32" stroke="#FFD84D" stroke-width="5"/></g></g>'; }
  function partyT(w) {
    var W = function (h, d) { return w ? moving("hopr", h, d) : h; };
    setG("far", '<rect x="-6" y="246" width="350" height="40" fill="#D9A066" stroke="#8A5A20" stroke-width="3"/><path d="M0 254 H340" stroke="#8A5A20" stroke-width="2"/><path d="M6 34 Q170 70 344 34" stroke="#5B6B86" stroke-width="3" fill="none"/>' + [30, 85, 140, 195, 250, 305].map(function (x, i) { return '<path d="M' + (x - 12) + " " + (44 + [0, 5, 8, 8, 5, 0][i]) + ' h24 l-12 22Z" fill="' + ["#E5533D", "#FFD84D", "#2FB36B", "#4FA3E8", "#7A4FD8", "#FF8FB1"][i] + '"/>'; }).join("") + tt9("Party Station", 170, 98, 27, "#C23A6B", 800) + W(mia(40, null, 0.78)) + W(ben(108, null, 0.78), 0.2) + W(kim(176, null, 0.78), 0.1) + W(dog("dg0", 240, 246, 0.6), 0.3));
  }
  var ST = "Here is the engine half. ";
  function popW(t, i, c) { var x = [110, 270, 430][i]; $("ui").insertAdjacentHTML("beforeend", sign9t("pw" + i, x, 226, t, 128, c)); SFX.pop(); }

  var S = [
    { // 0 the story: engines go, wagons only wobble
      start: function () { stageT(); },
      steps: [
        ["a1", "Mo has a new job! Mo is a <b>train driver</b>.", "Mo 有新工作啦！Mo 当上了火车司机。", function () { act(E1("e1", 250, "", null, RED, { deco: DECO })); moOn = true; moT(275, 134, 0.62); in9(["e1"], 1600); var m = $("moT"); m.style.transform = "translate(895px,134px)"; void m.getBoundingClientRect(); moGo(275, 134, 1600); atW("a1", "driver", function () { hop("moT"); SFX.toot(); }); }],
        ["a2", "Toot, toot! I have birthday presents for Party Station!", "嘟嘟！我要把生日礼物送到派对站！", function () { hop("moT"); atW("a2", "presents", function () { $("act").insertAdjacentHTML("beforeend", '<g id="gf" class="pop">' + gifts9(400, 284) + "</g>"); SFX.pop(); }); }],
        ["a3", "This is an <b>engine</b>. Pull the whistle. Can it go?", "这是火车头。拉一下汽笛，看它能开吗？", function () { rm("gf"); hop("moT", false); }, { act9: "pull", doit: function () { return leave9(["e1"], 2600); }, at: 1900, ok: ["a3ok", "Yes! An engine can go <b>all by itself</b>.", "能！火车头自己就能开走。"] }],
        ["a4", "This is a little <b>wagon</b>. Pull the whistle. Can it go?", "这是小车厢。拉一下汽笛，看它能开吗？", function () { tclean(); moOn = false; act(W1("w1", 250, "", null) + '<g id="gf" class="pop">' + gifts9(250, 232) + "</g>"); moT(420, 288, 0.75); in9(["w1"], 1100); hold9(3200); }, { act9: "pull", doit: function () { later(function () { stuck9("w1"); }, 500); later(function () { moGo(382, 288, 400); later(function () { cls("moT", "pushT"); stuck9("w1"); }, 420); }, 1700); later(function () { cls("moT", "pushT", false); cls("moT", "sitT"); SFX.boing(); $("ui").insertAdjacentHTML("beforeend", say9(420, 190, "Phew!")); }, 4300); return 4700; }, ok: ["a4ok", "No! Mo pushes and pushes, but it can not go. A wagon <b>needs</b> an engine.", "开不动！Mo 推呀推，还是不走。小车厢要靠火车头拉。"] }],
        ["a5", "A sentence is like a train. <br><b>It rains.</b> This is an engine. It can stand alone.", "句子就像火车。It rains.（下雨了。）这是火车头，能独立。", function () { tclean(); moOn = false; act(E1("e1", 250, "It rains.", "rain", BLU)); in9(["e1"], 1300); atW("a5", "alone", function () { sparkle(270, 130, true); SFX.ding(); }); hold9((DUR.a5 || 5000) + 500); }],
        ["a6", "<b>When it rains</b> … <br>When it rains, what? This half can not stand alone. It is a wagon.", "When it rains……（下雨的时候……）然后呢？这半句不能独立，它是小车厢。", function () { tclean(); act(W1("w1", 250, "when it rains", "rain")); in9(["w1"], 1100); atW("a6", "what", function () { $("ui").insertAdjacentHTML("beforeend", say9(250, 140, "What?")); SFX.pop(); stuck9("w1"); }); hold9((DUR.a6 || 6000) + 700); }],
        ["a7", "<b>Because</b>, <b>when</b>, <b>if</b>. These words start a wagon.", "because, when, if，这些词开头的半句就是小车厢。", function () { tclean(); act(W1("w1", 250, "", null)); ["because", "when", "if"].forEach(function (w, i) { atW("a7", w, function () { $("act").insertAdjacentHTML("beforeend", '<g class="pop"><rect x="180" y="' + (64 + i * 34) + '" width="140" height="31" rx="9" fill="#FFF9E6" stroke="#8A5A20" stroke-width="3"/>' + tt9(w, 250, 87 + i * 34, 22, ["#7A4FD8", "#0E7C86", "#C2540A"][i], 800) + "</g>"); SFX.pop(); }); }); hold9((DUR.a7 || 4000) + 700); }],
        HALF("aq1", { q: "One is an engine. One is a wagon. Tap the engine!", zh: "一个是火车头，一个是小车厢。点出火车头！", a: ["if it snows", "snowy"], b: ["The bird sings.", "birdsing"], ans: 1, ok: ["Yes! The bird sings. It can stand alone.", "对！The bird sings.（小鸟在唱歌。）能独立。"], no: ["Whoops! If it snows, what? It can not stand alone. Try again!", "哎呀！If it snows（如果下雪），然后呢？不能独立。再试一次！"] })
      ]
    },
    { // 1 simple: one engine
      start: function () { stageT(); },
      steps: [
        ["b0", "One engine is one <b>simple sentence</b>. It tells who, and what they do.", "一个火车头，就是一个简单句。它告诉我们：谁，做什么。", function () { tclean(); mean9t("simple", "simple sentence", "one engine", "简单句"); moT(100, 296, 0.8); hold9((DUR.b0 || 5000) + 800); }],
        ["b1", "<b>The dog runs.</b> Who? The dog. What does it do? It runs!", "小狗在跑。谁？小狗。做什么？跑！", function () { tclean(); moOn = true; act(E1("e1", 230, "The dog runs.", "dogrun", RED)); in9(["e1"], 1300); atW("b1", "who", function () { setSign("e1", '<tspan fill="#C23A6B">The dog</tspan> runs.'); SFX.pop(); }, 1, -100); atW("b1", "what", function () { setSign("e1", 'The dog <tspan fill="#2F6FD6">runs.</tspan>'); SFX.pop(); }); hold9((DUR.b1 || 5000) + 300); },
          { act9: "pull", doit: function () { $("trav").innerHTML = '<g id="moT" class="mv" style="transform:translate(251px,129px)"><g class="hopr"><g transform="translate(0 0)">' + dog("dgr", 0, 0, 0.55) + "</g></g></g>"; SFX.bark(); return leave9(["e1"], 3000); }, at: 1100, ok: ["b1ok", "The dog runs. It goes by itself! One engine.", "The dog runs. 自己就能开走！一个火车头。"] }],
        ["b2", "Mo has a cake. What does Mo do? <br><b>Mo</b> ____.", "Mo 有个蛋糕。Mo 在做什么呢？", function () { tclean(); moOn = false; act(E1("e1", 200, "Mo ________", "moeats", BLU)); in9(["e1"], 1200); later(function () { setG("ui", sign9t("k0", 430, 200, "eats a cake.", 170, "#2F6FD6") + arrowDn(290, 214)); SFX.pop(); }, 1700); hold9((DUR.b2 || 4000) + 200); },
          { act9: "car", items: ["k0"], ans: 0, at: [[-198, 45]], r: 100, hint: "Drag the words to the engine, or tap them <small>把词拖到火车头上，也可以直接点</small>", good: function () { setG("ui", ""); setSign("e1", 'Mo <tspan fill="#2F6FD6">eats a cake.</tspan>'); SFX.chomp(); later(SFX.burp, 700); later(function () { leave9(["e1"], 3200); }, 1500); return 900; }, onOk: function () { hold9(4600); }, ok: ["b2ok", "Mo eats a cake. Yum! One engine. It goes!", "Mo 在吃蛋糕。真香！一个火车头，开走啦！"] }],
        ONE("b3", "<b>The little frog jumps into the pool.</b> This one is long!", "小青蛙跳进游泳池。这一句好长呀！", 220, "The little frog jumps into the pool.", "frogpool", GRN, 300, "It is long, but it still has one engine. It is a simple sentence.", "虽然长，还是只有一个火车头。它是简单句。", function () { rm("moT"); $("trav").innerHTML = '<g id="moT" class="mv" style="transform:translate(861px,128px)"><g class="hopr">' + frog(0, 0, 0.8) + "</g></g>"; void $("moT").getBoundingClientRect(); moGo(241, 128, 1500); }),
        PICK("bq1", { k: "simple", q: "Which one is a <b>simple sentence</b>?", zh: "哪一个是简单句？", opts: ["when Kim sings", "Kim sings."], ans: 1, show: [showW("when Kim sings", "kimsing"), show1("Kim sings.", "kimsing", RED)], ok: ["Yes! Kim sings. One engine. It goes!", "对！Kim 在唱歌。一个火车头，开走啦！"], no: ["Whoops! When Kim sings, what? This is only a wagon. Try again!", "哎呀！当 Kim 唱歌的时候，然后呢？这只是小车厢。再试一次！"] }),
        HALF("bq2", { q: "Now look at two cars. Tap the engine!", zh: "看看这两节车，点出火车头！", a: ["The duck swims.", "duckswim"], b: ["because it is hot", "hot"], ans: 0, ok: ["Yes! The duck swims. It is a simple sentence.", "对！鸭子在游泳。这是简单句。"], no: ["Whoops! Because it is hot, what? It can not stand alone. Try again!", "哎呀！因为天热，然后呢？不能独立。再试一次！"] }),
        ["bq3", "Make a simple sentence. <br><b>The cat</b> ____.", "拼一个简单句：小猫____。", function () { tclean(); moOn = false; act(E1("e1", 190, "The cat ______", "catjump", YEL)); in9(["e1"], 1200); later(function () { setG("ui", arrowDn(282, 214) + sign9t("k0", 430, 156, "the hat.", 140, "#2F6FD6") + sign9t("k1", 430, 218, "jumps.", 140, "#2F6FD6")); SFX.pop(); }, 1500); hold9((DUR.bq3 || 3000) + 300); },
          { act9: "car", items: ["k0", "k1"], ans: 1, at: [[-194, 89], [-194, 27]], r: 100, hint: "Drag the words to the engine, or tap them <small>把词拖到火车头上，也可以直接点</small>",
            good: function () { setG("ui", ""); setSign("e1", "The cat jumps."); SFX.meow(); later(function () { leave9(["e1"], 3000); }, 1300); return 700; }, onOk: function () { hold9(4200); }, bad: function () { stuck9("e1"); return 900; }, ok: ["bq3ok", "Yes! The cat jumps. Now it goes!", "对！小猫跳起来。开走啦！"], no: ["bq3no", "The cat the hat? What does the cat do? Try again!", "“小猫帽子”？小猫在做什么呢？再试一次！"] }],
        MEM("bz", "simple", "Simple sentence? One engine!", "简单句？一个火车头！")
      ]
    },
    { // 2 compound: two engines
      start: function () { stageT(); },
      steps: [
        ["c0", "Two engines make one <b>compound sentence</b>. Each half can stand alone.", "两个火车头，连成一个并列句。每一半都能独立。", function () { tclean(); mean9t("compound", "compound sentence", "two engines", "并列句"); moT(100, 296, 0.8); hold9((DUR.c0 || 5000) + 800); }],
        ["c0b", "We need a hook! <b>And</b>, <b>but</b>, <b>or</b>, <b>so</b> can join two engines.", "还需要挂钩！and, but, or, so 可以连接两个火车头。", function () { tclean(); act(mini9("compound", 270, 282, 2.6)); ["and", "but", "or", "so"].forEach(function (w, i) { atW("c0b", w, function () { $("ui").insertAdjacentHTML("beforeend", hookW("hh" + i, 80 + i * 124, 130, w)); SFX.clang(); }); }); hold9((DUR.c0b || 5000) + 700); }],
        JOIN("c1", "Mia paints. Ben reads. Hook them with <b>and</b>!", "Mia 在画画。Ben 在看书。用 and 把它们挂起来！", ["Mia paints.", "miapaint", RED], "and", ["Ben reads.", "benread", GRN], "Click! Mia paints, <b>and</b> Ben reads. Two engines!", "咔嗒！Mia 在画画，Ben 在看书。两个火车头！", { t2: "Ben" }),
        JOIN("c2", "The frog is small. It jumps high. Hook them with <b>but</b>!", "青蛙很小。它跳得很高。用 but 把它们挂起来！", ["The frog is small.", "frogsmall", BLU], "but", ["It jumps high.", "froghigh", YEL], "Click! The frog is small, <b>but</b> it jumps high. Two engines!", "咔嗒！青蛙很小，但是跳得很高。两个火车头！", { t2: "it", bt: "it jumps high." }),
        JOIN("c3", "It is windy. Kim's hat flies away. Hook them with <b>so</b>!", "风很大。Kim 的帽子飞走了。用 so 把它们挂起来！", ["It is windy.", "windy", PUR], "so", ["Kim's hat flies away.", "hatfly", RED], "Click! It is windy, <b>so</b> Kim's hat flies away. Two engines!", "咔嗒！风很大，所以 Kim 的帽子飞走了。两个火车头！", { t2: "Kim's" }),
        ["c4", "Look! A <b>comma</b> comes before the hook word.", "看！连接词前面有一个逗号。", function () { tclean(); moOn = false; act(two(["It is windy", "windy", PUR], "so", ["Kim's hat flies away.", "hatfly", RED], "E")); atW("c4", "comma", function () { setSign("e1", 'It is windy<tspan fill="#E5533D" font-weight="800">,</tspan>'); add('<g id="cma"><g class="cmaT">' + tt9(",", 216, 240, 64, "#E5533D", 800) + "</g></g>"); SFX.boing(); later(function () { rm("cma"); }, 1300); }); hold9((DUR.c4 || 3500) + 700); }],
        PICK("cq1", { k: "compound", q: "Which one is a <b>compound sentence</b>?", zh: "哪一个是并列句？", opts: ["The bird can fly, but the dog can not fly.", "The bird can fly."], ans: 0, show: [show2(["The bird can fly,", "birdfly", BLU], "but", ["the dog can not fly.", "dognofly", YEL], "E"), show1("The bird can fly.", "birdfly", BLU, true)], ok: ["Yes! The bird can fly, but the dog can not fly. Two engines!", "对！小鸟会飞，但是小狗不会飞。两个火车头！"], no: ["Whoops! There is only one engine. Find two engines. Try again!", "哎呀！这里只有一个火车头。找两个火车头的。再试一次！"] }),
        ["cq2", "It rains, so Ben is wet. <br>Tap the <b>hook word</b>!", "下雨了，所以 Ben 湿透了。点出连接词！", function () { tclean(); moOn = false; act(two(["It rains,", "rain", BLU], "?", ["Ben is wet.", "benwet", GRN], "E").replace(/id="(e1|e2|h1)"/g, 'id="$1"')); setG("ui", '<g transform="translate(-30 0)">' + chips([["It"], ["rains,"], ["so"], ["Ben"], ["is"], ["wet."]], 24, 290, "sentT") + "</g>"); var g = $("sentT"); if (g) Array.prototype.forEach.call(g.children, function (c, i) { c.id = "w" + i; }); hold9((DUR.cq2 || 4000)); },
          { act9: "car", tp: true, items: ["w1", "w2", "w3"], ans: 1, hint: "Tap a word <small>点一个词</small>", good: function () { setG("ui", ""); swap9("h1", hook9("h1", 270, "so")); SFX.clang(); sparkle(270, 230, true); later(SFX.toot, 400); return 800; }, onOk: function () { later(function () { leave9(["e1", "h1", "e2"], 2600); }, (DUR.cq2ok || 3000) - 200); hold9((DUR.cq2ok || 3000) + 2700); }, bad: function () { stuck9("e1"); return 500; }, ok: ["cq2ok", "Yes! <b>So</b> is the hook. It joins two engines.", "对！so 是挂钩，把两个火车头连起来。"], no: ["cq2no", "That word is inside an engine. The hook is between two engines. Try again!", "这个词在火车头里面。挂钩在两个火车头中间。再试一次！"] }],
        JOIN("cq3", "It is cold, ____ Kim wears a coat. <br>Which hook?", "天很冷，____ Kim 穿上外套。用哪个挂钩？", ["It is cold,", "snowy", PUR], "so", ["Kim wears a coat.", "kimcoat", BLU], "Yes! It is cold, <b>so</b> Kim wears a coat. Two engines!", "对！天很冷，所以 Kim 穿上外套。两个火车头！", { ws: ["or", "so"], at1: "It is cold,", no: ["Whoops! Or gives a choice. Kim is cold. What happens next? Try again!", "哎呀！or 是“二选一”。天冷了，接下来会怎样？再试一次！"] }),
        MEM("cz", "compound", "Compound sentence? Two engines!", "并列句？两个火车头！")
      ]
    },
    { // 3 one trap, a little review, a rest
      start: function () { stageT(); },
      steps: [
        ["t1", "<b>Kim and Ben swim.</b> I see <b>and</b>! Two engines? <br>Tap the train and look inside!", "Kim 和 Ben 在游泳。有 and 呢！是两个火车头吗？点一下火车，看看里面！", function () { tclean(); moOn = false; act(box9t("x0", 250, "Kim and Ben swim.", null)); in9(["x0"], 1200); hold9((DUR.t1 || 5000)); },
          { act9: "car", tp: true, items: ["x0"], ans: 0, hint: "Tap the train <small>点一下火车</small>", good: function () { swap9("x0", E1("e1", 250, "Kim and Ben swim.", "swim", GRN)); sparkle(270, 150, true); SFX.splash(); return 900; }, onOk: function () { var d = DUR.t1ok || 5000; later(function () { leave9(["e1"], 2600); }, d - 200); hold9(d + 2700); }, ok: ["t1ok", "Kim and Ben sit in <b>one</b> engine! They do one thing. They swim. It is a simple sentence!", "Kim 和 Ben 坐在同一个火车头里！他们做同一件事：游泳。这是简单句！"] }],
        ["r0", "One engine, or two? Send three trains home!", "一个火车头，还是两个？送三列火车回家！", function () { tclean(); act(stat9("sA", "simple", 150, 250, 1.25) + stat9("sB", "compound", 370, 250, 1.25)); SFX.chime(); }],
        MIX("rq1", "Mia is thirsty, so she drinks water.", "Mia 口渴了，所以她喝水。", "Mia is thirsty, so she drinks water.", "compound", function () { return two(["Mia is thirsty,", "thirsty", RED], "so", ["she drinks water.", "drink", GRN], "E"); }, "Yes! Two engines, and so is the hook. Compound!", "对！两个火车头，用 so 连接。并列句！", "Splash! Into the mud! Look for a hook word. Try again!", "扑通！掉进泥坑了！找一找连接词。再试一次！"),
        MIX("rq2", "Ben plays the guitar.", "Ben 在弹吉他。", "Ben plays the guitar.", "simple", function () { return E1("e1", 250, "Ben plays the guitar.", "benguitar", BLU); }, "Yes! Ben plays the guitar. One engine. Simple!", "对！Ben 在弹吉他。一个火车头。简单句！", "Splash! Into the mud! Is there a hook word? No! Try again!", "扑通！掉进泥坑了！有连接词吗？没有！再试一次！"),
        MIX("rq3", "The dog has a crown, but it is not a king!", "小狗有一顶王冠，但是它不是国王！", "The dog has a crown, but it is not a king!", "compound", function () { return two(["The dog has a crown,", "dogking", YEL], "but", ["it is not a king!", "notking", PUR], "E"); }, "Yes! Each half can stand alone. Two engines. Compound!", "对！每一半都能独立。两个火车头。并列句！", "Splash! Into the mud! Count the engines again. Try again!", "扑通！掉进泥坑了！再数数有几个火车头。再试一次！"),
        REST("rr", "Great work! The train can rest now. You can rest, too!", "真棒！火车休息一下，你也可以休息一下！", "Toot, toot! Let's go on!", "嘟嘟！我们继续！")
      ]
    },
    { // 4 complex: one engine and one wagon
      start: function () { stageT(); },
      steps: [
        ["d0", "One engine and one wagon make one <b>complex sentence</b>.", "一个火车头加一节小车厢，就是一个复合句。", function () { tclean(); mean9t("complex", "complex sentence", "one engine + one wagon", "复合句"); moT(100, 296, 0.8); hold9((DUR.d0 || 5000) + 800); }],
        ["d1", "<b>because its bone is gone</b> … <br>Pull the whistle!", "因为它的骨头不见了……拉一下汽笛！", function () { tclean(); moOn = false; act(W1("w1", 280, "because its bone is gone", "bonegone")); in9(["w1"], 1200); moT(440, 288, 0.75); }, { act9: "pull", doit: function () { later(function () { stuck9("w1"); }, 500); later(function () { moGo(412, 288, 300); later(function () { cls("moT", "pushT"); stuck9("w1"); }, 320); }, 1500); later(function () { cls("moT", "pushT", false); cls("moT", "sitT"); SFX.boing(); }, 3700); return 4000; }, ok: ["d1ok", "It can not go! Who is sad? The wagon needs its engine.", "开不动！是谁难过呢？小车厢需要火车头。"] }],
        WAG("d2", "Here comes the engine! <b>The dog is sad.</b> Hook on the wagon!", "火车头来啦！小狗很难过。把小车厢挂上去！", ["The dog is sad", "dogsad", RED], ["because its bone is gone.", "bonegone"], "Click! The dog is sad <b>because</b> its bone is gone. Now it goes!", "咔嗒！小狗很难过，因为它的骨头不见了。开走啦！"),
        WAG("d3", "<b>We clap.</b> When? Hook on the wagon!", "我们鼓掌。什么时候？把小车厢挂上去！", ["We clap", "clap", BLU], ["when Mia wins.", "miawin"], "Click! We clap <b>when</b> Mia wins. One engine, one wagon!", "咔嗒！Mia 赢的时候，我们鼓掌。一个火车头，一节小车厢！"),
        WAG("d4", "<b>We will make a snowman.</b> Maybe! Hook on the wagon!", "我们要堆雪人。不过不一定哦！把小车厢挂上去！", ["We will make a snowman", "snowkids", PUR], ["if it snows.", "snowy"], "Click! We will make a snowman <b>if</b> it snows. One engine, one wagon!", "咔嗒！如果下雪，我们就堆雪人。一个火车头，一节小车厢！"),
        ["d5", "The wagon can come <b>first</b>, too! Move the wagon to the start.", "小车厢也可以放在句子开头！把它移到最左边。", function () { tclean(); moOn = false; act(E1("e1", 230, "We will make a snowman", "snowkids", PUR) + W1("e2", 482, "if it snows.", "snowy")); setG("ui", ""); later(function () { setG("ui", arrowDn(66, 128)); }, (DUR.d5 || 4000) - 600); hold9((DUR.d5 || 4000) + 300); },
          { act9: "car", items: ["e2"], ans: 0, at: [[-358, 0]], r: 140, hint: "Drag the wagon to the start, or tap it <small>把小车厢拖到最左边，也可以直接点</small>", good: function () { setG("ui", ""); swap9("e1", E1("e1", 406, "we will make a snowman.", "snowkids", PUR, { fl: 2 })); $("e1").style.transform = "translate(-176px,0px)"; void $("e1").getBoundingClientRect(); tgo("e1", 0, 800); setSign("e2", "If it snows"); later(SFX.toot, 300); SFX.clang(); later(function () { $("act").insertAdjacentHTML("beforeend", hook9("h1", 260)); setSign("e2", 'If it snows<tspan fill="#E5533D" font-weight="800">,</tspan>'); add('<g id="cma"><g class="cmaT">' + tt9(",", 182, 242, 64, "#E5533D", 800) + "</g></g>"); SFX.boing(); later(function () { rm("cma"); }, 1200); }, 800); return 2000; }, ok: ["d5ok", "<b>If</b> it snows<b>,</b> we will make a snowman. The wagon comes first, so we add a comma!", "如果下雪，我们就堆雪人。小车厢在句子开头，就要加逗号！"], onOk: function () { var d = DUR.d5ok || 6000; later(function () { leave9(["e1", "h1", "e2"], 2800); }, d - 100); hold9(d + 2900); } }]
      ]
    },
    { // 5 complex: practice
      start: function () { stageT(); },
      steps: [
        PICK("dq1", { k: "complex", q: "Which one is a <b>complex sentence</b>?", zh: "哪一个是复合句？", opts: ["The dog barks, and the cat runs.", "The dog barks when the bell rings."], ans: 1, show: [show2(["The dog barks,", "dogbark", RED], "and", ["the cat runs.", "catrun", GRN], "E"), show2(["The dog barks", "dogbark", RED], "", ["when the bell rings.", "bell"], "W", 1)], ok: ["Yes! The dog barks when the bell rings. One engine, one wagon!", "对！门铃响的时候，小狗就叫。一个火车头，一节小车厢！"], no: ["Whoops! These are two engines. Find an engine and a wagon. Try again!", "哎呀！这是两个火车头。找一个火车头加一节小车厢的。再试一次！"] }),
        HALF("dq2", { q: "When it is dark, the stars come out. <br>Tap the engine!", zh: "天黑的时候，星星就出来了。点出火车头！", a: ["When it is dark,", "dark"], b: ["the stars come out.", "stars"], ans: 1, ok: ["Yes! The stars come out. That half can stand alone.", "对！The stars come out.（星星出来了。）这一半能独立。"], no: ["Whoops! When it is dark, what? When starts a wagon. Try again!", "哎呀！天黑的时候，然后呢？when 开头的是小车厢。再试一次！"] }),
        ["dq3", "Make a <b>complex sentence</b>. <br>The dog is happy ____.", "拼一个复合句：小狗很开心____。", function () { tclean(); moOn = false; act(E1("e1", 124, "The dog is happy", "dogjump", YEL)); in9(["e1"], 1200); later(function () { setG("ui", arrowDn(292, 222) + sign9t("k0", 408, 140, "because it has a bone.", 232) + sign9t("k1", 408, 204, "and it jumps.", 232)); SFX.pop(); }, 1500); hold9((DUR.dq3 || 3000) + 300); },
          { act9: "car", items: ["k0", "k1"], ans: 0, at: [[-46, 106], [-46, 42]], r: 110, hint: "Drag one to the engine, or tap it <small>拖一个到火车头后面，也可以直接点</small>",
            good: function () { setG("ui", ""); $("act").insertAdjacentHTML("beforeend", W1("e2", 384, "because it has a bone.", "dogbone", { shr: 1 }) + hook9("h1", 254)); SFX.clang(); sparkle(254, 240, true); later(SFX.toot, 400); return 900; }, onOk: function () { var d = DUR.dq3ok || 4000; later(function () { leave9(["e1", "h1", "e2"], 2800); }, d - 200); hold9(d + 2900); },
            bad: function () { $("ui").style.visibility = "hidden"; $("k1").style.visibility = "hidden"; $("k0").style.visibility = "hidden"; $("act").insertAdjacentHTML("beforeend", '<g id="tmp9">' + E1("e2", 416, "it jumps.", "dogjump", RED) + hook9("h1", 270, "and") + "</g>"); setSign("e1", "The dog is happy,"); later(SFX.toot, 300); return 900; }, back: function () { rm("tmp9"); $("ui").style.visibility = ""; $("k1").style.visibility = ""; $("k0").style.visibility = ""; setSign("e1", "The dog is happy"); },
            ok: ["dq3ok", "Yes! The dog is happy <b>because</b> it has a bone. One engine, one wagon!", "对！小狗很开心，因为它有一根骨头。一个火车头，一节小车厢！"], no: ["dq3no", "Whoops! It jumps. That is another engine! We need a wagon. Try again!", "哎呀！It jumps. 这又是一个火车头！我们要的是小车厢。再试一次！"] }],
        MEM("dz", "complex", "Complex sentence? One engine, one wagon!", "复合句？一个火车头，一节小车厢！")
      ]
    },
    { // 6 all three
      start: function () { stageT(); },
      steps: [
        ["m0", "Three stations! Look for the engines and the wagon. Send every train home!", "三个车站！找一找火车头和小车厢，送每列火车回家！", function () { tclean(); act(stat9("sA", "simple", 100, 240, 1.05) + stat9("sB", "compound", 262, 240, 1.05) + stat9("sC", "complex", 424, 240, 1.05)); ["sA", "sB", "sC"].forEach(function (s, i) { later(function () { SFX.ding(); }, 300 + i * 300); }); }],
        MIX("mq1", "The box is big, but it is light.", "箱子很大，但是很轻。", "The box is big, but it is light.", "compound", function () { return two(["The box is big,", "bigbox", RED], "but", ["it is light.", "lightbox", GRN], "E"); }, "Yes! Two engines. But is the hook. Compound!", "对！两个火车头，but 是挂钩。并列句！", "Splash! Into the mud! Can each half stand alone? Yes! Try again!", "扑通！掉进泥坑了！每一半都能独立吗？能！再试一次！", true),
        MIX("mq2", "The snowman melts when the sun comes up.", "太阳出来的时候，雪人就化了。", "The snowman melts when the sun comes up.", "complex", function () { return two(["The snowman melts", "smelt", BLU], "", ["when the sun comes up.", "sunup"], "W", 2); }, "Yes! One engine, one wagon. When starts the wagon. Complex!", "对！一个火车头，一节小车厢。when 开头的是小车厢。复合句！", "Splash! Into the mud! I see when. What does when start? Try again!", "扑通！掉进泥坑了！我看到 when。when 开头的是什么？再试一次！", true),
        MIX("mq3", "The dog likes the red ball.", "小狗喜欢红色的球。", "The dog likes the red ball.", "simple", function () { return E1("e1", 250, "The dog likes the red ball.", "dogball9", YEL, { w: 250 }); }, "Yes! One engine. No hook, no wagon. Simple!", "对！一个火车头，没有挂钩，也没有小车厢。简单句！", "Splash! Into the mud! Is there a hook word? Is there a wagon? No! Try again!", "扑通！掉进泥坑了！有连接词吗？有小车厢吗？都没有！再试一次！", true),
        MIX("mq4", "Because it is cold, Ben wears a coat.", "因为天很冷，所以 Ben 穿上外套。", "Because it is cold, Ben wears a coat.", "complex", function () { return W1("e1", 130, "Because it is cold,", "snowy", { shr: 2 }) + E1("e2", 400, "Ben wears a coat.", "bencoat", GRN, { fl: 1 }) + hook9("h1", 262); }, "Yes! The wagon comes first, with a comma. Complex!", "对！小车厢在句子开头，还有逗号。复合句！", "Splash! Into the mud! Because starts something. What is it? Try again!", "扑通！掉进泥坑了！because 开头的是什么？再试一次！", true)
      ]
    },
    { // 7 Party Station
      start: function () { stageT(); },
      steps: [
        ["p1", "We are here! This is Party Station! Everyone is waiting.", "我们到啦！这是派对站！大家都在等呢。", function () { tclean(); partyT(false); moOn = true; act(E1("e1", 468, "", null, RED, { deco: DECO })); in9(["e1"], 2400); moT(490, 134, 0.6); var m = $("moT"); m.style.transform = "translate(1110px,134px)"; void m.getBoundingClientRect(); moGo(490, 134, 2400); later(SFX.toot, 1500); hold9(3200); }],
        ["p2", "Happy birthday! Here are the presents! Pull the whistle one more time!", "生日快乐！礼物来啦！再拉一次汽笛吧！", function () { hop("moT"); setG("ui", '<g class="pop">' + gifts9(312, 246) + "</g>"); SFX.tune(); }, { act9: "pull", doit: function () { partyT(true); setG("ui", ""); $("ui").insertAdjacentHTML("beforeend", '<g id="fgp" class="mv" style="transform:translate(312px,246px)">' + gifts9(0, 0) + '</g><g id="fgq" class="mv" style="transform:translate(312px,236px)"><g class="hopr">' + frog(0, 0, 0.95, true) + "</g></g>"); later(function () { moveTo("fgq", 312, 186, 1, 300); SFX.boing(); puff(312, 200); }, 300); SFX.cheer(); confetti7(); later(function () { SFX.tune(); fireworks(); }, 900); return 1500; }, onOk: function () { hold9((DUR.p2ok || 2500) + 2200); }, ok: ["p2ok", "Surprise! A frog! Hooray for you, train driver!", "惊喜！是一只青蛙！小司机，你真棒！"] }]
      ]
    },
    { // 8 the poster
      start: function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap" id="poster"></div>'); },
      steps: [
        ["z1", "Here is <b>Bolt's train map</b>!", "这是 Bolt 的火车地图！", function () { mapT(); }],
        ["z2", "Simple sentence. One engine. It can stand alone. The dog runs.", "简单句：一个火车头，能独立。小狗在跑。", litT("simple")],
        ["z3", "Compound sentence. Two engines. And, but, or, so. Mia paints, and Ben reads.", "并列句：两个火车头，用 and, but, or, so 连接。Mia 在画画，Ben 在看书。", litT("compound")],
        ["z4", "Complex sentence. One engine, one wagon. Because, when, if. We clap when Mia wins.", "复合句：一个火车头，一节小车厢。because, when, if 开头。Mia 赢的时候，我们鼓掌。", litT("complex")],
        ["z5", "Does the wagon come first? Add a comma. If it snows, we will make a snowman.", "小车厢在句子开头？加逗号。如果下雪，我们就堆雪人。", litT("comma")],
        ["z6", "Now you can drive three kinds of trains! Let's go play!", "现在你会开三种火车了！我们去玩游戏吧！", function () { SFX.toot(); saveAt(0); }]
      ]
    }
  ];
  function litT(k) { return function () { $("pr_" + k).classList.add("lit"); SFX.pop(); }; }
  function mapT() {
    function row(k, col, bg, name, zh, svgIn, mean, clue, ex) { return '<div class="prow" id="pr_' + k + '" style="border-color:' + col + ";background:" + bg + '"><div class="pn" style="color:' + col + '">' + name + '<small style="color:#4A5878">' + zh + '</small></div><svg class="ptr" viewBox="-52 -36 104 44">' + svgIn + '</svg><div class="pt"><span><b style="color:' + col + '">' + mean + "</b>" + (clue ? " · " + clue : "") + '</span><span class="tk">' + ex + "</span></div></div>"; }
    var K = KC9, W = mini9("complex", 0, 0, 1, 1) + tt9(",", 0, -2, 34, "#E5533D", 800);
    $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-52 -186 112 190">' + prof(0, 0, 1) + "</svg>Bolt's TRAIN MAP</div>" +
      row("simple", K.simple[0], K.simple[1], "Simple", "简单句", mini9("simple", 0, 0, 1.2), "one engine", "it can stand alone", "The dog runs.") +
      row("compound", K.compound[0], K.compound[1], "Compound", "并列句", mini9("compound", 0, 0, 1.15), "two engines", "and, but, or, so", "Mia paints, <b>and</b> Ben reads.") +
      row("complex", K.complex[0], K.complex[1], "Complex", "复合句", mini9("complex", 0, 0, 1.15), "one engine, one wagon", "because, when, if", "We clap <b>when</b> Mia wins.") +
      row("comma", "#C2540A", "#FFE6D1", "Comma", "加逗号", W, "the wagon comes first", "", "If it snows<b>,</b> we will make a snowman."); SFX.ding();
  }
