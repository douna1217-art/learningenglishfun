# Builds the Level 6 games (subject-verb agreement) from the live Level 5 game page.
# SITE=1 writes site/english/g3-subject-verb.html with audio files; otherwise a one-file preview with audio inside.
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
NAME = 'Subject–Verb Agreement'; ZH = '主谓一致'
r('<title>Past, Present &amp; Future · English Skills</title>', '<title>%s · English Skills</title>' % NAME)
r('<h1>Past, Present &amp; Future<small>一般过去时、一般现在时、一般将来时 · 三年级语法</small></h1>', '<h1>%s<small>%s · 三年级语法</small></h1>' % (NAME, ZH))
i = s.index('/* English Skills'); j = s.index('*/', i) + 2
s = s[:i] + '''/* English Skills · Grade 3 grammar · Subject-verb agreement (Level 6).
   Games with Professor Bolt, Kim, Ben, Mia and Mo: 1 Match Train (8), 2 Mo's Balloon Shop (8), 3 Count Garden (6), 4 Bolt's Matching Machine (8).
   Items are drawn at random from larger pools. A wrong answer is explained, then the child tries again (the question counts as missed).
   Written for old Android WebViews: ES2017 at most. */''' + s[j:]
r('var LEVEL_ID = "g3-verb-tenses", PREVIEW = false, LESSON_URL = "g3-verb-tenses-lesson.html";', 'var LEVEL_ID = "g3-subject-verb", PREVIEW = %s, LESSON_URL = "g3-subject-verb-lesson.html";' % ('false' if SITE else 'true'))
D = json.loads(rd('data.json')); WB = json.loads(rd('wb.json'))
# when each number is said in the counting lines
D['CNT'] = {}
for it in D['G3']:
    for v in it['no'].values():
        w = WB[v[0]]; k = next(i for i, x in enumerate(w) if x[0].lower().startswith('count')); want = ['one', 'two', 'three'][:it['n']]
        got = [x for x in w[k + 1:k + 1 + it['n']]]; assert [x[0].lower().strip(',.') for x in got] == want, got
        D['CNT'][v[0]] = [x[1] for x in got]
A = {}; out = REPO + '/site/english/audio/g3-subject-verb'
if SITE: os.makedirs(out, exist_ok=True)
for k in [l.split('|')[0] for l in rd('lines.txt').split('\n') if l]:
    if SITE: shutil.copy(H + '/' + k + '.mp3', out + '/g-' + k + '.mp3'); A[k] = 'audio/g3-subject-verb/g-' + k + '.mp3'
    else: A[k] = 'data:audio/mpeg;base64,' + base64.b64encode(open(H + '/' + k + '.mp3', 'rb').read()).decode()
cut('  var AU0 = [', '  var WB = /*WB*/{};', '  var AUDIO = ' + json.dumps(A) + ';\n')
cut('  var D = {"GEN"', '  var SPKM0 = ', '  var D = ' + json.dumps(D, ensure_ascii=False) + ';\n')
cut('  var SPKM0 = ', '  /* ===================== Level 5 games', '  var SPKM0 = ' + json.dumps({k: 1 for k in ('mo1', 'mo2', 'mo3', 'mo4', 'fin2')}) + ';\n')
cut('  /* ---------- this run: a few items from each pool ---------- */', '  var TOTAL = 0;', rd('run.js'))
base = open(H + '/../sva/art_base.js').read().split('\n'); l6 = open(H + '/../sva/art_l6.js').read().split('\n')
def fn(src, name): m = [x for x in src if x.startswith('  function %s(' % name)]; assert len(m) == 1, name; return m[0] + '\n'
frog = '\n'.join(l6); a = frog.index('  function frog('); frog = frog[a:frog.index('\n  function ', a + 5) + 1]
sfx = ''.join(x + '\n' for x in open(H + '/../abg/games.html').read().split('\n') if x.startswith(('  SFX.chime =', '  SFX.tap ='))); assert 'chime' in sfx and 'tap' in sfx
art = sfx + fn(base, 'dog') + fn(base, 'kitten') + fn(l6, 'duck') + frog
cut('  /* ================= game 1: Bunny River Hop', '  /* ---- saving, start and end ---- */', art + rd('art6.js') + rd('g1.js') + rd('g2.js') + rd('g3.js') + rd('g4.js'))
r('return { id: id, tag: "t-" + m,', 'return { id: id, tag: "t-v" + m,')
r('bookTitle: "English Skills · Past, Present & Future"', 'bookTitle: "English Skills · %s"' % NAME)
r('name: "Past, Present & Future", nameZh: "一般过去时、现在时和将来时"', 'name: "%s", nameZh: "%s"' % (NAME, ZH))
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '''  var TAGNAME = { "t-vs": ["only one: the verb gets an s (The dog runs.)", "只有一个：动词加 s（The dog runs.）"], "t-vn": ["more than one: no s (The dogs run.)", "不止一个：动词不加 s（The dogs run.）"], "t-vb": ["am, is, are", "am、is、are"], "t-vh": ["has and have", "has 和 have"], "t-vw": ["was and were", "was 和 were"] };''' + s[j:]
r('<div class="big">Great job, party star!</div>', '<div class="big">Great job, word matcher!</div>')
i = s.index('  window.__lefTest = {'); j = s.index('\n', i)
s = s[:i] + '  window.__lefTest = { run: function () { return { R1: R1, R2: R2, R3: R3, R4: R4 }; }, newRun: newRun, D: D, startGame: function (i, r) { startGame(i, r); }, finish: finish, missed: function () { return missed; }, res: function () { return res; }, paused: function () { return paused; } };' + s[j:]
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + '''  stage.innerHTML = heroHTML({ kick: "Grade 3 Grammar", theme: "factory", title: "Subject–Verb Agreement", zh: "主谓一致 · 4 个游戏", icons: ["🚂", "🎈", "🌻", "⚙️"], games: HERO,
    art: '<svg viewBox="0 10 420 320">' + gAt(26, 12, 0.98, engine6(8).replace('id="eng"', 'id="eng" class="go6"')) + prof(298, 318, 0.62) + '<g class="jump6">' + gAt(364, 318, 1, frog(0, 0, 1.1, false)) + "</g>" + mo(388, 226, 0.4) + "</svg>" });''' + s[j:]
css = '''#party4[class] .dnc{animation-delay:0s !important;animation-duration:.5s;transform-box:fill-box;transform-origin:50% 100%}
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
open(REPO + '/site/english/g3-subject-verb.html' if SITE else H + '/games.html', 'w').write(s); print(len(s) // 1024, 'KB')
