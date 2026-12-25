# The ska song of One Chair or Ten? (our own words, beat and tune): off-beat guitar, walking bass, two horns in the breaks, quick drums; a girl, a boy and a woman sing in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.44; INTRO = 4; TOTAL = 38
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('f1', 'ana', 0, [[.8, 'G4'], [.95, 'C5'], [1.2, 'E5']]), ('f3', 'ana', 4, [[.9, 'E5'], [1, 'D5'], [1.1, 'C5']]),
      ('p1', 'brian', 8, [[.8, 'A4'], [.95, 'C5'], [1.2, 'F5']]), ('p3', 'brian', 12, [[.9, 'E5'], [1, 'D5'], [1.1, 'C5']]),
      ('he', 'ava', 16, [[1, 'D5'], [1.4, 'G4']]), ('we', 'ana', 20, [[1, 'D5'], [1.4, 'B4']]),
      ('mo', 'ava', 24, [[.6, 'G4'], [1.2, 'C5', 'C5'], [1.5, 'E5']]), ('all', 'brian', 28, [[.8, 'E5'], [1, 'D5'], [1.5, 'C5']])]
CH = 'C C F F G G C C C C'.split()
CHD = dict(C=(60, 64, 67), G=(59, 62, 67), F=(60, 65, 69)); RT = dict(C=36, G=31, F=29)
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(5)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def kick(): u = U(.2); return np.sin(2 * np.pi * (52 * u + 2.6 * (1 - np.exp(-u * 34)))) * np.exp(-u * 17)
    def rim(): u = U(.12); return (np.sin(2 * np.pi * 420 * u) + .6 * np.sin(2 * np.pi * 760 * u)) * np.exp(-u * 60) + np.diff(nz(.12), prepend=0) * np.exp(-u * 45) * .5
    def hat(l=.045): u = U(l + .03); return np.diff(np.diff(nz(l + .03), prepend=0), prepend=0) * np.exp(-u / l * 2)
    def crash(): u = U(.8); return np.diff(nz(.8), prepend=0) * np.exp(-u * 6)
    def skank(c): # a short bright chord: the off-beat guitar
        u = U(.1); y = sum(np.sin(2 * np.pi * hz(m + 12) * h * u + h) / h ** 1.1 for m in c for h in range(1, 5)); return y * np.minimum(1, u / .003) * np.exp(-u * 26) * np.minimum(1, (.1 - u) / .01)
    def horn(m, d): u = U(d); f = hz(m) * (1 - .03 * np.exp(-u * 40)); p = 2 * np.pi * np.cumsum(f) / SR; b = np.minimum(1, u / .03); return sum(np.sin(h * p) / h ** (1.7 - .7 * b) for h in range(1, 10)) * np.minimum(1, u / .015) * np.minimum(1, (d - u) / .03)
    def bass(m, d): u = U(d); f = hz(m) * u; return (np.sin(2 * np.pi * f) + .45 * np.sin(4 * np.pi * f) + .18 * np.sin(6 * np.pi * f)) * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .03) * np.exp(-u * 2.4)
    n = INTRO + 36
    for b in range(0, n, 4):
        c = CH[b // 4]; r = RT[c]
        for z in range(4):
            put(hat(), b + z, .1); put(hat(), b + z + .5, .16); put(skank(CHD[c]), b + z + .5, .05)
            put(bass(r + 12 + (0, 4, 7, 9)[z] if (b // 4) % 2 == 0 else r + 12 + (12, 9, 7, 4)[z], tim(.8)), b + z, .27)
            if z % 2: put(kick(), b + z, .8); put(rim(), b + z, .3)
    # the horns: a call at the start, then an answer in the free last beat of every line
    H = {'C': (72, 76), 'F': (72, 77), 'G': (71, 74)}
    for z, m, d in ((0, 67, .4), (.5, 72, .4), (1.5, 76, .4), (2, 74, .4), (2.5, 72, .4), (3, 79, .7)): put(horn(m, tim(d)), z, .08); put(horn(m - 5 if m != 72 else 67, tim(d)), z, .05)
    for b in range(INTRO, INTRO + 32, 4):
        for z in ((3.5,) if b == INTRO + 4 else (3.25, 3.6)): [put(horn(m, tim(.25)), b + z, .055) for m in H[CH[b // 4]]]
    for z, m, d in ((0, 79, .4), (.5, 76, .4), (1, 72, .4), (1.5, 76, .4), (2, 79, .4), (2.5, 77, .4), (3, 74, .4), (3.5, 71, .4)): put(horn(m, tim(d)), INTRO + 32 + z, .08); put(horn(m - 12, tim(d)), INTRO + 32 + z, .05)
    for m in (60, 64, 67, 72, 76): put(horn(m, tim(.8)), n, .05)
    put(kick(), n, 1); put(crash(), n, .22); put(bass(36, tim(1)), n, .3)
    return o
