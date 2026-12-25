# game 2: the real sentence with a car horn in the place of the noun (word times from wb.json)
import json, subprocess, numpy as np, soundfile as sf
SR = 24000; WB = json.load(open('wb.json')); D = json.load(open('data.json'))
def horn():
    o = []
    for d in (.17, .3): u = np.arange(int(d * SR)) / SR; y = sum(np.tanh(2.2 * np.sin(2 * np.pi * f * u)) for f in (349, 440)) * .5; o += [y * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .03), np.zeros(int(.05 * SR))]
    return np.concatenate(o)
for i in D['G2']:
    k = 'a2_' + i['id']; subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', k + '.mp3', '-ar', str(SR), '-ac', '1', 'h.wav'], check=True); x, _ = sf.read('h.wav'); w = WB[k]; print(w)
    a = int(w[1][1] / 1000 * SR); b = int((w[2][1] / 1000 - .01) * SR); 
    if i['v'] in ('dig', 'bark'): # the s of the plural noun must not be heard: start in the silence of the b or d
        e = np.sqrt(np.convolve(x ** 2, np.ones(240) / 240, 'same')); lo = b - int(.09 * SR); b = lo + int(np.argmin(e[lo:b + int(.09 * SR)])); print('cut', b / SR, w[2])
    f = int(.012 * SR); A = x[:a].copy(); A[-f:] *= np.linspace(1, 0, f); B = x[b:].copy(); B[:f] *= np.linspace(0, 1, f)
    y = np.concatenate([A, np.zeros(int(.04 * SR)), horn() * .22, np.zeros(int(.09 * SR)), B]); sf.write('h.wav', y, SR); subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'h.wav', '-b:a', '48k', 'q2_%s.mp3' % i['id']], check=True)
