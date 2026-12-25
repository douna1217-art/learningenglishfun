# Items and voice lines of the four games of "One Chair or Ten?" (noun and verb match, Grade 1, L.1.1.c).
# The games only practise: one short task, one sentence after a mistake. Example sentences have no Chinese. A wrong sentence is never written or spoken.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def ex(k, en, zh, say=None): D['X'][k] = [line(k, 't', say or en), en.replace("'", '’'), zh]
def C(t): return t[0].upper() + t[1:]
def S(w, v, n): return 'The %s%s %s%s' % (w, 's' if n > 1 else '', v, 's' if n == 1 else '')
G = {}
# game 1: Wind-Up Escape. Which key fits the sentence?
for w, v, n in [('frog', 'hop', 1), ('duck', 'swim', 1), ('pig', 'dig', 3), ('dog', 'jump', 3)]:
    a = v + 's' if n == 1 else v; line('a1_' + w, 't', S(w, v, n) + '!'); G['q1_' + w] = ['The %s%s' % (w, 's' if n > 1 else ''), '']
    if n == 1: ex('e1_' + w, 'The %s: only one! The verb needs an s.' % w, '只有一个！动词要加 s。', 'The %s: only one! The verb needs an, S.' % w)
    else: ex('e1_' + w, '%ss: more than one! The verb has no s.' % C(w), '一个以上！动词不加 s。', '%ss: more than one! The verb has no, S.' % C(w))
    D['G1'].append(dict(id=w, w=w, v=v, n=n, tag='a', q='The %s%s ☐. Which verb fits?' % (w, 's' if n > 1 else ''), ans=a, opts=[v, v + 's'], vt=S(w, v, n) + '.'))
# game 2: Honk! The goose honks over the noun; only the verb tells: one, or more than one?  P: [animal, action, number]; the first one fits
for id, P in [('run', [['dog', 'run', 1], ['cat', 'run', 3], ['pig', 'dig', 1], ['frog', 'jump', 3]]), ('dig', [['pig', 'dig', 3], ['frog', 'dig', 1], ['cat', 'jump', 1], ['duck', 'run', 3]]), ('bark', [['dog', 'bark', 3], ['dog', 'bark', 1], ['pig', 'jump', 1], ['cat', 'run', 3]]), ('jump', [['cat', 'jump', 1], ['frog', 'jump', 3], ['pig', 'dig', 3], ['duck', 'run', 1]])]:
    w, v, n = P[0]; a = v + 's' if n == 1 else v; line('a2_' + id, 't', S(w, v, n) + '!')
    if n == 1: ex('e2_%s_n' % id, '%s has an s: only one!' % C(a), '动词有 s：只有一个！', '%s has an, S: only one!' % C(a))
    else: ex('e2_%s_n' % id, '%s has no s: more than one!' % C(a), '动词没有 s：一个以上！', '%s has no, S: more than one!' % C(a))
    ex('e2_%s_v' % id, 'Listen to the verb: %s!' % a, '听清楚动词：他们在做什么？')
    D['G2'].append(dict(id=id, w=w, v=v, n=n, P=P, tag='b', q='The ☐ %s. How many?' % a, ans='one' if n == 1 else 'more than one', opts=['one', 'more than one'], vt=S(w, v, n) + '.'))
# game 3: Water Slide. The sign tells who may slide
for id, one, more, n in [('he', 'He', 'We', 1), ('ducks', 'The duck', 'The ducks', 3), ('we', 'He', 'We', 3), ('pig', 'The pig', 'The pigs', 1)]:
    a, b = (one, more) if n == 1 else (more, one); vb = 'slides' if n == 1 else 'slide'; line('a3_' + id, 't', '%s %s!' % (a, vb)); G['q3_' + id] = ['', C(vb)]
    if n == 1: ex('e3_' + id, '%s: more than one! But slides has an s: only one!' % b, '他们是一个以上！slides 有 s，只有一个。', '%s: more than one! But slides has an, S: only one!' % b)
    else: ex('e3_' + id, '%s: only one! But slide has no s: more than one!' % b, '这里只有一个！slide 没有 s，要一个以上。', '%s: only one! But slide has no, S: more than one!' % b)
    D['G3'].append(dict(id=id, n=n, one=one, more=more, tag='c', q='☐ %s. Who fits?' % vb, ans=a, opts=[one, more], vt='%s %s.' % (a, vb)))
# game 4: S Coaster. Where does S sit: behind the noun or behind the verb?
for w, v, n in [('frog', 'hop', 3), ('pig', 'dig', 1), ('dog', 'run', 3), ('cat', 'jump', 1)]:
    line('q4_' + w, 't', '%s! Where does S sit?' % ('One ' + w if n == 1 else 'Three ' + w + 's')); line('a4_' + w, 't', S(w, v, n) + '!')
    if n == 1: ex('e4_' + w, 'Look: only one %s! S sits behind the verb.' % w, '只有一个！s 坐在动词后面。')
    else: ex('e4_' + w, 'Look: more than one! S sits behind the noun.', '一个以上！s 坐在名词后面。')
    D['G4'].append(dict(id=w, w=w, v=v, n=n, tag='d', q='The %s☐ %s☐. (%s) Where does s go?' % (w, v, 'one' if n == 1 else 'three'), ans='behind the verb' if n == 1 else 'behind the noun', opts=['behind the noun', 'behind the verb'], vt=S(w, v, n) + '.'))
for k, sp, t in [('i1', 't', 'Wind up the toys! Which key fits?'), ('i2', 't', 'Honk! Who is it? Shine the light!'), ('i3', 't', 'Who goes down the slide? Read the sign!'), ('i4', 't', 'All aboard! Find a seat for S!'),
    ('fin1', 't', 'Here is the theater! And here is a drum!'), ('fin2', 't', 'The goose has a trumpet!'), ('fin3', 't', 'Splash! A guitar!'), ('fin4', 't', 'Last stop: the theater door!'),
    ('c1', 't', 'A drum! Who plays it? Tap it!'), ('c1b', 't', 'One drum! One player?'), ('c2', 't', 'And here is a trumpet! Tap it!'), ('c2b', 't', 'A drum and a trumpet! Two players?'), ('c3', 't', 'A guitar, too! Tap it!'), ('c3b', 't', 'Three instruments! Three players?'), ('c4', 't', 'Listen! Little bells! Tap them!'), ('c4b', 't', 'Four instruments! So how many players?'),
    ('g0', 't', 'One minute to eight! How many chairs? Read the poster!'), ('g2', 't', 'One chair! Now the curtain opens!'), ('g3', 't', 'Such a big shadow! Who is it?'), ('g4', 't', 'The monkey plays!'), ('g5', 't', 'One monkey, four instruments! Come up, everybody!'), ('g6', 't', 'We play! The verb has no, S!'), ('g7', 'p', 'I can dance tonight!'), ('tz1', 'k', 'Hello? Hello? She comes at five!'), ('tz2', 't', 'Who is she?')]: line(k, sp, t)
ex('g1', 'Plays has an s: only one!', 'plays 有 s：只有一个！再看看海报。', 'Plays has an, S: only one!')
assert not any('blank' in t.lower() or "it's" in t.lower() for _, _, t in L)
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n')
json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
