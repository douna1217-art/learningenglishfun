# The merengue of the party in Where Is Mo? (our own words, beat and tune): accordion, tambora drum, guira and claps. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.4; INTRO = 4; TOTAL = 52.5
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 3 # the band plays in E flat, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('under', 'ana', 0, [[1, 'E5', 'E5'], [.6, 'D5'], [1.4, 'C5', 'C5'], [1, 'B4'], [1.1, 'D5'], [1.7, 'G5']]),
      ('behind', 'ava', 8, [[1.1, 'D5', 'D5'], [.6, 'C5'], [1.5, 'B4', 'B4'], [.7, 'C5'], [1, 'D5'], [1, 'E5'], [1.4, 'C5']]),
      ('between', 'andrew', 16, [[1.1, 'C5', 'E5'], [.9, 'E5'], [1.3, 'G5'], [.6, 'F5'], [1.2, 'F5'], [.6, 'A4'], [1.4, 'C5']]),
      ('toward', 'brian', 24, [[1.1, 'D5', 'D5'], [.6, 'D5'], [1.5, 'F5', 'D5'], [1.2, 'C5'], [.8, 'D5'], [1.8, 'E5']]),
      ('beyond', 'ana', 32, [[1.1, 'A4', 'C5'], [.6, 'C5'], [1.6, 'F5'], [1.2, 'G4', 'C5'], [.6, 'C5'], [1.8, 'E5']]),
      ('mo', 'emma', 40, [[1.6, 'G4', 'B4'], [1, 'D5'], [1.2, 'B4'], [.6, 'C5'], [1.1, 'E5'], [.6, 'D5'], [1.4, 'C5']])]
CH = ['C', 'C', 'G', 'G', 'C', 'C', 'F', 'G', 'C', 'F', 'C', 'G', 'C', 'C'] # one for every 4 beats, with the intro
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
    def acc(m, d): # the accordion: two reeds a little apart
        u = U(d); f = hz(m + KEY); y = sum(np.sin(2 * np.pi * h * f * c * u + h) * h ** -.75 for c in (.9975, 1.0035) for h in range(1, 13) if h * f < 9000)
        return y / 3.4 * np.minimum(1, u / .018) * np.minimum(1, (d - u) / .035) * (1 + .06 * np.sin(2 * np.pi * 5.5 * u))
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
        put(once(('b', c, 0), lambda: bass(RT[c][0], .5)), b, .62); put(once(('b', c, 1), lambda: bass(RT[c][1], .5)), b + 2, .55)
        for z in (.5, 1.5, 2.5, 3.5): put(once(('c', c), lambda: ch(c, .13)), b + z, .2) # the accordion between the beats
        for z in (0, 2): put(once('low', lambda: drum(88, .3, 12)), b + z, .5)
        for z in (1.5, 3, 3.25, 3.5, 3.75): put(once('hi', lambda: drum(210, .14, 26)), b + z, .26)
        for z in (.5, 1, 2.5): put(once('st', stick), b + z, .12)
        for z in range(4): put(once('g1', lambda: gui(.16)), b + z, .085); put(once('g2', lambda: gui(.07)), b + z + .5, .06); put(once('g2', lambda: gui(.07)), b + z + .75, .06)
        for z in (1, 3): put(once('cl', clap), b + z, .13)
    def lick(b, L, g):
        for z, d, m in L: put(once(('a', m, d), lambda: acc(m, d * BEAT * .92)), b + z, g)
    lick(0, ((0, .5, 79), (.5, .5, 76), (1, .5, 72), (1.5, .5, 76), (2, .5, 79), (2.5, .5, 81), (3, .5, 79), (3.5, .4, 76)), .3)
    ANS = dict(C=((7.1, .25, 79), (7.35, .25, 76), (7.6, .3, 72)), G=((7.1, .25, 79), (7.35, .25, 77), (7.6, .3, 74)), F=((7.1, .25, 77), (7.35, .25, 81), (7.6, .3, 77)))
    for i in range(4): lick(INTRO + i * 8, ANS[CH[i * 2 + 2]], .15)
    lick(n, ((0, .5, 79), (.5, .5, 81), (1, .5, 83), (1.5, .5, 79), (2, 1.6, 84)), .3)
    for z in (0, 2): put(ch('C', .5), n + z, .3); put(bass(48, .6), n + z, .6); put(drum(88, .3, 12), n + z, .5)
    put(clap(), n + 2, .3)
    a, b = int(tim(INTRO + 38.9) * SR), int(tim(INTRO + 41.4) * SR); w = np.ones(L); w[a:b] = .12; k = int(.04 * SR); o *= np.convolve(np.pad(w, k // 2, mode='edge'), np.ones(k) / k, 'same')[k // 2:k // 2 + L] # the band stops for a moment: Mo!
    return o
