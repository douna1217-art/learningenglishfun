# Swim, Fly, Run!, the surf rock of What Can the Penguin Do? (our own words, beat and tune): twanging guitar with tremolo picking, bass, drums with tom rolls. Two singers take turns, never two at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.4; INTRO = 4; TOTAL = 52
def tim(b): return b * BEAT
N = dict(A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
def three(k, v, b, a, c, d): return (k, v, b, [[1, a], [1, c], [1.2, d]])
LN = [('l1', 'emma', 0, [[.5, 'C5'], [1, 'E5'], [.5, 'D5'], [1.5, 'E5']]), three('c1', 'brian', 4, 'E5', 'D5', 'C5'),
      ('l2', 'emma', 8, [[.5, 'D5'], [1, 'F5'], [.5, 'E5'], [1.5, 'F5']]), three('c2', 'brian', 12, 'F5', 'E5', 'D5'),
      ('l3', 'emma', 16, [[.5, 'E5'], [1, 'G5'], [.5, 'F5'], [1.5, 'G5']]), ('l4', 'brian', 20, [[.5, 'C5'], [1, 'E5', 'D5'], [.5, 'D5'], [1.5, 'E5']]),
      ('l5', 'emma', 24, [[.5, 'D5'], [1, 'F5', 'E5'], [.5, 'E5'], [1.5, 'F5']]), three('c5', 'brian', 28, 'C5', 'D5', 'E5'),
      ('l6', 'emma', 32, [[.5, 'E5'], [1, 'G5', 'F5'], [.5, 'E5'], [1.5, 'G5']]), three('c6', 'brian', 36, 'E5', 'F5', 'G5'),
      ('l7', 'emma', 40, [[1, 'F5'], [.5, 'E5'], [1, 'D5'], [1.2, 'C5']]),
      ('hey', 'emma', 44, [[1.1, 'C5', 'G5']])]
GN = dict(hey=1.3)
# one chord for every 4 beats, with the intro
CH = 'Am C C Dm Dm C G Dm Am C C G C'.split()
CHD = dict(C=(60, 64, 67), G=(59, 62, 67), Dm=(62, 65, 69), Am=(57, 60, 64), F=(60, 65, 69)); RT = dict(C=36, G=43, Dm=38, Am=45, F=41)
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
    def twang(m, d, a=1.0): u = U(d); f = hz(m) * (1 + .004 * np.sin(2 * np.pi * 6 * u)); ph = 2 * np.pi * np.cumsum(f) / SR; return sum(np.sin(h * ph) * abs(np.sin(np.pi * h * .13)) / h ** .75 * np.exp(-u * (3 + 1.3 * h)) for h in range(1, 13)) * np.minimum(1, u / .002) * np.minimum(1, (d - u) / .02) * a
    def snare(): u = U(.16); return (flt(nz(.16), 1500, 7500) * np.exp(-u * 26) + .6 * np.sin(2 * np.pi * 190 * u) * np.exp(-u * 30))
    def ride(): u = U(.12); return flt(nz(.12), 6500, 11500) * np.exp(-u * 40)
    def tom(f): u = U(.24); return np.sin(2 * np.pi * np.cumsum(f * (1 + .5 * np.exp(-u * 40))) / SR) * np.exp(-u * 13)
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    def tw(b, m, d=.2, g=.5):
        w = once(('g', m, d), lambda: twang(m, d)); put(w, b, g); put(w, b + .31, g * .28); put(w, b + .62, g * .13)
    E = INTRO + 44
    for b in range(E):
        c = CH[b // 4]; r = RT[c]
        put(once('r', ride), b, .34); put(once('r', ride), b + .5, .22)
        if b % 2 == 0: put(once('k', lambda: drum(62, .2, 15)), b, .7)
        else: put(once('s', snare), b, .5)
        if b % 4 == 2: put(once('s', snare), b + .5, 0); put(once('k', None), b + .5, .5)
        for q, m in ((0, r), (.5, r), (1, r)) if 0 else ((0, r + (0, 0, 7, 5)[b % 4]), (.5, r + (0, 0, 7, 5)[b % 4])): put(once(('b', m), lambda: bass(m, .19)), b + q, .8)
        if b % 2: put(once(('c', c), lambda: sum(twang(m, .12) for m in CHD[c]) / 2), b, .42)
        else: put(once(('c', c), lambda: sum(twang(m, .12) for m in CHD[c]) / 2), b + .5, .2)
    # the wave: a tremolo run down at the start, short answers between the lines
    for i, m in enumerate((76, 76, 75, 75, 74, 74, 72, 72, 71, 71, 69, 69, 67, 67, 69, 71)): tw(i * .25, m - 12, .12, .62)
    for i in range(6): put(once(('t', i // 2), lambda: tom((150, 118, 92)[i // 2])), 2.5 + i * .25, .5)
    for b0, L_ in ((3.6, (60, 62)), (11.6, (62, 64)), (19.6, (64, 62)), (27.6, (62, 60)), (35.6, (64, 67))):
        for i, m in enumerate(L_): tw(INTRO + b0 + i * .2, m - 12, .1, .3)
    for b in (4, 12, 28, 36):
        for q in (0, 1, 2): put(once('cl', clap), INTRO + b + q, .4)
    for i in range(4): put(once(('t', i % 3), None) if ('t', i % 3) in P else tom(110), E - .5 + (i - 2) * .25, .5)
    put(sum(twang(m, .9) for m in (48, 60, 64, 67)) / 2.5, E, .8); put(bass(36, .5), E, .9); put(clap(), E, .7); put(once('k', None), E, .8)
    for i, m in enumerate((67, 69, 71, 72)): tw(E + 1.5 + i * .25, m - 12, .14, .55)
    put(sum(twang(m, .7) for m in (48, 60, 64, 67)) / 2.5, E + 2.5, .8); put(bass(36, .4), E + 2.5, .9); put(once('s', snare), E + 2.5, .5)
    return o
