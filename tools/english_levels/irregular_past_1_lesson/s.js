  /* ===================== The Snow Globe That Remembers: irregular past tense verbs with a new vowel ===================== */
  var XL13 = {
    j0: ["j0", "You guessed the rabbit. Good try! It is the duck!", "你猜的是兔子。猜得不错！原来是鸭子！"],
    j1: ["j1", "You guessed the bear. Good try! It is the duck!", "你猜的是熊。猜得不错！原来是鸭子！"],
    j2: ["j2", "You guessed the elephant. Good try! It is the duck!", "你猜的是大象。猜得不错！原来是鸭子！"],
    j3: ["j3", "You guessed the duck, and you were right!", "你猜的是鸭子，你猜对了！"],
    j4: ["j4", "Look! It is the duck!", "看！原来是鸭子！"]
  }, SPK9 = {};
  "a0 aq0ok aq1 b2 b3 bq1 c0 cq1 cq3 cq4 dq1 dq2 dq4 dq4p eq1 eq2 eq5 fq1 fq5 gq0 hq2 z8 dr drg".split(" ").forEach(function (k) { SPK9[k] = "m"; });
  "f1 f2 f3 f4 f5".split(" ").forEach(function (k) { SPK9[k] = "r"; });
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  // the film's lines are read out by the task itself: they go to the voice list, too
  var F23 = { f1: ["f1", "I found big boots.", "我找到了一双大靴子。"], f2: ["f2", "I rode the red sled.", "我滑了红雪橇。"], f3: ["f3", "I met a little bird.", "我遇见了一只小鸟。"], f4: ["f4", "I gave the bird my hat.", "我把帽子送给了小鸟。"], f5: ["f5", "I told the bird, “Let’s go home!”", "我对小鸟说：“我们回家吧！”"] };
  Object.keys(F23).forEach(function (k) { XL13[k] = F23[k]; });
  function I23(h, s, o) { return in23(h, 0, s, o); }
  function Y23(h, s) { return in23(h, 1, s); }

  var S = [
    { // 0 the red sled is gone
      start: function () {},
      steps: [
        ["a0", "Good morning! Oh no! Our red sled is gone!", "早上好！哎呀！我们的红雪橇不见了！", function () { st23({ w: crowd23({}) }); atW("a0", "gone", function () { add22(arrowDn(300, 190)); SFX.boing(); }); H9("a0", 500); }],
        CLUE23("aq0", "Let's look for clues! Move the magnifying glass!", "我们来找线索吧！移动放大镜！", "A footprint! It is very, very big!", "一个脚印！好大好大呀！"),
        ["a3", "This is a magic snow globe. It remembers last night, but its picture is broken. We need four pieces!", "这是一个神奇的雪花球。它记得昨晚的事，可是画面碎了。我们要找到四块碎片！", function () { st23({ w: snow23({ nosky: 1 }), cast: cast23(), g: snow23({ night: 1, snow: 1 }) }); SFX.chime(); atW("a3", "broken", function () { go23(brk23(0)); later(SFX.snip, 600); }, 1, -300); atW("a3", "four", function () { [0, 1, 2, 3].forEach(function (i) { later(function () { add22(gAt([72, 528, 72, 528][i], [70, 70, 170, 170][i], 0.8, '<g class="pop">' + shape23(i + 1) + "</g>")); }, i * 200); }); }); H9("a3", 900); }],
        LINE23("aq1", "Who has the red sled? The rabbit, the bear, the elephant, or the duck?", "红雪橇在谁那里？兔子、熊、大象，还是鸭子？", "Good guess!", "猜得不错！")
      ]
    },
    { // 1 past tense, irregular verb, the first shake
      start: function () {},
      steps: [
        ["b0", "<b>Every day</b>, the dog <b>barks</b>.", "Every day, the dog barks. 狗每天都叫。", function () { st23({ g: Y23(who22("dog")("", "o"), 1.7), t: "Every day" }); setG("sb", row22([["Every day,", "day", "s0"], ["the dog", "", "s1"], ["barks.", "day", "s2"]], { y: 30, fs: 30 })); light20("b0", { s0: "every day", s2: "barks" }); setG("ui", ico23(72, 90, 1)); atW("b0", "barks", function () { SFX.bark(); $("act").insertAdjacentHTML("beforeend", say9(392, 150, "Woof!")); }); H9("b0", 700); }],
        ["b1", "<b>Last night</b>, the dog <b>barked</b>. It already happened. That is the <b>past tense</b>.", "Last night, the dog barked. 狗昨晚叫了。这件事已经发生了，动词要用过去式。", function () {
          st23({ g: I23(who22("dog")("", "o"), 1.7) }); setG("sb", row22([["Last night,", "time", "s0"], ["the dog", "", "s1"], ["barked.", "past", "s2"]], { y: 30, fs: 30 })); light20("b1", { s0: "last night", s2: "barked" }); setG("ui", ico23(528, 90, 0));
          atW("b1", "barked", function () { SFX.bark(); $("act").insertAdjacentHTML("beforeend", say9(392, 168, "Woof!")); }); atW("b1", "past", function () { add22(vlab23(2)); }); H9("b1", 900); }],
        ["b2", "<b>Yesterday</b> and <b>last night</b> are clue words.", "yesterday（昨天）和 last night（昨晚）是线索词。", function () { st23({ w: cal23(), cast: "" }); atW("b2", "yesterday", function () { add22(trm22("yesterday", "昨天", 150, 10, "time", 34)); }); atW("b2", "night", function () { add22(trm22("last night", "昨晚", 410, 10, "time", 34)); }); H9("b2", 900); }],
        ["b3", "Many verbs add <b>E D</b>. Let's add it to <b>sit</b>! Oops! It slides off!", "很多动词的过去式加 ed。给 sit 也加一个吧！哎呀！它滑下来了！", function () {
          st23({}); setG("sb", vw23("wd", "sit", "day", 230, 130, 84));
          atW("b3", "add", function () { setG("act", gAt(434, 136, 1.7, ed23("edin23b"))); SFX.whoosh(); }); atW("b3", "oops", function () { setG("act", gAt(434, 136, 1.7, ed23("run23"))); SFX.boing(); later(SFX.squeak, 500); }, 1, -100); H9("b3", 1500); }],
        ["b4", "<b>Sit</b> is an <b>irregular verb</b>. Its past tense does not add E D.", "sit 是不规则动词。它的过去式不加 ed。", function () { st23({ g: D_23("home", sit23("cat", "drum")), t: "Every day" }); setG("sb", vw23("wd", "sit", "day", 110, 46, 40)); light20("b4", { wd: "sit" }); atW("b4", "irregular", function () { add22(trm22("irregular verb", "不规则动词", 400, 8, "past", 34)); }); H9("b4", 1000); }],
        SHAKE23("bq1", "sit", "What is the past tense of <b>sit</b>? Shake the globe!", "sit 的过去式是什么？摇一摇雪花球！", D_23("home", sit23("cat", "drum")), E23("home", sit23("cat", "drum")), null, 0, "<b>Sit, sat!</b> The vowel <b>I</b> drops out. The vowel <b>A</b> goes in.", "Sit, sat! 元音 i 掉出来，元音 a 放进去。", { nosen: 1, past: "sat" })
      ]
    },
    { // 2 sat, gave
      start: function () {},
      steps: [
        ["c0", "Look! We are going into the snow globe!", "看！我们要到雪花球里面去！", function () { zoom23(E23("home", sit23("cat", "drum"))); H9("c0", 300); }],
        ["c1", "<b>Last night, the cat sat on a drum.</b>", "Last night, the cat sat on a drum. 昨晚，小猫坐在鼓上。", function () { st23({ p: "inside", g: E23("home", sit23("cat", "drum"), 1.55) }); setG("ui", pair23("sit")); setG("sb", sen23(["Last night,", "the cat", "sat", "on a drum."], 2, 1)); light20("c1", { s0: "last night", s2: "sat", pp: "sat", pb: "sit" }); atW("c1", "sat", function () { add22(vlab23(2)); }, 2); H9("c1", 1000); }],
        SHAKE23("cq1", "give", "Here is <b>give</b>. Pull up the moon!", "这是 give（给）。把月亮拉上去！", in23(giveL23(), 1, 1.5, { nosky: 1 }), I23(giveL23(), 1.5, { nosky: 1 }), ["Last night,", "Kim", "gave", "the dog a cookie."], 2, "<b>Give, gave!</b> <b>I</b> changes to <b>A</b>. <b>Last night, Kim gave the dog a cookie.</b>", "Give, gave! i 变成 a。Last night, Kim gave the dog a cookie. 昨晚，Kim 给了狗一块饼干。", { p: "inside", act: MOON23 }),
        TAP23("cq2", "sit", ["Last night,", "two birds", "sat", "on a fence."], 2, ["when", "who", null, "where"], I23(birdsL23(), 1.75, { nosky: 1 }), "<b>Last night, two birds sat on a fence.</b> Tap the past tense verb!", "Last night, two birds sat on a fence. 昨晚，两只小鸟坐在栅栏上。点出过去式动词！", "Yes! Two birds <b>sat</b> on a fence.", "对！两只小鸟坐在栅栏上。", { p: "inside" }),
        VOW23("cq3", "give", "Last night, Ben", "Mia a scarf.", ["i", "a"], 1, I23(give23("Ben", "Mia", "scarf"), 1.6, { nosky: 1 }), Y23(give23("Ben", "Mia", "scarf"), 1.6), "<b>Last night, Ben ____ Mia a scarf.</b> Which vowel goes into <b>give</b>?", "Last night, Ben … Mia a scarf. 昨晚，Ben 给了 Mia 一条围巾。give 要换成哪个元音？", "<b>Last night, Ben gave Mia a scarf.</b>", "Last night, Ben gave Mia a scarf. 昨晚，Ben 给了 Mia 一条围巾。", ["cq3no0", "The sun is up! <b>Give</b> is for every day. This was last night.", "太阳出来了！give 说的是每天的事。这是昨晚的事。"], { p: "inside" }),
        PIECE23(1, "cq4", "Piece one! Put it into the globe!", "第一块碎片！把它放进雪花球！", sha23(1), "<b>Somebody sat on the red sled.</b> Look at the long ears!", "Somebody sat on the red sled. 有人坐在红雪橇上。看那对长耳朵！", function (k) { setG("sb", sen23(["Somebody", "sat", "on the red sled."], 1, 1)); light20(k, { s1: "sat" }); atW(k, "ears", function () { add22('<g transform="translate(366 118) rotate(60)">' + arrowDn(0, 0) + "</g>"); SFX.pop(); }); })
      ]
    },
    { // 3 hid, met
      start: function () {},
      steps: [
        SHAKE23("dq1", "hide", "Here is <b>hide</b>. Find the monkey with your flashlight!", "这是 hide（躲起来）。用手电筒找到猴子！", bedr23(0), bedr23(0), ["Last night,", "the monkey", "hid", "under the bed."], 2, "<b>Hide, hid!</b> The silent E jumps out! <b>Last night, the monkey hid under the bed.</b>", "Hide, hid! 不发音的 e 跳走了！Last night, the monkey hid under the bed. 昨晚，猴子躲在床底下。", { p: "torch", t0: "Hide-and-seek", snd: "squeak", html: eyes23(304, 262) + lkb23() + beam23(90, 170), look: { hint: "Move the flashlight <small>移动手电筒</small>", x: 90, y: 170, near: 46, hit: 2, spots: [[92, 250], [512, 220], [304, 252]], move: DARK23 } }),
        ["d1", "<b>Hide</b> has a long vowel. <b>Hid</b> has a short vowel.", "hide 里是长元音，hid 里是短元音。", function () { st23({ w: lamps23(), cast: moIn23(300, 316, 0.7) }); setG("sb", vw23("w1", "hide", "day", 150, 110, 60) + vw23("w2", "hide", "night", 450, 110, 60)); light20("d1", { w1: "hide", w2: "hid" }); atW("d1", "long", function () { SFX.whoosh(); add22(trm22("long vowel", "长元音", 150, 172, "day", 30)); }); atW("d1", "short", function () { SFX.pop(); add22(trm22("short vowel", "短元音", 450, 172, "past", 30)); }); H9("d1", 900); }],
        SHAKE23("dq2", "meet", "Here is <b>meet</b>. Light the way for Ben!", "这是 meet（遇见）。给 Ben 照路！", way23(), E23("pond", meet23("Ben", "frog"), 1.35), ["Last night,", "Ben", "met", "a frog."], 2, "<b>Meet, met!</b> Long vowel, short vowel! <b>Last night, Ben met a frog.</b>", "Meet, met! 长元音变短元音！Last night, Ben met a frog. 昨晚，Ben 遇见了一只青蛙。", { p: "torch", t0: "A dark night", html: eyes23(478, 200) + lkb23() + beam23(120, 220), look: { hint: "Move the flashlight <small>移动手电筒</small>", x: 120, y: 220, near: 50, hit: 1, spots: [[260, 210], [440, 226]], move: function (x, y) { DARK23(x, y); put21("bnw", Math.max(110, Math.min(370, x - 40)), 286, 0); } } }),
        VOW23("dq4", "meet", "Last night, Kim", "a lion.", ["e", "ee"], 0, E23("zoo", meet23("Kim", "lion"), 1.35), D_23("zoo", meet23("Kim", "lion"), 1.35), "<b>Last night, Kim ____ a lion.</b> Which vowel goes into <b>meet</b>?", "Last night, Kim … a lion. 昨晚，Kim 遇见了一只狮子。meet 要换成哪个元音？", "<b>Last night, Kim met a lion.</b>", "Last night, Kim met a lion. 昨晚，Kim 遇见了一只狮子。", ["dq4no1", "The sun is up! <b>Meet</b> is for every day. This was last night.", "太阳出来了！meet 说的是每天的事。这是昨晚的事。"], { p: "torch" }),
        PIECE23(2, "dq4p", "Piece two! Put it into the globe!", "第二块碎片！把它放进雪花球！", sha23(2), "<b>Somebody hid behind a tree.</b> Oh! The ears fall off. They are a hat!", "Somebody hid behind a tree. 有人躲在树后面。啊！耳朵掉下来了。原来是一顶帽子！", function (k) { setG("sb", sen23(["Somebody", "hid", "behind a tree."], 1, 1)); light20(k, { s1: "hid" }); atW(k, "fall", hatFalls23); atW(k, "hat", function () { sparkle(370, 250, true); }); }),
        BOARD23("dq5", "The ears are only a hat! Who is it now?", "耳朵只是一顶帽子！现在你觉得是谁？", gAt(300, 294, 1.25, ears23())),
        REST23("dr", "Stand up! Now sit! Now hide! Now ride!", "站起来！坐下！躲起来！滑雪橇！", "Good job! Let's go on!", "真棒！我们继续吧！")
      ]
    },
    { // 4 found, told
      start: function () {},
      steps: [
        SHAKE23("eq1", "find", "This is Snow News! Here is <b>find</b>. Press the replay button!", "这里是雪花新闻！这是 find（找到）。按下重播按钮！", Y23(find23("dog", "bone"), 1.8), I23(find23("dog", "bone"), 1.8), ["Last night,", "the dog", "found", "a bone."], 2, "<b>Find, found!</b> Learn the whole word! <b>Last night, the dog found a bone.</b>", "Find, found! 要把整个词记住！Last night, the dog found a bone. 昨晚，狗找到了一根骨头。", { p: "news", sel: "rpl", its: BUT23, snd: "tune", hint: "Press the red button <small>按红色按钮</small>" }),
        SHAKE23("eq2", "tell", "Here is <b>tell</b>. Take the microphone to the parrot!", "这是 tell（讲）。把话筒递给鹦鹉！", D_23("home", gAt(-74, 0, 1, who22("parrot")("", "")) + gAt(50, 0, 0.88, who22("Ben")("", "")), 1.4), E23("home", tellL23("parrot", ["Ben"], "joke"), 1.35), ["Last night,", "the parrot", "told", "a joke."], 2, "<b>Tell, told!</b> <b>Last night, the parrot told a joke.</b>", "Tell, told! Last night, the parrot told a joke. 昨晚，鹦鹉讲了一个笑话。", { p: "news", act: MIC23 }),
        TAP23("eq3", "find", ["Last night,", "Mia", "found", "a key."], 2, ["when", "who", null, "what"], shop23(0), "<b>Last night, Mia found a key.</b> Tap the past tense verb!", "Last night, Mia found a key. 昨晚，Mia 找到了一把钥匙。点出过去式动词！", "Yes! Mia <b>found</b> a key.", "对！Mia 找到了一把钥匙。", { p: "shop" }),
        WORD23("eq4", "tell", "Last night, the frog", "Kim a secret.", ["told", "tells"], 0, E23("pond", tellL23("frog", ["Kim"], "secret"), 1.35), D_23("pond", tellL23("frog", ["Kim"], "secret"), 1.35), "<b>Last night, the frog ____ Kim a secret.</b> Which word goes in?", "Last night, the frog … Kim a secret. 昨晚，青蛙告诉了 Kim 一个秘密。应该放哪个词？", "<b>Last night, the frog told Kim a secret.</b> Psst!", "Last night, the frog told Kim a secret. 昨晚，青蛙告诉了 Kim 一个秘密。嘘！", ["eq4no1", "The sun is up! <b>Tells</b> is for every day. This was last night.", "太阳出来了！tells 说的是每天的事。这是昨晚的事。"], { p: "news" }),
        PIECE23(3, "eq5", "Piece three! Put it into the globe!", "第三块碎片！把它放进雪花球！", sha23(3), "<b>Somebody found big boots.</b> Stomp, stomp! Maybe it is not a big animal!", "Somebody found big boots. 有人找到了一双大靴子。咚，咚！也许它不是大个子！", function (k) { setG("sb", sen23(["Somebody", "found", "big boots."], 1, 1)); light20(k, { s1: "found" }); atW(k, "stomp", bootsOn23, 1, -500); })
      ]
    },
    { // 5 rode, wrote, the last piece
      start: function () {},
      steps: [
        SHAKE23("fq1", "ride", "Here is <b>ride</b>. Help Ben to the finish line!", "这是 ride（骑）。帮 Ben 冲到终点！", track23(1), track23(0, gAt(460, 302, 1, bikeR23("Ben"))), ["Last night,", "Ben", "rode", "his bike."], 2, "<b>Ride, rode!</b> <b>I</b> changes to <b>O</b>. <b>Last night, Ben rode his bike.</b>", "Ride, rode! i 变成 o。Last night, Ben rode his bike. 昨晚，Ben 骑了自行车。", { p: "race", act: RACE23, snd: "honk" }),
        SHAKE23("fq2", "write", "Here is <b>write</b>. Help Mia with her card!", "这是 write（写）。帮 Mia 写贺卡！", desk23(0, 1), desk23(1, 0), ["Last night,", "Mia", "wrote", "a card."], 2, "<b>Write, wrote!</b> <b>Last night, Mia wrote a card.</b>", "Write, wrote! Last night, Mia wrote a card. 昨晚，Mia 写了一张贺卡。", { p: "card", act: PEN23 }),
        ORDER23("fq4", "sea", "We are under the sea! Build the sentence!", "我们到海底啦！把句子拼出来！", octo23(0), [["wrote", ""], ["a song.", ""], ["the octopus", ""]], [2, 0, 1], ["Last night,", "the octopus", "wrote", "a song."], 2, "<b>Last night, the octopus wrote a song.</b>", "Last night, the octopus wrote a song. 昨晚，章鱼写了一首歌。",
          [["fq4no0", "First we need to know who. Look at the picture. Who is there?", "先要知道是谁。看看图，里面是谁？"], ["fq4no1", "Good start! After who, put the verb.", "开头对了！说完“谁”，再放动词。"], ["fq4no2", "Can a song write? No! First, tell who.", "歌会写字吗？不会！先说是谁。"]]),
        PIECE23(4, "fq5", "The last piece! Put it into the globe!", "最后一块碎片！把它放进雪花球！", sha23(4), "<b>Somebody wrote a note.</b> Let's read it!", "Somebody wrote a note. 有人写了一张字条。我们来读一读！", function (k) { setG("sb", sen23(["Somebody", "wrote", "a note."], 1, 1)); light20(k, { s1: "wrote" }); }),
        VOW23("fq6", "ride", "Last night, I", "the red sled.", ["o", "i"], 0, sha23(5), in23('<g class="rid23"><g class="jog23">' + sled23([bod23(1)]) + "</g></g>", 1, 1.35), "<b>Last night, I ____ the red sled.</b> Which vowel goes into <b>ride</b>?", "Last night, I … the red sled. 昨晚，我滑了红雪橇。ride 要换成哪个元音？", "<b>Last night, I rode the red sled.</b> Look who it is!", "Last night, I rode the red sled. 昨晚，我滑了红雪橇。看看是谁！", ["fq6no1", "The sun is up! <b>Ride</b> is for every day. This was last night.", "太阳出来了！ride 说的是每天的事。这是昨晚的事。"], { p: "note", more: function (k) { atW(k, "look", function () { go23(ride23x("duck")); later(function () { SFX.quack(); }, 900); }, 1, -300); } }),
        BACK23()
      ]
    },
    { // 6 the film of last night
      start: function () {},
      steps: [
        CRANK23("gq0", "But why? Turn the crank, and watch last night!", "可是为什么呢？转动手柄，看看昨晚的事！"),
        ["gq1", "Tap the past tense verb in every sentence!", "点出每句话里的过去式动词！", function () { st23({ p: "cinema", g: snow23({ night: 1, snow: 1 }) }); setG("ui", filmDots23(0)); setG("sb", sen23(["I", "found", "big boots."], 1, 0)); },
          { act9: "film", hint: "Tap the past tense verb <small>点过去式动词</small>", L: [
            [["I", "found", "big boots."], "f1", "I found big boots. 我找到了一双大靴子。", I23(gAt(-20, 0, 1, duckL23()) + gAt(74, 0, 1.15, '<g class="tlk23">' + boots23() + "</g>") , 1.5)],
            [["I", "rode", "the red sled."], "f2", "I rode the red sled. 我滑了红雪橇。", ride23x("duck")],
            [["I", "met", "a little bird."], "f3", "I met a little bird. 我遇见了一只小鸟。", I23(gAt(-70, 0, 1.05, duckL23()) + cold23(70), 1.5)],
            [["I", "gave", "the bird my hat."], "f4", "I gave the bird my hat. 我把帽子送给了小鸟。", I23(gAt(-70, 0, 1.05, who22("duck")("", "")) + warm23(70), 1.5)],
            [["I", "told", "the bird, “Let’s go home!”"], "f5", "I told the bird, “Let’s go home!” 我对小鸟说：“我们回家吧！”", in23('<g class="rid23"><g class="jog23">' + sled23([side23("duck"), gAt(0, 0, 0.9, warm23(0))]) + "</g></g>", 0, 1.35)]
          ] }],
        ["ga1", "The little bird was cold and lost. The duck helped it. Thank you, duck!", "小鸟又冷又迷了路，是鸭子帮了它。谢谢你，鸭子！", function () { st23({ w: crowd23({ sled: 1, arm: "up" }), cast: cast23(), act: gAt(300, 242, 0.85, warm23(0)) }); atW("ga1", "cold", function () { SFX.tweet(); }); atW("ga1", "duck", function () { sparkle(482, 220, true); SFX.quack(); }); atW("ga1", "thank", function () { sparkle(300, 240, true); SFX.cheer(); }); H9("ga1", 1100); }]
      ]
    },
    { // 7 two quizzes and the poster
      start: function () {},
      steps: [
        ["hq1", "Quiz time! What is the past tense of <b>find</b>? Press a buzzer!", "抢答时间到！find 的过去式是哪一个？按下抢答器！", function () { st23({ p: "quiz", g: D_23("home", find23x(), 1.5), t: "Every day", its: ["told", "rode", "found"].map(function (t, i) { return itm("p" + i, buz23(i, t)); }).join("") }); setG("ui", pl23("pb", "find", 54, 70, "day", 28)); light20("hq1", { pb: "find" }); SFX.drum(); },
          { act9: "car", tp: true, items: ["p0", "p1", "p2"], ans: 2, hint: "Press a buzzer <small>按一个抢答器</small>",
            good: function (i) { cls("p" + i, "prs23"); later(function () { setG("its", ""); setG("sb", pl23("wd", "found", 300, PC.vy, "night", 44)); }, 500); go23(E23("home", find23x(), 1.5)); SFX.cheer(); return 1200; },
            bad: function (i) { shkc23("p" + i); go23(i ? track23(0, gAt(330, 302, 1, bikeR23("Ben"))) : E23("home", tellL23("parrot", ["Ben"], "joke"), 1.35)); return 1200; }, back: function () { go23(D_23("home", find23x(), 1.5), "Every day"); },
            onOk: function () { atW("hq1ok", "last", function () { setG("ui", pair23("find")); setG("sb", sen23(["Last night,", "the cat", "found", "a sock."], 2, 1)); }, 1, -80); light20("hq1ok", { s2: "found", wd: "found" }); H9("hq1ok", 900); }, ok: ["hq1ok", "Yes! <b>Find, found! Last night, the cat found a sock.</b>", "对！Find, found! Last night, the cat found a sock. 昨晚，小猫找到了一只袜子。"],
            nos: [["hq1no0", "Ha, ha! <b>Told</b> is the past tense of <b>tell</b>.", "哈哈！told 是 tell 的过去式。"], ["hq1no1", "Ring, ring! <b>Rode</b> is the past tense of <b>ride</b>.", "叮铃铃！rode 是 ride 的过去式。"], null] }],
        ["hq2", "One of these already happened. Which one?", "有一件事已经发生了。是哪一件？", function () { st23({ p: "quiz2", g: snow23({ night: 1, snow: 1 }), its: [0, 1, 2].map(function (i) { return itm("p" + i, rwq23(i)); }).join("") }); },
          { act9: "car", tp: true, items: ["p0", "p1", "p2"], ans: 1, hint: "Tap a sentence <small>点一个句子</small>",
            good: function (i) { $("p" + i).firstChild.innerHTML = rwq23(i, "#1F8F55"); go23(E23("wood", meet23("bear", ["Kim", "Ben"]), 1.3)); later(function () { st23({ p: "quiz", g: E23("wood", meet23("bear", ["Kim", "Ben"]), 1.3) }); setG("sb", sen23(["We", "met", "a bear."], 1, 1)); setG("ui", pair23("meet")); }, 1150); return 1300; },
            bad: function (i) { $("p" + i).firstChild.innerHTML = rwq23(i, "#E5533D"); go23(i ? D_23("home", gAt(-80, 0, 1, write23("Kim", "song")) + gAt(80, 0, 1, write23("Ben", "song"))) : D_23("wood", sit23(["Kim", "Ben"], "log")), "Every day"); return 1200; },
            back: function (i) { $("p" + i).firstChild.innerHTML = rwq23(i); go23(snow23({ night: 1, snow: 1 })); }, onOk: function () { light20("hq2ok", { s1: "met", pp: "met" }); add22(vlab23(1)); H9("hq2ok", 900); }, ok: ["hq2ok", "Yes! <b>We met a bear.</b> <b>Met</b> tells us it already happened.", "对！We met a bear. 我们遇见了一只熊。met 告诉我们：事情已经发生了。"],
            nos: [["hq2no0", "<b>We sit on a log.</b> <b>Sit</b> is for every day.", "We sit on a log. 我们坐在木头上。sit 说的是每天的事。"], null, ["hq2no2", "<b>We write a song.</b> <b>Write</b> is for every day.", "We write a song. 我们写歌。write 说的是每天的事。"]] }],
        ["z1", "<b>Past tense</b> means it already happened. <b>Yesterday. Last night.</b>", "过去式表示事情已经发生了。线索词：yesterday（昨天），last night（昨晚）。", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap23" id="poster"></div>'); post23(); $("pr_1").classList.add("lit"); light20("z1", { e1a: "yesterday", e1b: "last night" }); H9("z1", 700); }],
        ["z2", "An <b>irregular verb</b> does not add E D.", "不规则动词的过去式不加 ed。", lit23(2, "z2", {})],
        ["z3", "<b>I</b> changes to <b>A</b>. <b>Sit, sat. Give, gave.</b>", "i 变成 a。Sit, sat. Give, gave.", lit23(3, "z3", { e3a: "sit", e3b: "sat", e3c: "give", e3d: "gave" })],
        ["z4", "Long vowel, short vowel. <b>Hide, hid. Meet, met.</b>", "长元音变成短元音。Hide, hid. Meet, met.", lit23(4, "z4", { e4a: "hide", e4b: "hid", e4c: "meet", e4d: "met" })],
        ["z5", "Learn the whole word. <b>Find, found. Tell, told.</b>", "把整个词记住。Find, found. Tell, told.", lit23(5, "z5", { e5a: "find", e5b: "found", e5c: "tell", e5d: "told" })],
        ["z6", "<b>I</b> changes to <b>O</b>. <b>Ride, rode. Write, wrote.</b>", "i 变成 o。Ride, rode. Write, wrote.", lit23(6, "z6", { e6a: "ride", e6b: "rode", e6c: "write", e6d: "wrote" })],
        ["z7", "Not every verb changes like this. Learn these eight!", "不是每个动词都这样变。所以要把这八个词记住！", function () { H9("z7", 600); }],
        ["z8", "Great work! Now let's play some games!", "做得真棒！现在去玩游戏吧！", function () { document.body.classList.remove("posterMode"); st23({ w: crowd23({ sled: 1, arm: "up" }), act: gAt(300, 242, 0.85, warm23(0)) }); SFX.song(); confetti7(); saveAt(0); }]
      ]
    }
  ];
  // the cat finds a red sock in a basket of clean clothes
  function find23x() { return gAt(-46, 0, 1, who22("cat")("up", "")) + '<g class="fnd23">' + gAt(46, -50, 1.4, thing23("sock")) + '</g><path d="M4 -34 H90 L80 2 H14Z" fill="#E8C08A"' + s19("#7A4A12", 4) + '/><path d="M8 -22 H86 M12 -10 H83"' + s19("#7A4A12", 3) + "/>"; }
  /* ---------- steps ---------- */
  // the little bird: cold and lost, then warm in the pink hat (feet at x)
  function cold23(x) { return gAt(x, 0, 1, '<g class="brr23">' + perf19("bird", {}) + "</g>" + flk22(-40, -84, 0.9) + flk22(36, -92, 0.9)); }
  function warm23(x) { return gAt(x, 0, 1, perf19("bird", {}) + gAt(12, -56, 0.62, ears23())); }
  function lit23(n, key, m) { return function () { $("pr_" + n).classList.add("lit"); SFX.pop(); light20(key, m); H9(key, 700); }; }
  function post23() {
    var N = ["", "#43208A", "#EDE4FF"], B = ["", "#1D3F8A", "#EAF1FF"], G = ["", "#0E5A2E", "#DDF6E5"], O = ["", "#8A5A08", "#FFF3C9"];
    function row(n, C, t, zh, h, mean, ex) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + C[1] + ";background:" + C[2] + '"><div class="pn" style="color:' + C[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + '</small></div><svg class="ptr" viewBox="110 90 380 216" preserveAspectRatio="xMidYMid slice">' + kill19(h) + '</svg><div class="pt">' + (mean ? '<span class="mn">' + mean + "</span>" : "") + '<span class="exm">' + ex + "</span></div></div>"; }
    function b(t, k, id) { var c = D23[k] || D22.time; return '<b id="' + id + '" style="background:#fff;color:' + c[1] + '">' + t + "</b>"; }
    function two(n, a, p, c, q) { return '<span class="pr23">' + b(a, "day", "e" + n + "a") + "→ " + b(p, "night", "e" + n + "b") + '</span> <span class="pr23">' + b(c, "day", "e" + n + "c") + "→ " + b(q, "night", "e" + n + "d") + "</span>"; }
    $("poster").innerHTML = '<div class="zhead">' + '<svg viewBox="-215 -300 430 305">' + kill19(globe23("zg", snow23({ night: 1 }), {})) + '</svg>The SNOW GLOBE POSTER</div>' +
      row(1, N, "past tense", "过去式", I23(who22("dog")("", "o"), 1.6), "It already happened.", b("yesterday", "", "e1a") + b("last night", "", "e1b")) +
      row(2, G, "irregular verb", "不规则动词", snow23({}) + gAt(230, 210, 1.5, pl23("x", "sit", 0, 0, "day", 40)) + gAt(400, 200, 1.3, ed23("")), "It does not add ed.", "") +
      row(3, B, "i → a", "i 变成 a", E23("home", sit23("cat", "drum"), 1.35), "", two(3, "sit", "sat", "give", "gave")) +
      row(4, O, "long → short", "长元音 → 短元音", E23("bed", hid23("monkey", "bed"), 1.6), "", two(4, "hide", "hid", "meet", "met")) +
      row(5, N, "whole word", "整个记住", I23(find23("dog", "bone"), 1.4), "", two(5, "find", "found", "tell", "told")) +
      row(6, B, "i → o", "i 变成 o", env23("wood", 0, bikeR23("Ben"), 1.35), "", two(6, "ride", "rode", "write", "wrote")); SFX.ding();
  }
