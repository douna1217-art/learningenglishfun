  /* ===================== Three Strange Tracks: the end marks (Kindergarten, L.K.2.b) ===================== */
  // the grown-up voice (t) teaches everything
  var SPK9 = { b1: "b", e4: "w" }, XL13 = {
    e6a: ["e6a", "Your flag says one. You were right! There was only one visitor!", "你的旗子上写着 1，猜对了！只来了一位客人！"], e6b: ["e6b", "Your flag says two. But what a surprise! There was only one visitor!", "你的旗子上写着 2。没想到吧，只来了一位客人！"], e6c: ["e6c", "Your flag says three. But what a surprise! There was only one visitor!", "你的旗子上写着 3。没想到吧，只来了一位客人！"]
  };
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  function TAP48(key, en, zh, hint, ini, z, ok, okzh, onOk, good) { return [key, en, zh, function () { ini(); setG("its", itm("k0", z)); }, { act9: "car", tp: true, items: ["k0"], ans: 0, hint: hint, good: function () { SFX.pop(); return good ? good() : 100; }, ok: [key + "ok", ok, okzh], nos: [null], onOk: function () { TK33++; setG("its", ""); onOk(key + "ok"); } }]; }
  function PLC48(key, q) { return [key, q.en, q.zh, function () { q.ini(); setG("its", q.z.map(function (z, i) { return itm("k" + i, z); }).join("")); }, { act9: "car", tp: true, items: q.z.map(function (z, i) { return "k" + i; }), ans: q.ans, hint: q.hint, bad: function (i) { SFX.boing(); if (q.bad) q.bad(i); return 100; }, good: function () { SFX.pop(); return 100; }, back: q.back, ok: [key + "ok", q.ok, q.okzh], nos: q.nos, onOk: function () { TK33++; setG("its", ""); q.done(key + "ok"); } }]; }
  function CHS54(key, q) { return PIC29(key, q.n, q.ans, q.card, q.ini, q.en, q.zh, q.ok, q.okzh, q.nos, { free: q.free, hint: q.hint, bad: function (i) { SFX.boing(); return shkc23("p" + i); }, back: q.back, good: function (i) { SFX.pop(); PK104 = i; return q.free ? 600 : 200; }, onOk: function () { TK33++; q.done(key + "ok"); } }); }
  function lit33(n, key) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.whoosh(); H9(key, 900); }; }
  function say68(k, w, f, nth) { at33(k, w, f, nth || 1, -150); }
  function mov98(ms, f, end) { tw33(ms, function (u) { setG("wld", f(u)); }, end); }
  var HT104 = "Tap a picture <small>点一幅图</small>", HF104 = "You choose! Tap one <small>随你选，点一个</small>";
  // a line that depends on what the child has chosen: g() = its letter
  function VAR107(a, g, f) { var s = XL13[a + "a"].concat([function () { f(a + g()); }]); s.pick = function () { return XL13[a + g()].concat([s[3]]); }; return s; }
  var HW113 = "Tap a word <small>点一个词</small>";
  var HM116 = "Tap one <small>点一个</small>";
  // drawn once, then only moved: far away the whole beach, near only the marks
  function up116() { sc33({ w: '<g id="ab116">' + abv116() + "</g>" }); tw33(3200, function (u) { var e = $("ab116"), k = 3.4 - 2.4 * (1 - Math.pow(1 - u, 2)); if (e) e.setAttribute("transform", "translate(300 165) scale(" + k.toFixed(3) + ") translate(" + (-300 + 60 * (1 - u)).toFixed(1) + " " + (-165 - 70 * (1 - u)).toFixed(1) + ")"); }); }
  var S = [
    { // 0 the night and the morning after
      start: function () {},
      steps: [
        ["a0", "The show is over. It is night, and everybody sleeps.", "表演结束了。夜里，大家都睡着了", function () { sc33({ w: nig116(0) }); H9("a0", 900); }],
        ["a1", "Look! Thick fog rolls over the sand. Listen! Who is in the fog?", "看！浓浓的雾滚过沙滩。听！雾里是谁？", function () { sc33({ w: nig116(0, -190) }); SFX.fog114(); mov98(4200, function (u) { return nig116(u > 0.96, -190 + 460 * u); }); say68("a1", "Listen", SFX.bel114); H9("a1", 1200); }],
        ["a2", "The fog is gone. Now there are three tracks in the sand!", "雾散了。沙滩上多了三串印子！", function () { sc33({ w: nig116(1, 270) }); SFX.bel114(); mov98(2600, function (u) { return nig116(1, 270 + 560 * u); }, function () { setG("wld", nig116(1)); }); H9("a2", 1500); }],
        CHS54("aq0", { n: 3, ans: 0, free: true, card: gss116, ini: function () { sc33({ w: R30(0, 0, 600, 330, 0, "#FFE3C4") }); }, en: "Good morning! How many visitors were here last night? What do you think? Choose a flag!", zh: "早上好！昨晚来了几位客人？你猜猜看！选一面旗子！", ok: "Good! Your flag stays here. Let us find out!", okzh: "好！你的旗子先插在这里。我们去找答案！", nos: [null, null, null], hint: HF104, done: function (k) { FLG116 = PK104; setG("its", ""); sc33({ w: mor116({}) }); H9(k, 700); } }),
        TAP48("aq1", "Three tracks! What feet are these? Look with the magnifying glass! Tap the tracks!", "三串印子！这是谁的脚印？用放大镜看一看！点一点印子！", "Tap the tracks <small>点一点印子</small>", function () { sc33({ w: mor116({ h: gAt(430, 246, 0.62, lup110(0, 0, 1, "")) }) }); }, zon48(262, 196, 270, 130), "No toes! A dot. A hook with a dot. And a line with a dot!", "没有脚趾印！一个点；弯钩加一个点；一竖加一个点！", function (k) { sc33({ w: lps116(0) }); say68(k, "dot", function () { SFX.pop(); setG("wld", lps116(1)); }); say68(k, "hook", function () { SFX.pop(); setG("wld", lps116(2)); }); say68(k, "line", function () { SFX.pop(); setG("wld", lps116(3)); }); H9(k, 1500); }),
        TAP48("aq2", "Monkey plays with an umbrella! Was it Monkey? Tap the umbrella!", "小猴在玩雨伞！是小猴吗？点一点雨伞！", "Tap the umbrella <small>点一点雨伞</small>", function () { sc33({ w: umt116(0) }); }, zon48(318, 158, 130, 160, 1), "The umbrella makes dots, too! But look: Monkey's feet make tracks. In the night there were no feet. It was not Monkey!", "雨伞也能印出点！可是小猴走过会留下脚印，昨晚没有脚印。不是小猴！", function (k) { SFX.per114(); sc33({ w: umt116(1) }); H9(k, 1500); }),
        ["a3", "So what are these strange signs?", "那么，这些奇怪的记号是什么呢？", function () { sc33({ w: lps116(3) }); add22(qst72(300, 30)); H9("a3", 900); }]
      ]
    },
    { // 1 the scooter that cannot stop
      start: function () {},
      steps: [
        ["b0", "Look out! Here comes Monkey! Monkey reads and reads, and cannot stop!", "小心！小猴来了！它一直念，一直念，停不下来！", function () { sc33({ w: rod116(-80, {}) }); rid116(-80, 690, 2600, {}, null, function () { rid116(-80, 690, 2600, {}); }); H9("b0", 600); }],
        ["b1", "The dog runs the dog runs the dog runs the dog runs the dog runs", "救命呀，我停不下来！", function () { sc33({ w: rod116(-80, {}) }); rid116(-80, 690, 1300, {}, null, function () { rid116(-80, 690, 1200, {}, null, function () { rid116(-80, 690, 1100, {}); }); }); H9("b1", 700); }],
        PLC48("bq0", { en: "Help! Here is the dot from the first track. Where must it stand, so that Monkey stops? Tap a place!", zh: "快帮忙！这是第一串印子里的点。放在哪里，小猴才会停下来？点一个地方！", ini: function () { sc33({ w: rod116(-90, { h: gAt(300, 236, 1, '<g class="bob30"><circle r="24" fill="' + C114["."] + '"' + s19(K19, 5) + "/></g>") }) }); }, z: [zon48(66, 226, 128, 150), zon48(300, 190, 150, 130, 1), zon48(534, 226, 128, 150)], ans: 2, hint: "Tap a place <small>点一个地方</small>", bad: function (i) { rid116(-90, 690, 1500, { dot: i }, DOT116[i], function () { rid116(-90, 690, 1500, { dot: i }, DOT116[i]); }); }, back: function () { TK33++; setG("wld", rod116(-90, { h: gAt(300, 236, 1, '<circle r="24" fill="' + C114["."] + '"' + s19(K19, 5) + "/>") })); }, ok: "It works! Monkey stops! The dot stands at the end: The dog runs.", okzh: "成功了！小猴停住了！这个点站在句子的最后", nos: [["bq0no0", "The sentence starts here. Monkey jumps over the dot and goes on!", "句子从这里开始。小猴跳过去，又继续念！"], ["bq0no1", "This is the middle of the sentence. Monkey jumps over the dot and goes on!", "这里是句子中间。小猴跳过去，又继续念！"], null], done: function (k) { rid116(-90, 478, 1300, { dot: 2 }, null, function () { SFX.per114(); setG("wld", rod116(478, { dot: 2, end: 1 })); }); H9(k, 1500); } }),
        ["b2", "This dot is a period. It is an end mark. It shows: the sentence ends here.", "这是句号（period）。它是句末标点，表示句子到这里结束。英语的句号是实心小圆点", function () { sc33({ w: per116(0) }); say68("b2", "period", function () { SFX.per114(); setG("wld", per116(1)); }); say68("b2", "ends", function () { SFX.pop(); setG("wld", per116(2)); }); H9("b2", 2200); }],
        ["b3", "This is the rule: A sentence starts with a capital letter, and it ends with an end mark.", "语法规则：句子开头用大写字母，句子最后用句末标点", function () { sc33({ w: frm116(0) }); say68("b3", "capital", function () { SFX.cap108(); setG("wld", frm116(1)); }); say68("b3", "end", function () { SFX.per114(); setG("wld", frm116(2)); }); H9("b3", 2300); }],
        ["b4", "I swim. The period stands at the end, too.", "句号也站在句子最后", function () { sc33({ w: exS116(0) }); say68("b4", "period", function () { SFX.per114(); setG("wld", exS116(1)); }); H9("b4", 1500); }],
        PLC48("bq1", { en: "The cat jumps. Where is the period? Tap it!", zh: "句号在哪里？点一点！", ini: function () { sc33({ w: cjp116(0) }); }, z: [zon48(100, 26, 150, 120, 1), zon48(330, 26, 280, 120, 1), zon48(534, 26, 100, 120, 1)], ans: 2, hint: HM116, ok: "Yes! The period shows: the sentence ends here.", okzh: "对了！句号表示句子到这里结束", nos: [["bq1no0", "This is the first word. It has the capital letter. The period stands at the end!", "这是第一个词，它有大写字母。句号站在句子最后！"], ["bq1no1", "This is a word. The period is the dot after the last word!", "这是单词。句号是最后一个词后面的点！"], null], done: function (k) { SFX.per114(); sc33({ w: cjp116(1) }); H9(k, 1400); } }),
        ["b5", "But what is the hook with the dot? Come with me, deep down into the water!", "那么，弯钩加一个点是什么呢？跟我来，潜到水下去！", function () { sc33({ w: dun114({ t: "day", h: gAt(300, 176, 1, '<circle r="104" fill="#F6D49A"' + s19(K19, 11) + "/>" + mrk114("?", 0, 66, 168, { c: "#9A5A24" })) }) }); H9("b5", 900); }]
      ]
    },
    { // 2 under water
      start: function () {},
      steps: [
        ["c0", "What swims there? It is Seahorse, and little Pufferfish always swims right under it!", "那是谁在游？是海马！小河豚总是游在它的正下方！", function () { sc33({ w: deep116(0) }); SFX.wav96(); say68("c0", "Seahorse", function () { SFX.pop(); setG("wld", deep116(1)); }); H9("c0", 1000); }],
        TAP48("cq0", "Shine the lamp on them! What do you see? Tap the lamp!", "用灯照一照！你看见了什么？点一点灯！", "Tap the lamp <small>点一点灯</small>", function () { sc33({ w: deep116(1) }); }, zon48(214, 176, 110, 110), "A hook over a dot! Like the second track!", "弯钩下面有一个点！和第二串印子一样！", function (k) { sc33({ w: deep116(2) }); say68(k, "Like", function () { setG("wld", deep116(3)); }); H9(k, 1500); }),
        ["c1", "This is a question mark. It is an end mark, too.", "这是问号（question mark），它也是句末标点", function () { sc33({ w: nam116("?", gAt(138, 292, 1.3, sea114() + puf114())) }); say68("c1", "question", function () { SFX.que114(); }); H9("c1", 2200); }],
        ["c2", "Who is it? The question mark stands at the end.", "问号站在句子最后", function () { sc33({ w: exW116(0) }); say68("c2", "question", function () { SFX.que114(); setG("wld", exW116(1)); }); H9("c2", 1800); }],
        ["c3", "Where is the cat? Here is the question mark, too.", "这里也有一个问号", function () { sc33({ w: exC116(0) }); say68("c3", "question", function () { SFX.que114(); setG("wld", exC116(1)); }); H9("c3", 1800); }],
        PLC48("cq1", { en: "The fish swims. Here are many dots! Which dot is the end mark? Tap it!", zh: "这里有好多点！哪个点是句末标点？点一点！", ini: function () { sc33({ w: fish116(0) }); }, z: [0, 1, 2].map(function (i) { fish116(0); return zon48(FX116[i], 44, i > 1 ? 92 : 96, 124, 1); }), ans: 2, hint: "Tap a dot <small>点一个点</small>", ok: "Yes! The end mark stands after the last word!", okzh: "对了！句末标点站在最后一个词的后面！", nos: [["cq1no0", "This dot sits on top of the small i, inside a word. It is not an end mark!", "这个点在小写字母 i 的上面，在单词里面，不是句末标点！"], ["cq1no1", "This dot sits on top of the small i, inside a word. It is not an end mark!", "这个点在小写字母 i 的上面，在单词里面，不是句末标点！"], null], done: function (k) { SFX.per114(); sc33({ w: fish116(1) }); H9(k, 1500); } }),
        ["c4", "But what is the line with the dot? Up we go!", "那么，一竖加一个点是什么呢？我们上去吧！", function () { sc33({ w: dun114({ t: "day", h: gAt(300, 176, 1, '<circle r="104" fill="#F6D49A"' + s19(K19, 11) + "/>" + mrk114("!", 0, 66, 168, { c: "#9A5A24" })) }) }); H9("c4", 900); }]
      ]
    },
    { // 3 the pier
      start: function () {},
      steps: [
        ["d0", "Here is the fair, but it is still closed. Only this game works! Can you ring the bell?", "这里是游乐场，可是还没有开门。只有这个游戏能玩！你能敲响铃铛吗？", function () { sc33({ w: hit116(0, 0) }); H9("d0", 700); }],
        TAP48("dq0", "Take the hammer and hit hard! Tap it!", "拿起锤子，用力敲！点一点！", "Tap the hammer <small>点一点锤子</small>", function () { sc33({ w: hit116(0, 0) }); }, zon48(146, 150, 200, 176), "Up, up, up! A line over a dot! Like the third track!", "上去了！一竖下面有一个点！和第三串印子一样！", function (k) { SFX.exc114(); mov98(500, function (u) { return hit116(u, 1); }, function () { setG("wld", hit116(1, 1, '<g class="pop">' + R30(476, 40, 112, 210, 18, "#fff", C114["!"], 6) + mrk114("!", 532, 222, 206, { c: C114["!"] }) + "</g>")); }); H9(k, 1500); }),
        ["d1", "This is an exclamation mark. It is an end mark, too.", "这是感叹号（exclamation mark），它也是句末标点", function () { sc33({ w: nam116("!", gAt(140, 306, 1.05, hst114(1, { hit: 1, c: C114["!"] }))) }); say68("d1", "exclamation", function () { SFX.exc114(); }); H9("d1", 2300); }],
        ["d2", "I jump! The exclamation mark stands at the end.", "感叹号站在句子最后", function () { sc33({ w: exJ116(0) }); say68("d2", "exclamation", function () { SFX.exc114(); setG("wld", exJ116(1)); }); H9("d2", 1700); }],
        ["d3", "The cat and I jump! Here is the exclamation mark, too.", "这里也有一个感叹号", function () { sc33({ w: exK116(0) }); say68("d3", "exclamation", function () { SFX.exc114(); setG("wld", exK116(1)); }); H9("d3", 1700); }],
        PLC48("dq1", { en: "Three end marks! Which one is the question mark? Tap it!", zh: "三个句末标点！哪一个是问号？点一点！", ini: function () { sc33({ w: thr116() }); }, z: [110, 300, 490].map(function (x) { return zon48(x, 50, 170, 244, 1); }), ans: 2, hint: HM116, ok: "Yes! A hook over a dot: question mark!", okzh: "对了！弯钩加一个点，就是问号！", nos: [["dq1no0", "A line over a dot: this is the exclamation mark. Which one has a hook?", "一竖加一个点，这是感叹号。哪一个有弯钩？"], ["dq1no1", "Only a dot: this is the period. Which one has a hook?", "只有一个点，这是句号。哪一个有弯钩？"], null], done: function (k) { SFX.que114(); sc33({ w: thr116(2) }); H9(k, 1600); } }),
        ["d4", "Now we know the three marks. But who made the three tracks?", "三个标点我们都认识了。可是，三串印子是谁留下的呢？", function () { sc33({ w: mor116({}) }); add22(qst72(300, 40)); H9("d4", 1100); }]
      ]
    },
    { // 4 from high above; the poster; to the games
      start: function () {},
      steps: [
        TAP48("eq0", "Here is a kite with a camera! From high above we can see more. Send it up! Tap the kite!", "这只风筝带着相机！从高处能看见更多。让它飞上去！点一点风筝！", "Tap the kite <small>点一点风筝</small>", function () { sc33({ w: low116() }); }, zon48(300, 62, 160, 180), "Up, up, up! Look down! The three tracks run side by side. They make every curve together!", "越飞越高！往下看！三串印子并排走，每个弯都一起拐！", function (k) { SFX.whoosh(); up116(); H9(k, 1200); }),
        ["e1", "And there, at the end! What is that?", "看，就在尽头！那是什么？", function () { sc33({ w: abv116() }); say68("e1", "end", function () { SFX.bel114(); setG("wld", abv116({ tri: 1 })); }); H9("e1", 1000); }],
        ["e2", "It is a tricycle! It has three wheels, and every wheel makes its own track. Three wheels, three tracks!", "是一辆三轮车！它有三个轮子，每个轮子留下一串印子。三个轮子，三串印子！", function () { sc33({ w: drv116(0) }); mov98(6200, drv116); H9("e2", 1100); }],
        ["e3", "And here is the visitor: Walrus! Walrus makes cards and signs.", "这就是昨晚的客人：海象！海象做卡片，也做招牌", function () { sc33({ w: wlr116({ x: -120 }) }); SFX.bel114(); mov98(2200, function (u) { return wlr116({ x: -120 + 330 * u, a: 560 * u }); }); H9("e3", 900); }],
        ["e4", "Hello! I came last night, but you were all asleep!", "你好！我昨晚就来了，可是你们都睡着了！", function () { sc33({ w: wlr116({ x: 210, wave: 1 }) }); H9("e4", 600); }],
        VAR107("e6", function () { return "abc".charAt(FLG116); }, function (k) { sc33({ w: dun114({ t: "day", h: gAt(150, 318, 1.1, wal114(FLG116 ? "laugh" : "clap", {})) + flg116(FLG116, 270, 314, 2) + '<g class="pop">' + gAt(500, 250, 1, txt80("1", 0, 40, 150, "#E5432E")) + "</g>" }) }); if (!FLG116) SFX.fan29(); else SFX.boing(); H9(k, 900); }),
        ["e5", "Walrus has a card for you. It says: You finished Kindergarten!", "海象有一张卡片要送给你：恭喜你，幼儿园毕业了！", function () { sc33({ w: dun114({ t: "day", h: gAt(96, 318, 1.04, wal114("stand", {})) }) }); say68("e5", "card", function () { SFX.fan29(); setG("wld", crd116()); }); H9("e5", 1700); }],
        ["z1", "A sentence starts with a capital letter, and it ends with an end mark.", "句子开头用大写字母，句子最后用句末标点", lit33(1, "z1")],
        ["z2", "Only a dot: period. The dog runs. Say it with me: period!", "只有一个点，就是句号", lit33(2, "z2")],
        ["z3", "A hook over a dot: question mark. Who is it? Say it with me: question mark!", "弯钩加一个点，就是问号", lit33(3, "z3")],
        ["z4", "A line over a dot: exclamation mark. I jump! Say it with me: exclamation mark!", "一竖加一个点，就是感叹号", lit33(4, "z4")],
        ["f1", "This evening there is a party for you! Walrus rides down to the beach. Oh no! The wheels!", "今晚要为你开派对！海象骑车下海滩。哎呀！轮子掉了！", function () { document.body.classList.remove("posterMode"); sc33({ w: acc116(0) }); say68("f1", "Oh", function () { SFX.boing(); mov98(2600, function (u) { return acc116(0.4 + 0.6 * u); }); }); mov98(3000, function (u) { return acc116(0.4 * u); }); H9("f1", 1700); }],
        ["f2", "Walrus is fine, but the wheels are gone! Play the games and help!", "海象没事，可是轮子都滚跑了！快去游戏里帮忙吧！", function () { sc33({ w: acc116(1) }); at33("f2", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("f2", 1300); }]
      ]
    }
  ];
