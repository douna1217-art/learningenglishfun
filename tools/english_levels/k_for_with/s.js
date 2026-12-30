  /* ===================== The Mystery Soup: for, with (Kindergarten, L.K.1.e) ===================== */
  // the grown-up voice (t) teaches everything
  var XL13 = {}, SPK9 = {};
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  function TAP48(key, en, zh, hint, ini, z, ok, okzh, onOk, good) { return [key, en, zh, function () { ini(); setG("its", itm("k0", z)); }, { act9: "car", tp: true, items: ["k0"], ans: 0, hint: hint, good: function () { SFX.pop(); return good ? good() : 100; }, ok: [key + "ok", ok, okzh], nos: [null], onOk: function () { TK33++; setG("its", ""); onOk(key + "ok"); } }]; }
  function PLC48(key, q) { return [key, q.en, q.zh, function () { q.ini(); setG("its", q.z.map(function (z, i) { return itm("k" + i, z); }).join("")); }, { act9: "car", tp: true, items: q.z.map(function (z, i) { return "k" + i; }), ans: q.ans, hint: q.hint, bad: function () { SFX.boing(); return 100; }, good: function () { SFX.pop(); return 100; }, ok: [key + "ok", q.ok, q.okzh], nos: q.nos, onOk: function () { TK33++; setG("its", ""); q.done(key + "ok"); } }]; }
  function CHS54(key, q) { return PIC29(key, q.n, q.ans, q.card, q.ini, q.en, q.zh, q.ok, q.okzh, q.nos, { free: q.free, hint: q.hint, bad: function (i) { SFX.boing(); return shkc23("p" + i); }, back: q.back, good: function (i) { SFX.pop(); return q.free ? 600 : 200; }, onOk: function () { TK33++; q.done(key + "ok"); } }); }
  function lit33(n, key) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.whoosh(); H9(key, 900); }; }
  function say68(k, w, f, nth) { at33(k, w, f, nth || 1, -150); }
  function mov98(ms, f, end) { tw33(ms, function (u) { setG("wld", f(u)); }, end); }
  // two sneezes behind the hills: a loud one and a tiny one
  function two101(ms) { lt33(function () { SFX.ach99(1); }, ms); lt33(function () { SFX.ach99(0); }, ms + 2300); }
  var HT98 = "Tap a picture <small>点一幅图</small>", SW101 = "Tap the switch <small>点一下拉杆</small>";
  var S = [
    { // 0 the rainy street, very close
      start: function () {},
      steps: [
        ["a0", "It is a rainy evening. Duck has two dinners: a big bowl of soup, and a little cup of milk.", "下雨的晚上，小鸭要送两份晚餐：一大碗汤，一小杯牛奶", function () { sc33({ w: str99({ lit: 540, h: dkc101(700, 306, 0.8, { lid: 1, steam: 3, roll: 1 }) }) }); SFX.rai99(); mov98(3600, function (u) { return str99({ lit: 540, h: dkc101(60 + 330 * u, 306, 0.9, { lid: 1, steam: 3, roll: u < 1 }) }); }); H9("a0", 1300); }],
        ["a1", "Two cards! But look, the rain washed the names away! Who is the soup for? Who is the milk for?", "有两张卡片！可是雨把名字冲掉了！汤是给谁的？牛奶是给谁的？", function () { sc33({ w: clo101({}) }); SFX.rai99(); say68("a1", "cards", function () { SFX.pop(); setG("wld", clo101({ cards: 1 })); }); H9("a1", 1500); }],
        TAP48("aq0", "Here lives Frog. Is the soup for Frog? Tap the door!", "这里住着青蛙。汤是给青蛙的吗？点一下门！", "Tap the door <small>点一下门</small>", function () { sc33({ w: frd101(0) }); }, zon48(114, 108, 130, 186), "Oh no! The bowl is much too big for Frog! The soup is for somebody very, very big!", "哎呀！这碗比青蛙还大！汤一定是给一个很大很大的朋友的！", function (k) { SFX.tap(); sc33({ w: frd101(1) }); H9(k, 1500); }),
        ["a2", "Listen!", "听！", function () { sc33({ w: str99({ lit: 540, h: dkc101(330, 306, 0.9, { lid: 1, steam: 3 }) }) }); two101(1500); lt33(function () { add22('<path d="M470 60 l-30 -12 M462 84 h-34 M470 108 l-30 12"' + s19("#FFE98A", 9) + "/>"); }, 1500); lt33(function () { add22('<path d="M560 130 l14 -8 M562 142 h16 M560 154 l14 8"' + s19("#FFE98A", 5) + "/>"); }, 3800); hold9(5400); }],
        ["a3", "One was loud, and one was very, very soft. What is that? Is it an echo?", "一个很响，一个很轻很轻。那是什么？是回声吗？", function () { sc33({ w: str99({ lit: 540, h: dkc101(330, 306, 0.9, { lid: 1, steam: 3 }) }) }); say68("a3", "What", function () { add22(qst72(470, 90)); }); H9("a3", 1300); }]
      ]
    },
    { // 1 the gift show on television
      start: function () {},
      steps: [
        PLC48("bq0", { en: "Frog watches the gift show! Monkey has a hat for Bear. Who gets the hat? Tap!", zh: "青蛙在看礼物节目！帽子会给谁？点一点！", ini: function () { sc33({ w: gvs101("monkey", "bear", 0, 0) }); SFX.fan29(); }, z: [zon48(150, 120, 150, 176, 1), zon48(440, 120, 160, 176, 1)], ans: 1, hint: "Tap who gets the hat <small>点一点得到帽子的朋友</small>", ok: "Bear gets the hat! Monkey has a hat for Bear.", okzh: "大熊得到了帽子！", nos: [["bq0no0", "Monkey has the hat now. The word for tells who gets it: for Bear.", "帽子现在在小猴手里。for 表示给谁：给大熊。"], null], done: function (k) { SFX.for99(); sc33({ w: gvs101("monkey", "bear", 0, 0) }); mov98(1700, function (u) { return gvs101("monkey", "bear", u, Math.min(1, u * 1.3)); }, SFX.ding); say68(k, "for", function () { add22(wrd101(0, 300, 74)); }); H9(k, 1500); } }),
        ["b1", "Now the other way round! Bear has a hat for Monkey. Monkey gets the hat!", "现在反过来！这次小猴得到了帽子", function () { sc33({ w: gvs101("bear", "monkey", 0, 0) }); say68("b1", "Bear", function () { mov98(2100, function (u) { return gvs101("bear", "monkey", Math.max(0, (u - 0.3) / 0.7), Math.min(1, u * 1.4)); }, SFX.ding); }); say68("b1", "for", function () { SFX.for99(); add22(wrd101(0, 300, 74)); }); H9("b1", 1500); }],
        ["b2", "The word for tells who gets it. The hat is, for, Bear. The word for is a preposition.", "for 是介词，表示给谁", function () { sc33({ w: frm101(0, 0) }); say68("b2", "gets", function () { SFX.ding(); add22(lbl101(0, "who gets it", 450, 38)); }); say68("b2", "hat", function () { setG("wld", frm101(0, 1)); }); say68("b2", "for", function () { SFX.for99(); setG("wld", frm101(0, 2)); }, 2); say68("b2", "Bear", function () { setG("wld", frm101(0, 3)); }); H9("b2", 1500); }],
        CHS54("bq1", { n: 3, ans: 0, card: gif101, ini: function () { sc33({ w: tvs101("") }); }, en: "Mom has a ball for the dog! Tap the picture!", zh: "点一点对的图！", ok: "Yes! Mom has a ball for the dog! But who is the soup for?", okzh: "答对了！小狗得到了球。可是汤是给谁的呢？", nos: [null, ["bq1no1", "Here the cat gets the ball. The word for tells who gets it: for the dog.", "这里是小猫得到球。for 表示给谁：给小狗。"], ["bq1no2", "Here Mom gets the ball. The word for tells who gets it: for the dog.", "这里是妈妈得到球。for 表示给谁：给小狗。"]], hint: HT98, done: function (k) { SFX.for99(); var f = function (u) { return tvs101(gAt(160, 294, 1.12, who68("mom", {})) + gAt(430, 294, 1.2, sit46("dog", {})) + rib99(214, 226, 376, 236, u) + gAt(222 + 158 * u, 220 - 50 * Math.sin(3.14 * u) + 50 * u, 1.3, '<circle r="15" fill="#E5324E"' + s19(K19, 4) + '/><path d="M-13 3 q13 8 26 0" fill="none"' + s19("#fff", 4) + "/>")); }; sc33({ w: f(0) }); mov98(1700, f); say68(k, "But", function () { sc33({ w: clo101({ cards: 1, st: 2 }) }); add22(qst72(352, 60)); }); H9(k, 1300); } })
      ]
    },
    { // 2 the disco in the house of Bear, the word switch
      start: function () {},
      steps: [
        ["c0", "Music! Here lives Bear. Is the little cup for Bear? No! It is much too small!", "有音乐！这里住着大熊。小杯子是给大熊的吗？不是，太小了！", function () { sc33({ w: dis101(gAt(300, 300, 1.4, fig99("bear", "dance", {}))) }); SFX.mus101(); say68("c0", "Is", function () { SFX.pop(); setG("wld", big101()); }); H9("c0", 1300); }],
        ["c1", "Bear dances with Duck. Together!", "一起跳舞！", function () { sc33({ w: dnc101(1) }); SFX.mus101(); say68("c1", "with", function () { SFX.wit99(); add22(wrd101(1, 470, 60)); }); H9("c1", 5000); }],
        ["c2", "The word with tells who is together. Bear dances, with, Duck. The word with is a preposition, too.", "with 也是介词，表示和谁在一起", function () { sc33({ w: frm101(1, 0) }); say68("c2", "together", function () { SFX.ding(); add22(lbl101(1, "together", 490, 44)); }); say68("c2", "Bear", function () { setG("wld", frm101(1, 1)); }); say68("c2", "with", function () { SFX.wit99(); setG("wld", frm101(1, 2)); }, 2); say68("c2", "Duck", function () { setG("wld", frm101(1, 3)); }); H9("c2", 1500); }],
        TAP48("cq0", "This is the word switch! It changes only one little word. What will Duck do? Tap the switch!", "这是单词拉杆，它只换一个小词。小鸭会怎么样？点一下拉杆！", SW101, function () { sc33({ w: dnc101(1, { s: 1, sw: 1 }) }); }, zon48(484, 2, 220, 104), "For! Bear dances for Duck. Duck watches and claps!", "变成 for 了！小鸭坐着看，还拍手呢！", function (k) { SFX.for99(); SFX.mus101(); sc33({ w: dnc101(0, { s: 1, sw: 1 }) }); H9(k, 3000); }),
        TAP48("cq1", "Once more! Tap the switch!", "再来一次！点一下拉杆！", SW101, function () { sc33({ w: dnc101(0, { s: 1, sw: 1 }) }); }, zon48(484, 2, 220, 104), "With! Bear dances with Duck. One little word, and everything changes!", "变成 with 了！换一个小词，画面就全变了！", function (k) { SFX.wit99(); SFX.mus101(); sc33({ w: dnc101(1, { s: 1, sw: 1 }) }); H9(k, 3000); }),
        CHS54("cq2", { n: 3, ans: 1, card: sng101, ini: function () { sc33({ w: dis101("") }); }, en: "The cat sings with the dog! Tap the picture!", zh: "点一点对的图！", ok: "Yes! The cat sings with the dog. Both sing together!", okzh: "答对了！它们俩一起唱！", nos: [["cq2no0", "Here only the cat sings. The word with tells who is together.", "这里只有小猫在唱。with 表示一起。"], null, ["cq2no2", "Here only the dog sings. The word with tells who is together.", "这里只有小狗在唱。with 表示一起。"]], hint: HT98, done: function (k) { SFX.wit99(); SFX.mus101(); sc33({ w: dis101(gAt(180, 300, 1.3, ani76("cat", "sing", {})) + gAt(430, 300, 1.3, '<g transform="scale(-1 1)">' + ani76("dog", "sing", {}) + "</g>") + not99(150, 110, "#FFD23F") + not99(440, 120, "#8FD6FA")) }); say68(k, "together", function () { add22(rin99(300, 180, 1.1)); }); H9(k, 1700); } })
      ]
    },
    { // 3 the echo experiment
      start: function () {},
      steps: [
        TAP48("dq0", "The rain stops. Is it an echo? Tap Duck, and listen!", "雨停了。那是回声吗？点一下小鸭，仔细听！", "Tap Duck <small>点一下小鸭</small>", function () { sc33({ w: val101() }); }, zon48(134, 180, 150, 140), "Duck calls, and the hills call back. An echo is the same voice, only softer.", "小鸭喊一声，山就回一声。回声是同一个声音，只是更轻", function (k) { sc33({ w: val101({ w: [[196, 224, 1.2]] }) }); say68(k, "hills", function () { setG("wld", val101({ w: [[196, 224, 1.2], [310, 150, 0.9], [420, 120, 0.6]] })); }); H9(k, 1300); }, function () { SFX.hel101(); setG("wld", val101({ w: [[196, 224, 1.2]] })); lt33(function () { setG("wld", val101({ w: [[196, 224, 1.2], [310, 150, 0.9]] })); }, 1050); lt33(function () { setG("wld", val101({ w: [[196, 224, 1.2], [310, 150, 0.9], [420, 120, 0.6]] })); }, 2050); return 3100; }),
        ["d1", "Now listen again!", "现在再听一次！", function () { sc33({ w: val101() }); two101(1900); lt33(function () { setG("wld", val101({ w: [[430, 200, 2]] })); }, 1900); lt33(function () { setG("wld", val101({ w: [[540, 180, 0.7]] })); }, 4200); hold9(6000); }],
        ["d2", "One voice is deep, and one voice is high. That is no echo! There are two of them! Quick, to the big house!", "一个声音低，一个声音高。这不是回声，他们有两个！快去那座大房子！", function () { sc33({ w: val101({ w: [[430, 200, 2], [540, 180, 0.7]] }) }); say68("d2", "two", function () { SFX.ding(); add22(txt80("1", 400, 130, 60, "#FFD23F") + txt80("2", 520, 130, 60, "#FFD23F")); }); H9("d2", 1300); }]
      ]
    },
    { // 4 the big house
      start: function () {},
      steps: [
        TAP48("eq0", "Knock, knock! Who lives here? Tap the door!", "咚咚！谁住在这里？点一下门！", "Tap the door <small>点一下门</small>", function () { sc33({ w: doo101(0) }); }, zon48(356, 24, 230, 268), "Elephant! And little Mouse! Both are sick.", "是大象！还有小老鼠！他们俩都生病了", function (k) { sc33({ w: doo101(1) }); say68(k, "Mouse", function () { SFX.pop(); setG("wld", sck101({})); }); H9(k, 1700); }, function () { SFX.ach99(1); lt33(function () { SFX.boing(); setG("wld", doo101(1)); }, 1100); lt33(function () { SFX.ach99(0); }, 1700); return 2600; }),
        PLC48("eq1", { en: "Who is the big bowl of soup for? Tap a friend!", zh: "这一大碗汤是给谁的？点一个朋友！", ini: function () { sc33({ w: sck101({}) }); }, z: [zon48(168, 60, 240, 150, 1), zon48(346, 116, 104, 90, 1)], ans: 0, hint: "Tap a friend <small>点一个朋友</small>", ok: "Yes! The soup is for Elephant, and the milk is for Mouse!", okzh: "对了！两份晚餐都找到主人了！", nos: [null, ["eq1no1", "Mouse is much too little for this bowl! The soup is for somebody very big.", "小老鼠太小了！汤是给一个很大的朋友的。"]], done: function (k) { sc33({ w: sck101({ f: "happy" }) }); say68(k, "for", function () { SFX.for99(); mov98(700, function (u) { return sck101({ f: "happy", rb: u }); }); }); say68(k, "for", function () { SFX.for99(); mov98(700, function (u) { return sck101({ f: "happy", rm: u, wave: 1 }); }); }, 2); H9(k, 1700); } }),
        ["e1", "Mouse is with Elephant. So nobody is alone!", "这样谁也不孤单！", function () { sc33({ w: sck101({ f: "happy", wave: 1, cart: 0 }) }); say68("e1", "with", function () { SFX.wit99(); add22(wrd101(1, 330, 50)); }); H9("e1", 1700); }]
      ]
    },
    { // 5 the rule, the poster, to the games
      start: function () {},
      steps: [
        ["f0", "Who gets it? We say: for. Who is together? We say: with.", "给谁用 for，和谁一起用 with", function () { sc33({ w: rul101(1) }); say68("f0", "for", SFX.for99); say68("f0", "Who", function () { setG("wld", rul101(2)); }, 2); say68("f0", "with", SFX.wit99); H9("f0", 1500); }],
        ["f1", "Say it with me! The soup is for Elephant. Mouse is with Elephant.", "跟我一起说！", function () { sc33({ w: sck101({ f: "happy", wave: 1, rb: 1 }) }); say68("f1", "for", function () { add22(wrd101(0, 290, 46)); }); say68("f1", "Mouse", function () { setG("ui", ""); setG("wld", sck101({ f: "happy", wave: 1 })); }); say68("f1", "with", function () { add22(wrd101(1, 330, 46)); }, 2); H9("f1", 12000); }],
        ["z1", "The word for tells who gets it. The soup is for Elephant.", "for 是介词，表示给谁", lit33(1, "z1")],
        ["z2", "The word with tells who is together. Mouse is with Elephant.", "with 是介词，表示和谁在一起", lit33(2, "z2")],
        ["z3", "Bear dances for Duck. Bear dances with Duck. One little word changes everything!", "一个小词，意思就全变了！", lit33(3, "z3")],
        ["z4", "Elephant is still sad and cold. What does a sick friend need? Friends! Play the games and help!", "大象还是有点难过，身上也冷。生病的朋友需要什么？需要朋友！快去游戏里帮忙吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: sck101({ cart: 0 }) }); say68("z4", "cold", function () { SFX.tru99(0); }); at33("z4", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("z4", 1300); }]
      ]
    }
  ];
