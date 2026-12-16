#!/usr/bin/env python3
"""Build and register new Math shelf books (site/books/math-stories) from a batch data file.
Other shelves with the same book page (Computer Science: site/books/cs) work too: the batch sets
SHELF = "cs", MODULE = "CS & AI" and UNIT_VAR = "CS_UNIT" (each book then has unit=<number>), and
its books need no game.

The math books share one page template (only the book's data differs), so a new book is an
existing book of the same grade with its data swapped: the title, the 7 pages (text and a
drawn SVG picture each, plus a cover picture), the 11 quiz questions and the words the
reader highlights. The new book has NO audio blocks (window.RV_AUDIO ...): voice_all.py
voices every book that has none, in the Math shelf's voice (alloy), and reading works with
the browser voice until then.

Batch file (tools/batches/math_*.py) defines

    TEMPLATE = "counting-to-ten"            # a book of the same grade
    GRADE, BAND = "Kindergarten", "Early Reader"
    MINUTES = "6 min"                       # optional, as on the grade's other books
    BOOKS = {"<slug>": dict(title=..., subtitle=..., game="<game id>", after="<slug of an
             existing book it is shelved after>", focus=[words to highlight],
             pages=[7 page texts], art=[8 SVG strings, cover first],
             comprehension=[5 Q], grammar=[3 Q], vocabulary=[3 Q])}

using Q / T / LOOK / LAST from k1_storybook (the right choice first; answer positions are
spread by quiz_balance). Page text and voiced teach text must not hold parentheses,
ellipses, colons or dashes (the voice reads them badly).

Usage:
  python3 tools/math_book.py check    tools/batches/math_k_batch_1.py
  python3 tools/math_book.py build    tools/batches/math_k_batch_1.py [--force]
  python3 tools/math_book.py register tools/batches/math_k_batch_1.py
"""
import importlib.util
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
SHELF = "math-stories"
DIR = os.path.join(ROOT, "site", "books", SHELF)
INDEX = os.path.join(ROOT, "site", "index.html")
sys.path.insert(0, HERE)


# ---------------------------------------------------------------- drawing helpers (700 x 520, the shelf's flat style)
def svg(*parts, bg="#eef8de", ground=None):
    g = ground or bg
    # Same 700 x 520 picture as every book on the shelf. The reader shows it in a 16:9 box (object-fit cover), which hides
    # about 63px at the top and the bottom, so the drawing (laid out on y 20..505) is scaled by 0.8 into the band that stays
    # visible (y 66..454); the background still fills the whole picture.
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 520"><rect width="700" height="520" fill="%s"/>'
            '<rect y="354" width="700" height="166" fill="%s"/><g transform="translate(70,50) scale(0.8)">' % (bg, g)) + "".join(parts) + "</g></svg>"


def kid(x, y, shirt="#e8823a", hair="#5b3a1e", skin="#f6c99a", s=1.0, pants="#3d5a86", long_hair=False):
    h = ('<path d="M-20,-46 q0,-26 20,-26 q20,0 20,26 l0,18 l-6,0 l0,-18 q-14,-10 -28,0 l0,18 l-6,0z" fill="%s"/>' % hair
         if long_hair else '<path d="M-14,-52 q14,-16 28,0" fill="%s"/>' % hair)
    return ('<g transform="translate(%d,%d) scale(%s)"><circle cx="0" cy="-46" r="20" fill="%s"/>%s'
            '<circle cx="-7" cy="-47" r="2.2" fill="#2c2933"/><circle cx="7" cy="-47" r="2.2" fill="#2c2933"/>'
            '<path d="M-6,-38 q6,5 12,0" fill="none" stroke="#2c2933" stroke-width="2" stroke-linecap="round"/>'
            '<rect x="-16" y="-26" width="32" height="40" rx="10" fill="%s"/>'
            '<rect x="-12" y="12" width="10" height="26" rx="5" fill="%s"/><rect x="2" y="12" width="10" height="26" rx="5" fill="%s"/></g>'
            % (x, y, s, skin, h, shirt, pants, pants))


def adult(x, y, shirt="#4f8a8b", hair="#2c2933", skin="#e0a878", long_hair=False):
    return kid(x, y, shirt=shirt, hair=hair, skin=skin, s=1.35, pants="#5a4a3a", long_hair=long_hair)


def text(x, y, t, size=26, fill="#c0392b", anchor="middle", weight=800):
    t = t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return '<text x="%d" y="%d" font-family="Arial" font-size="%d" fill="%s" text-anchor="%s" font-weight="%d">%s</text>' % (
        x, y, size, fill, anchor, weight, t)


def circle(x, y, r, fill, stroke="#5a4a3a", sw=2.5):
    return '<circle cx="%d" cy="%d" r="%d" fill="%s" stroke="%s" stroke-width="%s"/>' % (x, y, r, fill, stroke, sw)


def rect(x, y, w, h, fill, stroke="#5a4a3a", sw=2.5, rx=6):
    return '<rect x="%d" y="%d" width="%d" height="%d" rx="%d" fill="%s" stroke="%s" stroke-width="%s"/>' % (x, y, w, h, rx, fill, stroke, sw)


def poly(points, fill, stroke="#5a4a3a", sw=3):
    return '<polygon points="%s" fill="%s" stroke="%s" stroke-width="%s" stroke-linejoin="round"/>' % (
        " ".join("%d,%d" % p for p in points), fill, stroke, sw)


def line(x1, y1, x2, y2, stroke="#5a4a3a", sw=4):
    return '<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="%s" stroke-linecap="round"/>' % (x1, y1, x2, y2, stroke, sw)


def row(n, x0, y, gap, f):
    """f(x, y) for n things in a row"""
    return "".join(f(x0 + i * gap, y) for i in range(n))


def ring(n, cx, cy, r, f):
    import math
    return "".join(f(int(cx + r * math.cos(2 * math.pi * i / n - math.pi / 2)), int(cy + r * math.sin(2 * math.pi * i / n - math.pi / 2))) for i in range(n))


# ---------------------------------------------------------------- build
def load(path):
    spec = importlib.util.spec_from_file_location("batch", path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def json_span(html, name):
    i = html.find(name)
    assert i >= 0, name
    i += len(name)
    _, n = json.JSONDecoder().raw_decode(html[i:])
    return i, i + n


def quizzes_for(slug, b):
    import copy
    from quiz_balance import rebalance_quizzes
    q = {k: copy.deepcopy(b[k]) for k in ("comprehension", "grammar", "vocabulary")}
    rebalance_quizzes(q, seed=sum(map(ord, slug)))
    return q


STOP = set("the and was were did had she her his for that this with you are not they them then there what how".split())


def content_words(t):
    return set(w for w in re.findall(r"[a-z0-9]+", t.lower()) if len(w) > 2 and w not in STOP)


VOICE_BAD = re.compile(r"[()…:–—]|\.\.\.| - ")


def check(m):
    from k1_storybook import length_problems
    probs = []
    have = {os.path.splitext(f)[0] for f in os.listdir(DIR) if f.endswith(".html")}
    for slug, b in m.BOOKS.items():
        if len(b["pages"]) != 7 or len(b["art"]) != 8:
            probs.append((slug, "needs 7 pages and 8 pictures"))
        if [len(b[k]) for k in ("comprehension", "grammar", "vocabulary")] != [5, 3, 3]:
            probs.append((slug, "needs 5 + 3 + 3 questions"))
        for i, t in enumerate([b["title"] + ". " + b["subtitle"] + "."] + b["pages"]):
            if VOICE_BAD.search(t):
                probs.append((slug, "page %d has a character the voice reads badly: %r" % (i, t)))
        for it in b["grammar"]:
            en = re.sub(r"<span class='cn'>.*", "", it.get("teach", ""))
            if VOICE_BAD.search(re.sub(r"<[^>]+>", "", en)):
                probs.append((slug, "teach text has a character the voice reads badly: %r" % en))
        story = " ".join(b["pages"]).lower()
        for w in b["focus"]:
            if not re.search(r"\b%s\b" % re.escape(w.lower()), story):
                probs.append((slug, "focus word %r is not in the story" % w))
        for cat in ("comprehension", "grammar", "vocabulary"):
            for it in b[cat]:
                if not 1 <= it["evidencePage"] <= 7:
                    probs.append((slug, "bad evidence page in %r" % it["q"]))
                    continue
                # the page a question sends the child to must hold the answer: flag it when another page
                # shares more of the explanation's words, or the right answer (a word) is not on that page
                ev = it["evidencePage"]
                page = b["pages"][ev - 1].lower()
                ans = it["choices"][0].lower()
                if re.fullmatch(r"[a-z]+", ans) and re.search(r"\b%s\b" % ans, page):
                    continue                    # the answer word is on that page
                ex = content_words(it["explain"])
                sc = [len(ex & content_words(t)) for t in b["pages"]]
                best = max(range(7), key=lambda i: sc[i])
                if sc[best] > sc[ev - 1]:
                    probs.append((slug, "%s %r points to page %d, but page %d fits its explanation better" % (cat, it["q"], ev, best + 1)))
                elif cat == "grammar" and re.fullmatch(r"[a-z]+", ans) and not (content_words(it["q"]) & content_words(page)):
                    probs.append((slug, "grammar answer %r and its question are not on page %d" % (ans, ev)))
        probs += length_problems(slug, quizzes_for(slug, b))
        if '"slug":"%s"' % slug in open(os.path.join(DIR, "books.js")).read() and slug not in have:
            probs.append((slug, "registered but no file"))
    return probs


def build(m, force=False):
    tpl_slug = m.TEMPLATE
    tpl = open(os.path.join(DIR, tpl_slug + ".html"), encoding="utf-8").read()
    tpages = json.JSONDecoder().raw_decode(tpl[json_span(tpl, "const pages=")[0]:])[0]
    t_title, t_sub = tpages[0]["title"], tpages[0]["subtitle"]
    # the template's audio blocks go: voice_all.py voices a book that has none
    tpl = re.sub(r'<script>window\.RV_(?:AUDIO|AUDIO_MARKS|TEACH_AUDIO|WORD_TIMES)=.*?;</script>\n?', "", tpl, flags=re.S)
    assert not re.search(r"window\.RV_(?:AUDIO|AUDIO_MARKS|TEACH_AUDIO|WORD_TIMES)=", tpl), "template audio block left"
    import urllib.parse
    for slug, b in m.BOOKS.items():
        out = os.path.join(DIR, slug + ".html")
        if os.path.exists(out) and not force:
            print("exists, skipped (use --force):", slug)
            continue
        uri = lambda s: "data:image/svg+xml," + urllib.parse.quote(s, safe="/:=,")
        pages = [{"type": "cover", "title": b["title"], "subtitle": b["subtitle"], "image": uri(b["art"][0])}]
        pages += [{"text": t, "image": uri(a)} for t, a in zip(b["pages"], b["art"][1:])]
        h = tpl
        a, z = json_span(h, "const pages=")
        h = h[:a] + json.dumps(pages, ensure_ascii=False) + h[z:]
        a, z = json_span(h, "const quizzes=")
        h = h[:a] + json.dumps(quizzes_for(slug, b), ensure_ascii=False) + h[z:]
        h = re.sub(r"const focus=/\^\([^)]*\)\$/i", lambda _: "const focus=/^(%s)$/i" % "|".join(re.escape(w) for w in b["focus"]), h, count=1)
        h = h.replace(t_title + ". " + t_sub + ".", b["title"] + ". " + b["subtitle"] + ".")
        h = h.replace(tpl_slug, slug).replace(t_title, b["title"])
        assert t_sub not in h and tpl_slug not in h, slug
        with open(out, "w", encoding="utf-8") as f:
            f.write(h)
        with open(os.path.join(DIR, slug + ".svg"), "w", encoding="utf-8") as f:
            f.write(b["art"][0])
        print("built", slug)


def register(m):
    path = os.path.join(DIR, "books.js")
    js = open(path, encoding="utf-8").read()
    idx = open(INDEX, encoding="utf-8").read()
    for slug, b in m.BOOKS.items():
        if '"slug":"%s"' % slug not in js:
            entry = json.dumps({"slug": slug, "title": b["title"], "subtitle": b["subtitle"], "grade": m.GRADE,
                                "readingBand": m.BAND, "minutes": getattr(m, "MINUTES", "6 min"), "modules": ["Listen", "Read", getattr(m, "MODULE", "Math"), "Vocabulary"],
                                "status": "ready", "cover": "books/%s/%s.svg" % (SHELF, slug),
                                "file": "books/%s/%s.html" % (SHELF, slug)}, ensure_ascii=False, separators=(",", ":"))
            mm = re.search(r'\{"slug":"%s"[^\n]*?\}' % re.escape(b["after"]), js)
            assert mm, ("no book to shelve after", b["after"])
            js = js[:mm.end()] + ",\n  " + entry + js[mm.end():]
            print("shelved", slug, "after", b["after"])
        key = "var BOOK_GAMES={"
        if "game" in b and "'%s':" % slug not in idx[idx.find(key):idx.find("};", idx.find(key))]:
            idx = idx.replace(key, key + "'%s':'%s'," % (slug, b["game"]), 1)
        uv = getattr(m, "UNIT_VAR", None)
        if uv and "unit" in b:
            uk = "var %s={" % uv
            if '"%s":' % slug not in idx[idx.find(uk):idx.find("};", idx.find(uk))]:
                idx = idx.replace(uk, uk + '"%s":%d,' % (slug, int(b["unit"])), 1)
        elif "unit" in b:
            uk = "var BOOK_UNIT={"
            if "'%s':" % slug not in idx[idx.find(uk):idx.find("};", idx.find(uk))]:
                idx = idx.replace(uk, uk + "'%s':%s," % (slug, "null" if b["unit"] is None else int(b["unit"])), 1)
    slugs = re.findall(r'"slug":"([a-z0-9-]+)"', js)
    assert len(slugs) == len(set(slugs)), "duplicate slug"
    open(path, "w", encoding="utf-8").write(js)
    open(INDEX, "w", encoding="utf-8").write(idx)
    add_to_sitemaps(list(m.BOOKS))


def add_to_sitemaps(slugs):
    """Append the new books to sitemap.xml / sitemap.txt after the last Math book. (make_sitemap.py rewrites every
    lastmod from git history, which in a shallow clone changes the whole file; this only adds lines.)"""
    import datetime
    url = "https://learning-english-fun.com/books/" + SHELF + "/%s.html"
    day = datetime.date.today().isoformat()
    for name, fmt in (("sitemap.xml", '  <url><loc>%s</loc><lastmod>' + day + '</lastmod><priority>0.7</priority></url>'), ("sitemap.txt", "%s")):
        path = os.path.join(ROOT, "site", name)
        lines = open(path, encoding="utf-8").read().split("\n")
        new = [fmt % (url % s) for s in slugs if not any((url % s) + ("<" if name.endswith("xml") else "") in l or l == url % s for l in lines)]
        last = max(i for i, l in enumerate(lines) if "/books/%s/" % SHELF in l)
        lines[last + 1:last + 1] = new
        open(path, "w", encoding="utf-8").write("\n".join(lines))
        print(name, "+%d" % len(new))


def main(argv):
    global DIR, SHELF
    cmd, path = argv[1], argv[2]
    m = load(path)
    SHELF = getattr(m, "SHELF", "math-stories")
    DIR = os.path.join(ROOT, "site", "books", SHELF)
    if cmd == "check":
        p = check(m)
        for x in p:
            print("PROBLEM", *x)
        print("%d problem(s) in %d book(s)" % (len(p), len(m.BOOKS)))
        return 1 if p else 0
    if cmd == "build":
        p = check(m)
        if p:
            for x in p:
                print("PROBLEM", *x)
            return 1
        build(m, "--force" in argv)
        return 0
    if cmd == "register":
        register(m)
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv))
