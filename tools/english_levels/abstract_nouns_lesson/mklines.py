import re, html
s = open('scenes_ab.js').read()
SP = {'a2': 'v', 'a5': 'v', 'b8': 'v', 'c8': 'v', 'a6': 'm', 'c2': 'm', 'k3': 'm', 'k2': 'a'}
out = []; seen = set()
for m in re.finditer(r'\[\s*"(\w+)",\s*"((?:[^"\\]|\\.)*)"', s):
    k, t = m.group(1), m.group(2)
    if k in seen or not t: continue
    if not re.match(r'^(a|b|c|d|e|f|g|k|z)\w*\d', k): continue
    seen.add(k)
    t = re.sub(r'<[^>]+>', '', t.replace('\\"', '"'))
    t = t.replace(' ____.', ' ____ .')
    t = html.unescape(t).replace(' → ', ', ').replace(' ____ ', ' ... ').replace('____', '...')
    t = re.sub(r'\by to i\b', 'Y to I', t); t = re.sub(r'\bin y\b', 'in Y', t)
    out.append(f'{k}|{SP.get(k, "t")}|{t}')
open('lines.txt', 'w').write('\n'.join(out) + '\n')
print(len(out))
