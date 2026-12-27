# Items and voice lines of the four games of "The Box That Says Wait" (names of days and months, the comma in a date; Grade 1, L.1.2.a and L.1.2.c).
# The games only practise. A wrong form is never shown as a finished sentence.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
def item(g, i, tag, vt, q, ro, ra, **o): D['G%d' % g].append(dict(id=i, vt=vt, tag=tag, q=q, ro=ro, ra=ra, **o))
# game 1: the letter on the door makes its size. big: 1 = capital letter
for i, a, w, b, k, big, q, e, z in [
    ('cake', 'The cake comes on', 'Monday', 'M', 'wday', 1, 'Quick, hide the cake!', 'Monday is the name of a day: it starts with a capital letter!', 'Monday 是星期的名称，首字母要大写！'),
    ('toy', 'It is a sunny', 'day', 'd', 'plain', 0, 'The toy mouse has sunglasses!', 'Day is a common noun, not a name: it starts with a small letter!', 'day 是普通名词，不是名称，首字母要小写！'),
    ('ball', 'The balloons come on', 'Friday', 'F', 'wday', 1, 'So many balloons!', 'Friday is the name of a day: it starts with a capital letter!', 'Friday 是星期的名称，首字母要大写！'),
    ('may', 'The party is in', 'May', 'M', 'month', 1, 'Here come the presents!', 'May is the name of a month: it starts with a capital letter!', 'May 是月份的名称，首字母要大写！')]:
    full = a + ' ' + w + '.'; line('q1_' + i, 't', q + ' ' + full); line('a1_' + i, 't', full); ex('e1_' + i, e, z); O = [b.upper(), b.lower()]
    item(1, i, 'a', full, a + ' \u2610' + w[1:] + '.', O, b, a=a, b=b, r=w[1:], k=k, big=big, O=O if i in ('cake', 'may') else O[::-1])
# game 2: three places for the comma: after the month, between the day and the year, after the year
for i, a, m, d, q in [('dino', 'Dino starts on', 'February', 8, 'Dino lives far away!'), ('hum', 'Hum starts on', 'March', 9, 'Hum lives on the hill!'), ('zuzu', 'Zuzu starts on', 'April', 2, 'Zuzu lives on a star!'), ('pty', 'The party starts on', 'May', 5, 'The friends at home are ready, too!')]:
    full = '%s %s %d, 2027.' % (a, m, d); line('q2_' + i, 't', q + ' ' + full); line('a2_' + i, 't', full)
    item(2, i, 'b', full, 'Where is the comma? %s \u2610.' % a, ['between the day and the year', 'after the month'], 'between the day and the year', a=a, m=m, d=str(d), y='2027')
ex('e2_m', 'No comma after the month: the comma stands between the day and the year!', '月份后面不加逗号，逗号要放在日和年之间！')
ex('e2_y', 'After the year is too late: the comma stands between the day and the year!', '放在年的后面太晚了，逗号要放在日和年之间！')
# game 3: ticket and taxi, one part is different
P = ['month', 'day', 'year']; Z = {'month': '月份', 'day': '日', 'year': '年份'}
for i, tk, tx, w, q, a in [
    ('ice', ['July', '8', '2027'], ['January', '8', '2027'], 0, 'Grandma wants ice cream, but here is snow!', 'Ice cream for everybody!'),
    ('apl', ['September', '20', '2027'], ['September', '2', '2027'], 1, 'Bolt wants red apples, but these are green!', 'Red apples!'),
    ('str', ['June', '3', '2027'], ['July', '3', '2027'], 0, 'Mia wants strawberries, but the bear was here first!', 'So many strawberries!'),
    ('pty', ['May', '5', '2027'], ['May', '5', '2026'], 2, 'Oh! Mo locks a box! But where is the party?', 'Here is the party!')]:
    f = lambda x: '%s %s, %s' % tuple(x); line('q3_' + i, 't', '%s Look at the ticket: %s.' % (q, f(tk))); line('a3_' + i, 't', '%s. %s' % (f(tk), a))
    item(3, i, 'c', f(tk), 'Ticket: %s. Taxi: %s. Which part is wrong?' % (f(tk), f(tx)), P, P[w], tk=tk, tx=tx, w=w)
for p in P: ex('e3_' + p, 'The %s is right: ticket and taxi show the same %s!' % (p, p), '%s是对的：车票和出租车上一样！' % Z[p])
# game 4: the letter, then the comma
for i, a, m, d, q in [('frog', 'We meet on', 'January', 9, 'An invitation for the frog!'), ('bun', 'We play on', 'March', 6, 'An invitation for the rabbit!'), ('monk', 'We dance on', 'April', 10, 'An invitation for the monkey!'), ('bear', 'We party on', 'May', 5, 'An invitation for the bear!')]:
    full = '%s %s %d, 2027.' % (a, m, d); line('q4_' + i, 't', '%s %s Which letter?' % (q, full)); line('m4_' + i, 't', 'And where is the comma? ' + full); line('a4_' + i, 't', full); b = m[0]
    ex('e4_' + i, '%s is the name of a month: it starts with a capital letter!' % m, '%s 是月份的名称，首字母要大写！' % m)
    item(4, i, 'b' if i in ('bun', 'bear') else 'a', full, a + (' %s: where is the comma?' % m if i in ('bun', 'bear') else ' \u2610%s %d, 2027.' % (m[1:], d)), ['between the day and the year', 'after the month'] if i in ('bun', 'bear') else [b, b.lower()], 'between the day and the year' if i in ('bun', 'bear') else b, a=a, b=b, r=m[1:], m=m, d=str(d), y='2027', O=[b, b.lower()] if i in ('bun', 'monk') else [b.lower(), b])
MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
OR = 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth twenty-first twenty-second twenty-third twenty-fourth twenty-fifth twenty-sixth twenty-seventh twenty-eighth twenty-ninth thirtieth thirty-first'.split()
for i, m in enumerate(MO): line('om%d' % i, 't', 'Open on ' + m)
for i, o in enumerate(OR): line('od%d' % (i + 1), 't', o.capitalize() + ', twenty twenty-seven.')
for k, sp, t in [
    ('i1', 't', 'Mo is coming! Hide the party things! Tap a letter on the shelf!'),
    ('i2', 't', 'The cars bump! Put the comma cushion in the right place!'),
    ('i3', 't', 'The day taxi stops at the wrong day! Look at the ticket, and tap the wrong part on the taxi!'),
    ('i4', 't', 'Write the invitations! First the letter, then the comma!'),
    ('fin1', 't', 'Everything is hidden! And Mo saw nothing!'), ('fin2', 't', 'All guests are on the way!'), ('fin3', 't', 'Ice cream, apples and strawberries! What a party!'), ('fin4', 't', 'The band is complete! Everything is ready!'),
    ('f1', 't', 'On tiptoe to the fair! Mo must not see us!'), ('f2', 't', 'On tiptoe to the taxi!'), ('f3', 't', 'And now back home, on tiptoe!'),
    ('g0', 't', 'The last door has two locks. Tap them open!'), ('g1', 't', 'May 5, 2027. Here comes Mo!'), ('g2', 't', 'Surprise! Happy birthday, Mo!'), ('g3', 't', 'And who sent the box? Mo did, one year ago!'), ('g3m', 'm', 'Yum! Very old cheese!'),
    ('g4', 't', 'Now pack your own box! What goes in?'), ('g5', 't', 'When can the box open? Pick a month!'), ('g6', 't', 'And now the day! Then turn the key!'), ('g7', 't', 'Your box is locked. Now the box says: wait!'), ('g8', 't', 'And now we dance!'), ('gc', 'm', 'Cheese! What a good idea!'),
    ('tz1', 'k2', 'Bolt, please buy three things!'), ('tz2', 'v', 'Here you are! One chocolate fish cake!')]: line(k, sp, t)
al = [t for _, _, t in L] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]]
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|boss)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
