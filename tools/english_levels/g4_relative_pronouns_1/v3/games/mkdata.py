# Items and voice lines of the four games of "The Robot Who Forgot Everyone" (Grade 4: who, which, that). Speaker t = Jenny, v = Bolt.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}; GAPS = {}; TX = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, k
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def gap(k, a, b): line(k + 'a', 't', a); line(k + 'b', 't', b); GAPS[k] = [k + 'a', k + 'b']
cap = lambda s: s[0].upper() + s[1:]
def why(k, en, zh): line(k, 't', en); TX[k] = [en, zh]
# ---------- game 1: L = the two text lines in the bubble ("_" is the gap), s = who stands on the left (1) or on the right (0)
def g1(id, a, w, b, lines, left, en, zh):
    n = len(D['G1']) + 1; gap('q1_%d' % n, cap(a) + ',', b + '.'); line('f1_%d' % n, 't', cap('%s %s %s.' % (a, w, b))); why('n1_%d' % n, en, zh)
    D['G1'].append(dict(id=id, n=n, w=w, L=lines, left=left, s='%s <b>%s</b> %s' % (a, w, b), q='%s ___ %s' % (a, b)))
g1('boy', 'the boy', 'who', 'waters the plant', ['the boy _', 'waters the plant'], 1, 'The boy is a person, so we use who.', '男孩是人，用 who。')
g1('clock', 'the clock', 'which', 'rings at noon', ['the clock _', 'rings at noon'], 0, 'The clock is a thing, so we use which.', '时钟是东西，用 which。')
g1('cat', 'the cat', 'which', "sleeps on the girl's bed", ['the cat _', "sleeps on the girl's bed"], 1, 'The words tell about the cat. A cat is an animal, so we use which.', '这里说的是猫，不是女孩。猫是动物，用 which。')
g1('girl', 'the girl', 'who', 'feeds the cat', ['the girl _', 'feeds the cat'], 1, 'The words tell about the girl, not the cat. A girl is a person, so we use who.', '这里说的是女孩，不是猫。女孩是人，用 who。')
g1('dino', 'Dino is the friend', 'who', 'dropped the clock', ['Dino is the friend _', 'dropped the clock'], 0, 'The words tell about Dino, not the clock. Dino is a friend, so we use who.', '这里说的是朋友 Dino，不是时钟。说朋友用 who。')
# ---------- game 2: O = [sentence, who comes, reason, 中文]; the first one is right
def g2(n, id, f, q, O, pre=''):
    line('q2_%d' % n, 't', q); C = []
    for i, (t, w, en, zh) in enumerate(O): line('c2_%d%d' % (n, i), 't', cap(pre + t) + '.'); (why('n2_%d%d' % (n, i), en, zh) if i else 0); C.append([t, w])
    D['G2'].append(dict(id=id, n=n, f=f, O=C, pre=pre))
one = '只有一把椅子，要说得更清楚。'
g2(1, 'ben', 'Ben', 'Lunch is ready, but there is only one chair. Call only Ben!', [['the boy who wears a red hat', ['Ben'], '', ''], ['the friend who wears a red hat', ['Kim', 'Ben', 'Ava'], 'Kim, Ben, and Ava all wear red hats. Only one friend can sit here!', '三个朋友都戴红帽子。' + one], ['the boy who wears glasses', ['Leo'], 'Leo is the boy who wears glasses. We want Ben!', '戴眼镜的男孩是 Leo。']])
g2(2, 'ava', 'Ava', 'Call only Ava!', [['the girl who is reading a book', ['Ava'], '', ''], ['the girl who wears a red hat', ['Kim', 'Ava'], 'Kim and Ava both wear red hats. Only one friend can sit here!', '两个女孩都戴红帽子。' + one], ['the friend who is reading a book', ['Leo', 'Ava'], 'Leo and Ava are both reading. Only one friend can sit here!', '两个朋友都在看书。' + one]])
g2(3, 'mia', 'Mia', 'Call only Mia!', [['the girl who is painting', ['Mia'], '', ''], ['the friend who wears glasses', ['Mia', 'Kim', 'Leo'], 'Mia, Kim, and Leo all wear glasses. Only one friend can sit here!', '三个朋友都戴眼镜。' + one], ['the girl who wears glasses', ['Mia', 'Kim'], 'Mia and Kim both wear glasses. Only one friend can sit here!', '两个女孩都戴眼镜。' + one]])
g2(4, 'kim', 'Kim', 'Call only Kim! Finish the sentence.', [['wears glasses', ['Kim'], '', ''], ['is reading a book', ['Ava'], 'Ava wears a red hat and is reading. We want Kim!', '戴红帽子又在看书的是 Ava。'], ['is painting', [], 'No girl wears a red hat and is painting. Nobody comes, and the soup gets cold!', '没有一个女孩又戴红帽子又在画画。']], 'the girl who wears a red hat and ')
g2(5, 'cup', 'cup', 'Now Bolt wants a cup, too. Ask for the cup in the picture!', [['the cup that has a star', [0], '', ''], ['the cup that is blue', [0, 1], 'Two cups are blue. Bolt needs only one!', '蓝色的杯子有两个，要说得更清楚。'], ['the cup that has a crack', [2], 'This cup has a crack. The juice runs out!', '这个杯子有裂缝，果汁漏出来了。']])
# ---------- game 3: A = first sentence in pieces (N = noun you can plug into), P = the word that goes away, B = the rest, W = plugs, R = the merged lines for every noun
def g3(n, id, A, P, B, W, w, k, R, plug, wrong):
    a = ''.join(x if isinstance(x, str) else x[0] for x in A)
    line('q3_%d' % n, 't', a + ' ' + P + B); line('f3_%d' % n, 't', ' '.join(R[k]).replace('*', '')); why('p3_%d' % n, *plug); why('n3_%d' % n, *wrong)
    D['G3'].append(dict(id=id, n=n, A=A, P=P, B=B, W=W, w=w, k=k, R=R))
g3(1, 'bikes', [['The girl'], ' feeds ', ['the dogs'], '.'], 'She', ' fixes bikes.', ['who', 'which'], 'who', 0, [['The girl *who fixes bikes*', 'feeds the dogs.'], ['The girl feeds the dogs', '*who fixes bikes*.']], ['She is a person, so we use who.', 'She 指的是人，用 who。'], ['Now it says that the dogs fix bikes! The girl fixes bikes.', '这样就变成狗在修车了！修车的是女孩。'])
g3(2, 'robot', [['The boy'], ' waves to ', ['the robot'], '.'], 'It', ' has a red light.', ['who', 'which'], 'which', 1, [['The boy *which has a red light*', 'waves to the robot.'], ['The boy waves to the robot', '*which has a red light*.']], ['It is a thing, so we use which.', 'It 指的是东西，用 which。'], ['Now it says that the boy has a red light! The robot has it.', '这样红灯就长在男孩头上了！有红灯的是机器人。'])
g3(3, 'box', [['Mia'], ' opens ', ['the box'], '.'], 'It', ' ticks.', ['who', 'that'], 'that', 1, [['Mia *that ticks*', 'opens the box.'], ['Mia opens the box', '*that ticks*.']], ['It is a thing. Who is only for people, so we use that.', 'It 指的是东西。who 只说人，这里用 that。'], ['Now it says that Mia ticks like a clock! The box ticks.', '这样就变成 Mia 滴答响了！会响的是盒子。'])
g3(4, 'boots', [['The cats'], ' sit beside ', ['the girl'], '.'], 'She', ' wears boots.', ['which', 'who'], 'who', 1, [['The cats *who wears boots*', 'sit beside the girl.'], ['The cats sit beside the girl', '*who wears boots*.']], ['She is a person, so we use who.', 'She 指的是人，用 who。'], ['Now it says that the cats wear boots! The girl wears boots.', '这样就变成猫穿靴子了！穿靴子的是女孩。'])
gap('q3_5', 'The boy who feeds the dogs,', 'my friend.'); line('f3_5', 't', 'The boy who feeds the dogs is my friend.'); why('p3_5', 'The verb goes with the boy, not with the dogs. One boy, so we use is.', '动词跟着 boy，不跟着 dogs。一个男孩，用 is。')
D['G3'].append(dict(id='verb', n=5, W=['are', 'is'], w='is', k=-1, R=[['The boy who feeds the dogs', '*is* my friend.']], A=[], P='', B=''))
# ---------- game 4: F = who fits (of those who are still in), N = why not
def g4(n, id, ev, ask, F, N):
    line('q4_%d' % n, 't', ev + ' ' + ask)
    for w, (en, zh) in N.items(): why('n4_%d%s' % (n, w), en, zh)
    D['G4'].append(dict(id=id, n=n, ev=ev, ask=ask, F=F))
g4(1, 'boots', 'There are boot prints on the floor.', 'Tap every friend who wears boots!', ['Mia', 'Kim', 'Ben', 'Leo'], dict(Lily=['Lily wears shoes, not boots.', 'Lily 穿的是鞋子，不是靴子。'], Dino=['Dino has bare feet!', 'Dino 光着脚。']))
g4(2, 'cat', 'There is cat hair on the chair.', 'Tap every friend who has a cat!', ['Mia', 'Kim', 'Ben'], dict(Leo=['Leo has a ball, but no cat.', 'Leo 有球，没有猫。']))
g4(3, 'hat', 'Here is a tiny hat. It is too small for a friend!', 'Tap every friend who has a cat that wears a hat!', ['Mia', 'Ben'], dict(Kim=['Kim wears a hat, but the cat does not.', '戴帽子的是 Kim，不是猫。']))
g4(4, 'tick', 'Bolt heard a sound: tick, tick, tick!', 'Tap the friend who stands next to the box that ticks!', ['Mia'], dict(Ben=['The box next to Ben does not tick.', 'Ben 旁边的盒子不会响。']))
line('q4_5', 't', 'Who took the bow tie? Build the sentence!'); line('f4_5', 't', 'Mia is the friend who took the bow tie.')
for i, (en, zh) in enumerate([['Start with the name: Mia.', '先说名字 Mia。'], ['After Mia comes the verb is.', 'Mia 后面是动词 is。'], ['Who is Mia? Put the noun here: the friend.', 'Mia 是谁？这里放名词 the friend。'], ['After the friend comes the word who.', '名词 the friend 后面接 who。'], ['What did Mia do? Put the verb took here.', 'Mia 做了什么？这里放动词 took。'], ['Mia took a thing. Put the bow tie here.', 'Mia 拿了什么？最后放 the bow tie。']]): why('n4_5%d' % i, en, zh)
why('n4_5w', 'Mia is a person, so we use who.', 'Mia 是人，用 who。')
D['G4'].append(dict(id='build', n=5, S=['Mia', 'is', 'the friend', 'who', 'took', 'the bow tie'], T=['took', 'the friend', 'which', 'Mia', 'the bow tie', 'is', 'who'], F=[]))
for k, sp, t in [('i1', 't', "Bolt's memories fly out! Send each one through the right tube."), ('i2', 't', 'Bolt knows friends and things again. Now Bolt makes lunch for a friend!'), ('i3', 't', 'Now Bolt wants to say long sentences. Make one sentence out of two!'), ('i4', 't', "Oh no! Bolt's bow tie is gone. Read the clues and find the friend who took it!"),
    ('q3_n', 't', 'Which noun does it tell about?'), ('more', 't', 'There is one more friend!'),
    ('y4', 't', 'The bow tie was dirty, so Mia washed it!'), ('b1', 'v', 'Thank you, Mia! Now I know every friend.'), ('b2', 'v', 'And you? You are the friend who helped me!'), ('g1', 't', 'Now sing and dance with us!')]: line(k, sp, t)
bad = re.compile(r'\b(he|him|her|his|hers|blank|lunar)\b', re.I); hit = [t for _, _, t in L if bad.search(t)]; assert not hit, hit
D['TX'] = TX; json.dump(D, open('data.json', 'w'), ensure_ascii=False); json.dump(GAPS, open('gaps.json', 'w')); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines')
