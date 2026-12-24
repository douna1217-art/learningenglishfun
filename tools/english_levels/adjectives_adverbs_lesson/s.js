  /* ===================== Who Is Behind the Wall?: adjectives (What kind?) and adverbs (How?) ===================== */
  var XL13 = {
    j0: ["j0", "You guessed two cats. Nice try! It was a big surprise!", "你猜的是两只猫。猜得挺有意思！这真是个大惊喜！"],
    j1: ["j1", "You guessed two monkeys. Nice try! It was a big surprise!", "你猜的是两只猴子。猜得挺有意思！这真是个大惊喜！"],
    j2: ["j2", "You guessed a brush and a key. You were right! Great thinking!", "你猜的是一支画笔和一把钥匙。你猜对了！真会动脑筋！"],
    j3: ["j3", "What a big surprise!", "真是个大惊喜！"]
  }, SPK9 = {};
  "a0 a1 a2 b1 b4 b7 c0 e1 d6 dr drg f0 i0 z9".split(" ").forEach(function (k) { SPK9[k] = "m"; });
  "a3 b6 c4 e4 i1 iq1ok".split(" ").forEach(function (k) { SPK9[k] = "a"; });
  "a4 c5 d4 e5 i2 iq2ok".split(" ").forEach(function (k) { SPK9[k] = "v"; });
  "b0 b2 bq1ok".split(" ").forEach(function (k) { SPK9[k] = "r"; });
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  function gar28(h) { return scene20("garden") + (h || ""); }
  function snailRace28() { return gAt(300, 306, 1, '<g class="wk28" style="animation-duration:14s">' + gAt(0, 0, 1.2, turt28({ go: "slow" })) + '</g><g class="wk28" style="animation-duration:7s">' + gAt(-40, 18, 0.55, toy28("snail")) + "</g>"); }
  function rowA28(a, k, n, ka, kn) { rul28([["a", "", "w0"], [a, "adj", "wa"], [n, "noun", "wb"]], { y: 63 }); light20(k, { wa: ka || a, wb: kn || n }); }

  var S = [
    { // 0 the grey square
      start: function () {},
      steps: [
        ["a0", "This is our town. Oh no! What happened?", "这是我们的小镇。哎呀！出什么事了？", function () { st28({ w: drain28(), cast: moP28(250, 324, 0.95) + boP28(352, 324, 0.66) }); atW("a0", "oh", function () { SFX.whir(); drainGo28(2600); }, 1, 0); H9("a0", 2400); }],
        ["aq0", "What is missing? Tap the houses, the trees, and the fountain!", "少了什么？点一点房子、树和喷泉！", function () { st28({ w: town28({ plain: 1 }), its: [0, 1, 2].map(function (i) { return itm("f" + i, diff28(i)); }).join("") }); SFX.click(); },
          { act9: "every", items: ["f0", "f1", "f2"], done: function (i) { return diff28(i, 1); }, hint: "Tap three things <small>点三样东西</small>", snd: "pop", ok: ["aq0ok", "The colors are missing! Everything is gray!", "颜色不见了！什么都是灰色的！"], onOk: function () { H9("aq0ok", 500); } }],
        ["a1", "And look! Everybody walks in the same way!", "你看！大家走路的样子全都一样！", function () { st28({ w: town28({ plain: 1 }), grp: gAt(250, 304, 1, '<g class="wk28">' + same28() + "</g>") }); beat28(9, 440, 0.12); H9("a1", 900); }],
        ["a2", "Listen! Somebody is behind the wall!", "听！墙后面有人！", function () { st28({ w: sq28(0), cast: moP28(70, 320, 0.95) + boP28(530, 320, 0.68) }); atW("a2", "behind", function () { cls("wlb", "shk21"); SFX.stomp(); }); H9("a2", 500); }],
        ["a3", "I am more important! I always ask, <b>what kind?</b>", "我更重要！我总是问：什么样的？", function () { st28({ w: sq28(0) }); atW("a3", "what", function () { say28("adj", "What kind?"); }, 1, -200); H9("a3", 700); }],
        ["a4", "No! I am more important! I always ask, <b>how?</b>", "不对！我才更重要！我总是问：怎么样？", function () { st28({ w: sq28(0), ui: bub28(160, 34, "What kind?", "adj", 232, 108).replace('class="pop"', "") }); atW("a4", "how", function () { say28("adv", "How?"); }, 1, -200); H9("a4", 700); }],
        ["a5", "Two voices! Who are they?", "有两个声音！他们是谁？", function () { st28({ w: sq28(0), cast: moP28(70, 320, 0.95) + boP28(530, 320, 0.68) }); H9("a5", 500); }]
      ]
    },
    { // 1 the hat shop: What kind?
      start: function () {},
      steps: [
        ["b0", "Hello! I want the hat, please!", "你好！我要买那顶帽子！", function () { st28({ w: shop28(), grp: cust28("bear"), cast: moS28() }); SFX.bell28(); H9("b0", 400); }],
        ["b1", "Here is the hat!", "给你帽子！", function () { st28({ w: shop28(), grp: cust28("bear"), cast: moS28() }); fly28("big"); H9("b1", 900); }],
        ["b2", "No, not this one! I want the hat!", "不，不是这顶！我要那顶帽子！", function () { st28({ w: shop28("big"), grp: cust28("bear", "o"), act: onH28("big"), cast: moS28() }); later(function () { fly28("small"); $("bea").querySelector("g g").innerHTML = who22("bear")("up", "o"); }, 1900); H9("b2", 700); }],
        ["b3", "Why does Mo always bring the wrong hat? One word is missing!", "Mo 为什么总是拿错帽子？因为少了一个词！", function () { st28({ w: shop28("small"), grp: cust28("bear", "o"), act: onH28("small"), cast: moS28() }); sen28(["I want the", "", "hat."]); atW("b3", "one", function () { cls("s1", "glo20"); SFX.pop(); }); H9("b3", 600); }],
        WORD28("bq1", "I want the", "hat.", ["small", "red"], 1, "adj", "The bear thinks of this hat. <b>I want the ____ hat.</b>", "熊想的是这顶帽子。I want the … hat. 我要买一顶……的帽子。", "<b>I want the red hat!</b> Yes, that is my hat!", "I want the red hat! 我要那顶红帽子！对，就是这顶！", ["bq1no0", "Mo brings the small hat. The bear thinks of a different hat. Look at the color!", "Mo 拿来了小帽子。熊想的不是这一顶。看看颜色！"], {
          ini: function () { st28({ w: shop28(), grp: cust28("bear"), ui: wish28("red"), cast: moS28() }); }, C: [[440, 176], [548, 176]], good: function () { fly28("red"); later(function () { SFX.chime(); }, 900); return 1500; }, bad: function () { fly28("small"); return 1500; }, back: function () { setG("wld", shop28()); setG("act", ""); } }),
        WORD28("bq2", "Kim wants the", "hat.", ["tall", "big"], 0, "adj", "Now Kim thinks of a hat. <b>Kim wants the ____ hat.</b>", "现在 Kim 也想要一顶帽子。Kim wants the … hat. Kim 想要那顶……的帽子。", "<b>Kim wants the tall hat.</b> Here it is!", "Kim wants the tall hat. Kim 想要那顶高帽子。给你！", ["bq2no1", "The big hat is too wide! Look at the hat in the picture again!", "这顶大帽子太宽了！再看看图里的帽子！"], {
          ini: function () { st28({ w: shop28(), grp: cust28("Kim"), ui: wish28("tall"), cast: moS28() }); }, C: [[440, 176], [548, 176]], good: function () { fly28("tall"); later(function () { SFX.chime(); }, 900); return 1500; }, bad: function () { fly28("big"); return 1500; }, back: function () { setG("wld", shop28()); setG("act", ""); } }),
        ["b5", "<b>Red</b> is an <b>adjective</b>. An adjective describes a <b>noun</b>.", "red 是形容词。形容词用来描写名词。", function () { st28({ w: hatshop28(), grp: gAt(300, 316, 1.5, hat28("red")) }); rul28([["the", "", "w0"], ["red", "adj", "wa"], ["hat", "noun", "wb"]]); atW("b5", "adjective", function () { lb28("wa", "adjective", "形容词"); }); atW("b5", "describes", function () { arc28("wa", "wb"); }); atW("b5", "noun", function () { lb28("wb", "noun", "名词"); }); light20("b5", { wa: "red" }); H9("b5", 1100); }],
        ["b6", "I ask, <b>what kind?</b> What kind of hat? A tall hat! A red hat!", "我来问：什么样的？什么样的帽子？高帽子！红帽子！", function () { st28({ w: hatshop28(), grp: gAt(200, 310, 1.15, hat28("tall")) + gAt(420, 310, 1.5, hat28("red")) }); add22(bub28(300, 36, "What kind?", "adj", 300, 92)); atW("b6", "tall", function () { add22(gAt(200, 176, 1, '<g class="pop">' + word28("tall", "adj", 36) + "</g>")); }); atW("b6", "red", function () { add22(gAt(420, 214, 1, '<g class="pop">' + word28("red", "adj", 36) + "</g>")); }); H9("b6", 800); }],
        ["b7", "Look at the wall! A drop of orange paint!", "快看那面墙！有一滴橙色的颜料！", function () { st28({ w: town28({ plain: 1 }) + near28(1) }); SFX.splash(); H9("b7", 800); }]
      ]
    },
    { // 2 the garden: which noun?
      start: function () {},
      steps: [
        ["c1", "<b>A slow turtle.</b> Even the snail is first! What kind of turtle? A slow turtle.", "A slow turtle. 一只慢吞吞的乌龟。连蜗牛都比它先到！什么样的乌龟？慢吞吞的乌龟。", function () { st28({ w: gar28(), grp: snailRace28() }); rowA28("slow", "c1", "turtle"); atW("c1", "kind", function () { lb28("wa", "What kind?", "什么样的"); arc28("wa", "wb"); }); SFX.tweet(); H9("c1", 900); }],
        ["c2", "<b>A brave dog.</b> What kind of dog? A brave dog. <b>Brave</b> describes the noun <b>dog</b>.", "A brave dog. 一只勇敢的狗。什么样的狗？勇敢的狗。brave 描写名词 dog。", function () { st28({ w: gar28(), grp: gAt(300, 304, 1, brave28(1)) }); rowA28("brave", "c2", "dog"); atW("c2", "kind", function () { lb28("wa", "What kind?", "什么样的"); arc28("wa", "wb"); }); atW("c2", "noun", function () { lb28("wb", "noun", "名词"); }); SFX.whoosh(); H9("c2", 900); }],
        TAP28("cq1", ["The", "loud", "drum", "wakes", "the", "cat."], ["", "adj", "noun", "", "", ""], [2, 5], 0, function () { st28({ w: gar28(), grp: gAt(200, 306, 1.4, drm28("loud")) + gAt(440, 306, 1.3, who22("cat")("up", "o")) }); beat28(9, 320, 0.4); }, "<b>The loud drum wakes the cat.</b> Which noun does <b>loud</b> describe? Tap it!", "The loud drum wakes the cat. 响亮的鼓声吵醒了小猫。loud 描写的是哪个名词？点一点！", "Yes! What kind of drum? <b>A loud drum!</b>", "对！什么样的鼓？声音响亮的鼓！", [null, ["cq1no1", "The cat was asleep. The cat makes no sound. What makes the big sound?", "小猫刚才在睡觉，没有出声。是什么发出了很大的声音？"]], { k0: ["", "adj", "", "", "", ""], ok: function () { tag28(2, "noun", "名词"); } }),
        WORD28("cq2", "A", "mouse", ["quiet", "loud"], 0, "adj", "What kind of mouse is it? <b>A ____ mouse.</b>", "这是一只什么样的老鼠？A … mouse. 一只……的老鼠。", "<b>A quiet mouse!</b> Shh! The cat is asleep.", "A quiet mouse! 一只安静的老鼠！嘘！小猫在睡觉。", ["cq2no1", "Look, a loud mouse wakes the cat! But this mouse walks on tiptoe.", "你看，吵闹的老鼠会吵醒小猫！可是这只老鼠踮着脚走路。"], {
          ini: function () { catN28(0); }, C: [[180, 104], [420, 104]], good: function () { SFX.chime(); return 700; }, bad: function () { catN28(1); return 1300; }, back: function () { catN28(0); } }),
        ["c4", "What kind of rabbit? <b>A quick rabbit!</b> What kind of bear? <b>A neat bear!</b>", "什么样的兔子？A quick rabbit! 一只敏捷的兔子！什么样的熊？A neat bear! 一只爱整洁的熊！", function () { st28({ w: gar28(), grp: gAt(300, 308, 1, lap28(220, 3, gAt(0, 0, 1.2, rab28({})))) }); rowA28("quick", "c4", "rabbit"); lb28("wa", "What kind?", "什么样的"); atW("c4", "what", function () { setG("ui", ""); setG("grp", gAt(286, 308, 1, neat28(1))); rul28([["a", "", "w0"], ["neat", "adj", "wa"], ["bear", "noun", "wb"]], { y: 63 }); lb28("wa", "What kind?", "什么样的"); SFX.chime(); var t0 = wAt("c4", "what", 2), t = wAt("c4", "neat") - t0; later(function () { cls("wa", "glo20"); }, t); }, 2); H9("c4", 900); }],
        ["c5", "But how do they move? Nobody asks, <b>how?</b>", "可是，他们是怎么动的呢？没有人问：怎么样？", function () { st28({ w: sq28(1) }); atW("c5", "how", function () { say28("adv", "How?"); }, 1, -100); H9("c5", 700); }]
      ]
    },
    { // 3 the crossing: How?
      start: function () {},
      steps: [
        ["dq1", "How does the turtle cross the street? Turn the dial!", "乌龟是怎样过马路的？转一转表盘！", function () { st28({ w: crossing28(), ui: dialG28(), its: hit28("h0", 86) + hit28("h1", 302) }); turGo28(""); SFX.honk(); },
          { act9: "turn", hint: "Tap one side of the dial <small>点表盘的一边</small>", nos: [["dqs", "<b>The turtle walks slowly.</b>", "The turtle walks slowly. 乌龟慢慢地走。"], ["dqq", "<b>The turtle walks quickly!</b>", "The turtle walks quickly! 乌龟飞快地走！"]], ask2: ["dqn", "Now turn the dial to the other side!", "现在把表盘转到另一边！"], no: ["dqn", "Now turn the dial to the other side!", "现在把表盘转到另一边！"], ok: ["dq1ok", "The same turtle, but a different walk!", "同一只乌龟，走路的样子却不同！"], onOk: function () { H9("dq1ok", 500); } }],
        ["d2", "<b>Slowly</b> is an <b>adverb</b>. It describes the action, the <b>verb</b>. The turtle walks slowly.", "slowly 是副词。它描写动作，也就是动词。The turtle walks slowly. 乌龟慢慢地走。", function () { st28({ w: crossing28() }); turGo28("slow"); rul28([["walks", "verb", "wa"], ["slowly", "adv", "wb"]]); light20("d2", { wb: "slowly", wa: "walks" }); atW("d2", "adverb", function () { lb28("wb", "adverb", "副词"); }); atW("d2", "action", function () { arc28("wb", "wa"); }); atW("d2", "verb", function () { lb28("wa", "verb", "动词"); }); H9("d2", 1000); }],
        ["d4", "I ask, <b>how?</b> How does the turtle walk? Quickly!", "我来问：怎么样？乌龟怎么样走？飞快地走！", function () { st28({ w: crossing28() }); turGo28("quick"); rul28([["walks", "verb", "wa"], ["quickly", "adv", "wb"]]); atW("d4", "how", function () { lb28("wb", "How?", "怎么样"); arc28("wb", "wa"); }); light20("d4", { wb: "quickly" }); H9("d4", 900); }],
        TAP28("dq3", ["Ben", "walks", "slowly."], ["", "verb", "adv"], [0, 1, 2], 2, function () { st28({ w: cross28(), grp: gAt(330, 304, 1, '<g class="wk28" style="animation-duration:16s">' + gAt(0, 0, 1.35, side21("Ben", {}).replace(/class="(lg21|ar21|bb21)( b)?"/g, 'class="$1$2 slw28"')) + "</g>") }); }, "<b>Ben walks slowly.</b> Which word is the adverb? Tap it!", "Ben walks slowly. Ben 慢慢地走。哪个词是副词？点一点！", "Yes! <b>Slowly</b> tells how Ben walks.", "对！slowly 说明 Ben 是怎么样走的。", [["dq3no0", "<b>Ben</b> is a name. An adverb tells how.", "Ben 是名字。副词说明“怎么样”。"], ["dq3no1", "<b>Walks</b> is the action, the verb. How does Ben walk?", "walks 是动作，是动词。Ben 是怎么样走的？"], null], { ok: function () { tag28(1, "verb", "动词", -1); tag28(2, "How?", "怎么样", 1); } }),
        ["d6", "The wall again! A golden key, and it turns!", "又是那面墙！一把金色的钥匙，它还会转！", function () { st28({ w: near28(2) }); SFX.tick(); atW("d6", "turns", function () { SFX.tick(); }); H9("d6", 700); }],
        GUESS28("dq9", "Who is behind the wall? What do you think?", "墙后面是谁？你觉得呢？", "What a nice idea! We will see!", "这个想法真有意思！我们等着看吧！")
      ]
    },
    { // 4 the baby's room at night
      start: function () {},
      steps: [
        ["e1", "Shh! It is night. The baby is asleep. But Ben has a new toy drum!", "嘘！天黑了，宝宝睡着了。可是 Ben 有一个新的玩具鼓！", function () { st28({ w: room28("", "sleep") }); SFX.lull28(); H9("e1", 500); }],
        BABY28("eq1", "quiet", "<b>Ben plays the drum quietly.</b> What does the baby do?", "Ben plays the drum quietly. Ben 轻轻地敲鼓。宝宝会怎么样？", "The baby sleeps! <b>Ben plays the drum quietly.</b>", "宝宝还在睡！Ben plays the drum quietly. Ben 轻轻地敲鼓。", ["eq1no1", "<b>Quietly</b>: tap, tap, tap. It is a very small sound.", "quietly：嗒，嗒，嗒。声音非常小。"]),
        BABY28("eq2", "loud", "<b>Now Ben plays the drum loudly!</b> What does the baby do?", "Now Ben plays the drum loudly! 现在 Ben 使劲儿敲鼓，声音很响！宝宝会怎么样？", "Oh no! The baby cries! <b>Ben plays the drum loudly.</b>", "哎呀！宝宝哭了！Ben plays the drum loudly. Ben 把鼓敲得很响。", ["eq2no0", "<b>Loudly</b>: boom, boom, boom! It is a very big sound!", "loudly：咚，咚，咚！声音非常大！"]),
        ["e4", "<b>A loud drum!</b> What kind of drum? That is my word!", "A loud drum! 声音响亮的鼓！什么样的鼓？这个词归我管！", function () { st28({ w: sq28(3, { night: 1 }) }); atW("e4", "loud", function () { say28("adj", "a loud drum"); }, 1, -100); H9("e4", 500); }],
        ["e5", "No! <b>Ben plays loudly!</b> How does Ben play? That is my word!", "不对！Ben plays loudly! Ben 敲得很响！Ben 是怎么样敲的？这个词归我管！", function () { st28({ w: sq28(3, { night: 1 }), ui: bub28(160, 34, "a loud drum", "adj", 232, 108).replace('class="pop"', "") }); atW("e5", "plays", function () { say28("adv", "plays loudly"); }, 1, -100); H9("e5", 700); }],
        REST28("dr", "Time for a short break! Drink some water and look at the trees far away.", "休息一下吧！喝点儿水，看看远处的树。", "Great! Let's go on!", "太棒了！我们继续吧！")
      ]
    },
    { // 5 the child moves
      start: function () {},
      steps: [
        ["f0", "Stand up, please! Now you do it, too!", "请站起来！现在你也来做一做！", function () { st28({ w: env23("home", 1, "", 1), grp: gAt(126, 300, 1.75, np23(mo(0, 0, 1))) + gAt(480, 300, 1.12, np23(prof(0, 0, 1))) }); SFX.tune(); H9("f0", 300); }],
        MOVE28("fq1", "clap", "quiet", "<b>Clap quietly!</b>", "Clap quietly! 轻轻地拍手！", "quietly", "Great! That was very quiet!", "太棒了！声音真小！"),
        MOVE28("fq3", "march", "slow", "<b>March slowly!</b>", "March slowly! 慢慢地踏步走！", "slowly", "Great! Your feet were very slow!", "太棒了！你的脚步真慢！"),
        MOVE28("fq4", "march", "quick", "<b>March quickly!</b>", "March quickly! 飞快地踏步走！", "quickly", "You did it! Now sit down, please.", "你做到了！现在请坐下。")
      ]
    },
    { // 6 the word lab
      start: function () {},
      steps: [
        ["g0", "Welcome to the word lab! <b>Slowly, quietly, bravely, neatly.</b> They all tell how.", "欢迎来到单词实验室！slowly 慢慢地，quietly 轻轻地，bravely 勇敢地，neatly 整齐地。它们都说明“怎么样”。", function () { st28({ w: lab28() }); SFX.lab28(); var M = MINI28(); ["slowly", "quietly", "bravely", "neatly"].forEach(function (w, i) { atW("g0", w, function () { $("grp").insertAdjacentHTML("beforeend", M[i]); SFX.pop(); }, 1, -150); }); H9("g0", 900); }],
        ["gq1", "Look at the four adverbs. Which part is the same? Tap it!", "看看这四个副词。哪一部分是一样的？点一点！", function () { st28({ w: lab28(), grp: wtab28(), its: itm("p0", lzone28(0)) + itm("p1", lzone28(1)) }); },
          { act9: "car", tp: true, items: ["p0", "p1"], ans: 1, hint: "Tap a part of the words <small>点单词的一部分</small>", bad: function () { setG("ui", ""); $("wld").insertAdjacentHTML("beforeend", '<g id="hlz"></g>'); $("p0").firstChild.innerHTML = lzone28(0); setG("grp", wtab28().replace("</text>", "</text>").replace(/(<rect[^>]*>)/, "$1" + lzone28(0, 1))); return 500; }, back: function () { setG("grp", wtab28()); }, good: function () { setG("grp", wtab28(1)); setG("ui", '<g id="gls" class="mv" style="transform:translate(0px,0px)"><g class="cldn16">' + gAt(344, 140, 0.98, mag28(tt9("ly", 0, 30, 92, "#0B5F5C", 800))) + "</g></g>"); SFX.chime(); later(function () { put21("gls", 134, 10, 900); }, 2600); return 900; },
            onOk: function () { H9("gq1ok", 1100); }, ok: ["gq1ok", "Yes! L Y! <b>Many adverbs end in L Y.</b>", "对！是 ly！很多副词以 ly 结尾。"], nos: [["gq1no0", "Slow, quiet, brave, neat. They are four different words.", "slow, quiet, brave, neat，这是四个不同的词。"], null] }],
        LY28("gq2", "neat", "<b>Neat</b> is an adjective. Put L Y on it!", "neat 是形容词。给它加上 ly！", "<b>Neatly</b> is an adverb! <b>The bear works neatly.</b>", "neatly 是副词！The bear works neatly. 熊干活儿整整齐齐。", ["The bear", "works", "neatly."], gAt(270, 316, 1, neat28(0)), gAt(270, 316, 1, neat28(1)))
      ]
    },
    { // 7 one turtle, two pictures
      start: function () {},
      steps: [
        TAP28("hq1", ["The", "slow", "turtle", "eats."], ["", "adj", "noun", ""], [2, 3], 0, function () { st28({ w: split28(0) }); SFX.chomp(); }, "<b>The slow turtle eats.</b> Which word does <b>slow</b> describe? Tap it!", "The slow turtle eats. 慢吞吞的乌龟在吃东西。slow 描写的是哪个词？点一点！", "Yes! What kind of turtle? <b>A slow turtle.</b>", "对！什么样的乌龟？慢吞吞的乌龟。", [null, ["hq1no1", "<b>Slow</b> is an adjective. An adjective describes a noun. <b>Eats</b> is a verb.", "slow 是形容词。形容词描写名词。eats 是动词。"]], { k0: ["", "adj", "", ""], ok: function () { tag28(1, "adjective", "形容词", -1); tag28(2, "noun", "名词", 1); } }),
        TAP28("hq2", ["The turtle", "walks", "slowly."], ["noun", "verb", "adv"], [0, 1], 1, function () { st28({ w: split28(1) }); beat28(5, 700, 0.12); }, "<b>The turtle walks slowly.</b> Which part does <b>slowly</b> describe? Tap it!", "The turtle walks slowly. 乌龟慢慢地走。slowly 描写的是哪一部分？点一点！", "Yes! How does the turtle walk? <b>The turtle walks slowly.</b>", "对！乌龟怎么样走？The turtle walks slowly. 乌龟慢慢地走。", [["hq2no0", "<b>Slowly</b> is an adverb. Here, an adverb describes the action. <b>Turtle</b> is a noun.", "slowly 是副词。这里的副词描写动作。turtle 是名词。"], null], { k0: ["", "", "adv"], ok: function () { tag28(1, "verb", "动词", -1); tag28(2, "adverb", "副词", 1); } })
      ]
    },
    { // 8 the wall falls, and the judge
      start: function () {},
      steps: [
        ["i0", "The wall shakes! Stand back! Here they are!", "墙在晃！快往后退！他们出来啦！", function () { st28({ w: sq28(3) }); cls("wlb", "shk21"); SFX.stomp(); atW("i0", "here", function () { st28({ w: town28({ plain: 1 }) + gAt(300, 306, 1.45, wall28(4, { a: { arm: "up" }, l: { arm: "up" } })) }); fx(poof20(300, 210, 3)); SFX.thunder(); SFX.poof(); confetti7(); }, 1, -200); H9("i0", 1000); }],
        BACK28(),
        ["i1", "I am Addy! Adjectives are my job. <b>What kind?</b>", "我是 Addy！我管形容词。什么样的？", function () { st28({ w: town28({ plain: 1 }), grp: A28(190, 306, 1.65, { arm: "out" }) + L28(440, 306, 1.25, { arm: "hips", face: "cross" }) }); atW("i1", "what", function () { add22(bub28(330, 40, "What kind?", "adj", 236, 96)); }, 1, -100); H9("i1", 500); }],
        ["i2", "I am Lee! Adverbs are my job. <b>How?</b>", "我是 Lee！我管副词。怎么样？", function () { st28({ w: town28({ plain: 1 }), grp: A28(160, 306, 1.25, { arm: "hips", face: "cross" }) + L28(410, 306, 1.65, { arm: "up" }) }); atW("i2", "how", function () { add22(bub28(240, 40, "How?", "adv", 356, 100)); }, 1, -100); H9("i2", 500); }],
        ["i3", "They were angry, and they swapped jobs. Now the machine is stuck!", "他们一生气，就交换了工作。现在机器卡住了！", function () { st28({ w: mroom28({ a: "l", b: "a", jam: 1 }), grp: judge28({ a: { face: "sad" }, l: { face: "o" } }) }); SFX.whir(); atW("i3", "stuck", function () { cls("mch", "shk21"); SFX.stomp(); }); H9("i3", 800); }],
        PLUG28("iq1", 0, "You are the judge! Where does Addy go?", "你来当法官！Addy 应该去哪里？", "What kind? A red house! A tall tree! The colors are back!", "什么样的？红房子！高高的树！颜色回来啦！", ["iq1no1", "The machine stops! Adjectives do not answer the question: how?", "机器停了！形容词回答不了“怎么样”这个问题。"], function () { setG("cmg", ""); $("cmd").style.visibility = "hidden"; setG("its", ""); setG("wld", mroom28({ a: "a" })); SFX.chime(); ["h", "t", "f", "w"].forEach(function (k, i) { later(function () { var c = {}, D = { h: "red", t: "green", f: "yellow", w: "blue" }; ["h", "t", "f", "w"].slice(0, i + 1).forEach(function (x) { c[x] = D[x]; }); setG("wld", mroom28({ a: "a" }, c)); SFX.pop(); }, 700 + i * 650); }); $("ada").innerHTML = A28(70, 306, 1.12, { arm: "up" }); return 900; }),
        PLUG28("iq2", 1, "Where does Lee go?", "Lee 应该去哪里？", "How? Slowly! Quickly! Bravely! Everybody moves again!", "怎么样？慢慢地！飞快地！勇敢地！大家又动起来啦！", ["iq2no0", "The machine stops! Adverbs do not answer the question: what kind?", "机器停了！副词回答不了“什么样的”这个问题。"], function () { setG("its", ""); setG("wld", mroom28({ a: "a", b: "l" }, { h: "red", t: "green", f: "yellow", w: "blue" })); SFX.whir(); SFX.chime(); later(function () { st28({ w: life28(1, 1), grp: L28(196, 246, 0.86, { arm: "up" }).replace(/^/, "") }); SFX.cheer(); }, 1500); return 1700; }),
        JUDGE28("iq3", "Judge, who is more important? Addy, Lee, or both?", "法官，谁更重要？Addy，Lee，还是两个都重要？", "Both! We need adjectives <b>and</b> adverbs!", "两个都重要！形容词和副词，我们都需要！", [["iq3no0", "Only Addy? We see colors, but nobody moves!", "只要 Addy？颜色有了，可是谁也不动！"], ["iq3no1", "Only Lee? They move, but everything is gray!", "只要 Lee？大家动起来了，可是什么都是灰色的！"], null]),
        ["i5", "<b>The quick rabbit runs quickly. The quiet mouse walks quietly.</b>", "The quick rabbit runs quickly. 敏捷的兔子飞快地跑。The quiet mouse walks quietly. 安静的老鼠轻轻地走。", function () { both28("i5", [[["The", "quick", "rabbit", "runs", "quickly."], gAt(300, 308, 1, lap28(230, 2.8, gAt(0, 0, 1.35, rab28({}))))], [["The", "quiet", "mouse", "walks", "quietly."], gAt(300, 308, 1, lap28(80, 11, gAt(0, 0, 1.4, mouse28())))]]); }],
        ["i6", "<b>The brave dog jumps bravely. The neat bear works neatly.</b>", "The brave dog jumps bravely. 勇敢的狗勇敢地跳过去。The neat bear works neatly. 爱整洁的熊干活儿整整齐齐。", function () { both28("i6", [[["The", "brave", "dog", "jumps", "bravely."], gAt(300, 304, 1, brave28(1.05))], [["The", "neat", "bear", "works", "neatly."], gAt(280, 306, 1, neat28(1))]]); }]
      ]
    },
    { // 9 the poster and the dance
      start: function () {},
      steps: [
        ["z1", "An <b>adjective</b> describes a noun. <b>What kind?</b> A slow turtle.", "形容词描写名词。什么样的？A slow turtle. 慢吞吞的乌龟。", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 pt28" id="poster"></div>'); post28(); $("pr_1").classList.add("lit"); light20("z1", { e1q: "what kind", e1a: "slow", e1b: "turtle" }); H9("z1", 900); }],
        ["z2", "An <b>adverb</b> describes an action. <b>How?</b> The turtle walks slowly.", "副词描写动作。怎么样？The turtle walks slowly. 乌龟慢慢地走。", lit28(2, "z2", { e2q: "how", e2a: "walks", e2b: "slowly" })],
        ["z3", "Many adverbs end in L Y. <b>Quickly, quietly, loudly, bravely, neatly.</b>", "很多副词以 ly 结尾。quickly 飞快地，quietly 轻轻地，loudly 响亮地，bravely 勇敢地，neatly 整齐地。", lit28(3, "z3", { e3a: "quickly", e3b: "quietly", e3c: "loudly", e3d: "bravely", e3e: "neatly" })],
        ["z9", "Great work, judge! Let's dance! Then play the games!", "法官，做得真棒！我们来跳舞吧！然后去玩游戏！", function () { document.body.classList.remove("posterMode"); st28({ w: town28({}), grp: dance28() }); SFX.song(); confetti7(); saveAt(0); }]
      ]
    }
  ];
  function catN28(w) { st28x(gar28(gAt(456, 306, 1.35, w ? who22("cat")("up", "o") : who22("cat")("", "sleep") + zz19(24, -96))) + (w ? gAt(210, 306, 1.35, mo28({ face: "o", still: 1 }).replace(/#AEB8C8/g, "#D9B48A").replace(/#5B6B86/g, "#7A5230")) + note19(300, 176, "#E5533D", 1.8) + note19(136, 196, "#F2558A", 1.8) + note19(330, 236, "#FF8A1F", 1.5) : gAt(180, 306, 1, lap28(80, 11, gAt(0, 0, 1.35, mouse28()))))); if (w) { beat28(3, 260, 0.6); SFX.squeak(); } }
  function st28x(w) { if ($("wld") && $("k0")) setG("wld", w); else st28({ w: w }); }
  function lit28(n, key, m) { return function () { $("pr_" + n).classList.add("lit"); SFX.pop(); light20(key, m); H9(key, 900); }; }
  function post28() {
    function row(n, k, t, zh, h, mean, ex) { var C = D28[k]; return '<div class="prow" id="pr_' + n + '" style="border-color:' + C[1] + ";background:" + C[2] + '"><div class="pn" style="color:' + C[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + '</small></div><svg class="ptr" viewBox="110 90 380 216" preserveAspectRatio="xMidYMid slice">' + kill19(h) + '</svg><div class="pt"><span class="mn">' + mean + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function b(t, k, id) { return '<b id="' + id + '" style="background:#fff;color:' + D28[k][1] + '">' + t + "</b> "; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-50 -140 100 146">' + kill19(addy28({ still: 1 })) + '</svg>The WORD POSTER<svg viewBox="-50 -140 100 146">' + kill19(lee28({ still: 1 })) + "</svg></div>" +
      row(1, "adj", "adjective", "形容词", gar28(gAt(290, 300, 1.7, turt28({}))), "It describes a noun. " + b("What kind?", "adj", "e1q"), "a " + b("slow", "adj", "e1a") + b("turtle", "noun", "e1b")) +
      row(2, "adv", "adverb", "副词", cross28() + gAt(290, 300, 1.7, turt28({ go: "slow" })), "It describes an action. " + b("How?", "adv", "e2q"), "The turtle " + b("walks", "verb", "e2a") + b("slowly.", "adv", "e2b")) +
      row(3, "adv", "-ly", "很多副词的词尾", lab28() + gAt(290, 200, 1.05, mag28(tt9("ly", 0, 30, 92, "#0B5F5C", 800))), "Many adverbs end in <b>-ly</b>.", ["quickly", "quietly", "loudly", "bravely", "neatly"].map(function (w, i) { return b(w, "adv", "e3" + "abcde".charAt(i)); }).join("")); SFX.ding();
  }
