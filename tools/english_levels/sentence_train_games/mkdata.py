# Items and voice lines of the four Sentence Train games. a, b = scenes of the two halves (V9 in st/scenes.js)
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': [], 'CNT': {}}; L = []; seen = {}
def line(k, sp, en, zh):
    assert k not in seen or seen[k] == en, k
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return [k, en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = line(k, sp, en, zh)
TAG = {'Simple': 's', 'Compound': 'c', 'Complex': 'x'}; ZK = {'Simple': '简单句', 'Compound': '并列句', 'Complex': '复合句'}
KS = ['Simple', 'Compound', 'Complex']
# ---------- game 1: Switch the Track ----------
def g1(id, k, s, pics, zh, p1='', p2='', z1='', z2='', trap=False):
    it = dict(id=id, k=k, s=s, ans=k, opts=KS, a=pics[0], b=pics[1] if len(pics) > 1 else None, zh=zh, tag=TAG[k], full=s, q='What kind of sentence is this? "%s"' % s, no={}, trap=trap)
    it['say'] = line('s1_' + id, 't', s, s)
    if k == 'Simple':
        it['ok'] = line('k1_' + id, 't', 'Yes, simple! One engine! %s' % s, '对，简单句！只有一个火车头。%s' % zh)
        it['no']['Compound'] = line('n1_%s_c' % id, 't', 'Splat! And joins Kim and Ben here. It does not join two sentences. Count the engines again!' if trap else 'Splat! A compound train has two engines. Here only one part can go: %s' % s, '啪嗒！这里的 and 连的是 Kim 和 Ben 两个人，不是两个句子。再数数火车头！' if trap else '啪嗒！并列句有两个火车头。这里只有一个。')
        it['no']['Complex'] = line('n1_%s_x' % id, 't', 'Splat! A complex train has a wagon. Do you see because, when or if here?', '啪嗒！复合句有小车厢。这里有 because、when 或 if 吗？')
    elif k == 'Compound':
        it['ok'] = line('k1_' + id, 't', 'Yes, compound! Two engines! %s' % s, '对，并列句！两个火车头。%s' % zh)
        it['no']['Simple'] = line('n1_%s_s' % id, 't', 'Splat! There is more than one engine. %s. %s. Both can go!' % (p1, p2), '啪嗒！火车头不止一个。%s，%s，两句都能自己开走！' % (z1, z2))
        it['no']['Complex'] = line('n1_%s_x' % id, 't', 'Splat! There is no wagon here. %s. %s. Both can go!' % (p1, p2), '啪嗒！这里没有小车厢。%s，%s，两句都能自己开走！' % (z1, z2))
    else:
        it['ok'] = line('k1_' + id, 't', 'Yes, complex! One engine and one wagon! %s' % s, '对，复合句！一个火车头，一节小车厢。%s' % zh)
        it['no']['Simple'] = line('n1_%s_s' % id, 't', 'Splat! There is one more part: %s. It can not go alone!' % p2, '啪嗒！后面还有一部分：%s。它自己开不动！' % z2)
        it['no']['Compound'] = line('n1_%s_c' % id, 't', 'Splat! A compound train has two engines. But %s can not go alone!' % p2, '啪嗒！并列句有两个火车头。可是“%s”自己开不动！' % z2)
    D['G1'].append(it)
g1('cat', 'Simple', 'The cat sleeps.', ['catsleep'], '小猫在睡觉。')
g1('kite', 'Simple', 'Kim flies a kite.', ['kimkite'], 'Kim 在放风筝。')
g1('bone', 'Simple', 'The dog eats a bone.', ['dogbone'], '小狗吃骨头。')
g1('trap', 'Simple', 'Kim and Ben walk.', ['walk'], 'Kim 和 Ben 在走路。', trap=True)
g1('bird', 'Compound', 'The dog runs, and the bird flies.', ['dogrun', 'birdfly'], '小狗在跑，小鸟在飞。', 'The dog runs', 'The bird flies', '小狗在跑', '小鸟在飞')
g1('melt', 'Compound', 'The sun is hot, so the ice cream melts.', ['sunny', 'icemelt'], '太阳很热，所以冰淇淋化了。', 'The sun is hot', 'The ice cream melts', '太阳很热', '冰淇淋化了')
g1('box', 'Compound', 'The box is big, but it is light.', ['bigbox', 'lightbox'], '箱子很大，但是很轻。', 'The box is big', 'It is light', '箱子很大', '它很轻')
g1('umb', 'Complex', 'Kim opens her umbrella because it rains.', ['umbrella', 'rain'], 'Kim 打开雨伞，因为下雨了。', '', 'because it rains', '', '因为下雨')
g1('star', 'Complex', 'We see stars when it is dark.', ['stars', 'dark'], '天黑的时候，我们看见星星。', '', 'when it is dark', '', '天黑的时候')
g1('home', 'Complex', 'If it rains, we stay home.', ['rain', 'home'], '如果下雨，我们就待在家里。', '', 'if it rains', '', '如果下雨')
# ---------- game 2: Runaway Wagon. Which part can go by itself? ----------
def g2(id, l, r, e, a, b, zh, zw):
    full = l + ' ' + r; en, wa = (l, r) if e == 0 else (r, l); w0 = wa.strip(',.'); w0 = w0[0].lower() + w0[1:]; e0 = en.strip(',.'); e0 = e0[0].upper() + e0[1:]
    cl = lambda t: t.strip(',.')
    it = dict(id=id, k='front' if e else 'back', s=full, ans=cl(en), opts=[cl(l), cl(r)], l=l, r=r, e=e, a=a, b=b, zh=zh, tag='x', full=full, q='Which part can stand alone? "%s"' % full, no={})
    it['say'] = line('s2_' + id, 't', full, full); it['ok'] = line('k2_' + id, 't', 'Yes! %s. It can go by itself, and it pulls the wagon!' % e0, '对！这一半自己能开走，还能拉上小车厢！' + zh)
    it['no'][cl(wa)] = line('n2_' + id, 't', 'Whoa! %s... Then what? This part can not go alone. It rolls away!' % (w0[0].upper() + w0[1:]), '哇！“%s”……然后呢？这一半自己开不动，滑下坡啦！' % zw)
    D['G2'].append(it)
g2('happy', 'Mia is happy', 'because she has a balloon.', 0, 'miahappy', 'miaballoon', 'Mia 很开心，因为她有一个气球。', '因为她有一个气球')
g2('run', 'The cat runs away', 'when the dog barks.', 0, 'catrun', 'dogbark', '小狗叫的时候，小猫跑开了。', '当小狗叫的时候')
g2('wet', 'Kim gets wet', 'if the umbrella breaks.', 0, 'umbwet', 'brokenumb', '如果雨伞坏了，Kim 就会淋湿。', '如果雨伞坏了')
g2('snow', 'If it snows,', 'we make a snowman.', 1, 'snowy', 'snowkids', '如果下雪，我们就堆雪人。', '如果下雪')
g2('night', 'When it is night,', 'Ben sleeps.', 1, 'dark', 'bensleep', '晚上的时候，Ben 睡觉。', '晚上的时候')
g2('dark', 'Because the room is dark,', 'Ben turns on the light.', 1, 'darkroom', 'lighton', '因为房间很黑，Ben 打开了灯。', '因为房间很黑')
g2('eat', 'If Ben is hungry,', 'he eats an apple.', 1, 'benhungry', 'beneat', '如果 Ben 饿了，他就吃一个苹果。', '如果 Ben 饿了')
# ---------- game 3: Train Factory. Hook on the part that the order asks for ----------
def g3(id, k, eng, right, wrong, a, b, zh):
    full = eng + (', ' if k == 'Compound' else ' ') + right + '.'
    it = dict(id=id, k=k, s=eng + ' ___.', ans=right, opts=[right] + [w for w, _ in wrong], eng=eng, a=a, b=b, zh=zh, tag=TAG[k], full=full, q='Make a %s sentence: %s ___.' % (k.lower(), eng), no={})
    it['say'] = line('s3_' + id, 't', 'The order says: %s! %s...' % (k.lower(), eng), '')
    it['ok'] = line('k3_' + id, 't', 'Yes, a %s train! %s' % (k.lower(), full), '对，%s！%s' % (ZK[k], zh))
    M = {'Simple': ('There is still only one engine, so that is simple.', '还是只有一个火车头，那是简单句。'), 'Compound': ('That is one more engine, so that is compound.', '这又是一个火车头，那是并列句。'), 'Complex': ('That is a wagon, so that is complex.', '这是一节小车厢，那是复合句。')}
    for i, (w, t) in enumerate(wrong): it['no'][w] = line('n3_%s_%d' % (id, i), 't', 'Crash! %s. %s The order says %s!' % (w[0].upper() + w[1:], M[t][0], k.lower()), '哗啦！%s订单要的是%s！' % (M[t][1], ZK[k]))
    D['G3'].append(it)
C, X, S = 'Compound', 'Complex', 'Simple'
g3('coat', X, 'Kim wears a coat', 'because it is cold', [('and a hat', S), ('and Ben wears a hat', C)], 'kimcoat', 'snowy', 'Kim 穿着外套，因为天很冷。')
g3('ball', C, 'Ben has a ball', 'and Mia has a kite', [('and a hat', S), ('because he likes it', X)], 'benball', 'miakite', 'Ben 有一个球，Mia 有一个风筝。')
g3('wake', X, 'The cat wakes up', 'when the dog barks', [('in the morning', S), ('and it runs away', C)], 'catwake', 'dogbark', '小狗叫的时候，小猫醒了。')
g3('strong', C, 'The dog is small', 'but it is strong', [('and brown', S), ('because it is a baby', X)], 'dogsmall', 'dogstrong', '小狗很小，但是很有力气。')
g3('home', X, 'We stay home', 'if it rains', [('with the dog', S), ('but Mia goes out', C)], 'home', 'rain', '如果下雨，我们就待在家里。')
g3('wash', C, 'The dog is dirty', 'so Ben washes it', [('and wet', S), ('when it is in the mud', X)], 'dogmud', 'wash', '小狗很脏，所以 Ben 给它洗澡。')
# ---------- game 4: Movie Train. Watch, then build the sentence from three pieces ----------
def g4(id, k, p1, w, p2, x, a, b, zh, silly, sz, first=''):
    full = '%s %s %s' % (p1, w, p2); s = '%s ___ %s' % (p1, p2)
    it = dict(id=id, k=k, s=s, ans=w, opts=[w, x], p=[p1, p2], a=a, b=b, zh=zh, tag=TAG[k], full=full, q='Which word fits? "%s"' % s, no={})
    it['ok'] = line('k4_' + id, 't', 'Yes! %s What a movie! That is a %s train.' % (full, k.lower()), '对！%s真好看！这是%s。' % (zh, ZK[k]))
    it['no'][x] = line('n4_' + id, 't', silly, sz)
    D['G4'].append(it)
g4('pizza', C, 'Ben is hungry,', 'so', 'he eats a pizza.', 'because', 'benhungry', 'pizza', 'Ben 饿了，所以他吃披萨。', 'Because tells why. The pizza does not make Ben hungry! Watch: first hungry, then pizza.', 'because 说明原因。披萨可不会让 Ben 变饿！看电影：先饿了，再吃披萨。')
g4('pop', X, 'Mia is sad', 'because', 'her balloon popped.', 'so', 'miasad', 'balloonpop', 'Mia 很难过，因为她的气球爆了。', 'So tells what happens next. A sad face does not pop a balloon! Why is Mia sad?', 'so 说明接下来的结果。难过的脸可不会把气球弄爆！Mia 为什么难过？')
g4('fly', C, 'The frog can jump,', 'but', 'it can not fly.', 'so', 'frogjump', 'frogfall', '青蛙会跳，但是不会飞。', 'So tells what happens next. It can, then it can not. That is different!', 'so 说明接下来的结果。会，然后不会：不一样了！')
g4('barks', X, 'The cat wakes up', 'when', 'the dog barks.', 'or', 'catwake', 'dogbark', '小狗叫的时候，小猫醒了。', 'Or gives a choice. Nobody has to pick here! What time does the cat wake up?', 'or 表示选择。这里不用选！小猫什么时候醒？')
g4('tired', C, 'Mia is tired,', 'so', 'she goes to bed.', 'if', 'miatired', 'miabed', 'Mia 累了，所以她去睡觉。', 'If means maybe. But Mia is in bed already! First tired, then bed.', 'if 表示可能。可是 Mia 已经上床了！先累了，再睡觉。')
g4('swim', X, 'We will swim', 'if', 'it is hot.', 'so', 'swim', 'hot', '如果天热，我们就去游泳。', 'So tells what happens next. Swimming does not make the day hot! Maybe it is hot, maybe not.', 'so 说明接下来的结果。游泳可不会让天变热！天可能热，也可能不热。')
# ---------- general lines ----------
gen('i1', 't', 'Game one: Switch the Track! A mystery train is coming. Read the sentence. Is it simple, compound or complex? Pull the lever to its station!', '游戏 1：扳道岔！一列神秘火车开来了。读一读句子，是简单句、并列句，还是复合句？把拉杆拖向它的车站！')
gen('mo1', 'm', 'I am the driver! Please, no mud today!', '我是小司机！今天可别掉进泥坑！')
gen('i2', 't', 'Game two: Runaway Wagon! The train is in two parts. Which part can go by itself? Tap it, and it saves the wagon!', '游戏 2：逃跑的车厢！火车断成了两半。哪一半自己能开走？点它，去救小车厢！')
gen('mo2', 'm', 'Hurry! A wagon has no engine, and the hill is steep!', '快！小车厢没有火车头，山坡又很陡！')
gen('i3', 't', 'Game three: Train Factory! Read the order. Drag the right part to the train. Then pull the whistle and test it!', '游戏 3：火车工厂！读一读订单，把对的一节拖到火车上，再拉汽笛试一试！')
gen('mo3', 'm', 'Wrong parts go crash, bang, boom!', '装错了会哗啦、砰、咚！')
gen('i4', 't', 'Game four: Movie Train! Watch the movie. Then build the sentence from three pieces. One piece does not belong!', '游戏 4：电影火车！先看电影，再用三块车厢拼出句子。有一块是多出来的！')
gen('mo4', 'm', 'Ooh, a movie! Who has popcorn?', '哇，看电影！谁有爆米花？')
gen('w4', 't', 'Watch! First this. Then this. Now build the sentence!', '看！先是这个，再是这个。现在拼出句子！')
gen('ord4', 't', 'Backwards! The movie runs the wrong way! A sentence starts with a big letter.', '反啦！电影倒着放了！句子要从大写字母开始。')
gen('pull3', 't', 'It fits! Now pull the whistle!', '装好了！现在拉汽笛！')
gen('fin4', 't', 'All aboard! Your train comes to Party Station! Pull the whistle. Tap a player to hear a solo!', '全体上车！你的火车开进派对车站啦！拉一拉汽笛，点一位乐手，听听独奏！')
gen('bag0', 't', 'You win new paint! Pick a color for your own train!', '你赢得了新油漆！给自己的火车选一个颜色吧！')
gen('bag1', 't', 'You win a hat for your train! Pick one!', '你赢得了一顶火车帽子！选一个吧！')
gen('bag2', 't', 'You win a flag for your train! Pick one!', '你赢得了一面火车旗！选一面吧！')
gen('bag3', 't', 'You win a party machine for your train! Pick one!', '你赢得了一台派对机器！选一台吧！')
gen('done', 't', 'Great job! Now you know simple, compound and complex sentences!', '太棒了！现在你认识简单句、并列句和复合句了！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('%s|%s|%s' % x for x in L) + '\n'); print(len(L), 'lines')
