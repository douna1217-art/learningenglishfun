#!/usr/bin/env python3
# =====================================================================
#  Readiverse — voices the math games (English, then Chinese) with OpenAI
#  - reads site/math-game/voice/<game>.phrases.json (made by tools/game_phrases.js:
#    every sentence a game can say, in English and in Chinese)
#  - records each sentence once into site/math-game/voice/<game>/<key>.mp3
#  - SKIPS clips that already exist (safe + fast to re-run; only new sentences cost anything)
#  - writes site/math-game/voice/<game>.js, the list of clips the game plays
#    (a sentence with no clip is read by the device's own voice instead)
#  - checks the length of every clip against its text and records an odd one again
#  - removes the clips of sentences a game no longer says
#  - says each sentence in its mood: instructions friendly, right answers joyful, mistakes and hints gentle and encouraging
#  - most games are voiced by OpenAI; the games in AZURE_GAMES by Microsoft Azure (asks for the Azure key and region);
#    the games in EDGE_GAMES by the free Edge voices (pip3 install edge-tts; no key)
#  - only one game:  python3 voice_games.py site --only critter-catch
#  Runs on your Mac. Your key stays on your computer.
#
#  TRY Azure's voices first (six sample clips into the folder azure_try next to the site folder):
#    python3 voice_games.py site --try
#  RUN (Terminal):
#    cd /Users/nadou/Desktop/learningenglishfun && python3 voice_games.py site
#    then paste your key when asked (hidden while typing).
# =====================================================================
import os, re, hashlib, sys, json, glob, getpass, time, shutil, subprocess, tempfile, urllib.request, urllib.error

MODEL = "gpt-4o-mini-tts"
VOICE = "nova"   # young, bright and lively
# games that keep the clips they have (never recorded again); a sentence they add later is recorded in their own voice
KEEP = {}
# games voiced by Microsoft Azure instead of OpenAI (Azure's free tier: 500,000 characters a month)
AZURE_GAMES = {"bunny-run", "number-arcade", "block-town", "toy-lab", "obstacle-course", "shape-ninja"}
AZURE_VOICE = {"en": "en-US-JennyNeural", "zh": "zh-CN-XiaoxiaoNeural"}
# games voiced by the free Edge voices: the same Jenny and Xiaoxiao as Azure, 10% slower (Edge has no speaking styles)
# the recorded clips of each game (packed into the site by manifest())
CLIPS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "tools", "voice_clips")
EDGE_GAMES = {"critter-catch", "ten-frame", "story", "duck-pond", "eggs", "beads", "rescue", "shapes1", "island", "hungry-monsters"}
# the speaking style for each mood (Azure ignores a style a voice does not have)
# (chosen by listening to samples: English in Jenny's "hopeful" and Chinese in Xiaoxiao's "cheerful" sounded best, for every sentence)
AZURE_STYLE = {("en", "say"): "hopeful", ("en", "happy"): "hopeful", ("en", "kind"): "hopeful",
               ("zh", "say"): "cheerful", ("zh", "happy"): "cheerful", ("zh", "kind"): "cheerful"}


def voice_of(game):
    return "edge" if game in EDGE_GAMES else "azure" if game in AZURE_GAMES else KEEP.get(game, VOICE)
# how each sentence sounds: "say" (instructions), "happy" (the child got it right), "kind" (a mistake or a hint)
INSTR = {
    ("en", "say"): ("You are a young, lively, warm kindergarten teacher with lots of energy talking to a five-year-old child who is playing a math game. "
                    "Speak slowly and very clearly, with a friendly voice and clear American pronunciation. "
                    "Say numbers clearly. Do not rush."),
    ("en", "happy"): ("You are a young, lively kindergarten teacher full of energy, and the five-year-old child you are playing a math game with has just got it right. "
                      "You are truly delighted: sound joyful, excited and proud, with a big smile in your voice, as if you are cheering for them. "
                      "Clear American pronunciation. Say numbers clearly. Not too fast."),
    ("en", "kind"): ("You are a young, gentle, patient kindergarten teacher with a bright voice. The five-year-old child playing a math game with you has just made a small mistake "
                     "or needs a little help. Sound warm, calm and encouraging, never disappointed or stern, as if saying: it's okay, "
                     "you can do it, let's try together. Speak slowly and clearly, with clear American pronunciation."),
    ("zh", "say"): ("你是一位年轻、有活力、温柔的幼儿园老师，声音明亮，正在跟一个五岁的小朋友说话，他在玩数学游戏。"
                    "用标准普通话，语速慢一点，吐字清楚，语气亲切。数字要读清楚。"),
    ("zh", "happy"): ("你是一位年轻、充满活力的幼儿园老师，和你一起玩数学游戏的五岁小朋友刚刚答对了！你真心为他高兴："
                      "声音里充满喜悦、兴奋和骄傲，笑着说，像在为他欢呼。用标准普通话，数字读清楚，不要太快。"),
    ("zh", "kind"): ("你是一位年轻、温柔、有耐心的幼儿园老师，声音明亮。和你一起玩数学游戏的五岁小朋友刚刚出了一点小错，或者需要一点帮助。"
                     "语气温暖、平和、鼓励，一点也不失望、不严厉，像在说：没关系，你可以的，我们一起再试试。用标准普通话，语速慢一点，吐字清楚。"),
}
TIMEOUT = 60
RETRIES = 4


def get_key():
    k = os.environ.get("OPENAI_API_KEY")
    if not k:
        print("Paste your OpenAI API key (starts with sk-). It stays hidden while typing.")
        k = getpass.getpass("OpenAI key: ")
    k = (k or "").strip()
    if not k.startswith("sk-"):
        sys.exit("That doesn't look like a key (should start with 'sk-'). Try again.")
    print("Using key %s...%s  (%d characters)\n" % (k[:6], k[-4:], len(k)))
    return k


def get_azure():
    k = os.environ.get("AZURE_SPEECH_KEY")
    r = os.environ.get("AZURE_SPEECH_REGION")
    if not k:
        print("Paste your Azure Speech key (Key 1 on the resource's 'Keys and Endpoint' page). It stays hidden while typing.")
        k = getpass.getpass("Azure key: ")
    if not r:
        r = input("Azure region (the 'Location/Region' on the same page, for example eastus): ")
    k, r = (k or "").strip(), (r or "").strip().lower().replace(" ", "")
    if len(k) < 20 or not r:
        sys.exit("That doesn't look like an Azure key and region. Try again.")
    print("Using Azure key %s...%s in %s\n" % (k[:4], k[-4:], r))
    return k, r


def tts_azure(text, lang, az, mood="say"):
    key, region = az
    t = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    ssml = ('<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="%s">'
            '<voice name="%s"><mstts:express-as style="%s"><prosody rate="-10%%">%s</prosody></mstts:express-as></voice></speak>') % (
        "zh-CN" if lang == "zh" else "en-US", AZURE_VOICE[lang], AZURE_STYLE.get((lang, mood), "friendly"), t)
    last = None
    for attempt in range(1, RETRIES + 1):
        try:
            req = urllib.request.Request("https://%s.tts.speech.microsoft.com/cognitiveservices/v1" % region, data=ssml.encode("utf-8"),
                                         headers={"Ocp-Apim-Subscription-Key": key, "Content-Type": "application/ssml+xml",
                                                  "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3", "User-Agent": "voice_games"})
            with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            msg = e.read().decode("utf-8", "ignore")
            if e.code in (401, 403):
                sys.exit("Azure said the key or region is wrong (%d). Check Key 1 and the region on the resource's page." % e.code)
            if 400 <= e.code < 500 and e.code != 429:
                sys.exit("Azure error " + str(e.code) + ": " + msg)
            last = "HTTP %d" % e.code
        except Exception as e:
            last = str(e)
        print("      (retry %d/%d: %s)" % (attempt, RETRIES, last))
        time.sleep(3 * attempt)
    raise RuntimeError(str(last))


def tts_edge(text, lang):
    import asyncio
    try:
        import edge_tts
    except ImportError:
        sys.exit("The free Edge voices need edge-tts: run  pip3 install edge-tts  and try again.")
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy") or None

    async def go():
        out = b""
        async for c in edge_tts.Communicate(text, AZURE_VOICE[lang], rate="-10%", proxy=proxy).stream():
            if c["type"] == "audio":
                out += c["data"]
        return out
    last = None
    for attempt in range(1, RETRIES + 1):
        try:
            mp3 = asyncio.run(go())
            if mp3:
                return mp3
            last = "empty clip"
        except Exception as e:
            last = str(e)
        print("      (retry %d/%d: %s)" % (attempt, RETRIES, last))
        time.sleep(3 * attempt)
    raise RuntimeError(str(last))


def tts(text, lang, key, mood="say", voice=None):
    data = json.dumps({"model": MODEL, "voice": voice or VOICE, "input": text, "response_format": "mp3",
                       "instructions": INSTR.get((lang, mood), INSTR[(lang, "say")])}).encode("utf-8")
    last = None
    for attempt in range(1, RETRIES + 1):
        try:
            req = urllib.request.Request("https://api.openai.com/v1/audio/speech", data=data,
                                         headers={"Authorization": "Bearer " + key, "Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            msg = e.read().decode("utf-8", "ignore")
            if 400 <= e.code < 500 and e.code != 429:
                sys.exit("OpenAI error " + str(e.code) + ": " + msg)
            last = "HTTP %d" % e.code
        except Exception as e:
            last = str(e)
        print("      (retry %d/%d: %s)" % (attempt, RETRIES, last))
        time.sleep(3 * attempt)
    raise RuntimeError(str(last))


def seconds(mp3):
    # the clip's length: ffprobe when it is there, else from its size (OpenAI's clips are 128 kbit/s)
    fp = shutil.which("ffprobe")
    if fp:
        with tempfile.TemporaryDirectory() as d:
            a = os.path.join(d, "a.mp3")
            open(a, "wb").write(mp3)
            try:
                return float(subprocess.check_output([fp, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a]).decode().strip())
            except Exception:
                pass
    return seconds_by_size(mp3)


def seconds_by_size(mp3):
    # OpenAI sends 24 kHz mono mp3 at 128 kbit/s: 16000 bytes a second
    return len(mp3) / 16000.0


sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "tools"))
from trim_voice import trim  # cuts long silences before, between and after the sentences


def silent(mp3):
    # now and then the voice comes back empty (a short clip with no sound): with ffmpeg it is caught and recorded again
    ff = shutil.which("ffmpeg")
    if not ff:
        return False
    with tempfile.TemporaryDirectory() as d:
        a = os.path.join(d, "a.mp3")
        open(a, "wb").write(mp3)
        out = subprocess.run([ff, "-i", a, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    for line in out.splitlines():
        if "max_volume:" in line:
            try:
                return float(line.split("max_volume:")[1].split()[0]) < -30
            except ValueError:
                return False
    return True


def smaller(mp3):
    # 128 kbit/s is far more than a voice needs: with ffmpeg on the Mac the clip is stored at 40 kbit/s (a third of the size).
    # Without ffmpeg it is kept as it is (Claude makes it smaller when it reads the pushed clips).
    ff = shutil.which("ffmpeg")
    if not ff:
        return mp3
    with tempfile.TemporaryDirectory() as d:
        a, b = os.path.join(d, "a.mp3"), os.path.join(d, "b.mp3")
        open(a, "wb").write(mp3)
        # long silences before, between and after the sentences are cut too (see tools/trim_voice.py)
        if trim(a, b) and os.path.getsize(b) > 600:
            return open(b, "rb").read()
    return mp3


def odd(text, lang, mp3):
    # about 13 English characters, or 4 Chinese characters, a second when read slowly; far off means the clip went wrong
    want = len(text) / (13.0 if lang == "en" else 4.0)
    got = seconds(mp3)
    return got > want * 3 + 2 or got < want / 4


def manifest(vdir, game):
    # The clips are in tools/voice_clips/<game>/ (not on the site: the host takes at most 20,000 files per deploy; and not
    # on main: see need_clips). After a recording, commit the new clips to the branch voice-clips-archive.
    # The site gets one file per game, voice/<game>.pack.mp3 (the clips one after the other), and voice/<game>.js says
    # where each clip is in it: files[key] = [start byte, length]. The game fetches only the bytes of the clip it says.
    files = sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(CLIPS, game, "*.mp3")))
    # v changes whenever any clip changes; the game adds it to the pack's address and to the list's own address, so
    # browsers (the site tells them to keep files for a year) fetch the new recordings instead of playing old ones
    h = hashlib.md5(b"pack2")   # the packed form: a new v from the earlier lists
    # pieces of at most 9 MB (hosts limit the size of one file): files[key] = [start, length, piece] in voice/<game>.pack<piece>.mp3
    packs, cur, where = [], [], []
    off = 0
    for f in files:
        h.update(f.encode())
        with open(os.path.join(CLIPS, game, f + ".mp3"), "rb") as fh:
            b = fh.read()
        h.update(b)
        if off and off + len(b) > 9 * 1024 * 1024:
            packs.append(b"".join(cur)); cur, off = [], 0
        cur.append(b)
        where.append('"%s":[%d,%d,%d]' % (f, off, len(b), len(packs)))
        off += len(b)
    if cur:
        packs.append(b"".join(cur))
    v = h.hexdigest()[:8]
    for f in glob.glob(os.path.join(vdir, game + ".pack*.mp3")):
        os.remove(f)
    for i, b in enumerate(packs):
        with open(os.path.join(vdir, "%s.pack%d.mp3" % (game, i)), "wb") as fh:
            fh.write(b)
    old = os.path.join(vdir, game)
    if os.path.isdir(old):
        for f in glob.glob(os.path.join(old, "*.mp3")):
            os.remove(f)
        try:
            os.rmdir(old)
        except OSError:
            pass
    body = ('/* Recorded voice clips of %s, written by voice_games.py (do not edit by hand): files[key] = [start, length, n] in voice/%s.pack<n>.mp3 */\n'
            'window.GAME_VOICE={dir:"%s",v:"%s",pack:"%s.pack",files:{%s}};\n') % (game, game, game, v, game, ",".join(where))
    with open(os.path.join(vdir, game + ".js"), "w", encoding="utf-8") as fh:
        fh.write(body)
    pat = re.compile(r'(voice/%s\.js)(\?v=[0-9A-Za-z]*)?"' % re.escape(game))
    for page in glob.glob(os.path.join(os.path.dirname(vdir), "*.html")):
        with open(page, encoding="utf-8") as fh:
            html = fh.read()
        new = pat.sub(r'\1?v=%s"' % v, html)
        if new != html:
            with open(page, "w", encoding="utf-8") as fh:
                fh.write(new)
    return len(files)


def need_clips(vdir, game):
    # The clips are not on main (the site's build machine has a small disk): they are in the branch voice-clips-archive.
    # Without them every sentence would be recorded (and paid for) again, and the game's packs would be replaced: stop instead.
    js = os.path.join(vdir, game + ".js")
    if not os.path.exists(js):
        return   # a new game: nothing has been recorded yet
    keys = re.findall(r'"([\w-]+)":\[\d+,\d+,\d+\]', open(js, encoding="utf-8").read())
    gone = [k for k in keys if not os.path.exists(os.path.join(CLIPS, game, k + ".mp3"))]
    if gone:
        sys.exit("%s: %d of %d recorded clips are not in tools/voice_clips. Nothing was recorded. Get them back first:\n"
                 "  git fetch origin voice-clips-archive && git archive FETCH_HEAD tools/voice_clips | tar x" % (game, len(gone), len(keys)))


def try_azure(site):
    # --try: six sample clips (English and Chinese, each mood) from the Fun Park in Azure's voices, to listen to before recording a game
    d = json.load(open(os.path.join(site, "math-game", "voice", "bunny-run.phrases.json"), encoding="utf-8"))
    pick = []
    for mood in ("say", "happy", "kind"):
        p = [x for x in d["phrases"] if x["mood"] == mood][len(pick) * 7 % 5]
        pick += [("en", mood, p["en"]), ("zh", mood, p["zh"])]
    out = os.path.join(os.path.dirname(os.path.abspath(site)), "azure_try")
    os.makedirs(out, exist_ok=True)
    az = get_azure()
    for i, (lang, mood, t) in enumerate(pick, 1):
        print("[%d/6] %s (%s): %s" % (i, lang, mood, t))
        with open(os.path.join(out, "%d_%s_%s.mp3" % (i, lang, mood)), "wb") as fh:
            fh.write(smaller(tts_azure(t, lang, az, mood)))
    print("\nListen to them in this folder: " + out)


def main():
    site = sys.argv[1] if len(sys.argv) > 1 else "site"
    if "--try" in sys.argv:
        return try_azure(site)
    vdir = os.path.join(site, "math-game", "voice")
    lists = sorted(glob.glob(os.path.join(vdir, "*.phrases.json")))
    if "--only" in sys.argv:
        only = sys.argv[sys.argv.index("--only") + 1]
        lists = [f for f in lists if os.path.basename(f) == only + ".phrases.json"]
    if not lists:
        sys.exit("No sentence lists in " + vdir + " (is the path to the site folder right?)")
    todo = []
    moods = {}
    for lf in lists:
        d = json.load(open(lf, encoding="utf-8"))
        game = d["game"]
        need_clips(vdir, game)
        os.makedirs(os.path.join(CLIPS, game), exist_ok=True)
        # the voice and mood each clip was recorded in (voice/<game>.moods.json, "nova/happy"); a clip made with another voice,
        # or whose sentence now asks for another mood, is recorded again
        mf = os.path.join(vdir, game + ".moods.json")
        moods[game] = json.load(open(mf, encoding="utf-8")) if os.path.exists(mf) else {}
        seen = set()
        for p in d["phrases"]:
            mood = p.get("mood", "say")
            for lang, k, t in (("en", p["ken"], p["en"]), ("zh", p["kzh"], p["zh"])):
                if not t or k in seen:
                    continue
                seen.add(k)
                have = os.path.exists(os.path.join(CLIPS, game, k + ".mp3"))
                if game in KEEP:
                    if not have:
                        todo.append((game, lang, k, t, mood))
                elif not have or moods[game].get(k, "coral/say") != voice_of(game) + "/" + mood:
                    todo.append((game, lang, k, t, mood))
    print("%d game(s), %d clip(s) to record (new sentences, or a new way to say them).\n" % (len(lists), len(todo)))
    # a key for each service that has something to record
    key = get_key() if any(voice_of(x[0]) not in ("azure", "edge") for x in todo) else None
    az = get_azure() if any(voice_of(x[0]) == "azure" for x in todo) else None
    left_odd = []
    for i, (game, lang, k, t, mood) in enumerate(todo, 1):
        print("[%d/%d] %s %s (%s): %s" % (i, len(todo), game, lang, mood, t))
        mp3 = None
        for n in range(3):
            v = voice_of(game)
            mp3 = tts_edge(t, lang) if v == "edge" else tts_azure(t, lang, az, mood) if v == "azure" else tts(t, lang, key, mood, KEEP.get(game, VOICE))
            if not odd(t, lang, mp3) and not silent(mp3):
                break
            print("      (the clip is %.1f s for %d characters: recording it again)" % (seconds(mp3), len(t)))
        else:
            left_odd.append((game, lang, t))
        with open(os.path.join(CLIPS, game, k + ".mp3"), "wb") as fh:
            fh.write(smaller(mp3))
        moods[game][k] = voice_of(game) + "/" + mood
        with open(os.path.join(vdir, game + ".moods.json"), "w", encoding="utf-8") as fh:
            json.dump(moods[game], fh, indent=0, sort_keys=True)
    for lf in lists:
        d = json.load(open(lf, encoding="utf-8"))
        game = d["game"]
        # clips of sentences the game no longer says are removed (the game was changed)
        keep = set(p["ken"] for p in d["phrases"]) | set(p["kzh"] for p in d["phrases"])
        old = [f for f in glob.glob(os.path.join(CLIPS, game, "*.mp3")) if os.path.basename(f)[:-4] not in keep]
        for f in old:
            os.remove(f)
        print("%s: %d clips listed%s" % (game, manifest(vdir, game), (", %d old ones removed" % len(old)) if old else ""))
    if left_odd:
        print("\nThese still sound odd (too long or too short); listen to them in the game:")
        for g, l, t in left_odd:
            print("  ", g, l, t)
    print("\nDone. Tell Claude it is finished, or upload the site folder as usual.")


if __name__ == "__main__":
    main()
