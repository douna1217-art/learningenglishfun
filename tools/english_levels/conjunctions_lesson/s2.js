  /* ===================== Level B: because, when, if ===================== */
  PINS = ["because", "when", "if"];
  var SPK9 = { a2: "m", k1: "m" };
  function lever9(dir) { return '<g><rect x="196" y="34" width="208" height="94" rx="16" fill="#5B6B86" stroke="#1E2A4A" stroke-width="3"/><g transform="translate(300 116)"><g style="transition:transform .3s;transform:rotate(' + (dir === "rain" ? 52 : dir ? -52 : 0) + 'deg)"><path d="M0 0 V-24" stroke="#1E2A4A" stroke-width="7" stroke-linecap="round"/><circle cy="-25" r="8" fill="#E5533D" stroke="#9A2A1A" stroke-width="2"/></g><circle r="8" fill="#FFD84D" stroke="#1E2A4A" stroke-width="2.5"/></g>' + (dir ? '<rect x="208" y="44" width="90" height="38" rx="12" fill="' + (dir === "sunny" ? "#FFD84D" : "#8FA3C0") + '"/><rect x="306" y="44" width="88" height="38" rx="12" fill="' + (dir === "rain" ? "#8FD0FF" : "#8FA3C0") + '"/>' + txt9("sunny", 253, 71, 22) + txt9("rain", 350, 71, 22) : "") + "</g>"; }
  var W1 = "", WQ1, WQ2;
  function switch9(list, dir) {
    rm("sent"); setG("ui", lever9(dir)); setChips(list.map(function (w) { return [w, w === "sunny" ? "sun9" : "rain9"]; }), 43, list.length > 1 ? 300 : list[0] === "rain" ? 350 : 253);
    $("sent").setAttribute("data-hint", "Tap the weather switch <small>点天气开关，由你来选</small>");
  }
  var OKS = { sunny: ["es1s", "<b>If</b> it is sunny, we play outside.", "如果天晴，我们就在外面玩。"], rain: ["es1r", "<b>If</b> it rains, we stay home.", "如果下雨，我们就待在家里。"] };
  function weather9(l) {
    var sunny = l === "sunny"; W1 = l; rm("sent"); setG("ui", lever9(l)); SFX.clang(); plank("", true); bds("", ""); sky9(!sunny);
    if (sunny) { act(sun9(126, 96, 1) + house9(520) + kids9(396, 448, 0.74) + ball("bl", 420, GY - 12)); later(function () { moveTo("bl", 420, GY - 118, 0, 500); SFX.boing(); later(function () { moveTo("bl", 420, GY - 12, 0, 500); }, 520); }, 1700); }
    else { act(rainCloud(150) + rain9(384, 420, 100) + rain9(568, 590, 100) + house9(490, true) + frog(160, GY, 1)); SFX.splash(); }
    bds(wd("If") + (sunny ? " it is sunny," : " it rains,"), "");
    later(function () { bd("R", sunny ? "we play outside." : "we stay home."); }, 1500);
    return 500;
  }
  /* a half sentence sinks */
  function sink9(side, pic) {
    moveTo("i" + side, 0, 46, 0, 2600); moveTo(pic, 0, 46, 0, 2600); moveTo("pl", side === "R" ? 306 : 294, GY + 46, 0, 2600); add(bubbles9(side === "R" ? RX : LX)); cls("i" + side, "tilt9"); [0, 700, 1400, 2100].forEach(function (t) { later(SFX.glug, t); });
  }
  function rise9(side, pic) { rm("bub9"); cls("i" + side, "tilt9", false); moveTo("i" + side, 0, 0, 0, 700); moveTo(pic, 0, 0, 0, 700); moveTo("pl", 300, GY, 0, 700); SFX.whoosh(); }
  SFX.glug = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(420, t + 0.16); o.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.5, 0.16); o.start(t); o.stop(t + 0.22); };
  var TI = "Tap an island <small>点一个岛</small>";
  function mixIntro(key, ws, n, f) { return function () { clean(); act(""); mo9(150); pins(n); ws.forEach(function (w, i) { atW(key, w[1], function () { demo9(ws.length === 3 ? 140 + i * 160 : 200 + i * 200, w[0]); }); }); hold9((DUR[key] || 5000) + 600); }; }

  var S = [
    { // 0 the present was left behind; do you remember so?
      start: function () { stage9("", {}); board(false); },
      steps: [
        ["a1", "The party is fun! Oh no, Mo forgot the present!", "派对真好玩！糟糕，Mo 忘了带礼物！", function () { party9(true); atW("a1", "no", function () { act($("act").innerHTML.replace(/class="hopr"/g, 'class=""')); mo9(300, GY, true); hop("mo9"); actAdd(talk9(300, 130, "The present!")); SFX.squeak(); }); }],
        ["a2", "Here it is! What is in it? Shh, it is a secret!", "在这儿呢！里面是什么？嘘，这是秘密！", function () { clean(); flags9(-1); setG("flags", ""); act(""); mo9(150); later(function () { cls("ckw", "sway7"); SFX.squeak(); }, wAt("a2", "what")); atW("a2", "secret", function () { cls("ckw", "sway7", false); hop("mo9"); SFX.chime(); }); }],
        ["a3", "Mo needs three new joining words to go back, one by one.", "Mo 要学会三个新的连接词才能走回去，一个一个来。", function () { clean(); act(""); setG("far", farParty(0.6)); mo9(150); PINS.forEach(function (w, i) { later(function () { demo9(150 + i * 150, w); }, wAt("a3", "three") + i * 330); }); hold9((DUR.a3 || 4000) + 600); }],
        ["a4", "But first, do you remember <b>so</b>? <br>It rains, <b>so</b> Kim opens her umbrella.", "先想一想，你还记得 so 吗？下雨了，所以 Kim 打开雨伞。", function () {
          clean(); sky9(1); act(rainCloud(160) + rain9(400, 580, 60) + kim(170, null, K9)); atW("a4", "rains", function () { bd("L", "It rains,"); SFX.splash(); }, 1, -200);
          atW("a4", "so", function () { plank("so"); arrow9("what happens next", C4[0]); later(function () { walk9("kim", 480, 1100); }, 350); }, 2, -250);
          atW("a4", "opens", function () { bd("R", "Kim opens her umbrella."); later(function () { actAdd(umb(480)); SFX.pop(); }, 350); }); hold9((DUR.a4 || 5000) + 1200);
        }],
        PW("aq1", "so", ["or", "so"], { n: 0, L: "The room is dark", R: "Ben turns on the light", pl: "darkroom", pr: "lighton", zh: "房间很黑，____ Ben 打开了灯。", ok: "对！房间很黑，所以 Ben 打开了灯。", no: ["The room is dark. What happens next? Which word tells what happens next?", "房间很黑，接下来呢？哪个词表示“接下来的结果”？"] })
      ]
    },
    { // 1 because
      start: function () { stage9("", { far: 0.65 }); },
      steps: [
        ["d2m", "This word is <b>because</b>. Because tells why.", "这个词是 because，意思是“因为”，告诉我们为什么。", function () { pins(0, "because"); means("because", "tells why", "因为"); act(kim(480, null, K9)); atW("d2m", "why", function () { actAdd(talk9(500, 142, "Why?")); SFX.pop(); }); hold9((DUR.d2m || 3000) + 900); }],
        ["d2", "Kim opens her umbrella. Why? Turn round, and walk back to the rain!", "Kim 打开雨伞。为什么呢？转个身，走回去看看下雨的地方！", function () {
          clean(); pins(0, "because"); sky9(1); act(rainCloud(160) + rain9(400, 580, 60) + kim(480, null, K9) + '<g id="um">' + umb(480) + "</g>"); bds("It rains.", "Kim opens her umbrella."); plank("", true); arrow9("what happens next", C4[0]);
          atW("d2", "why", function () { arrowText("Why?", C5[0]); }); atW("d2", "turn", function () { var a = $("arr"); a.style.transform = "rotate(180deg)"; a.firstChild.setAttribute("fill", C5[0]); SFX.whoosh(); });
          atW("d2", "walk", function () { rm("um"); walk9("kim", 180, 1500); });
        }],
        ["d3", "Now the bridge turns round, too! <br>Kim opens her umbrella <b>because</b> it rains.", "桥也转过来啦！Kim 打开雨伞，因为下雨了。", function () {
          clean(); pins(0, "because"); sky9(1); act(svg9("gA", 0, 0, rainCloud(160)) + svg9("gB", 0, 0, kim(480, null, K9) + umb(480))); bds("it rains.", "Kim opens her umbrella");
          later(function () { ["iL", "gA"].forEach(function (i) { moveTo(i, RX - LX, 0, 1, 1200); }); ["iR", "gB"].forEach(function (i) { moveTo(i, LX - RX, 0, 1, 1200); }); SFX.whir(); }, 350);
          atW("d3", "because", function () { plank("because"); arrow9("Why?", C5[0]); }, 1, -250); hold9((DUR.d3 || 5000) + 900);
        }],
        ["d4", "<b>So</b> goes to what happens next. <b>Because</b> goes back to the why.", "so 走向接下来发生的事，because 走回去找原因。", function () {
          clean(); pins(0, "because"); sky9(1); act(rainCloud(160) + rain9(400, 580, 100) + kim(480, null, K9) + umb(480)); bds("It rains,", "Kim opens her umbrella."); atW("d4", "so", function () { plank("so"); arrow9("what happens next", C4[0]); });
          atW("d4", "because", function () { clean(); sky9(1); act(rainCloud(480) + kim(150, null, K9) + umb(150)); bds("Kim opens her umbrella", "it rains."); plank("because", true); arrow9("Why?", C5[0]); SFX.whoosh(); }, 1, -100); hold9((DUR.d4 || 5000) + 1200);
        }],
        EX("d5", "because", { cm: false, say1: "Mia is sad. Why? Her hat is gone.", cr: 4, L: "Mia is sad", R: "her hat is gone", pl: "miasad", pr: "losthat", zh: "Mia 很难过。为什么？她的帽子不见了。Mia 很难过，因为她的帽子不见了。" }),
        EX("d6", "because", { cm: false, say1: "The cat runs. Why? The dog barks.", cr: 4, L: "The cat runs", R: "the dog barks", pl: "catrun", pr: "dogbark", zh: "小猫跑了。为什么？小狗在叫。小猫跑了，因为小狗在叫。" }),
        PE("dq1", "because", { say: "Why?", cm: false, L: "The dog is happy", pl: "dogjump", pics: 1, opts: [["the hat is blue", "bluehat"], ["it has a bone", "dogbone"]], ans: 1, zh: "为什么？小狗很开心，因为____。", ok: "对！小狗很开心，因为它有一根骨头。", no: ["A blue hat? That is not why! What do dogs love?", "蓝帽子？这可不是原因！小狗最喜欢什么？"] }),
        PE("dq2", "because", { say: "Why?", cm: false, L: "Ben is wet", pl: "benwet", opts: [["he walked in the rain", "benrain"], ["he ate an apple", "beneat"]], ans: 0, zh: "为什么？Ben 湿透了，因为____。", ok: "对！Ben 湿透了，因为他在雨里走路。", no: ["Apples do not make you wet! Why is Ben wet?", "吃苹果可不会湿透！Ben 为什么湿了？"] }),
        PW("dq3", "because", ["so", "because"], { say: "Why?", ask: "Why?", cm: false, L: "Kim wears a coat", R: "it is cold", pl: "kimcoat", pr: "snowy", zh: "为什么？Kim 穿着外套，____天很冷。", ok: "对！Kim 穿着外套，因为天很冷。", no: ["Why does Kim wear a coat? Look at the snow! Which word tells why?", "Kim 为什么穿外套？看看外面的雪！哪个词告诉我们为什么？"] }),
        MEM("dz", "because", "<b>Because</b>? It tells why!", "看到 because？它告诉你为什么！")
      ]
    },
    { // 2 when
      start: function () { stage9("", { far: 0.75 }); pins(1); },
      steps: [
        ["e1m", "This word is <b>when</b>. When tells the time.", "这个词是 when，意思是“当……的时候”，告诉我们时间。", function () { pins(1, "when"); means("when", "tells the time", "当……的时候"); act(clock9(480)); atW("e1m", "time", function () { cls("clk", "shk9"); }); hold9((DUR.e1m || 3000) + 900); }],
        ["e1", "Shh! Mo is asleep. Ring, ring! <br>Mo wakes up <b>when</b> the clock rings!", "嘘！Mo 在睡觉。叮铃铃！闹钟响的时候，Mo 就醒了！", function () {
          clean(); pins(1, "when"); act(clock9(480) + zzz(170, 170)); mo9(150, GY, true); cls("mo9", "lie9"); atW("e1", "ring", function () { rm("zz"); cls("clk", "shk9"); actAdd(ringing(480)); SFX.ding(); later(SFX.ding, 300); later(SFX.ding, 600); cls("mo9", "lie9", false); hop("mo9"); });
          atW("e1", "mo", function () { bd("L", "Mo wakes up"); }, 2); atW("e1", "when", function () { plank("when"); hop("mo9", false); }, 1, -250); atW("e1", "clock", function () { bd("R", "the clock rings."); SFX.ding(); }); hold9((DUR.e1 || 5000) + 1200);
        }],
        EX("e2", "when", { cm: false, say1: "Ben calls. At that time, the dog comes.", cr: 0, cl: 5, L: "The dog comes", R: "Ben calls", pl: "dogcomes", pr: "bencalls", zh: "Ben 在叫小狗。就在那时，小狗过来了。Ben 叫它的时候，小狗就过来。" }),
        EX("e3", "when", { cm: false, say1: "It is dark. At that time, the stars come out.", cr: 0, cl: 6, L: "The stars come out", R: "it is dark", pl: "stars", pr: "dark", zh: "天黑了。就在那时，星星出来了。天黑的时候，星星就出来了。" }),
        PE("eq1", "when", { say: "At what time?", cm: false, L: "The dog eats", pl: "dogbone", pics: 1, opts: [["it is asleep", "dogsleep"], ["it is hungry", "doghungry"]], ans: 1, zh: "什么时候？____的时候，小狗就吃东西。", ok: "对！小狗饿的时候，就吃东西。", no: ["A dog can not eat at that time! It is asleep!", "那个时候小狗可吃不了东西！它在睡觉呢！"] }),
        PE("eq2", "when", { say: "At what time?", cm: false, L: "We make a snowman", pl: "snowkids", opts: [["it snows", "snowy"], ["it is hot", "smelt"]], ans: 0, zh: "什么时候？____的时候，我们堆雪人。", ok: "对！下雪的时候，我们堆雪人。", no: ["Look! The snowman melts!", "快看！雪人化掉了！"] }),
        PW("eq3", "when", ["or", "when"], { say: "At what time?", cm: false, L: "The dog barks", R: "the bell rings", pl: "dogbark", pr: "bell", zh: "什么时候？门铃响____，小狗就叫。", ok: "对！门铃响的时候，小狗就叫。", no: ["The bell rings. At that time, the dog barks. Which word tells the time?", "门铃一响，那个时候小狗就叫。哪个词表示时间？"] }),
        MEM("ez", "when", "<b>When</b>? It tells the time!", "看到 when？它告诉你什么时候！")
      ]
    },
    { // 3 because or when? then a rest
      start: function () { stage9("", { far: 0.84 }); pins(2); },
      steps: [
        ["g0", "Why? Use <b>because</b>. When? Use <b>when</b>. Read the question first!", "问“为什么”，用 because。问“什么时候”，用 when。先读问题！", mixIntro("g0", [["because", "because"], ["when", "when"]], 2, 0.84)],
        PW("gq1", "because", ["when", "because"], { n: 2, say: "Why does Ben eat?", ask: "Why does Ben eat?", cm: false, L: "Ben eats", R: "he is hungry", pl: "beneat", pr: "benhungry", zh: "Ben 为什么吃东西？Ben 吃东西，____他饿了。", ok: "对！Ben 吃东西，因为他饿了。", no: ["The question says why. Which word tells why?", "问的是“为什么”。哪个词告诉我们为什么？"] }),
        PW("gq2", "when", ["when", "because"], { n: 2, say: "When does the bird sing?", ask: "When does the bird sing?", cm: false, L: "The bird sings", R: "the sun comes up", pl: "birdsing", pr: "sunup", zh: "小鸟什么时候唱歌？太阳升起____，小鸟唱歌。", ok: "对！太阳升起的时候，小鸟唱歌。", no: ["The question says when. Which word tells the time?", "问的是“什么时候”。哪个词表示时间？"] }),
        PW("gq3", "because", ["when", "because"], { n: 2, say: "Why is Mia happy?", ask: "Why is Mia happy?", cm: false, L: "Mia is happy", R: "she has a balloon", pl: "miahappy", pr: "miaballoon", zh: "Mia 为什么开心？Mia 很开心，____她有一个气球。", ok: "对！Mia 很开心，因为她有一个气球。", no: ["The question says why. Which word tells why?", "问的是“为什么”。哪个词告诉我们为什么？"] }),
        REST("gr", "Two words done! Take a rest. You can go on now, or come back tomorrow.", "两个词学会啦！休息一下吧。可以现在继续，也可以明天再来。")
      ]
    },
    { // 4 if
      start: function () { stage9("", { far: 0.93 }); pins(2); },
      steps: [
        ["e2m", "This word is <b>if</b>. If means maybe. Maybe yes, maybe no!", "这个词是 if，意思是“如果”。可能会，也可能不会！", function () { pins(2, "if"); means("if", "maybe yes, maybe no", "如果"); act(sun9(130, 176, 0.9)); atW("e2m", "no", function () { actAdd(cloud9(480, 170, 1.4, "#8FA3C0") + drops(470, 205) + drops(500, 205)); SFX.pop(); }); hold9((DUR.e2m || 4000) + 900); }],
        ["es1", "Sunny, or rainy? You choose! Tap the switch.", "晴天，还是下雨？你来选！点一下开关。", function () { clean(); pins(2, "if"); act(cloud9(150, 90, 1.2) + house9(520) + kids9(396, 448, 0.74)); plank("", true); bds("____", "____"); switch9(["sunny", "rain"]); },
          WQ1 = { opts: ["sunny", "rain"], free: true, ans: 0, oks: [OKS.sunny, OKS.rain], after: function (g, l) { return weather9(l); } }],
        ["es2", "Now change the weather! Tap the switch again.", "现在换个天气！再点一下开关。", function () { var o = W1 === "rain" ? "sunny" : "rain"; pins(2, "if"); WQ2.opts = [o]; WQ2.oks = [OKS[o]]; switch9([o], W1); },
          WQ2 = { opts: ["rain"], free: true, ans: 0, oks: [OKS.rain], after: function (g, l) { return weather9(l); } }],
        ["f1", "Turn it round: <br>We stay home <b>if</b> it rains. It means the same!", "也可以倒过来说。We stay home if it rains. 意思一样！", function () { clean(); pins(2, "if"); sky9(1); act(house9(150, true) + rainCloud(480)); atW("f1", "home", function () { bd("L", "We stay home"); }, 1, -300); atW("f1", "if", function () { plank("if"); }, 1, -250); atW("f1", "rains", function () { bd("R", "it rains."); SFX.splash(); }); hold9((DUR.f1 || 5000) + 900); }],
        EX("f2", "if", { cm: false, say1: "Maybe the sun comes out. Then the snowman melts!", cr: 1, cl: 6, L: "The snowman melts", R: "the sun comes out", pl: "smelt", pr: "sunny", zh: "太阳可能会出来。那样雪人就化了！如果太阳出来，雪人就会化。" }),
        EX("f3", "if", { cm: false, say1: "Maybe the umbrella breaks. Then Kim gets wet!", cr: 1, cl: 5, L: "Kim gets wet", R: "the umbrella breaks", pl: "umbwet", pr: "brokenumb", zh: "雨伞可能会坏。那样 Kim 就淋湿了！如果雨伞坏了，Kim 就会淋湿。" }),
        PE("fq1", "if", { say: "Maybe yes, maybe no!", cm: false, L: "We go to the pool", pl: "swim", pics: 1, opts: [["it snows", "snowy"], ["it is hot", "hot"]], ans: 1, zh: "可能会，也可能不会！如果____，我们就去游泳池。", ok: "对！如果天热，我们就去游泳池。", no: ["Brrr! The pool is too cold on a snowy day!", "好冷！下雪天游泳池太冰啦！"] }),
        PE("fq2", "if", { say: "Maybe yes, maybe no!", cm: false, L: "Kim takes an umbrella", pl: "umbrella", opts: [["it rains", "rain"], ["it is sunny", "sunny"]], ans: 0, zh: "可能会，也可能不会！如果____，Kim 就带雨伞。", ok: "对！如果下雨，Kim 就带雨伞。", no: ["The sun is out! Kim does not need an umbrella.", "太阳出来了！Kim 不需要雨伞。"] }),
        PW("fq3", "if", ["or", "if"], { say: "Maybe Mo sneezes!", ask: "Maybe!", cm: false, L: "The tower will fall", R: "Mo sneezes", html: tower9(186) + kim(500, null, K9) + '<g transform="translate(462 ' + (GY - 30) + ') scale(.7)">' + flowerBig(0, 0) + "</g>", yes: "Yes! * Ah, ah, achoo!", zh: "Mo 可能会打喷嚏！____ Mo 打喷嚏，积木塔就会倒。", ok: "对！如果 Mo 打喷嚏，塔就会倒。啊，啊，啊嚏！", no: ["Maybe Mo sneezes, maybe not. Which word means maybe?", "Mo 可能打喷嚏，也可能不打。哪个词表示“可能、如果”？"], doit: function () { atW("fq3ok", "achoo", function () { SFX.achoo(); cls("mo9", "trot"); later(towerFall, 200); later(function () { cls("mo9", "trot", false); }, 500); }, 1, 600); } }),
        MEM("fz", "if", "<b>If</b>? Maybe!", "看到 if？可能会，也可能不会！")
      ]
    },
    { // 5 because, when or if?
      start: function () { stage9("", { far: 1.0 }); pins(3); },
      steps: [
        ["h0", "Why? <b>Because</b>! What time? <b>When</b>! Maybe? <b>If</b>! Let's fix three bridges!", "为什么？because！什么时候？when！可能？if！我们来修三座桥！", mixIntro("h0", [["because", "because"], ["when", "when"], ["if", "if"]], 3, 1)],
        PW("hq1", "if", ["because", "if"], { n: 3, say: "Maybe it will rain.", ask: "Maybe it will rain.", cm: false, L: "We will stay home", R: "it rains", pl: "home", pr: "rain", zh: "可能会下雨。____下雨，我们就待在家里。", ok: "对！如果下雨，我们就待在家里。", no: ["Maybe it will rain, maybe not. Which word means maybe?", "可能下雨，也可能不下。哪个词表示“可能、如果”？"] }),
        PW("hq2", "because", ["if", "because"], { n: 3, say: "Why does Kim laugh?", ask: "Why does Kim laugh?", cm: false, L: "Kim laughs", R: "the dog has a crown", pl: "kimlaugh", pr: "dogking", zh: "Kim 为什么笑？Kim 在笑，____小狗戴着王冠。", ok: "对！Kim 在笑，因为小狗戴着王冠。", no: ["The question says why. Which word tells why?", "问的是“为什么”。哪个词告诉我们为什么？"] }),
        PW("hq3", "when", ["because", "when"], { n: 3, say: "When does the cat wake up?", ask: "When does the cat wake up?", cm: false, L: "The cat wakes up", R: "the dog barks", pl: "catwake", pr: "dogbark", zh: "小猫什么时候醒？小狗叫____，小猫就醒了。", ok: "对！小狗叫的时候，小猫就醒了。", no: ["The question says when. Which word tells the time?", "问的是“什么时候”。哪个词表示时间？"] })
      ]
    },
    { // 6 a half sentence sinks; their name
      start: function () { stage9("", {}); board(false); },
      steps: [
        ["j1", "When the clock rings. Then what? Help! The island is sinking!", "当闹钟响的时候……然后呢？救命，小岛沉下去了！", function () { clean(); act(svg9("gR", 0, 0, clock9(480))); $("iL").style.transform = "translate(-260px,0px)"; bd("R", "the clock rings"); plank("when", true); atW("j1", "help", function () { sink9("R", "gR"); }, 1, -300); }],
        ["j2", "Here comes the other half! <br>Mo wakes up <b>when</b> the clock rings. Now it floats!", "另一半来啦！闹钟响的时候，Mo 就醒了。现在浮起来啦！", function () {
          bd("L", "Mo wakes up"); mo9(-110, GY, true); later(function () { moveTo("iL", 0, 0, 0, 1300); moTo(150, GY, 1300); SFX.whoosh(); }, 200); later(function () { rise9("R", "gR"); bd("R", "the clock rings."); SFX.ding(); sparkle(300, GY); }, 1600);
          atW("j2", "rings", function () { cls("clk", "shk9"); actAdd(ringing(480)); SFX.ding(); later(SFX.ding, 250); }); atW("j2", "floats", function () { hop("mo9"); });
        }],
        ["jq1", "Which island will sink? Tap it!", "哪个岛会沉下去？点一下！", function () { clean(); act(svg9("gL", 0, 0, bird("bd0", 140, 180) + notes(140)) + svg9("gR", 0, 0, rainCloud(480))); tapIslands("The bird sings.", "because it rains", TI); },
          { opts: ["thebirdsings", "becauseitrains"], ans: 1, ok: ["jq1ok", "Yes! Because it rains. Then what? Glug, glug!", "对！“因为下雨”，然后呢？咕噜，咕噜！"], no: ["jq1no", "Look again! The bird sings. This is a sentence. It can stand alone. Try again!", "再看看！The bird sings. 这是一个句子，能独立。再试一次！"], after: function (g) { if (!g) { SFX.buzz(); cls("iL", "nod9", false); void $("iL").getBoundingClientRect(); cls("iL", "nod9"); return 300; } SFX.ding(); later(function () { rm("sent"); bds("The bird sings.", "because it rains"); sink9("R", "gR"); }, 500); return 600; } }],
        ["jq2", "One more! Which island will sink? Tap it!", "再来一个！哪个岛会沉下去？点一下！", function () { clean(); act(pcAt("L", "sunny").replace('id="pcL"', 'id="gL"') + pcAt("R", "dogrun").replace('id="pcR"', 'id="gR"')); tapIslands("if it is sunny", "The dog runs.", TI); },
          { opts: ["ifitissunny", "Thedogruns"], ans: 0, ok: ["jq2ok", "Yes! If it is sunny. Then what? Glug, glug!", "对！“如果天晴”，然后呢？咕噜，咕噜！"], no: ["jq2no", "Look again! The dog runs. This is a sentence. It can stand alone. Try again!", "再看看！The dog runs. 这是一个句子，能独立。再试一次！"], after: function (g) { if (!g) { SFX.buzz(); cls("iR", "nod9", false); void $("iR").getBoundingClientRect(); cls("iR", "nod9"); return 300; } SFX.ding(); later(function () { rm("sent"); bds("if it is sunny", "The dog runs."); sink9("L", "gL"); }, 500); return 600; } }],
        ["j4", "<b>Because</b>, <b>when</b>, <b>if</b>. They start a half that can not stand alone. They are called <b>subordinating conjunctions</b>.", "because, when, if 开头的那一半不能独立。它们叫“从属连词”。", function () { clean(); act(""); setG("ui", team9(300, "subordinating conjunctions", "从属连词", PINS)); PINS.forEach(function (w) { atW("j4", w, function () { cls("tm_" + w, "nod9"); SFX.pop(); }); }); hold9((DUR.j4 || 6000) + 800); }]
      ]
    },
    { // 7 five bridges with old and new words, then the present
      start: function () { stage9("", { far: 1.15 }); board(false); flags9(0); mo9(150); },
      steps: [
        ["i1", "Five broken bridges, with old words and new words! Raise five flags!", "五座断桥，有学过的词，也有新词！升起五面旗子！", function () { clean(); act(""); flags9(0); mo9(150); atW("i1", "five", function () { flags9(5); SFX.chime(); later(function () { flags9(0); }, 1100); }, 2); }],
        PW("iq1", "because", ["so", "or", "because"], { fl: 0, cm: false, L: "Kim is sad", R: "her balloon popped", yes: "Yes! * One flag!", html: kim(170, { sad: 1 }, K9) + thing("th", "balloon", 490, 170, 1.5), go: function () { later(function () { var e = $("th"); if (e) { rm("th"); puff(490, 170); SFX.pop(); actAdd('<g transform="translate(490 214)"><path d="M-18 0 L-8 -14 L-2 -3 L8 -16 L10 -2 L22 2 L6 10Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/><path d="M4 9 q-6 10 0 20" stroke="#5B6B86" stroke-width="2.5" fill="none"/></g>'); } }, wAt("iq1", "popped") + 100); }, zh: "Kim 很难过，____她的气球破了。", ok: "对！Kim 很难过，因为她的气球破了。第一面旗子！", no: ["Why is Kim sad? Look at the balloon! Which word tells why?", "Kim 为什么难过？看看气球！哪个词告诉我们为什么？"] }),
        PW("iq2", "but", ["so", "but", "because"], { fl: 1, L: "The bird can fly", R: "the dog can not fly", yes: "Yes! * Two flags!", html: '<g class="fl">' + bird("bd0", 160, 150) + "</g>" + dog("dg0", 490, GY, 0.9), zh: "小鸟会飞，____小狗不会飞。", ok: "对！小鸟会飞，但是小狗不会飞。两面旗子！", no: ["The bird can fly. The dog is different! Which word tells something different?", "小鸟会飞，小狗不一样！哪个词表示“不一样”？"] }),
        PW("iq3", "when", ["but", "or", "when"], { fl: 2, cm: false, L: "Ben sleeps", R: "it is night", yes: "Yes! * Three flags!", pl: "bensleep", pr: "dark", zh: "晚上____，Ben 就睡觉。", ok: "对！晚上的时候，Ben 就睡觉。三面旗子！", no: ["It is night. At that time, Ben sleeps. Which word tells the time?", "到了晚上，那个时候 Ben 就睡觉。哪个词表示时间？"] }),
        PW("iq4", "so", ["because", "so", "or"], { fl: 3, L: "Mia is thirsty", R: "she drinks water", yes: "Yes! * Four flags!", pl: "thirsty", pr: "drink", zh: "Mia 口渴了，____她喝水。", ok: "对！Mia 口渴了，所以她喝水。四面旗子！", no: ["Mia is thirsty. What happens next? Which word tells what happens next?", "Mia 口渴了，接下来呢？哪个词表示“接下来的结果”？"] }),
        PW("iq5", "if", ["or", "if", "but"], { fl: 4, cm: false, L: "The ice cream will melt", R: "the sun comes out", yes: "Yes! * Five flags!", pl: "icemelt", pr: "sunny", zh: "____太阳出来，冰淇淋就会化。", ok: "对！如果太阳出来，冰淇淋就会化。五面旗子！", no: ["Maybe the sun comes out, maybe not. Which word means maybe?", "太阳可能出来，也可能不出来。哪个词表示“可能、如果”？"] }),
        ["k1", "I am back! Here is the present! Open it!", "我回来啦！礼物在这儿！快打开吧！", function () { party9(); mo9(150); later(function () { carry(290, 1300); }, 300); atW("k1", "open", function () { cls("ckw", "sway7"); SFX.squeak(); }); }],
        ["k2", "Everyone laughs <b>because</b> a frog jumps out! Hooray for Mo, and hooray for you!", "大家都笑了，因为一只青蛙跳了出来！Mo 真棒，你也真棒！", function () {
          clean(); party9(true); mo9(270); ckTo(330, GY, 1); bd("L", "Everyone laughs"); atW("k2", "because", function () { plank("because"); }, 1, -250);
          atW("k2", "frog", function () { bd("R", "a frog jumps out!"); setG("dip", svg9("fg", 330, GY - 40, moving("hopr", frog(0, 0, 1.15, true)))); moveTo("fg", 330, 150, 1, 420); puff(330, 190); SFX.boing(); later(function () { rm("ck"); moveTo("fg", 340, GY, 1, 420); }, 700); });
          atW("k2", "hooray", function () { SFX.cheer(); confetti7(); hop("mo9"); later(function () { SFX.tune(); fireworks(); }, 500); }); hold9((DUR.k2 || 6000) + 1500);
        }]
      ]
    },
    { // 8 the bridge map
      start: function () { document.body.classList.add("posterMode"); show('<div class="poster map9" id="poster"></div>'); },
      steps: [
        ["z1", "Here is <b>Bolt's bridge map</b>!", "这是 Bolt 的单词桥地图！", function () { map9("subordinating conjunctions · this half can not stand alone", "从属连词", [["because", "因为", "tells why", "The cat runs <b>because</b> the dog barks."], ["when", "当……的时候", "tells the time", "Mo wakes up <b>when</b> the clock rings."], ["if", "如果", "maybe yes, maybe no", "We stay home <b>if</b> it rains."]]); }],
        ["z6", "Because tells why. The cat runs because the dog barks.", "because：为什么。小猫跑了，因为小狗在叫。", lit9("because")],
        ["z7", "When tells the time. Mo wakes up when the clock rings.", "when：什么时候。闹钟响的时候，Mo 就醒了。", lit9("when")],
        ["z8", "If means maybe. We stay home if it rains.", "if：如果、可能。如果下雨，我们就待在家里。", lit9("if")],
        ["z9", "Now you know seven joining words! Let's go play!", "现在你会用七个连接词了！我们去玩游戏吧！", function () { SFX.whoosh(); saveAt(0); later(SFX.ding, 400); }]
      ]
    }
  ];
