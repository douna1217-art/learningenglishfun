# Items and voice lines of the four games of "Where Is Mo?" (under, behind, between, toward, beyond, Grade 1, L.1.1.i).
# The games only practise. The thing stays the same, only the place word differs; behind and beyond are never offered together.
import json, re
D = {'G1': [], 'G2': [], 'G3': [], 'G4': [], 'X': {}}; L = []; seen = {}; G = {}
def line(k, sp, en):
    assert k not in seen or seen[k] == en, (k, en, seen.get(k))
    if k not in seen: seen[k] = en; L.append((k, sp, en))
def ex(k, en, zh): line(k, 't', en); D['X'][k] = [k, en, zh]
TAG = dict(under='a', behind='b', between='c', beyond='d', toward='e')
def item(g, i, ans, opts, th, vt, q, **o): D['G%d' % g].append(dict(id=i, opts=opts, ans=ans, th=th, vt=vt, tag=TAG[ans], q=q, ro=opts, ra=ans, **o))
# game 1: hide from the goose
for i, a, w, th, e, z, q in [
    ('cart', 'behind', 'under', 'the cart', 'Under is below the cart, but behind is at the back of it, so tap the back of the cart!', 'under 是在车的下面；behind 是在车的后面，靠近车。点车的后面！', 'We are at the back of the cart. We hide \u2610 the cart!'),
    ('table', 'under', 'behind', 'the table', 'Behind is at the back of the table, but under is below it, so tap below the table!', 'behind 是在桌子的后面；under 是在桌子的下面。点桌子下面！', 'The table is over our heads. We hide \u2610 the table!'),
    ('hay', 'between', 'behind', 'the two haystacks', 'Behind is at the back of the haystacks, but between means one on each side, so tap the middle!', 'behind 是在草堆的后面；between 是两边各有一个，在它们中间。点中间！', 'One haystack is on each side. We hide \u2610 the two haystacks!'),
    ('boat', 'under', 'behind', 'the boat', 'Behind is at the back of the boat, but under is below it, so tap below the boat!', 'behind 是在船的后面；under 是在船的下面。点船下面！', 'The boat is over our heads. We hide \u2610 the boat!')]:
    vt = 'Hide %s %s!' % (a, th); line('q1_' + i, 't', vt); ex('e1_' + i, e, z); item(1, i, a, ['behind', 'between' if i == 'hay' else 'under'], th, vt, q)
# game 2: one flight; the ostrich calls by radio
for i, a, w, th, e, z, q in [
    ('bridge', 'under', 'behind', 'the bridge', 'Behind is at the back of the bridge, but under is below it, so fly below the bridge!', 'behind 是在桥的后面；under 是在桥的下面。从桥下面飞过去！', 'The bridge is over the balloon. The balloon flies \u2610 the bridge!'),
    ('towers', 'between', 'behind', 'the two towers', 'Behind is at the back of the towers, but between means one tower on each side, so fly to the middle!', 'behind 是在塔的后面；between 是两边各有一座塔。飞到两座塔的中间！', 'One tower is on each side. The balloon flies \u2610 the two towers!'),
    ('arch', 'behind', 'under', 'the rock', 'Under is below the rock, but behind is at the back of it, so fly to the back of the rock!', 'under 是在大石头的下面；behind 是在它的后面。飞到大石头后面！', 'The balloon flies at the back of the rock. The balloon flies \u2610 the rock!'),
    ('last', 'beyond', 'under', 'the bridge', 'Under is below the bridge, but beyond is far past it, so fly far away to the other side!', 'under 是在桥的下面；beyond 是过了桥，在那一边很远的地方。飞到远远的那一边！', 'The balloon flies far past the bridge, to the other side. The balloon flies \u2610 the bridge!')]:
    vt = 'Fly %s %s!' % (a, th); line('q2_' + i, 't', vt); ex('e2_' + i, e, z); item(2, i, a, [w, a] if i in ('bridge', 'towers') else [a, w], th, vt, q)
# game 3: the landing; the first word of opts is the right one
for i, a, w, th, who, vt, q in [
    ('pond', 'beyond', 'under', 'the pond', 'frog', 'Land beyond the pond!', 'The balloon lands far past the pond, on the other side. The balloon lands \u2610 the pond!'),
    ('trees', 'between', 'under', 'the two trees', 'owl', 'Land between the two trees!', 'One tree is on each side. The balloon lands \u2610 the two trees!'),
    ('fence', 'beyond', 'between', 'the two fences', 'hedgehog', 'Land beyond the two fences!', 'The balloon lands far past the two fences, on the other side. The balloon lands \u2610 the two fences!'),
    ('light', 'toward', 'under', 'the lighthouse', '', 'Go when the balloon flies toward the lighthouse!', 'The balloon is on the way to the lighthouse, not there yet. The balloon flies \u2610 the lighthouse!')]:
    line('q3_' + i, 't', vt); item(3, i, a, [a, w], th, vt, q, who=who)
ex('e3_pond_a', 'The balloon is not past the pond yet, and beyond is far past it, so wait for the other side, then tap!', '气球还没有过池塘；beyond 是过了池塘，在远远的那一边。等气球飞到那一边再点！')
ex('e3_pond_b', 'That is in the pond, but beyond is far past it, so wait for the other side, then tap!', '那里是池塘里；beyond 是过了池塘，在远远的那一边。等气球飞到那一边再点！')
ex('e3_trees_a', 'Between means one tree on each side, so wait for the middle, then tap!', 'between 是两边各有一棵树。等气球飞到两棵树的中间再点！')
ex('e3_fence_a', 'The balloon is not past the two fences yet, and beyond is far past them, so wait for the other side, then tap!', '气球还没有过两道篱笆；beyond 是过了篱笆，在远远的那一边。等气球飞到那一边再点！')
ex('e3_fence_b', 'That is between the two fences, but beyond is far past them, so wait for the other side, then tap!', '那里是两道篱笆的中间；beyond 是过了篱笆，在远远的那一边。等气球飞到那一边再点！')
ex('e3_light_a', 'Toward means on the way to it, so wait until the big arrow shows the lighthouse, then tap!', 'toward 是朝着它去，在路上。等大箭头指着灯塔的时候再点！')
# game 4: the child tells the friends where Mo is
for i, a, w, su, th, e, z, q in [
    ('barn', 'behind', 'under', 'Mo is', 'the barn!', 'Under is below the barn, but Mo is at the back of it, so we say behind the barn!', 'under 是在谷仓的下面；Mo 在谷仓的后面，所以说 behind the barn！', 'Mo is at the back of the barn. Mo is \u2610 the barn!'),
    ('wagon', 'under', 'behind', 'Mo is', 'the wagon!', 'Behind is at the back of the wagon, but Mo is below it, so we say under the wagon!', 'behind 是在马车的后面；Mo 在马车的下面，所以说 under the wagon！', 'The wagon is over Mo. Mo is \u2610 the wagon!'),
    ('river', 'beyond', 'under', 'Mo is', 'the river!', 'Under is below the river, but Mo is far away on the other side, so we say beyond the river!', 'under 是在河的下面；Mo 在河的那一边，很远，所以说 beyond the river！', 'Mo is far away, on the other side of the river. Mo is \u2610 the river!'),
    ('run', 'toward', 'under', 'Mo runs', 'the friends!', 'Under is below the friends, but Mo is on the way to the friends, so we say toward the friends!', 'under 是在朋友们的下面；Mo 正朝着朋友们跑，还在路上，所以说 toward the friends！', 'Mo is on the way to the friends, not there yet. Mo runs \u2610 the friends!')]:
    vt = '%s %s %s' % (su, a, th); line('a4_' + i, 't', vt); G['q4_' + i] = [su, th]; ex('e4_' + i, e, z); item(4, i, a, [a, w], th, vt, q)
for k, sp, t in [
    ('i1', 't', 'Mo flies away in the balloon! And look, a big goose comes! Listen, and tap the place to hide!'),
    ('i2', 't', 'The radio works! The ostrich can talk to Mo. Listen, and pull the balloon the right way!'),
    ('i3', 't', 'The frog, the owl, and the hedgehog want to go home. Listen, and tap when the balloon is in the right place!'),
    ('i4', 't', 'The balloon is down, but Mo hides again! You can see Mo. Tap the word, and help the friends!'),
    ('sh', 'v', 'Sh! The goose!'),
    ('fin1', 't', "The goose has Bolt's radio! The goose only wants to give the radio back!"), ('fin2', 't', 'A frog, an owl, and a hedgehog ride with Mo!'), ('fin3', 't', 'Everybody is home! Now Mo can land, too!'), ('fin4', 't', 'Mo is here! A big hug for Mo!'),
    ('f1', 't', 'Now we have the radio! Follow the balloon!'), ('f2', 't', 'The basket is full! Follow the balloon!'), ('f3', 't', 'The balloon comes down! Run!'),
    ('g0', 't', 'Now you hide the friends! Bolt closes both eyes.'), ('g1', 't', 'Where does the duck hide?'), ('g2', 't', 'Where does the cat hide?'), ('g3', 't', 'Where does the pig hide?'), ('g4', 't', 'Where does the frog hide?'),
    ('g5', 'w', 'One, two, three! Here I come!'), ('g6', 't', 'But where is the frog?'), ('g7', 't', "The frog is on Bolt's head!"), ('g8', 't', 'And look! The snail is at the cake!'), ('g9', 't', 'Now we sing and dance!'),
    ('tz1', 't', 'Tonight there is a big show! But oh, the wind mixes up all the pictures!'), ('tz2', 'm', 'Who comes first?')]: line(k, sp, t)
for w in ('duck', 'cat', 'pig', 'frog'):
    for p, t in (('tree', 'behind the tree'), ('bush', 'between the two bushes'), ('table', 'under the table'), ('cart', 'behind the cart')): line('s_%s_%s' % (w, p), 't', 'The %s is %s!' % (w, t))
al = [t for _, _, t in L] + [x[2] for x in D['X'].values()] + [q['q'] + ' ' + q['vt'] for g in ('G1', 'G2', 'G3', 'G4') for q in D[g]]
bad = re.compile(r"\b(he|she|him|her|his|hers|blank|will|in front|next to|above|before|during|after)\b|'ll", re.I); assert not [t for t in al if bad.search(t)], [t for t in al if bad.search(t)]
for g in ('G1', 'G2', 'G3', 'G4'):
    for q in D[g]: assert not {'behind', 'beyond'} <= set(q['opts']) and q['ans'] in q['opts']
json.dump(D, open('data.json', 'w'), ensure_ascii=False, indent=0); open('lines.txt', 'w').write('\n'.join('|'.join(x) for x in L) + '\n'); json.dump(G, open('gaps.json', 'w')); print(len(L), 'lines', len(G))
