# Items and voice lines of the four games of "Who Ate the Words?" (choose an adjective or an adverb, Grade 2).
import json, re
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def say(k, en, zh, sp='t'): return [line(k, sp, en), en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = say(k, en, zh, sp)
up = lambda t: t[0].upper() + t[1:]
def pieces(s): return re.findall(r'___|[^\s.!]+|[.!]', s)
def item(G, id, s, ans, o, target, kind, zh, tag, pic=None, **kw):
    """s: sentence with ___; ans the right word, o the other one; target: the described word; kind n (a noun), b (a noun, after is), v (an action)"""
    full = s.replace('___', ans); voc = s.replace('___', '...').replace('.... ', '... '); W = pieces(s); ad = kind != 'v'; P = [[w if w != '___' else '', 'gap' if w == '___' else ''] for w in W]
    who = target if not ad else ''; the = kw.get('the', 'the ' + target); subj = kw.get('subj', ''); base = kw.get('base', '')
    if kind == 'n': x = ('%s describes an action. Here we describe the noun, %s.' % (up(o), target), '%s 描述动作。这里要描述的是名词 %s。' % (o, target)); v = ('What kind of %s? %s! %s' % (target, up(ans), full), '%s 是形容词，描述名词 %s。' % (ans, target))
    if kind == 'b': x = ('%s describes an action. Here we tell what %s is like.' % (up(o), the), '%s 描述动作。这里说的是 %s 是什么样的。' % (o, target)); v = ('What is %s like? %s! %s' % (the, up(ans), full), 'is 后面说 %s 是什么样的，用形容词 %s。' % (target, ans))
    if kind == 'v': x = ('%s describes a noun. Here we tell how %s %s.' % (up(o), subj, target), '%s 描述名词。这里要说明动作 %s 是怎样做的。' % (o, target)); v = ('How does %s %s? %s! %s' % (subj, base, up(ans), full), '%s 是副词，说明动作 %s 是怎样做的。' % (ans, target))
    it = dict(id=id, P=P, s=full, ans=ans, o=o, tg=target, k=kind, zh=zh, tag=tag, pic=pic or id, q=s, opts=[ans, o], p=line('p_' + id, 't', voc), x=say('x_%s_%s' % (id, o), x[0], x[1]), v=line('v_' + id, 't', v[0]), vz=v[1], vt=v[0]); it.update(kw.get('extra', {}))
    if G: D[G].append(it)
    return it
# ---------- game 1: On Air! Put the right word disc on the player ----------
item('G1', 'turtle1', 'The ___ turtle walks home.', 'slow', 'slowly', 'turtle', 'n', '慢吞吞的乌龟走回家。', 'a', 'turtle', extra=dict(fly='walks'))
item('G1', 'lion1', 'The ___ lion roars.', 'loud', 'loudly', 'lion', 'n', '嗓门大的狮子在吼叫。', 'a', 'lion', extra=dict(fly='roars'))
item('G1', 'dog1', 'The ___ dog jumps.', 'brave', 'bravely', 'dog', 'n', '勇敢的狗跳了起来。', 'a', 'dogjump', extra=dict(fly='jumps'))
item('G1', 'cat1', 'The ___ cat runs home.', 'quick', 'quickly', 'cat', 'n', '动作快的猫跑回家。', 'a', 'cat', extra=dict(fly='runs'))
item('G1', 'turtle2', 'The turtle walks ___.', 'slowly', 'slow', 'walks', 'v', '乌龟慢慢地走。', 'a', 'turtle', subj='the turtle', base='walk', extra=dict(fly='turtle'))
item('G1', 'lion2', 'The lion roars ___.', 'loudly', 'loud', 'roars', 'v', '狮子大声地吼叫。', 'a', 'lion', subj='the lion', base='roar', extra=dict(fly='lion'))
item('G1', 'dog2', 'The dog swims ___.', 'bravely', 'brave', 'swims', 'v', '狗勇敢地游泳。', 'a', 'dogswim', subj='the dog', base='swim', extra=dict(fly='dog'))
item('G1', 'cat2', 'The cat runs ___.', 'quickly', 'quick', 'runs', 'v', '猫很快地跑。', 'a', 'cat', subj='the cat', base='run', extra=dict(fly='cat'))
# ---------- game 2: Snap On -ly. Does the word need the suffix? ----------
def g2(id, s, b, ly, target, kind, zh, pic, **kw): kw['extra'] = dict(b=b, ly=ly); item('G2', id, s, b + 'ly' if ly else b, b if ly else b + 'ly', target, kind, zh, 'b', pic, **kw)
g2('ben', 'Ben talks ___.', 'loud', 1, 'talks', 'v', 'Ben 大声地说话。', 'ben', subj='Ben', base='talk')
g2('drum', 'The drum is ___.', 'loud', 0, 'drum', 'b', '这面鼓很响。', 'drum')
g2('kim', 'Kim writes ___.', 'neat', 1, 'writes', 'v', 'Kim 写字很工整。', 'kim', subj='Kim', base='write')
g2('room', 'The room is ___.', 'neat', 0, 'room', 'b', '房间很整洁。', 'room')
g2('mo', 'Mo walks ___.', 'quiet', 1, 'walks', 'v', 'Mo 轻轻地走。', 'mo', subj='Mo', base='walk')
g2('dogb', 'This is a ___ dog.', 'brave', 0, 'dog', 'n', '这是一只勇敢的狗。', 'dogjump')
# ---------- game 3: Goat Chase. One word, two script pages: which page needs it? ----------
def g3(id, w, a, b, zh, ZA, ZB):
    """a: (sentence, target, pic, the) is-page; b: (sentence, target, pic, subj, base) action page"""
    ly = w.endswith('ly'); base = w[:-2] if ly else w
    A = item(None, 'g3a_' + id, a[0], base, base + 'ly', a[1], 'b', ZA, 'c', a[2], the=a[3]) ; B = item(None, 'g3b_' + id, b[0], base + 'ly', base, b[1], 'v', ZB, 'c', b[2], subj=b[3], base=b[4])
    R, N = (B, A) if ly else (A, B); f = lambda t: re.sub(r' ?___', ' ...', t).replace('....', '...')
    slim = lambda q: {k: q[k] for k in ('P', 's', 'tg', 'k', 'zh', 'pic', 'ans')}
    D['G3'].append(dict(id=id, w=w, k='adv' if ly else 'adj', A=slim(A), B=slim(B), R=1 if ly else 0, s=R['s'], zh=R['zh'], ans=w, tag='c', p=line('p3_' + id, 't', '%s ... ? Or ... %s ... ?' % (f(a[0]).rstrip('.').strip(), f(b[0]).rstrip('.').strip())), p2=line('w3_' + w, 't', 'Which page needs the word %s?' % w), x=N['x'], v=R['v'], vz=R['vz'], vt=R['vt'], q=R['q'], opts=[R['ans'], R['o']]))
g3('turtle', 'slow', ('The turtle is ___.', 'turtle', 'turtle', 'the turtle'), ('The turtle walks ___.', 'walks', 'turtle', 'the turtle', 'walk'), '', '乌龟是慢吞吞的。', '乌龟慢慢地走。')
g3('lion', 'loudly', ('The lion is ___.', 'lion', 'lion', 'the lion'), ('The lion roars ___.', 'roars', 'lion', 'the lion', 'roar'), '', '狮子的嗓门很大。', '狮子大声地吼叫。')
g3('dog', 'brave', ('The dog is ___.', 'dog', 'dogjump', 'the dog'), ('The dog swims ___.', 'swims', 'dogswim', 'the dog', 'swim'), '', '这只狗很勇敢。', '狗勇敢地游泳。')
g3('cat', 'quickly', ('The cat is ___.', 'cat', 'cat', 'the cat'), ('The cat runs ___.', 'runs', 'cat', 'the cat', 'run'), '', '这只猫动作很快。', '猫很快地跑。')
g3('kim', 'neatly', ('The room is ___.', 'room', 'room', 'the room'), ('Kim writes ___.', 'writes', 'kim', 'Kim', 'write'), '', '房间很整洁。', 'Kim 写字很工整。')
g3('mo', 'quiet', ('The bunny is ___.', 'bunny', 'bunny', 'the bunny'), ('Mo walks ___.', 'walks', 'mo', 'Mo', 'walk'), '', '兔子很安静。', 'Mo 轻轻地走。')
# only the lines that can be heard
used = lambda k: any(k in json.dumps(D[g]) for g in ('G1', 'G2', 'G3'))
# ---------- game 4: Talent Night. good or well? ----------
def g4(id, s, ans, target, kind, zh, pic, **kw): item('G4', id, s, ans, 'well' if ans == 'good' else 'good', target, kind, zh, 'd', pic, **kw)
g4('song', 'This is a ___ song.', 'good', 'song', 'n', '这是一首好听的歌。', 'frogsing')
g4('mia', 'Mia sings ___.', 'well', 'sings', 'v', 'Mia 唱得很好。', 'mia', subj='Mia', base='sing')
g4('dancer', 'The lion is a ___ dancer.', 'good', 'dancer', 'n', '狮子是一位好舞者。', 'liondance')
g4('bear', 'The bear dances ___.', 'well', 'dances', 'v', '熊跳舞跳得很好。', 'beardance', subj='the bear', base='dance')
g4('singer', 'Mia is a ___ singer.', 'good', 'singer', 'n', 'Mia 是一位好歌手。', 'mia')
g4('frog', 'The frog sings ___.', 'well', 'sings', 'v', '青蛙唱得很好。', 'frogsing', subj='the frog', base='sing')
# the last one: the child's own radio show
WZ = dict(lion='狮子', bunny='兔子', dog='狗', bear='熊'); AZ = dict(brave='勇敢的', neat='整洁的'); VZ = dict(sings='唱歌', dances='跳舞'); BZ = dict(loudly='大声地', quietly='轻轻地', quickly='很快地', slowly='慢慢地')
D['FREE'] = dict(w=list(WZ), v=list(VZ), a=['brave', 'neat'], b=dict(sings=['loudly', 'quietly'], dances=['quickly', 'slowly']), Z={**WZ, **AZ, **VZ, **BZ})
for w in WZ:
    for a in AZ:
        for v in VZ:
            for b in D['FREE']['b'][v]: line('ad_%s_%s_%s_%s' % (w, a, v, b), 'v', 'A %s %s %s %s!' % (a, w, v, b))
gen('free1', 't', 'Now make your own radio show! Who is the star?', '现在做你自己的广播节目！谁当明星？'); gen('free2', 't', 'What does your star do?', '你的明星表演什么？'); gen('free3', 't', 'What kind of star? Choose a word that describes the noun!', '什么样的明星？选一个能描述名词的词！'); gen('free4', 't', 'How? Choose a word that describes the action!', '怎样表演？选一个能描述动作的词！')
gen('fx3', 't', 'That word tells how. We need a word that tells what kind.', '这个词说明怎样做。这里要一个说明“什么样的”的词。'); gen('fx4', 't', 'That word tells what kind. We need a word that tells how.', '这个词说明是什么样的。这里要一个说明“怎样做”的词。')
D['OWN'] = dict(m=['red', 'blue', 'green', 'pink'], h=['yellow', 'purple', 'orange', 'blue'], s=['green', 'red', 'purple', 'orange'])
gen('i1', 't', 'The show starts! Which word disc fits? Put it on the player!', '节目开始啦！哪张单词唱片合适？放到唱片机上！')
gen('i2', 't', 'Does the word need the suffix, l y? Snap it on, or press No l y!', '这个词要加后缀 -ly 吗？扣上它，或者按 No -ly！')
gen('i3', 't', 'The goat has a word! Tap the goat. Then find the right page!', '小山羊叼着一个词！点一点小山羊，再找到需要这个词的稿子！')
gen('i4', 't', 'Talent night! Good, or well? Pull the right rope!', '才艺之夜！good 还是 well？拉一拉对的绳子！')
gen('ok1', 'v', 'We are on the air!', '开播啦！'); gen('ok2', 't', 'Click! That is right!', '咔嗒！对了！'); gen('ok3', 'a', 'Thank you! Here is your word!', '谢谢你！把词还给你！'); gen('ok4', 't', 'The audience loves it!', '观众太喜欢了！')
gen('bag0', 'v', 'Pick a new microphone for our radio station!', '给电台选一个新话筒！'); gen('bag1', 'v', 'Pick new headphones for me!', '给我选一副新耳机！'); gen('bag2', 'v', 'Pick a color for our sign!', '给电台的招牌选个颜色！')
gen('mov', 'v', 'All the words are back! Press the red button, and we are on the air!', '所有的词都回来啦！按下红色按钮，我们就开播！'); gen('mov2', 'v', 'Good evening! This is Animal Radio! Here is your show!', '晚上好！这里是动物广播电台！请听你的节目！'); gen('mov3', 'a', 'And I am the DJ tonight!', '今晚我来当 DJ！')
gen('done', 't', 'Hooray! You can choose the right word!', '太好了！你会选对的词了！')
keep = json.dumps(D); L = [x for x in L if '"%s"' % x[0] in keep or x[0].startswith('ad_')]
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines')
for x in L:
    if x[0][:3] != 'ad_': print(x[0], '|', x[2])
assert not re.search(r'(walks|runs|sings|dances|roars|swims|talks|writes) (slow|quick|loud|quiet|brave|neat|good)\b(?!ly)|\bis (slowly|quickly|loudly|quietly|bravely|neatly|well)|boss|\b(he|she|him|his|her)\b', json.dumps(D).lower())
