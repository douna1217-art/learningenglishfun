# The can-can of the party in Oh No, the Moon! (our own words, beat and tune): trumpets, tuba, snare drum, cymbal and claps. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.375; INTRO = 4; TOTAL = 52.5
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 3 # the band plays in E flat, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('l1', 'ana', 0, [[1, 'G4', 'C5'], [.5, 'C5'], [1.3, 'E5'], [.6, 'E5'], [1.1, 'D5'], [.6, 'C5'], [1.6, 'G4']]),
      ('l2', 'ava', 8, [[1, 'G4', 'B4'], [.5, 'B4'], [1.3, 'D5'], [.6, 'D5'], [1.2, 'F5'], [.4, 'E5'], [1.7, 'D5']]),
      ('l3', 'andrew', 16, [[1, 'E5', 'E5'], [.5, 'D5'], [1.3, 'C5'], [.6, 'D5'], [1.1, 'E5'], [.6, 'F5'], [1.6, 'G5']]),
      ('l4', 'emma', 24, [[1, 'F5', 'E5'], [.5, 'D5'], [1.3, 'F5'], [.6, 'D5'], [1.2, 'B4'], [.7, 'C5'], [1.5, 'D5']]),
      ('l5', 'ana', 32, [[1, 'C5', 'C5'], [.5, 'C5'], [1.3, 'A4'], [.6, 'C5'], [1.2, 'F5'], [2, 'D5', 'F5']]),
      ('l6', 'brian', 40, [[1, 'B4', 'B4'], [.5, 'D5'], [1.3, 'G5'], [.6, 'F5'], [1.1, 'E5'], [2, 'D5', 'C5']])]
CH = ['C', 'C', 'C', 'G', 'G', 'C', 'C', 'G', 'G', 'F', 'F', 'G', 'C', 'C'] # one for every 4 beats, with the intro
CHD = dict(C=(64, 67, 72), G=(62, 67, 71), F=(65, 69, 72)); RT = dict(C=(48, 43), G=(43, 50), F=(41, 48))
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(15); n = INTRO + 48
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    def clap():
        y = np.zeros(int(.2 * SR))
        for d in (0, .011, .022): p = int(d * SR); u = U(.17); y[p:p + len(u)] += flt(nz(.17), 900, 3600) * np.exp(-u * (85 if d < .02 else 32))
        return y
    def acc(m, d): # the trumpet: bright, with a short attack
        u = U(d); f = hz(m + KEY); br = np.minimum(1, u / .03) * (.55 + .45 * np.exp(-u * 5)); ph = 2 * np.pi * f * u + .05 * np.sin(2 * np.pi * 5.5 * u) * np.minimum(1, u / .15)
        return sum(np.sin(h * ph) * h ** -.55 * br ** (h * .35) for h in range(1, 12) if h * f < 9000) / 2.6 * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .03)
    def snr(d, k): u = U(d); return flt(nz(d), 900, 7000) * np.exp(-u * k) + .5 * np.sin(2 * np.pi * 190 * u) * np.exp(-u * 45)
    def cym(): u = U(.9); return flt(nz(.9), 5000, 11000) * np.exp(-u * 5)
    def bass(m, d): u = U(d); f = hz(m + KEY - 12); return (np.sin(2 * np.pi * f * u) + .7 * np.sin(4 * np.pi * f * u) + .35 * np.sin(6 * np.pi * f * u) + .15 * np.sin(8 * np.pi * f * u)) * np.exp(-u * 4) * np.minimum(1, u / .005) * np.minimum(1, (d - u) / .03)
    def drum(f0, d, k): u = U(d); f = f0 * (1 + .5 * np.exp(-u * 60)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * k) + .25 * flt(nz(d), 300, 2500) * np.exp(-u * 90)
    def stick(): u = U(.05); return flt(nz(.05), 1200, 5000) * np.exp(-u * 110)
    def gui(d): return flt(nz(d), 4500, 10500) * np.minimum(1, U(d) / .012) * np.exp(-U(d) * (16 if d > .1 else 50))
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    def ch(c, d): return sum(acc(m, d) for m in CHD[c]) / 2
    for bar in range(n // 4):
        c = CH[min(len(CH) - 1, bar)]; b = bar * 4
        for z in range(4): # oom-pah, twice as fast as a march: the gallop of the can-can
            put(once(('b', c, z % 2), lambda: bass(RT[c][z % 2], .3)), b + z, .62); put(once('low', lambda: drum(80, .25, 14)), b + z, .42)
            put(once(('c', c), lambda: ch(c, .11)), b + z + .5, .17); put(once('sn', lambda: snr(.12, 34)), b + z + .5, .2)
            if z % 2: put(once('cl', clap), b + z, .16)
        for z in (3, 3.25, 3.75): put(once('s2', lambda: snr(.08, 55)), b + z, .12)
        if bar % 2 == 1: put(once('cy', cym), b, .09)
    def lick(b, L, g):
        for z, d, m in L: put(once(('a', m, d), lambda: acc(m, d * BEAT * .92)), b + z, g)
    lick(0, ((0, .5, 72), (.5, .5, 72), (1, .5, 76), (1.5, .5, 79), (2, .5, 77), (2.5, .5, 74), (3, .9, 79)), .3)
    ANS = dict(C=((7, .25, 79), (7.25, .25, 79), (7.5, .45, 84)), G=((7, .25, 79), (7.25, .25, 77), (7.5, .45, 74)), F=((7, .25, 77), (7.25, .25, 77), (7.5, .45, 81)))
    for i in range(6): lick(INTRO + i * 8, ANS[CH[i * 2 + 2]], .2)
    lick(n, ((0, .5, 79), (.5, .25, 79), (.75, .25, 79), (1, .5, 81), (1.5, .5, 83), (2, 1.5, 84)), .3); lick(n, ((0, .5, 76), (.5, .25, 76), (.75, .25, 76), (1, .5, 77), (1.5, .5, 79), (2, 1.5, 76)), .2)
    for z in (0, 2): put(ch('C', .4), n + z, .3); put(bass(48, .5), n + z, .6); put(drum(80, .3, 12), n + z, .5)
    for z in range(6): put(snr(.08, 40), n + 1 + z / 6, .12 + z * .02)
    put(clap(), n + 2, .3); put(cym(), n + 2, .3)
    return o
