# Items and voice lines of the four Post Office games (commas in addresses). Street names are made up; cities, states and ZIP codes go together.
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': [], 'WHY': {}}; L = []; seen = {}
ZIP = {'Dallas': ('Texas', '75201'), 'Tampa': ('Florida', '33602'), 'Seattle': ('Washington', '98101'), 'Chicago': ('Illinois', '60601'), 'Phoenix': ('Arizona', '85003'), 'Buffalo': ('New York', '14201'), 'Atlanta': ('Georgia', '30303'), 'Columbus': ('Ohio', '43215')}
def line(k, sp, en, zh):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return [k, en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = line(k, sp, en, zh)
def adr(pre='', st='', ci='', z=0, end=''): return dict(pre=pre, st=st, ci=ci, sa=ZIP[ci][0], zp=ZIP[ci][1] if z else '', end=end)
def full(a, sep1=', ', sep2=', ', sep3=' '): return (a['pre'] + ' ' if a['pre'] else '') + (a['st'] + sep1 if a['st'] else '') + a['ci'] + sep2 + a['sa'] + (sep3 + a['zp'] if a['zp'] else '') + a['end']
def spoken(a): t = full(a); return t.replace(a['zp'], ', ' + ' '.join(a['zp'])).replace(' , ', ', ') if a['zp'] else t
def dot(t): return t if t[-1] in '.!?' else t + '.'
# ---------- why a gap needs a comma, or does not ----------
W = D['WHY']
W['sc'] = line('w_sc', 't', 'Oops! Stop after the street. The city comes next, so a comma goes here!', '哎呀！街道后面要停一下。接下来是城市，这里要加逗号！')
W['cs'] = line('w_cs', 't', 'Oops! Stop after the city. The state comes next, so a comma goes here!', '哎呀！城市后面要停一下。接下来是州，这里要加逗号！')
W['st'] = line('w_st', 't', 'The number and the street name stay together. No comma here!', '门牌号和街道名是一个整体，这里不加逗号！')
W['zp'] = line('w_zp', 't', 'The state and the ZIP code stay together. No comma here!', '州和邮编是好朋友，这里不加逗号！')
W['pre'] = line('w_pre', 't', 'The address has not started yet. No comma here!', '地址还没有开始，这里不加逗号！')
W['nm'] = line('w_nm', 't', 'New York is one name. It stays together. No comma here!', 'New York 是一个名字，不能分开，这里不加逗号！')
W['nl'] = line('w_nl', 't', 'The city is on a new line. No comma here!', '城市已经换到新的一行了，这里不加逗号！')
# ---------- game 1: Load the Balloon ----------
PZ = {'st': ('street', '街道', 'p'), 'ci': ('city', '城市', 'p'), 'sa': ('state', '州', 'p'), 'zp': ('ZIP code', '邮编', 'p')}
def g1(id, st, ci, z, ask, who):
    a = adr('', st, ci, z); parts = [['st', a['st']], ['ci', ci], ['sa', a['sa']]] + ([['zp', a['zp']]] if z else []); v = dict(parts)[ask]
    it = dict(id=id, a=a, parts=parts, who=who, full=full(a), tag='p', q='Which part is the %s? "%s"' % (PZ[ask][0], full(a)), opts=[p[1] for p in parts], ans=v)
    it['say'] = line('s1_' + id, 't', dot(spoken(a)), ''); it['ok'] = line('k1_' + id, 't', 'All on board! Up, up and away!' if id in ('dal', 'sea', 'pho') else 'The balloon is full! Here we go!', '全装好了！起飞啦！' if id in ('dal', 'sea', 'pho') else '气球装满了！出发！')
    it['no'] = {}
    for k, t in parts:
        en = {'st': '%s has a number and a street name. It is the street!' % t, 'ci': '%s is a city. It comes after the street.' % t, 'sa': '%s is a state. It comes after the city.' % t, 'zp': 'Five numbers! This is the ZIP code. It helps the mail find the place.'}[k]
        zh = {'st': '%s 有门牌号和街道名，是街道！' % t, 'ci': '%s 是城市，写在街道后面。' % t, 'sa': '%s 是州，写在城市后面。' % t, 'zp': '五个数字！这是邮编，帮助邮件找到地方。'}[k]
        it['no'][k] = line('n1_' + ('zp' if k == 'zp' else k + '_' + t.lower().replace(' ', '')), 't', en, zh)
    D['G1'].append(it)
g1('dal', '5 Lake Road', 'Dallas', 0, 'ci', 'Kim'); g1('tam', '6 Pond Road', 'Tampa', 0, 'sa', 'frog'); g1('sea', '7 Cake Street', 'Seattle', 1, 'st', 'Ben')
g1('chi', '40 Bell Road', 'Chicago', 1, 'ci', 'dog'); g1('pho', '22 Dallas Street', 'Phoenix', 1, 'ci', 'Mia'); g1('buf', '24 River Street', 'Buffalo', 1, 'sa', 'mo')
# ---------- game 2: Hit the Brakes ----------
def g2(id, a, lv, zh, who):
    T = full(a); it = dict(id=id, a=a, lv=lv, zh=zh, who=who, full=T, tag='s' if a['st'] else 'c', q='Which one is right?', ans=T)
    it['opts'] = [T, full(a, ' ', ', ')] if a['st'] else [T, full(a, '', ' ')]
    it['opts'].append(full(a, ', ', ' ') if a['st'] else (a['pre'] + ', ' + a['ci'] + ' ' + a['sa'] + a['end']))
    it['ok'] = line('k2_' + id, 't', 'Beep, beep! ' + dot(spoken(a)), '嘀嘀！' + zh); it['ok'][1] = 'Beep, beep! ' + dot(T); D['G2'].append(it)
g2('dal', adr('Kim lives in', '', 'Dallas', 0, '.'), 1, 'Kim 住在 Texas 州的 Dallas。', 'Kim')
g2('chi', adr('Ben is from', '', 'Chicago', 0, '.'), 1, 'Ben 来自 Illinois 州的 Chicago。', 'Ben')
g2('tam', adr('The frog lives in', '', 'Tampa', 0, '.'), 1, '青蛙住在 Florida 州的 Tampa。', 'frog')
g2('lake', adr('', '5 Lake Road', 'Dallas'), 2, '地址送到了！', 'Kim')
g2('moon', adr('', '8 Moon Street', 'Atlanta'), 2, '地址送到了！', 'cat')
g2('party', adr('The party is at', '7 Cake Street', 'Seattle', 0, '.'), 3, '派对在 7 Cake Street, Seattle, Washington。', 'Ben')
g2('mia', adr('Mia lives at', '30 Star Road', 'Phoenix', 0, '.'), 3, 'Mia 住在 30 Star Road, Phoenix, Arizona。', 'Mia')
g2('mo', adr('Mo works at', '9 Cheese Road', 'Columbus', 0, '.'), 3, 'Mo 在 9 Cheese Road, Columbus, Ohio 上班。', 'mo')
g2('zip', adr('', '40 Bell Road', 'Chicago', 1), 4, '地址送到了！', 'duck')
g2('zip2', adr('', '3 Fish Road', 'Tampa', 1), 4, '地址送到了！', 'cat')
# ---------- game 3: Envelope Hospital. bad = kinds of gaps that are wrong at the start ----------
def g3(id, nm, st, ci, bad, tag, zh):
    a = adr('', st, ci, 1); T = '%s, %s %s' % (ci, a['sa'], a['zp']); it = dict(id=id, nm=nm, a=a, bad=bad, tag=tag, zh=zh, q='Which envelope line is right?')
    if bad in (['st'], ['nl']): it['opts'] = [st, st.replace(' ', ', ', 1) if bad == ['st'] else st + ',']; it['ans'] = st; it['q'] = 'How do you write the street line on an envelope?'
    else: it['opts'] = [T, {('cs',): '%s %s %s' % (ci, a['sa'], a['zp']), ('zp',): '%s, %s, %s' % (ci, a['sa'], a['zp']), ('cs', 'zp'): '%s %s, %s' % (ci, a['sa'], a['zp']), ('nm',): '%s, New, York %s' % (ci, a['zp'])}[tuple(bad)]]; it['ans'] = T
    it['full'] = it['ans']; k = {'cs': 'cs', 'st': 'st', 'nl': 'nl', 'zp': 'zp', 'nm': 'nm'}[bad[0]]
    f = {'cs': ('The city and the state need a comma between them.', '城市和州之间要有逗号。'), 'st': ('The number and the street name stay together.', '门牌号和街道名是一个整体。'), 'nl': ('A new line needs no comma.', '换行就不用加逗号。'), 'zp': ('The state and the ZIP code stay together.', '州和邮编不分开。'), 'nm': ('New York is one name.', 'New York 是一个名字。')}[k]
    if len(bad) > 1: f = ('Comma moved to the right place, after the city.', '逗号搬到了正确的地方：城市后面。')
    it['ok'] = line('k3_' + (k if len(bad) == 1 else 'mv'), 't', 'All better! ' + f[0], '治好啦！' + f[1]); D['G3'].append(it)
g3('ros', 'Lily', '12 Rose Street', 'Dallas', ['cs'], 'c', ''); g3('fis', 'Tom', '3 Fish Road', 'Tampa', ['st'], 'n', ''); g3('sun', 'Anna', '18 Sun Street', 'Seattle', ['nl'], 'n', '')
g3('hat', 'Sam', '4 Hat Road', 'Chicago', ['zp'], 'n', ''); g3('egg', 'Leo', '25 Egg Street', 'Atlanta', ['cs', 'zp'], 'c', ''); g3('win', 'Zoe', '11 Wind Road', 'Buffalo', ['nm'], 'n', ''); g3('box', 'Max', '50 Box Street', 'Columbus', ['cs'], 'c', '')
# ---------- game 4: Mystery Parcel. x = the extra card ----------
def g4(id, who, sp, st, ci, x, xk, gift, en, zh):
    a = adr('', st, ci); T = full(a); it = dict(id=id, who=who, a=a, x=x, xk=xk, gift=gift, full=T, tag='s', q='Which address is right?', opts=[T, full(a, ' ', ', '), full(a, ', ', ' ')], ans=T)
    nm = {'frog': 'Frog', 'dog': 'Dog', 'cat': 'Cat', 'mo': 'Mo'}.get(who, who)
    it['say'] = line('s4_' + id, sp, 'Hi! I am %s! I live at %s.' % (nm, T), '你好！我是 %s！（听一听我住在哪里）' % {'frog': '青蛙', 'dog': '小狗', 'cat': '小猫'}.get(who, nm))
    it['ok'] = line('k4_' + id, 't', 'Ding, dong! The parcel is here! Pull the ribbon!', '叮咚！包裹到了！拉开丝带！') if 0 else line('k4', 't', 'Ding, dong! The parcel is here! Pull the ribbon!', '叮咚！包裹到了！拉开丝带！')
    it['wow'] = line('g4_' + id, sp, en, zh)
    it['no'] = {'st': line('n4_st_' + id, 't', 'Listen again! What is the number, and what is the street?', '再听一遍！门牌号是多少？是哪条街？') if 0 else line('n4_hear', 't', 'That card is not in the address. Tap your friend and listen again!', '这张卡不在地址里。点一点你的朋友，再听一遍！'), 'ord': line('n4_ord', 't', 'Small to big! First the street, then the city, then the state.', '从小到大！先写街道，再写城市，最后写州。')}
    D['G4'].append(it)
g4('kim', 'Kim', 'a', '5 Lake Road', 'Dallas', '15 Lake Road', 'st', 'cake', 'Wow! A big cake!', '哇！一个大蛋糕！')
g4('ben', 'Ben', 'v', '7 Cake Street', 'Seattle', 'Chicago', 'ci', 'fish', 'Wow! A singing fish!', '哇！一条会唱歌的鱼！')
g4('frog', 'frog', 'v', '6 Pond Road', 'Tampa', '60 Pond Road', 'st', 'balloon', 'Wow! A red balloon!', '哇！一个红气球！')
g4('mia', 'Mia', 'a', '30 Star Road', 'Phoenix', '13 Star Road', 'st', 'spring', 'Oh! A frog on a spring! Boing!', '哦！弹簧上的青蛙！嘣！')
g4('dog', 'dog', 'v', '2 Bone Street', 'Atlanta', 'Texas', 'sa', 'bone', 'Woof! A big bone!', '汪！一根大骨头！')
g4('mo', 'mo', 'm', '9 Cheese Road', 'Columbus', '19 Cheese Road', 'st', 'cheese', 'Yum! A lot of cheese!', '真香！好大一块奶酪！')
g4('buf', 'cat', 'a', '24 River Street', 'Buffalo', 'Florida', 'sa', 'drum', 'Wow! A drum! Boom, boom!', '哇！一面鼓！咚咚！')
# ---------- spoken by Bolt (t) and Mo (m) ----------
gen('i1', 't', 'Welcome to the Post Office, boss! Load the balloon. Put each card in the right basket!', '欢迎来到邮局，局长！给气球装货，把每张卡放进对的篮子！')
gen('i2', 't', 'Time to drive! Put Comma where the truck must stop. Then press Go!', '开车啦！在邮车要停的地方放上逗号，再按 Go 出发！')
gen('i3', 't', 'This is the Envelope Hospital! Each envelope has one mistake. Fix it, then stamp it!', '这里是信封医院！每个信封都有一处错。治好它，再盖邮戳！')
gen('i4', 't', 'Mystery parcels! Listen to your friend, and build the address. One card is extra!', '神秘包裹！听朋友说话，拼好地址。有一张卡是多出来的！')
gen('mo1', 'm', 'I will hold the rope!', '我来拉绳子！'); gen('mo2', 'm', 'I am ready to drive!', '我准备好开车啦！'); gen('mo3', 'm', 'Poor envelope! Achoo!', '可怜的信封！阿嚏！'); gen('mo4', 'm', 'What is in the box?', '盒子里是什么呀？')
gen('bag0', 't', 'Now make your own parcel! Who is it for?', '来做你自己的包裹！送给谁？'); gen('bag1', 't', 'What is the present? Pick one!', '送什么礼物？选一个！'); gen('bag2', 't', 'Pick the paper!', '选包装纸！'); gen('bag3', 't', 'Pick a stamp!', '选一张邮票！')
gen('own', 't', 'This is your parcel! Put Comma in the right places. Then press Go!', '这是你的包裹！把逗号放在对的地方，再按 Go！')
gen('fly', 't', 'Look, your friend is down there! Tap the rope to drop the parcel!', '看，你的朋友在下面！点一下绳子，把包裹放下去！')
gen('fin4', 't', 'What a great present! It is party time! Tap your friends, and tap the sky!', '多棒的礼物！派对开始啦！点一点朋友，再点一点天空！')
gen('done', 't', 'Great job, boss! You can write any address now!', '局长，真棒！现在什么地址你都会写了！')
D['OWN'] = {'frog': adr('', '6 Pond Road', 'Tampa'), 'dog': adr('', '2 Bone Street', 'Atlanta'), 'mo': adr('', '9 Cheese Road', 'Columbus')}
json.dump(D, open('data.json', 'w'), ensure_ascii=False)
open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(v) for k, v in D.items() if k[0] == 'G' and k != 'GEN'})
for g in ('G2', 'G3', 'G4', 'G1'):
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it; print(g, it['id'], it['opts'])
