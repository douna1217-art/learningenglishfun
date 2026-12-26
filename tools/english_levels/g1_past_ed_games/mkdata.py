# Items and voice lines of the four games of "Why Is Dino So Big?" (the past with ed, Grade 1, L.1.1.e).
# The games only practise: one short task, one short explanation after a mistake. Example sentences have no Chinese.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
cap = lambda s: s[0].upper() + s[1:]
# game 1: Yesterday Lens. Four places in the garden: the trace of this sentence, the same action still going on, two other traces
FILM = {'dog': ('the girls washed the dog', '女孩们给小狗洗了澡'), 'gate': ('the king painted the gate', '国王给大门刷了漆'), 'row': ('the farmer planted the flowers', '农夫种了花'), 'mud': ('the boys stomped in the mud', '男孩们在泥里跺了脚'),
        'win': ('Dino kicked the ball', '小恐龙踢了球'), 'rope': ('Dino pulled the rope', '小恐龙拉了绳子'), 'box': ('Dino opened the box', '小恐龙打开了箱子')}
for i, a, s, b, v, r, O, now, zh, q in [('wash', 'dog', 'The girls', 'wash', 'washed', 'the dog', ['win', 'rope'], 'The girls wash the dog now.', '女孩们正在给小狗洗澡', 'The dog is clean, and the tub is empty. The action is over.'),
    ('paint', 'gate', 'The king', 'paints', 'painted', 'the gate', ['row', 'box'], 'The king paints the gate now.', '国王正在给大门刷漆', 'The gate is green, and the paint is dry. The action is over.'),
    ('plant', 'row', 'The farmer', 'plants', 'planted', 'the flowers', ['gate', 'win'], 'The farmer plants the flowers now.', '农夫正在种花', 'All the flowers stand in a row. The action is over.'),
    ('stomp', 'mud', 'The boys', 'stomp', 'stomped', 'in the mud', ['dog', 'box'], 'The boys stomp in the mud now.', '男孩们正在泥里跺脚', 'The boots are full of mud, and the boys are not there any more. The action is over.')]:
    t = '%s %s %s!' % (s, v, r); line('q1_' + i, 't', t); ex('e1_%s_now' % i, now + ' It is not over!', zh + '，还没有结束呢！')
    for o in O: ex('e1_%s_%s' % (i, o), 'In this film, %s. But we look for: %s!' % (FILM[o][0], v), '这部电影里，%s。可是我们要找的是 %s！' % (FILM[o][1], v))
    D['G1'].append(dict(id=i, s=s, v=v, r=r, ans=a, opts=[a, 'now'] + O, tag='a', q='%s %s ☐ %s!' % (q, s, r), ro=[v, b], ra=v, vt=t))
# game 2: Time Cable Car. The word drives the car: ed = the gray valley of yesterday, without ed = the valley of now
for i, t, s, w, v, r in [('drum', 'Yesterday', 'Dino', 'plays', 'played', 'the drum'), ('ball', 'Now', 'Dino', 'kicks', 'kicked', 'the ball'), ('cart', 'Yesterday', 'the girls', 'pull', 'pulled', 'the cart'), ('dog', 'Now', 'the girls', 'wash', 'washed', 'the dog')]:
    a = v if t == 'Yesterday' else w; o = w if a == v else v; G['q2_' + i] = ['%s, %s' % (t, s), r + '!']; T = '%s, %s %s %s!' % (t, s, a, r); line('a2_' + i, 't', T)
    if t == 'Yesterday': ex('e2_' + i, cap(o) + ' is for now. But look at the word yesterday! The action is over!', '%s 说的是现在。看看 Yesterday 这个词，动作已经结束了！' % o)
    else: ex('e2_' + i, 'With e d, the action is over. But look at the word now!', '加 ed 表示动作已经结束。可是看看 Now 这个词！')
    D['G2'].append(dict(id=i, t=t, s=s, r=r, w=w, v=v, ans=a, opts=[w, v], tag='b', q='%s, %s ☐ %s!' % (t, s, r), ro=[w, v], ra=a, vt=T))
# game 3: Memory Cloud. Only one verb explains the trace
for i, r, O, E, q in [('row', 'the flowers', ['planted', 'kicked', 'cooked'], {'kicked': ('Kicked? But the new flowers stand in a row, and here is a spade!', '踢了花？可是新种的花整整齐齐站成一排，旁边还有一把铲子！'), 'cooked': ('Cooked? But I see no pot! Look at the new flowers and the spade!', '煮了花？可是这里没有锅！看看这排新种的花和铲子！')}, 'Look! New flowers in a row, and a spade!'),
    ('rope', 'the rope', ['pulled', 'washed', 'cooked'], {'washed': ('Washed? But the rope is dry! And it is in two pieces!', '洗了绳子？可是绳子是干的！而且变成了两截！'), 'cooked': ('Cooked? But I see no pot! And the rope is in two pieces!', '煮了绳子？可是这里没有锅！而且绳子变成了两截！')}, 'Look! The rope is in two pieces!'),
    ('ball', 'the ball', ['kicked', 'planted', 'watered'], {'planted': ('Planted? But the ball is not in the garden! Look at the hole in the window!', '种了球？可是球不在花园的土里！看看窗户上的洞！'), 'watered': ('Watered? But the ball is dry! Look at the hole in the window!', '给球浇了水？可是球是干的！看看窗户上的洞！')}, 'Look! A hole in the window, and a ball in the house!'),
    ('cart', 'the cart', ['painted', 'opened', 'cooked'], {'opened': ('Opened? But this cart has no door! Look at the stripes and the brush!', '打开了小车？可是这辆小车没有门！看看这些彩条和刷子！'), 'cooked': ('Cooked? But I see no pot! Look at the stripes and the brush!', '煮了小车？可是这里没有锅！看看这些彩条和刷子！')}, 'Look! New stripes on the cart, and a brush!')]:
    G['q3_' + i] = ['Yesterday, Dino', r + '!']; T = 'Yesterday, Dino %s %s!' % (O[0], r); line('a3_' + i, 't', T)
    for o, (e, z) in E.items(): ex('e3_%s_%s' % (i, o), e, z)
    D['G3'].append(dict(id=i, r=r, ans=O[0], opts=O, tag='c', q='%s Yesterday, Dino ☐ %s!' % (q, r), ro=O, ra=O[0], vt=T))
# game 4: Party Street. Is it still going on? T: the thing to join in, the thing to tidy up
for i, s, w, v, over, T, zh, q in [('band', 'The band', 'plays', 'played', 0, ['drum', 'broom'], '乐队正在演奏', 'Listen! We hear the music now.'), ('king', 'The king', 'cooks', 'cooked', 1, ['spoon', 'sponge'], '', 'The soup is ready, and the pot is dirty. The action is over.'),
    ('girls', 'The girls', 'paint', 'painted', 1, ['brush', 'bucket'], '', 'The picture is ready, and the brushes are dirty. The action is over.'), ('ducks', 'The ducks', 'splash', 'splashed', 0, ['ring', 'mop'], '鸭子们正在玩水', 'Look! The water flies now.')]:
    t = '%s %s!' % (s, v if over else w); line('q4_' + i, 't', t)
    if over: ex('e4_' + i, '%s has e d: the action is over!' % cap(v), '%s 有 ed，动作已经结束了！' % v)
    else: ex('e4_' + i, 'Look at %s: there is no e d! It is not over!' % w, '看 %s：没有 ed，%s，还没有结束！' % (w, zh))
    D['G4'].append(dict(id=i, s=s, w=w, v=v, over=over, ans=T[over], opts=T, tag='d', q='%s %s ☐!' % (q, s), ro=[w, v], ra=v if over else w, vt=t))
for k, sp, t in [('i1', 't', 'Listen! Put the lens on the right place!'), ('i2', 't', 'Which word? It drives the cable car!'), ('i3', 't', 'Help Dino! Which word fits the picture?'), ('i4', 't', 'Read the bubble! What does Dino need?'),
    ('fin1', 't', 'Four photos of yesterday! And Dino is smaller!'), ('fin2', 't', 'What a ride! Dino is smaller again!'), ('fin3', 't', 'Now Dino remembers the garden! Hooray!'), ('fin4', 't', 'All the photos are here! What a party!'),
    ('c1', 't', 'Look! Something is behind the bush! Tap it!'), ('c1b', 't', "The pieces of Dino's little bed! Now we can mend it!"), ('c2', 't', 'A box for Dino! Open it!'), ('c2b', 't', 'New sticks for the bed! Thank you, friends!'), ('c3', 't', 'A letter for Dino! Open it!'), ('c3b', 't', 'A thank-you party! Come to Party Street!'), ('c4', 't', 'The snail is still very big! Tap the snail!'), ('c4b', 't', 'Now the snail is small again! And Dino?'),
    ('g0', 't', "Dino is still a little too big! But first, a slide! Tap Dino's back!"), ('g1', 'm', 'Wheee!'), ('g2', 't', "Now we help Dino! Tap the last photo!"), ('g3', 't', 'Yesterday, Dino helped us!'), ('g4', 't', 'Dino is small again! And the little bed fits!'),
    ('n1', 't', 'Listen! The clock! It is midnight!'), ('n2', 't', 'Now it is over. Yesterday, we played!'), ('n3', 't', 'And now, Dino sleeps. Good night!'), ('tz1', 't', "Look! A light in the dark! It is the wizard's crystal ball!"), ('tz2', 'w', 'Tomorrow, Dino will ...')]: line(k, sp, t)
bad = re.compile(r"\b(did|went|ate|slept|grew|was|were|had|got|came|burst|torn|made|he|she|him|her|his|its|blank)\b", re.I); assert not [t for _, _, t in L if bad.search(t)], [t for _, _, t in L if bad.search(t)]
assert not re.search('[他她它]', json.dumps(D, ensure_ascii=False))
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
