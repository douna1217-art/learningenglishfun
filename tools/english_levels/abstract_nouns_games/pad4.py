# Game 4 sentences: the voice reads the sentence with "..." where the gap is; this puts a real pause there
# (about 0.9 s of silence between the words around the gap) and shifts the word timings to match. Run after genwb.py.
import json, subprocess, os
D = json.load(open('data.json')); WB = json.load(open('wb.json'))
PAUSE = 900
for it in D['G4']:
    k = it['say'][0]
    if WB.get('_pad_' + k) == WB.get('_t_' + k): continue
    n = len(it['s'].split('___')[0].split()); w = WB[k]
    if n >= len(w): continue  # the gap ends the sentence: the voice stops there anyway
    cut = (w[n - 1][1] + w[n][1]) // 2 + 120 if n else 0
    if n: cut = min(cut, w[n][1] - 40)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', k + '.mp3', '-f', 'lavfi', '-t', str(PAUSE / 1000), '-i', 'anullsrc=r=24000:cl=mono',
                    '-filter_complex', '[0]atrim=0:%.3f,asetpts=PTS-STARTPTS[a];[0]atrim=%.3f,asetpts=PTS-STARTPTS[b];[a][1][b]concat=n=3:v=0:a=1' % (cut / 1000, cut / 1000),
                    '-b:a', '48k', 'tmp_' + k + '.mp3'], check=True)
    os.replace('tmp_' + k + '.mp3', k + '.mp3')
    WB[k] = [[t, o + (PAUSE if o >= cut else 0)] for t, o in w]
    WB['_pad_' + k] = WB['_t_' + k]
    print(k, 'pause at', cut)
json.dump(WB, open('wb.json', 'w'))
