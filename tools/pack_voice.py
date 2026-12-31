#!/usr/bin/env python3
"""Puts all voice files of a level into one file per page (the host allows 20,000 files; a level had 100 to 200).

  python3 tools/pack_voice.py LEVEL-ID ...           pack (after the SITE=1 build and tools/shrink_voice.py)
  python3 tools/pack_voice.py --unpack LEVEL-ID ...  back to single files, exactly as they were
  python3 tools/pack_voice.py --refresh             the packed pages get the present voice-pack.js
  python3 tools/pack_voice.py --check [LEVEL-ID ...] every packed page: each line of the page is in its pack and starts like an mp3

LEVEL.html takes its lines from audio/LEVEL/, LEVEL-lesson.html too. The big file is audio/LEVEL/games-HASH.mp3 or lesson-HASH.mp3:
the mp3 files one after the other, unchanged. The list of names and lengths (window.VOICE_PACK) and the small program that
plays single lines out of the big file (tools/english_level_kit/voice-pack.js) stand in the page itself.
Songs and other files over 90 KB stay single: a normal player starts them while they still load.
A level that is built again (build.py with SITE=1) is unpacked then: run shrink_voice.py and this tool again.
To build only one of its two pages again: --unpack LEVEL-ID first.
"""
import glob, hashlib, json, os, re, sys
ENG = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "site", "english")
KIT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "english_level_kit", "voice-pack.js")
BIG = 90000
TAG = re.compile(r'<script>window\.VOICE_PACK = (\{.*?\});</script><script>/\* voice-pack \*/.*?</script>\n', re.S)
PACKED = re.compile(r"(games|lesson)-[0-9a-f]{8}\.mp3$")


def tag(P):
    k = read(KIT)
    assert "</script" not in k
    return "<script>window.VOICE_PACK = %s;</script><script>/* voice-pack */\n%s</script>\n" % (json.dumps(P, separators=(",", ":")), k)


def pages(i):
    return [(k, p) for k, p in (("games", os.path.join(ENG, i + ".html")), ("lesson", os.path.join(ENG, i + "-lesson.html"))) if os.path.exists(p)]


def read(p):
    return open(p, encoding="utf-8", newline="").read()


def write(p, s):
    open(p, "w", encoding="utf-8", newline="").write(s)


def table(s, i, folder=None):
    """the addresses of a page's lines, in the order of its story. Three ways to write them: a list AUDIO, a list AU0, or AUDIO_DIR + name"""
    m = re.search(r'\bAUDIO = (\{"[^\n]*?\});', s)
    if m:
        return list(json.loads(m.group(1)).values())
    m = re.search(r'\bAU0 = (\["[^\n\]]*\])', s)
    if m:
        return json.loads(m.group(1))
    m = re.search(r'\bAUDIO_DIR = "(audio/%s/)(L-)?";' % re.escape(i), s)
    if m and folder is not None:
        return [m.group(1) + n for n in folder if n.startswith("L-") == bool(m.group(2))]
    return None


def natural(n):
    return [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", n)]


def pack(i):
    todo, used, d = [], set(), os.path.join(ENG, "audio", i)
    folder = sorted((n for n in os.listdir(d) if n.endswith(".mp3") and not PACKED.match(n)), key=natural)
    for kind, p in pages(i):
        s = read(p)
        if '<script type="text/plain" id="program">' in s:
            sys.exit(p + " shares its code: python3 tools/share_code.py --undo %s first, and share it again after packing" % i)
        if TAG.search(s):
            sys.exit(p + " is packed already (use --unpack first)")
        rows = table(s, i, folder)
        if not rows:
            sys.exit(p + ": no list of lines found; this page writes its addresses in another way")
        names, f, data = [], [], []
        for u in rows:
            m = re.match(r"audio/%s/([\w.-]+)\.mp3$" % re.escape(i), u)
            if not m:
                sys.exit("%s: strange address %s" % (p, u))
            if m.group(1) in names:
                continue
            b = open(os.path.join(ENG, u), "rb").read()
            if len(b) > BIG:
                continue
            names.append(m.group(1)); f += [m.group(1), len(b)]; data.append(b)
        b = b"".join(data)
        big = "audio/%s/%s-%s.mp3" % (i, kind, hashlib.md5(b).hexdigest()[:8])
        at = s.rfind("<script>", 0, s.index("new Audio()"))
        todo.append((p, s[:at] + tag({"u": big, "n": len(b), "f": f, "s": [n for n in map(lambda u: u.split("/")[-1][:-4], rows) if n not in names]}) + s[at:], os.path.join(ENG, big), b)); used.update(names)
    for n in os.listdir(d):  # packs of an earlier build
        if PACKED.match(n):
            os.remove(os.path.join(d, n))
    for p, s, big, b in todo:
        open(big, "wb").write(b); write(p, s)
    for n in used:
        os.remove(os.path.join(d, n + ".mp3"))
    rest = [n[:-4] for n in folder if n[:-4] not in used]
    print("%s: %d files -> %d%s" % (i, len(used), len(todo), "; single: " + " ".join(rest) if rest else ""))


def unpack(i):
    for kind, p in pages(i):
        s = read(p); m = TAG.search(s)
        if not m:
            continue
        P = json.loads(m.group(1)); big = os.path.join(ENG, P["u"]); b = open(big, "rb").read(); at = 0
        for n, l in zip(P["f"][::2], P["f"][1::2]):
            open(os.path.join(os.path.dirname(big), n + ".mp3"), "wb").write(b[at:at + l]); at += l
        write(p, s[:m.start()] + s[m.end():]); os.remove(big)
        print("%s: %d single files again" % (os.path.basename(p), len(P["f"]) // 2))


def singles(p, s, P):
    """the lines of a packed page that are files of their own"""
    d = os.path.join(ENG, os.path.dirname(P["u"])); i = os.path.basename(d)
    folder = [n for n in os.listdir(d) if n.endswith(".mp3") and not PACKED.match(n)]
    return sorted({u.split("/")[-1][:-4] for u in table(s, i, folder) or []} - set(P["f"][::2]))


def refresh():
    n = 0
    for p in sorted(glob.glob(os.path.join(ENG, "*.html"))):
        s = read(p); m = TAG.search(s)
        if m:
            P = json.loads(m.group(1)); P.setdefault("s", singles(p, s, P))
            t = s[:m.start()] + tag(P) + s[m.end():]; n += t != s
            if t != s:
                write(p, t)
    print("%d pages changed" % n)


def check(ids):
    bad, n, seen = [], 0, set()
    for p in sorted(glob.glob(os.path.join(ENG, "*.html"))):
        i = re.sub(r"(-lesson)?\.html$", "", os.path.basename(p))
        if ids and i not in ids:
            continue
        s = read(p); m = TAG.search(s)
        if not m:
            if glob.glob(os.path.join(ENG, "audio", i, "*.mp3")):
                bad.append(p + ": not packed yet (python3 tools/pack_voice.py %s)" % i)
            continue
        n += 1; P = json.loads(m.group(1)); big = os.path.join(ENG, P["u"]); seen.add(big)
        if m.group(0) != tag(P):
            bad.append(p + ": an old voice-pack.js (run --refresh)")
        if not os.path.exists(big):
            bad.append(p + ": " + P["u"] + " is missing"); continue
        b = open(big, "rb").read(); at, have = 0, set()
        if len(b) != P["n"] or sum(P["f"][1::2]) != P["n"] or hashlib.md5(b).hexdigest()[:8] not in P["u"]:
            bad.append(p + ": the big file is not the one of this page")
        for name, l in zip(P["f"][::2], P["f"][1::2]):
            if not (b[at:at + 3] == b"ID3" or (b[at] == 255 and b[at + 1] >= 224)):
                bad.append("%s: %s does not start like an mp3" % (p, name))
            at += l; have.add("audio/%s/%s.mp3" % (i, name))
        bad += ["%s: %s.mp3 is missing" % (p, x) for x in P.get("s", []) if not os.path.exists(os.path.join(os.path.dirname(big), x + ".mp3"))]
        bad += ["%s: %s is not in the pack and not a file" % (p, u) for u in table(s, i) or [] if u not in have and not os.path.exists(os.path.join(ENG, u))]
    if not ids:
        bad += [f + ": a pack that no page uses" for f in glob.glob(os.path.join(ENG, "audio", "*", "*.mp3")) if PACKED.match(os.path.basename(f)) and f not in seen]
    print("\n".join(bad + ["pack_voice: %d packed pages, %d wrong" % (n, len(bad))]))
    sys.exit(1 if bad else 0)


a = sys.argv[1:]
if a and a[0] == "--check":
    check(a[1:])
elif a and a[0] == "--refresh":
    refresh()
elif a and a[0] == "--unpack":
    [unpack(i) for i in a[1:]]
elif a:
    [pack(i) for i in a]
else:
    sys.exit(__doc__)
