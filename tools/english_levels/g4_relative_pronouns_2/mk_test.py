# builds art2-test.html: the helpers it needs, copied from k-end-marks-lesson.html, then art2.js, then every picture at u = 0, 0.5 and 1
import re, sys, json, subprocess
SRC = sys.argv[1] if len(sys.argv) > 1 else '../../../site/english/k-end-marks-lesson.html'; s = open(SRC).read()
def fn(name):
    ms = list(re.finditer(r'\n\s*function %s\(' % re.escape(name), s))
    if not ms: raise SystemExit('no function ' + name)
    m = ms[-1]
    for e in re.compile(r'\n {2,6}(function |var |//|/\*|\}\)|<|\})').finditer(s, m.end()):
        t = s[m.start():e.start() + (len(e.group(0)) if e.group(1) == '}' else 0)].strip()
        if subprocess.run(['node', '-e', 'new Function(process.argv[1])', t], capture_output=True).returncode == 0: return t
    raise SystemExit('cannot cut ' + name)
def var(name):
    m = re.search(r'\n\s*var %s = ' % re.escape(name), s); j = s.index(';\n', m.end()); return s[m.start():j + 1].strip()
FN = ['rr29', 'R30', 's19', 'gAt', 'tt9', 'w22', 'wd20', 'din51', 'lim51', 'fac51', 'eye36']
VR = ['K19', 'DG51']
helpers = 'var CV32 = document.createElement("canvas").getContext("2d");\n' + 'var K19 = "#1E2A4A", DG51 = ["#5CC48A", "#14402A", "#EAF8D8"];\n' + '\n'.join(fn(f) for f in FN)
art = open('art2.js').read()
CASES = [
  ('gar42x', ['{t:"dawn"}', '{t:"day",kites:1}', '{t:"eve",kites:2}'], 'school garden: dawn / day with one kite / evening with two kites'),
  ('mole42x', ['0', '0.5', '1'], 'mole pushes the box up'),
  ('box42x', ['{open:0}', '{open:0.5}', '{open:1}'], 'metal box opens', 'gAt(300,250,1.6,A42X.box42x(%s))'),
  ('pre42x', ['["#E5533D","#FFD84D"]', '["#2F6FD6","#fff"]', '["#2FA36B","#E5533D"]'], 'three presents', 'gAt(300,250,1.8,A42X.pre42x(%s))'),
  ('crd42x', ['"To the friend whose box made us happy"', '"For Mia"', '"To the friend to whom Mo lent a shovel"'], 'cards', 'gAt(300,165,1.3,A42X.crd42x(%s))'),
  ('kite42x', ['"#FFD84D",{}', '"#5BC0BE",{stuck:1}', '"#E5533D",{stuck:1,a:-20}'], 'kite, with its string to a hand', 'A42X.gar42x({tree:0})+gAt(300,110,1,A42X.kite42x(%s))+A42X.kitS42x(300,114,250,300)'),
  ('pond42x', ['{}', '{}', '{}'], 'pond with the duck (on the garden)', 'A42X.gar42x({})+A42X.pond42x(%s)'),
  ('boat42x', ['{hole:0}', '{hole:0.5}', '{hole:1}'], 'rowing boat with a hole', 'A42X.gar42x({tree:0})+A42X.pond42x({duck:0,r:150})+gAt(170,300,1,A42X.boat42x(%s))'),
  ('bikF42x', ['"Kim","Dino",0', '"Kim","Dino",0.5', '"Kim","Dino",1'], 'Kim turns the wrench on the wheel, Dino watches', 'A42X.gar42x({tree:0})+A42X.bikF42x(%s)'),
  ('dogs42x', ['0', '0.5', '1'], 'Mo walks three dogs', 'A42X.gar42x({tree:0})+A42X.dogs42x(%s)'),
  ('row42x', ['0', '0.5', '1'], 'Mo and Mia row', 'A42X.gar42x({tree:0})+A42X.row42x(%s)'),
  ('rope42x', ['0', '0.5', '1'], 'Ben holds the rope, Kim pulls along it and steps out', 'A42X.gar42x({tree:0})+A42X.rope42x(%s)'),
  ('flw42x', ['0', '0.5', '1'], 'Mo gives Kim a flower', 'A42X.gar42x({tree:0})+A42X.flw42x(%s)'),
]
js = []
for c in CASES:
    tpl = c[3] if len(c) > 3 else 'A42X.%s(%%s)' % c[0]
    js.append('[%s,%s,[%s]]' % (json.dumps(c[0]), json.dumps(c[2]), ','.join('function(){return %s;}' % (tpl % a) for a in c[1])))
page = '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Grade 4 level 2 art: every picture at u = 0, 0.5, 1</title>
<link href="../../../site/fonts/fonts.css" rel="stylesheet">
<style>body{font-family:Fredoka,sans-serif;margin:12px;background:#f4f6fb;color:#1E2A4A}.row{margin:14px 0}.u{display:flex;flex-wrap:wrap;gap:8px}.u div{width:100%%;max-width:600px}svg{width:100%%;height:auto;background:#fff;border:2px solid #1E2A4A;border-radius:8px}h2{font-size:18px;margin:4px 0}#miss{font-weight:700}
.w390 .u div{max-width:390px}</style></head><body>
<p><label><input type="checkbox" onchange="document.body.classList.toggle('w390',this.checked)"> show at width 390</label></p>
<p id="miss"></p><div id="all"></div>
<script>
%s
%s
var C = [%s];
var out = "";
C.forEach(function (c) { out += '<div class="row"><h2>' + c[0] + ': ' + c[1] + '</h2><div class="u">' + c[2].map(function (f, i) { return '<div><small>u = ' + [0, 0.5, 1][i] + '</small><svg viewBox="0 0 600 330">' + f() + '</svg></div>'; }).join("") + "</div></div>"; });
document.getElementById("all").innerHTML = out;
document.getElementById("miss").textContent = A42X.miss.length ? "Hands or feet that do not reach: " + A42X.miss.join("; ") : "Every hand and foot reaches its place.";
</script></body></html>
''' % (helpers, art, ',\n'.join(js))
open('art2-test.html', 'w').write(page)
print(len(page))
