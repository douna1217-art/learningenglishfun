  /* ===================== helpers of the four games of Whose Box Is This? ===================== */
  // H4 says what can be tapped now: tests only
  var H4 = null; window.__h = function () { return H4 ? H4() : null; };
  function hk4(g, r, my, S, id, st, L) { return { g: g, r: r, can: can28(my, S), id: id, st: st, O: L.map(function (q) { var p = null, e, b; if (typeof q[2] === "string") { e = $(q[2]); if (e) { b = e.getBoundingClientRect(); p = [b.left + b.width / 2, b.top + b.height / 2]; } } else { b = $("sv").getBoundingClientRect(); p = [b.left + q[2][0] * b.width / 600, b.top + q[2][1] * b.width / 600]; } return { k: q[0], ok: q[1], p: p }; }) }; }
  function pnl4(en, zh, x, my, S) { pn31(en, zh, '<button class="hear15" id="hear">🔊 Listen <small>再听一遍</small></button>' + (x || "")); $("hear").onclick = function () { if (can28(my, S)) { hush(); ask4(my, S, S.k); } }; }
  // read the task; when nothing happens for a long time, once more
  function ask4(my, S, k) { S.k = k; S.busy = false; var t = S.tk = (S.tk || 0) + 1; say(k, function () { later(function () { if (S.tk === t && can28(my, S)) say(k); }, T(FAST ? 90000 : 14000)); }); }
  function no4(k) { var t = D.TX[k]; note('<span class="bad">✗</span> ' + t[0] + '<br><span class="zhs">' + t[1] + "</span>"); }
  function yes4(t) { note('<span class="ok">✓</span> ' + t); }
  // a card for Smart Review
  function rc4(id, m, q, ch, a, ex) { return { id: "rf-" + id, tag: "t-g4b" + m, q: q, choices: ch, answer: a, explain: ex || "" }; }
  // one line of text on the stage. P: [text, kind, id]; kinds: "" plain, gap, w (the word that joins), c (the relative clause), n (noun with a socket), p (the word that must go), v (verb)
  // the colours of the lesson: noun blue, relative pronoun pink, clause green; x = wrong, red
  var KD4 = { w: ["#C2255C", "#C2255C", "#FFE0EA"], c: ["#1E7A40", "#1E7A40", "#DDF5E4"], n: ["#1D5FB8", "#1D5FB8", "#DCEBFF"], p: ["#C2255C", "#C2255C", "#FFE0EA"], v: ["#8A4B00", "#8A4B00", "#FFE9C2"], x: ["#E5533D", "#9C2313", "#FFE7E2"], f: ["#E5533D", "#9C2313", "#FFE7E2"] }; // f = wrong, and falls out of the gap
  // the three words have the colours of the lesson
  var WC2 = { who: "#C2255C", whose: "#6B3FA0", whom: "#0B7285" }, WB2 = { who: "#FFE0EA", whose: "#EBDFFA", whom: "#D9F1F5" };
  function row4(P, x, y, fs, max, col) {
    function w0(p, f) { return p[1] === "gap" ? f * 2.3 : wd20(p[0], f) + (KD4[p[1]] ? f * 0.7 : 0); }
    function g0(i, f) { return i >= P.length - 1 || /^[.,]/.test(P[i + 1][0]) ? 2 : f * 0.28; }
    function sum(f) { return P.reduce(function (a, p, i) { return a + w0(p, f) + g0(i, f); }, 0); }
    while (sum(fs) > (max || 560)) fs *= 0.98; var X = x - sum(fs) / 2, h = "", F = "", C = [], hh = fs * 1.7;
    P.forEach(function (p, i) { var w = w0(p, fs), m = X + w / 2, k = KD4[p[1]], q = "", z = p[0].toLowerCase().replace(/[^a-z]/g, ""); if (p[1] === "w" && WC2[z]) k = [WC2[z], WC2[z], WB2[z]]; if (p[1] === "gap") q = R30(X + 2, y - hh / 2, w - 4, hh, 10, "#FFF1F0", "#D6321E", 4) + tt9("?", m, y + fs * 0.35, fs, "#D6321E", 800); else { if (k) q = R30(X, y - hh / 2, w, hh, 10, k[2], k[0], 4); var c = p[1] === "c" && p[0].match(/^(whose|whom|who) (.*)$/), a, b; if (c) { a = wd20(c[1], fs); b = wd20(c[2], fs); q += tt9(c[1], m - (a + b + fs * 0.26) / 2 + a / 2, y + fs * 0.35, fs, WC2[c[1]], 700) + tt9(c[2], m + (a + b + fs * 0.26) / 2 - b / 2, y + fs * 0.35, fs, k[1], 700); } else q += tt9(p[0], m, y + fs * 0.35, fs, k ? k[1] : col || K19, 700); } if (p[1] === "f") { F += '<g class="drp4">' + q + "</g>"; q = R30(X, y - hh / 2, w, hh, 10, "#FFF1F0", "#D6321E", 4); } h += (p[2] ? '<g id="' + p[2] + '">' : "<g>") + q + "</g>"; C.push([m, w]); X += w + g0(i, fs); });
    return { h: h + F, C: C, fs: fs };
  }
  // "*...*" is the lit part of a merged sentence
  function lit4(t, k) { return t.split("*").map(function (p, i) { return [p.trim(), i % 2 ? k || "c" : ""]; }).filter(function (p) { return p[0]; }); }
  function clr4(L, my) { H4 = null; }
  SFX.tick4 = function () { [0, 0.28, 0.56, 0.84].forEach(function (d, i) { bz(i % 2 ? 900 : 1250, d, 0.05, "square", 0.16); }); };
  SFX.ring4 = function () { for (var i = 0; i < 14; i++) bz(i % 2 ? 1760 : 2093, i * 0.06, 0.07, "triangle", 0.2); };
  SFX.zap4 = function () { for (var i = 0; i < 7; i++) bz(140 + Math.random() * 900, i * 0.05, 0.05, "sawtooth", 0.13); };
  SFX.woof4 = function () { SFX.wof45(); later(SFX.wof45, T(330)); };
  SFX.on4 = function () { [392, 523, 659, 1047].forEach(function (f, i) { bz(f, i * 0.07, 0.22, "square", 0.07); }); };
  SFX.step4 = function () { [0, 0.24, 0.48, 0.72, 0.96, 1.2].forEach(function (d, i) { bz(i % 2 ? 120 : 145, d, 0.07, "triangle", 0.28); }); };
  SFX.slp4 = function () { [0, 0.4].forEach(function (d) { for (var i = 0; i < 6; i++) bz(500 + i * 90, d + i * 0.03, 0.05, "sine", 0.14); }); };
  SFX.drip4 = function () { for (var i = 0; i < 9; i++) bz(700 - 40 * i + 200 * (i % 2), i * 0.11, 0.07, "sine", 0.2); };
  // a new picture about every 70 ms, u = seconds; nothing moves while the game is paused
  function mov4(f) { var z = -1; return lop55(function (g) { var q = Math.floor(g / 70); if (q !== z) { z = q; f(g / 1000); } }); }
  function opn4(key, i, h, f) { return function (cb) { var my; world('<g pointer-events="none">' + h() + lay59(["o0", "o1", "o2"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0" class="tapc"/>'); my = run; if (f) mov4(f); opn60(key, i, [], cb); }; }
