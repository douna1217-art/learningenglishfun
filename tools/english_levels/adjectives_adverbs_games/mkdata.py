# Items and voice lines of the four games of "Who Is Behind the Wall?" (adjectives and adverbs, Grade 2).
import json, re
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def say(k, en, zh, sp='t'): return [line(k, sp, en), en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = say(k, en, zh, sp)
Z = dict(loud='吵闹的', quiet='安静的', quick='快的', slow='慢的', brave='勇敢的', neat='整洁的', loudly='大声地', quietly='轻轻地', quickly='很快地', slowly='慢慢地')
W = dict(robot='机器人', bunny='兔子', bear='熊', dog='狗')
# ---------- game 1: Shake the Box. Shake, listen, look; then give the customer the right toy ----------
KIND = dict(drum='loud', trumpet='loud', bear='quiet', pillow='quiet', car='quick', rocket='quick', snail='slow', turtle='slow'); NAME = dict(bear='teddy bear', rocket='toy rocket', car='toy car', snail='toy snail', turtle='toy turtle'); NZ = dict(drum='鼓', trumpet='小号', bear='玩具熊', pillow='枕头', car='玩具车', rocket='玩具火箭', snail='玩具蜗牛', turtle='玩具乌龟')
def g1(id, who, why, whyz, T):
    a = KIND[T[0]]; X = [say('w1_%s_%s' % (a, t), 'The %s is %s. The customer wants a %s toy.' % (NAME.get(t, t), KIND[t], a), '%s是%s，客人要的是%s玩具。' % (NZ[t], Z[KIND[t]], Z[a])) for t in T[1:]]
    D['G1'].append(dict(id=id, who=who, a=a, T=T, why=why, s='I want a %s toy.' % a, zh='%s我想要一个%s玩具。' % (whyz, Z[a]), p=line('p1_' + id, {'Ben': 'v', 'bear': 'v'}.get(who, 'm'), '%s I want a %s toy.' % (why, a)), v=line('v1_' + id, 't', 'What kind of toy? A %s toy!' % a), vz='什么样的玩具？%s玩具！' % Z[a], tag='a', q='%s  I want a ___ toy.' % why, ans=a, opts=[a] + [KIND[t] for t in T[1:]], x=X))
g1('band', 'Ben', 'I play in a band.', '我在乐队里演奏。', ['drum', 'bear', 'car'])
g1('baby', 'Kim', 'My baby brother is asleep.', '我的小弟弟睡着了。', ['pillow', 'trumpet', 'rocket'])
g1('race', 'dog', 'I love races.', '我最爱比赛。', ['car', 'snail', 'drum'])
g1('walk', 'bear', 'I never hurry.', '我从来不着急。', ['turtle', 'rocket', 'trumpet'])
# ---------- game 2: Mo's Busy Day. One adverb: Mo does it exactly that way ----------
def g2(id, why, whyz, s, sz, O, okz, X):
    a = O[0]; D['G2'].append(dict(id=id, why=why, pre=s, O=O, s='%s %s.' % (s, a), zh=whyz + sz, p=line('p2_' + id, 't', '%s %s ... ?' % (why, s)), v=line('v2_' + id, 't', okz[0]), vz=okz[1], tag='b', q='%s  %s ___.' % (why, s), ans=a, opts=O, x=[say('w2_%s%d' % (id, i + 1), e, z) for i, (e, z) in enumerate(X)]))
g2('baby', 'Shh! The baby is asleep.', '嘘！宝宝睡着了。', 'Mo walks', 'Mo 怎样走？', ['quietly', 'loudly', 'quickly'], ('Mo walks quietly. The baby is still asleep!', 'Mo 轻轻地走，宝宝还睡着！'), [('Stamp, stamp! Mo walks loudly, and the baby wakes up.', '咚咚！Mo 走得很大声，宝宝醒了。'), ('Bump! Mo walks quickly and hits the bed. The baby wakes up.', '砰！Mo 走得很快，撞到了床，宝宝醒了。')])
g2('bus', 'Look! The bus is leaving!', '看！公交车要开走了！', 'Mo runs', 'Mo 怎样跑？', ['quickly', 'slowly', 'quietly'], ('Mo runs quickly. Mo is on the bus!', 'Mo 跑得很快，赶上车了！'), [('Mo runs slowly. The bus is gone!', 'Mo 跑得很慢，车开走了！'), ('Mo runs quietly, on tiptoe. The bus is gone!', 'Mo 踮着脚轻轻跑，车开走了！')])
g2('soup', 'Careful! The bowl is full of hot soup.', '小心！碗里装满了热汤。', 'Mo walks', 'Mo 怎样走？', ['slowly', 'quickly', 'loudly'], ('Mo walks slowly. The soup stays in the bowl!', 'Mo 慢慢地走，汤没有洒！'), [('Mo walks quickly. Oh no, the soup is on the floor!', 'Mo 走得很快。哎呀，汤洒了！'), ('Stamp, stamp! Mo walks loudly. The soup is on the floor!', '咚咚！Mo 重重地走，汤洒了！')])
g2('game', 'The team is far away. They need help!', '球队离得很远，他们需要加油！', 'Mo cheers', 'Mo 怎样加油？', ['loudly', 'quietly', 'slowly'], ('Mo cheers loudly. The team hears Mo. Goal!', 'Mo 大声加油，球队听见了。进球！'), [('Mo cheers quietly. The team can’t hear Mo.', 'Mo 小声加油，球队听不见。'), ('Mo cheers slowly. The game is over too soon!', 'Mo 慢慢地加油，还没喊完，比赛就结束了！')])
# ---------- game 3: Word Frisbee. Throw the word to the word it describes ----------
def g3(id, w, N, V, F, zh, hard=0):
    nm = lambda x: x[0].upper() + x[1:]
    s = ('The ' if w not in ('Ben', 'Kim') else '') + (F[0][0] + ' ' if F[0][1] == 'n' else '') + N + ' ' + V + (' ' + F[-1][0] if F[-1][1] == 'v' else '') + '.'; fr = []
    for f, t in F:
        g, b = (N, V) if t == 'n' else (V, N); the = N if N in ('Ben', 'Kim') else 'the ' + N
        x = say('w3_%s_%s' % (id, f), ('%s does not tell how %s %s. It tells what kind of %s.' % (nm(f), the, V, N)) if t == 'n' else '%s does not tell what kind of %s. It tells how %s %s.' % (nm(f), N, the, V) if N not in ('Ben', 'Kim') else '%s does not describe %s. It tells how %s %s.' % (nm(f), N, N, V), ('%s 不说明怎样做，它说明是什么样的。' if t == 'n' else '%s 不说明是什么样的，它说明怎样做。') % f)
        fr.append(dict(w=f, t=t, x=x, p=line('f3_' + f, 't', 'Which word does %s describe?' % f), v=line('v3_%s_%s' % (id, f), 't', ('What kind of %s? %s! %s is an adjective.' % (N, nm(f), nm(f))) if t == 'n' else 'How does %s %s? %s! %s is an adverb.' % (the, {'jumps': 'jump', 'walks': 'walk', 'sings': 'sing', 'runs': 'run', 'dances': 'dance', 'sits': 'sit'}[V], nm(f), nm(f))), vz=('什么样的？%s！它是形容词，描述名词 %s。' if t == 'n' else '怎样做？%s！它是副词，描述动作 %s。') % (f, g), q='%s  Which word does "%s" describe?' % (s, f), ans=g, opts=[N, V] + (['the'] if s.startswith('The') else [f]), id='%s-%s' % (id, f)))
    D['G3'].append(dict(id=id, w=w, N=N, V=V, F=fr, s=s, zh=zh, p=line('p3_' + id, 't', s), hard=hard, tag='c'))
g3('dog', 'dog', 'dog', 'jumps', [('brave', 'n')], '勇敢的狗跳了起来。')
g3('robot', 'robot', 'robot', 'dances', [('neat', 'n')], '整洁的机器人在跳舞。')
g3('turtle', 'turtle', 'turtle', 'walks', [('slowly', 'v')], '乌龟慢慢地走。')
g3('ben', 'Ben', 'Ben', 'runs', [('quickly', 'v')], 'Ben 很快地跑。')
g3('bear', 'bear', 'bear', 'sings', [('loudly', 'v')], '熊大声地唱歌。')
g3('bunny', 'bunny', 'bunny', 'dances', [('quietly', 'v')], '兔子轻轻地跳舞。')
g3('two1', 'turtle', 'turtle', 'walks', [('brave', 'n'), ('slowly', 'v')], '勇敢的乌龟慢慢地走。', 1)
g3('two2', 'bear', 'bear', 'dances', [('neat', 'n'), ('quickly', 'v')], '整洁的熊很快地跳舞。', 1)
# ---------- game 4: Dance Maker. Read the wish, choose the dancer, then the dance ----------
def g4(id, w, a, A, b, B):
    s = 'A %s %s dances %s!' % (a, w, b)
    D['G4'].append(dict(id=id, w=w, a=a, b=b, A=[a] + A, B=[b] + B, s=s, zh='一只%s%s%s跳舞！' % (Z[a], W[w], Z[b]) if w != 'robot' else '一个%s%s%s跳舞！' % (Z[a], W[w], Z[b]), p=line('p4_' + id, 't', s), tag='d', q='A %s %s dances ___!  (How?)' % (a, w), ans=b, opts=[b, a, B[0]],
        xa=[say('xa_%s_%s_%s' % (w, x, a), 'This %s is %s. We want a %s %s.' % (w, x, a, w), '这%s%s是%s，我们要%s。' % ('个' if w == 'robot' else '只', W[w], Z[x], Z[a])) for x in A], xb=[say('xb_%s_%s' % (x, b), 'This dance goes %s. We want to see it %s.' % (x, b), '这是%s跳，我们要%s跳。' % (Z[x], Z[b])) for x in B]))
g4('r1', 'robot', 'brave', ['loud', 'quiet'], 'loudly', ['slowly', 'quietly'])
g4('b1', 'bear', 'loud', ['neat', 'quiet'], 'quickly', ['slowly', 'quietly'])
g4('u1', 'bunny', 'neat', ['brave', 'loud'], 'quietly', ['loudly', 'quickly'])
g4('d1', 'dog', 'quiet', ['brave', 'neat'], 'slowly', ['quickly', 'loudly'])
D['FREE'] = dict(w=['robot', 'bunny', 'bear', 'dog'], a=['brave', 'neat', 'loud', 'quiet'], b=['slowly', 'quickly', 'loudly', 'quietly'])
gen('free1', 't', 'Now you are the boss of the dance!'.replace('boss of the dance', 'dance maker'), '现在你来编舞！'); gen('free2', 't', 'What kind of dancer? Choose an adjective!', '什么样的舞者？选一个形容词！'); gen('free3', 't', 'How does it dance? Choose an adverb!', '怎样跳？选一个副词！'); gen('free4', 't', 'Which word tells how? Tap it!', '哪个词说明怎样跳？点一点！')
gen('free5', 't', 'That word tells what kind of dancer. Which word tells how?', '这个词说明是什么样的舞者。哪个词说明怎样跳？')
for a in D['FREE']['a'] + D['FREE']['b']: line('d_' + a, 't', a[0].upper() + a[1:] + '!')
# ---------- the town gets its colours back ----------
D['OWN'] = dict(h=[('red',) * 2, ('pink',) * 2, ('blue',) * 2, ('purple',) * 2], w=[('blue',) * 2, ('green',) * 2, ('pink',) * 2, ('orange',) * 2], f=[('yellow',) * 2, ('red',) * 2, ('green',) * 2, ('purple',) * 2])
gen('i1', 't', 'Tap a box to shake it. Then give the customer the right toy!', '点一点箱子，摇一摇。再把对的玩具送给客人！')
gen('i2', 't', 'Mo has a busy day! Choose the adverb. How does Mo do it?', 'Mo 今天很忙！选一个副词：Mo 要怎样做？')
gen('i3', 't', 'Throw the word to the word it describes!', '把这个词扔给它描述的词！')
gen('i4', 't', 'Read the wish! Choose the dancer. Then choose the dance!', '读一读观众的愿望！先选舞者，再选舞步！')
gen('ok1', 'm', 'Yes! Thank you!', '对！谢谢你！'); gen('ok2', 't', 'Well done, Mo!', 'Mo，做得好！'); gen('ok3', 't', 'Great throw!', '扔得真准！'); gen('ok4', 't', 'The audience loves it!', '观众太喜欢了！'); gen('okd', 't', 'Now choose the dance!', '现在选舞步！')
gen('bag0', 'a', 'Hello, I am Addy! What color are the houses?', '你好，我是 Addy！房子要什么颜色？'); gen('bag1', 'a', 'What color is the water?', '喷泉的水要什么颜色？'); gen('bag2', 'a', 'What color are the flags?', '小旗要什么颜色？')
gen('mov', 'v', 'I am Lee! Turn my key, and the parade starts!', '我是 Lee！转一转我的发条，大游行就开始！'); gen('mov2', 'a', 'Adjectives and adverbs: we need both! Here comes your dancer!', '形容词和副词，两个都需要！你的舞者来啦！')
gen('done', 't', 'Hooray! You know what adjectives and adverbs describe!', '太好了！你知道形容词和副词各描述什么了！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines')
for x in L: print(x[0], '|', x[2])
for g in ('G1', 'G2', 'G4'):
    for it in D[g]: assert len(set(it['opts'])) == 3 and it['ans'] in it['opts'], it; print(it['s'], it['zh'])
assert not re.search(r'(walks|runs|sings|dances|cheers) (slow|quick|loud|quiet|brave|neat)\b(?!ly)|boss|\b(he|she|him|his)\b', json.dumps(D).lower())
