# Items and voice lines of the four games of "The Boat with One Sock" (from = the start of a trip, to = the end of a trip; Kindergarten, L.K.1.e).
# Both places of every trip can be seen; only from and to decide.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
RU = {'to': 'The word to, tells where the trip ends.', 'from': 'The word from, tells where the trip starts.'}
def item(g, id, k, w, q, yes, em, A, X, R, sq=None, **o):
    assert set(A) == set(R) and w in A; line('q%d_%s' % (g, id), 't', sq or q); line('a%d_%s' % (g, id), 't', yes)
    for x, t in X.items(): line('x%d_%s_%s' % (g, id, x), 't', t)
    D['G%d' % g].append(dict(id=id, k=k, vt=em + ' ' + yes, tag='abcd'[g - 1], q=q, ro=[R[x] for x in A], ra=R[w], A=A, w=w, s='q%d_%s' % (g, id), X={x: 'x%d_%s_%s' % (g, id, x) for x in X}, **o))
# game 1: a way is two letters: t tree, b barn, p pond
N1 = dict(t='the tree', b='the barn', p='the pond')
def sheep(id, k, pl, A):
    w = [a for a in A if a[0 if k == 'from' else 1] == pl]; assert len(w) == 1; z = lambda a: N1[a[0 if k == 'from' else 1]]
    item(1, id, k, w[0], 'Get the sheep! It walks %s %s!' % (k, N1[pl]), 'The sheep walks %s %s!' % (k, N1[pl]), '🐑', A, {a: 'This sheep walks %s %s. %s' % (k, z(a), RU[k]) for a in A if a != w[0]}, {a: 'from %s to %s' % (N1[a[0]], N1[a[1]]) for a in A})
sheep('barn', 'to', 'b', ['tb', 'bt', 'tp']); sheep('barn2', 'from', 'b', ['tp', 'tb', 'bt']); sheep('pond', 'to', 'p', ['pb', 'bp', 'tb'])
# game 2: draw the way; 12 ways can be drawn
N2 = dict(farm='the farm', house='the house', store='the store', sea='the sea')
def way(id, a, b, x, em):
    item(2, id, 'both', a + '_' + b, 'Go from %s to %s!' % (N2[a], N2[b]), 'Grandma goes from %s to %s!' % (N2[a], N2[b]), em, [a + '_' + b, b + '_' + a, x], {}, {z: 'from %s to %s' % tuple(N2[y] for y in z.split('_')) for z in (a + '_' + b, b + '_' + a, x)}, a=a, b=b)
way('wool', 'farm', 'house', 'farm_store', '🧶'); way('bask', 'store', 'house', 'store_farm', '🧺'); way('sock', 'house', 'sea', 'store_sea', '🧦')
for a in N2:
    for b in N2:
        if a != b: line('w_%s_%s' % (a, b), 't', ('Now the yarn goes from %s, to %s.' if a == 'sea' else 'Now the yarn goes from %s to %s.') % (N2[a], N2[b]))
line('ru_from', 't', RU['from']); line('ru_to', 't', RU['to'])
# game 3
N3 = dict(isl='the island', lig='the lighthouse', hut='the red hut'); C3 = lambda t: t[0].upper() + t[1:]
def boat(id, k, a, b, task):
    w = a if k == 'from' else b; X = {}
    for p in N3:
        if p == w: continue
        X[p] = ('%s is the end of the trip. ' % C3(N3[p]) if p == b else '%s is the start of the trip. ' % C3(N3[p]) if p == a else '%s is not in this trip. ' % C3(N3[p])) + RU[k]
    item(3, id, k, w, 'The boat sails from %s to %s. %s' % (N3[a], N3[b], task), 'The boat sails from %s to %s!' % (N3[a], N3[b]), '⛵', ['isl', 'lig', 'hut'], X, dict(isl='🏝️ the island', lig='🗼 the lighthouse', hut='🛖 the red hut'), a=a, b=b)
boat('one', 'from', 'isl', 'hut', 'Put it in the water!'); boat('two', 'to', 'lig', 'isl', 'Wake up the flamingo there!'); boat('three', 'from', 'hut', 'lig', 'Put it in the water!')
# game 4: every parrot says a trip
N4 = dict(store='the store', table='the table', farm='the farm', house='the house')
def par(id, th, at, q, P, em):
    w = at + '_table'; X = {}
    for i, z in enumerate(P):
        a, b = z.split('_'); line('v%d_%s' % (i, z), 'r%d' % i, 'From %s to %s!' % (N4[a], N4[b]))
        if z != w: X[z] = ('Monkey runs from %s to %s. ' % (N4[a], N4[b]) + RU['from']) if a == 'table' else 'The %s %s from %s to %s. ' % (th, 'go' if th == 'lamps' else 'goes', N4[a], N4[b]) + RU['to']
    item(4, id, 'both', w, q, 'The %s %s from %s to the table!' % (th, 'go' if th == 'lamps' else 'goes', N4[at]), em, P, X, {z: 'From %s to %s!' % tuple(N4[y] for y in z.split('_')) for z in P}, at=at)
par('cake', 'cake', 'store', 'The cake is still at the store. We want it on the table!', ['table_store', 'store_table'], '🎂')
par('drum', 'drum', 'farm', 'The drum is at the farm. We want it on the table!', ['farm_table', 'table_farm', 'farm_store'], '🥁')
par('lamps', 'lamps', 'house', 'The lamps are at the house. We want them on the table!', ['house_store', 'house_table', 'table_house'], '🏮')
# the free part: a trip is made of two recorded pieces, 12 + 4 = 36 trips
FR = dict(bear='bear', rabbit='rabbit', duck='duck'); PL = dict(farm='the farm', house='the house', store='the store', tree='the tree')
for w in FR:
    line('m_' + w, 't', 'The %s!' % FR[w])
    for p in PL: line('m_%s_%s' % (w, p), 't', 'The %s goes from %s ...' % (FR[w], PL[p]))
for p in PL: line('m_to_' + p, 't', 'to %s!' % PL[p])
for k, sp, t in [
    ('i1', 't', 'We need wool for three socks! Grandma has a dog. Listen, and tap the sheep!'),
    ('i2', 't', 'Look, a map! The yarn follows your finger. Listen, and draw the way!'),
    ('i3', 't', 'Early in the morning! Three flamingos wait, and there is fog on the water. Listen, and tap the place!'),
    ('i4', 't', 'The table on the beach is empty! Monkey does what a parrot says. Tap the right parrot!'),
    ('fin1', 't', 'Three baskets of wool! And look at the funny haircuts!'), ('fin2', 't', 'Three new socks! Now they need three boats!'), ('fin3', 't', 'Now every flamingo has a sock! One sock is just right!'), ('fin4', 't', 'The table is ready! Thank you, Monkey!'),
    ('f1', 't', 'Oh no! The ball of yarn rolls away!'), ('f2', 't', 'Grandma puts the socks in the boats. Good night! The boats sail in the morning!'), ('f3', 't', 'The flamingos want a party! But where is the cake?'),
    ('free', 't', 'This is your trip! Tap a friend! Then tap two places!'), ('m_st', 't', 'Where does the trip start?'), ('m_en', 't', 'Where does the trip end?'), ('m_fr', 't', 'First, tap a friend!'),
    ('all', 't', 'Look at the red yarn! Say it with me: From the farm to the sea!'), ('g1', 't', 'The party starts! Dance with the flamingos!'),
    ('tz1', 't', 'Great job! It is night, and all four flamingos rest. Tap the flamingos!'), ('z_cold', 'c', 'Oh! Cold!'), ('z_four', 't', 'Now they stand on the other foot. Four bare feet!'), ('z_know', 'g', 'I know! I know!'), ('z_more', 't', 'Grandma has four more socks, and a very small one: a sleeping bag for Snail!'),
    ('z_next', 't', 'And look! A bowl of soup and a cup of milk stand at the door. For whom?')]: line(k, sp, t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|into|which|under|behind|turn|too|two way|listen to|home)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
