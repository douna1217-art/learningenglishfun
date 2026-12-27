#!/usr/bin/env python3
"""Builds ONE self-contained HTML file of the home page, to look at in a file preview (for example the Claude app), where only the one file is
opened and nothing next to it can be loaded.

Everything the page loads from the site is put inside it: every script (book lists, pets, badges ...), the fonts, the covers of the Math books
(drawn as SVG files) and the practice games, which open in the reader window as they do on the site. Book pages themselves are not included
(they would make the file huge), and nothing that needs the network works (sign-in, sync, the sight-words lessons).

    python3 tools/build_preview.py OUT.html [BOOK.html ...]

Book pages named after OUT.html (paths inside site/, e.g. books/math-stories/name-that-shape.html) are put in too, so new books can be read in the preview.

The file is only for looking; it is not part of the site and is not committed.
"""
import glob
import base64
import json
import os
import re
import sys

SITE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "site")


def read(rel):
    with open(os.path.join(SITE, rel), encoding="utf-8") as f:
        return f.read()


def script_safe(js):
    return js.replace("</script", "<\\/script")


def fonts_css():
    css = read("fonts/fonts.css")

    def inline(m):
        url = m.group(1).strip("'\"")
        path = os.path.join(SITE, url.lstrip("/")) if url.startswith("/") else os.path.join(SITE, "fonts", url)
        if not os.path.isfile(path):
            return m.group(0)
        with open(path, "rb") as f:
            return "url(data:font/woff2;base64," + base64.b64encode(f.read()).decode() + ")"
    return re.sub(r"url\(([^)]+)\)", inline, css)


def with_fonts(html):
    return re.sub(r'<link href="/fonts/fonts\.css" rel="stylesheet">', lambda m: "<style>" + FONTS + "</style>", html)


def inline_scripts(html):
    def one(m):
        src = m.group(1).split("?")[0]
        if src.startswith(("http:", "https:", "//", "/")) or not os.path.isfile(os.path.join(SITE, src)):
            return ""  # from the network, or not in this checkout: left out
        js = read(src)
        if src == "books/math-stories/books.js":
            # the Math covers are SVG files next to the books: put them in as data
            def cover(c):
                p = os.path.join(SITE, c.group(1))
                if not os.path.isfile(p):
                    return c.group(0)
                with open(p, "rb") as f:
                    return '"cover":"data:image/svg+xml;base64,' + base64.b64encode(f.read()).decode() + '"'
            js = re.sub(r'"cover":"(books/math-stories/[^"]+\.svg)"', cover, js)
        return "<script>/* " + src + " */\n" + script_safe(js) + "\n</script>"
    return re.sub(r'<script src="([^"]+)"></script>', one, html)


def game_files(html):
    files = sorted(set(re.findall(r"file:'(math-game/[^']+\.html)'", html)))

    def one(f):
        g = read(f)
        base = os.path.dirname(f)
        # a game's pictures (math-game/money/penny.png): put them in as data, so the preview shows them
        def pic(m):
            path = os.path.join(SITE, base, m.group(1))
            if not os.path.isfile(path):
                return m.group(0)
            with open(path, "rb") as fh:
                kind = "png" if path.endswith(".png") else "jpeg"
                return '"data:image/' + kind + ';base64,' + base64.b64encode(fh.read()).decode() + '"'
        g = re.sub(r'"(money/[\w-]+\.(?:png|jpg))"', pic, g)
        # a game's own scripts (math-game/engine.js) go inside it too
        def inline(m):
            rel = os.path.normpath(os.path.join(base, m.group(1).split("?")[0]))
            if not os.path.isfile(os.path.join(SITE, rel)):
                return m.group(0)
            js = read(rel)
            # a game's recorded voice clips (math-game/voice/<game>.js lists them): put them in as data, so the preview speaks with them
            vm = re.match(r"math-game/voice/([\w-]+)\.js$", rel.replace(os.sep, "/"))
            if vm:
                clips = {}
                for mp3 in sorted(glob.glob(os.path.join(SITE, "..", "tools", "voice_clips", vm.group(1), "*.mp3"))):
                    with open(mp3, "rb") as fh:
                        clips[os.path.basename(mp3)[:-4]] = "data:audio/mpeg;base64," + base64.b64encode(fh.read()).decode()
                if not clips:
                    print("  %s: no recorded voice in this preview. Get the clips first: git fetch origin voice-clips-archive && git archive FETCH_HEAD tools/voice_clips | tar x" % vm.group(1))
                js += "\nwindow.GAME_VOICE.data=" + json.dumps(clips) + ";"
            return "<script>/* " + rel + " */" + script_safe(js) + "</script>"
        g = re.sub(r'<script src="((?:\.\./)?[^":]+?\.js(?:\?[^"]*)?)"></script>', inline, g)
        # a game's sound effects (math-game/sfx/*.mp3: the farm clock's animals, the claps and cheers of a game with cfg.cheer): put them in as data too
        if '"sfx/"' in g or re.search(r"\bcheer:\[", g):
            sfx = {}
            for mp3 in sorted(glob.glob(os.path.join(SITE, "math-game", "sfx", "*.mp3"))):
                with open(mp3, "rb") as fh:
                    sfx[os.path.basename(mp3)[:-4]] = "data:audio/mpeg;base64," + base64.b64encode(fh.read()).decode()
            g = g.replace("<head>", "<head><script>window.GAME_SFX=" + json.dumps(sfx) + ";</script>", 1)
        # the preview is for testing: every level of every game can be picked (math-game/levels.js)
        g = g.replace("<head>", "<head><script>window.LEVEL_TEST=1;</script>", 1)
        return with_fonts(g)
    return {f: one(f) for f in files if os.path.isfile(os.path.join(SITE, f))}


def build(books=()):
    html = read("index.html")
    games = game_files(html)
    for b in books:
        games[b] = with_fonts(read(b))
    html = with_fonts(inline_scripts(html))
    # the games open in the reader window from inside this file
    hook = ("<script>/* preview: the practice games are inside this file */\n"
            "window.__PREVIEW_FILES=" + script_safe(json.dumps(games)) + ";\n"
            "(function(){ if(typeof openGame!=='function') return;\n"
            " var og=openGame, cb=closeBook, fr=function(){ return document.getElementById('readerFrame'); };\n"
            " openGame=function(x){ og(x); var t=window.__PREVIEW_FILES[x.file]; if(t){ fr().srcdoc=t; } };\n"
            " var ob=openBook; openBook=function(f){ var r=ob.apply(this,arguments); var t=window.__PREVIEW_FILES[f]; if(t){ fr().srcdoc=t; } return r; };\n"
            " closeBook=function(){ fr().removeAttribute('srcdoc'); return cb.apply(this,arguments); };\n"
            "})();\n"
            "/* preview: books cannot be finished here, so the book eggs get test eggs (6 the first time, more from the banner button) */\n"
            "window.__previewEggs=function(n){ if(!window.BookEggs) return; for(var i=0;i<n;i++) BookEggs.add('preview-'+Date.now()+'-'+i); if(typeof renderHomePet==='function') renderHomePet(); if(typeof st!=='undefined'&&st.tab==='eggs'&&typeof renderShop==='function') renderShop(); };\n"
            "(function(){ try{ if(window.BookEggs&&!localStorage.getItem('lef_preview_eggs')){ localStorage.setItem('lef_preview_eggs','1'); window.__previewEggs(6); } }catch(e){} })();\n</script>")
    html = html.replace("</body>", hook + "\n</body>") if "</body>" in html else html + hook
    banner = ('<div style="background:#1E2A4A;color:#FFD84A;font:700 13px/1.4 sans-serif;padding:6px 12px;text-align:center">'
              'Preview 预览 · only for looking: book pages, sign-in and sight words do not open here 书本页面、登录和单词课在预览里打不开'
              ' · <button type="button" onclick="window.__previewEggs&&window.__previewEggs(3)" style="font:800 12px sans-serif;border:0;border-radius:8px;padding:2px 8px;background:#FFD84A;color:#1E2A4A;cursor:pointer">🥚 +3 test eggs 测试蛋</button></div>')
    html = re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + banner, html, count=1)
    return html


FONTS = fonts_css()

if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    out = build(sys.argv[2:])
    with open(sys.argv[1], "w", encoding="utf-8") as f:
        f.write(out)
    print("%s: %.1f MB" % (sys.argv[1], len(out.encode()) / 1e6))
