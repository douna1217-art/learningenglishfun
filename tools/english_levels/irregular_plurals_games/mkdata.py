# Items and voice lines of the four games of "S Takes a Day Off" (irregular plural nouns, Grade 2).
import json
D = {'GEN': {}, 'G1': [], 'G2': [], 'G3': [], 'G4': []}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def say(k, en, zh, sp='t'): return [line(k, sp, en), en, zh]
def gen(k, sp, en, zh): D['GEN'][k] = say(k, en, zh, sp)
def cap(s): return s[0].upper() + s[1:]
PL = dict(foot='feet', tooth='teeth', goose='geese', man='men', woman='women', mouse='mice', child='children', fish='fish', sheep='sheep')
Z = dict(foot='脚', tooth='牙齿', goose='鹅', man='男人', woman='女人', mouse='老鼠', child='孩子', fish='鱼', sheep='绵羊'); M = dict(goose='只', man='个', woman='个', mouse='只', child='个', fish='条', sheep='只', foot='只', tooth='颗')
NW = ['', 'one', 'two', 'three', 'four', 'five']; NZ = ['', '一', '两', '三', '四', '五']
# ---------- game 1: Knock Knock! Put the right letters into the plural noun, then the door opens ----------
def g1(k, n, pre, post, tiles, x):
    p = PL[k]; s = '%s %s come out.' % (cap(NW[n]), p)
    D['G1'].append(dict(id=k, k=k, n=n, pre=pre, post=post, tiles=tiles, one='one ' + k, num=NW[n], ok=p, s=s, zh='%s%s%s走出来了。' % (NZ[n], M[k], Z[k]), p=line('p1_' + k, 't', 'One %s. %s ... ? Which letters open the door?' % (k, cap(NW[n]))), v=line('v1_' + k, 't', s), tag='a', q='one %s, %s ___' % (k, NW[n]), ans=p, opts=[p, k, PL['mouse' if k != 'mouse' else 'goose']], x=x))
def only(k): return say('w1_%s1' % k, 'I am only one %s! We need more than one.' % k, '我只是一%s%s！我们要的不止一%s。' % (M[k], Z[k], M[k]), 'm')
g1('goose', 3, 'g', 'se', ['ee', 'oo', 'ea'], [only('goose'), say('w1_goose2', 'Good listening! These letters can sound the same. But here we write double E, like in feet.', '听得很准！这两个字母组合读音可以一样，但这里要写 ee，和 feet 一样。')])
g1('man', 2, 'm', 'n', ['e', 'a', 'oo'], [only('man'), say('w1_man2', 'Moon? The moon is up in the sky! Try again.', 'moon？月亮在天上呢！再试一次。')])
g1('woman', 3, 'wom', 'n', ['e', 'a', 'i'], [only('woman'), say('w1_woman2', 'Good listening! It sounds like I. But we write it like the word men.', '听得很准！听起来像 i，但写法和 men 一样。')])
g1('mouse', 4, 'm', '', ['ice', 'ouse', 'oon'], [only('mouse'), say('w1_mouse2', 'Moon? The moon is up in the sky! Try again.', 'moon？月亮在天上呢！再试一次。')])
g1('child', 3, 'child', '', ['ren', 's', 'hood'], [say('w1_child1', 'Not me! I have a day off. This noun does not need an S!', '别找我！我今天休息。这个名词不加 s！', 'm'), say('w1_child2', 'Childhood is another word. It is the time when you are young.', 'childhood 是另一个词，意思是“童年”。')])
# ---------- game 2: Wobbly Boat. Read the ticket, send one or many ----------
def cnt(k, n): return NW[n] + ' ' + (k if n == 1 else PL[k])
def g2(id, k, n, o1, o2, place, zh):
    w = k if n == 1 else PL[k]; s = 'The %s %s to go to the %s.' % (w, 'wants' if n == 1 else 'want', place); a, b = o1; X = []
    X.append(say('w2_%s1' % id, ('That is only one %s. %s means more than one.' % (k, cap(w))) if n > 1 else '%s means more than one. We want only one %s.' % (cap(PL[k]), k), ('这里只有一%s%s。%s 表示不止一%s。' % (M[k], Z[k], w, M[k])) if n > 1 else '%s 表示不止一%s，我们只要一%s%s。' % (PL[k], M[k], M[k], Z[k])))
    X.append(say('w2_%s2' % id, ('That is a %s. Look at the noun on the ticket.' % o2[0]) if o2[1] == 1 else 'Those are %s. Look at the noun on the ticket.' % PL[o2[0]], '那是%s。看看船票上的名词。' % Z[o2[0]]))
    D['G2'].append(dict(id=id, k=k, n=n, w=w, G=[[k, n], [k, a], list(o2)], pl=place, s=s, zh=zh, p=line('p2_' + id, 't', s), v='p2_' + id, tag='b', q='%s  Who gets on the boat?' % s, ans=cnt(k, n), opts=[cnt(k, n), cnt(k, a), cnt(*o2)], x=X))
g2('mice', 'mouse', 3, (1, 0), ('goose', 3), 'party', '这些老鼠想去派对。')
g2('goose', 'goose', 1, (3, 0), ('mouse', 1), 'party', '这只鹅想去派对。')
g2('children', 'child', 3, (1, 0), ('woman', 3), 'party', '孩子们想去派对。')
g2('woman', 'woman', 1, (3, 0), ('man', 1), 'party', '这个女人想去派对。')
g2('men', 'man', 3, (1, 0), ('child', 3), 'party', '这些男人想去派对。')
g2('geese', 'goose', 3, (1, 0), ('mouse', 3), 'party', '这些鹅想去派对。')
g2('child', 'child', 1, (3, 0), ('goose', 1), 'party', '这个孩子想去派对。')
# ---------- game 3: Gate Keeper. The noun does not change: the number word tells how many ----------
def g3(k, n):
    vb = ('comes' if n == 1 else 'come') if k == 'sheep' else ('swims' if n == 1 else 'swim'); s = '%s %s %s in.' % (cap(NW[n]), k, vb); id = '%s%d' % (k, n); o = [2, 4, 1] if n not in (1, 2, 4) else [4, 1, 3] if n == 2 else [1, 3, 5] if n == 4 else [3, 2, 5]; o = [x for x in o if x != n][:2]
    D['G3'].append(dict(id=id, k=k, n=n, s=s, nw=cap(NW[n]), post='%s %s in.' % (k, vb), zh='%s%s%s%s进来。' % (NZ[n], M[k], Z[k], '游' if k == 'fish' else '跳'), p=line('p3_' + id, 't', s), v=line('v3_' + k, 't', 'Yes! One %s, or many %s: the noun does not change. The number word tells how many!' % (k, k)), vz='对！一%s或很多%s都是 %s，名词不变，看数量词就知道有几%s！' % (M[k], M[k], k, M[k]), tag='c', q='%s  How many %s?' % (s, k), ans=NW[n], opts=[NW[n]] + [NW[x] for x in o]))
for a in (1, 2, 3, 4): g3('sheep', a)
for a in (1, 2, 4, 5): g3('fish', a)
for k in ('sheep', 'fish'):
    D['GEN']['few_' + k] = say('few_' + k, 'Too early! That is not enough %s.' % k, '太早了！%s还不够。' % Z[k]); D['GEN']['many_' + k] = say('many_' + k, 'Too late! Now there are too many %s.' % k, '太晚了！%s太多了。' % Z[k])
# ---------- game 4: Surprise Show ----------
def g4(k, n, pre, post, other, zh, no):
    p = PL[k]; full = (pre + ' ' + p + ' ' + post).strip().replace(' .', '.')
    ot = PL[other]
    D['G4'].append(dict(id=k, k=k, n=n, o=other, pre=pre, post=post, s=full, zh=zh, p=line('p4_' + k, 't', (pre + ' ... ' + post).strip()), v=line('v4_' + k, 't', full), tag='d', q=(pre + ' ___ ' + post).strip().replace(' .', '.'), ans=p, opts=[p, k, ot], x=[say('w4_%s1' % k, '%s means only one. The sentence says %s.' % (cap(k), NW[n]), '%s 只表示一%s，句子里说的是 %s。' % (k, M[k], NW[n])), say('w4_%s2' % k, no[0], no[1])]))
g4('foot', 2, 'The bear has two big', '.', 'tooth', '熊有两只大脚。', ('Teeth are in the mouth. Look at the shadow!', 'teeth 长在嘴里。看看影子！'))
g4('tooth', 2, 'The hippo has two big', '.', 'foot', '河马有两颗大牙。', ('Feet are at the end of the legs. Look at the shadow!', 'feet 长在腿下面。看看影子！'))
g4('child', 3, 'Three', 'dance.', 'mouse', '三个孩子在跳舞。', ('Those are mice. Look at the shadow!', '那是老鼠。看看影子！'))
g4('mouse', 4, 'Four', 'sing.', 'goose', '四只老鼠在唱歌。', ('Those are geese. Look at the shadow!', '那是鹅。看看影子！'))
g4('goose', 3, 'Three', 'sing.', 'mouse', '三只鹅在唱歌。', ('Those are mice. Look at the shadow!', '那是老鼠。看看影子！'))
g4('man', 2, 'Two', 'juggle.', 'goose', '两个男人在抛球。', ('Those are geese. Look at the shadow!', '那是鹅。看看影子！'))
g4('woman', 2, 'Two', 'juggle.', 'goose', '两个女人在抛球。', ('Those are geese. Look at the shadow!', '那是鹅。看看影子！'))
# ---------- the party for S: the child decides ----------
D['OWN'] = dict(c=[('pink', 'pink'), ('brown', 'chocolate'), ('yellow', 'lemon'), ('green', 'apple')], b=[('red', 'red'), ('blue', 'blue'), ('yellow', 'yellow'), ('purple', 'purple')], h=[('party', 'party hat'), ('crown', 'crown'), ('flower', 'flower'), ('bow', 'bow')])
D['ACTS'] = [['goose', 3, 'sing'], ['child', 3, 'dance'], ['mouse', 4, 'juggle'], ['sheep', 2, 'jump']]
for k, n, v in D['ACTS']: line('ac_' + k, 't', '%s %s %s!' % (cap(NW[n]), PL[k], v))
gen('i1', 't', 'Guests are behind the doors! Put the right letters into the noun, and the door opens!', '门后面有客人！把对的字母放进名词里，门就开了！')
gen('i2', 't', 'Read the ticket. Is it one, or more than one? Send the right guests to the boat!', '读一读船票：是一个，还是不止一个？送对的客人上船！')
gen('i3', 't', 'Sheep and fish do not change! Read the number word. When enough animals are in, close the gate!', 'sheep 和 fish 不变！看清数量词，够数了就关门！')
gen('i4', 't', 'Who is behind the cloth? Look at the shadow, and choose the right noun!', '幕布后面是谁？看看影子，选对名词！')
gen('ok1', 't', 'Knock knock! The door is open!', '咚咚！门开了！'); gen('ok2', 't', 'All aboard! Off we go!', '都上船啦！出发！'); gen('ok3', 't', 'Just in time!', '关得正好！'); gen('ok4', 't', 'What a great show!', '真精彩的表演！')
gen('bag0', 't', 'The party for S needs a cake. Which one?', '给 S 的派对要有蛋糕，选哪一个？'); gen('bag1', 't', 'Which balloons do you like?', '你喜欢哪种气球？'); gen('bag2', 't', 'What does S wear at the party?', 'S 在派对上戴什么？')
gen('ord', 't', 'You are the director! Who is first, second, third, and last? Tap them in your order!', '你来当导演！谁第一，谁第二，谁第三，谁最后？按你想的顺序点一点！')
gen('mov', 't', 'Shh! S is coming! Turn on the light!', '嘘！S 来了！把灯打开！'); gen('mov2', 'm', 'Surprise! Is this party for me? Thank you!', '惊喜！这个派对是给我的吗？谢谢你们！')
gen('done', 't', 'Hooray! You know nine irregular plural nouns!', '太好了！你学会了九个不规则复数名词！')
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); print(len(L), 'lines', {k: len(D[k]) for k in ('G1', 'G2', 'G3', 'G4')})
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]: assert len(set(it['opts'])) == len(it['opts']) and it['opts'].count(it['ans']) == 1, it; print(it['s'], '|', it['zh'], '|', it['opts'][1:])
import re; t = json.dumps(D).lower(); assert not re.search(r'\b(foots|tooths|gooses|mans|womans|mouses|childs|childrens|sheeps|feets|fishes)\b', t)
