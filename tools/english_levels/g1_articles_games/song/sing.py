# The Dixieland song of the party in What Is Under the Cloth? (our own words, beat and tune): a street band with a swinging two-beat. The tuba walks on one and three, the banjo strums on two and four, a trumpet answers after every line, a woodblock ticks. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.3; INTRO = 8; TOTAL = 69
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 3 # the band plays in E flat, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('apple', 'andrew', 0, [[0.9, 'G4'], [2.4, 'C5', 'E5'], [0.8, 'D5'], [2.2, 'C5']]),
      ('egg', 'ana', 8, [[0.8, 'B4'], [1.7, 'D5'], [2.0, 'B4', 'A4'], [2.2, 'G4']]),
      ('tap', 'emma', 16, [[0.8, 'G4'], [1.7, 'E5'], [1.5, 'C5'], [1.5, 'C5'], [1.7, 'E5']]),
      ('crack', 'andrew', 24, [[0.8, 'D5'], [1.6, 'B4'], [1.2, 'B4'], [1.8, 'D5'], [1.9, 'D5']]),
      ('sun', 'ana', 32, [[0.8, 'E5'], [2.2, 'E5'], [0.9, 'D5'], [0.8, 'C5'], [2.4, 'A4']]),
      ('moon', 'brian', 40, [[0.8, 'A4'], [2.2, 'C5'], [1.3, 'A4'], [1.2, 'C5'], [2.0, 'F5']]),
      ('all6', 'ava', 48, [[1.6, 'G4'], [1.6, 'B4'], [1.6, 'G4'], [2.2, 'C5']]),
      ('come', 'ana', 56, [[1.3, 'C5'], [1.8, 'E5'], [0.9, 'D5'], [1.0, 'B4'], [2.2, 'C5']])]
CH = ['C', 'C', 'G', 'C', 'G', 'F', 'F', 'G', 'C', 'C']
CHD = dict(C=(60, 64, 67, 72), G=(59, 62, 65, 71), F=(60, 65, 69, 72)); RT = dict(C=(36, 43), G=(43, 38), F=(41, 36))
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(13); n = INTRO + 64
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    def clap():
        y = np.zeros(int(.2 * SR))
        for d in (0, .011, .022): p = int(d * SR); u = U(.17); y[p:p + len(u)] += flt(nz(.17), 900, 3600) * np.exp(-u * (85 if d < .02 else 32))
        return y
    def pluck(m, d, mute=.4985, top=5200):
        k = int(SR / hz(m + KEY)); y = np.zeros(int(d * SR)); b = flt(rng.uniform(-1, 1, k), 1, top)
        for i in range(len(y)): y[i] = b[i % k]; b[i % k] = mute * (b[i % k] + b[(i + 1) % k])
        return y / (np.abs(y).max() + 1e-9) * np.minimum(1, (d - U(d)[:len(y)]) / .03)
    def strum(c, d, up): # five strings one after the other
        y = np.zeros(int((d + .08) * SR)); S = CHD[c][::-1] if up else CHD[c]
        for i, m in enumerate(S): z = pluck(m, d); p = int(i * .011 * SR); y[p:p + len(z)] += z
        return y / 3
    def bass(m, d): u = U(d); f = hz(m + KEY); return (np.sin(2 * np.pi * f * u) + .6 * np.sin(4 * np.pi * f * u) + .3 * np.sin(6 * np.pi * f * u) + .12 * np.sin(8 * np.pi * f * u)) * np.exp(-u * 4.2) * np.minimum(1, u / .005) * np.minimum(1, (d - u) / .03)
    def trump(m, d): # one trumpet: bright, a quick scoop, a little shake on long notes
        u = U(d); f = hz(m + KEY) * (1 - .035 * np.exp(-u * 40)) * (1 + .007 * np.sin(2 * np.pi * 6 * u) * np.clip((u - .18) / .12, 0, 1)); p = 2 * np.pi * np.cumsum(f) / SR
        y = sum(np.sin(h * p) * (h ** -.55) * np.exp(-((h - 3) / 5.) ** 2) for h in range(1, 12)); return y / 2.6 * np.minimum(1, u / .014) * np.minimum(1, (d - u) / .04)
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    def two(m, b, d, g): put(once(('t', m, d), lambda: trump(m, d * BEAT * .92)), b, g); lo = {72: 67, 74: 71, 76: 72, 77: 74, 79: 76, 81: 77, 83: 79, 84: 79, 71: 67, 69: 65, 67: 64}[m]; put(once(('t', lo, d), lambda: trump(lo, d * BEAT * .92)), b + .02, g * .7)
    def tuba(m, d): u = U(d); f = hz(m + KEY); return sum(np.sin(2 * np.pi * h * f * u) * g for h, g in ((1, 1), (2, .8), (3, .45), (4, .22), (5, .1))) * np.minimum(1, u / .018) * np.minimum(1, (d - u) / .05) * np.exp(-u * 1.6) * .6
    def block(f): u = U(.09); return (np.sin(2 * np.pi * f * u) + .5 * np.sin(2 * np.pi * f * 1.51 * u)) * np.exp(-u * 60)
    def cym(d): return flt(nz(d), 5000, 11000) * np.exp(-U(d) * (30 if d < .2 else 6))
    SW = .64 # the swing: the second half of a beat comes late
    for bar in range(n // 4):
        c = CH[min(len(CH) - 1, bar // 2)]; b = bar * 4
        put(once(('b', c, 0), lambda: tuba(RT[c][0], .42)), b, .62); put(once(('b', c, 1), lambda: tuba(RT[c][1], .42)), b + 2, .55)
        for z, up, g in ((1, 0, .34), (3, 0, .34), (3 + SW, 1, .2)): put(once((c, up), lambda: strum(c, .2 if up else .26, up)), b + z, g)
        for z in (0, 1, 1 + SW, 2, 3, 3 + SW): put(once(('w', z % 2 == 0), lambda: block(1150 if z % 2 == 0 else 860)), b + z, .1)
        for z in (1, 3): put(once('cy', lambda: cym(.12)), b + z, .1)
        if bar > 1: put(once('cl', clap), b + 1, .1); put(once('cl', clap), b + 3, .1)
    def lick(b, L, g): # one trumpet
        for z, d, m in L: put(once(('t', m, d), lambda: trump(m, d * BEAT * .92)), b + z, g)
    lick(0, ((0, .6, 67), (SW, .4, 69), (1, 1, 72), (2, .6, 76), (2 + SW, .4, 74), (3, 1, 72), (4, .6, 76), (4 + SW, .4, 77), (5, 1, 79), (6, .6, 76), (6 + SW, .4, 74), (7, .8, 71)), .2)
    ANS = dict(C=((6.6, .5, 72), (7.2, .7, 76)), G=((6.6, .5, 71), (7.2, .7, 74)), F=((6.6, .5, 69), (7.2, .7, 72)))
    for i in range(7): lick(INTRO + i * 8, ANS[CH[i + 1]], .11)
    lick(n, ((0, .6, 79), (SW, .4, 77), (1, .6, 76), (1 + SW, .4, 74), (2, 1.8, 84)), .2)
    for z in (0, 2): put(strum('C', .5, 0), n + z, .45); put(tuba(36, .5), n + z, .6)
    put(cym(.7), n + 2, .2)
    return o
