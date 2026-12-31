# sentences with a pause where a word is missing (the voice never says "blank"): KEYa + one second + KEYb
import json, subprocess
G = json.load(open('gaps.json')); T = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
for k, P in G.items():
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', P[0] + '.mp3', '-i', P[1] + '.mp3', '-filter_complex', '[0]%s,apad=pad_dur=0.9[a];[1]%s[b];[a][b]concat=n=2:v=0:a=1,apad=pad_dur=0.2' % (T, T), '-ar', '24000', '-ac', '1', '-b:a', '48k', k + '.mp3'], check=True)
print(len(G), 'gaps')
