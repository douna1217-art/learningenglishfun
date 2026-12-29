# Items and voice lines of the four games of "Knock, Knock! Who Is It?" (who asks about a person, what asks about a thing; Kindergarten, L.K.1.d).
# 6 questions with who, 6 with what; the choices always differ in kind (a person, a thing). Only game 3 has two choices (the two questions).
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
PP = dict(mia=('Mia', '👧'), ben=('Ben', '👦'), sam=('Sam', '👦'), zoe=('Zoe', '👧'), gpa=('Grandpa', '👴'), gma=('Grandma', '👵'), bak=('baker', '🧑‍🍳'), mal=('mail carrier', '👮'), leo=('Leo', '🧒'))
TT = dict(clock=('clock', '⏰'), chair=('chair', '🪑'), plant=('plant', '🪴'), lamp=('lamp', '💡'), parcel=('parcel', '🎁'), box=('box', '📦'), kite=('kite', '🪁'), drum=('drum', '🥁'), balloons=('balloons', '🎈'))
NM = lambda w: (PP.get(w) or TT[w])[0]; EM = lambda w: (PP.get(w) or TT[w])[1]; per = lambda w: w in PP
the = lambda w: NM(w) if NM(w)[0].isupper() else 'the ' + NM(w)
a_ = lambda w: 'These are ' + NM(w) if w == 'balloons' else 'This is ' + (NM(w) if NM(w)[0].isupper() else ('the ' if per(w) else 'a ') + NM(w))
RW = 'The word who asks about a person.'; RT = 'The word what asks about a thing.'
OWN = dict(gpa='drum', bak='kite', mal='balloons', gma='lamp'); HAS = {v: k for k, v in OWN.items()}
def item(g, w, q, yes, A, why={}):
    k = 'who' if per(w) else 'what'; assert w in A and len(set(A)) == len(A) and {per(x) for x in A} == {True, False}, A
    qk = {1: 'q1_' + k, 2: 'q2_' + k + ('w' if 'window' in q else 'd'), 4: 'q4_' + w}[g]; line(qk, 't', q); line('a%d_%s' % (g, w), 't', yes); X = {}
    for x in A:
        if x == w: continue
        if per(x) != per(w): X[x] = 'x_' + x; line(X[x], 't', '%s, a %s. %s' % (a_(x), 'person' if per(x) else 'thing', RT if per(x) else RW) if x != 'balloons' else 'The balloons are things. ' + RW)
        elif g == 4: o = OWN.get(x) or HAS[x]; p, t = (x, o) if per(x) else (o, x); X[x] = 'o_' + p; line(X[x], 't', '%s has the %s.' % (the(p)[0].upper() + the(p)[1:], NM(t)))
        else: X[x] = 'p_' + x; line(X[x], 't', '%s. %s %s at the %s.' % (a_(x), the(x)[0].upper() + the(x)[1:], 'is', why[x]))
    D['G%d' % g].append(dict(id=w, k=k, vt=EM(w) + ' ' + NM(w), tag='abcd'[g - 1], q=q, ro=[EM(x) + ' ' + NM(x) for x in A], ra=EM(w) + ' ' + NM(w), A=A, w=w, s=qk, X=X))
Q = '%s is under the blanket?'
item(1, 'mia', Q % 'Who', 'It is Mia! A person!', ['clock', 'mia', 'chair']); item(1, 'ben', Q % 'Who', 'It is Ben! A person!', ['chair', 'plant', 'ben']); item(1, 'lamp', Q % 'What', 'It is a lamp! A thing!', ['sam', 'lamp', 'zoe'])
item(2, 'parcel', 'What is at the door?', 'A parcel is at the door! A thing!', ['bak', 'parcel', 'plant'], dict(plant='window')); item(2, 'mal', 'Who is at the door?', 'The mail carrier is at the door! A person!', ['mal', 'box', 'gma'], dict(gma='window')); item(2, 'gma', 'Who is at the window?', 'Grandma is at the window! A person!', ['bak', 'plant', 'gma'], dict(bak='door'))
for w, A in (('kite', ['who', 'what']), ('drum', ['what', 'who']), ('leo', ['what', 'who'])):
    k = 'who' if per(w) else 'what'; D['G3'].append(dict(id=w, k=k, vt=EM(w) + ' ' + k.capitalize() + ' is it?', tag='c', q='Tap the right question: ' + ('somebody knocks at the door' if per(w) else 'a parcel nobody can guess'), ro=['Who is it?', 'What is it?'], ra=k.capitalize() + ' is it?', A=A, w=k, s='q3', X={'who': 'x3_who', 'what': 'x3_what'}))
item(4, 'gpa', 'Who has the drum?', 'Grandpa has the drum!', ['gpa', 'drum', 'bak', 'kite']); item(4, 'kite', 'What does the baker have?', 'The baker has the kite!', ['mal', 'balloons', 'kite', 'bak']); item(4, 'balloons', 'What does the mail carrier have?', 'The mail carrier has the balloons!', ['lamp', 'gma', 'mal', 'balloons'])
al4 = [x for g in range(1, 5) for x in D['G%d' % g]]; assert len(al4) == 12 and [x['k'] for x in al4] == 'who who what what who who what what who who what what'.split(); print('places', [x['A'].index(x['w']) for x in al4])
for k, sp, t in [
    ('i1', 't', 'The truck is dark! The children play hide and seek in there! Listen, and tap!'),
    ('i2', 't', 'Leo paints a poster! Kim looks out and tells Leo on the telephone. Listen, and tap!'),
    ('i3', 't', 'Here is a parcel! Listen to the two questions! Tap the right one!'),
    ('i4', 't', 'Kim and Leo cannot see over the big box! Can you help? Listen, and tap!'),
    ('q3', 't', 'Tap the right question!'), ('k3', 't', 'Knock, knock! Tap the right question!'),
    ('b_who', 't', 'Who is it?'), ('b_what', 't', 'What is it?'),
    ('a3_kite', 't', 'It is a kite!'), ('a3_drum', 't', 'It is a drum!'), ('a3_leo', 'm', 'It is me, Leo!'),
    ('x3_who', 't', 'A parcel does not answer. It is a thing. ' + RW), ('x3_leo', 'm', 'What? But I am a person!'), ('x3_what', 't', RT + ' But a person knocks!'),
    ('fin1', 't', 'Everybody is out! Now we can help!'), ('fin2', 't', 'The poster is ready!'), ('fin3', 't', 'Leo is at the door! Come in, Leo!'), ('fin4', 't', 'And Grandma has the lamp! Now everybody is in the parade!'),
    ('f1', 't', 'Look over the hedge! Two eyes! Hello, Leo!'), ('f2', 't', 'The poster is on the fence. And look! A hand says hello!'), ('f3', 't', 'Kim and Leo are friends! Now the street parade can start!'),
    ('g0', 't', 'The big box rattles! What is it?'), ('free', 't', 'Cups and strings! A telephone for every house! Tap a window! Tap the big yellow sign to sing!'),
    ('h_gma', 'g', 'Hello! It is me, Grandma!'), ('h_bak', 'v', 'Hello! It is me, the baker!'), ('h_mal', 'w', 'Hello! It is me, the mail carrier!'), ('h_gpa', 'h', 'Hello! It is me, Grandpa!'),
    ('g1', 't', 'Sing and dance with Kim and Leo!'), ('n_kim', 'k2', 'Good night, Leo!'), ('n_leo', 'm', 'Good night, Kim!'),
    ('tz1', 't', 'Great job! You can ask with who and what!')]: line(k, sp, t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|where|when|why|how)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
