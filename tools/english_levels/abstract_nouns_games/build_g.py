# Builds the Concrete & Abstract Nouns game page from the live Level 5 game page (its player, progress bar,
# look-back, party bag, saving and end screen), with this level's own data, art and games.
# SITE=1 writes site/english/g3-abstract-nouns.html with audio files; otherwise a one-file preview with audio inside.
import json, os, re, base64, shutil
H = os.path.dirname(os.path.abspath(__file__))
REPO = '/home/user/learningenglishfun'
SITE = os.environ.get('SITE') == '1'
s = open(REPO + '/site/english/g3-verb-tenses.html').read()
LESSON = open(H + '/../ab/art_ab.js').read().split('\n')
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
def cut(a, b, new):
    """replace from the line holding a up to (not including) the line holding b"""
    global s
    i = s.index(a); i = s.rindex('\n', 0, i) + 1
    j = s.index(b, i); j = s.rindex('\n', 0, j) + 1
    s = s[:i] + new + s[j:]

r('<title>Past, Present &amp; Future · English Skills</title>', '<title>Concrete &amp; Abstract Nouns · English Skills</title>')
r('<h1>Past, Present &amp; Future<small>一般过去时、一般现在时、一般将来时 · 三年级语法</small></h1>', '<h1>Concrete &amp; Abstract Nouns<small>具体名词和抽象名词 · 三年级语法</small></h1>')
i = s.index('/* English Skills'); j = s.index('*/', i) + 2
s = s[:i] + '''/* English Skills · Grade 3 grammar · Concrete and abstract nouns (Level 3).
   Games with Professor Bolt, Kim and Mo: 1 Mo's Claw Machine (8), 2 Firefly Night (6), 3 Word Smoothie Bar (6), 4 Kim's Feelings Theater (8).
   Items are drawn at random from larger pools. A wrong answer is explained, then the child tries again (the question counts as missed).
   Written for old Android WebViews: ES2017 at most. */''' + s[j:]
r('var LEVEL_ID = "g3-verb-tenses", PREVIEW = false, LESSON_URL = "g3-verb-tenses-lesson.html";',
  'var LEVEL_ID = "g3-abstract-nouns", PREVIEW = %s, LESSON_URL = "g3-abstract-nouns-lesson.html";' % ('false' if SITE else 'true'))

# audio
D = json.load(open(H + '/data.json'))
keys = list(D['GEN']) + [it[f][0] for it in D['G1'] for f in ('say', 'ok', 'no')] + [it[f][0] for it in D['G2'] for f in ('say', 'ok')] + sorted(set(v[0] for it in D['G2'] for v in it['no'].values())) + [it[f][0] for it in D['G3'] for f in ('say', 'ok')] + [v[0] for it in D['G3'] for v in it['no'].values()] + [it['ny'][0] for it in D['G3'] if 'ny' in it] + [it[f][0] for it in D['G4'] for f in ('say', 'ok')] + sorted(set(v[0] for it in D['G4'] for v in it['no'].values() if len(v) > 1))
A = {}
if SITE:
    out = REPO + '/site/english/audio/g3-abstract-nouns'; os.makedirs(out, exist_ok=True)
for k in keys:
    if SITE:
        shutil.copy(H + '/' + k + '.mp3', out + '/g-' + k + '.mp3'); A[k] = 'audio/g3-abstract-nouns/g-' + k + '.mp3'
    else:
        A[k] = 'data:audio/mpeg;base64,' + base64.b64encode(open(H + '/' + k + '.mp3', 'rb').read()).decode()
cut('  var AU0 = [', '  var WB = /*WB*/{};', '  var AUDIO = ' + json.dumps(A) + ';\n')
cut('  var D = {"GEN"', '  var SPKM0 = ', '  var D = ' + json.dumps(D, ensure_ascii=False) + ';\n')
SPKM = {'mo1': 1, 'mo2': 1, 'mo3': 1, 'mo4': 1}
for it in D['G1']: SPKM[it['say'][0]] = 1
cut('  var SPKM0 = ', '  /* ===================== Level 5 games', '  var SPKM0 = ' + json.dumps(SPKM) + ';\n')

# rounds, games list, and the games themselves
cut('  /* ---------- this run: a few items from each pool ---------- */', '  var TOTAL = 0;', open(H + '/game1.js').read())
art = '\n'.join(LESSON[3:15] + LESSON[15:34] + LESSON[84:95] + [LESSON[106], LESSON[109], LESSON[112]]) + '\n'
art += '  FEEL.sadness = ["#7FA7E8", "#DCE9FF", "#2F6FD6"]; FEEL.childhood = ["#FFA41B", "#FFE7B0", "#C97A00"];\n'
cut('  /* ================= game 1: Bunny River Hop', '  /* ---- saving, start and end ---- */', art + open(H + '/game1b.js').read() + open(H + '/game2.js').read() + open(H + '/game3.js').read() + open(H + '/game4.js').read())

# saving and the end screen
# this level's own review tags (t-nc, t-na, t-ns, t-ny), so they never mix with another level's tags in the parent report
r('return { id: id, tag: "t-" + m,', 'return { id: id, tag: "t-n" + m,')
r('bookTitle: "English Skills · Past, Present & Future"', 'bookTitle: "English Skills · Concrete & Abstract Nouns"')
r('name: "Past, Present & Future", nameZh: "一般过去时、现在时和将来时"', 'name: "Concrete & Abstract Nouns", nameZh: "具体名词和抽象名词"')
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '  var TAGNAME = { "t-nc": ["concrete nouns: you can see or touch them (dog, park, cake)", "具体名词：看得见、摸得着（dog、park、cake）"], "t-na": ["abstract nouns: feelings and ideas (joy, kindness)", "抽象名词：感觉和想法（joy、kindness）"], "t-ns": ["ness, ship, hood: kind → kindness, friend → friendship, child → childhood", "ness、ship、hood：kind → kindness，friend → friendship，child → childhood"], "t-ny": ["words that end in y: change y to i, then add ness (happy → happiness)", "以 y 结尾的词：把 y 变成 i，再加 ness（happy → happiness）"] };' + s[j:]
r('<div class="big">Great job, party star!</div>', '<div class="big">Great job, noun sorter!</div>')
i = s.index('  window.__lefTest = {'); j = s.index('\n', i)
s = s[:i] + '  window.__lefTest = { run: function () { return { R1: R1, R2: R2, R3: R3, R4: R4 }; }, D: D, startGame: function (i, r) { startGame(i, r); }, finish: finish, missed: function () { return missed; }, res: function () { return res; }, paused: function () { return paused; } };' + s[j:]

# start screen: Bolt, the claw machine, Mo and the Noun Box
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + '''  stage.innerHTML = heroHTML({ kick: "Grade 3 Grammar", theme: "", title: "Concrete &amp; Abstract Nouns", zh: "具体名词和抽象名词 · 4 个游戏", icons: ["🕹️", "✨", "🥤", "🎭"], games: HERO,
    art: '<svg viewBox="0 10 420 320"><defs><clipPath id="glass"><rect x="36" y="56" width="196" height="180"/></clipPath></defs><g transform="translate(60 0)">' + machineArt() + "</g>" + prof(50, 318, 0.62) + mo(330, 318, 0.55) + nbox(360, 318, 0.5) + "</svg>" });''' + s[j:]

css = '''.boxb.shake2{animation:shake .35s 2}
#boxmouth{display:none}.talking #boxmouth{display:inline}.talking #boxsm{display:none}
.fl{animation:fl 2.4s ease-in-out infinite alternate}
@keyframes fl{0%{transform:translateY(0)}100%{transform:translateY(-10px)}}
.fl .rays{animation:rays 6s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes rays{to{transform:rotate(360deg)}}
.wag2{animation:wag2 .3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:100% 100%}
@keyframes wag2{0%{transform:rotate(-12deg)}100%{transform:rotate(12deg)}}
.blink2{animation:blk2 .8s steps(1) infinite}
@keyframes blk2{50%{fill:#fff}}
#grabb.ready{animation:gpl .6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}
@keyframes gpl{0%{transform:scale(1)}100%{transform:scale(1.12)}}
.mhop{animation:hopr .5s ease-in-out 2;transform-box:fill-box;transform-origin:50% 100%}
.glowc{animation:glc .3s ease-in-out 4 alternate;transform-box:fill-box;transform-origin:50% 50%}
@keyframes glc{0%{transform:scale(1)}100%{transform:scale(1.07)}}
#pl,#pr{transition:transform .25s}
.tapc{cursor:pointer}
.ffb{animation:ffb 2.4s ease-in-out infinite alternate}
@keyframes ffb{0%{transform:translate(-7px,-4px)}100%{transform:translate(7px,5px)}}
.ffoff .ffb{animation:none}
.ffshake .ffb{animation:shake .3s 2}
.tw{animation:tw 1.6s ease-in-out infinite alternate}
@keyframes tw{0%{fill:#FFF7D6}100%{fill:#FFD84D}}
.zap{visibility:hidden}.zap.on{visibility:visible;animation:zap .3s steps(2) infinite}
@keyframes zap{0%{fill:#FFD84D}100%{fill:#fff}}
.shiver{animation:shv .12s linear infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes shv{0%{transform:translateX(-2px)}100%{transform:translateX(2px)}}
.hgo2{font-size:24px;padding:12px 28px;background:#FFD84D;border-color:#E0B400;box-shadow:0 5px 0 #C99A00}
.b3 rect,.lt3 rect{transition:transform .15s}.b3.prs{transform:translateY(3px)}.b3.prs rect{stroke:#1E2A4A}
#bl3.shake2,#bljar.shake2{animation:shake .3s 3}
#fs .gap{color:#E5533D}
.rain{animation:rain4 .6s linear infinite}.pour .rain{animation-duration:.22s}
@keyframes rain4{0%{transform:translateY(0)}100%{transform:translateY(26px)}}
#cl4b.shake2{animation:shake .3s 2}
.pt4{animation:pt4 .5s ease-in-out infinite alternate}
@keyframes pt4{0%{transform:translateX(0)}100%{transform:translateX(-12px)}}
.card.kindc{display:inline-flex;flex-direction:column;align-items:center;line-height:1.15}
.card.kindc small{display:block;font-size:12px;font-weight:700;color:#4A5878;margin-top:2px}
.card.kindc.kc{border-color:#1F9E5A;background:#DDF7E8}.card.kindc.ka{border-color:#C23A6B;background:#FFE0EA}
'''
r('</style>', css + '</style>')
assert 'g3-verb-tenses' not in s.replace('g3-verb-tenses.html', '')

# preview only: the owner reviews one game at a time. Tap a numbered game card (or open with ?game=2) to jump straight in.
if not SITE:
    old = '$("go").onclick = function () { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); if (window.GameProgress) GameProgress.start("en-" + LEVEL_ID, "main"); startGame(0); };'
    assert s.count(old) == 1
    s = s.replace(old, old + r"""
  function jumpTo(i) { if (i < 0 || i >= GAMES.length) return; stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); startGame(i); }
  each(document.querySelectorAll(".hstop"), function (c, i) { if (i < GAMES.length) { c.classList.add("pjump"); c.addEventListener("click", function () { jumpTo(i); }); } else c.classList.add("psoon"); });
  var hb = document.querySelector(".hbtns"); if (hb) hb.insertAdjacentHTML("afterend", '<div class="pnote">Preview: tap a game card, or a step on the top bar, to jump there · 预览：点游戏卡或顶部进度条直接跳转</div>');
  // the progress bar: tap a step to jump to that question
  barEl.classList.add("pjbar");
  barEl.addEventListener("click", function (e) { var t = e.target; if (!t || t.tagName !== "I") return; var n = +t.getAttribute("data-i"), g = 0; while (g < GAMES.length && n >= GAMES[g].n) { n -= GAMES[g].n; g++; } if (g >= GAMES.length) return; if (paused) setPause(false); stage.classList.remove("hero"); document.body.classList.remove("heroOn"); document.body.classList.remove("endOn"); ac(); var k0 = +t.getAttribute("data-i"); res = []; while (res.length < k0) res.push(true); drawBar(); startGame(g, n); });
  var gm = /[?&]game=(\d)/.exec(location.search); if (gm) setTimeout(function () { jumpTo(+gm[1] - 1); }, 0);""")
    s = s.replace('</style>', '.hstop.pjump{cursor:pointer}.hstop.pjump:hover{border-color:#1E2A4A}.hstop.psoon{background:#EEF0F4;color:#8A97AD}\n.pjbar i{cursor:pointer}.pjbar i:hover{background:#7A4FD8}\n.pnote{margin-top:8px;font-size:13px;font-weight:700;color:#7A4FD8;text-align:center}\n</style>', 1)
if not SITE: s = s.replace('src="../', 'src="https://www.learning-english-fun.com/')
out = REPO + '/site/english/g3-abstract-nouns.html' if SITE else H + '/games.html'
open(out, 'w').write(s)
print(out, len(s) // 1024, 'KB')
