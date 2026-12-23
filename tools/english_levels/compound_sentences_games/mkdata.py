# Items and voice lines of the four Float Parade games (compound sentences with and / but, Grade 2).
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def say(k, en, zh, sp='t'): return [line(k, sp, en), en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = say(k, en, zh, sp)
def cap(s): return s[0].upper() + s[1:]
# ---------- game 1: Hop On! The second float needs a complete sentence ----------
# A, B: [who, verb]; bad: [text, picture, why, why zh]
def g1(id, a, A, t, b, B, zh, bad):
    s = '%s, %s %s' % (a, t, b); o = [b] + [q[0] for q in bad]
    D['G1'].append(dict(id=id, a=a + ',', A=A, t=t, b=b, B=B, s=s, zh=zh, pic=[q[1] for q in bad], p=line('p1_' + id, 't', '%s, %s ...' % (a, t)), v1=line('v1_' + id, 't', s), tag='w', q='Finish the compound sentence: %s, %s ___' % (a, t), ans=b, opts=o,
        x=[say('w1_%s%d' % (id, i), q[2], q[3]) for i, q in enumerate(bad)]))
def thing(t, q, z): return ['%s? What about %s? Crash! This is not a complete sentence.' % (cap(t), q), '%s怎么了？没有说。哐当！这不是完整的句子。' % z]
def place(t, z): return ['%s? That only tells where. Who is there? What do they do? This is not a complete sentence!' % cap(t), '%s？这只说了在哪里。是谁？在做什么？这不是完整的句子！' % z]
g1('draw', 'Kim draws', ['Kim', 'draw'], 'and', 'Mia reads.', ['Mia', 'read'], 'Kim 在画画，Mia 在看书。', [['a red book.', 'book'] + thing('a red book', 'the book', '一本红色的书'), ['in the park.', 'park'] + place('in the park', '在公园里')])
g1('drum', 'The bear sleeps', ['bear', 'sleep'], 'but', 'Ben plays the drum.', ['Ben', 'drum'], '熊在睡觉，Ben 却在打鼓。', [['a big drum.', 'drum'] + thing('a big drum', 'the drum', '一个大鼓'), ['in the garden.', 'park'] + place('in the garden', '在花园里')])
g1('big', 'The lion is big', ['lion', ''], 'but', 'the duck is small.', ['duck', ''], '狮子很大，鸭子却很小。', [['a small duck.', 'duck'] + thing('a small duck', 'the duck', '一只小鸭子'), ['in the pond.', 'pond'] + place('in the pond', '在池塘里')])
g1('pie', 'The monkey eats a pie', ['monkey', 'pie'], 'and', 'the frog jumps.', ['frog', 'jump'], '猴子在吃馅饼，青蛙在跳。', [['a green frog.', 'frog'] + thing('a green frog', 'the frog', '一只绿色的青蛙'), ['on the road.', 'park'] + place('on the road', '在路上')])
g1('sea', 'The crab dances', ['crab', 'dance'], 'and', 'the parrot sings.', ['parrot', 'sing'], '螃蟹在跳舞，鹦鹉在唱歌。', [['a funny song.', 'song'] + thing('a funny song', 'the song', '一首好笑的歌'), ['at the beach.', 'beach'] + place('at the beach', '在海边')])
g1('soup', 'Ben eats soup', ['Ben', 'soup'], 'and', 'the cat sleeps.', ['cat', 'sleep'], 'Ben 在喝汤，猫在睡觉。', [['a sleepy cat.', 'cat'] + thing('a sleepy cat', 'the cat', '一只困困的猫'), ['at the table.', 'park'] + place('at the table', '在桌子旁边')])
# ---------- game 2: Which Way? And adds one more thing; but brings something different ----------
def g2(id, w, a, t, ok, no, zh, why, wz):
    s = '%s, %s %s' % (a, t, ok); D['G2'].append(dict(id=id, w=w, a=a + ',', t=t, ok=ok, no=no, s=s, zh=zh, p=line('p2_' + id, 't', '%s, %s ...' % (a, t)), v2=line('v2_' + id, 't', s), tag='b' if t == 'but' else 'a', q='Finish the compound sentence: %s, %s ___' % (a, t), ans=ok, opts=[ok, no], x=say('w2_' + id, why, wz)))
g2('el', 'eleph', 'The elephant is big', 'but', 'it can hide behind a flower.', 'it is heavy.', '大象很大，却能躲在一朵花后面。', 'Big and heavy go together. That is no surprise! But tells something different.', '又大又重很正常，没有什么想不到的！but 后面要说不一样的事。')
g2('mo', 'monkey', 'The monkey is hungry', 'and', 'it eats a pie.', 'it is full.', '猴子饿了，它吃了一个馅饼。', 'Hungry and full? The monkey can not be both! And adds one more thing that goes with it.', '又饿又饱？不可能！and 后面要再加一件合得上的事。')
g2('do', 'dog', 'The dog is tired', 'but', 'it dances.', 'it goes to bed.', '狗很累，却还在跳舞。', 'A tired dog goes to bed. That is no surprise! But tells something different.', '狗累了去睡觉，很正常！but 后面要说不一样的事。')
g2('li', 'lion', 'The lion is big', 'and', 'it is strong.', 'it is little.', '狮子很大，也很强壮。', 'Big and little? The lion can not be both! And adds one more thing that goes with it.', '又大又小？不可能！and 后面要再加一件合得上的事。')
g2('du', 'duck', 'The duck is slow', 'but', 'it wins the race.', 'it comes last.', '鸭子很慢，却赢了比赛。', 'A slow duck comes last. That is no surprise! But tells something different.', '慢慢的鸭子跑最后，很正常！but 后面要说不一样的事。')
g2('ca', 'cat', 'The cat is little', 'but', 'it can carry the bear.', 'it has little feet.', '猫很小，却能举起熊。', 'A little cat has little feet. That is no surprise! But tells something different.', '小猫的脚也小，很正常！but 后面要说不一样的事。')
# ---------- game 3: Pull It Apart! One sentence or two? ----------
# two: both halves are sentences; one: h = what is left when it is pulled apart
def g3(id, two, s, A, B, zh, parts, why, wz):
    D['G3'].append(dict(id=id, two=two, s=s, A=A, B=B, zh=zh, parts=parts, t='and' if ' and ' in s else 'but', p=line('p3_' + id, 't', s), tag='t', q='One sentence or two? %s' % s, ans='two sentences' if two else 'one sentence', opts=['two sentences', 'one sentence'], x=say('w3_' + id, why, wz)))
def tw(id, a, t, b, A, B, zh, za, zb): g3(id, 1, '%s, %s %s.' % (a, t, b), A, B, zh, [a + '.', cap(b) + '.'], 'Listen. %s. %s. Each float can go alone. That is two complete sentences!' % (a, cap(b)), '听：%s。%s。每辆花车都能自己走，这是两个完整的句子！' % (za, zb))
tw('kim', 'Kim reads', 'and', 'Mia sings', ['Kim', 'read'], ['Mia', 'sing'], 'Kim 在看书，Mia 在唱歌。', 'Kim 在看书', 'Mia 在唱歌')
tw('duck', 'The duck is loud', 'but', 'the rabbit is quiet', ['duck', 'sing'], ['bunny', 'read'], '鸭子很吵，兔子却很安静。', '鸭子很吵', '兔子很安静')
tw('fly', 'The parrot can fly', 'but', 'the bear can not fly', ['parrot', 'fly'], ['bear', 'sad'], '鹦鹉会飞，熊却不会飞。', '鹦鹉会飞', '熊不会飞')
def on(id, s, A, B, zh, parts, why, wz): g3(id, 0, s, A, B, zh, parts, why, wz)
on('dance', 'Kim and Mia dance.', ['Kim', 'dance'], ['Mia', 'dance'], 'Kim 和 Mia 在跳舞。', ['Kim', 'and Mia dance'], 'Oh no! This half only says Kim. What does Kim do? Kim and Mia dance together. That is one sentence!', '哎呀！这一半只有 Kim。Kim 做什么？Kim 和 Mia 一起跳舞，这是一个句子！')
on('sing', 'The dog and the cat sing.', ['dog', 'sing'], ['cat', 'sing'], '狗和猫在唱歌。', ['The dog', 'and the cat sing'], 'Oh no! This half only says the dog. What does the dog do? The dog and the cat sing together. That is one sentence!', '哎呀！这一半只有狗。狗做什么？狗和猫一起唱歌，这是一个句子！')
on('soup', 'Ben eats pie and soup.', ['Ben', 'pie'], ['*soup', ''], 'Ben 吃馅饼，也喝汤。', ['Ben eats pie', 'and soup'], 'Oh no! This half only says soup. Who? What do they do? Ben eats two things. That is one sentence!', '哎呀！这一半只有汤。是谁？做什么？Ben 吃两样东西，这是一个句子！')
# ---------- game 4: Float Spinner. Make both halves of the float fit the sentence ----------
VB = dict(dance=('dances', '跳舞'), sleep=('sleeps', '睡觉'), read=('reads', '看书'), sing=('sings', '唱歌'), jump=('jumps', '跳'), draw=('draws', '画画'), drum=('plays the drum', '打鼓'), pie=('eats a pie', '吃馅饼'))
NM = dict(dog=('the dog', '狗'), cat=('the cat', '猫'), bear=('the bear', '熊'), frog=('the frog', '青蛙'), monkey=('the monkey', '猴子'), lion=('the lion', '狮子'), duck=('the duck', '鸭子'), bunny=('the rabbit', '兔子'), Ben=('Ben', ' Ben '), Mia=('Mia', ' Mia '), Kim=('Kim', ' Kim '))
def cl(w, v): return NM[w][0] + ' ' + VB[v][0]
def cz(w, v): return NM[w][1].strip() + '在' + VB[v][1]
def g4(id, a, v, t, b, u, st):
    s = '%s, %s %s.' % (cap(cl(a, v)), t, cl(b, u)); P = [[[a, v], [a, u], [b, v]], [[b, u], [b, v], [a, u]]]; H = {}
    for q in P:
        for w, x in q: H[w + '_' + x] = say('h_%s_%s' % (w, x), 'Look! Here, %s.' % cl(w, x), '看！这里是%s。' % cz(w, x))
    o = [s, '%s, %s %s.' % (cap(cl(a, u)), t, cl(b, v)), '%s, %s %s.' % (cap(cl(b, v)), t, cl(a, u))]
    D['G4'].append(dict(id=id, a=cap(cl(a, v)) + ',', t=t, b=cl(b, u) + '.', P=P, st=st, h=H, s=s, zh=cz(a, v) + '，' + (cz(b, u) if t == 'and' else cz(b, u).replace('在', '却在', 1)) + '。', p=line('p4_' + id, 't', s), tag='f', q='%s Which float is it?' % s, ans=o[0], opts=o))
g4('dog', 'dog', 'dance', 'but', 'cat', 'sleep', [0, 2])
g4('ben', 'Ben', 'read', 'and', 'bear', 'sing', [2, 2])
g4('frog', 'frog', 'jump', 'but', 'monkey', 'sleep', [2, 2])
g4('mia', 'Mia', 'draw', 'and', 'lion', 'drum', [2, 2])
g4('rab', 'bunny', 'drum', 'but', 'duck', 'sleep', [2, 2])
# ---------- my float ----------
OW = ['dog', 'lion', 'monkey', 'Kim']; OV = ['dance', 'sing', 'jump', 'draw']; OB = ['cat', 'bear', 'bunny', 'Ben']; OC = ['sleep', 'read', 'drum', 'pie']
D['OWN'] = dict(w=[(w, NM[w][0]) for w in OW], v=[(v, VB[v][0]) for v in OV], b=[(w, NM[w][0]) for w in OB], c=[(v, VB[v][0]) for v in OC])
for w in OW:
    for v in OV: line('oa_%s_%s' % (w, v), 't', cap(cl(w, v)) + ',')
for w in OB:
    for v in OC:
        for t in ('and', 'but'): line('o%s_%s_%s' % (t[0], w, v), 't', '%s %s!' % (t, cl(w, v)))
gen('i1', 't', 'The parade starts soon! Let’s join two complete sentences. Who can go on the second float?', '游行马上开始！我们来连接两个完整的句子。谁能站上第二辆花车？')
gen('i2', 't', 'The road splits in two! And adds one more thing. But tells something different. Which way?', '前面有两条路！and 是再加一件事，but 是说不一样的事。走哪边？')
gen('i3', 't', 'We test the floats! Two sentences can go alone. One sentence must stay together. What do you think?', '我们来检查花车！两个句子，拆开也能走；一个句子，不能拆。你觉得呢？')
gen('i4', 't', 'Here comes your float! Listen to the sentence. Tap a stage, and it turns. When both sides fit, ring the bell!', '花车来了！听句子，点一下舞台，它就会转。两边都对了，就按铃！')
gen('q1', 't', 'Who can go on the second float?', '谁能站上第二辆花车？'); gen('q2', 't', 'Which way?', '走哪边？'); gen('q3', 't', 'One sentence, or two sentences?', '是一个句子，还是两个句子？'); gen('q4', 't', 'Do both sides fit?', '两边都对了吗？')
gen('ok1', 't', 'Two complete sentences! The floats can go!', '两个完整的句子！花车能开了！'); gen('ok2a', 't', 'And adds one more thing!', 'and 再加了一件事！'); gen('ok2b', 't', 'What a surprise! But tells something different!', '真想不到！but 说的是不一样的事！')
gen('ok3t', 't', 'Each float can go alone. Two sentences!', '每辆花车都能自己走，是两个句子！'); gen('ok3o', 't', 'They stay together. One sentence!', '它们要在一起，是一个句子！'); gen('ok4', 't', 'Both sides fit! What a float!', '两边都对了！花车真棒！')
gen('bag0', 't', 'Let’s make your own float! Who is on the first float?', '来做你自己的花车！谁在第一辆花车上？'); gen('bag1', 't', 'What does your first friend do?', '第一位朋友做什么？'); gen('bag2', 't', 'Who is on the second float?', '谁在第二辆花车上？'); gen('bag3', 't', 'What does your second friend do?', '第二位朋友做什么？')
gen('mov', 't', 'This is your float! Press and, or press but!', '这就是你的花车！按 and，或者按 but！')
gen('md_and', 't', 'One more thing!', '再加一件事！'); gen('md_but', 't', 'Something different!', '不一样的事！')
gen('sing', 'm', 'Let’s sing! When the music stops, ring the bell!', '一起唱歌吧！音乐一停，就按铃铛！')
gen('done', 't', 'Hooray! You can make compound sentences!', '太好了！你会说并列句了！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it; print(it['s'], '|', it['zh'], '|', it['opts'][1:])
