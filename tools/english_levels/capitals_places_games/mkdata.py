# Items and voice lines of the four games of "Grandma's Secret Code" (capital letters in names of places, Grade 2, L.2.2.a).
import json, re
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def say(k, en, zh, sp='t'): return [line(k, sp, en), en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = say(k, en, zh, sp)
up = lambda t: t[0].upper() + t[1:]
def toks(s): return re.findall(r'[^\s.!]+|[.!]', s)
def parts(s, name, kind):
    """the words of a sentence; the words of the name / the common noun get their kind"""
    W = toks(s); N = name.split(); i = next(i for i in range(len(W)) if W[i:i + len(N)] == N); return [[w, kind if i <= j < i + len(N) else ''] for j, w in enumerate(W)]
# ---------- game 1: Satellite Zoom. One special place, or any one? ----------
def g1(id, mode, noun, name, p, pz, s, zh, pic, dots):
    a = ('an ' if noun[0] in 'aeiou' else 'a ') + noun; ans, o = (name, a) if mode == 'one' else (a, name)
    if mode == 'one': x = ('%s can be any %s. Grandma is at one special place. We need its name.' % (up(a), noun), '%s 可以是任何一个。奶奶在一个特定的地方，要用它的名字。' % a); v = ('%s is a proper noun. It names one special place. %s' % (name, s), '%s 是专有名词，是一个特定地方的名字。' % name)
    else: x = ('%s is one special %s. But any %s is fine. We need the common noun.' % (name, noun, noun), '%s 是一个特定的地方。可是任何一个都行，要用普通名词。' % name); v = ('%s is a common noun. It can be any %s. %s' % (up(a), noun, s), '%s 是普通名词，可以是任何一个。' % noun)
    D['G1'].append(dict(id=id, mode=mode, noun=noun, name=name, ans=ans, o=o, opts=[ans, o], s=s, zh=zh, P=parts(s, name if mode == 'one' else noun, 'pro' if mode == 'one' else 'com'), k='pro' if mode == 'one' else 'com', pic=pic, dots=dots, tag='a',
        p=line('p1_' + id, 't', p), pe=p, pz=pz, x=say('x1_' + id, x[0], x[1]), v=line('v1_' + id, 't', v[0]), vz=v[1], vt=v[0], q=p))
g1('fish', 'one', 'lake', 'Lake Erie', 'Grandma is fishing at one special lake.', '奶奶在一个特定的湖边钓鱼。', 'Grandma is fishing at Lake Erie.', '奶奶在伊利湖边钓鱼。', 'fish', [188, 112])
g1('ride', 'one', 'state', 'Texas', 'Grandma is riding a horse in one special state.', '奶奶在一个特定的州骑马。', 'Grandma is riding a horse in Texas.', '奶奶在得克萨斯州骑马。', 'ride', [150, 128])
g1('ship', 'one', 'ocean', 'Pacific Ocean', 'Grandma sails on one special ocean.', '奶奶在一个特定的大洋上航行。', 'Grandma sails on the Pacific Ocean.', '奶奶在太平洋上航行。', 'ship', [44, 150])
g1('walk', 'one', 'city', 'Boston', 'Grandma is walking in one special city.', '奶奶在一座特定的城市里散步。', 'Grandma is walking in Boston.', '奶奶在波士顿散步。', 'walk', [208, 104])
g1('swim', 'any', 'lake', 'Lake Erie', 'We want to swim. Any lake is fine!', '我们想游泳，哪个湖都行！', 'We swim in a lake.', '我们在湖里游泳。', 'swim', [188, 112])
g1('sail', 'any', 'river', 'Nile River', 'Mo wants to sail. Any river is fine!', 'Mo 想坐船，哪条河都行！', 'Mo sails on a river.', 'Mo 在河上划船。', 'sail', [338, 176])
g1('bus', 'any', 'city', 'Boston', 'We want to ride a bus. Any city is fine!', '我们想坐公共汽车，哪座城市都行！', 'We ride a bus in a city.', '我们在城市里坐公共汽车。', 'bus', [208, 104])
# ---------- letters: which first letter, capital or small? (games 2 and 4) ----------
def let(G, id, s, name, kind, zh, pic, tag, **kw):
    P = parts(s, name, kind); gaps = [i for i, p in enumerate(P) if p[1]]; n = len(gaps); w0 = name.split()
    if kind == 'pro': x = ('%s is the name of one special place. A name begins with a capital letter.' % name, '%s 是一个特定地方的名字，首字母要大写。' % name); v = (('%s is a proper noun. Two words, two capital letters! %s' if n == 2 else '%s is a proper noun. It begins with a capital letter. %s') % (name, s), '%s 是专有名词，%s。' % (name, '两个词的首字母都要大写' if n == 2 else '首字母大写'))
    else: x = ('This can be any %s. It is a common noun, not a name. It begins with a small letter.' % name, '这里可以是任何一个，是普通名词，不是名字，用小写字母。'); v = ('%s is a common noun. It begins with a small letter. %s' % (up(name), s), '%s 是普通名词，用小写字母。' % name)
    show = ' '.join(('☐' + p[0][1:]) if i in gaps else p[0] for i, p in enumerate(P)).replace(' .', '.').replace(' !', '!'); f = P[gaps[0]][0][0]; A, B = 'capital ' + f.upper(), 'small ' + f.lower()
    it = dict(id=id, s=s, zh=zh, P=P, gaps=gaps, k=kind, name=name, pic=pic, tag=tag, p=line('p2_' + id, 't', s), x=say('x2_' + id, *x), v=line('v2_' + id, 't', v[0]), vz=v[1], vt=v[0], q=show + '  Which first letter?', ans=A if kind == 'pro' else B, opts=[A, B], **kw); D[G].append(it)
let('G2', 'texas', 'Grandma rides in Texas.', 'Texas', 'pro', '奶奶在得克萨斯州骑马。', 'ride', 'b')
let('G2', 'boston', 'Grandma walks in Boston.', 'Boston', 'pro', '奶奶在波士顿散步。', 'walk', 'b')
let('G2', 'alaska', 'The dog runs in Alaska.', 'Alaska', 'pro', '小狗在阿拉斯加奔跑。', 'sled', 'b')
let('G2', 'lakeC', 'We swim in a lake.', 'lake', 'com', '我们在湖里游泳。', 'swim', 'b')
let('G2', 'riverC', 'Mo sails on a river.', 'river', 'com', 'Mo 在河上划船。', 'sail', 'b')
let('G2', 'mountC', 'We fly over a mountain.', 'mountain', 'com', '我们飞过一座山。', 'one', 'b')
let('G2', 'lakeP', 'We swim in Lake Erie.', 'Lake Erie', 'pro', '我们在伊利湖里游泳。', 'swim', 'c')
let('G2', 'riverP', 'Mo sails on the Nile River.', 'Nile River', 'pro', 'Mo 在尼罗河上划船。', 'sail', 'c')
let('G2', 'mountP', 'We fly over the Rocky Mountains.', 'Rocky Mountains', 'pro', '我们飞过落基山脉。', 'fly', 'c')
# ---------- game 3: Balloon Burner. How many capital letters? ----------
def g3(id, s, name, kind, n, zh, pic):
    P = parts(s, name, kind); gaps = [i for i, p in enumerate(P) if p[1]]; show = ' '.join(('☐' + p[0][1:]) if i in gaps else p[0] for i, p in enumerate(P)).replace(' .', '.')
    if n == 0: x = ('This can be any %s. It is a common noun.' % name, '这里可以是任何一个，是普通名词。'); v = ('%s is a common noun. No capital letters! %s' % (up(name), s), '%s 是普通名词，不用大写字母。' % name)
    else: x = ('%s is the name of one special place. Look at every word in the name.' % name, '%s 是一个特定地方的名字。看一看名字里的每个词。' % name); v = ('%s has %s! %s' % (name, 'one capital letter' if n == 1 else 'two capital letters', s), '%s 是专有名词，有%s个大写字母。' % (name, '一' if n == 1 else '两'))
    D['G3'].append(dict(id=id, s=s, zh=zh, P=P, gaps=gaps, k=kind, name=name, n=n, pic=pic, tag='c', p=line('p3_' + id, 't', s), x=say('x3_' + id, *x), v=line('v3_' + id, 't', v[0]), vz=v[1], vt=v[0], q='How many capital letters?  ' + show, ans=str(n), opts=['0', '1', '2']))
g3('river', 'We fly over a river.', 'river', 'com', 0, '我们飞过一条河。', 'briver')
g3('city', 'We fly over a city.', 'city', 'com', 0, '我们飞过一座城市。', 'bcity')
g3('texas', 'We fly over Texas.', 'Texas', 'pro', 1, '我们飞过得克萨斯州。', 'btexas')
g3('alaska', 'We fly over Alaska.', 'Alaska', 'pro', 1, '我们飞过阿拉斯加。', 'balaska')
g3('nile', 'We fly over the Nile River.', 'Nile River', 'pro', 2, '我们飞过尼罗河。', 'briver')
g3('erie', 'We fly over Lake Erie.', 'Lake Erie', 'pro', 2, '我们飞过伊利湖。', 'blake')
g3('ocean', 'We fly over the Pacific Ocean.', 'Pacific Ocean', 'pro', 2, '我们飞过太平洋。', 'bocean')
# ---------- game 4: Name My Town ----------
let('G4', 'roadP', 'This is Banana Road.', 'Banana Road', 'pro', '这是香蕉路。', 'roadP', 'd')
let('G4', 'roadC', 'It is a long road.', 'road', 'com', '这是一条长长的路。', 'roadC', 'd')
let('G4', 'lakeP4', 'This is Duck Lake.', 'Duck Lake', 'pro', '这是鸭子湖。', 'lakeP', 'd')
let('G4', 'lakeC4', 'It is a big lake.', 'lake', 'com', '这是一个大湖。', 'lakeC', 'd')
WZ = dict(pancake='煎饼', rainbow='彩虹', heart='爱心', banana='香蕉', noodle='面条', moon='月亮', teddy='泰迪熊', apple='苹果', honey='蜂蜜')
D['FREE'] = dict(lake=['pancake', 'rainbow', 'heart'], road=['banana', 'noodle', 'moon'], mountain=['teddy', 'apple', 'honey'], Z=WZ, PZ=dict(lake='湖', road='路', mountain='山'))
for k in ('lake', 'road', 'mountain'):
    for w in D['FREE'][k]: line('nm_%s_%s' % (w, k), 't', '%s %s!' % (up(w), up(k)))
gen('fr_lake', 't', 'Now make your own town! What is the name of the lake?', '现在建一个你自己的小镇！湖叫什么名字？'); gen('fr_road', 't', 'What is the name of the road?', '路叫什么名字？'); gen('fr_mountain', 't', 'And what is the name of the mountain?', '山叫什么名字？')
gen('frl', 't', 'Write the name! Which first letters?', '写下名字！首字母选哪一个？'); gen('frx', 't', 'This is the name of one special place in your town. A name begins with a capital letter.', '这是你的小镇里一个特定地方的名字，首字母要大写。')
gen('town', 't', 'What a wonderful town!', '多棒的小镇！')
D['OWN'] = dict(h=['pink', 'green', 'blue', 'orange'], c=['yellow', 'purple', 'red', 'blue'], b=['red', 'yellow', 'green', 'purple'])
gen('i1', 't', 'Where do we look? Pick the right words, and the satellite flies!', '去哪里找？选对词，卫星就飞过去！')
gen('i2', 't', 'A letter is missing! Capital or small? Put it on the board, and the plane can fly!', '少了一个字母！大写还是小写？放到翻牌上，飞机就能起飞！')
gen('i3', 't', 'How many capital letters? Tap the fire once for each one. Then press Fly! No capital letters? Just press Fly!', '需要几个大写字母？每个字母点一次火，再按 Fly！一个都不用？直接按 Fly！')
gen('i4', 't', 'This town is new. Help us write the signs!', '这是一座新的小镇，帮我们写路牌吧！')
gen('ok1', 'g', 'You found it!', '找到啦！'); gen('ok2', 'v', 'Ready for takeoff!', '准备起飞！'); gen('ok3', 'g', 'A perfect landing!', '完美降落！'); gen('ok4', 'm', 'The sign looks great!', '路牌真漂亮！')
gen('few', 't', 'Too low! We need more fire.', '太低了！火不够。'); gen('many', 't', 'Too high! That was too much fire.', '太高了！火太多了。')
gen('bag0', 'g', 'Pick a party hat for me!', '给我选一顶派对帽！'); gen('bag1', 'g', 'Pick a cake for our party!', '给派对选一个蛋糕！'); gen('bag2', 'g', 'Pick a color for the balloons!', '给气球选个颜色！')
gen('mov', 'm', 'P, A, R, T, Y. This is York Street. Tap the door!', 'P、A、R、T、Y。这里是 York Street。点一点门！'); gen('mov2', 'g', 'Surprise! You read my secret code! It is a party!', '惊喜！你读懂了我的密码！是派对！')
gen('done', 't', 'Hooray! You know when to use a capital letter!', '太好了！你知道什么时候用大写字母了！')
keep = json.dumps(D); L = [x for x in L if '"%s"' % x[0] in keep or x[0].startswith('nm_')]
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines')
for x in L:
    if x[0][:3] != 'nm_': print(x[0], '|', x[2])
low = json.dumps([[z[k] for k in ('s','q','vt','x','opts')] for g in ('G1','G2','G3','G4') for z in D[g]] + [D['GEN']]); assert not re.search(r'\b(texas|boston|alaska|erie|nile|pacific|rocky)\b|Lake erie|\b(a|A) (Lake|River|Road|City|State|Mountain)\b|boss|\b(he|she|him|his|her)\b', low)
