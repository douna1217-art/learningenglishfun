# From the Farm to the Sea! The cumbia of The Boat with One Sock (our own words, beat and tune): flute, scraper, hand drum, bass. One singer at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.35; INTRO = 4; TOTAL = 53
def tim(b): return b * BEAT
N = dict(D4=62, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, Fs5=78, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
LN = [('a', 'emma', 0, [[1, 'C5'], [.8, 'C5'], [2.2, 'E5'], [1, 'C5'], [.8, 'D5'], [2.2, 'E5'], [1.2, 'A5'], [1.2, 'G5'], [1.6, 'E5']]),
      ('b', 'brian', 12, [[1, 'D5'], [.8, 'D5'], [2.2, 'G5', 'E5'], [1, 'D5'], [.8, 'D5'], [2.2, 'E5', 'C5'], [1.2, 'G5'], [1.2, 'E5'], [1.6, 'D5']]),
      ('c', 'emma', 24, [[1, 'E5'], [.8, 'E5'], [2, 'A5'], [1, 'G5'], [.8, 'G5'], [2.4, 'E5', 'D5'], [1.2, 'A5'], [1.2, 'G5'], [1.6, 'E5']]),
      ('d', 'brian', 36, [[1, 'C5'], [.8, 'D5'], [2, 'E5'], [1, 'E5'], [.8, 'G5'], [2.2, 'A5', 'G5'], [.9, 'G5'], [1.1, 'E5'], [.9, 'D5'], [1.5, 'A4']])]
GN = {}
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(97)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = hz
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def gui(d): # the scraper: a stick over the ribs, every rib one tick
        u = U(d); return flt(nz(d), 2600, 8000) * (.25 + .75 * (np.sin(2 * np.pi * (46 + 60 * u / d) * u) > .2)) * np.minimum(1, u / .004) * np.minimum(1, (d - u) / .02)
    def drm(f, d, s): u = U(d); return np.sin(2 * np.pi * (f * u + f * .02 * (1 - np.exp(-u * 40)))) * np.exp(-u * (9 if s else 20)) + .35 * flt(nz(d), 300, 3500) * np.exp(-u * 90)
    def flu(m, d): # flute with breath
        u = U(d); f = fq(m); p = 2 * np.pi * np.cumsum(f * (1 + .006 * np.sin(2 * np.pi * 5.2 * u) * np.minimum(1, u / .25))) / SR; return (np.sin(p) + .32 * np.sin(2 * p) + .12 * np.sin(3 * p) + .1 * flt(nz(d), 1500, 5000)) * np.minimum(1, u / .03) * np.minimum(1, (d - u) / .05)
    def acc(m, d): u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * j * (1 + .0015 * k) * u) / j for j in (1, 2, 3, 5) for k in (-1, 1)) * np.minimum(1, u / .012) * np.minimum(1, (d - u) / .03)
    def bass(m, d): u = U(d); f = fq(m); return (np.sin(2 * np.pi * f * u) + .5 * np.sin(4 * np.pi * f * u) + .25 * np.sin(6 * np.pi * f * u)) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03) * np.exp(-u * 3)
    def clp(): u = U(.12); return flt(nz(.12), 900, 3200) * np.exp(-u * 45)
    Am, G, C, E7, Dm = (45, (64, 69, 72)), (43, (62, 67, 71)), (48, (64, 67, 72)), (40, (64, 68, 71)), (50, (62, 65, 69))
    CH = [Am, C, Am, G, C, G, Am, C, Am, Am, C, E7]; E = INTRO + 48
    for x in range(0, E, 4):
        r, T = CH[(x - INTRO) // 4] if x >= INTRO else Am; f = r + 7 if r < 46 else r - 5
        for z, m, d in ((0, r, 1.7), (2, f, .9), (3, r + 12 if r < 45 else r, .9)): put(bass(m, BEAT * d), x + z, .6)
        for z in (0, 2): put(gui(BEAT * .92), x + z, .2); put(gui(.09), x + z + 1, .2); put(gui(.09), x + z + 1.5, .16)
        for z, fr, d, s, g in ((0, 92, .4, 1, .5), (1, 210, .2, 0, .34), (1.5, 210, .2, 0, .3), (2, 92, .4, 1, .4), (3, 250, .2, 0, .36), (3.5, 210, .2, 0, .24)): put(drm(fr, d, s), x + z, g)
        for z in (1, 3): [put(acc(m, BEAT * .5), x + z, .045) for m in T]
    for z, n, d in ((0, 81, .5), (.5, 79, .5), (1, 76, 1), (2, 79, .5), (2.5, 76, .5), (3, 74, .5), (3.5, 76, .5)): put(flu(n, BEAT * d), z, .16)
    for l in range(3):  # the flute answers at the end of a line
        for z, n, d in ((10.9, 76, .3), (11.2, 79, .3), (11.5, 81, .5)): put(flu(n, BEAT * d * 1.2), INTRO + l * 12 + z, .13)
    for q in (0, 24): [put(clp(), INTRO + q + z, .4) for z in (8, 9.2, 10.4)]
    [put(drm(330, .1, 0), INTRO + 12 + z, .5) for z in (8, 9.2, 10.4)]
    for z, n in zip((0, .5, 1, 1.5), (76, 79, 81, 84)): put(flu(n, BEAT * .5), E + z, .2)
    [put(acc(m, .5), E + 2, .07) for m in (57, 64, 69, 72)]; put(bass(45, .5), E + 2, .7); put(drm(92, .4, 1), E + 2, .6); put(flu(81, .5), E + 2, .16); put(clp(), E + 2, .5); put(clp(), E + 3, .5); put(gui(.09), E + 3, .3)
    return o
