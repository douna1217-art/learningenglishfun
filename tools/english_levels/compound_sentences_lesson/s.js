  /* ===================== The Float Parade: compound sentences with and, but ===================== */
  var XL13 = {
    j0: ["j0", "You said the bus. Your guess was good, but it was a long bike!", "你猜的是公共汽车。你猜得有道理，不过它是一辆长长的自行车！"],
    j1: ["j1", "You said the train. Your guess was good, but it was a long bike!", "你猜的是火车。你猜得有道理，不过它是一辆长长的自行车！"],
    j2: ["j2", "You said the dragon. Your guess was fun, but it was a long bike!", "你猜的是龙。你猜得真有意思，不过它是一辆长长的自行车！"],
    j3: ["j3", "You said the long bike, and you were right! Great detective work!", "你猜的是长长的自行车，你猜对了！真是个好侦探！"],
    j4: ["j4", "Look, it was a long bike!", "看，原来是一辆长长的自行车！"]
  }, SPK9 = { g1: "r", z5: "r" };
  "a0 aq1 aq1ok c3 cq3 cq3ok d3 dq3ok drg g0 gq1 g3".split(" ").forEach(function (k) { SPK9[k] = "m"; });
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.5); }
  // an example: the first rider is there; at the word `late` the second one comes (with but: after the road has turned)
  function EX22(key, en, zh, A, t, B, late, o) {
    o = o || {};
    return [key, en, zh, function () {
      var n = (B[1].toLowerCase().replace(/[^a-z ]/g, ""));
      st22({ grp: T22(A[0], "", "", {}) }); rs22(A[1], t, B[1]); $("st").style.visibility = $("sb1").style.visibility = "hidden"; lt22(key, A[1], t, n);
      atW(key, t, function () { $("st").style.visibility = ""; setG("t1L", link22(t, t)); SFX.click(); if (t === "but") turn22(o.p || "park"); else { setG("sgn", sign22("and")); ride22(); } }, 1, t === "but" ? -120 : 0);
      atW(key, late, function () { $("sb1").style.visibility = ""; setHalf22("t1B", "B", '<g class="hop22">' + B[0] + "</g>"); SFX[o.sfx || "boing"](); }, o.n || 1, t === "but" ? 120 : -60);
      if (o.more) o.more(key); H9(key, 1300);
    }];
  }
  function long8(on, h) { return ["Kim", "dog", "cat", "Ben", "bear", "Mia", "monkey", "frog"].map(function (w, i) { return on ? '<g class="hop22" style="animation-delay:' + i * 0.13 + 's">' + who22(w)("", "") + "</g>" : ""; }); }

  var S = [
    { // 0 something is under the cloth
      start: function () {},
      steps: [
        ["a0", "Good morning! Today is the big float parade!", "早上好！今天是花车大游行！", function () { st22({ w: stre22({ flags: 1 }), grp: hid22(1) + crumbs22() }); SFX.tune(); H9("a0", 300); }],
        ["a1", "Look! Something big is under the cloth. It moved!", "看！布下面有个大东西。它动了！", function () { st22({ w: stre22({ flags: 1 }), grp: hid22(1) + crumbs22() }); atW("a1", "something", function () { add22(arrowDn(300, 170)); }); atW("a1", "moved", function () { setG("ui", ""); wig22(1700); fx(say9(300, 150, "Squeak!")); }, 1, -350); H9("a1", 900); }],
        VOTE22("aq1", "What is it? A bus, a train, a dragon, or a long bike?", "它是什么？公共汽车、火车、龙，还是一辆长长的自行车？", "Good guess! Let's look for clues!", "猜得不错！我们来找线索吧！"),
        ["a2", "Every clue is a compound sentence. What is that? Let's find out!", "每条线索都是一个并列句。什么是并列句呢？我们来看看吧！", function () { st22({ w: stre22({ flags: 1 }), grp: hid22(1) + crumbs22() }); atW("a2", "compound", function () { add22(trm22("compound sentence", "并列句", 300, 78, "", 34)); }); H9("a2", 500); }]
      ]
    },
    { // 1 two complete sentences, one compound sentence
      start: function () {},
      steps: [
        ["b0", "Here come two floats! A compound sentence is two complete sentences in one.", "两辆花车来了！并列句就是把两个完整的句子连成一个句子。", function () {
          st22({ grp: T22("", "", "", {}) }); put21("t1A", -330, 0, 0); put21("t1B", 330, 0, 0); setG("t1L", "");
          atW("b0", "two", function () { put21("t1A", -122, 0, 900); put21("t1B", 122, 0, 900); ride22(); add22(trm22("float", "花车", 300, 40, "", 34)); SFX.whoosh(); }, 1, -200);
          atW("b0", "two", function () { setG("ui", ""); setG("sb", row22([["complete sentence", "one", "sa"]], { x: 146, fs: 26 }) + row22([["complete sentence", "two", "sb1"]], { x: 454, fs: 26 })); SFX.pop(); }, 2);
          atW("b0", "in", function () { put21("t1A", -92, 0, 350); put21("t1B", 92, 0, 350); later(function () { join22("and"); setG("t1L", link22("", "and")); setG("sb", row22([["one compound sentence", "", "sa"]], { fs: 34 })); add22('<g class="cldn16"><rect x="240" y="72" width="120" height="44" rx="13" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9("并列句", 300, 104, 28, K19, 800) + "</g>"); SFX.chime(); }, 380); }, 1, -100); H9("b0", 1100); }],
        ["b1", "<b>Kim draws.</b> It tells who, and what she does. It is a complete sentence.", "Kim draws. Kim 在画画。它说出了“谁”，也说出了“做什么”。它是一个完整的句子。", function () {
          st22({ ride: 1, grp: T22(W22("Kim", "draw"), "", "", { nolink: 1 }) }); setG("t1Bi", ""); sup22("t1A", "A"); put21("t1A", -360, 0, 0); later(function () { put21("t1A", 0, 0, 900); }, 60);
          setG("sb", row22([["Kim", "one", "sa"], ["draws.", "one", "st"]], { fs: 34 })); light20("b1", { sa: "kim", st: "draws" }); atW("b1", "who", function () { add22(lab22("sa", "sa", "who", "谁", -1)); cls("sa", "glo20"); later(function () { cls("sa", "glo20", false); }, 900); }); atW("b1", "what", function () { add22(lab22("st", "st", "what she does", "做什么", 1)); cls("st", "glo20"); later(function () { cls("st", "glo20", false); }, 1100); }); H9("b1", 900); }],
        ["b2", "<b>Mia reads.</b> It is a complete sentence, too.", "Mia reads. Mia 在看书。它也是一个完整的句子。", function () {
          st22({ ride: 1, grp: T22("", W22("Mia", "read"), "", { nolink: 1 }) }); setG("t1Ai", ""); sup22("t1B", "B"); put21("t1B", 360, 0, 0); later(function () { put21("t1B", 0, 0, 900); }, 60);
          setG("sb", row22([["Mia", "two", "sa"], ["reads.", "two", "st"]], { fs: 34 })); light20("b2", { sa: "mia", st: "reads" }); atW("b2", "complete", function () { add22(lab22("sa", "sa", "who", "谁", -1) + lab22("st", "st", "what she does", "做什么", 1)); }); H9("b2", 900); }],
        ["b3", "Now join them with <b>and</b>. <b>Kim draws, and Mia reads.</b> One compound sentence!", "现在用 and 把它们连起来。Kim draws, and Mia reads. Kim 在画画，Mia 在看书。成了一个并列句！", function () {
          st22({ ride: 1, grp: T22(W22("Kim", "draw"), W22("Mia", "read"), "", { nolink: 1 }) }); ["A", "B"].forEach(function (s) { sup22("t1" + s, s); put21("t1" + s, s === "A" ? -150 : 150, 0, 0); });
          setG("sb", row22([["Kim draws.", "one", "sa"]], { x: 150 }) + row22([["Mia reads.", "two", "sb1"]], { x: 450 }));
          atW("b3", "and", function () { put21("t1A", -92, 0, 380); put21("t1B", 92, 0, 380); later(function () { join22("and"); rs22("Kim draws,", "and", "Mia reads."); }, 390); }, 1, -300);
          light20("b3", { sa: "kim draws", sb1: "mia reads" }); atW("b3", "and", function () { cls("st", "glo20"); later(function () { cls("st", "glo20", false); }, 450); }, 2); atW("b3", "compound", function () { sparkle(300, 250, true); SFX.chime(); }); H9("b3", 1100); }],
        ["b4", "<b>Kim draws</b> is sentence one. <b>Mia reads</b> is sentence two. We put a comma before <b>and</b>.", "Kim draws 是第一个句子，Mia reads 是第二个句子。and 前面要写逗号。", function () {
          st22({ ride: 1, grp: T22(W22("Kim", "draw"), W22("Mia", "read"), "and", { k: "and" }) }); rs22("Kim draws,", "and", "Mia reads."); lt22("b4", "kim draws", "and", "mia reads");
          atW("b4", "sentence", function () { add22(lab22("sa", "sa", "sentence one", "第一个句子")); }); atW("b4", "sentence", function () { add22(lab22("sb1", "sb1", "sentence two", "第二个句子")); }, 2);
          atW("b4", "comma", function () { var p = R22.P.sa; $("fx").insertAdjacentHTML("beforeend", '<g class="cldn16"><circle cx="' + (p.x + p.w / 2 - 15) + '" cy="' + (R22.y + 10) + '" r="13" fill="none"' + s19("#E5533D", 5) + "/></g>"); SFX.pop(); }); H9("b4", 900); }],
        ["b5", "<b>The dog dances, and the cat sings.</b> Each sentence tells who, and what they do.", "The dog dances, and the cat sings. 狗在跳舞，小猫在唱歌。每个句子都说出了“谁”和“做什么”。", function () {
          st22({ ride: 1, sgn: sign22("and"), grp: T22(W22("dog", "dance"), W22("cat", "sing"), "and", { k: "and" }) }); setG("sb", row22([["The dog", "one", "sa"], ["dances,", "one", "sv1"], ["and", "and", "st"], ["the cat", "two", "sb1"], ["sings.", "two", "sv2"]])); light20("b5", { sa: "the dog", sv1: "dances", sb1: "the cat", sv2: "sings" });
          atW("b5", "and", function () { cls("st", "glo20"); later(function () { cls("st", "glo20", false); }, 420); });
          atW("b5", "who", function () { setG("sgn", ""); add22(lab22("sa", "sa", "who", "谁", -1) + lab22("sb1", "sb1", "who", "谁")); ["sa", "sb1"].forEach(function (i) { cls(i, "glo20"); later(function () { cls(i, "glo20", false); }, 900); }); });
          atW("b5", "what", function () { add22(lab22("sv1", "sv1", "does", "做什么") + lab22("sv2", "sv2", "does", "做什么")); ["sv1", "sv2"].forEach(function (i) { cls(i, "glo20"); later(function () { cls(i, "glo20", false); }, 1200); }); }); H9("b5", 1100); }],
        PART22("bqa", "<b>Ben plays the drum, and the monkey dances.</b> Tap sentence one!", "Ben plays the drum, and the monkey dances. Ben 在打鼓，猴子在跳舞。点第一个句子！", 0, "Yes! <b>Ben plays the drum.</b>", "对！Ben plays the drum. Ben 在打鼓。", [null, ["bqano1", "<b>And</b> joins the two sentences. Which one comes first?", "and 把两个句子连起来。哪个句子在前面？"], ["bqano2", "<b>The monkey dances</b> is sentence two. Which one comes first?", "The monkey dances 是第二个句子。哪个句子在前面？"]]),
        PART22("bqb", "Now tap sentence two!", "现在点第二个句子！", 2, "Yes! <b>The monkey dances.</b>", "对！The monkey dances. 猴子在跳舞。", [["bqbno0", "<b>Ben plays the drum</b> is sentence one. Which one comes second?", "Ben plays the drum 是第一个句子。哪个句子在后面？"], ["bqbno1", "<b>And</b> joins the two sentences. Which one comes second?", "and 把两个句子连起来。哪个句子在后面？"], null]),
        HALF22("bq1", "<b>Mia sings, and</b> ... Which half is a complete sentence? Bring it to the front float!", "Mia sings, and … Mia 在唱歌，…… 哪一半是完整的句子？把它接到前面的花车上！", [W22("Mia", "sing"), "Mia sings,"], "and", [[gAt(0, -14, 1.3, book20()), "the red book.", 1], [W22("frog", "dance"), "the frog dances."]], 1, ["mia sings", "the frog dances"], "<b>Mia sings, and the frog dances.</b> The floats roll on!", "Mia sings, and the frog dances. Mia 在唱歌，青蛙在跳舞。花车开起来了！", ["bq1no0", "Crash! <b>The red book.</b> What does it do? We don't know! It is not a complete sentence.", "哐当！The red book，红色的书。它做什么呢？不知道！它不是完整的句子。"], { C: [284, 485] })
      ]
    },
    { // 2 and: one more thing
      start: function () {},
      steps: [
        ["c0", "<b>And</b> adds one more thing. The road goes straight on.", "and 表示再加一件事。路一直往前。", function () { st22({ ride: 1, grp: T22("", "", "and", { k: "and" }) }); add22(trm22("and = one more thing", "再加一件事", 300, 22, "and", 36)); atW("c0", "straight", function () { setG("sgn", sign22("and")); SFX.pop(); }); H9("c0", 700); }],
        EX22("c1", "<b>The lion sings, and the duck dances.</b> First one thing, then one more!", "The lion sings, and the duck dances. 狮子在唱歌，鸭子在跳舞。先说一件事，再加一件事！", [W22("lion", "sing"), "The lion sings,"], "and", [W22("duck", "dance"), "the duck dances."], "duck", { sfx: "quack", more: function (k) { atW(k, "first", function () { add22(num22("sa", 1)); }); atW(k, "then", function () { add22(num22("sb1", 2)); }); } }),
        EX22("c2", "<b>The monkey eats soup, and the bear eats pie.</b>", "The monkey eats soup, and the bear eats pie. 猴子在喝汤，熊在吃馅饼。", [W22("monkey", "soup"), "The monkey eats soup,"], "and", [W22("bear", "pie"), "the bear eats pie."], "bear", {}),
        ["cq1", "<b>The cat sings.</b> Ring the bell for one more friend!", "The cat sings. 小猫在唱歌。摇摇铃，再请来一位朋友！", function () { st22({ grp: T22(W22("cat", "sing"), "", "", {}), act: '<circle cx="470" cy="122" r="50" fill="#fff"' + s19(K19, 5) + '/><g transform="translate(470 126) scale(1.05)">' + bell22("rb") + "</g>" }); setG("sb", row22([["The cat sings.", "one", "sa"]], { x: 200 })); light20("cq1", { sa: "the cat sings" }); },
          { act9: "pull", sel: "rb", hint: "Tap the bell <small>点一下铃铛</small>", doit: function () { cls("rb", "on"); ring22(); later(function () { setG("act", ""); setG("t1L", link22("and", "and")); setG("sgn", sign22("and")); setHalf22("t1B", "B", '<g class="hop22">' + W22("frog", "jump") + "</g>"); rs22("The cat sings,", "and", "the frog jumps."); ride22(); SFX.boing(); }, 800); return 1300; }, onOk: function () { lt22("cq1ok", "the cat sings", "and", "the frog jumps"); H9("cq1ok", 1000); }, ok: ["cq1ok", "<b>The cat sings, and the frog jumps.</b> You added one more thing!", "The cat sings, and the frog jumps. 小猫在唱歌，青蛙在跳。你又加了一件事！"] }],
        ORDER22("cq2", "Now build a compound sentence! Put the parts in order!", "现在来造一个并列句！把这几部分按正确的顺序排好！", "<b>Mia draws, and Ben reads.</b> Great work!", "Mia draws, and Ben reads. Mia 在画画，Ben 在看书。做得真棒！",
          [["cq2no0", "Oops! <b>And</b> joins two sentences. It goes in the middle.", "哎呀！and 把两个句子连起来，要放在中间。"], ["cq2no1", "Oops! <b>And</b> is at the end. It has nothing to join!", "哎呀！and 跑到最后去了，没有东西可以连了！"], ["cq2no2", "The first word starts with a capital letter. Look for it!", "句子的第一个字母是大写字母。找一找！"]]),
        CLUE22("c3", "Clue one! <b>It is long, and it has wheels.</b>", "第一条线索！It is long, and it has wheels. 它很长，还有轮子。", "It is long,", "and", "it has wheels.", ["it is long", "it has wheels"], function () { atW("c3", "long", function () { add22('<path d="M90 164 H510 M112 146 L88 164 L112 182 M488 146 L512 164 L488 182" fill="none"' + s19(D22.one[1], 13) + '/><path d="M90 164 H510 M112 146 L88 164 L112 182 M488 146 L512 164 L488 182" fill="none"' + s19(D22.one[0], 7) + "/>"); }); atW("c3", "wheels", function () { SFX.squeak(); setG("grp", hid22(1, 1) + crumbs22()); }, 1, -200); }),
        CROSS22("cq3", "Which one has no wheels? Cross it off!", "哪一个没有轮子？把它划掉！", ["It is long,", "and", "it has wheels."], [2], "Yes! The dragon has no wheels.", "对！龙没有轮子。", [["cq3no0", "Beep, beep! The bus has wheels. It stays.", "嘀嘀！公共汽车有轮子，留下来。"], ["cq3no1", "The train has a lot of wheels. It stays.", "火车有很多轮子，留下来。"], null, ["cq3no3", "The long bike has wheels. It stays.", "长长的自行车有轮子，留下来。"]])
      ]
    },
    { // 3 but: something different
      start: function () {},
      steps: [
        ["d0", "<b>But</b> tells something different. The road turns. Surprise!", "but 说的是不一样的事，或者想不到的事。路拐弯了，真想不到！", function () { st22({ ride: 1, grp: T22("", "", "but", { k: "but" }) }); add22(trm22("but = something different", "不一样、想不到", 300, 22, "but", 36)); atW("d0", "turns", function () { turn22("park", function () { setG("sgn", sign22("but")); SFX.pop(); }); }, 1, -300); H9("d0", 900); }],
        EX22("d1", "<b>The cat is small, but the bear is big.</b> Small and big are different.", "The cat is small, but the bear is big. 小猫很小，熊却很大。小和大不一样。", [big22("cat", 0.62), "The cat is small,"], "but", [big22("bear", 1.22), "the bear is big."], "bear", { p: "garden", sfx: "stomp", more: function (k) { atW(k, "small", function () { cls("sa", "glo20"); later(function () { cls("sa", "glo20", false); }, 500); }, 2); atW(k, "big", function () { cls("sb1", "glo20"); later(function () { cls("sb1", "glo20", false); }, 600); }, 2); } }),
        EX22("d2", "<b>The lion sings loudly, but the duck sleeps!</b> What a surprise!", "The lion sings loudly, but the duck sleeps! 狮子大声唱歌，鸭子却在睡觉！真想不到！", [loud22(), "The lion sings loudly,"], "but", [W22("duck", "sleep"), "the duck sleeps!"], "duck", { p: "beach", sfx: "snore", more: function () { SFX.tune(); } }),
        ["dq1", "<b>The bear wants a pie, but</b> ... Turn the steering wheel!", "The bear wants a pie, but … 熊想要一个馅饼，可是…… 转动方向盘！", function () { st22({ grp: T22(want22(), "", "but", { k: "but" }), act: steer22("hb", 484, 138, 0.95) }); rs22("The bear wants a pie,", "but", ""); lt22("dq1", "the bear wants a pie", "but"); },
          { act9: "pull", sel: "hb", hint: "Tap the wheel <small>点一下方向盘</small>", doit: function () { cls("hbt", "on"); SFX.squeak(); later(function () { setG("act", ""); turn22("garden", function () { setHalf22("t1A", "A", who22("bear")("up", "o")); setHalf22("t1B", "B", '<g class="hop22">' + W22("monkey", "pie") + "</g>"); rs22("The bear wants a pie,", "but", "the monkey has it!"); SFX.boing(); }); }, 550); return 1900; }, onOk: function () { lt22("dq1ok", "the bear wants a pie", "but", "the monkey has it"); H9("dq1ok", 1200); }, ok: ["dq1ok", "<b>The bear wants a pie, but the monkey has it!</b> Surprise!", "The bear wants a pie, but the monkey has it! 熊想要一个馅饼，可是馅饼在猴子那里！真想不到！"] }],
        HALF22("dq2", "<b>Kim is hot, but</b> ... Which half fits?", "Kim is hot, but … Kim 很热，但是…… 哪一半合适？", [hot22("Kim"), "Kim is hot,"], "but", [[cold22("Ben"), "Ben is cold."], [hot22("Mia"), "Mia is hot, too."]], 0, ["kim is hot", "ben is cold"], "<b>Kim is hot, but Ben is cold.</b> Hot and cold are different!", "Kim is hot, but Ben is cold. Kim 很热，Ben 却很冷。热和冷不一样！", ["dq2no1", "Honk! <b>Mia is hot, too.</b> That is the same! <b>But</b> tells something different.", "叭叭！Mia is hot, too. Mia 也很热。这是一样的！but 要说不一样的事。"], { p: "beach", X: [300, 484], C: [290, 484] }),
        ["d4", "Here is a new word: <b>engine</b>. An engine makes a bus or a train go.", "学一个新词：engine，发动机。发动机让公共汽车和火车开动。", function () { st22({ grp: "" }); atW("d4", "engine", function () { setG("act", '<g class="pop"><g transform="translate(296 190) scale(1.75)"><g class="shv22">' + motor22() + "</g></g></g>"); add22(trm22("engine", "发动机", 300, 10, "", 34)); SFX.whir(); }, 1, -100); atW("d4", "bus", function () { $("act").insertAdjacentHTML("beforeend", '<g class="pop">' + gAt(160, 312, 1, bus22()) + "</g>"); SFX.honk(); }); atW("d4", "train", function () { $("act").insertAdjacentHTML("beforeend", '<g class="pop">' + gAt(420, 312, 1, trai22()) + "</g>"); SFX.honk(); }); H9("d4", 900); }],
        CLUE22("d3", "Clue two! <b>It has wheels, but it has no engine.</b>", "第二条线索！It has wheels, but it has no engine. 它有轮子，但是没有发动机。", "It has wheels,", "but", "it has no engine.", ["it has wheels", "it has no engine"], function () { atW("d3", "engine", function () { add22('<g class="cldn16"><circle cx="300" cy="118" r="48" fill="#fff"' + s19(K19, 5) + '/><g transform="translate(296 128) scale(.92)">' + motor22() + '</g><path d="M266 152 L334 84"' + s19("#fff", 14) + '/><path d="M266 152 L334 84"' + s19("#D6321E", 9) + "/></g>"); SFX.buzz(); }, 1, -200); }, { up: 1 }),
        CROSS22("dq3", "Which ones have an engine? Cross off two!", "哪两个有发动机？划掉两个！", ["It has wheels,", "but", "it has no engine."], [0, 1], "Yes! Only the long bike is left. One more clue, and we will know!", "对！只剩下长长的自行车了。再来一条线索，我们就知道了！", [null, null, null, ["dq3no3", "We pedal a bike with our feet. It has no engine.", "自行车是用脚蹬的，没有发动机。"]], function () { cls("p3", "wig9"); }),
        REST22("dr", "Stand up, rider! Pedal, pedal, pedal! Ring the bell! Now turn left!", "站起来，小骑手！蹬，蹬，蹬！摇摇铃！现在向左转！", "Great riding!", "骑得真棒！")
      ]
    },
    { // 4 and or but?
      start: function () {},
      steps: [
        JOIN22("eq1", "<b>The frog jumps</b> ... <b>the bear jumps, too.</b> And, or but?", "The frog jumps … the bear jumps, too. 青蛙在跳……熊也在跳。用 and 还是 but？", [W22("frog", "jump"), "The frog jumps,"], [W22("bear", "jump"), "the bear jumps, too."], 0, ["the frog jumps", "the bear jumps too"], "<b>The frog jumps, and the bear jumps, too.</b> One more jumper!", "The frog jumps, and the bear jumps, too. 青蛙在跳，熊也在跳。又多了一个跳的！", ["eq1no1", "Honk! <b>But</b> tells something different. Look, both of them jump!", "叭叭！but 说的是不一样的事。看，它们都在跳！"]),
        JOIN22("eq2", "<b>The duck can swim</b> ... <b>the cat can't.</b> And, or but?", "The duck can swim … the cat can't. 鸭子会游泳……小猫不会。用 and 还是 but？", [swim22(1), "The duck can swim,"], [swim22(0), "the cat can't."], 1, ["the duck can swim", "the cat can't"], "<b>The duck can swim, but the cat can't.</b> They are different!", "The duck can swim, but the cat can't. 鸭子会游泳，小猫却不会。它们不一样！", ["eq2no0", "Honk! <b>And</b> adds one more thing. Can the cat swim, too? No! It is different.", "叭叭！and 是再加一件事。小猫也会游泳吗？不会！它们不一样。"], "beach")
      ]
    },
    { // 5 careful: and between two names
      start: function () {},
      steps: [
        ["f1", "Be careful! <b>Kim and Mia read.</b> Who? <b>Kim and Mia.</b> It is only one sentence!", "小心！Kim and Mia read. Kim 和 Mia 在看书。谁在看书？Kim 和 Mia。它只是一个句子！", function () { st22({ ride: 1, grp: solo22("s1", W22("Kim", "read"), W22("Mia", "read")) }); setG("sb", row22([["Kim and Mia", "one", "sa"], ["read.", "one", "st"]], { fs: 34 })); light20("f1", { sa: "kim and mia", st: "read" }); atW("f1", "who", function () { add22(lab22("sa", "sa", "who", "谁", -1)); }); atW("f1", "only", function () { add22(lab22("st", "st", "what they do", "做什么", 1)); }); H9("f1", 1100); }],
        ["f2", "<b>The bear and the lion dance.</b> It is one sentence, too.", "The bear and the lion dance. 熊和狮子在跳舞。它也是一个句子。", function () { st22({ ride: 1, grp: solo22("s1", W22("bear", "dance"), W22("lion", "dance")) }); setG("sb", row22([["The bear and the lion", "one", "sa"], ["dance.", "one", "st"]], { fs: 32 })); light20("f2", { sa: "the bear and the lion", st: "dance" }); atW("f2", "one", function () { add22(lab22("sa", "sa", "who", "谁", -1) + lab22("st", "st", "what they do", "做什么", 1)); }); H9("f2", 900); }],
        ["fq0", "<b>Kim draws, and Mia reads.</b> Pull the floats apart!", "Kim draws, and Mia reads. Kim 在画画，Mia 在看书。把两辆花车拉开！", function () { st22({ grp: T22(W22("Kim", "draw"), W22("Mia", "read"), "and", { k: "and" }) }); rs22("Kim draws,", "and", "Mia reads."); lt22("fq0", "kim draws", "and", "mia reads"); $("t1").insertAdjacentHTML("afterbegin", '<rect x="-175" y="-150" width="350" height="156" fill="#fff" fill-opacity="0"/>'); },
          { act9: "pull", sel: "t1", hint: "Tap the floats <small>点一下花车</small>", doit: function () { apart22(); setG("sb", row22([["Kim draws.", "one", "sa"]], { x: 150 }) + row22([["Mia reads.", "two", "sb1"]], { x: 450 })); return 1100; }, onOk: function () { lt22("fq0ok", "kim draws", null, "mia reads"); H9("fq0ok", 1000); }, ok: ["fq0ok", "<b>Kim draws. Mia reads.</b> Each float can go alone. Two sentences in one!", "Kim draws. Mia reads. Kim 在画画。Mia 在看书。每辆花车都能自己走。这是两个句子连成的并列句！"] }],
        ONE22("fq1", "<b>The frog and the monkey dance.</b> One sentence, or two?", "The frog and the monkey dance. 青蛙和猴子在跳舞。一个句子，还是两个句子？", ["The frog and the monkey", "dance."], [W22("frog", "dance"), W22("monkey", "dance")], 0, "Yes! They dance together. It is one sentence.", "对！它们一起跳舞。它是一个句子。", ["fq1no", "Honk! We can't pull it apart. <b>The frog</b> is not a complete sentence.", "叭叭！拉不开。The frog，青蛙，不是完整的句子。"]),
        ONE22("fq2", "<b>The cat sleeps, and the dog reads.</b> One sentence, or two?", "The cat sleeps, and the dog reads. 小猫在睡觉，狗在看书。一个句子，还是两个句子？", ["The cat sleeps,", "the dog reads."], [W22("cat", "sleep"), W22("dog", "read")], 1, "Yes! <b>The cat sleeps. The dog reads.</b> Two sentences in one!", "对！The cat sleeps. The dog reads. 小猫在睡觉。狗在看书。两个句子连成了一个！", ["fq2no", "Look, each float can go alone! <b>The cat sleeps. The dog reads.</b>", "看，每辆花车都能自己走！The cat sleeps. The dog reads. 小猫在睡觉。狗在看书。"])
      ]
    },
    { // 6 the last clue and the surprise
      start: function () {},
      steps: [
        CLUE22("g0", "The last clue! <b>It has a bell, and we can ride it.</b>", "最后一条线索！It has a bell, and we can ride it. 它有铃铛，我们还可以骑它。", "It has a bell,", "and", "we can ride it.", ["it has a bell", "we can ride it"], function () { atW("g0", "bell", function () { ring22(); wig22(1200); setG("act", '<g class="cldn16"><circle cx="300" cy="130" r="46" fill="#fff"' + s19(K19, 5) + '/><g transform="translate(300 136) scale(.95)">' + bell22("rb") + "</g></g>"); cls("rb", "on"); }); }, { up: 1 }),
        ["gq1", "What is under the cloth? Tap the picture!", "布下面是什么？点这幅图！", function () { OFF22 = { 0: 1, 1: 1, 2: 1 }; st22({ grp: hid22(0.74), act: [0, 1, 2].map(function (i) { return vote22(i, 0, CY22); }).join(""), ui: [0, 1, 2].map(function (i) { return x22(i, CY22); }).join(""), its: itm("p3", vote22(3, 0, CY22)) }); rs22("It has a bell,", "and", "we can ride it.", { fs: 26, y: 30 }); },
          { act9: "car", tp: true, items: ["p3"], ans: 0, hint: "Tap the picture <small>点这幅图</small>", good: function () { $("p3").firstChild.innerHTML = vote22(3, 1, CY22); ring22(); sparkle(VX22[3], CY22, true); return 700; }, onOk: function () { wig22(1500); H9("gq1ok", 300); }, ok: ["gq1ok", "Yes! It is a long bike! Let's look!", "对！是一辆长长的自行车！我们来看看吧！"], nos: [null] }],
        ["g1", "Surprise! It was me! I made a bike for everybody!", "惊喜！是我！我给大家做了一辆自行车！", function () { st22({ w: stre22({ flags: 1 }), grp: '<g transform="translate(300 308)"><g id="lgw" class="grw22" style="transform:scale(.63)">' + long22(long8(0), 64) + "</g></g>" + hid22(1), act: '<g class="up22">' + bunR22(300, 262, 0.98, { arm: "up" }) + "</g>" }); $("act").parentNode.insertBefore($("act"), $("grp")); SFX.boing(); atW("g1", "made", function () { cls("hh", "on"); SFX.whoosh(); later(function () { SFX.tune(); sparkle(300, 250, true); }, 800); }); H9("g1", 1100); }],
        ["g2", "<b>The bike is long, and everybody can ride!</b>", "The bike is long, and everybody can ride! 这辆车很长，大家都可以骑！", function () { st22({ w: stre22({ flags: 1 }) + pass22(), grp: '<g transform="translate(300 308)"><g id="lgw" class="grw22" style="transform:scale(.63)">' + long22(long8(0), 64) + "</g></g>", act: bunR22(92, 262, 0.78, { arm: "wave" }) }); $("act").parentNode.insertBefore($("act"), $("grp")); rs22("The bike is long,", "and", "everybody can ride!"); lt22("g2", "the bike is long", "and", "everybody can ride"); atW("g2", "long", function () { $("lgw").style.transform = "scale(.72)"; SFX.boing(); }); atW("g2", "everybody", function () { setG("lgw", long22(long8(1), 64)); SFX.cheer(); later(ride22, 1500); }, 1, -300); H9("g2", 1900); }],
        BACK22()
      ]
    },
    { // 7 two quizzes, the poster, the parade
      start: function () {},
      steps: [
        ["hq1", "Which one is a compound sentence?", "哪一个是并列句？", function () { st22({ its: [0, 1, 2].map(function (i) { return itm("p" + i, rwp22(i)); }).join("") }); },
          { act9: "car", tp: true, items: ["p0", "p1", "p2"], ans: 2, hint: "Tap it <small>点一点</small>",
            good: function (i) { $("p" + i).firstChild.innerHTML = rwp22(i, "#1F8F55"); later(function () { setG("its", ""); setG("grp", T22(W22("Mia", "sing"), W22("bear", "dance"), "and", { k: "and" })); setG("sgn", sign22("and")); rs22("Mia sings,", "and", "the bear dances."); ride22(); SFX.click(); }, 500); return 1100; },
            bad: function (i) { $("p" + i).firstChild.innerHTML = rwp22(i, "#E5533D"); if (i === 0) { setG("grp", solo22("s1", W22("dog", "jump"), W22("frog", "jump"), 300, 0.84)); later(function () { cls("s1b", "wob22"); SFX.honk(); }, 350); } else { setG("grp", '<g transform="translate(330 306) scale(1.15)">' + half22("hx", "A", 0, 0, '<g id="hxf">' + gAt(0, -6, 0.62, bus22().split("#FFB020").join("#E5533D").split("#8A5A08").join("#8E2415").replace(s19("#E5533D", 5), s19("#fff", 5))) + "</g>") + "</g>"); later(function () { cls("hxt", "fall22"); cls("hxf", "fbs22"); SFX.stomp(); }, 500); } return 1000; },
            back: function (i) { $("p" + i).firstChild.innerHTML = rwp22(i); setG("grp", ""); }, onOk: function () { lt22("hq1ok", "mia sings", "and", "the bear dances"); H9("hq1ok", 1000); }, ok: ["hq1ok", "Yes! <b>Mia sings, and the bear dances.</b> Two sentences in one!", "对！Mia sings, and the bear dances. Mia 在唱歌，熊在跳舞。两个句子连成了一个！"],
            nos: [["hq1no0", "The dog and the frog jump together. It is only one sentence.", "狗和青蛙一起跳。它只是一个句子。"], ["hq1no1", "Crash! <b>The big red bus.</b> What does it do? It is not a complete sentence.", "哐当！The big red bus，红色的大公共汽车。它做什么呢？它不是完整的句子。"], null] }],
        ROAD22("hq2", "<b>Kim likes the rain</b> ... <b>Ben does not.</b> Choose the road!", "Kim likes the rain … Ben does not. Kim 喜欢下雨……Ben 不喜欢。选一条路！", [cld22(who22("Kim")("up", "")), "Kim likes the rain,"], [cld22(who22("Ben")("", "o")), "Ben does not."], 1, ["kim likes the rain", "ben does not"], "<b>Kim likes the rain, but Ben does not.</b> Great driving!", "Kim likes the rain, but Ben does not. Kim 喜欢下雨，Ben 却不喜欢。开得真棒！", ["hq2no0", "Bump! <b>And</b> adds one more thing. Does Ben like the rain, too? No! It is different.", "咚！and 是再加一件事。Ben 也喜欢下雨吗？不喜欢！不一样。"], "park"),
        ["z1", "A compound sentence is two complete sentences in one. <b>Kim draws, and Mia reads.</b>", "并列句就是把两个完整的句子连成一个句子。Kim draws, and Mia reads. Kim 在画画，Mia 在看书。", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22" id="poster"></div>'); post22(); $("pr_all").classList.add("lit"); light20("z1", { zd: "compound sentence", ex_all: "kim draws", ey_all: "mia reads" }); H9("z1", 700); }],
        ["z2", "<b>And</b> adds one more thing. <b>The lion sings, and the duck dances.</b>", "and 表示再加一件事。The lion sings, and the duck dances. 狮子在唱歌，鸭子在跳舞。", lit22("and", "z2", { ex_and: "the lion sings", ey_and: "the duck dances", ez_and: "and" })],
        ["z3", "<b>But</b> tells something different. <b>The cat is small, but the bear is big.</b>", "but 说的是不一样、想不到的事。The cat is small, but the bear is big. 小猫很小，熊却很大。", lit22("but", "z3", { ex_but: "the cat is small", ey_but: "the bear is big", ez_but: "but" })],
        ["z4", "Be careful! <b>Kim and Mia read.</b> It is only one sentence.", "小心！Kim and Mia read. Kim 和 Mia 在看书。它只是一个句子。", lit22("one", "z4", { ex_one: "kim and mia", ey_one: "read" })],
        ["z5", "Hop on, everybody! Let's play some games!", "大家快上车！我们去玩游戏吧！", function () { document.body.classList.remove("posterMode"); party22(); SFX.song(); confetti7(); saveAt(0); }]
      ]
    }
  ];
  /* ---------- steps ---------- */
  function num22(id, n) { var p = R22.P[id], c = D22[p.k]; return '<g class="cldn16"><path d="M' + (p.x - p.w / 2 + 5) + " " + (R22.y + R22.fs * 0.86 + 6) + " v7 H" + (p.x + p.w / 2 - 5) + ' v-7" fill="none"' + s19(c[1], 5) + '/><circle cx="' + p.x + '" cy="88" r="20" fill="' + c[2] + '"' + s19(c[1], 5) + "/>" + tt9(n, p.x, 98, 28, c[1], 800) + "</g>"; }
  // the child points out sentence one, then sentence two
  function PART22(key, en, zh, ans, ok, okzh, nos) {
    var T = ["Ben plays the drum,", "and", "the monkey dances."];
    function lb(k) { return k ? lab22("sb1", "sb1", "sentence two", "第二个句子") : lab22("sa", "sa", "sentence one", "第一个句子"); }
    function rw(a, b) { setG("sb", row22([[T[0], a ? "one" : "", "sa"], [T[1], b ? "and" : "", "st"], [T[2], b ? "two" : "", "sb1"]])); }
    return [key, en, zh, function () {
      st22({ grp: T22(W22("Ben", "drum"), W22("monkey", "dance"), "and", {}) }); rw(ans, 0); if (ans) add22(lb(0)); else lt22(key, "ben plays the drum", "and", "the monkey dances");
      ["A", "B"].forEach(function (s, i) { var h = $("t1" + s); h.classList.add("grabT"); h.addEventListener("pointerdown", function () { var c = $(i ? "sb1" : "sa"); if (c) c.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true })); }); }); // the half of the bike can be tapped, too
    }, { act9: "car", tp: true, items: ["sa", "st", "sb1"], ans: ans, hint: "Tap a sentence <small>点一个句子</small>", good: function () { rw(1, ans); if (ans) { setG("t1L", link22("and", "and")); ride22(); add22(lb(1)); } else { setG("ui", ""); add22(lb(0)); } SFX.chime(); return 350; }, bad: function (i) { var e = ["sa", "st", "sb1"][i]; cls(e, "shk21"); later(function () { cls(e, "shk21", false); }, 420); return 450; }, onOk: function () { lt22(key + "ok", ans ? null : "ben plays the drum", null, ans ? "the monkey dances" : null); H9(key + "ok", 700); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  function ORDER22(key, en, zh, ok, okzh, nos) {
    var B = [["and", ""], ["Ben reads.", ""], ["Mia draws,", ""]], q = { act9: "ord", B: B, right: [2, 0, 1], nos: nos, hint: "Tap the parts in order, or drag them <small>按顺序点一点，也可以拖上去</small>", ok: [key + "ok", ok, okzh] };
    function pic() { setG("grp", '<g transform="translate(300 306) scale(1.02)">' + half22("oA", "A", -118, 0, W22("Mia", "draw")) + half22("oB", "B", 118, 0, W22("Ben", "read")) + "</g>"); }
    q.why = function (o) { return { n: o[2] === 0 ? 1 : o[0] === 1 ? 2 : 0 }; };
    q.done22 = function () { rs22("Mia draws,", "and", "Ben reads."); setG("grp", T22(W22("Mia", "draw"), W22("Ben", "read"), "and", { k: "and" })); setG("sgn", sign22("and")); ride22(); };
    q.onOk = function () { lt22(key + "ok", "mia draws", "and", "ben reads"); H9(key + "ok", 1000); };
    return [key, en, zh, function () { st22({}); pic(); setG("ui", ord21(q)); setG("sb", ordB21(q)); }, q];
  }
  // look back at the child's first guess
  function BACK22() {
    var f = function () { var g = gget19(), k = g === null ? "j4" : "j" + g; st22({ w: stre22({ flags: 1 }) + pass22(), ride: 1, cast: "", grp: '<g transform="translate(300 308) scale(.7)">' + long22(long8(1), 64) + "</g>" + '<g transform="translate(556 262)">' + "</g>", act: [0, 1, 2, 3].map(function (i) { return vote22(i, i === g); }).join("") }); setG("cst", cast22()); later(function () { add22('<g class="cldn16"><rect x="' + (VX22[3] - 68) + '" y="12" width="136" height="122" rx="17" fill="none"' + s19("#1F8F55", 9) + "/></g>"); SFX.chime(); sparkle(VX22[3], 70, true); if (g === 3) confetti7(); }, wAt(k, g === 3 ? "right" : "long")); H9(k, 1300); };
    var s = XL13.j4.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null ? "j4" : "j" + g].concat([f]); }; return s;
  }
  function lit22(k, key, m) { return function () { $("pr_" + k).classList.add("lit"); SFX.pop(); light20(key, m); H9(key, 700); }; }
  function post22() {
    var ALL = ["", "#1D3F8A", "#EAF1FF"];
    function row(id, C, t, zh, h, mean, ex, vb) { return '<div class="prow" id="pr_' + id + '" style="border-color:' + C[1] + ";background:" + C[2] + '"><div class="pn" style="color:' + C[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + '</small></div><svg class="ptr" viewBox="' + (vb || "90 130 420 206") + '" preserveAspectRatio="xMidYMid slice">' + kill19(h) + '</svg><div class="pt"><span class="mn">' + mean + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function b(t, k, id) { return '<b id="' + id + '" style="background:#fff;color:' + D22[k][1] + '">' + t + "</b>"; }
    function pic(a, c, t) { return stre22({}) + T22(a, c, t, { k: t }); }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-40 -40 80 76">' + bell22("zb") + '</svg>The FLOAT POSTER<svg viewBox="-40 -146 80 148">' + bun22({ cap: 1, arm: "wave" }) + "</svg></div>" +
      row("all", ALL, '<b id="zd">compound sentence</b>', "并列句", pic(W22("Kim", "draw"), W22("Mia", "read"), "and"), "Two complete sentences in one.", b("Kim draws,", "one", "ex_all") + b("and", "and", "e0") + b("Mia reads.", "two", "ey_all")) +
      row("and", D22.and, "and", "再加一件事", pic(W22("lion", "sing"), W22("duck", "dance"), "and"), "One more thing.", b("The lion sings,", "one", "ex_and") + b("and", "and", "ez_and") + b("the duck dances.", "two", "ey_and")) +
      row("but", D22.but, "but", "不一样、想不到", pic(big22("cat", 0.62), big22("bear", 1.22), "but"), "Something different, or a surprise.", b("The cat is small,", "one", "ex_but") + b("but", "but", "ez_but") + b("the bear is big.", "two", "ey_but")) +
      row("one", D22.one, "Be careful!", "一个句子", stre22({}) + solo22("sp", W22("Kim", "read"), W22("Mia", "read"), 300, 1.1), "Only one sentence.", b("Kim and Mia", "one", "ex_one") + b("read.", "one", "ey_one")); SFX.ding();
  }
  function party22() {
    var R = [["bun", 0], ["Kim"], ["dog"], ["cat"], ["Ben"], ["bear"], ["Mia"], ["monkey"], ["duck"]].map(function (p, i) { return i ? '<g class="sng19" style="animation-delay:-' + (i % 4) * 0.13 + 's">' + who22(p[0])(i % 2 ? "wave" : "up", "") + "</g>" : '<g id="bun"><g>' + bun22({ cap: 1, arm: "up" }) + "</g></g>"; });
    st22({ ride: 1, w: stre22({ flags: 1 }) + pass22(), cast: "", grp: '<g transform="translate(300 308) scale(.8)">' + flt22(R, 58, D22.but, 0.8) + "</g>" }); setG("cst", '<g id="moH">' + mo(30, 316, 0.46) + "</g>" + prof(574, 316, 0.42));
    setG("ui", '<g class="pop"><rect x="150" y="66" width="300" height="52" rx="16" fill="#fff"' + s19("#D6247A", 5) + "/>" + tt9("The float parade!", 300, 103, 32, "#8A0F4B", 800) + "</g>");
  }
