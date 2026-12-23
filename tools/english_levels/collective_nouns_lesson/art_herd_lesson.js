  /* ===================== Mia's Big Photo Day, the lesson: stage, tasks, pictures and lights (the groups come from cn/herd.js) ===================== */
  function gAt(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + h + "</g>"; }
  function mvAt(id, x, y, s, h) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')">' + h + "</g>"; }
  function saw16(a, b, at, len, v, ty) { var c = ac(); if (!c) return; var t = c.currentTime + at, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = ty || "sawtooth"; o.frequency.setValueAtTime(a, t); o.frequency.linearRampToValueAtTime(b, t + len); f.type = "lowpass"; f.frequency.value = 900; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.04, v || 0.35, len); o.start(t); o.stop(t + len + 0.08); }
  SFX.toot16 = function () { saw16(196, 200, 0, 0.18, 0.4); saw16(262, 268, 0.24, 0.5, 0.45); };
  SFX.moo = function () { saw16(150, 105, 0, 0.8, 0.4); };
  SFX.trump = function () { saw16(330, 620, 0, 0.3, 0.35); saw16(620, 430, 0.3, 0.4, 0.35); };
  SFX.boom16 = function () { saw16(90, 38, 0, 0.35, 0.9, "sine"); };
  SFX.wind16 = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 2), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.setValueAtTime(300, t); f.frequency.linearRampToValueAtTime(1100, t + 0.8); f.frequency.linearRampToValueAtTime(300, t + 1.9); f.Q.value = 1.5; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.3, 0.9, 1.6); n.start(t); };
  SFX.snap16 = function () { SFX.click(); later(SFX.click, 90); };
  // the sound of a group when it comes
  var SND16 = { cows: "moo", elephants: "trump", birds: "tweet", sheep: "baa", fish: "splash", bananas: "boing", grapes: "boing", family: "chime", team: "clap", "class": "ding", crowd: "cheer" };
  function snd16(k) { SFX[SND16[k]](); }

  /* ---------- where a group stands: [scale, y of the feet, ring: middle x, middle y, half width, half height] (the ring in the group's own size) ---------- */
  var GP16 = {
    cows: [0.95, 288, 6, -57, 184, 94], elephants: [0.92, 288, 14, -60, 188, 97], birds: [0.9, 286, 32, -86, 138, 100], sheep: [1, 288, -6, -44, 170, 76], fish: [1, 288, 30, -73, 134, 94],
    bananas: [1, 288, 0, -52, 138, 84], grapes: [1.05, 284, 0, -62, 108, 84], family: [0.96, 288, 26, -66, 160, 100], team: [1, 288, 0, -56, 178, 93], "class": [0.86, 288, 2, -78, 212, 108], crowd: [0.96, 288, 2, -70, 190, 104]
  };
  var CX16 = 306, CR16 = { herd: "#E5533D", flock: "#2F6FD6", school: "#0F8C80", bunch: "#8C5BC9", family: "#C23A6B", team: "#E5533D", "class": "#1F8A5B", crowd: "#A86400" };
  var MV16 = { cows: "walk16", elephants: "walk16", sheep: "walk16", birds: "swim16", fish: "swim16", bananas: "roll16", grapes: "roll16", family: "walk16", team: "walk16", "class": "walk16", crowd: "walk16" };
  function gx16(k) { var g = GP16[k]; return CX16 - g[2] * g[0]; } // so that the ring stands in the middle
  // a word on a sign that lights up when the voice says it
  function sg16(w, x, y, s) { return '<g class="pop" data-sg="' + w + '" data-w="' + Math.max(70, w.length * 19 + 30) + '"><g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g class="sgi">' + sign16(w, 0, 0, CR16[w] || "#1E2A4A") + "</g></g></g>"; }
  function rg16(k, w, s) { var g = GP16[k], c = CR16[w || G16[k].w]; return '<g transform="translate(' + g[2] + " " + g[3] + ')">' + ring16(g[4], g[5], "", c) + (w === "" ? "" : sg16(w || G16[k].w, 0, -g[5], s)) + "</g>"; }
  // the group together. o.ring: with the rope and the sign; o.ask: rope with an empty sign; o.one: silly things; o.w: another word on the sign
  function full16(k, o) { o = o || {}; var g = GP16[k], x = o.x == null ? gx16(k) : o.x, y = o.y || g[1], s = o.s || g[0];
    return group16("g", k, x, y, s * ({ birds: 0.84, fish: 0.84, grapes: 0.84, crowd: 0.88, bananas: 0.9 }[(o.ring || o.ask) ? k : ""] || 1), { one: o.one, cl: o.cl || "" }) + (o.ring ? gAt(x, y, s, rg16(k, o.w)) : o.ask ? gAt(x, y, s, '<g transform="translate(' + g[2] + " " + g[3] + ')">' + ring16(g[4], g[5], "", "#5B6B86") + '<g id="hole" transform="translate(0 ' + -g[5] + ')"><rect x="-66" y="-24" width="132" height="48" rx="14" fill="#fff" stroke="#5B6B86" stroke-width="5"/>' + tt9("?", 0, 13, 36, "#5B6B86", 800) + "</g></g>") : ""); }
  // the members stand all over the place
  function scat16(k) { var n = G16[k].n, g = GP16[k], air = k === "birds" || k === "fish", x0 = gx16(k), r = []; for (var i = 0; i < n; i++) { var y = air ? [136, 250][i % 2] : [234, 304][i % 2]; if (k === "class") y = [250, 312][i % 2]; r.push([((k === "class" ? 250 : 140) + i * ((k === "class" ? 250 : 340) / (n - 1)) - x0) / g[0], (y - g[1]) / g[0], (k === "elephants" ? 0.8 : k === "class" ? 0.8 : 0.84) * AT16[k][i][2]]); } return r; }
  function far16(k) { return group16("g", k, gx16(k), GP16[k][1], GP16[k][0], { from: scat16(k), plain: k !== "class", cl: MV16[k] }); }
  // everybody runs to the group; then the rope closes
  function come16(k, o) { AT16[k].forEach(function (p, i) { moveTo("gm" + i, p[0], p[1], p[2], 750); }); snd16(k); later(function () { setG("grp", full16(k, Object.assign({ ring: 1 }, o || {}))); SFX.click(); sparkle(CX16, 190, true); }, 800); return 1200; }
  function hopG(k, on, id) { AT16[k].forEach(function (p, i) { var b = $((id || "g") + "m" + i + "b"); if (b) b.classList.toggle("jump16", on !== false); }); }

  /* ---------- the stage ---------- */
  function bg16(k, o) { return k === "fish" ? sea16() : town16(o || { g: 178 }); }
  function moHorn(x, y, s) { return mo(x, y, s || 0.62) + '<g id="mhorn" transform="translate(' + (x + 22 * (s || 0.62) / 0.62) + " " + (y - 27 * (s || 0.62) / 0.62) + ')">' + horn16(0.44 * (s || 0.62) / 0.62) + '<g id="mtoot"></g></g>'; }
  function mia16(x, y, s, c) { return '<g transform="translate(' + x + " " + y + ')">' + fig12("mia", "Mia", (s || 1) / 0.76) + "</g>" + (c === 0 ? "" : ""); }
  function st16(k, h, o) { o = o || {}; show(svg('<g id="wld">' + bg16(k, o.town) + '<g id="grp">' + (h || "") + "</g></g>" + (o.mo === 0 ? "" : moHorn(40, 322, 0.6)) + (o.bolt === 0 ? "" : prof(562, 322, 0.46)) + '<g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false); }
  function toot() { SFX.toot16(); setG("mtoot", '<g transform="scale(.5)">' + toot16(108, 0) + "</g>"); later(function () { setG("mtoot", ""); }, 1100); }
  // the phrase on a board at the top: a herd of cows
  function ph16(k, zh) { var g = G16[k], t = g.ph.replace(g.w, '<tspan fill="' + CR16[g.w] + '">' + g.w + "</tspan>"), w = Math.max(210, g.ph.length * 16.5 + 40); return '<g class="pop"><rect x="' + (CX16 - w / 2) + '" y="5" width="' + w + '" height="70" rx="17" fill="#fff" stroke="' + CR16[g.w] + '" stroke-width="5"/>' + tt9(t, CX16, 38, 33, "#1E2A4A", 800) + tt9(zh || g.zh, CX16, 65, 21, "#4A5878") + "</g>"; }
  function phAt(key, word, k, nth) { atW(key, word, function () { setG("ui", ph16(k)); SFX.pop(); }, nth); }

  /* ---------- the choices: big plates in different colours ---------- */
  var PC16 = [["#FFE08A", "#A86400"], ["#CDE7FF", "#1D4F8F"], ["#FFD0E0", "#A81F52"]];
  function btn16(id, w, i, n, horn) { var x = n === 2 ? [202, 410][i] : [110, 306, 502][i], wd = 182; return itm(id, '<g transform="translate(' + x + ' 46)"><rect x="' + -wd / 2 + '" y="-36" width="' + wd + '" height="72" rx="19" fill="' + PC16[i][0] + '" stroke="' + PC16[i][1] + '" stroke-width="5"/>' + (horn ? '<g transform="translate(-68 0)">' + horn16(0.34) + "</g>" : "") + tt9(w, horn ? 26 : 0, 13, w.length > 4 && horn ? 32 : 38, "#1E2A4A", 800) + "</g>"); }
  function bxy16(i, n) { return [n === 2 ? [202, 410][i] : [110, 306, 502][i], 46]; }
  // what a wrong word does: { one: silly things for the members } or { run: another group runs in }
  function silly16(k, z, w) { if (z.run) { var g = GP16[z.run]; setG("grp", mvAt("runi", -420, 0, 1, group16("r", z.run, gx16(z.run), g[1], g[0], { cl: MV16[z.run] }))); void $("runi").getBoundingClientRect(); moveTo("runi", 0, 0, 1, 900); snd16(z.run); later(function () { setG("grp", full16(z.run, { ring: 1 })); }, 950); return 1300; } setG("grp", full16(k, { one: z.one, ring: 1, w: w, cl: "swim16" })); if (k === "grapes") GR16.forEach(function (p, i) { $("gm" + i + "b").insertAdjacentHTML("afterbegin", wing16(-4, 0, 0.6)); }); SFX.boing(); return 900; }
  /* ---------- toot the right word: the group runs together ---------- */
  function HORN(key, en, zh, k, ws, ans, ok, okzh, nos, sil) {
    return [key, en, zh, function () { st16(k, far16(k), { its: ws.map(function (w, i) { return btn16("w" + i, w, i, ws.length, true); }).join("") }); },
      { act9: "car", tp: true, items: ws.map(function (w, i) { return "w" + i; }), ans: ans, hint: "Tap the horn with the right word <small>点出写着正确单词的喇叭</small>",
        good: function () { toot(); hideO(ws, ans); later(function () { come16(k); }, 500); return 1700; }, bad: function (i) { toot(); $("w" + i).firstChild.classList.add("trm14"); later(function () { silly16(k, sil[i], ws[i]); }, 500); return 1700; },
        back: function (i) { $("w" + i).firstChild.classList.remove("trm14"); setG("grp", far16(k)); }, onOk: function () { hopG(k); H9(key + "ok", 900); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  function hideO(ws, ans) { ws.forEach(function (w, i) { if (i !== ans) $("w" + i).style.visibility = "hidden"; }); }
  /* ---------- hang the right sign on the rope: drag or tap ---------- */
  function SIGN(key, en, zh, k, ws, ans, ok, okzh, nos, sil) {
    var g = GP16[k], T = [CX16, g[1] + (g[3] - g[5]) * g[0]];
    return [key, en, zh, function () { st16(k, full16(k, { ask: 1, cl: k === "birds" || k === "fish" ? "swim16" : "" }), { its: ws.map(function (w, i) { return btn16("w" + i, w, i, ws.length); }).join("") }); },
      { act9: "car", items: ws.map(function (w, i) { return "w" + i; }), ans: ans, r: 100, at: ws.map(function (w, i) { var b = bxy16(i, ws.length); return [T[0] - b[0], T[1] - b[1]]; }), hint: "Drag the right word to the group, or tap it <small>把正确的单词拖到这群上，也可以直接点</small>",
        good: function (i) { hideO(ws, -1); snd16(k); setG("grp", full16(k, { ring: 1 })); sparkle(T[0], T[1], true); return 700; }, bad: function (i) { $("w" + i).style.visibility = "hidden"; return silly16(k, sil[i], ws[i]); },
        back: function (i) { $("w" + i).style.visibility = ""; setG("grp", full16(k, { ask: 1, cl: k === "birds" || k === "fish" ? "swim16" : "" })); }, onOk: function () { hopG(k); H9(key + "ok", 900); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- photos: tap the right one ---------- */
  function phIn16(id, k, w, h) { var g = GP16[k], s = Math.min(w * 0.94 / (2 * g[4]), h * 0.9 / (g[5] * 2)), cy = h * 0.55; return (k === "fish" ? '<rect width="' + w + '" height="' + h + '" fill="#5DB8EE"/><path d="M0 ' + (h - 14) + " Q" + w / 2 + " " + (h - 24) + " " + w + " " + (h - 14) + " V" + h + ' H0Z" fill="#F2DFA8"/>' : '<rect width="' + w + '" height="' + h + '" fill="#BFE7FF"/><rect y="' + h * 0.58 + '" width="' + w + '" height="' + h * 0.42 + '" fill="#8FD07A"/>') + group16(id, k, w / 2 - g[2] * s, cy - g[3] * s, s, { cl: k === "birds" || k === "fish" ? "swim16" : "" }); }
  function PHOT(key, en, zh, ks, ans, ok, okzh, nos) {
    var n = ks.length, X = n === 2 ? [172, 428] : [105, 300, 495], w = n === 2 ? 212 : 160, h = n === 2 ? 158 : 146, Y = 130;
    function sig(i, on) { setG("ps" + i, on ? sg16(G16[ks[i]].w, X[i], Y + h / 2 + 12, 1.15) : ""); }
    return [key, en, zh, function () { show(svg('<rect width="600" height="330" fill="#FFE9C9"/><path d="M0 268 H600 V330 H0Z" fill="#E3B67E"/><path d="M0 268 H600" stroke="#8A5A20" stroke-width="5"/>' + ks.map(function (k, i) { return itm("p" + i, '<g transform="translate(' + X[i] + " " + Y + ") rotate(" + [-2, 1.5, -1.5][i] + ')">' + print16("pr" + i, w, h, phIn16("pg" + i, k, w, h)) + "</g>"); }).join("") + ks.map(function (k, i) { return '<g id="ps' + i + '"></g>'; }).join("") + moHorn(44, 326, 0.55) + prof(556, 326, 0.4) + '<g id="ui"></g><g id="fx"></g>')); board(false); },
      { act9: "car", tp: true, items: ks.map(function (k, i) { return "p" + i; }), ans: ans, hint: "Tap a photo <small>点一张照片</small>", good: function (i) { sig(i, true); snd16(ks[i]); sparkle(X[i], Y, true); hopG(ks[i], true, "pg" + i); return 600; },
        bad: function (i) { sig(i, true); $("p" + i).firstChild.classList.add("trm14"); return 500; }, back: function (i) { $("p" + i).firstChild.classList.remove("trm14"); }, onOk: function () { H9(key + "ok", 900); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- a snap: the new groups pop into the big photo ---------- */
  function cam2(x, y, s) { return '<g transform="translate(' + x + " " + y + ')">' + cam16(s) + "</g>"; }
  function flash16() { SFX.snap16(); add('<rect id="flsh" width="600" height="330" fill="#fff"/>'); later(function () { rm("flsh"); }, 130); }
  function snapStage(L, h) { show(svg('<rect width="600" height="330" fill="#FFE9C9"/><path d="M0 284 H600 V330 H0Z" fill="#E3B67E"/><path d="M0 284 H600" stroke="#8A5A20" stroke-width="5"/><g transform="translate(236 158) scale(.74)">' + print16("bigp", 600, 330, townPhoto16(L)) + "</g>" + '<g id="act">' + (h == null ? cam2(544, 316, 0.8) + mia16(516, 322, 1.02) : h) + '</g><g id="ui"></g><g id="fx"></g>')); board(false); }
  // say: [[word, nth, [groups]], ...]: these groups appear on that word (hidden before)
  function SNAP(key, en, zh, old, say, more) { return [key, en, zh, function () {
    var nw = say.reduce(function (a, s) { return a.concat(s[2]); }, []); snapStage(old.concat(nw)); nw.forEach(function (k) { if (old.indexOf(k) < 0) tp16(k).style.visibility = "hidden"; });
    flash16(); say.forEach(function (s) { atW(key, s[0], function () { s[2].forEach(function (k) { var e = tp16(k); e.style.visibility = ""; hopG(k, true, "tp_" + k); snd16(k); later(function () { hopG(k, false, "tp_" + k); }, 1500); }); }, s[1]); }); H9(key, 1300); }]; }
  function tp16(k) { return document.querySelector('.tg16[data-k="' + k + '"]'); }
  var ALL16 = ["cows", "family", "team", "class", "crowd", "elephants", "birds", "sheep", "fish", "bananas", "grapes"];

  /* ---------- the wind ---------- */
  function wind16(L, id) { L.forEach(function (k, j) { AT16[k].forEach(function (p, i) { var b = $((id || "tp_") + k + "m" + i + "b"); if (b) { b.style.animationDelay = (j * 0.1 + i * 0.06).toFixed(2) + "s"; b.setAttribute("class", "blw16"); } }); }); }
  function streak16() { SFX.wind16(); add('<g id="streaks">' + [40, 92, 150, 214, 270].map(function (y, i) { return '<path class="stk16" style="animation-delay:' + (i * 0.17) + 's" d="M-320 ' + y + " q50 -18 100 0 t100 0 t100 0" + '" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>'; }).join("") + "</g>"); }
  // props that belong to a group vanish with it
  function gone16(ks) { ks.forEach(function (k, i) { later(function () { var e = tp16(k); if (e) e.style.visibility = "hidden"; }, 1500 + i * 60); }); }
  // six sheep on the clothes line, five bananas on the street
  function line16(x) { var t = (x - 176) / 256; return (1 - t) * (1 - t) * 100 + 2 * t * (1 - t) * 126 + t * t * 100; }
  function sheepLine(id) { return [0, 1, 2, 3, 4, 5].map(function (i) { var x = 200 + i * 42, y = line16(x); return '<g id="' + id + i + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g class="hng16" style="animation-delay:' + i * 0.17 + 's"><g transform="translate(-4 38) scale(.62)">' + one16("sheep", i) + '</g><path d="M-9 -7 v16 M7 -7 v16" stroke="#E5533D" stroke-width="5" stroke-linecap="round"/></g></g>'; }).join(""); }
  function bananaRoad(y) { return '<rect x="0" y="' + (y - 34) + '" width="600" height="62" fill="#B9C2D0"/><path d="M0 ' + (y - 34) + " H600 M0 " + (y + 28) + ' H600" stroke="#5B6B86" stroke-width="4"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<g transform="translate(' + (76 + i * 100) + " " + y + ')"><g class="wv9" style="animation-delay:' + i * -0.5 + 's"><g class="roll16">' + one16("bananas", i, { eyes: 1 }) + "</g></g></g>"; }).join(""); }

  /* ---------- school: a place, and a group of fish ---------- */
  function schoolH(s) { return '<g transform="scale(' + (s || 1) + ')"><path d="M-14 -112 V-146 L16 -136 L-14 -126" fill="#FFD84D" stroke="#8E2415" stroke-width="4" stroke-linejoin="round"/><rect x="-74" y="-78" width="148" height="78" fill="#F08A6C" stroke="#8E2415" stroke-width="5"/><path d="M-84 -78 L0 -118 L84 -78Z" fill="#C23A2A" stroke="#8E2415" stroke-width="5" stroke-linejoin="round"/><rect x="-46" y="-74" width="92" height="25" rx="5" fill="#fff" stroke="#8E2415" stroke-width="3"/>' + tt9("SCHOOL", 0, -55, 18, "#1E2A4A", 800) + '<path d="M-16 0 V-30 Q0 -46 16 -30 V0Z" fill="#6E3B10"/><rect x="-60" y="-42" width="26" height="22" fill="#CDE7FF" stroke="#8E2415" stroke-width="3"/><rect x="34" y="-42" width="26" height="22" fill="#CDE7FF" stroke="#8E2415" stroke-width="3"/></g>'; }
  function bag16(x, y, c) { return '<g transform="translate(' + x + " " + y + ')"><path d="M-6 -10 q6 -10 12 0" stroke="#1E2A4A" stroke-width="3" fill="none"/><rect x="-12" y="-11" width="24" height="23" rx="7" fill="' + c + '" stroke="#1E2A4A" stroke-width="3"/><rect x="-7" y="0" width="14" height="8" rx="3" fill="#fff" stroke="#1E2A4A" stroke-width="2"/></g>'; }
  function fishBags() { return [[60, 118], [150, 162], [66, 212], [236, 122], [240, 210], [330, 166]].map(function (p, i) { return '<g class="mv" id="fb' + i + '" style="transform:translate(' + p[0] + "px," + p[1] + 'px)"><g class="swim16" style="animation-delay:' + i * 0.2 + 's"><g transform="scale(1.15)">' + one16("fish", i) + bag16(-6, -21, ["#2F6FD6", "#E5533D", "#1F8A5B"][i % 3]) + "</g></g></g>"; }).join(""); }

  /* ---------- the rest ---------- */
  function REST16(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { show(svg(town16({ g: 190 }) + '<ellipse cx="300" cy="302" rx="250" ry="24" fill="#FFE9A6" stroke="#C99A00" stroke-width="4"/>' + '<g id="grp">' + group16("g", "family", 236, 300, 0.9) + "</g>" + moHorn(80, 312, 0.8) + prof(502, 316, 0.85) + '<g id="act"></g><g id="ui"></g><g id="fx"></g>')); saveAt(scene + 1); SFX.chime(); var my = run; later(function () { if (my !== run || window.__key !== key) return; add('<g id="zz9">' + tt9("Z", 122, 226, 32, "#4B2C9A", 800) + tt9("z", 146, 200, 25, "#4B2C9A", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); hopG("family"); toot(); return 700; } }];
  }

  // who speaks: t = Bolt, m = Mo, a = Mia
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "a" ? $("mia") : null; }
  /* ---------- the voice says a collective noun: its sign lights up ---------- */
  function name13(L, n) { var x = L[n] ? L[n][0].toLowerCase().replace(/[^a-z]/g, "") : ""; x = { herds: "herd", flocks: "flock", bunches: "bunch" }[x] || x; return CR16[x] ? x : ""; }
  function find13(key, c) {
    var po = document.querySelectorAll(".prow.lit"), row = po[po.length - 1], r = null, T;
    if (row) { T = row.querySelectorAll('.tk b[data-c="' + c + '"]'); Array.prototype.forEach.call(T, function (e) { e.classList.add("lmpH13"); r = e; }); return r; }
    T = document.querySelectorAll('#sv [data-sg="' + c + '"]'); Array.prototype.forEach.call(T, function (e) { var w = +e.getAttribute("data-w") + 26; e.querySelector(".sgi").insertAdjacentHTML("afterbegin", '<g class="lamp13 hk14" data-lamp="' + c + '"><rect class="lmp13" x="' + -w / 2 + '" y="-36" width="' + w + '" height="72" rx="20" fill="#FFEB3B" stroke="#E5533D" stroke-width="4"/></g>'); r = e; });
    return r;
  }
