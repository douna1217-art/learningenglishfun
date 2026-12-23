# Items and voice lines of the four camp games (reflexive pronouns: more than one, Grade 2).
import json
D = {'GEN': {}, 'V': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def gen(k, sp, en, zh): line(k, sp, en); D['GEN'][k] = [k, en, zh]
# ---------- game 1: Sandwich Slingshot. One person or more than one? ----------
VZ = dict(Help=('food', '请自己拿着吃吧！'), Dry=('towel', '把自己擦干吧！'), Wash=('sponge', '给自己洗一洗吧！'))
def g1(id, vb, w, one, many):
    s = '%s %s!' % (vb, w); line('s1_' + s.split()[0] + w, 't', s); a = 'one person' if w == 'yourself' else 'two or more people'
    D['G1'].append(dict(id=id, prop=VZ[vb][0], w=w, one=[one], many=many, s=s, t=s, zh=VZ[vb][1], v='s1_' + vb + w, tag='y', q=s + ' Who is it for?', ans=a, opts=['one person', 'two or more people']))
g1('s1', 'Help', 'yourself', 'Ben', ['Kim', 'Mia']); g1('p1', 'Help', 'yourselves', 'Kim', ['Ben', 'Sam']); g1('s2', 'Dry', 'yourself', 'Mia', ['Ben', 'Sam']); g1('p2', 'Dry', 'yourselves', 'Sam', ['Kim', 'Mia', 'Ben'])
g1('s3', 'Wash', 'yourself', 'Sam', ['Kim', 'Ben']); g1('p3', 'Wash', 'yourselves', 'Mia', ['Kim', 'Ben']); g1('p4', 'Help', 'yourselves', 'Ben', ['Mom', 'Dad'])
gen('x1_yourself', 't', 'Yourself has self. Self means one person!', 'yourself 里是 self：表示一个人！'); gen('x1_yourselves', 't', 'Yourselves has selves. Selves means two or more people!', 'yourselves 里是 selves：表示两个或更多的人！')
# ---------- game 2: Skip the Stone. Which word fits? ----------
def say_(sp, t): return {'Kim': 'Kim: “%s”', 'Mia': 'Mia: “%s”', 'mo': 'Mo: “%s”'}.get(sp, '%s') % t
VO = {'Kim': 'a', 'Mia': 'a', 'mo': 'm'}
def g2(id, who, a, sp, w, opts, zh):
    s = say_(sp, a + ' ___.'); line('p2_' + id, VO.get(sp, 't'), a + '...'); line('v2_' + id, VO.get(sp, 't'), a + ' ' + w + '.')
    D['G2'].append(dict(id=id, who=who, sp=sp, w=w, s=s, t=s.replace('___', w), zh=zh, p='p2_' + id, v='v2_' + id, tag='p', q=s + ' Which word fits?', ans=w, opts=opts))
g2('we', ['Kim', 'Mia'], 'In the lake, we see', 'Kim', 'ourselves', ['ourselves', 'themselves', 'yourselves'], '在湖里，我们看见了我们自己。')
g2('andI', ['Mia', 'Ben'], 'Ben and I look at', 'Mia', 'ourselves', ['ourselves', 'themselves', 'myself'], 'Ben 和我看着我们自己。')
g2('you', ['Ben', 'Sam'], 'Boys, you see', 'mo', 'yourselves', ['yourselves', 'ourselves', 'themselves'], '男孩们，你们看见了你们自己。')
g2('boys', ['Ben', 'Sam'], 'In the lake, the boys see', '', 'themselves', ['themselves', 'ourselves', 'himself'], '在湖里，男孩们看见了自己。')
g2('dogs', ['dog', 'dog2'], 'The dogs look at', '', 'themselves', ['themselves', 'yourselves', 'itself'], '小狗们看着自己。')
g2('kids', ['Kim', 'Ben'], 'Kim and Ben smile at', '', 'themselves', ['themselves', 'herself', 'ourselves'], 'Kim 和 Ben 对着自己笑。')
g2('kim', ['Kim'], 'In the lake, Kim sees', '', 'herself', ['herself', 'themselves', 'yourselves'], '在湖里，Kim 看见了自己。')
for w, e, z in (('ourselves', 'Ourselves goes with we.', 'ourselves 和 we 是一对：我们自己。'), ('yourselves', 'Yourselves goes with you, when you means two or more people.', 'yourselves 和 you 是一对：两个或更多的“你们”。'), ('themselves', 'Themselves goes with they. That is two or more!', 'themselves 和 they 是一对：两个或更多！'),
    ('myself', 'Myself goes with I. It is only one person.', 'myself 和 I 是一对：只有一个人。'), ('himself', 'Himself is for one boy or one man.', 'himself 只用于一个男孩或男人。'), ('herself', 'Herself is for one girl or one woman.', 'herself 只用于一个女孩或女人。'), ('itself', 'Itself is for one animal or one thing.', 'itself 只用于一只动物或一个东西。')): gen('xw_' + w, 't', e, z)
gen('duckx', 'm', 'Quack! That is a duck!', '嘎！那是一只鸭子！')
# ---------- game 3: Pump the Tent. Two halves, three pumps ----------
def g3(id, who, a, sp, prop, l, r, opts, zh, end='.'):
    w = l + r; s = say_(sp, a + ' ___' + end); line('p3_' + id, VO.get(sp, 't'), a + '...'); line('v3_' + id, VO.get(sp, 't'), a + ' ' + w + end)
    D['G3'].append(dict(id=id, who=who, sp=sp, prop=prop, l=l, r=r, w=w, s=s, t=s.replace('___', w), zh=zh, p='p3_' + id, v='v3_' + id, tag='s', q=s + ' Which word fits?', ans=w, opts=opts))
P3 = ['ourselves', 'yourselves', 'themselves']; Y3 = ['yourself', 'yourselves', 'themselves']
g3('we1', ['Kim', 'Mia'], 'We dry', 'Kim', 'towel', 'our', 'selves', P3, '我们把自己擦干。'); g3('we2', ['Mia', 'Ben'], 'Ben and I wash', 'Mia', 'sponge', 'our', 'selves', P3, 'Ben 和我给自己洗澡。')
g3('one1', ['Ben'], 'Ben, dry', 'mo', 'towel', 'your', 'self', Y3, 'Ben，把你自己擦干！', '!'); g3('one2', ['Kim'], 'Kim, wash', 'mo', 'sponge', 'your', 'self', Y3, 'Kim，给你自己洗洗澡！', '!')
g3('two1', ['Ben', 'Sam'], 'Boys, dry', 'mo', 'towel', 'your', 'selves', Y3, '男孩们，把你们自己擦干！', '!'); g3('two2', ['Kim', 'Mia'], 'Girls, wash', 'mo', 'sponge', 'your', 'selves', Y3, '女孩们，给你们自己洗洗澡！', '!')
g3('boys', ['Ben', 'Sam'], 'The boys wash', '', 'sponge', 'them', 'selves', P3, '男孩们给自己洗澡。'); g3('dogs', ['dog', 'dog2'], 'The dogs dry', '', 'towel', 'them', 'selves', P3, '小狗们把自己擦干。'); g3('mandd', ['Mom', 'Dad'], 'Mom and Dad dry', '', 'towel', 'them', 'selves', P3, '妈妈和爸爸把自己擦干。')
gen('x3_our', 't', 'The one who talks says we. We goes with our!', '说话的人说的是 we（我们）。we 和 our 是一对！'); gen('x3_your', 't', 'We talk to them, so it is you. You goes with your!', '这是在对他们说话，是 you（你、你们）。you 和 your 是一对！'); gen('x3_them', 't', 'We talk about them, so it is they. They goes with them!', '这是在说他们，是 they（他们）。they 和 them 是一对！')
gen('x3_self', 't', 'Count! Only one. One goes with self.', '数一数！只有一个。一个用 self。'); gen('x3_selves', 't', 'Count! More than one. More than one goes with selves.', '数一数！不止一个。两个或更多用 selves。')
# ---------- game 4: Whose Shadow? ----------
S4 = {'girls': (['Kim', 'Mia'], 'the girls'), 'boys': (['Ben', 'Sam'], 'the boys'), 'dogs': (['dog', 'dog2'], 'the dogs'), 'cats': (['cat', 'cat2'], 'the cats'), 'Kim': (['Kim'], 'Kim'), 'Ben': (['Ben'], 'Ben'), 'dog': (['dog'], 'one dog')}
def g4(id, s, prop, zh, sc, x):   # sc = [doer, getter] of the right tent first; x = why the other two are wrong
    line('s4_' + id, 't', s); T = []
    for i, (d, g) in enumerate(sc): T.append(dict(d=S4[d][0], g=S4[g][0] if g != d else None))
    X = [None]
    for i, (e, z) in enumerate(x): line('x4_%s%d' % (id, i), 't', e); X.append(['x4_%s%d' % (id, i), e, z])
    d = lambda a: ('%s and %s' % (S4[a[0]][1], S4[a[1]][1])) if a[0] != a[1] else 'only ' + S4[a[0]][1]
    D['G4'].append(dict(id=id, prop=prop, sc=T, x=X, s=s, t=s, zh=zh, v='s4_' + id, tag='v', q=s + ' Who is in the tent?', ans=d(sc[0]), opts=[d(a) for a in sc]))
TH = lambda who, zw: ('The word is themselves. It comes back to %s!' % who, '这里是 themselves：动作回到%s自己身上！' % zw); TM = lambda who, zw: ('The word is them. It means others, not %s!' % who, '这里是 them：是别的人或动物，不是%s自己！' % zw)
g4('gself', 'The girls dry themselves.', 'towel', '女孩们把自己擦干。', [('girls', 'girls'), ('girls', 'dogs'), ('Kim', 'Kim')], [TH('the girls', '女孩们'), ('The girls! That is more than one girl.', 'The girls：不止一个女孩。')])
g4('bself', 'The boys wash themselves.', 'sponge', '男孩们给自己洗澡。', [('boys', 'boys'), ('boys', 'cats'), ('Ben', 'Ben')], [TH('the boys', '男孩们'), ('The boys! That is more than one boy.', 'The boys：不止一个男孩。')])
g4('gthem', 'The girls wash them.', 'sponge', '女孩们给它们洗澡。', [('girls', 'dogs'), ('girls', 'girls'), ('Kim', 'dogs')], [TM('the girls', '女孩们'), ('The girls! That is more than one girl.', 'The girls：不止一个女孩。')])
g4('bthem', 'The boys dry them.', 'towel', '男孩们把它们擦干。', [('boys', 'cats'), ('boys', 'boys'), ('Ben', 'cats')], [TM('the boys', '男孩们'), ('The boys! That is more than one boy.', 'The boys：不止一个男孩。')])
g4('dself', 'The dogs dry themselves.', 'towel', '小狗们把自己擦干。', [('dogs', 'dogs'), ('girls', 'dogs'), ('dog', 'dog')], [('Who does it? The dogs do it, not the girls!', '谁在做动作？是小狗们，不是女孩们！'), ('The dogs! That is more than one dog.', 'The dogs：不止一只小狗。')])
g4('kself', 'Kim dries herself.', 'towel', 'Kim 把自己擦干。', [('Kim', 'Kim'), ('girls', 'girls'), ('Kim', 'dogs')], [('Herself is for one girl. Only Kim!', 'herself 只表示一个女孩：只有 Kim！'), ('The word is herself. It comes back to Kim!', '这里是 herself：动作回到 Kim 自己身上！')])
g4('bone', 'Ben washes himself.', 'sponge', 'Ben 给自己洗澡。', [('Ben', 'Ben'), ('boys', 'boys'), ('Ben', 'cats')], [('Himself is for one boy. Only Ben!', 'himself 只表示一个男孩：只有 Ben！'), ('The word is himself. It comes back to Ben!', '这里是 himself：动作回到 Ben 自己身上！')])
# ---------- the child's own campfire party ----------
for a in ('girls', 'boys', 'dogs'):
    for v, k in (('wash', 'sponge'), ('dry', 'towel'), ('look at', 'glass')): line('v5_%s_%s' % (a, k), 't', 'The %s %s themselves!' % (a, v))
gen('i1', 't', 'Welcome to the camp! Listen to Bolt. Does Bolt talk to one person, or to more than one? Pull the slingshot back, and let go!', '欢迎来到营地！听 Bolt 说话：是对一个人说，还是对好几个人说？把弹弓往后拉，松手！')
gen('i2', 't', 'Look into the lake! Find the stone with the right word, and throw it over the water!', '看看湖水！找到写着对的词的石头，把它扔过水面！')
gen('i3', 't', 'The tent has no air! Make the word with two pieces, and the pump will start!', '帐篷没气了！用两块拼成一个词，打气筒就会开始打气！')
gen('i4', 't', 'Who is in the tent? Read the sentence. Look at the shadows. Then pull the right zipper!', '帐篷里是谁？读一读句子，看看影子，再拉开对的那条拉链！')
gen('mo1', 'm', 'Ready, aim, sandwich!', '预备，瞄准，三明治！'); gen('mo2', 'm', 'Skip, skip, skip!', '跳，跳，跳！'); gen('mo3', 'm', 'Pump it up!', '打气啦！'); gen('mo4', 'm', 'Shh! Look at the shadows!', '嘘！看影子！')
gen('ok1', 't', 'Great shot!', '射得真准！'); gen('ok2', 't', 'Look at the water! That is right!', '看水面！答对了！'); gen('ok3', 't', 'Pop! What a great tent!', '砰！帐篷撑起来了！'); gen('ok4', 't', 'You found the right tent!', '你找对帐篷了！')
gen('bag0', 't', 'Tonight is your campfire party! Who is in the show?', '今晚是你的篝火晚会！谁来表演？'); gen('bag1', 't', 'What do they do?', '他们做什么？'); gen('bag2', 't', 'Pick a color for the fire!', '给篝火选一个颜色！')
gen('snap', 't', 'Now play the drum! Five beats, and everybody comes!', '来敲鼓吧！敲五下，大家就都来啦！')
gen('fin', 't', 'What a party! The action comes back to all of them!', '好棒的晚会！动作回到他们每一个身上啦！'); gen('sing', 'm', 'Now sing and dance with us!', '来，和我们一起唱、一起跳！'); gen('done', 't', 'Hooray! Ourselves, yourselves, themselves! You are a camp star!', '太好了！ourselves、yourselves、themselves！你是营地小明星！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]:
        assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it
        if g == 'G3': assert (len(it['who']) > 1) == (it['r'] == 'selves')
        print(g, it['id'], '|', it['t'], '|', it['opts'])
