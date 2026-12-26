# Items and voice lines of the four games of "Someone Ate Everything!" (indefinite pronouns, Grade 1, L.1.1.d).
# The games only practise: one short task, one short explanation after a mistake. Example sentences have no Chinese.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, a, b): line(k, 't', a[0] + ' ' + b[0]); D['X'][k] = [k, a[0] + ' ' + b[0], a[1] + b[1]]
M = {'Everyone': ('Everyone means: all people.', 'everyone 指所有的人。'), 'Someone': ('Someone means: one person. We do not know who.', 'someone 指某一个人，我们不知道是谁。'), 'No one': ('No one means: zero people.', 'no one 指一个人也没有。'),
     'Everything': ('Everything means: all things.', 'everything 指所有的东西。'), 'Something': ('Something means: one thing. We do not know what.', 'something 指某一样东西，我们不知道是什么。'), 'Nothing': ('Nothing means: zero things.', 'nothing 指一样东西也没有。')}
key = lambda w: w.lower().replace(' ', '')
# game 1: Night Train. Every carriage has four windows: all (four do it), three (three do it), zero (four people, not one does it), blind (four blinds, one voice)
def cars(v): # the verb decides what is wrong with a carriage
    s = v == 'sings'; V = 'sing' if s else 'sleep'; Z = '唱歌' if s else '睡觉'
    return {'all': ('But here all four people %s!' % V, '可是这里四个人都在%s！' % Z), 'three': ('But here only three people %s!' % V, '可是这里只有三个人在%s！' % Z), 'zero': ('But here zero people %s!' % V, '可是这里没有人在%s！' % Z),
            'blind': (('But here we hear only one voice!', '可是这里只听到一个声音！') if s else ('But here only one person snores!', '可是这里只有一个人在打呼噜！'))}
for i, w, v, a, c, g, q in [('sing', 'Everyone', 'sings', 'all', 4, 'egg', 'Four people are in the train. All four people sing.'), ('zero', 'No one', 'sings', 'zero', 4, 'milk', 'Four people are in the train. All four people sleep.'),
    ('voice', 'Someone', 'sings', 'blind', 4, 'flour', 'The blinds are down. We hear one voice.'), ('sleep', 'Everyone', 'sleeps', 'all', 4, 'sugar', 'Four people are in the train. All four people close their eyes.')]:
    t = '%s %s!' % (w, v); line('q1_' + i, 't', t); O = ['all', 'three', 'zero', 'blind']
    for o in O:
        if o != a: ex('e1_%s_%s' % (i, o), M[w], cars(v)[o])
    D['G1'].append(dict(id=i, p=w, v=v, ans=a, opts=O, g=g, tag='a', q='%s ☐ %s!' % (q, v), ro=['Everyone', 'Someone', 'No one'], ra=w, vt=t))
# game 2: Robot Chef. T: what lies on the table
four = ('But the card shows all four things!', '可是卡片上四样东西都要放！'); zero = ('But the card shows zero things!', '可是卡片上画着：一样都不放！'); three = ('But the card shows all three cakes!', '可是卡片上三块蛋糕都要放！')
for i, r, O, T, E, q in [('bowl', 'goes into the bowl', ['Everything', 'Something', 'Nothing'], ['egg', 'milk', 'flour', 'sugar'], {'Something': four, 'Nothing': four}, 'The robot takes the egg, the milk, the flour and the sugar. All four things go into the bowl.'),
    ('boots', 'goes into the bowl', ['Nothing', 'Everything', 'Something'], ['boot', 'boot', 'boot'], {'Everything': zero, 'Something': zero}, 'Only old boots are on the table. The robot takes zero things.'),
    ('bag', 'is in the flour bag', ['Something', 'Nothing', 'Everything'], [], {'Nothing': ('But look! The bag moves!', '可是你看，袋子在动！'), 'Everything': ('But look! There is only one bump!', '可是你看，只有一个鼓包！')}, 'The flour bag moves. We do not know what it is.'),
    ('oven', 'goes into the oven', ['Everything', 'Something', 'Nothing'], ['tin', 'tin', 'tin'], {'Something': three, 'Nothing': three}, 'Three cakes are on the table. All three cakes go into the oven.')]:
    G['q2_' + i] = ['', r + '!']; t = '%s %s!' % (O[0], r); line('a2_' + i, 't', t)
    for o, b in E.items(): ex('e2_%s_%s' % (i, key(o)), M[o], b)
    D['G2'].append(dict(id=i, r=r, T=T, ans=O[0], opts=O, tag='b', q='%s ☐ %s!' % (q, r), ro=O, ra=O[0], vt=t))
# game 3: Fog Bridge. The tower calls, the child drives: GO, HORN or CRANE
WHY3 = {'one': ('Someone is a person. People hear the horn and step to the side!', '因为 someone 是一个人，人听得见喇叭，所以按 HORN 请他让开。'), 'thing': ('Something is a thing. The crane lifts it!', '因为 something 是一样东西，东西不会自己走开，所以用 CRANE 把它吊走。'),
    'all': ('Everyone means: all people. They hear the horn and step to the side!', '因为 everyone 是所有的人，人听得见喇叭，所以按 HORN 请大家让开。'), 'free': ('No one and nothing mean: zero. The bridge is empty. Go!', '因为 no one 和 nothing 都表示“零”，桥上是空的，所以按 GO 直接开过去。')}
TAP3 = {'HORN': ('Tap the horn!', '请点 HORN！'), 'CRANE': ('Tap the crane!', '请点 CRANE！'), 'GO': ('Tap Go!', '请点 GO！')}
way = ('But a person is in the way!', '可是有人挡在路上！'); crane = ('But the crane is only for things!', '可是吊车只能吊东西！')
for i, w, r, a, E, q, ro in [('one', 'Someone', 'is on the bridge', 'HORN', {'GO': way, 'CRANE': crane}, 'A person is in the fog. We do not know who.', ['Someone', 'Something', 'No one']),
    ('thing', 'Something', 'is on the bridge', 'CRANE', {'GO': ('But a thing is in the way!', '可是有东西挡在路上！'), 'HORN': ('But a thing cannot hear the horn!', '可是东西听不见喇叭！')}, 'A thing is in the fog. We do not know what.', ['Something', 'Someone', 'Nothing']),
    ('all', 'Everyone', 'dances on the bridge', 'HORN', {'GO': ('But all the people are in the way!', '可是大家都挡在路上！'), 'CRANE': crane}, 'All the people dance in the fog.', ['Everyone', 'No one', 'Everything']),
    ('free', 'No one', 'is on the bridge', 'GO', {'HORN': ('But zero people can hear the horn!', '可是没有人能听见喇叭！'), 'CRANE': ('But the crane finds zero things!', '可是吊车什么也吊不到！')}, 'Zero people are on the bridge.', ['No one', 'Someone', 'Everyone'])]:
    t = '%s %s!' % (w, r); m = M[w]
    if i == 'free': t += ' Nothing is on the bridge!'; m = ('No one and nothing mean: zero.', 'no one 和 nothing 都表示“零”。')
    line('q3_' + i, 't', t); y, z = WHY3[i]; line('w3_' + i, 't', y)
    for o, b in E.items(): ex('e3_%s_%s' % (i, o), m, (b[0] + ' ' + TAP3[a][0], b[1] + TAP3[a][1]))
    D['G3'].append(dict(id=i, w=w, r=r, ans=a, why=y, whz=z, opts=['GO', 'HORN', 'CRANE'], tag='c', q='%s ☐ %s!' % (q, r), ro=ro, ra=w, vt=t))
# game 4: Magic Party Hall. The wand does what the word says
P, T = ('But the card shows people!', '可是卡片上是人！'), ('But the card shows things!', '可是卡片上是东西！')
for i, r, O, E, q in [('hat', 'gets a hat', ['Everyone', 'Everything', 'Someone'], {'Everything': P, 'Someone': ('But the card shows all the people!', '可是卡片上是所有的人！')}, 'All the people get a party hat.'),
    ('shine', 'shines', ['Everything', 'Everyone', 'Something'], {'Everyone': T, 'Something': ('But the card shows all the things!', '可是卡片上是所有的东西！')}, 'The lamp, the chair and the teapot shine. All the things shine.'),
    ('rug', 'is under the rug', ['Something', 'Someone', 'Everything'], {'Someone': ('But a person has feet! Here are zero feet!', '可是人有脚！这里一只脚也没有！'), 'Everything': ('But there is only one bump!', '可是只有一个鼓包！')}, 'A round thing rolls under the rug. We do not know what.'),
    ('door', 'is at the door', ['Someone', 'Something', 'Everyone'], {'Something': ('But listen! Two feet walk there!', '可是你听！那里有两只脚在走路！'), 'Everyone': ('But there is only one shadow!', '可是只有一个影子！')}, 'We hear steps and see the shadow of one person. We do not know who.')]:
    G['q4_' + i] = ['', r + '!']; t = '%s %s!' % (O[0], r); line('a4_' + i, 't', t)
    for o, b in E.items(): ex('e4_%s_%s' % (i, key(o)), M[o], b)
    D['G4'].append(dict(id=i, r=r, ans=O[0], opts=O, tag='d', q='%s ☐ %s!' % (q, r), ro=O, ra=O[0], vt=t))
for k, sp, t in [('i1', 't', 'We need an egg, milk, flour, and sugar for a new cake! They are on the train. Listen, and tap the right carriage!'), ('i2', 't', 'Now the robot can bake the cake! Look at the card, and tap the word. The robot does it!'), ('i3', 't', 'The cake truck goes to the party. So much fog! The driver cannot see. The tower can see! People on the bridge? Horn! A thing? Crane! An empty bridge? Go!'), ('i4', 't', 'The party starts soon! Look at the card, and tap the magic word. The wizard does the magic!'),
    ('fin1', 't', 'An egg, milk, flour, sugar! Now we can bake!'), ('fin2', 't', 'The cakes are in the oven! Hooray!'), ('fin3', 't', 'The fog is gone! What a great drive!'), ('fin4', 't', 'Sh! Everyone is quiet!'),
    ('c1', 't', 'What is in the basket? Tap it!'), ('c1b', 't', 'What a big egg! Now to the kitchen!'), ('c2', 't', 'Ding! The oven is ready! Open it!'), ('c2b', 't', 'Our new cake! But where is the cherry?'), ('c3', 't', 'Quick! Hide the cake! Tap the box!'), ('c3b', 't', 'Sh! It is a surprise!'), ('c4', 't', 'Steps! Turn off the light! Tap the switch!'), ('c4b', 't', 'Sh! No one speaks!'),
    ('g0', 't', 'Someone is at the door! Open the door!'), ('g1', 'm', 'Surprise!'), ('g2', 't', 'A new cake for Grandma! Tap the cake!'), ('g3', 't', 'The first slice is for Grandma!'), ('g4', 't', 'Now everyone gets something! You, too!'),
    ('g5', 't', 'Who ate the old cake? Your first guess was right! But not alone!'), ('g6', 't', 'Everyone ate something!'), ('tz1', 't', 'One egg is still in the kitchen. It is much too big!'), ('tz2', 'k', 'Yesterday: an egg! Today: me!')]: line(k, sp, t)
bad = re.compile(r"\b(any\w+|nobody|somebody|everybody|blank)\b", re.I); assert not [t for _, _, t in L if bad.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
