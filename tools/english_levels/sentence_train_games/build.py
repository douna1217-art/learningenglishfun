# Builds the Sentence Train games from the joining-words games page (cjg/build.py output). SITE=1 writes the site version.
import json, os, re, base64, shutil, subprocess
SITE = os.environ.get('SITE') == '1'; H = os.path.dirname(os.path.abspath(__file__)); REPO = '/home/user/learningenglishfun'; ID = 'g3-sentence-types'
s = open(REPO + '/site/english/g3-conjunctions-2.html').read(); prev = open(H + '/../cg2/games.html').read()
def rd(f): return open(H + '/' + f).read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
def cut(a, b, new):
    global s
    i = s.index(a); i = s.rindex('\n', 0, i) + 1; j = s.index(b, i); j = s.rindex('\n', 0, j) + 1; s = s[:i] + new + s[j:]
s = s.replace('<title>Joining Words 2 ·', '<title>Sentence Train ·')
r('<h1>Joining Words 2<small>从属连词 because, when, if · 三年级语法</small></h1>', '<h1>Sentence Train<small>简单句、并列句、复合句 · 三年级语法</small></h1>')
i = s.index('/* English Skills'); j = s.index('*/', i) + 2
s = s[:i] + '''/* English Skills · Grade 3 grammar · Simple, compound and complex sentences.
   Games with Mo the train driver, Professor Bolt, Kim, Ben, Mia and the frog: Switch the Track, Runaway Wagon, Train Factory and Movie Train.
   An engine is a part that can stand alone; a wagon starts with because, when or if. A wrong answer is explained, then the child tries again.
   Written for old Android WebViews: ES2017 at most. */''' + s[j:]
s = s.replace('g3-conjunctions-2', ID)
if not SITE: s = s.replace('PREVIEW = false', 'PREVIEW = true')
D = json.loads(rd('data.json')); WB = json.loads(rd('wb.json')); A = {}; out = REPO + '/site/english/audio/' + ID
if SITE: os.makedirs(out, exist_ok=True)
keys = [l.split('|')[0] for l in rd('lines.txt').split('\n') if l]
for k in keys:
    if SITE: shutil.copy(H + '/' + k + '.mp3', out + '/g-' + k + '.mp3'); A[k] = 'audio/' + ID + '/g-' + k + '.mp3'
    else: A[k] = 'data:audio/mpeg;base64,' + base64.b64encode(open(H + '/' + k + '.mp3', 'rb').read()).decode()
s = re.sub(r'  var AUDIO = \{.*', lambda m: '  var AUDIO = ' + json.dumps(A) + ';', s, count=1)
s = re.sub(r'  var D = \{.*', lambda m: '  var D = ' + json.dumps(D, ensure_ascii=False) + ';', s, count=1)
cut('  function T(ms) {', '  var TOTAL = 0;', rd('run.js'))
old = rd('../cjg/art9.js'); assert old in s; s = s.replace(old, rd('../st/scenes.js') + rd('../st/train.js'))
G = rd('../cjg/games9.js')
G = re.sub(r'  window.__v9 = .*\n', '', G)
i = s.index('  function ban7('); j = s.index('  /* ---- saving, start and end ---- */')
def part(a, b): x = G.index(a); return G[x:G.index(b, x)]
keep = part('  function ban7(', '  /* ================= game 1') + part('  // every right word brings one more player', '  function beach9(') + G[G.index('  /* ---------- the band: an original'):]
tune = [72, 0, 76, 0, 79, 79, 76, 0, 74, 0, 77, 0, 81, 81, 77, 0, 79, 0, 83, 0, 86, 0, 83, 79, 84, 0, 79, 76, 72, 0, 0, 0, 81, 0, 77, 0, 72, 72, 77, 0, 79, 0, 76, 0, 72, 72, 76, 0, 77, 74, 71, 74, 79, 0, 77, 74, 72, 0, 76, 79, 84, 0, 0, 0]
chords = [[48, 64, 67, 72], [50, 65, 69, 74], [43, 62, 67, 71], [48, 64, 67, 72], [41, 65, 69, 72], [48, 64, 67, 72], [43, 62, 67, 71], [48, 64, 67, 72]]
keep = re.sub(r'CH9 = \[\[.*\]\];', 'CH9 = ' + json.dumps(chords) + ';', keep, count=1); keep = re.sub(r'  var TUNE9 = .*', '  var TUNE9 = ' + json.dumps(tune) + ';', keep, count=1); keep = keep.replace('an original island tune', 'an original train tune')
keep = keep.replace('for (var i = 0; i < q.n; i++) if (solo < 0 || solo === i) PART9[i](c, out, next, b);', 'for (var i = 0; i < q.n; i++) if (solo < 0 || solo === i) PART9[i](c, out, next, b);\n      [0, 1, 2, 3].forEach(function (z) { hit4(c, out, next + z * PB9 / 4, "bandpass", z % 2 ? 420 : 620, 0.07, z ? 0.12 : 0.24); });')
s = s[:i] + keep + rd('games10.js') + s[j:]
r("'Which fits? \"' + it.s + '\"'", "it.q || 'Which fits? \"' + it.s + '\"'"); r('tag: "t-j" + m,', 'tag: "t-t" + m,')
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '''  var TAGNAME = { "t-ts": ["simple sentences: one engine", "简单句：一个火车头"], "t-tc": ["compound sentences: two engines", "并列句：两个火车头"], "t-tx": ["complex sentences: one engine and one wagon", "复合句：一个火车头加一节小车厢"] };''' + s[j:]
s = s.replace('English Skills · Joining Words 2', 'English Skills · Sentence Train').replace('name: "Joining Words 2", nameZh: "从属连词 because, when, if"', 'name: "Sentence Train", nameZh: "简单句、并列句、复合句"')
r('Great job, bridge builder!', 'Great job, train driver!')
cut('  // after each game: something goes into', '  function nextBtn(cb', '')
i = s.index("""      '<svg class="museum\""""); j = s.index('"</svg>" +', i) + len('"</svg>" +')
s = s[:i] + """      '<svg class="museum" viewBox="20 70 460 224">' + '<rect x="20" y="286" width="460" height="8" rx="4" fill="#5B6B86"/>' + tr9("e1", "E", 140, "My party train!", "moface", { c: my10.c, w: 226, deco: deco10(my10) }) + tr9("e2", "W", 372, "Party gifts", "cake", { w: 190 }) + "</svg>" +""" + s[j:]
r('The party table is full! 派对桌摆满了！', 'Your train is ready for the next party! 你的火车准备好参加下一次派对啦！')
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + '''  stage.innerHTML = heroHTML({ kick: "Grade 3 Grammar", theme: "factory", title: "Sentence Train", zh: "简单句、并列句、复合句", icons: ["🚉", "🚃", "🏭", "🎬"], games: HERO,
    art: '<svg viewBox="0 60 480 260"><path d="M0 296 H480" stroke="#5B6B86" stroke-width="6"/>' + tr9("h1", "E", 134, "We clap", "clap", { c: 1, w: 206 }) + tr9("h2", "W", 366, "when Mia wins.", "miawin", { w: 206 }) + hook9("h3", 250) + '<g transform="translate(366 170)">' + mo(0, 0, 0.62) + cap9t(0, -57, 0.62) + "</g>" + "</svg>" });''' + s[j:]
s = s.replace(' party energy · 派对能量 ', ' steam power · 蒸汽能量 ')
css = rd('../st/train.css') + '''.dizzy10{animation:dz10 .3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes dz10{0%{transform:rotate(-14deg)}100%{transform:rotate(14deg)}}
.scr10{animation:scr10 6s linear infinite}@keyframes scr10{0%{transform:translateX(0)}100%{transform:translateX(150px)}}
#stage svg{-webkit-user-select:none;user-select:none}
.card.in10{background:#E3F6E8;border-color:#1F9E5A}
.st10:hover rect:first-child{fill:#FFF9E6}.pk10:hover rect:first-child{fill:#F3EEFF}
'''
# the smoke and the wheels of a train that already moves keep the reduced-motion rule of the page
s = s.replace('</style>', css + '</style>', 1)
assert 'Joining' not in s, [s[m.start()-50:m.start()+60] for m in re.finditer('Joining', s)][:3]
if not SITE:
    old = '$("go").onclick = function () { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); if (window.GameProgress) GameProgress.start("en-" + LEVEL_ID, "main"); startGame(0); };'
    assert s.count(old) == 1
    src = rd('../abg/build_g.py'); a = src.index('s = s.replace(old, old + r"""') + len('s = s.replace(old, old + r"""'); s = s.replace(old, old + src[a:src.index('""")', a)])
    s = s.replace('</style>', '.hstop.pjump{cursor:pointer}.hstop.pjump:hover{border-color:#1E2A4A}\n.pjbar i{cursor:pointer}.pjbar i:hover{background:#7A4FD8}\n.pnote{margin-top:8px;font-size:13px;font-weight:700;color:#7A4FD8;text-align:center}\n</style>', 1).replace('src="../', 'src="https://www.learning-english-fun.com/')
    s = s.replace('  window.__lefTest = {', '  window.__v9 = 1;\n  window.__lefTest = {')
open(REPO + '/site/english/' + ID + '.html' if SITE else H + '/games.html', 'w').write(s); print(len(s) // 1024, 'KB')
