# On, Off, By! The bluegrass train of The Shelf That Shakes (our own words, beat and tune): banjo rolls, fiddle, bass and brushes like a train. One singer at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.35; INTRO = 4; TOTAL = 53
def tim(b): return b * BEAT
N = dict(D4=62, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, Fs5=78, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
PH = lambda a, b, c: [[1, a], [.8, b], [2, c]]
LN = [('a', 'emma', 0, PH('G5', 'E5', 'D5') + [[1.2, 'G5'], [.8, 'E5'], [2.2, 'D5']] + [[1.1, 'E5'], [1.1, 'G5'], [1.6, 'A5', 'G5']]),
      ('b', 'brian', 12, PH('A5', 'Fs5', 'D5') + [[1.2, 'A5'], [.8, 'Fs5'], [2.2, 'D5']] + [[1.2, 'Fs5'], [.9, 'E5'], [1.7, 'D5', 'E5']]),
      ('c', 'emma', 24, PH('G5', 'E5', 'D5') + [[1.2, 'G5'], [.8, 'E5'], [2.2, 'D5']] + [[1.2, 'E5'], [1, 'G5'], [1.6, 'A5', 'G5']]),
      ('d', 'brian', 36, [[2, 'D5'], [2, 'E5'], [2, 'G5'], [1, 'A5'], [1.2, 'A5'], [.9, 'Fs5'], [1.8, 'G5']])]
GN = {}
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(94)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = hz
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR)); C = {}
    def bjo(m, d=.34): # banjo: a bright string that dies quickly, with the skin under it
        if (m, d) in C: return C[m, d]
        u = U(d); f = fq(m); y = sum(np.sin(2 * np.pi * f * j * u + j) / j ** .75 * abs(np.sin(j * .55)) * np.exp(-u * (7 + 2.2 * j)) for j in range(1, 11)); y = y + .35 * flt(nz(d), 1200, 6000) * np.exp(-u * 160) + .25 * np.sin(2 * np.pi * 310 * u) * np.exp(-u * 60)
        C[m, d] = y * np.minimum(1, u / .0015) * np.minimum(1, (d - u) / .02); return C[m, d]
    def fid(m, d, v=1): # fiddle with a little bow noise and vibrato
        u = U(d); f = fq(m); p = 2 * np.pi * np.cumsum(f * (1 + .006 * v * np.sin(2 * np.pi * 5.8 * u) * np.minimum(1, u / .2))) / SR; y = sum(np.sin(p * j) / j * (1.5 if j in (2, 3) else 1) for j in range(1, 10)) + .12 * flt(nz(d), 1500, 6000)
        return y * np.minimum(1, u / .025) * np.minimum(1, (d - u) / .04)
    def brs(a): u = U(.09); return flt(nz(.09), 1800, 8000) * np.exp(-u * (60 if a else 90))
    def bass(m, d): u = U(d); f = fq(m); return (np.sin(2 * np.pi * f * u) + .5 * np.sin(4 * np.pi * f * u) + .2 * np.sin(6 * np.pi * f * u)) * np.minimum(1, u / .005) * np.minimum(1, (d - u) / .03) * np.exp(-u * 4)
    G, D_, CC = (43, (62, 67, 71, 74)), (38, (62, 66, 69, 74)), (36, (64, 67, 72, 76))
    CH = [G, CC, G, D_, D_, G, G, CC, G, G, D_, G]; E = INTRO + 48  # one chord for 4 beats
    for x in range(E):
        r, T = CH[(x - INTRO) // 4] if x >= INTRO else G; put(bass(r if x % 2 == 0 else (r + 7 if r < 42 else r - 5), BEAT * .95), x, .55)
        for z, g in ((0, .16), (.25, .09), (.5, .3), (.75, .09)): put(brs(z == .5), x + z, g)  # the train: chugga chugga
        roll = [T[1], T[2], 79, T[0]] if x % 2 == 0 else [T[2], T[1], 79, T[3]]
        for z, m in enumerate(roll): put(bjo(m), x + z / 4, .3 if x < INTRO else .2)
        put(fid(T[2], .07, 0) + fid(T[3], .07, 0), x + .5, .05)  # the chop of the fiddle
    for l in range(4):  # the fiddle answers at the end of every line
        for z, n, d in ((10.9, 74, .3), (11.2, 76, .3), (11.5, 79, .5)): put(fid(n, BEAT * d * 1.3), INTRO + l * 12 + z, .1)
    for z, n in ((0, 74), (.5, 76), (1, 79), (2, 78), (2.5, 76), (3, 74)): put(fid(n, BEAT * (.95 if z in (1, 3) else .5)), z, .11)
    for z, n in zip((0, .25, .5, .75, 1, 1.25, 1.5, 1.75), (67, 71, 74, 76, 79, 83, 86, 88)): put(bjo(n), E + z, .32)
    for z in (2, 3): [put(bjo(n, .9), E + z, .24) for n in (62, 67, 71, 74, 79)]; put(bass(43, .5), E + z, .6)
    put(fid(79, .5) + fid(83, .5), E + 2, .08); put(brs(1), E + 2, .4); put(brs(1), E + 3, .5)
    return o
