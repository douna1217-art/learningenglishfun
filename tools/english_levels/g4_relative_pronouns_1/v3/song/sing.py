# Who for a person! The 8-bit computer game tune of The Robot Who Forgot Everyone (our own words, beat and tune): square waves, a triangle bass and noise drums, as in an old computer game. One singer, no harmony.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.4; INTRO = 4; TOTAL = 44
def tim(b): return b * BEAT
N = dict(G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 2   # the voice sounds 10 half tones lower than written = 2 above C, so the band plays KEY = 2 higher, too
LN = [('a', 'emma', 0, [[1, 'C5'], [.5, 'D5'], [.5, 'E5'], [.4, 'E5'], [1.4, 'G5', 'E5']]),
      ('b', 'emma', 4, [[1, 'C5'], [.5, 'D5'], [.5, 'F5'], [.4, 'F5'], [1.4, 'A5']]),
      ('c', 'emma', 8, [[1, 'G5'], [.5, 'F5'], [.6, 'E5'], [1.5, 'D5']]),
      ('d', 'emma', 12, [[1, 'E5'], [1, 'F5'], [1.5, 'G5']]),
      ('e', 'emma', 16, [[1, 'C5'], [1, 'E5'], [1.5, 'G5']]),
      ('f', 'emma', 20, [[1, 'A5'], [.5, 'G5'], [.5, 'F5'], [1.5, 'E5']]),
      ('g', 'emma', 24, [[.5, 'D5'], [1, 'F5'], [.6, 'F5'], [1.5, 'A5', 'F5']]),
      ('h', 'emma', 28, [[.5, 'D5'], [1.1, 'E5'], [.6, 'D5'], [1.5, 'G5']]),
      ('i', 'emma', 32, [[1, 'C5'], [.5, 'D5'], [.5, 'E5'], [1.7, 'G5']]),
      ('j', 'emma', 36, [[.7, 'F5'], [1, 'D5'], [2.4, 'C5']])]
GN = {}
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(4)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; fq = lambda m: 440 * 2 ** ((m + KEY - 69) / 12)
    def soft(y, hi): f = np.fft.rfft(y); h = np.fft.rfftfreq(len(y), 1 / SR); return np.fft.irfft(f / (1 + (h / hi) ** 4), len(y))
    # a square wave of an old computer (duty: how long it is up)
    def sq(m, d, duty=.5): u = U(d); y = np.where((u * fq(m)) % 1 < duty, 1., -1.) - (2 * duty - 1); return soft(y, 5200) * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .012) * (.55 + .45 * np.exp(-u * 14))
    def tri(m, d): u = U(d); return np.round(2 / np.pi * np.arcsin(np.sin(2 * np.pi * fq(m) * u)) * 8) / 8 * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .012)
    def nz(d, k): n = int(d * SR); return np.repeat(rng.choice([-1., 1.], n // k + 1), k)[:n] * np.exp(-U(d)[:n] * 5 / d)
    def kik(): u = U(.16); return np.sign(np.sin(2 * np.pi * (52 * u + 2.6 * (1 - np.exp(-u * 32))))) * np.exp(-u * 18)
    C, F, G, D, E = (36, (72, 76, 79)), (41, (72, 77, 81)), (43, (71, 74, 79)), (38, (69, 74, 77)), (43, (74, 77, 83))
    CH = [C, F, G, C, C, F, D, G, C, E, C]; Z = INTRO + 40
    def drums(x):
        for z in (0, 1, 2, 3): (x > INTRO or z) and put(kik(), x + z, .62)   # the first beat is free, so that the soft h of Who is heard
        for z in (1, 3): put(nz(.13, 3), x + z, .3)
        for z in range(8): put(nz(.035, 1), x + z / 2, .13 if z % 2 else .08)
        put(nz(.07, 3), x + 3.5, .16)
    # the coin sounds at the start: up the ladder
    for i, m in enumerate((60, 64, 67, 72, 76, 79, 84)): put(sq(m, .19, .25), i / 2, .2)
    for z, m in ((0, 36), (1, 36), (2, 43), (3, 43)): put(tri(m, .34), z, .5)
    for z in (2, 3): put(nz(.13, 3), z, .3)
    for z in (0, 1, 2, 3): put(kik(), z, .6)
    for i, x in enumerate(range(INTRO, Z, 4)):
        r, T = CH[i]; drums(x)
        for z in range(0 if i else 1, 8): put(tri(r + (12 if z % 2 else 0), BEAT * .42), x + z / 2, .52)
        A = [T[0], T[1], T[2], T[1]]
        for z in range(0 if i else 3, 16): put(sq(A[z % 4], BEAT * .2, .25), x + z / 4, .075)
        # a little answer after every line
        for z, m in ((3.5, T[2] + 5 if i % 2 else T[2]), (3.75, T[2] + 12)): put(sq(m, .09, .5), x + z, .13)
    r, T = C
    for i, m in enumerate((72, 76, 79, 84, 79, 84)): put(sq(m, .17, .5), Z + i / 3, .17); put(kik(), Z + i / 3, .3) if i % 3 == 0 else 0
    for m in (60, 67, 76, 84): put(sq(m, .55, .5), Z + 2.4, .1)
    put(tri(36, .6), Z + 2.4, .6); put(kik(), Z + 2.4, .7); put(nz(.4, 4), Z + 2.4, .3)
    return o
