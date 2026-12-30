# Items and voice lines of the four games of "The Big Blue Letter" (a sentence starts with a capital letter; Kindergarten, L.K.2.a).
# The child cannot read: every sentence is heard and every word has a small picture. No hint before the pick; one short explanation after a wrong pick. Letter names only, never letter sounds.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'FREE': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
cap = lambda s: s[0].upper() + s[1:]; low = lambda s: s[0].lower() + s[1:]
# ---------- game 1: The Marching Band. W = the words in their order, M = how they stand in the group (all small) ----------
def g1(id, em, W, M):
    s = cap(' '.join(W)) + '.'; line('s_' + id, 't', s); X = {}; E = {}
    for i, w in enumerate(W):
        if i: X[w] = line('o1_%s_%s' % (id, w), 't', cap(' '.join([w] + [v for v in W if v != w])) + '?'); E[w] = line('e1_' + w, 't', 'The word %s is not the first word.' % w)
    D['G1'].append(dict(id=id, vt=em + ' ' + s, tag='a', ro=[s] + [cap(' '.join([w] + [v for v in W if v != w])) + '.' for w in W[1:]], ra=s, q='Who goes first?', W=W, M=[W[i] for i in M], w=W[0], s='s_' + id, X=X, E=E))
line('q1', 't', 'Who goes first?')
g1('two', '🐕', ['two', 'dogs', 'run'], [1, 2, 0]); g1('birds', '🐦', ['birds', 'sing', 'here'], [2, 0, 1]); g1('red', '🐟', ['red', 'fish', 'swim'], [2, 1, 0])
# ---------- game 2: Hide and Seek. The small letter stays on the card; T, F, R and the small twin are in the barn ----------
def g2(id, em, W, c, P):
    s = cap(' '.join(W)) + '.'; C = c.upper(); line('s_' + id, 't', s); line('q2_' + c, 't', 'Here is a small %s. Where is the capital letter?' % c); X = {c: line('x2_' + c, 't', 'This is the small %s. We need the capital letter!' % c)}
    for o in 'TFR':
        if o != C: X[o] = line('x2_%s_%s' % (c, o), 't', 'This is capital %s. We need capital %s!' % (o, C))
    D['G2'].append(dict(id=id, vt=em + ' ' + s, tag='b', ro=['capital T', 'capital F', 'capital R', 'small ' + c], ra='capital ' + C, q='small %s → capital letter?' % c, W=W, c=c, w=C, A=P, s='s_' + id, n='q2_' + c, X=X))
    line('y2_' + C, 't', 'Capital %s!' % C)
g2('frog', '🐸', ['the', 'frog', 'jumps'], 't', ['R', 't', 'F', 'T']); g2('fish', '🐟', ['fish', 'swim'], 'f', ['F', 'T', 'f', 'R']); g2('rab', '🐇', ['rabbits', 'hop'], 'r', ['r', 'F', 'R', 'T'])
line('rub', 't', 'Now rub with the feather!')
# ---------- game 3: The Music Box. W as printed; the words after the first one that have a capital letter must become small ----------
def g3(id, em, W):
    s = ' '.join([W[0]] + [low(w) for w in W[1:]]) + '.'; w = [i for i, x in enumerate(W) if i and x[0].isupper()]; line('s_' + id, 't', s)
    for i in w: line('n3_' + W[i][0].lower(), 't', 'Small %s!' % W[i][0].lower())
    for i, x in enumerate(W):
        if i: line('x3_' + low(x), 't', 'The word %s has a small letter. That is right!' % low(x))
    N = ['', 'One word is too loud! It needs a small letter!', 'Two words are too loud! They need small letters!', 'Three words are too loud! They need small letters!'][len(w)]; line('q3_%d' % len(w), 't', N)
    D['G3'].append(dict(id=id, vt=em + ' ' + s, tag='c', ro=[s, ' '.join(W) + '.', low(s)], ra=s, q=' '.join(W) + '.', W=W, C=w, s='s_' + id, n='q3_%d' % len(w)))
line('x3_first', 't', 'This is the first word. It needs the capital letter!')
g3('jumps', '🐸', ['The', 'Frog', 'jumps']); g3('sings', '🐦', ['The', 'Big', 'Bird', 'sings']); g3('runs', '🐕', ['The', 'Red', 'Dog', 'Runs'])
# ---------- game 4: Two Little Trains. A, B = the two sentences ----------
def g4(id, em, A, B):
    W = A + B; n = len(A); a = cap(' '.join(A)) + '.'; b = cap(' '.join(B)) + '.'; line('s_' + id, 't', a + ' ' + b); line('a4_' + id, 't', a); line('b4_' + id, 't', b); X = {}; E = {}
    for i, w in enumerate(W):
        if i and i != n: X[i] = line('o4_%s_%d' % (id, i), 't', cap(' '.join(W[i:])) + '?'); E[i] = line('e4_' + w, 't', 'The word %s is not the first word of a sentence.' % w)
    D['G4'].append(dict(id=id, vt=em + ' ' + a + ' ' + b, tag='d', ro=[a + ' ' + b, a + ' ' + low(b), low(a) + ' ' + b], ra=a + ' ' + b, q=a + ' ' + low(b), W=W, n=n, s='s_' + id, a='a4_' + id, b='b4_' + id, X=X, E=E))
line('q4', 't', 'Where does the next sentence start?'); line('x4_first', 't', 'This sentence has its capital letter. Where does the next sentence start?'); line('pull', 't', 'Pull the whistle!')
g4('ducks', '🦆', ['ducks', 'swim'], ['frogs', 'sit']); g4('birds2', '🐦', ['two', 'birds', 'sing'], ['dogs', 'run']); g4('fish2', '🐟', ['red', 'fish', 'swim'], ['the', 'baby', 'naps'])
# ---------- the free part: who + does what ----------
AN = ['dog', 'cat', 'duck']; DO = ['runs', 'jumps', 'sings']; F = {}
for a in AN:
    for v in DO: F[line('f_%s_%s' % (a, v), 't', 'The %s %s.' % (a, v))] = 'The %s %s.' % (a, v)
D['FREE'] = dict(an=AN, do=DO, st=['star', 'heart', 'sun'], S=F)
for k, t in [
    ('i1', 'Good morning! The bird post needs cards! The words want to march over the bridge. But who goes first?'),
    ('i2', 'Whoosh! The wind blows the letters all over the barn! Find the right one!'),
    ('i3', 'The baby bird takes a nap. The music box plays. But some words are too loud!'),
    ('i4', 'The last cards come by train! Two sentences stick together, and one engine is missing!'),
    ('fin1', 'Three cards are ready!'), ('fin2', 'Six cards are ready! They look so good!'), ('fin3', 'Nine cards are ready! And the baby bird had a good nap!'), ('fin4', 'All the cards are ready for the bird post!'),
    ('free', 'Your own card! Tap the animal, tap what it does, and tap a sticker!'), ('fcap', 'Tap the first letter! It needs a capital letter!'),
    ('g1', 'All the cards are ready! Sing and dance with us!'),
    ('tz1', 'The bird post is ready! Tap the barn door!'), ('z_fly', 'Look! The birds fly off with all the cards! And your card is in the middle!'),
    ('z_card', 'One more card lies under the tree! But this is not the bird’s writing!'), ('z_next', 'And look at this letter! It stands there all alone, and it will not become small. Why?')]: line(k, 't', t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|noun|verb|adjective|achoo|big letter|always|only)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
