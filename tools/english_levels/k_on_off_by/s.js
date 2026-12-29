  /* ===================== The Shelf That Shakes: on, off, by (Kindergarten, L.K.1.e) ===================== */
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
  var HT95 = "Tap a picture <small>点一幅图</small>";
  var S = [
    { // 0 the night camera
      start: function () {},
      steps: [
        ["a0", "It is night. The toy shop is closed. Look at the water! Listen!", "晚上，玩具店关门了。看看水！听一听！", function () { sc33({ w: cam95({}) }); say68("a0", "Look", function () { setG("wld", wat95(3, 0)); SFX.rum93(); }); say68("a0", "Listen", function () { SFX.cho93(0.25); }); H9("a0", 1900); }],
        ["a1", "Robot walks along the shelf. Tip, tip, tip. Oh no! It falls! And nobody is there!", "机器人沿着架子走：嗒、嗒、嗒。哎呀，掉下来了！旁边一个人也没有！", function () { sc33({ w: cam95({ rx: 60, sw: 1 }) }); say68("a1", "Robot", function () { tw33(4300, function (u) { setG("rb", gAt(60 + 236 * u, 170 - Math.abs(Math.sin(u * 22)) * 5, 0.95, rob93({}))); }); }); ["Tip", "tip", "tip"].forEach(function (w, i) { say68("a1", "tip", function () { bz(900, 0, 0.05, "triangle", 0.4); }, i + 1); }); say68("a1", "Oh", function () { SFX.off93(); tw33(1100, function (u) { setG("rb", gAt(296 + 74 * u, 170 + 116 * u * u, 0.95, '<g transform="rotate(' + 84 * u + ' 0 -40)">' + rob93({ arms: 1 }) + "</g>")); }, function () { SFX.on93(); }); }); H9("a1", 1500); }],
        ["a2", "The light goes on. Monkey stands by the shelf!", "灯亮了，小猴就站在架子旁边！", function () { sc33({ w: cam95({ fall: 1 }) }); say68("a2", "light", function () { SFX.ding(); setG("wld", cam95({ fall: 1, light: 1 })); }); H9("a2", 1300); }],
        CHS54("aq0", { n: 3, ans: 0, free: true, card: gue95, ini: function () { sc33({ w: flr95("#FFE3C2") + txt80("?", 300, 116, 96, "#E5324E") }); }, en: "Who did that? Tap a guess!", zh: "是谁干的？猜一猜，点一个！", ok: "Maybe! We do not know it yet. Look for more clues!", okzh: "有可能！现在还不知道，再找找线索吧！", nos: [null, null, null], hint: HT95, done: function (k) { sc33({ w: wat95(3, 0) }); say68(k, "Look", function () { add22(qst72(470, 90)); }); H9(k, 1100); } })
      ]
    },
    { // 1 the balancing show
      start: function () {},
      steps: [
        ["b0", "Welcome to the balancing show! Look! Bear is on the ball!", "欢迎来到平衡表演！看，大熊站在球上！", function () { sc33({ w: cir95("") }); SFX.rol95(); say68("b0", "Bear", function () { SFX.on93(); setG("wld", cir95(gAt(300, 306, 1, bal93(58)) + gAt(300, 192, 1.05, ber82("stand", {})))); }); say68("b0", "on", function () { add22(wrd95(0, 470, 60)); }); H9("b0", 1300); }],
        ["b1", "The cup is on the plate. And the plate is on Duck!", "杯子在盘子上，盘子在小鸭头上！", function () { sc33({ w: cir95(gAt(290, 306, 1.9, dck62({}))) }); say68("b1", "cup", function () { SFX.on93(); setG("wld", cir95(dkp95(290, 306, 1.9))); }); say68("b1", "on", function () { add22(wrd95(0, 480, 60)); }); H9("b1", 1500); }],
        ["b2", "The word on tells where: on top, and touching. The cup is, on, the plate. The word on is a preposition.", "on 表示在上面，而且挨着。它是介词", function () { sc33({ w: frm95(0, 0) }); say68("b2", "top", function () { SFX.ding(); add22(lbl95(0, "on top", 476, 90)); }); say68("b2", "cup", function () { setG("wld", frm95(0, 1)); }); say68("b2", "on", function () { SFX.on93(); setG("wld", frm95(0, 2)); }, 3); say68("b2", "plate", function () { setG("wld", frm95(0, 3)); }); H9("b2", 1600); }],
        CHS54("bq0", { n: 3, ans: 2, card: pen95, ini: function () { sc33({ w: cir95("") }); }, en: "Which penguin is on the drum? Tap it!", zh: "哪只企鹅在鼓上？点一点！", ok: "Ta-da! The penguin is on the drum!", okzh: "当当！企鹅在鼓上。", nos: [["bq0no0", "The penguin is next to the drum. The word on tells where: on top, and touching.", "企鹅在鼓的旁边。on 表示在上面，而且挨着。"], ["bq0no1", "The penguin is in the drum. The word on tells where: on top, and touching.", "企鹅在鼓里面。on 表示在上面，而且挨着。"], null], hint: HT95, done: function (k) { SFX.on93(); SFX.fan29(); sc33({ w: cir95(gAt(300, 306, 1.35, drm93({})) + gAt(300, 184, 1.25, act74("penguin", "happy", {}))) }); add22(wrd95(0, 490, 60)); H9(k, 1300); } })
      ]
    },
    { // 2 the drum experiment
      start: function () {},
      steps: [
        ["c0", "Now an experiment! Little dots lie on the drum. Duck lifts the stick. Boom!", "来做个实验！鼓面上有好多小圆点。小鸭举起鼓槌，咚！", function () { sc33({ w: drx95(0, "") }); say68("c0", "lifts", function () { setG("wld", drx95(1, "")); }); say68("c0", "Boom", function () { SFX.drm93(); hit95(function (u) { return hpb95(u); }, 2300); }); H9("c0", 2300); }],
        ["c1", "Once more, slowly. The ball hops off the drum!", "再看一次慢动作：小球从鼓上跳下来了！", function () { sc33({ w: drx95(1, hpb95(0)) }); say68("c1", "ball", function () { SFX.drm93(); hit95(function (u) { return hpb95(u); }, 2600); }); say68("c1", "off", function () { SFX.off93(); add22(wrd95(1, 96, 60)); }); H9("c1", 1900); }],
        ["c2", "The penguin slides off the drum! The word off tells: away from the top.", "企鹅从鼓上滑下来了！off 表示离开上面", function () { sc33({ w: drx95(1, slp95(0)) }); say68("c2", "penguin", function () { SFX.drm93(); hit95(function (u) { return slp95(u); }, 2400); }); say68("c2", "slides", function () { SFX.off93(); }); say68("c2", "word", function () { SFX.ding(); add22(wrd95(1, 96, 60)); }); say68("c2", "away", function () { add22(lbl95(1, "away from the top", 176, 124)); }); H9("c2", 1500); }],
        ["c3", "The penguin slides, off, the drum. The word off is a preposition, too.", "off 也是介词", function () { sc33({ w: frm95(1, 0) }); say68("c3", "penguin", function () { setG("wld", frm95(1, 1)); }); say68("c3", "off", function () { SFX.off93(); setG("wld", frm95(1, 2)); }); say68("c3", "drum", function () { setG("wld", frm95(1, 3)); }); H9("c3", 1400); }],
        CHS54("cq0", { n: 3, ans: 1, card: off95, ini: function () { sc33({ w: flr95("#FFE9F0") }); }, en: "Which penguin slides off the drum? Tap it!", zh: "哪只企鹅从鼓上滑下来？点一点！", ok: "Yes! It slides off the drum! The drum shakes, and things hop off. What shakes the shop at night?", okzh: "答对了！鼓一震，东西就跳下来。晚上是什么在震动玩具店呢？", nos: [["cq0no0", "The penguin is still on the drum. The word off tells: away from the top.", "这只企鹅还在鼓上。off 表示离开上面。"], null, ["cq0no2", "The penguin is still on the drum. The word off tells: away from the top.", "这只企鹅还在鼓上。off 表示离开上面。"]], hint: HT95, done: function (k) { sc33({ w: drx95(1, slp95(1)) }); say68(k, "drum", function () { SFX.drm93(); hit95(function (u) { return slp95(1); }, 900); }, 2); say68(k, "What", function () { SFX.rum93(); setG("wld", cam95({ sw: 1 })); add22(qst72(300, 150)); }); H9(k, 1300); } })
      ]
    },
    { // 3 the family photo
      start: function () {},
      steps: [
        ["d0", "Grandma wants a photo! Where is the dog? Run, dog, run! The dog is by the chair!", "奶奶要拍照啦！小狗在哪里？快跑！小狗在椅子旁边了！", function () { sc33({ w: gdn95(pho95(0)) }); say68("d0", "Run", function () { SFX.whoosh(); tw33(1900, function (u) { setG("wld", gdn95(pho95(u))); }, function () { SFX.by93(); }); }); say68("d0", "by", function () { add22(wrd95(2, 96, 60)); }); H9("d0", 1300); }],
        ["d1", "Click! And one more photo. The frog is by the pond!", "咔嚓！再来一张：青蛙在池塘旁边！", function () { sc33({ w: gdn95(pho95(1)) }); SFX.clk95(); say68("d1", "frog", function () { SFX.by93(); setG("wld", gdn95(pnd95())); }); say68("d1", "by", function () { add22(wrd95(2, 96, 60)); }); say68("d1", "pond", function () { lt33(SFX.clk95, 700); }); H9("d1", 1700); }],
        ["d2", "The word by tells where: next to something, very close. The dog is, by, the chair. The word by is a preposition.", "by 表示在旁边，离得很近。它是介词", function () { sc33({ w: frm95(2, 0) }); say68("d2", "next", function () { SFX.ding(); add22(lbl95(2, "next to", 494, 84)); }); say68("d2", "dog", function () { setG("wld", frm95(2, 1)); }); say68("d2", "by", function () { SFX.by93(); setG("wld", frm95(2, 2)); }, 2); say68("d2", "chair", function () { setG("wld", frm95(2, 3)); }); H9("d2", 1600); }],
        CHS54("dq0", { n: 3, ans: 0, card: cat95, ini: function () { sc33({ w: gdn95("") }); }, en: "Which cat is by the tree? Tap it!", zh: "哪只猫在树旁边？点一点！", ok: "Yes! The cat is by the tree! Click!", okzh: "答对了！小猫在树旁边。咔嚓！", nos: [null, ["dq0no1", "The cat is on the chair. The word by tells where: next to something, very close.", "小猫在椅子上。by 表示在旁边，离得很近。"], ["dq0no2", "The cat is far away. The word by tells where: next to something, very close.", "小猫离树很远。by 表示在旁边，离得很近。"]], hint: HT95, done: function (k) { SFX.by93(); sc33({ w: gdn95(gAt(250, 300, 1.35, tre95()) + gAt(396, 306, 1.35, sit46("cat", {}))) }); add22(wrd95(2, 510, 60)); say68(k, "Click", SFX.clk95); H9(k, 1400); } })
      ]
    },
    { // 4 the night watch from both sides
      start: function () {},
      steps: [
        ["e0", "It is night again. The friends sit still and watch the water.", "又到晚上了，大家安安静静地盯着水看。", function () { sc33({ w: wch95({}) }); say68("e0", "watch", function () { SFX.rum93(); setG("wld", wch95({ r: 3, sw: 1 })); }); H9("e0", 1500); }],
        TAP48("eq0", "The shop shakes! What is behind the curtain? Tap it!", "店里在震动！窗帘后面是什么？点一下！", "Tap the curtain <small>点一下窗帘</small>", function () { sc33({ w: wch95({ r: 3, sw: 1 }) }); SFX.rum93(); SFX.cho93(0.6); }, zon48(476, 44, 200, 150), "A train! A big train! It shakes the shop!", "是火车！一列大火车！是它在震动玩具店！", function (k) { SFX.cho93(1); SFX.rum93(); tw33(4200, function (u) { setG("wld", wch95({ r: 3, sw: 1, cur: 1, tx: -120 + 860 * u })); }, function () { setG("wld", wch95({ cur: 1 })); }); H9(k, 1700); }),
        ["e1", "Now we sit in the train! Look! The shop is by the railway!", "现在我们坐在火车里。看，玩具店就在铁路旁边！", function () { sc33({ w: fro95(0) }); SFX.rum93(); tw33(5600, function (u) { setG("wld", fro95(u)); }); say68("e1", "shop", function () { SFX.by93(); }); say68("e1", "by", function () { add22(wrd95(2, 116, 76)); }); H9("e1", 1700); }],
        ["e2", "Monkey laughs. It was not me! It was the train!", "小猴笑了：不是我，是火车！", function () { sc33({ w: wch95({ cur: 1, laugh: 1 }) }); SFX.gig64(); H9("e2", 1100); }]
      ]
    },
    { // 5 the rule, the poster, to the games
      start: function () {},
      steps: [
        ["f0", "On top? We say: on. Away from the top? We say: off. Close, at the side? We say: by.", "在上面用 on，离开上面用 off，在旁边用 by", function () { sc33({ w: rul95(1) }); SFX.on93(); say68("f0", "Away", function () { SFX.off93(); setG("wld", rul95(2)); }); say68("f0", "Close", function () { SFX.by93(); setG("wld", rul95(3)); }); H9("f0", 1500); }],
        ["f1", "Say it with me! The penguin is on the drum.", "跟我一起说！", function () { sc33({ w: cir95(gAt(300, 306, 1.35, drm93({})) + gAt(300, 184, 1.25, act74("penguin", "stand", { still: 1 }))) }); say68("f1", "on", function () { add22(wrd95(0, 490, 60)); }); H9("f1", 9000); }],
        ["f2", "And now: The penguin is by the drum.", "跟我一起说！", function () { sc33({ w: cir95(gAt(240, 306, 1.35, drm93({})) + gAt(424, 314, 1.25, act74("penguin", "stand", { still: 1 }))) }); say68("f2", "by", function () { add22(wrd95(2, 500, 60)); }); H9("f2", 9000); }],
        ["z1", "The word on tells where: on top, and touching. The cup is on the plate.", "on 是介词，表示在上面，而且挨着", lit33(1, "z1", {})],
        ["z2", "The word off tells: away from the top. The penguin slides off the drum.", "off 是介词，表示离开上面", lit33(2, "z2", {})],
        ["z3", "The word by tells where: next to something, very close. The dog is by the chair.", "by 是介词，表示在旁边，离得很近", lit33(3, "z3", {})],
        ["z4", "Listen! The next train is coming! And all the toys stand on the shelf. Quick! Play the games and help!", "听！下一列火车来了！玩具还都在架子上呢。快去游戏里帮忙！", function () { document.body.classList.remove("posterMode"); sc33({ w: cam95({ all: 1, light: 1 }) }); say68("z4", "next", function () { SFX.cho93(0.7); SFX.rum93(); setG("wld", cam95({ all: 1, light: 1, sw: 1 })); }); at33("z4", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("z4", 1300); }]
      ]
    }
  ];
