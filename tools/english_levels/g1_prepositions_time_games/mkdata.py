# Items and voice lines of the four games of "Oh No, the Moon!" (before, during, after, Grade 1, L.1.1.i).
# The games only practise. The event stays the same, only the little word changes; the picture always shows the time.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
W = ('before', 'during', 'after'); TAG = dict(before='a', during='b', after='c')
def item(g, i, ans, vt, q, **o): D['G%d' % g].append(dict(id=i, ans=ans, vt=vt, tag=TAG[ans], q=q, ro=list(W), ra=ans, **o))
SEE = dict(before='The curtain is closed.', during='The curtain is open, and the lamps are on.', after='The board says The End, and everybody claps.')
ME = dict(before='Before means: earlier than the show', during='During means: while the show is on', after='After means: the show is over')
MZ = dict(before='before：演出开始以前', during='during：演出期间，开始以后、结束以前', after='after：演出结束以后')
MS = {k: v.replace('show', 'song') for k, v in ME.items()}; MY = {k: v.replace('演出', '唱歌') for k, v in MZ.items()}; MY = {k: v.replace('唱歌结束', '唱完') for k, v in MY.items()}
# what a wrong pick was, and what to do now: game 2 (draw the rails)
WS = dict(before='That was before the show', during='That was during the show', after='That was after the show')
WZ = dict(before='刚才是演出开始以前', during='刚才是演出期间', after='刚才是演出结束以后')
G2 = dict(before='so draw to the closed curtain!', during='so draw to the lamps!', after='so draw to the board The End!')
Z2 = dict(before='把铁轨画到幕布关着的那幅图！', during='把铁轨画到灯亮着的那幅图！', after='把铁轨画到挂着 The End 牌子的那幅图！')
for a in W:
    for w in W:
        if a != w: ex('e2_%s_%s' % (a, w), WS[w] + '. ' + ME[a] + ', ' + G2[a], WZ[w] + '。' + MZ[a] + '，' + Z2[a])
# game 1: three photos [when, who] in this order; the one with the right time shows the thief
SE1 = dict(SEE, after='The board says The End.'); AN = dict(duck='小鸭子', cow='奶牛', monkey='小猴子', eleph='大象', frog='青蛙', seal='小海豹', goat='山羊', pig='小猪', owl='猫头鹰'); EN = dict(eleph='elephant')
P1 = dict(before='the curtain is closed!', during='the lamps are on!', after='the board says The End!'); PZ = dict(before='幕布还关着！', during='灯亮着！', after='挂着 The End 的牌子！')
F1 = dict(before='Look for the closed curtain!', during='Look for the lamps!', after='Look for the board The End!'); FZ = dict(before='找幕布还关着的照片！', during='找灯亮着的照片！', after='找挂着 The End 牌子的照片！')
TZ = dict(before='演出开始以前', during='演出期间', after='演出结束以后')
for i, a, th, sh, zh, ph in [
    ('popcorn', 'before', 'eats the popcorn', 'eats popcorn', '吃爆米花', [('during', 'cow'), ('before', 'duck'), ('after', 'monkey')]),
    ('juice', 'during', 'drinks the juice', 'drinks juice', '喝果汁', [('after', 'seal'), ('before', 'frog'), ('during', 'eleph')]),
    ('drum', 'after', 'plays the drum', 'plays the drum', '打鼓', [('before', 'cow'), ('after', 'goat'), ('during', 'monkey')]),
    ('hat', 'before', 'wears the hat', 'wears the hat', '戴帽子', [('before', 'pig'), ('after', 'owl'), ('during', 'seal')])]:
    vt = 'The thief %s %s the show!' % (th, a); line('q1_' + i, 't', vt); item(1, i, a, vt, SE1[a] + ' The thief %s \u2610 the show!' % th, ph=ph)
    for w, n in ph:
        if w != a: ex('e1_%s_%s' % (i, w), 'The %s %s %s the show: %s %s. %s' % (EN.get(n, n), sh, w, P1[w], ME[a], F1[a]), '%s在%s%s：%s%s。%s' % (AN[n], TZ[w], zh, PZ[w], MZ[a], FZ[a]))
for i, v in enumerate(('k', 'm', 'b')): line('nm%d' % (i + 1), v, 'Not me!')
for i, a, vt, th in [('tea', 'before', 'The lion drinks tea before the show!', 'drinks tea'), ('crown', 'during', 'The lion wears the crown during the show!', 'wears the crown'), ('spaghetti', 'after', 'The lion eats spaghetti after the show!', 'eats spaghetti'), ('comb', 'before', 'The lion combs the mane before the show!', 'combs the mane')]:
    line('q2_' + i, 't', vt); item(2, i, a, vt, SEE[a] + ' The lion %s \u2610 the show!' % th)
# game 3: the song
SG = dict(before='That was before the song', during='That was during the song', after='That was after the song')
SZ = dict(before='刚才是唱歌开始以前', during='刚才是唱歌期间', after='刚才是唱完以后')
G3 = dict(before='so press at the closed curtain!', during='so press when the lion sings!', after='so press when the lion bows!')
Z3 = dict(before='等幕布关着的时候再按！', during='等狮子唱歌的时候再按！', after='等狮子鞠躬的时候再按！')
for a, w in [('during', 'before'), ('during', 'after'), ('before', 'during'), ('before', 'after'), ('after', 'before'), ('after', 'during')]: ex('e3_%s_%s' % (a, w), SG[w] + '. ' + MS[a] + ', ' + G3[a], SZ[w] + '。' + MY[a] + '，' + Z3[a])
S3 = dict(before='The curtain is closed, and the lion does not sing yet.', during='The lion sings now.', after='The song is over, and the lion bows.')
for i, a, vt, th in [('light', 'during', 'Shine the light during the song!', 'Shine the light'), ('bubbles', 'before', 'Blow the bubbles before the song!', 'Blow the bubbles'), ('flowers', 'after', 'Throw the flowers after the song!', 'Throw the flowers'), ('drum', 'during', 'Beat the drum during the song!', 'Beat the drum')]:
    line('q3_' + i, 't', vt); item(3, i, a, vt, S3[a] + ' %s \u2610 the song!' % th)
# game 4: the switchboard
EV = dict(before='The curtain is closed, so we say before the show!', during='The lamps are on, so we say during the show!', after='The board says The End, so we say after the show!')
EZ = dict(before='图里幕布还关着，所以说 before the show！', during='图里灯亮着，所以说 during the show！', after='图里挂着 The End 牌子，所以说 after the show！')
for a in W:
    for w in W:
        if a != w: ex('e4_%s_%s' % (a, w), ME[w] + '. ' + EV[a], MZ[w] + '。' + EZ[a])
for i, a, su in [('moon', 'before', 'We hang the moon'), ('monkey', 'during', 'The monkey swings'), ('ice', 'after', 'We eat ice cream'), ('lamps', 'during', 'The cool lamps shine')]:
    vt = '%s %s the show!' % (su, a); line('a4_' + i, 't', vt); G['q4_' + i] = [su, 'the show!']; item(4, i, a, vt, SEE[a] + ' %s \u2610 the show!' % su)
for k, sp, t in [
    ('i1', 't', 'Oh no! Every day, the things for the show are gone! Look at the photos! Listen, and tap the thief!'),
    ('i2', 't', 'The lion gets ready, and the train brings everything! Listen, and draw the rails to the right window!'),
    ('i3', 't', 'Now you help on the stage! The lion sings again and again. Listen, press at the right time, and hold it long!'),
    ('i4', 't', 'Look! The penguin has a new ice moon and a picture for you! Look at the picture, and tap the right word!'),
    ('fin1', 't', 'The popcorn, the juice, the drum, and the hat! Everything is back!'), ('fin2', 't', 'The lion is ready! What a star!'), ('fin3', 't', 'Light, bubbles, flowers, and drums! The crew is ready!'), ('fin4', 't', 'The show is over, and look! The moon is still big! You saved the moon!'),
    ('f1', 't', 'Now the lion must get ready! Run to the theater!'), ('f2', 't', 'Now the lion needs a crew! Run to the stage!'), ('f3', 't', 'But the lamps are hot! Who saves the moon?'),
    ('g0', 't', 'We make one more ice moon! What do you put in? Tap it!'), ('g1', 't', 'The show is over! Tap the moon!'),
    ('g2', 'bear', 'Is it time for the show?'), ('g3', 'm', 'Hello, bear! The show is over!'), ('g9', 't', 'Come on, bear! Now we sing and dance!'),
    ('tz1', 't', 'After the show, everybody is hungry! Look, a restaurant for monsters!'), ('tz2', 'mons', 'Soup or cake?')]: line(k, sp, t)
for w, t in (('star', 'star'), ('ball', 'ball'), ('fish', 'toy fish')):
    line('sb_' + w, 't', 'The %s goes into the ice before the show!' % t); line('sd_' + w, 't', 'The %s shines during the show!' % t); line('sa_' + w, 't', 'The %s comes out after the show!' % t)
al = [t for _, _, t in L] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]]
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|under|behind|between|beyond|toward|because)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
