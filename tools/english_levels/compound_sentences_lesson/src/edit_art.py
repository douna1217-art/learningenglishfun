import re
p='art_bike_lesson.js'; s=open('../tbl.floats/art_bike_lesson.js').read()
def cut(a,b):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+s[j:]
cut('  // the road turns: a new street','  /* ---------- halves ---------- */')
cut('  function pool22(','  // two friends on one float')
cut('  function hot22(','  function flk22(')
s=re.sub(r'  function (flk22|cold22|cld22)\(.*\n','',s)
s=re.sub(r'  function steer22\(.*\n','',s)
cut('  /* ---------- a clue: the sentence and the cloth','  var CY22 = 126;')
cut('  /* ---------- put "and" or "but" on the joint','  /* ---------- which one is a compound sentence')
cut('  /* ---------- choose the road','  function act9Task(')
# stage
i=s.index('  function st22(o) {'); j=s.index('  function ride22(',i)
s=s[:i]+'''  // cam holds the world and the performers: cam22(x, y, s) goes close to the point (x, y); front: something in front of Mo and Bolt (a desk)
  function st22(o) {
    o = o || {}; LM.sc = null;
    show(svg('<rect width="600" height="330" fill="#BFE8FF"/><g id="cam" class="cam22"><g id="wld">' + (o.w || wld22(o.p)) + '</g><g id="grp">' + (o.grp || "") + '</g></g><g id="cst">' + (o.cast == null ? cast22() : o.cast) + '</g><g id="frt">' + (o.front || "") + '</g><g id="act">' + (o.act || "") + '</g><g id="ui">' + (o.ui || "") + '</g><g id="its">' + (o.its || "") + '</g><g id="sb"></g><g id="fx"></g>')); board(false); cls("sv", "stop22", !o.ride);
    if (o.cam) cam22(o.cam[0], o.cam[1], o.cam[2], 0);
  }
  function cam22(x, y, s, ms) { var e = $("cam"); if (!e) return; s = s || 1; var a = s === 1 ? 0 : Math.min(0, Math.max(600 - 600 * s, 300 - x * s)), b = s === 1 ? 0 : Math.min(0, Math.max(330 - 330 * s, 190 - y * s)); e.style.transition = ms === 0 ? "none" : "transform " + (ms || 800) + "ms ease-in-out"; if (ms !== 0) void e.getBoundingClientRect(); e.style.transform = "translate(" + a + "px," + b + "px) scale(" + s + ")"; }
'''+s[j:]
s=s.replace('  function T22(a, b, t, o) { return tan22("t1", 300, 306, SX22, a, b, t, o); }','  function T22(a, b, t, o) { return tan22("t1", 300, 306, SX22, a, b, t, o); }\n  function F22(o) { o.w = stre22({ flags: 1 }) + (o.ride ? pass22() : ""); return st22(o); } // channel 2: the parade street by day')
# half: floats only
s=s.replace('st22({ cast: \'<g id="moH">','F22({ cast: \'<g id="moH">').replace('st22({ ride: 1, grp: T22(A[0], B[ans][0], t, { k: t }) }); rs22(A[1], t, B[ans][1]); SFX.click(); if (t === "but") turn22(o.p || "park"); else setG("sgn", sign22(t)); return t === "but" ? 900 : 300;','F22({ ride: 1, grp: T22(A[0], B[ans][0], t, { k: t }) }); rs22(A[1], t, B[ans][1]); SFX.click(); return 300;')
# vote in the night street
s=s.replace('st22({ grp: hid22(0.92) + crumbs22(), its: [0, 1, 2, 3]','N22({ grp: hid22(0.92) + crumbs22(), its: [0, 1, 2, 3]')
# cards: any channel
s=s.replace('function CROSS22(key, en, zh, S3, need, ok, okzh, nos, onok) {','function CROSS22(key, en, zh, S3, need, ok, okzh, nos, onok, wd) {').replace('st22({ grp: hid22(0.74), its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, vote22(i, 0, CY22)); }).join("") }); $("its")','wd({ its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, vote22(i, 0, CY22)); }).join("") }); $("its")')
# quiz rows are big buttons
i=s.index('  function rwp22('); j=s.index('\n',i)
s=s[:i]+'''  function rwp22(i, c, dn) { var y = 34 + i * 51, d = dn ? 6 : 0; return '<rect x="66" y="' + (y - 16) + '" width="468" height="44" rx="14" fill="' + K19 + '"/><g transform="translate(0 ' + d + ')"><rect x="70" y="' + (y - 23) + '" width="460" height="42" rx="13" fill="#fff"' + s19(c || "#F5A623", c ? 7 : 5) + "/>" + tt9(PQ22[i], 300, y + 8, 28, K19, 700) + "</g>"; }'''+s[j:]
s=s.replace('a === "cross" ? crossTask22(q, cb) :','a === "cross" ? crossTask22(q, cb) : a === "torch" ? torchTask22(q, cb) : a === "cut" ? cutTask22(q, cb) :')
# rest: a park
s=s.replace('st22({ ride: 1, grp: solb22(who22("Ben")("", ""), who22("Mia")("", "")) });','st22({ ride: 1, p: "garden", grp: solb22(who22("Ben")("", ""), who22("Mia")("", "")) });')
s=s.replace('The Float Parade, the lesson: street, sentences and tasks (the bike itself comes from tb/bike.js)','The Float Parade, the lesson: channels, sentences and tasks (floats and the long bike: tb/bike.js; the channels: ch/chan.js)')
new=open('/tmp/claude-0/s/080531626677/scratchpad/new_art.js').read()
k=s.index('  function speakerEl(key)')
s=s[:k]+new+s[k:]
open(p,'w').write(s)
b=open('build.py').read()
if 'chan.js' not in b:
    b=b.replace("open('../tb/bike.js').read() +","open('../tb/bike.js').read() + open('../ch/chan.js').read() +").replace("open('../tb/bike.css').read() +","open('../tb/bike.css').read() + open('../ch/chan.css').read() +").replace("at the bike parade.","at the float parade.")
    open('build.py','w').write(b)

s=open('art_bike_lesson.js').read(); s=s.replace('solb22(who22("Ben")("", ""), who22("Mia")("", ""))','solb22("Ben", "Mia")').replace("long22([a, b], 88)","rid22([a, b], 88)"); open('art_bike_lesson.js','w').write(s)
