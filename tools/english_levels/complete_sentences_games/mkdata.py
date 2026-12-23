# Items and voice lines of the four circus games (complete sentences, Grade 2).
import json
D = {'GEN': {}, 'V': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def gen(k, sp, en, zh): line(k, sp, en); D['GEN'][k] = [k, en, zh]
def cap(s): return s[0].upper() + s[1:]
# a wrong half: k = who (only another who), where (only a place), do (another action, but nobody does it)
def why(id, i, en, zh): line(id + 'x%d' % i, 't', en); return [id + 'x%d' % i, en, zh]
# ---------- game 1: Flying Trapeze. Catch the right half ----------
def g1(id, w, v, a, b, miss, opts, zh, X):   # opts[0] is right; X explains the other two
    s = a + ' ' + b + '.'; k = 'p1_' + id; line(k, 't', a + '...' if miss == 'b' else b + '.'); line('v1_' + id, 't', s)
    D['G1'].append(dict(id=id, w=w, v=v, a=a, b=b, miss=miss, o=opts, s=s, t=s, zh=zh, p=k, v1='v1_' + id, x=[None] + [why('w1_' + id, i + 1, *x) for i, x in enumerate(X)], tag='d' if miss == 'b' else 'w', q=(a + ' ___.' if miss == 'b' else '___ ' + b + '.') + ' Which part makes a complete sentence?', ans=opts[0], opts=opts))
g1('lion', 'lion', 'hop', 'The lion', 'jumps high', 'b', ['jumps high', 'the red ball', 'in the tent'], '狮子跳得很高。', [('The red ball is only a thing. What does the lion do? We don’t know!', 'the red ball 只是一个东西。狮子做什么？还是不知道！'), ('In the tent tells us where. What does the lion do? We don’t know!', 'in the tent 只说了在哪里。狮子做什么？还是不知道！')])
g1('clown', 'clown', 'pie', 'The clown', 'eats a pie', 'b', ['eats a pie', 'the monkey', 'with a hat'], '小丑吃馅饼。', [('The monkey is only another who. What does the clown do? We don’t know!', 'the monkey 只是另一个“谁”。小丑做什么？还是不知道！'), ('With a hat tells us how the clown looks. What does the clown do? We don’t know!', 'with a hat 只说了小丑的样子。小丑做什么？还是不知道！')])
g1('monkey', 'monkey', 'bike', 'The monkey', 'rides a bike', 'b', ['rides a bike', 'and the bear', 'on the box'], '猴子骑自行车。', [('The monkey and the bear. That is only who! What do they do? We don’t know!', 'The monkey and the bear 只说了“谁”。它们做什么？还是不知道！'), ('On the box tells us where. What does the monkey do? We don’t know!', 'on the box 只说了在哪里。猴子做什么？还是不知道！')])
g1('soup', 'soup', 'hot', 'The soup', 'is hot', 'b', ['is hot', 'the bowl', 'in the pot'], '汤是热的。', [('The bowl is only a thing. What is the soup like? We don’t know!', 'the bowl 只是一个东西。汤怎么样？还是不知道！'), ('In the pot tells us where. What is the soup like? We don’t know!', 'in the pot 只说了在哪里。汤怎么样？还是不知道！')])
g1('seal', 'seal', 'ball', 'The seal', 'spins a ball', 'b', ['spins a ball', 'the big pool', 'near the box'], '海豹转球。', [('The big pool is only a thing. What does the seal do? We don’t know!', 'the big pool 只是一个东西。海豹做什么？还是不知道！'), ('Near the box tells us where. What does the seal do? We don’t know!', 'near the box 只说了在哪里。海豹做什么？还是不知道！')])
g1('dog', 'dog', 'sing', 'The dog', 'sings a song', 'a', ['The dog', 'Eats a pie', 'On the box'], '小狗唱歌。', [('Eats a pie tells us what somebody does. But who sings a song? We don’t know!', 'Eats a pie 说的是做什么。可是谁在唱歌？还是不知道！'), ('On the box tells us where. But who sings a song? We don’t know!', 'On the box 只说了在哪里。可是谁在唱歌？还是不知道！')])
g1('bear', 'bear', 'sleep', 'The bear', 'sleeps all day', 'a', ['The bear', 'Jumps high', 'In the tent'], '熊睡了一整天。', [('Jumps high tells us what somebody does. But who sleeps all day? We don’t know!', 'Jumps high 说的是做什么。可是谁睡了一整天？还是不知道！'), ('In the tent tells us where. But who sleeps all day? We don’t know!', 'In the tent 只说了在哪里。可是谁睡了一整天？还是不知道！')])
# ---------- game 2: Behind the Curtain. Which part is missing? ----------
def g2(id, w, v, a, b, miss, zh, x):   # the card shows only one half, written like a sentence
    s = a + ' ' + b + '.'; c = (cap(b) if miss == 'a' else a) + '.'; line('p2_' + id, 't', c); line('v2_' + id, 't', s)
    D['G2'].append(dict(id=id, w=w, v=v, a=a, b=b, miss=miss, c=c, s=s, t=s, zh=zh, p='p2_' + id, v2='v2_' + id, x=why('w2_' + id, 0, *x), tag='w' if miss == 'a' else 'd', q='“' + c + '” What is missing?', ans='who or what' if miss == 'a' else 'what they do', opts=['who or what', 'what they do']))
g2('bike', ['monkey'], 'bike', 'The monkey', 'rides a bike', 'a', '猴子骑自行车。', ('We know what: rides a bike. But who rides it?', '我们知道做什么：骑自行车。可是，是谁在骑？'))
g2('drum', ['bear'], 'drum', 'The big brown bear', 'plays the drum', 'b', '大棕熊打鼓。', ('We know who: the big brown bear. But what does the bear do?', '我们知道是谁：大棕熊。可是，熊在做什么？'))
g2('jump', ['lion'], 'jump', 'The lion', 'jumps over the box', 'a', '狮子跳过箱子。', ('We know what: jumps over the box. But who jumps?', '我们知道做什么：跳过箱子。可是，是谁在跳？'))
g2('pie', ['clown'], 'pie', 'The clown in the red shoes', 'eats a pie', 'b', '穿红鞋子的小丑吃馅饼。', ('We know who: the clown in the red shoes. But what does the clown do?', '我们知道是谁：穿红鞋子的小丑。可是，小丑在做什么？'))
g2('song', ['dog'], 'sing', 'The dog', 'sings a song for us', 'a', '小狗为我们唱歌。', ('We know what: sings a song for us. But who sings?', '我们知道做什么：为我们唱歌。可是，是谁在唱？'))
g2('two', ['seal', 'dog'], 'dance', 'The seal and the dog', 'dance', 'b', '海豹和小狗跳舞。', ('We know who: the seal and the dog. But what do they do?', '我们知道是谁：海豹和小狗。可是，它们在做什么？'))
g2('swim', ['eleph'], 'swim', 'The little elephant', 'swims in the pool', 'a', '小象在水池里游泳。', ('We know what: swims in the pool. But who swims?', '我们知道做什么：在水池里游泳。可是，是谁在游？'))
# ---------- game 3: Human Cannonball. Only one card is a complete sentence ----------
def g3(id, w, v, a, b, land, zh, X):
    s = a + ' ' + b + '.'; line('v3_' + id + '0', 't', s); O = [s]
    for i, (c, e, z) in enumerate(X): line('v3_%s%d' % (id, i + 1), 't', c); O.append(c)
    D['G3'].append(dict(id=id, w=w, v=v, a=a, b=b, land=land, s=s, t=s, zh=zh, o=O, k=['v3_%s%d' % (id, i) for i in range(3)], x=[None] + [why('w3_' + id, i + 1, e, z) for i, (c, e, z) in enumerate(X)], tag='c', q='Which one is a complete sentence?', ans=s, opts=O))
g3('birds', ['bird', 'bird2'], 'fly', 'The birds', 'fly', 'balo', '小鸟飞。', [('The big brown dog in the park.', 'It is long, but what does the dog do? We don’t know!', '这一句很长，可是小狗做什么？不知道！'), ('Jumps over the box.', 'Who jumps over the box? We don’t know!', '谁跳过箱子？不知道！')])
g3('bear', ['bear'], 'sleep', 'The bear', 'sleeps', 'cake', '熊在睡觉。', [('The bear and the lion.', 'What do the bear and the lion do? We don’t know!', '熊和狮子做什么？不知道！'), ('Sleeps in the big tent.', 'Who sleeps in the big tent? We don’t know!', '谁在大帐篷里睡觉？不知道！')])
g3('soup', ['soup'], 'hot', 'The soup', 'is hot', 'popc', '汤是热的。', [('The hot soup in the pot.', 'What is the hot soup like, or what does it do? We don’t know! It only tells us what.', '锅里的热汤怎么样了？不知道！这里只说了“什么”。'), ('Is very, very hot.', 'What is very, very hot? We don’t know!', '什么东西非常非常热？不知道！')])
g3('swim', ['monkey'], 'swim', 'The monkey', 'can swim', 'pool', '猴子会游泳。', [('The monkey in the pool.', 'What does the monkey do in the pool? We don’t know!', '猴子在水池里做什么？不知道！'), ('Can swim very fast.', 'Who can swim very fast? We don’t know!', '谁能游得很快？不知道！')])
g3('kids', ['Kim', 'Ben'], 'hop', 'Kim and Ben', 'jump', 'cake', 'Kim 和 Ben 跳起来。', [('Kim and Ben in the big tent.', 'What do Kim and Ben do in the big tent? We don’t know!', 'Kim 和 Ben 在大帐篷里做什么？不知道！'), ('Jumps up and down.', 'Who jumps up and down? We don’t know!', '谁在蹦蹦跳跳？不知道！')])
# ---------- game 4: Achoo! Find the incomplete one, then fix it ----------
def g4(id, w, v, lines, bad, a, b, miss, opts, zh, X, OK):   # OK: why the other two lines are complete
    s = a + ' ' + b + '.'; line('v4_' + id, 't', s)
    for i, t in enumerate(lines): line('l4_%s%d' % (id, i), 't', t)
    ok = [None if i == bad else why('c4_' + id, i, *OK[i]) for i in range(3)]
    D['G4'].append(dict(id=id, w=w, v=v, L=lines, bad=bad, a=a, b=b, miss=miss, o=opts, s=s, t=s, zh=zh, k=['l4_%s%d' % (id, i) for i in range(3)], v4='v4_' + id, ok=ok, x=[None] + [why('w4_' + id, i + 1, *x) for i, x in enumerate(X)], tag='c', q='Which one is not complete?', ans=lines[bad], opts=lines))
g4('clown', ['clown'], 'pie', ['The lion jumps.', 'The clown.', 'The birds fly.'], 1, 'The clown', 'eats a pie', 'b', ['eats a pie', 'the red nose', 'in the tent'], '小丑吃馅饼。', [('The red nose is only a thing. What does the clown do?', 'the red nose 只是一个东西。小丑做什么？'), ('In the tent tells us where. What does the clown do?', 'in the tent 只说了在哪里。小丑做什么？')], {0: ('Who? The lion. What does the lion do? Jumps. That one is complete!', '谁？狮子。做什么？跳。这一句是完整的！'), 2: ('Who? The birds. What do they do? Fly. That one is complete!', '谁？小鸟。做什么？飞。这一句是完整的！')})
g4('monkey', ['monkey'], 'bike', ['The soup is hot.', 'The bear sleeps.', 'Rides a bike.'], 2, 'The monkey', 'rides a bike', 'a', ['The monkey', 'Jumps high', 'In the tent'], '猴子骑自行车。', [('Jumps high tells us what somebody does. But who rides a bike?', 'Jumps high 说的是做什么。可是谁骑自行车？'), ('In the tent tells us where. But who rides a bike?', 'In the tent 只说了在哪里。可是谁骑自行车？')], {0: ('What? The soup. What is it like? Hot. That one is complete!', '什么？汤。怎么样？热的。这一句是完整的！'), 1: ('Who? The bear. What does the bear do? Sleeps. That one is complete!', '谁？熊。做什么？睡觉。这一句是完整的！')})
g4('two', ['seal', 'dog'], 'dance', ['The seal and the dog.', 'The ball rolls.', 'The lion is sleepy.'], 0, 'The seal and the dog', 'dance', 'b', ['dance', 'and the bear', 'near the pool'], '海豹和小狗跳舞。', [('And the bear is only one more who. What do they do?', 'and the bear 只是又多了一个“谁”。它们做什么？'), ('Near the pool tells us where. What do they do?', 'near the pool 只说了在哪里。它们做什么？')], {1: ('What? The ball. What does the ball do? Rolls. That one is complete!', '什么？球。做什么？滚。这一句是完整的！'), 2: ('Who? The lion. What is the lion like? Sleepy. That one is complete!', '谁？狮子。怎么样？困了。这一句是完整的！')})
g4('dog', ['dog'], 'sing', ['Kim waves.', 'The dog with the long ears.', 'The bear plays the drum.'], 1, 'The dog with the long ears', 'sings', 'b', ['sings', 'the red hat', 'on the box'], '长耳朵的小狗唱歌。', [('The red hat is only a thing. What does the dog do?', 'the red hat 只是一个东西。小狗做什么？'), ('On the box tells us where. What does the dog do?', 'on the box 只说了在哪里。小狗做什么？')], {0: ('It is short. But who? Kim. What does Kim do? Waves. That one is complete!', '这一句很短。可是，谁？Kim。做什么？挥手。这一句是完整的！'), 2: ('Who? The bear. What does the bear do? Plays the drum. That one is complete!', '谁？熊。做什么？打鼓。这一句是完整的！')})
g4('seal', ['seal'], 'swim', ['Ben waves.', 'Swims in the pool.', 'The birds sing.'], 1, 'The seal', 'swims in the pool', 'a', ['The seal', 'Eats a pie', 'On the box'], '海豹在水池里游泳。', [('Eats a pie tells us what somebody does. But who swims in the pool?', 'Eats a pie 说的是做什么。可是谁在水池里游泳？'), ('On the box tells us where. But who swims in the pool?', 'On the box 只说了在哪里。可是谁在水池里游泳？')], {0: ('Who? Ben. What does Ben do? Waves. That one is complete!', '谁？Ben。做什么？挥手。这一句是完整的！'), 2: ('Who? The birds. What do they do? Sing. That one is complete!', '谁？小鸟。做什么？唱歌。这一句是完整的！')})
# ---------- the child's own circus act: 5 x 5 x 4 = 100 sentences; the voice reads them in two parts ----------
W5 = [('lion', 'The lion'), ('clown', 'The clown'), ('eleph', 'The elephant'), ('monkey', 'The monkey'), ('seal', 'The seal')]
V5 = [('dance', 'dances'), ('sing', 'sings'), ('bike', 'rides a bike'), ('drum', 'plays the drum'), ('ball', 'spins a ball')]
C5 = [('box', 'on a box'), ('pool', 'in a pool'), ('cake', 'on a cake'), ('cloud', 'on a cloud')]
D['OWN'] = dict(w=W5, v=V5, c=C5)
for w, a in W5:
    for v, b in V5:
        for c, e in C5: line('v5_%s_%s_%s' % (w, v, c), 't', '%s %s %s!' % (a, b, e))
gen('i1', 't', 'Welcome back to the circus! Who can catch the flyer? Find the other half, and make a complete sentence! Drag the flyer to it, or tap it!', '欢迎回到马戏团！谁能接住空中飞人？找到另一半，组成一个完整的句子！把飞人拖过去，也可以直接点！')
gen('i2', 't', 'Something is behind the curtain! Read the card. Which part is missing? Pull that rope!', '幕布后面有东西！读一读卡片：缺了哪一部分？拉那根绳子！')
gen('i3', 't', 'The cannon only works with a complete sentence! Find it, and put it into the cannon!', '大炮只认完整的句子！找到它，放进大炮里！')
gen('i4', 't', 'Oh no! The little elephant sneezed on our poster! One sentence is not complete now. Find it, and fix it!', '糟糕！小象对着我们的海报打了个喷嚏！有一句不完整了。找到它，把它补好！')
gen('q1', 't', 'Which part makes a complete sentence?', '哪一部分能组成完整的句子？'); gen('q2', 't', 'What is missing?', '缺了什么？'); gen('q3', 't', 'Which one is a complete sentence?', '哪一句是完整的句子？'); gen('q4', 't', 'Which one is not complete?', '哪一句不完整？'); gen('q5', 't', 'Now fix it! Which part is missing?', '现在把它补好！缺的是哪一部分？')
gen('mo1', 'm', 'Three, two, one, fly!', '三，二，一，飞！'); gen('mo2', 'm', 'Ooh! What is it?', '哇！会是什么呢？'); gen('mo3', 'm', 'Ready, aim, fire!', '预备，瞄准，发射！'); gen('mo4', 'm', 'Bless you, little elephant!', '小象，保重呀！')
gen('ok1', 't', 'What a catch!', '接得真漂亮！'); gen('ok2', 't', 'Yes! You pulled the right rope!', '对！你拉对绳子了！'); gen('ok3', 't', 'Boom! That one is complete!', '轰！这一句是完整的！'); gen('ok4', 't', 'The poster is fixed!', '海报修好了！'); gen('ok5', 't', 'You found it! It is not complete.', '你找到了！这一句不完整。')
gen('bag0', 't', 'Tonight is your circus show! Who is the star?', '今晚是你的马戏团表演！谁是明星？'); gen('bag1', 't', 'What does your star do?', '你的明星表演什么？'); gen('bag2', 't', 'And where?', '在哪里表演？')
gen('fin', 't', 'What a show! And what a great complete sentence!', '太精彩了！而且这是一个很棒的完整句子！'); gen('sing', 'm', 'Freeze dance! When the music stops, everybody freezes. Tap the drum to go on!', '冻结舞！音乐一停，大家都不许动。敲一下鼓，继续跳！')
gen('done', 't', 'Hooray! You saved the show! Every sentence is complete!', '太好了！你救了这场表演！每一句话都完整了！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it
