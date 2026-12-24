# The samba party song (our own words, beat and tune): words from a voice, put on notes (WORLD vocoder) over surdo, shaker, tamborim, bells, a guitar and a bass.
import numpy as np, soundfile as sf, pyworld as pw, subprocess, sys
SR = 24000; FP = 5.0; BEAT = 0.49; INTRO = 4; TOTAL = 42
def rate(b): return BEAT
def tim(b): return b * BEAT
def vol(b): return 1.0
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def tune(verb=''):
    R = [('any', 0, [('E4', .45), ('G4', .45)]), ('lake', 1, [('A4', 1.7)]), ('any', 4, [('E4', .45), ('G4', .45)]), ('street', 5, [('C5', 1.9)]),
         ('small', 8, [('A4', .9)]), ('letters', 9, [('G4', .9), ('E4', .8)]), ('small', 11, [('F4', .9)]), ('and', 12, [('G4', .8)]), ('neat', 13, [('A4', 1.9)]),
         ('lake', 16, [('C5', .9)]), ('erie', 17, [('D5', .9), ('C5', 1.2)]), ('york', 20, [('C5', .9)]), ('street', 21, [('E5', 1.9)]),
         ('capital', 24, [('D5', .5), ('C5', .5), ('A4', .5)]), ('letters', 25.5, [('C5', .5), ('A4', .5)]), ('for', 26.5, [('G4', .45)]), ('the', 27, [('G4', .4)]), ('names', 27.5, [('A4', .95)]), ('we', 28.5, [('B4', .45)]), ('meet', 29, [('C5', 1.9)])]
    for k, (w, n) in enumerate((('pp', 'G4'), ('aa', 'A4'), ('rr', 'B4'), ('tt', 'C5'), ('yy', 'D5'))): R.append((w, 32 + k, [(n, .82)]))
    R.append(('party', 37.5, [('E5', .5), ('C5', 1.9)]))
    return R
CACHE = {}; SPL = []
def ana(v, w):
    if (v, w) in CACHE: return CACHE[v, w]
    x, sr = sf.read('%s_%s.wav' % (v, w.replace(' ', '_'))); assert sr == SR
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
    def surdo(f, d): u = U(d); return np.sin(2 * np.pi * (f * u + 3 * (1 - np.exp(-u * 30)))) * np.exp(-u * (5 if d > .4 else 14))
    low, high = surdo(62, .55), surdo(88, .25); shk = nz(.05) * np.minimum(1, U(.05) / .012) * env(.05, 60); tam = (np.sin(2 * np.pi * 900 * U(.07)) + nz(.07) * .8) * env(.07, 60)
    def bell(f): u = U(.16); return (np.sin(2 * np.pi * f * u) + .6 * np.sin(2 * np.pi * f * 1.48 * u)) * np.exp(-u * 26)
    def bass(m, d): u = U(d); f = hz(m) * u; return np.tanh(1.5 * np.sin(2 * np.pi * f) + .3 * np.sin(4 * np.pi * f)) * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .05)
    def pluck(m, d): u = U(d); f = hz(m) * u; return sum(np.sin(2 * np.pi * f * k) / k ** 1.3 * np.exp(-u * (4 + 3 * k)) for k in (1, 2, 3, 4)) * np.minimum(1, u / .003)
    whistle = np.sin(2 * np.pi * (2300 * U(.3) + 3 * np.sin(2 * np.pi * 26 * U(.3)))) * np.minimum(1, U(.3) / .02) * np.minimum(1, (.3 - U(.3)) / .04)
    TAM = (0, .5, 1.25, 1.75, 2.5, 3, 3.75); BEL = ((0, 0), (.5, 1), (1, 1), (1.75, 0), (2.25, 1), (2.75, 0), (3.5, 1)); GT = (0, .75, 1.5, 2.25, 3, 3.5)
    CH = [(45, (57, 60, 64)), (38, (57, 62, 65)), (43, (55, 59, 62)), (36, (55, 60, 64)), (41, (57, 60, 65)), (38, (57, 62, 65)), (43, (55, 59, 65)), (36, (55, 60, 64)), (43, (55, 59, 62)), (36, (55, 60, 64))]
    for q in (0, 1, 2, 2.5, 3, 3.5): put(high, q, .8)
    for q in range(16): put(shk, q / 4, .3 if q % 4 == 0 else .18)
    put(whistle, 0, .16); put(whistle, 1, .16); put(whistle, 2, .2)
    for bar in range(10):
        b = INTRO + bar * 4; r, c = CH[bar]
        for q in (0, 2): put(high, b + q, .5); put(low, b + q + 1, .95)
        put(high, b + 3.5, .45)
        for q in range(16): put(shk, b + q / 4, .3 if q % 4 == 0 else .16)
        for q in TAM: put(tam, b + q, .16)
        for q, z in BEL: put(bell((880, 1320)[z]), b + q, .045)
        for q in GT: [put(pluck(m + 12, .5), b + q, .065) for m in c]
        for q, m, d in ((0, r, .7), (.75, r, .25), (1, r + 7 if r < 42 else r - 5, .9), (2, r, .7), (2.75, r, .25), (3, r + 7 if r < 42 else r - 5, .8)): put(bass(m, d * BEAT), b + q, .34)
    e = INTRO + 40; put(low, e, 1.1); put(tam, e, .4); put(bass(36, .9), e, .4); [put(pluck(m, .95), e, .16) for m in (60, 64, 67, 72, 76)]; put(whistle, e, .16); return o
for k, verb in dict(plain='').items():
    a, e = sing('ana', verb, 0), sing('emma', verb, 5); d = int(.014 * SR); voc = a + .55 * np.concatenate([np.zeros(d), e[:-d]]); m = band(verb)
    y = voc * .95 + m[:len(voc)] * .5; y = y[:int(tim(INTRO + TOTAL) * SR)]; f = int(.5 * SR); y[-f:] *= np.linspace(1, 0, f); y = np.tanh(y * 1.2); y *= .89 / np.abs(y).max(); sf.write('song_%s.wav' % k, y, SR); sf.write('voc_%s.wav' % k, voc / np.abs(voc).max() * .8, SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'song_%s.wav' % k, '-b:a', '72k', 'song_%s.mp3' % k], check=True); print(k, round(len(y) / SR, 2), 's')
# check: the tone of the voice in the middle of every note
voc, _ = sf.read('voc_plain.wav'); f, t = pw.harvest(voc.astype(np.float64), SR, frame_period=5.0, f0_floor=150, f0_ceil=700); bad = 0
for w, b, notes in tune():
    x = INTRO + b
    for nt, d in notes: s = f[int(tim(x + d * .35) * 200):int(tim(x + d * .75) * 200)]; s = s[s > 0]; c = 1200 * np.log2(np.median(s) / hz(N[nt])) if len(s) else 9999; bad += abs(c) > 40; print(w, nt, round(c), end=' | '); x += d
print('\nnotes off:', bad)
print(sorted(set(SPL)))
