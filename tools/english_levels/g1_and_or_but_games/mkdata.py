# Items and voice lines of the four games of "Who Sits at Table 7?" (and, or, but, Grade 1, L.1.1.g).
# The games only practise. and: both, or: only one, but: a surprise; "but" never stands beside "and" as a choice.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
TAG = {'and': 'a', 'or': 'b', 'but': 'c'}
def item(g, i, ans, vt, q, ro, **o): D['G%d' % g].append(dict(id=i, ans=ans, vt=vt, tag=TAG[ans], q=q, ro=ro, ra=ans, **o))
AO = ['and', 'or']; BO = ['or', 'but']
MA, MO, MB = 'The conjunction and means both', 'The conjunction or means only one', 'The conjunction but shows a surprise'
ZA, ZO, ZB = '连词 and：两个都要', '连词 or：只要一个', '连词 but：后面是意外'
# game 1: feed the monster
for i, a, x, y, m in [('soup', 'and', 'soup', 'cake', 'blue'), ('milk', 'or', 'milk', 'juice', 'green'), ('bread', 'or', 'bread', 'cheese', 'purple'), ('noodles', 'and', 'noodles', 'peas', 'orange')]:
    vt = 'I want %s %s %s!' % (x, a, y); line('q1_' + i, 't', vt)
    item(1, i, a, vt, ('The monster wants both. ' if a == 'and' else 'The monster wants only one. ') + 'I want %s \u2610 %s!' % (x, y), AO, f=[x, y], m=m)
    if a == 'and': ex('e1_' + i, 'That was only one thing. %s, so throw the %s and the %s!' % (MA, x, y), '刚才只扔了一个。%s，把两样都扔进去！' % ZA)
    else: ex('e1_' + i, 'Those were two things. %s, so throw the %s or the %s!' % (MO, x, y), '刚才扔了两个。%s，随便选一样扔进去！' % ZO)
# game 2: the surprise team; right word, wrong word
for i, w, a, b, wr in [('ant', 'ant', 'small', 'strong', 'little'), ('bear', 'bear', 'big', 'quiet', 'strong'), ('turtle', 'turtle', 'old', 'fast', 'slow'), ('frog', 'baby frog', 'little', 'loud', 'quiet')]:
    vt = 'The %s is %s but %s!' % (w, a, b); line('q2_' + i, 't', 'The %s is %s, but...' % (w, a)); line('a2_' + i, 't', vt)
    item(2, i, 'but', vt, 'Here is a surprise. The %s is %s \u2610 %s!' % (w, a, b), BO, a=a, r=b, x=wr)
    ex('e2_' + i, {'ant': 'Small and little mean the same.', 'bear': 'Big and strong go together.', 'turtle': 'Old and slow go together.', 'frog': 'Little and quiet go together.'}[i] + ' ' + MB + ', so find the surprise!', {'ant': 'small 和 little 意思一样。', 'bear': 'big 和 strong 很相配，不意外。', 'turtle': 'old 和 slow 很相配，不意外。', 'frog': 'little 和 quiet 很相配，不意外。'}[i] + ZB + '，找出让人意外的那一个！')
# game 3: pepper on the walls; s = the walls
for i, a, x, y, s in [('ry', 'and', 'red', 'yellow', [['red'], ['green'], ['red', 'yellow'], ['yellow']]), ('rg', 'or', 'red', 'green', [['red', 'green'], ['red'], ['blue'], ['green']]), ('gw', 'and', 'green', 'white', [['green', 'white'], ['white'], ['green'], ['red']]), ('by', 'or', 'blue', 'yellow', [['yellow'], ['white'], ['blue', 'yellow'], ['blue']])]:
    vt = 'Pepper on %s %s %s!' % (x, a, y); line('q3_' + i, 't', vt); good = []
    item(3, i, a, vt, ('We need both. ' if a == 'and' else 'We need only one. ') + 'Pepper on %s \u2610 %s!' % (x, y), AO, f=[x, y], s=s)
    for k, w in enumerate(s):
        two = len(w) == 2
        if two != (a == 'and') or not set(w) <= {x, y}:
            en = 'That is %s. ' % ' and '.join(w) if two else ('That is only %s. ' % w[0] if a == 'and' and w[0] in (x, y) else 'That is %s. ' % w[0])
            ex('e3_%s_%d' % (i, k), en + '%s, so look for %s %s %s!' % (MA if a == 'and' else MO, x, a, y), ('这面墙有两种颜色。' if two else '这面墙只有一种颜色。' if w[0] in (x, y) else '这面墙的颜色不对。') + ('%s，找两种颜色都有的墙！' % ZA if a == 'and' else '%s，找只有其中一种颜色的墙！' % ZO))
# game 4: the pipe kitchen
for i, a, su, en, cue, c, ro, wrong, zh in [
    ('milk', 'and', 'Milk', 'juice!', 'I want both!', 'Milk and juice!', AO, 'The monster wants both, so we say and!', '小怪兽两样都要，所以说 and！'),
    ('red', 'or', 'Red', 'blue?', 'Only one!', 'Red or blue?', AO, 'The monster wants only one, so we say or!', '小怪兽只要一个，所以说 or！'),
    ('hot', 'but', 'The pepper is small', 'hot!', '', 'The pepper is small but hot!', BO, 'A small pepper with a big fire is a surprise, so we say but!', '小小的辣椒，却会喷火，真意外，所以说 but！'),
    ('you', 'and', 'You', 'me, both of us!', '', 'You and me, both of us!', AO, 'We both sit at table 7, so we say and!', '我们两个都坐 7 号桌，所以说 and！')]:
    line('a4_' + i, 't', c); G['q4_' + i] = [(cue + ' ' if cue else '') + su, en]
    item(4, i, a, c, {'milk': 'The monster wants both. ', 'red': 'The monster wants only one. ', 'hot': 'Here is a surprise. ', 'you': ''}[i] + '%s \u2610 %s' % (su, en), ro, su=su, en=en, cue=cue)
    w = [x for x in ro if x != a][0]; ex('e4_' + i, (MA if w == 'and' else MO) + '. ' + wrong, (ZA if w == 'and' else ZO) + '。' + zh)
for k, sp, t in [
    ('i1', 't', 'Hungry monsters! Listen, and throw the right food into the mouth!'),
    ('i2', 't', 'The party needs a surprise team! Look at the helper, and find the surprise!'),
    ('i3', 't', 'The birthday chameleon hides in a wall! Listen, and shake the pepper on the right wall!'),
    ('i4', 't', 'Oh! A piece of the pipe is gone! Look at the guest, and put the right piece into the gap!'),
    ('i4p', 't', 'Look! A small pepper! One little bite...'), ('i4y', 't', 'Two chairs, two spoons! The chameleon wants to sit with you!'),
    ('fin1', 't', 'All the monsters are full! Look! Four balloons!'), ('fin2', 't', 'The piano, the cake, the lamps, and the guests! What a team!'), ('fin3', 't', 'Achoo! Here is the chameleon! What a funny party coat!'), ('fin4', 't', 'Click! The chameleon and you! Now table 7 is full!'),
    ('f1', 't', 'The monsters are full! Now we need helpers for the party!'), ('f2', 't', 'The room is ready! Where is the birthday chameleon?'), ('f3', 't', 'The chameleon is here! Quick, to the pipe kitchen!'),
    ('g0', 't', 'Make your own party plate! Tap a food!'), ('g1', 't', 'Now tap a little word!'), ('g2', 't', 'And now tap one more food!'), ('g3', 't', 'Only one! Tap your food!'), ('g4', 't', 'Here is the birthday cake! Tap the candles!'),
    ('g5', 't', 'Achoo! Look at the guests! Everybody has a party coat!'), ('g9', 't', 'Come on! Now we dance the twist!'),
    ('ca1', 'p', 'And!'), ('ca2', 'g', 'And!'), ('co1', 'p', 'Or!'), ('co2', 'g', 'Or!'),
    ('tz1', 't', 'Look! A cow on the roof!'), ('tz2', 'bear', 'Moo?'), ('tz3', 'm', 'Why?')]: line(k, sp, t)
F = ['soup', 'noodles', 'cookies', 'cake']
for a in F:
    for b in F:
        if a != b:
            for w in AO: line('m_%s_%s_%s' % (a, w, b), 't', '%s, %s %s!' % (a.capitalize(), w, b))
al = [t for _, _, t in L] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]]
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|because|before)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
