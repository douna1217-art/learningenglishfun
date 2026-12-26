# The soul song of Help Me! (our own words, beat and tune): 1960s soul: hand claps on two and four, a tambourine, a running bass, a warm organ, and horns that answer every line. Four singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.46; INTRO = 4; TOTAL = 38
def tim(b): return b * BEAT
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, Bb4=70, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('help_me', 'ava', 0, [[1.1, 'A4'], [1.6, 'C5']]),
      ('see_you', 'emma', 4, [[.8, 'C5'], [.8, 'D5'], [1.4, 'C5', 'A4']]),
      ('help_him', 'brian', 8, [[1.1, 'D5'], [1.5, 'Bb4']]),
      ('help_her', 'andrew', 12, [[1.1, 'C5'], [1.5, 'A4']]),
      ('catch_it', 'ava', 16, [[1.1, 'D5'], [1.2, 'F5']]),
      ('help_us', 'emma', 20, [[1.1, 'A4'], [1.6, 'C5', 'A4']]),
      ('help_them', 'brian', 24, [[1.1, 'Bb4'], [1.5, 'G4']]),
      ('all_clap', 'ava', 28, [[.8, 'C5'], [.8, 'E5'], [1.6, 'F5']])]
CH = 'F F D B F B F C F F'.split()
CHD = dict(F=(60, 65, 69), D=(62, 65, 69), B=(62, 65, 70), C=(60, 64, 70)); RT = dict(F=29, D=26, B=34, C=36)
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(5)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def kick(): u = U(.2); return np.sin(2 * np.pi * (50 * u + 2.4 * (1 - np.exp(-u * 32)))) * np.exp(-u * 16)
    def snare(): u = U(.14); return np.sin(2 * np.pi * 190 * u) * np.exp(-u * 38) * .7 + np.diff(nz(.14), prepend=0) * np.exp(-u * 30) * .5
    def tamb(l=.05): # little jingles
        u = U(l + .05); return np.diff(np.diff(nz(l + .05), prepend=0), prepend=0) * np.exp(-u / l * 2) + .5 * np.sin(2 * np.pi * 7300 * u) * np.exp(-u / l * 2.4)
    def clap(): # many hands, not quite together
        y = np.zeros(int(.2 * SR))
        for d in (0, .008, .017, .026):
            u = U(.2 - d); c = np.diff(nz(.2 - d), prepend=0) * np.exp(-u * 42); y[len(y) - len(c):] += c * .55
        return y
    def crash(): u = U(.9); return np.diff(nz(.9), prepend=0) * np.exp(-u * 5)
    def bass(m, d): u = U(d); f = hz(m) * u; return (np.sin(2 * np.pi * f) + .5 * np.sin(4 * np.pi * f) + .22 * np.sin(6 * np.pi * f)) * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .03) * np.exp(-u * 2)
    def organ(m, d): # drawbars and a slowly turning speaker
        u = U(d); f = hz(m); y = sum(a * np.sin(2 * np.pi * f * h * u + .25 * np.sin(2 * np.pi * 6.2 * u)) for h, a in ((.5, .5), (1, 1), (2, .55), (3, .25), (4, .16))); return y * np.minimum(1, u / .012) * np.minimum(1, (d - u) / .04) * (1 + .12 * np.sin(2 * np.pi * 6.2 * u))
    def horn(m, d): # trumpet and saxophone together
        u = U(d); f = hz(m) * (1 - .03 * np.exp(-u * 40)); p = 2 * np.pi * np.cumsum(f) / SR; b = np.minimum(1, u / .035); y = sum(np.sin(h * p) / h ** (1.9 - .8 * b) for h in range(1, 11)); return y * b * np.minimum(1, (d - u) / .05) * np.exp(-u * 1.1)
    n = INTRO + 36
    for b in range(0, n, 4):
        c = CH[b // 4]; r = RT[c]
        for z in range(4):
            put(tamb(), b + z, .07); put(tamb(.07), b + z + .5, .13); put(snare(), b + z, .1 if z % 2 == 0 else .2)
            if z % 2: put(clap(), b + z, .5)
        put(kick(), b, .85); put(kick(), b + 1.5, .5); put(kick(), b + 2, .8)
        for z, s, d, g in ((0, 0, .7, .3), (.75, 0, .22, .16), (1, 12, .4, .22), (1.5, 7, .4, .22), (2, 0, .6, .28), (2.5, 7, .35, .2), (3, 9, .4, .22), (3.5, 10, .4, .2)): put(bass(r + 12 + s if r < 32 else r + s, tim(d)), b + z, g)
        for m in CHD[c]: [put(organ(m, tim(.34)), b + z, .035) for z in (.5, 1.5, 2.5)]
    H = dict(F=(69, 72, 77), D=(69, 74, 77), B=(70, 74, 77), C=(70, 76, 79))
    # the horns: a call at the start, a two-note answer at the end of every line, a big finish
    for z, m, d in ((0, 72, .5), (.5, 72, .3), (1, 74, .5), (1.5, 72, .3), (2, 77, .9), (3, 76, .4), (3.5, 74, .4)): put(horn(m, tim(d)), z, .1); put(horn(m - 5, tim(d)), z, .05)
    for b in range(INTRO, INTRO + 32, 4):
        for z, d in ((3, .35), (3.5, .42)):
            for m in H[CH[b // 4]]: put(horn(m, tim(d)), b + z, .05)
    for z, m, d in ((0, 77, .5), (.5, 76, .3), (1, 74, .5), (1.5, 72, .3), (2, 74, .5), (2.5, 76, .4), (3, 77, .9)): put(horn(m, tim(d)), INTRO + 32 + z, .1); put(horn(m - 5, tim(d)), INTRO + 32 + z, .05)
    for z in (.5, 1.5, 2.5): put(clap(), INTRO + 32 + z, .35)
    for m in (53, 60, 65, 69, 72, 77): put(horn(m, tim(1.6)), n, .06)
    put(kick(), n, 1); put(crash(), n, .2); put(clap(), n, .6); put(bass(41, tim(1.2)), n, .3)
    return o
