# Items and voice lines of the four Mixed-Up Map games (rearranging sentences, Grade 2).
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def say(k, en, zh, sp='t'): return [line(k, sp, en), en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = say(k, en, zh, sp)
def cap(s): return s[0].upper() + s[1:]
# ---------- game 1: Shark Bridge. Three planks: who, does, what; the picture shows who does it ----------
def g1(id, who, does, what, zh, zw, zd, zt):
    s = cap(who) + ' ' + does + ' ' + what + '.'; w = [who, does, what]
    D['G1'].append(dict(id=id, w=w, t=s, zh=zh, v1=line('v1_' + id, 't', s), tag='o', ans=s, opts=[s, cap(does) + ' ' + who + ' ' + what + '.', cap(who) + ' ' + what + ' ' + does + '.'], q='Put the words in order: %s / %s / %s' % (does, what, who),
        x=dict(act=say('w1a_' + id, 'Splash! %s tells us what somebody does. First, we need to know who!' % cap(does), '扑通！%s 说的是做什么。我们要先知道是谁！' % does),
               to=say('w1t_' + id, 'Splash! Look at the picture. Who %s %s? Start with who!' % (does, what), '扑通！看看图片。是谁在%s？先放“谁”！' % (zd + zt)),
               mid=say('w1m_' + id, 'Splash! We know who. Next, what does %s do?' % who, '扑通！我们知道是谁了。接下来，%s在做什么？' % zw))))
g1('ball', 'Ben', 'kicks', 'the ball', 'Ben 踢球。', ' Ben ', '踢', '球')
g1('drum', 'the bear', 'plays', 'the drum', '熊在打鼓。', '熊', '打', '鼓')
g1('bike', 'the monkey', 'rides', 'a bike', '猴子骑自行车。', '猴子', '骑', '自行车')
g1('pie', 'the lion', 'eats', 'a pie', '狮子吃馅饼。', '狮子', '吃', '馅饼')
g1('soup', 'Mia', 'eats', 'soup', 'Mia 喝汤。', ' Mia ', '喝', '汤')
g1('fish', 'the cat', 'catches', 'a fish', '猫钓到一条鱼。', '猫', '钓', '鱼')
# ---------- game 2: Flip the Movie. The spyglass shows A does it to B ----------
ZH = dict(dog='狗', cat='猫', fish='鱼', parrot='鹦鹉', lion='狮子', duck='鸭子', bear='熊', monkey='猴子', Ben=' Ben ', Kim=' Kim ', Mia=' Mia ')
ZV = dict(chases='追', catches='钓', carries='举着', washes='给', pulls='拉着')
def nm(w): return w if w[0].isupper() else 'the ' + w
def zs(a, v, b): return (('%s给%s洗澡' if v == 'washes' else '%s' + ZV[v] + '%s') % (ZH[a], ZH[b])).strip().replace('  ', ' ')
def g2(id, a, v, b):
    s = '%s %s %s.' % (cap(nm(a)), v, nm(b)); r = '%s %s %s.' % (cap(nm(b)), v, nm(a))
    D['G2'].append(dict(id=id, a=a, v=v, b=b, t=s, r=r, zh=zs(a, v, b) + '。', v0=line('s2_' + id + '0', 't', s), v1=line('s2_' + id + '1', 't', r), tag='m', q='The %s does it. Which sentence fits?' % a if a[0].islower() else a + ' does it. Which sentence fits?', ans=s, opts=[s, r],
        x=say('w2_' + id, 'Cut! That is not the same movie! Look in the spyglass. Who %s? That one comes first!' % v, '停！这不是同一部电影！看看望远镜：是谁在%s？谁做，谁就放在前面！' % dict(chases='追', catches='钓', carries='举', washes='洗', pulls='拉')[v])))
g2('chase', 'cat', 'chases', 'dog'); g2('catch', 'fish', 'catches', 'cat'); g2('carry', 'parrot', 'carries', 'lion'); g2('wash', 'dog', 'washes', 'Ben'); g2('pull', 'monkey', 'pulls', 'bear'); g2('carry2', 'Mia', 'carries', 'bear')
# ---------- game 3: Lasso. Rope the group that tells where or when; the parrot takes it to the front ----------
def g3(id, w, v, sc, base, grp, k, zh, zf):
    s = base + ' ' + grp + '.'; b = base if base.split()[0] in ('Kim', 'Ben', 'Mia') else base[0].lower() + base[1:]; f = cap(grp) + ' ' + b + '.'
    D['G3'].append(dict(id=id, w=w, v=v, sc=sc, base=base.split(), grp=grp.split(), k=k, s=s, t=f, zh=zf, p=line('p3_' + id, 't', s), v3=line('v3_' + id, 't', f), tag='g', q='Start with %s: %s' % ('when' if k == 'when' else 'where', s), ans=f, opts=[f, cap(grp.split()[-1]) + ' ' + b + ' ' + ' '.join(grp.split()[:-1]) + '.', cap(b.split()[-1]) + ' ' + grp + ' ' + ' '.join(b.split()[:-1]) + '.']))
g3('rain', 'ducks', 'swim', ['rain', ''], 'The ducks swim', 'in the rain', 'where', '', '鸭子们在雨中游泳。')
g3('ship', 'bear', 'dance', ['deck', ''], 'The bear dances', 'on the ship', 'where', '', '熊在船上跳舞。')
g3('beach', 'dog', 'sing', ['island', ''], 'The dog sings', 'at the beach', 'where', '', '狗在海边唱歌。')
g3('night', 'Kim', 'read', ['bed', 'night'], 'Kim reads', 'at night', 'when', '', 'Kim 晚上看书。')
g3('morning', 'frog', 'jump', ['garden', 'morning'], 'The frog jumps', 'in the morning', 'when', '', '青蛙早上跳来跳去。')
for k, z in (('where', '在哪里'), ('when', '什么时候')):
    D['GEN']['few_' + k] = say('few_' + k, 'Splash! Some words fell off! These words belong together. Rope the whole group that tells %s!' % k, '扑通！有的词掉下来了！它们是一组，不能分开。把说“%s”的整组词都圈住！' % z)
    D['GEN']['oth_' + k] = say('oth_' + k, 'Splash! Those words do not tell %s. Which words tell %s?' % (k, k), '扑通！那些词说的不是“%s”。哪些词说的是“%s”？' % (z, z))
    D['GEN']['big_' + k] = say('big_' + k, 'Splash! That is too heavy! Rope only the words that tell %s!' % k, '扑通！太重了！只圈住说“%s”的词！' % z)
    D['GEN']['q3_' + k] = say('q3_' + k, 'Which words tell %s? Rope them!' % k, '哪些词说的是“%s”？把它们圈住！' % z)
# ---------- game 4: Octopus Guard. Which chest says the same thing? ----------
def g4(id, a, v, b, g, h, sc, sh, zg, zh2, wh):
    A, B = nm(a), nm(b); s = '%s %s %s %s.' % (cap(A), v, B, g); o = ['%s %s %s %s.' % (cap(g), A, v, B), '%s %s %s %s.' % (cap(g), B, v, A), '%s %s %s %s.' % (cap(A), v, B, h)]
    D['G4'].append(dict(id=id, a=a, v=v, b=b, g=g, h=h, sc=sc, sh=sh, s=s, o=o, t=o[0], zh=zg + zs(a, v, b).strip() + '。', p=line('p4_' + id, 't', s), v4=line('v4_' + id, 't', o[0]), tag='s', q='Which one means the same? %s' % s, ans=o[0], opts=o,
        x=[None, say('w4_%s1' % id, 'Look! Here, %s %s %s. That is a new meaning!' % (B, v, A), '看！这里是%s。意思变了！' % zs(b, v, a).strip()), say('w4_%s2' % id, wh[0], wh[1])]))
g4('cat', 'cat', 'chases', 'dog', 'at night', 'in the morning', ['garden', 'night'], ['garden', 'morning'], '晚上，', '', ('Look! Here, it is morning, not night. That is a new meaning!', '看！这里是早上，不是晚上。意思变了！'))
g4('duck', 'duck', 'carries', 'bear', 'on the ship', 'in the park', ['deck', ''], ['park', ''], '在船上，', '', ('Look! Here, they are in the park, not on the ship. That is a new meaning!', '看！这里是在公园里，不是在船上。意思变了！'))
g4('ben', 'Ben', 'washes', 'dog', 'at the beach', 'in the kitchen', ['island', ''], ['kitchen', ''], '在海边，', '', ('Look! Here, they are in the kitchen, not at the beach. That is a new meaning!', '看！这里是在厨房里，不是在海边。意思变了！'))
g4('kim', 'dog', 'pulls', 'Kim', 'in the rain', 'at night', ['park', 'rain'], ['garden', 'night'], '在雨中，', '', ('Look! Here, it is night, and there is no rain. That is a new meaning!', '看！这里是晚上，也没有下雨。意思变了！'))
# ---------- my pirate movie ----------
W5 = [(w, nm(w)) for w in ('cat', 'monkey', 'parrot', 'bear')]; B5 = [(w, nm(w)) for w in ('dog', 'lion', 'duck', 'Ben')]; V5 = [(v, v) for v in ('chases', 'carries', 'washes', 'pulls')]; C5 = [('night', 'at night'), ('rain', 'in the rain'), ('deck', 'on the ship'), ('island', 'at the beach')]
D['OWN'] = dict(w=W5, v=V5, b=B5, c=C5)
for a, _ in W5:
    for b, _ in B5:
        for v, _ in V5: line('m_%s_%s_%s' % (a, v, b), 't', '%s %s %s' % (cap(nm(a)), v, nm(b))); line('m_%s_%s_%s' % (b, v, a), 't', '%s %s %s' % (cap(nm(b)), v, nm(a)))
for c, t in C5: line('e_' + c, 't', t + '!'); line('f_' + c, 't', cap(t) + ',')
gen('i1', 't', 'The words are mixed up! Look at the picture. Put the planks in order, and the pirate can walk to the island!', '词都乱了！看看图片，把木板按顺序放好，海盗就能走到岛上！')
gen('i2', 't', 'Look in the spyglass, and look at our movie! Turn the wheel, and see what happens. When the two are the same, press Action!', '看看望远镜，再看看我们的电影！转动船舵，看看会发生什么。两边一样的时候，就按 Action！')
gen('i3', 't', 'The parrot can take words to the front! Draw your rope over the whole group. You can also tap the first word and the last word!', '鹦鹉能把词搬到句首！用手指画绳子，圈住整组词。也可以点这组词的第一个和最后一个！')
gen('i4', 't', 'The octopus guards the treasure! Listen to the octopus. Which chest means the same?', '章鱼守着宝藏！听听章鱼说的话。哪个宝箱的意思一样？')
gen('q1', 't', 'Which plank comes first?', '哪块木板放在最前面？'); gen('q2', 't', 'Is it the same as in the spyglass?', '和望远镜里的一样吗？'); gen('q4', 't', 'Which chest means the same?', '哪个宝箱的意思一样？')
gen('ok1', 't', 'The bridge is strong!', '桥很结实！'); gen('ok2', 't', 'Action! The same movie!', '开拍！电影一样了！'); gen('ok3', 't', 'A new order, and the same meaning!', '词序变了，意思没变！'); gen('ok4', 't', 'Gold! It means the same!', '金币！意思一样！')
gen('bag0', 't', 'Let’s make a pirate movie! Who comes first?', '我们来拍一部海盗电影！谁在最前面？'); gen('bag1', 't', 'What happens in your movie?', '你的电影里发生了什么？'); gen('bag2', 't', 'Who is the other star?', '另一位主角是谁？'); gen('bag3', 't', 'Where, or when?', '在哪里，或者什么时候？')
gen('mov', 't', 'This is your movie! Press Swap, or press Move, and see what happens!', '这就是你的电影！按“对调”或者“搬家”，看看会发生什么！')
gen('swp', 't', 'A new order, and a new meaning!', '词序变了，意思也变了！'); gen('mvd', 't', 'A new order, and the same meaning!', '词序变了，意思没变！')
gen('sing', 'm', 'Let’s sing! When the music stops, tap the parrot, and the words move!', '一起唱歌吧！音乐一停，就点鹦鹉，词就会搬家！')
gen('done', 't', 'Hooray! You can rearrange sentences!', '太好了！你会调整句子的词序了！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it; print(it['t'], '|', it['zh'], '|', it['opts'][1:])
