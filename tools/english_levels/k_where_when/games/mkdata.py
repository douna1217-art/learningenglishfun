# Items and voice lines of the four games of "The Party with No Where and No When" (where asks about a place, when asks about a time; Kindergarten, L.K.1.d).
# 6 questions with where, 6 with when; three pictures of three different kinds: a place, a time, a thing that never belongs to the question. Game 3: two windows, two questions.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
PL = dict(park=('at the park', '🛝'), school=('at the school', '🏫'), store=('at the store', '🏪'), home=('at home', '🏠')); TM = dict(morning=('in the morning', '🌅'), noon=('at noon', '☀️'), night=('at night', '🌙'))
TG = dict(umbrella=('This is an umbrella, a thing.', '☂️'), shoe=('This is a shoe, a thing.', '👟'), balloon=('This is a balloon, a thing.', '🎈'), kite=('This is a kite, a thing.', '🪁'), frog=('This is Frog.', '🐸'))
RW = 'The word where, asks about a place.'; RT = 'The word when, asks about a time.'
kind = lambda w: 'where' if w in PL else 'when' if w in TM else 'thing'
EM = lambda w: (PL.get(w) or TM.get(w) or TG[w])[1]
def says(w): return {'park': 'This is the park, a place.', 'school': 'This is the school, a place.', 'store': 'This is the store, a place.', 'home': 'This is home, a place.', 'morning': 'This is the morning, a time.', 'noon': 'This is noon, a time.', 'night': 'This is the night, a time.'}.get(w) or TG[w][0]
def item(g, id, w, q, qs, yes, ys, A, sp='t'):
    k = kind(w); assert sorted(kind(x) for x in A) == ['thing', 'when', 'where'] and w in A, A
    line('q%d_%s' % (g, id), sp, qs); line('a%d_%s' % (g, id), 't', ys); X = {}
    for x in A:
        if x != w: X[x] = 'x_%s_%s' % (k, x); line(X[x], 't', says(x) + ' ' + (RW if k == 'where' else RT))
    D['G%d' % g].append(dict(id=id, k=k, vt=EM(w) + ' ' + yes, tag='abcd'[g - 1], q=q, ro=[EM(x) for x in A], ra=EM(w), A=A, w=w, s='q%d_%s' % (g, id), X=X))
def it1(g, id, w, q, yes, A): item(g, id, w, q, q, yes, yes, A)
it1(1, 'cake', 'store', 'Where is the cake?', 'The cake is at the store!', ['night', 'store', 'umbrella']); it1(1, 'picnic', 'noon', 'When is the picnic?', 'The picnic is at noon!', ['school', 'shoe', 'noon']); it1(1, 'drum', 'school', 'Where is the drum?', 'The drum is at the school!', ['school', 'balloon', 'morning'])
it1(2, 'breakfast', 'morning', 'When is breakfast?', 'Breakfast is in the morning!', ['frog', 'morning', 'store']); it1(2, 'band', 'park', 'Where is the band?', 'The band is at the park!', ['park', 'night', 'frog']); it1(2, 'bed', 'night', 'When is bedtime?', 'Bedtime is at night!', ['school', 'frog', 'night'])
# game 3: the card is the answer, the child finds the one who asks: [Monkey's question, Duck's question]
Q3 = [('park', 'Where is the party?', 'When is the party?', 'The party is at the park! Monkey packs a bag!'), ('night', 'Where is the drum?', 'When is the party?', 'The party is at night! Duck packs a bag!'), ('morning', 'When is breakfast?', 'Where is the cake?', 'Breakfast is in the morning!')]
for i, (w, a, b, y) in enumerate(Q3):
    k = kind(w); Q = [a, b]; KS = [x.split()[0].lower() for x in Q]; assert sorted(KS) == ['when', 'where']; A = ['monkey', 'duck']; ans = A[KS.index(k)]; oth = A[1 - KS.index(k)]
    say3 = (PL.get(w) or TM[w])[0]; say3 = say3[0].upper() + say3[1:] + '!'
    for n, x in zip(A, Q): line('b%d_%s' % (i, n), 't', '%s asks: %s' % (n.capitalize(), x))
    line('c_' + w, 't', 'The card says: ' + say3); line('a3_' + w, 't', y); ok = 'where' if k == 'when' else 'when'; xk = 'x_%s_%s' % (ok, w); line(xk, 't', says(w) + ' ' + (RW if ok == 'where' else RT))
    D['G3'].append(dict(id=w, k=k, vt=EM(w) + ' ' + say3, tag='c', q='The card says: %s Who asks this?' % say3, ro=Q, ra=Q[A.index(ans)], A=A, w=ans, K=KS, s='c_' + w, X={oth: xk}))
item(4, 'bed', 'park', 'Little Owl: Where is my bed?', 'Guess! Where is my bed?', 'At the park, up in the tree!', 'At the park, up in the tree!', ['noon', 'park', 'kite'], 'o'); item(4, 'breakfast', 'night', 'Little Owl: When is my breakfast?', 'Guess! When is my breakfast?', 'At night!', 'Its breakfast is at night!', ['night', 'shoe', 'store'], 'o'); item(4, 'home', 'home', 'Where is your bed?', 'And where is your bed?', 'At home!', 'Your bed is at home!', ['umbrella', 'morning', 'home'], 'o')
al4 = [x for g in range(1, 5) for x in D['G%d' % g]]; assert len(al4) == 12 and [x['k'] for x in al4] == 'where when where when where when where when when where when where'.split(), [x['k'] for x in al4]; print('places', [x['A'].index(x['w']) for x in al4])
for k, sp, t in [
    ('i1', 't', 'Good morning! Rabbit has a big pop-up book. Help Rabbit get ready for the party! Listen, and tap!'),
    ('i2', 't', "Welcome to the puppet theatre! The play is Bear's Long Day. You make the play! Listen, and tap!"),
    ('i3', 't', 'Monkey and Duck have no card! They ask, and the dog brings the answer. Who asks for it? Tap the window!'),
    ('i4', 't', 'It is dark in the park. Somebody talks in the tree! Listen, and tap a lantern!'),
    ('t3', 't', 'Tap the right window!'),
    ('fin1', 't', 'Rabbit has the cake and the drum! The cart is full!'), ('fin2', 't', 'The play is over! Clap your hands!'), ('fin3', 't', 'Now everybody has a card! Off to the park!'),
    ('fin4', 't', 'All the lanterns shine! Look at the tree! Two big eyes!'), ('o_hi', 'o', 'Good morning!'), ('fin5', 't', 'It is Little Owl! Little Owl gives the party, at night! An owl sleeps in the daytime.'),
    ('f1', 't', 'The sun is high now. It is noon! The puppet theatre opens!'), ('f2', 't', 'The sun goes down. Here comes the dog with the mail!'), ('f3', 't', 'Now it is night. Everybody goes to the park!'),
    ('p_where', 't', 'Now make your own party card! Where is your party?'), ('p_when', 't', 'When is your party?'), ('p_again', 't', 'Tap the card to make a new party! Tap the big yellow sign to sing!'),
    ] + [('p_' + w, 't', 'Your party is %s!' % PL[w][0]) for w in PL] + [('p_' + w, 't', {'morning': 'In the morning!', 'noon': 'At noon!', 'night': 'At night!'}[w]) for w in TM] + [
    ('g1', 't', 'Sing and dance with Little Owl!'), ('n_owl', 'o', 'Good night! It is morning. Now I go to bed!'), ('tz1', 't', 'Great job! You can ask with where and when!')]: line(k, sp, t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|why|how|whose|which)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
