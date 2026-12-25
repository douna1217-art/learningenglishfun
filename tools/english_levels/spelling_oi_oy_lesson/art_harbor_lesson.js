  /* ===================== The Noise in the Fog, the lesson: places, boats and tasks (boats, anchor, people, things come from hi/harbor.js) ===================== */
  function speakerEl(key) { var s = SPK[key]; return $({ k: "kmx", t: "prof", b: "sai37", m: "mos", q: "mia37", s: "cow37" }[s] || "none") || (s === "m" ? $("mo") : null); }
  function L37(t, k) { return '<b class="l36 l36' + k + '">' + t + "</b>"; }
  var OI37 = L37("o", "i") + ", " + L37("i", "i"), OY37 = L37("o", "y") + ", " + L37("y", "y");
  // a word in its colours; one word for the voice. hole: oi / oy is still missing
  function C37(w, hole, cap) { var q = W37[w], b = q[0]; if (hole) return '<span class="cwT" data-say="' + w + '"><b>' + b + "</b>☐<b>" + q[2] + "</b></span>"; var v = q[1]; if (cap) { if (b) b = b.charAt(0).toUpperCase() + b.slice(1); else v = "Oi"; } return '<span class="cwT"><b>' + b + '</b><b class="t37' + kv37(w) + '">' + v + "</b><b>" + q[2] + "</b></span>"; }
  /* ---------- sounds ---------- */
  // the noise in the fog: a short sound from o to i, twice, far away
  SFX.noi37 = function () { var c = ac(); if (!c) return; [0, 0.75].forEach(function (d, n) { var t = c.currentTime + d, o = c.createOscillator(), a = c.createBiquadFilter(), b = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(190, t); o.frequency.linearRampToValueAtTime(330, t + 0.32); a.type = b.type = "bandpass"; a.Q.value = 5; b.Q.value = 7; a.frequency.setValueAtTime(480, t); a.frequency.linearRampToValueAtTime(330, t + 0.32); b.frequency.setValueAtTime(800, t); b.frequency.linearRampToValueAtTime(1900, t + 0.32); o.connect(a); o.connect(b); a.connect(g); b.connect(g); g.connect(c.destination); env(c, g, t, 0.04, n ? 0.4 : 0.6, 0.42); o.start(t); o.stop(t + 0.5); }); };
  SFX.hrn37 = function () { bz(98, 0, 1.3, "sawtooth", 0.07); bz(147, 0, 1.3, "triangle", 0.14); };
  SFX.son37 = function () { bz(1175, 0, 0.5, "sine", 0.14); bz(1175, 0.9, 0.4, "sine", 0.06); };
  SFX.wst37 = function () { [[392, 0], [523, 0.14], [392, 0.28], [523, 0.42], [392, 0.56], [311, 0.98], [349, 1.12], [262, 1.26]].forEach(function (n) { bz(n[0], n[1], n[1] === 0.56 || n[1] === 1.26 ? 0.5 : 0.12, "triangle", 0.2); bz(n[0] * 2, n[1], 0.1, "sine", 0.05); }); };
  SFX.gal37 = function (n) { for (var i = 0; i < (n || 6); i++) [0, 0.09, 0.18].forEach(function (d, k) { bz(150 + k * 24, i * 0.38 + d, 0.05, "square", 0.08); }); };
  SFX.anc37 = function () { for (var i = 0; i < 7; i++) bz(760 - i * 40, i * 0.06, 0.05, "square", 0.05); bz(110, 0.5, 0.4, "triangle", 0.28); };
  SFX.spl37 = function () { SFX.splash ? SFX.splash() : [600, 420, 300, 210].forEach(function (f, i) { bz(f, i * 0.05, 0.16, "sawtooth", 0.05); }); };
  SFX.gul37 = function () { [0, 0.2, 0.4, 0.6].forEach(function (d) { bz(1150, d, 0.08, "sawtooth", 0.05); bz(850, d + 0.08, 0.09, "sawtooth", 0.05); }); };
  SFX.sub37 = function () { [196, 220, 247, 294, 262].forEach(function (f, i) { bz(f, i * 0.22, 0.3, "sine", 0.16); bz(f * 1.5, i * 0.22 + 0.1, 0.2, "sine", 0.06); }); };
  SFX.cir37 = function () { [523, 494, 466, 494, 466, 440, 415, 440, 415, 392].forEach(function (f, i) { bz(f, i * 0.1, 0.09, "square", 0.05); if (i % 2 === 0) bz(131, i * 0.1, 0.1, "triangle", 0.16); }); };
  /* ---------- people ---------- */
  function sai37(x, y, s, o) { return '<g id="sai37">' + gAt(x, y, s, '<g class="tk30">' + person17("Ben", o || {}) + gAt(0, -100, 1.05, cap37()) + "</g>") + "</g>"; }
  function mia37(x, y, s, o) { return '<g id="mia37">' + gAt(x, y, s, '<g class="tk30">' + person17("Mia", o || {}) + '<path d="M-20 -108 H20 M-13 -108 V-132 H13 V-108Z" fill="#7A1D3A"' + s19("#3A0A1A", 6) + '/><path d="M-13 -113 H13"' + s19("#FFD84D", 5) + "/></g>") + "</g>"; }
  function mos37(x, y, s) { return '<g id="mos">' + gAt(x, y, s, moR({})) + "</g>"; }
  function cow37(x, y, s, o, c) { return '<g id="cow37"' + (c ? ' class="' + c + '"' : "") + ">" + gAt(x, y, s, '<g class="tk30">' + cowb37(o) + "</g>") + "</g>"; }
  function bol37(x, y, s) { return np23(prof(x, y, s)); }
  function bub37(t, x, y, w, tx) { return R30(x - w / 2, y - 30, w, 54, 20, "#fff", "#1E2A4A", 4) + '<path d="M' + (tx - 9) + " " + (y + 22) + " L" + (tx - 2) + " " + (y + 42) + " L" + (tx + 12) + " " + (y + 22) + 'Z" fill="#fff"/><path d="M' + (tx - 9) + " " + (y + 24) + " L" + (tx - 2) + " " + (y + 42) + " L" + (tx + 12) + " " + (y + 24) + '" fill="none"' + s19("#1E2A4A", 4) + "/>" + tt9(t, x, y + 8, 30, K19, 800); }
  /* ---------- the word on the water. S37 is drawn again for every moment ---------- */
  var S37 = null;
  function dr37(more) { var q = S37, R = row37(q); setG("grp", (q.back || "") + R.h + (q.wav ? wav37(q.y + 12, 0, 110) : "") + (q.card ? gAt(q.card[0], q.card[1], 1, wrd37(q.w, { fs: q.card[2], hole: q.hole, ink: q.ink, on: q.on }).h) : "") + (q.front || "") + (more || "")); return R; }
  function set37(o) { S37 = Object.assign({ x: 320, y: 236, s: 0.9 }, o); return dr37(); }
  function drop37(cb, ms) { SFX.anc37(); tw33(ms || 700, function (u) { S37.drop = es33(u); dr37(); }, function () { S37.drop = 1; S37.noanc = 0; dr37(); if (cb) cb(); }); return (ms || 700) + 250; }
  function spl37(x, y, u) { return [-2, -1, 0, 1, 2].map(function (k) { var h = 70 * u * (1 - u) * 4 / 3 * (1.6 - Math.abs(k) * 0.3); return '<path d="M' + (x + k * (10 + 16 * u)) + " " + (y - h) + ' q-7 12 0 17 q7 -5 0 -17Z" fill="#DDF3FF"' + s19("#1D5F8A", 3) + "/>"; }).join("") + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (16 + 40 * u) + '" ry="' + (5 + 8 * u) + '" fill="none"' + s19("#DDF3FF", 4) + "/>"; }
  /* ---------- 0. night: look for the paper with the light ---------- */
  var PAP37 = [150, 262];
  function find37() { return har37({ t: "night", lh: false }) + gAt(PAP37[0], PAP37[1], 0.6, pap37()) + gAt(330, 246, 0.9, tboat37()) + gAt(420, 292, 0.9, fish37("#FF9A3C", "#8A4300")) + gAt(60, 200, 0.8, gull37()); }
  function beam37(x, y) { var r = 76, lx = 512, ly = 56, a = Math.atan2(y - ly, x - lx), px = -Math.sin(a) * r, py = Math.cos(a) * r; return '<path fill-rule="evenodd" d="M-10 -10 H610 V340 H-10Z M' + (x - r) + " " + y + " a" + r + " " + r + " 0 1 0 " + r * 2 + " 0 a" + r + " " + r + " 0 1 0 -" + r * 2 + ' 0Z" fill="#0A0E24"/><path d="M' + lx + " " + ly + " L" + (x + px) + " " + (y + py) + " M" + lx + " " + ly + " L" + (x - px) + " " + (y - py) + '"' + s19("#FFE27A", 5) + "/><circle cx=\"" + x + '" cy="' + y + '" r="' + r + '" fill="none"' + s19("#FFE27A", 7) + "/>" + gAt(512, 240, 1, light37({})); }
  function trc37(q, cb) {
    var U = base21(q), T = U.T, P = PAP37, done = false; T.kind = "pull"; T.sel = "#trg";
    setG("its", '<g id="drk">' + beam37(330, 120) + '</g><circle id="trg" cx="' + P[0] + '" cy="' + P[1] + '" r="44" fill="#fff" fill-opacity="0"/>');
    function go(ev) { if (done || !U.ok()) return; var b = $("sv").getBoundingClientRect(), k = 600 / b.width, x = (ev.clientX - b.left) * k, y = (ev.clientY - b.top) * k; ev.preventDefault(); setG("drk", beam37(x, y)); if (Math.abs(x - P[0]) + Math.abs(y - P[1]) < 74) { done = true; U.lock(); SFX.chime(); later(function () { setG("its", ""); U.yes(cb); }, 700); } }
    $("sv").addEventListener("pointerdown", go); $("sv").addEventListener("pointermove", go);
  }
  function act9Task(q, cb) { var a = q.act9; return a === "torch" ? trc37(q, cb) : a === "order" ? ordTask(q, cb) : a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
  function ngt37(o) { return har37({ t: "night", fog: o && o.fog === 0 ? 0 : 1, on: 1 }) + dock37(290, o && o.dw || 210); }
  // the child's idea
  var ID37 = null;
  function idea37(i, on) { return R30(-84, -96, 168, 188, 13, on ? "#FFE98A" : "#FFF7DF", on ? "#E08A00" : "#5B6B86", 5) + (i === 0 ? gAt(0, 46, 1.02, person17("Ben", {}) + gAt(0, -100, 1.05, cap37())) : i === 1 ? gAt(0, 46, 0.6, kill19(bol37(0, 0, 1))) : fog37([[0, 6, 0.86], [10, -34, 0.6]]) + tt9("?", 0, 14, 90, "#7A3FD0", 800)) + tt9(["the sailor", "Bolt", "somebody else"][i], 0, 77, 23, K19, 800); }
  function BACK37() {
    function sc() { var g = ID37; brd37({ st: ["x", "1", ""], ka: "up", ui: g === null ? "" : '<g class="pop28">' + gAt(300, 176, 1.1, idea37(g, 1)) + "</g>" }); H9(XL13["j" + (g === null ? 3 : g)][0], 700); }
    var s = XL13.j3.concat([sc]); s.pick = function () { return XL13["j" + (ID37 === null ? 3 : ID37)].concat([sc]); }; return s;
  }
  /* ---------- 1. the sonar room ---------- */
  function rom37() { return R30(0, 0, 600, 330, 0, "#17323C") + '<path d="M0 60 H600 M0 270 H600"' + s19("#0B1C22", 6) + "/>" + [30, 90, 150, 210, 270, 330, 390, 450, 510, 570].map(function (x) { return '<circle cx="' + x + '" cy="30" r="4" fill="#4C7F8C"/>'; }).join("") + '<rect y="272" width="600" height="58" fill="#0F242B"/>' + [[200, "#E5533D"], [240, "#FFD84D"], [280, "#5DB85A"], [470, "#4C8CE8"], [510, "#FF9A3C"]].map(function (p) { return '<circle cx="' + p[0] + '" cy="300" r="11" fill="' + p[1] + '"' + s19("#0B1C22", 4) + "/>"; }).join("") + '<path d="M330 300 H430"' + s19("#4C7F8C", 8) + "/>"; }
  function scr37(h) { return R30(146, 14, 440, 244, 20, "#06281C", "#4C7F8C", 9) + '<path d="M146 136 H586 M366 18 V254" ' + s19("#0F4A34", 3) + "/>" + (h || ""); }
  function rad37() { return R30(146, 14, 440, 244, 20, "#06281C", "#4C7F8C", 9) + '<circle cx="366" cy="136" r="108" fill="#0A3B28"' + s19("#36C98A", 4) + '/><circle class="png37" cx="366" cy="136" r="100" fill="none"' + s19("#36C98A", 4) + '/><circle cx="366" cy="136" r="36" fill="none"' + s19("#1C7A54", 3) + '/><path d="M258 136 H474 M366 28 V244"' + s19("#1C7A54", 3) + '/><g transform="translate(366 136)"><path class="swp37" d="M0 0 L0 -104"' + s19("#8BF5C4", 6) + "/></g>" + [[320, 90], [420, 110], [400, 190]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#FFE27A"/>'; }).join(""); }
  // a sound as a line of waves; the middle piece is always the same shape. o.on: that piece is lit, o.n parts, o.let: letters under it
  function snd37(w, x, y, o) {
    o = o || {}; var q = W37[w], P = [q[0] ? 86 : 0, 150, q[2] ? 86 : 0], tot = P[0] + P[1] + P[2], cx = x - tot / 2, h = "", R = [];
    P.forEach(function (d, k) { if (!d) return; var m = cx + d / 2, p = "M" + (cx + 4) + " " + y, i, n = k === 1 ? 4 : 5, st = (d - 8) / (n * 2), A = k === 1 ? [16, 34, 42, 24] : k ? [18, 26, 12, 22, 10] : [26, 14, 30, 18, 22]; for (i = 0; i < n; i++) p += " q" + st / 2 + " " + -A[i] * 1.6 + " " + st + " 0 q" + st / 2 + " " + A[i] * 1.6 + " " + st + " 0";
      if (o.only !== undefined && o.only !== k) { R.push([m, d]); cx += d; return; } if (k === 1 && o.on) h += R30(cx, y - 44, d, o.let ? 118 : 88, 12, "#14523A", "#FFE27A", 4); h += '<path d="' + p + '" fill="none"' + s19(k === 1 && (o.on || o.plain === undefined) ? "#FFE27A" : "#8BF5C4", 6) + "/>"; if (o.let) h += tt9(q[k], m, y + 64, 38, k === 1 ? (kv37(w) === "y" ? "#FFB870" : "#9CC8FF") : "#fff", 800); R.push([m, d]); cx += d; });
    return { h: h, at: R };
  }
  function son37(o) { sc33({ w: rom37() + (o.w || scr37()), cast: bol37(72, 326, 0.8), grp: o.grp, ui: o.ui, act: o.act }); }
  // things to listen to: a bear, a cup, a fish
  function thg37(i, x) { return gAt(x, 170, 1, R30(-62, -72, 124, 134, 14, "#fff", "#5B6B86", 5) + (i === 0 ? gAt(0, 48, 1.05, bear37()) : i === 1 ? '<path d="M-30 -30 H26 V14 Q24 36 4 36 H-10 Q-28 36 -30 14Z" fill="#8BE0C4"' + s19("#1C6A54", 5) + '/><path d="M26 -16 H42 V12 H26" fill="none"' + s19("#1C6A54", 6) + "/>" : gAt(4, 0, 1.4, fish37("#FF9A3C", "#8A4300")))); }
  /* ---------- 2. the western ---------- */
  function bigy37(u) { return tt9("y", 330, 130, 190, "#8A3F00", 800) + '<path d="M296 178 Q286 196 300 ' + (206 + 26 * u) + '" fill="none"' + s19("#8A3F00", 9) + "/>" + '<g class="swy37">' + gAt(300, 232 + 40 * u, 1.1, anc37()) + "</g>"; }
  function wes37(o) { sc33({ w: west37(), cast: o.cast === undefined ? cow37(92, 210, 0.86, { arm: o.arm }) : o.cast, grp: o.grp, act: o.act, ui: o.ui }); }
  function kidjoy37() { return gAt(484, 200, 1.05, '<g class="jmp36">' + person17("Kim", { arm: "up" }) + "</g>"); }
  /* ---------- 3. the flying letters ---------- */
  function tnt37() { return R30(0, 0, 600, 330, 0, "#3A1F6B") + [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M300 -60 L' + (i * 120 - 60) + " 252 H" + (i * 120) + 'Z" fill="#4E2C8A"/>'; }).join("") + '<path d="M0 0 H600 V26 Q575 52 550 26 Q525 52 500 26 Q475 52 450 26 Q425 52 400 26 Q375 52 350 26 Q325 52 300 26 Q275 52 250 26 Q225 52 200 26 Q175 52 150 26 Q125 52 100 26 Q75 52 50 26 Q25 52 0 26Z" fill="#E5533D"' + s19("#7A1D10", 5) + '/><rect y="286" width="600" height="44" fill="#E0B070"/><path d="M0 286 H600"' + s19("#7A5420", 5) + '/><path d="M150 286 V206 M584 286 V206"' + s19("#C9CFDB", 11) + '/><path d="M150 206 H584"' + s19("#FFE27A", 6) + "/>"; }
  // one acrobat: a letter with arms and legs. l / r: the arms: "out" hand in hand, "up", "" down
  function acr37(c, k, o) { o = o || {}; var K = K37[k], a = function (d, m) { return m === "out" ? "M" + d * 24 + " -46 L" + d * 44 + " -46" : m === "reach" ? "M" + d * 24 + " -46 L" + d * 52 + " -62" : m === "up" ? "M" + d * 24 + " -46 L" + d * 42 + " -76" : "M" + d * 24 + " -44 L" + d * 36 + " -24"; }; return '<path d="M-10 -10 V-2 H-18 M10 -10 V-2 H18" fill="none"' + s19("#1E2A4A", 7) + '/><path d="' + a(-1, o.l) + " " + a(1, o.r) + '"' + s19("#1E2A4A", 10) + '/><path d="' + a(-1, o.l) + " " + a(1, o.r) + '"' + s19("#FFD9B0", 5) + "/>" + R30(-24, -72, 48, 62, 13, K[2] || "#fff", K[0], 4.6) + tt9(c, 0, -27, 44, K[1], 800); }
  // the letters of a word hand in hand on the rope. n letters are up; the i reaches out when nobody is there
  function chn37(w, x, y, s, n) { var q = W37[w], L = (q[0] + q[1] + q[2]).split(""), v = q[0].length, h = "", x0 = x - (L.length - 1) * 44 * s, R = []; if (n === undefined) n = L.length; L.forEach(function (c, i) { var m = x0 + i * 88 * s; R.push(m); if (i >= n) return; var a = acr37(c, i === v || i === v + 1 ? kv37(w) : "c", { l: i ? "out" : "up", r: i < n - 1 ? "out" : i < L.length - 1 ? "reach" : "up" }); h += gAt(m, y, s, i === n - 1 && n < L.length ? '<g class="wob37">' + a + "</g>" : a); }); return { h: h, at: R }; }
  function cir37(o) { sc33({ w: tnt37(), cast: mia37(66, 322, 1.2, o.ma || {}), grp: o.grp, act: o.act, ui: o.ui, its: o.its }); }
  /* ---------- 4. the dangerous experiment ---------- */
  function exp37(o) { sc33({ w: har37({ t: "day", lh: false }), cast: dock37(262, 150) + bol37(70, 262, 0.72), act: o.act, ui: o.ui }); set37(Object.assign({ w: "coin", x: 372, y: 226, s: 1 }, o.q)); }
  function wrn37(t) { return R30(180, 16, 384, 54, 10, "#FFD84D", "#1E2A4A", 5) + tt9("!", 208, 57, 42, "#C2284B", 800) + tt9(t, 380, 54, 29, K19, 800) + tt9("!", 540, 57, 42, "#C2284B", 800); }
  function ncd37(x, y, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')">' + R30(-24, -28, 48, 52, 9, "#fff", "#5B6B86", 4) + tt9("n", 0, 13, 44, K37.c[1], 800) + "</g>"; }
  // the anchor goes down, the boats stop, the n flies on into the sea
  function bang37() { S37.lost = 0; SFX.anc37(); tw33(500, function (u) { S37.drop = u; dr37(); }, function () { var R = row37(S37), x0 = R.at.e; S37.lost = 1; SFX.whoosh(); tw33(900, function (u) { dr37(ncd37(x0 + 72 * u, 200 - 150 * 4 * u * (1 - u) * 0.8 + 66 * u, 540 * u)); }, function () { SFX.spl37(); tw33(700, function (u) { dr37(spl37(x0 + 72, 272, u)); }, function () { S37.front = ncd37(x0 + 68, 282, 24) + wav37(290, 0, 60); dr37(); }); }); }); return 2500; }
  function pic37(h, y) { return gAt(536, 74, 1, R30(-46, -46, 92, 92, 12, "#fff", "#5B6B86", 4) + gAt(0, y, 0.72, h)); }
  /* ---------- 5. the treasure dive ---------- */
  function bth37(h) { sc33(Object.assign({ w: sea37({}) }, h)); }
  function sgn37(o) { return '<path d="M0 0 V-62"' + s19("#5A3410", 12) + "/>" + gAt(0, -84, 1, R30(-62, -32, 124, 60, 8, "#E8B878", "#5A3410", 5) + (o ? gAt(2, -8, 0.7, hand37()) : tt9("?", 0, 14, 44, "#5A3410", 800))); }
  // blocks to build a word with: q [text, x]
  function BLD37(key, w, B, ord, en, zh, ok, okzh, ini, on) { return [key, en, zh, function () { ini(); setG("grp", gAt(300, 54, 1, wrd37(w, { fs: 50, n: 0 }).h)); }, { act9: "order", B: B.map(function (q) { return { h: card37(q[0], { fs: 40, w: q[0].length > 1 ? 96 : 76 }), x: q[1], y: 296 }; }), ord: ord, to: [300, 54, 170, 66], hint: "Tap the letters in order, or drag them up <small>按顺序点字母，也可以拖上去</small>", no: ["x" + w, "Listen: " + w + ". Which sound comes now? Do letters follow after it?", "听：" + w + "。现在该哪个音了？后面还有没有字母？"], put: function (n) { setG("grp", gAt(300, 54, 1, wrd37(w, { fs: 50, n: n }).h)); }, ok: [key + "ok", ok, okzh], onOk: function () { setG("its", ""); on(); } }]; }
  // the two answers oi / oy, in plain ink
  function two37(x, y) { return function (i) { return gAt(x[i], y, 1, card37(["oi", "oy"][i], { fs: 46, w: 112 })); }; }
  /* ---------- 6. the detective board ---------- */
  function sus37(i) { return R30(-70, -70, 140, 132, 6, "#FFFDF3", "#5A3410", 4) + (i === 0 ? gAt(0, 34, 0.88, person17("Ben", {}) + gAt(0, -100, 1.05, cap37())) : i === 1 ? gAt(0, 34, 0.52, kill19(bol37(0, 0, 1))) : tt9("?", 0, 24, 84, "#7A3FD0", 800)) + tt9(["Ahoy!", "Oil!", "…"][i], 0, 55, 20, K19, 800) + '<circle cy="-70" r="7" fill="#E5533D"' + s19("#7A1D10", 3) + "/>"; }
  // st: "x" out, "1" number one, "" open
  function brd37(o) { var X = [204, 356, 508], st = o.st || ["", "", ""]; sc33({ w: R30(0, 0, 600, 330, 0, "#5B3B26") + R30(116, 10, 476, 310, 8, "#D9A86A", "#7A4A1E", 9) + [0, 1, 2].map(function (i) { return '<path d="M354 74 L' + X[i] + ' 172"' + s19("#C2284B", 4) + "/>"; }).join("") + gAt(354, 66, 0.86, pap37({ n: o.n })) + [0, 1, 2].map(function (i) { return gAt(X[i], 240, 1, sus37(i)); }).join("") + [0, 1, 2].map(function (i) { return st[i] === "x" ? '<g><path d="M' + (X[i] - 56) + " 182 L" + (X[i] + 56) + " 290 M" + (X[i] + 56) + " 182 L" + (X[i] - 56) + ' 290"' + s19("#C2284B", 13) + "/></g>" : st[i] === "1" ? gAt(X[i] + 52, 186, 1, star31(0, 0, 25, "#FFD84D", "#9C5E00") + tt9("1", 0, 10, 26, K19, 800)) : ""; }).join(""), cast: kim33(58, 322, 1.3, o.ka, o.kf), grp: o.grp, ui: o.ui }); }
  /* ---------- 7. the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37" id="poster"></div>'); post37(); }
  function post37() {
    function im(h, s, y) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(gAt(150, y || 142, s, h)) + "</svg>"; }
    function row(n, c, t, zh, h, mean, ex) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + c[0] + ';background:#fff"><div class="pn" style="color:' + c[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + "</small></div>" + h + '<div class="pt"><span class="mn">' + mean + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function w(t, id) { return '<b class="px35" id="' + id + '">' + C37(t).replace(/ class="cwT"/, "") + "</b> "; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-60 -110 120 120">' + tboat37() + '</svg>ONE SOUND, TWO SPELLINGS<svg viewBox="-60 -110 120 120">' + tboat37() + "</svg></div>" +
      row(1, ["#36A877", "#0E5A2E"], "one sound", "同一个读音", im(snd37("boil", 0, -70, { on: 1 }).h, 0.86), "the same sound", w("boy", "e1a") + w("boil", "e1b")) +
      row(2, K37.y, "oy", "在词尾用 oy", im(row37({ w: "toy", x: 0, y: -72, s: 0.95, drop: 0.3 }).h, 1), "the word ends here", w("toy", "e2a") + w("joy", "e2b") + w("cowboy", "e2c")) +
      row(3, K37.i, "oi", "后面还有字母用 oi", im(row37({ w: "coin", x: 0, y: -40, s: 1 }).h, 1), "more letters follow", w("coin", "e3a") + w("point", "e3b") + w("noise", "e3c")); SFX.ding();
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(har37({ t: "night", fog: [[60, 250, 1.4], [330, 262, 1.3], [590, 258, 1.2]], on: 1 }) + gAt(150, 246, 1.5, tboat37(gAt(-14, -30, 0.5, moR({})))) + row37({ w: "coin", x: 330, y: 300, s: 0.9 }).h) + "</svg>"; }
