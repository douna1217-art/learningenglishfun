# Whose plus a noun! The gospel clap-along of Whose Box Is This? (our own words, beat and tune): hand claps on two and four, an organ, a piano, a walking bass and a tambourine. One singer, no harmony.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.46; INTRO = 4; TOTAL = 40
def tim(b): return b * BEAT
N = dict(G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 2   # the voice sounds 10 half tones lower than written = 2 above C, so the band plays KEY = 2 higher, too
LN = [('a', 'emma', 0, [[1, 'C5'], [.6, 'E5'], [.4, 'E5'], [1.7, 'G5']]),
      ('b', 'emma', 4, [[1.2, 'G5'], [.7, 'E5'], [.4, 'D5'], [1.5, 'E5']]),
      ('c', 'emma', 8, [[1, 'C5'], [1, 'D5'], [.6, 'E5'], [1.2, 'G5']]),
      ('d', 'emma', 12, [[.8, 'E5'], [.5, 'E5'], [.9, 'F5'], [1.6, 'D5']]),
      ('e', 'emma', 16, [[1, 'G5'], [.8, 'E5'], [1.8, 'G5']]),
      ('f', 'emma', 20, [[.8, 'A5'], [1, 'G5'], [.6, 'E5'], [1.3, 'F5']]),
      ('g', 'emma', 24, [[.6, 'C5'], [1.3, 'D5', 'E5'], [1.5, 'G5']]),
      ('h', 'emma', 28, [[.5, 'D5'], [1, 'E5'], [.8, 'D5'], [1.4, 'G5']]),
      ('i', 'emma', 32, [[1.1, 'D5'], [.7, 'E5'], [2, 'D5', 'C5']])]
GN = dict(a=1.12, b=1.12)
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(7)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = lambda m: 440 * 2 ** ((m + KEY - 69) / 12)
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.fft.rfftfreq(len(y), 1 / SR); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / np.maximum(h, 1)) ** 4), len(y))
    def org(m, d): u = U(d); f = fq(m); v = .004 * np.sin(2 * np.pi * 6.2 * u); return sum(g * np.sin(2 * np.pi * f * k * u + k * v * 40) for k, g in ((.5, .5), (1, 1), (2, .5), (3, .3), (4, .16))) * np.minimum(1, u / .015) * np.minimum(1, (d - u) / .04)
    def pno(m, d): u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * k * (1 + .0004 * k * k) * u) * np.exp(-u * (3 + 1.6 * k)) / k ** 1.25 for k in range(1, 8)) * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .02)
    def bas(m, d): u = U(d); f = fq(m); return (np.sin(2 * np.pi * f * u) + .5 * np.sin(4 * np.pi * f * u) + .2 * np.sin(6 * np.pi * f * u)) * np.exp(-u * 3.2) * np.minimum(1, u / .005) * np.minimum(1, (d - u) / .02)
    def clap(): # many hands, never quite together
        u = U(.22); y = np.zeros(len(u))
        for _ in range(9): k = int(rng.uniform(0, .022) * SR); n = rng.standard_normal(len(u) - k) * np.exp(-u[:len(u) - k] * rng.uniform(38, 60)); y[k:] += n * rng.uniform(.6, 1)
        return flt(y, 900, 3400) * .5
    def tam(d=.09): u = U(d); return flt(rng.standard_normal(len(u)), 6500, 11000) * np.exp(-u * 34)
    def kik(): u = U(.2); return np.sin(2 * np.pi * (50 * u + 2.4 * (1 - np.exp(-u * 30)))) * np.exp(-u * 15)
    C, A, F, G, C7 = (36, (64, 67, 72), (0, 4, 7, 9)), (33, (64, 69, 72), (0, 3, 7, 10)), (41, (65, 69, 72), (0, 4, 7, 4)), (43, (65, 71, 74), (0, 4, 7, 10)), (36, (64, 70, 72), (0, 4, 7, 10))
    CH = [C, C, A, C7, G, C, F, C, G, C]; Z = INTRO + 36; sw = 2 / 3
    for i, x in enumerate(range(0, Z, 4)):
        r, T, W = CH[i]
        for z in range(4):
            free = x >= INTRO and z == 0   # the first beat of a line stays light, so that the soft Wh is heard
            if z in (0, 2) and not free: put(kik(), x + z, .6)
            if z in (1, 3): put(clap(), x + z, .62)
            put(bas(r + W[z], BEAT * .92), x + z, .26 if free else .42); put(tam(), x + z, .1); put(tam(.06), x + z + sw, .17)
        for z in (1, 3): [put(pno(m + 12, .3), x + z, .1) for m in T]
        [put(pno(m + 12, .22), x + 1 + sw, .1) for m in T]
        [put(org(m, tim(3.8)), x, .02) for m in T]
        # the piano answers after every line
        for z, m in ((3 + sw, T[2] + 12), (3.33, T[1] + 12)): put(pno(m, .4), x + z, .14)
    for z, m in enumerate((60, 64, 67, 72)): put(pno(m, .5), z, .2)
    r, T, W = C
    for z in (0, 2 / 3, 4 / 3): put(clap(), Z + z, .6)
    for z, m in enumerate((65, 69, 72)): put(org(m, tim(1.9)), Z, .05); put(pno(m + 12, .6), Z, .13)
    put(bas(41, .8), Z, .5); put(kik(), Z, .6)
    for m in (60, 64, 67, 72, 76): put(org(m, tim(1.8)), Z + 2, .04); put(pno(m + 12, 1.), Z + 2, .11)
    put(bas(36, 1.), Z + 2, .6); put(kik(), Z + 2, .7); put(clap(), Z + 2, .7)
    return o
