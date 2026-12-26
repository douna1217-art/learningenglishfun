import re
s=open('say.py').read(); s=re.sub(r"T=dict\(.*\)","T=dict(my='My shoe!',your='Your shoe!',his='His shoe!',her='Her shoe!',its='Its shoe!',our='Our shoes!',their='Their shoes!',stomp='Stomp, stomp, stomp!')",s); open('say.py','w').write(s)
s=open('sing.py').read(); i=s.index('def band'); 
h='''# The Irish jig of Whose Little Shoe? (our own words, beat and tune): 6/8 time, a fiddle and a tin whistle, a hand drum, a strummed guitar and stomping shoes. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.5; INTRO = 4; TOTAL = 36
def tim(b): return b * BEAT
N = dict(D4=62, E4=64, Fs4=66, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, Fs5=78, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('my', 'ana', 0, [[.9, 'G4'], [1.3, 'B4']]),
      ('your', 'ana', 4, [[.9, 'A4'], [1.3, 'C5']]),
      ('his', 'emma', 8, [[.9, 'B4'], [1.3, 'D5']]),
      ('her', 'andrew', 12, [[.9, 'D5'], [1.3, 'A4']]),
      ('its', 'ana', 16, [[.9, 'B4'], [1.3, 'G4']]),
      ('our', 'ava', 20, [[.9, 'C5'], [1.3, 'E5']]),
      ('their', 'brian', 24, [[.9, 'D5'], [1.3, 'A4']]),
      ('stomp', 'ana', 28, [[1, 'B4'], [1, 'A4'], [1.1, 'G4']])]
CH = 'G G D G D G C D G G'.split()
CHD = dict(G=(55, 59, 62, 67), D=(57, 62, 66, 69), C=(55, 60, 64, 67)); RT = dict(G=43, D=38, C=36)
# a bar is two beats of three; [beat, thirds] eighths in the fiddle: the intro, the answer after every line, the end
INT = [67, 71, 74, 79, 78, 76, 74, 76, 74, 71, 69, 66]
ANS = [[79, 78, 79, 74, 71, 67], [76, 78, 79, 78, 76, 74], [81, 78, 74, 78, 81, 78], [79, 74, 71, 74, 71, 67], [78, 76, 74, 76, 78, 81], [79, 83, 81, 79, 76, 72], [74, 76, 78, 81, 78, 74], [74, 76, 78, 79, 79, 79]]
FIN = [79, 78, 76, 74, 76, 78, 79]
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(7); n = INTRO + 32; E = BEAT / 3
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def low(y, c): f = np.fft.rfft(y); h = np.fft.rfftfreq(len(y), 1 / SR); return np.fft.irfft(f / (1 + (h / c) ** 4), len(y))
    def bod(f=85): u = U(.22); return np.sin(2 * np.pi * (f * u + 1.6 * (1 - np.exp(-u * 30)))) * np.exp(-u * 15) + low(nz(.22), 900) * np.exp(-u * 60) * .5
    def stamp(): u = U(.16); return np.sin(2 * np.pi * (62 * u + 1.5 * (1 - np.exp(-u * 45)))) * np.exp(-u * 24) + low(nz(.16), 2400) * np.exp(-u * 48) * .9
    def fid(m, d): # a bowed string: many overtones, a little scratch at the start
        u = U(d); f = hz(m) * (1 + .004 * np.sin(2 * np.pi * 5.6 * u) * np.minimum(1, u / .1)); p = 2 * np.pi * np.cumsum(f) / SR; y = sum(np.sin(h * p + h) / h ** 1.15 * (1.5 if h in (3, 4) else 1) for h in range(1, 12)); return (y + low(nz(d), 5000) * np.exp(-u * 40) * .7) * np.minimum(1, u / .018) * np.minimum(1, (d - u) / .025) * (1 - .25 * u / d)
    def whi(m, d): u = U(d); p = 2 * np.pi * hz(m) * u; return (np.sin(p + .2 * np.sin(2 * np.pi * 6 * u)) + .22 * np.sin(2 * p) + .05 * nz(d)) * np.minimum(1, u / .012) * np.minimum(1, (d - u) / .02)
    def gtr(m, d): # a plucked string
        k = int(SR / hz(m)); y = np.zeros(int(d * SR)); b = rng.uniform(-1, 1, k)
        for i in range(len(y)): y[i] = b[i % k]; b[i % k] = .4965 * (b[i % k] + b[(i + 1) % k])
        return y * np.minimum(1, (d - U(d)[:len(y)]) / .03)
    G8 = {c: sum(np.pad(gtr(m, .42), (int(i * .009 * SR), 0))[:int(.42 * SR)] for i, m in enumerate(CHD[c])) for c in CHD}
    for b in range(n):
        c = CH[min(len(CH) - 1, b // 4)]; put(bod(), b, .6 if b % 2 == 0 else .42)
        for z, g in ((1 / 3, .1), (2 / 3, .26)): put(bod(150), b + z, g)
        put(G8[c], b, .1); put(G8[c], b + 2 / 3, .06); u = U(.34); f = hz(RT[c] + (0 if b % 2 == 0 else 7)) * u; put((np.sin(2 * np.pi * f) + .4 * np.sin(4 * np.pi * f)) * np.exp(-u * 5) * np.minimum(1, u / .006), b, .3)
        if b % 2: put(stamp(), b, .5)
    def tune(M, b, g=.055, w=0):
        for i, m in enumerate(M): d = E * (.98 if i < len(M) - 1 else 1.5); put(fid(m, d), b + i / 3, g); w and put(whi(m + 12, d * .8), b + i / 3, .05)
    tune(INT, 0, .06, 1)
    for i, M in enumerate(ANS): tune(M[-3:] if i == 7 else M, INTRO + i * 4 + (3 if i == 7 else 2.2), .058, 1)
    for z in range(3): put(stamp(), INTRO + 28 + z, 1.5); put(stamp(), INTRO + 28 + z + .02, .8)
    tune(FIN, n, .07, 1)
    for z in (0, 1, 2): put(bod(), n + z, .7); put(stamp(), n + z, .9)
    put(G8['G'], n + 2, .2)
    return o
'''
open('sing.py','w').write(h)
s=open('song.py').read(); s=s.replace('1.7*band','1.5*band'); open('song.py','w').write(s)
