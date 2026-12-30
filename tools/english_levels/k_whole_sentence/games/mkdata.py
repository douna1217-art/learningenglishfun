# Items and voice lines of the four games of "The Wrong Book" (a sentence = who + does what; Kindergarten, L.K.1.f).
# A wrong part is wrong by its kind, or by one of the two parts of the sentence that is heard. No hint before the pick; one short explanation after a wrong pick.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'FREE': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def item(g, id, yes, em, A, w, R, **o):   # A the choices from left to right, w the right one, R what the parents' list shows
    assert w in A and set(R) == set(A); line('a%d_%s' % (g, id), 't', yes)
    D['G%d' % g].append(dict(id=id, vt=em + ' ' + yes, tag='abcd'[g - 1], ro=[R[x] for x in A], ra=R[w], A=A, w=w, **o))
WHO = dict(bear='Bear', frog='Frog', rabbit='Rabbit', monkey='Monkey'); EM = dict(bear='🐻', frog='🐸', rabbit='🐰', monkey='🐵')
JOB = dict(nails='brings the nails', ladder='climbs the ladder', wall='builds the wall', wood='carries the wood', hole='digs a hole')
# ---------- game 1: Kite Post. have = the part on the kite; three white rolls float past, each says its part (p_...) ----------
for k, v in WHO.items(): line('h_' + k, 't', v + (',' if k == 'frog' else '...')); line('p_' + k, 't', v + '!')
for k, v in JOB.items(): line('p_' + k, 't', v + '!')
line('miss1', 't', 'Catch the missing part!')
def g1(id, who, job, have, A):
    w = job if have == 'who' else who; yes = '%s %s!' % (WHO[who], JOB[job]); X = {}
    for x in A:
        if x != w: X[x] = line('x1_' + id, 't', 'Two friends, but no job! What does %s do?' % WHO[who] if have == 'who' else 'Two jobs, but no friend! Who %s?' % JOB[job])
    item(1, id, yes, EM[who], A, w, {x: ('👤 ' + WHO[x] if x in WHO else '🔨 ' + JOB[x]) for x in A}, q=(WHO[who] + ' ...' if have == 'who' else '... ' + JOB[job] + '!'), have=have, who=who, job=job, h='h_' + who if have == 'who' else 'p_' + job, X=X)
g1('frog', 'frog', 'nails', 'who', ['monkey', 'nails', 'rabbit'])
g1('monkey', 'monkey', 'ladder', 'job', ['wood', 'hole', 'monkey'])
g1('rabbit', 'rabbit', 'wall', 'who', ['wall', 'bear', 'frog'])
# ---------- game 2: The Two Wires. miss = who / job / none; noise = where the crackle stands (a sound effect, never said) ----------
R2 = dict(who='🙂 who', job='🔨 does what', none='🔔 all there')
def g2(id, who, v, miss):
    say = v + '!' if miss == 'who' else WHO[who] + '...' if miss == 'job' else '%s %s!' % (WHO[who], v); c = 'c2_' + id if miss != 'job' else 'h_' + who
    if miss != 'job': line(c, 't', say)
    why = {'who': 'We hear the job: %s. But who? Tap the face!' % v, 'job': 'We hear who: %s. But what does %s do? Tap the hand!' % (WHO[who], WHO[who]), 'none': 'We hear who: %s. We hear the job: %s. All there! Tap the bell!' % (WHO[who], v)}[miss]
    item(2, id, '%s %s!' % (WHO[who], v), EM[who], ['who', 'job', 'none'], miss, R2, q={'who': '... ' + v + '!', 'job': WHO[who] + ' ...', 'none': say}[miss], who=who, job=id, c=c, noise={'who': 'before', 'job': 'after', 'none': ''}[miss], X={x: line('x2_' + id, 't', why) for x in R2 if x != miss})
g2('rope', 'bear', 'pulls the rope', 'who'); g2('key', 'rabbit', 'finds the key', 'none'); g2('door', 'frog', 'carries the door', 'job')
# ---------- game 3: The Spyglass. Three photos on the washing line: the right one, the same friend with another action, the same job with another friend ----------
def g3(id, who, v, other, ov, A, why):
    q = '%s %s!' % (WHO[who], v); line('q3_' + id, 't', q); P = {'ok': [who, id], 'act': [who, ov], 'who': [other, id]}
    X = {'act': line('x3_%s_act' % id, 't', 'Here %s %s. We need a different job!' % (WHO[who], ov)), 'who': line('x3_%s_who' % id, 't', 'Here %s %s. We need a different friend!' % (WHO[other], v))}
    item(3, id, q, EM[who], A, 'ok', {'ok': '%s %s' % (WHO[who], v), 'act': '%s %s' % (WHO[who], ov), 'who': '%s %s' % (WHO[other], v)}, q=q, s='q3_' + id, P=P, X=X)
g3('paint', 'frog', 'paints the door', 'bear', 'sleeps', ['ok', 'act', 'who'], 0)
g3('lamp', 'monkey', 'hangs the lamp', 'rabbit', 'jumps', ['who', 'act', 'ok'], 0)
g3('floor', 'rabbit', 'sweeps the floor', 'frog', 'sings', ['who', 'ok', 'act'], 0)
# ---------- game 4: The Basket Lift. All nine pairs are said and played ----------
J4 = dict(window='opens the window', cake='brings the cake', flag='hangs the flag'); F4 = ['monkey', 'frog', 'rabbit']; FL = ['flag', 'window', 'cake']  # floors from the top
for f in F4:
    for j, v in J4.items(): line('s4_%s_%s' % (f, j), 't', '%s %s!' % (WHO[f], v))
line('plan4', 't', 'A sentence! But the plan says:')
for f, j in (('monkey', 'window'), ('frog', 'cake'), ('rabbit', 'flag')):
    q = '%s %s!' % (WHO[f], J4[j]); A = [a + '_' + b for a in F4 for b in FL]
    D['G4'].append(dict(id=j, vt=EM[f] + ' ' + q, tag='d', ro=[q] + ['%s %s!' % (WHO[a], J4[b]) for a, b in ((f, FL[(FL.index(j) + 1) % 3]), (F4[(F4.index(f) + 1) % 3], j))], ra=q, q=q, s='s4_%s_%s' % (f, j), who=f, job=j, F=F4, J=FL))
# ---------- the free part: any who + any job; every sentence is spoken in one breath ----------
JF = dict(lamp='hangs the lamp', sing='sings a song', cake='brings the cake', sleep='sleeps', jump='jumps', sweep='sweeps the floor')
for f in WHO:
    for j, v in JF.items(): line('f_%s_%s' % (f, j), 't', ('%s %s.' if f == 'bear' and j == 'sleep' else '%s %s!') % (WHO[f], v))
D['FREE'] = dict(who=list(WHO), job=list(JF))
for k, t in [
    ('i1', 'A windy morning! The plan flies to the tree by kite. Listen, and catch the missing part!'),
    ('i2', 'The friends call! What is missing? Who? Tap the face! Does what? Tap the hand! All there? Tap the bell!'),
    ('i3', 'It is evening. Monkey has photos of the day. Listen, and find the right photo with the spyglass!'),
    ('i4', 'The party is near! Listen, and send the right friend to the right floor!'),
    ('fin1', 'Look out of the window! The wall stands!'), ('fin2', 'Now the house has a roof, a door and a key!'), ('fin3', 'Fresh paint, a lamp and a clean floor!'), ('fin4', 'The tree house is ready!'),
    ('m4_who', 'First, tap a friend!'), ('m4_job', 'Now tap a floor!'),
    ('free', 'Now you make the plan! Tap the head, and a new friend comes. Tap the body, and a new job comes!'),
    ('g1', 'The party starts! Sing and dance with us!'),
    ('tz1', 'Duck is well! But the door of the tree house is shut. Tap the key!'), ('z_door', 'Duck opens the door!'), ('z_in', 'Surprise! The house is for Duck!'), ('z_book', 'And here is the other red book: Get well, Duck!'),
    ('z_next', 'The next morning, Monkey takes a photo. It is all fog! What is in the photo?')]: line(k, 't', t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|crackle|noun|verb|achoo)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
