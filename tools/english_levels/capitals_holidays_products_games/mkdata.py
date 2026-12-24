# Items and voice lines of the four games of "Don't Open Me Yet!" / "Who Is the Empty Seat For?" (capital letters in names of holidays and products, Grade 2, L.2.2.a).
# The games only practise: a short task, no rule before the child has tried, one sentence after a mistake, nothing to read after a right answer.
import json, re
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def say(k, en, zh, sp='t'): return [line(k, sp, en), en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = say(k, en, zh, sp)
box = lambda w: '☐' + w[1:]
toks = lambda s: re.findall(r'[^\s.!]+|[.!]', s)
def show(P): return ' '.join(box(p[0]) if p[1] else p[0] for p in P).replace(' .', '.').replace(' !', '!')
# ---------- game 1: Snow Sled. Three signs, one holiday ----------
def g1(id, zh, others):
    o = [w for w, *_ in others]
    D['G1'].append(dict(id=id, ans=id_name[id], zh=zh, w=[id_name[id]] + o, wz=[zh] + [q[1] for q in others], tag='a', wk=[line('w1_%s%d' % (id, i), 't', w + ('!' if i == 0 else '.')) for i, w in enumerate([id_name[id]] + o)],
        x=[None] + [say('x1_%s%d' % (id, i + 1), q[2], q[3]) for i, q in enumerate(others)],
        q='Which one is the name of a holiday?', opts=[id_name[id]] + o, vt=id_name[id] + ' is the name of a holiday, so every word begins with a capital letter.'))
id_name = dict(hal='Halloween', lab='Labor Day', tha='Thanksgiving', ear='Earth Day', lun='Lunar New Year')
g1('hal', '万圣节', [('birthday', '生日', 'Everybody has a birthday, but birthday is not the name of one holiday.', '每个人都有生日，可它不是一个节日的名字。'), ('party', '派对', 'A party can be on any day. It is not the name of a holiday.', '派对哪天都可以开，它不是节日的名字。')])
g1('lab', '劳动节', [('school day', '上学日', 'There are many school days. It is not the name of a holiday.', '上学的日子有很多，它不是节日的名字。'), ('weekend', '周末', 'Every week has a weekend. It is not the name of a holiday.', '每个星期都有周末，它不是节日的名字。')])
g1('tha', '感恩节', [('dinner', '晚餐', 'We eat dinner every day. It is not the name of a holiday.', '我们每天都吃晚餐，它不是节日的名字。'), ('vacation', '假期', 'A vacation can be at any time. It is not the name of a holiday.', '假期可以在任何时候，它不是节日的名字。')])
g1('ear', '地球日', [('sunny day', '晴天', 'Any day can be sunny. It is not the name of a holiday.', '哪天都可能是晴天，它不是节日的名字。'), ('garden', '花园', 'A garden is a place. It is not a holiday.', '花园是一个地方，不是节日。')])
g1('lun', '农历新年', [('snow day', '下雪天', 'It can snow on many days. It is not the name of a holiday.', '很多天都会下雪，它不是节日的名字。'), ('winter', '冬天', 'Winter is a season. It is not a holiday.', '冬天是一个季节，不是节日。')])
# ---------- a sentence with missing first letters. names: words that belong to a name (capital), plain: other gaps (small) ----------
def sen(G, id, s, zh, gaps, caps, tag, xc, xs, pic='', **kw):
    W = toks(s); P = [[w, 1 if i in gaps else 0] for i, w in enumerate(W)]; assert all((W[i][0].isupper()) == (i in caps) for i in gaps), (s, gaps, caps)
    ans = ' '.join(W[i] for i in gaps); sm = lambda f: ', '.join(('capital ' + W[i][0].upper()) if f(i) else ('small ' + W[i][0].lower()) for i in gaps)
    A = sm(lambda i: i in caps); O = [A] + [z for z in dict.fromkeys([sm(lambda i: 1), sm(lambda i: 0), sm(lambda i: i == gaps[0])]) if z != A]
    pre = {'G2': '2', 'G3': '3', 'G4': '4'}[G]
    D[G].append(dict(id=id, s=s, zh=zh, P=P, gaps=gaps, caps=caps, tag=tag, pic=pic, p=line('p%s_%s' % (pre, id), kw.pop('sp', 't'), s), xc=say('xc%s_%s' % (pre, id), *xc) if xc else None, xs=say('xs%s_%s' % (pre, id), *xs) if xs else None,
        q=show(P) + '  Which first letters?', ans=A, opts=O[:3], vt=ans + ': ' + A + '.', **kw))
hol = lambda n, z: ('%s is the name of a holiday. Every word in the name begins with a capital letter.' % n if ' ' in n else '%s is the name of a holiday. It begins with a capital letter.' % n, '%s 是节日的名字，%s。' % (n, '每个词的首字母都要大写' if ' ' in n else '首字母要大写'))
# ---------- game 2: Boom Drum ----------
sen('G2', 'hal', 'We wear costumes on Halloween.', '万圣节我们穿扮装服。', [4], [4], 'b', hol('Halloween', ''), None)
sen('G2', 'tha', 'We eat turkey on Thanksgiving.', '感恩节我们吃火鸡。', [4], [4], 'b', hol('Thanksgiving', ''), None)
sen('G2', 'sun', 'We play on a sunny day.', '晴天我们出去玩。', [4, 5], [], 'b', None, ('Many days are sunny. A sunny day is not the name of a holiday.', '晴天有很多，a sunny day 不是节日的名字。'))
sen('G2', 'bir', 'We sing at a birthday party.', '我们在生日派对上唱歌。', [4, 5], [], 'b', None, ('Any child can have a birthday party. It is not the name of a holiday.', '谁都可以开生日派对，它不是节日的名字。'))
sen('G2', 'lab', 'We have a picnic on Labor Day.', '劳动节我们去野餐。', [5, 6], [5, 6], 'b', hol('Labor Day', ''), None)
sen('G2', 'ear', 'We plant trees on Earth Day.', '地球日我们种树。', [4, 5], [4, 5], 'b', hol('Earth Day', ''), None)
sen('G2', 'lun', 'We dance on Lunar New Year.', '农历新年我们跳舞。', [3, 4, 5], [3, 4, 5], 'b', hol('Lunar New Year', ''), None)
# ---------- game 3: Flashlight Hunt ----------
PR = dict(cereal=('Zippy Pops', '麦片'), soap=('Moon Bubbles', '肥皂'), shoes=('Star Dash', '鞋'), crackers=('Crunchy Cloud', '饼干'))
for k, (n, z) in PR.items():
    sen('G3', k, 'I am behind the %s %s.' % (n, k), '我在 %s 牌的%s后面。' % (' '.join(box(w) for w in n.split()), z), [4, 5, 6], [4, 5], 'c', ('%s is the name of a product. Both words begin with a capital letter.' % n, '%s 是产品的名字，两个词的首字母都要大写。' % n), ('The word %s only says what kind of thing it is. It is not part of the name.' % k, '%s 只说明这是什么东西，不是名字的一部分。' % k), pic=k, sp='b')
sen('G3', 'psoap', 'I am behind the plain soap.', '我在普通的肥皂后面。', [4, 5], [], 'c', None, ('Plain soap has no name of its own. It can be any soap.', '普通的肥皂没有自己的名字，可以是任何一块肥皂。'), pic='soap', sp='b')
sen('G3', 'pshoes', 'I am behind the old shoes.', '我在旧鞋子后面。', [4, 5], [], 'c', None, ('Old shoes can be any old shoes. It is not the name of a product.', '旧鞋子可以是任何一双，它不是产品的名字。'), pic='shoes', sp='b')
# ---------- game 4: My TV Ad. The child makes the name: 3 x 3 ----------
A1 = dict(Dragon='龙', Banana='香蕉', Rocket='火箭'); A2 = dict(Twirls='旋转', Wiggles='扭扭', Loops='圈圈'); HO = {'Halloween': '万圣节', 'Earth Day': '地球日', 'Lunar New Year': '农历新年'}
D['AD'] = dict(a=A1, b=A2, h=HO, X={}); X = D['AD']['X']
kx = ('The word cookies only says what kind of thing it is. It is not part of the name.', '曲奇只说明这是什么东西，不是名字的一部分。')
def adline(k, s, zh, gaps, caps, xc, xs):
    D['G'] = []; pid = 'G4'; sen(pid, k, s, zh, gaps, caps, 'd', xc, xs); X[k] = D['G4'].pop(); X[k].pop('id')
for a in A1:
    for b in A2:
        n = a + ' ' + b; gn = box(a) + ' ' + box(b); k = a[0] + b[0]; nx = ('%s is the name of your product. Both words begin with a capital letter.' % n, '%s 是你的产品的名字，两个词的首字母都要大写。' % n)
        adline('try' + k, 'Try %s cookies!' % n, '来尝尝 %s 曲奇！' % gn, [1, 2, 3], [1, 2], nx, kx)
        adline('lov' + k, 'Mo and Boom love %s!' % n, 'Mo 和 ☐oom 都爱 %s！' % gn, [2, 4, 5], [2, 4, 5], ('Boom is a name, and %s is the name of your product. Names begin with capital letters.' % n, 'Boom 是名字，%s 是你的产品的名字，名字的首字母要大写。' % n), None)
        line('nm_' + k, 't', n + '!')
adline('swt', 'They are sweet and crunchy!', '它们又甜又脆！', [2, 4], [], None, ('Sweet and crunchy are adjectives here. They are not a name.', 'sweet 和 crunchy 在这里是形容词，不是名字。'))
for h, z in HO.items(): n = len(h.split()); adline('hol' + h[0], 'Buy them on %s!' % h, '%s来买吧！' % z, list(range(3, 3 + n)), list(range(3, 3 + n)), hol(h, ''), None)
D['G4'] = [dict(id=i) for i in ('try', 'swt', 'hol', 'lov')]
# ---------- the empty seat: the guess, the clues, the end ----------
gen('seat', 't', 'Tonight Boom will dance! But look at this giant empty seat. Who is coming? What do you think?', '今晚 Boom 要表演！可是看，这个大大的空座位。谁会来呢？你猜一猜！')
gen('gs_gma', 't', 'Grandma? We will see!', '是奶奶吗？等着瞧！'); gen('gs_ele', 't', 'An elephant? We will see!', '是一头大象吗？等着瞧！'); gen('gs_fur', 't', 'Somebody big and furry? We will see!', '是一个毛茸茸的大家伙吗？等着瞧！')
gen('sled', 't', 'Choose a sled for Boom!', '给 Boom 选一个雪橇！'); gen('i1', 't', 'Steer the sled! Catch the holidays!', '开雪橇啦！接住节日的名字！')
gen('drm', 't', 'Choose a drum!', '选一面鼓！'); gen('i2', 't', 'Drum for the letters, and Boom will jump! The big drum plays a capital letter. The wood block plays a small letter.', '敲出首字母，Boom 就会跳！大鼓敲出大写字母，木鱼敲出小写字母。')
gen('i3', 't', 'Bang! The firecrackers were too loud. Boom is hiding in the dark shop! Tap each word that needs a capital letter. Then turn on the light!', '砰！鞭炮太响了，Boom 躲进了黑黑的商店！点一点需要大写的词，再打开手电筒！'); gen('look', 't', 'Now find Boom!', '现在去找 Boom！')
gen('i4', 't', 'The seats are empty! Make a TV ad for your own cookies!', '座位还空着！为你自己的曲奇拍一个电视广告！'); gen('a1', 't', 'Choose the first word of the name!', '选名字的第一个词！'); gen('a2', 't', 'Choose the second word!', '选第二个词！'); gen('a3', 't', 'Choose the box!', '选包装盒！'); gen('ah', 't', 'On which holiday can people buy them?', '哪个节日可以买到？'); gen('flip', 't', 'Tap the letters to flip them. Then press On air!', '点一点字母，它就会翻面。都选好了，按 On air！')
gen('c1', 't', 'Look! Giant footprints in the snow! Follow them!', '看！雪地上有巨大的脚印！跟着走！'); gen('c1b', 't', 'They go to the town. Somebody very big is here!', '脚印通向小镇。有一个很大的家伙来了！')
gen('c2', 't', 'Now play your own beat!', '现在敲一段你自己的节奏！'); gen('c2b', 't', 'Shh! Listen! Somebody far away is drumming, too!', '嘘！听！远处也有人在敲鼓！')
gen('c3', 'b', 'You found me! I do not like loud noises. And ... somebody was hiding with me!', '你找到我啦！我不喜欢很响的声音。还有……刚才有人和我一起躲着！'); gen('c3b', 't', 'Did you see that big furry tail?', '你看到那条毛茸茸的大尾巴了吗？')
gen('c4', 'v', 'Dear Boom, I saw the ad. I want to come! But is it loud?', '亲爱的 Boom：我看到了广告，我很想来！可是会不会很吵？'); gen('c4b', 't', 'Choose earmuffs for our secret guest!', '给这位神秘客人选一副耳罩！')
gen('end', 't', 'It is time for the show! Who is coming? Brush the snow off the name card!', '表演就要开始了！是谁来了？把名牌上的雪擦掉！'); gen('nian', 't', 'It is Nian, from an old New Year story! Nian is big and furry, but Nian is afraid of loud noises. Thank you for the earmuffs!', '是年兽！它来自一个古老的新年故事。年兽又大又毛茸茸，可是很怕响声。谢谢你的耳罩！')
gen('ygma', 't', 'You said Grandma. Grandma is here, too!', '你猜的是奶奶。奶奶也来了！'); gen('yele', 't', 'You said an elephant. Nian is as big as an elephant!', '你猜的是大象。年兽和大象一样大！'); gen('yfur', 't', 'You said somebody big and furry. You were right!', '你猜是一个毛茸茸的大家伙。你猜对了！')
D['OWN'] = dict(sled=['red', 'yellow', 'blue', 'green'], drm=['red', 'blue', 'yellow', 'green'], box=['red', 'yellow', 'blue', 'green'], mf=['red', 'yellow', 'blue', 'green'])
D.pop('G', None)
for k in seen: assert not re.search(r"\bNian\b", seen[k]) or k in ('nian', 'yele'), k
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(l) for l in L) + '\n'); print(len(L), 'lines')
for G in ('G1', 'G2', 'G3'):
    for it in D[G]: print(G, it['id'], it.get('s', it.get('w')), '|', it['ans'], '|', it['opts'])
print(json.dumps(X['tryDT'], ensure_ascii=False)); print([v['opts'] for v in X.values()][:20:6])
