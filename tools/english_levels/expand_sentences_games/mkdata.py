# Items and voice lines of the four Wish Machine games (expanding sentences, Grade 2).
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def gen(k, sp, en, zh): line(k, sp, en); D['GEN'][k] = [k, en, zh]
def cap(s): return s[0].upper() + s[1:]
# ---------- game 1: Bubble Zap. Mia's wish picture decides; a = before the gap, b = after it ----------
def g1(id, ob, v, a, b, opts, zh, X):   # opts[0] is right; X: what a wrong bubble really does
    s = '%s %s %s.' % (a, opts[0], b); k = line('p1_' + id, 't', '%s ... %s.' % (a, b)); line('v1_' + id, 't', s)
    D['G1'].append(dict(id=id, ob=ob, v=v, a=a, b=b, o=opts, s=s, t=s, zh=zh, p=k, v1='v1_' + id, x=[None] + [[line('w1_%s%d' % (id, i + 1), 't', e), e, z] for i, (e, z) in enumerate(X)], tag='k', q='Look at the wish. %s ___ %s.' % (a, b), ans=opts[0], opts=opts))
g1('fluffy', 'dog', 'wave', 'The', 'dog waves', ['fluffy', 'striped', 'muddy'], '毛茸茸的小狗挥手。', [('Oh! Now the dog is striped. But the dog in the wish has no stripes!', '哎呀！小狗有条纹了。可是愿望里的小狗没有条纹！'), ('Oh! Now the dog is muddy. But the dog in the wish is clean!', '哎呀！小狗满身是泥。可是愿望里的小狗很干净！')])
g1('small', 'dog', 'jump', 'The', 'dog jumps', ['small', 'spotted', 'huge'], '小小的狗在跳。', [('Oh! Now the dog is spotted. But the dog in the wish has no spots!', '哎呀！小狗有斑点了。可是愿望里的小狗没有斑点！'), ('Whoa! Now the dog is huge! Look at the wish. Is that dog huge?', '哇！小狗变得巨大！看看愿望，那只小狗是巨大的吗？')])
g1('spotted', 'dog', 'dance', 'The', 'dog dances', ['spotted', 'black', 'fluffy'], '有斑点的小狗跳舞。', [('Oh! Now the whole dog is black. But look at the dog in the wish. It is not all black!', '哎呀！小狗全身都黑了。可是看看愿望里的小狗，它不是全黑的！'), ('Oh! Now the dog is fluffy. But the dog in the wish is not fluffy!', '哎呀！小狗变得毛茸茸。可是愿望里的小狗不是毛茸茸的！')])
g1('muddy', 'dog', 'sing', 'The', 'dog sings', ['muddy', 'pink', 'small'], '满身是泥的小狗唱歌。', [('Oh! Now the dog is pink. But the dog in the wish is not pink!', '哎呀！小狗变成粉红色了。可是愿望里的小狗不是粉红色的！'), ('Oh! Now the dog is small. But the dog in the wish is not small!', '哎呀！小狗变小了。可是愿望里的小狗不小！')])
g1('hot', 'soup', '', 'Mia wants', 'soup', ['hot', 'cold', 'green'], 'Mia 想喝热汤。', [('Brrr! Now the soup is cold. Look at the wish. Is that soup cold?', '好冷！汤变凉了。看看愿望，那碗汤是凉的吗？'), ('Yuck! Now the soup is green. But the soup in the wish is not green!', '呃！汤变绿了。可是愿望里的汤不是绿色的！')])
g1('big', 'cake', '', 'Mo makes a', 'cake', ['big', 'small', 'blue'], 'Mo 做了一个大蛋糕。', [('Oh! Now the cake is small. Look at the wish. Is that cake small?', '哎呀！蛋糕变小了。看看愿望，那个蛋糕小吗？'), ('Oh! Now the cake is blue. But the cake in the wish is not blue!', '哎呀！蛋糕变蓝了。可是愿望里的蛋糕不是蓝色的！')])
# ---------- game 2: Conga Line. Put the adjective before its noun; w: the words, at: the place (after how many words) ----------
def g2(id, w, adj, at, noun, zh, pic, oth=None):   # oth: (place of the other noun, en, zh)
    ws = w.split(); s = ' '.join(ws[:at] + [adj] + ws[at:]) + '.'; line('v2_' + id, 't', s); line('p2_' + id, 't', w + '.'); line('a_' + adj, 't', cap(adj) + '!')
    e = 'Oops! %s tells what kind of %s. An adjective goes before the noun!' % (cap(adj), noun[0]); z = '哎呀！%s 说的是什么样的%s。形容词要放在名词前面！' % (adj, noun[1])
    D['G2'].append(dict(id=id, w=ws, adj=adj, at=at, s=s, t=s, zh=zh, pic=pic, p='p2_' + id, pa='a_' + adj, v2='v2_' + id, x=[line('w2_' + id, 't', e), e, z], y=[oth[0], line('y2_' + id, 't', oth[1]), oth[1], oth[2]] if oth else None, tag='p', q='Where does “%s” go? %s.' % (adj, w), ans=s, opts=[' '.join(ws[:k] + [adj] + ws[k:]) + '.' for k in ([at] + [j for j in range(1, len(ws) + 1) if j != at][:2])]))
g2('dog', 'The dog waves', 'brown', 1, ('dog', '小狗'), '棕色的小狗挥手。', 'dog')
g2('frog', 'The frog jumps', 'little', 1, ('frog', '青蛙'), '小小的青蛙在跳。', 'frog')
g2('soup', 'Mia eats soup', 'hot', 2, ('soup', '汤'), 'Mia 喝热汤。', 'soup')
g2('cake', 'Ben has a cake', 'big', 3, ('cake', '蛋糕'), 'Ben 有一个大蛋糕。', 'cake')
g2('see', 'The dog sees the frog', 'little', 4, ('frog', '青蛙'), '狗看见了小小的青蛙。', 'see', (1, 'Look at the picture! The dog is big. Which one is little?', '看看图！狗很大。哪一个是小小的？'))
g2('kid', 'The boy has a dog', 'spotted', 4, ('dog', '小狗'), '男孩有一只斑点狗。', 'kid', (1, 'Look at the picture! The boy has no spots. Which one is spotted?', '看看图！男孩身上没有斑点。哪一个有斑点？'))
# ---------- game 3: Magic Door. The door asks Where? or When? ----------
def g3(id, w, v, a, k, sc, opts, zh, X):   # opts: right, the other question, with somebody
    s = a + ' ' + opts[0] + '.'; line('p3_' + id, 't', a + ' ... . ' + ('Where?' if k == 'where' else 'When?')); line('v3_' + id, 't', s)
    D['G3'].append(dict(id=id, w=w, v=v, a=a, k=k, sc=sc, o=opts, s=s, t=s, zh=zh, p='p3_' + id, v3='v3_' + id, x=[None] + [[line('w3_%s%d' % (id, i + 1), 't', e), e, z] for i, (e, z) in enumerate(X)], tag='w', q='%s ___. %s' % (a, cap(k) + '?'), ans=opts[0], opts=opts))
g3('pond', 'frog', 'sing', 'The frog sings', 'where', ['pond', 'day'], ['in the pond', 'at night', 'with Mo'], '青蛙在池塘里唱歌。', [('It is dark now! At night tells when. But where does the frog sing?', '天黑了！at night 说的是什么时候。可是青蛙在哪里唱歌？'), ('Hello, Mo! With Mo tells who sings, too. But where does the frog sing?', '你好，Mo！with Mo 说的是和谁一起。可是青蛙在哪里唱歌？')])
g3('beach', 'dog', 'jump', 'The dog plays', 'where', ['beach', 'day'], ['at the beach', 'in the morning', 'with Ben'], '小狗在海边玩。', [('Good morning! In the morning tells when. But where does the dog play?', '早上好！in the morning 说的是什么时候。可是小狗在哪里玩？'), ('Hello, Ben! With Ben tells who plays, too. But where does the dog play?', '你好，Ben！with Ben 说的是和谁一起。可是小狗在哪里玩？')])
g3('kitchen', 'bear', 'pie', 'The bear eats a pie', 'where', ['kitchen', 'day'], ['in the kitchen', 'at night', 'with Kim'], '熊在厨房里吃馅饼。', [('It is dark now! At night tells when. But where does the bear eat?', '天黑了！at night 说的是什么时候。可是熊在哪里吃？'), ('Hello, Kim! With Kim tells who is there, too. But where does the bear eat?', '你好，Kim！with Kim 说的是和谁一起。可是熊在哪里吃？')])
g3('night', 'bear', 'dance', 'The bear dances', 'when', ['garden', 'night'], ['at night', 'in the park', 'with Ben'], '熊在晚上跳舞。', [('This is the park! In the park tells where. But when does the bear dance?', '这里是公园！in the park 说的是在哪里。可是熊什么时候跳舞？'), ('Hello, Ben! With Ben tells who dances, too. But when does the bear dance?', '你好，Ben！with Ben 说的是和谁一起。可是熊什么时候跳舞？')])
g3('morning', 'dog', 'sing', 'The dog sings', 'when', ['garden', 'morning'], ['in the morning', 'in the pond', 'with Mo'], '小狗在早上唱歌。', [('Splash! In the pond tells where. But when does the dog sing?', '哗啦！in the pond 说的是在哪里。可是小狗什么时候唱歌？'), ('Hello, Mo! With Mo tells who sings, too. But when does the dog sing?', '你好，Mo！with Mo 说的是和谁一起。可是小狗什么时候唱歌？')])
g3('star', 'frog', 'jump', 'The frog jumps', 'when', ['garden', 'night'], ['at night', 'at the beach', 'with Kim'], '青蛙在晚上跳。', [('This is the beach! At the beach tells where. But when does the frog jump?', '这里是海边！at the beach 说的是在哪里。可是青蛙什么时候跳？'), ('Hello, Kim! With Kim tells who jumps, too. But when does the frog jump?', '你好，Kim！with Kim 说的是和谁一起。可是青蛙什么时候跳？')])
# ---------- game 4: Secret Pick. Four sleepers = 2 kinds x 2 places; more: a detail that is true for all four ----------
def g4(id, n, zn, K, Z, P, ZP, mk, mp):
    for i in (0, 1):
        for j in (0, 1): line('v4_%s%d%d' % (id, i, j), 't', 'The %s %s sleeps %s.' % (K[i], n, P[j]))
    line('p4_' + id, 't', 'The %s sleeps.' % n)
    for i in (0, 1): line('k4_%s%d' % (id, i), 't', 'The %s %s sleeps.' % (K[i], n))
    x = {}
    for i in (0, 1): e = 'Wait! Come back! The %s in the picture is not %s!' % (n, K[i]); x['k%d' % i] = [line('w4_%sk%d' % (id, i), 't', e), e, '等等，快回来！图片里的%s不是%s的！' % (zn, Z[i])]
    for j in (0, 1): e = 'Wait! Come back! The %s in the picture does not sleep %s!' % (n, P[j]); x['p%d' % j] = [line('w4_%sp%d' % (id, j), 't', e), e, '等等，快回来！图片里的%s不是睡在%s！' % (zn, ZP[j])]
    if mk: e = 'All four are %s! So nobody goes away. Which detail helps us?' % mk[0]; x['k2'] = [line('w4_%sk2' % id, 't', e), e, '四只都%s！所以谁也没走。哪个细节能帮我们？' % mk[1]]
    if mp: e = 'It is night for all four! So nobody goes away. Which detail helps us?'; x['p2'] = [line('w4_p2', 't', e), e, '四只都是在晚上睡！所以谁也没走。哪个细节能帮我们？']
    D['G4'].append(dict(id=id, n=n, zn=zn, K=K + ([mk[0]] if mk else []), Z=Z, P=P + (['at night'] if mp else []), ZP=ZP, x=x, p='p4_' + id, s='The %s sleeps.' % n, t='', zh='', tag='d'))
g4('a', 'dog', '小狗', ['fluffy', 'spotted'], ['毛茸茸', '有斑点'], ['in a box', 'on a rug'], ['箱子里', '地毯上'], None, None)
g4('b', 'dog', '小狗', ['brown', 'pink'], ['棕色', '粉红色'], ['on a chair', 'in a tent'], ['椅子上', '帐篷里'], ('sleepy', '很困'), 1)
g4('c', 'frog', '青蛙', ['big', 'little'], ['大大', '小小'], ['in a box', 'on a chair'], ['箱子里', '椅子上'], ('green', '是绿色的'), 1)
g4('d', 'dog', '小狗', ['striped', 'muddy'], ['有条纹', '满身是泥'], ['in a tent', 'on a rug'], ['帐篷里', '地毯上'], ('sleepy', '很困'), 1)
# ---------- the child's own wish: 4 x 4 x 4 x 4 = 256 sentences; the voice reads them in two halves ----------
W5 = [('dog', 'dog'), ('frog', 'frog'), ('bear', 'bear'), ('dragon', 'dragon')]; K5 = [('tiny', 'tiny'), ('huge', 'huge'), ('pink', 'pink'), ('spotted', 'spotted')]
V5 = [('dance', 'dances'), ('sing', 'sings'), ('jump', 'jumps'), ('sleep', 'sleeps')]; C5 = [('pond', 'in the pond'), ('beach', 'at the beach'), ('party', 'at the party'), ('night', 'at night')]
D['OWN'] = dict(w=W5, k=K5, v=V5, c=C5)
for w, a in W5:
    for k, b in K5: line('v5_%s_%s' % (w, k), 't', 'The %s %s' % (b, a))
for v, a in V5:
    for c, b in C5: line('v6_%s_%s' % (v, c), 't', '%s %s!' % (a, b))
gen('i1', 't', 'The Wish Machine is ready! Look at the wish. Which word is in it? Pop that bubble on the dog, or on the food!', '许愿机准备好了！看看愿望图片：哪个词说得对？把那个泡泡拖过去，也可以直接点！')
D['GEN']['i1'][1] = 'The Wish Machine is ready! Look at the picture. Which detail makes the wish come true? Pop that bubble!'; L[[x[0] for x in L].index('i1')] = ('i1', 't', D['GEN']['i1'][1]); D['GEN']['i1'][2] = '许愿机准备好了！看看图片：哪个细节能让愿望成真？戳破那个泡泡！'
gen('i2', 't', 'The words want to dance! One more word wants to come in. Where does it go? Drag it into the line, or tap the place!', '单词们想跳舞！还有一个词也想加入。它该站在哪里？把它拖进队伍，也可以直接点那个位置！')
gen('i3', 't', 'This is the Magic Door! It asks a question: where, or when? Put the right detail into the door!', '这是任意门！它会问一个问题：在哪里，还是什么时候？把对的细节放进门里！')
gen('i4', 't', 'Shh! Everybody sleeps. Mia thinks of only one of them. Look at the picture! Add details, and the others fly away!', '嘘！大家都在睡觉。Mia 心里只想着其中一只。看看图片！加上细节，其他的就会飞走！')
gen('i5', 't', 'Now it is your turn! Pick one, but do not tell me! I close my eyes!', '现在轮到你了！选一只，不过别告诉我！我闭上眼睛！')
gen('q1', 't', 'Which detail makes the wish come true?', '哪个细节能让愿望成真？'); gen('q2', 't', 'Where does it go?', '它该放在哪里？'); gen('q3', 't', 'Which detail opens the door?', '哪个细节能打开门？'); gen('q4', 't', 'What kind?', '什么样的？'); gen('q5', 't', 'Where?', '在哪里？'); gen('q6', 't', 'Give me two details, and I can find it! What kind?', '给我两个细节，我就能找到它！是什么样的？')
gen('mo2', 'm', 'One, two, three, kick!', '一，二，三，踢腿！')
gen('ok1', 't', 'Pop! The wish comes true!', '啵！愿望成真了！'); gen('ok2', 't', 'Yes! The adjective goes before the noun!', '对！形容词放在名词前面！'); gen('ok3', 't', 'The door is open!', '门打开了！'); gen('ok4', 't', 'Good! Two are left.', '很好！还剩两只。'); gen('ok5', 't', 'Only one is left! That is the one!', '只剩一只了！就是它！'); gen('ok6', 't', 'I found it! Your details are very clear!', '我找到了！你的细节说得真清楚！')
gen('bag0', 't', 'The machine makes your wish, too! Who is in your wish?', '许愿机也能实现你的愿望！你的愿望里有谁？'); gen('bag1', 't', 'What kind?', '什么样的？'); gen('bag2', 't', 'What does it do?', '它在做什么？'); gen('bag3', 't', 'Where, or when?', '在哪里，或者什么时候？')
gen('pull', 't', 'Now pull the lever!', '现在拉下拉杆！'); gen('fin', 't', 'Wow! What a clear sentence! Your wish comes true!', '哇！这个句子真清楚！你的愿望成真了！')
gen('sing', 'm', 'Let’s sing! When the music stops, pull the lever, and the sentence grows!', '一起唱歌吧！音乐一停，就拉下拉杆，句子会变长！')
gen('done', 't', 'Hooray! You can expand sentences with details!', '太好了！你会用细节扩写句子了！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3'):
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it
