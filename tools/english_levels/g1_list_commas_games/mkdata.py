# Items and voice lines of the four games of "Who Ordered a Jellyfish?" (commas in a list; Grade 1, L.1.2.c).
# The games only practise. A list that misses its commas is never shown as a finished sentence (yellow boxes).
import json, re, itertools, os
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
def item(g, i, tag, vt, q, ro, ra, **o): D['G%d' % g].append(dict(id=i, vt=vt, tag=tag, q=q, ro=ro, ra=ra, **o))
def lst(a, w): return '%s %s, %s, and %s.' % (a, *w)
# game 1: two words are stuck together and Bolt brought the wrong thing; the comma splits it. pre: the comma before "and" is there already
for i, who, a, w, st, pre, q in [
    ('jelly', 'Mia', 'Mia wants', ['jelly', 'fish', 'bread'], 'jellyfish', 1, 'Mia makes toast and a fish for lunch!'),
    ('chick', 'Ben', 'Ben wants', ['chicken', 'soup', 'milk'], 'chsoup', 1, 'Ben is very hungry after a long swim!'),
    ('corn', 'Grandma', 'Grandma needs', ['corn', 'bread', 'eggs'], 'cornbread', 1, 'Grandma cooks for the whole beach!'),
    ('ice', 'Dad', 'Dad needs', ['ice', 'cream', 'berries'], 'icecream', 0, 'Dad makes a cold drink with fruit!')]:
    full = lst(a, w); line('q1_' + i, 't', q + ' ' + full); line('a1_' + i, 't', full)
    if pre: item(1, i, 'a', full, 'Which two things need a comma? %s %s \u2610 %s, and %s.' % (a, *w), ['between %s and %s' % (w[0], w[1]), 'after and'], 'between %s and %s' % (w[0], w[1]), who=who, a=a, L=w, st=st, pre=1)
    else: item(1, i, 'a', full, 'Where do the commas go? %s %s \u2610 %s \u2610 and %s.' % (a, *w), ['after %s and after %s' % (w[0], w[1]), 'before %s and after and' % w[0]], 'after %s and after %s' % (w[0], w[1]), who=who, a=a, L=w, st=st, pre=0)
ex('e1_a', 'No comma before the first thing! A comma goes between two things.', '第一样东西前面不加逗号！逗号放在两样东西中间。')
ex('e1_s', 'No comma after and! Look again: two words are stuck together.', 'and 后面不加逗号！再看一看，哪两个词粘在一起了？')
ex('e1_d', 'No comma after and! The comma goes before and.', 'and 后面不加逗号！逗号放在 and 前面。')
# game 2: the commas say how many things the guest wants. O: the two baskets
for i, who, a, w, q, bad, e, z in [
    ('kim', 'Kim', 'I want', ['ice cream', 'corn'], 'Kim is on the island, and the sun is hot!', ['ice', 'cream', 'corn'], 'No comma between ice and cream: ice cream is one thing!', 'ice 和 cream 中间没有逗号：ice cream 是一样东西！'),
    ('gma', 'Grandma', 'I want', ['ice', 'cream', 'corn'], 'Grandma makes cold lemonade and warm corn soup!', ['icecream', 'corn'], 'A comma stands between ice and cream: these are two things!', 'ice 和 cream 中间有逗号，这是两样东西！'),
    ('trio', 'Mia', 'We want', ['chicken', 'soup', 'bread'], 'Here are Mia, Ben, and Dino!', ['chsoup', 'bread'], 'A comma stands between chicken and soup: these are two things!', 'chicken 和 soup 中间有逗号，这是两样东西！'),
    ('mo', 'Mo', 'I want', ['chicken soup', 'bread'], 'Mo has a cold and needs something warm!', ['chicken', 'soup', 'bread'], 'No comma between chicken and soup: chicken soup is one thing!', 'chicken 和 soup 中间没有逗号：chicken soup 是一样东西！')]:
    full = lst(a, w) if len(w) == 3 else '%s %s and %s.' % (a, *w); line('q2_' + i, 't', q + ' ' + full); line('a2_' + i, 't', full); ex('e2_' + i, e, z)
    P = [{'ice cream': 'icecream', 'chicken soup': 'chsoup'}.get(x, x) for x in w]
    item(2, i, 'b', full, full + ' How many things?', ['two', 'three'], 'two' if len(w) == 2 else 'three', who=who, a=a, L=w, P=P, B=bad, up=i in ('gma', 'mo'))
# game 3: without commas Dino does everything at once
for i, w, tail, q in [
    ('run', ['runs', 'jumps', 'swims'], '', 'The hat lands in the water!'),
    ('slide', ['climbs', 'slides', 'rolls'], '', 'The hat is on the slide!'),
    ('dig', ['crawls', 'digs', 'hops'], '', 'The hat is under the boat, in the sand!'),
    ('catch', ['sneaks', 'leaps', 'catches'], ' the hat', 'The hat sits on a rock!')]:
    full = 'Dino %s, %s, and %s%s.' % (*w, tail); line('q3_' + i, 't', q + ' ' + full); line('a3_' + i, 't', full)
    item(3, i, 'c', full, 'Where do the commas go? Dino %s \u2610 %s \u2610 and %s%s.' % (*w, tail), ['after %s and after %s' % (w[0], w[1]), 'after %s and after and' % w[1]], 'after %s and after %s' % (w[0], w[1]), a='Dino', L=w[:2] + [w[2] + tail], V=w)
ex('e3_a', 'No comma before the first action! A comma goes between two actions.', '第一个动作前面不加逗号！逗号放在两个动作中间。')
ex('e3_d', 'No comma after and! The comma goes before and.', 'and 后面不加逗号！逗号放在 and 前面。')
# game 4: the own picnic; the words fly into the list, then the commas, then Bolt
FOOD = [('jelly', 'jelly'), ('fish', 'fish'), ('bread', 'bread'), ('chicken', 'chicken'), ('soup', 'soup'), ('milk', 'milk'), ('corn', 'corn'), ('eggs', 'eggs'), ('icecream', 'ice cream'), ('berries', 'berries'), ('cheese', 'cheese'), ('cookies', 'cookies')]
for k, t in FOOD: line('w_' + k, 't', t.capitalize() + '!'); line('l_' + k, 't', 'I want ' + t + ','); line('n_' + k, 't', t.capitalize() + ','); line('z_' + k, 't', 'and ' + t + '.')
D['FOOD'] = dict(FOOD)
for i, n, q, F in [('snack', 2, 'First, a little snack! Tap two things!', ['milk', 'fish', 'cheese', 'berries', 'eggs', 'cookies']), ('lunch', 3, 'Now it is time for lunch! Tap three things!', ['corn', 'bread', 'jelly', 'chicken', 'soup', 'milk']), ('two', 2, 'More friends are coming! Tap two things!', ['icecream', 'cookies', 'eggs', 'cheese', 'soup', 'berries']), ('all', 3, 'And now something for everybody! Tap three things!', ['bread', 'corn', 'fish', 'jelly', 'icecream', 'chicken'])]:
    line('q4_' + i, 't', q); item(4, i, 'd', '', 'Two things and one and: how many commas?' if n == 2 else 'Three things in a list: how many commas?', ['no comma', 'one comma'] if n == 2 else ['two commas', 'one comma'], 'no comma' if n == 2 else 'two commas', N=n, F=F)
line('c4', 't', 'Does the list need commas? Tap a yellow box! No comma? Tap Go!')
ex('e4_2', 'Only two things: and is enough, no comma!', '只有两样东西，用 and 就够了，不加逗号！')
ex('e4_a', 'No comma before the first thing! A comma goes between two things.', '第一样东西前面不加逗号！逗号放在两样东西中间。')
ex('e4_d', 'No comma after and! The comma goes before and.', 'and 后面不加逗号！逗号放在 and 前面。')
ex('e4_g', 'The things are stuck together! A comma goes after each thing, but not after the last one.', '东西粘在一起了！除了最后一样，每样东西后面都要加逗号。')
for p in itertools.permutations(['music', 'hats', 'friends']): line('p_' + ''.join(x[0] for x in p), 't', 'We have %s, %s, and %s!' % p)
for w in ['music', 'hats', 'friends']: line('p_' + w, 't', w.capitalize() + '!')
for k, sp, t in [
    ('i1', 't', 'Oh no! Bolt brought the wrong food! Tap the right place for the comma!'),
    ('i2', 't', 'The friends on the island are hungry! Read the list, and tap the right basket!'),
    ('i3', 't', "The wind takes Mo's hat, and Dino is in a knot! Put in the commas!"),
    ('i4', 't', 'Order your own picnic! Tap the food, check the list, and send Bolt!'),
    ('fin1', 't', 'Everybody has the right food!'), ('fin2', 't', 'Lunch is on the island!'), ('fin3', 't', 'Dino has the hat! Thank you, Dino!'), ('fin4', 't', 'What a picnic! You ordered it all!'),
    ('f1', 't', 'Now to the zip line! The friends on the island are hungry, too!'), ('f2', 't', 'Now the wind comes! Hold on to your hat, Mo!'), ('f3', 't', 'The hat is back! And now a picnic of your own!'),
    ('g0', 't', 'The picnic is saved, and everybody is full!'), ('g1', 't', 'But who ordered the jellyfish? Nobody! Tap the bucket, and let the jellyfish go home!'), ('g2', 't', 'Look! The jellyfish glow in the dark. Now the beach has lamps!'),
    ('g3', 't', 'What else does a party need? Tap all three things!'), ('g4', 't', 'Shoes off! Now we dance in the sand!'),
    ('tz1', 't', 'Great job! You saved the picnic!')]: line(k, sp, t)
al = [t for _, _, t in L] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]]
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|boss)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
# when each verb of game 3 is heard (ms), from the word times of the voice
if os.path.exists('wb.json'):
    W = json.load(open('wb.json'))
    for it in D['G3']:
        w = W.get('a3_' + it['id'], []); it['tm'] = [next((t for x, t in w if x.lower() == v), 700 + 900 * j) for j, v in enumerate(it['V'])]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
