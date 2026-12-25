# The dictionary cha-cha (our own words, beat and tune): the singers take turns, one voice at a time; in the pause of every line the dictionary sneezes. Band: piano, bass, guiro, cowbell, congas, timbales, trumpets.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.46; INTRO = 4; TOTAL = 40
def tim(b): return b * BEAT
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def tune(verb=''):
    cha = lambda b, l: [('cha', b + 3, [(l[0], .42)]), ('cha', b + 3.5, [(l[1], .42)]), ('cha', b + 4, [(l[2], .9)])]
    return [('a', 0, [('C5', .9)]), ('b', 1, [('D5', .9)]), ('c', 2, [('E5', .9)])] + cha(0, ('G5', 'G5', 'E5')) + [
            ('words', 8, [('A4', .9)]), ('in', 9, [('C5', .42)]), ('order', 9.5, [('D5', .5), ('C5', .85)])] + cha(8, ('F5', 'F5', 'E5')) + [
            ('letter', 16, [('D5', .5), ('D5', .45)]), ('one', 17, [('B4', .85)]), ('then', 18, [('D5', .45)]), ('letter', 18.5, [('D5', .5), ('D5', .45)]), ('two', 19.5, [('E5', 1.5)]),
            ('not', 24, [('C5', .45)]), ('so', 24.5, [('C5', .45)]), ('sure', 25, [('A4', 1.3)]), ('look', 26.5, [('C5', .45)]), ('it', 27, [('C5', .45)]), ('up', 27.5, [('D5', 1.5)]),
            ('write', 32, [('C5', .9)]), ('it', 33, [('D5', .45)]), ('right', 33.5, [('E5', 1.3)])] + cha(32, ('G5', 'G5', 'C5'))
ACH = [5.95, 13.95, 21.95, 29.95, 37.95]
CH = 'C G F C G C F G C C'.split(); RT = dict(C=36, F=41, G=43); TR = dict(C=(60, 64, 67), F=(60, 65, 69), G=(59, 62, 67))
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(7)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:L - p]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: np.diff(rng.normal(size=int(d * SR) + 1))
    def piano(m, d=.3): u = U(d); f = hz(m) * u; return sum(g * np.sin(2 * np.pi * h * f) * np.exp(-u * (4 + 3 * h)) for h, g in ((1, 1), (2, .55), (3, .3), (4, .16), (5, .08))) * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .03)
    def brass(m, d): u = U(d); f = hz(m) * (u + .0006 * np.sin(2 * np.pi * 5.5 * u) * np.minimum(1, u / .2)); return sum(np.sin(2 * np.pi * h * f) / h ** 1.15 for h in range(1, 8)) * np.minimum(1, u / .02) * np.minimum(1, (d - u) / .04)
    def bass(m, d): u = U(d); f = hz(m) * u; return np.tanh(1.5 * (np.sin(2 * np.pi * f) + .35 * np.sin(4 * np.pi * f))) * np.exp(-u * 2.2) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03)
    def guiro(d): u = U(d); return nz(d) * (.35 + .65 * (np.sin(2 * np.pi * 62 * u) > .2)) * np.minimum(1, u / .02) * np.minimum(1, (d - u) / .02)
    u = U(.3); kick = np.sin(2 * np.pi * (52 * u + 4 * (1 - np.exp(-u * 28)))) * np.exp(-u * 11); clap = nz(.13) * np.exp(-U(.13) * 34)
    u = U(.2); bell = (np.sin(2 * np.pi * 562 * u) + .7 * np.sin(2 * np.pi * 845 * u)) * np.exp(-u * 20); u = U(.2); cg = lambda f: np.sin(2 * np.pi * (f * u + 1.1 * (1 - np.exp(-u * 40)))) * np.exp(-u * 17); tim_ = (np.sin(2 * np.pi * 410 * u) + .4 * nz(.2)) * np.exp(-u * 22)
    def bar(b, c, fill=0):
        r, t = RT[c], TR[c]; r = r - 12 if r > 42 else r
        for z in range(4): put(bell, b + z, .11); put(guiro(tim(.42)), b + z, .07 if z % 2 == 0 else 0); 
        for z in (1, 1.5, 3, 3.5): put(guiro(tim(.18)), b + z, .06)
        put(kick, b, .8); put(kick, b + 2, .5)
        for z, f, g in ((0, 330, .1), (1, 330, .28), (2, 330, .1), (3, 220, .34), (3.5, 220, .34)): put(cg(f), b + z, g)
        for z, m, d in ((0, r, .8), (1.5, r + 7, .4), (2, r + 12, .7), (3, r + 7, .4), (3.5, r, .4)): put(bass(m if m > 34 else m + 12, tim(d)), b + z, .4)
        for z, k in ((0, 0), (.5, 1), (1, 2), (1.5, 1), (2.5, 2), (3, 1), (3.5, 2)): put(piano(t[k] + 12), b + z, .085); put(piano(t[k]), b + z, .06)
        if fill: [put(tim_, b + z, .3) for z in (2, 2.33, 2.66, 3, 3.5)]
    bar(0, 'C', 1); [put(brass(m, tim(d * .9)), z, .035) for z, m, d in ((0, 67, .5), (.5, 72, .5), (1, 76, 1), (3, 79, .5), (3.5, 79, .5))]
    for i, c in enumerate(CH[:-1]): bar(INTRO + i * 4, c, i in (3, 7))
    for i, c in enumerate(CH): # trumpets answer after the sneeze
        if i % 2 == 1 and i < 9: [put(brass(m, tim(d * .9)), INTRO + i * 4 + z, .035) for z, m, d in ((3, TR[c][1] + 12, .5), (3.5, TR[c][2] + 12, .5))]
    e = INTRO + 36; bar(e, 'C', 0); k = int(tim(e + 2) * SR); o[k:] = 0
    for z in (3, 3.25): put(kick, e + z - 1, .5)
    put(kick, e + 3.3, 1); put(clap, e + 3.3, .4); [put(brass(m, tim(.6)), e + 3.3, .035) for m in (60, 64, 67, 72)]; put(bass(36, .5), e + 3.3, .5); return o
