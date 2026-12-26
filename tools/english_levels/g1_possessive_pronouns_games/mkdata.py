# Items and voice lines of the four games of "Whose Little Shoe?" (possessive pronouns before a thing, Grade 1, L.1.1.d).
# The games only practise: one short task, one sentence after a mistake. Example sentences have no Chinese.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, a, b): line(k, 't', a[0] + ' ' + b[0]); D['X'][k] = [k, a[0] + ' ' + b[0], a[1] + b[1]]
M = {'His': ('His means: one man is the owner.', 'his 指主人是一个男人。'), 'Her': ('Her means: one woman is the owner.', 'her 指主人是一个女人。'), 'Its': ('Its means: one thing is the owner.', 'its 指主人是一样东西。'), 'Their': ('Their means: more than one owner.', 'their 指主人不止一个。'),
     'My': ('My means: the speaker is the owner.', 'my 指主人是说话的人。'), 'Your': ('Your means: the listener is the owner.', 'your 指主人是听话的人。'), 'Our': ('Our means: the speaker and others are the owners.', 'our 指主人是说话的人和别的人。')}
one = lambda n, zh, k: ('But %s is one %s!' % (n, k), '可是%s%s！' % (zh, {'man': '是一个男人', 'woman': '是一个女人', 'thing': '是一样东西'}[k]))
B = {'king': one('the king', '国王', 'man'), 'queen': one('the queen', '女王', 'woman'), 'car': one('the car', '小车', 'thing'), 'bike': one('the bike', '自行车', 'thing'), 'robot': one('the robot', '机器人', 'thing'), 'Grandpa': one('Grandpa', '爷爷', 'man'), 'Grandma': one('Grandma', '奶奶', 'woman'),
     'wizard': one('the wizard', '巫师', 'man'), 'captain': one('the captain', '船长', 'woman'), 'farmer': one('the farmer', '农夫', 'man'), 'Mom': one('Mom', '妈妈', 'woman'), 'Dad': one('Dad', '爸爸', 'man'),
     'ducks': ('But here are three ducks!', '可是这里有三只鸭子！'), 'boys': ('But here are three boys!', '可是这里有三个男孩！'), 'girls': ('But here are three girls!', '可是这里有三个女孩！')}
N = lambda w: {'ducks': 'the three ducks', 'boys': 'the three boys', 'girls': 'the three girls'}.get(w, w if w[0].isupper() else 'the ' + w)
# game 1: Hat Catapult. h: the hat; P: who stands on the wall, the owner first; nw: who takes the empty place on the wall afterwards
for p, h, P, nw in [('Her', 'bonnet', ['queen', 'king', 'ducks', 'car'], 'Grandma'), ('Its', 'helm', ['car', 'king', 'ducks', 'Grandma'], 'bike'), ('His', 'tophat', ['king', 'ducks', 'Grandma', 'bike'], 'Grandpa'), ('Their', 'three', ['ducks', 'Grandma', 'bike', 'Grandpa'], '')]:
    i = p.lower(); t = '%s %s!' % (p, 'hats' if p == 'Their' else 'hat'); line('q1_' + i, 't', t)
    for w in P[1:]: ex('e1_%s_%s' % (i, w), M[p], B[w])
    D['G1'].append(dict(id=i, p=p, th=t[len(p) + 1:-1], h=h, P=P, nw=nw, tag='a', q=t + ' Who is the owner?', ans=N(P[0]), opts=[N(w) for w in P], vt=t))
# game 2: Magic Door Signs. w: the owner in front of the plain house
for w, th, O in [('king', 'house', ['His', 'Her', 'Their']), ('ducks', 'house', ['Their', 'His', 'Its']), ('queen', 'house', ['Her', 'Its', 'His']), ('car', 'garage', ['Its', 'Their', 'Her'])]:
    G['q2_' + w] = ['', th + '!']; t = '%s %s!' % (O[0], th); line('a2_' + w, 't', t)
    for o in O[1:]: ex('e2_%s_%s' % (w, o), M[o], B[w])
    D['G2'].append(dict(id=w, w=w, th=th, tag='b', q='%s stands in front of the door. ☐ %s!' % (N(w).capitalize() if w != 'ducks' else 'Three ducks', th) if w != 'ducks' else 'Three ducks stand in front of the door. ☐ house!', ans=O[0], opts=O, vt=t))
# game 3: Pizza Drone. s: the speaker, f: the faces on the slip
for i, s, f, a, E in [('kim', 'Kim', ['Kim'], 'My', {'Your': ('But the pizza is for Kim, the speaker!', '可是比萨是给说话的 Kim 的！'), 'Our': ('But the pizza is only for Kim!', '可是比萨只给 Kim 一个人！')}),
    ('ben', 'Kim', ['Ben'], 'Your', {'My': ('But the pizza is for Ben, the listener!', '可是比萨是给听话的 Ben 的！'), 'Our': ('But the pizza is only for Ben!', '可是比萨只给 Ben 一个人！')}),
    ('ben2', 'Ben', ['Ben'], 'My', {'Your': ('But the pizza is for Ben, the speaker!', '可是比萨是给说话的 Ben 的！'), 'Our': ('But the pizza is only for Ben!', '可是比萨只给 Ben 一个人！')}),
    ('our', 'Kim', ['Kim', 'Ben'], 'Our', {'My': ('But the pizza is for Ben, too!', '可是比萨也是给 Ben 的！'), 'Your': ('But the pizza is for Kim, too!', '可是比萨也是给 Kim 的！')})]:
    G['q3_' + i] = ['', 'pizza!']; line('a3_' + a, 't', a + ' pizza!')
    for o, b in E.items(): ex('e3_%s_%s' % (i, o), M[o], b)
    D['G3'].append(dict(id=i, s=s, f=f, tag='c', q='%s speaks. The pizza is for %s. ☐ pizza!' % (s, ' and '.join(f)), ans=a, opts=['My', 'Your', 'Our'], vt=a + ' pizza!'))
# game 4: Disguise Parade. wr: who wears the boots; P: the owners with their boxes, the right one first; K: what is in the boxes
for i, wr, n, p, P, K in [('his', 'queen', 'The queen', 'his', ['wizard', 'Grandma', 'ducks'], ['blue', 'skate', 'duck']), ('her', 'king', 'The king', 'her', ['captain', 'Grandpa', 'boys'], ['red', 'duck', 'skate']),
    ('their', 'Kim', 'Kim', 'their', ['girls', 'farmer', 'Mom'], ['gold', 'skate', 'duck']), ('its', 'Ben', 'Ben', 'its', ['robot', 'Dad', 'Grandma'], ['mud', 'duck', 'skate'])]:
    t = '%s wears %s boots.' % (n, p); line('q4_' + i, 't', t); c = p.capitalize()
    for w in P[1:]: ex('e4_%s_%s' % (i, w), M[c], B[w])
    D['G4'].append(dict(id=i, wr=wr, pre=n + ' wears', p=p, P=P, K=K, tag='d', q=t + ' Who is the owner?', ans=N(P[0]), opts=[N(w) for w in P], vt=t))
for k, sp, t in [('i1', 't', 'Listen! Whose hat flies?'), ('i2', 't', 'Make the door signs! Which word fits?'), ('i3', 't', 'Pizza time! Which word fits?'), ('i4', 't', 'Shh! Whose boots? Tap the owner!'),
    ('fin1', 't', 'Now they all have hats! Hooray!'), ('fin2', 't', 'What a funny street!'), ('fin3', 't', 'One slice is left. Look! The shy clock is hungry!'), ('fin4', 't', 'We are so near! The shy clock looks at us!'),
    ('c1', 't', 'A little tin! Open it!'), ('c1b', 't', 'Red shoe polish! Who has a red shoe?'), ('c2', 't', 'A brush! Tap it!'), ('c2b', 't', 'Shine, shine! Somebody loves the red shoes!'), ('c3', 't', 'A photo! Turn it over!'), ('c3b', 't', 'The clock dances! It has two red shoes!'), ('c4', 't', 'A shoe box! Open it!'), ('c4b', 't', 'It is empty! For little feet!'),
    ('g0', 't', 'One foot has no shoe! Give the shoe back! Tap the shoe!'), ('g1', 't', 'Its shoe! Tick, tock, tick, tock!'), ('g2', 't', 'But how did the shoe get under the plate? Look at the party! The clock danced and danced!'), ('g3', 't', 'Hop! Its shoe flew under the plate!'),
    ('g4', 't', 'Not Kim! Not Mo! Not the duck! The clock is the owner!'), ('g5', 't', 'Now ring the clock! Tap it!'), ('g6', 't', 'Ding, dong! Everybody dances!'), ('tz1', 't', 'Look at the cake plate! Only crumbs!'), ('tz2', 's', 'Someone ate everything!')]: line(k, sp, t)
bad = re.compile(r"\b(it's|mine|yours|hers|blank)\b", re.I); assert not [t for _, _, t in L if bad.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
