a=open('art_snow_lesson.js').read()
def r(x,y,n=1):
    global a
    assert a.count(x)==n,(x[:90],a.count(x)); a=a.replace(x,y)
def seg(s,e,t):
    global a
    i=a.index(s); j=a.index(e,i); a=a[:i]+t+a[j:]
seg('  function st23(o) {','  /* ---------- cards ----------','''  function st23(o) {
    o = o || {}; LM.sc = null; PN23 = o.p || "room"; PC = PLS23[PN23];
    show(svg('<rect width="600" height="330" fill="#BFE8FF"/><g id="wld">' + (o.w || back23(PN23)) + '</g><g id="grp">' + (o.g ? (PC.bx ? pic23(o.g, o.t) : gl23(o.g, o.t, o.gs)) + over23(PN23) : "") + (o.grp || "") + '</g><g id="act">' + (o.act || "") + '</g><g id="cst">' + (o.cast == null ? castOf23(PN23, o) : o.cast) + '</g><g id="ui">' + (o.ui || "") + '</g><g id="sb"></g><g id="its">' + (o.its || "") + '</g><g id="fx"></g>')); board(false);
  }
  function lbl23(t) { var e = document.querySelector("#gl > text"); if (e) e.textContent = t; if (PN23 === "torch") setG("dkn", t === "Every day" ? "" : dark23(300, 200, 142)); }
  // the snow storm, then the new scene (only the globe itself is shaken); now: at once
  function go23(h, t, now) { if (now) { var s = document.querySelector("#gl-in svg"); if (s) s.innerHTML = h; lbl23(t || "Last night"); return; } shake23("gl", h, run23); SFX.whoosh(); later(SFX.rewind, 200); run23(540, function () { lbl23(t || "Last night"); }); }
  function frz23(on) { cls("gl-in", "frz23", on !== false); }
'''+open('src/places.js').read())
r('function base23(v) { return ico23(72, 72, 1) + vw23("pb", v, "day", 72, 116, 30); }','function sx23() { return PC.cy === 70 ? 54 : PN23 === "note" ? 98 : 72; }\n  function base23(v) { var x = sx23(), S = x === 54; return (S ? "" : ico23(x, PC.cy - 44, 1)) + vw23("pb", v, "day", x, PC.cy, S ? 26 : 30); }')
r('function pair23(v) { return base23(v) + ico23(528, 72, 0) + vw23("pp", v, "night", 528, 116, 30); }','function pair23(v) { var x = 600 - sx23(), S = x === 546; return base23(v) + (S ? "" : ico23(x, PC.cy - 44, 0)) + vw23("pp", v, "night", x, PC.cy, S ? 26 : 30); }')
r('Object.assign({ y: 30, fs: 29 }, o || {})','Object.assign({ y: PC.sy, fs: 29, max: PC.mx }, o || {})')
i=a.index('  function change23(v) {'); j=a.index('  function SHAKE23(')
a=a[:i]+a[i:j].replace('300, 40','300, PC.vy').replace('gAt(372, 56,','gAt(372, PC.vy + 16,')+a[j:]
seg('  function SHAKE23(','  /* ---------- tap the past tense verb','''  /* the act of the part: o.act { html, sel, dir, at(t), ms, hint, turn, snd, end } a thing to move along; o.look a light to move; else a button (o.sel) or the globe to press */
  function SHAKE23(key, v, en, zh, day, night, P, vi, ok, okzh, o) {
    o = o || {}; var A = o.act, T;
    function ok1() { var k = key + "ok"; setG("ui", pair23(v)); if (!o.nosen) atW(k, "last", function () { setG("sb", sen23(P, vi, 1)); SFX.pop(); }, 1, -100); light20(k, { pb: v, pp: P ? P[vi] : o.past }); if (P && !o.nosen) atW(k, P[vi], function () { if ($("s" + vi)) { cls("s" + vi, "glo20"); later(function () { cls("s" + vi, "glo20", false); if (!o.nolab) add22(vlab23(vi)); }, 500); } }, 2); H9(k, 1300); }
    T = { hint: (A || o).hint || "Shake the snow globe <small>摇一摇雪花球</small>", onOk: ok1, ok: [key + "ok", ok, okzh] };
    if (o.look) Object.assign(T, { act9: "look" }, o.look, { good: function () { setG("act", ""); change23(v); go23(night, 0, 1); SFX.chime(); return 1300; } });
    else if (A) Object.assign(T, { act9: "track", sel: A.sel, dir: A.dir, at23: A.at, ms: A.ms, turn: A.turn, snd: A.snd, good: function () { if (A.end) A.end(); change23(v); go23(night, 0, A.now); return A.now ? 1200 : 1500; } });
    else Object.assign(T, { act9: "pull", sel: o.sel || "gl", doit: function () { if (o.sel) { cls(o.sel, "prs23"); SFX.click(); later(function () { setG("its", ""); }, 500); } change23(v); go23(night); return 1500; } });
    return [key, en, zh, function () { st23({ p: o.p, g: day, t: o.t0 || "Every day", act: (A && A.html) || o.html, its: o.its }); if (o.look) o.look.move(o.look.x, o.look.y); if (o.snd) SFX[o.snd](); setG("sb", vw23("wd", v, "day", 300, PC.vy, 44)); atW(key, v, function () { cls("wd", "glo20"); later(function () { cls("wd", "glo20", false); }, 700); }); }, T];
  }
''')
r('function TAP23(key, v, P, vi, X, night, en, zh, ok, okzh) {\n    return [key, en, zh, function () { st23({ g: night });','function TAP23(key, v, P, vi, X, night, en, zh, ok, okzh, o) {\n    return [key, en, zh, function () { st23(Object.assign({ g: night }, o));')
r('sparkle(R22.P["s" + vi].x, 30, true)','sparkle(R22.P["s" + vi].x, PC.sy, true)')
r('o = o || {}; var q = V23[v][1], X = [470, 548], BY = 112;','o = o || {}; var q = V23[v][1], PP = PLS23[o.p || "room"], X = PP.vx;')
r('{ y: 30, fs: 29 }','{ y: PC.sy, fs: 29, max: PC.mx }',2)
r('st23({ g: night, ui: base23(v), its:','st23({ p: o.p, g: night, its:')
r("translate(' + X[i] + \" \" + BY + ')\">' + vb23(","translate(' + X[i][0] + \" \" + X[i][1] + ')\">' + vb23(")
r('.join("") }); row(); verb("", ""); window.__q23 = key; frz23();','.join("") }); setG("ui", base23(v)); row(); verb("", ""); window.__q23 = key; frz23();')
r('return [gx - x, 30 - BY];','return [gx - x[0], PP.sy - x[1]];')
r('sparkle(R22.P.s1.x, 30, true)','sparkle(R22.P.s1.x, PC.sy, true)',2)
r('W, ans, night, day, en, zh, ok, okzh, no) {\n    var X = [76, 524], BY = 112;','W, ans, night, day, en, zh, ok, okzh, no, o) {\n    o = o || {}; var PP = PLS23[o.p || "room"], X = PP.wx;')
r('st23({ g: night, its: [0, 1].map(function (i) { return itm("k" + i, pl23("kk" + i, W[i], X[i], BY, "", 34)','st23({ p: o.p, g: night, its: [0, 1].map(function (i) { return itm("k" + i, pl23("kk" + i, W[i], X[i][0], X[i][1], "", 27)')
r('return [R22.P.s1.x - x, 30 - BY];','return [R22.P.s1.x - x[0], PP.sy - x[1]];')
r('function ORDER23(key, en,','function ORDER23(key, p, en,'); r('st23({ g: night }); frz23(); var fs','st23({ p: p, g: night }); frz23(); var fs')
seg('  function VOTE23(','  function BACK23()','''  // the line-up in the snow: tap an animal
  function LINE23(key, en, zh, ok, okzh) {
    var X = [120, 214, 398, 492], y = 256;
    function an(i, on) { var w = SUS23[i]; return gAt(X[i], y, 1.06, '<g class="' + (on ? "bob23" : "") + '">' + hatted23(w, on ? "up" : "") + "</g>") + '<rect x="' + (X[i] - 45) + '" y="' + (y + 8) + '" width="90" height="30" rx="10" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 5 : 3.5) + "/>" + tt9(SN23[i], X[i], y + 30, 20, K19, 800); }
    return [key, en, zh, function () { st23({ p: "out", w: snow23({ bare: 1 }) + gAt(304, 244, 0.95, rack23()), cast: moS23(32, 326, 0.5).replace(/^/, '<g id="moH">') + "</g>" + np23(profS23(572, 328, 0.42)), its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, an(i)); }).join("") }); SN23.forEach(function (w, i) { atW(key, w, function () { cls("p" + i, "wig9"); SFX.pop(); later(function () { cls("p" + i, "wig9", false); }, 700); }); }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2", "p3"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); $("p" + i).firstChild.innerHTML = an(i, 1); SFX.pop(); sparkle(X[i], 180, true); return 500; }, onOk: function () { H9(key + "ok", 200); }, ok: [key + "ok", ok, okzh] }];
  }
  // the detective's board: four photos and the new clue
  function cork23(clue) { return '<rect width="600" height="330" fill="#D9A55B"/><rect x="7" y="7" width="586" height="316" rx="8" fill="none"' + s19("#7A4A12", 14) + "/>" + [[40, 180], [170, 300], [470, 190], [450, 290], [120, 200]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#B9843F"/>'; }).join("") + VX23.map(function (x) { return '<path d="M' + x + ' 140 L300 196"' + s19("#C62839", 4) + "/>"; }).join("") + '<rect x="218" y="186" width="164" height="124" rx="6" fill="#fff"' + s19(K19, 4) + "/>" + clue + '<circle cx="300" cy="192" r="8" fill="#E5533D"' + s19("#8E2415") + "/>"; }
  function BOARD23(key, en, zh, clue) {
    return [key, en, zh, function () { st23({ w: cork23(clue), cast: moIn23(66, 316, 0.66) + boL23(530, 316, 0.56), its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, vote23(i, 0, 80)); }).join("") }); atW(key, "hat", function () { sparkle(300, 250, true); SFX.pop(); }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2", "p3"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { [0, 1, 2, 3].forEach(function (j) { $("p" + j).firstChild.innerHTML = vote23(j, i === j, 80); }); SFX.pop(); sparkle(VX23[i], 80, true); return 1300; } }];
  }
''')
seg('    var f = function () { var g = gget19()','    var s = XL13.j4','''    var f = function () { var g = gget19(), k = g === null ? "j4" : "j" + g, two = g !== null && g !== 3; function cd(i, x, on) { return '<g transform="translate(' + (x - VX23[i]) + ' 0)">' + vote23(i, on) + "</g>"; } st23({ p: "inside", g: ride23x("duck"), act: two ? cd(g, 160) : "" }); atW(k, "duck", function () { $("fx").insertAdjacentHTML("beforeend", '<g class="pop">' + cd(3, two ? 440 : 480, 1) + "</g>"); SFX.chime(); SFX.quack(); confetti7(); }); H9(k, 1200); };
''')
r('return a === "pull" ?','return a === "look" ? lookTask23(q, cb) : a === "track" ? trackTask23(q, cb) : a === "pull" ?')
r('setG("ui", filmDots23(n + 1));','setG("ui", filmDots23(n + 1));')
r('gAt(30 + i * 27, 86, 0.4,','gAt(246 + i * 27, 305, 0.38,')
r('st23({ g: in23(who22("Ben")("wave", ""), 1, 1.4), t: "Snow break!" });','st23({ p: "out", g: in23(who22("Ben")("wave", ""), 1, 1.4), t: "Snow break!" });')
r('var y = 34 + i * 50;','var y = 170 + i * 50;')
a=a.replace("print23(120 + i * 60, 312","print23(120 + i * 60, 312")
r('}, 700); }); }, 1100);','}, 250); }); }, 900);')
open('art_snow_lesson.js','w').write(a+open('src/scenes23.js').read())
open('snow_lesson.css','a').write('''.ful23.shk23{animation:none}.nol23>text,.nol23>.plt{display:none}
.blb23{fill:#FFE98A;animation:blb23 1s steps(1) infinite}@keyframes blb23{0%{fill:#FFE98A}50%{fill:#D98A0A}}
.blk23{animation:blk23 1.2s steps(1) infinite}@keyframes blk23{0%{fill:#E5533D}60%{fill:#F6B8AE}}
.spt23{animation:spt23 2.8s ease-in-out infinite alternate}@keyframes spt23{0%{transform:translateX(-24px)}100%{transform:translateX(24px)}}
.zin23{animation:zin23 .85s ease-in both;transform-origin:300px 190px}@keyframes zin23{100%{transform:scale(2.5)}}
.eye23{animation:eye23 3s steps(1) infinite}@keyframes eye23{0%{visibility:visible}92%{visibility:hidden}}
.flb23{animation:flb23 3s ease-in infinite}@keyframes flb23{0%{transform:translateY(40px)}100%{transform:translateY(-90px)}}
.rel23{animation:spn23 3s linear infinite}
.mta23{animation-name:mtL23}.mtb23{animation-name:mtR23}@keyframes mtL23{0%{transform:translateX(-22px)}40%,100%{transform:translateX(18px)}}@keyframes mtR23{0%{transform:translateX(22px)}40%,100%{transform:translateX(-18px)}}
.rid23{animation-delay:-.9s}.gfl23{transition:none}
.prs23{animation:prs23 .3s ease-out}@keyframes prs23{50%{transform:translateY(8px)}}
''')
s=open('s.js').read()
def q(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:90],s.count(x)); s=s.replace(x,y)
def line(k,t):
    global s
    import re
    m=[l for l in s.split('\n') if re.match(r'\s*(\[|[A-Z]+23\()"'+k+'"',l)]
    assert len(m)==1,(k,len(m)); s=s.replace(m[0]+'\n',(t+'\n') if t else '')
q('"a0 b3 cq4 dq4p aq1ok gb1 z8 dr drg"','"a0 aq0ok aq1 b2 b3 bq1 c0 cq1 cq3 cq4 dq1 dq2 dq4 dq4p eq1 eq2 eq5 fq1 fq5 gq0 hq2 z8 dr drg"')
line('a1','''        CLUE23("aq0", "Let's look for clues! Move the magnifying glass!", "我们来找线索吧！移动放大镜！", "A footprint! It is very, very big!", "一个脚印！好大好大呀！"),''')
q('st23({ g: snow23({ night: 1, snow: 1 }) }); SFX.chime(); atW("a2"','st23({ w: snow23({ nosky: 1 }), cast: cast23(), g: snow23({ night: 1, snow: 1 }) }); SFX.chime(); atW("a2"')
q('st23({ g: brk23(0) }); SFX.snip();','st23({ w: snow23({ nosky: 1 }), cast: cast23(), g: brk23(0) }); SFX.snip();')
line('aq1','''        LINE23("aq1", "Who has the red sled? The rabbit, the bear, the elephant, or the duck?", "红雪橇在谁那里？兔子、熊、大象，还是鸭子？", "Good guess!", "猜得不错！")''')
q('st23({ g: snow23({ night: 1 }) }); atW("b2", "yesterday", function () { add22(trm22("yesterday", "昨天", 160, 14, "time", 34)); }); atW("b2", "night", function () { add22(trm22("last night", "昨晚", 440, 14, "time", 34)); });','st23({ w: cal23(), cast: "" }); atW("b2", "yesterday", function () { add22(trm22("yesterday", "昨天", 150, 10, "time", 34)); }); atW("b2", "night", function () { add22(trm22("last night", "昨晚", 410, 10, "time", 34)); });')
s=s.replace('Y23(sit23("cat", "drum"), 1.4)','D_23("home", sit23("cat", "drum"))').replace('I23(sit23("cat", "drum"), 1.4)','E23("home", sit23("cat", "drum"))').replace('I23(sit23("cat", "drum"), 1.35)','E23("home", sit23("cat", "drum"), 1.35)')
q('st23({ g: D_23("home", sit23("cat", "drum")), t: "Every day" }); setG("sb", vw23("wd", "sit", "day", 230, 40, 44));','st23({}); setG("sb", vw23("wd", "sit", "day", 230, 130, 84));')
q('gAt(392, 44, 1, ed23("edin23"))','gAt(434, 136, 1.7, ed23("edin23b"))'); q('gAt(392, 44, 1, ed23("run23"))','gAt(434, 136, 1.7, ed23("run23"))')
q('        ["c1", ','        ["c0", "Look! We are going into the snow globe!", "看！我们要到雪花球里面去！", function () { zoom23(E23("home", sit23("cat", "drum"))); H9("c0", 300); }],\n        ["c1", ')
q('st23({ g: E23("home", sit23("cat", "drum")), ui: pair23("sit") });','st23({ p: "inside", g: E23("home", sit23("cat", "drum"), 1.55) }); setG("ui", pair23("sit"));')
q('Here is <b>give</b>. Shake the globe!','Here is <b>give</b>. Pull up the moon!'); q('这是 give（给）。摇一摇雪花球！','这是 give（给）。把月亮拉上去！')
G='give23("Kim", "dog", "cookie"), 1.4)'
q('Y23('+G,'in23(giveL23(), 1, 1.5, { nosky: 1 })'); q('I23('+G,'I23(giveL23(), 1.5)')
q('Last night, Kim gave the dog a cookie. 昨晚，Kim 给了狗一块饼干。")','Last night, Kim gave the dog a cookie. 昨晚，Kim 给了狗一块饼干。", { p: "inside", act: MOON23 })')
q('I23(birdsL23(), 1.4)','I23(birdsL23(), 1.75)'); q('对！两只小鸟坐在栅栏上。")','对！两只小鸟坐在栅栏上。", { p: "inside" })')
q('I23(give23("Ben", "Mia", "scarf"), 1.4)','I23(give23("Ben", "Mia", "scarf"), 1.6)'); q('Y23(give23("Ben", "Mia", "scarf"), 1.4)','Y23(give23("Ben", "Mia", "scarf"), 1.6)')
q('give 说的是每天的事。这是昨晚的事。"])','give 说的是每天的事。这是昨晚的事。"], { p: "inside" })')
i=s.index('        VOTE23("cq5"'); s=s[:i].rstrip().rstrip(',')+s[s.index('\n',i):]
# 3
M='hid23("monkey", "bed"), 1.4)'
i=s.index('        SHAKE23("dq1"'); j=s.index('        SHAKE23("dq2"')
s=s[:i]+'''        SHAKE23("dq1", "hide", "Hide-and-seek! Here is <b>hide</b>. Find the monkey with your flashlight!", "捉迷藏啦！这是 hide（躲起来）。用手电筒找到猴子！", bedr23(0), bedr23(0), ["Last night,", "the monkey", "hid", "under the bed."], 2, "<b>Hide, hid!</b> The silent E jumps out! <b>Last night, the monkey hid under the bed.</b>", "Hide, hid! 不发音的 e 跳走了！Last night, the monkey hid under the bed. 昨晚，猴子躲在床底下。", { p: "torch", t0: "Hide-and-seek", snd: "squeak", html: eyes23(304, 262) + lkb23() + beam23(90, 170), look: { hint: "Move the flashlight <small>移动手电筒</small>", x: 90, y: 170, near: 46, hit: 2, spots: [[92, 250], [512, 220], [304, 252]], move: DARK23 } }),
        ["d1", "<b>Hide</b> has a long vowel. <b>Hid</b> has a short vowel.", "hide 里是长元音，hid 里是短元音。", function () { st23({ w: lamps23(), cast: moIn23(300, 316, 0.7) }); setG("sb", vw23("w1", "hide", "day", 150, 110, 60) + vw23("w2", "hide", "night", 450, 110, 60)); light20("d1", { w1: "hide", w2: "hid" }); atW("d1", "long", function () { SFX.whoosh(); add22(trm22("long vowel", "长元音", 150, 172, "day", 30)); }); atW("d1", "short", function () { SFX.pop(); add22(trm22("short vowel", "短元音", 450, 172, "past", 30)); }); H9("d1", 900); }],
'''+s[j:]
q('Here is <b>meet</b>. Shake the globe!','Here is <b>meet</b>. Light the way for Ben!'); q('这是 meet（遇见）。摇一摇雪花球！','这是 meet（遇见）。给 Ben 照路！')
q('Y23(meet23("Ben", "frog"), 1.4), I23(meet23("Ben", "frog"), 1.4)','way23(), E23("pond", meet23("Ben", "frog"), 1.35)')
q('昨晚，Ben 遇见了一只青蛙。")','昨晚，Ben 遇见了一只青蛙。", { p: "torch", t0: "A dark night", html: eyes23(478, 200) + lkb23() + beam23(120, 220), look: { hint: "Move the flashlight <small>移动手电筒</small>", x: 120, y: 220, near: 50, hit: 1, spots: [[260, 210], [440, 226]], move: function (x, y) { DARK23(x, y); put21("bnw", Math.max(110, Math.min(370, x - 40)), 286, 0); } } })')
line('dq3','')
q('function I23(h, s) { return in23(h, 0, s); }','function I23(h, s, o) { return in23(h, 0, s, o); }')
q('I23(birdsL23(), 1.75)','I23(birdsL23(), 1.75, { nosky: 1 })'); q('I23(giveL23(), 1.5)','I23(giveL23(), 1.5, { nosky: 1 })'); q('I23(give23("Ben", "Mia", "scarf"), 1.6)','I23(give23("Ben", "Mia", "scarf"), 1.6, { nosky: 1 })')
q('I23(meet23("Kim", "lion"), 1.4)','E23("zoo", meet23("Kim", "lion"), 1.35)'); q('Y23(meet23("Kim", "lion"), 1.4)','D_23("zoo", meet23("Kim", "lion"), 1.35)')
q('meet 说的是每天的事。这是昨晚的事。"])','meet 说的是每天的事。这是昨晚的事。"], { p: "torch" })')
line('dq5','''        BOARD23("dq5", "The ears are only a hat! Who is it now?", "耳朵只是一顶帽子！现在你觉得是谁？", gAt(300, 294, 1.25, ears23())),''')
# 4
q('The next two verbs are special! Here is <b>find</b>. Shake the globe!','This is Snow News! Here is <b>find</b>. Press the replay button!'); q('接下来的两个动词很特别！这是 find（找到）。摇一摇雪花球！','这里是雪花新闻！这是 find（找到）。按下重播按钮！')
q('Y23(find23("dog", "bone"), 1.4), I23(find23("dog", "bone"), 1.4)','Y23(find23("dog", "bone"), 1.8), I23(find23("dog", "bone"), 1.8)')
q('昨晚，狗找到了一根骨头。")','昨晚，狗找到了一根骨头。", { p: "news", sel: "rpl", its: BUT23, snd: "tune", hint: "Press the red button <small>按红色按钮</small>" })')
q('Here is <b>tell</b>. Shake the globe!','Here is <b>tell</b>. Take the microphone to the parrot!'); q('这是 tell（讲）。摇一摇雪花球！','这是 tell（讲）。把话筒递给鹦鹉！')
q('Y23(tell23("parrot", ["Ben"], "joke"), 1.12), I23(tell23("parrot", ["Ben"], "joke"), 1.12), [','D_23("home", gAt(-74, 0, 1, who22("parrot")("", "")) + gAt(50, 0, 0.88, who22("Ben")("", "")), 1.4), E23("home", tellL23("parrot", ["Ben"], "joke"), 1.35), [')
q('{ nolab: 1 }','{ p: "news", act: MIC23 }')
q('["when", "who", null, "what"], I23(find23("Mia", "key"), 1.4)','["when", "who", null, "what"], shop23(0)'); q('对！Mia 找到了一把钥匙。")','对！Mia 找到了一把钥匙。", { p: "shop" })')
q('I23(tell23("frog", ["Kim"], "secret"), 1.12), Y23(tell23("frog", ["Kim"], "secret"), 1.12)','E23("pond", tellL23("frog", ["Kim"], "secret"), 1.35), D_23("pond", tellL23("frog", ["Kim"], "secret"), 1.35)')
q('tells 说的是每天的事。这是昨晚的事。"])','tells 说的是每天的事。这是昨晚的事。"], { p: "news" })')
q('Stomp, stomp! Big boots make big footprints!','Stomp, stomp! Maybe it is not a big animal!'); q('咚，咚！大靴子踩出了大脚印！','咚，咚！也许它不是大个子！')
i=s.index('        VOTE23("eq6"'); s=s[:i].rstrip().rstrip(',')+s[s.index('\n',i):]
# 5
q('Here is <b>ride</b>. Shake the globe!','Here is <b>ride</b>. Help Ben to the finish line!'); q('这是 ride（骑）。摇一摇雪花球！','这是 ride（骑）。帮 Ben 冲到终点！')
q('Y23(ride23("Ben", "bike"), 1.35), I23(ride23("Ben", "bike"), 1.35)','track23(1), track23(0, gAt(460, 302, 1, bikeR23("Ben")))')
q('昨晚，Ben 骑了自行车。")','昨晚，Ben 骑了自行车。", { p: "race", act: RACE23, snd: "honk" })')
q('Here is <b>write</b>. Shake the globe!','Here is <b>write</b>. Help Mia with her card!'); q('这是 write（写）。摇一摇雪花球！','这是 write（写）。帮 Mia 写贺卡！')
q('Y23(write23("Mia", "card"), 1.6), I23(write23("Mia", "card"), 1.6)','desk23(0, 1), desk23(1, 0)'); q('昨晚，Mia 写了一张贺卡。")','昨晚，Mia 写了一张贺卡。", { p: "card", act: PEN23 })')
line('fq3','')
q('ORDER23("fq4", "Look into the globe!','ORDER23("fq4", "sea", "We are under the sea!'); q('"看看雪花球！把句子拼出来！"','"我们到海底啦！把句子拼出来！"')
q('I23(write23("octo", "song"), 1.7)','octo23(0)')
q('First we need to know who. Look into the globe. Who is there?','First we need to know who. Look at the picture. Who is there?'); q('看看雪花球，里面是谁？','看看图，里面是谁？')
q('], { more: function (k)','], { p: "note", more: function (k)')
q('go23(ride23x("duck")); later(function () { SFX.quack(); confetti7(); }, 900); }','go23(ride23x("duck")); later(function () { SFX.quack(); }, 900); }')
# 6
i=s.index('        ["gq1"'); j=s.index('          { act9: "film"')
s=s[:i]+'''        CRANK23("gq0", "But why? Turn the crank, and watch the film of last night!", "可是为什么呢？转动手柄，看看昨晚的电影！"),
        ["gq1", "Tap the past tense verb in every sentence!", "点出每句话里的过去式动词！", function () { st23({ p: "cinema", g: snow23({ night: 1, snow: 1 }) }); setG("ui", filmDots23(0)); setG("sb", sen23(["I", "found", "big boots."], 1, 0)); },
'''+s[j:]
# 7
i=s.index('        ["hq1"'); j=s.index('            nos: [["hq1no0"')
s=s[:i]+'''        ["hq1", "Welcome to the quiz show! What is the past tense of <b>find</b>? Press a buzzer!", "欢迎来到问答节目！find 的过去式是哪一个？按下抢答器！", function () { st23({ p: "quiz", g: D_23("home", find23x(), 1.5), t: "Every day", its: ["told", "rode", "found"].map(function (t, i) { return itm("p" + i, buz23(i, t)); }).join("") }); setG("ui", pl23("pb", "find", 54, 70, "day", 28)); light20("hq1", { pb: "find" }); SFX.drum(); },
          { act9: "car", tp: true, items: ["p0", "p1", "p2"], ans: 2, hint: "Press a buzzer <small>按一个抢答器</small>",
            good: function (i) { cls("p" + i, "prs23"); later(function () { setG("its", ""); setG("sb", pl23("wd", "found", 300, PC.vy, "night", 44)); }, 500); go23(E23("home", find23x(), 1.5)); SFX.cheer(); return 1200; },
            bad: function (i) { shkc23("p" + i); go23(i ? track23(0, gAt(330, 302, 1, bikeR23("Ben"))) : E23("home", tellL23("parrot", ["Ben"], "joke"), 1.35)); return 1200; }, back: function () { go23(D_23("home", find23x(), 1.5), "Every day"); },
            onOk: function () { atW("hq1ok", "last", function () { setG("ui", pair23("find")); setG("sb", sen23(["Last night,", "the cat", "found", "a sock."], 2, 1)); }, 1, -80); light20("hq1ok", { s2: "found", wd: "found" }); H9("hq1ok", 900); }, ok: ["hq1ok", "Yes! <b>Find, found! Last night, the cat found a sock.</b>", "对！Find, found! Last night, the cat found a sock. 昨晚，小猫找到了一只袜子。"],
'''+s[j:]
q('st23({ g: snow23({ night: 1, snow: 1 }), gs: 0.62, its:','st23({ p: "quiz2", g: snow23({ night: 1, snow: 1 }), its:')
q('go23(I23(meet23("bear", ["Kim", "Ben"]), 1.3)); later(function () { st23({ g: I23(meet23("bear", ["Kim", "Ben"]), 1.3) });','go23(E23("wood", meet23("bear", ["Kim", "Ben"]), 1.3)); later(function () { st23({ p: "quiz", g: E23("wood", meet23("bear", ["Kim", "Ben"]), 1.3) });')
q('go23(Y23(i ? gAt(-80, 0, 1, write23("Kim", "song")) + gAt(80, 0, 1, write23("Ben", "song")) : sit23(["Kim", "Ben"], "log"), 1.5), "Every day")','go23(i ? D_23("home", gAt(-80, 0, 1, write23("Kim", "song")) + gAt(80, 0, 1, write23("Ben", "song"))) : D_23("wood", sit23(["Kim", "Ben"], "log")), "Every day")')
q('I23(hid23(["crab", "crab"], "pot"), 1.5)','E23("bed", hid23("monkey", "bed"), 1.6)')
q('I23(ride23("Ben", "bike", { still: 1 }), 1.35)','env23("wood", 0, bikeR23("Ben"), 1.35)')
s=s.replace('  /* ---------- steps ---------- */','''  // the cat finds a red sock in a basket of clean clothes
  function find23x() { return gAt(-46, 0, 1, who22("cat")("up", "")) + '<g class="fnd23">' + gAt(46, -50, 1.4, thing23("sock")) + '</g><path d="M4 -34 H90 L80 2 H14Z" fill="#E8C08A"' + s19("#7A4A12", 4) + '/><path d="M8 -22 H86 M12 -10 H83"' + s19("#7A4A12", 3) + "/>"; }
  /* ---------- steps ---------- */''',1)
q('(more == null ? 700 : more) * 0.5','(more == null ? 700 : more) * 0.25')
q(' <b>Sat</b> is the past tense of <b>sit</b>.",','",'); q('昨晚，小猫坐在鼓上。sat 是 sit 的过去式。','昨晚，小猫坐在鼓上。')
line('a2','')
q('But its picture is broken. We need four pieces!','This is a magic snow globe. It remembers last night, but its picture is broken. We need four pieces!')
q('可是它的画面碎了。我们要找到四块碎片！','这是一个神奇的雪花球。它记得昨晚的事，可是画面碎了。我们要找到四块碎片！')
q('g: brk23(0) }); SFX.snip();','g: snow23({ night: 1, snow: 1 }) }); SFX.chime(); atW("a3", "broken", function () { go23(brk23(0)); later(SFX.snip, 600); }, 1, -300);')
q('Hide-and-seek! Here is <b>hide</b>.','Here is <b>hide</b>.'); q('捉迷藏啦！这是 hide','这是 hide')
q('<b>I</b> changes to <b>O</b>, too. ',''); q('i 也变成 o。','')
q('Turn the crank, and watch the film of last night!','Turn the crank, and watch last night!'); q('转动手柄，看看昨晚的电影！','转动手柄，看看昨晚的事！')
q('Welcome to the quiz show! What','Quiz time! What'); q('欢迎来到问答节目！','抢答时间到！')
q('Clue words: <b>yesterday, last night</b>.','<b>Yesterday. Last night.</b>')
open('s.js','w').write(s)
# test tools
p=open('play.js').read()
k='''          else if (t.kind === "film") {'''; assert p.count(k)==1
p=p.replace(k,'''          else if (t.kind === "look" || t.kind === "track") {
            const box = await p.locator("#sv").boundingBox(), S = ([x, y]) => [box.x + x * svgk, box.y + y * svgk], drag = async (a, b, up = true) => { await p.mouse.move(...a); await p.mouse.down(); for (let i = 1; i <= 14; i++) { await p.mouse.move(a[0] + (b[0] - a[0]) * i / 14, a[1] + (b[1] - a[1]) * i / 14); await p.waitForTimeout(12); } if (up) await p.mouse.up(); };
            if (t.kind === "look") {
              for (let i = 0; i < t.spots.length; i++) if (i !== t.hit) { const c = S(t.spots[i]); name === "phone" || name === "tablet" ? await p.touchscreen.tap(...c) : await p.mouse.click(...c); await p.waitForTimeout(1100 / RATE + 100); await snap("no-" + t.key + i); ok(await p.evaluate((k) => window.__key === k && window.__t.ready, t.key), name + " empty place, goes on " + t.key + i); }
              const h = S(t.spots[t.hit]);
              if (name === "tablet") await p.touchscreen.tap(...h); else { const c = await p.evaluate(() => { const m = new DOMMatrix(getComputedStyle(document.getElementById("lk")).transform); return [m.e, m.f]; }); await drag(S(c), h); }
            } else {
              const a = await at(t.sel), D = [t.dir[0] * svgk, t.dir[1] * svgk];
              if (name === "tablet") await p.touchscreen.tap(...a);
              else { await drag(a, [a[0] + D[0] * 0.4, a[1] + D[1] * 0.4]); await p.waitForTimeout(200); ok(await p.evaluate(() => window.__t.ready && window.__t.t > 0.2 && window.__t.t < 0.7), name + " half way, still open " + t.key); await snap("half-" + t.key); const b2 = await at(t.sel); await drag(b2, [b2[0] + D[0] * 0.65, b2[1] + D[1] * 0.65]); }
            }
            await p.waitForTimeout(1500 / RATE); await snap("ok-" + t.key); await p.waitForFunction((k) => window.__key !== k, t.key, { timeout: 20000 }); ok(true, "");
            if (await p.evaluate((k) => window.__key === k + "ok", t.key)) { await p.waitForFunction(() => window.__player.ended, null, { timeout: 60000 }); await p.waitForTimeout(500 / RATE); await snap("go-" + t.key); }
            await p.waitForFunction((k) => window.__key !== k + "ok" || getComputedStyle(document.getElementById("next")).visibility === "visible", t.key, { timeout: 60000 });
          }
'''+k); open('play.js','w').write(p)
d=open('dur.js').read(); k="if (t.kind === 'pull') { f(t.sel);"; assert k in d
d=d.replace(k,"if (t.kind === 'track') { f(t.sel); u(); } else if (t.kind === 'look') { const b = document.getElementById('sv').getBoundingClientRect(), h = t.spots[t.hit]; document.querySelector('#lkb').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: b.left + h[0] * b.width / 600, clientY: b.top + h[1] * b.width / 600 })); } else if (t.kind === 'film') f('#s1'); else "+k); open('dur.js','w').write(d)
