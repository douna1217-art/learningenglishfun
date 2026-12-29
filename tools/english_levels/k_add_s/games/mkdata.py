# Items and voice lines of the four games of "Who Says Peep?" (one: dog, more than one: dogs; Kindergarten, L.K.1.c, s only).
# 6 rounds with one, 6 with more than one; three choices: the same thing in both numbers and another thing. No number in a task.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
EM = dict(pig='🐷', cat='🐱', dog='🐶', carrot='🥕', flower='🌸', hat='🎩', frog='🐸', duck='🦆', cow='🐮')
one = lambda w: w in EM; base = lambda w: w if one(w) else w[:-1]; other = lambda w: w + 's' if one(w) else w[:-1]
pic = lambda w: EM[base(w)] * (1 if one(w) else 3) + ' ' + w
def names(w):  # what was picked, and slowly the other one of the pair
    line('is_' + w, 't', 'This is one %s.' % w if one(w) else 'These are %s.' % w); line('s_' + w, 't', 'One %s.' % w if one(w) else '%s.' % w.capitalize())
def item(g, w, q, yes, A):
    assert w in A and other(w) in A and len(A) == 3 and len({base(x) for x in A}) == 2
    line('q%d_%s' % (g, w), 't', q % w); line('a%d_%s' % (g, w), 't', yes)
    for x in A: names(x)
    D['G%d' % g].append(dict(id=w, vt=pic(w), tag='abcd'[g - 1], q=q % w, ro=[pic(x) for x in A], ra=pic(w), A=A, w=w))
Q = 'Find the %s!'
item(1, 'pigs', Q, 'Here come the pigs!', ['pig', 'pigs', 'cats']); item(1, 'cat', Q, 'Here comes the cat!', ['cats', 'dog', 'cat']); item(1, 'dogs', Q, 'Here come the dogs!', ['dogs', 'dog', 'pigs'])
Q = 'The scarecrow wants the %s!'
item(2, 'carrot', Q, 'What a nice nose!', ['carrots', 'flower', 'carrot']); item(2, 'flower', Q, 'What a pretty coat!', ['flower', 'hat', 'flowers']); item(2, 'hats', Q, 'What a tall tower!', ['hat', 'carrots', 'hats'])
Q = 'Call the %s!'
item(3, 'frogs', Q, 'Hop, hop, hop! The little lamp is up!', ['frog', 'ducks', 'frogs']); item(3, 'ducks', Q, 'Hop, hop, hop! The big lamp is up!', ['duck', 'ducks', 'cows']); item(3, 'cow', Q, 'Wow! The moon lamp is up!', ['cow', 'cows', 'frog'])
Q = "Let's hear the %s!"
item(4, 'frog', Q, 'The frog can sing!', ['frogs', 'frog', 'cow']); item(4, 'cows', Q, 'The cows can sing!', ['cow', 'pigs', 'cows']); item(4, 'pig', Q, 'The pig can sing!', ['pig', 'cat', 'pigs'])
al4 = [x for g in range(1, 5) for x in D['G%d' % g]]; assert len(al4) == 12 and sum(one(x['w']) for x in al4) == 6; print('places', [x['A'].index(x['w']) for x in al4])
# the child chooses three singers: every animal once alone and once as more than one
D['T']['F'] = [['frogs', 'duck', 'dogs', 'cow'], ['cats', 'pig', 'ducks', 'frog'], ['dog', 'cows', 'pigs', 'cat']]
for F in D['T']['F']:
    for w in F: line('c_' + w, 't', 'The %s can sing!' % w)
for k, t in [
    ('i1', 'Look! A little chick runs into the hay! Where is it? The hay is full of sleepers. Listen, and tickle the tail!'),
    ('i2', 'Look! A chick hides in the hats! And the scarecrow wants to look nice tonight. Listen, and tap!'),
    ('i3', 'It is dark now. Where is the last chick? We need the lamps in the tree! Listen, and tap!'),
    ('i4', 'The farm sings for the egg tonight. Who can sing? Listen, and tap!'),
    ('fin1', 'The hay is low. And look, the chick!'), ('fin2', 'The scarecrow looks at the hats. Oh! A chick!'), ('fin3', 'The moon lamp is bright. Look, the last chick!'),
    ('f1', 'The chick is home! And the egg has a tiny crack!'), ('f2', 'Now the crack is bigger! But one chick is still away.'), ('f3', 'All the chicks are home! Somebody taps in the egg!'),
    ('free', 'Now you choose! Who can sing?'), ('more', 'And now? Who can sing?'),
    ('fin4', 'Look! The egg opens!'), ('g0', 'One chick! Hello, little chick!'), ('g1', 'And here come the chicks! Lots of chicks!'), ('g2', 'Now everybody, sing!'),
    ('tz1', 'Great job! You know one, and more than one!')]: line(k, 't', t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|sheep|mice|geese|two|three|four|five|es)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
