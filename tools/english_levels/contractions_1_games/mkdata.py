# Items and voice lines of the four games of "The Midnight Accordion" (contractions with am, is, are, Grade 2, L.2.2.c).
# The games only practise: a short task, no rule before the child has tried, one sentence after a mistake, nothing to read after a right answer.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def ex(k, en, zh): D['X'][k] = [line('x_' + k, 't', en), en, zh]
C = dict(im=('I', 'am', 'a', "I'm"), hes=('he', 'is', 'i', "he's"), shes=('she', 'is', 'i', "she's"), its=('it', 'is', 'i', "it's"), youre=('you', 'are', 'a', "you're"), were=('we', 'are', 'a', "we're"), theyre=('they', 'are', 'a', "they're"))
for k, (a, b, c, w) in C.items(): line('l_' + k, 't', a[0].upper() + a[1:] + ' ' + b + '.'); line('s_' + k, 't', w[0].upper() + w[1:] + '!')
# ---------- game 1: Chain Reaction. Which letter flies out? ----------
for k, zh in (('im', '我是'), ('its', '它是'), ('were', '我们是'), ('theyre', '他们是')):
    a, b, c, w = C[k]; o = [c] + [x for x in b if x != c]; o = o if len(o) > 2 else o + [a[-1]]
    D['G1'].append(dict(id=k, zh=zh, q='You squeeze “%s %s” into one short word. Which letter goes out?' % (a, b), ans=c, opts=o, vt='%s %s → %s. The apostrophe takes the place of the letter %s.' % (a, b, w, c)))
ex('am', 'The m stays in the short word. Another letter goes out.', '短词里还有 m，出去的是另一个字母。')
ex('is', 'The s stays in the short word. Another letter goes out.', '短词里还有 s，出去的是另一个字母。')
ex('are', 'R and e stay in the short word. Another letter goes out.', '短词里还有 r 和 e，出去的是另一个字母。')
# ---------- game 2: Piano Stairs. Where does the apostrophe jump in? ----------
for k, zh in (('hes', '他是'), ('shes', '她是'), ('youre', '你是'), ('theyre', '他们是')):
    a, b, c, w = C[k]; A = 'after the ' + a[-1]; o = [A, 'after the ' + a[0]] + (['after the ' + a[-2]] if len(a) > 2 else ['after the ' + b[-1]])
    D['G2'].append(dict(id=k, zh=zh, q='%s %s → one short word. Where does the apostrophe go?' % (a, b), ans=A, opts=o, vt='The apostrophe stands where the letter %s was: %s.' % (c, w)))
ex('in', 'This gap is inside the first word. No letter went out here.', '这个空隙在第一个词里面，这里没有字母出去。')
ex('en', 'This gap is too late. The apostrophe stands where the letter went out.', '这个空隙太靠后了。撇号要站在字母出去的地方。')
# ---------- game 3: Knock, Knock! ----------
def g3(id, w, rest, zh, o, sp='t'):
    W = C[w][3]; W = W[0].upper() + W[1:]
    D['G3'].append(dict(id=id, w=w, rest=rest, zh=zh, o=o, p=line('p_' + id, sp, rest), f=line('f_' + id, sp, W + ' ' + rest), q='☐ %s' % rest, ans=W, opts=[(lambda z: z[0].upper() + z[1:])(C[x][3]) for x in o], vt='%s %s' % (W, rest)))
g3('dad', 'hes', 'my dad.', '是我爸爸。', ['hes', 'shes', 'theyre']); g3('mom', 'shes', 'my mom.', '是我妈妈。', ['shes', 'hes', 'theyre']); g3('drum', 'its', 'a big drum.', '是一面大鼓。', ['its', 'shes', 'theyre'])
g3('fri', 'theyre', 'my friends.', '是我的朋友们。', ['theyre', 'its', 'hes']); g3('mo', 'im', 'Mo!', '是 Mo！（Mo 自己在说话）', ['im', 'youre', 'theyre'], 'm')
ex('hes', "He's is for one man or one boy. Look at the door again.", "He's 说的是一位男士或男孩。再看看门后。"); ex('shes', "She's is for one woman or one girl. Look at the door again.", "She's 说的是一位女士或女孩。再看看门后。")
ex('its', "It's is for one thing. Look at the door again.", "It's 说的是一样东西。再看看门后。"); ex('theyre', "They're is for more than one. Look at the door again.", "They're 说的是不止一个。再看看门后。")
ex('youre', "You're is for the one you talk to. Here Mo talks about Mo.", "You're 说的是听你说话的人。这里是 Mo 在说自己。")
# ---------- game 4: My Midnight Band ----------
D['G4'] = [dict(id='drm', q='Dad has the sticks. “☐ on the drums!”', ans="He's", opts=["He's", "She's", "They're"], vt='he is → he\'s'), dict(id='bas', q='Mom has the bass. “☐ on the bass!”', ans="She's", opts=["She's", "He's", "They're"], vt='she is → she\'s'),
    dict(id='hrn', q='Kim and Mo have the horns. “☐ on the horns!”', ans="They're", opts=["They're", "She's", "It's"], vt="they are → they're"), dict(id='you', q='Grandma talks to you. “☐ the star!”', ans="You're", opts=["You're", "They're", "It's"], vt="you are → you're")]
for k, r in (('drm', 'on the drums!'), ('bas', 'on the bass!')):
    for w in ('hes', 'shes'): line('b_%s_%s' % (k, w), 't', C[w][3].capitalize().replace("'S", "'s") + ' ' + r)
    line('q_' + k, 't', r)
line('b_hrn_theyre', 't', "They're on the horns!"); line('q_hrn', 't', 'on the horns!'); line('b_you_youre', 'g', "You're the star!"); line('q_you', 'g', 'the star!')
ex('w4he', 'Look at the player. One man or boy: he. One woman or girl: she.', '看看乐手：一位男士或男孩用 he，一位女士或女孩用 she。')
ex('w4they', 'Two players are here. Two are more than one.', '这里有两位乐手，两个就不止一个了。')
ex('w4you', 'Grandma talks to you. Which word is for the one you talk to?', '奶奶在对你说话。对着听话的人要用哪个词？')
# ---------- tasks, clues, the end ----------
for k, sp, t in [('guess', 't', 'Midnight! Who plays the accordion? Guess!'), ('g_cat', 't', 'A cat? We will see!'), ('g_owl', 't', 'An owl? We will see!'), ('g_gho', 't', 'A ghost? We will see!'),
    ('i1', 't', 'Pop out the right letter! Start the machine!'), ('i2', 't', 'Jump, little apostrophe! Find your place!'), ('i3', 't', 'Knock, knock! Who is behind the door?'), ('i4', 't', 'Build your band!'),
    ('pdr', 't', 'Who plays the drums?'), ('pba', 't', 'Who plays the bass?'), ('phr', 't', 'Who plays the horns?'), ('pst', 't', 'The star of the band is you! Choose your sign!'),
    ('all', 't', 'One more time! Look at the whole machine!'), ('c1', 't', 'Look, footprints! Tap them!'), ('c1b', 't', 'So many tiny feet!'), ('c2', 't', 'Something is on the piano! Tap it!'), ('c2b', 't', 'Wow! One jump over the whole piano!'),
    ('c3', 't', 'Nobody is here. But the accordion moves! Tap it!'), ('c3b', 't', 'Chirp, chirp? What was that?'), ('c4', 't', 'Four players, but five sounds! Tap the players. Who still makes music?'), ('c4b', 't', 'The band is quiet, but somebody still sings!'),
    ('end', 't', 'It comes from the accordion! Open it! Tap, tap, tap!'), ('e1', 't', 'Something small!'), ('e2', 't', 'Something that jumps!'), ('e3', 't', "They're crickets!"), ('e4', 'k', "Good evening! We're the midnight band!"), ('e5', 't', 'Tiny feet, big jumps, and a song at night!'), ('e6', 'k', 'We live in the accordion. May we play with you?')]: line(k, sp, t)
for g,t in zip(('G1','G2','G3','G4'),'abcd'):
    for x in D[g]: x['tag']=t
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L)); print(len(L), 'lines')
