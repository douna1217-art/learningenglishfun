# The Jellyfish Charleston of Who Ordered a Jellyfish? (our own words, beat and tune): stride piano, trumpet and brushes, a clap at every comma. Two singers take turns, never two at the same time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.29; INTRO = 8; TOTAL = 68
def tim(b): return b * BEAT
N = dict(G4=67, Gs4=68, A4=69, B4=71, C5=72, Cs5=73, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12); KEY = 0
LN = [('l1a', 'emma', 0, [[1.7, 'E5', 'C5']]), ('l1b', 'emma', 3, [[1.0, 'G5']]), ('l1c', 'emma', 5, [[.7, 'E5'], [1.7, 'C5']]),
      ('l2', 'brian', 8, [[1, 'D5'], [.8, 'D5'], [1.2, 'E5'], [1.4, 'D5', 'C5'], [.8, 'A4'], [1.8, 'B4']]),
      ('l3', 'emma', 16, [[1.5, 'E5', 'D5'], [1.6, 'E5', 'C5'], [.9, 'B4'], [.8, 'B4'], [1.7, 'E5']]),
      ('l4', 'brian', 24, [[1, 'Cs5'], [.8, 'Cs5'], [1.5, 'E5'], [.8, 'D5'], [.9, 'Cs5'], [.8, 'B4'], [1.4, 'A4']]),
      ('l5', 'emma', 32, [[1.4, 'C5', 'A4'], [2.2, 'D5'], [1.1, 'B4'], [1.4, 'D5', 'B4'], [1.6, 'G4']]),
      ('l6a', 'brian', 40, [[1, 'C5'], [.8, 'C5'], [1.7, 'E5', 'D5']]), ('l6b', 'brian', 44, [[1, 'C5'], [.9, 'D5'], [1.8, 'E5']]),
      ('l7a', 'emma', 48, [[1.7, 'F5', 'C5']]), ('l7b', 'emma', 51, [[1.0, 'C5']]), ('l7c', 'emma', 53, [[.7, 'D5'], [1.7, 'E5']]),
      ('l8', 'brian', 56, [[1, 'D5'], [1.4, 'D5', 'E5'], [.8, 'D5'], [1.2, 'B4'], [.8, 'D5'], [2, 'C5']])]
GN = {}
CLP = [2, 4.5, 7, 15, 22.6, 23.3, 31.2, 47, 50, 52.5, 55]
# one for every 2 beats, with the intro
CH = 'C C G G  C C C C  D D G G  C C E E  A A A A  D D G G  C C C C  F F C C  D D G C  C C C'.split()
CHD = dict(C=(64, 67, 72), G=(65, 67, 71), F=(65, 69, 72), A=(64, 67, 73), D=(66, 69, 72), E=(64, 68, 74)); RT = dict(C=48, G=43, F=41, A=45, D=50, E=40)
def band(verb=''):
    hz = lambda m: 440 * 2 ** ((m + 2 - 69) / 12)   # the voices sound 10 (22) half tones lower than written = 2 above C, so the band plays 2 higher, too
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
    def pno(c, d=.2): u = U(d); return sum(sum(np.sin(2 * np.pi * h * hz(m) * u) * h ** -1.1 * np.exp(-u * (7 + 2.5 * h)) for h in range(1, 8)) for m in CHD[c]) / 3 * np.minimum(1, u / .002) * np.minimum(1, (d - u) / .02)
    def brush(): return flt(nz(.09), 3500, 10500) * np.minimum(1, U(.09) / .012) * np.exp(-U(.09) * 38)
    def wood(f): u = U(.07); return np.sin(2 * np.pi * f * u) * np.exp(-u * 85)
    E = INTRO + 64
    for h, c in enumerate(CH):
        b = h * 2; r = RT[c]
        if b >= E: break
        put(once(('b', c), lambda: bass(r + 0, .3)), b, .8); put(once('kk', lambda: drum(66, .2, 16)), b, .4)
        put(once(('p', c), lambda: pno(c)), b + 1, .5); put(once('br', brush), b + 1, .3); put(once('br', brush), b + 1.64, .14); put(once('br', brush), b + .64, .08)
    # the Charleston rhythm: one, and-of-two
    for b in range(0, int(E), 4):
        c1 = CH[b // 2]
        for z in (0, 1.64): put(once(('st', c1), lambda: sum(acc(m, .16) for m in CHD[c1]) / 3), b + z, .22); put(once('sn', lambda: snr(.12, 30)), b + z, .1)
        put(once('w1', lambda: wood(1150)), b + 3, .22); put(once('w2', lambda: wood(880)), b + 3.64, .2)
    for z in CLP: put(once('hit', clap), INTRO + z, 1.0)
    for z in (4, 5.64, 7): put(once('hit', clap), z, .8)
    def lick(b, L, g):
        for z, d, m in L: put(once(('h', m, d), lambda: acc(m, d * BEAT)), b + z, g)
    lick(0, ((0, .9, 76), (1, .6, 74), (1.64, 1.2, 72), (3, .9, 79), (4, .9, 77), (5, .6, 74), (5.64, 1.2, 71), (7, .6, 67)), .3)
    lick(INTRO + 34.9, ((0, .3, 79), (.5, .4, 79)), .16); lick(INTRO + 30.6, ((0, .3, 81), (.5, .5, 85)), .16); lick(INTRO + 46.6, ((0, .3, 79), (.5, .5, 84)), .16)
    e = E; lick(e, ((0, .5, 72), (.64, .5, 76), (1, .5, 79), (2, 1.1, 84)), .28)
    for z in (0, 2): put(once(('p', 'C'), lambda: pno('C')), e + z, .6); put(bass(48, .5), e + z, .9); put(once('hit', clap), e + z, .8)
    put(cym(), e + 2, .26); put(drum(66, .3, 12), e + 2, .8)
    return o
