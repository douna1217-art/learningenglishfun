# Items and voice lines of the four games of "What Can the Penguin Do?" (naming word + can + action word; Kindergarten, L.K.1.b).
# Everything that is said is true: "cannot" only with fly and climb the pole, never that a dog cannot swim or a penguin cannot jump.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
CAN = dict(fish='swim', bird='fly', monkey='climb', dog='run', rabbit='jump', penguin='swim')
EM = dict(fish='🐟', bird='🐦', monkey='🐒', dog='🐕', rabbit='🐇', penguin='🐧', run='🏃', jump='🦘', climb='🧗', eat='🥕', swim='🌊', fly='🪽', sleep='😴')
for w, v in CAN.items(): line('o_' + w, 't', 'Oops! The %s can %s!' % (w, v)); line('n_' + w, 't', 'Oops! That is the %s!' % w)
def say(w, v): line('s_%s_%s' % (w, v), 't', 'The %s %s!' % (w, 'cannot climb the pole' if v == 'climb' and w != 'monkey' else 'cannot fly' if v == 'fly' and w != 'bird' else 'can ' + v))
def item(g, id, q, yes, A, w, **o):
    line('q%d_%s' % (g, id), 't', q); line('a%d_%s' % (g, id), 't', yes); assert w in A
    D['G%d' % g].append(dict(id=id, vt=EM[w] + ' ' + w, tag='abcd'[g - 1], q=q, ro=[EM[x] + ' ' + x for x in A], ra=EM[w] + ' ' + w, A=A, w=w, **o))
# game 1: who can do it? never two who can
item(1, 'climb', 'Who can climb?', 'The monkey can climb! Here is the hat!', ['rabbit', 'monkey', 'dog'], 'monkey')
item(1, 'swim', 'Who can swim?', 'The fish can swim! Here is the hat!', ['monkey', 'rabbit', 'fish'], 'fish')
item(1, 'fly', 'Who can fly?', 'The bird can fly! Here is the hat!', ['bird', 'dog', 'penguin'], 'bird')
# game 2: three actions on the wheel, all three are true
for w, v, A, yes in [('dog', 'run', ['jump', 'run', 'swim'], 'Run, dog, run! The big sail opens!'), ('monkey', 'climb', ['run', 'jump', 'climb'], 'Climb, monkey, climb! The small sail opens!'), ('rabbit', 'jump', ['jump', 'eat', 'run'], 'Jump, rabbit, jump! The bell rings! Here we go!')]:
    item(2, w, 'The %s can %s!' % (w, v), yes, A, v); line('r2_' + w, 't', 'Now: The %s can %s!' % (w, v))
    for x in A:
        if x != v: line('y_%s_%s' % (w, x), 't', 'Yes, the %s can %s!' % (w, x))
# game 3: the friends on the island
item(3, 'bird', 'The bird can fly. Send the bird!', 'The bird can fly! Look, a drum!', ['dog', 'bird', 'fish'], 'bird')
item(3, 'fish', 'The fish can swim. Send the fish!', 'The fish can swim! Look, shells!', ['fish', 'rabbit', 'monkey'], 'fish')
item(3, 'monkey', 'The monkey can climb. Send the monkey!', 'The monkey can climb! Look, funny masks!', ['dog', 'penguin', 'monkey'], 'monkey')
# game 4: first who, then what
for w, v, A, B, yes in [('penguin', 'swim', ['dog', 'penguin', 'rabbit'], ['fly', 'climb', 'swim'], 'Splash! The penguin can swim!'), ('bird', 'fly', ['bird', 'fish', 'monkey'], ['eat', 'fly', 'sleep'], 'Up, up, up! The bird can fly!'), ('rabbit', 'jump', ['penguin', 'dog', 'rabbit'], ['jump', 'run', 'eat'], 'Wow! The rabbit can jump!')]:
    item(4, w, 'The %s can %s!' % (w, v), yes, A, w, B=B, v=v); line('r4_' + w, 't', 'Now: The %s can %s!' % (w, v)); it = D['G4'][-1]; it['ro'] = [EM[x] + ' ' + x + ' + ' + EM[CAN[x]] + ' ' + CAN[x] for x in A]; it['ra'] = EM[w] + ' ' + w + ' + ' + EM[v] + ' ' + v
    for x in B:
        if x != v:
            if w == 'penguin': say(w, x)
            else: line('y_%s_%s' % (w, x), 't', 'Yes, the %s can %s!' % (w, x))
# the free shows: a checked list, only true words
D['T']['F'] = [dict(penguin=['swim', 'fly', 'climb'], dog=['run', 'jump', 'fly'], fish=['fly', 'swim', 'climb'], monkey=['jump', 'fly', 'climb']), dict(rabbit=['fly', 'jump', 'run'], fish=['climb', 'fly', 'swim'], bird=['eat', 'fly', 'sleep'], dog=['jump', 'swim', 'fly'])]
for F in D['T']['F']:
    for w, V in F.items():
        for v in V: say(w, v)
for k, t in [
    ('i1', "Oh no! The wind takes the captain's hat! Where is it? Listen, and tap the right friend!"),
    ('i2', 'The sails are down, and the ship does not move. Look at the wheel! Listen, and tap the right picture!'),
    ('i3', 'Welcome to the island! We need three things for our show. Listen, and tap the right friend!'),
    ('i4', 'It is show time! Listen, and tap two cards: first who, then what!'),
    ('fin1', 'Now the hat has a string. Thank you, friends!'), ('fin2', 'Now the ship is fast! Look, the island!'), ('fin3', 'A drum, shells, and masks! Now we can start the show!'), ('fin4', 'What a great show!'),
    ('f1', 'The big wind is gone. But look at the sails!'), ('f2', 'Here is the island!'), ('f3', 'Come to the show!'),
    ('free', 'Now you make a show! Who is it?'), ('what', 'What can we see?'), ('more', 'One more show! Who is it?'),
    ('g0', 'It is late. Now we all go home!'), ('g1', 'Tap the horn!'), ('g2', 'Here we go! And now, everybody, sing!'),
    ('tz1', 'Great job! You can put the words together!')]: line(k, 't', t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|boss|sentence|runs|jumps|climbs|swims|flies|eats)\b|'ll", re.I); hit = [t for t in al if bad.search(t) and 'flies' not in t]; assert not hit, hit
for t in al: assert 'cannot' not in t or 'cannot fly' in t or 'cannot climb the pole' in t, t
assert len([1 for g in range(1, 5) for _ in D['G%d' % g]]) == 12
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
