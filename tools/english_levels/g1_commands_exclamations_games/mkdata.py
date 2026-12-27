# Items and voice lines of the four games of "The Hill That Snores" (command and exclamation, Grade 1, L.1.1.j, L.1.2.b).
# The games only practise. command: tells somebody to do something, verb first; exclamation: a strong feeling, exclamation mark.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; GAP = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
def item(g, i, tag, vt, q, ro, ra, **o): D['G%d' % g].append(dict(id=i, vt=vt, tag=tag, q=q, ro=ro, ra=ra, **o))
# game 1: the giant's remote. W = the command, O = the buttons (small letters)
KIND = {'tree': ('a noun', '名词'), 'mud': ('a noun', '名词'), 'hill': ('a noun', '名词'), 'bird': ('a noun', '名词'), 'tall': ('an adjective', '形容词'), 'yellow': ('an adjective', '形容词'), 'long': ('an adjective', '形容词'), 'green': ('an adjective', '形容词')}
for i, W, O, voice in [
    ('tree', 'Hug the tree .', ['tree', 'hug', 'tall'], 'Oh no! The little tree will fall! What must Hum do?'),
    ('bus', 'Lift the bus .', ['lift', 'yellow', 'mud'], 'The bus is stuck in the mud! What must Hum do?'),
    ('train', 'Pull the train .', ['long', 'hill', 'pull'], 'The train cannot go up the hill! What must Hum do?'),
    ('birds', 'Clap your hands .', ['bird', 'clap', 'green'], 'Birds sleep on the road! Wake them up! What must Hum do?')]:
    W = W.split(' '); v = W[0].lower(); s = ' '.join(W).replace(' .', '.'); rest = ' '.join(W[1:]).replace(' .', '.')
    GAP['q1_' + i] = [voice, rest]; line('a1_' + i, 't', s); item(1, i, 'a', s, 'Start the command: \u2610 ' + rest, O, v, W=W, O=O, v=v)
    for w in O:
        if w != v: ex('e1_%s_%s' % (i, w), 'The word %s is %s. A command starts with a verb. Find the verb!' % (w, KIND[w][0]), '%s 是%s。祈使句用动词开头，找一找动词！' % (w, KIND[w][1]))
# game 2: loud or soft
for i, k, s, voice, en, zh in [
    ('door', '.', 'Please close the door', 'The baby sleeps, and the drum is so loud! Please close the door. Soft, or loud?', 'Too loud! The baby must sleep. A calm command ends with a period. Say it softly!', '太大声了！宝宝要睡觉。平静的祈使句，句末用句号，要轻轻说！'),
    ('fish', '!', 'What a huge fish', 'Look behind the boat! What a huge fish! Soft, or loud?', 'Nobody hears this! What a surprise! An exclamation ends with an exclamation mark. Say it loudly!', '没有人听见！这是很惊讶的感觉。感叹句句末用感叹号，要大声说！'),
    ('stop', '!', 'Stop', 'Mo walks to a deep hole! Stop! Soft, or loud?', 'Mo does not hear this! In danger we shout. A shouted command ends with an exclamation mark!', 'Mo 没听见！有危险时要大喊。大喊的祈使句，句末用感叹号！'),
    ('song', '.', 'Please sing a song', 'The baby cries. Mia can help! Please sing a song. Soft, or loud?', 'Too loud! Now the baby cries more. A calm command ends with a period. Say it softly!', '太大声了，宝宝哭得更厉害了！平静的祈使句，句末用句号，要轻轻说！')]:
    W = s.split(' '); line('q2_' + i, 't', voice); line('a2_' + i, 'ts' if k == '.' else 'tl', s + k); line('w2_' + i, 'tl' if k == '.' else 'ts', s + '.' if k == '!' else s + '!')
    item(2, i, 'b' if s.startswith('What') else 'a', s + k, {'door': 'The baby sleeps: ', 'fish': 'A big surprise: ', 'stop': 'There is danger: ', 'song': 'A calm command: '}[i] + s + ' \u2610', ['.', '!'], k, W=W + [k]); ex('e2_' + i, en, zh)
# game 3: the firework factory. P = the pieces in order, O = the tray
for i, P, O, voice, more in [
    ('giraffe', ['What a', 'tall', 'giraffe'], ['tall', 'giraffe', 'What a'], 'Here is the plan! Load the words, first to last!', {}),
    ('clown', ['What a', 'funny', 'clown'], ['clown', 'What a', 'funny'], 'The next plan! Load the words!', {}),
    ('train', ['What a', 'long', 'train'], ['What an', 'train', 'What a', 'long'], 'Now a train! Load the words!', {'What an': ('The word long starts with a consonant sound. So we say: What a!', 'long 以辅音音素开头，所以用 What a！')}),
    ('robot', ['What an', 'old', 'robot'], ['old', 'What a', 'robot', 'What an'], 'The last plan! Load the words!', {'What a': ('The word old starts with a vowel sound. So we say: What an!', 'old 以元音音素开头，所以用 What an！')})]:
    s = ' '.join(P) + '!'; line('q3_' + i, 't', voice); line('a3_' + i, 't', s); item(3, i, 'b', s, 'What \u2610 ' + ' '.join(P[1:]) + '!', ['a', 'an'], 'an' if i == 'robot' else 'a', P=P, O=O, E={k: 'e3_an_' + i for k in more})
    for k, (en, zh) in more.items(): ex('e3_an_' + i, en, zh)
ex('e3_0', 'This exclamation starts with the word What. Find it!', '这种感叹句用 What 开头，找一找！'); ex('e3_1', 'First the adjective, then the noun! Find the adjective!', '先放形容词，再放名词。找一找形容词！')
ADJ, NOUN = ['big', 'red', 'funny'], ['cat', 'cake', 'fish']; D['F'] = [ADJ, NOUN]
for a in ADJ:
    for n in NOUN: line('o_%s_%s' % (a, n), 't', 'What a %s %s!' % (a, n))
# game 4: the giant foot. O = the marks in the tray
for i, k, s, O, voice, tag, en, zh in [
    ('cat', '?', 'Can you see the cat', ['.', '?', '!'], '', 'c', 'The sentence starts with Can and asks something. A question ends with a question mark!', '句子以 Can 开头，在提问。疑问句句末用问号！'),
    ('gate', '.', 'Please open the gate', ['!', '.', '?'], 'The dog sleeps. ', 'a', 'The dog sleeps, so we ask Hum calmly. A calm command ends with a period!', '小狗在睡觉，要平静地说。平静的祈使句，句末用句号！'),
    ('hole', '!', 'What a deep hole', ['?', '.', '!'], '', 'b', 'The sentence starts with What a and shows a big feeling. An exclamation ends with an exclamation mark!', '句子以 What a 开头，表达强烈的感情。感叹句句末用感叹号！'),
    ('bridge', '.', 'The bridge is wet', ['?', '.'], '', 'd', 'The sentence tells something. A statement ends with a period!', '句子告诉别人一件事。陈述句句末用句号！')]:
    line('q4_' + i, 't', voice + s + k + ' Which end mark?'); line('a4_' + i, 't', s + k); item(4, i, tag, s + k, s + ' \u2610', O, k, W=s.split(' ') + [k], O=O); ex('e4_' + i, en, zh)
for k, sp, t in [
    ('i1', 't', 'Hum has hot feet, and we walk to the sea! Tap the word that starts the command!'),
    ('i2', 't', 'Bolt has a megaphone! Pull the sound out, short and soft, or long and loud!'),
    ('i3', 't', 'It is night! Load the words into the rocket, and paint the sky!'),
    ('i4', 't', 'Look up! The giant foot waits! Put the right end mark into the yellow box!'),
    ('yes', 'h', 'Yes!'), ('mm', 'h', 'What a good hug.'), ('thx', 'h', 'Thank you.'), ('cool', 'h', 'So nice and cool.'), ('gn', 'h', 'Good night, friends.'),
    ('fin1', 't', 'The tree, the bus, the train and the birds! Everybody comes along!'), ('fin2', 't', 'Mo is safe, and the baby sleeps. Good job!'), ('fin3', 't', 'Now your own firework! Tap a word!'), ('fin3b', 't', 'And one more word!'), ('fin4', 't', 'Look! There is the sea!'),
    ('f1', 't', 'Come on, Hum! Into the town!'), ('f2', 't', 'Come on, Hum! The night comes!'), ('f3', 't', 'Good morning, Hum! Now the sea is near!'),
    ('g0', 't', 'The sea! Hum puts the hot feet into the water!'), ('g1', 't', 'Now you tell Hum what to do! Tap a command!'), ('g2', 't', 'And one more command!'), ('g3', 't', 'What a day! Tap your own exclamation!'), ('g4', 't', 'In the evening, Hum carries all the friends home, on one hand.'), ('g5', 't', 'There is a new sign in the town! Please sing. The hill likes it.'), ('g0b', 't', 'The bus sells ice cream, the tree gives shade, and the birds pull the kites!'), ('g6', 't', 'And now we sing!'),
    ('tz1', 'h', 'Oh! A tiny seed.'), ('tz2', 't', 'The cat naps.'), ('tz3', 'm', 'More! More!')]: line(k, sp, t)
C = [('wave', 'Wave your hand.'), ('clap', 'Clap your hands.'), ('spin', 'Spin around.'), ('sing', 'Sing a song.')]; Q = [('sea', 'What a big sea!'), ('day', 'What a sunny day!'), ('party', 'What a great party!')]
for k, s in C + Q: line('c_' + k, 't', s)
D['C'] = dict(C + Q); D['Q'] = [['wave', 'clap'], ['spin', 'sing'], ['sea', 'day', 'party']]
al = [t for _, _, t in L] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]] + [x for v in GAP.values() for x in v]
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|boss)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
print([t for t in al if re.search(r'\bit\b', t, re.I)])
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(GAP, open('gaps.json', 'w')); print(len(L), 'lines', len(GAP), 'gaps')
