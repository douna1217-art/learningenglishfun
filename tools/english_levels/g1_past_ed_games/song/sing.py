# The electro pop party of Why Is Dino So Big? (our own words, beat and tune): a four-on-the-floor kick, claps, a stomp, a pumping synth bass, saw chords and a glittering arpeggio. Singers in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.5; INTRO = 4; TOTAL = 36
def tim(b): return b * BEAT
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 3 # the band plays in E flat, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('painted', 'ava', 0, [[1.4, 'E4', 'G4', 'G4'], [1, 'A4', 'G4'], [1.1, 'C5', 'A4']]),
      ('played', 'andrew', 4, [[1.4, 'E4', 'G4', 'G4'], [1, 'A4', 'B4'], [1.3, 'D5']]),
      ('helped', 'brian', 8, [[1.4, 'E4', 'G4', 'G4'], [0.9, 'C5', 'B4'], [0.7, 'A4'], [0.7, 'C5']]),
      ('hip', 'emma', 12, [[0.75, 'G4'], [0.75, 'G4'], [0.75, 'G4'], [1.4, 'B4', 'D5']]),
      ('stomp2', 'brian', 16, [[1, 'C5'], [0.6, 'B4'], [1.0, 'A4']]),
      ('play', 'ana', 20, [[1, 'A4'], [0.9, 'B4'], [1.5, 'C5']]),
      ('ed', 'brian', 24, [[0.9, 'G4'], [0.9, 'G4'], [0.9, 'C5'], [0.9, 'C5']]),
      ('yes', 'ana', 28, [[2.4, 'D5', 'B4', 'C5']])]
CH = 'C C G Am F C F G C C'.split()
CHD = dict(C=(60, 64, 67), G=(59, 62, 67), Am=(57, 60, 64), F=(57, 60, 65)); RT = dict(C=36, G=43, Am=45, F=41)
RIFF = [84, 0, 0, 79, 0, 0, 76, 0, 79, 0, 83, 0, 84, 0, 86, 0]
ANS = [[84, 88], [86, 91], [88, 84], [91, 86], [84, 79], [84, 88], [88, 91], [91, 96]]
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(5); n = INTRO + 32
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    def saw(m, d, hi=5000, k=6): # three detuned saws, the synth
        u = U(d); y = 0
        for c in (-9, 0, 9): f = hz(m + KEY + c / 100); y = y + sum(np.sin(2 * np.pi * f * h * u + c) / h for h in range(1, 14) if f * h < hi)
        return y / 3 * np.minimum(1, u / .004) * np.exp(-u * k) * np.minimum(1, (d - u) / .02)
    def kick(): u = U(.24); return np.sin(2 * np.pi * (48 * u + 5.5 * (1 - np.exp(-u * 32)))) * np.exp(-u * 13)
    def stomp(): u = U(.3); return kick2(u) + flt(nz(.3), 60, 500) * np.exp(-u * 24) * 1.2
    def kick2(u): return np.sin(2 * np.pi * (62 * u + 3 * (1 - np.exp(-u * 24)))) * np.exp(-u * 10)
    def clap():
        y = np.zeros(int(.2 * SR))
        for d in (0, .011, .022): p = int(d * SR); u = U(.17); y[p:p + len(u)] += flt(nz(.17), 900, 3600) * np.exp(-u * (85 if d < .02 else 26))
        return y
    def hat(): u = U(.05); return flt(nz(.05), 6500, 11000) * np.exp(-u * 90)
    K, S, C, H = kick(), stomp(), clap(), hat()
    for b in range(n):
        c = CH[min(len(CH) - 1, b // 4)]; brk = INTRO + 17 <= b < INTRO + 19 # the band holds its breath, then everybody stomps
        if not brk: put(K, b, .72)
        put(H, b + .5, .16); put(H, b + .25, .06); put(H, b + .75, .06)
        if b % 2 and not brk: put(C, b, .36)
        for z in (0, .5): # the bass jumps up an octave between the kicks
            m = RT[c] + (12 if z else 0); put(saw(m, .22, 900, 5), b + z, .34)
        for m in CHD[c]: put(saw(m, .2, 3200, 9), b + .5, .1)
        for z in range(4): m = CHD[c][(b * 4 + z) % 3] + (24 if z % 2 else 12); put(saw(m, .13, 7000, 16), b + z / 4, .05)
    for i, m in enumerate(RIFF): m and put(saw(m, .24, 8000, 7), i / 4, .16)
    for i, M in enumerate(ANS):
        for j, m in enumerate(M): put(saw(m, .3, 8000, 8), INTRO + i * 4 + 3.5 + j / 4, .1)
    for z in (3, 3.5): put(S, INTRO + 16 + z, .9) # Now we stomp! STOMP STOMP
    for z in range(4): put(S, INTRO + 24 + z, .8); put(C, INTRO + 12 + z + .5, .2) # we stomp, we clap
    u = U(tim(2)); put(flt(nz(tim(2)), 800, 9000) * (u / tim(2)) ** 2, INTRO + 14, .1) # a rising swoosh
    for i, m in enumerate([84, 88, 91, 0, 91, 0, 96]): m and put(saw(m, .5 if i == 6 else .2, 8000, 4), n + i / 4, .17)
    for z in (0, .5, 1, 1.5): put(S, n + z, .9); put(C, n + z, .55)
    for m in (48, 60, 64, 67, 72): put(saw(m, 1.2, 4000, 2.2), n + 1.5, .12)
    a, b = int(tim(INTRO + 17.4) * SR), int(tim(INTRO + 18.95) * SR); o[a:b] *= .15 # quiet, so that 'stomp' stands alone
    return o
