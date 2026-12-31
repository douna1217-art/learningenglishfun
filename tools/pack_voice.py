#!/usr/bin/env python3
"""Puts all voice files of a level into one file per page (the host allows 20,000 files; a level had 100 to 200).

  python3 tools/pack_voice.py LEVEL-ID ...           pack (after the SITE=1 build and tools/shrink_voice.py)
  python3 tools/pack_voice.py --unpack LEVEL-ID ...  back to single files, exactly as they were
  python3 tools/pack_voice.py --check [LEVEL-ID ...] every packed page: each line of the page is in its pack and starts like an mp3

LEVEL.html takes its lines from audio/LEVEL/, LEVEL-lesson.html too. The big file is audio/LEVEL/games-HASH.mp3 or lesson-HASH.mp3:
the mp3 files one after the other, unchanged. The list of names and lengths stands in the page (window.VOICE_PACK);
site/english/voice-pack.js plays single lines out of it.
"""
import glob, hashlib, json, os, re, sys
ENG = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "site", "english")
VER = "20261231a"
TAG = re.compile(r'<script>window\.VOICE_PACK = (\{.*?\});</script><script src="voice-pack\.js\?v=\w+"></script>\n')


def pages(i):
    return [(k, p) for k, p in (("games", os.path.join(ENG, i + ".html")), ("lesson", os.path.join(ENG, i + "-lesson.html"))) if os.path.exists(p)]


def read(p):
    return open(p, encoding="utf-8", newline="").read()


def write(p, s):
    open(p, "w", encoding="utf-8", newline="").write(s)


def table(s):
    """the lines of a page: [(key, name of the file)]"""
    m = re.search(r'\bAUDIO = (\{"[^\n]*?\});', s)
    if not m:
        return None
    return [(k, u) for k, u in json.loads(m.group(1)).items()]


def pack(i):
    todo, used = [], set()
    for kind, p in pages(i):
        s = read(p)
        if TAG.search(s):
            sys.exit(p + " is packed already (use --unpack first)")
        rows = table(s)
        if not rows:
            sys.exit(p + ": no AUDIO list found; this page writes its addresses in another way")
        names, f, data = [], [], []
        for k, u in rows:  # the list of a page is in the order of its story
            m = re.match(r"audio/%s/([\w.-]+)\.mp3$" % re.escape(i), u)
            if not m:
                sys.exit("%s: %s has the address %s" % (p, k, u))
            if m.group(1) in names:
                continue
            b = open(os.path.join(ENG, u), "rb").read()
            names.append(m.group(1)); f += [m.group(1), len(b)]; data.append(b)
        b = b"".join(data)
        big = "audio/%s/%s-%s.mp3" % (i, kind, hashlib.md5(b).hexdigest()[:8])
        tag = "<script>window.VOICE_PACK = %s;</script><script src=\"voice-pack.js?v=%s\"></script>\n" % (json.dumps({"u": big, "n": len(b), "f": f}, separators=(",", ":")), VER)
        at = s.rfind("<script>", 0, s.index("new Audio()"))
        todo.append((p, s[:at] + tag + s[at:], os.path.join(ENG, big), b)); used.update(names)
    d = os.path.join(ENG, "audio", i)
    rest = sorted(set(n[:-4] for n in os.listdir(d) if n.endswith(".mp3")) - used)
    for p, s, big, b in todo:
        open(big, "wb").write(b); write(p, s)
    for n in used:
        os.remove(os.path.join(d, n + ".mp3"))
    print("%s: %d files -> %d%s" % (i, len(used), len(todo), "; not named by a page, left alone: " + " ".join(rest) if rest else ""))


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


def check(ids):
    bad, n = [], 0
    for p in sorted(glob.glob(os.path.join(ENG, "*.html"))):
        i = re.sub(r"(-lesson)?\.html$", "", os.path.basename(p))
        if ids and i not in ids:
            continue
        s = read(p); m = TAG.search(s)
        if not m:
            continue
        n += 1; P = json.loads(m.group(1)); big = os.path.join(ENG, P["u"])
        if not os.path.exists(big):
            bad.append(p + ": " + P["u"] + " is missing"); continue
        b = open(big, "rb").read(); at, have = 0, set()
        if len(b) != P["n"] or sum(P["f"][1::2]) != P["n"] or hashlib.md5(b).hexdigest()[:8] not in P["u"]:
            bad.append(p + ": the big file is not the one of this page")
        for name, l in zip(P["f"][::2], P["f"][1::2]):
            if not (b[at:at + 3] == b"ID3" or (b[at] == 255 and b[at + 1] >= 224)):
                bad.append("%s: %s does not start like an mp3" % (p, name))
            at += l; have.add("audio/%s/%s.mp3" % (i, name))
        bad += ["%s: the line %s is not in the pack" % (p, k) for k, u in table(s) or [] if u not in have]
    print("\n".join(bad + ["pack_voice: %d packed pages, %d wrong" % (n, len(bad))]))
    sys.exit(1 if bad else 0)


a = sys.argv[1:]
if a and a[0] == "--check":
    check(a[1:])
elif a and a[0] == "--unpack":
    [unpack(i) for i in a[1:]]
elif a:
    [pack(i) for i in a]
else:
    sys.exit(__doc__)
