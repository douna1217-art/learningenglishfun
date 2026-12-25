# Items and voice lines of the four games of "The Silent Guard" (ge or dge, Grade 2, L.2.2.d).
# The games only practise: one short task, no rule before the child has tried, one sentence after a mistake. Example words and sentences have no Chinese.
# d, g, e are written as capitals for the voice only (letter names); a wrong spelling is never shown and never read.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
W = {'badge': ('b', 'a', 1, 'A star that you wear'), 'bridge': ('br', 'i', 1, 'You walk on it over the water'), 'fridge': ('fr', 'i', 1, 'It keeps the milk cold'), 'hedge': ('h', 'e', 1, 'A wall of green plants'), 'fudge': ('f', 'u', 1, 'A soft, sweet, brown treat'), 'judge': ('j', 'u', 1, 'This person sits in a court'),
     'cage': ('c', 'a', 0, 'The parrot sits in it'), 'page': ('p', 'a', 0, 'You read it in a book'), 'stage': ('st', 'a', 0, 'You dance and sing on it'), 'huge': ('h', 'u', 0, 'Very, very big')}
def words(G, ws):
    for w in ws:
        b, v, s, cl = W[w]; line('w_' + w, 't', w.capitalize() + '.'); line('y_' + w, 't', w.capitalize() + '!')
        D[G].append(dict(id=w, w=w, tag='a' if s else 'b', q='%s: %s%s☐' % (cl, b, v), ans='dge' if s else 'ge', opts=['ge', 'dge'], vt=w))
        # one sentence after a mistake
        en = ('The vowel in %s is short, so it needs the guard: %s.' if s else 'The vowel in %s is long, so it needs no guard: just %s.')
        zh = ('%s 里是短元音，要请卫兵 d 来守：dge。' if s else '%s 里是长元音，不用卫兵：ge。') % w
        D['X']['e_' + w] = [line('e_' + w, 't', en % (w, 'D, G, E' if s else 'G, E')), en % (w, 'd, g, e' if s else 'g, e'), zh]
words('G1', ['badge', 'cage', 'fridge', 'page'])
words('G2', ['judge', 'stage', 'hedge', 'huge', 'fudge'])
words('G3', ['stage', 'cage', 'hedge', 'bridge'])
for x, vs in zip(D['G3'], (['a', 'i', 'o'], ['a', 'e', 'u'], ['e', 'i', 'a'], ['i', 'o', 'u'])):
    b, v, s, cl = W[x['w']]; x['vs'] = vs; x['v'] = v; x['tv'] = dict(tag='c', q='%s: %s☐%s' % (cl, b, 'dge' if s else 'ge'), ans=v, opts=vs, vt=x['w'])
    en = 'We hear the vowel %%s in %s.' % x['w']  # not long or short: that would tell the ending
    D['X']['v_' + x['w']] = [line('v_' + x['w'], 't', en % {'a': 'A', 'i': 'I', 'e': 'E'}[v]), en % v, '%s 里的元音是 %s。' % (x['w'], v)]
# ---------- game 4: My Silent Movie. N = the child's own name for the star ----------
NM = ['Pip', 'Toto', 'Zuzu']; F = [('stage', 'N dances on the #.'), ('huge', 'A # ball rolls in!'), ('bridge', 'N runs over the #.'), ('fudge', 'N falls into the #!')]
for w, s in F:
    b, v, sh, cl = W[w]; D['G4'].append(dict(id=w, w=w, s=s, tag='a' if sh else 'b', q=s.replace('N', 'Pip').replace('#', b + v + '☐'), ans='dge' if sh else 'ge', opts=['ge', 'dge'], vt=s.replace('N', 'Pip').replace('#', w)))
    for n in NM: line('s_%s_%s' % (w, n.lower() if 'N' in s else 'x'), 't', s.replace('N', n).replace('#', w))
for n in NM: line('n_' + n.lower(), 't', n + '!')
# ---------- tasks, clues, the end ----------
for k, sp, t in [('guess', 't', 'The fudge is gone again! Who takes the fudge every night? Guess!'), ('g_queen', 't', 'The queen? We will see!'), ('g_knight', 't', 'The Big Knight? We will see!'), ('g_cook', 't', 'The cook? We will see!'),
    ('i1', 't', 'The magic is coming! Tap the right ending!'), ('i2', 't', 'Steer the raft to the right ending!'), ('i3', 't', 'Build a tower up to the window! First tap the vowel!'), ('i3b', 't', 'Now the ending!'), ('i4', 't', 'Finish your silent movie!'),
    ('pstar', 't', 'Pick your movie star!'), ('pname', 't', 'Pick a name!'), ('achoo', 'b', 'Ah, ah, achoo!'), ('soot', 'm', 'Oh no! My face!'), ('cut', 'm', 'Cut! Once more, please!'), ('film', 'm', 'And now, your movie! Enjoy the show!'),
    ('c1', 't', 'Sugar on the book! Tap the Big Knight, and look at the glove!'), ('c1b', 't', 'The glove is much too big! It was not the knight!'),
    ('c2', 't', 'Little wet footprints on the bridge! Tap the queen, and look at the shoe!'), ('c2b', 't', 'The shoe does not fit! It was not the queen!'),
    ('c3', 't', 'We are at the window! Tap it!'), ('c3b', 't', 'Wow! A shadow with wings! But look, the cook is asleep in the kitchen.'), ('c3c', 't', 'So it was not the cook! Then who is it?'),
    ('c4', 't', 'It is night. Tap the guard, and listen!'), ('thx', 'k2', 'Thank you!'), ('c4b', 't', 'A very small voice! But the silent guard never speaks. So who was that?'),
    ('end', 't', 'Bring the light! Tap, tap, tap!'), ('l1', 't', 'The shadow gets smaller!'), ('l2', 't', 'Smaller and smaller!'), ('l3', 't', 'A tiny dragon!'),
    ('d1', 'k2', 'Yes, I take the fudge! But I do not eat it.'), ('d2', 'k2', 'Every night I look at the hands of the guard. They say: I am hungry!'), ('d3', 't', 'Nobody else understood the silent guard!'),
    ('b1', 'a', 'I have something for the silent guard!'), ('b2', 't', 'Tap the guard to finish the word!'), ('b3', 'a', 'Badge! This badge is for you, my silent guard!'), ('b4', 't', 'And fudge for everybody!')]: line(k, sp, t)
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L)); print(len(L), 'lines')
