# In, Out, Dance! The salsa party of The Box That Walks (our own words, beat and tune): piano and congas lead, bass, cowbell, clave. One singer at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.35; INTRO = 4; TOTAL = 53
def tim(b): return b * BEAT
N = dict(G4=67, A4=69, Bb4=70, B4=71, C5=72, D5=74, Eb5=75, E5=76, F5=77, G5=79, Ab5=80, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
IN = lambda a, b: [[1.5, a], [1.5, b], [1, a], [.6, b], [1.9, a, b]]
OU = lambda a, b: [[1.3, a], [1.3, b], [1.1, 'A5'], [.8, 'F5'], [.6, b], [1.7, a, 'C5']]
LN = [('a1', 'emma', 0, IN('E5', 'G5')), ('a2', 'brian', 8, OU('G5', 'E5')), ('b1', 'emma', 16, IN('E5', 'A5')), ('b2', 'brian', 24, OU('G5', 'E5')),
      ('c1', 'emma', 32, [[1.5, 'E5'], [1.5, 'G5'], [1, 'E5'], [1, 'G5'], [1.7, 'A5', 'G5']]), ('c2', 'brian', 40, [[1.4, 'G5'], [1.4, 'E5'], [1.2, 'F5'], [.8, 'D5'], [2, 'E5', 'C5']])]
GN = {}
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(91)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = hz
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def pno(m, d=.45): # the piano: a hammer and strings that ring off
        u = U(d); f = fq(m); y = sum(np.sin(2 * np.pi * f * j * (1 + .0004 * j * j) * u) / j ** 1.25 * np.exp(-u * (3.5 + 1.6 * j)) for j in range(1, 8)); return (y + .12 * flt(nz(d), 900, 5000) * np.exp(-u * 90)) * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .03)
    def con(k): # congas: open low, open high, slap
        if k == 's': u = U(.09); return flt(nz(.09), 900, 5200) * np.exp(-u * 60) * 1.1 + .5 * np.sin(2 * np.pi * 420 * u) * np.exp(-u * 55)
        u = U(.3); f = 178 if k == 'l' else 238; return np.sin(2 * np.pi * np.cumsum(f * (1 + .16 * np.exp(-u * 60))) / SR) * np.exp(-u * 12) + .25 * flt(nz(.3), 500, 2600) * np.exp(-u * 80)
    def bel(): u = U(.16); return (np.sin(2 * np.pi * 560 * u) + .8 * np.sin(2 * np.pi * 845 * u)) * np.exp(-u * 24)
    def cla(): u = U(.07); return np.sin(2 * np.pi * 2450 * u) * np.exp(-u * 60)
    def shk(): u = U(.06); return flt(nz(.06), 4200, 9500) * np.exp(-u * 45)
    def bass(m, d): u = U(d); f = fq(m); return (np.sin(2 * np.pi * f * u) + .45 * np.sin(4 * np.pi * f * u) + .15 * np.sin(6 * np.pi * f * u)) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03) * np.exp(-u * 1.8)
    CH = [(36, (60, 64, 67)), (41, (60, 65, 69)), (43, (59, 62, 67)), (36, (60, 64, 67))]; E = INTRO + 48
    MO = [0, 1, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7]  # the montuno of the right hand, 8 beats
    for b in range(0, E, 8):
        for i in range(8):
            x = b + i
            if x >= E: break
            r, T = CH[((x - INTRO) // 2) % 4 if x >= INTRO else 0]
            put(shk(), x, .16); put(shk(), x + .5, .1)
            if i % 2 == 0: put(bel(), x, .11)
            for k, z, g in [('s', 1, .5), ('h', 2, .3), ('l', 3, .62), ('l', 3.5, .62)] if i % 4 == 0 else []: put(con(k), x + z, g)
            for k, z in [('h', 0), ('h', .5)] if i % 4 == 0 else []: put(con(k), x + z, .16)
            if i % 4 == 0: put(bass(r + 12 if r < 40 else r, BEAT * 1.3), x + 1.5, .42); put(bass((r + 7) if r < 40 else r - 5, BEAT * .9), x + 3, .42)
        for z in (0, 1.5, 3, 5, 6): b + z < E and put(cla(), b + z, .13)
        for j, z in enumerate(MO):
            x = b + z
            if x >= E: break
            r, T = CH[int((x - INTRO) // 2) % 4 if x >= INTRO else 0]; g = .3 if x < INTRO else .2
            for q in ([T[2] + 0, T[2] + 12] if j % 2 else [T[0] + 12, T[1] + 12]): put(pno(q), x, g)
    for z, n in zip((0, .5, 1, 1.5, 2.5, 3), (72, 76, 79, 84, 83, 79)): put(pno(n), z, .3); put(pno(n + 12), z, .16)
    for l in range(6):  # little piano answers after the lines
        for z, n in zip((6.5, 7, 7.5), (79, 81, 84) if l % 2 else (84, 81, 79)): put(pno(n, .3), INTRO + l * 8 + z, .24); put(pno(n + 12, .3), INTRO + l * 8 + z, .12)
    for i, q in enumerate('shl'): put(con(q), E + i * .33, .7)
    for z in (48, 60, 64, 67, 72, 76, 84): put(pno(z, 1.3), E + 1.5, .24)
    put(bass(36, 1.1), E + 1.5, .7); put(con('l'), E + 1.5, .9); put(bel(), E + 1.5, .2)
    return o
