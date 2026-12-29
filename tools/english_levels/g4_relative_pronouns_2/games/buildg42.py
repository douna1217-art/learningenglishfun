import json, re, sys
TPL = '/home/claude/learningenglishfun/site/english/k-who-what.html'; ID = 'g4-relative-pronouns-2'
s = open(TPL).read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:80], s.count(a)); s = s.replace(a, b)
D = json.load(open('data.json'))
L = {l.split('|')[0]: l.split('|', 2)[2] for l in open('lines.txt').read().split('\n') if l}
A = {k: 'audio/%s/g-%s.mp3' % (ID, k) for k in L}
GD = {k: int(len(t.split()) * 400 + 800) for k, t in L.items()}
i = s.index('  var AUDIO = {'); j = s.index('};', i) + 2; s = s[:i] + '  var AUDIO = ' + json.dumps(A) + ';\n  var GDUR = ' + json.dumps(GD) + ';' + s[j:]
i = s.index('var D = {"G1"'); j = s.index('};', i) + 2; s = s[:i] + 'var D = ' + json.dumps(D, ensure_ascii=False) + ';' + s[j:]
i = s.index('var GAMES = ['); j = s.index('];', i) + 2
s = s[:i] + '''var GAMES = [
    { t: "Whose Is It?", zh: "是谁的", n: 5, play: playG1 },
    { t: "To Whom?", zh: "寄给谁", n: 5, play: playG2 },
    { t: "Sentence Welder", zh: "合句焊接", n: 5, play: playG3 },
    { t: "Read It Right!", zh: "读对再送", n: 5, play: playG4 },
    { t: "Proofreader", zh: "改错王", n: 3, play: playG5 }
  ];''' + s[j:]
r('player.onerror = function () { wait(fin, 1200); };', 'player.onerror = function () { wait(fin, GDUR[key] || 1200); };')
r('flw79(i, function () { startGame(i + 1); });', 'startGame(i + 1);')
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + open('/home/user/g4build/l1/art41.js').read() + open('/home/user/g4build/l2/art42.js').read() + open('games42.js').read() + '''  stage.innerHTML = heroHTML({ kick: "Grade 4 Grammar", theme: "words", title: "Whose Name Is in the Time Capsule?", zh: "关系代词 whose 和 whom：把每张明信片送对人", icons: ["🎒", "📮", "🔧", "📬", "✏️"], games: HERO,
    art: her42() });''' + s[j:]
s = s.replace('<title>Who and what ·', '<title>Whose Name Is in the Time Capsule? ·')
r('<h1>Knock, Knock! Who Is It?<small>疑问词 who 和 what · 幼儿园语法</small></h1>', '<h1>Whose Name Is in the Time Capsule?<small>关系代词 whose 和 whom · 四年级语法</small></h1>')
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Grade 4 grammar: relative pronouns whose and whom. Five games: who or whose, to whom, weld two sentences, give each postcard to the right friend, and fix Mia\'s postcard.">', s, count=1)
s = s.replace('k-who-what', ID)
s = s.replace('name: "Knock, Knock! Who Is It?", nameZh: "疑问词 who 和 what"', 'name: "Whose Name Is in the Time Capsule?", nameZh: "关系代词 whose 和 whom"')
r('You can ask with who and what!', 'You can use whose and whom!')
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '  var TAGNAME = { "t-g42a": ["who or whose: look at the next word", "who 还是 whose：看下一个词"], "t-g42b": ["whom after to, for, with", "to / for / with 后面用 whom"], "t-g42c": ["two sentences into one; two verbs", "两句合一句；两个动词"], "t-g42d": ["whose means the owner", "whose 指主人"], "t-g42e": ["fixing mistakes", "改错"] };' + s[j:]
i = s.index("""      '<svg class="museum\""""); j = s.index('tzr67() +', i) + len('tzr67() +')
s = s[:i] + """      '<svg class="museum" viewBox="0 0 600 330">' + kill19(gdn42({ sun: 1, hole: 1 }) + gAt(420, 296, 1.2, cap42(1)) + bolt41(250, 1.1) + mia42(110, 1.05, { arm: "wave" })) + "</svg>" +""" + s[j:]
r('Kim and Leo are friends! Kim 和 Leo 成了好朋友！', 'Every postcard found its friend! 每张明信片都送对了！', 2) if s.count('Kim and Leo are friends! Kim 和 Leo 成了好朋友！') == 2 else r('Kim and Leo are friends! Kim 和 Leo 成了好朋友！', 'Every postcard found its friend! 每张明信片都送对了！')
s = s.replace('幼儿园语法', '四年级语法').replace('Kindergarten Grammar', 'Grade 4 Grammar')
s = s.replace('English Skills · Knock, Knock! Who Is It?', 'English Skills · Whose Name Is in the Time Capsule?')
i = s.index('/* English Skills · Kindergarten grammar'); j = s.index('*/', i)
s = s[:i] + '/* English Skills · Grade 4 grammar · relative pronouns whose and whom (L.4.1.a).\n   Whose Name Is in the Time Capsule? Whose Is It?, To Whom?, Sentence Welder, Read It Right! and Proofreader; every postcard finds its friend. ' + s[j:]
r('tag: "t-k7" + m', 'tag: "t-g42" + m')
open(sys.argv[1], 'w').write(s); print(len(s))
