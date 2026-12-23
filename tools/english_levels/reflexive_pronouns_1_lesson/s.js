  /* ===================== The Boomerang Fun House: reflexive pronouns, one ===================== */
  var XL13 = {}, SPK9 = { a2: "m", a4: "m", bq1: "m", bq2: "m", bq3: "m", c0: "a", c2: "a", c3: "a", cq1: "a", cq1ok: "a", c9: "m", er: "m", d4: "m", d13: "m", e0: "m", e2: "m", e5: "m", fq4: "a", z2: "a", z7: "m", zq1: "m" };
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.75); }
  var P2 = [["Ben", 175], ["dog", 420]], KM = [["Kim", 190], ["Mia", 420]], BD = [["Ben", 190], ["Dad", 420]];
  // Ben and the dog with the bubble boomerang
  function throwSt() { st17(row9(P2, {}), { its: itm("boo", '<g transform="translate(254 212)"><g class="wig9"><g><circle r="40" fill="#fff" stroke="#F5A623" stroke-width="5"/><g transform="scale(1.25)">' + prop17("boom") + "</g></g></g></g>") }); }
  // two people pop up on two words: himself is for a boy or a man
  function FOR(key, en, zh, word, A) { return [key, en, zh, function () { st17('<g id="fo0"></g><g id="fo1"></g>', { mir: { word: word } }); A.forEach(function (a, i) { atW(key, a[0], function () { setG("fo" + i, '<g class="cldn16">' + a[1] + "</g>"); SFX.pop(); }); }); H9(key, 1000); }]; }
  function who9(w, x, s) { return on17(w, x, who17(w, {}), s) + name17(w, x, 316); }
  function PAIR(key, a, b, en, zh, w, v, o) { o = o || {}; return [key, en, zh, function () { st17(actor17(w, v || "see", { x: o.big ? 222 : 205 }), { big: o.big, mir: { word: b, w: w, v: v || "see" } }); setG("ui", pair17(a, b)); SFX.ding(); H9(key, 900); }]; }

  var S = [
    { // 0 the fun house and the five dark mirrors
      start: function () {},
      steps: [
        ["a0", "Hi! I'm Bolt! Welcome to the <b>Boomerang Fun House</b>! We open tonight!", "嗨！我是 Bolt！欢迎来到回旋镖欢乐屋！我们今晚开门！", function () { show(svg(out17() + prof(196, 320, 0.8) + mo(410, 322, 1) + '<g id="ui"></g><g id="fx"></g>')); SFX.chime(); H9("a0", 500); }],
        ["a1", "Look at our five magic mirrors! Oh no! All the lights are out!", "看我们的五面魔镜！糟糕！灯全都灭了！", function () { hall17([], "", { all: 1 }); atW("a1", "oh", function () { setG("mir", five17([], 212)); SFX.buzz(); $("mir").setAttribute("class", "shiv17"); later(function () { $("mir").removeAttribute("class"); }, 500); }); H9("a1", 700); }],
        ["a2", "I'm Mo! Every mirror needs a magic word. Learn the word, and the mirror lights up!", "我是 Mo！每面镜子都需要一个魔法单词。学会这个单词，镜子就会亮起来！", function () { hall17([]); atW("a2", "lights", function () { setG("mir", five17([], 212, true)); SFX.chime(); later(function () { setG("mir", five17([], 212)); }, 1000); }); H9("a2", 700); }],
        ["a3", "Let me try! Pizza! Pizza! Pizza!", "让我试试！披萨！披萨！披萨！", function () { hall17([]); setG("ui", '<g class="cldn16">' + say9(390, 196, "Pizza!") + "</g>"); [1, 2, 3].forEach(function (n) { atW("a3", "pizza", function () { var e = $("rw_" + Object.keys(SELF17)[n]); e.setAttribute("class", "shiv17"); SFX.boing(); later(function () { e.setAttribute("class", ""); }, 450); }, n); }); H9("a3", 800); }],
        ["a4", "Ha ha! No, Bolt! Let's throw a boomerang first!", "哈哈！不对，Bolt！我们先来扔回旋镖吧！", function () { hall17([]); atW("a4", "boomerang", function () { setG("act", '<g class="cldn16"><g transform="translate(296 236) scale(1.5)"><g class="spin7">' + prop17("boom") + "</g></g></g>"); SFX.whoosh(); }); H9("a4", 800); }]
      ]
    },
    { // 1 the action comes back
      start: function () {},
      steps: [
        ["b0", "You know these pronouns: I, you, he, she, it. Today, each one gets a partner!", "这些代词你都认识：I，you，he，she，it。今天，它们每个都会有一个搭档！", function () {
          var P = [["I", "myself"], ["you", "yourself"], ["he", "himself"], ["she", "herself"], ["it", "itself"]]; st17("", {});
          function cd(p, i, q) { return '<g class="cldn16"><g transform="translate(' + (92 + i * 104) + " " + (q ? 196 : 112) + ')">' + (q ? '<rect x="-42" y="-30" width="84" height="60" rx="16" fill="#fff" stroke="' + dk17(p[1]) + '" stroke-width="5"/>' + tt9("?", 0, 14, 40, dk17(p[1]), 800) : lw17(p[0], '<rect x="-42" y="-34" width="84" height="68" rx="16" fill="' + TINT17[p[1]] + '" stroke="' + dk17(p[1]) + '" stroke-width="5"/>' + tt9(p[0], 0, 13, 38, K17, 800))) + "</g></g>"; }
          P.forEach(function (p, i) { atW("b0", p[0], function () { $("grp").insertAdjacentHTML("beforeend", cd(p, i)); SFX.pop(); }, p[0] === "you" ? 2 : 1); }); atW("b0", "partner", function () { $("grp").insertAdjacentHTML("beforeend", P.map(function (p, i) { return cd(p, i, 1); }).join("")); SFX.chime(); }); H9("b0", 900);
        }],
        ["bq1", "Ben has a bubble boomerang. Help Ben throw it!", "Ben 有一个泡泡回旋镖。帮 Ben 把它扔出去吧！", throwSt, { act9: "pull", sel: "boo", hint: "Tap the boomerang <small>点一下回旋镖</small>", doit: function () { setG("its", ""); return toss17(P2, 0, 1, "boom", function () { setQ(P2, 1, { foam: 1, face: "o" }); }) + 200; }, onOk: function () { top17("Ben washes the dog.", {}); hopQ(1); H9("bq1ok", 900); }, ok: ["bq1ok", "Splash! Ben washes the dog.", "哗啦！Ben 给小狗洗澡。"] }],
        ["bq2", "Throw it again! Watch where it goes!", "再扔一次！看看它飞到哪里去！", throwSt, { act9: "pull", sel: "boo", hint: "Tap the boomerang <small>点一下回旋镖</small>", doit: function () { setG("its", ""); return toss17([P2[0]], 0, 0, "boom", function () { setQ(P2, 0, { foam: 1, face: "silly" }); }) + 200; }, onOk: function () { top17("Ben washes himself.", {}); H9("bq2ok", 1100); }, ok: ["bq2ok", "Whoosh! It comes back! Ben washes <b>himself</b>.", "嗖！它飞回来了！Ben 给自己洗澡。"] }],
        ["b3", "The action comes back to Ben. Ben does it, and Ben gets it!", "动作又回到了 Ben 自己身上。做动作的是 Ben，被洗的也是 Ben！", function () { st17(row9(P2, {}), {}); setQ(P2, 0, { foam: 1, face: "silly" }); top17("Ben washes himself.", {}); function lp() { setG("act", loop17(P2[0][1])); SFX.whoosh(); } atW("b3", "back", lp); atW("b3", "does", function () { setG("act", ""); hopQ(0); }); atW("b3", "gets", function () { hopQ(0, false); lp(); sparkle(P2[0][1], 190, true); }); H9("b3", 1000); }],
        ["b4", "Himself is a <b>reflexive pronoun</b>. It tells us that the action comes back.", "himself 是 reflexive pronoun，反身代词。它告诉我们：动作又回到自己身上。", function () {
          st17(row9(P2, {}), {}); setQ(P2, 0, { foam: 1, face: "silly" }); top17("Ben washes himself.", {}); atW("b4", "reflexive", function () { setG("ui", '<g class="pop"><rect x="52" y="7" width="496" height="86" rx="20" fill="#fff" stroke="#1D3F8A" stroke-width="5"/>' + tt9("reflexive pronoun", 300, 44, 37, "#1D3F8A", 800) + tt9("反身代词 · the action comes back", 300, 79, 23, "#1E2A4A", 700) + "</g>"); SFX.chime(); }); atW("b4", "action", function () { setG("act", loop17(P2[0][1])); SFX.whoosh(); }); H9("b4", 1300);
        }],
        PICK("bq3", "Ben washes himself. Who gets the bubbles? Tap!", "Ben washes himself. 谁会满身泡泡？点一点！", { sent: "Ben washes himself.", L: P2, d: 0, ans: 0 }, "Yes! Himself means Ben!", "对！himself 说的就是 Ben 自己！", [null, ["bq3no1", "Oops! Now Ben washes the dog. But himself means Ben. Try again!", "哎呀！这样就变成 Ben 给小狗洗澡了。可是 himself 说的是 Ben 自己。再试一次！"]])
      ]
    },
    { // 2 myself, yourself
      start: function () {},
      steps: [
        EX("c0", "I'm Mia! I look in the mirror. I see <b>myself</b>!", "我是 Mia！我照镜子。我看见了我自己！", "Mia", "see", "myself", { say: 1, t: "I see myself!" }),
        PAIR("c1", "I", "myself", "Mia says <b>I</b>. The action comes back, so she says <b>myself</b>.", "Mia 说的是 I。动作又回到自己身上，所以她说 myself，我自己。", "Mia"),
        EX("c2", "I dry <b>myself</b>.", "我把自己擦干。", "Mia", "dry", "myself", { say: 1 }),
        EX("c5", "Now I talk to Mia. Mia, you see <b>yourself</b>!", "现在我来跟 Mia 说话。Mia，你看见你自己了！", "Mia", "see", "yourself", { big: 1, t: "You see yourself!" }),
        PAIR("c6", "you", "yourself", "I say <b>you</b> to Mia, so I say <b>yourself</b>.", "我对 Mia 说的是 you，所以我说 yourself，你自己。", "Mia", "see", { big: 1 }),
        EX("c7", "You wash <b>yourself</b>. Look at the bubbles!", "你给自己洗澡。看这些泡泡！", "Mia", "wash", "yourself", { big: 1, t: "You wash yourself." }),
        WORD("cq1", "I wash ____. Which word lights up my mirror?", "我给____洗澡。哪个单词能点亮我的镜子？", { w: "Mia", v: "wash" }, ["yourself", "myself"], 1, "Yes! I wash <b>myself</b>. The mirror is on!", "对！I wash myself. 镜子亮了！", [["cq1no0", "Splash! Yourself goes with you. But Mia says I. Try again!", "哗啦！yourself 要和 you 搭配。可是 Mia 说的是 I。再试一次！"], null], [null, null]),
        WORD("cq2", "Mia, you dry ____. Which word lights up this mirror?", "Mia，你把____擦干。哪个单词能点亮这面镜子？", { w: "Mia", v: "dry", big: 1 }, ["yourself", "myself"], 0, "Yes! You dry <b>yourself</b>!", "对！You dry yourself!", [null, ["cq2no1", "Splash! Myself goes with I. But I say you to Mia. Try again!", "哗啦！myself 要和 I 搭配。可是我对 Mia 说的是 you。再试一次！"]], [null, null]),
        ["c9", "Two mirrors are on! Three more to go!", "两面镜子亮了！还有三面！", function () { hall17(["myself", "yourself"]); SFX.cheer(); ["himself", "herself", "itself"].forEach(function (w) { atW("c9", "three", function () { $("rw_" + w).setAttribute("class", "shiv17"); later(function () { $("rw_" + w).setAttribute("class", ""); }, 700); }); }); H9("c9", 900); }]
      ]
    },
    { // 3 a rest
      start: function () {},
      steps: [REST17("er", "Good work! You can rest now, or go on!", "做得真好！你可以休息一下，也可以继续！", "Yay! Let's light up the next mirror!", "太棒了！我们去点亮下一面镜子吧！")]
    },
    { // 4 himself, herself, itself
      start: function () {},
      steps: [
        FOR("d0", "<b>Himself</b> is for a boy or a man.", "himself，他自己，用来说男孩或者男人。", "himself", [["boy", who9("Ben", 130)], ["man", who9("Dad", 250)]]),
        EX("d1", "Ben dries <b>himself</b>.", "Ben 把自己擦干。", "Ben", "dry", "himself"),
        EX("d2", "Dad washes <b>himself</b>.", "爸爸给自己洗澡。", "Dad", "wash", "himself"),
        ["d3", "He and <b>himself</b> are partners. Let me build it! His and self! Boing! They do not click!", "he 和 himself 是搭档。我来拼一拼！his 和 self！弹开了！它们合不上！", function () {
          st17(ben17() + '<g id="slf">' + self17() + "</g>", {}); setG("grp", ben17()); setG("ui", pair17("he", "himself")); atW("d3", "build", function () { setG("ui", ""); setG("grp", ben17() + '<g id="slf">' + self17() + "</g>"); });
          atW("d3", "his", function () { setG("its", '<g id="hs" class="mv" style="transform:translate(110px,46px)">' + half17("his", HC17.his) + "</g>"); SFX.pop(); }); atW("d3", "self", function () { moveTo("hs", 222, 142, 0, 380); });
          atW("d3", "boing", function () { SFX.boing(); moveTo("hs", 156, 262, 0, 420); $("slf").setAttribute("class", "shiv17"); later(function () { $("slf").setAttribute("class", ""); }, 450); }); H9("d3", 900);
        }],
        ["d4", "Use him, Bolt! Him and self! Click! <b>Himself</b>!", "Bolt，要用 him！him 和 self！咔嗒！himself！", function () { st17(ben17() + '<g id="slf">' + self17() + "</g>", { its: '<g id="hs" class="mv" style="transform:translate(110px,46px)">' + half17("him", HC17.him) + "</g>" }); atW("d4", "self", function () { moveTo("hs", 236, 142, 0, 380); }); atW("d4", "click", function () { rm("hs"); setG("slf", whole17()); SFX.click(); SFX.chime(); sparkle(300, 140, true); hp17(); }); H9("d4", 1000); }],
        WORD("dq1", "Dad dries ____. Which word is right?", "爸爸把____擦干。哪个单词是对的？", { w: "Dad", v: "dry" }, ["myself", "himself"], 1, "Yes! Dad dries <b>himself</b>.", "对！Dad dries himself.", [["dq1no0", "Splash! Myself goes with I. But Dad is a man. Try again!", "哗啦！myself 要和 I 搭配。可是爸爸是男人。再试一次！"], null], [null, null]),
        FOR("d5", "<b>Herself</b> is for a girl or a woman.", "herself，她自己，用来说女孩或者女人。", "herself", [["girl", who9("Kim", 130)], ["woman", who9("Mom", 250)]]),
        EX("d6", "Kim sees <b>herself</b>.", "Kim 看见了自己。", "Kim", "see", "herself"),
        EX("d7", "Mom washes <b>herself</b>.", "妈妈给自己洗澡。", "Mom", "wash", "herself"),
        PAIR("d8", "she", "herself", "She and <b>herself</b> are partners.", "she 和 herself 是搭档。", "Kim"),
        WORD("dq2", "Kim dries ____. Which word is right?", "Kim 把____擦干。哪个单词是对的？", { w: "Kim", v: "dry" }, ["herself", "himself"], 0, "Yes! Kim dries <b>herself</b>.", "对！Kim dries herself.", [null, ["dq2no1", "Eek! Ben is in the mirror! Himself is for a boy. But Kim is a girl. Try again!", "呀！镜子里是 Ben！himself 用来说男孩。可是 Kim 是女孩。再试一次！"]], [null, "Ben"]),
        FOR("d9", "<b>Itself</b> is for an animal or a thing.", "itself，它自己，用来说动物或者东西。", "itself", [["animal", who9("cat", 118)], ["thing", '<g transform="translate(262 176) scale(1.5)">' + prop17("boom") + "</g>"]]),
        EX("d10", "The cat licks <b>itself</b>.", "小猫舔自己的毛。", "cat", "lick", "itself"),
        EX("d11", "Brrr! The dog dries <b>itself</b>.", "抖抖抖！小狗把自己甩干。", "dog", "shake", "itself", { t: "The dog dries itself." }),
        PAIR("d12", "it", "itself", "It and <b>itself</b> are partners.", "it 和 itself 是搭档。", "cat"),
        WORD("dq3", "The cat washes ____. Which word is right?", "小猫给____洗澡。哪个单词是对的？", { w: "cat", v: "wash" }, ["itself", "yourself"], 0, "Yes! The cat washes <b>itself</b>.", "对！The cat washes itself.", [null, ["dq3no1", "Splash! Yourself goes with you. But this is an animal. Try again!", "哗啦！yourself 要和 you 搭配。可是这是一只动物。再试一次！"]], [null, null]),
        ["d13", "Hooray! All five mirrors are on!", "太棒了！五面镜子全亮了！", function () { hall17(Object.keys(SELF17)); SFX.cheer(); confetti7(); H9("d13", 1200); }]
      ]
    },
    { // 5 her or herself, him or himself
      start: function () {},
      steps: [
        ["e0", "Kim looks in the mirror. Kim sees <b>herself</b>.", "Kim 照镜子。Kim 看见了自己。", function () { st17(actor17("Kim", "see"), { mir: { word: "herself", w: "Kim", lit: 1, tag: "Kim" } }); top17("Kim sees herself.", {}); atW("e0", "herself", function () { back17(205); hp17(); }); H9("e0", 1100); }],
        ["e1", "My turn! Kim sees <b>her</b>. Oh! That is Mia!", "该我了！Kim sees her. 咦！那是 Mia！", function () { st17(actor17("Kim", "see"), { mir: { col: GREY17, word: "her" } }); top17("Kim sees her.", {}); atW("e1", "her", function () { setM({ col: GREY17, word: "her", w: "Mia", tag: "Mia", sh: 1 }); SFX.boing(); setG("actr", who17("Kim", { face: "o", arm: "up" })); hp17(); }); atW("e1", "that", function () { setM({ col: GREY17, word: "her", w: "Mia", tag: "Mia" }); }); H9("e1", 1000); }],
        ["e2", "<b>Her</b> is another girl. <b>Herself</b> is Kim!", "her 说的是另一个女孩。herself 说的是 Kim 自己！", function () {
          show(svg('<g id="wld">' + house17({ g: 226 }) + '</g><g id="mir">' + mir17({ id: "m1", x: 170, col: GREY17, word: "her" }) + mir17({ id: "m2", x: 430, word: "herself" }) + '</g><g id="grp">' + on17("Kim", 300, who17("Kim", {}), 1.12) + name17("Kim", 300, 316) + "</g>" + mo(42, 322, 0.6) + prof(562, 322, 0.46) + '<g id="ui"></g><g id="fx"></g>'));
          atW("e2", "her", function () { setG("mir", mir17({ id: "m1", x: 170, col: GREY17, word: "her", w: "Mia", tag: "Mia" }) + mir17({ id: "m2", x: 430, word: "herself" })); SFX.pop(); }); atW("e2", "herself", function () { setG("mir", mir17({ id: "m1", x: 170, col: GREY17, word: "her", w: "Mia", tag: "Mia" }) + mir17({ id: "m2", x: 430, word: "herself", w: "Kim", tag: "Kim", lit: 1 })); SFX.chime(); }); H9("e2", 1500);
        }],
        PICK("eq1", "Kim washes herself. Who gets the bubbles?", "Kim washes herself. 谁会满身泡泡？", { sent: "Kim washes herself.", L: KM, d: 0, ans: 0 }, "Yes! It comes back. Herself is Kim!", "对！飞回来了。herself 说的就是 Kim 自己！", [null, ["eq1no1", "Oops! Now Kim washes her. But herself means Kim. Try again!", "哎呀！这样就成了 Kim washes her. 可是 herself 说的是 Kim 自己。再试一次！"]]),
        ["e3", "Ben washes <b>him</b>. Oh! Dad gets the bubbles!", "Ben washes him. 哦！满身泡泡的是爸爸！", function () { st17(row9(BD, {}), {}); top17("Ben washes him.", {}); setG("act", fly9("boom", 249, 212)); atW("e3", "him", function () { toss17(BD, 0, 1, "boom", function () { setQ(BD, 1, { foam: 1, face: "o" }); }); }); H9("e3", 1300); }],
        ["e4", "Ben washes <b>himself</b>. Now Ben gets the bubbles!", "Ben washes himself. 现在满身泡泡的是 Ben！", function () { st17(row9(BD, {}), {}); top17("Ben washes himself.", {}); setG("act", fly9("boom", 249, 212)); atW("e4", "himself", function () { toss17(BD, 0, 0, "boom", function () { setQ(BD, 0, { foam: 1, face: "silly" }); }); }); H9("e4", 1300); }],
        ["e5", "<b>Him</b> is somebody else. <b>Himself</b> is Ben!", "him 说的是别人。himself 说的是 Ben 自己！", function () { st17(row9(BD, {}), {}); atW("e5", "him", function () { $("ui").insertAdjacentHTML("beforeend", '<g class="cldn16">' + pl17("him", 420, 92, 34, "#C2400E") + arrowDn(420, 146).replace("scale", "scale") + "</g>"); hopQ(1); SFX.pop(); }); atW("e5", "himself", function () { hopQ(1, false); $("ui").insertAdjacentHTML("beforeend", '<g class="cldn16">' + pl17("himself", 190, 52, 34) + "</g>"); hopQ(0); setG("act", loop17(190)); SFX.whoosh(); }); H9("e5", 1400); }],
        PICK("eq2", "Dad washes him. Who gets the bubbles?", "Dad washes him. 谁会满身泡泡？", { sent: "Dad washes him.", L: BD, d: 1, ans: 0 }, "Yes! Him is Ben, not Dad.", "对！him 说的是 Ben，不是爸爸。", [null, ["eq2no1", "Oops! Now Dad washes himself. But him is somebody else. Try again!", "哎呀！这样就成了 Dad washes himself. 可是 him 说的是别人。再试一次！"]])
      ]
    },
    { // 6 all mixed
      start: function () {},
      steps: [
        ["f0", "Here are five tricky tests! Are you ready?", "这里有五个难一点的测试！准备好了吗？", function () { hall17(Object.keys(SELF17)); atW("f0", "ready", function () { SFX.cheer(); }); H9("f0", 700); }],
        PICK("fq1", "The dog washes itself. Who gets the bubbles?", "The dog washes itself. 谁会满身泡泡？", { sent: "The dog washes itself.", L: [["dog", 185], ["cat", 420]], d: 0, ans: 0 }, "Yes! Itself means the dog!", "对！itself 说的就是小狗自己！", [null, ["fq1no1", "Meow! Now the dog washes the cat. But itself means the dog. Try again!", "喵！这样就成了小狗给小猫洗澡。可是 itself 说的是小狗自己。再试一次！"]]),
        BUILD("fq2", "He sees ____ in the mirror. Push the two right halves together!", "他在镜子里看见____。把对的两半推到一起！", "Click! He sees <b>himself</b>!", "咔嗒！He sees himself!", ["fq2no0", "Boing! His and self do not click. Try again!", "弹开了！his 和 self 合不上。再试一次！"]),
        WORD("fq3", "Mom dries ____. Which word is right?", "妈妈把____擦干。哪个单词是对的？", { w: "Mom", v: "dry" }, ["himself", "itself", "herself"], 2, "Yes! Mom dries <b>herself</b>!", "对！Mom dries herself!", [["fq3no0", "Eek! Dad is in the mirror! Himself is for a boy or a man. Try again!", "呀！镜子里是爸爸！himself 用来说男孩或者男人。再试一次！"], ["fq3no1", "Meow! The cat is in the mirror! Itself is for an animal or a thing. Try again!", "喵！镜子里是小猫！itself 用来说动物或者东西。再试一次！"], null], ["Dad", "cat", null]),
        WORD("fq4", "Ben, you see ____. Which word do I need?", "Ben，你看见____。我该用哪个单词？", { w: "Ben", v: "see", x: 226, mo: 0, more: '<g transform="translate(76 300)"><g id="mia"><g id="miab" ><g transform="scale(1.3)">' + who17("Mia", { arm: "wave" }) + "</g></g></g></g>" + name17("Mia", 76, 316) }, ["myself", "yourself", "himself"], 1, "Yes! Mia talks to Ben and says you. You see <b>yourself</b>!", "对！Mia 在跟 Ben 说话，说的是 you。You see yourself!", [["fq4no0", "Splash! Myself goes with I. But Mia says you. Try again!", "哗啦！myself 要和 I 搭配。可是 Mia 说的是 you。再试一次！"], null, ["fq4no2", "Good try! Ben is a boy. But Mia talks to Ben and says you. Try again!", "差一点点！Ben 是男孩。可是 Mia 在跟 Ben 说话，说的是 you。再试一次！"]], [null, null, null]),
        PICK("fq5", "Kim dries her with a towel. Who gets dry?", "Kim dries her with a towel. 谁被擦干了？", { sent: "Kim dries her with a towel.", L: [["Ben", 110], ["Kim", 300], ["Mia", 490]], d: 1, ans: 2, dry: 1 }, "Yes! Her is another girl. Her is Mia!", "对！her 说的是另一个女孩，就是 Mia！", [["fq5no0", "Oops! Ben is a boy. Her is a girl. Try again!", "哎呀！Ben 是男孩。her 说的是女孩。再试一次！"], ["fq5no1", "Oops! Now Kim dries herself. But her is another girl. Try again!", "哎呀！这样就成了 Kim dries herself. 可是 her 说的是另一个女孩。再试一次！"], null]),
        ["f1", "Wow! You passed all five tests!", "哇！五个测试你全通过了！", function () { hall17(Object.keys(SELF17)); $("mir").firstChild.setAttribute("data-x", 1); SFX.cheer(); confetti7(); H9("f1", 1000); }]
      ]
    },
    { // 7 the poster, and the fun house opens
      start: function () {},
      steps: [
        ["z1", "Here is <b>Bolt's mirror poster</b>! A reflexive pronoun tells us that the action comes back.", "这是 Bolt 的魔镜海报！反身代词告诉我们：动作又回到自己身上。", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap tmap17" id="poster"></div>'); mapT(); }],
        ["z2", "<b>I</b> and <b>myself</b>. I see myself.", "I 和 myself，我自己。I see myself.", litT("myself")],
        ["z3", "<b>You</b> and <b>yourself</b>. You dry yourself.", "you 和 yourself，你自己。You dry yourself.", litT("yourself")],
        ["z4", "<b>He</b> and <b>himself</b>, for a boy or a man. Ben dries himself.", "he 和 himself，他自己，用来说男孩或者男人。Ben dries himself.", litT("himself")],
        ["z5", "<b>She</b> and <b>herself</b>, for a girl or a woman. Kim sees herself.", "she 和 herself，她自己，用来说女孩或者女人。Kim sees herself.", litT("herself")],
        ["z6", "<b>It</b> and <b>itself</b>, for an animal or a thing. The cat licks itself.", "it 和 itself，它自己，用来说动物或者东西。The cat licks itself.", litT("itself")],
        ["zq1", "Press the button to open the fun house!", "按下按钮，打开欢乐屋吧！", function () { document.body.classList.remove("posterMode"); show(svg('<g id="wld">' + out17() + "</g>" + prof(196, 320, 0.8) + mo(410, 322, 1) + itm("opn", '<g transform="translate(536 236)"><g class="shut16"><circle r="46" fill="#fff" stroke="#1E2A4A" stroke-width="5"/><circle r="33" fill="#E5533D" stroke="#8E2415" stroke-width="5"/></g></g>') + '<g id="ui"></g><g id="fx"></g>')); }, { act9: "pull", sel: "opn", hint: "Press the red button <small>按下红色按钮</small>", doit: function () { rm("opn"); SFX.click(); setG("wld", out17(1)); sparkle(300, 210, true); later(function () { SFX.chime(); confetti7(); }, 250); return 900; }, onOk: function () { SFX.cheer(); H9("zq1ok", 900); }, ok: ["zq1ok", "Ta-da! The fun house is open!", "当当当当！欢乐屋开门啦！"] }],
        ["z7", "Everybody dances! Now let's play some games!", "大家一起跳舞！现在我们去玩游戏吧！", function () { party17(); SFX.song(); confetti7(); saveAt(0); }]
      ]
    }
  ];
  function litT(k) { return function () { $("pr_" + k).classList.add("lit"); SFX.pop(); }; }
  function mapT() {
    function row(p, w, who, v, mean, ex) { var c = SELF17[w]; return '<div class="prow" id="pr_' + w + '" style="border-color:' + c[1] + ";background:" + TINT17[w] + '"><div class="pn tk" style="color:' + c[1] + '"><b data-c="' + w + '">' + w + '</b><small style="color:#1E2A4A">' + c[2] + '</small></div><svg class="ptr" viewBox="-84 -128 188 134">' + (v === "see" ? '<g transform="translate(-32 0)">' + act17(who, v) + '</g><g transform="translate(56 0) scale(.72)">' + mirror17("pm_" + w, { w: 84, h: 118, col: c, lit: 1, "in": refl17(who, 84, 118, 0.95) }) + "</g>" : act17(who, v)) + '</svg><div class="pt"><span class="tk"><b data-c="' + p.toLowerCase() + '" style="color:' + c[1] + '">' + p + '</b> → <b data-c="' + w + '" style="color:' + c[1] + '">' + w + "</b></span>" + (mean ? '<span class="mn">' + mean + "</span>" : "") + '<span class="exm">' + ex + "</span></div></div>"; }
    $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-52 -186 104 188">' + prof(0, 0, 1).replace('id="prof"', "") + '</svg>Bolt\'s MIRROR POSTER</div><div class="zsub"><svg class="zbo" viewBox="-34 -34 68 68">' + prop17("boom") + "</svg><span><b>reflexive pronoun</b> 反身代词<br>The action comes back.</span></div>" +
      row("I", "myself", "Mia", "see", "", "I see myself.") + row("You", "yourself", "Mia", "dry", "", "You dry yourself.") + row("He", "himself", "Ben", "dry", "a boy or a man", "Ben dries himself.") + row("She", "herself", "Kim", "see", "a girl or a woman", "Kim sees herself.") + row("It", "itself", "cat", "lick", "an animal or a thing", "The cat licks itself."); SFX.ding();
  }
