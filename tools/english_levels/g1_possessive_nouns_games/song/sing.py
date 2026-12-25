# The surf song (our own words, beat and tune): a twangy guitar with a spring echo, tom-toms, the surf beat; a girl, a boy and a woman sing in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.38; INTRO = 4; TOTAL = 49
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('wbone', 'ana', 0, [[.8, 'A4'], [1, 'C5'], [.6, 'A4'], [1.1, 'E5']]), ('dbone', 'ana', 4, [[.5, 'A4'], [1.1, 'E5'], [1.7, 'A4']]),
      ('wmap', 'brian', 8, [[.8, 'A4'], [1, 'C5'], [.6, 'A4'], [1.1, 'E5']]), ('kmap', 'brian', 12, [[1.4, 'E5'], [1.9, 'A4']]),
      ('apo', 'ava', 16, [[2.4, 'G4', 'C5', 'A4', 'G4'], [1.1, 'C5']]), ('shows', 'ava', 20, [[1, 'D5'], [.5, 'D5'], [2, 'E5', 'C5']]),
      ('hat', 'ana', 24, [[.5, 'A4'], [1.2, 'C5'], [1.7, 'E5']]), ('tail', 'ana', 28, [[.5, 'A4'], [1.2, 'C5'], [1.7, 'A4']]),
      ('first', 'brian', 32, [[1, 'C5'], [.5, 'A4'], [1.9, 'C5', 'D5']]), ('then', 'brian', 36, [[1, 'D5'], [.5, 'C5'], [1.8, 'A4']]),
      ('wcup', 'ana', 40, [[.7, 'A4'], [.8, 'C5'], [.5, 'A4'], [.9, 'E5']]), ('mcup', 'ava', 43.2, [[.4, 'A4'], [1.7, 'E5', 'D5'], [1.5, 'A4']])]
CH = 'Am Am Am G F G Am Am F G Am Am'.split(); RT = dict(Am=33, G=31, F=29)
CHD = dict(Am=(57, 60, 64), G=(55, 59, 62), F=(57, 60, 65))
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); gt = np.zeros(L); rng = np.random.default_rng(5)
    def put(y, b, g, O=None): p = int(tim(b) * SR); O = o if O is None else O; y = y[:max(0, L - p)]; O[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def pluck(m, d): # a bright electric string with a little growl
        u = U(d); f = hz(m); y = sum(np.sin(2 * np.pi * h * f * u * (1 + .00012 * h * h)) * np.exp(-u * (2.2 + 1.1 * h)) * a for h, a in ((1, .8), (2, .7), (3, .55), (4, .4), (5, .3), (6, .22), (7, .16)))
        return np.tanh(1.6 * y) * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .02)
    def twang(m, b, d, g):  # fast double picking
        k = max(1, int(round(d * 4)))
        for i in range(k): put(pluck(m, tim(.3)), b + i * .25, g * (1 if i % 2 == 0 else .7), gt)
    def bass(m, d): u = U(d); f = hz(m + 12) * u; return np.tanh(1.5 * (np.sin(2 * np.pi * f) + .45 * np.sin(4 * np.pi * f))) * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .03) * np.exp(-u * 2)
    def kick(): u = U(.22); return np.sin(2 * np.pi * (52 * u + 3.2 * (1 - np.exp(-u * 32)))) * np.exp(-u * 16)
    def snare(): u = U(.2); return (np.diff(nz(.2), prepend=0) * .6 + nz(.2) * .4) * np.exp(-u * 22) * .55 + np.sin(2 * np.pi * 190 * u) * np.exp(-u * 26) * .7
    def tom(f): u = U(.3); return np.sin(2 * np.pi * (f * u + 1.6 * (1 - np.exp(-u * 22)))) * np.exp(-u * 11)
    def hat(): u = U(.06); return np.diff(nz(.06), prepend=0) * np.exp(-u * 70)
    def cym(): u = U(1.6); return np.diff(nz(1.6), prepend=0) * np.exp(-u * 3)
    # the start: a long slide down the string, then the toms
    u = U(tim(2.2)); f = 1100 * np.exp(-u * 2.2) + 110; put(np.tanh(1.5 * sum(np.sin(2 * np.pi * h * np.cumsum(f) / SR) / h for h in (1, 2, 3, 4))) * np.exp(-u * 1.2) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 13 * u))), 0, .16, gt)
    for i, f in enumerate((210, 210, 165, 165, 125, 125, 95, 95)): put(tom(f), 2 + i * .25, .62)
    for b in range(INTRO, INTRO + 48, 4):
        i = (b - INTRO) // 4; c = CH[i]; r = RT[c]
        if i == 11: continue
        for z in (0, 2, 2.5): put(kick(), b + z, .85)
        for z in (1, 1.5, 3): put(snare(), b + z, .42)
        for z in range(8): put(hat(), b + z / 2, .16)
        for z, m in ((0, r), (.75, r), (1.5, r + 7), (2, r + 12), (3, r + 7), (3.5, r + 5 if c == 'Am' else r + 7)): put(bass(m, tim(.6)), b + z, .34)
        for z in (.5, 1.5, 2.5, 3.5): [put(pluck(m, tim(.35)), b + z, .045, gt) for m in CHD[c]]
        if i % 4 == 3: [put(tom(f), b + 3 + k * .25, .5) for k, f in enumerate((190, 160, 125, 95))]
    # the guitar answers where nobody sings
    for a in (3.5, 11.5, 27.5, 31.4, 35.5, 39.4): twang(69 if a < 30 else 64, INTRO + a, .5, .12)
    twang(69, INTRO + 7.4, .5, .12); twang(76, INTRO + 15.4, .5, .12)
    # the end: a fast run up, a big chord, a wave
    for k, m in enumerate((57, 60, 64, 69)): twang(m, INTRO + 46.3 + k * .25, .25, .14)
    [put(pluck(m, tim(3)), INTRO + 47.4, .12, gt) for m in (45, 57, 64, 69, 72, 76)]; put(kick(), INTRO + 47.4, .9); put(cym(), INTRO + 47.4, .16); put(cym(), INTRO, .12)
    # tremolo and spring echo for the guitar
    t = np.arange(L) / SR; gt *= .78 + .22 * np.sin(2 * np.pi * 7.5 * t); e = gt.copy()
    for d, g in ((.043, .42), (.071, .34), (.113, .27), (.167, .2), (.231, .14), (.311, .09)): k = int(d * SR); e[k:] += gt[:-k] * g
    return o + e * 1.15
