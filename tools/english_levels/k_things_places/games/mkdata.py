# Items and voice lines of the four games of "Where Is Teddy?" (names for things and places; Kindergarten, L.K.1.b).
# The child cannot read: every task is heard, the answer is the toy or the place itself. The word is shown only after a right pick.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
W = ['bed', 'desk', 'slide', 'bus', 'home', 'school', 'park', 'store']; EM = dict(zip(W, '🛏️ ✏️ 🛝 🚌 🏠 🏫 🌳 🏪'.split()))
for w in W: line('x_' + w, 't', "This is Teddy's home!" if w == 'home' else 'This is the %s!' % w)
for w in W[:4]: line('n_' + w, 't', 'The %s!' % w)
def item(g, w, q, yes, A, **o):
    line('q%d_%s' % (g, w), 't', q); line('a%d_%s' % (g, w), 't', yes); assert w in A and not {'slide', 'park'} <= set(A)
    D['G%d' % g].append(dict(id=w, vt=EM[w] + ' ' + w, tag='abcd'[g - 1], q=q, ro=[EM[x] + ' ' + x for x in A], ra=EM[w] + ' ' + w, A=A, **o))
# game 1, the crane truck. A = the toys on the carpet from left to right
item(1, 'bed', 'Load the bed!', 'The bed is on the truck!', ['bus', 'bed', 'school'])
item(1, 'desk', 'Load the desk!', 'The desk is on the truck!', ['slide', 'school', 'desk'])
item(1, 'store', 'Load the store!', 'The store is on the truck!', ['store', 'slide', 'bus'])
# game 2, the bus in the town, and game 3, Teddy above the town: always all four places, home - store - school - park
P = ['home', 'store', 'school', 'park']
item(2, 'school', 'Drive to the school!', 'Here is the school! The children come out!', P)
item(2, 'home', 'Drive home!', "This is Teddy's home! The lights are on!", P)
item(2, 'park', 'Drive to the park!', 'Here is the park! The water jumps up!', P)
item(3, 'store', 'Land at the store!', 'Teddy lands at the store!', P)
item(3, 'school', 'Land at the school!', 'Teddy lands at the school!', P)
item(3, 'home', 'Land at home!', 'Teddy lands at home!', P)
# game 4, the machine: the bed stands there already
item(4, 'slide', 'The machine needs the slide!', 'The slide is in the machine!', ['bus', 'school', 'slide'])
item(4, 'desk', 'The machine needs the desk!', 'The desk is in the machine!', ['store', 'desk', 'bus'])
item(4, 'bus', 'The machine needs the bus!', 'The bus is in the machine!', ['bus', 'store', 'school'])
for k, t in [
    ('i1', "Here comes the crane truck! It brings the toys to Teddy's town. Listen, and tap the right one!"),
    ('i2', 'Teddy is on the bus! But the town is still asleep. Listen, and drive to the right place!'),
    ('i3', 'Look! Teddy is flying over the town! Listen, and when Teddy is over the right place, tap!'),
    ('i4', 'Ben builds a machine for Teddy! But some toys are missing. Listen, and tap the right one!'),
    ('fin1', 'The bed, the desk, and the store are on the truck!'), ('fin2', "The school, the park, and Teddy's home are awake!"), ('fin3', 'Teddy flew to the store, to the school, and home!'), ('fin4', 'What a machine!'),
    ('f1', "The truck drives to Teddy's town! Now the store is in the town, too!"), ('f2', 'Look! Three balloons! Up goes Teddy!'), ('f3', 'Teddy wants to play again! Ben has an idea!'),
    ('btw', 'Oh! Between two places! Tap again!'),
    ('btn', 'Press the red button!'), ('free', 'Now you build the machine! Which toy goes first?'), ('more', 'Which toy comes next?'),
    ('g0', 'It is late. Ben wants to sleep. But where is Teddy?'), ('g1', 'Something is moving under the blanket! Tap the bed!'), ('g2', 'Peekaboo! Teddy is in the bed!'), ('g3', 'One more dance! We go round and round the town!'),
    ('tz1', 'Great job! You know all the names!')]: line(k, 't', t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|they|them|blank|lunar|boss)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
n = [it['id'] for g in range(1, 5) for it in D['G%d' % g]]; assert len(n) == 12 and set(n) == set(W), n
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
