# Builds the Level 9 games (joining words: the cake trip to Party Island) from the live Level 5 game page.
# SITE=1 writes site/english/g3-conjunctions.html with audio files; otherwise a one-file preview with audio inside.
import json, os, re, base64, shutil
import sys
SITE = os.environ.get('SITE') == '1'; LV = int(sys.argv[1]); ID = ['', 'g3-conjunctions', 'g3-conjunctions-2'][LV]; O = os.path.dirname(os.path.abspath(__file__)) + '/../cg%d' % LV
H = os.path.dirname(os.path.abspath(__file__)); REPO = '/home/user/learningenglishfun'
s = open(REPO + '/site/english/g3-verb-tenses.html').read()
def rd(f): return open(H + '/' + f).read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
def cut(a, b, new):
    global s
    i = s.index(a); i = s.rindex('\n', 0, i) + 1; j = s.index(b, i); j = s.rindex('\n', 0, j) + 1; s = s[:i] + new + s[j:]
NAME = 'Joining Words %d' % LV; ZH = ['', '并列连词 and, but, or, so', '从属连词 because, when, if'][LV]
r('<title>Past, Present &amp; Future · English Skills</title>', '<title>%s · English Skills</title>' % NAME)
r('<h1>Past, Present &amp; Future<small>一般过去时、一般现在时、一般将来时 · 三年级语法</small></h1>', '<h1>%s<small>%s · 三年级语法</small></h1>' % (NAME, ZH))
i = s.index('/* English Skills'); j = s.index('*/', i) + 2
s = s[:i] + '''/* English Skills · Grade 3 grammar · Joining words (Level 9).
   Games with Professor Bolt, Mo, Kim, Ben, Mia and the frog: Wobbly Bridge, Silly Story Machine, Captain Frog (level 2 only) and Island Band.
   Items are drawn at random from larger pools. A wrong answer is explained, then the child tries again (the question counts as missed).
   Written for old Android WebViews: ES2017 at most. */''' + s[j:]
r('var LEVEL_ID = "g3-verb-tenses", PREVIEW = false, LESSON_URL = "g3-verb-tenses-lesson.html";', 'var LEVEL_ID = "%s", PREVIEW = %s, LESSON_URL = "%s-lesson.html";' % (ID, 'false' if SITE else 'true', ID))
D = json.loads(open(O + '/data.json').read()); WB = json.loads(open(O + '/wb.json').read())
A = {}; out = REPO + '/site/english/audio/' + ID
if SITE: os.makedirs(out, exist_ok=True)
for k in [l.split('|')[0] for l in open(O + '/lines.txt').read().split('\n') if l]:
    if SITE: shutil.copy(O + '/' + k + '.mp3', out + '/g-' + k + '.mp3'); A[k] = 'audio/' + ID + '/g-' + k + '.mp3'
    else: A[k] = 'data:audio/mpeg;base64,' + base64.b64encode(open(O + '/' + k + '.mp3', 'rb').read()).decode()
cut('  var AU0 = [', '  var WB = /*WB*/{};', '  var AUDIO = ' + json.dumps(A) + ';\n')
cut('  var D = {"GEN"', '  var SPKM0 = ', '  var D = ' + json.dumps(D, ensure_ascii=False) + ';\n')
cut('  var SPKM0 = ', '  /* ===================== Level 5 games', '  var SPKM0 = ' + json.dumps({k: 1 for k in ('mo1', 'mo2', 'mo3', 'mo4')}) + ';\n')
cut('  /* ---------- this run: a few items from each pool ---------- */', '  var TOTAL = 0;', rd('run.js').replace('/*LV*/1', str(LV)))
base = open(H + '/../sva/art_base.js').read().split('\n'); l6 = open(H + '/../sva/art_l6.js').read().split('\n')
def fn(src, name): m = [x for x in src if x.startswith('  function %s(' % name)]; assert len(m) == 1, name; return m[0] + '\n'
frog = '\n'.join(l6); a = frog.index('  function frog('); frog = frog[a:frog.index('\n  function ', a + 5) + 1]
sfx = ''.join(x + '\n' for x in open(H + '/../abg/games.html').read().split('\n') if x.startswith(('  SFX.chime =', '  SFX.tap ='))); assert 'chime' in sfx and 'tap' in sfx
art = sfx + fn(base, 'dog') + fn(base, 'kitten') + fn(l6, 'duck') + frog
art6 = open(H + '/../svg6/art6.js').read(); art7 = open(H + '/../pra/art_l7.js').read()
art6 = art6.replace('    if (k === "cake")', '    if (THING[k]) return gAt(0, -26, 1.4, THING[k]);\n    if (k === "cake")').replace('    if (it.bub) {', '    if (it.own && it.showOwn !== 0) h += own7(it);\n    if (it.bub) {'); assert 'own7(it)' in art6 and 'THING[k])' in art6
a = art7.index('  function star5('); b7 = art7.index('  // the whole stage: act'); c7 = art7.index('  /* ---------- things that belong'); d7 = art7.index('  function thing(id'); e7 = art7.index('  /* ---------- magic'); f7 = art7.index('  function wave7()'); g7 = art7.index('  function lampsOn('); h7 = art7.index('  function fireworks()'); i7 = art7.index('  SFX.achoo'); art7 = art7[a:b7] + art7[c7:d7] + art7[e7:f7] + art7[g7:h7] + art7[i7:]
cut('  /* ================= game 1: Bunny River Hop', '  /* ---- saving, start and end ---- */', art + art6 + art7 + rd('art9.js') + rd('games9.js'))
r('return { id: id, tag: "t-" + m,', 'return { id: id, tag: "t-j" + m,')
r('bookTitle: "English Skills · Past, Present & Future"', 'bookTitle: "English Skills · %s"' % NAME)
r('name: "Past, Present & Future", nameZh: "一般过去时、现在时和将来时"', 'name: "%s", nameZh: "%s"' % (NAME, ZH))
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '''  var TAGNAME = { "t-jc": ["and, but, or, so", "and、but、or、so 的用法"], "t-js": ["because, when, if", "because、when、if 的用法"], "t-jh": ["which part can stand alone", "哪一句能单独成句"] };''' + s[j:]
r('<div class="big">Great job, party star!</div>', '<div class="big">Great job, bridge builder!</div>')
i = s.index('  window.__lefTest = {'); j = s.index('\n', i)
s = s[:i] + '  window.__lefTest = { run: function () { return { R1: R1, R2: R2, R3: R3, R4: R4 }; }, newRun: newRun, D: D, startGame: function (i, r) { startGame(i, r); }, finish: finish, missed: function () { return missed; }, res: function () { return res; }, paused: function () { return paused; } };' + s[j:]
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + '''  stage.innerHTML = heroHTML({ kick: "Grade 3 Grammar", theme: "words", title: "@@N", zh: "@@Z", icons: @@I, games: HERO,
    art: '<svg viewBox="0 10 420 320"><path d="M20 300 Q210 250 400 300 V330 H20Z" fill="#5BB4EE"/>' + isle9(96, 272, 170) + isle9(334, 272, 150) + palm9(366, 270, 1.35) + plank9(214, 262, 118, "@@W", "#FFD84D") + prof(64, 274, 0.62) + moc9(134, 270, 0.95) + gAt(306, 272, 1, frog(0, 0, 1.15, false)) + "</svg>" });'''+ s[j:]
s = s.replace('@@N', NAME).replace('@@Z', ZH).replace('@@I', '["🌉", "🎬", "🥁"]' if LV == 1 else '["🌉", "🎬", "🐸", "🥁"]').replace('@@W', 'and' if LV == 1 else 'because')
r('// after each game: something for Kim\'s birthday party goes into the party bag', '// after each game: something goes into Mo\'s magic box')
i = s.index('  function bagThing(k, x, y, s) {'); j = s.index('  function nextBtn(cb', i)
s = s[:i] + '''  function bagThing(k, x, y, s) {
    s = s || 1;
    if (k === "horn") return gAt(x, y - 22 * s, s, '<path d="M-26 14 L20 -20 L30 6Z" fill="#FFD84D" stroke="#C99A00" stroke-width="3" stroke-linejoin="round"/><path d="M-10 2 L-4 12 M6 -10 L14 10" stroke="#E5533D" stroke-width="5"/><circle cx="-28" cy="15" r="5" fill="#E5533D"/>');
    if (k === "balloon") return gAt(x, y - 46 * s, 1.25 * s, THING.balloon);
    if (k === "gift") return gAt(x, y, s, '<rect x="-26" y="-36" width="52" height="36" rx="3" fill="#7A4FD8"/><rect x="-30" y="-46" width="60" height="13" rx="4" fill="#9B75EE"/><path d="M-5 -46 h10 v46 h-10Z" fill="#FFD84D"/><path d="M0 -46 q-22 -20 -18 -2 q4 6 18 2 q22 -20 18 -2 q-4 6 -18 2Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/>');
    return gAt(x, y, 0.8 * s, cake6());
  }
  function bagScreen(i, cb) {
    run++;
    var B = BAG[i]; bag.push(B[0]);
    gtitle.innerHTML = "<b>🎁 The party table</b><span>派对桌</span>";
    world(sea9(250), isle9(300, 270, 560) + palm9(60, 272, 1.3) + prof(136, 296, 0.7) + moM(232, 298, 0.95, true) + '<rect x="306" y="222" width="226" height="16" rx="6" fill="#D9A066" stroke="#8A5A20" stroke-width="3"/><rect x="322" y="238" width="12" height="60" fill="#A86F36"/><rect x="504" y="238" width="12" height="60" fill="#A86F36"/>' + bag.map(function (k, j) { return '<g class="' + (j === i ? "pop" : "") + '">' + bagThing(k, 338 + j * 54, 222, j === i ? 1.1 : 0.8) + "</g>"; }).join("") + '<g id="fx"></g>');
    SFX.ding(); later(SFX.tune, 300); sparkle(338 + i * 54, 180, true);
    panel.innerHTML = '<div class="q"><div class="task">You got ' + B[1] + " for the island party!<small>你为小岛派对拿到了" + B[2] + '！</small></div><div class="note" id="note">🎁 ' + bag.length + " / " + GAMES.length + "</div></div>";
    say("bag" + i);
    nextBtn(cb, i < GAMES.length - 1 ? "Next game ▶ <small>下一个游戏</small>" : "Finish ▶ <small>完成</small>", true);
  }
''' + s[j:]
r(" party energy · 能量 ", " party energy · 派对能量 ")
r('''Kim\\'s party bag is full! Kim 的派对礼物袋装满了！''', '''The party table is full! 派对桌摆满了！''')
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
.shk9{animation:shk9 .16s ease-in-out infinite alternate}@keyframes shk9{0%{transform:translateX(-2px)}100%{transform:translateX(2px)}}
.shiv9{animation:shk9 .09s linear infinite alternate}
.lift9{animation:lift9 1s ease-in-out infinite alternate}@keyframes lift9{0%{transform:translateY(9px)}100%{transform:translateY(-5px)}}
.shr9{animation:shr9 1.6s ease-in-out infinite alternate}@keyframes shr9{0%,30%{transform:scale(1)}100%{transform:scale(.45)}}
.away9{animation:away9 2.4s ease-in-out infinite alternate}@keyframes away9{0%{transform:translate(0,0)}100%{transform:translate(12px,-10px)}}
.munch9{animation:munch9 .3s ease-in-out infinite alternate}@keyframes munch9{0%{transform:rotate(-5deg)}100%{transform:rotate(5deg)}}
.sw9{animation:sw9 1.2s ease-in-out infinite alternate}@keyframes sw9{0%{transform:rotate(-5deg)}100%{transform:rotate(5deg)}}
.flap9{animation:flap9 1s ease-in infinite}@keyframes flap9{0%{transform:translateY(-50px)}25%{transform:translateY(-58px)}70%,100%{transform:translateY(0)}}
.grow9{animation:grow9 1.4s ease-out both}.rise9{animation:rise9 2.4s ease-out infinite alternate}@keyframes rise9{0%{transform:translateY(8px)}100%{transform:translateY(-40px)}}
@keyframes smel9{0%{transform:translateY(0) scale(1)}100%{transform:scale(1.15,.35)}}.smel9{animation:smel9 2.6s ease-in infinite alternate}
@keyframes grow9{0%{transform:scale(.15)}100%{transform:scale(1)}}
.tw9{animation:tw9 .9s ease-in-out infinite alternate}@keyframes tw9{0%{transform:scale(.7)}100%{transform:scale(1.25)}}
.spin9{animation:spin6 9s linear infinite}.fast9{animation-duration:1s}
.ballp9{animation:ballp9 .9s ease-in-out infinite alternate}@keyframes ballp9{0%{transform:translate(-6px,0)}50%{transform:translate(17px,-32px)}100%{transform:translate(40px,0)}}
.bub9{animation:bub9 1s ease-in infinite}@keyframes bub9{0%{transform:translateY(0) scale(.4)}100%{transform:translateY(-34px) scale(1.1)}}
.waddle9{animation:sw9 .22s ease-in-out infinite alternate}.beat9{animation:hop7 .5s ease-in-out infinite}
.rock9{animation:rock9 1.7s ease-in-out infinite alternate;transform-origin:0 0}@keyframes rock9{0%{transform:rotate(-2.5deg)}100%{transform:rotate(2.5deg)}}
.tip9{animation:tip9 .5s ease-in both}@keyframes tip9{0%{transform:rotate(0)}100%{transform:rotate(24deg)}}
.solo9 .lamp9{visibility:visible}.lamp9{visibility:hidden}
.card.long9{font-size:18px;padding:6px 12px}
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
else: s = re.sub(r'  window.__v9 = .*\n', '', s)
open(REPO + '/site/english/' + ID + '.html' if SITE else O + '/games.html', 'w').write(s); print(len(s) // 1024, 'KB')
