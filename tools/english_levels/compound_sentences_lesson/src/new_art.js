  /* ===================== the channels ===================== */
  /* ---------- sounds: the snow of the TV, an opening of a few notes for every channel, the drum roll, the music of the concert in layers ---------- */
  var JIN22 = [[], [[220, 0, 0.3], [208, 0.3, 0.3], [196, 0.6, 0.6]], [[523, 0, 0.12], [523, 0.15, 0.12], [659, 0.3, 0.15], [784, 0.5, 0.4]], [[330, 0, 0.12], [440, 0.12, 0.12], [554, 0.24, 0.12], [659, 0.36, 0.5]], [[523, 0, 0.14], [622, 0.14, 0.14], [740, 0.28, 0.14], [1047, 0.42, 0.5]], [[784, 0, 0.09], [784, 0.13, 0.09], [784, 0.26, 0.09], [1047, 0.42, 0.35]], [[392, 0, 0.1], [784, 0.14, 0.1], [523, 0.32, 0.25]], [[523, 0, 0.1], [659, 0.12, 0.1], [784, 0.24, 0.1], [1047, 0.36, 0.12], [1319, 0.5, 0.4]]], WAV22 = ["", "sine", "triangle", "sawtooth", "sine", "square", "square", "triangle"];
  function jin22(n) { JIN22[n].forEach(function (x) { bz(x[0], x[1], x[2], WAV22[n], n === 3 || n > 4 && n < 7 ? 0.06 : 0.16); if (n === 4) bz(x[0] * 1.5, x[1] + 0.05, x[2], "sine", 0.07); }); }
  function sno22() { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.5), f = c.createBiquadFilter(), g = c.createGain(); f.type = "highpass"; f.frequency.value = 1500; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.14, 0.42); n.start(t); }
  function roll22() { for (var i = 0; i < 12; i++) bz(150 + (i % 2) * 20, i * 0.06, 0.05, "triangle", 0.06 + i * 0.012); }
  // one friend: a tune; two friends: the bass and the claps join in
  function mus22(n) { [523, 587, 659, 523, 784, 659, 587, 523].forEach(function (f, i) { bz(f, i * 0.24, 0.2, "triangle", 0.055); if (n > 1) { bz(i % 4 < 2 ? 131 : 196, i * 0.24, 0.16, "square", 0.03); if (i % 2) bz(1800, i * 0.24, 0.03, "square", 0.02); } }); }
  /* ---------- the picture between two channels: Bolt presses, snow, the card ---------- */
  var CHN22 = [0, ["Detective Night", "侦探之夜", ["#2F4FB8", "#141A3C"]], ["Float Parade", "花车游行", ["#F26B3A", "#9C3310"]], ["The Big Concert", "大音乐会", ["#7C4AD4", "#2E1266"]], ["The Magic Show", "魔术表演", ["#C21F4E", "#5A0A20"]], ["Parade News", "游行新闻", ["#2C56B0", "#10275C"]], ["Comic Book", "漫画书", ["#F28C1E", "#7A3A05"]], ["Quiz Show", "抢答节目", ["#D63C78", "#7A0E42"]], ["Good Morning!", "早上好！", ["#F0922B", "#8A4B0C"]]];
  function CH22(key, n, en, zh, nm) {
    var c = CHN22[nm || n];
    return [key, en, zh, function () {
      st22({ w: '<rect width="600" height="330" fill="#FFE3A8"/><circle cx="300" cy="170" r="250" fill="#FFF0CC"/><circle cx="300" cy="170" r="160" fill="#FFFBEF"/>', cast: prof(104, 330, 1.25) + '<g id="moH">' + mo(502, 326, 1.25) + "</g>", grp: '<g transform="translate(300 186) rotate(-6) scale(1.75)">' + rem24("rmt") + "</g>" });
      later(function () { cls("rmt", "on"); SFX.press(); }, 300); later(function () { setG("fx", ""); setG("its", chan24(n, c[0], c[1], c[2])); sno22(); later(function () { jin22(n); }, 380); }, 620); hold9(Math.max(DUR[key] || 0, 2900) + 100);
    }];
  }
  /* ---------- clothes for Mo and Bolt ---------- hd: html on Bolt's head (the top of the head at y = 0) */
  function pro22(x, y, s, hd, more) { return np22(prof(x, y, s)).replace(/<\/g><\/g>$/, (hd ? '<g transform="translate(0 -148) scale(1.3)">' + hd + "</g>" : "") + (more || "") + "</g></g>"); }
  function moo22(x, y, s, more) { return '<g id="moH">' + np22(mo(x, y, s)) + (more ? '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + more + "</g>" : "") + "</g>"; }
  /* ---------- the living room ---------- */
  function room22() { return '<rect width="600" height="330" fill="#FFE1C4"/><g fill="#FFD2A8">' + [40, 120, 480, 560].map(function (x) { return '<rect x="' + (x - 14) + '" width="28" height="250"/>'; }).join("") + '</g><rect y="246" width="600" height="84" fill="#C98A4B"/><path d="M0 246 H600"' + s19("#7A4A1C", 5) + '/><ellipse cx="300" cy="304" rx="250" ry="24" fill="#5CC48A"' + s19("#1F6B2A", 4) + '/><rect x="150" y="226" width="300" height="50" rx="8" fill="#8A5A20"' + s19("#4A2C0C", 5) + '/><path d="M300 228 V274 M250 250 h20 M330 250 h20"' + s19("#4A2C0C", 5) + '/><rect x="142" y="24" width="316" height="196" rx="18" fill="#3A4560"' + s19(K19, 5) + '/><svg x="156" y="38" width="288" height="168" viewBox="0 0 600 330" preserveAspectRatio="xMidYMid slice">' + stre22({ flags: 1 }) + kill19(tan22("tv", 300, 306, 1.2, W22("dog", "flag"), W22("frog", "bub"), "", {})) + '</svg><path d="M262 220 h76 l8 8 h-92Z" fill="#5B6B86"' + s19(K19, 4) + "/>"; }
  /* ---------- channel 1: the street at night, the torch; the same street in the early morning ---------- */
  function N22(o) { o.w = stre22({ night: 1 }); if (o.cast == null) o.cast = pro22(36, 324, 0.52, hat24()) + moo22(566, 324, 0.6); st22(o); }
  function dawn22() { return stre22({}).replace('fill="#BFE8FF"', 'fill="#FFD7A6"').replace('<circle cx="540" cy="46" r="24"', '<circle cx="540" cy="150" r="40"').split('<g fill="#fff"><path d="M70').join('<g fill="#FFF1DE"><path d="M70'); }
  function D22w(o) { o.w = dawn22() + (o.ride ? pass22() : ""); if (o.cast == null) o.cast = pro22(36, 324, 0.52) + moo22(566, 324, 0.6); st22(o); }
  var TP22 = [[118, 306], [484, 286], [292, 256]], TN22 = ["a carrot", "a wheel", "a star"];
  function bst22(s) { return '<path transform="scale(' + s + ')" d="M0 -9 L2.600 -3 L9 -3 L4 1.500 L6 8 L0 4 L-6 8 L-4 1.500 L-9 -3 L-2.600 -3Z" fill="#FFD84D"' + s19("#8A5A08", 1.2) + "/>"; }
  function mys22() { return '<g transform="translate(0 306)">' + whe22(482, 25) + '</g><g transform="translate(316 306) scale(.8)">' + hide22("hh") + "</g>" + gAt(TP22[2][0], TP22[2][1], 1, bst22(2.6)) + gAt(TP22[0][0], TP22[0][1], 0.8, carr22()) + '<g fill="#FF8A1F"' + s19("#A8480A", 1.6) + '><circle cx="98" cy="318" r="3"/><circle cx="106" cy="322" r="2.600"/></g>'; }
  var TX22 = [0, 0, 0];
  function tor22(x, y, r, ms, end) { // the light glides to (x, y)
    var a = TX22.slice(), n = Math.max(1, Math.round((ms || 0) / 30)), i, id = ++tor22.n; r = r || 66;
    function f(k) { return function () { if (id !== tor22.n) return; var t = k / n, e = t * t * (3 - 2 * t); TX22 = [a[0] + (x - a[0]) * e, a[1] + (y - a[1]) * e, a[2] + (r - a[2]) * e]; lit24(TX22[0], TX22[1], TX22[2]); if (k === n && end) end(); }; }
    if (n === 1) return f(1)(); for (i = 1; i <= n; i++) later(f(i), i * 30);
  } tor22.n = 0;
  function dark22(x, y, r) { TX22 = [x, y, r]; N22({ grp: mys22() + torch24(x, y, r), cast: pro22(36, 324, 0.52, hat24(), '<g transform="translate(58 -96) rotate(62)">' + torchIcon24() + "</g>") + moo22(566, 324, 0.6) }); }
  function tray22(F) { return [0, 1, 2].map(function (i) { return '<g transform="translate(' + (216 + i * 84) + ' 44)"><circle r="33" fill="' + (F[i] ? "#FFF3C4" : "#3A4580") + '"' + s19(F[i] ? "#F5A623" : "#8FA4E0", 5) + "/>" + (F[i] ? '<g class="cldn16">' + [gAt(0, 0, 1.15, carr22()), gAt(0, 23, 0.95, whe22(0, 24)), bst22(2.4)][i] + "</g>" : tt9("?", 0, 13, 36, "#fff", 800)) + "</g>"; }).join(""); }
  // move the torch: tap a place or drag the light; q.found(i) for every thing that comes into the light
  function torchTask22(q, cb) {
    var U = base21(q), F = [0, 0, 0], my = run, sv = $("sv"), a = $("tor"), dn = false; U.T.at = TP22; U.T.got = F; a.classList.add("grabT");
    function see() { if (!U.ok()) return; TP22.forEach(function (p, i) { var d = Math.sqrt((TX22[0] - p[0]) * (TX22[0] - p[0]) + (TX22[1] - p[1]) * (TX22[1] - p[1])); if (F[i] || d > 46) return; F[i] = 1; setG("ui", tray22(F)); SFX.chime(); sparkle(p[0], p[1], true); fx(say9(Math.min(Math.max(p[0], 80), 520), p[1] - 66, TN22[i] + "!")); if (F[0] && F[1] && F[2]) { U.lock(); dn = false; later(function () { U.yes(cb); }, 1100); } }); }
    function at(ev) { var b = sv.getBoundingClientRect(), k = 600 / b.width; return [Math.min(596, Math.max(4, (ev.clientX - b.left) * k)), Math.min(326, Math.max(4, (ev.clientY - b.top) * k))]; }
    a.addEventListener("pointerdown", function (ev) { if (!U.ok()) return; ev.preventDefault(); dn = true; var p = at(ev); tor22(p[0], p[1], 66, 210, see); });
    function mv(ev) { if (my !== run) return off(); if (!dn || !U.ok()) return; var p = at(ev), d = Math.abs(p[0] - TX22[0]) + Math.abs(p[1] - TX22[1]); if (d < 3) return; if (d > 60) tor22(p[0], p[1], 66, 90, see); else { tor22(p[0], p[1], 66, 0); see(); } }
    function up() { dn = false; if (my !== run) off(); }
    function off() { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); }
    document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    (function glint() { later(function () { if (!U.live() || F[0] && F[1] && F[2]) return; TP22.forEach(function (p, i) { if (!F[i]) fx('<g transform="translate(' + p[0] + " " + p[1] + ')"><g class="cldn16">' + bst22(1.3) + "</g></g>"); }); glint(); }, 9000); })(); // a little glint in the dark after a while
  }
  /* ---------- channel 3: the concert ---------- o: on (lights), a, b (friends), t */
  function CON22(o) {
    st22({ w: conc24({ on: o.on }), cam: o.cam, cast: o.cast == null ? pro22(38, 324, 0.5) + moo22(566, 324, 0.6) : o.cast, act: o.act, its: o.its,
      grp: '<g transform="translate(180 257) scale(1.12)"><g id="ca">' + (o.a || "") + '</g></g><g transform="translate(420 257) scale(1.12)"><g id="cb">' + (o.b || "") + '</g></g><g transform="translate(300 274)"><g id="lk">' + (o.t ? link22(o.t, o.t) : "") + "</g></g>" });
  }
  function lig22(n) { setG("wld", conc24({ on: n })); SFX.click(); }
  function EXC22(key, en, zh, A, B, late, more) {
    return [key, en, zh, function () {
      CON22({ on: 1, a: A[0], cam: [170, 172, 1.55] }); rs22(A[1], "and", B[1]); $("st").style.visibility = $("sb1").style.visibility = "hidden"; lt22(key, A[1], "and", B[1]); mus22(1);
      atW(key, "and", function () { cam22(); $("st").style.visibility = ""; setG("lk", link22("and", "and")); }, 1, -100);
      atW(key, late, function () { $("sb1").style.visibility = ""; lig22(2); setG("cb", '<g class="hop22">' + B[0] + "</g>"); mus22(2); }, 1, -60); if (more) more(key); H9(key, 1300);
    }];
  }
  /* a big screen with the street at night: the clue comes in while we watch another channel. cv: in = what is on it, ids clu */
  function scn22(x, y, w, h, c) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 600 330" preserveAspectRatio="xMidYMid slice">' + stre22({ night: 1 }) + '<g id="clh">' + c + '</g><g id="clu"></g></svg>'; }
  function CLC22(key, en, zh, A, t, B, lit, more) { // on the concert screen
    return [key, en, zh, function () { CON22({ on: 0 }); setG("grp", '<g class="low22"><path d="M170 0 V66 M430 0 V66"' + s19("#8FA4C4", 6) + '/><rect x="116" y="64" width="368" height="210" rx="16" fill="#5B6B86"' + s19(K19, 5) + "/>" + scn22(128, 76, 344, 186, hid22(1)) + "</g>"); rs22(A, t, B); lt22(key, lit[0], t, lit[1]); later(function () { wig22(1200); }, 500); if (more) more(); H9(key, 900); }];
  }
  /* ---------- channel 4: the magic show ---------- o: a, b (html, feet at 0, 0), sa, sb (sizes), open, t */
  function MAG22(o) {
    st22({ w: mag24(), cam: o.cam, act: o.act, its: o.its, cast: o.cast == null ? pro22(38, 322, 0.5, top24(), '<g transform="translate(46 -100) scale(1.3)">' + wand24() + "</g>") + moo22(574, 324, 0.5) : o.cast,
      grp: (o.a ? '<g transform="translate(170 292) scale(' + (o.sa || 1.15) + ')"><g id="ca">' + o.a + "</g></g>" : "") + (o.nocur ? "" : '<g id="beh" transform="translate(430 292) scale(' + (o.sb || 1.15) + ')"' + (o.open ? "" : ' style="visibility:hidden"') + ">" + (o.b || "") + "</g>" + cur24("cu").replace('class="cur24"', 'class="cur24' + (o.open ? " open" : "") + '"')) + '<g transform="translate(287 268)"><g id="lk">' + (o.t ? link22(o.t, o.t) : "") + "</g></g>" });
  }
  function opn22() { var b = $("beh"); if (b) b.style.visibility = ""; cls("cu", "open"); SFX.whoosh(); sparkle(430, 180, true); }
  function EXM22(key, en, zh, A, B, late, o) {
    return [key, en, zh, function () {
      MAG22({ a: A[0], b: B[0], sa: o.sa, sb: o.sb, cam: [170, 215, 1.5] }); rs22(A[1], "but", B[1]); $("st").style.visibility = $("sb1").style.visibility = "hidden"; lt22(key, A[1], "but", B[1]);
      atW(key, "but", function () { cam22(); roll22(); $("st").style.visibility = ""; setG("lk", link22("but", "but")); }, 1, -200);
      atW(key, late, function () { $("sb1").style.visibility = ""; opn22(); if (o.sfx) later(SFX[o.sfx], 300); }, 1, -60); if (o.more) o.more(key); H9(key, 1500);
    }];
  }
  function bedd22() { return gAt(0, 0, 0.92, bed20() + gAt(-28, -36, 0.8, W22("duck", "sleep")) + bedF20()); }
  function CLM22(key, en, zh, A, t, B, lit, more) { // behind the wide curtain
    return [key, en, zh, function () { MAG22({ nocur: 1 }); setG("grp", scn22(130, 86, 340, 208, hid22(1, 1)) + cur24("cu", 300, 340)); rs22(A, t, B); lt22(key, lit[0], t, lit[1]); later(function () { cls("cu", "open"); SFX.whoosh(); }, 250); later(function () { wig22(1200); }, 1300); if (more) more(); H9(key, 900); }];
  }
  /* the magic box, 130 wide; #bxl the lid, #bxi what comes out */
  function box22() { return '<g id="bxi"></g><path d="M-74 -112 H74 V0 H-74Z" fill="#2F6FD6"' + s19("#1D3F8A", 5) + '/><path d="M-74 -26 H74"' + s19("#FFD84D", 8) + "/>" + [[-40, -70], [0, -84], [40, -70], [-20, -50], [20, -50]].map(function (p) { return gAt(p[0], p[1], 1.2, bst22(1)); }).join("") + '<g id="bxl" class="lid22"><rect x="-84" y="-134" width="168" height="26" rx="8" fill="#FFD84D"' + s19("#8A5A08", 5) + "/></g>"; }
  function gif22() { return '<rect x="-15" y="-24" width="30" height="24" rx="3" fill="#F2558A"' + s19("#8A0F4B", 3) + '/><path d="M0 -24 V0 M-15 -13 H15"' + s19("#FFD84D", 5) + '/><path d="M0 -24 q-14 -14 -13 0Z M0 -24 q14 -14 13 0Z" fill="#FFD84D"' + s19("#8A5A08", 2.4) + "/>"; }
  function BOX22(key, en, zh, A, B, ans, lit, ok, okzh, no) {
    var CX = [311, 491], CW = [164, 188];
    function cd(i) { return '<rect x="' + (CX[i] - CW[i] / 2) + '" y="86" width="' + CW[i] + '" height="150" rx="17" fill="#fff"' + s19("#5A2A9E", 5) + "/>" + gAt(CX[i], i ? 184 : 176, i ? 2.1 : 1.1, i ? top24() : gif22()) + tt9(B[i], CX[i], 222, 20, K19, 700); }
    function out(i) { setG("bxi", '<g class="out22"><g transform="translate(0 -128) scale(' + (i ? 2.3 : 1) + ')">' + (i ? top24() : gif22()) + "</g></g>"); cls("bxl", "on"); SFX.boing(); }
    return [key, en, zh, function () { MAG22({ nocur: 1, cast: moo22(30, 324, 0.5) + pro22(562, 326, 0.42, top24(), '<g transform="translate(46 -100) scale(1.3)">' + wand24() + "</g>"), its: [0, 1].map(function (i) { return itm("k" + i, cd(i)); }).join("") }); setG("grp", '<g transform="translate(140 296)">' + box22() + "</g>"); rs22(A, "but", "", { col: 0 }); lt22(key, lit[0], "but", null); },
      { act9: "car", items: ["k0", "k1"], ans: ans, r: 130, at: CX.map(function (x) { return [140 - x, 60]; }), hint: "Drag a card to the magic box, or tap it <small>把卡片拖到魔术箱里，也可以点一下</small>",
        good: function (i) { setG("its", ""); roll22(); later(function () { out(i); rs22(A, "but", B[i]); sparkle(140, 150, true); }, 750); return 1500; },
        bad: function (i) { $("k" + i).style.visibility = "hidden"; out(i); SFX.honk(); return 900; }, back: function (i) { setG("bxi", ""); cls("bxl", "on", false); $("k" + i).style.visibility = ""; },
        onOk: function () { lt22(key + "ok", lit[0], "but", lit[1]); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- channel 5: the news ---------- a, b: what is on the two screens; Mo is the reporter behind the desk */
  function NEW22(a, b, o) {
    o = o || {}; var P = news24("<g>" + a + "</g>", "<g>" + b + "</g>", { pa: o.pa, pb: o.pb }).replace(/<g class="rec24">.*?<\/g>/, "").replace(tt9("LIVE", 66, 33, 24, "#fff", 800), "").split('<rect y="252"');
    st22({ w: P[0], cast: o.cast || "", front: '<rect y="252"' + P[1] + '<g transform="translate(300 214)"><g id="lk">' + (o.t == null ? "" : link22(o.t, o.t)) + "</g></g>" + (o.cast ? "" : moo22(40, 326, 0.68) + '<g transform="translate(66 304) scale(.85)">' + mics24() + "</g>" + pro22(562, 327, 0.46)), its: o.its });
  }
  function REP22(key, en, zh) { return [key, en, zh, function () { NEW22("", "", { pa: "park", pb: "garden", cast: '<g transform="translate(364 262) scale(1.9)">' + mics24() + "</g>" + moo22(300, 306, 1.8) }); atW(key, "two", function () { ["nwa", "nwb"].forEach(function (i, k) { setG(i, '<g class="hop22">' + gAt(0, 0, 0.8, who22(k ? "bear" : "frog")("wave", "")) + "</g>"); }); SFX.pop(); }); H9(key, 700); }]; }
  // the duck swims in the pond; the cat stays on the grass beside it and shakes its head
  function pnd22(ok) { return ok ? '<path d="M-123 -46 Q0 -58 123 -46 V10 H-123Z" fill="#6DC1F5"' + s19("#1D6FB0", 3) + '/><g class="swm22"><g transform="translate(0 -6) scale(.85)">' + who22("duck")("", "") + '</g></g><path d="M-123 -18 Q-100 -28 -80 -18 T-40 -18 T0 -18 T40 -18 T80 -18 T123 -18 V10 H-123Z" fill="#6DC1F5"/><path d="M-123 -18 Q-100 -28 -80 -18 T-40 -18 T0 -18 T40 -18 T80 -18 T123 -18" fill="none"' + s19("#fff", 3) + "/>" : '<path d="M20 10 Q24 -40 66 -44 H124 V10Z" fill="#6DC1F5"' + s19("#1D6FB0", 3) + '/><path d="M62 -26 q8 -6 16 0 t16 0 M50 -8 q8 -6 16 0 t16 0"' + s19("#fff", 3) + ' fill="none"/><g transform="translate(-40 2) scale(.85)"><g class="nop22">' + who22("cat")("", "o") + "</g></g>" + '<g transform="translate(34 -104)"><path d="M-14 12 l-12 14 l22 -8Z" fill="#fff"' + s19(K19) + '/><rect x="-30" y="-17" width="60" height="33" rx="13" fill="#fff"' + s19(K19) + "/>" + tt9("No!", 0, 8, 22, K19, 800) + "</g>"; }
  function JOIN22(key, en, zh, A, B, ans, lit, ok, okzh, no, pa, pb) {
    var L = ["and", "but"], X = [148, 452], Y = 292;
    return [key, en, zh, function () { NEW22(A[0], B[0], { pa: pa, pb: pb, t: "", its: [0, 1].map(function (i) { return itm("w" + i, '<g transform="translate(' + X[i] + " " + Y + ') scale(1.36)">' + link22(L[i], "") + "</g>"); }).join("") }); rs22(A[1], "", B[1], { col: 0, y: 26, fs: 26 }); lt22(key, lit[0], null, lit[1]); },
      { act9: "car", items: ["w0", "w1"], ans: ans, r: 80, at: X.map(function (x) { return [300 - x, 214 - Y]; }), hint: "Drag a word between the screens, or tap it <small>把词拖到两个屏幕中间，也可以点一下</small>",
        good: function () { var t = L[ans]; setG("its", ""); setG("lk", '<g class="cldn16"><g transform="scale(1.3)">' + link22(t, t) + "</g></g>"); rs22(A[1], t, B[1], { y: 26, fs: 26 }); SFX.click(); sparkle(300, 214, true); return 700; },
        bad: function () { ["nwa", "nwb"].forEach(function (i) { cls(i, "wig9"); }); SFX.honk(); return 700; }, back: function () { ["nwa", "nwb"].forEach(function (i) { cls(i, "wig9", false); }); },
        onOk: function () { lt22(key + "ok", lit[0], L[ans], lit[1]); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- channel 6: the comic book ---------- one picture for one sentence; two pictures for two sentences */
  // a room at home from x0 to x1, behind the friends (the feet at y = 0)
  function home22(x0, x1, two) { var w = x1 - x0; function wd(x) { return '<rect x="' + (x - 24) + '" y="-122" width="48" height="44" rx="5" fill="#CFEBFF"' + s19("#8A5A20", 5) + '/><path d="M' + x + " -122 v44 M" + (x - 24) + ' -100 h48"' + s19("#8A5A20", 3) + "/>"; } return '<rect x="' + x0 + '" y="-170" width="' + w + '" height="154" fill="#FFE9C9"/><rect x="' + x0 + '" y="-18" width="' + w + '" height="30" fill="#D9A066"/><path d="M' + x0 + " -18 h" + w + '"' + s19("#8A5A20", 4) + "/>" + (two ? wd(x0 + 38) + wd(x1 - 38) : wd(x1 - 38)); }
  function rug22(x, w, c) { return '<ellipse cx="' + x + '" cy="1" rx="' + w + '" ry="8" fill="' + (c || "#8BD3F0") + '"' + s19(K19, 3) + "/>"; }
  function bnc22(x) { return '<g transform="translate(' + x + ' 0)"><path d="M-92 4 V-60 M92 4 V-60"' + s19("#5A3410", 9) + '/><rect x="-108" y="-74" width="216" height="16" rx="6" fill="#D9A066"' + s19("#5A3410", 4) + '/><rect x="-108" y="-52" width="216" height="14" rx="6" fill="#D9A066"' + s19("#5A3410", 4) + '/><rect x="-112" y="-30" width="224" height="13" rx="6" fill="#E8B87A"' + s19("#5A3410", 4) + "/></g>"; }
  function csh22(h) { return '<path d="M-44 2 Q-52 -14 -34 -16 H34 Q52 -14 44 2Z" fill="#F2558A"' + s19("#8A0F4B", 4) + "/>" + gAt(0, -10, 0.92, h); }
  function CMP22(n, A, B) { return comic24(n, [A], [B]); }
  function COM22(n, A, B, o) { o = o || {}; st22({ w: CMP22(n, A, B), cast: pro22(22, 328, 0.4) + moo22(580, 328, 0.46), its: o.its, cam: o.cam }); }
  function sci22(y, on) { return '<g id="scm" class="mvT" style="transform:translate(0px,0px)"><g><g transform="translate(300 ' + y + ') scale(1.05)"><rect x="-44" y="-94" width="88" height="110" fill="#fff" fill-opacity="0"/>' + scis24("scs") + "</g></g></g>"; }
  // the scissors go down between the pictures; the pages come apart
  function snp22(end, from) { cls("scs", "on"); [0, 200, 400].forEach(function (t) { later(SFX.snip, t); }); put21("scm", 0, from == null ? 150 : from, 620); later(function () { cls("scs", "on", false); apa22(); if (end) end(); }, 640); }
  function apa22() { put21("cm0", -16, 0, 420); put21("cm1", 16, 0, 420); SFX.chime(); later(function () { rm("scm"); }, 380); }
  // the page will not be cut: the scissors bounce, the page shakes
  function bnk22() { if (!$("scm")) setG("act", sci22(150)); cls("scs", "on"); put21("scm", 0, 34, 260); SFX.snip(); later(function () { SFX.boing(); cls("scs", "on", false); put21("scm", 0, -26, 160); cls("cm0", "bnk22"); }, 300); later(function () { put21("scm", 0, 20, 200); SFX.snip(); }, 620); later(function () { SFX.boing(); put21("scm", 0, -20, 180); }, 860); later(function () { cls("cm0", "bnk22", false); }, 1250); }
  function cutTask22(q, cb) {
    var U = base21(q), e = $("scm"), sv = $("sv"), my = run; U.T.kind = "pull"; U.T.sel = "#scm"; U.T.dy = 110; e.classList.add("grabT", "wig9");
    function go() { U.lock(); e.classList.remove("wig9"); snp22(function () { q.done22(); }); later(function () { U.yes(cb); }, 1100); }
    e.addEventListener("pointerdown", function (ev) {
      if (!U.ok()) return; ev.preventDefault(); e.classList.remove("wig9"); var k = 600 / sv.getBoundingClientRect().width, sy = ev.clientY, sx = ev.clientX, d = 0, m = 0; cls("scs", "on");
      function mv(v) { d = Math.max(0, Math.min(150, (v.clientY - sy) * k)); m = Math.max(m, Math.abs(v.clientY - sy) + Math.abs(v.clientX - sx)); if (m > 7) put21("scm", 0, d, 0); if (d > 70 && U.ok()) { off(); go(); } }
      function off() { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); }
      function up() { off(); if (my !== run || !U.ok()) return; cls("scs", "on", false); if (m <= 7) return go(); put21("scm", 0, 0, 300); SFX.whoosh(); e.classList.add("wig9"); }
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  /* ---------- one sentence or two? ---------- T: the two parts of the sentence, one(): the page as one picture, two: [html, html] */
  function ONE22(key, en, zh, T, one, two, ans, ok, okzh, no) {
    var L = [["one sentence", "一个句子"], ["two sentences", "两个句子"]];
    function cd(i, st) { var x = i ? 445 : 155; return '<rect x="' + (x - 116) + '" y="66" width="232" height="70" rx="17" fill="' + (st ? st[0] : "#fff") + '"' + s19(st ? st[1] : "#2F5FB8", st ? 7 : 5) + "/>" + tt9(L[i][0], x, 97, 29, K19, 800) + tt9(L[i][1], x, 125, 22, K19, 700); }
    function P() { return ans ? [[T[0], "one", "sa"], ["and", "and", "st"], [T[1], "two", "sb1"]] : [[T[0], "one", "sa"], [T[1], "one", "st"]]; }
    function whole() { setG("sb", row22([[ans ? T[0] + " and " + T[1] : T.join(" "), "", "sa"]])); }
    function page() { setG("wld", CMP22(1, one[0], one[1])); setG("act", ""); }
    function apart(ms) { setG("wld", CMP22(2, two[0], two[1])); setG("act", sci22(150)); SFX.pop(); later(function () { snp22(function () { setG("sb", row22([[T[0].replace(",", "."), "one", "sa"]], { x: 150 }) + row22([[T[1].charAt(0).toUpperCase() + T[1].slice(1), "two", "sb1"]], { x: 450 })); }); }, ms); }
    return [key, en, zh, function () { COM22(1, one[0], one[1], { its: itm("p0", cd(0)) + itm("p1", cd(1)) }); whole(); light20(key, { sa: (T[0] + (ans ? " and " : " ") + T[1]) }); },
      { act9: "car", tp: true, items: ["p0", "p1"], ans: ans, hint: "Tap your answer <small>点你的答案</small>",
        good: function (i) { $("p" + i).firstChild.innerHTML = cd(i, ["#DFF5E7", "#1F8F55"]); later(function () { setG("its", ""); setG("sb", row22(P())); if (ans) apart(500); else bnk22(); }, 600); if (!ans) later(function () { rm("scm"); add22(lab22("sa", "sa", "who", "谁", -1) + lab22("st", "st", "what they do", "做什么", 1)); }, 2000); return ans ? 2400 : 2100; },
        bad: function (i) { $("p" + i).firstChild.innerHTML = cd(i, ["#FFE1DB", "#E5533D"]); later(function () { $("its").style.visibility = "hidden"; if (ans) apart(250); else bnk22(); }, 500); return ans ? 1500 : 1300; },
        back: function (i) { $("p" + i).firstChild.innerHTML = cd(i); $("its").style.visibility = ""; page(); whole(); },
        onOk: function () { if (ans) light20(key + "ok", { sa: T[0], sb1: T[1] }); else light20(key + "ok", { sa: T[0], st: T[1] }); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: [no, no] }];
  }
  /* ---------- channel 7: the quiz show ---------- */
  function QUI22(o) { o.w = quiz24(); o.cast = pro22(32, 326, 0.5) + moo22(570, 326, 0.6); st22(o); }
  function umb22() { return '<path d="M18 -44 V-126"' + s19(K19, 7) + '/><path d="M18 -44 V-126"' + s19("#C9D3E0", 3) + '/><path d="M-48 -112 Q-42 -164 12 -166 Q66 -164 72 -112 Q58 -124 42 -112 Q28 -124 12 -112 Q-4 -124 -18 -112 Q-34 -124 -48 -112Z" fill="#F5A623"' + s19("#8A5A08", 4) + "/>"; }
  function rain22(a) { var h = scene20("garden").replace('fill="#BFE8FF"', 'fill="#B4C3DB"').replace(/<circle cx="528" cy="58"[^>]*>/, "").replace(/<g fill="#fff"><path d="M70 84/, '<g fill="#7F90AE"><path d="M70 84'), i; h += '<g fill="#93A3BF"' + s19("#5B6B86", 4) + '><path d="M60 128 q8 -34 46 -24 q30 -26 56 6 q36 -4 30 30 h-120 q-18 -4 -12 -12Z"/><path d="M380 122 q8 -34 46 -24 q30 -26 56 6 q36 -4 30 30 h-120 q-18 -4 -12 -12Z"/></g>'; for (i = 0; i < 34; i++) h += '<g transform="translate(' + (i * 71 % 600) + " " + (130 + i * 43 % 180) + ')"><path class="drp22" style="animation-delay:-' + (i % 7) * 0.1 + 's" d="M0 -8 V6"' + s19("#2F6FD6", 4) + "/></g>"; return h + a; }
  function BUZ22(key, en, zh, A, B, ans, lit, ok, okzh, no) {
    var L = ["and", "but"], X = [186, 414];
    function tv() { return '<rect x="84" y="62" width="432" height="174" rx="16" fill="#FFD84D"' + s19("#8A5A08", 5) + '/><svg x="96" y="74" width="408" height="150" viewBox="0 109 600 221" preserveAspectRatio="xMidYMid slice">' + rain22('<ellipse cx="170" cy="318" rx="84" ry="10" fill="#6DC1F5"' + s19("#1D6FB0") + "/>" + gAt(170, 318, 1.4, A[0]) + gAt(420, 318, 1.4, B[0])) + "</svg>"; }
    return [key, en, zh, function () { QUI22({ grp: tv() + '<g transform="translate(300 232)"><g id="lk"></g></g>', its: [0, 1].map(function (i) { return itm("p" + i, '<g transform="translate(' + X[i] + ' -81.200) scale(1.300)">' + buz24("bz" + i, 0, L[i], D22[L[i]]) + "</g>"); }).join("") }); rs22(A[1], "", B[1], { col: 0 }); lt22(key, lit[0], null, lit[1]); },
      { act9: "car", tp: true, items: ["p0", "p1"], ans: ans, hint: "Press a button <small>按一个抢答按钮</small>",
        good: function (i) { cls("bz" + i, "on"); SFX.press(); later(function () { var t = L[ans]; setG("its", ""); setG("lk", '<g class="cldn16"><g transform="scale(1.3)">' + link22(t, t) + "</g></g>"); rs22(A[1], t, B[1]); SFX.cheer(); confetti7(); }, 500); return 1200; },
        bad: function (i) { cls("bz" + i, "on"); SFX.press(); return 600; }, back: function (i) { cls("bz" + i, "on", false); },
        onOk: function () { lt22(key + "ok", lit[0], L[ans], lit[1]); H9(key + "ok", 1300); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  function qpr22(a, b) { return gAt(170, 318, 1.35, a) + gAt(430, 318, 1.35, b); }
  function bln22() { return '<path d="M0 -4 Q8 -34 0 -62"' + s19(K19, 3) + ' fill="none"/><g class="bal22"><ellipse cy="-92" rx="25" ry="31" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M0 -61 l-7 9 h14Z" fill="#E5533D"' + s19("#8E2415", 3) + '/><path d="M-12 -104 q2 -10 11 -11" fill="none"' + s19("#fff", 5) + "/></g>"; }
  function sad22(w) { return who22(w)("", "o"); }
  // riders on the long bike with both hands on the handlebar: their own arms go, two new ones reach the bar. hop: they jump on
  function han22(w) { return who22(w)("", "").replace(/<g transform="rotate\(-?\d+ -?17 -62\)"><g class="[^"]*"><rect[^>]*><circle[^>]*><\/g><\/g>/g, "").replace(/<g transform="translate\(-?1[79] -(54|36)\) rotate\([^)]*\)"><g class="[^"]*"><path[^>]*><path[^>]*><\/g><\/g>/g, ""); }
  function hnd22(w) { var kid = { Kim: "#FF7A9C", Mia: "#8C5BD9", Ben: "#2F6FD6" }[w], B = B19[{ dog: "dog", cat: "dogC" }[w] || w] || ["#6CC24A", "#1F6B2A"], K = kid ? K19 : B[1], C = kid || B[0], H = kid ? "#F6C9A0" : B[0], y = w === "frog" ? -36 : -56; return ["M15 " + y + " Q4 -34 -29 -42", "M-16 " + y + " L-39 -43"].map(function (d) { return '<path d="' + d + '" fill="none"' + s19(K, 14) + '/><path d="' + d + '" fill="none"' + s19(C, 8.5) + "/>"; }).join("") + '<circle cx="-29" cy="-43" r="6" fill="' + H + '"' + s19(K, 2.4) + '/><circle cx="-39" cy="-44" r="6" fill="' + H + '"' + s19(K, 2.4) + "/>"; }
  function rid22(L, gap, hop) { // L: names
    gap = gap || 74; function c(h, i) { return hop ? '<g class="hop22" style="animation-delay:' + i * 0.13 + 's">' + h + "</g>" : h; }
    return long22(L.map(function (w, i) { return w ? c(han22(w), i) : ""; }), gap) + L.map(function (w, i) { return w ? '<g transform="translate(' + (i - (L.length - 1) / 2) * gap + ' -38) scale(.8)">' + c(hnd22(w), i) + "</g>" : ""; }).join("");
  }
  var ALL22 = ["Kim", "dog", "cat", "Ben", "bear", "Mia", "monkey", "frog"];
