import json, base64, subprocess, sys, os, re
SITE = os.environ.get('SITE') == '1'; LV = sys.argv[1]; SCAN = len(sys.argv) > 2; D = f'../cj{LV}/'
ID = {'1': 'g3-conjunctions', '2': 'g3-conjunctions-2'}[LV]
T = {'1': dict(en='and, but, or, so', name='Joining Words 1', zh='并列连词', stops='["Kim sings <em>and</em> Mia dances", "small <em>but</em> strong", "swim <em>or</em> play ball?", "It rains, <em>so</em> …"]', pl='and', c='cake(0, -122, 1.3)'),
     '2': dict(en='because, when, if', name='Joining Words 2', zh='从属连词', stops='["Why? <em>because</em>", "What time? <em>when</em>", "Maybe? <em>if</em>", "What is in the present?"]', pl='because', c='\'<g transform="translate(0 -116) scale(.8)">\' + present9() + "</g>"')}[LV]
L = open('/home/user/learningenglishfun/site/english/g3-verb-tenses-lesson.html').read().split('\n')
def find(t, start=0):
    for i in range(start, len(L)):
        if t in L[i]: return i
    raise Exception(t)
a5 = find('/* ===================== Level 5: the three-way Time Machine')
dur = find('  var DUR = {')
t5 = find('/* ===================== Level 5 tasks')
sc = find('/* ===================== Level 5 lesson: past, present and future')
lev = find('// pull the lever: the child taps')
s = '\n'.join(L[:a5] + [open('art_base.js').read() + open('art_l6.js').read() + open('art_l7.js').read() + open('art_l9.js').read() + open('pics.js').read(), '  var DUR = /*DUR*/{};'] + L[t5:sc] + [open('common.js').read() + open(f's{LV}.js').read(), ''] + L[lev:])
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
r('<title>Past, Present &amp; Future · Lesson</title>', '<title>' + T['name'] + ' · Lesson</title>')
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="A short lesson on joining words with Bolt\'s Word Bridge: ' + T['en'] + '.">', s, count=1)
r('<h1>Past, Present &amp; Future<small>动词时态 · 三年级语法</small></h1>', '<h1>' + T['name'] + '<small>' + T['zh'] + ' · ' + T['en'] + '</small></h1>')
r('<div class="big">Start the Time Machine!</div>', '<div class="big">Build the Word Bridge!</div>')
r('<div class="zh">坐时光机学时态：昨天、每天、明天</div>', '<div class="zh">' + T['zh'] + '</div>')
r('var LEVEL_ID = "g3-verb-tenses";', 'var LEVEL_ID = "' + ID + '";')
i0 = s.index('stage.innerHTML = lessonHero({'); i1 = s.index('\n', i0)
s = s[:i0] + ('''stage.innerHTML = lessonHero({ kick: "Grade 3 Grammar · Lesson", theme: "words", title: "@@name@@", zh: "@@zh@@ · @@en@@", stops: @@stops@@, art: '<svg viewBox="0 36 450 300">' + prof(80, 262, 0.9) + '<g transform="translate(362 262)">' + mo(0, 0, 1.2) + @@c@@ + '</g><g transform="translate(225 262) scale(1.5)">' + plankIn("@@pl@@") + '</g><path d="M0 262 H132 L118 340 H0Z M318 262 H450 V340 H332Z" fill="#6CCB7F" stroke="#2E8B57" stroke-width="4"/><g transform="translate(226 338)">' + frog(0, 0, 0.75) + '</g></svg>' });''').replace('@@name@@', T['name']).replace('@@zh@@', T['zh']).replace('@@en@@', T['en']).replace('@@stops@@', T['stops']).replace('@@pl@@', T['pl']).replace('@@c@@', T['c']) + s[i1:]
css = """@media (max-width:600px){.withBoard .board{gap:5px !important}.withBoard .pin{min-width:0 !important;padding:3px 7px !important}.withBoard .pin .pr{font-size:10.5px !important}}
@media (min-width:900px){.withBoard .pin{min-width:0 !important;padding:5px 11px !important}.withBoard .pin .pr{font-size:13px}.withBoard .board{gap:7px}}
.spk7{animation:spk7 .9s ease-out both}
@keyframes spk7{0%{transform:translateY(-4px) scale(.3)}70%{transform:translateY(-40px) scale(1)}100%{transform:translateY(-48px) scale(0)}}
.spk7.bg7{animation-name:spb7}
@keyframes spb7{0%{transform:translateY(-4px) scale(.3)}70%{transform:translateY(-62px) scale(1.5)}100%{transform:translateY(-74px) scale(0)}}
.puf7{animation:puf7 .7s ease-out both;transform-box:fill-box;transform-origin:50% 50%}
@keyframes puf7{0%{transform:scale(.2)}50%{transform:scale(1.15)}100%{transform:scale(0)}}
.wnd7{animation:wnd7 .5s ease-in-out;transform-box:fill-box;transform-origin:0% 100%}
@keyframes wnd7{0%,100%{transform:rotate(0)}30%{transform:rotate(-38deg)}65%{transform:rotate(26deg)}}
.spin7{animation:rays .4s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
.dizzy7>*>*{animation:dizzy7 .7s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes dizzy7{0%{transform:rotate(-9deg)}100%{transform:rotate(9deg)}}
.blow7>.kid>*{animation:blow7 .3s ease-in-out 3 alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes blow7{0%{transform:rotate(0)}100%{transform:rotate(16deg)}}
.sway7{animation:dizzy7 .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
.bow7{animation:bow7 1.3s ease-in-out 3;transform-box:fill-box;transform-origin:50% 100%}
@keyframes bow7{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.72) rotate(6deg)}}
.roll7>*{animation:rays 1s linear 2;transform-box:fill-box;transform-origin:50% 50%}
.wag7>*{animation:hopr .4s ease-in-out 3}
.cnf7{animation:cnf7 2.6s linear both}
@keyframes cnf7{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(370px) rotate(400deg)}}
/* raindrops fall */
.rain6{animation:rain6 1.1s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes rain6{0%{transform:translateY(-26px) scale(0)}12%{transform:translateY(-20px) scale(1)}88%{transform:translateY(30px) scale(1)}100%{transform:translateY(36px) scale(0)}}
#sc[data-st="gone"],#nb[data-st="gone"]{filter:grayscale(1)}
.gear.spin{animation:rays 1.2s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
.mmb.mjoy{animation:mjoy .3s ease-in-out 4 alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes mjoy{0%{transform:scale(1,1)}100%{transform:scale(1.04,.96)}}
.mmb.shake2{animation:shake .3s 3}
.lpls{animation:lpls .5s ease-out 3;transform-box:fill-box;transform-origin:50% 50%}
@keyframes lpls{0%{transform:scale(.7)}100%{transform:scale(1.15)}}
.boxb.shake2{animation:shake .35s 2}
#boxmouth{display:none}.talking #boxmouth{display:inline}.talking #boxsm{display:none}
.bt rect{transition:transform .15s}.bt.prs{transform:translateY(3px)}.bt.prs rect{stroke:#1E2A4A;stroke-width:4}
.fl{animation:fl 2.4s ease-in-out infinite alternate}
@keyframes fl{0%{transform:translateY(0)}100%{transform:translateY(-10px)}}
.fl .rays{animation:rays 6s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes rays{to{transform:rotate(360deg)}}
.big{animation:pls .5s ease-in-out 4 alternate;transform-box:fill-box;transform-origin:50% 50%}
.sn.bump .snb{animation:bump .4s ease-out;transform-box:fill-box;transform-origin:50% 50%}
@keyframes bump{0%{transform:scale(1.35)}100%{transform:scale(1)}}
.ring{animation:ringb .3s ease-in-out 6 alternate;transform-box:fill-box;transform-origin:50% 0%}
@keyframes ringb{0%{transform:rotate(-14deg)}100%{transform:rotate(14deg)}}
.hamr{animation:hamr .5s ease-in-out 2;transform-box:fill-box;transform-origin:100% 100%}
@keyframes hamr{0%{transform:rotate(0)}60%{transform:rotate(-50deg)}100%{transform:rotate(0)}}
.zap{visibility:hidden}.zap.on{visibility:visible;animation:zap .3s steps(2) 3}
@keyframes zap{0%{fill:#FFD84D}100%{fill:#fff}}
.shiver{animation:shv .12s linear infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes shv{0%{transform:translateX(-2px)}100%{transform:translateX(2px)}}
.wag2{animation:wag2 .3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:100% 100%}
@keyframes wag2{0%{transform:rotate(-12deg)}100%{transform:rotate(12deg)}}
.sdoors.two{grid-template-columns:1fr 1fr}
.sdoors.four{grid-template-columns:repeat(4,1fr);gap:6px}.sdoors.four .sdoor{min-height:70px;padding:6px 2px}.sdoors.four b{font-size:15px}
@media (max-width:520px){.sdoors.four b{font-size:12px;letter-spacing:0}}
.hi>g{animation:hop2 .5s ease-in-out 2;transform-box:fill-box;transform-origin:50% 100%}
.sdoor small{display:block;font-size:12px;font-weight:700;color:#4A5878}
.sdoor .sin span{display:inline-block;margin:2px 4px;padding:1px 8px;background:#fff;border-radius:8px;font-size:15px}
.scards.srow{flex-direction:row;flex-wrap:wrap}
"""
s = s.replace('</style>', css + open('extra9.css').read() + open('pics.css').read() + open('more.css').read() + '</style>', 1)
r('wait(cb, 900);', 'wait(cb, 650);')
r('var good = k === q.ans;', 'var good = q.free || k === q.ans;')
r('var r = good ? q.ok : q.no;', 'var r = q.free ? q.oks[k] : good ? q.ok : q.no;')
r("""chEl.innerHTML = '<div class="taphint">👆 Tap the word in the sentence <small>点上面句子里的词</small></div>';""", """chEl.innerHTML = '<div class="taphint">👆 ' + (sent.getAttribute("data-hint") || 'Tap the word in the sentence <small>点上面句子里的词</small>') + '</div>';""")
r('  document.getElementById("startBtn").onclick = function () { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); playScene(0); };', '''  function begin9(n) { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); playScene(n); }
  document.getElementById("startBtn").onclick = function () { begin9(0); };
  // a child who took a rest can go on from there
  if (savedAt() > 0 && savedAt() < S.length) { document.querySelector(".hbtns").insertAdjacentHTML("beforeend", '<button class="btn hgo hcont" id="contBtn">Go on from my rest <small>接着上次学</small></button>'); $("contBtn").onclick = function () { begin9(savedAt()); }; }''')
# audio, word timings, speakers, lengths
A = {}; SPK = {}; DUR = {}
for l in ([] if SCAN else open(D + 'lines.txt')):
    if not l.strip(): continue
    k, sp, t = l.strip().split('|', 2); SPK[k] = sp
    A[k] = ('audio/' + ID + '/L-' + k + '.mp3') if SITE else 'data:audio/mpeg;base64,' + base64.b64encode(open(D + k + '.mp3', 'rb').read()).decode()
    DUR[k] = int(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', D + k + '.mp3']).decode().strip()) * 1000)
W = json.load(open(D + 'wb.json') if not SCAN else __import__('io').StringIO('{}')); W = {k: v for k, v in W.items() if not k.startswith('_') and k in SPK}
s = re.sub(r'  var AUDIO = \{.*', lambda m: '  var AUDIO = ' + json.dumps(A) + ';', s, count=1)
s = re.sub(r'  var WB = \{.*', lambda m: '  var WB = ' + json.dumps(W, separators=(',', ':')) + ';', s, count=1)
s = re.sub(r'  var SPK = \{.*', lambda m: '  var SPK = ' + json.dumps(SPK) + ';  // t = Bolt, m = Mo, a = Kim', s, count=1)
r('  var DUR = /*DUR*/{};', '  var DUR = ' + json.dumps(DUR) + ';')
assert 'g3-verb-tenses' not in s, [m.start() for m in re.finditer('g3-verb-tenses', s)][:3]
if SITE:
    os.makedirs('/home/user/learningenglishfun/site/english/audio/' + ID, exist_ok=True)
    for k in A: subprocess.run(['cp', D + k + '.mp3', '/home/user/learningenglishfun/site/english/audio/' + ID + '/L-' + k + '.mp3'], check=True)
    open('/home/user/learningenglishfun/site/english/' + ID + '-lesson.html', 'w').write(s)
else:
    s = s.replace('  function lit9(', '  window.__S = function () { return [S, SPK9]; };\n  function lit9(', 1)
    s = s.replace('src="../', 'src="https://www.learning-english-fun.com/')
    open(f'../cj{LV}/' + ('scan.html' if SCAN else 'bridge.html'), 'w').write(s)
print(len(s) // 1024, 'KB')
