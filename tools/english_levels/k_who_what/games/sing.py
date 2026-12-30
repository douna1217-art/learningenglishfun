# Knock, Knock, Rock! The rockabilly party of Knock, Knock! Who Is It? (our own words, beat and tune): a slapped double bass, a twangy guitar, brushes and claps with a swing; two knocks at the door after every answer. One singer at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.36; INTRO = 4; TOTAL = 48
def tim(b): return b * BEAT
N = dict(G4=67, A4=69, Bb4=70, B4=71, C5=72, D5=74, Eb5=75, E5=76, F5=77, G5=79, A5=81)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
def ask(k, b, n): return ('q%d' % k, 'emma', b, [[1, n[0]], [1, n[1]], [.7, n[2]], [.5, n[3]], [.8, n[4]]])
def ans(k, b, n, c): return ('a%d' % k, 'brian', b + 4, [[.5, n[0]], [.5, n[1]]] + c)
C = ['C5', 'E5', 'G5', 'E5', 'C5']; F = ['F5', 'A5', 'G5', 'F5', 'D5']; G = ['D5', 'F5', 'G5', 'F5', 'D5']
LN = [ask(1, 0, C), ans(1, 0, ['E5', 'G5'], [[1.5, 'A5', 'G5']]), ask(2, 8, F), ans(2, 8, ['F5', 'F5'], [[.4, 'G5'], [1.3, 'A5']]),
      ask(3, 16, C), ans(3, 16, ['E5', 'G5'], [[1.5, 'A5', 'G5']]), ask(4, 24, G), ans(4, 24, ['F5', 'F5'], [[.4, 'D5'], [1.3, 'C5']]),
      ('r1', 'emma', 32, [[1.4, 'G5'], [.4, 'E5'], [1.4, 'C5', 'D5']]), ('r2', 'brian', 36, [[1.4, 'G5'], [.4, 'F5'], [1.4, 'D5', 'C5']]),
      ('end', 'emma', 40, [[1, 'C5'], [1, 'E5'], [.6, 'G5'], [1.4, 'C5']])]
GN = {}
# the knocks at the door, in beats after the intro
KN = [-4, -3.33, -2, -1.33] + [k * 8 + x for k in range(4) for x in (7, 7.67)] + [39.4, 43.6, 44]
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(31)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    nz = lambda d: rng.normal(size=int(d * SR))
    def bass(m, d): # the string snaps against the wood
        u = U(d); f = hz(m); y = sum(np.sin(2 * np.pi * f * j * u) / j ** 1.2 * np.exp(-u * (3 + 1.6 * j)) for j in range(1, 6)); return y * np.minimum(1, u / .004) * np.minimum(1, (d - u) / .02) + np.pad(flt(nz(.03), 1200, 5200) * np.exp(-U(.03) * 130) * .7, (0, len(u) - int(.03 * SR)))
    def slap(): u = U(.09); return flt(nz(.09), 900, 5200) * np.exp(-u * 75) + .3 * np.sin(2 * np.pi * 190 * u) * np.exp(-u * 60)
    def snare(): u = U(.14); return flt(nz(.14), 700, 6500) * np.exp(-u * 32) + .5 * np.sin(2 * np.pi * 205 * u) * np.exp(-u * 30)
    def clap(): u = U(.16); e = sum(np.where(u > t, np.exp(-(u - t) * 90), 0) for t in (0, .011, .023)); return flt(nz(.16), 900, 3200) * e
    def knock(f): u = U(.2); return (np.sin(2 * np.pi * np.cumsum(f * (1 + .3 * np.exp(-u * 90))) / SR) + .5 * np.sin(2 * np.pi * f * 2.3 * u)) * np.exp(-u * 30) + flt(nz(.2), 300, 1800) * np.exp(-u * 80) * .6
    def pluck(m, d, br=.5): # a bright electric guitar string with a short echo
        P = max(2, int(SR / hz(m))); n = int(d * SR); b = rng.uniform(-1, 1, P); y = np.zeros(n); y[:P] = b[:n]
        for i in range(P, n, P):
            q = y[i - P:i]; r = np.roll(q, 1); y[i:i + P] = ((1 - br * .5) * q + br * .5 * r)[:max(0, min(P, n - i))] * .992
        y = flt(y, 200, 4200) * np.minimum(1, (d - U(d)[:n]) / .03); z = np.concatenate([y, np.zeros(int(.12 * SR))]); k = int(.105 * SR); z[k:k + n] += .32 * y[:len(z) - k][:n]; return z
    S, SN, CL, K1, K2 = slap(), snare(), clap(), knock(170), knock(150)
    RT = [36, 36, 41, 41, 36, 36, 43, 43, 36, 43, 36, 36]; SW = .67; E = INTRO + 44
    for b in range(2, E):
        q = b % 4; j = max(0, (b - INTRO) // 4) % 12; r = RT[j]; w = r + [0, 4, 7, 9][q]
        put(bass(w, BEAT * .95), b, .62); put(S, b + SW, .34); put(S, b, .12)
        if q in (1, 3): put(SN, b, .34)
        put(SN, b + SW, .07)
        if q in (1, 3) and b >= INTRO: put(CL, b, .36)
        if q == 1 or q == 3: [put(pluck(r + z, .16, .3), b, .15) for z in (24, 28, 31)]
        elif b >= INTRO: [put(pluck(r + z, .1, .3), b + SW, .08) for z in (28, 31)]
    LK = [(48, 0), (51, .33), (52, .67), (55, 1), (57, 1.67), (55, 2.33), (52, 2.67), (48, 3)]
    for b0 in (0,): [put(pluck(m + 12, .3), 2 + x * .5, .34) for m, x in LK]
    for k in range(4): r = RT[(k * 2 + 1) % 12]; [put(pluck(r + 24 + z, .22), INTRO + k * 8 + 6.4 + i * .33, .24) for i, z in enumerate((7, 9, 10))]
    for x in KN: put(K1 if x % 1 == 0 else K2, INTRO + x, 1.1)
    # the end: run down, two knocks, last chord
    for i, m in enumerate((60, 58, 57, 55, 52, 51)): put(pluck(m + 12, .22), E - 1 + i * .17, .26)
    [put(pluck(48 + z, 1.3), E + .9, .34) for z in (0, 4, 7, 9, 12)]; put(bass(36, 1.1), E + .9, .8); put(SN, E + .9, .5); put(CL, E + .9, .5)
    return o
