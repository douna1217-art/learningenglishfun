  /* ===================== Who Is Behind the Mask?: irregular past tense verbs, the whole word changes ===================== */
  var XL13 = {
    j0: ["j0", "You guessed the bear. Good try! It was a big surprise!", "你猜的是熊。猜得不错！这真是个大惊喜！"],
    j1: ["j1", "You guessed the duck. You found one of them! Great work!", "你猜的是鸭子。你找到了其中一个！真棒！"],
    j2: ["j2", "You guessed Ben. You found one of them! Great work!", "你猜的是 Ben。你找到了其中一个！真棒！"],
    j3: ["j3", "You guessed the frog. Good try! It was a big surprise!", "你猜的是青蛙。猜得不错！这真是个大惊喜！"],
    j4: ["j4", "What a big surprise!", "真是个大惊喜！"]
  }, SPK9 = {};
  "a0 aq0ok b0 bq0ok b1 bq9 c0 cq9 dq9 dr drg eq9 f0 fq0ok g0 z9".split(" ").forEach(function (k) { SPK9[k] = "m"; });
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  var MORN = ball25({ day: 1, empty: 1 }), Y_ = "Yesterday,";
  BP26 = [on26(ball25(), guest25({ feet: "four" }), 2.5), ball25() + gAt(270, 300, 1.25, guest25({ feet: "four" })) + gAt(470, 150, 1.4, '<rect x="-62" y="-30" width="124" height="54" rx="16" fill="#fff"' + s19(K19, 4) + "/>" + tt9("Quack!", 0, 9, 32, K19, 800)), studio25() + gAt(190, 300, 0.95, moD26(0, 0, 1)) + gAt(270, 300, 1.2, cam16(1)) + gAt(450, 300, 1.1, guest25({ feet: "four" })), on26(kit26(), gfood26(), 1.3), school26("").replace(/[\s\S]*/, ball25() + going26("Ben", 330, 300, 1.4) + going26("duck", 210, 300, 1.4))];

  var S = [
    { // 0 the party, and what the past tense is
      start: function () {},
      steps: [
        ["a0", "Yesterday was the big costume party!", "昨天是盛大的化装舞会！", function () { st26({ pic: ball25() + gAt(120, 296, 1.15, who22("lion")("up", "") + gAt(0, -98, 1, topH25())) + gAt(232, 296, 1.15, dance25("cat")) + gAt(360, 296, 1.15, dance25("Kim")) + gAt(484, 296, 1.15, hold25("monkey", "bal")) }); SFX.tune(); H9("a0", 500); }],
        ["a1", "A mystery guest walked in. A long coat, a big hat, and a mask!", "来了一位神秘的客人。长大衣，大帽子，还戴着面具！", function () { st26({ pic: ball25(), grp: '<g class="win26">' + gAt(300, 300, 1.35, guest25({})) + "</g>" }); [500, 1000, 1500, 2000].forEach(function (t) { later(SFX.stomp, t); }); atW("a1", "mask", function () { st26({ pic: ball25(), grp: gAt(300, 640, 3.3, guest25({})) }); SFX.whoosh(); SFX.chime(); }, 1, -250); H9("a1", 1100); }],
        GUESS26("aq0", "Who is behind the mask? The bear, the duck, Ben, or the frog?", "面具后面是谁？熊、鸭子、Ben，还是青蛙？", ball25() + gAt(300, 306, 0.82, guest25({})), "Good guess! Let's look for clues!", "猜得不错！我们来找线索吧！"),
        ["a2", "<b>Every day, the dog walks. Yesterday, the dog walked.</b> It already happened. That is the <b>past tense</b>.", "Every day, the dog walks. 狗每天都散步。Yesterday, the dog walked. 狗昨天散步了。事情已经发生了，要用过去式。", function () {
          function pn(x, day) { return gAt(x, 196, 1, photo25("", scene20("park") + going26("dog", 340, 300, 1.9), "", 268)) + pl26("", day ? "Every day" : "Yesterday", x, 292, day ? "day" : "past", 24).replace('id=""', ""); }
          st26({ pic: '<rect width="600" height="330" fill="#CFE6FF"/>', grp: pn(152, 1), act: "" }); sen26(["Every day,", "the dog", "walks."], 2, "day"); light20("a2", { s0: "every day", s1: "the dog", s2: "walks" });
          atW("a2", "yesterday", function () { $("grp").insertAdjacentHTML("beforeend", '<g class="pop">' + pn(448, 0) + "</g>"); sen26([Y_, "the dog", "walked."], 2, "past"); SFX.rewind(); }, 1, -150); atW("a2", "past", function () { add22(lab26(2)); cls("s2", "glo20"); }); H9("a2", 1200); }],
        ["a3", "Some verbs put on a costume for yesterday. <b>Sit, sat!</b>", "有些动词到了“昨天”要换装。Sit, sat!", function () {
          st26({ pic: run25(), grp: '<g id="vb" class="mv" style="transform:translate(110px,300px)">' + gAt(0, 0, 1.4, verb25("sit", "day")) + "</g>" }); SFX.tune(); atW("a3", "costume", function () { put21("vb", 300, 262, 800); later(function () { setG("vb", ""); fx(poof20(300, 180, 1.8)); SFX.poof(); }, 850); }, 1, -700);
          atW("a3", "sat", function () { setG("vb", gAt(0, 0, 1.4, verb25("sat", "past"))); put21("vb", 440, 304, 700); SFX.chime(); }, 1, -500); H9("a3", 1300); }],
        ["a4", "They are <b>irregular verbs</b>. We don't add E D. We learn the whole word!", "它们是不规则动词。过去式不加 ed，要把整个词记住！", function () { st26({ pic: run25(), grp: gAt(130, 300, 1.25, verb25("sit", "day")) + gAt(470, 300, 1.25, verb25("sat", "past")) }); atW("a4", "irregular", function () { add22(trm22("irregular verbs", "不规则动词", 300, 12, "past", 34)); }); H9("a4", 1000); }]
      ]
    },
    { // 1 the hall in the morning: have had, make made
      start: function () {},
      steps: [
        ALL26("bq0", "Good morning, detectives! Look at the floor! Tap the footprints!", "早上好，小侦探！看地板！点一点脚印！", function () { st26({ pic: MORN, cast: moD26(44, 232, 0.6) + boD26(558, 232, 0.5) }); SFX.tick(); }, [0, 1, 2, 3].map(function (i) { return print26(i); }), function (i, n) { return print26(i, n); }, "Tap all the footprints <small>点出所有的脚印</small>", "stomp", "One, two, three, four! But they don't look the same!", "一、二、三、四！可是它们长得不一样！", function () { H9("bq0ok", 700); }),
        DAY26("b1", "have", "<b>Every day, I have my hat.</b>", "Every day, I have my hat. 我每天都有这顶帽子。", "full", scene20("garden") + moD26(300, 304, 1.25), ["Every day,", "I", "have", "my hat."], 2),
        COAT26("bq1", "have", "What about yesterday? Put the costume on <b>have</b>!", "说昨天的事，该怎么说呢？给 have 换上衣服！", "<b>Have, had! Yesterday, the lion had a red balloon.</b>", "Have, had! Yesterday, the lion had a red balloon. 昨天，狮子有一个红气球。", "full", on26("park", hold25("lion", "bal"), 1.4, { x: 176 }), [Y_, "the lion", "had", "a red balloon."], 2),
        PAST26("b2", "have", "<b>Had</b> is the past tense of <b>have</b>. <b>Yesterday, the cat had an umbrella.</b>", "had 是 have 的过去式。Yesterday, the cat had an umbrella. 昨天，小猫有一把伞。", "full", rain26(hold25("cat", "umb")), [Y_, "the cat", "had", "an umbrella."], 2),
        TAP26("bq2", "have", [Y_, "the dog", "had", "a blue hat."], 2, ["when", "who", null, "what"], "full", on26(snow23({ bare: 1 }), hold25("dog", "hat"), 1.45, { x: 180 }), "<b>Yesterday, the dog had a blue hat.</b> Tap the past tense verb!", "Yesterday, the dog had a blue hat. 昨天，狗有一顶蓝帽子。点出过去式动词！", "Yes! The dog <b>had</b> a blue hat.", "对！The dog had a blue hat. 狗有一顶蓝帽子。"),
        DAY26("b3", "make", "<b>Every day, the bears make pies.</b>", "Every day, the bears make pies. 两只熊每天都做馅饼。", "full", pies26(), ["Every day,", "the bears", "make", "pies."], 2),
        COAT26("bq3", "make", "Now yesterday! Put the costume on <b>make</b>!", "现在说昨天的事！给 make 换上衣服！", "<b>Make, made! Yesterday, Mia made a mask.</b>", "Make, made! Yesterday, Mia made a mask. 昨天，Mia 做了一个面具。", "full", home26(mak25("Mia", "mask"), 1.5), [Y_, "Mia", "made", "a mask."], 2),
        PAST26("b4", "make", "<b>Made</b> is the past tense of <b>make</b>. <b>Yesterday, Kim made a sandcastle.</b>", "made 是 make 的过去式。Yesterday, Kim made a sandcastle. 昨天，Kim 堆了一座沙堡。", "full", scene20("beach") + gAt(270, 300, 1.4, mak25("Kim", "sand")), [Y_, "Kim", "made", "a sandcastle."], 2),
        WORD26("bq4", "make", "Yesterday, we", "a cake.", ["made", "make"], 0, "full", scene20("kitchen") + gAt(280, 296, 1.4, mak25("Mia", "cake")) + gAt(420, 296, 1.3, who22("Kim")("up", "")), "<b>Yesterday, we ____ a cake.</b> Which verb goes in?", "Yesterday, we … a cake. 昨天，我们做了一个蛋糕。应该放哪个动词？", "<b>Yesterday, we made a cake.</b>", "Yesterday, we made a cake. 昨天，我们做了一个蛋糕。", ["bq4no1", "<b>Make</b> is for every day. This was yesterday.", "make 说的是每天的事。这是昨天的事。"]),
        ["b9", "Clue one! <b>The guest had four feet.</b>", "第一条线索！The guest had four feet. 客人有四只脚。", function () { st26({ pic: ball25(), grp: gAt(300, 296, 2.7, guest25({ feet: "four" })) }); sen26(["The guest", "had", "four feet."], 1, "past"); litS26("b9", ["the guest", "had", "four feet"]); atW("b9", "four", function () { [0, 1, 2, 3].forEach(function (i) { later(SFX.stomp, i * 170); }); }); H9("b9", 1300); }],
        GUESS26("bq9", "Four feet? How strange! Who is it now?", "四只脚？好奇怪！现在你觉得是谁？", MORN)
      ]
    },
    { // 2 the security room: say said, do did
      start: function () {},
      steps: [
        ["c0", "This is the security room. The camera saved everything!", "这里是监控室。摄像头把什么都录下来了！", function () { st26({ f: "tv", pic: snow26(), t: "EVERY DAY", cast: castTv26() }); setG("tvl", ""); SFX.whir(); atW("c0", "camera", function () { setG("scr", ball25() + gAt(300, 300, 1.2, guest25({}))); setG("tvl", tvl26()); SFX.click(); }); H9("c0", 700); }],
        DAY26("c1", "say", "<b>Every day, we say hello.</b>", "Every day, we say hello. 我们每天都打招呼。", "tv", school26(gAt(230, 310, 1.35, hello26("Kim", "Mia"))), ["Every day,", "we", "say", "hello."], 2),
        REW26("cq1", "say", "What about yesterday? Press rewind!", "昨天呢？按倒带键！", "<b>Say, said! Yesterday, the cat said hello.</b>", "Say, said! Yesterday, the cat said hello. 昨天，小猫打了招呼。", school26(gAt(230, 310, 1.35, hello26("Kim", "Mia"))), on26("park", say25("cat", "Hello!"), 1.45), [Y_, "the cat", "said", "hello."], 2),
        PAST26("c2", "say", "<b>Said</b> is the past tense of <b>say</b>. <b>Yesterday, the parrot said good night.</b>", "said 是 say 的过去式。Yesterday, the parrot said good night. 昨天，鹦鹉说了晚安。", "tv", on26("garden", say25("parrot", "Good night!"), 1.4, { night: 1 }), [Y_, "the parrot", "said", "good night."], 2),
        TAP26("cq2", "say", [Y_, "the lion", "said", "thank you."], 2, ["when", "who", null, "what"], "tv", on26("garden", say25("lion", "Thank you!"), 1.4), "<b>Yesterday, the lion said thank you.</b> Tap the past tense verb!", "Yesterday, the lion said thank you. 昨天，狮子说了谢谢。点出过去式动词！", "Yes! The lion <b>said</b> thank you.", "对！The lion said thank you. 狮子说了谢谢。"),
        DAY26("c3", "do", "<b>Every day, we do a dance.</b>", "Every day, we do a dance. 我们每天都跳舞。", "tv", on26("park", two26(dance25("Kim"), dance25("Mia"), 60), 1.6), ["Every day,", "we", "do", "a dance."], 2),
        REW26("cq3", "do", "Now yesterday! Press rewind!", "现在看昨天！按倒带键！", "<b>Do, did! Yesterday, the bear did a dance.</b>", "Do, did! Yesterday, the bear did a dance. 昨天，熊跳了一支舞。", on26("park", two26(dance25("Kim"), dance25("Mia"), 60), 1.6), on26(run25(), dance25("bear"), 1.7), [Y_, "the bear", "did", "a dance."], 2),
        PAST26("c4", "do", "<b>Did</b> is the past tense of <b>do</b>. <b>Yesterday, the frog did a trick.</b>", "did 是 do 的过去式。Yesterday, the frog did a trick. 昨天，青蛙表演了一个杂技。", "tv", on26(run25(), jug25("frog"), 1.7), [Y_, "the frog", "did", "a trick."], 2),
        WORD26("cq4", "do", "Yesterday, the dog", "a trick.", ["said", "did"], 1, "tv", on26(run25(), jug25("dog"), 1.6), "<b>Yesterday, the dog ____ a trick.</b> Which verb goes in?", "Yesterday, the dog … a trick. 昨天，狗表演了一个杂技。应该放哪个动词？", "<b>Yesterday, the dog did a trick.</b>", "Yesterday, the dog did a trick. 昨天，狗表演了一个杂技。", ["cq4no0", "<b>Said</b> is the past tense of <b>say</b>. The dog is not talking. Look at the balls!", "said 是 say 的过去式。狗没有说话。看看那些球！"]),
        ["c8", "Clue two! <b>The guest said, “Hello!”</b>", "第二条线索！The guest said, “Hello!” 客人说：“你好！”", function () { st26({ f: "tv", pic: ball25() + gAt(230, 310, 1.35, guest25({ arm: "up" })) + '<g id="bbl"></g>', cast: castTv26() }); sen26(["The guest", "said,", "“Hello!”"], 1, "past"); litS26("c8", ["the guest", "said", "hello"]); atW("c8", "hello", function () { setG("bbl", bub26("Hello!")); SFX.pop(); }); H9("c8", 900); }],
        ["c9", "Then <b>the guest said, “Quack!”</b> What?", "然后 the guest said, “Quack!” 客人说：“嘎！”什么？", function () { st26({ f: "tv", pic: ball25() + gAt(230, 310, 1.35, guest25({})) + '<g id="bbl"></g>', cast: castTv26() }); sen26(["The guest", "said,", "“Quack!”"], 1, "past"); litS26("c9", ["the guest", "said", "quack"]); atW("c9", "quack", function () { setG("bbl", bub26("Quack!")); SFX.quack(); }); H9("c9", 1100); }]
      ]
    },
    { // 3 the photo studio: see saw, take took
      start: function () {},
      steps: [
        DAY26("d1", "see", "Say cheese! This is the photo studio. <b>Every day, we see birds.</b>", "笑一笑！这里是照相馆。Every day, we see birds. 我们每天都看见小鸟。", "photo", on26("park", two26(look25("Kim"), look25("Ben"), 46), 1.3).replace(/$/, birds26()), ["Every day,", "we", "see", "birds."], 2),
        SNAP26("dq1", "see", "What about yesterday? Press the camera!", "昨天呢？点一下相机！", "<b>See, saw! Yesterday, Ben saw a lion.</b>", "See, saw! Yesterday, Ben saw a lion. 昨天，Ben 看见了一只狮子。", zoo25({ lion: 1 }) + gAt(262, 296, 1.35, look25("Ben")), [Y_, "Ben", "saw", "a lion."], 2, { y: 190 }),
        PAST26("d2", "see", "<b>Saw</b> is the past tense of <b>see</b>. <b>Yesterday, the cat saw the moon.</b>", "saw 是 see 的过去式。Yesterday, the cat saw the moon. 昨天，小猫看见了月亮。", "photo", on26("garden", scope25("cat"), 1.4, { night: 1 }), [Y_, "the cat", "saw", "the moon."], 2),
        TAP26("dq2", "see", [Y_, "Kim", "saw", "a big cake."], 2, ["when", "who", null, "what"], "photo", scene20("kitchen") + gAt(210, 296, 1.35, look25("Kim")) + gAt(390, 296, 1.25, big25("cake")), "<b>Yesterday, Kim saw a big cake.</b> Tap the past tense verb!", "Yesterday, Kim saw a big cake. 昨天，Kim 看见了一个大蛋糕。点出过去式动词！", "Yes! Kim <b>saw</b> a big cake.", "对！Kim saw a big cake. Kim 看见了一个大蛋糕。"),
        DAY26("d3", "take", "<b>Every day, we take photos.</b>", "Every day, we take photos. 我们每天都拍照。", "full", on26(studio25(), pho25("Mia", "Kim"), 1.4), ["Every day,", "we", "take", "photos."], 2, function () { SFX.click(); }),
        HANG26("dq3", "take", "Now yesterday! Hang up the wet photo!", "现在看昨天！把湿照片挂起来！", "<b>Take, took! Yesterday, the monkey took a photo.</b>", "Take, took! Yesterday, the monkey took a photo. 昨天，猴子拍了一张照片。", on26("beach", pho25("monkey", "lion"), 1.4), [Y_, "the monkey", "took", "a photo."], 2),
        PAST26("d4", "take", "<b>Took</b> is the past tense of <b>take</b>. <b>Yesterday, the dog took a bath.</b>", "took 是 take 的过去式。Yesterday, the dog took a bath. 昨天，狗洗了个澡。", "photo", home26(bath25("dog"), 1.5), [Y_, "the dog", "took", "a bath."], 2),
        WORD26("dq4", "take", "Yesterday, we", "a bus.", ["take", "took"], 1, "photo", bus26(), "<b>Yesterday, we ____ a bus.</b> Which verb goes in?", "Yesterday, we … a bus. 昨天，我们坐了公共汽车。应该放哪个动词？", "<b>Yesterday, we took a bus.</b>", "Yesterday, we took a bus. 昨天，我们坐了公共汽车。", ["dq4no0", "<b>Take</b> is for every day. This was yesterday.", "take 说的是每天的事。这是昨天的事。"]),
        LENS26("dq8", "Clue three! <b>Mo took a photo</b> of the guest. Move the magnifying glass!", "第三条线索！Mo took a photo. Mo 给客人拍了一张照片。移动放大镜！", "<b>We saw two orange feet!</b>", "We saw two orange feet! 我们看见了两只橙色的脚！"),
        GUESS26("dq9", "Orange feet! Who is it now?", "橙色的脚！现在你觉得是谁？", dark26()),
        REST26("dr", "Stand up! Stomp like a bear! Jump like a frog! Walk like a duck!", "站起来！像熊一样跺脚！像青蛙一样跳！像鸭子一样走！", "Good job! Let's go on!", "真棒！我们继续吧！")
      ]
    },
    { // 4 the kitchen at night: eat ate, go went
      start: function () {},
      steps: [
        DAY26("e1", "eat", "It is night. We are in the kitchen. <b>Every day, we eat apples.</b>", "天黑了，我们来到厨房。Every day, we eat apples. 我们每天都吃苹果。", "full", on26(kit26(), two26(eat25("Kim", "apple"), eat25("Ben", "apple"), 66), 1.35), ["Every day,", "we", "eat", "apples."], 2),
        MAG26("eq1", "What about yesterday? Same letters, new order: <b>A, T, E</b>. Move the magnets!", "昨天呢？字母一样，顺序变了：a, t, e。移动冰箱贴！", "<b>Eat, ate! Yesterday, the bear ate a pizza.</b>", "Eat, ate! Yesterday, the bear ate a pizza. 昨天，熊吃了一个比萨饼。", on26("kitchen", eat25("bear", "pizza"), 1.45), [Y_, "the bear", "ate", "a pizza."], 2,
          [["eq1no0", "The first letter is not T. <b>Ate</b> starts with the vowel A.", "第一个字母不是 t。ate 的开头是元音 a。"], ["eq1no1", "Good start! After A comes T.", "开头对了！a 后面是 t。"], ["eq1no2", "<b>Ate</b> does not start with E. The silent E is at the end.", "ate 的开头不是 e。不发音的 e 在最后。"]]),
        PAST26("e2", "eat", "<b>Ate</b> is the past tense of <b>eat</b>. <b>Yesterday, the monkey ate a banana.</b>", "ate 是 eat 的过去式。Yesterday, the monkey ate a banana. 昨天，猴子吃了一根香蕉。", "full", on26("park", eat25("monkey", "banana"), 1.5), [Y_, "the monkey", "ate", "a banana."], 2),
        TAP26("eq2", "eat", [Y_, "the lion", "ate", "a cake."], 2, ["when", "who", null, "what"], "full", on26("kitchen", eat25("lion", "cake"), 1.4), "<b>Yesterday, the lion ate a cake.</b> Tap the past tense verb!", "Yesterday, the lion ate a cake. 昨天，狮子吃了一块蛋糕。点出过去式动词！", "Yes! The lion <b>ate</b> a cake.", "对！The lion ate a cake. 狮子吃了一块蛋糕。"),
        DAY26("e3", "go", "<b>Every day, we go to school.</b>", "Every day, we go to school. 我们每天都上学。", "full", school26(going26("Kim", 250, 314, 1.35, { bag: 1 }) + going26("Ben", 150, 314, 1.35, { bag: 1 })), ["Every day,", "we", "go", "to school."], 2),
        DOOR26("eq3", "Now yesterday! This is a surprise. Open the door for <b>go</b>!", "现在说昨天！会有惊喜哦。给 go 打开门！", "<b>Go, went! Yesterday, the bear went to the beach.</b>", "Go, went! Yesterday, the bear went to the beach. 昨天，熊去了海滩。", "card", scene20("beach") + going26("bear", 330, 300, 1.5, { bag: 1 }), [Y_, "the bear", "went", "to the beach."], 2),
        PAST26("e4", "go", "<b>Went</b> is the past tense of <b>go</b>. They don't look alike! <b>Yesterday, Mia went to the zoo.</b>", "went 是 go 的过去式。它们一点儿也不像！Yesterday, Mia went to the zoo. 昨天，Mia 去了动物园。", "card", zoo25({ lion: 1 }) + going26("Mia", 240, 306, 1.35), [Y_, "Mia", "went", "to the zoo."], 2, { y: 190 }),
        WORD26("eq4", "go", "Yesterday, the dog", "to the park.", ["ate", "went"], 1, "card", scene20("park") + going26("dog", 330, 302, 1.5), "<b>Yesterday, the dog ____ to the park.</b> Which verb goes in?", "Yesterday, the dog … to the park. 昨天，狗去了公园。应该放哪个动词？", "<b>Yesterday, the dog went to the park.</b>", "Yesterday, the dog went to the park. 昨天，狗去了公园。", ["eq4no0", "<b>Ate</b> is the past tense of <b>eat</b>. The dog is not eating. Look at its feet!", "ate 是 eat 的过去式。狗没有在吃东西。看看它的脚！"]),
        ALL26("eq8", "Crumbs! Somebody was here! Tap the food!", "有碎屑！有人来过这里！点一点食物！", function () { st26({ pic: kit26('<path d="M96 262 H504 V280 H96Z" fill="#A8672F"' + s19("#5A3410", 5) + '/><path d="M124 282 V330 M476 282 V330"' + s19("#5A3410", 12) + "/>"), cast: cast26() }); SFX.squeak(); }, [half26(0), half26(1)], function (i) { return half26(i, 1); }, "Tap the food <small>点一点食物</small>", "pop", "Clue four! <b>The guest ate pizza and corn</b> at the same time!", "第四条线索！The guest ate pizza and corn. 客人同时吃比萨饼和玉米！", function () { atW("eq8ok", "guest", function () { st26({ pic: on26(kit26(), gfood26(), 1.32).replace(/$/, "") }); sen26(["The guest", "ate", "pizza and corn."], 1, "past"); }, 1, -300); later(function () { cls("s1", "glo20"); SFX.squeak(); }, wAt("eq8ok", "ate")); H9("eq8ok", 1300); }),
        GUESS26("eq9", "One mouth can't do that! This is your last guess. Who is it?", "一张嘴可做不到！这是最后一次猜了。是谁呢？", kit26())
      ]
    },
    { // 5 the mask comes off
      start: function () {},
      steps: [
        ["f0", "The guest is back! Look, the bear and the frog are here. So who is it?", "客人回来了！看，熊和青蛙都在这儿。那么它是谁呢？", function () { st26({ pic: ball25() + gAt(92, 292, 1.1, who22("frog")("", "o")) + gAt(180, 292, 1.05, who22("bear")("", "o")) + gAt(434, 292, 1.05, who22("lion")("", "o")) + gAt(520, 292, 1.05, who22("Kim")("", "o")), grp: gAt(306, 304, 1.3, guest25({ feet: "four" })) }); atW("f0", "bear", function () { add22(arrowDn(180, 160)); }); atW("f0", "frog", function () { add22(arrowDn(92, 190)); }); SFX.drum(); H9("f0", 800); }],
        ["fq0", "Pull the coat open!", "把大衣拉开！", function () { st26({ pic: ball25() + gAt(92, 292, 1.1, who22("frog")("", "o")) + gAt(180, 292, 1.05, who22("bear")("", "o")) + gAt(434, 292, 1.05, who22("lion")("", "o")) + gAt(520, 292, 1.05, who22("Kim")("", "o")), grp: '<g id="gst">' + gAt(306, 304, 1.3, guest25({ feet: "four" })) + "</g>" }); },
          { act9: "pull", sel: "gst", hint: "Tap the coat <small>点一下大衣</small>", doit: function () { SFX.drum(); cls("gst", "shk21"); later(function () { st26({ pic: ball25() + gAt(80, 292, 1.05, who22("frog")("up", "o")) + gAt(150, 292, 1, who22("bear")("up", "o")) + gAt(466, 292, 1, who22("lion")("up", "o")) + gAt(536, 292, 1, who22("Kim")("up", "o")), grp: gAt(306, 306, 1.3, coat25("Ben", "duck", { open: 1 })) }); SFX.cheer(); later(SFX.quack, 400); confetti7(); }, 1100); return 1700; }, onOk: function () { H9("fq0ok", 1500); }, ok: ["fq0ok", "It is Ben and the duck! Two friends in one coat!", "原来是 Ben 和鸭子！两个朋友穿着一件大衣！"] }],
        BACK26(),
        ["f1", "This is their story. <b>The duck had no costume.</b>", "这是他们的故事。The duck had no costume. 鸭子没有化装服。", function () { st26({ pic: home26(who22("duck")("", "o"), 1.8) + gAt(506, 190, 0.9, '<path d="M-60 0 H60"' + s19("#5A3410", 7) + '/><path d="M0 0 Q10 -8 4 -16 M0 0 L-34 22 H34Z" fill="none"' + s19("#5B6B86", 5) + "/>") }); sen26(["The duck", "had", "no costume."], 1, "past"); litS26("f1", ["the duck", "had", "no costume"]); later(SFX.quack, 300); H9("f1", 1000); }],
        ["f2", "<b>Ben said, “We can share my coat!”</b>", "Ben said, “We can share my coat!” Ben 说：“我们可以一起穿我的大衣！”", function () { st26({ pic: home26(two26(who22("duck")("up", ""), who22("Ben")("out", "o") + gAt(48, -96, 0.86, coatH26()), 70), 1.35) }); sen26(["Ben", "said,", "“We can share my coat!”"], 1, "past"); litS26("f2", ["ben", "said", "we can share my coat"]); H9("f2", 1000); }],
        ["f3", "<b>They went to the party together.</b> What good friends!", "They went to the party together. 他们一起去了舞会。真是好朋友！", function () { st26({ pic: night26(gAt(300, 304, 1.3, '<g class="trv26">' + guest25({ feet: "four" }).replace("gs25", "wb25") + "</g>")) }); sen26(["They", "went", "to the party", "together."], 1, "past"); litS26("f3", ["they", "went", "to the party", "together"]); atW("f3", "friends", function () { sparkle(330, 190, true); SFX.cheer(); }); H9("f3", 1200); }]
      ]
    },
    { // 6 the detectives' board
      start: function () {},
      steps: [
        ["g0", "Good work, detective! Let's finish our board. Which verb goes with each photo?", "干得好，小侦探！我们来完成线索板。每张照片配哪个动词？", function () { st26({ pic: board26(0), cast: moD26(300, 236, 0.95) }); H9("g0", 500); }],
        PIN26(0, "gq1", "have", "The guest", "four feet.", ["went", "had"], 1, "<b>The guest ____ four feet.</b>", "The guest … four feet. 客人有四只脚。", "<b>The guest had four feet.</b>", "The guest had four feet. 客人有四只脚。", ["gq1no0", "<b>Went</b> is the past tense of <b>go</b>. We need the past tense of <b>have</b>.", "went 是 go 的过去式。这里要用 have 的过去式。"]),
        PIN26(1, "gq2", "say", "The guest", "“Quack!”", ["said,", "took"], 0, "<b>The guest ____ “Quack!”</b>", "The guest … “Quack!” 客人说：“嘎！”", "<b>The guest said, “Quack!”</b>", "The guest said, “Quack!” 客人说：“嘎！”", ["gq2no1", "<b>Took</b> is the past tense of <b>take</b>. We need the past tense of <b>say</b>.", "took 是 take 的过去式。这里要用 say 的过去式。"]),
        PIN26(2, "gq3", "take", "Mo", "a photo.", ["ate", "took"], 1, "<b>Mo ____ a photo.</b>", "Mo … a photo. Mo 拍了一张照片。", "<b>Mo took a photo.</b>", "Mo took a photo. Mo 拍了一张照片。", ["gq3no0", "<b>Ate</b> is the past tense of <b>eat</b>. Mo doesn't eat photos!", "ate 是 eat 的过去式。Mo 可不吃照片！"]),
        PIN26(3, "gq4", "eat", "The guest", "pizza and corn.", ["ate", "said"], 0, "<b>The guest ____ pizza and corn.</b>", "The guest … pizza and corn. 客人吃了比萨饼和玉米。", "<b>The guest ate pizza and corn.</b>", "The guest ate pizza and corn. 客人吃了比萨饼和玉米。", ["gq4no1", "<b>Said</b> is the past tense of <b>say</b>. We need the past tense of <b>eat</b>.", "said 是 say 的过去式。这里要用 eat 的过去式。"]),
        PIN26(4, "gq5", "go", "Ben and the duck", "to the party.", ["did", "went"], 1, "<b>Ben and the duck ____ to the party.</b>", "Ben and the duck … to the party. Ben 和鸭子去了舞会。", "<b>Ben and the duck went to the party.</b> The mystery is solved!", "Ben and the duck went to the party. Ben 和鸭子去了舞会。谜底揭开了！", ["gq5no0", "<b>Did</b> is the past tense of <b>do</b>. We need the past tense of <b>go</b>.", "did 是 do 的过去式。这里要用 go 的过去式。"])
      ]
    },
    { // 7 the poster and the dance
      start: function () {},
      steps: [
        ["z1", "<b>Past tense</b> means it already happened. Look for clue words: <b>yesterday, last night</b>.", "过去式表示事情已经发生了。找一找线索词：yesterday（昨天），last night（昨晚）。", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap23" id="poster"></div>'); post26(); $("pr_1").classList.add("lit"); light20("z1", { e1a: "yesterday", e1b: "last night" }); H9("z1", 700); }],
        ["z2", "An <b>irregular verb</b> does not add E D. Learn the whole word!", "不规则动词的过去式不加 ed。要把整个词记住！", lit26(2, "z2", {})],
        ["z3", "<b>Have, had. Make, made.</b>", "Have, had. Make, made.（有；做）", lit26(3, "z3", { e3a: "have", e3b: "had", e3c: "make", e3d: "made" })],
        ["z4", "<b>Say, said. Do, did.</b>", "Say, said. Do, did.（说；做）", lit26(4, "z4", { e4a: "say", e4b: "said", e4c: "do", e4d: "did" })],
        ["z5", "<b>See, saw. Take, took.</b>", "See, saw. Take, took.（看见；拍、拿）", lit26(5, "z5", { e5a: "see", e5b: "saw", e5c: "take", e5d: "took" })],
        ["z6", "<b>Eat, ate. Go, went.</b>", "Eat, ate. Go, went.（吃；去）", lit26(6, "z6", { e6a: "eat", e6b: "ate", e6c: "go", e6d: "went" })],
        ["z9", "Great work, detective! Now let's play some games!", "小侦探，做得真棒！现在去玩游戏吧！", function () { document.body.classList.remove("posterMode"); st26({ pic: ball25() + [["bear", 70], ["Kim", 160], ["Ben", 254], ["duck", 346], ["frog", 440], ["lion", 530]].map(function (p) { return gAt(p[1], 296, 1.1, dance25(p[0])); }).join("") }); SFX.song(); confetti7(); saveAt(0); }]
      ]
    }
  ];
  /* ---------- pictures of single steps ---------- */
  function bub26(t) { return gAt(440, 120, 1.7, '<g class="pop"><path d="M-46 14 l-22 26 l34 -18Z" fill="#fff"' + s19(K19, 4) + '/><rect x="-58" y="-28" width="116" height="50" rx="15" fill="#fff"' + s19(K19, 4) + "/>" + tt9(t, 0, 7, 30, K19, 800) + "</g>"); }
  function coatH26() { return '<path d="M-26 0 Q0 -14 26 0 L48 92 H-48Z" fill="#2F7A6B"' + s19("#123F36", 5) + '/><path d="M0 -6 V92"' + s19("#123F36", 4) + '/><g fill="#FFD84D"' + s19("#8A5A08", 2) + '><circle cx="9" cy="20" r="4.5"/><circle cx="9" cy="44" r="4.5"/></g>'; }
  function night26(h) { return scene20("garden", { night: 1 }) + '<path d="M0 288 H600 V320 H0Z" fill="#8A7AA8"/>' + gAt(500, 284, 1, '<path d="M-76 0 V-112 H76 V0Z" fill="#8C5BD9"' + s19("#3E1D66", 5) + '/><path d="M-90 -108 L0 -168 L90 -108Z" fill="#D6457E"' + s19("#3E1D66", 5) + '/><path d="M-20 0 V-56 Q0 -74 20 -56 V0Z" fill="#FFD84D"' + s19("#3E1D66", 4) + '/><rect x="-44" y="-102" width="88" height="28" rx="6" fill="#fff"' + s19("#3E1D66") + "/>" + tt9("PARTY", 0, -81, 22, "#3E1D66", 800)) + h; }
  function bus26() { return scene20("park") + '<path d="M0 286 H600 V330 H0Z" fill="#7E8AA0"/><g class="shv22">' + gAt(300, 304, 1, '<path d="M-170 -12 V-150 Q-170 -170 -150 -170 H140 Q168 -170 172 -130 L178 -12Z" fill="#FFD84D"' + s19("#8A5A08", 6) + '/><g fill="#BFE8FF"' + s19("#8A5A08", 4) + '><rect x="-150" y="-146" width="82" height="70" rx="8"/><rect x="-56" y="-146" width="82" height="70" rx="8"/><rect x="38" y="-146" width="54" height="70" rx="8"/><path d="M106 -146 H144 L154 -76 H106Z"/></g><path d="M-168 -46 H174"' + s19("#E5533D", 9) + "/>" + win26(-109, "Mia") + win26(-15, "Kim") + [-104, 104].map(function (x) { return '<g transform="translate(' + x + ' -8)"><circle r="25" fill="#33437F"' + s19(K19, 5) + '/><circle r="10" fill="#fff"' + s19(K19) + "/></g>"; }).join("")) + "</g>"; }
  function win26(x, w) { var c = "wn" + (++CP23); return '<clipPath id="' + c + '"><rect x="' + (x - 39) + '" y="-144" width="78" height="66" rx="7"/></clipPath><g clip-path="url(#' + c + ')">' + gAt(x, -36, 1, who22(w)("wave", "")) + "</g>"; }
  function LENS26(key, en, zh, ok, okzh) {
    var pic = studio25() + gAt(352, 300, 1.42, guest25({ feet: "four" }));
    return [key, en, zh, function () { st26({ f: "photo", pic: pic, act: lens26(fr26("photo", pic)) }); LENS23(130, 150); SFX.tick(); },
      { act9: "look", hint: "Move the magnifying glass <small>移动放大镜</small>", x: 130, y: 150, near: 34, hit: 2, spots: [[352, 70], [300, 270], [404, 286]], move: LENS23, onOk: function () { st26({ pic: studio25(), grp: gAt(260, 296, 3, guest25({ feet: "four" })) }); sen26(["We", "saw", "two orange feet!"], 1, "past"); litS26(key + "ok", ["we", "saw", "two orange feet"]); SFX.chime(); atW(key + "ok", "orange", function () { add22(arrowDn(332, 236) + arrowDn(394, 236)); }); H9(key + "ok", 1300); }, ok: [key + "ok", ok, okzh] }];
  }
  function lit26(n, key, m) { return function () { $("pr_" + n).classList.add("lit"); SFX.pop(); light20(key, m); H9(key, 900); }; }
  function post26() {
    var N = ["", "#43208A", "#EDE4FF"], B = ["", "#1D3F8A", "#EAF1FF"], G = ["", "#0E5A2E", "#DDF6E5"], O = ["", "#8A5A08", "#FFF3C9"];
    function row(n, C, t, zh, h, mean, ex) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + C[1] + ";background:" + C[2] + '"><div class="pn" style="color:' + C[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + '</small></div><svg class="ptr" viewBox="110 90 380 216" preserveAspectRatio="xMidYMid slice">' + kill19(h) + '</svg><div class="pt">' + (mean ? '<span class="mn">' + mean + "</span>" : "") + '<span class="exm">' + ex + "</span></div></div>"; }
    function b(t, k, id) { return '<b id="' + id + '" style="background:#fff;color:' + D25[k][1] + '">' + t + "</b>"; }
    function two(n, a, c) { return '<span class="pr23">' + b(a, "day", "e" + n + "a") + "→ " + b(V26[a], "past", "e" + n + "b") + '</span> <span class="pr23">' + b(c, "day", "e" + n + "c") + "→ " + b(V26[c], "past", "e" + n + "d") + "</span>"; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-60 -80 120 126">' + kill19(mask25()) + '</svg>The MASK POSTER</div>' +
      row(1, N, "past tense", "过去式", on26("park", side23("dog"), 1.9), "It already happened.", b("yesterday", "past", "e1a") + b("last night", "past", "e1b")) +
      row(2, G, "irregular verb", "不规则动词", run25() + gAt(300, 300, 1.7, verb25("went", "past", { still: 1 })), "It does not add ed. Learn the whole word.", "") +
      row(3, B, "have, make", "有；做", home26(mak25("Mia", "mask"), 1.6), "", two(3, "have", "make")) +
      row(4, O, "say, do", "说；做", on26(run25(), jug25("frog"), 1.6), "", two(4, "say", "do")) +
      row(5, N, "see, take", "看见；拍、拿", on26("beach", pho25("monkey", "lion"), 1.35), "", two(5, "see", "take")) +
      row(6, B, "eat, go", "吃；去", on26("kitchen", eat25("bear", "pizza"), 1.6), "", two(6, "eat", "go")); SFX.ding();
  }
