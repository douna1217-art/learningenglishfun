#!/usr/bin/env python3
# Cuts the long silences out of recorded game clips (the voice sometimes waits up to 4 s before, between or after a sentence,
# which makes the game feel slow): almost none at the start, a little at the end, pauses inside a sentence kept under half a second.
# The speech itself is not touched. voice_games.py does the same to every new clip; this tool is for clips recorded before that.
#   python3 tools/trim_voice.py site/math-game/voice/<game> [...]     (needs ffmpeg)
import glob, os, subprocess, sys, tempfile

FILTER = ("silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse,"
          "silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.15,areverse,"
          "silenceremove=stop_periods=-1:stop_duration=0.5:stop_threshold=-42dB:stop_silence=0.4")


def trim(src, dst):
    return subprocess.call(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", FILTER, "-ac", "1", "-ar", "24000", "-b:a", "40k", dst]) == 0


def main():
    n = 0
    for d in sys.argv[1:]:
        for f in sorted(glob.glob(os.path.join(d, "*.mp3"))):
            with tempfile.TemporaryDirectory() as t:
                out = os.path.join(t, "x.mp3")
                if trim(f, out) and os.path.getsize(out) > 0:
                    os.replace(out, f)
                    n += 1
    print("%d clips trimmed" % n)


if __name__ == "__main__":
    main()
