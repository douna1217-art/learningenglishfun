  /* ===================== The Town with No Signs: common nouns name people, places, animals and things (Grade 1, L.1.1.b) ===================== */
  var XL13 = {}, SPK9 = {};
  "a0 a1 a2 aq0 aq0ok c0 c1 c2 cq1 cq1ok cq1no0 cq1no2 cq2 cq2ok cq2no g0 gq2 gq2ok gq2no0 gq2no2 gq3 gq3ok gq3no0 gq3no1 gq3no2 z9 c3".split(" ").forEach(function (k) { SPK9[k] = "k"; });
  "d3 b0 b1 bq1 bq1ok b2 b3 d0 d1 d2 dq1 dq1ok dq1no0 dq1no2 dr drg z0 z1 z2 z3 z4".split(" ").forEach(function (k) { SPK9[k] = "t"; });
  "e3 e0 e1 e2 eq1 eq1ok eq1no0 eq1no1".split(" ").forEach(function (k) { SPK9[k] = "q"; });
  "f3 f0 f1 f2 fq1 fq1ok fq2 fq2ok fq2no0 fq2no2".split(" ").forEach(function (k) { SPK9[k] = "m"; });
  // the grown-up voice (t) teaches everything; the characters only say these few fun lines (the owner's rule)
  Object.keys(SPK9).forEach(function (k) { if ("f0 e0".split(" ").indexOf(k) < 0) SPK9[k] = "t"; });
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }

  var S = [
    { // 0 the morning news
      start: function () {},
      steps: [
        ["a0", "Good morning! This is Town News!", "早上好！这里是小镇新闻！", function () { news39(twn39() + row39(["school", "farm", "shop"])); SFX.nws39(); H9("a0", 900); }],
        ["a1", "Look at our town! All the signs are gone!", "看看我们的小镇！所有的牌子都不见了！", function () { sc33({ w: twn39() + row39(["school", "farm", "shop"]) }); at33("a1", "all", function () { [0, 1, 2].forEach(function (i) { later(function () { setG("pl" + i, plc39(["school", "farm", "shop"][i], { sign: "" })); SFX.poof(); sparkle(104 + i * 196, 150, true); }, i * 480); }); }, 1, -100); H9("a1", 5000); }],
        ["a2", "Oh no! Dad wants to wash his clothes. But this is a bread shop!", "糟糕！爸爸想洗衣服，可是他走进了面包店！", function () { sc33({ w: twn39() + gAt(420, 250, 1.24, plc39("shop", { sign: "" })), act: '<g id="wsh">' + wash39(60) + "</g>" }); tw33(3000, function (u) { setG("wsh", wash39(60 + 210 * u)); }); at33("a2", "But", function () { setG("grp", ""); add22('<g class="pop28">' + gAt(470, 318, 1.05, ppl39("baker", { face: "o", arm: "up" })) + "</g>"); SFX.boing(); }, 1, 0); H9("a2", 2600); }],
        PIC29("aq0", 3, 0, function (i) { return gAt(112 + i * 188, 196, 1.06, sus39(i)); }, function () { GS39 = null; sc33({ w: off39() }); }, "Who took the signs? What do you think?", "谁拿走了牌子？你觉得呢？", "Good idea! Let's find out, detective!", "好主意！小侦探，我们一起去查！", null, { free: true, hint: "Tap a picture <small>点你猜的图</small>", good: function (i) { GS39 = i; $("p" + i).firstChild.innerHTML = gAt(112 + i * 188, 196, 1.06, sus39(i, 1)); SFX.pop(); sparkle(112 + i * 188, 150, true); return 500; }, onOk: function () { H9("aq0ok", 500); } })
      ]
    },
    { // 1 the park: action signs are still there
      start: function () {},
      steps: [
        ["b0", "Look! These two signs are still in the park!", "看！公园里还有两块牌子！", function () { prk39(); SFX.tweet(); H9("b0", 600); }],
        PIC29("bq1", 2, 0, function (i) { return post39(["jump", "run"][i], [130, 470][i], 262); }, function () { prk39(); setG("act", ""); at33("bq1", "Jump", function () { $("p0").firstChild.classList.add("bp39"); }, 1, -50); at33("bq1", "run", function () { $("p1").firstChild.classList.add("bp39"); }, 1, -50); }, A39("Jump") + ", or " + A39("run") + "? Tap a sign!", "jump 还是 run？点一块牌子！", "Jump and run are actions. We do them!", "jump 和 run 是动作，是我们做的事！", null, { free: true, hint: "Tap a sign <small>点一块牌子</small>", good: function (i) { setG("kd", i ? rnn39() : jum39(300)); setG("cst", bol37(552, 326, 0.6)); (i ? SFX.whoosh : SFX.boing)(); return 1800; }, onOk: function () { setG("kd", jum39(210) + rnn39()); H9("bq1ok", 1600); } }),
        ["b2", "The action signs are here. But all the names are gone!", "动作的牌子还在。可是，名称的牌子全没了！", function () { prk39(); at33("b2", "names", function () { ["farm", "duck", "ball"].forEach(function (w, i) { add22('<g class="flw39" style="animation-delay:' + i * 0.25 + 's">' + gAt(150 + i * 150, 60, 1, sgn39(w, { fs: 34, hang: false })) + "</g>"); }); SFX.whoosh(); }, 1, -200); H9("b2", 2600); }],
        ["b3", "A noun is a word that names a person, a place, an animal, or a thing.", "名词（noun）就是人、地方、动物和东西的名称。", function () { sc33({ w: lwn39(), cast: bol37(300, 328, 0.5), grp: noun39(0) }); ["person", "place", "animal", "thing"].forEach(function (w, i) { at33("b3", w, function () { setG("grp", noun39(i + 1)); SFX.pop(); }, 1, -100); }); H9("b3", 1800); }]
      ]
    },
    { // 2 the dressing room: people
      start: function () {},
      steps: [
        ["c0", "First, people! Who is behind the curtain?", "先看人！幕布后面是谁？", function () { sc33({ w: room39(), grp: dres39("teacher", 0), cast: kim33(70, 322, 1.2, "up") }); SFX.drm31 ? SFX.drm31() : SFX.drum(); H9("c0", 700); }],
        ["c1", "A teacher! " + N39("teacher") + " names a person. It is a noun.", "是老师（teacher）！teacher 是人的名称，所以是名词。", function () { sc33({ w: room39(), grp: dres39("teacher", 0), cast: kim33(70, 322, 1.2) }); open39("teacher", 700); at33("c1", "teacher", function () { setG("ui", bad39("teacher", 330, 34, 1)); SFX.ding(); }, 2, -100); H9("c1", 900); }],
        ["c2", "A farmer! " + N39("farmer") + " names a person, too.", "是农民（farmer）！farmer 也是人的名称。", function () { sc33({ w: room39(), grp: dres39("farmer", 0), cast: kim33(70, 322, 1.2) }); open39("farmer", 700); at33("c2", "farmer", function () { setG("ui", bad39("farmer", 330, 34, 1)); SFX.ding(); }, 2, -100); H9("c2", 900); }],
        PIC29("cq1", 3, 1, function (i) { return boo39(238 + i * 134, 112, gAt(0, 274, 1.02, ppl39(["teacher", "doctor", "farmer"][i], { bare: 1 })), 0.9, ["#4C8CE8", "#36A35A", "#F08A24"][i]); }, function () { sc33({ w: room39() }); }, "Who is the doctor? Tap the doctor!", "谁是医生（doctor）？点一点！", "Yes! " + N39("doctor") + " names a person.", "对！doctor 是人的名称。", [["cq1no0", "This is the teacher. Look for the white coat!", "这是老师。找找谁穿着白大褂！"], null, ["cq1no2", "This is the farmer. Look for the white coat!", "这是农民。找找谁穿着白大褂！"]], { hint: "Tap a person <small>点一个人</small>", bad: function (i) { SFX.boing(); return shkc23("p" + i); }, good: function () { return 300; }, onOk: function () { setG("its", ""); sc33({ w: room39(), grp: dres39("doctor", 1, { p: { arm: "up" } }), ui: bad39("doctor", 330, 34, 1) }); SFX.chime(); H9("cq1ok", 900); } }),
        WRD39("cq2", ["baker", "sing"], 0, bkr39, "Look at the picture. Which word names a person: baker, or sing?", "看图。哪个词是人的名称？baker 还是 sing？", N39("baker") + "! It names a person.", "baker（面包师）！它是人的名称。", ["cq2no", A39("sing") + " is an action. Which word names a person?", "sing（唱歌）是动作。哪个词是人的名称？"], {}),
        ["c3", N39("Teacher", "person") + ", " + N39("farmer", "person") + ", " + N39("doctor", "person") + ", " + N39("baker", "person") + "! All these nouns name a person. But where do they go?", "teacher、farmer、doctor、baker，这些名词都是人的名称。他们要去哪里呢？", function () { all39("c3", "person", room39()); H9("c3", 1500); }]
      ]
    },
    { // 3 the bus: places
      start: function () {},
      steps: [
        ["d0", "All aboard! Now we look for places!", "请上车！现在去找地方！", function () { sc33({ w: twn39(), grp: "" }); SFX.bel39(); SFX.eng39(26); tw33(3400, function (u) { setG("grp", gAt(-160 + 460 * es33(u), 322, 1, '<g class="bmp39">' + bus39(1) + "</g>")); }); H9("d0", 1500); }],
        ["d1", "This is a school. " + N39("school") + " names a place.", "这是学校。school 是地方的名称。", function () { stop39(0, ["", "", ""]); SFX.bel39(); at33("d1", "school", function () { setG("lin", lin39(0, ["school", "", ""])); SFX.ding(); sparkle(424, 140, true); }, 1, -100); H9("d1", 900); }],
        ["d2", "Next stop: the park! " + N39("park") + " names a place, too.", "下一站：公园！park 也是地方的名称。", function () { ride39(0, 1, ["school", "", ""], 1700); at33("d2", "park", function () { setG("lin", lin39(620, ["school", "park", ""])); SFX.ding(); sparkle(424, 120, true); }, 2, -100); H9("d2", 1200); }],
        PIC29("dq1", 3, 1, function (i) { return gAt(104 + i * 196, 252, 0.94, '<rect x="-98" y="-170" width="196" height="176" fill="#fff" fill-opacity="0"/>' + plc39(["shop", "farm", "zoo"][i], { sign: "" })); }, function () { sc33({ w: twn39(), cast: bol37(204, 328, 0.6) }); SFX.bel39(); }, "We want to go to the farm. Where is the farm?", "我们要去农场（farm）。农场在哪儿？", "Here we are! " + N39("farm") + " names a place.", "到啦！farm 是地方的名称。", [["dq1no0", "This is a shop. Look for the big red barn!", "这是商店。找找红色的大谷仓！"], null, ["dq1no2", "This is a zoo. Look for the big red barn!", "这是动物园。找找红色的大谷仓！"]], { hint: "Tap a place <small>点一个地方</small>", bad: function (i) { SFX.boing(); return shkc23("p" + i); }, good: function () { return 300; }, onOk: function () { setG("its", ""); sc33({ w: twn39(), grp: gAt(390, 252, 1.24, plc39("farm", { sign: "farm" })) + gAt(130, 324, 0.8, bus39()) }); SFX.bel39(); sparkle(390, 120, true); H9("dq1ok", 900); } }),
        ["d3", N39("School", "place") + ", " + N39("park", "place") + ", " + N39("farm", "place") + "! All these nouns name a place. Shh! Who lives on the farm?", "school、park、farm，这些名词都是地方的名称。嘘！农场里住着谁？", function () { all39("d3", "place", twn39()); H9("d3", 1500); }],
        REST28("dr", "Time for a short break! Drink some water!", "休息一下吧！喝点儿水！", "Great! We go on!", "太棒了！我们继续吧！")
      ]
    },
    { // 4 the farm at night: animals
      start: function () {},
      steps: [
        ["e0", "Shh! It is night. Who is awake?", "嘘！天黑了。谁还醒着？", function () { ngt39(); lit39("cow", 0); SFX.nat29(); H9("e0", 900); }],
        ["e1", "Moo! A cow! " + N39("cow") + " names an animal.", "哞！是奶牛（cow）！cow 是动物的名称。", function () { ngt39(); lit39("cow", 0); SFX.moo39(); at33("e1", "cow", function () { lit39("cow", 1); SFX.pop(); }, 1, -200); at33("e1", "cow", function () { setG("ui", bad39("cow", 290, 40, 1)); SFX.ding(); }, 2, -100); H9("e1", 900); }],
        ["e2", "Quack! A duck! " + N39("duck") + " names an animal, too.", "嘎！是鸭子（duck）！duck 也是动物的名称。", function () { ngt39(); lit39("duck", 0); SFX.quack(); at33("e2", "duck", function () { lit39("duck", 1); SFX.pop(); }, 1, -200); at33("e2", "duck", function () { setG("ui", bad39("duck", 290, 40, 1)); SFX.ding(); }, 2, -100); H9("e2", 900); }],
        PIC29("eq1", 3, 2, function (i) { return '<rect x="' + (128 + i * 146) + '" y="180" width="140" height="146" fill="#fff" fill-opacity="0"/>' + drk39(["cow", "duck", "frog"][i], 0, 200 + i * 146, 320, 1.02); }, function () { ngt39(); lt33(SFX.rib39, 1500); lt33(SFX.rib39, 3200); }, "Listen! Ribbit! Tap the frog!", "听！呱呱！点一点青蛙（frog）！", N39("frog") + " names an animal, too!", "frog 也是动物的名称！", [["eq1no0", "This is the cow. Look for the small frog!", "这是奶牛。找找小小的青蛙！"], ["eq1no1", "This is the duck. Look for the small frog!", "这是鸭子。找找小小的青蛙！"], null], { hint: "Tap a shadow <small>点一个黑影</small>", bad: function (i) { var e = $("p" + i); (i ? SFX.quack : SFX.moo39)(); if (e) e.firstChild.innerHTML = drk39(["cow", "duck"][i], 1, 200 + i * 146, 320, 1.02); return 700; }, back: function (i) { var e = $("p" + i); if (e) e.firstChild.innerHTML = '<rect x="' + (128 + i * 146) + '" y="180" width="140" height="146" fill="#fff" fill-opacity="0"/>' + drk39(["cow", "duck"][i], 0, 200 + i * 146, 320, 1.02); }, good: function () { return 200; }, onOk: function () { setG("its", ""); ngt39(); lit39("frog", 1); setG("ui", bad39("frog", 290, 40, 1)); SFX.rib39(); H9("eq1ok", 1000); } }),
        ["e3", N39("Cow", "animal") + ", " + N39("duck", "animal") + ", " + N39("frog", "animal") + "! All these nouns name an animal. And what is that music?", "cow、duck、frog，这些名词都是动物的名称。呜！那是什么音乐？", function () { all39("e3", "animal", lwn39({ night: 1 })); at33("e3", "And", function () { mus46("piano", 1700); }, 1, 0); H9("e3", 11000); }]
      ]
    },
    { // 5 the magic show: things
      start: function () {},
      steps: [
        ["f0", "Welcome to my magic show! What is in my hat?", "欢迎来看我的魔术！帽子里有什么？", function () { show39(); SFX.fan29(); H9("f0", 700); }],
        ["f1", "A ball! " + N39("ball") + " names a thing.", "是球（ball）！ball 是东西的名称。", function () { show39(); rise39("ball"); at33("f1", "ball", function () { setG("ui", bad39("ball", 500, 120, 1)); SFX.ding(); }, 2, -100); H9("f1", 900); }],
        ["f2", "A cup! " + N39("cup") + " names a thing, too.", "是杯子（cup）！cup 也是东西的名称。", function () { show39(); rise39("cup"); at33("f2", "cup", function () { setG("ui", bad39("cup", 500, 120, 1)); SFX.ding(); }, 2, -100); H9("f2", 900); }],
        PIC29("fq1", 3, 0, function (i) { return gAt(270 + i * 122, 306, 0.86, '<rect x="-66" y="-110" width="132" height="116" fill="#fff" fill-opacity="0"/>' + top39()); }, function () { show39({ hat: 0 }); }, "Now you do the magic! Tap a hat!", "现在你来变魔术！点一顶帽子！", "Wow! A book! " + N39("book") + " names a thing.", "哇！是书（book）！book 是东西的名称。", null, { free: true, hint: "Tap a hat <small>点一顶帽子</small>", good: function (i) { var x = 270 + i * 122; $("itm39").id = "itx39"; add22('<g id="itm39"></g>'); rise39("book", Math.min(x, 484), 200, 1.5); KE39.fq1[2] = [410, 262, 352][i]; return 700; }, onOk: function () { at33("fq1ok", "book", function () { setG("ui", bad39("book", KE39.fq1[2], 110, 1)); }, 2, -100); H9("fq1ok", 900); } }),
        PIC29("fq2", 3, 1, function (i) { return gAt(262 + i * 126, 292, 1, '<rect x="-60" y="-150" width="120" height="156" fill="#fff" fill-opacity="0"/><ellipse cy="0" rx="54" ry="12" fill="#FFD84D"' + s19("#8A5A08", 4) + "/>" + gAt(0, 0, [1.12, 1.5, 1.02][i], pic39(["duck", "apple", "farmer"][i]))); }, function () { show39({ hat: 0 }); }, "Look! Tap the thing!", "看！哪一个是东西？点一点！", "Yes! " + N39("apple") + " names a thing.", "对！apple 是东西的名称。", [["fq2no0", "The duck is an animal. Tap the thing!", "鸭子是动物。点一点东西！"], null, ["fq2no2", "The farmer is a person. Tap the thing!", "农民是人。点一点东西！"]], { hint: "Person, animal, or thing? <small>哪一个是东西？</small>", bad: function (i) { SFX.boing(); return shkc23("p" + i); }, good: function () { return 300; }, onOk: function () { setG("ui", bad39("apple", 388, 110, 1)); SFX.mgc39(); sparkle(388, 220, true); H9("fq2ok", 900); } }),
        ["f3", N39("Ball", "thing") + ", " + N39("cup", "thing") + ", " + N39("book", "thing") + ", " + N39("apple", "thing") + "! All these nouns name a thing. Can you find them in a sentence?", "ball、cup、book、apple，这些名词都是东西的名称。你能在句子里找到名词吗？", function () { all39("f3", "thing", mag39()); H9("f3", 1500); }]
      ]
    },
    { // 6 the detective's office
      start: function () {},
      steps: [
        ["g0", "Good work, detective! Look at all our nouns!", "干得好，小侦探！看看我们找到的名词！", function () { sc33({ w: off39() + '<g id="wl">' + wal39(0) + "</g>", cast: kim33(68, 322, 1.3) }); [1, 2, 3, 4].forEach(function (n) { lt33(function () { setG("wl", wal39(n)); SFX.pop(); }, 500 + n * 650); }); H9("g0", 2600); }],
        FND39("gq2", ["The", "dog", "runs."], 1, function () { sc33({ w: lwn39(), act: dgr39() }); }, "The dog runs. Tap the noun!", "点一点名词！", N39("dog") + " is the noun!", "dog 是名词！", [["gq2no0", "This word is not a name. Look at the picture! Which word names the animal?", "这个词不是名称。看看图：哪个词是动物的名称？"], null, ["gq2no2", "Runs is an action. Which word names the animal?", "runs 是动作。哪个词是动物的名称？"]], { g: "animal" }),
        FND39("gq3", ["The", "farmer", "has", "a", "hat."], 4, function () { sc33({ w: lwn39(), act: gAt(300, 326, 1.36, person17("Dad", {}).replace(/^/, "") ) + "" }); setG("act", gAt(300, 326, 1.36, ppl39("farmer", {}))); }, "The farmer has a hat. Tap the word that names a thing!", "哪个词是东西的名称？点一点！", N39("hat") + " names a thing!", "hat 是东西的名称！", [["gq3no0", "This word is not a name. Which word names a thing?", "这个词不是名称。哪个词是东西的名称？"], ["gq3no1", "Farmer is a noun, too! But it names a person. Look for the thing!", "farmer 也是名词，不过它是人的名称。找找东西！"], ["gq3no2", "Has is not a name. Which word names a thing?", "has 不是名称。哪个词是东西的名称？"], ["gq3no0", "This word is not a name. Which word names a thing?", "这个词不是名称。哪个词是东西的名称？"], null], { g: "thing" })
      ]
    },
    { // 7 the poster, and a shadow
      start: function () {},
      steps: [
        ["z1", "A noun can name a person: " + N39("teacher") + ", " + N39("farmer") + ".", "名词可以是人的名称：teacher、farmer。", function () { sheet33(); lit33(1, "z1", { e1a: ["teacher"], e1b: ["farmer"] })(); }],
        ["z2", "It can name a place: " + N39("school") + ", " + N39("park") + ".", "可以是地方的名称：school、park。", lit33(2, "z2", { e2a: ["school"], e2b: ["park"] })],
        ["z3", "It can name an animal: " + N39("cow") + ", " + N39("duck") + ".", "可以是动物的名称：cow、duck。", lit33(3, "z3", { e3a: ["cow"], e3b: ["duck"] })],
        ["z4", "And it can name a thing: " + N39("ball") + ", " + N39("cup") + ".", "也可以是东西的名称：ball、cup。", lit33(4, "z4", { e4a: ["ball"], e4b: ["cup"] })],
        ["z9", "Wait! A shadow at the window! Who took the signs? Play the games and find out!", "等等！窗外有一个黑影！到底是谁拿走了牌子？玩游戏，找答案吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: off39({ win: 1 }), cast: kim33(96, 322, 1.4) }); SFX.noir29(); setG("shd", '<svg x="240" y="30" width="322" height="192" viewBox="240 30 322 192"><g class="fly39">' + gAt(0, 0, 1.1, pie39({ arm: "up", sil: 1 })) + "</g></svg>"); at33("z9", "shadow", function () { setG("cst", kim33(96, 322, 1.4, "up", "o")); SFX.whoosh(); }, 1, 0); saveAt(0); H9("z9", 900); }]
      ]
    }
  ];
  // [group, how many words stand there already, from where the new word flies, which time its word is read]
  var KE39 = { c0: ["person", 0], c1: ["person", 0, 330, 34, 2], c2: ["person", 1, 330, 34, 2], cq1: ["person", 2, 330, 34, 1], cq2: ["person", 3, 494, 150, 1], d1: ["place", 0, 424, 143, 1], d2: ["place", 1, 424, 120, 2], dq1: ["place", 2, 390, 120, 1], e1: ["animal", 0, 290, 40, 2], e2: ["animal", 1, 290, 40, 2], eq1: ["animal", 2, 290, 40, 1], f1: ["thing", 0, 500, 120, 2], f2: ["thing", 1, 500, 120, 2], fq1: ["thing", 2, 388, 110, 2], fq2: ["thing", 3, 388, 110, 1] };
  var sc39 = sc33; sc33 = function (o) { if (KP39) o.w += KP39; return sc39(o); };
  S.forEach(function (c) { c.steps.forEach(function (s) {
    var k = s[0], e = KE39[k], f = s[3]; if (typeof f !== "function") return;
    function fly(key) { if (e[4]) at33(key, LS39[e[0]][e[1]], function () { got39(e[0], e[1], e[2], e[3]); }, e[4], 1000); }
    s[3] = function () { KP39 = e ? (e[0] === "place" && e[1] ? '<rect x="40" y="6" width="150" height="80" fill="#BDE6FF"/>' : "") + col39(e[0], e[1]) : ""; f(); if (e && !s[4]) fly(k); };
    if (e && s[4] && s[4].onOk) { var g = s[4].onOk; s[4].onOk = function () { g.apply(null, arguments); fly(k + "ok"); }; }
  }); });
  function lg33(key, m) { Object.keys(m).forEach(function (id) { var a = wAt(key, m[id][0]); glow20(id, a, a + 1500); }); }
  function lit33(n, key, m) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.pop(); lg33(key, m); H9(key, 900); }; }
