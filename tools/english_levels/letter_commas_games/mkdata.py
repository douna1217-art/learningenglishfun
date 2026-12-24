# Items and voice lines of the four games of "The Writer with No Hands" (commas in letters, Grade 2, L.2.2.b).
# The games only practise: a short task, no rule before the child has tried, one sentence after a mistake, nothing to read after a right answer.
import json, re
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def say(k, en, zh, sp='t'): return [line(k, sp, en), en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = say(k, en, zh, sp)
def ex(k, en, zh): D['X'][k] = say('x_' + k, en, zh)
last = lambda s: s.split()[-1]; first = lambda s: s.split()[0]
def two(l):  # the question for the review cards: both commas
    A = 'after %s and after %s' % (last(l['g']), last(l['c'])); w = first(l['c']) if ' ' in l['c'] else last(l['b']).strip('!.')
    return dict(q='%s ☐ %s %s ☐ %s  Where do the two commas go?' % (l['g'], l['b'], l['c'], l['n']) if False else 'A letter: “%s / %s / %s / %s”. Where do the two commas go?' % (l['g'], l['b'], l['c'], l['n']), ans=A, opts=[A, 'after %s and after %s' % (first(l['g']), w), 'after %s and after %s' % (last(l['g']), l['n'])], vt='Put a comma after the greeting (%s,) and a comma after the closing (%s,).' % (l['g'], l['c']))
def let(id, g, b, c, n, zh, sp='t', **kw):
    if 'r' in kw: kw['rt'] = seen[kw['r']]
    l = dict(id=id, g=g, b=b, c=c, n=n, zh=zh, p=line('p_' + id, sp, '%s, %s %s, %s.' % (g, b, c, n)), **kw); l.update(two(l)); return l
# ---------- the places where a comma may fall ----------
ex('g0', 'The words of the greeting stay together. The comma comes after the last word.', '称呼里的词要连在一起，逗号放在最后一个词的后面。')
ex('b', 'This is the body. It already has an end mark.', '这是正文，它已经有句末标点了。')
ex('c0', 'The words of the closing stay together. The comma comes after the last word.', '结尾敬语里的词要连在一起，逗号放在最后一个词的后面。')
ex('n', 'The name comes last in a letter. No comma comes after it.', '名字在信的最后，后面不用逗号。')
# ---------- game 1: Seagull Drop. Five letters; the reader does what the letter says ----------
D['G1'] = [let('mo', 'Dear Mo', 'Come and swim!', 'Your friend', 'Kim', '亲爱的 Mo：快来游泳！你的朋友 Kim', r=line('r_mo', 'm', 'Splash! The water is great!'), rz='扑通！水里真舒服！'),
    let('gma', 'Dear Grandma', 'Please bake a cake!', 'Love', 'Mo', '亲爱的奶奶：请烤一个蛋糕！爱你的 Mo', r=line('r_gma', 'g', 'Here is your cake!'), rz='你的蛋糕来啦！'),
    let('bolt', 'Hi Bolt', 'Fly your kite!', 'Your friend', 'Kim', '嗨，Bolt：来放风筝吧！你的朋友 Kim', r=line('r_bolt', 't', 'Look! My kite is flying!'), rz='看！我的风筝飞起来了！'),
    let('bear', 'Hi Bear', 'Play your drum!', 'Yours truly', 'Mo', '嗨，小熊：来敲鼓吧！你真诚的 Mo', r=line('r_bear', 'v', 'Boom, boom, boom!'), rz='咚，咚，咚！'),
    let('crab', 'Dear Crab', 'Come and dance!', 'Sincerely', 'Mo', '亲爱的螃蟹：来跳舞吧！真诚的 Mo', r=line('r_crab', 'k', 'Yes! Dance with me!'), rz='好呀！和我一起跳舞吧！')]
# ---------- game 2: Letter Raft ----------
A = let('ra', 'Dear Ben', 'I see an island!', 'Your friend', 'Mo', '亲爱的 Ben：我看到一座小岛！你的朋友 Mo'); B = let('rb', 'Dear Grandma', 'I see a star!', 'Love', 'Mo', '亲爱的奶奶：我看到一颗星星！爱你的 Mo')
ex('og', 'A letter begins with the greeting. The greeting says hello.', '信的开头是称呼，用来打招呼。'); ex('ob', 'After the greeting comes the body. The body is the message.', '称呼后面是正文，也就是你想说的话。')
ex('oc', 'After the body comes the closing. The closing says goodbye.', '正文后面是结尾敬语，用来告别。'); ex('on', 'The name comes last. It tells who wrote the letter.', '名字放在最后，告诉别人信是谁写的。')
ex('mg', 'This is a greeting. It says hello. Now we need the closing.', '这是称呼，用来打招呼。现在缺的是结尾敬语。'); ex('mb', 'This is a message for the body. Now we need the closing.', '这是正文里的话。现在缺的是结尾敬语。')
oq = lambda l: dict(q='You build a letter. What comes right after the body “%s”?' % l['b'], ans='the closing: %s' % l['c'], opts=['the closing: %s' % l['c'], 'the greeting: %s' % l['g'], 'the name: %s' % l['n']], vt='A letter has a greeting, a body, a closing and a name, in this order.')
def g2(id, k, l, **kw): d = dict(l); d.update(id=id, k=k, **kw); D['G2'].append(d)
g2('oa', 'ord', A, **oq(A)); g2('ka', 'knot', A)
M = dict(A); M['c'] = 'Yours truly'; M['p'] = line('p_ma', 't', 'Dear Ben, I see an island! Yours truly, Mo.'); M['zh'] = '亲爱的 Ben：我看到一座小岛！你真诚的 Mo'
g2('ma', 'miss', M, o=[['c', 'Yours truly'], ['g', 'Hi Kim'], ['b', 'The sea is big!']], q='“Dear Ben, I see an island! ... Mo.” Which one is the closing?', ans='Yours truly', opts=['Yours truly', 'Hi Kim', 'The sea is big!'], vt='The closing says goodbye: Yours truly.', p0=[line('p_m1', 't', 'Dear Ben, I see an island!'), line('p_m2', 't', 'Mo.')])
g2('ob', 'ord', B, **oq(B)); g2('kb', 'knot', B)
for l in (A, B):  # what is already on the raft is read again
    i = l['id']; line('o1_' + i, 't', l['g'] + '.'); line('o2_' + i, 't', '%s, %s' % (l['g'], l['b'])); line('o3_' + i, 't', '%s, %s %s.' % (l['g'], l['b'], l['c']))
# ---------- game 3: Take a Breath! A deep voice in the sea reads without stopping ----------
def g3(id, g, b, c, zh):
    l = dict(id=id, g=g, b=b, c=c, n='?', zh=zh); l.update(two(dict(l, n='Name'))); l['k'] = {k: line('b_%s_%s' % (id, k), 'w', t) for k, t in dict(g=g + ',', b=b, c=c + ',').items()}; l['k']['n'] = line('b_n', 'w', 'Bloop, bloop.'); l['q'] = l['q'].replace(' / Name', ''); l['opts'][2] = l['opts'][2].replace('after Name', 'after ' + last(b).strip('!')); assert len(set(l['opts'])) == 3, l['opts']; D['G3'].append(l)
g3('kim', 'Dear Kim', 'I like your light!', 'Your friend', '亲爱的 Kim：我喜欢你的灯！你的朋友'); g3('mo', 'Dear Mo', 'I sing at night!', 'Sincerely', '亲爱的 Mo：我晚上会唱歌！真诚的'); g3('bolt', 'Hi Bolt', 'I live far away!', 'Your friend', '嗨，Bolt：我住得很远！你的朋友'); g3('gma', 'Dear Grandma', 'I see your garden!', 'Yours truly', '亲爱的奶奶：我看得到你的花园！你真诚的')
ex('eg', 'Too soon! Finish the whole greeting first. Then breathe.', '太早了！先读完整个称呼，再换气。'); ex('eb', 'Too soon! Finish the body first.', '太早了！先把正文读完。'); ex('ec', 'Too soon! Finish the whole closing first. Then breathe.', '太早了！先读完整个结尾敬语，再换气。')
ex('ng', 'No air! Take a breath after the greeting. The comma goes there.', '没气了！称呼后面要换口气，逗号就在那里。'); ex('nc', 'No air! Take a breath after the closing. The comma goes there.', '没气了！结尾敬语后面要换口气，逗号就在那里。')
# ---------- game 4: My Bottle. The child writes a letter to the secret writer ----------
D['OWN'] = dict(g={'Dear Friend': '亲爱的朋友', 'Hi Friend': '嗨，朋友', 'Hello Friend': '你好，朋友'}, b={'Bring a drum!': '带一面鼓来！', 'Bring a cake!': '带一个蛋糕来！', 'Bring a kite!': '带一只风筝来！'}, c={'Your friend': '你的朋友', 'Love': '爱你的', 'Yours truly': '你真诚的'}, s=['star', 'shell', 'heart'])
for i, g in enumerate(D['OWN']['g']): line('w_g%d' % i, 't', g + '.')
for i, g in enumerate(D['OWN']['b']): line('w_b%d' % i, 't', 'Come to my party! ' + g)
for i, g in enumerate(D['OWN']['c']): line('w_c%d' % i, 't', g + '.')
D['G4'] = [dict(id='g', q='You write “Dear Friend”. What comes next?', ans='a comma', opts=['a comma', 'nothing', 'your name'], vt='Dear Friend is a greeting. A comma comes after the greeting.'), dict(id='b', q='Which one belongs in the body of a letter?', ans='Come to my party!', opts=['Come to my party!', 'Dear Friend,', 'Your friend,'], vt='The body is the message.'),
    dict(id='c', q='You write “Your friend” at the end of a letter. What comes next?', ans='a comma', opts=['a comma', 'nothing', 'a question mark'], vt='Your friend is a closing. A comma comes after the closing.'), dict(id='s', q='You sign your name at the end of a letter. What comes after it?', ans='nothing', opts=['nothing', 'a comma', 'the greeting'], vt='The name comes last. No comma comes after it.')]
ex('wg', 'This is the greeting. It needs a comma.', '这是称呼，后面要加逗号。'); ex('wc', 'This is the closing. It needs a comma.', '这是结尾敬语，后面要加逗号。'); ex('ws', 'This is your name. The letter ends here, so it needs no comma.', '这是你的名字，信到这里就结束了，不用逗号。')
# ---------- the story ----------
gen('seat', 't', 'Somebody writes letters to the lighthouse. But the name is always washed away! Who is it? The octopus or the whale?', '有人给灯塔写信，可名字总是被海水冲掉！是谁呢？是章鱼，还是鲸鱼？')
gen('gs_oct', 't', 'The octopus? We will see!', '是章鱼吗？等着瞧！'); gen('gs_wha', 't', 'The whale? We will see!', '是鲸鱼吗？等着瞧！')
gen('i1', 't', 'The wind blew the commas away! Fly the gull and drop them where they belong!', '风把逗号吹跑了！驾驶海鸥，把逗号投回正确的位置！')
gen('i2', 't', 'Mo wants to look for the writer. Build a letter raft, from top to bottom!', 'Mo 想去找写信人。从上到下，拼一只信件木筏！'); gen('i2k', 't', 'The commas hold the raft together. Tie the two commas!', '逗号能把木筏绑紧。把两个逗号绑上去！'); gen('i2m', 't', 'A big wave took a plank! Which one fits?', '大浪卷走了一块木板！哪一块合适？'); gen('i2n', 't', 'What comes next?', '接下来是什么？'); gen('sail', 'm', 'Wheee!', '哇——！')
gen('i3', 't', 'Listen! Somebody in the sea is reading, but forgets to breathe! Tap at the right time!', '听！海里有人在读信，可是忘了换气！在正确的时候点一下！')
gen('i4g', 't', 'Now write your own letter to the secret writer! Choose a greeting!', '现在给神秘的写信人写一封信！选一个称呼！'); gen('i4b', 't', 'What should your guest bring?', '你想请客人带什么来？'); gen('i4c', 't', 'Choose a closing!', '选一个结尾敬语！'); gen('i4s', 't', 'Sign with a picture!', '用一个图案签名！'); gen('dec', 't', 'Comma or no comma?', '要不要加逗号？')
gen('fly', 't', 'Your letter is ready! Tap the bottle and send it!', '信写好了！点一点瓶子，把它寄出去！'); gen('bye', 't', 'Goodbye, little bottle!', '再见，小瓶子！')
gen('c1', 't', 'A new letter! It has a giant wet mark. What is as big as this? Try all three!', '又来一封信！上面有一个巨大的湿印子。什么东西有这么大？三个都试一试！'); gen('c1b', 't', 'The mark is bigger than a boat!', '这个印子比船还大！')
gen('c2', 'm', 'Help! The raft is sinking! Tap, tap, tap!', '救命！木筏要沉了！快点，快点！'); gen('c2b', 't', 'Something very big pushed the raft up! And look: black ink!', '有个很大的东西把木筏托起来了！看，还有黑色的墨水！')
gen('c3', 't', 'Say hello to the reader! Tap the bubbles!', '跟读信的人打个招呼！点一点泡泡！'); gen('c3b', 't', 'Wow! The water jet is as high as the lighthouse!', '哇！水柱和灯塔一样高！')
gen('m1', 't', 'The bottle is back! Tap it!', '瓶子回来了！点一点！'); gen('c4', 'w', 'Dear Friend, I am very big. May I come? Your friend.', '亲爱的朋友：我个子很大，可以来吗？你的朋友')
gen('end', 't', 'Somebody is out there! Tap the lights in the water, and turn the lamp!', '那边有人！点一点水里的亮光，转动灯塔的灯！'); gen('e1', 't', 'A giant eye!', '一只巨大的眼睛！'); gen('e2', 't', 'A giant tail!', '一条巨大的尾巴！'); gen('e3', 't', 'It is a big blue whale!', '是一头大蓝鲸！'); gen('e3w', 'w', 'Hello! I live far away, so I write letters to find friends.', '你们好！我住得很远，所以写信交朋友。')
gen('e4', 't', 'But a whale has no hands! Who holds the pen? Tap the bubbles!', '可是鲸鱼没有手呀！那是谁拿的笔呢？点一点泡泡！'); gen('e5', 'k2', 'Me! The whale tells me the words, and I write them. I have eight arms and my own ink!', '是我！鲸鱼说，我来写。我有八条腕足，还有自己的墨水！')
gen('yoct', 't', 'You said the octopus. The octopus holds the pen. You were right!', '你猜的是章鱼。拿笔的就是章鱼，你猜对了！'); gen('ywha', 't', 'You said the whale. The letters come from the whale. You were right!', '你猜的是鲸鱼。信就是鲸鱼的，你猜对了！')
gen('gd', 'w', 'And here is your drum! It is as big as I am!', '这是你要的鼓！跟我一样大！'); gen('gc', 'w', 'And here is your cake! It is as big as I am!', '这是你要的蛋糕！跟我一样大！'); gen('gk', 'w', 'And here is your kite! It is as big as I am!', '这是你要的风筝！跟我一样大！')
for G, t in (('G1', 'a'), ('G2', 'b'), ('G3', 'c'), ('G4', 'd')):
    for it in D[G]: it['tag'] = t
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(l) for l in L) + '\n'); print(len(L), 'lines')
for G in ('G1', 'G2', 'G3', 'G4'):
    for it in D[G]: assert it['ans'] in it['opts'] and len(set(it['opts'])) == 3; print(G, it['id'], '|', it['q'], '|', it['opts'])
