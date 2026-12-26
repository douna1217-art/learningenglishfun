# Items and voice lines of the four games of "What Is Under the Cloth?" (a, an, the, Grade 1, L.1.1.h).
# The games only practise. No adjective between a / an / the and the noun; a wrong pair is never spoken and never written, not in the review cards either.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
AN = {'apple', 'egg', 'orange', 'umbrella', 'ant', 'octopus', 'ostrich', 'elephant'}
art = lambda w: 'an' if w in AN else 'a'
def snd(k, w): # the reason: cause and result
    v = w in AN; ex(k, '%s begins with a %s sound, so we say %s %s!' % (w.capitalize(), 'vowel' if v else 'consonant', art(w), w), '%s 的开头是%s，所以说 %s %s！' % (w, '元音' if v else '辅音', art(w), w))
# game 1: three things, one swap; the seller calls "I have an ...!"
for i, O in [('app', ['apple', 'ball', 'drum']), ('kit', ['kite', 'orange', 'egg']), ('umb', ['umbrella', 'hat', 'cup']), ('ost', ['ostrich', 'ball', 'map'])]:
    w = O[0]; line('a1_' + w, 't', '%s %s!' % (art(w).capitalize(), w))
    for x in O:
        if x != 'ostrich': line('n_' + x, 't', x.capitalize() + '!')
        if x != w: snd('e1_' + x, x)
    D['G1'].append(dict(id=i, art=art(w), opts=O, ans=w, tag='a', q='Which word fits before \u201c%s\u201d?' % w, ro=['a', 'an'], ra=art(w), vt='%s %s!' % (art(w).capitalize(), w)))
G['q1_an'] = ['I have an', '']; G['q1_a'] = ['I have a', '']
# game 2: the sled; a or an before the thing behind the gap
for w in ['ant', 'map', 'octopus', 'bell']:
    G['q2_' + w] = ['', w + '!']; line('a2_' + w, 't', '%s %s!' % (art(w).capitalize(), w)); snd('e2_' + w, w)
    D['G2'].append(dict(id=w, opts=['a', 'an'], ans=art(w), tag='b', q='\u2610 ' + w + '!', ro=['A', 'An'], ra=art(w).capitalize(), vt='%s %s!' % (art(w).capitalize(), w)))
# game 3: the claw machine; any box, or the box we know
for i, th, who, s, q, a, e, z, rq in [
    ('any', 'box', '', '', 'Get a box!', 'A box!', '', '', 'Many boxes! Every box is good. Get \u2610 box!'),
    ('box', 'box', 'cat', 'A cat sits on a box.', 'Get the box!', 'The box!', 'We know which box: the box with the cat!', '刚说过的盒子，我们知道是哪一个：猫坐着的那个，所以说 the box！', 'A cat sits on a box. We know which box! Get \u2610 box!'),
    ('bell', 'bell', 'frog', 'A frog holds a bell.', 'Get the bell!', 'The bell!', 'We know which bell: the bell with the frog!', '刚说过的铃铛，我们知道是哪一个：青蛙拿着的那个，所以说 the bell！', 'A frog holds a bell. We know which bell! Get \u2610 bell!'),
    ('bln', 'balloon', 'duck', 'A duck holds a balloon.', 'Get the balloon!', 'The balloon!', 'We know which balloon: the balloon with the duck!', '刚说过的气球，我们知道是哪一个：鸭子拿着的那个，所以说 the balloon！', 'A duck holds a balloon. We know which balloon! Get \u2610 balloon!')]:
    line('q3_' + i, 't', q); line('a3_' + i, 't', a)
    if s: line('s3_' + i, 't', s); ex('e3_' + i, e, z)
    D['G3'].append(dict(id=i, th=th, who=who, s=s, t=q, tag='c', q=rq, ro=['a', 'the'], ra='the' if who else 'a', vt=q))
# game 4: the theatre; the word calls the actors
for i, w, rest, O, a, e, rq in [
    ('ant1', 'ant', 'comes in.', ['A', 'An'], 'An', None, '\u2610 ant comes in.'),
    ('ant2', 'ant', 'pulls a cake.', ['The', 'An'], 'The', ('The ant on the poster is here already, so we say the ant!', '海报上的蚂蚁已经在台上了，我们认识，所以说 the ant！'), 'An ant comes in. We know which ant! \u2610 ant pulls a cake.'),
    ('dog1', 'dog', 'dances!', ['A', 'The'], 'A', ('The dog on the poster is not here yet, so we say a dog!', '海报上的狗还没有上台，是新来的，所以说 a dog！'), 'Nobody is here. Oh, somebody new! \u2610 dog dances!'),
    ('dog2', 'dog', 'jumps!', ['The', 'A'], 'The', ('The dog on the poster is here already, so we say the dog!', '海报上的狗已经在台上了，我们认识，所以说 the dog！'), 'A dog dances. We know which dog! \u2610 dog jumps!')]:
    G['q4_' + i] = ['', '%s %s' % (w, rest)]; t = '%s %s %s' % (a, w, rest); line('a4_' + i, 't', t)
    if e: ex('e4_' + i, *e)
    else: snd('e4_' + i, w)
    D['G4'].append(dict(id=i, w=w, rest=rest, opts=O, ans=a, t=t, tag='d', q=rq, ro=O, ra=a, vt=t))
for k, sp, t in [
    ('i1', 't', 'A party for the baby! The seller hides party things under the cloths. Listen, and tap the basket! The thing goes to the party table.'),
    ('i2', 't', 'The baby rides the sled. Look, a hole! Which word fits before the thing? Tap a piece of ice, and the baby catches the thing!'),
    ('i3', 't', 'The machine is full of party things! Listen, and tap the thing. The claw brings the thing up!'),
    ('i4', 't', 'The theatre! The poster shows what happens next. Tap the word that fits. The word calls the actors!'),
    ('fin1', 't', 'An apple, a kite, an umbrella, and an ostrich!'), ('fin2', 't', 'An ant, a map, an octopus, and a bell!'), ('fin3', 't', 'Two boxes, a bell, and a balloon!'), ('fin4', 't', 'And now, all the actors take a bow!'),
    ('f1', 't', 'The baby hops to the sled!'), ('f2', 't', 'The baby hops to the machine!'), ('f3', 't', 'The baby hops to the theatre!'), ('f4', 't', 'The baby hops to the party!'),
    ('g1', 't', 'Now you are the seller! What do you hide?'), ('g2', 't', 'What colour is the cloth?'), ('g3', 't', 'Ring the bell!'),
    ('ga1', 'b', 'A cow?'), ('ga2', 'c', 'A dragon?'), ('gn1', 'w', 'An elephant?'), ('gn2', 'c', 'An octopus?'), ('g5', 't', 'No, no! Look!'),
    ('r_drum', 't', 'A drum! The baby plays the drum!'), ('r_umbrella', 't', 'An umbrella! The baby dances with the umbrella!'), ('r_kite', 't', 'A kite! The baby flies the kite!'), ('g8', 't', 'The party starts! Now we sing and dance!'),
    ('tz1', 't', 'The baby runs, and runs, and runs! Look through the telescope!'), ('tz2', 'm', 'What is that?')]: line(k, sp, t)
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|hour|uniform|onion|will)\b|'ll", re.I); al = [t for _, _, t in L] + [x[2] for x in D['X'].values()] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]]
assert not [t for t in al if bad.search(t)]
wrong = re.compile(r'\ba [aeiou]|\ban [^aeiou\u2610 .]', re.I); assert not [t for t in al if wrong.search(t)], [t for t in al if wrong.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
