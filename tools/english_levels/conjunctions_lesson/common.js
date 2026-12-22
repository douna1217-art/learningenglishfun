  /* ===================== Joining words lessons (two levels): the shared parts ===================== */
  function board(on) { var b = $("board"); if (b) b.innerHTML = ""; document.body.classList.toggle("withBoard", !!on); }
  var C1 = ["#1F9E5A", "#DDF7E8"], C2 = ["#C23A6B", "#FFE0EA"], C3 = ["#B07A00", "#FFF1C7"], C4 = ["#2F6FD6", "#DCE9FF"], C5 = ["#7A4FD8", "#ECE3FF"], C6 = ["#0E7C86", "#D6F3F5"], C7 = ["#C2540A", "#FFE6D1"];
  var WC9 = { and: C1, but: C2, or: C3, so: C4, because: C5, when: C6, "if": C7, If: C7 };
  var PM9 = { and: "one more", but: "a surprise", or: "a choice", so: "what happens next", because: "why", when: "the time", "if": "maybe" };
  // the words learned so far: small, each with a little flag; only the word we learn now is big
  var PINS = [];
  function flagS(c, anim) { return '<svg class="fg9' + (anim ? " new" : "") + '" viewBox="0 0 20 26"><path d="M3 25 V2" stroke="#5B6B86" stroke-width="3"/><path d="M4 2 H19 L14 8 L19 14 H4Z" fill="' + c + '" stroke="#1E2A4A" stroke-width="1.5"/></svg>'; }
  function pins(n, cur, anim) {
    var b = $("board"); board(n > 0 || cur); if (!b) return; if (!n && !cur) return;
    for (var i = 0; i < n; i++) { var c = WC9[PINS[i]], e = document.createElement("div"); e.className = "pin sm9" + (anim && i === n - 1 ? " new" : ""); e.style.borderColor = c[0]; e.style.background = c[1]; e.innerHTML = '<div class="pw">' + flagS(c[0], anim && i === n - 1) + '<b style="color:' + c[0] + '">' + PINS[i] + "</b></div>"; b.appendChild(e); }
    if (cur) { var c2 = WC9[cur], f = document.createElement("div"); f.className = "pin cur9"; f.style.borderColor = c2[0]; f.style.background = c2[1]; f.innerHTML = '<div class="pw"><b style="color:' + c2[0] + '">' + cur + '</b></div><div class="pr" style="color:' + c2[0] + '">' + PM9[cur] + "</div>"; b.appendChild(f); }
    if (anim) SFX.ding();
  }
  function idx(w) { return PINS.indexOf(w); }
  POS.wood = { c: "#A86F36", l: "#FFE3B8", d: "#1E2A4A" }; POS.sun9 = { c: "#F0A000", l: "#FFF1B8", d: "#1E2A4A" }; POS.rain9 = { c: "#2F86D6", l: "#DCE9FF", d: "#1E2A4A" };
  function clean() { ["iL", "iR"].forEach(function (i) { var e = $(i); if (e) { e.style.transition = "none"; e.style.transform = "translate(0px,0px)"; e.classList.remove("nod9", "tilt9"); } }); rm("bub9"); rm("sent"); rm("mean"); rm("ask9b"); setG("ui", ""); setG("trav", ""); setG("dip", ""); noPlank(); bds("", ""); sky9(0); }
  // a big card that says what a word means: the word, the meaning, the Chinese
  function means(word, en, zh) {
    clean(); act(""); var c = WC9[word], w = Math.max(250, en.length * 11.5 + 40);
    add('<g id="mean"><g class="pop"><rect x="' + (300 - w / 2) + '" y="10" width="' + w + '" height="104" rx="18" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="4"/>' + txt9(word, 300, 47, 34, c[0], 800) + txt9(en, 300, 76, 20, 0, 600) + txt9(zh, 300, 102, 18, "#4A5878") + "</g></g>");
    plank(word); SFX.chime();
  }
  // planks shown for a moment at the top (they go away with the next step)
  function demo9(x, w) { var u = $("ui"), g; if (!u) return; g = document.createElementNS(NS, "g"); g.setAttribute("transform", "translate(" + x + " 50)"); g.innerHTML = '<g class="pop">' + plankIn(w) + "</g>"; u.appendChild(g); SFX.pop(); }
  function wd(w) { return '<tspan fill="' + WC9[w][0] + '" font-weight="800">' + w + "</tspan>"; }
  // the picture above an island. a = pops in
  function pcAt(side, key) { return '<g id="pc' + side + '" class="mv" style="transform:translate(0px,0px)"><g class="pop">' + pic9("p9" + side + key, side === "L" ? LX : RX, 118, 0.98, key) + "</g></g>"; }
  function pcs(side, key) { rm("pc" + side); if (key) actAdd(pcAt(side, key)); }
  function cap9(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function nw(t) { return (plain(t).match(/[A-Za-z']+/g) || []).length; }
  // the i-th spoken word of a line starts at …
  function wI(key, i) { var L = WB[key] || []; return i < L.length ? L[i][1] + 120 : (DUR[key] || 3000); }
  function hold9(ms) { later(function () { holdUntil = vnow() + ms; }, 0); }

  /* ---------- an example: first two short sentences, then the word joins them, then Mo walks over ----------
     o = { L, R (no full stop), pl, pr (pictures), zh, pre (words said before), end (". ? !"), cm (comma), act (own pictures), q9 (both halves are questions) } */
  function EX(key, word, o) {
    var e = o.end || ".", R = o.R, L = o.L, cm = o.cm === false ? "" : ",", s1 = o.say1 || (L + (o.q ? "?" : ".") + " " + cap9(R) + (o.q ? "?" : e)), n1 = nw(L), n2 = nw(R), t1 = nw(s1);
    var en = s1 + " <br>" + L + cm + " <b>" + word + "</b> " + R + e;
    return [key, en, o.zh, function () {
      clean(); pins(idx(word), word); act(""); mo9(HOMEX); if (o.sky) sky9(o.sky);
      var a = o.cl == null ? 0 : o.cl, b = o.cr == null ? n1 : o.cr, p = o.q ? "?" : ".";
      later(function () { pcs("L", o.pl); bd("L", L + p); SFX.pop(); if (o.onL) o.onL(); }, wI(key, a));
      later(function () { pcs("R", o.pr); bd("R", cap9(R) + (o.q ? "?" : e)); SFX.pop(); if (o.onR) o.onR(); }, wI(key, b));
      later(function () { bd("L", L + cm); bd("R", R + e); cls("iL", "nod9"); }, wI(key, t1) - 60);
      later(function () { plank(word); }, wI(key, t1 + n1) - 300);
      later(function () { cls("iR", "nod9"); }, wI(key, t1 + n1 + 1));
      later(function () { carry(430, 1500); }, (DUR[key] || 4000) - 100);
      hold9((DUR[key] || 4000) + 2100);
    }];
  }
  // the little line to remember, and the flag goes up
  function MEM(key, word, en, zh) {
    return [key, en, zh, function () {
      clean(); pins(idx(word), word); act(""); mo9(150); var c = WC9[word], t = plain(en), w = t.length * 14 + 60;
      add('<g id="mean"><g class="pop"><rect x="' + (300 - w / 2) + '" y="26" width="' + w + '" height="62" rx="20" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="5"/>' + txt9(t.replace(/^(\w+)/, '<tspan fill="' + c[0] + '" font-weight="800">$1</tspan>'), 300, 67, 27) + "</g></g>");
      actAdd('<path d="M478 246 V120" stroke="#5B6B86" stroke-width="6" stroke-linecap="round"/><g id="fl9" class="mv" style="transform:translate(478px,232px)"><path d="M0 -24 H78 L62 0 L78 24 H0Z" fill="' + c[0] + '" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/>' + txt9(word, 32, 8, word.length > 4 ? 16 : 25, "#fff", 800) + "</g>");
      plank(word, true); later(function () { moveTo("fl9", 478, 146, 1, 900); SFX.whoosh(); }, 500); later(function () { SFX.cheer(); pins(idx(word) + 1, 0, true); hop("mo9"); sparkle(510, 146); }, 1500); hold9(Math.max(DUR[key] || 2000, 2300) + 700);
    }];
  }

  /* ---------- the planks to pick from stand in the middle, over the gap ---------- */
  function chipOf(l) { var s = $("sent"), c = null; if (s) Array.prototype.forEach.call(s.children, function (x) { if (x.textContent.toLowerCase() === l.toLowerCase()) c = x; }); return c; }
  function planks9(opts, y0) { rm("sent"); var h = '<g id="sent">', st = opts.length > 2 ? 46 : 54; opts.forEach(function (o, i) { h += '<g><g transform="translate(300 ' + (y0 + i * st) + ')"><g class="pop">' + plankIn(o) + "</g></g></g>"; }); add(h + "</g>"); $("sent").setAttribute("data-hint", "Pick a plank for the bridge <small>选一块木板，把桥搭好</small>"); }
  function flyPlank(l) { var c = chipOf(l), b = c && c.getBBox(); PLW = l; setG("pk", '<g id="pl" class="mv" style="transform:translate(' + (b ? b.x + b.width / 2 : 300) + "px," + (b ? b.y + 14 : 60) + 'px)"><g id="plr">' + plankIn(l) + "</g></g>"); SFX.whoosh(); later(function () { moveTo("pl", 300, GY, 0, 380); }, 20); later(function () { SFX.tap(); }, 400); return c; }
  function ask9(l, r, opts, html, ask, y0) {
    clean(); bds(l, r); act(html); mo9(HOMEX); buoy(); planks9(opts, ask ? 58 : y0 || 16); if (ask) askB(ask);
    }
  // the question the bridge must answer: a yellow card at the top (Why … ? / When … ? / Maybe …)
  function askB(t) { rm("ask9b"); var fs = Math.min(20, 178 / (t.length * 0.52)); if (t.length > 20) { var m = t.lastIndexOf(" ", Math.ceil(t.length / 2) + 1), a = t.slice(0, m), b = t.slice(m + 1); add('<g id="ask9b"><g class="pop"><rect x="221" y="4" width="158" height="48" rx="12" fill="#FFF1C7" stroke="#F0A000" stroke-width="3"/>' + txt9(a, 300, 24, Math.min(17, 146 / (a.length * 0.54)).toFixed(1)) + txt9(b, 300, 44, Math.min(17, 146 / (b.length * 0.54)).toFixed(1)) + "</g></g>"); } else add('<g id="ask9b"><g class="pop"><rect x="221" y="8" width="158" height="40" rx="12" fill="#FFF1C7" stroke="#F0A000" stroke-width="3"/>' + txt9(t, 300, 34, Math.min(19, 146 / (t.length * 0.54)).toFixed(1)) + "</g></g>"); }
  // after the pick: a wrong plank throws Mo up; the right plank carries Mo over
  function q9(opts, ans, ok, no, doit, stay) {
    return { opts: opts, ans: ans, ok: ok, no: no, after: function (good, l) {
      if (!good) { flyPlank(l); SFX.buzz(); seesaw(450); return 1900; }
      var c = flyPlank(l); if (c) c.style.visibility = "hidden";
      later(function () { rm("sent"); chEl.innerHTML = ""; SFX.ding(); sparkle(300, GY); if (!stay) carry(430, 1500); if (doit) doit(); }, 430); return 1000;
    } };
  }
  /* put the word into the sentence. o = { L, R, end, cm, pl, pr, zh, ask, say, ok:[en,zh], no:[en,zh], html, doit, n (pins), fl (flags) } */
  function PW(key, word, opts, o) {
    var e = o.end || ".", cm = o.cm === false ? "" : ",", full = o.L + cm + " <b>" + word + "</b> " + o.R + e;
    return [key, (o.say ? o.say + " <br>" : "") + o.L + cm + " ____ " + o.R + e, o.zh, function () {
      if (o.fl != null) { board(false); flags9(o.fl); } else pins(o.n == null ? idx(word) : o.n, o.n == null ? word : 0);
      ask9(o.L + cm, o.R + e, opts, o.html || pcAt("L", o.pl) + pcAt("R", o.pr), o.ask, o.fl != null ? 42 : 0); if (o.go) o.go();
    }, q9(opts, opts.indexOf(word), [key + "ok", o.yes ? o.yes.replace("*", full) : "Yes! " + full, o.ok], [key + "no", "Whoops! " + o.no[0] + " Try again!", "哎呀！" + o.no[1] + "再试一次！"], function () { if (o.fl != null) up9(o.fl + 1); if (o.doit) o.doit(); })];
  }
  /* pick how the sentence goes on. o.opts = [[text, picture], [text, picture]]; pics = true: the buttons show the pictures */
  function PE(key, word, o) {
    var cm = o.cm === false ? "" : ",", g = o.opts[o.ans], q = {
      opts: o.opts.map(function (x, i) { return o.pics ? [x[0], pic9("op" + key + i, 0, -2.6, 0.455, x[1])] : x[0]; }), ans: o.ans,
      ok: [key + "ok", (o.yes || "Yes!") + " " + o.L + cm + " <b>" + word + "</b> " + g[0] + ".", o.ok], no: [key + "no", "Whoops! " + o.no[0] + " Try again!", "哎呀！" + o.no[1] + "再试一次！"],
      after: function (good) {
        var x = o.opts[good ? o.ans : 1 - o.ans]; pcs("R", x[1]); bd("R", x[0] + ".");
        if (!good) { SFX.buzz(); seesaw(700); later(function () { pcs("R", ""); bd("R", "____"); plank(word); }, 4100); return 2000; }
        SFX.ding(); sparkle(300, GY); carry(430, 1500); return 700;
      }
    };
    return [key, (o.say ? o.say + " <br>" : "") + o.L + cm + " <b>" + word + "</b> ____.", o.zh, function () { clean(); pins(idx(word), word); act(pcAt("L", o.pl)); mo9(HOMEX); bds(o.L + cm, "____"); plank(word, true); }, q];
  }
  // a rest: the child can stop here and go on another day
  function REST(key, en, zh) {
    return [key, en, zh, function () { clean(); act(""); mo9(150, GY, true); cls("mo9", "lie9"); actAdd(zzz(170, 170) + palm9L(486)); saveAt(scene + 1); SFX.chime(); }, { opts: ["I am ready! Go on! 继续"], free: true, ans: 0, oks: [[key + "g", "Good! Let's go on!", "好！我们继续！"]], after: function () { rm("zz"); cls("mo9", "lie9", false); hop("mo9"); SFX.ding(); return 300; } }];
  }
  function palm9L(x) { return '<g transform="translate(' + x + ' 246)"><path d="M-4 0 Q4 -56 -2 -112 L7 -112 Q13 -56 7 0Z" fill="#B5763A" stroke="#8A5A20" stroke-width="2"/><g fill="#2FB36B" stroke="#16733F" stroke-width="2"><path d="M2 -112 Q-36 -140 -58 -100 Q-26 -120 2 -112Z"/><path d="M2 -112 Q40 -140 62 -100 Q30 -120 2 -112Z"/><path d="M2 -112 Q-22 -100 -34 -70 Q-10 -96 2 -112Z"/><path d="M2 -112 Q26 -100 38 -70 Q14 -96 2 -112Z"/></g></g>'; }
  function saveAt(n) { try { if (n) localStorage.setItem("lef-lesson-" + LEVEL_ID, n); else localStorage.removeItem("lef-lesson-" + LEVEL_ID); } catch (e) {} }
  function savedAt() { try { return +localStorage.getItem("lef-lesson-" + LEVEL_ID) || 0; } catch (e) { return 0; } }
  function key9(t) { return t.replace(/[^A-Za-z']/g, "").toLowerCase(); }
  function talk9(x, y, t) { var w = t.length * 11 + 24; return '<g transform="translate(' + x + " " + y + ')"><g class="pop"><path d="M-6 12 l-6 18 l18 -16Z" fill="#fff" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/><rect x="' + (-w / 2) + '" y="-18" width="' + w + '" height="33" rx="13" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + txt9(t, 0, 7, 19) + "</g></g>"; }
  function tapIslands(l, r, hint) {
    bds("", ""); add('<g id="sent"><g>' + boardIn(LX, l) + "</g><g>" + boardIn(RX, r) + "</g></g>"); $("sent").setAttribute("data-hint", hint);
  }
  function THINGAT(k, x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + THING[k] + "</g>"; }
  function sky9(d) { var s = $("sky"); if (s) s.setAttribute("fill", d ? "#B8C9DC" : "#CDEBFF"); }
  function arrowOnly(c) { arrow9("", c); setG("arrt", ""); }
  function melt9() { later(function () { var t = $("icet"); if (!t) return; t.style.transition = "transform 1.6s ease-in"; t.style.transform = "translateY(10px) scale(1.15,.25)"; actAdd('<g class="mlt9">' + [[508, 196], [520, 206], [530, 194]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + ' q-6 12 0 16 q6 -4 0 -16Z" fill="#FF9EC0" stroke="#C23A6B" stroke-width="1.5"/>'; }).join("") + '</g><ellipse class="pop" cx="520" cy="246" rx="22" ry="5" fill="#FF9EC0" stroke="#C23A6B" stroke-width="2"/>'); SFX.splat(); }, 700); }
  function up9(n) { later(function () { flags9(n); SFX.chime(); }, 1300); }
  function flyFrog() { return '<path d="M0 -26 V-10" stroke="#5B6B86" stroke-width="2"/><ellipse cy="-38" rx="13" ry="15" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2.5"/>' + frog(0, 36, 0.95); }
  function lit9(w) { return function () { $("pr_" + w).classList.add("lit"); SFX.pop(); }; }
  function row9(z) { var c = WC9[z[0]]; return '<div class="prow" id="pr_' + z[0] + '" style="border-color:' + c[0] + ";background:" + c[1] + '"><div class="pn" style="color:' + c[0] + '">' + z[0] + '<small style="color:#4A5878;font-weight:700">' + z[1] + '</small></div><div class="pt"><span><b style="color:' + c[0] + '">' + z[2] + '</b></span><span class="tk">' + z[3].replace("<b>", '<b style="color:' + c[0] + '">') + "</span></div></div>"; }
  function map9(top, sub, rows) { $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-52 -186 112 190">' + prof(0, 0, 1) + "</svg>Bolt's BRIDGE MAP</div>" + '<div class="tm9">' + top + " <small>" + sub + "</small></div>" + rows.map(row9).join(""); SFX.ding(); }
  // the party: table, balloons, dancing friends
  function party9(happy) {
    clean(); setG("far", ""); board(false); flags9(5); var W = function (h, d) { return happy ? moving("hopr", h, d) : h; };
    act(balloons9([70, 108, 214, 372, 430, 580], 82) + W(mia(92, null, 0.78)) + W(ben(212, null, 0.78), 0.2) + W(kim(456, null, 0.78), 0.1) + '<path d="M486 212 H548 V218 H486Z M494 218 V246 M540 218 V246" fill="#B5763A" stroke="#8A5A20" stroke-width="4"/>' + W(dog("dg0", 576, GY, 0.55), 0.3));
  }
  function team9(x, title, zh, ws, wide) {
    var c = "#1E2A4A", h = '<g transform="translate(' + x + ' 8)"><rect x="-150" y="0" width="300" height="150" rx="18" fill="#fff" stroke="' + c + '" stroke-width="4"/>' + txt9(title, 0, 27, 22, c) + txt9(zh, 0, 50, 17, "#4A5878");
    ws.forEach(function (w, i) { var four = ws.length === 4; h += '<g transform="translate(' + (four ? (i % 2 ? 66 : -66) : [-66, 66, 0][i]) + " " + (60 + (i >> 1) * 44) + ')"><g id="tm_' + w + '"><g>' + plankIn(w) + "</g></g></g>"; }); return h + "</g>";
  }
  function arrowAt(x, y, c) { return '<g transform="translate(' + x + " " + y + ')"><g class="nod9"><path d="M-52 -9 H18 V-24 L54 0 L18 24 V9 H-52Z" fill="' + c + '" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/></g></g>'; }
  // a tower of blocks on the right island, and how it falls
  function towerR(x) { return tower9(x); }
  function towerDown() { for (var i = 0; i < 5; i++) moveTo("bk" + i, 400 + i * 24, GY, 1, 380 + i * 90); SFX.clang(); }
