# The noun boogie (our own words, beat and tune): one little girl, a boogie-woogie piano, bass, drums and two claps in the lines.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.4; INTRO = 4; TOTAL = 48
def tim(b): return b * BEAT
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def tune(verb=''):
    names = lambda b: [('nouns', b, [('G4', .95)]), ('are', b + 1, [('A4', .9)]), ('names', b + 2, [('C5', 1.6)])]
    return [('a', 0, [('G4', .36)]), ('person', .5, [('C5', 1), ('C5', .85)]), ('a', 2.5, [('C5', .34)]), ('place', 3, [('E5', 1.7)]),
            ('an', 8, [('C5', .45)]), ('animal', 8.5, [('D5', .7), ('D5', .55), ('C5', .65)]), ('a', 10.5, [('A4', .34)]), ('thing', 11, [('D5', 1.7)])] + names(16) + [
            ('so', 20, [('C5', .45)]), ('come', 20.5, [('D5', .72)]), ('and', 21.25, [('D5', .72)]), ('sing', 22, [('C5', 1.8)]),
            ('a', 24, [('G4', .45)]), ('teacher', 24.5, [('C5', 1), ('C5', .85)]), ('a', 26.5, [('C5', .34)]), ('school', 27, [('E5', 1.7)]),
            ('a', 32, [('C5', .34)]), ('cow', 32.5, [('D5', 1.7)]), ('a', 34.5, [('A4', .34)]), ('ball', 35, [('D5', 1.7)])] + names(40) + [
            ('we', 44, [('C5', .45)]), ('know', 44.5, [('D5', .95)]), ('them', 45.5, [('D5', .45)]), ('all', 46, [('C5', 1.3)])]
CL = [5, 6, 13, 14, 29, 30, 37, 38]
CH = 'C C F G C C C C F G C C'.split(); RT = dict(C=36, F=41, G=43)
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(7)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:L - p]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: np.diff(rng.normal(size=int(d * SR) + 1))
    def piano(m, d=.3): u = U(d); f = hz(m) * u; return sum(g * np.sin(2 * np.pi * h * f) * np.exp(-u * (4 + 3 * h)) for h, g in ((1, 1), (2, .55), (3, .3), (4, .16), (5, .08))) * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .03)
    def bass(m, d): u = U(d); f = hz(m) * u; return np.tanh(1.5 * (np.sin(2 * np.pi * f) + .35 * np.sin(4 * np.pi * f))) * np.exp(-u * 3) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03)
    u = U(.3); kick = np.sin(2 * np.pi * (52 * u + 4 * (1 - np.exp(-u * 28)))) * np.exp(-u * 11); clap = nz(.14) * np.exp(-U(.14) * 30); hat = nz(.05) * np.exp(-U(.05) * 90); u = U(.18); sn = (nz(.18) * .7 + .5 * np.sin(2 * np.pi * 190 * u)) * np.exp(-u * 20)
    H = [0, 4, 7, 9, 10, 9, 7, 4]  # the walking left hand of a boogie
    def bar(b, c, sung=1):
        r = RT[c]
        for z in range(8): put(piano(r + 12 + H[z], tim(.5)), b + z / 2, .15); put(piano(r + 24 + H[z], tim(.45)), b + z / 2, .06); put(hat, b + z / 2, .08 if z % 2 else .13)
        for z in (0, 2): put(kick, b + z, .75); put(bass(r + (0 if z == 0 else 7), tim(.8)), b + z, .32)
        for z in (1, 3): put(sn, b + z, .2)
        for z in (.5, 1.5, 2.5, 3.5) if sung else (0, .5, 1, 1.5, 2, 2.5, 3): [put(piano(m, tim(.35)), b + z, .05 if sung else .075) for m in (r + 28, r + 31, r + 34)]
    bar(0, 'C', 0); [put(piano(m, tim(.5)), z, .12) for z, m in ((3, 79), (3.33, 82), (3.66, 84))]
    for i, c in enumerate(CH): bar(INTRO + i * 4, c, i % 2 == 0 or i % 6 > 3)
    for c in CL: put(clap, INTRO + c, .75); put(clap, INTRO + c + .03, .4)
    for a in (6, 14, 30, 38): [put(piano(m, tim(.4)), INTRO + a + z, .1) for z, m in ((1, 84), (1.33, 82), (1.66, 79))]
    k = int(tim(INTRO + 47.35) * SR); o[k:] *= 0; put(clap, INTRO + 47.4, .7); put(kick, INTRO + 47.4, .9); [put(piano(m, .24), INTRO + 47.4, .14) for m in (36, 48, 64, 67, 72)]; return o
