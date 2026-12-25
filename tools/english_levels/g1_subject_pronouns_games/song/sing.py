# The twist song of Nobody Said the Name! (our own words, beat and tune): walking boogie bass, claps off the beat, a twangy guitar that answers every line; a girl, a boy and a woman sing in turns, one at a time.
import numpy as np, soundfile as sf, subprocess
SR = 24000; BEAT = 0.44; INTRO = 4; TOTAL = 38
def tim(b): return b * BEAT
N = dict(G3=55, A3=57, B3=59, C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
N.update(Bb4=70)
# (line, who sings it, first beat, for every word: [beats, note or notes])
LN = [('i_dance', 'emma', 0, [[.8, 'C5'], [1.8, 'G4']]), ('you_dance', 'emma', 4, [[.8, 'C5'], [1.8, 'A4']]),
      ('he_dance', 'brian', 8, [[1, 'F4'], [1.7, 'C5', 'A4']]), ('she_dance', 'ava', 12, [[1, 'C5'], [1.7, 'D5', 'C5']]),
      ('it_dance', 'andrew', 16, [[1, 'G4'], [1.7, 'Bb4', 'G4']]), ('we_dance', 'ava', 20, [[1.1, 'C5'], [1.5, 'E5']]),
      ('they_dance', 'ava', 24, [[1.1, 'D5'], [1.5, 'B4']]), ('all_dance', 'andrew', 28, [[.8, 'E5'], [.9, 'D5'], [1.7, 'C5']])]
CH = 'C C C F F C C G C C'.split()
CHD = dict(C=(60, 64, 67), G=(59, 62, 67), F=(60, 65, 69)); RT = dict(C=36, G=31, F=29)
def band(verb=''):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(5)
    def put(y, b, g): p = int(tim(b) * SR); y = y[:max(0, L - p)]; o[p:p + len(y)] += g * y
    U = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.normal(size=int(d * SR))
    def kick(): u = U(.2); return np.sin(2 * np.pi * (52 * u + 2.6 * (1 - np.exp(-u * 34)))) * np.exp(-u * 17)
    def rim(): u = U(.12); return (np.sin(2 * np.pi * 420 * u) + .6 * np.sin(2 * np.pi * 760 * u)) * np.exp(-u * 60) + np.diff(nz(.12), prepend=0) * np.exp(-u * 45) * .5
    def hat(l=.045): u = U(l + .03); return np.diff(np.diff(nz(l + .03), prepend=0), prepend=0) * np.exp(-u / l * 2)
    def crash(): u = U(.8); return np.diff(nz(.8), prepend=0) * np.exp(-u * 6)
    def clap(): u = U(.12); return np.diff(nz(.12), prepend=0) * (np.exp(-u * 40) + .6 * np.exp(-np.maximum(0, u - .012) * 60) * (u > .012))
    def twang(m, d): # a plucked string with a little tremolo arm
        u = U(d); f = hz(m) * (1 + .012 * np.exp(-u * 9) + .004 * np.sin(2 * np.pi * 6 * u)); p = 2 * np.pi * np.cumsum(f) / SR; y = sum(np.sin(h * p + .3 * h) / h ** 1.05 * np.exp(-u * (2.2 + 1.5 * h)) for h in range(1, 9)); return y * np.minimum(1, u / .003) * np.minimum(1, (d - u) / .02)
    def bass(m, d): u = U(d); f = hz(m) * u; return (np.sin(2 * np.pi * f) + .45 * np.sin(4 * np.pi * f) + .18 * np.sin(6 * np.pi * f)) * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .03) * np.exp(-u * 2.4)
    n = INTRO + 36
    for b in range(0, n, 4):
        c = CH[b // 4]; r = RT[c]
        for z in range(4):
            put(hat(), b + z, .1); put(hat(), b + z + .66, .12)
            put(bass(r + 12 + ((0, 4, 7, 9) if (b // 4) % 2 == 0 else (10, 9, 7, 4))[z], tim(.8)), b + z, .27); put(bass(r + 12 + ((0, 4, 7, 9) if (b // 4) % 2 == 0 else (10, 9, 7, 4))[z], tim(.25)), b + z + .66, .12)
            if z % 2: put(rim(), b + z, .28); put(clap(), b + z, .3)
            else: put(kick(), b + z, .8)
        put(clap(), b + 3.5, .22)
    # the guitar: a riff at the start, then a short answer at the end of every line
    for z, m, d in ((0, 60, .5), (.66, 63, .4), (1, 64, .6), (1.66, 67, .4), (2, 69, .6), (2.66, 67, .4), (3, 70, .5), (3.5, 72, .6)): put(twang(m, tim(d + .5)), z, .16)
    A = {'C': (67, 70, 72), 'F': (69, 72, 77), 'G': (67, 71, 74)}
    for b in range(INTRO, INTRO + 32, 4):
        for z, m in zip((3, 3.33, 3.66), A[CH[b // 4]]): put(twang(m, tim(.5)), b + z, .1)
    for z, m, d in ((0, 72, .5), (.66, 70, .4), (1, 67, .5), (1.66, 64, .4), (2, 63, .4), (2.33, 64, .4), (3, 60, .5), (3.5, 67, .5)): put(twang(m, tim(d + .5)), INTRO + 32 + z, .17)
    for m in (48, 60, 64, 67, 72): put(twang(m, tim(1.6)), n, .09)
    put(kick(), n, 1); put(crash(), n, .22); put(bass(36, tim(1)), n, .3)
    return o
