# The Tiptoe Tango of Who Made the Sticky Marks? (our own words, beat and tune): sneaky plucked strings, a bandoneon with short chords, a violin, and a big Ole at the end. Two singers take turns, never two at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.55; INTRO = 4; TOTAL = 36
def tim(b): return b * BEAT
N = dict(G4=67, Gs4=68, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
LN = [('l1a', 'emma', 0, [[.85, 'C5', 'E5']]), ('l1b', 'emma', 1, [[.85, 'C5', 'E5']]), ('l1c', 'emma', 2, [[.68, 'E5'], [.32, 'D5'], [.9, 'C5']]),
      ('l2a', 'brian', 4, [[1, 'B4', 'D5'], [.9, 'D5', 'B4']]), ('l2b', 'brian', 6, [[.68, 'E5'], [.32, 'D5'], [.9, 'C5']]),
      ('l3a', 'emma', 8, [[.85, 'C5', 'E5']]), ('l3b', 'emma', 9, [[.85, 'C5', 'E5']]), ('l3c', 'emma', 10, [[.68, 'F5'], [.32, 'E5'], [.9, 'D5']]),
      ('l4a', 'andrew', 12, [[.78, 'D5'], [.22, 'D5'], [.9, 'C5', 'C5']]), ('l4b', 'andrew', 14, [[.68, 'D5'], [.32, 'C5'], [.9, 'B4']]),
      ('l5', 'emma', 16, [[1, 'C5', 'C5'], [.72, 'E5'], [.28, 'D5'], [1, 'E5', 'F5'], [.9, 'G5']]),
      ('l6', 'brian', 20, [[.6, 'F5'], [.4, 'E5'], [.68, 'D5'], [.32, 'C5'], [1, 'B4', 'D5'], [.9, 'E5']]),
      ('l7a', 'emma', 24, [[.5, 'A4'], [.5, 'B4'], [.85, 'C5']]), ('l7b', 'emma', 26, [[.4, 'C5'], [.35, 'D5'], [.5, 'E5'], [.7, 'E5']]),
      ('l8a', 'brian', 28, [[1.2, 'F5', 'E5']]), ('l8b', 'brian', 29.5, [[.27, 'D5'], [.23, 'D5'], [.68, 'E5'], [.32, 'B4'], [1, 'A4']]),
      ('ole', 'emma', 32, [[1.5, 'E5', 'A5']])]
GN = dict(ole=1.35, l4a=1.12)
# one chord for every 2 beats, with the intro
CH = 'Am E  Am Am E Am  Am Dm Am E  C C Dm E  Am E Dm E  Am Am'.split()
CHD = dict(Am=(69, 72, 76), E=(68, 71, 76), Dm=(69, 74, 77), C=(67, 72, 76)); RT = dict(Am=45, E=40, Dm=50, C=48)
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(15)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    def reed(m, d, at=.012): # the bandoneon: two reeds, a little apart
        u = U(d); y = 0
        for c in (0, .05): f = hz(m + c); y = y + sum(np.sin(2 * np.pi * h * f * u + h) * h ** -.95 * (1 if h % 2 else .55) for h in range(1, 13) if h * f < 9000)
        return y / 4 * np.minimum(1, u / at) * np.minimum(1, (d - u) / .03)
    def vio(m, d): # the violin, slides into the note
        u = U(d); f = hz(m) * 2 ** (-np.exp(-u * 16) * 1.5 / 12) * (1 + .006 * np.sin(2 * np.pi * 5.6 * u) * np.minimum(1, u / .25)); ph = 2 * np.pi * np.cumsum(f) / SR
        return sum(np.sin(h * ph) * h ** -1.05 for h in range(1, 10)) / 2 * np.minimum(1, u / .05) * np.minimum(1, (d - u) / .08)
    def piz(m, d=.3): u = U(d); f = hz(m); return sum(np.sin(2 * np.pi * h * f * u) * h ** -1.0 * np.exp(-u * (9 + 3 * h)) for h in range(1, 9)) * np.minimum(1, u / .002)
    def bass(m, d): u = U(d); f = hz(m - 12) * 2 ** (-np.exp(-u * 45) * 1.2 / 12); ph = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(ph) + .7 * np.sin(2 * ph) + .4 * np.sin(3 * ph) + .2 * np.sin(4 * ph)) * np.exp(-u * 3.5) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03)
    def drum(f0, d, k): u = U(d); f = f0 * (1 + .5 * np.exp(-u * 60)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * k)
    def clap():
        y = np.zeros(int(.2 * SR))
        for dd in (0, .011, .022): p = int(dd * SR); u = U(.17); y[p:p + len(u)] += flt(nz(.17), 900, 3600) * np.exp(-u * (85 if dd < .02 else 32))
        return y
    def cast(): # castanets
        u = U(.05); return (np.sin(2 * np.pi * 2300 * u) + .6 * np.sin(2 * np.pi * 3100 * u)) * np.exp(-u * 130) + .2 * flt(nz(.05), 2000, 8000) * np.exp(-u * 140)
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    E = INTRO + 32
    # the intro: on tiptoe
    for z, m in ((0, 57), (.5, 60), (1, 64), (1.5, 63), (2, 64), (2.5, 68), (3, 71), (3.5, 76)): put(once(('z', m), lambda: piz(m)), z, .5)
    for z in (1, 3): put(once('ca', cast), z, .3)
    for z in (3.25, 3.5, 3.75): put(once('ca', cast), z, .24)
    for h, c in enumerate(CH):
        b = h * 2; r = RT[c]
        if b < INTRO or b >= E: continue
        sneak = 24 <= b - INTRO < 28; mid = 16 <= b - INTRO < 24
        if sneak: # who is it? everything gets quiet
            for z, m in ((0, r + 12), (.5, r + 15), (1, r + 19), (1.5, r + 15)): put(once(('z', m), lambda: piz(m)), b + z, .5)
            put(once('ca', cast), b + 1, .25); continue
        if mid: # the habanera beat
            for z, m in ((0, r), (.75, r + 7), (1, r + 12), (1.5, r + 7)): put(once(('b', m), lambda: bass(m, .3)), b + z, .7)
        else:
            for z in (0, 1): put(once(('b', r + 7 * z), lambda: bass(r + 7 * z, .4)), b + z, .8)
        for z in (0, .5, 1, 1.5):
            put(once(('r', c), lambda: sum(reed(m, .13) for m in CHD[c]) / 3), b + z, .5 if z in (0, 1) else .2)
        put(once('k', lambda: drum(66, .2, 16)), b, .6); put(once('k', None), b + 1, .35)
        for z in (.5, 1.5, 1.75): put(once('ca', cast), b + z, .16)
    def vl(b, L_, g):
        for z, d, m in L_: put(vio(m, d * BEAT), INTRO + b + z, g)
    vl(2.9, ((0, .2, 76), (.25, .8, 81)), .1); vl(7, ((0, .3, 81), (.35, .6, 84)), .1); vl(11, ((0, .3, 81), (.35, .6, 86)), .1); vl(15, ((0, .3, 80), (.35, .6, 83)), .1)
    vl(16, ((0, 1.9, 67), (2, 1.9, 64), (4, 1.9, 65), (6, 1.9, 68)), .09); vl(27.4, ((0, .5, 88),), .12)
    for z, m in ((31, 64), (31.25, 66), (31.5, 68), (31.75, 71)): put(reed(m, .13), INTRO + z, .34)
    # Ole! and the two last chords: chan, chan
    e = E
    for z in (0, .5, 1): put(once('c', clap), e + z, .8)
    put(sum(reed(m, 1.0) for m in (69, 72, 76)) / 4, e, .34); put(bass(45, .5), e, .9); put(drum(66, .3, 12), e, .8)
    for z in (1.25, 1.5, 1.75): put(once('ca', cast), e + z, .3)
    put(sum(reed(m, .22) for m in (68, 71, 74, 76)) / 4, e + 2, .75); put(bass(40, .3), e + 2, .9); put(clap(), e + 2, .6)
    put(sum(reed(m, .3) for m in (69, 72, 76)) / 4, e + 2.75, .6); put(bass(45, .4), e + 2.75, .9); put(drum(66, .3, 12), e + 2.75, .6)
    return o
