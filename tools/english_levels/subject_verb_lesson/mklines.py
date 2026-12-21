import re, html
s = open('scenes_sv.js').read()
SP = {'a2': 'm', 'g2m': 'm', 'k1': 'm', 'cm1': 'm', 'cm2': 'm', 'g3a': 'a', 'g8a': 'a', 'h4m': 'm', 'h5a': 'a', 'h6a': 'a', 'i3m': 'm', 'i6a': 'a'}
out = []; seen = set()
for m in re.finditer(r'\[\s*"(\w+)",\s*"((?:[^"\\]|\\.)*)"', s):
    k, t = m.group(1), m.group(2)
    if k in seen or not t: continue
    if not re.match(r'^(a|b|c|d|e|f|g|h|i|k|z)\w*\d', k): continue
    seen.add(k)
    t = re.sub(r'<[^>]+>', '', t.replace('\\"', '"'))
    t = t.replace(' ____.', ' ____ .')
    t = html.unescape(t).replace(' → ', ', ').replace(' ____ ', ' ... ').replace('____', '...')
    out.append(f'{k}|{SP.get(k, "t")}|{t}')
open('lines.txt', 'w').write('\n'.join(out) + '\n')
print(len(out))
