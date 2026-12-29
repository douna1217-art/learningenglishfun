  /* ===================== Knock, Knock! Who Is It?: who asks about a person, what asks about a thing (Kindergarten, L.K.1.d) ===================== */
  // the grown-up voice (t) teaches everything; nobody else talks
  var XL13 = {}, SPK9 = { e1: "m" };
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  function TAP48(key, en, zh, hint, ini, z, ok, okzh, onOk) { return [key, en, zh, function () { ini(); setG("its", itm("k0", z)); }, { act9: "car", tp: true, items: ["k0"], ans: 0, hint: hint, good: function () { SFX.pop(); return 100; }, ok: [key + "ok", ok, okzh], nos: [null], onOk: function () { TK33++; setG("its", ""); onOk(key + "ok"); } }]; }
  function CHS54(key, q) { return PIC29(key, q.n, q.ans, q.card, q.ini, q.en, q.zh, q.ok, q.okzh, q.nos, { free: q.free, hint: q.hint, bad: function (i) { SFX.boing(); if (q.bad) q.bad(i); return shkc23("p" + i); }, back: q.back, good: function (i) { SFX.pop(); if (q.pick) q.pick(i); return q.free ? 600 : 200; }, onOk: function () { TK33++; q.done(key + "ok"); } }); }
  function lg33(key, m) { Object.keys(m).forEach(function (id) { var a = wAt(key, m[id][0]); glow20(id, a, a + 1500); }); }
  function lit33(n, key, m) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.whoosh(); lg33(key, m); H9(key, 900); }; }
  var NW = L64("naming word", "item"), NW = L64("naming word", "item"), AW = L64("action word", "act"), VB = L64("verb", "act");
  function say68(k, w, f, nth) { at33(k, w, f, nth || 1, -150); }
function sd72(L, hi) { setG("ui", sde72(L, hi)); }
  function knk(k, n) { say68(k, "Knock", SFX.knk80, n || 1); }
  function fig80(w, k, dy) { return gAt(300, dy, k, per80(w)); }
  // one answer card of the show
  function qc80(q) { return q[0] === "p" ? gAt(0, 80, q[2] || 0.86, per80(q[1])) : gAt(0, 70, q[2] || 1.3, tng80(q[1])); }
  var S = [
    { // 0 the front door
      start: function () {},
      steps: [
        ["a0", "Kim and Grandpa have a new house. Knock, knock! Somebody is at the door!", "Kim 和爷爷搬进了新家。咚咚咚，有人敲门！", function () { sc33({ w: hal80({}) }); knk("a0"); H9("a0", 1000); }],
        ["a1", "A tall white hat! Who is it? Say it with me: Who is it?", "只看见一顶高高的白帽子。跟我一起说！", function () { sc33({ w: pep80(fig80("bak", 2.2, 628)) }); H9("a1", 9000); }],
        TAP48("aq0", "Open the door! Tap!", "点一下，开门！", "Tap the door <small>点一下门</small>", function () { sc33({ w: hal80({}) }); }, zon48(300, 14, 180, 262), "It is the baker, with bread! The baker is a person. The word who asks about a person.", "是面包师！who 用来问人。", function (k) { SFX.crk60(); setG("wld", hal80({ open: 1, gv: "wave", who: gAt(300, 280, 1.2, per80("bak", "hold", { h: tng80("bread") })) })); say68(k, "word", function () { SFX.ding(); setG("ui", '<g class="pop">' + R30(414, 20, 172, 74, 18, "#fff", C80[0], 6) + txt80("Who?", 500, 74, 50, C80[0]) + "</g>"); }); H9(k, 1400); }),
        ["a2", "Knock, knock! A blue cap! Who is it?", "一顶蓝帽子！是谁呀？", function () { sc33({ w: hal80({}) }); knk("a2"); say68("a2", "blue", function () { SFX.pop(); setG("wld", pep80(fig80("mal", 2.2, 560))); }); H9("a2", 4800); }],
        ["a3", "It is the mail carrier, with a letter! The mail carrier is a person, too.", "是邮递员！也是人。", function () { SFX.crk60(); sc33({ w: hal80({ open: 1, kv: "wave", who: gAt(300, 280, 1.3, per80("mal", "hold", { h: tng80("letter") })) }) }); H9("a3", 1200); }],
        TAP48("aq1", "Knock, knock! Oh! Only some red hair! Who is it? Tap the door!", "只看见一点红头发！点一下门！", "Tap the door <small>点一下门</small>", function () { sc33({ w: hal80({}) }); knk("aq1"); say68("aq1", "Only", function () { SFX.pop(); setG("wld", pep80(fig80("leo", 2.2, 532))); }); say68("aq1", "Tap", function () { setG("wld", hal80({})); }); }, zon48(300, 14, 180, 262), "Nobody is here! But look at the mat! There is something under a cloth!", "没有人！门垫上有东西！", function (k) { SFX.crk60(); setG("wld", nob80()); say68(k, "mat", function () { SFX.pop(); setG("wld", mat80(1)); add22(qst72(470, 90)); }); H9(k, 1300); })
      ]
    },
    { // 1 the test table
      start: function () {},
      steps: [
        TAP48("bq0", "What is it? Say it with me: What is it? Now tap the cloth!", "这是什么？跟我一起说，再点一下布！", "Tap the cloth <small>点一下布</small>", function () { sc33({ w: tst80(0) }); }, zon48(300, 118, 130, 100), "It is a cup! A cup is a thing. The word what asks about a thing.", "是一个杯子！what 用来问东西。", function (k) { SFX.whoosh(); setG("wld", tst80(1)); say68(k, "word", function () { SFX.ding(); setG("ui", '<g class="pop">' + R30(206, 20, 188, 74, 18, "#fff", C80[1], 6) + txt80("What?", 300, 74, 50, C80[1]) + "</g>"); }); H9(k, 1400); }),
        ["b1", "Grandpa puts water in the cup. Oh no! There is a little hole in it!", "爷爷往里倒水。哎呀，杯底有个小洞！", function () { sc33({ w: tst80(1) }); say68("b1", "puts", function () { SFX.bub48(); setG("wld", tst80(2)); [600, 1100, 1600, 2100, 2600].forEach(function (t) { lt33(SFX.drp80, t); }); }); say68("b1", "Oh", function () { setG("wld", hol80(1, "gpa")); }); H9("b1", 1800); }],
        ["b2", "Is it a hat? No! It is too small! A cup with a hole! What is it for?", "是帽子吗？太小了！它是干什么用的？", function () { sc33({ w: tst80(3) }); SFX.boing(); say68("b2", "cup", function () { SFX.pop(); setG("wld", hol80(0, "kim")); }); say68("b2", "What", function () { add22(qst72(520, 80)); }); H9("b2", 1300); }]
      ]
    },
    { // 2 the shadow on the curtain
      start: function () {},
      steps: [
        TAP48("cq0", "It is dark now. Look at the curtain! A monster with three arms! Who is it? Tap the curtain!", "窗帘上有个三只手的怪物！点一下窗帘！", "Tap the curtain <small>点一下窗帘</small>", function () { sc33({ w: bdr80(0) }); say68("cq0", "monster", function () { SFX.big51(); }); }, zon48(370, 40, 320, 236), "No monster! Grandpa has a coat stand!", "不是怪物！", function (k) { SFX.whoosh(); setG("wld", bdr80(1, 1)); H9(k, 1200); }),
        CHS54("cq1", { n: 2, ans: 0, card: function (i) { return i ? csc80() : gpc80(); }, ini: function () { sc33({ w: bdr80(1) }); }, en: "One picture, two questions! Who is it? Tap!", zh: "一幅画，两个问题。听一听，点一点！", ok: "Yes! It is Grandpa! Grandpa is a person.", okzh: "答对了！who 问的是人。", nos: [null, ["cq1no1", "This is a coat stand. It is a thing. The word who asks about a person.", "这是衣帽架，是东西。who 问的是人。"]], hint: "Tap the picture <small>点一点</small>", done: function (k) { H9(k, 1000); } }),
        CHS54("cq2", { n: 2, ans: 1, card: function (i) { return i ? csc80() : gpc80(); }, ini: function () { sc33({ w: bdr80(1) }); }, en: "Now listen again! What is it? Tap!", zh: "再听一听，这次问什么？", ok: "Yes! It is a coat stand! A coat stand is a thing.", okzh: "答对了！what 问的是东西。", nos: [["cq2no0", "This is Grandpa. Grandpa is a person. The word what asks about a thing.", "这是爷爷，是人。what 问的是东西。"], null], hint: "Tap the picture <small>点一点</small>", done: function (k) { H9(k, 1000); } }),
        ["c1", "Who? A person. What? A thing. Who and what are question words.", "who 问人，what 问东西。它们都是疑问词。", function () { sc33({ w: "" }); setG("wld", bdr80(1, 1)); say68("c1", "Who", function () { SFX.pop(); setG("wld", rul80(1, 1)); }); say68("c1", "What", function () { SFX.pop(); setG("wld", rul80(2, 2)); }); say68("c1", "question", SFX.ding); H9("c1", 1700); }],
        ["c2", "In the morning: knock, knock! Nobody is here! But look! A long red string!", "早上又有人敲门，又没有人！可是多了一根长长的红绳！", function () { sc33({ w: hal80({}) }); say68("c2", "knock", SFX.knk80); say68("c2", "Nobody", function () { SFX.crk60(); setG("wld", nob80()); }); say68("c2", "long", function () { SFX.pop(); setG("wld", kns80()); }); H9("c2", 1300); }]
      ]
    },
    { // 3 the question show in a box
      start: function () {},
      steps: [
        ["d0", "Welcome to the question show! Listen to the question word. Is it who? Is it what?", "欢迎来到问答节目！听清楚是 who 还是 what！", function () { SFX.fan29(); sc33({ w: qzs80(null, gAt(300, 306, 1.7, per80("kim", "wave") + "")) }); say68("d0", "who", function () { SFX.pop(); setG("ui", '<g class="pop">' + gAt(136, 176, 1, R30(-84, -40, 168, 80, 18, "#fff", C80[0], 6) + txt80("Who?", 0, 18, 50, C80[0])) + "</g>"); }); say68("d0", "what", function () { SFX.pop(); add22('<g class="pop">' + gAt(464, 176, 1, R30(-88, -40, 176, 80, 18, "#fff", C80[1], 6) + txt80("What?", 0, 18, 50, C80[1])) + "</g>"); }); H9("d0", 1200); }],
        CHS54("dq0", { n: 3, ans: 2, card: function (i) { return ans80(i, qc80([["t", "kite", 1.35], ["t", "chair", 1.3], ["p", "bak", 0.74]][i])); }, ini: function () { sc33({ w: qzs80(null) }); say68("dq0", "Who", function () { SFX.pop(); setG("wld", qzs80(0)); }); }, en: "Here is the question. Who is it? Tap the answer!", zh: "听问题，点答案！", ok: "Yes! It is the baker! A person!", okzh: "答对了！", nos: [["dq0no0", "This is a kite, a thing. The word who asks about a person.", "这是风筝，是东西。who 问的是人。"], ["dq0no1", "This is a chair, a thing. The word who asks about a person.", "这是椅子，是东西。who 问的是人。"], null], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { SFX.cheer(); H9(k, 1200); } }),
        CHS54("dq1", { n: 3, ans: 1, card: function (i) { return ans80(i, qc80([["p", "gma", 0.86], ["t", "drum", 1.7], ["p", "mal", 0.86]][i])); }, ini: function () { sc33({ w: qzs80(null) }); say68("dq1", "What", function () { SFX.pop(); setG("wld", qzs80(1)); }); }, en: "The next question. What is it? Tap the answer!", zh: "下一题，听清楚！", ok: "Yes! It is a drum! A thing!", okzh: "答对了！", nos: [["dq1no0", "This is Grandma, a person. The word what asks about a thing.", "这是奶奶，是人。what 问的是东西。"], null, ["dq1no2", "This is the mail carrier, a person. The word what asks about a thing.", "这是邮递员，是人。what 问的是东西。"]], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { SFX.cheer(); H9(k, 1200); } }),
        TAP48("dq2", "Now look at the cup and the long string. Does it fit? Tap the string!", "绳子能穿过小洞吗？点一下绳子！", "Tap the string <small>点一下绳子</small>", function () { sc33({ w: thr80(0) }); }, zon48(330, 180, 230, 100), "It fits! Now we make a knot. Look! The cup jumps! Somebody pulls the string! Who is it?", "穿过去了，再打个结。杯子跳起来了！是谁在拉？", function (k) { SFX.whoosh(); setG("wld", thr80(1)); say68(k, "knot", function () { SFX.pop(); setG("wld", knt80(1)); }); say68(k, "Look", function () { setG("wld", thr80(2, 0)); }); say68(k, "jumps", function () { [0, 700, 1400].forEach(function (t) { lt33(function () { SFX.boing(); tw33(420, function (u) { setG("wld", thr80(2, Math.sin(Math.PI * u))); }); }, t); }); }); say68(k, "Who", function () { add22(qst72(300, 90)); }); H9(k, 1400); })
      ]
    },
    { // 4 the garden
      start: function () {},
      steps: [
        ["e0", "The string goes out of the window and over the grass to the green hedge.", "红绳从窗户出去，经过草地，一直到篱笆那边。", function () { sc33({ w: gdn80(0, 1) }); H9("e0", 1300); }],
        TAP48("eq0", "Kim has the cup. Now make the string tight! Tap Kim!", "把绳子拉紧！点一下 Kim！", "Tap Kim <small>点一下 Kim</small>", function () { sc33({ w: gdn80(0, 1) }); }, zon48(150, 180, 100, 90), "The string is tight. Kim puts the cup to one ear. Listen!", "绳子拉紧了。听！", function (k) { SFX.whoosh(); setG("wld", gdn80(1, 1)); say68(k, "Kim", function () { setG("wld", spl80(0)); }); H9(k, 900); }),
        ["e1", "Hello! It is me, Leo!", "喂！是我，Leo！", function () { sc33({ w: spl80(0) }); say68("e1", "me", function () { SFX.jin29(1); setG("wld", spl80(1)); }); H9("e1", 1500); }],
        ["e2", "Who is it? It is Leo, from the next house! What is it? It is a telephone! Two cups and a string!", "是谁？是隔壁的 Leo！这是什么？是纸杯电话！", function () { sc33({ w: spl80(1) }); say68("e2", "Who", function () { setG("ui", '<g class="pop">' + R30(326, 14, 170, 64, 18, "#fff", C80[0], 6) + txt80("Who?", 411, 62, 44, C80[0]) + "</g>"); }); say68("e2", "What", function () { SFX.pop(); setG("wld", tel80()); setG("ui", '<g class="pop">' + R30(206, 60, 188, 70, 18, "#fff", C80[1], 6) + txt80("What?", 300, 111, 48, C80[1]) + "</g>"); }); H9("e2", 1500); }],
        ["e3", "Leo knocked at the door and ran away. Leo is shy! But Leo wants to say hello.", "Leo 敲了门就跑，因为不好意思。其实很想打招呼！", function () { sc33({ w: run80(1) }); SFX.knk80(); say68("e3", "ran", function () { SFX.stp72(); setG("wld", run80(2)); }); say68("e3", "shy", function () { SFX.pop(); setG("wld", run80(3)); }); H9("e3", 1400); }]
      ]
    },
    { // 5 say it together, the poster, to the games
      start: function () {},
      steps: [
        ["f0", "Say it with me on the telephone! Who is it?", "跟我一起说！", function () { sc33({ w: tel80() }); say68("f0", "Who", function () { SFX.pop(); setG("wld", tel80(0)); }); H9("f0", 10000); }],
        ["f1", "And now: What is it?", "跟我一起说！", function () { sc33({ w: tel80() }); say68("f1", "What", function () { SFX.pop(); setG("wld", tel80(1)); }); H9("f1", 10000); }],
        ["z1", "Who and what are question words. Who is it? The word who asks about a person.", "who 和 what 是疑问词。who 用来问人", lit33(1, "z1", {})],
        ["z2", "What is it? The word what asks about a thing.", "what 用来问东西", lit33(2, "z2", {})],
        ["z4", "Kim says: Come over, Leo! There is a street parade! Leo does not say a word. But look! Two eyes! Can you help? Play the games!", "Kim 请 Leo 过来看游行，Leo 还是不好意思。你来帮帮忙吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: gdn80(1, 1) }); say68("z4", "eyes", function () { SFX.pop(); setG("wld", R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(110, 60, 0.8, "#fff") + '<svg x="0" y="0" width="600" height="330" viewBox="150 100 300 165">' + hdg80(110, 270, 380, 2) + "</svg>"); }); at33("z4", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("z4", 1300); }]
      ]
    }
  ];
