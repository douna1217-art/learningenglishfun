  /* ===================== The Letter That Stays Tall: the word I (Kindergarten, L.K.2.a) ===================== */
  // the grown-up voice (t) teaches everything
  var SPK9 = { a3: "s", d2: "m", d3: "g", d4: "s" }, XL13 = {
    b2a: ["b2a", "Now you speak! You say I: I clap! Say it with me!", "现在你来说！跟我一起说！"], b2b: ["b2b", "Now you speak! You say I: I jump! Say it with me!", "现在你来说！跟我一起说！"]
  };
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  function TAP48(key, en, zh, hint, ini, z, ok, okzh, onOk, good) { return [key, en, zh, function () { ini(); setG("its", itm("k0", z)); }, { act9: "car", tp: true, items: ["k0"], ans: 0, hint: hint, good: function () { SFX.pop(); return good ? good() : 100; }, ok: [key + "ok", ok, okzh], nos: [null], onOk: function () { TK33++; setG("its", ""); onOk(key + "ok"); } }]; }
  function PLC48(key, q) { return [key, q.en, q.zh, function () { q.ini(); setG("its", q.z.map(function (z, i) { return itm("k" + i, z); }).join("")); }, { act9: "car", tp: true, items: q.z.map(function (z, i) { return "k" + i; }), ans: q.ans, hint: q.hint, bad: function (i) { SFX.boing(); if (q.bad) q.bad(i); return 100; }, good: function () { SFX.pop(); return 100; }, back: q.back, ok: [key + "ok", q.ok, q.okzh], nos: q.nos, onOk: function () { TK33++; setG("its", ""); q.done(key + "ok"); } }]; }
  function CHS54(key, q) { return PIC29(key, q.n, q.ans, q.card, q.ini, q.en, q.zh, q.ok, q.okzh, q.nos, { free: q.free, hint: q.hint, bad: function (i) { SFX.boing(); return shkc23("p" + i); }, back: q.back, good: function (i) { SFX.pop(); PK104 = i; return q.free ? 600 : 200; }, onOk: function () { TK33++; q.done(key + "ok"); } }); }
  function lit33(n, key) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.whoosh(); H9(key, 900); }; }
  function say68(k, w, f, nth) { at33(k, w, f, nth || 1, -150); }
  function mov98(ms, f, end) { tw33(ms, function (u) { setG("wld", f(u)); }, end); }
  var HT104 = "Tap a picture <small>点一幅图</small>", HF104 = "You choose! Tap one <small>随你选，点一个</small>";
  // a line that depends on what the child has chosen: g() = its letter
  function VAR107(a, g, f) { var s = XL13[a + "a"].concat([function () { f(a + g()); }]); s.pick = function () { return XL13[a + g()].concat([s[3]]); }; return s; }
  var HW113 = "Tap a word <small>点一个词</small>";
  function psh113(k) { SFX.boi111(); mov98(700, function (u) { return spr113(1 - 0.6 * Math.sin(Math.PI * Math.min(1, u * 1.1)), k); }); }
  var S = [
    { // 0 one more card
      start: function () {},
      steps: [
        ["a0", "Good morning! One more card lies under the tree. But this is not the bird's writing!", "早上好！树下又有一张卡片。可是，这不是小鸟写的字！", function () { sc33({ w: tre111({ h: gAt(150, 296, 0.42, crd111({})) + fr113("duck", 320, 0.8) }) }); say68("a0", "But", function () { SFX.pop(); setG("wld", mor113({})); }); H9("a0", 1500); }],
        ["a1", "It says: The cat and I wait on the hill. But there is no name! Who wrote it?", "卡片上没有名字！是谁写的呢？", function () { sc33({ w: mor113({}) }); say68("a1", "Who", function () { add22(qst72(300, 40)); }); H9("a1", 1600); }],
        ["a2", "The friends call up to the hill: Who wrote the card?", "朋友们朝山上喊：是谁写的卡片？", function () { sc33({ w: cal113(0) }); say68("a2", "Who", function () { SFX.pop(); setG("wld", cal113(1)); }); H9("a2", 800); }],
        ["a3", "I did!", "是我写的！", function () { SFX.bar111(); sc33({ w: cal113(2) }); H9("a3", 1500); }],
        TAP48("aq0", "Look at this letter! Monkey says: You are not at the start. You must be small! Push the letter down! Tap it!", "看这个字母！小猴说：你不在开头，你要变小！把这个字母按下去！点一点！", "Tap the letter <small>点一点这个字母</small>", function () { sc33({ w: spr113(1) }); }, zon48(430, 90, 170, 190), "Boing! It jumps up again!", "它又弹起来了！", function (k) { psh113(); H9(k, 900); }),
        TAP48("aq1", "Now Monkey stands on it. Push again! Tap it!", "现在小猴站在上面。再按一次！点一点！", "Tap the letter <small>点一点这个字母</small>", function () { sc33({ w: spr113(0.7, 0) }); }, zon48(430, 90, 170, 190, 1), "Boing! Up goes Monkey! Why will this letter not become small?", "小猴飞上去了！为什么这个字母不肯变小呢？", function (k) { SFX.boi111(); mov98(1100, function (u) { return spr113(1, 0, u); }, function () { setG("wld", mor113({ h: gAt(380, 136, 0.72, act72("wave", "monkey", { still: 1 })) })); }); say68(k, "Why", function () { add22(qst72(300, 40)); }); H9(k, 1500); })
      ]
    },
    { // 1 the little stage
      start: function () {},
      steps: [
        ["b0", "Come to the stage! Duck speaks: I swim. Duck says I.", "快来小舞台！小鸭在说话", function () { sc33({ w: spk113("duck") }); say68("b0", "I", function () { SFX.pop(); setG("wld", spk113("duck", [["I"], ["swim."]])); }); H9("b0", 1400); }],
        ["b1", "Frog speaks: I jump. Frog says I, too.", "青蛙在说话", function () { sc33({ w: spk113("frog") }); say68("b1", "I", function () { SFX.fro105(); setG("wld", spk113("frog", [["I"], ["jump."]])); }); H9("b1", 1400); }],
        CHS54("bq0", { n: 4, ans: 0, free: true, card: kid113, ini: function () { sc33({ w: stg113("") }); }, en: "Now it is your turn! Which child are you? Choose!", zh: "轮到你了！你想当哪个小朋友？选一个！", ok: "Hello! Come to the microphone!", okzh: "你好！快到话筒前面来！", nos: [null, null, null, null], hint: HF104, done: function (k) { ME113 = PK104; keep113(); setG("its", ""); sc33({ w: stg113(gAt(230, 300, 1.45, me111(ME113, "wave", {})) + gAt(356, 306, 1.1, mic111())) }); H9(k, 700); } }),
        CHS54("bq1", { n: 2, ans: 0, free: true, card: act113, ini: function () { sc33({ w: stg113("") }); }, en: "What can you do? Choose: clap, or jump!", zh: "你会做什么？选一个！", ok: "Good! Now speak!", okzh: "好！现在来说一说！", nos: [null, null], hint: HF104, done: function (k) { ACT113 = PK104; setG("its", ""); sc33({ w: stg113(gAt(230, 300, 1.45, me111(ME113, "stand", {})) + gAt(356, 306, 1.1, mic111())) }); H9(k, 100); } }),
        VAR107("b2", function () { return ACT113 ? "b" : "a"; }, function (k) { sc33({ w: spk113("me") }); say68(k, "I", function () { if (ACT113) SFX.boing(); else SFX.clp111(); setG("wld", spk113("me", [["I"], [ACT113 ? "jump!" : "clap!"]])); }); H9(k, 11000); }),
        ["b3", "Everybody who speaks says I! The word I tells who speaks.", "语法规则：谁说话，谁就用这个词", function () { sc33({ w: who113(0) }); say68("b3", "tells", function () { SFX.cap108(); setG("wld", who113(1)); }); H9("b3", 2200); }],
        CHS54("bq2", { n: 2, ans: 1, card: wcq113, ini: function () { sc33({ w: R30(0, 0, 600, 330, 0, "#8ED06A") + lin111([["The"], ["cat"], ["and"], ["I"], ["..."]], 300, 52, 50) }); }, en: "Look at the card again: The cat and I. Who wrote it: the cat, or somebody else?", zh: "再看看卡片。是谁写的：是猫，还是别人？", ok: "Yes! The writer says I, and the cat is a friend!", okzh: "对了！写卡片的人用 I，猫是它的朋友！", nos: [["bq2no0", "The cat says I when it speaks. But here somebody says: the cat. Look again!", "猫自己说话会用 I。可是这里说的是“猫”。再看一看！"], null], hint: HT104, done: function (k) { setG("its", ""); sc33({ w: mor113({}) }); H9(k, 900); } }),
        ["b4", "But why is the word I so tall? Come to Monkey's film!", "可是这个词为什么这么高？来看小猴拍的电影！", function () { sc33({ w: prj113(0) }); say68("b4", "tall", function () { add22('<g class="pop">' + gI111(452, 184, 160) + "</g>"); }); H9("b4", 1200); }]
      ]
    },
    { // 2 Monkey's film
      start: function () {},
      steps: [
        TAP48("cq0", "The film is about long ago. Turn the handle! Tap it!", "电影讲的是很久以前。转动把手！点一点！", "Tap the handle <small>点一点把手</small>", function () { sc33({ w: prj113(0) }); }, zon48(104, 130, 170, 130, 1), "The film starts!", "电影开始了！", function (k) { SFX.crk111(); sc33({ w: prj113(1) }); H9(k, 700); }),
        ["c1", "Long ago, people wrote this word with a small i. A king gets a card: The cat and i run. Oh no! He thinks the small i is an ant!", "很久以前，人们用小写字母写这个词。国王收到一张卡片。哎呀！他以为小小的 i 是一只蚂蚁！", function () { sc33({ w: kng113({}) }); say68("c1", "Oh", function () { SFX.boing(); setG("wld", kng113({ ant: 1 })); }); H9("c1", 1500); }],
        TAP48("cq1", "He wants to blow it away! Help! Pull the letter up! Tap the small i!", "他想把它吹走！快帮忙！把字母拉高！点一点小小的 i！", "Tap the small i <small>点一点小小的 i</small>", function () { sc33({ w: kng113({ blow: 1 }) }); SFX.wnd111(); }, zon48(446, 96, 100, 100), "Now it is tall! The cat and I run. The king can see it!", "现在它变高了！国王看见了！", function (k) { SFX.ri111(); mov98(900, function (u) { return kng113({ k: 0.55 + 0.449 * u }); }, function () { setG("wld", kng113({ k: 1 })); }); say68(k, "king", function () { SFX.ding(); setG("wld", kng113({ k: 1, gold: 1 })); }); H9(k, 1700); }),
        ["c2", "Many people think: That is why we write it tall today.", "很多人认为，所以我们今天把它写得高高的", function () { sc33({ w: R30(0, 0, 600, 330, 0, "#FFF1DC") + gi111(170, 250, 210, { c: "#8FA0B8" }) + '<path d="M250 170 H340 m-20 -20 l22 20 -22 20" fill="none"' + s19(K19, 9) + "/>" }); say68("c2", "tall", function () { SFX.ri111(); add22('<g class="pop">' + gI111(440, 250, 240) + "</g>"); }); H9("c2", 1300); }],
        ["c3", "This is the rule: The word I is always a capital letter!", "语法规则：I 这个词，永远要大写", function () { sc33({ w: rul113(0) }); say68("c3", "always", function () { SFX.cap108(); setG("wld", rul113(1)); }); H9("c3", 2300); }],
        ["c4", "The frog and I run. The word frog is not the first word: small letter. The word I is not the first word either. But this word is special: always a capital letter!", "frog 不是第一个词，用小写字母。I 也不是第一个词，可是它很特别，永远要大写！", function () { sc33({ w: cmp113(0) }); say68("c4", "small", function () { SFX.sml108(); setG("wld", cmp113(1)); }); say68("c4", "special", function () { SFX.cap108(); setG("wld", cmp113(2)); }); H9("c4", 2200); }],
        PLC48("cq2", { en: "Now i jump. One more word needs a capital letter. Which one? Tap it!", zh: "还有一个词要用大写字母。是哪一个？点一点！", ini: function () { sc33({ w: now113(0) }); }, z: [zon48(110, 18, 190, 110, 1), zon48(300, 18, 180, 110, 1), zon48(484, 18, 184, 110, 1)], ans: 1, hint: HW113, ok: "Yes! The word I is always a capital letter! Now I jump.", okzh: "对了！这个词永远要大写！", nos: [["cq2no0", "The word now is the first word. It has its capital letter. Which word is special?", "它是第一个词，已经大写了。哪个词很特别？"], null, ["cq2no2", "The word jump is not the first word. It needs a small j. Which word is special?", "它不是第一个词，用小写字母。哪个词很特别？"]], done: function (k) { SFX.ri111(); sc33({ w: now113(1) }); H9(k, 1700); } })
      ]
    },
    { // 3 up the hill
      start: function () {},
      steps: [
        ["d0", "But who wrote the card? Up the hill we go! How the wind blows!", "可是，卡片是谁写的？我们上山去！风好大呀！", function () { sc33({ w: wlk113(0) }); SFX.wnd111(); mov98(4600, wlk113); say68("d0", "wind", SFX.wnd111); H9("d0", 1500); }],
        ["d1", "Here is a curtain, and behind it are three friends! Listen: this is the voice from the hill!", "这里有一块幕布，后面有三个朋友！听，这就是山上的声音！", function () { sc33({ w: hil111({}) }); say68("d1", "three", function () { SFX.pop(); setG("wld", cur113(null)); }); H9("d1", 900); }],
        ["d2", "I did!", "是我！", function () { SFX.fro105(); sc33({ w: cur113(0) }); H9("d2", 1200); }],
        ["d3", "I did!", "是我！", function () { sc33({ w: cur113(1) }); H9("d3", 1200); }],
        ["d4", "I did!", "是我！", function () { SFX.bar111(); sc33({ w: cur113(2) }); H9("d4", 1200); }],
        PLC48("dq0", { en: "Everybody says I! But who has the voice from the hill? Tap the shadow!", zh: "谁说话都用 I！可是，山上的声音是谁的？点一点影子！", ini: function () { sc33({ w: cur113(null) }); }, z: [104, 300, 496].map(function (x) { return zon48(x, 110, 188, 210, 1); }), ans: 2, hint: "Tap a shadow <small>点一个影子</small>", bad: function (i) { if (!i) SFX.fro105(); setG("wld", cur113(i)); }, back: function () { setG("wld", cur113(null)); }, ok: "Yes! It has the same deep voice! Open the curtain!", okzh: "对了！声音一样低！拉开幕布！", nos: [["dq0no0", "Frog has a high voice. Listen to the voice from the hill!", "青蛙的声音很高。听听山上的声音！"], ["dq0no1", "Bear has a soft voice. Listen to the voice from the hill!", "小熊的声音很轻柔。听听山上的声音！"], null], done: function (k) { SFX.bar111(); sc33({ w: hil111({}) }); say68(k, "Open", function () { SFX.whoosh(); mov98(900, function (u) { return hil111({ u: u, b: gAt(182, 262, 0.92, fig99("frog", "stand", { still: 1 })) + gAt(276, 262, 0.9, fig99("bear", "stand", { still: 1 })) + gAt(384, 262, 0.68, dog105(1, "stand", { still: 1 })) }); }); }); H9(k, 1500); } }),
        ["d5", "It was the dog! The cat and the dog are friends. The dog wrote the card with its muddy paw!", "原来是狗！猫和狗是好朋友。狗用沾了泥的爪子写了卡片！", function () { sc33({ w: dcw113({ nc: 1 }) }); say68("d5", "cat", function () { SFX.pop(); setG("wld", dcw113({ pc: 1 })); }); say68("d5", "wrote", function () { SFX.pop(); setG("wld", dcw113({ h: gAt(322, 122, 0.37, crd111({})) })); }); H9("d5", 1700); }],
        ["d6", "The dog says: The cat and I jump! They are practicing for a show!", "它们在排练一场表演！", function () { sc33({ w: thr113(0) }); say68("d6", "jump", function () { SFX.boing(); mov98(2600, thr113); }); H9("d6", 3000); }]
      ]
    },
    { // 4 the last riddle, the poster, to the games
      start: function () {},
      steps: [
        CHS54("eq0", { n: 2, ans: 1, free: true, card: gro113, ini: function () { sc33({ w: mag113(0) }); sc33({ w: R30(0, 0, 600, 330, 0, "#DCEBFF") }); }, en: "One last riddle! Here is a small i. Must it grow tall, or stay small? What do you think?", zh: "最后一个谜题！这里有一个小小的 i。它要变高，还是不变？你猜猜看！", ok: "Good idea! Let us look with the magnifying glass!", okzh: "想得好！用放大镜看一看！", nos: [null, null], hint: HF104, done: function (k) { setG("its", ""); sc33({ w: mag113(0) }); H9(k, 700); } }),
        ["e1", "Fish! This small i is inside another word. It has neighbors. So it stays small!", "这个 i 在另一个词里面，旁边有别的字母，所以它还是小写", function () { SFX.pop(); sc33({ w: mag113(1) }); H9("e1", 2000); }],
        PLC48("eq1", { en: "The fish and i swim. Where is the word I? It needs a capital letter. Tap it!", zh: "哪一个是 I 这个词？它要大写。点一点！", ini: function () { sc33({ w: fsh113(0) }); }, z: [zon48(300, 24, 164, 104, 1), zon48(190, 130, 168, 104, 1), zon48(384, 130, 200, 104, 1)], ans: 1, hint: HW113, ok: "Yes! The fish and I swim. The word I is always a capital letter!", okzh: "对了！这个词永远要大写！", nos: [["eq1no0", "This small i is inside the word fish. It has neighbors. It stays small!", "这个 i 在另一个词里面，旁边有别的字母，还是小写！"], null, ["eq1no2", "This small i is inside the word swim. It has neighbors. It stays small!", "这个 i 在另一个词里面，旁边有别的字母，还是小写！"]], done: function (k) { SFX.ri111(); sc33({ w: fsh113(1, 3) }); H9(k, 1700); } }),
        ["f1", "Say it with me! The word I is always a capital letter!", "跟我一起说！", function () { sc33({ w: rul113(1) }); H9("f1", 12000); }],
        ["z1", "Everybody who speaks says I.", "谁说话，谁就用这个词", lit33(1, "z1")],
        ["z2", "The word I is always a capital letter. I run. The cat and I run.", "I 这个词，永远要大写", lit33(2, "z2")],
        ["z3", "Inside other words, the small i stays small. Fish!", "在别的词里，用小写字母", lit33(3, "z3")],
        ["z4", "Tonight is the show, and you are in it! But there is no drum, no tent, and no light. Play the games and help!", "今晚就要表演了，你也要上台！可是没有鼓，没有帐篷，也没有灯。快去游戏里帮忙吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: show113(gAt(180, 306, 0.8, dog105(1, "stand", { still: 1 })) + gAt(420, 306, 0.95, sit46("cat", {})) + gAt(306, 306, 1, me111(ME113, "wave", {}))) }); at33("z4", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("z4", 1300); }]
      ]
    }
  ];
