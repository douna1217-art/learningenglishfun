  /* ===================== Level 7 lesson: pronoun agreement ===================== */
  function board(on) { var b = $("board"); if (b) b.innerHTML = ""; document.body.classList.toggle("withBoard", !!on); }
  function qz(opts, ans, ok, no, after, bad) { return { opts: opts, ans: ans, ok: ok, no: no, after: function (good, lab) { if (good) { SFX.ding(); return (after && after(lab)) || 0; } SFX.buzz(); return (bad && bad(lab)) || 0; } }; }
  function pins(list, n, anim) {
    var b = $("board"); board(n > 0); if (!b) return;
    for (var i = 0; i < n; i++) { var r = list[i], e = document.createElement("div"); e.className = "pin" + (anim && i === n - 1 ? " new" : ""); e.style.borderColor = r[2]; e.style.background = r[3]; e.innerHTML = '<div class="pw">' + r[0] + '</div><div class="pr" style="color:' + r[2] + '">' + r[1] + "</div>"; b.appendChild(e); }
    if (anim) SFX.ding();
  }
  var C1 = ["#1F9E5A", "#DDF7E8"], C2 = ["#2F6FD6", "#DCE9FF"], C3 = ["#C23A6B", "#FFE0EA"], C4 = ["#B07A00", "#FFF1C7"], C5 = ["#7A4FD8", "#ECE3FF"];
  function pr(a, b, c) { return [a, b, c[0], c[1]]; }
  var P5 = [pr("<b>she</b>", "one girl", C3), pr("<b>he</b>", "one boy", C2), pr("<b>it</b>", "one thing or animal", C4), pr("<b>they</b>", "more than one", C1), pr("<b>we</b>", "me and others", C5)];
  var H4 = [pr("<b>her</b>", "belongs to one girl", C3), pr("<b>his</b>", "belongs to one boy", C2), pr("<b>its</b>", "belongs to one thing or animal", C4), pr("<b>their</b>", "belongs to more than one", C1)];
  POS.plug = { c: "#7A4FD8", l: "#fff", d: "#5A35A8" };

  /* ---------- the sentence banner across the stage ---------- */
  var BX7 = 326, BL = '<tspan id="gap" fill="#7A4FD8">____</tspan>';
  var NM = function (t, id) { return '<tspan id="' + (id || "nm") + '" fill="#C23A6B">' + t + "</tspan>"; };
  var MG = function (t) { return '<tspan id="mgw" fill="#5A35A8" font-weight="800">' + t + "</tspan>"; };
  function banner(html) {
    rm("ban"); rm("mean"); if (!html) return;
    var n = html.replace(/<[^>]+>/g, "").length, fs = n > 34 ? 20 : 23, w = Math.min(500, Math.max(220, n * fs * 0.56 + 44));
    add('<g id="ban"><g class="pop"><rect id="banr" x="' + (BX7 - w / 2) + '" y="42" width="' + w + '" height="42" rx="16" fill="#fff" stroke="#7A4FD8" stroke-width="3.5"/><text id="bant" x="' + BX7 + '" y="71" text-anchor="middle" font-size="' + fs + '" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + html + "</text></g></g>");
    var f = $("fx"); if (f) f.parentNode.appendChild(f);
  }
  // where a piece of the sentence is on the stage
  function at(id) { var e = $(id), v = $("sv"); if (!e || !v) return [BX7, 62]; var a = e.getBoundingClientRect(), b = v.getBoundingClientRect(), k = 600 / b.width; return [(a.left + a.width / 2 - b.left) * k, (a.top + a.height / 2 - b.top) * k]; }
  // the wand changes a name in the sentence into a pronoun
  function change(id, word) { var p = at(id); zap(p[0], p[1], function () { var e = $(id); if (e) { e.textContent = word; e.setAttribute("fill", "#5A35A8"); e.setAttribute("font-weight", "800"); } }); }
  // who (html) is on, the sentence with a name; on the nth `word` of the line the name turns into the pronoun
  function magic(key, sen, word, to, n) { banner(sen); atW(key, word, function () { change("nm", to); }, n || 1, -300); }

  // a big card that says what a word means: the word, the meaning, the Chinese
  function means(word, en, zh, c) {
    rm("ban"); rm("mean"); var w = Math.max(250, en.length * 11.5 + 40);
    add('<g id="mean"><g class="pop"><rect x="' + (BX7 - w / 2) + '" y="42" width="' + w + '" height="104" rx="18" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="4"/><text text-anchor="middle" x="' + BX7 + '" y="80" font-size="34" font-weight="800" fill="' + c[0] + '" style="font-family:Fredoka,sans-serif">' + word + '</text><text text-anchor="middle" x="' + BX7 + '" y="108" font-size="20" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + en + '</text><text text-anchor="middle" x="' + BX7 + '" y="134" font-size="18" font-weight="700" fill="#4A5878">' + zh + "</text></g></g>");
    SFX.chime();
  }

  /* ---------- a question: the child points the wand at a word ---------- */
  var Q7 = null;
  function ask7(pre, post, opts) {
    Q7 = { pre: pre, post: post }; banner(pre + BL + post);
    setChips(opts.map(function (o) { return [o, "plug"]; }), 96, BX7);
    var s = $("sent"); if (s) s.setAttribute("data-hint", "Point the wand: tap a word <small>用魔术棒点一个词</small>");
  }
  function chipOf(lab) { var s = $("sent"), c = null; if (s) Array.prototype.forEach.call(s.children, function (x) { if (x.textContent.replace(/[^A-Za-z']/g, "").toLowerCase() === lab.toLowerCase()) c = x; }); return c; }
  function q7(opts, ans, ok, no, doit, bad) {
    return qz(opts, ans, ok, no, function (l) {
      var c = chipOf(l), b = c && c.getBBox(), g = at("gap");
      if (b) zap(b.x + b.width / 2, b.y + b.height / 2, function () {
        c.style.transition = "transform .4s ease-in"; c.style.transform = "translate(" + (g[0] - b.x - b.width / 2) + "px," + (g[1] - b.y - b.height / 2) + "px)";
        later(function () { c.style.visibility = "hidden"; banner(Q7.pre + MG(opts[ans]) + Q7.post); sparkle(g[0], g[1]); if (doit) doit(); }, 420);
      });
      return 1500;
    }, function (l) { var c = chipOf(l), b = c && c.getBBox(); if (b) zap(b.x + b.width / 2, b.y + b.height / 2, function () { frogGag(); if (bad) bad(); }); return 1700; });
  }
  function bub(t, x, y) { var w = t.length * 13 + 26; return '<g transform="translate(' + x + " " + y + ')"><g class="pop"><path d="M-6 14 l-8 18 l20 -16Z" fill="#fff" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/><rect x="' + (-w / 2) + '" y="-20" width="' + w + '" height="37" rx="14" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><path d="M-5 14.5 h10" stroke="#fff" stroke-width="4"/><text y="7" text-anchor="middle" font-size="24" font-weight="700" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + t + "</text></g></g>"; }
  function dogs7(n, x0, dx) { var h = ""; for (var i = 0; i < n; i++) h += dog("dg" + i, x0 + i * dx, GY - (i % 2) * 5, 0.85); return h; }
  function birds7(hopp) { return [360, 440, 520].map(function (x, i) { return bird("bd" + i, x, 200 + (i % 2) * 26); }).join(""); }
  function kidJ(html, on, d) { return on ? moving("jump", html, d) : html; }

  /* ---------- the catch game: a thing pops out of the hat; the right word sends it to its owner ---------- */
  var CG = 0;
  function pop7(k, owner) {
    act(owner + thing("th", k, HATX, GY - 40, 0.3)); var m = $("th"); SFX.pop(); puff(HATX, GY - 50);
    later(function () { moveTo("th", HATX + 62, 196, 1.15, 600); }, 60);
  }
  function caught(x, y, s) { return function () { home("th", x, y, s || 1, 600); later(function () { CG++; lampsOn(CG); SFX.ding(); }, 700); }; }
  function duckBack() { moveTo("th", HATX, GY - 40, 0.3, 350); later(function () { var e = $("th"); if (e) e.style.visibility = "hidden"; }, 340); later(function () { var e = $("th"); if (e) e.style.visibility = ""; moveTo("th", HATX + 62, 196, 1.15, 500); }, 3100); }

  var S = [
    { // 0 the show opens: too many names
      start: function () { stage7(kim(400, null, KS) + kitten("kt1", 490, GY, 0.95), { closed: true, nowand: true }); board(false); },
      steps: [
        ["a1", "Welcome to <b>Mo's Magic Show</b>!", "欢迎来到 Mo 的魔术秀！", function () { SFX.drum(); atW("a1", "magic", function () { moveTo("cl", -300, 0, 0, 1300); moveTo("cr", 300, 0, 0, 1300); SFX.whoosh(); SFX.cheer(); }); }],
        ["a2", "This is <b>Kim</b>. <b>Kim</b> has a cat. <b>Kim</b> feeds <b>Kim's</b> cat. <b>Kim</b> loves <b>Kim's</b> cat!", "这是 Kim。Kim 有一只猫。Kim 喂 Kim 的猫。Kim 爱 Kim 的猫！", function () {
          rm("cl"); rm("cr"); var X = [[280, 100], [372, 84], [474, 88], [320, 146], [512, 138], [418, 132]];
          var n = 0; (WB.a2 || []).forEach(function (w) { if (/^kim/i.test(w[0]) && n < 6) { var k = n++; later(function () { var t = /s$/i.test(w[0]) ? "Kim's" : "Kim"; add('<g id="nk' + k + '" transform="translate(' + X[k][0] + " " + X[k][1] + ')"><g class="pop">' + wtag(t, "#C23A6B") + "</g></g>"); SFX.pop(); }, w[1]); } });
        }],
        ["a3", "Oh, Mo! Too many Kims! I'm dizzy!", "哦，Mo！太多个 Kim 啦！我头都晕了！", function () { cls("act", "dizzy7"); SFX.boing(); }],
        ["a4", "We need a magic word. A <b>pronoun</b> takes the place of a name!", "我们需要一个魔法词。代词可以代替名字！", function () {
          cls("act", "dizzy7", false); for (var i = 0; i < 6; i++) rm("nk" + i);
          atW("a4", "pronoun", function () { stage7(kim(400, null, KS) + kitten("kt1", 490, GY, 0.95)); puff(MOX7 + 44, 256); SFX.chime(); });
        }],
        ["a5", "Kim has a cat. <b>She</b> feeds the cat. She! Much better!", "Kim 有一只猫。She feeds the cat。用 She，好多了！", function () { magic("a5", "Kim has a cat. " + NM("Kim") + " feeds the cat.", "she", "She"); atW("a5", "better", function () { hop("kim"); SFX.meow(); }); }],
        ["a6", "But the magic word must <b>match</b> the name. Let's learn the magic words!", "不过，魔法词必须和名字相配。我们来学魔法词吧！", function () { hop("kim", false); atW("a6", "magic", function () { wave7(); SFX.chime(); }, 2); }]
      ]
    },
    { // 1 one: she, he, it
      start: function () { stage7(kim(420, null, KS)); board(false); },
      steps: [
        ["b1m", "This word is <b>she</b>. She means one girl.", "这个词是 she，意思是“她”，指一个女孩。", function () { board(false); act(kim(420, null, KS)); means("she", "one girl", "她", C3); atW("b1m", "girl", function () { hop("kim"); }); }],
        ["b1", "Kim jumps. Kim is one girl. <b>She</b> jumps!", "Kim 跳。Kim 是一个女孩。She jumps！", function () { board(false); act(moving("jump", kim(420, null, KS))); magic("b1", NM("Kim") + " jumps.", "she", "She"); later(function () { pins(P5, 1, true); }, wAt("b1", "she") + 700); }],
        ["b2m", "This word is <b>he</b>. He means one boy.", "这个词是 he，意思是“他”，指一个男孩。", function () { pins(P5, 1); act(ben(420, null, KS)); means("he", "one boy", "他", C2); atW("b2m", "boy", function () { hop("ben"); }); }],
        ["b2", "Ben kicks the ball. Ben is one boy. <b>He</b> kicks the ball!", "Ben 踢球。Ben 是一个男孩。He kicks the ball！", function () { pins(P5, 1); act(ben(400, null, KS) + ball("bl", 442, GY - 12)); magic("b2", NM("Ben") + " kicks the ball.", "he", "He"); atW("b2", "kicks", function () { cls("ben", "kicking"); SFX.boing(); moveTo("bl", 548, GY - 100, 0, 700); pins(P5, 2, true); }, 2); }],
        ["b3m", "This word is <b>it</b>. It means one thing or one animal.", "这个词是 it，意思是“它”，指一样东西或一只动物。", function () { pins(P5, 2); act(""); means("it", "one thing or one animal", "它", C4); atW("b3m", "thing", function () { actAdd(thing("t1", "ball", 380, 230, 1.6)); SFX.pop(); }); atW("b3m", "animal", function () { actAdd(dog("dg0", 490, GY, 0.95)); SFX.bark(); }); }],
        ["b3", "The kite flies. The kite is one thing. <b>It</b> flies!", "风筝在飞。风筝是一样东西。It flies！", function () { pins(P5, 2); act(kite(430, 170, 430, GY)); magic("b3", NM("The kite") + " flies.", "it", "It"); }],
        ["b4", "The dog runs. The dog is one animal. <b>It</b> runs!", "小狗在跑。小狗是一只动物。It runs！", function () { act(dog("dg0", 330, GY, 0.95)); magic("b4", NM("The dog") + " runs.", "it", "It"); atW("b4", "runs", function () { cls("dg0", "wag7"); moveTo("dg0", 500, GY, 0.95, 1200); pins(P5, 3, true); }, 2); }],
        ["bq1", "<b>Now you hold the wand!</b> Mia has a cat. ____ feeds the cat.", "现在你来拿魔术棒！Mia 有一只猫。____喂猫。", function () { pins(P5, 3); act(mia(400, null, KS) + kitten("kt1", 490, GY, 0.95)); ask7("Mia has a cat. ", " feeds the cat.", ["He", "She", "They"]); },
          q7(["He", "She", "They"], 1, ["bq1ok", "Yes! Mia is one girl. <b>She</b> feeds the cat.", "对！Mia 是一个女孩。She feeds the cat。"], ["bq1no", "Oops, a frog! Mia is one girl. Which word is for one girl? Try again!", "哎呀，变出了青蛙！Mia 是一个女孩。哪个词表示一个女孩？再试一次！"], function () { hop("mia"); SFX.meow(); })],
        ["bq2", "The ball is red. ____ is round.", "球是红色的。____是圆的。", function () { rm("sent"); act(thing("th", "ball", 420, 230, 2.2)); ask7("The ball is red. ", " is round.", ["It", "She", "They"]); },
          q7(["It", "She", "They"], 0, ["bq2ok", "Yes! The ball is one thing. <b>It</b> is round.", "对！球是一样东西。It is round。"], ["bq2no", "Oops, a frog! The ball is one thing. Try again!", "哎呀，变出了青蛙！球是一样东西。再试一次！"], function () { SFX.boing(); cls("th", "roll7"); })]
      ]
    },
    { // 2 more than one: they, we
      start: function () { stage7(dogs7(3, 340, 85)); pins(P5, 3); },
      steps: [
        ["c1m", "This word is <b>they</b>. They means more than one.", "这个词是 they，意思是“他们、她们、它们”，指不止一个。", function () { rm("sent"); pins(P5, 3); act(dogs7(3, 340, 85)); means("they", "more than one", "他们 · 她们 · 它们", C1); }],
        ["c1", "The dogs run. Count them: one, two, three! More than one. <b>They</b> run!", "小狗们在跑。数一数：一、二、三！不止一只。They run！", function () {
          rm("sent"); pins(P5, 3); act(dogs7(3, 340, 85)); magic("c1", NM("The dogs") + " run.", "they", "They");
          ["one", "two", "three"].forEach(function (w, i) { atW("c1", w, function () { actAdd('<g id="ct' + i + '" transform="translate(' + (340 + i * 85) + " " + (GY - 78) + ')"><g class="pop">' + wtag(String(i + 1), "#1F9E5A") + "</g></g>"); SFX.pop(); }); });
          atW("c1", "they", function () { [0, 1, 2].forEach(function (i) { rm("ct" + i); moveTo("dg" + i, 370 + i * 80, GY, 0.85, 900); }); SFX.bark(); later(function () { pins(P5, 4, true); }, 700); });
        }],
        ["c2", "Kim and Mia dance. Two girls: more than one. <b>They</b> dance!", "Kim 和 Mia 跳舞。两个女孩：不止一个。They dance！", function () { pins(P5, 4); act(moving("sway7", kim(370, null, KS)) + moving("sway7", mia(470, null, KS), 0.2)); magic("c2", NM("Kim and Mia") + " dance.", "they", "They"); }],
        ["c3m", "This word is <b>we</b>. We means me and others.", "这个词是 we，意思是“我们”，指我和别人。", function () { pins(P5, 4); act(kim(370, null, KS) + ben(490, null, KS)); means("we", "me and others", "我们", C5); atW("c3m", "me", function () { hop("kim"); }); atW("c3m", "others", function () { hop("ben"); }); }],
        ["c3a", "Ben and I play. <b>We</b> play!", "Ben 和我一起玩。We play！（我们玩！）", function () { rm("mean"); act(kim(370, null, KS) + ben(490, null, KS) + ball("bl", 430, GY - 12)); magic("c3a", NM("Ben and I") + " play.", "we", "We"); actAdd('<g id="bb"></g>'); atW("c3a", "we", function () { $("bb").innerHTML = bub("We", 396, 170); moveTo("bl", 430, GY - 80, 0, 400); later(function () { moveTo("bl", 430, GY - 12, 0, 400); }, 420); }); }],
        ["c4", "Kim talks about Ben, and about Kim, too. So Kim says <b>we</b>!", "Kim 说的是 Ben，也包括自己。所以 Kim 说 we（我们）！", function () { atW("c4", "ben", function () { hop("ben"); }); atW("c4", "kim", function () { hop("kim"); }, 2); atW("c4", "we", function () { pins(P5, 5, true); }); }],
        ["cq1", "The birds sing. ____ are happy.", "小鸟们在唱歌。____很开心。", function () { pins(P5, 5); act(birds7()); ask7("The birds sing. ", " are happy.", ["It", "They", "He"]); },
          q7(["It", "They", "He"], 1, ["cq1ok", "Yes! There are three birds. <b>They</b> are happy.", "对！有三只鸟。They are happy。"], ["cq1no", "Oops, a frog! Count the birds: one, two, three. More than one! Try again!", "哎呀，变出了青蛙！数一数鸟：一、二、三。不止一只！再试一次！"], function () { SFX.tweet(); [0, 1, 2].forEach(function (i) { moveTo("bd" + i, 350 + i * 80, 170 + (i % 2) * 24, 0, 600); }); })],
        ["cq2a", "Ben and I jump. ____ jump high.", "Ben 和我在跳。____跳得很高。", function () { rm("sent"); act(kim(390, null, KS) + ben(490, null, KS)); ask7("Ben and I jump. ", " jump high.", ["We", "They", "He"]); },
          q7(["We", "They", "He"], 0, ["cq2ok", "Yes! Kim jumps, and Ben jumps, too. Kim says: <b>We</b> jump high!", "对！Kim 跳，Ben 也跳。Kim 说：We jump high！"], ["cq2no", "Oops, a frog! Look: Ben and I. Kim is in the group, too! Try again!", "哎呀，变出了青蛙！看：Ben and I。Kim 自己也在里面！再试一次！"], function () { act(moving("jump", kim(390, null, KS)) + moving("jump", ben(490, null, KS), 0.15)); })]
      ]
    },
    { // 3 the big sneeze: her, his
      start: function () { stage7(kim(320, null, KS) + ben(410, null, KS) + dog("dg0", 510, GY, 0.85) + thing("t1", "kite", 350, 225, 0.9, true) + thing("t2", "ball", 440, GY - 14, 0.9, true) + thing("t3", "bone", 545, GY - 10, 0.8, true)); board(false); },
      steps: [
        ["d1", "My nose! Ah, ah, achoo!", "我的鼻子！啊，啊，啊嚏！", function () { rm("sent"); board(false); atW("d1", "achoo", function () {
          SFX.achoo(); cls("act", "blow7"); puff(MOX7 + 30, 262); [["t1", 300, 120], ["t2", 420, 140], ["t3", 520, 120]].forEach(function (p) { var e = $(p[0]); if (e && e.firstChild) e.firstChild.classList.add("fl"); moveTo(p[0], p[1], p[2], 1, 700); });
          later(function () { cls("act", "blow7", false); }, 900); }); }],
        ["d2", "Oh no! The sneeze blew everything away! Let's give the things back.", "糟糕！一个喷嚏把东西都吹跑了！我们把东西还给主人吧。", function () { ["t1", "t2", "t3"].forEach(function (id, i) { later(function () { moveTo(id, [360, 480, 420][i], [150, 120, 100][i], 1, 1200); }, 400); }); }],
        ["d2m", "Whose is it? Four words tell us who the owner is: <b>her</b>, <b>his</b>, <b>its</b>, and <b>their</b>!", "这是谁的？有四个词告诉我们主人是谁：her、his、its 和 their！", function () { act(""); [["her", C3], ["his", C2], ["its", C4], ["their", C1]].forEach(function (x, i) { atW("d2m", x[0], function () { actAdd('<g transform="translate(' + (322 + (i % 2) * 150) + " " + (120 + (i >> 1) * 70) + ') scale(1.6)"><g class="pop">' + wtag(x[0], x[1][0]) + "</g></g>"); SFX.pop(); }); }); }],
        ["d3m", "<b>Her</b> means: something belongs to one girl.", "her 的意思是“她的”，东西属于一个女孩。", function () { act(kim(410, null, KS) + thing("th", "kite", 455, 205, 1, true)); means("her", "belongs to one girl", "她的", C3); atW("d3m", "girl", function () { hop("kim"); }); }],
        ["d3", "This kite is Kim's kite. Kim is a girl. It is <b>her</b> kite!", "这只风筝是 Kim 的。Kim 是女孩。It is her kite！（她的风筝）", function () { act(kim(440, null, KS) + thing("th", "kite", 320, 170, 1)); magic("d3", "It is " + NM("Kim's") + " kite.", "her", "her"); atW("d3", "her", function () { home("th", 484, 200, 1); hop("kim"); later(function () { pins(H4, 1, true); }, 700); }); }],
        ["d4m", "<b>His</b> means: something belongs to one boy.", "his 的意思是“他的”，东西属于一个男孩。", function () { pins(H4, 1); act(ben(410, null, KS) + thing("th", "ball", 456, GY - 15, 1, true)); means("his", "belongs to one boy", "他的", C2); atW("d4m", "boy", function () { hop("ben"); }); }],
        ["d4", "This ball is Ben's ball. Ben is a boy. It is <b>his</b> ball!", "这个球是 Ben 的。Ben 是男孩。It is his ball！（他的球）", function () { pins(H4, 1); act(ben(440, null, KS) + thing("th", "ball", 320, 180, 1)); magic("d4", "It is " + NM("Ben's") + " ball.", "his", "his"); atW("d4", "his", function () { home("th", 484, GY - 15, 1); hop("ben"); later(function () { pins(H4, 2, true); }, 700); }); }],
        ["d5", "Don't look at the thing. Look at the <b>owner</b>! A girl? <b>Her</b>. A boy? <b>His</b>.", "别看东西，要看主人是谁！是女孩？用 her。是男孩？用 his。", function () {
          pins(H4, 2); banner(""); act(kim(360, null, KS) + thing("t1", "kite", 408, 205, 0.9, true) + ben(490, null, KS) + thing("t2", "ball", 532, GY - 14, 0.9, true) + '<g id="sg"></g>');
          atW("d5", "her", function () { $("sg").innerHTML += '<g transform="translate(360 168)"><g class="pop">' + wtag("her", "#C23A6B") + "</g></g>"; hop("kim"); SFX.pop(); });
          atW("d5", "his", function () { hop("kim", false); $("sg").innerHTML = '<g transform="translate(360 168)">' + wtag("her", "#C23A6B") + '</g><g transform="translate(490 168)"><g class="pop">' + wtag("his", "#2F6FD6") + "</g></g>"; hop("ben"); SFX.pop(); });
        }],
        ["dq1", "Mia holds ____ balloon.", "Mia 拿着____气球。", function () { pins(H4, 2); act(mia(460, null, KS) + thing("th", "balloon", 330, 180, 1.1)); ask7("Mia holds ", " balloon.", ["his", "her", "its"]); },
          q7(["his", "her", "its"], 1, ["dq1ok", "Yes! Mia is a girl. Mia holds <b>her</b> balloon.", "对！Mia 是女孩。Mia holds her balloon。"], ["dq1no", "Oops, a frog! Who is the owner? Mia is a girl. It is Mia's balloon. Try again!", "哎呀，变出了青蛙！主人是谁？Mia 是女孩，这是 Mia 的气球。再试一次！"], function () { home("th", 488, 206, 1); hop("mia"); })],
        ["dq2", "Ben eats ____ apple.", "Ben 吃____苹果。", function () { rm("sent"); act(ben(460, null, KS) + thing("th", "apple", 330, 190, 1.2)); ask7("Ben eats ", " apple.", ["her", "its", "his"]); },
          q7(["her", "its", "his"], 2, ["dq2ok", "Yes! Ben is a boy. Ben eats <b>his</b> apple.", "对！Ben 是男孩。Ben eats his apple。"], ["dq2no", "Oops, a frog! Who is the owner? Ben is a boy. It is Ben's apple. Try again!", "哎呀，变出了青蛙！主人是谁？Ben 是男孩，这是 Ben 的苹果。再试一次！"], function () { home("th", 480, 228, 0.9); later(SFX.chomp, 800); })]
      ]
    },
    { // 4 its, their
      start: function () { stage7(dog("dg0", 450, GY, 1)); pins(H4, 2); },
      steps: [
        ["e1m", "<b>Its</b> means: something belongs to one thing or one animal.", "its 的意思是“它的”，东西属于一样东西或一只动物。", function () { rm("sent"); pins(H4, 2); act(dog("dg0", 420, GY, 1.1) + thing("th", "bone", 487, GY - 12, 0.9, true)); means("its", "belongs to one thing or one animal", "它的", C4); }],
        ["e1", "This is the dog's bone. The dog is one animal. The dog eats <b>its</b> bone!", "这是小狗的骨头。小狗是一只动物。The dog eats its bone！（它的骨头）", function () { rm("sent"); pins(H4, 2); act(dog("dg0", 440, GY, 1.1) + thing("th", "bone", 330, 180, 1.1)); magic("e1", "The dog eats " + NM("the dog's") + " bone.", "its", "its"); atW("e1", "its", function () { home("th", 505, GY - 12, 0.9); SFX.bark(); later(function () { pins(H4, 3, true); }, 700); }); }],
        ["e1n", "Be careful! <b>It's</b>, with this little mark, means it is. It's a dog!", "小心！it's 带一个小撇号，意思是 it is（它是）。It's a dog！（它是一只狗！）", function () { act(dog("dg0", 440, GY, 1.1)); means("it<tspan fill=\"#E5533D\">'</tspan>s = it is", "It's a dog!", "它是", C5); atW("e1n", "dog", function () { hop("dg0"); SFX.bark(); }); }],
        ["e1o", "<b>Its</b>, with no little mark, tells who the owner is. The dog eats its bone!", "its 没有小撇号，告诉我们主人是谁。The dog eats its bone！（它的骨头）", function () { act(dog("dg0", 420, GY, 1.1) + thing("th", "bone", 487, GY - 12, 0.9, true)); means("its", "The dog eats its bone!", "它的", C4); atW("e1o", "eats", SFX.chomp); }],
        ["e2m", "<b>Their</b> means: something belongs to more than one.", "their 的意思是“他们的、她们的、它们的”，东西属于不止一个。", function () { pins(H4, 3); act(kim(380, null, KS) + mia(520, null, KS) + thing("th", "drum", 450, GY - 18, 1.2, true)); means("their", "belongs to more than one", "他们的 · 她们的 · 它们的", C1); atW("e2m", "more", function () { hop("kim"); hop("mia"); }); }],
        ["e2", "Kim and Mia have a drum. Two girls: more than one. It is <b>their</b> drum!", "Kim 和 Mia 有一个鼓。两个女孩：不止一个。It is their drum！（她们的鼓）", function () { pins(H4, 3); act(kim(380, null, KS) + mia(520, null, KS) + thing("th", "drum", 320, 170, 1.1)); magic("e2", "It is " + NM("Kim and Mia's") + " drum.", "their", "their"); atW("e2", "their", function () { home("th", 450, GY - 18, 1.2); later(function () { SFX.drum(); hop("kim"); hop("mia"); pins(H4, 4, true); }, 750); }); }],
        ["eq1", "The cat wears ____ hat.", "这只猫戴着____帽子。", function () { pins(H4, 4); act(kitten("kt1", 450, GY, 1.3) + thing("th", "hat", 330, 185, 1)); ask7("The cat wears ", " hat.", ["their", "its", "her"]); },
          q7(["their", "its", "her"], 1, ["eq1ok", "Yes! There is one cat. The cat wears <b>its</b> hat.", "对！只有一只猫。The cat wears its hat。"], ["eq1no", "Oops, a frog! Count the cats: only one. It is the cat's hat. Try again!", "哎呀，变出了青蛙！数一数猫：只有一只。这是猫的帽子。再试一次！"], function () { home("th", 440, GY - 82, 1); later(SFX.meow, 800); })],
        ["eq2", "The dogs eat ____ food.", "小狗们吃____食物。", function () { rm("sent"); act(dogs7(2, 390, 140) + thing("th", "bowl", 330, 185, 1.1)); ask7("The dogs eat ", " food.", ["its", "his", "their"]); },
          q7(["its", "his", "their"], 2, ["eq2ok", "Yes! There are two dogs. The dogs eat <b>their</b> food.", "对！有两只狗。The dogs eat their food。"], ["eq2no", "Oops, a frog! Count the dogs: one, two. More than one! Try again!", "哎呀，变出了青蛙！数一数狗：一、二。不止一只！再试一次！"], function () { home("th", 462, GY - 10, 1.1); SFX.bark(); later(SFX.chomp, 800); })]
      ]
    },
    { // 5 the hat goes wild: catch five things
      start: function () { stage7(""); pins(H4, 4); CG = 0; lampsOn(0); },
      steps: [
        ["f1", "Catch time! Things jump out of the hat. Pick the right word to catch them. Light up five stars!", "接东西时间！东西会从帽子里跳出来。选对词就能接住它。点亮五颗星星！", function () { rm("sent"); pins(H4, 4); act(""); CG = 0; lampsOn(0); ["ball", "crown", "bow"].forEach(function (k, i) { later(function () { act(thing("th", k, HATX, GY - 40, 0.3)); SFX.pop(); puff(HATX, GY - 50); later(function () { moveTo("th", HATX + 40 + i * 70, 150, 1, 500); later(function () { moveTo("th", HATX, GY - 40, 0.3, 500); }, 700); }, 50); }, i * 1600 + 600); }); atW("f1", "stars", function () { lampsOn(5); SFX.chime(); later(function () { lampsOn(0); }, 900); }); }],
        ["fq1", "Kim wants ____ crown!", "Kim 想要____皇冠！", function () { CG = 0; lampsOn(0); pop7("crown", kim(470, null, KS)); ask7("Kim wants ", " crown!", ["his", "her", "their"]); },
          q7(["his", "her", "their"], 1, ["fq1ok", "Caught it! One girl: <b>her</b> crown!", "接住了！一个女孩：her crown！"], ["fq1no", "Oops, a frog! The owner is Kim, one girl. Try again!", "哎呀，变出了青蛙！主人是 Kim，一个女孩。再试一次！"], caught(470, 194, 1), duckBack)],
        ["fq2", "Ben wants ____ hat!", "Ben 想要____帽子！", function () { rm("sent"); pop7("hat", ben(470, null, KS)); ask7("Ben wants ", " hat!", ["his", "her", "its"]); },
          q7(["his", "her", "its"], 0, ["fq2ok", "Caught it! One boy: <b>his</b> hat!", "接住了！一个男孩：his hat！"], ["fq2no", "Oops, a frog! The owner is Ben, one boy. Try again!", "哎呀，变出了青蛙！主人是 Ben，一个男孩。再试一次！"], caught(470, 194, 1.05), duckBack)],
        ["fq3", "The girls want ____ kite!", "女孩们想要____风筝！", function () { rm("sent"); pop7("kite", kim(430, null, KS) + mia(520, null, KS)); ask7("The girls want ", " kite!", ["her", "its", "their"]); },
          q7(["her", "its", "their"], 2, ["fq3ok", "Caught it! Two girls: <b>their</b> kite!", "接住了！两个女孩：their kite！"], ["fq3no", "Oops, a frog! Count the girls: one, two. More than one! Try again!", "哎呀，变出了青蛙！数一数女孩：一、二。不止一个！再试一次！"], caught(476, 208, 1), duckBack)],
        ["fq4", "The cat wants ____ bow!", "小猫想要____蝴蝶结！", function () { rm("sent"); pop7("bow", kitten("kt1", 480, GY, 1.3)); ask7("The cat wants ", " bow!", ["its", "their"]); },
          q7(["its", "their"], 0, ["fq4ok", "Caught it! One cat: <b>its</b> bow!", "接住了！一只猫：its bow！"], ["fq4no", "Oops, a frog! Count the cats. Only one! Try again!", "哎呀，变出了青蛙！数一数猫。只有一只！再试一次！"], caught(474, GY - 34, 0.75), duckBack)],
        ["fq5", "The boys want their ball. ____ are ready!", "男孩们想要他们的球。____准备好了！", function () { rm("sent"); pop7("ball", ben(430, null, KS) + kid("sam", 520, GY, KS, { shirt: "#2FB36B", hair: "#5A3A1E" })); ask7("The boys want their ball. ", " are ready!", ["He", "They", "It"]); },
          q7(["He", "They", "It"], 1, ["fq5ok", "Caught it! Two boys: <b>they</b> are ready! Five stars!", "接住了！两个男孩：they are ready！五颗星星全亮了！"], ["fq5no", "Oops, a frog! Count the boys: one, two. Try again!", "哎呀，变出了青蛙！数一数男孩：一、二。再试一次！"], function () { caught(476, GY - 16, 1)(); later(fireworks, 1000); }, duckBack)],
        ["k1", "Now I can do it! This is Kim. She has a cat. She loves her cat!", "现在我会了！This is Kim. She has a cat. She loves her cat!", function () { rm("sent"); banner(""); act(kim(400, null, KS) + kitten("kt1", 490, GY, 0.95)); atW("k1", "she", function () { banner(MG("She") + " has a cat."); var p = at("mgw"); sparkle(p[0], p[1]); }); atW("k1", "she", function () { banner(MG("She") + " loves " + MG("her") + " cat!"); var p = at("mgw"); sparkle(p[0], p[1]); hop("kim"); SFX.meow(); }, 2); }],
        ["k2", "Bravo, Mo! And bravo, you! Take a bow!", "太棒了，Mo！你也太棒了！鞠个躬吧！", function () { banner(""); act(moving("bow7", kim(310, null, KS)) + moving("bow7", ben(380, null, KS), 0.15) + moving("bow7", mia(450, null, KS), 0.3) + dog("dg0", 522, GY, 0.7)); SFX.cheer(); confetti7(); atW("k2", "bow", function () { SFX.tune && SFX.tune(); fireworks(); }); }]
      ]
    },
    { // 6 the magic word map
      start: function () { document.body.classList.add("posterMode"); show('<div class="poster" id="poster"></div>'); },
      steps: [
        ["z1", "Here is <b>Mo's magic word map</b>!", "这是 Mo 的魔法词地图！", function () {
          var Z = [
            ["a", "she · her", C3, "she = one girl<br>her = belongs to one girl", "Kim · Mia · the girl", "<b>She</b> flies <b>her</b> kite."],
            ["b", "he · his", C2, "he = one boy<br>his = belongs to one boy", "Ben · the boy", "<b>He</b> kicks <b>his</b> ball."],
            ["c", "it · its", C4, "it = one thing or animal<br>its = belongs to it", "the kite · the dog", "<b>It</b> eats <b>its</b> bone."],
            ["d", "they · their", C1, "they = more than one<br>their = belongs to them", "the dogs · Kim and Mia", "<b>They</b> play <b>their</b> drum."],
            ["e", "we", C5, "we = me and others", "Ben and I", "<b>We</b> play."]
          ];
          $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-52 -124 112 128">' + moM(0, 0, 1) + "</svg>Mo's MAGIC WORD MAP</div>" + Z.map(function (z) {
            return '<div class="prow" id="pr_' + z[0] + '" style="border-color:' + z[2][0] + ";background:" + z[2][1] + '"><div class="pn" style="color:' + z[2][0] + '">' + z[1] + '<small style="color:#4A5878;font-weight:700">' + z[3] + '</small></div><div class="pt"><span><b style="color:' + z[2][0] + '">' + z[4] + '</b></span><span class="tk">' + z[5] + "</span></div></div>";
          }).join(""); SFX.ding();
        }],
        ["z2", "She means one girl. Her means it belongs to that girl. She flies her kite.", "she 指一个女孩，her 是“她的”。She flies her kite。", function () { $("pr_a").classList.add("lit"); SFX.pop(); }],
        ["z3", "He means one boy. His means it belongs to that boy. He kicks his ball.", "he 指一个男孩，his 是“他的”。He kicks his ball。", function () { $("pr_b").classList.add("lit"); SFX.pop(); }],
        ["z4", "It means one thing or one animal. Its means something belongs to it. It eats its bone.", "it 指一样东西或一只动物，its 是“它的”。It eats its bone。", function () { $("pr_c").classList.add("lit"); SFX.pop(); }],
        ["z5", "They means more than one. Their means it belongs to all of them. They play their drum.", "they 指不止一个，their 是“他们的”。They play their drum。", function () { $("pr_d").classList.add("lit"); SFX.pop(); }],
        ["z6", "We means me and others. We play.", "we 指我和别人，就是“我们”。We play。", function () { $("pr_e").classList.add("lit"); SFX.pop(); }],
        ["z7", "Now you know the magic words! Let's go play!", "现在你会用魔法词了！我们去玩游戏吧！", function () { SFX.whoosh(); later(SFX.ding, 400); }]
      ]
    }
  ];
