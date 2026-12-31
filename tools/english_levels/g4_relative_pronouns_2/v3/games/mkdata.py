# Items and voice lines of the four games of "Whose Box Is This?" (Grade 4: whose, who, whom). Speaker t = Jenny, v = Bolt, a = Mia (one thank-you at the end).
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}; GAPS = {}; TX = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, k
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def gap(k, a, b): line(k + 'a', 't', a); line(k + 'b', 't', b); GAPS[k] = [k + 'a', k + 'b']
def why(k, en, zh): line(k, 't', en); TX[k] = [en, zh]
# ---------- game 1: a + word + b; one = the word above the other at the start
def g1(id, a, w, b, en, zh, full=None, qa=None):
    n = len(D['G1']) + 1; f = full or '%s %s %s' % (a, w, b); gap('q1_%d' % n, qa or a + ',', b); line('f1_%d' % n, 't', f); why('n1_%d' % n, en, zh)
    D['G1'].append(dict(id=id, n=n, w=w, a=a, b=b, f=f))
g1('hat', 'The girl', 'whose', 'hat flies away is Kim.', 'After the gap comes hat. Hat is a noun, so we use whose.', '空格后面是 hat，是名词，用 whose。')
g1('kite', 'The boy', 'who', 'flies a kite is Ben.', 'After the gap comes flies. Flies is a verb, so we use who.', '空格后面是 flies，是动词，用 who。')
g1('scarf', 'Dino is the friend', 'whose', 'scarf is red.', 'After the gap comes scarf. Scarf is a noun, so we use whose.', '空格后面是 scarf，是名词，用 whose。')
g1('catch', 'Mo is the friend', 'who', 'catches the scarf.', 'After the gap comes catches. Catches is a verb, so we use who.', '空格后面是 catches，是动词，用 who。')
g1('umbrella', '', 'whose', 'umbrella is this?', 'After the gap comes umbrella. Umbrella is a noun, so we use whose.', '空格后面是 umbrella，是名词，用 whose。', 'Whose umbrella is this?', 'Now a question.')
# ---------- game 2: W = the words on the stones, N = why not
def g2(id, a, w, b, W, N):
    n = len(D['G2']) + 1; gap('q2_%d' % n, a + ',', b); line('f2_%d' % n, 't', '%s %s %s' % (a, w, b))
    for k, (en, zh) in N.items(): why('n2_%d%s' % (n, k), en, zh)
    assert set(W) - {w} == set(N); D['G2'].append(dict(id=id, n=n, w=w, a=a, b=b, W=W, f='%s %s %s' % (a, w, b)))
def pre(p): return ['Look before the gap: %s! After %s, we use whom.' % (p, p), '空格前面有 %s，用 whom。' % p]
g2('throw', 'Ben is the friend to', 'whom', 'Kim throws the box.', ['who', 'whom'], dict(who=pre('to')))
g2('thrower', 'Kim is the friend', 'who', 'throws the box to Ben.', ['who', 'whom'], dict(whom=['Before the gap there is no to, for, or with. After it comes the verb throws, so we use who.', '空格前面没有 to, for, with，后面是动词 throws，用 who。']))
g2('row', 'Mo is the friend with', 'whom', 'Mia rows the boat.', ['whom', 'whose', 'who'], dict(who=pre('with'), whose=pre('with')))
g2('hole', 'Dino is the friend', 'whose', 'boat has a hole.', ['who', 'whom', 'whose'], dict(who=['After the gap comes boat. Boat is a noun, so we use whose.', '空格后面是名词 boat，用 whose。'], whom=['Before the gap there is no to, for, or with. After it comes the noun boat, so we use whose.', '空格前面没有 to, for, with，后面是名词 boat，用 whose。']))
g2('rope', 'Kim is the friend for', 'whom', 'Ben holds the rope.', ['whose', 'who', 'whom'], dict(who=pre('for'), whose=pre('for')))
# ---------- game 3: P = pieces [text, kind, number]; n = noun, v = verb, the number is the pair; R = where the second row starts; N = why not (verb pair -> the other noun)
def g3(id, P, R, N0, N1):
    n = len(D['G3']) + 1; f = ' '.join(p if isinstance(p, str) else p[0] for p in P) + '.'; line('q3_%d' % n, 't', f)
    why('n3_%d0' % n, *N0); why('n3_%d1' % n, *N1); D['G3'].append(dict(id=id, n=n, P=[[p, '', -1] if isinstance(p, str) else p for p in P], R=R, f=f))
g3('kites', ['The', ['boy', 'n', 1], 'whose', ['kites', 'n', 0], ['are', 'v', 0], 'stuck', ['is', 'v', 1], 'sad'], 6, ['There is only one boy, so are does not fit. What is stuck? The kites are!', '男孩只有一个，不能用 are。卡住的是什么？是 kites。'], ['There are two kites, so is does not fit. Who is sad? The boy is!', '风筝有两只，不能用 is。难过的是谁？是 boy。'])
g3('kite', ['The', ['boys', 'n', 1], 'whose', ['kite', 'n', 0], ['is', 'v', 0], 'stuck', ['are', 'v', 1], 'sad'], 6, ['There are two boys, so is does not fit. What is stuck? The kite is!', '男孩有两个，不能用 is。卡住的是什么？是 kite。'], ['There is only one kite, so are does not fit. Who is sad? The boys are!', '风筝只有一只，不能用 are。难过的是谁？是 boys。'])
g3('high', ['The', ['girl', 'n', 1], 'whose', ['kites', 'n', 0], ['are', 'v', 0], 'high', ['is', 'v', 1], 'happy'], 6, ['There is only one girl, so are does not fit. What is high? The kites are!', '女孩只有一个，不能用 are。飞得高的是什么？是 kites。'], ['There are two kites, so is does not fit. Who is happy? The girl is!', '风筝有两只，不能用 is。开心的是谁？是 girl。'])
g3('string', ['The', ['friends', 'n', 1], 'whose', ['string', 'n', 0], ['is', 'v', 0], 'short', ['are', 'v', 1], 'sad'], 6, ['There are two friends, so is does not fit. What is short? The string is!', '朋友有两个，不能用 is。短的是什么？是 string。'], ['There is only one string, so are does not fit. Who is sad? The friends are!', '线只有一根，不能用 are。难过的是谁？是 friends。'])
g3('knots', ['The', ['boy', 'n', 1], 'whose', ['knots', 'n', 0], ['are', 'v', 0], 'strong', ['is', 'v', 1], 'happy'], 6, ['There is only one boy, so are does not fit. What is strong? The knots are!', '男孩只有一个，不能用 are。结实的是什么？是 knots。'], ['There are two knots, so is does not fit. Who is happy? The boy is!', '绳结有两个，不能用 is。开心的是谁？是 boy。'])
# ---------- game 4: c = the card, w = who gets the present, N = why not
def g4(id, c, w, g, N):
    n = len(D['G4']) + 1; line('q4_%d' % n, 't', c + '.'); assert set(N) == {'Ben', 'Dino', 'Kim', 'Mo'} - {w}
    for k, (en, zh) in N.items(): why('n4_%d%s' % (n, k), en, zh)
    D['G4'].append(dict(id=id, n=n, c=c, w=w, g=g))
g4('kite', 'To the friend whose kite Mo pulls', 'Ben', 'kite', dict(Mo=['Mo pulls the kite, but whose kite is it? Look at the name on it!', 'Mo 在拉风筝，可这是谁的风筝？看看上面的名字！'], Kim=["It is not Kim's kite. Look at the name on the kite!", '这不是 Kim 的风筝。看看风筝上的名字！'], Dino=["It is not Dino's kite. Look at the name on the kite!", '这不是 Dino 的风筝。看看风筝上的名字！']))
g4('bike', 'To the friend whose bike Kim fixes', 'Dino', 'bell', dict(Kim=['Kim fixes the bike, but whose bike is it? Look at the sign!', 'Kim 在修自行车，可这是谁的车？看看牌子！'], Ben=["It is not Ben's bike. Look at the sign on the bike!", '这不是 Ben 的自行车。看看车上的牌子！'], Mo=["It is not Mo's bike. Look at the sign on the bike!", '这不是 Mo 的自行车。看看车上的牌子！']))
g4('fix', "To the friend who fixes Dino's bike", 'Kim', 'gloves', dict(Dino=['The bike is Dino\'s, but Dino only watches. Who fixes it?', '车是 Dino 的，可是 Dino 只是看着。谁在修车？'], Ben=['Ben does not fix the bike. Look at the wheel! Who works on it?', 'Ben 没有修车。看看车轮旁边，谁在修？'], Mo=['Mo does not fix the bike. Look at the wheel! Who works on it?', 'Mo 没有修车。看看车轮旁边，谁在修？']))
g4('flower', 'To the friend who gives Kim a flower', 'Mo', 'cheese', dict(Kim=['Kim gets the flower. Who gives it?', 'Kim 收到花。是谁送的？'], Ben=['Ben gives no flower. Look who holds it out!', 'Ben 没有送花。看看是谁把花递过去！'], Dino=['Dino gives no flower. Look who holds it out!', 'Dino 没有送花。看看是谁把花递过去！']))
line('q4_5', 't', "Mia's box made everybody happy, but Mia has no present! Write a card for Mia."); line('f4_5', 't', 'To the friend whose box made us happy.')
for i, (en, zh) in enumerate([['A card starts with these words: To the friend.', '卡片这样开头：To the friend。'], ['After the friend comes the word whose.', 'the friend 后面接 whose。'], ['After whose comes a noun. Put box here.', 'whose 后面接名词 box。'], ['What did the box do? Put the verb made here.', '盒子做了什么？这里放动词 made。'], ['Whom did the box make happy? Put us happy here.', '最后放 us happy。']]): why('n4_5%d' % i, en, zh)
why('n4_5w', 'Next comes box. Box is a noun, so we use whose.', '后面是名词 box，用 whose。')
D['G4'].append(dict(id='build', n=5, S=['To the friend', 'whose', 'box', 'made', 'us happy'], T=['box', 'who', 'us happy', 'To the friend', 'made', 'whose']))
for k, sp, t in [('i1', 't', 'The wind takes everything! Catch the right word, and help the friends.'), ('i2', 't', 'The presents are back in the box. Now everything must cross the pond! Tap the right stone.'), ('i3', 't', 'Oh no, the wind again! Two presents hang in the tree. Tie the verbs to the nouns, and the kites can help.'), ('i4', 't', 'It is getting dark. Read the cards, and give every present to the right friend!'),
    ('q3_x', 't', 'Good! One more verb is left. Tie it to its noun!'),
    ('y1', 't', "It is Mia's umbrella!"), ('b1', 'a', 'A present for me? Thank you!'), ('b2', 'v', 'And thank you for your help! You read every card.'), ('g1', 't', 'Now clap and sing with us!')]: line(k, sp, t)
bad = re.compile(r'\b(he|him|her|his|hers|blank|lunar)\b', re.I); hit = [t for _, _, t in L if bad.search(t)]; assert not hit, hit
D['TX'] = TX; json.dump(D, open('data.json', 'w'), ensure_ascii=False); json.dump(GAPS, open('gaps.json', 'w')); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines')
