import json, re, subprocess, os
W = json.load(open('wb.json')); P = 1000
for l in open('lines.txt'):
    if not l.strip(): continue
    k, sp, t = l.strip().split('|', 2)
    if ' ... ' not in t or W.get('_p_' + k) == t: continue
    n = len(re.findall(r"[A-Za-z']+", t.split(' ... ')[0]))
    wb = W[k]
    if n >= len(wb): W['_p_' + k] = t; continue
    at = (wb[n][1] - 120) / 1000
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', k + '.mp3', '-filter_complex',
        f'[0]atrim=0:{at},asetpts=PTS-STARTPTS[a];[0]atrim={at},asetpts=PTS-STARTPTS[b];anullsrc=r=24000:cl=mono,atrim=0:{P/1000}[s];[a][s][b]concat=n=3:v=0:a=1',
        '-ar', '24000', '-ac', '1', '-b:a', '48k', k + '.p.mp3'], check=True)
    os.replace(k + '.p.mp3', k + '.mp3')
    for i in range(n, len(wb)): wb[i][1] += P
    W['_p_' + k] = t; print(k, wb[n][0], at)
json.dump(W, open('wb.json', 'w'))
