# The conga of The Box That Says Wait (our own words, beat and tune): conga drums, maracas, trumpet and a bouncing bass, one two three KICK. Two singers take turns, never two at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.4; INTRO = 4; TOTAL = 48
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 2
LN = [('l1', 'emma', 0, [[1.6, 'C5', 'C5'], [1.6, 'E5', 'D5'], [1.2, 'C5'], [.6, 'D5'], [1.7, 'E5']]),
      ('l2', 'brian', 8, [[1.7, 'E5', 'D5', 'C5'], [1.3, 'D5', 'C5'], [1, 'G4'], [1, 'A4'], [1.6, 'C5']]),
      ('l3a', 'emma', 16, [[1, 'C5'], [1.2, 'D5'], [1.2, 'E5', 'E5'], [3, 'D5', 'D5', 'C5', 'D5']]),
      ('l3b', 'brian', 24, [[1, 'C5'], [2, 'C5', 'E5']]),
      ('l4a', 'emma', 30, [[1.2, 'E5', 'D5'], [.6, 'D5'], [1.6, 'C5']]),
      ('l4b', 'brian', 34, [[.6, 'C5'], [1.3, 'D5', 'D5'], [1.7, 'E5']]),
      ('l5a', 'emma', 38, [[1.2, 'E5', 'D5'], [.6, 'D5'], [1.6, 'C5']]),
      ('l5b', 'brian', 42, [[.6, 'C5'], [1.3, 'D5', 'B4'], [2, 'C5']])]
GN = dict(l3b=1.3)
CH = ['C', 'C', 'G', 'C', 'G', 'C', 'G', 'C', 'F', 'C', 'G', 'C', 'C'] # one for every 4 beats, with the intro
CHD = dict(C=(64, 67, 72), G=(62, 67, 71), F=(65, 69, 72), A=(64, 69, 72)); RT = dict(C=48, G=43, F=41, A=45)
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(15); n = INTRO + 44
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
    def twang(m, d, trem=0): # the surf guitar: bright, a little spring echo, tremolo picking
        u = U(d + .25); f = hz(m + KEY); st = BEAT / 4; w = (u % st) if trem else u; w = np.where(u < d, w, u - d + .08)
        y = sum(np.sin(2 * np.pi * h * f * u + .02 * h) * h ** -.75 * np.exp(-w * (5 + 1.6 * h)) for h in range(1, 12) if h * f < 9000) * np.minimum(1, u / .002) * np.minimum(1, np.maximum(0, d + .02 - u) / .02) / 1.6
        r = y.copy()
        for dl, g in ((.037, .3), (.061, .24), (.097, .18), (.143, .12)): k = int(dl * SR); r[k:] += g * y[:-k]
        return r
    for bar in range(n // 4 + 1):
        if bar * 4 >= INTRO + 46: break
        c = CH[min(len(CH) - 1, bar)]; b = bar * 4; r = RT[c]
        for z, d in ((0, 0), (1.5, 4), (2, 7), (3, 7), (3.5, 4)): put(once(('b', c, d), lambda: bass(r + d, .24)), b + z, .8)
        for z in range(8): put(once(('mr', z % 2), lambda: flt(nz(.07), 5200, 11000) * np.minimum(1, U(.07) / .018) * np.exp(-U(.07) * 45)), b + z / 2, .3 if z % 2 else .03 if bar == 7 else .18)
        for z, f in ((0, 210), (.5, 210), (1, 300), (1.5, 210), (2, 210), (2.5, 300), (3, 160)): put(once(('cg', f), lambda: cong(f, 17)), b + z, .15 if bar == 7 and z < 1 else .42)
        put(once('kk', lambda: drum(66, .24, 13)), b, .3 if bar == 7 else .7); put(once('k3', lambda: drum(66, .24, 13) + .0), b + 2, .5)
        put(once('hit', lambda: clap()), b + 3, .1 if bar == 6 else .5); put(once('bk', lambda: drum(95, .3, 10)), b + 3, .4 if bar == 6 else .75)
        for z in (.5, 1.5, 2.5): put(once(('g', c), lambda: chop(c)), b + z, .24)
    def lick(b, L, g):
        for z, d, m in L: put(once(('h', m, d), lambda: acc(m, d * BEAT)), b + z, g)
    lick(0, ((0, .45, 67), (.5, .45, 72), (1, .9, 76), (2, .45, 74), (2.5, .45, 76), (3, .8, 79)), .3)
    for bb in (6.9, 14.8): lick(INTRO + bb, ((0, .3, 79), (.4, .4, 79)), .2)
    lick(INTRO + 27, ((0, .45, 72), (.5, .45, 74), (1, .45, 76), (1.5, .45, 77), (2, .7, 79)), .28)
    e = INTRO + 46
    lick(e, ((0, .8, 84), (0, .8, 76)), .26); put(cym(), e, .26); put(bass(48, .5), e, .9); put(drum(66, .3, 12), e, .8); put(clap(), e, .6)
    return o
