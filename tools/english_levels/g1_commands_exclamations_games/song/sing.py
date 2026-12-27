# The ska of The Hill That Snores (our own words, beat and tune): a guitar on every offbeat, a walking bass, drums and brass. Loud and soft in turns, never two singers at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.39; INTRO = 4; TOTAL = 52.5
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 2 # the band plays in D, the voices too (OCT in song.py)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('l1a', 'ava', 0, [[1.1, 'C5'], [2, 'G5']]),
      ('l1b', 'andrew', 4, [[1.5, 'E5', 'D5'], [2, 'C5']]),
      ('l2', 'brian', 8, [[1.1, 'A4'], [.6, 'A4'], [1.5, 'C5'], [.6, 'D5'], [.5, 'D5'], [2, 'F5', 'D5']]),
      ('l3', 'emma', 16, [[.8, 'G5'], [.5, 'E5'], [1.4, 'G5'], [.6, 'E5'], [1.6, 'D5', 'E5'], [2, 'C5']]),
      ('l4b', 'ava', 26, [[.9, 'F4'], [1.2, 'A4'], [1.4, 'C5'], [.6, 'A4'], [2.1, 'G4', 'F4']]),
      ('l5a', 'emma', 32, [[.6, 'D5'], [.5, 'D5'], [1, 'G5'], [1.5, 'B4', 'D5']]),
      ('l5b', 'ava', 36, [[.8, 'D5'], [.6, 'E5'], [1.9, 'F5', 'G5']]),
      ('l6a', 'andrew', 40, [[1.1, 'C5'], [.6, 'D5'], [1.9, 'E5']]),
      ('l6b', 'ava', 44, [[.7, 'E5'], [.5, 'E5'], [1.1, 'G5'], [2.2, 'E5', 'C5']])]
GN = dict(l4b=.55)
CH = ['C', 'C', 'C', 'F', 'G', 'C', 'C', 'F', 'F', 'G', 'G', 'C', 'C', 'C'] # one for every 4 beats, with the intro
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
    def chop(c): u = U(.13); return sum(sum(np.sin(2*np.pi*h*hz(m+KEY+12)*u)*h**-.7 for h in range(1,7)) for m in CHD[c])/4*np.exp(-u*22)*np.minimum(1,u/.002)*np.minimum(1,(.13-u)/.01)+.25*flt(nz(.13),1500,6000)*np.exp(-u*60)
    def dum(m, d): # the deep bass, round like a voice that sings "dum": it opens and closes
        u = U(d); f = hz(m + KEY - 12); mo = np.minimum(1, u / .05) * np.minimum(1, (d - u) / .06); ph = 2 * np.pi * np.cumsum(f * (1 + .05 * np.exp(-u * 40))) / SR
        return (np.sin(ph) + .8 * np.sin(2 * ph) * mo + .55 * np.sin(3 * ph) * mo ** 2 + .3 * np.sin(5 * ph) * mo ** 3 + .16 * np.sin(7 * ph) * mo ** 3) * np.minimum(1, u / .012) * np.minimum(1, (d - u) / .05) * np.exp(-u * 1.6) * .8
    def snap(): # two fingers: short, bright, with a little room
        u = U(.12); y = flt(nz(.12), 1700, 5200) * np.exp(-u * 130) + .5 * np.sin(2 * np.pi * 2100 * u) * np.exp(-u * 160); r = y.copy(); k = int(.019 * SR); r[k:] += .45 * y[:-k]; return r
    def sax(m, d):
        u = U(d); f = hz(m + KEY); ph = 2 * np.pi * f * u + .12 * np.sin(2 * np.pi * 5 * u) * np.minimum(1, u / .2)
        return sum(np.sin(h * ph) * w for h, w in ((1, 1), (2, .75), (3, .6), (4, .3), (5, .28), (6, .12), (7, .1))) / 2 * np.minimum(1, u / .03) * np.minimum(1, (d - u) / .05)
    soft = lambda b: INTRO + 23.9 <= b < INTRO + 31.9 # Sh! the band plays on tiptoe
    for bar in range(n // 4):
        c = CH[min(len(CH) - 1, bar)]; b = bar * 4; r = RT[c]; q = .4 if soft(b) else 1
        w = (r[0], r[1], r[2], r[3]) if bar % 2 == 0 else (r[0], r[2], r[3], r[2])
        for z in range(4): put(once(('b', w[z]), lambda: bass(w[z], .34)), b + z, .8 * (.6 if soft(b) else 1))
        for z in range(4): put(once(('g', c), lambda: chop(c)), b + z + .5, .5 * (.5 if soft(b) else 1))
        for z in range(4): put(once('hh', lambda: flt(nz(.06), 6000, 11000) * np.exp(-U(.06) * 60)), b + z + .5, .2 * q)
        for z in (1, 3): put(once('sn', lambda: snr(.16, 24)) if not soft(b) else once('rim', stick), b + z, .4 if not soft(b) else .25)
        if not soft(b):
            for z in (0, 2): put(once('kk', lambda: drum(62, .22, 16)), b + z, .55)
    def lick(b, L, g):
        for z, d, m in L: put(once(('h', m, d), lambda: acc(m, d * BEAT * .92) + .8 * acc(m - 5 if (m - 5) % 12 in (0, 2, 4, 5, 7, 9, 11) else m - 4, d * BEAT * .92)), b + z, g)
    lick(0, ((0, .5, 72), (.5, .5, 76), (1, .5, 79), (1.5, .8, 79), (2.5, .5, 81), (3, .5, 79), (3.5, .4, 76)), .12)
    for bb, LL in ((3.2, ((0, .3, 79), (.4, .35, 79))), (7, ((0, .4, 76), (.5, .4, 77))), (15, ((0, .4, 74), (.5, .4, 79))), (23, ((0, .3, 79), (.4, .4, 84))), (35.4, ((0, .3, 74), (.35, .3, 77))), (39.4, ((0, .5, 79),)), (43.6, ((0, .3, 79),))): lick(INTRO + bb, LL, .11)
    put(cym(), INTRO + 32, .2)
    put(ch('C', .4), n, .3); put(bass(48, .5), n, .8); put(drum(62, .22, 16), n, .5); lick(n + .5, ((0, .5, 79), (.5, .5, 81), (1, .5, 79), (1.5, 1.4, 84)), .13); put(bass(48, .6), n + 2, .8); put(cym(), n + 2, .25); put(snr(.16, 24), n + 2, .4)
    return o
