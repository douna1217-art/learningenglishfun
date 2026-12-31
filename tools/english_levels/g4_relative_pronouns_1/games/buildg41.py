import json, re, sys
TPL = '/home/claude/learningenglishfun/site/english/k-who-what.html'; ID = 'g4-relative-pronouns-1'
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
    { t: "Memory Sorter", zh: "记忆分类", n: 5, play: playG1 },
    { t: "Only One!", zh: "只指一个", n: 5, play: playG2 },
    { t: "Sentence Welder", zh: "合句焊接", n: 5, play: playG3 },
    { t: "Write the Clue", zh: "写线索", n: 5, play: playG4 }
  ];''' + s[j:]
r('player.onerror = function () { wait(fin, 1200); };', 'player.onerror = function () { wait(fin, GDUR[key] || 1200); };')
r('flw79(i, function () { startGame(i + 1); });', 'startGame(i + 1);')
i = s.index('  stage.innerHTML = heroHTML({'); j = s.index('\n  $("go").onclick', i)
s = s[:i] + open('/home/user/g4build/l1/art41.js').read() + open('games41.js').read() + '''  stage.innerHTML = heroHTML({ kick: "Grade 4 Grammar", theme: "words", title: "The Robot Who Forgot Everyone", zh: "关系代词 who, which, that：帮 Bolt 找回记忆", icons: ["🧠", "💡", "🔧", "🔍"], games: HERO,
    art: her41() });''' + s[j:]
s = s.replace('<title>Who and what ·', '<title>The Robot Who Forgot Everyone ·')
r('<h1>Knock, Knock! Who Is It?<small>疑问词 who 和 what · 幼儿园语法</small></h1>', '<h1>The Robot Who Forgot Everyone<small>关系代词 who, which, that · 四年级语法</small></h1>')
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Grade 4 grammar: relative pronouns who, which and that. Four games: sort Bolt\'s memory, light up only one friend, weld two sentences into one and write the clue.">', s, count=1)
s = s.replace('k-who-what', ID)
s = s.replace('name: "Knock, Knock! Who Is It?", nameZh: "疑问词 who 和 what"', 'name: "The Robot Who Forgot Everyone", nameZh: "关系代词 who, which, that"')
r('You can ask with who and what!', 'You can use who, which and that!')
i = s.index('  var TAGNAME = {'); j = s.index('\n', i)
s = s[:i] + '  var TAGNAME = { "t-g41a": ["who or which: person or thing", "who 还是 which：人还是东西"], "t-g41b": ["a description that points to only one", "只指一个的说明"], "t-g41c": ["two sentences into one", "两句合成一句"], "t-g41d": ["write the clue", "写线索"] };' + s[j:]
i = s.index("""      '<svg class="museum\""""); j = s.index('tzr67() +', i) + len('tzr67() +')
s = s[:i] + """      '<svg class="museum" viewBox="0 0 600 330">' + kill19(shop41({}) + bolt41(300, 1.15) + scr41(["MEMORY FULL"], "#5CE0A0", 380, 16, 200)) + "</svg>" +""" + s[j:]
r('Kim and Leo are friends! Kim 和 Leo 成了好朋友！', 'Bolt remembers everybody! Bolt 全都想起来了！', 2) if s.count('Kim and Leo are friends! Kim 和 Leo 成了好朋友！') == 2 else r('Kim and Leo are friends! Kim 和 Leo 成了好朋友！', 'Bolt remembers everybody! Bolt 全都想起来了！')
s = s.replace('幼儿园语法', '四年级语法').replace('Kindergarten Grammar', 'Grade 4 Grammar')
s = s.replace('English Skills · Knock, Knock! Who Is It?', 'English Skills · The Robot Who Forgot Everyone')
i = s.index('/* English Skills · Kindergarten grammar'); j = s.index('*/', i)
s = s[:i] + '/* English Skills · Grade 4 grammar · relative pronouns who, which and that (L.4.1.a).\n   The Robot Who Forgot Everyone: Memory Sorter, Only One!, Sentence Welder and Write the Clue; Bolt remembers every friend. ' + s[j:]
r('tag: "t-k7" + m', 'tag: "t-g41" + m')
open(sys.argv[1], 'w').write(s); print(len(s))
