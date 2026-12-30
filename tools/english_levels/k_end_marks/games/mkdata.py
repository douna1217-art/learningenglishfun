# Items and voice lines of the four games of "Three Strange Tracks" (end marks; Kindergarten, L.K.2.b).
# The child cannot read: every task is heard. No hint before the pick; one short sentence after a wrong pick. Speaker W = Walrus.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
M = {'.': ('p', 'period'), '?': ('q', 'question mark'), '!': ('e', 'exclamation mark')}
art = lambda k: 'an' if k == '!' else 'a'
NM = [M[k][1] for k in '.?!']
for k in '.?!':
    a, n = M[k]; line('q1_' + a, 't', 'Follow the %ss!' % n); line('n1_' + a, 't', 'These are %ss.' % n); line('y1_' + a, 't', 'Here is the wheel with the %s!' % n)
    line('q2_' + a, 't', 'Make %s %s!' % (art(k), n)); line('n2_' + a, 't', {'.': 'Just a dot. This is a period.', '?': 'A hook and a dot. This is a question mark.', '!': 'A line and a dot. This is an exclamation mark.'}[k]); line('a_' + a, 't', cap := n[0].upper() + n[1:] + '!')
    line('q3_' + a, 't', 'Stop the boat with the %s!' % n); line('n3_' + a, 't', 'This is %s %s.' % (art(k), n))
    line('c_' + a, 'W', cap); line('n4_' + a, 't', {'.': 'It is just a dot.', '?': 'It has a hook and a dot.', '!': 'It has a line and a dot.'}[k])
# ---------- game 1: Tangled Tracks. A = the marks at the three starts, B = the marks at the three ends (left to right) ----------
def g1(k, A, B, w=0): n = M[k][1]; D['G1'].append(dict(id='tr' + M[k][0], k=k, vt='🛞 ' + n, tag='a', ro=['?', '.', '!'], ra=k, q='Follow the %ss! Which track?' % n, A=list(A), B=list(B), w=w))
g1('?', '?.!', '?!.'); g1('.', '!?.', '?.!'); g1('!', '?!.', '!.?', 1)
# ---------- game 2: Shadow Signs. A = who stands where ----------
def g2(k, A, F): n = M[k][1]; D['G2'].append(dict(id='sh' + M[k][0], k=k, vt='💡 ' + n, tag='b', ro=NM, ra=n, q={'.': 'Just a dot', '?': 'A hook and a dot', '!': 'A line and a dot'}[k] + ': what is it?', A=A, F=F))
g2('?', ['penguin', 'frog', 'monkey'], ['elephant', 'mouse']); g2('!', ['penguin', 'frog', 'monkey'], ['duck', 'rabbit']); g2('.', ['monkey', 'frog', 'penguin'], ['teddy', 'dog'])
# ---------- game 3: Stop the Boat. O = the two boats from top to bottom ----------
S = {'.': ['The', 'big', 'dog', 'runs'], '?': ['Where', 'is', 'the', 'cat'], '!': ['The', 'fish', 'and', 'I', 'hop']}; D['S'] = S
txt = {k: ' '.join(S[k]) + k for k in S}
for k in S: line('s_' + M[k][0], 't', txt[k])
line('n3_a', 't', 'This is the start of the sentence.'); line('n3_i', 't', 'This dot is inside a word.')
def g3(k, O): D['G3'].append(dict(id='bo' + M[k][0], k=k, vt='⛵ ' + txt[k], tag='c', ro=['The capital letter', 'The dot of the small i', 'The ' + M[k][1]], ra='The ' + M[k][1], q='%s Which one is the end mark?' % txt[k], O=O))
g3('?', ['.', '?']); g3('!', ['!', '?']); g3('.', ['!', '.'])
# ---------- game 4: The Fair Wakes Up. C = the names Walrus calls, again and again ----------
def g4(k, C): n = M[k][1]; D['G4'].append(dict(id='fa' + M[k][0], k=k, vt='🎡 ' + n, tag='d', ro=NM, ra=n, q='What is the name of the mark %s ?' % k, C=C))
g4('?', ['.', '?', '!']); g4('.', ['?', '!', '.']); g4('!', ['!', '.', '?'])
# ---------- the card ----------
line('s_c1', 't', 'I sing.'); line('s_c2', 't', 'Who is it?'); line('s_c3', 't', 'I jump!')
for k, sp, t in [
    ('who', 't', 'Who are you? Tap your picture!'),
    ('wh', 'W', 'Help! My wheels!'),
    ('i1', 't', 'The three wheels roll away! Now every wheel rolls alone. Let us find them!'),
    ('i2', 't', 'It is getting dark. The boats look for their signs on the big sail!'),
    ('i3', 't', 'The boats are here! Frog stops them with a rope!'),
    ('i4', 't', 'It is evening, but the fair is still dark! Walrus calls the names. Wake up the rides!'),
    ('w2', 'W', 'What is its name?'),
    ('q4', 't', 'What is its name? Pull the switch at the right name!'),
    ('ho', 'W', 'It shines! Thank you!'),
    ('fin1', 't', 'Three wheels! The tricycle rides again. It brings the lamp and the sail to the beach!'),
    ('fin2', 't', 'Good work! Now all the boats come to the pier!'), ('fin3', 't', 'All the friends are here! Now they go to the fair!'), ('fin4', 't', 'The fair is awake! Look at all the lights!'),
    ('free', 't', 'And this is your beach! Take a wheel and draw in the sand!'),
    ('gr1', 't', 'Now all the friends look at you! This card is for you!'), ('gr2', 't', 'Your card needs three end marks! Tap them!'), ('gr3', 't', 'Hooray! You finished Kindergarten!'),
    ('g1', 't', 'Now sing and dance with us!'),
    ('tz1', 't', 'This is your card! Tap it!'), ('z_own', 't', 'And this is your own beach!'), ('z_next', 't', 'The three tracks go on and on, up to the gate of a little town. Look! The gate opens! Who lives there?')]: line(k, sp, t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|noun|verb|adjective|achoo|big letter|always|only|I is)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
