# Cha-Cha-Cha, the dance of What Did the Monkey See? (our own words, beat and tune): cowbell, guiro, congas, piano and trumpet. Two singers take turns, never two at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.5; INTRO = 4; TOTAL = 36
def tim(b): return b * BEAT
N = dict(G4=67, Gs4=68, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
# two actions on beats 1 and 2, then cha-cha-cha: short, short, long
def chas(k, v, b, a, c, d): return (k, v, b, [[.5, a], [.5, c], [.85, d]])
LN = [('l1', 'emma', 0, [[.6, 'C5'], [.4, 'D5'], [.9, 'E5']]), chas('c1', 'emma', 2, 'G5', 'F5', 'E5'),
      ('l2', 'brian', 4, [[.6, 'D5'], [.4, 'C5'], [.9, 'D5']]), chas('c2', 'brian', 6, 'F5', 'E5', 'D5'),
      ('l3', 'emma', 8, [[.6, 'B4'], [.4, 'C5'], [.9, 'D5']]), chas('c3', 'emma', 10, 'F5', 'E5', 'D5'),
      ('l4', 'brian', 12, [[.6, 'E5'], [.4, 'D5'], [.9, 'C5']]), chas('c4', 'brian', 14, 'E5', 'D5', 'C5'),
      ('l5', 'emma', 16, [[1, 'E5', 'F5'], [.5, 'G5'], [.5, 'F5'], [.5, 'E5'], [.5, 'D5'], [.9, 'E5']]),
      ('l6', 'brian', 20, [[1, 'D5', 'E5'], [.5, 'F5'], [.5, 'E5'], [.5, 'D5'], [.5, 'C5'], [.9, 'D5']]),
      ('l7', 'emma', 24, [[.5, 'D5'], [.5, 'E5'], [.9, 'F5']]), chas('c7', 'emma', 26, 'G5', 'F5', 'E5'),
      ('l8', 'brian', 28, [[1, 'E5', 'D5'], [.9, 'C5']]), chas('c8', 'brian', 30, 'D5', 'B4', 'C5'),
      ('hey', 'emma', 32, [[.9, 'C5', 'G5']])]
GN = dict(hey=1.3)
# one chord for every 2 beats, with the intro
CH = 'C G7  C C Dm G7  G7 G7 C C  F C G7 G7  G7 C G7 C  C C'.split()
CHD = dict(C=(64, 67, 72), G7=(65, 67, 71), Dm=(65, 69, 74), F=(65, 69, 72)); RT = dict(C=48, G7=43, Dm=50, F=41)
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
    def tamb(g): # the tambourine: skin and little bells
        u = U(.09); return flt(nz(.09), 5200, 11000) * np.exp(-u * 45) * .6 + sum(np.sin(2 * np.pi * f * u) for f in (6100, 7350, 8800)) * np.exp(-u * 60) * .12
    def mand(m, d): # the mandolin: a fast tremolo on two strings
        u = U(d); y = np.zeros(len(u)); f = hz(m); st = 1 / 13.5
        for q in np.arange(0, d - .02, st):
            p = int(q * SR); v = u[:len(u) - p]; y[p:] += sum(np.sin(2 * np.pi * h * f * (1 + .001 * (h % 2)) * v) * h ** -.9 * np.exp(-v * (11 + 4 * h)) for h in range(1, 9))
        return y * .5 * np.minimum(1, (d - u) / .03)
    def bellc(g): u = U(.12); return (np.sign(np.sin(2 * np.pi * 562 * u)) * .5 + np.sign(np.sin(2 * np.pi * 845 * u)) * .5) * np.exp(-u * 34) * .5
    def guiro(d): u = U(d); return flt(nz(d), 2600, 7000) * (.35 + .65 * (np.sin(2 * np.pi * (46 + 50 * u) * u) > 0)) * np.minimum(1, u / .02) * np.minimum(1, (d - u) / .02)
    def conga(f, d, k): u = U(d); q = f * (1 + .25 * np.exp(-u * 70)); return np.sin(2 * np.pi * np.cumsum(q) / SR) * np.exp(-u * k) + .15 * flt(nz(d), 700, 2600) * np.exp(-u * 90)
    def pno(m, d=.24): u = U(d); f = hz(m); return sum(np.sin(2 * np.pi * h * f * (1 + .0004 * h * h) * u) * h ** -1.15 * np.exp(-u * (5 + 2.4 * h)) for h in range(1, 9)) * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .03)
    def trp(m, d): u = U(d); f = hz(m) * (1 + .005 * np.sin(2 * np.pi * 5.5 * u) * np.minimum(1, u / .2)); ph = 2 * np.pi * np.cumsum(f) / SR; b = np.minimum(1, u / .05); return sum(np.sin(h * ph) * h ** -.8 * b ** (.3 * h) for h in range(1, 11)) / 3 * np.minimum(1, u / .015) * np.minimum(1, (d - u) / .04)
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    E = INTRO + 32
    for b in range(E):
        put(once('cb', lambda: bellc(1)), b, .42 if b % 2 == 0 else .3); put(once('gl', lambda: guiro(.3)), b, .3)
        for q in (.5, .75): put(once('gs', lambda: guiro(.09)), b + q, .2)
        # congas: the two quick beats of the cha-cha-cha
        if b % 4 == 3: put(once('co', lambda: conga(196, .25, 14)), b, .6); put(once('co', None), b + .5, .6)
        elif b % 4 == 1: put(once('cs', lambda: conga(320, .12, 34)), b, .5)
        else: put(once('ct', lambda: conga(262, .1, 40)), b + .5, .3)
        if b % 4 == 0: put(once('k', lambda: drum(66, .2, 16)), b, .5)
    for h, c in enumerate(CH):
        b = h * 2; r = RT[c]
        if b >= E: continue
        for q, m in ((0, r), (1, r + 7), (1.5, r + 12)): put(once(('b', m), lambda: bass(m, .3)), b + q, .75)
        for q in (.5, 1, 1.5): put(once(('p', c), lambda: sum(pno(m) + .6 * pno(m + 12) for m in CHD[c]) / 3), b + q, .5)
    def horn(b, L_):
        for q, m, d in L_: put(once(('t', m, d), lambda: trp(m, d)), b + q, .4)
    horn(0, ((0, 72, .22), (.5, 76, .22), (1, 79, .42), (2, 77, .16), (2.5, 76, .16), (3, 74, .4)))
    # the trumpet answers after the long lines; claps on every cha-cha-cha
    horn(INTRO + 19.5, ((0, 79, .16),)); horn(INTRO + 23.5, ((0, 77, .16),))
    for b in (2, 6, 10, 14, 26, 30):
        for q in (0, .5, 1): put(once('c', clap), INTRO + b + q, .42)
    for b in range(16, 24): put(once('c', None), INTRO + b, .22 if b % 2 else 0)
    put(clap(), E, .8); put(bass(48, .4), E, .9); put(sum(pno(m, .5) for m in (64, 67, 72, 76)) / 3, E, .7)
    horn(E, ((1, 79, .16), (1.5, 77, .16), (2, 76, .4), (3, 71, .16), (3.5, 72, .24)))
    for q, r in ((3, 43), (3.5, 48)): put(bass(r, .24), E + q, .9); put(sum(pno(m) for m in ((65, 67, 71) if q == 3 else (64, 67, 72))) / 3, E + q, .8); put(clap(), E + q, .6)
    return o
