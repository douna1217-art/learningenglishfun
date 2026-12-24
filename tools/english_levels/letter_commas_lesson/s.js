  /* ===================== The Writer with No Hands: commas after the greeting and after the closing of a letter ===================== */
  var XL13 = {
    j0: ["j0", "You guessed the pirate. But a pirate has a ship. The pirate is out!", "你猜的是海盗。可是海盗有船。海盗出局了！"],
    j1: ["j1", "You guessed the mermaid. But a mermaid has hands. The mermaid is out!", "你猜的是美人鱼。可是美人鱼有手。美人鱼出局了！"],
    j2: ["j2", "You guessed the octopus. The octopus is still here!", "你猜的是章鱼。章鱼还在！"],
    j3: ["j3", "You guessed the crab. But a crab lives on the sand. The crab is out!", "你猜的是螃蟹。可是螃蟹住在沙滩上。螃蟹出局了！"],
    j4: ["j4", "You guessed the whale. The whale is still here!", "你猜的是鲸鱼。鲸鱼还在！"],
    j5: ["j5", "Only two are still here: the octopus and the whale!", "只剩下两个了：章鱼和鲸鱼！"]
  }, SPK9 = {};
  "a0 aq1 aq1ok c2 c3 cq0ok cq1ok cq2ok d0 dr drg gq2ok g1 b7 e8".split(" ").forEach(function (k) { SPK9[k] = "m"; });
  "a1 a2 aq2 aq2ok b6 cq3 cq3ok dq3 dq3ok eq3 eq3ok g0 gq1 gq1ok gq3 gq3ok j0 j1 j2 j3 j4 j5 z9".split(" ").forEach(function (k) { SPK9[k] = "k"; });
  "f0 fq1 fq2 fq3 fq1ok fq2ok fq3ok".split(" ").forEach(function (k) { SPK9[k] = "v"; });
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  // a comma in a wrong place: one sentence each
  var XW = ["xw", "This is the middle of the greeting. The comma comes after the whole greeting.", "这是称呼的中间。逗号要放在整个称呼的后面。"], XV = ["xv", "This is the middle of the closing. The comma comes after the whole closing.", "这是结尾敬语的中间。逗号要放在整个结尾敬语的后面。"], XZ = ["xz", "This is the name. No comma comes after the name.", "这是名字。名字后面不加逗号。"];
  // a wrong part of the letter
  var XG = ["xg", "This part says hello to the reader. It is the greeting.", "这个部分向收信人问好。它是称呼。"], XB = ["xb", "This part is the message. It is the body.", "这个部分是要说的话。它是正文。"], XC = ["xc", "This part says goodbye. It is the closing.", "这个部分是告别的话。它是结尾敬语。"], XN = ["xn", "This part tells who wrote the letter. It is the name.", "这个部分告诉我们信是谁写的。它是名字。"];
  var HC = "Put the comma in its place: drag it, or tap a round button <small>把逗号放到正确的位置：拖过去，或者点一个圆按钮</small>";
  function COM(key, ini, en, zh, ok, okzh, q, onOk) { return [key, en, zh, ini, Object.assign({ act9: "com", hint: HC, ok: [key + "ok", ok, okzh], onOk: function () { onOk(); H9(key + "ok", 800); } }, q)]; }
  // which part of the letter: the four lines can be tapped
  function PART(key, k, en, zh, ok, okzh, done) {
    var nos = { g: XG, b: XB, c: XC, n: XN }, o = { put: { g: 1, c: 1 }, w: 340, fs: 31 }, X = 390, Y = 166, h, r;
    function draw(lit) { letP(LC, X, Y, Object.assign({}, o, lit ? { lit: lit } : {})); }
    return PIC29(key, 4, "gbcn".indexOf(k), function (i) { h = h || rowP32(LC, X, Y, o); r = h["gbcn".charAt(i)]; return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="10" fill="#fff" fill-opacity="0"/>'; }, function () { st28({ w: under32({ d: 1 }), grp: '<g id="lt"></g>', cast: subB(112, 160, 0.8) }); draw(done); SFX.png32(); }, en, zh, ok, okzh, "gbcn".split("").map(function (x) { return x === k ? null : nos[x]; }),
      { hint: "Tap the part of the letter <small>点信里的这个部分</small>", bad: function (i) { SFX.boing(); var c = "gbcn".charAt(i); letP(LC, X, Y, Object.assign({}, o, { lit: c })); cls("lt", "shk21"); later(function () { cls("lt", "shk21", false); }, 420); return 450; }, back: function () { draw(done); }, good: function () { setG("its", ""); draw(k); SFX.chime(); return 400; } });
  }
  function silent32(L, o, x, y, mo2) { st28({ w: film32(parl32()), grp: '<g id="lt"></g>', cast: '<g id="mog">' + (mo2 || moF(130, 298, 1.5, {})) + "</g>" }); return letP(L, x, y, o); }
  var LG = { g: "Dear Kim", b: ["I saw a rainbow!"], c: "Love", n: "Mo" }, LH = { g: "Dear Grandma", b: ["I saw a rainbow!"], c: "Love", n: "Mo" }, LI = { g: "Hi Ben", b: ["I saw a rainbow!"], c: "Love", n: "Mo" };
  function show32(place, L, o, x) { st28({ w: place, grp: '<g id="lt"></g>' }); letP(L, x || 412, 166, o); }
  // the end of a letter only
  function end32(L, o, y) { return letP(L, 462, y || 128, Object.assign({ only: "cn", w: 252, fs: 33, left: 1 }, o)); }
  function boat32(L, o, r) { st28({ w: live32({ r: r }), grp: '<g id="lt"></g>' }); letP(L, 428, 162, Object.assign({ air: "gcn", w: 332, fs: 27.5 }, o)); }
  function gust32() { SFX.gst32(); cls("rep", "shk21"); later(function () { cls("rep", "shk21", false); }, 900); }
  var L1 = { g: "Dear Grandma", b: ["I like the sea!"], c: "Love", n: "Ben" }, L2 = { g: "Hi Ben", b: ["Come and swim!"], c: "Your friend", n: "Mia" }, L3 = { g: "Dear Mo", b: ["Fish can fly here!"], c: "Yours truly", n: "Kim" };
  // one comma, one flash of the lamp
  var FL32 = 0; function flash32() { var n = ++FL32; setG("rm", lroom32(0)); later(function () { if (n !== FL32) return; setG("rm", lroom32(1)); SFX.fls32(); }, 90); later(function () { if (n === FL32) setG("rm", lroom32(0)); }, 1000); }
  var LK = { g: "Dear Friend", b: ["Who are you?"], c: "Sincerely", n: "Kim" }, KY32 = ["Sincerely", "Dear Friend", "Kim", "Who are you?"], KK32 = "cgnb";

  var S = [
    { // 0 a stormy night: the bottle
      start: function () {},
      steps: [
        ["a0", "What a storm! Kim and I look after the lighthouse.", "好大的暴风雨！Kim 和我一起看守灯塔。", function () { st28({ w: sea32({ t: "storm", lh: 440, on: 1 }), act: front32("storm"), cast: rock32(80, 90) + moP28(80, 318, 1.15) }); SFX.thunder(); H9("a0", 500); }],
        ["a1", "Knock, knock, knock! What is that sound?", "咚，咚，咚！那是什么声音？", function () { st28({ w: lroom32(1, 1), cast: kimP(270, 322, 1.6, "", "o") + moP28(450, 322, 1.35) }); SFX.knk31(); later(function () { SFX.knk31(); }, 1500); H9("a1", 500); }],
        ["aq1", "A bottle with a letter! Pull out the cork!", "一个瓶子，里面有一封信！拔出瓶塞！", function () { st28({ w: sea32({ t: "storm" }) + gAt(560, 330, 1.7, lh32({ on: 1 })), its: '<g id="btl">' + gAt(280, 218, 2.3, '<g class="bob30">' + bot32({ cork: 1, leak: 1 }) + "</g>") + "</g>", act: "", cast: rock32(60, 84) + moP28(60, 318, 1.05) }); add(""); },
          { act9: "pull", sel: "btl", hint: "Tap the cork <small>点瓶塞</small>", doit: function () { setG("btl", gAt(280, 218, 2.3, bot32({ cork: 1, pop: 1, leak: 1 }))); SFX.pop(); later(function () { SFX.splash(); }, 300); return 1000; }, ok: ["aq1ok", "Pop! Oh no, the cork was loose. Some water came in!", "啪！哎呀，瓶塞松了。有水进去了！"], onOk: function () { setG("btl", gAt(280, 218, 2.3, bot32({ cork: 0, leak: 1 }))); H9("aq1ok", 500); } }],
        ["a2", "A letter to me! It says: I like your light!", "一封写给我的信！信上说：I like your light!", function () { st28({ w: lroom32(1, 1), grp: '<g class="crd30">' + gAt(410, 160, 1, let32({ g: "Dear Kim", b: ["I like your light!"], c: "Your friend", n: "~" }, { put: { g: 1, c: 1 }, smear: 1, w: 350, fs: 30 }).h) + "</g>", cast: kimP(180, 326, 1.5) }); SFX.whoosh(); H9("a2", 700); }],
        ["a3", "The name is gone. The water washed it away. So who wrote this letter?", "名字不见了。水把它冲掉了。那么，这封信是谁写的呢？", function () { st28({ w: wall32(), grp: gAt(330, 166, 1, let32({ g: "Dear Kim", b: ["I like your light!"], c: "Your friend", n: "~~~~~" }, { put: { g: 1, c: 1 }, smear: 1, lit: "n", w: 400, fs: 35 }).h), cast: boP28(70, 324, 0.9) }); SFX.nig32(); H9("a3", 600); }],
        ["a4", "We write a letter to somebody who is far away. Who is far away, out there at sea?", "我们给住在远方的人写信。谁在远方，在那片大海上呢？", function () { st28({ w: sea32({ t: "storm", lh: 520, on: 1 }), act: front32("storm"), cast: rock32(70, 84) + boP28(70, 318, 0.8) }); SFX.thunder(); H9("a4", 400); }],
        PIC29("aq2", 5, 0, function (i, on) { return gAt(sX(i), 180, 1.12, sus32(SU[i], { on: on })); }, function () { st28({ w: wall32(), ui: tt9("Who wrote the letter?", 300, 62, 42, "#FFE27A", 800) }); }, "A pirate? A mermaid? An octopus? A crab? A whale? What do you think?", "海盗？美人鱼？章鱼？螃蟹？鲸鱼？你觉得呢？", "Good idea! Let's look for clues!", "好主意！我们来找线索吧！", null, { free: true, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); $("p" + i).firstChild.innerHTML = gAt(sX(i), 180, 1.12, sus32(SU[i], { on: 1 })); SFX.pop(); sparkle(sX(i), 150, true); return 500; }, onOk: function () { H9("aq2ok", 200); } })
      ]
    },
    { // 1 down into the sea: four parts
      start: function () {},
      steps: [
        ["bq0", "All aboard! A letter is like the sea. We go down, part by part. Tap the submarine!", "全体上船！一封信就像大海。我们一个部分一个部分往下走。点一点潜水艇！", function () { st28({ w: sea32({ t: "day" }), act: front32("day"), its: '<g id="sbt">' + gAt(300, 214, 1.5, sub32({ who: gAt(0, 2, 0.6, np23(prof(0, 0, 1))) })) + "</g>" }); SFX.png32(); },
          { act9: "pull", sel: "sbt", hint: "Tap the submarine <small>点潜水艇</small>", doit: function () { SFX.splash(); st28({ w: under32({ d: 0 }), cast: subB(300, 60, 1.3) }); later(function () { put21("sbm", 300, 170, 1200, "ease-in"); }, 60); return 1200; }, ok: ["bq0ok", "Splash! Here are two letters. Let's go down!", "扑通！这里有两封信。我们往下走吧！"], onOk: function () { st28({ w: under32({ d: 0 }), grp: two32(0), cast: subB(300, 60, 0.48) }); H9("bq0ok", 500); } }],
        ["b1", "First comes the <b>greeting.</b> It says hello to the reader: Dear Kim. Dear Grandma.", "首先是称呼。它向收信人问好：Dear Kim。Dear Grandma。", dive32(1, "b1", "greeting")],
        ["b2", "Then comes the <b>body.</b> It is the message: I drew a ship! I miss you!", "然后是正文。它是要说的话：I drew a ship! I miss you!", dive32(2, "b2", "body")],
        ["b3", "Deeper! The <b>closing</b> says goodbye: Your friend. Love.", "再往下！结尾敬语是告别的话：Your friend。Love。", dive32(3, "b3", "closing")],
        ["b4", "And at the bottom is the <b>name.</b> It tells who wrote the letter: Ben. Kim.", "最下面是名字。它告诉我们信是谁写的：Ben。Kim。", dive32(4, "b4", "name")],
        PART("bq1", "g", "A new letter! Where is the greeting? Tap it!", "一封新的信！称呼在哪儿？点一点！", "Yes! It says hello to the reader.", "对！它向收信人问好。"),
        PART("bq2", "c", "Where is the closing? Tap it!", "结尾敬语在哪儿？点一点！", "Yes! It says goodbye, before the name.", "对！它是告别的话，在名字的前面。"),
        ["b6", "Look, a new bottle! The letter says: I sing at night!", "看，又一个瓶子！信上说：I sing at night!", function () { st28({ w: sea32({ t: "night" }) + front32("night", 262), grp: '<g class="crd30">' + gAt(410, 146, 1, clue32("I sing at night!", { w: 350, fs: 29 })) + "</g>", cast: rock32(60, 74) + kimP(62, 318, 1.2) + gAt(168, 276, 0.85, '<g class="bob30">' + bot32({ cork: 0 }) + "</g>") }); SFX.nig32(); H9("b6", 600); }],
        ["b7", "Shh! Somebody sings, far away in the dark. Who is it?", "嘘！有人在唱歌，在远远的黑暗里。是谁呢？", function () { st28({ w: horz32(0), cast: rock32(70, 88) + moP28(70, 318, 1.15) }); SFX.far32(); H9("b7", 1600); }]
      ]
    },
    { // 2 the funny silent film: a short stop after the greeting
      start: function () {},
      steps: [
        ["c1", "A funny film! Mo reads a letter, very fast. No stop, no breath. Oh no, a red face! Boom!", "一部滑稽电影！Mo 读信，读得飞快。不停顿，也不换气。哎呀，脸红了！砰！", function () { st28({ w: film32(card32([["Mo Reads", 150, 58], ["a Letter", 218, 58]])) }); SFX.sil32(); atW("c1", "mo", function () { st28({ w: film32(parl32()), cast: '<g id="mog">' + moF(290, 300, 2.1, {}, "wob32") + "</g>" }); SFX.sil32(); }, 1, -200); atW("c1", "red", function () { setG("mog", moF(290, 300, 2.1, { red: 1, puff: 1 }, "wob32")); SFX.buzz(); }, 1, -250); atW("c1", "boom", function () { setG("mog", '<g transform="translate(330 300)"><g class="fal32"><g transform="scale(2.1)">' + moR({ red: 1, nop: 1 }) + "</g></g></g>" + gAt(170, 296, 2, '<g transform="rotate(20)">' + pap32() + "</g>")); later(function () { SFX.stm32(); sparkle(300, 250, true); }, 700); }, 1, -100); H9("c1", 1500); }],
        ["c2", "We know the <b>comma</b> from dates and lists. In a letter it has a new job!", "我们在日期和列举里见过逗号。在信里，它有一个新工作！", function () { var R = '<tspan fill="#D6321E">,</tspan>'; st28({ w: film32(card32([["July 4" + R + " 2026", 116, 40], ["a crab" + R + " a fish" + R + " and a shell", 172, 36]])) }); SFX.sil32(); atW("c2", "letter", function () { add22(gAt(300, 232, 1, '<g class="wig32">' + com32(1.9) + "</g>")); }, 1, -100); H9("c2", 600); }],
        ["c0", "After the greeting comes a comma. The comma says: a short stop!", "称呼后面要加逗号。逗号的意思是：短短地停一下！", function () { silent32(LG, { no: { g: 1 }, put: { c: 1 }, w: 310, fs: 30 }, 404, 166); atW("c0", "comma", function () { reL({ no: {}, put: { g: 1, c: 1 }, pop: "g" }); SFX.stm32(); }, 1, -80); atW("c0", "stop", function () { reL({ lit: "g", pop: "" }); }); H9("c0", 700); }],
        ["c3", "Dear Kim, … aah! Now I can breathe!", "Dear Kim，……啊！现在我能换气了！", function () { silent32(LG, { put: { g: 1, c: 1 }, lit: "g", w: 310, fs: 30 }, 404, 166); atW("c3", "aah", function () { setG("mog", moF(130, 298, 1.5, {}, "big32") + puffs32(150, 176)); SFX.air32(); }, 1, -900); H9("c3", 700); }],
        ["cq0", "Now breathe with Mo! Read the greeting. Then tap the comma!", "现在和 Mo 一起换气！读一读称呼，然后点一点逗号！", function () { var r = silent32(LH, { put: { g: 1, c: 1 }, w: 310, fs: 32 }, 404, 166), a = r.at.g; setG("its", '<g id="cma">' + gAt(404 + a[0], 166 + a[1], 1, '<g class="rng30"><circle r="21" fill="none"' + s19("#E08A00", 5) + "/></g>") + '<rect x="' + (404 + a[0] - 34) + '" y="' + (166 + a[1] - 34) + '" width="68" height="68" fill="#fff" fill-opacity="0"/></g>'); },
          { act9: "pull", sel: "cma", hint: "Read, then tap the comma <small>先读，再点逗号</small>", doit: function () { setG("its", ""); reL({ lit: "g", pop: "g" }); SFX.click(); return 200; }, ok: ["cq0ok", "Dear Grandma, … aah! A short stop!", "Dear Grandma，……啊！短短地停一下！"], onOk: function () { atW("cq0ok", "aah", function () { setG("mog", moF(130, 298, 1.5, {}, "big32") + puffs32(150, 176)); SFX.air32(); }, 1, -900); H9("cq0ok", 600); } }],
        COM("cq1", function () { silent32(LI, { air: "g", no: { g: 1 }, put: { c: 1 }, w: 310, fs: 32 }, 404, 165); }, "A new letter to Ben! Where does the comma go?", "一封写给 Ben 的新信！逗号应该放在哪儿？", "Hi Ben, … aah! Thank you!", "Hi Ben，……啊！谢谢你！",
          { P: [["g", 1], ["g", 0]], need: [1], H: [214, 74], nos: [XW, null], bad: function () { SFX.achoo(); setG("mog", moF(130, 298, 1.5, { red: 1, puff: 1 }, "wob32")); }, back: function () { setG("mog", moF(130, 298, 1.5, {})); }, land: function () { reL({ no: {}, put: { g: 1, c: 1 }, lit: "g", pop: "g" }); } },
          function () { atW("cq1ok", "aah", function () { setG("mog", moF(130, 298, 1.5, {}, "big32") + puffs32(150, 176)); SFX.air32(); }, 1, -900); }),
        ["cq2", "Build a greeting for Mo! Tap the pieces in order!", "给 Mo 拼一个称呼！按顺序点一点各个部分！", function () { st28({ w: film32(card32([])), grp: R30(140, 84, 320, 84, 8, "#fff", "#8A93B0", 4) + '<g id="blt"></g>' }); SFX.sil32(); },
          { act9: "order", B: [{ h: pc32("Mo"), x: 170, y: 232 }, { h: pc32(","), x: 300, y: 232 }, { h: pc32("Dear"), x: 430, y: 232 }], ord: [2, 0, 1], to: [300, 126, 190, 70], hint: "Tap the pieces in order, or drag them up <small>按顺序点，也可以拖上去</small>", no: ["cq2no", "First comes the word that says hello, then the reader, and then the comma.", "先是问好的词，再是收信人，最后是逗号。"],
            put: function (n) { var w = wd20("Dear Mo", 54), x = 292 - w / 2; setG("blt", tx30(n > 1 ? "Dear Mo" : "Dear", x, 145, 54, P32.g[0]) + (n > 2 ? '<g class="pop28">' + gAt(x + w + 18, 142, 1.7, com32(1)) + "</g>" : "")); }, ok: ["cq2ok", "Dear Mo, … aah! That is for me!", "Dear Mo，……啊！这是写给我的！"], onOk: function () { atW("cq2ok", "aah", function () { add22(moF(300, 288, 1.15, { nop: 1 }, "big32")); SFX.air32(); }, 1, -900); H9("cq2ok", 600); } }],
        CLU32("cq3", "I do not live on the sand.", [], 3, "A new letter! I do not live on the sand. Who is out?", "一封新的信！I do not live on the sand. 谁出局了？", "Yes! The crab lives on the sand. The crab is out!", "对！螃蟹住在沙滩上。螃蟹出局了！", ["cq3no", "This one does not live on the sand. It fits the letter! Who lives on the sand?", "这一个不住在沙滩上，和信上说的一样！谁住在沙滩上？"])
      ]
    },
    { // 3 letters around the world
      start: function () {},
      steps: [
        ["d1", "Bang! A letter to a snowman! Dear Snowman, … thank you for the snow!", "砰！一封写给雪人的信！Dear Snowman，……谢谢你的雪！", function () { trip32(0, function () { show32(snowp32(), { g: "Dear Snowman", b: ["Thank you", "for the snow!"], c: "Love", n: "Mia" }, { put: { g: 1, c: 1 }, lit: "g", w: 340, fs: 29 }); SFX.jin29(); }); H9("d1", 900); }],
        ["d2", "A new reader! But the comma stays, right after the greeting.", "收信人变了！可是逗号不变，还是紧跟在称呼后面。", function () { show32(snowp32(), { g: "Dear Snowman", b: ["Thank you", "for the snow!"], c: "Love", n: "Mia" }, { put: { g: 1, c: 1 }, lit: "g", w: 340, fs: 29, lab: "g", zh: 1 }); atW("d2", "comma", function () { reL({ pop: "g" }); SFX.ding(); }); H9("d2", 700); }],
        COM("dq1", function () { trip32(1, function () { show32(spac32(), { g: "Hi Ben", b: ["How is the moon?"], c: "Your friend", n: "Leo" }, { air: "gn", no: { g: 1 }, put: { c: 1 }, w: 340, fs: 30 }); }); hold9(1700); }, "Bang! Ben flies in space! Put in the comma!", "砰！Ben 在太空里飞！把逗号放进去！", "Whoosh! The letter flies to space!", "嗖！信飞向太空了！",
          { wait: 1560, P: [["g", 1], ["g", 0], ["n", 0]], need: [1], H: [204, 262], nos: [XW, null, XZ], bad: function () { SFX.boing(); }, land: function () { reL({ no: {}, put: { g: 1, c: 1 }, lit: "g", pop: "g" }); } }, function () { SFX.whoosh(); later(function () { $("lt").innerHTML = '<g class="off30">' + $("lt").innerHTML + "</g>"; }, 500); }),
        COM("dq2", function () { trip32(2, function () { show32(gard32(), { g: "Dear Grandma", b: ["I like your garden!"], c: "Love", n: "Kim" }, { air: "gn", no: { g: 1 }, put: { c: 1 }, w: 340, fs: 30 }); SFX.tweet(); }); hold9(1700); }, "Bang! A letter to Grandma's garden! Put in the comma!", "砰！一封寄到奶奶花园的信！把逗号放进去！", "Dear or Hi, the comma always comes after the greeting!", "不管是 Dear 还是 Hi，逗号总是放在称呼的后面！",
          { wait: 1560, P: [["n", 0], ["g", 0], ["g", 1]], need: [1], H: [204, 70], nos: [XZ, null, XW], bad: function () { SFX.boing(); }, land: function () { reL({ no: {}, put: { g: 1, c: 1 }, lit: "g", pop: "g" }); } }, function () { reL({ lab: "g", zh: 1, pop: "" }); SFX.tweet(); }),
        CLU32("dq3", "I have no ship.", [3], 0, "The next letter! I have no ship. Who is out?", "下一封信！I have no ship. 谁出局了？", "Yes! The pirate has a ship. The pirate is out!", "对！海盗有船。海盗出局了！", ["dq3no", "This one has no ship. It fits the letter! Who has a ship?", "这一个没有船，和信上说的一样！谁有船？"]),
        REST28("dr", "Time for a short break! Drink some water and look at the sky far away.", "休息一下吧！喝点儿水，看看远处的天空。", "Great! Let's go on!", "太棒了！我们继续吧！")
      ]
    },
    { // 4 the puppet show at sunset: goodbye words
      start: function () {},
      steps: [
        ["eq0", "Good evening! The puppets say goodbye tonight. Open the curtain!", "晚上好！今晚，木偶们要说再见。拉开幕布吧！", function () { st28({ w: pup32("", "", { open: 0 }), its: rop32(), cast: boP28(520, 322, 0.95) }); SFX.pup32(); },
          { act9: "pull", sel: "rpe", hint: "Pull the rope <small>拉绳子</small>", doit: function () { setG("cur", curt32(1)); SFX.whoosh(); return 500; }, ok: ["eq0ok", "Mia writes to Grandma. For the family, the closing is <b>Love.</b>", "Mia 给奶奶写信。写给家人，结尾敬语用 Love。"], onOk: function () { st28({ w: pup32(pf32("Mia", "wave"), pf32("gma")), grp: '<g id="lt"></g>' }); end32({ g: "", b: [""], c: "Love", n: "Mia" }, { no: { c: 1 } }); atW("eq0ok", "love", function () { reL({ lit: "c", lab: "c", zh: 1 }); SFX.pop(); }); H9("eq0ok", 500); } }],
        ["e1", "After the closing comes a comma, too: Love, … Mia.", "结尾敬语后面也要加逗号：Love，……Mia。", function () { st28({ w: pup32(pf32("Mia", "wave"), pf32("gma")), grp: '<g id="lt"></g>' }); end32({ g: "", b: [""], c: "Love", n: "Mia" }, { no: { c: 1 }, lit: "c", lab: "c", zh: 1 }); atW("e1", "comma", function () { reL({ no: {}, put: { c: 1 }, pop: "c" }); SFX.stm32(); }, 1, -80); H9("e1", 800); }],
        ["e2", "Bear writes to a friend. The closing is: <b>Your friend,</b> … Bear.", "小熊给朋友写信。结尾敬语是：Your friend，……Bear。", function () { st28({ w: pup32(pf32("bear", "wave"), pf32("lion")), grp: '<g id="lt"></g>' }); SFX.pup32(); end32({ g: "", b: [""], c: "Your friend", n: "Bear" }, { put: { c: 1 } }); atW("e2", "your", function () { reL({ lit: "c", lab: "c", zh: 1, pop: "c" }); SFX.ding(); }); H9("e2", 800); }],
        COM("eq1", function () { st28({ w: pup32(pf32("duck", "wave"), pf32("monkey")), grp: '<g id="lt"></g>' }); SFX.pup32(); end32({ g: "", b: [""], c: "Sincerely", n: "Duck" }, { air: "cn", no: { c: 1 }, fs: 36 }, 112); }, "Duck does not know Monkey well. The closing is <b>Sincerely.</b> Where does the comma go?", "鸭子和猴子不太熟。结尾敬语是 Sincerely。逗号应该放在哪儿？", "Yes! Sincerely, … Duck!", "对！Sincerely，……Duck！",
          { P: [["n", 0], ["c", 0]], need: [1], H: [420, 254], nos: [XZ, null], bad: function () { SFX.quack(); }, land: function () { reL({ no: {}, put: { c: 1 }, lit: "c", pop: "c" }); } }, function () { SFX.quack(); }),
        ["eq2", "One more closing: <b>Yours truly.</b> Build the end of Kim's letter!", "再来一个结尾敬语：Yours truly。拼出 Kim 这封信的结尾！", function () { st28({ w: pup32(pf32("Kim", "wave"), pf32("dog")), grp: R30(346, 34, 246, 128, 8, "#FFFDF2", "#B98A2E", 4) + '<g id="blt"></g>' }); SFX.pup32(); },
          { act9: "order", B: [{ h: pc32("Kim", 100), x: 400, y: 210 }, { h: pc32("truly", 110), x: 520, y: 210 }, { h: pc32(","), x: 400, y: 284 }, { h: pc32("Yours", 116), x: 520, y: 284 }], ord: [3, 1, 2, 0], to: [468, 98, 130, 80], hint: "Tap the pieces in order, or drag them up <small>按顺序点，也可以拖上去</small>", no: ["eq2no", "First comes the whole closing, then the comma, and then the name.", "先是整个结尾敬语，再是逗号，最后是名字。"], bad: function () { SFX.gng31(); },
            put: function (n) { var w = wd20("Yours truly", 37); setG("blt", tx30(n > 1 ? "Yours truly" : "Yours", 362, 88, 37, P32.c[0]) + (n > 2 ? '<g class="' + (n === 3 ? "pop28" : "") + '">' + gAt(362 + w + 14, 88, 1.15, com32(1)) + "</g>" : "") + (n > 3 ? tx30("Kim", 362, 140, 37, P32.n[0]) : "")); }, ok: ["eq2ok", "Yours truly, … Kim! Bravo!", "Yours truly，……Kim！真棒！"], onOk: function () { SFX.clap(); confetti7(); H9("eq2ok", 600); } }],
        CLU32("eq3", "I have no hands.", [3, 0], 1, "The last letter! I have no hands. Who is out?", "最后一封信！I have no hands. 谁出局了？", "Yes! The mermaid has hands. The mermaid is out!", "对！美人鱼有手。美人鱼出局了！", ["eq3no", "Arms or fins, but no hands! It fits the letter. Who has hands?", "有腕足或者鳍，但是没有手！和信上说的一样。谁有手？"]),
        ["e8", "No hands? And nobody writes letters under water! How can it be?", "没有手？而且谁也不会在水下写信呀！这是怎么回事呢？", function () { st28({ w: wall32(), grp: susp32(2, {}, 150).replace("translate(300 150) scale(0.98)", "translate(220 160) scale(1.6)") + susp32(4, {}, 150).replace("translate(538 150) scale(0.98)", "translate(410 160) scale(1.6)"), cast: moP28(70, 326, 1.2) }); SFX.nig32(); H9("e8", 700); }]
      ]
    },
    { // 5 live news from the boat
      start: function () {},
      steps: [
        ["f0", "Good morning from the sea! The wind blows the commas out of the letters! Help!", "早上好，这里是大海！大风把信里的逗号吹走了！救命！", function () { st28({ w: live32({ r: 1 }), act: [[340, 90], [430, 180], [520, 100], [560, 230]].map(function (q, i) { return gAt(q[0], q[1], 1, '<g class="flt32" style="animation-delay:-' + i * 0.7 + 's">' + com32(1.5) + "</g>"); }).join("") }); SFX.nws32(); later(function () { SFX.gst32(); }, 1200); H9("f0", 600); }],
        COM("fq1", function () { boat32(L1, { no: { g: 1 }, put: { c: 1 } }); gust32(); }, "The first letter! One comma is gone. Where does it go?", "第一封信！少了一个逗号。应该放在哪儿？", "The comma is back! Hold on, letter!", "逗号回来了！信，抓稳了！",
          { P: [["n", 0], ["g", 1], ["g", 0]], need: [2], H: [226, 90], nos: [XZ, XW, null], bad: gust32, land: function () { reL({ no: {}, put: { g: 1, c: 1 }, lit: "g", pop: "g" }); } }, function () { reL({ pop: "" }); }),
        COM("fq2", function () { boat32(L2, { no: { c: 1 }, put: { g: 1 } }); gust32(); }, "Letter two! One comma is gone. Where does it go?", "第二封信！少了一个逗号。应该放在哪儿？", "Yes, after the closing! Whoa, what a wind!", "对，在结尾敬语后面！哇，好大的风！",
          { P: [["c", 1], ["c", 0], ["n", 0]], need: [1], H: [226, 90], nos: [XV, null, XZ], bad: gust32, land: function () { reL({ no: {}, put: { g: 1, c: 1 }, lit: "c", pop: "c" }); } }, function () { reL({ pop: "" }); }),
        COM("fq3", function () { boat32(L3, { no: { g: 1, c: 1 } }); gust32(); }, "Oh no! Two commas are gone! Put in both!", "糟糕！两个逗号都不见了！把它们都放回去！", "Two commas are back! Good work! Aaah, my hat!", "两个逗号都回来了！干得好！啊，我的帽子！",
          { P: [["g", 1], ["g", 0], ["c", 1], ["c", 0], ["n", 0]], need: [1, 3], H: [226, 90], nos: [XW, null, XV, null, XZ], bad: gust32, land: function (i) { var p = Object.assign({}, LT.o.put), n = Object.assign({}, LT.o.no), k = i === 1 ? "g" : "c"; p[k] = 1; n[k] = 0; reL({ no: n, put: p, lit: k, pop: k }); } }, function () { reL({ pop: "", lit: "gc" }); SFX.nws32(); atW("fq3ok", "hat", function () { add('<g class="hat32">' + gAt(118, 150, 1, '<path d="M-26 0 Q0 -8 26 0 Q0 10 -26 0Z M-16 -3 Q-14 -26 0 -26 Q14 -26 16 -3Z" fill="#FFC23A"' + s19("#8A5A08", 4) + "/>") + "</g>"); SFX.gst32(); }, 1, -300); })
      ]
    },
    { // 6 the lamp room: Kim writes back
      start: function () {},
      steps: [
        ["g0", "It is a quiet night. I want to write back! But I do not know the name.", "这是一个安静的夜晚。我想写回信！可是我不知道那个名字。", function () { st28({ w: lroom32(0), cast: kimP(300, 322, 1.6) + moP28(470, 322, 1.3) }); SFX.nig32(); H9("g0", 500); }],
        ["gq1", "Help me, please! Put the four parts in order!", "请帮帮我！把四个部分按顺序排好！", function () { st28({ w: room32({ night: 1 }), grp: '<g id="lt">' + gAt(436, 150, 1, R30(-150, -136, 300, 256, 7, "#FFFDF2", "#B98A2E", 4)) + "</g>" }); },
          { act9: "order", B: KY32.map(function (t, i) { return { h: strp32(KK32.charAt(i), t), x: 154, y: 46 + i * 56 }; }), ord: [1, 3, 0, 2], to: [436, 150, 180, 170], hint: "Tap the parts in order, or drag them onto the paper <small>按顺序点，也可以拖到信纸上</small>", no: ["gq1no", "Go down, part by part: the greeting, the body, the closing, and the name.", "一个部分一个部分往下走：称呼，正文，结尾敬语，名字。"],
            put: function (n) { setG("lt", gAt(436, 150, 1, R30(-150, -136, 300, 256, 7, "#FFFDF2", "#B98A2E", 4)) + gAt(436, 150, 1, [["Dear Friend", -128, -76], ["Who are you?", -128, -20], ["Sincerely", -28, 36], ["Kim", -28, 92]].slice(0, n).map(function (q) { return tx30(q[0], q[1], q[2], 34); }).join(""))); }, ok: ["gq1ok", "Thank you! Four parts! But two commas are not here yet.", "谢谢！四个部分都有了！可是还缺两个逗号。"], onOk: function () { H9("gq1ok", 400); } }],
        COM("gq2", function () { st28({ w: '<g id="rm">' + lroom32(0) + "</g>", grp: '<g id="lt"></g>' }); letP(LK, 430, 163, { air: "gcn", no: { g: 1, c: 1 }, w: 320, fs: 30 }); }, "Put in the two commas! Then the lighthouse can flash!", "把两个逗号放进去！这样灯塔就能闪光了！", "Two commas, two flashes!", "两个逗号，两次闪光！",
          { P: [["g", 0], ["n", 0], ["g", 1], ["c", 0]], need: [0, 3], H: [210, 60], nos: [null, XZ, XW, null], bad: function () { SFX.bzr31(); }, land: function (i) { var p = Object.assign({}, LT.o.put), n = Object.assign({}, LT.o.no), k = i ? "c" : "g"; p[k] = 1; n[k] = 0; reL({ no: n, put: p, pop: k }); flash32(); } },
          function () { }),
        ["g1", "Look! Far away, two little lights flash back!", "看！远远的地方，有两个小小的灯光闪了回来！", function () { st28({ w: horz32(1), cast: rock32(300, 130) + moP28(250, 318, 1.1) + kimP(350, 318, 1.3, "up", "o") }); SFX.far32(); later(function () { SFX.fls32(); }, 900); H9("g1", 1200); }],
        BACK32(),
        PIC29("gq3", 2, 0, function (i, on) { return gAt(i ? 410 : 190, 166, 1.75, sus32(i ? "wha" : "oct", { on: on })); }, function () { st28({ w: wall32() }); }, "The octopus or the whale? What do you think now?", "是章鱼还是鲸鱼？现在你觉得呢？", "Hmm! We will see!", "嗯！我们等着瞧！", null, { free: true, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { $("p" + i).firstChild.innerHTML = gAt(i ? 410 : 190, 166, 1.75, sus32(i ? "wha" : "oct", { on: 1 })); SFX.pop(); sparkle(i ? 410 : 190, 130, true); return 500; }, onOk: function () { H9("gq3ok", 300); } })
      ]
    },
    { // 7 the chart and the wet pen
      start: function () {},
      steps: [
        ["z1", "A letter has four parts: greeting, body, closing, name.", "一封信有四个部分：称呼、正文、结尾敬语、名字。", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap32" id="poster"></div>'); post32x(); $("pr_1").classList.add("lit"); light20("z1", { e1a: "greeting", e1b: "body", e1c: "closing", e1d: "name" }); H9("z1", 900); }],
        ["z2", "The greeting says hello. Then comes a comma: Dear Kim,", "称呼是问好的话。后面加逗号：Dear Kim，", lit28(2, "z2", { e2: "dear kim" })],
        ["z3", "The closing says goodbye. Then comes a comma: Your friend,", "结尾敬语是告别的话。后面加逗号：Your friend，", lit28(3, "z3", { e3: "your friend" })],
        ["z4", "The name comes last: Ben.", "名字写在最后：Ben。", lit28(4, "z4", { e4: "ben" })],
        ["z9", "Look, a wet pen! No hands? Then who holds the pen? Play the games and find out!", "看，一支湿漉漉的笔！没有手？那么是谁拿着笔呢？玩游戏，找答案吧！", function () { document.body.classList.remove("posterMode"); st28({ w: sea32({ t: "night", lh: 510, on: 1 }), grp: gAt(260, 200, 1.5, pen32()), act: "", cast: front32("night", 262) + rock32(70, 84) + kimP(70, 318, 1.15, "", "o") }); SFX.pen32(); saveAt(0); H9("z9", 900); }]
      ]
    }
  ];
  function lit28(n, key, m) { return function () { $("pr_" + n).classList.add("lit"); SFX.pop(); light20(key, m); H9(key, 900); }; }
