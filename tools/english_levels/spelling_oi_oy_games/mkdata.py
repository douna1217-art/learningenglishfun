# Items and voice lines of the four games of "The Noise in the Fog" (oi or oy, Grade 2, L.2.2.d).
# The games only practise: one short task, no rule before the child has tried, one sentence after a mistake. Example words and sentences have no Chinese.
# Letter names are capitals for the voice only; a wrong spelling is never shown and never read.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
W = {'boy': ('b', 'oy', '', 'Ben is one'), 'toy': ('t', 'oy', '', 'You play with it'), 'joy': ('j', 'oy', '', 'You feel it when you are very happy'), 'cowboy': ('cowb', 'oy', '', 'This person rides a horse'),
     'oil': ('', 'oi', 'l', 'Bolt needs it'), 'coin': ('c', 'oi', 'n', 'It is round, and you can pay with it'), 'point': ('p', 'oi', 'nt', 'You do it with your finger'), 'soil': ('s', 'oi', 'l', 'Plants grow in it'), 'noise': ('n', 'oi', 'se', 'A drum makes a lot of it'), 'voice': ('v', 'oi', 'ce', 'You sing with it')}
def lets(e, up): return ' and '.join(e.upper() if up else e)
def word(w):
    b, v, e, cl = W[w]; line('w_' + w, 't', w.capitalize() + '.'); line('y_' + w, 't', w.capitalize() + '!')
    if v == 'oy': en = 'In %s, the word ends after the sound, so we write %s.'; zh = '%s 里，这个音后面没有字母了，在词尾用 oy。' % w
    else: en = 'In %%s, the letter%s after the sound, so we write %%s.' % ('s {} come' if len(e) > 1 else ' {} comes'); zh = '%s 里，这个音后面还有字母 %s，所以用 oi。' % (w, e)
    a = en.format(lets(e, 1)) % (w, ', '.join(v.upper())); t = en.format(lets(e, 0)) % (w, ', '.join(v))
    D['X']['e_' + w] = [line('e_' + w, 't', a), t, zh]
    return dict(id=w, w=w, tag='a' if v == 'oy' else 'b', q='%s: %s☐%s' % (cl, b, e), ans=v, opts=['oi', 'oy'], vt=w)
D['G1'] = [word(w) for w in ('toy', 'coin', 'boy', 'point')]
# game 2: p = the parts of the word, g = so many are there at the start, B = the blocks in the soup
def soup(w, p, g, B, en, zh):
    x = word(w); x.update(p=p, g=g, B=B); D['X']['v_' + w] = [line('v_' + w, 't', en), en if w != 'cowboy' else en, zh]; s = p[g] if p[g] not in ('oi', 'oy') else p[g + 1]
    x['tv'] = dict(tag='c', q='%s: %s' % (W[w][3], ''.join('☐' if q == s else q for q in p)), ans=s, opts=sorted([s] + [b for b in B if b not in ('oi', 'oy', s)]), vt=w); D['G2'].append(x)
soup('oil', ['oi', 'l'], 0, ['l', 'oy', 'n', 'oi'], 'Oil ends with the letter L.', 'oil 的最后一个字母是 l。')
soup('toy', ['t', 'oy'], 0, ['oi', 'd', 'oy', 't'], 'Toy starts with the letter T.', 'toy 的第一个字母是 t。')
soup('soil', ['s', 'oi', 'l'], 1, ['oy', 'l', 'oi', 'm'], 'Soil ends with the letter L.', 'soil 的最后一个字母是 l。')
soup('cowboy', ['cow', 'b', 'oy'], 1, ['p', 'oy', 'b', 'oi'], 'After cow comes the letter B.', 'cow 后面是字母 b。')
soup('noise', ['n', 'oi', 'se'], 1, ['oi', 'st', 'oy', 'se'], 'Noise ends with S, E.', 'noise 的词尾是 se。')
D['X']['first'] = [line('first', 't', 'Not yet! First comes the vowel sound. Listen!'), 'Not yet! First comes the vowel sound.', '先别急，先捞元音部分，再捞后面的字母。']
for w, o in (('coin', ['shell', 'anchor']), ('toy', ['star', 'boot']), ('point', ['fish', 'shell']), ('voice', ['anchor', 'star'])): x = word(w); x['o'] = o; D['G3'].append(x)
# ---------- game 4: My Toy Parade. N = the child's own name for the toy ----------
NM = ['Pip', 'Toto', 'Zuzu']; F = [('coin', 'N finds a #.'), ('noise', 'N makes a big #!'), ('cowboy', 'N rides with a #.'), ('joy', 'N jumps for #!')]
for w, s in F:
    x = word(w); b, v, e, cl = W[w]; x.update(s=s, q=s.replace('N', 'Pip').replace('#', b + '☐' + e), vt=s.replace('N', 'Pip').replace('#', w)); D['G4'].append(x)
    for n in NM: line('s_%s_%s' % (w, n.lower()), 't', s.replace('N', n).replace('#', w))
for n in NM: line('n_' + n.lower(), 't', n + '!')
# ---------- tasks, clues, the end ----------
for k, sp, t in [('guess', 't', 'There it is again: the noise in the fog! Who makes it? Guess!'), ('g_bolt', 't', 'Bolt? We will see!'), ('g_gull', 't', 'The gull? We will see!'), ('g_else', 't', 'Somebody else? We will see!'),
    ('i1', 't', 'The boats are coming! Tap the anchor or the hook!'), ('i2', 't', 'Fish the letters out of the soup, in the right order!'), ('i3', 't', 'Listen! Which treasure is it? Tap it on the sea floor!'), ('i3b', 't', 'Open the chest! Tap the right key!'), ('i4', 't', 'The parade starts! Pop the right balloon!'),
    ('ptoy', 't', 'Pick your toy!'), ('pname', 't', 'Pick a name!'), ('haha', 'b', 'Ha ha ha!'), ('yuck', 'm', 'Oh no! Soup on Bolt!'), ('oops', 'm', 'Whoops! Up and down!'), ('film', 'm', 'And now, the whole toy parade! Enjoy the show!'),
    ('c1', 't', 'Bolt always asks for oil. Tap Bolt!'), ('c1b', 't', 'Bolt is asleep! And look: in oil, only one letter comes after O, I. But the paper has two letters! It was not Bolt!'),
    ('c2', 't', 'We are in the toy shop. Something is gone! Tap the empty place!'), ('c2b', 't', 'A toy boat is gone! Who took the toy boat?'),
    ('c3', 't', 'The fog goes up! Tap the clouds away!'), ('c3b', 't', 'The toy boat! And somebody sits in it! Look: two pointed ears!'),
    ('c4', 't', 'It is night, and the fog is back. Tap the toy boat, and listen!'), ('c4b', 't', 'The noise! It comes from the toy boat! Quick, we need the big light!'),
    ('end', 't', 'Light the lighthouse! Tap, tap, tap!'), ('l1', 't', 'More light!'), ('l2', 't', 'The boat comes closer!'), ('l3', 't', 'A little piglet!'),
    ('d1', 'p', 'Oink! Oink!'), ('d2', 't', 'The piglet climbed into the toy boat, and the wind took the boat out to sea. Then the fog came!'), ('d3', 't', 'The piglet can say only one word. Every night this word called for help!'),
    ('b2', 't', 'Tap the letters to finish the word on the paper!'), ('b3', 'p', 'Oink!'), ('b3b', 't', 'Oink! After the O, I come two more letters: N, K! You solved the case!'), ('b4', 'm', 'Welcome home, little piglet!')]: line(k, sp, t)
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L)); print(len(L), 'lines')
