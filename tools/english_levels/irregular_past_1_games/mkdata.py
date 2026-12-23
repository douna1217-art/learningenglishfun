# Items and voice lines of the four Snow Globe games (irregular past tense: a new vowel, Grade 2).
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def say(k, en, zh, sp='t'): return [line(k, sp, en), en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = say(k, en, zh, sp)
def cap(s): return s[0].upper() + s[1:]
PAST = dict(sit='sat', give='gave', hide='hid', meet='met', find='found', tell='told', ride='rode', write='wrote')
# ---------- game 1: Pull the Sky. Every day (sun) or last night (moon)? ----------
def g1(id, b, night, s, zh, zd):
    p = PAST[b]; full = ('Last night, ' + (s if s.startswith('I ') else s[0].lower() + s[1:])) if night else s[:-1] + ' every day.'
    why = ('Oh no, the snowman melts! %s is the past tense of %s. It already happened. This was last night!' % (cap(p), b), '哎呀，雪人化了！%s 是 %s 的过去式，事情已经发生了，是昨晚！' % (p, b)) if night else ('At night? No, I am asleep! %s tells what happens every day. The past tense is %s.' % (cap(b), p), '晚上？不对，我在睡觉！%s 说的是每天的事，过去式是 %s。' % (b, p))
    D['G1'].append(dict(id=id, night=night, s=s, full=full, zh=zd, p=line('p1_' + id, 'm', s), v=line('v1_' + id, 'm', full), tag='n', q='When? %s' % s, ans='last night' if night else 'every day', opts=['last night', 'every day'], x=say('w1_' + id, *why)))
g1('sat', 'sit', 1, 'I sat on a snowball.', '', '昨晚，我坐在一个雪球上。')
g1('ride', 'ride', 0, 'I ride a sled.', '', '我每天都坐雪橇。')
g1('hid', 'hide', 1, 'I hid in a box.', '', '昨晚，我躲在一个箱子里。')
g1('met', 'meet', 1, 'We met at the lake.', '', '昨晚，我们在湖边遇见了。')
g1('give', 'give', 0, 'I give the dog a bone.', '', '我每天都给狗一根骨头。')
g1('write', 'write', 0, 'I write a card.', '', '我每天都写一张卡片。')
# ---------- game 2: Ice Fishing. Catch the past tense of the verb on the bucket ----------
def g2(b, no, s, zh, joke):
    a = PAST[b]; base = {v: k for k, v in PAST.items()}
    D['G2'].append(dict(id=b, b=b, s=s, zh=zh, ok=a, joke=joke, p=line('p2_' + b, 't', 'What is the past tense of %s?' % b), v=line('v2_' + b, 't', s), tag='p', q='What is the past tense of %s?' % b, ans=a, opts=[a] + no, x=[say('f_' + n, 'Splash! %s is the past tense of %s!' % (cap(n), base[n]), '哗啦！%s 是 %s 的过去式！' % (n, base[n])) for n in no]))
g2('sit', ['found', 'wrote'], 'Last night, the lion sat on a log.', '昨晚，狮子坐在一根木头上。', 'sock')
g2('hide', ['met', 'told'], 'Last night, Mia hid behind a tree.', '昨晚，Mia 躲在一棵树后面。', 'hat')
g2('find', ['rode', 'gave'], 'Last night, the cat found a red ball.', '昨晚，猫找到了一个红球。', 'key')
g2('tell', ['hid', 'sat'], 'Last night, the bear told a story.', '昨晚，熊讲了一个故事。', 'sock')
g2('give', ['met', 'found'], 'Last night, the monkey gave Ben a gift.', '昨晚，猴子给了 Ben 一份礼物。', 'scarf')
g2('meet', ['told', 'rode'], 'Last night, the duck met the lion.', '昨晚，鸭子遇见了狮子。', 'bone')
g2('ride', ['hid', 'gave'], 'Last night, the dog rode a sled.', '昨晚，狗坐了雪橇。', 'hat')
g2('write', ['sat', 'met'], 'Last night, the rabbit wrote a song.', '昨晚，兔子写了一首歌。', 'gift')
# ---------- game 3: Roll the Vowel ----------
def g3(b, pre, P, post, bad, who, zh):
    a = PAST[b]; s = pre + ' ' + P[0] + P[1] + P[2] + ' ' + post
    D['G3'].append(dict(id=b, b=b, pre=pre, P=P, post=post, bad=bad, s=s, zh=zh, p=line('p3_' + b, 't', '%s ... %s What is the past tense of %s?' % (pre, post, b)), v=line('v3_' + b, 't', s), tag='v', q='%s ___ (%s) %s' % (pre, b, post), ans=a, opts=[a, b], x=say('w3_' + b, '%s tells what %s every day. This was last night!' % (cap(b), who[0]), '%s 说的是%s每天做的事，可这是昨晚的事！' % (b, who[1]))))
g3('sit', 'Last night, two bears', ['s', 'a', 't'], 'on a bench.', 'i', ('two bears do', '两只熊'), '昨晚，两只熊坐在一条长椅上。')
g3('ride', 'Last night, we', ['r', 'o', 'de'], 'a big sled.', 'i', ('we do', '我们'), '昨晚，我们坐了一个大雪橇。')
g3('give', 'Last night, we', ['g', 'a', 've'], 'the cat a hat.', 'i', ('we do', '我们'), '昨晚，我们给了猫一顶帽子。')
g3('write', 'Last night, I', ['wr', 'o', 'te'], 'a note.', 'i', ('I do', '我'), '昨晚，我写了一张字条。')
g3('meet', 'Last night, we', ['m', 'e', 't'], 'two crabs.', 'ee', ('we do', '我们'), '昨晚，我们遇见了两只螃蟹。')
# ---------- game 4: Thaw the Band ----------
def g4(id, who, z, b, pre, post, now, act, zh, what, whatz):
    a = PAST[b]; s = '%s %s %s' % (pre, a, post)
    D['G4'].append(dict(id=id, who=who, b=b, pre=pre, post=post, s=s, zh=zh, p=line('p4_' + id, 't', '%s ... %s' % (pre, post)), v=line('v4_' + id, 't', s), tag='w', q='%s ___ %s' % (pre, post), ans=a, opts=[a, now, act], x=[say('w4_%sa' % id, 'Look, the sun! %s tells what %s does every day. This was last night!' % (cap(now), z[0]), '看，太阳出来了！%s 说的是%s每天做的事，可这是昨晚的事！' % (now, z[1])), say('w4_%sb' % id, what, whatz)]))
g4('letter', 'monkey', ('the monkey', '猴子'), 'write', 'Last night, the monkey', 'a letter.', 'writes', 'rode', '昨晚，猴子写了一封信。', 'Rode? Now the monkey rides the letter! The picture does not show that.', 'rode？猴子骑着信飞走了！图里不是这样的。')
g4('sled', 'lion', ('the lion', '狮子'), 'ride', 'Last night, the lion', 'a sled.', 'rides', 'wrote', '昨晚，狮子坐了雪橇。', 'Wrote? Now the lion only writes the word sled! The picture does not show that.', 'wrote？狮子只写了 sled 这个词！图里不是这样的。')
g4('hat', 'crab', ('the crab', '螃蟹'), 'find', 'Last night, the crab', 'a hat.', 'finds', 'met', '昨晚，螃蟹找到了一顶帽子。', 'Met? Now the crab says hello to the hat! The picture does not show that.', 'met？螃蟹在和帽子打招呼！图里不是这样的。')
g4('snow', 'Mia', ('Mia', ' Mia '), 'meet', 'Last night, Mia', 'a snowman.', 'meets', 'rode', '昨晚，Mia 遇见了一个雪人。', 'Rode? Now Mia rides the snowman! The picture does not show that.', 'rode？Mia 骑着雪人跑了！图里不是这样的。')
g4('boot', 'Kim', ('Kim', ' Kim '), 'hide', 'Last night, Kim', 'in a big boot.', 'hides', 'rode', '昨晚，Kim 躲在一只大靴子里。', 'Rode? Now Kim rides in the boot! The picture does not show that.', 'rode？Kim 坐着靴子跑了！图里不是这样的。')
# ---------- my snow globe ----------
W = dict(bear='the bear', duck='the duck', Kim='Kim', monkey='the monkey', lion='the lion', bunny='the rabbit', Ben='Ben', frog='the frog')
VA = dict(fish='rode a big fish', cake='sat on a cake', boot='hid in a big boot', man='met a snowman'); VB = dict(sock='found a red sock', joke='told a joke', song='wrote a song', hat='gave Mia a hat')
D['OWN'] = dict(w=[(k, W[k]) for k in ('bear', 'duck', 'Kim', 'monkey')], v=list(VA.items()), b=[(k, W[k]) for k in ('lion', 'bunny', 'Ben', 'frog')], c=list(VB.items()))
for w, n in D['OWN']['w']:
    for v, t in VA.items(): line('oa_%s_%s' % (w, v), 't', 'Last night, %s %s!' % (n, t))
for w, n in D['OWN']['b']:
    for v, t in VB.items(): line('ob_%s_%s' % (w, v), 't', 'And %s %s!' % (n, t))
gen('i1', 't', 'Listen to your friends. Did it already happen last night? Or do they do it every day? Pull the sky!', '听朋友说话。是昨晚已经发生的事，还是每天都做的事？把天空拉过去！')
gen('i2', 't', 'Look at the verb on the bucket. Catch the fish with its past tense!', '看看桶上的动词，把它的过去式钓上来！')
gen('i3', 't', 'This verb lost its vowel! Roll the right vowel into the past tense verb.', '这个动词的元音不见了！把对的元音滚进去，变成过去式。')
gen('i4', 't', 'Brrr! Our friends are frozen! Look at the picture. Snap the right word, and break the ice!', '好冷！朋友们冻住了！看图，掰下对的词，把冰打碎！')
gen('q1', 't', 'Every day, or last night?', '是每天，还是昨晚？'); gen('q4', 't', 'Which word is right?', '哪个词对？')
gen('ok1n', 't', 'Yes! It already happened. That is the past tense!', '对！事情已经发生了，这是过去式！'); gen('ok1d', 't', 'Yes! That happens every day!', '对！这是每天都做的事！')
gen('ok2', 't', 'What a catch!', '钓得真好！'); gen('ok3', 't', 'A new vowel! Now it is the past tense!', '换了新元音，变成过去式了！'); gen('ok4', 't', 'Crack! The ice is gone!', '咔嚓！冰碎了！')
gen('bag0', 't', 'Let’s make your own snow globe! Who is in it?', '来做你自己的雪花球！里面是谁？'); gen('bag1', 't', 'What happened last night?', '昨晚发生了什么？'); gen('bag2', 't', 'Who is your second friend?', '第二位朋友是谁？'); gen('bag3', 't', 'What did your second friend do?', '第二位朋友做了什么？')
gen('mov', 't', 'This is your snow globe! Shake it, and see last night!', '这就是你的雪花球！摇一摇，看看昨晚！'); gen('mov2', 't', 'Shake it again!', '再摇一次！')
gen('done', 't', 'Hooray! You know eight past tense verbs!', '太好了！你学会了八个动词的过去式！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it; print(it['s'], '|', it.get('full', ''), '|', it['zh'], '|', it['opts'][1:])
