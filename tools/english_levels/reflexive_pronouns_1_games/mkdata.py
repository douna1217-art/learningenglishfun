# Items and voice lines of the four Boomerang Fun House games (reflexive pronouns: one person or thing, Grade 2).
import json
D = {'GEN': {}, 'V': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def gen(k, sp, en, zh): line(k, sp, en); D['GEN'][k] = [k, en, zh]
W = dict(Kim=('herself', 'her', 'Kim'), Mia=('herself', 'her', 'Mia'), Mom=('herself', 'her', '妈妈'), Ben=('himself', 'him', 'Ben'), Dad=('himself', 'him', '爸爸'), cat=('itself', 'it', '小猫'), dog=('itself', 'it', '小狗'))
ZS = dict(himself='他自己', herself='她自己', itself='它自己', myself='我自己', yourself='你自己')
KIND = dict(him='another boy or man', her='another girl or woman', it='another animal'); KZ = dict(him='另一个男孩或男人', her='另一个女孩或女人', it='另一只动物')
def nm(w): return 'the ' + w if w in ('cat', 'dog') else w
def cap(s): return s[0].upper() + s[1:]
def check(doer, tgt, cast):
    me = doer == tgt; o = W[tgt][1]
    if not me: assert [W[x][1] for x in cast if x != doer].count(o) == 1, ('two could be meant', doer, tgt, cast)
    assert doer in cast and tgt in cast and len(set(cast)) == 3
def why(doer, tgt):
    s, o, z = W[tgt]
    if doer == tgt: return 'Look at the word %s. It comes back to %s!' % (s, nm(doer)), '看 %s 这个词：动作回到%s自己身上！' % (s, z if z[0] > 'z' else z + ' ')
    return 'Look at the word %s. It means %s, not %s.' % (o, KIND[o], nm(doer)), '看 %s 这个词：它表示%s，不是%s。' % (o, KZ[o], (W[doer][2] if W[doer][2][0] > 'z' else ' ' + W[doer][2] + ' ').rstrip() )
# ---------- game 1: Splash! Read the sentence and pour the water over the right one ----------
def g1(id, doer, tgt, cast):
    check(doer, tgt, cast); w = W[tgt][0 if doer == tgt else 1]; s = '%s splashes %s.' % (cap(nm(doer)), w); e, z = why(doer, tgt); line('s1_' + id, 't', s); line('x1_' + id, 't', e)
    zh = '%s把水泼到%s身上。' % (W[doer][2] + (' ' if doer in ('Kim', 'Ben', 'Mia') else ''), '自己' if doer == tgt else (' ' + W[tgt][2] + ' ' if tgt in ('Kim', 'Ben', 'Mia') else W[tgt][2]))
    D['G1'].append(dict(id=id, doer=doer, tgt=tgt, cast=cast, w=w, s=s, t=s, zh=zh, v='s1_' + id, x=['x1_' + id, e, z], tag='v', q=s + ' Who gets wet?', ans=cap(nm(tgt)), opts=[cap(nm(c)) for c in cast]))
g1('ben1', 'Ben', 'Ben', ['Ben', 'Dad', 'cat']); g1('kim1', 'Kim', 'Kim', ['Kim', 'Mia', 'dog']); g1('ben2', 'Ben', 'Dad', ['Ben', 'Dad', 'Kim']); g1('kim2', 'Kim', 'Mom', ['Kim', 'Mom', 'Ben'])
g1('dad1', 'Dad', 'Dad', ['Dad', 'Ben', 'Mia']); g1('mia2', 'Mia', 'Kim', ['Mia', 'Kim', 'Dad']); g1('dog1', 'dog', 'dog', ['dog', 'cat', 'Ben']); g1('dad2', 'Dad', 'Ben', ['Dad', 'Ben', 'Mom'])
# ---------- game 2: Mirror Maze. Turn the mirrors: the light must reach the right word ----------
def g2(id, who, a, sp, w, opts, zh):
    pre = {'Mia': 'Mia: “', 'mo': 'Mo: “'}.get(sp, ''); s = pre + a + ' ___' + ('.”' if pre else '.'); full = a + ' ' + w + '.'; vo = {'Mia': 'a', 'mo': 'm'}.get(sp, 't'); line('p2_' + id, vo, a + '...'); line('v2_' + id, vo, full)
    D['G2'].append(dict(id=id, who=who, sp=sp, w=w, s=s, t=s.replace('___', w), zh=zh, p='p2_' + id, v='v2_' + id, tag='m' if w in ('myself', 'yourself') else 'h', q=s + ' Which word fits?', ans=w, opts=opts))
g2('I', 'Mia', 'I see', 'Mia', 'myself', ['myself', 'yourself', 'himself'], '我看见了我自己。'); g2('you', 'Ben', 'Ben, you see', 'mo', 'yourself', ['yourself', 'myself', 'itself'], 'Ben，你看见了你自己。')
g2('ben', 'Ben', 'Ben looks at', '', 'himself', ['himself', 'herself', 'itself'], 'Ben 看着自己。'); g2('dad', 'Dad', 'Dad smiles at', '', 'himself', ['himself', 'myself', 'herself'], '爸爸对着自己笑。')
g2('kim', 'Kim', 'Kim smiles at', '', 'herself', ['herself', 'himself', 'itself'], 'Kim 对着自己笑。'); g2('mom', 'Mom', 'Mom looks at', '', 'herself', ['herself', 'yourself', 'himself'], '妈妈看着自己。')
# a pet can also be he or she, so himself and herself are never wrong choices for it
g2('cat', 'cat', 'The cat looks at', '', 'itself', ['itself', 'myself', 'yourself'], '小猫看着自己。'); g2('dog', 'dog', 'The dog sees', '', 'itself', ['itself', 'yourself', 'myself'], '小狗看见了自己。')
for w, e, z in (('myself', 'Myself goes with I.', 'myself 和 I 是一对：我自己。'), ('yourself', 'Yourself goes with you.', 'yourself 和 you 是一对：你自己。'), ('himself', 'Himself is for a boy or a man.', 'himself 用于男孩或男人。'), ('herself', 'Herself is for a girl or a woman.', 'herself 用于女孩或女人。'), ('itself', 'Itself is for an animal or a thing.', 'itself 用于动物或东西。')): gen('xw_' + w, 't', e, z)
gen('momax', 'm', 'Ow! Too bright!', '哎哟！太亮啦！'); line('w_x', 't', 'Turn the mirrors!')
# ---------- game 3: Snap Together. Two halves make the word ----------
def g3(id, who, a, sp, prop, half, opts, zh):
    w = half + 'self'; pre = {'Mia': 'Mia: “', 'mo': 'Mo: “'}.get(sp, ''); s = pre + a + ' ___' + ('.”' if pre else '.'); vo = {'Mia': 'a', 'mo': 'm'}.get(sp, 't'); line('p3_' + id, vo, a + '...'); line('v3_' + id, vo, a + ' ' + w + '.')
    D['G3'].append(dict(id=id, who=who, sp=sp, prop=prop, half=half, w=w, s=s, t=s.replace('___', w), zh=zh, p='p3_' + id, v='v3_' + id, tag='s', q=s + ' Which half goes before self?', ans=half, opts=opts))
g3('ben', 'Ben', 'Ben dries', '', 'towel', 'him', ['him', 'his', 'he'], 'Ben 把自己擦干。'); g3('dad', 'Dad', 'Dad washes', '', 'sponge', 'him', ['him', 'his', 'he'], '爸爸给自己洗澡。'); g3('kim', 'Kim', 'Kim washes', '', 'sponge', 'her', ['her', 'she', 'his'], 'Kim 给自己洗澡。'); g3('mom', 'Mom', 'Mom dries', '', 'towel', 'her', ['her', 'she', 'his'], '妈妈把自己擦干。')
g3('cat', 'cat', 'The cat washes', '', 'sponge', 'it', ['it', 'its', 'he'], '小猫给自己洗澡。'); g3('dog', 'dog', 'The dog dries', '', 'towel', 'it', ['it', 'its', 'she'], '小狗把自己擦干。'); g3('I', 'Mia', 'I dry', 'Mia', 'towel', 'my', ['my', 'me', 'I'], '我把自己擦干。'); g3('you', 'Kim', 'Kim, you wash', 'mo', 'sponge', 'your', ['your', 'you', 'me'], 'Kim，你给自己洗澡。')
for x in ('his', 'he', 'she', 'its', 'me', 'I', 'you'): gen('x3_' + x, 't', 'The word %s does not click with self. Try another piece!' % x, '%s 和 self 拼不起来。换一块试试！' % x)
# ---------- game 4: Director. Who does it, with what, and who gets it? ----------
VB = dict(washes=('sponge', '洗'), dries=('towel', '擦干'), brushes=('brush', '刷'))
def g4(id, doer, vb, tgt, cast):
    check(doer, tgt, cast); w = W[tgt][0 if doer == tgt else 1]; s = '%s %s %s.' % (cap(nm(doer)), vb, w); e, z = why(doer, tgt); line('s4_' + id, 't', s); line('x4_' + id, 't', e); d = W[doer][2] + (' ' if doer in ('Kim', 'Ben', 'Mia') else '')
    zh = d + ('给自己' if doer == tgt else '给' + (' ' + W[tgt][2] + ' ' if tgt in ('Kim', 'Ben', 'Mia') else W[tgt][2])) + {'washes': '洗澡', 'dries': '擦干', 'brushes': '刷毛'}[vb] + '。'
    D['G4'].append(dict(id=id, doer=doer, vb=vb, prop=VB[vb][0], tgt=tgt, cast=cast, w=w, s=s, t=s, zh=zh, v='s4_' + id, x=['x4_' + id, e, z], tag='v', q=s + ' Who gets it?', ans=cap(nm(tgt)), opts=[cap(nm(c)) for c in cast]))
g4('ben1', 'Ben', 'washes', 'Ben', ['Ben', 'Dad', 'Mia']); g4('kim1', 'Kim', 'dries', 'Kim', ['Kim', 'Mia', 'Dad']); g4('dad1', 'Dad', 'dries', 'Dad', ['Dad', 'Ben', 'dog'])
g4('dad2', 'Dad', 'dries', 'Ben', ['Dad', 'Ben', 'Kim']); g4('mom2', 'Mom', 'washes', 'Mia', ['Mom', 'Mia', 'Ben']); g4('kim3', 'Kim', 'brushes', 'dog', ['Kim', 'dog', 'Ben']); g4('cat1', 'cat', 'washes', 'cat', ['cat', 'dog', 'Kim']); g4('dog1', 'dog', 'dries', 'dog', ['dog', 'cat', 'Ben'])
gen('x4who', 't', 'Listen again. Who does it? Put that one on the star!', '再听一听。是谁做动作？请这一位站到星星上！')
for v, (p, z) in VB.items(): gen('x4_' + p, 't', 'The word is %s. It needs the %s!' % (v, p), '这里说的是 %s（%s），要用%s！' % (v, z, dict(sponge='海绵', towel='毛巾', brush='刷子')[p]))
gen('x4need', 't', 'We need an actor on the star, and one thing for the show!', '星星上要有一位演员，还要用一件道具！')
# ---------- the child's own show ----------
for a in ('Kim', 'Ben', 'cat'):
    for v, k in (('washes', 'sponge'), ('dries', 'towel'), ('looks at', 'glass')): line('v5_%s_%s' % (a, k), 't', '%s %s %s!' % (cap(nm(a)), v, W[a][0]))
for w in ('myself', 'yourself', 'himself', 'herself', 'itself'): line('w_' + w, 't', cap(w) + '!')
gen('i1', 't', 'Welcome to the fun house! Read the sentence. Who gets wet? Pull the bucket over that one, and let go!', '欢迎来到游乐屋！读一读句子，谁会被泼湿？把水桶拉到那一位头上，松手！')
gen('i2', 't', 'The magic mirror is dark! Tap the small mirrors to turn them. Send the light to the right word. Then press Shine!', '魔法镜子黑了！点一点小镜子，让它转个方向，把光送到对的词，再按 Shine！')
gen('i3', 't', 'This machine makes words! Push the right piece next to self, and snap!', '这台机器会拼词！把对的那一块推到 self 旁边，咔！')
gen('i4', 't', 'You are the director! Listen. Put the one who does it on the star. Then give the right thing to the one who gets it. And press Action!', '你来当小导演！听一听：做动作的站到星星上，再把对的道具给接受动作的那一位，然后按 Action！')
gen('mo1', 'm', 'Splash time!', '泼水啦！'); gen('mo2', 'm', 'Shine!', '亮起来！'); gen('mo3', 'm', 'Snap!', '咔！'); gen('mo4', 'm', 'Action!', '开演！')
gen('ok1', 't', 'Splash! You got the right one!', '哗啦！泼对了！'); gen('ok2', 't', 'The magic mirror is right!', '魔法镜子照对了！'); gen('ok3', 't', 'Snap! The two pieces fit!', '咔！两块拼上了！'); gen('ok4', 't', 'What a great scene!', '这一幕演得真棒！')
gen('bag0', 't', 'Tonight is your show! Who is the star?', '今晚是你的表演！谁来当主角？'); gen('bag1', 't', 'What does the star do?', '主角做什么？'); gen('bag2', 't', 'Pick a mirror!', '选一面镜子！')
gen('snap', 't', 'Now tap the five mirrors. Turn on all the lights!', '点一点五面镜子，把灯全部点亮！')
gen('fin', 't', 'What a show! The action comes back to the star!', '好精彩的表演！动作又回到主角自己身上啦！'); gen('done', 't', 'Hooray! All five mirrors are bright! You are a reflexive pronoun star!', '太好了！五面镜子全亮了！你是反身代词小明星！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]:
        assert len(set(it['opts'])) == 3 and it['opts'].count(it['ans']) == 1, it
        if g == 'G2' and it['who'] in ('cat', 'dog'): assert not {'himself', 'herself'} & set(it['opts'])
        if g == 'G2' and it['sp'] == '': assert [('himself' if W[it['who']][0] == 'himself' else W[it['who']][0])] == [it['w']]
        print(g, it['id'], '|', it['t'], '|', it['zh'], '|', it['opts'], '|', (it.get('x') or ['', '', ''])[1:])
