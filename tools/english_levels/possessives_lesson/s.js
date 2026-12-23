  /* ===================== Bolt's Lost and Found: possessives ===================== */
  var SPK9 = { a2: "a", a3: "v", a4: "m", b1: "v" };
  function act(h) { setG("act", h); }
  var XL13 = {
    wMia: ["wMia", "This does not belong to Mia. Try again!", "这个不是 Mia 的。再试一次！"], wfrog: ["wfrog", "This does not belong to the frog. Try again!", "这个不是青蛙的。再试一次！"],
    wdog: ["wdog", "This does not belong to the dog. Try again!", "这个不是小狗的。再试一次！"], wcat: ["wcat", "This does not belong to the cat. Try again!", "这个不是小猫的。再试一次！"]
  };
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more)); }
  // a picture: Whoosh holds the thing of the owner (st = "q"), or the thing is at home
  function HELD(w, th, o) { o = o || {}; var ox = o.ox || 150, x = o.x || 262, y = o.y || 306, s = o.s || 1.1; return { ph: o.ph, park: o.park, fly: function () { return flyHome(x, y, 1); }, pic: function (st) {
    if (st === "q") return owners(w, 1, ox, 1.45) + heldBy(th, s);
    if (st === "home") return owners(w, 1, ox, 1.45) + pl14("tm", x, y, thing14(th, s));
    return pl14("tm", 210, 306, '<g class="hopr">' + thing14(th, s * 1.6) + '<path d="M-10 0 v9 M10 0 v9" stroke="#1E2A4A" stroke-width="5" stroke-linecap="round"/></g>') + '<g transform="translate(330 306)"><g class="trm14">' + fig14("sm", w, 0.75) + "</g></g>" + whoosh14("wh", 430, 156, 0.72, "happy"); } }; } // the thing is the owner now!
  // n owners in a row and their thing; a wrong place shows the wrong number of owners
  function MANY(w, n, th, o) { o = o || {}; return { ph: o.ph, park: o.park, pic: function (st) {
    var k = st === "q" || st === o.need ? n : n > 1 ? 1 : 3, s = o.s || 1.25; return '<g class="' + (st === "q" ? "" : "pop") + '">' + owners(w, k, o.ox || 180, s, o.gap) + "</g>" + (st !== "q" && k < n ? whoosh14("wh", 330, 170, 0.6, "blow") : "") + pl14("tm", o.x || 420, o.y || 306, thing14(th, o.ts || 1.35)); } }; }
  // hang Hook
  function HK(key, en, zh, d, need, ok, okzh, nos, o) { o = o || {}; return [key, en, zh, function () { stage14(d, { open: true }); setG("hmg", '<circle cx="' + HM[0] + '" cy="' + HM[1] + '" r="36" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><g transform="translate(' + HM[0] + " " + HM[1] + ')"><g id="hk">' + hook14(1.15) + "</g></g>"); if (o.bed) setG("ui", hbed14(480, 280)); },
    { act9: "hook", d: d, need: need, bed: o.bed, good: d.fly || function (i) { setG("act", d.pic(i)); hopAll("ow", 3); return 500; }, still: o.still, bad: o.bad, hint: o.hint, onOk: function () { H9(key + "ok", 800); }, ok: [key + "ok", ok, okzh], nos: nos.map(function (n, i) { return n && [key + "no" + i, n[0], n[1]]; }) }]; }
  // three tags: tap the right one. The wrong one is blown away
  function PK(key, en, zh, d, ts, ans, ok, okzh, nos) { var Y = [62, 146, 230];
    function tg(i, col) { var fs = Math.min(31, 262 / wid13(ts[i], 1)); return tag14("t" + i, 418, Y[i], 330, 66, tt9(ts[i], 10, fs * 0.34, fs.toFixed(1), "#1E2A4A", 700), col); }
    return [key, en, zh, function () { stage14(d, { noT: 1, noP: 1 }); $("trav").insertAdjacentHTML("beforebegin", ts.map(function (t, i) { return itm("k" + i, '<g id="s' + i + '">' + tg(i) + "</g>"); }).join("")); },
      { act9: "car", tp: true, items: ts.map(function (t, i) { return "k" + i; }), ans: ans, hint: "Tap the right tag <small>点出正确的标签</small>", good: function (i) { setG("s" + i, '<g class="grw12">' + tg(i, ["#DFF5E7", "#1F8F55"]) + "</g>"); SFX.click(); sparkle(400, Y[i], true); hopAll("ow", 3); return 600; },
        bad: function (i) { setG("s" + i, '<g class="trm14">' + tg(i, ["#E3E8F0", "#8A97AD"]) + "</g>"); return 500; }, back: function (i) { setG("s" + i, tg(i)); blow14(); }, onOk: function () { H9(key + "ok", 700); }, ok: [key + "ok", ok, okzh], nos: nos.map(function (n, i) { return n && [key + "no" + i, n[0], n[1]]; }) }]; }
  // a clue
  function CLUE(key, en, zh, k) { return [key, en, zh, function () { show(svg(park14({ g: 214 }) + whoosh14("wh", 120, 120, 0.8, "") + '<g id="act"></g>' + prof(500, 318, 0.95) + '<g id="ui"></g><g id="fx"></g>')); SFX.whoosh(); later(function () { moveTo("wh", 780, 70, 0, 1500); }, 300);
    later(function () { act(pl14("cl", 130, 120, clue14(k, 2))); later(function () { moveTo("cl", 270, 200, 0, 800); }, 60); later(function () { act('<g transform="translate(270 200)"><g class="pop">' + clue14(k, 3.2) + "</g></g>"); SFX.chime(); sparkle(270, 200, true); }, 900); }, 900); H9(key, 1100); }]; }
  // a card with the rule
  function RULE(key, en, zh, ph, at, line, zl, who, n) { return [key, en, zh, function () { stage14({ ph: ph, pic: function () { return '<rect x="110" y="94" width="380" height="96" rx="20" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>' + tt9(line, 300, 138, Math.min(31, 350 / (line.length * 0.52)), "#1F5FC4", 800) + tt9(zl, 300, 174, 21, "#4A5878") + '<g transform="translate(200 310)">' + gang14("ow", who, 3, 1.05, n) + "</g>"; } }, { at: at }); SFX.chime(); H9(key, 900); }]; }

  // scene 1: four friends and three things
  var OX = [[78, 300], [218, 300], [356, 300], [486, 300]], OW = ["Mia", "frog", "dog", "cat"], HOME = [[78, 192], [400, 308], [276, 308]], AWAY = [[218, 240], [530, 308], [386, 230]], TH = ["hat", "bone", "cup"];
  function mess(P) { show(svg(room14({ sign: 1, g: 236 }) + OW.map(function (w, i) { return pl14("o" + i, OX[i][0], OX[i][1], fig14("of" + i, w, 1.35) + '<rect x="-46" y="-110" width="92" height="116" fill="#fff" fill-opacity="0"/>'); }).join("") + TH.map(function (t, i) { return pl14("t" + i, P[i][0], P[i][1], thing14(t, 1.05)); }).join("") + '<g id="act"></g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false); }
  function callOut(i, t, k) { mess(AWAY); var x = OX[i][0], w = wid13(t, 24) + 34, l = Math.max(8, Math.min(592 - w, x - w / 2)); act(bub13("bb", l, 76, w, 46, x, 146, tt9(t, l + w / 2, 107, 24, "#1E2A4A", 800))); $("o" + i).firstChild.classList.add("tlk13"); SFX.pop(); H9(k, 500); }

  var bone = HELD("dog", "bone", { ph: "the dog^s bone", x: 270 }), kite = HELD("Kim", "kite", { ph: "Kim^s kite^", x: 262, y: 250, s: 1.5, park: 1 }), cup = HELD("frog", "cup", { ph: "the frog^s cup^", x: 262 }),
    hat = { park: 1, pic: function () { return owners("Mia", 1, 126, 1.6) + pl14("tm", 126, 306 - 138, thing14("hat", 1.25)); } },
    bowls = { ph: "the dog^s^ bowls", pic: function (st) { var n = st === 1 ? 3 : 1; return '<g class="pop">' + owners("dog", n, 215, 1.2, 108) + "</g>" + [-130, 0, 130].map(function (x, i) { return '<g transform="translate(' + (215 + x + (n === 1 && !i ? 20 : 0)) + ' 320)">' + bowl14(1, ["#4FA3E8", "#F2558A", "#2FB36B"][i]) + "</g>"; }).join(""); } },
    birds = MANY("bird", 3, "nest", { ph: "the bird^s^ nest", need: 1, park: 1, ts: 1.5 }), catb = MANY("cat", 1, "bed", { ph: "the cat^s^ bed", need: 0, ts: 1.5 }), frogs = MANY("frog", 2, "boat", { ph: "the frog^s^ boat", need: 1, park: 1, ts: 1.5 });
  bowls.st0 = 0;
  // special plurals: a wrong place makes a word that is not real
  function ODD(w, n, th, ph, o) { o = o || {}; return { ph: ph, park: o.park, pic: function (st) { return owners(w, n, o.ox || 180, o.s || 1.25, o.gap) + pl14("tm", o.x || 420, 306, st === 1 ? '<g class="trm14">' + thing14(th, 1.5) + "</g>" : thing14(th, 1.5)) + (st === 1 ? whoosh14("wh", 420, 170, 0.6, "blow") : ""); } }; }
  var kids = ODD("child", 3, "toys", "the children^s^ toys", { s: 1.3, gap: 78 }), mice = ODD("mouse", 3, "cheese", "the mice^s^ cheese"), geese = { park: 1, pic: function () { return '<g transform="translate(126 290) scale(1.6)">' + thing14("pond", 1.3) + '</g><g transform="translate(120 280)">' + gang14("ow", "goose", 2, 1.1) + "</g>"; } };
  // is something theirs, or are they just there?
  function JUST(w, n, ph, park) { return { ph: ph, park: park, pic: function () { return owners(w, n, 200, 1.35); } }; }
  var tail = { ph: "the cat^s tail", pic: function () { return owners("cat", 1, 210, 2) + arrowDn(284, 184); } }, dogs3 = JUST("dog", 3, "three dog^s"), duck = { ph: "the duck^s umbrella", park: 1, pic: function () { return owners("duck", 1, 190, 1.6) + pl14("tm", 300, 300, thing14("umbrella", 1.7)); } }, birds2 = JUST("bird", 2, "two bird^s", 1), cats2 = JUST("cat", 2, "two cat^s");
  function fall() { rm("hf"); $("fx").insertAdjacentHTML("beforeend", '<g id="hf" transform="translate(330 120)"><g class="fal14">' + tt9("?", 0, 0, 60, "#E5533D", 800) + "</g></g>"); later(function () { rm("hf"); }, 1200); }
  // the two detective steps
  function steps14(n, big) { return [["1", "Who is the owner?", "谁是主人？"], ["2", "One or many? s at the end?", "一个还是很多？词尾有 s 吗？"]].slice(0, n).map(function (t, i) { return '<g class="' + (i === n - 1 ? "pop" : "") + '"><rect x="40" y="' + (40 + i * 100) + '" width="400" height="84" rx="20" fill="' + ["#DCE9FF", "#FFF1E0"][i] + '" stroke="' + ["#1F5FC4", "#C2540A"][i] + '" stroke-width="4"/><circle cx="84" cy="' + (82 + i * 100) + '" r="25" fill="' + ["#1F5FC4", "#C2540A"][i] + '"/>' + tt9(t[0], 84, 93 + i * 100, 32, "#fff", 800) + tt9(t[1], 272, 77 + i * 100, 23, "#1E2A4A", 800) + tt9(t[2], 272, 108 + i * 100, 19, "#4A5878") + "</g>"; }).join(""); }
  // case: tap the owner
  function WHO(key, en, zh, A, th, ans, ok, okzh, no, nozh, park) { var X = [130, 420]; return [key, en, zh, function () { show(svg((park ? park14({ g: 214 }) : room14({ g: 230 })) + '<g id="act">' + A.map(function (a, i) { return itm("w" + i, '<g transform="translate(' + X[i] + ' 306)">' + (a.b || "") + gang14("ow" + i + "x", a.w, a.n, a.s || 1.35) + (a.f || "") + '<rect x="-112" y="-130" width="224" height="146" fill="#fff" fill-opacity="0"/></g>'); }).join("") + "</g>" + prof(562, 322, 0.46) + tag14("cs", 280, 44, 330, 62, tt9(th, 10, 11, 31, "#1E2A4A", 800), ["#FFE0EA", "#C23A6B"]) + '<g id="trav"></g><g id="ui"></g><g id="fx"></g>')); H9(key, 200); },
      { act9: "car", tp: true, items: ["w0", "w1"], ans: ans, hint: "Tap the owner <small>点出主人</small>", good: function (i) { hop("w" + i, true); sparkle(X[i], 200, true); return 500; }, bad: function (i) { $("w" + i).firstChild.classList.add("no14"); return 700; }, back: function (i) { $("w" + i).firstChild.classList.remove("no14"); }, ok: [key + "ok", ok, okzh], no: [key + "no", no, nozh] }]; }
  var ducks = MANY("duck", 2, "pond", { ph: "the duck^s^ pond", need: 1, park: 1, ts: 1.5, x: 400 }), ben = MANY("Ben", 1, "drum", { ph: "Ben^s^ drum", need: 0, ox: 180, s: 1.5, ts: 1.7, x: 320 }), mhouse = ODD("mouse", 3, "house", "the mice^s^ house", { park: 1 });
  ben.pic = function (st) { return owners("Ben", 1, 180, 1.5) + pl14("tm", 320, 306, thing14("drum", 1.7)) + (st === 1 ? whoosh14("wh", 330, 160, 0.65, "blow") : ""); };

  var S = [
    { // 0 the big wind
      start: function () {},
      steps: [
        ["a0", "Oh no! A big wind!", "哎呀！好大的风！", function () { mess(HOME); later(function () { SFX.whoosh(); setG("trav", gust14(150, 1)); }, 900); later(function () { [0, 1, 2].forEach(function (i) { var m = [320, 90 + i * 34]; moveTo("t" + i, m[0], m[1], 0, 480); later(function () { moveTo("t" + i, AWAY[i][0], AWAY[i][1], 0, 520); }, 520 + i * 160); later(SFX.pop, 1060 + i * 160); }); }, 1300); H9("a0", 2400); }],
        ["a1", "The frog has a hat! The cat has a bone! And the dog has a cup!", "帽子到了青蛙头上！骨头到了小猫那里！杯子到了小狗头上！", function () { mess(AWAY); [["hat", 1, 0], ["bone", 3, 1], ["cup", 2, 2]].forEach(function (p) { atW("a1", p[0], function () { sparkle(AWAY[p[2]][0], AWAY[p[2]][1] - 10, true); SFX.pop(); hop("o" + p[1], true); later(function () { hop("o" + p[1], false); }, 1200); }); }); H9("a1", 500); }],
        ["a2", "Where is my hat?", "我的帽子在哪里？", function () { callOut(0, "Where is my hat?", "a2"); }],
        ["a3", "Where is my bone?", "我的骨头在哪里？", function () { callOut(2, "Where is my bone?", "a3"); }],
        ["a4", "Where is my cup?", "我的杯子在哪里？", function () { callOut(1, "Where is my cup?", "a4"); }],
        ["aq1", "Help them, boss! Put the three things back!", "老板，帮帮他们！把三样东西还回去！", function () { mess(AWAY); }, { act9: "home", th: ["t0", "t1", "t2"], own: [0, 2, 1], ow: ["o0", "o1", "o2", "o3"], at: OX, tg: HOME, nw: [XL13.wMia, XL13.wfrog, XL13.wdog, XL13.wcat], onOk: function () { [["hat", 0, 0], ["bone", 1, 2], ["cup", 2, 1]].forEach(function (p) { atW("aq1ok", p[0], function () { sparkle(HOME[p[1]][0], HOME[p[1]][1] - 10, true); SFX.pop(); }); }); H9("aq1ok", 800); }, ok: ["aq1ok", "Great! The hat belongs to Mia. The bone belongs to the dog. The cup belongs to the frog.", "太棒了！帽子是 Mia 的，骨头是小狗的，杯子是青蛙的。"] }],
        ["a5", "A <b>possessive</b> says who a thing belongs to. Look! The dog's bone!", "possessive 就是所有格，它告诉我们一样东西是谁的。看！小狗的骨头！", function () { stage14(bone, { st: "home", at: 0 }); vis("tgw", false); atW("a5", "look", function () { vis("tgw", true); SFX.pop(); sparkle(280, 46, true); hopAll("ow", 1); }); H9("a5", 900); }],
        ["a6", "This is Whoosh, the little wind. Whoosh lost something, too. What is it?", "这是小风 Whoosh。Whoosh 也丢了一样东西。会是什么呢？", function () { show(svg(park14({ g: 214 }) + whoosh14("wh", 260, 170, 1.7, "") + prof(500, 318, 0.95) + '<g id="act"></g><g id="ui"></g><g id="fx"></g>')); SFX.whoosh(); atW("a6", "lost", function () { rm("wh"); act(whoosh14("wh", 260, 170, 1.7, "sad")); }); atW("a6", "what", function () { setG("ui", '<g class="pop">' + tt9("?", 410, 120, 90, "#E5533D", 800) + "</g>"); SFX.pop(); }); H9("a6", 900); }]
      ]
    },
    { // 1 one owner
      start: function () {},
      steps: [
        ["b0", "Look! A little helper is here. This is Hook!", "看！来了一个小帮手。这是小钩子 Hook！", function () { show(svg(room14({ g: 236, sign: 1 }) + pl14("hd", 270, -80, '<g transform="scale(3.2)"><g id="hk">' + hook14(1) + "</g></g>") + prof(500, 318, 0.95) + '<g id="act"></g><g id="ui"></g><g id="fx"></g>')); later(function () { moveTo("hd", 270, 190, 0, 600); SFX.whoosh(); }, 300); later(function () { SFX.boing(); hop("hd", true); }, 950); H9("b0", 600); }],
        ["b1", "Hi! My name is Hook! I am an apostrophe!", "你好！我的名字叫 Hook！我是一个撇号！", function () { show(svg(room14({ g: 236, sign: 1 }) + pl14("hd", 270, 190, '<g class="tlk13"><g transform="scale(3.2)"><g id="hk">' + hook14(1, "o") + "</g></g></g>") + prof(500, 318, 0.95) + '<g id="act"></g><g id="ui"></g><g id="fx"></g>')); H9("b1", 500); }],
        ["b2", "The <b>apostrophe</b> in dog's shows who a thing belongs to.", "apostrophe 就是撇号。dog's 里的撇号告诉我们，东西是谁的。", function () { show(svg(room14({ g: 236 }) + '<g transform="translate(116 160) scale(2.5)"><g id="hk">' + hook14(1) + "</g></g>" + '<g id="ui"></g><g id="act"></g>' + prof(510, 318, 0.9) + '<g id="fx"></g>')); atW("b2", "apostrophe", function () { setG("ui", '<g class="pop">' + tag14("ap", 364, 110, 280, 72, tt9("apostrophe", 10, 12, 36, "#1E2A4A", 800)) + "</g>"); SFX.pop(); }); atW("b2", "dog's", function () { act('<g class="pop"><rect x="276" y="164" width="170" height="70" rx="16" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>' + tt9("dog’s", 361, 214, 44, "#1E2A4A", 800) + "</g>"); SFX.pop(); }); H9("b2", 1000); }],
        HK("bq1", "Oh no! Whoosh has the bone again. Put the apostrophe on the tag!", "哎呀！Whoosh 又拿走了骨头。把撇号放到标签上！", bone, 0, "Click! The bone is back. This is the dog's bone.", "咔嗒！骨头回来了。这是小狗的骨头。", [null], { hint: "Drag the apostrophe to the circle, or tap the circle <small>把撇号拖到圆圈里，也可以直接点</small>" }),
        ["b3", "One dog. Dog is a singular noun. So we add an apostrophe and s.", "一只小狗。dog 是单数名词，所以加撇号和 s。", function () { stage14(bone, { st: "home", at: 0 }); atW("b3", "one", function () { $("ow0b").classList.add("hopr"); SFX.pop(); }); H9("b3", 1100); }],
        HK("bq2", "The kite belongs to Kim. Where does the apostrophe go?", "风筝是 Kim 的。撇号该放在哪里？", kite, 0, "Click! This is Kim's kite.", "咔嗒！这是 Kim 的风筝。", [null, ["Oh no! The apostrophe is on the kite. But the kite is not the owner. Try again!", "哎呀！撇号放到风筝上了。可是风筝不是主人。再试一次！"]]),
        HK("bq3", "The cup belongs to the frog. Where does the apostrophe go?", "杯子是青蛙的。撇号该放在哪里？", cup, 0, "Click! This is the frog's cup.", "咔嗒！这是青蛙的杯子。", [null, ["Oh no! The apostrophe is on the cup. But the cup is not the owner. Try again!", "哎呀！撇号放到杯子上了。可是杯子不是主人。再试一次！"]]),
        PK("bq4", "The hat belongs to Mia. Which tag is right?", "帽子是 Mia 的。哪个标签写对了？", hat, ["the hat’s Mia", "Mias hat", "Mia’s hat"], 2, "Yes! This is Mia's hat.", "对！这是 Mia 的帽子。", [["This says that Mia belongs to the hat! That is funny. Try again!", "这样写，Mia 就变成帽子的了！真好笑。再试一次！"], ["Look at the owner. The apostrophe is not here. Try again!", "看看主人的名字，少了撇号。再试一次！"], null]),
        CLUE("b5", "Look! Whoosh dropped a clue. It is a string!", "看！Whoosh 掉了一条线索。是一根绳子！", 0)
      ]
    },
    { // 2 many owners, the word ends in s
      start: function () {},
      steps: [
        ["c0", "This dog has three bowls! These are the dog's bowls.", "这只小狗有三个碗！这些是这只小狗的碗。", function () { stage14(bowls, { st: 0, at: 0 }); atW("c0", "three", function () { SFX.pop(); }); H9("c0", 800); }],
        ["cq1", "Now move the apostrophe after the s, and watch!", "现在把撇号移到 s 的后面，看看会怎样！", function () { stage14(bowls, { st: 0, at: 0 }); }, { act9: "hook", d: bowls, from: 0, need: 1, hint: "Drag the apostrophe, or tap the circle <small>拖动撇号，也可以直接点圆圈</small>", good: function () { setG("act", bowls.pic(1)); SFX.cheer(); hopAll("ow", 3); return 700; }, onOk: function () { H9("cq1ok", 900); }, ok: ["cq1ok", "Wow! Now there are three dogs! These are the dogs' bowls.", "哇！现在有三只小狗了！这些是小狗们的碗。"], nos: [] }],
        ["cq2", "Move the apostrophe back, and watch!", "把撇号移回来，看看会怎样！", function () { stage14(bowls, { st: 1, at: 1 }); }, { act9: "hook", d: bowls, from: 1, need: 0, hint: "Drag the apostrophe, or tap the circle <small>拖动撇号，也可以直接点圆圈</small>", good: function () { setG("act", bowls.pic(0)); SFX.boing(); return 700; }, onOk: function () { H9("cq2ok", 900); }, ok: ["cq2ok", "One dog again! These are the dog's bowls.", "又只有一只小狗了！这些是这只小狗的碗。"], nos: [] }],
        ["c1", "Dogs is a plural noun. It already ends in s. So we only add an apostrophe, after the s.", "dogs 是复数名词，结尾已经有 s 了，所以只在 s 后面加撇号。", function () { stage14(bowls, { st: 1, at: 1 }); $("tgw").querySelector(".hkp14").style.visibility = "hidden"; atW("c1", "ends", function () { setG("ui", arrUp((PH.G[0][0] + PH.G[1][0]) / 2 - 2, 104)); SFX.pop(); }); atW("c1", "apostrophe", function () { setG("ui", ""); $("tgw").querySelector(".hkp14").style.visibility = ""; SFX.click(); }); H9("c1", 1000); }],
        HK("cq3", "The nest belongs to three birds. Where does the apostrophe go?", "鸟窝是三只小鸟的。撇号该放在哪里？", birds, 1, "Yes! Three birds. This is the birds' nest.", "对！三只小鸟。这是小鸟们的窝。", [["Oh no! Now the tag says one bird. But there are three birds. Try again!", "哎呀！现在标签上说只有一只小鸟。可是有三只小鸟。再试一次！"], null]),
        HK("cq4", "The bed belongs to one cat. Where does the apostrophe go?", "床是一只小猫的。撇号该放在哪里？", catb, 0, "Yes! One cat. This is the cat's bed.", "对！一只小猫。这是这只小猫的床。", [null, ["Oh no! Now the tag says many cats. But there is only one cat. Try again!", "哎呀！现在标签上说有好多只小猫。可是只有一只小猫。再试一次！"]]),
        HK("cq5", "The boat belongs to two frogs. Where does the apostrophe go?", "小船是两只青蛙的。撇号该放在哪里？", frogs, 1, "Yes! Two frogs. This is the frogs' boat.", "对！两只青蛙。这是青蛙们的船。", [["Oh no! Now the tag says one frog. But there are two frogs. Try again!", "哎呀！现在标签上说只有一只青蛙。可是有两只青蛙。再试一次！"], null]),
        RULE("c2", "A plural noun that ends in s: add only an apostrophe!", "以 s 结尾的复数名词：只加撇号！", "dog^s^", 1, "plural noun ends in s: add ’", "复数名词以 s 结尾，只加撇号", "dog", 96)
      ]
    },
    { // 3 a clue and a rest
      start: function () {},
      steps: [
        CLUE("d0", "Look, boss! One more clue. It is a colorful tail!", "老板，看！又有一条线索。是一条彩色的尾巴！", 1),
        REST("dr", "The wind is soft now. You can rest now, or go on!", "现在风很轻。你可以休息一下，也可以继续！", "Great! Let's go on, boss!", "太好了！老板，我们继续吧！")
      ]
    },
    { // 4 special plurals
      start: function () {},
      steps: [
        ["e0", "One child. Three children! The word changes.", "一个小孩是 child，三个小孩是 children！这个词变了。", function () { stage14({ pic: function () { return owners("child", 1, 270, 1.4); } }, { noT: 1 }); phrase14("one child", -1); atW("e0", "three", function () { act('<g class="pop">' + owners("child", 3, 270, 1.4, 88) + "</g>"); phrase14("three children", -1); SFX.pop(); }); H9("e0", 1000); }],
        HK("eq1", "The toys belong to three children. Where does the apostrophe go?", "玩具是三个小孩的。撇号该放在哪里？", kids, 0, "Click! These are the children's toys.", "咔嗒！这些是孩子们的玩具。", [null, ["Oops! Childrens is not a word. The word is children. Try again!", "哎呀！没有 childrens 这个词，正确的词是 children。再试一次！"]]),
        ["e1", "Children is a plural noun, but it does not end in s. So we add an apostrophe and s.", "children 是复数名词，可是结尾没有 s，所以加撇号和 s。", function () { stage14(kids, { at: 0, st: 0 }); var a = $("tgw"); a.querySelector(".hkp14").style.visibility = a.querySelector(".ess14").style.visibility = "hidden"; atW("e1", "apostrophe", function () { a.querySelector(".hkp14").style.visibility = a.querySelector(".ess14").style.visibility = ""; SFX.click(); }); H9("e1", 1100); }],
        ["e2", "One mouse. Three mice! No s at the end.", "一只老鼠是 mouse，三只老鼠是 mice！结尾没有 s。", function () { stage14({ pic: function () { return owners("mouse", 1, 270, 1.5); } }, { noT: 1 }); phrase14("one mouse", -1); atW("e2", "three", function () { act('<g class="pop">' + owners("mouse", 3, 270, 1.5, 80) + "</g>"); phrase14("three mice", -1); SFX.pop(); }); H9("e2", 1000); }],
        HK("eq2", "The cheese belongs to three mice. Where does the apostrophe go?", "奶酪是三只老鼠的。撇号该放在哪里？", mice, 0, "Click! This is the mice's cheese.", "咔嗒！这是老鼠们的奶酪。", [null, ["Oops! Mices is not a word. The word is mice. Try again!", "哎呀！没有 mices 这个词，正确的词是 mice。再试一次！"]]),
        PK("eq3", "One goose, two geese! The pond belongs to two geese. Which tag is right?", "一只鹅是 goose，两只鹅是 geese！池塘是两只鹅的。哪个标签写对了？", geese, ["the geese’s pond", "the geeses’ pond", "the goose’s pond"], 0, "Yes! This is the geese's pond.", "对！这是两只鹅的池塘。", [null, ["Geeses is not a word. The word is geese. Try again!", "没有 geeses 这个词，正确的词是 geese。再试一次！"], ["This tag says one goose. But there are two geese. Try again!", "这个标签说只有一只鹅。可是有两只鹅。再试一次！"]]),
        RULE("e3", "A plural noun that does not end in s: add an apostrophe and s!", "不以 s 结尾的复数名词：加撇号和 s！", "children^s", 0, "plural noun, no s: add ’s", "复数名词不以 s 结尾，加撇号和 s", "child", 86)
      ]
    },
    { // 5 the false case
      start: function () {},
      steps: [
        ["f0", "Look! There are just two cats.", "看！这里只是有两只小猫。", function () { stage14(cats2, { at: -1 }); atW("f0", "two", function () { hopAll("ow", 2); SFX.pop(); }); H9("f0", 600); }],
        ["f1", "Nothing belongs to them. So, no apostrophe!", "没有东西是它们的，所以不用撇号！", function () { stage14(cats2, { at: -1 }); atW("f1", "no", function () { setG("ui", hbed14(460, 280) + '<g class="pop"><g transform="translate(458 258) rotate(-70)">' + hook14(0.85, "z") + "</g></g>"); SFX.snore(); }); H9("f1", 1000); }],
        HK("fq1", "Look at the tail. Does this tag need an apostrophe?", "看看尾巴。这个标签需要撇号吗？", tail, 0, "Yes! The tail belongs to the cat. This is the cat's tail.", "对！尾巴是小猫的。这是小猫的尾巴。", [null, ["We need an apostrophe! The tail belongs to the cat. Try again!", "这里要用撇号！尾巴是小猫的。再试一次！"]], { bed: 1, hint: "Put the apostrophe on the tag, or in bed <small>把撇号放到标签上，或者送它去睡觉</small>" }),
        HK("fq2", "Look at the dogs. Does this tag need an apostrophe?", "看看小狗。这个标签需要撇号吗？", dogs3, 1, "Yes! There are just three dogs. No apostrophe! Good night!", "对！这里只是有三只小狗，不用撇号！晚安！", [["No apostrophe here! There are just three dogs. Try again!", "这里不用撇号！这里只是有三只小狗。再试一次！"], null], { bed: 1, bad: fall, hint: "On the tag, or in bed? <small>放到标签上，还是去睡觉？</small>" }),
        HK("fq3", "Look at the umbrella. Does this tag need an apostrophe?", "看看雨伞。这个标签需要撇号吗？", duck, 0, "Yes! The umbrella belongs to the duck. This is the duck's umbrella.", "对！雨伞是鸭子的。这是鸭子的雨伞。", [null, ["We need an apostrophe! The umbrella belongs to the duck. Try again!", "这里要用撇号！雨伞是鸭子的。再试一次！"]], { bed: 1, hint: "On the tag, or in bed? <small>放到标签上，还是去睡觉？</small>" }),
        HK("fq4", "Look at the birds. Does this tag need an apostrophe?", "看看小鸟。这个标签需要撇号吗？", birds2, 1, "Yes! There are just two birds. No apostrophe!", "对！这里只是有两只小鸟，不用撇号！", [["No apostrophe here! There are just two birds. Try again!", "这里不用撇号！这里只是有两只小鸟。再试一次！"], null], { bed: 1, bad: fall, hint: "On the tag, or in bed? <small>放到标签上，还是去睡觉？</small>" }),
        CLUE("f2", "Look! The last clue! It is a corner.", "看！最后一条线索！是一个角。", 2)
      ]
    },
    { // 6 two detective steps, three cases
      start: function () {},
      steps: [
        ["g0", "You are a detective now, boss! Step one: find the owner.", "老板，你现在是侦探了！第一步：找到主人。", function () { show(svg(room14({ g: 236 }) + '<g id="act"></g>' + prof(516, 318, 1) + '<g id="ui"></g><g id="fx"></g>')); atW("g0", "step", function () { act(steps14(1)); SFX.pop(); }); H9("g0", 700); }],
        ["g1", "Step two: is it one, or many? Does the word end in s?", "第二步：是一个，还是很多？词的结尾有 s 吗？", function () { show(svg(room14({ g: 236 }) + '<g id="act"></g>' + prof(516, 318, 1) + '<g id="ui"></g><g id="fx"></g>')); act(steps14(2)); SFX.pop(); H9("g1", 1000); }],
        WHO("gq1", "Case one! Two ducks swim in this pond every day. Who are the owners?", "第一个案子！两只鸭子每天在这个池塘里游泳。谁是主人？", [{ w: "duck", n: 2, s: 1.3, b: '<g transform="translate(0 6)">' + thing14("pond", 2) + "</g>" }, { w: "cat", n: 1 }], "Case 1: a pond", 0, "Yes! The two ducks!", "对！是两只鸭子！", "The cat does not swim here. Try again!", "小猫不在这里游泳。再试一次！", 1),
        HK("gq2", "Now add the apostrophe!", "现在加上撇号！", ducks, 1, "Case closed! This is the ducks' pond.", "破案了！这是鸭子们的池塘。", [["Now the tag says one duck. But there are two ducks. Try again!", "现在标签上说只有一只鸭子。可是有两只鸭子。再试一次！"], null]),
        WHO("gq3", "Case two! Ben plays this drum every day. Who is the owner?", "第二个案子！Ben 每天敲这个鼓。谁是主人？", [{ w: "frog", n: 1 }, { w: "Ben", n: 1, s: 1.5, f: '<g transform="translate(-74 0)">' + thing14("drum", 1.4) + "</g>" }], "Case 2: a drum", 1, "Yes! Ben!", "对！是 Ben！", "The frog does not play this drum. Try again!", "青蛙不敲这个鼓。再试一次！"),
        HK("gq4", "Now add the apostrophe!", "现在加上撇号！", ben, 0, "Case closed! This is Ben's drum.", "破案了！这是 Ben 的鼓。", [null, ["The name is Ben. There is only one Ben! Try again!", "名字是 Ben，只有一个 Ben！再试一次！"]]),
        WHO("gq5", "Case three! Three mice live in this house. Who are the owners?", "第三个案子！三只老鼠住在这个房子里。谁是主人？", [{ w: "mouse", n: 3, s: 1.1, b: '<g transform="translate(0 -56)">' + thing14("house", 1.8) + "</g>" }, { w: "dog", n: 1 }], "Case 3: a house", 0, "Yes! The three mice!", "对！是三只老鼠！", "The dog does not live here. Try again!", "小狗不住在这里。再试一次！", 1),
        HK("gq6", "Now add the apostrophe!", "现在加上撇号！", mhouse, 0, "Case closed! This is the mice's house.", "破案了！这是老鼠们的房子。", [null, ["Look at the word mice. It does not end in s. Try again!", "看看 mice 这个词，它的结尾没有 s。再试一次！"]]),
        ["g2", "Three cases closed! You are a great detective!", "三个案子都破了！你真是个了不起的侦探！", function () { show(svg(room14({ g: 236, sign: 1 }) + '<g transform="translate(110 306)"><g class="hopr">' + fig14("x1", "duck", 1.5) + '</g></g><g transform="translate(230 306)"><g class="hopr">' + fig14("x2", "Ben", 1.6) + '</g></g><g transform="translate(350 306)"><g class="hopr">' + fig14("x3", "mouse", 1.5) + "</g></g>" + prof(490, 318, 0.95) + '<g id="act"></g><g id="ui"></g><g id="fx"></g>')); SFX.cheer(); confetti7(); H9("g2", 1300); }]
      ]
    },
    { // 7 the owner map and the case wall
      start: function () {},
      steps: [
        ["z1", "Here is <b>Bolt's owner map</b>!", "这是 Bolt 的主人地图！", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap" id="poster"></div>'); mapT(); }],
        ["z2", "A possessive says who a thing belongs to.", "所有格告诉我们一样东西是谁的。", litT("po")],
        ["z3", "A singular noun: add an apostrophe and s. The dog's bone.", "单数名词：加撇号和 s。小狗的骨头。", litT("on")],
        ["z4", "A plural noun that ends in s: add only an apostrophe. The dogs' bowls.", "以 s 结尾的复数名词：只加撇号。小狗们的碗。", litT("ma")],
        ["z5", "A plural noun that does not end in s: add an apostrophe and s. The children's toys.", "不以 s 结尾的复数名词：加撇号和 s。孩子们的玩具。", litT("sp")],
        ["z6", "Nothing belongs to them: no apostrophe! Two cats.", "没有东西是它们的：不用撇号！两只小猫。", litT("nn")],
        ["z7", "Now look at the clues. A string, a tail, and a corner. What did Whoosh lose?", "现在看看线索。一根绳子，一条尾巴，一个角。Whoosh 丢了什么？", function () { wall14(); atW("z7", "string", function () { clueOn(0); }); atW("z7", "tail", function () { clueOn(1); }); atW("z7", "corner", function () { clueOn(2); }); atW("z7", "what", function () { setG("ui", '<g class="pop"><g transform="translate(432 128) scale(0.95)">' + kite14(1, true) + "</g>" + tt9("?", 432, 146, 54, "#FFD84D", 800) + "</g>"); SFX.whoosh(); }); H9("z7", 1500); }],
        ["z8", "Let's play and find out, boss!", "老板，我们去玩游戏，找出答案吧！", function () { if (!$("wall")) wall14(3); SFX.chime(); saveAt(0); }]
      ]
    }
  ];
  function wall14(n) { document.body.classList.remove("posterMode"); show(svg('<rect width="600" height="330" fill="#7A4A1E"/><rect id="wall" x="14" y="14" width="572" height="302" rx="14" fill="#D9A766" stroke="#5B3A1E" stroke-width="6"/><rect x="318" y="34" width="228" height="216" rx="12" fill="#FFF6E0" stroke="#5B3A1E" stroke-width="4"/>' + '<path d="M88 92 L200 92 L144 196 L88 92 M200 92 L318 110" stroke="#E5533D" stroke-width="4" fill="none"/>' + '<g id="act">' + [0, 1, 2].map(function (i) { return '<g id="c' + i + '" transform="translate(' + [[88, 92], [212, 92], [144, 200]][i].join(" ") + ')"><circle r="46" fill="#fff" stroke="#6C4BD8" stroke-width="5"/>' + tt9("?", 0, 14, 40, "#6C4BD8", 800) + "</g>"; }).join("") + "</g>" + whoosh14("wh", 262, 262, 0.62, "sad") + '<g id="ui"></g>' + prof(548, 320, 0.6) + '<g id="fx"></g>')); if (n) [0, 1, 2].forEach(clueOn); }
  function clueOn(i) { setG("c" + i, '<g class="pop">' + clue14(i, 1.55) + "</g>"); SFX.pop(); }
  function litT(k) { return function () { $("pr_" + k).classList.add("lit"); SFX.pop(); }; }
  function mapT() {
    function g(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + h + "</g>"; }
    function row(k, col, bg, name, zh, svgIn, mean, clue, ex) { return '<div class="prow" id="pr_' + k + '" style="border-color:' + col + ";background:" + bg + '"><div class="pn" style="color:' + col + '">' + name + '<small style="color:#4A5878">' + zh + '</small></div><svg class="ptr" viewBox="-52 -46 104 68">' + svgIn + '</svg><div class="pt"><span><b style="color:' + col + '">' + mean + "</b>" + (clue ? " · " + clue : "") + '</span><span class="tk">' + ex + "</span></div></div>"; }
    $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-52 -186 112 190">' + prof(0, 0, 1) + "</svg>Bolt's OWNER MAP</div>" +
      row("po", "#C2540A", "#FFF1E0", "Possessive", "所有格", g(-22, 20, 0.55, fig14("m1", "Mia", 1)) + g(22, 12, 0.8, thing14("hat")), "who a thing belongs to", "owner + thing", "Mia<b>’s</b> hat") +
      row("on", "#1F5FC4", "#DCE9FF", "Singular noun", "单数名词", g(-20, 20, 0.62, fig14("m2", "dog", 1)) + g(26, 18, 0.7, thing14("bone")), "one owner", "add ’s", "the dog<b>’s</b> bone") +
      row("ma", "#1F8F55", "#DFF5E7", "Plural noun with s", "以 s 结尾的复数名词", g(0, 8, 0.36, gang14("m3", "dog", 3, 1, 92)) + g(-33, 21, 0.45, bowl14(1)) + g(0, 21, 0.45, bowl14(1, "#F2558A")) + g(33, 21, 0.45, bowl14(1, "#2FB36B")), "many owners, ends in s", "add only ’", "the dogs<b>’</b> bowls") +
      row("sp", "#6C4BD8", "#EFE8FF", "Plural noun, no s", "不以 s 结尾的复数名词", g(-16, 20, 0.44, gang14("m4", "child", 3, 1)) + g(36, 20, 0.4, thing14("toys")), "many owners, no s at the end", "add ’s", "the children<b>’s</b> toys") +
      row("nn", "#C23A6B", "#FFE0EA", "Just a plural", "只是复数", g(0, 20, 0.6, gang14("m5", "cat", 2, 1)), "nothing belongs to them", "no apostrophe", "two cats"); SFX.ding();
  }
