# One Dog, Lots of Dogs, the jug band song of Who Says Peep? (our own words, beat and tune): jug, washboard, a small plucked string. Two singers take turns, never two at the same time; the animals answer between the lines.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.4; INTRO = 4; TOTAL = 48
def tim(b): return b * BEAT
N = dict(G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
def one(k, b, a, c): return ('l%d' % k, 'emma', b, [[1, a], [1.5, c]])
def lots(k, b, a, c, d): return ('m%d' % k, 'brian', b, [[.6, a], [.5, c], [1.6, d]])
LN = [one(1, 0, 'E5', 'G5'), lots(1, 4, 'E5', 'D5', 'C5'), one(2, 8, 'F5', 'A5'), lots(2, 12, 'F5', 'E5', 'D5'), one(3, 16, 'E5', 'G5'), lots(3, 20, 'G5', 'E5', 'C5'),
      one(4, 24, 'D5', 'F5'), lots(4, 28, 'B4', 'D5', 'G5'), one(5, 32, 'E5', 'G5'), lots(5, 36, 'A5', 'G5', 'E5'), ('end', 'emma', 40, [[1, 'E5'], [1, 'D5'], [1.8, 'C5']])]
GN = {}
# one chord for every 4 beats, with the intro
CH = 'C C C F G C C G G C F C C'.split()
CHD = dict(C=(60, 64, 67), G=(59, 62, 67), F=(60, 65, 69)); RT = dict(C=36, G=43, F=41)
def ani(w):
    U = lambda d: np.arange(int(d * SR)) / SR
    def saw(f, u, n, a): ph = 2 * np.pi * np.cumsum(f) / SR; return sum(np.sin(h * ph) / h ** a for h in range(1, n))
    def bp(y, c, q): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f * (np.exp(-(np.log2(h / c) / q) ** 2)), len(y))
    if w == 'dog': u = U(.17); y = bp(saw(420 - 1100 * u + 500 * np.exp(-u * 60), u, 14, .6), 900, 1.1) * np.sin(np.pi * np.minimum(1, u / .17)) ** .6
    elif w == 'cat': u = U(.5); y = bp(saw(480 + 260 * np.sin(np.pi * u / .5), u, 14, .5), 700 + 0, .5) * .7 + bp(saw(480 + 260 * np.sin(np.pi * u / .5), u, 14, .5), 1900, .5); y = y * np.sin(np.pi * u / .5) ** .7
    elif w == 'duck': u = U(.2); y = bp(saw(250 - 260 * u, u, 26, .15), 1250, .55) * np.minimum(1, u / .015) * np.exp(-u * 7)
    elif w == 'pig': u = U(.24); y = bp(saw(130 + 60 * np.sin(np.pi * u / .24), u, 40, .2) + .7 * np.random.default_rng(4).normal(size=len(u)), 800, .8) * (.45 + .55 * (np.sin(2 * np.pi * 34 * u) > 0)) * np.sin(np.pi * u / .24)
    else: u = U(.12); y = np.sin(2 * np.pi * np.cumsum(3100 + 1500 * np.sin(np.pi * u / .12)) / SR) * np.sin(np.pi * u / .12)
    return y / np.abs(y).max()
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(17)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    def jug(m, d): # somebody blows over a big jug: a round low tone with breath, it slides up into the note
        u = U(d); f = hz(m) * 2 ** (-np.exp(-u * 30) * 2.4 / 12) * (1 + .012 * np.sin(2 * np.pi * 7 * u)); ph = 2 * np.pi * np.cumsum(f) / SR; b = flt(rng.normal(size=len(u)), 160, 700)
        return (np.sin(ph) + .75 * np.sin(2 * ph) + .4 * np.sin(3 * ph) + .16 * np.sin(4 * ph) + .55 * b * (1 + np.sin(ph))) * np.minimum(1, u / .025) * np.minimum(1, (d - u) / .05) * np.exp(-u * 1.8)
    def wash(d, up): # a thimble runs over the washboard
        u = U(d); r = (np.sin(2 * np.pi * (70 + (60 if up else 20) * u / d) * u) > .2); return flt(rng.normal(size=len(u)) * (.2 + r), 2200, 7200) * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .02)
    def tick(f): u = U(.05); return np.sin(2 * np.pi * f * u) * np.exp(-u * 120) + .3 * np.sin(2 * np.pi * f * 1.51 * u) * np.exp(-u * 150)
    def uke(m, d=.3): u = U(d); f = hz(m); return sum(np.sin(2 * np.pi * h * f * u) * h ** -1.1 * np.exp(-u * (8 + 3 * h)) for h in range(1, 8)) * np.minimum(1, u / .002) * np.minimum(1, (d - u) / .03)
    def stomp(): u = U(.2); return np.sin(2 * np.pi * np.cumsum(58 * (1 + .6 * np.exp(-u * 50))) / SR) * np.exp(-u * 16)
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    E = INTRO + 44
    for b in range(E):
        c = CH[b // 4]; r = RT[c]; m = r + (0, 7, 0, 7)[b % 4] - (12 if (0, 7, 0, 7)[b % 4] and r > 40 else 0) + 12
        put(once(('j', m), lambda: jug(m, .3)), b, .85)
        if b % 4 == 3: put(once(('q', m), lambda: jug(m + 2, .15)), b + .5, .7)
        if b % 2 == 0: put(once('s', stomp), b, .8)
        put(once('w1', lambda: wash(.13, 0)), b, .3); put(once('w2', lambda: wash(.07, 1)), b + .5, .26); put(once('w3', lambda: wash(.07, 1)), b + .75, .34)
        if b % 2: put(once('w4', lambda: wash(.19, 1)), b, .5)
        put(once(('u', c), lambda: sum(uke(x) for x in CHD[c]) / 2.4), b + .5, .4)
        if b % 4 == 2: put(once('t1', lambda: tick(1450)), b + .25, .25); put(once('t2', lambda: tick(1900)), b + .75, .22)
    # the jug alone at the start: a little question
    for i, m in enumerate((48, 52, 55, 57, 55, 52)): put(jug(m, .2), i * .5, .5)
    # who is sung about answers: one voice, then three
    for i, w in enumerate(('dog', 'cat', 'duck', 'pig', 'chick')):
        y = ani(w); g = dict(dog=.5, cat=.36, duck=.42, pig=.6, chick=.34)[w]; b0 = INTRO + i * 8; put(y, b0 + 2.75, g)
        for q, k in ((2.9, 1), (3.25, 1.12), (3.6, .92)): x = np.arange(0, len(y) - 1, k); put(np.interp(x, np.arange(len(y)), y), b0 + 4 + q, g * .8)
    put(jug(48, .7), E, .9); put(sum(uke(x, .7) for x in (60, 64, 67, 72)) / 2.6, E, .6); put(once('s', None), E, .8); put(wash(.3, 1), E, .5)
    put(ani('chick'), E + 2, .6); put(ani('chick'), E + 2.5, .55)
    return o
