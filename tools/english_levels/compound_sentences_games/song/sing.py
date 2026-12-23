# The bike song (our own tune and words): puts the spoken words on the notes (WORLD vocoder) over a small band.
import numpy as np, soundfile as sf, pyworld as pw, subprocess, sys
SR = 24000; FP = 5.0; BEAT = 0.5; INTRO = 4; TOTAL = 40
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def tune(verb=''):
    return [('you ride', 0, [('E4', 1), ('G4', 1.2)]), ('and', 3, [('G4', .8)]), ('I ride', 4, [('A4', 1), ('G4', 1.2)]), ('ring ring', 6.5, [('C5', .5), ('C5', .8)]),
            ('you sing', 8, [('F4', 1), ('A4', 1.2)]), ('and', 11, [('A4', .8)]), ('I sing', 12, [('B4', 1), ('A4', 1.2)]), ('ring ring', 14.5, [('D5', .5), ('D5', .8)]),
            ('birds can fly', 16, [('G4', 1), ('A4', 1), ('B4', 1)]), ('but', 20, [('G4', .9)]), ('fish can swim', 21, [('F4', 1), ('E4', 1), ('D4', 1.6)]),
            ('two sentences', 24, [('E4', 1), ('G4', .75), ('G4', .75), ('A4', 1)]), ('one big float', 28, [('B4', 1), ('B4', 1), ('C5', 1.6)]), ('ring ring ring', 32, [('C5', 1), ('C5', 1), ('C5', 2.2)])]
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
    L = int((INTRO + TOTAL) * BEAT * SR); out = np.zeros(L + SR); prev = None
    for w, b, notes in tune(verb):
        f, sp, ap = ana(v, w); P = parts(v, w, len(notes)); src = []; tone = []; pre = None; t0 = (INTRO + b) * BEAT
        for i, ((s, a, z, e), (nt, d)) in enumerate(zip(P, notes)):
            on = min(a - s, 26); nx = 0 if i == len(P) - 1 else min(P[i + 1][1] - P[i + 1][0], 26); core = max(8, int(d * BEAT * 1000 / FP * (.86 if i == len(P) - 1 else 1)) - nx)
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
        p = int((t0 - pre * FP / 1000) * SR); out[p:p + len(y)] += y[:len(out) - p]
    return out
def band(verb):
    L = int((INTRO + TOTAL) * BEAT * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(3)
    def put(y, b, g): p = int(b * BEAT * SR); o[p:p + len(y)] += g * y[:L - p]
    t = np.arange(int(.35 * SR)) / SR; kick = np.sin(2 * np.pi * (48 * t + 9 * (1 - np.exp(-t * 28)))) * np.exp(-t * 11); clap = np.diff(rng.normal(size=int(.12 * SR) + 1)) * np.exp(-np.arange(int(.12 * SR)) / SR * 34); shk = np.diff(rng.normal(size=int(.05 * SR) + 1)) * np.exp(-np.arange(int(.05 * SR)) / SR * 80)
    def pluck(m, d, br=.5):
        n = int(SR / hz(m)); buf = rng.uniform(-1, 1, n); y = np.zeros(int(d * SR))
        for i in range(len(y)): y[i] = buf[i % n]; buf[i % n] = .996 * (br * buf[i % n] + (1 - br) * buf[(i + 1) % n])
        return y
    def bell(m, d): u = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * hz(m) * u) + .3 * np.sin(2 * np.pi * hz(m) * 3 * u) * np.exp(-u * 9)) * np.exp(-u * 5)
    C, F, G, Am = (48, [60, 64, 67]), (41, [60, 65, 69]), (43, [59, 62, 67]), (45, [60, 64, 69]); CH = [C, C, C, F, G, G, G, C, G, C, C]
    U = {(m, d): pluck(m, d) for r, c in CH for m, d in [(x + 12, .5) for x in c] + [(r - 0, .8)]}
    for bar, (r, c) in enumerate(CH):
        for q in range(4):
            b = bar * 4 + q
            if q % 2 == 0: put(kick, b, .5); put(U[r, .8], b, .42)
            else: put(clap, b, .10)
            for e in (0, .5): put(shk, b + e, .06 if e else .035)
            for i, m in enumerate(c): put(U[m + 12, .5], b + .5 + i * .02, .13); 
            if q % 2: [put(U[m + 12, .5], b, .1) for m in c]
    for i, m in enumerate([72, 76, 79, 84]): put(bell(m, .6), i, .09)
    for b in (6.5, 7, 14.5, 15, 32, 33, 34, 34.5, 35): put(bell(91, .7), INTRO + b, .12)
    for w, b, notes in tune(verb):
        x = INTRO + b
        for nt, d in notes: put(bell(N[nt] + 12, .5), x, .05); x += d
    for i, m in enumerate([60, 64, 67, 72, 79, 84]): put(bell(m, 1.8), INTRO + 36 + i * .06, .09); 
    put(kick, INTRO + 36, .5); return o
for k, verb in dict(bike='').items():
    a, e = sing('ana', verb, 0), sing('emma', verb, 5); d = int(.014 * SR); voc = a + .55 * np.concatenate([np.zeros(d), e[:-d]]); m = band(verb)
    y = voc * .95 + m[:len(voc)] * .62; y = y[:int((INTRO + 36 + 3.2) * BEAT * SR)]; f = int(.5 * SR); y[-f:] *= np.linspace(1, 0, f); y = np.tanh(y * 1.5); y *= .89 / np.abs(y).max(); sf.write('song_%s.wav' % k, y, SR); sf.write('voc_%s.wav' % k, voc / np.abs(voc).max() * .8, SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'song_%s.wav' % k, '-b:a', '72k', 'song_%s.mp3' % k], check=True); print(k, round(len(y) / SR, 2), 's')
# check: the tone of the voice in the middle of every note
voc, _ = sf.read('voc_bike.wav'); f, t = pw.harvest(voc.astype(np.float64), SR, frame_period=5.0, f0_floor=180, f0_ceil=700); bad = 0
for w, b, notes in tune():
    x = INTRO + b
    for nt, d in notes: s = f[int((x + d * .35) * BEAT * 200):int((x + d * .75) * BEAT * 200)]; s = s[s > 0]; c = 1200 * np.log2(np.median(s) / hz(N[nt])) if len(s) else 9999; bad += abs(c) > 40; print(w, nt, round(c), end=' | '); x += d
print('\nnotes off:', bad)
print(sorted(set(SPL)))
