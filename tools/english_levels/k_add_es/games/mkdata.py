# Items and voice lines of the four games of "Who Drums in the Kitchen?" (one: dish, more than one: dishes, one more beat; Kindergarten, L.K.1.c, es).
# 6 rounds with one, 6 with more than one; three choices: the same thing in both numbers and another thing. The voice never says "add s" or "add es".
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
EM = dict(dish='🍽️', peach='🍑', brush='🖌️', cup='☕', glass='🥛', box='📦', fox='🦊', bus='🚌')
PL = {w: w + ('s' if w == 'cup' else 'es') for w in EM}; SG = {v: k for k, v in PL.items()}
one = lambda w: w in EM; base = lambda w: w if one(w) else SG[w]; other = lambda w: PL[w] if one(w) else SG[w]
beats = lambda w: 1 if one(w) or w == 'cups' else 2
pic = lambda w: EM[base(w)] * (1 if one(w) else 3) + ' ' + w
def names(w): line('is_' + w, 't', 'This is one %s.' % w if one(w) else 'These are %s.' % w); line('s_' + w, 't', 'One %s.' % w if one(w) else '%s.' % w.capitalize())
def item(g, w, q, yes, A):
    assert w in A and other(w) in A and len(A) == 3 and len({base(x) for x in A}) == 2
    if g == 2:
        assert all(beats(x) != beats(w) for x in A if x != w), A
        line('q2', 't', q); line('a2_' + w, 't', yes)
        for x in A: line('n_' + x, 't', x.capitalize() + '!'); line('bt_' + x, 't', '%s: %s.' % (x.capitalize(), 'one beat' if beats(x) == 1 else 'two beats'))
    else:
        line('q%d_%s' % (g, w), 't', q % w if '%' in q else q); line('a%d_%s' % (g, w), 't', yes)
        for x in A: names(x)
    D['G%d' % g].append(dict(id=w, vt=pic(w), tag='abcd'[g - 1], q='Tap what the fox drums: ' + ('two beats' if beats(w) == 2 else 'one beat') if g == 2 else q % w, ro=[pic(x) for x in A], ra=pic(w), A=A, w=w, **({'n': beats(w)} if g == 2 else {})))
Q = 'I need the %s!'
item(1, 'dish', Q, 'The dish is here! Now the cake can grow!', ['dishes', 'dish', 'peach']); item(1, 'peaches', Q, 'The peaches are here! Yummy!', ['peach', 'brush', 'peaches']); item(1, 'brush', Q, 'The brush is here! What a nice stripe!', ['brush', 'cups', 'brushes'])
Q = 'Listen! Tap it!'
item(2, 'glasses', Q, 'Glasses! Two beats!', ['glass', 'cups', 'glasses']); item(2, 'box', Q, 'Box! One beat!', ['box', 'boxes', 'dishes']); item(2, 'dishes', Q, 'Dishes! Two beats!', ['cup', 'dishes', 'dish'])
Q = 'Paint the %s!'
item(3, 'fox', Q, 'What a nice fox!', ['fox', 'peach', 'foxes']); item(3, 'peach', Q, 'What a nice peach!', ['peaches', 'fox', 'peach']); item(3, 'brushes', 'Now take the %s!', 'Wow! What a rainbow!', ['box', 'brushes', 'brush'])
Q = 'Open the gate for the %s!'
item(4, 'bus', Q, 'The bus is here! Hello, guests!', ['foxes', 'buses', 'bus']); item(4, 'buses', Q, 'The buses are here! So many guests!', ['bus', 'buses', 'fox']); item(4, 'foxes', Q, 'The foxes are here! What is in the bags?', ['foxes', 'fox', 'buses'])
al4 = [x for g in range(1, 5) for x in D['G%d' % g]]; assert len(al4) == 12 and sum(one(x['w']) for x in al4) == 6; print('places', [x['A'].index(x['w']) for x in al4])
for k, t in [
    ('i1', 'The cook makes a cake for tonight! Listen, and tap!'),
    ('i2', 'The little fox drums behind the door! Listen, and tap!'),
    ('i3', 'The sign is empty! Listen, and paint!'),
    ('i4', 'The guests are coming! Listen, and open the gate!'),
    ('fin1', 'The cake is ready!'), ('fin2', 'All the tables are ready!'), ('fin3', 'Now we can read it: The Fox and Peach!'), ('fin4', 'Buckets and spoons! The foxes are a band!'),
    ('f1', 'What a cake! But the tables are empty!'), ('f2', 'The tables are ready! But look at the sign!'), ('f3', 'The sign is ready! Now the lamps go on!'),
    ('free', 'Drum on the bucket! The foxes play it, too! Tap the curtain to start the show!'),
    ('g0', 'Welcome to The Fox and Peach!'), ('g1', 'Clap and stomp with the foxes!'), ('g2', 'Cake for everybody!'),
    ('tz1', 'Great job! You can hear one, and more than one!')]: line(k, 't', t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|house|horse|rose|sandwich|add)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
