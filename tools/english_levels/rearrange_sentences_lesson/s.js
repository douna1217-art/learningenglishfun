  /* ===================== The Mixed-Up Map: rearranging sentences ===================== */
  var XL13 = {
    j0: ["j0", "You said the monkey. Good guess! But look, it was the parrot!", "你猜的是猴子。猜得有道理！不过你看，是鹦鹉！"],
    j1: ["j1", "You said the cat. Good guess! But look, it was the parrot!", "你猜的是小猫。猜得有道理！不过你看，是鹦鹉！"],
    j2: ["j2", "You said the parrot. You were right! Great detective work!", "你猜的是鹦鹉。你猜对了！真是个好侦探！"],
    j3: ["j3", "Look, it was the parrot!", "看，是鹦鹉！"]
  }, SPK9 = { i1: "p" };
  "a0 aq1 aq1ok b4 c2 cq2 cq2ok cq3 d3 drg e1 gq1 gq1ok i2 iq2ok z6".split(" ").forEach(function (k) { SPK9[k] = "m"; });
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.5); }
  var W21 = who21;
  function act21(v, a, b, x, s) { return gAt(x || 320, 316, s || 1.12, do21(v, W21(a), W21(b))); }
  function duo21(id, x, y, c) { return '<g class="sng19" style="animation-delay:-' + (x % 5) * 0.1 + 's">' + gAt(x, y, c || 0.95, duck18({})) + "</g>" + '<g transform="translate(' + x + " " + y + ') scale(.62)">' + wav20(0, 2) + "</g>"; }
  function ducks21() { return duo21("k", 262, 236) + duo21("k", 480, 246) + duo21("k", 372, 292, 1.1); }
  function crabs21() { return [212, 305, 398].map(function (x, i) { return gAt(x, 314, 0.95, '<g class="dnc19" style="animation-delay:-' + i * 0.23 + 's">' + crab21({ arm: "up" }) + "</g>"); }).join("") + note19(262, 206, "#8C5BD9", 1.2) + note19(356, 196, "#E5533D", 1.2); }
  function fishes21() { return [[262, 250, ""], [380, 276, " b"], [496, 244, " c"]].map(function (p) { return gAt(p[0], p[1], 0.8, '<g class="jf21' + p[2] + '">' + fish21({}) + "</g>") + '<g transform="translate(' + p[0] + " " + (p[1] + 14) + ') scale(.72)">' + wav20(0, 0) + "</g>"; }).join(""); }
  function kim21() { return gAt(310, 314, 1.35, who17("Kim", {}) + gAt(0, -38, 1, book20())); }
  // the blocks of each sentence
  var B1 = [["kicks", "act"], ["Ben", "who"], ["the ball", "act"]], B2 = [["catches", "act"], ["a fish", "act"], ["the cat", "who"]], B3 = [["the dog", "who"], ["chases", "act"], ["the cat", "to"]], B3b = [["the dog", "to"], ["chases", "act"], ["the cat", "who"]],
    B4 = [["the parrot", "who"], ["follows", "act"], ["the monkey", "to"]], B4b = [["the parrot", "to"], ["follows", "act"], ["the monkey", "who"]], B5 = [["we", "who"], ["sail", "act"], ["today", "when"]], B6 = [["Kim", "who"], ["reads", "act"], ["at night", "when"]],
    B7 = [["the ducks", "who"], ["swim", "act"], ["in the rain", "where"]], B8 = [["the crabs", "who"], ["dance", "act"], ["on the ship", "where"]], B9 = [["somebody", "who"], ["sings", "act"], ["at night", "when"]], B10 = [["the fish", "who"], ["jump", "act"], ["in the sea", "where"]], B11 = [["the treasure", "act"], ["sits on", "act"], ["the parrot", "who"]];
  var N3 = [0, 1, 2], FR = [2, 0, 1];
  function song21() { return note19(476, 222, "#FFD84D", 1.3) + note19(500, 182, "#FF9CC4", 1.2) + note19(576, 176, "#8FE3FF", 1.3); }
  // a wrong order: which explanation? who: the block that must be first
  function why21(who, thing, act) { return function (o) { if (o[0] === thing && o[2] === who) return { n: 2, act: act }; return { n: o[0] === who ? 1 : 0 }; }; }

  var S = [
    { // 0 the map
      start: function () {},
      steps: [
        ["a0", "Good morning, sailors! Here is our treasure map!", "早上好，水手们！这是我们的藏宝图！", function () { deck21({ cast: gAt(108, 324, 1.5, '<g id="moH"></g>') + moL21(108, 324, 1.05) + prof(196, 324, 0.72) + gAt(262, 322, 1.1, W21("Ben", 1)("wave", "")) + sit21(530, 320, 0.76), act: gAt(350, 112, 0.94, map21("mp", 3)) }); SFX.tune(); H9("a0", 300); }],
        ["a1", "Oh no! The words are all mixed up, and the map is in pieces!", "糟糕！词全都乱了，地图也碎成了几块！", function () { deck21({ act: gAt(318, 122, 1.02, map21("mp", 3)) }); atW("a1", "words", function () { setG("ui", mess21()); SFX.boing(); }); atW("a1", "pieces", function () { ["mp0", "mp1", "mp2"].forEach(function (i) { cls(i, "on", false); }); setG("fx", ""); fx(poof20(318, 122, 2.2)); SFX.poof(); }); H9("a1", 700); }],
        ["a2", "This ship is magic. When we say a sentence, it comes true! <b>Mo jumps.</b>", "这艘船有魔法。我们说出一个句子，它就会变成真的！Mo jumps. Mo 跳起来了。", function () { deck21({ cast: '<g id="moJ">' + moL21(300, 318, 1.25) + "</g>" + prof(122, 324, 0.56) + gAt(128, 290, 0.5, wheel21("whl")) + sit21(530, 320, 0.76) }); atW("a2", "sentence", function () { setG("sb", rw21(["Mo jumps."], null, { fs: 34 })); SFX.pop(); }); atW("a2", "mo", function () { cls("moJ", "jmp19"); SFX.boing(); cls("b0", "glo20"); later(SFX.boing, 620); }); H9("a2", 1200); }],
        VOTE21("aq1", "Who mixed up our map? The monkey, the cat, or the parrot?", "是谁弄乱了我们的地图？猴子、小猫，还是鹦鹉？", 0, "Good guess! Let's look for clues!", "猜得不错！我们来找线索吧！")
      ]
    },
    { // 1 first who, then what they do
      start: function () {},
      steps: [
        ["b0", "Ben is stuck! His words are in the wrong order!", "Ben 动不了了！他的词，词序不对！", function () { deck21({ grp: ben21("", "o") }); setG("sb", rw21(["kicks", "Ben", "the ball"], null, {})); var R = ROW21; N3.forEach(function (i) { cls("b" + i, "shk21"); }); later(function () { SFX.boing(); N3.forEach(function (i) { cls("b" + i, "shk21", false); put21("b" + i, R.P[i].x + (i - 1) * 40, 96 + (i === 1 ? 34 : 0), 260); }); }, 700); H9("b0", 600); }],
        ["b1", "In a sentence, first say who: <b>Mo</b>. Then say what they do: <b>jumps</b>.", "在句子里，先说“谁”：Mo。再说“做什么”：jumps，跳。", function () { deck21({ cast: '<g id="moJ">' + moL21(300, 320, 1.1) + "</g>" + prof(122, 324, 0.56) + gAt(128, 290, 0.5, wheel21("whl")) + sit21(530, 320, 0.76) }); two1(["Mo", "jumps."], ["", ""]); atW("b1", "who", function () { two1(["Mo", "jumps."], ["who", ""]); addLb21(0, 0, "who"); }); light20("b1", { b0: "mo", b1: "jumps" }); atW("b1", "what", function () { two1(["Mo", "jumps."], ["who", "act"]); addLb21(1, 1, "act"); }); atW("b1", "jumps", function () { cls("moJ", "jmp19"); SFX.boing(); }); H9("b1", 1300); }],
        ["b2", "<b>The dog dances.</b> Who? <b>The dog.</b> What does the dog do? <b>It dances.</b>", "The dog dances. 狗在跳舞。谁？The dog，狗。狗做什么？It dances. 它在跳舞。", function () { deck21({ grp: gAt(310, 316, 1.3, '<g class="dnc19">' + W21("dog")("up", "") + "</g>") + note19(236, 200, "#8C5BD9", 1.3) + note19(384, 190, "#E5533D", 1.3) }); two1(["The dog", "dances."], ["", ""]); atW("b2", "who", function () { two1(["The dog", "dances."], ["who", ""]); addLb21(0, 0, "who"); cls("b0", "glo20"); }); atW("b2", "what", function () { two1(["The dog", "dances."], ["who", "act"]); addLb21(1, 1, "act"); cls("b1", "glo20"); }); H9("b2", 1200); }],
        TAP21("bqa", "<b>The cat sleeps.</b> Which words tell us who?", "The cat sleeps. 小猫在睡觉。哪几个词告诉我们是谁？", 0, "Yes! <b>The cat.</b>", "对！The cat，小猫。", ["bqano", "<b>Sleeps</b> tells us what the cat does. Which words tell us who?", "sleeps 告诉我们小猫做什么。哪几个词告诉我们是谁？"]),
        TAP21("bqb", "What does the cat do? Tap the word!", "小猫做什么？点这个词！", 1, "Yes! <b>It sleeps.</b>", "对！It sleeps. 它在睡觉。", ["bqbno", "<b>The cat</b> tells us who. What does the cat do?", "The cat 告诉我们是谁。小猫做什么？"]),
        ORD21("bq1", "Now help Ben! Put the words in order!", "现在帮帮 Ben！把词按正确的顺序排好！", { B: B1, right: [1, 0, 2], why: why21(1, 2, function () { moveTo("bal", 262, 150, 0, 260); SFX.boing(); later(function () { SFX.squeak(); setG("act", say9(330, 178, "Ouch!")); }, 260); later(function () { moveTo("bal", 334, 296, 0, 260); }, 560); return 1300; }), back: function () { setG("act", ""); }, pic: function () { return { grp: ben21("", "") }; },
          good: function () { setG("grp", ben21("out", "")); later(function () { SFX.stomp(); moveTo("bal", 150, 26, 0, 420); }, 120); later(function () { SFX.clang(); moveTo("bal", 230, 380, 0, 700); }, 560); return 700; }, then: function () { setG("act", '<g transform="translate(150 34)"><g class="fth21">' + feather21() + "</g></g>"); } }, "<b>Ben kicks the ball.</b>", "Ben kicks the ball. Ben 踢球。",
          [["bq1no0", "Boing! Say who first. Who kicks the ball?", "嘣！先说是谁。谁在踢球？"], ["bq1no1", "Boing! After who, say what they do. What does Ben do?", "嘣！说完是谁，再说做什么。Ben 在做什么？"], ["bq1no2", "Ha ha! The ball hits Ben! But a ball can't kick. Who kicks?", "哈哈！球打到了 Ben！可是球不会踢。是谁在踢？"]]),
        ["b3", "Look, a feather! It is our first clue!", "看，一根羽毛！这是我们的第一条线索！", function () { deck21({ grp: gAt(262, 318, 1.32, W21("Ben")("up", "")), act: '<g class="cldn16">' + '<circle cx="410" cy="150" r="62" fill="#fff"' + s19(K19, 5) + "/>" + gAt(410, 150, 1.45, feather21()) + "</g>" }); SFX.chime(); H9("b3", 500); }],
        ORD21("bq2", "Look at the picture. Put the words in order!", "看这幅图，把词按正确的顺序排好！", { B: B2, right: [2, 0, 1], why: why21(2, 1, function () { setG("grp", gAt(330, 318, 0.92, do21("catches", W21("fish"), W21("cat")))); fx(poof20(330, 240, 1.6)); SFX.meow(); return 1700; }), back: function () { setG("grp", ""); }, pic: function () { return { act: pc21("pcc", 14, 134, 164, 88, "110 116 380 204", scene21("deck") + act21("catches", "cat", "fish", 300, 1.05), {}) }; },
          good: function () { setG("grp", gAt(330, 318, 0.96, do21("catches", W21("cat"), W21("fish")))); fx(poof20(330, 240, 1.6)); SFX.splash(); return 700; } }, "Yes! <b>The cat catches a fish.</b>", "对！The cat catches a fish. 小猫钓到一条鱼。",
          [["bq2no0", "Boing! Say who first. Who catches the fish?", "嘣！先说是谁。谁钓到了鱼？"], ["bq2no1", "Boing! After who, say what the cat does.", "嘣！说完是谁，再说小猫做什么。"], ["bq2no2", "Ha ha! The fish catches the cat! Look at the picture. Who catches the fish?", "哈哈！鱼把小猫钓起来了！看看这幅图，是谁钓到了鱼？"]]),
        ["b4", "The first piece of our map!", "地图的第一块找到了！", function () { piece21(1); H9("b4", 700); }]
      ]
    },
    { // 2 a new order, a new meaning
      start: function () {},
      steps: [
        SWAP21("cq1", "<b>The dog chases the cat.</b> Swap the dog and the cat! What happens?", "The dog chases the cat. 狗在追猫。把 the dog 和 the cat 换一换！会发生什么？", { B: B3, B2: B3b, to: [2, 1, 0], pic: function () { return { grp: act21("chases", "dog", "cat") }; }, good: function () { setG("grp", act21("chases", "cat", "dog")); fx(poof20(320, 240, 1.7)); SFX.meow(); return 500; } }, "Whoa! <b>The cat chases the dog!</b>", "哇！The cat chases the dog! 现在是猫在追狗！"),
        ["c1", "The meaning is what a sentence tells us. New order, new meaning!", "意思就是句子告诉我们的内容。词序变了，意思也变了！", function () { two21("chases", "dog", "cat", B3, B3b); atW("c1", "meaning", function () { setG("act", term21("meaning", "意思", 300, 266, 170)); SFX.pop(); }); atW("c1", "new", function () { setG("act", term21("new order, new meaning", "词序变了，意思也变了", 300, 266, 350)); SFX.chime(); }); H9("c1", 1000); }],
        ["c2", "Our second clue is a picture from last night.", "第二条线索是一幅昨天晚上的画。", function () { deck21({ act: pc21("pcc", 172, 40, 300, 178, "110 100 470 240", clue21(), {}) }); SFX.chime(); H9("c2", 500); }],
        ["c3", "To follow means to walk behind.", "follow 的意思是“走在后面，跟着”。", function () { deck21({ cast: cap21m() + bolt21() + sit21(530, 320, 0.76), grp: gAt(300, 318, 1.2, '<g class="slo21">' + fol21("Kim", "Ben") + "</g>") }); setG("act", term21("follow", "跟在后面", 300, 70, 190)); setG("fx", '<g id="fa">' + arrowDn(238, 188) + "</g>"); H9("c3", 700); }],
        SWAP21("cq2", "<b>The parrot follows the monkey.</b> Oh no, the picture is different! Fix the sentence!", "The parrot follows the monkey. 鹦鹉跟在猴子后面。哎呀，和图不一样！把句子改对吧！", { B: B4, B2: B4b, to: [2, 1, 0], pic: function () { return { par: 0, act: pc21("pcc", 180, 88, 360, 214, "110 100 470 240", clue21(), {}) }; }, good: function () { sparkle(360, 190, true); SFX.chime(); return 400; } }, "<b>The monkey follows the parrot.</b> So the parrot was at the map first!", "The monkey follows the parrot. 猴子跟在鹦鹉后面。原来是鹦鹉先到了地图那里！"),
        VOTE21("cq3", "Now what do you think? You can change your guess!", "现在你觉得呢？你可以改变你的猜测！", 1)
      ]
    },
    { // 3 a time can move; then a rest
      start: function () {},
      steps: [
        ["d0", "<b>We sail today.</b> When? <b>Today.</b>", "We sail today. 我们今天出航。什么时候？Today，今天。", function () { sail21(); setG("sb", rw21(["We", "sail", "today."], null, {})); atW("d0", "when", function () { setG("sb", rw21(["We", "sail", "today."], ["", "", "when"], {})); cls("b2", "glo20"); addLb21(2, 2, "when"); }); H9("d0", 700); }],
        ["d1", "<b>The bird sings in the morning.</b> When? <b>In the morning.</b>", "The bird sings in the morning. 小鸟在早上唱歌。什么时候？In the morning，在早上。", function () { deck21({ p: dawn20(), cast: moL21(50, 326, 0.66) + prof(552, 326, 0.6), grp: bird20() }); SFX.tweet(); setG("sb", rw21(["The bird", "sings", "in the morning."], null, {})); atW("d1", "when", function () { setG("sb", rw21(["The bird", "sings", "in the morning."], ["", "", "when"], {})); cls("b2", "glo20"); addLb21(2, 2, "when"); }); H9("d1", 700); }],
        FRONT21("dq1", "A time can move! Move the time to the front!", "表示时间的词可以移动！把它移到句首！", { B: B5, ans: 2, to: FR, set: function () { sail21(); }, good: function () { SFX.tune(); return 500; } }, "<b>Today we sail.</b> The ship still sails! Same meaning!", "Today we sail. 今天我们出航。船还是在航行！意思一样！",
          [["dq1no0", "<b>We</b> tells us who. Which word tells us when?", "we 告诉我们是谁。哪个词告诉我们什么时候？"], ["dq1no1", "Oops! <b>Sail</b> tells us what we do. Which word tells us when?", "哎呀！sail 告诉我们做什么。哪个词告诉我们什么时候？"], null]),
        ["d2", "A sentence starts with a capital letter. So <b>Today</b> gets a big T, and <b>we</b> gets a small w.", "句首的第一个字母要用大写字母。所以 Today 用大写的 T，we 用小写的 w。", function () { sail21(); top21(B5, FR); atW("d2", "capital", function () { setG("act", term21("capital letter", "大写字母", 300, 76, 220)); SFX.pop(); }); atW("d2", "today", function () { setG("act", chg21(0, "today", "Today") ); cls("b0", "glo20"); SFX.chime(); }); atW("d2", "we", function () { cls("b0", "glo20", false); $("act").insertAdjacentHTML("beforeend", chg21(1, "We", "we")); cls("b1", "glo20"); SFX.chime(); }); H9("d2", 1300); }],
        FRONT21("dq2", "<b>Kim reads at night.</b> Start with the time!", "Kim reads at night. Kim 在晚上看书。用表示时间的词开头！", { B: B6, ans: 2, to: FR, set: function () { deck21({ night: 1, grp: kim21() }); }, good: function () { SFX.chime(); sparkle(310, 200, true); return 400; } }, "<b>At night Kim reads.</b> Kim is a name, so it keeps its capital letter.", "At night Kim reads. 晚上 Kim 看书。Kim 是名字，所以一直用大写字母开头。",
          [["dq2no0", "<b>Kim</b> tells us who. Which words tell us when?", "Kim 告诉我们是谁。哪几个词告诉我们什么时候？"], ["dq2no1", "Oops! <b>Reads</b> tells us what Kim does. Which words tell us when?", "哎呀！reads 告诉我们 Kim 做什么。哪几个词告诉我们什么时候？"], null]),
        ["d3", "The second piece of our map!", "地图的第二块找到了！", function () { piece21(2); H9("d3", 700); }],
        REST21("dr", "Stand up, sailor! Pull the rope! Turn the wheel! Fly like a parrot!", "站起来，小水手！拉绳子！转舵轮！像鹦鹉一样飞！", "Great work, sailor!", "真棒，小水手！")
      ]
    },
    { // 4 a place moves as one group
      start: function () {},
      steps: [
        ["e0", "<b>The dog plays at the beach.</b> Where? <b>At the beach.</b>", "The dog plays at the beach. 狗在海滩上玩。在哪里？At the beach，在海滩上。", function () { deck21({ p: scene20("beach"), cast: moL21(50, 326, 0.66) + prof(552, 326, 0.6), grp: at20(300, play20({}), 1.05) }); var W = ["The dog", "plays", "at the beach."]; setG("sb", rw21(W, null, {})); atW("e0", "where", function () { setG("sb", rw21(W, ["", "", "where"], {})); cls("b2", "glo20"); addLb21(2, 2, "where"); }); H9("e0", 700); }],
        ["e2", "<b>The ducks swim in the rain.</b> Where? <b>In the rain.</b> These words are one group.", "The ducks swim in the rain. 鸭子们在雨里游泳。在哪里？In the rain，在雨里。这几个词是一组。", function () { rain21s(); ropeRow21(RW7); atW("e2", "where", function () { ["b2", "b3", "b4"].forEach(function (i) { cls(i, "glo20"); }); addLb21(2, 4, "where"); }); H9("e2", 700); }],
        ROPE21("eq1", "Tie a rope around the group. Tap its first word and its last word!", "用绳子把这一组词绑起来。点这组词的第一个词和最后一个词！", { W: RWf("The ducks|swim|in|the|rain"), want: [2, 4], B: B7, from: N3, set: function () { rain21s(); } }, "<b>In the rain!</b> Now the group can move together.", "in the rain，在雨里！现在这组词可以一起移动了。", NOW("eq1")),
        FRONT21("eq2", "Now move the place to the front!", "现在把表示地点的词移到句首！", { B: B7, ans: 2, to: FR, rope: 2, set: function () { rain21s(); }, good: function () { SFX.quack(); return 400; } }, "<b>In the rain the ducks swim.</b> Same meaning!", "In the rain the ducks swim. 在雨里，鸭子们在游泳。意思一样！",
          [["eq2no0", "<b>The ducks</b> tells us who. Which group tells us where?", "The ducks 告诉我们是谁。哪一组词告诉我们在哪里？"], ["eq2no1", "Oops! <b>Swim</b> tells us what the ducks do. Which group tells us where?", "哎呀！swim 告诉我们鸭子做什么。哪一组词告诉我们在哪里？"], null]),
        ROPE21("eq3", "<b>The crabs dance on the ship.</b> Tie up the place, and it goes to the front!", "The crabs dance on the ship. 螃蟹们在船上跳舞。把表示地点的那组词绑起来，它就会移到句首！", { W: RWf("The crabs|dance|on|the|ship"), want: [2, 4], B: B8, from: N3, to: FR, go: 1, set: function () { deck21({ grp: crabs21() }); }, good: function () { SFX.tune(); return 500; } }, "Yes! <b>On the ship the crabs dance.</b>", "对！On the ship the crabs dance. 在船上，螃蟹们在跳舞。", NOW("eq3")),
        ["e1", "The last piece! The treasure is on a ship. It is <b>this</b> ship!", "最后一块！宝藏在一艘船上，就是这艘船！", function () { piece21(3); atW("e1", "ship", function () { setG("fx", ""); sparkle(420, 154, true); }); atW("e1", "this", function () { cls("wld", "boom19"); SFX.stomp(); }); H9("e1", 900); }]
      ]
    },
    { // 5 the same meaning or a new meaning?
      start: function () {},
      steps: [
        SAME21("fq1", "Read the two sentences. Same meaning, or new meaning?", "读一读这两个句子。意思一样，还是意思变了？", [[["the monkey", "who"], ["carries", "act"], ["the bear", "to"]], [["the bear", "who"], ["carries", "act"], ["the monkey", "to"]]], [["deck", act21("carries", "monkey", "bear", 300, 0.98)], ["deck", act21("carries", "bear", "monkey", 300, 0.98)]], 1, "Yes! The bear and the monkey changed places. New meaning!", "对！熊和猴子换了位置，意思变了！", ["fq1no", "Look! First the monkey carries the bear. Then the bear carries the monkey!", "看！一开始是猴子背着熊，后来是熊背着猴子！"]),
        SAME21("fq2", "What about these two? Same meaning, or new meaning?", "这两个句子呢？意思一样，还是意思变了？", [[["the dog", "who"], ["plays", "act"], ["at the beach", "where"]], [["at the beach", "where"], ["the dog", "who"], ["plays", "act"]]], [["beach", at20(300, play20({}), 1.05)], ["beach", at20(300, play20({}), 1.05)]], 0, "Yes! Only the place moved. Same meaning!", "对！只有表示地点的词移动了，意思一样！", ["fq2no", "Look at the pictures. The dog plays at the beach in both of them!", "看看这两幅图。两幅图里，狗都在海滩上玩！"])
      ]
    },
    { // 6 the last clue
      start: function () {},
      steps: [
        FRONT21("gq1", "Our last clue! <b>Somebody sings at night.</b> Start with the time!", "最后一条线索！Somebody sings at night. 有人在晚上唱歌。用表示时间的词开头！", { B: B9, ans: 2, to: FR, set: function () { deck21({ grp: gAt(230, 316, 1, W21("cat", 1)("", "")) + gAt(350, 316, 1, W21("monkey", 1)("", "")) }); }, good: function () { deck21({ night: 1, grp: gAt(230, 316, 1, W21("cat", 1)("", "o")) + gAt(350, 316, 1, W21("monkey", 1)("", "o")), act: song21() }); top21(B9, FR); SFX.tune(); return 900; } }, "<b>At night somebody sings.</b> Listen! The song comes from over there!", "At night somebody sings. 晚上有人在唱歌。听！歌声是从那边传来的！",
          [["gq1no0", "<b>Somebody</b> tells us who. Which words tell us when?", "somebody 告诉我们是谁。哪几个词告诉我们什么时候？"], ["gq1no1", "Oops! <b>Sings</b> tells us what somebody does. Which words tell us when?", "哎呀！sings 告诉我们做什么。哪几个词告诉我们什么时候？"], null], function () { atW("gq1ok", "there", function () { SFX.tweet(); $("act").insertAdjacentHTML("beforeend", arrowDn(530, 178)); }); }),
        VOTE21("gq2", "Your last guess! Who mixed up our map?", "最后猜一次！是谁弄乱了我们的地图？", 1, null, null, { night: 1, act: "" })
      ]
    },
    { // 7 quizzes, the last sentence, the treasure, the poster
      start: function () {},
      steps: [
        PICT21(),
        ORD21("iq1", "Our last sentence! Look at the parrot, and put the words in order!", "最后一个句子！看看鹦鹉，把词按正确的顺序排好！", { B: B11, right: [2, 1, 0], why: why21(2, 0, function () { setG("grp", '<g transform="translate(330 318) scale(1.7 .5)">' + '<g id="par">' + parr21({ face: "o", up: 1 }) + "</g></g>" + '<g class="shk20">' + gAt(330, 278, 1.1, cloth21("clo")) + "</g>" + say9(470, 226, "Squawk!")); SFX.stomp(); later(SFX.honk, 200); return 1900; }), back: function () { setG("grp", big21()); }, pic: function () { return { par: 0, grp: big21() }; },
          good: function () { cls("clo", "on"); SFX.whoosh(); later(function () { rm("clw"); SFX.chime(); sparkle(330, 240, true); }, 760); return 1100; } }, "<b>The parrot sits on the treasure!</b>", "The parrot sits on the treasure! 鹦鹉坐在宝藏上！",
          [["iq1no0", "Boing! Say who first. Who sits?", "嘣！先说是谁。谁坐着？"], ["iq1no1", "Boing! After who, say what the parrot does.", "嘣！说完是谁，再说鹦鹉做什么。"], ["iq1no2", "Ouch! The treasure sits on the parrot! Who should sit on top?", "哎哟！宝藏坐到鹦鹉身上了！应该是谁坐在上面？"]]),
        BACK21(),
        ["i1", "Squawk! It was me! When the treasure is gone, who will play with me?", "嘎！是我干的！宝藏要是没有了，还有谁和我玩呢？", function () { deck21({ par: 0, grp: gAt(330, 318, 1.1, chest21("ch")) + parAt21(330, 214, 1.1, {}) }); H9("i1", 600); }],
        ["i2", "We will! You are our friend. Come to our party!", "我们会的！你是我们的朋友。来参加我们的派对吧！", function () { deck21({ par: 0, grp: gAt(330, 318, 1.1, chest21("ch")) + parAt21(330, 214, 1.1, { up: 1 }) + gAt(212, 316, 1.05, W21("Ben")("up", "")) + gAt(450, 316, 1.05, W21("cat")("up", "")) + gAt(540, 316, 1.05, W21("monkey")("up", "")) }); atW("i2", "friend", function () { fx('<path transform="translate(330 96)" d="M0 14 Q-34 -12 -16 -24 Q-4 -28 0 -14 Q4 -28 16 -24 Q34 -12 0 14Z" fill="#F2558A"' + s19("#A81F52", 4) + "/>"); SFX.chime(); }); H9("i2", 700); }],
        ["iq2", "Now open the treasure chest!", "现在打开宝箱吧！", function () { deck21({ par: 0, grp: '<g id="chw">' + gAt(345, 316, 1.25, chest21("ch")) + "</g>" + '<g id="fr0">' + fr21(0) + "</g>" }); },
          { act9: "pull", sel: "chw", hint: "Tap the chest <small>点一下宝箱</small>", doit: function () { SFX.clang(); later(function () { cls("chL", "on"); cls("chG", "on"); SFX.chime(); sparkle(330, 190, true); }, 260); later(function () { setG("fr0", fr21(1)); SFX.poof(); fx(poof20(232, 214, 0.8)); fx(poof20(458, 214, 0.8)); }, 900); return 1500; }, onOk: function () { confetti7(); H9("iq2ok", 900); }, ok: ["iq2ok", "Gold, and pirate hats for everybody!", "金币！还有送给大家的海盗帽！"] }],
        ["z1", "When we rearrange a sentence, we put the words in a new order.", "调整词序，就是把句子里的词换一个新的顺序。", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21" id="poster"></div>'); map21p(); $("pr_all").classList.add("lit"); light20("z1", { zd: "rearrange" }); H9("z1", 500); }],
        ["z2", "First who, then what they do. <b>Ben kicks the ball.</b>", "先说是谁，再说做什么。Ben kicks the ball. Ben 踢球。", lit21("who", "z2", { ex_who: "ben", ey_who: "kicks the ball" })],
        ["z3", "New order, new meaning! <b>The dog chases the cat. The cat chases the dog.</b>", "词序变了，意思也变了！The dog chases the cat. 狗追猫。The cat chases the dog. 猫追狗。", lit21("new", "z3", { ex_new: "the dog chases", ey_new: "the cat chases" })],
        ["z4", "A time can move to the front. Same meaning! <b>Today we sail.</b>", "表示时间的词可以移到句首，意思一样！Today we sail. 今天我们出航。", lit21("time", "z4", { ex_time: "today" })],
        ["z5", "A place moves as one group. Same meaning! <b>In the rain the ducks swim.</b>", "表示地点的词要整组一起移动，意思一样！In the rain the ducks swim. 在雨里，鸭子们在游泳。", lit21("place", "z5", { ex_place: "in the rain" })],
        ["z6", "It's party time! Now let's play some games!", "派对开始啦！现在我们去玩游戏吧！", function () { document.body.classList.remove("posterMode"); party21(); SFX.song(); confetti7(); saveAt(0); }]
      ]
    }
  ];
  /* ---------- steps ---------- */
  function RWf(t) { return t.split("|"); }
  function NOW(k) { return [[k + "no0", "Splash! A word is left behind! Which words tell us where?", "哗啦！有词落下了！哪几个词告诉我们在哪里？"], [k + "no1", "Splash! That is too much! Which words tell us where?", "哗啦！绑得太多了！哪几个词告诉我们在哪里？"]]; }
  function rain21s() { deck21({ p: sea21({ rain: 1 }), cast: "boat", grp: ducks21() }); }
  function big21() { return gAt(330, 320, 0.92, chest21("ch")) + '<g id="clw">' + gAt(330, 320, 1.02, cloth21("clo")) + "</g>" + parAt21(330, 222, 0.82, {}); }
  function fr21(h) { return [["Ben", 232], ["cat", 160], ["monkey", 458]].map(function (p, i) { return gAt(p[1] + (i === 1 ? 14 : 0), 316, i === 1 ? 0.95 : 1, W21(p[0], h)(h ? "up" : "", "")); }).join("") + parAt21(540, 306, 1, { hat: h, up: h }); }
  function chg21(i, a, b) { var p = ROW21.P[i].x, w = i ? 176 : 226, x = i ? 300 + 176 / 2 - 14 : 278 - 226 / 2, y = 84; return '<g class="cap21"><path d="M' + (p - 13) + " " + (y + 2) + " L" + p + " " + (y - 14) + " L" + (p + 13) + " " + (y + 2) + 'Z" fill="' + K19 + '"/><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="50" rx="14" fill="#fff"' + s19(K19, 4.5) + "/>" + tt9(a, x - w * 0.27, y + 35, 28, "#5B6B86", 700) + '<path d="M' + (x - (i ? 9 : 6)) + " " + (y + 26) + " h18 m-8 -8 l8 8 l-8 8\" fill=\"none\"" + s19("#D6321E", 5) + "/>" + tt9('<tspan fill="#D6321E">' + b.charAt(0) + "</tspan>" + b.slice(1), x + w * 0.28, y + 35, 29, K19, 800) + "</g>"; }
  function two1(T, K) { setG("sb", rw21(T, K, { fs: 38, y: 42, gap: 14 })); }
  // the child points out one part of the sentence
  function TAP21(key, en, zh, ans, ok, okzh, no) {
    var W = ["The cat", "sleeps."], KK = ["who", "act"];
    return [key, en, zh, function () { deck21({ grp: gAt(310, 316, 1.3, '<g class="slp19">' + W21("cat")("", "sleep") + "</g>") + gAt(362, 214, 1.2, zz19(0, 0)) }); two1(W, ans ? ["who", ""] : ["", ""]); if (ans) addLb21(0, 0, "who"); },
      { act9: "car", tp: true, items: ["b0", "b1"], ans: ans, hint: "Tap the right block <small>点正确的词块</small>", good: function () { two1(W, ans ? KK : ["who", ""]); addLb21(ans, ans, KK[ans]); SFX.chime(); cls("b" + ans, "glo20"); return 350; }, bad: function (i) { cls("b" + i, "shk21"); later(function () { cls("b" + i, "shk21", false); }, 420); return 450; }, onOk: function () { H9(key + "ok", 700); }, ok: [key + "ok", ok, okzh], nos: [no, no] }];
  }
  function ORD21(key, en, zh, q, ok, okzh, nos) {
    q.act9 = "ord"; q.nos = nos; q.ok = [key + "ok", ok, okzh]; q.hint = "Tap the blocks in order, or drag them <small>按顺序点一点，也可以拖上去</small>";
    q.onOk = function () { litB21(key + "ok", q.B, q.right); addLb21(0, 0, "who"); later(function () { addLb21(1, 2, "act"); }, 450); if (q.then) q.then(); H9(key + "ok", 1000); };
    return [key, en, zh, function () { deck21(q.pic()); setG("ui", ord21(q)); setG("sb", ordB21(q)); }, q];
  }
  function SWAP21(key, en, zh, q, ok, okzh) {
    q.act9 = "swap"; q.ok = [key + "ok", ok, okzh]; q.hint = "Tap the two blocks, or drag one onto the other <small>点两个词块，也可以把一个拖到另一个上</small>";
    q.onOk = function () { litB21(key + "ok", q.B2, q.to); H9(key + "ok", 1000); };
    var B = q.B; q.B = q.B2;
    return [key, en, zh, function () { deck21(q.pic()); top21(B, N3, { col: 0 }); litB21(key, B, N3); }, q];
  }
  function FRONT21(key, en, zh, q, ok, okzh, nos, more) {
    q.act9 = "front"; q.from = N3; q.nos = nos; q.ok = [key + "ok", ok, okzh]; q.hint = "Tap it, or drag it to the front <small>点一下，也可以拖到最前面</small>";
    q.onOk = function () { litB21(key + "ok", q.B, q.to); setG("ui", ""); addLb21(0, 0, q.B[2][1]); if (more) more(); H9(key + "ok", 900); };
    return [key, en, zh, function () { q.set(); frontRow21(q.B, N3, q.rope); }, q];
  }
  function ROPE21(key, en, zh, q, ok, okzh, nos) {
    q.act9 = "rope"; q.nos = nos; q.ok = [key + "ok", ok, okzh]; q.hint = "Tap the first word and the last word <small>点第一个词，再点最后一个词</small>";
    q.onOk = function () { var m = {}; setG("ui", ""); if (q.go) { litB21(key + "ok", q.B, q.to); addLb21(0, 0, "where"); } else { addLb21(2, 2, "where"); m.b2 = "in the rain"; light20(key + "ok", m); } H9(key + "ok", 900); };
    return [key, en, zh, function () { q.set(); ropeRow21(q.W); }, q];
  }
  var RW7 = RWf("The ducks|swim|in|the|rain");
  /* two sentences, two pictures */
  function num21(n, x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#FFD84D"' + s19("#8A5A08", 4) + "/>" + tt9(n, x, y + 9, 25, K19, 800); }
  function rows21(R, col) { return R.map(function (T, i) { return rw21(tx21(T, T.map(function (x, n) { return n; })), col ? T.map(function (b) { return b[1]; }) : null, { id: i ? "c" : "b", y: 32 + i * 54, x: 314, w: 510, fs: 27 }); }).join(""); }
  function pics21(P) { return P.map(function (p, i) { var x = i ? 342 : 14; return pc21("pq" + i, x, 126, 244, 130, "106 112 388 207", (p[0] === "deck" ? scene21("deck") : place20(p[0])) + p[1], {}) + num21(i + 1, x + 8, 134); }).join(""); }
  function two21(v, a, b, A, B) { deck21({ cast: prof(300, 252, 0.62), act: "" }); setG("sb", rows21([A, [B[2], B[1], B[0]]], 1)); setG("grp", num21(1, 40, 32) + num21(2, 40, 86) + pics21([["deck", act21(v, a, b, 300, 1.1)], ["deck", act21(v, b, a, 300, 1.1)]]).replace(/^/, "")); }
  function SAME21(key, en, zh, R, P, ans, ok, okzh, no) {
    var L = [["Same meaning", "意思一样"], ["New meaning", "意思变了"]];
    function cd(i, st) { var x = i ? 464 : 136; return '<rect x="' + (x - 118) + '" y="158" width="236" height="88" rx="18" fill="' + (st ? st[0] : "#fff") + '"' + s19(st ? st[1] : "#2F5FB8", st ? 7 : 5) + "/>" + tt9(L[i][0], x, 198, 30, K19, 800) + tt9(L[i][1], x, 231, 24, K19, 700); }
    function pics(on) { setG("grp", num21(1, 40, 32) + num21(2, 40, 86) + (on ? pics21(P) : "")); [0, 1].forEach(function (j) { $("p" + j).style.visibility = on ? "hidden" : ""; }); setG("sb", rows21(R, on)); }
    return [key, en, zh, function () { deck21({ cast: prof(300, 322, 0.72), its: itm("p0", cd(0)) + itm("p1", cd(1)) }); pics(0); },
      { act9: "car", tp: true, items: ["p0", "p1"], ans: ans, hint: "Tap your answer <small>点你的答案</small>", good: function (i) { $("p" + i).firstChild.innerHTML = cd(i, ["#DFF5E7", "#1F8F55"]); later(function () { pics(1); SFX.chime(); }, 700); return 1300; }, bad: function (i) { $("p" + i).firstChild.innerHTML = cd(i, ["#FFE1DB", "#E5533D"]); later(function () { pics(1); }, 550); return 900; }, back: function (i) { $("p" + i).firstChild.innerHTML = cd(i); pics(0); },
        onOk: function () { setG("ui", '<g class="cldn16"><rect x="184" y="292" width="232" height="36" rx="12" fill="#fff"' + s19("#1F8F55", 4.5) + "/>" + tt9(L[ans][0], 300, 319, 25, "#0E5A2E", 800) + "</g>"); H9(key + "ok", 1300); }, ok: [key + "ok", ok, okzh], nos: [no, no] }];
  }
  // the picture decides: which sentence fits?
  function PICT21() {
    var T = ["Kim pulls the dog.", "The dog pulls Kim.", "The dog pulls Ben."], A = [["Kim", "dog"], ["dog", "Kim"], ["dog", "Ben"]];
    function rw(i, st) { var y = 32 + i * 48; return '<rect x="14" y="' + (y - 21) + '" width="330" height="42" rx="13" fill="#fff"' + s19(st || "#2F5FB8", st ? 6 : 4.5) + "/>" + tt9(T[i], 179, y + 9, 27, K19, 700); }
    return ["hq1", "Look at the picture. Which sentence fits?", "看这幅图。哪个句子合适？", function () { deck21({ its: [0, 1, 2].map(function (i) { return itm("p" + i, rw(i)); }).join(""), act: pc21("pcc", 374, 18, 206, 118, "120 112 370 212", scene21("deck") + act21("pulls", "dog", "Kim", 300, 1.15), {}) }); },
      { act9: "car", tp: true, items: ["p0", "p1", "p2"], ans: 1, hint: "Tap the right sentence <small>点正确的句子</small>",
        good: function (i) { [0, 1, 2].forEach(function (j) { $("p" + j).style.visibility = "hidden"; }); setG("act", ""); setG("sb", rw21(["The dog", "pulls", "Kim."], ["who", "act", "to"], {})); setG("grp", act21("pulls", "dog", "Kim", 306, 1.08)); fx(poof20(320, 240, 1.8)); SFX.poof(); return 700; }, bad: function (i) { $("p" + i).firstChild.innerHTML = rw(i, "#E5533D"); setG("grp", act21("pulls", A[i][0], A[i][1], 320, 0.94)); fx(poof20(320, 250, 1.4)); SFX.poof(); return 700; }, back: function (i) { $("p" + i).firstChild.innerHTML = rw(i); setG("grp", ""); },
        onOk: function () { light20("hq1ok", { b0: "the dog", b1: "pulls", b2: "Kim" }); H9("hq1ok", 700); }, ok: ["hq1ok", "Yes! <b>The dog pulls Kim.</b>", "对！The dog pulls Kim. 狗拉着 Kim。"], nos: [["hq1no0", "Ha ha! Here Kim pulls the dog! Look at the picture. Who pulls?", "哈哈！这里是 Kim 拉着狗！看看图，是谁在拉？"], null, ["hq1no2", "Look, now Ben is in the wagon! Who is in the wagon in the picture?", "看，现在 Ben 在小车上！图里是谁在小车上？"]] }];
  }
  // look back at the child's vote
  function BACK21() {
    var f = function () { var g = gget19(), k = g === null ? "j3" : "j" + g; deck21({ par: 0, act: [0, 1, 2].map(function (i) { return '<g id="v' + i + '">' + vote21(i, i === g) + "</g>"; }).join(""), grp: gAt(330, 320, 0.88, chest21("ch")) + parAt21(330, 236, 0.75, {}) }); later(function () { $("act").insertAdjacentHTML("beforeend", '<rect x="' + (VX21[2] - 78) + '" y="24" width="156" height="138" rx="18" fill="none"' + s19("#1F8F55", 9) + "/>"); SFX.chime(); sparkle(VX21[2], 90, true); if (g === 2) confetti7(); }, g === 2 ? wAt("j2", "right") : wAt(k, "look")); H9(k, 1300); };
    var s = XL13.j3.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null ? "j3" : "j" + g].concat([f]); }; return s;
  }
  function lit21(k, key, m) { return function () { $("pr_" + k).classList.add("lit"); SFX.pop(); light20(key, m); H9(key, 700); }; }
  function map21p() {
    var ALL = ["", "#1D3F8A", "#EAF1FF"];
    function row(id, C, t, zh, h, mean, ex, vb) { return '<div class="prow" id="pr_' + id + '" style="border-color:' + C[1] + ";background:" + C[2] + '"><div class="pn" style="color:' + C[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + '</small></div><svg class="ptr" viewBox="' + (vb || "130 96 340 230") + '" preserveAspectRatio="xMidYMid slice">' + kill19(h) + '</svg><div class="pt"><span class="mn">' + mean + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function b(t, k, id) { return '<b id="' + id + '" style="background:#fff;color:' + D21[k][1] + '">' + t + "</b>"; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-60 -60 120 120">' + kill19(wheel21("w")) + '</svg>The MAP POSTER<svg viewBox="-40 -120 80 122">' + parr21({ hat: 1 }) + "</svg></div>" +
      row("all", ALL, '<b id="zd">rearrange</b>', "调整词序", scene21("deck") + gAt(300, 200, 0.95, map21("m", 3)), "The words get a new order.", "Same meaning, or new meaning?") +
      row("who", D21.who, "Who comes first", "先说“谁”", scene21("deck") + ben21("out", ""), "First who, then what they do.", b("Ben", "who", "ex_who") + " " + b("kicks the ball.", "act", "ey_who"), "196 170 210 150") +
      row("new", D21.to, "New meaning", "意思变了", scene21("deck") + act21("chases", "cat", "dog", 300, 0.8), "Two names change places.", '<span class="ln21">' + b("The dog", "who", "ex_new") + ' chases the cat.</span> <span class="ln21">' + b("The cat", "who", "ey_new") + " chases the dog.</span>", "184 190 226 140") +
      row("time", D21.when, "Move a time", "移动时间", scene21("sea") + gAt(300, 290, 0.86, ship21(crew21())), "Same meaning!", '<span class="ln21">We sail ' + b("today.", "when", "et_time") + '</span> <span class="ln21">' + b("Today", "when", "ex_time") + " we sail.</span>", "80 60 420 250") +
      row("place", D21.where, "Move a place", "移动地点", scene21("sea", { rain: 1 }) + duo21("k", 322, 252, 0.8) + duo21("k", 416, 252, 0.8) + duo21("k", 366, 296, 0.9), "One group. Same meaning!", b("In the rain", "where", "ex_place") + " the ducks swim.", "276 170 190 140"); SFX.ding();
  }
  function party21() {
    function d(h, i) { return '<g class="dnc19" style="animation-delay:-' + (i % 4) * 0.13 + 's">' + h + "</g>"; }
    deck21({ cast: "none", grp: [["Kim", 196, 262, 0.95], ["Ben", 290, 262, 0.95], ["Mia", 384, 262, 0.95], ["dog", 478, 262, 0.95], ["duck", 556, 262, 0.95], ["cat", 160, 322, 1.05], ["monkey", 258, 322, 1.05]].map(function (p, i) { return gAt(p[1], p[2], p[3], d(W21(p[0], 1)("up", ""), i)); }).join("") + gAt(366, 324, 1, chest21("ch", { open: 1 })) + gAt(478, 322, 1.15, d('<g id="par">' + parr21({ hat: 1, up: 1 }) + "</g>", 1)) + moL21(58, 324, 0.9) + prof(556, 326, 0.66) });
    setG("ui", '<g class="pop"><rect x="160" y="8" width="280" height="50" rx="16" fill="#fff"' + s19("#D6247A", 5) + "/>" + tt9("Pirate party!", 300, 43, 32, "#8A0F4B", 800) + "</g>");
  }
