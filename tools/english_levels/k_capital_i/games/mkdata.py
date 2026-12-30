# Items and voice lines of the four games of "The Letter That Stays Tall" (the word I is a capital letter; Kindergarten, L.K.2.a).
# The child cannot read: every sentence is heard. No hint before the pick; one short explanation after a wrong pick. Letter names, never letter sounds.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'FREE': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
cap = lambda s: s[0].upper() + s[1:]; low = lambda s: s[0].lower() + s[1:]
# ---------- game 1: Who Says I? A = who stands there from left to right, a = the one in the sentence, w = who speaks, o = who only watches ----------
def g1(id, em, a, w, o, A, verb, thing):
    s = 'The %s and I %s the %s.' % (a, verb, thing); line('s_' + id, 't', s)
    X = {a: line('x1_' + a, 't', 'The %s and the %s? No! Who is with the %s?' % (a, a, a)), o: line('x1_%s_%s' % (id, o), 't', 'The %s does not %s the %s!' % (o, verb, thing))}
    D['G1'].append(dict(id=id, vt=em + ' ' + s, tag='a', ro=[s, s.replace(' I ', ' i '), low(s)], ra=s, q=s.replace(' I ', ' i '), a=a, w=w, o=o, A=A, s='s_' + id, X=X, y=line('y1_' + w, 't', 'Yes! You say I!' if w == 'me' else 'Yes! The %s says I!' % w)))
line('q1', 't', 'Who says I?')
g1('rope', '🐶', 'cat', 'dog', 'duck', ['cat', 'dog', 'duck'], 'pull', 'rope'); g1('drum', '🥁', 'frog', 'bear', 'rabbit', ['rabbit', 'frog', 'bear'], 'carry', 'drum'); g1('hoop', '🙋', 'dog', 'me', 'monkey', ['monkey', 'dog', 'me'], 'roll', 'hoop')
# ---------- game 2: The Tent Pole. W = the words on the cloth, n = the word I, z = the other word with a small i ----------
def g2(id, em, W, n):
    s = cap(' '.join(W)) + '.'; g = s.replace(' i ', ' I '); z = len(W) - 1; line('s_' + id, 't', g); X = {}
    for i, w in enumerate(W):
        if i == z: X[i] = line('x2_' + w, 't', 'There is a small i inside the word %s. It has neighbours, so it stays small!' % w)
        elif i != n: X[i] = line('x2_' + w, 't', 'This is the word %s. Where is the word I?' % w)
    D['G2'].append(dict(id=id, vt=em + ' ' + g, tag='b', ro=[g, s, low(g)], ra=g, q=s, W=W, n=n, z=z, s='s_' + id, X=X))
line('q2', 't', 'One word is too small! Find the word I and pull it up!'); line('y2', 't', 'The word I stands up tall! It has two bars!')
g2('swim', '🐸', ['the', 'frog', 'and', 'i', 'swim'], 3); g2('sit', '🪑', ['here', 'i', 'sit'], 1); g2('dig', '🐶', ['the', 'dog', 'and', 'i', 'dig'], 3)
# ---------- game 3: Turtle Stones. C = the words with two stones; the other words have one stone, and the friends hop on by themselves ----------
def g3(id, em, W, C):
    s = ' '.join(W) + '.'; line('s_' + id, 't', s)
    for w in W: line('w_' + low(w), 't', cap(w) + '!')
    for i in C:
        w = W[i]; line('w_' + low(w), 't', cap(w) + '!')
        if w == 'I': line('x3_i', 't', 'The word I needs the capital letter!')
        elif i == 0: line('x3_' + low(w), 't', 'This is the first word. It needs the capital letter!')
        else: line('x3_' + w, 't', '%s is not the first word. Here it needs a small %s!' % (cap(w), w[0]))
    D['G3'].append(dict(id=id, vt=em + ' ' + s, tag='c', ro=[s, s.replace('I ', 'i '), ' '.join(cap(w) for w in W) + '.'], ra=s, q=s.replace('I ', 'i '), W=W, C=C, s='s_' + id))
line('q3', 't', 'Which stone is next?'); line('oh', 'b', 'Oh! Good morning!')
g3('ihop', '🙋', ['I', 'hop'], [0, 1]); g3('fhop', '🐸', ['The', 'frog', 'and', 'I', 'hop'], [0, 1, 3]); g3('rhop', '🐇', ['The', 'rabbit', 'and', 'I', 'hop'], [0, 1, 3])
# ---------- game 4: The Trampoline. Two words need a capital letter: C ----------
def g4(id, em, W, C):
    s = ' '.join(W) + '.'; g = ' '.join('I' if w == 'i' else cap(w) if not i else w for i, w in enumerate(W)) + '.'; line('s_' + id, 't', g); X = {}
    for i, w in enumerate(W):
        if i not in C: X[i] = line('x4_' + w, 't', '%s is not the first word. Here it needs a small %s!' % (cap(w), w[0]))
    D['G4'].append(dict(id=id, vt=em + ' ' + g, tag='d', ro=[g, s, g.replace(' I ', ' i ')], ra=g, q=s, W=W, C=C, s='s_' + id, X=X))
line('q4', 't', 'Two words need a capital letter! Which words?'); line('q4b', 't', 'One more word needs a capital letter!')
g4('sing', '🐱', ['the', 'cat', 'and', 'i', 'sing'], [0, 3]); g4('jump', '🙋', ['now', 'i', 'jump'], [0, 1]); g4('dance', '🐻', ['the', 'bear', 'and', 'i', 'dance'], [0, 3])
# ---------- the free part: a friend + what the two do ----------
AN = ['cat', 'duck', 'dog', 'bear']; DO = ['jump', 'dance', 'sing']; F = {}
for a in AN:
    for v in DO: F[line('f_%s_%s' % (a, v), 't', 'The %s and I %s!' % (a, v))] = 'The %s and I %s!' % (a, v)
D['FREE'] = dict(an=AN, do=DO, S=F)
for k, t in [
    ('who', 'Who are you? Tap your picture!'),
    ('i1', 'Tonight is the big show! But look, nothing is ready! Let us help!'),
    ('i2', 'The show needs a tent! But the tent lies flat on the grass!'),
    ('i3', 'The lamps are in this box, and the box must go over the stream! Watch out! Some stones are not stones!'),
    ('i4', 'It is evening! The lamps hang up high. Who can fly that high?'),
    ('fin1', 'The curtain, the drum and the hoop are ready!'), ('fin2', 'The big tent is up!'), ('fin3', 'The box with the lamps is here!'), ('fin4', 'Everything is ready! The show begins!'),
    ('free', 'And now it is your show! Tap a friend!'), ('fdo', 'What do you two do?'),
    ('g1', 'What a show! Now sing and dance with us!'),
    ('tz1', 'Look at the old card on the tree! Tap it!'), ('z_sign', 'The big dog signs the card with its paw! Now everybody knows who says I!'),
    ('z_own', 'And this card is for you!'), ('z_next', 'The next morning, there are strange tracks in the sand! They go down to the beach. Who was here?')]: line(k, 't', t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|noun|verb|adjective|achoo|big letter|always|only|I is)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
