  // the beep of the shared sounds (if/walkie.js): f, start, length, kind, loudness
  function bz(f, at, len, type, vol) { var c = ac(), o, g, t; if (!c) return; t = c.currentTime + (at || 0); o = c.createOscillator(); g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.008, vol || 0.1, len || 0.1); o.start(t); o.stop(t + (len || 0.1) + 0.05); }
  SFX.fall47 = function () { for (var i = 0; i < 9; i++) beepX(900 - i * 85, i * 0.07, 0.08, "triangle"); };
  if (!SFX.poof) SFX.poof = function () { SFX.whoosh(); SFX.pop(); };
  SFX.sqz33 = SFX.sqz33 || function () { [262, 330, 392, 523].forEach(function (f, i) { bz(f, i * 0.09, 0.3, "triangle", 0.12); }); };
  SFX.wof45 = SFX.wof45 || function () { bz(420, 0, 0.07, "sawtooth", 0.12); bz(260, 0.07, 0.12, "sawtooth", 0.12); };
  SFX.hrn55 = function () { [0, 0.24].forEach(function (d) { bz(392, d, 0.16, "sawtooth", 0.12); bz(494, d, 0.16, "sawtooth", 0.1); }); };
  SFX.rub55 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 1900 + Math.random() * 900, 0.09, 0.22); };
  SFX.hwl55 = function () { [0, 0.5].forEach(function (d) { for (var i = 0; i < 8; i++) bz(420 + 190 * Math.sin(i / 7 * 3.14), d + i * 0.055, 0.08, "triangle", 0.16); }); };
  SFX.gig55 = function () { for (var i = 0; i < 7; i++) bz(780 + (i % 2 ? 190 : 0) + i * 14, i * 0.085, 0.06, "triangle", 0.16); };
  SFX.boi55 = function () { for (var i = 0; i < 9; i++) bz(200 + 170 * Math.abs(Math.sin(i * 1.3)) * (1 - i / 10), i * 0.07, 0.08, "triangle", 0.24); };
  SFX.clo55 = function () { bz(700, 0, 0.06, "square", 0.12); bz(350, 0.05, 0.14, "triangle", 0.3); };
  function both47(f) { var n = 0; return function () { if (++n === 2) f(); }; }
  function mix47(a, b, u) { return a + (b - a) * u; }
  function rcq55(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.ro.slice()), it.ra, it.vt); }
  // f(ms, handle) again and again until h.on = 0; stands still while the game is paused
  function lop55(f) { var my = run, l = 0, g = 0, h = { on: 1 }; function s(t) { if (my !== run || !h.on) return; if (!paused && l) g += Math.min(80, t - l) * (FAST ? 5 : 1); l = t; if (!paused) f(g, h); if (h.on) window.requestAnimationFrame(s); } window.requestAnimationFrame(s); return h; }
  function flp55(id, x, y, s, f, r) { var e = $(id); if (e) e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + (f ? -s : s) + " " + s + ")" + (r ? " rotate(" + r.toFixed(1) + ")" : "")); }
  SFX.pip57 = function () { for (var i = 0; i < 6; i++) bz(900 + Math.random() * 700, i * 0.07 + Math.random() * 0.04, 0.04, "square", 0.07); };
  SFX.bel57 = function (v) { [1318, 2637, 3310].forEach(function (f, i) { bz(f, 0, 0.7 - i * 0.18, "sine", (v || 0.3) / (i + 1)); }); };
  SFX.bom57 = function () { bz(80, 0, 0.35, "sine", 0.8); bz(130, 0, 0.12, "triangle", 0.4); };
  SFX.pff57 = function () { for (var i = 0; i < 16; i++) bz(300 + 160 * Math.sin(i * 1.7) - i * 9, i * 0.08, 0.09, "sawtooth", 0.09); };
  SFX.ice57 = function () { bz(1900, 0, 0.05, "square", 0.12); bz(900, 0.03, 0.12, "triangle", 0.4); };
  SFX.sld57 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 1500, 0.9, 0.2); };
  // the scene before a game: the voice tells, the picture shows it at the same moment; a tap on the picture skips it. Q: [ms, what happens]
  function opn60(key, i, Q, cb) {
    var my = run, st = 0, go = function () { if (st || my !== run) return; st = 1; window.__o = 0; hush(); run++; cb(); }; title(GAMES[i], ""); window.__o = key;
    pn31("<b>Look and listen!</b>", "先看一看，听一听！点一下图，马上开始玩！"); $("sv").addEventListener("click", function () { if (!locked()) go(); }); Q.forEach(function (q) { later(function () { if (!st) q[1](); }, T(q[0])); }); say(key, function () { later(go, T(500)); });
  }
  function hnp57() { return '<path d="M-7 26 V4 Q-7 -4 0 -4 Q7 -4 7 4 V22 L26 27 Q36 30 34 42 L30 64 H-2 Q-14 50 -20 38 Q-18 28 -7 36Z" fill="#F6C9A0"' + s19("#1E2A4A", 4.4) + '/><path d="M-4 64 H32 V76 H-4Z" fill="#3F82F0"' + s19("#1E2A4A", 4.4) + "/>"; }
  function hnd60(x, y, to) { in28("hd", '<g id="hn">' + hnp57() + "</g>"); run37(T(500), function (u) { pos40("hn", mix47(x + 50, x, es39(u)), mix47(y + 60, y, es39(u)), 1); }, function () { SFX.pop39(); run37(T(560), function (u) { pos40("hn", x, y, 1 - 0.22 * Math.sin(Math.min(1, u * 2) * 3.14)); }, to); }); }

