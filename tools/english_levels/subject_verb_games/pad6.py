# real one-second pause at the gap of every sentence line; run after genwb.py
import json, subprocess, os
D = json.load(open('data.json')); WB = json.load(open('wb.json')); P = 1000
for g in ('G1', 'G2', 'G3', 'G4'):
    for it in D[g]:
        k = it['say'][0]
        if WB.get('_pad_' + k) == WB.get('_t_' + k): continue
        n = len(it['s'].split('___')[0].split()); w = WB[k]
        if n >= len(w): continue            # the gap ends the sentence
        cut = min((w[n-1][1] + w[n][1]) // 2 + 120, w[n][1] - 40) if n else 0
        sil = ['-f', 'lavfi', '-t', str(P / 1000), '-i', 'anullsrc=r=24000:cl=mono']
        f = '[0]atrim=0:%.3f,asetpts=PTS-STARTPTS[a];[0]atrim=%.3f,asetpts=PTS-STARTPTS[b];[a][1][b]concat=n=3:v=0:a=1' % (cut/1000, cut/1000) if n else '[1][0]concat=n=2:v=0:a=1'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', k + '.mp3'] + sil + ['-filter_complex', f, '-b:a', '48k', 'tmp.mp3'], check=True)
        os.replace('tmp.mp3', k + '.mp3'); WB[k] = [[t, o + (P if o >= cut else 0)] for t, o in w]; WB['_pad_' + k] = WB['_t_' + k]
json.dump(WB, open('wb.json', 'w'))
print(sum(1 for k in WB if k.startswith('_pad_')), 'padded')
