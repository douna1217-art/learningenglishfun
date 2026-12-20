import sys
CSS = ('\n/* buttons under the stage: English on top, Chinese below, so they fit in one row */\n'
       '.ctl .btn{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15;border-radius:18px;padding:7px 14px}\n'
       '.ctl .btn small{margin:2px 0 0;font-size:12px}\n.ctl .lft{flex-wrap:nowrap;gap:8px}')
def patch(s):
    m = '.btn small{font-weight:800;font-size:13px;margin-left:4px}'
    if 'English on top, Chinese below' not in s and m in s:
        s = s.replace(m, m + CSS, 1)
    if 'id="prev"' in s: return s
    a = '<button class="btn" id="again">'
    assert s.count(a) == 1
    s = s.replace(a, '<button class="btn" id="prev" disabled>◀ Back <small>上一节</small></button> ' + a)
    b = 'document.getElementById("again").onclick = function () { playScene(scene); };'
    assert s.count(b) == 1
    s = s.replace(b, b + '\n  // go back one part, so a child who forgot can look again\n  document.getElementById("prev").onclick = function () { if (scene > 0) playScene(scene - 1); };')
    c = '    scene = n;\n'
    assert s.count(c) == 1, 'scene = n'
    s = s.replace(c, c + '    document.getElementById("prev").disabled = n === 0;\n')
    return s
if __name__ == '__main__':
    for p in sys.argv[1:]:
        s = open(p).read(); open(p, 'w').write(patch(s)); print('ok', p)
