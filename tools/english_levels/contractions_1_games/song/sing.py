# The midnight polka (our own words, beat and tune): words from a voice, put on notes (WORLD vocoder) over a tuba on the beat, an accordion between the beats, a snare and a woodblock.
import numpy as np, soundfile as sf, pyworld as pw, subprocess, sys
SR = 24000; FP = 5.0; BEAT = 0.46; INTRO = 4; TOTAL = 36
def rate(b): return BEAT
def tim(b): return b * BEAT
def vol(b): return 1.0
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def tune(verb=''):
    R = [('I', 0, [('G4', .9)]), ('am', 1, [('C5', .9)]), ('squeeze', 2, [('E5', .9)]), ('it', 3, [('C5', .8)]), ("I'm", 4, [('E5', .85)]), ("I'm", 5, [('D5', .85)]), ("I'm", 6, [('C5', 1.6)]),
         ('she', 8, [('G4', .9)]), ('is', 9, [('B4', .9)]), ('squeeze', 10, [('D5', .9)]), ('it', 11, [('B4', .8)]), ("she's", 12, [('F5', .9)]), ('on', 13, [('D5', .9)]), ('time', 14, [('B4', 1.7)]),
         ('they', 16, [('A4', .9)]), ('are', 17, [('C5', .9)]), ('squeeze', 18, [('F5', .9)]), ('it', 19, [('C5', .8)]), ("they're", 20, [('E5', .9)]), ('so', 21, [('D5', .9)]), ('fun', 22, [('C5', 1.7)]),
         ('two', 24, [('D5', .9)]), ('words', 25, [('E5', .9)]), ('in', 26, [('F5', 1.3)]), ('and', 27.5, [('D5', .45)]), ('out', 28, [('E5', .9)]), ('comes', 29, [('D5', .9)]), ('one', 30, [('C5', 1.8)]), ('hooray', 32, [('G4', .5), ('E5', 2.6)])]
    return R
CACHE = {}; SPL = []
def ana(v, w):
    if (v, w) in CACHE: return CACHE[v, w]
    x, sr = sf.read('%s_%s.wav' % (v, w.replace(' ', '_').replace("'", 'z'))); assert sr == SR
    e = np.convolve(np.abs(x), np.ones(240) / 240, 'same'); k = np.where(e > e.max() * .04)[0]; x = x[max(0, k[0] - 240):k[-1] + 480].astype(np.float64)
    f, t = pw.harvest(x, SR, frame_period=FP); f = pw.stonemask(x, f, t, SR); sp = pw.cheaptrick(x, f, t, SR); ap = pw.d4c(x, f, t, SR); CACHE[v, w] = (f, sp, ap); return CACHE[v, w]
def parts(v, w, n):  # the word cut in n syllables: [start, first voiced, last voiced, end]
    f, sp, ap = ana(v, w); on = f > 0; T = len(f); vo = np.where(on)[0]; a, z = vo[0], vo[-1]
    if n == 1: return [(0, a, z, T - 1)]
    if w.endswith('selves'):  # the s in the middle is the longest part without a tone
        fr = np.linspace(0, SR / 2, sp.shape[1]); r = sp[:, fr > 4500].sum(1) / (sp[:, (fr > 150) & (fr < 1200)].sum(1) + 1e-12); r = np.convolve(np.log(r + 1e-9), np.ones(5) / 5, 'same'); lo, hi = int(a + (z - a) * .15), int(a + (z - a) * .75); m = lo + int(np.argmax(r[lo:hi])); th = r[m] - .5 * (r[m] - np.median(r[a:z])); i = j = m
        while i > a + 4 and r[i - 1] > th: i -= 1
        while j < z - 4 and r[j] > th: j += 1
        SPL.append((v, w, i - a, j - i, z - j)); return [(0, a, i - 1, i - 1), (i, j, z, T - 1)]
    c = np.linspace(a, z, n + 1).astype(int); return [(0 if i == 0 else c[i], c[i], c[i + 1], T - 1 if i == n - 1 else c[i + 1]) for i in range(n)]
def sing(v, verb, cents):
    L = int(tim(INTRO + TOTAL) * SR); out = np.zeros(L + SR); prev = None
    for w, b, notes in tune(verb):
        f, sp, ap = ana(v, w); P = parts(v, w, len(notes)); src = []; tone = []; pre = None; t0 = tim(INTRO + b)
        for i, ((s, a, z, e), (nt, d)) in enumerate(zip(P, notes)):
            on = min(a - s, 26); nx = 0 if i == len(P) - 1 else min(P[i + 1][1] - P[i + 1][0], 26); core = max(8, int(d * rate(INTRO + b) * 1000 / FP * (.86 if i == len(P) - 1 else 1)) - nx)
            if pre is None: pre = on
            src += list(np.linspace(a - on, a, on, endpoint=False)); m = z - a
            if core >= m: h, q = int(m * .25), int(m * .25); src += list(np.arange(a, a + h)) + list(np.linspace(a + h, z - q, core - h - q)) + list(np.arange(z - q, z))
            else: src += list(np.linspace(a, z, core))
            if i == len(P) - 1: src += list(np.arange(z, min(e, z + 34)))
            tone += [hz(N[nt])] * (len(src) - len(tone))
        ix = np.clip(np.round(src).astype(int), 0, len(f) - 1); g = np.array(tone) * 2 ** (cents / 1200); tm = np.arange(len(g)) * FP / 1000
        if prev: k = min(14, len(g)); g[:k] = np.exp(np.linspace(np.log(prev * .75 + g[k - 1] * .25), np.log(g[k - 1]), k))
        g = np.exp(np.convolve(np.pad(np.log(g), 5, 'edge'), np.ones(11) / 11, 'valid')); g *= 1 + .011 * np.sin(2 * np.pi * 5.4 * tm) * np.clip((tm - .22) / .2, 0, 1); prev = tone[-1]
        y = pw.synthesize(np.where(f[ix] > 0, g, 0.0), sp[ix].copy(order='C'), ap[ix].copy(order='C'), SR, FP); k = int(.012 * SR); y[:k] *= np.linspace(0, 1, k); y[-k * 3:] *= np.linspace(1, 0, k * 3); y *= .5 / (np.sqrt(np.mean(y ** 2)) * 4 + 1e-9)
        p = int((t0 - pre * FP / 1000) * SR); out[p:p + len(y)] += y[:len(out) - p] * vol(INTRO + b)
    return out
def band(verb):
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(7)
    def put(y, b, g):
        p = int(tim(b) * SR); o[p:p + len(y)] += g * y[:L - p]
    U = lambda d: np.arange(int(d * SR)) / SR
    env = lambda d, k: np.exp(-U(d) * k); nz = lambda d: np.diff(rng.normal(size=int(d * SR) + 1))
    def skin(f, d, k): u = U(d); return np.sin(2 * np.pi * (f * u + 4 * (1 - np.exp(-u * 28)))) * np.exp(-u * k)
    kick = skin(52, .3, 11); lion = skin(78, .5, 7) + np.pad(nz(.03) * env(.03, 90) * .5, (0, len(U(.5)) - len(U(.03)))); rim = (np.sin(2 * np.pi * 760 * U(.07)) + nz(.07) * .3) * env(.07, 55)
    snare = nz(.16) * env(.16, 24) + np.sin(2 * np.pi * 190 * U(.16)) * env(.16, 26) * .8; hat = nz(.05) * env(.05, 75)
    u = U(.5); cym = sum(np.sin(2 * np.pi * f * u) for f in (1270, 1910, 2740, 3390, 4480)) * np.exp(-u * 8) * .25 + nz(.5) * np.exp(-u * 11) * .6
    def bass(m, d): u = U(d); f = hz(m) * u; return np.tanh(1.6 * np.sin(2 * np.pi * f) + .4 * np.sin(4 * np.pi * f)) * np.minimum(1, u / .006) * np.minimum(1, (d - u) / .03)
    def gtr(ms, d):  # two strings through a warm amplifier, held short with the hand
        u = U(d); y = sum(sum(np.sin(2 * np.pi * hz(m) * k * u) / k for k in (1, 2, 3)) for m in ms); y = np.tanh(1.5 * y) * np.exp(-u * 5) * np.minimum(1, u / .004) * np.minimum(1, (d - u) / .02); return np.convolve(y, np.ones(5) / 5, 'same')
    def piano(m, d): u = U(d); return sum(np.sin(2 * np.pi * hz(m) * k * u) / k ** 1.5 * np.exp(-u * (5 + 2 * k)) for k in (1, 2, 3, 4, 5)) * np.minimum(1, u / .003)
    C, F, G = (36, (60, 64, 67)), (41, (60, 65, 69)), (43, (59, 62, 67)); CH = [C, C, G, G, F, C, G, C, C]
    def acc(m, d):  # two reeds a little out of tune, breathing
        u = U(d); y = sum(sum(np.sin(2 * np.pi * hz(m) * t * k * u + k) / k * (.9 if k % 2 else .55) for k in range(1, 9)) for t in (1, 1.006)); return y * np.minimum(1, u / .012) * np.minimum(1, (d - u) / .03) * (1 + .10 * np.sin(2 * np.pi * 6 * u))
    def tuba(m, d): u = U(d); f = hz(m) * u; return np.tanh(1.5 * (np.sin(2 * np.pi * f) + .45 * np.sin(4 * np.pi * f) + .2 * np.sin(6 * np.pi * f))) * np.minimum(1, u / .012) * np.exp(-u * 2.5) * np.minimum(1, (d - u) / .04)
    wood = np.sin(2 * np.pi * 1150 * U(.06)) * env(.06, 60)
    RIFF = [(0, 79), (.25, 81), (.5, 79), (.75, 76), (1, 72), (1.5, 76), (2, 74), (2.25, 76), (2.5, 74), (2.75, 71), (3, 72), (3.5, 67)]
    for z, m in RIFF: put(acc(m, .11 if z % .5 or z < 1 else .18), z, .05)
    for q in range(4): put(kick, q, .7); put(tuba(36 if q % 2 == 0 else 43, .28), q, .34); put(snare, q + .5, .2); [put(acc(m, .1), q + .5, .018) for m in (60, 64, 67)]
    for bar in range(9):
        b = INTRO + bar * 4; r, c = CH[bar]; f5 = r + 7 if r < 43 else r - 5
        if bar == 8: break
        for q in range(4):  # oom on the beat, pah between the beats
            put(kick, b + q, .8); put(tuba(r if q % 2 == 0 else f5, .30), b + q, .38); put(snare, b + q + .5, .24); put(hat, b + q + .5, .12); put(wood, b + q, .10 if q % 2 else .05); [put(acc(m, .13), b + q + .5, .030) for m in c]
        if bar % 2: [put(acc(m, .10), b + z, .045) for z, m in zip((3, 3.25, 3.5, 3.75), {1: (72, 74, 76, 79), 3: (71, 74, 77, 79), 5: (72, 76, 79, 76), 7: (72, 76, 79, 84)}[bar])]; [put(snare, b + z, .13) for z in (3.25, 3.75)]
        if bar % 4 == 0: put(cym, b, .07)
    b = INTRO + 32
    for z, m in RIFF: put(acc(m + (0 if z < 2 else 0), .11 if z % .5 or z < 1 else .18), b + z * .75, .04)
    for q in range(3): put(kick, b + q, .8); put(tuba((36, 43, 36)[q], .3), b + q, .36); put(snare, b + q + .5, .22); [put(acc(m, .12), b + q + .5, .026) for m in (60, 64, 67)]
    e = INTRO + 35; put(kick, e, 1.1); put(cym, e, .14); put(tuba(36, .45), e, .4); [put(acc(m, .42), e, .035) for m in (60, 64, 67, 72)]; return o
for k, verb in dict(plain='').items():
    a, e = sing('ana', verb, 0), sing('emma', verb, 5); d = int(.014 * SR); voc = a + .55 * np.concatenate([np.zeros(d), e[:-d]]); m = band(verb)
    y = voc * .95 + m[:len(voc)] * .5; y = y[:int(tim(INTRO + TOTAL) * SR)]; f = int(.5 * SR); y[-f:] *= np.linspace(1, 0, f); y = np.tanh(y * 1.2); y *= .89 / np.abs(y).max(); sf.write('song_%s.wav' % k, y, SR); sf.write('voc_%s.wav' % k, voc / np.abs(voc).max() * .8, SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'song_%s.wav' % k, '-b:a', '72k', 'song_%s.mp3' % k], check=True); print(k, round(len(y) / SR, 2), 's')
# check: the tone of the voice in the middle of every note
voc, _ = sf.read('voc_plain.wav'); f, t = pw.harvest(voc.astype(np.float64), SR, frame_period=5.0, f0_floor=150, f0_ceil=850); bad = 0
for w, b, notes in tune():
    x = INTRO + b
    for nt, d in notes: s = f[int(tim(x + d * .35) * 200):int(tim(x + d * .75) * 200)]; s = s[s > 0]; c = 1200 * np.log2(np.median(s) / hz(N[nt])) if len(s) else 9999; bad += abs(c) > 40; print(w, nt, round(c), end=' | '); x += d
print('\nnotes off:', bad)
print(sorted(set(SPL)))
