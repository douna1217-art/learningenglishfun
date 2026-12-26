import re
s=open('say.py').read(); s=re.sub(r"T=dict\(.*\)","T=dict(claps='Everyone claps!',sings='Everyone sings!',dances='Someone dances!',rings='Something rings!',sleeps='No one sleeps!',stops='Nothing stops!',every='Everyone, everyone!',hop='Hop, hop, hop!')",s); open('say.py','w').write(s)
h='''# The Bollywood dance number of Someone Ate Everything! (our own words, beat and tune): a dhol drum, claps, a one-string tumbi, a string orchestra and bells. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.5; INTRO = 4; TOTAL = 36
def tim(b): return b * BEAT
N = dict(D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('claps', 'ana', 0, [[1.7, 'G4', 'A4', 'B4'], [1.2, 'D5']]),
      ('sings', 'ava', 4, [[1.7, 'B4', 'C5', 'D5'], [1.2, 'B4']]),
      ('dances', 'brian', 8, [[1.3, 'D5', 'B4'], [1.6, 'C5', 'A4']]),
      ('rings', 'ana', 12, [[1.4, 'C5', 'A4'], [1.3, 'D5']]),
      ('sleeps', 'ava', 16, [[0.8, 'D5'], [0.8, 'D5'], [1.4, 'B4']]),
      ('stops', 'brian', 20, [[1.4, 'A4', 'C5'], [1.2, 'D5']]),
      ('every', 'ana', 24, [[2, 'G4', 'B4', 'D5'], [1.8, 'A4', 'C5', 'E5']]),
      ('hop', 'ana', 28, [[1, 'D5'], [1, 'B4'], [1, 'G4']])]
CH = 'G G F G C G D C G G'.split()
CHD = dict(G=(55, 59, 62, 67), D=(57, 62, 66, 69), C=(55, 60, 64, 67), F=(53, 57, 60, 65)); RT = dict(G=43, D=38, C=36, F=41)
# the tumbi: sixteenths of one bar (0 = silent), always turning around the same notes; the strings answer after every line
TUM = [67, 0, 67, 74, 0, 72, 71, 0, 67, 0, 67, 77, 0, 74, 72, 71]
INT = [79, 77, 76, 74, 76, 77, 79, 0, 83, 81, 79, 77, 79, 0, 74, 0]
ANS = [[74, 77, 79, 79], [79, 77, 76, 74], [72, 74, 77, 74], [79, 81, 83, 79], [76, 79, 76, 72], [81, 79, 77, 74], [74, 76, 77, 79], [83, 81, 79, 79]]
FIN = [79, 81, 83, 86, 83, 0, 91]
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(11); n = INTRO + 32; E = BEAT / 4
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    # the dhol: a deep side that bends up (dhin) and a dry high side (na)
    def dhin(): u = U(.42); return np.sin(2 * np.pi * (74 * u + 9 * u ** 2 + 2.2 * (1 - np.exp(-u * 26)))) * np.exp(-u * 8) + flt(nz(.42), 60, 700) * np.exp(-u * 60) * .7
    def na(): u = U(.13); return (np.sin(2 * np.pi * 410 * u) + .6 * np.sin(2 * np.pi * 655 * u)) * np.exp(-u * 46) + flt(nz(.13), 900, 5200) * np.exp(-u * 60) * .7
    def clap():
        y = np.zeros(int(.2 * SR))
        for d in (0, .011, .022): p = int(d * SR); u = U(.17); y[p:p + len(u)] += flt(nz(.17), 900, 3600) * np.exp(-u * (85 if d < .02 else 30))
        return y
    def bell(m, d): u = U(d); return sum(np.sin(2 * np.pi * hz(m) * r * u) * a for r, a in ((1, 1), (2.76, .5), (5.4, .25))) * np.exp(-u * 7)
    def tum(m, d): # one plucked string, thin and bright
        k = int(SR / hz(m)); y = np.zeros(int(d * SR)); b = rng.uniform(-1, 1, k)
        for i in range(len(y)): y[i] = b[i % k]; b[i % k] = .497 * (b[i % k] + b[(i + 1) % k])
        y = y - .7 * np.concatenate([[0], y[:-1]]); return y * np.minimum(1, (d - U(d)[:len(y)]) / .02)
    def stg(m, d): # many violins, sliding into the note
        u = U(d); y = 0
        for c in (-7, 0, 8): f = hz(m + c / 100) * 2 ** (-.9 * np.exp(-u * 34) / 12) * (1 + .005 * np.sin(2 * np.pi * 5.8 * u + c)); p = 2 * np.pi * np.cumsum(f) / SR; y = y + sum(np.sin(h * p) / h ** 1.25 for h in range(1, 10))
        return y / 3 * np.minimum(1, u / .025) * np.minimum(1, (d - u) / .04)
    P = {}
    def once(k, f): return P.setdefault(k, None) if P.get(k) is not None else P.update({k: f()}) or P[k]
    D, A, C = dhin(), na(), clap()
    for b in range(n):
        c = CH[min(len(CH) - 1, b // 4)]
        for z, g in ((0, .62), (.75, .4)) if b % 2 == 0 else ((.25, .3), (.5, .5)): put(D, b + z, g) # the bouncing bhangra beat
        for z, g in ((0, .16), (.25, .1), (.5, .2), (.75, .12)): put(A, b + z, g)
        if b % 2: put(C, b, .34)
        for z in (0, .5): put(once(('t', c, z), lambda: sum(tum(m, .3) for m in CHD[c])), b + z, .035)
        u = U(.3); f = hz(RT[c] + (0 if b % 2 == 0 else 12)) * u; put((np.sin(2 * np.pi * f) + .35 * np.sin(4 * np.pi * f)) * np.exp(-u * 6) * np.minimum(1, u / .006), b, .26)
        for z in range(4): m = TUM[(b % 4) * 4 + z]; m and put(once(m, lambda: tum(m, .3)), b + z / 4, .13)
    for i, m in enumerate(INT): m and put(stg(m, E * (1.9 if i == 12 else 1.05)), i / 4, .1)
    for i, M in enumerate(ANS):
        for j, m in enumerate(M): put(stg(m, E * (1.05 if j < 3 else 1.6)), INTRO + i * 4 + 3 + j / 4, .085); put(bell(m + 12, .4), INTRO + i * 4 + 3 + j / 4, .03)
    for z in range(3): put(D, INTRO + 28 + z, .8); put(C, INTRO + 28 + z, .6)
    for i, m in enumerate(FIN): m and put(stg(m, E * (3 if i == 6 else 1.05)), n + i / 4, .12)
    for z in (0, .5, 1, 1.5): put(D, n + z, .8); put(C, n + z, .6)
    put(bell(91, 1.2), n + 1.5, .1)
    return o
'''
open('sing.py','w').write(h)
