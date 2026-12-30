# Items and voice lines of the four games of "The Box That Walks" (in = inside something, out of = from inside; Kindergarten, L.K.1.e).
# 6 answers with in, 6 with out of; in every round only in or out decides. "The cat is out!" and into are never said.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
RI = 'The word in tells where: inside something.'; RO = 'The words out of tell: from inside.'
# k: in | out; A = what can be tapped, w = the right one; X: what is said after a wrong pick; ro: the texts of the choices for Smart Review
def item(g, id, k, w, q, yes, em, A, X, R):
    assert set(A) == {w} | set(X) == set(R); line('q%d_%s' % (g, id), 't', q); line('a%d_%s' % (g, id), 't', yes)
    for x, t in X.items(): line('x%d_%s_%s' % (g, id, x), 't', t + ' ' + (RI if k == 'in' else RO))
    D['G%d' % g].append(dict(id=id, k=k, vt=em + ' ' + yes, tag='abcd'[g - 1], q=q, ro=[R[x] for x in A], ra=R[w], A=A, w=w, s='q%d_%s' % (g, id), X={x: 'x%d_%s_%s' % (g, id, x) for x in X}))
item(1, 'robot', 'out', 'up', 'The robot comes out of the box!', 'The robot is out of the box!', '🤖', ['in', 'up', 'other'], {'in': 'The robot is still in the box.', 'other': 'Now the robot is in the bucket.'}, {'in': '📦 in the box', 'up': '⬆️ out of the box', 'other': '🪣 in the bucket'})
item(1, 'teddy', 'out', 'up', 'The teddy comes out of the bag!', 'The teddy is out of the bag!', '🧸', ['up', 'other', 'in'], {'in': 'The teddy is still in the bag.', 'other': 'Now the teddy is in the pot.'}, {'in': '👜 in the bag', 'up': '⬆️ out of the bag', 'other': '🪴 in the pot'})
item(1, 'ball', 'in', 'in', 'The ball goes in the basket!', 'The ball is in the basket!', '🏐', ['up', 'by', 'in'], {'up': 'The ball hangs on the crane.', 'by': 'The ball lies on the floor.'}, {'in': '🧺 in the basket', 'up': '🏗️ on the crane', 'by': '🟫 on the floor'})
G2 = lambda w, v: '%s gets %s the elevator!' % (w.title(), 'in' if v == 'in' else 'out of')
def lift(id, k, w, A, em): item(2, id, k, w, 'Who gets %s the elevator?' % ('in' if k == 'in' else 'out of'), G2(w, k), em[w], A, {x: G2(x, 'out' if k == 'in' else 'in').replace('!', '.') for x in A if x != w}, {x: em[x] + ' ' + x.title() for x in A})
lift('ground', 'in', 'bear', ['cat', 'bear', 'dog'], dict(bear='🐻', cat='🐱', dog='🐶'))
lift('one', 'out', 'bear', ['bear', 'frog', 'penguin'], dict(bear='🐻', frog='🐸', penguin='🐧'))
lift('two', 'in', 'rabbit', ['frog', 'penguin', 'rabbit'], dict(rabbit='🐰', frog='🐸', penguin='🐧'))
def pho(id, k, name, th, em):
    I, O = 'in the ' + th, 'out of the ' + th; w = 'in' if k == 'in' else 'out'; z = 'out' if w == 'in' else 'in'
    item(3, id, k, w, 'Take a photo: %s is %s!' % (name, I if w == 'in' else O), '%s is %s!' % (name, I if w == 'in' else O), em, ['in', 'out'], {z: 'Oops! %s is still %s.' % (name, I if z == 'in' else O)}, {'in': em + ' ' + I, 'out': em + ' ' + O})
pho('duck', 'out', 'Duck', 'bathtub', '🦆'); pho('mouse', 'out', 'Mouse', 'teacup', '🐭'); pho('monkey', 'in', 'Monkey', 'flowerpot', '🐵')
EM = dict(monkey='🐵', duck='🦆', mouse='🐭')
def wbx(id, k, w, A): item(4, id, k, w, 'Who is in a box?' if k == 'in' else 'Who is out of the box?', '%s is %s!' % (w.title(), 'in a box' if k == 'in' else 'out of the box'), EM[w], A, {x: '%s is %s.' % (x.title(), 'out of the box' if k == 'in' else 'in a box') for x in A if x != w}, {x: EM[x] + ' ' + x.title() for x in A})
wbx('one', 'in', 'duck', ['monkey', 'duck', 'mouse']); wbx('two', 'in', 'mouse', ['duck', 'monkey', 'mouse']); wbx('three', 'out', 'monkey', ['monkey', 'mouse', 'duck'])
al4 = [x for g in range(1, 5) for x in D['G%d' % g]]; assert [x['k'] for x in al4] == 'out out in in out in out out in in in out'.split(); print('places', [x['A'].index(x['w']) for x in al4])
for k, sp, t in [
    ('i1', 't', 'The new toys are here! Drive the big crane! Listen, and press the picture!'),
    ('i2', 't', 'This is the shop elevator. All the friends want to help! Listen, and tap the friend!'),
    ('i3', 't', 'The shop window needs three photos! Listen, and tap the camera at the right moment!'),
    ('i4', 't', 'The friends bring the last toys. Look, the boxes walk! Listen, and tap!'),
    ('fin1', 't', 'Good work! Look, the teddy has a key!'), ('fin2', 't', 'Rabbit is at the top! And here is a camera!'), ('fin3', 't', 'Three photos for the shop window! But look at this photo!'),
    ('fin4', 't', 'All the toys are here! The shop is ready!'),
    ('f1', 't', 'It is the key for the elevator! Now the elevator works!'), ('f2', 't', 'A camera! Now we take photos for the shop window!'), ('f3', 't', 'Three boxes walk away! Catch them!'),
    ('free', 't', 'Now play with the big box! Tap a friend! Tap the big yellow sign to sing!'),
    ('g1', 't', 'Tomorrow the toy shop opens. Now we dance, in the box, and out of the box!'), ('n_rab', 'o', 'Thank you, friends!'),
    ('tz1', 't', 'Great job! The next morning, the children wait at the door. But where is Rabbit?'), ('tz2', 't', 'Rabbit is not in the elevator!'), ('tz3', 't', 'Rabbit is not in the flowerpot!'), ('tz4', 't', 'What is in the box? Tap the box!'),
    ('z_out', 't', 'Rabbit is out of the box! The shop is open!'), ('z_in', 't', 'Rabbit is in the box!')]: line(k, sp, t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|into|which|is out!|look out|find out|in the evening|in the dark|in bed)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
