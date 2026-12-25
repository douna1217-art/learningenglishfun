# Items and voice lines of the four games of "Nobody Said the Name!" (personal pronouns as subjects, Grade 1, L.1.1.d).
# The games only practise: one short task, one sentence after a mistake. Example sentences have no Chinese. A wrong sentence is never written or spoken.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def ex(k, en, zh): D['X'][k] = [line(k, 't', en), en.replace("'", '’'), zh]
M = {'He': ('He means one man or one boy.', 'he 指一个男人或男孩。'), 'She': ('She means one woman or one girl.', 'she 指一个女人或女孩。'), 'It': ('It means one thing.', 'it 指一样东西。'), 'They': ('They means more than one.', 'they 指一个以上。')}
# game 1: Party Lift. P: who stands on the floor, the first one fits; E: why the others do not fit
for p, v, P, E in [
    ('She', 'waves', ['queen', 'king', 'girls'], {'king': ('But the king is one man!', '可是国王是一个男人！'), 'girls': ('But here are three girls!', '可是这里有三个女孩！')}),
    ('It', 'jumps', ['ball', 'captain', 'boy'], {'captain': ('But the captain is one woman!', '可是船长是一个女人！'), 'boy': ('But this is one boy!', '可是这是一个男孩！')}),
    ('He', 'dances', ['wizard', 'girl', 'clock'], {'girl': ('But this is one girl!', '可是这是一个女孩！'), 'clock': ('But the clock is one thing!', '可是闹钟是一样东西！')}),
    ('They', 'sing', ['boys', 'Mom', 'king'], {'Mom': ('But Mom is only one!', '可是妈妈只有一个人！'), 'king': ('But the king is only one!', '可是国王只有一个人！')})]:
    i = p.lower(); line('q1_' + i, 't', '%s %s!' % (p, v))
    for w, (en, zh) in E.items(): ex('e1_%s_%s' % (i, w), M[p][0] + ' ' + en, M[p][1] + zh)
    nm = {'girls': 'the three girls', 'boys': 'the three boys', 'Mom': 'Mom'}; N = lambda w: nm.get(w, 'the ' + w)
    D['G1'].append(dict(id=i, p=p, v=v, P=P, tag='a', q='%s %s! Who is it?' % (p, v), ans=N(P[0]), opts=[N(w) for w in P], vt='%s %s!' % (p, v)))
# game 2: Secret Radio. The pronoun that is sent calls its owner: king He, queen She, clock It, ducks They. A wrong pronoun is sent, too, always with the right form of the verb
C = {'He': ('He means one man.', 'he 指一个男人。'), 'She': ('She means one woman.', 'she 指一个女人。'), 'It': M['It'], 'They': M['They']}
for i, n, v, O, but in [
    ('king', 'The king', 'sings', ['He', 'She', 'They'], ('But the king is one man!', '可是国王是一个男人！')), ('ducks', 'The ducks', 'dance', ['They', 'He', 'It'], ('But here are three ducks!', '可是这里有三只鸭子！')),
    ('clock', 'The clock', 'rings', ['It', 'She', 'They'], ('But the clock is one thing!', '可是闹钟是一样东西！')), ('queen', 'The queen', 'jumps', ['She', 'He', 'It'], ('But the queen is one woman!', '可是女王是一个女人！'))]:
    b = v[:-1] if v.endswith('s') else v; line('q2_' + i, 't', '%s %s.' % (n, v))
    for w in O: line('s2_%s_%s' % (i, w), 't', '%s %s!' % (w, b if w == 'They' else b + 's'))
    for w in O[1:]: ex('e2_%s_%s' % (i, w), C[w][0] + ' ' + but[0], C[w][1] + but[1])
    D['G2'].append(dict(id=i, n=n, v=v, tag='b', q='%s %s. Which pronoun takes the place of the noun?' % (n, v), ans=O[0], opts=O, vt='%s %s!' % (O[0], v)))
# game 3: Zip Line. s: the speaker (with the microphone), f: who flies
S3 = {'I': ('I means the speaker.', 'I 指说话的人。'), 'You': ('You means the listener.', 'you 指听话的人。'), 'We': ('We means the speaker and others.', 'we 指说话的人和别的人。')}
for i, s, f, a, E in [
    ('kim', 'Kim', ['Kim'], 'I', {'You': ('But here the speaker flies!', '可是这里要飞的是说话的人！'), 'We': ('But only Kim flies!', '可是只有 Kim 飞！')}),
    ('you', 'Kim', ['Ben'], 'You', {'I': ('But here the listener flies!', '可是这里要飞的是听话的人！'), 'We': ('But only Ben flies!', '可是只有 Ben 飞！')}),
    ('ben', 'Ben', ['Ben'], 'I', {'You': ('But here the speaker flies!', '可是这里要飞的是说话的人！'), 'We': ('But only Ben flies!', '可是只有 Ben 飞！')}),
    ('we', 'Kim', ['Kim', 'Ben'], 'We', {'I': ('But the listener flies, too!', '可是听话的人也一起飞！'), 'You': ('But the speaker flies, too!', '可是说话的人也一起飞！')})]:
    G['q3_' + i] = ['', 'fly!']; line('a3_' + a, 't', a + ' fly!')
    for w, (en, zh) in E.items(): ex('e3_%s_%s' % (i, w), S3[w][0] + ' ' + en, S3[w][1] + zh)
    q = {'kim': 'Kim speaks. Kim flies.', 'you': 'Kim speaks to Ben. Ben flies.', 'ben': 'Ben speaks. Ben flies.', 'we': 'Kim speaks. Kim and Ben fly.'}[i]
    D['G3'].append(dict(id=i, s=s, f=f, tag='c', q=q + ' ☐ fly!', ans=a, opts=['I', 'You', 'We'], vt=a + ' fly!'))
# game 4: Cake Rescue. Kim always has the microphone; the cards all fit the verb, so only the picture decides
for i, v, O, E in [
    ('king', 'pulls', ['He', 'She', 'It'], {'She': (M['She'], ('But the king is one man!', '可是国王是一个男人！')), 'It': (M['It'], ('But the king is one man!', '可是国王是一个男人！'))}),
    ('ducks', 'pull', ['They', 'We'], {'We': (S3['We'], ('But Kim, the speaker, only talks!', '可是说话的 Kim 没有拉，只是在说话！'))}),
    ('tractor', 'pulls', ['It', 'He', 'She'], {'He': (M['He'], ('But the tractor is one thing!', '可是拖拉机是一样东西！')), 'She': (M['She'], ('But the tractor is one thing!', '可是拖拉机是一样东西！'))}),
    ('we', 'pull', ['We', 'They'], {'They': (('They means others, not the speaker.', 'they 指别人，不包括说话的人。'), ('But Kim, the speaker, pulls, too!', '可是说话的 Kim 也在拉！'))})]:
    G['q4_' + i] = ['', v + '!']; line('a4_' + i, 't', '%s %s!' % (O[0], v))
    for w, (a, b) in E.items(): ex('e4_%s_%s' % (i, w), a[0] + ' ' + b[0], a[1] + b[1])
    q = {'king': 'The king is at the rope.', 'ducks': 'Three ducks are at the rope. Kim only talks.', 'tractor': 'The toy tractor is at the rope.', 'we': 'Kim talks and pulls with Mia and Ben.'}[i]
    D['G4'].append(dict(id=i, v=v, tag='d', q=q + ' ☐ %s!' % v, ans=O[0], opts=O, vt='%s %s!' % (O[0], v)))
for k, sp, t in [('i1', 't', 'Listen! Who gets in?'), ('i2', 't', 'Shh! No names! Which pronoun fits?'), ('i3', 't', 'Look at the microphone! Who flies?'), ('i4', 't', 'Save the cake! Who pulls?'),
    ('fin1', 't', 'Top floor! Hello, sunshine!'), ('fin2', 't', 'The show is ready! Shh!'), ('fin3', 't', 'What a ride! Helmets off!'), ('fin4', 't', 'Here is the secret door! The cake is safe!'),
    ('c1', 't', 'Look! Somebody lost a balloon! Tap it!'), ('c1b', 't', 'A red balloon! Strange!'), ('c2', 't', 'A bag of flour! Tap it!'), ('c2b', 't', 'Atchoo! Who needs so much flour?'), ('c3', 't', 'A box of little lamps! Tap it!'), ('c3b', 't', 'So many lamps! What for?'), ('c4', 't', 'A card! Open it!'), ('c4b', 't', 'For you! Hurry, to the secret door!'),
    ('g0', 't', 'Five minutes to five! Knock on the secret door!'), ('g1', 't', 'It is so dark! They hide!'), ('g2', 'm', 'Surprise!'), ('g3', 't', 'She comes at five! It was Grandma!'), ('g4', 't', 'He cooks! It was Grandpa!'), ('g5', 't', 'It beeps! It was the red motorbike!'), ('g6', 'p', 'I talk! Over!'), ('g7', 't', 'And this party is for you! Cut the cake!'), ('g8', 't', 'You cut the cake!'), ('g9', 't', 'Now we dance!'),
    ('tz1', 'p', 'Follow him!'), ('tz2', 't', 'Him? Who is that?')]: line(k, sp, t)
assert not any('blank' in t.lower() or "it's" in t.lower() for _, _, t in L)
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n')
json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
