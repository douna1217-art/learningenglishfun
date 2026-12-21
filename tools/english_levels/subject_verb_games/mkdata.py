# Items and voice lines for the four Level 6 games (subject-verb agreement).
# A picture is described by: who (names joined with +, or animal:count), act, bg, prop, bub (who says I / you / we).
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en, zh):
    if k in seen: assert seen[k] == en, (k, en, seen[k])
    else: seen[k] = en; L.append((k, sp, en))
    return [k, en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = line(k, sp, en, zh)

NUM = {1: 'one', 2: 'two', 3: 'three', 4: 'four'}; ZN = {1: '一', 2: '两', 3: '三', 4: '四'}
AN = {'dog': ('dogs', '只狗'), 'bird': ('birds', '只鸟'), 'cat': ('cats', '只猫'), 'frog': ('frogs', '只青蛙'), 'duck': ('ducks', '只鸭子'), 'apple': ('apples', '个苹果'), 'cake': ('cakes', '个蛋糕'), 'kite': ('kites', '只风筝')}
GIRL = {'Kim', 'Mia'}
def desc(who, num):
    """what the picture shows, said out loud: (English, Chinese)"""
    if num == 'I': return ('The sentence says I.', '句子里是 I。')
    if num == 'you': return ('The sentence says you.', '句子里是 you。')
    if num == 'we': return ('We means more than one person.', 'we 表示不止一个人。')
    if ':' in who:
        a, n = who.split(':'); n = int(n)
        return ('There %s %s %s.' % ('is' if n == 1 else 'are', NUM[n], a if n == 1 else AN[a][0]), '有%s%s。' % (ZN[n], AN[a][1]))
    p = who.split('+')
    if len(p) == 1: return ('%s is one %s.' % (p[0], 'girl' if p[0] in GIRL else 'boy'), '%s 是一个%s。' % (p[0], '女孩' if p[0] in GIRL else '男孩'))
    return ('%s and %s make two.' % tuple(p), '%s 和 %s 是两个人。' % tuple(p))
BE = {'am', 'is', 'are', 'was', 'were', 'has', 'have'}
def why(w, num, past, d):
    """why the wrong word w does not fit"""
    W = w.capitalize(); en, zh = d
    pro = num if num in ('I', 'you') else None
    if past and w == 'is': return ('Look at the clue word: yesterday. Is tells about today.', '看线索词 yesterday（昨天）。is 说的是今天。')
    if w == 'am': return (en + ' We only say am after I.', zh + 'am 只用在 I 后面。')
    if w in BE:
        if pro: return ('%s After %s, we do not say %s.' % (en, pro, w), '%s%s 后面不用 %s。' % (zh, pro, w))
        if num == 'one': return ('%s We say %s for more than one.' % (en, w), '%s%s 用于不止一个。' % (zh, w))
        return ('%s We say %s for only one.' % (en, w), '%s%s 只用于一个。' % (zh, w))
    if num == 'one': return (en + ' Only one, so the verb gets an s.', zh + '只有一个：动词要加 s。')
    if pro: return ('%s After %s, the verb has no s.' % (en, pro), '%s%s 后面的动词不加 s。' % (zh, pro))
    return (en + ' More than one, so the verb has no s.', zh + '不止一个：动词不加 s。')
def item(g, id, k, s, ans, wrong, who, act, num, zh, tag, **o):
    past = s.startswith('Yesterday'); d = o.pop('d', None) or desc(who, num); full = s.replace('___', ans)
    if ':' in who or True: full = full[0].upper() + full[1:]
    it = dict(id=id, k=k, s=s, ans=ans, opts=[ans] + wrong, who=who, act=act, num=num, zh=zh, tag=tag, full=full, past=past, no={}, **o)
    it['say'] = line('s%d_%s' % (g, id), 't', s.replace('___', '...').replace(' ....', ' ... .'), s)
    it['ok'] = line('k%d_%s' % (g, id), 't', 'Yes! %s' % full + (' ' + d[0] if num not in ('I', 'you') else ''), '对！' + zh)
    for i, w in enumerate(wrong):
        e, z = why(w, num, past, d); it['no'][w] = line('n%d_%s_%s' % (g, id, w), 't', 'Oops! ' + e, '哎呀！' + z)
    D['G%d' % g].append(it); return it

# ---------- game 1: Match Train. s or no s? ----------
she = ('She means one girl.', 'she 是一个女孩。'); he = ('He means one boy.', 'he 是一个男孩。'); itd = ('It means one animal.', 'it 是一只动物。'); they = ('They means more than one.', 'they 表示不止一个。')
def g1(id, k, s, a, w, who, act, num, zh, **o): item(1, id, k, s, a, [w], who, act, num, zh, 's' if num == 'one' else 'n', **o)
g1('she', 'ps', 'She ___.', 'jumps', 'jump', 'Kim', 'jump', 'one', '她跳。', d=she)
g1('he', 'ps', 'He ___ the ball.', 'kicks', 'kick', 'Ben', 'kick', 'one', '他踢球。', d=he)
g1('it', 'ps', 'It ___ fast.', 'runs', 'run', 'dog:1', 'run', 'one', '它跑得很快。', d=itd)
g1('they', 'pn', 'They ___.', 'dance', 'dances', 'Kim+Mia', 'dance', 'many', '她们跳舞。', d=they)
g1('we', 'pn', 'We ___ to school.', 'walk', 'walks', 'Kim+Ben', 'walk', 'we', '我们走路去学校。', prop='school', bub='We')
g1('i', 'pn', 'I ___ high.', 'jump', 'jumps', 'Mia', 'jump', 'I', '我跳得很高。', bub='I')
g1('dog', 'ns', 'The dog ___.', 'runs', 'run', 'dog:1', 'run', 'one', '小狗跑。')
g1('bird', 'ns', 'The bird ___.', 'sings', 'sing', 'bird:1', 'sing', 'one', '小鸟唱歌。')
g1('cat', 'ns', 'The cat ___.', 'sleeps', 'sleep', 'cat:1', 'sleep', 'one', '小猫睡觉。')
g1('frog', 'ns', 'The frog ___.', 'hops', 'hop', 'frog:1', 'hop', 'one', '青蛙蹦蹦跳。')
g1('dogs', 'nn', 'The dogs ___.', 'run', 'runs', 'dog:3', 'run', 'many', '小狗们跑。')
g1('birds', 'nn', 'The birds ___.', 'sing', 'sings', 'bird:3', 'sing', 'many', '小鸟们唱歌。')
g1('cats', 'nn', 'The cats ___.', 'sleep', 'sleeps', 'cat:2', 'sleep', 'many', '小猫们睡觉。')
g1('frogs', 'nn', 'The frogs ___.', 'hop', 'hops', 'frog:3', 'hop', 'many', '青蛙们蹦蹦跳。')
g1('kimmia', 'ab', 'Kim and Mia ___.', 'dance', 'dances', 'Kim+Mia', 'dance', 'many', 'Kim 和 Mia 跳舞。')
g1('benmia', 'ab', 'Ben and Mia ___.', 'swim', 'swims', 'Ben+Mia', 'swim', 'many', 'Ben 和 Mia 游泳。', bg='pool')
g1('kimben', 'ab', 'Kim and Ben ___.', 'jump', 'jumps', 'Kim+Ben', 'jump', 'many', 'Kim 和 Ben 跳。')
g1('mia', 'one', 'Mia ___.', 'dances', 'dance', 'Mia', 'dance', 'one', 'Mia 跳舞。')
g1('ben', 'one', 'Ben ___.', 'swims', 'swim', 'Ben', 'swim', 'one', 'Ben 游泳。', bg='pool')

# ---------- game 2: Balloon Shop. am / is / are, then was / were / is ----------
def g2(id, k, s, a, who, act, num, zh, **o):
    c = ['was', 'were', 'is'] if s.startswith('Yesterday') else ['am', 'is', 'are']
    item(2, id, k, s, a, [x for x in c if x != a], who, act, num, zh, 'w' if s.startswith('Yesterday') else 'b', **o)
apple4 = ('There are four apples.', '有四个苹果。')
g2('happy', 'am', 'I ___ happy.', 'am', 'Kim', 'jump', 'I', '我很开心。', bub='I')
g2('wetme', 'am', 'I ___ wet.', 'am', 'Ben', '', 'I', '我湿透了。', bub='I', prop='rain')
g2('cake', 'is', 'The cake ___ big.', 'is', 'cake:1', '', 'one', '蛋糕很大。', bg='room')
g2('kite', 'is', 'The kite ___ red.', 'is', 'kite:1', '', 'one', '风筝是红色的。')
g2('bensad', 'is', 'Ben ___ sad.', 'is', 'Ben', 'sad', 'one', 'Ben 很难过。')
g2('ducks', 'are', 'The ducks ___ wet.', 'are', 'duck:3', '', 'many', '鸭子们湿了。', prop='rain')
g2('apples', 'are', 'The apples ___ red.', 'are', 'apple:4', '', 'many', '苹果是红色的。', bg='room')
g2('frogs', 'are', 'The frogs ___ green.', 'are', 'frog:3', '', 'many', '青蛙是绿色的。')
g2('girls', 'are2', 'Kim and Mia ___ happy.', 'are', 'Kim+Mia', 'jump', 'many', 'Kim 和 Mia 很开心。')
g2('youdog', 'are2', 'You ___ a good dog!', 'are', 'Kim+dog:1', '', 'you', '你是一只好狗！', bub='You')
g2('wehappy', 'are2', 'We ___ at school.', 'are', 'Kim+Ben', '', 'we', '我们在学校。', prop='school', bub='We')
g2('ydog', 'was', 'Yesterday the dog ___ dirty.', 'was', 'dog:1', 'mud', 'one', '昨天小狗很脏。')
g2('ycat', 'was', 'Yesterday the cat ___ wet.', 'was', 'cat:1', '', 'one', '昨天小猫湿了。', prop='rain')
g2('yi', 'was2', 'Yesterday I ___ sad.', 'was', 'Kim', 'sad', 'I', '昨天我很难过。', bub='I')
g2('ymia', 'was2', 'Yesterday Mia ___ at the park.', 'was', 'Mia', '', 'one', '昨天 Mia 在公园。', prop='slide')
g2('ydogs', 'were', 'Yesterday the dogs ___ dirty.', 'were', 'dog:3', 'mud', 'many', '昨天小狗们很脏。')
g2('ybirds', 'were', 'Yesterday the birds ___ wet.', 'were', 'bird:3', '', 'many', '昨天小鸟们湿了。', prop='rain')
g2('ywe', 'were2', 'Yesterday we ___ at the park.', 'were', 'Kim+Mia', '', 'we', '昨天我们在公园。', prop='slide', bub='We')
g2('ykids', 'were2', 'Yesterday Kim and Ben ___ at school.', 'were', 'Kim+Ben', '', 'many', '昨天 Kim 和 Ben 在学校。', prop='school')

# ---------- game 3: Count Garden. The verb is given; pick who fits it and the picture ----------
def g3(id, k, s, a, w, who, act, verb, zh, **o):
    tag = 'h' if verb in ('has', 'have') else 's' if verb.endswith('s') else 'n'
    many = ':' in who and not who.endswith(':1') or '+' in who
    n = int(who.split(':')[1]) if ':' in who else len(who.split('+'))
    full = s.replace('___', a)
    it = dict(id=id, k=k, s=s, ans=a, opts=[a, w], who=who, act=act, zh=zh, tag=tag, full=full, past=False, n=n, **o)
    it['say'] = line('s3_' + id, 't', s.replace('___', '...'), s)
    it['ok'] = line('k3_' + id, 't', 'Yes! ' + full, '对！' + zh)
    c = ', '.join(NUM[i] for i in range(1, n + 1)); V = verb.capitalize()
    e = "Let's count: %s. %s We say %s for %s." % (c, 'More than one!' if many else 'Only one!', V.lower(), 'more than one' if many else 'only one')
    z = '我们来数一数：%s。%s%s 用于%s。' % ('、'.join('一二三四'[:n]), '不止一个！' if many else '只有一个！', verb, '不止一个' if many else '一个')
    it['no'] = {w: line('n3_' + id, 't', e, z)}
    D['G3'].append(it)
g3('frog', 's1', 'The ___ hops.', 'frog', 'frogs', 'frog:1', 'hop', 'hops', '青蛙蹦蹦跳。')
g3('duck', 's1', 'The ___ walks.', 'duck', 'ducks', 'duck:1', 'bob', 'walks', '鸭子走路。')
g3('bird', 's1', 'The ___ sings.', 'bird', 'birds', 'bird:1', 'sing', 'sings', '小鸟唱歌。')
g3('dogs', 'sn', 'The ___ run.', 'dogs', 'dog', 'dog:3', 'run', 'run', '小狗们跑。')
g3('cats', 'sn', 'The ___ sleep.', 'cats', 'cat', 'cat:2', 'sleep', 'sleep', '小猫们睡觉。')
g3('frogs', 'sn', 'The ___ hop.', 'frogs', 'frog', 'frog:3', 'hop', 'hop', '青蛙们蹦蹦跳。')
g3('benkite', 'has', '___ has a kite.', 'Ben', 'Ben and Mia', 'Ben', '', 'has', 'Ben 有一只风筝。', prop='kite')
g3('miaball', 'has', '___ has a ball.', 'Mia', 'Kim and Mia', 'Mia', '', 'has', 'Mia 有一个球。', prop='ball')
g3('kmkite', 'have', '___ have a kite.', 'Kim and Mia', 'Kim', 'Kim+Mia', '', 'have', 'Kim 和 Mia 有一只风筝。', prop='kite')
g3('kbball', 'have', '___ have a ball.', 'Kim and Ben', 'Ben', 'Kim+Ben', '', 'have', 'Kim 和 Ben 有一个球。', prop='ball')
g3('shed', 'pro1', '___ dances.', 'She', 'They', 'Kim', 'dance', 'dances', '她跳舞。')
g3('hej', 'pro1', '___ jumps.', 'He', 'They', 'Ben', 'jump', 'jumps', '他跳。')
g3('abj', 'ab', '___ jump.', 'Ben and Mia', 'Ben', 'Ben+Mia', 'jump', 'jump', 'Ben 和 Mia 跳。')
g3('abd', 'ab', '___ dance.', 'Kim and Mia', 'Mia', 'Kim+Mia', 'dance', 'dance', 'Kim 和 Mia 跳舞。')

# ---------- game 4: Bolt's Matching Machine. Everything mixed, three gears ----------
def g4(id, k, s, a, w, who, act, num, zh, tag, **o): item(4, id, k, s, a, w, who, act, num, zh, tag, **o)
g4('dogrun', 's', 'The dog ___ fast.', 'runs', ['run', 'are'], 'dog:1', 'run', 'one', '小狗跑得很快。', 's')
g4('birdsong', 's', 'The bird ___ a song.', 'sings', ['sing', 'have'], 'bird:1', 'sing', 'one', '小鸟唱一首歌。', 's')
g4('benkick', 's', 'Ben ___ the ball.', 'kicks', ['kick', 'am'], 'Ben', 'kick', 'one', 'Ben 踢球。', 's')
g4('dogsrun', 'n', 'The dogs ___ fast.', 'run', ['runs', 'is'], 'dog:3', 'run', 'many', '小狗们跑得很快。', 'n')
g4('frogshop', 'n', 'The frogs ___ high.', 'hop', ['hops', 'has'], 'frog:3', 'hop', 'many', '青蛙们跳得很高。', 'n')
g4('kmdance', 'n', 'Kim and Mia ___ well.', 'dance', ['dances', 'am'], 'Kim+Mia', 'dance', 'many', 'Kim 和 Mia 跳舞跳得很好。', 'n')
g4('miasad', 'be', 'Mia ___ sad.', 'is', ['am', 'are'], 'Mia', 'sad', 'one', 'Mia 很难过。', 'b')
g4('ducksy', 'be', 'The ducks ___ yellow.', 'are', ['is', 'am'], 'duck:3', '', 'many', '鸭子们是黄色的。', 'b')
g4('ihappy', 'be', 'I ___ happy.', 'am', ['is', 'are'], 'Ben', 'jump', 'I', '我很开心。', 'b', bub='I')
g4('kitekim', 'h', 'Kim ___ a kite.', 'has', ['have', 'are'], 'Kim', '', 'one', 'Kim 有一只风筝。', 'h', prop='kite')
g4('froghat', 'h', 'The frog ___ a hat.', 'has', ['have', 'am'], 'frog:1', 'hat', 'one', '青蛙有一顶帽子。', 'h')
g4('weball', 'h', 'We ___ a ball.', 'have', ['has', 'is'], 'Kim+Ben', '', 'we', '我们有一个球。', 'h', prop='ball', bub='We')
g4('bmkite', 'h', 'Ben and Mia ___ a kite.', 'have', ['has', 'is'], 'Ben+Mia', '', 'many', 'Ben 和 Mia 有一只风筝。', 'h', prop='kite')
g4('ydogd', 'w', 'Yesterday the dog ___ dirty.', 'was', ['were', 'is'], 'dog:1', 'mud', 'one', '昨天小狗很脏。', 'w')
g4('ycatsw', 'w', 'Yesterday the cats ___ wet.', 'were', ['was', 'is'], 'cat:2', '', 'many', '昨天小猫们湿了。', 'w', prop='rain')
g4('ybens', 'w', 'Yesterday Ben ___ at the park.', 'was', ['were', 'is'], 'Ben', '', 'one', '昨天 Ben 在公园。', 'w', prop='slide')
g4('ywep', 'w', 'Yesterday we ___ at school.', 'were', ['was', 'is'], 'Kim+Mia', '', 'we', '昨天我们在学校。', 'w', prop='school', bub='We')

gen('i1', 't', 'Game one: the Match Train! Look at who is on the train. Then hook on the wagon with the right verb.', '游戏 1：配对小火车！看看谁在火车上，再挂上动词正确的车厢。')
gen('mo1', 'm', 'Tap a wagon, or drag it to the train. Choo choo!', '点一节车厢，或者把它拖到火车后面。呜呜！')
gen('i2', 't', "Game two: Mo's Balloon Shop! Look at the picture. Then pick the balloon with the word that fits.", '游戏 2：Mo 的气球店！看图片，再选出词语合适的气球。')
gen('mo2', 'm', 'Every right balloon goes on my basket. I want to fly!', '每个选对的气球都系在我的篮子上。我想飞起来！')
gen('y2', 't', 'Now look at the sign. It says yesterday!', '现在看牌子，上面写着 yesterday（昨天）！')
gen('fin2', 'm', "I'm flying! Look at me! Whee!", '我飞起来啦！快看我！')
gen('i3', 't', 'Game three: the Count Garden! This time the verb is there, but who is missing? Count the picture, then plant the right sign.', '游戏 3：数一数花园！这次动词已经有了，是谁不见了？数一数图里有几个，再种下正确的牌子。')
gen('mo3', 'm', 'Every right sign makes flowers grow!', '每种对一块牌子，花就会开！')
gen('i4', 't', "Game four: Bolt's Matching Machine! Oh no, my machine lost its gears. Pick the gear with the word that fits.", '游戏 4：Bolt 的配对机！糟糕，我的机器丢了齿轮。选出词语合适的齿轮。')
gen('look4', 't', 'Look at the picture.', '看图片。')
gen('mo4', 'm', 'Eight gears to go. Let me help!', '一共要八个齿轮。我来帮忙！')
gen('fin4', 't', "Hooray! The machine works again, and here is a gold star for you! Let's dance!", '太棒了！机器修好了，这颗金星送给你！我们来跳舞吧！')
gen('bag0', 't', "You got a party horn for Kim's party!", '你为 Kim 的派对拿到了一个派对喇叭！')
gen('bag1', 't', "You got a balloon for Kim's party!", '你为 Kim 的派对拿到了一个气球！')
gen('bag2', 't', "You got a cake for Kim's party!", '你为 Kim 的派对拿到了一个蛋糕！')
gen('bag3', 't', "You got a gift for Kim's party!", '你为 Kim 的派对拿到了一个礼物！')
gen('done', 't', 'Great job! Now you can make words match!', '太棒了！现在你会让词语配对了！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False)
open('lines.txt', 'w').write('\n'.join('%s|%s|%s' % x for x in L) + '\n')
print(len(L), 'lines')
