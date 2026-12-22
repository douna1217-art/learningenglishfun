  /* ===================== Joining words lesson ===================== */
  function board(on) { var b = $("board"); if (b) b.innerHTML = ""; document.body.classList.toggle("withBoard", !!on); }
  var C1 = ["#1F9E5A", "#DDF7E8"], C2 = ["#C23A6B", "#FFE0EA"], C3 = ["#B07A00", "#FFF1C7"], C4 = ["#2F6FD6", "#DCE9FF"], C5 = ["#7A4FD8", "#ECE3FF"], C6 = ["#0E7C86", "#D6F3F5"], C7 = ["#C2540A", "#FFE6D1"];
  var WC9 = { and: C1, but: C2, or: C3, so: C4, because: C5, when: C6, "if": C7, If: C7 };
  var P7 = [["and", "one more"], ["but", "a surprise"], ["or", "a choice"], ["so", "what happens next"], ["because", "why"], ["when", "the time"], ["if", "maybe"]];
  function pins(n, anim) {
    var b = $("board"); board(n > 0); if (!b) return;
    for (var i = 0; i < n; i++) { var c = WC9[P7[i][0]], e = document.createElement("div"); e.className = "pin" + (anim && i === n - 1 ? " new" : ""); e.style.borderColor = c[0]; e.style.background = c[1]; e.innerHTML = '<div class="pw"><b style="color:' + c[0] + '">' + P7[i][0] + '</b></div><div class="pr" style="color:' + c[0] + '">' + P7[i][1] + "</div>"; b.appendChild(e); }
    if (anim) SFX.ding();
  }
  POS.wood = { c: "#A86F36", l: "#FFE3B8", d: "#1E2A4A" }; POS.sun9 = { c: "#F0A000", l: "#FFF1B8", d: "#1E2A4A" }; POS.rain9 = { c: "#2F86D6", l: "#DCE9FF", d: "#1E2A4A" };
  function clean() { ["iL", "iR"].forEach(function (i) { var e = $(i); if (e) { e.style.transition = "none"; e.style.transform = "translate(0px,0px)"; e.classList.remove("nod9", "tilt9"); } }); rm("bub9"); rm("sent"); rm("mean"); setG("ui", ""); setG("trav", ""); setG("dip", ""); noPlank(); bds("", ""); }
  // a big card that says what a word means: the word, the meaning, the Chinese
  function means(word, en, zh) {
    clean(); act(""); var c = WC9[word], w = Math.max(250, en.length * 11.5 + 40);
    add('<g id="mean"><g class="pop"><rect x="' + (300 - w / 2) + '" y="10" width="' + w + '" height="104" rx="18" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="4"/>' + txt9(word, 300, 47, 34, c[0], 800) + txt9(en, 300, 76, 20, 0, 600) + txt9(zh, 300, 102, 18, "#4A5878") + "</g></g>");
    plank(word); SFX.chime();
  }
  function wd(w) { return '<tspan fill="' + WC9[w][0] + '" font-weight="800">' + w + "</tspan>"; }
  // a full sentence card at the top
  function line9(html, y, c, id) { var n = plain(html).length, fs = Math.min(22, 480 / (n * 0.54)), w = n * fs * 0.54 + 40; add('<g id="' + id + '"><g class="pop"><rect x="' + (300 - w / 2) + '" y="' + y + '" width="' + w + '" height="38" rx="14" fill="#fff" stroke="' + c + '" stroke-width="3.5"/>' + txt9(html, 300, y + 26.5, fs.toFixed(1), 0, 600) + "</g></g>"); }

  /* ---------- a question: which plank fits the gap? ---------- */
  function chipOf(l) { var s = $("sent"), c = null; if (s) Array.prototype.forEach.call(s.children, function (x) { if (x.textContent.toLowerCase() === l.toLowerCase()) c = x; }); return c; }
  function flyPlank(l) { var c = chipOf(l), b = c && c.getBBox(); PLW = l; setG("pk", '<g id="pl" class="mv" style="transform:translate(' + (b ? b.x + b.width / 2 : 300) + 'px,60px)"><g id="plr">' + plankIn(l) + "</g></g>"); SFX.whoosh(); later(function () { moveTo("pl", 300, GY, 0, 380); }, 20); later(function () { SFX.tap(); }, 400); return c; }
  function ask9(l, r, opts, html) {
    clean(); bds(l, r); act(html); mo9(HOMEX); buoy();
    setChips(opts.map(function (o) { return [o, "wood"]; }), 46, 300);
    var s = $("sent"); if (s) s.setAttribute("data-hint", "Pick a plank for the bridge <small>选一块木板，把桥搭好</small>");
  }
  function q9(opts, ans, ok, no, doit, stay) {
    return { opts: opts, ans: ans, ok: ok, no: no, after: function (good, l) {
      if (!good) { flyPlank(l); SFX.buzz(); seesaw(450); return 1900; }
      var c = flyPlank(l); if (c) c.style.visibility = "hidden";
      later(function () { SFX.ding(); sparkle(300, GY); if (!stay) carry(378, 1300); if (doit) doit(); }, 430); return 1000;
    } };
  }
  /* two islands the child can tap */
  function tapIslands(l, r, hint) {
    bds("", ""); add('<g id="sent"><g>' + boardIn(LX, l) + "</g><g>" + boardIn(RX, r) + "</g></g>"); $("sent").setAttribute("data-hint", hint);
  }
  function key9(t) { return t.replace(/[^A-Za-z']/g, "").toLowerCase(); }
  function talk9(x, y, t) { var w = t.length * 11 + 24; return '<g transform="translate(' + x + " " + y + ')"><g class="pop"><path d="M-6 12 l-6 18 l18 -16Z" fill="#fff" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/><rect x="' + (-w / 2) + '" y="-18" width="' + w + '" height="33" rx="13" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + txt9(t, 0, 7, 19) + "</g></g>"; }

  /* ---------- the weather switch ---------- */
  function lever9(dir) { return '<g><rect x="196" y="34" width="208" height="94" rx="16" fill="#5B6B86" stroke="#1E2A4A" stroke-width="3"/><g transform="translate(300 116)"><g style="transition:transform .3s;transform:rotate(' + (dir === "rain" ? 52 : dir ? -52 : 0) + 'deg)"><path d="M0 0 V-24" stroke="#1E2A4A" stroke-width="7" stroke-linecap="round"/><circle cy="-25" r="8" fill="#E5533D" stroke="#9A2A1A" stroke-width="2"/></g><circle r="8" fill="#FFD84D" stroke="#1E2A4A" stroke-width="2.5"/></g>' + (dir ? '<rect x="208" y="44" width="90" height="38" rx="12" fill="' + (dir === "sunny" ? "#FFD84D" : "#8FA3C0") + '"/><rect x="306" y="44" width="88" height="38" rx="12" fill="' + (dir === "rain" ? "#8FD0FF" : "#8FA3C0") + '"/>' + txt9("sunny", 253, 71, 22) + txt9("rain", 350, 71, 22) : "") + "</g>"; }
  var W1 = "", WQ1, WQ2;
  function switch9(list, dir) {
    rm("sent"); setG("ui", lever9(dir)); setChips(list.map(function (w) { return [w, w === "sunny" ? "sun9" : "rain9"]; }), 43, list.length > 1 ? 300 : list[0] === "rain" ? 350 : 253);
    $("sent").setAttribute("data-hint", "Tap the weather switch <small>点天气开关，由你来选</small>");
  }
  var OKS = { sunny: ["es1s", "<b>If</b> it is sunny, we play outside.", "如果天晴，我们就在外面玩。"], rain: ["es1r", "<b>If</b> it rains, we stay home.", "如果下雨，我们就待在家里。"] };
  var OKL = [["es1s", "<b>If</b> it is sunny, we play outside."], ["es1r", "<b>If</b> it rains, we stay home."]];
  function weather9(l) {
    var sunny = l === "sunny"; W1 = l; rm("sent"); setG("ui", lever9(l)); SFX.clang(); plank("", true); bds("", "");
    $("sky").setAttribute("fill", sunny ? "#CDEBFF" : "#B8C9DC");
    if (sunny) { act(sun9(126, 96, 1) + house9(520) + kids9(396, 448, 0.74) + ball("bl", 420, GY - 12)); later(function () { moveTo("bl", 420, GY - 118, 0, 500); SFX.boing(); later(function () { moveTo("bl", 420, GY - 12, 0, 500); }, 520); }, 1700); }
    else { act(rainCloud(150) + rain9(384, 420, 100) + rain9(568, 590, 100) + house9(490, true) + frog(160, GY, 1)); SFX.splash(); }
    bds(wd("If") + (sunny ? " it is sunny," : " it rains,"), "");
    later(function () { bd("R", sunny ? "we play outside." : "we stay home."); }, 1500);
    return 500;
  }

  /* ---------- a half sentence sinks ---------- */
  function sink9(side, pic) {
    moveTo("i" + side, 0, 46, 0, 2600); moveTo(pic, 0, 46, 0, 2600); moveTo("pl", side === "R" ? 306 : 294, GY + 46, 0, 2600); add(bubbles9(side === "R" ? RX : LX)); cls("i" + side, "tilt9"); [0, 700, 1400, 2100].forEach(function (t) { later(SFX.glug, t); });
  }
  function rise9(side, pic) { rm("bub9"); cls("i" + side, "tilt9", false); moveTo("i" + side, 0, 0, 0, 700); moveTo(pic, 0, 0, 0, 700); moveTo("pl", 300, GY, 0, 700); SFX.whoosh(); }
  SFX.glug = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(420, t + 0.16); o.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.5, 0.16); o.start(t); o.stop(t + 0.22); };
  function team9(x, title, zh, ws, on) {
    var c = on ? "#1E2A4A" : "#8FA3C0", h = '<g transform="translate(' + x + ' 8)"><rect x="-136" y="0" width="272" height="150" rx="18" fill="#fff" stroke="' + c + '" stroke-width="4"/>' + txt9(title, 0, 27, 22, c) + txt9(zh, 0, 50, 17, "#4A5878");
    ws.forEach(function (w, i) { var four = ws.length === 4; h += '<g transform="translate(' + (four ? (i % 2 ? 65 : -65) : [-65, 65, 0][i]) + " " + (60 + (i >> 1) * 44) + ')"><g id="tm_' + w + '"><g>' + plankIn(w) + "</g></g></g>"; }); return h + "</g>";
  }
  function teams9(on) { clean(); act(""); setG("ui", team9(155, "can stand alone", "并列连词", ["and", "but", "or", "so"], on !== 2) + team9(445, "cannot stand alone", "从属连词", ["because", "when", "if"], on !== 1)); }

  var TI = "Tap an island <small>点一个岛</small>";
  function THINGAT(k, x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + THING[k] + "</g>"; }
  function kidIcon(o, d) { var k = {}, p; for (p in BEN) k[p] = BEN[p]; for (p in o) k[p] = o[p]; return kid("ic" + (d || 0), 0, 4, 0.52, k) + (o.sleep ? txt9("Z", 24, -34, 20, "#5A35A8", 800) + txt9("Z", 37, -46, 14, "#5A35A8", 800) : note(26, -20, 0, "#7A4FD8") + note(-34, -26, 1, "#C23A6B")); }
  function sky9(d) { var s = $("sky"); if (s) s.setAttribute("fill", d ? "#B8C9DC" : "#CDEBFF"); }
  function arrowOnly(c) { arrow9("", c); setG("arrt", ""); }
  function melt9() { later(function () { var t = $("icet"); if (!t) return; t.style.transition = "transform 1.6s ease-in"; t.style.transform = "translateY(10px) scale(1.15,.25)"; actAdd('<g class="mlt9">' + [[508, 196], [520, 206], [530, 194]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + ' q-6 12 0 16 q6 -4 0 -16Z" fill="#FF9EC0" stroke="#C23A6B" stroke-width="1.5"/>'; }).join("") + '</g><ellipse class="pop" cx="520" cy="246" rx="22" ry="5" fill="#FF9EC0" stroke="#C23A6B" stroke-width="2"/>'); SFX.splat(); }, 700); }
  function up9(n) { later(function () { flags9(n); SFX.chime(); }, 1300); }
  function flyFrog() { return '<path d="M0 -26 V-10" stroke="#5B6B86" stroke-width="2"/><ellipse cy="-38" rx="13" ry="15" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2.5"/>' + frog(0, 36, 0.95); }
  function party9(happy) {
    clean(); setG("far", ""); flags9(5); var W = function (h, d) { return happy ? moving("hopr", h, d) : h; };
    act(balloons9([70, 108, 214, 372, 430, 580], 82) + W(mia(92, null, 0.78)) + W(ben(212, null, 0.78), 0.2) + W(kim(456, null, 0.78), 0.1) + '<path d="M486 212 H548 V218 H486Z M494 218 V246 M540 218 V246" fill="#B5763A" stroke="#8A5A20" stroke-width="4"/>' + W(dog("dg0", 576, GY, 0.55), 0.3));
  }

  var S = [
    { // 0 the cake, the gap, the splash
      start: function () { stage9("", { far: 0.55 }); mo9(-40); board(false); },
      steps: [
        ["a1", "It is party time! Mo has a big cake for the party.", "派对时间到啦！Mo 有一个大蛋糕要送去派对。", function () { later(function () { carry(150, 1900); }, 500); }],
        ["a2", "Party Island is over there! I can jump! One, two, three!", "派对岛就在那边！我能跳过去！一、二、三！", function () {
          atW("a2", "island", function () { cls("far", "nod9"); }); ["one", "two"].forEach(function (w) { atW("a2", w, function () { cls("mo9", "trot"); cls("ckw", "sway7"); SFX.boing(); later(function () { cls("mo9", "trot", false); }, 380); }); });
          atW("a2", "three", function () { SFX.whoosh(); moTo(262, 150, 380); ckTo(320, 52, 420); later(function () { frogUp(346); moTo(292, 328, 420); ckTo(346, 264, 520); }, 420); later(function () { splash9(292, true); sparkle(346, 240); }, 860); });
        }],
        ["a3", "Splash! Phew! The frog saves the cake!", "扑通！呼！青蛙接住了蛋糕！", function () { mo9(292, 328); $("ck").style.transform = "translate(346px,264px)"; setG("dip", svg9("fg", 346, 304, frog(0, 0, 1.05))); atW("a3", "frog", function () { cls("fg", "nod9"); SFX.pop(); }); }],
        ["a4", "The bridges have lost their words. A <b>joining word</b> is a bridge between two sentences.", "桥上的词不见了。连接词就是两个句子之间的桥。", function () {
          clean(); act(kim(490, null, K9) + THINGAT("hat", 490, 143, 1.1)); mo9(150); atW("a4", "bridge", function () { plank(""); });
          atW("a4", "two", function () { bd("L", "Mo has a cake."); }); atW("a4", "sentences", function () { bd("R", "Kim has a hat."); });
        }],
        ["a5", "Mo has a cake, <b>and</b> Kim has a hat. The bridge is fixed!", "Mo 有一个蛋糕，Kim 有一顶帽子。桥修好啦！", function () { clean(); act(kim(490, null, K9) + THINGAT("hat", 490, 143, 1.1)); mo9(150); bd("L", "Mo has a cake,"); atW("a5", "and", function () { plank("and"); }, 1, -250); atW("a5", "kim", function () { bd("R", "Kim has a hat."); hop("kim"); }); atW("a5", "bridge", function () { hop("kim", false); carry(410, 1600); }); }],
        ["a6", "Seven joining words! Let's take the cake to the party!", "有七个连接词！我们一起把蛋糕送去派对吧！", function () { clean(); act(""); mo9(150); [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { later(function () { add('<g transform="translate(' + (i < 4 ? 105 + i * 130 : 170 + (i - 4) * 130) + " " + (i < 4 ? 40 : 92) + ')"><g class="pop">' + plankIn(P7[i][0]) + "</g></g>"); SFX.pop(); }, wAt("a6", "seven") + i * 230); }); atW("a6", "party", function () { carry(200, 900); }); }]
      ]
    },
    { // 1 and, but
      start: function () { stage9("", { far: 0.65 }); board(false); },
      steps: [
        ["b1m", "This word is <b>and</b>. And adds one more thing.", "这个词是 and，意思是“和、并且”，再加上一样东西。", function () { board(false); means("and", "one more thing", "和 · 并且"); act(thing("t1", "balloon", 130, 180, 1.4)); atW("b1m", "one", function () { actAdd('<g class="pop">' + thing("t2", "balloon", 470, 180, 1.4) + "</g>"); SFX.pop(); }); }],
        ["b1", "Kim sings. Mia dances. Kim sings, <b>and</b> Mia dances!", "Kim 唱歌。Mia 跳舞。Kim 唱歌，Mia 跳舞！", function () {
          clean(); act(""); atW("b1", "kim", function () { act(kim(150, null, K9) + notes(150)); bd("L", "Kim sings."); SFX.tune(); });
          atW("b1", "mia", function () { actAdd(moving("sway7", mia(480, null, K9))); bd("R", "Mia dances."); });
          atW("b1", "and", function () { bd("L", "Kim sings,"); plank("and"); later(function () { pins(1, true); walk9("kim", 390, 1700); }, 700); }, 1, -250);
        }],
        ["b2m", "This word is <b>but</b>. But tells something different: a surprise!", "这个词是 but，意思是“但是”，后面说的和你想的不一样！", function () { pins(1); means("but", "something different, a surprise!", "但是"); act(gift("gf", 470)); atW("b2m", "surprise", function () { cls("gf", "shk9"); SFX.boing(); }); }],
        ["b2", "The dog is small. What is in the box? The dog is small, <b>but</b> it is strong!", "这只狗很小。盒子里是什么？这只狗很小，但是它很强壮！", function () {
          clean(); pins(1); act(dog("dg0", 150, GY, 0.6) + gift("gf", 480)); bd("L", "The dog is small."); atW("b2", "box", function () { cls("gf", "shk9"); SFX.squeak(); });
          atW("b2", "but", function () { bd("L", "The dog is small,"); plank("but"); later(function () { moveTo("dg0", 480, GY, 0.6, 900); }, 380); }, 1, -250);
          atW("b2", "strong", function () { rm("gf"); puff(480, 210); moveTo("dg0", 480, GY, 0.6, 1); actAdd(svg9("bb9", 480, 158, '<circle r="50" fill="#E5533D" stroke="#9A2A1A" stroke-width="3"/><path d="M-49 -6 Q0 10 49 -6 L49 8 Q0 24 -49 8Z" fill="#fff"/>')); cls("bb9", "trot"); bd("R", "it is strong!"); SFX.cheer(); pins(2, true); }, 1, 150);
        }],
        ["bq1", "<b>Fix the bridge for Mo!</b> Kim has a kite, ____ Mia has a kite, too.", "帮 Mo 把桥修好！Kim 有一个风筝，____ Mia 也有一个风筝。", function () { cls("act", "shiver", false); pins(2); ask9("Kim has a kite,", "Mia has a kite, too.", ["but", "and"], kim(150, null, K9) + kite(190, 130, 170, 190) + mia(480, null, K9) + kite(530, 124, 500, 190)); },
          q9(["but", "and"], 1, ["bq1ok", "Yes! Kim has a kite, <b>and</b> Mia has a kite, too.", "对！Kim 有一个风筝，Mia 也有一个风筝。"], ["bq1no", "Whoops! The bridge throws Mo up! Both girls have a kite. Which word adds one more? Try again!", "哎呀！桥把 Mo 弹飞了！两个女孩都有风筝。哪个词表示“再加一个”？再试一次！"], function () { hop("kim"); hop("mia"); })],
        ["bq2", "Find the surprise! Ben is tired, <b>but</b> ____.", "找出意想不到的那一个！Ben 很累，但是____。", function () { clean(); act(ben(160, { sad: 1 }, K9)); mo9(HOMEX); bds("Ben is tired,", "____"); plank("but", true); },
          { opts: [["he sleeps", kidIcon({ sleep: 1 })], ["he dances", kidIcon({}, 1)]], ans: 1, ok: ["bq2ok", "What a surprise! Ben is tired, <b>but</b> he dances!", "真没想到！Ben 很累，但是他在跳舞！"], no: ["bq2no", "Whoops! Tired boys sleep. That is no surprise! Try again!", "哎呀！累了当然会睡觉，这不奇怪呀！再试一次！"], after: function (good) {
            if (!good) { SFX.buzz(); bd("R", "he sleeps."); seesaw(200); later(function () { bd("R", "____"); plank("but"); }, 3600); return 1700; }
            SFX.ding(); bd("R", "he dances!"); act(ben(160, null, K9)); walk9("ben", 490, 1100); carry(390, 1300); later(function () { act(moving("sway7", ben(490, null, K9)) + notes(490)); SFX.tune(); }, 1150); return 900; } }]
      ]
    },
    { // 2 or, so
      start: function () { stage9("", { far: 0.75 }); pins(2); },
      steps: [
        ["c1m", "This word is <b>or</b>. Or gives a choice. Pick one!", "这个词是 or，意思是“或者”，让你选一个！", function () { pins(2); means("or", "a choice: pick one!", "或者 · 还是"); act(thing("t1", "apple", 130, 190, 1.8) + svg9("t2", 470, 214, cakeIn(), 1.4)); atW("c1m", "pick", function () { cls("t1", "nod9"); later(function () { cls("t2", "nod9"); }, 350); }); }],
        ["c1", "We can swim, <b>or</b> we can play ball. You choose! Tap one island.", "我们可以游泳，或者可以玩球。你来选！点一个岛。", function () {
          clean(); pins(2); act(pool9(170) + ball("bl", 520, GY - 12) + kids9(276, 324, 0.78)); plank("or", true); bds("", ""); tapIslands("We can swim,", "we can play ball.", "You choose! Tap an island <small>你来选！点一个岛</small>");
        }, { opts: ["wecanswim", "wecanplayball"], free: true, ans: 0, oks: [["c1s", "You pick swimming. Splash, splash!", "你选了游泳。扑通，扑通！"], ["c1p", "You pick the ball. Kick, kick!", "你选了玩球。踢呀，踢呀！"]], after: function (g, l) {
          SFX.ding(); pins(3, true); var a = l === "wecanswim", X = a ? [150, 196] : [420, 466]; ["kim", "ben"].forEach(function (id, i) { cls(id, "walking"); moveTo(id, X[i], GY, 0.78, 800); });
          later(function () {
            if (a) { act(moving("hopr", kim(150, null, 0.7)) + moving("hopr", ben(192, null, 0.7), 0.25) + '<g transform="translate(0 0)">' + poolFront(170) + "</g>" + ball("bl", 520, GY - 12)); [0, 700, 1400].forEach(function (t) { later(function () { SFX.splash(); fx('<g transform="translate(170 226)">' + [-40, -15, 15, 40].map(function (r) { return '<g transform="rotate(' + r + ')"><path class="spl9" d="M0 -12 q-7 11 0 16 q7 -5 0 -16Z" fill="#8FD0FF" stroke="#2F86D6" stroke-width="2"/></g>'; }).join("") + "</g>"); }, t); }); }
            else { act(pool9(170) + kids9(410, 560, 0.86) + ball("bl", 440, GY - 12)); [0, 1, 2].forEach(function (i) { later(function () { cls(i % 2 ? "ben" : "kim", "kicking"); SFX.boing(); moveTo("bl", i % 2 ? 440 : 530, GY - 12, 0, 500); later(function () { cls(i % 2 ? "ben" : "kim", "kicking", false); }, 600); }, i * 750); }); }
          }, 850); return 700;
        } }],
        ["d1m", "This word is <b>so</b>. So tells what happens next.", "这个词是 so，意思是“所以”，告诉我们接下来发生什么。", function () { pins(3); means("so", "what happens next", "所以"); atW("d1m", "next", function () { setG("ui", ""); rm("mean"); means("so", "what happens next", "所以"); arrowOnly(C4[0]); }); }],
        ["d1", "It rains. What happens next? It rains, <b>so</b> Kim opens her umbrella.", "下雨了。接下来呢？下雨了，所以 Kim 打开雨伞。", function () {
          clean(); pins(3); sky9(1); act(rainCloud(160) + rain9(400, 580, 60) + kim(170, null, K9)); bd("L", "It rains."); SFX.splash();
          atW("d1", "so", function () { bd("L", "It rains,"); plank("so"); arrow9("what happens next", C4[0]); later(function () { walk9("kim", 480, 1100); }, 350); }, 1, -250);
          atW("d1", "opens", function () { bd("R", "Kim opens her umbrella."); later(function () { actAdd(umb(480)); SFX.pop(); pins(4, true); }, 350); });
        }],
        ["dq1", "The sun is hot, ____ the ice cream melts.", "太阳很热，____冰淇淋化了。", function () { sky9(0); pins(4); ask9("The sun is hot,", "the ice cream melts.", ["or", "so"], sun9(150, 100, 0.95) + ben(490, null, K9) + ice(518, 176)); },
          q9(["or", "so"], 1, ["dq1ok", "Yes! The sun is hot, <b>so</b> the ice cream melts. Poor Ben!", "对！太阳很热，所以冰淇淋化了。可怜的 Ben！"], ["dq1no", "Whoops! The sun is hot. What happens next? The ice cream melts! Which word tells what happens next? Try again!", "哎呀！太阳很热，接下来呢？冰淇淋化了！哪个词表示“接下来的结果”？再试一次！"], function () { melt9(); })]
      ]
    },
    { // 3 because: the same bridge, the other way
      start: function () { stage9("", { far: 0.85 }); pins(4); },
      steps: [
        ["d2m", "This word is <b>because</b>. Because tells why.", "这个词是 because，意思是“因为”，告诉我们为什么。", function () { pins(4); means("because", "tells why", "因为"); act(kim(480, null, K9)); atW("d2m", "why", function () { actAdd(talk9(500, 142, "Why?")); SFX.pop(); }); }],
        ["d2", "Kim opens her umbrella. Why? Turn round, and walk back to the rain!", "Kim 打开雨伞。为什么呢？转个身，走回去看看下雨的地方！", function () {
          clean(); pins(4); sky9(1); act(rainCloud(160) + rain9(400, 580, 60) + kim(480, null, K9) + '<g id="um">' + umb(480) + "</g>"); bds("It rains.", "Kim opens her umbrella."); plank("", true); arrow9("what happens next", C4[0]);
          atW("d2", "why", function () { arrowText("Why?", C5[0]); }); atW("d2", "turn", function () { var a = $("arr"); a.style.transform = "rotate(180deg)"; a.firstChild.setAttribute("fill", C5[0]); SFX.whoosh(); });
          atW("d2", "walk", function () { rm("um"); walk9("kim", 180, 1500); });
        }],
        ["d3", "Now the bridge turns round, too! Kim opens her umbrella <b>because</b> it rains.", "桥也转过来啦！Kim 打开雨伞，因为下雨了。", function () {
          clean(); sky9(1); act(svg9("gA", 0, 0, rainCloud(160)) + svg9("gB", 0, 0, kim(480, null, K9) + umb(480))); bds("it rains.", "Kim opens her umbrella");
          later(function () { ["iL", "gA"].forEach(function (i) { moveTo(i, RX - LX, 0, 1, 1200); }); ["iR", "gB"].forEach(function (i) { moveTo(i, LX - RX, 0, 1, 1200); }); SFX.whir(); }, 350);
          atW("d3", "because", function () { plank("because"); arrow9("Why?", C5[0]); later(function () { pins(5, true); }, 800); }, 1, -250);
        }],
        ["d4", "<b>So</b> goes to what happens next. <b>Because</b> goes back to the why.", "so 走向接下来发生的事，because 走回去找原因。", function () {
          clean(); pins(5); sky9(1); act(rainCloud(160) + rain9(400, 580, 100) + kim(480, null, K9) + umb(480)); bds("It rains,", "Kim opens her umbrella."); atW("d4", "so", function () { plank("so"); arrow9("what happens next", C4[0]); });
          atW("d4", "because", function () { clean(); act(rainCloud(480) + kim(150, null, K9) + umb(150)); bds("Kim opens her umbrella", "it rains."); plank("because", true); arrow9("Why?", C5[0]); SFX.whoosh(); }, 1, -100);
        }],
        ["dq2", "The dog is happy ____ it has a bone.", "小狗很开心，____它有一根骨头。", function () { sky9(0); pins(5); ask9("The dog is happy", "it has a bone.", ["so", "or", "because"], moving("hopr", dog("dg0", 170, GY, 0.85)) + thing("th", "bone", 524, GY - 14, 1.3, true)); },
          q9(["so", "or", "because"], 2, ["dq2ok", "Yes! The dog is happy <b>because</b> it has a bone.", "对！小狗很开心，因为它有一根骨头。"], ["dq2no", "Whoops! Why is the dog happy? Look at the bone! Which word tells why? Try again!", "哎呀！小狗为什么开心？看看那根骨头！哪个词告诉我们为什么？再试一次！"], function () { act(dog("dg0", 170, GY, 0.85) + thing("th", "bone", 524, GY - 14, 1.3, true)); later(function () { moveTo("dg0", 466, GY, 0.85, 1100); SFX.bark(); later(SFX.chomp, 1200); }, 30); })]
      ]
    },
    { // 4 when, if
      start: function () { stage9("", { far: 1 }); pins(5); },
      steps: [
        ["e1m", "This word is <b>when</b>. When tells the time.", "这个词是 when，意思是“当……的时候”，告诉我们时间。", function () { pins(5); means("when", "tells the time", "当……的时候"); act(clock9(480)); }],
        ["e1", "Shh! Mo is asleep. Ring, ring! Mo wakes up <b>when</b> the clock rings!", "嘘！Mo 在睡觉。叮铃铃！闹钟响的时候，Mo 就醒了！", function () {
          clean(); pins(5); act(clock9(480) + zzz(170, 170)); mo9(150, GY, true); cls("mo9", "lie9"); atW("e1", "ring", function () { rm("zz"); cls("clk", "shk9"); actAdd(ringing(480)); SFX.ding(); later(SFX.ding, 300); later(SFX.ding, 600); cls("mo9", "lie9", false); hop("mo9"); });
          atW("e1", "mo", function () { bd("L", "Mo wakes up"); }, 2); atW("e1", "when", function () { plank("when"); hop("mo9", false); }, 1, -250); atW("e1", "clock", function () { bd("R", "the clock rings."); SFX.ding(); pins(6, true); });
        }],
        ["e2m", "This word is <b>if</b>. If means maybe. Maybe yes, maybe no!", "这个词是 if，意思是“如果”。可能会，也可能不会！", function () { pins(6); means("if", "maybe yes, maybe no", "如果"); act(sun9(130, 176, 0.9)); atW("e2m", "no", function () { actAdd(cloud9(480, 170, 1.4, "#8FA3C0") + drops(470, 205) + drops(500, 205)); SFX.pop(); }); }],
        ["es1", "Sunny, or rainy? You choose! Tap the switch.", "晴天，还是下雨？你来选！点一下开关。", function () { clean(); pins(6); act(cloud9(150, 90, 1.2) + house9(520) + kids9(396, 448, 0.74)); plank("", true); bds("____", "____"); switch9(["sunny", "rain"]); },
          WQ1 = { opts: ["sunny", "rain"], free: true, ans: 0, oks: [OKS.sunny, OKS.rain], after: function (g, l) { return weather9(l); } }],
        ["es2", "Now change the weather! Tap the switch again.", "现在换个天气！再点一下开关。", function () { var o = W1 === "rain" ? "sunny" : "rain"; pins(6); WQ2.opts = [o]; WQ2.oks = [OKS[o]]; switch9([o], W1); },
          WQ2 = { opts: ["rain"], free: true, ans: 0, oks: [OKS.rain], after: function (g, l) { return weather9(l); } }],
        ["e3", "Turn it round: We stay home <b>if</b> it rains. It means the same!", "也可以倒过来说。We stay home if it rains. 意思一样！", function () { clean(); sky9(1); act(house9(150, true) + rainCloud(480)); atW("e3", "home", function () { bd("L", "We stay home"); }, 1, -300); atW("e3", "if", function () { plank("if"); pins(7, true); }, 1, -250); atW("e3", "rains", function () { bd("R", "it rains."); SFX.splash(); }); }],
        ["eq1", "The dog comes ____ Ben calls.", "Ben 叫它____，小狗就会过来。", function () { sky9(0); pins(7); ask9("The dog comes", "Ben calls.", ["or", "when", "but"], dog("dg0", 180, GY, 0.85) + ben(546, null, K9) + talk9(540, 128, "Come!")); },
          q9(["or", "when", "but"], 1, ["eq1ok", "Yes! The dog comes <b>when</b> Ben calls. Woof!", "对！Ben 叫它的时候，小狗就过来。汪！"], ["eq1no", "Whoops! Ben calls, and at that time the dog comes. Which word tells the time? Try again!", "哎呀！Ben 一叫，那个时候小狗就来了。哪个词表示时间？再试一次！"], function () { SFX.bark(); moveTo("dg0", 464, GY, 0.85, 1200); })]
      ]
    },
    { // 5 two teams; a half sentence sinks
      start: function () { stage9("", {}); board(false); },
      steps: [
        ["f2", "Team one: <b>and</b>, <b>but</b>, <b>or</b>, <b>so</b>. They join two sentences. Each can stand alone.", "第一队是并列连词：and, but, or, so。它们连接两个句子，每个句子都能独立。", function () { teams9(1); ["and", "but", "or", "so"].forEach(function (w) { atW("f2", w, function () { cls("tm_" + w, "nod9"); SFX.pop(); }); }); }],
        ["f3", "Kim sings. Mia dances. Two sentences! Add a <b>comma</b>, and join them.", "Kim 唱歌。Mia 跳舞。两个句子！加一个逗号，把它们连起来！", function () {
          clean(); act(kim(150, null, K9) + moving("sway7", mia(480, null, K9))); atW("f3", "kim", function () { bd("L", "Kim sings."); cls("iL", "nod9"); actAdd(notes(150)); }); atW("f3", "mia", function () { bd("R", "Mia dances."); cls("iR", "nod9"); });
          atW("f3", "comma", function () { bd("L", 'Kim sings<tspan fill="#E5533D" font-size="38" font-weight="800">,</tspan>'); SFX.ding(); }); atW("f3", "join", function () { plank("and"); }, 1, -200);
        }],
        ["f4", "Team two: <b>because</b>, <b>when</b>, <b>if</b>. They start a part that cannot stand alone.", "第二队是从属连词：because, when, if。它们开头的那一半不能独立。", function () { teams9(2); ["because", "when", "if"].forEach(function (w) { atW("f4", w, function () { cls("tm_" + w, "nod9"); SFX.pop(); }); }); }],
        ["f5", "When the clock rings. Then what? Help! The island is sinking!", "当闹钟响的时候……然后呢？救命，小岛沉下去了！", function () { clean(); act(svg9("gR", 0, 0, clock9(480))); $("iL").style.transform = "translate(-260px,0px)"; bd("R", "the clock rings"); plank("when", true); atW("f5", "help", function () { sink9("R", "gR"); }, 1, -300); }],
        ["f6", "Here comes the other half! Mo wakes up <b>when</b> the clock rings. Now it floats!", "另一半来啦！闹钟响的时候，Mo 就醒了。现在浮起来啦！", function () {
          bd("L", "Mo wakes up"); mo9(-110, GY, true); later(function () { moveTo("iL", 0, 0, 0, 1300); moTo(150, GY, 1300); SFX.whoosh(); }, 200); later(function () { rise9("R", "gR"); bd("R", "the clock rings."); SFX.ding(); sparkle(300, GY); }, 1600);
          atW("f6", "rings", function () { cls("clk", "shk9"); actAdd(ringing(480)); SFX.ding(); later(SFX.ding, 250); }); atW("f6", "floats", function () { hop("mo9"); });
        }],
        ["fq1", "Which island will sink? Tap it!", "哪个岛会沉下去？点一下！", function () { clean(); act(svg9("gL", 0, 0, bird("bd0", 140, 180) + notes(140)) + svg9("gR", 0, 0, rainCloud(480))); tapIslands("The bird sings.", "because it rains", TI); },
          { opts: ["thebirdsings", "becauseitrains"], ans: 1, ok: ["fq1ok", "Yes! Because it rains. Then what? Glug, glug!", "对！“因为下雨”，然后呢？咕噜，咕噜！"], no: ["fq1no", "Look again! The bird sings. This is a sentence. It can stand alone. Try again!", "再看看！The bird sings. 这是一个句子，能独立。再试一次！"], after: function (g) { if (!g) { SFX.buzz(); cls("iL", "nod9", false); void $("iL").getBoundingClientRect(); cls("iL", "nod9"); return 300; } SFX.ding(); later(function () { rm("sent"); bds("The bird sings.", "because it rains"); sink9("R", "gR"); }, 500); return 600; } }]
      ]
    },
    { // 6 five broken bridges, then the party
      start: function () { stage9("", { far: 1.15 }); board(false); flags9(0); mo9(150); },
      steps: [
        ["g1", "Five broken bridges, and then the party! Raise five flags!", "还有五座断桥，就到派对啦！升起五面旗子！", function () { clean(); act(""); flags9(0); mo9(150); atW("g1", "five", function () { flags9(5); SFX.chime(); later(function () { flags9(0); }, 1100); }, 2); }],
        ["gq1", "The dog jumps, ____ the cat jumps, too.", "小狗在跳，____小猫也在跳。", function () { flags9(0); ask9("The dog jumps,", "the cat jumps, too.", ["or", "and", "but"], moving("hopr", dog("dg0", 170, GY, 0.8)) + moving("hopr", kitten("kt1", 490, GY, 0.95), 0.2)); },
          q9(["or", "and", "but"], 1, ["gq1ok", "Yes! The dog jumps, <b>and</b> the cat jumps, too. One flag!", "对！小狗在跳，小猫也在跳。第一面旗子！"], ["gq1no", "Whoops! The dog jumps, and one more animal jumps. Which word adds one more? Try again!", "哎呀！小狗在跳，又多了一只在跳。哪个词表示“再加一个”？再试一次！"], function () { up9(1); })],
        ["gq2", "Kim is sad ____ her balloon popped.", "Kim 很难过，____她的气球破了。", function () { flags9(1); ask9("Kim is sad", "her balloon popped.", ["so", "or", "because"], kim(170, { sad: 1 }, K9) + thing("th", "balloon", 490, 170, 1.5)); later(function () { var e = $("th"); if (e) { rm("th"); puff(490, 170); SFX.pop(); actAdd('<g transform="translate(490 214)"><path d="M-18 0 L-8 -14 L-2 -3 L8 -16 L10 -2 L22 2 L6 10Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/><path d="M4 9 q-6 10 0 20" stroke="#5B6B86" stroke-width="2.5" fill="none"/></g>'); } }, wAt("gq2", "popped") + 100); },
          q9(["so", "or", "because"], 2, ["gq2ok", "Yes! Kim is sad <b>because</b> her balloon popped. Two flags!", "对！Kim 很难过，因为她的气球破了。两面旗子！"], ["gq2no", "Whoops! Why is Kim sad? Look at the balloon! Which word tells why? Try again!", "哎呀！Kim 为什么难过？看看气球！哪个词告诉我们为什么？再试一次！"], function () { up9(2); })],
        ["gq3", "The bird can fly, ____ the dog cannot fly.", "小鸟会飞，____小狗不会飞。", function () { flags9(2); ask9("The bird can fly,", "the dog cannot fly.", ["so", "but", "because"], '<g class="fl">' + bird("bd0", 160, 150) + "</g>" + dog("dg0", 490, GY, 0.9)); },
          q9(["so", "but", "because"], 1, ["gq3ok", "Yes! The bird can fly, <b>but</b> the dog cannot fly. Three flags!", "对！小鸟会飞，但是小狗不会飞。三面旗子！"], ["gq3no", "Whoops! The bird can fly. The dog is different! Which word tells something different? Try again!", "哎呀！小鸟会飞，小狗不一样！哪个词表示“不一样”？再试一次！"], function () { up9(3); later(function () { moveTo("dg0", 500, 165, 0.9, 500); SFX.boing(); later(function () { moveTo("dg0", 510, GY, 0.9, 260); later(function () { SFX.splat(); puff(510, GY - 4); }, 270); }, 620); }, 900); })],
        ["gq4", "Is it a bird, ____ is it a kite?", "它是一只鸟，____一个风筝？", function () { flags9(3); ask9("Is it a bird,", "is it a kite?", ["because", "so", "or"], '<g class="fl"><g transform="translate(300 156)">' + '<g id="ff">' + flyFrog() + "</g></g></g>" + svg9("cv", 300, 150, cloud9(0, 6, 1.5)) + ben(180, null, 0.72) + bubb9(196, 126, bird("", 0, 6).replace('id=""', ""), 26) + kim(480, null, 0.8) + bubb9(530, 126, '<g transform="scale(.68) translate(0 -8)">' + THING.kite + "</g>", 32)); },
          q9(["because", "so", "or"], 2, ["gq4ok", "Yes! A bird, <b>or</b> a kite? No! It is a flying frog! Four flags!", "对！是鸟，还是风筝？都不是！是一只会飞的青蛙！四面旗子！"], ["gq4no", "Whoops! A bird? A kite? We pick one. Which word gives a choice? Try again!", "哎呀！是鸟？是风筝？要选一个。哪个词表示选择？再试一次！"], function () { up9(4); later(function () { moveTo("cv", 780, 60, 1, 1500); SFX.whoosh(); }, 2300); })],
        ["gq5", "The tower will fall ____ Mo sneezes.", "____ Mo 打喷嚏，积木塔就会倒。", function () { flags9(4); ask9("The tower will fall", "Mo sneezes.", ["or", "if", "so"], tower9(186) + kim(500, null, K9) + '<g transform="translate(462 ' + (GY - 30) + ') scale(.7)">' + flowerBig(0, 0) + "</g>"); },
          q9(["or", "if", "so"], 1, ["gq5ok", "Yes! The tower will fall <b>if</b> Mo sneezes. Ah, ah, achoo! Five flags!", "对！如果 Mo 打喷嚏，塔就会倒。啊，啊，啊嚏！五面旗子！"], ["gq5no", "Whoops! Maybe Mo sneezes, maybe not. Which word means maybe? Try again!", "哎呀！Mo 可能打喷嚏，也可能不打。哪个词表示“可能、如果”？再试一次！"], function () { up9(5); atW("gq5ok", "achoo", function () { SFX.achoo(); cls("mo9", "trot"); puff(350, 210); later(towerFall, 200); later(function () { cls("mo9", "trot", false); }, 500); }, 1, 600); })],
        ["k1", "The party! I am wet, <b>but</b> the cake is safe!", "派对到啦！我湿透了，但是蛋糕没事！", function () { party9(); mo9(150); atW("k1", "wet", function () { bd("L", "I am wet,"); fx('<g>' + drops(150, 214) + "</g>"); }); atW("k1", "but", function () { plank("but"); later(function () { carry(400, 1100); }, 350); }, 1, -250); atW("k1", "cake", function () { bd("R", "the cake is safe!"); }); }],
        ["k2", "Everyone is happy <b>because</b> the cake is here! Hooray for Mo, and hooray for you!", "大家都很开心，因为蛋糕来啦！Mo 真棒，你也真棒！", function () {
          clean(); party9(true); mo9(400); bd("L", "Everyone is happy"); atW("k2", "because", function () { plank("because"); }, 1, -250); atW("k2", "cake", function () { bd("R", "the cake is here!"); ckTo(516, GY - 34, 400); });
          atW("k2", "hooray", function () { SFX.cheer(); confetti7(); hop("mo9"); setG("dip", svg9("fg", 300, GY, moving("hopr", frog(0, 0, 1, true)))); SFX.boing(); later(function () { SFX.tune(); fireworks(); }, 500); });
        }]
      ]
    },
    { // 7 the bridge map
      start: function () { document.body.classList.add("posterMode"); show('<div class="poster map9" id="poster"></div>'); },
      steps: [
        ["z1", "Here is <b>Bolt's bridge map</b>!", "这是 Bolt 的单词桥地图！", function () {
          var Z = [["and", "和 · 并且", "one more thing", "Kim sings, <b>and</b> Mia dances."], ["but", "但是", "something different, a surprise", "The dog is small, <b>but</b> it is strong."], ["or", "或者 · 还是", "a choice: pick one", "We can swim, <b>or</b> we can play ball."], ["so", "所以", "what happens next", "It rains, <b>so</b> Kim opens her umbrella."], ["because", "因为", "tells why", "Kim opens her umbrella <b>because</b> it rains."], ["when", "当……的时候", "tells the time", "Mo wakes up <b>when</b> the clock rings."], ["if", "如果", "maybe yes, maybe no", "We stay home <b>if</b> it rains."]];
          function row(z) { var c = WC9[z[0]]; return '<div class="prow" id="pr_' + z[0] + '" style="border-color:' + c[0] + ";background:" + c[1] + '"><div class="pn" style="color:' + c[0] + '">' + z[0] + '<small style="color:#4A5878;font-weight:700">' + z[1] + '</small></div><div class="pt"><span><b style="color:' + c[0] + '">' + z[2] + '</b></span><span class="tk">' + z[3].replace("<b>", '<b style="color:' + c[0] + '">') + "</span></div></div>"; }
          $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-52 -186 112 190">' + prof(0, 0, 1) + "</svg>Bolt's BRIDGE MAP</div>" + '<div class="tm9">Each half can stand alone · use a comma <small>并列连词</small></div>' + Z.slice(0, 4).map(row).join("") + '<div class="tm9">One half cannot stand alone <small>从属连词</small></div>' + Z.slice(4).map(row).join(""); SFX.ding();
        }]
      ].concat([
        ["z2", "And adds one more thing. Kim sings, and Mia dances.", "and：再加一个。Kim 唱歌，Mia 跳舞。", lit9("and")],
        ["z3", "But tells something different. The dog is small, but it is strong.", "but：不一样、想不到。这只狗很小，但是它很强壮。", lit9("but")],
        ["z4", "Or gives a choice. We can swim, or we can play ball.", "or：选一个。我们可以游泳，或者可以玩球。", lit9("or")],
        ["z5", "So tells what happens next. It rains, so Kim opens her umbrella.", "so：接下来发生什么。下雨了，所以 Kim 打开雨伞。", lit9("so")],
        ["z6", "Because tells why. Kim opens her umbrella because it rains.", "because：为什么。Kim 打开雨伞，因为下雨了。", lit9("because")],
        ["z7", "When tells the time. Mo wakes up when the clock rings.", "when：什么时候。闹钟响的时候，Mo 就醒了。", lit9("when")],
        ["z8", "If means maybe. We stay home if it rains.", "if：如果、可能。如果下雨，我们就待在家里。", lit9("if")],
        ["z9", "Now you can build word bridges! Let's go play!", "现在你会搭单词桥了！我们去玩游戏吧！", function () { SFX.whoosh(); later(SFX.ding, 400); }]
      ])
    }
  ];
  function lit9(w) { return function () { $("pr_" + w).classList.add("lit"); SFX.pop(); }; }
