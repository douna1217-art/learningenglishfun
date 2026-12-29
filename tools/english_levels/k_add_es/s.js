  /* ===================== Who Drums in the Kitchen?: one dish, more than one: dishes (Kindergarten, L.K.1.c) ===================== */
  // the grown-up voice (t) teaches everything; nobody else talks
  var XL13 = {}, SPK9 = {};
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  function TAP48(key, en, zh, hint, ini, z, ok, okzh, onOk) { return [key, en, zh, function () { ini(); setG("its", itm("k0", z)); }, { act9: "car", tp: true, items: ["k0"], ans: 0, hint: hint, good: function () { SFX.pop(); return 100; }, ok: [key + "ok", ok, okzh], nos: [null], onOk: function () { TK33++; setG("its", ""); onOk(key + "ok"); } }]; }
  function CHS54(key, q) { return PIC29(key, q.n, q.ans, q.card, q.ini, q.en, q.zh, q.ok, q.okzh, q.nos, { free: q.free, hint: q.hint, bad: function (i) { SFX.boing(); if (q.bad) q.bad(i); return shkc23("p" + i); }, back: q.back, good: function (i) { SFX.pop(); if (q.pick) q.pick(i); return q.free ? 600 : 200; }, onOk: function () { TK33++; q.done(key + "ok"); } }); }
  function lg33(key, m) { Object.keys(m).forEach(function (id) { var a = wAt(key, m[id][0]); glow20(id, a, a + 1500); }); }
  function lit33(n, key, m) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.whoosh(); lg33(key, m); H9(key, 900); }; }
  var NW = L64("naming word", "item"), NW = L64("naming word", "item"), AW = L64("action word", "act"), VB = L64("verb", "act");
  function say68(k, w, f, nth) { at33(k, w, f, nth || 1, -150); }
function sd72(L, hi) { setG("ui", sde72(L, hi)); }
  // the drum answers after the voice: n beats
  function dr78(k, n, y) { lt33(function () { bea78(n, y); }, (DUR[k] || 3000) + 120); }
  // the drum shows its beats as lamps while it sounds
  function bea78(n, y) { for (var i = 1; i <= n; i++) (function (i) { lt33(function () { SFX.tin78(); setG("ui", bts78(n, 300, y || 40, i, 1.3)); }, (i - 1) * 420); })(i); }
  var S = [
    { // 0 the kitchen at night
      start: function () {},
      steps: [
        ["a0", "It is night in our little restaurant. Tomorrow we open! And then... Crash!", "明天餐厅就要开业了，半夜却“哐当”一声！", function () { sc33({ w: ktc78("", { night: 1, fridge: 2, cup: 1 }) }); say68("a0", "Crash", function () { SFX.clang(); rol78(); }); H9("a0", 2600); }],
        ["a1", "One dish! Who did that? Nobody is here!", "一个盘子！是谁弄的？", function () { sc33({ w: ktc78(gAt(400, 306, 1.3, thg78("dish", { flat: 1 })), { night: 1, fridge: 2, cup: 1 }) }); say68("a1", "Who", function () { SFX.pop(); add22(qst72(400, 210)); }); H9("a1", 1000); }],
        TAP48("aq0", "Where are the other dishes? Tap the cupboard!", "别的盘子还在吗？点一下柜子！", "Tap the cupboard <small>点一下柜子</small>", function () { sc33({ w: ktc78(gAt(400, 306, 1.3, thg78("dish", { flat: 1 })), { night: 1, fridge: 2, cup: 1 }) }); }, zon48(490, 34, 180, 130), "The dishes are all here! But look! Little paw prints on the floor! Who was that?", "盘子都在！可是地上有小脚印！是谁来过？", function (k) { SFX.crk60(); setG("wld", ktc78(gAt(400, 312, 1.3, thg78("dish", { flat: 1 })), { night: 1, fridge: 2, cup: 2 })); say68(k, "Little", function () { SFX.stp72(); setG("wld", ktc78(gAt(400, 322, 1.3, thg78("dish", { flat: 1 })), { night: 1, fridge: 2, cup: 2, prints: 1 })); }); say68(k, "Who", function () { add22(qst72(300, 200)); }); H9(k, 1300); })
      ]
    },
    { // 1 the talking pipe
      start: function () {},
      steps: [
        ["b0", "Here comes our cook, the bear! It says into the old pipe: Dish! Now listen!", "熊厨师对着老管子说了一个词。听！", function () { sc33({ w: pip78("stand") }); say68("b0", "Dish", function () { setG("wld", pip78("wave", 0)); }); dr78("b0", 1, 296); H9("b0", 5200); }],
        ["b1", "Somebody drums! Now the cook says: Dishes! Listen!", "有人敲鼓！再说一个词，听听有什么不同！", function () { sc33({ w: pip78("stand") }); say68("b1", "Dishes", function () { setG("wld", pip78("wave", 1)); }); dr78("b1", 2, 296); H9("b1", 6000); }],
        ["b2", "Clap with me! Each clap is a beat. Dish. Dishes. One more beat!", "跟我一起拍手，拍一下就是一拍。dishes 多一拍！", function () { sc33({ w: ktc78(gAt(300, 316, 1.6, cok78("clap")), { cup: 2 }) }); say68("b2", "Dish", function () { SFX.clap(); setG("wld", brd78("dish", 1, 0, 1)); }); say68("b2", "Dishes", function () { SFX.clap(); setG("wld", brd78("dish", 2, 1, 2, 1)); lt33(function () { SFX.clap(); setG("wld", brd78("dish", 2, 1)); }, 380); }); H9("b2", 1600); }],
        ["b3", "One: dish. More than one: dishes. We add two letters, e and s, and we hear one more beat.", "一个：dish。不止一个：dishes，名词后面加 es，多一拍。", function () { sc33({ w: "" }); two78("dish", "b3"); H9("b3", 1600); }],
        TAP48("bq0", "Now you! Send a word! Tap the brush!", "你也来发一个词！点一把刷子！", "Tap the brush <small>点一把刷子</small>", function () { sc33({ w: snd78() }); }, zon48(160, 70, 230, 230), "Brush!", "听，几拍？", function (k) { SFX.whoosh(); setG("wld", snd78(0)); dr78(k, 1, 296); H9(k, 5600); }),
        TAP48("bq1", "And now, tap the brushes!", "再点好多把刷子！", "Tap the brushes <small>点好多把刷子</small>", function () { sc33({ w: snd78() }); }, zon48(440, 70, 230, 230), "Brushes! One more beat!", "加 es，多了一拍！", function (k) { SFX.whoosh(); setG("wld", snd78(1)); dr78(k, 2, 296); H9(k, 6200); })
      ]
    },
    { // 2 the mountain of foam
      start: function () {},
      steps: [
        ["c0", "The cook washes up. So much foam! What is in there? Listen to the drum!", "好多泡沫！里面是什么？听鼓声！", function () { sc33({ w: foa78(0) }); SFX.bub48(); say68("c0", "What", function () { add22(qst72(400, 90)); }); dr78("c0", 2, 34); H9("c0", 6000); }],
        CHS54("cq0", { n: 2, ans: 1, card: function (i) { return gAt([165, 435][i], 176, 1, R30(-118, -122, 236, 256, 20, "#fff", K19, 6) + crd78("glass", i, -104, -110, 208, 160) + wrd78("glass", i, 0, 110, 50)); }, ini: function () { sc33({ w: R30(0, 0, 600, 330, 0, "#CDEBFA") }); dr78("cq0", 2, 28); }, en: "What did the drum say? Glass, or glasses? Tap!", zh: "鼓说的是哪一个？点一点！", ok: "Yes! Glasses! Two beats!", okzh: "听对了！", nos: [["cq0no0", "Glass. This is one beat. The drum has one more beat! Glasses!", "glass 只有一拍。鼓敲了几下？"], null], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { setG("its", ""); setG("ui", ""); setG("wld", brd78("glass", 2, 1)); H9(k, 1200); } }),
        TAP48("cq1", "Is it true? Blow the foam away! Tap it!", "真的吗？点一下，把泡沫吹开！", "Tap the foam <small>点一下泡沫</small>", function () { sc33({ w: foa78(0) }); }, zon48(410, 60, 330, 220), "Glasses! The drum tells the truth! But who is the drummer?", "鼓没有骗人！可是，敲鼓的是谁？", function (k) { SFX.whoosh(); tw33(900, function (u) { setG("wld", foa78(u)); }, function () { SFX.jin29(1); }); say68(k, "who", function () { add22(qst72(110, 60)); }); H9(k, 1400); })
      ]
    },
    { // 3 the sports broadcast
      start: function () {},
      steps: [
        ["d0", "Hello, sports fans! Today our words jump! Cup: one jump. Cups: one jump!", "体育直播！今天，单词来跳格子！", function () { sc33({ w: spo78("", 0, 0) }); SFX.fan29(); hop78("d0", "Cup", "cup", 0, 1); hop78("d0", "Cups", "cup", 1, 1); H9("d0", 1500); }],
        ["d1", "Now box: one jump. Boxes: one jump, two jumps!", "boxes 多跳了一下！", function () { sc33({ w: spo78("", 0, 0) }); hop78("d1", "box", "box", 0, 1); hop78("d1", "Boxes", "box", 1, 2); say68("d1", "two", function () { SFX.cheer(); }); H9("d1", 1800); }],
        ["d2", "Some words get one letter, s: cup, cups. Some words get two letters, e and s: box, boxes. One more beat!", "有的名词加 s，有的名词加 es。加 es 多一拍。", function () { sc33({ w: spo78("", 0, 0) }); say68("d2", "cup", function () { SFX.pop(); setG("wld", rul78(1)); }); say68("d2", "box", function () { SFX.pop(); setG("wld", rul78(2)); }); H9("d2", 1800); }],
        CHS54("dq0", { n: 3, ans: 1, card: function (i) { return pc78(i, [["box", 0], ["box", 1], ["cup", 1]][i]); }, ini: function () { sc33({ w: "" }); setG("wld", R30(0, 0, 600, 330, 0, "#D9F2C4")); }, en: "Listen! Boxes! Where are the boxes? Tap!", zh: "听一听，点一点！", ok: "Yes! Boxes! More than one!", okzh: "答对了！", nos: [["dq0no0", "This is one box. Listen for one more beat! Boxes!", "这里只有一个。听听有没有多一拍！"], null, ["dq0no2", "These are cups. Where are the boxes?", "这些是杯子。再听一听！"]], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { SFX.cheer(); setG("its", ""); setG("wld", brd78("box", 2, 1)); H9(k, 1500); } }),
        CHS54("dq1", { n: 3, ans: 0, card: function (i) { return pc78(i, [["peach", 0], ["cup", 0], ["peach", 1]][i]); }, ini: function () { sc33({ w: "" }); setG("wld", R30(0, 0, 600, 330, 0, "#D9F2C4")); }, en: "Listen again! Peach! Where is the peach? Tap!", zh: "再听一听，这次有几拍？", ok: "Yes! Peach! Only one!", okzh: "答对了！只有一个。", nos: [null, ["dq1no1", "This is a cup. Where is the peach?", "这是杯子。再听一听！"], ["dq1no2", "These are peaches. More than one! Listen! Peach! One beat!", "这里不止一个。再听一听，只有一拍！"]], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { SFX.pop(); setG("its", ""); setG("wld", brd78("peach", 2, 1)); H9(k, 1500); } })
      ]
    },
    { // 4 the wall of pans
      start: function () {},
      steps: [
        ["e0", "The paw prints end here. It is dark. The cook turns on the lamp. Oh! So many faces!", "脚印到这里就没有了。灯一亮……哇！", function () { sc33({ w: hal78(0) }); say68("e0", "lamp", function () { SFX.click(); }); say68("e0", "Oh", function () { SFX.big51(); setG("wld", hal78(1)); }); H9("e0", 1300); }],
        ["e1", "The cook asks: Who are you? Fox, or foxes? Listen!", "是一只，还是好多只？听鼓声！", function () { sc33({ w: hal78(1) }); dr78("e1", 1, 300); H9("e1", 5600); }],
        CHS54("eq0", { n: 2, ans: 0, card: function (i) { return gAt([165, 435][i], 176, 1, R30(-118, -122, 236, 256, 20, "#fff", K19, 6) + crd78("fox", i, -104, -112, 208, 164) + wrd78("fox", i, 0, 110, 50)); }, ini: function () { sc33({ w: R30(0, 0, 600, 330, 0, "#5A4A78") }); dr78("eq0", 1, 28); }, en: "What did the drum say? Fox, or foxes? Tap!", zh: "鼓说的是哪一个？点一点！", ok: "Yes! Fox! One beat! Look! One little fox with two spoons!", okzh: "只有一只小狐狸！", nos: [null, ["eq0no1", "Foxes. This is two beats. The drum has only one beat! Listen again!", "foxes 有两拍。鼓敲了几下？"]], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { SFX.pop(); setG("its", ""); setG("ui", ""); setG("wld", hal78(1)); say68(k, "Look", function () { SFX.jin29(1); setG("wld", hal78(1, "stand")); }); H9(k, 1500); } }),
        ["e3", "It puts on a big hat. Look! Now there is a hat in every pan! The pans are like mirrors!", "锅像镜子一样，照出来的都是同一只狐狸！", function () { sc33({ w: hal78(1, "stand") }); say68("e3", "hat", function () { SFX.pop(); setG("wld", hal78(2, "stand")); }); H9("e3", 1500); }],
        ["e4", "Why does the fox drum at night? It wants to play music for our guests! Our eyes say foxes, but the drum says fox!", "它在练习，想给客人演奏！", function () { sc33({ w: hal78(2, "drum") }); [0, 800, 1600, 2400].forEach(function (t) { lt33(SFX.tin78, 300 + t); }); H9("e4", 1300); }]
      ]
    },
    { // 5 say it and clap it, the poster, to the games
      start: function () {},
      steps: [
        ["f0", "Say it and clap it with me! Dish. Dishes.", "一起说，一起拍！", function () { clp78("f0", "dish"); }],
        ["f1", "Glass. Glasses.", "一起说，一起拍！", function () { clp78("f1", "glass"); }],
        ["f2", "Box. Boxes.", "一起说，一起拍！", function () { clp78("f2", "box"); }],
        ["f3", "Fox. Foxes.", "一起说，一起拍！", function () { clp78("f3", "fox"); }],
        ["z1", "One: dish, brush, glass, box, fox.", "一个", lit33(1, "z1", {})],
        ["z2", "More than one: dishes, brushes, glasses, boxes, foxes.", "不止一个", lit33(2, "z2", {})],
        ["z3", "One: dish. More than one: dishes. We add two letters, e and s, and we hear one more beat.", "不止一个，这些名词后面加 es，多一拍", lit33(3, "z3", {})],
        ["z4", "Tonight we open! Little fox, do you want to help? Yes! But the hat falls over its eyes! And nothing is ready! Can you help, too? Play the games!", "今晚开业，可是什么都没准备好！你也来帮忙吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: rst78(gAt(120, 318, 1.15, cok78("stand")) + gAt(470, 318, 1.25, fox78("stand", { hat: 1 }))) }); say68("z4", "Yes", function () { SFX.pop(); setG("wld", rst78(gAt(120, 318, 1.15, cok78("wave")) + gAt(470, 318, 1.25, fox78("jump", { hat: 1 })))); }); say68("z4", "falls", function () { SFX.boing(); setG("wld", rst78(gAt(120, 318, 1.15, cok78("stand")) + gAt(470, 318, 1.25, fox78("stand", { hat: 2 })))); }); at33("z4", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("z4", 1300); }]
      ]
    }
  ];
  // the rabbit jumps a square with every beat of the word
  function hop78(k, w, base, many, n) { say68(k, w, function () { var i = 0; (function go() { if (i >= n) return; var a = i++; SFX.boi66(); tw33(300, function (u) { setG("wld", spo78(base, many, a + u, n)); }, function () { setG("wld", spo78(base, many, a + 1, n)); go(); }); })(); }); }
  function clp78(k, w) { var L = w.charAt(0).toUpperCase() + w.slice(1); sc33({ w: stg78(w, 0) }); say68(k, L, function () { SFX.clap(); setG("wld", stg78(w, 1)); }); say68(k, L + "es", function () { SFX.clap(); setG("wld", stg78(w, 2)); lt33(SFX.clap, 380); }); H9(k, 3000); }
