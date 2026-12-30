#!/usr/bin/env python3
"""Make the spoken mp3 files of the English levels smaller (48 -> 32 kbit/s), so that the site fits on EdgeOne's build disk.

  python3 tools/shrink_voice.py            # all levels
  python3 tools/shrink_voice.py k-to-from  # one level, after its SITE=1 build

Songs (*song*) keep their quality. A file that is small already is left alone, so it can run again and again.
Every new file must have the same length as the old one (to 0.02 s), or the old one stays.
"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site", "english", "audio")


def probe(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=bit_rate", "-of", "csv=p=0", f], capture_output=True, text=True)
    return int(r.stdout.strip().split(",")[0])


def seconds(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "s16le", "-ac", "1", "-ar", "24000", "-"], capture_output=True)
    return len(r.stdout) / 48000 if not r.stderr else -1


def one(f):
    old = os.path.getsize(f)
    try:
        if probe(f) <= 36000:
            return ("small", old, old, f)
        t = f + ".new.mp3"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "32k", "-ar", "24000", "-ac", "1", "-compression_level", "0", t], check=True, stdin=subprocess.DEVNULL)
        a, b, new = seconds(f), seconds(t), os.path.getsize(t)
        if a <= 0 or abs(a - b) > 0.02 or new >= old:
            os.remove(t)
            return ("kept", old, old, f)
        os.replace(t, f)
        return ("done", old, new, f)
    except Exception as e:
        return ("error " + str(e)[:80], old, old, f)


def main():
    top = [os.path.join(ROOT, a) for a in sys.argv[1:]] or [ROOT]
    fs = sorted(os.path.join(d, n) for t in top for d, _, ns in os.walk(t) for n in ns if n.endswith(".mp3") and "song" not in n and not n.endswith(".new.mp3"))
    with ThreadPoolExecutor(4) as e:
        res = list(e.map(one, fs))
    for k in sorted({r[0] for r in res}):
        print(k, sum(r[0] == k for r in res), [os.path.relpath(r[3], ROOT) for r in res if r[0] == k][:4] if k != "done" else "")
    print("%.1f MB -> %.1f MB" % (sum(r[1] for r in res) / 1e6, sum(r[2] for r in res) / 1e6))


main()
