  /* ===================== Who Is the Winner? proper nouns: the name of one person begins with a capital letter (Grade 1, L.1.1.b, L.1.2.a) ===================== */
  var XL13 = {}, SPK9 = {};
  "dq2 dq2ok dq2no0 dq2no1 a0 a1 a2 a3 aq0 aq0ok c0 c1 cq1 cq1ok cq1no0 cq2 cq2ok cq2no0 c5 g0 gq1 gq1ok gq1no0 gq1no1 gq1no2 gq2 gq2ok gq2no0 gq2no1 gq2no2 gq2no3 g3 g4 z1 z2 z3 z4".split(" ").forEach(function (k) { SPK9[k] = "t"; });
  "b0 b1 bq1 bq1ok bq1no0 b3 b4 bq2 bq2ok bq2no0 b5 e0 eq1 eq1ok eq1no0 eq2 eq2ok eq2no0 e3 e4".split(" ").forEach(function (k) { SPK9[k] = "m"; });
  "d0 dq1 dq1ok d2 dr drg z9".split(" ").forEach(function (k) { SPK9[k] = "k"; });
  "f0 fq1 fq1ok fq1no0 fq1no2 fq2 fq2ok fq2no0 fq2no2 f3".split(" ").forEach(function (k) { SPK9[k] = "q"; });
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }

  var GS40 = null;
  var S = [
    { // 0 live from the stadium
      start: function () {},
      steps: [
        ["a0", "Welcome to Sports Day! Ready, set, go!", "欢迎来到运动会！各就各位，预备，跑！", function () { liv40({ grp: '<g id="rn">' + rac40(0, 2) + "</g>" }); at33("a0", "Ready", SFX.gun40, 1, 0); at33("a0", "go", function () { SFX.chr40(); tw33(1700, function (u) { setG("rn", rac40(u * 0.75)); }); }, 1, 0); H9("a0", 5200); }],
        ["a1", "Whoosh! What was that?", "嗖！刚才那是什么？", function () { liv40({ grp: '<g id="rn">' + rac40(0.75) + '</g><g id="zp"></g>' }); SFX.whs40(); tw33(950, function (u) { setG("zp", gAt(-150 + 900 * u, 250, 1.1, zip40())); }, function () { setG("zp", ""); setG("rn", rac40(0.75, 1)); }); H9("a1", 3200); }],
        ["a2", "Somebody was first! But nobody saw who it was!", "有人跑了第一名！可是谁也没看清是谁！", function () { liv40({ grp: rac40(0.75, 1) }); H9("a2", 700); }],
        ["a3", "Look at the cup! The winner is ... Oh! There is no name!", "看金杯！冠军是……咦，上面没有名字！", function () { clo40(""); SFX.drum(); at33("a3", "Oh", function () { SFX.boing(); $("cup").classList.add("bp39"); }, 1, 0); H9("a3", 900); }],
        PIC29("aq0", 4, 0, function (i) { return gAt(78 + i * 148, 176, 1, ges40(i)); }, function () { GS40 = null; sc33({ w: std40() }); }, "Who is the winner? What do you think?", "冠军是谁？你猜猜！", "Good guess! Let's find out!", "猜得好！我们来找答案！", null, { free: true, hint: "Tap a picture <small>点你猜的图</small>", good: function (i) { GS40 = i; $("p" + i).firstChild.innerHTML = gAt(78 + i * 148, 176, 1, ges40(i, 1)); SFX.pop(); sparkle(78 + i * 148, 130, true); return 500; }, onOk: function () { H9("aq0ok", 500); } })
      ]
    },
    { // 1 the loudspeaker
      start: function () {},
      steps: [
        ["b0", "I will call the winner! Girl!", "我来喊冠军！Girl！", function () { lou40(); at33("b0", "Girl", function () { come40(GR40, 1700, function () { setG("ui", bub40("Me!", 290, 146, -4) + bub40("Me!", 394, 124, 0) + bub40("Me!", 498, 146, 4)); SFX.pop(); }); }, 1, 100); H9("b0", 11000); }],
        ["b1", "Oh no! Three girls! " + C40("Girl") + " can be any girl.", "糟糕，来了三个女孩！girl 可以是任何一个女孩。", function () { lou40({ kds: row40(GR40, function (w) { return kid40(w, { arm: "wave" }); }) }); at33("b1", "Girl", function () { setG("ui", gAt(394, 120, 1, '<g class="pop28">' + wrd40("girl", { k: "com", fs: 46 }) + "</g>")); SFX.ding(); }, 1, -100); H9("b1", 900); }],
        PIC29("bq1", 2, 1, function (i) { return gAt(504, 58 + i * 86, 1, wsp40(["girl", "Mia"][i])); }, function () { lou40({ ui: scr40("Mia") }); }, "Now call only this girl! Tap a word!", "现在只叫这一个女孩！点一个词！", "Only one girl comes! " + P40("Mia") + " is the name of this girl.", "只来了一个！Mia 是这个女孩的名字。", [["bq1no0", "Oh no, three girls again! Which word calls only one?", "哎呀，又来了三个！哪个词只叫来一个人？"], null], { hint: "Tap a word <small>点一个词</small>", bad: function () { come40(GR40, 1100, null, { x0: 290, y: 318, s: 0.92 }); return 1300; }, back: function () { setG("kds", ""); }, good: function () { return 200; }, onOk: function () { setG("its", ""); setG("ui", ""); come40(["Mia"], 1300, function () { setG("ui", gAt(394, 130, 1, '<g class="pop28">' + wrd40("Mia", { k: "pro", fs: 50, big: 1 }) + "</g>")); SFX.chime(); sparkle(394, 130, true); }, { x0: 394 }); H9("bq1ok", 5000); } }),
        ["b3", P40("Mia") + " is a proper noun. A proper noun is the name of one special person.", "Mia 是专有名词（proper noun）。专有名词就是一个特定的人的名字。", function () { sc33({ w: std40(), cast: mos37(96, 318, 1.5), grp: big40(["Mia"], "Mia", "pro") }); at33("b3", "proper", function () { add22('<g class="pop28">' + gAt(386, 252, 1, R30(-132, -30, 264, 58, 14, K40.pro[0], K40.pro[1], 5) + tt9("proper noun", 0, 13, 38, "#fff", 800)) + "</g>"); SFX.ding(); }, 1, -100); H9("b3", 900); }],
        ["b4", C40("Girl") + " is a common noun. It can be any girl.", "girl 是普通名词（common noun），可以指任何一个女孩。", function () { sc33({ w: std40(), cast: mos37(96, 318, 1.5), grp: big40(GR40, "girl", "com") }); at33("b4", "common", function () { add22('<g class="pop28">' + gAt(386, 252, 1, R30(-146, -30, 292, 58, 14, K40.com[0], K40.com[1], 5) + tt9("common noun", 0, 13, 38, "#fff", 800)) + "</g>"); SFX.ding(); }, 1, -100); H9("b4", 900); }],
        PIC29("bq2", 2, 1, function (i) { return gAt(504, 58 + i * 86, 1, wsp40(["boy", "Ben"][i])); }, function () { lou40({ ui: scr40("Ben") }); }, "Now call only this boy! Which word is a proper noun?", "现在只叫这一个男孩！哪个词是专有名词？", P40("Ben") + "! The name of one special person!", "Ben！这是一个特定的人的名字！", [["bq2no0", "Three boys! Boy can be any boy. Which word is the name of this boy?", "来了三个男孩！boy 可以是任何一个男孩。哪个词是这个男孩的名字？"], null], { hint: "Tap a word <small>点一个词</small>", bad: function () { come40(BY40, 1100, null, { x0: 290, y: 318, s: 0.92 }); return 1300; }, back: function () { setG("kds", ""); }, good: function () { return 200; }, onOk: function () { setG("its", ""); setG("ui", ""); come40(["Ben"], 1300, function () { setG("ui", gAt(394, 130, 1, '<g class="pop28">' + wrd40("Ben", { k: "pro", fs: 50, big: 1 }) + "</g>")); SFX.chime(); sparkle(394, 130, true); }, { x0: 394 }); H9("bq2ok", 5000); } }),
        ["b5", "Now we write the names on the shirts! But how do we write a name?", "现在把名字印到球衣上！可是，名字要怎么写呢？", function () { sc33({ w: std40(), cast: mos37(96, 318, 1.5), grp: gAt(270, 150, 1.5, shr40("?", { fs: 50 })) + gAt(470, 150, 1.5, shr40("?", { fs: 50, k: "#1D3F8A", t: "#2F6FD6" })) }); SFX.pop(); H9("b5", 900); }]
      ]
    },
    { // 2 the shirt machine
      start: function () {},
      steps: [
        ["c0", "This is my shirt machine! Now it makes a shirt for Mia.", "这是我的球衣机！现在给 Mia 做一件。", function () { fac40("m"); setG("cst", bol37(56, 326, 0.84)); lt33(function () { setG("mch", mch40("m", { go: 1 })); SFX.prt40(); }, 2300); lt33(function () { setG("mch", mch40("m")); }, 4000); H9("c0", 2600); }],
        ["c1", "Oh no! This shirt is too small! It fits Mo!", "糟糕！这件太小了，Mo 穿正好！", function () { fac40("m"); tny40("m"); H9("c1", 2600); }],
        LET40("cq1", "m", function () { fac40(""); }, "Something is wrong with the letter! Which letter does Mia need?", "字母出错了！Mia 需要哪个字母？", "A capital M! A proper noun begins with a capital letter.", "大写的 M！专有名词的第一个字母要大写。", ["cq1no0", "A small letter makes a small shirt! Try the capital letter!", "小写字母做出来的球衣也很小！试试大写字母！"], { bad: function () { tny40("m"); return 2300; }, back: function () { setG("out", ""); setG("mch", mch40("")); }, good: function () { return 100; }, onOk: function () { setG("its", ""); fit40("Mia"); H9("cq1ok", 3400); } }),
        LET40("cq2", "b", function () { fac40(""); }, "And this shirt is for Ben! Which letter does Ben need?", "这件是给 Ben 的！Ben 需要哪个字母？", "A capital B! " + P40("Ben") + " is a proper noun, too.", "大写的 B！Ben 也是专有名词。", ["cq2no0", "Oh no, a small shirt! A name begins with a capital letter.", "哎呀，又是小球衣！名字的第一个字母要大写。"], { bad: function () { tny40("b"); return 2300; }, back: function () { setG("out", ""); setG("mch", mch40("")); }, good: function () { return 100; }, onOk: function () { setG("its", ""); fit40("Ben"); H9("cq2ok", 3400); } }),
        ["c5", "Now Mia and Ben have their shirts! Hey! Who turned off the light?", "Mia 和 Ben 都有球衣了！咦，谁把灯关了？", function () { sc33({ w: shp40(), grp: '<g id="two">' + wer40("Mia", 220) + wer40("Ben", 400) + "</g>" }); at33("c5", "Hey", function () { setG("grp", R30(0, 0, 600, 330, 0, "#10152E") + [[205, 0], [385, 0], [505, 40]].map(function (q) { return '<circle cx="' + q[0] + '" cy="190" r="8" fill="#FFF3B0"/><circle cx="' + (q[0] + 28) + '" cy="190" r="8" fill="#FFF3B0"/>'; }).join("")); SFX.buzz(); }, 1, -100); H9("c5", 1500); }]
      ]
    },
    { // 3 the shadow on the wall
      start: function () {},
      steps: [
        ["d0", "Shh! Look at this shadow! It has big horns!", "嘘！看这个影子！它长着两只大角！", function () { sc33({ w: drk40({ x: 350 }), grp: '<g id="shw">' + gAt(350, 286, 2, hrn40(1)) + "</g>", cast: kim33(96, 318, 1.3, "", "o") }); SFX.nat29(); H9("d0", 900); }],
        PIC29("dq1", 2, 1, function (i) { return gAt(504, 110 + i * 92, 1, wcd39(["cow", "boy"][i], { fs: 40, w: 150 })); }, function () { sc33({ w: drk40({ x: 320 }), grp: '<g id="shw">' + gAt(320, 286, 1.86, hrn40(1)) + "</g>", cast: kim33(96, 318, 1.3, "", "o") }); }, "Is it a cow, or a boy? What do you think?", "是奶牛（cow），还是男孩（boy）？你猜猜！", "Light on! It is a boy with two shoes! It is " + P40("Ben") + "!", "开灯！原来是一个男孩举着两只鞋！他是 Ben！", null, { free: true, hint: "Tap a word <small>点一个词</small>", good: function () { SFX.pop(); return 300; }, onOk: function () { setG("its", ""); sc33({ w: hal40(1), grp: gAt(330, 312, 1.8, hrn40(0)), cast: kim33(96, 318, 1.3, "up") }); SFX.ding(); at33("dq1ok", "Ben", function () { add22('<g class="pop28">' + gAt(510, 120, 1, wrd40("Ben", { k: "pro", fs: 46, big: 1 })) + "</g>"); SFX.chime(); }, 1, -100); H9("dq1ok", 1400); } }),
        ["d2", "Boy can be any boy. But " + P40("Ben") + " is only this boy!", "boy 可以是任何一个男孩，Ben 只是他一个人！", function () { sc33({ w: hal40(1), grp: '<g id="thr">' + BY40.map(function (w, i) { return gAt(250 + i * 130, 306, 1.4, kid40(w)); }).join("") + "</g>", cast: kim33(96, 318, 1.3), ui: gAt(380, 66, 1, wrd40("boy", { k: "com", fs: 46 })) }); at33("d2", "Ben", function () { setG("grp", gAt(380, 306, 1.7, kid40("Ben", { arm: "up" }))); setG("ui", gAt(380, 66, 1, '<g class="pop28">' + wrd40("Ben", { k: "pro", fs: 46, big: 1 }) + "</g>")); SFX.pop(); }, 1, -100); H9("d2", 1200); }],
        PIC29("dq2", 3, 2, function (i) { return dkid40(i, 0); }, function () { sc33({ w: hal40(0) }); SFX.nat29(); }, "The light is off again! Read the names. Where is Kim?", "灯又灭了！读一读名牌，Kim 在哪儿？", P40("Kim") + "! Kim begins with a capital K.", "找到 Kim 了！Kim 的第一个字母是大写的 K。", [["dq2no0", "This is Mia. Mia begins with a capital M. Look for a capital K!", "这是 Mia，第一个字母是大写的 M。找找大写的 K！"], ["dq2no1", "This is Max. Max begins with a capital M. Look for a capital K!", "这是 Max，第一个字母是大写的 M。找找大写的 K！"], null], { hint: "Tap a name <small>点一个名牌</small>", bad: function (i) { $("p" + i).firstChild.innerHTML = dkid40(i, 1); SFX.pop(); return 500; }, back: function (i) { $("p" + i).firstChild.innerHTML = dkid40(i, 0); }, good: function (i) { $("p" + i).firstChild.innerHTML = dkid40(i, 1); SFX.chime(); sparkle(470, 130, true); return 400; }, onOk: function () { H9("dq2ok", 900); } }),
        REST28("dr", "Time for a short break! Drink some water!", "休息一下吧！喝点儿水！", "Great! We go on!", "太棒了！我们继续吧！")
      ]
    },
    { // 4 the comic page
      start: function () {},
      steps: [
        ["e0", "Look! A page from a comic! But a letter is gone!", "看！一页漫画！可是有一个字母不见了！", function () { cm140(1); SFX.pop(); H9("e0", 700); }],
        LET40("eq1", "b", function () { cm140(1); }, "The name is at the end of the sentence. Which letter does it need?", "这次名字在句子最后。它需要哪个字母？", "I see " + P40("Ben") + "! A name begins with a capital letter, here, too.", "句子最后的名字，第一个字母也要大写。", ["eq1no0", "Ben is still a proper noun! So the first letter is a capital letter.", "Ben 还是专有名词，所以第一个字母要大写。"], { X: [[258, 208], [364, 208]], bad: function (i) { SFX.boing(); return shkc23("p" + i); }, good: function () { return 200; }, onOk: function () { cm140(0); SFX.chime(); sparkle(300, 78, true); H9("eq1ok", 900); } }),
        LET40("eq2", "k", function () { cm240(1, { stop: 1 }); }, "Now the name is in the middle! Which letter does it need?", "现在名字在句子中间！它需要哪个字母？", "Today " + P40("Kim") + " runs. A capital K, here, too!", "句子中间的名字也一样，K 要大写！", ["eq2no0", "Kim is a proper noun! The first letter is a capital letter.", "Kim 是专有名词，第一个字母要大写。"], { X: [[380, 200], [486, 200]], bad: function (i) { SFX.boing(); return shkc23("p" + i); }, good: function () { return 200; }, onOk: function () { cm240(0); SFX.chime(); sparkle(300, 60, true); H9("eq2ok", 1800); } }),
        ["e3", "First, in the middle, or last: a name always begins with a capital letter!", "名字在句首、句中还是句尾，第一个字母都要大写！", function () { cm340(0); ["First", "middle", "last"].forEach(function (w, i) { at33("e3", w, function () { cm340(i + 1); SFX.pop(); }, 1, -100); }); H9("e3", 1500); }],
        ["e4", "Hey! What is behind the page? A box! And it shakes!", "咦，书页后面是什么？一个盒子！它还在抖！", function () { sc33({ w: pan40("", "#FFC9D6"), cast: mos37(110, 306, 1.4), grp: '<g id="bxq"></g>' }); at33("e4", "box", function () { setG("bxq", gAt(390, 306, 1.7, bxq40(0, 1))); SFX.prt40(); }, 1, -100); H9("e4", 1500); }]
      ]
    },
    { // 5 the quiz show
      start: function () {},
      steps: [
        ["f0", "Welcome to the Name Quiz! Hoo! What is in this box?", "欢迎参加名字抢答赛！这个盒子里是什么？", function () { qz40({ n: 0 }); SFX.fan29(); at33("f0", "What", function () { SFX.prt40(); }, 1, 0); H9("f0", 900); }],
        QUZ40("fq1", ["teacher", "Sam", "boy"], 1, "pro", 0, "Tap the proper noun, and the box will open!", "点专有名词，盒子就会打开！", P40("Sam") + "! The name of one special person.", "Sam！这是一个特定的人的名字。", [["fq1no0", "Teacher can be any teacher. Which word is the name of one person?", "teacher 可以是任何一位老师。哪个词是一个人的名字？"], null, ["fq1no2", "Boy can be any boy. Which word is the name of one person?", "boy 可以是任何一个男孩。哪个词是一个人的名字？"]]),
        QUZ40("fq2", ["Kim", "Max", "farmer"], 2, "com", 1, "Now a new question! Tap the common noun!", "换一个问题！点普通名词！", C40("Farmer") + " can be any farmer. It is a common noun.", "farmer 可以是任何一个农民，是普通名词。", [["fq2no0", "Kim is the name of one special person. Which word can be any person?", "Kim 是一个特定的人的名字。哪个词可以指任何一个人？"], ["fq2no1", "Max is the name of one special person. Which word can be any person?", "Max 是一个特定的人的名字。哪个词可以指任何一个人？"], null]),
        ["f3", "It is a film of the race! Can we see the winner?", "是比赛的录像！能看到冠军吗？", function () { qz40({ n: 2, sh: 0 }); add22('<g class="pop28">' + gAt(300, 180, 2.1, ree40()) + "</g>"); SFX.mgc39(); sparkle(300, 180, true); H9("f3", 900); }]
      ]
    },
    { // 6 the film in slow motion
      start: function () {},
      steps: [
        ["g0", "Let's watch the film, very slowly!", "我们来看录像，慢慢地看！", function () { flm40(); tw33(4200, function (u) { setG("flm", rac40(0.7 * u)); }); H9("g0", 5000); }],
        FND39("gq1", ["The", "girl", "sees", "Ben."], 3, function () { sc33({ w: see40() }); }, "The girl sees Ben. Tap the proper noun!", "点一点专有名词！", P40("Ben") + " is the proper noun!", "Ben 是专有名词！", [["gq1no0", "This word does not name a person. Which word is the name of one person?", "这个词不是人的名称。哪个词是一个人的名字？"], ["gq1no1", "Girl can be any girl. Which word is the name of one person?", "girl 可以是任何一个女孩。哪个词是一个人的名字？"], ["gq1no2", "Sees is an action. Which word is the name of one person?", "sees 是动作。哪个词是一个人的名字？"], null], { g: "person" }),
        FND39("gq2", ["Mia", "runs", "with", "a", "boy."], 4, function () { sc33({ w: rwb40() }); }, "Mia runs with a boy. Tap the common noun!", "点一点普通名词！", C40("Boy") + " is the common noun!", "boy 是普通名词！", [["gq2no0", "Mia is the name of one special person. Which word can be any person?", "Mia 是一个特定的人的名字。哪个词可以指任何一个人？"], ["gq2no1", "Runs is an action. Which word names a person?", "runs 是动作。哪个词是人的名称？"], ["gq2no2", "This word does not name a person. Which word names a person?", "这个词不是人的名称。哪个词是人的名称？"], ["gq2no2", "This word does not name a person. Which word names a person?", "这个词不是人的名称。哪个词是人的名称？"], null], { g: "place" }),
        ["g3", "Now look at the winner! No feet! No footprints!", "再看看冠军！没有脚，也没有脚印！", function () { flm40(); tw33(5200, function (u) { setG("flm", prt40(3) + rac40(0.5, 1) + gAt(60 + 360 * u, 196, 0.9, zip40())); }); H9("g3", 1500); }],
        ["g4", "Look! Something falls down! What is it? Oh no! The film stops!", "看！有东西掉下来了！是什么？糟糕，录像停了！", function () { flm40(prt40(3) + rac40(0.5, 1) + gAt(420, 196, 0.9, zip40())); at33("g4", "Something", function () { tw33(1900, function (u) { setG("flm", prt40(3) + rac40(0.5, 1) + gAt(420, 196, 0.9, zip40()) + gAt(440 + 18 * Math.sin(u * 9), 226 + 62 * u, 0.9, '<circle r="21" fill="#fff"' + s19(K19, 4) + "/>" + tt9("?", 0, 11, 32, "#7A3FD0", 800))); }); }, 1, 0); at33("g4", "Oh", function () { setG("grp", ""); setG("ui", R30(0, 0, 600, 330, 0, "#10131F") + Array.apply(null, Array(60)).map(function (_, i) { return '<rect x="' + (i * 97) % 580 + '" y="' + (i * 53) % 320 + '" width="' + (20 + i % 5 * 9) + '" height="5" fill="' + (i % 2 ? "#8FA0C0" : "#fff") + '"/>'; }).join("") + tt9("?", 300, 210, 150, "#FFD84D", 800)); SFX.buzz(); }, 1, -50); H9("g4", 1500); }]
      ]
    },
    { // 7 the poster, and the cup
      start: function () {},
      steps: [
        ["z1", "A common noun can be any person: " + C40("girl") + ", " + C40("boy") + ".", "普通名词可以指任何一个人：girl、boy。", function () { sheet33(); lit33(1, "z1", { e1a: ["girl"], e1b: ["boy"] })(); }],
        ["z2", "A proper noun is the name of one special person: " + P40("Mia") + ", " + P40("Ben") + ".", "专有名词是一个特定的人的名字：Mia、Ben。", lit33(2, "z2", { e2a: ["Mia"], e2b: ["Ben"] })],
        ["z3", "A name begins with a capital letter: " + P40("Kim") + ", " + P40("Max") + ".", "名字的第一个字母要大写：Kim、Max。", lit33(3, "z3", { e3a: ["Kim"], e3b: ["Max"] })],
        ["z4", "In a sentence, it is the same: I see " + P40("Ben") + ".", "在句子里也一样。", lit33(4, "z4", { e4a: ["see"] })],
        ["z9", "Look, the cup! But it still has no name! Who is the winner? Play the games and find out!", "看，金杯亮了！可是上面还是没有名字！冠军到底是谁？玩游戏，找答案吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: std40({ night: 1 }), grp: '<g id="cup">' + gAt(370, 322, 1.66, cup40("", { g: 1 })) + "</g>", cast: kim33(120, 322, 1.4, "up") }); SFX.mgc39(); sparkle(370, 100, true); at33("z9", "But", function () { setG("cst", kim33(120, 322, 1.4, "", "o")); SFX.boing(); }, 1, 0); saveAt(0); H9("z9", 900); }]
      ]
    }
  ];
  function lg33(key, m) { Object.keys(m).forEach(function (id) { var a = wAt(key, m[id][0]); glow20(id, a, a + 1500); }); }
  function lit33(n, key, m) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.pop(); lg33(key, m); H9(key, 900); }; }
