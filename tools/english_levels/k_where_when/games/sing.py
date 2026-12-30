# Tell Me Where, Tell Me When! The bhangra party of The Party with No Where and No When (our own words, beat and tune): a big two-sided drum, claps, one plucked string, a swinging beat. One singer at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.36; INTRO = 4; TOTAL = 48
def tim(b): return b * BEAT
N = dict(G4=67, A4=69, Bb4=70, B4=71, C5=72, D5=74, Eb5=75, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
C = 'C5 D5 E5 G5 A5'.split()
def four(k, b, up): # one round of eight beats: a call and its answer
    return [('w%d' % k, 'emma', b, [[.75, 'G4' if not up else 'A4'], [.75, 'C5'], [2, 'E5', 'D5'] if not up else [2, 'E5', 'G5']]), ('p%d' % k, 'brian', b + 4, [[.5, 'D5'], [.5, 'E5'], [2, 'G5', 'E5']]),
            ('t%d' % k, 'emma', b + 8, [[.75, 'G4' if not up else 'A4'], [.75, 'C5'], [2, 'E5', 'D5'] if not up else [2, 'E5', 'G5']]), ('n%d' % k, 'brian', b + 12, [[.6, 'D5'], [1.1, 'E5'], [.6, 'D5'], [1.4, 'C5']])]
LN = four(1, 0, 0) + four(2, 16, 1) + [('end', 'emma', 32, [[.75, 'E5'], [.75, 'G5'], [1.5, 'A5', 'G5']]), ('end2', 'brian', 36, [[.4, 'E5'], [.4, 'E5'], [.9, 'G5'], [.4, 'D5'], [1.4, 'D5', 'C5']])]
GN = {}
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(83)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def dagga(g=1): u = U(.42); return np.sin(2 * np.pi * np.cumsum(62 + 70 * np.exp(-u * 26)) / SR) * np.exp(-u * 8) * g + flt(nz(.42), 80, 900) * np.exp(-u * 60) * .3 # the deep side of the drum
    def tilli(): u = U(.1); return np.sin(2 * np.pi * (330 + 60 * np.exp(-u * 80)) * u) * np.exp(-u * 42) * .7 + flt(nz(.1), 1200, 5200) * np.exp(-u * 90) * .5 # the thin stick on the high side
    def clap(): u = U(.16); e = sum(np.where(u > t, np.exp(-(u - t) * 80), 0) for t in (0, .012, .026)); return flt(nz(.16), 900, 3400) * e
    def pluck(m, d): # one bright string, a finger on every note
        P = max(2, int(SR / (hz(m)))); n = int(d * SR); b = rng.uniform(-1, 1, P); y = np.zeros(n); y[:P] = b[:n]
        for i in range(P, n, P): q = y[i - P:i]; r = np.roll(q, 1); y[i:i + P] = (.62 * q + .38 * r)[:max(0, min(P, n - i))] * .985
        return flt(y, 350, 6500) * np.minimum(1, (d - U(d)[:n]) / .02)
    def bass(m, d): u = U(d); f = hz(m); return (np.sin(2 * np.pi * f * u) + .4 * np.sin(4 * np.pi * f * u) + .15 * np.sin(6 * np.pi * f * u)) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03) * np.exp(-u * 1.5)
    D1, D2, T, CL = dagga(), dagga(.6), tilli(), clap(); E = INTRO + 40; sw = .64
    RT = [36, 36, 36, 36, 41, 41, 43, 36]; RF = [(0, 72), (sw, 72), (1, 76), (1 + sw, 72), (2, 77), (2 + sw, 76), (3, 72), (3 + sw, 70)]; RG = [(0, 72), (sw, 72), (1, 79), (1 + sw, 77), (2, 76), (2 + sw, 77), (3, 76), (3 + sw, 72)]
    for b in range(0, E):
        q = b % 4; r = RT[(max(0, b - INTRO) // 4) % 8]; put(T, b, .26); put(T, b + sw, .34)
        if q == 0: put(D1, b, .95)
        if q == 1: put(D2, b + sw, .7)
        if q == 2: put(T, b, .3)
        if q == 3: put(D1, b, .7); put(D2, b + sw, .5)
        if q in (1, 3): put(CL, b, .5)
        if b >= 2: put(bass(r, BEAT * .6), b, .3); put(bass(r + (7 if q == 3 else 0), BEAT * .3), b + sw, .2)
    for m in range(0, E // 4): # the plucked string plays alone in the first bar, softly under the voices
        [put(pluck(n, .2), m * 4 + x, .5 if m == 0 else .2) for x, n in (RG if m % 2 else RF)]
    for x in (0, 2, 4, 6, 7): put(CL, INTRO + 38.5 + x * .16, .3)
    [put(D1, E + x, 1) for x in (0, .75, 1.5)]; [put(CL, E + x, .7) for x in (0, .75, 1.5)]; [put(pluck(n, .9), E + 1.5, .4) for n in (60, 67, 72, 79)]; put(bass(36, 1), E + 1.5, .6)
    return o
