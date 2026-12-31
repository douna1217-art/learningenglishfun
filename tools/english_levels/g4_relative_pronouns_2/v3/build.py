# every sound word (Sh, Hm, Fffff, Achoo ...) is found, said as a sound and heard alone; a wrong one stops the build
if 'scan' not in __import__('sys').argv and __import__('subprocess').run(['python3', '/home/user/learningenglishfun/tools/english_levels/fixono.py', __import__('os').path.dirname(__import__('os').path.abspath(__file__))], env=dict(__import__('os').environ, BANK=__import__('os').path.dirname(__import__('os').path.abspath(__file__)) + '/../ono/bank')).returncode: raise SystemExit('SOUND WORD WRONG')
import json, base64, subprocess, sys, os, re
SITE = os.environ.get('SITE') == '1'; SCAN = 'scan' in sys.argv; D = 'voice/'; ST = '../mt/'
CP = '../cp/'; FC = '../fc/'; ID = 'g4-relative-pronouns-2'; WM = '../wm/'; PO = '../mp/'; CS = '../cs/'; LF = '../lf/'; CN = '../cn/'; CR = '../cr/'
G12 = open('games12.js').read(); G12 = G12[G12.index('  // a friend, feet'):G12.index('  // the presents')]
PICS = open('pics.js').read(); assert PICS.count('  return pic9;') == 1; PICS = PICS.replace('  return pic9;', G12 + '  pic9.fig12 = fig12; pic9.back9 = back9; return pic9;')
T = dict(en="whose, whom", name="Whose Box Is This?", zh='关系代词 whose, whom', stops='["whose + noun","who + verb","to whom"]')
L = open('base_page.html').read().split('\n')
def find(t, start=0):
    for i in range(start, len(L)):
        if t in L[i]: return i
    raise Exception(t)
a5 = find('/* ===================== Level 5: the three-way Time Machine')
dur = find('  var DUR = {')
t5 = find('/* ===================== Level 5 tasks')
sc = find('/* ===================== Level 5 lesson: past, present and future')
lev = find('// pull the lever: the child taps')
s = '\n'.join(L[:a5] + [open('art_base.js').read() + open('art_l6.js').read() + open('art_l7.js').read() + PICS + open(ST + 'train.js').read() + open(ST + 'cinema.js').read() + open(PO + 'post.js').read() + open(CS + 'studio.js').read() + open('art_studio_lesson.js').read() + open(LF + 'lost.js').read() + open('art_lost_lesson.js').read() + open(CN + 'herd.js').read() + open(CR + 'mirror.js').read() + open('art_mirror_lesson.js').read() + open(CP + 'camp.js').read() + open('art_camp_lesson.js').read() + open(FC + 'circus.js').read() + open('art_circus_lesson.js').read() + open(WM + 'wish.js').read() + open('art_wish_lesson.js').read() + open('../mp/map.js').read() + open('art_map_lesson.js').read() + open('../tb/bike.js').read() + open('art_bike_lesson.js').read() + open('../sg/snow.js').read() + open('art_snow_lesson.js').read() + open('../mk/mask.js').read() + open('art_mask_lesson.js').read() + open('../od/day.js').read() + open('../pd/plain.js').read() + open('art_plain_lesson.js').read() + open('../rd/radio.js').read() + open('art_radio_lesson.js').read() + open('../ge/grandma.js').read() + open('art_grandma_lesson.js').read() + open('../hb/boom.js').read() + open('art_boom_lesson.js').read() + open('../hc/whale.js').read() + open('art_whale_lesson.js').read() + open('../hd/accordion.js').read() + open('art_accordion_lesson.js').read() + open('../he/garden.js').read() + open('../hf/hotel.js').read() + open('art_hotel_lesson.js').read() + open('../hh/castle.js').read() + open('art_castle_lesson.js').read() + open('../hi/harbor.js').read() + open('../hj/dict.js').read() + open('art_dict_lesson.js').read() + open('../ia/town.js').read() + open('art_town_lesson.js').read() + open('../ib/sport.js').read() + open('art_sport_lesson.js').read() + open('../ic/pond.js').read() + open('art_pond_lesson.js').read() + open('../id/shop.js').read() + open('art_shop_lesson.js').read() + open('../ie/theater.js').read() + open('art_theater_lesson.js').read() + open('../iq/quad.js').read() + open('../iq/break.js').read() + open('../if/walkie.js').read() + open('art_walkie_lesson.js').read() + open('../ig/bubble.js').read() + open('art_bubble_lesson.js').read() + open('../ih/shoe.js').read() + open('art_shoe_lesson.js').read() + open('../ii/cake.js').read() + open('art_cake_lesson.js').read() + open('../ij/dino.js').read() + open('../ik/tmw.js').read() + open('art_tmw_lesson.js').read()[:0] + open('../il/pet.js').read() + open('art_pet_lesson.js').read() + open('../im/cloth.js').read() + open('../in/far.js').read() + open('../hide/hide.js').read() + open('art_hide_lesson.js').read() + open('../moon/moon.js').read() + open('../rest/rest.js').read() + open('../farm/farm.js').read() + open('../rock/rock.js').read() + open('art_rock_lesson.js').read() + open('../hum/hum.js').read() + open('art_hum_lesson.js').read() + open('../seed/seed.js').read() + open('art_seed_lesson.js').read() + open('../box/box.js').read() + open('art_box_lesson.js').read() + open('../kj/jam.js').read() + open('../kk/ted.js').read() + open('art_ted_lesson.js').read() + open('../kv/act.js').read() + open('art_act_lesson.js').read() + open('../kw/ship.js').read() + open('art_ship_lesson.js').read() + open('../kx/farm.js').read() + open('../ky/fox.js').read() + open('../kz/knock.js').read() + open('art_knock_lesson.js').read() + open('../k8/party.js').read() + open('art_party_lesson.js').read() + open('../k9/socks.js').read() + open('../ka/box.js').read() + open('../kb/shelf.js').read() + open('../kc/sock.js').read() + open('../kd/soup.js').read() + open('../ke/plan.js').read() + open('../kf/foggy.js').read() + open('../kg16/letter.js').read() + open('../kg17/tall.js').read() + open('art_shelf_lesson.js').read() + open('art_sock_lesson.js').read() + open('art_soup_lesson.js').read() + open('art_plan_lesson.js').read() + open('art_foggy_lesson.js').read() + open('art_letter_lesson.js').read() + open('../kg18/track.js').read() + open('art_track_lesson.js').read() + open('../ga/bolt4.js').read() + open('../ga/lesson4.js').read() + open('../gb/art2.js').read() + open('../gb/lesson43.js').read() + 'function hero20() { return hero4(); } function sheet33() { document.body.classList.add("posterMode"); TK33++; show(\'<div class="poster map9 tmap tmapG4" id="poster"></div>\'); pst4(); }\n', '  var DUR = /*DUR*/{};'] + L[t5:sc] + [open('s.js').read(), ''] + L[lev:])
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a)); s = s.replace(a, b)
r('<title>Past, Present &amp; Future · Lesson</title>', '<title>' + T['en'] + ' · Lesson · English Skills</title>')
s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="A short animated lesson for Grade 4: the relative pronouns whose and whom. A mole finds a box with four presents, but no names. Who gets them?">', s, count=1)
r('<h1>Past, Present &amp; Future<small>动词时态 · 三年级语法</small></h1>', '<h1>' + T['name'] + '<small>' + T['zh'] + ' · 四年级语法</small></h1>')
r('<div class="big">Start the Time Machine!</div>', '<div class="big">Whose Box Is This?</div>')
r('<div class="zh">坐时光机学时态：昨天、每天、明天</div>', '<div class="zh">' + T['zh'] + '</div>')
r('var LEVEL_ID = "g3-verb-tenses";', 'var LEVEL_ID = "' + ID + '";')
i0 = s.index('stage.innerHTML = lessonHero({'); i1 = s.index('\n', i0)
s = s[:i0] + ('''stage.innerHTML = lessonHero({ kick: "Grade 4 Grammar · Lesson", theme: "words", title: "@@name@@", zh: "@@zh@@ · @@en@@", stops: @@stops@@, art: hero20() });''').replace('@@name@@', T['name']).replace('@@zh@@', T['zh']).replace('@@en@@', T['en']).replace('@@stops@@', T['stops']) + s[i1:]
css = """.alo43{animation:alo43 .7s ease-in-out infinite alternate}@keyframes alo43{0%{transform:translate(-14px,0)}50%{transform:translate(0,-10px)}100%{transform:translate(14px,0)}}
.lp43{background:#FFD84D;border-radius:9px;padding:0 7px;color:#1E2A4A}.lp43 .cwT.on{color:#1E2A4A}
@media (max-width:600px){.withBoard .board{gap:5px !important}.withBoard .pin{min-width:0 !important;padding:3px 7px !important}.withBoard .pin .pr{font-size:10.5px !important}}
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
s = s.replace('</style>', css + open('../ga/lesson4.css').read() + open('extra9.css').read() + open('pics.css').read() + open(ST + 'train.css').read() + open(ST + 'cinema.css').read() + open(PO + 'post.css').read() + open(CS + 'studio.css').read() + open(LF + 'lost.css').read() + open(CN + 'herd.css').read() + open(CR + 'mirror.css').read() + open('lesson.css').read() + open('more.css').read() + open('mirror_lesson.css').read() + open(CP + 'camp.css').read() + open('camp_lesson.css').read() + open(FC + 'circus.css').read() + open('circus_lesson.css').read() + open(WM + 'wish.css').read() + open('wish_lesson.css').read() + open('../mp/map.css').read() + open('map_lesson.css').read() + open('../tb/bike.css').read() + open('bike_lesson.css').read() + open('../sg/snow.css').read() + open('snow_lesson.css').read() + open('../mk/mask.css').read() + open('mask_lesson.css').read() + open('../od/day.css').read() + open('../pd/plain.css').read() + open('plain_lesson.css').read() + open('../rd/radio.css').read() + open('radio_lesson.css').read() + open('../ge/grandma.css').read() + open('grandma_lesson.css').read() + open('../hb/boom.css').read() + open('boom_lesson.css').read() + open('../hc/whale.css').read() + open('whale_lesson.css').read() + open('../hd/accordion.css').read() + open('accordion_lesson.css').read() + open('../he/garden.css').read() + open('../hf/hotel.css').read() + open('hotel_lesson.css').read() + open('../hh/castle.css').read() + open('castle_lesson.css').read() + open('../hi/harbor.css').read() + open('../hj/dict.css').read() + open('dict_lesson.css').read() + open('town_lesson.css').read() + open('sport_lesson.css').read() + open('pond_lesson.css').read() + open('shop_lesson.css').read() + open('../ie/theater.css').read() + open('theater_lesson.css').read() + open('../if/walkie.css').read() + open('walkie_lesson.css').read() + open('../ig/bubble.css').read() + open('bubble_lesson.css').read() + open('../ih/shoe.css').read() + open('shoe_lesson.css').read() + open('../ii/cake.css').read() + open('cake_lesson.css').read() + open('../ij/dino.css').read() + open('../ik/tmw.css').read() + open('tmw_lesson.css').read() + open('../il/pet.css').read() + open('pet_lesson.css').read() + open('../im/cloth.css').read() + open('../in/far.css').read() + open('../hide/hide.css').read() + open('hide_lesson.css').read() + open('../moon/moon.css').read() + open('rock_lesson.css').read() + open('../hum/hum.css').read() + open('hum_lesson.css').read() + open('../seed/seed.css').read() + open('seed_lesson.css').read() + open('../box/box.css').read() + open('box_lesson.css').read() + open('../kj/jam.css').read() + open('../kk/ted.css').read() + open('../kv/act.css').read() + open('../kw/ship.css').read() + open('../kx/farm.css').read() + open('../ky/fox.css').read() + open('../kz/knock.css').read() + open('knock_lesson.css').read() + open('party_lesson.css').read() + open('../k9/socks.css').read() + open('../ka/box.css').read() + open('../kb/shelf.css').read() + open('../kc/sock.css').read() + open('../kd/soup.css').read() + open('../ke/plan.css').read() + open('../kf/foggy.css').read() + open('shelf_lesson.css').read() + open('sock_lesson.css').read() + open('soup_lesson.css').read() + open('plan_lesson.css').read() + open('foggy_lesson.css').read() + open('extra110.css').read() + open('extra113.css').read() + open('../kg18/track.css').read() + open('extra116.css').read() + open('jam_lesson.css').read() + '</style>', 1)
r('wait(cb, 900);', 'wait(cb, 650);')
r('    if (s[4]) { s[4].ask =', '    if (s[4] && s[4].act9) { s[4].ask = [s[0], s[1], s[2]]; return say(s[0], go(function () { act9Task(s[4], function () { step(i + 1, my); }); })); }\n    if (s[4]) { s[4].ask =')
# the rest: its button is there at once, before the voice has finished
r('    if (s[4]) { s[4].ask =', '    if (s[4] && s[4].now) { say(s[0], function () {}); ask(s[4], function () { step(i + 1, my); }); chEl.querySelector("button").className = "go9"; return; }\n    if (s[4]) { s[4].ask =')
r('var good = k === q.ans;', 'var good = q.free || k === q.ans;')
r('var r = good ? q.ok : q.no;', 'var r = q.free ? q.oks[k] : good ? q.ok : q.no;')
r("""chEl.innerHTML = '<div class="taphint">👆 Tap the word in the sentence <small>点上面句子里的词</small></div>';""", """chEl.innerHTML = '<div class="taphint">👆 ' + (sent.getAttribute("data-hint") || 'Tap the word in the sentence <small>点上面句子里的词</small>') + '</div>';""")
r('  document.getElementById("startBtn").onclick = function () { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); playScene(0); };', '''  function begin9(n) { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); playScene(n); }
  document.getElementById("startBtn").onclick = function () { begin9(0); };
  // a child who took a rest can go on from there
  if (savedAt() > 0 && savedAt() < S.length) { document.querySelector(".hbtns").insertAdjacentHTML("beforeend", '<button class="btn hgo hcont" id="contBtn">Go on from my rest <small>接着上次学</small></button>'); $("contBtn").onclick = function () { begin9(savedAt()); }; }''')
r('    player.src = AUDIO[key] || "";\n', '    player.ontimeupdate = player.onloadedmetadata = null; player.src = AUDIO[key] || ""; pitch13(true); player.playbackRate = player.defaultPlaybackRate || 1;\n')
r('    enEl.innerHTML = en;\n', '    enEl.innerHTML = cpI113(en); wrap9(enEl);\n')
r('if (n.nodeType === 1) return wrap9(n);', 'if (n.nodeType === 1) return n.className === "cwT" ? 0 : wrap9(n);')
r('var my = run; window.__key = key;', 'var my = run; window.__key = key; LITK = key; SAY9 = true;')
r('      done = true;\n      wait(cb, 650);', '      done = true; SAY9 = false;\n      wait(cb, 650);')
# after a wrong pick: why, the picture is reset, then the question sentence is read again; the child may tap while it is read
r('caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; chEl.innerHTML = \'<div class="taphint">👆 \' + (q.hint2 || "Try again! <small>再试一次</small>") + "</div>"; }, 500);', 'caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; T.again = (T.again || 0) + 1; chEl.innerHTML = \'<div class="taphint">👆 \' + q.hint + "</div>"; re = true; say(q.ask[0], function () { re = false; }); }, 400);')
r('var e = $(q.items[i]), good = i === q.ans; busy = true;', 'var e = $(q.items[i]), good = i === q.ans; if (re) { re = false; player.pause(); LITK = ""; if (player.onended) player.onended(); } busy = true;')
r('    if (q.at0) q.at = q.at0(); LM.sc = null;\n', '    if (q.at0) q.at = q.at0(); LM.sc = null; var re = false;\n')
r('var talk = q.at == null ? ms : q.at;', 'var talk = typeof q.at === "number" ? q.at : ms;')
# a free choice on the stage; a piece may also be dropped on the performer; a step can choose its line
r('good = i === q.ans; if (re)', 'good = q.free || i === q.ans; if (re)')
r('ans: q.ans, tap: !!q.tp, to: q.at };', 'ans: q.ans, tap: !!q.tp, to: q.at, free: !!q.free };')
r('if (d < (q.r || 95)) choose', 'if (d < (q.r || 95) || q.near && q.near(i, dx, dy)) choose')
r('    var s = st[i];\n    caption(s[1], s[2]);', '    var s = st[i].pick ? st[i].pick() : st[i];\n    caption(s[1], s[2]);')
# a tap at any time: every line has a number, an old line never comes back; the task is open while its question is still read
r("""    var my = run; window.__key = key; LITK = key; SAY9 = true;
    player.pause();""", """    var my = run, me = ++SAYN, at0 = -1, still = 0; window.__key = key; LITK = key; SAY9 = true; quiet32();
    player.pause();""")
r('  function say(key, cb) {', """  var SAYN = 0;
  function quiet32() { Array.prototype.forEach.call(document.querySelectorAll(".talking"), function (e) { e.classList.remove("talking"); }); }
  // the child taps while the voice still reads (or just after it): the voice stops and its old line is over for good
  function hush32() { SAYN++; SAY9 = false; LITK = ""; player.onended = player.onerror = null; player.pause(); quiet32(); }
  function say(key, cb) {""")
r("""      if (done || my !== run) return;
      done = true; SAY9 = false;
      wait(cb, 650);""", """      if (done || my !== run || me !== SAYN) return;
      done = true; SAY9 = false;
      wait(function () { if (my === run && me === SAYN) cb(); }, 650);""")
r('var fin0 = fin; fin = function () { if (who) who.classList.remove("talking"); fin0(); };\n    player.onended = fin;', """var fin0 = fin; fin = function () { if (me !== SAYN) return; if (who) who.classList.remove("talking"); fin0(); };
    player.onended = function () { if (player.ended) fin(); };
    // a voice that got stuck (a phone call, a bad network) does not stop the lesson
    var dog = setInterval(function () {
      if (done || my !== run || me !== SAYN) return clearInterval(dog); if (paused || document.hidden) return; if (player.ended) return fin();
      if (!player.paused && player.currentTime !== at0) { at0 = player.currentTime; still = 0; return; }
      if (++still === 6 && player.paused) { var z = player.play(); if (z && z.catch) z.catch(function () {}); }
      if (still > (player.paused || player.readyState > 2 ? 12 : 30)) fin();
    }, 500);""")
r('return say(s[0], go(function () { act9Task(s[4], function () { step(i + 1, my); }); })); }', 'say(s[0], function () {}); return wait(function () { if (my === run) act9Task(s[4], function () { step(i + 1, my); }); }, s[4].wait || 0); }')
r('r.classList.remove("grabT"); chEl.innerHTML = ""; finish9(q, my, (q.doit', 'hush32(); r.classList.remove("grabT"); chEl.innerHTML = ""; finish9(q, my, (q.doit')
# tasks with blocks: also while the explanation is read (U.skip puts the picture back first)
r('U.ok = function () { return !U.busy && !paused && my === run; };\n    U.stop = function () { if (U.re) { U.re = false; player.pause(); LITK = ""; if (player.onended) player.onended(); } };', """U.ok = function (i) { return (!U.busy || !!U.skip && i !== U.bad) && !paused && my === run; };
    U.stop = function () { hush32(); if (U.skip) { var f = U.skip; U.skip = null; U.busy = false; f(); U.T.ready = true; caption(q.ask[1], q.ask[2]); U.hint(); } };""")
i0 = s.index('    U.no = function (no, ms, back) { SFX.buzz(); caption(no[1], no[2]); wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; if (back) back(); wait('); i1 = s.index('\n', i0)
s = s[:i0] + """    U.no = function (no, ms, back, i) {
      SFX.buzz(); caption(no[1], no[2]); U.bad = i;
      wait(function () {
        if (my !== run) return; say(no[0], function () { U.skip = null; if (back) back(); U.busy = true; wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); U.busy = false; U.T.ready = true; U.T.again = (U.T.again || 0) + 1; U.hint(); say(q.ask[0], function () {}); }, 400); }); var me = SAYN;
        wait(function () { if (my === run && me === SAYN && U.busy) U.skip = function () { if (back) back(); }; }, 350);
      }, ms || 0);
    };""" + s[i1:]
# pictures to tap
r('if (re) { re = false; player.pause(); LITK = ""; if (player.onended) player.onended(); } busy = true; T.ready = false; chEl.innerHTML = ""; e.classList.remove("wig9");', 'hush32(); if (skip) { var f0 = skip; skip = null; f0(); } last = i; busy = true; T.ready = false; chEl.innerHTML = ""; e.classList.remove("wig9");')
r('if (q.at0) q.at = q.at0(); LM.sc = null; var re = false;', 'if (q.at0) q.at = q.at0(); LM.sc = null; var skip = null, last = -1;')
r("""return; say(no[0], function () { if (my !== run) return; if (q.back) q.back(i); var z = $(q.items[i]); if (z) { z.firstChild.classList.remove("shr13"); if (!q.tp) put(z, 0, 0, 350); z.classList.add("offT"); } wait(""", """return; function back() { if (q.back) q.back(i); var z = $(q.items[i]); if (z) { z.firstChild.classList.remove("shr13"); if (!q.tp) put(z, 0, 0, 350); z.classList.add("offT"); } } var me; wait(function () { if (my === run && me === SAYN && busy) skip = back; }, 350); say(no[0], function () { if (my !== run) return; skip = null; back(); wait(""")
r("""+ q.hint + "</div>"; re = true; say(q.ask[0], function () { re = false; }); }, 400); }); }, mb);""", """+ q.hint + "</div>"; say(q.ask[0], function () {}); }, 400); }); me = SAYN; }, mb);""")
r('if (busy || paused || e.classList.contains("offT")) return; ev.preventDefault();\n        if (q.tp)', 'if (busy && (!skip || i === last) || my !== run || paused || e.classList.contains("offT")) return; ev.preventDefault();\n        if (q.tp)')
assert s.count('if (re)') <= 1, s.count('if (re)')
# audio, word timings, speakers, lengths
A = {}; SPK = {}; DUR = {}
for l in ([] if SCAN else open(D + 'lines.txt')):
    if not l.strip(): continue
    k, sp, t = l.strip().split('|', 2); SPK[k] = sp
    A[k] = ('audio/' + ID + '/L-' + k + '.mp3') if SITE else 'data:audio/mpeg;base64,' + base64.b64encode(open(D + k + '.mp3', 'rb').read()).decode()
    DUR[k] = int(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', D + k + '.mp3']).decode().strip()) * 1000)
W = json.load(open(D + 'wb.json') if not SCAN else __import__('io').StringIO('{}')); W = {k: v for k, v in W.items() if not k.startswith('_') and k in SPK}
NUM = 'zero one two three four five six seven eight nine 0 1 2 3 4 5 6 7 8 9'.split()
for k in W:  # a ZIP code is read digit by digit but it is one word on the screen
    v = W[k]; o = []; i = 0
    o = v  # numbers are counted one by one here
    W[k] = o
for k in W:  # "12 Hill Street, Austin" can come back as one piece: share its time between the words
    v = W[k]; o = []
    for i, x in enumerate(v):
        w = re.findall(r"[A-Za-z0-9']+", x[0]) or [x[0]]
        if len(w) == 1: o.append([w[0], x[1]]); continue
        end = v[i + 1][1] if i + 1 < len(v) else x[1] + 620 * len(w); sp = min(620, (end - x[1]) / len(w)); o += [[t, int(x[1] + sp * j)] for j, t in enumerate(w)]
    W[k] = o
json.dump(W, open('wbm.json', 'w'))
s = re.sub(r'  var AUDIO = \{.*', lambda m: '  var AUDIO = ' + json.dumps(A) + ';', s, count=1)
s = re.sub(r'  var WB = \{.*', lambda m: '  var WB = ' + json.dumps(W, separators=(',', ':')) + ';', s, count=1)
s = re.sub(r'  var SPK = \{.*', lambda m: '  var SPK = ' + json.dumps(SPK) + ';  // t = Bolt, m = Mo, a = Kim', s, count=1)
r('  var DUR = /*DUR*/{};', '  var DUR = ' + json.dumps(DUR) + ';')
assert 'g3-verb-tenses' not in s, [m.start() for m in re.finditer('g3-verb-tenses', s)][:3]
r('  function name13(L, n) {', '  function name13(L, n) { return "";', 3)
# the site uses its own fonts: Google Fonts is blocked in mainland China
if SITE: s = re.sub(r'<link[^>]*fonts\.googleapis\.com/css2[^>]*>', '<link href="/fonts/fonts.css" rel="stylesheet">', re.sub(r'<link rel="preconnect"[^>]*fonts\.[^>]*>\n?', '', s)); assert 'fonts.googleapis' not in s and '/fonts/fonts.css' in s
if SITE:
    os.makedirs('/home/user/learningenglishfun/site/english/audio/' + ID, exist_ok=True)
    for k in A: subprocess.run(['cp', D + k + '.mp3', '/home/user/learningenglishfun/site/english/audio/' + ID + '/L-' + k + '.mp3'], check=True)
    open('/home/user/learningenglishfun/site/english/' + ID + '-lesson.html', 'w').write(s)
else:
    F = '/home/user/learningenglishfun/site/fonts/'  # the preview file carries the fonts itself
    s = s.replace('<link href="/fonts/fonts.css" rel="stylesheet">', '<style>' + re.sub(r'url\(([\w-]+\.woff2)\)', lambda m: 'url(data:font/woff2;base64,' + base64.b64encode(open(F + m.group(1), 'rb').read()).decode() + ')', open(F + 'fonts.css').read()) + '</style>')
    s = s.replace('  function lit33(', '  window.__E = function (c) { return eval(c); }; window.__S = function () { return [S, SPK9, XL13]; }; window.__ev = function (c) { return eval(c); };\n  function lit33(', 1)
    s = s.replace('src="../', 'src="https://www.learning-english-fun.com/')
    open('scan.html' if SCAN else 'lesson.html', 'w').write(s)
print(len(s) // 1024, 'KB')
