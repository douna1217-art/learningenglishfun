  /* ===================== Level A: and, but, or, so ===================== */
  PINS = ["and", "but", "or", "so"];
  var SPK9 = { a2: "m", c1: "a", k1: "m" };
  var CLUE = { and: ["The word that adds one more is and.", "再加一个，用 and。"] };
  var S = [
    { // 0 the cake, the gap, the splash
      start: function () { stage9("", { far: 0.55 }); mo9(-40); board(false); },
      steps: [
        ["a1", "It is party time! Mo has a big cake for the party.", "派对时间到啦！Mo 有一个大蛋糕要送去派对。", function () { later(function () { carry(150, 1900); }, 500); }],
        ["a2", "Party Island is over there! I can jump! One, two, three!", "派对岛就在那边！我能跳过去！一、二、三！", function () {
          atW("a2", "island", function () { cls("far", "nod9"); }); ["one", "two"].forEach(function (w) { atW("a2", w, function () { cls("mo9", "trot"); cls("ckw", "sway7"); SFX.boing(); later(function () { cls("mo9", "trot", false); }, 380); }); });
          atW("a2", "three", function () { SFX.whoosh(); moTo(262, 150, 380); ckTo(320, 52, 420); later(function () { frogUp(346); moTo(292, 328, 420); ckTo(346, 264, 520); }, 420); later(function () { splash9(292, true); sparkle(346, 240); }, 860); });
        }],
        ["a3", "Splash! Phew! The frog saves the cake!", "扑通！呼！青蛙接住了蛋糕！", function () { mo9(292, 328); $("ck").style.transform = "translate(346px,264px)"; setG("dip", svg9("fg", 346, 304, frog(0, 0, 1.05))); atW("a3", "frog", function () { cls("fg", "nod9"); SFX.pop(); }); }],
        ["a4", "The bridges have lost their words. A <b>joining word</b> is a bridge between two sentences.", "桥上的词不见了。连接词就是两个句子之间的桥。", function () {
          clean(); act(kim(490, null, K9) + THINGAT("hat", 490, 143, 1.1)); mo9(150); atW("a4", "bridge", function () { plank(""); });
          atW("a4", "two", function () { bd("L", "Mo has a cake."); }); atW("a4", "sentences", function () { bd("R", "Kim has a hat."); });
        }],
        ["a6", "Today we learn four joining words, one by one. Let's take the cake to the party!", "今天我们学四个连接词，一个一个来。一起把蛋糕送去派对吧！", function () { clean(); act(""); mo9(150); PINS.forEach(function (w, i) { later(function () { demo9(105 + i * 130, w); }, wAt("a6", "four") + i * 330); }); atW("a6", "party", function () { carry(200, 900); }); }]
      ]
    },
    { // 1 and
      start: function () { stage9("", { far: 0.62 }); board(false); },
      steps: [
        ["b1m", "This word is <b>and</b>. And adds one more thing.", "这个词是 and，意思是“和、并且”，再加上一样东西。", function () { pins(0, "and"); means("and", "one more thing", "和 · 并且"); act(thing("t1", "balloon", 130, 180, 1.4)); atW("b1m", "one", function () { actAdd('<g class="pop">' + thing("t2", "balloon", 470, 180, 1.4) + "</g>"); SFX.pop(); }); hold9((DUR.b1m || 3000) + 900); }],
        ["b1", "Kim sings. Mia dances. <br>Kim sings, <b>and</b> Mia dances!", "Kim 唱歌。Mia 跳舞。Kim 唱歌，Mia 跳舞！", function () {
          clean(); pins(0, "and"); act(""); atW("b1", "kim", function () { act(kim(150, null, K9) + notes(150)); bd("L", "Kim sings."); SFX.tune(); });
          atW("b1", "mia", function () { actAdd(moving("sway7", mia(480, null, K9))); bd("R", "Mia dances."); });
          atW("b1", "and", function () { bd("L", "Kim sings,"); plank("and"); later(function () { walk9("kim", 390, 1700); }, 700); }, 1, -250); hold9((DUR.b1 || 4000) + 1500);
        }],
        EX("b2", "and", { L: "The dog runs", R: "the cat runs, too", pl: "dogrun", pr: "catrun", zh: "小狗在跑。小猫也在跑！小狗在跑，小猫也在跑。" }),
        EX("b3", "and", { L: "Ben has a ball", R: "Mia has a kite", pl: "benball", pr: "miakite", zh: "Ben 有一个球。Mia 有一个风筝。Ben 有一个球，Mia 有一个风筝。" }),
        PE("bq1", "and", { say: "Your turn!", L: "Kim has a cat", pl: "kimcatonly", pics: 1, opts: [["Kim has a cat", "kimcatonly"], ["Ben has a dog", "bendog"]], ans: 1, zh: "轮到你了！Kim 有一只猫，还有____。", ok: "对！Kim 有一只猫，Ben 有一只狗。", no: ["That is the same thing again! And adds one more thing.", "那是同一句话！and 要再加一件新的事。"] }),
        PE("bq2", "and", { L: "The bird can fly", pl: "birdfly", opts: [["it can sing, too", "birdsing"], ["it can not fly", "birdnofly"]], ans: 0, zh: "小鸟会飞，而且____。", ok: "对！小鸟会飞，而且还会唱歌。", no: ["Look, the bird can fly! And adds one more thing.", "你看，小鸟明明会飞！and 要再加一件事。"] }),
        PW("bq3", "and", ["hat", "and"], { say: "Fix the bridge for Mo!", L: "The dog jumps", R: "the cat jumps, too", html: moving("hopr", dog("dg0", 170, GY, 0.8)) + moving("hopr", kitten("kt1", 490, GY, 0.95), 0.2), zh: "帮 Mo 把桥修好！小狗在跳，____小猫也在跳。", ok: "对！小狗在跳，小猫也在跳。", no: ["Hat is not a joining word! Which word adds one more?", "hat 是帽子，不是连接词！哪个词表示“再加一个”？"] }),
        MEM("bz", "and", "<b>And</b>? One more!", "看到 and？再加一个！")
      ]
    },
    { // 2 but
      start: function () { stage9("", { far: 0.68 }); pins(1); },
      steps: [
        ["c0m", "This word is <b>but</b>. But tells something different: a surprise!", "这个词是 but，意思是“但是”，后面说的和你想的不一样！", function () { pins(1, "but"); means("but", "something different, a surprise!", "但是"); act(gift("gf", 470)); atW("c0m", "surprise", function () { cls("gf", "shk9"); SFX.boing(); }); hold9((DUR.c0m || 3000) + 900); }],
        ["c2", "The dog is small. What is in the box? <br>The dog is small, <b>but</b> it is strong!", "这只狗很小。盒子里是什么？这只狗很小，但是它很强壮！", function () {
          clean(); pins(1, "but"); act(dog("dg0", 150, GY, 0.6) + gift("gf", 480)); bd("L", "The dog is small."); atW("c2", "box", function () { cls("gf", "shk9"); SFX.squeak(); });
          atW("c2", "but", function () { bd("L", "The dog is small,"); plank("but"); later(function () { moveTo("dg0", 480, GY, 0.6, 900); }, 380); }, 1, -250);
          atW("c2", "strong", function () { rm("gf"); puff(480, 210); moveTo("dg0", 480, GY, 0.6, 1); actAdd(svg9("bb9", 480, 158, '<circle r="50" fill="#E5533D" stroke="#9A2A1A" stroke-width="3"/><path d="M-49 -6 Q0 10 49 -6 L49 8 Q0 24 -49 8Z" fill="#fff"/>')); cls("bb9", "trot"); bd("R", "it is strong!"); SFX.cheer(); }, 1, 150); hold9((DUR.c2 || 5000) + 2000);
        }],
        EX("c3", "but", { L: "It is cold", R: "Ben eats ice cream", end: "!", pl: "snowy", pr: "benice", zh: "天很冷。Ben 在吃冰淇淋！天很冷，但是 Ben 在吃冰淇淋！" }),
        EX("c4", "but", { L: "Mo is little", R: "the cake is big", end: "!", pl: "mosmall", pr: "mocake", zh: "Mo 很小。蛋糕很大！Mo 很小，但是蛋糕很大！" }),
        PE("cq1", "but", { say: "Find the surprise!", L: "Ben is tired", pl: "bentired", pics: 1, opts: [["he dances", "bendance"], ["he sleeps", "bensleep"]], ans: 0, yes: "What a surprise!", zh: "找出意想不到的那一个！Ben 很累，但是____。", ok: "真没想到！Ben 很累，但是他在跳舞！", no: ["Tired boys sleep. That is no surprise!", "累了当然会睡觉，这不奇怪呀！"] }),
        PE("cq2", "but", { L: "The box is big", pl: "bigbox", opts: [["it is heavy", "heavybox"], ["it is light", "lightbox"]], ans: 1, yes: "Wow!", zh: "盒子很大，但是____。", ok: "哇！盒子很大，但是它很轻！", no: ["Big boxes are often heavy. That is no surprise!", "大盒子常常很重，这不奇怪呀！"] }),
        PW("cq3", "but", ["and", "but"], { L: "The bird can fly", R: "the dog can not fly", html: '<g class="fl">' + bird("bd0", 160, 150) + "</g>" + dog("dg0", 490, GY, 0.9), zh: "小鸟会飞，____小狗不会飞。", ok: "对！小鸟会飞，但是小狗不会飞。", no: ["The bird can fly. The dog is different! Which word tells something different?", "小鸟会飞，小狗不一样！哪个词表示“不一样”？"], doit: function () { later(function () { moveTo("dg0", 500, 165, 0.9, 500); SFX.boing(); later(function () { moveTo("dg0", 510, GY, 0.9, 260); later(function () { SFX.splat(); puff(510, GY - 4); }, 270); }, 620); }, 1800); } }),
        MEM("cz", "but", "<b>But</b>? A surprise!", "看到 but？想不到！")
      ]
    },
    { // 3 and or but? then a rest
      start: function () { stage9("", { far: 0.78 }); pins(2); },
      steps: [
        ["d0", "<b>And</b>, or <b>but</b>? One more, or a surprise? Let's fix three bridges!", "用 and 还是 but？是“再加一个”，还是“想不到”？我们来修三座桥！", function () { clean(); act(""); mo9(150); pins(2); atW("d0", "and", function () { demo9(200, "and"); }); atW("d0", "but", function () { demo9(400, "but"); }); hold9((DUR.d0 || 5000) + 600); }],
        PW("dq1", "and", ["but", "and"], { n: 2, L: "Ben runs", R: "Mia runs, too", pl: "benrun", pr: "miarun", zh: "Ben 在跑，____ Mia 也在跑。", ok: "对！Ben 在跑，Mia 也在跑。", no: ["Ben runs. One more child runs! Which word adds one more?", "Ben 在跑，又多了一个小朋友在跑！哪个词表示“再加一个”？"] }),
        PW("dq2", "but", ["and", "but"], { n: 2, L: "It is cold", R: "Kim swims in the pool", end: "!", pl: "snowy", pr: "coldpool", zh: "天很冷，____ Kim 在池子里游泳！", ok: "对！天很冷，但是 Kim 在池子里游泳！", no: ["Swimming on a cold day? What a surprise! Which word tells a surprise?", "这么冷还游泳？真没想到！哪个词表示“想不到”？"] }),
        PW("dq3", "and", ["and", "but"], { n: 2, L: "Kim has a kite", R: "Mia has a kite, too", html: kim(150, null, K9) + kite(190, 130, 170, 190) + mia(480, null, K9) + kite(530, 124, 500, 190), zh: "Kim 有一个风筝，____ Mia 也有一个风筝。", ok: "对！Kim 有一个风筝，Mia 也有一个风筝。", no: ["Kim has a kite. Mia has one, too. Which word adds one more?", "Kim 有风筝，Mia 也有。哪个词表示“再加一个”？"], doit: function () { hop("kim"); hop("mia"); } }),
        REST("dr", "Two words done! Take a rest. You can go on now, or come back tomorrow.", "两个词学会啦！休息一下吧。可以现在继续，也可以明天再来。")
      ]
    },
    { // 4 or
      start: function () { stage9("", { far: 0.86 }); pins(2); },
      steps: [
        ["c1m", "This word is <b>or</b>. Or gives a choice. Pick one!", "这个词是 or，意思是“或者”，让你选一个！", function () { pins(2, "or"); means("or", "a choice: pick one!", "或者 · 还是"); act(thing("t1", "apple", 130, 190, 1.8) + svg9("t2", 470, 214, cakeIn(), 1.4)); atW("c1m", "pick", function () { cls("t1", "nod9"); later(function () { cls("t2", "nod9"); }, 350); }); hold9((DUR.c1m || 3000) + 900); }],
        ["c1", "We can swim, <b>or</b> we can play ball. You choose! Tap one island.", "我们可以游泳，或者可以玩球。你来选！点一个岛。", function () {
          clean(); pins(2, "or"); act(pool9(170) + ball("bl", 520, GY - 12) + kids9(276, 324, 0.78)); plank("or", true); bds("", ""); tapIslands("We can swim,", "we can play ball.", "You choose! Tap an island <small>你来选！点一个岛</small>");
        }, { opts: ["wecanswim", "wecanplayball"], free: true, ans: 0, oks: [["c1s", "You pick swimming. Splash, splash!", "你选了游泳。扑通，扑通！"], ["c1p", "You pick the ball. Kick, kick!", "你选了玩球。踢呀，踢呀！"]], after: function (g, l) {
          SFX.ding(); var a = l === "wecanswim", X = a ? [150, 196] : [420, 466]; ["kim", "ben"].forEach(function (id, i) { cls(id, "walking"); moveTo(id, X[i], GY, 0.78, 800); });
          later(function () {
            if (a) { act(moving("hopr", kim(150, null, 0.7)) + moving("hopr", ben(192, null, 0.7), 0.25) + poolFront(170) + ball("bl", 520, GY - 12)); [0, 700, 1400].forEach(function (t) { later(function () { SFX.splash(); fx('<g transform="translate(170 226)">' + [-40, -15, 15, 40].map(function (r) { return '<g transform="rotate(' + r + ')"><path class="spl9" d="M0 -12 q-7 11 0 16 q7 -5 0 -16Z" fill="#8FD0FF" stroke="#2F86D6" stroke-width="2"/></g>'; }).join("") + "</g>"); }, t); }); }
            else { act(pool9(170) + kids9(410, 560, 0.86) + ball("bl", 440, GY - 12)); [0, 1, 2].forEach(function (i) { later(function () { cls(i % 2 ? "ben" : "kim", "kicking"); SFX.boing(); moveTo("bl", i % 2 ? 440 : 530, GY - 12, 0, 500); later(function () { cls(i % 2 ? "ben" : "kim", "kicking", false); }, 600); }, i * 750); }); }
          }, 850); return 700;
        } }],
        EX("e2", "or", { L: "Do you want an apple", R: "do you want a cake", end: "?", q: 1, pl: "apple", pr: "cake", zh: "你想要苹果吗？你想要蛋糕吗？你想要苹果，还是想要蛋糕？" }),
        EX("e3", "or", { L: "Is it a cat", R: "is it a dog", end: "?", q: 1, pl: "iscat", pr: "isdog", zh: "它是猫吗？它是狗吗？它是一只猫，还是一只狗？" }),
        PE("eq1", "or", { say: "Give a choice!", L: "We can walk", pl: "walk", pics: 1, opts: [["we can walk", "walk"], ["we can run", "runkids"]], ans: 1, zh: "给出一个选择！我们可以走路，或者____。", ok: "对！我们可以走路，或者可以跑步。", no: ["Walk, or walk? That is no choice!", "走路，或者走路？这没得选呀！"] }),
        PE("eq2", "or", { L: "You can wear the red hat", pl: "redhat", opts: [["you can wear the blue hat", "bluehat"], ["the hat is red", "redhat"]], ans: 0, zh: "你可以戴红帽子，或者____。", ok: "对！你可以戴红帽子，或者可以戴蓝帽子。", no: ["That is only one hat! Or needs two things to pick from.", "那只有一顶帽子！or 要有两样东西可以选。"] }),
        PW("eq3", "or", ["but", "or"], { L: "Do you want milk", R: "do you want juice", end: "?", pl: "milk", pr: "juice", zh: "你想要牛奶，____想要果汁？", ok: "对！你想要牛奶，还是想要果汁？", no: ["Milk? Juice? You pick one! Which word gives a choice?", "牛奶？果汁？你来选一个！哪个词表示选择？"] }),
        MEM("ez", "or", "<b>Or</b>? Pick one!", "看到 or？选一个！")
      ]
    },
    { // 5 so
      start: function () { stage9("", { far: 0.94 }); pins(3); },
      steps: [
        ["d1m", "This word is <b>so</b>. So tells what happens next.", "这个词是 so，意思是“所以”，告诉我们接下来发生什么。", function () { pins(3, "so"); means("so", "what happens next", "所以"); act(arrowAt(300, 186, C4[0])); hold9((DUR.d1m || 3000) + 900); }],
        ["d1", "It rains. What happens next? <br>It rains, <b>so</b> Kim opens her umbrella.", "下雨了。接下来呢？下雨了，所以 Kim 打开雨伞。", function () {
          clean(); pins(3, "so"); sky9(1); act(rainCloud(160) + rain9(400, 580, 60) + kim(170, null, K9)); bd("L", "It rains."); SFX.splash();
          atW("d1", "so", function () { bd("L", "It rains,"); plank("so"); arrow9("what happens next", C4[0]); later(function () { walk9("kim", 480, 1100); }, 350); }, 1, -250);
          atW("d1", "opens", function () { bd("R", "Kim opens her umbrella."); later(function () { actAdd(umb(480)); SFX.pop(); }, 350); }); hold9((DUR.d1 || 5000) + 1500);
        }],
        EX("f2", "so", { L: "The room is dark", R: "Ben turns on the light", pl: "darkroom", pr: "lighton", zh: "房间很黑。Ben 打开了灯。房间很黑，所以 Ben 打开了灯。" }),
        EX("f3", "so", { L: "The dog is dirty", R: "Ben washes the dog", pl: "dogmud", pr: "wash", zh: "小狗很脏。Ben 给小狗洗澡。小狗很脏，所以 Ben 给它洗澡。" }),
        PE("fq1", "so", { say: "What happens next?", L: "Mia is thirsty", pl: "thirsty", pics: 1, opts: [["she drinks water", "drink"], ["she eats sand", "eatsand"]], ans: 0, zh: "接下来呢？Mia 口渴了，所以____。", ok: "对！Mia 口渴了，所以她喝水。", no: ["Yuck! Sand does not help! Mia is thirsty.", "呸呸！吃沙子可不解渴！Mia 口渴了。"] }),
        PE("fq2", "so", { L: "It is cold", pl: "snowy", opts: [["Ben goes for a swim", "coldswim"], ["Ben puts on a coat", "bencoat"]], ans: 1, zh: "天很冷，所以____。", ok: "对！天很冷，所以 Ben 穿上外套。", no: ["Brrr! That is too cold! It is cold. What does Ben do next?", "好冷！天这么冷，Ben 接下来应该怎么做？"] }),
        PW("fq3", "so", ["or", "so"], { L: "The sun is hot", R: "the ice cream melts", html: sun9(150, 100, 0.95) + ben(490, null, K9) + ice(518, 176), yes: "Yes! * Poor Ben!", zh: "太阳很热，____冰淇淋化了。", ok: "对！太阳很热，所以冰淇淋化了。可怜的 Ben！", no: ["The sun is hot. What happens next? The ice cream melts! Which word tells what happens next?", "太阳很热，接下来呢？冰淇淋化了！哪个词表示“接下来的结果”？"], doit: function () { melt9(); } }),
        MEM("fz", "so", "<b>So</b>? This happens next!", "看到 so？接下来就会这样！")
      ]
    },
    { // 6 or, or so? then: what are they called
      start: function () { stage9("", { far: 1.02 }); pins(4); },
      steps: [
        ["g0", "A choice, or what happens next? Let's fix three more bridges!", "是“选一个”，还是“接下来会怎样”？我们再修三座桥！", function () { clean(); act(""); mo9(150); pins(4); atW("g0", "choice", function () { demo9(200, "or"); }); atW("g0", "next", function () { demo9(400, "so"); }); hold9((DUR.g0 || 5000) + 600); }],
        PW("gq1", "so", ["or", "so"], { n: 4, L: "Ben is hungry", R: "he eats an apple", pl: "benhungry", pr: "beneat", zh: "Ben 饿了，____他吃了一个苹果。", ok: "对！Ben 饿了，所以他吃了一个苹果。", no: ["Ben is hungry. What happens next? Which word tells what happens next?", "Ben 饿了，接下来呢？哪个词表示“接下来的结果”？"] }),
        PW("gq2", "or", ["so", "or"], { n: 4, L: "Is it a bird", R: "is it a kite", end: "?", yes: "Yes! A bird, <b>or</b> a kite? No! It is a flying frog!", html: '<g class="fl"><g transform="translate(300 156)"><g id="ff">' + flyFrog() + "</g></g></g>" + svg9("cv", 300, 172, cloud9(0, 6, 1.5)) + ben(180, null, 0.72) + bubb9(172, 116, bird("", 0, 6).replace('id=""', ""), 26) + kim(480, null, 0.8) + bubb9(530, 126, '<g transform="scale(.68) translate(0 -8)">' + THING.kite + "</g>", 32), zh: "它是一只鸟，____一个风筝？", ok: "对！是鸟，还是风筝？都不是！是一只会飞的青蛙！", no: ["A bird? A kite? We pick one. Which word gives a choice?", "是鸟？是风筝？要选一个。哪个词表示选择？"], doit: function () { later(function () { moveTo("cv", 780, 60, 1, 1500); SFX.whoosh(); }, 2300); } }),
        PW("gq3", "so", ["so", "or"], { n: 4, L: "The balloon pops", R: "Mia is sad", pl: "balloonpop", pr: "miasad", zh: "气球破了，____ Mia 很难过。", ok: "对！气球破了，所以 Mia 很难过。", no: ["The balloon pops. What happens next? Mia is sad! Which word tells what happens next?", "气球破了，接下来呢？Mia 很难过！哪个词表示“接下来的结果”？"] }),
        ["h1", "You can use <b>and</b>, <b>but</b>, <b>or</b>, <b>so</b>! They have a name: <b>coordinating conjunctions</b>.", "你会用 and, but, or, so 啦！它们有一个名字，叫“并列连词”。", function () { clean(); board(false); act(""); setG("ui", team9(300, "coordinating conjunctions", "并列连词", PINS)); PINS.forEach(function (w) { atW("h1", w, function () { cls("tm_" + w, "nod9"); SFX.pop(); }); }); hold9((DUR.h1 || 5000) + 800); }],
        ["h2", "Kim sings. Mia dances. Each one can stand alone. Add a <b>comma</b>, and join them!", "Kim 唱歌。Mia 跳舞。每个句子都能独立。加一个逗号，再把它们连起来！", function () {
          clean(); act(kim(150, null, K9) + moving("sway7", mia(480, null, K9))); atW("h2", "kim", function () { bd("L", "Kim sings."); cls("iL", "nod9"); actAdd(notes(150)); }); atW("h2", "mia", function () { bd("R", "Mia dances."); cls("iR", "nod9"); });
          atW("h2", "comma", function () { bd("L", 'Kim sings<tspan fill="#E5533D" font-size="38" font-weight="800">,</tspan>'); SFX.ding(); }); atW("h2", "join", function () { plank("and"); }, 1, -200); hold9((DUR.h2 || 5000) + 900);
        }],
        ["hq1", "Where does the comma go? Pick the right one!", "逗号放在哪里？选出对的那一句！", function () { clean(); act(kim(150, null, K9) + notes(150) + moving("sway7", mia(480, null, K9))); bds("Kim sings", "Mia dances."); plank("and", true); },
          { opts: ["Kim sings and, Mia dances.", "Kim sings, and Mia dances."], ans: 1, ok: ["hq1ok", "Yes! The comma goes before the joining word.", "对！逗号放在连接词的前面。"], no: ["hq1no", "Look again! First the comma, then the joining word. Try again!", "再看看！先写逗号，再写连接词。再试一次！"], after: function (g) { if (!g) { SFX.buzz(); return 200; } SFX.ding(); bd("L", 'Kim sings<tspan fill="#E5533D" font-size="38" font-weight="800">,</tspan>'); sparkle(225, 270); return 300; } }]
      ]
    },
    { // 7 five bridges, then the party
      start: function () { stage9("", { far: 1.15 }); board(false); flags9(0); mo9(150); },
      steps: [
        ["i1", "Five broken bridges, and then the party! Raise five flags!", "还有五座断桥，就到派对啦！升起五面旗子！", function () { clean(); act(""); flags9(0); mo9(150); atW("i1", "five", function () { flags9(5); SFX.chime(); later(function () { flags9(0); }, 1100); }, 2); }],
        PW("iq1", "and", ["or", "and", "but"], { fl: 0, L: "Kim sings", R: "the bird sings, too", yes: "Yes! * One flag!", pl: "kimsing", pr: "birdsing", zh: "Kim 在唱歌，____小鸟也在唱歌。", ok: "对！Kim 在唱歌，小鸟也在唱歌。第一面旗子！", no: ["Kim sings. The bird sings, too. Which word adds one more?", "Kim 在唱，小鸟也在唱。哪个词表示“再加一个”？"] }),
        PW("iq2", "so", ["or", "but", "so"], { fl: 1, L: "The dog is hungry", R: "it eats a bone", yes: "Yes! * Two flags!", pl: "doghungry", pr: "dogbone", zh: "小狗饿了，____它啃了一根骨头。", ok: "对！小狗饿了，所以它啃了一根骨头。两面旗子！", no: ["The dog is hungry. What happens next? Which word tells what happens next?", "小狗饿了，接下来呢？哪个词表示“接下来的结果”？"] }),
        PW("iq3", "but", ["so", "but", "or"], { fl: 2, L: "The dog has a crown", R: "it is not a king", end: "!", yes: "Yes! * Three flags!", pl: "dogking", pr: "notking", zh: "小狗有一顶王冠，____它不是国王！", ok: "对！小狗有一顶王冠，但是它不是国王！三面旗子！", no: ["A crown on a dog? What a surprise! Which word tells a surprise?", "小狗戴王冠，却不是国王？真没想到！哪个词表示“想不到”？"] }),
        PW("iq4", "or", ["so", "or", "but"], { fl: 3, L: "We can take the boat", R: "we can take the bus", yes: "Yes! * Four flags!", pl: "boat", pr: "bus", zh: "我们可以坐船，____可以坐公共汽车。", ok: "对！我们可以坐船，或者可以坐公共汽车。四面旗子！", no: ["The boat? The bus? We pick one! Which word gives a choice?", "坐船？坐车？要选一个！哪个词表示选择？"] }),
        PW("iq5", "so", ["or", "so", "but"], { fl: 4, L: "Mo sneezes", R: "the tower falls", yes: "Yes! * Ah, ah, achoo! Five flags!", html: '<g transform="translate(60 0)">' + '<g transform="translate(100 ' + (GY - 30) + ') scale(.7)">' + flowerBig(0, 0) + "</g></g>" + kim(560, null, 0.8) + towerR(478), zh: "Mo 打喷嚏了，____积木塔倒了。", ok: "对！Mo 打喷嚏了，所以积木塔倒了。啊，啊，啊嚏！五面旗子！", no: ["Mo sneezes. What happens next? The tower falls! Which word tells what happens next?", "Mo 打喷嚏，接下来呢？塔倒了！哪个词表示“接下来的结果”？"], doit: function () { atW("iq5ok", "achoo", function () { SFX.achoo(); cls("mo9", "trot"); later(towerDown, 200); later(function () { cls("mo9", "trot", false); }, 500); }, 1, 600); } }),
        ["k1", "The party! I am wet, <b>but</b> the cake is safe!", "派对到啦！我湿透了，但是蛋糕没事！", function () { party9(); mo9(150); atW("k1", "wet", function () { bd("L", "I am wet,"); fx("<g>" + drops(150, 214) + "</g>"); }); atW("k1", "but", function () { plank("but"); later(function () { carry(400, 1100); }, 350); }, 1, -250); atW("k1", "cake", function () { bd("R", "the cake is safe!"); }); }],
        ["k2", "The cake is here, <b>so</b> everyone is happy! Hooray for Mo, and hooray for you!", "蛋糕来啦，所以大家都很开心！Mo 真棒，你也真棒！", function () {
          clean(); party9(true); mo9(400); bd("L", "The cake is here,"); atW("k2", "so", function () { plank("so"); ckTo(516, GY - 34, 400); }, 1, -250); atW("k2", "everyone", function () { bd("R", "everyone is happy!"); });
          atW("k2", "hooray", function () { SFX.cheer(); confetti7(); hop("mo9"); setG("dip", svg9("fg", 300, GY, moving("hopr", frog(0, 0, 1, true)))); SFX.boing(); later(function () { SFX.tune(); fireworks(); }, 500); }); hold9((DUR.k2 || 6000) + 1500);
        }]
      ]
    },
    { // 8 the bridge map
      start: function () { document.body.classList.add("posterMode"); show('<div class="poster map9" id="poster"></div>'); },
      steps: [
        ["z1", "Here is <b>Bolt's bridge map</b>!", "这是 Bolt 的单词桥地图！", function () { map9("coordinating conjunctions · each half can stand alone · use a comma", "并列连词", [["and", "和 · 并且", "one more thing", "Ben has a ball, <b>and</b> Mia has a kite."], ["but", "但是", "something different, a surprise", "The dog is small, <b>but</b> it is strong."], ["or", "或者 · 还是", "a choice: pick one", "We can swim, <b>or</b> we can play ball."], ["so", "所以", "what happens next", "It rains, <b>so</b> Kim opens her umbrella."]]); }],
        ["z2", "And adds one more thing. Ben has a ball, and Mia has a kite.", "and：再加一个。Ben 有一个球，Mia 有一个风筝。", lit9("and")],
        ["z3", "But tells something different, a surprise. The dog is small, but it is strong.", "but：不一样、想不到。这只狗很小，但是它很强壮。", lit9("but")],
        ["z4", "Or gives a choice. We can swim, or we can play ball.", "or：选一个。我们可以游泳，或者可以玩球。", lit9("or")],
        ["z5", "So tells what happens next. It rains, so Kim opens her umbrella.", "so：接下来发生什么。下雨了，所以 Kim 打开雨伞。", lit9("so")],
        ["z9", "Now you can build four word bridges! Let's go play!", "现在你会搭四种单词桥了！我们去玩游戏吧！", function () { SFX.whoosh(); saveAt(0); later(SFX.ding, 400); }]
      ]
    }
  ];
