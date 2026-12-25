# Items and voice lines of the four games of "The Town with No Signs" (common nouns; Grade 1, L.1.1.b).
# The games only practise: one short task, one sentence after a mistake. Example words and sentences have no Chinese.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def word(w): line('w_' + w, 't', w.capitalize() + '.'); line('y_' + w, 't', w.capitalize() + '!')
def ex(k, en, zh): D['X'][k] = [line(k, 't', en), en, zh]
Z = dict(school='学校', farm='农场', shop='商店', zoo='动物园', park='公园')
# game 1: Ladder Truck
WHO = dict(farm=('cow', '奶牛'), school=('teacher', '老师'), shop=('baker', '面包师'), zoo=('monkey', '猴子'))
HINT = dict(farm=('The farm has a big red barn!', '农场（farm）有红色的大谷仓！'), school=('The school has a flag and a clock!', '学校（school）有小旗和大钟！'), shop=('The shop has bread in the window!', '商店（shop）的橱窗里有面包！'), zoo=('The zoo has a tall giraffe!', '动物园（zoo）里有高高的长颈鹿！'))
for w, O in [('farm', ['school', 'farm', 'shop']), ('shop', ['zoo', 'shop', 'school']), ('school', ['park', 'zoo', 'school']), ('zoo', ['zoo', 'park', 'farm'])]:
    word(w); a, z = WHO[w]
    for o in O:
        if o != w: ex('e1_%s_%s' % (w, o), 'Oh no! There is a %s %s the %s! %s' % (a, 'on' if o == 'farm' else 'in', o, HINT[w][0]), '糟糕！%s里来了%s！%s' % (Z[o], z, HINT[w][1]))
    D['G1'].append(dict(id=w, w=w, tag='a', q='Which word names this place? %s' % HINT[w][0], ans=w, opts=O, vt=w, who=a))
# game 2: Bubble Pop. One noun, two actions
VZ = dict(jump='跳', run='跑', sing='唱歌', eat='吃', dance='跳舞', sleep='睡觉')
for n, V, p in [('duck', ['jump', 'duck', 'run'], 'an animal'), ('cup', ['cup', 'sing', 'eat'], 'a thing'), ('farmer', ['dance', 'sleep', 'farmer'], 'a person'), ('zoo', ['run', 'zoo', 'jump'], 'a place')]:
    for x in V: word(x)
    for v in V:
        if v != n: ex('e2_' + v, '%s is an action. A noun is a name!' % v.capitalize(), '%s（%s）是动作。名词（noun）是名称！' % (v, VZ[v]))
    D['G2'].append(dict(id=n, w=n, tag='b', q='Which word is a noun?', ans=n, opts=V, vt='%s names %s.' % (n.capitalize(), p)))
# game 3: Photo Train
GR = ['person', 'place', 'animal', 'thing']; GZ = dict(person='人', place='地方', animal='动物', thing='东西')
for w, g, z, s, sz in [('cow', 'animal', '奶牛', 'A cow says moo!', '奶牛会“哞哞”叫！'), ('teacher', 'person', '老师', 'A teacher helps us learn!', '老师教我们学习！'), ('cup', 'thing', '杯子', 'We drink from a cup!', '我们用杯子喝水！'), ('park', 'place', '公园', 'We go to the park to play!', '我们去公园玩！')]:
    word(w); line('g3_' + w, 't', '%s! %s!' % (w.capitalize(), ('An ' if g == 'animal' else 'A ') + g))
    for o in GR:
        if o != g: ex('e3_%s_%s' % (w, o), 'A %s is not %s %s. %s' % (w, 'an' if o == 'animal' else 'a', o, s), '%s不是%s。%s' % (z, GZ[o], sz))
    D['G3'].append(dict(id=w, w=w, tag='c', q='The word is %s. What does it name?' % w, ans=g, opts=GR, vt='%s names %s %s.' % (w.capitalize(), 'an' if g == 'animal' else 'a', g)))
# game 4: My Funny Town
for i, (A, s, n, O) in enumerate([(['cow', 'doctor'], 'rides a', 'bike', ['jump', 'bike', 'eat']), (['duck', 'farmer'], 'goes to the', 'school', ['school', 'eat', 'sing']), (['frog', 'teacher'], 'dances with a', 'cat', ['run', 'jump', 'cat']), (['dog', 'baker'], 'sings to the', 'teacher', ['sleep', 'teacher', 'run'])]):
    for v in O:
        word(v)
        if v != n: ex('e4_' + v, '%s is an action. We need a name here!' % v.capitalize(), '%s（%s）是动作。这里要放一个名称！' % (v, VZ[v]))
    for a in A: word(a); line('q_' + a, 't', 'The %s %s...' % (a, s)); line('s_' + a, 't', 'The %s %s %s!' % (a, s, n))
    D['G4'].append(dict(id=n, A=A, s=s, w=n, O=O, tag='b'))
for k, sp, t in [('guess', 't', 'Who took all the signs? Guess!'), ('g_wind', 't', 'The wind? We will see!'), ('g_cat', 't', 'The cat? We will see!'), ('g_else', 't', 'Somebody else? We will see!'),
    ('i1', 't', 'Hang the new signs! Tap the right place!'), ('i2', 't', 'Pop the noun!'), ('i3', 't', 'Person, place, animal, or thing? Tap the right station!'), ('i4', 't', 'Make your own funny town!'), ('pwho', 't', 'Pick one!'), ('film', 't', 'And now, your funny town! Enjoy the show!'),
    ('c1', 't', 'Look! Who walked here? Tap the footprints!'), ('c1b', 't', 'Three toes! A cat has round feet. So it is not the cat!'),
    ('c2', 't', 'Something is in the cart! Tap it!'), ('c2b', 't', 'A feather! The wind has no feathers. So it is not the wind!'),
    ('c3', 't', 'Where are the old signs? Tap the tree!'), ('c3b', 't', 'All the signs are high up in the tree! Somebody can fly!'),
    ('c4', 'p', 'What am I? What am I?'), ('end', 't', 'Who is up there? Climb the tree! Tap, tap, tap!'), ('l1', 't', 'Up!'), ('l2', 't', 'Up, up!'), ('l3', 'p', 'Hello! I took the signs. I am sorry!'),
    ('l4', 'p', 'I love names! The cow has a name. The duck has a name. But what am I?'), ('d1', 't', 'Give the right sign!'), ('ebird', 't', 'Jump is an action. Which word names an animal?'), ('d2', 'p', 'Bird! I am a bird! Thank you! Here are all your signs!'), ('d3', 't', 'The signs are back! Good work, detective!'), ('b4', 't', 'Now let us sing and dance!')]: line(k, sp, t)
assert not any('blank' in t.lower() for _, _, t in L)
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines')
