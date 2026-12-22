# Builds the Movie House (title capitals) games from the joining-words games page (cjg/build.py output). SITE=1 writes the site version.
import json, os, re, base64, shutil, subprocess
SITE = os.environ.get('SITE') == '1'; H = os.path.dirname(os.path.abspath(__file__)); REPO = '/home/user/learningenglishfun'; ID = 'g3-title-capitals'
s = open(REPO + '/site/english/g3-conjunctions-2.html').read(); prev = open(H + '/../cg2/games.html').read()
def rd(f): return open(H + '/' + f).read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
def cut(a, b, new):
    global s
    i = s.index(a); i = s.rindex('\n', 0, i) + 1; j = s.index(b, i); j = s.rindex('\n', 0, j) + 1; s = s[:i] + new + s[j:]
s = s.replace('<title>Joining Words 2 ·', '<title>Capital Letters in Titles ·')
r('<h1>Joining Words 2<small>从属连词 because, when, if · 三年级语法</small></h1>', '<h1>Movie House<small>标题的大写规则 · 三年级语法</small></h1>')
i = s.index('/* English Skills'); j = s.index('*/', i) + 2
s = s[:i] + '''/* English Skills · Grade 3 grammar · Capital letters in titles.
   Games in Bolt's Movie House with Mo the usher, Kim, Ben, Mia and the frog: Light Up the Sign, Poster Detective, Red Carpet and Little Director.
   First word, last word and star words are big; little words in the middle are small. A wrong answer is explained, then the child tries again.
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
old = rd('../cjg/art9.js'); assert old in s; s = s.replace(old, rd('../mt/scenes.js') + rd('../mt/train.js') + rd('../mt/cinema.js'))
G = rd('../cjg/games9.js')
G = re.sub(r'  window.__v9 = .*\n', '', G)
i = s.index('  function ban7('); j = s.index('  /* ---- saving, start and end ---- */')
def part(a, b): x = G.index(a); return G[x:G.index(b, x)]
keep = part('  function ban7(', '  /* ================= game 1') + part('  // every right word brings one more player', '  function beach9(') + G[G.index('  /* ---------- the band: an original'):]
tune = [67, 0, 72, 0, 76, 0, 79, 0, 77, 0, 76, 74, 72, 0, 0, 0, 69, 0, 74, 0, 77, 0, 81, 0, 79, 0, 77, 76, 74, 0, 0, 0, 76, 76, 0, 79, 84, 0, 83, 0, 81, 0, 79, 77, 76, 0, 0, 0, 74, 0, 77, 0, 76, 0, 74, 0, 72, 0, 79, 0, 84, 0, 0, 0]
chords = [[48, 64, 67, 72], [48, 64, 67, 72], [50, 65, 69, 74], [43, 62, 67, 71], [48, 64, 67, 72], [41, 65, 69, 72], [43, 62, 67, 71], [48, 64, 67, 72]]
keep = re.sub(r'CH9 = \[\[.*\]\];', 'CH9 = ' + json.dumps(chords) + ';', keep, count=1); keep = re.sub(r'  var TUNE9 = .*', '  var TUNE9 = ' + json.dumps(tune) + ';', keep, count=1); keep = keep.replace('an original island tune', 'an original movie tune')
keep = keep.replace('for (var i = 0; i < q.n; i++) if (solo < 0 || solo === i) PART9[i](c, out, next, b);', 'for (var i = 0; i < q.n; i++) if (solo < 0 || solo === i) PART9[i](c, out, next, b);\n      [0, 1, 2, 3].forEach(function (z) { hit4(c, out, next + z * PB9 / 4, "bandpass", z % 2 ? 420 : 620, 0.07, z ? 0.12 : 0.24); });')
s = s[:i] + keep + rd('games11.js') + s[j:]
r("'Which fits? \"' + it.s + '\"'", "it.q || 'Which fits? \"' + it.s + '\"'"); r('tag: "t-j" + m,', 'tag: "t-m" + m,')
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '''  var TAGNAME = { "t-mf": ["the first word is big", "第一个词要大写"], "t-ms": ["star words are big", "重要的词要大写"], "t-ml": ["little words in the middle are small", "中间的小词要小写"], "t-me": ["the last word is big", "最后一个词要大写"] };''' + s[j:]
s = s.replace('English Skills · Joining Words 2', 'English Skills · Movie House').replace('name: "Joining Words 2", nameZh: "从属连词 because, when, if"', 'name: "Movie House", nameZh: "标题的大写规则"')
r('Great job, bridge builder!', 'Great job, movie boss!')
cut('  // after each game: something goes into', '  function nextBtn(cb', '')
i = s.index("""      '<svg class="museum\""""); j = s.index('"</svg>" +', i) + len('"</svg>" +')
s = s[:i] + """      '<svg class="museum" viewBox="0 0 600 330">' + street10() + marq10("mqe", 34, 28, 532, 122, 1) + row10("twe", ownTitle().split(" "), lay10(ownTitle().split(" "), 300, 88, 492, 33, 10), "on") + screen10("scre", 300, 166, 0.86, ownPic(), 1) + "</svg>" +""" + s[j:]
r('The party table is full! 派对桌摆满了！', 'Your movie is on every night! 你的电影每晚都放映！')
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + '''  stage.innerHTML = heroHTML({ kick: "Grade 3 Grammar", theme: "factory", title: "Movie House", zh: "标题的大写规则", icons: ["💡", "🔍", "⭐", "🎬"], games: HERO,
    art: '<svg viewBox="0 0 480 300"><clipPath id="hcl"><rect width="480" height="300" rx="22"/></clipPath><g clip-path="url(#hcl)"><g transform="translate(-30 -6) scale(.93)">' + street10() + marq10("mqh", 70, 8, 460, 136, 1) + row10("twh", ["The", "Cat", "and", "the", "Fish"], lay10(["The", "Cat", "and", "the", "Fish"], 300, 76, 400, 28, 9, 1.75), "on") + screen10("scrh", 300, 152, 0.9, "catfish", 1) + '<g transform="translate(130 300)">' + mou10(0.72) + '</g><g transform="translate(474 300)">' + prof(0, 0, 0.62) + "</g></g></g></svg>" });''' + s[j:]
s = s.replace(' party energy · 派对能量 ', ' movie lights · 灯光能量 ')
css = rd('../mt/train.css') + rd('../mt/cinema.css') + '''.dizzy10{animation:dz10 .3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes dz10{0%{transform:rotate(-14deg)}100%{transform:rotate(14deg)}}
.mgn11{transform:scale(1.28)}.nono11{animation:nono11 .35s ease-in-out infinite alternate}@keyframes nono11{0%{transform:translateX(-9px)}100%{transform:translateX(9px)}}
.aliv11{animation:aliv11 .7s cubic-bezier(.3,1.6,.5,1) 2;transform-box:fill-box;transform-origin:50% 100%}@keyframes aliv11{0%,100%{transform:scale(1)}45%{transform:scale(1.07,.96)}70%{transform:scale(.97,1.05)}}
.crp11{transition:transform .45s ease-in;transform-box:fill-box;transform-origin:50% 0}.crp11.rol11{transform:scaleY(.12)}.spn11{animation:spn11 .7s linear;transform-box:fill-box;transform-origin:50% 50%}@keyframes spn11{0%{transform:rotate(0)}100%{transform:rotate(720deg)}}
.stuk11{animation:stuk11 .14s linear infinite}@keyframes stuk11{0%{transform:translateY(-3px)}100%{transform:translateY(4px)}}.stuk11 *{animation-play-state:paused}
.moon11{animation:moon11 2.4s ease-in-out infinite}@keyframes moon11{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-30px) rotate(4deg)}}
.pcn11{animation:pcn11 .9s ease-out both}@keyframes pcn11{0%{transform:translate(0,0)}60%{transform:translate(var(--dx),-90px)}100%{transform:translate(calc(var(--dx)*1.5),-10px);opacity:0}}
#stage svg{-webkit-user-select:none;user-select:none}
'''
r('function () { bagScreen(i, function () { startGame(i + 1); }); }', 'function () { if (i === GAMES.length - 1) return startGame(i + 1); bagScreen(i, function () { startGame(i + 1); }); }')
# the smoke and the wheels of a train that already moves keep the reduced-motion rule of the page
s = s.replace('</style>', css + '</style>', 1)
assert 'Joining' not in s, [s[m.start()-50:m.start()+60] for m in re.finditer('Joining', s)][:3]
if not SITE:
    old = '$("go").onclick = function () { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); if (window.GameProgress) GameProgress.start("en-" + LEVEL_ID, "main"); startGame(0); };'
    assert s.count(old) == 1
    src = rd('../abg/build_g.py'); a = src.index('s = s.replace(old, old + r"""') + len('s = s.replace(old, old + r"""'); s = s.replace(old, old + src[a:src.index('""")', a)])
    s = s.replace('</style>', '.hstop.pjump{cursor:pointer}.hstop.pjump:hover{border-color:#1E2A4A}\n.pjbar i{cursor:pointer}.pjbar i:hover{background:#7A4FD8}\n.pnote{margin-top:8px;font-size:13px;font-weight:700;color:#7A4FD8;text-align:center}\n</style>', 1).replace('src="../', 'src="https://www.learning-english-fun.com/')
    s = s.replace('  window.__lefTest = {', '  window.__v9 = 1; window.ownTitle = ownTitle;\n  window.__lefTest = {')
open(REPO + '/site/english/' + ID + '.html' if SITE else H + '/games.html', 'w').write(s); print(len(s) // 1024, 'KB')
