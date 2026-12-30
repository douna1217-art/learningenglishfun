# Items and voice lines of the four games of "The Mystery Soup" (for = who gets it, with = together; Kindergarten, L.K.1.e).
# In every question both friends can be seen in all the pictures; only for and with decide.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
RU = {'for': 'The word for, tells who gets it.', 'with': 'The word with, tells who is together.'}
def item(g, id, k, w, q, yes, em, A, X, R, **o):
    assert w in A and set(X) == set(A) - {w} and set(R) == set(A); line('q%d_%s' % (g, id), 't', q); line('a%d_%s' % (g, id), 't', yes)
    for x, t in X.items(): line('x%d_%s_%s' % (g, id, x), 't', t + ' ' + ('The word for, tells who gets the song.' if (g, id) == (4, 'sing') else RU[k]))
    D['G%d' % g].append(dict(id=id, k=k, vt=em + ' ' + yes, tag='abcd'[g - 1], q=q, ro=[R[x] for x in A], ra=R[w], A=A, w=w, s='q%d_%s' % (g, id), X={x: 'x%d_%s_%s' % (g, id, x) for x in X}, **o))
# game 1: three windows, always the same
W = ['elephant', 'mouse', 'mom']; R1 = dict(elephant='🐘 Elephant', mouse='🐭 Mouse', mom='👩 Mom')
item(1, 'blanket', 'for', 'elephant', 'Mom has a blanket for Elephant!', 'The blanket is for Elephant!', '🐘', W, dict(mom='Mom had the blanket. Who gets it?', mouse='Mouse does not get the blanket.'), R1, fr='mom')
item(1, 'pillow', 'for', 'mouse', 'Mom has a pillow for Mouse!', 'The pillow is for Mouse!', '🐭', W, dict(mom='Mom had the pillow. Who gets it?', elephant='Elephant does not get the pillow.'), R1, fr='mom')
item(1, 'drawing', 'for', 'mom', 'Mouse has a drawing for Mom!', 'The drawing is for Mom!', '👩', W, dict(mouse='Mouse made the drawing. Who gets it?', elephant='Elephant does not get the drawing.'), R1, fr='mouse')
# game 2: one cable car after the other
item(2, 'ride', 'with', 'both', 'Frog rides with Bear!', 'Frog rides with Bear!', '🚠', ['give', 'both', 'alone'], dict(give='Here Frog has a flower for Bear.', alone='Here Frog rides alone.'), dict(give='🐸 → 🌷 → 🐻', both='🐸🐻 in one car', alone='🐸 in the car, 🐻 outside'))
item(2, 'flower', 'for', 'give', 'Frog has a flower for Bear!', 'The flower is for Bear!', '🌷', ['both', 'back', 'give'], dict(both='Here Frog rides with Bear.', back='Here Frog gets the flower.'), dict(give='🐸 → 🌷 → 🐻', both='🐸🐻 in one car', back='🐻 → 🌷 → 🐸'))
item(2, 'sing', 'with', 'both', 'Duck sings with the cat!', 'Duck sings with the cat!', '🎵', ['duck', 'cat', 'both'], dict(duck='Here Duck sings for the cat.', cat='Here the cat sings for Duck.'), dict(duck='🐤🎵 🐱', cat='🐤 🐱🎵', both='🐤🎵 🐱🎵'))
# game 3: where does the second friend go
P = ['pot', 'table', 'sofa']; R3 = dict(pot='🍲 to the pot', table='🪑 to the table', sofa='🛋️ to the sofa')
item(3, 'bear', 'for', 'table', 'Duck cooks for Bear!', 'Duck cooks for Bear! Bear gets the soup.', '🍲', P, dict(pot='Now Bear cooks, too.', sofa='Bear sleeps and gets no soup.'), R3, a='duck', b='bear')
item(3, 'cat', 'with', 'pot', 'Frog cooks with the cat!', 'Frog cooks with the cat!', '🍲', P, dict(table='Now Frog cooks alone.', sofa='The cat sleeps, and Frog cooks alone.'), R3, a='frog', b='cat')
item(3, 'duck', 'for', 'table', 'Bear cooks for Duck!', 'Bear cooks for Duck! Duck gets the soup.', '🍲', P, dict(pot='Now Duck cooks, too.', sofa='Duck sleeps and gets no soup.'), R3, a='bear', b='duck')
# game 4: three posters
item(4, 'jump', 'with', 'both', 'The dog jumps with the cat!', 'The dog jumps with the cat!', '🐶', ['a', 'both', 'b'], dict(a='Here the dog jumps for the cat.', b='Here only the cat jumps.'), dict(a='🐶 jumps, 🐱 watches', both='🐶🐱 jump', b='🐱 jumps, 🐶 sleeps'))
item(4, 'sing', 'for', 'a', 'Frog sings for Mom!', 'Frog sings for Mom! Mom listens.', '🐸', ['both', 'b', 'a'], dict(both='Here Frog sings with Mom.', b='Here Mom sings for Frog.'), dict(a='🐸 sings, 👩 listens', both='🐸👩 sing', b='👩 sings, 🐸 listens'))
item(4, 'drum', 'with', 'both', 'Bear plays the drum with Duck!', 'Bear plays the drum with Duck!', '🥁', ['both', 'a', 'b'], dict(a='Here Bear plays the drum for Duck.', b='Here only Duck plays the drum.'), dict(a='🐻 plays, 🐤 claps', both='🐻🐤 play', b='🐤 plays, 🐻 sleeps'))
# the free part: a card for every gift and friend, and the switch
for g in ('kite', 'ball', 'drum'):
    for f in ('Bear', 'Frog', 'Duck'): line('c_%s_%s' % (g, f.lower()), 't', 'The %s is for %s!' % (g, f))
for a, b in (('Bear', 'Frog'), ('Bear', 'Duck'), ('Duck', 'Bear')): line('p_%s' % b.lower(), 't', '%s plays with %s!' % (a, b)) if b != 'Bear' else line('p_bear', 't', 'Duck plays with Bear!')
for k, sp, t in [
    ('i1', 't', 'A windy morning! The mail comes with little umbrellas. Listen, and bring it to a window!'),
    ('i2', 't', 'It rains! Friends come to visit in cable cars. Listen, and stop the right car!'),
    ('i3', 't', 'Dinner time! We need fresh soup. Listen, and take a friend to the right place!'),
    ('i4', 't', 'It is evening. Elephant and Mouse want to see a show. Listen, and tap a poster!'),
    ('fin1', 't', 'Elephant is warm now! Can Elephant play the trumpet?'), ('n1', 't', 'Oh no! Only air!'),
    ('fin2', 't', 'So many friends! Elephant tries again.'), ('n2', 't', 'A very little sound!'),
    ('fin3', 't', 'Good soup! Elephant tries again.'), ('n3', 't', 'That is much better!'),
    ('fin4', 't', 'What a show! Now, Elephant!'), ('n4', 't', 'Elephant and Mouse are well!'),
    ('free', 't', 'Now you write the card! Tap a gift. Then tap a friend!'), ('m_fr', 't', 'Who gets it? Tap a friend!'), ('m_gi', 't', 'First, tap a gift!'), ('m_sw', 't', 'Now tap the word switch!'),
    ('g1', 't', 'The party starts! Sing for Elephant, and sing with Mouse!'),
    ('tz1', 't', 'The next morning, everybody is well. But where is Duck? Tap the picture!'), ('z_sick', 't', 'Oh no! Now Duck is sick!'), ('z_card', 't', 'Look, the little cart! The soup is for Duck.'), ('z_with', 't', 'Elephant and Mouse stay with Duck.'),
    ('z_next', 't', 'Duck reads a book in bed. Oh no! The pages fly away! Who does what?')]: line(k, sp, t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|into|which|under|behind|turn|without|because|of|achoo)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
