# Items and voice lines of the four games of "The Foggy Photo" (a longer sentence: which one? where?; Kindergarten, L.K.1.f).
# There are always two or more of the same animal, or three places, so the new part is needed. No hint before the pick; one short explanation after a wrong pick.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'FREE': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
WHERE = ('to the hill', 'to the pond', 'to the yard', 'to the bridge', 'to the house', 'to the tree', 'to the barn', 'on the log', 'on the stone')
def parts(t):   # the sentence in its parts: b who, g new part, o does what
    e = t[-1]; q = t[:-1]; w = next((x for x in WHERE if q.endswith(' ' + x)), ''); q = q[:len(q) - len(w)].strip(); W = q.split(' '); P = [[W[0], 'b']]
    if W[1] in ('big', 'little', 'red', 'blue', 'yellow'): P.append([W.pop(1), 'g']); P.append([W[1], 'b'])
    else: P = [['The ' + W[1], 'b']]
    P.append([' '.join(W[2:]), 'o'])
    if w: P.append([w, 'g'])
    P[-1][0] += e; return P
def item(g, id, yes, em, A, w, R, **o):
    assert w in A and set(R) == set(A); line('a%d_%s' % (g, id), 't', yes)
    D['G%d' % g].append(dict(id=id, vt=em + ' ' + yes, tag='abcd'[g - 1], ro=[R[x] for x in A], ra=R[w], A=A, w=w, P=parts(yes), **o))
cap = lambda s: s[0].upper() + s[1:]
# ---------- game 1: Call the Right One. The two (three) animals stand there; only one has what the nest needs; the horns say big, little ... ----------
def g1(id, an, thing, A, w, em):
    line('c1_' + id, 't', 'The %s comes!' % an); line('n1_' + id, 't', 'The nest needs %s! Call the right one!' % thing); X = {}
    for a in A:
        line('w_' + a, 't', cap(a) + '!')
        if a != w: line('b1_%s_%s' % (id, a), 't', 'The %s %s comes!' % (a, an)); X[a] = line('x1_%s_%s' % (id, a), 't', 'The %s %s has a pot. But the %s %s has %s!' % (a, an, w, an, thing))
    item(1, id, 'The %s %s comes!' % (w, an), em, A, w, {a: '📯 ' + a for a in A}, q='The ... %s comes!' % an, an=an, n='n1_' + id, c='c1_' + id, X=X)
g1('straw', 'dog', 'the straw', ['big', 'little'], 'little', '🐶'); g1('moss', 'frog', 'the moss', ['big', 'little'], 'big', '🐸'); g1('feather', 'bird', 'the feather', ['yellow', 'red', 'blue'], 'red', '🐦')
# ---------- game 2: Tell the Pilot. Frog asks three places one after another; the child sees the twigs and taps Yes at the right one ----------
AT = dict(hill='on the hill', pond='at the pond', yard='in the yard'); line('q2', 't', 'The airship flies ...')
for p in AT: line('p2_' + p, 't', 'To the %s?' % p)
for id, A in (('hill', ['pond', 'hill', 'yard']), ('pond', ['hill', 'yard', 'pond']), ('yard', ['hill', 'yard', 'pond'])):
    X = {p: line('x2_%s_%s' % (id, p), 't', 'This is the %s. But the twigs lie %s!' % (p, AT[id])) for p in A if p != id}
    item(2, id, 'The airship flies to the %s!' % id, '🛩️', A, id, {p: '📍 to the %s' % p for p in A}, q='The airship flies ...', X=X)
# ---------- game 3: Rabbit Run. Both parts are heard; two rabbits, three places ----------
PL = ['bridge', 'house', 'tree']; RB = ['big', 'little']
for r in RB:
    for p in PL: line('s3_%s_%s' % (r, p), 't', 'The %s rabbit hops to the %s!' % (r, p))
for w, p in (('little', 'bridge'), ('big', 'house'), ('little', 'tree')):
    o = RB[1 - RB.index(w)]; line('x3w_' + w, 't', 'That is the %s rabbit. But we need the %s rabbit!' % (o, w)); XP = {q: line('x3p_%s_%s' % (p, q), 't', 'This is the %s. But we need the %s!' % (q, p)) for q in PL if q != p}; t = 'The %s rabbit hops to the %s!' % (w, p)
    D['G3'].append(dict(id=p, vt='🐇 ' + t, tag='c', ro=[t, t.replace(w, o), 'The %s rabbit hops to the %s!' % (w, PL[(PL.index(p) + 1) % 3])], ra=t, q=t, s='s3_%s_%s' % (w, p), who=w, pl=p, P=parts(t), XW='x3w_' + w, XP=XP))
# ---------- game 4: Owl's Light. N = the frogs [place, big 1 / little 0, sings]; Q = the parts to add (none in round 1) ----------
line('t4', 't', 'The frog sings.'); line('q4_which', 't', 'Which one?'); line('q4_where', 't', 'Where?'); line('e4', 't', 'Only one frog! That is enough!'); line('h4', 't', 'The little frog sings.')
line('p4_log', 't', 'On the log!'); line('p4_stone', 't', 'On the stone!'); line('shh', 't', 'Shh!')
line('x4_little', 't', 'The little frog was asleep! We need the big frog!'); line('x4_big', 't', 'The big frog was asleep! We need the little frog!'); line('x4_stone', 't', 'This little frog was asleep! We need the frog on the log!')
def g4(id, yes, N, Q, ro):
    line('a4_' + id, 't', yes); D['G4'].append(dict(id=id, vt='🦉 ' + yes, tag='d', ro=ro, ra=yes, q='Who sings?', P=parts(yes), N=N, Q=Q))
g4('one', 'The frog sings.', [['leaf', 1, 1]], [], ['The frog sings.', 'The bird sings.', 'The dog runs.'])
g4('two', 'The big frog sings.', [['stone', 1, 1], ['log', 0, 0]], [dict(k='which', A=['little', 'big'], w='big')], ['The big frog sings.', 'The little frog sings.', 'The big dog runs.'])
g4('three', 'The little frog sings on the log.', [['log', 0, 1], ['log2', 1, 0], ['stone', 0, 0]], [dict(k='which', A=['big', 'little'], w='little'), dict(k='where', A=['stone', 'log'], w='log')], ['The little frog sings on the log.', 'The big frog sings on the log.', 'The little frog sings on the stone.'])
# ---------- the free part: animal + which one (or not) + where (or not); every sentence is spoken in one breath ----------
AN = dict(dog='runs', frog='jumps', rabbit='hops'); KI = ['', 'big', 'little']; WO = ['', 'barn', 'pond']; F = {}
for a, v in AN.items():
    for k in KI:
        for w in WO: t = 'The %s%s %s%s!' % (k + ' ' if k else '', a, v, ' to the ' + w if w else ''); F[line('f_%s_%s_%s' % (a, k or 'x', w or 'x'), 't', t)] = [t, parts(t)]
D['FREE'] = dict(an=list(AN), ki=KI, wo=WO, S=F)
for k, t in [
    ('i1', 'We mend the nest! Listen, and blow the right horn!'),
    ('i2', 'Frog flies in a cloud and sees nothing! But you see the twigs. Is it the right place? Tap Yes!'),
    ('i3', 'The nest must hang up high. It needs three ropes! Listen, and lead the right rabbit to the right place!'),
    ('i4', 'It is night. Somebody sings, and the baby bird cannot sleep! Tap Owl!'),
    ('fin1', 'Straw, moss and a feather! Now the nest is soft!'), ('fin2', 'Three times twigs! Now the nest is strong!'), ('fin3', 'Three ropes! Now the nest hangs up high!'), ('fin4', 'Now all is quiet. The baby bird sleeps!'),
    ('m3_who', 'First, tap a rabbit!'),
    ('free', 'Your photo! Tap the paws, tap the map, tap the animal! Short or long: every photo is right!'),
    ('g1', 'The nest is ready! Sing and dance with us!'),
    ('tz1', 'The baby bird is back in the nest! Tap the red boot!'), ('z_boot', 'Duck has the boot again! And a blue feather is in it: thank you!'), ('z_fog', 'One last photo! It is all fog. Warm it! Tap!'), ('z_mid', 'Who is that? Tap again!'), ('z_all', 'All the friends! And your animal is in the photo, too!'),
    ('z_next', 'The friends write a card for the bird. But where does the sentence start? The first letter is so little!')]: line(k, 't', t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|noun|verb|adjective|achoo)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
