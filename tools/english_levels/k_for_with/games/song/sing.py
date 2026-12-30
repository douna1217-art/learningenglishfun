# For You, With You! The highlife song of The Mystery Soup (our own words, beat and tune): two bright guitars that answer each other, bell, shaker, claps, bass, short horns. One singer at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.36; INTRO = 4; TOTAL = 53
def tim(b): return b * BEAT
N = dict(G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
LN = [('a', 'emma', 0, [[1, 'E5'], [2, 'G5'], [1, 'E5'], [2, 'A5', 'G5'], [.6, 'E5'], [1.1, 'F5'], [.7, 'E5'], [.6, 'D5'], [1.6, 'E5']]),
      ('b', 'brian', 12, [[1, 'D5'], [2, 'F5'], [1, 'D5'], [2, 'G5', 'F5'], [.9, 'E5'], [1.3, 'D5'], [1.9, 'D5', 'G5']]),
      ('c', 'emma', 24, [[1, 'E5'], [1.7, 'G5'], [1, 'E5'], [1.5, 'A5'], [.8, 'A5'], [2, 'G5', 'F5', 'E5'], [1.6, 'D5', 'E5']]),
      ('d', 'brian', 36, [[1, 'E5'], [1.7, 'F5'], [1, 'E5'], [1.5, 'D5'], [.9, 'E5'], [1.2, 'F5'], [1, 'D5'], [1.9, 'E5', 'C5']])]
GN = {}
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(99)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = hz
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def gtr(m, d): # bright clean guitar: the high parts of the string die first
        u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * k * u * (1 + .0002 * k * k)) * np.sin(k * .55) / k * np.exp(-u * (3.5 + 2.2 * k)) for k in range(1, 9)) * np.minimum(1, u / .002) * np.minimum(1, (d - u) / .02)
    def bass(m, d): u = U(d); f = fq(m); return (np.sin(2 * np.pi * f * u) + .5 * np.sin(4 * np.pi * f * u) + .2 * np.sin(6 * np.pi * f * u)) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03) * np.exp(-u * 3)
    def bel(): u = U(.14); return (np.sin(2 * np.pi * 1180 * u) + .6 * np.sin(2 * np.pi * 1745 * u)) * np.exp(-u * 34)
    def shk(d): u = U(d); return flt(nz(d), 4500, 10000) * np.minimum(1, u / .015) * np.exp(-u * 40)
    def kik(): u = U(.26); return np.sin(2 * np.pi * (58 * u + 1.6 * (1 - np.exp(-u * 32)))) * np.exp(-u * 14)
    def cng(f): u = U(.2); return np.sin(2 * np.pi * (f * u + f * .012 * (1 - np.exp(-u * 60)))) * np.exp(-u * 22) + .25 * flt(nz(.2), 500, 3500) * np.exp(-u * 100)
    def clp(): u = U(.12); return flt(nz(.12), 900, 3200) * np.exp(-u * 45)
    def hrn(m, d): u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * k * u) / k ** 1.15 for k in range(1, 8)) * np.minimum(1, u / .03) * np.minimum(1, (d - u) / .05)
    C, F, G = (48, (60, 64, 67, 72)), (41, (60, 65, 69, 72)), (43, (59, 62, 67, 71)); CH = [C, C, F, G, G, C, C, F, C, F, G, C]; E = INTRO + 48
    for x in range(0, E, 4):
        r, T = CH[(x - INTRO) // 4] if x >= INTRO else C
        for z, m, d in ((0, r, 1.2), (1.5, r + 7, .5), (2, r + 12 if r < 45 else r, .9), (3, r + 7, .5), (3.5, r + 4, .5)): put(bass(m, BEAT * d), x + z, .55)
        for q, k in enumerate((0, 2, 1, 3, 2, 1, 3, 2)): put(gtr(T[k] + 12, .5), x + q / 2, .16)      # first guitar runs
        for z, k in ((.5, 3), (1.25, 2), (1.5, 3), (2.5, 1), (3.25, 2), (3.5, 3)): put(gtr(T[k], .4), x + z, .17); put(gtr(T[k] + 4 if k == 1 and r == 48 else T[k] + 12, .3), x + z, .05)  # the second one answers
        for z in (0, .75, 1.5, 2.5, 3): put(bel(), x + z, .085)
        for q in range(8): put(shk(.09), x + q / 2, .22 if q % 2 else .13)
        for z in (0, 2): put(kik(), x + z, .55)
        for z, f, g in ((1, 300, .3), (1.5, 210, .3), (2.75, 300, .22), (3, 210, .3), (3.5, 300, .26)): put(cng(f), x + z, g)
        for z in (1, 3): put(clp(), x + z, .26)
    for l in range(4):  # the horns answer at the end of a line
        for z, n, d in ((10.5, 72, .4), (11, 76, .4), (11.5, 79, .45)): put(hrn(n if l % 2 else n - 1 if n == 72 else n - 2, BEAT * d * 1.3), INTRO + l * 12 + z, .06)
    for z, n in zip((0, .5, 1, 1.5), (72, 76, 79, 84)): put(gtr(n, .5), E + z, .3)
    [put(hrn(m, .55), E + 2, .06) for m in (60, 67, 72, 76)]; put(bass(48, .5), E + 2, .7); put(kik(), E + 2, .6); [put(gtr(m, .9), E + 2, .16) for m in (72, 76, 79, 84)]; put(clp(), E + 2, .5); put(clp(), E + 3, .5)
    return o
