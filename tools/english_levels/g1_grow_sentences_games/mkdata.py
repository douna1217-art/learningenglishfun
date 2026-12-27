# Items and voice lines of the four games of "The Hungry Sentence" (a sentence grows: what kind, where, when, comma + and; Grade 1, L.1.1.j).
# The games only practise. A wrong sentence is never shown and never read.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
def item(g, i, tag, vt, q, ro, ra, **o): D['G%d' % g].append(dict(id=i, vt=vt, tag=tag, q=q, ro=ro, ra=ra, **o))
def page(k, s): D['T'][k] = s
# game 1: feed the plant. W the words, G the places of the two mouths (after which word), w the right mouth
for i, W, p, k, w, full, q, e, z in [
    ('pig', 'The pig sings', 'pink', 'kind', 0, 'The pink pig sings.', 'The pig sings. Which mouth eats the word pink?', 'Pink tells what kind. An adjective stands before the noun!', 'pink 说明“什么样的”。形容词放在名词前面！'),
    ('bird', 'The bird sings', 'little', 'kind', 0, 'The little bird sings.', 'What a big bird! The bird sings. Which mouth eats the word little?', 'Little tells what kind. An adjective stands before the noun!', 'little 说明“什么样的”。形容词放在名词前面！'),
    ('frog', 'The frog jumps', 'on the bed', 'where', 1, 'The frog jumps on the bed.', 'The frog jumps. Which mouth eats: on the bed?', 'On the bed tells where. This part goes to the end of the sentence!', 'on the bed 说明“在哪里”，放在句子最后！'),
    ('bear', 'The bear dances', 'after lunch', 'when', 1, 'The bear dances after lunch.', 'The bear still sleeps. When does the bear dance? Which mouth eats: after lunch?', 'After lunch tells when. This part goes to the end of the sentence!', 'after lunch 说明“什么时候”，放在句子最后！')]:
    line('q1_' + i, 't', q); line('a1_' + i, 't', full); ex('e1_' + i, e, z); page(i, full)
    item(1, i, {'kind': 'a', 'where': 'b', 'when': 'c'}[k], full, W + '. Where does \u201c' + p + '\u201d go?', ['before the noun', 'at the end'], ['before the noun', 'at the end'][w], W=W.split(' '), p=p, k=k, w=w)
# game 2: the sleepy frog railway. B the sentence so far, ask, O the wagons
KZ = dict(where=('where', '在哪里'), when=('when', '什么时候'), kind=('what kind', '什么样的'))
for i, B, bk, ask, O, q in [
    ('frogw', ['The frog sleeps'], [], 'where', [('at night', 'when'), ('on the log', 'where'), ('green', 'kind')], 'The frog wants to sleep. But where? Look at the sign!'),
    ('frogt', ['The frog sleeps', 'on the log'], ['where'], 'when', [('little', 'kind'), ('in the pond', 'where'), ('at night', 'when')], 'The sun is so bright! The frog sleeps on the log. When?'),
    ('bandw', ['The band plays'], [], 'where', [('in the park', 'where'), ('loud', 'kind'), ('after lunch', 'when')], 'Oh no! The band plays right here! Send the band away! Where does the band play?'),
    ('bandt', ['The band plays', 'in the park'], ['where'], 'when', [('big', 'kind'), ('after lunch', 'when'), ('in the park', 'where')], 'It is still night! The band plays in the park. When?')]:
    ra = [o for o, k in O if k == ask][0]; full = ' '.join(B + [ra]) + '.'; line('q2_' + i, 't', q); line('a2_' + i, 't', full)
    item(2, i, 'b' if ask == 'where' else 'c', full, KZ[ask][0].capitalize() + '? ' + ' '.join(B) + ' \u2610.', [o for o, _ in O], ra, B=B, bk=bk, ask=ask, O=O)
    for o, k in O:
        if k != ask: c = o[0].upper() + o[1:]; ex('e2_%s_%s' % (i, o.replace(' ', '_')), '%s tells %s. The sign asks: %s?' % (c, KZ[k][0], KZ[ask][0].capitalize()), '%s 说明“%s”。牌子问的是“%s”！' % (o, KZ[k][1], KZ[ask][1]))
page('frog2', 'The frog sleeps on the log at night.'); page('band', 'The band plays in the park after lunch.')
# game 3: the kites
for i, A, B, n, p in [('cat', 'The cat naps', 'the dog plays', 'the dog', 'on the mat'), ('bird3', 'The bird sings', 'the frog jumps', 'the frog', 'in the tree'), ('pig3', 'The pig dances', 'the bear claps', 'the bear', 'on the bed'), ('sun', 'The sun shines', 'the bee buzzes', 'the bee', 'in the garden')]:
    full = A + ', and ' + B + '.'; line('q3_' + i, 't', A + '. Which kite comes along?'); line('a3_' + i, 't', full); page(i, full)
    item(3, i, 'd', full, A + ', and \u2610.', [B, n, p], B, A=A, O={'cat': [n, B, p], 'bird3': [B, p, n], 'pig3': [p, n, B], 'sun': [n, p, B]}[i], w=B, n=n)
    ex('e3_%s_n' % i, n[0].upper() + n[1:] + ' is only the noun. We tie two whole sentences! Who does what?', n + ' 只有名词。要系上一个完整的句子：谁做什么！'); ex('e3_%s_p' % i, p[0].upper() + p[1:] + ' tells only where. We tie two whole sentences! Who does what?', p + ' 只说明“在哪里”。要系上一个完整的句子：谁做什么！')
# game 4: which dog? Z the dogs [kind, place], t the dog with the star, S the steps
KI, PL = ['spotted', 'white', 'black'], ['under the table', 'on the bench', 'behind the tree']
for i, Z, t, S, q, full in [
    ('d1', [['black', 'grass'], ['spotted', 'grass'], ['white', 'grass']], 1, ['kind'], 'Look at the poster! One dog has the lost star. What kind of dog?', 'The spotted dog sleeps.'),
    ('d2', [['brown', 'under the table'], ['brown', 'on the bench'], ['brown', 'behind the tree']], 0, ['where'], 'All dogs look the same! Look at the poster! Where?', 'The dog sleeps under the table.'),
    ('d3', [['black', 'under the table'], ['white', 'under the table'], ['black', 'on the bench'], ['spotted', 'behind the tree']], 0, ['kind', 'where'], 'Four dogs! Look at the poster! What kind of dog?', 'The black dog sleeps under the table.'),
    ('d4', [['black', 'under the table'], ['spotted', 'under the table'], ['white', 'on the bench'], ['black', 'on the bench'], ['spotted', 'behind the tree'], ['white', 'behind the tree']], 5, ['kind', 'where'], 'Six dogs! Look at the poster! What kind of dog?', 'The white dog sleeps behind the tree.')]:
    line('q4_' + i, 't', q); line('a4_' + i, 't', full); page(i, full); k, p = Z[t]
    rq = {'d1': ('What kind? The \u2610 dog sleeps.', ['spotted', 'under the table'], 'spotted', 'a'), 'd2': ('Where? The dog sleeps \u2610.', ['under the table', 'brown'], 'under the table', 'b'), 'd3': ('What kind? The \u2610 dog sleeps under the table.', ['black', 'at night'], 'black', 'a'), 'd4': ('Where? The white dog sleeps \u2610.', ['behind the tree', 'white'], 'behind the tree', 'b')}[i]
    item(4, i, rq[3], full, rq[0], rq[1], rq[2], Z=Z, t=t, S=S)
for k in KI: ex('e4_' + k, 'This dog is %s. Look at the poster again!' % k, '这只狗是 %s。再看看海报！' % k)
for p in PL: ex('e4_' + p.replace(' ', '_'), 'This dog is %s. Look at the poster again!' % p, '这只狗在 %s。再看看海报！' % p)
ex('e4_n_black', 'No black dog sleeps behind the tree. Look at the poster again!', '树后面没有 black 的狗。再看看海报！'); ex('e4_n_white', 'No white dog sleeps under the table. Look at the poster again!', '桌子下面没有 white 的狗。再看看海报！')
line('m4_d3', 't', 'The black dog sleeps. But two dogs are black! Where?'); line('m4_d4', 't', 'The white dog sleeps. But two dogs are white! Where?')
D['KI'] = KI; D['PL'] = PL
# the last page of the child: 18 sentences, all of them are right
K, W, N = ['tiny', 'huge', 'green'], ['on the moon', 'on the bed', 'in the park'], ['at night', 'after lunch']; D['E'] = [K, W, N]
for a in range(3):
    for b in range(3):
        for c in range(2): line('o_%d%d%d' % (a, b, c), 't', 'The %s pig dances %s %s.' % (K[a], W[b], N[c]))
for k, sp, t in [
    ('p1', 't', 'You are the author! Pick your pot!'), ('p2', 't', 'And now pick your sticker!'),
    ('i1', 't', 'The plant is hungry! Catch the words, and throw them into the right mouth!'),
    ('i2', 't', 'The frog is so sleepy! Read the sign, and send the right wagon!'),
    ('i3', 't', 'One kite cannot fly alone! Pick a second kite, and tie them together!'),
    ('i4', 't', 'A star is lost! One dog has it. Say which dog, and the lantern finds it!'),
    ('more', 'm', 'More!'), ('fin1', 't', 'Four new pages! And the plant is so tall!'), ('fin2', 't', 'Now it is quiet. Good night, frog!'), ('fin3', 't', 'Up, up and away!'), ('fin4', 't', 'All four stars are back in the sky!'),
    ('f1', 't', 'Climb up, page by page!'), ('f2', 't', 'Higher and higher! Here comes the wind!'), ('f3', 't', 'The evening comes. Who sleeps in the garden?'),
    ('g0', 't', 'The last page is empty. You are the author! The pig dances. What kind of pig?'), ('g1', 't', 'Where does the pig dance?'), ('g2', 't', 'And when?'), ('g3', 't', 'Now the book is full! Come and sit down. We read it together!'), ('g4', 't', 'The end! What a book!'), ('g5', 't', 'Look! A new seed! Every book begins with one small sentence.'), ('g6', 't', 'And now we sing!'),
    ('tz1', 'm', 'What is this? A little box!'), ('tz2', 't', 'Open on May 5, 2027.')]: line(k, sp, t)
al = [t for _, _, t in L] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]]
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|boss)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
