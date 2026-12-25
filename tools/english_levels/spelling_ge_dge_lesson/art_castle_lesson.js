  /* ===================== The Silent Guard, the lesson: places, magic and tasks (castle, d, e, vowels, things come from hh/castle.js) ===================== */
  function speakerEl(key) { var s = SPK[key]; return $({ k: "kmx", t: "prof", b: "ben36", p: "rep", m: "mos", q: "que36" }[s] || "none") || (s === "m" ? $("mo") : null); }
  // one letter in the text: s short vowel, l long vowel, d, g
  function L36(t, k) { return '<b class="l36 l36' + k + '">' + t + "</b>"; }
  var GE36 = L36("g", "g") + ", " + L36("e", "g"), DGE36 = L36("d", "d") + ", " + GE36;
  // a word in its colours, normal writing; one word for the voice. hole: the end is still missing
  function C36(w, hole, cap) { var q = W36[w], b = cap ? q[0].charAt(0).toUpperCase() + q[0].slice(1) : q[0], t = "<b>" + b + '</b><b class="t36' + kv36(w) + '">' + q[1] + "</b>"; if (hole) return '<span class="cwT" data-say="' + w + '"><b>' + q[0] + q[1] + "</b>☐</span>"; return '<span class="cwT">' + t + (q[2] === "dge" ? '<b class="t36d">d</b>' : "") + '<b class="t36g">ge</b></span>'; }
  /* ---------- sounds ---------- */
  SFX.mag36 = function () { [880, 988, 1175, 1319, 1568, 1760].forEach(function (f, i) { bz(f, i * 0.07, 0.22, "sine", 0.1); }); };
  SFX.ndl36 = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), l = c.createOscillator(), a = c.createGain(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(160, t); o.frequency.linearRampToValueAtTime(420, t + 1.2); l.frequency.value = 7; a.gain.value = 60; l.connect(a); a.connect(o.frequency); o.connect(g); g.connect(c.destination); env(c, g, t, 0.03, 0.2, 1.2); o.start(t); l.start(t); o.stop(t + 1.35); l.stop(t + 1.35); };
  SFX.lng36 = function () { bz(294, 0, 1.1, "triangle", 0.2); bz(588, 0, 1.1, "sine", 0.06); };
  SFX.srt36 = function () { bz(294, 0, 0.14, "triangle", 0.24); };
  SFX.que36 = function () { [[392, 0], [392, 0.16], [523, 0.32], [659, 0.56], [784, 0.8]].forEach(function (n) { bz(n[0], n[1], n[1] > 0.7 ? 0.6 : 0.16, "sawtooth", 0.06); bz(n[0] / 2, n[1], 0.2, "triangle", 0.1); }); };
  // the piano of the silent film: quick left hand, a funny tune
  SFX.pia36 = function (bars, sad) { for (var b = 0; b < (bars || 2); b++) { var m = sad ? [440, 415, 440, 523, 494, 440, 415, 330] : [523, 659, 587, 784, 659, 587, 523, 392]; m.forEach(function (f, i) { bz(f, b * (sad ? 3.2 : 1.76) + i * (sad ? 0.4 : 0.22), sad ? 0.5 : 0.2, "triangle", 0.12); }); [131, 196, 147, 196].forEach(function (f, i) { bz(sad ? f * 0.84 : f, b * (sad ? 3.2 : 1.76) + i * (sad ? 0.8 : 0.44), 0.2, "triangle", 0.13); }); } };
  SFX.sci36 = function () { [330, 392, 494, 392, 587, 494].forEach(function (f, i) { bz(f, i * 0.13, 0.1, "square", 0.04); }); };
  /* ---------- people ---------- */
  function que36(x, y, s, o) { return '<g id="que36">' + gAt(x, y, s, '<g class="tk30">' + queen36(o || {}) + "</g>") + "</g>"; }
  function ben36(x, y, s, o) { return '<g id="ben36">' + gAt(x, y, s, '<g class="tk30">' + person17("Ben", o || {}) + "</g>") + "</g>"; }
  function bolt36(x, y, s) { return np23(prof(x, y, s)); }
  function ink36(t, x, y, fs) { var w = wd20(t, fs) + 36; return R30(x - w / 2, y - fs * 0.82, w, fs * 1.6, 12, "#fff", "#5B6B86", 4) + tt9(t, x, y + fs * 0.33, fs, K19, 800); }
  /* ---------- a word as figures: letters, the vowel, (the guard), g and the silent e. q: w, x, y, s, u 0..1 how long the vowel is, d "" no place | 1 the guard stands there | "hole" the place is empty, da / df arm and face of d, e the wand is up, ef face of e ---------- */
  function lt36(c) { var K = K36.c; return '<path d="M-10 -10 V-3 H-20 M10 -10 V-3 H20"' + s19("#1E2A4A", 7) + ' fill="none"/>' + R30(-25, -66, 50, 58, 12, "#fff", K[0], 4.6) + tt9(c, 0, -24, 42, K[1], 800); }
  function row36(q) {
    var W = W36[q.w], D = W[2] === "dge" || q.d, b = W[0].split(""), P = b.map(function (c) { return [56, "b", c]; }).concat([[72, "v"]], D ? [[104, "d"]] : [], [[72, "g"], [104, "e"]]), tot = P.reduce(function (a, p) { return a + p[0]; }, 0), x = q.x - tot * q.s / 2, h = "", R = { s: q.s, y: q.y };
    P.forEach(function (p) { var m = x + p[0] * q.s / 2; R[p[1]] = m; x += p[0] * q.s; h += p[1] === "b" ? gAt(m, q.y, q.s, lt36(p[2])) : p[1] === "v" ? gAt(m, q.y, q.s, vow36(W[1], q.u || 0)) : p[1] === "g" ? gAt(m, q.y, q.s, g36()) : p[1] === "e" ? gAt(m + 8 * q.s, q.y, q.s, e36({ cast: q.e, face: q.ef })) : q.d === 1 ? '<g id="dwk">' + gAt(m, q.y, q.s, d36({ arm: q.da, face: q.df })) + "</g>" : gAt(m, q.y, q.s, R30(-34, -10, 68, 12, 6, "#F1F4FA", "#8A93B0", 4)); });
    R.h = h; return R;
  }
  // the scene with a word: S36 is drawn again for every moment. t(u): the thing of the word, card: [x, y, fs]
  var S36 = null;
  // the word card; while the end is missing the vowel is plain, so its colour gives nothing away
  function ask36(w, o) { var h = wrd36(w, o).h; return o.hole === "end" ? h.split(K36[kv36(w)][1]).join(K36.c[1]) : h; }
  function dr36(more) { var q = S36, R = row36(q); setG("grp", (q.back || "") + (q.t ? q.t(q.u || 0) : "") + R.h + (q.card ? gAt(q.card[0], q.card[1], 1, ask36(q.w, { fs: q.card[2], sign: q.sign, hole: q.hole })) : "") + (more || "")); return R; }
  function set36(o) { S36 = Object.assign({ x: 320, y: 220, s: 1, u: 0, d: "" }, o); return dr36(); }
  // e throws the magic. With the guard it bounces off, without it the vowel gets long. Returns the time it takes
  function cast36(cb) {
    var q = S36, blk = q.d === 1; q.e = 1; var R = dr36(), s = q.s, x0 = R.e - 78 * s, y0 = q.y - 98 * s, x1 = blk ? R.d + 40 * s : R.v, y1 = q.y - (blk ? 78 : 66) * s; SFX.mag36();
    if (blk) { q.da = "stop"; q.df = ""; }
    tw33(900, function (u) { dr36(mag36(x0, y0, x1, y1, Math.min(1, u * 1.15), blk ? 26 : 34)); }, function () {
      if (blk) { SFX.clang(); q.ef = "o"; dr36(boing36(x1 + 4, y1)); tw33(700, function (u) { dr36(u < 0.6 ? boing36(x1 + 4, y1) + mag36(x1, y1, x1 + 130 * s, y1 - 150 * s, u * 1.4, 20) : ""); }, function () { q.e = 0; dr36(); if (cb) cb(); }); }
      else { SFX.lng36(); tw33(600, function (u) { q.u = es33(u); dr36(); }, function () { q.e = 0; dr36(); sparkle(R.v, q.y - 90 * s, true); if (cb) cb(); }); }
    });
    return blk ? 1750 : 1650;
  }
  /* ---------- 0. the dark hall ---------- */
  function big36(on) { var L = ["b", "a", "d", "g", "e"]; return L.map(function (c, i) { return gAt(212 + i * 76, 118, 1.45, tile33(c, "a", { on: on === i })).replace(/#2F6FD6/g, K36.c[0]).replace(/#173F85/g, K36.c[1]); }).join(""); }
  function dark36(x, y) { return '<path fill-rule="evenodd" d="M-10 -10 H610 V340 H-10Z M' + (x - 74) + " " + y + " a74 74 0 1 0 148 0 a74 74 0 1 0 -148 0Z" + '" fill="#0A0E24"/><circle cx="' + x + '" cy="' + y + '" r="74" fill="none"' + s19("#FFE27A", 7) + "/>"; }
  function trcTask(q, cb) {
    var U = base21(q), T = U.T, P = [488, 246], done = false; T.kind = "pull"; T.sel = "#trg";
    setG("its", '<g id="drk">' + dark36(110, 90) + '</g><circle id="trg" cx="' + P[0] + '" cy="' + P[1] + '" r="44" fill="#fff" fill-opacity="0"/>');
    function go(ev) { if (done || !U.ok()) return; var b = $("sv").getBoundingClientRect(), k = 600 / b.width, x = (ev.clientX - b.left) * k, y = (ev.clientY - b.top) * k; ev.preventDefault(); setG("drk", dark36(x, y)); if (Math.abs(x - P[0]) + Math.abs(y - P[1]) < 74) { done = true; U.lock(); SFX.boing(); later(function () { setG("its", ""); SFX.click(); U.yes(cb); }, 700); } }
    $("sv").addEventListener("pointerdown", go); $("sv").addEventListener("pointermove", go);
  }
  function act9Task(q, cb) { var a = q.act9; return a === "torch" ? trcTask(q, cb) : a === "order" ? ordTask(q, cb) : a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
  // the child's idea about d
  var ID36 = null;
  function idea36(i, on) { return R30(-84, -96, 168, 188, 13, on ? "#FFE98A" : "#FFF7DF", on ? "#E08A00" : "#5B6B86", 5) + (i === 0 ? gAt(4, 42, 0.98, d36({ face: "sleep" })) + tt9("z", 52, -52, 24, K19, 800) + tt9("z", 66, -70, 18, K19, 800) : i === 1 ? gAt(20, 42, 0.9, d36({ arm: "up" })) + gAt(-52, 42, 0.8, vow36("a", 0)) : gAt(4, 42, 0.98, d36({ arm: "hungry" }))) + tt9(["sleeps", "helps a letter", "looks for food"][i], 0, 76, 24, K19, 800); }
  function BACK36() {
    function sc() { var g = ID36; sc33({ w: hall36({ t: "day", win: 1 }), cast: kim33(90, 322, 1.4, "up"), grp: g === null ? gAt(330, 312, 1.5, d36({ arm: "up", badge: 0 })) : gAt(320, 170, 1.2, idea36(g, 1)) }); H9(XL13["j" + (g === null ? 3 : g)][0], 700); }
    var s = XL13.j3.concat([sc]); s.pick = function () { return XL13["j" + (ID36 === null ? 3 : ID36)].concat([sc]); }; return s;
  }
  /* ---------- 1. the sound lab ---------- */
  function lab36() { return R30(0, 0, 600, 330, 0, "#BFE9E4") + '<rect y="262" width="600" height="68" fill="#5E8C8A"/><path d="M0 262 H600"' + s19("#1F4B4A", 6) + "/>" + R30(16, 40, 104, 12, 3, "#8A5A2E", "#5A3410", 3) + gAt(38, 40, 1, '<path d="M-8 0 V-20 H8 V0 M-8 -8 H8" fill="#FF9AD5"' + s19("#9C2A6C", 3) + "/>") + gAt(68, 40, 1, '<path d="M-6 -26 V-14 L-16 0 H16 L6 -14 V-26Z" fill="#8BE08A"' + s19("#1F5E22", 3) + "/>") + gAt(98, 40, 1, '<circle cy="-11" r="11" fill="#FFD84D"' + s19("#8A4300", 3) + "/>") + R30(136, 14, 452, 234, 16, "#12203F", "#0B1226", 7); }
  // one sound picture: bars; the vowel in the middle, the end green. n: so many parts are there; o.on part; o.plain: only the vowel has a colour
  function wav36(w, x, y, o) {
    o = o || {}; var q = W36[w], L = kv36(w) === "l", P = [[56, "#A9B6D3", q[0]], [L ? 178 : 56, K36[L ? "l" : "s"][0], q[1]], [108, "#53C98A", q[2]]], tot = P[0][0] + P[1][0] + P[2][0], cx = x - tot / 2, h = "", R = [];
    P.forEach(function (p, k) { if (o.n !== undefined && k >= o.n) { cx += p[0]; return; } R.push([cx + p[0] / 2, p[0]]); if (o.on === k) h += R30(cx + 1, y - 48, p[0] - 2, 128, 10, "#24386B", "#FFE27A", 4); for (var i = 0; i < Math.floor((p[0] - 8) / 13); i++) { var a = [26, 58, 40, 68, 34, 60, 46][(i * 3 + k * 2) % 7] * (k === 1 ? 1.12 : k ? 0.86 : 0.7); h += R30(cx + 8 + i * 13, y - a / 2, 8, a, 4, p[1], p[1], 1); }
      if (!o.nolab) { if (k === 2) { var f = 38, d = p[2] === "dge", xd = cx + p[0] / 2; h += d ? tt9("d", xd - wd20("ge", f) / 2, y + 70, f, "#C6A2FF", 800) + tt9("ge", xd + wd20("d", f) / 2, y + 70, f, "#7CE3AB", 800) : tt9("ge", xd, y + 70, f, "#7CE3AB", 800); } else h += tt9(p[2], cx + p[0] / 2, y + 70, 38, k ? (L ? "#8FC0FF" : "#FFC06B") : "#fff", 800); } cx += p[0]; });
    return { h: h, at: R };
  }
  function lbs36(o) { sc33({ w: lab36() + (o.w || ""), cast: bolt36(70, 324, 0.8), grp: o.grp, ui: o.ui, act: o.act }); }
  // the two waves to choose from
  function sw36(i) { var L = i === 1, n = L ? 13 : 3, K = K36[L ? "l" : "s"], h = "", j; for (j = 0; j < n; j++) { var a = [34, 60, 46, 64, 40][j % 5]; h += R30(-n * 6.5 + j * 13, -8 - a / 2, 9, a, 4, K[0], K[0], 1); } return gAt(250 + i * 224, 184, 1, R30(-104, -50, 208, 106, 14, "#fff", K[0], 5) + h + tt9(L ? "long" : "short", 0, 46, 24, K[1], 800)); }
  function WAV36(key, w, en, zh, ok, okzh, no) { var a = kv36(w) === "l" ? 1 : 0; return PIC29(key, 2, a, sw36, function () { lbs36({ grp: ink36(w, 362, 74, 50) }); }, en, zh, ok, okzh, a ? [no, null] : [null, no], { hint: "Tap the right sound wave <small>点一点正确的声波</small>", bad: function (i) { (i ? SFX.lng36 : SFX.srt36)(); return shkc23("p" + i); }, good: function (i) { (i ? SFX.lng36 : SFX.srt36)(); sparkle(250 + i * 224, 170, true); return 700; }, onOk: function () { lbs36({ grp: wav36(w, 362, 76, { on: 1 }).h + gAt(362, 206, 0.9, wrd36(w, { fs: 36, sign: 1 }).h) }); H9(key + "ok", 1000); } }); }
  /* ---------- 2. the magic show ---------- */
  function mgs36() { return R30(0, 0, 600, 330, 0, "#2B1650") + [[190, 40], [300, 24], [430, 46], [250, 92], [520, 100]].map(function (p) { return star31(p[0], p[1], 7, "#FFE45C", "#9C5E00"); }).join("") + '<path d="M0 0 H70 Q56 150 84 262 H0Z M600 0 H556 Q566 150 544 262 H600Z" fill="#C2284B"' + s19("#5E0F22", 6) + '/><path d="M24 0 Q18 140 34 262 M50 0 Q42 140 58 262 M580 0 Q586 140 574 262"' + s19("#8E1735", 5) + ' fill="none"/><rect y="258" width="600" height="72" fill="#B9763A"/><path d="M0 258 H600"' + s19("#5A3410", 6) + "/>"; }
  function things36(w, x, y, s) { return gAt(x, y, s, w === "cage" ? cage36() : w === "page" ? page36() : w === "stage" ? stage36(gAt(0, -22, 0.62, person17("Mia", { arm: "up" }))) : w === "huge" ? melon36(1.25) + gAt(-104, 0, 0.36, moR({})) : w === "badge" ? gAt(0, -44, 1, badge36()) : w === "hedge" ? hedge36() : w === "fudge" ? fudge36() : w === "fridge" ? fridge36(1, gAt(0, -98, 0.42, fudge36())) : judge36({})); }
  /* ---------- 3. the bridge ---------- */
  function river36() { return R30(0, 0, 600, 330, 0, "#BEE7FF") + cloud31(70, 44, 1, "#fff", "#8FB9DD") + cloud31(548, 60, 0.9, "#fff", "#8FB9DD") + '<path d="M0 206 Q150 190 300 200 T600 204 V330 H0Z" fill="#8FD36B"' + s19("#2F6B1E", 5) + '/><path d="M176 330 Q196 270 182 238 H418 Q404 270 424 330Z" fill="#5BB8EE"' + s19("#1D5F8A", 5) + '/><path d="M230 316 q12 -8 24 0 t24 0 M330 304 q12 -8 24 0 t24 0" fill="none"' + s19("#C6ECFF", 5) + "/>"; }
  function mbr36(u) { // Mo walks on the bridge, or hangs on the noodle
    return u < 0.5 ? gAt(300, 262, 1, bridge36(u)) + (u < 0.05 ? '<g id="mos" class="mwk36">' + gAt(300, 200, 0.52, moR({})) + "</g>" : gAt(300, 214 + u * 60, 0.52, moR({}))) : gAt(300, 262, 1, bridge36(u)) + '<g id="mos"><g class="swg36">' + gAt(300, 330, 0.56, moR({}) + '<path d="M-18 -44 L-34 -108 M18 -44 L34 -108"' + s19("#6E7890", 11) + '/><path d="M-18 -44 L-34 -108 M18 -44 L34 -108"' + s19("#AEB8C8", 6) + "/>") + "</g></g>";
  }
  function brd36(o) { sc33({ w: river36(), cast: kim33(52, 322, 0.98, o.ka, o.kf), its: o.its, ui: o.ui }); set36(Object.assign({ w: "bridge", x: 322, y: 126, s: 0.8, d: 1, t: mbr36, card: [98, 172, 32] }, o.q)); }
  function gone36(ms) { // d steps aside to the right
    S36.d = "hole"; S36.hole = "d"; dr36(); setG("act", '<g class="hop33">' + gAt(536, 300, 0.95, d36({ arm: "shrug" })) + "</g>"); SFX.whoosh(); lt33(function () { cast36(function () { SFX.ndl36(); }); }, ms || 500); return 2300; }
  /* ---------- 4. the match ---------- */
  var GO36 = gAt(196, 236, 1.02, goal35());
  function rep36() { return rep35(); }
  function pit36(n) { return pitch35({ t: "SAVED: " + n }); }
  function mat36(n, w, o) { o = o || {}; sc33({ w: pit36(n), cast: rep36(), its: o.its, act: o.act }); set36(Object.assign({ w: w, x: 348, y: 236, s: 0.92, d: "hole", hole: "end", card: [420, 54, 40], back: GO36 }, o.q)); }
  function chc36(i) { return gAt([240, 440][i], 286, 1, R30(-92, -36, 184, 74, 13, i ? "#FFF1D6" : "#EDE4FF", i ? "#8A4300" : "#46208A", 5) + (i ? tt9("no guard", 0, 11, 32, "#8A4300", 800) : gAt(-52, 30, 0.5, d36({ arm: "up" })) + tt9("guard", 32, 11, 31, "#46208A", 800))); }
  // send the guard in, or let the magic pass
  function GRD36(key, n, w, en, zh, ok, okzh, no) {
    var a = kv36(w) === "l" ? 1 : 0; return PIC29(key, 2, a, chc36, function () { mat36(n, w); }, en, zh, ok, okzh, a ? [no, null] : [null, no], {
      hint: "Guard, or no guard? <small>要卫兵，还是不要？点一点</small>",
      bad: function (i) { SFX.boing(); if (i === 0) { S36.d = 1; S36.da = "shrug"; dr36(); } else { S36.ef = "o"; dr36(); } return shkc23("p" + i); },
      back: function () { S36.d = "hole"; S36.da = ""; S36.ef = ""; S36.e = 0; dr36(); },
      good: function () { setG("its", ""); return end36(!a); }, onOk: function () { setG("ui", ""); S36.t = function () { return things36(w, 540, 322, w === "page" ? 0.6 : 0.62); }; dr36(); if (!a) { S36.da = "up"; dr36(); setG("wld", pit36(n + 1)); } SFX.cheer(); H9(key + "ok", 900); } });
  }
  // the word gets its end; then the ball of magic flies
  function end36(g) { S36.d = g ? 1 : ""; S36.hole = ""; S36.sign = 1; S36.da = "stop"; dr36(); SFX.click(); lt33(function () { cast36(); }, 250); return 2100; }
  /* ---------- 5. the silent film ---------- */
  function flm36(h, o) { return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + grey28(h) + '<path d="M60 0 V330 M412 0 V330"' + s19("#8C919F", 1.6) + "/>" + '<g class="fli36"><circle cx="130" cy="60" r="3" fill="#1B1D24"/><circle cx="470" cy="210" r="4" fill="#1B1D24"/><circle cx="330" cy="30" r="3" fill="#1B1D24"/></g>' + '<path d="M0 0 H600 V330 H0Z" fill="none"' + s19("#111318", 34) + "/></svg>"; }
  function ttl36(L, zh) { return R30(0, 0, 600, 330, 0, "#15171D") + R30(34, 30, 532, 270, 4, "#15171D", "#D7DAE2", 5) + R30(46, 42, 508, 246, 2, "#15171D", "#8C919F", 3) + L.map(function (t, i) { return tt9(t, 300, 178 + (i - (L.length - 1) / 2) * 58, 46, "#F1F2F6", 700); }).join(""); }
  function old36() { return hall36({ t: "day" }); }
  function fl136() { return old36() + gAt(90, 236, 0.8, vow36("a", 0)) + gAt(150, 236, 0.8, g36()) + gAt(214, 236, 0.8, lt36("b")) + gAt(268, 236, 0.8, lt36("c")) + gAt(462, 308, 1.5, d36({ arm: "cry" })); }
  function fl236() { return old36() + gAt(90, 300, 1.2, vow36("a", 0)) + gAt(206, 304, 1.5, d36({ arm: "stop" })) + star31(296, 146, 15, "#FFE45C", "#1E2A4A") + star31(318, 116, 11, "#FFE45C", "#1E2A4A") + star31(312, 174, 9, "#FFE45C", "#1E2A4A"); }
  function fl336() { return old36() + gAt(90, 300, 1.2, vow36("u", 0)) + gAt(206, 304, 1.5, d36({ arm: "salute" })); }
  function say36(T) { return function (i, on) { var c = on ? "#fff" : "#15171D", w = 230; return gAt(454, 92 + i * 80, 1, R30(-w / 2, -32, w, 64, 4, c, "#D7DAE2", 5) + tt9(T[i], 0, 9, 25, on ? "#15171D" : "#F1F2F6", 700)); }; }
  function FLM36(key, T, pic, en, zh, ok, okzh, nos, ans) { var P = ans === 1 ? [T[1], T[0], T[2]] : [T[1], T[2], T[0]], cd = say36(P); return PIC29(key, 3, ans, function (i) { return cd(i); }, function () { sc33({ w: flm36(pic()) }); SFX.pia36(3); }, en, zh, ok, okzh, nos, { hint: "Tap the right words <small>点一点正确的话</small>", bad: function (i) { SFX.pag33 && SFX.pag33(); return shkc23("p" + i); }, good: function (i) { $("p" + i).firstChild.innerHTML = cd(i, 1); SFX.click(); return 400; }, onOk: function () { if (key === "fq2") at33(key + "ok", "end", function () { sc33({ w: flm36(ttl36(["THE END"])) }); SFX.pia36(1); }, 1, -150); H9(key + "ok", 1000); } }); }
  /* ---------- 6. the exam ---------- */
  function exm36(n, o) { o = o || {}; sc33({ w: hall36({ t: "day", win: 1 }), cast: que36(74, 322, 1.2, { arm: o.qa, face: o.qf }) + gAt(540, 322, 0.98, d36({ arm: o.da || "", face: o.df })), grp: o.grp, ui: [0, 1, 2, 3].map(function (i) { return star31(228 + i * 48, 26, 17, i < n ? "#FFD84D" : "#F7E9CB", i < n ? "#9C5E00" : "#A88A5A"); }).join("") + (o.ui || "") }); }
  function xpc36(w, h) { return gAt(306, 88, 1, ask36(w, { fs: 50, hole: h ? "end" : "", sign: !h })) + '<ellipse cx="306" cy="248" rx="112" ry="11" fill="#D43A5E"' + s19("#7A1430", 4) + "/>" + things36(w, 306, 248, w === "fridge" ? 0.72 : w === "judge" ? 0.74 : 0.84); }
  // sw: which side ge stands on
  function EXM36(key, n, w, sw, en, zh, ok, okzh) {
    var T = sw ? ["dge", "ge"] : ["ge", "dge"], a = T.indexOf(W36[w][2]), no = W36[w][3] ? XE2 : XE1, N = [no, no]; N[a] = null;
    return PIC29(key, 2, a, function (i) { return gAt([222, 390][i], 294, 1, card36(T[i], { fs: 38, w: 132 })); }, function () { exm36(n, { grp: xpc36(w, 1), da: "hungry", df: "o" }); }, en, zh, ok, okzh, N, { hint: "Tap the right end <small>点一点正确的词尾</small>", bad: function (i) { SFX.boing(); return shkc23("p" + i); }, good: function () { setG("grp", xpc36(w)); sparkle(306, 88, true); return 400; }, onOk: function () { exm36(n + 1, { grp: xpc36(w), da: "up", qa: "up" }); SFX.clap(); H9(key + "ok", 900); } });
  }
  /* ---------- 7. the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36" id="poster"></div>'); post36(); }
  function post36() {
    function im(h, s, y) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(gAt(150, y || 142, s, h)).replace(/class="(tea36|fla36)"/g, "") + "</svg>"; }
    function row(n, k, t, zh, h, mean, ex) { var c = K36[k]; return '<div class="prow" id="pr_' + n + '" style="border-color:' + c[0] + ';background:#fff"><div class="pn" style="color:' + c[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + "</small></div>" + h + '<div class="pt"><span class="mn">' + mean + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function w(t, id) { return '<b class="px35" id="' + id + '">' + C36(t).replace(/ class="cwT"/, "") + "</b> "; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-60 -120 120 126">' + d36({ arm: "stop" }) + '</svg>THE SILENT GUARD<svg viewBox="-60 -122 120 128">' + e36({ cast: 1 }) + "</svg></div>" +
      row(1, "s", "short vowel", "短元音 → dge", im(gAt(-44, 0, 1.15, vow36("a", 0)) + gAt(50, 0, 1.15, d36({ arm: "stop" })), 1), "quick · needs the guard", w("badge", "e1a") + w("bridge", "e1b") + w("fudge", "e1c")) +
      row(2, "l", "long vowel", "长元音 → ge", im(gAt(-44, 0, 0.98, vow36("a", 1)) + gAt(46, 0, 1.2, g36()), 1), "says its name · no guard", w("cage", "e2a") + w("page", "e2b") + w("huge", "e2c")) +
      row(3, "g", "silent e", "不发音的 e", im(gAt(30, 0, 1.15, e36({ cast: 1 })) + star31(-84, -96, 14, "#FFE45C", "#9C5E00") + star31(-112, -74, 9, "#FFE45C", "#9C5E00"), 1), "makes the vowel long", w("stage", "e3")) +
      row(4, "d", "silent d", "不发音的 d", im(gAt(-26, 0, 1.15, d36({ arm: "stop" })) + gAt(64, -84, 0.8, boing36(0, 0)), 1), "protects the short vowel", w("hedge", "e4")); SFX.ding();
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(hall36({ t: "night", win: 1, torch: 1 }) + gAt(84, 318, 1.1, vow36("a", 0)) + gAt(238, 320, 2, d36({ arm: "stop" })) + star31(352, 124, 18, "#FFE45C", "#9C5E00") + star31(384, 100, 12, "#FF9AD5", "#9C2A6C") + star31(376, 146, 10, "#FFE45C", "#9C5E00") + gAt(488, 320, 1.6, e36({ cast: 1 }))) + "</svg>"; }
  function bx36(t, zh, x, y, k) { var K = K36[k], w = wd20(t, 27) + wd20(zh, 21) + 46; return R30(x - w / 2, y - 24, w, 48, 12, K[2], K[0], 4) + tx30(t, x - w / 2 + 17, y + 9, 27, K[1]) + tx30(zh, x - w / 2 + 29 + wd20(t, 27), y + 8, 21, K[1]); }
