# Items and voice lines of the four games of "Who Is the Winner?" (names of people; Grade 1, L.1.1.b and L.1.2.a).
# The games only practise: one short task, one sentence after a mistake. Example words and sentences have no Chinese.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def call(w): line('y_' + w, 'v', w[0].upper() + w[1:] + '!')
def word(w): line('w_' + w, 't', w[0].upper() + w[1:] + '.')
def ex(k, en, zh): D['X'][k] = [line(k, 't', en), en, zh]
NM = dict(Mia='girl', Kim='girl', Ann='girl', Ben='boy', Sam='boy', Max='boy'); Z = dict(girl='女孩', boy='男孩', teacher='老师', farmer='农民', baker='面包师')
# game 1: Loudspeaker. Call the player on the screen
for n, O in [('Mia', ['girl', 'Mia']), ('Ben', ['boy', 'Ben', 'Sam']), ('Ann', ['girl', 'Kim', 'Ann']), ('Max', ['Ben', 'boy', 'Max'])]:
    g = NM[n]; line('q1_' + n, 't', 'This is %s. Call this %s!' % (n, g))
    for o in O:
        call(o)
        if o == g: ex('e1_' + g, '%s can be any %s! Which word is the name of this %s?' % (g.capitalize(), g, g), '%s 可以是任何一个%s！哪个词是这个%s的名字？' % (g, Z[g], Z[g]))
        elif o != n: ex('e1_' + o, '%s is the name of another %s. Look at the screen again!' % (o, g), '%s 是另一个%s的名字。再看看大屏幕！' % (o, Z[g]))
    D['G1'].append(dict(id=n, w=n, g=g, tag='a', q='One %s is on the screen. This is %s. Which word calls only this %s?' % (g, n, g), ans=n, opts=O, vt='%s is the name of one special %s.' % (n, g)))
# game 2: T-shirt cannon. Capital or small first letter
def cap(k, n, end=''): ex(k, '%s is a name. A name begins with a capital letter%s' % (n, end or '.'), '%s 是名字。名字的第一个字母要大写%s' % (n, '，在句子最后也一样！' if 'end' in end else '，在句子中间也一样！' if end else '！'))
for n in ['Mia', 'Ben', 'boy', 'Ann']:
    com = n == 'boy'; line('q2_' + n, 't', 'This shirt is for %s%s.' % ('any ' if com else '', n))
    if com: ex('e2_boy', 'Boy can be any boy. A word for any boy begins with a small letter.', 'boy 可以是任何一个男孩，不是一个人的名字，第一个字母要小写！')
    else: cap('e2_' + n, n)
    D['G2'].append(dict(id=n, w=n, com=int(com), tag='c' if com else 'b', q='This shirt is for %s☐%s. Which letter?' % ('any ' if com else '', n[1:]), ans=n[0], opts=[n[0].lower(), n[0].upper()], vt='This shirt is for %s%s.' % ('any ' if com else '', n)))
# game 3: Catch the Blur. The lane with the name of one person; once the word for any boy
line('q3_one', 't', 'Find the name of one special person!'); line('q3_any', 't', 'Now find the word for any boy!')
for n, O in [('Sam', ['boy', 'Sam', 'teacher']), ('Ann', ['Ann', 'girl', 'farmer']), ('boy', ['Max', 'boy', 'Ben']), ('Kim', ['baker', 'girl', 'Kim'])]:
    a = n == 'boy'
    for o in O:
        word(o)
        if o == n: call(o)
        elif a: ex('e3_' + o, '%s is one special boy. Find the word for any boy!' % o, '%s 是一个男孩自己的名字。哪个词可以是任何一个男孩？' % o)
        else: ex('e3_' + o, '%s can be any %s. Find the name of one special person!' % (o.capitalize(), o), '%s 可以是任何一位%s。找一找一个人自己的名字！' % (o, Z[o]))
    D['G3'].append(dict(id=n, w=n, any=int(a), tag='c' if a else 'a', q='Which word can be any boy?' if a else 'Which word is the name of one special person?', ans=n, opts=O, vt='Boy can be any boy.' if a else '%s is the name of one special person.' % n))
# game 4: My Funny Sports Day. Who acts, then the first letter
for id, A, pre, n, post in [('dance', ['cow', 'teacher'], 'The * dances with', 'Ben', '.'), ('jump', ['frog', 'pig'], 'The * and', 'Ann', ' jump.'), ('sing', ['Sam', 'Kim'], '* sings with the', 'duck', '.'), ('run', ['dog', 'cat'], 'The * runs with', 'Max', '.')]:
    for a in A: line('w_' + a, 't', a[0].upper() + a[1:] + '.'); line('s_%s_%s' % (id, a), 't', '%s %s%s' % (pre.replace('*', a), n, post))
    if n == 'duck': ex('e4_duck', 'Duck can be any duck. A word for any duck begins with a small letter.', 'duck 可以是任何一只鸭子，不是名字，第一个字母要小写！')
    else: cap('e4_' + n, n, ', also in the middle of a sentence!' if post != '.' else ', also at the end of a sentence!')
    D['G4'].append(dict(id=id, A=A, pre=pre, post=post, w=n, tag='c' if n == 'duck' else 'b'))
for k, sp, t in [('i1', 't', 'Call the missing player!'), ('goal', 'v', 'Goal!'), ('i2', 't', 'Load the right letter!'), ('i3', 't', 'Catch the blur!'), ('near', 't', 'Oh! So close! Look, something is falling!'), ('i4', 't', 'You are the film director!'), ('pwho', 't', 'Who is in the film? Pick one!'), ('act', 'v', 'Action!'), ('film', 't', 'And now, your funny Sports Day! Enjoy the film!'),
    ('c1', 't', 'Somebody took a photo of the winner! Tap it!'), ('c1b', 't', 'One piece is clear. But who is the winner? Is it Mia?'), ('c1m', 'm', 'It is not me!'),
    ('c2', 't', 'One more piece of the photo! Tap it!'), ('c2b', 't', 'Something black! Is it Ben?'), ('c2m', 'b', 'It is not me! My shirt is blue!'),
    ('c3', 't', 'The blur lost something! Tap it!'), ('c3b', 't', 'A black and white feather! Is it Kim?'), ('c3m', 'm', 'It is not me! I have no feathers!'),
    ('c4', 't', 'Oh! A big, big shadow! Who is it? Tap it!'), ('c4b', 't', 'Now the photo is nearly clear! Tap it!'),
    ('h1', 't', 'It is the little magpie! The little magpie is the winner!'), ('h2', 'p', 'Hello! I was so fast!'), ('h3', 'v', 'Bird! Come and get the cup! Bird!'), ('h4', 'p', 'Me! Me! Me! Me!'), ('h5', 't', 'Oh no! Ten birds! Bird can be any bird!'), ('h6', 'p', 'I need a name!'), ('h7', 't', 'Pick a name for the winner!'),
    ('b4', 't', 'Now let us all cheer for the winner!'), ('z1', 'p', 'Oh no! Where is the cup?'), ('z2', 't', 'The cup is gone! See you next time!')]: line(k, sp, t)
for n in ['Pip', 'Dot', 'Zip']: call(n); line('p_' + n, 't', 'Write the name %s on the cup! Tap the right letter!' % n); cap('e5_' + n, n); line('v_' + n, 'v', 'And the winner is... %s!' % n); line('m_' + n, 'p', 'That is me! I am %s! Thank you!' % n)
assert not any('blank' in t.lower() for _, _, t in L)
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines')
