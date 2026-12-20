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

# The lesson page gets the same start screen: characters on the left; on the right the title,
# what the lesson teaches (numbered cards) and the yellow Start button. Captions and buttons stay hidden until Start.
LESSON_JS = r'''  function lessonHero(o) {
    var cols = ["#FF6B6B", "#FFA41B", "#2FB36B", "#3D8BFF"], stars = "";
    [[4, 10, "#FFD84D"], [16, 84, "#7CF2A8"], [44, 6, "#FF8FB1"], [90, 10, "#7CC8FF"], [96, 62, "#FFD84D"], [62, 90, "#FF8FB1"], [36, 78, "#7CC8FF"], [74, 4, "#7CF2A8"]].forEach(function (s, i) {
      stars += '<i class="hst" style="left:' + s[0] + '%;top:' + s[1] + '%;background:' + s[2] + ';animation-delay:' + (i * 0.37).toFixed(2) + 's"></i>';
    });
    var stops = o.stops.map(function (t, i) { return '<div class="hstop" style="--c:' + cols[i % 4] + ';animation-delay:' + (0.25 + i * 0.1).toFixed(2) + 's"><b>' + (i + 1) + "</b><span>" + t + "</span></div>"; }).join("");
    return '<div class="hz"><div class="hrays"></div>' + stars + '<div class="hchar">' + o.art + '</div><div class="hright"><div class="hkick">' + o.kick + '</div><div class="htitle">' + o.title + '</div><div class="hzh">' + o.zh + '</div><div class="hroute">' + stops +
      '</div><div class="hbtns"><button class="btn hgo" id="startBtn">▶ Start <small>开始</small></button></div></div></div>';
  }
'''
def patch_lesson(s, title, zh, stops, art):
    """stops: a JS array of strings; art: a JS expression for the characters' svg."""
    if 'function lessonHero' in s: raise SystemExit('already patched')
    k = s.index('</style>')
    s = s[:k] + CSS + '.heroOn .cap,.heroOn .ctl,.heroOn .board,.heroOn .dots{display:none}\n.hstop em{font-style:normal;color:#16733F;font-weight:700}\n' + s[k:]
    old = 'document.getElementById("startBtn").onclick = function () { ac(); playScene(0); };'
    assert s.count(old) == 1, 'start button line'
    new = LESSON_JS + ('  stage.classList.add("hero"); document.body.classList.add("heroOn");\n'
           '  stage.innerHTML = lessonHero({ kick: "Grade 3 Grammar · Lesson", title: "%s", zh: "%s", stops: %s, art: %s });\n'
           '  document.getElementById("startBtn").onclick = function () { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); playScene(0); };') % (title, zh, stops, art)
    return s.replace(old, new)
