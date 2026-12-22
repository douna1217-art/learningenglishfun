  /* ===================== Bolt's Comic Studio: commas and quotation marks in dialogue ===================== */
  var SPK9 = { a3ok: "m", x_hun: "m", x_hun1: "m", x_cake: "a", x_red: "v", x_fun: "v", x_light: "a", x_big: "a", x_wet: "v", x_star: "m", x_sock: "v", x_loud: "a", x_clock: "a", x_boot: "m", x_dance: "v", x_juice: "a", x_cand: "a", x_drum: "v", x_door: "a", x_bike: "v", x_snack: "v", x_quest: "v", x_huge: "a", x_forme: "v", x_king: "m", x_stars: "v", x_help: "a", x_bcake: "a", x_blow: "v", x_mic: "m", x_gift: "v" };
  function act(h) { setG("act", h); }
  // the sentences of this lesson (none of them is in the games, except "I am hungry")
  var Q = {
    hun: { sp: "I am hungry", vb: "said", who: "Mo", pr: "plate", v: "x_hun" }, hun1: { sp: "I am hungry", vb: "said", who: "Mo", f: 1, pr: "plate", v: "x_hun1" },
    cake: { sp: "I made a cake", vb: "said", who: "Kim", pr: "cake", pl: "room", v: "x_cake" }, red: { sp: "This balloon is red", vb: "said", who: "the frog", pr: "red", v: "x_red" }, fun: { sp: "This party is fun", vb: "said", who: "the dog", pr: "dance", v: "x_fun" },
    light: { sp: "I like the lights", vb: "said", who: "Mia", pr: "lights", pl: "night", v: "x_light" }, gift: { sp: "I have a gift", vb: "said", who: "Ben", pr: "gift", v: "x_gift" },
    big: { sp: "The gift is big", vb: "said", who: "Kim", pr: "big", pl: "room", v: "x_big" }, wet: { sp: "My shoes are wet", vb: "said", who: "Ben", pr: "wet", v: "x_wet" }, star: { sp: "I see a star", vb: "said", who: "the duck", pr: "star", pl: "room", v: "x_star" }, sock: { sp: "I found a sock", vb: "said", who: "the dog", pr: "sock", pl: "room", v: "x_sock" },
    loud: { sp: "The music is loud", vb: "said", who: "Kim", f: 1, pr: "loud", pl: "room", v: "x_loud" }, clock: { sp: "It is time to dance", vb: "said", who: "the cat", f: 1, pr: "clock", pl: "room", v: "x_clock" }, boot: { sp: "My boots are new", vb: "said", who: "the duck", f: 1, pr: "boots", v: "x_boot" }, dance: { sp: "We can dance", vb: "said", who: "Ben", f: 1, pr: "dance", pl: "room", v: "x_dance" }, juice: { sp: "The juice is cold", vb: "said", who: "Mia", f: 1, pr: "juice", pl: "room", v: "x_juice" },
    cand: { sp: "The candles are hot", vb: "said", who: "the cat", pr: "candle", pl: "room", v: "x_cand" }, drum: { sp: "I can play the drum", vb: "said", who: "the frog", pr: "drum", v: "x_drum" }, door: { sp: "The door is open", vb: "said", who: "Kim", pr: "door", pl: "room", v: "x_door" }, bike: { sp: "I love my new bike", vb: "said", who: "Ben", pr: "bike", v: "x_bike" }, snack: { sp: "This snack is yummy", vb: "said", who: "the dog", pr: "snack", v: "x_snack" },
    quest: { sp: "Where is the party", p: "?", vb: "asked", who: "the frog", pr: "quest", v: "x_quest" }, huge: { sp: "What a big cake", p: "!", vb: "shouted", who: "Mia", pr: "huge", pl: "room", v: "x_huge" }, forme: { sp: "Is this for me", p: "?", vb: "asked", who: "the dog", pr: "forme", pl: "room", v: "x_forme" }, king: { sp: "I am the king", p: "!", vb: "shouted", who: "Mo", pr: "king", pl: "room", v: "x_king" }, stars: { sp: "The stars are out", vb: "said", who: "Ben", pr: "stars", pl: "night", v: "x_stars" }, help: { sp: "May I help", p: "?", vb: "asked", who: "Kim", pr: "help", pl: "room", v: "x_help" },
    bcake: { sp: "The cake is for Ben", vb: "said", who: "Kim", f: 1, pr: "bencake", pl: "room", v: "x_bcake" }, blow: { sp: "Can I blow out the candles", p: "?", vb: "asked", who: "Ben", pr: "candle", pl: "room", v: "x_blow" }, mic: { sp: "I can sing", vb: "said", who: "the duck", pr: "mic", v: "x_mic" }
  };
  var XL13 = {}; Object.keys(Q).forEach(function (k) { var A = dlg13(Q[k]); XL13[Q[k].v] = [Q[k].v, A.full.replace(/[“”]/g, ""), "句子"]; });
  Object.keys(NB13).forEach(function (k) { XL13[k] = NB13[k]; });
  // reasons for a wrong spot
  var NG13 = {
    talk: ["nI", "Boing! These are the spoken words. Do not stop in the middle. Try again!", "弹开啦！这里是说出来的话，中间不要停。再试一次！"],
    who: ["nT", "Boing! These words tell us who is talking. Do not stop in the middle. Try again!", "弹开啦！这几个词告诉我们是谁在说话，中间不要停。再试一次！"],
    out: ["nO", "Boing! That is outside the twins. Try again!", "弹开啦！那是双胞胎的外面。再试一次！"],
    twin: ["nW", "Boing! The spoken words do not end here. Look at the bubble. Try again!", "弹开啦！说出来的话不是在这里结束。看看气泡。再试一次！"]
  };
  Object.keys(NG13).forEach(function (k) { XL13["g" + k] = NG13[k]; });
  function say13(d, all) { var A = dlg13(d); return all ? part13(d.v, 0, A.ws.length - 1, "") : part13(d.v, A.s0, A.s1, ""); }
  function txtB(d, k) { return tt9(d.sp + (d.p || "."), 0, 9, k || 25, "#1E2A4A", 700); }
  function bubble(d, id) { var w = wid13(d.sp, 25) + 44, x = Math.max(132, Math.min(468 - w, 330 - w / 2)); return bub13(id, x, 118, w, 46, 340, 190, '<g transform="translate(' + (x + w / 2) + ' 141)">' + txtB(d) + "</g>", "pop"); }
  // see and hear a sentence. o.talk = when the character talks: a time, or a word of the narration; f = more to show
  function SEE(key, en, zh, d, o) { return [key, en, zh, function () { stage13(d, o); if (!o.plain) full13(); if (o.f) o.f(key); var t = (DUR[key] || 3500) + 150; if (o.quiet) { hold9(t + 600); return; } var L = len13(d.v, o.all ? 0 : AA.s0, o.all ? AA.ws.length - 1 : AA.s1).ms; later(function () { hold13(); say13(d, o.all); }, t); hold9(t + L + 1000); }]; }
  // pop the bubble: its words become the sentence
  function POP(key, en, zh, d, ok, okzh) {
    return [key, en, zh, function () { stage13(d, { nos: 1 }); act('<g id="bbw">' + bubble(d, "bb") + "</g>"); }, { act9: "pull", sel: "bb", hint: "Tap the bubble <small>点一下气泡</small>", doit: function () { SFX.pop(); puff(330, 142); act(""); $("sen").insertAdjacentHTML("beforebegin", strip13(10, 88)); full13("drp12"); SFX.ding(); later(function () { say13(d); }, 700); return 900 + len13(d.v, AA.s0, AA.s1).ms; }, onOk: function () { later(function () { ["tl", "tr"].forEach(function (i) { $(i + "b").classList.add("grw12"); }); }, 200); hold9((DUR[key + "ok"] || 3000) + 700); }, ok: [key + "ok", ok, okzh] }];
  }
  function won(key, d) { return function () { burp13(); hop("ac", true); hold9((DUR[key + "ok"] || 3500) + 900); }; }
  function talkNow(d) { return function () { later(function () { say13(d); }, 350); return 400 + len13(d.v, AA.s0, AA.s1).ms; }; }
  function BAND(key, en, zh, d, a, b, ok, okzh) { return [key, en, zh, function () { stage13(d, { tw: "", wide: 1 }); }, { act9: "band", a: a, b: b, voc: d.v, onOk: won(key, d), ok: [key + "ok", ok, okzh] }]; }
  // Comma (or the second twin) looks for its spot
  function SPOT(key, en, zh, d, o, ok, okzh) {
    o.gaps = 1;
    return [key, en, zh, function () { stage13(d, o); if (o.bub) act(bubble(d, "bb")); homeM(); }, { act9: "gap", hint: o.mover === "r" ? "Drag the twin to its place, or tap a circle <small>把双胞胎拖过去，也可以点圆圈</small>" : "Drag Comma to its place, or tap a circle <small>把 Comma 拖过去，也可以点圆圈</small>",
      need: function () { var r = -1; GS.forEach(function (e) { if (o.mover === "r" ? e.i === AA.s1 : AA.f1 || d.f ? e.i === AA.s0 - 1 : e.inn) r = e.n; }); return r; },
      why: function (e) { if (o.mover === "r") return NG13.twin; if (e.out) return NG13.out; return AA.ws[e.i].k === "sp" ? NG13.talk : NG13.who; }, on: talkNow(d), onOk: won(key, d), ok: [key + "ok", ok, okzh] }];
  }
  // a mark is missing: put the right ball in. ms = the marks on the balls
  function BALL(key, en, zh, d, ms, ans, ok, okzh, nos) {
    var XY = ms.length > 2 ? [[514, 142], [568, 142], [541, 194]] : [[514, 152], [568, 152]];
    return [key, en, zh, function () { stage13(d, { slot: dlg13(d).s1 }); act(ms.map(function (m, i) { return itm("k" + i, '<g transform="translate(' + XY[i][0] + " " + XY[i][1] + ')">' + ball13(m, 1) + "</g>"); }).join("")); },
      { act9: "car", items: ms.map(function (m, i) { return "k" + i; }), ans: ans, at0: function () { var e = el13("sl"); return XY.map(function (p) { return [e.x - p[0], e.y - p[1]]; }); }, r: 60, shr: true, hint: "Drag it to its place, or tap it <small>拖过去，也可以直接点</small>",
        good: function () { act(""); full13("grw12a"); sparkle(300, 60, true); return talkNow(d)(); }, onOk: won(key, d), ok: [key + "ok", ok, okzh], nos: ms.map(function (m, i) { return i === ans ? null : [key + "no" + i, nos[i][0], nos[i][1]]; }) }];
  }
  // one word is missing: big or small first letter?
  function WORD(key, en, zh, d, at, ws, ans, ok, okzh, no, nozh) {
    var Y = [142, 194];
    return [key, en, zh, function () { stage13(d, { box: at, bw: wid13(ws[0].length > ws[1].length ? ws[0] : ws[1], 1) + 0.7 }); act(ws.map(function (t, i) { var w = wid13(t, 26) + 26; return itm("k" + i, '<rect x="' + (541 - w / 2) + '" y="' + (Y[i] - 22) + '" width="' + w + '" height="44" rx="11" fill="#FFF9E6" stroke="#1E2A4A" stroke-width="4"/>' + tt9(t, 541, Y[i] + 9, 26, "#1E2A4A", 700)); }).join("")); },
      { act9: "car", items: ["k0", "k1"], ans: ans, at0: function () { var e = el13("bx"); return Y.map(function (y) { return [e.x - 541, e.y - y]; }); }, r: 60, hint: "Drag it to its place, or tap it <small>拖过去，也可以直接点</small>",
        good: function () { act(""); full13("grw12a"); sparkle(300, 60, true); return talkNow(d)(); }, onOk: won(key, d), ok: [key + "ok", ok, okzh], no: [key + "no", no, nozh] }];
  }
  // three strips: which one is right?
  function PICK(key, en, zh, d, ts, ans, ok, okzh, no, nozh, pic) {
    var Y = pic ? [160, 224, 288] : [70, 165, 260], H = pic ? 27 : 41;
    function strip(i, c) { var fs = Math.min(29, (pic ? 400 : 366) / wid13(ts[i], 1)); c = c || ["#fff", "#1E2A4A"]; return '<rect x="-270" y="' + -H + '" width="540" height="' + 2 * H + '" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="4"/>' + (pic ? "" : '<g transform="translate(-226 34) scale(.62)">' + fg13("pk" + i, d.who, 1) + "</g>" + '<g transform="translate(228 34) scale(.6)">' + ((PR13[d.pr] || {}).b || "") + "</g>") + '<text x="' + (pic ? -246 : -184) + '" y="10" font-size="' + fs + '" font-weight="700" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + ts[i].replace(/([,“”])/g, '<tspan font-size="' + fs * 1.3 + '" font-weight="800">$1</tspan>') + "</text>"; }
    return [key, en, zh, function () { AA = dlg13(d); show(svg(page13(["#FFE08A", "#FFD36B", "#FFF0BF"]) + (pic ? '<g transform="translate(110 128)">' + fg13("ac1", d.who, 1.3) + '</g><g transform="translate(470 128) scale(1.1)">' + ((PR13[d.pr] || {}).b || "") + "</g>" + bub13("bb", 176, 26, 230, 60, 142, 66, '<g transform="translate(291 56)">' + txtB(d, 28) + "</g>") : "") + '<g id="act">' + ts.map(function (t, i) { return itm("k" + i, '<g transform="translate(300 ' + Y[i] + ')"><g id="s' + i + '">' + strip(i) + "</g></g>"); }).join("") + '</g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false); },
      { act9: "car", tp: true, items: ["k0", "k1", "k2"], ans: ans, hint: "Tap the right one <small>点出正确的一个</small>",
        good: function (i) { setG("s" + i, '<g class="grw12">' + strip(i, ["#DFF5E7", "#1F8F55"]) + "</g>"); sparkle(300, Y[i], true); later(function () { say13(d); }, 350); return 400 + len13(d.v, AA.s0, AA.s1).ms; }, bad: function (i) { setG("s" + i, '<g class="jit10">' + strip(i, ["#E3E8F0", "#8A97AD"]) + "</g>"); return 500; }, back: function (i) { setG("s" + i, strip(i)); },
        onOk: function () { SFX.burp2(); hold9((DUR[key + "ok"] || 3000) + 700); }, ok: [key + "ok", ok, okzh], nos: ts.map(function (w, i) { return i === ans ? null : [key + "no" + i, no[i], nozh[i]]; }) }];
  }
  function CARD(key, en, zh, k, a, b, zc) { return [key, en, zh, function () { show(svg(page13() + '<g id="act">' + card13(k, a, b, zc) + "</g>" + twinAt13("cs", "l", 64, 120, 2) + twinAt13("ct", "r", 540, 120, 2) + gulp13("gl", 70, 320, 0.7, { n: VN }) + prof(536, 322, 0.62) + '<g id="ui"></g><g id="fx"></g>')); SFX.chime(); hop("cs", true); hop("ct", true); hold9((DUR[key] || 3000) + 900); }]; }
  function DIAL(key, en, zh, d) { return [key, en, zh, function () { stage13(d, { noP: 1 }); full13(); }, { act9: "dial", voc: d.v }]; }
  // the birthday party. o.b = empty bubbles
  function party(o) {
    show(svg(page13() + panel13("pn", 8, 8, 584, 314, "park", '<g transform="translate(0 306)"><path d="M10 -286 Q150 -246 300 -282 T590 -282" stroke="#1E2A4A" stroke-width="3" fill="none"/>' + [40, 100, 160, 220, 380, 440, 500, 560].map(function (x, i) { return '<path d="M' + (x - 13) + " " + (-272 + (i % 4 < 2 ? 4 : 0)) + " h26 l-13 24Z" + '" fill="' + ["#E5533D", "#FFD84D", "#2F6FD6", "#2FB36B"][i % 4] + '" stroke="#1E2A4A" stroke-width="2.5"/>'; }).join("") + "</g>" +
      ["Kim", "Ben", "Mo", "the frog"].map(function (w, i) { return '<g transform="translate(' + [92, 210, 416, 514][i] + ' 296)"><g id="g' + i + 'p" class="mv"><g>' + fg13("pp" + i, w, 1.35) + "</g></g></g>"; }).join("") + '<g transform="translate(312 298) scale(1.15)">' + PR13.bencake.b + "</g>") + '<g id="act"></g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }

  var S = [
    { // 0 the voices are gone
      start: function () { VN = NV13[0]; },
      steps: [
        ["a0", "Welcome to Bolt's Comic Studio! In this comic, it is Ben's birthday.", "欢迎来到 Bolt 的漫画工作室！在这本漫画里，今天是 Ben 的生日。", function () { party({}); SFX.chime(); hold9((DUR.a0 || 4500) + 600); }],
        ["a1", "Look, they all talk. But listen! No sound!", "看，大家都在说话。可是你听！没有声音！", function () { party({}); act([[40, 78, 104, 92, 176], [164, 88, 96, 210, 180], [360, 104, 100, 418, 184], [474, 130, 88, 514, 226]].map(function (p, i) { return '<g style="animation-delay:' + i * 0.3 + 's" class="pop">' + bub13("e" + i, p[0], p[1], p[2], 40, p[3], p[4], "") + "</g>"; }).join("")); [0, 1, 2, 3].forEach(function (i) { $("g" + i + "p").firstChild.classList.add("tlk13"); }); hold9((DUR.a1 || 4000) + 1500); }],
        ["a2", "The Mute Monster ate all the voices!", "静音小怪把所有的声音都吃掉了！", function () { show(svg(page13(["#C9B6F5", "#B9A2F0", "#DDD0FB"]) + '<g id="act"></g>' + gulp13("gl", 300, 312, 2.3, { n: 5, open: 1 }) + '<g id="ui"></g><g id="fx"></g>')); [["♪", 40, 60], ["♫", 560, 50], ["♪", 60, 240], ["♫", 550, 230]].forEach(function (n, i) { $("fx").insertAdjacentHTML("beforeend", '<g id="nt' + i + '" class="mv" style="transform:translate(' + n[1] + "px," + n[2] + 'px)">' + tt9(n[0], 0, 0, 48, MC[i], 800) + "</g>"); later(function () { moveTo("nt" + i, 300, 206, 0, 800); }, 300 + i * 350); later(function () { rm("nt" + i); SFX.chomp(); }, 1100 + i * 350); }); hold9((DUR.a2 || 3000) + 900); }],
        ["a3", "Poke its belly!", "戳一戳它的肚子！", function () { show(svg(page13(["#C9B6F5", "#B9A2F0", "#DDD0FB"]) + '<g id="act"></g>' + gulp13("gl", 210, 312, 2.2, { n: 5 }) + '<g transform="translate(480 306)"><g id="ac" class="mv"><g>' + fg13("ac1", "Mo", 1.7) + '</g></g></g><g id="ui">' + arrowDn(210, 214) + '</g><g id="fx"></g>')); }, { act9: "pull", sel: "gl", hint: "Tap the belly <small>点一下肚子</small>", doit: function () { setG("ui", ""); SFX.burp2(); $("glb").classList.add("brp13"); $("fx").insertAdjacentHTML("beforeend", '<g id="vo13" class="mv" style="transform:translate(210px,180px)">' + tt9("♫", 0, 0, 60, "#E5533D", 800) + "</g>"); later(function () { moveTo("vo13", 480, 200, 0, 700); }, 80); later(function () { rm("vo13"); sparkle(480, 200, true); SFX.chime(); }, 800); VN = 4; return 1100; }, onOk: function () { cls("ac", "tlk13"); setG("ui", bub13("bb", 372, 60, 212, 50, 470, 150, tt9("My voice is back!", 478, 93, 24, "#1E2A4A", 700), "pop")); hold9((DUR.a3ok || 2500) + 900); later(function () { cls("ac", "tlk13", false); }, DUR.a3ok || 2500); }, ok: ["a3ok", "My voice is back! Thank you!", "我的声音回来啦！谢谢你！"] }],
        ["a4", "Good job! Let's bring back all the voices!", "做得好！我们把大家的声音都找回来！", function () { party({}); hop("g2p", true); SFX.chime(); hold9((DUR.a4 || 3500) + 500); }]
      ]
    },
    { // 1 dialogue and quotation marks: what they mean
      start: function () { VN = NV13[1]; },
      steps: [
        ["b0", "The words that people say are called <b>dialogue</b>. In a comic, they are in a bubble.", "人们说出来的话，叫 dialogue，就是对话。在漫画里，它们写在气泡里。", function () { stage13(Q.cake, { nos: 1 }); atW("b0", "dialogue", function () { act(bubble(Q.cake, "bb")); SFX.pop(); }); hold9((DUR.b0 || 5500) + 600); }],
        POP("b1", "In a story, there are no bubbles. Pop the bubble!", "故事书里没有气泡。把气泡点破吧！", Q.cake, "Look! Now two twins hold the words that Kim says!", "看！现在有一对双胞胎抱住了 Kim 说的话！"),
        ["b2", "They are the Quote Twins. We call them <b>quotation marks</b>.", "它们是引号双胞胎。quotation marks 就是引号。", function () { show(svg(page13() + '<g id="act"></g>' + twinAt13("t1", "l", 190, 150, 4.2) + twinAt13("t2", "r", 410, 150, 4.2) + '<g id="ui"></g><g id="fx"></g>')); SFX.chime(); hop("t1", true); hop("t2", true); atW("b2", "quotation", function () { setG("ui", '<g class="pop"><rect x="150" y="252" width="300" height="56" rx="16" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>' + tt9("quotation marks", 300, 290, 32, "#1E2A4A", 800) + "</g>"); SFX.pop(); }); hold9((DUR.b2 || 4500) + 700); }],
        ["b3", "This one stands where the speech begins. And this one stands where the speech ends.", "这一个站在话开始的地方，这一个站在话结束的地方。", function () { stage13(Q.cake, {}); full13(); setG("ui", arrUp(el13("tl").x, 122)); $("tlb").classList.add("hopr"); atW("b3", "and", function () { setG("ui", arrUp(el13("tr").x, 122)); $("tlb").classList.remove("hopr"); $("trb").classList.add("hopr"); SFX.pop(); }); hold9((DUR.b3 || 5500) + 700); }],
        POP("b4", "The frog talks too. Pop the bubble!", "青蛙也在说话。把气泡点破吧！", Q.red, "The twins hold the words that the frog says!", "双胞胎抱住了青蛙说的话！"),
        SPOT("bq1", "Look at the bubble. Where does Mia's speech end? Put the twin there!", "看看气泡。Mia 的话在哪里结束？把双胞胎放过去！", Q.light, { tw: "l", mover: "r", bub: 1, no: [3] }, "Yes! Mia says: I like the lights!", "对！Mia 说：我喜欢这些灯！"),
        SPOT("bq2", "Where does the dog's speech end? Put the twin there!", "小狗的话在哪里结束？把双胞胎放过去！", Q.fun, { tw: "l", mover: "r", bub: 1, no: [3] }, "Yes! The dog says: this party is fun!", "对！小狗说：这个派对真好玩！"),
        PICK("bq3", "Look at the bubble. Which sentence is right?", "看看气泡。哪一句写对了？", Q.gift, ["I have “a gift,” said Ben.", "“I have a gift,” said Ben.", "“I have a gift, said Ben.”"], 1, "Yes! The twins hold every word in the bubble!", "对！双胞胎抱住了气泡里的每一个词！", ["Two words from the bubble are outside the twins. Try again!", "", "Ben does not say his name. The twins hold too much. Try again!"], ["气泡里有两个词在双胞胎外面。再试一次！", "", "Ben 没有说自己的名字，双胞胎抱得太多了。再试一次！"], true)
      ]
    },
    { // 2 which words are said, and who says them
      start: function () { VN = NV13[2]; },
      steps: [
        SEE("c0", "What does Mo really say? Listen!", "Mo 真正说出来的是什么？听一听！", Q.hun, { plain: 1 }),
        SEE("c1", "The words <b>said Mo</b> tell us who is talking. Mo does not say them, so they stay outside.", "said Mo 告诉我们是谁在说话。Mo 没有说这两个词，所以它们在外面。", Q.hun, { quiet: 1, f: function () { var a = el13("w3"), b = el13("w4"); setG("ui", arrUp((a.l + b.r) / 2, 122)); } }),
        SEE("c2", "Look at Kim. <b>said Kim</b> stays outside. Listen!", "看 Kim。said Kim 在外面。听一听！", Q.big, {}),
        BAND("cq1", "The twins hold too much! Hold only the words that Ben says!", "双胞胎抱得太多了！只抱住 Ben 说的话！", Q.wet, 0, 5, "Yes! Ben says: my shoes are wet!", "对！Ben 说：我的鞋子湿了！"),
        DIAL("cd1", "Turn the dial! How does Ben talk now?", "转一转！Ben 现在怎么说话？", Q.wet),
        BAND("cq2", "Hold only the words that the duck says!", "只抱住鸭子说的话！", Q.star, 1, 2, "Yes! The duck says: I see a star!", "对！鸭子说：我看见一颗星星！"),
        BAND("cq3", "Hold only the words that the dog says!", "只抱住小狗说的话！", Q.sock, 2, 5, "Yes! The dog says: I found a sock!", "对！小狗说：我找到一只袜子！")
      ]
    },
    { // 3 the speaker comes first
      start: function () { VN = NV13[3]; },
      steps: [
        SEE("d0", "The speaker can come first, too. Mo said, I am hungry.", "说话的人也可以放在前面：Mo said, “I am hungry.”", Q.hun1, { quiet: 1, f: function () { tint13("tg", "#1F5FC4"); } }),
        ["d1", "Put a comma after <b>said</b>. We stop a moment, and then Mo talks.", "在 said 后面加逗号。停一下，Mo 再说话。", function () { stage13(Q.hun1, { no: [1] }); hold13(); atW("d1", "comma", function () { full13(); var e = el13("w1"); setG("ui", arrUp(e.r - 3, 122)); sparkle(e.r, 60); SFX.ding(); }); var t = (DUR.d1 || 5000) + 100; later(function () { say13(Q.hun1, 1); }, t); hold9(t + (DUR.x_hun1 || 2500) + 700); }],
        ["d2", "The first word that somebody says starts with a <b>capital letter</b>. Look: The!", "说出来的第一个词，开头要用大写字母。看：The！", function () { stage13(Q.loud, {}); full13(); atW("d2", "capital", function () { var e = el13("w2"); setG("ui", arrUp(e.l + 10, 122)); $("w2b").innerHTML = tt9('<tspan fill="#D6336C" font-size="' + (FS * 1.3).toFixed(1) + '">T</tspan>he', 0, FS * 0.35, FS.toFixed(1), "#1E2A4A", 800); SFX.ding(); }); var t = (DUR.d2 || 6000) + 100; later(function () { say13(Q.loud, 1); }, t); hold9(t + (DUR.x_loud || 2500) + 700); }],
        SEE("d3", "Look at the cat. A comma after said, and a capital letter for It!", "看小猫。said 后面有逗号，It 的开头是大写字母！", Q.clock, { all: 1, f: function (k) { atW(k, "comma", function () { var e = el13("w2"); setG("ui", arrUp(e.r - 3, 122)); SFX.pop(); }); atW(k, "capital", function () { var e = el13("w3"); setG("ui", arrUp(e.l + 6, 122)); SFX.pop(); }); } }),
        CARD("d4", "Speaker first: a comma after said, then a capital letter!", "说话的人在前面：said 后面加逗号，再用大写字母！", "on", "Mo said, “I am hungry.”", "comma, then a capital letter", "先加逗号，再用大写字母"),
        SPOT("dq1", "Where does Comma go?", "Comma 该站在哪里？", Q.boot, { no: [2] }, "Yes! The duck said, my boots are new!", "对！鸭子说：我的靴子是新的！"),
        WORD("dq2", "Which word goes first in the speech?", "说出来的第一个词，该用哪一个？", Q.dance, 2, ["we", "We"], 1, "Yes! The speech starts with a capital letter!", "对！说出来的话，开头要用大写字母！", "This word starts with a small letter. But the speech begins here. Try again!", "这个词的开头是小写。可是话从这里开始。再试一次！"),
        PICK("dq3", "Which sentence is right?", "哪一句写对了？", Q.juice, ["Mia said, “The juice is cold.”", "Mia said “The juice is cold.”", "Mia said, “the juice is cold.”"], 0, "Yes! Comma, twins, capital letter!", "对！逗号，引号，大写字母！", ["", "Look after said. There is no comma! Try again!", "Look at the first spoken word. It has a small letter! Try again!"], ["", "看看 said 后面，没有逗号！再试一次！", "看看说出来的第一个词，它是小写的！再试一次！"])
      ]
    },
    { // 4 the speaker comes last; then a rest
      start: function () { VN = NV13[4]; },
      steps: [
        ["e0", "Now the speaker comes last. The cat stops, but the sentence goes on!", "现在说话的人在后面。小猫说完了，可是句子还没有完！", function () { stage13(Q.cand, { no: [3] }); hold13(); tint13("tg", "#1F5FC4"); atW("e0", "goes", function () { var a = el13("w4"), b = el13("w6"); setG("ui", arrUp((a.l + b.r) / 2, 122)); SFX.pop(); }); hold9((DUR.e0 || 5500) + 500); }],
        ["e1", "So we use a comma here, not a period. The comma goes <b>inside</b> the twins!", "所以这里用逗号，不用句号。逗号要放在引号的里面！", function () { stage13(Q.cand, { no: [3] }); hold13(); atW("e1", "comma", function () { full13(); var e = el13("w3"); setG("ui", arrUp(e.r - 3, 122)); sparkle(e.r, 60); SFX.ding(); }); hold9((DUR.e1 || 5500) + 900); }],
        SEE("e2", "The period waits for the end of the whole sentence.", "句号要等到整个句子的最后。", Q.cand, { all: 1, f: function (k) { atW(k, "end", function () { var e = el13("w6"); setG("ui", arrUp(e.r - 3, 122)); SFX.pop(); }); } }),
        SEE("e3", "Look at the frog. Comma inside, and period at the end!", "看青蛙。逗号在里面，句号在最后！", Q.drum, { all: 1, f: function (k) { atW(k, "comma", function () { setG("ui", arrUp(el13("w4").r - 3, 122)); SFX.pop(); }); atW(k, "period", function () { setG("ui", arrUp(el13("w7").r - 3, 122)); SFX.pop(); }); } }),
        CARD("e4", "Speaker last: the comma goes inside!", "说话的人在后面：逗号放在引号里面！", "st", "“I am hungry,” said Mo.", "comma inside the twins", "逗号放在引号里面"),
        SPOT("eq1", "Where does Comma go?", "Comma 该站在哪里？", Q.door, { no: [3] }, "Yes! Comma is inside the twins!", "对！Comma 站在引号里面！"),
        BALL("eq2", "Which mark goes here?", "这里该放哪个标点？", Q.bike, [".", ","], 1, "Yes! The sentence goes on, so we use a comma!", "对！句子还没有完，所以用逗号！", [["The sentence is not finished. It is too early for a period. Try again!", "句子还没有完，现在用句号太早了。再试一次！"], null]),
        PICK("eq3", "Which sentence is right?", "哪一句写对了？", Q.snack, ["“This snack is yummy.” said the dog.", "“This snack is yummy”, said the dog.", "“This snack is yummy,” said the dog."], 2, "Yes! The comma is inside, and the period is at the end!", "对！逗号在里面，句号在最后！", ["There is a period before said. The sentence is not finished. Try again!", "This comma is outside the twins. Try again!", ""], ["said 前面有个句号，可是句子还没有完。再试一次！", "这个逗号在引号外面。再试一次！", ""]),
        REST("er", "The twins are a little sleepy. You can rest now, or go on!", "双胞胎有点困了。你可以休息一下，也可以继续！", "Great! Let's go on, boss!", "太好了！老板，我们继续吧！")
      ]
    },
    { // 5 question marks and exclamation marks
      start: function () { VN = NV13[5]; },
      steps: [
        SEE("f0", "The frog asks a question. It needs a <b>question mark</b>.", "青蛙在问问题，要用问号。", Q.quest, { f: function (k) { atW(k, "mark", function () { setG("ui", arrUp(el13("w3").r - 6, 122)); SFX.pop(); }); } }),
        ["f1", "There is a mark already, so Comma can go home and sleep!", "这里已经有标点了，所以 Comma 可以回家睡觉啦！", function () { stage13(Q.quest, {}); full13(); setG("trav", '<circle cx="545" cy="158" r="38" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>' + comma12("cs", 545, 152, 1.25, "o")); var e = $("cs"), x = el13("tr").x; e.style.transition = "transform .7s ease-out"; later(function () { e.style.transform = "translate(" + x + "px,112px)"; }, 300); atW("f1", "comma", function () { e.style.transform = "translate(545px,152px)"; }); later(function () { setG("csb", com12(1.25, "z")); setG("ui", tt9("Z", 574, 118, 28, "#4B2C9A", 800) + tt9("z", 588, 98, 20, "#4B2C9A", 800)); SFX.snore(); }, wAt("f1", "comma") + 900); hold9((DUR.f1 || 4500) + 1100); }],
        SEE("f2", "Mia shouts! It needs an <b>exclamation mark</b>, and no comma.", "Mia 在大声喊！要用感叹号，不用逗号。", Q.huge, { f: function (k) { atW(k, "exclamation", function () { setG("ui", arrUp(el13("w3").r - 4, 122)); SFX.pop(); }); } }),
        ["f3", "After the twins, we start small: <b>shouted</b>. It is still the same sentence!", "引号后面用小写字母开头：shouted。因为还是同一个句子！", function () { stage13(Q.huge, {}); full13(); atW("f3", "shouted", function () { var e = el13("w4"); setG("ui", arrUp(e.l + 8, 122)); SFX.ding(); }); hold9((DUR.f3 || 5500) + 900); }],
        CARD("f4", "Question mark or exclamation mark? No comma!", "有问号或感叹号？不加逗号！", "no", "“Where is the party?”", "? or ! means no comma", "有了问号或感叹号，就不加逗号"),
        BALL("fq1", "Which mark goes here?", "这里该放哪个标点？", Q.forme, [",", "?", "!"], 1, "Yes! The dog asks a question. No comma!", "对！小狗在问问题。不用加逗号！", [["Look at asked. The dog asks a question. Try again!", "看看 asked。小狗在问问题。再试一次！"], null, ["Look at asked. The dog does not shout. Try again!", "看看 asked。小狗没有大喊。再试一次！"]]),
        BALL("fq2", "Which mark goes here?", "这里该放哪个标点？", Q.king, ["?", ",", "!"], 2, "Yes! Mo shouts, so we use an exclamation mark!", "对！Mo 在大喊，所以用感叹号！", [["Look at shouted. Mo does not ask a question. Try again!", "看看 shouted。Mo 没有问问题。再试一次！"], ["Look at shouted. Mo is very loud. Try again!", "看看 shouted。Mo 的声音很大。再试一次！"], null]),
        BALL("fq3", "Which mark goes here?", "这里该放哪个标点？", Q.stars, ["!", ",", "?"], 1, "Yes! Ben talks in a calm voice, so we use a comma!", "对！Ben 在平静地说话，所以用逗号！", [["Look at said. Ben does not shout. Try again!", "看看 said。Ben 没有大喊。再试一次！"], null, ["Look at said. Ben does not ask a question. Try again!", "看看 said。Ben 没有问问题。再试一次！"]]),
        WORD("fq4", "Which word goes here?", "这里该放哪个词？", Q.help, 3, ["Asked", "asked"], 1, "Yes! It is the same sentence, so asked starts small!", "对！还是同一个句子，所以 asked 开头用小写！", "This word starts with a capital letter. But it is still the same sentence. Try again!", "这个词的开头是大写。可是还是同一个句子。再试一次！")
      ]
    },
    { // 6 everything together, the party song and the map
      start: function () { VN = NV13[6]; },
      steps: [
        BAND("gq1", "Hold only the words that Kim says!", "只抱住 Kim 说的话！", Q.bcake, 0, 3, "Yes! Kim says: the cake is for Ben!", "对！Kim 说：蛋糕是给 Ben 的！"),
        BALL("gq2", "Which mark goes here?", "这里该放哪个标点？", Q.blow, ["!", ",", "?"], 2, "Yes! Ben asks a question!", "对！Ben 在问问题！", [["Look at asked. Ben does not shout. Try again!", "看看 asked。Ben 没有大喊。再试一次！"], ["Look at asked. Ben asks a question. Try again!", "看看 asked。Ben 在问问题。再试一次！"], null]),
        PICK("gq3", "Which sentence is right?", "哪一句写对了？", Q.mic, ["“I can sing” said the duck.", "“I can sing,” said the duck.", "“I can sing,” Said the duck."], 1, "Yes! The last voice is free!", "对！最后一个声音也自由啦！", ["There is no comma inside the twins. Try again!", "", "Look at Said. It is still the same sentence. Try again!"], ["引号里面没有逗号。再试一次！", "", "看看 Said。这还是同一个句子。再试一次！"]),
        ["g4", "All the voices are back! Let's sing for Ben!", "所有的声音都回来啦！我们为 Ben 唱歌吧！", function () { VN = 0; party({}); setG("trav", '<g transform="translate(152 306)"><g class="hopr">' + prof(0, 0, 0.42) + "</g></g>" + gulp13("gl", 312, 214, 0.62, { n: 0, open: 1 })); SFX.cheer(); confetti7(); var t = (DUR.g4 || 3500) + 200; later(function () { SFX.song(); [0, 1, 2, 3].forEach(function (i) { hop("g" + i + "p", true); cls("g" + i + "p", "tlk13"); }); hop("gl", true); for (var i = 0; i < 16; i++) (function (i) { later(function () { var x = [92, 210, 416, 514][i % 4]; $("fx").insertAdjacentHTML("beforeend", '<g id="sn' + i + '" class="mv" style="transform:translate(' + x + 'px,170px)">' + tt9(["♪", "♫"][i % 2], 0, 0, 36, MC[i % 5], 800) + "</g>"); later(function () { moveTo("sn" + i, x + (i % 3 - 1) * 40, -40, 0, 1500); }, 40); later(function () { rm("sn" + i); }, 1600); }, i * 420); })(i); }, t); later(fireworks, t + 6200); hold9(t + 8400); }],
        ["z1", "Here is <b>Bolt's talking map</b>!", "这是 Bolt 的对话地图！", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap" id="poster"></div>'); mapT(); }],
        ["z2", "Dialogue is the words that somebody says. The twins hold them.", "对话就是说出来的话，引号把它们抱住。", litT("dl")],
        ["z3", "Said Mo tells us who is talking. It stays outside.", "said Mo 告诉我们是谁在说话，放在引号外面。", litT("who")],
        ["z4", "Speaker first: a comma after said, then a capital letter.", "说话的人在前面：said 后面加逗号，再用大写字母。", litT("f1")],
        ["z5", "Speaker last: the comma goes inside.", "说话的人在后面：逗号放在引号里面。", litT("f0")],
        ["z6", "Question mark or exclamation mark: no comma.", "有问号或感叹号：不加逗号。", litT("qe")],
        ["z7", "Now you can make anybody talk, boss! Let's go play!", "老板，现在你能让大家都开口说话了！我们去玩游戏吧！", function () { SFX.chime(); saveAt(0); }]
      ]
    }
  ];
  function litT(k) { return function () { $("pr_" + k).classList.add("lit"); SFX.pop(); }; }
  function mapT() {
    function tw(a, b, s, m) { return '<g transform="translate(' + a + ' -14)">' + twin13("l", s, "") + '</g><g transform="translate(' + b + ' -14)">' + twin13("r", s, "") + "</g>" + (m || ""); }
    function row(k, col, bg, name, zh, svgIn, mean, clue, ex) { return '<div class="prow" id="pr_' + k + '" style="border-color:' + col + ";background:" + bg + '"><div class="pn" style="color:' + col + '">' + name + '<small style="color:#4A5878">' + zh + '</small></div><svg class="ptr" viewBox="-52 -46 104 68">' + svgIn + '</svg><div class="pt"><span><b style="color:' + col + '">' + mean + "</b>" + (clue ? " · " + clue : "") + '</span><span class="tk">' + ex + "</span></div></div>"; }
    $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-52 -186 112 190">' + prof(0, 0, 1) + "</svg>Bolt's TALKING MAP</div>" +
      row("dl", "#C2540A", "#FFF1E0", "Dialogue", "对话", tw(-26, 26, 1.1), "words that somebody says", "inside the twins", "<b>“I am hungry.”</b>") +
      row("who", "#1F5FC4", "#DCE9FF", "The speaker", "说话的人", '<g transform="translate(0 18) scale(.62)">' + fg13("mpm", "Mo", 1) + "</g>", "who is talking", "outside the twins", "<b>said Mo</b>") +
      row("f1", "#1F8F55", "#DFF5E7", "Speaker first", "说话的人在前", tw(10, 38, 0.55) + tt9("said", -36, -6, 16, "#1E2A4A", 700) + '<g transform="translate(-13 -8)">' + com12(0.4) + "</g>", "said + comma", "then a capital letter", "Mo said<b>,</b> “<b>I</b> am hungry.”") +
      row("f0", "#6C4BD8", "#EFE8FF", "Speaker last", "说话的人在后", tw(-40, 6, 0.55, '<g transform="translate(-16 -8)">' + com12(0.4) + "</g>") + tt9("said", 36, -6, 16, "#1E2A4A", 700), "comma inside", "period at the end", "“I am hungry<b>,</b>” said Mo<b>.</b>") +
      row("qe", "#C23A6B", "#FFE0EA", "? and !", "问号和感叹号", '<g transform="translate(-24 -13)">' + ball13("?", 0.85) + '</g><g transform="translate(24 -13)">' + ball13("!", 0.85) + "</g>", "asked, shouted", "no comma", "“Where is the party<b>?</b>” asked the frog."); SFX.ding();
  }
