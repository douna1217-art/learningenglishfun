# Items and voice lines of the four Tail Shop games (spelling with suffixes).
import json
D = {'GEN': {}, 'V': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def gen(k, sp, en, zh): line(k, sp, en); D['GEN'][k] = [k, en, zh]
def spell(w, s, k):
    k2 = 'add' if k == 'y' and s == 'ing' else k
    return {'e': w[:-1], 'two': w + w[-1], 'y': w[:-1] + 'i', 'add': w}[k2] + s
ZH = dict(smiled='微笑（过去）', baked='烘烤（过去）', dancing='正在跳舞', riding='正在骑', cries='哭', flies='飞', happiness='快乐（名词）', carried='搬、提（过去）', played='玩（过去）', crying='正在哭', jumping='正在跳', helped='帮助（过去）', sitting='正坐着', stopped='停下（过去）', running='正在跑', swimming='正在游泳', clapped='拍手（过去）', waving='正在挥手', waved='挥手（过去）', cried='哭（过去）', tried='尝试（过去）', helping='正在帮忙', playing='正在玩', clapping='正在拍手', painted='画画（过去）')
def wrongs(w, s, k, t):
    c = [w + s, spell(w, s, 'e'), spell(w, s, 'two'), spell(w, s, 'y') if s != 'ing' else w[:-1] + 'i' + s]
    if k in ('add', 'two') and not w.endswith('y'): c = [w + s, spell(w, s, 'two'), w + 'e' + s]
    if k == 'e': c = [w + s, w[:-1] + w[-2] + s]
    if w.endswith('y'): c = [w + s, w[:-1] + 'i' + s, w + w[-1] + s]
    return [x for x in dict.fromkeys(c) if x != t][:2]
def reason(w, s, k): return {'e': 'r_e', 'two': 'r_two', 'y': 'r_y'}.get(k) or ('r_ying' if w.endswith('y') and s == 'ing' else 'r_ay' if w.endswith('y') else 'r_add')
def item(g, w, s, k):
    t = spell(w, s, k); line('v_' + t, 't', t[0].upper() + t[1:] + '!'); D[g].append(dict(id=t, w=w, s=s, k=k, t=t, b=t[:-len(s)], zh=ZH[t], v='v_' + t, r=reason(w, s, k), tag={'add': 'a', 'e': 'e', 'two': 'd', 'y': 'y'}[k], q='The base word is %s. Add the suffix -%s. Which word is right?' % (w, s), ans=t, opts=[t] + wrongs(w, s, k, t)))
# ---------- game 1: Door and Hat (e goes out, y puts on a hat, or just the tail) ----------
for w, s, k in (('smile', 'ed', 'e'), ('bake', 'ed', 'e'), ('dance', 'ing', 'e'), ('cry', 'es', 'y'), ('fly', 'es', 'y'), ('happy', 'ness', 'y'), ('play', 'ed', 'add'), ('cry', 'ing', 'add'), ('jump', 'ing', 'add')): item('G1', w, s, k)
# ---------- game 2: Hop or Hope. p = how many p's; the voice says the sentence, the child spells it ----------
def g2(id, who, o, ps, base, s0, s1, full, zh):
    wd = base[:2] + 'p' * ps + 'ing'; other = base[:2] + 'p' * (3 - ps) + 'ing'; line('v2_' + id, 't', full)
    D['G2'].append(dict(id=id, who=who, o=o, n=ps, a=base[:2], s0=s0, s1=s1, t=full, zh=zh, v='v2_' + id, tag='h', q='%s Which word fits?' % full.replace(wd, '___'), ans=wd, opts=[wd, other], w=wd))
g2('rhop', 'rabbit', '', 2, 'hop', 'The rabbit is', '', 'The rabbit is hopping.', '兔子正在蹦蹦跳跳。'); g2('rhope', 'rabbit', 'carrot', 1, 'hope', 'The rabbit is', 'for a carrot', 'The rabbit is hoping for a carrot.', '兔子盼着吃胡萝卜。')
g2('fhop', 'frog', '', 2, 'hop', 'The frog is', '', 'The frog is hopping.', '青蛙正在蹦蹦跳跳。'); g2('fhope', 'frog', 'cake', 1, 'hope', 'The frog is', 'for a cake', 'The frog is hoping for a cake.', '青蛙盼着吃蛋糕。')
g2('btap', 'Ben', 'drum', 2, 'tap', 'Ben is', 'the drum', 'Ben is tapping the drum.', 'Ben 正在轻轻敲鼓。'); g2('btape', 'Ben', 'box', 1, 'tape', 'Ben is', 'the box', 'Ben is taping the box.', 'Ben 正在用胶带封箱子。')
g2('ktap', 'Kim', 'drum', 2, 'tap', 'Kim is', 'the drum', 'Kim is tapping the drum.', 'Kim 正在轻轻敲鼓。'); g2('ktape', 'Kim', 'box', 1, 'tape', 'Kim is', 'the box', 'Kim is taping the box.', 'Kim 正在用胶带封箱子。')
# ---------- game 3: Tail Express. One train has one suffix: ed (four wagons) or ing (three wagons: y never changes before ing) ----------
for w, s, k in (('help', 'ed', 'add'), ('paint', 'ed', 'add'), ('play', 'ed', 'add'), ('smile', 'ed', 'e'), ('wave', 'ed', 'e'), ('stop', 'ed', 'two'), ('clap', 'ed', 'two'), ('carry', 'ed', 'y'), ('cry', 'ed', 'y'), ('try', 'ed', 'y'),
                ('help', 'ing', 'add'), ('play', 'ing', 'add'), ('cry', 'ing', 'add'), ('ride', 'ing', 'e'), ('wave', 'ing', 'e'), ('sit', 'ing', 'two'), ('clap', 'ing', 'two')): item('G3', w, s, k)
# ---------- game 4: Tail Hospital: find the sick word, spell it again ----------
def g4(id, bad, w, s, k, sen, zh):
    t = spell(w, s, k); assert '%' in sen and t != bad; line('v4_' + id, 't', sen.replace('%', t)); D['G4'].append(dict(id=id, w=w, s=s, k=k, bad=bad, t=t, sen=sen, full=sen.replace('%', t), keys=sorted(set(w + s + t)), zh=zh, v='v4_' + id, r=reason(w, s, k), tag={'e': 'e', 'two': 'd', 'y': 'y'}[k], q=sen.replace('%', '___') + ' Which word is right?', ans=t, opts=[t, bad]))
g4('run', 'runing', 'run', 'ing', 'two', 'The dog is % fast.', '小狗跑得很快。'); g4('swim', 'swiming', 'swim', 'ing', 'two', 'The duck is % in the pond.', '小鸭在池塘里游泳。'); g4('sit', 'siting', 'sit', 'ing', 'two', 'The cat is % on the bed.', '小猫坐在床上。')
g4('smile', 'smileed', 'smile', 'ed', 'e', 'Mia % at Ben.', 'Mia 对 Ben 微笑了。'); g4('dance', 'danceing', 'dance', 'ing', 'e', 'Kim is % to the music.', 'Kim 正跟着音乐跳舞。'); g4('bake', 'bakeed', 'bake', 'ed', 'e', 'Mo % a big cake.', 'Mo 烤了一个大蛋糕。')
g4('fly', 'flys', 'fly', 'es', 'y', 'The bird % very high.', '小鸟飞得很高。'); g4('carry', 'carryed', 'carry', 'ed', 'y', 'Ben % a box.', 'Ben 搬了一个箱子。')
# ---------- the child's own word animal ----------
D['OWN'] = {}
for w, k in (('dance', 'e'), ('skip', 'two'), ('jump', 'add')): t = spell(w, 'ing', k); D['OWN'][w] = dict(w=w, s='ing', k=k, t=t, keys=sorted(set(t + w)), r=reason(w, 'ing', k)); line('v_' + t, 't', t[0].upper() + t[1:] + '!')
# ---------- explanations ----------
gen('r_e', 't', 'There is a silent e at the end. Drop the silent e!', '词尾有一个不发音的 e，要去掉这个 e！')
gen('r_two', 't', 'One short vowel, then one consonant. Double the last consonant!', '一个短元音，后面只有一个辅音，要双写最后一个辅音字母！')
gen('r_y', 't', 'A consonant, then y. Change the y to i!', 'y 前面是辅音，要把 y 变成 i！')
gen('r_ay', 't', 'A vowel, then y. Keep the y. Just add the suffix!', 'y 前面是元音，y 不变，直接加后缀！')
gen('r_ying', 't', 'The suffix is I N G. Keep the y. Just add the suffix!', '后缀是 -ing，y 不变，直接加后缀！')
gen('r_add', 't', 'Two consonants at the end. Just add the suffix!', '词尾有两个辅音，直接加后缀！')
gen('r_ai', 't', 'Two vowels in the middle. No twin! Just add the tail!', '中间有两个元音，不用双胞胎，直接加尾巴！')
for it in D['G3']:
    if it['w'] == 'paint': it['r'] = 'r_add'
gen('w_hop', 't', 'Hoping comes from hope. But we want hopping, from hop!', 'hoping 是从 hope 来的。我们要的是 hop 变来的 hopping！'); gen('w_hope', 't', 'Hopping comes from hop. But we want hoping, from hope!', 'hopping 是从 hop 来的。我们要的是 hope 变来的 hoping！')
gen('w_tap', 't', 'Taping comes from tape. But we want tapping, from tap!', 'taping 是从 tape 来的。我们要的是 tap 变来的 tapping！'); gen('w_tape', 't', 'Tapping comes from tap. But we want taping, from tape!', 'tapping 是从 tap 来的。我们要的是 tape 变来的 taping！')
gen('w_fine', 't', 'This word is fine! Look again.', '这个词没有生病！再找一找。')
gen('ok1', 't', 'Hooray! The suffix fits!', '太好了！后缀装好了！'); gen('ok2', 't', 'Yes! The word and the picture match!', '对！单词和图画一样了！'); gen('ok3', 't', 'All aboard! The suffix is on!', '上车啦！后缀加好了！'); gen('ok4', 't', 'The word is well again!', '单词的病治好了！'); gen('sick', 't', 'You found it! Now spell the word.', '找到了！现在把这个词拼对。')
gen('i1', 't', 'Hi! I\'m Bolt! Welcome to my tail shop! Here, a tail is a suffix. Look at the end of the word. Does it change?', '嗨！我是 Bolt！欢迎来到我的尾巴店！这里的尾巴就是后缀。看看词尾，要变吗？')
gen('i2', 't', 'Listen, and look at the picture. One p, or two?', '听一听，看看图。一个 p，还是两个 p？')
gen('i3', 't', 'All aboard the Tail Express! Take each word to the right wagon!', '尾巴快车要开啦，快上车！把单词送到对的车厢！')
gen('trn', 't', 'Which train do you want? The E D train, or the I N G train?', '你想开哪一列火车？ed 火车，还是 ing 火车？')
gen('i4', 't', 'Uh-oh! One word is sick! Welcome to the word hospital! Tap it, and spell it again!', '糟糕！有一个词生病了！欢迎来到单词医院！点一点它，再把它拼对！')
gen('mo1', 'm', 'I want a tail, too!', '我也想要一条尾巴！'); gen('mo3', 'm', 'Choo choo!', '呜呜！'); gen('mo4', 'm', 'Achoo!', '阿嚏！')
gen('bag0', 't', 'Now make your own word animal! Pick a word!', '来做你自己的单词小动物！选一个词！'); gen('bag1', 't', 'Pick a face!', '选一张脸！'); gen('bag2', 't', 'Pick a tail!', '选一条尾巴！'); gen('bag3', 't', 'Pick a color!', '选一个颜色！')
gen('own', 't', 'Add the suffix I N G to your word. Now spell it!', '给你的词加上后缀 -ing。现在把它拼出来！')
gen('card', 't', 'Here is the card from the secret guest. We wait for someone who hops. But nobody is hopping! Fix the card!', '这是神秘嘉宾的卡片。我们在等一位会跳的客人，可是没有人在跳！把卡片改对吧！')
gen('snail', 'a', 'I am hoping for a tail!', '我盼着有一条尾巴！'); gen('snl2', 't', 'It is a snail! The snail was not hopping. The snail was hoping! Give the snail a tail!', '原来是一只蜗牛！蜗牛不是在跳，是一直在盼着！送给蜗牛一条尾巴吧！')
gen('thx', 'a', 'Thank you! I love my tail!', '谢谢你！我好喜欢我的尾巴！')
gen('fin4', 't', 'Here comes the big tail show! Tap your friends!', '尾巴时装秀开始啦！点一点朋友们！')
gen('done', 't', 'Woo-hoo! Every tail is on! You are a super helper!', '太棒了！每条尾巴都装好了！你真是超级小帮手！')
del D['GEN']['r_ai']; L = [x for x in L if x[0] != 'r_ai']
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    assert len({x['id'] for x in D[g]}) == len(D[g]), g
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) >= 2 and it['opts'].count(it['ans']) == 1, it; print(g, it['id'], it.get('r', ''), it['opts'], it['zh'], it.get('keys', ''))
