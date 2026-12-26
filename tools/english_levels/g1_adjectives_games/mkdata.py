# Items and voice lines of the four games of "Lost! What Kind of Pet?" (adjective + noun, Grade 1, L.1.1.f).
# The games only practise: one short task, one sentence of explanation after a mistake. Example sentences have no Chinese.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
# game 1: The Pet Bus. Listen; exactly one of the pets that walk past fits. walkers: key, kind, colour, size
for i, t, adj, W, E, q, ro, ra in [
    ('cat', 'The white cat!', ['white'], [('white', 'cat', 'white', .9), ('black', 'cat', 'black', .9)], {'black': ('This cat is black, not white!', '这只猫是黑色的，不是 white！')}, 'The cat is like snow. The ☐ cat!', ['white', 'black'], 'white'),
    ('dog', 'The small dog!', ['small'], [('small', 'dog', 'black', .62), ('big', 'dog', 'black', 1.3)], {'big': ('This dog is big, not small!', '这只狗很大，不是 small！')}, 'The dog fits into a cup. The ☐ dog!', ['small', 'big'], 'small'),
    ('sbd', 'The small brown dog!', ['small', 'brown'], [('sb', 'dog', 'brown', .62), ('bb', 'dog', 'brown', 1.3), ('sw', 'dog', 'white', .62)], {'bb': ('This dog is brown, but it is big, not small!', '这只狗是棕色的，可是它很大，不是 small！'), 'sw': ('This dog is small, but it is white, not brown!', '这只狗很小，可是它是白色的，不是 brown！')}, 'The dog is small and looks like chocolate. The small ☐ dog!', ['brown', 'white'], 'brown'),
    ('lgs', 'The long green snake!', ['long', 'green'], [('lg', 'snake', 'green', 1), ('sg', 'snake', 'green', 0), ('lr', 'snake', 'red', 1)], {'sg': ('This snake is green, but it is short, not long!', '这条蛇是绿色的，可是它很短，不是 long！'), 'lr': ('This snake is long, but it is red, not green!', '这条蛇很长，可是它是红色的，不是 green！')}, 'The green snake is as long as the bus. The ☐ green snake!', ['long', 'short'], 'long')]:
    line('q1_' + i, 't', t)
    for k, (en, zh) in E.items(): ex('e1_%s_%s' % (i, k), en, zh)
    D['G1'].append(dict(id=i, t=t[:-1], adj=adj, W=W, ans=W[0][0], opts=[w[0] for w in W], tag='a', q=q, ro=ro, ra=ra, vt=t))
# game 2: Magic Sponges. The photo of the owner shows what kind
for i, n, O, a, E, q, ro in [
    ('par', 'parrot', ['red', 'green', 'blue'], 'red', {'green': ('This parrot is green, but look at the colour in the photo!', '这只鹦鹉是绿色的，可是看看照片里的颜色！'), 'blue': ('This parrot is blue, but look at the colour in the photo!', '这只鹦鹉是蓝色的，可是看看照片里的颜色！')}, 'The parrot looks like a tomato. A ☐ parrot!', None),
    ('dog', 'dog', ['happy', 'sad', 'green'], 'happy', {'sad': ('This dog is sad, but look at the face in the photo!', '这只狗很伤心，可是看看照片里的表情！'), 'green': ('This dog is green, but no dog in the photo is green!', '这只狗是绿色的，可是照片里的狗不是绿色的！')}, 'The dog smiles and jumps. A ☐ dog!', None),
    ('pig', 'pig', ['small', 'big', 'wet'], 'small', {'big': ('This pig is big, but the pig in the photo fits into the bucket!', '这只猪很大，可是照片里的猪都能装进水桶！'), 'wet': ('This pig is wet, but the pig in the photo is dry!', '这只猪湿淋淋的，可是照片里的猪是干的！')}, 'The pig fits into a shoe. A ☐ pig!', ['small', 'big']),
    ('shp', 'sheep', ['soft', 'hard', 'wet'], 'soft', {'hard': ('This sheep is hard, but in the photo, the bird sinks into the wool!', '这只羊硬邦邦的，可是照片里小鸟都陷进羊毛里了！'), 'wet': ('This sheep is wet, but the wool in the photo is dry!', '这只羊湿淋淋的，可是照片里的羊毛是干的！')}, 'The bird sinks into the wool. A ☐ sheep!', ['soft', 'hard'])]:
    G['q2_' + i] = ['I want a', n + '!']; T = 'I want a %s %s!' % (a, n); line('a2_' + i, 't', T)
    for k, (en, zh) in E.items(): ex('e2_%s_%s' % (i, k), en, zh)
    D['G2'].append(dict(id=i, n=n, opts=O, ans=a, tag='b', q=q, ro=ro or O, ra=a, vt=T))
# game 3: The Dark Tree House. Up to three words of the sentence are lanterns
for i, t, O, a, E in [
    ('snk', 'The long snake hides.', ['long', 'snake', 'hides'], 'long', {'snake': ('Snake is the noun, and there are two snakes!', 'snake 是名词，可是这儿有两条蛇！'), 'hides': ('Hides tells what the snake does, not what kind!', 'hides 说的是蛇在做什么，不是“什么样的”！')}),
    ('mky', 'The monkey has a small ball.', ['monkey', 'small', 'ball'], 'small', {'monkey': ('Monkey is a noun, and there are two monkeys!', 'monkey 是名词，可是这儿有两只猴子！'), 'ball': ('Ball is a noun, and there are two balls!', 'ball 是名词，可是这儿有两个球！')}),
    ('cat', 'Look, a wet cat!', ['Look', 'wet', 'cat'], 'wet', {'Look': ('Look tells you what to do, not what kind!', 'Look 是叫你看，不是说“什么样的”！'), 'cat': ('Cat is the noun, and there are two cats!', 'cat 是名词，可是这儿有两只猫！')}),
    ('frg', 'The frog has a round hat.', ['frog', 'round', 'hat'], 'round', {'frog': ('Frog is a noun, and there are two frogs!', 'frog 是名词，可是这儿有两只青蛙！'), 'hat': ('Hat is a noun, and there are two hats!', 'hat 是名词，可是这儿有两顶帽子！')})]:
    line('q3_' + i, 't', t)
    for k, (en, zh) in E.items(): ex('e3_%s_%s' % (i, k), en, zh)
    D['G3'].append(dict(id=i, t=t, opts=O, ans=a, tag='c', q=t + ' Which word tells what kind?', ro=O, ra=a, vt=t))
# game 4: The Clay Pet. Pull one part to one of two ends (0 = the first word, 1 = the second)
for i, t, w, O, en, zh, q, vt in [
    ('e', 'Long ears!', 'long', ['short', 'long'], 'These ears are short, not long!', '这两只耳朵很短，不是 long！', 'The ears of a rabbit! ☐ ears!', 'Long ears!'),
    ('t', 'A short tail!', 'short', ['short', 'long'], 'This tail is long, not short!', '这条尾巴很长，不是 short！', 'The tail of a rabbit! A ☐ tail!', 'A short tail!'),
    ('n', 'A big nose!', 'big', ['small', 'big'], 'This nose is small, not big!', '这个鼻子很小，不是 big！', 'The nose of an elephant! A ☐ nose!', 'A big nose!'),
    ('m', 'A happy mouth!', 'happy', ['sad', 'happy'], 'This mouth is sad, not happy!', '这张嘴很伤心，不是 happy！', 'The pet smiles! A ☐ mouth!', 'A happy mouth!')]:
    line('q4_' + i, 't', t); ex('e4_' + i, en, zh)
    D['G4'].append(dict(id=i, t=t[:-1], w=w, ans=w, opts=O, tag='d', q=q, ro=O, ra=w, vt=vt))
SZ = ['big', 'small']; CO = ['red', 'green', 'blue']
for k, sp, t in [('i1', 't', 'Listen! Which pet goes on the bus?'), ('i2', 't', 'Look at the photo! Which sponge fits?'), ('i3', 't', 'Which word tells what kind? Tap the lantern!'), ('i4', 't', 'Listen! Pull the clay!'), ('i4a', 't', 'One pet has no photo. We make it from clay! Tap the clay!'), ('i4b', 't', 'A round head!'),
    ('fin1', 't', 'The pet bus is full! Off to the show!'), ('fin2', 't', 'Four pets are ready for the show!'), ('fin3', 't', 'Hello, everybody! Off to the show!'), ('fin4', 't', 'It is alive! Off to the show!'),
    ('f1', 't', 'The blue butterfly flies to the pet wash!'), ('f2', 't', 'Now it flies to a dark tree house!'), ('f3', 't', 'And now to the wizard!'), ('f4', 't', 'The pet show starts!'),
    ('g1', 't', 'The happy dog!'), ('g2', 't', 'The small pig!'), ('g3', 't', 'The long snake!'), ('g4', 't', 'And our round clay pet!'), ('g5', 't', 'The cup goes to the blue butterfly!'), ('g6', 'm', 'Help! What a big cup!'), ('g7', 'm', 'And what kind of pet do you want?')] + \
    [('p_' + s, 't', 'A %s pet!' % s) for s in SZ] + [('p_%s_%s' % (s, c), 't', 'A %s %s pet!' % (s, c)) for s in SZ for c in CO] + [('g8', 't', 'Now your pet can dance!'), ('tz1', 't', 'Look! What is under the cloth?')]: line(k, sp, t)
G['tz2'] = ['I have a', '']; G['tz3'] = ['I have an', '']
bad = re.compile(r"\b(will|he|she|him|her|his|hers|blank|bigger|smaller|gray|grey)\b|'ll", re.I); assert not [t for _, _, t in L if bad.search(t)], [t for _, _, t in L if bad.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
