# The stadium cheer (our own words, beat and tune): stomp stomp clap, a brass band, a cheering crowd; a girl, a boy and a woman sing in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.42; INTRO = 4; TOTAL = 48
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def tune(verb=''):
    return [('girl', 0, [('G4', .9)]), ('girl', 1, [('G4', .9)]), ('any', 2.5, [('A4', .5), ('B4', .5)]), ('girl', 3.5, [('D5', 1.7)]),
            ('mia', 8, [('D5', .6), ('B4', .8)]), ('mia', 10, [('D5', .6), ('B4', .8)]), ('one', 12, [('G4', .7)]), ('special', 12.75, [('A4', .6), ('B4', .6)]), ('girl', 14, [('G4', 1.5)]),
            ('boy', 16, [('G4', .9)]), ('boy', 17, [('G4', .9)]), ('any', 18.5, [('A4', .5), ('B4', .5)]), ('boy', 19.5, [('D5', 1.7)]),
            ('ben', 24, [('D5', 1.2)]), ('ben', 26, [('D5', 1.2)]), ('one', 28, [('G4', .7)]), ('special', 28.75, [('A4', .6), ('B4', .6)]), ('boy', 30, [('G4', 1.5)]),
            ('names', 32, [('B4', .95)]), ('begin', 33, [('B4', .45), ('D5', .7)]), ('with', 34.25, [('C5', .6)]), ('a', 34.95, [('B4', .4)]), ('capital', 35.5, [('A4', .55), ('A4', .55), ('B4', .55)]), ('letter', 37.25, [('A4', .7), ('G4', 1.3)]),
            ('mia', 40, [('D5', .6), ('B4', 1)]), ('ben', 42, [('D5', 1.4)]), ('hooray', 43.3, [('G4', .55), ('B4', 1.1)]), ('hooray', 45.1, [('A4', .55), ('D5', 1.5)])]
CH = 'G G G D G G G D C G D G'.split(); RT = dict(C=36, D=38, G=31)
CHD = dict(G=(55, 59, 62), C=(55, 60, 64), D=(57, 62, 66))
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(11)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:L - p]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def lp(y, k): return np.convolve(y, np.ones(k) / k, 'same')
    # many feet and many hands: the same hit some milliseconds apart
    def many(f, n, sp):
        y = np.zeros(int(.5 * SR))
        for _ in range(n): y += fit(f() * rng.uniform(.6, 1), int(rng.uniform(0, sp) * SR), len(y))
        return y / np.sqrt(n)
    def fit(z, s, n): r = np.zeros(n); z = z[:n - s]; r[s:s + len(z)] = z; return r
    def foot(): u = U(.26); return np.sin(2 * np.pi * (rng.uniform(58, 74) * u + 3 * (1 - np.exp(-u * 30)))) * np.exp(-u * 15) + lp(nz(.26), 24) * np.exp(-u * 40) * 1.6
    def hand(): u = U(.12); return (np.diff(nz(.12), prepend=0) * .6 + nz(.12) * .4) * np.exp(-u * rng.uniform(40, 65))
    ST = [many(foot, 9, .018) for _ in range(4)]; CP = [many(hand, 12, .016) for _ in range(4)]
    def brass(m, d): u = U(d); f = hz(m) * u; e = np.minimum(1, u / .025) * np.minimum(1, (d - u) / .05); return sum(np.sin(2 * np.pi * h * f + .15 * np.sin(2 * np.pi * 5 * u)) * a for h, a in ((1, .7), (2, .5), (3, .4), (4, .22), (5, .12))) * e * (.6 + .4 * np.exp(-u * 7))
    def tuba(m, d): u = U(d); f = hz(m + 12) * u; return np.tanh(1.3 * (np.sin(2 * np.pi * f) + .4 * np.sin(4 * np.pi * f))) * np.minimum(1, u / .012) * np.minimum(1, (d - u) / .04) * np.exp(-u * 1.5)
    def crowd(d): u = U(d); y = np.zeros(len(u)); z = nz(d); F = np.fft.rfft(z); h = np.fft.rfftfreq(len(z), 1 / SR); return np.fft.irfft(F * sum(g * np.exp(-((h - c) / w) ** 2) for c, w, g in ((600, 220, 1), (1100, 300, .8), (2300, 500, .35))), len(z))
    for b in range(0, INTRO + 44, 2):
        k = b // 2
        for z, g in ((0, 1), (.5, .85)): put(ST[(k + int(z * 2)) % 4], b + z, .62 * g)
        put(CP[k % 4], b + 1, .62)
    for i, c in enumerate(CH):
        b = INTRO + i * 4; r = RT[c]
        if i == 11: continue
        for z, m in ((0, r), (1, r + 7), (2, r), (3, r + 7)): put(tuba(m, tim(.8)), b + z, .3)
        for z in (1.5, 3.5): [put(brass(m, tim(.35)), b + z, .055) for m in CHD[c]]
    # answers of the band where nobody sings
    for a in (5.6, 21.6): [put(brass(m, tim(.42)), INTRO + a + z, .15) for z, m in ((0, 67), (.5, 71), (1, 74), (1.6, 79))]
    [put(brass(m, tim(.42)), z, .15) for z, m in ((2, 67), (2.5, 71), (3, 74))]
    for z in (0, 1): [put(brass(m, tim(.8)), INTRO + 44 + z * 1.4, .07) for m in CHD['G']]
    # the end: a last stomp stomp clap and the crowd cheers
    e = INTRO + 46.7; put(ST[0], e, .8); put(CP[0], e + .5, .8); [put(brass(m, tim(.9)), e + .5, .13) for m in (55, 62, 67, 71, 79)]
    y = crowd(tim(3.2)); y /= np.abs(y).max(); u = np.linspace(0, 1, len(y)); put(y * np.minimum(1, u / .35), INTRO + 45.2, .34)
    y = crowd(tim(2.6)); y /= np.abs(y).max(); u = np.linspace(0, 1, len(y)); put(y * np.minimum(1, u / .2) * (1 - u), 0, .16)
    return o
