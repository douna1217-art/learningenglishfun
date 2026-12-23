# Items and voice lines of the four Mask Party games (irregular past tense: words to know by heart, Grade 2).
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def say(k, en, zh, sp='t'): return [line(k, sp, en), en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = say(k, en, zh, sp)
def cap(s): return s[0].upper() + s[1:]
PAST = dict(have='had', make='made', say='said', do='did', see='saw', take='took', eat='ate', go='went')
NOW = dict(have='has', make='makes', say='says', do='does', see='sees', take='takes', eat='eats', go='goes'); BASE = {v: k for k, v in PAST.items()}
def isp(p, q=0): return '%s is the past tense of %s.' % (cap(p), BASE[p])
def isz(p): return '%s 是 %s 的过去式' % (p, BASE[p])
# ---------- game 1: Take Off the Mask. The mask shows the past tense; who is behind it? ----------
def g1(b, no, s, zh):
    a = PAST[b]
    D['G1'].append(dict(id=b, b=b, ok=a, s=s, zh=zh, p=line('p1_' + b, 't', '%s is the past tense of ... ?' % cap(a)), v=line('v1_' + b, 't', s), tag='a', q='%s is the past tense of ___.' % cap(a), ans=b, opts=[b] + no, x=[say('w1_%s_%s' % (b, n), 'No! I am %s. The past tense of %s is %s.' % (a, n, PAST[n]), '不对！我是 %s。%s 的过去式是 %s。' % (a, n, PAST[n]), 'm') for n in no]))
g1('go', ['see', 'do'], 'Yesterday, the monkey went to the beach.', '昨天，猴子去了海边。')
g1('have', ['say', 'go'], 'Yesterday, the lion had a red balloon.', '昨天，狮子有一个红气球。')
g1('make', ['take', 'have'], 'Yesterday, Mia made a cake.', '昨天，Mia 做了一个蛋糕。')
g1('say', ['see', 'eat'], 'Yesterday, the duck said, “Quack!”', '昨天，鸭子说：“嘎！”')
g1('do', ['say', 'have'], 'Yesterday, the bear did a funny dance.', '昨天，熊跳了一支搞笑的舞。')
g1('see', ['say', 'take'], 'Yesterday, the cat saw the moon.', '昨天，猫看见了月亮。')
g1('take', ['make', 'eat'], 'Yesterday, the dog took a bath.', '昨天，狗洗了个澡。')
g1('eat', ['take', 'go'], 'Yesterday, Ben ate an apple.', '昨天，Ben 吃了一个苹果。')
# ---------- game 2: Snap Yesterday. Press when the picture matches; the other two pictures show other verbs ----------
def g2(b, w, wz, post, zh, A):
    a = PAST[b]; s = 'Yesterday, %s %s%s %s' % (w, a, ',' if post[0] == '“' else '', post); X = []
    for i, (t, z) in enumerate(A): X.append(say('w2_%s%d' % (b, i), 'Look at your photo! Here, %s %s. We want %s.' % (w, t, a), '看你的照片！这里%s%s。我们要找的是 %s。' % (wz, z, a)) + ['%s %s.' % (cap(w), t)])
    D['G2'].append(dict(id=b, b=b, ok=a, s=s, zh=zh, p=line('p2_' + b, 't', s), v='p2_' + b, tag='b', q='%s means ...' % s, ans='%s already happened' % a if 0 else '%s = %s, yesterday' % (a, b), opts=['%s = %s, yesterday' % (a, b)] + ['%s = %s, yesterday' % (a, BASE[t.split()[0].strip(',')]) for t, z in A], x=X))
g2('eat', 'the bear', '熊', 'a pizza.', '昨天，熊吃了比萨。', [('made a pie', '做了一个派'), ('said, “Hello!”', '说了“你好！”')])
g2('make', 'Kim', ' Kim ', 'a cake.', '昨天，Kim 做了一个蛋糕。', [('ate a cake', '吃了一个蛋糕'), ('took a photo', '拍了一张照片')])
g2('see', 'the cat', '猫', 'the moon.', '昨天，猫看见了月亮。', [('went to the moon', '去了月亮上'), ('had a red balloon', '有一个红气球')])
g2('do', 'the frog', '青蛙', 'a funny dance.', '昨天，青蛙跳了一支搞笑的舞。', [('said, “Hello!”', '说了“你好！”'), ('ate an apple', '吃了一个苹果')])
g2('take', 'the monkey', '猴子', 'a photo.', '昨天，猴子拍了一张照片。', [('ate a banana', '吃了一根香蕉'), ('went to the zoo', '去了动物园')])
g2('say', 'the duck', '鸭子', '“Hello!”', '昨天，鸭子说：“你好！”', [('ate corn', '吃了玉米'), ('had a blue hat', '有一顶蓝帽子')])
# ---------- game 3: Break the Pot ----------
def g3(id, b, sc, pre, post, now, other, zh):
    a = PAST[b]; s = '%s %s%s %s' % (pre, a, ',' if post[0] == ',' else '', post.lstrip(', '))
    D['G3'].append(dict(id=id, b=b, sc=sc, pre=pre, post=post, s=s, zh=zh, p=line('p3_' + id, 't', '%s ... %s' % (pre, post.lstrip(', '))), v=line('v3_' + id, 't', s), tag='c', q='%s ___%s' % (pre, post if post[0] == ',' else ' ' + post), ans=a, opts=[a, now, other], x=[say('w3_%sa' % id, '%s tells what happens every day. This was yesterday!' % cap(now), '%s 说的是每天的事，可这是昨天的事！' % now), say('w3_%sb' % id, '%s It does not fit this sentence.' % isp(other), '%s，放在这句话里不通！' % isz(other))]))
g3('go', 'go', 'zoo', 'Yesterday, we', 'to the zoo.', 'go', 'said', '昨天，我们去了动物园。')
g3('see', 'see', 'whale', 'Yesterday, Ben', 'a whale.', 'sees', 'went', '昨天，Ben 看见了一头鲸鱼。')
g3('eat', 'eat', 'corn', 'Yesterday, the duck', 'corn.', 'eats', 'went', '昨天，鸭子吃了玉米。')
g3('have', 'have', 'hat', 'Yesterday, the cat', 'a blue hat.', 'has', 'did', '昨天，猫有一顶蓝帽子。')
g3('make', 'make', 'mask', 'Yesterday, Mia', 'a mask.', 'makes', 'went', '昨天，Mia 做了一个面具。')
g3('say', 'say', 'hello', 'Yesterday, the bear', ', “Hello!”', 'says', 'saw', '昨天，熊说：“你好！”')
g3('do', 'do', 'fdance', 'Yesterday, the frog', 'a funny dance.', 'does', 'ate', '昨天，青蛙跳了一支搞笑的舞。')
g3('take', 'take', 'photo', 'Yesterday, Kim', 'a photo.', 'takes', 'said', '昨天，Kim 拍了一张照片。')
# ---------- game 4: Wrong Costume. Tap the verb that is not for yesterday, then give it the right costume ----------
def g4(id, b, who, sc, W, no, whz, rest, restz, zh):
    a = PAST[b]; n = NOW[b]; w = W[1]; s = ' '.join([W[0], w, a + (',' if W[3][0] == '“' else ''), W[3]]); spoken = ' '.join([W[0], w, n + (',' if W[3][0] == '“' else ''), W[3]])
    f = [say('f_yes', 'Yesterday tells when. That is right! Which verb is not for yesterday?', 'Yesterday 说的是时间，没有错！哪个动词不是昨天的？'), say('f_' + id, '%s tells who. That is right! Which verb is not for yesterday?' % cap(w), '%s 说的是谁，没有错！哪个动词不是昨天的？' % w), say('g_' + id, *[rest + ' That is right! Which verb is not for yesterday?', restz + '，没有错！哪个动词不是昨天的？'])]
    D['G4'].append(dict(id=id, b=b, who=who, sc=sc, W=[W[0], w, n + (',' if W[3][0] == '“' else ''), W[3]], f=f, s=s, zh=zh, p=line('p4_' + id, 't', spoken), p2=line('q4_' + id, 't', '%s? That is for every day. What is the past tense of %s?' % (cap(n), b)), v=line('v4_' + id, 't', s), tag='d', q='Yesterday! Fix the verb: %s' % spoken, ans=a, opts=[a] + no, x=[say('w4_%s_%s' % (id, k), '%s We need the past tense of %s.' % (isp(k), b), '%s。我们要的是 %s 的过去式。' % (isz(k), b)) for k in no]))
Y = 'Yesterday,'
g4('bear', 'go', 'bear', 'bbeach', [Y, 'the bear', '', 'to the beach.'], ['saw', 'did'], '熊', 'To the beach tells where.', 'to the beach 说的是地点', '昨天，熊去了海边。')
g4('pie', 'make', 'Kim', 'pie', [Y, 'Kim', '', 'a pie.'], ['said', 'went'], 'Kim', 'A pie tells what.', 'a pie 说的是东西', '昨天，Kim 做了一个派。')
g4('parrot', 'say', 'parrot', 'parrot', [Y, 'the parrot', '', '“Hello!”'], ['did', 'took'], '鹦鹉', 'Hello is what the parrot said.', 'Hello 是鹦鹉说的话', '昨天，鹦鹉说：“你好！”')
g4('bath', 'take', 'dog', 'take', [Y, 'the dog', '', 'a bath.'], ['went', 'ate'], '狗', 'A bath tells what.', 'a bath 说的是洗澡', '昨天，狗洗了个澡。')
g4('apple', 'eat', 'lion', 'lapple', [Y, 'the lion', '', 'an apple.'], ['said', 'did'], '狮子', 'An apple tells what.', 'an apple 说的是东西', '昨天，狮子吃了一个苹果。')
# ---------- two friends in one coat ----------
D['OWN'] = dict(w=[('lion', 'the lion', 'the lion'), ('Kim', 'Kim', 'Kim'), ('bear', 'the bear', 'the bear'), ('monkey', 'the monkey', 'the monkey')], b=[('dog', 'the dog', 'the dog'), ('cat', 'the cat', 'the cat'), ('parrot', 'the parrot', 'the parrot'), ('Mia', 'Mia', 'Mia')],
    v=[('moon', 'to the moon', 'the moon'), ('zoo', 'to the zoo', 'the zoo'), ('beach', 'to the beach', 'the beach'), ('park', 'to the park', 'the park')], c=[('pizza', 'a giant pizza', 'a giant pizza'), ('cake', 'a big cake', 'a big cake'), ('banana', 'a giant banana', 'a giant banana'), ('pie', 'a big pie', 'a big pie')])
for k, t, z in D['OWN']['v']: line('oa_' + k, 'm', 'We went %s!' % t)
for k, t, z in D['OWN']['c']: line('ob_' + k, 'm', 'We ate %s!' % t)
gen('i1', 't', 'Look at the mask. It is a past tense verb! Which verb is behind it? Give it the right name tag!', '看面具上的过去式！它后面是哪个动词？给它戴上对的名牌！')
gen('i2', 't', 'Read the sentence. Watch the friend. When the picture matches, press the button!', '读一读句子，看着朋友。画面一样的时候，就按快门！')
gen('i3', 't', 'Which verb fits the sentence? Hit the right pot, and the sweets fall out!', '哪个动词放在句子里才对？打对彩罐，糖果就掉下来！')
gen('i4', 't', 'Oh dear! One word wears the wrong costume. Find it, and change it!', '哎呀！有一个词穿错了衣服，找出来，给它换一件！')
gen('q3', 't', 'Which word is right?', '哪个词对？'); gen('q4', 't', 'Which word needs to change?', '哪个词要换？')
gen('ok1', 't', 'Yes! The mask is off!', '对！面具揭开了！'); gen('ok2', 't', 'Click! What a good photo!', '咔嚓！拍得真好！'); gen('ok3', 't', 'Hooray! Sweets for everybody!', '太好了！大家都有糖吃！'); gen('ok4', 't', 'What a nice costume! Now it is right for yesterday!', '好漂亮的衣服！这下是昨天的事了！')
gen('bag0', 't', 'Two friends wear one coat! Who is on top?', '两个朋友穿一件大衣！上面是谁？'); gen('bag1', 't', 'Who is below?', '下面藏着谁？'); gen('bag2', 't', 'Where did they go?', '他们去了哪里？'); gen('bag3', 't', 'What did they eat?', '他们吃了什么？')
gen('mov', 't', 'Who is in this big coat? Pull it open!', '这件大衣里是谁？把它拉开！'); gen('mov2', 'm', 'It was us! We had one coat!', '是我们！我们合穿了一件大衣！')
gen('done', 't', 'Hooray! You know eight more past tense verbs!', '太好了！你又学会了八个动词的过去式！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it; print(it['s'], '|', it['zh'], '|', it['opts'][1:])
