#!/usr/bin/env python3
# Cuts the long silences out of recorded game clips (the voice sometimes waits up to 4 s before, between or after a sentence,
# which makes the game feel slow): almost none at the start, a little at the end, and every pause inside longer than
# half a second cut down to 0.45 s. The speech itself is not touched. voice_games.py does the same to every new clip.
#   python3 tools/trim_voice.py site/math-game/voice/<game> [...]     (needs ffmpeg)
import glob, os, re, subprocess, sys, tempfile

EDGES = ("silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse,"
         "silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.15,areverse")
NOISE, LONG, KEEP = "-38dB", 0.5, 0.45


def pauses(path):
    out = subprocess.run(["ffmpeg", "-i", path, "-af", "silencedetect=noise=%s:d=%s" % (NOISE, LONG), "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    return list(zip(st, en))


def trim(src, dst):
    # 1) cut the silence at both ends; 2) keep the speech and only KEEP seconds of every long pause inside (from its middle)
    with tempfile.TemporaryDirectory() as d:
        a = os.path.join(d, "a.wav")
        if subprocess.call(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", EDGES, a]) != 0:
            return False
        cuts = [(s + KEEP / 2, e - KEEP / 2) for s, e in pauses(a) if e - s > LONG]
        if cuts:
            keep, t = [], 0.0
            for s, e in cuts:
                keep.append("between(t,%.3f,%.3f)" % (t, s)); t = e
            keep.append("gte(t,%.3f)" % t)
            af = "aselect='%s',asetpts=N/SR/TB" % "+".join(keep)
        else:
            af = "anull"
        return subprocess.call(["ffmpeg", "-v", "error", "-y", "-i", a, "-af", af, "-ac", "1", "-ar", "24000", "-b:a", "40k", dst]) == 0


def main():
    n = 0
    for d in sys.argv[1:]:
        for f in sorted(glob.glob(os.path.join(d, "*.mp3"))):
            with tempfile.TemporaryDirectory() as t:
                out = os.path.join(t, "x.mp3")
                if trim(f, out) and os.path.getsize(out) > 600:
                    os.replace(out, f)
                    n += 1
    print("%d clips trimmed" % n)


if __name__ == "__main__":
    main()
