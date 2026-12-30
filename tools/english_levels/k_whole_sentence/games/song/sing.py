# Who Opens the Door? The ragtime of The Wrong Book (our own words, beat and tune): an old piano that hops (left hand oom-pah, right hand off the beat), tuba, washboard, claps. One singer at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.36; INTRO = 4; TOTAL = 52
def tim(b): return b * BEAT
N = dict(A4=69, B4=71, C5=72, Cs5=73, D5=74, Ds5=75, E5=76, F5=77, Fs5=78, G5=79, Gs5=80, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 2   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays KEY = 2 higher, too
W4 = lambda *n: [[d, *(x if isinstance(x, list) else [x])] for d, x in zip((1.5, 1.5, 1, 2), n)]
LN = [('a', 'emma', 0, W4('E5', 'G5', 'E5', 'A5')),
      ('b', 'brian', 8, [[1.5, 'A5', 'Fs5'], [1.5, 'D5'], [1, 'E5'], [1.6, 'D5']]),
      ('c', 'ana', 16, W4('C5', 'E5', 'C5', 'E5')),
      ('d', 'emma', 24, W4(['A5', 'F5'], 'A5', 'F5', 'G5')),
      ('e', 'ana', 32, W4('E5', ['G5', 'E5'], 'Cs5', ['D5', 'Fs5'])),
      ('f', 'brian', 40, W4('G5', ['F5', 'D5'], 'B4', 'C5'))]
GN = {}
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(102)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = lambda m: 440 * 2 ** ((m + KEY - 69) / 12)
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def clp(): u = U(.12); return flt(nz(.12), 900, 3200) * (np.exp(-u * 45) + .5 * np.exp(-((u - .012) / .004) ** 2))
    def kik(): u = U(.26); return np.sin(2 * np.pi * (58 * u + 1.6 * (1 - np.exp(-u * 32)))) * np.exp(-u * 14)
    def pno(m, d): # old bar piano: two strings that are not quite in tune
        u = U(d); f = fq(m); return sum(np.sin(2 * np.pi * f * k * c * u * (1 + .0003 * k * k)) / k ** 1.25 * np.exp(-u * (2.6 + 1.5 * k)) for k in range(1, 8) for c in (1, 1.004)) * .6 * np.minimum(1, u / .002) * np.minimum(1, (d - u) / .03)
    def tba(m, d): u = U(d); f = fq(m); return (np.sin(2 * np.pi * f * u) + .5 * np.sin(4 * np.pi * f * u) + .25 * np.sin(6 * np.pi * f * u)) * np.minimum(1, u / .015) * np.minimum(1, (d - u) / .04) * np.exp(-u * 2)
    def wsh(d): u = U(d); return flt(nz(d), 2500, 8000) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 95 * u))) * np.minimum(1, u / .008) * np.exp(-u * 26)
    C, C7, A7, D7, G7, F = (36, 43, (60, 64, 67)), (36, 46, (58, 64, 67)), (45, 40, (61, 64, 67)), (38, 45, (60, 62, 66)), (43, 38, (59, 65, 67)), (41, 36, (60, 65, 69))
    CH = [C, A7, D7, G7, C, C7, F, G7, A7, D7, G7, C]; E = INTRO + 48
    HI = {id(C): (84, 79, 76, 79), id(C7): (82, 79, 76, 79), id(A7): (81, 79, 76, 73), id(D7): (78, 81, 84, 81), id(G7): (79, 83, 86, 83), id(F): (81, 77, 84, 81)}
    for q, n in enumerate((79, 78, 79, 76, 0, 72, 75, 76)):                                   # the hands run down the keys once
        if n: put(pno(n, .5), q / 2, .3); put(pno(n - 12, .5), q / 2, .2)
    for z in (0, 2): put(tba(36 + 7 * (z > 0), .3), z, .5); put(kik(), z, .4); put(clp(), z + 1, .3)
    for i, x in enumerate(range(INTRO, E, 4)):
        lo, hi, T = c = CH[i]; R = HI[id(c)]; ans = i % 2
        for z, m in ((0, lo), (2, hi)): put(tba(m, BEAT * .95), x + z, .5); put(pno(m + 12, .4), x + z, .22); put(kik(), x + z, .42)
        for z in (1, 3): [put(pno(m, .3), x + z, .15) for m in T]; put(wsh(.12), x + z, .2)
        for z in (.5, 1.5, 2.5, 3.5): put(wsh(.07), x + z, .11)
        if not ans:                                                                           # under the singing: soft, off the beat
            for z, k in ((.5, 0), (1.5, 1), (2.5, 2), (3.5, 3)): put(pno(R[k], .3), x + z, .09)
        else:                                                                                 # after the singing: the piano answers, and two claps
            for z, k in ((2, 0), (2.5, 1), (2.75, 2), (3.25, 3), (3.5, 0)): put(pno(R[k], .35), x + z, .25); put(pno(R[k] - 12, .35), x + z, .13)
            for z in (2, 3): put(clp(), x + z, .55)
    for z, n in zip((0, .5, 1, 1.5), (72, 75, 76, 79)): put(pno(n, .5), E + z, .3); put(pno(n - 12, .5), E + z, .18)
    [put(pno(m, 1), E + 2, .22) for m in (60, 64, 67, 72, 76, 84)]; put(tba(36, .6), E + 2, .6); put(kik(), E + 2, .6); put(clp(), E + 2, .55)
    return o
