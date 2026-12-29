# Items and voice lines of the four games of "What Did the Monkey See?" (eight action words; Kindergarten, L.K.1.b).
# The child cannot read: every task is heard, the answer is the picture, the toy or the pair that does it. The word is shown only after a right pick.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}, 'T': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
W = ['run', 'jump', 'climb', 'kick', 'eat', 'clap', 'dance', 'sleep']; EM = dict(zip(W, '🏃 🦘 🧗 ⚽ 🍎 👏 💃 😴'.split()))
for w in W: line('x_' + w, 't', 'Oops! That was %s!' % w)
for w in ['run', 'climb', 'kick', 'eat', 'clap', 'dance']: line('w_' + w, 't', 'Oops! They %s!' % w)
for w in ['clap', 'kick', 'dance', 'jump']: line('n_' + w, 't', w.capitalize() + '!')
def item(g, w, q, yes, A):
    line('q%d_%s' % (g, w), 't', q); line('a%d_%s' % (g, w), 't', yes); assert w in A and not {'jump', 'dance'} <= set(A)
    D['G%d' % g].append(dict(id=w, vt=EM[w] + ' ' + w, tag='abcd'[g - 1], q=q, ro=[EM[x] + ' ' + x for x in A], ra=EM[w] + ' ' + w, A=A))
# game 1, the jungle path. A = the pictures from left to right
item(1, 'jump', 'Jump, little monkey! Jump!', 'Jump! Over the water!', ['climb', 'jump', 'kick'])
item(1, 'climb', 'Climb, little monkey! Climb!', 'Climb! Over the wall!', ['climb', 'eat', 'run'])
item(1, 'run', 'Run, little monkey! Run!', 'Run! Away from the melon!', ['clap', 'sleep', 'run'])
# game 2, the five toys (always the same five, always on the same places)
P = ['clap', 'eat', 'sleep', 'kick', 'dance']
item(2, 'kick', 'Wind up this toy: kick!', 'Kick! The ball flies up, and a hat falls down!', P)
item(2, 'dance', 'Wind up this toy: dance!', 'Dance! The shelf shakes, and a vest falls down!', P)
item(2, 'eat', 'Wind up this toy: eat!', 'Eat! The apple flies up, and a bow tie falls down!', P)
# game 3, the dark garden, always five pairs
item(3, 'sleep', 'They sleep. Find them!', 'They sleep! Wake up, rabbits! Come to the party!', ['run', 'eat', 'kick', 'sleep', 'climb'])
item(3, 'eat', 'They eat. Find them!', 'They eat! Come along to the party!', ['climb', 'clap', 'eat', 'run', 'kick'])
item(3, 'climb', 'They climb. Find them!', 'They climb! Come down, bears! Come to the party!', ['climb', 'run', 'dance', 'kick', 'clap'])
# game 4, the show: four groups of friends
item(4, 'clap', 'Show the monkey: clap!', 'Clap, clap! All together!', ['kick', 'clap', 'run', 'jump'])
item(4, 'dance', 'Show the monkey: dance!', 'Dance, dance! All together!', ['climb', 'run', 'clap', 'dance'])
item(4, 'jump', 'Show the monkey: jump!', 'Jump, jump! All together!', ['jump', 'kick', 'climb', 'clap'])
for k, t in [
    ('i1', "Today is the monkey's birthday! The party is behind the jungle. The parrot can see the way. Listen, and tap the right picture!"),
    ('i2', 'Look! Three presents! But they are high up on the shelf. The toys can help! Listen, and wind up the right toy!'),
    ('i3', 'Oh no! The lights are out! Take the lamp and look for the guests! Listen, and tap the right friends!'),
    ('i4', 'It is show time! The friends show the monkey what to do. Listen, and tap the right friends!'),
    ('fin1', 'Jump! Climb! Run! Here is the party!'), ('fin2', 'A hat, a vest, and a bow tie! Now the monkey is ready!'), ('fin3', 'The lights are on, and all the guests are here!'), ('fin4', 'What a great dance! You made it!'),
    ('f1', 'Here is the party tent! Look at all the toys!'), ('f2', 'Now the guests can come to the party!'), ('f3', 'Now the show can start! Open the curtain!'),
    ('free', 'Now you make a dance! Tap four times!'), ('more', 'What comes next?'), ('go', 'Here is your dance!'),
    ('g0', 'Look! Here comes the birthday cake!'), ('g1', 'Make a wish, little monkey! Tap the candles!'), ('g2', 'Happy birthday, Monkey!'), ('g3', 'And now, everybody, dance!'),
    ('tz1', 'Great job! You know all the action words!')]: line(k, 't', t)
al = [t for _, _, t in L]; bad = re.compile(r"\b(he|she|him|her|his|hers|blank|lunar|boss|runs|jumps|climbs|kicks|eats|claps|dances|sleeps)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
n = [it['id'] for g in range(1, 5) for it in D['G%d' % g]]; assert len(n) == 12 and set(n) == set(W), n
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump({}, open('gaps.json', 'w')); print(len(L), 'lines')
