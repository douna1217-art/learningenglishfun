# Items and voice lines of the four games of "Who Needs So Many Socks?" (why asks for a reason, how asks about the way to do something; Kindergarten, L.K.1.d).
# 6 questions with why, 6 with how; in every round one reason, one way, one thing that has nothing to do with it. "because" is never said.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
NM = dict(door=('🚪', 'the open door'), blanket=('🟥', 'a blanket'), apple=('🍎', 'an apple'), snowball=('⚪', 'a snowball'), kite=('🪁', 'a kite'), bucket=('🪣', 'the bucket'), towel=('🟦', 'a towel'), drum=('🥁', 'a drum'), dogs=('🐕', 'the dogs'), log=('🪵', 'a log'), cup=('☕', 'a cup'), lamp=('🏮', 'a lamp'), hat=('🧢', 'a hat'), tunnel=('🕳️', 'the dark tunnel'), hole=('🕳️', 'a hole'), paddle=('🛶', 'a paddle'), bee=('🐝', 'a bee'), ice=('🧊', 'ice'), book=('📖', 'a book'), sponge=('🧽', 'a sponge'), mud=('🟤', 'mud'), shoe=('👟', 'a shoe'), ladder=('🪜', 'a ladder'), snow=('❄️', 'snow'), bird=('🐦', 'a little bird'), cake=('🎂', 'a cake'), neck=('🦒', 'the long neck'), heater=('♨️', 'the broken heater'), ball=('🏐', 'a ball'))
RW = 'The word why, asks for a reason.'; RH = 'The word how, asks about the way to do something.'; T3 = lambda w: ' '.join(NM[w])
def item(g, id, k, w, q, yes, A, X):
    assert set(A) == {w} | set(X) and len(A) == 3; line('q%d_%s' % (g, id), 't', q); line('a%d_%s' % (g, id), 't', yes)
    for x, t in X.items(): line('x%d_%s_%s' % (g, id, x), 't', t + ' ' + (RW if k == 'why' else RH))
    D['G%d' % g].append(dict(id=id, k=k, vt=NM[w][0] + ' ' + yes, tag='abcd'[g - 1], q=q, ro=[T3(x) for x in A], ra=T3(w), A=A, w=w, s='q%d_%s' % (g, id), X={x: 'x%d_%s_%s' % (g, id, x) for x in X}))
item(1, 'cold', 'why', 'door', 'Why is Bear cold?', 'The door is open!', ['door', 'blanket', 'apple'], dict(blanket='A blanket is a way to get warm.', apple='An apple does not make Bear cold.'))
item(1, 'warm', 'how', 'blanket', 'How does Bear get warm?', 'With a blanket!', ['snowball', 'blanket', 'kite'], dict(snowball='Brrr! A snowball is a reason to be cold.', kite='A kite does not make Bear warm.'))
item(1, 'wet', 'why', 'bucket', 'Why is the floor wet?', 'The bucket fell over!', ['drum', 'towel', 'bucket'], dict(towel='A towel is a way to dry the floor.', drum='A drum does not make the floor wet.'))
item(2, 'hill', 'how', 'dogs', 'How does the sledge get up the hill?', 'With the dogs!', ['dogs', 'cup', 'log'], dict(log='A log is a reason to stop.', cup='A cup does not pull a sledge.'))
item(2, 'stop', 'why', 'log', 'Why does the sledge stop?', 'A log is on the road!', ['lamp', 'hat', 'log'], dict(lamp='A lamp is a way to see at night.', hat='A hat does not stop a sledge.'))
item(2, 'tunnel', 'how', 'lamp', 'How do we see in the tunnel?', 'With a lamp!', ['apple', 'lamp', 'tunnel'], dict(tunnel='The tunnel is dark. That is a reason for a lamp.', apple='An apple gives no light.'))
item(3, 'boat', 'why', 'hole', 'Why is the boat full of water?', 'The boat has a hole!', ['paddle', 'kite', 'hole'], dict(paddle='A paddle is a way to move the boat.', kite='A kite does not make a boat wet.'))
item(3, 'nose', 'why', 'bee', "Why is Bear's nose, so big?", "A bee stung Bear's nose!", ['bee', 'book', 'ice'], dict(ice='Ice is a way to help the nose.', book='A book does not make a nose big.'))
item(3, 'car', 'how', 'sponge', 'How does the car get clean?', 'With a sponge!', ['shoe', 'sponge', 'mud'], dict(mud='Mud is the reason the car is dirty.', shoe='A shoe does not clean a car.'))
item(4, 'scarf', 'how', 'ladder', 'How do we put on the scarf?', 'With a ladder!', ['drum', 'snow', 'ladder'], dict(snow='Snow is a reason to wear a scarf.', drum='A drum is too low.'))
item(4, 'laugh', 'why', 'bird', 'Why does Giraffe laugh?', 'A little bird tickles its nose!', ['cake', 'bird', 'ladder'], dict(ladder='A ladder is a way to go up.', cake='A cake does not tickle.'))
item(4, 'socks', 'how', 'neck', 'How do the socks go back up?', 'With a long neck!', ['heater', 'ball', 'neck'], dict(heater='The broken heater is the reason Giraffe took the socks.', ball='A ball does not hang up socks.'))
al4 = [x for g in range(1, 5) for x in D['G%d' % g]]; assert [x['k'] for x in al4] == 'why how why how why how why why how how why how'.split(); print('places', [x['A'].index(x['w']) for x in al4])
for k, sp, t in [
    ('i1', 't', "Bear has the wool. But Bear's house is so cold! Help Bear. Listen, and tap!"),
    ('i2', 't', 'The wool goes to Giraffe. Drive the sledge! Listen, and tap!'),
    ('i3', 't', 'This machine knits a scarf from stories! Every story needs one picture. Listen, and tap!'),
    ('i4', 't', 'Giraffe waits in the snow. Help Giraffe! Listen, and tap!'),
    ('fin1', 't', 'The house is warm and dry! Bear gives us a big basket of wool!'), ('fin2', 't', "Out of the tunnel! There is Giraffe's house!"), ('fin3', 't', 'The scarf is ready! It is so long and so warm!'),
    ('fin4', 't', 'All the socks are back! Now Bear repairs the heater. Look, the chimney smokes! Giraffe is warm!'),
    ('f1', 't', 'Put the wool on the sledge! Off to Giraffe!'), ('f2', 't', 'Now we need a scarf. Here is the knitting machine!'), ('f3', 't', 'The scarf is so long! Carry it to Giraffe!'),
    ('free', 't', 'Now make your own scarf! Tap a friend! Tap the big yellow sign to sing!'),
    ('g1', 't', "Come in! Dance in your socks in Giraffe's warm house!"), ('n_gir', 'o', 'Thank you, friends!'),
    ('tz1', 't', 'Great job! You can ask with why and how! The socks are back. But they are so thick! Tap the socks!'), ('z_ap', 't', 'An apple!'), ('z_all', 'o', 'Thank you! The apples are for you!')]: line(k, sp, t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|because|are you|how many|how old|whose|which)\b", re.I); hit = [t for t in al if bad.search(t)]; assert not hit, hit
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
