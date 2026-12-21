# Game 1 (Mo's Claw Machine) data and voice lines. Run: python3 mkdata.py -> data.json + lines.txt
import json
SEE = {'p': 'see', 'l': 'see', 'n': 'see', 't': 'touch'}
CON = [  # word, group (p people, l place, n animal, t thing), Chinese
    ('girl','p','女孩'),('doctor','p','医生'),('baby','p','婴儿'),
    ('park','l','公园'),('zoo','l','动物园'),('school','l','学校'),('beach','l','海滩'),
    ('dog','n','狗'),('cat','n','猫'),('bird','n','鸟'),('fish','n','鱼'),('frog','n','青蛙'),
    ('cake','t','蛋糕'),('ball','t','球'),('hat','t','帽子'),('book','t','书'),('kite','t','风筝')]
ABS = [  # word, group (f simple feeling, x made with ness/ship/hood), feeling or idea, Chinese
    ('joy','f','feeling','快乐'),('fear','f','feeling','害怕'),('love','f','feeling','爱'),
    ('happiness','x','feeling','幸福'),('sadness','x','feeling','悲伤'),('kindness','x','idea','善良'),
    ('friendship','x','idea','友谊'),('childhood','x','idea','童年')]
GEN = {
 'i1': ('t', "Game one: Mo's Claw Machine! Press GRAB to catch a prize. Every prize is a noun.", "游戏 1：Mo 的抓娃娃机！按 GRAB 抓一个奖品。每个奖品都是一个名词。"),
 'mo1': ('m', "Hee hee! It's my machine! Can you sort my prizes?", "嘻嘻！这是我的机器！你能帮我把奖品分好类吗？"),
 'i1b': ('t', "Is it a concrete noun? Put it in the Noun Box. Is it an abstract noun? Send it up to the Feelings Cloud!", "是具体名词吗？放进名词盒子。是抽象名词吗？送上感受云！"),
 'bag0': ('t', "You got a balloon for Kim's party!", "你为 Kim 的派对拿到了一个气球！"),
 'done': ('t', "Great job! You sorted all of Mo's prizes!", "真棒！你把 Mo 的奖品全部分好类了！"),
}
D = {'GEN': {k: [k, v[1], v[2]] for k, v in GEN.items()}, 'G1': []}
L = [(k, v[0], v[1]) for k, v in GEN.items()]
for w, g, zh in CON:
    a = 'a ' + w; W = w.capitalize(); s = SEE[g]
    it = {'id': w, 'w': w, 'k': 'c', 'g': g, 'zh': zh,
          'say': ['w_' + w, "Ooh! " + a.capitalize() + "!", "哇！" + zh + "（" + w + "）！"],
          'ok': ['ok_' + w, "Yes! You can %s %s. %s is a concrete noun. Into the box!" % (s, a, W),
                 "对！%s 是能%s的，所以 %s 是具体名词。放进盒子！" % (w, '看见' if s == 'see' else '摸到', w)],
          'no': ['no_' + w, "Oops! The %s fell through the cloud. You can %s %s, so %s is a concrete noun." % (w, s, a, w),
                 "哎呀！%s 从云里掉下来了。%s 是能%s的，所以是具体名词。" % (w, w, '看见' if s == 'see' else '摸到')]}
    D['G1'].append(it)
for w, g, fi, zh in ABS:
    W = w.capitalize()
    it = {'id': w, 'w': w, 'k': 'a', 'g': g, 'zh': zh,
          'say': ['w_' + w, "Ooh! " + W + "!", "哇！" + zh + "（" + w + "）！"],
          'ok': ['ok_' + w, "Yes! You can't touch %s. %s is %s %s, so it is an abstract noun. Up it goes!" % (w, W, 'a' if fi == 'feeling' else 'an', fi),
                 "对！%s 摸不着，它是一种%s，所以是抽象名词。飞上去吧！" % (w, '感觉' if fi == 'feeling' else '想法')],
          'no': ['no_' + w, "Oh no! The box can't keep %s. You can't touch %s. %s is %s %s, so it is an abstract noun." % (w, w, W, 'a' if fi == 'feeling' else 'an', fi),
                 "糟糕！盒子装不住 %s。%s 摸不着，它是一种%s，所以是抽象名词。" % (w, w, '感觉' if fi == 'feeling' else '想法')]}
    D['G1'].append(it)
for it in D['G1']:
    for f in ('say', 'ok', 'no'):
        L.append((it[f][0], 'm' if f == 'say' else 't', it[f][1]))

# ---------- game 2: Firefly Night. One abstract noun per sentence; the fireflies carry its nouns and its verb ----------
G2 = [  # id, sentence, abstract, feeling/idea, concrete nouns, verb, level (f plain feeling, x ness/ship/hood), Chinese
 ('party', "Kim felt joy at the party.", 'joy', 'feeling', ['Kim', 'party'], 'felt', 'f', "Kim 在派对上感到很快乐。"),
 ('hide', "Mo hid in fear.", 'fear', 'feeling', ['Mo'], 'hid', 'f', "Mo 害怕地躲了起来。"),
 ('doglove', "The dog felt love for Kim.", 'love', 'feeling', ['dog', 'Kim'], 'felt', 'f', "小狗很爱 Kim。"),
 ('frog', "The frog jumped with joy.", 'joy', 'feeling', ['frog'], 'jumped', 'f', "青蛙高兴得跳了起来。"),
 ('smile', "Kim smiled with happiness.", 'happiness', 'feeling', ['Kim'], 'smiled', 'x', "Kim 幸福地笑了。"),
 ('cat', "The cat showed kindness to Mo.", 'kindness', 'idea', ['cat', 'Mo'], 'showed', 'x', "小猫对 Mo 很友善。"),
 ('friends', "Kim and Mo have a long friendship.", 'friendship', 'idea', ['Kim', 'Mo'], 'have', 'x', "Kim 和 Mo 是多年的好朋友。"),
 ('book', "Mo reads a book about childhood.", 'childhood', 'idea', ['Mo', 'book'], 'reads', 'x', "Mo 在读一本关于童年的书。"),
 ('baby', "The baby cried in sadness.", 'sadness', 'feeling', ['baby'], 'cried', 'x', "宝宝伤心地哭了。"),
 ('bird', "The bird sang with happiness.", 'happiness', 'feeling', ['bird'], 'sang', 'x', "小鸟幸福地唱着歌。"),
]
GEN2 = {
 'i2': ('t', "Game two: Firefly Night! Each firefly has a word from the sentence. Catch the abstract noun!", "游戏 2：夜空抓萤火虫！每只萤火虫带着句子里的一个词。抓住抽象名词！"),
 'mo2': ('m', "Ooh, pretty lights! I want to catch them all!", "哇，好漂亮的光！我要把它们全抓住！"),
 'fix2': ('t', "Only one firefly has the abstract noun, Mo. Read the sentence first!", "Mo，只有一只萤火虫带着抽象名词。先读句子！"),
 'bag1': ('t', "You got a cake for Kim's party!", "你为 Kim 的派对拿到了一个蛋糕！"),
}
for k, v in GEN2.items():
    D['GEN'][k] = [k, v[1], v[2]]; L.append((k, v[0], v[1]))
D['G2'] = []; seen = set()
CZH = {'Kim': 'Kim', 'Mo': 'Mo', 'party': '派对', 'dog': '小狗', 'frog': '青蛙', 'cat': '小猫', 'book': '书', 'baby': '宝宝', 'bird': '小鸟'}
for (i, sent, ab, fi, con, vb, lv, zh) in G2:
    A = ab.capitalize()
    it = {'id': i, 's': sent, 'zh': zh, 'ab': ab, 'con': con, 'vb': vb, 'g': lv,
          'say': ['s_' + i, sent, zh],
          'ok': ['k_' + i, "Yes! You can't touch %s. %s is %s %s, so %s is the abstract noun." % (ab, A, 'a' if fi == 'feeling' else 'an', fi, ab),
                 "对！%s 摸不着，它是一种%s，所以 %s 是抽象名词。" % (ab, '感觉' if fi == 'feeling' else '想法', ab)],
          'no': {}}
    for c in con:
        k = 'nc_' + c.lower(); a = '' if c in ('Kim', 'Mo') else 'a '
        it['no'][c] = [k, "%s is a noun, but you can see %s%s. %s is a concrete noun." % (c[0].upper() + c[1:], a, c, c[0].upper() + c[1:]),
                       "%s 是名词，但它看得见，是具体名词。" % c]
        if k not in seen: seen.add(k); L.append((k, 't', it['no'][c][1]))
    k = 'nv_' + vb
    it['no'][vb] = [k, "%s is a verb, not a noun." % vb.capitalize(), "%s 是动词，不是名词。" % vb]
    if k not in seen: seen.add(k); L.append((k, 't', it['no'][vb][1]))
    L.append((it['say'][0], 't', sent)); L.append((it['ok'][0], 't', it['ok'][1]))
    D['G2'].append(it)

# ---------- game 3: Word Smoothie Bar. A word goes in the blender; one button (ness, ship or hood) makes a real abstract noun ----------
G3 = [  # id, word, suffix, new word, level (n plain ness, p person word, y ends in y), why (for a wrong button), Chinese word, Chinese new word
 ('kind', 'kind', 'ness', 'kindness', 'n', '善良的', '善良'),
 ('sad', 'sad', 'ness', 'sadness', 'n', '难过的', '难过'),
 ('dark', 'dark', 'ness', 'darkness', 'n', '黑暗的', '黑暗'),
 ('soft', 'soft', 'ness', 'softness', 'n', '柔软的', '柔软'),
 ('friend', 'friend', 'ship', 'friendship', 'p', '朋友', '友谊'),
 ('child', 'child', 'hood', 'childhood', 'p', '孩子', '童年'),
 ('happy', 'happy', 'ness', 'happiness', 'y', '快乐的', '快乐'),
 ('silly', 'silly', 'ness', 'silliness', 'y', '傻乎乎的', '傻气'),
 ('lazy', 'lazy', 'ness', 'laziness', 'y', '懒惰的', '懒惰'),
]
GEN3 = {
 'i3': ('t', "Game three: Word Smoothie Bar! Put a word in the blender. Press the button that makes an abstract noun: ness, ship, or hood.", "游戏 3：单词奶昔吧！把一个词放进搅拌机，按下能变出抽象名词的按钮：ness、ship 或 hood。"),
 'mo3': ('m', "Yum! Can I press the buttons too?", "好好吃！我也能按按钮吗？"),
 'fix3': ('t', "Yes, Mo. But only one button makes a real word!", "可以，Mo。但是只有一个按钮能变出真正的单词！"),
 'y3': ('t', "Yes, ness! Now fix the spelling. Which letter goes in the gap?", "对，是 ness！现在检查拼写。空格里填哪个字母？"),
 'bag2': ('t', "You got a party hat for Kim's party!", "你为 Kim 的派对拿到了一顶派对帽！"),
}
for k, v in GEN3.items():
    D['GEN'][k] = [k, v[1], v[2]]; L.append((k, v[0], v[1]))
WHY = {'n': ("%s is a describing word, so it takes ness.", "%s 是形容词，所以加 ness。"),
       'y': ("%s is a describing word, so it takes ness.", "%s 是形容词，所以加 ness。")}
D['G3'] = []
for (i, w, suf, out, lv, zhw, zho) in G3:
    W = w.capitalize()
    it = {'id': i, 'w': w, 'suf': suf, 'out': out, 'g': lv, 'zh': zhw, 'zho': zho,
          'say': ['w3_' + i, "%s. Pick a button!" % W, "%s（%s）。选一个按钮！" % (w, zhw)],
          'ok': ['k3_' + i, "Yes! %s plus %s makes %s." % (W, suf, out), "对！%s 加 %s 变成 %s（%s）。" % (w, suf, out, zho)],
          'no': {}}
    if lv == 'y':
        st = w[:-1]
        it['ok'] = ['k3_' + i, "Yes! %s ends in y. Change the y to i, then add ness: %s." % (W, out),
                    "对！%s 以 y 结尾，把 y 变成 i，再加 ness：%s（%s）。" % (w, out, zho)]
        it['ny'] = ['ny3_' + i, "Oops! %synes is not right. %s ends in y. Change the y to i first." % (W, W) if False else
                    "Oops! %sness is not right. %s ends in y. Change the y to i first." % (W, W),
                    "哎呀！%sness 拼错了。%s 以 y 结尾，要先把 y 变成 i。" % (w, w)]
        L.append((it['ny'][0], 't', it['ny'][1]))
    for b in ('ness', 'ship', 'hood'):
        if b == suf: continue
        bad = w + b
        if lv in ('n', 'y'):
            en = "Oops! %s is not a word. %s is a describing word, so it takes ness." % (bad.capitalize(), W)
            zh = "哎呀！没有 %s 这个词。%s 是形容词，所以加 ness。" % (bad, w)
        elif i == 'friend':
            en = "Oops! %s is not a word. Being friends is friendship, so friend takes ship." % bad.capitalize()
            zh = "哎呀！没有 %s 这个词。做朋友就是 friendship，所以 friend 加 ship。" % bad
        else:
            en = "Oops! %s is not a word. The time when you are a child is childhood, so child takes hood." % bad.capitalize()
            zh = "哎呀！没有 %s 这个词。做孩子的那段时光是 childhood，所以 child 加 hood。" % bad
        it['no'][b] = ['n3_%s_%s' % (i, b), en, zh]
        L.append((it['no'][b][0], 't', en))
    L.append((it['say'][0], 't', it['say'][1])); L.append((it['ok'][0], 't', it['ok'][1]))
    D['G3'].append(it)

# ---------- game 4: Kim's Feelings Theater. Fill the gap; only one word in the tray fits. Mixes everything ----------
# kinds: b needs a concrete noun, a needs an abstract noun (feeling), d needs ness / ship / hood, c needs y -> i
G4 = [  # id, kind, sentence with ___, answer, wrong words, Chinese
 ('kick', 'b', "Kim kicked the ___.", 'ball', ['kindness', 'fear'], "Kim 踢了球。"),
 ('eat', 'b', "Mo ate the ___.", 'cake', ['joy', 'love'], "Mo 吃了蛋糕。"),
 ('pillow', 'b', "The cat sat on the ___.", 'pillow', ['sadness', 'fear'], "小猫坐在枕头上。"),
 ('read', 'b', "Kim reads a ___.", 'book', ['friendship', 'darkness'], "Kim 在读一本书。"),
 ('doglove', 'a', "The dog felt ___ for Kim.", 'love', ['bone', 'run'], "小狗很爱 Kim。"),
 ('hide', 'a', "Mo hid in ___.", 'fear', ['sing', 'jump'], "Mo 害怕地躲了起来。"),
 ('party', 'a', "Kim felt ___ at the party.", 'joy', ['cake', 'dance'], "Kim 在派对上感到很快乐。"),
 ('frog', 'a', "The frog jumped with ___.", 'joy', ['pond', 'swim'], "青蛙高兴得跳了起来。"),
 ('friends', 'd', "Kim and Mo have a long ___.", 'friendship', ['friendness', 'friendhood'], "Kim 和 Mo 是多年的好朋友。"),
 ('book', 'd', "Mo reads a book about ___.", 'childhood', ['childness', 'childship'], "Mo 在读一本关于童年的书。"),
 ('cat', 'd', "The cat showed ___ to Mo.", 'kindness', ['kindship', 'kindhood'], "小猫对 Mo 很友善。"),
 ('dark', 'd', "Mo is scared of the ___.", 'darkness', ['darkship', 'darkhood'], "Mo 害怕黑暗。"),
 ('smile', 'c', "Kim smiled with ___.", 'happiness', ['happyness', 'happyship'], "Kim 幸福地笑了。"),
 ('silly', 'c', "Mo's ___ made Kim laugh.", 'silliness', ['sillyness', 'sillyhood'], "Mo 的傻样逗得 Kim 哈哈大笑。"),
 ('lazy', 'c', "___ kept Mo on the sofa all day.", 'Laziness', ['Lazyness', 'Lazyhood'], "懒惰让 Mo 在沙发上躺了一整天。"),
 ('bird', 'c', "The bird sang with ___.", 'happiness', ['happyness', 'happyship'], "小鸟幸福地唱着歌。"),
]
VERB4 = {'run', 'jump', 'dance', 'swim', 'sing'}
GEN4 = {
 'i4': ('t', "Game four: Kim's Feelings Theater! Oh no, the Grumpy Cloud is raining on the show. Look at the picture on the stage, then pick the word that fits the sentence.", "游戏 4：Kim 的情绪小剧场！糟糕，坏脾气云在剧场上空下雨。先看舞台上的图片，再选出适合句子的词。"),
 'look4': ('t', "Look at the picture.", "看图片。"),
 'mo4': ('m', "Every right word sends the cloud a sunbeam. Let's make it smile!", "每选对一个词，就给云送去一道阳光。我们让它笑起来！"),
 'fin4': ('t', "Hooray! The Grumpy Cloud is gone, and Mo's garden is blooming!", "太棒了！坏脾气云不见了，Mo 的花园开满了花！"),
 'bag3': ('t', "You got a gift for Kim's party!", "你为 Kim 的派对拿到了一个礼物！"),
}
for k, v in GEN4.items():
    D['GEN'][k] = [k, v[1], v[2]]; L.append((k, v[0], v[1]))
D['G4'] = []; seen4 = set()
G3N = {}
for it3 in D['G3']:
    for v in it3['no'].values(): G3N[v[0]] = v
    if 'ny' in it3: G3N[it3['ny'][0]] = it3['ny']
def line(k, sp, en, zh):
    if k not in seen4: seen4.add(k); L.append((k, sp, en))
    return [k, en, zh]
NOUNZH = {'kindness': '善良', 'fear': '害怕', 'joy': '快乐', 'love': '爱', 'sadness': '难过', 'friendship': '友谊', 'darkness': '黑暗',
          'bone': '骨头', 'hat': '帽子', 'cake': '蛋糕', 'pond': '池塘'}
for (i, kd, sent, ans, wrong, zh) in G4:
    full = sent.replace('___', ans)
    spoken = sent.replace('___', '...')  # the voice never says "blank": a pause is added there (pad4.py)
    it = {'id': i, 'k': kd, 's': sent, 'ans': ans, 'opts': [ans] + wrong, 'zh': zh, 'full': full,
          'say': line('s4_' + i, 't', spoken, sent), 'no': {}}
    kindEn = {'b': "%s is a concrete noun. You can see and touch it." , 'a': "%s is an abstract noun. It is a feeling."}
    if kd == 'b': it['ok'] = line('k4_' + i, 't', "Yes! %s %s is a concrete noun. You can see and touch it." % (full, ans.capitalize()), "对！%s %s 是具体名词，看得见也摸得着。" % (full, ans))
    elif kd == 'a': it['ok'] = line('k4_' + i, 't', "Yes! %s %s is an abstract noun. It is a feeling." % (full, ans.capitalize()), "对！%s %s 是抽象名词，它是一种感觉。" % (full, ans))
    else: it['ok'] = line('k4_' + i, 't', "Yes! %s" % full, "对！%s" % full)
    for w in wrong:
        lw = w.lower()
        if kd == 'b':
            it['no'][w] = line('n4_b_' + lw, 't', "Oops! You can't touch %s. %s is an abstract noun. Here we need a thing you can see and touch." % (lw, lw.capitalize()),
                               "哎呀！%s 摸不着，它是抽象名词。这里需要一个看得见、摸得着的东西。" % lw)
        elif kd == 'a':
            if lw in VERB4:
                it['no'][w] = line('n4_v_' + lw, 't', "Oops! %s is a verb, an action word. Here we need a feeling." % lw.capitalize(), "哎呀！%s 是动词，表示动作。这里需要一种感觉。" % lw)
            else:
                it['no'][w] = line('n4_c_' + lw, 't', "Oops! %s is a concrete noun. You can see it. Here we need a feeling." % lw.capitalize(), "哎呀！%s 是具体名词，看得见。这里需要一种感觉。" % lw)
        else:
            stem = {'friend': 'friend', 'child': 'child', 'kind': 'kind', 'dark': 'dark', 'happy': 'happy', 'silly': 'silly', 'lazy': 'lazy'}
            base = [b for b in stem if lw.startswith(b)][0]
            if lw.startswith(base + 'ness') and base.endswith('y'): it['no'][w] = G3N['ny3_' + base]
            else: it['no'][w] = G3N['n3_%s_%s' % (base, lw[len(base):])]
    D['G4'].append(it)
json.dump(D, open('data.json', 'w'), ensure_ascii=False)
open('lines.txt', 'w').write('\n'.join('%s|%s|%s' % x for x in L) + '\n')
print(len(L), 'lines')
