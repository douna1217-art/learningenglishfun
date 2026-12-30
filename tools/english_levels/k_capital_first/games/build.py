# every sound word (Sh, Hm, Fffff, Achoo ...) is found, said as a sound and heard alone; a wrong one stops the build
if 'scan' not in __import__('sys').argv and __import__('subprocess').run(['python3', '/home/user/learningenglishfun/tools/english_levels/fixono.py', __import__('os').path.dirname(__import__('os').path.abspath(__file__))], env=dict(__import__('os').environ, BANK=__import__('os').path.dirname(__import__('os').path.abspath(__file__)) + '/../ono/bank')).returncode: raise SystemExit('SOUND WORD WRONG')
# Builds The Big Blue Letter (a sentence starts with a capital letter; Kindergarten) games from the joining-words games page (cjg/build.py output). SITE=1 writes the site version.
import json, os, re, base64, shutil, subprocess
SITE = os.environ.get('SITE') == '1'; H = os.path.dirname(os.path.abspath(__file__)); REPO = '/home/user/learningenglishfun'; ID = 'k-capital-first'
s = open(REPO + '/site/english/g3-conjunctions-2.html').read(); prev = open(H + '/../cg2/games.html').read()
def rd(f): return open(H + '/' + f).read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
def cut(a, b, new):
    global s
    i = s.index(a); i = s.rindex('\n', 0, i) + 1; j = s.index(b, i); j = s.rindex('\n', 0, j) + 1; s = s[:i] + new + s[j:]
s = s.replace('<title>Joining Words 2 ·', '<title>Capital letter first ·')
r('<h1>Joining Words 2<small>从属连词 because, when, if · 三年级语法</small></h1>', '<h1>The Big Blue Letter<small>句首的大写字母 · 幼儿园语法</small></h1>')
i = s.index('/* English Skills'); j = s.index('*/', i) + 2
s = s[:i] + '''/* English Skills · Kindergarten grammar · a sentence starts with a capital letter (L.K.2.a).
   The Big Blue Letter: The Marching Band, Hide and Seek, The Music Box and Two Little Trains; the cards of the bird post get ready. The child cannot read: every task is heard, pictures are the answer, and nothing stops inside a game.
   Written for old Android WebViews: ES2017 at most. */''' + s[j:]
s = s.replace('g3-conjunctions-2', ID)
if not SITE: s = s.replace('PREVIEW = false', 'PREVIEW = true')
D = json.loads(rd('data.json')); WB = json.loads(rd('wb.json'));
for q in D['G4']: q['T'] = [w[1] for w in WB['s_' + q['id']]]; assert len(q['T']) == len(q['W']), q
A = {}; out = REPO + '/site/english/audio/' + ID
if SITE: os.makedirs(out, exist_ok=True)
keys = [l.split('|')[0] for l in rd('lines.txt').split('\n') if l] + list(json.loads(rd('gaps.json'))) + ['song_plain']  # the songs come from song/sing.py
for k in keys:
    if SITE: shutil.copy(H + '/' + k + '.mp3', out + '/g-' + k + '.mp3'); A[k] = 'audio/' + ID + '/g-' + k + '.mp3'
    else: A[k] = 'data:audio/mpeg;base64,' + base64.b64encode(open(H + '/' + k + '.mp3', 'rb').read()).decode()
s = re.sub(r'  var AUDIO = \{.*', lambda m: '  var AUDIO = ' + json.dumps(A) + ';', s, count=1)
s = re.sub(r'  var D = \{.*', lambda m: '  var D = ' + json.dumps(D, ensure_ascii=False) + ';', s, count=1)
cut('  function T(ms) {', '  var TOTAL = 0;', rd('run.js'))
old = rd('../cjg/art9.js'); assert old in s; s = s.replace(old, rd('../mt/scenes.js') + rd('../mt/train.js') + rd('../mt/cinema.js') + rd('../mp/post.js') + rd('../cs/studio.js') + rd('../lf/lost.js') + rd('../cn/herd.js') + rd('../cr/mirror.js') + rd('../cp/camp.js') + rd('../fc/circus.js') + rd('../wm/wish.js') + rd('../mp/map.js') + rd('../tb/bike.js') + rd('../sg/snow.js') + rd('../mk/mask.js') + rd('../od/day.js') + rd('../pd/plain.js') + rd('../rd/radio.js') + rd('../ge/grandma.js') + rd('../hb/boom.js') + rd('../hc/whale.js') + rd('../hd/accordion.js') + rd('../he/garden.js') + rd('../hf/hotel.js') + rd('../hh/castle.js') + rd('../hhg/art36g.js') + rd('../hi/harbor.js') + rd('../hj/dict.js') + rd('../ia/town.js') + rd('../ib/sport.js') + rd('../ic/pond.js') + rd('../id/shop.js') + rd('../ie/theater.js') + rd('../iq/quad.js') + rd('../if/walkie.js') + rd('../ig/bubble.js') + rd('../ih/shoe.js') + rd('../ii/cake.js') + rd('../ij/dino.js') + rd('../ik/tmw.js') + rd('../il/pet.js') + rd('../im/cloth.js') + rd('../in/far.js') + rd('art_pre.js') + rd('../hide/hide.js') + rd('../moon/moon.js') + rd('../rest/rest.js') + rd('../farm/farm.js'))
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
s = s[:i] + keep + P12 + rd('head.js') + rd('base.js') + rd('art38g.js') + rd('art41g.js') + rd('art0.js') + rd('games41a.js') + rd('art60h.js') + rd('art61h.js') + rd('art61n.js') + rd('art62n.js') + rd('../rock/rock.js') + rd('../hum/hum.js') + rd('art64n.js') + rd('../seed/seed.js') + rd('art65l.js') + rd('art65n.js') + rd('../box/box.js') + rd('art66n.js') + rd('../kj/jam.js') + rd('../kk/ted.js') + rd('art69.js') + rd('../kv/act.js') + rd('art71.js') + rd('../kw/ship.js') + rd('art73.js') + rd('../kx/farm.js') + rd('../ky/fox.js') + rd('art75.js') + rd('../kz/knock.js') + rd('../k8/party.js') + rd('../k9/socks.js') + rd('../ka/box.js') + rd('../kb/shelf.js') + rd('../kc/sock.js') + rd('../kd/soup.js') + rd('../ke/plan.js') + rd('../kf/foggy.js') + rd('../kg16/letter.js') + rd('art109.js') + rd('g0.js') + rd('g0k.js') + rd('g1.js') + rd('g2.js') + rd('g3.js') + rd('g4.js') + rd('party109.js') + s[j:]
r("'Which fits? \"' + it.s + '\"'", "it.q || 'Which fits? \"' + it.s + '\"'"); r('tag: "t-j" + m,', 'tag: "t-kg" + m,')
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '''  var TAGNAME = { "t-kga": ["the first word leads: the marching band", "谁走在最前面：小小鼓队"], "t-kgb": ["small and capital letters: hide and seek", "小写和大写字母：捉迷藏"], "t-kgc": ["a small letter in the middle: the music box", "句子中间用小写：八音盒"], "t-kgd": ["the next sentence starts: two little trains", "下一句从哪里开始：两列小火车"] };''' + s[j:]
s = s.replace('English Skills · Joining Words 2', "English Skills · The Big Blue Letter").replace('name: "Joining Words 2", nameZh: "从属连词 because, when, if"', 'name: "The Big Blue Letter", nameZh: "句首的大写字母"')
r('Great job, bridge builder!', 'You can start a sentence with a capital letter!')
cut('  // after each game: something goes into', '  function nextBtn(cb', '')
i = s.index("""      '<svg class="museum\""""); j = s.index('"</svg>" +', i) + len('"</svg>" +')
s = s[:i] + """      '<svg class="museum" viewBox="0 0 600 330">' + '<g transform="translate(300 168)">' + photo17("fp", mine17()) + "</g>" + "</svg>" + tzr67() +""" + s[j:]
r('The party table is full! 派对桌摆满了！', 'The bird post is ready! 小鸟邮局准备好了！')
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + '''  stage.innerHTML = heroHTML({ kick: "Kindergarten Grammar", theme: "words", title: "The Big Blue Letter", zh: "大大的蓝字母：句子的第一个字母要大写。", icons: ["🥁", "🪶", "🎵", "🚂"], games: HERO,
    art: her109() });''' + s[j:]
r('    say("done");', '    tz67();')
s = s.replace(' party energy · 派对能量 ', ' party power · 派对能量 ')
css = rd('../k9/socks.css') + rd('../ka/box.css') + rd('../kb/shelf.css') + rd('../kc/sock.css') + rd('../kd/soup.css') + rd('../ke/plan.css') + rd('../kf/foggy.css') + rd('art109.css') + rd('../mt/train.css') + rd('../mt/cinema.css') + rd('../mp/post.css') + rd('../cs/studio.css') + rd('../lf/lost.css') + rd('../ts/tail.css') + rd('../cn/herd.css') + rd('../cr/mirror.css') + rd('../cp/camp.css') + rd('../fc/circus.css') + rd('../wm/wish.css') + rd('../mp/map.css') + rd('../tb/bike.css') + rd('../sg/snow.css') + rd('../mk/mask.css') + rd('../od/day.css') + rd('../pd/plain.css') + rd('../rd/radio.css') + rd('../ge/grandma.css') + rd('../hb/boom.css') + rd('../hc/whale.css') + rd('../hd/accordion.css') + rd('../he/garden.css') + rd('../hf/hotel.css') + rd('../hh/castle.css') + rd('../hi/harbor.css') + rd('../hig/games.css') + rd('../hj/dict.css') + rd('../hjg/games.css') + rd('../ie/theater.css') + rd('../if/walkie.css') + rd('../ig/bubble.css') + rd('../ih/shoe.css') + rd('../ii/cake.css') + rd('../ij/dino.css') + rd('../ik/tmw.css') + rd('../il/pet.css') + rd('../im/cloth.css') + rd('../in/far.css') + rd('../hide/hide.css') + rd('../moon/moon.css') + rd('games.css') + rd('games59n.css') + rd('games61n.css') + rd('games62n.css') + rd('../hum/hum.css') + rd('games64n.css') + rd('../seed/seed.css') + rd('games65n.css') + rd('../box/box.css') + rd('games66n.css') + rd('../kj/jam.css') + rd('../kk/ted.css') + rd('../kv/act.css') + rd('../kx/farm.css') + rd('../ky/fox.css') + rd('../kz/knock.css') + rd('games69.css') + '.nt18{animation:nt18 2.2s ease-out both}@keyframes nt18{0%{transform:translate(0,0) scale(.3)}25%{transform:translate(8px,-18px) scale(1)}80%{transform:translate(-8px,-52px) scale(1)}100%{transform:translate(4px,-64px) scale(0)}}' + '.shad18 .foam17 *,.shad18 .shp18 *{fill:#A08BD0!important;stroke:#7A62B4!important}' + '.tlt17{transition:transform .28s ease-in}.tlt17.on{transform:rotate(128deg)}.trn17{transition:transform .2s ease-out}' + '.hear15{font:inherit;font-weight:800;font-size:18px;color:#1E2A4A;background:#FFF1CF;border:3px solid #B8863B;border-radius:14px;padding:8px 18px;margin:8px 0;cursor:pointer}.hear15 small{font-size:13px;color:#4A5878}#fx{pointer-events:none}.cur14{transition:transform .45s ease-in;transform-box:fill-box;transform-origin:50% 0}' + '''.fly13{animation:fly13 1.4s ease-in-out infinite alternate}@keyframes fly13{0%{transform:translateY(-18px) rotate(-5deg)}100%{transform:translateY(-92px) rotate(5deg)}}.hid13{animation:hid13 1.2s ease-in-out infinite alternate}@keyframes hid13{0%{transform:translateX(26px)}100%{transform:translateX(-14px)}}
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
r('function () { bagScreen(i, function () { startGame(i + 1); }); }', 'function () { if (i === GAMES.length - 1) return startGame(i + 1); flw79(i, function () { startGame(i + 1); }); }')
# the smoke and the wheels of a train that already moves keep the reduced-motion rule of the page
s = s.replace('</style>', css + '</style>', 1)
s = s.replace("三年级", "幼儿园")
import sys; sys.path.insert(0, H + '/..'); from sayfix import fix; s = fix(s)
assert 'Tail Shop' not in s and 'Grade 3' not in re.sub('<meta name=.description.*', '', s, count=1), [s[m.start()-60:m.start()+60] for m in re.finditer('Grade 3|Tail Shop', s)]
assert 'Comic Studio (' not in s and 'Joining' not in s, [s[m.start()-50:m.start()+60] for m in re.finditer('Joining', s)][:3]
if not SITE:
    old = '$("go").onclick = function () { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); if (window.GameProgress) GameProgress.start("en-" + LEVEL_ID, "main"); startGame(0); };'
    assert s.count(old) == 1
    src = rd('../abg/build_g.py'); a = src.index('s = s.replace(old, old + r"""') + len('s = s.replace(old, old + r"""'); s = s.replace(old, old + src[a:src.index('""")', a)])
    s = s.replace('</style>', '.hstop.pjump{cursor:pointer}.hstop.pjump:hover{border-color:#1E2A4A}\n.pjbar i{cursor:pointer}.pjbar i:hover{background:#7A4FD8}\n.pnote{margin-top:8px;font-size:13px;font-weight:700;color:#7A4FD8;text-align:center}\n</style>', 1).replace('src="../', 'src="https://www.learning-english-fun.com/')
    s = s.replace('  window.__lefTest = {', '  window.__v9 = 1; window.__own = mine17; window.__ev = function (c) { return eval(c); };\n  window.__lefTest = {')
import re as _re
s = _re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Kindergarten grammar: a sentence starts with a capital letter. Four listening games: the marching band, hide and seek, the music box and two little trains.">', s, count=1)
# the site uses its own fonts: Google Fonts is blocked in mainland China
if SITE: s = re.sub(r'<link[^>]*fonts\.googleapis\.com/css2[^>]*>', '<link href="/fonts/fonts.css" rel="stylesheet">', re.sub(r'<link rel="preconnect"[^>]*fonts\.[^>]*>\n?', '', s)); assert 'fonts.googleapis' not in s and '/fonts/fonts.css' in s
if not SITE:
    import base64 as _b64
    F = '/home/user/learningenglishfun/site/fonts/'; ft = '<style>' + _re.sub(r'url\(([\w-]+\.woff2)\)', lambda m: 'url(data:font/woff2;base64,' + _b64.b64encode(open(F + m.group(1), 'rb').read()).decode() + ')', open(F + 'fonts.css').read()) + '</style>'
    s = _re.sub(r'<link rel="preconnect"[^>]*fonts\.[^>]*>\n?', '', s); n0 = len(s); s = _re.sub(r'<link[^>]*(?:fonts\.googleapis\.com/css2|/fonts/fonts\.css)[^>]*>', lambda m: ft, s, count=1); assert len(s) > n0
open(REPO + '/site/english/' + ID + '.html' if SITE else H + '/games.html', 'w').write(s); print(len(s) // 1024, 'KB')
