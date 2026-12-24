# Items and voice lines of the four games of "Who Took the n't?" (contractions with not, Grade 2, L.2.2.c).
# The games only practise: a short task, no rule before the child has tried, one sentence after a mistake, nothing to read after a right answer. Example sentences have no Chinese.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def ex(k, en, zh): D['X'][k] = [line('x_' + k, 't', en), en, zh]
cap = lambda z: z[0].upper() + z[1:]
# ---------- game 1: Frog Crossing. Which letter leaves? ----------
for k, a, w in (('isnt', 'is', "isn't"), ('didnt', 'did', "didn't"), ('doesnt', 'does', "doesn't"), ('cant', 'can', "can't")):
    two = k == 'cant'
    D['G1'].append(dict(id=k, a=a, w=w, two=two, l=line('l_' + k, 't', '%s not.' % cap(a)), s=line('s_' + k, 't', cap(w) + '!'), q='%s not → one short word. Which %s out?' % (a, 'letters go' if two else 'letter goes'),
        ans='n and o' if two else 'o', opts=['n and o', 'o and t', 'n and t'] if two else ['o', 'n', 't'], vt='%s not → %s. The apostrophe takes the place of %s.' % (a, w, 'n and o' if two else 'the letter o')))
ex('first', 'The first word stays whole. Look at the word not.', '第一个词不变。看看 not 这个词。')
ex('n', 'The letter n stays in the short word. Another letter goes out.', '短词里还有 n，出去的是另一个字母。')
ex('t', 'The letter t stays in the short word. Another letter goes out.', '短词里还有 t，出去的是另一个字母。')
# ---------- game 2: Save Dad! Is the sign true, or does it need n't? ----------
def g2(id, a, v, b, need, en, zh):
    yes, no = '%s %s %s.' % (a, v, b), "%s %sn't %s." % (a, v, b)
    D['G2'].append(dict(id=id, a=a, v=v, b=b, need=need, p=line('p_' + id, 't', yes), f=line('f_' + id, 't', no if need else yes), q='Which sentence is true?' , ans=no if need else yes, opts=[yes, no], vt=en)); ex(id, en, zh)
g2('bench', 'The bench', 'is', 'dry', 1, 'The bench is still wet. This sign needs is not: isn\'t.', '长椅还是湿的，牌子上要说 is not，也就是 isn\'t。')
g2('tea', 'The tea', 'is', 'hot', 0, 'Look at the steam. The tea is hot, so the sign is right.', '看，茶在冒热气，牌子本来就说对了。')
g2('bees', 'The bees', 'are', 'asleep', 1, 'The bees are awake. This sign needs are not: aren\'t.', '蜜蜂都醒着，牌子上要说 are not，也就是 aren\'t。')
g2('bridge', 'The bridge', 'is', 'broken', 1, 'The bridge is fine. This sign needs is not: isn\'t.', '桥好好的，牌子上要说 is not，也就是 isn\'t。')
g2('chairs', 'The benches', 'are', 'dry', 0, 'No wet paint here. The benches are dry, so the sign is right.', '这里没有湿油漆，牌子本来就说对了。')
D['G2'][0]['pic'] = 'white wet paint'; D['G2'][1]['pic'] = 'steam'; 
for i, t in enumerate(['The bench is wet.', 'The cup is full of steam.', 'The bees are awake.', 'The bridge is new and strong.', 'There is no paint on the benches.']): D['G2'][i]['q'] = t + ' Which sign is right?'
# ---------- game 3: Magic Beanstalk ----------
def g3(id, a, w, b, o, q=None):
    D['G3'].append(dict(id=id, a=a, w=w, b=b, o=o, p=line('p_' + id, 't', '%s ... %s.' % (a, b)), f=line('f_' + id, 't', '%s %s %s.' % (a, w, b)), q='%s ☐ %s.' % (a, b), ans=w, opts=o, vt='%s %s %s.' % (a, w, b)))
g3('fish', 'Fish', "can't", 'walk', ["can't", "isn't", "aren't"]); g3('turtle', 'The turtle', "doesn't", 'run', ["doesn't", "don't", "isn't"])
g3('ducks', 'Ducks', "don't", 'wear shoes', ["don't", "doesn't", "aren't"]); g3('bunny', 'The bunny', "won't", 'come out', ["won't", "don't", "aren't"])
ex('be', "Isn't and aren't do not fit in front of an action like this.", "这里说的是一个动作，前面不能用 isn't 或 aren't。")
ex('dont', "Don't is for more than one animal. Here is only one.", "Don't 说的是不止一只动物，这里只有一只。")
ex('doesnt', "Doesn't is for one animal. Here are more than one.", "Doesn't 说的是一只动物，这里不止一只。")
# ---------- game 4: My Funny Garden. The child makes the rules ----------
AN = dict(frog='Frogs', duck='Ducks', bear='Bears', cat='Cats'); AC = ['sing', 'dance', 'jump', 'sleep']
for k, w in AN.items(): line('b_who_' + k, 't', w + " don't drive here!"); line('q_who_' + k, 't', w + ' ... drive here!')
for v in AC[:3]: line('b_cat_' + v, 't', "The dog doesn't %s here!" % v); line('q_cat_' + v, 't', 'The dog ... %s here!' % v)
for v in AC: line('b_you_' + v, 't', "You can't %s here!" % v); line('q_you_' + v, 't', 'You ... %s here!' % v)
line('b_we', 'm', "We aren't sad here!"); line('q_we', 'm', 'We ... sad here!')
D['G4'] = [dict(id='who', w="don't", o=["don't", "doesn't", "isn't"], q='Frogs ☐ drive here!', ans="don't", opts=["don't", "doesn't", "isn't"], vt="Frogs don't drive here!"),
    dict(id='cat', w="doesn't", o=["doesn't", "don't", "aren't"], q='The dog ☐ sing here!', ans="doesn't", opts=["doesn't", "don't", "aren't"], vt="The dog doesn't sing here!"),
    dict(id='you', w="can't", o=["can't", "isn't", "doesn't"], q='You ☐ sleep here!', ans="can't", opts=["can't", "isn't", "doesn't"], vt="You can't sleep here!"),
    dict(id='we', w="aren't", o=["aren't", "isn't", "don't"], q='We ☐ sad here!', ans="aren't", opts=["aren't", "isn't", "don't"], vt="We aren't sad here!")]
ex('you2', "Doesn't goes with one animal or one person, but not with you.", "Doesn't 说的是一只动物或一个人，不能跟 you 一起用。")
ex('we1', "Isn't is for only one. We are more than one.", "Isn't 只说一个，we 是不止一个。")
ex('we2', "Sad is not an action, so don't does not fit here.", "Sad 不是动作，前面不能用 don't。")
# ---------- tasks, clues, the end ----------
for k, sp, t in [('guess', 't', "Every n't is gone! Who took them? Guess!"), ('g_bird', 't', 'A bird? We will see!'), ('g_bunny', 't', 'A bunny? We will see!'), ('g_snail', 't', 'A snail? We will see!'),
    ('i1', 't', 'Help the frog over the pond! Tap the letter that goes out!'), ('i1b', 't', 'This time, two letters go out!'), ('i2', 't', "Save Dad! Is the sign right, or does it need n't?"), ('i3', 't', 'Grow the beanstalk! Turn on the right water pipe!'), ('i4', 't', 'This is your garden. Make your own funny rules!'),
    ('pwho', 't', 'Who drives into your garden?'), ('pcat', 't', 'What does the dog do?'), ('pyou', 't', 'What does the bear do?'), ('pwe', 't', 'Who lives in your garden?'), ('no1', 'v', 'Oops! Sorry!'), ('no2', 'v', 'Oh! The sign!'),
    ('c1', 't', 'Look, a leaf! Tap it!'), ('c1b', 't', 'Tiny bites! Somebody small was hungry.'), ('c2', 't', 'What is this? A long, soft thread! Follow it!'), ('c2b', 't', 'It goes up into the tree!'),
    ('c3', 't', 'Something is under this big leaf! Tap it!'), ('c3b', 't', "A little bed made of n't! Somebody slept here."), ('c4', 't', 'Look up! What is on the branch? Tap it!'), ('c4b', 't', 'It moves! Somebody is inside!'),
    ('end', 't', 'Open it! Tap, tap, tap!'), ('e1', 't', 'Crack!'), ('e2', 't', 'I see something orange!'), ('e3', 't', 'A butterfly!'), ('e4', 'k2', "I was a little caterpillar. The sign said: The caterpillar can't fly. That made me so sad!"), ('e5', 'k2', "So I took every n't. I am sorry!"), ('e6', 'k2', "But look, now I can fly! Here are your n't signs!"), ('e7', 't', 'The bites, the thread and the bed: it was the caterpillar!')]: line(k, sp, t)
for g, t in zip(('G1', 'G2', 'G3', 'G4'), 'abcd'):
    for x in D[g]: x['tag'] = t; assert x['ans'] in x['opts']
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L)); print(len(L), 'lines')
