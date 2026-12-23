# Items and voice lines of the four Big Photo Day games (collective nouns, Grade 2).
import json
D = {'GEN': {}, 'V': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def gen(k, sp, en, zh): line(k, sp, en); D['GEN'][k] = [k, en, zh]
NUM = {1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six'}
PL = dict(herd='herds', flock='flocks', school='schools', bunch='bunches')
ZW = dict(herd='牛群', flock='羊群', school='鱼群', bunch='香蕉')
TAG = dict(herd='a', flock='a', school='a', bunch='t', family='p', team='p', crowd='p'); TAG['class'] = 'p'
# what each group is: key: (collective noun, members, Chinese, phrase)
K = dict(cows=('herd', 'cows', '一群牛'), elephants=('herd', 'elephants', '一群大象'), birds=('flock', 'birds', '一群鸟'), sheep=('flock', 'sheep', '一群羊'), fish=('school', 'fish', '一群鱼'), bananas=('bunch', 'bananas', '一串香蕉'), grapes=('bunch', 'grapes', '一串葡萄'), team=('team', 'players', '一支球队'), crowd=('crowd', 'people', '一大群人'), family=('family', '', '一家人'))
K['class'] = ('class', 'students', '一个班的学生')
def ph(k): w, o, z = K[k]; return ('a ' + w + ' of ' + o) if o else 'a ' + w
def cap(s): return s[0].upper() + s[1:]
# ---------- game 1: Round Them Up. The child drives them together, then: how many groups? ----------
def g1(id, k, n, pens, zh, wz):
    w, o, _ = K[k]; full = ('%s %s. ' % (cap(NUM[n]), o)) + ('One %s!' % w if pens == 1 else 'Two %s!' % PL[w]); wrong = 'There are %s %s. But count the groups! Each group is one %s.' % (NUM[n], o, w) if pens == 2 else 'There are %s %s. But they make one group. It is one %s!' % (NUM[n], o, w)
    line('v1_' + id, 't', full); line('x1_' + id, 't', wrong); line('q1_' + id, 't', 'How many %s are there?' % PL[w])
    D['G1'].append(dict(id=id, k=k, n=n, pens=pens, w=w, pl=PL[w], of=o, t=full, zh=zh, v='v1_' + id, ask='q1_' + id, x=['x1_' + id, wrong, wz], tag='m', q='There are %s %s in %s. How many %s are there?' % (NUM[n], o, 'one group' if pens == 1 else 'two groups', PL[w]), ans=str(pens), opts=[str(pens), str(n)]))
g1('cows', 'cows', 5, 1, '五头牛，一个牛群！', '牛有五头，可是它们合成一群，就是一个 herd！')
g1('sheep', 'sheep', 6, 2, '六只羊，两个羊群！', '羊有六只，可是要数有几群！每一群就是一个 flock。')
g1('fish', 'fish', 6, 1, '六条鱼，一个鱼群！', '鱼有六条，可是它们合成一群，就是一个 school！')
g1('bananas', 'bananas', 6, 2, '六根香蕉，两串！', '香蕉有六根，可是要数有几串！每一串就是一个 bunch。')
# ---------- game 2: Big Horn. Who is missing from the photo? Call the whole group ----------
ASK = dict(team=('A ___ of players', '一支球队'), crowd=('A ___ of people at the show', '看表演的一大群人'), family=('Mom, Dad, and two kids: a ___', '妈妈、爸爸和两个孩子：一家人')); ASK['class'] = ('A teacher and a ___ of students', '老师和一个班的学生')
O2 = dict(cows=['herd', 'flock', 'team'], elephants=['herd', 'flock', 'class'], birds=['flock', 'herd', 'team'], sheep=['flock', 'school', 'class'], fish=['school', 'herd', 'team'], bananas=['bunch', 'herd', 'class'], grapes=['bunch', 'flock', 'team'], team=['team', 'herd', 'family'], crowd=['crowd', 'flock', 'family'], family=['family', 'team', 'herd'])
O2['class'] = ['class', 'flock', 'family']
for k in K:
    s, z = ASK.get(k, ('A ___ of ' + K[k][1], K[k][2])); full = s.replace('___', K[k][0]); line('v2_' + k, 't', full + '!'); line('p2_' + k, 't', s.replace('___', '...') + ('' if s.endswith('_') else '.')) ; D['G2'].append(dict(id=k, k=k, w=K[k][0], s=s, t=full, zh=z, v='v2_' + k, p='p2_' + k, tag=TAG[K[k][0]], q=s + '. Which word fits?', ans=K[k][0], opts=O2[k]))
# the wrong group that runs in when the child calls this word, and the horn's voice
D['COME'] = dict(herd='cows', flock='birds', school='fish', bunch='bananas', team='team', family='family', crowd='crowd'); D['COME']['class'] = 'class'
XW = dict(herd=('Oh! A herd of cows! A herd is a group of cows or elephants.', '哎呀！来的是一群牛！herd 是牛群或象群。'), flock=('Oh! A flock of birds! A flock is a group of birds or sheep.', '哎呀！来的是一群鸟！flock 是鸟群或羊群。'), school=('Splash! A school of fish! Here, a school is a group of fish.', '扑通！来的是一群鱼！这里的 school 是鱼群。'),
          team=('Oh! A team of players! A team plays together.', '哎呀！来的是一支球队！team 是一起比赛的队伍。'), family=('Oh! A family! A mom, a dad, and two kids.', '哎呀！来的是一家人！妈妈、爸爸和两个孩子。')); XW['class'] = ('Oh! A class of students! A class learns together.', '哎呀！来的是一个班！class 是一起上课的学生。')
for w, (e, z) in XW.items(): gen('xw_' + w, 't', e, z)
for w in ('herd', 'flock', 'school', 'bunch', 'team', 'family', 'class', 'crowd'): line('h_' + w, 'm', cap(w) + '!')
# ---------- game 3: Parade Gates. The voice says only the collective noun; which group is it? ----------
def g3(id, k, others):
    w, o, z = K[k]; en = 'Here comes a %s!' % w; line('s3_' + w, 't', en); line('v3_' + k, 't', cap(ph(k)) + '!')
    D['G3'].append(dict(id=id, k=k, w=w, gates=[k] + others, say='s3_' + w, line=en, t=cap(ph(k)) + '!', zh=z, v='v3_' + k, tag=TAG[w], q=en + ' Which group is it?', ans=(o or w), opts=[K[x][1] for x in [k] + others]))
g3('birds', 'birds', ['cows', 'fish']); g3('cows', 'cows', ['birds', 'bananas']); g3('fish', 'fish', ['elephants', 'birds']); g3('elephants', 'elephants', ['fish', 'birds']); g3('sheep', 'sheep', ['fish', 'grapes']); g3('class', 'class', ['cows', 'birds']); g3('team', 'team', ['cows', 'birds']); g3('crowd', 'crowd', ['fish', 'bananas'])
def why3(k): w, o, z = K[k]; e = 'These are %s. We say %s.' % (o, ph(k)); return e, '%s要说 %s。' % (z, ph(k))
for k in ('cows', 'fish', 'birds', 'bananas', 'elephants', 'grapes'): gen('x3_' + k, 't', *why3(k))
# ---------- game 4: Silly Photos. One word in the caption is wrong, and the picture did what it says ----------
def g4(id, bad, k, one, zh, wz, sil):
    w, o, z = K[k]; t = 'a %s of %s' % (w, o); b = 'a %s of %s' % (bad, o); line('v4_' + id, 't', cap(t) + '!'); line('b4_' + id, 't', sil[0]); line('c4_' + id, 't', cap(b) + '? One word is wrong!'); line('p4_' + id, 't', 'A ... of %s.' % o)
    D['G4'].append(dict(id=id, k=k, w=w, bad=bad, of=o, one=one, t=t, b=b, zh=z, v='v4_' + id, c='c4_' + id, p='p4_' + id, silly=['b4_' + id] + list(sil), tag=TAG[w], q='Fix the caption: %s. Which word is right?' % b, ans=w, opts=[w, bad] + [zh]))
g4('fish', 'flock', 'fish', dict(wing=1), 'herd', '', ('Ha ha! The fish have wings!', '哈哈！鱼长出翅膀了！')); g4('birds', 'herd', 'birds', dict(horn=1), 'school', '', ('Ha ha! The birds have horns!', '哈哈！鸟长出牛角了！'))
g4('cows', 'school', 'cows', dict(snk=1), 'flock', '', ('Ha ha! The cows are under the sea!', '哈哈！牛跑到海里去了！')); g4('elephants', 'flock', 'elephants', dict(wing=1), 'class', '', ('Ha ha! The elephants have wings!', '哈哈！大象长出翅膀了！'))
g4('bananas', 'team', 'bananas', dict(shirt=1), 'herd', '', ('Ha ha! The bananas play soccer!', '哈哈！香蕉踢足球了！')); g4('players', 'flock', 'team', dict(wing=1), 'herd', '', ('Ha ha! The players have wings!', '哈哈！球员长出翅膀了！'))
# ---------- shared lines ----------
gen('i1', 't', 'Uh-oh! The wind blew everybody away! Drive them into the ring!', '糟糕！大风把大家都吹散了！把它们赶进圈里吧！')
gen('q1', 't', 'Great! Now count the groups!', '太棒了！现在数一数有几群！')
gen('i2', 't', 'Somebody is missing from the photo! Look at the card. Then call the whole group with the big horn!', '照片里少了一群！看看卡片，用大喇叭把整群叫回来！')
gen('i3', 't', 'The parade is here! Listen to the word, and open the right gate!', '游行开始啦！听清楚是哪个词，打开对的门！')
gen('i4', 't', 'Oh no! These photos are silly! One word is wrong. Tap it!', '哎呀！这些照片好搞笑！有一个词写错了，点一点它！')
gen('fine', 't', 'This word is fine! Look again.', '这个词没有错！再找一找。'); gen('found', 't', 'You found it! Which word do we need?', '找到了！应该用哪个词呢？')
for w, a, z in (('herd', 'cows or elephants', '牛群或象群'), ('flock', 'birds or sheep', '鸟群或羊群'), ('school', 'fish', '鱼群'), ('team', 'people who play together', '一起比赛的队伍'), ('class', 'students who learn together', '一起上课的学生')): gen('e_' + w, 't', 'A %s is a group of %s.' % (w, a), '%s 是%s。' % (w, z))
gen('mo1', 'm', 'Come back!', '快回来！'); gen('mo2', 'm', 'Toot toot!', '嘟嘟！'); gen('mo3', 'm', 'Here they come!', '他们来啦！'); gen('mo4', 'm', 'Ha ha ha!', '哈哈哈！')
gen('ok1', 't', 'Yes! One word for each whole group!', '对！每一整群只用一个词！'); gen('ok2', 't', 'One word, and the whole group came back!', '一个词，就把整群叫回来了！'); gen('ok3', 't', 'You opened the right gate!', '你打开了对的门！'); gen('ok4', 't', 'The photo is right again!', '照片改对了！')
gen('bag0', 't', 'Now your big photo! Who is in the front?', '来拍你的大合影！谁站在最前面？'); gen('bag1', 't', 'What do they do?', '他们做什么动作？'); gen('bag2', 't', 'Pick a frame!', '选一个相框！')
gen('snap', 't', 'Everybody is back! Three, two, one! Now press the button!', '大家都回来啦！三，二，一！快按下快门！')
gen('fin', 't', 'What a big photo! Tap your friends!', '好棒的大合影！点一点朋友们！'); gen('done', 't', 'Hooray! The whole town is in the photo! You are a super photo helper!', '太好了！全镇的人都在照片里！你真是超级摄影小帮手！')
for k in ('cows', 'team', 'elephants'): line('v2_' + k, 't', seen['v2_' + k])
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
# what English also allows, so it must never be a wrong choice
ALSO = dict(cows=['bunch', 'group'], elephants=['family', 'bunch'], birds=['bunch', 'family'], sheep=['herd', 'bunch'], fish=['bunch', 'family'], team=['bunch', 'school', 'crowd', 'class'], crowd=['bunch', 'class', 'team', 'school'], family=['bunch'], bananas=[], grapes=[]); ALSO['class'] = ['bunch', 'school', 'team', 'crowd']
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]:
        assert len(set(it['opts'])) == len(it['opts']) >= 2 and it['opts'].count(it['ans']) == 1, it
        if g in ('G2', 'G4'): assert not set(it['opts']) & set(ALSO[it['k']]), it
        if g == 'G3': assert [K[x][0] for x in it['gates']].count(it['w']) == 1 and not any(it['w'] in ALSO[x] for x in it['gates'][1:]), it
        print(g, it['id'], it['ans'], it['opts'], it.get('t'))
