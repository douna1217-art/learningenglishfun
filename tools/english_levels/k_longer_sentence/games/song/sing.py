# Which Dog? The rumba flamenca of The Foggy Photo (our own words, beat and tune): two strummed guitars, a box drum, hand claps, a quick guitar run after each line. One asks, one answers, never two at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.34; INTRO = 4; TOTAL = 55
def tim(b): return b * BEAT
N = dict(A4=69, B4=71, C5=72, Cs5=73, D5=74, Ds5=75, E5=76, F5=77, Fs5=78, G5=79, Gs5=80, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 2   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays KEY = 2 higher, too
LN = [('a', 'emma', 0, [[1, 'C5'], [1.5, 'E5'], [1.6, 'A5']]),
      ('b', 'brian', 8, [[1, 'G5'], [2, 'D5'], [1, 'F5'], [2, 'C5']]),
      ('c', 'emma', 15.5, [[.5, 'A4'], [1.5, 'C5', 'F5'], [1.8, 'A5'], [1.7, 'E5']]),
      ('d', 'brian', 24, [[2, 'A4', 'C5'], [2, 'E5']]),
      ('e', 'emma', 31, [[.5, 'C5'], [.5, 'C5'], [2.8, 'E5'], [.5, 'D5'], [.5, 'D5'], [2, 'G5']]),
      ('f', 'brian', 39.5, [[.5, 'C5'], [1.5, 'F5', 'A5'], [2, 'A5'], [2, 'G5'], [.5, 'F5'], [.5, 'D5'], [2.2, 'C5']])]
GN = {}
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(105)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = lambda m: 440 * 2 ** ((m + KEY - 69) / 12)
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def clp(): u = U(.12); return flt(nz(.12), 900, 3200) * (np.exp(-u * 45) + .5 * np.exp(-((u - .012) / .004) ** 2))
    def kik(): u = U(.26); return np.sin(2 * np.pi * (58 * u + 1.6 * (1 - np.exp(-u * 32)))) * np.exp(-u * 14)
    def stg(m, d, b=1): u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * k * u) * np.sin(k * .42) / k * np.exp(-u * (3 + 1.7 * k / b)) for k in range(1, 11)) * np.minimum(1, u / .0015) * np.minimum(1, (d - u) / .02)
    def strum(T, b, d, g, up=0):
        for i, m in enumerate(T[::-1] if up else T): put(stg(m, d, 1.4), b + i * .011 / BEAT, g * (.8 if up else 1))
    def slp(): u = U(.09); return flt(nz(.09), 400, 5000) * np.exp(-u * 55)                    # the hand on the strings
    def box(): u = U(.16); return flt(nz(.16), 250, 4200) * np.exp(-u * 32) + .5 * np.sin(2 * np.pi * 190 * u) * np.exp(-u * 30)
    def bass(m, d): u = U(d); f = fq(m); return (np.sin(2 * np.pi * f * u) + .4 * np.sin(4 * np.pi * f * u)) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03) * np.exp(-u * 3)
    Am, G, F, E7, C = (45, (57, 60, 64, 69)), (43, (55, 59, 62, 67)), (41, (57, 60, 65, 69)), (40, (56, 59, 62, 64)), (48, (55, 60, 64, 72))
    CH = [Am, Am, G, F, F, E7, Am, Am, C, G, F, G, C]; E = INTRO + 48
    RUN = {1: (76, 74, 72, 71), 3: (69, 71, 72, 74), 5: (76, 77, 76, 74), 7: (72, 74, 76, 79), 9: (79, 77, 76, 74)}
    for q, n in enumerate((76, 77, 76, 74, 72, 74, 72, 71)): put(stg(n, .5, 1.6), q / 2, .3); put(stg(n - 12, .5), q / 2, .14)
    strum(E7[1], 0, 1, .16); strum(E7[1], 2, .8, .16); [put(clp(), z, .38) for z in (1, 2, 2.5, 3)]
    for i, x in enumerate(range(INTRO, E, 4)):
        r, T = CH[i]
        if i == 11: pass
        for z, d, u, g in ((0, .5, 0, .15), (.75, .25, 1, .09), (1.5, .5, 0, .15), (2.25, .25, 1, .08), (2.5, .3, 1, .08), (3, .5, 0, .14), (3.5, .25, 1, .1)): strum(T, x + z, d, g, u)
        for z in (1, 2.75): put(slp(), x + z, .22)
        for z, m in ((0, r), (1.5, r + 7 if r < 45 else r - 5), (3, r)): put(bass(m, BEAT * 1.1), x + z, .6)
        for z in (0, 1.5, 3): put(kik(), x + z, .5)
        for z in (1, 2.5, 3.5): put(box(), x + z, .26)
        for z in (1, 2, 3): put(clp(), x + z, .2)                                              # soft palmas all the time
        if i in RUN:                                                                           # clap, clap, and the guitar runs into the next line
            for z in (2, 2.5, 3): put(clp(), x + z, .4)
            for q, n in enumerate(RUN[i]): put(stg(n + 12 if i in (3,) else n, .4, 1.8), x + 2 + q / 2, .26)
    for z, n in zip((0, .5, 1, 1.5, 2, 2.5), (79, 77, 76, 74, 72, 76)): put(stg(n, .4, 1.8), E + 1 + z, .28)
    r, T = C; strum(T, E, .8, .16); put(bass(48, .5), E, .6); put(kik(), E, .5); [put(clp(), E + z, .4) for z in (1, 2, 2.5, 3)]
    strum(T + (76, 79), E + 4, 1.4, .2); put(bass(36, .8), E + 4, .8); put(kik(), E + 4, .65); put(clp(), E + 4, .6)
    return o
