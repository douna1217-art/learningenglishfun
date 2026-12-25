# Items and voice lines of the four games of "Too Many Frogs!" (singular and plural nouns, Grade 1, L.1.1.c).
# The games only practise: one short task, one sentence after a mistake. Example sentences have no Chinese. A wrong form is never written or spoken.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def ex(k, en, zh, say=None): D['X'][k] = [line(k, 't', say or en), en.replace("'", '’'), zh]
def plu(w): return w + ('es' if w in ('fox', 'box', 'dish', 'peach', 'bus') else 's')
def C(t): return t[0].upper() + t[1:]
# game 1: Toy Rain. Only by ear: one or more than one?
for w, n in [('cup', 3), ('hat', 1), ('duck', 3), ('ball', 1)]:
    a = w if n == 1 else plu(w); line('q1_' + w, 't', '%s! ... %s!' % (C(a), C(a)))
    if n == 1: ex('e1_' + w, 'Oh no, so many %s! Listen: %s. We need only one!' % (plu(w), w), '太多啦！再听一听，词尾没有 s 的声音，只要一个！')
    else: ex('e1_' + w, 'Only one %s! Listen: %s. We need more than one!' % (w, plu(w)), '只有一个！再听一听，词尾有 s 的声音，要一个以上！')
    D['G1'].append(dict(id=w, w=a, n=n, tag='a', q='Listen: %s! Which cloud?' % C(a), ans=a, opts=[w, plu(w)], vt=('Only one: %s.' if n == 1 else 'More than one: %s.') % a))
# game 2: Catch the S! The one plural noun of the sentence; bus, dress and has only end with s
for id, W, ans, W2, sg, end in [('cups', 'I see two cups', 'cups', 'I see one cup', 'cup', '.'), ('frogs', 'The bus has frogs', 'frogs', 'The bus has a frog', 'frog', '.'), ('ducks', 'The dress has ducks', 'ducks', 'The dress has a duck', 'duck', '.'), ('cats', 'Look at the cats', 'cats', 'Look at the cat', 'cat', '!')]:
    line('q2_' + id, 't', W + end); line('a2_' + id, 't', W2 + end)
    D['G2'].append(dict(id=id, W=W.split(), w=ans, sg=sg, W2=W2 + end, end=end, tag='b', q=W + end + ' Which word means more than one?', ans=ans, opts=W.split(), vt='%s: more than one %s.' % (C(ans), sg)))
ex('e2_bus', 'Bus ends with s, but here is only one bus!', 'bus 的最后一个字母本来就是 s，这里只有一辆车！')
ex('e2_dress', 'Dress ends with s, but here is only one dress!', 'dress 本来就以 s 结尾，这里只有一条裙子！')
ex('e2_has', 'Has ends with s, but has is not a thing!', 'has 本来就以 s 结尾，它不是东西的名字！')
ex('e2_two', 'Two is a number. Which thing is more than one?', 'two 是数字。哪个东西有一个以上？')
ex('e2_x', 'Nobody here! Look for things: more than one!', '这里没有！找一找，什么东西有一个以上？')
# game 3: Rocket Move. Which engine fits the word?
for w, e in [('hat', 's'), ('fox', 'es'), ('dish', 'es'), ('duck', 's')]:
    line('a3_' + w, 't', 'Three %s!' % plu(w)); T = {'fox': 'Fox ends with x', 'dish': 'Dish ends with sh'}
    if e == 'es': ex('e3_' + w, '%s. Listen: %s! We need es!' % (T[w], plu(w)), '词尾是嘶嘶声（%s），要加 es，多读一拍！' % ('x' if w == 'fox' else 'sh'), '%s. Listen: %s! We need, E, S!' % (T[w].replace('sh', 'S, H') if w == 'dish' else T[w], plu(w)))
    else: ex('e3_' + w, '%s does not end with a hiss. Listen: %s! We need only s!' % (C(w), plu(w)), '词尾不是嘶嘶声，只加 s！', '%s does not end with a hiss. Listen: %s! We need only, S!' % (C(w), plu(w)))
    D['G3'].append(dict(id=w, w=w, e=e, tag='c', q='One %s, three ☐: %s + ☐. Which engine?' % (w, w), ans=e, opts=['s', 'es'], vt='Three %s: %s + %s.' % (plu(w), w, e)))
# game 4: My Opening Party. The child chooses the thing; one or two?
for n, A in [(1, ['cake', 'cup']), (2, ['balloon', 'hat']), (1, ['ball', 'duck']), (2, ['box', 'peach'])]:
    for w in A:
        P = plu(w); nn = ['', 'one', 'two'][n]; a = w if n == 1 else P; line('w_' + w, 't', C(w) + '.'); line('s4_' + w, 't', 'I see %s %s.' % (nn, a)); line('p4_' + w, 't', '%s %s!' % (C(nn), a))
        if n == 1: ex('e4_' + w, 'Oh no, so many %s! One means only one. We need %s!' % (P, w), 'one 是一个，后面的名词用单数，不加 s！')
        else: ex('e4_' + w, 'Only one %s for two friends! Two is more than one. We need %s!' % (w, P), 'two 是两个，一个以上，名词要用复数！')
    D['G4'].append(dict(id=str(n) + A[0], n=n, A=A, tag='d'))
for k, sp, t in [('i1', 't', 'Listen! Tap the right cloud!'), ('i2', 't', 'S hides here! Which word means more than one?'), ('i3', 't', 'The toys fly to a new home! Which engine fits?'), ('fin3', 't', 'Here we are! A new home!'), ('i4', 't', 'Your party! What do you want on the table? Pick one!'), ('pw', 't', 'What comes next? Pick one!'), ('party', 't', 'Look at your party table!'),
    ('hey', 'p', 'Ssss! Bye-bye!'), ('gone2', 't', 'S is gone! The shop is quiet.'),
    ('c1', 't', 'Look at the floor! What is this? Tap it!'), ('c1b', 't', 'A long curvy line! No feet! Who was here?'), ('c2', 't', 'Listen! The box says ssss! Tap it!'), ('c2b', 't', 'Too late! The box is empty!'), ('c3', 't', 'A wet note! Read it! Tap it!'), ('c3b', 't', 'One S! There is only one S in the shop! Oh! Is S sad?'),
    ('g0', 't', 'Two minutes to nine! Who cries here? Tap the box!'), ('f1', 'p', 'I am only one! Frog has frogs. I have nobody. I want a friend!'), ('g1', 't', 'You can help! Put S behind the word friend!'), ('f2', 't', 'Friends!'), ('f3', 'p', 'Friends! I have friends! Thank you!'), ('g2', 't', 'One frog, one box! Good night, frogs! Now it is nine o\'clock! The shop is open!'), ('g3', 't', 'Come in, friends! Dance the conga!')]: line(k, sp, t)
assert not any('blank' in t.lower() or "it's" in t.lower() for _, _, t in L)
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n')
G = {'q3_' + i['w']: ['One %s, three' % i['w'], ''] for i in D['G3']}
for i in D['G4']:
    for w in i['A']: G['q4_' + w] = ['I see ' + ['', 'one', 'two'][i['n']], '']
json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
