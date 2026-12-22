# Builds the Level 7 games (pronoun agreement: Mo's Magic Show) from the live Level 5 game page.
# SITE=1 writes site/english/g3-pronoun-agreement.html with audio files; otherwise a one-file preview with audio inside.
import json, os, re, base64, shutil
SITE = os.environ.get('SITE') == '1'
H = os.path.dirname(os.path.abspath(__file__)); REPO = '/home/user/learningenglishfun'
s = open(REPO + '/site/english/g3-verb-tenses.html').read()
def rd(f): return open(H + '/' + f).read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
def cut(a, b, new):
    global s
    i = s.index(a); i = s.rindex('\n', 0, i) + 1; j = s.index(b, i); j = s.rindex('\n', 0, j) + 1; s = s[:i] + new + s[j:]
NAME = 'Pronoun Agreement'; ZH = '代词一致'
r('<title>Past, Present &amp; Future · English Skills</title>', '<title>%s · English Skills</title>' % NAME)
r('<h1>Past, Present &amp; Future<small>一般过去时、一般现在时、一般将来时 · 三年级语法</small></h1>', '<h1>%s<small>%s · 三年级语法</small></h1>' % (NAME, ZH))
i = s.index('/* English Skills'); j = s.index('*/', i) + 2
s = s[:i] + '''/* English Skills · Grade 3 grammar · Pronoun agreement (Level 7).
   Games with Professor Bolt, Kim, Ben, Mia and Mo: 1 Magic Hats (8), 2 Bubble Rescue (8), 3 Flashlight Search (6), 4 The Big Show (6).
   Items are drawn at random from larger pools. A wrong answer is explained, then the child tries again (the question counts as missed).
   Written for old Android WebViews: ES2017 at most. */''' + s[j:]
r('var LEVEL_ID = "g3-verb-tenses", PREVIEW = false, LESSON_URL = "g3-verb-tenses-lesson.html";', 'var LEVEL_ID = "g3-pronoun-agreement", PREVIEW = %s, LESSON_URL = "g3-pronoun-agreement-lesson.html";' % ('false' if SITE else 'true'))
D = json.loads(rd('data.json')); WB = json.loads(rd('wb.json'))
A = {}; out = REPO + '/site/english/audio/g3-pronoun-agreement'
if SITE: os.makedirs(out, exist_ok=True)
for k in [l.split('|')[0] for l in rd('lines.txt').split('\n') if l]:
    if SITE: shutil.copy(H + '/' + k + '.mp3', out + '/g-' + k + '.mp3'); A[k] = 'audio/g3-pronoun-agreement/g-' + k + '.mp3'
    else: A[k] = 'data:audio/mpeg;base64,' + base64.b64encode(open(H + '/' + k + '.mp3', 'rb').read()).decode()
cut('  var AU0 = [', '  var WB = /*WB*/{};', '  var AUDIO = ' + json.dumps(A) + ';\n')
cut('  var D = {"GEN"', '  var SPKM0 = ', '  var D = ' + json.dumps(D, ensure_ascii=False) + ';\n')
cut('  var SPKM0 = ', '  /* ===================== Level 5 games', '  var SPKM0 = ' + json.dumps({k: 1 for k in ('mo1', 'mo2', 'mo3', 'mo4')}) + ';\n')
cut('  /* ---------- this run: a few items from each pool ---------- */', '  var TOTAL = 0;', rd('run.js'))
base = open(H + '/../sva/art_base.js').read().split('\n'); l6 = open(H + '/../sva/art_l6.js').read().split('\n')
def fn(src, name): m = [x for x in src if x.startswith('  function %s(' % name)]; assert len(m) == 1, name; return m[0] + '\n'
frog = '\n'.join(l6); a = frog.index('  function frog('); frog = frog[a:frog.index('\n  function ', a + 5) + 1]
sfx = ''.join(x + '\n' for x in open(H + '/../abg/games.html').read().split('\n') if x.startswith(('  SFX.chime =', '  SFX.tap ='))); assert 'chime' in sfx and 'tap' in sfx
art = sfx + fn(base, 'dog') + fn(base, 'kitten') + fn(l6, 'duck') + frog
art6 = open(H + '/../svg6/art6.js').read(); art7 = open(H + '/../pra/art_l7.js').read()
art6 = art6.replace('    if (k === "cake")', '    if (THING[k]) return gAt(0, -26, 1.4, THING[k]);\n    if (k === "cake")').replace('    if (it.bub) {', '    if (it.own && it.showOwn !== 0) h += own7(it);\n    if (it.bub) {'); assert 'own7(it)' in art6 and 'THING[k])' in art6
a = art7.index('  function star5('); b7 = art7.index('  // the whole stage: act'); c7 = art7.index('  /* ---------- things that belong'); d7 = art7.index('  function thing(id'); e7 = art7.index('  /* ---------- magic'); f7 = art7.index('  function wave7()'); g7 = art7.index('  function lampsOn('); h7 = art7.index('  function fireworks()'); i7 = art7.index('  SFX.achoo'); art7 = art7[a:b7] + art7[c7:d7] + art7[e7:f7] + art7[g7:h7] + art7[i7:]
cut('  /* ================= game 1: Bunny River Hop', '  /* ---- saving, start and end ---- */', art + art6 + art7 + rd('games7.js'))
r('return { id: id, tag: "t-" + m,', 'return { id: id, tag: "t-p" + m,')
r('bookTitle: "English Skills · Past, Present & Future"', 'bookTitle: "English Skills · %s"' % NAME)
r('name: "Past, Present & Future", nameZh: "一般过去时、现在时和将来时"', 'name: "%s", nameZh: "%s"' % (NAME, ZH))
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '''  var TAGNAME = { "t-p1": ["she, he, it: only one", "she、he、it：只有一个"], "t-pm": ["they and we: more than one", "they、we：不止一个"], "t-po": ["her, his, its, their: who the owner is", "her、his、its、their：东西是谁的"] };''' + s[j:]
r('<div class="big">Great job, party star!</div>', '<div class="big">Great job, magician!</div>')
i = s.index('  window.__lefTest = {'); j = s.index('\n', i)
s = s[:i] + '  window.__lefTest = { run: function () { return { R1: R1, R2: R2, R3: R3, R4: R4 }; }, newRun: newRun, D: D, startGame: function (i, r) { startGame(i, r); }, finish: finish, missed: function () { return missed; }, res: function () { return res; }, paused: function () { return paused; } };' + s[j:]
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + '''  stage.innerHTML = heroHTML({ kick: "Grade 3 Grammar", theme: "words", title: "Pronoun Agreement", zh: "代词一致 · 4 个游戏", icons: ["🎩", "🫧", "🔦", "🎪"], games: HERO,
    art: '<svg viewBox="0 10 420 320">' + prof(66, 322, 0.86) + gAt(316, 322, 1.5, hatB("#2B3A66")) + gAt(286, 176, 0.95, THING.kite) + gAt(352, 150, 1.1, THING.balloon) + gAt(318, 92, 1.05, THING.crown) + gAt(384, 214, 1, THING.ball) + moM(192, 322, 1.18) + "</svg>" });'''+ s[j:]
r('// after each game: something for Kim\'s birthday party goes into the party bag', '// after each game: something goes into Mo\'s magic box')
i = s.index('  function bagThing(k, x, y, s) {'); j = s.index('  function nextBtn(cb', i)
s = s[:i] + '''  function bagThing(k, x, y, s) {
    s = s || 1;
    if (k === "wand") return gAt(x, y, s, '<path d="M-22 -4 L18 -52" stroke="#1E2A4A" stroke-width="9" stroke-linecap="round"/><path d="M11 -44 L18 -52" stroke="#fff" stroke-width="9" stroke-linecap="round"/><g transform="translate(24 -60)">' + star5(17) + "</g>");
    if (k === "tophat") return gAt(x, y, s, '<path d="M-25 -8 L-29 -62 H29 L25 -8Z" fill="#2B3A66"/><path d="M-26 -18 L-26.8 -30 H26.8 L26 -18Z" fill="#7A4FD8"/><rect x="-44" y="-11" width="88" height="11" rx="5.5" fill="#2B3A66"/>');
    if (k === "torch") return gAt(x, y - 26 * s, 1.15 * s, torch7());
    return gAt(x, y - 32 * s, 1, star5(34 * s));
  }
  function bagScreen(i, cb) {
    run++;
    var B = BAG[i]; bag.push(B[0]);
    gtitle.innerHTML = "<b>🎁 Mo's magic box</b><span>Mo 的魔术箱</span>";
    world(theatre(), prof(110, 318, 0.75) + moM(218, 318, 1.05) + '<rect x="306" y="226" width="220" height="86" rx="10" fill="#7A4FD8" stroke="#4E2FA8" stroke-width="4"/><rect x="296" y="214" width="240" height="18" rx="7" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/>' + gAt(416, 270, 1, star5(24)) + '<g class="pop">' + bagThing(B[0], 416, 212, 1.35) + "</g>" + curtainFront() + '<g id="fx"></g>'); lampsOn(i + 1);
    SFX.ding(); later(SFX.tune, 300); sparkle(416, 160, true);
    panel.innerHTML = '<div class="q"><div class="task">You got ' + B[1] + " for Mo's magic box!<small>你为 Mo 的魔术箱拿到了" + B[2] + '！</small></div><div class="note" id="note">🎁 ' + bag.length + " / " + GAMES.length + "</div></div>";
    say("bag" + i);
    nextBtn(cb, i < GAMES.length - 1 ? "Next game ▶ <small>下一个游戏</small>" : "Finish ▶ <small>完成</small>", true);
  }
''' + s[j:]
r(" party energy · 能量 ", " magic energy · 魔法能量 ")
r('''Kim\\'s party bag is full! Kim 的派对礼物袋装满了！''', '''Mo\\'s magic box is full! Mo 的魔术箱装满了！''')
css = '''.spk7{animation:spk7 .9s ease-out both}
@keyframes spk7{0%{transform:translateY(-4px) scale(.3)}70%{transform:translateY(-40px) scale(1)}100%{transform:translateY(-48px) scale(0)}}
.spk7.bg7{animation-name:spb7}
@keyframes spb7{0%{transform:translateY(-4px) scale(.3)}70%{transform:translateY(-62px) scale(1.5)}100%{transform:translateY(-74px) scale(0)}}
.puf7{animation:puf7 .7s ease-out both;transform-box:fill-box;transform-origin:50% 50%}
@keyframes puf7{0%{transform:scale(.2)}50%{transform:scale(1.15)}100%{transform:scale(0)}}
.hop7{animation:hop7 .5s ease-in-out infinite}
@keyframes hop7{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.beat7{animation:hop7 .4545s ease-in-out infinite}
.spin7m{animation:sp7m .35s linear 2;transform-box:fill-box;transform-origin:50% 60%}
@keyframes sp7m{0%{transform:rotate(0)}100%{transform:rotate(-360deg)}}
.sway7m{animation:sw7m .4545s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes sw7m{0%{transform:rotate(-7deg)}100%{transform:rotate(7deg)}}
.bow7{animation:bow7 1.3s ease-in-out 3;transform-box:fill-box;transform-origin:50% 100%}
@keyframes bow7{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.76)}}
.hat7.off6{pointer-events:none}
#party4[class] .dnc{animation-delay:0s !important;animation-duration:.5s;transform-box:fill-box;transform-origin:50% 100%}
#party4.sway4 .dnc{animation-name:sway4;animation-direction:alternate}#party4.hop4 .dnc{animation-name:hop4;animation-direction:normal}#party4.spin4 .dnc{animation-name:spin4;animation-duration:1s;animation-direction:normal}
@keyframes sway4{0%{transform:rotate(-12deg)}100%{transform:rotate(12deg)}}
@keyframes hop4{0%,100%{transform:scale(1.08,.9)}50%{transform:translateY(-26px) scale(.96,1.05)}}
@keyframes spin4{0%,100%{transform:scaleX(1)}25%{transform:translateY(-10px) scaleX(.1)}50%{transform:scaleX(-1)}75%{transform:translateY(-10px) scaleX(.1)}}
.note4{animation:note4 2s ease-out both}@keyframes note4{0%{transform:translateY(20px)}85%{transform:translateY(-90px)}100%{transform:translateY(-100px);visibility:hidden}}
.wag2{animation:wag2 .3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:100% 100%}
@keyframes wag2{0%{transform:rotate(-12deg)}100%{transform:rotate(12deg)}}
.glowc{animation:glc .3s ease-in-out 6 alternate;transform-box:fill-box;transform-origin:50% 50%}
@keyframes glc{0%{transform:scale(1)}100%{transform:scale(1.07)}}
.pt4{animation:pt4 .5s ease-in-out infinite alternate}
@keyframes pt4{0%{transform:translateX(0)}100%{transform:translateX(-12px)}}
.tapc{cursor:pointer}.drag6{touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none}
.drag6 text,#stage svg text{pointer-events:none}
.off6{pointer-events:none;filter:grayscale(1) brightness(1.15)}
#fs .gap{color:#E5533D}
.fig6{cursor:pointer}
.fig6.tap6{animation:none}.fig6.tap6 .fg6{animation:hopr .45s ease-in-out 2;transform-box:fill-box;transform-origin:50% 100%}
.run6{animation:run6 .24s ease-in-out infinite alternate}
@keyframes run6{0%{transform:translate(-3px,0) rotate(-3deg)}100%{transform:translate(3px,-7px) rotate(3deg)}}
.jump6{animation:jump6 .9s cubic-bezier(.3,0,.7,1) infinite}
@keyframes jump6{0%,15%,85%,100%{transform:translateY(0)}50%{transform:translateY(-17px)}}
.walk6{animation:walk6 .4s ease-in-out infinite alternate}
@keyframes walk6{0%{transform:translate(-5px,0) rotate(-3deg)}100%{transform:translate(5px,-2px) rotate(3deg)}}
.kickl .legb{animation:kickl 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}
@keyframes kickl{0%,30%{transform:rotate(20deg)}45%,60%{transform:rotate(-55deg)}100%{transform:rotate(20deg)}}
.ballk{animation:ballk 1.2s ease-out infinite}
@keyframes ballk{0%,42%{transform:translate(0,0)}72%{transform:translate(34px,-26px)}100%{transform:translate(0,0)}}
.rain6{animation:rain6 .6s linear infinite}
@keyframes rain6{0%{transform:translateY(-6px)}100%{transform:translateY(62px)}}
.whl path{transform-box:fill-box;transform-origin:50% 50%}
.roll6 .whl path{animation:spin6 .5s linear infinite reverse}
@keyframes spin6{to{transform:rotate(360deg)}}
.puff6{animation:puff6 1.1s ease-out both;transform-box:fill-box;transform-origin:50% 50%}
@keyframes puff6{0%{transform:translate(0,0) scale(.5);visibility:visible}95%{transform:translate(14px,-46px) scale(1.7);visibility:visible}100%{transform:translate(14px,-46px) scale(1.7);visibility:hidden}}
.shk6{animation:shk6 .3s 2}
@keyframes shk6{0%,100%{translate:0 0}25%{translate:-7px 0}75%{translate:7px 0}}
.bob6{animation:bob6 2.2s ease-in-out infinite alternate}
@keyframes bob6{0%{transform:translateY(-3px) rotate(-3deg)}100%{transform:translateY(4px) rotate(3deg)}}
.swell6>g{animation:swell6 .42s ease-in both}
@keyframes swell6{0%{transform:scale(1)}100%{transform:scale(1.35)}}
.bit6{animation:bit6 .6s ease-out both}
@keyframes bit6{0%{transform:translateX(0)}100%{transform:translateX(58px)}}
.conf6{animation:conf6 2.4s linear both}
@keyframes conf6{0%{transform:translateY(0)}100%{transform:translateY(370px)}}
.bfw{animation:bfw .22s ease-in-out infinite alternate}
@keyframes bfw{0%{transform:scaleX(1)}100%{transform:scaleX(.35)}}
.plant6{animation:plant6 .4s ease-out}
@keyframes plant6{0%{transform:translateY(-26px)}70%{transform:translateY(5px)}100%{transform:translateY(0)}}
.fall6{animation:fall6 .75s ease-in both;transform-origin:0 24px}
@keyframes fall6{0%{transform:rotate(0)}30%{transform:rotate(-14deg)}100%{transform:rotate(84deg)}}
.go6 .gsp{animation:spin6 2s linear infinite}.go6 .gsp.rev{animation-direction:reverse}
.next6{animation:nx6 .6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}
@keyframes nx6{0%{transform:scale(1)}100%{transform:scale(1.16)}}.next6 circle:first-child{fill:#fff;stroke:#7A4FD8;stroke-width:4}
.joy6{animation:joy6 .3s ease-in-out infinite alternate}
@keyframes joy6{0%{transform:translateY(0)}100%{transform:translateY(-6px)}}
'''
r('</style>', css + '</style>')
assert 'g3-verb-tenses' not in s.replace('g3-verb-tenses.html', '')
# preview only: jump to any game or question
if not SITE:
    old = '$("go").onclick = function () { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); if (window.GameProgress) GameProgress.start("en-" + LEVEL_ID, "main"); startGame(0); };'
    assert s.count(old) == 1
    src = open(H + '/../abg/build_g.py').read(); a = src.index('s = s.replace(old, old + r"""') + len('s = s.replace(old, old + r"""'); jump = src[a:src.index('""")', a)]
    s = s.replace(old, old + jump)
    s = s.replace('</style>', '.hstop.pjump{cursor:pointer}.hstop.pjump:hover{border-color:#1E2A4A}\n.pjbar i{cursor:pointer}.pjbar i:hover{background:#7A4FD8}\n.pnote{margin-top:8px;font-size:13px;font-weight:700;color:#7A4FD8;text-align:center}\n</style>', 1)
    s = s.replace('src="../', 'src="https://www.learning-english-fun.com/')
open(REPO + '/site/english/g3-pronoun-agreement.html' if SITE else H + '/games.html', 'w').write(s); print(len(s) // 1024, 'KB')
