# Items and voice lines of the four games of "What Is That?" (this, that, these, those, Grade 1, L.1.1.h).
# The games only practise. A wrong pair (one word for one with more than one thing, or the other way round) is never spoken and never written, not in the review cards either.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
TAG = {'this': 'a', 'that': 'a', 'these': 'b', 'those': 'b'}
MEAN = {'this': 'This means: one, near the captain!', 'that': 'That means: one, far away!', 'these': 'These means: more than one, near the captain!', 'those': 'Those means: more than one, far away!'}
MZH = {'this': 'this：一个，在船长身边！', 'that': 'that：一个，在远处！', 'these': 'these：不止一个，在船长身边！', 'those': 'those：不止一个，在远处！'}
pair = lambda w: ['this', 'that'] if w in ('this', 'that') else ['these', 'those']
# game 1: Bolt's long arm; [name, how many, far?] the first one is right
for i, w, noun, s, a, b, C, rq in [
    ('umb', 'that', 'umbrella', 'It rains! One umbrella is broken!', 'Bring me ', '!', [['umbrella', 1, 1], ['umbrella', 2, 1], ['umbrella', 1, 0]], 'The umbrella is far away. Bring me \u2610 umbrella!'),
    ('cake', 'this', 'cake', 'The baby is hungry!', 'Give the baby ', '!', [['cake', 1, 0], ['cake', 1, 1]], 'The cake is near me. Give the baby \u2610 cake!'),
    ('boots', 'those', 'boots', 'Oh no! Wet feet! And look, a crab!', 'Bring me ', '!', [['boot', 2, 1], ['boot', 1, 1], ['boot', 2, 0]], 'The two boots are far away. Bring me \u2610 boots!'),
    ('bkt', 'these', 'buckets', 'Oh no! Water in the boat!', 'Give Bolt ', '!', [['bucket', 2, 0], ['bucket', 1, 0], ['bucket', 2, 1]], 'The two buckets are near me. Give Bolt \u2610 buckets!')]:
    t = a + w + ' ' + noun + b; line('s1_' + i, 't', s); line('q1_' + i, 't', t); line('a1_' + i, 't', '%s %s!' % (w.capitalize(), noun)); ex('e1_' + i, 'The captain says: %s %s. %s' % (w, noun, MEAN[w]), '船长说的是 %s %s。%s' % (w, noun, MZH[w]))
    D['G1'].append(dict(id=i, w=w, s=s, t=t, C=C, tag=TAG[w], q=rq, ro=pair(w), ra=w, vt=t))
# game 2: the flying camera; the word sends the camera
for i, s, t, ans, O, e, z, rq, ro in [
    ('frog', 'A frog!', 'Look at this frog!', 'this', ['this', 'that'], 'The frog sits on the hand of the captain. One, near: this frog!', '青蛙坐在船长手上：一个，近，所以说 this frog！', 'The frog sits on my hand. Look at \u2610 frog!', None),
    ('whale', 'A whale!', 'Look at that whale!', 'that', ['that', 'this'], 'The whale swims far away from the captain. One, far: that whale!', '鲸鱼离船长很远：一个，远，所以说 that whale！', 'The whale swims far away. Look at \u2610 whale!', None),
    ('goats', 'Three goats!', 'Look at those goats!', 'those goats', ['those goats', 'that goat'], 'Three goats on the hill. More than one, far: those goats!', '山上有三只山羊：不止一个，远，所以说 those goats！', 'Three goats play on a hill far away. Look at \u2610 goats!', ['these', 'those']),
    ('flowers', 'Three flowers!', 'Look at these flowers!', 'these flowers', ['these flowers', 'this flower'], 'Three flowers in the hand of the captain. More than one, near: these flowers!', '船长手里有三朵花：不止一个，近，所以说 these flowers！', 'I hold three flowers in my hand. Look at \u2610 flowers!', ['these', 'those'])]:
    line('s2_' + i, 't', s); line('a2_' + i, 't', t); ex('e2_' + i, e, z); w = ans.split()[0]
    G['q2_' + i] = ['Look at', i + '!'] if i in ('frog', 'whale') else ['Look at', '']
    D['G2'].append(dict(id=i, s=s, t=t, opts=O, ans=ans, tag=TAG[w], q=rq, ro=ro or ['this', 'that'], ra=w, vt=t))
# game 3: who is calling? th the thing, on the hill h; a the hill of the one who speaks (0 captain, 1 ostrich)
for i, t, th, h, a, w, e, z, rq in [
    ('cake', 'I want that cake!', 'cake', 1, 0, 'that', 'We hear: that cake. That means: the cake is far from the speaker!', '听到的是 that cake：蛋糕离说话的人很远！', 'The cake is on the other hill. I want \u2610 cake!'),
    ('drum', 'Take this drum!', 'drum', 1, 1, 'this', 'We hear: this drum. This means: the drum is near the speaker!', '听到的是 this drum：鼓就在说话的人身边！', 'The drum is right here, near me. Take \u2610 drum!'),
    ('bln', 'I want those balloons!', 'balloons', 0, 1, 'those', 'We hear: those balloons. Those means: the balloons are far from the speaker!', '听到的是 those balloons：气球离说话的人很远！', 'The balloons are on the other hill. I want \u2610 balloons!'),
    ('app', 'Take these apples!', 'apples', 0, 0, 'these', 'We hear: these apples. These means: the apples are near the speaker!', '听到的是 these apples：苹果就在说话的人身边！', 'The apples are right here, near me. Take \u2610 apples!')]:
    line('q3_' + i, 't', t); ex('e3_' + i, e, z); D['G3'].append(dict(id=i, th=th, h=h, a=a, t=t, ph='%s %s!' % (w.capitalize(), th), tag=TAG[w], q=rq, ro=pair(w), ra=w, vt=t))
# game 4: light the way home; four words, four switches
G['q4_1'] = ['Turn on', 'lamp!']; G['q4_3'] = ['Turn on', 'lamps!']
for w, e, z, rq in [
    ('that', 'The ladybug needs one lamp, far from the captain: that lamp!', '小瓢虫要的是一盏灯，离船长很远：that lamp！', 'One lamp stands far away. Turn on \u2610 lamp!'),
    ('these', 'The ladybug needs more than one lamp, near the captain: these lamps!', '小瓢虫要的不止一盏灯，就在船长身边：these lamps！', 'Three lamps stand near me. Turn on \u2610 lamps!'),
    ('this', 'The ladybug needs one lamp, near the captain: this lamp!', '小瓢虫要的是一盏灯，就在船长身边：this lamp！', 'One lamp stands near me. Turn on \u2610 lamp!'),
    ('those', 'The ladybug needs more than one lamp, far from the captain: those lamps!', '小瓢虫要的不止一盏灯，离船长很远：those lamps！', 'Three lamps stand far away. Turn on \u2610 lamps!')]:
    n = 'lamps' if TAG[w] == 'b' else 'lamp'; t = 'Turn on %s %s!' % (w, n); line('a4_' + w, 't', t); ex('e4_' + w, e, z)
    D['G4'].append(dict(id=w, n=3 if n == 'lamps' else 1, t=t, opts=['this', 'that', 'these', 'those'], ans=w, tag=TAG[w], q=rq, ro=pair(w), ra=w, vt=t))
NM = ['Dot', 'Berry', 'Button']
for k, sp, t in [
    ('i1', 't', 'The boat must go, but the captain needs help! Listen to the captain, and tap the thing. The long arm of Bolt brings it!'),
    ('i2', 't', 'We make photos for the family of the ladybug! Tap the word. The word sends the camera!'),
    ('i3', 't', 'Two friends stand in the fog! Somebody calls! Who says it? Listen, and tap the cloud!'),
    ('fin1', 't', 'The boat is dry! Off we go!'), ('fin2', 't', 'What a lot of photos!'), ('fin3', 't', 'The fog is gone! Now we see the way!'), ('fin4', 't', 'Look! The island! The family is there!'),
    ('f1', 't', 'The boat sails out to sea!'), ('f2', 't', 'The boat sails into the fog!'), ('f3', 't', 'Night comes. The boat sails to the island!'),
    ('g1', 't', 'The photo party! The family looks at the photos!'), ('g2', 't', 'Now you have the telescope! Where do you look?'),
    ('v_sea', 't', 'Look! Mo rides on the whale!'), ('v_moon', 't', 'Look! Three owls fly past the moon!'), ('v_light', 't', 'Look! The king dances on the lighthouse!'),
    ('g8', 't', 'Now we sing and dance!'),
    ('tz1', 't', 'The friends play hide and seek. One friend is missing!'), ('tz2', 't', 'Where is Mo?')]: line(k, sp, t)
for n in range(3): line('i4_%d' % n, 't', 'It is night. %s flies home! Which lamps do we need? Tap the word, and the lamps shine!' % NM[n]); line('h_%d' % n, 't', '%s is home! Thank you!' % NM[n])
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|this is|these are|this one|that one)\b", re.I); al = [t for _, _, t in L] + [x[1] for x in D['X'].values()] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]]
assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
N1, N2 = 'umbrella cake boot bucket frog whale goat flower drum balloon apple lamp'.split(), 'cakes boots buckets goats flowers balloons apples lamps umbrellas'.split()
wrong = re.compile(r'\b(this|that) (%s)\b|\b(these|those) (%s)\b' % ('|'.join(N2), '|'.join(N1)), re.I); assert not [t for t in al if wrong.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
