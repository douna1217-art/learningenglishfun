import re, os
H = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(H, 'hero.css')).read()
JS = open(os.path.join(H, 'hero.js')).read()
def patch(s, title, zh, icons, art):
    if 'function heroHTML' in s: raise SystemExit('already patched')
    k = s.index('</style>'); s = s[:k] + CSS + s[k:]
    m = re.search(r"\n  stage\.innerHTML = '<div class=\"center\"><div class=\"big\">.*?</button></div></div>';\n", s)
    assert m, 'start line'
    call = '\n' + JS + '  stage.classList.add("hero");\n  stage.innerHTML = heroHTML({ kick: "Grade 3 Grammar", title: "%s", zh: "%s", icons: %s, games: GAMES, art: %s });\n' % (title, zh, icons, art)
    s = s[:m.start()] + call + s[m.end():]
    i = s.rindex('$("go").onclick = function () {')
    s = s[:i] + '$("go").onclick = function () { stage.classList.remove("hero");' + s[i + len('$("go").onclick = function () {'):]
    return s
