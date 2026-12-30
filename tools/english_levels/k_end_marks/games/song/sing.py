# At the End! The bossa nova of Three Strange Tracks (our own words, beat and tune): soft guitar chords off the beat, a shaker, a rim click, a big drum and claps. One calls, one answers; after every answer the sound of the mark itself is heard: bump / whoop, bump / up, ding, bump.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.4; INTRO = 4; TOTAL = 44
def tim(b): return b * BEAT
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 2   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays KEY = 2 higher, too
LN = [('a', 'emma', 0, [[1, 'G4'], [.8, 'C5'], [1.3, 'E5']]),
      ('b', 'brian', 4, [[2.2, 'G5', 'E5']]),
      ('c', 'emma', 8, [[1, 'C5'], [.8, 'D5'], [1.3, 'F5']]),
      ('d', 'brian', 12, [[1.5, 'D5', 'E5'], [1.4, 'G5']]),
      ('e', 'emma', 16, [[1, 'G4'], [.8, 'C5'], [1.3, 'E5']]),
      ('f', 'brian', 20, [[2.6, 'E5', 'F5', 'A5', 'G5'], [1.3, 'G5']]),
      ('g', 'emma', 26, [[.5, 'C5'], [.5, 'D5'], [1.6, 'E5']]),
      ('j', 'emma', 29, [[.5, 'D5'], [.5, 'E5'], [1.6, 'F5']]),
      ('h', 'brian', 32, [[1, 'E5'], [.75, 'E5'], [1, 'D5'], [1, 'E5'], [1.6, 'G5']]),
      ('i', 'emma', 38, [[.7, 'G5'], [.6, 'A5'], [2.4, 'C5']])]
SFXB = [('.', 6.6), ('?', 15), ('!', 24)]   # the sounds of the marks (beats)
GN = {}
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(115)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = lambda m: 440 * 2 ** ((m + KEY - 69) / 12)
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def clp(): u = U(.12); return flt(nz(.12), 900, 3200) * (np.exp(-u * 45) + .5 * np.exp(-((u - .012) / .004) ** 2))
    def kik(): u = U(.3); return np.sin(2 * np.pi * (56 * u + 1.7 * (1 - np.exp(-u * 30)))) * np.exp(-u * 11)
    def rim(): u = U(.05); return (np.sin(2 * np.pi * 1650 * u) + .5 * np.sin(2 * np.pi * 2480 * u)) * np.exp(-u * 110)
    def shk(g=1): u = U(.07); return flt(nz(.07), 4500, 10500) * np.minimum(1, u / .012) * np.exp(-u * 55) * g
    # nylon string: a soft pluck
    def nyl(m, d): u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * q * u * (1 + .0002 * q * q)) * a * np.exp(-u * (3 + 2.2 * q)) for q, a in ((1, 1), (2, .55), (3, .3), (4, .16), (5, .08))) * np.minimum(1, u / .004) * np.minimum(1, (d - u) / .03)
    def flu(m, d): u = U(d); f = fq(m); return (np.sin(2 * np.pi * f * u + .5 * np.sin(2 * np.pi * 5 * u) * np.minimum(1, u * 3)) + .18 * np.sin(4 * np.pi * f * u) + .05 * nz(d)[:len(u)]) * np.minimum(1, u / .03) * np.minimum(1, (d - u) / .05)
    def bas(m, d): u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * q * u) * a for q, a in ((1, 1), (2, .5), (3, .2))) * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .04) * np.exp(-u * 2.5)
    # the three marks, the same tones as in the games
    def bz(y, f, t, d, g, tri=0): u = U(d); w = np.sin(2 * np.pi * f * u); w = 2 / np.pi * np.arcsin(w) if tri else w; p = int(t * SR); y[p:p + len(u)] += w * np.minimum(1, u / .008) * np.exp(-u * 3 / d) * g
    def mark(k):
        y = np.zeros(int(.95 * SR)); t0 = {'.': 0, '?': .5, '!': .5}[k]
        if k == '?':
            f = np.concatenate([np.linspace(300, 860, 60), 560 + 300 * np.cos(np.linspace(0, 2.2, 60))]); f = np.interp(np.arange(int(.46 * SR)), np.linspace(0, .46 * SR, 120), f); y[:len(f)] += .8 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, np.arange(len(f)) / 400) * np.minimum(1, (len(f) - np.arange(len(f))) / 900)
        if k == '!':
            f = np.linspace(340, 1320, int(.2 * SR)); y[:len(f)] += .7 * np.sin(2 * np.pi * np.cumsum(f) / SR); bz(y, 1568, .22, .3, .9); bz(y, 2350, .22, .2, .4)
        bz(y, 150, t0, .1, 1.5); bz(y, 95, t0 + .05, .18, 1.6); return y
    # chords with a seventh: C6, Dm7, G7, Am7, F
    C, D, G, A, F = (36, (64, 67, 69, 72)), (38, (62, 65, 69, 72)), (43, (62, 65, 67, 71)), (45, (64, 67, 69, 72)), (41, (65, 69, 72, 76))
    CH = [C, C, D, G, C, G, D, G, C, C, C]; Z = INTRO + 40
    def drums(x, last=0):
        for z in range(8): put(shk(1 if z % 2 else .65), x + z / 2, .3)
        for z, g in ((0, .72), (1.5, .5), (2, .72), (3.5, .5)): put(kik(), x + z, g)
        for z in (0, 1.5, 3): put(rim(), x + z, .1)
        for z in (1, 3): put(clp(), x + z, .34)
        for z in (3.25,): put(clp(), x + z, .16)
    for z in range(4): put(shk(), z, .3); put(shk(.6), z + .5, .3)
    for z, g in ((0, .7), (1.5, .5), (2, .7), (3.5, .5)): put(kik(), z, g)
    for z in (1, 3): put(clp(), z, .34)
    for b, d, m in ((0, .75, 79), (.75, .75, 76), (1.5, .5, 72), (2, .5, 74), (2.5, .5, 76), (3, .9, 74)): put(flu(m, d * BEAT), b, .16)
    for z in (0, .75, 1.5, 2.5, 3.5): [put(nyl(m, .3), z, .1) for m in C[1]]
    for i, x in enumerate(range(INTRO, Z, 4)):
        r, T = CH[i]; drums(x)
        for z, m in ((0, r), (1.5, r + 7), (2, r + 7), (3.5, r + 12 if r < 42 else r)): put(bas(m, BEAT * .9), x + z, .42)
        for z in (0, .75, 1.5, 2.5, 3.25): [put(nyl(m, .34), x + z, .11) for m in T]
    # a small flute answer after the long line
    for b, d, m in ((36.6, .5, 76), (37.2, .6, 79)): put(flu(m, d * BEAT), INTRO + b, .13)
    r, T = C
    drums(Z - 0, 1); [put(nyl(m, .8), Z, .13) for m in T]; put(bas(36, .7), Z, .5)
    for z, m in ((1.8, 72), (2.2, 76), (2.6, 79)): put(flu(m, .15), Z + z, .15)
    put(kik(), Z + 3, .75); put(clp(), Z + 3, .4); [put(nyl(m, .4), Z + 3, .14) for m in T]; put(flu(84, .3), Z + 3, .15)
    # the band steps back while the sound of a mark is heard
    for k, b in SFXB:
        p = int(tim(INTRO + b) * SR); w = int((.35 if k == '.' else .85) * SR); q = int(.04 * SR); e = np.ones(L); e[p:p + w] = .3; e = np.convolve(e, np.ones(q) / q, 'same'); o *= e
    for k, b in SFXB: put(mark(k), INTRO + b, .95)
    return o
