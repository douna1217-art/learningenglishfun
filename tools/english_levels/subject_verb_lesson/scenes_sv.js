  /* ===================== Level 6 lesson: subject–verb agreement ===================== */
  function board(on) { var b = $("board"); if (b) b.innerHTML = ""; document.body.classList.toggle("withBoard", !!on); }
  function qz(opts, ans, ok, no, after, bad) { return { opts: opts, ans: ans, ok: ok, no: no, after: function (good, lab) { if (good) { SFX.ding(); return (after && after(lab)) || 0; } SFX.buzz(); return (bad && bad(lab)) || 0; } }; }
  function sline(t, y, x) { return '<text id="sline" class="pop" x="' + (x || 330) + '" y="' + (y || 304) + '" text-anchor="middle" font-size="23" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + t + "</text>"; }
  var BL = '<tspan fill="#7A4FD8">____</tspan>';
  function setLine(html) { var s = $("sline"); if (s) s.innerHTML = html; }
  function moHop(on) { var m = $("mo"); if (m) m.firstChild.firstChild.classList.toggle("hopr", on !== false); }
  var GS = function (t) { return '<tspan fill="#16733F" font-weight="800">' + t + "</tspan>"; };
  function pins(list, n, anim) {
    var b = $("board"); board(n > 0); if (!b) return;
    for (var i = 0; i < n; i++) { var r = list[i], e = document.createElement("div"); e.className = "pin" + (anim && i === n - 1 ? " new" : ""); e.style.borderColor = r[2]; e.style.background = r[3]; e.innerHTML = '<div class="pw">' + r[0] + '</div><div class="pr" style="color:' + r[2] + '">' + r[1] + "</div>"; b.appendChild(e); }
    if (anim) SFX.ding();
  }
  var C1 = ["#1F9E5A", "#DDF7E8"], C2 = ["#2F6FD6", "#DCE9FF"], C3 = ["#C23A6B", "#FFE0EA"], C4 = ["#B07A00", "#FFF1C7"], C5 = ["#7A4FD8", "#ECE3FF"];
  function pr(a, b, c) { return [a, b, c[0], c[1]]; }
  var PA = [pr("+ s", "he · she · it", C1), pr("no s", "I · you · we · they", C2)];
  var PB = [pr("+ s", "he · she · it · one noun", C1), pr("no s", "I · you · we · they · nouns with s", C2)];
  var PC = [pr("+ s", "he · she · it · one noun", C1), pr("no s", "I · you · we · they · nouns with s · A and B", C2)];
  var PF = PC.concat([pr("am · is · are", "I am · it is · you, we, they are", C3), pr("has · have", "he, she, it has · I, you, we, they have", C4), pr("was · were", "I, it was · you, we, they were", C5)]);
  function kimHop() { var k = $("kim"); if (k) k.firstChild.classList.add("hopr"); }
  function stars(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="pop">' + [[-40, 0, 1], [0, -16, 1.4], [40, 0, 1]].map(function (p) { return '<path transform="translate(' + p[0] + " " + p[1] + ") scale(" + p[2] + ')" d="M0 -14 l4 9 10 1 -8 7 3 10 -9 -5 -9 5 3 -10 -8 -7 10 -1Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/>'; }).join("") + "</g></g>"; }
  POS.plug = { c: "#B36B00", l: "#FFF1C7", d: "#6B3A00" };

  // a question on the machine: WHO is on the screen, the sentence is on top, the answers are plugs under the machine
  var QS = null;
  function setQ(who, pre, post, opts) {
    QS = { pre: pre, post: post }; rm("sline"); add(sline(pre + BL + post, 46, MMX)); mWho(who); mDoes("?"); lamp();
    setChips(opts.map(function (o) { return [o, "plug"]; }), 256, MMX);
    var s = $("sent"); if (s) s.setAttribute("data-hint", "Tap a word under the machine <small>点机器下面的词</small>");
  }
  // the picked plug flies up into the VERB screen
  function plugFly(lab, back) {
    var s = $("sent"), c = null; if (!s) return;
    Array.prototype.forEach.call(s.children, function (x) { if (x.textContent.replace(/[^A-Za-z']/g, "").toLowerCase() === lab.toLowerCase()) c = x; });
    if (!c) return; var b = c.getBBox();
    c.style.transition = "transform .4s ease-in"; c.style.transform = "translate(" + (MMX + 56 - (b.x + b.width / 2)) + "px," + (171 - (b.y + b.height / 2)) + "px) scale(.7)";
    later(function () { if (back) { c.style.transition = "transform .35s ease-out"; c.style.transform = ""; } else c.style.visibility = "hidden"; }, 450);
  }
  // right: the word goes into the machine, the lamp turns green and the picture moves
  function qm(opts, ans, ok, no, act, verb) {
    return qz(opts, ans, ok, no, function (l) { plugFly(l); later(function () { mDoes(verb || l); setLine(QS.pre + GS(opts[ans]) + QS.post); matchYes(); if (act) act(); }, 450); return 1500; },
      function (l) { plugFly(l, true); later(matchNo, 420); return 1300; });
  }
  // a little sign on top of the picture window (in window space)
  function wsign(id, t, x, y) { wadd('<g id="' + id + '" transform="translate(' + x + " " + y + ')"><g class="pop">' + wtag(t, "#7A4FD8") + "</g></g>"); }
  function flash(id) { var e = $(id); if (!e) return; e.setAttribute("stroke", "#FFD84D"); e.setAttribute("stroke-width", "7"); SFX.pop(); later(function () { e.setAttribute("stroke", "#6B3A00"); e.setAttribute("stroke-width", "4"); }, 1200); }
  function dogs(n, x0, dx, s, dirty) { var h = ""; for (var i = 0; i < n; i++) h += dog("dg" + i, x0 + i * dx, GY - (i % 2) * 6, s) + (dirty ? mud(x0 + i * dx, GY) : ""); return h; }
  function runDogs(n, dx) { for (var i = 0; i < n; i++) moveTo("dg" + i, 560 + i * dx, GY - (i % 2) * 6, null, 1400); }
  function walk2(ids, x2) { ids.forEach(function (id, i) { cls(id, "walking"); var e = $(id); if (e) { e.style.transition = "transform 1800ms linear"; void e.getBoundingClientRect(); e.style.transform = "translate(" + (x2 + i * 50) + "px," + GY + "px) scale(.82)"; } }); later(function () { ids.forEach(function (id) { cls(id, "walking", false); }); }, 1800); }
  function kick(id, ball) { cls(id, "kicking"); SFX.boing(); moveTo(ball, 600, GY - 90, 0, 900); }
  function frogs(n, hop) { var h = ""; for (var i = 0; i < n; i++) h += hop ? moving("hopr", frog(400 + i * 70, GY, 1.1), i * 0.15) : frog(400 + i * 70, GY, 1.1); return h; }
  function birds3() { return bird("b1", 410, GY - 120) + bird("b2", 470, GY - 140) + bird("b3", 530, GY - 115); }

  // the s coin and the No s bin under the machine: the child taps one of them
  var CX = MMX - 70, BX = MMX + 70, CY = 280;
  function coinBin() {
    return '<g id="sent" data-hint="Tap the s coin or No s <small>点 s 金币或 No s</small>">' +
      '<g id="sc"><rect width="0" height="0" style="display:none"/><text style="display:none"></text><g id="scoin" class="mv" style="transform:translate(' + CX + 'px,' + CY + 'px)"><g id="scb"><circle r="26" fill="#FFD84D" stroke="#C99A00" stroke-width="4"/><circle r="19" fill="none" stroke="#E0B400" stroke-width="2.5"/><text y="10" text-anchor="middle" font-size="30" font-weight="900" fill="#6B4E00" style="font-family:Fredoka,sans-serif">s</text></g></g></g>' +
      '<g id="nb"><rect width="0" height="0" style="display:none"/><text style="display:none"></text><g transform="translate(' + BX + " " + CY + ')"><g id="nbb"><path d="M-30 -16 h60 l-6 40 h-48Z" fill="#E5533D" stroke="#9A2A1A" stroke-width="3.5"/><rect x="-34" y="-24" width="68" height="10" rx="4" fill="#B43A26"/><text y="14" text-anchor="middle" font-size="19" font-weight="900" fill="#fff" style="font-family:Fredoka,sans-serif">no s</text></g></g></g></g>';
  }
  function coinShine() { cls("scb", "pop", false); var e = $("scb"); if (e) void e.getBoundingClientRect(); cls("scb", "pop"); SFX.chime && SFX.chime(); }
  function binShine() { cls("nbb", "pop", false); var e = $("nbb"); if (e) void e.getBoundingClientRect(); cls("nbb", "pop"); SFX.pop(); }
  function setS(who, verb, pre) {
    QS = { pre: pre, post: "." }; rm("sline"); add(sline(pre + BL + ".", 46, MMX)); mWho(who); mDoes(verb + "?"); lamp();
    rm("sent"); add(coinBin());
  }
  // s: the coin flies onto the end of the verb; nos: the coin drops into the bin
  function coinGo(l, back) {
    if (l === "s") moveTo("scoin", MMX + 96, 168, 0.55, 450); else moveTo("scoin", BX, CY - 8, 0.3, 450);
    later(function () { if (l !== "s") SFX.pop(); var c = $("scoin"); if (!back && c) c.style.visibility = "hidden"; }, 460);
    if (back) later(function () { var c = $("scoin"); if (c) c.style.visibility = ""; moveTo("scoin", CX, CY, 1, 400); }, 1100);
  }
  function qs(ans, ok, no, verb, act) {
    var right = ans === 0 ? verb + "s" : verb;
    return qz(["s", "nos"], ans, ok, no,
      function (l) { coinGo(l); later(function () { mDoes(ans === 0 ? verb + SY("s") : verb); setLine(QS.pre + GS(right) + "."); matchYes(); if (act) act(); }, 480); return 1600; },
      function (l) { coinGo(l, true); later(function () { mDoes(l === "s" ? verb + SY("s") : verb); matchNo(); }, 480); later(function () { mDoes(verb + "?"); lamp(); }, 1500); return 1500; });
  }

  // be, has/have, was/were: one short sticker per match
  var BE4 = [pr("I <b>am</b>", "I am happy!", C3), pr("You <b>are</b>", "You are funny!", C2), pr("It <b>is</b>", "he · she · it · one", C1), pr("They <b>are</b>", "we · they · more than one", C5)];
  var HV2 = [pr("It <b>has</b>", "he · she · it · one", C1), pr("They <b>have</b>", "I · you · we · they · more than one", C2)];
  var WS2 = [pr("is, am → <b>was</b>", "I · he · she · it · one", C1), pr("are → <b>were</b>", "you · we · they · more than one", C2)];
  // a speech bubble with the word somebody just said (in window space)
  function bub(t, x, y) { var w = t.length * 13 + 26; return '<g transform="translate(' + x + " " + y + ')"><g class="pop"><path d="M-6 14 l-8 18 l20 -16Z" fill="#fff" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/><rect x="' + (-w / 2) + '" y="-20" width="' + w + '" height="37" rx="14" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><path d="M-5 14.5 h10" stroke="#fff" stroke-width="4"/><text y="7" text-anchor="middle" font-size="24" font-weight="700" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + t + "</text></g></g>"; }
  // the two halves of a match light up as they are spoken: WHO on word w1, VERB (and the green lamp) on the nth w2
  function two(key, who, verb, w1, w2, n) { atW(key, w1, function () { mWho(who); SFX.pop(); }); atW(key, w2, function () { mDoes(verb); matchYes(); SFX.ding(); }, n || 1); }

  var S = [
    { // 0 agree means match: Mo's socks, and the Match Machine
      start: function () { stage6("TODAY"); pic("", "home"); board(false); },
      steps: [
        ["a1", "Hello! Today we learn to make words <b>agree</b>. <b>Agree</b> means <b>match</b>.", "你好！今天我们学习让词语“一致”。一致（agree）的意思就是“配对、相配”。", function () { atW("a1", "match", function () { matchYes(); SFX.ding(); }); }],
        ["a2", "Look at my new socks! One is red, and one is blue!", "看我的新袜子！一只是红色的，一只是蓝色的！", function () { lamp(); pic(moS(470, GY, 1.25, false), "home"); SFX.squeak(); later(function () { moHop(); }, 300); }],
        ["a3", "Oh, Mo! Your socks don't match. A good pair matches, like these two red socks.", "哦，Mo！你的袜子不配对。好的一双袜子是相配的，就像这两只红袜子。", function () { moHop(false); pic(sockPair("sp", 470, 170, false), "home"); SFX.boing(); atW("a3", "these", function () { pic(sockPair("sp", 470, 170, true), "home"); SFX.ding(); }); }],
        ["a4", "Words in a sentence must match, too. This is my <b>Match Machine</b>. <b>Who</b> goes here. The <b>verb</b> goes here.", "句子里的词也要配对。这是我的配对机。“谁”放在这里，动词放在这里。", function () { rm("mo"); rm("socks"); atW("a4", "machine", function () { gears(true); SFX.whir && SFX.whir(); later(function () { gears(false); }, 1200); }); atW("a4", "who", function () { flash("mwr"); mWho("Kim"); }); atW("a4", "verb", function () { flash("mdr"); mDoes("jumps"); }); }],
        ["a5", "Green light? They match! Red light? They don't match!", "亮绿灯？配对了！亮红灯？没配对！", function () { atW("a5", "green", function () { matchYes(); SFX.ding(); }); atW("a5", "red", function () { mDoes("jump"); matchNo(); SFX.buzz(); }); }]
      ]
    },
    { // 1 one person: he, she, it + s
      start: function () { stage6("TODAY"); pic(kim(WC), "park"); board(false); },
      steps: [
        ["b1", "When <b>one</b> person does the action, the verb gets an <b>s</b>.", "当一个人做动作时，动词要加 s。", function () { mWho(""); mDoes(""); lamp(); atW("b1", "one", function () { kimHop(); }); }],
        ["b2", "Kim <b>jumps</b>. One girl: jump, plus s. Jumps!", "Kim jumps（Kim 跳）。一个女孩：jump 加 s，变成 jumps！", function () {
          pic(moving("jump", kim(WC)), "park"); mWho("Kim");
          atW("b2", "jump", function () { mDoes("jump"); SFX.pop(); });
          atW("b2", "plus", function () { mDoes("jump" + SY("s")); matchYes(); SFX.ding(); });
        }],
        ["b3", "Kim is a girl, so we can say <b>she</b>. She <b>jumps</b>.", "Kim 是女孩，所以可以说 she（她）。She jumps。", function () { atW("b3", "she", function () { mWho("She"); SFX.pop(); }); atW("b3", "jumps", function () { matchYes(); SFX.ding(); }); }],
        ["b4", "Ben is a boy, so we can say <b>he</b>. He <b>kicks</b> the ball.", "Ben 是男孩，所以可以说 he（他）。He kicks the ball（他踢球）。", function () {
          pic(ben(430) + ball("bl", 466, GY - 11), "park"); mWho("Ben"); mDoes(""); lamp();
          atW("b4", "he", function () { mWho("He"); SFX.pop(); });
          atW("b4", "kicks", function () { kick("ben", "bl"); mDoes("kick" + SY("s")); matchYes(); SFX.ding(); });
        }],
        ["b5", "The dog is one animal, so we can say <b>it</b>. It <b>runs</b>.", "这只狗是一只动物，所以可以说 it（它）。It runs（它跑）。", function () {
          pic(dog("dg0", 390, GY, 0.85), "park"); mWho("The dog"); mDoes(""); lamp();
          atW("b5", "it", function () { mWho("It"); SFX.pop(); });
          atW("b5", "runs", function () { moveTo("dg0", 550, GY, 0.85, 1300); mDoes("run" + SY("s")); matchYes(); SFX.ding(); });
        }],
        ["b6", "<b>He</b>, <b>she</b>, <b>it</b>: the verb gets an <b>s</b>!", "he、she、it：动词加 s！", function () { atW("b6", "verb", function () { pins(PA, 1, true); }); }],
        ["bq1", "<b>Your turn!</b> Ben ____ the ball.", "轮到你了！Ben ____ the ball。", function () { pins(PA, 1); pic(ben(430) + ball("bl", 466, GY - 11), "park"); setQ("Ben", "Ben ", " the ball.", ["kick", "kicks"]); },
          qm(["kick", "kicks"], 1, ["bq1ok", "Yes! Ben is one boy. Ben <b>kicks</b> the ball.", "对！Ben 是一个男孩。Ben kicks the ball。"],
            ["bq1no", "There is only one boy, so the verb gets an s. Try again!", "只有一个男孩，所以动词要加 s。再试一次！"], function () { kick("ben", "bl"); }, "kick" + SY("s"))]
      ]
    },
    { // 2 I, you, we, they: no s
      start: function () { stage6("TODAY"); pic(kim(430) + mia(510), "park"); pins(PA, 1); },
      steps: [
        ["c1", "Sometimes the verb has <b>no s</b>. Four little words do that: <b>I</b>. <b>You</b>. <b>We</b>. <b>They</b>.", "有时候，动词不加 s。有四个小词是这样的：I、you、we、they。", function () {
          pins(PA, 1); mDoes(""); lamp();
          ["I", "you", "we", "they"].forEach(function (w) { atW("c1", w.toLowerCase(), function () { mWho(w === "I" ? "I" : w.charAt(0).toUpperCase() + w.slice(1)); SFX.pop(); }); });
        }],
        ["c2", "Kim and Mia are two girls, so we can say <b>they</b>. They <b>jump</b>. No s!", "Kim 和 Mia 是两个女孩，所以可以说 they（她们）。They jump。不加 s！", function () {
          mWho("Kim and Mia"); mDoes(""); lamp();
          atW("c2", "they", function () { mWho("They"); SFX.pop(); });
          atW("c2", "jump", function () { pic(moving("jump", kim(430)) + moving("jump", mia(510), 0.3), "park"); mDoes("jump"); matchYes(); SFX.ding(); });
        }],
        ["c3", "I <b>jump</b>. You <b>jump</b>. We <b>jump</b>. They <b>jump</b>.", "I jump. You jump. We jump. They jump.", function () {
          [["i", "I"], ["you", "You"], ["we", "We"], ["they", "They"]].forEach(function (p) { atW("c3", p[0], function () { mWho(p[1]); mDoes("jump"); matchYes(); SFX.pop(); }); });
        }],
        ["c4", "<b>I</b>, <b>you</b>, <b>we</b>, <b>they</b>: <b>no s</b>!", "I、you、we、they：不加 s！", function () { atW("c4", "no", function () { pins(PA, 2, true); }); }],
        ["cq1", "<b>Your turn!</b> We ____ to school.", "轮到你了！We ____ to school。", function () { pins(PA, 2); pic(kim(380) + mia(420) + school(545), "park"); setQ("We", "We ", " to school.", ["walks", "walk"]); },
          qm(["walks", "walk"], 1, ["cq1ok", "Yes! <b>We walk</b> to school. No s!", "对！We walk to school。不加 s！"],
            ["cq1no", "Look at the first word: we. We means more than one person, so there is no s. Try again!", "看第一个词：we。we 表示不止一个人，所以不加 s。再试一次！"], function () { walk2(["kim", "mia"], 455); })]
      ]
    },
    { // 3 one noun: + s
      start: function () { stage6("TODAY"); pic(dog("dg0", 390, GY, 0.85), "park"); pins(PA, 2); },
      steps: [
        ["d1", "Now look at nouns. Here is <b>one</b> dog. <b>It</b> runs. The dog <b>runs</b>. Add an s!", "现在看名词。这里有一只狗。It runs。The dog runs。加 s！", function () {
          pins(PA, 2); mWho(""); mDoes(""); lamp();
          atW("d1", "it", function () { mWho("It"); SFX.pop(); });
          atW("d1", "dog", function () { mWho("The dog"); SFX.pop(); }, 2);
          atW("d1", "runs", function () { moveTo("dg0", 550, GY, 0.85, 1300); mDoes("run" + SY("s")); matchYes(); SFX.ding(); });
          atW("d1", "add", function () { pins(PB, 1, true); });
        }],
        ["dq1", "<b>Your turn!</b> The bird ____.", "轮到你了！The bird ____。", function () { pins(PB, 1); pic(tree(520) + bird("bd", 500, GY - 128), "park"); setQ("The bird", "The bird ", ".", ["sings", "sing"]); },
          qm(["sings", "sing"], 0, ["dq1ok", "Yes! There is one bird. The bird <b>sings</b>.", "对！只有一只鸟。The bird sings。"],
            ["dq1no", "Count the birds. There is only one, so the verb gets an s. Try again!", "数一数鸟。只有一只，所以动词要加 s。再试一次！"], function () { wadd(notes()); SFX.tweet && SFX.tweet(); }, "sing" + SY("s"))]
      ]
    },
    { // 4 a noun with s: no s on the verb
      start: function () { stage6("TODAY"); pic(dogs(3, 384, 56, 0.62), "park"); pins(PB, 1); },
      steps: [
        ["e1", "Now there are <b>three</b> dogs. The noun has the s: dogs. <b>They</b> run. The dogs <b>run</b>. No s on the verb!", "现在有三只狗。名词有 s：dogs。They run。The dogs run。动词不加 s！", function () {
          pins(PB, 1); mWho(""); mDoes(""); lamp();
          atW("e1", "three", function () { [0, 1, 2].forEach(function (i) { later(function () { wsign("n" + i, String(i + 1), 384 + i * 56, GY - 70); SFX.pop(); }, i * 300); }); });
          atW("e1", "dogs", function () { rm("n0"); rm("n1"); rm("n2"); mWho("The dog" + SY("s")); SFX.pop(); }, 2);
          atW("e1", "they", function () { mWho("They"); }); atW("e1", "dogs", function () { mWho("The dog" + SY("s")); }, 3);
          atW("e1", "run", function () { runDogs(3, -56); mDoes("run"); matchYes(); SFX.ding(); });
        }],
        ["e2", "See? The s can only go in one place. The dog <b>runs</b>. The dogs <b>run</b>.", "看到了吗？s 只能待在一个地方。The dog runs，The dogs run。", function () {
          atW("e2", "dog", function () { pic(dog("dg0", 470, GY, 0.85), "park"); mWho("The dog"); mDoes("run" + SY("s")); matchYes(); });
          atW("e2", "dogs", function () { sHop("d"); later(function () { mDoes("run"); mWho("The dog" + SY("s")); pic(dogs(3, 384, 56, 0.62), "park"); matchYes(); }, 1100); });
          atW("e2", "run", function () { pins(PB, 2, true); }, 1, 1200);
        }],
        ["eq1", "<b>Your turn!</b> The cats ____.", "轮到你了！The cats ____。", function () { pins(PB, 2); pic(kitten("kt1", 430, GY, 0.9) + kitten("kt2", 515, GY, 0.9) + zzz(445, GY - 70) + zzz(530, GY - 70), "home"); setQ("The cats", "The cats ", ".", ["sleep", "sleeps"]); },
          qm(["sleep", "sleeps"], 0, ["eq1ok", "Yes! Two cats: more than one. The cats <b>sleep</b>.", "对！两只猫：不止一只。The cats sleep。"],
            ["eq1no", "Look: cats ends in s. That means more than one cat. More than one: the verb has no s. Try again!", "看：cats 结尾有 s，表示不止一只猫。不止一个：动词不加 s。再试一次！"], null)]
      ]
    },
    { // 5 A and B: more than one, no s
      start: function () { stage6("TODAY"); pic(kim(430) + mia(510), "party"); pins(PB, 2); },
      steps: [
        ["f1", "What about <b>Kim and Mia</b>? One girl <b>and</b> one girl make two. Two is more than one!", "Kim and Mia 呢？一个女孩加一个女孩，就是两个。两个就是不止一个！", function () {
          pins(PB, 2); mWho("Kim and Mia"); mDoes(""); lamp();
          atW("f1", "one", function () { wsign("n0", "1", 430, GY - 130); SFX.pop(); });
          atW("f1", "one", function () { wsign("n1", "1", 510, GY - 130); SFX.pop(); }, 2);
          atW("f1", "two", function () { rm("n0"); rm("n1"); wsign("n2", "1 + 1 = 2", 470, 70); SFX.ding(); });
        }],
        ["f2", "Kim and Mia <b>dance</b>. No s! <b>And</b> means more than one.", "Kim and Mia dance。不加 s！and 表示不止一个。", function () {
          atW("f2", "dance", function () { pic(moving("dnc", kim(430)) + moving("dnc", mia(510), 0.2) + notes(), "party"); mDoes("dance"); matchYes(); SFX.ding(); });
          atW("f2", "means", function () { pins(PC, 2, true); });
        }],
        ["fq1", "<b>Your turn!</b> Ben and Mia ____.", "轮到你了！Ben and Mia ____。", function () { pins(PC, 2); pic(kid("ben", 430, GY + 30, 0.82, BEN) + kid("mia", 510, GY + 30, 0.82, MIA) + water(), "pool"); setQ("Ben and Mia", "Ben and Mia ", ".", ["swims", "swim"]); },
          qm(["swims", "swim"], 1, ["fq1ok", "Yes! Ben and Mia are two children. Ben and Mia <b>swim</b>.", "对！Ben 和 Mia 是两个孩子。Ben and Mia swim。"],
            ["fq1no", "Ben and Mia: one and one make two. More than one: no s. Try again!", "Ben and Mia：一个加一个就是两个。不止一个：不加 s。再试一次！"], function () { SFX.splash && SFX.splash(); moveTo("ben", 460, GY + 30, 0.82, 1500); moveTo("mia", 545, GY + 30, 0.82, 1500); })],
        ["fs0", "<b>Quick game!</b> Mo has an <b>s coin</b>. Does the verb need an s? Tap the <b>s coin</b>, or tap <b>No s</b>.", "快速小游戏！Mo 有一枚 s 金币。动词需要 s 吗？点 s 金币，或者点 No s。", function () { pins(PC, 2); rm("sent"); rm("sline"); add(moS(MOX, MOY, 0.55, false)); pic("", "park"); mWho(""); mDoes(""); lamp(); add(coinBin()); atW("fs0", "coin", function () { coinShine(); }); atW("fs0", "no", function () { binShine(); }); }],
        ["fs1", "One dog ____. Does <b>run</b> need an s?", "One dog ____。run 需要加 s 吗？", function () { pic(dog("dg0", 400, GY, 0.85), "park"); setS("One dog", "run", "One dog "); },
          qs(0, ["fs1ok", "Yes! There is one dog. One dog <b>runs</b>.", "对！只有一只狗。One dog runs。"],
            ["fs1no", "There is only one dog, so the verb gets an s. Try again!", "只有一只狗，所以动词要加 s。再试一次！"], "run", function () { moveTo("dg0", 550, GY, 0.85, 1300); })],
        ["fs2", "Two dogs ____. Does <b>run</b> need an s?", "Two dogs ____。run 需要加 s 吗？", function () { pic(dogs(2, 400, 80, 0.7), "park"); setS("Two dog" + SY("s"), "run", "Two dogs "); },
          qs(1, ["fs2ok", "Yes! Two dogs: more than one. Two dogs <b>run</b>. No s!", "对！两只狗：不止一只。Two dogs run。不加 s！"],
            ["fs2no", "Count the dogs: one, two. More than one: no s. Try again!", "数一数狗：一、二。不止一个：不加 s。再试一次！"], "run", function () { runDogs(2, -80); })],
        ["fs3", "Kim and Mia ____. Does <b>jump</b> need an s?", "Kim and Mia ____。jump 需要加 s 吗？", function () { pic(kim(430) + mia(510), "park"); setS("Kim and Mia", "jump", "Kim and Mia "); },
          qs(1, ["fs3ok", "Yes! Kim and Mia are two girls. Kim and Mia <b>jump</b>. No s!", "对！Kim 和 Mia 是两个女孩。Kim and Mia jump。不加 s！"],
            ["fs3no", "Kim and Mia: one girl and one girl make two. More than one: no s. Try again!", "Kim and Mia：一个女孩加一个女孩是两个。不止一个：不加 s。再试一次！"], "jump", function () { pic(moving("jump", kim(430)) + moving("jump", mia(510), 0.3), "park"); })],
        ["fs4", "Kim ____. Does <b>jump</b> need an s?", "Kim ____。jump 需要加 s 吗？", function () { pic(kim(WC), "park"); setS("Kim", "jump", "Kim "); },
          qs(0, ["fs4ok", "Yes! Kim is one girl. Kim <b>jumps</b>. You are a match master!", "对！Kim 是一个女孩。Kim jumps。你是配对小能手！"],
            ["fs4no", "Kim is only one girl, so the verb gets an s. Try again!", "Kim 只是一个女孩，所以动词要加 s。再试一次！"], "jump", function () { pic(moving("jump", kim(WC)), "park"); moHop(); wadd(stars(470, 104)); })]
      ]
    },
    { // 6a be: I am, you are
      start: function () { stage6("TODAY"); pic("", "park"); board(false); },
      steps: [
        ["g1", "Now, three special verbs: <b>am</b>, <b>is</b>, and <b>are</b>. Let's meet them one at a time.", "现在来认识三个特别的动词：am、is 和 are。我们一个一个来学。", function () {
          board(false); mWho(""); mDoes(""); lamp();
          [["am", 400], ["is", 470], ["are", 540]].forEach(function (p, i) { atW("g1", p[0], function () { wsign("w" + i, p[0], p[1], 130); SFX.pop(); }); });
        }],
        ["g2m", "I am happy!", "我很开心！", function () { pic(mo(480, GY, 1) + bub("I", 408, 120), "park"); mWho(""); mDoes(""); lamp(); later(function () { moHop(); }, 200); atW("g2m", "happy", function () { wadd(hearts(480, 110)); }); }],
        ["g2", "Mo says <b>I</b>. The verb after I is <b>am</b>. I am.", "Mo 说的是 I（我）。I 后面用 am：I am。", function () { moHop(false); two("g2", "I", "am", "i", "am"); atW("g2", "am", function () { pins(BE4, 1, true); }, 2); }],
        ["g3a", "You are funny, Mo!", "Mo，你真好玩！", function () { pins(BE4, 1); pic(kim(415) + mo(530, GY, 0.95) + bub("You", 478, 108), "park"); mWho(""); mDoes(""); lamp(); atW("g3a", "funny", function () { moHop(); }); }],
        ["g3", "Kim talks to Mo, so Kim says <b>you</b>. The verb after you is <b>are</b>. You are.", "Kim 在对 Mo 说话，所以说 you（你）。you 后面用 are：You are。", function () { moHop(false); two("g3", "You", "are", "you", "are"); atW("g3", "are", function () { pins(BE4, 2, true); }, 2); }],
        ["gq2", "<b>Your turn!</b> I ____ a mouse.", "轮到你了！I ____ a mouse。", function () { pins(BE4, 2); pic(mo(480, GY, 1) + bub("I", 408, 120), "home"); setQ("I", "I ", " a mouse.", ["are", "am"]); },
          qm(["are", "am"], 1, ["gq2ok", "Yes! I <b>am</b> a mouse.", "对！I am a mouse。"], ["gq2no", "Mo says I. Remember: I am happy! Try again!", "Mo 说的是 I。想一想：I am happy! 再试一次！"], function () { moHop(); })],
        ["gq3", "<b>Your turn!</b> You ____ a good dog!", "轮到你了！You ____ a good dog!", function () { rm("sent"); pic(kim(415) + dog("dg0", 520, GY, 0.85) + bub("You", 478, 108), "park"); setQ("You", "You ", " a good dog!", ["are", "am"]); },
          qm(["are", "am"], 0, ["gq3ok", "Yes! You <b>are</b> a good dog!", "对！You are a good dog!"], ["gq3no", "Kim talks to the dog and says you. Remember: You are funny! Try again!", "Kim 在对小狗说话，说的是 you。想一想：You are funny! 再试一次！"], function () { pic(kim(415) + moving("hopr", dog("dg0", 520, GY, 0.85)) + bub("You", 478, 108), "park"); })]
      ]
    },
    { // 6b be: he, she, it, one noun is
      start: function () { stage6("TODAY"); pic(ben(470), "park"); pins(BE4, 2); },
      steps: [
        ["g4", "This is Ben. Ben is happy. <b>He is</b> happy.", "这是 Ben。Ben 很开心。He is happy。", function () { rm("sent"); rm("sline"); pins(BE4, 2); mWho(""); mDoes(""); lamp(); pic(moving("hopr", ben(470)), "park"); two("g4", "He", "is", "he", "is", 3); }],
        ["g5", "This is Mia. Mia is sad. <b>She is</b> sad.", "这是 Mia。Mia 很难过。She is sad。", function () { pic(mia(470, { sad: 1 }), "park"); mWho(""); mDoes(""); lamp(); two("g5", "She", "is", "she", "is", 3); }],
        ["g6", "Look at the cake. The cake is big. <b>It is</b> big!", "看这个蛋糕。The cake is big。It is big!", function () { pic(bigCake(470), "party"); mWho(""); mDoes(""); lamp(); atW("g6", "cake", function () { mWho("The cake"); }, 2); two("g6", "It", "is", "it", "is", 2); }],
        ["g7", "<b>He is</b>. <b>She is</b>. <b>It is</b>. Only one? Say <b>is</b>!", "He is. She is. It is. 只有一个？就用 is！", function () { ["he", "she", "it"].forEach(function (w, i) { atW("g7", w, function () { mWho(w.charAt(0).toUpperCase() + w.slice(1)); mDoes("is"); matchYes(); SFX.pop(); pic([moving("hopr", ben(470)), mia(470, { sad: 1 }), bigCake(470)][i], i === 2 ? "party" : "park"); }); }); atW("g7", "only", function () { pins(BE4, 3, true); }); }],
        ["gq4", "<b>Your turn!</b> The frog ____ green.", "轮到你了！The frog ____ green。", function () { pins(BE4, 3); pic(frog(470, GY, 1.7), "park"); setQ("The frog", "The frog ", " green.", ["am", "is", "are"]); },
          qm(["am", "is", "are"], 1, ["gq4ok", "Yes! There is one frog. The frog <b>is</b> green.", "对！只有一只青蛙。The frog is green。"], ["gq4no", "Count the frogs. There is only one. Think of the cake: The cake is big. Try again!", "数一数青蛙，只有一只。想一想蛋糕：The cake is big。再试一次！"], function () { pic(moving("hopr", frog(470, GY, 1.7)), "park"); })]
      ]
    },
    { // 6c be: we are, they are, more than one are
      start: function () { stage6("TODAY"); pic(kim(430) + mia(520), "park"); pins(BE4, 3); },
      steps: [
        ["g8a", "We are wet!", "我们湿透了！", function () { rm("sent"); rm("sline"); pins(BE4, 3); mWho(""); mDoes(""); lamp(); pic(kim(430) + mia(520) + bub("We", 475, 108) + drops(400, 120) + drops(470, 160) + drops(550, 125), "park"); SFX.splash && SFX.splash(); }],
        ["g8", "Kim says <b>we</b>: Kim and Mia. The verb after we is <b>are</b>. We are.", "Kim 说的是 we（我们）：Kim 和 Mia。we 后面用 are：We are。", function () { two("g8", "We", "are", "we", "are"); }],
        ["g9", "Look at the ducks. The ducks are wet, too. <b>They are</b> wet.", "看这些鸭子。The ducks are wet。They are wet。", function () { pic(duck(410, GY - 10, 1.1) + duck(470, GY - 2, 1.1) + duck(530, GY - 12, 1.1) + drops(410, GY - 70) + drops(470, GY - 64) + drops(530, GY - 74), "pool"); mWho(""); mDoes(""); lamp(); atW("g9", "ducks", function () { mWho("The duck" + SY("s")); }, 2); two("g9", "They", "are", "they", "are", 2); }],
        ["g10", "<b>We are</b>. <b>They are</b>. More than one? Say <b>are</b>!", "We are. They are. 不止一个？就用 are！", function () { ["we", "they"].forEach(function (w, i) { atW("g10", w, function () { pic(i ? duck(410, GY - 10, 1.1) + duck(470, GY - 2, 1.1) + duck(530, GY - 12, 1.1) + drops(410, GY - 70) + drops(470, GY - 64) + drops(530, GY - 74) : kim(430) + mia(520) + bub("We", 475, 108) + drops(400, 120) + drops(550, 125), i ? "pool" : "park"); mWho(w.charAt(0).toUpperCase() + w.slice(1)); mDoes("are"); matchYes(); SFX.pop(); }); }); atW("g10", "more", function () { pins(BE4, 4, true); }); }],
        ["gq1", "<b>Your turn!</b> The apples ____ red.", "轮到你了！The apples ____ red。", function () { pins(BE4, 4); pic(table(470) + apple(434, GY - 63) + apple(458, GY - 63) + apple(482, GY - 63) + apple(506, GY - 63), "home"); setQ("The apples", "The apples ", " red.", ["is", "am", "are"]); },
          qm(["is", "am", "are"], 2, ["gq1ok", "Yes! There are four apples. The apples <b>are</b> red.", "对！有四个苹果。The apples are red。"],
            ["gq1no", "Count the apples: one, two, three, four. That is more than one. Try again!", "数一数苹果：一、二、三、四。不止一个。再试一次！"], null)]
      ]
    },
    { // 7a has
      start: function () { stage6("TODAY"); pic(kim(430) + kite(520, 96, 448, GY - 56), "park"); board(false); },
      steps: [
        ["h1", "Kim has a kite. <b>She has</b> a kite.", "Kim 有一只风筝。She has a kite。", function () { rm("sent"); rm("sline"); board(false); mWho(""); mDoes(""); lamp(); pic(kim(430) + kite(520, 96, 448, GY - 56), "park"); atW("h1", "kim", function () { mWho("Kim"); }); two("h1", "She", "has", "she", "has", 2); }],
        ["h2", "Ben has a ball. <b>He has</b> a ball.", "Ben 有一个球。He has a ball。", function () { pic(ben(450) + ball("bl", 486, GY - 11), "park"); mWho("Ben"); mDoes(""); lamp(); two("h2", "He", "has", "he", "has", 2); }],
        ["h3", "Only one? Say <b>has</b>!", "只有一个？就用 has！", function () { atW("h3", "has", function () { pins(HV2, 1, true); matchYes(); }); }],
        ["hq1", "<b>Your turn!</b> The frog ____ a hat.", "轮到你了！The frog ____ a hat。", function () { pins(HV2, 1); pic(frog(470, GY, 1.7, true), "park"); setQ("The frog", "The frog ", " a hat.", ["have", "has"]); },
          qm(["have", "has"], 1, ["hq1ok", "Yes! There is one frog. The frog <b>has</b> a hat.", "对！只有一只青蛙。The frog has a hat。"],
            ["hq1no", "There is only one frog. Think of Kim: Kim has a kite. Try again!", "只有一只青蛙。想一想 Kim：Kim has a kite。再试一次！"], function () { pic(moving("hopr", frog(470, GY, 1.7, true)), "park"); })]
      ]
    },
    { // 7b have
      start: function () { stage6("TODAY"); pic(mo(480, GY, 1), "home"); pins(HV2, 1); },
      steps: [
        ["h4m", "I have an apple!", "我有一个苹果！", function () { rm("sent"); rm("sline"); pins(HV2, 1); mWho(""); mDoes(""); lamp(); pic(mo(480, GY, 1) + apple(526, GY - 36) + bub("I", 408, 120), "home"); }],
        ["h4", "Mo says I. The verb after I is <b>have</b>. I have.", "Mo 说的是 I。I 后面用 have：I have。", function () { two("h4", "I", "have", "i", "have"); }],
        ["h5a", "You have an apple, Mo!", "Mo，你有一个苹果！", function () { pic(kim(415) + mo(520, GY, 0.95) + apple(564, GY - 34) + bub("You", 474, 108), "home"); mWho(""); mDoes(""); lamp(); atW("h5a", "have", function () { mWho("You"); mDoes("have"); matchYes(); SFX.ding(); }); }],
        ["h6a", "We have a kite!", "我们有一只风筝！", function () { pic(kim(410) + mia(490) + kite(550, 90, 505, GY - 56) + bub("We", 440, 104), "park"); mWho(""); mDoes(""); lamp(); atW("h6a", "have", function () { mWho("We"); mDoes("have"); matchYes(); SFX.ding(); }); }],
        ["h7", "<b>I have</b>. <b>You have</b>. <b>We have</b>. <b>They have</b>.", "I have. You have. We have. They have.", function () { [["i", "I"], ["you", "You"], ["we", "We"], ["they", "They"]].forEach(function (p, i) { atW("h7", p[0], function () { pic([mo(480, GY, 1) + apple(526, GY - 36) + bub("I", 408, 120), kim(415) + mo(520, GY, 0.95) + apple(564, GY - 34) + bub("You", 474, 108), kim(410) + mia(490) + kite(550, 90, 505, GY - 56) + bub("We", 440, 104), dogs(2, 400, 70, 0.7) + ball("bl", 530, GY - 11)][i], i < 2 ? "home" : "park"); mWho(p[1]); mDoes("have"); matchYes(); SFX.pop(); }); }); atW("h7", "they", function () { pins(HV2, 2, true); }, 1, 900); }],
        ["hq2", "<b>Your turn!</b> The dogs ____ a ball.", "轮到你了！The dogs ____ a ball。", function () { pins(HV2, 2); pic(dogs(2, 400, 70, 0.7) + ball("bl", 530, GY - 11), "park"); setQ("The dogs", "The dogs ", " a ball.", ["have", "has"]); },
          qm(["have", "has"], 0, ["hq2ok", "Yes! There are two dogs. The dogs <b>have</b> a ball.", "对！有两只狗。The dogs have a ball。"],
            ["hq2no", "Count the dogs: one, two. That is more than one. Try again!", "数一数狗：一、二。不止一只。再试一次！"], function () { SFX.boing(); moveTo("bl", 530, GY - 60, 0, 500); later(function () { moveTo("bl", 530, GY - 11, 0, 400); }, 520); })]
      ]
    },
    { // 8 was, were (yesterday)
      start: function () { stage6("YESTERDAY", true); pic(dog("dg0", 470, GY, 0.9) + mud(470, GY), "park"); board(false); },
      steps: [
        ["i1", "Now, <b>yesterday</b>! For yesterday, <b>is</b> changes to <b>was</b>.", "现在说昨天！说昨天的事，is 要变成 was。", function () { rm("sent"); rm("sline"); board(false); mWho(""); mDoes(""); lamp(); atW("i1", "is", function () { mDoes("is"); SFX.pop(); }); atW("i1", "was", function () { mDoes("was"); SFX.whoosh(); }); }],
        ["i2", "Yesterday the dog <b>was</b> dirty.", "昨天那只狗很脏：the dog was dirty。", function () { mDoes(""); two("i2", "The dog", "was", "dog", "was"); }],
        ["i3m", "Yesterday I was sad.", "昨天我很难过。", function () { pic(mo(480, GY, 1) + '<path class="tear" d="M489 ' + (GY - 60) + ' q-4 8 0 11 q4 -3 0 -11Z" fill="#4FA3E8"/>' + bub("I", 408, 120), "home"); mWho(""); mDoes(""); lamp(); }],
        ["i3", "<b>Am</b> changes to <b>was</b>, too. I was.", "am 也变成 was：I was。", function () { mWho("I"); atW("i3", "am", function () { mDoes("am"); SFX.pop(); }); atW("i3", "was", function () { mDoes("was"); matchYes(); SFX.ding(); }); atW("i3", "was", function () { pins(WS2, 1, true); }, 2); }],
        ["iq2", "<b>Your turn!</b> Yesterday Mia ____ at the park.", "轮到你了！Yesterday Mia ____ at the park。", function () { pins(WS2, 1); pic(mia(470), "park"); setQ("Mia", "Yesterday Mia ", " at the park.", ["is", "was"]); },
          qm(["is", "was"], 1, ["iq2ok", "Yes! Yesterday Mia <b>was</b> at the park.", "对！Yesterday Mia was at the park。"], ["iq2no", "Look at the first word: yesterday. Is tells about today. Try again!", "看第一个词：yesterday（昨天）。is 说的是今天。再试一次！"], null)],
        ["i4", "What about <b>are</b>? For yesterday, <b>are</b> changes to <b>were</b>.", "那 are 呢？说昨天的事，are 要变成 were。", function () { rm("sent"); rm("sline"); pins(WS2, 1); pic(dogs(3, 384, 56, 0.62, true), "park"); mWho(""); mDoes(""); lamp(); atW("i4", "are", function () { mDoes("are"); SFX.pop(); }); atW("i4", "were", function () { mDoes("were"); SFX.whoosh(); }); }],
        ["i5", "Yesterday the dogs <b>were</b> dirty.", "昨天那些狗很脏：the dogs were dirty。", function () { mDoes(""); two("i5", "The dog" + SY("s"), "were", "dogs", "were"); }],
        ["i6a", "Yesterday you were sad, Mo.", "Mo，昨天你很难过。", function () { pic(kim(415) + mo(530, GY, 0.95) + bub("You", 478, 108), "home"); mWho(""); mDoes(""); lamp(); atW("i6a", "were", function () { mWho("You"); mDoes("were"); matchYes(); SFX.ding(); }); }],
        ["i7", "<b>You were</b>. <b>We were</b>. <b>They were</b>.", "You were. We were. They were.", function () { ["you", "we", "they"].forEach(function (w, i) { atW("i7", w, function () { pic([kim(415) + mo(530, GY, 0.95) + bub("You", 478, 108), kim(430) + mia(510) + bub("We", 470, 104), dogs(3, 384, 56, 0.62, true)][i], i ? "park" : "home"); mWho(w.charAt(0).toUpperCase() + w.slice(1)); mDoes("were"); matchYes(); SFX.pop(); }); }); atW("i7", "they", function () { pins(WS2, 2, true); }, 1, 900); }],
        ["iq1", "<b>Your turn!</b> Yesterday we ____ at the park.", "轮到你了！Yesterday we ____ at the park。", function () { pins(WS2, 2); pic(kim(430) + mia(510) + bub("We", 470, 104), "park"); setQ("We", "Yesterday we ", " at the park.", ["were", "was"]); },
          qm(["were", "was"], 0, ["iq1ok", "Yes! Yesterday we <b>were</b> at the park.", "对！Yesterday we were at the park。"],
            ["iq1no", "Kim says we. We means more than one person. Try again!", "Kim 说的是 we。we 表示不止一个人。再试一次！"], function () { kimHop(); })]
      ]
    },
    { // 9 everything mixed, and Mo's socks match
      start: function () { stage6("TODAY"); pic(frogs(3), "park"); pins(PF, 5); },
      steps: [
        ["kq1", "<b>Mix it up!</b> The frogs ____.", "混合练习！The frogs ____。", function () { pins(PF, 5); pic(frogs(3), "park"); setQ("The frogs", "The frogs ", ".", ["hops", "hop"]); },
          qm(["hops", "hop"], 1, ["kq1ok", "Yes! Three frogs: more than one. The frogs <b>hop</b>.", "对！三只青蛙：不止一只。The frogs hop。"],
            ["kq1no", "Look at the picture. How many frogs? More than one: no s. Try again!", "看图。有几只青蛙？不止一个：不加 s。再试一次！"], function () { pic(frogs(3, true), "park"); })],
        ["kq2", "Ben ____ happy.", "Ben ____ happy。", function () { rm("sent"); pic(ben(470) + stars(470, 70), "park"); setQ("Ben", "Ben ", " happy.", ["are", "is", "am"]); },
          qm(["are", "is", "am"], 1, ["kq2ok", "Yes! Ben <b>is</b> happy.", "对！Ben is happy。"],
            ["kq2no", "Count the boys. There is only one: Ben. Try again!", "数一数男孩，只有一个：Ben。再试一次！"], function () { var b = $("ben"); if (b) b.firstChild.classList.add("hopr"); })],
        ["kq3", "Mia ____ a cat.", "Mia ____ a cat。", function () { rm("sent"); pic(mia(440) + kitten("kt1", 515, GY, 0.9), "home"); setQ("Mia", "Mia ", " a cat.", ["has", "have"]); },
          qm(["has", "have"], 0, ["kq3ok", "Yes! Mia <b>has</b> a cat.", "对！Mia has a cat。"],
            ["kq3no", "Count the girls. There is only one: Mia. Try again!", "数一数女孩，只有一个：Mia。再试一次！"], function () { SFX.meow && SFX.meow(); })],
        ["kq4", "Yesterday the birds ____ wet.", "Yesterday the birds ____ wet。", function () { stage6("YESTERDAY", true); pins(PF, 5); pic(birds3() + drops(410, GY - 90) + drops(470, GY - 110) + drops(530, GY - 85), "park"); setQ("The birds", "Yesterday the birds ", " wet.", ["was", "were"]); },
          qm(["was", "were"], 1, ["kq4ok", "Yes! Three birds: more than one. Yesterday the birds <b>were</b> wet.", "对！三只鸟：不止一只。Yesterday the birds were wet。"],
            ["kq4no", "How many birds? More than one bird. Try again!", "有几只鸟？不止一只鸟。再试一次！"], null)],
        ["k1", "Look, Professor Bolt! Now my socks match! Red and red!", "看，Bolt 教授！现在我的袜子配对了！红配红！", function () { stage6("TODAY"); pins(PF, 5); pic(moS(470, GY, 1.25, true), "home"); later(function () { moHop(); matchYes(); SFX.ding(); }, 300); }],
        ["k2", "Well done, Mo! And well done, you! Now your words match, too.", "做得好，Mo！你也做得好！现在你的词语也会配对了。", function () { atW("k2", "match", function () { add(stars(MMX, 60)); matchYes(); SFX.ding(); }); }]
      ]
    },
    { // 10 the match map poster
      start: function () { document.body.classList.add("posterMode"); show('<div class="poster" id="poster"></div>'); },
      steps: [
        ["z1", "Here is your <b>match map</b>!", "这是你的配对地图！", function () {
          var Z = [
            ["o", "ONE", C1, "one person or thing", "he · she · it · one noun", "verb + s: The dog <b>runs</b>."],
            ["m", "MORE THAN ONE", C2, "more than one, or I and you", "I · you · we · they · nouns with s · A and B", "no s: The dogs <b>run</b>."],
            ["b", "am · is · are", C3, "the verb be", "I → am · he, she, it, one → is · you, we, they → are", "The ducks <b>are</b> wet."],
            ["h", "has · have", C4, "to own something", "he, she, it → has · I, you, we, they → have", "Kim <b>has</b> a kite."],
            ["w", "was · were", C5, "be, yesterday", "I, he, she, it, one → was · you, we, they → were", "Yesterday we <b>were</b> at the park."]
          ];
          $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-60 -186 120 190">' + prof(0, 0, 1) + "</svg>🔗 Bolt's MATCH MAP</div>" + Z.map(function (z) {
            return '<div class="prow" id="pr_' + z[0] + '" style="border-color:' + z[2][0] + ";background:" + z[2][1] + '"><div class="pn" style="color:' + z[2][0] + '">' + z[1] + '<small style="color:#4A5878;font-weight:700">' + z[3] + '</small></div><div class="pt"><span><b style="color:' + z[2][0] + '">' + z[4] + '</b></span><span class="tk">' + z[5] + "</span></div></div>";
          }).join("");
          SFX.ding();
        }],
        ["z2", "<b>One</b> person or thing: he, she, it, or one noun. The verb gets an s. The dog runs.", "一个人或一样东西：he、she、it 或一个名词。动词加 s。The dog runs。", function () { $("pr_o").classList.add("lit"); SFX.pop(); }],
        ["z3", "<b>More than one</b>: no s on the verb. The dogs run. I and you have no s, too. I run. You run.", "不止一个：动词不加 s。The dogs run。I 和 you 后面也不加 s：I run. You run.", function () { $("pr_m").classList.add("lit"); SFX.pop(); }],
        ["z4", "<b>Am, is, are</b>. I am. You are. It is. They are. The ducks are wet.", "am、is、are：I am. You are. It is. They are.The ducks are wet。", function () { $("pr_b").classList.add("lit"); SFX.pop(); }],
        ["z5", "<b>Has</b> and <b>have</b>. It has. They have. Kim has a kite.", "has 和 have：It has. They have.Kim has a kite。", function () { $("pr_h").classList.add("lit"); SFX.pop(); }],
        ["z6", "<b>Was</b> and <b>were</b> are for yesterday. I was. You were. It was. They were. Yesterday we were at the park.", "was 和 were 说的是昨天：I was. You were. It was. They were.Yesterday we were at the park。", function () { $("pr_w").classList.add("lit"); SFX.pop(); }],
        ["z7", "Now you can make words match! Let's go play!", "现在你会让词语配对了！我们去玩游戏吧！", function () { SFX.whoosh(); later(SFX.ding, 400); }]
      ]
    }
  ];
