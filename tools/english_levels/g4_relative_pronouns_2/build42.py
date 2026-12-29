import re, json, sys
TPL = '/home/claude/learningenglishfun/site/english/k-who-what-lesson.html'
ID = 'g4-relative-pronouns-2'
s = open(TPL).read()
S41 = open('s42.js').read(); ART = open('../l1/art41.js').read() + open('art42.js').read()
# the lines: key -> (text, zh), read from s41.js steps and nos
lines = {}
for m in re.finditer(r'\["([a-z0-9]+)", "((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)"', S41): lines[m.group(1)] = m.group(2)
for m in re.finditer(r'CHS54\("([a-z0-9]+)", \{.*?en: "((?:[^"\\]|\\.)*)".*?ok: "((?:[^"\\]|\\.)*)"', S41, re.S): lines[m.group(1)] = m.group(2); lines[m.group(1) + 'ok'] = m.group(3)
WPM = 0.40  # seconds a word at Jenny -16%
def words(t): return [w for w in re.sub(r'<[^>]+>', ' ', t).replace('___', ' ').split() if re.search(r'[A-Za-z一-鿿]', w)]
WB = {}; DUR = {}
for k, t in lines.items():
    ws = words(t); ms = 110; L = []
    for w in ws: L.append([w.strip('.,!?:;"'), ms]); ms += int(WPM * 1000) + (400 if w[-1:] in '.!?' else 0)
    WB[k] = L; DUR[k] = ms + 600 + (1000 if '___' in t else 0)
AUDIO = {k: 'audio/%s/L-%s.mp3' % (ID, k) for k in lines}
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:80], s.count(a)); s = s.replace(a, b)
# the maps
i = s.index('var AUDIO = {'); j = s.index('};', i) + 2; s = s[:i] + 'var AUDIO = ' + json.dumps(AUDIO) + ';' + s[j:]
i = s.index('var WB = {'); j = s.index('};', i) + 2; s = s[:i] + 'var WB = ' + json.dumps(WB, ensure_ascii=False) + ';' + s[j:]
i = s.index('  var DUR = {'); j = s.index('};', i) + 2; s = s[:i] + ART + '\n  var DUR = ' + json.dumps(DUR) + ';' + s[j:]
# the scenes
i = s.index('  /* ===================== Knock, Knock! Who Is It?'); j = s.index('\n  ];', i) + len('\n  ];'); s = s[:i] + S41.rstrip().rstrip(';').rstrip() + s[j:]
# titles
r('<title>Who? What? · Lesson · English Skills</title>', '<title>Whose Name Is in the Time Capsule? · Lesson · English Skills</title>')
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="A short animated lesson for Grade 4 on relative pronouns whose and whom. Find who buried the time capsule.">', s, count=1)
r('<h1>Knock, Knock! Who Is It?<small>疑问词：who 问人，what 问东西 · 幼儿园语法</small></h1>', '<h1>Whose Name Is in the Time Capsule?<small>关系代词 whose 和 whom · 四年级语法</small></h1>')
r('<div class="big">Knock, Knock! Who Is It?</div>', '<div class="big">Whose Name Is in the Time Capsule?</div>')
r('<div class="zh">疑问词：who 问人，what 问东西</div>', '<div class="zh">关系代词 whose 和 whom</div>')
r('var LEVEL_ID = "k-who-what"', 'var LEVEL_ID = "%s"' % ID)
i = s.index('stage.innerHTML = lessonHero({'); k = s.index('\n', i)
s = s[:i] + 'stage.innerHTML = lessonHero({ kick: "Grade 4 Grammar · Lesson", theme: "words", title: "Whose Name Is in the Time Capsule?", zh: "关系代词 whose 和 whom · Relative pronouns", stops: ["Whose box?", "whose + noun", "Two verbs", "to whom, with whom"], art: hero21() });' + s[k:]
# no voice yet: a line that has no recording waits as long as it would be read
r('player.onerror = function () { wait(fin, 1800); };', 'player.onerror = function () { wait(fin, DUR[key] || 1800); };')
assert 'Knock, Knock' not in s.split('var S = [')[-1][:200]
out = sys.argv[1] if len(sys.argv) > 1 else ID + '-lesson.html'
open(out, 'w').write(s)
open('lines.txt', 'w').write(''.join('%s|t|%s\n' % (k, t.replace('___', '...')) for k, t in lines.items()))
print(len(s), len(lines), 'lines')
