  /* ===================== Who Says Peep?: one dog, more than one: dogs (Kindergarten, L.K.1.c) ===================== */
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
    { // 0 the farm in the morning
      start: function () {},
      steps: [
        ["a0", "Good morning! The farmer says hello to everybody. Good morning, Mama Hen! Good morning, chicks!", "早上好！农夫来跟大家打招呼。", function () { sc33({ w: mor76("stand") }); say68("a0", "farmer", function () { setG("wld", mor76("wave")); }); say68("a0", "chicks", function () { SFX.ding(); add22(hey76("chicks", 1)); }); H9("a0", 900); }],
        ["a1", "Chicks? But look! There is only one little chick!", "可是眼前只有一只小鸡呀！", function () { sc33({ w: mor76("stand") }); add22(hey76("chicks", 1)); say68("a1", "one", function () { SFX.pop(); add22(rng76(520, 268, 56) + qst72(520, 170)); }); H9("a1", 1000); }],
        TAP48("aq0", "And listen! So many voices! Who is it? Tap the chick!", "好多叽叽叽的叫声！是谁呢？点一下小鸡！", "Tap the chick <small>点一下小鸡</small>", function () { sc33({ w: mor76("stand") }); say68("aq0", "many", function () { SFX.pep76(9); }); }, zon48(520, 214, 120, 110), "One peep! Now its beak is shut! But listen! Who is still there?", "它只叫了一声就闭嘴了，可是叫声还在！还有谁？", function (k) { setG("wld", mor76("stand", "sing")); SFX.pep76(1); say68(k, "shut", function () { setG("wld", mor76("stand")); }); say68(k, "listen", function () { SFX.pep76(9); wob76(400, 2600); add22(qst72(300, 60)); }); H9(k, 2600); })
      ]
    },
    { // 1 the dark barn
      start: function () {},
      steps: [
        CHS54("bq0", { n: 2, ans: 1, card: function (i) { return zon48([150, 450][i], 120, 280, 200, 1); }, ini: function () { sc33({ w: drk76(0) }); }, back: function () { setG("wld", drk76(0)); }, bad: function () { SFX.click(); setG("wld", drk76(1)); }, en: "We look in the barn. It is so dark! We only see eyes! Good morning, dogs! Where are the dogs? Tap!", zh: "谷仓里好黑，只看见眼睛！dogs 在哪边？点一点！", ok: "Yes! Dogs! There is more than one!", okzh: "找对了！这里不止一只！", nos: [["bq0no0", "Look! This is one dog. Only one! Where are the dogs?", "这里只有一只。再找一找！"], null], hint: "Tap the eyes <small>点一边的眼睛</small>", done: function (k) { SFX.click(); setG("its", ""); setG("wld", drk76(3)); SFX.bark(); lt33(SFX.bark, 420); lt33(SFX.bark, 700); H9(k, 1300); } }),
        ["b1", "One: dog. More than one: dogs. We add the letter s at the end. Listen again! Dog. Dogs.", "一只：dog。不止一只：dogs，名词后面加 s。", function () { sc33({ w: "" }); two76("dog", "b1", "One", "More", "add", 1); H9("b1", 1300); }],
        ["b3", "Meow! One cat. And here? More than one: cats! We add the letter s. Cats!", "猫也一样：不止一只，加 s。", function () { sc33({ w: "" }); SFX.meow(); two76("cat", "b3", "One", "More", "add"); say68("b3", "here", function () { SFX.meow(); lt33(SFX.meow, 350); }); H9("b3", 1700); }]
      ]
    },
    { // 2 the pond in the mist
      start: function () {},
      steps: [
        CHS54("cq0", { n: 2, ans: 0, card: function (i) { return zon48([170, 450][i], 140, 270, 170, 1); }, ini: function () { sc33({ w: pon76() }); }, en: "The pond! We only see tails in the water! Who is that? Good morning, ducks! Where are the ducks? Tap!", zh: "水面上只有尾巴！ducks 在哪边？点一点！", ok: "Yes! We look under the water. The ducks eat green plants! Ducks!", okzh: "潜到水下看一看！", nos: [null, ["cq0no1", "This is one duck. We look for ducks! More than one!", "这里只有一只。再找一找！"]], bad: function () { SFX.quack(); }, hint: "Tap the tails <small>点一边的尾巴</small>", done: function (k) { SFX.spl68(); setG("its", ""); setG("wld", div76()); H9(k, 1200); } }),
        ["c1", "And up they come! One duck. More than one: ducks! We add the letter s.", "一只：duck。不止一只：ducks。", function () { sc33({ w: "" }); setG("wld", pnd76(gAt(190, 236, 1.25, mny76("duck", "stand", { swim: 1, gap: 90 })) + gAt(490, 256, 1.25, ani76("duck", "stand", { swim: 1, flip: 1 })), { clear: 1 })); SFX.spl68(); SFX.quack(); lt33(function () { TK33++; sc33({ w: "" }); two76("duck", "c1", "One", "More", "add"); H9("c1", 1500); }, Math.max(300, wAt("c1", "One", 1) - 250)); }]
      ]
    },
    { // 3 the magic show
      start: function () {},
      steps: [
        ["d0", "Magic show! Our rabbit wants more pigs! It says: Pig! And only one pig comes out! What is wrong?", "兔子想变出好多小猪，可是只出来一只！哪里不对？", function () { sc33({ w: mag76({}) }); SFX.fan29(); say68("d0", "says", function () { setG("wld", mag76({ say: 0, wave: 1 })); }); say68("d0", "only", function () { SFX.poof(); setG("wld", mag76({ say: 0, n: 1 })); }); say68("d0", "What", function () { add22(qst72(480, 70)); }); H9("d0", 1200); }],
        TAP48("dq0", "How do we say more than one? Help the rabbit! Tap the magic wand and say it with me!", "不止一只，该怎么说？点一下魔法棒，跟我一起说！", "Tap the wand <small>点一下魔法棒</small>", function () { sc33({ w: mag76({ wand: 1 }) }); }, zon48(504, 150, 150, 160), "Pigs! Look, here is the s! Pigs, pigs, pigs!", "加上 s，小猪全出来了！", function (k) { SFX.jin29(1); setG("wld", mag76({ say: 1, wave: 1 })); say68(k, "Look", function () { SFX.poof(); setG("wld", mag76({ say: 1, n: 3 })); }); say68(k, "Pigs", function () { SFX.poof(); setG("wld", mag76({ say: 1, n: 5 })); }, 2); H9(k, 1500); }),
        ["d3", "Oh no! Now the rabbit says: Pig! The s is gone! And only one pig is here!", "s 不见了，又只剩一只！", function () { sc33({ w: mag76({ say: 1, n: 5 }) }); say68("d3", "Pig", function () { SFX.boing(); setG("wld", mag76({ say: 0, n: 5 })); }); say68("d3", "only", function () { SFX.poof(); setG("wld", mag76({ say: 0, n: 1 })); }); H9("d3", 1200); }],
        ["d4", "This is the rule. One: pig. More than one: pigs. We add the letter s at the end of the naming word.", "规则：不止一个，名词后面加 s。", function () { sc33({ w: "" }); two76("pig", "d4", "One", "More", "add", 1); setG("wld", R30(0, 0, 600, 330, 0, "#FFF1DC") + gAt(150, 250, 1.5, ani76("pig", "stand")) + gAt(430, 250, 1.3, mny76("pig", "stand"))); H9("d4", 1600); }],
        CHS54("dq1", { n: 3, ans: 1, card: function (i) { return pc76(i, [["cow", 0], ["cow", 1], ["frog", 1]][i]); }, ini: function () { sc33({ w: "" }); setG("wld", R30(0, 0, 600, 330, 0, "#D9F2C4")); }, en: "Now you are the magician! Listen! Cows! Where are the cows? Tap!", zh: "现在你来当魔术师！听一听，点一点！", ok: "Yes! Cows! More than one!", okzh: "答对了！", nos: [["dq1no0", "This is one cow. Listen for the s! Cows!", "这里只有一头。听听最后有没有 s！"], null, ["dq1no2", "These are frogs. Where are the cows?", "这些是青蛙。再听一听！"]], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { SFX.moo39(); lt33(SFX.moo39, 300); setG("its", ""); setG("wld", brd76("cow", 2, 1)); H9(k, 1500); } }),
        CHS54("dq2", { n: 3, ans: 2, card: function (i) { return pc76(i, [["frog", 1], ["cow", 0], ["frog", 0]][i]); }, ini: function () { sc33({ w: "" }); setG("wld", R30(0, 0, 600, 330, 0, "#D9F2C4")); }, en: "Listen again! Frog! Where is the frog? Tap!", zh: "再听一听，这次有没有 s？", ok: "Yes! Frog! Only one! No s!", okzh: "答对了！只有一只，不加 s。", nos: [["dq2no0", "These are frogs. More than one! Listen! Frog! No s!", "这里不止一只。这次最后没有 s！"], ["dq2no1", "This is a cow. Where is the frog?", "这是奶牛。再听一听！"], null], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { SFX.pop(); setG("its", ""); setG("wld", brd76("frog", 2, 1)); H9(k, 1500); } })
      ]
    },
    { // 4 the rain, the secret of Mama Hen
      start: function () {},
      steps: [
        ["e0", "Oh! Dark clouds! It rains! The little chick runs to Mama Hen. And now it is gone, too!", "下雨了！最后一只小鸡也不见了！", function () { sc33({ w: "" }); setG("wld", ran76(mg72("mvA", 540, 306, 1.25, ani76("chick", "stand", { flip: 1 })))); SFX.rai76(5); say68("e0", "runs", function () { setG("mvA", ani76("chick", "run", { flip: 1, t: 0.3 })); tw33(1500, function (u) { mt72("mvA", 540 - 200 * u, 306 - 22 * u, 1.25); }, function () { SFX.pop(); setG("mvA", ""); wob76(0, 1200); }); }); say68("e0", "gone", function () { add22(qst72(540, 230)); }); H9("e0", 1200); }],
        TAP48("eq0", "The farmer said: chicks! With s! So there is more than one! Where are they? Mama Hen is so round! Tap the wing!", "农夫说的是 chicks，有 s！它们在哪里？点一下翅膀！", "Tap the wing <small>点一下翅膀</small>", function () { sc33({ w: ran76("") }); say68("eq0", "round", function () { wob76(0, 1800); }); }, zon48(290, 150, 230, 130), "Chicks! Here they are! Mama Hen keeps them warm and dry!", "原来都躲在翅膀下面！又暖和又不淋雨！", function (k) { SFX.whoosh(); tw33(500, function (u) { setG("wld", ran76("", { up: u })); }, function () { setG("wld", ran76("", { up: 1, sing: 1, out: [[-86, -62], [64, -26]] })); SFX.pep76(10); SFX.jin29(1); }); H9(k, 2400); }),
        ["e2", "One chick. More than one: chicks! Say it with me! Chicks!", "谜题解开了！一起说！", function () { sc33({ w: "" }); two76("chick", "e2", "One", "More", "More", 1); say68("e2", "Say", function () { SFX.pep76(5); }); H9("e2", 2800); }]
      ]
    },
    { // 5 the flip book, the poster, to the games
      start: function () {},
      steps: [
        FLP76("f0", "dog", "Our flip book! One dog. Turn the page!", "翻翻书！点一下，翻一页！"), FLP76("f2", "pig", "One pig. Turn the page!", "再翻一页！"), FLP76("f3", "chick", "One chick. Turn the page!", "最后一页！"),
        ["z1", "One: dog, cat, duck, pig, chick.", "一个", lit33(1, "z1", {})],
        ["z2", "More than one: dogs, cats, ducks, pigs, chicks.", "不止一个", lit33(2, "z2", {})],
        ["z3", "One: dog. More than one: dogs. We add the letter s at the end.", "不止一个，名词后面加 s", lit33(3, "z3", {})],
        ["z4", "The sun is back! Three little chicks run away to play! Mama Hen gets up. But then it sits down again. Why?", "小鸡跑出去玩了！鸡妈妈为什么又坐下了？", function () { document.body.classList.remove("posterMode"); sc33({ w: "" }); setG("wld", sun76(mg72("mvA", 430, 306, 1.15, mny76("chick", "run", { t: 0.32, gap: 46 })))); SFX.pep76(4); say68("z4", "run", function () { tw33(2200, function (u) { mt72("mvA", 430 + 260 * u, 306, 1.15); }); }); say68("z4", "gets", function () { tw33(1200, function (u) { upn76(-26 * Math.sin(Math.PI * Math.min(1, u) / 2)); }); }); say68("z4", "sits", function () { tw33(500, function (u) { upn76(-26 + 26 * u); }, function () { SFX.big51(); }); }); say68("z4", "Why", function () { add22(qst72(470, 90)); }); H9("z4", 1100); }],
        TAP48("zq0", "What is under the wing? Tap it!", "翅膀下面是什么？点一下！", "Tap the wing <small>点一下翅膀</small>", function () { sc33({ w: sun76("") }); }, zon48(290, 150, 230, 130), "An egg! It must be warm, so Mama Hen stays here. Can you bring the three chicks home? Play the games!", "还有一个蛋！鸡妈妈走不开。你能把三只小鸡找回来吗？", function (k) { SFX.whoosh(); tw33(500, function (u) { setG("wld", sun76("", { up: u, under: "egg" })); }, function () { SFX.jin29(1); }); say68(k, "bring", function () { [0, 1, 2].forEach(function (i) { lt33(function () { SFX.pop(); add22(pop59(gAt(462 + i * 50, 120, 1, '<circle cy="-20" r="24" fill="#fff"' + s19(K19, 4) + "/>" + gAt(-3, 0, 0.82, ani76("chick"))))); }, i * 260); }); }); at33(k, "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9(k, 1300); })
      ]
    }
  ];
  function FLP76(k, w, en, zh) { return TAP48(k, en, zh, "Tap the book <small>点一下书</small>", function () { sc33({ w: bok76(w, 0) }); }, zon48(300, 20, 560, 290, 1), w.charAt(0).toUpperCase() + w.slice(1) + "s! Say it! " + w.charAt(0).toUpperCase() + w.slice(1) + "s!", "一起说！", function (q) { SFX.pag33(); tw33(420, function (u) { setG("wld", bok76(w, u)); }, function () { setG("wld", bok76(w, 1)); SFX.ding(); }); H9(q, 2200); }); }
