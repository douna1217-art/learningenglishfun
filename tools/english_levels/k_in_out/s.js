  /* ===================== The Box That Walks: in = inside, out of = from inside (Kindergarten, L.K.1.e) ===================== */
  // the grown-up voice (t) teaches everything
  var XL13 = {}, SPK9 = { a0: "m" };
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  function TAP48(key, en, zh, hint, ini, z, ok, okzh, onOk) { return [key, en, zh, function () { ini(); setG("its", itm("k0", z)); }, { act9: "car", tp: true, items: ["k0"], ans: 0, hint: hint, good: function () { SFX.pop(); return 100; }, ok: [key + "ok", ok, okzh], nos: [null], onOk: function () { TK33++; setG("its", ""); onOk(key + "ok"); } }]; }
  function CHS54(key, q) { return PIC29(key, q.n, q.ans, q.card, q.ini, q.en, q.zh, q.ok, q.okzh, q.nos, { free: q.free, hint: q.hint, bad: function (i) { SFX.boing(); if (q.bad) q.bad(i); return shkc23("p" + i); }, back: q.back, good: function (i) { SFX.pop(); if (q.pick) q.pick(i); return q.free ? 600 : 200; }, onOk: function () { TK33++; q.done(key + "ok"); } }); }
  function lg33(key, m) { Object.keys(m).forEach(function (id) { var a = wAt(key, m[id][0]); glow20(id, a, a + 1500); }); }
  function lit33(n, key, m) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.whoosh(); lg33(key, m); H9(key, 900); }; }
  var NW = L64("naming word", "item"), NW = L64("naming word", "item"), AW = L64("action word", "act"), VB = L64("verb", "act");
  function say68(k, w, f, nth) { at33(k, w, f, nth || 1, -150); }
function sd72(L, hi) { setG("ui", sde72(L, hi)); }
  var HT92 = "Tap a picture <small>点一幅图</small>";
  var S = [
    { // 0 the yard, a game of freeze
      start: function () {},
      steps: [
        ["a0", "Tomorrow Rabbit opens a toy shop! Rabbit counts the boxes. One, two, three. And four?", "小兔明天要开玩具店！它在数箱子：一、二、三……怎么有四个？", function () { sc33({ w: yar92({ n: 0 }) }); ["One", "two", "three"].forEach(function (w, i) { say68("a0", w, function () { SFX.pop(); setG("wld", yar92({ n: i + 1 })); }); }); say68("a0", "And", function () { setG("wld", yar92({ n: 4 })); add22(qst72(300, 150)); }); H9("a0", 1100); }],
        ["a1", "Rabbit reads the list. And look! This box can walk!", "小兔在看单子。快看，这个箱子会走路！", function () { sc33({ w: yar92({ n: 3, list: 1, bx: 210 }) }); say68("a1", "And", function () { SFX.stp72(); tw33(4200, function (u) { setG("wbx", gAt(210 + 190 * u, 316, 0.92, box90({ walk: 1 }))); }, function () { setG("wbx", gAt(400, 316, 0.92, box90({}))); }); }); H9("a1", 3200); }],
        TAP48("aq0", "Quick! Tap the bell!", "快点一下铃铛！", "Tap the bell <small>点一下铃铛</small>", function () { sc33({ w: yar92({ n: 3, list: 1, bx: 400, walk: 1 }) }); }, zon48(520, 66, 116, 116), "Ding! Rabbit looks up. And the box stands still. Rabbit does not see the feet!", "叮！小兔抬头看，箱子马上不动了。小兔没看见脚！", function (k) { SFX.bel92(); setG("wld", yar92({ n: 3, bx: 400, up: 1, ring: 1 })); H9(k, 1500); }),
        CHS54("aq1", { n: 3, ans: 0, free: true, card: gue92, ini: function () { sc33({ w: near92() + gAt(300, 148, 1.15, box90({})) + qst72(430, 80) }); }, en: "Who is in the box? Tap a guess!", zh: "谁在箱子里？猜一猜，点一个！", ok: "Maybe! Look at the feet. Two orange feet, and two brown feet!", okzh: "有可能！看看这些脚：两只橙色，两只棕色。", nos: [null, null, null], hint: HT92, done: function (k) { sc33({ w: near92() + gAt(300, 300, 2.1, box90({})) }); say68(k, "orange", function () { SFX.pop(); add22(rng92(236, 280, 70)); }); say68(k, "brown", function () { SFX.pop(); add22(rng92(362, 280, 74)); }); H9(k, 1300); } })
      ]
    },
    { // 1 from above
      start: function () {},
      steps: [
        ["b0", "Now we look down into the boxes. Where is the robot? The robot is in the box.", "从上面往箱子里看。机器人在哪里？", function () { sc33({ w: dwn92([0, 1, 1]) }); say68("b0", "Where", function () { add22(qst72(300, 250)); }); say68("b0", "The", function () { SFX.plp92(); setG("ui", ""); setG("wld", dwn92([1, 1, 1], 1)); add22(wrd92(0, 300, 272)); }, 3); H9("b0", 1300); }],
        ["b1", "Listen! The cat is in the box! Is this our box? No! The cat has white feet.", "听！小猫在箱子里。是我们找的箱子吗？不是，小猫的脚是白色的。", function () { sc33({ w: dwn92([1, 0, 1], 2) }); SFX.snr92(); say68("b1", "The", function () { setG("wld", dwn92([1, 1, 1], 2)); add22(wrd92(0, 300, 272)); }); say68("b1", "Is", function () { setG("ui", ""); setG("wld", ZM92(gAt(300, 165, 2.1, top90(1, topc90())))); }); say68("b1", "white", function () { add22(rng92(334, 206, 76)); }); H9("b1", 1300); }],
        ["b2", "The word in tells where: inside something. The cat is, in, the box. The word in is a preposition.", "in 表示在里面。它是介词，告诉我们在哪里", function () { sc33({ w: frm92(0, 0) }); say68("b2", "inside", function () { SFX.ding(); add22(lbl92(0, "inside", 500, 110)); }); say68("b2", "cat", function () { setG("wld", frm92(0, 1)); }); say68("b2", "in", function () { SFX.plp92(); setG("wld", frm92(0, 2)); }, 2); say68("b2", "box", function () { setG("wld", frm92(0, 3)); }); H9("b2", 1600); }],
        CHS54("bq0", { n: 3, ans: 1, card: thr92, ini: function () { sc33({ w: dwb92() + gAt(300, 176, 1.25, top90(0, "")) }); }, en: "What is in the box? Tap it!", zh: "箱子里有什么？点一点！", ok: "Yes! The clock is in the box!", okzh: "答对了！闹钟在箱子里。", nos: [["bq0no0", "The ball is not inside the box. The word in tells where: inside something.", "球不在箱子里面。in 表示在里面。"], null, ["bq0no2", "The cup is not inside the box. The word in tells where: inside something.", "杯子不在箱子里面。in 表示在里面。"]], hint: "Tap it <small>点一点</small>", done: function (k) { SFX.plp92(); sc33({ w: dwb92() + gAt(300, 176, 1.25, top90(0, topk90())) }); add22(wrd92(0, 480, 60)); H9(k, 1200); } })
      ]
    },
    { // 2 the sports film
      start: function () {},
      steps: [
        ["c0", "Welcome to the big sports show! The cat is in the box. Slow, slow, slow. The cat jumps out of the box!", "欢迎来看体育节目！看慢动作：小猫跳出箱子！", function () { sc33({ w: spt92(jmp92("box", "cat", 0)) }); say68("c0", "Slow", function () { tw33(3800, function (u) { setG("wld", spt92(jmp92("box", "cat", u * 0.17))); }); }); say68("c0", "jumps", function () { SFX.pp92(); tw33(1900, function (u) { setG("wld", spt92(jmp92("box", "cat", 0.17 + 0.83 * u))); }); }); say68("c0", "out", function () { add22(wrd92(1, 112, 48)); }); H9("c0", 1500); }],
        ["c1", "Now the film runs back! The cat jumps in the box!", "影片倒着放，小猫跳进箱子！", function () { sc33({ w: spt92(jmp92("box", "cat", 1)) }); say68("c1", "back", SFX.rew92); say68("c1", "jumps", function () { tw33(1700, function (u) { setG("wld", spt92(jmp92("box", "cat", 1 - u))); }, SFX.plp92); add22(wrd92(0, 74, 48)); }); H9("c1", 1500); }],
        ["c2", "The frog jumps out of the bucket! The words out of tell: from inside. The frog comes from inside the bucket.", "青蛙跳出水桶！out of 表示从里面出来", function () { sc33({ w: spt92(jmp92("bucket", "frog", 0)) }); say68("c2", "jumps", function () { SFX.pp92(); tw33(1800, function (u) { setG("wld", spt92(jmp92("bucket", "frog", u))); }); }); say68("c2", "words", function () { SFX.ding(); add22(wrd92(1, 450, 50)); }); say68("c2", "from", function () { add22(lbl92(1, "from inside", 450, 118)); }); H9("c2", 1500); }],
        ["c3", "The cat jumps, out of, the box. The words out of are a preposition, too.", "out of 也是介词", function () { sc33({ w: frm92(1, 0) }); say68("c3", "cat", function () { setG("wld", frm92(1, 1)); }); say68("c3", "out", function () { SFX.pp92(); setG("wld", frm92(1, 2)); }); say68("c3", "box", function () { setG("wld", frm92(1, 3)); }); H9("c3", 1400); }],
        CHS54("cq0", { n: 3, ans: 2, card: run92, ini: function () { sc33({ w: spt92("") }); }, en: "Who is out of the box? Tap the picture!", zh: "谁从箱子里出来了？点一点！", ok: "Yes! The dog is out of the box! Run, dog, run!", okzh: "答对了！小狗出来了，快跑！", nos: [["cq0no0", "The cat is in the box. The words out of tell: from inside.", "小猫还在箱子里。out of 表示从里面出来。"], ["cq0no1", "The pig is in the box. The words out of tell: from inside.", "小猪还在箱子里。out of 表示从里面出来。"], null], hint: HT92, done: function (k) { SFX.pp92(); sc33({ w: spt92(gAt(224, 300, 1.2, con90("box", "")) + gAt(390, 300, 1.2, qud46("dog", {}))) }); say68(k, "Run", function () { SFX.whoosh(); tw33(2200, function (u) { setG("wld", spt92(gAt(224, 300, 1.2, con90("box", "")) + gAt(390 + 330 * u, 300, 1.2, qud46("dog", { run: 1 })))); }); }); H9(k, 1300); } })
      ]
    },
    { // 3 you are in the box
      start: function () {},
      steps: [
        ["d0", "Bear drives to the shop. The truck is very muddy! And look! Two boxes sit next to Bear.", "大熊开车去商店，卡车好脏呀！大熊旁边有两个箱子。", function () { sc33({ w: drv92(0) }); SFX.whoosh(); tw33(2600, function (u) { setG("wld", drv92(u)); }); say68("d0", "And", function () { setG("wld", cab92(0)); }); H9("d0", 1300); }],
        TAP48("dq0", "One box is empty. Go in! Tap the empty box!", "有一个箱子是空的。点一下，钻进去吧！", "Tap the empty box <small>点一下空箱子</small>", function () { sc33({ w: cab92(1) }); }, zon48(480, 172, 190, 136), "Now you are in the box! Look through the hole. The truck is in the car wash!", "现在你在箱子里啦！从小洞往外看，卡车正在洗车场里！", function (k) { SFX.plp92(); setG("wld", ins92({})); say68(k, "Look", function () { SFX.brs92(); setG("wld", ins92({ wash: 1 })); }); say68(k, "The", function () { SFX.brs92(); }); H9(k, 1500); }),
        TAP48("dq1", "Here is one more hole. Tap it!", "旁边还有一个洞，点一下！", "Tap the hole <small>点一下小洞</small>", function () { sc33({ w: ins92({ wash: 1 }) }); }, zon48(470, 100, 170, 170), "An eye! Somebody is in the next box!", "一只眼睛！隔壁的箱子里有人！", function (k) { SFX.gig64(); setG("wld", ins92({ wash: 1, eye: 1 })); H9(k, 1500); }),
        TAP48("dq2", "The truck stops. Tap the lid!", "卡车停下来了，点一下箱盖！", "Tap the lid <small>点一下箱盖</small>", function () { sc33({ w: ins92({ lid: 1 }) }); }, zon48(300, 46, 460, 40), "Now you are out of the box! The truck is clean! But whose eye was that?", "你从箱子里出来了！卡车洗干净了。可那是谁的眼睛呢？", function (k) { SFX.pp92(); setG("wld", cln92()); say68(k, "But", function () { add22(qst72(300, 90)); }); H9(k, 1400); })
      ]
    },
    { // 4 the evening before the opening
      start: function () {},
      steps: [
        ["e0", "It is evening. So many boxes, and so much work! Poor Rabbit is all alone.", "晚上了，这么多箱子，这么多活儿！可怜的小兔只有自己。", function () { sc33({ w: eve92({}) }); H9("e0", 900); }],
        ["e1", "Listen! Tap, tap, tap. Four feet are in the shop!", "听！嗒、嗒、嗒。店里来了四只脚！", function () { sc33({ w: eve92({ bx: -80, walk: 1 }) }); say68("e1", "Tap", function () { SFX.stp72(); tw33(3200, function (u) { setG("wbx", gAt(-80 + 290 * u, 318, 1.12, box90({ walk: 1, tail: 1 }))); }, function () { setG("wld", eve92({ bx: 210, look: 1 })); SFX.boing(); }); }); H9("e1", 2400); }],
        TAP48("eq0", "Now Rabbit sees the feet! Who is in the box? Tap the lid!", "小兔看见脚了！谁在箱子里？点一下箱盖！", "Tap the lid <small>点一下箱盖</small>", function () { sc33({ w: eve92({ bx: 210, look: 1 }) }); }, zon48(210, 176, 190, 60), "Surprise! Duck is out of the box! Monkey is out of the box! And Mouse! We can help!", "惊喜！小鸭、小猴和小老鼠都出来了！我们来帮忙！", function (k) { SFX.pp92(); setG("wld", eve92({ sup: 0 })); say68(k, "Duck", function () { SFX.pp92(); setG("wld", eve92({ sup: 1 })); }); say68(k, "Monkey", function () { SFX.pp92(); setG("wld", eve92({ sup: 2 })); }); say68(k, "Mouse", function () { SFX.gig64(); setG("wld", eve92({ sup: 3 })); }); H9(k, 1700); }),
        ["e2", "Is it inside? We say: in. Did it come from inside? We say: out of.", "在里面，用 in；从里面出来，用 out of", function () { sc33({ w: rul92(1, 1) }); SFX.plp92(); say68("e2", "Did", function () { SFX.pp92(); setG("wld", rul92(2, 2)); }); H9("e2", 1600); }]
      ]
    },
    { // 5 say it, the poster, to the games
      start: function () {},
      steps: [
        ["f0", "Say it with me! Duck is in the box.", "跟我一起说！", function () { sc33({ w: say92(0) }); say68("f0", "Duck", function () { SFX.plp92(); setG("wld", say92(1)); }); say68("f0", "in", function () { add22(wrd92(0, 474, 90)); }); H9("f0", 9000); }],
        ["f1", "And now: Duck is out of the box.", "跟我一起说！", function () { sc33({ w: say92(1) }); say68("f1", "Duck", function () { SFX.pp92(); setG("wld", say92(2)); }); say68("f1", "out", function () { add22(wrd92(1, 474, 90)); }); H9("f1", 9000); }],
        ["z1", "The word in tells where: inside something. The cat is in the box.", "in 是介词，表示在里面", lit33(1, "z1", {})],
        ["z2", "The words out of tell: from inside. The cat jumps out of the box.", "out of 是介词，表示从里面出来", lit33(2, "z2", {})],
        ["z4", "The toys are still in the boxes! Where is the robot? Where is the teddy? Play the games and help!", "玩具还在箱子里呢！机器人在哪里？小熊在哪里？去游戏里帮帮忙吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: end92() }); say68("z4", "robot", function () { add22(qst72(120, 172)); }); say68("z4", "teddy", function () { add22(qst72(512, 172)); }); at33("z4", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("z4", 1300); }]
      ]
    }
  ];
