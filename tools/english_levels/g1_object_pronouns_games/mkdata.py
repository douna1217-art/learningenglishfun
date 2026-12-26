# Items and voice lines of the four games of "Help Me!" (object pronouns after the verb, Grade 1, L.1.1.d).
# The games only practise: one short task, one sentence after a mistake. Example sentences have no Chinese. A wrong sentence is never written or spoken.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def ex(k, en, zh): D['X'][k] = [line(k, 't', en), en.replace("'", '’'), zh]
M = {'him': ('Him means one man or one boy.', 'him 指一个男人或男孩。'), 'her': ('Her means one woman or one girl.', 'her 指一个女人或女孩。'), 'it': ('It means one thing.', 'it 指一样东西。'), 'them': ('Them means more than one.', 'them 指一个以上。')}
ZH = dict(king='国王', queen='女王', farmer='农夫', wizard='巫师', captain='船长', Mom='妈妈', Dad='爸爸', Grandma='奶奶', clock='闹钟', umbrella='雨伞', ball='球')
WHO = lambda w: w if w[0].isupper() else 'the ' + w
def but(w):
    if w in ('ducks', 'pigs', 'frogs'): z = dict(ducks='鸭子', pigs='小猪', frogs='青蛙')[w]; return 'But here are three %s!' % w, '可是这里有三只%s！' % z
    k, z = ('thing', '样东西') if w in ('clock', 'umbrella', 'ball') else ('man', '个男人') if w in ('king', 'farmer', 'wizard', 'Dad') else ('woman', '个女人')
    return 'But %s is one %s!' % (WHO(w), k), '可是%s是一%s！' % (ZH[w], z)
# game 1: Bubble Pop. P: who floats in the four bubbles, the first one fits
for p, v, P in [('her', 'Help', ['queen', 'farmer', 'clock', 'pigs']), ('it', 'Catch', ['ball', 'king', 'Mom', 'frogs']), ('them', 'Help', ['ducks', 'captain', 'Dad', 'umbrella']), ('him', 'Help', ['wizard', 'Grandma', 'pigs', 'clock'])]:
    s = '%s %s!' % (v, p); line('q1_' + p, 't', s); N = lambda w: 'the three ' + w if w[-1] == 's' else WHO(w)
    for w in P[1:]: a, b = but(w); ex('e1_%s_%s' % (p, w), M[p][0] + ' ' + a, M[p][1] + b)
    D['G1'].append(dict(id=p, p=p, v=v, P=P, tag='a', q=s + ' Who or what is it?', ans=N(P[0]), opts=[N(w) for w in P], vt=s))
# game 2: Foam Cannon. a helps b, everybody who is pulled out helps the next one. The first word fits; POP: who jumps out of the foam when the pronoun means somebody else
C = {'him': ('Him means one man.', 'him 指一个男人。'), 'her': ('Her means one woman.', 'her 指一个女人。'), 'them': M['them']}
for i, a, b, O, pop in [('king', 'Grandma', 'king', ['him', 'he', 'her'], 'captain'), ('queen', 'king', 'queen', ['her', 'she', 'them'], 'ducks'), ('farmer', 'queen', 'farmer', ['him', 'he', 'her'], 'Mom'), ('boys', 'farmer', 'boys', ['them', 'they', 'him'], 'wizard')]:
    A = a if a[0].isupper() else 'The ' + a; G['q2_' + i] = [A + ' helps', '']; s = '%s helps %s.' % (A, O[0]); line('a2_' + i, 't', s); x = O[1].capitalize()
    ex('e2_%s_%s' % (i, O[1]), x + ' comes before the verb. But this place is after the verb!', O[1] + ' 放在动词前面。可是这里是动词的后面！')
    en, zh = ('But here are three boys!', '可是这里有三个男孩！') if b == 'boys' else but(b); ex('e2_%s_%s' % (i, O[2]), C[O[2]][0] + ' ' + en, C[O[2]][1] + zh)
    D['G2'].append(dict(id=i, a=a, A=A, b=b, pop=pop, tag='b', q='%s helps %s. %s helps ☐.' % (A, 'the three boys' if b == 'boys' else WHO(b), A), ans=O[0], opts=O, vt=s))
# game 3: Runaway Bathtub. s: who shouts, R: who sits in the tub; the first word fits
BEF = lambda w: (w + ' comes before the verb. But this place is after the verb!', w.replace('We', 'we') + ' 放在动词前面。可是这里是动词的后面！')
for i, v, s, R, O, E, q in [
    ('kim', 'Stop', ['Kim'], ['Kim'], ['me', 'I', 'us'], {'I': BEF('I'), 'us': ('Us means the speaker and others. But Kim is alone!', 'us 指说话的人和别的人。可是浴缸里只有 Kim 一个人！')}, 'Kim is in the tub. She shouts:'),
    ('us', 'Stop', ['Mia', 'Kim', 'Ben'], ['Mia', 'Kim', 'Ben'], ['us', 'we', 'them'], {'we': BEF('We'), 'them': ('Them means others, not the speaker. But the speakers are in the tub!', 'them 指别人，不包括说话的人。可是说话的人就在浴缸里！')}, 'Three children are in the tub. They all shout:'),
    ('you', 'I see', ['Kim'], ['Ben'], ['you', 'me', 'them'], {'me': ('Me means the speaker. But Kim points at Ben, the listener!', 'me 指说话的人。可是 Kim 指着听话的人 Ben！'), 'them': ('Them means more than one. But Kim points at Ben. He is only one!', 'them 指一个以上。可是 Kim 只指着 Ben 一个人！')}, 'Kim points at Ben. She shouts:'),
    ('ben', 'Stop', ['Ben'], ['Ben'], ['me', 'I', 'you'], {'I': BEF('I'), 'you': ('You means the listener. But the speaker is in the tub!', 'you 指听话的人。可是坐在浴缸里的是说话的人！')}, 'Ben is in the tub. He shouts:')]:
    for a, b in ((' She shouts:', ' Kim shouts:'), (' He shouts:', ' Ben shouts:'), ('They all shout:', 'All three shout:')): q = q.replace(a, b)
    G['q3_' + i] = [v, '']; t = '%s %s!' % (v, O[0]); line('a3_' + i, 't', t)
    for w, (en, zh) in E.items(): ex('e3_%s_%s' % (i, w), en.replace(' He is only one!', ' Ben is only one!'), zh)
    D['G3'].append(dict(id=i, v=v, s=s, R=R, tag='c', q='%s %s ☐!' % (q, v), ans=O[0], opts=O, vt=t))
# game 4: Rescue Film. a does it, b gets it, S: who stands on the left and on the right. The other way round is the blooper
for i, a, v, b, S in [('pulls', 'captain', 'pulls', 'farmer', ['captain', 'farmer']), ('pushes', 'wizard', 'pushes', 'queen', ['queen', 'wizard']), ('splashes', 'Mom', 'splashes', 'Dad', ['Dad', 'Mom']), ('hugs', 'king', 'hugs', 'Grandma', ['king', 'Grandma'])]:
    m = a in ('wizard', 'king'); s, o, t = ('He', 'her', 'she') if m else ('She', 'him', 'he'); T = '%s %s %s.' % (s, v, o); line('q4_' + i, 't', T); line('b4_' + i, 't', '%s %s %s!' % (t.capitalize(), v, 'him' if m else 'her'))
    ex('e4_%s_%s' % (i, a), '%s %s comes after the verb: %s gets the action.' % (T, o.capitalize(), t), '%s 在动词后面：接受动作的是%s。' % (o, '她' if m else '他'))
    D['G4'].append(dict(id=i, a=a, v=v, b=b, S=S, s=s, o=o, bs=t.capitalize(), bo='him' if m else 'her', tag='d', q=T + ' Who gets the action?', ans=WHO(b), opts=[WHO(b), WHO(a)], vt=T))
for k, sp, t in [('i1', 't', 'Pop the right bubble!'), ('i2', 't', 'Fire the right pronoun!'), ('i3', 't', 'Stop the tub! Which pronoun fits?'), ('i4', 't', 'We make a film! Tap the right person!'), ('w4', 't', 'Who gets the action?'),
    ('fin1', 't', 'Everybody is safe! Look at them jump!'), ('fin2', 't', 'Nobody is in the foam now! Hooray!'), ('fin3', 't', 'The tub stops! What a ride!'), ('fin4', 't', 'Cut! The film is ready!'),
    ('c1', 't', 'Look! A dirty plate! Tap it!'), ('c1b', 't', 'Old party cake! Who washes the dishes?'), ('c2', 't', 'A brush! Tap it!'), ('c2b', 't', 'It makes bubbles! Strange!'), ('c3', 't', 'A soap bottle! Tap it!'), ('c3b', 't', 'Empty! Who used all the soap?'), ('c4', 't', 'A dishwasher! Open it!'), ('c4b', 't', 'So much foam! The bubbles come from here!'),
    ('g0', 't', 'First, the cinema! Tap the screen!'), ('g1', 't', 'And now, the funny mistakes!'), ('g2', 't', 'Who made all the bubbles? Look!'), ('g3', 's', 'Oops! One whole bottle of soap!'), ('g4', 't', 'It was Grandpa! He washed the party dishes with one whole bottle of soap!'), ('g5', 't', 'Help him! Press the red switch!'), ('g6', 't', 'Up, up, up! One last big burst of bubbles!'), ('g7', 't', 'The dishwasher is off! Everybody lands in the foam. And one plate is clean!'),
    ('tz1', 's', 'My plate!'), ('tz2', 'm', 'Your plate?')]: line(k, sp, t)
assert not any('blank' in t.lower() or "it's" in t.lower() for _, _, t in L)
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n')
json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
