# The Moo Mambo of Why Is the Cow on the Roof? (our own words, beat and tune): trumpets, piano, bass, congas, cowbell and claps. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.375; INTRO = 4; TOTAL = 52.5
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 3 # the band plays in E flat, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('l1', 'ava', 0, [[.8, 'E5'], [.4, 'D5'], [.4, 'C5'], [1.9, 'E5'], [.5, 'C5'], [1.1, 'F5'], [.6, 'C5'], [1.2, 'A4']]),
      ('l2', 'brian', 7.6, [[.4, 'D5'], [.9, 'G5'], [.5, 'F5'], [1.5, 'D5'], [.8, 'B4'], [.4, 'C5'], [.9, 'E5'], [.6, 'G5'], [1.4, 'E5']]),
      ('l3', 'emma', 15.6, [[.4, 'C5'], [.9, 'E5'], [.6, 'E5'], [1.4, 'G5'], [1.4, 'F5', 'F5'], [.6, 'F5'], [1.6, 'A4', 'C5']]),
      ('l4', 'andrew', 24, [[.9, 'D5'], [.9, 'D5'], [1, 'G5'], [.7, 'E5'], [1.4, 'F5'], [.5, 'D5'], [1.2, 'C5']]),
      ('l5', 'brian', 32, [[.8, 'C5'], [1, 'E5'], [.7, 'E5'], [1.4, 'F5'], [.6, 'D5'], [1, 'D5'], [.6, 'B4'], [1.2, 'D5']]),
      ('l6', 'ava', 39.6, [[.4, 'D5'], [1.2, 'G5'], [1.4, 'F5', 'D5'], [.6, 'B4'], [1, 'C5'], [.5, 'D5'], [1.7, 'C5']])]
CH = ['C', 'C', 'F', 'G', 'C', 'C', 'F', 'G', 'C', 'F', 'G', 'G', 'C', 'C'] # one for every 4 beats, with the intro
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
    def acc(m, d): # the trumpet: bright, with a short attack
        u = U(d); f = hz(m + KEY); br = np.minimum(1, u / .03) * (.55 + .45 * np.exp(-u * 5)); ph = 2 * np.pi * f * u + .06 * np.sin(2 * np.pi * 5.5 * u) * np.minimum(1, u / .15)
        return sum(np.sin(h * ph) * h ** -.55 * br ** (h * .35) for h in range(1, 12) if h * f < 9000) / 2.6 * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .03)
    def bell(f0, k): u = U(.16); return (np.sign(np.sin(2 * np.pi * f0 * u)) * .5 + np.sin(2 * np.pi * f0 * 1.48 * u)) * np.exp(-u * k) * .7
    def cong(f0, k): u = U(.28); f = f0 * (1 + .25 * np.exp(-u * 70)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * k) + .3 * flt(nz(.28), 800, 3500) * np.exp(-u * 120)
    def gtr(m, d): u = U(d); f = hz(m + KEY); return sum(np.sin(2 * np.pi * h * f * u) * h ** -.9 * np.exp(-u * (4 + 1.4 * h)) for h in range(1, 10)) * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .02)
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
        r = RT[c]; f2 = bar % 2
        for z, m, d in ((0, r[0], .3), (1.5, r[2], .42), (3, r[0] + 12 if c != 'C' else r[2], .32)): put(once(('b', m, d), lambda: bass(m, d)), b + z, .72) # tumbao
        t = CHD[c]; M = ((0, t[0]), (.5, t[1]), (1, t[2]), (1.5, t[1]), (2.5, t[0]), (3, t[1]), (3.5, t[2])) if not f2 else ((.5, t[2]), (1, t[1]), (1.5, t[0]), (2.5, t[1]), (3, t[2]), (3.5, t[1])) # montuno
        for z, m in M: put(once(('p', m), lambda: gtr(m, .26) + .7 * gtr(m - 12, .26)), b + z, .2)
        for z in range(4): put(once(('cb', z % 2), lambda: bell(560 if z % 2 == 0 else 540, 30 if z % 2 == 0 else 45)), b + z, .15 if z % 2 == 0 else .1)
        for z in (.5, 1.5, 2.5, 3.5): put(once('cbs', lambda: bell(545, 60)), b + z, .05)
        for z, f, g in ((0, 210, .16), (.5, 215, .1), (1, 330, .28), (1.5, 215, .1), (2, 210, .16), (2.5, 215, .1), (3, 196, .34), (3.5, 196, .34)): put(once(('cg', f), lambda: cong(f, 14 if f < 200 else 22)), b + z, g)
        for z in ((0, 1.5, 3) if not f2 else (1, 2)): put(once('cl', clap), b + z, .2) # the clave
        if bar % 4 == 0: put(once('cy', cym), b, .09)
    def lick(b, L, g):
        for z, d, m in L: put(once(('a', m, d), lambda: acc(m, d * BEAT * .92)), b + z, g)
    for sh, g in ((0, .26), (-5, .16)): lick(0, tuple((z, d, m + sh) for z, d, m in ((0, .45, 79), (.5, .45, 79), (1.5, .45, 81), (2, .45, 79), (3, .45, 76), (3.5, .45, 79))), g)
    ANS = dict(C=((7, .22, 79), (7.25, .2, 79), (7.5, .4, 84)), F=((7, .22, 77), (7.25, .2, 77), (7.5, .4, 81)), G=((7, .22, 79), (7.25, .2, 79), (7.5, .4, 83)))
    for i in range(6): lick(INTRO + i * 8, ANS[CH[i * 2 + 2]], .2)
    for sh, g in ((0, .28), (-5, .18)): lick(n, tuple((z, d, m + sh) for z, d, m in ((0, .45, 79), (.5, .45, 79), (1, .45, 81), (1.5, .45, 83), (2, 1.5, 84))), g)
    for z in (0, 2): put(ch('C', .4), n + z, .3); put(bass(48, .5), n + z, .6); put(drum(80, .3, 12), n + z, .5)
    for z in range(6): put(snr(.08, 40), n + 1 + z / 6, .12 + z * .02)
    put(clap(), n + 2, .3); put(cym(), n + 2, .3)
    return o
