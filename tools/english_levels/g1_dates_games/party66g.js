  /* ---------- between the games: on tiptoe behind the hedge, and Mo walks by ---------- */
  var FL66 = [["To the fair!", "去游乐场！"], ["To the taxi!", "去坐出租车！"], ["Back home!", "回家去！"]];
  function hdg66() { var i, d = "M0 330 V236"; for (i = 0; i < 10; i++) d += " q30 -26 60 0"; return '<path d="' + d + ' V330Z" fill="#4FAE5B"' + s19("#1F6B2A", 6) + "/>" + [40, 130, 210, 320, 410, 520].map(function (x, i) { return '<path d="M' + x + " " + (266 + i % 2 * 20) + ' q12 -12 24 0"' + ' fill="none"' + s19("#2F8540", 5) + "/>"; }).join(""); }
  // what the two carry: a tray (or the strings) with a hand of Ben and a hand of Mia on it
  function car66(i, x, y) { return [[-1, "#2F6FD6"], [1, "#8B5AD6"]].map(function (a) { var h = i === 1 ? 5 : 32; return '<path d="M' + (x + a[0] * 38).toFixed(1) + " 262 L" + (x + a[0] * h).toFixed(1) + " " + (y + 5).toFixed(1) + '" fill="none"' + s19("#1E2A4A", 15) + '/><path d="M' + (x + a[0] * 38).toFixed(1) + " 262 L" + (x + a[0] * h).toFixed(1) + " " + (y + 5).toFixed(1) + '" fill="none"' + s19(a[1], 9) + "/>"; }).join("") + (i === 1 ? "" : '<path d="M' + (x - 38).toFixed(1) + " " + y.toFixed(1) + ' h76"' + s19("#8A5628", 7) + "/>") + gAt(x, y - (i === 1 ? 0 : 3), i === 1 ? 0.7 : 0.6, i === 0 ? cke66(4) : i === 1 ? bun66(3) : gft66(76, 56, "#E5324E", "#FFD84D")) + [-1, 1].map(function (a) { return '<circle cx="' + (x + a * (i === 1 ? 5 : 32)).toFixed(1) + '" cy="' + (y + 4).toFixed(1) + '" r="7" fill="#F6C9A0"' + s19("#1E2A4A", 3) + "/>"; }).join(""); }
  function fly66(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var N = FL66[i], n = 0; gtitle.innerHTML = "<b>🤫 " + N[0] + "</b><span>" + N[1] + "</span>"; world('<g pointer-events="none">' + (i === 0 ? R30(0, 0, 600, 330, 0, "#FFB27A") + '<circle cx="470" cy="190" r="40" fill="#FFE14D"/>' : i === 1 ? R30(0, 0, 600, 330, 0, "#1C2350") + str65([[60, 90], [200, 60], [420, 80], [560, 120]]) + gAt(480, 90, 0.8, mon65(30)) : R30(0, 0, 600, 330, 0, "#BDE6FF") + cld64(140, 90, 0.7) + cld64(470, 80, 0.6)) + "</g>" + lay59(["fr", "hg", "mo", "st"])); in28("hg", hdg66()); in28("st", bar66([4, 8, 12][i])); pn31("<b>Tiptoe with your friends!</b>", N[1]); var end = wait60(2, cb); say("f" + (i + 1), end);
    run37(T(3600), function (u) { var k = Math.floor(u * 12), x = mix47(-300, 640, u); if (k > n) { n = k; bz(900 + 120 * (k % 2), 0, 0.03, "sine", 0.14); }
      in28("fr", [["Ben", -14], ["Mia", 96], ["Bolt", 176], ["Zuzu", 268]].map(function (q, j) { return gAt(x + q[1], 296 - 14 * Math.abs(Math.sin(u * 19 + j * 1.2)), 0.96, pfr66(q[0]) + (q[0] === "Zuzu" ? "" : gAt(0, [-94, -94, -104][j] || 0, 0.8, hat66(hatc66(j))))); }).join("") + car66(i, x + 41, 208 - 8 * Math.abs(Math.sin(u * 19))));
      in28("mo", flp65(mo28({}), mix47(640, -60, u), 326, 0.86)); }, end);
  }
  /* ---------- the ending: two locks, the party, the box of Mo; then the child packs an own box ---------- */
  var DY66 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], TH66 = ["a star", "a picture", "cheese"];
  function own() { return my17.b || (my17.b = { t: 0, m: 4, d: 14 }); }
  function lab66() { var b = own(); return ["Open on", MON66[b.m] + " " + b.d + ", 2027."]; }
  // the own box; its label is as wide as the date needs. o: open, lock
  function obx66(o) { o = o || {}; var L = lab66(), fs = Math.min(21, 148 / wd20(L[1], 1)); return box66({ open: o.open, "in": o.open && !o.no ? gAt(0, -92, 0.9, own66(own().t)) : "", lab: 0 }) + (o.nol ? "" : R30(-80, -86, 160, 58, 6, "#FFFDF3", "#8A5628", 4) + tt9(L[0], 0, -63, 20, K19, 800) + tt9(L[1], 0, -39, fs, K19, 800)) + (o.lock ? gAt(0, -112, 0.7, lok66(0, "", "comma")) : ""); }
  function end66g(done) {
    run++; var my = run, B = 1, st = 0, open = false, O = [], X = [], Y = [], a = 0, b = 0, q = own(); ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🎁 The last door</b><span>最后一扇门</span>";
    function task(t, z) { var e = panel.querySelector(".task"); if (e) e.innerHTML = "<b>" + t + "</b><small>" + z + "</small>"; }
    world('<g id="bg" pointer-events="none"></g>' + lay59(["pc", "se"]) + '<g id="tp"></g>' + lay59(["fly", "fx", "st", "sf"])); in28("st", bar66(16)); pn31("<b>The last door! Tap the two locks!</b>", "最后一扇门有两把锁，点一点，把它们打开！"); door();
    function door() {
      in28("bg", R30(0, 0, 600, 330, 0, "#5A4B8C") + R30(0, 276, 600, 54, 0, "#3A2F5A") + '<path d="M0 276 H600"' + s19("#2B2142", 6) + "/>"); vl();
      X = [300 - 46 * 0.98, 300 + 46 * 0.98]; Y = [206, 206]; O = ["Aa", ","]; in28("tp", [0, 1].map(function (i) { return '<g id="e' + i + '" class="tapc">' + hitAt(X[i], Y[i] - 4, 88, 116) + "</g>"; }).join("")); [0, 1].forEach(function (i) { ends37("e", i, lk); }); B = 0; say("g0");
    }
    function vl() { in28("pc", gAt(300, 206, 0.98, vlt66({ a: a, b: b }))); in28("se", gAt(300, 60, 1, wds66([(a ? "M" : "M") + "|ay", "5", ",", "2027", "."], { fs: 31, open: a ? {} : { 0: 1 }, hide: b ? undefined : 2, c: { 0: "month", 1: "day", 2: "comma", 3: "year" } }))); }
    function lk(i) { if (my !== run || locked() || B || (i ? b : a)) return; hush(); SFX.lok66(); if (i) b = 1; else a = 1; vl(); in28("e" + i, ""); if (a && b) { B = 1; in28("tp", ""); st = 1; later(opn, T(700)); } }
    function opn() {
      SFX.gig55(); say("g1", function () { SFX.eng40(); run37(T(900), function (v) { in28("pc", gAt(300, 206, 1, R30(0, 0, 0, 0, 0, "#000") + '<circle r="112" fill="#14172A"/>') + '<g transform="translate(' + (300 + 270 * es39(v)).toFixed(0) + " 206) rotate(" + (200 * es39(v)).toFixed(0) + ') scale(.98)">' + vlt66({ a: 1, b: 1 }) + "</g>" + flp65(mo28({}), mix47(-40, 150, v), 300, 0.92).replace("scale(-0.92 0.92)", "scale(.92)")); }, function () {
        in28("se", ""); run37(T(900), function (v) { in28("pc", '<circle cx="300" cy="206" r="112" fill="#14172A"/>' + gAt(mix47(150, 300, v), mix47(300, 286, v), 0.92, mo28({}))); }, function () {
          in28("pc", ""); in28("bg", prt66({ up: 1, h: '<g class="hop65">' + gAt(300, 316, 0.94, fr59("Mo", {})) + gAt(300, 230, 0.7, hat66("#E5324E")) + "</g>" })); in28("fx", gAt(258, 122, 1, '<g class="pop28">' + pl64("Surprise!", "exc", { fs: 46 }) + "</g>")); SFX.fanfare(); SFX.cheer(); confetti(80); later(function () { say("g2", box); }, T(500)); }); }); });
    }
    // who sent the box? the clue of the day taxi: Mo, one year ago
    function box() {
      in28("fx", ""); in28("bg", prt66({ up: 0, h: gAt(300, 320, 0.94, box66({})) + gAt(176, 320, 0.94, fr59("Mo", {})) })); SFX.rat66();
      later(function () { SFX.pop39(); in28("bg", prt66({ up: 0, h: gAt(300, 320, 0.94, box66({ open: 1, "in": gAt(0, -96, 1, che66(1)) })) + gAt(176, 320, 0.94, fr59("Mo", {})) })); in28("fx", gAt(300, 156, 0.8, stk66()) + gAt(150, 126, 1, R30(-116, -34, 232, 68, 8, "#FFFDF3", "#8A5628", 5) + tt9("Happy birthday, Mo!", 0, -6, 22, K19, 800) + tt9("From Mo", 0, 21, 22, K19, 800))); say("g3", function () {
        SFX.whoosh(); in28("fx", gAt(300, 156, 0.8, stk66()) + cue61("Yum! Very old cheese!", 156, 150, 176, 220, 22)); run37(T(1500), function (v) { var d = 640 * v * v; in28("bg", pty66([["Hum", 500, 300, 0.8], ["Dino", 400, 268, 0.7], ["Bolt", 440, 318, 0.82], ["Grandma", 500, 320, 0.82], ["Zuzu", 566, 318, 0.72]].map(function (p, i) { return gAt(p[1] + d, p[2] - 10 * Math.abs(Math.sin(v * 24 + i)), p[3], pfr66(p[0], { up: 1 })); }).join("") + [["Mia", 60], ["Ben", 132]].map(function (p, i) { return '<g transform="translate(' + (p[1] - d) + " " + (318 - 10 * Math.abs(Math.sin(v * 24 + i))) + ') scale(-.84 .84)">' + fr59(p[0], { run: 1 }) + "</g>"; }).join("") + gAt(300, 320, 0.94, box66({ open: 1, "in": gAt(0, -96, 1, che66(1)) })) + gAt(176, 320, 0.94, fr59("Mo", {})))); }, function () {}); say("g3m", function () { later(pack, T(500)); }); }); }, T(900));
    }
    function menu(h) { in28("tp", h); O.forEach(function (o, i) { ends37("e", i, pick); }); B = 0; }
    function pack() {
      st = 2; gtitle.innerHTML = "<b>🎁 Your own box</b><span>你自己的盒子</span>"; task("Pack your own box! What goes in?", "你也来准备一个盒子！放什么都可以！"); in28("fx", ""); in28("bg", R30(0, 0, 600, 330, 0, "#FFF0D2") + R30(0, 288, 600, 42, 0, "#E9B872")); in28("pc", gAt(300, 322, 0.8, box66({ open: 1, lab: 0 }))); O = TH66; X = [100, 300, 500]; Y = [116, 116, 116];
      say("g4"); menu(O.map(function (o, i) { return '<g id="e' + i + '" class="tapc">' + gAt(X[i], 116, 1, R30(-80, -64, 160, 128, 14, "#fff", ["#C98A00", "#2F6FD6", "#C98A00"][i], 5) + gAt(0, i === 0 ? 38 : 32, 0.9, own66(i)) + tt9(o, 0, 55, 20, K19, 800)) + "</g>"; }).join(""));
    }
    function sent(m, d) { if (m) return in28("se", sn66(["Open on", "September 10", ",", "2027", "."], 300, 60, { fs: 30, hide: 1, c: { 2: "comma", 3: "year" } })); in28("se", sn66(["Open on", MON66[q.m].charAt(0) + "|" + MON66[q.m].slice(1), String(q.d), ",", "2027", "."], 300, 60, { fs: 30, hide: m ? 1 : d ? 2 : undefined, c: { 1: "month", 2: "day", 3: "comma", 4: "year" } })); }
    function pick(i) {
      if (my !== run || locked() || B) return; hush(); SFX.pop39();
      if (st === 2) { B = 1; q.t = i; in28("tp", ""); run37(T(700), function (v) { in28("fly", gAt(mix47(X[i], 300, es39(v)), mix47(150, 236, v) - 40 * Math.sin(v * 3.14), 0.9, own66(i))); }, function () { in28("fly", ""); SFX.plop34(); in28("pc", gAt(300, 322, 0.92, obx66({ open: 1, nol: 1 }))); later(months, T(700)); if (i === 2) { SFX.sqz33(); } }); }
      else if (st === 3) { B = 1; q.m = i; q.d = 10; in28("tp", ""); say("om" + i, days); in28("se", sn66(["Open on", MON66[i].charAt(0) + "|" + MON66[i].slice(1), "10", ",", "2027", "."], 300, 60, { fs: 30, hide: 2, c: { 1: "month", 3: "comma", 4: "year" }, pop: 1 })); in28("pc", gAt(300, 250, 1.3, pag66(MON66[i], "?", "2027"))); }
    }
    function months() {
      st = 3; task("Tap a month!", "盒子哪个月才可以打开？选一个月！"); sent(1); in28("pc", ""); in28("bg", R30(0, 0, 600, 330, 0, "#FFF0D2")); O = MON66; X = MON66.map(function (_, i) { return 78 + i % 4 * 148; }); Y = MON66.map(function (_, i) { return 130 + Math.floor(i / 4) * 79; });
      say("g5"); menu(MON66.map(function (m, i) { return '<g id="e' + i + '" class="tapc">' + gAt(X[i], Y[i], 1, R30(-69, -34, 138, 68, 10, "#fff", DC66[i % 7], 5) + '<path d="M-66 -16 V-24 Q-66 -31 -59 -31 H59 Q66 -31 66 -24 V-16Z" fill="' + DC66[i % 7] + '"/>' + tt9(m, 0, 16, 25, K19, 800)) + hitAt(X[i], Y[i], 146, 78) + "</g>"; }).join(""));
    }
    // the day: only days that this month really has; the key locks the box
    function days() {
      st = 4; task("Pick a day! Then turn the key!", "按左右箭头选日期，再点钥匙，把盒子锁上！"); in28("tp", ""); in28("bg", R30(0, 0, 600, 330, 0, "#FFF0D2") + R30(0, 288, 600, 42, 0, "#E9B872")); O = ["-", "+", "key"]; X = [54, 290, 520]; Y = [200, 200, 292]; my17.pk = 1; dr();
      in28("tp", '<g id="e0" class="tapc">' + arr(54, -1) + '</g><g id="e1" class="tapc">' + arr(290, 1) + '</g><g id="e2" class="tapc">' + R30(458, 262, 124, 58, 14, "#FFF3B0", "#E08A00", 6) + gAt(516, 290, 1, key21()) + hitAt(520, 292, 130, 80) + "</g>"); [0, 1].forEach(function (i) { hld("e" + i, i ? 1 : -1); }); $("e2").addEventListener("click", key); B = 0; say("g6");
    }
    function arr(x, d) { return gAt(x, 200, 1, '<circle r="37" fill="#4A90E2"' + s19("#163E86", 6) + '/><path d="M' + -11 * d + " -17 L" + 14 * d + " 0 L" + -11 * d + ' 17Z" fill="#fff"' + s19("#fff", 4) + "/>") + hitAt(x, 200, 82, 90); }
    function dr() { sent(0); in28("pc", gAt(172, 206, 1.12, pag66(MON66[q.m], String(q.d), "2027")) + gAt(462, 254, 0.86, obx66({}))); }
    function step(d) { q.d = (q.d - 1 + d + DY66[q.m]) % DY66[q.m] + 1; bz(500 + q.d * 14, 0, 0.05, "triangle", 0.18); dr(); }
    // one tap is one day, holding runs on
    function hld(id, d) { var on = 0, tk = 0; $(id).addEventListener("pointerdown", function (e) { if (my !== run || locked() || B) return; e.preventDefault(); hush(); on = 1; var me = ++tk, n = 0; step(d); (function go() { later(function () { if (!on || me !== tk || B || my !== run) return; step(d); n++; go(); }, n ? 130 : 520); })(); }); ["pointerup", "pointercancel", "pointerleave"].forEach(function (z) { $(id).addEventListener(z, function () { on = 0; }); }); }
    function key() {
      if (my !== run || locked() || B) return; B = 1; st = 5; hush(); in28("tp", ""); sent(0); SFX.lok66(); in28("pc", gAt(300, 316, 1.36, obx66({ open: 1 }))); later(function () { SFX.clo55(); in28("pc", gAt(300, 316, 1.36, obx66({ lock: 1 }))); confetti(40); say("om" + q.m, function () { say("od" + q.d, function () { SFX.rat66(); in28("pc", '<g class="shk64">' + gAt(300, 316, 1.36, obx66({ lock: 1 })) + "</g>"); say("g7", function () { say("g8", function () { if (my !== run) return; open = true; nextBtn(function () { song66(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }); }); }); }, T(700));
    }
    window.__p = function () { return { can: my === run && !open && !B && !locked() && st < 5, open: open, X: X, Y: Y, O: O, st: st, d: q.d, m: q.m, n: st }; };
  }

  /* ---------- the conga. song_plain.mp3 (our own words and tune): one long line, every hand on the shoulders in front ---------- */
  var BT66 = 0.4, IN66 = 4, LT66 = [0, 8, 16, 30, 38];
  function arc66(x0, y0, x1, y1, c, d) { return '<path d="M' + x0.toFixed(1) + " " + y0.toFixed(1) + " Q" + ((x0 + x1) / 2).toFixed(1) + " " + (Math.max(y0, y1) + 9).toFixed(1) + " " + x1.toFixed(1) + " " + y1.toFixed(1) + '" fill="none"' + s19(d, 13) + '/><path d="M' + x0.toFixed(1) + " " + y0.toFixed(1) + " Q" + ((x0 + x1) / 2).toFixed(1) + " " + (Math.max(y0, y1) + 9).toFixed(1) + " " + x1.toFixed(1) + " " + y1.toFixed(1) + '" fill="none"' + s19(c, 7) + '/><circle cx="' + x1.toFixed(1) + '" cy="' + y1.toFixed(1) + '" r="6.500" fill="' + c + '"' + s19(d, 3.4) + "/>"; }
  // [who, how high the shoulder is, colour and line of the arm]; the first one leads
  var CG66 = [["Mo", 46, "#AEB8C8", "#5B6B86"], ["Mia", 54, "#8C5BD9", "#43208A"], ["Bolt", 50, "#5BC2BE", "#1E5E5C"], ["Ben", 54, "#2F6FD6", "#163E86"], ["Grandma", 46, "#A97AE0", "#5A2A9E"], ["Zuzu", 40, "#9B6BE0", "#4A2690"]];
  function cgl66(b, x0) {
    var s = "", P = CG66.map(function (q, i) { var kick = (b + 0.25) % 4 > 2.9 ? 1 : 0; return { x: x0 - i * 84 + 7 * Math.sin(b * 3.1416 / 1), y: 300 - 9 * Math.abs(Math.sin(b * 3.1416)) - kick * 7, a: 7 * Math.sin(b * 1.5708) }; });
    for (var i = CG66.length - 1; i >= 0; i--) { var q = CG66[i], p = P[i], w = q[0], h = w === "Mo" ? mo28({ run: 1 }) : w === "Mia" || w === "Ben" ? fr59(w, { run: 1 }) : w === "Grandma" ? gmas30({ run: 1 }) : pfr66(w, {}), top = { Mo: -92, Mia: -100, Bolt: -118, Ben: -98, Grandma: -96, Zuzu: -76 }[w]; s += gAt(p.x, p.y, 0.98, h + gAt(w === "Mo" || w === "Grandma" ? 4 : 0, top + 6, 0.7, hat66(hatc66(i)))); }
    for (i = CG66.length - 1; i > 0; i--) s += arc66(P[i].x + 8, P[i].y - CG66[i][1], P[i - 1].x - 14, P[i - 1].y - CG66[i - 1][1], CG66[i][2], CG66[i][3]); return s;
  }
  function dnc66(n, b, t) {
    var u = b % 2 < 1, h = pty66([0, 1, 2, 3].map(function (i) { return gAt([70, 168, 268, 372][i], 214 - 5 * Math.abs(Math.sin(b * 3.1416 + i)), 0.72, BND66[i](1)); }).join("") + gAt(524, 213, 0.78, box66({ open: n >= 3 })) + '<path d="M0 216 H600"' + s19("#8A5628", 9) + "/>");
    if (n >= 3) h += [0, 1, 2, 3, 4, 5].map(function (i) { var v = ((t * 0.9 + i * 0.41) % 2.4) / 2.4; return gAt(524 + (i - 2.5) * 34 * v, 112 - 74 * Math.sin(v * 2.6), 0.5, i % 3 === 0 ? own66(0) : i % 3 === 1 ? hat66(hatc66(i)) : bul66(["#FFE14D", "#7CE0C8"][i % 2])); }).join("");
    return h + '<g transform="translate(0 14)">' + cgl66(b, mix47(470, 512, 0.5 + 0.5 * Math.sin(t * 0.5))) + "</g>";
  }
  function song66(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, lz = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🪇 Party Day Conga</b><span>派对康加舞</span>";
    world('<g class="tapc" id="swt"><g id="ln"></g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["sgn", "fx"])); panel.innerHTML = '<div class="q"><div class="task">🪇 <b>Sing and dance the conga!</b><small>手搭肩膀，排成一条长龙！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) { var n = -1, i; if (b > -0.4 && b < 46.4) for (i = 0; i < LT66.length; i++) if (b >= LT66[i] - 0.3) n = i; if (n !== cur) { cur = n; if (n < 0) in28("sgn", ""); else { var W = [["M|onday", ",", "T|uesday", ",", "dance with me", "!"], ["Capital letters", ",", "one, two, three", "!"], ["M|ay", "5", ",", "2027", ",", "hip hooray", "!"], ["Open the box", ",", "it\u2019s party day", "!"], ["Open the box", ",", "it\u2019s party day", "!"]][n]; in28("sgn", sn66(W, 300, 42, { fs: 32, max: 584, pop: 1, c: [{ 0: "wday", 2: "wday", 4: "tell", 1: "plain", 3: "plain" }, { 0: "exc", 2: "tell" }, { 0: "month", 1: "day", 2: "comma", 3: "year", 4: "plain", 5: "tell" }, { 0: "exc", 2: "tell" }, { 0: "exc", 2: "tell" }][n] })); } } return n; }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT66 - IN66, t = Date.now(); if (!open && t - lz > 30) { lz = t; var n = words(b); in28("ln", dnc66(b > 46.4 ? 4 : n, b + 8, (b + 8) * BT66)); } if (b > 46.4 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; note(""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", dnc66(4, 0, 0)); note("🪇 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: the own box (a tap shakes it, it says: wait); then the teaser for the next level ---------- */
  function mine17() { return null; }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + pty66(gAt(300, 312, 1.4, obx66({ lock: 1 }))) + "</g>"; }
  function tzr66() { return '<div style="font-weight:800;margin-top:4px">Shake your box! <small>摇一摇你的盒子，它会说什么？</small></div><div id="tz49" style="visibility:hidden"><svg id="tzs" viewBox="0 0 420 176" style="width:100%;max-width:440px;display:block;margin:6px auto 0"></svg></div>'; }
  // the strange thing of the next level: a chocolate fish that is a cake
  function cfc66() { return R30(-62, -8, 124, 8, 4, "#fff", "#5B6B86", 4) + '<path d="M-44 -8 V-34 Q-44 -42 0 -42 Q44 -42 44 -34 V-8Z" fill="#FFB3C7"' + s19("#A81F52", 5) + '/><path d="M-44 -30 q11 11 22 0 t22 0 t22 0 t22 0" fill="none"' + s19("#fff", 6) + '/><path d="M-34 -62 Q-6 -92 26 -64 L46 -80 V-44 L26 -58 Q-6 -34 -34 -62Z" fill="#7A4A24"' + s19("#3F2410", 5) + '/><circle cx="-16" cy="-66" r="4.500" fill="#fff"/><path d="M2 -74 q8 11 0 22" fill="none"' + s19("#3F2410", 4) + "/>"; }
  function tz66() {
    var J = 0, fp = $("fp"); if (fp) fp.addEventListener("click", function () { J++; SFX.rat66(); fp.innerHTML = pty66('<g class="shk64">' + gAt(300, 312, 1.4, obx66({ lock: 1 })) + "</g>" + cue61("Wait!", 470, 90, 372, 160, 30)); });
    window.__fb = function () { return J; };
    function pic(c) { return R30(4, 4, 412, 168, 12, "#BDE6FF", "#33425E", 5) + '<path d="M8 140 H412 V166 Q412 168 408 168 H12 Q8 168 8 166Z" fill="#8CCB6B"/>' + gAt(66, 158, 0.86, fr59("Mia", { up: c < 1 })) + (c < 1 ? gAt(230, 158, 0.8, fr59("Bolt", {})) + cue61("Three things, please!", 210, 34, 92, 78, 18) : gAt(230, 158, 0.8, fr59("Bolt", { f: "laugh" })) + '<g class="' + (c > 1 ? "chm65" : "") + '">' + gAt(330, 156, 0.86, cfc66()) + "</g>" + (c > 1 ? tt9("?", 104, 66, 44, "#E5324E", 800) + tt9("?", 392, 72, 40, "#E5324E", 800) : "")); }
    later(function () { var e = $("tz49"); if (!e) return; in28("tzs", pic(0)); e.style.visibility = "visible"; say("tz1", function () { if (!$("tzs")) return; SFX.whoosh(); in28("tzs", pic(1)); say("tz2", function () { if (!$("tzs")) return; SFX.boi55(); in28("tzs", pic(2)); }); }); }, T(1400));
  }
  function her66() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + R30(0, 0, 600, 375, 0, "#1D2146") + R30(0, 300, 600, 75, 0, "#141733") + gar66(16) + '<ellipse cx="300" cy="316" rx="180" ry="44" fill="#FFF3B0"/>' + gAt(96, 332, 1.1, fr59("Mia", { up: 1 })) + gAt(96, 226, 0.9, hat66("#E5324E")) + gAt(508, 332, 1.1, fr59("Bolt", { up: 1 })) + gAt(508, 210, 0.9, hat66("#1F9D57")) + gAt(314, 340, 1.42, box66({})) + gAt(176, 356, 1.1, mo28({ still: 1 })) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end66g(function () { __lefTest.startGame(4, 0); }); };
  window.__own66 = own;
