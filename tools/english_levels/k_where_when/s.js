  /* ===================== The Party with No Where and No When: where asks about a place, when asks about a time (Kindergarten, L.K.1.d) ===================== */
  // the grown-up voice (t) teaches everything
  var XL13 = {}, SPK9 = { e1: "m" };
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  function TAP48(key, en, zh, hint, ini, z, ok, okzh, onOk) { return [key, en, zh, function () { ini(); setG("its", itm("k0", z)); }, { act9: "car", tp: true, items: ["k0"], ans: 0, hint: hint, good: function () { SFX.pop(); return 100; }, ok: [key + "ok", ok, okzh], nos: [null], onOk: function () { TK33++; setG("its", ""); onOk(key + "ok"); } }]; }
  function CHS54(key, q) { return PIC29(key, q.n, q.ans, q.card, q.ini, q.en, q.zh, q.ok, q.okzh, q.nos, { free: q.free, hint: q.hint, bad: function (i) { SFX.boing(); if (q.bad) q.bad(i); return shkc23("p" + i); }, back: q.back, good: function (i) { SFX.pop(); if (q.pick) q.pick(i); return q.free ? 600 : 200; }, onOk: function () { TK33++; q.done(key + "ok"); } }); }
  function lg33(key, m) { Object.keys(m).forEach(function (id) { var a = wAt(key, m[id][0]); glow20(id, a, a + 1500); }); }
  function lit33(n, key, m) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.whoosh(); lg33(key, m); H9(key, 900); }; }
  var NW = L64("naming word", "item"), NW = L64("naming word", "item"), AW = L64("action word", "act"), VB = L64("verb", "act");
  function say68(k, w, f, nth) { at33(k, w, f, nth || 1, -150); }
function sd72(L, hi) { setG("ui", sde72(L, hi)); }
  var HT85 = "Tap a picture <small>点一幅图</small>";
  // three pictures side by side: P = the names
  function trio85(P) { return function (i) { return gAt(112 + i * 188, 230, 1.32, pic82(P[i])); }; }
  function qbg85(q) { return function () { sc33({ w: sta85("").replace(/<svg/g, "<svg") + R30(0, 0, 600, 330, 0, "#CFE9F7") + gAt(300, 70, 1, wrd85(q, 0, 0)) }); }; }
  var S = [
    { // 0 the mailbox
      start: function () {},
      steps: [
        ["a0", "Good morning, Bear! Oh! The mailbox shakes! What is in there?", "早上好，小熊！咦，信箱在抖！里面是什么？", function () { sc33({ w: gar85(0) }); say68("a0", "Oh", function () { SFX.shk85(); setG("wld", gar85(1)); lt33(SFX.shk85, 900); lt33(SFX.shk85, 1800); }); H9("a0", 900); }],
        TAP48("aq0", "Tap the mailbox!", "点一下信箱！", "Tap the mailbox <small>点一下信箱</small>", function () { sc33({ w: gar85(1) }); SFX.shk85(); }, zon48(330, 70, 190, 230), "A card with a cake! It is a party card! Bear has honey on the paws.", "是一张派对卡！小熊的手上有蜂蜜。", function (k) { SFX.whoosh(); tw33(1100, function (u) { setG("wld", gar85(2, u)); }, function () { SFX.plop85(); setG("wld", gar85(3)); }); H9(k, 1200); }),
        ["a1", "Now look at the card! Two empty windows! Hello, Rabbit!", "快看卡片！两个空空的窗口！", function () { sc33({ w: cls85({}) }); say68("a1", "Hello", function () { SFX.pop(); setG("wld", cls85({ eye: 72 })); }); H9("a1", 1300); }],
        ["a2", "Where is the party? When is the party? The card does not say it!", "派对在哪里？什么时候？卡片上没有写！", function () { sc33({ w: hol85("") }); say68("a2", "Where", function () { add22(wrd85(0, 190, 42)); }); say68("a2", "When", function () { add22(wrd85(1, 410, 42)); }); H9("a2", 1400); }]
      ]
    },
    { // 1 the telescope on the hill
      start: function () {},
      steps: [
        ["b0", "Look through the telescope! Where is the monkey? Say it with me: Where is the monkey?", "用望远镜找一找！跟我一起说！", function () { sc33({ w: tlb85("") }); H9("b0", 8000); }],
        TAP48("bq0", "Tap the telescope!", "点一下望远镜！", "Tap the telescope <small>点一下望远镜</small>", function () { sc33({ w: tlb85("") }); }, zon48(300, 60, 280, 220), "The monkey is at the school! A school is a place. The word where asks about a place.", "小猴在学校！where 用来问地方。", function (k) { SFX.whoosh(); tw33(700, function (u) { setG("wld", tlb85("school", 300 * (1 - u))); }); say68(k, "place", function () { SFX.pop(); setG("wld", row85(tlb85("school"), ["school"], 0)); }); say68(k, "word", function () { SFX.ding(); add22(wrd85(0, 300, 44)); }); H9(k, 1400); }),
        ["b1", "Where is the dog? Oh, look! The dog is at the store! A store is a place, too.", "小狗在哪里？在商店！商店也是地方。", function () { sc33({ w: row85(tlb85("", 0), ["school"]) }); say68("b1", "Oh", function () { SFX.whoosh(); tw33(700, function (u) { setG("wld", row85(tlb85("store", 300 * (1 - u)), ["school"])); }); }); say68("b1", "place", function () { SFX.pop(); setG("wld", row85(tlb85("store"), ["school", "store"], 1)); }); H9("b1", 1300); }],
        CHS54("bq1", { n: 3, ans: 1, card: function (i) { return rnd85(["store", "park", "school"][i], 104 + i * 196); }, ini: function () { sc33({ w: R30(0, 0, 600, 330, 0, "#10162E") }); }, en: "Where are the party tables? Find them! Tap the place!", zh: "派对的桌子在哪里？找一找，点一点！", ok: "Yes! The tables are at the park! Come on, Rabbit! Run to the park!", okzh: "找到了，在公园！小兔，快跑！", nos: [["bq1no0", "This is the store. The dog is here, but no tables.", "这是商店，这里没有桌子。"], null, ["bq1no2", "This is the school. The monkey is here, but no tables.", "这是学校，这里没有桌子。"]], hint: HT85, done: function (k) { sc33({ w: row85(tlb85("park"), ["school", "store", "park"], 2) }); say68(k, "Come", function () { SFX.stp72 && SFX.stp72(); }); H9(k, 1200); } })
      ]
    },
    { // 2 the park in the morning
      start: function () {},
      steps: [
        ["c0", "Here is the park, and here are the tables. But where are the friends? Nobody is here!", "公园到了，桌子也在。可是一个人也没有！", function () { sc33({ w: pkr85("run", "", 60) }); tw33(1500, function (u) { setG("wld", pkr85(u < 1 ? "run" : "stand", "", 60 + 164 * u)); }); say68("c0", "Nobody", function () { SFX.whoosh(); add22(qst72(268, 150)); }); H9("c0", 1300); }],
        ["c1", "Look at the big tree! What comes out of the hole? Achoo!", "看那棵大树！树洞里飘出了什么？", function () { sc33({ w: hcl85() }); say68("c1", "What", function () { tw33(2200, function (u) { setG("wld", hcl85(u)); }); }); at33("c1", "Achoo", function () { setG("wld", snz85(1)); }, 1, -100); H9("c1", 7000); }],
        ["c2", "The park is the right place. So what is wrong? Rabbit does not know the time!", "地方是对的。那哪里不对呢？小兔不知道时间！", function () { sc33({ w: pkr85("stand") }); say68("c2", "time", function () { add22(wrd85(1, 330, 60)); }); H9("c2", 1400); }]
      ]
    },
    { // 3 the paper theater
      start: function () {},
      steps: [
        ["d0", "This is a paper theater! Turn the wheel, and look at the sky! In the morning. At noon. At night.", "纸剧场！转一转轮子，看看天空！", function () { sc33({ w: thx85("morning") }); say68("d0", "Turn", SFX.whe85); say68("d0", "morning", function () { SFX.pop(); setG("wld", row85(thx85("morning"), ["morning"], 0)); }); say68("d0", "noon", function () { SFX.whe85(); setG("wld", row85(thx85("noon"), ["morning", "noon"], 1)); }); say68("d0", "night", function () { SFX.whe85(); setG("wld", row85(thx85("night"), ["morning", "noon", "night"], 2)); }); H9("d0", 1500); }],
        ["d1", "When is breakfast? In the morning! The morning is a time. The word when asks about a time.", "什么时候吃早饭？早上！when 用来问时间。", function () { sc33({ w: row85(thx85("night"), TIM82) }); say68("d1", "morning", function () { SFX.whe85(); setG("wld", row85(thx85("morning", "eat"), TIM82, 0)); }); say68("d1", "word", function () { SFX.ding(); add22(wrd85(1, 300, 44)); }); H9("d1", 1500); }],
        ["d2", "When is lunch? At noon! Noon is a time, too.", "什么时候吃午饭？中午！中午也是时间。", function () { sc33({ w: row85(thx85("morning"), TIM82) }); say68("d2", "noon", function () { SFX.whe85(); setG("wld", row85(thx85("noon", "eat"), TIM82, 1)); }); H9("d2", 1300); }],
        CHS54("dq0", { n: 3, ans: 2, card: trio85(["noon", "morning", "night"]), ini: function () { sc33({ w: '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + R30(0, 0, 600, 330, 0, "#3A2140") + gAt(300, 128, 0.86, ber82("sit", { pj: 1, night: 1 })) + "</svg>" }); }, en: "When is bedtime? Tap the right sky!", zh: "什么时候睡觉？点一点天空！", ok: "Yes! At night! Good night, Bear!", okzh: "答对了！晚安，小熊！", nos: [["dq0no0", "This is noon. The sun is high. We eat lunch at noon.", "这是中午，太阳高高的，该吃午饭。"], ["dq0no1", "This is the morning. The sun comes up, and we get up.", "这是早上，太阳出来，该起床了。"], null], hint: HT85, done: function (k) { sc33({ w: thx85("night", "sleep") }); H9(k, 1300); } }),
        ["d3", "Now a picnic! It is at the park, at noon. Bear comes at noon. But oh no! Bear is at the school!", "野餐在公园，时间是中午。小熊中午来了，可是跑到了学校！", function () { sc33({ w: thx85("noon", "pic") }); say68("d3", "Bear", function () { SFX.whoosh(); setG("wld", thx85("noon", "lost")); }); H9("d3", 1200); }],
        ["d4", "Nobody is here! A picnic has a place and a time. A party, too!", "又没有人！野餐和派对都要有地方，也要有时间。", function () { sc33({ w: thx85("noon", "lost") }); say68("d4", "place", function () { SFX.pop(); setG("ui", '<g class="pop">' + gAt(152, 116, 1.05, pic82("park", 1, { c: C85[0] })) + "</g>"); }); say68("d4", "time", function () { add22('<g class="pop">' + gAt(290, 116, 1.05, pic82("noon", 1, { c: C85[1] })) + "</g>"); }); H9("d4", 1400); }]
      ]
    },
    { // 4 the station
      start: function () {},
      steps: [
        ["e0", "Bear helps at the station today. Where is the bus? Bear says: At night! Oh no!", "小熊今天在车站帮忙。车在哪里？小熊说：在晚上！", function () { sc33({ w: sta85("") }); say68("e0", "At", function () { add22(bub85("night")); }, 1); say68("e0", "Oh", function () { SFX.boing(); setG("wld", sta85("night")); }); H9("e0", 1500); }],
        CHS54("eq0", { n: 3, ans: 1, card: trio85(["night", "school", "shoe"]), ini: qbg85(0), en: "Where is the bus? Help Bear! Tap!", zh: "帮帮小熊！听一听，点一点！", ok: "Yes! The bus is at the school! A school is a place.", okzh: "答对了！学校是地方。", nos: [["eq0no0", "This is the night, a time. The word where asks about a place.", "这是晚上，是时间。where 问的是地方。"], null, ["eq0no2", "This is a shoe, a thing. The word where asks about a place.", "这是鞋子，是东西。where 问的是地方。"]], hint: HT85, done: function (k) { SFX.horn85(); sc33({ w: bus85() }); H9(k, 1200); } }),
        ["e1", "When is lunch? Bear says: At the school! And everybody runs!", "什么时候吃午饭？小熊说：在学校！大家都跑了！", function () { sc33({ w: sta85("") }); say68("e1", "At", function () { add22(bub85("school")); }); say68("e1", "And", function () { SFX.whoosh(); setG("ui", ""); setG("wld", sta85("bowls")); }); H9("e1", 1400); }],
        CHS54("eq1", { n: 3, ans: 0, card: trio85(["noon", "balloon", "store"]), ini: qbg85(1), en: "When is lunch? Help Bear! Tap!", zh: "帮帮小熊！听一听，点一点！", ok: "Yes! Lunch is at noon! Noon is a time.", okzh: "答对了！中午是时间。", nos: [null, ["eq1no1", "This is a balloon, a thing. The word when asks about a time.", "这是气球，是东西。when 问的是时间。"], ["eq1no2", "This is the store, a place. The word when asks about a time.", "这是商店，是地方。when 问的是时间。"]], hint: HT85, done: function (k) { sc33({ w: lun85() }); H9(k, 1200); } }),
        ["e2", "Do we want to know a place? We ask: where. Do we want to know a time? We ask: when. Where and when are question words.", "想知道地方，用 where；想知道时间，用 when。它们都是疑问词。", function () { sc33({ w: rul85(1, 1) }); say68("e2", "Do", function () { SFX.pop(); setG("wld", rul85(2, 2)); }, 2); say68("e2", "question", SFX.ding); H9("e2", 1700); }],
        TAP48("eq2", "Bear sits down. What is that? Look at the foot! Tap the foot!", "小熊坐下了。看它的脚！点一下！", "Tap the foot <small>点一下小脚</small>", function () { sc33({ w: fot85(0) }); }, zon48(303, 206, 160, 120), "The moon! And here is the park! The pictures of the card! They stick to the honey!", "是月亮！还有公园！卡片上的小图被蜂蜜粘住了！", function (k) { SFX.tada ? SFX.tada() : SFX.ding(); setG("wld", fot85(1)); say68(k, "pictures", function () { SFX.whoosh(); tw33(1300, function (u) { setG("wld", fly85(u)); }, function () { SFX.ding(); }); }); H9(k, 1700); })
      ]
    },
    { // 5 the card is whole, the poster, to the games
      start: function () {},
      steps: [
        ["f0", "Say it with me! Where is the party?", "跟我一起说！", function () { sc33({ w: say85(0) }); H9("f0", 9000); }],
        ["f1", "At the park! And now: When is the party?", "跟我一起说！", function () { sc33({ w: ful85(0) }); say68("f1", "And", function () { SFX.pop(); setG("wld", say85(1)); }); H9("f1", 9000); }],
        ["f2", "At night! The party is at the park, at night!", "派对在公园，在晚上！", function () { sc33({ w: ful85(1) }); say68("f2", "park", function () { SFX.pop(); setG("wld", ful85(0)); }); say68("f2", "night", function () { SFX.pop(); setG("wld", ful85(1)); }, 2); H9("f2", 1300); }],
        ["z1", "Where and when are question words. Where is the party? The word where asks about a place.", "where 和 when 是疑问词。where 用来问地方", lit33(1, "z1", {})],
        ["z2", "When is the party? The word when asks about a time.", "when 用来问时间", lit33(2, "z2", {})],
        ["z4", "The party is tonight! We must get ready! But who gives the party? Play the games and find out!", "派对就在今天晚上！快去准备！可是，是谁开的派对呢？去游戏里找答案吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: ful85() }); say68("z4", "But", function () { SFX.whoosh(); setG("wld", prk82("night", { eyes: 0 })); add22(qst72(262, 110)); }); at33("z4", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("z4", 1300); }]
      ]
    }
  ];
