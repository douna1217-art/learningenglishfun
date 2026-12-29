  /* ===================== What Can the Penguin Do?: naming word + can + action word (Kindergarten, L.K.1.b) ===================== */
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
  var S = [
    { // 0 the harbour
      start: function () {},
      steps: [
        ["a0", "Welcome to our little ship! But look! The barrel moves! And there is water on the floor!", "木桶自己会动！里面有什么？", function () { sc33({ w: brs74(0) }); wob74(0, 5200); say68("a0", "moves", function () { SFX.bump50(); }); say68("a0", "water", function () { SFX.pop(); add22(qst72(300, 40)); }); H9("a0", 1000); }],
        TAP48("aq0", "Who is in there? Knock on the barrel! Tap it!", "敲一敲木桶！点一下！", "Tap the barrel <small>点一下木桶</small>", function () { sc33({ w: brs74(0) }); }, zon48(300, 90, 220, 230), "Somebody knocks back! We pull off the cloth. Oh! A little penguin!", "有人在里面敲呢！原来是……", function (k) { knk74(0); knk74(900); wob74(700, 1500); say68(k, "pull", function () { SFX.whoosh(); }); say68(k, "Oh", function () { SFX.jin29(1); sc33({ w: brs74(1) }); }); H9(k, 1200); }),
        ["a2", "The penguin points to the sea. The captain says: No, no! Too deep!", "它想去海里，船长不让！", function () { sc33({ w: "" }); setG("wld", dck74(gAt(210, 296, 2, cap74("stand")) + gAt(420, 296, 1.8, act74("penguin", "point", { wet: 1 })))); say68("a2", "captain", function () { setG("wld", dck74(gAt(210, 296, 2, cap74("wave")) + gAt(420, 296, 1.8, act74("penguin", "sad", { wet: 1 })))); SFX.boing(); }); H9("a2", 1000); }],
        ["a3", "Our friends all have a badge. It shows what they can do. But this badge is empty! What can the penguin do?", "只有它的徽章是空的！小企鹅会什么呢？", function () { sc33({ w: "" }); setG("wld", dck74("")); ["fish", "bird", "monkey", "dog", "rabbit"].forEach(function (w, i) { lt33(function () { SFX.pop(); add22(pop59(gAt(64 + i * 118, 92, 1.1, bdg74(w)))); }, 500 + i * 420); }); say68("a3", "empty", function () { SFX.big51(); add22(pop59(gAt(390, 236, 1.3, bdg74())) + pop59(gAt(230, 300, 1.35, act74("penguin", "sad", { wet: 1 })))); }); H9("a3", 1500); }]
      ]
    },
    { // 1 the fish
      start: function () {},
      steps: [
        TAP48("bq0", "Look into the water! Something yellow! There it is again! Tap the water and catch it!", "水里有个黄色的东西！点一下，抓住它！", "Tap the water <small>点一下水里</small>", function () { sc33({ w: msk74(mg72("mvA", -90, 170, 1.2, act74("fish", "swim"))) }); fls74(); }, zon48(300, 60, 500, 220, 1), "It is a fish! The fish can swim!", "抓到了！", function (k) { SFX.spl68(); sc33({ w: msk74(gAt(300, 170, 2.1, act74("fish", "swim"))) }); H9(k, 1200); }),
        ["b1", "First comes the " + NW + ": fish. Then can. Then the " + AW + ": swim.", "can 就是“会”。先说名词，再说 can，最后说动词。", function () { sc33({ w: "" }); bld74("fish", "swim", "b1", ["fish", "can", "swim"]); H9("b1", 1400); }],
        ["b2", "The fish can swim! Say it with me! The fish can swim!", "一起说！", function () { sc33({ w: "" }); setG("wld", snt74s("fish", "swim", 3, 1)); SFX.ding(); H9("b2", 2600); }]
      ]
    },
    { // 2 the bird, the comic page, the penguin tries
      start: function () {},
      steps: [
        CHS54("cq0", { n: 3, ans: 2, card: function (i) { return anm74(i, ["dog", "fish", "bird"][i]); }, ini: function () { sc33({ w: "" }); setG("wld", shd74()); shg74(); SFX.whoosh(); }, en: "Oh! A shadow on our ship! It has two wings! Who is up there?", zh: "甲板上有个影子！谁在天上？", ok: "Yes! It is the bird! The bird can fly!", okzh: "猜对了！", nos: [["cq0no0", "This is the dog. The dog has four legs! Look for two wings!", "影子有两只翅膀！再找一找！"], ["cq0no1", "This is the fish. The fish is in the water! Look for two wings!", "影子有两只翅膀！再找一找！"], null], hint: "Tap a friend <small>点一个朋友</small>", done: function (k) { setG("its", ""); setG("wld", R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(110, 60, 0.9, "#fff") + cld65(420, 250, 1, "#fff") + gAt(300, 180, 2.1, act74("bird", "fly"))); SFX.whoosh(); H9(k, 1200); } }),
        ["c1", "Bird is the " + NW + ". Fly is the " + AW + ". The bird can fly!", "bird 是名词，fly 是动词。", function () { sc33({ w: "" }); bld74("bird", "fly", "c1", ["Bird", "can", "Fly"]); H9("c1", 1500); }],
        TAP48("cq1", "This is our comic book! The pictures do not move! Tap the book and wake them up!", "漫画里的朋友都不动！点一下，叫醒它们！", "Tap the book <small>点一下漫画</small>", function () { sc33({ w: cmc74(0) }); }, zon48(300, 20, 580, 290, 1), "The monkey can climb! The dog can run! The rabbit can jump!", "都动起来了！", function (k) { SFX.jin29(); setG("wld", cmc74(0)); ["monkey", "dog", "rabbit"].forEach(function (w, i) { say68(k, w, function () { SFX.pop(); setG("wld", cmc74(i + 1)); }); }); H9(k, 1500); }),
        CHS54("cq2", { n: 3, ans: 2, card: function (i) { return wrd74(i, "rabbit", "jump"); }, ini: function () { sc33({ w: "" }); setG("wld", R30(0, 0, 600, 330, 0, "#FFF1DC")); }, en: "The rabbit can jump! Where is the " + AW + "? What does it do? Tap it!", zh: "听一听，哪一个是动词？点一点！", ok: "Yes! Jump is the action word! The rabbit can jump!", okzh: "答对了！", nos: [["cq2no0", "Rabbit is the naming word. It tells who. What does it do? Tap the action word!", "rabbit 是名词，说的是“谁”。它做什么呢？"], ["cq2no1", "This word is can. What does the rabbit do? Tap the action word!", "这是 can。兔子做什么呢？"], null], hint: "Tap a card <small>点一张卡片</small>", done: function (k) { setG("its", ""); setG("wld", snt74s("rabbit", "jump", 3, 1)); SFX.jin29(1); H9(k, 1300); } }),
        ["c4", "And the penguin? Can it fly? One, two, three! Oh no! The penguin cannot fly!", "小企鹅也来试一试！", function () { sc33({ w: "" }); setG("wld", dck74(gAt(150, 296, 1.35, brl74({ cloth: 0 })) + mg72("mvA", 150, 194, 1.35, act74("penguin", "stand")), 1)); say68("c4", "One", function () { setG("mvA", act74("penguin", "flap")); }); say68("c4", "Oh", function () { SFX.whoosh(); tw33(800, function (u) { mt72("mvA", 150 + 200 * u, 194 - 60 * Math.sin(Math.PI * u) + 102 * u * u, 1.35); }, function () { SFX.big51(); setG("mvA", act74("penguin", "sad", { wet: 1 })); }); }); H9("c4", 1300); }],
        ["c5", "Can it climb? Up, up, up! Whoops! The penguin cannot climb the pole! What can the penguin do?", "爬杆子也不行！那它到底会什么？", function () { sc33({ w: "" }); setG("wld", dck74(mg72("mvA", 303, 296, 1.35, act74("penguin", "stand")), 1)); say68("c5", "Up", function () { setG("mvA", act74("penguin", "climb")); tw33(1600, function (u) { mt72("mvA", 303, 296 - 116 * u, 1.35); }); }); say68("c5", "Whoops", function () { SFX.whir(); setG("mvA", act74("penguin", "slide")); tw33(900, function (u) { mt72("mvA", 303, 180 + 116 * u, 1.35); }, function () { SFX.big51(); setG("mvA", act74("penguin", "sad", { wet: 1 })); }); }); say68("c5", "What", function () { add22(pop59(gAt(480, 130, 1.3, bdg74()))); }); H9("c5", 1500); }]
      ]
    },
    { // 3 the anchor
      start: function () {},
      steps: [
        TAP48("dq0", "Now we go to the island! Tap the horn!", "出发去小岛！点一下喇叭！", "Tap the horn <small>点一下喇叭</small>", function () { sc33({ w: bay74({ s1: 1, s2: 1 }) }); }, zon48(116, 118, 190, 180), "The horn is loud! But the ship does not move! Why?", "船怎么不动？", function (k) { SFX.hrn74(); say68(k, "move", function () { SFX.bump50(); setG("wld", bay74({ s1: 1, s2: 1 }, 1)); add22(qst72(520, 60)); }); H9(k, 1200); }),
        ["d1", "Look down there! The anchor is under a rock! The fish wants to help, but it is too small for the big rope!", "锚卡在石头下面了！绳子太重，小鱼拿不动！", function () { sc33({ w: "" }); setG("wld", deep74(mg72("mvA", 120, 130, 1.1, act74("fish", "swim")))); say68("d1", "fish", function () { tw33(1500, function (u) { mt72("mvA", 120 + 130 * u, 130 + 70 * u, 1.1); }); }); say68("d1", "rope", function () { SFX.boing(); $("grp").innerHTML = rop74("M470 0 Q440 120 420 190"); }); H9("d1", 1300); }],
        TAP48("dq1", "Who can help? Look, somebody takes the rope! Tap the penguin!", "谁来帮忙？点一下小企鹅！", "Tap the penguin <small>点一下小企鹅</small>", function () { sc33({ w: "" }); setG("wld", dck74(gAt(190, 296, 2, cap74("wave")) + gAt(420, 296, 2, act74("penguin", "point", { wet: 1 })) + rop74("M506 180 Q540 250 600 262"))); }, zon48(420, 100, 200, 220), "The penguin jumps into the sea! So fast! The penguin can swim!", "哇！原来它会这个！", function (k) { SFX.spl68(); sc33({ w: "" }); setG("wld", deep74(mg72("mvA", -140, 90, 1.25, act74("penguin", "swim", { rope: 1 })))); var D = Math.max(3000, (DUR[k] || 5000) - 1200); tw33(D, function (u) { mt72("mvA", -140 + 420 * u, 80 + 90 * u, 1.25); }); say68(k, "fast", function () { SFX.whoosh(); }); say68(k, "can", function () { SFX.jin29(1); }); H9(k, 1300); }),
        ["d3", "The rope is on the anchor! Now we all pull! Pull, pull! The anchor is free! Here we go!", "大家一起拉，船开动了！", function () { sc33({ w: "" }); setG("wld", pul74()); say68("d3", "Pull", function () { SFX.whir(); }); say68("d3", "free", function () { SFX.fan29(); setG("wld", ""); var t = 0; setG("wld", sea74(mg72("mvA", 260, 226, 0.86, shp74({ s1: 1, s2: 1, flag: 1, h: crw74(1) })), { isle: 540, ik: 0.4 })); tw33(3600, function (u) { mt72("mvA", 260 + 70 * u, 226 + 4 * Math.sin(u * 14), 0.86); }); }); H9("d3", 1700); }],
        CHS54("dq2", { n: 3, ans: 1, card: function (i) { return pcd74(i, ["fly", "swim", "climb"][i]); }, ini: function () { sc33({ w: "" }); setG("wld", R30(0, 0, 600, 330, 0, "#FFF1DC")); }, en: "Now we fill in the badge! What can the penguin do? Tap it!", zh: "来填徽章！小企鹅会什么？", ok: "Yes! The penguin can swim!", okzh: "徽章填好了！", nos: [["dq2no0", "Oh no! The penguin cannot fly! What can the penguin do?", "它不会这个。想一想，它是怎么帮忙的？"], null, ["dq2no2", "Oh no! The penguin cannot climb the pole! What can the penguin do?", "它不会这个。想一想，它是怎么帮忙的？"]], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { setG("its", ""); setG("wld", R30(0, 0, 600, 330, 0, "#D6F0FF") + gAt(130, 236, 1.7, act74("penguin", "happy")) + gAt(410, 130, 2, bdg74("penguin")) + snt74("penguin", "swim", 256, 3).replace(/^/, '<g transform="translate(110 0) scale(0.8 1)">') + "</g>"); SFX.fan29(); H9(k, 1600); } })
      ]
    },
    { // 4 say it and do it
      start: function () {},
      steps: [
        ["e0", "Stand up! The rabbit can jump! Can you jump?", "站起来，一起跳！", function () { doi74("rabbit", "jump"); H9("e0", 2600); }],
        ["e1", "The dog can run! Can you run?", "原地跑一跑！", function () { doi74("dog", "run"); H9("e1", 2600); }],
        ["e2", "The monkey can climb! Can you climb? Up, up, up!", "两只手往上爬！", function () { doi74("monkey", "climb"); H9("e2", 2300); }],
        ["e3", "The bird can fly! Move your arms like wings!", "张开手臂当翅膀！", function () { doi74("bird", "fly"); H9("e3", 2600); }],
        ["e4", "The penguin can swim! Swim with your arms, like the penguin!", "学小企鹅游泳！", function () { doi74("penguin", "swim"); H9("e4", 2600); }]
      ]
    },
    { // 5 the poster, to the games
      start: function () {},
      steps: [
        ["z1", "First the naming word, then can, then the action word.", "先说名词，再说 can，最后说动词。", lit33(1, "z1", {})],
        ["z2", "The fish can swim. The bird can fly. The monkey can climb.", "can = 会", lit33(2, "z2", {})],
        ["z3", "The dog can run. The rabbit can jump. The penguin can swim.", "can = 会", lit33(3, "z3", {})],
        ["z5", "Look, the island! But oh no! The wind takes the captain's hat! Can you help? Play the games!", "帽子被风吹走了！来帮忙吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: "" }); setG("wld", sea74(gAt(290, 226, 0.86, shp74({ s1: 1, s2: 1, flag: 1, h: crw74(1) })), { isle: 540, ik: 0.5 })); say68("z5", "wind", function () { SFX.whoosh(); setG("wld", sea74(gAt(290, 226, 0.86, shp74({ s1: 1, s2: 1, flag: 1, h: crw74(1, 1) })), { isle: 540, ik: 0.5 })); setG("grp", mg72("mvB", 168, 122, 0.8, hat74())); tw33(1600, function (u) { mt72("mvB", 168 + 300 * u, 122 - 80 * Math.sin(u * 2.2), 0.8); }); }); at33("z5", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("z5", 1300); }]
      ]
    }
  ];
