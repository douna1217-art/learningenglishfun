  /* ===================== What Did the Monkey See?: action words (Kindergarten, L.K.1.b) ===================== */
  // the grown-up voice (t) teaches everything; nobody else talks
  var XL13 = {}, SPK9 = {};
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  function TAP48(key, en, zh, hint, ini, z, ok, okzh, onOk) { return [key, en, zh, function () { ini(); setG("its", itm("k0", z)); }, { act9: "car", tp: true, items: ["k0"], ans: 0, hint: hint, good: function () { SFX.pop(); return 100; }, ok: [key + "ok", ok, okzh], nos: [null], onOk: function () { TK33++; setG("its", ""); onOk(key + "ok"); } }]; }
  function CHS54(key, q) { return PIC29(key, q.n, q.ans, q.card, q.ini, q.en, q.zh, q.ok, q.okzh, q.nos, { free: q.free, hint: q.hint, bad: function (i) { SFX.boing(); if (q.bad) q.bad(i); return shkc23("p" + i); }, back: q.back, good: function (i) { SFX.pop(); if (q.pick) q.pick(i); return q.free ? 600 : 200; }, onOk: function () { TK33++; q.done(key + "ok"); } }); }
  function lg33(key, m) { Object.keys(m).forEach(function (id) { var a = wAt(key, m[id][0]); glow20(id, a, a + 1500); }); }
  function lit33(n, key, m) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.whoosh(); lg33(key, m); H9(key, 900); }; }
  var NW = L64("naming word", "item"), NN = L64("noun", "item"), AW = L64("action word", "act"), VB = L64("verb", "act");
  function say68(k, w, f, nth) { at33(k, w, f, nth || 1, -150); }
function sd72(L, hi) { setG("ui", sde72(L, hi)); }
  var S = [
    { // 0 the morning
      start: function () {},
      steps: [
        ["a0", "Good morning! This is the zoo. But look! Who had a party here last night?", "动物园的早上，地上怎么乱糟糟的？", function () { sc33({ w: mor72("stand") }); mus46("hom70", 5000, 32); say68("a0", "look", function () { SFX.big51(); [[470, 60], [430, 276], [300, 300]].forEach(function (q, i) { lt33(function () { add22(qst72(q[0], q[1])); }, i * 350); }); }); H9("a0", 1300); }],
        TAP48("aq0", "What is up there in the tree? Tap the tree!", "树上有东西！点一下！", "Tap the tree <small>点一下树</small>", function () { sc33({ w: mor72("stand") }); }, zon48(500, 36, 190, 210), "A balloon! And there is a pot, and paper on the ground! But nobody is here!", "真奇怪，一个人也没有！", function (k) { SFX.pop(); setG("wld", mor72("stand", { bs: 1.35 })); say68(k, "pot", function () { SFX.bng72(); }); H9(k, 1300); }),
        ["a2", "Look at the monkey! The monkey saw everything! But a monkey cannot talk!", "它全都看见了，可是它不会说话！", function () { sc33({ w: zoo72(gAt(300, 330, 2.3, act72("point", "monkey"))) }); SFX.gig64(); H9("a2", 1200); }],
        ["a3", "So the monkey shows it to us! Are you ready?", "它要演给我们看，一起来猜！", function () { sc33({ w: zoo72(gAt(300, 330, 2.3, act72("wave", "monkey"))) }); H9("a3", 900); }]
      ]
    },
    { // 1 run, jump
      start: function () {},
      steps: [
        CHS54("bq0", { n: 3, ans: 1, card: function (i) { return shc72(i, ["sleep", "run", "eat"][i]); }, ini: function () { sc33({ w: zoo72("") }); setG("grp", pep72("run", "-42 -50 84 84")); stp72(6); }, en: "Look at the legs of the monkey! So fast! Which picture is it? Tap!", zh: "腿动得真快！是哪个影子？点一点！", ok: "Yes! This is run! Run, run!", okzh: "猜对了！", nos: [["bq0no0", "No! That is sleep! Look at the fast legs!", "这个影子躺着不动。看看猴子的腿！"], null, ["bq0no2", "No! That is eat! Look at the fast legs!", "这个影子坐着。看看猴子的腿！"]], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { setG("its", ""); setG("grp", ""); setG("wld", zoo72(gAt(300, 322, 2.3, act72("run", "monkey")))); setG("ui", sgn72("run")); stp72(8); H9(k, 1200); } }),
        ["b1", "Look! It is night. Two people run and run! Why? A balloon flies away!", "昨天晚上，两个人影在追什么？", function () { sc33({ w: "" }); sd72(["run"]); setG("wld", mzo72(mg72("mvA", 150, 232, 1, gAt(0, 0, 0.9, act72("run", "shadow")) + gAt(76, 0, 0.9, act72("run", "shadow", { off: 0.2 }))) + mg72("mvB", 0, 0, 0.01, bln72()))); stp72(12); var go = 0; tw33((DUR.b1 || 5000), function (u) { mt72("mvA", 150 + 190 * u, 232, 1); if (go) mt72("mvB", 300 + 200 * u, 176 - 40 * u, 0.62); }); say68("b1", "balloon", function () { go = 1; SFX.whoosh(); }); H9("b1", 1000); }],
        CHS54("bq1", { n: 3, ans: 0, card: function (i) { return shc72(i, ["jump", "sleep", "eat"][i]); }, ini: function () { sc33({ w: zoo72("") }); setG("grp", pep72("jump", "-42 -54 84 84")); }, en: "Now look at the feet! Up in the air! Which picture is it?", zh: "两只脚都离开地面了！是哪个影子？", ok: "Yes! This is jump! Jump, jump!", okzh: "猜对了！", nos: [null, ["bq1no1", "No! That is sleep! Look at the feet, up in the air!", "这个影子躺着。看看猴子的脚！"], ["bq1no2", "No! That is eat! Look at the feet, up in the air!", "这个影子坐着。看看猴子的脚！"]], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { setG("its", ""); setG("grp", ""); setG("wld", zoo72(gAt(300, 304, 1.85, act72("jump", "monkey")))); setG("ui", sgn72("jump")); SFX.boing(); H9(k, 1200); } }),
        ["b3", "Two people jump and jump! But the balloon flies up into the tree!", "他们跳啊跳，还是够不着！", function () { sc33({ w: "" }); sd72(["run", "jump"]); setG("wld", mzo72(gAt(430, 236, 1, tre72(0, 0, 1.15, "#3E6E9E")) + gAt(230, 232, 0.9, act72("jump", "shadow")) + gAt(320, 232, 0.9, act72("jump", "shadow", { off: 0.3 })) + mg72("mvB", 330, 150, 0.62, bln72()))); SFX.boing(); say68("b3", "balloon", function () { SFX.whoosh(); tw33(1600, function (u) { mt72("mvB", 330 + 100 * u, 150 - 20 * u, 0.62); }); }); H9("b3", 1200); }]
      ]
    },
    { // 2 climb, kick, the rule
      start: function () {},
      steps: [
        TAP48("cq0", "Two hands and two feet go up, up, up! What is the monkey doing? Tap and see!", "手和脚一直往上！猴子在做什么？点一下看看！", "Tap the hands <small>点一下小手</small>", function () { sc33({ w: zoo72("") }); setG("grp", pec72()); }, zon48(300, 14, 300, 300, 1), "Climb, climb! This is climb!", "原来在往上爬！", function (k) { SFX.whoosh(); setG("grp", ""); var last = -1; tw33(2600, function (u) { var n = Math.min(8, Math.floor(u * 8.01)); if (n !== last) { last = n; setG("wld", zoo72(gAt(300, 330, 1.75, clm72("monkey", n, 210, 72)))); } }); setG("ui", sgn72("climb")); H9(k, 1100); }),
        ["c1", "Look! Two people climb up. They hang up paper flags!", "他们爬上去挂彩旗！为什么呢？", function () { sc33({ w: "" }); sd72(["climb"]); var fl = 0, last = -1; function D(n) { setG("wld", mzo72((fl ? flg72(200, 76, 452, 76, 7, 12) : "") + [200, 452].map(function (x) { return gAt(x, 240, 0.92, clm72("shadow", n, 184)); }).join(""))); } tw33(3200, function (u) { var n = Math.min(4, Math.floor(u * 4.01)); if (n !== last) { last = n; D(n); } }); say68("c1", "hang", function () { SFX.jin29(1); fl = 1; D(Math.max(0, last)); }); H9("c1", 1200); }],
        TAP48("cq1", "Boom! What was that? The monkey shows a kick! Tap the ball and kick it!", "砰！什么声音？点一下球，踢出去！", "Tap the ball <small>点一下球</small>", function () { sc33({ w: "" }); setG("wld", mzo72(gAt(200, 236, 1, act72("stand", "shadow")) + gAt(250, 226, 1, bal72(13)) + gAt(450, 238, 1, pot72()), "kick")); SFX.bng72(); }, zon48(302, 156, 150, 120), "Kick! The ball hits the pot. Boom! Now we know why the pot is on the ground!", "球撞倒了锅，原来是这样！", function (k) { SFX.pop(); setG("wld", mzo72(gAt(200, 236, 1, act72("kick", "shadow", { still: 1, bare: 1 })) + mg72("mvB", 256, 214, 1, bal72(13)) + gAt(450, 238, 1, pot72()), "kick")); say68(k, "ball", function () { tw33(800, function (u) { mt72("mvB", 256 + 172 * u, 214 - 70 * Math.sin(Math.PI * u), 1); }, function () { SFX.bng72(); setG("wld", mzo72(gAt(200, 236, 1, act72("jump", "shadow")) + gAt(396, 226, 1, bal72(13)) + gAt(450, 238, 1, pot72(1)), "kick")); add22(pop59(tt9("BOOM!", 470, 70, 52, "#E5324E", 800))); }); }); H9(k, 1300); }),
        ["c3", "Jump! Kick! An " + AW + " tells what we do.", "动作词：说明“做什么”的词。", function () { sc33({ w: rul72("") }); say68("c3", "Jump", function () { add22(rv72("jump", 170, 104)); SFX.boing(); }); say68("c3", "Kick", function () { add22(rv72("kick", 430, 104)); }); say68("c3", "action", function () { SFX.ding(); add22(pop59(R30(50, 246, 500, 66, 16, "#fff", PR64.act[0], 6) + tt9("action word", 175, 291, 36, PR64.act[2], 800) + tt9("=", 300, 291, 40, PR64.act[2], 800) + tt9("what we do", 425, 291, 36, PR64.act[0], 800))); }); H9("c3", 1700); }],
        ["c4", "Another name for an " + AW + " is " + VB + ". Monkey is a " + NN + ". Jump is a " + VB + ".", "action word 也叫 verb，就是动词。", function () { sc33({ w: rul72(R30(50, 246, 500, 66, 16, "#fff", PR64.act[0], 6) + tt9("action word", 190, 291, 36, PR64.act[2], 800)) }); say68("c4", "verb", function () { SFX.ding(); add22(pop59(tt9("=  verb", 430, 291, 42, PR64.act[0], 800))); }); say68("c4", "Monkey", function () { add22(pop59(R30(91, 18, 158, 170, 16, "#fff", PR64.item[0], 6) + '<svg x="98" y="24" width="144" height="124" viewBox="-54 -122 108 130">' + act72("stand", "monkey") + "</svg>" + tt9("monkey", 170, 177, 28, PR64.item[2], 800) + R30(104, 194, 132, 36, 12, "#fff", PR64.item[0], 4) + tt9("noun", 170, 220, 25, PR64.item[0], 800))); }); say68("c4", "Jump", function () { add22(rv72("jump", 430, 104, "verb")); }); H9("c4", 1800); }],
        CHS54("cq2", { n: 4, ans: 3, card: function (i) { return gAt(76 + i * 149, 165, 1, vcd72(["kick", "run", "jump", "climb"][i], 143, 220)); }, ini: function () { sc33({ w: rul72("") }); }, en: "Now it is your turn! Look for climb! Tap climb!", zh: "轮到你了！听一听，点一点！", ok: "Yes! This is climb! Climb is a verb!", okzh: "答对了！", nos: [["cq2no0", "This is kick! The foot hits a ball! Look for climb!", "这是用脚踢。再听一次，找一找！"], ["cq2no1", "This is run! The legs are fast! Look for climb!", "这是跑得飞快。再听一次，找一找！"], ["cq2no2", "This is jump! Both feet are in the air! Look for climb!", "这是双脚离地。再听一次，找一找！"], null], hint: "Tap a picture <small>点一幅图</small>", done: function (k) { setG("its", ""); setG("wld", rul72(gAt(300, 165, 1.35, vcd72("climb", 143, 220)))); SFX.jin29(1); H9(k, 1200); } })
      ]
    },
    { // 3 the kitchen window: eat, clap, dance
      start: function () {},
      steps: [
        TAP48("dq0", "The kitchen window is wet! What is in there? Tap and wipe it!", "窗户上全是雾气！点一下，擦干净！", "Tap the window <small>点一下窗户</small>", function () { sc33({ w: kit72(0, "eat") }); }, zon48(300, 50, 430, 220), "Two people eat some cream! Look at the monkey! Eat, eat!", "他们在尝什么？", function (k) { SFX.rub68(); tw33(1000, function (u) { setG("wld", kit72(u, "eat") + (u < 1 ? clt70(90 + 420 * u, 150 + 50 * Math.sin(u * 14)) : "")); }); say68(k, "monkey", function () { SFX.chomp(); sc33({ w: zoo72(gAt(300, 330, 2.4, act72("eat", "monkey"))), ui: sgn72("eat") }); }); H9(k, 1300); }),
        ["d1", "Everything is ready! They clap! Look at the monkey! Clap, clap, clap!", "全都准备好啦，好开心！你也来拍拍手！", function () { sc33({ w: kit72(1, "clap") }); setG("ui", ""); say68("d1", "clap", function () { [0, 350, 700].forEach(function (d) { lt33(function () { SFX.clp68(); }, d); }); }); say68("d1", "monkey", function () { sc33({ w: zoo72(gAt(300, 326, 2.2, act72("clap", "monkey"))), ui: sgn72("clap") }); [600, 1000, 1400, 1800, 2200].forEach(function (d) { lt33(function () { SFX.clp68(); }, d); }); }); H9("d1", 1500); }],
        TAP48("dq1", "Now they want music! Tap the radio!", "点一下，打开它！", "Tap the radio <small>点一下收音机</small>", function () { sc33({ w: kit72(1, "stand", 1) }); }, zon48(300, 168, 170, 130), "Music! Dance, dance, dance!", "大家一起跳起来！", function (k) { SFX.pop(); sc33({ w: kit72(1, "dance", 2) + gAt(66, 326, 1.15, act72("dance", "monkey")) }); setG("ui", ""); mus46("cha72", 6500, 48); lt33(function () { add22(gAt(396, 0, 1, sgn72("dance"))); }, 900); H9(k, 3600); }),
        ["d3", "The music stops! Nobody moves! But who are they?", "音乐停了，全都定住了！他们到底是谁？", function () { sc33({ w: "" }); setG("ui", sde72(["eat", "clap", "dance"])); setG("wld", R30(0, 0, 600, 330, 0, "#D99A5B") + '<g transform="translate(108 24) scale(0.81)">' + kit72(1, "dance", 1, 1) + "</g>"); say68("d3", "who", function () { SFX.big51(); add22(qst72(262, 96) + qst72(440, 96)); }); H9("d3", 1300); }]
      ]
    },
    { // 4 who? sleep
      start: function () {},
      steps: [
        ["e0", "Look! Footprints! Come! We go to the little house!", "跟着脚印走！", function () { sc33({ w: hou72(0, 0) }); setG("grp", ""); [0, 1, 2, 3, 4, 5].forEach(function (i) { lt33(function () { SFX.pop(); $("grp").insertAdjacentHTML("beforeend", prt72(60 + i * 76, 314 - (i % 2) * 14, 84, i > 1)); }, 400 + i * 380); }); H9("e0", 1200); }],
        ["e1", "Look at the monkey! So quiet! What does the monkey show us?", "猴子躺下不动了，它在演什么呢？", function () { sc33({ w: zoo72(gAt(330, 262, 2.1, act72("sleep", "monkey"))) }); H9("e1", 1300); }],
        TAP48("eq0", "The answer is in the house! Tap the door!", "答案就在小屋里！点一下门！", "Tap the door <small>点一下门</small>", function () { sc33({ w: hou72(0, 1) }); }, zon48(455, 160, 150, 150), "Two zoo keepers! They are so tired! Sleep, sleep!", "原来是两个饲养员，累得睡着了！", function (k) { SFX.whoosh(); setG("wld", hou72(1, 1)); lt33(function () { sc33({ w: ins72(0) }); setG("ui", ""); }, 700); say68(k, "Sleep", function () { add22(sgn72("sleep")); }); H9(k, 1500); }),
        ["e3", "Good morning! The monkey gives a kiss! And now we know! The party is for the monkey! Happy birthday!", "谜底揭晓：派对是给小猴子准备的！", function () { sc33({ w: ins72(1) }); say68("e3", "kiss", function () { SFX.kis68(); add22(pop59(hrt70(300, 70, 1.6))); }); say68("e3", "now", function () { setG("ui", ""); sc33({ w: bdy72() }); SFX.jin29(1); }); say68("e3", "Happy", function () { SFX.fan29(); frw68(); }); H9("e3", 1900); }]
      ]
    },
    { // 5 say it and do it
      start: function () {},
      steps: [
        ["f0", "Now the monkey copies you! Say it and do it with me! Run! Jump! Climb! Kick!", "站起来，边说边做，猴子来学你！", function () { sng72("f0", ACT72.slice(0, 4)); }],
        ["f1", "Eat! Clap! Dance! Sleep!", "再来四个！", function () { sng72("f1", ACT72.slice(4)); }]
      ]
    },
    { // 6 the poster, to the games
      start: function () {},
      steps: [
        ["z1", "An action word tells what we do: run, jump, climb, kick.", "动作词说明“做什么”。", lit33(1, "z1", {})],
        ["z2", "Here are more action words: eat, clap, dance, sleep.", "这些也是动作词。", lit33(2, "z2", {})],
        ["z3", "Another name for an action word is verb!", "action word 也叫 verb，就是动词。", lit33(3, "z3", {})],
        ["z5", "Today is the monkey's birthday! Can you help? Play the games!", "今天是小猴子的生日！来帮忙吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: bdy72() }); mus46("cha72", 6000, 32); at33("z5", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("z5", 1300); }]
      ]
    }
  ];
  function frw68() { [[80, 110, "#E5324E"], [540, 100, "#2F6FD6"]].forEach(function (q, i) { lt33(function () { add22(frw64(q[0], q[1], q[2], 0.8)); }, i * 300); }); }
  function clt70(x, y) { return gAt(x, y, 1.3, '<path d="M-44 -24 Q-10 -40 40 -28 Q54 0 42 28 Q0 42 -42 28 Q-54 0 -44 -24Z" fill="#FF9BB3"' + s19("#A81F52", 5) + '/><path d="M-30 -6 Q0 -16 28 -6 M-28 12 Q0 4 28 12" fill="none"' + s19("#A81F52", 4) + "/>"); }
  function hrt70(x, y, k) { return gAt(x, y, k, '<path d="M0 16 Q-26 -4 -14 -16 Q-4 -22 0 -10 Q4 -22 14 -16 Q26 -4 0 16Z" fill="#E5324E"' + s19("#7E1230", 4) + "/>"); }
  function stp72(n) { for (var i = 0; i < n; i++) lt33(function () { SFX.stp72(); }, 200 + i * 220); }
  function sng72(k, L) { function D(n) { return R30(0, 0, 600, 330, 0, "#1F7A8A") + '<circle cx="300" cy="165" r="250" fill="#2F95A6"/>' + L.map(function (w, i) { return gAt(76 + i * 149, 165, n === i ? 1.12 : 0.94, vcd72(w, 143, 230, n !== i)); }).join(""); } sc33({ w: D(-1) }); L.forEach(function (w, i) { say68(k, w, function () { SFX.ding(); setG("wld", D(i)); }); }); H9(k, 2600); }
