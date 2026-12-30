# Stomp, Stomp! The kitchen stomp of Who Drums in the Kitchen? (our own words, beat and tune): buckets, spoons, brooms and feet. After every word the feet stomp its beats: dish (one stomp), dishes (two stomps). One singer at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.38; INTRO = 4; TOTAL = 48
def tim(b): return b * BEAT
N = dict(G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
def one(k, b, a): return ('l%d' % k, 'emma', b, [[1.4, a]])
def many(k, b, a, c): return ('m%d' % k, 'brian', b, [[1.7, a, c]])
NT = [('E5', 'G5', 'E5'), ('D5', 'F5', 'D5'), ('E5', 'A5', 'G5'), ('D5', 'G5', 'F5'), ('G5', 'A5', 'C5')]
LN = [x for k, (a, c, d) in enumerate(NT) for x in (one(k + 1, k * 8, a), many(k + 1, k * 8 + 4, c, d))] + [('end', 'emma', 40, [[.5, 'G4'], [1, 'C5'], [.5, 'D5'], [2, 'E5', 'C5']])]
GN = {}
# when the feet stomp (in beats after the intro): as many as the word has
ST = [b for k in range(5) for b in (k * 8 + 2, k * 8 + 6, k * 8 + 6.75)]
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(23)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def stomp(): u = U(.4); return np.sin(2 * np.pi * np.cumsum(52 * (1 + 1.6 * np.exp(-u * 40))) / SR) * np.exp(-u * 9) * 1.3 + flt(nz(.4), 90, 900) * np.exp(-u * 26) * .7
    def bucket(f): u = U(.24); return (np.sin(2 * np.pi * np.cumsum(f * (1 + .35 * np.exp(-u * 60))) / SR) + .45 * np.sin(2 * np.pi * f * 1.62 * u)) * np.exp(-u * 19) + flt(nz(.24), 500, 2600) * np.exp(-u * 60) * .35
    def spoon(f): u = U(.12); return (np.sin(2 * np.pi * f * u) + .6 * np.sin(2 * np.pi * f * 2.41 * u) + .3 * np.sin(2 * np.pi * f * 3.9 * u)) * np.exp(-u * 48)
    def broom(d): u = U(d); return flt(nz(d), 2600, 7000) * np.sin(np.pi * u / d) ** 1.4
    def clap(): u = U(.16); e = sum(np.where(u > t, np.exp(-(u - t) * 90), 0) for t in (0, .011, .023)); return flt(nz(.16), 900, 3200) * e
    def bass(m, d): u = U(d); return (np.sin(2 * np.pi * hz(m) * u) + .5 * np.sin(4 * np.pi * hz(m) * u) + .25 * np.sin(6 * np.pi * hz(m) * u)) * np.exp(-u * 5) * np.minimum(1, u / .005) * np.minimum(1, (d - u) / .03)
    S, B1, B2, B3, C = stomp(), bucket(220), bucket(294), bucket(165), clap(); P1, P2 = spoon(1550), spoon(1960)
    RT = [36, 43, 41, 43, 36, 41]
    E = INTRO + 44
    for b in range(E):
        q = b % 4; r = RT[max(0, (b - INTRO) // 8) % 6]
        put(broom(.17), b, .32); put(broom(.1), b + .5, .22)
        for z, (y, g) in {0: (B3, .75), .75: (B1, .5), 1.5: (B2, .55), 2: (B3, .6), 2.75: (B1, .45), 3.25: (B1, .4), 3.5: (B2, .5)}.items():
            if int(z) == q: put(y, b + z - q, g)
        for z in (.5, .75): put(P1 if z == .5 else P2, b + z, .13)
        if q in (0, 2): put(bass(r + (0 if q == 0 else 7), .5), b, .5)
        if q == 1 and b >= INTRO: put(C, b, .5)
    for b in ST: put(S, INTRO + b, 1.25); put(C, INTRO + b, .8)
    for i, y in enumerate((B1, B1, B2, B2)): put(y, i * .25 + INTRO - 1, .7)
    # the end: a roll over all buckets, three stomps
    for i in range(6): put((B1, B2, B3)[i % 3], E + i / 6, .4 + i * .06)
    for b in (1, 1.75, 2.5): put(S, E + b, 1.3); put(C, E + b, .9)
    put(bass(36, .9), E + 2.5, .7); put(spoon(1180), E + 2.5, .4)
    return o
