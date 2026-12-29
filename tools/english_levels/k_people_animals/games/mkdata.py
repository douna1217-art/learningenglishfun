# Items and voice lines of the four games of "Who Made the Sticky Marks?" (names for people and animals; Kindergarten, L.K.1.b).
# The child cannot read: every task is heard, the answer is the person or the animal itself. The word is shown only after a right pick.
import json, re, os
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
W = ['mom', 'dad', 'grandma', 'baby', 'dog', 'cat', 'duck', 'rabbit']; EM = dict(zip(W, '👩 🧔 👵 👶 🐶 🐱 🦆 🐰'.split()))
def nm(w): return {'mom': 'Mom', 'dad': 'Dad', 'grandma': 'Grandma'}.get(w, 'the ' + w)
def cap(t): return t[0].upper() + t[1:]
for w in W: line('x_' + w, 't', 'This is %s.' % nm(w)); line('n_' + w, 't', cap(nm(w)) + '!')
def item(g, w, ask, yes, A, **o):
    q = ask % nm(w); i = w; line('q%d_%s' % (g, w), 't', q); line('a%d_%s' % (g, w), 't', yes % cap(nm(w)) if yes.startswith('%s') else yes % nm(w))
    D['G%d' % g].append(dict(id=i, vt=EM[w] + ' ' + w, tag='abcd'[g - 1], q=q, ro=[EM[x] for x in A], ra=EM[w], A=A, **o)); assert w in A
# game 1, the laundry room. H = who hides in the basket, the boot, behind the towel, in the cupboard ("" = the free place). Dog and cat are never in one round.
item(1, 'rabbit', 'Find %s!', 'Peekaboo! %s!', ['rabbit', 'duck', 'dad'], H=['rabbit', 'duck', 'dad', ''])
item(1, 'cat', 'Find %s!', 'Peekaboo! %s!', ['cat', 'grandma', 'baby'], H=['baby', 'cat', '', 'grandma'])
item(1, 'mom', 'Find %s!', 'Peekaboo! %s!', ['mom', 'dog', 'duck'], H=['', 'duck', 'dog', 'mom'])
# game 2, the bath in the garden. A = from left to right
item(2, 'dog', 'Wash %s!', '%s is clean!', ['duck', 'dog', 'baby'])
item(2, 'duck', 'Wash %s!', '%s is clean!', ['cat', 'baby', 'duck'])
item(2, 'baby', 'Wash %s!', '%s is clean!', ['baby', 'rabbit', 'cat'])
# game 3, the music train
item(3, 'grandma', 'Pick up %s!', '%s is on the train!', ['dog', 'mom', 'grandma'])
item(3, 'rabbit', 'Pick up %s!', '%s is on the train!', ['cat', 'rabbit', 'mom'])
item(3, 'duck', 'Pick up %s!', '%s is on the train!', ['duck', 'dad', 'dog'])
# game 4, the family picture
item(4, 'dad', 'Call %s!', '%s is in the picture!', ['dog', 'dad', 'duck'])
item(4, 'cat', 'Call %s!', '%s is in the picture!', ['cat', 'rabbit', 'grandma'])
item(4, 'mom', 'Call %s!', '%s is in the picture!', ['rabbit', 'grandma', 'mom'])
D['FREE'] = ['grandma', 'dog', 'duck', 'rabbit']
for k, t in [
    ('i1', 'Jam on everybody! But nobody wants a bath. Listen, and find the right one!'),
    ('i2', 'Bath time! Listen, and wash the right one with the sponge!'),
    ('i3', 'Here comes the music train! Listen, and tap the right one!'),
    ('i4', 'Now a picture for the album! Listen, and call the right one!'),
    ('nob', 'Nobody is in there!'),
    ('fin1', 'You found the rabbit, the cat, and Mom!'), ('fin2', 'The dog, the duck, and the baby are clean!'), ('fin3', 'Grandma, the rabbit, and the duck play music!'), ('fin4', 'What a picture!'),
    ('f1', 'You found everybody! Now, out to the garden for a bath!'), ('f2', 'All clean! But listen! Who makes that music?'), ('f3', 'The train stops in the garden. Time for a picture!'),
    ('cam', 'Tap the camera!'), ('chz', 'Say cheese!'), ('free', 'Now you choose! Who comes into the picture?'), ('more', 'One more? Or tap the camera!'),
    ('g0', 'The new pictures are in the album. All clean, no jam!'), ('g1', 'But who is behind the curtain? Tap the curtain!'), ('g2', 'The baby! And more jam!'), ('g3', 'Now on tiptoe! We dance the tiptoe tango!'),
    ('tz1', 'Great job! You know all the names!')]: line(k, 't', t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|they|them|blank|lunar|boss)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
n = [it['id'] for g in range(1, 5) for it in D['G%d' % g]]; assert len(n) == 12 and set(n) == set(W), n
assert all(not {'dog', 'cat'} <= set(it['A']) for it in D['G1'])
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
