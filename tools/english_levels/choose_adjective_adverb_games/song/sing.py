# The hip-hop party song (our own words, beat and tune): words from a voice, put on a few speech-like notes (WORLD vocoder) over a drum beat, a deep bass and scratches.
import numpy as np, soundfile as sf, pyworld as pw, subprocess, sys
SR = 24000; FP = 5.0; BEAT = 0.58; INTRO = 4; TOTAL = 34
def rate(b): return BEAT
def tim(b): return b * BEAT
def vol(b): return 1.0
N = dict(C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def tune(verb=''):
    R = []
    def line(b, adj, noun, nn, vb, adv, na):
        R.extend([('a', b - .5, [('E4', .35)]), (adj, b, [('A4', .85)]), (adj, b + 1, [('A4', .85)]), (noun, b + 2, nn), (vb, b + 3, [('E4', .8)]), (adv, b + 4, na)])
    line(0, 'slow', 'turtle', [('G4', .45), ('E4', .4)], 'walks', 'slowly', [('A4', .8), ('G4', .7)])
    line(8, 'loud', 'lion', [('C5', .45), ('A4', .4)], 'roars', 'loudly', [('D5', .8), ('C5', .7)])
    line(16, 'good', 'singer', [('G4', .45), ('E4', .4)], 'sings', 'well', [('C5', 1.7)])
    R.extend([('noun', 24, [('A4', .85)]), ('or', 25, [('G4', .4)]), ('action', 25.5, [('A4', .7), ('E4', .6)]), ('now', 28, [('G4', .45)]), ('we', 28.5, [('G4', .4)]), ('can', 29, [('A4', .8)]), ('tell', 30, [('C5', 1.8)])])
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
    L = int(tim(INTRO + TOTAL) * SR) + SR; o = np.zeros(L); rng = np.random.default_rng(5)
    def put(y, b, g):
        p = int(tim(b) * SR); o[p:p + len(y)] += g * y[:L - p]
    def env(d, k): return np.exp(-np.arange(int(d * SR)) / SR * k)
    t = np.arange(int(.4 * SR)) / SR; kick = np.sin(2 * np.pi * (50 * t + 10 * (1 - np.exp(-t * 26)))) * np.exp(-t * 8)
    nz = lambda d: np.diff(rng.normal(size=int(d * SR) + 1)); snare = nz(.2) * env(.2, 20) * .5 + np.sin(2 * np.pi * 190 * np.arange(int(.2 * SR)) / SR) * env(.2, 26) * .6
    clap = sum(np.pad(nz(.12) * env(.12, 36), (int(q * SR), 720 - int(q * SR))) for q in (0, .011, .024)) * .6; hat = nz(.05) * env(.05, 95); hato = nz(.16) * env(.16, 26)
    def bass(m, d): u = np.arange(int(d * SR)) / SR; f = hz(m) * u; return np.tanh(1.7 * np.sin(2 * np.pi * f) + .35 * np.sin(4 * np.pi * f)) * np.minimum(1, u / .008) * np.minimum(1, (d - u) / .05)
    def key(m, d): u = np.arange(int(d * SR)) / SR; f = hz(m) * u; return (np.sin(2 * np.pi * f) + .5 * np.sin(4 * np.pi * f) * np.exp(-u * 8) + .25 * np.sin(8 * np.pi * f) * np.exp(-u * 16)) * np.exp(-u * 5) * np.minimum(1, u / .004)
    def scratch(d, a, z): # a record pushed forwards and pulled back
        n = int(d * SR); u = np.linspace(0, 1, n); f = a + (z - a) * np.sin(np.pi * u); ph = np.cumsum(f) / SR; return (np.sign(np.sin(2 * np.pi * ph)) * .4 + rng.normal(size=n) * .35) * np.sin(np.pi * u) ** .6
    sw = lambda q: q + (.08 if (q * 2) % 2 else 0)  # the swing of the off-beats
    LINE = [(45, 0, .8), (45, 1.5, .4), (48, 2.5, .4), (45, 3.5, .3), (41, 4, .8), (41, 5.5, .4), (43, 6.5, .4), (43, 7.5, .3)]
    for bar in range(9):
        b = bar * 4
        if bar == 8: break
        if bar == 0:
            for q in range(4): put(clap, b + q, .5)
            for q, a in ((0, 300), (.5, 420), (2, 320), (2.5, 460), (3, 520)): put(scratch(.2, a, a * 3), b + q, .22)
            put(kick, 3.5, .7); continue
    for ln in range(4):
        b = INTRO + ln * 8
        for bar in (0, 4):
            for q in (0, 1.5, 2.5): put(kick, b + bar + sw(q), .85 if q == 0 else .6)
            for q in (1, 3): put(snare, b + bar + q, .55); put(clap, b + bar + q, .28)
            for q in range(8): put(hato if q == 7 else hat, b + bar + sw(q / 2), .16 if q % 2 else .22)
        for m, q, d in LINE: put(bass(m - 12 if m > 47 else m, d * BEAT), b + sw(q), .42)
        for q, c in ((.5, (57, 60, 64)), (2, (57, 60, 64)), (4.5, (53, 57, 60)), (6.5, (55, 59, 62))): [put(key(m + 12, .4), b + sw(q), .07) for m in c]
        if ln < 3:
            for q in (6, 6.5, 7): put(clap, b + q, 1.0)
            put(scratch(.22, 380, 1300), b + 7.4, .24)
        else: [put(clap, b + q, .8) for q in (30 - 24, 31 - 24)]
    e = INTRO + 32; put(kick, e, 1.0); put(clap, e, .9); put(bass(33, 1.4), e, .45); [put(key(m, 1.4), e, .14) for m in (69, 72, 76, 81)]; put(scratch(.3, 300, 1500), e + .8, .24); return o
for k, verb in dict(plain='').items():
    a, e = sing('ana', verb, 0), sing('emma', verb, 5); d = int(.014 * SR); voc = a + .55 * np.concatenate([np.zeros(d), e[:-d]]); m = band(verb)
    y = voc * .95 + m[:len(voc)] * .5; y = y[:int(tim(INTRO + 34) * SR)]; f = int(.5 * SR); y[-f:] *= np.linspace(1, 0, f); y = np.tanh(y * 1.2); y *= .89 / np.abs(y).max(); sf.write('song_%s.wav' % k, y, SR); sf.write('voc_%s.wav' % k, voc / np.abs(voc).max() * .8, SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'song_%s.wav' % k, '-b:a', '72k', 'song_%s.mp3' % k], check=True); print(k, round(len(y) / SR, 2), 's')
# check: the tone of the voice in the middle of every note
voc, _ = sf.read('voc_plain.wav'); f, t = pw.harvest(voc.astype(np.float64), SR, frame_period=5.0, f0_floor=150, f0_ceil=700); bad = 0
for w, b, notes in tune():
    x = INTRO + b
    for nt, d in notes: s = f[int(tim(x + d * .35) * 200):int(tim(x + d * .75) * 200)]; s = s[s > 0]; c = 1200 * np.log2(np.median(s) / hz(N[nt])) if len(s) else 9999; bad += abs(c) > 40; print(w, nt, round(c), end=' | '); x += d
print('\nnotes off:', bad)
print(sorted(set(SPL)))
