# The conga song (our own words, beat and tune): congas, claves, shaker, trumpet; one-two-three-KICK; a girl, a boy and a woman sing in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.44; INTRO = 4; TOTAL = 42
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('f1', 'ana', 0, [[.75, 'C5'], [1, 'E5']]), ('f2', 'ana', 2, [[.75, 'C5'], [1.1, 'G4']]), ('as', 'ana', 4, [[.7, 'A4'], [.6, 'C5'], [1.2, 'C5']]),
      ('b1', 'brian', 8, [[.75, 'B4'], [1, 'D5']]), ('b2', 'brian', 10, [[.8, 'B4'], [1.1, 'G4', 'G4']]), ('aes', 'brian', 12, [[.8, 'B4'], [.8, 'D5'], [1, 'D5']]),
      ('h1', 'ava', 16, [[.75, 'C5'], [1, 'E5']]), ('h2', 'ava', 18, [[.85, 'C5'], [1, 'A4']]), ('as', 'ava', 20, [[.7, 'A4'], [.6, 'C5'], [1.2, 'E5']]),
      ('x1', 'ana', 24, [[.75, 'D5'], [1, 'B4']]), ('x2', 'ana', 26, [[.8, 'D5'], [1.1, 'G4', 'G4']]), ('aes', 'ana', 28, [[.8, 'B4'], [.8, 'D5'], [1, 'D5']]),
      ('r1', 'brian', 32, [[.7, 'C5'], [1.1, 'E5']]), ('r2', 'ava', 34, [[.8, 'E5'], [1.1, 'C5']]), ('dance', 'ana', 36, [[1, 'G4'], [1, 'A4'], [1.2, 'C5']])]
CH = 'C C G G C C G G C C C'.split()[:11]
CHD = dict(C=(60, 64, 67), G=(59, 62, 67)); RT = dict(C=36, G=31)
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(4)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def conga(f, slap=0): u = U(.26); y = np.sin(2 * np.pi * (f * u + 1.1 * (1 - np.exp(-u * 40)))) * np.exp(-u * (26 if slap else 13)); return y + np.diff(nz(.26), prepend=0) * np.exp(-u * 90) * (.5 if slap else .12)
    def clave(): u = U(.09); return np.sin(2 * np.pi * 2450 * u) * np.exp(-u * 55)
    def shake(): u = U(.09); return np.diff(nz(.09), prepend=0) * np.sin(np.pi * np.minimum(1, u / .09))
    def kick(): u = U(.24); return np.sin(2 * np.pi * (50 * u + 3 * (1 - np.exp(-u * 30)))) * np.exp(-u * 14)
    def crash(): u = U(.7); return np.diff(nz(.7), prepend=0) * np.exp(-u * 7)
    def horn(m, d): u = U(d); f = hz(m) * (1 + .004 * np.sin(2 * np.pi * 5.5 * u) * np.minimum(1, u / .2)); p = 2 * np.pi * np.cumsum(f) / SR; b = np.minimum(1, u / .05); return sum(np.sin(h * p) / h ** (1.9 - .7 * b) for h in range(1, 9)) * np.minimum(1, u / .02) * np.minimum(1, (d - u) / .04)
    def bass(m, d): u = U(d); f = hz(m) * u; return (np.sin(2 * np.pi * f) + .4 * np.sin(4 * np.pi * f) + .15 * np.sin(6 * np.pi * f)) * np.minimum(1, u / .01) * np.minimum(1, (d - u) / .04) * np.exp(-u * 2)
    n = INTRO + 40
    for b in range(0, n, 4):
        c = CH[b // 4]; r = RT[c]
        for z in range(8): put(shake(), b + z / 2, .13 if z % 2 else .2)
        for z, f, s in ((0, 190, 0), (.5, 190, 1), (1, 300, 1), (1.5, 190, 0), (2, 190, 0), (2.5, 300, 1), (3, 190, 0)): put(conga(f, s), b + z, .34)
        for z in (0, 1, 2): put(kick(), b + z, .5)
        put(kick(), b + 3, 1); put(conga(130), b + 3, .6); put(crash(), b + 3, .16)       # one, two, three, KICK
        for z in ((0, 1.5, 3) if (b // 4) % 2 == 0 else (1, 2)): put(clave(), b + z, .16)
        for z, m, d in ((0, r + 12, .9), (1.5, r + 19, .45), (2, r + 24, .8), (3, r + 12, .7)): put(bass(m, tim(d)), b + z, .27)
    # the trumpet: the call at the start, then a short answer on every kick after the singing
    for z, m, d in ((0, 67, .5), (.5, 72, .5), (1, 76, .5), (1.5, 72, .5), (2, 79, .9), (3, 79, .6)): put(horn(m, tim(d)), z, .1)
    for b in range(INTRO, n, 8):
        c = CHD[CH[b // 4 + 1] if b // 4 + 1 < len(CH) else 'C']
        for m in c[1:]: put(horn(m + 12, tim(.45)), b + 7, .07)
    for m in (60, 64, 67, 72, 76): put(horn(m, tim(1.3)), n, .05)
    put(kick(), n, 1); put(crash(), n, .3); [put(conga(f), n + .5 + k * .25, .4) for k, f in enumerate((300, 240, 190))]; put(kick(), n + 1.25, .9); put(crash(), n + 1.25, .2)
    return o
