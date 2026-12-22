# Items and voice lines of the four Movie House games (capital letters in titles). pic = scene in mt/scenes.js
import json
LIT = 'a an the and but or of in on at to for'.split()
KIND = {}
def kd(k, ws):
    for w in ws.split(): KIND[w] = k
kd('n', 'ben guitar cat dog ball kim mud mia park snowman sun hat shoe boat trip bone kite walk rain bird light apple fish pool frog box glass milk crown moon bed cake mo day bowl hole girl drum')
kd('v', 'plays dances flies sing eats turn jumps looks sleeps put runs is can go hides needs let clean')
kd('a', 'hungry big red happy heavy sad quiet windy')
kd('p', 'it my your he she')
ZH = {'n': ('naming word', '名词'), 'v': ('action word', '动词'), 'a': ('describing word', '形容词'), 'p': ('star word', '代词')}
SHORT = {'is': ('a verb', '动词'), 'can': ('a helping verb', '情态动词'), 'it': ('a pronoun', '代词'), 'my': ('a star word', '明星词')}
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': [], 'W': {}}; L = []; seen = {}
def line(k, sp, en, zh):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return [k, en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = line(k, sp, en, zh)
def why(ws, i): return 'first' if i == 0 else 'last' if i == len(ws) - 1 else 'little' if ws[i] in LIT else 'star'
def right(ws): return ' '.join(w.lower() if why(ws, i) == 'little' else w[0].upper() + w[1:] for i, w in enumerate(ws))
# what to say about a word: no_ = the child has it wrong, yes_ = it was right already
def word(ws, i):
    w, y = ws[i], why(ws, i); C = w[0].upper() + w[1:]
    if y == 'first': no = line('no_first', 't', 'The first word is always big!', '第一个词总是要大写！'); ye = line('yes_first', 't', 'The first word is big. That is right! Look again.', '第一个词要大写，这里没有错。再找一找。')
    elif y == 'last': no = line('no_last', 't', 'The last word is always big, even a little word!', '最后一个词总是要大写，小词也一样！'); ye = line('yes_last', 't', 'The last word is big. That is right! Look again.', '最后一个词要大写，这里没有错。再找一找。')
    elif y == 'little': no = line('no_' + w, 't', 'This word is "%s". It is a little word in the middle. It stays small!' % w, '%s 是小词，又在中间，要小写！' % w); ye = line('yes_' + w, 't', 'This word is "%s". It is a little word in the middle, so it is small. That is right! Look again.' % w, '%s 是小词，又在中间，所以小写，这里没有错。再找一找。' % w)
    elif w in SHORT:
        n, z = SHORT[w]; no = line('no_' + w, 't', 'The word "%s" is short, but it is %s. %sMake it big!' % (w, n, '' if w == 'my' else 'It is a star word. '), '%s 很短，但它是%s，要大写！' % (w, z)); ye = line('yes_' + w, 't', 'The word "%s" is %s, so it is big. That is right! Look again.' % (w, n), '%s 是%s，所以大写，这里没有错。再找一找。' % (w, z))
    else:
        k, z = ZH[KIND[w]]; a = 'an' if k[0] == 'a' else 'a'; no = line('no_' + w, 't', '%s is %s %s. Make it big!' % (C, a, k), '%s 是%s，要大写！' % (w, z)); ye = line('yes_' + w, 't', '%s is %s %s, so it is big. That is right! Look again.' % (C, a, k), '%s 是%s，所以大写，这里没有错。再找一找。' % (w, z))
    return no, ye
TG = {'first': 'f', 'last': 'e', 'little': 'l', 'star': 's'}
def flip(t): return t[0].lower() + t[1:] if t[0].isupper() else t[0].upper() + t[1:]
def variants(ws, *idx):   # wrong titles for the review card: one word wrong in each
    R = right(ws).split(); return [' '.join(flip(t) if j == i else t for j, t in enumerate(R)) for i in idx]
# ---------- game 1: Light Up the Sign ----------
def g1(id, s, pic, zh, v, trap=0):
    ws = s.split(); T = right(ws)
    it = dict(id=id, ws=ws, title=T, pic=pic, zh=zh, trap=trap, tag=TG[why(ws, v[0])], q='Which title is right?', opts=[T] + variants(ws, *v), ans=T)
    it['say'] = line('s1_' + id, 't', T + '.', zh); it['ok'] = line('k1_' + id, 't', 'Lights on! %s! Enjoy the movie!' % T, '灯亮了！《%s》，电影开演！' % zh)
    it['no'] = [word(ws, i)[0] for i in range(len(ws))]; D['G1'].append(it)
g1('dog', 'a hungry dog', 'doghungry', '一只饥饿的小狗', [0, 1])
g1('ball', 'the big red ball', 'redball', '红色的大球', [0, 2])
g1('ben', 'ben plays the guitar', 'benguitar', 'Ben 弹吉他', [2, 1])
g1('kim', 'kim and the cat', 'kimcat', 'Kim 和小猫', [1, 2])
g1('mud', 'a dog in the mud', 'dogmud', '泥里的小狗', [2, 4])
g1('mia', 'mia dances in the park', 'miadance', 'Mia 在公园跳舞', [2, 1])
g1('sun', 'the snowman and the sun', 'smelt', '雪人和太阳', [3, 1])
g1('snow', 'it is a snowman', 'snowman', '这是一个雪人', [1, 2], 1)
g1('hat', 'my hat is red', 'redhat', '我的帽子是红色的', [2, 0], 1)
g1('put', 'put the hat on', 'puthat', '把帽子戴上', [3, 1], 2)
# ---------- game 2: Poster Detective. bad = the one word that Mo got wrong ----------
def g2(id, s, bad, pic, zh):
    ws = s.split(); T = right(ws); W = variants(ws, bad)[0]
    it = dict(id=id, ws=ws, title=T, wrong=W.split(), bad=bad, k=why(ws, bad), pic=pic, zh=zh, tag=TG[why(ws, bad)], q='Which title is right?', opts=[T, W], ans=T)
    it['ok'] = [word(ws, bad)[0], line('k2_' + id, 't', 'You found it! %s.' % T, '找到了！《%s》' % zh)]
    it['no'] = [word(ws, i)[1] for i in range(len(ws))]; D['G2'].append(it)
g2('boat', 'the big boat', 0, 'boat', '大船')
g2('bone', 'the dog and the bone', 3, 'dogbone', '小狗和骨头')
g2('kite', 'kim flies a kite', 1, 'kimkite', 'Kim 放风筝')
g2('rain', 'a walk in the rain', 2, 'benrain', '雨中散步')
g2('sad', 'the dog is sad', 2, 'dogsad', '小狗很难过')
g2('bird', 'a bird can sing', 3, 'birdsing', '小鸟会唱歌')
g2('light', 'turn the light on', 3, 'lighton', '把灯打开')
g2('apple', 'ben eats an apple', 2, 'beneat', 'Ben 吃苹果')
# ---------- game 3: Red Carpet or Helper Door. ask = the word that walks in ----------
def g3(id, s, ask, pic, zh):
    ws = s.split(); T = right(ws); y = why(ws, ask); w = ws[ask]; R = T.split(); B = w[0].upper() + w[1:]
    it = dict(id=id, ws=ws, title=T, ask=ask, big=int(y != 'little'), pic=pic, zh=zh, tag=TG[y], opts=[B, w], ans=R[ask], s=' '.join('___' if i == ask else R[i] for i in range(len(ws))))
    it['q'] = 'Big or small? "%s"' % it['s']; it['full'] = T
    it['say'] = line('s3_' + w, 't', 'Here comes "%s"! Big or small?' % w, '%s 来啦！大写还是小写？' % w)
    it['ok'] = line('k3_' + id, 't', {'first': 'Yes! It is the first word, so it is big. %s!', 'last': 'Yes! It is the last word, so it is big. %s!', 'star': 'Yes! It is a star word, so it is big. %s!', 'little': 'Yes! It is a little word in the middle, so it is small. %s!'}[y] % T, {'first': '对！它是第一个词，要大写。', 'last': '对！它是最后一个词，要大写。', 'star': '对！它是明星词，要大写。', 'little': '对！它是中间的小词，要小写。'}[y] + '《%s》' % zh)
    it['no'] = {(w if it['big'] else B): word(ws, ask)[0]}; D['G3'].append(it)
g3('the1', 'the cat and the dog', 0, 'catdog', '小猫和小狗')
g3('the2', 'the girl and the drum', 3, 'miadrum', '女孩和鼓')
g3('in1', 'the frog jumps in', 3, 'frogpool', '青蛙跳进水里')
g3('in2', 'a duck in the pool', 2, 'duckswim', '水池里的鸭子')
g3('is1', 'the box is heavy', 2, 'heavybox', '箱子很重')
g3('of1', 'a glass of milk', 2, 'milk', '一杯牛奶')
g3('a1', 'a windy day', 0, 'windy', '刮风的一天')
g3('a2', 'mo needs a hat', 2, 'mowet', 'Mo 需要一顶帽子')
# ---------- game 4: Little Director. x = the extra tile (the same word in the wrong size) ----------
def g4(id, s, x, pic, zh):
    ws = s.split(); T = right(ws); R = T.split(); i = [t.lower() for t in R].index(x.lower()) if not isinstance(x, int) else x; X = flip(R[i])
    assert X not in R, (id, X)
    it = dict(id=id, ws=R, title=T, x=X, xi=i, pic=pic, zh=zh, tag=TG[why(ws, i)], q='Which title is right?', opts=[T] + variants(ws, i), ans=T)
    it['ok'] = line('k4_' + id, 't', 'Action! %s! What a movie!' % T, '开拍！《%s》，真好看！' % zh)
    it['no'] = [word(ws, j)[0] for j in range(len(ws))]; D['G4'].append(it)
g4('runs', 'the cat runs', 'the', 'catrun', '小猫在跑')
g4('cake', 'mo and the cake', 'and', 'mocake', 'Mo 和蛋糕')
g4('bowl', 'the fish in the bowl', 'in', 'fishbowl', '鱼缸里的鱼')
g4('crown', 'a crown for the dog', 'for', 'dogking', '给小狗的王冠')
g4('clean', 'the dog is clean', 'is', 'dogclean', '小狗很干净')
g4('moon', 'ben looks at the moon', 'at', 'moonbig', 'Ben 看月亮')
g4('bed', 'mia sleeps in a bed', 'a', 'miabed', 'Mia 在床上睡觉')
# ---------- general ----------
gen('i1', 't', 'Game one: Light Up the Sign! Tap a word to make it big. Tap again to make it small. Then pull the lever!', '游戏 1：点亮灯牌！点一下单词，第一个字母变大写；再点一下，变回小写。然后拉电闸！')
gen('mo1', 'm', 'I like small letters! Is that not right?', '我喜欢小写字母！这样不对吗？')
gen('i2', 't', 'Game two: Poster Detective! Each poster has one mistake. Take the magnifying glass and find it!', '游戏 2：海报侦探！每张海报只有一个错。拿起放大镜，把它找出来！')
gen('mo2', 'm', 'I made these posters! Only one tiny mistake in each. I think!', '海报是我做的！每张只有一个小小的错。应该吧！')
gen('i3', 't', 'Game three: Red Carpet or Helper Door! A big word goes on the red carpet. A small word goes to the helper door. Look where the word is in the title!', '游戏 3：红毯还是帮手门！大写的词走红毯，小写的词走帮手门。看清楚它在标题的哪里！')
gen('mo3', 'm', 'Tickets, please! Who are you?', '请出示门票！你是谁呀？')
gen('i4', 't', 'Game four: Little Director! Watch the movie. Then build its title. One word does not belong!', '游戏 4：小导演！先看电影，再拼出片名。有一个词是多出来的！')
gen('mo4', 'm', 'Quiet, please! And... action!', '请安静！预备……开拍！')
gen('ord4', 't', 'The words are not in the right order. Read the title aloud!', '单词的顺序不对。把片名大声读一遍！')
gen('bag0', 't', 'You can make your own movie! Pick the star of your movie!', '你可以拍自己的电影！选一个主角吧！')
gen('bag1', 't', 'Where does your movie happen? Pick a place!', '你的电影在哪里发生？选一个地点吧！')
gen('bag2', 't', 'Pick something for your star!', '给你的主角选一样东西！')
gen('bag3', 't', 'Pick the music for your movie!', '给你的电影选音乐！')
gen('own', 't', 'This is your movie! Tap the words that need a big letter. Then pull the lever!', '这是你的电影！点一下要大写的词，再拉电闸！')
gen('rib', 't', 'It is movie night! Tap the ribbon to cut it!', '首映之夜到啦！点一下彩带，把它剪断！')
gen('fin4', 't', 'Bravo! Everyone loves your movie! Tap your friends. They want to cheer!', '太棒了！大家都喜欢你的电影！点一点观众，他们想欢呼！')
gen('done', 't', 'Great job, movie boss! Every sign is bright tonight!', '太棒了，电影院小老板！今晚每块灯牌都亮了！')
kd('n', 'frog snow pool moon')
D['OWN'] = {'first': line('no_first', 't', 'The first word is always big!', '第一个词总是要大写！'), 'last': line('no_last', 't', 'The last word is always big, even a little word!', '最后一个词总是要大写，小词也一样！')}
for s in ('the frog in the snow', 'the dog on the moon'):
    ws = s.split()
    for i in range(1, len(ws) - 1): D['OWN'][ws[i]] = word(ws, i)[0]
json.dump(D, open('data.json', 'w'), ensure_ascii=False)
open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n')
print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for k in ('G1', 'G2', 'G3', 'G4'):
    for x in D[k]: print(k, x['title'], '|', x['pic'], '|', x['opts'])
