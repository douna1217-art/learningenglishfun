# Items and voice lines of the four games of "The Shelf That Shakes" (on = on top and touching, off = away from the top, by = next to something, very close; Kindergarten, L.K.1.e).
# 12 answers, 4 for each word: off by off / on by on / by on off / on off by. In every round only the little word decides.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
RU = {'on': 'The word on, tells where: on top, and touching.', 'off': 'The word off, tells: away from the top.', 'by': 'The word by, tells where: next to something, very close.'}
# k: on | off | by; A = what can be tapped, w = the right one; X: what is said after a wrong pick; R: the texts of the choices for Smart Review
def item(g, id, k, w, q, yes, em, A, X, R, sq=None):
    assert set(A) == {w} | set(X) == set(R); line('q%d_%s' % (g, id), 't', sq or q); line('a%d_%s' % (g, id), 't', yes)
    for x, t in X.items(): line('x%d_%s_%s' % (g, id, x), 't', t + ' ' + RU[k])
    D['G%d' % g].append(dict(id=id, k=k, vt=em + ' ' + yes, tag='abcd'[g - 1], q=q, ro=[R[x] for x in A], ra=R[w], A=A, w=w, s='q%d_%s' % (g, id), X={x: 'x%d_%s_%s' % (g, id, x) for x in X}))
# game 1: the same toy three times
item(1, 'duck', 'off', 'off', 'Catch the duck! It rolls off the shelf!', 'The duck rolls off the shelf!', '🦆', ['on', 'off', 'by'], {'on': 'This duck is still on the shelf.', 'by': 'This duck is by the shelf.'}, {'on': '⬆️ on the shelf', 'off': '↘️ off the shelf', 'by': '➡️ by the shelf'})
item(1, 'penguin', 'by', 'by', 'Take the penguin! It is by the shelf!', 'The penguin is by the shelf!', '🐧', ['on', 'off', 'by'], {'on': 'This penguin is on the shelf.', 'off': 'This penguin falls off the shelf.'}, {'on': '⬆️ on the shelf', 'off': '↘️ off the shelf', 'by': '➡️ by the shelf'})
item(1, 'boat', 'off', 'off', 'Catch the boat! It slides off the shelf!', 'The boat slides off the shelf!', '⛵', ['on', 'off', 'by'], {'on': 'This boat is still on the shelf.', 'by': 'This boat is by the shelf.'}, {'on': '⬆️ on the shelf', 'off': '↘️ off the shelf', 'by': '➡️ by the shelf'})
# game 2: far = the third toy on another screen
def find(id, k, th, em):
    z = 'by' if k == 'on' else 'on'
    item(2, id, k, k, 'Find the %s %s the %s!' % (id, k, th), 'The %s is %s the %s!' % (id, k, th), em, ['on', 'by', 'far'], {z: 'This %s is %s the %s.' % (id, z, th), 'far': 'This %s is far away from the %s.' % (id, th)}, {'on': em + ' on the ' + th, 'by': em + ' by the ' + th, 'far': em + ' far away'})
find('teddy', 'on', 'chair', '🧸'); find('car', 'by', 'drum', '🚗'); find('ball', 'on', 'clock', '🏐')
# game 3
def stop(id, k):
    P = {'by': 'by the hill', 'on': 'on the hill', 'in': 'in the hill'}
    item(3, id, k, k, 'Stop %s!' % P[k], 'The train stops %s!' % P[k], '🚂', ['by', 'on', 'in'], {x: 'Now the train is %s.' % P[x] for x in P if x != k}, {x: '🚂 ' + P[x] for x in P})
stop('foot', 'by'); stop('top', 'on')
item(3, 'cow', 'off', 'off', 'Go when the cow is off the track!', 'The cow is off the track!', '🐄', ['on', 'off'], {'on': 'Stop! The cow is still on the track.'}, {'on': '🐄 on the track', 'off': '🐄 off the track'}, 'Go, when the cow is off the track!')
# game 4
item(4, 'ball', 'on', 'on', 'Put the ball on the ramp!', 'The ball is on the ramp!', '🏐', ['by', 'on', 'in'], {'by': 'Now the ball is by the ramp.', 'in': 'Now the ball is in the bucket.'}, {'on': '⬆️ on the ramp', 'by': '➡️ by the ramp', 'in': '🪣 in the bucket'})
item(4, 'car', 'off', 'off', 'Build the road! The car rolls off the table!', 'The car rolls off the table!', '🚗', ['by', 'on', 'off'], {'on': 'The car goes round and round on the table.', 'by': 'The car stops by the lamp.'}, {'on': '🔄 on the table', 'off': '↘️ off the table', 'by': '💡 by the lamp'})
item(4, 'bell', 'by', 'by', 'Put the bell by the box!', 'The bell is by the box!', '🔔', ['on', 'by', 'in'], {'on': 'Now the bell is on the box.', 'in': 'Now the bell is in the box.'}, {'on': '⬆️ on the box', 'by': '➡️ by the box', 'in': '📦 in the box'})
al4 = [x for g in range(1, 5) for x in D['G%d' % g]]; assert [x['k'] for x in al4] == 'off by off on by on by on off on off by'.split()
for k, sp, t in [
    ('i1', 't', 'It is night. The train comes, and the shelf shakes! Help Bear! Listen, and tap the toy!'),
    ('i2', 't', 'The light is out, and the toys are lost! Monkey has a flashlight. Move the light, and tap the toy!'),
    ('i3', 't', 'Bear drives the toy train and brings presents! Listen, and tap the place, or push the train!'),
    ('i4', 't', 'Now the shaking helps us! We build a machine for our station. Listen, and tap!'),
    ('fin1', 't', 'All the toys are safe! Good work, Bear!'), ('fin2', 't', 'Rabbit builds a little fence. Now no toy falls off the shelf!'), ('fin3', 't', 'Look, the big hat fits the cow!'),
    ('fin4', 't', 'The machine works! This is our Toy Station!'),
    ('f1', 't', 'Oh! The lamp swings, and the light goes out! Where are the toys?'), ('f2', 't', 'Good morning! Bear has a toy train, and presents for the friends!'), ('f3', 't', 'The big train shakes the table every day. That is a good idea for a machine!'),
    ('cup', 't', 'Oh, the cup! It is still on the table!'), ('cup3', 't', 'Oh, the cup! It stays!'),
    ('free', 't', 'This is your table! Tap a place, and a toy comes. Then tap the train! Tap the big yellow sign to sing!'),
    ('p_on', 't', 'On the table!'), ('p_by', 't', 'By the table!'), ('p_top', 't', 'On top!'), ('p_off', 't', 'Off the table!'), ('p_all', 't', 'They all stay on the table!'), ('p_no', 't', 'First, put a toy on the table!'),
    ('g1', 't', 'The train stops here, by our Toy Station! Let us dance!'), ('n_dk', 'd', 'Again! Again!'),
    ('tz1', 't', 'Great job! It is night again, and the train comes. Nothing falls off the shelf! But look at the cup! Tap the cup!'),
    ('z_cup', 't', 'The cup falls off the table! Now the cup is on the plate!'), ('z_boat', 't', 'And look! A boat hops off the train!')]: line(k, sp, t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|into|which|under|behind|light is off|turn|look out)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
