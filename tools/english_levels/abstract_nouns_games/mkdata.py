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
json.dump(D, open('data.json', 'w'), ensure_ascii=False)
open('lines.txt', 'w').write('\n'.join('%s|%s|%s' % x for x in L) + '\n')
print(len(L), 'lines')
