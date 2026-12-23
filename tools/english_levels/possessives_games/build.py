# Builds the Lost and Found (possessives) games from the joining-words games page (cjg/build.py output). SITE=1 writes the site version.
import json, os, re, base64, shutil, subprocess
SITE = os.environ.get('SITE') == '1'; H = os.path.dirname(os.path.abspath(__file__)); REPO = '/home/user/learningenglishfun'; ID = 'g3-possessives'
s = open(REPO + '/site/english/g3-conjunctions-2.html').read(); prev = open(H + '/../cg2/games.html').read()
def rd(f): return open(H + '/' + f).read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
def cut(a, b, new):
    global s
    i = s.index(a); i = s.rindex('\n', 0, i) + 1; j = s.index(b, i); j = s.rindex('\n', 0, j) + 1; s = s[:i] + new + s[j:]
s = s.replace('<title>Joining Words 2 ·', '<title>Possessives ·')
r('<h1>Joining Words 2<small>从属连词 because, when, if · 三年级语法</small></h1>', '<h1>Bolt\'s Lost and Found<small>名词所有格 · 三年级语法</small></h1>')
i = s.index('/* English Skills'); j = s.index('*/', i) + 2
s = s[:i] + '''/* English Skills · Grade 3 grammar · Possessives.
   Games in Bolt's Lost and Found with Hook (the apostrophe), Whoosh the wind, Mo, Kim, Ben, Mia and the animals: Slide Delivery, Apostrophe Toss, Change Machine and Flashlight Detective.
   A wrong label shows what it really means (more owners run in, or two are blown away). A wrong answer is explained, then the child tries again.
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
old = rd('../cjg/art9.js'); assert old in s; s = s.replace(old, rd('../mt/scenes.js') + rd('../mt/train.js') + rd('../mt/cinema.js') + rd('../mp/post.js') + rd('../cs/studio.js') + rd('../lf/lost.js'))
G = rd('../cjg/games9.js')
q = rd('../mpg/games12.js'); P12 = q[q.index('  SFX.crash ='):q.index('  var GSFX')] + q[q.index('  // press, move, let go'):q.index('  // Commas on a board')]
G = re.sub(r'  window.__v9 = .*\n', '', G)
i = s.index('  function ban7('); j = s.index('  /* ---- saving, start and end ---- */')
def part(a, b): x = G.index(a); return G[x:G.index(b, x)]
keep = part('  function ban7(', '  /* ================= game 1') + part('  // every right word brings one more player', '  function beach9(') + G[G.index('  /* ---------- the band: an original'):]
tune = [67, 0, 72, 0, 76, 0, 79, 0, 77, 0, 76, 74, 72, 0, 0, 0, 69, 0, 74, 0, 77, 0, 81, 0, 79, 0, 77, 76, 74, 0, 0, 0, 76, 76, 0, 79, 84, 0, 83, 0, 81, 0, 79, 77, 76, 0, 0, 0, 74, 0, 77, 0, 76, 0, 74, 0, 72, 0, 79, 0, 84, 0, 0, 0]
chords = [[48, 64, 67, 72], [48, 64, 67, 72], [50, 65, 69, 74], [43, 62, 67, 71], [48, 64, 67, 72], [41, 65, 69, 72], [43, 62, 67, 71], [48, 64, 67, 72]]
keep = re.sub(r'CH9 = \[\[.*\]\];', 'CH9 = ' + json.dumps(chords) + ';', keep, count=1); keep = re.sub(r'  var TUNE9 = .*', '  var TUNE9 = ' + json.dumps(tune) + ';', keep, count=1); keep = keep.replace('an original island tune', 'an original movie tune')
keep = keep.replace('for (var i = 0; i < q.n; i++) if (solo < 0 || solo === i) PART9[i](c, out, next, b);', 'for (var i = 0; i < q.n; i++) if (solo < 0 || solo === i) PART9[i](c, out, next, b);\n      [0, 1, 2, 3].forEach(function (z) { hit4(c, out, next + z * PB9 / 4, "bandpass", z % 2 ? 420 : 620, 0.07, z ? 0.12 : 0.24); });')
s = s[:i] + keep + P12 + rd('games14.js') + s[j:]
r("'Which fits? \"' + it.s + '\"'", "it.q || 'Which fits? \"' + it.s + '\"'"); r('tag: "t-j" + m,', 'tag: "t-o" + m,')
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '''  var TAGNAME = { "t-om": ["what a possessive means", "所有格表示“谁的”"], "t-oo": ["singular noun: apostrophe and s", "单数名词：加 ’s"], "t-os": ["plural noun with s: only an apostrophe", "以 s 结尾的复数名词：只加 ’"], "t-oi": ["plural noun without s: apostrophe and s", "不以 s 结尾的复数名词：加 ’s"], "t-on": ["just a plural: no apostrophe", "只是复数：不加撇号"] };''' + s[j:]
s = s.replace('English Skills · Joining Words 2', 'English Skills · Lost and Found').replace('name: "Joining Words 2", nameZh: "从属连词 because, when, if"', 'name: "Bolt\'s Lost and Found", nameZh: "名词所有格"')
r('Great job, bridge builder!', 'Great job, detective!')
cut('  // after each game: something goes into', '  function nextBtn(cb', '')
i = s.index("""      '<svg class="museum\""""); j = s.index('"</svg>" +', i) + len('"</svg>" +')
s = s[:i] + """      '<svg class="museum" viewBox="0 0 600 330">' + room14({ g: 236, shelf: 1, sign: 1 }) + pic14(mine14(), 300, 300, 1.25) + hookAt14("he", 84, 196, 2) + whoosh14("we", 514, 190, 0.9, "happy") + "</svg>" +""" + s[j:]
r('The party table is full! 派对桌摆满了！', 'Everything is home again! 东西都回家了！')
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + '''  stage.innerHTML = heroHTML({ kick: "Grade 3 Grammar", theme: "factory", title: "Lost and Found", zh: "名词所有格", icons: ["🛝", "🪝", "⚙️", "🔦"], games: HERO,
    art: '<svg viewBox="0 0 480 300"><clipPath id="hcl"><rect width="480" height="300" rx="22"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(.9)">' + room14({ g: 236, shelf: 1 }) + "</g>" + '<rect x="110" y="12" width="260" height="46" rx="10" fill="#2F8F83" stroke="#14564E" stroke-width="4"/>' + tt9("LOST AND FOUND", 240, 44, 26, "#fff", 800) + tag14("hg", 268, 106, 230, 54, tt9("Mia’s hat", 6, 12, 33, "#1E2A4A", 700)) + gAt(88, 292, 0.86, prof(0, 0, 0.8)) + gAt(300, 290, 1, fig14("h1", "Mia", 1.5)) + gAt(300, 192, 1, thing14("hat", 1.1)) + gAt(402, 290, 1, mo(0, 0, 1)) + '<g class="bob12">' + hookAt14("hh", 196, 206, 2.1) + "</g>" + whoosh14("hw", 420, 150, 0.7, "blow") + "</g></svg>" });''' + s[j:]
s = s.replace(' party energy · 派对能量 ', ' detective power · 侦探能量 ')
css = rd('../mt/train.css') + rd('../mt/cinema.css') + rd('../mp/post.css') + rd('../cs/studio.css') + rd('../lf/lost.css') + '#fx{pointer-events:none}.cur14{transition:transform .45s ease-in;transform-box:fill-box;transform-origin:50% 0}' + '''.fly13{animation:fly13 1.4s ease-in-out infinite alternate}@keyframes fly13{0%{transform:translateY(-18px) rotate(-5deg)}100%{transform:translateY(-92px) rotate(5deg)}}.hid13{animation:hid13 1.2s ease-in-out infinite alternate}@keyframes hid13{0%{transform:translateX(26px)}100%{transform:translateX(-14px)}}
.sel12{animation:sel12 .4s ease-in-out infinite alternate}@keyframes sel12{0%{transform:scale(1)}100%{transform:scale(1.12)}}
.tip12{animation:tip12 .7s ease-out;transform-box:fill-box;transform-origin:0 0}@keyframes tip12{0%{transform:rotate(0)}40%{transform:rotate(24deg)}70%{transform:rotate(-8deg)}100%{transform:rotate(0)}}
.flm12{animation:flm12 .35s ease-in-out 2;transform-box:fill-box;transform-origin:50% 100%}@keyframes flm12{50%{transform:scale(1.5,1.6)}}
.zm12{animation:zm12 .8s ease-out both;transform-origin:300px 165px}@keyframes zm12{0%{transform:scale(1.5)}100%{transform:scale(1)}}
.ach12{animation:ach12 .7s ease-out;transform-box:fill-box;transform-origin:50% 100%}@keyframes ach12{0%{transform:rotate(0)}25%{transform:rotate(-5deg) scale(1.03)}45%{transform:rotate(5deg) scale(.97)}70%{transform:rotate(-2deg)}100%{transform:rotate(0)}}
.wng12{animation:wng12 .3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes wng12{0%{transform:scaleY(1)}100%{transform:scaleY(.55)}}
.rse12{animation:rse12 .9s cubic-bezier(.3,1.5,.5,1) both}@keyframes rse12{0%{transform:translateY(10px) scale(.4)}100%{transform:translateY(-46px) scale(1)}}
.sprg12{animation:sprg12 .5s ease-in-out infinite alternate}@keyframes sprg12{0%{transform:translateY(5px)}100%{transform:translateY(-14px)}}
.sng12{animation:sng12 .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}@keyframes sng12{0%{transform:rotate(-7deg)}100%{transform:rotate(7deg)}}.mth12{animation:mth12 .25s steps(2) infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes mth12{0%{transform:scaleY(1)}50%{transform:scaleY(.3)}}
.fw12{animation:fw12 1s ease-out both}@keyframes fw12{0%{transform:translate(0,0)}80%{transform:translate(var(--dx),var(--dy))}100%{transform:translate(var(--dx),calc(var(--dy) + 14px)) scale(.1)}}
.blk12{animation:blk12 .8s steps(2) infinite}@keyframes blk12{50%{fill:#fff}}
#stage svg{-webkit-user-select:none;user-select:none}
'''
r('function () { bagScreen(i, function () { startGame(i + 1); }); }', 'function () { if (i === GAMES.length - 1) return startGame(i + 1); bagScreen(i, function () { startGame(i + 1); }); }')
# the smoke and the wheels of a train that already moves keep the reduced-motion rule of the page
s = s.replace('</style>', css + '</style>', 1)
assert 'Comic Studio (' not in s and 'Joining' not in s, [s[m.start()-50:m.start()+60] for m in re.finditer('Joining', s)][:3]
if not SITE:
    old = '$("go").onclick = function () { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); if (window.GameProgress) GameProgress.start("en-" + LEVEL_ID, "main"); startGame(0); };'
    assert s.count(old) == 1
    src = rd('../abg/build_g.py'); a = src.index('s = s.replace(old, old + r"""') + len('s = s.replace(old, old + r"""'); s = s.replace(old, old + src[a:src.index('""")', a)])
    s = s.replace('</style>', '.hstop.pjump{cursor:pointer}.hstop.pjump:hover{border-color:#1E2A4A}\n.pjbar i{cursor:pointer}.pjbar i:hover{background:#7A4FD8}\n.pnote{margin-top:8px;font-size:13px;font-weight:700;color:#7A4FD8;text-align:center}\n</style>', 1).replace('src="../', 'src="https://www.learning-english-fun.com/')
    s = s.replace('  window.__lefTest = {', '  window.__v9 = 1; window.__own = mine14;\n  window.__lefTest = {')
import re as _re
s = _re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Grade 3 grammar: possessives. Take lost things back to their owners and put every apostrophe in the right place. Four games.">', s, count=1)
open(REPO + '/site/english/' + ID + '.html' if SITE else H + '/games.html', 'w').write(s); print(len(s) // 1024, 'KB')
