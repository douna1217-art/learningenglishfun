# The Afrobeat party at the school gate of What Will Dino Do? (our own words, beat and tune): a rolling drum kit, a shaker, congas, claps, a plucked guitar riff that never stops, a bass that talks and brass answers. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.52; INTRO = 4; TOTAL = 36
def tim(b): return b * BEAT
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 3 # the band plays in E flat, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('painted', 'brian', 0, [[1.5, 'G4', 'A4', 'G4'], [0.6, 'C5'], [1.2, 'D5', 'C5']]),
      ('dance', 'ana', 4, [[0.8, 'C5'], [0.5, 'A4'], [0.9, 'C5'], [0.4, 'A4'], [1.1, 'G4']]),
      ('sing', 'ava', 8, [[1.2, 'A4', 'C5', 'A4'], [0.4, 'G4'], [0.4, 'A4'], [0.6, 'C5'], [0.4, 'A4'], [0.8, 'D5']]),
      ('day', 'andrew', 12, [[1.2, 'G4', 'C5', 'C5'], [0.4, 'A4'], [0.3, 'A4'], [0.9, 'C5', 'D5'], [1.0, 'E5']]),
      ('jump', 'brian', 16, [[0.7, 'G4'], [0.7, 'A4'], [1.3, 'C5']]),
      ('play', 'ana', 20, [[0.6, 'D5'], [0.6, 'C5'], [1.2, 'D5']]),
      ('tom', 'emma', 24, [[1.7, 'C5', 'D5', 'C5'], [1.7, 'A4', 'C5', 'A4']]),
      ('hip2', 'ava', 28, [[0.9, 'C5'], [1.6, 'C5', 'D5']])]
CH = 'C C F C F C F G C C'.split()
CHD = dict(C=(60, 64, 67, 70), G=(59, 62, 67, 71), F=(57, 60, 65, 69)); RT = dict(C=36, G=43, F=41)
# sixteenths of one bar (0 = silent): two guitars talk to each other, the bass leaves holes
GT1 = [72, 0, 67, 70, 0, 72, 0, 75, 72, 0, 67, 70, 0, 67, 65, 0]
GT2 = [0, 0, 79, 0, 0, 0, 79, 0, 0, 77, 0, 0, 76, 0, 0, 77]
BAS = [0, None, None, 7, None, 10, None, 12, None, None, 0, None, 7, None, 10, None]
KIK = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0]; SNR = [0, 0, 0, .35, 1, 0, 0, .35, 0, .5, 0, 0, 1, 0, .4, 0]; CON = [0, 0, 1, 0, 0, 0, 2, 2, 0, 0, 1, 0, 0, 0, 2, 2]; CLP = [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0]
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(8); n = INTRO + 32
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    def kick(): u = U(.2); return np.sin(2 * np.pi * (58 * u + 3.6 * (1 - np.exp(-u * 34)))) * np.exp(-u * 15)
    def snare(): u = U(.16); return np.sin(2 * np.pi * 205 * u) * np.exp(-u * 32) * .6 + flt(nz(.16), 1300, 7000) * np.exp(-u * 30) * .8
    def shk(): u = U(.075); return flt(nz(.075), 4800, 10500) * np.minimum(1, u / .018) * np.exp(-u * 40)
    def conga(f): u = U(.24); return np.sin(2 * np.pi * (f * u + .9 * (1 - np.exp(-u * 40)))) * np.exp(-u * 17) + flt(nz(.24), 500, 2600) * np.exp(-u * 110) * .5
    def clap():
        y = np.zeros(int(.2 * SR))
        for d in (0, .011, .022): p = int(d * SR); u = U(.17); y[p:p + len(u)] += flt(nz(.17), 900, 3600) * np.exp(-u * (85 if d < .02 else 32))
        return y
    def pluck(m, d, mute=.4965): # a clean electric guitar string, damped with the hand
        k = int(SR / hz(m + KEY)); y = np.zeros(int(d * SR)); b = flt(rng.uniform(-1, 1, k), 1, 4200)
        for i in range(len(y)): y[i] = b[i % k]; b[i % k] = mute * (b[i % k] + b[(i + 1) % k])
        return y / (np.abs(y).max() + 1e-9) * np.minimum(1, (d - U(d)[:len(y)]) / .02)
    def bass(m, d): u = U(d); f = hz(m + KEY); return (np.sin(2 * np.pi * f * u) + .5 * np.sin(4 * np.pi * f * u) + .22 * np.sin(6 * np.pi * f * u)) * np.exp(-u * 5) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .02)
    def brass(m, d): # trumpets and saxophones together
        u = U(d); y = 0
        for c in (-6, 0, 7): f = hz(m + KEY + c / 100) * (1 - .03 * np.exp(-u * 45)); p = 2 * np.pi * np.cumsum(f) / SR; y = y + sum(np.sin(h * p) / h * np.exp(-u * h * .7) for h in range(1, 11))
        return y / 3 * np.minimum(1, u / .018) * np.minimum(1, (d - u) / .05)
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    K, S, H, C, A, B = kick(), snare(), shk(), clap(), conga(196), conga(294)
    for bar in range((n + 3) // 4):
        c = CH[min(len(CH) - 1, bar)]; tr = dict(C=0, F=5, G=-5)[c]
        for z in range(16):
            b = bar * 4 + z / 4
            put(H, b, [.2, .07, .13, .07][z % 4])
            if KIK[z]: put(K, b, .7)
            if SNR[z]: put(S, b, .26 * SNR[z])
            if CON[z]: put(A if CON[z] == 1 else B, b, .3)
            if CLP[z]: put(C, b, .2)
            if GT1[z] and bar != 1 or GT1[z] and z < 16: m = GT1[z] + (tr if tr > 0 else tr); put(once(('a', m), lambda: pluck(m, .2)), b, .17)
            if GT2[z]: m = GT2[z] + (0 if c != 'G' else -2); put(once(('b', m), lambda: pluck(m, .14, .494)), b, .1)
            if BAS[z] is not None: m = RT[c] + BAS[z]; put(once(('c', m), lambda: bass(m, .24)), b, .42)
    for b, M in ((0, (67, 72, 76)), (.75, (67, 72, 76)), (1.5, (69, 72, 77)), (2.5, (67, 72, 76)), (3, (70, 74, 79))): # the brass opens the party
        for m in M: put(brass(m, .2 if b < 3 else .42), b, .085)
    for i in range(8): # and answers after every line
        for z, M in ((3.25, (67, 72)), (3.5, (69, 74)), (3.75, (72, 76))) if i % 2 else ((3.5, (72, 76)), (3.75, (70, 74))):
            for m in M: put(brass(m, .13), INTRO + i * 4 + z, .06)
    for z in (0, .5, 1, 1.25, 1.5): put(K, n + z, .8); put(C, n + z, .5); [put(brass(m, .16 if z < 1.5 else 1.1), n + z, .1) for m in ((67, 72, 76) if z < 1 else (70, 74, 79) if z < 1.5 else (72, 76, 79, 84))]
    return o
