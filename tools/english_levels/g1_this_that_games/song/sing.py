# The Hawaiian song of the party in What Is That? (our own words, beat and tune): a merry ukulele with the island strum (down, down up, up down up), a soft bass, a big hand drum, claps on two and four, a shaker; somebody whistles after a line. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.3; INTRO = 8; TOTAL = 69
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 3 # the band plays in E flat, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('shell', 'ana', 0, [[1.1, 'G4'], [1.9, 'A4'], [.6, 'C5'], [.8, 'C5'], [2.2, 'D5']]),
      ('star', 'andrew', 8, [[1, 'A4'], [1.7, 'E5'], [.6, 'D5'], [.6, 'C5'], [2.3, 'A4']]),
      ('drums', 'emma', 16, [[1, 'A4'], [1.7, 'C5'], [.6, 'C5'], [.8, 'A4'], [2.2, 'F5']]),
      ('birds', 'ava', 24, [[1, 'G4'], [1.6, 'B4'], [1, 'D5'], [.8, 'D5'], [2.2, 'G5']]),
      ('near', 'andrew', 32, [[1.2, 'G4'], [.8, 'A4'], [1.6, 'C5'], [1.2, 'C5'], [1.2, 'C5'], [1.4, 'E5']]),
      ('far', 'emma', 40, [[1.4, 'G4'], [.7, 'A4'], [1.5, 'B4'], [1.4, 'D5'], [.9, 'B4'], [1.6, 'C5']]),
      ('isit', 'brian', 48, [[.9, 'A4'], [.7, 'A4'], [2.6, 'C5'], [.9, 'A4'], [.7, 'A4'], [2, 'D5']]),
      ('point', 'ana', 56, [[1.7, 'C5'], [.6, 'C5'], [1, 'D5'], [.7, 'D5'], [.9, 'E5'], [.7, 'D5'], [1.7, 'C5']])]
CH = ['C', 'G', 'C', 'C', 'Am', 'Am', 'F', 'F', 'G', 'G', 'C', 'F', 'G', 'C', 'Am', 'G', 'F', 'G', 'C', 'C'] # one for every 4 beats
CHD = dict(C=(67, 60, 64, 72), Am=(69, 60, 64, 69), F=(69, 60, 65, 69), G=(67, 62, 67, 71)); RT = dict(C=(48, 43), Am=(45, 52), F=(41, 48), G=(43, 50))
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(14); n = INTRO + 64
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    def clap():
        y = np.zeros(int(.2 * SR))
        for d in (0, .011, .022): p = int(d * SR); u = U(.17); y[p:p + len(u)] += flt(nz(.17), 900, 3600) * np.exp(-u * (85 if d < .02 else 32))
        return y
    def pluck(m, d, mute=.4975, top=3600):
        k = int(SR / hz(m + KEY)); y = np.zeros(int(d * SR)); b = flt(rng.uniform(-1, 1, k), 1, top)
        for i in range(len(y)): y[i] = b[i % k]; b[i % k] = mute * (b[i % k] + b[(i + 1) % k])
        return y / (np.abs(y).max() + 1e-9) * np.minimum(1, (d - U(d)[:len(y)]) / .03)
    def strum(c, d, up):
        y = np.zeros(int((d + .08) * SR)); S = CHD[c][::-1] if up else CHD[c]
        for i, m in enumerate(S): z = pluck(m, d); p = int(i * .014 * SR); y[p:p + len(z)] += z
        return y / 2.6
    def bass(m, d): u = U(d); f = hz(m + KEY); return (np.sin(2 * np.pi * f * u) + .5 * np.sin(4 * np.pi * f * u) + .2 * np.sin(6 * np.pi * f * u)) * np.exp(-u * 3) * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .04)
    def whist(m, d): u = U(d); f = hz(m + 12 + KEY) * (1 - .05 * np.exp(-u * 26)) * (1 + .009 * np.sin(2 * np.pi * 5.6 * u) * np.clip((u - .15) / .1, 0, 1)); p = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(p) + .06 * np.sin(2 * p) + flt(nz(d), 2000, 5000) * .02) * np.minimum(1, u / .03) * np.minimum(1, (d - u) / .06)
    def drum(f0): u = U(.34); f = f0 * (1 + .9 * np.exp(-u * 34)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * 11) + flt(nz(.34), 300, 1500) * np.exp(-u * 70) * .4
    def shk(d): return flt(nz(d), 5200, 10500) * np.exp(-U(d) * 46) * np.minimum(1, U(d) / .012)
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    for bar in range(n // 8):
        for z, up, g in ((0, 0, .5), (2, 0, .4), (3, 1, .3), (5, 1, .34), (6, 0, .4), (7, 1, .3)): c = CH[min(len(CH) - 1, bar * 2 + (z >= 4))]; b = bar * 8 + z; put(once((c, up), lambda: strum(c, .55 if not up else .4, up)), b, g)
        for h in (0, 1): c = CH[min(len(CH) - 1, bar * 2 + h)]; put(once(('b', c, 0), lambda: bass(RT[c][0], .62)), bar * 8 + h * 4, .5); put(once(('b', c, 1), lambda: bass(RT[c][1], .4)), bar * 8 + h * 4 + 3, .34)
        for z, f, g in ((0, 82, .6), (3, 122, .26), (4, 82, .55), (5.5, 122, .2), (6, 122, .26)): put(once(('d', f), lambda: drum(f)), bar * 8 + z, g)
        for z in (2, 6): put(once('cl', clap), bar * 8 + z, .2)
        for z in range(16): put(once(('s', z % 2), lambda: shk(.09)), bar * 8 + z / 2, .09 if z % 4 == 2 else .045)
    def lick(b, L, g):
        for z, d, m in L: put(once(('w', m, d), lambda: whist(m, d * BEAT * .95)), b + z, g)
    lick(0, ((0, 1, 67), (1, 1, 72), (2, 1.5, 76), (3.5, .5, 74), (4, 1, 72), (5, 1, 74), (6, 1.6, 71)), .17)
    ANS = dict(C=((6.7, .5, 76), (7.3, .6, 79)), G=((6.7, .5, 74), (7.3, .6, 71)), F=((6.7, .5, 72), (7.3, .6, 77)), Am=((6.7, .5, 72), (7.3, .6, 76)))
    for i in (0, 1, 2): lick(INTRO + i * 8, ANS[CH[2 * i + 3]], .1)
    lick(n, ((0, .5, 79), (.5, .5, 76), (1, 1, 72), (2, 1.8, 84)), .16)
    for z in (0, 2): put(strum('C', .9, 0), n + z, .6); put(bass(48, .7), n + z, .5); put(drum(82), n + z, .5)
    put(once('cl', clap), n + 2, .25)
    return o
