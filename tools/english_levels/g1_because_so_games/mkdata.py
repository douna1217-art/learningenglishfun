# Items and voice lines of the four games of "Why Is the Cow on the Roof?" (because, so, Grade 1, L.1.1.g).
# The games only practise. because: the reason, so: what happens then; only one conjunction in a sentence, never so = very.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
TAG = {'because': 'a', 'so': 'b'}
RO = ['because', ', so']
def item(g, i, ans, vt, q, **o): D['G%d' % g].append(dict(id=i, ans=ans, vt=vt, tag=TAG[ans], q=q, ro=RO, ra=RO[ans == 'so'], **o))
def rq(ans, why, vt): return why + ' ' + vt.replace(', so ', ' \u2610 ').replace(' because ', ' \u2610 ')
# game 1: good night, farm. rs = the reason (tap it), re = what happens then
for i, a, vt, why, rs, re_, en, zh in [
    ('music', 'because', 'The dog barks because the music plays!', 'Why does the dog bark?', 'music', 'dog', 'After because comes the reason: the music plays. Turn off the music!', 'because 后面是原因：the music plays。把音乐关掉！'),
    ('window', 'because', 'The lamp swings because the window is open!', 'Why does the lamp swing?', 'window', 'lamp', 'After because comes the reason: the window is open. Shut the window!', 'because 后面是原因：the window is open。把窗户关上！'),
    ('tap', 'so', 'The tap drips, so the frog sings!', 'The tap drips. What happens then?', 'tap', 'frog', 'The reason stands in front of so: the tap drips. Turn off the tap!', 'so 前面是原因：the tap drips。把水龙头关上！'),
    ('fan', 'so', 'The fan is on, so the bells ring!', 'The fan is on. What happens then?', 'fan', 'bells', 'The reason stands in front of so: the fan is on. Turn off the fan!', 'so 前面是原因：the fan is on。把风扇关掉！')]:
    line('q1_' + i, 't', vt); item(1, i, a, vt, rq(a, why, vt), rs=rs, re=re_); ex('e1_' + i, en, zh)
# game 2: back or on. ok, no = the two gates [picture, words in two lines]; side = where the right gate is
for i, a, half, ok, no, side, why, en, zh in [
    ('pig', 'because', 'The pig runs', ['bee', 'a big bee', 'comes'], ['tired', 'the pig', 'is tired'], 1, 'Why does the pig run?', 'The pig is tired: that is what happens then. After because we need the reason!', 'The pig is tired 是结果。because 后面要找原因！'),
    ('wet', 'so', 'The floor is wet', ['slip', 'the cook', 'slips'], ['tub', 'the tub', 'is too full'], 0, 'The floor is wet. What happens then?', 'The tub is too full: that is the reason. After so we need what happens then!', 'The tub is too full 是原因。so 后面要找结果！'),
    ('snz', 'because', 'The cook sneezes', ['pep', 'pepper is', 'in the air'], ['candle', 'the candle', 'goes out'], 0, 'Why does the cook sneeze?', 'The candle goes out: that is what happens then. After because we need the reason!', 'The candle goes out 是结果。because 后面要找原因！'),
    ('baby', 'so', 'The baby cries', ['dad', 'Dad', 'sings'], ['toy', 'the toy', 'is broken'], 1, 'The baby cries. What happens then?', 'The toy is broken: that is the reason. After so we need what happens then!', 'The toy is broken 是原因。so 后面要找结果！')]:
    vt = half + (', so ' if a == 'so' else ' because ') + ok[1] + ' ' + ok[2] + '!'; line('q2_' + i, 't', half + (', so...' if a == 'so' else ' because...')); line('a2_' + i, 't', vt)
    item(2, i, a, vt, rq(a, why, vt), half=half, good=ok, bad=no, side=side); ex('e2_' + i, en, zh)
# game 3: the crazy machine; f = [first, then]
for i, a, vt, f, why, en, zh in [
    ('ball', 'because', 'The bell rings because the ball rolls!', ['ball', 'bell'], 'Why does the bell ring?', 'After because comes the reason: the ball rolls. The reason happens first, so the ball goes first!', 'because 后面是原因：the ball rolls。原因先发生，先放 ball！'),
    ('fan', 'so', 'The fan turns, so the bucket falls!', ['fan', 'bucket'], 'The fan turns. What happens then?', 'After so comes what happens then: the bucket falls. The fan turns first, so the fan goes first!', 'so 后面是结果：the bucket falls。原因先发生，先放 fan！'),
    ('water', 'because', 'The wheel turns because the water runs!', ['water', 'wheel'], 'Why does the wheel turn?', 'After because comes the reason: the water runs. The reason happens first, so the water goes first!', 'because 后面是原因：the water runs。原因先发生，先放 water！'),
    ('spring', 'so', 'The spring jumps, so the pancake flies!', ['spring', 'pancake'], 'The spring jumps. What happens then?', 'After so comes what happens then: the pancake flies. The spring jumps first, so the spring goes first!', 'so 后面是结果：the pancake flies。原因先发生，先放 spring！')]:
    line('q3_' + i, 't', vt); item(3, i, a, vt, rq(a, why, vt), f=f); ex('e3_' + i, en, zh)
# game 4: the barn cinema
for i, a, x, y, why, en, zh in [
    ('snow', 'because', 'The snowman melts', 'the sun shines.', 'Why does the snowman melt?', 'The sun shines: that is the reason. Because goes with the reason!', 'the sun shines 是原因，原因前面用 because！'),
    ('ball', 'so', 'The ball hits the window', 'the glass breaks.', 'The ball hits the window. What happens then?', 'The glass breaks: that is what happens then. So goes with what happens then!', 'the glass breaks 是结果，结果前面用 so！'),
    ('ice', 'because', 'The dog licks the floor', 'the ice cream falls down.', 'Why does the dog lick the floor?', 'The ice cream falls down: that is the reason. Because goes with the reason!', 'the ice cream falls down 是原因，原因前面用 because！'),
    ('pop', 'so', 'The balloon pops', 'the baby cries.', 'The balloon pops. What happens then?', 'The baby cries: that is what happens then. So goes with what happens then!', 'the baby cries 是结果，结果前面用 so！')]:
    vt = x + (', so ' if a == 'so' else ' because ') + y; line('a4_' + i, 't', vt); G['q4_' + i] = [x, y]; item(4, i, a, vt, rq(a, why, vt), su=x, en=y); ex('e4_' + i, en, zh)
for k, sp, t in [
    ('i1', 't', 'It is evening. The animals are very tired. But what a noise! Listen, find the reason, and stop it!'),
    ('i2', 't', 'Good morning! We need things for the party! Listen, and drive the tractor to the right gate!'),
    ('i3', 't', 'Now we need pancakes! Two pieces are gone! Put them in the right order, and pull the lever!'),
    ('i4', 't', 'Film time! Oh no, a little word is gone! Put it in, and the film starts!'),
    ('lev', 't', 'Now pull the lever!'), ('fin1', 't', 'Listen! Only the crickets! Good night, farm!'), ('fin2', 't', 'Look at the tractor! Balloons, lemonade, a cake, and a drum!'), ('fin3', 't', 'Pancakes for the party! And one pancake for Bolt!'), ('fin4', 't', 'And here are all the mixed-up films!'),
    ('f1', 't', 'The sun comes up! Quick, to the tractor!'), ('f2', 't', 'The tractor is full! Now to the crazy machine!'), ('f3', 't', 'Yummy, pancakes! Now to the barn cinema!'),
    ('g0', 't', 'Now make your own silly film! Tap a thing!'), ('g1', 't', 'Now tap an animal!'), ('g2', 't', 'And now tap a surprise!'), ('g3', 't', 'Film on!'), ('g4', 't', 'And now we tell it with because!'), ('g5', 't', 'Oh! Look at the little chick!'), ('g9', 't', 'Good morning, chick! Come on! Now we dance the mambo!'),
    ('tz1', 'b', 'You are a cow.'), ('tz2', 'bear', 'Am I?')]: line(k, sp, t)
TH = [('feather', 'a feather falls'), ('ball', 'a ball rolls'), ('peel', 'a banana peel falls')]; AN = [('pig', 'the pig jumps'), ('goat', 'the goat laughs'), ('sheep', 'the sheep sneezes')]; SU = [('cake', 'the cake flies'), ('water', 'the water splashes'), ('light', 'the light goes out')]
cp = lambda t: t[0].upper() + t[1:]
for a, x in AN:
    for t, y in TH: line('m1_%s_%s' % (t, a), 't', cp(y) + ', so ' + x + '!'); line('m4_%s_%s' % (t, a), 't', cp(x) + ' because ' + y + '!')
    for t, y in SU: line('m2_%s_%s' % (a, t), 't', cp(x) + ', so ' + y + '!'); line('m3_%s_%s' % (a, t), 't', cp(y) + ' because ' + x + '!')
D['TH'] = TH; D['AN'] = AN; D['SU'] = SU
al = [t for _, _, t in L] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]]
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|before)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
