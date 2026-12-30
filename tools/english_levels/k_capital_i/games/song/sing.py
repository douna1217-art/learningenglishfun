# Stand Up Tall! The soca of The Letter That Stays Tall (our own words, beat and tune): a road march of drums, brass, a whistle and claps. One calls, one answers, never two at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.4; INTRO = 4; TOTAL = 52
def tim(b): return b * BEAT
N = dict(E4=64, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 2   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays KEY = 2 higher, too
LN = [('a', 'emma', 0, [[1, 'G4'], [1, 'C5'], [1.8, 'E5']]),
      ('b', 'brian', 4, [[1.8, 'G5'], [1.8, 'E5']]),
      ('c', 'emma', 8, [[1, 'F5'], [1, 'E5'], [1.8, 'D5']]),
      ('d', 'brian', 12, [[2, 'D5', 'E5', 'F5'], [1.8, 'G5']]),
      ('e', 'emma', 15.5, [[.5, 'G4'], [1, 'C5'], [.5, 'C5'], [1.5, 'E5'], [1.8, 'G5']]),
      ('f', 'brian', 23.5, [[.5, 'C5'], [1, 'F5'], [.5, 'F5'], [1.5, 'A5'], [1.8, 'G5']]),
      ('g', 'emma', 32, [[1.8, 'E5'], [1.8, 'G5']]),
      ('h', 'brian', 36, [[1.8, 'E5'], [1.8, 'G5']]),
      ('i', 'emma', 40, [[1, 'A5'], [1, 'G5'], [2.6, 'C5']])]
GN = {}
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(109)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = lambda m: 440 * 2 ** ((m + KEY - 69) / 12)
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def clp(): u = U(.12); return flt(nz(.12), 900, 3200) * (np.exp(-u * 45) + .5 * np.exp(-((u - .012) / .004) ** 2))
    def kik(): u = U(.26); return np.sin(2 * np.pi * (58 * u + 1.6 * (1 - np.exp(-u * 32)))) * np.exp(-u * 14)
    def snr(): u = U(.1); return flt(nz(.1), 700, 6000) * np.exp(-u * 40) + .3 * np.sin(2 * np.pi * 210 * u) * np.exp(-u * 45)
    def hat(g=1): u = U(.05); return flt(nz(.05), 5000, 10500) * np.exp(-u * 90) * g
    def tom(m): u = U(.3); return np.sin(2 * np.pi * np.cumsum(fq(m) * (1 + .5 * np.exp(-u * 30))) / SR) * np.exp(-u * 11)
    # brass: a bright saw that opens quickly; three players a little apart
    def brs(m, d):
        u = U(d); y = 0; c = -.8 * np.exp(-u * 45)
        for e in (-.05, 0, .06):
            ph = 2 * np.pi * np.cumsum(fq(m + c + e)) / SR; y = y + sum(np.sin(q * ph) / q ** .9 * np.minimum(1, u * 60 / q) for q in range(1, 11) if fq(m) * q < 9500)
        return y / 3 * np.minimum(1, u / .012) * np.minimum(1, (d - u) / .03) * (.7 + .3 * np.exp(-u * 8))
    def whi(d): u = U(d); f = 2350 + 130 * np.sign(np.sin(2 * np.pi * 27 * u)); return (np.sin(2 * np.pi * np.cumsum(f) / SR) + .12 * nz(d)[:len(u)]) * np.minimum(1, u / .01) * np.minimum(1, (d - u) / .02)
    def bas(m, d): u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * q * u) * a for q, a in ((1, 1), (2, .45), (3, .2))) * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .04) * np.exp(-u * 3)
    C, F, G = (36, (60, 64, 67)), (41, (60, 65, 69)), (43, (59, 62, 67))
    CH = [C, C, G, G, C, C, F, C, C, G, F, C]; Z = INTRO + 48
    LK = {5: ((0, .5, 79), (.5, .5, 79), (1, .5, 76), (2, .5, 77), (2.5, .5, 76), (3, .5, 74)), 7: ((0, .5, 79), (.5, .5, 79), (1, .5, 81), (2, .5, 79), (2.5, .5, 77), (3, .5, 76))}      # the brass answers after the long lines
    def drums(x, full=1):
        for z in range(4): put(kik(), x + z, .62); put(hat(), x + z + .5, .34); put(hat(.6), x + z + .25, .2)
        for z in (.75, 1.5, 2.75, 3.5): put(snr(), x + z, .3 * full)
        for z in (1, 3): put(clp(), x + z, .3 * full)
        for z, m in ((1.75, 52), (3.25, 55), (3.75, 50)): put(tom(m), x + z, .2 * full)
    put(whi(.16), 0, .1); put(whi(.16), .5, .1); put(whi(.5), 1, .1)
    for z, m in ((2, 48), (2.5, 50), (3, 52), (3.5, 55)): put(tom(m), z, .5)
    for z in range(4): put(kik(), z, .5); put(clp(), z, .3)
    for i, x in enumerate(range(INTRO, Z, 4)):
        r, T = CH[i]; drums(x)
        for z, m in ((0, r), (.75, r), (1.5, r + 7), (2, r), (2.75, r + 7), (3.5, r + 12)): put(bas(m, BEAT * .6), x + z, .5)
        if i in LK:
            for b, d, m in LK[i]: [put(brs(m - o, d * BEAT * .85), x + b, g) for o, g in ((0, .17), (12, .09))]
            put(whi(.14), x + 3.5, .07)
        elif i < 11:
            for z in (1.5, 3.5): [put(brs(m, .1), x + z, .06) for m in T]
    r, T = C
    for z, m in ((1.8, 67), (2.3, 71), (2.8, 72)): put(brs(m + 0, .16), Z - 4 + z + .4, .1)
    for m in (60, 64, 67, 72): put(brs(m, .5), Z, .1)
    put(kik(), Z, .6); put(bas(36, .5), Z, .6); put(whi(.14), Z + 1, .08); put(whi(.14), Z + 1.5, .08); put(whi(.4), Z + 2, .08)
    for z in (1, 1.5, 2): put(clp(), Z + z, .3)
    for m in (64, 67, 72, 76): put(brs(m, .32), Z + 3, .1)
    put(kik(), Z + 3, .6); put(snr(), Z + 3, .3)
    return o
