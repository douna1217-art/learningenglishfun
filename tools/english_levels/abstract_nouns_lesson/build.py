import json, base64, subprocess, sys, os, re
SITE = os.environ.get('SITE') == '1'
L = open('/home/user/learningenglishfun/site/english/g3-verb-tenses-lesson.html').read().split('\n')
def find(t, start=0):
    for i in range(start, len(L)):
        if t in L[i]: return i
    raise Exception(t)
a5 = find('/* ===================== Level 5: the three-way Time Machine')
dur = find('  var DUR = {')
t5 = find('/* ===================== Level 5 tasks')
sc = find('/* ===================== Level 5 lesson: past, present and future')
lev = find('// pull the lever: the child taps')
s = '\n'.join(L[:a5] + [open('art_ab.js').read(), '  var DUR = /*DUR*/{};'] + L[t5:sc] + [open('scenes_ab.js').read(), ''] + L[lev:])
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
r('<title>Past, Present &amp; Future · Lesson</title>', '<title>Concrete and Abstract Nouns · Lesson</title>')
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="A short lesson on concrete and abstract nouns with Professor Bolt\'s Magic Noun Box: the five senses, feelings, and the endings ness, ship and hood.">', s, 1)
r('<h1>Past, Present &amp; Future<small>动词时态 · 三年级语法</small></h1>', '<h1>Concrete &amp; Abstract Nouns<small>具体名词和抽象名词 · 三年级语法</small></h1>')
r('<div class="big">Start the Time Machine!</div>', '<div class="big">Open the Magic Noun Box!</div>')
r('<div class="zh">坐时光机学时态：昨天、每天、明天</div>', '<div class="zh">具体名词和抽象名词</div>')
r('var LEVEL_ID = "g3-verb-tenses";', 'var LEVEL_ID = "g3-abstract-nouns";')
i0 = s.index('stage.innerHTML = lessonHero({'); i1 = s.index('\n', i0)
s = s[:i0] + '''stage.innerHTML = lessonHero({ kick: "Grade 3 Grammar · Lesson", theme: "time", title: "Concrete &amp; Abstract Nouns", zh: "具体名词和抽象名词 · 打开魔法名词盒，和 Bolt 教授、小老鼠 Mo 一起学", stops: ["You can touch a <em>ball</em>.", "You can feel <em>joy</em>.", "kind → kind<em>ness</em>", "friend → friend<em>ship</em>"], art: '<svg viewBox="20 0 344 310">' + prof(80, 300, 0.95) + nbox(250, 296, 1.25, true) + mo(330, 120, 0.6) + '</svg>' });''' + s[i1:]
css = """.boxb.shake2{animation:shake .35s 2}
#boxmouth{display:none}.talking #boxmouth{display:inline}.talking #boxsm{display:none}
.bt rect{transition:transform .15s}.bt.prs{transform:translateY(3px)}.bt.prs rect{stroke:#1E2A4A;stroke-width:4}
.fl{animation:fl 2.4s ease-in-out infinite alternate}
@keyframes fl{0%{transform:translateY(0)}100%{transform:translateY(-10px)}}
.fl .rays{animation:rays 6s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes rays{to{transform:rotate(360deg)}}
.big{animation:pls .5s ease-in-out 4 alternate;transform-box:fill-box;transform-origin:50% 50%}
.sn.bump .snb{animation:bump .4s ease-out;transform-box:fill-box;transform-origin:50% 50%}
@keyframes bump{0%{transform:scale(1.35)}100%{transform:scale(1)}}
.ring{animation:ringb .3s ease-in-out 6 alternate;transform-box:fill-box;transform-origin:50% 0%}
@keyframes ringb{0%{transform:rotate(-14deg)}100%{transform:rotate(14deg)}}
.hamr{animation:hamr .5s ease-in-out 2;transform-box:fill-box;transform-origin:100% 100%}
@keyframes hamr{0%{transform:rotate(0)}60%{transform:rotate(-50deg)}100%{transform:rotate(0)}}
.zap{visibility:hidden}.zap.on{visibility:visible;animation:zap .3s steps(2) 3}
@keyframes zap{0%{fill:#FFD84D}100%{fill:#fff}}
.shiver{animation:shv .12s linear infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes shv{0%{transform:translateX(-2px)}100%{transform:translateX(2px)}}
.wag2{animation:wag2 .3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:100% 100%}
@keyframes wag2{0%{transform:rotate(-12deg)}100%{transform:rotate(12deg)}}
.sdoors.two{grid-template-columns:1fr 1fr}
.sdoors.four{grid-template-columns:repeat(4,1fr);gap:6px}.sdoors.four .sdoor{min-height:70px;padding:6px 2px}.sdoors.four b{font-size:15px}
@media (max-width:520px){.sdoors.four b{font-size:12px;letter-spacing:0}}
.hi>g{animation:hop2 .5s ease-in-out 2;transform-box:fill-box;transform-origin:50% 100%}
.sdoor small{display:block;font-size:12px;font-weight:700;color:#4A5878}
.sdoor .sin span{display:inline-block;margin:2px 4px;padding:1px 8px;background:#fff;border-radius:8px;font-size:15px}
.scards.srow{flex-direction:row;flex-wrap:wrap}
"""
s = s.replace('</style>', css + '</style>', 1)
r("""chEl.innerHTML = '<div class="taphint">👆 Tap the word in the sentence <small>点上面句子里的词</small></div>';""", """chEl.innerHTML = '<div class="taphint">👆 ' + (sent.getAttribute("data-hint") || 'Tap the word in the sentence <small>点上面句子里的词</small>') + '</div>';""")
# audio, word timings, speakers, lengths
A = {}; SPK = {}; DUR = {}
for l in open('lines.txt'):
    if not l.strip(): continue
    k, sp, t = l.strip().split('|', 2); SPK[k] = sp
    A[k] = ('audio/g3-abstract-nouns/L-' + k + '.mp3') if SITE else 'data:audio/mpeg;base64,' + base64.b64encode(open(k + '.mp3', 'rb').read()).decode()
    DUR[k] = int(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', k + '.mp3']).decode().strip()) * 1000)
W = json.load(open('wb.json')); W = {k: v for k, v in W.items() if not k.startswith('_') and k in SPK}
s = re.sub(r'  var AUDIO = \{.*', lambda m: '  var AUDIO = ' + json.dumps(A) + ';', s, 1)
s = re.sub(r'  var WB = \{.*', lambda m: '  var WB = ' + json.dumps(W, separators=(',', ':')) + ';', s, 1)
s = re.sub(r'  var SPK = \{.*', lambda m: '  var SPK = ' + json.dumps(SPK) + ';  // t = Bolt, m = Mo, v = the Noun Box, a = Kim', s, 1)
r('  var DUR = /*DUR*/{};', '  var DUR = ' + json.dumps(DUR) + ';')
assert 'g3-verb-tenses' not in s, [m.start() for m in re.finditer('g3-verb-tenses', s)][:3]
if SITE:
    os.makedirs('/home/user/learningenglishfun/site/english/audio/g3-abstract-nouns', exist_ok=True)
    for k in A: subprocess.run(['cp', k + '.mp3', '/home/user/learningenglishfun/site/english/audio/g3-abstract-nouns/L-' + k + '.mp3'], check=True)
    open('/home/user/learningenglishfun/site/english/g3-abstract-nouns-lesson.html', 'w').write(s)
else:
    s = s.replace('src="../', 'src="https://www.learning-english-fun.com/')
    open('abstract.html', 'w').write(s)
print(len(s) // 1024, 'KB')
