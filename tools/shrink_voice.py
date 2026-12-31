#!/usr/bin/env python3
"""Make the spoken mp3 files of the English levels smaller (48 -> 32 kbit/s), so that the site fits on EdgeOne's build disk.

  python3 tools/shrink_voice.py                        # all levels
  python3 tools/shrink_voice.py k-to-from              # one level, after its SITE=1 build
  python3 tools/shrink_voice.py --from DIR [level...]  # make them again from full recordings (DIR holds the level folders)

These keep their full quality:
  - songs (*song*);
  - sound words: a long "Shh!" is found by its hiss, the others (Achoo, Brrr, Psst...) are in shrink_voice_keep.txt;
  - a file where a hiss (the s in "She's") would get much weaker, also with the second way of encoding.
Every new file has the same length as the old one. Files that are small already are left alone. Exit code 1 when something went wrong.
"""
import os, re, subprocess, sys, tempfile
from concurrent.futures import ProcessPoolExecutor
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "site", "english", "audio")
KEEP = set(open(os.path.join(HERE, "shrink_voice_keep.txt")).read().split())


def rate(f):
    return int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=bit_rate", "-of", "csv=p=0", f], capture_output=True, text=True, check=True).stdout.strip().split(",")[0])


def sound(b):
    r = subprocess.run(["ffmpeg", "-threads", "1", "-v", "error", "-i", "-", "-f", "f32le", "-ac", "1", "-ar", "24000", "-"], input=b, capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)


def small(b, more):
    # through a real file: only there the encoder can write the exact length into the header
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(["ffmpeg", "-threads", "1", "-v", "error", "-i", "-", "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "32k", "-ar", "24000", "-ac", "1", "-compression_level", "0"] + more + [d + "/n.mp3"], input=b, check=True)
        return open(d + "/n.mp3", "rb").read()


def level(x, n=1200):
    k = len(x) // n
    return np.sqrt((x[:k * n].reshape(k, n) ** 2).mean(1))


def long_hiss(x):
    """a "Shh!": more than 0.4 s of nothing but hiss (the s of a word is at most 0.3 s long)"""
    k = len(x) // 480
    if not k:
        return False
    b = x[:k * 480].reshape(k, 480)
    s, q, m, c = abs(np.fft.rfft(b * np.hanning(480))) ** 2, np.fft.rfftfreq(480, 1 / 24000), 0, 0
    for v in (s[:, q > 1800].sum(1) / (s.sum(1) + 1e-9) > .8) & (np.sqrt((b ** 2).mean(1)) > .008):
        c = c + 1 if v else 0
        m = max(m, c)
    return m >= 20


def one(a):
    src, f = a
    name, was = os.path.relpath(f, ROOT), os.path.getsize(f)
    try:
        b = open(src, "rb").read()
        old, how = b, ""
        if rate(src) <= 36000:
            how = "small already"
        elif name in KEEP:
            how = "kept: sound word"
        else:
            x = sound(b)
            if long_hiss(x):
                how = "kept: Shh"
            else:
                for more, word in ([], "done"), (["-cutoff", "11000"], "done, second way"):
                    n = small(old, more)
                    y = sound(n)
                    p, r = level(x), level(y)
                    if len(x) == len(y) and len(n) < len(old) and not ((p > .01) & (r < p * .25)).any():
                        b, how = n, word
                        break
                else:
                    how = "kept: weak hiss"
        if src != f or b is not old:
            if open(f, "rb").read() != b:
                open(f, "wb").write(b)
        return how, was, len(b), name
    except Exception as e:
        return "ERROR " + str(e)[:80], was, was, name


def main():
    a, src = sys.argv[1:], ROOT
    if a[:1] == ["--from"]:
        src, a = a[1], a[2:]
    top = [os.path.join(ROOT, x) for x in a] or [ROOT]
    fs = sorted(os.path.join(d, n) for t in top for d, _, ns in os.walk(t) for n in ns if n.endswith(".mp3") and "song" not in n and not re.match(r"(games|lesson)-[0-9a-f]{8}\.mp3$", n))  # the last: packs of tools/pack_voice.py
    with ProcessPoolExecutor(4) as e:
        res = list(e.map(one, [(os.path.join(src, os.path.relpath(f, ROOT)), f) for f in fs], chunksize=16))
    for k in sorted({r[0] for r in res}):
        print(k, sum(r[0] == k for r in res), "" if k.startswith("done") else [r[3] for r in res if r[0] == k][:4])
    print("%.1f MB -> %.1f MB" % (sum(r[1] for r in res) / 1e6, sum(r[2] for r in res) / 1e6))
    sys.exit(any(r[0].startswith("ERROR") for r in res) or not res)


if __name__ == "__main__":
    main()
