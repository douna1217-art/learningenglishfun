# The mariachi song of the pet show in Lost! What Kind of Pet? (our own words, beat and tune): a waltz with a strong first beat. Guitars strum on two and three, a deep guitarron plays the first beat, two trumpets answer after every line, claps. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.4; INTRO = 6; TOTAL = 51
def tim(b): return b * BEAT
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 3 # the band plays in E flat, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('big', 'ana', 0, [[0.5, 'G4'], [1.0, 'C5'], [1.2, 'E5'], [0.5, 'G4'], [1.2, 'C5'], [1.1, 'E5']]),
      ('long', 'andrew', 6, [[0.5, 'G4'], [1.2, 'B4'], [1.1, 'D5'], [0.5, 'G4'], [1.2, 'B4', 'C5'], [1.0, 'D5']]),
      ('soft', 'ana', 12, [[0.5, 'G4'], [1.2, 'D5'], [1.1, 'B4'], [0.6, 'A4'], [1.4, 'C5'], [1.0, 'D5']]),
      ('happy', 'brian', 18, [[1.7, 'G4', 'C5'], [0.5, 'C5'], [1.4, 'D5', 'C5'], [1.2, 'E5']]),
      ('kind', 'andrew', 24, [[1.2, 'C5'], [1.5, 'A4'], [1.2, 'C5'], [1.7, 'A4']]),
      ('sky', 'ana', 30, [[1.0, 'E5'], [0.9, 'D5'], [0.5, 'C5'], [0.5, 'D5'], [1.8, 'E5']]),
      ('kind2', 'emma', 36, [[1.0, 'B4'], [1.7, 'D5'], [1.0, 'B4'], [1.7, 'D5']]),
      ('blue', 'brian', 42, [[0.6, 'G4'], [1.5, 'C5'], [2.8, 'E5', 'D5', 'C5']])]
CH = 'C C C G G C F C G C C'.split()  # one chord for two bars, the intro first
CH = ['C', 'C', 'G', 'G', 'C', 'F', 'C', 'G', 'C', 'C']
CHD = dict(C=(55, 60, 64, 67, 72), G=(55, 59, 65, 67, 71), F=(57, 60, 65, 69, 72)); RT = dict(C=(36, 43), G=(43, 38), F=(41, 36))
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(12); n = INTRO + 48
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    def clap():
        y = np.zeros(int(.2 * SR))
        for d in (0, .011, .022): p = int(d * SR); u = U(.17); y[p:p + len(u)] += flt(nz(.17), 900, 3600) * np.exp(-u * (85 if d < .02 else 32))
        return y
    def pluck(m, d, mute=.4985, top=5200):
        k = int(SR / hz(m + KEY)); y = np.zeros(int(d * SR)); b = flt(rng.uniform(-1, 1, k), 1, top)
        for i in range(len(y)): y[i] = b[i % k]; b[i % k] = mute * (b[i % k] + b[(i + 1) % k])
        return y / (np.abs(y).max() + 1e-9) * np.minimum(1, (d - U(d)[:len(y)]) / .03)
    def strum(c, d, up): # five strings one after the other
        y = np.zeros(int((d + .08) * SR)); S = CHD[c][::-1] if up else CHD[c]
        for i, m in enumerate(S): z = pluck(m, d); p = int(i * .011 * SR); y[p:p + len(z)] += z
        return y / 3
    def bass(m, d): u = U(d); f = hz(m + KEY); return (np.sin(2 * np.pi * f * u) + .6 * np.sin(4 * np.pi * f * u) + .3 * np.sin(6 * np.pi * f * u) + .12 * np.sin(8 * np.pi * f * u)) * np.exp(-u * 4.2) * np.minimum(1, u / .005) * np.minimum(1, (d - u) / .03)
    def trump(m, d): # one trumpet: bright, a quick scoop, a little shake on long notes
        u = U(d); f = hz(m + KEY) * (1 - .035 * np.exp(-u * 40)) * (1 + .007 * np.sin(2 * np.pi * 6 * u) * np.clip((u - .18) / .12, 0, 1)); p = 2 * np.pi * np.cumsum(f) / SR
        y = sum(np.sin(h * p) * (h ** -.55) * np.exp(-((h - 3) / 5.) ** 2) for h in range(1, 12)); return y / 2.6 * np.minimum(1, u / .014) * np.minimum(1, (d - u) / .04)
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    def two(m, b, d, g): put(once(('t', m, d), lambda: trump(m, d * BEAT * .92)), b, g); lo = {72: 67, 74: 71, 76: 72, 77: 74, 79: 76, 81: 77, 83: 79, 84: 79, 71: 67, 69: 65, 67: 64}[m]; put(once(('t', lo, d), lambda: trump(lo, d * BEAT * .92)), b + .02, g * .7)
    C = clap()
    for bar in range(n // 3):
        c = CH[min(len(CH) - 1, bar // 2)]; b = bar * 3
        put(once(('b', c, bar % 2), lambda: bass(RT[c][bar % 2], .5)), b, .62); put(once(('b2', c, bar % 2), lambda: bass(RT[c][1 - bar % 2] + 12, .3)), b + 2, .2)
        for z, up in ((1, 0), (2, 0), (2.5, 1)): put(once((c, up), lambda: strum(c, .3 if up else .36, up)), b + z, .3 if z < 2.5 else .17)
        put(once((c, 'x'), lambda: strum(c, .5, 0)), b, .15)
        if bar > 1: put(C, b + 1, .16); put(C, b + 2, .16)
    for b, d, m in ((0, .5, 67), (.5, .5, 72), (1, 1, 76), (2, .5, 74), (2.5, .5, 76), (3, 1, 79), (4, .5, 77), (4.5, .5, 76), (5, .9, 74)): two(m, b, d, .15) # the trumpets open the show
    ANS = dict(C=((4.75, .4, 76), (5.2, .7, 79)), G=((4.75, .4, 74), (5.2, .7, 77)), F=((4.75, .4, 72), (5.2, .7, 77)))
    for i in range(7):
        for z, d, m in ANS[CH[i + 1]]: two(m, INTRO + i * 6 + z + .1, d, .1)
    for z, d, m in ((0, .5, 76), (.5, .5, 77), (1, 1.8, 84)): two(m, n - .0 + z, d, .17)
    for z in (0, .5, 1): put(strum('C', .5, 0), n + z, .4); put(bass(36, .5), n + z, .6); put(C, n + z, .4)
    return o
