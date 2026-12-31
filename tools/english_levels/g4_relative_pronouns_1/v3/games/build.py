# every sound word (Sh, Hm, Fffff, Achoo ...) is found, said as a sound and heard alone; a wrong one stops the build
import json, os, re, base64, shutil, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); REPO = '/home/user/learningenglishfun'; SITE = os.environ.get('SITE') == '1'; ID = 'g4-relative-pronouns-1'
if subprocess.run(['python3', REPO + '/tools/english_levels/fixono.py', H], env=dict(os.environ, BANK=H + '/../ono/bank')).returncode: raise SystemExit('SOUND WORD WRONG')
# Builds the games page of The Robot Who Forgot Everyone (Grade 4, who / which / that). The frame of the page (voice, pause, stars, saving, start screen) comes from k-end-marks.html;
# shake.js leaves out everything this level does not use. SITE=1 writes the site version.
s = open(REPO + '/site/english/k-end-marks.html').read(); s = re.sub(r'<script>window\.VOICE_PACK = .*?</script><script>/\* voice-pack \*/.*?</script>\n', '', s, flags=re.S)
def rd(f): return open(H + '/' + f).read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:80], s.count(a)); s = s.replace(a, b)
def cut(a, b, new):
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + new + s[j:]
cut('<title>', '</title>', '<title>Who, Which, That · English Skills'); r('<h1>Three Strange Tracks<small>句末标点 · 幼儿园语法</small></h1>', '<h1>The Robot Who Forgot Everyone<small>关系代词 who, which, that · 四年级语法</small></h1>')
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Grade 4 grammar: relative pronouns who, which and that. Four games: memory tubes, one chair, plug it in and step forward.">', s, count=1)
cut('/* English Skills', '*/', '''/* English Skills · Grade 4 grammar · relative pronouns who, which, that (L.4.1.a).
   The Robot Who Forgot Everyone: Memory Tubes, One Chair!, Plug It In and Step Forward!; then the song.
   Written for old Android WebViews: ES2017 at most. '''); s = s.replace('k-end-marks', ID)
if not SITE: r('PREVIEW = false', 'PREVIEW = true')
A = {}; out = REPO + '/site/english/audio/' + ID; GAPS = json.loads(rd('gaps.json')); parts = {x for v in GAPS.values() for x in v}
keys = [k for k in (l.split('|')[0] for l in rd('lines.txt').split('\n') if l) if k not in parts] + list(GAPS) + ['song_plain']
if SITE: os.makedirs(out, exist_ok=True)
for k in keys:
    f = H + '/' + k + '.mp3'; f = H + '/../gas/song_plain.mp3' if k == 'song_plain' else f
    if k == 'song_plain' and not os.path.exists(f): print('NO SONG YET'); continue
    if SITE: shutil.copy(f, out + '/g-' + k + '.mp3'); A[k] = 'audio/' + ID + '/g-' + k + '.mp3'
    else: A[k] = 'data:audio/mpeg;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
s = re.sub(r'  var AUDIO = \{.*', lambda m: '  var AUDIO = ' + json.dumps(A) + ';', s, count=1); s = re.sub(r'  var D = \{.*', lambda m: '  var D = ' + json.dumps(json.loads(rd('data.json')), ensure_ascii=False) + ';', s, count=1)
i = s.index('  function newRun() {'); i = s.rindex('  function T(ms)', 0, i); j = s.index('  var TOTAL = 0;', i); s = s[:i] + rd('run.js') + s[j:]
i = s.index('  /* ================= game 1: The Tangled Tracks'); j = s.index('  /* ---- saving, start and end ---- */', i)
s = s[:i] + ''.join(rd(f) for f in ['../ga/bolt4.js', 'art4.js', 'kit4.js', 'g1.js', 'g2.js', 'g3.js', 'g4.js', 'song4.js']) + s[j:]
r('if (i === GAMES.length - 1) return startGame(i + 1); flw79(i, function () { startGame(i + 1); });', 'startGame(i + 1);'); r('function good(h, zh) { replayPic(); ', 'function good(h, zh) { ')
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '''  var TAGNAME = { "t-g4aa": ["who for a person, which for a thing or an animal", "人用 who，东西和动物用 which"], "t-g4ab": ["say enough, so that only one fits", "说清楚，只剩一个符合"], "t-g4ac": ["put the clause after the right noun", "从句跟在它说明的名词后面"], "t-g4ad": ["read every word of a clause", "读懂从句里的每个词"] };''' + s[j:]
s = s.replace('English Skills · Three Strange Tracks', 'English Skills · The Robot Who Forgot Everyone').replace('name: "Three Strange Tracks", nameZh: "句末标点"', 'name: "The Robot Who Forgot Everyone", nameZh: "关系代词 who, which, that"')
r('miss <= 2 ? 3 : miss <= 6 ? 2 : 1', 'miss <= 4 ? 3 : miss <= 10 ? 2 : 1'); r('You know the three end marks!', 'You are the friend who helped Bolt!'); r(' party power · 派对能量 ', ' memory power · 记忆能量 ')
i = s.index("""      '<svg class="museum\""""); j = s.index('tzr67() +', i) + len('tzr67() +'); s = s[:i] + """      '<svg class="museum" viewBox="0 0 600 330">' + las4() + "</svg>" +""" + s[j:]
i = s.index("""      '<div class="msg">You finished Kindergarten!"""); j = s.index('\n', i); s = s[:i] + s[j + 1:]
r('    showEnd();\n    tz67();', '    showEnd();')
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + '''  stage.innerHTML = heroHTML({ kick: "Grade 4 Grammar", theme: "words", title: "The Robot Who Forgot Everyone", zh: "忘了所有人的机器人：关系代词 who, which, that。", icons: ["🫧", "🪑", "🔌", "🔎"], games: HERO,
    art: her4() });''' + s[j:]
s = s.replace('</style>', rd('g4.css') + '</style>', 1); s = s.replace('幼儿园', '四年级')
if not SITE:
    old = '$("go").onclick = function () { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); if (window.GameProgress) GameProgress.start("en-" + LEVEL_ID, "main"); startGame(0); };'
    src = rd('../abg/build_g.py'); a = src.index('s = s.replace(old, old + r"""') + len('s = s.replace(old, old + r"""'); r(old, old + src[a:src.index('""")', a)])
    s = s.replace('</style>', '.hstop.pjump{cursor:pointer}.hstop.pjump:hover{border-color:#1E2A4A}\n.pjbar i{cursor:pointer}.pjbar i:hover{background:#7A4FD8}\n.pnote{margin-top:8px;font-size:13px;font-weight:700;color:#7A4FD8;text-align:center}\n</style>', 1).replace('src="../', 'src="https://www.learning-english-fun.com/')
    s = s.replace('  window.__lefTest = {', '  window.__ev = function (c) { return eval(c); };\n  window.__lefTest = {', 1); F = REPO + '/site/fonts/'
    ft = '<style>' + re.sub(r'url\(([\w-]+\.woff2)\)', lambda m: 'url(data:font/woff2;base64,' + base64.b64encode(open(F + m.group(1), 'rb').read()).decode() + ')', open(F + 'fonts.css').read()) + '</style>'
    r('<link href="/fonts/fonts.css" rel="stylesheet">', ''); s = s.replace('</head>', ft + '</head>', 1)
open(H + '/_raw.html', 'w').write(s); to = REPO + '/site/english/' + ID + '.html' if SITE else H + '/games.html'; print(subprocess.run(['node', H + '/shake.js', H + '/_raw.html', to], capture_output=True, text=True)); os.remove(H + '/_raw.html'); print(os.path.getsize(to) // 1024, 'KB')
t = open(to).read(); L = [t[m.start() - 60:m.start() + 60] for m in re.finditer('Kindergarten|Three Strange|句末|幼儿园', re.sub(r'data:[a-z/0-9]+;base64,[A-Za-z0-9+/=]+', '', t))]; assert not L, L[:4]
