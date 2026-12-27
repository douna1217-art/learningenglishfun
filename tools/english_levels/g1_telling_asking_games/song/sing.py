# The doo-wop of The Rocket That Answers (our own words, beat and tune): finger snaps, a deep round bass, piano, brushes and a small sax. One asks, one answers, never two at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.39; INTRO = 4; TOTAL = 52.5
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 3 # the band plays in E flat, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('l1a', 'ava', 0, [[.6, 'C5'], [.6, 'D5'], [1.8, 'E5', 'G5']]),
      ('l1b', 'andrew', 3.8, [[1.1, 'E5'], [.5, 'D5'], [.6, 'C5'], [1.5, 'A4']]),
      ('l2a', 'emma', 8, [[.6, 'A4'], [.6, 'C5'], [1.8, 'D5', 'F5']]),
      ('l2b', 'brian', 11.6, [[.5, 'D5'], [.6, 'D5'], [1, 'G5'], [.5, 'F5'], [1.4, 'D5']]),
      ('l3a', 'emma', 16, [[.6, 'C5'], [.6, 'D5'], [1.8, 'E5', 'G5']]),
      ('l3b', 'andrew', 19.8, [[1.1, 'E5'], [.5, 'D5'], [.6, 'C5'], [1.5, 'A4']]),
      ('l4a', 'ava', 24, [[.6, 'A4'], [.6, 'C5'], [1.8, 'D5', 'F5']]),
      ('l4b', 'brian', 27.8, [[1, 'G5'], [.9, 'F5'], [.5, 'D5'], [1.5, 'D5']]),
      ('l5', 'brian', 32, [[1.2, 'C5'], [.4, 'C5'], [1.4, 'A4'], [.4, 'A4'], [1.2, 'G4'], [.6, 'F4'], [1.8, 'E4']]),
      ('l6a', 'ava', 40, [[.9, 'C5'], [.6, 'D5'], [1.5, 'G5']]),
      ('l6b', 'ava', 43.8, [[.6, 'D5'], [.6, 'E5'], [1.7, 'F5', 'G5']]),
      ('l6c', 'ava', 48, [[2.4, 'E5', 'C5']])]
CH = ['C', 'C', 'A', 'F', 'G', 'C', 'A', 'F', 'G', 'C', 'A', 'F', 'G', 'C'] # one for every 4 beats, with the intro
CHD = dict(C=(64, 67, 72), G=(62, 67, 71), F=(65, 69, 72), A=(64, 69, 72)); RT = dict(C=(48, 52, 55, 57), G=(43, 47, 50, 52), F=(41, 45, 48, 50), A=(45, 48, 52, 54))
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(15); n = INTRO + 48
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def flt(y, lo, hi): f = np.fft.rfft(y); h = np.maximum(np.fft.rfftfreq(len(y), 1 / SR), 1); return np.fft.irfft(f / (1 + (h / hi) ** 4) / (1 + (lo / h) ** 4), len(y))
    def clap():
        y = np.zeros(int(.2 * SR))
        for d in (0, .011, .022): p = int(d * SR); u = U(.17); y[p:p + len(u)] += flt(nz(.17), 900, 3600) * np.exp(-u * (85 if d < .02 else 32))
        return y
    def acc(m, d): # the trumpet: bright, with a short attack
        u = U(d); f = hz(m + KEY); br = np.minimum(1, u / .03) * (.55 + .45 * np.exp(-u * 5)); ph = 2 * np.pi * f * u + .06 * np.sin(2 * np.pi * 5.5 * u) * np.minimum(1, u / .15)
        return sum(np.sin(h * ph) * h ** -.55 * br ** (h * .35) for h in range(1, 12) if h * f < 9000) / 2.6 * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .03)
    def bell(f0, k): u = U(.16); return (np.sign(np.sin(2 * np.pi * f0 * u)) * .5 + np.sin(2 * np.pi * f0 * 1.48 * u)) * np.exp(-u * k) * .7
    def cong(f0, k): u = U(.28); f = f0 * (1 + .25 * np.exp(-u * 70)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * k) + .3 * flt(nz(.28), 800, 3500) * np.exp(-u * 120)
    def gtr(m, d): u = U(d); f = hz(m + KEY); return sum(np.sin(2 * np.pi * h * f * u) * h ** -.9 * np.exp(-u * (4 + 1.4 * h)) for h in range(1, 10)) * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .02)
    def snr(d, k): u = U(d); return flt(nz(d), 900, 7000) * np.exp(-u * k) + .5 * np.sin(2 * np.pi * 190 * u) * np.exp(-u * 45)
    def cym(): u = U(.9); return flt(nz(.9), 5000, 11000) * np.exp(-u * 5)
    def bass(m, d): u = U(d); f = hz(m + KEY - 12); return (np.sin(2 * np.pi * f * u) + .7 * np.sin(4 * np.pi * f * u) + .35 * np.sin(6 * np.pi * f * u) + .15 * np.sin(8 * np.pi * f * u)) * np.exp(-u * 4) * np.minimum(1, u / .005) * np.minimum(1, (d - u) / .03)
    def drum(f0, d, k): u = U(d); f = f0 * (1 + .5 * np.exp(-u * 60)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * k) + .25 * flt(nz(d), 300, 2500) * np.exp(-u * 90)
    def stick(): u = U(.05); return flt(nz(.05), 1200, 5000) * np.exp(-u * 110)
    def gui(d): return flt(nz(d), 4500, 10500) * np.minimum(1, U(d) / .012) * np.exp(-U(d) * (16 if d > .1 else 50))
    P = {}
    def once(k, f):
        if k not in P: P[k] = f()
        return P[k]
    def ch(c, d): return sum(gtr(m, d) for m in CHD[c]) / 2
    def dum(m, d): # the deep bass, round like a voice that sings "dum": it opens and closes
        u = U(d); f = hz(m + KEY - 12); mo = np.minimum(1, u / .05) * np.minimum(1, (d - u) / .06); ph = 2 * np.pi * np.cumsum(f * (1 + .05 * np.exp(-u * 40))) / SR
        return (np.sin(ph) + .8 * np.sin(2 * ph) * mo + .55 * np.sin(3 * ph) * mo ** 2 + .3 * np.sin(5 * ph) * mo ** 3 + .16 * np.sin(7 * ph) * mo ** 3) * np.minimum(1, u / .012) * np.minimum(1, (d - u) / .05) * np.exp(-u * 1.6) * .8
    def snap(): # two fingers: short, bright, with a little room
        u = U(.12); y = flt(nz(.12), 1700, 5200) * np.exp(-u * 130) + .5 * np.sin(2 * np.pi * 2100 * u) * np.exp(-u * 160); r = y.copy(); k = int(.019 * SR); r[k:] += .45 * y[:-k]; return r
    def sax(m, d):
        u = U(d); f = hz(m + KEY); ph = 2 * np.pi * f * u + .12 * np.sin(2 * np.pi * 5 * u) * np.minimum(1, u / .2)
        return sum(np.sin(h * ph) * w for h, w in ((1, 1), (2, .75), (3, .6), (4, .3), (5, .28), (6, .12), (7, .1))) / 2 * np.minimum(1, u / .03) * np.minimum(1, (d - u) / .05)
    S = .667 # the long-short swing
    for bar in range(n // 4):
        c = CH[min(len(CH) - 1, bar)]; b = bar * 4; r = RT[c]
        for z, m, d in ((0, r[0], .3), (1 + S, r[0], .1), (2, r[1], .3), (3, r[2], .22), (3 + S, r[1], .1)) if bar % 2 == 0 else ((0, r[0], .3), (1, r[1], .3), (2, r[2], .3), (3, r[3], .22), (3 + S, r[2], .1)): put(once(('d', m, d), lambda: dum(m, d)), b + z, .8)
        for z in (S, 1 + S, 2 + S, 3 + S): put(once(('ch', c), lambda: ch(c, .2)), b + z, .2)
        for z in (1, 3): put(once('sn', snap), b + z, .55); put(once('br', lambda: snr(.09, 45)), b + z, .1)
        for z in (0, 1, 1 + S, 2, 3, 3 + S): put(once('hh', lambda: flt(nz(.06), 6000, 11000) * np.exp(-U(.06) * 70)), b + z, .1)
        put(once('kk', lambda: drum(62, .22, 16)), b, .4)
    def lick(b, L, g):
        for z, d, m in L: put(once(('s', m, d), lambda: sax(m, d * BEAT * .95)), b + z, g)
    lick(0, ((0, .9, 79), (1, .6, 76), (1 + S, .3, 79), (2, .9, 81), (3, .9, 79)), .17)
    for q in (1, 3): lick(INTRO + q * 8 + 7 + S - 1, ((0, .3, 74), (.333, .3, 77), (.667, .5, 79)), .1)
    put(ch('C', .4), n, .3); put(dum(48, .5), n, .8); put(snap(), n + 1, .5); put(snap(), n + 1 + S, .5); lick(n + 2, ((0, .3, 76), (.333, .3, 79), (.667, 1.3, 84)), .17); put(dum(48, .7), n + 2 + S, .8); put(cym(), n + 2 + S, .12)
    return o
