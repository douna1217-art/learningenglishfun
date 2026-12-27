# Items and voice lines of the four games of "The Rocket That Answers" (statement and question, Grade 1, L.1.1.j, L.1.2.b).
# The games only practise. statement: tells something, period; question: is, are, can to the front, question mark, wants an answer.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
TAG = {'tell': 'a', 'ask': 'b'}
def item(g, i, ans, vt, q, ro, ra, **o): D['G%d' % g].append(dict(id=i, ans=ans, vt=vt, tag=TAG[ans], q=q, ro=ro, ra=ra, **o))
# game 1: the talking boxes. job = the task, ok / no = the two bubbles
for i, a, job, voice, ok, no, en, zh in [
    ('drum', 'ask', 'Ask the box!', 'Boom, boom! What is in there? Ask the box!', 'Is it a drum?', 'It is a drum.', 'The word It stands first, so this sentence only tells. To ask, put the word Is first!', 'It is... 是陈述句，只是告诉。要提问，把 is 放在最前面！'),
    ('fly', 'ask', 'Ask the box!', 'Something is in the air in there! Ask the box!', 'Can it fly?', 'It can fly.', 'The word It stands first, so this sentence only tells. To ask, put the word Can first!', 'It can... 是陈述句，只是告诉。要提问，把 can 放在最前面！'),
    ('key', 'tell', 'Answer the box!', 'Is the key red? Answer the box!', 'The key is red.', 'Is the key red?', 'The word Is stands first, so this is a question. The box wants an answer: a statement!', 'Is 在最前面，这是疑问句。箱子想得到回答，要用陈述句！'),
    ('jump', 'tell', 'Answer the box!', 'Can Zuzu jump? Answer the box!', 'Zuzu can jump.', 'Can Zuzu jump?', 'The word Can stands first, so this is a question. The box wants an answer: a statement!', 'Can 在最前面，这是疑问句。箱子想得到回答，要用陈述句！')]:
    line('q1_' + i, 't', voice); line('a1_' + i, 't', ok); line('w1_' + i, 't', no); item(1, i, a, ok, job + ' \u2610', [ok, no], ok, job=job, bad=no, side=0 if i in ('fly', 'key') else 1); ex('e1_' + i, en, zh)
# game 2: leapfrog. W the words, v the word that jumps, to = its new place, N the new sentence
for i, a, W, v, to, N, en, zh in [
    ('frog', 'ask', 'The frog is wet .', 2, 0, 'Is the frog wet ?', 'This word stays! To ask, the word is jumps to the front!', '这个词不动。变成疑问句：is 跳到最前面！'),
    ('ducks', 'ask', 'The three ducks can dance .', 3, 0, 'Can the three ducks dance ?', 'This word stays! To ask, the word can jumps to the front!', '这个词不动。变成疑问句：can 跳到最前面！'),
    ('pigs', 'tell', 'Are the pigs pink ?', 0, 2, 'The pigs are pink .', 'This word stays! To tell, the word are goes behind the pigs!', '这个词不动。变成陈述句：are 跳到 the pigs 后面！'),
    ('bear', 'tell', 'Can the little bear swim ?', 0, 3, 'The little bear can swim .', 'This word stays! To tell, the word can jumps behind the little bear!', '这个词不动。变成陈述句：can 跳到 the little bear 后面！')]:
    s, n = W.replace(' .', '.').replace(' ?', '?'), N.replace(' .', '.').replace(' ?', '?'); job = 'Make a question!' if a == 'ask' else 'Make a statement!'
    X = W.split(' '); Y = X[:]; m = Y.pop(1 if v == 0 else v - 1); Y.insert(0 if v else 1, m); w = ' '.join([X[1], X[0]] + X[2:]).replace(' .', '?' if a == 'ask' else '.').replace(' ?', '?' if a == 'ask' else '.'); w = w.lower(); w = w[0].upper() + w[1:]
    line('q2_' + i, 't', s + ' ' + job); line('a2_' + i, 't', n); item(2, i, a, n, s + ' ' + job, [n, w], n, W=X, v=v, to=to, N=N.split(' '), job=job); ex('e2_' + i, en, zh)
# game 3: the sky tower. s = the sentence without its end mark
for i, a, s, en, zh in [
    ('sun', 'tell', 'The sun is hot', 'The sun stands first. The sentence tells something, so it ends with a period!', 'The sun 在最前面，是陈述句，句末用句号！'),
    ('cow', 'ask', 'Can a cow fly', 'The word Can stands first. The sentence asks something, so it ends with a question mark!', 'Can 在最前面，是疑问句，句末用问号！'),
    ('clouds', 'tell', 'The clouds are white', 'The clouds stand first. The sentence tells something, so it ends with a period!', 'The clouds 在最前面，是陈述句，句末用句号！'),
    ('pilot', 'ask', 'Is the pilot asleep', 'The word Is stands first. The sentence asks something, so it ends with a question mark!', 'Is 在最前面，是疑问句，句末用问号！')]:
    e = '.' if a == 'tell' else '?'; line('q3_' + i, 't', s + e); item(3, i, a, s + e, s + ' \u2610', ['.', '?'], e, s=s, side=1 if i in ('sun', 'pilot') else 0); ex('e3_' + i, en, zh)
line('z3_sun', 'k', 'Is the sun hot?'); line('p3_sun', 'v', 'The sun is hot.'); line('z3_clouds', 'k', 'Are the clouds white?'); line('p3_clouds', 'v', 'The clouds are white.')
# game 4: Zuzu in town. The child builds the whole sentence. C = the cards as they lie there (small letters), ok / no = the two sentences these cards can make; only ok fits the situation.
# Words that can also start another good sentence ("Here we are.") are not used: one answer only.
CAP = lambda s: s[0].upper() + s[1:]
for i, a, job, voice, C, ok, no, en, zh in [
    ('bus', 'ask', 'Ask the driver!', 'Zuzu must go to the rocket, but Zuzu does not know the bus. Ask the driver!', ['the bus', 'this', 'is'], ['is', 'this', 'the bus'], ['this', 'is', 'the bus'], 'The word This stands first, so the sentence only tells. Zuzu wants an answer: put the word Is first!', 'This is... 是陈述句，只是告诉。Zuzu 想得到回答：把 is 放在最前面！'),
    ('hat', 'tell', 'Tell Mia!', 'Mia asks: Is your hat blue? Look at the hat, and tell Mia!', ['is', 'red', 'my hat'], ['my hat', 'is', 'red'], ['is', 'my hat', 'red'], 'The word Is stands first, so this is a question. Mia wants an answer: put the words My hat first!', 'Is 在最前面，这是疑问句。Mia 想得到回答：把 my hat 放在最前面！'),
    ('soup', 'ask', 'Ask the cook!', 'The soup smells good! Hot or cold? Zuzu does not know. Ask the cook!', ['the', 'hot', 'is', 'soup'], ['is', 'the', 'soup', 'hot'], ['the', 'soup', 'is', 'hot'], 'The soup stands first, so the sentence only tells. Zuzu wants an answer: put the word Is first!', 'The soup is... 是陈述句，只是告诉。Zuzu 想得到回答：把 is 放在最前面！'),
    ('here', 'tell', 'Tell the friends!', 'The friends call: Can you see the rocket? Tell the friends!', ['see', 'can', 'it', 'we'], ['we', 'can', 'see', 'it'], ['can', 'we', 'see', 'it'], 'The word Can stands first, so this is a question. The friends want an answer: put the word We first!', 'Can 在最前面，这是疑问句。朋友们想得到回答：把 we 放在最前面！')]:
    assert sorted(C) == sorted(ok) == sorted(no) and C != ok and C != no
    e = '?.' if a == 'ask' else '.?'; so, sn = CAP(' '.join(ok)) + e[0], CAP(' '.join(no)) + e[1]; line('q4_' + i, 't', voice); line('a4_' + i, 't', so); line('w4_' + i, 't', sn)
    item(4, i, a, so, job + ' \u2610', [so, sn], so, job=job, C=C, good=ok, other=no); ex('e4_' + i, en, zh)
ex('e4_fit', 'This word does not fit here. Try another word!', '这个词放在这里接不上，换一个词试试！')
for k, sp, t in [
    ('i1', 't', 'Zuzu comes from the dark planet Huh. We need stars for Zuzu! Push the right sentence into the box!'),
    ('i2', 't', 'The words sit in the pond! One word must jump! Pull it back, and let go!'),
    ('i3', 't', 'Here comes a plane with a sentence! But the end mark is gone! Fly to the period, or to the question mark!'),
    ('i4', 't', 'Zuzu walks through the town! Put the words in order, and Zuzu says the sentence!'),
    ('box', 'mons', 'Yes!'), ('oh', 'mons', 'Oh.'), ('yes', 't', 'Yes!'), ('no', 't', 'No!'), ('drv', 'w', 'Yes! Come in!'), ('cok', 'p', 'Yes! Very hot!'), ('mia', 'k2', 'Thank you!'), ('mia0', 'k2', 'I do not know!'), ('fr', 'm', 'We see you!'), ('fr0', 'm', 'We do not know!'), ('nod', 'w', 'Oh, good! Bye!'), ('nod2', 'p', 'Oh, good! Bye!'),
    ('fin1', 't', 'Listen! The box band! Four more stars!'), ('fin2', 't', 'What a jump! Look at all the stars!'), ('fin3', 't', 'Good job, parrot! And good night, pilot!'), ('fin4', 't', 'There is the rocket! And all the friends!'),
    ('f1', 't', 'Come on, Zuzu! To the pond!'), ('f2', 't', 'Come on, Zuzu! To the tower!'), ('f3', 't', 'Come on, Zuzu! To the town!'),
    ('g0', 't', 'Three more stars! Ask your own questions! Tap a picture!'), ('g1', 't', 'All the stars are on! Now press the red button!'), ('g2', 't', 'Three! Two! One! Go!'), ('g3', 't', 'Look at the dark planet Huh! The stars bring the light! One window! Two windows! All the windows!'), ('g4', 't', 'Oh! A paper plane! A letter from Huh!'), ('lt', 'k', 'We are happy. Are you happy?'), ('g5', 't', 'Now you answer! Tap a sentence!'), ('g6', 't', 'Huh learned to answer! And now we sing!'),
    ('tz1', 'b', 'Please sit down.'), ('tz2', 'bear', 'Please sit down!')]: line(k, sp, t)
# the ending: three own questions, every pick is right
Q = [('Is Zuzu', [('hungry', 'I am hungry.'), ('sleepy', 'I am sleepy.')]), ('Can Zuzu', [('sing', 'I can sing.'), ('jump', 'I can jump.')]), ('Are we', [('friends', 'We are friends.'), ('ready', 'We are ready.')])]
for h, P in Q:
    for w, s in P: line('c_' + w, 't', h + ' ' + w + '?'); line('d_' + w, 'k', s)
LT = ['I am happy.', 'I am very happy.']
for i, s in enumerate(LT): line('lt%d' % i, 't', s)
D['Q'] = Q; D['LT'] = LT
al = [t for _, _, t in L] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]]
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
for q in D['G2']: print(q['ro'])
