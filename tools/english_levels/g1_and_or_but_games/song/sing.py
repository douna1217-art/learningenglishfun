# The twist of the party in Who Sits at Table 7? (our own words, beat and tune): saxophone, electric guitar, walking bass, drums and claps. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.375; INTRO = 4; TOTAL = 52.5
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 3 # the band plays in E flat, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('l1', 'ava', 0, [[1, 'G4'], [.6, 'A4'], [1.3, 'C5'], [.4, 'C5'], [1.3, 'E5', 'D5'], [1.7, 'C5']]),
      ('l2', 'brian', 8, [[.9, 'E5'], [.6, 'E5'], [1.3, 'G5'], [.8, 'E5'], [1, 'D5'], [.7, 'C5'], [1.4, 'A4']]),
      ('l3', 'emma', 16, [[1, 'C5'], [.6, 'C5'], [1.3, 'F5'], [1, 'A4'], [.7, 'C5'], [1.8, 'D5', 'C5']]),
      ('l4', 'ana', 24, [[.9, 'G4'], [.6, 'A4'], [1.3, 'C5'], [.8, 'E5'], [1, 'D5'], [.7, 'C5'], [1.5, 'G4']]),
      ('l5', 'andrew', 32, [[.9, 'D5'], [.6, 'D5'], [1.4, 'G5'], [.6, 'F5'], [1.1, 'D5'], [.7, 'C5'], [1.5, 'A4', 'C5']]),
      ('l6', 'ava', 40, [[.9, 'C5'], [.6, 'C5'], [1.2, 'E5'], [.6, 'E5'], [1.2, 'G5'], [.7, 'E5'], [1.6, 'D5', 'C5']])]
CH = ['C', 'C', 'C', 'C', 'C', 'F', 'F', 'C', 'C', 'G', 'F', 'C', 'C', 'C'] # one for every 4 beats, with the intro: twelve bars
CHD = dict(C=(64, 67, 72), G=(62, 67, 71), F=(65, 69, 72)); RT = dict(C=(48, 52, 55, 57), G=(43, 47, 50, 52), F=(41, 45, 48, 50))
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(15); n = INTRO + 48
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    def clap():
        y = np.zeros(int(.2 * SR))
        for d in (0, .011, .022): p = int(d * SR); u = U(.17); y[p:p + len(u)] += flt(nz(.17), 900, 3600) * np.exp(-u * (85 if d < .02 else 32))
        return y
    def acc(m, d): # the saxophone: reedy, slides into the note, a little growl
        u = U(d); f = hz(m + KEY) * 2 ** (-.09 * np.exp(-u * 28)); ph = 2 * np.pi * np.cumsum(f) / SR + .07 * np.sin(2 * np.pi * 5.8 * u) * np.minimum(1, u / .18); a = [1, .85, .75, .4, .5, .25, .28, .12, .14, .07]
        return sum(a[h - 1] * np.sin(h * ph + .3 * h) for h in range(1, 11)) / 2.4 * (1 + .1 * np.sin(2 * np.pi * 31 * u)) * np.minimum(1, u / .02) * np.minimum(1, (d - u) / .04)
    def gtr(m, d): u = U(d); f = hz(m + KEY - 12); return sum(np.sin(2 * np.pi * h * f * u) * h ** -.9 * np.exp(-u * (5 + 2.2 * h)) for h in range(1, 10)) * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .02)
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
    def ch(c, d): return sum(gtr(m, d) for m in CHD[c]) / 2
    for bar in range(n // 4):
        c = CH[min(len(CH) - 1, bar)]; b = bar * 4
        for z in range(4): # walking bass, swinging cymbal, snare and claps on two and four with the twist's double hit
            put(once(('b', c, z), lambda: bass(RT[c][z] if bar % 2 == 0 else RT[c][3 - z], .33)), b + z, .68); put(once('hh', lambda: gui(.09)), b + z, .16); put(once('h2', lambda: gui(.05)), b + z + .66, .12)
            if z % 2 == 0: put(once('low', lambda: drum(72, .25, 14)), b + z, .5)
        put(once('sn', lambda: snr(.14, 28)), b + 1, .3); put(once('sn', None), b + 1.5, .2); put(once('sn', None), b + 3, .3); put(once('cl', clap), b + 1, .2); put(once('cl', clap), b + 3, .24)
        for z, g in ((.66, .2), (1.66, .16), (2, .2), (2.66, .2), (3.66, .16)): put(once(('c', c), lambda: ch(c, .16)), b + z, g)
        if bar % 4 == 0: put(once('cy', cym), b, .09)
    def lick(b, L, g):
        for z, d, m in L: put(once(('a', m, d), lambda: acc(m, d * BEAT * .92)), b + z, g)
    lick(0, ((0, .6, 67), (.66, .34, 69), (1, .6, 72), (1.66, .34, 75), (2, .6, 76), (2.66, .34, 72), (3, .9, 79)), .3)
    ANS = dict(C=((6.9, .5, 76), (7.33, .3, 75), (7.6, .36, 72)), F=((6.9, .5, 77), (7.33, .3, 75), (7.6, .36, 72)), G=((6.9, .5, 74), (7.33, .3, 72), (7.6, .36, 69)))
    for i in range(6): lick(INTRO + i * 8, ANS[CH[i * 2 + 2] if i != 4 else 'F'], .2)
    lick(n, ((0, .6, 72), (.66, .34, 74), (1, .6, 76), (1.66, .34, 79), (2, 1.6, 84)), .3); lick(n, ((2, 1.6, 76),), .2)
    for z in (0, 2): put(ch('C', .4), n + z, .3); put(bass(48, .5), n + z, .6); put(drum(80, .3, 12), n + z, .5)
    for z in range(6): put(snr(.08, 40), n + 1 + z / 6, .12 + z * .02)
    put(clap(), n + 2, .3); put(cym(), n + 2, .3)
    return o
