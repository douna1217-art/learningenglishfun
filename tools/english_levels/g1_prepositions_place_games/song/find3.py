# tries singers and tunes for one line; prints those the recognizer hears right alone and with the band
import sys, re, itertools, random, contextlib, io, os
exec(open('try.py').read().split('src=')[0]); _rec = rec
src = open('song.py').read().split('out=np.zeros')[0]; exec(src)
exec(open('clear_mix.py').read().split('v, _ =')[0]); M = 1.5 * band('') * .46
def test(k, v, b, P):
    try: y, a, n2, o = line(k, v, P)
    except Exception as e: return None
    L = len(M); out = np.zeros(L); p = int((tim(INTRO + b) - a) * SR); out[p:p + len(y)] += y[:L - p]; V = air(out) * 1.9
    w = pres(V); w *= np.sqrt((V ** 2).mean() / (w ** 2).mean()); e = np.convolve(np.abs(V), np.ones(4800) / 4800, 'same'); A = np.clip(e / .06, 0, 1); z = w * 1.15 + M * (1 - A) * 2.1 + cut(M, .8) * A * 1.05; z = np.tanh(1.7 * z) / np.tanh(1.7) * .93
    i0 = int((tim(INTRO + b) - .12) * SR); n = int((sum(q[0] for q in P) + .35) * BEAT * SR) + 3000; R_ = []
    for x in (V, z): sf.write('f_%d.wav' % os.getpid(), np.concatenate([np.zeros(12000), x[i0:i0 + n], np.zeros(16000)]), SR); R_.append(_rec('f_%d.wav' % os.getpid()))
    return R_, o / BEAT
WANT = dict(under='under the table one two three', behind="behind the curtain you cant see me", between='between two friends i dance i dance', toward='toward the music clap your hands', beyond='beyond the hill beyond the sea', mo2='mo mo come home and dance with me')
LN[-1]=('mo2',)+LN[-1][1:]; k = sys.argv[1]; b = [l for l in LN if l[0] == k][0][2]; base = [l for l in LN if l[0] == k][0][3]; VAR = json.loads(sys.argv[2]) if len(sys.argv) > 2 else []
random.seed(3); hits = 0
C = [(v, P) for P in VAR for v in ('ana', 'emma', 'andrew', 'brian', 'ava')]
for v, P in C:
    r = test(k, v, b, P)
    if r is None: continue
    ok = [x.replace('1 2 3','one two three').replace('123','one two three').replace('towards','toward')==WANT[k] for x in r[0]]; print('**' if all(ok) else '  ', k, v, round(r[1], 1), r[0], C.index((v, P)) // 5 if 1 else '')
