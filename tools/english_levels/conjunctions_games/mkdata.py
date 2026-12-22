# Items and voice lines for the four Level 9 games (joining words). a, b = the scenes of the two halves (see V9 in art9.js).
import sys, json
LV = int(sys.argv[1])
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': [], 'CNT': {}}; L = []; seen = {}
def line(k, sp, en, zh):
    if k in seen: assert seen[k] == en, (k, en, seen[k])
    else: seen[k] = en; L.append((k, sp, en))
    return [k, en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = line(k, sp, en, zh)
W = {'and': ('And adds more.', 'and 表示再加上。'), 'but': ('But tells something different.', 'but 表示不一样、有转折。'), 'or': ('Or gives a choice.', 'or 表示选择。'), 'so': ('So tells what happens next.', 'so 说明接下来的结果。'),
     'because': ('Because tells why.', 'because 说明原因。'), 'when': ('When tells the time.', 'when 说明什么时候。'), 'if': ('If tells what may happen.', 'if 表示可能发生的情况。')}
TAG = lambda w: 'c' if w in ('and', 'but', 'or', 'so') else 's'
def word(g, id, s, ans, wrong, a, b, zh, hint, hz):
    full = s.replace('___', ans); it = dict(id=id, k=ans.lower(), s=s, ans=ans, opts=[ans] + wrong, a=a, b=b, zh=zh, tag=TAG(ans.lower()), full=full, no={})
    it['say'] = line('s%d_%s' % (g, id), 't', s.replace('___', '...'), s); it['ok'] = line('k%d_%s' % (g, id), 't', 'Yes! %s %s' % (full, W[ans.lower()][0]), '对！%s%s' % (zh, W[ans.lower()][1]))
    for w in wrong: it['no'][w] = line('n%d_%s_%s' % (g, id, w), 't', 'Splash! %s %s' % (W[w.lower()][0], hint), '扑通！%s%s' % (W[w.lower()][1], hz))
    D['G%d' % g].append(it)
H = {'and': ('Here we add one more thing.', '这里是再加上一件事。'), 'or': ('Here we can pick one.', '这里是二选一。'), 'when': ('Here we need the time.', '这里要说明时间。')}
# ---------- game 1: Wobbly Bridge. "and" is never offered when another joining word is the answer ----------
def g1(*x): word(1, *x)

if LV == 1: g1('and2', 'The ball is red, ___ the balloon is blue.', 'and', ['or', 'so'], 'redball', 'blueballoon', '球是红色的，气球是蓝色的。', *H['and'])
if LV == 1: g1('but1', 'The dog is small, ___ it is strong.', 'but', ['so', 'or'], 'dogsmall', 'dogstrong', '小狗很小，但是很有力气。', 'Small, then strong: what a surprise!', '很小，却很有力气：真没想到！')
if LV == 2: g1('but2', 'The box is big, ___ it is light.', 'but', ['so', 'because'], 'bigbox', 'lightbox', '箱子很大，但是很轻。', 'Big, then light: what a surprise!', '很大，却很轻：真没想到！')
if LV == 1: g1('or1', 'We can swim, ___ we can play ball.', 'or', ['so', 'but'], 'swim', 'playball', '我们可以游泳，或者玩球。', *H['or'])

if LV == 1: g1('so1', 'It rains, ___ Kim opens her umbrella.', 'so', ['or', 'but'], 'rain', 'umbrella', '下雨了，所以 Kim 打开雨伞。', 'First the rain comes. What happens next?', '先下雨，接下来会怎样？')
g1('so2', 'The dog is dirty, ___ Ben washes it.', 'so', ['or', 'but'] if LV == 1 else ['because', 'or'], 'dogmud', 'wash', '小狗很脏，所以 Ben 给它洗澡。', 'First the dog is dirty. What happens next?', '小狗先弄脏了，接下来会怎样？')
if LV == 2: g1('bec1', 'Kim opens her umbrella ___ it rains.', 'because', ['so', 'or'], 'umbrella', 'rain', 'Kim 打开雨伞，因为下雨了。', 'Why does Kim open her umbrella?', 'Kim 为什么打开雨伞？')
if LV == 2: g1('bec2', 'Mia is happy ___ she has a balloon.', 'because', ['so', 'or'], 'miahappy', 'miaballoon', 'Mia 很开心，因为她有一个气球。', 'Why is Mia happy?', 'Mia 为什么开心？')
if LV == 2: g1('when1', 'The flowers grow ___ it rains.', 'when', ['or', 'so'], 'flowers', 'rain', '下雨的时候，花儿生长。', *H['when'])
if LV == 2: g1('when2', 'We see stars ___ it is dark.', 'when', ['or', 'so'], 'stars', 'dark', '天黑的时候，我们看见星星。', *H['when'])
if LV == 2: g1('if1', '___ it rains, we stay home.', 'If', ['So', 'Or'], 'rain', 'home', '如果下雨，我们就待在家里。', 'Maybe it rains, maybe not.', '可能下雨，也可能不下。')
if LV == 2: g1('if2', '___ you are hungry, you can eat an apple.', 'If', ['So', 'Or'], 'benhungry', 'beneat', '如果你饿了，可以吃一个苹果。', 'Maybe you are hungry, maybe not.', '你可能饿，也可能不饿。')
if LV == 1:
    g1('and3', 'The dog runs, ___ the bird flies.', 'and', ['so', 'or'], 'dogrun', 'birdfly', '小狗在跑，小鸟在飞。', *H['and'])
    g1('but3', 'The dog has a crown, ___ it is not a king.', 'but', ['so', 'or'], 'dogking', 'notking', '小狗有一顶皇冠，但是它不是国王。', 'A crown on a dog? What a surprise!', '小狗戴皇冠？真没想到！')
    g1('or3', 'Is the hat red, ___ is it blue?', 'or', ['so', 'but'], 'redhat', 'bluehat', '帽子是红色的，还是蓝色的？', *H['or'])
# ---------- game 2: Silly Story Machine. Pick an ending; the silly ones are acted out, too ----------
def g2(id, w, s, a, right, wrong, zh):
    full = s.replace('___', right[0]); it = dict(id=id, k=w, w=w, s=s, ans=right[0], a=a, b=right[1], opts=[right[0]] + [x[0] for x in wrong], vig={right[0]: right[1]}, ozh={right[0]: right[2]}, zh=zh, tag=TAG(w), full=full, no={})
    it['say'] = line('s2_' + id, 't', s.replace('___', '...'), s); it['ok'] = line('k2_' + id, 't', 'Yes! %s' % full, '对！' + zh)
    for i, (t, v, tz, silly, sz) in enumerate(wrong): it['vig'][t] = v; it['ozh'][t] = tz; it['no'][t] = line('n2_%s_%d' % (id, i), 't', silly, sz)
    D['G2'].append(it)
if LV == 1: g2('cold', 'so', 'Kim is cold, so ___.', 'kimcold', ('she puts on a coat', 'kimcoat', '她穿上外套'), [('she eats ice cream', 'icecube', '她吃冰淇淋', 'Brrr! Now Kim is an ice cube! That does not help.', '好冷！Kim 冻成冰块了！这可不行。'), ('she jumps in the pool', 'coldpool', '她跳进泳池', 'Splash! Now Kim is cold and wet!', '扑通！Kim 现在又冷又湿！')], 'Kim 觉得冷，所以她穿上外套。')
if LV == 1: g2('hungry', 'so', 'The dog is hungry, so ___.', 'doghungry', ('it eats a bone', 'dogbone', '它吃骨头'), [('it eats a drum', 'dogdrum', '它吃鼓', 'Crunch! Ouch! A drum is not food!', '嘎嘣！哎哟！鼓可不能吃！'), ('it wears a crown', 'dogking', '它戴皇冠', 'A king dog! But the king is still hungry!', '狗国王！可是国王还是很饿！')], '小狗饿了，所以它吃骨头。')
if LV == 1: g2('strong', 'but', 'The dog is small, but ___.', 'dogsmall', ('it is strong', 'dogstrong', '它很有力气'), [('it is little', 'doglittle', '它很小', 'Little is the same as small! But needs something different.', 'little 和 small 意思一样！but 后面要不一样。'), ('it is tiny', 'dogtiny', '它非常小', 'Tiny is small, too! Where is the dog? But needs something different.', 'tiny 也是小！小狗去哪儿了？but 后面要不一样。')], '小狗很小，但是很有力气。')
if LV == 1: g2('tired', 'but', 'Ben is tired, but ___.', 'bentired', ('he can not sleep', 'benawake', '他睡不着'), [('he is sleepy', 'bentired', '他很困', 'Sleepy is the same as tired! But needs something different.', 'sleepy 和 tired 意思差不多！but 后面要不一样。'), ('he goes to bed', 'bensleep', '他去睡觉', 'Good night, Ben! No surprise there. But needs a surprise.', '晚安，Ben！这一点也不意外。but 后面要有转折。')], 'Ben 很累，但是他睡不着。')
if LV == 2: g2('happy', 'because', 'Mia is happy because ___.', 'miahappy', ('she has a balloon', 'miaballoon', '她有一个气球'), [('her balloon pops', 'balloonpop', '她的气球爆了', 'Pop! Oh no, now Mia is sad!', '啪！糟糕，Mia 难过了！'), ('she lost her hat', 'losthat', '她丢了帽子', 'Where is the hat? Now Mia is sad!', '帽子去哪儿了？Mia 难过了！')], 'Mia 很开心，因为她有一个气球。')
if LV == 2: g2('wet', 'because', 'Ben is wet because ___.', 'benwet', ('it rains', 'benrain', '下雨了'), [('the sun shines', 'bensun', '太阳出来了', 'Look! The sun makes Ben dry, not wet!', '看！太阳把 Ben 晒干了，不会弄湿他！'), ('he eats an apple', 'beneat', '他吃苹果', 'Crunch! An apple does not make Ben wet!', '咔嚓！吃苹果不会把 Ben 弄湿！')], 'Ben 湿了，因为下雨了。')
if LV == 2: g2('wake', 'when', 'The cat wakes up when ___.', 'catwake', ('the dog barks', 'dogbark', '小狗叫'), [('it is quiet', 'quiet', '很安静', 'Shh! It is quiet, so the cat still sleeps!', '嘘！这么安静，小猫还在睡！'), ('it is asleep', 'catsleep', '它睡着了', 'The cat can not sleep and wake up at the same time!', '小猫不能一边睡觉一边醒来呀！')], '小狗叫的时候，小猫醒了。')
if LV == 2: g2('rain', 'if', 'If it rains, ___.', 'rain', ('we use an umbrella', 'umbtwo', '我们打伞'), [('we fly a kite', 'kiterain', '我们放风筝', 'Oh no! The kite is wet, and it can not fly!', '糟糕！风筝湿了，飞不起来！'), ('we lie in the sun', 'sunbathe', '我们晒太阳', 'What sun? It is raining on Ben!', '哪有太阳？雨都淋到 Ben 身上了！')], '如果下雨，我们就打伞。')
if LV == 1: g2('pets', 'and', 'Kim has a cat, and ___.', 'kimcat', ('she has a dog', 'kimtwo', '她有一只狗'), [('she has no cat', 'nocat', '她没有猫', 'What? The cat is right there! And adds more.', '什么？小猫就在那儿！and 是再加上。'), ('the cat is a dog', 'catdog', '这只猫是狗', 'Woof? A cat is not a dog!', '汪？猫可不是狗！')], 'Kim 有一只猫，还有一只狗。')
if LV == 1: g2('boat', 'or', 'We can walk, or ___.', 'walk', ('we can take a boat', 'boat', '我们可以坐船'), [('we can walk', 'walk', '我们可以走路', 'That is the same! Or gives a new choice.', '这是一样的！or 要给一个新的选择。'), ('we can use our feet', 'feet', '我们可以用脚走', 'Feet? That is walking, too! Or gives a new choice.', '用脚？那也是走路！or 要给一个新的选择。')], '我们可以走路，或者坐船。')
if LV == 1:
    g2('jump', 'and', 'The dog can jump, and ___.', 'dogjump', ('it can run, too', 'dogrun', '它还会跑'), [('it can not jump', 'cannotrun', '它不会跳', 'What? The dog jumps right there! And adds more.', '什么？小狗正在跳呢！and 是再加上。'), ('the dog is a cat', 'dogcat', '这只狗是猫', 'Meow? A dog is not a cat!', '喵？狗可不是猫！')], '小狗会跳，而且还会跑。')
    g2('juice', 'or', 'You can drink milk, or ___.', 'milk', ('you can drink juice', 'juice', '你可以喝果汁'), [('you can drink milk', 'milk', '你可以喝牛奶', 'Milk, or milk? That is the same! Or gives a new choice.', '牛奶，或者牛奶？一样的！or 要给一个新的选择。'), ('you can eat a shoe', 'eatshoe', '你可以吃鞋子', 'Yuck! A shoe is not food!', '呸呸！鞋子可不能吃！')], '你可以喝牛奶，或者可以喝果汁。')
if LV == 2:
    g2('cold2', 'so', 'It is cold, so ___.', 'snowy', ('Ben puts on a coat', 'bencoat', 'Ben 穿上外套'), [('Ben swims', 'coldswim', 'Ben 游泳', 'Brrr! The water is so cold!', '好冷！水太冰了！'), ('the snowman melts', 'smelt', '雪人化了', 'No! A snowman melts on a hot day!', '不对！天热的时候雪人才会化！')], '天很冷，所以 Ben 穿上外套。')
    g2('night', 'when', 'Ben sleeps when ___.', 'bensleep', ('it is night', 'dark', '到了晚上'), [('he eats an apple', 'beneat', '他吃苹果', 'Munch, munch! Ben can not sleep and eat at the same time!', '咔嚓咔嚓！Ben 不能一边睡觉一边吃东西！'), ('he runs', 'benrun', '他跑步', 'Zoom! Ben can not sleep and run at the same time!', '嗖！Ben 不能一边睡觉一边跑步！')], '晚上的时候，Ben 睡觉。')
    g2('bath', 'if', 'If the dog is dirty, ___.', 'dogmud', ('Ben washes it', 'wash', 'Ben 给它洗澡'), [('it plays in the mud', 'playmud', '它在泥里玩', 'Splat! That makes the dog more dirty!', '啪嗒！那样小狗就更脏了！'), ('it is clean', 'dogclean', '它很干净', 'Dirty and clean at the same time? No way!', '又脏又干净？不可能！')], '如果小狗脏了，Ben 就给它洗澡。')
# ---------- game 3: Captain Frog. Can the boat float alone? A half needs a life ring with the other half ----------
def g3(id, s, half, zh, ring=None, bad=None, full=None, fz=None):
    ans = 'It sinks' if half else 'It floats'
    it = dict(id=id, k='half' if half else 'whole', s=s, ans=ans, opts=['It floats', 'It sinks'], zh=zh, tag='h', full=s, half=half, no={}, q='Can this stand alone? "%s"' % s)
    it['say'] = line('s3_' + id, 't', s, s)
    if half:
        it['ok'] = line('k3_' + id, 't', 'Right, it sinks! It can not stand alone. Quick, throw the ring that saves it!', '对，它会沉！它不能单独成句。快，扔出能救它的救生圈！')
        it['no']['It floats'] = line('n3_' + id, 't', "Glug, glug! It is going down! Listen again: %s Then what?" % s, '咕噜咕噜！船在往下沉！再听一遍：%s 然后呢？' % s)
        it['ring'] = [ring, bad]; it['rok'] = line('r3_' + id, 't', 'Saved! %s' % full, '得救了！' + fz); it['rno'] = line('q3_' + id, 't', 'Splash! That one can not stand alone, either. Throw a whole sentence!', '扑通！这一句也不能单独站住。要扔一个完整的句子！'); it['full'] = full
    else:
        it['ok'] = line('k3_' + id, 't', 'Yes, it floats! %s It can stand alone.' % s, '对，它能浮！它能单独成句，是完整的句子。')
        it['no']['It sinks'] = line('n3_' + id, 't', 'Look, the boat stays up! %s It is a whole sentence.' % s, '看，船没有沉！这是一个完整的句子。')
    D['G3'].append(it)
if LV == 2: g3('w1', 'Kim sings.', False, 'Kim 唱歌。'); g3('w2', 'The dog runs, and the cat sleeps.', False, '小狗跑，小猫睡觉。'); g3('w3', 'It rains, so we stay home.', False, '下雨了，所以我们待在家里。'); g3('w4', 'Ben is wet because it rains.', False, 'Ben 湿了，因为下雨了。'); g3('w5', 'If it rains, we stay home.', False, '如果下雨，我们就待在家里。')
if LV == 2: g3('h1', 'Because it rains.', True, '因为下雨。', 'Kim is wet', 'when it is dark', 'Kim is wet because it rains.', 'Kim 湿了，因为下雨了。')
if LV == 2: g3('h2', 'When the dog barks.', True, '当小狗叫的时候。', 'The cat runs away', 'if it is hot', 'The cat runs away when the dog barks.', '小狗叫的时候，小猫跑开了。')
if LV == 2: g3('h3', 'If you are cold.', True, '如果你冷。', 'You can wear a coat', 'because it is red', 'You can wear a coat if you are cold.', '如果你冷，可以穿外套。')
if LV == 2: g3('h4', 'Because she has a cake.', True, '因为她有一个蛋糕。', 'Mia is happy', 'if it snows', 'Mia is happy because she has a cake.', 'Mia 很开心，因为她有一个蛋糕。')
if LV == 2: g3('h5', 'When it is dark.', True, '当天黑的时候。', 'We see stars', 'because he runs', 'We see stars when it is dark.', '天黑的时候，我们看见星星。')
# ---------- game 4: Island Band. Everything mixed ----------
def g4(*x): word(4, *x)
if LV == 1: g4('and', 'Kim has a cat, ___ Ben has a dog.', 'and', ['or', 'so'], 'kimcat', 'bendog', 'Kim 有一只猫，Ben 有一只狗。', *H['and'])
if LV == 1: g4('but', 'The frog can jump, ___ it can not fly.', 'but', ['so', 'or'], 'frogjump', 'frogfall', '青蛙会跳，但是不会飞。', 'It can, then it can not. That is different!', '会，然后不会：不一样了！')
if LV == 2: g4('but', 'The frog can jump, ___ it can not fly.', 'but', ['so', 'because'], 'frogjump', 'frogfall', '青蛙会跳，但是不会飞。', 'It can, then it can not. That is different!', '会，然后不会：不一样了！')
if LV == 1: g4('or', 'Is it a cat, ___ is it a dog?', 'or', ['so', 'but'], 'iscat', 'isdog', '这是猫，还是狗？', *H['or'])
if LV == 2: g4('or', 'Is it a cat, ___ is it a dog?', 'or', ['so', 'because'], 'iscat', 'isdog', '这是猫，还是狗？', *H['or'])
if LV == 1: g4('so', 'Ben is hungry, ___ he eats an apple.', 'so', ['or', 'but'], 'benhungry', 'beneat', 'Ben 饿了，所以他吃一个苹果。', 'First Ben is hungry. What happens next?', 'Ben 先饿了，接下来会怎样？')
if LV == 2: g4('bec', 'Mia is sad ___ her balloon is gone.', 'because', ['so', 'or'], 'miasad', 'balloongone', 'Mia 很难过，因为她的气球飞走了。', 'Why is Mia sad?', 'Mia 为什么难过？')
if LV == 2: g4('when', 'Ben sleeps ___ it is dark.', 'when', ['or', 'so'], 'bensleep', 'dark', '天黑的时候，Ben 睡觉。', *H['when'])
if LV == 2: g4('if', '___ you are cold, you can wear a coat.', 'If', ['So', 'Or'], 'kimcold', 'kimcoat', '如果你冷，可以穿外套。', 'Maybe you are cold, maybe not.', '你可能冷，也可能不冷。')

if LV == 2: g4('so3', 'Mia is thirsty, ___ she drinks water.', 'so', ['because', 'or'], 'thirsty', 'drink', 'Mia 口渴了，所以她喝水。', 'First Mia is thirsty. What happens next?', 'Mia 先口渴了，接下来会怎样？')
if LV == 1:
    g4('but2', 'It is cold, ___ Ben eats ice cream.', 'but', ['so', 'or'], 'snowy', 'benice', '天很冷，但是 Ben 在吃冰淇淋。', 'Ice cream on a cold day? What a surprise!', '这么冷还吃冰淇淋？真没想到！')
    g4('so2', 'The room is dark, ___ Ben turns on the light.', 'so', ['or', 'but'], 'darkroom', 'lighton', '房间很黑，所以 Ben 打开了灯。', 'First the room is dark. What happens next?', '房间先黑了，接下来会怎样？')
gen('i1', 't', 'Game one: the Wobbly Bridge! The bridge lost its word. Look at the two pictures. Then pick the word that joins them.', '游戏 1：摇摇桥！桥上的词丢了。看两幅图，再选出能把它们连起来的词。')
gen('mo1', 'm', 'Pick a good one, please! I have a cake, and I do not want to swim!', '请选对哦！我端着蛋糕，可不想游泳！')
gen('i2', 't', 'Game two: the Silly Story Machine! Pick an ending, and the machine plays it. Which ending makes sense?', '游戏 2：搞笑故事机！选一个结尾，机器就会演出来。哪个结尾才合理？')
gen('mo2', 'm', 'Some endings are very, very silly!', '有些结尾特别特别搞笑！')
if LV == 2: gen('i3', 't', 'Game three: Captain Frog! Read the sail. A sentence that can stand alone floats. One that can not stand alone sinks. Does this boat float, or does it sink?', '游戏 3：青蛙船长！读读船帆上的话。能单独成句的会浮起来，不能单独成句的会沉下去。这只船会浮还是会沉？')
if LV == 2: gen('mo3', 'm', 'Help the captain! The water is cold!', '快帮帮船长！水好冷！')
gen('i4', 't', ('Game three:' if LV == 1 else 'Game four:') + ' the Island Band! Every right word brings one more player. Listen to the music grow!', ('游戏 3：' if LV == 1 else '游戏 4：') + '小岛乐队！每选对一个词，就多一位乐手。听音乐越来越丰富！')
gen('mo4', 'm', 'And the cake is still in one piece!', '蛋糕还好好的呢！')
gen('fin4', 't', 'We made it! The cake is here, and the band is ready! Tap a player to hear a solo!', '我们到啦！蛋糕送到了，乐队也准备好了！点一位乐手，听听独奏！')
BG = [('a party horn', '一个派对喇叭'), ('a balloon', '一个气球'), ('a gift', '一个礼物'), ('a cake', '一个蛋糕')]
for i, (e, z) in enumerate(BG[1:] if LV == 1 else BG): gen('bag%d' % i, 't', 'You got %s for the island party!' % e, '你为小岛派对拿到了%s！' % z)
gen('done', 't', 'Great job! Now you can join sentences!', '太棒了！现在你会把句子连起来了！')
json.dump(D, open('../cg%d/data.json' % LV, 'w'), ensure_ascii=False); open('../cg%d/lines.txt' % LV, 'w').write('\n'.join('%s|%s|%s' % x for x in L) + '\n'); print(len(L), 'lines')
