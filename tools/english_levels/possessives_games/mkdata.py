# Items and voice lines of the four Lost and Found games (possessives).
import json
D = {'GEN': {}, 'V': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
PL = {'dog': 'dogs', 'cat': 'cats', 'frog': 'frogs', 'duck': 'ducks', 'bird': 'birds', 'mouse': 'mice', 'goose': 'geese', 'child': 'children'}
ZW = {'dog': '小狗', 'cat': '小猫', 'frog': '青蛙', 'duck': '小鸭', 'bird': '小鸟', 'mouse': '老鼠', 'goose': '鹅', 'child': '小朋友'}
ZT = {'bone': '骨头', 'hat': '帽子', 'cup': '杯子', 'umbrella': '雨伞', 'drum': '鼓', 'cat': '小猫', 'dog': '小狗', 'house': '房子', 'nest': '窝', 'bed': '床', 'boat': '小船', 'toys': '玩具', 'cheese': '奶酪', 'pond': '池塘', 'ball': '球', 'crown': '皇冠', 'cake': '蛋糕'}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def gen(k, sp, en, zh): line(k, sp, en); D['GEN'][k] = [k, en, zh]
nm = lambda w: w in ('Mia', 'Ben', 'Kim', 'Whoosh')
def owner(w, n):
    t = PL[w] if n > 1 else w
    return t + ('’' if n > 1 and t.endswith('s') else '’s')
def phrase(w, n, th): return ('' if nm(w) else 'the ') + owner(w, n) + ' ' + th
def zhp(w, n, th): return (w + ' ' if nm(w) else ('几只' if n > 1 and w != 'child' else '几个' if n > 1 else '一只' if w != 'child' else '一个') + ZW[w]) + '的' + ZT[th]
def voc(w, n, th): # the label read aloud; many and one are read alike, as they sound alike
    k = 'v_%s%d%s' % (w.lower(), n, th); t = phrase(w, n, th).replace('’', "'"); line(k, 't', t[0].upper() + t[1:] + '.'); return k
up = lambda t: t[0].upper() + t[1:]
who = lambda w: w if nm(w) else 'the ' + w
# ---------- game 1: Slide Delivery ----------
def g1(id, w, th, opts):
    assert w in opts and len(set(opts)) == 3 and th not in opts
    D['G1'].append(dict(id=id, w=w, n=1, th=th, spots=opts, t=phrase(w, 1, th), zh=zhp(w, 1, th), v=voc(w, 1, th), tag='m', q='%s: who has the %s?' % (up(phrase(w, 1, th)), th), ans=who(w), opts=[who(o) for o in opts]))
g1('bone', 'dog', 'bone', ['cat', 'dog', 'duck']); g1('hat', 'Mia', 'hat', ['Ben', 'frog', 'Mia']); g1('cup', 'frog', 'cup', ['frog', 'Kim', 'dog']); g1('umb', 'duck', 'umbrella', ['Ben', 'duck', 'cat']); g1('drum', 'Ben', 'drum', ['Mia', 'Ben', 'frog'])
g1('kcat', 'Kim', 'cat', ['Kim', 'Ben', 'Mia']); g1('bdog', 'Ben', 'dog', ['Mia', 'Kim', 'Ben'])
# ---------- game 2: Throw the Hook. n = 1 or 3 owners in the picture; no = 1: nothing belongs to them ----------
def g2(w, n, th):
    t = phrase(w, n, th); o = phrase(w, 4 - n, th); D['G2'].append(dict(id='%s%d' % (w, n), w=w, n=n, th=th, t=t, zh=zhp(w, n, th), v=voc(w, n, th), tag='s' if n > 1 else 'o', q='%s, one %s. Which label is right?' % ('Three ' + PL[w] if n > 1 else 'One ' + w, th), ans=t, opts=[t, o]))
for w, th in (('dog', 'house'), ('bird', 'nest'), ('cat', 'bed'), ('duck', 'boat'), ('frog', 'drum')): g2(w, 1, th); g2(w, 3, th)
def g2n(w, zh):
    t = 'I see three %s.' % PL[w]; line('v_no' + w, 't', t); D['G2'].append(dict(id='no' + w, w=w, n=3, th='', no=1, t=t, zh=zh, v='v_no' + w, tag='n', q='Which sentence is right?', ans=t, opts=[t, t.replace(PL[w], w + '’s')]))
g2n('cat', '我看见三只小猫。'); g2n('duck', '我看见三只小鸭。'); g2n('frog', '我看见三只青蛙。')
# ---------- game 3: Change Machine: a → b owners; the label must be fixed ----------
def g3(w, a, b, th):
    t = phrase(w, b, th); wd = PL[w] if b > 1 else w; pc = '’' if owner(w, b).endswith('s’') else '’s'; bad = '’s' if pc == '’' else '’'
    D['G3'].append(dict(id='%s%d' % (w, b), w=w, n=b, a=a, th=th, wd=wd, pc=pc, t0=phrase(w, a, th), t=t, zh=zhp(w, b, th), v0=voc(w, a, th), v=voc(w, b, th), tag='o' if b == 1 else 's' if pc == '’' else 'i', q='Which label is right?', ans=t, opts=[t, 'the ' + wd + bad + ' ' + th]))
g3('dog', 1, 3, 'ball'); g3('bird', 1, 3, 'nest'); g3('child', 1, 3, 'toys'); g3('mouse', 1, 3, 'cheese'); g3('goose', 1, 3, 'pond'); g3('cat', 3, 1, 'bed'); g3('child', 3, 1, 'toys'); g3('frog', 3, 1, 'crown')
# ---------- game 4: Flashlight Detective. three places in the dark: the right one, the same owner in the other number, another owner ----------
def g4(w, n, th, x):
    t = phrase(w, n, th); D['G4'].append(dict(id='%s%d' % (w, n), w=w, n=n, th=th, spots=[[w, n], [w, 4 - n], [x, n]], t=t, zh=zhp(w, n, th), v=voc(w, n, th), tag='o' if n == 1 else 'i' if w == 'mouse' else 's', q='%s: how many owners?' % up(t), ans='one' if n == 1 else 'more than one', opts=['one', 'more than one']))
for w, th, x in (('cat', 'ball', 'dog'), ('dog', 'drum', 'duck'), ('bird', 'nest', 'mouse'), ('frog', 'cup', 'bird'), ('mouse', 'cheese', 'cat')): g4(w, 1, th, x); g4(w, 3, th, x)
# ---------- the child's own label; one and many sound the same ----------
for w in ('frog', 'dog', 'cat'):
    for th in ('crown', 'cake', 'drum'): line('own_%s%s' % (w, th), 't', "The %s's %s!" % (w, th))
line('v_kite', 't', "Whoosh's kite!")
# ---------- explanations ----------
gen('w_who', 't', 'Oops! Look at the word with the apostrophe. That is the owner!', '哎呀！看看带撇号的词，它就是主人！')
gen('w_one', 't', 'This label means more than one owner. But I see only one!', '这样写，表示主人不止一个。可是图里只有一个！')
gen('w_many', 't', 'This label means only one owner. But I see three!', '这样写，表示主人只有一个。可是图里有三个！')
gen('w_need', 't', 'Wait! This thing belongs to somebody. We need an apostrophe!', '等一等！这个东西是有主人的，要用撇号！')
gen('w_none', 't', 'Nothing belongs to them here. This is just a plural noun. No apostrophe!', '这里没有说“谁的东西”，只是复数名词，不用撇号！')
gen('w_s', 't', 'This plural noun ends in s already. Just add an apostrophe!', '这个复数名词已经以 s 结尾了，只加撇号就行！')
gen('w_irr', 't', 'This plural noun does not end in s. Add an apostrophe and s!', '这个复数名词不以 s 结尾，要加撇号和 s！')
gen('w_sing', 't', 'Now there is only one owner. It is a singular noun. Add an apostrophe and s!', '现在主人只有一个，是单数名词，要加撇号和 s！')
gen('w_kite', 't', 'Whoosh is the only owner. Add an apostrophe and s!', '主人只有 Whoosh 一个，要加撇号和 s！')
gen('w_l1', 't', 'The apostrophe comes before the s. That means only one owner!', '撇号在 s 前面，表示主人只有一个！')
gen('w_l3', 't', 'The apostrophe comes after the s. That means more than one owner!', '撇号在 s 后面，表示主人不止一个！')
gen('w_m1', 't', 'Mouse means only one!', 'mouse 是一只老鼠！'); gen('w_m3', 't', 'Mice means more than one!', 'mice 是好几只老鼠！')
gen('w_own', 't', 'That is not the owner. Read the label again!', '这不是主人。再读一读标签！')
gen('ok1', 't', 'Hooray! It is home again!', '太好了！东西回家了！'); gen('ok2', 't', 'Click! The apostrophe is in the right place!', '咔哒！撇号放对了！'); gen('ok2n', 't', 'Yes! No apostrophe here. Good night!', '对！这里不用撇号。晚安！'); gen('ok3', 't', 'The label is fixed!', '标签改好了！'); gen('ok4', 't', 'You found the owners!', '你找到主人了！'); gen('ok4o', 't', 'You found the owner!', '你找到主人了！')
gen('i1', 't', 'Whoosh mixed everything up! Read the label. Then turn the slide to the owner!', 'Whoosh 把东西全吹乱了！读一读标签，再把滑梯转向主人！')
gen('i2', 't', 'How many owners do you see? Put the apostrophe in the right place! Nothing belongs to them? Then put it in bed!', '你看见几个主人？把撇号放到对的地方！如果没有说“谁的东西”，就让它去睡觉！')
gen('i3', 't', 'Pull the lever, and watch the owners change! Then fix the label!', '拉下拉杆，看主人变一变！再把标签改对！')
gen('i4', 't', 'It is dark in the back room! Move the light, and find the owner on the label!', '里屋好黑！移动手电筒，找到标签上的主人！')
gen('mo1', 'm', 'Hey! That is not my hat!', '嘿！那不是我的帽子！'); gen('mo2', 'm', 'Go, apostrophe, go!', '撇号，冲呀！'); gen('mo3', 'm', 'Abracadabra!', '变变变！'); gen('mo4', 'm', 'Who is there?', '谁在那里？')
gen('bag0', 't', 'Now make your own label! Who is the owner?', '来做你自己的标签！谁是主人？'); gen('bag1', 't', 'How many owners?', '有几个主人？'); gen('bag2', 't', 'What do they have?', '他们有什么？'); gen('bag2o', 't', 'What does the owner have?', '主人有什么？'); gen('bag3', 't', 'Pick a color!', '选一个颜色！')
gen('own', 't', 'This is your label! Put the apostrophe in the right place!', '这是你的标签！把撇号放到对的地方！')
gen('sad', 't', 'Oh! Whoosh is crying. Whoosh lost something, too! Fix the last label!', '咦！Whoosh 哭了。原来 Whoosh 也丢了东西！把最后一个标签写对吧！')
gen('kite', 't', 'It is a kite! Whoosh is so happy!', '是风筝！Whoosh 好开心！')
gen('fin4', 't', 'Everything is home again! Here comes the big parade! Tap your friends!', '东西都回家了！大游行开始啦！点一点朋友们！')
gen('done', 't', 'Great job, detective! Every label is right!', '侦探，真棒！每个标签都写对了！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    assert len({x['id'] for x in D[g]}) == len(D[g]), g
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it; print(g, it['id'], it['t'], '|', it['zh'], '|', it['opts'])
