# Round the Town, the tarantella of Where Is Teddy? (our own words, beat and tune): a quick six-eight dance with tambourine, mandolin and accordion. Two singers take turns, never two at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.5; INTRO = 4; TOTAL = 36
def tim(b): return b * BEAT
N = dict(G4=67, Gs4=68, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
L, S = .667, .333  # long and short: one beat has three parts
LN = [('l1', 'emma', 0, [[L, 'C5'], [S, 'B4'], [L, 'C5'], [S, 'D5'], [L, 'E5'], [S, 'D5'], [.9, 'E5']]),
      ('l2a', 'brian', 4, [[L, 'E5'], [S, 'E5'], [.62, 'F5']]), ('l2b', 'brian', 5.667, [[S, 'E5'], [L, 'D5'], [S, 'C5'], [.9, 'B4']]),
      ('l3a', 'emma', 8, [[L, 'C5'], [S, 'B4'], [.62, 'C5']]), ('l3b', 'emma', 9.667, [[S, 'D5'], [L, 'E5'], [S, 'F5'], [.9, 'E5']]),
      ('l4a', 'brian', 12, [[L, 'D5'], [S, 'D5'], [.62, 'E5']]), ('l4b', 'brian', 13.667, [[S, 'D5'], [L, 'C5'], [S, 'B4'], [.9, 'A4']]),
      ('l5', 'emma', 16, [[L, 'E5'], [S, 'E5'], [1, 'G5', 'G5', 'F5'], [L, 'E5'], [S, 'D5'], [.9, 'E5']]),
      ('l6', 'brian', 20, [[L, 'F5'], [S, 'F5'], [L, 'E5'], [S, 'D5'], [1, 'E5', 'E5', 'D5'], [.9, 'C5']]),
      ('l7a', 'emma', 24, [[L, 'D5'], [S, 'D5'], [.95, 'F5', 'F5', 'D5']]), ('l7b', 'emma', 26, [[L, 'C5'], [S, 'D5'], [.9, 'E5']]),
      ('l8a', 'brian', 28, [[L, 'E5'], [S, 'E5'], [.62, 'B4']]), ('l8b', 'brian', 29.667, [[S, 'B4'], [1, 'C5', 'C5', 'B4'], [1.1, 'A4']]),
      ('hey', 'emma', 32, [[.9, 'A4', 'E5']])]
GN = dict(hey=1.3)
# one chord for every 2 beats, with the intro
CH = 'Am E  Am Am Am E  Am Am Dm Am  C C F C  Dm Am E Am  Am Am'.split()
CHD = dict(Am=(69, 72, 76), E=(68, 71, 76), Dm=(69, 74, 77), C=(67, 72, 76), F=(69, 72, 77)); RT = dict(Am=45, E=40, Dm=50, C=48, F=41)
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
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    E = INTRO + 32; T3 = 1 / 3
    # the intro: the mandolin starts to turn
    for z, m in enumerate((69, 71, 72, 71, 72, 74, 76, 74, 76, 77, 76, 74)): put(once(('m', m), lambda: mand(m, .16)), z * T3, .5)
    for z in range(48 * 2 + 12):
        b = z * T3
        if b < E + 2.9: put(once('t', lambda: tamb(1)), b, .2 if z % 3 else .42)
    for h, c in enumerate(CH):
        b = h * 2; r = RT[c]
        if b >= E: continue
        for z in (0, 1):
            put(once(('b', r + 7 * z), lambda: bass(r + 7 * z, .3)), b + z, .8)
            if b >= INTRO:
                for q in (T3, 2 * T3): put(once(('r', c), lambda: sum(reed(m, .11) for m in CHD[c]) / 3), b + z + q, .42 if q < .5 else .34)
        put(once('k', lambda: drum(66, .2, 16)), b, .55); put(once('k', None), b + 1, .4)
        if 16 <= b - INTRO < 24: put(once('c', clap), b + 1, .35)
    # the mandolin answers at the end of every line
    def ans(b, L_):
        for z, m in enumerate(L_): put(once(('m', m), lambda: mand(m, .16)), INTRO + b + z * T3, .34)
    ans(3, (81, 79, 76)); ans(7, (80, 83, 86)); ans(11, (81, 84, 88)); ans(15, (81, 79, 76)); ans(19, (79, 84, 88)); ans(23, (84, 83, 79)); ans(27, (84, 86, 88)); ans(31, (76, 80, 83))
    # Hey! once round, and the last two chords
    e = E
    put(clap(), e, .8); put(sum(reed(m, .4) for m in (69, 72, 76)) / 4, e, .5); put(bass(45, .4), e, .9)
    for z, m in enumerate((81, 80, 81, 83, 84, 83)): put(once(('m', m), lambda: mand(m, .16)), e + 1 + z * T3, .5)
    for q, C_, r in ((3, (68, 71, 76), 40), (3.5, (69, 72, 76, 81), 45)):
        put(sum(reed(m, .22) for m in C_) / 4, e + q, .8); put(bass(r, .3), e + q, .9); put(drum(66, .3, 12), e + q, .6)
    put(clap(), e + 3.5, .8)
    return o
