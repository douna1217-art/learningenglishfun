#!/usr/bin/env python3
"""The English levels share their drawing code: pieces of program that stand in two or more pages are kept once.

Every level page (site/english/*.html) is written by its build.py as one whole page, with all characters and scenes in it.
This tool takes the pieces that several pages have in common into site/english/code/*.js and leaves a line /*@FILE:FROM-TO*/
in the page. When the page opens, a few lines put the program together again, character for character the same, and run it
at the same moment as before. Nothing else changes.

  python3 tools/share_code.py --all             share everything anew (all pages, new files in code/)
  python3 tools/share_code.py LEVEL-ID ...      share a new or rebuilt level with the files that are there (last step, after pack_voice.py)
  python3 tools/share_code.py --undo [LEVEL-ID ...]   the whole pages again, byte for byte
  python3 tools/share_code.py --clean           remove the files no page uses. Only when the new pages have been live for some days:
                                                a page somebody still has open, or a browser has kept, needs the old files
  python3 tools/share_code.py --check           do all pages come out, does every file exist, which are left over?

To build or pack a level again: --undo LEVEL-ID first, then build.py, shrink_voice.py, pack_voice.py, and this tool last.
"""
import collections, glob, hashlib, heapq, json, os, re, sys

ENG = os.path.join(os.environ.get("SITE_DIR") or os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "site"), "english")
CODE = os.path.join(ENG, "code")
STAY = "function say(key, cb) {"  # tools/voice_tap_check.js looks for this line in the page
LEAST = 60       # shorter pieces stay in the page
SMALL = 150000   # a page with a program smaller than this stays whole: it would only get slower (the oldest Grade 3 levels)
REQUEST = 40000  # one more file for a page is worth as much as this many bytes
CUT = re.compile(r"(?m)^(?=  (?:  )?(?:function|var) )")
MARK = re.compile(r"/\*@([0-9a-f]{8}):(\d+)-(\d+)\*/")
SHARED = re.compile(r'(?:<link rel="preload" as="script" href="code/[0-9a-f]{8}\.js">)*<script type="text/plain" id="program">(.*?)</script><script>/\* share_code \*/.*?</script>', re.S)
RUN = r"""/* share_code */
(function () {
  var C = window.CODE = window.CODE || {}, own = document.getElementById("program").textContent, need = [], done = false, last = Date.now(), round = 0;
  own.replace(/\/\*@([0-9a-f]{8}):/g, function (m, f) { if (need.indexOf(f) < 0) need.push(f); });
  function look() {
    if (done || need.some(function (f) { return !C[f]; })) return;
    done = true; var s = document.createElement("script");
    s.text = own.replace(/\/\*@([0-9a-f]{8}):(\d+)-(\d+)\*\//g, function (m, f, a, z) { return C[f].slice(+a, +z + 1).join(""); });
    document.body.appendChild(s);
  }
  function give() { // it did not work: the child can try again
    if (done || document.getElementById("codeAgain")) return;
    var b = document.createElement("button"); b.id = "codeAgain"; b.type = "button"; b.innerHTML = "Tap to try again<br><small>\u7f51\u7edc\u4e0d\u597d\uff0c\u70b9\u8fd9\u91cc\u518d\u8bd5\u4e00\u6b21</small>";
    b.style.cssText = "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:99999;padding:22px 34px;border:4px solid #1B2440;border-radius:24px;background:#FFD23F;color:#1B2440;font:bold 24px sans-serif;line-height:1.4";
    b.onclick = function () { location.reload(); }; document.body.appendChild(b);
  }
  function get(f, n) { // n: which try. A file that failed is asked for again
    var t = document.createElement("script");
    t.onload = function () { last = Date.now(); look(); };
    t.onerror = function () { if (n < 4) setTimeout(function () { get(f, n + 1); }, 400 * n); else give(); };
    t.src = "code/" + f + ".js" + (n > 1 ? "?again=" + n : ""); document.head.appendChild(t);
  }
  need.forEach(function (f) { get(f, 1); });
  var iv = setInterval(function () {
    look(); var b = document.getElementById("codeAgain");
    if (done) { clearInterval(iv); if (b) b.parentNode.removeChild(b); return; }
    if (Date.now() - last < 12000) return;
    last = Date.now(); round++; // nothing came for 12 seconds: ask for the missing files again
    if (round > 1) give();
    if (round < 4) need.forEach(function (f) { if (!C[f]) get(f, 10 + round); });
  }, 1000);
})();
"""


def read(p):
    return open(p, encoding="utf-8", newline="").read()


def write(p, s):
    with open(p, "w", encoding="utf-8", newline="") as f:
        f.write(s)


def pages(ids=None):
    return [p for p in sorted(glob.glob(os.path.join(ENG, "*.html"))) if ids is None or re.sub(r"(-lesson)?\.html$", "", os.path.basename(p)) in ids]


def program(s):
    """the big script of a whole page"""
    ms = [m for m in re.finditer(r"<script>(.*?)</script>", s, re.S) if not m.group(1).startswith(("window.VOICE_PACK", "/* voice-pack */", "/* share_code */"))]
    return max(ms, key=lambda m: len(m.group(1)))


def files():
    """all pieces that are in code/ now: {file: [pieces]}"""
    F = {}
    for p in sorted(glob.glob(os.path.join(CODE, "*.js"))):
        t = read(p)
        try:
            F[os.path.basename(p)[:-3]] = json.loads(t[t.index("] = [") + 4:].rstrip().rstrip(";"))
        except ValueError:
            sys.exit("code/%s is damaged: get it back with git" % os.path.basename(p))
    return F


def whole(s, F):
    m = SHARED.search(s)
    if not m:
        return s
    for x in MARK.finditer(m.group(1)):
        if int(x.group(3)) >= len(F.get(x.group(1), [])):
            sys.exit("code/%s.js is missing or too short: get it back with git" % x.group(1))
    return s[:m.start()] + "<script>" + MARK.sub(lambda x: "".join(F[x.group(1)][int(x.group(2)):int(x.group(3)) + 1]), m.group(1)) + "</script>" + s[m.end():]


def shared(s, W):
    """W: {piece: (file, number)}"""
    m = program(s); out = []; used = []; run = None
    if len(m.group(1)) < SMALL:
        return s

    def close():
        if run:
            out.append("/*@%s:%d-%d*/" % tuple(run))
    assert not MARK.search(m.group(1))
    for u in CUT.split(m.group(1)):
        w = None if STAY in u else W.get(u)
        if w and run and run[0] == w[0] and run[2] + 1 == w[1]:
            run[2] += 1
            continue
        close(); run = [w[0], w[1], w[1]] if w else None
        if w and w[0] not in used:
            used.append(w[0])
        if not w:
            out.append(u)
    close()
    if not used:
        return s
    return s[:m.start()] + "".join('<link rel="preload" as="script" href="code/%s.js">' % f for f in used) + '<script type="text/plain" id="program">' + "".join(out) + "</script><script>" + RUN + "</script>" + s[m.end():]


def group(S):
    """S: {pages as bits: bytes}. Pieces used by nearly the same pages go into one file; returns lists of page sets"""
    n = lambda x: bin(x).count("1")
    cost = lambda k, v: n(k) * (v + REQUEST)
    gain = lambda a, b: cost(a[0], a[1]) + cost(b[0], b[1]) - cost(a[0] | b[0], a[1] + b[1])
    live = {i: (k, v, [k]) for i, (k, v) in enumerate(sorted(S.items()))}
    h = [(-gain(live[i], live[j]), i, j) for i in live for j in live if j > i and gain(live[i], live[j]) > 0]
    heapq.heapify(h); nx = len(live)
    while h:
        _, i, j = heapq.heappop(h)
        if i in live and j in live:
            a, b = live.pop(i), live.pop(j); m = (a[0] | b[0], a[1] + b[1], a[2] + b[2])
            for k in live:
                w = gain(m, live[k])
                if w > 0:
                    heapq.heappush(h, (-w, k, nx))
            live[nx] = m; nx += 1
    return [x[2] for x in live.values()]


def everything():
    F = files(); T = {p: whole(read(p), F) for p in pages()}
    order, use = [], collections.defaultdict(int)
    for i, p in enumerate(T):
        for u in CUT.split(program(T[p]).group(1)) if len(program(T[p]).group(1)) >= SMALL else ():
            if u not in use:
                order.append(u)
            use[u] |= 1 << i
    S = collections.defaultdict(int); keep = [u for u in order if use[u] & (use[u] - 1) and len(u) >= LEAST and STAY not in u]
    for u in keep:
        S[use[u]] += len(u.encode())
    W = {}; new = {}
    for sets in group(S):
        sets = set(sets); us = [u for u in keep if use[u] in sets]
        body = json.dumps(us, ensure_ascii=False, separators=(",\n", ":")).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
        f = hashlib.sha1(body.encode()).hexdigest()[:8]; new[f] = body
        W.update((u, (f, i)) for i, u in enumerate(us))
    out = {p: shared(s, W) for p, s in T.items()}
    L = {f: json.loads(b) for f, b in new.items()}
    for p in T:
        assert whole(out[p], L) == T[p], p
    os.makedirs(CODE, exist_ok=True)
    for f, b in new.items():
        write(os.path.join(CODE, f + ".js"), '(window.CODE = window.CODE || {})["%s"] = %s;\n' % (f, b))
    for p in out:
        write(p, out[p])
    a, b = sum(len(s.encode()) for s in T.values()), sum(len(s.encode()) for s in out.values()) + sum(len(x.encode()) for x in new.values())
    print("%d pages, %d files in code/: %.1f MB -> %.1f MB" % (len(T), len(new), a / 1e6, b / 1e6))


def clean():
    used = {x.group(1) for p in pages() for x in MARK.finditer(read(p))}; n = 0
    for f in glob.glob(os.path.join(CODE, "*.js")):
        if os.path.basename(f)[:-3] not in used:
            os.remove(f); n += 1
    print("%d old files removed" % n)


def some(ids):
    F = files(); W = {u: (f, i) for f in F for i, u in enumerate(F[f])}
    for i in ids:
        ps = pages([i])
        if not ps:
            sys.exit("no page of the level " + i)
        for p in ps:
            s = whole(read(p), F); t = shared(s, W)
            assert whole(t, F) == s
            write(p, t)
            print("%s: %d -> %d KB" % (os.path.basename(p), len(s.encode()) // 1000, len(t.encode()) // 1000))


def undo(ids):
    F = files(); n = 0
    for p in pages(ids or None):
        s = read(p); t = whole(s, F)
        if s != t:
            write(p, t); n += 1
    print("%d whole pages again" % n)


def check():
    F = files(); bad, seen, n = [], set(), 0
    for f in F:
        t = read(os.path.join(CODE, f + ".js"))
        if hashlib.sha1(t[t.index("] = [") + 4:].rstrip().rstrip(";").encode()).hexdigest()[:8] != f:
            bad.append(f + ".js: changed by hand")
    for p in pages():
        s = read(p); m = SHARED.search(s); b = os.path.basename(p)
        if not m and len(program(s).group(1)) < SMALL:
            continue
        if not m:
            bad.append(b + ": not shared yet (python3 tools/share_code.py %s)" % re.sub(r"(-lesson)?\.html$", "", b)); continue
        n += 1
        if "<script>" + RUN + "</script>" not in s:
            bad.append(b + ": an old program")
        fs = {x.group(1) for x in MARK.finditer(m.group(1))}; seen |= fs
        if fs != set(re.findall(r'<link rel="preload" as="script" href="code/([0-9a-f]{8})\.js">', s)):
            bad.append(b + ": files named and files used differ")
        bad += ["%s: %s-%s of %s.js is missing" % (b, x.group(2), x.group(3), x.group(1)) for x in MARK.finditer(m.group(1)) if int(x.group(3)) >= len(F.get(x.group(1), []))]
    print("\n".join(bad + ["share_code: %d pages, %d files (%d from before), %d wrong" % (n, len(F), len(set(F) - seen), len(bad))]))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    a = sys.argv[1:]
    if a == ["--all"]:
        everything()
    elif a == ["--check"]:
        check()
    elif a == ["--clean"]:
        clean()
    elif a and a[0] == "--undo":
        undo(a[1:])
    elif a and not a[0].startswith("-"):
        some(a)
    else:
        sys.exit(__doc__)
