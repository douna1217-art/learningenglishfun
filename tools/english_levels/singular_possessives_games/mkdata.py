# Items and voice lines of the four games of "The Sixth Bed" ('s for one owner, Grade 2, L.2.2.c).
# The games only practise: a short task, no rule before the child has tried, one sentence after a mistake, nothing to read after a right answer. Example sentences have no Chinese.
import json
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
    return k
def ex(k, en, zh): D['X'][k] = [line('x_' + k, 't', en), en, zh]
cap = lambda z: z[0].upper() + z[1:]
# ---------- game 1: Runaway Bone. Which word gets the tag 's? sw: the thing stands on the left ----------
for id, a, b, sw in (('dog', 'the dog', 'bone', 0), ('ben', 'Ben', 'sandwich', 1), ('bun', 'the bunny', 'carrot', 0), ('dad', 'Dad', 'boot', 1)):
    D['G1'].append(dict(id=id, a=a, b=b, sw=sw, w=a + "'s " + b, p=line('p1_' + id, 't', '%s, %s.' % ((b, a) if sw else (a, b))), f=line('f1_' + id, 't', cap(a) + "'s " + b + '!'), q="%s · %s: who gets the tag 's?" % (a, b), ans=a, opts=[a, b], vt="%s's %s" % (cap(a), b)))
    ex('g1' + id, 'The %s is not the owner. The %s belongs to %s.' % (b, b, a), {'dog': '骨头不是主人，骨头是小狗的。', 'ben': '三明治不是主人，三明治是 Ben 的。', 'bun': '胡萝卜不是主人，胡萝卜是兔子的。', 'dad': '靴子不是主人，靴子是 Dad 的。'}[id])
# ---------- game 2: Bubble Bath. dogs or dog's? The picture decides ----------
def g2(id, pre, w, post, en, zh, pic):
    s = '%s %s %s' % (pre, w, post); D['G2'].append(dict(id=id, pre=pre, w=w, post=post, p=line('p2_' + id, 't', s), q='%s %s ☐ %s' % (pic, pre, post), ans=w, opts=['dogs', "dog's"], vt=s)); ex('g2' + id, en, zh)
g2('play', 'The', 'dogs', 'play in the bath.', 'I see three dogs. This word only means more than one. No apostrophe!', '有三只小狗，这里只是说“不止一只”，不用撇号。', 'Three dogs play.')
g2('nose', 'The', "dog's", 'nose is white.', 'The nose belongs to one dog. The owner needs apostrophe s!', '鼻子是一只小狗的，主人后面要加撇号和 s。', 'One dog has a white nose.')
g2('jump', 'Two', 'dogs', 'jump in.', 'Two dogs jump. This word only means more than one. No apostrophe!', '两只小狗在跳，这里只是说“不止一只”，不用撇号。', 'Two dogs jump.')
g2('towel', 'The', "dog's", 'towel is red.', 'The towel belongs to one dog. The owner needs apostrophe s!', '毛巾是一只小狗的，主人后面要加撇号和 s。', 'One dog has a red towel.')
g2('sing', 'The', 'dogs', 'sing a song.', 'Three dogs sing. This word only means more than one. No apostrophe!', '三只小狗在唱歌，这里只是说“不止一只”，不用撇号。', 'Three dogs sing.')
# ---------- game 3: Tug-of-War. The pattern shows the owner; the name alone does not own it ----------
def g3(id, own, thing, other, pat):
    o = own + "'s"; D['G3'].append(dict(id=id, own=own, other=other, thing=thing, w=o, o=[o, other + "'s", own], p=line('p3_' + id, 't', 'It is ... %s!' % thing), f=line('f3_' + id, 't', 'It is %s %s!' % (o, thing)), q='%s It is ☐ %s.' % (pat, thing), ans=o, opts=[o, other + "'s", own], vt='It is %s %s.' % (o, thing)))
    ex('g3' + id, 'Look at the pictures. %s has the same pattern!' % own, '看看照片：谁有一样的花纹？')
    ex('g3n' + id, '%s is the owner. The owner needs apostrophe s!' % own, '%s 是主人，名字后面要加撇号和 s。' % own)
g3('coco', 'Coco', 'blanket', 'Lucky', 'Coco likes red with bones.'); g3('mia', 'Mia', 'scarf', 'Ben', 'Mia likes purple stripes.'); g3('lucky', 'Lucky', 'towel', 'Daisy', 'Lucky likes blue with stars.'); g3('dad', 'Dad', 'tie', 'Ben', 'Dad likes green with yellow stars.')
# ---------- game 4: My Puppy House ----------
NM = ['Biscuit', 'Noodle', 'Waffle']
for n in NM:
    k = n.lower(); line('n_' + k, 't', n + '!')
    for id, own, post in (('bed', 1, 'bed is soft.'), ('hat', 1, 'hat is funny.'), ('sleep', 0, 'is asleep.'), ('gone', 1, 'ball is gone!')):
        line('q4_%s_%s' % (id, k), 't', '... ' + post); line('f4_%s_%s' % (id, k), 't', '%s%s %s' % (n, "'s" if own else '', post))
    ex('what_' + k, "%s's what? Nothing belongs to %s here. Just say the name." % (n, n), '这里没有说 %s 的什么东西，只说名字就行。' % n)
    ex('own_' + k, '%s is the owner here. The owner needs apostrophe s!' % n, '%s 是主人，名字后面要加撇号和 s。' % n)
D['G4'] = [dict(id=i, own=o, post=p, tag='d', q='☐ ' + p, opts=['Noodle', "Noodle's"], ans="Noodle's" if o else 'Noodle', vt=("Noodle's " if o else 'Noodle ') + p) for i, o, p in (('bed', 1, 'bed is soft.'), ('hat', 1, 'hat is funny.'), ('sleep', 0, 'is asleep.'), ('gone', 1, 'ball is gone!'))]
# ---------- tasks, clues, the end ----------
for k, sp, t in [('guess', 't', 'Five puppies, but six beds! Who sleeps in the sixth bed? Guess!'), ('g_mo', 't', 'Mo? We will see!'), ('g_bolt', 't', 'Bolt? We will see!'), ('g_bird', 't', 'A bird? We will see!'),
    ('i1', 't', 'Throw the tag to the owner!'), ('i2', 't', 'Bath time! Look at the picture, and tap the right word!'), ('i3', 't', 'Somebody pulls behind the curtain! Whose blanket is it?'), ('i4', 't', 'This is your puppy house!'), ('ppup', 't', 'Pick your puppy!'), ('pname', 't', 'Pick a name!'), ('dad1', 'v', 'Hey! I am all wet!'), ('pull', 'm', 'Pull! Pull! Pull!'),
    ('c1', 't', 'Look, a bowl next to the sixth bed! Tap it and smell!'), ('c1b', 't', 'It smells like fish! Do puppies eat fish for breakfast?'), ('c2', 't', 'Little steps on top of the wall! Follow them!'), ('c2b', 't', 'Up so high? Puppies do not walk there!'),
    ('c3', 't', 'Now the curtain is still. Tap it!'), ('c3b', 't', 'Nobody is here! Just a ball of yarn.'), ('c4', 't', 'It is night. Listen! Tap the bed!'), ('bark', 'm', 'Woof! Woof! Meow?'), ('c4b', 't', 'Woof, woof, meow? What a funny puppy!'),
    ('end', 't', 'Turn on the light! Tap, tap, tap!'), ('e1', 't', 'I see long brown ears!'), ('e2', 't', 'Oh! The ears fall off!'), ('e3', 't', 'It is a kitten!'), ('e4', 'k2', 'I want to be friends with the puppies. So I made dog ears!'), ('e5', 'k2', 'I was cold, so I took your things for my bed. I am sorry!'), ('e6', 't', 'One name plate is not ready. Tap the tag!'), ('e7', 't', "The kitten's bed!"), ('e8', 't', 'Six beds, six friends! Welcome, little kitten!')]: line(k, sp, t)
for g, t in zip(('G1', 'G2', 'G3', 'G4'), 'abcd'):
    for x in D[g]: x['tag'] = t; assert x['ans'] in x['opts']
json.dump(D, open('data.json', 'w'), ensure_ascii=False); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L)); print(len(L), 'lines')
