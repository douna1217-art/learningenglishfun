# Why, Oh Why? The zydeco party of Who Needs So Many Socks? (our own words, beat and tune): accordion, spoons on a washboard, a bouncing bass. One singer at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.36; INTRO = 4; TOTAL = 48
def tim(b): return b * BEAT
N = dict(G4=67, A4=69, Bb4=70, B4=71, C5=72, D5=74, Eb5=75, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
def verse(k, b, up):
    return [('w%d' % k, 'emma', b, [[1, 'G5'], [.6, 'E5'], [1.6, 'G5', 'E5']]), ('s%d' % k, 'brian', b + 4, [[.5, 'E5'], [1, 'G5'], [.6, 'E5'], [1.5, 'D5', 'C5']]),
            ('h%d' % k, 'emma', b + 8, [[1, 'A5'], [.6, 'F5'], [1.6, 'A5', 'F5']]), ('n%d' % k, 'brian', b + 12, [[.4, 'D5'], [1.1, 'G5'], [.7, 'E5'], [1.5, 'D5', 'C5']])]
LN = verse(1, 0, 0) + verse(2, 16, 1) + [('end', 'emma', 32, [[.5, 'E5'], [1, 'G5'], [.6, 'E5'], [1.5, 'A5', 'G5']]), ('end2', 'brian', 36, [[.8, 'D5'], [1.2, 'G5'], [1.7, 'D5', 'C5']])]
GN = {}
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(88)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = hz
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def acc(m, d): # the accordion: two reeds a little apart, the bellows push
        u = U(d); y = sum(np.sin(2 * np.pi * fq(m) * (1 + e) * j * u + j) / j ** .9 * (1 if j % 2 else .55) for e in (-.0035, .0035) for j in range(1, 9)); return flt(y, 220, 4200) * np.minimum(1, u / .012) * np.minimum(1, (d - u) / .03) * .3
    def scr(d, up): u = U(d); r = np.abs(np.sin(2 * np.pi * (46 if up else 38) * u)) ** 6; return flt(nz(d), 2400, 8500) * r * np.minimum(1, (d - u) / .02) # spoons over the washboard
    def kick(): u = U(.24); return np.sin(2 * np.pi * np.cumsum(48 + 80 * np.exp(-u * 38)) / SR) * np.exp(-u * 13)
    def snare(): u = U(.15); return flt(nz(.15), 700, 6000) * np.exp(-u * 28) + .5 * np.sin(2 * np.pi * 190 * u) * np.exp(-u * 30)
    def bass(m, d): u = U(d); f = fq(m); return (np.sin(2 * np.pi * f * u) + .45 * np.sin(4 * np.pi * f * u) + .15 * np.sin(6 * np.pi * f * u)) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03) * np.exp(-u * 2)
    K, S, E, sw = kick(), snare(), INTRO + 40, .62
    CH = [36, 36, 41, 43, 36, 36, 41, 43, 36, 43]; TR = {36: (60, 64, 67), 41: (60, 65, 69), 43: (59, 62, 67)}
    A = [(0, 76), (sw, 79), (1, 81), (1 + sw, 79), (2, 76), (2 + sw, 74), (3, 72), (3 + sw, 74)]; B = [(0, 76), (sw, 76), (1, 79), (1 + sw, 81), (2, 84), (2 + sw, 81), (3, 79), (3 + sw, 76)]
    for b in range(0, E):
        q = b % 4; r = CH[(max(0, b - INTRO) // 4) % 10]; put(scr(BEAT * .5, 0), b, .2); put(scr(BEAT * .3, 1), b + sw, .3)
        if q in (0, 2): put(K, b, .8)
        if q == 2: put(K, b + sw, .4)
        if q in (1, 3): put(S, b, .34)
        put(bass(r + [0, 7, 12, 7][q], BEAT * .8), b, .4)
        for z in TR[r]: put(acc(z, BEAT * .26), b + sw, .13); q % 2 and put(acc(z, BEAT * .2), b, .08)
    for x, n in A: put(acc(n, .2), x, .42)
    for m in range(0, 10): [put(acc(n, .18), INTRO + m * 4 + x, .1) for x, n in (B if m % 2 else A) if x >= 3] # little answers after the lines
    [put(acc(z, 1.2), E + 1.5, .2) for z in (60, 64, 67, 72, 76)]; [put(acc(n, .2), E + i * .36, .3) for i, n in enumerate((79, 76, 74, 71))]; put(K, E + 1.5, .9); put(S, E + 1.5, .5); put(bass(36, 1.1), E + 1.5, .7); put(scr(.5, 1), E + 1.5, .3)
    return o
