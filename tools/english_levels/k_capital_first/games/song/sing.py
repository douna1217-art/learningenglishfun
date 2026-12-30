# Who Goes First? The klezmer of The Big Blue Letter (our own words, beat and tune): a clarinet that laughs and sobs, an accordion that hops off the beat, a tuba, a small drum and claps. One asks, one answers, never two at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.36; INTRO = 4; TOTAL = 52
def tim(b): return b * BEAT
N = dict(E4=64, Gs4=68, A4=69, B4=71, C5=72, Cs5=73, D5=74, Ds5=75, E5=76, F5=77, Fs5=78, G5=79, Gs5=80, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 2   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays KEY = 2 higher, too
LN = [('a', 'emma', 0, [[1, 'A4'], [1, 'C5'], [2, 'E5'], [1, 'A4'], [1, 'C5'], [2, 'F5', 'E5']]),
      ('b', 'brian', 8, [[2, 'E5', 'D5', 'C5'], [2, 'B4', 'A4']]),
      ('c', 'emma', 15.5, [[.5, 'A4'], [1.5, 'D5'], [2, 'F5'], [.5, 'E5'], [1.5, 'D5'], [2, 'B4']]),
      ('d', 'brian', 24, [[2, 'E5', 'F5', 'E5'], [1.8, 'A5']]),
      ('e', 'emma', 32, [[.5, 'E5'], [.5, 'E5'], [1, 'F5'], [1.8, 'Gs5']]),
      ('f', 'brian', 36, [[2, 'E5', 'D5', 'C5'], [2, 'B4', 'E5']]),
      ('g', 'emma', 40, [[1.8, 'A5'], [1.8, 'E5']]),
      ('h', 'emma', 44, [[1.8, 'C5'], [2, 'A4']])]
GN = {}
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(109)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = lambda m: 440 * 2 ** ((m + KEY - 69) / 12)
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def clp(): u = U(.12); return flt(nz(.12), 900, 3200) * (np.exp(-u * 45) + .5 * np.exp(-((u - .012) / .004) ** 2))
    def kik(): u = U(.26); return np.sin(2 * np.pi * (58 * u + 1.6 * (1 - np.exp(-u * 32)))) * np.exp(-u * 14)
    def snr(): u = U(.1); return flt(nz(.1), 700, 6000) * np.exp(-u * 40) + .3 * np.sin(2 * np.pi * 210 * u) * np.exp(-u * 45)
    # the clarinet: only odd overtones; it slides into the note from below; k = 1: a little sob at the end
    def cla(m, d, k=0, tr=0):
        u = U(d); c = -1.1 * np.exp(-u * 38) + .13 * np.sin(2 * np.pi * 5.6 * u) * np.clip((u - .16) / .15, 0, 1)
        if k: c = c + 1.6 * np.exp(-((u - d + .09) / .028) ** 2)
        if tr: c = c + (np.sin(2 * np.pi * 9 * u) > 0) * 1.0
        ph = 2 * np.pi * np.cumsum(fq(m + c)) / SR; y = sum(a * np.sin(q * ph) for q, a in ((1, 1), (2, .06), (3, .5), (5, .26), (7, .13), (9, .06)) if fq(m) * q < 9000)
        return y * np.minimum(1, u / .018) * np.minimum(1, (d - u) / .03) * (1 - .25 * u / d)
    def acc(m, d): u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * q * e * u) / q ** 1.15 for q in range(1, 8) for e in (.997, 1.003)) * .5 * np.minimum(1, u / .012) * np.minimum(1, (d - u) / .03)
    def tub(m, d): u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * q * u) * a for q, a in ((1, 1), (2, .5), (3, .24), (4, .1))) * np.minimum(1, u / .015) * np.minimum(1, (d - u) / .05) * np.exp(-u * 2)
    Am, E, Dm = (45, (57, 60, 64)), (40, (56, 59, 62)), (38, (57, 62, 65))
    CH = [Am, Am, Am, E, Dm, E, Am, Am, E, Am, Am, Am]; Z = INTRO + 48
    # the clarinet fills the breaks after the lines
    RUN = {3: ((0, .5, 76, 0), (.5, .5, 77, 0), (1, .5, 80, 0), (1.5, .5, 77, 0), (2, .5, 76, 0), (2.5, .5, 74, 0), (3, .9, 76, 1)), 7: ((0, .5, 81, 0), (.5, .5, 80, 0), (1, .5, 77, 0), (1.5, .5, 76, 0), (2, .5, 74, 0), (2.5, .5, 72, 0), (3, .5, 71, 0), (3.5, .5, 74, 0))}
    for b, d, m, k in ((0, 1.5, 76, 0), (1.5, .5, 77, 0), (2, .5, 76, 0), (2.5, .5, 74, 0), (3, .5, 72, 0), (3.5, .5, 71, 0)): put(cla(m, d * BEAT * .96, k), b, .2)
    [put(clp(), z, .4) for z in (1, 3)]; put(tub(40, .3), 0, .6); put(tub(47, .3), 2, .5)
    for i, x in enumerate(range(INTRO, Z, 4)):
        r, T = CH[i]
        for z, m in ((0, r), (2, r + 7 if r < 43 else r - 5)): put(tub(m, BEAT * .85), x + z, .62); put(kik(), x + z, .4)
        for z in (1, 3): [put(acc(m, BEAT * .42), x + z, .075) for m in T]; put(snr(), x + z, .2); put(clp(), x + z, .26)
        put(snr(), x + 3.5, .1); put(snr(), x + 1.5, .06)
        if i in RUN:
            for b, d, m, k in RUN[i]: put(cla(m, d * BEAT * .96, k), x + b, .24)
            for z in (0, 1, 2, 3): put(clp(), x + z, .3)
        else:                                                                                   # low and soft under the singers: it only answers
            for z, m in ((1.5, T[1]), (3.5, T[2])): put(cla(m, .13), x + z, .06)
    for q, m in enumerate((69, 71, 72, 74, 76, 77)): put(cla(m, BEAT * .5), Z + q / 2 - 0, .24)      # the last run goes up, then: hey!
    put(cla(81, BEAT * .95, 1), Z + 3, .26); r, T = Am
    for z in (0, 2): put(tub(r, .3), Z + z, .62); put(kik(), Z + z, .45)
    for z in (1, 3): [put(acc(m, .3), Z + z, .09) for m in T]; put(clp(), Z + z, .42); put(snr(), Z + z, .25)
    return o
