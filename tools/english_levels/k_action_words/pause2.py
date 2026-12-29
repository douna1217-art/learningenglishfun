# "Say it with me!": 1.5 s of silence before every name after the first one, so the child can repeat it
import json, os, subprocess
W = json.load(open('wb.json'))
for k, first in (('f0', 13), ('f1', 1)):
    t = W.get('_t_' + k)
    if W.get('_q_' + k) == t: continue
    wb = W[k]; add = 1500; C = [(wb[i][1] - 60) / 1000 for i in range(first, len(wb))]; f = ''; p = 0; parts = ''
    for i, c in enumerate(C + [None]):
        f += f'[0]atrim={p}' + (f':{c}' if c else '') + f',asetpts=PTS-STARTPTS[a{i}];'; parts += f'[a{i}]'
        if c: f += f'anullsrc=r=24000:cl=mono,atrim=0:{add/1000}[s{i}];'; parts += f'[s{i}]'; p = c
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', k + '.mp3', '-filter_complex', f + parts + f'concat=n={2*len(C)+1}:v=0:a=1', '-ar', '24000', '-ac', '1', '-b:a', '48k', k + '.p.mp3'], check=True); os.replace(k + '.p.mp3', k + '.mp3')
    for j, i in enumerate(range(first, len(wb))): wb[i][1] += add * (j + 1)
    W['_q_' + k] = t; print(k, wb)
json.dump(W, open('wb.json', 'w'))
