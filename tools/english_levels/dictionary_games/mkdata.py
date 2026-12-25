# Items and voice lines of the four games of "The Dictionary Sneeze" (alphabetical order, looking up a word; Grade 2, L.2.2.e).
# The games only practise: one short task, no rule before the child has tried, one sentence after a mistake. Example words and sentences have no Chinese.
# Letter names are capitals for the voice only; a wrong spelling is never shown and never read.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def word(w): line('w_' + w, 't', w.capitalize() + '.'); line('y_' + w, 't', w.capitalize() + '!')
def ex(k, sp, en, zh): D['X'][k] = [line(k, 't', sp), en, zh]
# ---------- game 1: Catch the Words! O = the drawers ----------
R4 = ['A–F', 'G–M', 'N–S', 'T–Z']
def catch(w, O, ans, sp, en, zh, lit):
    word(w); ex('e1_' + w, sp, en, zh); D['G1'].append(dict(id=w, w=w, tag='a', q='The word is %s. Which drawer is it?' % w, ans=ans, opts=O, vt='%s starts with %s.' % (w, w[0]), lit=lit))
catch('fish', ['D', 'E', 'F'], 'F', 'Fish starts with F. So it belongs in drawer F.', 'Fish starts with f. So it belongs in drawer F.', 'fish 的第一个字母是 f，所以放进 F 抽屉。', ['a', 'g', 'f'])
catch('moon', ['L', 'M', 'N'], 'M', 'Moon starts with M. So it belongs in drawer M.', 'Moon starts with m. So it belongs in drawer M.', 'moon 的第一个字母是 m，所以放进 M 抽屉。', ['i', 'p', 'm'])
catch('sun', R4, 'N–S', 'Sun starts with S. S is in the drawer from N to S.', 'Sun starts with s. The s is in the drawer from N to S.', 'sun 的第一个字母是 s，s 在 N 到 S 的抽屉里。', ['n', 's', 's'])
catch('bus', R4, 'A–F', 'Bus starts with B. B is in the drawer from A to F.', 'Bus starts with b. The b is in the drawer from A to F.', 'bus 的第一个字母是 b，b 在 A 到 F 的抽屉里。', ['a', 'f', 'b'])
# ---------- game 2: Squeeze In! R = the row, ans = the gap (0 = before the first) ----------
def squeeze(w, R, ans, tag, sp, en, zh):
    for x in R + [w]: word(x)
    ex('e2_' + w, sp, en, zh); A = R[:ans] + [w] + R[ans:]; o = [' '.join((R[:i] + [w] + R[i:])) for i in (0, 1, 2, 3)]
    line('r_' + w, 't', ', '.join(A).capitalize() + '!')
    D['G2'].append(dict(id=w, w=w, R=R, tag=tag, q='Which row is in alphabetical order?', ans=ans, opts=[x.replace(' ', ', ') for x in o], vt=', '.join(A)))
squeeze('cat', ['bear', 'duck', 'fox'], 1, 'a', 'Cat starts with C. C comes after B, and before D.', 'Cat starts with c. The c comes after b, and before d.', 'cat 的第一个字母是 c：在 b 的后面，d 的前面。')
squeeze('owl', ['lion', 'monkey', 'pig'], 2, 'a', 'Owl starts with O. O comes after M, and before P.', 'Owl starts with o. The o comes after m, and before p.', 'owl 的第一个字母是 o：在 m 的后面，p 的前面。')
squeeze('bear', ['bat', 'bird', 'bug'], 1, 'b', 'They all start with B. So look at the second letter. E comes after A, and before I.', 'They all start with b. So look at the second letter: e comes after a, and before i.', '第一个字母都是 b，就看第二个字母：e 在 a 的后面，i 的前面。')
squeeze('deer', ['dinosaur', 'dog', 'duck'], 0, 'b', 'They all start with D. So look at the second letter. E comes before I.', 'They all start with d. So look at the second letter: e comes before i.', '第一个字母都是 d，就看第二个字母：e 在 i 的前面。')
# ---------- game 3: Page Surfer. P = the pages, S = back or on, hole [from, to] ----------
def surf(w, P, S, hole, O, sp, en, zh):
    word(w); a, b = hole; ex('e3_' + w, sp, en, zh); u = w[0].upper(); W = 'The word they' if w == 'they' else w.capitalize()
    for p, s in zip(P, S):
        k = 'n_%s_%s' % (p, u); lp, lu = p.lower(), w[0]
        ex(k, '%s starts with %s. %s comes %s %s in the alphabet.' % (W, u, u, 'before' if s == 'back' else 'after', p), '%s starts with %s. The %s comes %s %s in the alphabet.' % (W, lu, lu, 'before' if s == 'back' else 'after', lp), '%s 的第一个字母是 %s，在字母表里排在 %s 的%s面。' % (w, lu, lp, '前' if s == 'back' else '后'))
    D['G3'].append(dict(id=w, w=w, P=P, S=S, hole=hole, tag='c', q='Which letters are missing? %s☐☐%s' % (w[:a], w[b:]), ans=O[0], opts=O, vt=w))
surf('friend', ['M', 'C'], ['back', 'on'], [2, 4], ['ie', 'ei', 'ee'], 'Look at the word again. After F, R, first comes I, then E.', 'Look at the word again: after f, r, first comes i, then e.', '再看看这个词：f、r 的后面，先是 i，再是 e。')
surf('said', ['F', 'W'], ['on', 'back'], [1, 3], ['ai', 'ay', 'ee'], 'Look at the word again. After S, first comes A, then I.', 'Look at the word again: after s, first comes a, then i.', '再看看这个词：s 的后面，先是 a，再是 i。')
surf('because', ['S', 'H'], ['back', 'back'], [3, 5], ['au', 'aw', 'ou'], 'Look at the word again. After B, E, C, first comes A, then U.', 'Look at the word again: after b, e, c, first comes a, then u.', '再看看这个词：b、e、c 的后面，先是 a，再是 u。')
surf('they', ['B', 'P'], ['on', 'on'], [2, 4], ['ey', 'ay', 'ai'], 'Look at the word again. It ends with E, Y.', 'Look at the word again: it ends with e, y.', '再看看这个词：最后两个字母是 e、y。')
surf('school', ['T', 'P'], ['back', 'on'], [1, 3], ['ch', 'ck', 'sh'], 'Look at the word again. After S comes C, then H.', 'Look at the word again: after s comes c, then h.', '再看看这个词：s 的后面是 c，再是 h。')
# ---------- game 4: My Silly Dictionary. A = animals, C = actions, T = pages (or the words already on the page) ----------
def silly(i, A, C, T, X):
    q = []
    for w, k in zip(A, X):
        word(w); ex('e4_' + w, *k); 
        for c, s in C: line('s_%s_%s' % (w, c), 't', 'The %s %s.' % (w, s))
    D['G4'].append(dict(id='r%d' % i, A=A, C=[c for c, s in C], S={c: s for c, s in C}, T=T, tag='a' if i < 3 else 'b'))
def first(w): u = w[0].upper(); return ('%s starts with %s. So it belongs on page %s.' % (w.capitalize(), u, u), '%s starts with %s. So it belongs on page %s.' % (w.capitalize(), w[0], u), '%s 的第一个字母是 %s，所以放在 %s 页。' % (w, w[0], u))
def second(w, a, b):
    u = w[1].upper(); p = ('after ' + a.upper() if a else '') + (', and ' if a and b else '') + ('before ' + b.upper() if b else ''); z = ('在 %s 的后面' % a if a else '') + ('，' if a and b else '') + ('%s%s 的前面' % ('' if a else '在 ', b) if b else '')
    return ('They all start with %s. So look at the second letter. %s comes %s.' % (w[0].upper(), u, p), 'They all start with %s. So look at the second letter: %s comes %s.' % (w[0], w[1], p.replace(a.upper() if a else '\0', a or '').replace(b.upper() if b else '\0', b or '')), '第一个字母都是 %s，就看第二个字母：%s %s。' % (w[0], w[1], z))
silly(1, ['cat', 'dog', 'fox'], [('skate', 'rides a skateboard'), ('drum', 'dances on a drum')], ['C', 'D', 'E', 'F'], [first(w) for w in ('cat', 'dog', 'fox')])
silly(2, ['lion', 'monkey', 'owl'], [('fly', 'flies with three balloons'), ('jug', 'juggles three apples')], ['L', 'M', 'N', 'O'], [first(w) for w in ('lion', 'monkey', 'owl')])
silly(3, ['seal', 'snake', 'swan'], [('cup', 'swims in a teacup'), ('cake', 'jumps on a cake')], ['sheep', 'squirrel'], [second('seal', '', 'h'), second('snake', 'h', 'q'), second('swan', 'q', '')])
silly(4, ['bat', 'bird', 'bug'], [('moon', 'flies to the moon'), ('dino', 'rides on a dinosaur')], ['bear', 'box'], [second('bat', '', 'e'), second('bird', 'e', 'o'), second('bug', 'o', '')])
# ---------- tasks, clues, the end ----------
for k, sp, t in [('guess', 't', 'One place on page P is still empty. Who lives between pig and puppy? Guess!'), ('g_parrot', 't', 'The parrot? We will see!'), ('g_penguin', 't', 'The penguin? We will see!'), ('g_else', 't', 'Somebody else? We will see!'),
    ('i1', 't', 'Catch the words! Tap the right drawer!'), ('i2', 't', 'Class photo! They stand in alphabetical order. Tap the right gap!'), ('i3', 't', 'Surf to the right page! Back, or forward?'), ('i3b', 't', 'Which letters are missing? Tap them!'), ('i4', 't', 'Now make your own silly dictionary!'),
    ('look', 't', 'Look at the word!'), ('achoo', 's', 'Ah-choo!'), ('ouch', 'm', 'Whoa! Too tight!'), ('fold', 'b', 'Oh no! Into the fold!'), ('pani', 't', 'Pick an animal!'), ('pact', 't', 'What does the animal do? Pick!'), ('pplace', 't', 'Where does the word go? Tap the right place!'), ('film', 'm', 'And now, your silly dictionary, from A to Z! Enjoy the show!'),
    ('c1', 't', 'The parrot says: that is my place! Tap the parrot!'), ('c1b', 't', 'Parrot comes before pig, because A comes before I. So it is not the parrot!'),
    ('c2', 't', 'And the penguin says: no, that is my place! Tap the penguin!'), ('c2b', 't', 'Penguin comes before pig, too, because E comes before I. So it is not the penguin!'),
    ('c3', 't', 'There is dust on the empty place. Blow the dust away! Tap, tap, tap!'), ('c3b', 't', 'Look! The word starts with P, L! And L comes after I, and before U!'),
    ('c4', 't', 'What does the word mean? Tap the lines, and read!'), ('m1', 't', 'An animal with a bill like a duck.'), ('m2', 't', 'This animal swims very well.'), ('m3', 't', 'And this animal lays eggs!'), ('c4b', 't', 'Eggs? Look at the empty place: the tiny egg! It moves!'),
    ('end', 't', 'Help the egg! Tap, tap, tap!'), ('l1', 't', 'Crack!'), ('l2', 't', 'Somebody is in there!'), ('l3', 't', 'Hello, little animal! Who are you?'),
    ('d1', 'p', 'I am the platypus!'), ('d2', 't', 'A platypus! With a bill like a duck, and a flat tail!'), ('d3', 't', 'Pig, platypus, puppy! Tap the last word, and send it home!'),
    ('b3', 's', 'Aah! All my words are home. Thank you! My nose feels so much better!'), ('b4', 't', 'You did it! You learned the Grade 2 words and rules. All your friends are here to celebrate!'), ('b5', 't', 'This is for you: your Grade 2 certificate!')]: line(k, sp, t)
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L)); print(len(L), 'lines')
