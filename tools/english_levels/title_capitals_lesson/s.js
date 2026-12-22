  /* ===================== Bolt's Movie House: capital letters in titles ===================== */
  var SPK9 = { a2: "m", a3no: "m" };
  function act(h) { setG("act", h); }
  function sp(t) { return t.split(" "); }
  function wsOf(t) { return sp(t); }
  // funny results of a wrong pick
  function smoke(i, t) { setW(i, t, "bad"); SFX.splat(); puff(WL[i].x, WL[i].y - 40); hopM(false); }
  // first or last word: put it on the magic step and it grows. ws = the right title
  function STEP(key, en, zh, title, k, last, ok, okzh, more) {
    var R = wsOf(title), i = last ? R.length - 1 : 0, from = last ? [504, 158] : [96, 158];
    return [key, en, zh, function () { tclean(); scr(k); var s = R.slice(), h; s[i] = low10(R[i]); h = words(s, { skip: i }); var p = WL[i], t = low10(R[i]); act(stepUnder("st1", i) + h + itm("k" + i, word10("w" + i, t, { x: from[0], y: from[1], w: p.w, fs: p.fs }, ""))); setG("ui", '<g id="arr9">' + arrowDn(p.x, p.y - 24) + "</g>"); SFX.pop(); hold9((DUR[key] || 3000) + 200); },
      { act9: "car", items: ["k" + i], ans: 0, at: [[0, 0]], r: 56, at0: function () { return [[WL[i].x - from[0], WL[i].y - from[1]]]; }, hint: "Drag the word to the step, or tap it <small>把单词拖到台阶上，也可以直接点</small>",
        good: function () { setG("ui", ""); setW(i, R[i], "on"); SFX.boing(); sparkle(WL[i].x, WL[i].y - 20, true); later(function () { SFX.ding(); }, 300); return 700; }, onOk: premiere(key, more), ok: [key + "ok", ok, okzh] }];
  }
  // tap the word that is wrong. ws0 = as shown, R = right title; items = indexes that can be tapped
  function FIND(key, en, zh, shown, title, k, items, ans, ok, okzh, no, nozh, st) {
    var A = wsOf(shown), R = wsOf(title);
    return [key, en, zh, function () { tclean(); scr(k); act(words(A)); SFX.pop(); hold9((DUR[key] || 3000)); },
      { act9: "car", tp: true, items: items.map(function (i) { return "k" + i; }), ans: ans, hint: "Tap a word <small>点一个词</small>",
        good: function (j) { var i = items[j]; setW(i, R[i], kind(R, i)); sparkle(WL[i].x, WL[i].y - 20, true); if (st) later(function () { showAll(R); }, 500); return 900; },
        bad: function (j) { smoke(items[j], A[items[j]]); return 900; }, back: function (j) { setW(items[j], A[items[j]], "", "x"); },
        onOk: premiere(key), ok: [key + "ok", ok, okzh], no: [key + "no", no, nozh] }];
  }
  // tap all the words that belong together. need = indexes; st = what they become
  function ALL(key, en, zh, shown, title, k, items, need, ok, okzh, o) {
    var A = wsOf(shown), R = wsOf(title); o = o || {};
    return [key, en, zh, function () { tclean(); scr(k); act(words(A, { st: o.st })); if (o.pre) o.pre(); SFX.pop(); hold9((DUR[key] || 3000) + 200); },
      { act9: "all", items: items.map(function (i) { return "k" + i; }), need: need.map(function (i) { return items.indexOf(i); }), hint: o.hint,
        on: function (j) { var i = items[j]; if (o.on) return o.on(i, R); setW(i, R[i], kind(R, i)); sparkle(WL[i].x, WL[i].y - 20, true); return 500; },
        bad: function (j) { smoke(items[j], cap10(A[items[j]])); return 900; }, back: function (j) { setW(items[j], A[items[j]], "", "x"); },
        onOk: function () { showAll(R); premiere(key, o.more)(); }, ok: [key + "ok", ok, okzh], no: o.no ? [key + "no"].concat(o.no) : null }];
  }
  // two tiles, one gap
  function GAP(key, en, zh, title, gi, opts, ans, k, ok, okzh, no, nozh) {
    var R = wsOf(title), xs = [222, 378], fs = 30, y = 297;
    return [key, en, zh, function () { tclean(); scr(k); var h = words(R, { skip: gi, y: 222 }); act(slot10(gi) + h + opts.map(function (t, j) { return itm("t" + j, word10("v" + j, t, { x: xs[j], y: y, w: WL[gi].w, fs: WL[gi].fs }, "")); }).join("")); SFX.pop(); hold9(DUR[key] || 3000); },
      { act9: "car", items: ["t0", "t1"], ans: ans, r: 58, at0: function () { return xs.map(function (x) { return [WL[gi].x - x, WL[gi].y - y]; }); }, hint: "Drag a word to the gap, or tap it <small>把单词拖到空格里，也可以直接点</small>",
        good: function (j) { rm("t" + (1 - j)); wset10("v" + j, opts[j], WL[gi], kind(R, gi)); sparkle(WL[gi].x, WL[gi].y - 20, true); return 800; },
        bad: function (j) { wset10("v" + j, opts[j], WL[gi], "bad"); SFX.splat(); puff(WL[gi].x, WL[gi].y - 40); return 900; }, back: function (j) { wset10("v" + j, opts[j], WL[gi], "", "x"); },
        onOk: premiere(key), ok: [key + "ok", ok, okzh], no: [key + "no", no, nozh] }];
  }
  // three signs, one is right
  function SIGNS(key, en, zh, list, ans, k, ok, okzh, no, nozh) {
    return [key, en, zh, function () {
      tclean(); setG("scrg", ""); vis("bal", false);
      act(list.map(function (t, j) { var ws = sp(t), y = 62 + j * 88, L; for (var fs = 32; ; fs *= 0.97) { L = ws.reduce(function (a, w) { return a + wid10(w, fs) + 10; }, -10); if (L <= 396) break; } L = lay10(ws, 300, y, 397, fs, 10); return itm("g" + j, '<rect x="86" y="' + (y - 37) + '" width="428" height="74" rx="14" fill="#C23A4B" stroke="#7A1F2C" stroke-width="4"/><rect x="96" y="' + (y - 28) + '" width="408" height="56" rx="9" fill="#2B1D52"/>' + ws.map(function (w, i) { return word10("g" + j + "w" + i, w, L[i], ""); }).join("")); }).join("")); SFX.pop(); hold9(DUR[key] || 3000);
    }, { act9: "car", tp: true, items: ["g0", "g1", "g2"].slice(0, list.length), ans: ans, hint: "Tap a sign <small>点一块灯牌</small>",
      good: function (j) { SFX.chime(); var R = wsOf(list[j]); later(function () { vis("bal", true); scr(k); act(words(R)); showAll(R); sparkle(300, 230, true); }, 500); return 1000; },
      bad: function (j) { var e = $("g" + j); e.classList.add("shk9"); SFX.splat(); puff(300, 62 + j * 88); later(function () { e.classList.remove("shk9"); }, 900); return 1000; },
      onOk: premiere(key), ok: [key + "ok", ok, okzh], no: [key + "no", no, nozh] }];
  }
  function MEM(key, k, en, zh, title) {
    return [key, en, zh, function () { tclean(); var tx = plain(en), m = tx.search(/[?!.]/) + 1, R = wsOf(title); setG("scrg", ""); card10(k, tx.slice(0, m), tx.slice(m + 1), zh.replace(/^.*?[？]/, "").replace(/[！。]$/, "")); act(words(R)); showAll(R); later(function () { hopM(true); SFX.cheer(); sparkle(300, 200, true); }, 1200); later(function () { hopM(false); }, 3200); hold9(Math.max(2600, (DUR[key] || 2600) + 700)); }];
  }
  function cardStep(key, en, zh, k, a, b, zc, f, plus) { return [key, en, zh, function () { tclean(); setG("scrg", ""); card10(k, a, b, zc); if (f) f(); hold9((DUR[key] || 4000) + (plus || 900)); }]; }
  function pops(key, list, y, st, fs, gap, seen) { var all = (seen || []).concat(list), L = line10(all, y, 520, fs || 32, gap || 16); act(all.map(function (w, i) { return i < (seen || []).length ? word10("p" + i, w, L[i], st) : ""; }).join("")); list.forEach(function (w, i) { atW(key, w, function () { var n = i + (seen || []).length; $("act").insertAdjacentHTML("beforeend", '<g class="pop">' + word10("p" + n, w, L[n], st) + "</g>"); SFX.pop(); }); }); }
  // Mo's messy sign
  var MESS = ["tHe", "LitTle", "fRog"];
  function messy(lit) { WS = MESS.slice(); WL = line10(MESS, 86, 370, 40, 14); return marq10("mq", 90, 34, 420, 104, lit) + MESS.map(function (t, i) { return itm("k" + i, word10("w" + i, t, WL[i], "")); }).join(""); }
  function sparks(x, y) { fx('<g fill="#FFD84D" stroke="#C97A00" stroke-width="2">' + [[-34, -10], [-18, -34], [6, -40], [28, -24], [36, 4]].map(function (p) { return '<path class="pop" d="M' + (x + p[0]) + " " + (y + p[1]) + ' l8 -12 l-2 9 l8 0 l-10 14 l2 -10Z"/>'; }).join("") + "</g>"); }
  // a book, a movie and a song under three cloths
  function thing3(j) {
    var b = function (y, lines, fs) { return lines.map(function (t, i) { return tt9(t, 0, y + i * fs * 1.12, fs, j === 1 ? "#FFE68A" : "#1E2A4A", 800); }).join(""); };
    if (j === 0) return '<rect x="-58" y="-124" width="116" height="138" rx="6" fill="#7FDDA6" stroke="#16733F" stroke-width="4"/><path d="M-46 -124 V14" stroke="#16733F" stroke-width="4"/><rect x="-40" y="-114" width="92" height="50" rx="5" fill="#fff"/>' + '<g transform="translate(6 0)">' + b(-93, ["The Little", "Frog"], 18) + "</g>" + '<g transform="translate(6 2)">' + frog(0, 0, 1.15) + "</g>";
    if (j === 1) return '<rect x="-72" y="-124" width="144" height="138" rx="8" fill="#1E2A4A" stroke="#FFD84D" stroke-width="4"/>' + b(-102, ["The Little Frog"], 18) + pic9("t3m", 0, 0, 0.68, "frogsmall");
    return '<circle cy="-46" r="60" fill="#1E2A4A" stroke="#4A5578" stroke-width="4"/><circle cy="-46" r="50" fill="none" stroke="#4A5578" stroke-width="2"/><circle cy="-46" r="42" fill="#FFF1C7" stroke="#C97A00" stroke-width="3"/>' + b(-50, ["The Little", "Frog"], 15) + tt9("♪", -62, -98, 34, "#FFD84D", 800) + tt9("♫", 60, -92, 34, "#FF8FB1", 800);
  }
  var X3 = [112, 300, 488], N3 = ["a book", "a movie", "a song"];
  function cloth(j) { return itm("k" + j, '<path d="M' + (X3[j] - 80) + " 320 V196 Q" + (X3[j] - 78) + " 178 " + (X3[j] - 58) + " 178 H" + (X3[j] + 58) + " Q" + (X3[j] + 78) + " 178 " + (X3[j] + 80) + ' 196 V320 q-20 -14 -40 0 q-20 -14 -40 0 q-20 -14 -40 0 q-20 -14 -40 0Z" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="4"/>' + tt9("?", X3[j], 264, 54, "#FFD84D", 800)); }
  var OPT = "Tap both words <small>两个词都点一点</small>";

  var S = [
    { // 0 the broken sign
      start: function () { streetT(); },
      steps: [
        ["a1", "Welcome, boss! This is Bolt's Movie House. Tonight it is <b>yours</b>!", "老板好！这里是 Bolt 的电影院。今晚归你管！", function () { act(marq10("mq", 90, 34, 420, 104)); setG("ui", lever10("lv", 552, 262)); atW("a1", "yours", function () { SFX.chime(); sparkle(300, 90, true); }); hold9((DUR.a1 || 4000) + 300); }],
        ["a2", "I made the sign! The Little Frog! Look, look!", "灯牌是我做的！《小青蛙》！快看，快看！", function () { act(messy(false)); hopM(true); SFX.pop(); }],
        ["a3", "Let's turn on the lights! Pull the lever!", "我们来开灯！拉下电闸！", function () { hopM(false); }, { act9: "pull", doit: function () {
          later(function () { sparks(300, 60); SFX.thunder(); $("mq").classList.add("lit"); }, 300); later(function () { sparks(180, 80); sparks(420, 80); SFX.splat(); $("mq").classList.remove("lit"); }, 900);
          [0, 1, 2].forEach(function (i) { later(function () { var e = $("k" + i); if (e) { e.style.transition = "transform .7s cubic-bezier(.5,0,.9,.6)"; e.style.transform = "translate(" + [6, -14, 66][i] + "px," + [98, 204, 210][i] + "px)"; } SFX.whoosh(); later(SFX.stomp, 620); }, 1300 + i * 450); });
          later(function () { cls("moH", "tilt9"); puff(180, 215); SFX.boing(); $("ui").insertAdjacentHTML("beforeend", say9(110, 190, "Ouch!")); }, 2000); return 3400; }, ok: ["a3ok", "Oh no! Some letters are big, and some are small. They are all mixed up!", "哎呀！字母有的大，有的小，全都乱了！"] }],
        ["a4", "A <b>title</b> has rules for big letters. Learn the rules, boss, and the sign will shine!", "标题里，哪些字母要大写是有规则的。老板，学会规则，灯牌就会亮！", function () { cls("moH", "tilt9", false); setG("ui", ""); act(marq10("mq", 90, 34, 420, 104)); atW("a4", "shine", function () { $("mq").classList.add("lit"); SFX.chime(); sparkle(300, 90, true); }); hold9((DUR.a4 || 5000) + 700); }]
      ]
    },
    { // 1 what a title is
      start: function () { hallT(); },
      steps: [
        ["b1", "What is under here? Tap the three cloths!", "这下面是什么？点一点三块布！", function () { tclean(); setG("scrg", ""); act([0, 1, 2].map(function (j) { return '<g id="th' + j + '" transform="translate(' + X3[j] + ' 306)">' + thing3(j) + "</g>" + cloth(j); }).join("")); SFX.pop(); },
          { act9: "all", items: ["k0", "k1", "k2"], need: [0, 1, 2], hint: "Tap the cloths <small>点一点布</small>", on: function (i) { var e = $("k" + i); e.style.transition = "transform .6s ease-in"; e.style.transform = "translate(0px,-340px)"; SFX.whoosh(); sparkle(X3[i], 230, true); return 650; }, bad: function () { return 0; }, ok: ["b1ok", "A book, a movie and a song! They all have a name: <b>The Little Frog</b>.", "一本书、一部电影和一首歌！它们都有名字：《小青蛙》。"], onOk: function () { N3.forEach(function (w, j) { atW("b1ok", w.split(" ")[1], function () { $("ui").insertAdjacentHTML("beforeend", '<g class="pop"><rect x="' + (X3[j] - 52) + '" y="138" width="104" height="33" rx="10" fill="#fff" stroke="#7A4FD8" stroke-width="3.5"/>' + tt9(w, X3[j], 162, 22, "#4B2C9A", 800) + "</g>"); SFX.pop(); }); }); hold9((DUR.b1ok || 5000) + 500); } }],
        cardStep("b2", "The name of a book, a movie or a song is its <b>title</b>.", "书、电影或歌的名字，就叫标题。", "title", "title", "the name of a book, movie or song", "标题：书、电影或歌的名字", function () { act(words(["The", "Little", "Frog"])); }),
        ["b3", "Look at this book. Which one is the <b>title</b>? Tap it!", "看这本书。哪一个是标题？点一点！", function () { tclean(); setG("scrg", ""); act('<rect x="178" y="26" width="244" height="292" rx="10" fill="#7FDDA6" stroke="#16733F" stroke-width="5"/><path d="M198 26 V318" stroke="#16733F" stroke-width="5"/>' + pic9("bk3", 310, 220, 0.98, "catjump") + itm("k0", '<rect x="212" y="42" width="196" height="50" rx="10" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + tt9("My Happy Cat", 310, 76, 26)) + itm("k1", '<rect x="212" y="254" width="196" height="50" rx="10" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + tt9("by Ben", 310, 288, 26))); SFX.pop(); hold9(DUR.b3 || 3000); },
          { act9: "car", tp: true, items: ["k0", "k1"], ans: 0, hint: "Tap the title <small>点标题</small>", good: function () { sparkle(310, 60, true); SFX.chime(); return 500; }, bad: function () { cls("k1", "shk9"); later(function () { cls("k1", "shk9", false); }, 900); return 700; }, onOk: function () { hopM(true); hold9((DUR.b3ok || 3000) + 900); }, ok: ["b3ok", "Yes! <b>My Happy Cat</b> is the title. It is the name of the book.", "对！My Happy Cat 是标题，是这本书的名字。"], no: ["b3no", "Ben wrote the book. What is the name of the book? Try again!", "Ben 是写书的人。书的名字是什么呢？再试一次！"] }]
      ]
    },
    { // 2 the first word
      start: function () { hallT(); },
      steps: [
        cardStep("c0", "Rule one! The <b>first word</b> of a title starts with a big letter. Always!", "规则一！标题的第一个词，首字母总是要大写！", "first", "first word", "always big", "第一个词：总是大写", function () { act(words(["the", "Little", "Frog"])); $("act").insertAdjacentHTML("afterbegin", stepUnder("st1", 0)); atW("c0", "first", function () { SFX.pop(); hop("k0"); }); atW("c0", "big", function () { hop("k0", false); setW(0, "The", "on"); SFX.boing(); sparkle(WL[0].x, WL[0].y - 20, true); }); }),
        STEP("c1", "This green step is magic. Put <b>the</b> on the step!", "这个绿色台阶有魔法。把 the 放上去！", "The Little Frog", "frogsmall", false, "It grows! <b>The</b> has a big T now. The Little Frog!", "它长高了！The 的 T 变成大写了。《小青蛙》！"),
        STEP("c2", "<b>A</b> is a tiny word. But it comes first. Put it on the step!", "a 是个很小的词，但是它排在第一个。把它放上台阶！", "A Big Red Bus", "redbus", false, "Big A! <b>A</b> Big Red Bus. Beep, beep!", "大写的 A！《一辆红色大巴士》。嘀嘀！"),
        STEP("c3", "One more! <b>My</b> comes first. Put it on the step!", "再来一个！my 排在第一个。把它放上台阶！", "My Happy Cat", "catjump", false, "Big M! <b>My</b> Happy Cat. Look at it jump!", "大写的 M！《我的快乐小猫》。看它跳得多高！"),
        FIND("cq1", "One word is wrong. Which word needs a big letter?", "有一个词写错了。哪个词需要大写？", "the Red Train", "The Red Train", "trainstop", [0, 1, 2], 0, "Yes! <b>The</b> comes first, so it is big. The Red Train!", "对！The 是第一个词，所以要大写。《红色的火车》！", "Pop! That word has a big letter already. Look at the first word. Try again!", "啪！这个词已经大写了。看看第一个词。再试一次！"),
        GAP("cq2", "Which one goes first in the title?", "标题的开头该放哪一个？", "A Yellow Bell", 0, ["a", "A"], 1, "bell", "Yes! Big A, first word. <b>A</b> Yellow Bell. Ding, dong!", "对！第一个词，用大写的 A。《一个黄色的铃铛》。叮咚！", "Pop! That a is small. The first word is always big. Try again!", "啪！这个 a 是小写的。第一个词总是要大写。再试一次！"),
        ["cq3", "Two posters! One title is wrong. Tap the wrong one!", "两张海报！有一张的标题写错了。点出写错的那张！", function () { tclean(); setG("scrg", ""); vis("bal", false); var P = [["The", "Sleepy", "Mouse"], ["my", "Big", "Shoe"]]; act(P.map(function (ws, j) { var x = [168, 432][j], fs = 24, L; for (;; fs *= 0.97) if (ws.reduce(function (a, w) { return a + wid10(w, fs) + 7; }, -7) <= 214) break; L = lay10(ws, x, 68, 215, fs, 7); return itm("k" + j, poster10("ps" + j, x, 24, 1, ["mosleep", "shoe"][j]) + ws.map(function (w, i) { return word10("ps" + j + "w" + i, w, L[i], ""); }).join("")); }).join("")); SFX.pop(); hold9(DUR.cq3 || 3000); },
          { act9: "car", tp: true, items: ["k0", "k1"], ans: 1, hint: "Tap a poster <small>点一张海报</small>", good: function () { later(function () { vis("bal", true); scr("shoe"); act(words(["My", "Big", "Shoe"], { st: ["on", "", ""] })); sparkle(WL[0].x, 210, true); }, 400); return 900; }, bad: function () { cls("k0", "shk9"); later(function () { cls("k0", "shk9", false); }, 900); return 800; }, onOk: premiere("cq3"), ok: ["cq3ok", "Yes! <b>My</b> is the first word. Now it has a big M. My Big Shoe!", "对！my 是第一个词，现在 M 大写了。《我的大鞋子》！"], no: ["cq3no", "This one is right! The has a big T. Look at the other first word. Try again!", "这张是对的！The 的 T 是大写的。看看另一张的第一个词。再试一次！"] }],
        MEM("cz", "first", "First word? Always big!", "第一个词？总是大写！", "The Little Frog")
      ]
    },
    { // 3 star words
      start: function () { hallT(); },
      steps: [
        cardStep("d0", "Rule two! Some words are <b>stars</b>. They tell us the most, so they get a big letter.", "规则二！有些词是明星。它们告诉我们最重要的内容，所以首字母要大写。", "star", "star words", "big", "重要的词：大写", function () { act(words(["Mia", "Flies", "a", "Kite"])); atW("d0", "stars", function () { [0, 1, 3].forEach(function (i, n) { later(function () { setW(i, ["Mia", "Flies", "", "Kite"][i], "star"); SFX.pop(); }, n * 260); }); }); }),
        ALL("d1", "<b>Naming words</b> are stars. Who? What? Tap mia and kite!", "表示人和事物的词是明星。谁？什么？点一点 mia 和 kite！", "mia Flies a kite", "Mia Flies a Kite", "miakite", [0, 3], [0, 3], "Sunglasses on! <b>Mia</b> Flies a <b>Kite</b>. Big M, big K!", "戴上墨镜！《Mia 放风筝》。M 和 K 都大写！", { hint: OPT }),
        ALL("d2", "<b>Action words</b> are stars, too. What does Ben do? Tap loves!", "动词也是明星。Ben 怎么样？点一点 loves！", "Ben loves Pizza", "Ben Loves Pizza", "pizza", [1], [1], "Loves is a star! Ben <b>Loves</b> Pizza. Big L!", "loves 是明星！《Ben 爱吃披萨》。L 大写！"),
        ALL("d3", "<b>Describing words</b> are stars. How does the dog run? Tap fast!", "描述性的词也是明星。小狗跑得怎么样？点一点 fast！", "The Dog Runs fast", "The Dog Runs Fast", "dogrun", [3], [3], "Fast is a star! The Dog Runs <b>Fast</b>. Big F!", "fast 是明星！《小狗跑得快》。F 大写！"),
        ALL("d4", "Words like <b>she</b>, <b>her</b> and <b>my</b> are stars. They stand for people. Tap her!", "she, her, my 这样的词代表人，也是明星。点一点 her！", "Kim and her Apple", "Kim and Her Apple", "kimapple", [2], [2], "Her is a star! Kim and <b>Her</b> Apple. Big H!", "her 是明星！《Kim 和她的苹果》。H 大写！"),
        FIND("dq1", "One star has no big letter. Tap it!", "有一个明星词没有大写。点出来！", "Kim Reads a book", "Kim Reads a Book", "kimread", [0, 1, 3], 2, "Yes! <b>Book</b> is a naming word. It is a star. Kim Reads a Book!", "对！book 表示事物，是明星。《Kim 在看书》！", "Pop! That star is big already. What does Kim read? Try again!", "啪！这个明星词已经大写了。Kim 在读什么？再试一次！"),
        FIND("dq2", "One star has no big letter. Tap it!", "有一个明星词没有大写。点出来！", "Two Kids run Fast", "Two Kids Run Fast", "runkids", [0, 1, 2, 3], 2, "Yes! <b>Run</b> is an action word. It is a star. Two Kids Run Fast!", "对！run 是动词，是明星。《两个孩子跑得快》！", "Pop! That star is big already. What do the kids do? Try again!", "啪！这个明星词已经大写了。孩子们在做什么？再试一次！"),
        SIGNS("dq3", "Three signs! Only one is right. Tap it!", "三块灯牌！只有一块是对的。点出来！", ["Ben reads My Book", "Ben Reads my Book", "Ben Reads My Book"], 2, "benread", "Yes! Reads is a star, and My is a star. Ben <b>Reads My</b> Book!", "对！Reads 是明星，My 也是明星。《Ben 在看我的书》！", "Crack! One star on this sign is small. Reads and my are both stars. Try again!", "咔！这块灯牌上有一个明星词是小写的。reads 和 my 都是明星。再试一次！"),
        MEM("dz", "star", "Star word? Make it big!", "明星词？要大写！", "Ben Loves Pizza")
      ]
    },
    { // 4 little words
      start: function () { hallT(); },
      steps: [
        cardStep("e0", "Rule three! Some words are <b>little helpers</b>. In the middle of a title, they stay small.", "规则三！有些词是小帮手。它们在标题中间时，要小写。", "little", "little words", "small in the middle", "小词：在中间时小写", function () { act(words(["The", "Cat", "and", "the", "Fish"])); atW("e0", "helpers", function () { setW(2, "and", "help"); setW(3, "the", "help"); SFX.squeak(); }); }),
        ["e1", "Little words, group one: <b>a, an, the</b>.", "第一组小词：a, an, the。", function () { tclean(); scr(); pops("e1", ["a", "an", "the"], 236, "help", 38, 26); hold9((DUR.e1 || 3500) + 700); }],
        ALL("e2", "Look at <b>a</b> in the middle. What if we make it big? Tap it!", "看中间的 a。如果把它变成大写，会怎么样？点一点！", "Mia Flies a Kite", "Mia Flies a Kite", "miakite", [2], [2], "Puff! It is too big, so it goes back. Mia Flies <b>a</b> Kite. Small a!", "噗！太大了，它又缩回去了。《Mia 放风筝》，a 要小写！", { on: function (i) { setW(i, "A", "bad", "swl10"); SFX.whir(); later(function () { SFX.burp(); puff(WL[i].x, WL[i].y); setW(i, "a", "help"); }, 1300); return 2000; } }),
        ["e3", "Group two: <b>and, but, or</b>.", "第二组小词：and, but, or。", function () { tclean(); scr(); pops("e3", ["and", "but", "or"], 236, "help", 36, 16, ["a", "an", "the"]); hold9((DUR.e3 || 3500) + 700); }],
        ALL("e4", "Two little words are in the middle. Tap them, and they hold hands!", "中间有两个小词。点一点，它们就会手拉手！", "The Cat and the Fish", "The Cat and the Fish", "catfish", [2, 3], [2, 3], "They hold hands! The Cat <b>and the</b> Fish. Small, small!", "它们手拉手！《小猫和鱼》。两个都小写！", { hint: OPT }),
        ["e5", "Group three: <b>of, in, on, at, to, for</b>.", "第三组小词：of, in, on, at, to, for。", function () { tclean(); scr(); pops("e5", ["of", "in", "on", "at", "to", "for"], 236, "help", 34, 12); hold9((DUR.e5 || 5000) + 800); }],
        ALL("e6", "Find two little words in the middle. Tap them!", "找一找中间的两个小词，点一点！", "A Frog in the Pool", "A Frog in the Pool", "frogpool", [2, 3], [2, 3], "A Frog <b>in the</b> Pool. The little words stay small. Splash!", "《池塘里的青蛙》。小词都小写。扑通！", { hint: OPT }),
        FIND("eq1", "One little word is too big! Tap it!", "有一个小词写得太大了！点出来！", "Kim And Ben Swim", "Kim and Ben Swim", "swim", [0, 1, 2, 3], 1, "Yes! <b>And</b> is a little word. In the middle, it is small. Kim and Ben Swim!", "对！and 是小词，在中间要小写。《Kim 和 Ben 在游泳》！", "Pop! That word is a star. A star is big. Find a little helper. Try again!", "啪！这个词是明星，明星要大写。找一找小帮手。再试一次！"),
        GAP("eq2", "Which one goes in the middle?", "中间该放哪一个？", "Flowers for Mom", 1, ["For", "for"], 1, "flowers", "Yes! For is a little word in the middle. Flowers <b>for</b> Mom!", "对！for 是小词，在中间要小写。《送给妈妈的花》！", "Puff! This For is too big. It is a little word in the middle. Try again!", "噗！这个 For 太大了。它是中间的小词。再试一次！"),
        SIGNS("eq3", "Three signs! Only one is right. Tap it!", "三块灯牌！只有一块是对的。点出来！", ["A Bird In the Sky", "A Bird in the Sky", "A Bird in The Sky"], 1, "birdfly", "Yes! A comes first, so it is big. A Bird <b>in the</b> Sky!", "对！A 是第一个词，所以要大写。《天空中的小鸟》！", "Crack! One little word in the middle is too big. Try again!", "咔！中间有一个小词写得太大了。再试一次！"),
        MEM("ez", "little", "Little word in the middle? Small!", "小词在中间？要小写！", "The King of the Hill"),
        REST("er", "The King of the Hill! Great work, boss! Mo is on top. You can rest now, or go on!", "《山丘之王》！老板，真棒！Mo 站在山顶上。你可以休息一下，也可以继续！", "Great! Let's go on, boss!", "太好了！老板，我们继续！")
      ]
    },
    { // 5 the last word
      start: function () { hallT(); },
      steps: [
        cardStep("f0", "Rule four! The <b>last word</b> is always big. Even a little word!", "规则四！最后一个词总是要大写。小词也一样！", "last", "last word", "always big", "最后一个词：总是大写", function () { act(words(["Let", "the", "Cat", "in"])); $("act").insertAdjacentHTML("afterbegin", stepUnder("st1", 3)); atW("f0", "last", function () { hop("k3"); SFX.pop(); }); atW("f0", "even", function () { hop("k3", false); setW(3, "In", "on"); SFX.boing(); sparkle(WL[3].x, WL[3].y - 20, true); }); }),
        STEP("f1", "<b>For</b> is a little word. Now it goes last. Put it on the step!", "for 是小词。现在它排在最后。把它放上台阶！", "What Is the Box For?", "bigbox", true, "It grows! What Is the Box <b>For</b>? Big F!", "它长高了！《这个箱子是做什么用的？》F 要大写！"),
        STEP("f2", "<b>In</b> goes last. Put it on the step!", "in 排在最后。把它放上台阶！", "Let the Cat In", "catin", true, "Big I! Let the Cat <b>In</b>. Come in, cat!", "I 要大写！《让小猫进来》。小猫，快进来！"),
        STEP("f3", "<b>On</b> goes last. Put it on the step!", "on 排在最后。把它放上台阶！", "Put Your Coat On", "kimcoat", true, "Big O! Put Your Coat <b>On</b>. Kim is warm now!", "O 要大写！《穿上你的外套》。Kim 现在暖和了！"),
        FIND("fq1", "One word is wrong. Tap it!", "有一个词写错了。点出来！", "Who Is the Cake for?", "Who Is the Cake For?", "cake", [0, 1, 2, 3, 4], 4, "Yes! For is the last word, so it is big. Who Is the Cake <b>For</b>?", "对！for 是最后一个词，所以要大写。《蛋糕是给谁的？》", "Pop! That word is right. Look at the end of the title. Try again!", "啪！这个词没有错。看看标题的最后。再试一次！"),
        GAP("fq2", "Which one goes at the end?", "最后该放哪一个？", "Put Your Shoe On", 3, ["On", "on"], 0, "shoe", "Yes! The last word is always big. Put Your Shoe <b>On</b>!", "对！最后一个词总是要大写。《穿上你的鞋》！", "Pop! This on is small. But it goes last. Try again!", "啪！这个 on 是小写的，可是它排在最后。再试一次！"),
        SIGNS("fq3", "Three signs! Only one is right. Tap it!", "三块灯牌！只有一块是对的。点出来！", ["A Pool to Swim In", "a Pool to Swim In", "A Pool to Swim in"], 0, "coldpool", "Yes! The first word is big, and the last word is big. <b>A</b> Pool to Swim <b>In</b>!", "对！第一个词大写，最后一个词也大写。《可以游泳的泳池》！", "Crack! Look at the first word and the last word. One of them is small. Try again!", "咔！看看第一个词和最后一个词，有一个写成小写了。再试一次！"),
        MEM("fz", "last", "Last word? Always big!", "最后一个词？总是大写！", "Let the Cat In")
      ]
    },
    { // 6 short words that are stars
      start: function () { hallT(); },
      steps: [
        cardStep("g0", "Be careful, detective! <b>Is</b>, <b>it</b> and <b>my</b> are short, but they are stars!", "侦探，小心！is, it, my 虽然短，可它们是明星！", "trap", "is, it, my", "short, but big", "虽然短，也要大写", function () { pops("g0", ["is", "it", "my"], 232, "", 38, 26); later(function () { ["Is", "It", "My"].forEach(function (t, i) { var L = line10(["is", "it", "my"], 232, 520, 38, 26); later(function () { wset10("p" + i, t, L[i], "star"); SFX.pop(); }, i * 250); }); }, Math.max(1500, (DUR.g0 || 5000) - 900)); }, 1300),
        ALL("g1", "Two stars look like little helpers! Find <b>is</b> and <b>my</b>. Tap them!", "两个明星装成了小帮手！找出 is 和 my，点一点！", "This is my Dog", "This Is My Dog", "mydog", [1, 2], [1, 2], "Got you! This <b>Is My</b> Dog. Big I, big M!", "找到啦！《这是我的狗》。I 和 M 都要大写！", { hint: OPT }),
        ALL("g2", "One star looks like a little helper. Find <b>is</b>!", "一个明星装成了小帮手。找出 is！", "The Moon is Big", "The Moon Is Big", "moonbig", [2], [2], "Got you! The Moon <b>Is</b> Big. Is is a verb, so it is a star.", "找到啦！《月亮很大》。is 是动词，所以是明星。"),
        ALL("g3", "Now find <b>it</b>! It stands for a thing.", "现在找出 it！it 代表一样东西。", "Is it a Dog?", "Is It a Dog?", "isdog", [1], [1], "Got you! Is <b>It</b> a Dog? Look, a is still small.", "找到啦！《它是狗吗？》看，a 还是小写。"),
        FIND("gq1", "One word is wrong. Tap it, detective!", "有一个词写错了。侦探，点出来！", "Look at my Bell", "Look at My Bell", "bell", [0, 1, 2, 3], 2, "Yes! <b>My</b> is short, but it is a star. Look at My Bell!", "对！my 虽然短，却是明星。《看我的铃铛》！", "Pop! That word is right. Find a short star. Try again!", "啪！这个词没有错。找一找短短的明星词。再试一次！"),
        SIGNS("gq2", "Three signs! Only one is right. Tap it!", "三块灯牌！只有一块是对的。点出来！", ["It is Windy", "It Is Windy", "it Is Windy"], 1, "windy", "Yes! It is big, and Is is big. <b>It Is</b> Windy!", "对！It 大写，Is 也大写。《刮大风了》！", "Crack! One short word on this sign is small. Try again!", "咔！这块灯牌上有一个短词写成小写了。再试一次！"),
        MEM("gz", "trap", "Is, it, my? Short, but big!", "is, it, my？虽然短，也要大写！", "Is It a Dog?")
      ]
    },
    { // 7 opening night and the poster
      start: function () { hallT(); },
      steps: [
        ["h0", "It is opening night! Three movies need a title. Tap every word that needs a big letter!", "首映之夜到啦！三部电影都需要标题。把所有要大写的词都点一点！", function () { tclean(); scr(); act(popcorn10(150, 300, 1.4) + popcorn10(450, 300, 1.4) + clap10("cb", 300, 264, 1.1)); later(function () { cls("cb", "clp"); SFX.clap(); }, 900); hopM(true); hold9((DUR.h0 || 6000) + 300); }],
        ALL("hq1", "the mouse and the cake", "《老鼠和蛋糕》", "the mouse and the cake", "The Mouse and the Cake", "mocake", [0, 1, 2, 3, 4], [0, 1, 4], "Yes! <b>The Mouse</b> and the <b>Cake</b>! Yum!", "对！《老鼠和蛋糕》！真香！", { hint: "Tap every word that needs a big letter <small>点出所有要大写的词</small>", no: ["Pop! That is a little word in the middle. Keep it small. Try again!", "啪！这是中间的小词，要小写。再试一次！"] }),
        ALL("hq2", "a frog in the snow", "《雪地里的青蛙》", "a frog in the snow", "A Frog in the Snow", "frogsnow", [0, 1, 2, 3, 4], [0, 1, 4], "Yes! <b>A Frog</b> in the <b>Snow</b>! Brr, it is cold!", "对！《雪地里的青蛙》！哇，好冷！", { hint: "Tap every word that needs a big letter <small>点出所有要大写的词</small>", no: ["Pop! That is a little word in the middle. Keep it small. Try again!", "啪！这是中间的小词，要小写。再试一次！"] }),
        ALL("hq3", "what is the bell for?", "《铃铛是做什么用的？》", "what is the bell for?", "What Is the Bell For?", "bell", [0, 1, 2, 3, 4], [0, 1, 3, 4], "Yes! <b>What Is</b> the <b>Bell For</b>? It says: the movie starts!", "对！《铃铛是做什么用的？》它告诉大家：电影开始啦！", { hint: "Tap every word that needs a big letter <small>点出所有要大写的词</small>", no: ["Pop! That is a little word in the middle. Keep it small. Try again!", "啪！这是中间的小词，要小写。再试一次！"] }),
        ["h4", "The sign shines! Everyone claps for you, boss!", "灯牌亮了！老板，大家都在为你鼓掌！", function () { streetT(); act(marq10("mq", 90, 34, 420, 104, true)); WL = line10(["The", "Little", "Frog"], 86, 370, 40, 14); $("act").insertAdjacentHTML("beforeend", ["The", "Little", "Frog"].map(function (t, i) { return word10("w" + i, t, WL[i], "on"); }).join("")); setG("trav", '<g transform="translate(0 ' + (308 - GY) + ')"><g class="hopr">' + mia(60, null, 0.66) + '</g><g class="hopr">' + ben(530, null, 0.66) + "</g></g>" + '<g class="hopr">' + frog(286, 312, 1, true) + "</g>"); hopM(true); SFX.cheer(); SFX.clap(); confetti7(); later(function () { SFX.tune(); fireworks(); }, 1200); hold9((DUR.h4 || 3500) + 2200); }],
        ["z1", "Here is <b>Bolt's title map</b>!", "这是 Bolt 的标题地图！", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap" id="poster"></div>'); mapT(); }],
        ["z2", "First word. Always big. The Little Frog.", "第一个词：总是大写。", litT("first")],
        ["z3", "Star words. Who, what, action, how. Make them big. Ben Loves Pizza.", "明星词：谁、什么、做什么、怎么样。要大写。", litT("star")],
        ["z4", "Little words. A, an, the, and, but, or, of, in, on, at, to, for. Small in the middle. The Cat and the Fish.", "小词：a, an, the, and, but, or, of, in, on, at, to, for。在中间要小写。", litT("little")],
        ["z5", "Last word. Always big. Let the Cat In.", "最后一个词：总是大写。", litT("last")],
        ["z6", "Now you can write any title, boss! Let's go play!", "老板，现在你会写标题了！我们去玩游戏吧！", function () { SFX.chime(); saveAt(0); }]
      ]
    }
  ];
  function litT(k) { return function () { $("pr_" + k).classList.add("lit"); SFX.pop(); }; }
  function mapT() {
    function ic(t, st, u) { var p = { x: 0, y: -12, w: wid10(t, 22), fs: 22 }; return (u ? '<g transform="translate(0 8) scale(.7)">' + step10("si" + t, 0, 0, 70) + "</g>" : "") + '<g transform="translate(0 -10)">' + face10(t, p, st) + "</g>"; }
    function row(k, col, bg, name, zh, svgIn, mean, clue, ex) { return '<div class="prow" id="pr_' + k + '" style="border-color:' + col + ";background:" + bg + '"><div class="pn" style="color:' + col + '">' + name + '<small style="color:#4A5878">' + zh + '</small></div><svg class="ptr" viewBox="-52 -46 104 68">' + svgIn + '</svg><div class="pt"><span><b style="color:' + col + '">' + mean + "</b>" + (clue ? " · " + clue : "") + '</span><span class="tk">' + ex + "</span></div></div>"; }
    $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-52 -186 112 190">' + prof(0, 0, 1) + "</svg>Bolt's TITLE MAP</div>" +
      row("first", "#0E7C86", "#D6F3F5", "First word", "第一个词", ic("The", "on", 1), "always big", "", "<b>The</b> Little Frog") +
      row("star", "#C2540A", "#FFF1C7", "Star words", "重要的词", ic("Cat", "star"), "big", "who, what, action, how", "Ben <b>Loves Pizza</b>") +
      row("little", "#2F6FD6", "#DCE9FF", "Little words", "小词", ic("and", "help"), "small in the middle", "a, an, the, and, but, or, of, in, on, at, to, for", "The Cat <b>and the</b> Fish") +
      row("last", "#1F8F55", "#DFF5E7", "Last word", "最后一个词", ic("In", "on", 1), "always big", "", "Let the Cat <b>In</b>"); SFX.ding();
  }
