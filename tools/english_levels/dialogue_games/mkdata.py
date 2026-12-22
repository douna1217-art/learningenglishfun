# Items and voice lines of the four Comic Studio games (commas and quotation marks in dialogue).
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': [], 'OWN': {}}; L = []; seen = {}
VO = {'Mo': 'm', 'Kim': 'a', 'Mia': 'a', 'Ben': 'v', 'the frog': 'v', 'the dog': 'v', 'the cat': 'a', 'the duck': 'm', 'the snowman': 'v'}
ZW = {'the frog': '青蛙', 'the dog': '小狗', 'the cat': '小猫', 'the duck': '小鸭', 'the snowman': '雪人'}; ZV = {'said': '说', 'asked': '问', 'shouted': '大喊'}
def line(k, sp, en, zh):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return [k, en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = line(k, sp, en, zh)
up = lambda t: t[0].upper() + t[1:]
def full(o, f=None, close=1):
    f = o['f'] if f is None else f; S = up(o['sp']); m = o['p']
    return '%s %s, “%s%s”' % (up(o['who']), o['vb'], S, m) if f else '“%s%s” %s %s.' % (S, ',' if m == '.' else m, o['vb'], o['who'])
def dlg(id, sp, p, vb, who, f, zh, place='park'):
    o = dict(id=id, sp=sp, p=p, vb=vb, who=who, f=f, place=place); w = ZW.get(who, who); o['zh'] = '%s%s：“%s”' % (w, ZV[vb], zh); o['full'] = full(o); return o
def voice(o, k, f=None): # the whole sentence in the voice of the one who talks; the page plays any part of it
    return line(k, VO[o['who']], full(o, f).replace('“', '').replace('”', ''), o['zh'])
# ---------- game 1: Catch the Voice ----------
def g1(*a):
    o = dlg(*a); T = o['full']; S = up(o['sp']); m = o['p']
    o.update(tag='q', q='Which one is right?', ans=T, voc=voice(o, 'v1_' + o['id'])[0])
    o['opts'] = [T, ('“%s %s, %s%s”' % (up(o['who']), o['vb'], S, m)) if o['f'] else '“%s%s %s %s.”' % (S, ',' if m == '.' else m, o['vb'], o['who'])]; D['G1'].append(o)
g1('hun', 'I am hungry', '.', 'said', 'Mo', 0, '我饿了。', 'room'); g1('fly', 'I can jump high', '.', 'said', 'the frog', 0, '我能跳得很高。'); g1('kite', 'Look at my kite', '!', 'shouted', 'Kim', 0, '看我的风筝！'); g1('cold', 'The water is cold', '.', 'said', 'Ben', 0, '水很凉。')
g1('ball', 'This is my ball', '.', 'said', 'the dog', 1, '这是我的球。'); g1('tired', 'I am sleepy', '.', 'said', 'the cat', 1, '我困了。', 'room'); g1('sing', 'We can sing', '.', 'said', 'Mia', 1, '我们会唱歌。'); g1('rain', 'I love rain', '!', 'shouted', 'the duck', 1, '我最爱下雨！')
# ---------- game 2: Flip It. f = how the sentence stands after the flip ----------
def g2(*a):
    o = dlg(*a); T = o['full']; S = up(o['sp']); m = o['p']; o.update(tag='c', q='Which one is right?', ans=T, old=full(o, 1 - o['f']), voc=voice(o, 'v2_' + o['id'])[0])
    o['opts'] = [T, ('%s %s “%s%s”' % (up(o['who']), o['vb'], S, m)) if o['f'] else ('“%s.” %s %s.' % (S, up(o['vb']), o['who']) if m == '.' else '“%s%s,” %s %s.' % (S, m, o['vb'], o['who']))]; D['G2'].append(o)
g2('boat', 'We need a boat', '.', 'said', 'Ben', 1, '我们需要一条船。'); g2('milk', 'The milk is gone', '.', 'said', 'the cat', 1, '牛奶没了。', 'room'); g2('help', 'Please help me', '!', 'shouted', 'Mo', 1, '请帮帮我！'); g2('door', 'Who is at the door', '?', 'asked', 'Kim', 1, '谁在门口？', 'room')
g2('cake', 'The cake is ready', '.', 'said', 'Mia', 0, '蛋糕做好了。', 'room'); g2('nap', 'My bed is soft', '.', 'said', 'the dog', 0, '我的床很软。', 'room'); g2('moon', 'The moon is big', '.', 'said', 'the frog', 0, '月亮真大。', 'night'); g2('hat', 'Where is my hat', '?', 'asked', 'Ben', 0, '我的帽子在哪里？'); g2('fish', 'Look at the fish', '!', 'shouted', 'Kim', 0, '快看那条鱼！', 'pool')
# ---------- game 3: Mark Slingshot. at: in = end of the speech, tag = after the talking word, end = end of the sentence ----------
def g3(id, sp, p, vb, who, f, zh, at, place='park'):
    o = dlg(id, sp, p, vb, who, f, zh, place); an = {'in': ',' if (not f and p == '.') else p, 'tag': ',', 'end': '.'}[at]; o.update(at=at, mk=an, tag='p' if an in '?!' else 'c', voc=voice(o, 'v3_' + id)[0]); T = o['full']
    n = T.index(',') if at == 'tag' else (T.rindex('”') - 1) if at == 'in' else len(T) - 1; o['s'] = T[:n] + '___' + T[n + 1:]; o['q'] = 'Which mark goes here? ' + o['s']; o['opts'] = [',', '.', '?', '!']; o['ans'] = an; assert T[n] == an; D['G3'].append(o)
g3('tea', 'The soup is hot', '.', 'said', 'Mia', 0, '汤很烫。', 'in', 'room'); g3('bus', 'The bus is here', '.', 'said', 'Mo', 0, '公共汽车来了。', 'in'); g3('book', 'I like this book', '.', 'said', 'Ben', 0, '我喜欢这本书。', 'in', 'room')
g3('leaf', 'My house is green', '.', 'said', 'the frog', 1, '我的房子是绿色的。', 'tag'); g3('snow', 'I am made of snow', '.', 'said', 'the snowman', 1, '我是雪做的。', 'tag', 'snow')
g3('bone', 'Where is my bone', '?', 'asked', 'the dog', 0, '我的骨头在哪里？', 'in'); g3('time', 'What time is it', '?', 'asked', 'Kim', 0, '几点了？', 'in', 'room'); g3('play', 'Can I play', '?', 'asked', 'the cat', 1, '我可以玩吗？', 'in')
g3('win', 'I won the game', '!', 'shouted', 'Ben', 0, '我赢了！', 'in'); g3('stop', 'Stop that bird', '!', 'shouted', 'the duck', 0, '拦住那只鸟！', 'in')
g3('sun', 'The sun is up', '.', 'said', 'Kim', 0, '太阳出来了。', 'end'); g3('nice', 'You are kind', '.', 'said', 'Mia', 0, '你真好。', 'end')
# ---------- game 4: Joke Theatre. err = the one mistake in the first sentence; b = the punch line ----------
def g4(id, a, err, b, zh2=None):
    o = dlg(id + '_a', *a); u = dlg(id + '_b', *b); o.update(id=id, err=err, b=u, tag={'tag': 'c', 'in': 'c', 'out': 'c', 'dbl': 'p', 'cap': 'l', 'said': 'l'}[err], q='Which one is right?', voc=voice(o, 'v4_' + id)[0]); u['voc'] = voice(u, 'b4_' + id)[0]
    T = o['full']; S = up(o['sp']); m = o['p']; W = {'tag': T.replace(', “', ' “'), 'cap': T.replace('“' + S[0], '“' + S[0].lower()), 'dbl': T.replace(m + '”', m + ',”'), 'said': T.replace('” ' + o['vb'], '” ' + up(o['vb'])), 'in': T.replace(',”', '.”'), 'out': T.replace(',”', '”,')}[err]; assert W != T
    o['wrong'] = W; o['ans'] = T; o['opts'] = [T, W]; D['G4'].append(o)
g4('soup', ('There is a fly in my soup', '.', 'said', 'the frog', 1, '我的汤里有一只苍蝇。', 'room'), 'tag', ('Can I have one more', '?', 'asked', 'the frog', 0, '能再来一只吗？', 'room'))
g4('clock', ('Why are you on the clock', '?', 'asked', 'Ben', 0, '你为什么坐在钟上？', 'room'), 'cap', ('I want to be on time', '!', 'said', 'Mo', 0, '我想要准时呀！', 'room'))
g4('cake', ('Why is my cake so small', '?', 'asked', 'Kim', 0, '我的蛋糕怎么这么小？', 'room'), 'dbl', ('It was big before lunch', '.', 'said', 'the dog', 0, '午饭前它很大。', 'room'))
g4('comp', ('Do you like my computer', '?', 'asked', 'Mia', 0, '你喜欢我的电脑吗？', 'room'), 'said', ('Yes, it has a mouse', '.', 'said', 'the cat', 0, '喜欢，它有一只“鼠”。', 'room'))
g4('wet', ('You need an umbrella', '.', 'said', 'Ben', 0, '你需要一把伞。', 'rain'), 'in', ('I need more rain', '!', 'said', 'the duck', 0, '我需要更多的雨！', 'rain'))
g4('bed', ('Are you asleep', '?', 'asked', 'Mia', 0, '你睡着了吗？', 'night'), 'dbl', ('Yes, I am', '.', 'said', 'Ben', 0, '睡着了。', 'night'))
g4('ice', ('Why are you in the fridge', '?', 'asked', 'Kim', 0, '你为什么在冰箱里？', 'room'), 'cap', ('It is my summer house', '.', 'said', 'the snowman', 0, '这是我的避暑小屋。', 'room'))
g4('hide', ('You cannot see me', '.', 'said', 'Mo', 0, '你看不见我。', 'park'), 'out', ('I can see your ears', '!', 'said', 'the dog', 0, '我看见你的耳朵了！', 'park'))
# ---------- the child's own cartoon ----------
for w, h in (('frog', 'the frog'), ('dog', 'the dog'), ('mo', 'Mo')):
    for k, sp, p, vb, zh in (('fly', 'I can fly', '!', 'shouted', '我会飞！'), ('cake', 'Where is my cake', '?', 'asked', '我的蛋糕在哪里？'), ('pizza', 'I like pizza', '.', 'said', '我喜欢披萨。')):
        o = dlg(w + k, sp, p, vb, h, 0, zh); o['voc'] = voice(o, 'own_' + w + k)[0]; D['OWN'][w + k] = o
# ---------- explanations ----------
gen('w_more', 't', 'Oops! That is too much. Hold only the words that somebody says!', '哎呀，抱多了！只抱住说出来的话！'); gen('w_less', 't', 'Some words are still outside. Hold every word that somebody says!', '还有话在外面！把说出来的话全部抱住！'); gen('w_both', 't', 'Listen again! Which words does somebody really say?', '再想一想，哪些才是说出来的话？')
gen('c_tag', 't', 'These words tell us who is talking. The speech comes next. Put a comma here!', '这几个词告诉我们谁在说话，后面才是说的话。这里要加逗号！')
gen('c_in', 't', 'The sentence is not finished. Use a comma, inside the quotation marks!', '整句话还没完，这里用逗号，放在引号里面！')
gen('c_end', 't', 'The sentence is finished. Use a period here!', '整句话说完了，这里用句号！')
gen('c_cap', 't', 'The first word that somebody says starts with a big letter!', '说出来的话，第一个词的首字母要大写！')
gen('c_low', 't', 'It is still the same sentence. This word starts with a small letter!', '还是同一句话，这个词的首字母要小写！')
gen('c_dbl', 't', 'There is a question mark already. It does not need a comma!', '已经有问号了，不用再加逗号！')
gen('c_ask', 't', 'Listen! Somebody is asking. We need a question mark!', '听，有人在提问，要用问号！'); gen('c_loud', 't', 'Listen! Somebody is shouting. We need an exclamation mark!', '听，有人在大喊，要用感叹号！')
gen('n_ask', 't', 'Nobody is asking a question here. Try another one!', '这里没有人在提问，换一个试试！'); gen('n_loud', 't', 'Nobody is shouting here. Try another one!', '这里没有人在大喊，换一个试试！')
gen('y_twin', 't', 'The quotation marks hold the speech. That is right! Look again.', '引号正好抱住说出来的话，这里没有错，再找一找。')
gen('y_mark', 't', 'This mark is right! Look again.', '这个标点是对的，再找一找。'); gen('y_word', 't', 'This word is fine! Look again.', '这个词没有问题，再找一找。')
gen('ok1', 't', 'Perfect! The voice is free! Turn the dial!', '太棒了！声音放出来了！转一转旋钮！'); gen('ok2', 't', 'What a flip! Every mark is in its place!', '跟头翻得真漂亮！标点都放对了！'); gen('ok3', 't', 'Bullseye! That is the right mark!', '正中靶心！标点对了！'); gen('ok4', 't', 'You fixed it! Now watch the joke!', '改好啦！看笑话吧！')
gen('i1', 't', 'The Mute Monster ate all the voices! Stretch the Quote Twins. Hold the words that somebody says!', '静音小怪把声音都吃掉了！拉开引号双胞胎，抱住说出来的话！')
gen('i2', 't', 'Let us flip a sentence! Drag the talking words to the other side. Then fix the marks and letters!', '来给句子翻个跟头！把“谁在说”拖到另一边，再把标点和大小写改对！')
gen('i3', 't', 'Slingshot time! Listen to the voice. Then shoot the right mark!', '弹弓时间！听一听语气，再把对的标点射出去！')
gen('i4', 't', 'Welcome to the Joke Theatre! Each joke has one mistake. Tap it, and see the show!', '欢迎来到笑话剧场！每个笑话有一处写错了，点一下它，就能看表演！')
gen('mo1', 'm', 'Who took my voice?', '谁拿走了我的声音？'); gen('mo2', 'm', 'Watch me flip!', '看我翻跟头！'); gen('mo3', 'm', 'Ready, aim, shoot!', '准备，瞄准，发射！'); gen('mo4', 'm', 'I love jokes!', '我最爱笑话！')
gen('bag0', 't', 'Now make your own cartoon! Who is the star?', '来做你自己的动画片！谁是主角？'); gen('bag1', 't', 'Where are we?', '故事发生在哪里？'); gen('bag2', 't', 'What does your star say?', '主角说什么话？'); gen('bag3', 't', 'Pick a voice!', '选一个声音！')
gen('own', 't', 'This is your cartoon! Hold the words that your star says!', '这是你的动画片！抱住主角说的话！'); gen('own2', 't', 'Now shoot the last mark!', '把最后一个标点射出去！')
gen('act', 't', 'Everything is right! Tap the board, and say Action!', '全对了！点一下场记板，开拍！')
gen('fin4', 't', 'The Mute Monster is full of music! It is show time! Tap your friends, and tap the monster!', '静音小怪肚子里全是音乐！演出开始！点一点朋友，再点一点小怪！')
gen('done', 't', 'Great job, director! You can make anybody talk now!', '导演，真棒！现在你能让谁都开口说话啦！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it; print(g, it['id'], it.get('s') or it['opts'])
