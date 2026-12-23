  /* ===================== Bolt's Tail Shop: spelling with suffixes ===================== */
  var SPK9 = {};
  function act(h) { setG("act", h); }
  var CH = "Look at the end of the word. Does it change?", CHZ = "看看词尾，要变吗？";
  var XL13 = {
    xE: ["xE", "Oh no! The silent e is still here, so the suffix falls off. Try again!", "哎呀！不发音的 e 还在这里，后缀掉下来了。再试一次！"],
    xT: ["xT", "Look! One short vowel, then one consonant. We must double the last consonant. Try again!", "看！一个短元音，后面只有一个辅音字母，要双写最后一个辅音字母。再试一次！"],
    xY: ["xY", "Look before the y. There is a consonant. So we must change the y to i. Try again!", "看看 y 的前面，是辅音字母，所以要把 y 变成 i。再试一次！"],
    xN: ["xN", "This suffix says: it already happened. We want now. Try again!", "这个后缀表示已经做过了。我们要的是“正在做”。再试一次！"],
    xP: ["xP", "This suffix says: it is happening now. We want yesterday. Try again!", "这个后缀表示正在做。我们要的是“昨天”。再试一次！"],
    xne: ["xne", "There is no silent e at the end of this word. Try again!", "这个词的结尾没有不发音的 e。再试一次！"],
    xny: ["xny", "There is no y at the end of this word. Try again!", "这个词的结尾没有 y。再试一次！"],
    xnt: ["xnt", "We do not double the last letter in this word. Try again!", "这个词不用双写最后一个字母。再试一次！"],
    xnc: ["xnc", "Look again! This word must change first. Try again!", "再看看！这个词要先变一变。再试一次！"]
  };
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more)); }
  function shopFull(h, o) { show(svg(shop15(o || { rail: 4, railx: 330 }) + '<g id="act">' + (h || "") + '</g><g id="ui"></g><g id="fx"></g>')); board(false); }
  // the guest's card
  function cardIt(big) { return card15("cd", 300, 116, 470, 92, '<rect x="-222" y="-34" width="444" height="68" rx="9" fill="#FFF6D6"/>' + (big ? tt9("I am hopping for a tail!", 0, 13, 37, "#1E2A4A", 700) : tt9("?", 0, 16, 46, "#8C5BC9", 800))); }
  // a label with a word and its Chinese name
  function lab15(t, zl, col, w) { return '<g class="pop"><rect x="34" y="60" width="' + (w || 290) + '" height="84" rx="18" fill="#fff" stroke="' + col + '" stroke-width="5"/>' + tt9(t, 34 + (w || 290) / 2, 100, 36, col, 800) + tt9(zl, 34 + (w || 290) / 2, 131, 22, "#4A5878") + "</g>"; }
  function arr15(i, n) { return arrowDn(PX15 + at15(n, 0).l[i], 206); }
  var jump = { w: "jump", s: "ing", v: 1 }, help = { w: "help", s: "ed", v: 0 }, play = { w: "play", s: "ed", v: 2, tails: ["ing", "ed"] }, paint = { w: "paint", s: "ing", v: 3, tails: ["ed", "ing"] },
    smile = { w: "smile", s: "ed", v: 0, tool: "e" }, dance = { w: "dance", s: "ing", v: 1, tool: "e" }, bake = { w: "bake", s: "ed", v: 3, tool: "e" },
    sit = { w: "sit", s: "ing", v: 0, tool: "twin" }, stop = { w: "stop", s: "ed", v: 1, tool: "twin" }, runn = { w: "run", s: "ing", v: 2, tool: "twin" }, jump2 = { w: "jump", s: "ing", v: 1, tool: "twin" },
    cry = { w: "cry", s: "es", v: 3, tool: "hat" }, happy = { w: "happy", s: "ness", v: 2, tool: "hat" }, carry = { w: "carry", s: "ed", v: 0, tool: "hat" }, play2 = { w: "play", s: "ed", v: 2, tool: "hat" }, cry2 = { w: "cry", s: "ing", v: 3, tool: "hat" }, fly = { w: "fly", s: "ing", v: 2, tool: "hat" };
  // the two words side by side: hop doubles p, hope drops e
  function pair15() { return [["hopp", "two", "hop", 154], ["hop", "", "hope", 446]].map(function (a, i) { return '<g id="pr' + i + '" ' + (i ? 'style="visibility:hidden"' : "") + '><rect x="' + (a[3] - 136) + '" y="16" width="272" height="298" rx="18" fill="#fff" stroke="#8C5BC9" stroke-width="5"/>' + tt9(a[2], a[3], 54, 29, "#6C2FB0", 800) + frame15(a[2], true, a[3] - 85, 66, 0.9) + pet15("pp" + i, a[0], a[3] + 3, 302, 0.72, { v: 1, tail: "ing", m: mood15(a[0], a[1]) }) + "</g>"; }).join(""); }

  var S = [
    { // 0 the tail shop
      start: function () {},
      steps: [
        ["a0", "Hi! I'm Bolt! Welcome to my Tail Shop!", "嗨！我是 Bolt！欢迎来到我的尾巴店！", function () { shopFull(prof(300, 318, 1.15), { sign: 1 }); MK = {}; SFX.chime(); H9("a0", 600); }],
        ["a1", "Tonight is the big tail show! Every word here is a little animal. We call it a <b>base word</b>.", "今晚有盛大的尾巴时装秀！这里的每个单词都是一只小动物，我们叫它 base word，也就是原词。", function () { shopFull(pet15("q0", "play", 128, 306, 0.78, { v: 2 }) + pet15("q1", "smile", 330, 306, 0.78, { v: 0 }) + pet15("q2", "sit", 516, 306, 0.78, { v: 1 })); MK = {}; atW("a1", "animal", function () { [0, 1, 2].forEach(function (i) { later(function () { $("q" + i + "b").classList.add("hopr"); SFX.pop(); }, i * 220); }); }); H9("a1", 900); }],
        TAIL("aq1", "This is jump. Give jump a tail!", "这是 jump。给 jump 装一条尾巴吧！", jump, "Look! Jumping! The frog is jumping now.", "看！jumping！青蛙正在跳。", null, null, { one: true }),
        ["a2", "This is a <b>suffix</b>. A suffix is like a tail at the end of a word.", "这就是 suffix，后缀。后缀就像装在单词末尾的尾巴。", function () { SHOW15(jump); atW("a2", "suffix", function () { setG("ui", lab15("suffix", "后缀", "#1D4F8F")); SFX.pop(); }); atW("a2", "tail", function () { $("ptTb").classList.add("wag15"); }); H9("a2", 900); }],
        ["a3", "This suffix says: it is happening now. The frog is jumping.", "这个后缀表示：现在正在做。青蛙正在跳。", function () { SHOW15(jump); atW("a3", "now", function () { setG("ui", lab15("now", "现在", "#1F8A5B")); SFX.pop(); }); H9("a3", 800); }],
        ["a4", "This suffix says: it already happened. Yesterday, the frog jumped.", "这个后缀表示：已经做过了。昨天，青蛙跳了。", function () { SHOW15({ w: "jump", s: "ed", v: 1 }); setG("frm", frame15("jump", false)); atW("a4", "yesterday", function () { setG("ui", lab15("yesterday", "昨天", "#A8431B")); SFX.pop(); }); H9("a4", 900); }],
        ["a5", "Ooh, look! A secret guest left a card! It says: I am hopping for a tail!", "哇，快看！一位神秘客人留下了一张卡片！上面写着：I am hopping for a tail!", function () { show(svg(stage15({ shut: 1 }) + '<g id="act">' + cardIt(false) + '</g><g id="ui"></g>' + prof(500, 318, 0.85) + '<g id="fx"></g>')); MK = {}; SFX.whoosh(); atW("a5", "says", function () { act(cardIt(true)); $("cdb").classList.add("pop"); SFX.pop(); }); H9("a5", 1200); }],
        ["a6", "Who is hopping? I can't wait to find out! But first, the words need their tails. Will you help me?", "是谁在跳呢？我好想知道！不过，单词们得先装好尾巴。你愿意帮我吗？", function () { show(svg(stage15({ shut: 1 }) + cardIt(true) + '<g id="act"></g><g transform="translate(110 316)">' + fig14("w1", "frog", 1.3) + '</g><g transform="translate(212 316)">' + fig14("w2", "dog", 1.2) + "</g>" + prof(500, 318, 0.85) + '<g id="ui"></g><g id="fx"></g>')); atW("a6", "who", function () { setG("ui", '<g class="pop">' + tt9("?", 350, 246, 80, "#fff", 800) + "</g>"); SFX.pop(); }); H9("a6", 800); }]
      ]
    },
    { // 1 just add the suffix
      start: function () {},
      steps: [
        TAIL("bq1", "This is help. The end of this word does not change. Just add the suffix!", "这是 help。这个词的结尾不用变，直接加后缀吧！", help, "Click! Helped! Mia helped the duck.", "咔嗒！helped！Mia 帮了小鸭子。", null, null, { one: true }),
        RULE15("b1", "Many base words do not change. Just add the suffix.", "很多原词都不用变，直接加后缀。", "add", "no change: just add", "不用变，直接加后缀", [["jump", "ing", 1], ["help", "ed", 0]]),
        TAIL("bq2", "The dog and the ball: that was yesterday. Which suffix does play need?", "小狗玩球，是昨天的事。play 需要哪个后缀？", play, "Yes! Played! We keep the y.", "对！played！y 不变。", XL13.xP),
        ["b2", "Look before the y. There is a vowel, a. So we keep the y.", "看 y 的前面，是元音字母 a，所以 y 不变。", function () { SHOW15b({ w: "play", v: 2 }); atW("b2", "vowel", function () { setG("ui", arr15(2, 4)); SFX.pop(); }); atW("b2", "keep", function () { SHOW15({ w: "play", s: "ed", v: 2 }); }); H9("b2", 1000); }],
        TAIL("bq3", "Ben and the picture: it is happening now. Which suffix does paint need?", "Ben 画画，是现在正在做的事。paint 需要哪个后缀？", paint, "Yes! Painting! Ben is painting now.", "对！painting！Ben 正在画画。", XL13.xN)
      ]
    },
    { // 2 drop the silent e
      start: function () {},
      steps: [
        ["c0", "This is smile. Listen: smile. We do not hear the e at the end. It is a <b>silent e</b>.", "这是 smile。听一听：smile。我们听不到结尾的 e，它是不发音的 e。", function () { SHOW15b({ w: "smile", v: 0 }); H9("c0", 900); }],
        TAIL("cq1", "Before we add the suffix, we drop the silent e. Take the e to the door!", "加后缀之前，要去掉不发音的 e。把 e 送到门口吧！", smile, "Bye, silent e! Now we add the suffix. Smiled!", "再见，不发音的 e！现在加上后缀，smiled！", null, null, { one: true }),
        RULE15("c1", "The word ends in a silent e? Drop the silent e, then add the suffix.", "单词以不发音的 e 结尾？去掉 e，再加后缀。", "e", "Drop the silent e.", "去掉不发音的 e", [["smile", "ed", 0], ["ride", "ing", 1]]),
        TAIL("cq2", "This is dance. " + CH, "这是 dance。" + CHZ, dance, "Yes! Drop the silent e. Dancing!", "对！去掉不发音的 e。dancing！", XL13.xE),
        TAIL("cq3", "This is bake. " + CH, "这是 bake。" + CHZ, bake, "Yes! Drop the silent e. Baked!", "对！去掉不发音的 e。baked！", XL13.xE),
        PK15("cq4", "The base word is wave. Which word is right?", "原词是 wave，挥手。哪个单词写对了？", "wave", false, ["waveing", "waving"], 1, "Yes! We dropped the silent e. Waving!", "对！不发音的 e 去掉了。waving！", [["cq4no0", "Oh no! The silent e is still in this word. Try again!", "哎呀！这个词里还留着不发音的 e。再试一次！"], null])
      ]
    },
    { // 3 double the last consonant
      start: function () {},
      steps: [
        TAIL("dq1", "This is sit. Add this suffix, and watch!", "这是 sit。加上这个后缀，看看会怎样！", sit, "Oh no! The suffix slips off! One t cannot hold it.", "哎呀！后缀滑下来了！一个 t 抓不住它。", null, null, { one: true, tailOnly: true, good: function () { return fall15("iT0"); } }),
        TAIL("dq2", "The t needs a twin! Bring one more t.", "t 需要一个双胞胎！再拿一个 t 过来吧。", sit, "Now two t's hold the suffix. Sitting!", "现在两个 t 一起抓住了后缀。sitting！", null, null, { one: true }),
        ["d1", "Look at sit. There is one short vowel, i. Then there is one consonant, t. So we double the last consonant.", "看 sit。先有一个短元音 i，后面只有一个辅音字母 t，所以要双写最后一个辅音字母。", function () { SHOW15b({ w: "sit", v: 0 }); atW("d1", "vowel", function () { setG("ui", arr15(1, 3)); SFX.pop(); }); atW("d1", "consonant", function () { setG("ui", arr15(2, 3)); SFX.pop(); }); atW("d1", "double", function () { setG("ui", ""); SHOW15(sit); SFX.boing(); }); H9("d1", 1000); }],
        TAIL("dq3", "This is stop. " + CH, "这是 stop。" + CHZ, stop, "Yes! One short vowel, then one consonant. Double the last consonant. Stopped!", "对！一个短元音，后面只有一个辅音字母，双写最后一个辅音字母。stopped！", XL13.xT),
        TAIL("dq4", "This is run. " + CH, "这是 run。" + CHZ, runn, "Yes! Double the last consonant. Running!", "对！双写最后一个辅音字母。running！", XL13.xT),
        TAIL("dq5", "Here is jump again. " + CH, "jump 又来了。" + CHZ, jump2, "Yes! It ends in two consonants, m and p. We do not double. Jumping!", "对！它以两个辅音字母 m 和 p 结尾，不用双写。jumping！", ["dq5no", "Look! After the vowel, there are two consonants, m and p. We do not double here. Try again!", "看！元音后面有两个辅音字母，m 和 p，这里不用双写。再试一次！"]),
        RULE15("d2", "One short vowel, then one consonant? Double the last consonant!", "一个短元音，后面只有一个辅音字母？双写最后一个辅音字母！", "two", "Double the last consonant.", "双写最后一个辅音字母", [["sit", "ing", 0], ["stop", "ed", 1]])
      ]
    },
    { // 4 a rest
      start: function () {},
      steps: [ REST15("er", "The shop is quiet now. You can rest now, or go on!", "店里现在很安静。你可以休息一下，也可以继续！", "Yay! Let's go!", "太棒了！我们出发吧！") ]
    },
    { // 5 change y to i
      start: function () {},
      steps: [
        ["f0", "This is cry. And here is a new suffix. We use it for one person or one animal.", "这是 cry。这里还有一个新后缀，说“一个人或一只动物”在做什么时用它。", function () { put15(Object.assign({}, cry, { tool: "" })); atW("f0", "new", function () { $("iT0b").classList.add("wag15"); SFX.pop(); }); H9("f0", 900); }],
        TAIL("fq1", "Before we add the suffix, the y must change. Give the y a hat!", "加后缀之前，y 要变一变。给 y 戴上帽子吧！", cry, "Look! We change y to i. Then we add the suffix. The frog cries!", "看！把 y 变成 i，再加后缀。青蛙哭了，cries！", null, null, { one: true }),
        ["f1", "Look before the y. There is a consonant, r. So we change y to i.", "看 y 的前面，是辅音字母 r，所以把 y 变成 i。", function () { SHOW15b({ w: "cry", v: 3 }); atW("f1", "consonant", function () { setG("ui", arr15(1, 3)); SFX.pop(); }); atW("f1", "change", function () { SHOW15(cry); $("ptL2b").classList.add("trn15"); SFX.pop(); }); H9("f1", 1100); }],
        ["f2", "This is happy. This new suffix makes the name of a feeling.", "这是 happy。这个新后缀能把它变成一种感觉的名称。", function () { put15(Object.assign({}, happy, { tool: "" })); atW("f2", "new", function () { $("iT0b").classList.add("wag15"); SFX.pop(); }); H9("f2", 700); }],
        TAIL("fq2", CH, CHZ, happy, "Yes! Change y to i. Happiness!", "对！把 y 变成 i。happiness，就是“快乐”！", XL13.xY),
        TAIL("fq3", "This is carry. " + CH, "这是 carry。" + CHZ, carry, "Yes! Change y to i. Carried!", "对！把 y 变成 i。carried！", XL13.xY),
        TAIL("fq4", "Here is play again. " + CH, "play 又来了。" + CHZ, play2, "Yes! There is a vowel before the y. Keep the y. Played!", "对！y 的前面是元音字母，y 不变。played！", ["fq4no", "Look before the y. There is a vowel, a. So we keep the y. Try again!", "看 y 的前面，是元音字母 a，所以 y 不变。再试一次！"]),
        TAIL("fq5", "Now cry needs this suffix. Give the y a hat, and watch!", "现在 cry 需要这个后缀。给 y 戴上帽子，看看会怎样！", cry2, "Oh no! Two i's stand together. That looks strange!", "哎呀！两个 i 站在一起，看起来真奇怪！", null, null, { one: true, good: function () { hide15("iH"); hide15("iT0"); setG("act", body15("cri", "i", "ing", cry2, true, "o")); $("ptb").classList.add("trm14"); SFX.buzz(); return 900; } }),
        ["f3", "So, before this suffix, we keep the y. Crying!", "所以，加这个后缀时，y 不变。crying！", function () { SHOW15(cry2); H9("f3", 1000); }],
        TAIL("fq6", "This is fly. " + CH, "这是 fly。" + CHZ, fly, "Yes! Keep the y before this suffix. Flying!", "对！加这个后缀时，y 不变。flying！", ["fq6no", "Then two i's stand together! Keep the y before this suffix. Try again!", "这样两个 i 就站在一起了！加这个后缀时，y 不变。再试一次！"]),
        RULE15("f4", "A consonant before the y? Change y to i.", "y 的前面是辅音字母？把 y 变成 i。", "y", "Change y to i.", "把 y 变成 i", [["cry", "es", 3], ["carry", "ed", 0]])
      ]
    },
    { // 6 hopping and hoping, then all four ways
      start: function () {},
      steps: [
        ["g0", "This rabbit is hopping. Look at the word. There are two p's!", "这只兔子正在跳，hopping。看这个词，有两个 p！", function () { hopStage15(true, "hop"); H9("g0", 700); }],
        ["gq1", "Take one p away, and watch the rabbit!", "拿走一个 p，看看兔子会怎样！", function () { hopStage15(true, "hop", "out"); }, { act9: "car", items: ["ip"], ans: 0, at: [[BX15[0] - PP15[0], BX15[1] - 6 - PP15[1]]], r: 105, hint: "Drag the p to the basket, or tap it <small>把 p 拖到篮子里，也可以直接点</small>", good: function () { hopStage15(false, "hope"); SFX.boing(); sparkle(250, 210, true); return 900; }, onOk: function () { H9("gq1ok", 1000); }, ok: ["gq1ok", "Wow! Now the rabbit is hoping! It sits and hopes for a carrot.", "哇！现在兔子在盼望，hoping！它坐着，盼着一根胡萝卜。"], nos: [] }],
        ["gq2", "Now put the p back, and watch!", "现在把 p 放回去，看看会怎样！", function () { hopStage15(false, "hope", "in"); }, { act9: "car", items: ["ip"], ans: 0, at: [[PP15[0] - BX15[0], PP15[1] - BX15[1] + 10]], r: 130, hint: "Drag the p to the word, or tap it <small>把 p 拖回单词，也可以直接点</small>", good: function () { hopStage15(true, "hop"); SFX.boing(); return 800; }, onOk: function () { H9("gq2ok", 900); }, ok: ["gq2ok", "It is hopping again! One letter changes everything.", "它又跳起来了！只差一个字母，意思就完全不同。"], nos: [] }],
        ["g1", "Hop: double the last consonant. Hopping. Hope: drop the silent e. Hoping.", "hop：双写最后一个辅音字母，hopping。hope：去掉不发音的 e，hoping。", function () { LM.sc = null; show(svg(shop15({ g: 238 }) + '<g id="act">' + pair15() + '</g><g id="ui"></g><g id="fx"></g>')); MK = { tw: ["pp0L2b", "pp0L3b"] }; atW("g1", "hope", function () { vis("pr1", true); SFX.pop(); }); H9("g1", 1200); }],
        PK15("gq3", "Look at this rabbit. Which word is right?", "看看这只兔子。哪个单词是对的？", "hope", false, ["hopping", "hoping"], 1, "Yes! The rabbit is hoping for a carrot.", "对！兔子在盼着一根胡萝卜。", [["gq3no0", "Two p's: that rabbit hops! But this rabbit sits. Try again!", "有两个 p，兔子就在跳！可是这只兔子坐着。再试一次！"], null]),
        WAYS("gq4", "This is swim. " + CH, "这是 swim。" + CHZ, { w: "swim", s: "ing", v: 3 }, "Yes! Double the last consonant. Swimming!", "对！双写最后一个辅音字母。swimming！", [XL13.xnc, XL13.xne, null, XL13.xny]),
        WAYS("gq5", "This is carry. " + CH, "这是 carry。" + CHZ, { w: "carry", s: "es", v: 2 }, "Yes! Change y to i. Ben carries the box!", "对！把 y 变成 i。Ben 搬着箱子，carries！", [XL13.xnc, XL13.xne, XL13.xnt, null]),
        WAYS("gq6", "This is wave. " + CH, "这是 wave。" + CHZ, { w: "wave", s: "ed", v: 0 }, "Yes! Drop the silent e. Waved!", "对！去掉不发音的 e。waved！", [XL13.xnc, null, XL13.xnt, XL13.xny]),
        WAYS("gq7", "This is paint. " + CH, "这是 paint。" + CHZ, { w: "paint", s: "ed", v: 3 }, "Yes! No change. Just add the suffix. Painted!", "对！不用变，直接加后缀。painted！", [null, XL13.xne, XL13.xnt, XL13.xny]),
        ["g2", "Wow! All the words are ready for the show! You are a super helper!", "哇！单词们都准备好上台了！你真是超级小帮手！", function () { shopFull(pet15("e0", "swimm", 176, 190, 0.7, { v: 3, tail: "ing", m: { 3: "twin", 4: "twin" } }) + pet15("e1", "carri", 446, 190, 0.7, { v: 2, tail: "es", m: { 4: "i" }, st: 2 }) + pet15("e2", "wav", 130, 310, 0.7, { v: 0, tail: "ed", st: 1 }) + pet15("e3", "paint", 370, 310, 0.7, { v: 3, tail: "ed" }) + prof(560, 318, 0.55), {}); MK = {}; ["e0", "e1", "e2", "e3"].forEach(function (i) { $(i + "b").classList.add("hopr"); }); SFX.cheer(); confetti7(); H9("g2", 1300); }]
      ]
    },
    { // 7 the map and the curtain
      start: function () {},
      steps: [
        ["z1", "Here is <b>Bolt's suffix map</b>!", "这是 Bolt 的后缀地图！", function () { MK = {}; document.body.classList.add("posterMode"); show('<div class="poster map9 tmap tmap15" id="poster"></div>'); mapT(); }],
        ["z2", "A suffix goes at the end of a base word. Jumping.", "后缀加在原词的末尾。jumping。", litT("sx")],
        ["z3", "Many base words do not change. Just add the suffix. Helped.", "很多原词不用变，直接加后缀。helped。", litT("ad")],
        ["z4", "The word ends in a silent e: drop the silent e. Smile, smiled.", "单词以不发音的 e 结尾：去掉 e。smile，smiled。", litT("qe")],
        ["z5", "One short vowel, then one consonant: double the last consonant. Sit, sitting.", "一个短元音，后面只有一个辅音字母：双写最后一个辅音字母。sit，sitting。", litT("tw")],
        ["z6", "A consonant before the y: change y to i. Cry, cries.", "y 的前面是辅音字母：把 y 变成 i。cry，cries。", litT("yi")],
        ["z7", "A vowel before the y, or the suffix in crying: keep the y. Played, crying.", "y 的前面是元音字母，或者加的是 crying 里的后缀：y 不变。played，crying。", litT("ys")],
        ["z8", "Shh! The show starts soon! The secret guest is here! But wait! It does not hop. It just sits.", "嘘！时装秀快开始了！神秘客人来了！可是等一等！它不跳，只是坐着。", function () { document.body.classList.remove("posterMode"); MK = {}; show(svg(stage15({ shut: 1 }) + '<g id="act"></g>' + prof(500, 318, 0.85) + '<g id="ui"></g><g id="fx"></g>')); atW("z8", "guest", function () { act('<g class="pop"><g transform="translate(296 250) scale(1.5)">' + snail15(1, true) + "</g></g>"); SFX.whoosh(); }); H9("z8", 1000); }],
        ["z9", "Hmm, who is it? Come on! Let's play and find out!", "嗯，它是谁呢？来吧！我们去玩游戏，找出答案！", function () { show(svg(stage15({ shut: 1 }) + '<g transform="translate(296 250) scale(1.5)">' + snail15(1, true) + "</g>" + prof(500, 318, 0.85) + '<g id="fx"></g>')); SFX.chime(); saveAt(0); }]
      ]
    }
  ];
  // a word without a suffix, only the animal and its picture
  function SHOW15b(d) { LM.sc = null; show(svg(base15({ w: d.w }, false) + '<g id="act">' + body15(d.w, end15(d.w), "", d, false) + '</g><g id="ui"></g><g id="fx"></g>')); board(false); }
  function litT(k) { return function () { $("pr_" + k).classList.add("lit"); SFX.pop(); }; }
  function mapT() {
    function g(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + h + "</g>"; }
    function row(k, col, bg, name, zh, svgIn, mean, clue, ex) { return '<div class="prow" id="pr_' + k + '" style="border-color:' + col + ";background:" + bg + '"><div class="pn" style="color:' + col + '">' + name + '<small style="color:#4A5878">' + zh + '</small></div><svg class="ptr" viewBox="-52 -36 104 68">' + svgIn + '</svg><div class="pt"><span><b style="color:' + col + '">' + mean + "</b>" + (clue ? " · " + clue : "") + '</span><span class="tk">' + ex + "</span></div></div>"; }
    function b(c, t) { return '<b data-c="' + c + '">' + t + "</b>"; }
    $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-52 -186 112 190">' + prof(0, 0, 1) + "</svg>Bolt's SUFFIX MAP</div>" +
      row("sx", "#1D4F8F", "#DCEEFF", "Suffix", "后缀", g(-46, 0, 0.72, tail15("ing", null, 0)), "at the end of a base word", "", "jump" + b("tail", "ing")) +
      row("ad", "#C2540A", "#FFF1E0", "Just add", "直接加后缀", g(0, 0, 0.95, ww15("add")), "no change", "", "help → help" + b("tail", "ed")) +
      row("qe", "#6B4BC4", "#EFE8FF", "Drop the silent e", "去掉不发音的 e", g(0, 0, 0.86, ww15("e")), "ends in a silent e", "", "smil" + b("e", "e") + " → smiled") +
      row("tw", "#A86400", "#FFF3CC", "Double the last consonant", "双写最后一个辅音字母", g(0, 0, 0.86, ww15("two")), "one short vowel + one consonant", "", "sit → si" + b("tw", "tt") + "ing") +
      row("yi", "#1F8A5B", "#DFF5E7", "Change y to i", "把 y 变成 i", g(0, 0, 0.95, ww15("i")), "consonant + y", "", "cr" + b("y", "y") + " → cr" + b("i", "i") + "es") +
      row("ys", "#C23A6B", "#FFE0EA", "Keep the y", "y 不变", g(0, 0, 0.95, ww15("keep")), "vowel + y, or before -ing", "", "pla" + b("y", "y") + "ed, cr" + b("y", "y") + "ing"); SFX.ding();
  }
