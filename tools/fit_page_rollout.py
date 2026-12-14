#!/usr/bin/env python3
"""Laptops and short windows: the book picture and the page text fit in the window together.

Adds tools/templates/fit_page_js.html (one <script>, marked /*les-fit-page-js*/) right before </body> of every
math book page (site/books/math-stories/*.html; new math books are copies of one, so they get it too).
Phones and windows 820px wide or less are not changed. Nothing in the book text, pictures, quizzes or voice is touched.

  python3 tools/fit_page_rollout.py check     # dry run (default)
  python3 tools/fit_page_rollout.py apply
"""
import glob, os, sys

HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(HERE)
SCRIPT = open(os.path.join(HERE, "templates", "fit_page_js.html"), encoding="utf-8").read()
MARK = "/*les-fit-page-js*/"
PAGES = sorted(glob.glob(os.path.join(REPO, "site", "books", "math-stories", "*.html")))
TAIL = os.path.join(HERE, "templates", "human_book_tail.js")

def patched(path, s):
    if MARK in s:
        i = s.index("<script>" + MARK); j = s.index("</script>\n", i) + len("</script>\n")
        return None if s[i:j] == SCRIPT else s[:i] + SCRIPT + s[j:]
    if path == TAIL:
        return s.rstrip("\n") + "\n" + SCRIPT
    if s.count("</body>") != 1:
        raise SystemExit("not exactly one </body>: " + path)
    i = s.index("</body>")
    return s[:i] + SCRIPT + s[i:]

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "check"
    todo = []
    for p in PAGES:
        s = open(p, encoding="utf-8", newline="").read()
        n = patched(p, s)
        if n is not None:
            todo.append((p, n))
    print("%d of %d files need the script" % (len(todo), len(PAGES)))
    if mode == "apply":
        for p, n in todo:
            open(p, "w", encoding="utf-8", newline="").write(n)
        print("patched %d files" % len(todo))

if __name__ == "__main__":
    main()
