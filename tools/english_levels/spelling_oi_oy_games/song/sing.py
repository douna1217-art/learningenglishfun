# The harbor steel drum song (our own words, beat and tune): one little girl sings, one voice at a time; in the pause of every line the piglet calls oink. Band: steel drums, a calypso bass, shakers, claps, a cowbell.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.42; INTRO = 4; TOTAL = 48
def tim(b): return b * BEAT
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def tune(verb=''):
    return [('toy', 0, [('G4', .95)]), ('and', 1, [('G4', .45)]), ('boy', 1.5, [('C5', .95)]), ('and', 2.5, [('C5', .45)]), ('joy', 3, [('E5', 1.3)]), ('ahoy', 4.5, [('F5', .5), ('E5', 1.2)]),
            ('at', 8, [('D5', .45)]), ('the', 8.5, [('D5', .45)]), ('end', 9, [('E5', 1.3)]), ('o', 10.5, [('F5', .9)]), ('y', 11.5, [('D5', 1.8)]),
            ('coin', 16, [('G4', .95)]), ('and', 17, [('G4', .45)]), ('point', 17.5, [('C5', .95)]), ('and', 18.5, [('C5', .45)]), ('noise', 19, [('E5', 1)]), ('and', 20, [('E5', .45)]), ('voice', 20.5, [('F5', 1.5)]),
            ('letters', 24, [('D5', .5), ('D5', .5)]), ('follow', 25, [('E5', .5), ('E5', .9)]), ('o', 26.5, [('F5', .9)]), ('i', 27.5, [('D5', 1.8)]),
            ('little', 32, [('A4', .5), ('A4', .5)]), ('piglet', 33, [('C5', .5), ('C5', .5)]), ('in', 34, [('D5', .45)]), ('the', 34.5, [('D5', .45)]), ('fog', 35, [('E5', 2)]),
            ('welcome', 40, [('D5', .5), ('E5', .5)]), ('home', 41, [('G5', 1.8)])]
OINK = [6.5, 7.25, 14, 14.75, 22.5, 23.25, 30, 30.75, 38, 38.75, 43.5, 44.25, 45]
CH = 'C F C G C F C G F C G C'.split(); RT = dict(C=36, F=41, G=31); TR = dict(C=(60, 64, 67), F=(60, 65, 69), G=(59, 62, 67))
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(5)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:L - p]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: np.diff(rng.normal(size=int(d * SR) + 1))
    def pan(m, d=.55): # a steel drum: a round tone, a bright octave that comes a little later, a soft shimmer
        u = U(d); f = hz(m); return (np.sin(2 * np.pi * f * u + .9 * np.sin(4 * np.pi * f * u) * np.exp(-u * 14)) * np.exp(-u * 5) + .5 * np.sin(2 * np.pi * 2.003 * f * u) * np.exp(-u * 7) * np.minimum(1, u / .02) + .22 * np.sin(2 * np.pi * 3.01 * f * u) * np.exp(-u * 11) + .1 * np.sin(2 * np.pi * 4.2 * f * u) * np.exp(-u * 30)) * np.minimum(1, u / .002) * (1 + .12 * np.sin(2 * np.pi * 6 * u)) * np.minimum(1, (d - u) / .05)
    def bass(m, d): u = U(d); f = hz(m) * u; return np.tanh(1.5 * (np.sin(2 * np.pi * f) + .4 * np.sin(4 * np.pi * f))) * np.exp(-u * 2.5) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03)
    u = U(.3); kick = np.sin(2 * np.pi * (52 * u + 4 * (1 - np.exp(-u * 28)))) * np.exp(-u * 11); sh = nz(.06) * np.exp(-U(.06) * 60); clap = nz(.13) * np.exp(-U(.13) * 34)
    u = U(.16); bell = (np.sin(2 * np.pi * 815 * u) + .7 * np.sin(2 * np.pi * 1220 * u)) * np.exp(-u * 26); u = U(.14); conga = np.sin(2 * np.pi * (210 * u + 1.2 * (1 - np.exp(-u * 40)))) * np.exp(-u * 24)
    def bar(b, c, fig=0, fill=0):
        r, t = RT[c], TR[c]
        for q in range(16): put(sh, b + q * .25, .16 if q % 4 == 2 else .08)
        for z in range(4): put(kick, b + z, .75)
        for z in (.75, 1.5, 2.75, 3.5): put(clap, b + z, .2)
        for z in (0, .75, 1.5, 2, 2.75, 3.5): put(bell, b + z, .035)
        for z, g in ((.5, .2), (1.25, .15), (1.75, .24), (2.5, .2), (3.25, .15), (3.75, .24)): put(conga, b + z, g)
        for z, m, d in ((0, r, .5), (1, r + 7, .2), (1.5, r + 12, .3), (2.5, r + 7, .2), (3, r, .3), (3.5, r + 7, .18)): put(bass(m if m > 34 else m + 12, d), b + z, .4)
        for z in (.5, 1.25, 2, 2.5, 3.25): [put(pan(m, .3), b + z, .045) for m in t]
        if fig: [put(pan(m + 12), b + z, .12) for z, m in ((0, t[2]), (.5, t[1]), (.75, t[2]), (1.25, t[0] + 12), (2, t[2]), (2.5, t[1]), (3, t[0]))]
        if fill: [put(conga, b + z, .4) for z in (3, 3.25, 3.5, 3.75)]
    bar(0, 'C', 1, 1); [put(pan(m), z, .12) for z, m in ((3, 79), (3.25, 77), (3.5, 76), (3.75, 74))]
    for i, c in enumerate(CH): bar(INTRO + i * 4, c, i in (1, 3, 5, 7, 9), i in (3, 7, 9)) if i < 11 else None
    e = INTRO + 44; bar(e, 'C', 0); 
    for z in (0, .5, 1, 1.5): [put(pan(m), e + z, .09) for m in ((72, 76), (74, 77), (76, 79), (79, 84))[int(z * 2)]]
    e = INTRO + 46; cut = int(tim(e) * SR); o[cut:] *= .0; put(kick, e, 1); put(clap, e, .4); [put(pan(m, .8), e, .12) for m in (60, 64, 67, 72, 76)]; put(bass(36, .7), e, .5); return o
