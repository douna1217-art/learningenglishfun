  /* ===================== Who Needs So Many Socks?: why asks for a reason, how asks about the way (Kindergarten, L.K.1.d) ===================== */
  // the grown-up voice (t) teaches everything
  var XL13 = {}, SPK9 = { a0: "m" };
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.25); }
  function TAP48(key, en, zh, hint, ini, z, ok, okzh, onOk) { return [key, en, zh, function () { ini(); setG("its", itm("k0", z)); }, { act9: "car", tp: true, items: ["k0"], ans: 0, hint: hint, good: function () { SFX.pop(); return 100; }, ok: [key + "ok", ok, okzh], nos: [null], onOk: function () { TK33++; setG("its", ""); onOk(key + "ok"); } }]; }
  function CHS54(key, q) { return PIC29(key, q.n, q.ans, q.card, q.ini, q.en, q.zh, q.ok, q.okzh, q.nos, { free: q.free, hint: q.hint, bad: function (i) { SFX.boing(); if (q.bad) q.bad(i); return shkc23("p" + i); }, back: q.back, good: function (i) { SFX.pop(); if (q.pick) q.pick(i); return q.free ? 600 : 200; }, onOk: function () { TK33++; q.done(key + "ok"); } }); }
  function lg33(key, m) { Object.keys(m).forEach(function (id) { var a = wAt(key, m[id][0]); glow20(id, a, a + 1500); }); }
  function lit33(n, key, m) { return function () { if (!$("poster")) sheet33(); $("pr_" + n).classList.add("lit"); SFX.whoosh(); lg33(key, m); H9(key, 900); }; }
  var NW = L64("naming word", "item"), NW = L64("naming word", "item"), AW = L64("action word", "act"), VB = L64("verb", "act");
  function say68(k, w, f, nth) { at33(k, w, f, nth || 1, -150); }
function sd72(L, hi) { setG("ui", sde72(L, hi)); }
  var HT87 = "Tap a picture <small>点一幅图</small>";
  // three pictures side by side: P = the names
  function crd87(H, z) { return function (i) { return z ? gAt(112 + i * 188, 226, 1.32, H[i]) : '<svg x="' + (22 + i * 190) + '" y="150" width="176" height="152" viewBox="110 0 380 328">' + H[i] + "</svg>" + R30(22 + i * 190, 150, 176, 152, 14, "none", K19, 7); }; }
  var CAM87 = 0; function ris87(to, ms) { var a = CAM87; CAM87 = to; tw33(ms, function (u) { var e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u); setG("wld", up87(a + (to - a) * e)); }); }
  var S = [
    { // 0 the news
      start: function () {},
      steps: [
        ["a0", "Good morning! Here is the news! No socks! No socks! A thief!", "小鸭播报新闻：袜子不见了！", function () { sc33({ w: nws87({ L: SOX87, tree: 380, h: duk87() }) }); say68("a0", "No", function () { SFX.whoosh(); setG("wld", nws87({ L: MIT87, tree: 380, h: duk87() })); }); H9("a0", 900); }],
        ["a1", "Look at the string! The mittens are still here. But all the long socks are gone!", "手套还在，长袜子却全都不见了！", function () { sc33({ w: nws87({ L: MIT87, tree: 0, v: "40 6 520 256" }) }); say68("a1", "mittens", SFX.pop); say68("a1", "But", function () { add22(qst72(110, 130)); add22(qst72(330, 146)); }); H9("a1", 1100); }],
        TAP48("aq0", "And what is this in the snow? Tap the big prints!", "雪地里是什么？点一下大脚印！", "Tap the prints <small>点一下大脚印</small>", function () { sc33({ w: prt87() }); }, zon48(236, 90, 330, 230), "They go behind the houses! Why are only the socks gone? And how does somebody get up so high?", "脚印一直走到房子后面！为什么只有袜子不见了？那么高，又是怎么拿到的呢？", function (k) { SFX.stp72(); setG("wld", str86({ L: MIT87, tree: 380, prints: 1, shv: 1 })); say68(k, "Why", function () { add22(wrd87(0, 120, 180)); }); say68(k, "how", function () { add22(wrd87(1, 496, 180)); }); H9(k, 1500); })
      ]
    },
    { // 1 the foggy windows
      start: function () {},
      steps: [
        ["b0", "Look at Grandma's cat! It is wet! Why is the cat wet?", "奶奶的小猫湿透了！为什么呢？", function () { sc33({ w: wal87(gmw87(), rom87(""), 1) }); say68("b0", "Why", function () { add22(wrd87(0, 300, 46)); }); H9("b0", 1200); }],
        TAP48("bq0", "This window is foggy. Tap the window!", "这扇窗户起雾了，点一下！", "Tap the window <small>点一下窗户</small>", function () { sc33({ w: wal87(gmw87(), rom87(""), 1) }); }, zon48(446, 60, 230, 200), "The baby splashes in the tub! That is the reason! The word why asks for a reason.", "原来是宝宝在浴缸里玩水！why 用来问原因。", function (k) { SFX.squeak(); SFX.splash(); setG("wld", wal87(gmw87(), tub87(1), 0)); say68(k, "reason", function () { add22(lbl87(0, "the reason", 446, 286)); }); say68(k, "word", function () { SFX.ding(); add22(wrd87(0, 300, 46)); }); H9(k, 1500); }),
        ["b1", "Why does Grandpa laugh? Look! The puppy has the big hat on! That is the reason!", "爷爷为什么笑？小狗戴着大帽子！这就是原因。", function () { sc33({ w: wal87(gpl87(0), rom87(""), 1) }); add22(wrd87(0, 300, 46)); say68("b1", "Look", function () { SFX.squeak(); setG("wld", wal87(gpl87(0), gpl87(1), 0)); }); say68("b1", "reason", function () { add22(lbl87(0, "the reason", 446, 286)); }); H9("b1", 1400); }],
        CHS54("bq1", { n: 3, ans: 1, card: crd87([rom87(gAt(300, 180, 2.6, thi86("lamp"))), gfn87(), rom87(gAt(300, 180, 2.6, thi86("shoe")))]), ini: function () { sc33({ w: R30(0, 0, 600, 330, 0, "#E9B08C") + '<svg x="216" y="8" width="168" height="134" viewBox="110 0 380 303">' + bby87() + "</svg>" + R30(216, 8, 168, 134, 10, "none", "#8A5628", 9) }); }, en: "Why is the baby happy? Tap the reason!", zh: "宝宝为什么这么开心？点一点原因！", ok: "Yes! Grandma makes a funny face! That is the reason!", okzh: "答对了！奶奶在做鬼脸，这就是原因。", nos: [["bq1no0", "This is a lamp. The baby does not laugh at a lamp.", "这是一盏灯，宝宝不会对着灯笑。"], null, ["bq1no2", "This is a shoe. The baby does not laugh at a shoe.", "这是一只鞋，宝宝不会对着鞋笑。"]], hint: HT87, done: function (k) { SFX.gig64(); sc33({ w: wal87(bby87(), gfn87(), 0) }); say68(k, "reason", function () { add22(lbl87(0, "the reason", 446, 286)); }); H9(k, 1300); } })
      ]
    },
    { // 2 the gym
      start: function () {},
      steps: [
        CHS54("cq0", { n: 3, ans: 2, card: try87, ini: function () { sc33({ w: gym87("") }); }, en: "The banana hangs very high! How does Monkey get it? Tap and try!", zh: "香蕉挂得好高！小猴怎么拿到它？点一点，试一试！", ok: "With a ladder! That is the way! The word how asks about the way to do something.", okzh: "用梯子！how 用来问做事情的方法。", nos: [["cq0no0", "Jump, Monkey, jump! Oh no! The banana is too high.", "跳呀跳！还是够不着。"], ["cq0no1", "Oh no! The boxes fall down! This is not a good way.", "箱子倒了！这个办法不行。"], null], hint: HT87,
          bad: function (i) { $("its").style.display = "none"; if (i) { SFX.crs87(); tw33(700, function (u) { setG("wld", gym87(gAt(200, 300, 1, act72("stand", "monkey", { still: 1 })) + bxs87(Math.max(0.01, u)))); }); } else { SFX.boing(); setG("wld", gym87(gAt(330, 306, 1, act72("jump", "monkey")))); } lt33(function () { $("its").style.display = ""; setG("wld", gym87("")); }, 2600); },
          back: function () { $("its").style.display = ""; setG("wld", gym87("")); }, done: function (k) { $("its").style.display = ""; sc33({ w: ldr87(1) }); tw33(1400, function (u) { setG("wld", ldr87(Math.round(1 + 8 * u))); }, function () { SFX.ding(); }); say68(k, "way", function () { add22(lbl87(1, "the way", 480, 200)); }); say68(k, "word", function () { SFX.ding(); add22(wrd87(1, 480, 110)); }); H9(k, 1600); } }),
        ["c1", "Here is the wet cat again! Why is the cat wet? The baby splashes! That is the reason.", "湿湿的小猫又来了！它为什么湿了？宝宝玩水，这就是原因。", function () { sc33({ w: cat87() }); say68("c1", "Why", function () { add22(wrd87(0, 480, 60)); }); say68("c1", "baby", function () { SFX.rew87(); setG("ui", ""); setG("wld", flm87(tub87(1))); lt33(SFX.splash, 700); }); say68("c1", "reason", function () { add22(lbl87(0, "the reason", 300, 270)); }); H9("c1", 1400); }],
        ["c2", "How does the cat get dry? With a towel! That is the way.", "怎么让小猫变干？用毛巾，这就是方法。", function () { sc33({ w: cat87(gAt(110, 316, 0.8, box87(0))) }); add22(wrd87(1, 480, 60)); say68("c2", "With", function () { SFX.box87(); setG("wld", dry87(0)); }); say68("c2", "That", function () { SFX.whoosh(); setG("wld", dry87(1)); add22(lbl87(1, "the way", 210, 60)); }); H9("c2", 1500); }],
        CHS54("cq1", { n: 3, ans: 0, card: crd87([rom87(gAt(300, 292, 3, stl87())), rom87(gAt(300, 180, 2.6, thi86("apple"))), rom87(gAt(300, 180, 2.6, thi86("hat")))]), ini: function () { sc33({ w: R30(0, 0, 600, 330, 0, "#F5E3BE") + '<svg x="176" y="6" width="248" height="137" viewBox="0 0 600 330">' + shf87(0) + "</svg>" + R30(176, 6, 248, 137, 10, "none", K19, 6) }); }, en: "How does Rabbit get the carrot? Tap the way!", zh: "小兔怎么拿到胡萝卜？点一点方法！", ok: "Yes! With a stool! That is the way!", okzh: "答对了！踩着凳子，这就是方法。", nos: [null, ["cq1no1", "This is an apple. Rabbit cannot get up there with an apple.", "这是苹果，用苹果可够不着。"], ["cq1no2", "This is a hat. Rabbit cannot get up there with a hat.", "这是帽子，用帽子可够不着。"]], hint: HT87, done: function (k) { sc33({ w: shf87(1) }); say68(k, "way", function () { add22(lbl87(1, "the way", 180, 120)); }); H9(k, 1300); } })
      ]
    },
    { // 3 the night watch
      start: function () {},
      steps: [
        ["d0", "It is night. Everybody waits for the thief. One long sock is on the string, with a little bell.", "晚上，大家等着抓小偷。绳子上挂着一只长袜子，还有一个小铃铛。", function () { sc33({ w: ngt87(0) }); say68("d0", "bell", SFX.bel87); H9("d0", 1000); }],
        ["d1", "Listen! What is that sound?", "听！是什么声音？", function () { sc33({ w: ngt87(0, { shv: 1 }) }); var t = (DUR.d1 || 2500); lt33(SFX.clk87, t + 100); lt33(SFX.clk87, t + 900); lt33(function () { SFX.bel87(); setG("wld", ngt87(1, { shv: 1 })); }, t + 1900); H9("d1", 11500); }],
        TAP48("dq0", "The bell rings! Quick! Tap the lamp!", "铃响了！快点亮灯！", "Tap the lamp <small>点一下灯</small>", function () { sc33({ w: ngt87(1, { shv: 1 }) }); SFX.bel87(); }, zon48(330, 252, 110, 78), "The sock is gone! And nobody is here! Only a yellow tree. But look! The tree moves!", "袜子不见了！没有人，只有一棵黄色的树。可是，树动了！", function (k) { SFX.click(); setG("wld", ngt87(2)); say68(k, "nobody", function () { add22(qst72(300, 170)); }); say68(k, "moves", function () { SFX.clk87(); tw33(700, function (u) { setG("wld", ngt87(2, { x: 398 + 18 * u, shv: u === 1 })); }); }); H9(k, 1500); })
      ]
    },
    { // 4 up, up, up
      start: function () {},
      steps: [
        TAP48("eq0", "What is up there? Tap the tree!", "上面有什么？点一下大树！", "Tap the tree <small>点一下大树</small>", function () { CAM87 = 0; sc33({ w: up87(0) }); }, zon48(270, 60, 200, 260), "Up, up, up! A sock! One more sock! So many socks! It is Giraffe!", "往上，往上！一只袜子，又一只袜子！原来是长颈鹿！", function (k) { SFX.whoosh(); ris87(0.3, 1300); say68(k, "sock", function () { ris87(0.62, 900); }); say68(k, "more", function () { ris87(0.72, 700); }); say68(k, "many", function () { ris87(0.82, 800); }); say68(k, "It", function () { ris87(1, 700); SFX.ding(); }); H9(k, 1400); }),
        ["e1", "Why does Giraffe have the socks? Giraffe is cold! The long socks are a scarf! That is the reason.", "长颈鹿为什么拿袜子？因为它好冷！它把袜子当围巾。这就是原因。", function () { sc33({ w: gfs87("sorry") }); add22(wrd87(0, 480, 70)); say68("e1", "cold", function () { SFX.clk87(); setG("wld", gfs87("cold", snf87())); }); say68("e1", "reason", function () { add22(lbl87(0, "the reason", 480, 270)); }); H9("e1", 1500); }],
        ["e2", "How does Giraffe get the socks? With the long neck! That is the way.", "长颈鹿怎么拿到袜子？用长长的脖子！这就是方法。", function () { sc33({ w: gfs87("") }); add22(wrd87(1, 480, 70)); say68("e2", "With", function () { SFX.pop(); setG("wld", rch87()); }); say68("e2", "way", function () { add22(lbl87(1, "the way", 470, 270)); }); H9("e2", 1500); }],
        ["e3", "Do we want to know the reason? We ask: why. Do we want to know the way? We ask: how. Why and how are question words.", "想知道原因，用 why；想知道方法，用 how。它们都是疑问词。", function () { sc33({ w: rul87(1, 1) }); say68("e3", "Do", function () { SFX.pop(); setG("wld", rul87(2, 2)); }, 2); say68("e3", "question", SFX.ding); H9("e3", 1700); }]
      ]
    },
    { // 5 the cold house, the poster, to the games
      start: function () {},
      steps: [
        ["f0", "Giraffe's house is cold, too! Look at the tea! It is ice!", "长颈鹿的家也好冷！茶都结冰了！", function () { sc33({ w: ghs87({ tea: 1 }) }); SFX.clk87(); say68("f0", "ice", SFX.ding); H9("f0", 1200); }],
        ["f1", "Say it with me! Why is Giraffe cold?", "跟我一起说！", function () { sc33({ w: ghs87({}) }); say68("f1", "Why", function () { add22(wrd87(0, 478, 64)); }); H9("f1", 9500); }],
        ["f2", "The heater is broken! And now: How does Giraffe get warm?", "暖气坏了！跟我一起说！", function () { sc33({ w: ghs87({}) }); say68("f2", "heater", function () { add22(lbl87(0, "the reason", 478, 172)); }); say68("f2", "And", function () { setG("ui", ""); }); say68("f2", "How", function () { add22(wrd87(1, 478, 64)); }); H9("f2", 9500); }],
        ["f3", "With a scarf! A real scarf! A very, very long scarf!", "用一条真正的围巾，一条很长很长的围巾！", function () { sc33({ w: hug87() }); H9("f3", 1400); }],
        ["z1", "Why and how are question words. Why is the cat wet? The word why asks for a reason.", "why 和 how 是疑问词。why 用来问原因", lit33(1, "z1", {})],
        ["z2", "How does the cat get dry? The word how asks about the way to do something.", "how 用来问做事情的方法", lit33(2, "z2", {})],
        ["z4", "Giraffe needs a very long scarf! How do we make it? Play the games and help!", "长颈鹿需要一条很长的围巾！怎么做呢？去游戏里帮帮忙吧！", function () { document.body.classList.remove("posterMode"); sc33({ w: hug87() }); say68("z4", "How", function () { add22(wrd87(1, 480, 60)); }); at33("z4", "Play", function () { SFX.fan29(); }, 1, 0); saveAt(0); H9("z4", 1300); }]
      ]
    }
  ];
