# Items and voice lines of the four games of "Where Is the Cup?" (possessive nouns with 's; Grade 1, L.1.1.b).
# The games only practise: one short task, one sentence after a mistake. Example phrases have no Chinese.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def ex(k, en, zh): D['X'][k] = [line(k, 't', en), en.replace("'", '’'), zh]
Z = dict(cow='奶牛', duck='鸭子', pig='小猪', dog='小狗', cat='小猫', hat='帽子', umbrella='雨伞', bike='自行车', boat='小船', bed='床', farmer='农民', teacher='老师')
# game 1: Trampoline Catch. Tap the owner; in the last two rounds the thing is a toy animal and the real animal stands there, too
for own, thg, O in [('cow', 'hat', ['cow', 'duck', 'pig']), ('pig', 'umbrella', ['dog', 'pig', 'cow']), ('cow', 'duck', ['duck', 'cow', 'dog']), ('duck', 'cow', ['cow', 'pig', 'duck'])]:
    id = own + '_' + thg; ph = "the %s's %s" % (own, thg); line('q1_' + id, 't', ph[0].upper() + ph[1:] + '!')
    for o in O:
        if o == own: continue
        if o == thg: ex('e1_%s_%s' % (id, o), "The %s is only the toy! Look at apostrophe s: %s. The %s is the owner!" % (o, ph, own), '%s在这里只是玩具！看撇号 s 跟着谁，谁就是主人！' % Z[o])
        else: ex('e1_%s_%s' % (id, o), "Not the %s! Look at apostrophe s: %s. The %s is the owner!" % (o, ph, own), '不是%s的！看撇号 s 跟着谁，谁就是主人！' % Z[o])
    D['G1'].append(dict(id=id, w=own, thg=thg, tag='b' if thg in Z and thg in ('cow', 'duck') else 'a', q="%s. Who is the owner?" % (ph[0].upper() + ph[1:]), ans=own, opts=O, vt="The %s is the owner: %s." % (own, ph)))
# game 2: Runaway Tails. A: the animals without a tail; T: the tails that run around
for own, A, T in [('pig', ['pig'], ['pig', 'cat', 'dog', 'cow', 'peacock']), ('cat', ['cat'], ['cat', 'dog', 'cow', 'peacock', 'duck']), ('cow', ['dog', 'cow', 'duck'], ['cow', 'dog', 'peacock', 'duck']), ('duck', ['dog', 'duck'], ['duck', 'dog', 'peacock'])]:
    ph = "the %s's tail" % own; line('q2_' + own, 't', ph[0].upper() + ph[1:] + '!')
    for t in T:
        if t != own: ex('e2_%s_%s' % (own, t), "Oh no, the %s's tail! We need %s. The %s is the owner!" % (t, ph, own), '抓错尾巴啦！看撇号 s 前面是谁，就抓谁的尾巴！')
    D['G2'].append(dict(id=own, w=own, A=A, T=T, tag='a', q="%s. Whose tail do we need?" % (ph[0].upper() + ph[1:]), ans=own, opts=T[:4], vt="We need %s." % ph))
# game 3: Bubble Submarine. The word with or without 's; a: before the gap, b: behind it
for id, a, b, own, s, act in [('map', 'This is', 'map.', 'Kim', 1, ''), ('waves', '', 'waves.', 'Ben', 0, 'Waves'), ('swims', 'The', 'swims.', 'dog', 0, 'Swims'), ('boat', 'I see the', 'boat.', 'duck', 1, '')]:
    ans = own + ("'s" if s else ''); full = (a + ' ' + ans + ' ' + b).strip(); if_ = b[:-1]; W = own if own[0].isupper() else 'the ' + own
    line('s3_' + id, 't', full)
    if s: ex('e3_' + id, "The %s has an owner: %s! The owner needs apostrophe s." % (if_, W), '这个东西有主人！主人的后面要加撇号 s。')
    else: ex('e3_' + id, "%s is an action, not a thing! %s is not an owner here. No apostrophe s!" % (act, W[0].upper() + W[1:]), '这里后面是动作，不是东西！%s 不是主人，不加撇号 s。' % own)
    D['G3'].append(dict(id=id, a=a, b=b, own=own, s=s, tag='c', q='%s ☐ %s Which fits?' % (a, b), ans=ans, opts=[own, own + "'s"], vt=full))
# game 4: My Upside-Down Film. Which title fits the picture?
for thg, A, act in [('bike', ['dog', 'cat'], 'rides'), ('umbrella', ['pig', 'farmer'], 'holds'), ('boat', ['duck', 'cat'], 'sits in'), ('bed', ['cow', 'teacher'], 'sleeps in')]:
    for o in A:
        line('w_' + o, 't', o.capitalize() + '.'); line('s4_%s_%s' % (thg, o), 't', 'The %s %s the %s.' % (o, act, thg)); line('p4_%s_%s' % (thg, o), 't', "The %s's %s!" % (o, thg)); line('u4_%s_%s' % (thg, o), 't', "The %s's %s!" % (thg, o))
        ex('e4_%s_%s' % (thg, o), "The %s's %s? Then the %s is the owner! First the owner, then the thing." % (thg, o, thg), '这样%s就成了主人！先说主人，再说东西。' % Z[thg])
    D['G4'].append(dict(id=thg, thg=thg, A=A, act=act, tag='b'))
NM = ['Pip', 'Dot', 'Zip']
for k, sp, t in [('i1', 't', 'Tap the owner!'), ('i2', 't', 'The tails run away! Catch the right tail!'), ('i3', 't', 'Dive! Follow the wet prints!'), ('i3b', 't', 'A door! Which bubble fits?'), ('fin2', 't', 'All the tails are back!'), ('i4', 't', 'You are the film director!'), ('pwho', 't', 'Who is in the film? Pick one!'), ('i4b', 't', 'Which title fits the picture?'), ('act', 'v', 'Action!'), ('film', 't', 'And now, your own film! Enjoy!'), ('oops', 't', 'Oops! Now the film is upside down!'),
    ('c1', 't', 'Look, a wet print! Tap it!'), ('c1b', 't', 'Three long toes! Is it the duck?'), ('c1m', 'm', 'Not my foot!'),
    ('c2', 't', 'What hangs here? Tap it!'), ('c2b', 't', 'A wet green towel! Is it the pig?'), ('c2m', 'b', 'Not my towel!'),
    ('c3', 't', 'Listen! Somebody sings in the bubbles! Tap them!'), ('c3s', 'k', 'La, la, la!'), ('c3b', 't', 'What a funny song! Is it the dog?'), ('c3m', 'd', 'Not my song!'),
    ('g0', 't', 'Who has the cup? What do you think?'), ('g1', 't', 'Good guess! Now look at the pond!'), ('g2', 't', 'So many bubbles! Pop them!'), ('f1', 'k', 'La, la, la! Oh! Hello!'),
    ('g_duck', 't', 'Surprise! Not the duck! It was the little frog!'), ('g_dog', 't', 'Surprise! Not the dog! It was the little frog!'), ('g_pig', 't', 'Surprise! Not the pig! It was the little frog!'),
    ('h1', 'p', 'Hey! That is my cup!'), ('f3', 'k', 'Oh! Sorry! But where can I take a bath now?'), ('h3', 't', 'Mia and Mo have an idea! Which sign fits?'), ('f4', 'k', "The frog's bath! That is my bath! Thank you!"), ('b4', 't', 'Now let us all surf and sing!')]: line(k, sp, t)
ex('e5_bath', "The bath's frog? Then the bath is the owner! First the owner, then the thing.", '这样浴缸就成了主人！先说主人，再说东西。')
for n in NM:
    line('f2_' + n, 'k', 'Your cup? But look! %s! %s is the name of my bathtub!' % (n, n)); line('p_' + n, 't', 'Help the magpie! Which sign shows the owner?'); ex('e5_' + n, "%s is only a name! The owner needs apostrophe s: %s's cup." % (n, n), '%s 只是一个名字！主人的后面要加撇号 s。' % n); line('v_' + n, 't', "%s's cup!" % n)
assert not any('blank' in t.lower() or "it's" in t.lower() for _, _, t in L)
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n')
json.dump({i['id']: [i['a'], i['b']] for i in D['G3']}, open('gaps.json', 'w')); print(len(L), 'lines')
