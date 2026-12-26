# Items and voice lines of the four games of "What Will Dino Do?" (will + plain verb, Grade 1, L.1.1.e).
# The games only practise: one short task, one short explanation after a mistake. Example sentences have no Chinese.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
cap = lambda s: s[0].upper() + s[1:]
# game 1: Bag or Dino? Is the weather here now (on Dino), or not here yet (into the bag)?
for i, s, v, o, ans, th, nm, en, zh, q in [
    ('rain', 'It', 'rains', 'will rain', 'dino', 'umb', 'umbrella', 'It rains now. Dino needs the umbrella now!', '因为现在正在下雨，所以小恐龙现在就要用伞。', 'The street is wet, and Dino opens the umbrella now.'),
    ('sun', 'The sun', 'will shine', 'shines', 'bag', 'hat', 'hat', 'The sun will shine later. The hat is for later!', '因为太阳以后才出来，所以帽子先放进书包，以后再戴。', 'Dino looks up and sees only rain. The sun hat waits in the bag.'),
    ('wind', 'The wind', 'will blow', 'blows', 'bag', 'scf', 'scarf', 'The wind will blow later. The scarf is for later!', '因为风以后才来，所以围巾先放进书包，以后再围。', 'All the leaves are still. The scarf waits in the bag.'),
    ('blow', 'The wind', 'blows', 'will blow', 'dino', 'scf', 'scarf', 'The wind blows now. Dino needs the scarf now!', '因为现在刮风了，所以小恐龙现在就要围围巾。', 'The leaves fly, and Dino needs the scarf now.')]:
    t = '%s %s!' % (s, v); line('q1_' + i, 't', '%s The %s, now or later?' % (t, nm)); line('w1_' + i, 't', en)
    ex('e1_' + i, en + (' Tap Dino!' if ans == 'dino' else ' Tap the bag!'), zh + ('点小恐龙！' if ans == 'dino' else '点书包！'))
    D['G1'].append(dict(id=i, s=s, v=v, ans=ans, opts=['bag', 'dino'], th=th, nm=nm, why=en, whz=zh, tag='a', q='%s %s ☐!' % (q, s), ro=[v, o], ra=v, vt=t))
# game 2: The Time Bus. Three gates with three forms of the verb; the first word of the sentence tells which one
for i, t, s, r, O, a in [('row', 'Yesterday', 'the boys', 'the flowers', ['watered', 'water', 'will water'], 0), ('dad', 'Now', 'Dad', 'breakfast', ['cooked', 'cooks', 'will cook'], 1),
    ('wall', 'Tomorrow', 'the girls', 'the wall', ['painted', 'paint', 'will paint'], 2), ('king', 'Tomorrow', 'the king', 'the drum', ['played', 'plays', 'will play'], 2)]:
    G['q2_' + i] = ['%s, %s' % (t, s), r + '!']; T = '%s, %s %s %s!' % (t, s, O[a], r); line('a2_' + i, 't', T); w = t.lower()
    Z = ['%s 说的是已经结束的事。', '%s 说的是现在。', '%s 说的是还没到的事。']
    E = ['With e d, the action is over.', '%s is for now.' % cap(O[1]), 'With will, the action is not here yet.']
    for j in range(3):
        if j != a: ex('e2_%s_%d' % (i, j), '%s But look at the word %s!' % (E[j], w), Z[j] % O[j] + '可是看看 %s 这个词！' % t)
    D['G2'].append(dict(id=i, t=t, s=s, r=r, v=O[a], opts=O, ans=O[a], tag='b', q='%s, %s ☐ %s!' % (t, s, r), ro=O, ra=O[a], vt=T))
# game 3: Just in Time. Three of a kind: about to fall, falling, safe
for i, n, zn, a in [('cup', 'cup', '杯子', 'will'), ('block', 'block', '积木', 'falls'), ('ball', 'ball', '球', 'falls'), ('loon', 'balloon', '气球', 'will')]:
    v = 'will fall' if a == 'will' else 'falls'; t = 'The %s %s!' % (n, v); line('q3_' + i, 't', t)
    if a == 'will': ex('e3_%s_falls' % i, 'This %s falls now! But will fall means: not yet!' % n, '这个%s现在就在往下掉！will fall 说的是：还没掉，等一下才会掉！' % zn)
    else: ex('e3_%s_will' % i, 'This %s is not in the air yet! But falls means: now!' % n, '这个%s还没掉下来！falls 说的是：现在正在掉！' % zn)
    ex('e3_%s_safe' % i, 'This %s is safe! It stands still!' % n if n != 'balloon' else 'This balloon is safe! The string is strong!', '这个%s很安全，稳稳的，不会掉！' % zn)
    D['G3'].append(dict(id=i, n=n, v=v, ans=a, opts=['will', 'falls', 'safe'], tag='c', q=('The %s is still on the shelf, but not for long! The %s ☐!' if a == 'will' else 'Look! The %s is in the air now! The %s ☐!') % (n, n), ro=['will fall', 'falls'], ra=v, vt=t))
# game 4: The Class Photo. A short film: before, during, after; press at the moment of the sentence
for i, s, r, F, a, H in [('box', 'Ben', 'the lunch box', ['will open', 'opens', 'opened'], 0, None), ('star', 'Mia', 'a star', ['will paint', 'paints', 'painted'], 1, None),
    ('brush', 'The girls', 'the brushes', ['will wash', 'wash', 'washed'], 2, None), ('goal', 'Dino', 'the ball', ['will kick', 'kicks', 'kicked'], 0, None)]:
    t = '%s %s %s!' % (s, F[a], r); line('q4_' + i, 't', t)
    M = [('Too early! %s is not here yet!', '太早了！%s 说的是还没到的事！'), ('In this picture, %s %s now!', '这张照片里，动作正在进行：%s！'), ('Too late! In this picture, the action is over!', '太晚了！这张照片里，动作已经结束了！')]
    for j in range(3):
        if j == a: continue
        k = 'e4_%s_%d' % (i, j)
        if j == 0: ex(k, 'Too early! In this picture, the action is not here yet!', '太早了！这张照片里，动作还没开始呢！')
        elif j == 2: ex(k, 'Too late! In this picture, the action is over!', '太晚了！这张照片里，动作已经结束了！')
        else: ex(k, ('Too late! ' if a == 0 else 'Too early! ') + 'In this picture, %s %s now!' % (s if s in ('Ben', 'Mia', 'Dino') else s.lower(), F[1]), ('太晚了！' if a == 0 else '太早了！') + '这张照片里，动作正在进行：%s！' % F[1])
    D['G4'].append(dict(id=i, s=s, r=r, F=F, a=a, v=F[a], ans=str(a), opts=['0', '1', '2'], tag='d', q=['The action is not here yet.', 'Look! The action is here now.', 'The action is over.'][a] + ' %s ☐ %s!' % (s, r), ro=F, ra=F[a], vt=t))
for k, sp, t in [('i1', 't', 'Dino goes to school! Here are an umbrella, a hat, and a scarf. What does Dino need now? What is for later?'), ('i2', 't', 'Which gate? Tap it, and the bus drives in!'), ('i3', 't', 'Listen! Help Dino! Tap the right thing!'), ('i4', 't', 'Listen! Press the camera at the right moment!'),
    ('fin1', 't', 'Now Dino is ready! Off to the bus!'), ('fin2', 't', 'Now, Dino starts school!'), ('fin3', 't', 'Everything is safe! What a tower!'), ('fin4', 't', 'What a book! Four new photos!'),
    ('c1', 't', 'Look! The school bus is here! Tap the door!'), ('c1b', 't', 'Hop on, Dino!'), ('c2', 't', 'Here is the school! Ring the bell!'), ('c2b', 't', 'Ben and Mia open the door! Hello, Dino!'), ('c3', 't', 'A big box for the class! Open it!'), ('c3b', 't', 'A camera! Smile, everybody!'), ('c4', 't', "Dino's book is full of photos! Open it!"), ('c4b', 't', 'But look! The last page is empty! Why?'),
    ('g0', 't', 'School is over! And look, no rain! Tap the bag!'), ('g1', 't', 'Now, the sun shines! Dino needs the hat now!'), ('g2', 't', 'And who waits at the gate?'), ('g3', 't', 'Everybody! Just like in the crystal ball!'), ('g3b', 'c', 'Hello, Dino!'), ('g4', 't', 'Oh! The snail!'), ('g5', 't', 'The snail jumps!'),
    ('g6', 't', 'The last page is empty. Tomorrow is not here yet, and you can choose! Tap one!'), ('g7a', 'w', 'Tomorrow, you will paint!'), ('g7b', 'w', 'Tomorrow, you will jump!'), ('g7c', 'w', 'Tomorrow, you will play ball!'), ('g8', 'w', 'Tomorrow, the ball will open!'),
    ('tz1', 't', 'Look! A wet sign at the gate!'), ('tz2', 't', 'Lost! My pet is big and ...')]: line(k, sp, t)
bad = re.compile(r"\b(did|went|ate|slept|grew|was|were|had|got|came|fell|told|thought|stood|took|made|won't|going|he|she|him|her|his|hers|blank)\b|'ll", re.I); assert not [t for _, _, t in L if bad.search(t)], [t for _, _, t in L if bad.search(t)]
assert not re.search('[他她它]', json.dumps(D, ensure_ascii=False))
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
