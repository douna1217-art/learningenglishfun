# Items and voice lines for the four Level 7 games (pronoun agreement: she he it they we, her his its their).
# A picture: who (names joined with +, or animal:count), act, bg, prop, bub, own = [thing, dx, dy, size] when it is with its owner.
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': [], 'CNT': {}}; L = []; seen = {}
def line(k, sp, en, zh):
    if k in seen: assert seen[k] == en, (k, en, seen[k])
    else: seen[k] = en; L.append((k, sp, en))
    return [k, en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = line(k, sp, en, zh)
NUM = {1: 'one', 2: 'two', 3: 'three', 4: 'four'}; ZN = {1: '一', 2: '两', 3: '三', 4: '四'}
AN = {'dog': ('dogs', '只狗'), 'bird': ('birds', '只鸟'), 'cat': ('cats', '只猫'), 'frog': ('frogs', '只青蛙'), 'apple': ('apples', '个苹果'), 'cake': ('cakes', '个蛋糕'), 'kite': ('kites', '只风筝')}
GIRL = {'Kim', 'Mia'}
def desc(who):
    if ':' in who:
        a, n = who.split(':'); n = int(n)
        return ('There %s %s %s.' % ('is' if n == 1 else 'are', NUM[n], a if n == 1 else AN[a][0]), '有%s%s。' % (ZN[n], AN[a][1]))
    p = who.split('+')
    if len(p) == 1: return ('%s is one %s.' % (p[0], 'girl' if p[0] in GIRL else 'boy'), '%s 是一个%s。' % (p[0], '女孩' if p[0] in GIRL else '男孩'))
    return ('%s and %s make two.' % tuple(p), '%s 和 %s 是两个人。' % tuple(p))
MEAN = {'she': ('one girl', '一个女孩'), 'he': ('one boy', '一个男孩'), 'it': ('one thing or one animal', '一样东西或一只动物'), 'they': ('more than one', '不止一个'), 'we': ('me and others', '我和别人'),
        'her': ('one girl', '一个女孩'), 'his': ('one boy', '一个男孩'), 'its': ('one thing or one animal', '一样东西或一只动物'), 'their': ('more than one', '不止一个')}
def why(w, who, own, we):
    l = w.lower(); m = MEAN[l]; W = w.capitalize()
    if own:
        d = desc(who)
        if l == 'it': return ('Look at the owner. We need a word that tells who the owner is.', '看主人。我们需要一个说明“谁的”的词。')
        return ('Look at the owner. %s %s is for %s.' % (d[0], W, m[0]), '看主人。%s%s 用于%s。' % (d[1], l, m[1]))
    if we: 
        if l == 'they': return ('Kim is in the group, too. They does not mean Kim.', 'Kim 自己也在里面。they 不包括说话的人。')
        return ('Kim talks about two people. %s means %s.' % (W, m[0]), 'Kim 说的是两个人。%s 表示%s。' % (l, m[1]))
    d = desc(who); return ('%s %s means %s.' % (d[0], W, m[0]), '%s%s 表示%s。' % (d[1], l, m[1]))
def item(g, id, k, s, ans, wrong, who, act, zh, **o):
    own = ans.lower() in ('her', 'his', 'its', 'their'); we = ans == 'We'; full = s.replace('___', ans); sp = 'a' if we else 't'
    tag = 'o' if own else 'm' if ans in ('They', 'We') else '1'
    it = dict(id=id, k=k, s=s, ans=ans, opts=[ans] + wrong, who=who, act=act, zh=zh, tag=tag, full=full, no={}, **o)
    it['say'] = line('s%d_%s' % (g, id), sp, s.replace('___', '...'), s)
    m = MEAN[ans.lower()]
    it['ok'] = line('k%d_%s' % (g, id), 't', 'Yes! ' + (full.split('. ')[-1]) + (' %s is for %s.' % (ans.capitalize(), m[0]) if own else ' %s means %s.' % (ans, m[0])), '对！%s%s %s%s。' % (zh, ans.lower(), '用于' if own else '表示', m[1]))
    for w in wrong:
        e, z = why(w, who, own, we); it['no'][w] = line('n%d_%s_%s' % (g, id, w), 't', 'Oops! ' + e, '哎呀！' + z)
    D['G%d' % g].append(it)

# ---------- game 1: Magic Hats. The picture jumps into the hat with the right word ----------
def g1(*a, **o): item(1, *a, **o)
g1('kim', 'girl', 'This is Kim. ___ jumps.', 'She', ['He', 'They'], 'Kim', 'jump', '她跳。')
g1('mia', 'girl', 'This is Mia. ___ dances.', 'She', ['It', 'He'], 'Mia', 'dance', '她跳舞。')
g1('kimk', 'girl', 'This is Kim. ___ has a kite.', 'She', ['They', 'He'], 'Kim', '', '她有一只风筝。', prop='kite')
g1('ben', 'boy', 'This is Ben. ___ kicks the ball.', 'He', ['She', 'They'], 'Ben', 'kick', '他踢球。')
g1('benj', 'boy', 'This is Ben. ___ jumps.', 'He', ['It', 'She'], 'Ben', 'jump', '他跳。')
g1('bens', 'boy', 'This is Ben. ___ swims.', 'He', ['They', 'She'], 'Ben', 'swim', '他游泳。', bg='pool')
g1('cake', 'thing', 'The cake is big. ___ is pink.', 'It', ['She', 'They'], 'cake:1', '', '它是粉色的。', bg='room')
g1('kite', 'thing', 'The kite is red. ___ flies high.', 'It', ['He', 'They'], 'kite:1', '', '它飞得很高。')
g1('dog', 'animal', 'The dog runs. ___ is fast.', 'It', ['They', 'We'], 'dog:1', 'run', '它跑得很快。')
g1('cat', 'animal', 'The cat sleeps. ___ is tired.', 'It', ['They', 'We'], 'cat:1', 'sleep', '它累了。')
g1('dogs', 'many', 'The dogs run. ___ are fast.', 'They', ['It', 'He'], 'dog:3', 'run', '它们跑得很快。')
g1('birds', 'many', 'The birds sing. ___ are happy.', 'They', ['It', 'She'], 'bird:3', 'sing', '它们很开心。')
g1('apples', 'many', 'The apples are red. ___ are good.', 'They', ['It', 'He'], 'apple:4', '', '它们很好吃。', bg='room')
g1('girls', 'two', 'Kim and Mia dance. ___ are happy.', 'They', ['She', 'It'], 'Kim+Mia', 'dance', '她们很开心。')
g1('benmia', 'two', 'Ben and Mia swim. ___ are wet.', 'They', ['He', 'She'], 'Ben+Mia', 'swim', '他们身上湿了。', bg='pool')
g1('webenk', 'we', 'Ben and I jump. ___ jump high.', 'We', ['They', 'He'], 'Kim+Ben', 'jump', '我们跳得很高。', bub='I')
g1('wemia', 'we', 'Mia and I dance. ___ are happy.', 'We', ['They', 'She'], 'Kim+Mia', 'dance', '我们很开心。', bub='I')

# ---------- game 2: Bubble Rescue. Pop the bubble with the owner's word ----------
def g2(*a, **o): item(2, *a, **o)
g2('kite', 'her', 'Kim flies ___ kite.', 'her', ['his', 'their'], 'Kim', '', 'Kim 放她的风筝。', own=['kite', 38, -74, 0.72])
g2('crown', 'her', 'Kim wears ___ crown.', 'her', ['its', 'his'], 'Kim', '', 'Kim 戴着她的皇冠。', own=['crown', 0, -80, 0.68])
g2('balloon', 'her', 'Mia holds ___ balloon.', 'her', ['his', 'their'], 'Mia', '', 'Mia 拿着她的气球。', own=['balloon', 20, -62, 0.62])
g2('ball', 'his', 'Ben kicks ___ ball.', 'his', ['her', 'their'], 'Ben', '', 'Ben 踢他的球。', own=['ball', 34, -11, 0.7])
g2('apple', 'his', 'Ben eats ___ apple.', 'his', ['its', 'her'], 'Ben', '', 'Ben 吃他的苹果。', own=['apple', 14, -52, 0.62])
g2('hat', 'his', 'Ben wears ___ hat.', 'his', ['her', 'its'], 'Ben', '', 'Ben 戴着他的帽子。', own=['hat', 0, -80, 0.72])
g2('bone', 'its', 'The dog eats ___ bone.', 'its', ['their', 'it'], 'dog:1', '', '小狗吃它的骨头。', own=['bone', 50, -8, 0.6])
g2('bowl', 'its', 'The cat eats ___ food.', 'its', ['it', 'their'], 'cat:1', '', '小猫吃它的食物。', own=['bowl', -38, -9, 0.7])
g2('fhat', 'its', 'The frog wears ___ hat.', 'its', ['their', 'it'], 'frog:1', '', '青蛙戴着它的帽子。', own=['hat', 0, -42, 0.72])
g2('drum', 'their', 'Kim and Mia play ___ drum.', 'their', ['her', 'its'], 'Kim+Mia', '', 'Kim 和 Mia 敲她们的鼓。', own=['drum', 0, -14, 0.72])
g2('bmkite', 'their', 'Ben and Mia fly ___ kite.', 'their', ['his', 'her'], 'Ben+Mia', '', 'Ben 和 Mia 放他们的风筝。', own=['kite', 0, -82, 0.66])
g2('dfood', 'their', 'The dogs eat ___ food.', 'their', ['its', 'his'], 'dog:2', '', '小狗们吃它们的食物。', own=['bowl', 4, -7, 0.55])
g2('cfood', 'their', 'The cats play with ___ ball.', 'their', ['its', 'her'], 'cat:2', '', '小猫们玩它们的球。', own=['ball', -1, -10, 0.6])

# ---------- game 3: Flashlight Search. Hear the sentence, find who with the flashlight ----------
SAYN = {'dog': 'one dog', 'frog': 'one frog', 'bird': 'one bird'}
def g3(id, k, s, w, zh, act, groups, **o):
    m = MEAN[w.lower()]; tag = 'm' if w == 'They' else '1'
    it = dict(id=id, k=k, s=s, w=w, ans=groups[0], opts=groups, act=act, zh=zh, tag=tag, full=s, no={}, **o)
    it['say'] = line('s3_' + id, 't', s, s)
    d = desc(groups[0]); it['ok'] = line('k3_' + id, 't', 'You found %s! %s %s' % ('them' if w == 'They' else {'She': 'her', 'He': 'him', 'It': 'it'}[w], s, d[0]), '找到啦！%s%s' % (zh, d[1]))
    for x in groups[1:]:
        d = desc(x); it['no'][x] = line('n3_%s_%s' % (id, x.replace(':', '').replace('+', '')), 't', 'Oops! %s %s means %s. Keep looking!' % (d[0], w, m[0]), '哎呀！%s%s 表示%s。继续找！' % (d[1], w.lower(), m[1]))
    D['G3'].append(it)
g3('shed', 'she', 'She is dancing.', 'She', '她在跳舞。', 'dance', ['Kim', 'Ben', 'Kim+Mia'])
g3('shek', 'she', 'She has her kite.', 'She', '她有她的风筝。', '', ['Mia', 'Ben', 'Kim+Mia'], prop='kite')
g3('hej', 'he', 'He is jumping.', 'He', '他在跳。', 'jump', ['Ben', 'Mia', 'Kim+Ben'])
g3('heb', 'he', 'He has his ball.', 'He', '他有他的球。', '', ['Ben', 'Kim', 'Ben+Mia'], prop='ball')
g3('ith', 'it', 'It is jumping.', 'It', '它在跳。', 'jump', ['frog:1', 'frog:3', 'Kim'])
g3('its', 'it', 'It is singing.', 'It', '它在唱歌。', 'sing', ['bird:1', 'bird:3', 'Ben'])
g3('thr', 'they', 'They are running.', 'They', '它们在跑。', 'run', ['dog:3', 'dog:1', 'Ben'])
g3('thd', 'they', 'They are dancing.', 'They', '她们在跳舞。', 'dance', ['Kim+Mia', 'Mia', 'Ben'])
g3('thb', 'they', 'They have their ball.', 'They', '他们有他们的球。', '', ['Kim+Ben', 'Ben', 'Kim'], prop='ball')
g3('ths', 'they', 'They are singing.', 'They', '它们在唱歌。', 'sing', ['bird:3', 'bird:1', 'Mia'])

# ---------- game 4: the Big Show. Six acts; each act has a pronoun sentence and an owner sentence ----------
def g4(*a, **o): item(4, *a, **o)
g4('mia1', 'a', 'Here is Mia. ___ flies a kite.', 'She', ['He', 'They'], 'Mia', '', '她放风筝。', prop='kite')
g4('mia2', 'a', 'Mia flies ___ kite.', 'her', ['his', 'their'], 'Mia', '', 'Mia 放她的风筝。', prop='kite')
g4('ben1', 'b', 'Here is Ben. ___ kicks a ball.', 'He', ['She', 'It'], 'Ben', 'kick', '他踢球。')
g4('ben2', 'b', 'Ben kicks ___ ball.', 'his', ['her', 'their'], 'Ben', 'kick', 'Ben 踢他的球。')
g4('frog1', 'c', 'Here is the frog. ___ wears a hat.', 'It', ['They', 'We'], 'frog:1', 'hat', '它戴着帽子。')
g4('frog2', 'c', 'The frog wears ___ hat.', 'its', ['their', 'it'], 'frog:1', 'hat', '青蛙戴着它的帽子。')
g4('cats1', 'd', 'Here are the cats. ___ play a drum.', 'They', ['It', 'He'], 'cat:2', '', '它们敲鼓。', own=['drum', 0, -14, 0.62])
g4('cats2', 'd', 'The cats play ___ drum.', 'their', ['its', 'his'], 'cat:2', '', '小猫们敲它们的鼓。', own=['drum', 0, -14, 0.62])
g4('dog1', 'e', 'Here is the dog. ___ finds a bone.', 'It', ['They', 'We'], 'dog:1', '', '它找到一根骨头。', own=['bone', 48, -8, 0.6])
g4('dog2', 'e', 'The dog finds ___ bone.', 'its', ['it', 'their'], 'dog:1', '', '小狗找到它的骨头。', own=['bone', 48, -8, 0.6])
g4('bird1', 'f', 'Here are the birds. ___ sing a song.', 'They', ['It', 'She'], 'bird:3', 'sing', '它们唱一首歌。')
g4('bird2', 'f', 'The birds sing ___ song.', 'their', ['its', 'her'], 'bird:3', 'sing', '小鸟们唱它们的歌。')

gen('i1', 't', 'Game one: Magic Hats! Each hat has a magic word. Look at the picture. Then put it in the hat with the right word.', '游戏 1：魔法帽！每顶帽子上有一个魔法词。看图片，把它放进词语正确的帽子里。')
gen('mo1', 'm', 'Tap a hat, or drag the picture into it. Abracadabra!', '点一顶帽子，或者把图片拖进去。阿布拉卡达布拉！')
gen('i2', 't', 'Game two: Bubble Rescue! My bubbles took everything away! Look at the owner. Then pop the bubble with the right word.', '游戏 2：泡泡营救！泡泡把东西都带走了！看看主人是谁，再用正确的词戳破泡泡。')
gen('mo2', 'm', 'Drag a star to the bubble, or just tap it. Pop!', '把星星拖到泡泡上，或者直接点它。啵！')
gen('i3', 't', 'Game three: Flashlight Search! The lights went out! Listen to the sentence. Then find who it is.', '游戏 3：手电筒找人！灯灭了！听句子，再找出说的是谁。')
gen('mo3', 'm', 'Move the flashlight around. When you find the right one, tap the picture!', '移动手电筒。找到了，就点一下！')
gen('i4', 't', 'Game four: the Big Show! Six acts are waiting. Finish each sentence, and the act can come on stage.', '游戏 4：大表演！有六个节目在等着。把句子补完整，节目就能上台。')
gen('mo4', 'm', 'Pick the ticket with the right word. The show needs you!', '选出词语正确的门票。演出就靠你了！')
gen('fin4', 't', 'All six acts are here! Ladies and gentlemen, the Big Show!', '六个节目都到齐了！女士们先生们，大表演开始！')
gen('bag0', 't', "You got a magic wand for Mo's magic box!", '你为 Mo 的魔术箱拿到了一根魔术棒！')
gen('bag1', 't', "You got a top hat for Mo's magic box!", '你为 Mo 的魔术箱拿到了一顶高礼帽！')
gen('bag2', 't', "You got a flashlight for Mo's magic box!", '你为 Mo 的魔术箱拿到了一个手电筒！')
gen('bag3', 't', "You got a gold star for Mo's magic box!", '你为 Mo 的魔术箱拿到了一颗金星！')
gen('done', 't', 'Great job! Now you know all the magic words!', '太棒了！现在你会用所有的魔法词了！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False)
open('lines.txt', 'w').write('\n'.join('%s|%s|%s' % x for x in L) + '\n'); print(len(L), 'lines')
