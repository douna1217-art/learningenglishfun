
var LEVEL_ID = "g2-irregular-past-1";
(function () {
  "use strict";
  var stage = document.getElementById("stage"),
    enEl = document.getElementById("en"),
    zhEl = document.getElementById("zh"),
    chEl = document.getElementById("choices"),
    nextB = document.getElementById("next"),
    dotsEl = document.getElementById("dots"),
    player = window.__player = new Audio(),
    scene = 0,
    run = 0;
  var NS = "http://www.w3.org/2000/svg";
  var AUDIO = {};
  var WB = {};
  var SPK = {};  // t = Bolt, m = Mo, a = Kim
  /* ---------- a clock that can pause: every timer in the lesson goes through it ---------- */
  var paused = false, pauseAt = 0, pausedMs = 0, timers = [];
  function vnow() { return (paused ? pauseAt : Date.now()) - pausedMs; }
  function arm(t) { t.h = setTimeout(function () { var i = timers.indexOf(t); if (i >= 0) timers.splice(i, 1); t.f(); }, Math.max(0, t.due - vnow())); }
  function wait(f, ms) { var t = { f: f, due: vnow() + ms }; timers.push(t); if (!paused) arm(t); }
  var holdUntil = 0; function hold(ms) { holdUntil = vnow() + ms; }
  function later(f, ms) { var my = run; wait(function () { if (my === run) f(); }, ms); }

  /* ---------- sound effects, made in the page (no files): recognisable, not realistic ---------- */
  var AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === "suspended") AC.resume(); return AC; }
  function noise(c, dur) { var b = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; var s = c.createBufferSource(); s.buffer = b; return s; }
  function env(c, g, t, a, peak, rel) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + rel); }
  var SFX = {
    chomp: function () { var c = ac(); if (!c) return; [0, 0.13].forEach(function (o) { var t = c.currentTime + o, n = noise(c, 0.09), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.value = 900; f.Q.value = 0.8; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.9, 0.08); n.start(t); }); },
    burp: function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.5); f.type = "lowpass"; f.frequency.value = 500;
      l.frequency.value = 28; lg.gain.value = 0.35; l.connect(lg); lg.connect(g.gain); o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.03, 0.5, 0.5); o.start(t); l.start(t); o.stop(t + 0.6); l.stop(t + 0.6); },
    ding: function () { var c = ac(); if (!c) return; [880, 1320].forEach(function (fr, i) { var t = c.currentTime + i * 0.09, o = c.createOscillator(), g = c.createGain(); o.frequency.value = fr; o.connect(g); g.connect(c.destination); env(c, g, t, 0.01, 0.3, 0.35); o.start(t); o.stop(t + 0.45); }); },
    boing: function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(760, t + 0.22); o.connect(g); g.connect(c.destination); env(c, g, t, 0.01, 0.35, 0.25); o.start(t); o.stop(t + 0.3); },
    whoosh: function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.5), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.Q.value = 2; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.4); n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.1, 0.6, 0.35); n.start(t); },
    spit: function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.2), f = c.createBiquadFilter(), g = c.createGain(); f.type = "highpass"; f.frequency.value = 1800; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.7, 0.15); n.start(t); },
    snore: function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 1.4), f = c.createBiquadFilter(), g = c.createGain(), o = c.createOscillator(), og = c.createGain();
      f.type = "lowpass"; f.frequency.setValueAtTime(250, t); f.frequency.linearRampToValueAtTime(700, t + 0.9); n.connect(f); f.connect(g); g.connect(c.destination);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
      o.type = "sawtooth"; o.frequency.value = 55; o.connect(og); og.connect(c.destination); og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(0.12, t + 0.8); og.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
      n.start(t); o.start(t); o.stop(t + 1.4); },
    bark: function (loud) { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), v = loud ? 0.9 : 0.12;
      o.type = "sawtooth"; o.frequency.setValueAtTime(loud ? 520 : 700, t); o.frequency.exponentialRampToValueAtTime(loud ? 260 : 420, t + 0.16); f.type = "bandpass"; f.frequency.value = loud ? 900 : 1300; f.Q.value = 1.2;
      o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.008, v, 0.16); o.start(t); o.stop(t + 0.22); },
    tweet: function () { var c = ac(); if (!c) return; [0, 0.16, 0.32].forEach(function (d) { var t = c.currentTime + d, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(2200, t); o.frequency.exponentialRampToValueAtTime(3400, t + 0.09); o.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.18, 0.1); o.start(t); o.stop(t + 0.14); }); },
    stomp: function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.2); o.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.9, 0.22); o.start(t); o.stop(t + 0.3); }
  };

  function chips(words, y, cx, id, labels) {
    var w = words.map(function (t) { return t[0].length * 14 + 24; }), tot = w.reduce(function (a, b) { return a + b + 8; }, -8), x = cx - tot / 2, h = '<g id="' + id + '">';
    words.forEach(function (t, i) {
      var P = POS[t[1] || "x"];
      h += '<g class="pop"><rect x="' + x + '" y="' + y + '" width="' + w[i] + '" height="40" rx="12" fill="' + P.l + '" stroke="' + P.c + '" stroke-width="4"/>' +
        '<text x="' + (x + w[i] / 2) + '" y="' + (y + 28) + '" text-anchor="middle" font-size="23" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + t[0] + "</text>" +
        (labels && t[1] && POS[t[1]].en ? '<text x="' + (x + w[i] / 2) + '" y="' + (y + 60) + '" text-anchor="middle" font-size="15" font-weight="800" fill="' + P.d + '" style="font-family:Nunito,sans-serif">' + POS[t[1]].en.toLowerCase() + "</text>" : "") + "</g>";
      x += w[i] + 8;
    });
    return h + "</g>";
  }
  function setChips(words, y, cx, labels) { var old = $("sent"); if (old) old.parentNode.removeChild(old); add(chips(words, y, cx, "sent", labels)); }
  function kid(id, x, y, s, o) {
    o = o || {};
    var skin = o.skin || "#F6C9A0", shirt = o.shirt || "#FF7A9A", pants = o.pants || "#3E5C99", hair = o.hair || "#5A3A1E";
    function leg(cls, dx) { return '<g transform="translate(' + dx + ' -34)"><g class="' + cls + '"><rect x="-5" y="0" width="11" height="32" rx="5" fill="' + (o.girl ? skin : pants) + '"/><ellipse cx="4" cy="32" rx="10" ry="5" fill="#1E2A4A"/></g></g>'; }
    var body = o.girl ? '<path d="M-14 -74 H14 L24 -30 H-24Z" fill="' + shirt + '"/>' : '<rect x="-15" y="-74" width="30" height="30" rx="8" fill="' + shirt + '"/><rect x="-15" y="-48" width="30" height="16" rx="5" fill="' + pants + '"/>';
    var hairD = o.girl ? '<path d="M-19 -92 Q-20 -114 0 -114 Q20 -114 19 -92 Q8 -104 -19 -92Z" fill="' + hair + '"/><circle cx="-21" cy="-100" r="9" fill="' + hair + '"/><path d="M-24 -98 Q-34 -86 -28 -74" stroke="' + hair + '" stroke-width="8" fill="none" stroke-linecap="round"/>'
      : '<path d="M-19 -92 Q-20 -116 2 -114 Q22 -112 19 -94 Q6 -104 -19 -92Z" fill="' + hair + '"/>';
    return '<g id="' + id + '" class="kid" style="transform:translate(' + x + 'px,' + y + 'px) scale(' + s + ')"><g class="kbody">' + leg("lega", -8) + leg("legb", 4) +
      '<g class="arma"><rect x="-25" y="-72" width="9" height="30" rx="4.5" fill="' + skin + '" transform="rotate(14 -20 -72)"/></g><g class="armb"><rect x="16" y="-72" width="9" height="30" rx="4.5" fill="' + skin + '" transform="rotate(-14 20 -72)"/></g>' + body +
      '<circle cx="0" cy="-94" r="19" fill="' + skin + '"/>' + hairD + (o.sleep ? '<path d="M-10 -94 q4 3 8 0 M3 -94 q4 3 8 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '<circle cx="-6" cy="-94" r="2.6" fill="#1E2A4A"/><circle cx="7" cy="-94" r="2.6" fill="#1E2A4A"/>') +
      (o.sad ? '<path d="M-6 -82 q6 -5 12 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-9 -90 q-3 6 0 8 q3 -2 0 -8Z" fill="#4FA3E8"/>' : o.eat ? '<ellipse cx="1" cy="-83" rx="5" ry="4" fill="#5A1530"/>' : '<path d="M-6 -85 q6 5 12 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>') +
      (o.apple ? '<g transform="translate(16 -84)"><circle r="9" fill="#E5533D"/><path d="M0 -8 q2 -6 6 -6" stroke="#5B3A1E" stroke-width="2" fill="none"/></g>' : "") +
      (o.book ? '<rect x="12" y="-66" width="26" height="20" rx="3" fill="#2F6FD6"/><path d="M25 -66 V-46" stroke="#fff" stroke-width="2"/>' : "") +
      (o.tag ? '<g transform="translate(0 -136)"><rect x="-' + (o.tag.length * 8 + 14) + '" y="-18" width="' + (o.tag.length * 16 + 28) + '" height="34" rx="12" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><text x="0" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + o.tag + "</text></g>" : "") + "</g></g>";
  }
  function rm(id) { var o = $(id); if (o) o.parentNode.removeChild(o); }
  // word timing from the voice: run f when the nth `word` of line `key` is spoken
  function wAt(key, word, nth) { var L = WB[key] || [], c = 0, w = word.toLowerCase(); for (var i = 0; i < L.length; i++) if (L[i][0].toLowerCase().replace(/[^a-z']/g, "") === w && ++c === (nth || 1)) return L[i][1] + 120; return 0; }
  function atW(key, word, f, nth, plus) { later(f, wAt(key, word, nth) + (plus || 0)); }
  function svg(inner) { return '<svg viewBox="0 0 600 330" id="sv">' + inner + "</svg>"; }
  function $(id) { return document.getElementById(id); }
  function show(html) { stage.innerHTML = html; }
  function add(html) { var sv = $("sv"), g = document.createElementNS(NS, "g"); g.innerHTML = html; while (g.firstChild) sv.appendChild(g.firstChild); }
  // extra sounds for the zoo
  SFX.click = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.05), f = c.createBiquadFilter(), g = c.createGain(); f.type = "highpass"; f.frequency.value = 2500; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.002, 0.8, 0.04); n.start(t); };
  SFX.whir = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
    o.type = "sawtooth"; o.frequency.setValueAtTime(80, t); o.frequency.linearRampToValueAtTime(160, t + 0.7); f.type = "lowpass"; f.frequency.value = 700; l.frequency.value = 14; lg.gain.value = 0.15; l.connect(lg); lg.connect(g.gain);
    o.connect(f); f.connect(g); g.connect(c.destination); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85); o.start(t); l.start(t); o.stop(t + 0.9); l.stop(t + 0.9); };
  SFX.pop = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(980, t + 0.08); o.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.35, 0.09); o.start(t); o.stop(t + 0.12); };
  SFX.buzz = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.value = 110; o.connect(g); g.connect(c.destination); env(c, g, t, 0.01, 0.22, 0.5); o.start(t); o.stop(t + 0.55); };
  SFX.snip = function () { var c = ac(); if (!c) return; [0, 0.11].forEach(function (d) { var t = c.currentTime + d, n = noise(c, 0.05), f = c.createBiquadFilter(), g = c.createGain(); f.type = "highpass"; f.frequency.value = 4200; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.002, 0.9, 0.04); n.start(t); }); };
  SFX.clap = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.15), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.value = 1400; f.Q.value = 0.7; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.002, 1, 0.11); n.start(t); };
  SFX.baa = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
    o.type = "sawtooth"; o.frequency.setValueAtTime(330, t); o.frequency.linearRampToValueAtTime(290, t + 0.6); l.frequency.value = 7; lg.gain.value = 18; l.connect(lg); lg.connect(o.frequency); f.type = "bandpass"; f.frequency.value = 900; f.Q.value = 1.5;
    o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.04, 0.6, 0.6); o.start(t); l.start(t); o.stop(t + 0.7); l.stop(t + 0.7); };
  SFX.honk = function () { var c = ac(); if (!c) return; [0, 0.28].forEach(function (d) { var t = c.currentTime + d, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "square"; o.frequency.setValueAtTime(370, t); o.frequency.linearRampToValueAtTime(320, t + 0.2); f.type = "bandpass"; f.frequency.value = 1100; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.01, 0.4, 0.2); o.start(t); o.stop(t + 0.24); }); };
  SFX.squeak = function () { var c = ac(); if (!c) return; [0, 0.15].forEach(function (d) { var t = c.currentTime + d, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(1900, t); o.frequency.exponentialRampToValueAtTime(2800, t + 0.1); o.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.18, 0.09); o.start(t); o.stop(t + 0.13); }); };
  SFX.awoo = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(300, t); o.frequency.linearRampToValueAtTime(620, t + 0.5); o.frequency.linearRampToValueAtTime(380, t + 1.2); o.connect(g); g.connect(c.destination); env(c, g, t, 0.15, 0.3, 1.0); o.start(t); o.stop(t + 1.3); };

  var POS = { x: { c: "#C9D7E8", l: "#fff", d: "#1E2A4A" }, pl: { c: "#2FB36B", l: "#DDF7E8", d: "#16733F" }, bad: { c: "#E5533D", l: "#FFE1DB", d: "#B43A26" } };
  // Professor Bolt, the teacher: a small robot with glasses, feet at (x, y)
  function prof(x, y, s) {
    return '<g id="prof" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="pop">' +
      '<path d="M0 -150 V-170" stroke="#5B6B86" stroke-width="5"/><circle cx="0" cy="-174" r="9" fill="#FFD84D"/>' +
      '<ellipse cx="-20" cy="-4" rx="16" ry="8" fill="#3E8E8C"/><ellipse cx="20" cy="-4" rx="16" ry="8" fill="#3E8E8C"/>' +
      '<rect x="-34" y="-74" width="68" height="68" rx="18" fill="#5BC0BE"/><rect x="-18" y="-52" width="36" height="24" rx="6" fill="#E8F8F7"/><circle cx="-6" cy="-40" r="4" fill="#E5533D"/><circle cx="7" cy="-40" r="4" fill="#2FB36B"/>' +
      '<path d="M-14 -78 L0 -70 L-14 -62Z M14 -78 L0 -70 L14 -62Z" fill="#E5533D"/>' +
      '<rect x="-48" y="-66" width="14" height="40" rx="7" fill="#4AA9A7"/><g transform="rotate(-35 41 -62)"><rect x="34" y="-100" width="14" height="42" rx="7" fill="#4AA9A7"/><circle cx="41" cy="-102" r="9" fill="#4AA9A7"/></g>' +
      '<rect x="-44" y="-154" width="88" height="78" rx="24" fill="#7FD3D1"/>' +
      '<circle cx="-18" cy="-122" r="15" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><circle cx="18" cy="-122" r="15" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><path d="M-3 -124 h6" stroke="#1E2A4A" stroke-width="4"/>' +
      '<g class="blink"><circle cx="-16" cy="-120" r="5" fill="#1E2A4A"/><circle cx="20" cy="-120" r="5" fill="#1E2A4A"/></g>' +
      '<rect class="tmouth" x="-14" y="-98" width="28" height="9" rx="4.5" fill="#1E2A4A"/>' +
      "</g></g>";
  }
  // Mo, the cheeky mouse who presses buttons; feet at (x, y)
  function mo(x, y, s) {
    return '<g id="mo" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="pop"><g class="mwig">' +
      '<path d="M22 -14 Q52 -10 46 -40" stroke="#FF8FB1" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-12" cy="-3" rx="10" ry="5" fill="#FF8FB1"/><ellipse cx="12" cy="-3" rx="10" ry="5" fill="#FF8FB1"/>' +
      '<ellipse cx="0" cy="-26" rx="26" ry="24" fill="#AEB8C8"/><ellipse cx="0" cy="-22" rx="15" ry="14" fill="#E8ECF2"/>' +
      '<circle cx="-26" cy="-84" r="18" fill="#AEB8C8"/><circle cx="26" cy="-84" r="18" fill="#AEB8C8"/><circle cx="-26" cy="-84" r="11" fill="#FFB3C8"/><circle cx="26" cy="-84" r="11" fill="#FFB3C8"/>' +
      '<circle cx="0" cy="-62" r="24" fill="#AEB8C8"/>' +
      '<g class="blink"><circle cx="-9" cy="-66" r="4.5" fill="#1E2A4A"/><circle cx="9" cy="-66" r="4.5" fill="#1E2A4A"/></g>' +
      '<circle cx="0" cy="-55" r="5" fill="#FF6F9A"/><path d="M-6 -55 l-18 -3 M-6 -53 l-18 3 M6 -55 l18 -3 M6 -53 l18 3" stroke="#5B6B86" stroke-width="1.6"/>' +
      '<rect class="tmouth" x="-6" y="-48" width="12" height="5" rx="2.5" fill="#5A1530"/>' +
      "</g></g></g>";
  }
  function speakerEl(key) { var s = SPK[key]; if (s === "t") return $("prof"); if (s === "m") return $("mo"); return null; }
  var LW = 40;
  function letters(word, cx, y, id, total) {
    var L = Math.max(word.length, total || 0), x0 = cx - L * LW / 2, h = '<g id="' + id + '" data-x0="' + x0 + '" data-y="' + y + '">';
    for (var i = 0; i < word.length; i++) h += tile(word[i], x0 + i * LW, y, i, "");
    return h + "</g>";
  }
  function tile(ch, x, y, i, cls, col) {
    var c = col || ["#fff", "#C9D7E8"];
    return '<g class="lt ' + cls + '" data-i="' + i + '" style="transform:translate(0px,0px)"><rect x="' + (x + 2) + '" y="' + (y - 42) + '" width="' + (LW - 4) + '" height="52" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3"/><text x="' + (x + LW / 2) + '" y="' + (y - 4) + '" text-anchor="middle" font-size="34" font-weight="700" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + ch + "</text></g>";
  }
  function lit(id, i, col) { var t = document.querySelector("#" + id + ' [data-i="' + i + '"] rect'); if (t) { t.setAttribute("fill", col[0]); t.setAttribute("stroke", col[1]); } }
  var YEL = ["#FFF1B8", "#F2B705"], GRN = ["#DDF7E8", "#2FB36B"], RED = ["#FFE1DB", "#E5533D"];
  // the cut letters fall away, the new ending slides in
  function snipDo(id, from, addS) {
    var g = $(id); if (!g) return;
    SFX.snip();
    Array.prototype.forEach.call(g.querySelectorAll(".lt"), function (t) { if (+t.getAttribute("data-i") >= from) { t.classList.add("fall"); void t.getBoundingClientRect(); t.style.transform = "translate(" + (14 + Math.random() * 20) + "px,150px) rotate(" + (30 + Math.random() * 40) + "deg)"; } });
    later(function () {
      Array.prototype.forEach.call(g.querySelectorAll(".fall"), function (t) { t.parentNode.removeChild(t); });
      var x0 = +g.getAttribute("data-x0"), y = +g.getAttribute("data-y");
      addS.split("").forEach(function (ch, k) { later(function () { var gg = document.createElementNS(NS, "g"); gg.innerHTML = tile(ch, x0 + (from + k) * LW, y, from + k, "pop", GRN); g.appendChild(gg.firstChild); SFX.pop(); }, k * 220); });
    }, 800);
    return 800 + addS.length * 220;
  }
  function addEnd(id, from, addS) { var g = $(id), x0 = +g.getAttribute("data-x0"), y = +g.getAttribute("data-y"); addS.split("").forEach(function (ch, k) { later(function () { var gg = document.createElementNS(NS, "g"); gg.innerHTML = tile(ch, x0 + (from + k) * LW, y, from + k, "pop", GRN); g.appendChild(gg.firstChild); SFX.pop(); }, k * 220); }); }
  function scissorsFly(id, i) {
    var g = $(id), x = +g.getAttribute("data-x0") + i * LW + LW / 2, y = +g.getAttribute("data-y") - 70;
    add('<g id="scf" class="fly" style="transform:translate(0px,0px)"><text x="' + (x - 140) + '" y="' + (y - 20) + '" font-size="40" text-anchor="middle">✂️</text></g>');
    var s = $("scf"); void s.getBoundingClientRect(); s.style.transform = "translate(140px,20px)";
    later(function () { rm("scf"); }, 900);
  }

  /* ---------- pictures with a label, a word with its ending in color ---------- */
  function wt(x, y, word, endN, col, id) {
    var w = word.length * 15 + 26, a = endN ? word.slice(0, word.length - endN) : word, b = endN ? word.slice(word.length - endN) : "";
    return '<g' + (id ? ' id="' + id + '"' : "") + ' transform="translate(' + x + ' ' + y + ')"><g class="pop"><rect x="' + (-w / 2) + '" y="-20" width="' + w + '" height="38" rx="12" fill="#fff" stroke="#C9D7E8" stroke-width="3"/><text x="0" y="8" text-anchor="middle" font-size="23" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + a + '<tspan fill="' + (col || "#16733F") + '" font-weight="800">' + b + "</tspan></text></g></g>";
  }
  function tag2(x, y, t, c, l) { var w = t.length * 11 + 26; return '<g transform="translate(' + x + ' ' + y + ')"><g class="pop"><rect x="' + (-w / 2) + '" y="-17" width="' + w + '" height="32" rx="12" fill="' + (l || "#DDF7E8") + '" stroke="' + (c || "#2FB36B") + '" stroke-width="3"/><text x="0" y="6" text-anchor="middle" font-size="18" font-weight="800" fill="#1E2A4A" style="font-family:Nunito,sans-serif">' + t + "</text></g></g>"; }
  function arrow(x, y) { return '<g class="pop"><path d="M' + (x - 14) + ' ' + y + ' h22 m-8 -8 l8 8 -8 8" stroke="#8FA3C0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
  // one row: picture, word → picture(s), plural
  function pairRow(y, name, sing, sEnd, plur, pEnd, xs, n) {
    xs = xs || [150, 300, 420];
    return gA(name, xs[0], y + 4, 0.62) + wt(xs[0] + 70, y - 14, sing, sEnd, "#E5533D") + arrow(xs[1] - 30, y - 14) + many(name, xs[2] - 70, y + 4, 0.5, n || 2, 26) + wt(xs[2] + 40, y - 14, plur, pEnd);
  }
  function rmA(cls) { Array.prototype.forEach.call(document.querySelectorAll(cls), function (e) { e.parentNode.removeChild(e); }); }
  function cs(t, k) { return '<span class="' + (k || "e") + '">' + t + "</span>"; }
  function E(w, n) { return w.slice(0, w.length - n) + '<span class="e">' + w.slice(w.length - n) + "</span>"; }
  function zoogate(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><g class="pop"><rect x="-74" y="-124" width="12" height="124" fill="#8A5A20"/><rect x="62" y="-124" width="12" height="124" fill="#8A5A20"/>' +
      '<path d="M-56 -100 V0 M-38 -100 V0 M-20 -100 V0 M-2 -100 V0 M16 -100 V0 M34 -100 V0 M52 -100 V0" stroke="#5B6B86" stroke-width="4"/><path d="M-62 -100 H62" stroke="#5B6B86" stroke-width="5"/>' +
      '<rect x="-86" y="-158" width="172" height="42" rx="14" fill="#2FB36B" stroke="#1E7F4B" stroke-width="4"/><text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" style="font-family:Fredoka,sans-serif">BOLT ZOO</text>' +
      '<g id="closed"><rect x="-48" y="-72" width="96" height="30" rx="7" fill="#E5533D"/><text x="0" y="-50" text-anchor="middle" font-size="18" font-weight="900" fill="#fff" style="font-family:Nunito,sans-serif">CLOSED</text></g></g></g>';
  }
  function stars(x, y) { var h = '<g transform="translate(' + x + ' ' + y + ')">'; [-70, 0, 70].forEach(function (dx, i) { h += '<g transform="translate(' + dx + ' ' + (i === 1 ? -14 : 0) + ')"><g class="pop" style="animation-delay:' + (i * 0.25) + 's"><path d="M0 -30 L9 -10 L30 -9 L13 5 L19 27 L0 15 L-19 27 L-13 5 L-30 -9 L-9 -10Z" fill="#FFD84D" stroke="#E0B400" stroke-width="3" stroke-linejoin="round"/></g></g>'; }); return h + "</g>"; }
  /* ---------- extra sounds for the time machine ---------- */
  SFX.tick = function () { var c = ac(); if (!c) return; for (var i = 0; i < 8; i++) (function (i) { var t = c.currentTime + i * 0.09, o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.value = i % 2 ? 1700 : 1300; o.connect(g); g.connect(c.destination); env(c, g, t, 0.003, 0.03, 0.12); o.start(t); o.stop(t + 0.05); })(i); };
  SFX.rewind = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(900, t); o.frequency.exponentialRampToValueAtTime(160, t + 1.0); l.frequency.value = 22; lg.gain.value = 60; l.connect(lg); lg.connect(o.frequency); o.connect(g); g.connect(c.destination); env(c, g, t, 0.05, 1.0, 0.18); o.start(t); l.start(t); o.stop(t + 1.1); l.stop(t + 1.1); };
  SFX.drum = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.18); o.connect(g); g.connect(c.destination); env(c, g, t, 0.003, 0.22, 0.7); o.start(t); o.stop(t + 0.25); };
  SFX.splat = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.3), f = c.createBiquadFilter(), g = c.createGain(); f.type = "lowpass"; f.frequency.setValueAtTime(1800, t); f.frequency.exponentialRampToValueAtTime(200, t + 0.3); n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.3, 0.6); };
  SFX.tweet = function () { var c = ac(); if (!c) return; [0, 0.14, 0.28].forEach(function (d) { var t = c.currentTime + d, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(2600, t); o.frequency.exponentialRampToValueAtTime(3600, t + 0.07); o.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.08, 0.18); o.start(t); o.stop(t + 0.1); }); };
  SFX.splash = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.5), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.value = 900; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.01, 0.45, 0.35); };

  /* ---------- the Time Machine (centre) ---------- */
  function machine() {
    return '<g transform="translate(70 0)"><g id="mach"><g id="machb" class="mbody">' +
      '<rect x="138" y="240" width="176" height="14" rx="7" fill="#5B6B86"/>' +
      '<rect x="150" y="104" width="152" height="140" rx="20" fill="#7A4FD8" stroke="#4E2FA8" stroke-width="4"/>' +
      '<circle cx="226" cy="84" r="34" fill="#FFF7D6" stroke="#4E2FA8" stroke-width="5"/>' +
      '<g fill="#4E2FA8"><circle cx="226" cy="58" r="3"/><circle cx="252" cy="84" r="3"/><circle cx="226" cy="110" r="3"/><circle cx="200" cy="84" r="3"/></g>' +
      '<g id="hands"><path d="M226 84 V62" stroke="#1E2A4A" stroke-width="5" stroke-linecap="round"/><path d="M226 84 H242" stroke="#E5533D" stroke-width="4" stroke-linecap="round"/></g><circle cx="226" cy="84" r="4" fill="#1E2A4A"/>' +
      '<rect x="162" y="118" width="128" height="48" rx="10" fill="#1E2A4A"/>' +
      '<text id="mscr" x="226" y="151" text-anchor="middle" font-size="24" font-weight="700" fill="#7CF2A8" style="font-family:Fredoka,sans-serif">TIME</text>' +
      '<circle cx="190" cy="200" r="24" fill="#ECE3FF" stroke="#4E2FA8" stroke-width="4"/>' +
      '<text x="171" y="188" font-size="9" font-weight="900" fill="#8A6A00" style="font-family:Nunito,sans-serif">NOW</text><text x="187" y="230" font-size="9" font-weight="900" fill="#4E2FA8" style="font-family:Nunito,sans-serif" text-anchor="middle">PAST</text>' +
      '<g id="dialp" class="dialp"><path d="M190 200 L178 186" stroke="#E5533D" stroke-width="6" stroke-linecap="round"/></g><circle cx="190" cy="200" r="6" fill="#4E2FA8"/>' +
      '<circle class="ml1" cx="242" cy="186" r="7" fill="#FFD84D"/><circle class="ml2" cx="262" cy="186" r="7" fill="#7CF2A8"/><circle class="ml3" cx="282" cy="186" r="7" fill="#4FA3E8"/>' +
      '<g id="mbtn"><rect x="240" y="204" width="46" height="20" rx="10" fill="#E5533D" stroke="#B43A26" stroke-width="3"/></g>' +
      '</g><g id="lever" class="lev"><rect x="310" y="96" width="9" height="58" rx="4.5" fill="#5B6B86"/><circle cx="314.5" cy="94" r="14" fill="#E5533D" stroke="#B43A26" stroke-width="3"/></g>' +
      '<circle cx="314" cy="152" r="7" fill="#3E4C66"/></g></g>';
  }
  /* ---------- two windows: YESTERDAY (an old photo) on the left, TODAY on the right ---------- */
  // what happens inside a window is drawn in the old coordinates (x 352–588, y 32–250) and scaled down into place
  var WX = 352, WY = 32, WW = 236, WH = 218, WC = 470, GY = 238, WK = 0.8, WINS = { y: [8, 40], t: [404, 40] }, CUR = "t";
  // a window: m names it (y = yesterday, t = today; a game can add more to WINS); label and old (sepia) can be changed
  function win1(m, label, old, k) {
    if (old === undefined) old = m === "y";
    if (!label) label = m === "y" ? "YESTERDAY" : "TODAY";
    var K = k || WK, p = WINS[m], w = WW * K, h = WH * K, tx = p[0] - WX * K, ty = p[1] - WY * K, lw = label.length * 12 + 42;
    return '<defs><clipPath id="wclip' + m + '"><rect x="' + p[0] + '" y="' + p[1] + '" width="' + w + '" height="' + h + '" rx="14"/></clipPath></defs>' +
      '<g id="win' + m + '" class="win' + (old ? " old" : "") + '"><g clip-path="url(#wclip' + m + ')"><g class="wfilm"><g transform="translate(' + tx + " " + ty + ") scale(" + K + ')">' +
      '<rect x="' + WX + '" y="' + WY + '" width="' + WW + '" height="' + WH + '" fill="#CFEFFF"/><g id="wbk' + m + '"></g><g id="wact' + m + '"></g></g></g><g transform="translate(' + tx + " " + ty + ") scale(" + K + ')"><g id="wtop' + m + '"></g></g><g>' +
      (old ? '<path d="M' + (p[0] + 46) + " " + p[1] + " v" + h + " M" + (p[0] + 131) + " " + p[1] + " v" + h + '" stroke="#FFF6E0" stroke-width="1.6"/><path d="M' + (p[0] + 150) + " " + (p[1] + 30) + ' l6 18" stroke="#FFF6E0" stroke-width="1.4"/>' : "") + "</g></g>" +
      '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + w + '" height="' + h + '" rx="14" fill="none" stroke="' + (old ? "#8A6A40" : "#5B6B86") + '" stroke-width="6"/>' +
      '<g id="cal' + m + '" class="cal"><rect x="' + (p[0] + w / 2 - lw / 2) + '" y="' + (p[1] - 17) + '" width="' + lw + '" height="32" rx="10" fill="' + (old ? "#7A4FD8" : "#FFD84D") + '" stroke="' + (old ? "#4E2FA8" : "#C99A00") + '" stroke-width="3"/>' +
      '<text x="' + (p[0] + w / 2) + '" y="' + (p[1] + 6) + '" text-anchor="middle" font-size="18" font-weight="900" fill="' + (old ? "#fff" : "#6B4E00") + '" style="font-family:Nunito,sans-serif">' + label + "</text></g></g>";
  }
  // word cards on top of a window keep their colours (even on the old photo)
  function wtop(html) { var w = $("wtop" + CUR), g = document.createElementNS(NS, "g"); if (!w) return; g.innerHTML = html; while (g.firstChild) w.appendChild(g.firstChild); }
  function win() { return win1("y") + win1("t"); }
  // the window the next picture goes into; flip makes its label bounce
  function setMode(m, flip) { CUR = m; if (flip) { var c = $("cal" + m); if (c) { c.classList.remove("flip"); void c.getBoundingClientRect(); c.classList.add("flip"); } } }
  // what is around the action: the park, home, the pool, the shop
  function flower(x, c) { return '<path d="M' + x + " " + GY + ' v-18" stroke="#2E8B57" stroke-width="3"/><circle cx="' + x + '" cy="' + (GY - 20) + '" r="6" fill="' + c + '"/><circle cx="' + x + '" cy="' + (GY - 20) + '" r="2.5" fill="#fff"/>'; }
  var BK = {
    park: function () { return '<circle cx="560" cy="66" r="16" fill="#FFD84D"/><g transform="translate(420 62)"><ellipse cx="0" cy="0" rx="24" ry="12" fill="#fff"/><ellipse cx="14" cy="-8" rx="14" ry="11" fill="#fff"/></g><rect x="' + WX + '" y="' + (GY - 2) + '" width="' + WW + '" height="40" fill="#8FD07A"/><rect x="363" y="' + (GY - 46) + '" width="9" height="46" fill="#8A5A20"/><circle cx="367" cy="' + (GY - 62) + '" r="24" fill="#4FBF7A"/><circle cx="354" cy="' + (GY - 50) + '" r="15" fill="#3FA867"/>' + flower(552, "#FF8FB1") + flower(568, "#FFD84D") + '<ellipse cx="588" cy="' + GY + '" rx="18" ry="12" fill="#3FA867"/>' + flower(582, "#B9A3EE"); },
    home: function () { return '<rect x="' + WX + '" y="' + WY + '" width="' + WW + '" height="' + WH + '" fill="#FFE9D6"/><rect x="' + WX + '" y="' + (GY - 2) + '" width="' + WW + '" height="40" fill="#D9A066"/><rect x="368" y="58" width="50" height="44" rx="4" fill="#CFEFFF" stroke="#fff" stroke-width="5"/><path d="M393 58 v44 M368 80 h50" stroke="#fff" stroke-width="4"/><rect x="548" y="62" width="30" height="24" rx="3" fill="#FFD84D" stroke="#A86F36" stroke-width="3"/>'; },
    pool: function () { return '<circle cx="560" cy="66" r="16" fill="#FFD84D"/><rect x="' + WX + '" y="' + (GY - 36) + '" width="' + WW + '" height="80" fill="#DCEFFF"/>'; },
    shop: function () { return '<rect x="' + WX + '" y="' + (GY - 2) + '" width="' + WW + '" height="40" fill="#C9D7E8"/><rect x="356" y="96" width="44" height="' + (GY - 96) + '" fill="#F7B6C8"/><rect x="364" y="110" width="12" height="14" fill="#fff"/><rect x="382" y="110" width="12" height="14" fill="#fff"/><rect x="364" y="134" width="12" height="14" fill="#fff"/><rect x="382" y="134" width="12" height="14" fill="#fff"/>'; }
  };
  var WHERE = { walk: "park", jump: "park", kick: "park", play: "park", smile: "park", go: "park", see: "park", run: "park", fly: "park", grow: "park", throw: "park", catch: "park", hit: "park", goed: "park", swim: "pool", buy: "shop" };
  // play a verb's picture in the current window, with the right place around it
  function play(v) { var b = $("wbk" + CUR); if (b) b.innerHTML = BK[WHERE[v] || "home"](); return ACT[v](); }
  var BG = '<rect width="600" height="330" fill="#F3F8FF"/><rect y="250" width="600" height="80" fill="#E3EEFA"/>';
  var P0 = function () { return prof(54, 326, 0.56); };
  function base(extra) { show(svg(BG + P0() + (extra || ""))); }
  // the usual picture: Bolt, the machine, the window (and Mo on top if asked)
  function mstage(withMo, extra) { show(svg(BG + P0() + machine() + win() + (withMo ? mo(296, 50, 0.5) : "") + (extra || ""))); }
  function scr(html, col) { var s = $("mscr"); if (s) { s.innerHTML = html; s.setAttribute("fill", col || "#7CF2A8"); var n = html.replace(/<[^>]+>/g, "").length; s.setAttribute("font-size", n > 8 ? 18 : n > 6 ? 21 : 24); } }
  // a word with some letters in yellow (the part that changed)
  function hl(word, a, n) { return a < 0 || !n ? word : word.slice(0, a) + '<tspan fill="#FFD84D">' + word.slice(a, a + n) + "</tspan>" + word.slice(a + n); }
  function wact(html) { Array.prototype.forEach.call(document.querySelectorAll('[id^="wact"]'), function (o) { if (o.id !== "wact" + CUR) Array.prototype.forEach.call(o.querySelectorAll("[id]"), function (e) { e.removeAttribute("id"); }); }); var w = $("wact" + CUR); if (w) w.innerHTML = html; }
  function wadd(html) { var w = $("wact" + CUR), g = document.createElementNS(NS, "g"); if (!w) return; g.innerHTML = html; while (g.firstChild) w.appendChild(g.firstChild); }
  function moveTo(id, x, y, s, ms) { var e = $(id); if (!e) return; if (ms) e.style.transition = "transform " + ms + "ms linear"; void e.getBoundingClientRect(); e.style.transform = "translate(" + x + "px," + y + "px)" + (s ? " scale(" + s + ")" : ""); }
  function cls(id, c, on) { var e = $(id); if (e) e.classList.toggle(c, on !== false); }

  /* ---------- props ---------- */
  var KIM = { girl: 1, shirt: "#FF7A9A", hair: "#5A3A1E" };
  function kim(x, o, s) { var k = {}, p; for (p in KIM) k[p] = KIM[p]; for (p in (o || {})) k[p] = o[p]; return kid("kim", x, GY, s || 0.82, k); }
  function ball(id, x, y, c) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + 'px,' + y + 'px)"><circle r="11" fill="' + (c || "#E5533D") + '"/><path d="M-11 0 h22" stroke="#fff" stroke-width="3"/></g>'; }
  function cake(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><rect x="-26" y="-6" width="52" height="6" rx="3" fill="#C9D7E8"/><rect x="-20" y="-32" width="40" height="26" rx="5" fill="#F7B6C8"/><path d="M-20 -24 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0" stroke="#fff" stroke-width="4" fill="none"/><rect x="-2" y="-44" width="4" height="12" fill="#FFD84D"/><path d="M0 -52 q4 4 0 8 q-4 -4 0 -8Z" fill="#FF8A3D"/></g>'; }
  function table(x) { return '<rect x="' + (x - 44) + '" y="' + (GY - 52) + '" width="88" height="8" rx="4" fill="#A86F36"/><rect x="' + (x - 36) + '" y="' + (GY - 46) + '" width="7" height="46" fill="#8A5A20"/><rect x="' + (x + 29) + '" y="' + (GY - 46) + '" width="7" height="46" fill="#8A5A20"/>'; }
  function cloudS(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><ellipse cx="0" cy="0" rx="24" ry="12" fill="#fff"/><ellipse cx="14" cy="-8" rx="14" ry="11" fill="#fff"/></g>'; }
  function tree(x) { return '<rect x="' + (x - 6) + '" y="' + (GY - 60) + '" width="12" height="60" fill="#8A5A20"/><circle cx="' + x + '" cy="' + (GY - 84) + '" r="34" fill="#4FBF7A"/><circle cx="' + (x - 20) + '" cy="' + (GY - 70) + '" r="20" fill="#3FA867"/>'; }
  function bird(id, x, y) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + 'px,' + y + 'px)"><g class="flapw"><ellipse cx="0" cy="0" rx="16" ry="11" fill="#4FA3E8"/><circle cx="12" cy="-9" r="8" fill="#4FA3E8"/><circle cx="15" cy="-11" r="2" fill="#1E2A4A"/><path d="M20 -10 l8 2 -8 3Z" fill="#FFB020"/><path class="wing" d="M-6 -4 Q-2 -22 10 -6Z" fill="#2F7FC8"/></g></g>'; }
  function bag(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><g class="pop"><path d="M-14 -24 q0 -14 14 -14 q14 0 14 14" stroke="#8A5A20" stroke-width="4" fill="none"/><rect x="-20" y="-26" width="40" height="34" rx="5" fill="#2FB36B"/><rect x="-10" y="-40" width="20" height="16" rx="2" fill="#2F6FD6"/></g></g>'; }
  function gift(id, x, y) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + 'px,' + y + 'px)"><rect x="-18" y="-30" width="36" height="30" rx="4" fill="#E5533D"/><rect x="-3" y="-30" width="6" height="30" fill="#FFD84D"/><rect x="-18" y="-18" width="36" height="6" fill="#FFD84D"/><path d="M0 -30 q-12 -14 -14 -2 Z M0 -30 q12 -14 14 -2Z" fill="#FFD84D"/></g>'; }
  function rainbow(x, y) { var h = '<g transform="translate(' + x + ' ' + y + ')"><g class="grow0">'; [["#E5533D", 60], ["#FFB020", 50], ["#FFD84D", 40], ["#2FB36B", 30], ["#4FA3E8", 20]].forEach(function (c) { h += '<path d="M' + (-c[1]) + ' 0 A' + c[1] + " " + c[1] + " 0 0 1 " + c[1] + ' 0" stroke="' + c[0] + '" stroke-width="10" fill="none"/>'; }); return h + "</g></g>"; }
  function water() { return '<g class="wv"><path d="M' + (WX - 30) + " " + (GY - 26) + " q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V" + (GY + 14) + " H" + (WX - 30) + 'Z" fill="#4FA3E8"/></g>'; }
  function chair(x) { return '<g transform="translate(' + x + ' ' + GY + ')"><rect x="-22" y="-80" width="8" height="80" fill="#A86F36"/><rect x="-22" y="-40" width="44" height="8" rx="3" fill="#C98A4B"/><rect x="14" y="-34" width="7" height="34" fill="#A86F36"/></g>'; }
  function cup(id, x, y) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + 'px,' + y + 'px)"><path d="M-9 -16 h18 l-3 18 h-12Z" fill="#fff" stroke="#8FB8E8" stroke-width="3"/><rect x="-7" y="-12" width="14" height="6" fill="#DCEFFF"/></g>'; }
  function notes() { var h = ""; [["♪", 500, 0], ["♫", 520, 0.5], ["♪", 488, 1.0], ["♫", 512, 1.5]].forEach(function (n) { h += '<text class="flt" x="' + n[1] + '" y="' + (GY - 110) + '" font-size="26" fill="#7A4FD8" style="animation-delay:' + n[2] + 's">' + n[0] + "</text>"; }); return h; }
  function plant(id, x) { return '<g transform="translate(' + x + ' ' + GY + ')"><path d="M-22 0 h44 l-6 -26 h-32Z" fill="#C46A2B"/><g id="' + id + '" class="stem" style="transform:scale(1,.25)"><rect x="-3" y="-120" width="6" height="94" fill="#2E8B57"/><path d="M0 -70 q-26 -8 -30 -26 q22 0 30 20Z M0 -84 q26 -8 30 -26 q-22 0 -30 20Z" fill="#4FBF7A"/><g transform="translate(0 -128)"><circle r="12" fill="#FFD84D"/><circle cx="0" cy="-16" r="8" fill="#FF8FB1"/><circle cx="16" cy="0" r="8" fill="#FF8FB1"/><circle cx="0" cy="16" r="8" fill="#FF8FB1"/><circle cx="-16" cy="0" r="8" fill="#FF8FB1"/><circle r="9" fill="#FFD84D"/></g></g></g>'; }
  function easel(x) { return '<g transform="translate(' + x + ' ' + GY + ')"><path d="M-30 0 L-14 -110 M30 0 L14 -110" stroke="#8A5A20" stroke-width="6"/><rect x="-36" y="-112" width="72" height="66" rx="4" fill="#fff" stroke="#C9D7E8" stroke-width="3"/>' +
      '<circle class="drw" cx="-12" cy="-88" r="11" fill="none" stroke="#FFB020" stroke-width="5"/><path class="drw" d="M-28 -56 Q-10 -76 6 -58 Q18 -70 30 -56" stroke="#2FB36B" stroke-width="5" fill="none"/></g>'; }
  function bubble(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><circle class="pop" cx="-34" cy="54" r="5" fill="#fff" stroke="#8FA3C0" stroke-width="2"/><circle class="pop" cx="-24" cy="40" r="8" fill="#fff" stroke="#8FA3C0" stroke-width="2" style="animation-delay:.2s"/>' +
      '<g class="pop" style="animation-delay:.4s"><ellipse cx="0" cy="0" rx="40" ry="30" fill="#fff" stroke="#8FA3C0" stroke-width="3"/><g class="bulb"><circle cx="0" cy="-4" r="13" fill="#FFD84D"/><rect x="-6" y="8" width="12" height="9" rx="2" fill="#8FA3C0"/><path d="M-22 -20 l-7 -7 M22 -20 l7 -7 M0 -26 v-9" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/></g></g></g>'; }
  function stall(x) { return '<g transform="translate(' + x + ' ' + GY + ')"><rect x="-40" y="-64" width="80" height="64" fill="#FFF1B8" stroke="#C99A00" stroke-width="3"/><path d="M-48 -64 h96 l-8 -24 h-80Z" fill="#E5533D"/><path d="M-32 -88 l-4 24 M-8 -88 v24 M16 -88 l2 24" stroke="#fff" stroke-width="6"/><text x="0" y="-26" text-anchor="middle" font-size="16" font-weight="900" fill="#8A6A00" style="font-family:Nunito,sans-serif">SHOP</text></g>'; }
  function paper(x) { return '<g transform="translate(' + x + ' ' + (GY - 40) + ')"><g id="pa" class="mv" style="transform:translate(0px,0px)"><rect x="-34" y="-50" width="34" height="62" fill="#fff" stroke="#C9D7E8" stroke-width="3"/></g><g id="pb" class="mv" style="transform:translate(0px,0px)"><rect x="0" y="-50" width="34" height="62" fill="#fff" stroke="#C9D7E8" stroke-width="3"/></g>' +
      '<g id="scis2" class="mv" style="transform:translate(0px,-80px)"><text x="0" y="0" font-size="34" text-anchor="middle" transform="rotate(90)">✂️</text></g></g>'; }
  function shelf2(x) { return '<g transform="translate(' + x + ' ' + GY + ')"><rect x="-34" y="-96" width="68" height="8" rx="3" fill="#A86F36"/><rect x="-30" y="-120" width="10" height="24" fill="#2FB36B"/><rect x="-18" y="-116" width="10" height="20" fill="#E5533D"/></g>'; }
  function book(id, x, y) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + 'px,' + y + 'px)"><rect x="-8" y="-24" width="16" height="24" rx="2" fill="#2F6FD6"/><path d="M-4 -18 h8" stroke="#fff" stroke-width="2"/></g>'; }
  function bat(id) { return '<g id="' + id + '" class="batg"><rect x="-4" y="-56" width="9" height="46" rx="4" fill="#C98A4B"/></g>'; }
  function blocks(n) { var h = "", C = ["#E5533D", "#2F6FD6", "#FFB020", "#2FB36B"]; for (var i = 0; i < n; i++) h += '<rect class="pop" x="' + (520 - 18) + '" y="' + (GY - 26 - i * 26) + '" width="36" height="26" rx="4" fill="' + C[i % 4] + '" stroke="#1E2A4A" stroke-width="2" style="animation-delay:' + (i * 0.35) + 's"/>'; return h; }
  function zzz(x, y) { return '<text class="flt" x="' + x + '" y="' + y + '" font-size="24" font-weight="900" fill="#7A4FD8" style="font-family:Fredoka,sans-serif">z</text><text class="flt" x="' + (x + 14) + '" y="' + (y - 8) + '" font-size="20" font-weight="900" fill="#7A4FD8" style="animation-delay:.6s;font-family:Fredoka,sans-serif">z</text>'; }
  function bed(x) { return '<g transform="translate(' + x + ' ' + GY + ')"><rect x="-50" y="-34" width="100" height="24" rx="6" fill="#4FA3E8"/><rect x="-50" y="-48" width="10" height="48" fill="#8A5A20"/><rect x="40" y="-40" width="10" height="40" fill="#8A5A20"/><rect x="-40" y="-44" width="30" height="12" rx="6" fill="#fff"/></g>'; }
  function splats() { var h = ""; [[440, 130], [500, 110], [540, 160], [420, 180], [520, 196], [470, 150]].forEach(function (p, i) { h += '<g transform="translate(' + p[0] + " " + p[1] + ')"><g class="pop" style="animation-delay:' + (i * 0.05) + 's"><circle r="13" fill="#fff"/><circle cx="10" cy="6" r="7" fill="#fff"/><circle cx="-9" cy="8" r="6" fill="#F7B6C8"/></g></g>'; }); return h; }

  /* ---------- what each verb looks like in the window ---------- */
  // each function draws the action and starts it moving; it returns how long it takes (ms)
  var ACT = {
    walk: function () { wact(kim(392)); cls("kim", "walking"); moveTo("kim", 540, GY, 0.82, 1800); later(function () { cls("kim", "walking", false); }, 1800); return 1800; },
    jump: function () { wact('<g class="jump">' + kim(WC) + "</g>"); return 1400; },
    kick: function () { wact(kim(440) + ball("bl", 478, GY - 11)); later(function () { cls("kim", "kicking"); SFX.boing(); moveTo("bl", 600, GY - 90, 0, 900); }, 400); return 1400; },
    dance: function () { wact('<g class="dnc">' + kim(WC) + "</g>" + notes()); return 1600; },
    bake: function () { wact(kim(410) + table(512)); later(function () { wadd('<g class="pop">' + cake(512, GY - 52) + "</g>" + '<path class="flt" d="M504 140 q6 -10 0 -20 M520 140 q6 -10 0 -20" stroke="#AEB8C8" stroke-width="4" fill="none"/>'); SFX.ding(); }, 500); return 1400; },
    smile: function () { wact(kim(WC, {}, 1.05) + '<g class="pop" style="animation-delay:.3s"><path d="M410 90 l5 12 12 2 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -2Z M530 80 l5 12 12 2 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -2Z" fill="#FFD84D"/></g>'); SFX.ding(); return 1200; },
    play: function () { wact(kim(440) + '<g class="bnc">' + ball("bl", 500, GY - 11, "#2F6FD6") + "</g>"); return 1400; },
    cry: function () { wact(kim(WC, { sad: 1 }) + '<g class="tear"><path d="M455 160 q-4 8 0 10 q4 -2 0 -10Z" fill="#4FA3E8"/></g><g class="tear" style="animation-delay:.5s"><path d="M484 160 q-4 8 0 10 q4 -2 0 -10Z" fill="#4FA3E8"/></g>'); return 1500; },
    carry: function () { wact(kim(392) + '<g id="cbox" class="mv" style="transform:translate(392px,' + (GY - 36) + 'px)"><rect x="-26" y="-34" width="52" height="34" rx="3" fill="#D9A066" stroke="#8A5A20" stroke-width="3"/><path d="M-26 -22 H26" stroke="#8A5A20" stroke-width="3"/></g>'); cls("kim", "walking"); moveTo("kim", 530, GY, 0.82, 1800); moveTo("cbox", 530, GY - 36, 0, 1800); later(function () { cls("kim", "walking", false); }, 1800); return 1800; },
    // Kim lies in bed: head on the pillow, a blanket over her
    stay: function () { wact(bed(480) + '<g transform="translate(526 ' + (GY - 52) + ') rotate(-90) translate(-430 -' + GY + ')">' + kim(430, { sleep: 1 }) + '</g><rect x="470" y="' + (GY - 66) + '" width="64" height="34" rx="10" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3"/><path d="M482 ' + (GY - 56) + ' h40 M482 ' + (GY - 44) + ' h40" stroke="#E8A93C" stroke-width="3"/>' + zzz(452, GY - 96)); return 1400; },
    go: function () { wact(kim(410)); cls("kim", "walking"); moveTo("kim", 640, GY, 0.82, 2000); return 2000; },
    // Kim is eating: she looks at the cake, holds a fork, and takes two bites from its left side. The picture stays here (the cake is not gone).
    eat: function () {
      var mk = "bm" + Math.floor(Math.random() * 1e6), K = kim(450, { eat: 1 });
      K = K.replace('cx="-6" cy="-94"', 'cx="0" cy="-94"').replace('cx="7" cy="-94"', 'cx="12" cy="-94"').replace('<ellipse cx="1" cy="-83"', '<ellipse cx="7" cy="-83"');
      K = K.replace(/<g class="armb">[\s\S]*?<\/g>/, '<g id="' + mk + 'arm" transform="rotate(-113 20 -72)"><rect x="16" y="-72" width="9" height="30" rx="4.5" fill="#F6C9A0"/><rect x="19" y="-46" width="3.5" height="20" rx="1.5" fill="#8FA3C0"/><path d="M16.5 -26 v-8 M20.7 -26 v-8 M24.9 -26 v-8" stroke="#8FA3C0" stroke-width="2.5" stroke-linecap="round"/><path d="M16 -28 h9.5" stroke="#8FA3C0" stroke-width="3"/><rect id="' + mk + 'bit" x="15" y="-24" width="11" height="8" rx="2" fill="#F7B6C8" style="display:none"/></g>');
      wact(K + table(522) + '<defs><mask id="' + mk + '" maskUnits="userSpaceOnUse" x="-60" y="-80" width="120" height="100"><rect x="-60" y="-80" width="120" height="100" fill="#fff"/><circle id="' + mk + 'a" cx="-19" cy="-27" r="0" fill="#000"/><circle id="' + mk + 'b" cx="-19" cy="-17" r="0" fill="#000"/></mask></defs><g transform="translate(522 ' + (GY - 52) + ')"><g mask="url(#' + mk + ')">' + cake(0, 0) + "</g></g>");
      function arm(a, bit) { var e = $(mk + "arm"), b = $(mk + "bit"); if (e) e.setAttribute("transform", "rotate(" + a + " 20 -72)"); if (b) b.style.display = bit ? "" : "none"; }
      // the fork digs in, Kim chews (mouth opens and closes), and a bite is gone; twice
      function chew(t) { later(function () { var m = document.querySelector("#kim ellipse[cx='7']"); if (m) m.setAttribute("ry", 1.5); }, t); later(function () { var m = document.querySelector("#kim ellipse[cx='7']"); if (m) m.setAttribute("ry", 4); }, t + 200); }
      later(function () { arm(-103, 0); }, 300); later(function () { var a = $(mk + "a"); if (a) a.setAttribute("r", 11); arm(-113, 0); SFX.pop(); }, 600); chew(800);
      later(function () { arm(-103, 0); }, 1100); later(function () { var b = $(mk + "b"); if (b) b.setAttribute("r", 9); arm(-113, 0); SFX.pop(); }, 1400); chew(1600);
      return 1700; },
    see: function () { wact(kim(420) + cloudS(520, 70)); later(function () { wadd(rainbow(510, 160)); SFX.ding(); }, 400); return 1400; },
    make: function () { wact(kim(430) + blocks(4)); return 1700; },
    sit: function () { wact(chair(520) + kim(430)); cls("kim", "walking"); moveTo("kim", 512, GY, 0.82, 900); later(function () { cls("kim", "walking", false); moveTo("kim", 514, GY - 30, 0.82, 300); }, 900); return 1400; },
    swim: function () { wact(kim(420, {}, 0.82) + water()); var k = $("kim"); if (k) { k.style.transition = "none"; k.style.transform = "translate(420px," + (GY + 22) + "px) scale(.82)"; void k.getBoundingClientRect(); } moveTo("kim", 530, GY + 22, 0.82, 1800); SFX.splash(); return 1800; },
    sing: function () { wact(kim(450) + notes()); return 1600; },
    drink: function () { wact(kim(WC) + cup("cp", WC + 26, GY - 64)); later(function () { cls("cp", "tilt"); }, 300); return 1500; },
    run: function () { wact(kim(380)); cls("kim", "running"); moveTo("kim", 560, GY, 0.82, 1000); later(function () { cls("kim", "running", false); }, 1000); return 1200; },
    fly: function () { wact(tree(520) + bird("bd", 520, GY - 110)); later(function () { SFX.tweet(); moveTo("bd", 650, 20, 0, 1400); }, 400); return 1800; },
    grow: function () { wact(plant("st", WC)); later(function () { var s = $("st"); if (s) s.style.transform = "scale(1,1)"; SFX.ding(); }, 300); return 1900; },
    throw: function () { wact(kim(420) + ball("bl", 440, GY - 80)); later(function () { cls("kim", "throwing"); SFX.whoosh(); moveTo("bl", 620, 40, 0, 900); }, 300); return 1300; },
    draw: function () { wact(kim(410) + easel(510)); return 1800; },
    think: function () { wact(kim(430) + bubble(510, 96)); later(SFX.ding, 900); return 1500; },
    bring: function () { wact(kim(380) + gift("gf", 404, GY - 60)); cls("kim", "walking"); moveTo("kim", 480, GY, 0.82, 1400); moveTo("gf", 504, GY - 60, 0, 1400); later(function () { cls("kim", "walking", false); }, 1400); return 1500; },
    buy: function () { wact(stall(520) + kim(430)); later(function () { wadd(bag(456, GY - 56)); SFX.ding(); }, 600); return 1400; },
    catch: function () { wact(kim(440) + ball("bl", 640, 60)); later(function () { moveTo("bl", 462, GY - 84, 0, 900); }, 200); later(function () { SFX.pop(); }, 1100); return 1400; },
    cut: function () { wact(paper(WC)); later(function () { moveTo("scis2", 0, 20, 0, 700); SFX.snip(); }, 300); later(function () { moveTo("pa", -16, 6, 0, 400); moveTo("pb", 16, 6, 0, 400); }, 1000); return 1500; },
    put: function () { wact(shelf2(530) + kim(440) + book("bk", 462, GY - 60)); later(function () { moveTo("bk", 540, GY - 96, 0, 900); }, 300); later(SFX.pop, 1200); return 1400; },
    hit: function () { wact(kim(430) + '<g transform="translate(456 ' + (GY - 60) + ')">' + bat("bt") + "</g>" + ball("bl", 520, GY - 70)); later(function () { cls("bt", "swing"); }, 200); later(function () { SFX.boing(); moveTo("bl", 640, 20, 0, 800); }, 450); return 1400; },
    // Mo's mistakes
    goed: function () { wact('<g class="tangle">' + kim(WC) + "</g>"); SFX.boing(); return 1400; },
    eated: function () { wact(kim(430) + table(512) + cake(512, GY - 52)); later(function () { wadd(splats()); SFX.splat(); }, 400); return 1200; }
  };
  // past tense and the letters that changed: [word, start, length] (length 0: nothing changed)
  var PT = {
    walk: ["walked", 4, 2], jump: ["jumped", 4, 2], kick: ["kicked", 4, 2], dance: ["danced", 5, 1], bake: ["baked", 4, 1], smile: ["smiled", 5, 1], play: ["played", 4, 2], cry: ["cried", 2, 3], carry: ["carried", 4, 3], stay: ["stayed", 4, 2],
    go: ["went", 0, 4], eat: ["ate", 0, 3], see: ["saw", 0, 3], make: ["made", 0, 4],
    sit: ["sat", 1, 1], swim: ["swam", 2, 1], sing: ["sang", 2, 1], drink: ["drank", 2, 1], run: ["ran", 1, 1],
    fly: ["flew", 2, 2], grow: ["grew", 2, 2], throw: ["threw", 3, 2], draw: ["drew", 2, 2],
    think: ["thought", 2, 5], bring: ["brought", 2, 5], buy: ["bought", 1, 5], catch: ["caught", 1, 5],
    cut: ["cut", 0, 0], put: ["put", 0, 0], hit: ["hit", 0, 0]
  };
  // today: the word on the screen, the action in a yellow window
  function now(v) { setMode("t"); scr(v, "#fff"); return play(v); }
  // back in time: the dial turns, the clock spins backwards, the window turns purple, the action plays again
  function back(v, opt) {
    opt = opt || {};
    var f = opt.fast ? 0.6 : 1;
    ghost();
    cls("dialp", "past"); cls("machb", "shake"); cls("mach", "blinky"); cls("hands", "rewind"); cls("winy", "rw"); beam();
    SFX.rewind(); later(SFX.tick, 200 * f); scr("...", "#FFD84D");
    later(function () {
      cls("machb", "shake", false); cls("mach", "blinky", false); cls("hands", "rewind", false); cls("winy", "rw", false);
      setMode("y", true); var p = PT[v]; scr(hl(p[0], p[1], p[2]), p[2] ? "#fff" : "#FFD84D"); SFX.ding();
      play(v);
    }, 1300 * f);
    return 1300 * f + 1600;
  }
  function pullLever() { var l = $("lever"); if (!l) return; SFX.click(); l.classList.add("down"); later(function () { l.classList.remove("down"); }, 600); }
  // Mo presses the button: the machine makes a word that isn't real
  function glitch(wrong) {
    var m = $("mo"); if (m) m.firstChild.firstChild.classList.add("hopr");
    later(function () { var b = $("mbtn"); if (b) b.setAttribute("transform", "translate(0 4)"); SFX.click(); }, 300);
    later(function () { cls("machb", "shake2"); SFX.whir(); later(SFX.buzz, 500); }, 600);
    later(function () {
      cls("machb", "shake2", false); var b = $("mbtn"); if (b) b.removeAttribute("transform");
      var mm = $("mo"); if (mm) mm.firstChild.firstChild.classList.remove("hopr");
      setMode("y", true); scr(wrong + "?!", "#FF8A7A"); play(wrong);
    }, 1500);
    return 2400;
  }
  // Bolt fixes it: the real past tense, and the action works
  function fix(v) { cls("machb", "shake"); SFX.whir(); later(function () { cls("machb", "shake", false); setMode("y", true); var p = PT[v]; scr(hl(p[0], p[1], p[2])); SFX.ding(); play(v); }, 700); return 2200; }
  // a spark of light flies from TODAY back to YESTERDAY
  // when Kim travels to yesterday, TODAY keeps only her dashed outline: she is not in the present any more
  function ghost() {
    var w = $("wactt"), k = w && w.querySelector(".kid");
    if (!k) return;
    var h = k.outerHTML.replace(/ id="[^"]*"/g, "").replace(/\b(walking|running|kicking|throwing|tangle)\b/g, "");
    w.innerHTML = '<g class="ghost"><g class="gh1">' + h + '</g><g class="gh2">' + h + "</g></g>";
  }
  function beam() { var sv = $("sv"); if (!sv) return; var g = document.createElementNS(NS, "g"); g.innerHTML = '<g class="beam"><circle cx="500" cy="128" r="13" fill="#FFD84D" stroke="#fff" stroke-width="4"/><path d="M516 128 h26 M512 116 l18 -8 M512 140 l18 8" stroke="#FFD84D" stroke-width="5" stroke-linecap="round"/></g>'; sv.appendChild(g.firstChild); later(function () { var b = sv.querySelector(".beam"); if (b) b.parentNode.removeChild(b); }, 1300); }
  // a word card on the stage, with the letters that changed in color
  function wcard(x, y, word, a, n, col) {
    var w = cw(word), s = a < 0 || !n ? word : word.slice(0, a) + '<tspan fill="' + (col || "#16733F") + '">' + word.slice(a, a + n) + "</tspan>" + word.slice(a + n);
    return '<g transform="translate(' + x + ' ' + y + ')"><g class="pop"><rect x="' + (-w / 2) + '" y="-20" width="' + w + '" height="38" rx="12" fill="#fff" stroke="#C9D7E8" stroke-width="3"/><text x="0" y="8" text-anchor="middle" font-size="23" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + s + "</text></g></g>";
  }
  function cw(word) { return word.length * 13 + 26; }
  function pw(v) { return cw(v) + cw(PT[v][0]) + 40; }
  // verb → past tense, centred on x (the arrow sits between the cards)
  function pair(x, y, v) { var p = PT[v], a = cw(v), b = cw(p[0]), l = x - (a + b + 40) / 2; return wcard(l + a / 2, y, v, -1, 0) + '<g class="pop"><path d="M' + (l + a + 9) + " " + y + ' h22 m-8 -8 l8 8 -8 8" stroke="#8FA3C0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' + wcard(l + a + 40 + b / 2, y, p[0], p[1], p[2] || 0); }
  // two pairs side by side on the floor, right of Bolt: returns [first, second]
  function duo(v1, v2, y) { var w1 = pw(v1), w2 = pw(v2), gap = 26, l = 110 + (488 - w1 - w2 - gap) / 2; return [pair(l + w1 / 2, y, v1), pair(l + w1 + gap + w2 / 2, y, v2)]; }
  function drum(x, y) { return '<g id="drum" transform="translate(' + x + ' ' + y + ')"><g class="dr"><ellipse cx="0" cy="12" rx="30" ry="10" fill="#B43A26"/><rect x="-30" y="-12" width="60" height="24" fill="#E5533D"/><ellipse cx="0" cy="-12" rx="30" ry="10" fill="#FFF1DC" stroke="#B43A26" stroke-width="3"/><path d="M-30 -8 L-10 12 L10 -8 L30 12" stroke="#FFD84D" stroke-width="3" fill="none"/></g></g>'; }
  function beat() { var d = $("drum"); if (!d) return; d.classList.remove("hitd"); void d.getBoundingClientRect(); d.classList.add("hitd"); SFX.drum(); }

  /* ===================== Level 6 Subject–verb agreement: Bolt's Match Machine ===================== */
  WINS.t = [404, 40];
  CUR = "t";
  SFX.meow = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(760, t + 0.18); o.frequency.linearRampToValueAtTime(430, t + 0.55); f.type = "bandpass"; f.frequency.value = 1300; f.Q.value = 2; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.03, 0.5, 0.5); o.start(t); o.stop(t + 0.6); };
  SFX.cough = function () { var c = ac(); if (!c) return; [0, 0.32].forEach(function (d) { var t = c.currentTime + d, n = noise(c, 0.25), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.value = 520; f.Q.value = 1.2; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.01, 0.9, 0.22); n.start(t); }); };
  SFX.clang = function () { var c = ac(); if (!c) return; [520, 780, 1170].forEach(function (fq) { var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.value = fq; o.connect(g); g.connect(c.destination); env(c, g, t, 0.003, 0.25, 0.7); o.start(t); o.stop(t + 0.75); }); };
  var BOXX = 250, BOXY = 258;
  SFX.chomp = function () { var c = ac(); if (!c) return; [0, 0.16].forEach(function (d) { var t = c.currentTime + d, o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.1); o.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.1, 0.2); o.start(t); o.stop(t + 0.12); }); };
  SFX.burp = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(110, t); o.frequency.linearRampToValueAtTime(70, t + 0.4); f.type = "lowpass"; f.frequency.value = 600; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.38, 0.35); o.start(t); o.stop(t + 0.45); };
  SFX.chime = function () { var c = ac(); if (!c) return; [880, 1175, 1568, 2093].forEach(function (fq, i) { var t = c.currentTime + i * 0.09, o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = fq; o.connect(g); g.connect(c.destination); env(c, g, t, 0.005, 0.5, 0.16); o.start(t); o.stop(t + 0.55); }); };
  SFX.thunder = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 1.6), f = c.createBiquadFilter(), g = c.createGain(); f.type = "lowpass"; f.frequency.value = 260; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 1.5, 0.9); n.start(t); };
  SFX.press = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(660, t); o.frequency.linearRampToValueAtTime(990, t + 0.08); o.connect(g); g.connect(c.destination); env(c, g, t, 0.003, 0.12, 0.3); o.start(t); o.stop(t + 0.14); };
  SFX.tap = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.value = 1400; o.connect(g); g.connect(c.destination); env(c, g, t, 0.002, 0.05, 0.25); o.start(t); o.stop(t + 0.06); };

  /* ---------- the Magic Noun Box: a treasure chest with a face; feet at (x, y) ---------- */
  var SUF = ["ness", "ship", "hood"], SUFC = { ness: ["#2FB36B", "#16733F"], ship: ["#4FA3E8", "#2F6FD6"], hood: ["#FF8FB1", "#C23A6B"] };
  function btnsHTML() { var b = ""; SUF.forEach(function (w, i) { var cx = -45 + i * 45; b += '<g id="bt_' + w + '" class="bt"><rect x="' + (cx - 21.5) + '" y="-30" width="43" height="25" rx="12" fill="' + SUFC[w][0] + '" stroke="' + SUFC[w][1] + '" stroke-width="2.5"/><text x="' + cx + '" y="-12.5" text-anchor="middle" font-size="13.5" font-weight="900" fill="#fff" style="font-family:Nunito,sans-serif">' + w + "</text></g>"; }); return b; }
  function nbox(x, y, s, btns) {
    var b = btns ? btnsHTML() : "";
    return '<g id="box" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g id="boxb" class="boxb">' +
      '<ellipse cx="0" cy="2" rx="74" ry="7" fill="#D5E1F0"/>' +
      '<g id="boxin"></g>' +
      '<rect x="-70" y="-80" width="140" height="80" rx="14" fill="#B8742E" stroke="#7A4A1A" stroke-width="4"/>' +
      '<rect x="-68" y="-80" width="136" height="12" fill="#E0B400"/><rect x="-74" y="-50" width="10" height="26" rx="4" fill="#E0B400" stroke="#8A6A00" stroke-width="2"/><rect x="64" y="-50" width="10" height="26" rx="4" fill="#E0B400" stroke="#8A6A00" stroke-width="2"/>' +
      '<g id="boxeyes" class="blink"><circle cx="-24" cy="-56" r="11" fill="#fff"/><circle cx="24" cy="-56" r="11" fill="#fff"/><circle cx="-22" cy="-54" r="5.5" fill="#1E2A4A"/><circle cx="26" cy="-54" r="5.5" fill="#1E2A4A"/></g>' +
      '<g id="boxmo"><path id="boxsm" d="M-12 -42 q12 8 24 0" stroke="#1E2A4A" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse class="mouth" id="boxmouth" cx="0" cy="-40" rx="10" ry="5" fill="#5A1530"/></g>' +
      '<g id="btns">' + b + "</g>" +
      '<g id="lid" class="lid"><path d="M-72 -82 Q-72 -124 0 -124 Q72 -124 72 -82Z" fill="#C9863C" stroke="#7A4A1A" stroke-width="4"/><path d="M-10 -124 V-82 M10 -124 V-82" stroke="#E0B400" stroke-width="6"/><circle cx="0" cy="-90" r="7" fill="#E0B400" stroke="#8A6A00" stroke-width="2"/></g>' +
      "</g></g>";
  }
  // a speaking box shows its open mouth
  function boxTalk(on) { var m = $("boxmouth"), sm = $("boxsm"); if (m) m.style.display = on ? "" : "none"; if (sm) sm.style.display = on ? "none" : ""; }
  function lid(open) { var L = $("lid"); if (L) { if (open !== false) { L.setAttribute("transform", "rotate(-18 -72 -82)"); later(function () { if (L.getAttribute("transform")) L.setAttribute("transform", "rotate(-38 -72 -82)"); }, 90); } else L.removeAttribute("transform"); } var g = $("boxin"); if (g) g.innerHTML = open !== false ? '<ellipse cx="0" cy="-82" rx="62" ry="12" fill="#FFE58A"/><ellipse cx="0" cy="-82" rx="40" ry="7" fill="#FFF7D6"/>' : ""; }
  function boxShake() { cls("boxb", "shake2", false); var b = $("boxb"); if (b) void b.getBoundingClientRect(); cls("boxb", "shake2"); later(function () { cls("boxb", "shake2", false); }, 700); }
  // a card flies from (x, y) into the box: open, chomp, close, burp (ms)
  function feedBox(html, x, y, then) {
    lid(true); SFX.pop();
    add('<g id="fly" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g class="pop">' + html + "</g></g>");
    later(function () { moveTo("fly", BOXX, BOXY - 92, 0.5, 600); }, 250);
    later(function () { moveTo("fly", BOXX, BOXY - 60, 0.2, 250); }, 850);
    later(function () { rm("fly"); lid(false); SFX.chomp(); boxShake(); }, 1100);
    later(function () { SFX.burp(); if (then) then(); }, 1600);
    return 1900;
  }
  // a little word card (centred at 0,0)
  function wtag(t, col, bg) { var n = t.replace(/<[^>]+>/g, "").length, w = n * 12 + 26; return '<rect x="' + (-w / 2) + '" y="-18" width="' + w + '" height="34" rx="11" fill="' + (bg || "#fff") + '" stroke="' + (col || "#2F6FD6") + '" stroke-width="3"/><text x="0" y="6" text-anchor="middle" font-size="20" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + t + "</text>"; }
  // the box spits a card back out (it can't eat a feeling)
  function boxSpit(html) {
    lid(true); SFX.boing();
    add('<g id="spit" class="mv" style="transform:translate(' + BOXX + "px," + (BOXY - 90) + 'px)">' + html + "</g>");
    later(function () { moveTo("spit", BOXX - 70, BOXY - 150, 1, 500); }, 50);
    later(function () { lid(false); }, 700);
    later(function () { rm("spit"); }, 1800);
    return 1800;
  }

  /* ---------- the five senses ---------- */
  var SENSE = ["see", "touch", "hear", "smell", "taste"];
  function senseIcon(k) {
    if (k === "see") return '<ellipse cx="0" cy="0" rx="14" ry="9" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><circle cx="0" cy="0" r="5.5" fill="#2F6FD6"/><circle cx="0" cy="0" r="2.4" fill="#1E2A4A"/>';
    if (k === "touch") return '<rect x="-9" y="-3" width="18" height="15" rx="6" fill="#F6C9A0" stroke="#C98A5B" stroke-width="2"/><rect x="-9" y="-14" width="4.5" height="14" rx="2.2" fill="#F6C9A0" stroke="#C98A5B" stroke-width="1.6"/><rect x="-4" y="-16" width="4.5" height="16" rx="2.2" fill="#F6C9A0" stroke="#C98A5B" stroke-width="1.6"/><rect x="1" y="-15" width="4.5" height="15" rx="2.2" fill="#F6C9A0" stroke="#C98A5B" stroke-width="1.6"/><rect x="6" y="-12" width="4.5" height="12" rx="2.2" fill="#F6C9A0" stroke="#C98A5B" stroke-width="1.6"/><rect x="-15" y="0" width="9" height="5" rx="2.5" fill="#F6C9A0" stroke="#C98A5B" stroke-width="1.6" transform="rotate(-30 -10 2)"/>';
    if (k === "hear") return '<path d="M-6 10 q-8 0 -8 -10 q0 -14 12 -14 q12 0 12 12 q0 7 -6 10 q-4 2 -4 6 q0 6 -6 6" fill="#F6C9A0" stroke="#C98A5B" stroke-width="2.5"/><path d="M-3 -2 q0 -5 5 -5 q5 0 5 5" stroke="#C98A5B" stroke-width="2" fill="none"/>';
    if (k === "smell") return '<path d="M-2 -14 q-6 14 -10 20 q-2 6 6 6 q2 2 6 2 q4 0 6 -2 q8 0 6 -6 q-4 -6 -8 -20" fill="#F6C9A0" stroke="#C98A5B" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-4" cy="9" r="2" fill="#8A5A3A"/><circle cx="6" cy="9" r="2" fill="#8A5A3A"/>';
    return '<ellipse cx="0" cy="0" rx="14" ry="10" fill="#5A1530"/><path d="M-8 2 q0 12 8 12 q8 0 8 -12Z" fill="#FF7A9A"/><rect x="-10" y="-9" width="20" height="5" rx="2" fill="#fff"/>';
  }
  // a row of the five senses across the top of the stage; lit = which ones are lit
  var SNX = 104, SNG = 58;
  function senses() {
    var h = '<g id="senses">';
    SENSE.forEach(function (k, i) { var x = SNX + i * SNG; h += '<g id="sn_' + k + '" class="sn" transform="translate(' + x + ' 46)"><g class="snb"><circle r="22" fill="#fff" stroke="#C9D7E8" stroke-width="3"/>' + senseIcon(k) + '</g><text y="38" text-anchor="middle" font-size="13" font-weight="900" fill="#5B6B86" style="font-family:Nunito,sans-serif">' + k + '</text><g class="snx"></g></g>'; });
    return h + "</g>";
  }
  function senseOn(k, on) {
    var g = $("sn_" + k); if (!g) return;
    var c = g.querySelector("circle"), t = g.querySelector("text");
    c.setAttribute("stroke", on ? "#2FB36B" : "#C9D7E8"); c.setAttribute("stroke-width", on ? 5 : 3); c.setAttribute("fill", on ? "#DDF7E8" : "#fff");
    t.setAttribute("fill", on ? "#16733F" : "#5B6B86");
    if (on) { g.classList.remove("bump"); void g.getBoundingClientRect(); g.classList.add("bump"); SFX.pop(); }
  }
  function sensesOff() { SENSE.forEach(function (k) { senseOn(k, false); var x = document.querySelector("#sn_" + k + " .snx"); if (x) x.innerHTML = ""; }); }
  // a red cross on a sense: you can't do that to a feeling
  function senseNo(k) { var x = document.querySelector("#sn_" + k + " .snx"); if (!x) return; x.innerHTML = '<g class="pop"><circle cx="15" cy="-15" r="10" fill="#E5533D"/><path d="M10 -20 l10 10 M20 -20 l-10 10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g>'; var g = $("sn_" + k); if (g) { var c = g.querySelector("circle"); c.setAttribute("stroke", "#E5533D"); c.setAttribute("fill", "#FFE1DB"); } SFX.buzz(); }

  /* ---------- feelings: a glowing ball that floats and can't be held ---------- */
  var FEEL = { joy: ["#FFD84D", "#FFF1A8", "#C99A00"], fear: ["#7FA7E8", "#DCE9FF", "#2F6FD6"], love: ["#FF7A9A", "#FFE0EA", "#C23A6B"], kindness: ["#5BD08A", "#DDF7E8", "#1F9E5A"], friendship: ["#4FA3E8", "#DCEFFF", "#2F6FD6"], happiness: ["#FFD84D", "#FFF1A8", "#C99A00"] };
  function glow(id, x, y, k, s, label) {
    var c = FEEL[k] || FEEL.joy, face = k === "fear" ? '<circle cx="-6" cy="-3" r="2.6" fill="#1E2A4A"/><circle cx="6" cy="-3" r="2.6" fill="#1E2A4A"/><ellipse cx="0" cy="7" rx="4" ry="5" fill="#1E2A4A"/>' : k === "love" ? '<path d="M-10 -6 l4 4 4 -4 M2 -6 l4 4 4 -4" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-6 5 q6 6 12 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '<circle cx="-6" cy="-3" r="2.6" fill="#1E2A4A"/><circle cx="6" cy="-3" r="2.6" fill="#1E2A4A"/><path d="M-7 4 q7 7 14 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g class="fl"><g class="pop">' +
      '<g class="rays">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M0 -24 V-32" stroke="' + c[0] + '" stroke-width="4" stroke-linecap="round" transform="rotate(' + a + ')"/>'; }).join("") + "</g>" +
      '<circle r="19" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="5"/>' + face +
      (label ? '<text y="48" text-anchor="middle" font-size="16" font-weight="900" fill="' + c[2] + '" style="font-family:Fredoka,sans-serif">' + label + "</text>" : "") + "</g></g></g>";
  }
  function heart(x, y, s, c) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M0 8 l-10 -10 a6 6 0 0 1 10 -8 a6 6 0 0 1 10 8Z" fill="' + (c || "#FF5C8A") + '"/></g>'; }
  function hearts(x, y) { return '<g>' + [[0, 0], [16, -10], [-14, -6]].map(function (p, i) { return '<g class="flt" style="animation-delay:' + i * 0.5 + 's">' + heart(x + p[0], y + p[1], 0.9) + "</g>"; }).join("") + "</g>"; }

  /* ---------- the picture window (right): Kim's birthday ---------- */
  function stageA(label, withMo, extra) {
    CUR = "t";
    show(svg(BG + P0() + nbox(BOXX, BOXY, 1, withMo === "btn" || (extra && extra.btns)) + win1("t", label || "KIM'S DAY", false) + (withMo === true ? mo(MOX, MOY, 0.5) : "") + (typeof extra === "string" ? extra : "")));
  }
  BK.party = function () { return '<rect x="' + WX + '" y="' + WY + '" width="' + WW + '" height="' + WH + '" fill="#FFE9D6"/><rect x="' + WX + '" y="' + (GY - 2) + '" width="' + WW + '" height="40" fill="#D9A066"/><path d="M362 52 q20 16 40 0 q20 16 40 0 q20 16 40 0 q20 16 40 0 q20 16 40 0 q20 16 40 0" stroke="#FFB020" stroke-width="4" fill="none"/>' + '<g transform="translate(372 140)"><path d="M0 0 q-4 10 2 20" stroke="#5B6B86" stroke-width="1.6" fill="none"/><ellipse cx="0" cy="-12" rx="10" ry="12" fill="#2F6FD6"/></g><g transform="translate(570 130)"><path d="M0 0 q-4 10 2 20" stroke="#5B6B86" stroke-width="1.6" fill="none"/><ellipse cx="0" cy="-12" rx="10" ry="12" fill="#E5533D"/></g>'; };
  BK.storm = function () { return '<rect x="' + WX + '" y="' + WY + '" width="' + WW + '" height="' + WH + '" fill="#5B6B86"/><rect x="' + WX + '" y="' + (GY - 2) + '" width="' + WW + '" height="40" fill="#3E4C66"/><g id="storm"><g transform="translate(440 70)"><ellipse rx="40" ry="18" fill="#AEB8C8"/><ellipse cx="30" cy="-10" rx="26" ry="18" fill="#C9D2DE"/><ellipse cx="-28" cy="-4" rx="20" ry="14" fill="#AEB8C8"/></g><path id="bolt1" class="zap" d="M452 88 l-14 30 h12 l-10 28 l26 -36 h-12 l10 -22Z" fill="#FFD84D"/></g>'; };
  BK.room = function () { return '<rect x="' + WX + '" y="' + WY + '" width="' + WW + '" height="' + WH + '" fill="#FFE9D6"/><rect x="' + WX + '" y="' + (GY - 2) + '" width="' + WW + '" height="40" fill="#D9A066"/><rect x="368" y="58" width="50" height="44" rx="4" fill="#CFEFFF" stroke="#fff" stroke-width="5"/><path d="M393 58 v44 M368 80 h50" stroke="#fff" stroke-width="4"/>'; };
  // things to see, touch, hear, smell, taste
  function dog(id, x, y, s) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g class="wag2"><path d="M-30 -30 q-16 -10 -12 -26" stroke="#C98A4B" stroke-width="7" fill="none" stroke-linecap="round"/></g><rect x="-26" y="-20" width="8" height="20" rx="4" fill="#B5763A"/><rect x="14" y="-20" width="8" height="20" rx="4" fill="#B5763A"/><ellipse cx="-2" cy="-28" rx="32" ry="16" fill="#C98A4B"/><circle cx="28" cy="-46" r="16" fill="#C98A4B"/><ellipse cx="18" cy="-48" rx="7" ry="12" fill="#8A5A20" transform="rotate(20 18 -48)"/><circle cx="32" cy="-50" r="3" fill="#1E2A4A"/><circle cx="43" cy="-42" r="4" fill="#1E2A4A"/><path d="M30 -36 q5 4 10 0" stroke="#1E2A4A" stroke-width="2" fill="none"/></g>'; }
  function flowerBig(x, y) { return '<g transform="translate(' + x + " " + y + ')"><path d="M0 0 V-46" stroke="#2E8B57" stroke-width="5"/><path d="M0 -20 q14 -10 20 -2 q-10 8 -20 2Z" fill="#4FBF7A"/>' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-60" rx="8" ry="12" fill="#FF8FB1" transform="rotate(' + a + ' 0 -48)"/>'; }).join("") + '<circle cx="0" cy="-48" r="8" fill="#FFD84D"/></g>'; }
  function smell(x, y) { return '<g>' + [0, 1, 2].map(function (i) { return '<path class="flt" style="animation-delay:' + i * 0.5 + 's" d="M' + (x + i * 10 - 10) + " " + y + ' q-6 -8 0 -16 q6 -8 0 -16" stroke="#B9A3EE" stroke-width="3" fill="none" stroke-linecap="round"/>'; }).join("") + "</g>"; }
  function kitten(id, x, y, s) { var c = "#F4A340"; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><path d="M22 -10 Q40 -14 34 -34" stroke="#E08A2E" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-16" rx="24" ry="16" fill="' + c + '"/><path d="M-24 -44 L-20 -62 L-10 -50Z M-2 -50 L4 -64 L10 -48Z" fill="' + c + '"/><circle cx="-10" cy="-40" r="16" fill="' + c + '"/><circle cx="-15" cy="-42" r="2.8" fill="#1E2A4A"/><circle cx="-4" cy="-42" r="2.8" fill="#1E2A4A"/><ellipse cx="-10" cy="-35" rx="2.4" ry="1.6" fill="#E5533D"/></g>'; }
  function friend(x, o) { var k = { shirt: "#2FB36B", hair: "#2B1B0E" }, p; for (p in (o || {})) k[p] = o[p]; return kid("fr", x, GY, 0.82, k); }
  function photo(id, x, y, inner, rot) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) rotate(" + (rot || 0) + 'deg)"><g class="pop"><rect x="-30" y="-36" width="60" height="70" rx="4" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/><rect x="-24" y="-30" width="48" height="46" fill="#CFEFFF"/>' + inner + "</g></g>"; }
  function baby() { return '<g transform="translate(0 12) scale(.5)"><ellipse cx="0" cy="-16" rx="20" ry="16" fill="#FFE58A"/><circle cx="0" cy="-44" r="18" fill="#F6C9A0"/><circle cx="-6" cy="-46" r="2.6" fill="#1E2A4A"/><circle cx="6" cy="-46" r="2.6" fill="#1E2A4A"/><path d="M-5 -37 q5 4 10 0" stroke="#1E2A4A" stroke-width="2.2" fill="none"/><path d="M-4 -62 q4 -6 8 0" stroke="#5A3A1E" stroke-width="3" fill="none"/></g>'; }

  // who speaks: t = Bolt, m = Mo, v = the box, a = Kim

  /* ---------- Level 6 people: Kim, Mia, Ben ---------- */
  var MIA = { girl: 1, shirt: "#7A4FD8", hair: "#2B1B0E" }, BEN = { shirt: "#2F6FD6", hair: "#2B1B0E", pants: "#3E5C99" };
  function mia(x, o, s) { var k = {}, p; for (p in MIA) k[p] = MIA[p]; for (p in (o || {})) k[p] = o[p]; return kid("mia", x, GY, s || 0.82, k); }
  function ben(x, o, s) { var k = {}, p; for (p in BEN) k[p] = BEN[p]; for (p in (o || {})) k[p] = o[p]; return kid("ben", x, GY, s || 0.82, k); }
  // wrap a picture so it moves (jump, dance, hop) without touching its own transform
  function moving(c, html, delay) { return '<g class="' + c + '"' + (delay ? ' style="animation-delay:' + delay + 's"' : "") + ">" + html + "</g>"; }

  /* ---------- little animals and things ---------- */
  function duck(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><ellipse cx="0" cy="-12" rx="20" ry="13" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><path d="M-20 -16 q-10 -6 -6 4Z" fill="#FFD84D"/><circle cx="12" cy="-30" r="10" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><circle cx="15" cy="-32" r="2.2" fill="#1E2A4A"/><path d="M21 -29 l10 2 -10 3Z" fill="#FF8A1F"/></g>'; }
  function drops(x, y) { var h = ""; [[-16, 0], [4, -10], [22, 4], [-4, 14]].forEach(function (p, i) { h += '<path class="rain6" style="animation-delay:-' + ((i * 0.37 + x * 0.013) % 1.1).toFixed(2) + 's" d="M' + (x + p[0]) + " " + (y + p[1]) + ' q-4 7 0 9 q4 -2 0 -9Z" fill="#4FA3E8"/>'; }); return h; }
  function frog(x, y, s, hat) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><ellipse cx="0" cy="-14" rx="22" ry="15" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><ellipse cx="-14" cy="-2" rx="9" ry="4" fill="#3FA867"/><ellipse cx="14" cy="-2" rx="9" ry="4" fill="#3FA867"/><circle cx="-10" cy="-30" r="8" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><circle cx="10" cy="-30" r="8" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><circle cx="-10" cy="-31" r="4" fill="#fff"/><circle cx="10" cy="-31" r="4" fill="#fff"/><circle cx="-9" cy="-31" r="2" fill="#1E2A4A"/><circle cx="11" cy="-31" r="2" fill="#1E2A4A"/><path d="M-8 -14 q8 6 16 0" stroke="#1E2A4A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    (hat ? '<g transform="translate(0 -40)"><ellipse cx="0" cy="0" rx="20" ry="5" fill="#E5533D"/><path d="M-11 0 q0 -20 11 -20 q11 0 11 20Z" fill="#E5533D"/><rect x="-11" y="-6" width="22" height="4" fill="#FFD84D"/></g>' : "") + "</g>"; }
  function kite(x, y, hx, hy) { return '<path d="M' + hx + " " + hy + " Q" + ((hx + x) / 2 + 20) + " " + ((hy + y) / 2) + " " + x + " " + (y + 26) + '" stroke="#5B6B86" stroke-width="2" fill="none"/><g class="wv"><path d="M' + x + " " + (y - 26) + " l20 24 -20 28 -20 -28Z" + '" fill="#FF8FB1" stroke="#C23A6B" stroke-width="3"/><path d="M' + x + " " + (y - 26) + " V" + (y + 26) + " M" + (x - 20) + " " + (y - 2) + " H" + (x + 20) + '" stroke="#C23A6B" stroke-width="2"/><path d="M' + x + " " + (y + 26) + " q-8 10 0 18 q8 8 0 16" + '" stroke="#FFB020" stroke-width="3" fill="none"/></g>'; }
  function apple(x, y) { return '<g transform="translate(' + x + " " + y + ')"><circle r="11" fill="#E5533D"/><path d="M0 -10 q2 -6 6 -6" stroke="#5B3A1E" stroke-width="2" fill="none"/><ellipse cx="6" cy="-13" rx="4" ry="2" fill="#4FBF7A"/></g>'; }
  function mud(x, y) { return '<g fill="#8A5A20"><circle cx="' + (x - 10) + '" cy="' + (y - 22) + '" r="5"/><circle cx="' + (x + 8) + '" cy="' + (y - 14) + '" r="6"/><circle cx="' + (x + 18) + '" cy="' + (y - 30) + '" r="4"/><circle cx="' + (x - 20) + '" cy="' + (y - 8) + '" r="3.5"/></g>'; }
  function school(x) { return '<g transform="translate(' + x + " " + GY + ')"><rect x="-44" y="-80" width="88" height="80" fill="#F7B6C8" stroke="#C23A6B" stroke-width="3"/><path d="M-52 -80 L0 -112 L52 -80Z" fill="#E5533D"/><rect x="-12" y="-36" width="24" height="36" fill="#A86F36"/><rect x="-36" y="-66" width="18" height="16" fill="#CFEFFF"/><rect x="18" y="-66" width="18" height="16" fill="#CFEFFF"/></g>'; }
  function bigCake(x) { return '<g transform="translate(' + x + " " + GY + ') scale(2.2)">' + '<rect x="-26" y="-6" width="52" height="6" rx="3" fill="#C9D7E8"/><rect x="-22" y="-34" width="44" height="28" rx="5" fill="#F7B6C8"/><rect x="-16" y="-52" width="32" height="18" rx="4" fill="#FFE0EA"/><path d="M-22 -26 q5 5 11 0 q5 5 11 0 q5 5 11 0 q5 5 11 0" stroke="#fff" stroke-width="3" fill="none"/><rect x="-2" y="-62" width="4" height="10" fill="#4FA3E8"/><path d="M0 -68 q3 3 0 6 q-3 -3 0 -6Z" fill="#FFB020"/></g>'; }
  // a mouse-sized pair of socks over Mo's feet (Mo at x, y, scale s); same = the socks match
  function sock(dx, c) { return '<path d="M' + (dx - 7) + ' -20 h12 v12 q0 4 4 4 h4 q6 0 6 6 v2 h-26Z" fill="' + c + '" stroke="#1E2A4A" stroke-width="2"/><rect x="' + (dx - 7) + '" y="-20" width="12" height="4" fill="#fff"/>'; }
  function moS(x, y, s, same) { return mo(x, y, s).replace(/<\/g><\/g><\/g>$/, '<g id="socks">' + sock(-16, "#E5533D") + sock(10, same ? "#E5533D" : "#2F6FD6") + "</g></g></g></g>"); }
  // a big pair of socks to hold up (cx, cy): match or not
  function sockPair(id, cx, cy, same, nomark) { var a = '<path d="M-12 -40 h20 v34 q0 6 6 6 h10 q10 0 10 10 v4 h-46Z" fill="#E5533D" stroke="#1E2A4A" stroke-width="3"/><rect x="-12" y="-40" width="20" height="8" fill="#fff"/>', b = a.replace("#E5533D", same ? "#E5533D" : "#2F6FD6"); return '<g id="' + id + '" transform="translate(' + cx + " " + cy + ')"><g class="pop"><g transform="translate(-30 0)">' + a + '</g><g transform="translate(24 0)">' + b + "</g>" + (nomark ? "" : same ? '<g transform="translate(0 -58)"><circle r="14" fill="#2FB36B"/><path d="M-7 0 l5 5 9 -10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>' : '<g transform="translate(0 -58)"><circle r="14" fill="#E5533D"/><path d="M-6 -6 l12 12 M6 -6 l-12 12" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>') + "</g></g>"; }

  /* ---------- Bolt's Match Machine: WHO screen + VERB screen, a lamp on top ---------- */
  var MMX = 236;
  function gear(id, x, y, r) { var h = '<g transform="translate(' + x + " " + y + ')"><g id="' + id + '" class="gear">'; for (var a = 0; a < 360; a += 45) h += '<rect x="-5" y="' + (-r - 7) + '" width="10" height="12" rx="2" fill="#8FA3C0" transform="rotate(' + a + ')"/>'; return h + '<circle r="' + r + '" fill="#AEB8C8" stroke="#5B6B86" stroke-width="3"/><circle r="' + (r / 3) + '" fill="#5B6B86"/></g></g>'; }
  function machine6() {
    var x = MMX;
    return '<g id="mm"><g id="mmb" class="mmb">' +
      '<rect x="' + (x - 96) + '" y="226" width="22" height="20" rx="5" fill="#5B6B86"/><rect x="' + (x + 74) + '" y="226" width="22" height="20" rx="5" fill="#5B6B86"/>' +
      gear("gr1", x - 120, 150, 16) + gear("gr2", x + 120, 196, 14) +
      '<path d="M' + x + ' 120 V98" stroke="#5B6B86" stroke-width="6"/>' +
      '<circle id="mglow" cx="' + x + '" cy="82" r="27" fill="#FFFFFF"/><circle id="mlamp" cx="' + x + '" cy="82" r="17" fill="#C9D2DE" stroke="#5B6B86" stroke-width="4"/>' +
      '<rect x="' + (x - 118) + '" y="118" width="236" height="112" rx="22" fill="#FFB020" stroke="#B36B00" stroke-width="5"/>' +
      '<text x="' + (x - 56) + '" y="140" text-anchor="middle" font-size="13" font-weight="900" fill="#6B3A00" style="font-family:Nunito,sans-serif">WHO</text>' +
      '<text x="' + (x + 56) + '" y="140" text-anchor="middle" font-size="13" font-weight="900" fill="#6B3A00" style="font-family:Nunito,sans-serif">VERB</text>' +
      '<rect id="mwr" x="' + (x - 110) + '" y="146" width="108" height="50" rx="10" fill="#1E2A4A" stroke="#6B3A00" stroke-width="4"/>' +
      '<rect id="mdr" x="' + (x + 2) + '" y="146" width="108" height="50" rx="10" fill="#1E2A4A" stroke="#6B3A00" stroke-width="4"/>' +
      '<text id="mwho" x="' + (x - 56) + '" y="179" text-anchor="middle" font-size="22" font-weight="600" fill="#7CF2A8" style="font-family:Fredoka,sans-serif"></text>' +
      '<text id="mdoes" x="' + (x + 56) + '" y="179" text-anchor="middle" font-size="22" font-weight="600" fill="#7CF2A8" style="font-family:Fredoka,sans-serif"></text>' +
      '<path id="mmouth" d="M' + (x - 22) + ' 208 q22 14 44 0" stroke="#6B3A00" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<g id="mspark"></g></g></g>';
  }
  // what the screens say; a long word gets a smaller font
  function scrSet(id, html) { var t = $(id); if (!t) return; t.innerHTML = html; var n = html.replace(/<[^>]+>/g, "").length; t.setAttribute("font-size", n > 9 ? 15 : n > 7 ? 18 : 22); }
  function mWho(h) { scrSet("mwho", h); }
  function mDoes(h) { scrSet("mdoes", h); }
  var SY = function (t) { return '<tspan fill="#FFD84D">' + t + "</tspan>"; };
  // the lamp: g = green (they match), r = red (they don't), nothing = off
  function lamp(c) {
    var l = $("mlamp"), gl = $("mglow"), m = $("mmouth"); if (!l) return;
    l.setAttribute("fill", c === "g" ? "#2FB36B" : c === "r" ? "#E5533D" : "#C9D2DE");
    if (gl) { gl.setAttribute("fill", c === "g" ? "#C8F5DA" : c === "r" ? "#FFD3CC" : "#FFFFFF"); gl.classList.remove("lpls"); if (c) { void gl.getBoundingClientRect(); gl.classList.add("lpls"); } }
    if (m) m.setAttribute("d", c === "r" ? "M" + (MMX - 22) + " 216 q22 -14 44 0" : "M" + (MMX - 22) + " 208 q22 14 44 0");
    var w = $("mwr"), d = $("mdr"); [w, d].forEach(function (e) { if (e) e.setAttribute("stroke", c === "g" ? "#2FB36B" : c === "r" ? "#E5533D" : "#6B3A00"); });
  }
  function gears(on) { cls("gr1", "spin", on !== false); cls("gr2", "spin", on !== false); }
  // green: lamp, ding, the gears turn and the machine bounces
  function matchYes() { lamp("g"); gears(true); cls("mmb", "mjoy", false); var b = $("mmb"); if (b) void b.getBoundingClientRect(); cls("mmb", "mjoy"); later(function () { cls("mmb", "mjoy", false); gears(false); }, 1300); }
  // red: lamp, sparks and a shake
  function matchNo() {
    lamp("r"); SFX.boing(); cls("mmb", "shake2", false); var b = $("mmb"); if (b) void b.getBoundingClientRect(); cls("mmb", "shake2");
    var sp = $("mspark"); if (sp) sp.innerHTML = [[-40, 70], [40, 70], [0, 52]].map(function (p, i) { return '<g transform="translate(' + (MMX + p[0]) + " " + p[1] + ')"><g class="pop" style="animation-delay:' + i * 0.08 + 's"><path d="M0 -12 L4 -3 L12 -2 L5 3 L7 12 L0 7 L-7 12 L-5 3 L-12 -2 L-4 -3Z" fill="#FFD84D" stroke="#E5533D" stroke-width="2"/></g></g>'; }).join("");
    later(function () { cls("mmb", "shake2", false); var s2 = $("mspark"); if (s2) s2.innerHTML = ""; }, 900);
  }
  // an "s" hops from one screen to the other (from = "d" verb screen or "w" who screen)
  function sHop(from) {
    var x0 = from === "d" ? MMX + 92 : MMX - 20, x1 = from === "d" ? MMX - 20 : MMX + 92;
    add('<g id="shop" class="mv" style="transform:translate(' + x0 + 'px,172px)"><g class="hopr"><circle r="15" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/><text y="7" text-anchor="middle" font-size="22" font-weight="900" fill="#6B4E00" style="font-family:Fredoka,sans-serif">s</text></g></g>');
    SFX.whoosh(); later(function () { moveTo("shop", (x0 + x1) / 2, 104, 0, 450); }, 80); later(function () { moveTo("shop", x1, 172, 0, 450); }, 540); later(function () { rm("shop"); SFX.pop(); }, 1050);
    return 1100;
  }

  /* ---------- the usual stage: Bolt, the machine, the picture window ---------- */
  function stage6(label, old, extra) { CUR = "t"; show(svg(BG + P0() + machine6() + win1("t", label || "TODAY", !!old) + (extra || ""))); }
  var MOX = 380, MOY = 318;
  function pic(html, bk) { var b = $("wbkt"); if (b) b.innerHTML = bk ? BK[bk]() : ""; wact(html); }

  // who speaks: t = Bolt, m = Mo, a = Kim
  function speakerEl(key) { var s = SPK[key]; if (s === "t") return $("prof"); if (s === "m") return $("mo"); if (s === "a") return $("kim"); return null; }

  /* ===================== Level 7: Mo's Magic Show (pronoun agreement). A theatre stage; feet on y = GY ===================== */
  GY = 306;
  var KS = 0.95, MOX7 = 146, HATX = 238;
  function star5(r, c, e) { var p = ""; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; p += (i ? "L" : "M") + (Math.cos(a) * q).toFixed(1) + " " + (Math.sin(a) * q).toFixed(1); } return '<path d="' + p + 'Z" fill="' + (c || "#FFD84D") + '" stroke="' + (e || "#C99A00") + '" stroke-width="2" stroke-linejoin="round"/>'; }
  // the theatre: wall, floor boards, side curtains and the red top with five star lamps
  function theatre() {
    var h = '<rect width="600" height="330" fill="#F4EDFF"/>', i;
    for (i = 0; i < 12; i++) h += '<g transform="translate(' + [70, 128, 196, 262, 330, 402, 470, 530, 96, 232, 368, 504][i] + " " + [120, 168, 112, 176, 118, 170, 110, 164, 232, 236, 228, 234][i] + ')">' + star5(6, "#E0D0FA", "#E0D0FA") + "</g>";
    h += '<rect y="262" width="600" height="68" fill="#D9A066"/><rect y="262" width="600" height="5" fill="#A86F36"/>';
    for (i = 0; i < 7; i++) h += '<path d="M' + (i * 100) + ' 267 L' + (i * 116 - 48) + ' 330" stroke="#C28A50" stroke-width="2.5"/>';
    return h;
  }
  function curtainFront() {
    var h = '<path d="M0 0 H34 Q22 90 30 180 Q36 240 22 296 H0Z" fill="#D8344A" stroke="#9E1F33" stroke-width="3"/><path d="M12 0 Q6 120 12 292" stroke="#9E1F33" stroke-width="2.5" fill="none"/><path d="M600 0 H566 Q578 90 570 180 Q564 240 578 296 H600Z" fill="#D8344A" stroke="#9E1F33" stroke-width="3"/><path d="M588 0 Q594 120 588 292" stroke="#9E1F33" stroke-width="2.5" fill="none"/>', i;
    h += '<rect width="600" height="16" fill="#D8344A"/>';
    for (i = 0; i < 10; i++) h += '<path d="M' + i * 60 + " 14 q30 32 60 0Z" + '" fill="#D8344A" stroke="#9E1F33" stroke-width="2.5"/>';
    h += '<g id="lamps">'; for (i = 0; i < 5; i++) h += '<g id="lp' + i + '" transform="translate(' + (210 + i * 60) + ' 13)">' + star5(9, "#F2A3AF", "#9E1F33") + "</g>";
    return h + "</g>";
  }
  // a big top hat standing on the floor, opening up: things pop out of it
  function magicHat(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g id="mhat"><ellipse cx="0" cy="-2" rx="24" ry="6" fill="#1E2A4A"/><path d="M-22 -4 L-27 -50 H27 L22 -4Z" fill="#2B3A66"/><path d="M-25.5 -38 L-26.5 -48 H26.5 L25.5 -38Z" fill="#7A4FD8"/><ellipse cx="0" cy="-51" rx="38" ry="9" fill="#2B3A66" stroke="#1E2A4A" stroke-width="2"/><ellipse cx="0" cy="-51" rx="25" ry="5" fill="#0F1730"/></g></g>'; }
  // Mo the magician: cape, top hat, wand
  function moM(x, y, s, nowand) {
    return mo(x, y, s).replace('<g class="mwig">', '<g class="mwig"><path d="M-14 -42 Q-46 -20 -38 -2 H38 Q46 -20 14 -42Z" fill="#7A4FD8" stroke="#5A35A8" stroke-width="2.5"/>')
      .replace(/<\/g><\/g><\/g>$/, '<path d="M-10 -40 L0 -35 L10 -40 L10 -29 L0 -34 L-10 -29Z" fill="#E5533D"/><g transform="rotate(-6 0 -82)"><path d="M-17 -84 L-19 -116 H19 L17 -84Z" fill="#2B3A66"/><path d="M-17.4 -90 L-18 -98 H18 L17.4 -90Z" fill="#FFD84D"/><rect x="-29" y="-87" width="58" height="7" rx="3.5" fill="#2B3A66"/></g>' +
        (nowand ? "" : '<g id="wand"><path d="M22 -30 L46 -62" stroke="#1E2A4A" stroke-width="5" stroke-linecap="round"/><path d="M41 -55 L46 -62" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g transform="translate(49 -66)">' + star5(9) + '</g><circle cx="22" cy="-30" r="6" fill="#AEB8C8"/></g>') + "</g></g></g>");
  }
  // the whole stage: act = who is on, o.closed = the curtain is still shut, o.nowand
  function stage7(act, o) {
    o = o || {};
    show(svg(theatre() + magicHat(HATX, GY + 4, 0.92) + '<g id="act">' + (act || "") + "</g>" +
      (o.closed ? '<g id="cl" class="mv" style="transform:translate(0px,0px)"><g><rect x="20" y="10" width="282" height="312" fill="#D8344A"/><path d="M70 10 V322 M130 10 V322 M190 10 V322 M250 10 V322" stroke="#9E1F33" stroke-width="4"/></g></g><g id="cr" class="mv" style="transform:translate(0px,0px)"><g><rect x="300" y="10" width="282" height="312" fill="#D8344A"/><path d="M350 10 V322 M410 10 V322 M470 10 V322 M530 10 V322" stroke="#9E1F33" stroke-width="4"/></g></g>' : "") +
      curtainFront() + prof(66, 318, 0.56) + moM(MOX7, 318, 0.86, o.nowand) + '<g id="fx"></g>'));
  }
  function act(html) { var a = $("act"); if (a) a.innerHTML = html; }
  function actAdd(html) { var a = $("act"), g = document.createElementNS(NS, "g"); if (!a) return; g.innerHTML = html; while (g.firstChild) a.appendChild(g.firstChild); }
  function hop(id, on) { var e = $(id); if (e && e.firstChild) e.firstChild.classList.toggle("hopr", on !== false); }

  /* ---------- things that belong to somebody, centred at 0,0 ---------- */
  var THING = {
    kite: '<path d="M0 -26 l20 24 -20 28 -20 -28Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="3"/><path d="M0 -26 V26 M-20 -2 H20" stroke="#C23A6B" stroke-width="2"/><path d="M0 26 q-8 8 0 15 q7 7 0 14" stroke="#FFB020" stroke-width="3" fill="none"/>',
    ball: '<circle r="15" fill="#E5533D" stroke="#9A2A1A" stroke-width="2.5"/><path d="M-15 0 h30" stroke="#fff" stroke-width="4"/>',
    balloon: '<path d="M0 20 q-6 14 0 26" stroke="#5B6B86" stroke-width="2.5" fill="none"/><ellipse rx="17" ry="20" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/><path d="M-4 20 h8 l-4 -5Z" fill="#2F6FD6"/><ellipse cx="-6" cy="-7" rx="4" ry="6" fill="#CFEFFF"/>',
    apple: '<circle r="13" fill="#E5533D" stroke="#9A2A1A" stroke-width="2"/><path d="M0 -12 q2 -7 7 -7" stroke="#5B3A1E" stroke-width="3" fill="none"/><ellipse cx="8" cy="-14" rx="5" ry="2.6" fill="#4FBF7A"/>',
    bone: '<g fill="#FFFDF5" stroke="#8A6A3A" stroke-width="2.5"><circle cx="-17" cy="-6" r="7"/><circle cx="-17" cy="6" r="7"/><circle cx="17" cy="-6" r="7"/><circle cx="17" cy="6" r="7"/></g><rect x="-17" y="-5" width="34" height="10" fill="#FFFDF5"/><path d="M-11 -6 h22 M-11 6 h22" stroke="#8A6A3A" stroke-width="2.5"/>',
    drum: '<path d="M-24 -12 V12 Q0 26 24 12 V-12Z" fill="#E5533D" stroke="#9A2A1A" stroke-width="2.5"/><path d="M-24 -10 L-12 17 L0 -4 L12 17 L24 -10" stroke="#FFD84D" stroke-width="3" fill="none"/><ellipse cy="-12" rx="24" ry="8" fill="#FFF6DC" stroke="#9A2A1A" stroke-width="2.5"/>',
    hat: '<ellipse cy="9" rx="24" ry="6" fill="#2FB36B" stroke="#16733F" stroke-width="2"/><path d="M-14 9 q0 -24 14 -24 q14 0 14 24Z" fill="#2FB36B" stroke="#16733F" stroke-width="2"/><rect x="-13.5" y="1" width="27" height="6" fill="#FFD84D"/>',
    crown: '<path d="M-18 11 L-21 -11 L-9 -1 L0 -16 L9 -1 L21 -11 L18 11Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5" stroke-linejoin="round"/><circle cy="5" r="3.5" fill="#E5533D"/>',
    bowl: '<path d="M-24 -6 H24 L18 13 H-18Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/><path d="M-20 -6 q20 -16 40 0Z" fill="#B5763A"/>',
    bow: '<path d="M0 0 L-18 -11 V11Z M0 0 L18 -11 V11Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2.5" stroke-linejoin="round"/><circle r="5" fill="#C23A6B"/>'
  };
  function thing(id, k, x, y, s, still) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g class="' + (still ? "" : "fl") + '">' + THING[k] + "</g></g>"; }
  // a thing flies home to its owner and stays still there
  function home(id, x, y, s, ms) { var e = $(id); if (!e) return; moveTo(id, x, y, s || 1, ms || 700); SFX.whoosh(); later(function () { var f = $(id); if (f && f.firstChild) f.firstChild.classList.remove("fl"); SFX.pop(); }, ms || 700); }

  /* ---------- magic ---------- */
  function fx(html) { var a = $("fx"), g = document.createElementNS(NS, "g"); if (!a) return; g.innerHTML = html; var k = g.firstChild; a.appendChild(k); later(function () { if (k.parentNode) k.parentNode.removeChild(k); }, 1100); }
  var MC = ["#FFD84D", "#FF8FB1", "#7A4FD8", "#4FA3E8", "#2FB36B"];
  // a burst of little stars
  function sparkle(x, y, big) { var h = '<g transform="translate(' + x + " " + y + ')">'; for (var i = 0; i < 10; i++) h += '<g transform="rotate(' + i * 36 + ')"><g class="spk7' + (big ? " bg7" : "") + '" style="animation-delay:' + (i % 3) * 0.06 + 's">' + star5(i % 2 ? 6 : 8, MC[i % 5], MC[i % 5]) + "</g></g>"; fx(h + "</g>"); }
  function puff(x, y) { var h = '<g transform="translate(' + x + " " + y + ')">'; [[0, 0, 17], [-17, 5, 13], [17, 5, 13], [-9, -9, 12], [10, -10, 12]].forEach(function (p) { h += '<circle class="puf7" cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#E4D6FF" stroke="#B9A3EE" stroke-width="2"/>'; }); fx(h + "</g>"); sparkle(x, y); }
  function wave7() { cls("wand", "wnd7", false); var w = $("wand"); if (w) void w.getBoundingClientRect(); cls("wand", "wnd7"); }
  // a star shoots from the wand to (x, y)
  var ZN = 0;
  function zap(x, y, then) { var id = "zp" + (++ZN); wave7(); SFX.whoosh(); add('<g id="' + id + '" class="mv" style="transform:translate(' + (MOX7 + 44) + 'px,256px)"><g class="spin7">' + star5(12) + "</g></g>"); moveTo(id, x, y, 0, 420); later(function () { rm(id); puff(x, y); SFX.chime(); if (then) then(); }, 440); }
  // the frog jumps out of the hat with the hat on: a spell went wrong
  function frogGag() {
    var m = $("mhat"); if (!m) return; m.style.visibility = "hidden"; SFX.boing(); puff(HATX, GY - 40); rm("gag");
    add('<g id="gag" class="mv" style="transform:translate(' + HATX + "px," + (GY + 2) + 'px)"><g class="hopr">' + frog(0, 0, 1.15) + '<g transform="translate(0 -40) scale(.62)"><path d="M-22 0 L-26 -44 H26 L22 0Z" fill="#2B3A66"/><path d="M-22.5 -8 L-23.5 -18 H23.5 L22.5 -8Z" fill="#7A4FD8"/><rect x="-38" y="-4" width="76" height="9" rx="4.5" fill="#2B3A66"/></g></g></g>');
    later(function () { moveTo("gag", HATX + 46, GY + 2, 0, 500); SFX.boing(); }, 500);
    later(function () { moveTo("gag", HATX, GY + 2, 0, 500); SFX.boing(); }, 2300);
    later(function () { rm("gag"); var q = $("mhat"); if (q) q.style.visibility = ""; SFX.pop(); }, 2900);
  }
  function lampsOn(n) { for (var i = 0; i < 5; i++) { var l = $("lp" + i); if (l) l.innerHTML = i < n ? star5(12) : star5(9, "#F2A3AF", "#9E1F33"); } }
  function fireworks() { [[300, 120], [420, 170], [220, 160], [500, 130], [350, 200]].forEach(function (p, i) { later(function () { sparkle(p[0], p[1], true); SFX.pop(); SFX.chime(); }, i * 420); }); }
  function confetti7() { var h = '<g>'; for (var i = 0; i < 44; i++) h += '<rect class="cnf7" style="animation-delay:' + ((i * 0.37) % 1.6).toFixed(2) + 's" x="' + (40 + (i * 53) % 520) + '" y="-14" width="7" height="10" rx="2" fill="' + MC[i % 5] + '"/>'; add('<g id="cnf">' + h + "</g></g>"); later(function () { rm("cnf"); }, 4600); }
  SFX.achoo = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.7), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.setValueAtTime(2600, t); f.frequency.exponentialRampToValueAtTime(400, t + 0.6); n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.01, 1, 0.6); n.start(t); };
  SFX.cheer = function () { for (var i = 0; i < 12; i++) later(SFX.clap, i * 130 + (i % 3) * 30); };
  var pic9 = (function () {
  var F = "font-family:Fredoka,sans-serif";
  function back6(it) {
    var bg = it.bg || "park", h = "";
    if (bg === "room") h = '<rect x="-100" y="-112" width="200" height="134" fill="#FFE9D6"/><rect x="-100" y="0" width="200" height="24" fill="#D9A066"/><rect x="-86" y="-88" width="36" height="32" fill="#CFEFFF" stroke="#fff" stroke-width="4"/>';
    else if (bg === "pool") h = '<rect x="-100" y="-112" width="200" height="134" fill="#DCEFFF"/><circle cx="72" cy="-86" r="12" fill="#FFD84D"/>';
    else h = '<rect x="-100" y="-112" width="200" height="134" fill="' + (it.prop === "rain" ? "#C3D3E6" : "#CFEFFF") + '"/>' + (it.prop === "rain" ? '<ellipse cx="-30" cy="-98" rx="40" ry="13" fill="#8A97AD"/><ellipse cx="36" cy="-98" rx="44" ry="14" fill="#8A97AD"/>' : '<circle cx="76" cy="-90" r="11" fill="#FFD84D"/>') + '<path d="M-100 -4 Q-40 -16 20 -5 T100 -8 V24 H-100Z" fill="#8FD07A"/>';
    if (it.prop === "school") h += gAt(60, 2, 0.95, school6());
    if (it.prop === "slide") h += gAt(52, 2, 1, slide6());
    return h;
  }
  function mud6() { return '<g fill="#7A4A1A"><circle cx="-16" cy="-24" r="6"/><circle cx="2" cy="-18" r="7"/><circle cx="12" cy="-29" r="5"/><circle cx="30" cy="-38" r="4.5"/><circle cx="18" cy="-5" r="4"/></g>'; }
  function star5(r, c, e) { var p = ""; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; p += (i ? "L" : "M") + (Math.cos(a) * q).toFixed(1) + " " + (Math.sin(a) * q).toFixed(1); } return '<path d="' + p + 'Z" fill="' + (c || "#FFD84D") + '" stroke="' + (e || "#C99A00") + '" stroke-width="2" stroke-linejoin="round"/>'; }
  function frog(x, y, s, hat) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><ellipse cx="0" cy="-14" rx="22" ry="15" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><ellipse cx="-14" cy="-2" rx="9" ry="4" fill="#3FA867"/><ellipse cx="14" cy="-2" rx="9" ry="4" fill="#3FA867"/><circle cx="-10" cy="-30" r="8" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><circle cx="10" cy="-30" r="8" fill="#4FBF7A" stroke="#2E8B57" stroke-width="2.5"/><circle cx="-10" cy="-31" r="4" fill="#fff"/><circle cx="10" cy="-31" r="4" fill="#fff"/><circle cx="-9" cy="-31" r="2" fill="#1E2A4A"/><circle cx="11" cy="-31" r="2" fill="#1E2A4A"/><path d="M-8 -14 q8 6 16 0" stroke="#1E2A4A" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    (hat ? '<g transform="translate(0 -40)"><ellipse cx="0" cy="0" rx="20" ry="5" fill="#E5533D"/><path d="M-11 0 q0 -20 11 -20 q11 0 11 20Z" fill="#E5533D"/><rect x="-11" y="-6" width="22" height="4" fill="#FFD84D"/></g>' : "") + "</g>"; }
  /* ===================== Level 6 pictures ===================== */
  var MIA = { girl: 1, shirt: "#7A4FD8", hair: "#2B1B0E" }, BEN = { shirt: "#2F6FD6", hair: "#2B1B0E", pants: "#3E5C99" };
  var KID6 = { Kim: KIM, Mia: MIA, Ben: BEN };
  function gAt(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + h + "</g>"; }
  function txt(x, y, fs, col, t, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" font-size="' + fs + '" font-weight="700" fill="' + col + '" ' + F + ">" + t + "</text>"; }
  function sleepCat() { return '<ellipse cx="0" cy="-13" rx="27" ry="14" fill="#F4A340"/><path d="M24 -10 Q34 4 4 -1" stroke="#E08A2E" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-32 -22 L-30 -38 L-20 -30Z M-14 -31 L-6 -39 L-5 -24Z" fill="#E08A2E"/><circle cx="-19" cy="-18" r="14" fill="#F9B75E"/><path d="M-28 -18 q3 3 6 0 M-17 -18 q3 3 6 0" stroke="#1E2A4A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-20 -13 l-2 3 h4Z" fill="#E5533D"/>'; }
  function apple6() { return '<circle cy="-12" r="12" fill="#E5533D"/><path d="M0 -22 q2 -7 6 -7" stroke="#5B3A1E" stroke-width="2.5" fill="none"/><ellipse cx="7" cy="-26" rx="5" ry="2.5" fill="#4FBF7A"/>'; }
  function cake6() { return '<rect x="-34" y="-5" width="68" height="6" rx="3" fill="#8FA3C0"/><rect x="-30" y="-36" width="60" height="31" rx="5" fill="#F7B6C8"/><rect x="-21" y="-62" width="42" height="26" rx="5" fill="#FF8FB1"/><path d="M-30 -27 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0" stroke="#fff" stroke-width="4" fill="none"/><rect x="-2.5" y="-76" width="5" height="14" fill="#4FA3E8"/><path d="M0 -86 q5 6 0 10 q-5 -4 0 -10Z" fill="#FFB020"/>'; }
  function kite6(hx, hy, x, y, c, d) { return '<path d="M' + hx + " " + hy + " Q" + (hx + 16) + " " + ((hy + y) / 2 + 14) + " " + x + " " + (y + 20) + '" stroke="#5B6B86" stroke-width="1.8" fill="none"/><path d="M' + x + " " + (y - 20) + " l16 18 -16 22 -16 -22Z" + '" fill="' + (c || "#E5533D") + '" stroke="' + (d || "#A32A18") + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M' + x + " " + (y - 20) + " v40 M" + (x - 16) + " " + (y - 2) + ' h32" stroke="' + (d || "#A32A18") + '" stroke-width="1.8"/>'; }
  function school6() { return '<rect x="-30" y="-52" width="60" height="52" fill="#FFE7B0" stroke="#C97A00" stroke-width="2.5"/><path d="M-37 -50 L0 -78 L37 -50Z" fill="#E5533D" stroke="#A32A18" stroke-width="2.5" stroke-linejoin="round"/><rect x="-8" y="-22" width="16" height="22" fill="#A86F36"/><rect x="-24" y="-42" width="12" height="11" fill="#CFEFFF"/><rect x="12" y="-42" width="12" height="11" fill="#CFEFFF"/>' + txt(0, -54, 9, "#fff", "SCHOOL"); }
  function slide6() { return '<path d="M-18 0 V-58 M-4 0 V-58" stroke="#5B6B86" stroke-width="4"/><path d="M-18 -14 h14 M-18 -28 h14 M-18 -42 h14" stroke="#5B6B86" stroke-width="3"/><path d="M-6 -58 Q14 -50 22 -22 Q26 -6 42 -5" stroke="#FFB020" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="-22" y="-62" width="22" height="7" rx="3" fill="#E5533D"/>'; }
  function hat6() { return '<ellipse cx="0" cy="0" rx="20" ry="5" fill="#7A4FD8"/><path d="M-12 0 q0 -20 12 -20 q12 0 12 20Z" fill="#7A4FD8"/><rect x="-12" y="-7" width="24" height="4" fill="#FFD84D"/>'; }
  function bub6(x, y, t) { return '<g class="pop"><path d="M' + (x - 6) + " " + (y + 9) + " l5 13 7 -13Z" + '" fill="#fff" stroke="#1E2A4A" stroke-width="2.5" stroke-linejoin="round"/><rect x="' + (x - 22) + '" y="' + (y - 14) + '" width="44" height="25" rx="11" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><rect x="' + (x - 4.5) + '" y="' + (y + 6) + '" width="8.5" height="3.4" fill="#fff"/>' + txt(x, y + 5, 16, "#1E2A4A", t) + "</g>"; }
  function mud6() { return '<g fill="#7A4A1A"><circle cx="-16" cy="-24" r="6"/><circle cx="2" cy="-18" r="7"/><circle cx="12" cy="-29" r="5"/><circle cx="30" cy="-38" r="4.5"/><circle cx="18" cy="-5" r="4"/></g>'; }
  // who is in the picture: [{k, n}] one entry for every person or animal
  function crowd(it) { var out = []; it.who.split("+").forEach(function (p) { var a = p.split(":"), n = +(a[1] || 1); for (var i = 0; i < n; i++) out.push(a[0]); }); return out; }
  var ACT6 = { jump: "jump6v", dance: "dnc", hop: "jump6v", run: "run6v", walk: "walk6v", bob: "walk6v" };
  function animal6(k, it, i) {
    if (k === "dog") return gAt(0, 0, it.who === "dog:3" ? 0.61 : 0.72, dog("an" + i, 0, 0, 1) + (it.act === "mud" ? mud6() : ""));
    if (k === "cat") return it.act === "sleep" ? sleepCat() : gAt(0, 0, 0.9, kitten("an" + i, 0, 0, 1));
    if (k === "bird") return gAt(0, -14, 1.15, bird("an" + i, 0, 0)) + '<path d="M-3 -2 v3 M4 -2 v3" stroke="#FFB020" stroke-width="3"/>';
    if (k === "frog") return frog(0, 0, 1, false) + (it.act === "hat" ? gAt(0, -37, 0.95, hat6()) : "");
    if (k === "duck") return duck(0, 0, 1);
    if (k === "apple") return apple6();
    if (THING[k]) return gAt(0, -26, 1.4, THING[k]);
    if (k === "cake") return gAt(0, 0, 1.25, cake6());
    return "";
  }
  var KID6 = { Kim: KIM, Mia: MIA, Ben: BEN };
  var THING = {
    kite: '<path d="M0 -26 l20 24 -20 28 -20 -28Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="3"/><path d="M0 -26 V26 M-20 -2 H20" stroke="#C23A6B" stroke-width="2"/><path d="M0 26 q-8 8 0 15 q7 7 0 14" stroke="#FFB020" stroke-width="3" fill="none"/>',
    ball: '<circle r="15" fill="#E5533D" stroke="#9A2A1A" stroke-width="2.5"/><path d="M-15 0 h30" stroke="#fff" stroke-width="4"/>',
    balloon: '<path d="M0 20 q-6 14 0 26" stroke="#5B6B86" stroke-width="2.5" fill="none"/><ellipse rx="17" ry="20" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/><path d="M-4 20 h8 l-4 -5Z" fill="#2F6FD6"/><ellipse cx="-6" cy="-7" rx="4" ry="6" fill="#CFEFFF"/>',
    apple: '<circle r="13" fill="#E5533D" stroke="#9A2A1A" stroke-width="2"/><path d="M0 -12 q2 -7 7 -7" stroke="#5B3A1E" stroke-width="3" fill="none"/><ellipse cx="8" cy="-14" rx="5" ry="2.6" fill="#4FBF7A"/>',
    bone: '<g fill="#FFFDF5" stroke="#8A6A3A" stroke-width="2.5"><circle cx="-17" cy="-6" r="7"/><circle cx="-17" cy="6" r="7"/><circle cx="17" cy="-6" r="7"/><circle cx="17" cy="6" r="7"/></g><rect x="-17" y="-5" width="34" height="10" fill="#FFFDF5"/><path d="M-11 -6 h22 M-11 6 h22" stroke="#8A6A3A" stroke-width="2.5"/>',
    drum: '<path d="M-24 -12 V12 Q0 26 24 12 V-12Z" fill="#E5533D" stroke="#9A2A1A" stroke-width="2.5"/><path d="M-24 -10 L-12 17 L0 -4 L12 17 L24 -10" stroke="#FFD84D" stroke-width="3" fill="none"/><ellipse cy="-12" rx="24" ry="8" fill="#FFF6DC" stroke="#9A2A1A" stroke-width="2.5"/>',
    hat: '<ellipse cy="9" rx="24" ry="6" fill="#2FB36B" stroke="#16733F" stroke-width="2"/><path d="M-14 9 q0 -24 14 -24 q14 0 14 24Z" fill="#2FB36B" stroke="#16733F" stroke-width="2"/><rect x="-13.5" y="1" width="27" height="6" fill="#FFD84D"/>',
    crown: '<path d="M-18 11 L-21 -11 L-9 -1 L0 -16 L9 -1 L21 -11 L18 11Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5" stroke-linejoin="round"/><circle cy="5" r="3.5" fill="#E5533D"/>',
    bowl: '<path d="M-24 -6 H24 L18 13 H-18Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/><path d="M-20 -6 q20 -16 40 0Z" fill="#B5763A"/>',
    bow: '<path d="M0 0 L-18 -11 V11Z M0 0 L18 -11 V11Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2.5" stroke-linejoin="round"/><circle r="5" fill="#C23A6B"/>'
  };
  function sleepCat() { return '<ellipse cx="0" cy="-13" rx="27" ry="14" fill="#F4A340"/><path d="M24 -10 Q34 4 4 -1" stroke="#E08A2E" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-32 -22 L-30 -38 L-20 -30Z M-14 -31 L-6 -39 L-5 -24Z" fill="#E08A2E"/><circle cx="-19" cy="-18" r="14" fill="#F9B75E"/><path d="M-28 -18 q3 3 6 0 M-17 -18 q3 3 6 0" stroke="#1E2A4A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-20 -13 l-2 3 h4Z" fill="#E5533D"/>'; }
  function gAt(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + h + "</g>"; }
  function kid(id, x, y, s, o) {
    o = o || {};
    var skin = o.skin || "#F6C9A0", shirt = o.shirt || "#FF7A9A", pants = o.pants || "#3E5C99", hair = o.hair || "#5A3A1E";
    function leg(cls, dx) { return '<g transform="translate(' + dx + ' -34)"><g class="' + cls + '"><rect x="-5" y="0" width="11" height="32" rx="5" fill="' + (o.girl ? skin : pants) + '"/><ellipse cx="4" cy="32" rx="10" ry="5" fill="#1E2A4A"/></g></g>'; }
    var body = o.girl ? '<path d="M-14 -74 H14 L24 -30 H-24Z" fill="' + shirt + '"/>' : '<rect x="-15" y="-74" width="30" height="30" rx="8" fill="' + shirt + '"/><rect x="-15" y="-48" width="30" height="16" rx="5" fill="' + pants + '"/>';
    var hairD = o.girl ? '<path d="M-19 -92 Q-20 -114 0 -114 Q20 -114 19 -92 Q8 -104 -19 -92Z" fill="' + hair + '"/><circle cx="-21" cy="-100" r="9" fill="' + hair + '"/><path d="M-24 -98 Q-34 -86 -28 -74" stroke="' + hair + '" stroke-width="8" fill="none" stroke-linecap="round"/>'
      : '<path d="M-19 -92 Q-20 -116 2 -114 Q22 -112 19 -94 Q6 -104 -19 -92Z" fill="' + hair + '"/>';
    return '<g id="' + id + '" class="kid" style="transform:translate(' + x + 'px,' + y + 'px) scale(' + s + ')"><g class="kbody">' + leg("lega", -8) + leg("legb", 4) +
      '<g class="arma"><rect x="-25" y="-72" width="9" height="30" rx="4.5" fill="' + skin + '" transform="rotate(14 -20 -72)"/></g><g class="armb"><rect x="16" y="-72" width="9" height="30" rx="4.5" fill="' + skin + '" transform="rotate(-14 20 -72)"/></g>' + body +
      '<circle cx="0" cy="-94" r="19" fill="' + skin + '"/>' + hairD + (o.sleep ? '<path d="M-10 -94 q4 3 8 0 M3 -94 q4 3 8 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '<circle cx="-6" cy="-94" r="2.6" fill="#1E2A4A"/><circle cx="7" cy="-94" r="2.6" fill="#1E2A4A"/>') +
      (o.sad ? '<path d="M-6 -82 q6 -5 12 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-9 -90 q-3 6 0 8 q3 -2 0 -8Z" fill="#4FA3E8"/>' : o.eat ? '<ellipse cx="1" cy="-83" rx="5" ry="4" fill="#5A1530"/>' : '<path d="M-6 -85 q6 5 12 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>') +
      (o.apple ? '<g transform="translate(16 -84)"><circle r="9" fill="#E5533D"/><path d="M0 -8 q2 -6 6 -6" stroke="#5B3A1E" stroke-width="2" fill="none"/></g>' : "") +
      (o.book ? '<rect x="12" y="-66" width="26" height="20" rx="3" fill="#2F6FD6"/><path d="M25 -66 V-46" stroke="#fff" stroke-width="2"/>' : "") +
      (o.tag ? '<g transform="translate(0 -136)"><rect x="-' + (o.tag.length * 8 + 14) + '" y="-18" width="' + (o.tag.length * 16 + 28) + '" height="34" rx="12" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><text x="0" y="8" text-anchor="middle" font-size="22" font-weight="800" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + o.tag + "</text></g>" : "") + "</g></g>";
  }
  function bird(id, x, y) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + 'px,' + y + 'px)"><g class="flapw"><ellipse cx="0" cy="0" rx="16" ry="11" fill="#4FA3E8"/><circle cx="12" cy="-9" r="8" fill="#4FA3E8"/><circle cx="15" cy="-11" r="2" fill="#1E2A4A"/><path d="M20 -10 l8 2 -8 3Z" fill="#FFB020"/><path class="wingv" d="M-6 -4 Q-2 -22 10 -6Z" fill="#2F7FC8"/></g></g>'; }
  function kite6(hx, hy, x, y, c, d) { return '<path d="M' + hx + " " + hy + " Q" + (hx + 16) + " " + ((hy + y) / 2 + 14) + " " + x + " " + (y + 20) + '" stroke="#5B6B86" stroke-width="1.8" fill="none"/><path d="M' + x + " " + (y - 20) + " l16 18 -16 22 -16 -22Z" + '" fill="' + (c || "#E5533D") + '" stroke="' + (d || "#A32A18") + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M' + x + " " + (y - 20) + " v40 M" + (x - 16) + " " + (y - 2) + ' h32" stroke="' + (d || "#A32A18") + '" stroke-width="1.8"/>'; }
  function mo(x, y, s) {
    return '<g id="mo" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="pop"><g class="mwig">' +
      '<path d="M22 -14 Q52 -10 46 -40" stroke="#FF8FB1" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-12" cy="-3" rx="10" ry="5" fill="#FF8FB1"/><ellipse cx="12" cy="-3" rx="10" ry="5" fill="#FF8FB1"/>' +
      '<ellipse cx="0" cy="-26" rx="26" ry="24" fill="#AEB8C8"/><ellipse cx="0" cy="-22" rx="15" ry="14" fill="#E8ECF2"/>' +
      '<circle cx="-26" cy="-84" r="18" fill="#AEB8C8"/><circle cx="26" cy="-84" r="18" fill="#AEB8C8"/><circle cx="-26" cy="-84" r="11" fill="#FFB3C8"/><circle cx="26" cy="-84" r="11" fill="#FFB3C8"/>' +
      '<circle cx="0" cy="-62" r="24" fill="#AEB8C8"/>' +
      '<g class="blink"><circle cx="-9" cy="-66" r="4.5" fill="#1E2A4A"/><circle cx="9" cy="-66" r="4.5" fill="#1E2A4A"/></g>' +
      '<circle cx="0" cy="-55" r="5" fill="#FF6F9A"/><path d="M-6 -55 l-18 -3 M-6 -53 l-18 3 M6 -55 l18 -3 M6 -53 l18 3" stroke="#5B6B86" stroke-width="1.6"/>' +
      '<rect class="tmouth" x="-6" y="-48" width="12" height="5" rx="2.5" fill="#5A1530"/>' +
      "</g></g></g>";
  }
  function txt(x, y, fs, col, t, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" font-size="' + fs + '" font-weight="700" fill="' + col + '" ' + F + ">" + t + "</text>"; }
  function cake6() { return '<rect x="-34" y="-5" width="68" height="6" rx="3" fill="#8FA3C0"/><rect x="-30" y="-36" width="60" height="31" rx="5" fill="#F7B6C8"/><rect x="-21" y="-62" width="42" height="26" rx="5" fill="#FF8FB1"/><path d="M-30 -27 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0" stroke="#fff" stroke-width="4" fill="none"/><rect x="-2.5" y="-76" width="5" height="14" fill="#4FA3E8"/><path d="M0 -86 q5 6 0 10 q-5 -4 0 -10Z" fill="#FFB020"/>'; }
  function dog(id, x, y, s) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g class="wag2v"><path d="M-30 -30 q-16 -10 -12 -26" stroke="#C98A4B" stroke-width="7" fill="none" stroke-linecap="round"/></g><rect x="-26" y="-20" width="8" height="20" rx="4" fill="#B5763A"/><rect x="14" y="-20" width="8" height="20" rx="4" fill="#B5763A"/><ellipse cx="-2" cy="-28" rx="32" ry="16" fill="#C98A4B"/><circle cx="28" cy="-46" r="16" fill="#C98A4B"/><ellipse cx="18" cy="-48" rx="7" ry="12" fill="#8A5A20" transform="rotate(20 18 -48)"/><circle cx="32" cy="-50" r="3" fill="#1E2A4A"/><circle cx="43" cy="-42" r="4" fill="#1E2A4A"/><path d="M30 -36 q5 4 10 0" stroke="#1E2A4A" stroke-width="2" fill="none"/></g>'; }
  function duck(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><ellipse cx="0" cy="-12" rx="20" ry="13" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><path d="M-20 -16 q-10 -6 -6 4Z" fill="#FFD84D"/><circle cx="12" cy="-30" r="10" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><circle cx="15" cy="-32" r="2.2" fill="#1E2A4A"/><path d="M21 -29 l10 2 -10 3Z" fill="#FF8A1F"/></g>'; }
  function kitten(id, x, y, s) { var c = "#F4A340"; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><path d="M22 -10 Q40 -14 34 -34" stroke="#E08A2E" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-16" rx="24" ry="16" fill="' + c + '"/><path d="M-24 -44 L-20 -62 L-10 -50Z M-2 -50 L4 -64 L10 -48Z" fill="' + c + '"/><circle cx="-10" cy="-40" r="16" fill="' + c + '"/><circle cx="-15" cy="-42" r="2.8" fill="#1E2A4A"/><circle cx="-4" cy="-42" r="2.8" fill="#1E2A4A"/><ellipse cx="-10" cy="-35" rx="2.4" ry="1.6" fill="#E5533D"/></g>'; }
  function apple6() { return '<circle cy="-12" r="12" fill="#E5533D"/><path d="M0 -22 q2 -7 6 -7" stroke="#5B3A1E" stroke-width="2.5" fill="none"/><ellipse cx="7" cy="-26" rx="5" ry="2.5" fill="#4FBF7A"/>'; }
  function hat6() { return '<ellipse cx="0" cy="0" rx="20" ry="5" fill="#7A4FD8"/><path d="M-12 0 q0 -20 12 -20 q12 0 12 20Z" fill="#7A4FD8"/><rect x="-12" y="-7" width="24" height="4" fill="#FFD84D"/>'; }
  function bub6(x, y, t) { return '<g class="pop"><path d="M' + (x - 6) + " " + (y + 9) + " l5 13 7 -13Z" + '" fill="#fff" stroke="#1E2A4A" stroke-width="2.5" stroke-linejoin="round"/><rect x="' + (x - 22) + '" y="' + (y - 14) + '" width="44" height="25" rx="11" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><rect x="' + (x - 4.5) + '" y="' + (y + 6) + '" width="8.5" height="3.4" fill="#fff"/>' + txt(x, y + 5, 16, "#1E2A4A", t) + "</g>"; }
  function school6() { return '<rect x="-30" y="-52" width="60" height="52" fill="#FFE7B0" stroke="#C97A00" stroke-width="2.5"/><path d="M-37 -50 L0 -78 L37 -50Z" fill="#E5533D" stroke="#A32A18" stroke-width="2.5" stroke-linejoin="round"/><rect x="-8" y="-22" width="16" height="22" fill="#A86F36"/><rect x="-24" y="-42" width="12" height="11" fill="#CFEFFF"/><rect x="12" y="-42" width="12" height="11" fill="#CFEFFF"/>' + txt(0, -54, 9, "#fff", "SCHOOL"); }
  function crowd(it) { var out = []; it.who.split("+").forEach(function (p) { var a = p.split(":"), n = +(a[1] || 1); for (var i = 0; i < n; i++) out.push(a[0]); }); return out; }
  function animal6(k, it, i) {
    if (k === "dog") return gAt(0, 0, it.who === "dog:3" ? 0.61 : 0.72, dog("an" + i, 0, 0, 1) + (it.act === "mud" ? mud6() : ""));
    if (k === "cat") return it.act === "sleep" ? sleepCat() : gAt(0, 0, 0.9, kitten("an" + i, 0, 0, 1));
    if (k === "bird") return gAt(0, -14, 1.15, bird("an" + i, 0, 0)) + '<path d="M-3 -2 v3 M4 -2 v3" stroke="#FFB020" stroke-width="3"/>';
    if (k === "frog") return frog(0, 0, 1, false) + (it.act === "hat" ? gAt(0, -37, 0.95, hat6()) : "");
    if (k === "duck") return duck(0, 0, 1);
    if (k === "apple") return apple6();
    if (THING[k]) return gAt(0, -26, 1.4, THING[k]);
    if (k === "cake") return gAt(0, 0, 1.25, cake6());
    return "";
  }
  function slide6() { return '<path d="M-18 0 V-58 M-4 0 V-58" stroke="#5B6B86" stroke-width="4"/><path d="M-18 -14 h14 M-18 -28 h14 M-18 -42 h14" stroke="#5B6B86" stroke-width="3"/><path d="M-6 -58 Q14 -50 22 -22 Q26 -6 42 -5" stroke="#FFB020" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="-22" y="-62" width="22" height="7" rx="3" fill="#E5533D"/>'; }
  function K9(n, x, o, cl) { var p = {}, q; for (q in KID6[n]) p[q] = KID6[n][q]; for (q in (o || {})) p[q] = o[q]; return '<g transform="translate(' + x + ' 0)"><g class="' + (cl || "") + '">' + kid("k9" + n, 0, 0, 0.66, p) + "</g></g>"; }
  function A9(x, y, s, h, cl) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g class="' + (cl || "") + '">' + h + "</g></g>"; }
  function dg(x, s, cl) { return A9(x, 0, s || 0.8, dog("d9", 0, 0, 1), cl); }
  function ct(x, s, cl) { return A9(x, 0, s || 0.95, kitten("c9", 0, 0, 1), cl); }
  function rain9() { var h = ""; for (var i = 0; i < 12; i++) h += '<path class="rain6v" style="animation-delay:' + (i * -0.13).toFixed(2) + 's" d="M' + (-88 + i * 16) + " " + (-88 + (i % 3) * 16) + ' l-3 11" stroke="#2F6FD6" stroke-width="3.5" stroke-linecap="round"/>'; return h; }
  function snow9() { var h = ""; for (var i = 0; i < 12; i++) h += '<circle class="rain6v" style="animation-duration:1.8s;animation-delay:' + (i * -0.31).toFixed(2) + 's" cx="' + (-88 + i * 16) + '" cy="' + (-90 + (i % 3) * 16) + '" r="3.5" fill="#fff"/>'; return h; }
  function umb9(x, y) { return gAt(x, y, 1, '<path d="M0 0 V-46" stroke="#5B3A1E" stroke-width="3.5"/><path d="M-36 -44 Q-32 -76 0 -76 Q32 -76 36 -44 q-9 -7 -18 0 q-9 -7 -18 0 q-9 -7 -18 0 q-9 -7 -18 0Z" fill="#7A4FD8" stroke="#4E2FA8" stroke-width="2.5"/>'); }
  function think9(x, y, h) { return '<g><circle cx="' + (x - 20) + '" cy="' + (y + 26) + '" r="4" fill="#fff" stroke="#8FA3C0" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="27" ry="21" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/>' + gAt(x, y, 0.75, h) + "</g>"; }
  function bed9(h) { return '<rect x="-62" y="-40" width="9" height="40" rx="3" fill="#A86F36"/><rect x="56" y="-28" width="8" height="28" rx="3" fill="#A86F36"/><rect x="-58" y="-20" width="118" height="14" rx="4" fill="#fff" stroke="#C9D2DE" stroke-width="2"/>' + h + '<path d="M-14 -34 H58 V-8 H-14Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/>'; }
  function face9(sleep) { return '<ellipse cx="-34" cy="-27" rx="19" ry="9" fill="#FFE7B0"/><circle cx="-32" cy="-34" r="13" fill="#F6C9A0"/><path d="M-45 -34 Q-46 -51 -31 -50 Q-17 -49 -19 -36 Q-30 -44 -45 -34Z" fill="#2B1B0E"/>' + (sleep ? '<path d="M-39 -33 q3 3 6 0 M-29 -33 q3 3 6 0" stroke="#1E2A4A" stroke-width="2" fill="none" stroke-linecap="round"/>' : '<circle cx="-36" cy="-33" r="4" fill="#fff" stroke="#1E2A4A" stroke-width="1.5"/><circle cx="-26" cy="-33" r="4" fill="#fff" stroke="#1E2A4A" stroke-width="1.5"/><circle cx="-36" cy="-33" r="1.6" fill="#1E2A4A"/><circle cx="-26" cy="-33" r="1.6" fill="#1E2A4A"/>') ; }
  function zz9(x, y) { return '<text class="fltv" x="' + x + '" y="' + y + '" font-size="20" font-weight="700" fill="#7A4FD8">z</text><text class="fltv" style="animation-delay:.6s" x="' + (x + 12) + '" y="' + (y - 8) + '" font-size="24" font-weight="700" fill="#7A4FD8">z</text>'; }
  function box9() { return '<rect x="-34" y="-60" width="68" height="60" rx="3" fill="#D9A066" stroke="#8A5A20" stroke-width="3"/><path d="M-6 -60 h12 v60 h-12Z" fill="#F3D08A"/>'; }
  function flower9(x, c, d) { return '<g transform="translate(' + x + ' 0)"><g class="grow9v" style="animation-delay:' + d + 's"><path d="M0 0 V-34" stroke="#2FB36B" stroke-width="4"/><path d="M0 -12 q12 -10 16 0 q-10 6 -16 0Z" fill="#2FB36B"/><g fill="' + c + '"><circle cx="0" cy="-50" r="8"/><circle cx="-9" cy="-42" r="8"/><circle cx="9" cy="-42" r="8"/><circle cx="-5" cy="-33" r="8"/><circle cx="5" cy="-33" r="8"/></g><circle cx="0" cy="-41" r="6" fill="#FFD84D"/></g></g>'; }
  function sun9(s) { return '<g class="spin9v"><circle r="17" fill="#FFD84D" stroke="#F0B400" stroke-width="3"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M0 -22 V-31" stroke="#F0B400" stroke-width="4" stroke-linecap="round" transform="rotate(' + a + ')"/>'; }).join("") + "</g>"; }
  function moon9() { return '<path d="M8 -20 A20 20 0 1 0 20 8 A16 16 0 0 1 8 -20Z" fill="#FFE68A" stroke="#E0B400" stroke-width="2"/>'; }
  function bang9(t, x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="pop">' + star5(24, "#FFD84D", "#E5533D") + txt(0, 6, 13, "#A32A18", t) + "</g></g>"; }
  function icecream9(x, y) { return gAt(x, y, 1, '<path d="M-8 0 L0 22 L8 0Z" fill="#E0A050" stroke="#A86F36" stroke-width="2"/><circle cy="-5" r="10" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2"/><circle cx="-3" cy="-16" r="7" fill="#fff" stroke="#C9D2DE" stroke-width="2"/>'); }
  function thg(k, x, y, s, cl) { return A9(x, y, s, THING[k], cl); }
  function house9(h) { return '<rect x="-56" y="-62" width="112" height="62" fill="#FFE7B0" stroke="#C97A00" stroke-width="3"/><path d="M-66 -60 L0 -100 L66 -60Z" fill="#E5533D" stroke="#A32A18" stroke-width="3" stroke-linejoin="round"/><rect x="-42" y="-52" width="84" height="46" rx="3" fill="#CFEFFF" stroke="#fff" stroke-width="4"/>' + h; }
  function shadow9(h) { return '<g style="filter:brightness(0)">' + h + "</g>" + txt(0, -66, 34, "#7A4FD8", "?"); }
  function flake9(x, y, s) { return gAt(x, y, s, '<g class="spin9v" stroke="#2F87C9" stroke-width="4" stroke-linecap="round">' + [0, 60, 120].map(function (a) { return '<path d="M0 -20 V20 M-6 -15 L0 -9 L6 -15 M-6 15 L0 9 L6 15" transform="rotate(' + a + ')"/>'; }).join("") + "</g>"); }
  function lamp9(on) { return '<path d="M34 0 V-44" stroke="#5B6B86" stroke-width="5"/><path d="M20 0 h28" stroke="#5B6B86" stroke-width="6" stroke-linecap="round"/><path d="M14 -42 L24 -70 H44 L54 -42Z" fill="' + (on ? "#FFD84D" : "#8A97AD") + '" stroke="#1E2A4A" stroke-width="2.5"/>' + (on ? '<path d="M4 -30 l-9 8 M64 -30 l9 8 M8 -74 l-8 -7 M60 -74 l8 -7" stroke="#F0B400" stroke-width="4.5" stroke-linecap="round"/>' : ""); }
  function hatc9(c, d) { return gAt(0, -14, 1.9, '<ellipse rx="26" ry="6" fill="' + c + '" stroke="' + d + '" stroke-width="2"/><path d="M-15 0 q0 -26 15 -26 q15 0 15 26Z" fill="' + c + '" stroke="' + d + '" stroke-width="2"/><path d="M-15 -7 h30 v5 h-30Z" fill="#fff"/>'); }
  function glass9(x, y, s, c) { return gAt(x, y, s, '<path d="M-11 -34 H11 L8 0 H-8Z" fill="#fff" stroke="#5B6B86" stroke-width="2.5"/><path d="M-10 -24 H10 L7.4 -2 H-7.4Z" fill="' + (c === "#fff" ? "#F3F0E6" : c || "#4FA3E8") + '"/>' + (c === "#fff" ? txt(0, -8, 8, "#5B6B86", "milk") : "")); }
  function sman9(s) { return gAt(0, 0, s, '<circle cy="-18" r="21" fill="#fff" stroke="#8FB4D4" stroke-width="2.5"/><circle cy="-50" r="15" fill="#fff" stroke="#8FB4D4" stroke-width="2.5"/><circle cx="-5" cy="-54" r="2.4" fill="#1E2A4A"/><circle cx="5" cy="-54" r="2.4" fill="#1E2A4A"/><path d="M0 -50 L16 -47 L0 -45Z" fill="#FF8A3C"/><rect x="-14" y="-39" width="28" height="7" rx="3" fill="#E5533D"/><path d="M-20 -24 L-38 -38 M20 -24 L38 -38" stroke="#8A5A20" stroke-width="3.5" stroke-linecap="round"/><rect x="-11" y="-80" width="22" height="16" fill="#2B3A66"/><rect x="-17" y="-66" width="34" height="5" rx="2" fill="#2B3A66"/>'); }
  function zoom9(n, x, s) { return gAt(x, 0, s || 1, '<path d="M-30 -52 h-26 M-28 -36 h-34 M-26 -20 h-24" stroke="#4FA3E8" stroke-width="5" stroke-linecap="round"/><g fill="#fff" stroke="#8FA3C0" stroke-width="2"><circle class="fltv" cx="-30" cy="-3" r="6"/><circle class="fltv" style="animation-delay:.5s" cx="-44" cy="-5" r="8"/></g><g transform="rotate(16)">' + K9(n, 0, null, "run6v") + "</g>"); }
  var V9 = {
    redbus: ["park", function () { return '<g class="bob6v"><rect x="-66" y="-66" width="132" height="54" rx="10" fill="#E5533D" stroke="#A32A18" stroke-width="3.5"/><g fill="#CFEFFF" stroke="#A32A18" stroke-width="2.5"><rect x="-56" y="-56" width="25" height="20" rx="3"/><rect x="-24" y="-56" width="25" height="20" rx="3"/><rect x="8" y="-56" width="25" height="20" rx="3"/><rect x="41" y="-56" width="17" height="38" rx="3"/></g></g><g fill="#2B3A66" stroke="#1E2A4A" stroke-width="3"><circle cx="-36" cy="-11" r="12"/><circle cx="34" cy="-11" r="12"/></g><circle cx="-36" cy="-11" r="5" fill="#C9D2DE"/><circle cx="34" cy="-11" r="5" fill="#C9D2DE"/>'; }],
    mydog: ["park", function () { return K9("Kim", -44, null, "bob6v") + dg(20, 0.85) + '<path class="fltv" d="M-8 -66 C-26 -84 -14 -98 -8 -86 C-2 -98 10 -84 -8 -66Z" fill="#E5533D" stroke="#A32A18" stroke-width="2"/>'; }],
    benball: ["park", function () { return K9("Ben", -14) + thg("ball", 18, -30, 0.75, "bob6v"); }],
    miakite: ["park", function () { return K9("Mia", -20) + kite6(-6, -32, 34, -72); }],
    redball: ["park", function () { return thg("ball", 0, -24, 1.6, "hop7v"); }],
    blueballoon: ["park", function () { return thg("balloon", 0, -58, 1.35, "bob6v"); }],
    dogsmall: ["park", function () { return dg(0, 0.62) + '<path d="M42 0 V-30 M36 0 h12 M36 -30 h12" stroke="#7A4FD8" stroke-width="3.5"/>'; }],
    dogstrong: ["park", function () { return dg(0, 0.62) + '<g class="lift9v">' + thg("ball", 2, -72, 2) + "</g>" + bang9("WOW", 62, -66); }],
    dogtiny: ["park", function () { return dg(0, 0.3) + '<circle cx="4" cy="-12" r="27" fill="none" stroke="#5B6B86" stroke-width="5"/><path d="M24 6 L42 22" stroke="#5B6B86" stroke-width="7"/>'; }],
    doglittle: ["park", function () { return '<g class="shr9v">' + dg(0, 0.62) + "</g>"; }],
    bigbox: ["room", function () { return K9("Ben", -52) + A9(20, 0, 1.25, box9()); }],
    lightbox: ["room", function () { return A9(10, 0, 0.72, K9("Ben", 0)) + '<g class="bob6v">' + A9(10, -56, 0.78, box9()) + "</g>" + '<path d="M-6 -30 L-10 -58 M26 -30 L30 -58" stroke="#F6C9A0" stroke-width="6" stroke-linecap="round"/>'; }],
    swim: ["pool", function () { return A9(0, 22, 1, K9("Kim", -34) + K9("Ben", 30)); }],
    playball: ["park", function () { return K9("Kim", -56) + K9("Ben", 46) + '<g class="ballp9v">' + thg("ball", -24, -14, 0.7) + "</g>"; }],
    apple: ["room", function () { return thg("apple", 0, -34, 2, "bob6v"); }],
    cake: ["room", function () { return gAt(0, 0, 1.15, cake6()); }],
    rain: ["rain", function () { return rain9(); }],
    umbrella: ["rain", function () { return rain9() + K9("Kim", -8) + umb9(8, -26); }],
    dogmud: ["park", function () { return A9(0, 0, 0.95, dog("d9", 0, 0, 1) + mud6()); }],
    wash: ["park", function () { return K9("Ben", -52) + dg(24, 0.72, "shk9v") + '<path d="M-14 -20 H64 L56 2 H-6Z" fill="#8FC7F5" stroke="#2F6FD6" stroke-width="3"/><g fill="#fff" stroke="#8FC7F5" stroke-width="2"><circle class="fltv" cx="0" cy="-26" r="7"/><circle class="fltv" style="animation-delay:.5s" cx="24" cy="-28" r="9"/><circle class="fltv" style="animation-delay:.9s" cx="48" cy="-25" r="7"/></g>'; }],
    miahappy: ["park", function () { return K9("Mia", 0, null, "jump6v"); }],
    miaballoon: ["park", function () { return K9("Mia", -10) + thg("balloon", 16, -64, 0.8, "bob6v"); }],
    balloonpop: ["park", function () { return K9("Mia", -10, { sad: 1 }) + bang9("POP", 36, -72); }],
    balloongone: ["park", function () { return thg("balloon", 40, -78, 0.6, "away9v") + K9("Mia", -20, { sad: 1 }); }],
    miasad: ["park", function () { return K9("Mia", 0, { sad: 1 }); }],
    losthat: ["park", function () { return K9("Mia", -16, { sad: 1 }) + think9(40, -76, THING.hat); }],
    flowers: ["park", function () { return flower9(-50, "#FF8FB1", 0) + flower9(0, "#E5533D", 0.3) + flower9(50, "#7A4FD8", 0.6); }],
    stars: ["night", function () { return K9("Kim", -26) + K9("Ben", 26); }],
    dark: ["night", function () { return gAt(0, -58, 1.3, moon9()); }],
    home: ["rain", function () { return rain9() + house9('<svg x="-40" y="-50" width="80" height="42" viewBox="-60 -85 120 63">' + K9("Kim", -24) + K9("Ben", 26) + "</svg>"); }],
    benhungry: ["room", function () { return K9("Ben", -20, { sad: 0 }) + think9(38, -78, THING.apple); }],
    beneat: ["room", function () { return K9("Ben", 0, { eat: 1 }) + thg("apple", 16, -52, 0.62, "munch9v"); }],
    kimcat: ["park", function () { return K9("Kim", -30) + ct(30, 0.85); }],
    bendog: ["park", function () { return K9("Ben", -34) + dg(28, 0.7); }],
    frogjump: ["park", function () { return A9(0, 0, 1.05, frog(0, 0, 1, false), "jump6v"); }],
    frogfall: ["park", function () { return A9(0, 0, 1, '<path d="M-14 -24 L-44 -40 L-30 -10Z M14 -24 L44 -40 L30 -10Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5" stroke-linejoin="round"/>' + frog(0, 0, 1, false), "flap9v") + txt(58, -52, 40, "#E5533D", "✗"); }],
    iscat: ["room", function () { return shadow9(ct(0, 1)); }],
    isdog: ["room", function () { return shadow9(dg(0, 0.85)); }],
    bensleep: ["night", function () { return bed9(face9(true)) + zz9(-20, -56); }],
    benawake: ["night", function () { return bed9(face9(false)) + A9(66, 0, 0.42, mo(0, 0, 1)) + thg("drum", 44, -52, 0.62, "hop7v"); }],
    bentired: ["room", function () { return K9("Ben", -4, { sleep: 1 }, "sw9v") + think9(42, -78, '<rect x="-20" y="-4" width="40" height="12" rx="3" fill="#4FA3E8"/><rect x="-20" y="-10" width="14" height="8" rx="3" fill="#FFE7B0"/>'); }],
    kimcold: ["snow", function () { return snow9() + K9("Kim", 0, null, "shiv9v"); }],
    kimcoat: ["snow", function () { return snow9() + K9("Kim", 0, { shirt: "#E5533D" }) + '<rect x="-11" y="-53" width="22" height="7" rx="3" fill="#FFD84D"/><rect x="4" y="-50" width="7" height="18" rx="3" fill="#FFD84D"/><path d="M-13 -72 Q0 -92 13 -72Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><circle cy="-83" r="5" fill="#fff"/>'; }],
    icecube: ["snow", function () { return snow9() + '<rect x="-36" y="-88" width="72" height="92" rx="8" fill="#BDE6FB" stroke="#5BB4EE" stroke-width="4"/>' + K9("Kim", -4, null, "shiv9v") + icecream9(20, -44) + '<path d="M-28 -80 L-14 -80 M-28 -72 L-28 -60" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'; }],
    coldpool: ["pool", function () { return A9(0, 22, 1, K9("Kim", 0, null, "shiv9v")) + '<path d="M-60 -14 l16 -12 18 4 6 12Z M34 -14 l12 -10 20 3 4 9Z" fill="#fff" stroke="#8FD0F7" stroke-width="2"/>'; }],
    doghungry: ["park", function () { return dg(-20, 0.75) + think9(44, -70, THING.bone); }],
    dogbone: ["park", function () { return dg(-12, 0.8) + thg("bone", 38, -8, 0.7, "munch9v"); }],
    dogdrum: ["park", function () { return dg(-16, 0.8) + thg("drum", 36, -20, 1, "shk9v") + bang9("CRUNCH", 52, -70); }],
    dogking: ["park", function () { return dg(0, 0.8) + thg("crown", 26, -50, 0.9, "bob6v"); }],
    benrain: ["rain", function () { return rain9() + K9("Ben", 0, { sad: 1 }) + '<path d="M-24 2 q24 -8 48 0 q-24 8 -48 0Z" fill="#4FA3E8"/>'; }],
    benwet: ["park", function () { return K9("Ben", 0, null, "shiv9v") + '<g fill="#4FA3E8"><circle cx="-24" cy="-50" r="4"/><circle cx="25" cy="-42" r="4"/><circle cx="-20" cy="-22" r="4"/><circle cx="22" cy="-16" r="4"/></g><path d="M-30 2 q30 -9 60 0 q-30 9 -60 0Z" fill="#4FA3E8"/>'; }],
    bensun: ["park", function () { return A9(52, -72, 1.1, sun9()) + K9("Ben", -14, null, "hop7v"); }],
    catwake: ["room", function () { return ct(0, 1, "jump6v") + txt(44, -62, 34, "#E5533D", "!"); }],
    dogbark: ["park", function () { return dg(-20, 0.8, "shk9v") + bang9("WOOF", 50, -58); }],
    catsleep: ["room", function () { return A9(0, 0, 1.2, sleepCat()) + zz9(-20, -52); }],
    quiet: ["room", function () { return A9(0, 0, 1.2, sleepCat()) + zz9(-20, -52) + txt(48, -66, 24, "#2F6FD6", "Shh"); }],
    kiterain: ["rain", function () { return rain9() + K9("Ben", -26, { sad: 1 }) + '<path d="M-10 -32 Q14 0 34 -8" stroke="#5B6B86" stroke-width="2" fill="none"/>' + A9(44, -14, 1, '<g transform="rotate(70)">' + THING.kite + "</g>"); }],
    sunbathe: ["rain", function () { return rain9() + '<path d="M-60 0 L50 -8 L66 -34" stroke="#E5533D" stroke-width="8" fill="none" stroke-linecap="round"/>' + '<g transform="translate(46 -10) rotate(-84)">' + K9("Ben", 0) + "</g>"; }],
    umbtwo: ["rain", function () { return rain9() + A9(0, 0, 0.82, K9("Kim", -20) + K9("Ben", 24)) + A9(0, -22, 1.12, umb9(0, 0)); }],
    kimtwo: ["park", function () { return K9("Kim", -4) + ct(-54, 0.7) + dg(52, 0.6); }],
    nocat: ["park", function () { return K9("Kim", -30, { sad: 1 }) + ct(34, 0.85, "shk9v") + txt(34, -60, 24, "#E5533D", "?!"); }],
    catdog: ["park", function () { return K9("Kim", -38) + ct(30, 0.85) + bang9("WOOF", 56, -66); }],
    walk: ["park", function () { return K9("Kim", -26, null, "walk6v") + K9("Ben", 24, null, "walk6v"); }],
    feet: ["park", function () { function ft(x, y, d) { return '<g transform="translate(' + x + " " + y + ')"><g class="walk6v" style="animation-delay:' + d + 's"><ellipse cy="6" rx="15" ry="24" fill="#F6C9A0" stroke="#C98F63" stroke-width="2.5"/>' + [-13, -5, 3, 10, 16].map(function (a, i) { return '<circle cx="' + a + '" cy="' + [-22, -26, -26, -22, -16][i] + '" r="' + [6.5, 5, 4.6, 4.2, 3.8][i] + '" fill="#F6C9A0" stroke="#C98F63" stroke-width="2"/>'; }).join("") + "</g></g>"; } return ft(-34, -34, 0) + ft(34, -46, -0.4); }],
    dogrun: ["park", function () { return dg(0, 0.85, "run6v"); }],
    dogjump: ["park", function () { return dg(0, 0.8, "jump6v"); }],
    catjump: ["park", function () { return ct(0, 1, "jump6v"); }],
    catrun: ["park", function () { return ct(0, 1, "run6v"); }],
    kimcatonly: ["park", function () { return K9("Kim", -20) + ct(36, 0.85); }],
    snowy: ["snow", function () { return snow9() + flake9(0, -48, 2); }],
    benice: ["snow", function () { return snow9() + K9("Ben", -6, null, "shiv9v") + icecream9(18, -44); }],
    bencoat: ["snow", function () { return snow9() + K9("Ben", 0, { shirt: "#E5533D" }) + '<path d="M-13 -72 Q0 -92 13 -72Z" fill="#2FB36B" stroke="#16733F" stroke-width="2"/><circle cy="-83" r="5" fill="#fff"/>'; }],
    mosmall: ["room", function () { return A9(0, 0, 0.5, mo(0, 0, 1)) + '<path d="M38 0 V-46 M32 0 h12 M32 -46 h12" stroke="#7A4FD8" stroke-width="3.5"/>'; }],
    mocake: ["room", function () { return A9(-46, 0, 0.5, mo(0, 0, 1)) + A9(24, 0, 1.12, cake6()); }],
    umbdry: ["rain", function () { return rain9() + K9("Kim", -8) + umb9(8, -26) + txt(62, -60, 30, "#1F9E5A", "♥"); }],
    umbwet: ["rain", function () { return rain9() + K9("Kim", -8, { sad: 1 }) + gAt(8, -26, 1, '<path d="M0 0 V-46" stroke="#5B3A1E" stroke-width="3.5"/><path d="M0 -46 L-34 -72 M0 -46 L-14 -78 M0 -46 L14 -78 M0 -46 L34 -72" stroke="#5B3A1E" stroke-width="3"/><path d="M-34 -72 L-24 -58 L-10 -66Z M34 -72 L22 -56 L10 -66Z" fill="#7A4FD8"/>') + '<g fill="#4FA3E8"><circle cx="-30" cy="-46" r="4"/><circle cx="-26" cy="-22" r="4"/><circle cx="20" cy="-14" r="4"/></g><path d="M-38 2 q30 -9 60 0 q-30 9 -60 0Z" fill="#4FA3E8"/>'; }],
    bendance: ["room", function () { return K9("Ben", 0, null, "sw9v") + txt(-44, -52, 28, "#7A4FD8", "♪") + txt(44, -62, 32, "#E5533D", "♫"); }],
    kimapple: ["room", function () { return K9("Kim", -8) + thg("apple", 18, -34, 0.9, "bob6v"); }],
    kimboth: ["room", function () { return K9("Kim", -2) + thg("apple", -40, -34, 0.9, "bob6v") + gAt(46, 0, 0.7, cake6()); }],
    darkroom: ["dark", function () { return A9(0, 0, 1, lamp9(false)) + K9("Ben", -46, { sad: 1 }); }],
    lighton: ["room", function () { return lamp9(true) + K9("Ben", -46); }],
    redhat: ["room", function () { return hatc9("#E5533D", "#A32A18"); }],
    bluehat: ["room", function () { return hatc9("#4FA3E8", "#2F6FD6"); }],
    thirsty: ["park", function () { return A9(52, -72, 1, sun9()) + K9("Mia", -24, { sad: 1 }) + think9(18, -78, glass9(0, 14, 0.8)); }],
    drink: ["park", function () { return K9("Mia", -6, { eat: 1 }) + glass9(16, -34, 0.9); }],
    eatsand: ["park", function () { return K9("Mia", -14, { eat: 1 }) + '<path d="M12 4 Q40 -44 72 4Z" fill="#F6D58A" stroke="#C99A4B" stroke-width="3"/><circle cx="6" cy="-50" r="4" fill="#C99A4B"/><circle cx="12" cy="-44" r="3" fill="#C99A4B"/>' + bang9("YUCK", 52, -72); }],
    miarun: ["park", function () { return zoom9("Mia", 14); }],
    milk: ["room", function () { return glass9(0, 0, 1.7, "#fff"); }],
    juice: ["room", function () { return glass9(0, 0, 1.7, "#FFB020"); }],
    shoe: ["room", function () { return gAt(0, 0, 1.3, '<path d="M-34 0 V-34 H-8 Q0 -16 24 -16 Q38 -14 38 0Z" fill="#E5533D" stroke="#A32A18" stroke-width="3" stroke-linejoin="round"/><path d="M-36 0 H40 V7 H-36Z" fill="#fff" stroke="#5B6B86" stroke-width="2.5"/><path d="M-6 -24 l10 -5 M2 -17 l9 -6" stroke="#fff" stroke-width="3.5"/>'); }],
    kimsing: ["park", function () { return K9("Kim", 0) + txt(-40, -58, 28, "#7A4FD8", "♪") + txt(40, -64, 32, "#2F6FD6", "♫"); }],
    miadance: ["park", function () { return K9("Mia", 0, null, "sw9v") + txt(44, -50, 28, "#C23A6B", "♪"); }],
    hot: ["park", function () { return A9(0, -48, 1.5, sun9()); }],
    runkids: ["park", function () { return zoom9("Kim", -14, 0.92) + zoom9("Ben", 62, 0.92); }],
    mowet: ["park", function () { return A9(0, 0, 0.62, mo(0, 0, 1)) + '<g fill="#4FA3E8"><circle cx="-34" cy="-58" r="5"/><circle cx="36" cy="-48" r="5"/><circle cx="-36" cy="-22" r="5"/><circle cx="38" cy="-16" r="4"/></g><path d="M-44 2 q44 -10 88 0 q-44 10 -88 0Z" fill="#4FA3E8"/>'; }],
    cakesafe: ["park", function () { return gAt(0, 0, 1.05, cake6()) + txt(58, -50, 40, "#1F9E5A", "✓"); }],
    birdfly: ["park", function () { return A9(0, -54, 1.7, bird("bf", 0, 0), "bob6v"); }],
    dognofly: ["park", function () { return dg(-10, 0.8) + txt(56, -46, 42, "#E5533D", "✗"); }],
    cannotrun: ["park", function () { return dg(0, 0.8) + txt(48, -52, 44, "#E5533D", "✗"); }],
    dogcat: ["park", function () { return ct(-10, 1) + txt(44, -56, 38, "#7A4FD8", "?!"); }],
    playmud: ["park", function () { return '<path d="M-70 6 q70 -24 140 0 q-70 20 -140 0Z" fill="#7A4A1A"/>' + A9(0, -2, 0.85, dog("dm", 0, 0, 1) + mud6(), "jump6v"); }],
    dogsleep: ["room", function () { return '<ellipse cy="-4" rx="58" ry="12" fill="#8FC7F5" stroke="#2F6FD6" stroke-width="3"/>' + A9(0, -8, 0.7, dog("ds", 0, 0, 1)) + zz9(34, -52); }],
    dogclean: ["park", function () { return dg(0, 0.85) + [[-44, -52], [44, -64], [54, -20]].map(function (p) { return gAt(p[0], p[1], 1, '<g class="tw9v">' + star5(9, "#fff", "#4FA3E8") + "</g>"); }).join(""); }],
    icemelt: ["park", function () { return A9(0, -46, 1.9, '<path d="M-9 0 L0 24 L9 0Z" fill="#E0A050" stroke="#A86F36" stroke-width="1.5"/><path d="M-12 1 Q0 -14 12 1 Q12 8 8 8 Q7 2 3 4 Q3 14 -2 12 Q-2 4 -6 5 Q-12 8 -12 1Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="1.5"/>') + '<ellipse cy="2" rx="34" ry="7" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2"/>' + '<path class="rain6v" d="M0 -14 q-6 10 0 14 q6 -4 0 -14Z" fill="#FF8FB1"/>'; }],
    snowman: ["snow", function () { return snow9() + sman9(1); }],
    snowkids: ["snow", function () { return snow9() + sman9(0.92) + K9("Kim", -58) + K9("Ben", 58); }],
    smelt: ["park", function () { return A9(58, -76, 1, sun9()) + '<ellipse cy="0" rx="46" ry="9" fill="#8FD0F7" stroke="#2F87C9" stroke-width="2.5"/>' + '<g class="smel9v">' + sman9(0.8) + "</g>"; }],
    bell: ["room", function () { return gAt(0, -20, 1.5, '<g class="munch9v"><path d="M-22 0 Q-18 -8 -18 -20 Q-18 -40 0 -40 Q18 -40 18 -20 Q18 -8 22 0Z" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/><circle cy="5" r="6" fill="#C99A00"/></g>') + txt(-58, -54, 24, "#E5533D", "♪") + txt(58, -54, 24, "#E5533D", "♪"); }],
    bencalls: ["park", function () { return K9("Ben", -24) + bang9("COME", 34, -58); }],
    dogcomes: ["park", function () { return dg(-6, 0.85, "run6v") + '<path d="M44 -34 h26 m-9 -8 l10 8 -10 8" stroke="#7A4FD8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }],
    sunny: ["park", function () { return A9(-40, -58, 1.2, sun9()) + flower9(20, "#FF8FB1", 0) + flower9(58, "#7A4FD8", 0.2); }],
    eyesshut: ["night", function () { return K9("Kim", 0, { sleep: 1 }) + txt(44, -66, 34, "#FFE68A", "?"); }],
    eatshoe: ["room", function () { return K9("Ben", -24, { eat: 1 }) + A9(26, -36, 0.62, '<path d="M-34 0 V-34 H-8 Q0 -16 24 -16 Q38 -14 38 0Z" fill="#E5533D" stroke="#A32A18" stroke-width="4"/>', "munch9v") + bang9("YUCK", 50, -80); }],
    benrun: ["park", function () { return zoom9("Ben", 14); }],
    boymoon: ["night", function () { return gAt(34, -64, 1.1, moon9()) + K9("Ben", -30); }],
    crumb: ["park", function () { return K9("Kim", 0, null, "jump6v"); }],
    kimlaugh: ["park", function () { return K9("Kim", -10, null, "hop7v") + txt(40, -58, 22, "#C23A6B", "Ha ha!"); }],
    birdsing: ["park", function () { return A9(0, -40, 1.7, bird("bs", 0, 0), "bob6v") + txt(-52, -58, 28, "#7A4FD8", "♪") + txt(52, -62, 32, "#C23A6B", "♫"); }],
    bus: ["park", function () { return gAt(0, 0, 1.1, '<rect x="-58" y="-56" width="116" height="46" rx="9" fill="#FFB020" stroke="#8A5A20" stroke-width="3"/><g fill="#CFEFFF" stroke="#8A5A20" stroke-width="2.5"><rect x="-48" y="-48" width="22" height="18" rx="3"/><rect x="-18" y="-48" width="22" height="18" rx="3"/><rect x="12" y="-48" width="22" height="18" rx="3"/></g><rect x="40" y="-48" width="13" height="37" rx="3" fill="#CFEFFF" stroke="#8A5A20" stroke-width="2.5"/><g fill="#2B3A66" stroke="#1E2A4A" stroke-width="2"><circle cx="-32" cy="-9" r="11"/><circle cx="26" cy="-9" r="11"/></g><g fill="#C9D2DE"><circle cx="-32" cy="-9" r="4"/><circle cx="26" cy="-9" r="4"/></g>'); }],
    notking: ["park", function () { return dg(-22, 0.8) + thg("crown", 52, -8, 0.9) + txt(52, -44, 40, "#E5533D", "✗"); }],
    brokenumb: ["rain", function () { return rain9() + gAt(0, -4, 1.15, '<g class="munch9v"><path d="M0 0 V-46 q0 8 10 8" stroke="#5B3A1E" stroke-width="4" fill="none"/><path d="M0 -46 L-34 -72 M0 -46 L-14 -80 M0 -46 L14 -80 M0 -46 L34 -72" stroke="#5B3A1E" stroke-width="3"/><path d="M-34 -72 L-22 -56 L-10 -66Z M34 -72 L20 -54 L10 -66Z" fill="#7A4FD8"/></g>'); }],
    kimread: ["room", function () { return K9("Kim", 0) + '<path d="M-22 -34 L0 -28 L22 -34 V-12 L0 -6 L-22 -12Z" fill="#fff" stroke="#2F6FD6" stroke-width="3" stroke-linejoin="round"/><path d="M0 -28 V-6 M-16 -26 l10 3 M-16 -20 l10 3 M16 -26 l-10 3 M16 -20 l-10 3" stroke="#2F6FD6" stroke-width="2"/>'; }],
    birdnofly: ["park", function () { return A9(0, -17, 1.7, bird("bn", 0, 0)) + txt(58, -52, 42, "#E5533D", "✗"); }],
    heavybox: ["room", function () { return A9(18, 0, 1.1, box9()) + K9("Ben", -44, { sad: 1 }, "shk9v") + '<path d="M-34 -34 L-16 -30" stroke="#F6C9A0" stroke-width="7" stroke-linecap="round"/><circle class="fltv" cx="-58" cy="-72" r="4" fill="#4FA3E8"/>'; }],
    dogdirtysit: ["park", function () { return dg(0, 0.8); }],
    coldswim: ["pool", function () { return A9(0, 22, 1, K9("Ben", 0, null, "shiv9v")) + '<path d="M-60 -14 l16 -12 18 4 6 12Z M34 -14 l12 -10 20 3 4 9Z" fill="#fff" stroke="#8FD0F7" stroke-width="2"/>'; }],
    sunup: ["park", function () { return '<g class="rise9v">' + A9(0, -14, 1.9, sun9()) + '</g><path d="M-96 16 V-2 Q-50 -26 0 -8 Q50 8 96 -12 V16Z" fill="#6CCB7F" stroke="#2E8B57" stroke-width="2.5"/>'; }],
    moeats: ["room", function () { return A9(-34, 0, 0.62, mo(0, 0, 1), "munch9v") + A9(30, 0, 1, cake6()) + '<g fill="#FF9EC0" stroke="#C23A6B"><circle class="fltv" cx="-6" cy="-30" r="4"/><circle class="fltv" style="animation-delay:.5s" cx="2" cy="-40" r="3"/></g>'; }],
    frogpool: ["pool", function () { return '<path d="M-96 16 V-22 H-40 V16Z" fill="#6CCB7F" stroke="#2E8B57" stroke-width="3"/><path d="M-60 -40 Q-10 -104 36 -34" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 -34 l-13 -3 M36 -34 l4 -13" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' + A9(-12, -46, 0.72, frog(0, 0, 1, false), "bob6v"); }],
    miapaint: ["room", function () { return K9("Mia", -34) + '<path d="M22 0 L34 -76 L48 0 M34 -76 L34 -84" stroke="#8A5A20" stroke-width="4" fill="none"/><rect x="6" y="-74" width="58" height="46" rx="3" fill="#fff" stroke="#8A5A20" stroke-width="3"/><circle cx="24" cy="-56" r="8" fill="#FFD84D"/><path d="M12 -34 q12 -16 22 -4 q10 -12 24 4Z" fill="#2FB36B"/><g class="munch9v"><path d="M-16 -36 L8 -48" stroke="#5B3A1E" stroke-width="4" stroke-linecap="round"/><circle cx="8" cy="-48" r="4" fill="#E5533D"/></g>'; }],
    benread: ["room", function () { return K9("Ben", 0) + '<path d="M-24 -36 L0 -29 L24 -36 V-12 L0 -5 L-24 -12Z" fill="#fff" stroke="#E5533D" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 -29 V-5 M-17 -27 l11 3 M-17 -21 l11 3 M17 -27 l-11 3 M17 -21 l-11 3" stroke="#A32A18" stroke-width="2"/>'; }],
    frogsmall: ["park", function () { return A9(-6, 0, 0.6, frog(0, 0, 1, false)) + '<path d="M34 0 V-26 M28 0 h12 M28 -26 h12" stroke="#7A4FD8" stroke-width="3.5"/>'; }],
    froghigh: ["park", function () { return A9(0, -54, 0.6, frog(0, 0, 1, false), "jump6v") + '<path d="M0 -4 V-40 M-9 -30 L0 -42 L9 -30" stroke="#7A4FD8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }],
    windy: ["park", function () { return '<g class="sw9v"><path d="M-46 0 Q-40 -34 -20 -62" stroke="#8A5A20" stroke-width="8" fill="none"/><ellipse cx="-6" cy="-72" rx="34" ry="20" fill="#2FB36B" stroke="#16733F" stroke-width="3"/></g><path d="M-80 -88 h60 q16 -2 10 -13 q-8 -7 -14 2 M10 -40 h56 q16 2 10 13 q-8 7 -14 -2 M-10 -22 h44" stroke="#4FA3E8" stroke-width="5" fill="none" stroke-linecap="round"/>'; }],
    hatfly: ["park", function () { return K9("Kim", -34, { sad: 1 }) + A9(38, -72, 0.95, THING.hat, "bob6v") + '<path d="M-8 -60 h20 M-4 -72 h16 M-2 -84 h14" stroke="#4FA3E8" stroke-width="4" stroke-linecap="round"/>'; }],
    dogsad: ["park", function () { return dg(0, 0.85) + txt(-30, -62, 17, "#2F6FD6", "boo-hoo!") + '<path class="rain6v" d="M37 -34 q-5 8 0 12 q5 -4 0 -12Z" fill="#4FA3E8"/><path class="rain6v" style="animation-delay:.6s" d="M30 -34 q-5 8 0 12 q5 -4 0 -12Z" fill="#4FA3E8"/>'; }],
    bonegone: ["park", function () { return '<path d="M-44 -14 H44 L34 6 H-34Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="3"/><ellipse cy="-14" rx="44" ry="8" fill="#2F6FD6"/>' + think9(0, -72, THING.bone) + '<path d="M-22 -92 L22 -52" stroke="#E5533D" stroke-width="6" stroke-linecap="round"/>'; }],
    clap: ["park", function () { return K9("Kim", -28, null, "hop7v") + K9("Ben", 28, null, "hop7v") + txt(-60, -66, 18, "#C23A6B", "clap!") + txt(58, -80, 18, "#2F6FD6", "clap!"); }],
    miawin: ["park", function () { return '<rect x="-34" y="-16" width="68" height="18" rx="3" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/>' + txt(0, -1, 15, "#7A5200", "1") + A9(0, -16, 0.92, K9("Mia", 0), "bob6v") + '<g transform="translate(38 -58)"><path d="M-11 -15 H11 Q11 5 0 7 Q-11 5 -11 -15Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5"/><path d="M0 7 V14 M-8 15 H8" stroke="#C99A00" stroke-width="4"/></g>'; }],
    miatired: ["room", function () { return K9("Mia", -4, { sleep: 1 }, "sw9v") + zz9(24, -66); }],
    miabed: ["night", function () { return '<rect x="-62" y="-40" width="9" height="40" rx="3" fill="#A86F36"/><rect x="56" y="-28" width="8" height="28" rx="3" fill="#A86F36"/>' + '<g transform="translate(-54 -22) rotate(90) translate(0 0)">' + "</g>" + '<rect x="-58" y="-20" width="118" height="14" rx="4" fill="#fff" stroke="#C9D2DE" stroke-width="2"/>' + '<ellipse cx="-34" cy="-27" rx="19" ry="9" fill="#FFE7B0"/><circle cx="-32" cy="-34" r="13" fill="#F6C9A0"/><path d="M-45 -32 Q-48 -52 -31 -50 Q-15 -50 -19 -34 Q-30 -44 -45 -32Z" fill="#1E1A24"/><path d="M-39 -33 q3 3 6 0 M-29 -33 q3 3 6 0" stroke="#1E2A4A" stroke-width="2" fill="none"/><path d="M-18 -32 Q20 -44 60 -28 V-8 H-18Z" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="2.5"/>' + zz9(-14, -56); }],
    pizza: ["room", function () { return K9("Ben", -14, { eat: 1 }) + A9(22, -44, 0.9, '<path d="M-26 -14 Q0 -30 26 -14 L0 30Z" fill="#FFD84D" stroke="#C97A00" stroke-width="3" stroke-linejoin="round"/><path d="M-26 -14 Q0 -30 26 -14" stroke="#B5763A" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-6" cy="-6" r="5" fill="#E5533D"/><circle cx="8" cy="-2" r="5" fill="#E5533D"/><circle cx="0" cy="12" r="4" fill="#E5533D"/>', "munch9v"); }],
    moface: ["park", function () { return A9(0, 0, 0.72, mo(0, 0, 1), "bob6v"); }],
    mosleep: ["room", function () { return A9(20, -6, 0.62, '<g transform="rotate(-84)">' + mo(0, 0, 1) + "</g>") + zz9(24, -58); }],
    mojump: ["park", function () { return A9(0, 0, 0.62, mo(0, 0, 1), "jump6v"); }],
    kimkite: ["park", function () { return K9("Kim", -20) + kite6(-6, -32, 34, -72); }],
    duckswim: ["pool", function () { return A9(0, 6, 1.1, duck(0, 0, 1), "bob6v"); }],
    benguitar: ["park", function () { return K9("Ben", 0) + '<g transform="translate(2 -30) rotate(-24)"><ellipse cx="-8" rx="17" ry="13" fill="#E8A34B" stroke="#8A5A20" stroke-width="3"/><ellipse cx="8" rx="12" ry="10" fill="#E8A34B" stroke="#8A5A20" stroke-width="3"/><circle r="5" fill="#5B3A1E"/><rect x="16" y="-3" width="34" height="6" fill="#8A5A20"/></g>' + txt(-44, -62, 26, "#7A4FD8", "♪"); }],
    trainstop: ["park", function () { return '<g transform="translate(0 0) scale(1.5)"><path d="M-22 -30 v-12 h10 v12Z" fill="#A32A18"/><rect x="-30" y="-30" width="60" height="26" rx="6" fill="#E5533D" stroke="#1E2A4A" stroke-width="3"/><rect x="-6" y="-25" width="14" height="11" fill="#CFEFFF"/><circle cx="-16" cy="-3" r="7" fill="#1E2A4A"/><circle cx="14" cy="-3" r="7" fill="#1E2A4A"/></g>'; }],
    boat: ["pool", function () { return A9(0, 4, 0.9, '<g class="bob6v"><path d="M4 -34 V-96 L52 -40Z" fill="#fff" stroke="#5B6B86" stroke-width="2.5"/>' + K9("Kim", -28) + K9("Ben", 8) + '<path d="M-62 -34 H58 L42 6 H-46Z" fill="#E5533D" stroke="#A32A18" stroke-width="3"/></g>'); }],
    catfish: ["room", function () { return ct(-34, 0.95) + '<path d="M8 -12 H72 M14 -12 V0 M66 -12 V0" stroke="#8A5A20" stroke-width="5"/><circle cx="40" cy="-40" r="27" fill="#CFEFFF" stroke="#5B6B86" stroke-width="3"/><path d="M15 -48 Q40 -56 65 -48 A27 27 0 0 1 40 -13 A27 27 0 0 1 15 -48Z" fill="#7CC8F2"/><g class="bob6v"><path d="M26 -34 q12 -13 26 0 q-14 13 -26 0Z M28 -34 l-9 -8 v16Z" fill="#FF8A3C" stroke="#C2540A" stroke-width="2"/><circle cx="44" cy="-36" r="2" fill="#1E2A4A"/></g>'; }],
    kinghill: ["park", function () { return '<path d="M-84 6 Q-50 -52 0 -54 Q50 -52 84 6Z" fill="#7CC95F" stroke="#4E9A3B" stroke-width="3"/>' + A9(0, -50, 0.42, mo(0, 0, 1) + '<path d="M-24 -86 L-28 -116 L-12 -102 L0 -122 L12 -102 L28 -116 L24 -86Z" fill="#FFD84D" stroke="#C99A00" stroke-width="4" stroke-linejoin="round"/>', "bob6v"); }],
    catin: ["room", function () { return '<rect x="-20" y="-84" width="56" height="84" fill="#A8DE8E" stroke="#8A5A20" stroke-width="5"/><path d="M36 -84 L62 -96 V10 L36 0Z" fill="#C98F4B" stroke="#8A5A20" stroke-width="3" stroke-linejoin="round"/><circle cx="55" cy="-40" r="3.5" fill="#FFD84D"/>' + ct(-2, 0.8, "bob6v") + K9("Kim", -60, null, "bob6v"); }],
    frogsnow: ["snow", function () { return A9(0, 0, 1.05, frog(0, 0, 1), "jump6v") + '<path d="M-86 -4 q14 -30 30 -4Z M52 -2 q14 -30 30 -2Z" fill="#fff" stroke="#8FB4D4" stroke-width="2"/>'; }],
    moonbig: ["night", function () { return '<circle cx="24" cy="-60" r="36" fill="#FFE68A" stroke="#E0B400" stroke-width="3"/><g fill="#F3D05A"><circle cx="12" cy="-70" r="7"/><circle cx="36" cy="-50" r="9"/><circle cx="34" cy="-78" r="5"/></g>' + K9("Ben", -54); }]

  };
  function back9(k) {
    if (k === "dark") return '<rect x="-100" y="-112" width="200" height="134" fill="#4A5578"/><rect x="-100" y="0" width="200" height="24" fill="#39415E"/><rect x="60" y="-96" width="28" height="30" fill="#1E2A4A" stroke="#8A97AD" stroke-width="3"/>';
    if (k === "night") return '<rect x="-100" y="-112" width="200" height="134" fill="#27336B"/>' + [[-70, -90], [-34, -72], [0, -98], [40, -84], [76, -96], [70, -56], [-80, -50]].map(function (p, i) { return gAt(p[0], p[1], 1, '<g class="tw9v" style="animation-delay:' + i * 0.2 + 's">' + star5(6, "#FFE68A", "#FFE68A") + "</g>"); }).join("") + '<path d="M-100 0 H100 V24 H-100Z" fill="#3F5B4A"/>';
    if (k === "snow") return '<rect x="-100" y="-112" width="200" height="134" fill="#C9DDF0"/><path d="M-100 -4 Q-40 -16 20 -5 T100 -8 V24 H-100Z" fill="#fff"/>';
    return back6({ bg: k === "rain" ? "park" : k, prop: k === "rain" ? "rain" : "" });
  }
  function pic9(id, x, y, s, k) {
    var v = V9[k], C = id + "c";
    return '<g id="' + id + '" transform="translate(' + x + " " + y + ") scale(" + s + ')"><defs><clipPath id="' + C + '"><rect x="-95" y="-110" width="190" height="126" rx="12"/></clipPath></defs><g class="pb6"><g clip-path="url(#' + C + ')">' + back9(v[0]) + v[1]() + (v[0] === "pool" ? '<g class="wvv"><path d="M-110 -14 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V30 H-110Z" fill="#4FA3E8"/></g>' : "") + '</g><rect x="-95" y="-110" width="190" height="126" rx="12" fill="none" stroke="#5B6B86" stroke-width="5"/></g></g>';
  }

  // a friend, feet at (0, 0), about 80 high at s = 1
  function fig12(id, w, s) { s = s || 1; return w === "frog" ? frog(0, 0, 1.15 * s) : w === "dog" ? dog(id, 0, 0, 0.92 * s) : w === "mo" ? mo(0, 0, 0.78 * s) : w === "cat" ? kitten(id, 0, 0, 1.05 * s) : w === "duck" ? duck(0, 0, 1.05 * s) : kid(id, 0, 0, 0.76 * s, KID6[w]); }
  pic9.fig12 = fig12; pic9.back9 = back9; return pic9;
  })();
  /* ===================== The Sentence Train: shared by the lesson and the games =====================
     A train faces LEFT (the first half of the sentence comes first). Wheels stand on y = TY.
     engine = a part that can stand alone (face, chimney, runs by itself). wagon = a because/when/if part (no chimney, sleepy, can not go).
     tr9(id, kind, cx, text, pic, o)  kind "E" | "W";  o.c colour 0-4 (engines), o.w width (default 214), o.s scale, o.deco extra drawing on the roof
     Move a car: tgo(id, dx, ms) from its own place; state classes on the car: "go" (wheels turn, smoke), "stuck" (wobbles), "asl" (asleep). */
  var TY = 284, TC9 = [["#E5533D", "#A32A18", "#FF8A73"], ["#2F86D6", "#1D5C9A", "#7DBDF2"], ["#2FB36B", "#16733F", "#7FDDA6"], ["#7A4FD8", "#4B2C9A", "#B49AF0"], ["#F0A000", "#A86A00", "#FFD36B"]];
  function tt9(t, x, y, fs, c, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="' + (w || 700) + '" fill="' + (c || "#1E2A4A") + '" style="font-family:Fredoka,sans-serif">' + t + "</text>"; }
  function tlen9(t) { return t.replace(/<[^>]+>/g, "").length; }
  function whl9(x, r, c) { return '<g transform="translate(' + x + " " + (TY - r) + ')"><g class="whl"><circle r="' + r + '" fill="#2B3A66" stroke="#1E2A4A" stroke-width="3"/><circle r="' + (r * 0.55).toFixed(1) + '" fill="' + c + '"/><path d="M0 ' + -r * 0.8 + " V" + r * 0.8 + " M" + -r * 0.8 + " 0 H" + r * 0.8 + '" stroke="#fff" stroke-width="2.5"/></g></g>'; }
  function tr9(id, kind, cx, text, pic, o) {
    o = o || {}; var w = o.w || 214, L = cx - w / 2, C = TC9[o.c || 0], E = kind === "E", h = "", fs = Math.min(21, (w - 20) / (tlen9(text || "") * 0.53 || 1)), px = E ? cx + (o.fl ? -21 : 21) : cx, ps = o.ps || (E ? 0.8 : 0.82);
    if (E) {
      // o.fl: the engine looks to the RIGHT, for a wagon that comes first in the sentence: the engine is still in front and pulls. o.fl = 2: it turns around as we watch
      if (o.fl) h += '<g transform="translate(' + 2 * cx + ' 0) scale(-1 1)"><g class="' + (o.fl > 1 ? "trn9" : "") + '">';
      h += '<g class="smk"><circle cx="' + (L + 25) + '" cy="96" r="9" fill="#fff" stroke="#8FA3C0" stroke-width="2"/><circle cx="' + (L + 34) + '" cy="82" r="12" fill="#fff" stroke="#8FA3C0" stroke-width="2"/></g>';
      h += '<path d="M' + (L + 15) + " 142 V114 H" + (L + 9) + " V104 H" + (L + 41) + " V114 H" + (L + 35) + ' V142Z" fill="' + C[1] + '" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/>';
      h += '<rect x="' + L + '" y="134" width="' + w + '" height="124" rx="18" fill="' + C[0] + '" stroke="#1E2A4A" stroke-width="3.5"/><rect x="' + (L + 6) + '" y="140" width="' + (w - 12) + '" height="9" rx="4.5" fill="' + C[2] + '"/>';
      // the face
      h += '<g class="tfc"><circle cx="' + (L + 15) + '" cy="172" r="7.5" fill="#fff" stroke="#1E2A4A" stroke-width="2"/><circle cx="' + (L + 33) + '" cy="172" r="7.5" fill="#fff" stroke="#1E2A4A" stroke-width="2"/><circle cx="' + (L + 13) + '" cy="173" r="3.4" fill="#1E2A4A"/><circle cx="' + (L + 31) + '" cy="173" r="3.4" fill="#1E2A4A"/><circle cx="' + (L + 23) + '" cy="185" r="6" fill="#FFD84D" stroke="#1E2A4A" stroke-width="2"/><path d="M' + (L + 13) + ' 197 q10 10 20 0" stroke="#1E2A4A" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
      h += '<path d="M' + (L + 2) + " 258 L" + (L - 13) + " 278 H" + (L + 26) + ' V258Z" fill="' + C[1] + '" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/>' + (o.fl ? "</g></g>" : "");
    } else {
      // a wagon is much smaller than an engine: it needs one. The words keep their size. o.shr: it starts as big as an engine and shrinks
      var bw = w * 0.6, B = cx - bw / 2;
      h += '<path d="M' + (L + 8) + " 262 H" + (L + w - 8) + '" stroke="#1E2A4A" stroke-width="6" stroke-linecap="round"/><g class="' + (o.shr ? "shr9" + (o.shr > 1 ? " late9" : "") : "") + '"><path d="M' + (B + 2) + " 178 H" + (B + bw - 2) + " L" + (B + bw - 7) + " 258 H" + (B + 7) + 'Z" fill="#E8B878" stroke="#8A5A20" stroke-width="3.5"/><path d="M' + (B + 4) + " 196 H" + (B + bw - 4) + " M" + (B + 5) + " 213 H" + (B + bw - 5) + '" stroke="#C99A4B" stroke-width="2.5"/><rect x="' + (B - 2) + '" y="171" width="' + (bw + 4) + '" height="10" rx="5" fill="#C98F4B" stroke="#8A5A20" stroke-width="3"/>' + (pic ? '<g class="tpc">' + pic9(id + "p", cx, 220, o.ps || 0.52, pic) + "</g>" : "") + "</g>";
    }
    if (pic && E) h += '<g class="tpc">' + pic9(id + "p", px, 214, ps, pic) + "</g>";
    h += '<g class="tbd">' + (text ? '<rect x="' + (L + 5) + '" y="230" width="' + (w - 10) + '" height="31" rx="8" fill="#FFF9E6" stroke="' + (E ? "#1E2A4A" : "#8A5A20") + '" stroke-width="3"/>' + tt9(text, cx, 245.5 + fs * 0.35, fs.toFixed(1), 0, 600) : "") + "</g>";
    var a = o.w && o.w < 150 ? [0.25, 0.75] : [0.17, 0.4, 0.63, 0.86]; if (!E) a = [0.29, 0.71];
    a.forEach(function (k) { h += whl9(L + w * k, E ? 14 : 11, E ? C[2] : "#E8B878"); });
    if (o.deco) h += '<g class="tdc" transform="translate(' + (cx + 21) + ' 134)">' + o.deco + "</g>";
    return '<g id="' + id + '" class="tmv" data-kind="' + kind + (o.fl ? '" data-fl="1' : "") + '" style="transform:translate(0px,0px)' + (o.s ? " scale(" + o.s + ")" : "") + '"><g class="tcar">' + h + "</g></g>";
  }
  // the hook between two cars; with a word it is a little sign on the hook
  function hook9(id, x, w) { return '<g id="' + id + '" class="tmv" style="transform:translate(0px,0px)"><path d="M' + (x - 30) + " 262 H" + (x + 30) + '" stroke="#1E2A4A" stroke-width="7" stroke-linecap="round"/><circle cx="' + (x - 22) + '" cy="262" r="6" fill="#C9D2DE" stroke="#1E2A4A" stroke-width="2.5"/><circle cx="' + (x + 22) + '" cy="262" r="6" fill="#C9D2DE" stroke="#1E2A4A" stroke-width="2.5"/>' + (w ? '<g class="pop"><path d="M' + x + ' 262 V236" stroke="#1E2A4A" stroke-width="5"/><rect x="' + (x - w.length * 7 - 12) + '" y="203" width="' + (w.length * 14 + 24) + '" height="36" rx="11" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3.5"/>' + tt9(w, x, 228.5, 23, "#1E2A4A", 800) + "</g>" : "") + "</g>"; }
  function tel9(id) { return document.getElementById(id); }
  // slide a car (or a hook) away from its own place, dx pixels; the wheels turn while it moves
  function tgo(id, dx, ms, dy) { var e = tel9(id); if (!e) return; e.style.transition = "transform " + ms + "ms cubic-bezier(.45,.05,.4,1)"; e.style.transform = "translate(" + dx + "px," + (dy || 0) + "px)"; e.classList.add("go"); setTimeout(function () { e.classList.remove("go"); }, ms); }
  function tset(id, c, on) { var e = tel9(id); if (e) e.classList.toggle(c, on !== false); }
  /* the land: sky, hills, grass and the track (y = TY). o.night, o.snow, o.gap */
  function land9(o) {
    o = o || {}; var h = '<rect id="sky" width="600" height="330" fill="' + (o.night ? "#26346B" : "#CDEBFF") + '"/>', i;
    if (o.night) for (i = 0; i < 14; i++) h += '<circle cx="' + (20 + i * 43) + '" cy="' + (18 + (i * 37) % 70) + '" r="2.4" fill="#FFE68A"/>';
    else h += '<g fill="#fff"><g transform="translate(74 40)"><ellipse rx="34" ry="13"/><circle cx="-12" cy="-10" r="13"/><circle cx="10" cy="-13" r="16"/></g><g transform="translate(520 34) scale(.85)"><ellipse rx="34" ry="13"/><circle cx="-12" cy="-10" r="13"/><circle cx="10" cy="-13" r="16"/></g></g>';
    h += '<path d="M0 214 Q90 128 190 204 Q290 118 400 200 Q500 134 600 206 V330 H0Z" fill="' + (o.snow ? "#E8F1FA" : "#A8DE8E") + '"/><path d="M0 244 Q150 204 310 238 Q460 208 600 240 V330 H0Z" fill="' + (o.snow ? "#fff" : "#7CCB6B") + '"/>';
    return h + (o.notrack ? "" : track9(-10, 610));
  }
  function track9(a, b) { var h = "", x; for (x = a; x < b; x += 26) h += '<rect x="' + x + '" y="' + (TY + 3) + '" width="13" height="11" rx="2" fill="#A86F36" stroke="#8A5A20" stroke-width="1.5"/>'; return "<g>" + h + '<path d="M' + a + " " + (TY + 2) + " H" + b + '" stroke="#5B6B86" stroke-width="5"/></g>'; }
  // a station with its name; k: "simple" one engine, "compound" two engines, "complex" engine + wagon
  var KC9 = { simple: ["#2F86D6", "#DCE9FF", "Simple", "简单句"], compound: ["#C23A6B", "#FFE0EA", "Compound", "并列句"], complex: ["#0E7C86", "#D6F3F5", "Complex", "复合句"] };
  function mini9(k, x, y, s, fl) { function en(a, c) { return '<g transform="translate(' + a + ' 0)"><path d="M-10 -20 v-8 h6 v8Z" fill="' + TC9[c][1] + '"/><rect x="-14" y="-20" width="28" height="16" rx="4" fill="' + TC9[c][0] + '" stroke="#1E2A4A" stroke-width="2"/><circle cx="-7" cy="-3" r="4" fill="#1E2A4A"/><circle cx="7" cy="-3" r="4" fill="#1E2A4A"/></g>'; } function wa(a) { return '<g transform="translate(' + a + ' 0)"><path d="M-14 -5 H-8" stroke="#1E2A4A" stroke-width="3"/><rect x="-9" y="-13" width="18" height="10" rx="2" fill="#E8B878" stroke="#8A5A20" stroke-width="2"/><circle cx="-5" cy="-2.5" r="3" fill="#1E2A4A"/><circle cx="5" cy="-2.5" r="3" fill="#1E2A4A"/></g>'; } var hk = '<path d="M-5 -8 h10" stroke="#1E2A4A" stroke-width="3"/>'; return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + (fl ? '<g transform="scale(-1 1)">' + hk + en(-19, 1) + wa(18) + "</g>" : k === "simple" ? en(0, 1) : k === "compound" ? hk + en(-19, 0) + en(19, 2) : hk + en(-19, 1) + wa(18)) + "</g>"; }
  function stat9(id, k, x, y, s) { var K = KC9[k]; return '<g id="' + id + '" data-k="' + k + '" transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g><rect x="-62" y="-58" width="124" height="58" rx="4" fill="' + K[1] + '" stroke="' + K[0] + '" stroke-width="3.5"/><path d="M-74 -56 L0 -92 L74 -56Z" fill="' + K[0] + '" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/>' + tt9(K[2], 0, -37, 21, K[0], 800) + mini9(k, 0, -4, 0.98) + "</g></g>"; }
  // Mo in the driver's cap (feet at 0,0)
  function cap9t(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-17 0 Q-18 -18 0 -19 Q18 -18 17 0Z" fill="#2F6FD6" stroke="#1D3F86" stroke-width="2.5"/><path d="M-20 1 Q-2 -7 18 0 L15 5 Q-2 -1 -22 6Z" fill="#1D3F86"/><circle cy="-10" r="4" fill="#FFD84D"/></g>'; }
  // the whistle rope the child pulls (id for tapping)
  function rope9(id, x) { return '<g id="' + id + '" class="rope9"><path d="M' + x + ' 0 V60" stroke="#8A5A20" stroke-width="5"/><g transform="translate(' + x + ' 60)"><path d="M-9 0 H9 L17 26 Q0 36 -17 26Z" fill="#FFD84D" stroke="#A86A00" stroke-width="3" stroke-linejoin="round"/><circle cy="33" r="5" fill="#A86A00"/></g></g>'; }
  function mudpit9(x) { return '<path d="M' + (x - 74) + ' 292 q74 -30 148 0 q-10 26 -74 26 q-64 0 -74 -26Z" fill="#7A4A1A" stroke="#5B3512" stroke-width="3"/><g fill="#A8703A"><circle class="flt" cx="' + (x - 26) + '" cy="296" r="6"/><circle class="flt" style="animation-delay:.6s" cx="' + (x + 24) + '" cy="300" r="8"/></g>'; }
  function hay9(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-46 0 Q-44 -50 0 -52 Q44 -50 46 0Z" fill="#F2C84B" stroke="#B88A12" stroke-width="3"/><path d="M-30 -8 l12 -22 M-8 -6 l4 -30 M14 -8 l-2 -26 M32 -8 l-10 -22 M-20 -36 l10 -8 M10 -40 l12 6" stroke="#B88A12" stroke-width="3" stroke-linecap="round"/></g>'; }
  /* ===================== Bolt's Movie House: shared by the lesson and the games =====================
     A title is a list of words. want10(words, i) knows the rule: first and last word big; stars (nouns, verbs, adjectives, pronouns ...) big; little words small in the middle.
     Before an answer every word looks the same (plain tile). After it: "star" (sunglasses, gold), "help" (a small blue helper with hands), "bad" (a smoking bulb). */
  var LIT10 = ["a", "an", "the", "and", "but", "or", "of", "in", "on", "at", "to", "for"];
  function bare10(w) { return w.replace(/[^A-Za-z']/g, ""); }
  function low10(w) { return w.toLowerCase(); }
  function cap10(w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }
  function isLit10(w) { return LIT10.indexOf(bare10(w).toLowerCase()) >= 0; }
  function want10(ws, i) { var y = i === 0 ? "first" : i === ws.length - 1 ? "last" : isLit10(ws[i]) ? "little" : "star"; return { big: y !== "little", why: y, t: y === "little" ? low10(ws[i]) : cap10(ws[i]) }; }
  function title10(ws) { return ws.map(function (w, i) { return want10(ws, i).t; }).join(" "); }
  function wid10(t, fs) { return Math.max(fs * 1.5, t.length * fs * 0.6 + fs * 0.75); }
  // places for the words: one line, or two when they do not fit; returns [{x, y, w, fs}] (middle of each tile)
  function lay10(ws, cx, cy, maxW, fs, gap, lh) {   // lh = line height in letters; give 2.7 when the words will wear sunglasses
    gap = gap == null ? 10 : gap; var W, n = ws.length, lines, k, best;
    function sum(a, b) { var t = 0; for (var i = a; i < b; i++) t += W[i] + (i > a ? gap : 0); return t; }
    for (;;) { W = ws.map(function (w) { return wid10(w, fs); }); if (sum(0, n) <= maxW) { lines = [[0, n]]; break; } best = 0; for (k = 1; k < n; k++) if (!best || Math.max(sum(0, k), sum(k, n)) < Math.max(sum(0, best), sum(best, n))) best = k; if (best && Math.max(sum(0, best), sum(best, n)) <= maxW) { lines = [[0, best], [best, n]]; break; } fs *= 0.93; }
    var out = [], H = fs * (lh || 2.05); lines.forEach(function (l, j) { var x = cx - sum(l[0], l[1]) / 2, y = cy + (j - (lines.length - 1) / 2) * H; for (var i = l[0]; i < l[1]; i++) { out[i] = { x: x + W[i] / 2, y: y, w: W[i], fs: fs, line: j }; x += W[i] + gap; } });
    return out;
  }
  // the inside of one word tile. st: "" plain | "on" lit | "star" | "help" | "bad" | "ask" (the word in question)
  function face10(t, p, st) {
    var w = p.w, h = p.fs * 1.55, C = { "": ["#FFF9E6", "#1E2A4A", "#1E2A4A"], on: ["#FFE68A", "#C97A00", "#1E2A4A"], star: ["#FFD84D", "#C97A00", "#1E2A4A"], help: ["#BFE0FF", "#2F6FD6", "#1D3F86"], bad: ["#C9D2DE", "#5B6B86", "#4A5878"], ask: ["#fff", "#7A4FD8", "#4B2C9A"] }[st || ""], a = "", b = "";
    if (st === "star") {
      a = '<path d="M' + -w * 0.22 + " " + h / 2 + " v13 h-7 M" + w * 0.22 + " " + h / 2 + ' v13 h7" stroke="#1E2A4A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      b = '<g transform="translate(0 ' + (-h / 2 - 5) + ')"><g class="shd10"><path d="M-22 -6 H22" stroke="#1E2A4A" stroke-width="4"/><path d="M-20 -7 H-2 V1 Q-4 8 -11 8 Q-19 8 -20 1Z M2 -7 H20 V1 Q19 8 11 8 Q4 8 2 1Z" fill="#1E2A4A"/><path d="M-16 -3 l5 0 M6 -3 l5 0" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g></g>';
    } else if (st === "help") {
      a = '<path d="M' + -w * 0.2 + " " + h / 2 + " v9 M" + w * 0.2 + " " + h / 2 + ' v9" stroke="#1D3F86" stroke-width="4" stroke-linecap="round"/><path d="M' + -w / 2 + " 5 h-7 M" + w / 2 + ' 5 h7" stroke="#1D3F86" stroke-width="5" stroke-linecap="round"/>';
      b = '<g transform="translate(0 ' + (-h / 2 - 1) + ')"><circle cx="-7" r="5" fill="#fff" stroke="#1D3F86" stroke-width="2"/><circle cx="7" r="5" fill="#fff" stroke="#1D3F86" stroke-width="2"/><circle cx="-7" cy="1" r="2" fill="#1E2A4A"/><circle cx="7" cy="1" r="2" fill="#1E2A4A"/></g>';
    } else if (st === "bad") b = '<g fill="#8A97AD" stroke="#5B6B86" stroke-width="2"><circle class="flt" cx="-6" cy="' + (-h / 2 - 8) + '" r="7"/><circle class="flt" style="animation-delay:.4s" cx="7" cy="' + (-h / 2 - 18) + '" r="9"/></g>';
    return a + '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="' + p.fs * 0.32 + '" fill="' + C[0] + '" stroke="' + C[1] + '" stroke-width="3.5"/>' + tt9(t, 0, p.fs * 0.35, p.fs.toFixed(1), C[2], 700) + b;
  }
  function word10(id, t, p, st, cl) { return '<g id="' + id + '" class="mv tw10 ' + (cl || "") + '" data-w="' + t + '" style="transform:translate(' + p.x.toFixed(1) + "px," + p.y.toFixed(1) + 'px)"><g id="' + id + 'b">' + face10(t, p, st) + "</g></g>"; }
  function row10(pre, ws, L, st, cl) { return ws.map(function (t, i) { return word10(pre + i, t, L[i], st, cl); }).join(""); }
  function wset10(id, t, p, st, anim) { var e = tel9(id + "b"); if (!e) return; e.innerHTML = '<g class="' + (anim || (st === "star" || st === "on" ? "grw10" : st === "help" ? "shk10" : st === "bad" ? "jit10" : "")) + '">' + face10(t, p, st) + "</g>"; }
  // the sign with bulbs all round; on = lit
  function bulbs10(x, y, w, h, on) { var o = "", n = Math.round(w / 26), m = Math.max(1, Math.round(h / 26)), i, c = 0; function b(a, d) { o += '<circle class="blb" cx="' + a.toFixed(1) + '" cy="' + d.toFixed(1) + '" r="5" style="animation-delay:' + (c++ % 2 ? 0.4 : 0) + 's"/>'; } for (i = 0; i <= n; i++) { b(x + w * i / n, y); b(x + w * i / n, y + h); } for (i = 1; i < m; i++) { b(x, y + h * i / m); b(x + w, y + h * i / m); } return o; }
  function marq10(id, x, y, w, h, on) { return '<g id="' + id + '" class="mrq10' + (on ? " lit" : "") + '"><rect x="' + (x - 9) + '" y="' + (y - 9) + '" width="' + (w + 18) + '" height="' + (h + 18) + '" rx="16" fill="#C23A4B" stroke="#7A1F2C" stroke-width="4"/><rect class="mrf" x="' + (x + 9) + '" y="' + (y + 9) + '" width="' + (w - 18) + '" height="' + (h - 18) + '" rx="9"/>' + bulbs10(x, y, w, h) + "</g>"; }
  // the street at night with the Movie House. The sign hangs at y 34-150; the ground is y = 300. o.sign: words area drawn by marq10("mq", ...)
  function street10(o) {
    o = o || {}; var h = '<rect width="600" height="330" fill="#26346B"/>', i;
    for (i = 0; i < 12; i++) h += '<circle cx="' + (14 + i * 52) + '" cy="' + (12 + (i * 29) % 40) + '" r="2.4" fill="#FFE68A"/>';
    h += '<path d="M0 140 H54 V96 H92 V300 H0Z M600 120 H560 V84 H512 V300 H600Z" fill="#33437F"/><g fill="#FFD84D">' + [[14, 160], [38, 160], [64, 122], [14, 196], [64, 160], [530, 106], [566, 142], [530, 142], [580, 178]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="12" height="15"/>'; }).join("") + "</g>";
    h += '<rect x="72" y="120" width="456" height="180" fill="#8C5BC9" stroke="#4B2C9A" stroke-width="4"/><path d="M72 158 H528" stroke="#4B2C9A" stroke-width="4"/><rect x="0" y="298" width="600" height="32" fill="#4A5578"/><rect x="0" y="296" width="600" height="5" fill="#8A97AD"/>';
    // two poster frames and the door
    h += '<g id="door10"><rect x="246" y="196" width="108" height="102" fill="#3A2A6B" stroke="#FFD84D" stroke-width="5"/><path d="M300 198 V298" stroke="#FFD84D" stroke-width="4"/><circle cx="290" cy="250" r="4" fill="#FFD84D"/><circle cx="310" cy="250" r="4" fill="#FFD84D"/></g><path d="M252 298 H348 L372 330 H228Z" fill="#E5533D"/>';
    return h;
  }
  // inside: curtains left and right, wooden stage with the red carpet; ground y = 296
  function hall10() { return '<rect width="600" height="330" fill="#3A2A6B"/><rect y="262" width="600" height="68" fill="#C98F4B"/><path d="M0 262 H600" stroke="#8A5A20" stroke-width="4"/><path d="M0 0 H72 Q60 130 0 262Z M600 0 H528 Q540 130 600 262Z" fill="#C23A4B" stroke="#7A1F2C" stroke-width="3"/><path d="M22 0 Q22 120 0 210 M48 0 Q42 120 8 240 M578 0 Q578 120 600 210 M552 0 Q558 120 592 240" stroke="#7A1F2C" stroke-width="3" fill="none"/><path d="M0 0 H600 V18 ' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function () { return "q-30 22 -60 0"; }).join(" ") + 'Z" fill="#E5533D" stroke="#7A1F2C" stroke-width="3"/>'; }
  // the screen: curtains that open. x = middle, y = top; open10(id) opens them. The frame is 230 x 150 at s = 1
  function screen10(id, x, y, s, k, open) { return '<g id="' + id + '" class="scn10' + (open ? " opn" : "") + '" transform="translate(' + x + " " + y + ") scale(" + s + ')"><rect x="-116" y="-2" width="232" height="154" rx="8" fill="#1E2A4A" stroke="#FFD84D" stroke-width="5"/><g id="' + id + 'p">' + (k ? pic9(id + "q", 0, 131, 1.12, k) : "") + '</g><clipPath id="' + id + 'k"><rect x="-109" y="5" width="218" height="140"/></clipPath><g clip-path="url(#' + id + 'k)"><g class="cul"><path d="M-110 4 H1 V146 H-110Z" fill="#C23A4B" stroke="#7A1F2C" stroke-width="3"/><path d="M-84 4 V146 M-56 4 V146 M-28 4 V146" stroke="#7A1F2C" stroke-width="3"/></g><g class="cur"><path d="M-1 4 H110 V146 H-1Z" fill="#C23A4B" stroke="#7A1F2C" stroke-width="3"/><path d="M84 4 V146 M56 4 V146 M28 4 V146" stroke="#7A1F2C" stroke-width="3"/></g></g></g>'; }
  function open10(id, on) { var e = tel9(id); if (e) e.classList.toggle("opn", on !== false); }
  function film10(id, k) { var e = tel9(id + "p"); if (e) e.innerHTML = k ? pic9(id + "q", 0, 131, 1.12, k) : ""; }
  // a paper poster; x = middle, y = top, 190 x 236 at s = 1; the title words are drawn by the page (row10) in the strip y 14-76
  function poster10(id, x, y, s, k) { return '<g id="' + id + '" transform="translate(' + x + " " + y + ") scale(" + s + ')"><rect x="-122" y="0" width="244" height="232" rx="8" fill="#FFF1C7" stroke="#8A5A20" stroke-width="4"/><circle cy="9" r="5" fill="#E5533D"/>' + (k ? pic9(id + "q", 0, 206, 1.08, k) : "") + "</g>"; }
  // the electric lever; class "dwn" pulls it
  function lever10(id, x, y) { return '<g id="' + id + '" class="lvr10" transform="translate(' + x + " " + y + ')"><rect x="-24" y="-46" width="48" height="62" rx="9" fill="#5B6B86" stroke="#1E2A4A" stroke-width="3.5"/><rect x="-5" y="-36" width="10" height="42" rx="5" fill="#1E2A4A"/><g class="arm"><path d="M0 -14 L0 -46" stroke="#C9D2DE" stroke-width="8" stroke-linecap="round"/><circle cy="-52" r="13" fill="#E5533D" stroke="#A32A18" stroke-width="3"/></g><path d="M-3 8 L-8 16 H0 L-3 24" stroke="#FFD84D" stroke-width="3" fill="none"/></g>'; }
  // the magic step at both ends of the line: whoever stands on it grows
  function step10(id, x, y, w) { w = w || 76; return '<g id="' + id + '" class="stp10" transform="translate(' + x + " " + y + ')"><rect x="' + -w / 2 + '" y="0" width="' + w + '" height="24" rx="6" fill="#2FB36B" stroke="#16733F" stroke-width="3.5"/><path d="M-9 17 L0 7 L9 17" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
  // a ray of light (solid pale yellow, drawn behind the word)
  function spot10(id, x, y, w, c) { return '<g id="' + id + '" class="pop"><path d="M' + (x - 9) + " 0 H" + (x + 9) + " L" + (x + w / 2) + " " + y + " H" + (x - w / 2) + 'Z" fill="' + (c || "#6B5A9E") + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + w / 2 + '" ry="9" fill="#FFE68A"/></g>'; }
  function usher10(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><rect x="-16" y="-17" width="32" height="17" rx="4" fill="#E5533D" stroke="#7A1F2C" stroke-width="2.5"/><path d="M-16 -5 H16" stroke="#FFD84D" stroke-width="4"/><circle cy="-19" r="3.5" fill="#FFD84D" stroke="#C99A00" stroke-width="1.5"/></g>'; }
  // Mo in the usher's hat; feet at (0, 0)
  function mou10(s) { return '<g transform="scale(' + (s || 1) + ')">' + mo(0, 0, 1) + usher10(0, -88, 1.1) + "</g>"; }
  // the clapperboard; class "clp" snaps it
  function clap10(id, x, y, s, t) { return '<g id="' + id + '" class="cpb10" transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><rect x="-46" y="-26" width="92" height="56" rx="5" fill="#1E2A4A" stroke="#fff" stroke-width="3"/>' + tt9(t || "Action!", 0, 10, 20, "#FFD84D", 800) + '<g class="arm"><path d="M-46 -28 H46 V-42 H-46Z" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><path d="M-40 -28 l10 -14 h14 l-10 14Z M-10 -28 l10 -14 h14 l-10 14Z M20 -28 l10 -14 h12 l-8 14Z" fill="#1E2A4A"/></g></g>'; }
  function popcorn10(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g fill="#FFF1C7" stroke="#C99A00" stroke-width="2"><circle cx="-13" cy="-42" r="9"/><circle cx="0" cy="-49" r="10"/><circle cx="13" cy="-42" r="9"/></g><path d="M-22 -38 H22 L15 0 H-15Z" fill="#fff" stroke="#A32A18" stroke-width="3" stroke-linejoin="round"/><path d="M-13 -37 l3 36 M0 -37 V-1 M13 -37 l-3 36" stroke="#E5533D" stroke-width="6"/></g>'; }
  /* ===================== Bolt's Post Office: shared by the lesson and the games =====================
     An address goes from small to big: street → city → state (+ ZIP code). A comma stands wherever the place gets bigger:
     after the street and after the city. Never between the number and the street name, never between the state and the ZIP code.
     adr12({pre, st, ci, sa, zp, end}) → { ws: words, kd: kind of each word (""/st/ci/sa/zp), cm: comma wanted after word i?, full: text }.
     Before an answer every gap looks the same. Colours of the kinds are for teaching and for after the answer only. */
  var KC12 = { st: ["#FFE1C4", "#D9621A", "#8A3A06"], ci: ["#CFE6FF", "#2F6FD6", "#1D3F86"], sa: ["#CDF2DA", "#1F8F55", "#0F5C34"], zp: ["#E6DAFF", "#6C4BD8", "#432A9C"], "": ["#FFF9E6", "#1E2A4A", "#1E2A4A"] };
  var KN12 = { st: ["street", "街道"], ci: ["city", "城市"], sa: ["state", "州"], zp: ["ZIP code", "邮编"] };
  function adr12(a) {
    var ws = [], kd = [], cm = [], ps = [["", a.pre], ["st", a.st], ["ci", a.ci], ["sa", a.sa], ["zp", a.zp]].filter(function (p) { return p[1]; });
    ps.forEach(function (p) { var w = p[1].split(" "); w.forEach(function (t, i) { ws.push(t); kd.push(p[0]); cm.push(i === w.length - 1 && (p[0] === "st" || p[0] === "ci")); }); });
    cm[cm.length - 1] = false; if (a.end) ws[ws.length - 1] += a.end;
    return { ws: ws, kd: kd, cm: cm, full: text12(ws, cm) };
  }
  function text12(ws, cm) { return ws.map(function (w, i) { return w + (cm[i] ? "," : ""); }).join(" "); }
  function wid12(t, fs) { var w = 0, i, c; for (i = 0; i < t.length; i++) { c = t.charAt(i); w += /[mwMW]/.test(c) ? 0.9 : /[ilItf.,'r]/.test(c) ? 0.42 : /[A-Z0-9]/.test(c) ? 0.68 : 0.58; } return Math.max(fs * 1.25, w * fs + fs * 0.62); }
  // places for the words on one or two roads. ys = middle of the word tiles on each road. Every gap has the same width.
  // returns { p: [{x, y, w, fs, row}], g: [{x, y, row}] } (g[i] = the gap after word i), rows
  // brk = the first word of the second road (break before the city or before the number, never inside "12 Hill Street")
  function lay12(ws, ys, maxW, fs, gap, left, brk) {
    var n = ws.length, W, k, best, rows, f0 = fs; gap = gap || 34;
    function sum(a, b) { var t = 0; for (var i = a; i < b; i++) t += W[i] + (i > a ? gap : 0); return t; }
    for (;;) { W = ws.map(function (w) { return wid12(w, fs); }); if (ys.length === 1) { if (sum(0, n) <= maxW) { rows = [[0, n]]; break; } } else { best = brk || 0; if (!brk) for (k = 1; k < n; k++) if (!best || Math.max(sum(0, k) + gap, sum(k, n)) < Math.max(sum(0, best) + gap, sum(best, n))) best = k; if (Math.max(sum(0, best) + gap, sum(best, n)) <= maxW) { rows = [[0, best], [best, n]]; break; } } fs *= 0.96; if (fs < 8) { rows = [[0, n]]; break; } }
    var P = [], G = []; rows.forEach(function (r, j) { var tail = j < rows.length - 1 ? gap : 0, x = left != null ? left : 300 - (sum(r[0], r[1]) + tail) / 2; for (var i = r[0]; i < r[1]; i++) { P[i] = { x: x + W[i] / 2, y: ys[j], w: W[i], fs: fs, row: j }; x += W[i]; G[i] = { x: x + gap / 2, y: ys[j], row: j }; x += gap; } });
    return { p: P, g: G, rows: rows.length, fs: fs };
  }
  // one word on a road sign. k = kind (colour) or ""; st "bad" = grey and shaking
  function sign12(id, t, p, k, cl, st) { var c = st === "bad" ? ["#C9D2DE", "#5B6B86", "#4A5878"] : KC12[k || ""], h = p.fs * 1.55; return '<g id="' + id + '" class="mv ' + (cl || "") + '" data-w="' + t + '" style="transform:translate(' + p.x.toFixed(1) + "px," + p.y.toFixed(1) + 'px)"><g id="' + id + 'b"><rect x="' + -p.w / 2 + '" y="' + -h / 2 + '" width="' + p.w + '" height="' + h + '" rx="' + p.fs * 0.3 + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3.5"/>' + tt9(t, 0, p.fs * 0.35, p.fs.toFixed(1), c[2], 700) + "</g></g>"; }
  function signs12(pre, A, L, col, cl) { return A.ws.map(function (t, i) { return sign12(pre + i, t, L.p[i], col ? A.kd[i] : "", cl); }).join(""); }
  function paint12(id, t, p, k, st, anim) { var e = tel9(id), h; if (!e) return; h = sign12("zz", t, { x: 0, y: 0, w: p.w, fs: p.fs }, k, "", st).replace(/^<g[^>]*><g[^>]*>/, "").replace(/<\/g><\/g>$/, ""); e.innerHTML = '<g id="' + id + 'b"><g class="' + (anim === undefined ? (st === "bad" ? "jit10" : "grw12") : anim) + '">' + h + "</g></g>"; }
  // an empty gap: the same round spot in the road for every gap (r = finger area)
  function gap12(id, g, cl) { return '<g id="' + id + '" class="' + (cl || "tapc") + '" transform="translate(' + g.x.toFixed(1) + " " + g.y + ')"><rect x="-24" y="-34" width="48" height="84" fill="#fff" fill-opacity="0"/><circle cy="13" r="10" fill="#fff" stroke="#8A97AD" stroke-width="3.5"/></g>'; }

  // Comma: a blue comma with a face. (0, 0) = middle of the head; about 24 wide and 44 high at s = 1. mood: "" happy | "o" surprised | "z" asleep
  function com12(s, mood) {
    return '<g transform="scale(' + (s || 1) + ')"><path d="M13 -2 A13 13 0 1 0 1 11 Q2 21 -9 29 Q14 24 13 -2Z" fill="#2F6FD6" stroke="#1D3F86" stroke-width="3" stroke-linejoin="round"/>' +
      (mood === "z" ? '<path d="M-8 -3 h6 M2 -3 h6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>' : '<circle cx="-4.5" cy="-4" r="4.4" fill="#fff"/><circle cx="5" cy="-4" r="4.4" fill="#fff"/><circle cx="-3.8" cy="-3.4" r="2.1" fill="#1E2A4A"/><circle cx="5.7" cy="-3.4" r="2.1" fill="#1E2A4A"/>') +
      (mood === "o" ? '<ellipse cy="5.4" rx="2.6" ry="3.2" fill="#fff"/>' : '<path d="M-4 3.6 q4 4.4 8 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>') + "</g>";
  }
  function comma12(id, x, y, s, mood, cl) { return '<g id="' + id + '" class="mv ' + (cl || "") + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + com12(s, mood) + "</g></g>"; }
  // Comma standing in gap g (its head at the foot of the letters, its tail down to the road)
  function inGap12(id, g, s, cl, mood) { return comma12(id, +g.x.toFixed(1), g.y + 12, s || 0.95, mood, cl); }

  // the mail truck, facing right, wheels on (0, 0), 112 long and 66 high at s = 1. class drv12 = wheels turn; brk12 = it brakes (nose dips)
  function truck12(id, x, y, s, o) {
    o = o || {}; function wh(a) { return '<g transform="translate(' + a + ' -11)"><circle r="12" fill="#1E2A4A"/><circle r="6" fill="#C9D2DE"/><g class="whl12"><path d="M-6 0 H6 M0 -6 V6" stroke="#1E2A4A" stroke-width="2.5"/></g></g>'; }
    return '<g id="' + id + '" class="mv ' + (o.cl || "") + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g transform="scale(' + (s || 1) * (o.fl ? -1 : 1) + " " + (s || 1) + ')">' +
      '<path d="M-58 -64 H14 V-12 H-58Z" fill="#fff" stroke="#1D3F86" stroke-width="3.5" stroke-linejoin="round"/><path d="M-56 -30 H14 V-22 H-56Z" fill="#E5533D"/><path d="M14 -52 H36 L52 -32 V-12 H14Z" fill="#2F6FD6" stroke="#1D3F86" stroke-width="3.5" stroke-linejoin="round"/><path d="M20 -46 H34 L45 -32 H20Z" fill="#DDF3FF" stroke="#1D3F86" stroke-width="2.5"/>' +
      (o.empty ? "" : '<g transform="translate(30 -29)"><circle cx="-8" cy="-10" r="5.5" fill="#B9C0CC" stroke="#8A93A5" stroke-width="1.5"/><circle cx="7" cy="-10" r="5.5" fill="#B9C0CC" stroke="#8A93A5" stroke-width="1.5"/><circle cy="-3" r="8.5" fill="#B9C0CC"/><circle cx="-2" cy="-4" r="1.6" fill="#1E2A4A"/><circle cx="4" cy="-4" r="1.6" fill="#1E2A4A"/><circle cx="2" cy="-.5" r="1.8" fill="#FF7FA5"/><path d="M-8 -9 Q0 -17 8 -9Z" fill="#2F6FD6" stroke="#1D3F86" stroke-width="1.5"/></g>') +
      '<g transform="translate(-22 -46)"><rect x="-15" y="-10" width="30" height="20" rx="2.5" fill="#FFF1C7" stroke="#C97A00" stroke-width="2.5"/><path d="M-15 -9 L0 3 L15 -9" fill="none" stroke="#C97A00" stroke-width="2.5"/></g><circle cx="50" cy="-19" r="3.5" fill="#FFD84D" stroke="#C97A00" stroke-width="1.5"/>' + wh(-36) + wh(32) + "</g></g></g>";
  }
  // a road across the stage; y = where the wheels stand
  function road12(y, x1, x2) { x1 = x1 == null ? 0 : x1; x2 = x2 == null ? 600 : x2; var i, h = '<rect x="' + x1 + '" y="' + (y - 7) + '" width="' + (x2 - x1) + '" height="24" fill="#5B6B86"/><path d="M' + x1 + " " + (y - 7) + " H" + x2 + " M" + x1 + " " + (y + 17) + " H" + x2 + '" stroke="#3E4B66" stroke-width="3"/>'; for (i = x1 + 14; i < x2 - 20; i += 44) h += '<rect x="' + i + '" y="' + (y + 3) + '" width="22" height="4" rx="2" fill="#FFE68A"/>'; return h; }
  // sky, hills and the little town behind the roads. o.sky = only sky and grass
  function land12(o) { o = o || {}; var g = o.g || 190, h = '<rect width="600" height="330" fill="#CFEFFF"/><circle cx="548" cy="38" r="21" fill="#FFD84D"/>'; if (!o.sky) h += '<g fill="#B5D9F2" stroke="#8DBCDD" stroke-width="2"><rect x="20" y="' + (g - 62) + '" width="34" height="70"/><rect x="58" y="' + (g - 40) + '" width="42" height="50"/><rect x="498" y="' + (g - 52) + '" width="36" height="60"/><rect x="540" y="' + (g - 76) + '" width="32" height="84"/></g>'; return h + '<path d="M0 ' + g + " Q100 " + (g - 30) + " 220 " + (g - 4) + " T440 " + (g - 8) + " T600 " + (g - 12) + ' V330 H0Z" fill="#A6DE8C"/><path d="M0 ' + (g + 24) + " Q160 " + (g + 2) + " 320 " + (g + 22) + " T600 " + (g + 14) + ' V330 H0Z" fill="#8FD07A"/>'; }
  // a house, 96 wide and 112 high at s = 1, its step on (0, 0). o: col, roof, num (number plate), who (drawing behind the door, feet at 0,0). class opn = the door opens
  function house12(id, x, y, s, o) {
    o = o || {}; var c = o.col || "#FFD0B0";
    return '<g id="' + id + '" class="hs12' + (o.open ? " opn" : "") + '" transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><rect x="-46" y="-72" width="92" height="72" fill="' + c + '" stroke="#5B3A1E" stroke-width="3.5"/><path d="M-56 -70 L0 -116 L56 -70Z" fill="' + (o.roof || "#C9553B") + '" stroke="#5B3A1E" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<rect x="-38" y="-56" width="20" height="20" fill="#DDF3FF" stroke="#5B3A1E" stroke-width="2.5"/><path d="M-28 -56 V-36 M-38 -46 H-18" stroke="#5B3A1E" stroke-width="2"/><clipPath id="' + id + 'k"><rect x="-10" y="-58" width="46" height="58"/></clipPath><rect x="-10" y="-58" width="46" height="58" fill="#4A2C14"/><g clip-path="url(#' + id + 'k)"><g id="' + id + 'w">' + (o.who ? '<g transform="translate(13 0)">' + o.who + "</g>" : "") + '</g></g><g class="dor12"><rect x="-10" y="-58" width="46" height="58" fill="#8A5A20" stroke="#5B3A1E" stroke-width="3"/><circle cx="28" cy="-28" r="3.5" fill="#FFD84D"/></g>' +
      (o.num ? '<g transform="translate(0 -84)"><rect x="-19" y="-13" width="38" height="24" rx="5" fill="#fff" stroke="#5B3A1E" stroke-width="2.5"/>' + tt9(o.num, 0, 5.5, 17, "#1E2A4A", 800) + "</g>" : "") + "</g>";
  }
  function open12(id, on) { var e = tel9(id); if (e) e.classList.toggle("opn", on !== false); }
  // an envelope, 230 x 140 at s = 1, middle at (0, 0). Write on it in front of x -98 .. 60; the stamp is top right. o.stamp = drawing or "" ; o.mark = postmark
  function env12(id, x, y, s, o) { o = o || {}; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g transform="scale(' + (s || 1) + ')"><rect x="-115" y="-70" width="230" height="140" rx="7" fill="#FFF9E6" stroke="#C97A00" stroke-width="4"/><path d="M-113 -68 L-60 -26 M113 -68 L60 -26" stroke="#EBCB8B" stroke-width="3" fill="none"/>' + stamp12(84, -44, 0.9, o.stamp) + '<g id="' + id + 'm">' + (o.mark ? mark12(54, -44, 0.9) : "") + "</g></g></g></g>"; }
  function stamp12(x, y, s, k) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><rect x="-19" y="-22" width="38" height="44" rx="2" fill="#fff" stroke="#5B6B86" stroke-width="2"/><rect x="-14" y="-17" width="28" height="34" fill="' + ({ star: "#FFE0EA", sun: "#CFEFFF", frog: "#DFF5E7", heart: "#FFF1C7" }[k || "star"] || "#FFE0EA") + '"/>' + (k === "sun" ? '<circle r="9" fill="#FFB62E"/><path d="M0 -15 V-11 M0 15 V11 M-13 0 H-11 M13 0 H11" stroke="#FFB62E" stroke-width="3"/>' : k === "frog" ? '<g transform="translate(0 9) scale(.42)">' + frog(0, 0, 1) + "</g>" : k === "heart" ? '<path d="M0 10 C-14 -1 -9 -12 0 -4 C9 -12 14 -1 0 10Z" fill="#E5533D"/>' : star5(10)) + "</g>"; }
  function mark12(x, y, s) { return '<g transform="translate(' + x + " " + y + ") rotate(-12) scale(" + (s || 1) + ')" fill="none" stroke="#C23A4B" stroke-width="3"><circle r="20"/><circle r="13"/><path d="M20 -7 q8 -5 14 0 t14 0 M20 2 q8 -5 14 0 t14 0 M20 11 q8 -5 14 0 t14 0"/></g>'; }
  // the big rubber stamp that prints the postmark
  function rubber12(id, x, y, s) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g transform="scale(' + (s || 1) + ')"><path d="M-8 -52 H8 V-18 H-8Z" fill="#8A5A20" stroke="#5B3A1E" stroke-width="3"/><circle cy="-56" r="12" fill="#C98F4B" stroke="#5B3A1E" stroke-width="3"/><rect x="-26" y="-20" width="52" height="14" rx="4" fill="#C98F4B" stroke="#5B3A1E" stroke-width="3"/><rect x="-22" y="-7" width="44" height="7" fill="#C23A4B"/></g></g>'; }
  // the hot-air balloon. (0, 0) = bottom of the basket, about 150 wide and 210 high at s = 1. who = drawing in the basket (feet at 0,0)
  function air12(id, x, y, s, who, c) { c = c || ["#E5533D", "#FFD84D"]; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g transform="scale(' + (s || 1) + ')"><path d="M-22 -40 L-34 -84 M22 -40 L34 -84" stroke="#8A5A20" stroke-width="3"/><path d="M-30 -80 C-100 -130 -80 -208 0 -208 C80 -208 100 -130 30 -80Z" fill="' + c[0] + '" stroke="#7A1F2C" stroke-width="3.5"/><path d="M-12 -80 C-52 -130 -40 -207 0 -207 C40 -207 52 -130 12 -80Z" fill="' + c[1] + '"/><path d="M-30 -80 H30" stroke="#7A1F2C" stroke-width="5"/>' + (who ? '<g transform="translate(0 -14)">' + who + "</g>" : "") + '<path d="M-28 -40 H28 L22 0 H-22Z" fill="#C98F4B" stroke="#8A5A20" stroke-width="3.5" stroke-linejoin="round"/><path d="M-26 -26 H26 M-24 -13 H24" stroke="#8A5A20" stroke-width="2.5"/></g></g></g>'; }
  // a parcel, 84 x 64 at s = 1, bottom on (0, 0). o: wrap "dots"|"stars"|"stripes", col, bow. class opn = the lid flies off
  function parcel12(id, x, y, s, o) {
    o = o || {}; var c = o.col || "#FF9BB3", d = "", i, W = o.wrap || "dots"; for (i = 0; i < 8; i++) { var a = -32 + (i % 4) * 21, b = -36 + (i > 3 ? 20 : 0); d += W === "dots" ? '<circle cx="' + a + '" cy="' + b + '" r="4.5" fill="#fff"/>' : W === "stars" ? '<g transform="translate(' + a + " " + b + ')">' + star5(6.5) + "</g>" : '<path d="M' + (-38 + i * 10.6) + ' -46 V-2" stroke="#fff" stroke-width="4"/>'; }
    return '<g id="' + id + '" class="mv pcl12' + (o.open ? " opn" : "") + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g transform="scale(' + (s || 1) + ')"><g id="' + id + 'g"></g><rect x="-42" y="-48" width="84" height="48" rx="4" fill="' + c + '" stroke="#1E2A4A" stroke-width="3.5"/>' + d + '<rect x="-6" y="-48" width="12" height="48" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><g class="lid12"><rect x="-47" y="-62" width="94" height="17" rx="4" fill="' + c + '" stroke="#1E2A4A" stroke-width="3.5"/><rect x="-6" y="-62" width="12" height="17" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><path d="M0 -62 C-28 -88 -34 -58 0 -62 C28 -88 34 -58 0 -62Z" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/></g></g></g></g>';
  }
  function hay12(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-40 0 Q-44 -46 0 -50 Q44 -46 40 0Z" fill="#F2C14E" stroke="#B07A00" stroke-width="3.5"/><path d="M-26 -8 q4 -16 0 -26 M-8 -6 q4 -20 0 -36 M10 -6 q-2 -18 4 -34 M26 -8 q-4 -12 0 -24" stroke="#B07A00" stroke-width="3" fill="none" stroke-linecap="round"/></g>'; }
  function pond12(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><ellipse rx="70" ry="17" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="3.5"/><path d="M-40 -3 q8 -5 16 0 M12 4 q8 -5 16 0" stroke="#CFE6FF" stroke-width="3" fill="none" stroke-linecap="round"/></g>'; }
  function pizza12(s) { return '<g transform="scale(' + (s || 1) + ')"><ellipse rx="30" ry="10" fill="#E9B45C" stroke="#A8691C" stroke-width="3"/><ellipse cy="-2" rx="24" ry="7" fill="#FFD84D"/><circle cx="-10" cy="-3" r="4" fill="#E5533D"/><circle cx="6" cy="-5" r="4" fill="#E5533D"/><circle cx="12" cy="1" r="4" fill="#E5533D"/></g>'; }
  // the post office front; ground at (0, 0), 190 wide and 150 high at s = 1
  function office12(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><rect x="-92" y="-104" width="184" height="104" fill="#FFE9D6" stroke="#8A3A06" stroke-width="4"/><rect x="-102" y="-138" width="204" height="38" rx="6" fill="#2F6FD6" stroke="#1D3F86" stroke-width="4"/>' + tt9("POST OFFICE", 0, -112, 23, "#fff", 800) + '<rect x="-20" y="-62" width="40" height="62" fill="#1D5C9A" stroke="#1D3F86" stroke-width="3.5"/><circle cx="12" cy="-30" r="3.5" fill="#FFD84D"/><rect x="-78" y="-76" width="42" height="34" fill="#DDF3FF" stroke="#8A3A06" stroke-width="3"/><rect x="36" y="-76" width="42" height="34" fill="#DDF3FF" stroke="#8A3A06" stroke-width="3"/></g>'; }
  function post12(id, x, y, s, c, t) { return '<g id="' + id + '" transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><rect x="-5" y="-30" width="10" height="30" fill="#8A5A20" stroke="#5B3A1E" stroke-width="2.5"/><path d="M-30 -28 V-56 Q-30 -76 -8 -76 H30 V-28Z" fill="' + (c || "#E5533D") + '" stroke="#1E2A4A" stroke-width="3.5"/><path d="M-22 -54 H4" stroke="#1E2A4A" stroke-width="5" stroke-linecap="round"/><path class="flg12" d="M30 -58 V-84 H44 V-74 H30" fill="#FFD84D" stroke="#C97A00" stroke-width="2.5"/>' + (t ? tt9(t, 0, -36, 13, "#fff", 800) : "") + "</g>"; }

  // the balloon ride: three views, each one bigger than the last. k = "st" | "ci" | "sa". name = its label (or "" for none)
  function view12(k, name, num) {   // num = the number of the house in the middle (12 when left out)
    var h = "", i, N = +(num || 12), N1 = N > 2 ? N - 2 : N + 4;
    if (k === "st") { h = land12({ sky: 1, g: 176 }) + road12(268) + house12("v12a", 110, 252, 0.95, { num: String(N1), col: "#FFE9A8", roof: "#2F6FD6" }) + house12("v12b", 292, 252, 1.08, { num: String(N), col: "#FFD0B0" }) + house12("v12c", 474, 252, 0.95, { num: String(N + 2), col: "#CDF2DA", roof: "#8C5BC9" }); }
    if (k === "ci") { h = '<rect width="600" height="330" fill="#A6DE8C"/><path d="M0 92 H600 M0 214 H600 M140 0 V330 M300 0 V330 M460 0 V330" stroke="#8A97AD" stroke-width="20"/><path d="M0 92 H600 M0 214 H600" stroke="#fff" stroke-width="2.5"/>'; for (i = 0; i < 12; i++) { var x = [66, 220, 380, 534][i % 4], y = [44, 153, 276][Math.floor(i / 4)]; h += i === 5 ? '<g transform="translate(' + x + " " + (y + 26) + ')">' + house12("v12d", 0, 0, 0.5, {}) + '<circle cy="-22" r="42" fill="none" stroke="#E5533D" stroke-width="5"/></g>' : i % 5 === 2 ? '<g transform="translate(' + x + " " + y + ')"><circle r="24" fill="#5DB56A" stroke="#2E7D3B" stroke-width="3"/><circle cx="20" cy="12" r="14" fill="#6FC77B" stroke="#2E7D3B" stroke-width="3"/></g>' : '<g fill="' + ["#FFD0B0", "#FFE9A8", "#CFE6FF", "#E6DAFF"][i % 4] + '" stroke="#5B6B86" stroke-width="3"><rect x="' + (x - 40) + '" y="' + (y - 26) + '" width="32" height="50"/><rect x="' + (x + 2) + '" y="' + (y - 16) + '" width="36" height="40"/></g>'; } }
    if (k === "sa") { // many towns in one big land; no outline, because real states have their own shapes
      h = '<rect width="600" height="330" fill="#BFE8A8"/><path d="M0 0 H210 Q240 60 150 92 T0 130Z M600 330 H330 Q330 268 430 262 T600 214Z" fill="#A6DE8C"/><path d="M600 0 H440 Q430 50 510 66 T600 96Z M0 330 V236 Q70 226 110 270 T200 330Z" fill="#D9F0B8"/><path d="M-10 196 Q90 150 176 206 T360 236 T610 150" stroke="#6DB8F0" stroke-width="15" fill="none"/><path d="M96 74 L300 150 L486 92 M300 150 L214 280 M300 150 L488 262" stroke="#fff" stroke-width="7" fill="none"/>';
      function town(x, y, z) { return '<g transform="translate(' + x + " " + y + ") scale(" + z + ')"><rect x="-34" y="-14" width="20" height="26" fill="#FFD0B0" stroke="#5B6B86" stroke-width="2.5"/><rect x="-12" y="-30" width="22" height="42" fill="#CFE6FF" stroke="#5B6B86" stroke-width="2.5"/><rect x="12" y="-18" width="22" height="30" fill="#FFE9A8" stroke="#5B6B86" stroke-width="2.5"/></g>'; }
      h += town(96, 74, 0.8) + town(486, 92, 0.8) + town(214, 280, 0.8) + town(488, 262, 0.8) + '<path d="M40 40 l14 -26 l14 26Z M62 44 l12 -22 l12 22Z M548 190 l14 -26 l14 26Z M340 296 l14 -26 l14 26Z" fill="#5DB56A" stroke="#2E7D3B" stroke-width="2.5" stroke-linejoin="round"/><circle cx="300" cy="148" r="46" fill="#fff" stroke="#E5533D" stroke-width="5"/>' + town(300, 158, 1.05);
    }
    if (name) { var w = wid12(name, 30) + 14; h += '<g id="vname"><rect x="' + (300 - w / 2) + '" y="10" width="' + w + '" height="50" rx="12" fill="' + KC12[k][0] + '" stroke="' + KC12[k][1] + '" stroke-width="4"/>' + tt9(name, 300, 45, 30, KC12[k][2], 800) + "</g>"; }
    return h;
  }
  /* ===================== Bolt's Comic Studio: shared by the lesson and the games =====================
     Dialogue = the words that somebody says. dlg13({sp, p, vb, who, f}) knows the rules:
     f = 0  “Speech,” said Mo.   (. becomes a comma inside the marks; ? and ! stay and there is no comma)
     f = 1  Mo said, “Speech.”   (comma after the talking word; the speech starts with a capital and keeps its own end mark)
     → { ws: [{ t, k: "sp"|"tg", a: mark after the word }], s0, s1: first and last word of the speech, full }.
     Before an answer the speech and the tag look the same. */
  function up13(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function dlg13(o) {
    var sp = up13(o.sp).split(" "), who = o.who, tg = o.f ? (up13(who) + " " + o.vb).split(" ") : (o.vb + " " + who).split(" "), W = [], m = o.p || ".";
    function put(a, k, end) { a.forEach(function (t, i) { W.push({ t: t, k: k, a: i === a.length - 1 ? end : "" }); }); }
    if (o.f) { put(tg, "tg", ","); put(sp, "sp", m); } else { put(sp, "sp", m === "." ? "," : m); put(tg, "tg", "."); }
    var s0 = o.f ? tg.length : 0; return { ws: W, s0: s0, s1: s0 + sp.length - 1, full: text13(W, s0, s0 + sp.length - 1) };
  }
  function text13(W, a, b) { return W.map(function (w, i) { return (i === a ? "“" : "") + w.t + w.a + (i === b ? "”" : ""); }).join(" "); }
  function wid13(t, fs) { var w = 0, i, c; for (i = 0; i < t.length; i++) { c = t.charAt(i); w += /[mwMW]/.test(c) ? 0.86 : /[ilItf.,'r!]/.test(c) ? 0.38 : /[A-Z0-9]/.test(c) ? 0.66 : 0.55; } return w * fs; }
  // the sentence on one or two lines; every gap is equally wide, so nothing gives the answer away. returns [{x, y, w, l, r}] (middle, width, left and right edge), fs, rows
  function flow13(W, cx, y, maxW, fs, gap, lh) {
    gap = gap || 30; lh = lh || 58; var n = W.length, w, k, b, rows;
    function sum(a, c) { var t = 0; for (var i = a; i < c; i++) t += w[i] + (i > a ? gap : 0); return t; }
    for (;;) { w = W.map(function (q) { return wid13(q.t + (q.a || ""), fs); }); if (sum(0, n) <= maxW) { rows = [[0, n]]; break; } b = 1; for (k = 1; k < n; k++) if (Math.max(sum(0, k), sum(k, n)) < Math.max(sum(0, b), sum(b, n))) b = k; if (Math.max(sum(0, b), sum(b, n)) <= maxW) { rows = [[0, b], [b, n]]; break; } fs *= 0.96; }
    var P = []; rows.forEach(function (r, j) { var x = cx - sum(r[0], r[1]) / 2, yy = y + (j - (rows.length - 1) / 2) * lh; for (var i = r[0]; i < r[1]; i++) { P[i] = { x: x + w[i] / 2, y: yy, w: w[i], l: x, r: x + w[i], row: j }; x += w[i] + gap; } });
    return { p: P, fs: fs, rows: rows };
  }
  function txt13(id, t, p, fs, col, cl) { return '<g id="' + id + '" class="mv ' + (cl || "") + '" style="transform:translate(' + p.x.toFixed(1) + "px," + p.y.toFixed(1) + 'px)"><g id="' + id + 'b">' + tt9(t, 0, fs * 0.35, fs.toFixed(1), col || "#1E2A4A", 700) + "</g></g>"; }
  // the paper strip that holds a sentence
  function strip13(y, h, x, w) { x = x == null ? 8 : x; w = w || 584; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'; }
  // the rubber band: a yellow ribbon behind the words a..b, one piece per line
  function band13(id, F, a, b, col) { var h = "", j; F.rows.forEach(function (r) { var i0 = Math.max(a, r[0]), i1 = Math.min(b, r[1] - 1); if (i0 > i1) return; h += '<rect x="' + (F.p[i0].l - 7) + '" y="' + (F.p[i0].y - F.fs * 0.78) + '" width="' + (F.p[i1].r - F.p[i0].l + 14) + '" height="' + F.fs * 1.56 + '" rx="' + F.fs * 0.45 + '" fill="' + (col || "#FFE68A") + '" stroke="#F2A81D" stroke-width="3"/>'; }); return '<g id="' + id + '">' + h + "</g>"; }

  // the Quote Twins. side "l" = “ (stands before the first spoken word), "r" = ” (after the last one). (0, 0) = middle; about 34 wide and 34 high at s = 1. mood "" | "o" | "z"
  function twin13(side, s, mood) {
    var L = side === "l", b = "M10 -4 A10 10 0 1 0 1 6 Q2 13 -6 19 Q11 16 10 -4Z", c = L ? ["#FF8A3C", "#B8500A"] : ["#F2558A", "#A81F52"];
    function one(x) { return '<path transform="translate(' + x + ' 0)' + (L ? " rotate(180 0 4)" : "") + '" d="' + b + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.6" stroke-linejoin="round"/>'; }
    var ey = L ? 12 : -4;
    function eye(x) { return mood === "z" ? '<path d="M' + (x - 3) + " " + ey + ' h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>' : '<circle cx="' + x + '" cy="' + ey + '" r="4.3" fill="#fff"/><circle cx="' + (x + (L ? 1 : -1)) + '" cy="' + (ey + 0.6) + '" r="2.1" fill="#1E2A4A"/>'; }
    return '<g transform="scale(' + (s || 1) + ')">' + one(-11) + one(11) + eye(-11) + eye(11) + (mood === "o" ? '<ellipse cy="' + (ey + 6) + '" rx="2.6" ry="3.4" fill="' + c[1] + '"/>' : '<path d="M-5 ' + (ey + 4) + ' q5 6 10 0" stroke="' + c[1] + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>') + "</g>";
  }
  function twinAt13(id, side, x, y, s, cl, mood) { return '<g id="' + id + '" class="mv ' + (cl || "") + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + twin13(side, s, mood) + '</g><rect x="-26" y="-32" width="52" height="72" fill="#fff" fill-opacity="0"/></g>'; }

  // the Mute Monster: a round purple fellow who swallows voices. feet at (0, 0), about 110 wide and 104 high at s = 1. o.open = big mouth, o.n = voices (notes) in the belly
  function gulp13(id, x, y, s, o) {
    o = o || {}; var n = o.n == null ? 3 : o.n, i, nt = ""; for (i = 0; i < n; i++) nt += '<g class="flt13" style="animation-delay:' + i * 0.35 + 's">' + tt9(["♪", "♫", "♪", "♫", "♪"][i % 5], [-16, 12, -2, -28, 26][i % 5], [-22, -26, -10, -12, -10][i % 5], 19, ["#FFD84D", "#7DE0F2", "#FF9BB3", "#B9F29A", "#fff"][i % 5], 800) + "</g>"; 
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g transform="scale(' + (s || 1) + ')"><path d="M-30 -92 Q-40 -112 -50 -104 M30 -92 Q40 -112 50 -104" stroke="#5B2F9E" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-51" cy="-103" r="6" fill="#FFD84D" stroke="#C97A00" stroke-width="2"/><circle cx="51" cy="-103" r="6" fill="#FFD84D" stroke="#C97A00" stroke-width="2"/><ellipse cx="-24" cy="-3" rx="16" ry="7" fill="#5B2F9E"/><ellipse cx="24" cy="-3" rx="16" ry="7" fill="#5B2F9E"/>' +
      '<path d="M0 -100 C46 -100 58 -62 54 -36 C50 -8 26 -3 0 -3 C-26 -3 -50 -8 -54 -36 C-58 -62 -46 -100 0 -100Z" fill="#8C5BC9" stroke="#4B2C9A" stroke-width="4"/><ellipse cy="-22" rx="38" ry="19" fill="#4B2C9A"/>' + nt +
      '<circle cx="-15" cy="-74" r="12" fill="#fff"/><circle cx="15" cy="-74" r="12" fill="#fff"/><circle cx="-12" cy="-72" r="5.5" fill="#1E2A4A"/><circle cx="12" cy="-72" r="5.5" fill="#1E2A4A"/>' + (o.open ? '<ellipse cy="-50" rx="15" ry="11" fill="#2B1D52" stroke="#4B2C9A" stroke-width="3"/><path d="M-9 -44 q9 -7 18 0 q-9 7 -18 0Z" fill="#F2558A"/>' : '<path d="M-20 -52 H20" stroke="#2B1D52" stroke-width="5" stroke-linecap="round"/><path d="M-14 -57 v10 M-5 -57 v10 M5 -57 v10 M14 -57 v10" stroke="#C9D2DE" stroke-width="3" stroke-linecap="round"/>') + "</g></g></g>";
  }
  // the voice dial. v = "mouse" | "giant" | "robot" | "" ; (0, 0) = middle, 92 wide at s = 1
  var VO13 = { mouse: ["mouse", "小老鼠声", -52], giant: ["giant", "巨人声", 0], robot: ["robot", "机器人声", 52] };
  function dial13(id, x, y, s, v) {
    function pic(k, a) { var r = a * Math.PI / 180, X = Math.sin(r) * 46, Y = -Math.cos(r) * 46, on = v === k; return '<g transform="translate(' + X.toFixed(1) + " " + Y.toFixed(1) + ')"><circle r="15" fill="' + (on ? "#FFD84D" : "#fff") + '" stroke="' + (on ? "#C97A00" : "#5B6B86") + '" stroke-width="3"/>' + (k === "mouse" ? '<circle cx="-6" cy="-6" r="4.5" fill="#B9C0CC"/><circle cx="6" cy="-6" r="4.5" fill="#B9C0CC"/><circle cy="1" r="7" fill="#B9C0CC"/><circle cx="-2.5" r="1.3" fill="#1E2A4A"/><circle cx="2.5" r="1.3" fill="#1E2A4A"/><circle cy="4" r="1.6" fill="#F2558A"/>' : k === "giant" ? '<path d="M-10 9 L-2 -9 L3 1 L6 -4 L11 9Z" fill="#5DB56A" stroke="#2E7D3B" stroke-width="2" stroke-linejoin="round"/>' : '<rect x="-8" y="-5" width="16" height="13" rx="3" fill="#5FD0C5" stroke="#1D6F68" stroke-width="2"/><path d="M0 -5 V-10" stroke="#1D6F68" stroke-width="2"/><circle cx="-3" cy="1" r="1.8" fill="#1E2A4A"/><circle cx="3" cy="1" r="1.8" fill="#1E2A4A"/>') + "</g>"; }
    return '<g id="' + id + '" transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-66 24 Q-70 -66 0 -68 Q70 -66 66 24 Q66 32 56 32 H-56 Q-66 32 -66 24Z" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/>' + pic("mouse", -52) + pic("giant", 0) + pic("robot", 52) + '<circle r="22" cy="4" fill="#E5533D" stroke="#7A1F2C" stroke-width="4"/><g class="ndl13" style="transform:rotate(' + (v ? VO13[v][2] : 0) + 'deg)"><path d="M0 0 V-15" stroke="#fff" stroke-width="6" stroke-linecap="round" transform="translate(0 4)"/></g></g>';
  }
  // a speech bubble; (x, y) = top left; tx, ty = tip of the tail
  function bub13(id, x, y, w, h, tx, ty, inside, cl) { var c = Math.max(x + 26, Math.min(x + w - 26, tx)), dn = ty > y + h / 2; return '<g id="' + id + '" class="' + (cl || "") + '"><g id="' + id + 'b"><path d="M' + (c - 13) + " " + (dn ? y + h - 3 : y + 3) + " L" + tx + " " + ty + " L" + (c + 13) + " " + (dn ? y + h - 3 : y + 3) + '" fill="#fff" stroke="#1E2A4A" stroke-width="4" stroke-linejoin="round"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(26, h / 2) + '" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><path d="M' + (c - 11) + " " + (dn ? y + h - 4 : y + 4) + " H" + (c + 11) + '" stroke="#fff" stroke-width="7"/>' + (inside || "") + "</g></g>"; }
  // comic page behind everything: coloured rays and solid dots
  function page13(c) { c = c || ["#7DD3F5", "#5CC3EC", "#A6E3FA"]; var h = '<rect width="600" height="330" fill="' + c[0] + '"/>', i, a, b, j; for (i = 0; i < 18; i += 2) { a = i * Math.PI / 9; b = (i + 1) * Math.PI / 9; h += '<path d="M300 200 L' + (300 + Math.cos(a) * 600).toFixed(0) + " " + (200 + Math.sin(a) * 600).toFixed(0) + " L" + (300 + Math.cos(b) * 600).toFixed(0) + " " + (200 + Math.sin(b) * 600).toFixed(0) + 'Z" fill="' + c[1] + '"/>'; } for (i = 0; i < 9; i++) for (j = 0; j < 4; j++) h += '<circle cx="' + (12 + i * 17 + (j % 2) * 8) + '" cy="' + (318 - j * 14) + '" r="' + (5 - j) + '" fill="' + c[2] + '"/><circle cx="' + (588 - i * 17 - (j % 2) * 8) + '" cy="' + (318 - j * 14) + '" r="' + (5 - j) + '" fill="' + c[2] + '"/>'; return h; }
  // a comic panel; place = key of back9 ("park", "room", "night" ...). inside is drawn with the ground at y + h - 16
  function panel13(id, x, y, w, h, place, inside) { var k = Math.max(w / 198, h / 112); return '<g id="' + id + '"><clipPath id="' + id + 'k"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/></clipPath><g clip-path="url(#' + id + 'k)"><g transform="translate(' + (x + w / 2) + " " + (y + h - 16 * k) + ") scale(" + k + ')">' + back9(place || "park") + '</g><g id="' + id + 'i">' + (inside || "") + '</g></g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="none" stroke="#1E2A4A" stroke-width="5"/></g>'; }
  // the slingshot, posts at (-24, -60) and (24, -60), foot at (0, 0); the bands are drawn by bands13
  function sling13(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M0 0 V-26 Q-24 -32 -24 -58 M0 -26 Q24 -32 24 -58" stroke="#5B3A1E" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M0 0 V-26 Q-24 -32 -24 -58 M0 -26 Q24 -32 24 -58" stroke="#B9813F" stroke-width="10" fill="none" stroke-linecap="round"/></g>'; }
  function bands13(x, y, s, bx, by) { return '<path d="M' + (x - 24 * s) + " " + (y - 58 * s) + " L" + (bx - 12) + " " + by + " L" + (bx + 12) + " " + by + " L" + (x + 24 * s) + " " + (y - 58 * s) + '" stroke="#C23A4B" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'; }
  // a mark in a ball: , . ? ! (all balls look the same)
  function ball13(m, s) { return '<g transform="scale(' + (s || 1) + ')"><circle r="24" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>' + (m === "," ? '<path d="M7 -2 A7.5 7.5 0 1 0 0 6 Q0 12 -6 17 Q9 14 7 -2Z" fill="#1E2A4A"/>' : m === "." ? '<circle cy="4" r="7.5" fill="#1E2A4A"/>' : tt9(m, 0, 14, 40, "#1E2A4A", 800)) + "</g>"; }
  function mic13(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M0 0 V-56 M-20 0 H20" stroke="#5B6B86" stroke-width="6" stroke-linecap="round"/><rect x="-13" y="-94" width="26" height="42" rx="13" fill="#C9D2DE" stroke="#1E2A4A" stroke-width="3.5"/><path d="M-12 -80 H12 M-12 -70 H12" stroke="#1E2A4A" stroke-width="2.5"/></g>'; }
  // one mark (or letter) of a written sentence lights up: a yellow spot with a red ring behind it, the mark itself big and red. t = the <text>, i = which letter of it
  function lamp13(t, i) {
    var c = t.textContent.charAt(i), p, w, fs, a, b, up; try { p = t.getStartPositionOfChar(i); w = t.getEndPositionOfChar(i).x - p.x; } catch (e) { return null; }
    fs = parseFloat(t.getAttribute("font-size")) || 30; if (/[“”]/.test(c) && t.querySelector("tspan")) fs *= 1.3; up = /[?!]/.test(c) ? 0.34 : /[A-Za-z]/.test(c) ? 0.35 : /[“”]/.test(c) ? 0.55 : c === "." ? 0.09 : 0.02;
    var x = p.x + w / 2, low = c === "," || c === ".", y = p.y - fs * up + (low ? fs * 0.16 : 0), r = fs * (low ? 0.5 : /[“”]/.test(c) ? 0.46 : 0.6), k = low ? 2 : /[“”]/.test(c) ? 1.2 : 1.2;
    a = document.createElementNS("http://www.w3.org/2000/svg", "g"); a.setAttribute("class", "lamp13"); a.innerHTML = '<circle class="lmp13" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFEB3B" stroke="#E5533D" stroke-width="' + Math.max(2.5, fs * 0.1).toFixed(1) + '"/>';
    b = document.createElementNS("http://www.w3.org/2000/svg", "g"); b.setAttribute("class", "lamp13"); b.innerHTML = '<g class="lmp13">' + tt9(c, x, (y + fs * up * k).toFixed(1), (fs * k).toFixed(1), "#D3221B", 800) + "</g>";
    t.parentNode.insertBefore(a, t); t.parentNode.insertBefore(b, t.nextSibling); return [a, b];
  }
  function lampsOff13() { Array.prototype.slice.call(document.querySelectorAll(".lamp13")).forEach(function (e) { e.parentNode.removeChild(e); }); Array.prototype.forEach.call(document.querySelectorAll(".lmpT13,.lmpH13"), function (e) { e.classList.remove("lmpT13", "lmpH13"); }); }
  /* ===================== The Comic Studio lesson: stage, tasks and helpers (twins, monster, panels come from cs/studio.js) ===================== */
  GY = 246;
  function plain(t) { return t.replace(/<[^>]+>/g, ""); }
  function board(on) { var b = $("board"); if (b) b.innerHTML = ""; document.body.classList.toggle("withBoard", !!on); }
  function saveAt(n) { try { if (n) localStorage.setItem("lef-lesson-" + LEVEL_ID, n); else localStorage.removeItem("lef-lesson-" + LEVEL_ID); } catch (e) {} }
  function savedAt() { try { return +localStorage.getItem("lef-lesson-" + LEVEL_ID) || 0; } catch (e) { return 0; } }
  function hold9(ms) { later(function () { holdUntil = vnow() + ms; }, 0); }
  SFX.tune = function () { var c = ac(); if (!c) return; [523, 659, 784, 659, 784, 1047].forEach(function (f, i) { var t = c.currentTime + i * 0.17, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.35, 0.2); o.start(t); o.stop(t + 0.26); }); };
  function setG(id, html) { var e = $(id); if (e) e.innerHTML = html || ""; }
  function arrowDn(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="bncT"><path d="M-9 -30 H9 V-8 H22 L0 16 L-22 -8 H-9Z" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/></g></g>'; }
  function say9(x, y, t) { var w = t.length * 11 + 24; return '<g transform="translate(' + x + " " + y + ')"><g class="pop"><path d="M-6 12 l-6 18 l18 -16Z" fill="#fff" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/><rect x="' + (-w / 2) + '" y="-18" width="' + w + '" height="33" rx="13" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + tt9(t, 0, 7, 19) + "</g></g>"; }

  function tclean() { ["mean"].forEach(rm); ["ui", "act", "trav", "dip"].forEach(function (i) { setG(i, ""); }); vis("bal", true); }
  function vis(id, on) { var e = $(id); if (e) e.style.visibility = on ? "" : "hidden"; }
  function hopM(on) { hop("moH", on); }
  function itm(id, h, c) { return '<g id="' + id + '" class="mvT ' + (c || "") + '" style="transform:translate(0px,0px)"><g>' + h + "</g></g>"; }
  function finish9(q, my, ms, cb) { document.querySelectorAll(".offT").forEach(function (e) { e.classList.remove("offT"); });
    var talk = typeof q.at === "number" ? q.at : ms;
    wait(function () { if (my !== run) return; if (!q.ok) return cb(); caption(q.ok[1], q.ok[2]); if (q.onOk) q.onOk(); say(q.ok[0], function () { if (my === run) wait(function () { if (my === run) cb(); }, Math.max(200, holdUntil - vnow())); }); }, talk);
  }
  /* ---------- cars, hooks and boards: tap one, or drag it to its place ----------
     q = { act9:"car", items:[ids], ans, tap (no dragging), at:[[dx,dy]…] where each item goes, r (how near), good(i) → ms, bad(i) → ms, ok, no, hint } */
  function carTask(q, cb) {
    if (q.at0) q.at = q.at0(); LM.sc = null; var re = false;
    var my = run, busy = false, sv = $("sv"), T = window.__t = { kind: "car", ready: true, items: q.items, ans: q.ans, tap: !!q.tp, to: q.at, free: !!q.free };
    chEl.innerHTML = '<div class="taphint">👆 ' + (q.hint || (q.tp ? "Tap a car <small>点一节车</small>" : "Drag it to its place, or tap it <small>拖过去，也可以直接点</small>")) + "</div>";
    function put(e, x, y, ms) { e.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; e.style.transform = "translate(" + x + "px," + y + "px)"; }
    function choose(i, near) {
      var e = $(q.items[i]), good = q.free || i === q.ans; if (re) { re = false; player.pause(); LITK = ""; if (player.onended) player.onended(); } busy = true; T.ready = false; chEl.innerHTML = ""; e.classList.remove("wig9");
      if (!q.tp) { put(e, q.at[i][0], q.at[i][1], near ? 160 : 450); later(SFX.tap, near ? 150 : 430); if (q.shr) e.firstChild.classList.add("shr13"); }
      LM.it = e; LM.sc = /^k\d$/.test(q.items[i]) ? e : null;
      later(function () {
        if (good) { rm("arr9"); SFX.ding(); var ms = (q.good && q.good(i)) || 0; finish9(q, my, ms, cb); return; }
        SFX.buzz(); var mb = (q.bad && q.bad(i)) || 0; var no = q.nos ? q.nos[i] : q.no; caption(no[1], no[2]);
        wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; if (q.back) q.back(i); var z = $(q.items[i]); if (z) { z.firstChild.classList.remove("shr13"); if (!q.tp) put(z, 0, 0, 350); z.classList.add("offT"); } wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; T.again = (T.again || 0) + 1; chEl.innerHTML = '<div class="taphint">👆 ' + q.hint + "</div>"; re = true; say(q.ask[0], function () { re = false; }); }, 400); }); }, mb);
      }, q.tp ? 0 : near ? 200 : 470);
    }
    q.items.forEach(function (id, i) {
      var e = $(id); if (!e) return; e.classList.add("grabT"); if (!q.tp) e.classList.add("wig9");
      e.addEventListener("pointerdown", function (ev) {
        if (busy || paused || e.classList.contains("offT")) return; ev.preventDefault();
        if (q.tp) { choose(i); return; }
        var b = sv.getBoundingClientRect(), k = 600 / b.width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0, moved = false; e.classList.remove("wig9"); e.parentNode.appendChild(e);
        function mv(m) { dx = (m.clientX - sx) * k; dy = (m.clientY - sy) * k; if (Math.abs(dx) + Math.abs(dy) > 7) moved = true; if (moved) put(e, dx, dy, 0); }
        function up() {
          document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
          if (my !== run || busy) return;
          if (!moved) return choose(i, false);
          var t = q.at[i], d = Math.sqrt((dx - t[0]) * (dx - t[0]) + (dy - t[1]) * (dy - t[1]));
          if (d < (q.r || 95) || q.near && q.near(i, dx, dy)) choose(i, true); else { put(e, 0, 0, 300); SFX.whoosh(); e.classList.add("wig9"); }
        }
        document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
    });
  }

  /* ---------- a card with the rule ---------- */
  function card13(k, a, b, zh) { var c = { on: ["#1F5FC4", "#DCE9FF"], st: ["#C2540A", "#FFF1E0"], no: ["#C23A6B", "#FFE0EA"], sa: ["#1F8F55", "#DFF5E7"] }[k]; return '<g class="pop"><rect x="110" y="92" width="380" height="156" rx="22" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="5"/>' + tt9(a, 300, 138, Math.min(34, 340 / (a.length * 0.52)), c[0], 800) + tt9(b, 300, 184, Math.min(30, 344 / (b.length * 0.52)), "#1E2A4A", 800) + tt9(zh, 300, 228, 21, "#4A5878") + "</g>"; }
  function bz(f, at, len, type, v) { var c = ac(); if (!c) return; var t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.01, v || 0.09, len); o.start(t); o.stop(t + len + 0.03); }
  SFX.burp2 = function () { [170, 130, 98, 84].forEach(function (f, i) { bz(f, i * 0.07, 0.12, "sawtooth", 0.13); }); };
  // the party song: our own little tune (three-beat, up and down the scale). [note, beats]
  var SONG13 = [[392, 1], [440, 1], [494, 1], [587, 2], [494, 1], [440, 1], [494, 1], [440, 1], [392, 3], [440, 1], [494, 1], [523, 1], [659, 2], [587, 1], [523, 1], [494, 1], [440, 1], [392, 3]];
  SFX.song = function () { var t = 0, b = 0.27; SONG13.forEach(function (n) { bz(n[0], t, n[1] * b * 0.9, "triangle", 0.2); bz(n[0] / 2, t, 0.16, "sine", 0.12); t += n[1] * b; }); return t * 1000; };
  var fig12 = pic9.fig12, back9 = pic9.back9;
  var F13 = { "the frog": "frog", "the dog": "dog", "the cat": "cat", "the duck": "duck", Mo: "mo" };
  function fg13(id, who, s) { return fig12(id, F13[who] || who, s); }

  /* ---------- the voices: what the twins hold is what we hear ---------- */
  var RATE13 = { mouse: 1.5, giant: 0.68, robot: 1 }, RB13 = {};
  var SAY9 = false; // true while the narrator talks
  function pitch13(keep) { player.preservesPitch = player.webkitPreservesPitch = player.mozPreservesPitch = keep; }
  // how long words a..b of a recorded sentence take, in the voice m
  function len13(key, a, b, m) { var W = WB[key] || [], n = W.length, t0 = W[a] ? Math.max(0, W[a][1] - 60) : 0, t1 = b >= n - 1 ? (DUR[key] || 3000) : W[b + 1][1] - 70; return { t0: t0, d: Math.max(300, t1 - t0), end: b < n - 1 ? t1 : 0, ms: Math.max(300, t1 - t0) / (RATE13[m] || 1) }; }
  // play them; returns how long it takes
  // (if the narrator is still talking, for example on a slow phone, wait for the last word first)
  function part13(key, a, b, m, who, n) {
    var my = run, L = len13(key, a, b, m), pend = player.onended; n = n || 0;
    if (SAY9 && n < 120) { holdUntil = Math.max(holdUntil, vnow() + L.ms + 1200); later(function () { part13(key, a, b, m, who, n + 1); }, 100); return L.ms + 350; }
    if (n) holdUntil = Math.max(holdUntil, vnow() + L.ms + 1000); if (SAY9 && pend) pend();
    var r = RATE13[m] || 1, done = false; player.onended = player.onerror = player.ontimeupdate = null; player.pause(); LITK = ""; who = who || "ac"; cls(who, "tlk13");
    function fin() { if (done) return; done = true; player.ontimeupdate = player.onloadedmetadata = null; if (window.__key === key13) { player.pause(); } cls(who, "tlk13", false); }
    var key13 = window.__key, c = ac(), base = player.defaultPlaybackRate || 1;
    if (m === "robot" && c && window.fetch) {
      var go = function (B) { if (my !== run) return; var s = c.createBufferSource(), g = c.createGain(), o = c.createOscillator(), k = c.createGain(), d = Math.min(L.d / 1000, B.duration - L.t0 / 1000); s.buffer = B; o.type = "square"; o.frequency.value = 62; g.gain.value = 0; o.connect(g.gain); s.connect(g); g.connect(c.destination); k.gain.value = 0.45; s.connect(k); k.connect(c.destination); o.start(); s.start(0, L.t0 / 1000, d); o.stop(c.currentTime + d + 0.05); };
      if (RB13[key]) go(RB13[key]); else fetch(AUDIO[key]).then(function (x) { return x.arrayBuffer(); }).then(function (x) { return new Promise(function (y, z) { c.decodeAudioData(x, y, z); }); }).then(function (B) { RB13[key] = B; go(B); }, function () {});
    } else {
      player.src = AUDIO[key] || ""; pitch13(!m || m === "robot");
      player.onloadedmetadata = function () { try { if (L.t0 > 20) player.currentTime = L.t0 / 1000; } catch (e) {} player.playbackRate = r * base; };
      if (L.end) player.ontimeupdate = function () { if (player.currentTime * 1000 > L.end) fin(); };
      var p = player.play(); if (p && p.catch) p.catch(function () {});
    }
    later(fin, L.ms + 120); return L.ms + 350;
  }

  /* ---------- a sentence on the paper strip ----------
     o: tw ("lr" both twins, "l", ""), no: [words shown without their mark], slot: a mark is missing after this word, box: this word is missing, gaps: round spots, wide (for the band) */
  var AA, EE, FS, GS, VN = 5, OO;
  function el13(id) { for (var i = 0; i < EE.length; i++) if (EE[i].id === id) return EE[i]; return null; }
  function list13(A, o) {
    var a = [], tw = o.tw == null ? "lr" : o.tw, no = o.no || [], n = 0;
    A.ws.forEach(function (w, i) {
      var last = i === A.ws.length - 1;
      if (i === A.s0 && tw.indexOf("l") >= 0) a.push({ k: "q", s: "l", id: "tl" });
      if (o.box === i) a.push({ k: "b", id: "bx", wd: o.bw || 3.4 }); else a.push({ k: "t", id: "w" + i, i: i, t: w.t + (o.slot === i || no.indexOf(i) >= 0 ? "" : w.a) });
      if (o.slot === i) a.push({ k: "c", id: "sl", g: 3 });
      if (o.gaps && !last) a.push({ k: "g", n: n++, i: i, inn: i === A.s1 && tw.indexOf("r") >= 0 });
      if (i === A.s1 && tw.indexOf("r") >= 0) { a.push({ k: "q", s: "r", id: "tr", g: o.gaps ? null : 3 }); if (o.gaps && !last) a.push({ k: "g", n: n++, i: i, out: true }); }
    });
    return a;
  }
  function lay13(els, y, maxW, fs, gap) {
    function W(e) { return e.k === "t" ? wid13(e.t, fs) + 4 : e.k === "q" ? fs * 1.15 : e.k === "c" ? fs * 1.2 : e.k === "g" ? 21 : e.wd * fs; }
    for (;;) { var t = 0; els.forEach(function (e, i) { e.w = W(e); if (i) { e.gg = e.g != null ? e.g : els[i - 1].k === "q" && els[i - 1].s === "l" ? 3 : gap; t += e.gg; } t += e.w; }); if (t <= maxW) break; fs *= 0.97; }
    var x = 300 - t / 2; els.forEach(function (e, i) { if (i) x += e.gg; e.x = x + e.w / 2; e.y = y; e.l = x; e.r = x + e.w; x += e.w; }); return fs;
  }
  function draw13(e, col) {
    if (e.k === "t") return txt13(e.id, e.t, e, FS, col);
    if (e.k === "q") return twinAt13(e.id, e.s, e.x, e.y - 6, FS / 32);
    if (e.k === "c") return '<rect id="' + e.id + '" x="' + e.l + '" y="' + (e.y - FS * 0.7) + '" width="' + e.w + '" height="' + FS * 1.4 + '" rx="8" fill="#EAF1FB" stroke="#5B6B86" stroke-width="3"/>';
    if (e.k === "b") return '<rect id="' + e.id + '" x="' + e.l + '" y="' + (e.y - FS * 0.75) + '" width="' + e.w + '" height="' + FS * 1.5 + '" rx="9" fill="#EAF1FB" stroke="#5B6B86" stroke-width="3"/>';
    return '<g id="g' + e.n + '" class="grabT" transform="translate(' + e.x.toFixed(1) + " " + e.y + ')"><rect x="-17" y="-36" width="34" height="76" fill="#fff" fill-opacity="0"/><circle cy="9" r="8.5" fill="#fff" stroke="#8A97AD" stroke-width="3.2"/></g>';
  }
  // the band runs from word a to word b (and holds the twins)
  function bandE(a, b) { var A = el13("w" + a) || el13("bx"), B = el13("w" + b) || el13("bx"), l = A.l, r = B.r, tl = el13("tl"), tr = el13("tr"); if (tl) l = tl.l + 2; if (tr) r = tr.r - 2; return '<rect class="bnd13" x="' + (l - 6) + '" y="' + (A.y - FS * 0.86) + '" width="' + (r - l + 12) + '" height="' + FS * 1.72 + '" rx="' + FS * 0.5 + '" fill="#FFE68A" stroke="#F2A81D" stroke-width="3"/>'; }
  function hold13() { setG("bdg", bandE(AA.s0, AA.s1)); }
  function tint13(ks, col) { EE.forEach(function (e) { if (e.k === "t" && AA.ws[e.i].k === ks) setG(e.id + "b", tt9(e.t, 0, FS * 0.35, FS.toFixed(1), col, 700)); }); }
  // draw the whole sentence again, finished: every mark in its place
  function full13(anim) { EE = list13(AA, {}); FS = lay13(EE, 54, 552, 33, 15); setG("sen", '<g id="bdg"></g><g class="' + (anim || "") + '">' + EE.map(function (e) { return draw13(e); }).join("") + "</g>"); hold13(); tint13("tg", "#1F5FC4"); }
  // one letter or mark of a word is the star: a yellow spot under it
  function spot13(e, dx) { var x = dx == null ? e.x : dx; return '<g id="arr9">' + arrowDn(x, e.y + 74).replace("<g transform", '<g transform') + "</g>"; }
  function arrUp(x, y) { return '<g transform="translate(' + x + " " + y + ') rotate(180)"><g class="bncT"><path d="M-9 -30 H9 V-8 H22 L0 16 L-22 -8 H-9Z" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/></g></g>'; }

  /* ---------- the stage: strip on top, one comic panel, the monster on the left, Bolt on the right ---------- */
  var DD = {};
  function stage13(d, o) {
    LM.sc = null; OO = o = o || {}; AA = dlg13(d); EE = list13(AA, o); FS = lay13(EE, 54, o.gaps ? 566 : o.wide ? 492 : 552, 33, o.gaps ? 5 : o.wide ? 34 : 15);
    GS = EE.filter(function (e) { return e.k === "g"; });
    var pr = PR13[d.pr] || {}; 
    show(svg(page13(o.pg || [["#7DD3F5", "#5CC3EC", "#A6E3FA"], ["#FFE08A", "#FFD36B", "#FFF0BF"], ["#C9B6F5", "#B9A2F0", "#DDD0FB"], ["#A8E6B8", "#93DBA6", "#CDF3D6"]][scene % 4]) + (o.nos ? "" : strip13(10, 88)) + '<g id="sen"><g id="bdg"></g>' + (o.nos ? "" : EE.map(function (e) { return draw13(e); }).join("")) + "</g>" +
      panel13("pn", 120, 110, 360, 208, d.pl || "park", '<g transform="translate(212 300) scale(1.25)">' + (pr.b || "") + '</g><g transform="translate(352 300)"><g id="ac" class="mv"><g>' + fg13("ac1", d.who, 1.42) + '</g></g><g transform="scale(1.42)">' + (pr.f || "") + "</g></g>") +
      '<g id="act"></g>' + gulp13("gl", 60, 318, 0.86, { n: VN, open: o.open }) + (o.noP ? "" : prof(553, 322, 0.5)) + '<g id="hmg"></g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  function burp13(tx, ty) { SFX.burp2(); var b = $("glb"); if (b) { b.classList.remove("brp13"); void b.getBoundingClientRect(); b.classList.add("brp13"); b.innerHTML = gulp13("zz", 0, 0, 0.86, { n: VN = Math.max(NV13[scene + 1], VN - 1), open: 1 }).replace(/^<g[^>]*><g[^>]*>/, "").replace(/<\/g><\/g>$/, ""); } $("fx").insertAdjacentHTML("beforeend", '<g id="vo13" class="mv" style="transform:translate(70px,250px)">' + tt9("♫", 0, 0, 46, "#E5533D", 800) + "</g>"); later(function () { moveTo("vo13", tx || 352, ty || 200, 0, 600); }, 60); later(function () { rm("vo13"); sparkle(tx || 352, ty || 200, true); SFX.chime(); }, 680); }
  // notes left in the belly when a scene starts
  var NV13 = [5, 4, 4, 3, 2, 2, 1, 0];

  /* ---------- the pictures beside the speaker: b = behind on the left, f = on the speaker ---------- */
  var tbl13 = '<path d="M-34 -30 H34 M-26 -30 V0 M26 -30 V0" stroke="#8A5A20" stroke-width="7" stroke-linecap="round" fill="none"/>';
  function mv13(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + h + "</g>"; }
  function cake13(n) { var h = '<rect x="-28" y="-30" width="56" height="30" rx="5" fill="#FF9BB3" stroke="#A81F52" stroke-width="3"/><path d="M-28 -20 q7 9 14 0 t14 0 t14 0 t14 0 V-30 H-28Z" fill="#fff" stroke="#A81F52" stroke-width="2"/>', i; for (i = 0; i < n; i++) { var x = (i - (n - 1) / 2) * 14; h += '<rect x="' + (x - 2.5) + '" y="-46" width="5" height="16" fill="#7DBDF5"/><path class="flt13" d="M' + x + " -60 q6 8 0 13 q-6 -5 0 -13Z" + '" fill="#FFB020"/>'; } return h; }
  function ball9(x, y, c) { return '<g class="flt13"><path d="M' + x + " " + (y + 26) + " Q" + (x + 6) + " " + (y + 50) + " " + x + " " + (y + 70) + '" stroke="#5B6B86" stroke-width="2.5" fill="none"/><ellipse cx="' + x + '" cy="' + y + '" rx="21" ry="26" fill="' + c + '" stroke="#1E2A4A" stroke-width="3"/><path d="M' + (x - 9) + " " + (y - 10) + ' q3 -7 9 -8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>'; }
  function note13(l) { return l.map(function (p) { return '<g class="flt13">' + tt9(p[2] || "♪", p[0], p[1], p[3] || 30, p[4] || "#6C4BD8", 800) + "</g>"; }).join(""); }
  var PR13 = {
    cake: { b: tbl13 + mv13(0, -34, 1, cake13(3)) },
    red: { b: ball9(0, -82, "#E5533D") },
    lights: { b: '<path d="M-60 0 V-84 M64 0 V-84" stroke="#8A5A20" stroke-width="6" stroke-linecap="round"/><path d="M-60 -80 Q2 -30 64 -80" stroke="#fff" stroke-width="3" fill="none"/>' + [[-44, -69, "#FFD84D"], [-22, -58, "#F2558A"], [2, -54, "#4FA3E8"], [26, -58, "#2FB36B"], [48, -69, "#FF8A3C"]].map(function (p) { return '<circle class="flt13" cx="' + p[0] + '" cy="' + (p[1] + 8) + '" r="9" fill="' + p[2] + '" stroke="#1E2A4A" stroke-width="2.5"/>'; }).join("") },
    gift: { b: parcel12("pg1", 0, 0, 0.9, { col: "#7DBDF5", wrap: "stars" }) },
    big: { b: parcel12("pg2", 4, 0, 1.45, { col: "#FF9BB3", wrap: "dots" }) },
    plate: { b: tbl13 + mv13(0, -35, 1, '<ellipse rx="27" ry="8" fill="#fff" stroke="#5B6B86" stroke-width="3"/><ellipse rx="15" ry="4" fill="#E9EFF7"/>') },
    wet: { b: '<ellipse cx="6" cy="-2" rx="44" ry="9" fill="#6DB8F0" stroke="#2F6FD6" stroke-width="3"/>', f: '<ellipse cy="3" rx="34" ry="6" fill="#6DB8F0" stroke="#2F6FD6" stroke-width="2.5"/>' + [[-26, -12], [26, -14], [-30, -28]].map(function (p) { return '<path class="flt13" d="M' + p[0] + " " + p[1] + 'q6 8 0 11 q-6 -3 0 -11Z" fill="#4FA3E8"/>'; }).join("") },
    star: { b: '<path d="M0 -180 V-112" stroke="#5B6B86" stroke-width="3"/>' + mv13(0, -92, 1.6, star5(17)) },
    sock: { b: '<path d="M-10 -52 H14 V-24 Q30 -18 28 -8 Q26 0 10 0 H-4 Q-14 -2 -12 -16Z" fill="#F2558A" stroke="#A81F52" stroke-width="3.5" stroke-linejoin="round"/><path d="M-10 -44 H14 M-11 -34 H14" stroke="#fff" stroke-width="4"/>' },
    loud: { b: '<rect x="-30" y="-62" width="60" height="62" rx="7" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/><circle cy="-24" r="17" fill="#8FA3C0" stroke="#1E2A4A" stroke-width="3"/><circle cy="-24" r="6" fill="#1E2A4A"/><circle cy="-50" r="6" fill="#8FA3C0"/>' + note13([[-36, -76, "♫", 36, "#E5533D"], [4, -92, "♪", 42], [40, -74, "♫", 34, "#1F8F55"]]) },
    clock: { b: mv13(0, -92, 1, '<circle r="29" fill="#fff" stroke="#6C4BD8" stroke-width="6"/><path d="M0 0 V-18 M0 0 H13" stroke="#1E2A4A" stroke-width="4.5" stroke-linecap="round"/>') + note13([[40, -56, "♫", 30, "#E5533D"], [-40, -40, "♪", 30]]) },
    boots: { b: '<path d="M-34 -44 H-12 V-16 Q2 -14 2 0 H-34Z M8 -44 H30 V-16 Q44 -14 44 0 H8Z" fill="#FFC93C" stroke="#C97A00" stroke-width="3.5" stroke-linejoin="round"/>' + mv13(44, -52, 0.5, star5(15)) + mv13(-42, -56, 0.5, star5(15)) },
    dance: { b: note13([[-34, -60, "♫", 38, "#E5533D"], [4, -96, "♪", 40], [34, -54, "♫", 34, "#1F8F55"]]) },
    juice: { b: tbl13 + mv13(0, -34, 1, '<path d="M-14 -44 H14 L10 0 H-10Z" fill="#FFB020" stroke="#C97A00" stroke-width="3.5" stroke-linejoin="round"/><path d="M4 -40 L14 -66" stroke="#E5533D" stroke-width="5" stroke-linecap="round"/><rect x="-8" y="-34" width="11" height="11" rx="2" fill="#DDF3FF" stroke="#7DBDF2" stroke-width="2"/>') + tt9("❄", -36, -64, 24, "#2F6FD6", 700) },
    candle: { b: tbl13 + mv13(0, -34, 1.2, cake13(3)) + '<path d="M-26 -118 q-7 -8 0 -16 q7 -8 0 -16 M24 -118 q-7 -8 0 -16 q7 -8 0 -16" stroke="#E5533D" stroke-width="4" fill="none" stroke-linecap="round"/>' },
    drum: { b: '<path d="M-32 -40 V-8 Q0 8 32 -8 V-40Z" fill="#E5533D" stroke="#7A1F2C" stroke-width="3.5"/><ellipse cy="-40" rx="32" ry="10" fill="#FFF9E6" stroke="#7A1F2C" stroke-width="3.5"/><path d="M-30 -34 L-16 -4 L0 -30 L16 -4 L30 -34" stroke="#FFD84D" stroke-width="3" fill="none"/><path d="M-14 -44 L-40 -74 M12 -44 L38 -74" stroke="#8A5A20" stroke-width="5" stroke-linecap="round"/>' },
    door: { b: '<rect x="-29" y="-110" width="62" height="110" fill="#FFF1C7" stroke="#5B3A1E" stroke-width="5"/><path d="M-29 -110 L-54 -98 V8 L-29 0Z" fill="#A86F36" stroke="#5B3A1E" stroke-width="4" stroke-linejoin="round"/><circle cx="-47" cy="-46" r="4" fill="#FFD84D"/>' },
    bike: { b: '<circle cx="-26" cy="-18" r="17" fill="none" stroke="#1E2A4A" stroke-width="5"/><circle cx="30" cy="-18" r="17" fill="none" stroke="#1E2A4A" stroke-width="5"/><path d="M-26 -18 L-10 -48 H20 L2 -18 H-26 M-10 -48 L2 -18 M30 -18 L18 -58 H28 M-16 -54 H-2" stroke="#E5533D" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
    snack: { b: '<path d="M-28 -22 H28 L20 0 H-20Z" fill="#7DBDF5" stroke="#1D3F86" stroke-width="3.5" stroke-linejoin="round"/><circle cx="-14" cy="-26" r="8" fill="#C98F4B" stroke="#8A5A20" stroke-width="2.5"/><circle cx="2" cy="-30" r="8" fill="#C98F4B" stroke="#8A5A20" stroke-width="2.5"/><circle cx="16" cy="-26" r="8" fill="#C98F4B" stroke="#8A5A20" stroke-width="2.5"/>' },
    quest: { b: '<path d="M0 0 V-62" stroke="#8A5A20" stroke-width="6"/><path d="M-40 -92 H28 L42 -76 L28 -60 H-40Z" fill="#FFE68A" stroke="#8A5A20" stroke-width="3.5" stroke-linejoin="round"/>' + tt9("?", -4, -66, 28, "#1E2A4A", 800) },
    huge: { b: mv13(0, 0, 2.1, cake13(3)) },
    forme: { b: parcel12("pg3", 0, 0, 0.95, { col: "#2FB36B", wrap: "stripes" }) + tt9("?", 0, -84, 34, "#E5533D", 800) },
    king: { f: '<path d="M-21 -78 L-25 -103 L-11 -91 L0 -108 L11 -91 L25 -103 L21 -78Z" fill="#FFD84D" stroke="#C97A00" stroke-width="3" stroke-linejoin="round"/>' },
    stars: { b: "" },
    help: { b: tbl13 + mv13(0, -34, 1, '<path d="M-24 -6 H24" stroke="#C9D2DE" stroke-width="7" stroke-linecap="round"/><path d="M-20 -14 H20 M-16 -21 H16" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-20 -14 H20 M-16 -21 H16" stroke="#7DBDF5" stroke-width="2"/>') },
    bencake: { b: tbl13 + mv13(0, -34, 1.15, cake13(3)) + '<rect x="-24" y="-24" width="48" height="19" rx="5" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>' + tt9("BEN", 0, -9, 15, "#1E2A4A", 800) },
    mic: { b: mic13(18, 0, 1.15) }
  };

  /* ---------- tap one thing ---------- q = { act9:"pull", sel:id, ok, doit, hint } */
  function pullTask(q, cb) {
    var my = run, done = false, r = $(q.sel); r.classList.add("grabT");
    chEl.innerHTML = '<div class="taphint">👆 ' + q.hint + "</div>";
    window.__t = { kind: "pull", ready: true, sel: "#" + q.sel };
    r.addEventListener("pointerdown", function (e) { if (done || paused || my !== run) return; e.preventDefault(); done = true; window.__t.ready = false; r.classList.remove("grabT"); chEl.innerHTML = ""; finish9(q, my, (q.doit && q.doit()) || 0, cb); });
  }
  /* ---------- put Comma (or a twin) on a round spot: drag, or tap a spot ---------- q = { act9:"gap", need:index in GS, why(e) → [key, en, zh], on() → ms, ok, hint } */
  var HM = [545, 158];
  function mover13(m) { return OO.mover === "r" ? twin13("r", 1.25, m) : com12(1.25, m); }
  function homeM() { setG("hmg", '<g id="cmd" class="mvT wig9" style="transform:translate(0px,0px)"><g><circle cx="' + HM[0] + '" cy="' + HM[1] + '" r="38" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><g class="mv" id="cmh" style="transform:translate(' + HM[0] + "px," + (HM[1] - 5) + 'px)"><g id="cmhb">' + mover13("") + "</g></g></g></g>"); }
  function cmdTo(dx, dy, ms, ease) { var e = $("cmd"); if (!e) return; e.style.transition = ms ? "transform " + ms + "ms " + (ease || "ease-out") : "none"; e.style.transform = "translate(" + dx + "px," + dy + "px)"; }
  function boing(dx, dy) { SFX.boing(); setG("cmhb", mover13("o")); var b = $("cmhb"); if (b) b.classList.add("spn12"); cmdTo(dx + 6, dy + 60, 260); later(function () { cmdTo(0, 0, 520, "ease-in"); }, 280); later(function () { setG("cmhb", mover13("")); if (b) b.classList.remove("spn12"); }, 900); }
  function gapTask(q, cb) {
    var my = run, busy = false, off = {}, ids = GS.map(function (e) { return e.n; }), T = window.__t = { kind: "gap", ready: true, ids: ids, need: [q.need()] }, nd = T.need[0];
    function hint(again) { chEl.innerHTML = '<div class="taphint">👆 ' + (again ? "Try again! <small>再试一次</small>" : q.hint) + "</div>"; }
    hint();
    function to(i) { return [GS[i].x - HM[0], GS[i].y + 10 - HM[1]]; }
    function put(i, near) {
      busy = true; T.ready = false; var e = $("cmd"); e.classList.remove("wig9"); e.querySelector("circle").setAttribute("visibility", "hidden"); chEl.innerHTML = ""; var p = to(i); cmdTo(p[0], p[1], near ? 140 : 420);
      later(function () {
        if (i === nd) { setG("hmg", ""); SFX.ding(); full13("grw12a"); sparkle(300, 60, true); finish9(q, my, q.on() + 200, cb); return; }
        var no = q.why(GS[i]); SFX.buzz(); later(function () { boing(p[0], p[1]); }, 450);
        later(function () { e.querySelector("circle").removeAttribute("visibility"); caption(no[1], no[2]); say(no[0], function () { if (my !== run) return; off[i] = 1; $("g" + i).classList.add("offT"); caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; e.classList.add("wig9"); hint(true); }); }, 1300);
      }, near ? 170 : 440);
    }
    ids.forEach(function (i) { $("g" + i).addEventListener("pointerdown", function (ev) { if (busy || paused || off[i] || my !== run) return; ev.preventDefault(); put(i, false); }); });
    var e = $("cmd"); e.classList.add("grabT");
    drag13(e, function () { return !(busy || paused || my !== run); }, function (dx, dy) { cmdTo(dx, dy, 0); }, function (dx, dy) {
      if (my !== run || busy) return; var best = -1, bd = 55;
      ids.forEach(function (i) { if (off[i]) return; var p = to(i), d = Math.sqrt((dx - p[0]) * (dx - p[0]) + (dy - p[1]) * (dy - p[1])); if (d < bd) { bd = d; best = i; } });
      if (best >= 0) put(best, true); else { cmdTo(0, 0, 300); SFX.whoosh(); e.classList.add("wig9"); }
    });
  }
  function drag13(e, ok, mvf, upf) {
    e.addEventListener("pointerdown", function (ev) {
      if (!ok()) return; ev.preventDefault(); e.classList.remove("wig9"); var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0;
      function mv(m) { dx = (m.clientX - sx) * k; dy = (m.clientY - sy) * k; mvf(dx, dy); }
      function up() { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); upf(dx, dy); }
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  /* ---------- stretch the band: drag the twins (or tap a word), then press Listen ---------- q = { act9:"band", a, b, voc, ok } */
  var NB13 = { more: ["nM", "Oops! That is too much. Hold only the words that somebody says. Try again!", "哎呀！抱得太多了。只抱住说出来的话。再试一次！"], less: ["nL", "Some spoken words are still outside. Try again!", "还有说出来的话在外面。再试一次！"], both: ["nB", "Hold all the spoken words, and only the spoken words. Try again!", "把说出来的话全抱住，别的都不要。再试一次！"] };
  function bandTask(q, cb) {
    var my = run, busy = false, a = q.a, b = q.b, n = AA.ws.length, T = window.__t = { kind: "band", ready: true, a: a, b: b, want: [AA.s0, AA.s1], n: n };
    function lx(i) { return el13("w" + i).l - 17; } function rx(i) { return el13("w" + i).r + 17; }
    function put(ms) { setG("bdg", bandE(a, b)); ["l", "r"].forEach(function (s) { var e = $("t" + s); e.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; e.style.transform = "translate(" + (s === "l" ? lx(a) : rx(b)) + "px,48px)"; }); T.a = a; T.b = b; }
    $("sen").insertAdjacentHTML("beforeend", twinAt13("tl", "l", lx(a), 48, FS / 30, "grabT") + twinAt13("tr", "r", rx(b), 48, FS / 30, "grabT")); put(0);
    $("sen").insertAdjacentHTML("afterbegin", ""); EE.forEach(function (e) { $(e.id).insertAdjacentHTML("beforeend", '<rect x="' + (-e.w / 2 - 6) + '" y="-34" width="' + (e.w + 12) + '" height="66" fill="#fff" fill-opacity="0"/>'); $(e.id).classList.add("grabT"); $(e.id).addEventListener("pointerdown", function (ev) { if (busy || paused || my !== run) return; ev.preventDefault(); var i = e.i; if (i < a) a = i; else if (i > b) b = i; else if (i - a < b - i) a = i; else b = i; SFX.tap(); put(180); }); });
    setG("hmg", '<g id="hear" class="grabT"><g class="wig9"><g><circle cx="' + HM[0] + '" cy="' + HM[1] + '" r="38" fill="#2FB36B" stroke="#176B3E" stroke-width="5"/><path d="M' + (HM[0] - 11) + " " + (HM[1] - 25) + " V" + (HM[1] + 7) + " L" + (HM[0] + 19) + " " + (HM[1] - 9) + 'Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>' + tt9("Listen", HM[0], HM[1] + 25, 15, "#fff", 800) + "</g></g></g>");
    function hint(again) { chEl.innerHTML = '<div class="taphint">👆 ' + (again ? "Try again! <small>再试一次</small>" : "Pull the twins. Then tap Listen! <small>拉动双胞胎，再点 Listen</small>") + "</div>"; }
    hint();
    ["l", "r"].forEach(function (s) {
      var x0 = 0; drag13($("t" + s), function () { if (busy || paused || my !== run) return false; x0 = s === "l" ? lx(a) : rx(b); return true; }, function (dx) {
        var x = x0 + dx, e = $("t" + s), i, best = 0, bd = 1e9; for (i = s === "l" ? 0 : a; i < (s === "l" ? b + 1 : n); i++) { var d = Math.abs(x - (s === "l" ? lx(i) : rx(i))); if (d < bd) { bd = d; best = i; } }
        if (s === "l") { if (best !== a) SFX.tick(); a = best; } else { if (best !== b) SFX.tick(); b = best; } setG("bdg", bandE(a, b)); e.style.transition = "none"; e.style.transform = "translate(" + x + "px,48px)"; T.a = a; T.b = b;
      }, function () { put(150); SFX.boing(); });
    });
    $("hear").addEventListener("pointerdown", function (ev) {
      if (busy || paused || my !== run) return; ev.preventDefault(); busy = true; T.ready = false; chEl.innerHTML = ""; SFX.click(); var ok = a === AA.s0 && b === AA.s1, ms = part13(q.voc, a, b, "");
      if (ok) { setG("hmg", ""); later(function () { SFX.ding(); full13(); }, ms - 150); finish9(q, my, ms + 250, cb); return; }
      later(function () { SFX.buzz(); var no = NB13[a <= AA.s0 && b >= AA.s1 ? "more" : a >= AA.s0 && b <= AA.s1 ? "less" : "both"]; caption(no[1], no[2]); say(no[0], function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; hint(true); }); }, ms);
    });
  }
  /* ---------- the voice dial: tap a face, hear the same words in that voice ---------- */
  function dialTask13(q, cb) {
    var my = run, busy = false, x = 522, y = 262; setG("hmg", '<g class="pop">' + dial13("dl", x, y, 1, "") + ["mouse", "giant", "robot"].map(function (k, i) { return '<rect id="dk' + i + '" class="grabT" x="' + (x + (i * 44 - 66)) + '" y="' + (y - 76) + '" width="44" height="112" fill="#fff" fill-opacity="0"/>'; }).join("") + "</g>");
    chEl.innerHTML = '<div class="taphint">👆 Tap a face on the dial <small>点转盘上的一张脸</small></div>'; window.__t = { kind: "dial", ready: true };
    ["mouse", "giant", "robot"].forEach(function (k, i) { $("dk" + i).addEventListener("pointerdown", function (ev) { if (busy || paused || my !== run) return; ev.preventDefault(); busy = true; window.__t.ready = false; chEl.innerHTML = ""; SFX.click(); var o = $("dl").parentNode; $("dl").querySelector(".ndl13").style.transform = "rotate(" + VO13[k][2] + "deg)"; later(function () { var e = $("ac").firstChild; e.style.transition = "transform .4s"; e.style.transform = k === "mouse" ? "scale(.6)" : k === "giant" ? "scale(1.3)" : ""; if (k === "robot") $("ac").classList.add("rbt13"); wait(function () { if (my === run) cb(); }, part13(q.voc, AA.s0, AA.s1, k) + 900); }, 400); }); });
  }
  function act9Task(q, cb) { return q.act9 === "pull" ? pullTask(q, cb) : q.act9 === "gap" ? gapTask(q, cb) : q.act9 === "band" ? bandTask(q, cb) : q.act9 === "dial" ? dialTask13(q, cb) : carTask(q, cb); }

  // a rest: the child can stop here and go on another day
  function REST(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { show(svg(page13(["#C9B6F5", "#B9A2F0", "#DDD0FB"]) + '<ellipse cx="236" cy="296" rx="176" ry="20" fill="#7DBDF2" stroke="#2F6FD6" stroke-width="4"/>' + gulp13("gl", 110, 296, 1.1, { n: VN }) + twinAt13("cs", "l", 250, 236, 2.4, "", "z") + twinAt13("ct", "r", 350, 236, 2.4, "", "z") + prof(500, 318, 0.9) + '<g id="act"></g><g id="ui"></g><g id="fx"></g>')); saveAt(scene + 1); SFX.chime(); var my = run; later(function () { if (my !== run || window.__key !== key) return; add('<g id="zz9">' + tt9("Z", 312, 160, 32, "#4B2C9A", 800) + tt9("z", 340, 130, 25, "#4B2C9A", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); setG("csb", twin13("l", 2.4)); setG("ctb", twin13("r", 2.4)); SFX.chime(); return 700; } }];
  }
  // the words light up one by one while the voice reads them
  function wrap9(el) { Array.prototype.slice.call(el.childNodes).forEach(function (n) { if (n.nodeType === 1) return wrap9(n); if (n.nodeType !== 3) return; var f = document.createDocumentFragment(), re = /[A-Za-z0-9']+/g, t = n.nodeValue, m, at = 0, s; while ((m = re.exec(t))) { f.appendChild(document.createTextNode(t.slice(at, m.index))); s = document.createElement("span"); s.className = "cwT"; s.textContent = m[0]; f.appendChild(s); at = m.index + m[0].length; } f.appendChild(document.createTextNode(t.slice(at))); n.parentNode.replaceChild(f, n); }); }
  var LITK = "", LM = { k: "", c: "", on: null, sc: null, it: null };
  player.addEventListener("ended", function () { LITK = ""; Array.prototype.forEach.call(enEl.querySelectorAll(".cwT.on"), function (e) { e.classList.remove("on"); }); });
  setInterval(function () { if (LM.c && LITK && LITK !== LM.k) { lampsOff13(); LM.k = LM.c = ""; LM.on = null; } if (!LITK || paused || player.paused) return; var L = WB[LITK] || [], E = enEl.querySelectorAll(".cwT"), t = player.currentTime * 1000, i, n = -1; if (E.length !== L.length) return; for (i = 0; i < L.length; i++) if (L[i][1] <= t + 40) n = i; for (i = 0; i < E.length; i++) E[i].classList.toggle("on", i === n); lamps13(LITK, L, n); }, 60);
  /* ---------- the voice says "comma", "period", "question mark" ...: that mark lights up in the sentence, until the next one or the end of the line ---------- */
  // which mark does word n name? "no comma" and "not a period" light nothing
  function name13(L, n) {
    function w(i) { return L[i] ? L[i][0].toLowerCase().replace(/[^a-z]/g, "") : ""; }
    if (w(n - 1) === "no" || w(n - 2) === "not") return "";
    var x = w(n); return x === "comma" ? "," : x === "period" ? "." : x === "question" && w(n + 1) === "mark" ? "?" : x === "exclamation" ? "!" : x === "capital" ? "A" : x === "twins" || x === "quotation" ? "q" : "";
  }
  function lamps13(key, L, n) {
    if (key !== LM.k) { lampsOff13(); LM.k = key; LM.c = ""; LM.on = null; }
    var i, c = ""; for (i = 0; i <= n; i++) c = name13(L, i) || c; if (!c) return;
    if (c !== LM.c) { lampsOff13(); LM.c = c; LM.on = null; }
    if (LM.on && document.body.contains(LM.on)) return; LM.on = find13(key, c);
  }
  player.addEventListener("ended", function () { var k = LM.k; if (LM.c) later(function () { if (LM.k === k) { lampsOff13(); LM.k = ""; } }, 700); });
  function find13(key, c) {
    var po = document.querySelectorAll(".prow.lit"), row = po[po.length - 1], e, T, i, j, t, s;
    if (row) { // the map: the example of this row
      if (c === "q") { e = row.querySelector(".ptr"); e.classList.add("lmpT13"); return e; }
      T = row.querySelectorAll(".tk b, .mk13"); for (i = 0; i < T.length; i++) if (T[i].textContent === (c === "A" ? "I" : c)) { T[i].classList.add(T[i].classList.contains("mk13") ? "lmpT13" : "lmpH13"); return T[i]; } return null;
    }
    if (key === "fq4no") { t = LM.it && LM.it.querySelector("text"); return t && lampAt13(t, 0); } // the word that was tapped
    if (c === "q" && $("tlb") && !LM.sc) { ["tlb", "trb"].forEach(function (d) { var b = $(d); if (!b) return; b.classList.add("lmpT13"); b.insertAdjacentHTML("afterbegin", '<g class="lamp13"><circle cy="6" r="' + (FS * 0.72).toFixed(1) + '" fill="#FFEB3B" stroke="#E5533D" stroke-width="3.5"/></g>'); }); return $("tlb"); }
    if (LM.sc && !document.body.contains(LM.sc)) LM.sc = null;
    if (c === "A" && !LM.sc && $("sen")) { e = $("w" + AA.s0 + "b"); t = e && e.querySelector("text"); return t && lampAt13(t, 0); }
    T = (LM.sc || $("sen") || $("act") || document.createElement("i")).querySelectorAll("text"); T = Array.prototype.filter.call(T, function (z) { return !z.closest || !z.closest(".lamp13"); });
    if (c === "." && key !== "eq3no0") { for (j = T.length - 1; j >= 0; j--) { s = T[j].textContent; i = s.lastIndexOf("."); if (i >= 0) return lampAt13(T[j], i); } return null; }
    for (j = 0; j < T.length; j++) { s = T[j].textContent; if (c === "A") { i = s.indexOf("“") + 1; if (!i && T.length > 1) continue; return lampAt13(T[j], i); } i = s.indexOf(c === "q" ? "“" : c); if (i >= 0) { if (c === "q" && s.indexOf("”") > 0) lamp13(T[j], s.indexOf("”")); return lampAt13(T[j], i); } }
    return null;
  }
  function lampAt13(t, i) { var r = lamp13(t, i); return r && r[1]; }
  /* ===================== Bolt's Lost and Found: shared by the lesson and the games =====================
     A possessive says who a thing belongs to: owner + hook (apostrophe) + thing.
     own14(word, many) knows the rule: one owner → ’s; many owners whose word ends in s → ’ after the s; many without an s at the end → ’s. */
  var PL14 = { dog: "dogs", cat: "cats", frog: "frogs", duck: "ducks", bird: "birds", mouse: "mice", goose: "geese", child: "children" };
  function own14(w, n) { var t = n > 1 ? PL14[w] : w; return t + (/s$/.test(t) && n > 1 ? "’" : "’s"); }
  // small helpers: a mouse with a brown coat (not Mo), a goose, a bird; feet at (0, 0)
  function mouse14(s, c) { c = c || ["#C99A6B", "#8A5A2E"]; return '<g transform="scale(' + (s || 1) + ')"><path d="M20 -10 q22 2 18 -16" stroke="#E79AAE" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="-8" cy="-2" rx="9" ry="4" fill="#E79AAE"/><ellipse cx="10" cy="-2" rx="9" ry="4" fill="#E79AAE"/><ellipse cy="-20" rx="21" ry="18" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3"/><ellipse cy="-15" rx="12" ry="11" fill="#F6E3CF"/><circle cx="-16" cy="-56" r="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3"/><circle cx="16" cy="-56" r="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3"/><circle cx="-16" cy="-56" r="6" fill="#F4B6C4"/><circle cx="16" cy="-56" r="6" fill="#F4B6C4"/><ellipse cy="-43" rx="19" ry="16" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3"/><circle cx="-7" cy="-46" r="3.2" fill="#1E2A4A"/><circle cx="7" cy="-46" r="3.2" fill="#1E2A4A"/><circle cy="-39" r="3.4" fill="#E5607F"/><path d="M-5 -34 q5 4 10 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>'; }
  function goose14(s) { return '<g transform="scale(' + (s || 1) + ')"><path d="M-6 0 V-14 M8 0 V-14 M-12 0 H-2 M2 0 H14" stroke="#F28A1D" stroke-width="5" stroke-linecap="round"/><path d="M-40 -32 L-24 -42 Q6 -46 10 -62 V-78 Q12 -94 26 -92 Q38 -90 36 -76 Q34 -68 28 -64 Q32 -30 20 -18 Q2 -8 -18 -16 Q-32 -20 -40 -32Z" fill="#fff" stroke="#5B6B86" stroke-width="3.5" stroke-linejoin="round"/><path d="M36 -82 L54 -76 L36 -71Z" fill="#F28A1D" stroke="#B85C00" stroke-width="2.5" stroke-linejoin="round"/><circle cx="27" cy="-82" r="3.4" fill="#1E2A4A"/><path d="M-20 -34 Q-4 -40 8 -30 Q-4 -18 -20 -24" fill="#E4EAF3" stroke="#5B6B86" stroke-width="3"/></g>'; }
  function bird14(s) { return '<g transform="scale(' + (s || 1) + ')"><path d="M-7 0 V-12 M7 0 V-12 M-12 0 H-3 M3 0 H12" stroke="#E07B00" stroke-width="4" stroke-linecap="round"/><path d="M-20 -26 L-38 -34 L-34 -18Z" fill="#3C8BD9" stroke="#1D4F8F" stroke-width="3" stroke-linejoin="round"/><circle cy="-31" r="23" fill="#5BB0F2" stroke="#1D4F8F" stroke-width="3"/><path d="M-6 -53 q2 -12 10 -10 M2 -54 q6 -9 13 -4" stroke="#1D4F8F" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cy="-22" rx="13" ry="11" fill="#E3F3FF"/><circle cx="-7" cy="-37" r="5.5" fill="#fff"/><circle cx="9" cy="-37" r="5.5" fill="#fff"/><circle cx="-6" cy="-36" r="2.8" fill="#1E2A4A"/><circle cx="10" cy="-36" r="2.8" fill="#1E2A4A"/><path d="M-4 -31 L2 -23 L8 -31Z" fill="#FFB020" stroke="#B87400" stroke-width="2" stroke-linejoin="round"/></g>'; }
  function fig14(id, w, s) { s = s || 1; return w === "mouse" ? mouse14(1.1 * s) : w === "goose" ? goose14(0.82 * s) : w === "bird" ? bird14(1.1 * s) : fig12(id, w === "Mo" ? "mo" : w, s); }
  var KIDS14 = ["Mia", "Ben", "Kim"];
  // n owners in a row, feet at (0, 0); each one is #id0, #id1 ... with an inner #id0b that can jump
  function gang14(id, w, n, s, gap) { var h = "", i; gap = gap || { dog: 84, goose: 88, cat: 74, duck: 72, bird: 66, mouse: 68, frog: 68 }[w] || 62; for (i = 0; i < n; i++) h += '<g id="' + id + i + '" class="mv" style="transform:translate(' + ((i - (n - 1) / 2) * gap * s).toFixed(1) + 'px,0px)"><g id="' + id + i + 'b">' + fig14(id + i + "f", w === "child" ? KIDS14[n > 1 ? i : 0] : w, s) + "</g></g>"; return h; }

  // the things, bottom at (0, 0), about 50 wide at s = 1
  var TH14 = {
    bone: '<path d="M-20 -9 H20" stroke="#8C7A5C" stroke-width="15"/><g fill="#FFF6E0" stroke="#8C7A5C" stroke-width="3"><circle cx="-22" cy="-15" r="8"/><circle cx="-22" cy="-5" r="8"/><circle cx="22" cy="-15" r="8"/><circle cx="22" cy="-5" r="8"/></g><path d="M-22 -10 H22" stroke="#FFF6E0" stroke-width="10"/>',
    hat: '<ellipse cy="-6" rx="31" ry="7" fill="#8C5BC9" stroke="#4B2C9A" stroke-width="3"/><path d="M-18 -8 Q-18 -34 0 -34 Q18 -34 18 -8 Q0 -2 -18 -8Z" fill="#A77BE0" stroke="#4B2C9A" stroke-width="3"/><path d="M-18 -14 Q0 -8 18 -14" stroke="#FFD84D" stroke-width="6" fill="none"/>',
    cup: '<path d="M16 -28 q16 0 14 11 q-2 9 -17 8" stroke="#1F6FB5" stroke-width="5" fill="none"/><path d="M-18 -36 H18 L14 0 H-14Z" fill="#6DC1F5" stroke="#1F6FB5" stroke-width="3.5" stroke-linejoin="round"/><path d="M-16 -22 H16" stroke="#fff" stroke-width="6"/>',
    kite: '<path d="M0 -58 L22 -32 L0 0 L-22 -32Z" fill="#E5533D" stroke="#A32A18" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 -58 V0 M-22 -32 H22" stroke="#FFD84D" stroke-width="3"/><path d="M0 0 q-14 5 -8 12 t-10 9" stroke="#2F6FD6" stroke-width="3.5" fill="none"/>',
    umbrella: '<path d="M0 -44 V-4 q0 8 9 6" stroke="#7A4A1E" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M-32 -34 Q-28 -62 0 -64 Q28 -62 32 -34 Q22 -42 11 -34 Q0 -42 -11 -34 Q-22 -42 -32 -34Z" fill="#FFB020" stroke="#B87400" stroke-width="3.5" stroke-linejoin="round"/>',
    ball: '<circle cy="-20" r="20" fill="#E5533D" stroke="#A32A18" stroke-width="3.5"/><path d="M-19 -24 Q0 -10 19 -24" stroke="#fff" stroke-width="6" fill="none"/>',
    drum: '<path d="M-24 -32 V-6 Q0 8 24 -6 V-32Z" fill="#E5533D" stroke="#7A1F2C" stroke-width="3.5"/><ellipse cy="-32" rx="24" ry="9" fill="#FFF6E0" stroke="#7A1F2C" stroke-width="3.5"/><path d="M-22 -24 L-10 -2 L2 -22 L12 -2 L22 -24" stroke="#FFD84D" stroke-width="3" fill="none"/>',
    house: '<rect x="-30" y="-36" width="60" height="36" fill="#F2B56B" stroke="#8A5A20" stroke-width="4"/><path d="M-40 -34 L0 -66 L40 -34Z" fill="#E5533D" stroke="#7A1F2C" stroke-width="4" stroke-linejoin="round"/><path d="M-13 0 V-14 Q-13 -27 0 -27 Q13 -27 13 -14 V0Z" fill="#5B3A1E"/>',
    nest: '<ellipse cx="-13" cy="-22" rx="9" ry="12" fill="#E3F3FF" stroke="#5B9BD5" stroke-width="2.5"/><ellipse cx="4" cy="-24" rx="9" ry="12" fill="#E3F3FF" stroke="#5B9BD5" stroke-width="2.5"/><ellipse cx="18" cy="-21" rx="8" ry="11" fill="#E3F3FF" stroke="#5B9BD5" stroke-width="2.5"/><path d="M-38 -20 Q0 -8 38 -20 Q34 0 0 0 Q-34 0 -38 -20Z" fill="#B9813F" stroke="#6E4514" stroke-width="3.5" stroke-linejoin="round"/><path d="M-28 -10 L-6 -4 M-10 -11 L14 -5 M8 -9 L28 -8" stroke="#6E4514" stroke-width="2.5"/>',
    bed: '<ellipse cy="-12" rx="42" ry="14" fill="#F2558A" stroke="#A81F52" stroke-width="3.5"/><ellipse cy="-15" rx="28" ry="8" fill="#FFE0EA"/><path d="M-42 -12 Q-40 4 0 4 Q40 4 42 -12" fill="#D93B70" stroke="#A81F52" stroke-width="3.5"/>',
    boat: '<path d="M0 -20 V-64" stroke="#7A4A1E" stroke-width="5"/><path d="M5 -62 L34 -26 H5Z" fill="#fff" stroke="#5B6B86" stroke-width="3" stroke-linejoin="round"/><path d="M-42 -20 H42 Q34 0 18 0 H-18 Q-34 0 -42 -20Z" fill="#C97A3A" stroke="#6E3B10" stroke-width="3.5" stroke-linejoin="round"/>',
    toys: '<rect x="-38" y="-22" width="22" height="22" rx="3" fill="#5BB0F2" stroke="#1D4F8F" stroke-width="3"/>' + tt9("A", -27, -5, 17, "#fff", 800) + '<circle cx="-2" cy="-34" r="11" fill="#C98B4B" stroke="#7A4A1E" stroke-width="3"/><circle cx="-10" cy="-43" r="4.5" fill="#C98B4B" stroke="#7A4A1E" stroke-width="2.5"/><circle cx="6" cy="-43" r="4.5" fill="#C98B4B" stroke="#7A4A1E" stroke-width="2.5"/><ellipse cx="-2" cy="-12" rx="13" ry="12" fill="#C98B4B" stroke="#7A4A1E" stroke-width="3"/><circle cx="-6" cy="-36" r="1.8" fill="#1E2A4A"/><circle cx="2" cy="-36" r="1.8" fill="#1E2A4A"/><circle cx="28" cy="-12" r="12" fill="#FFD84D" stroke="#C97A00" stroke-width="3"/><path d="M17 -14 q11 7 22 0" stroke="#E5533D" stroke-width="4" fill="none"/>',
    cheese: '<path d="M-32 -14 L20 -40 Q32 -32 32 -14Z" fill="#FFE68A" stroke="#C99700" stroke-width="3.5" stroke-linejoin="round"/><path d="M-32 -14 H32 V0 H-32Z" fill="#FFD23F" stroke="#C99700" stroke-width="3.5" stroke-linejoin="round"/><circle cx="-14" cy="-7" r="4" fill="#E0A800"/><circle cx="8" cy="-6" r="3.4" fill="#E0A800"/><circle cx="16" cy="-24" r="4.4" fill="#E0A800"/>',
    crown: '<path d="M-28 0 L-32 -34 L-15 -18 L0 -42 L15 -18 L32 -34 L28 0Z" fill="#FFD84D" stroke="#C97A00" stroke-width="3.5" stroke-linejoin="round"/><circle cx="-14" cy="-8" r="4" fill="#E5533D"/><circle cy="-9" r="4.5" fill="#2F6FD6"/><circle cx="14" cy="-8" r="4" fill="#1F9E5A"/>',
    cake: '<rect x="-30" y="-22" width="60" height="22" rx="5" fill="#FFB3C7" stroke="#C2486B" stroke-width="3"/><rect x="-20" y="-40" width="40" height="19" rx="5" fill="#FFF1C7" stroke="#C97A00" stroke-width="3"/><path d="M-29 -15 q7 8 14 0 t14 0 t14 0 t16 0" stroke="#fff" stroke-width="4.5" fill="none"/><path d="M0 -40 V-51" stroke="#2F6FD6" stroke-width="4"/><circle cy="-55" r="4" fill="#FFB62E"/>',
    pond: '<ellipse cy="-6" rx="52" ry="13" fill="#6DC1F5" stroke="#2F6FD6" stroke-width="3.5"/><path d="M-30 -8 q7 -5 14 0 M6 -4 q7 -5 14 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="-11" rx="10" ry="4" fill="#5DB56A"/>'
  };
  function thing14(k, s, c) { return '<g transform="scale(' + (s || 1) + ')">' + (c ? TH14[k].replace(/#FFD84D|#FFB3C7|#6DC1F5/, c) : TH14[k]) + "</g>"; }

  // Hook: the apostrophe. (0, 0) = middle, about 30 wide and 44 high at s = 1. mood "" | "z" | "o"
  function hook14(s, mood) {
    return '<g transform="scale(' + (s || 1) + ')"><path d="M-2 -20 A13 13 0 1 0 -1 5 Q0 14 -9 22 Q17 14 13 -8 A14 14 0 0 0 -2 -20Z" fill="#E5533D" stroke="#8E1F12" stroke-width="3" stroke-linejoin="round"/>' + (mood === "z" ? '<path d="M-10 -8 h7 M3 -8 h6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>' : '<circle cx="-6" cy="-9" r="4.8" fill="#fff"/><circle cx="6" cy="-9" r="4.8" fill="#fff"/><circle cx="-5" cy="-8" r="2.4" fill="#1E2A4A"/><circle cx="7" cy="-8" r="2.4" fill="#1E2A4A"/>') + (mood === "o" ? '<ellipse cy="0" rx="2.6" ry="3.2" fill="#8E1F12"/>' : '<path d="M-4 -1 q5 5 9 0" stroke="#8E1F12" stroke-width="2.6" fill="none" stroke-linecap="round"/>') + "</g>";
  }
  function hookAt14(id, x, y, s, cl, mood) { return '<g id="' + id + '" class="mv ' + (cl || "") + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + hook14(s, mood) + '</g><rect x="-34" y="-38" width="68" height="76" fill="#fff" fill-opacity="0"/></g>'; }

  // Whoosh, the cheeky little wind. middle at (0, 0), about 120 wide at s = 1. mood "" | "blow" | "sad" | "happy"
  function whoosh14(id, x, y, s, mood) {
    var e = mood === "sad" ? '<path d="M-26 -14 l12 -5 M22 -19 l12 5" stroke="#1D4F8F" stroke-width="4" stroke-linecap="round"/>' : mood === "blow" ? '<path d="M-26 -19 l12 5 M22 -14 l12 -5" stroke="#1D4F8F" stroke-width="4" stroke-linecap="round"/>' : "";
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g class="flt13"><g transform="scale(' + (s || 1) + ')"><path d="M-6 40 Q38 46 40 62 Q36 76 18 72 Q8 66 18 60" stroke="#7FC3EE" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-50 24 Q-70 4 -52 -14 Q-52 -42 -24 -42 Q-4 -62 20 -46 Q48 -48 50 -20 Q70 -4 54 18 Q48 40 20 38 Q-4 50 -24 38 Q-44 40 -50 24Z" fill="#CDEBFF" stroke="#4A9AD4" stroke-width="4.5"/><path d="M-16 -44 q-6 -18 10 -20 q12 0 8 10" stroke="#4A9AD4" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="-34" cy="12" r="8" fill="#FFB3C7"/><circle cx="42" cy="12" r="8" fill="#FFB3C7"/><circle cx="-16" cy="-2" r="8.5" fill="#fff" stroke="#1D4F8F" stroke-width="2.5"/><circle cx="24" cy="-2" r="8.5" fill="#fff" stroke="#1D4F8F" stroke-width="2.5"/><circle cx="-14" cy="0" r="4" fill="#1E2A4A"/><circle cx="26" cy="0" r="4" fill="#1E2A4A"/>' + e +
      (mood === "blow" ? '<ellipse cx="4" cy="20" rx="9" ry="10" fill="#1D4F8F"/>' : mood === "sad" ? '<path d="M-6 24 q10 -10 20 0" stroke="#1D4F8F" stroke-width="4.5" fill="none" stroke-linecap="round"/><path class="drp14" d="M-20 10 q-6 9 0 12 q7 -3 0 -12Z" fill="#4A9AD4"/>' : mood === "happy" ? '<path d="M-10 13 H18 Q16 31 4 31 Q-8 31 -10 13Z" fill="#1D4F8F"/><path d="M-3 26 q7 -6 14 0 q-7 6 -14 0Z" fill="#F2558A"/>' : '<path d="M-6 16 q12 12 22 -2" stroke="#1D4F8F" stroke-width="4.5" fill="none" stroke-linecap="round"/>') + "</g></g></g></g>";
  }
  // lines of wind across the stage
  function gust14(y, d) { var h = "", i; for (i = 0; i < 5; i++) h += '<path class="gst14" style="animation-delay:' + i * 0.09 + 's" d="M' + (d < 0 ? 600 : -40) + " " + (y - 50 + i * 26) + " q" + (d < 0 ? "-40 -16 -80 0 t-80 0" : "40 -16 80 0 t80 0") + '" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>'; return '<g class="' + (d < 0 ? "gsl14" : "") + '">' + h + "</g>"; }

  // a luggage tag with a string. words = html already placed around (0, 0); w x h = size
  function tag14(id, x, y, w, h, inside, col) { col = col || ["#FFF3CF", "#B07A00"]; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><path d="M' + (-w / 2 + 16) + " " + -h / 2 + " H" + (w / 2 - 12) + " Q" + w / 2 + " " + -h / 2 + " " + w / 2 + " " + (-h / 2 + 12) + " V" + (h / 2 - 12) + " Q" + w / 2 + " " + h / 2 + " " + (w / 2 - 12) + " " + h / 2 + " H" + (-w / 2 + 16) + " L" + (-w / 2 - 12) + ' 0Z" fill="' + col[0] + '" stroke="' + col[1] + '" stroke-width="4" stroke-linejoin="round"/><circle cx="' + (-w / 2 + 10) + '" r="6" fill="#fff" stroke="' + col[1] + '" stroke-width="3"/>' + (inside || "") + "</g></g>"; }
  // the room of the Lost and Found: shelves, a counter line and a sign. o.g = where the floor starts
  function room14(o) {
    o = o || {}; var g = o.g || 236, h = '<rect width="600" height="330" fill="#FFE9C9"/><g fill="#FFDFB0">', i; for (i = 0; i < 10; i++) h += '<rect x="' + i * 60 + '" width="30" height="' + g + '"/>'; h += '</g><rect y="' + g + '" width="600" height="' + (330 - g) + '" fill="#CFE3D4"/><path d="M0 ' + g + ' H600" stroke="#7FA58C" stroke-width="6"/><path d="M0 ' + (g + 34) + " H600 M0 " + (g + 68) + ' H600" stroke="#B4D0BC" stroke-width="3"/>';
    if (o.shelf) h += [[20, 96], [430, 96]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="150" height="10" rx="3" fill="#8A5A20"/>'; }).join("") + gAt(56, 96, 0.8, thing14("drum")) + gAt(128, 96, 0.8, thing14("umbrella")) + gAt(466, 96, 0.8, thing14("cup")) + gAt(540, 96, 0.8, thing14("hat"));
    if (o.sign) h += '<path d="M220 0 V22 M380 0 V22" stroke="#8A5A20" stroke-width="5"/><rect x="180" y="18" width="240" height="44" rx="10" fill="#2F8F83" stroke="#14564E" stroke-width="4"/>' + tt9("LOST AND FOUND", 300, 49, 25, "#fff", 800);
    return h;
  }
  function park14(o) { o = o || {}; var g = o.g || 214; return '<rect width="600" height="330" fill="#BFE8FF"/><circle cx="545" cy="46" r="26" fill="#FFD84D" stroke="#F2A81D" stroke-width="4"/><path d="M60 62 q0 -20 22 -18 q10 -18 32 -8 q24 -6 24 16 q14 2 12 14 H54 q-6 -2 6 -4Z M350 48 q0 -16 18 -14 q8 -14 26 -6 q20 -4 20 12 q12 2 10 12 H346 q-6 -2 4 -4Z" fill="#fff"/><path d="M0 ' + (g + 8) + " Q150 " + (g - 18) + " 300 " + g + " T600 " + (g - 4) + ' V330 H0Z" fill="#8FD47F"/><path d="M0 ' + (g + 60) + " Q200 " + (g + 40) + " 400 " + (g + 58) + " T600 " + (g + 48) + ' V330 H0Z" fill="#79C56A"/>'; }
  // the three clues: a string, a coloured tail and a corner: together they are a kite
  function clue14(k, s) { return '<g transform="scale(' + (s || 1) + ')"><circle r="30" fill="#fff" stroke="#6C4BD8" stroke-width="5"/>' + (k === 0 ? '<path d="M-18 10 q8 -24 14 -6 t18 -12" stroke="#5B6B86" stroke-width="4" fill="none" stroke-linecap="round"/>' : k === 1 ? '<path d="M-14 -16 q16 8 6 16 t12 16" stroke="#2F6FD6" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-14 -4 l12 -4 l-2 10Z M0 10 l12 -4 l-2 10Z" fill="#FFB020"/>' : '<path d="M0 -18 L18 14 H-18Z" fill="#E5533D" stroke="#A32A18" stroke-width="3" stroke-linejoin="round"/>') + "</g>"; }
  // Whoosh's kite, big and colourful; middle at (0, 0). dark = only its shadow
  function kite14(s, dark) { var c = dark ? ["#33437F", "#33437F", "#33437F", "#33437F"] : ["#FF8A3C", "#8C5BC9", "#FFD84D", "#1F9E5A"]; return '<g transform="scale(' + (s || 1) + ')"><path d="M0 56 q-22 14 -6 30 t-8 30" stroke="' + (dark ? "#33437F" : "#2F6FD6") + '" stroke-width="5" fill="none"/><path d="M0 -56 L40 -8 H0Z" fill="' + c[0] + '"/><path d="M0 -56 L-40 -8 H0Z" fill="' + c[1] + '"/><path d="M-40 -8 L0 56 V-8Z" fill="' + c[2] + '"/><path d="M40 -8 L0 56 V-8Z" fill="' + c[3] + '"/><path d="M0 -56 L40 -8 L0 56 L-40 -8Z" fill="none" stroke="#1E2A4A" stroke-width="5" stroke-linejoin="round"/><path d="M-16 78 l14 -8 v16Z M-2 78 l12 -8 v16Z M-20 104 l12 -7 v14Z M-8 104 l12 -7 v14Z" fill="' + (dark ? "#33437F" : "#E5533D") + '"/></g>'; }
  // a phrase in pieces on one line. P = [{ t: text, k: "w" | "g" gap | "h" hook, w }]; adds x (middle) and w, returns the size used
  function line14(P, cx, maxW, fs, gap) { for (;;) { var t = 0; P.forEach(function (p, i) { p.w = p.k === "w" ? wid13(p.t, fs) : p.k === "h" ? fs * 0.42 : fs * 0.66; t += p.w + (i && !p.j ? gap * fs : 0); }); if (t <= maxW) break; fs *= 0.97; } var x = cx - t / 2; P.forEach(function (p, i) { if (i && !p.j) x += gap * fs; p.x = x + p.w / 2; x += p.w; }); return fs; }
  /* ===================== Bolt's Lost and Found, the lesson: stage, tasks and lights (Hook, Whoosh, the things and the owners come from lf/lost.js) ===================== */
  HM = [545, 150];
  function bowl14(s, c) { return '<g transform="scale(' + (s || 1) + ')"><ellipse cy="-20" rx="25" ry="7" fill="#C98F4B" stroke="#8A5A20" stroke-width="2.5"/><path d="M-28 -20 Q0 -10 28 -20 L21 0 H-21Z" fill="' + (c || "#4FA3E8") + '" stroke="#1D3F86" stroke-width="3.5" stroke-linejoin="round"/></g>'; }
  // Hook's little bed
  function hbed14(x, y) { return '<g transform="translate(' + x + " " + y + ')"><rect x="-46" y="-34" width="10" height="56" rx="4" fill="#8A5A20"/><rect x="38" y="-16" width="10" height="38" rx="4" fill="#8A5A20"/><rect x="-38" y="-6" width="78" height="20" rx="6" fill="#fff" stroke="#5B6B86" stroke-width="3"/><rect x="-34" y="-17" width="26" height="14" rx="6" fill="#DCE9FF" stroke="#5B6B86" stroke-width="2.5"/>' + tt9("Z", 14, -20, 22, "#4B2C9A", 800) + tt9("z", 32, -32, 16, "#4B2C9A", 800) + "</g>"; }
  function pl14(id, x, y, h) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + h + "</g></g>"; }

  // the real width of a word
  var CV14 = null; function w14(t, fs) { try { CV14 = CV14 || document.createElement("canvas").getContext("2d"); CV14.font = "700 100px Fredoka, sans-serif"; return CV14.measureText(t).width * fs / 100; } catch (e) { return wid13(t, fs); } }
  /* ---------- a phrase on the tag: "the dog^s^ bowls", ^ = a place where Hook can hang ----------
     at = the place where Hook hangs now (-1: none), open = the free places are shown */
  var PH = { t: "", at: -1, open: false, G: [] };
  function lay14(t, at, open, cx, maxW, fs) {
    var P = [], g = 0; t.split(" ").forEach(function (w) { w.split(/(\^)/).filter(Boolean).forEach(function (x, i) { P.push(x === "^" ? { k: g === at ? "h" : open ? "g" : "n", n: g++, j: i } : { k: "w", t: x, j: i }); }); });
    for (;;) { var W = 0; P.forEach(function (p, i) { p.w = p.k === "w" ? w14(p.t, fs) + 2 : p.k === "h" ? fs * 0.64 : p.k === "g" ? fs * 0.95 : 0; W += p.w + (i && !p.j ? fs * 0.34 : 0); }); if (W <= maxW) break; fs *= 0.97; }
    var x = cx - W / 2; P.forEach(function (p, i) { if (i && !p.j) x += fs * 0.34; p.x = x + p.w / 2; x += p.w; }); return { P: P, W: W, fs: fs };
  }
  function phrase14(t, at, open, mood) {
    var L = lay14(t, at, open, 0, 400, 39), fs = L.fs, cx = 280, cy = 46, h = ""; PH = { t: t, at: at, open: open, G: [] };
    L.P.forEach(function (p, i) { var x = p.x + 8;
      if (p.k === "w") h += '<g class="' + (p.t === "s" && p.j ? "ess14" : "") + '">' + tt9(p.t, x, fs * 0.35, fs.toFixed(1), "#1E2A4A", 700) + "</g>";
      else if (p.k === "h") h += '<g class="hkp14"><g transform="translate(' + x + " " + (-fs * 0.22) + ')"><g class="clk14">' + hook14(fs / 52, mood) + "</g></g></g>";
      else if (p.k === "g") h += '<g id="g' + p.n + '" class="grabT"><rect x="' + (x - 26) + '" y="-36" width="52" height="76" fill="#fff" fill-opacity="0"/><circle cx="' + x + '" cy="' + (-fs * 0.1) + '" r="13" fill="#fff" stroke="#8A97AD" stroke-width="3.5"/></g>';
      if (p.k !== "w") PH.G[p.n] = [cx + x, cy - fs * (p.k === "h" ? 0.22 : 0.1)];
    });
    setG("tgw", tag14("tag", cx, cy, Math.max(200, L.W + 76), 72, '<g class="w14">' + h + "</g>"));
  }
  /* ---------- the stage: the tag on top, the picture below ---------- d = { ph, pic(state), park } */
  var D14 = null;
  function stage14(d, o) {
    o = o || {}; LM.sc = null; D14 = d;
    show(svg((d.park ? park14({ g: 214 }) : room14({ g: 230 })) + '<g id="act">' + (d.pic ? d.pic(o.st == null ? "q" : o.st) : "") + "</g>" + (o.noP ? "" : prof(562, 322, 0.46)) + '<g id="tgw"></g><g id="hmg"></g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false);
    if (d.ph && !o.noT) phrase14(d.ph, o.at == null ? -1 : o.at, !!o.open);
  }
  // owners on the left (x), feet on the floor
  function owners(w, n, x, s, gap) { return '<g transform="translate(' + (x || 170) + ' 306)">' + gang14("ow", w, n, s || 1.3, gap) + "</g>"; }
  function hopAll(p, n) { for (var i = 0; i < n; i++) { var b = $(p + i + "b"); if (b) b.classList.add("hopr"); } }
  // Whoosh holds the thing; when Hook is right, it flies back to its owner. at = [x, y] of the thing at home
  function heldBy(th, s) { return whoosh14("wh", 420, 156, 0.72, "happy") + pl14("tm", 420, 250, thing14(th, s || 1.1)); }
  function flyHome(x, y, n) { rm("wh"); add(whoosh14("wh2", 420, 156, 0.72, "sad")); SFX.whoosh(); later(function () { moveTo("wh2", 760, 90, 0, 700); moveTo("tm", x, y, 0, 650); }, 60); later(function () { SFX.chime(); sparkle(x, y - 30, true); hopAll("ow", n || 1); }, 740); return 1250; }
  // Hook flies back to the start, with a gust of wind
  function blow14(d) { SFX.whoosh(); $("fx").insertAdjacentHTML("beforeend", '<g id="gs14">' + gust14(110, d || 1) + "</g>"); later(function () { rm("gs14"); }, 1300); }

  /* ---------- hang Hook on a place, or put Hook to bed ----------
     q = { act9:"hook", d, need, bed, from, ok, nos, hint, good(i) → ms, onOk } */
  function hook14Task(q, cb) {
    var my = run, busy = false, off = {}, d = q.d, B = q.from == null ? HM : null, T, ids, N;
    phrase14(d.ph, -1, true); if (q.from != null) B = PH.G[q.from]; N = PH.G.slice(); if (q.bed) { N.push([480, 270]); setG("ui", ""); }
    if (q.bed && !$("g" + (N.length - 1))) $("hmg").insertAdjacentHTML("beforebegin", '<g id="g' + (N.length - 1) + '" class="grabT">' + hbed14(480, 280) + '<rect x="428" y="232" width="104" height="78" fill="#fff" fill-opacity="0"/></g>');
    ids = N.map(function (x, i) { return i; }).filter(function (i) { return i !== q.from; }); T = window.__t = { kind: "hook", ready: true, ids: ids, need: [q.need] };
    function hint(again) { chEl.innerHTML = '<div class="taphint">👆 ' + (again ? "Try again! <small>再试一次</small>" : q.hint || "Drag Hook to its place, or tap a circle <small>把 Hook 拖过去，也可以直接点圆圈</small>") + "</div>"; }
    setG("hmg", '<g id="cmd" class="mvT grabT wig9" style="transform:translate(0px,0px)"><g>' + (q.from == null ? '<circle cx="' + B[0] + '" cy="' + B[1] + '" r="36" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>' : "") + '<g transform="translate(' + B[0] + " " + B[1] + ')"><g id="cmhb">' + hook14(q.from == null ? 1.15 : 0.85) + '</g></g><rect x="' + (B[0] - 24) + '" y="' + (B[1] - 34) + '" width="48" height="68" fill="#fff" fill-opacity="0"/></g></g>');
    hint();
    function to(i) { return [N[i][0] - B[0], N[i][1] - B[1]]; }
    function bind() { ids.forEach(function (i) { var g = $("g" + i); if (!g) return; if (off[i]) { g.classList.add("offT"); return; } g.addEventListener("pointerdown", function (ev) { if (busy || paused || off[i] || my !== run) return; ev.preventDefault(); put(i, false); }); }); }
    function put(i, near) {
      busy = true; T.ready = false; var e = $("cmd"), p = to(i), c = e.querySelector("circle"), bed = q.bed && i === N.length - 1; e.classList.remove("wig9"); if (c && q.from == null) c.setAttribute("visibility", "hidden"); chEl.innerHTML = ""; cmdTo(p[0], p[1], near ? 140 : 420);
      later(function () {
        e.style.visibility = "hidden"; phrase14(d.ph, bed ? -1 : i, false); if (bed) setG("trav", '<g id="hz14" transform="translate(478 258) rotate(-70)">' + hook14(0.85, "z") + "</g>"); SFX.click(); $("act").setAttribute("data-st", i);
        if (i === q.need) { var ms = 300; setG("hmg", ""); SFX.ding(); if (bed) SFX.snore(); else sparkle(N[i][0], N[i][1], true); if (q.good) ms = q.good(i) || 0; else setG("act", d.pic(i)); LM.sc = null; finish9(q, my, ms, cb); return; }
        var no = q.nos[i]; SFX.buzz(); if (!q.still) setG("act", d.pic(i)); if (q.bad) q.bad(i); caption(no[1], no[2]);
        wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; off[i] = 1; blow14(); setG("trav", ""); var h = $("cmhb"); e.style.visibility = ""; h.classList.add("spn14"); cmdTo(0, 0, 620, "ease-in");
          later(function () { h.classList.remove("spn14"); if (c) c.removeAttribute("visibility"); setG("act", d.pic("q")); phrase14(d.ph, -1, true); bind(); caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; e.classList.add("wig9"); hint(true); }, 700); }); }, 700);
      }, near ? 170 : 440);
    }
    bind();
    drag13($("cmd"), function () { return !(busy || paused || my !== run); }, function (dx, dy) { cmdTo(dx, dy, 0); }, function (dx, dy) {
      if (my !== run || busy) return; var best = -1, bd = 62; ids.forEach(function (i) { if (off[i]) return; var p = to(i), z = Math.sqrt((dx - p[0]) * (dx - p[0]) + (dy - p[1]) * (dy - p[1])); if (z < Math.min(bd, Math.sqrt(p[0] * p[0] + p[1] * p[1]) * 0.6)) { bd = z; best = i; } });
      if (best >= 0) put(best, true); else { cmdTo(0, 0, 300); SFX.whoosh(); $("cmd").classList.add("wig9"); }
    });
  }

  /* ---------- bring every thing back to its owner: drag it there, or tap the thing and then the owner ----------
     q = { act9:"home", th:[ids], own:[owner index], ow:[ids], tg:[[x,y] where the thing goes, per thing], no:[line per owner], done(i) } */
  function homeTask(q, cb) {
    var my = run, busy = false, left = q.th.length, sel = -1, got = {}, T = window.__t = { kind: "home", ready: true, th: q.th, own: q.own, ow: q.ow };
    function hint(h) { chEl.innerHTML = '<div class="taphint">👆 ' + h + "</div>"; }
    var H0 = "Drag each thing to its owner <small>把东西拖给它的主人</small>"; hint(H0);
    var P = q.th.map(function (id) { var m = /translate\(([-\d.]+)px, ?([-\d.]+)px\)/.exec($(id).style.transform); return [+m[1], +m[2]]; }), O = q.at;
    function put(i, x, y, ms) { moveTo(q.th[i], x, y, 0, ms); if (!ms) $(q.th[i]).style.transition = "none"; }
    function mark(i) { sel = i; q.th.forEach(function (t, j) { $(t).classList.toggle("wig9", !got[j] && (i < 0 || j === i)); }); }
    function give(i, o) {
      busy = true; T.ready = false; mark(-2); chEl.innerHTML = "";
      if (q.own[i] === o) { put(i, q.tg[i][0], q.tg[i][1], 260); got[i] = 1; left--; $(q.th[i]).classList.remove("grabT"); later(function () { SFX.ding(); sparkle(q.tg[i][0], q.tg[i][1] - 10, true); hop(q.ow[o], true); }, 270);
        later(function () { if (!left) return finish9(q, my, 500, cb); busy = false; T.ready = true; mark(-1); hint(H0); }, 700); return; }
      put(i, O[o][0], O[o][1] - 40, 220); SFX.buzz(); $(q.ow[o]).firstChild.classList.add("no14"); var no = q.nw[o]; caption(no[1], no[2]);
      wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; $(q.ow[o]).firstChild.classList.remove("no14"); blow14(); put(i, P[i][0], P[i][1], 600); wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; mark(-1); hint(H0); }, 700); }); }, 500);
    }
    mark(-1);
    q.th.forEach(function (id, i) { var e = $(id); e.classList.add("grabT"); var mvd = false;
      drag13(e, function () { mvd = false; return !(busy || paused || my !== run || got[i]); }, function (dx, dy) { if (Math.abs(dx) + Math.abs(dy) > 7) mvd = true; if (mvd) put(i, P[i][0] + dx, P[i][1] + dy, 0); }, function (dx, dy) {
        if (my !== run || busy) return; if (!mvd) { SFX.tap(); mark(i); hint("Now tap the owner <small>再点它的主人</small>"); return; }
        var x = P[i][0] + dx, y = P[i][1] + dy, best = -1, bd = 78; O.forEach(function (p, o) { var z = Math.abs(x - p[0]); if (z < bd && y > 90) { bd = z; best = o; } });
        if (best >= 0 && Math.abs(dx) + Math.abs(dy) > 40) give(i, best); else { put(i, P[i][0], P[i][1], 300); mark(-1); }
      }); });
    q.ow.forEach(function (id, o) { $(id).addEventListener("pointerdown", function (ev) { if (busy || paused || my !== run || sel < 0) return; ev.preventDefault(); give(sel, o); }); });
  }
  function act9Task(q, cb) { return q.act9 === "pull" ? pullTask(q, cb) : q.act9 === "hook" ? hook14Task(q, cb) : q.act9 === "home" ? homeTask(q, cb) : carTask(q, cb); }

  /* ---------- the rest ---------- */
  function REST(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { show(svg(park14({ g: 214 }) + whoosh14("wh", 410, 96, 0.8, "") + '<ellipse cx="236" cy="300" rx="150" ry="18" fill="#7DBDF2" stroke="#2F6FD6" stroke-width="4"/>' + '<g transform="translate(150 298)">' + fig14("rd", "dog", 1.25) + "</g>" + '<g transform="translate(236 280) scale(1.7)"><g id="hk">' + hook14(1, "z") + "</g></g>" + '<g transform="translate(320 298)">' + fig14("rf", "frog", 1.25) + "</g>" + prof(490, 318, 0.9) + '<g id="act"></g><g id="ui"></g><g id="fx"></g>')); saveAt(scene + 1); SFX.chime(); var my = run; later(function () { if (my !== run || window.__key !== key) return; add('<g id="zz9">' + tt9("Z", 262, 216, 32, "#4B2C9A", 800) + tt9("z", 290, 188, 25, "#4B2C9A", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); setG("hk", hook14(1)); SFX.chime(); return 700; } }];
  }

  /* ---------- the voice says "Hook" or "apostrophe": Hook lights up; "Hook and s", "Hook, then s": both light up; "no hook": nothing ---------- */
  function name13(L, n) {
    function w(i) { return L[i] ? L[i][0].toLowerCase().replace(/[^a-z]/g, "") : ""; }
    if (w(n) !== "hook" && w(n) !== "apostrophe" || w(n - 1) === "no" && w(n - 2) !== "oh") return "";
    return /^(and|then)$/.test(w(n + 1)) && w(n + 2) === "s" ? "’s" : "’";
  }
  function halo14(e, r, two) { var h = '<g class="lamp13 hk14" data-lamp="' + (two ? "hook+s" : "hook") + '">' + r + "</g>", w = e.closest("#tagb"); if (w) w.querySelector(".w14").insertAdjacentHTML("afterbegin", h); else e.insertAdjacentHTML("afterbegin", h); return e; } // on the tag the light is behind all the letters
  function find13(key, c) {
    var po = document.querySelectorAll(".prow.lit"), row = po[po.length - 1], T, i, j, e, two = c === "’s", b, s;
    if (row) { T = row.querySelectorAll(".tk b"); for (i = 0; i < T.length; i++) if (T[i].textContent.charAt(0) === "’") { T[i].classList.add("lmpH13"); return T[i]; } return null; }
    if (LM.sc && !document.body.contains(LM.sc)) LM.sc = null;
    if (LM.sc) { T = LM.sc.querySelectorAll("text"); for (j = 0; j < T.length; j++) { i = T[j].textContent.indexOf("’"); if (i >= 0) { if (two) lamp13(T[j], i + 1); return lampAt13(T[j], i); } } return null; }
    e = document.querySelector("#tgw .hkp14");
    if (e) { b = e.getBBox(); s = document.querySelector("#tgw .ess14"); if (two && s) { var z = s.getBBox(), x0 = Math.min(b.x, z.x) - 7, x1 = Math.max(b.x + b.width, z.x + z.width) + 7; return halo14(e, '<rect class="lmp13" x="' + x0 + '" y="-31" width="' + (x1 - x0) + '" height="58" rx="14" fill="#FFEB3B" stroke="#E5533D" stroke-width="3.5"/>', true); } return halo14(e, '<circle class="lmp13" cx="' + (b.x + b.width / 2) + '" cy="' + (b.y + b.height / 2) + '" r="23" fill="#FFEB3B" stroke="#E5533D" stroke-width="3.5"/>'); }
    e = $("hk") || $("cmhb"); if (!e || e.closest && e.closest("#cmd") && $("cmd").style.visibility === "hidden") return null; return halo14(e, '<circle class="lmp13" r="33" fill="#FFEB3B" stroke="#E5533D" stroke-width="3.5"/>');
  }
  /* ===================== Mia's Big Photo Day: shared by the lesson and the games =====================
     A collective noun is ONE word for a whole group. G16[key] knows every group:
     w the collective noun, of the members, one a single member, n how many are drawn, ph the phrase, zh Chinese, zw Chinese of the collective noun */
  var G16 = {
    cows: { w: "herd", of: "cows", one: "cow", n: 5, ph: "a herd of cows", zh: "一群牛" }, elephants: { w: "herd", of: "elephants", one: "elephant", n: 3, ph: "a herd of elephants", zh: "一群大象" },
    birds: { w: "flock", of: "birds", one: "bird", n: 6, ph: "a flock of birds", zh: "一群鸟" }, sheep: { w: "flock", of: "sheep", one: "sheep", n: 6, ph: "a flock of sheep", zh: "一群羊" },
    fish: { w: "school", of: "fish", one: "fish", n: 6, ph: "a school of fish", zh: "一群鱼" }, bananas: { w: "bunch", of: "bananas", one: "banana", n: 5, ph: "a bunch of bananas", zh: "一串香蕉" }, grapes: { w: "bunch", of: "grapes", one: "grape", n: 10, ph: "a bunch of grapes", zh: "一串葡萄" },
    family: { w: "family", of: "", one: "", n: 4, ph: "a family", zh: "一家人" }, team: { w: "team", of: "players", one: "player", n: 5, ph: "a team of players", zh: "一支球队" },
    "class": { w: "class", of: "students", one: "student", n: 5, ph: "a class of students", zh: "一个班的学生" }, crowd: { w: "crowd", of: "people", one: "person", n: 9, ph: "a crowd of people", zh: "一大群人" }
  };
  var ST16 = ' stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  function eye16(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 4) + '" fill="#1E2A4A"/><circle cx="' + (x + 1.3) + '" cy="' + (y - 1.4) + '" r="' + (r || 4) * 0.36 + '" fill="#fff"/>'; }
  function legs16(X, y, h, w, c, s) { return X.map(function (x, i) { return '<rect class="lg16' + (i % 2 ? " b" : "") + '" x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + w / 3 + '" fill="' + c + '" stroke="' + s + '"' + ST16 + "/>"; }).join(""); }
  /* ---------- one member; feet (or the middle, for birds and fish) at (0, 0); every one looks right ---------- */
  // o.wing: silly wings; o.horn: silly cow horns; o.snk: a snorkel; o.face: "silly" sticks out its tongue; v: a small colour change
  function wing16(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path class="flap16" d="M0 0 Q-34 -44 -52 -34 Q-46 -22 -40 -18 Q-52 -14 -46 -4 Q-24 10 0 0Z" fill="#fff" stroke="#5E7FA8"' + ST16 + "/></g>"; }
  function snork16(x, y) { return '<rect x="' + (x - 10) + '" y="' + (y - 8) + '" width="21" height="15" rx="6" fill="#BFE7FF" stroke="#E5533D" stroke-width="4"/><path d="M' + (x - 14) + " " + (y + 14) + " q-12 0 -10 -14 V" + (y - 40) + '" stroke="#E5533D" stroke-width="6" fill="none" stroke-linecap="round"/>'; }
  function tong16(x, y) { return '<path d="M' + (x - 5) + " " + y + " h10 v7 a5 5 0 0 1 -10 0Z" + '" fill="#F2558A" stroke="#A81F52" stroke-width="2"/>'; }
  function cow16(o) {
    o = o || {}; var v = o.v || 0, sp = ["#6B4A35", "#3A3F55", "#B0672E"][v % 3], k = "#4A3426";
    return legs16([-24, -12, 14, 26], -20, 20, 10, "#fff", k) + '<path d="M-36 -40 Q-50 -36 -46 -18" stroke="' + k + '" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-46" cy="-16" r="5" fill="' + sp + '"/>' +
      '<rect x="-38" y="-54" width="74" height="38" rx="17" fill="#fff" stroke="' + k + '"' + ST16 + '/><path d="M-26 -52 q14 -2 14 10 q-4 12 -16 8 q-9 -6 2 -18Z M4 -34 q12 -8 18 2 q2 12 -10 12 q-12 -2 -8 -14Z" fill="' + sp + '"/><path d="M-10 -17 h14 v5 q-7 6 -14 0Z" fill="#FFB3C7" stroke="' + k + '" stroke-width="2.5"/>' + (o.wing ? wing16(-4, -48, 0.9) : "") +
      '<path d="M26 -74 q-6 -14 4 -16 M50 -74 q8 -14 -2 -16" stroke="#D9A441" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="18" cy="-66" rx="9" ry="5" transform="rotate(20 18 -66)" fill="' + sp + '" stroke="' + k + '" stroke-width="2.5"/><ellipse cx="59" cy="-66" rx="9" ry="5" transform="rotate(-20 59 -66)" fill="' + sp + '" stroke="' + k + '" stroke-width="2.5"/>' +
      '<rect x="22" y="-80" width="34" height="42" rx="15" fill="#fff" stroke="' + k + '"' + ST16 + '/><rect x="19" y="-54" width="40" height="21" rx="10" fill="#FFB3C7" stroke="' + k + '"' + ST16 + '/><circle cx="31" cy="-45" r="2.6" fill="' + k + '"/><circle cx="47" cy="-45" r="2.6" fill="' + k + '"/>' + eye16(32, -64) + eye16(46, -64) + (o.face ? tong16(39, -37) : "") + (o.snk ? snork16(39, -65) : "");
  }
  function eleph16(o) {
    o = o || {}; var c = ["#9FB1C9", "#B3BFD3", "#8DA2BE"][(o.v || 0) % 3], k = "#4A5B78";
    return legs16([-32, -16, 12, 28], -28, 28, 15, c, k) + '<path d="M-48 -60 q-10 10 -7 24" stroke="' + k + '" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="-4" cy="-52" rx="46" ry="34" fill="' + c + '" stroke="' + k + '"' + ST16 + "/>" + (o.wing ? wing16(-12, -74, 1.25) : "") +
      '<path d="M58 -66 Q74 -52 70 -26 Q68 -12 80 -14" stroke="' + k + '" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M58 -66 Q74 -52 70 -26 Q68 -12 80 -14" stroke="' + c + '" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="46" cy="-74" r="26" fill="' + c + '" stroke="' + k + '"' + ST16 + '/><path d="M30 -92 Q4 -104 6 -74 Q8 -46 32 -56 Q40 -74 30 -92Z" fill="#C9D3E4" stroke="' + k + '"' + ST16 + '/><path d="M56 -54 q10 6 16 2" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>' + eye16(52, -80, 4.4) + '<circle cx="46" cy="-66" r="5" fill="#FFB3C7"/>' + (o.face ? tong16(54, -52) : "") + (o.snk ? snork16(52, -80) : "");
  }
  function sheep16(o) {
    o = o || {}; var k = "#6A6272", w = ["#fff", "#FFF6E3", "#F3F0FA"][(o.v || 0) % 3];
    return legs16([-16, -6, 8, 18], -16, 16, 8, "#4A4452", "#2F2A38") + '<g fill="' + w + '" stroke="' + k + '"' + ST16 + '><circle cx="-24" cy="-30" r="12"/><circle cx="-14" cy="-42" r="13"/><circle cx="4" cy="-46" r="13"/><circle cx="20" cy="-38" r="13"/><circle cx="20" cy="-24" r="12"/><circle cx="4" cy="-20" r="12"/><circle cx="-14" cy="-20" r="12"/></g><ellipse cx="0" cy="-32" rx="26" ry="16" fill="' + w + '"/>' + (o.wing ? wing16(-4, -42, 0.8) : "") +
      '<ellipse cx="20" cy="-46" rx="8" ry="4.5" transform="rotate(24 20 -46)" fill="#4A4452"/><ellipse cx="46" cy="-46" rx="8" ry="4.5" transform="rotate(-24 46 -46)" fill="#4A4452"/><ellipse cx="33" cy="-42" rx="13" ry="16" fill="#5B5466" stroke="#2F2A38"' + ST16 + '/><circle cx="28" cy="-46" r="4.6" fill="#fff"/><circle cx="38" cy="-46" r="4.6" fill="#fff"/><circle cx="29" cy="-45.500" r="2.3" fill="#1E2A4A"/><circle cx="39" cy="-45.500" r="2.3" fill="#1E2A4A"/><g fill="' + w + '" stroke="' + k + '" stroke-width="2.5"><circle cx="27" cy="-58" r="6"/><circle cx="36" cy="-60" r="7"/></g>' + (o.face ? tong16(34, -33) : '<path d="M30 -34 q4 3 7 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>');
  }
  function bird16(o) {
    o = o || {}; var c = [["#4FA3F0", "#1D4F8F"], ["#F5A623", "#A8620A"], ["#5CC48A", "#1F7A4B"]][(o.v || 0) % 3];
    return '<path d="M-20 0 L-40 -9 L-37 2 L-42 11Z" fill="' + c[0] + '" stroke="' + c[1] + '"' + ST16 + '/><ellipse rx="24" ry="17" fill="' + c[0] + '" stroke="' + c[1] + '"' + ST16 + '/><path d="M-4 15 Q14 14 20 2 Q10 6 -8 6Z" fill="#fff"/><circle cx="19" cy="-10" r="13" fill="' + c[0] + '" stroke="' + c[1] + '"' + ST16 + '/><path d="M30 -13 L44 -8 L30 -3Z" fill="#FFC93C" stroke="#A8620A" stroke-width="2.5" stroke-linejoin="round"/>' + eye16(22, -13, 3.6) + (o.stand ? '<path d="M-4 16 v12 h7 M8 15 v13 h7" stroke="#A8620A" stroke-width="4" fill="none" stroke-linecap="round"/>' : "") +
      (o.horn ? '<path d="M12 -21 q-8 -12 2 -16 M24 -22 q8 -11 0 -16" stroke="#D9A441" stroke-width="6" fill="none" stroke-linecap="round"/>' : "") + '<path class="flap16" d="M8 -4 Q-6 -38 -24 -34 Q-28 -14 -14 2 Q-2 8 8 -4Z" fill="' + c[1] + '" stroke="' + c[1] + '"' + ST16 + "/>" + (o.face ? tong16(35, -3) : "");
  }
  function fish16(o) {
    o = o || {}; var c = [["#FF8A5C", "#B5431B"], ["#FFC93C", "#B87400"], ["#F27BB0", "#A81F52"]][(o.v || 0) % 3];
    return '<path class="tl16" d="M-18 0 L-38 -15 Q-32 0 -38 15Z" fill="' + c[0] + '" stroke="' + c[1] + '"' + ST16 + '/><path d="M-6 -14 Q4 -30 14 -13Z" fill="' + c[0] + '" stroke="' + c[1] + '"' + ST16 + '/><ellipse rx="26" ry="17" fill="' + c[0] + '" stroke="' + c[1] + '"' + ST16 + '/><path d="M-8 -14 Q2 0 -8 14 M-16 -10 Q-8 0 -16 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="14" cy="-4" r="6" fill="#fff"/><circle cx="15.500" cy="-4" r="3.2" fill="#1E2A4A"/>' + (o.face ? tong16(20, 5) : '<path d="M17 7 q5 1 7 -3" stroke="' + c[1] + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>') + (o.wing ? wing16(-2, -10, 0.72) : "") + (o.horn ? '<path d="M6 -17 q-6 -12 3 -14 M20 -13 q9 -9 2 -14" stroke="#D9A441" stroke-width="5" fill="none" stroke-linecap="round"/>' : "");
  }
  // one banana lies like a smile; o.shirt: a silly football shirt with legs
  function banana16(o) {
    o = o || {}; return (o.shirt ? '<path d="M-8 6 V26 h8 M8 6 V26 h8" stroke="#8A6410" stroke-width="5" fill="none" stroke-linecap="round"/>' : "") + '<path d="M-30 -14 Q-20 16 6 14 Q28 11 32 -14 Q34 -20 28 -19 Q18 -2 0 -2 Q-16 -2 -23 -17 Q-28 -22 -30 -14Z" fill="#FFD93C" stroke="#A8770A"' + ST16 + '/><path d="M28 -19 l4 -8 M-29 -16 l-4 -4" stroke="#6E4E0C" stroke-width="6" stroke-linecap="round"/><path d="M-18 -4 Q-8 7 8 6" stroke="#E0AE14" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      (o.shirt ? '<path d="M-14 -3 Q2 1 16 -5 L18 12 Q2 18 -14 11Z" fill="#E5533D" stroke="#8E2415" stroke-width="3" stroke-linejoin="round"/>' + tt9(o.shirt, 1, 11, 14, "#fff", 800) : "") + (o.shirt || o.eyes ? eye16(-19, -9, 2.6) + eye16(-12, -5, 2.6) : "");
  }
  function grape16(o) { var c = [["#9B5DE5", "#5A2A9E"], ["#8347D1", "#4A1F87"]][((o && o.v) || 0) % 2]; return '<circle r="13" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3"/><circle cx="-4" cy="-4" r="3.4" fill="#fff"/>'; }
  // a person, feet at (0, 0), about 100 high. o: skin, hair, shirt, pants, girl (long hair), num (shirt number), arm "up"|"wave"|"", back (seen from behind), wing, horn, face
  function man16(o) {
    o = o || {}; var sk = o.skin || "#F6C9A0", h = o.hair || "#5A3A1E", c = o.shirt || "#4FA3F0", p = o.pants || "#33437F", k = "#1E2A4A", up = o.arm === "up", wv = o.arm === "wave";
    function arm(x, a, cl) { return '<g transform="rotate(' + a + " " + x + ' -62)"' + '><g class="' + (cl || "") + '"><rect x="' + (x - 5) + '" y="-64" width="10" height="29" rx="5" fill="' + c + '" stroke="' + k + '" stroke-width="2.2"/><circle cx="' + x + '" cy="-35" r="5.500" fill="' + sk + '" stroke="' + k + '" stroke-width="2.2"/></g></g>'; }
    return (o.wing ? wing16(-8, -54, 0.95) + '<g transform="scale(-1 1)">' + wing16(-8, -54, 0.95) + "</g>" : "") + '<rect class="lg16" x="-13" y="-34" width="11" height="32" rx="4" fill="' + p + '" stroke="' + k + '" stroke-width="2.2"/><rect class="lg16 b" x="2" y="-34" width="11" height="32" rx="4" fill="' + p + '" stroke="' + k + '" stroke-width="2.2"/><ellipse cx="-8" cy="-2" rx="9" ry="4" fill="' + k + '"/><ellipse cx="9" cy="-2" rx="9" ry="4" fill="' + k + '"/>' +
      arm(-17, up ? 160 : 14) + arm(17, up || wv ? -160 : -14, wv ? "wv16" : "") + (o.girl && o.back !== 1 ? '<path d="M-21 -86 Q-25 -58 -17 -54 H17 Q25 -58 21 -86Z" fill="' + h + '" stroke="' + k + '" stroke-width="2.2"/>' : "") + '<path d="M-16 -66 Q0 -72 16 -66 L18 -31 H-18Z" fill="' + c + '" stroke="' + k + '" stroke-width="2.6" stroke-linejoin="round"/>' + (o.num ? tt9(o.num, 0, -40, 22, "#fff", 800) : "") +
      '<circle cx="0" cy="-86" r="20" fill="' + sk + '" stroke="' + k + '" stroke-width="2.6"/>' + (o.back ? '<path d="M-20.500 -84 A20.500 20.500 0 1 1 20.500 -84 Q20 ' + (o.girl ? "-56 0 -56 Q-20 -56" : "-68 0 -68 Q-20 -68") + ' -20.500 -84Z" fill="' + h + '" stroke="' + k + '" stroke-width="2.4"/>' : '<path d="M-20.500 -86 A20.500 20.500 0 0 1 20.500 -86 Q12 -97 -2 -96 Q-12 -95 -20.500 -86Z" fill="' + h + '" stroke="' + k + '" stroke-width="2.4" stroke-linejoin="round"/><g class="cblink">' + eye16(-7, -83, 3) + eye16(7, -83, 3) + "</g>" + (o.face ? '<path d="M-7 -74 h14" stroke="' + k + '" stroke-width="2.6" stroke-linecap="round"/>' + tong16(1, -73.500) : '<path d="M-7 -76 Q0 -67 7 -76Z" fill="#fff" stroke="' + k + '" stroke-width="2.4" stroke-linejoin="round"/>')) +
      (o.horn ? '<path d="M-12 -103 q-9 -12 2 -16 M12 -103 q9 -12 -2 -16" stroke="#D9A441" stroke-width="6" fill="none" stroke-linecap="round"/>' : "") + (o.glas ? '<circle cx="-7" cy="-83" r="7" fill="none" stroke="#8E2415" stroke-width="2.6"/><circle cx="7" cy="-83" r="7" fill="none" stroke="#8E2415" stroke-width="2.6"/>' : "");
  }
  var SK16 = ["#F6C9A0", "#8A5A3C", "#FFE0C4", "#C98E62"], HR16 = ["#5A3A1E", "#1E1A24", "#D98B2B", "#8E3B1F", "#C9CDD6"];
  /* ---------- a whole group ---------- */
  // where the members stand when they are together: [x, y, scale]; the group is about 300 wide, its feet at (0, 0). Back ones first.
  var AT16 = {
    cows: [[-52, -34, 0.9], [54, -34, 0.9], [-106, 0, 1], [0, 2, 1.04], [106, 0, 1]], elephants: [[2, -30, 0.92], [-92, 0, 1], [86, 0, 1]],
    sheep: [[-56, -30, 0.95], [10, -34, 0.95], [76, -30, 0.95], [-98, 0, 1.08], [-14, 2, 1.08], [68, 0, 1.08]], birds: [[96, -84, 1], [42, -118, 1], [44, -52, 1], [-14, -148, 1], [-12, -24, 1], [-34, -86, 1]],
    fish: [[92, -74, 1], [34, -104, 1], [34, -46, 1], [-28, -126, 1], [-32, -74, 1], [-28, -20, 1]], bananas: [[-66, -52, 1.3], [66, -52, 1.3], [0, -78, 1.3], [-36, -20, 1.3], [40, -20, 1.3]],
    family: [[-78, 0, 1.24], [66, 0, 1.24], [-10, 0, 0.82], [128, 0, 0.7]], team: [[-120, 0, 1], [-60, 0, 1], [0, 0, 1], [60, 0, 1], [120, 0, 1]], "class": [[-72, 0, 0.84], [-22, 0, 0.84], [28, 0, 0.84], [78, 0, 0.84], [128, 0, 0.84]],
    crowd: [[-122, -34, 0.92], [-60, -38, 0.92], [4, -36, 0.92], [66, -38, 0.92], [126, -34, 0.92], [-92, 0, 1], [-28, 2, 1], [36, 2, 1], [100, 0, 1]]
  };
  var GR16 = [[-30, -92], [0, -94], [30, -92], [-45, -67], [-15, -68], [15, -68], [45, -67], [-15, -43], [16, -43], [0, -19]];
  AT16.grapes = GR16.map(function (p) { return [p[0], p[1], 1.25]; });
  // one member of group k; i = its number (colours, hair); o = the silly things and o.arm
  function one16(k, i, o) {
    o = o || {}; var q = {}, z; for (z in o) q[z] = o[z]; q.v = q.v == null ? i : q.v;
    if (k === "cows") return cow16(q); if (k === "elephants") return eleph16(q); if (k === "sheep") return sheep16(q); if (k === "birds") return bird16(q); if (k === "fish") return fish16(q); if (k === "bananas") { if (q.shirt) q.shirt = String(i + 1); return banana16(q); } if (k === "grapes") return grape16(q);
    var P = { family: [{ girl: 1, hair: "#5A3A1E", shirt: "#F27BB0", pants: "#6B4BC4" }, { hair: "#1E1A24", shirt: "#2FA36B", pants: "#33437F" }, { girl: 1, hair: "#5A3A1E", shirt: "#FFC93C", pants: "#33437F" }, { hair: "#1E1A24", shirt: "#4FA3F0", pants: "#6E4E0C" }][i],
      team: { skin: SK16[i % 4], hair: HR16[i % 4], girl: i % 2, shirt: "#E5533D", pants: "#fff", num: String(i + 1) }, "class": { skin: SK16[(i + 1) % 4], hair: HR16[(i + 2) % 4], girl: (i + 1) % 2, shirt: ["#4FA3F0", "#FFC93C", "#5CC48A", "#F27BB0", "#9B5DE5"][i], pants: "#33437F" },
      crowd: { skin: SK16[(i * 3 + 1) % 4], hair: HR16[(i * 2) % 5], girl: i % 3 === 1, shirt: ["#F27BB0", "#5CC48A", "#4FA3F0", "#FFC93C", "#9B5DE5", "#E5533D", "#2FA3A0", "#F5A623", "#8FD16A"][i], pants: ["#33437F", "#6E4E0C", "#5B6B86"][i % 3] } }[k];
    for (z in P) if (q[z] == null) q[z] = P[z]; return man16(q);
  }
  // the things around a group: a sofa, a ball, a teacher and a board, a string round the bananas, the stalk of the grapes. back = drawn behind, front = drawn in front
  function prop16(k, front) {
    if (k === "bananas" && front) return '<path d="M-20 -100 Q0 -112 20 -100 L14 -116 Q0 -122 -14 -116Z" fill="#8A6410" stroke="#5E430A" stroke-width="3" stroke-linejoin="round"/><path d="M-104 -46 Q0 -26 104 -46" stroke="#2F6FD6" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M0 -37 l-15 -11 v20Z M0 -37 l15 -11 v20Z" fill="#6DC1F5" stroke="#1D4F8F" stroke-width="3" stroke-linejoin="round"/>';
    if (k === "grapes" && !front) return '<path d="M0 -104 V-128 M0 -114 Q-18 -118 -30 -106" stroke="#6E8B2A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M4 -120 q16 -20 38 -6 q-10 20 -38 6Z" fill="#7CC56A" stroke="#3C7A1E" stroke-width="3" stroke-linejoin="round"/>';
    if (k === "team" && front) return '<g transform="translate(30 -13)"><circle r="13" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><path d="M0 -6 l6 4 -2 7 h-8 l-2 -7Z" fill="#1E2A4A"/></g>';
    if (k === "class" && !front) return '<rect x="-60" y="-166" width="222" height="92" rx="8" fill="#2C6E49" stroke="#8A5A20" stroke-width="7"/>' + tt9("A B C", 50, -106, 40, "#fff", 800) + '<g transform="translate(-134 0) scale(1.2)">' + man16({ girl: 1, glas: 1, hair: "#8E3B1F", shirt: "#8C5BC9", pants: "#1E2A4A", arm: "wave" }) + "</g>";
    return "";
  }
  // the whole group at (x, y): #id moves, member i is #id + "m" + i (class mv), its inner part #id + "m" + i + "b" (for hop classes)
  // o: n members (default all), one (options for every member, such as { wing: 1 }), from [[x, y], ...] start places, plain (no props), cl (class for the inner parts)
  function group16(id, k, x, y, s, o) {
    o = o || {}; var A = AT16[k], n = o.n || A.length; if (o.n && A.length > n) A = A.slice(A.length - n);
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')">' + (o.plain ? "" : prop16(k, 0)) + A.map(function (p, i) { var q = o.from ? o.from[i] : p; return '<g id="' + id + "m" + i + '" class="mv" style="transform:translate(' + q[0] + "px," + q[1] + "px) scale(" + (o.from && q[2] ? q[2] : p[2]) + ')"><g id="' + id + "m" + i + 'b" class="' + (o.cl || "") + '" style="animation-delay:' + (i * 0.13).toFixed(2) + 's">' + one16(k, i, o.one) + "</g></g>"; }).join("") + (o.plain ? "" : '<g id="' + id + 'p">' + prop16(k, 1) + "</g>") + "</g>";
  }
  // a rope ring that holds a group together, with ONE sign: the collective noun. Middle of the ring at (0, 0)
  function ring16(rx, ry, w, col) { col = col || "#E5533D"; return '<ellipse class="rng16" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + col + '" stroke-width="7"/>' + (w ? sign16(w, 0, -ry, col) : ""); }
  function sign16(w, x, y, col) { var wd = Math.max(70, w.length * 19 + 30); return '<g transform="translate(' + x + " " + y + ')"><rect x="' + -wd / 2 + '" y="-22" width="' + wd + '" height="44" rx="13" fill="#fff" stroke="' + (col || "#E5533D") + '" stroke-width="5"/>' + tt9(w, 0, 11, 31, "#1E2A4A", 800) + "</g>"; }
  /* ---------- things ---------- */
  // the big horn, its mouth to the right, about 150 wide, middle of the mouthpiece at (0, 0)
  function horn16(s) { return '<g transform="scale(' + (s || 1) + ')"><path d="M8 -11 L92 -46 Q104 0 92 46 L8 11Z" fill="#FFC93C" stroke="#A8620A" stroke-width="4" stroke-linejoin="round"/><ellipse cx="94" cy="0" rx="13" ry="47" fill="#8E4A0A" stroke="#A8620A" stroke-width="4"/><rect x="-14" y="-14" width="25" height="28" rx="8" fill="#E5533D" stroke="#8E2415" stroke-width="4"/><path d="M34 16 V42 H50 V23" fill="#5B6B86" stroke="#1E2A4A" stroke-width="4" stroke-linejoin="round"/></g>'; }
  function toot16(x, y) { return '<g class="toot16" transform="translate(' + x + " " + y + ')"><path d="M0 -20 Q14 0 0 20 M16 -32 Q38 0 16 32 M33 -44 Q62 0 33 44" stroke="#E5533D" stroke-width="7" fill="none" stroke-linecap="round"/></g>'; }
  // a camera on three legs, feet at (0, 0), about 110 high
  function cam16(s) { return '<g transform="scale(' + (s || 1) + ')"><path d="M0 -58 L-26 0 M0 -58 L26 0 M0 -58 V-4" stroke="#6E4E0C" stroke-width="7" stroke-linecap="round"/><rect x="-32" y="-106" width="64" height="48" rx="9" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/><rect x="-14" y="-118" width="26" height="14" rx="4" fill="#5B6B86" stroke="#1E2A4A" stroke-width="4"/><circle cx="0" cy="-82" r="17" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><circle cx="0" cy="-82" r="10" fill="#6DC1F5" stroke="#1E2A4A" stroke-width="3"/><circle cx="23" cy="-97" r="4" fill="#E5533D"/></g>'; }
  function dog16(o) { o = o || {}; return legs16([-20, -10, 10, 20], -18, 18, 8, "#fff", "#3A2A1E") + '<path class="tl16" d="M-26 -36 Q-46 -48 -42 -62" stroke="#3A2A1E" stroke-width="11" fill="none" stroke-linecap="round"/><rect x="-30" y="-44" width="56" height="29" rx="14" fill="#3A3F55" stroke="#1E2A4A"' + ST16 + '/><path d="M10 -44 Q26 -44 26 -30 Q26 -16 12 -15 Q4 -28 10 -44Z" fill="#fff"/><path d="M20 -66 L16 -84 L31 -73Z M46 -68 L52 -84 L36 -74Z" fill="#3A3F55" stroke="#1E2A4A"' + ST16 + '/><circle cx="33" cy="-56" r="18" fill="#3A3F55" stroke="#1E2A4A"' + ST16 + '/><path d="M33 -73 Q27 -56 25 -46 Q34 -36 44 -45 Q39 -56 33 -73Z" fill="#fff"/><circle cx="25" cy="-59" r="4" fill="#fff"/><circle cx="42" cy="-59" r="4" fill="#fff"/><circle cx="26" cy="-59" r="2.300" fill="#1E2A4A"/><circle cx="43" cy="-59" r="2.300" fill="#1E2A4A"/><ellipse cx="35" cy="-51" rx="4.500" ry="3.500" fill="#1E2A4A"/><path d="M31 -45 h9 v6 a4.500 4.500 0 0 1 -9 0Z" fill="#F2558A" stroke="#A81F52" stroke-width="2"/>'; }
  /* ---------- the town ---------- */
  // o.g: where the grass starts (default 196); o.pond: a pond; o.line: the clothes line; o.big: only sky and grass
  function town16(o) {
    o = o || {}; var g = o.g || 196, h = [[34, 74, "#FFD8A8", "#E5533D"], [116, 92, "#CDE7FF", "#2F6FD6"], [492, 88, "#FFE08A", "#8C5BC9"], [572, 72, "#FFC9DA", "#1F8A5B"]];
    return '<rect width="600" height="330" fill="#BFE7FF"/><circle cx="548" cy="40" r="22" fill="#FFD84D"/><g fill="#fff"><path d="M60 52 q4 -18 22 -14 q12 -16 28 0 q18 -2 16 14Z"/><path d="M372 40 q4 -14 18 -11 q10 -13 23 0 q15 -2 13 11Z"/></g><path d="M0 ' + (g - 18) + " Q150 " + (g - 58) + " 300 " + (g - 22) + " T600 " + (g - 30) + " V" + (g + 10) + ' H0Z" fill="#A9DB8E"/>' +
      (o.big ? "" : h.map(function (q) { var w = 58, y = g - q[1]; return '<rect x="' + (q[0] - w / 2) + '" y="' + y + '" width="' + w + '" height="' + q[1] + '" fill="' + q[2] + '" stroke="#6E5A46" stroke-width="3"/><path d="M' + (q[0] - w / 2 - 7) + " " + y + " L" + q[0] + " " + (y - 28) + " L" + (q[0] + w / 2 + 7) + " " + y + 'Z" fill="' + q[3] + '" stroke="#6E5A46" stroke-width="3" stroke-linejoin="round"/><rect x="' + (q[0] - 19) + '" y="' + (y + 12) + '" width="14" height="16" fill="#fff" stroke="#6E5A46" stroke-width="3"/><rect x="' + (q[0] + 5) + '" y="' + (y + 12) + '" width="14" height="16" fill="#fff" stroke="#6E5A46" stroke-width="3"/><rect x="' + (q[0] - 8) + '" y="' + (g - 28) + '" width="16" height="28" fill="#8A5A20" stroke="#6E5A46" stroke-width="3"/>'; }).join("")) +
      '<rect y="' + g + '" width="600" height="' + (330 - g) + '" fill="#8FD07A"/><path d="M0 ' + g + ' H600" stroke="#5FA84E" stroke-width="4"/>' + (o.line ? '<path d="M176 ' + (g + 4) + " V" + (g - 82) + " M432 " + (g + 4) + " V" + (g - 82) + '" stroke="#8A5A20" stroke-width="7" stroke-linecap="round"/><path d="M176 ' + (g - 78) + " Q304 " + (g - 52) + " 432 " + (g - 78) + '" stroke="#5B6B86" stroke-width="4" fill="none"/>' : "") +
      (o.pond ? '<ellipse cx="' + (o.px || 300) + '" cy="' + (g + 70) + '" rx="' + (o.pond === 1 ? 170 : o.pond) + '" ry="50" fill="#5DB8EE" stroke="#2F7FB8" stroke-width="5"/>' : "");
  }
  function sea16() { return '<rect width="600" height="330" fill="#5DB8EE"/><path d="M0 26 Q50 8 100 26 T200 26 T300 26 T400 26 T500 26 T600 26 V0 H0Z" fill="#BFE7FF"/><path d="M0 26 Q50 8 100 26 T200 26 T300 26 T400 26 T500 26 T600 26" stroke="#fff" stroke-width="5" fill="none"/><path d="M0 296 Q150 278 300 296 T600 292 V330 H0Z" fill="#F2DFA8" stroke="#C9A95A" stroke-width="4"/><path d="M52 300 q-14 -24 2 -44 q14 -20 0 -40 M548 298 q14 -24 -2 -44 q-14 -20 0 -40" stroke="#2C8A5E" stroke-width="10" fill="none" stroke-linecap="round"/>'; }
  // a photo print, its middle at (0, 0): inside is drawn on a w × h window whose top left is (0, 0)
  function print16(id, w, h, inside, cap) { return '<g id="' + id + '"><rect x="' + (-w / 2 - 12) + '" y="' + (-h / 2 - 12) + '" width="' + (w + 24) + '" height="' + (h + (cap ? 62 : 24)) + '" rx="8" fill="#fff" stroke="#33437F" stroke-width="4"/><svg x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' + inside + "</svg>" + (cap ? '<g id="' + id + 'c">' + tt9(cap, 0, h / 2 + 34, 30, "#1E2A4A", 700) + "</g>" : "") + "</g>"; }
  // the whole town in one big photo (600 × 330). L: the groups that are back, front: the group in the first row, one: its options
  var TOWN16 = { birds: [300, 88, 0.5], elephants: [84, 200, 0.46], crowd: [236, 194, 0.46], "class": [424, 196, 0.46], sheep: [544, 206, 0.36], cows: [80, 254, 0.5], team: [236, 243, 0.48], bananas: [366, 243, 0.4], grapes: [438, 252, 0.42], family: [76, 322, 0.5], fish: [532, 306, 0.38] };
  function townPhoto16(L, front, one) {
    return town16({ g: 150 }) + ["birds", "elephants", "crowd", "class", "sheep", "cows", "team", "bananas", "grapes", "family", "fish"].map(function (k) { if (L.indexOf(k) < 0 || k === front) return ""; var p = TOWN16[k]; return (k === "fish" ? '<ellipse cx="' + p[0] + '" cy="' + (p[1] - 26) + '" rx="62" ry="32" fill="#5DB8EE" stroke="#2F7FB8" stroke-width="4"/>' : "") + '<g class="tapc tg16" data-k="' + k + '">' + group16("tp_" + k, k, p[0], p[1], p[2]) + "</g>"; }).join("") +
      (front ? '<g class="tapc tg16" data-k="' + front + '">' + (front === "fish" ? '<ellipse cx="300" cy="278" rx="124" ry="47" fill="#5DB8EE" stroke="#2F7FB8" stroke-width="5"/>' : "") + group16("tp_" + front, front, front === "class" ? 286 : 296, front === "fish" ? 318 : 326, front === "fish" ? 0.56 : 0.72, { one: one }) + "</g>" : "");
  }
  /* ===================== The Boomerang Fun House: shared by the lesson and the games (needs herd.js) =====================
     A reflexive pronoun: the action comes back to the one who does it. WHO17[key]: self the reflexive pronoun, obj the word for another one, zh, zs Chinese of the reflexive */
  var WHO17 = {
    Kim: { self: "herself", obj: "her", zh: "Kim", zs: "她自己" }, Mia: { self: "herself", obj: "her", zh: "Mia", zs: "她自己" }, Mom: { self: "herself", obj: "her", zh: "妈妈", zs: "她自己" },
    Ben: { self: "himself", obj: "him", zh: "Ben", zs: "他自己" }, Dad: { self: "himself", obj: "him", zh: "爸爸", zs: "他自己" },
    cat: { self: "itself", obj: "it", zh: "小猫", zs: "它自己" }, dog: { self: "itself", obj: "it", zh: "小狗", zs: "它自己" }
  };
  // the five words, each with its own mirror colour (always the same colour)
  var SELF17 = { myself: ["#E5533D", "#8E2415", "我自己"], yourself: ["#F5A623", "#A8620A", "你自己"], himself: ["#2F6FD6", "#1D3F8A", "他自己"], herself: ["#C2489B", "#7E1F60", "她自己"], itself: ["#1F9E5A", "#0F5C33", "它自己"] };
  var K17 = "#1E2A4A";
  /* ---------- the characters; feet at (0, 0), a grown-up about 112 high, a child about 100, the cat and the dog about 80 ---------- */
  // o: arm "up" | "wave", wet, foam, face "o" (surprised) | "silly", flip (looks the other way), tidy 0 = messy hair
  function drop17(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M0 -9 Q7 1 0 6 Q-7 1 0 -9Z" fill="#4FB4F2" stroke="#1D6FB0" stroke-width="2"/></g>'; }
  function wet17(h) { return '<g class="drip17">' + drop17(-20, -h * 0.72, 1.1) + drop17(21, -h * 0.6, 1.1) + drop17(-13, -h * 0.3, 1) + drop17(14, -h * 0.22, 1) + drop17(2, -h * 0.42, 0.9) + '</g><path d="M-32 1 Q0 -8 32 1 Q0 9 -32 1Z" fill="#8FD3F7" stroke="#3E93CC" stroke-width="2"/>'; }
  function foam17(A) { return '<g class="foam17" fill="#fff" stroke="#8FB9DC" stroke-width="2.4">' + A.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '"/>'; }).join("") + "</g>"; }
  function cat17(o) {
    o = o || {}; var c = "#F7A23B", k = "#8A4B0C";
    return '<path class="tl17" d="M30 -10 Q58 -14 52 -44" stroke="' + k + '" stroke-width="14" fill="none" stroke-linecap="round"/><path class="tl17" d="M30 -10 Q58 -14 52 -44" stroke="' + c + '" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-26 -2 Q-34 -46 2 -48 Q38 -46 34 -2Z" fill="' + c + '" stroke="' + k + '" stroke-width="3" stroke-linejoin="round"/><path d="M-10 -2 Q-14 -30 3 -32 Q20 -30 16 -2Z" fill="#FFE6C2"/><path d="M-14 -1 v-10 M20 -1 v-10" stroke="' + k + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-26 -62 L-28 -90 L-7 -78Z M26 -62 L30 -90 L9 -78Z" fill="' + c + '" stroke="' + k + '" stroke-width="3" stroke-linejoin="round"/><ellipse cx="0" cy="-58" rx="29" ry="24" fill="' + c + '" stroke="' + k + '" stroke-width="3"/><path d="M-7 -81 v9 M0 -82 v11 M7 -81 v9" stroke="' + k + '" stroke-width="3" stroke-linecap="round"/><g class="cblink">' + eye16(-11, -60, 4.4) + eye16(11, -60, 4.4) + '</g><path d="M-3.500 -52 h7 l-3.500 4Z" fill="#E5533D"/>' +
      (o.face === "o" ? '<ellipse cx="0" cy="-43" rx="5" ry="5" fill="#8E2415"/>' : o.face === "silly" ? tong16(0, -47) : '<path d="M-7 -46 Q-3 -42 0 -47 Q3 -42 7 -46" stroke="' + k + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>') + '<path d="M-20 -52 L-38 -55 M-20 -48 L-37 -45 M20 -52 L38 -55 M20 -48 L37 -45" stroke="' + k + '" stroke-width="2.2" stroke-linecap="round"/>' +
      (o.foam ? foam17([[-16, -80, 10], [0, -86, 12], [15, -80, 10], [-28, -30, 9], [30, -28, 9]]) : "") + (o.wet ? wet17(80) : "");
  }
  function person17(w, o) {
    o = o || {}; var g = w === "Kim" || w === "Mia" || w === "Mom", A = { Kim: { hair: "#6B4423", shirt: "#FF7A9C", pants: "#F6C9A0" }, Mia: { hair: "#241A16", shirt: "#8C5BD9", pants: "#F6C9A0" }, Mom: { hair: "#8E3B1F", shirt: "#F5A623", pants: "#F6C9A0" }, Ben: { hair: "#241A16", shirt: "#2F6FD6", pants: "#33437F" }, Dad: { hair: "#5A3A1E", shirt: "#2FA36B", pants: "#6E4E0C" } }[w], big = w === "Dad" || w === "Mom", q = { hair: A.hair, shirt: A.shirt, pants: A.pants, arm: o.arm, face: o.face === "silly" ? 1 : 0, girl: w === "Mom" };
    return '<g transform="scale(' + (big ? 1.12 : 0.98) + ')">' + (g && w !== "Mom" ? '<path class="tl17" d="M-15 -97 Q-36 -104 -36 -82 Q-36 -68 -29 -62 Q-24 -74 -20 -84Z" fill="' + A.hair + '" stroke="' + K17 + '" stroke-width="2.4" stroke-linejoin="round"/>' : "") + man16(q) + (g ? '<path d="M-17 -42 H17 L24 -17 Q0 -10 -24 -17Z" fill="' + A.shirt + '" stroke="' + K17 + '" stroke-width="2.6" stroke-linejoin="round"/><rect x="-15.500" y="-46" width="31" height="8" fill="' + A.shirt + '"/>' : "") +
      (w === "Dad" ? '<path d="M-10 -78 Q0 -85 10 -78 Q0 -75 -10 -78Z" fill="' + A.hair + '"/>' : "") + (o.face === "o" ? '<ellipse cx="0" cy="-73.500" rx="9" ry="5.500" fill="#F6C9A0"/><ellipse cx="0" cy="-73" rx="5" ry="5.500" fill="#8E2415" stroke="' + K17 + '" stroke-width="2"/>' : "") +
      (o.mess ? '<path d="M-14 -102 L-20 -118 L-8 -106 L-4 -122 L4 -107 L12 -120 L14 -103 Q0 -110 -14 -102Z" fill="' + A.hair + '" stroke="' + K17 + '" stroke-width="2.4" stroke-linejoin="round"/>' : "") +
      (o.foam ? foam17([[-17, -100, 10], [-4, -108, 12], [11, -104, 11], [21, -94, 8], [-23, -58, 8], [23, -56, 8], [6, -48, 7]]) : "") + (o.wet ? wet17(104) : "") + "</g>";
  }
  function who17(w, o) { var h = w === "cat" ? cat17(o) : w === "dog" ? dog16() + (o && o.face === "o" ? '<ellipse cx="35" cy="-42" rx="5" ry="5" fill="#8E2415"/>' : "") + (o && o.foam ? foam17([[22, -78, 10], [36, -82, 11], [48, -74, 9], [-16, -46, 10], [2, -48, 9]]) : "") + (o && o.wet ? wet17(76) : "") : person17(w, o); return o && o.flip ? '<g transform="scale(-1 1)">' + h + "</g>" : h; }
  // a character that can move: #id moves (class mv), #idb takes the hop classes, #idi holds the drawing (change it with setWho17)
  function put17(id, w, x, y, s, o) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g id="' + id + 'b"><g id="' + id + 'i">' + who17(w, o) + "</g></g></g>"; }
  function setWho17(id, w, o) { var e = document.getElementById(id + "i"); if (e) e.innerHTML = who17(w, o); }
  function name17(w, x, y) { var t = w === "cat" ? "the cat" : w === "dog" ? "the dog" : w, wd = t.length * 11 + 22; return '<g transform="translate(' + x + " " + y + ')"><rect x="' + -wd / 2 + '" y="-14" width="' + wd + '" height="28" rx="10" fill="#fff" stroke="' + K17 + '" stroke-width="3"/>' + tt9(t, 0, 7, 20, K17, 800) + "</g>"; }
  /* ---------- the things for washing, drying and brushing; middle at (0, 0) ---------- */
  function prop17(k) {
    if (k === "sponge") return '<rect x="-24" y="-15" width="48" height="30" rx="9" fill="#FFD84D" stroke="#A8770A" stroke-width="3.5"/><circle cx="-10" cy="-3" r="3.500" fill="#D9A414"/><circle cx="6" cy="5" r="3" fill="#D9A414"/><circle cx="13" cy="-6" r="2.500" fill="#D9A414"/><g fill="#fff" stroke="#8FB9DC" stroke-width="2.4"><circle cx="-18" cy="-17" r="8"/><circle cx="-4" cy="-21" r="9"/><circle cx="11" cy="-18" r="8"/></g>';
    if (k === "towel") return '<path d="M-24 -24 Q0 -30 24 -24 L20 24 Q0 18 -20 24Z" fill="#7FD3F2" stroke="#1D6FB0" stroke-width="3.5" stroke-linejoin="round"/><path d="M-23 -12 Q0 -18 23 -12 M-21 12 Q0 6 21 12" stroke="#fff" stroke-width="5" fill="none"/>';
    if (k === "brush") return '<path d="M8 4 L34 20" stroke="#8E2415" stroke-width="12" stroke-linecap="round"/><path d="M8 4 L34 20" stroke="#E5533D" stroke-width="7" stroke-linecap="round"/><rect x="-30" y="-14" width="42" height="17" rx="8" fill="#E5533D" stroke="#8E2415" stroke-width="3.5"/><path d="M-24 4 v13 M-16 4 v14 M-8 4 v14 M0 4 v13" stroke="#5B4A3A" stroke-width="4" stroke-linecap="round"/>';
    if (k === "boom") return '<path d="M-26 14 Q-20 -22 14 -26 Q24 -26 24 -17 Q24 -10 14 -10 Q-6 -8 -10 14 Q-12 24 -20 23 Q-27 22 -26 14Z" fill="#F5A623" stroke="#8E4A0A" stroke-width="4" stroke-linejoin="round"/><path d="M-19 6 h9 M-2 -18 v9" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
    if (k === "bucket") return '<path d="M-26 -20 Q0 -58 26 -20" stroke="#5B6B86" stroke-width="5" fill="none"/><path d="M-28 -20 H28 L20 26 H-20Z" fill="#E5533D" stroke="#8E2415" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="-20" rx="28" ry="8" fill="#6DC1F5" stroke="#8E2415" stroke-width="4"/>';
    return "";
  }
  // water that falls and bursts; the middle of the burst at (0, 0)
  function splash17(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="spl17">' + [[-46, -26], [-30, -50], [-8, -60], [16, -56], [36, -40], [50, -18], [-54, 2], [56, 4]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#6DC1F5" stroke="#1D6FB0" stroke-width="2.6"/>'; }).join("") + '<path d="M-44 10 Q-30 -34 0 -38 Q30 -34 44 10 Q0 22 -44 10Z" fill="#9ADCFA" stroke="#1D6FB0" stroke-width="3" stroke-linejoin="round"/></g></g>'; }
  /* ---------- the magic mirror; the middle of its foot at (0, 0) ----------
     o: w, h of the glass (default 110 × 140), word (its plate), col [light, dark], lit (bulbs on), in (what the glass shows: drawn with the feet at (w / 2, h - 8)), id */
  function mirror17(id, o) {
    o = o || {}; var w = o.w || 110, h = o.h || 140, c = o.col || (SELF17[o.word] || ["#D9A441", "#8A5A20"]), B = [], n = 5, i;
    for (i = 0; i < n; i++) B.push('<circle cx="' + (-w / 2 + (i + 0.5) * w / n) + '" cy="' + (-h - 38) + '" r="6.500" fill="' + (o.lit ? "#FFE45C" : "#7C86A0") + '" stroke="' + c[1] + '" stroke-width="2.500"' + (o.lit ? ' class="blb17" style="animation-delay:' + i * 0.14 + 's"' : "") + "/>");
    return '<g id="' + id + '"><path d="M' + (-w / 2 + 6) + " 0 L" + (-w / 2 + 14) + " -26 H" + (w / 2 - 14) + " L" + (w / 2 - 6) + ' 0Z" fill="' + c[1] + '"/><rect x="' + (-w / 2 - 13) + '" y="' + (-h - 50) + '" width="' + (w + 26) + '" height="' + (h + 34) + '" rx="24" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/>' + B.join("") + '<svg x="' + -w / 2 + '" y="' + (-h - 26) + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '"><rect width="' + w + '" height="' + h + '" fill="' + (o.lit ? "#DDF5FF" : "#8FA3BF") + '"/><path d="M' + w * 0.1 + " " + h * 0.4 + " L" + w * 0.42 + " " + h * 0.06 + " M" + w * 0.1 + " " + h * 0.62 + " L" + w * 0.6 + " " + h * 0.08 + '" stroke="' + (o.lit ? "#fff" : "#A6B8D0") + '" stroke-width="7" stroke-linecap="round"/><g id="' + id + 'g">' + (o["in"] || "") + '</g></svg><rect x="' + -w / 2 + '" y="' + (-h - 26) + '" width="' + w + '" height="' + h + '" rx="6" fill="none" stroke="' + c[1] + '" stroke-width="4"/>' + (o.word ? plate17(o.word, 0, -4) : "") + "</g>";
  }
  function plate17(t, x, y, fs) { fs = fs || 24; var wd = t.length * fs * 0.56 + 24; return '<g transform="translate(' + x + " " + y + ')"><rect x="' + -wd / 2 + '" y="' + -fs * 0.76 + '" width="' + wd + '" height="' + fs * 1.52 + '" rx="10" fill="#fff" stroke="' + (SELF17[t] ? SELF17[t][1] : K17) + '" stroke-width="4"/>' + tt9(t, 0, fs * 0.35, fs, K17, 800) + "</g>"; }
  // the reflection of w for a glass gw × gh (looks back at the one in front)
  function refl17(w, gw, gh, s, o) { var q = { flip: 1 }, z; for (z in o || {}) q[z] = o[z]; return '<g transform="translate(' + gw / 2 + " " + (gh - 6) + ") scale(" + (s || 1) + ')">' + who17(w, q) + "</g>"; }
  /* ---------- the fun house: 600 × 330, the floor starts at o.g (default 236) ---------- */
  function house17(o) {
    o = o || {}; var g = o.g || 236, h = "", i;
    for (i = 0; i < 10; i++) h += '<rect x="' + i * 60 + '" width="60" height="' + g + '" fill="' + (i % 2 ? "#FFE9F1" : "#FFD6E4") + '"/>';
    return h + '<rect y="' + (g - 12) + '" width="600" height="12" fill="#C98E52" stroke="#8A5A20" stroke-width="3"/><rect y="' + g + '" width="600" height="' + (330 - g) + '" fill="#F2C48B"/><path d="M0 ' + (g + 34) + " H600 M0 " + (g + 70) + " H600 M90 " + g + " V" + (g + 34) + " M280 " + g + " V" + (g + 34) + " M470 " + g + " V" + (g + 34) + " M180 " + (g + 34) + " V" + (g + 70) + " M390 " + (g + 34) + " V" + (g + 70) + '" stroke="#DDA566" stroke-width="3"/>' +
      (o.plain ? "" : '<path d="M0 0 H600 V14 Q575 34 550 14 Q525 34 500 14 Q475 34 450 14 Q425 34 400 14 Q375 34 350 14 Q325 34 300 14 Q275 34 250 14 Q225 34 200 14 Q175 34 150 14 Q125 34 100 14 Q75 34 50 14 Q25 34 0 14Z" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="3"/>');
  }
  // all five mirrors in a row; L: the words that are lit; F: { word: who } shows a reflection
  function row17(L, F, y) { return Object.keys(SELF17).map(function (w, i) { return '<g transform="translate(' + (62 + i * 119) + " " + (y || 300) + ') scale(.84)">' + mirror17("mr_" + w, { word: w, lit: L.indexOf(w) >= 0, w: 96, h: 124, "in": F && F[w] ? refl17(F[w], 96, 124, 0.95) : "" }) + "</g>"; }).join(""); }
  // moves #id along a curve: A start, C control, B end; turns while it flies when spin. alive() false stops it. ms is real time.
  function fly17(id, A, C, B, ms, spin, alive, cb) {
    var t0 = null; function f(t) { var e = document.getElementById(id); if (!e || (alive && !alive())) return; if (t0 == null) t0 = t; var q = Math.min(1, (t - t0) / Math.max(1, ms)), u = 1 - q, x = u * u * A[0] + 2 * u * q * C[0] + q * q * B[0], y = u * u * A[1] + 2 * u * q * C[1] + q * q * B[1]; e.style.transition = "none"; e.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + (spin ? q * spin : 0).toFixed(0) + "deg)"; if (q < 1) window.requestAnimationFrame(f); else if (cb) cb(); }
    window.requestAnimationFrame(f);
  }
  /* ===================== The Boomerang Fun House, the lesson: stage, tasks and lights (people, mirrors and props come from cr/mirror.js) ===================== */
  var S17 = { Kim: 1.45, Mia: 1.45, Ben: 1.45, Mom: 1.33, Dad: 1.33, cat: 1.5, dog: 1.5 }, GOLD17 = ["#D9A441", "#8A5A20"], GREY17 = ["#8A97AD", "#4A5878"];
  var TINT17 = { myself: "#FFD6CF", yourself: "#FFE6B0", himself: "#CFE0FF", herself: "#FAD0EA", itself: "#C9F0DA" };
  function dk17(w) { return SELF17[w] ? SELF17[w][1] : K17; }
  function pet17(w) { return w === "cat" || w === "dog"; }
  /* ---------- a word that lights up when the voice says it ---------- */
  function lw17(w, h) { return '<g data-sg="' + w.toLowerCase().replace(/[^a-z]/g, "") + '"><g class="sgi">' + h + "</g></g>"; }
  function pl17(t, x, y, fs, c) { fs = fs || 26; var wd = Math.max(fs * 1.7, w14(t, fs) + fs); return '<g transform="translate(' + x + " " + y + ')">' + lw17(t, '<rect x="' + -wd / 2 + '" y="' + -fs * 0.78 + '" width="' + wd + '" height="' + fs * 1.56 + '" rx="' + fs * 0.42 + '" fill="#fff" stroke="' + (c || dk17(t)) + '" stroke-width="4"/>' + tt9(t, 0, fs * 0.35, fs, SELF17[t] ? dk17(t) : K17, 800)) + "</g>"; }
  // a sentence at the top; o.tail: x of the one who says it
  function strip17(t, o) {
    o = o || {}; var fs = o.fs || 33, W = t.split(" "), g = fs * 0.36, L = W.map(function (w) { return w14(w, fs) * (SELF17[w.toLowerCase().replace(/[^a-z]/g, "")] ? 1.05 : 1); }), n = L.reduce(function (a, b) { return a + b; }, 0) + g * (W.length - 1), cx = o.tail ? Math.min(300, Math.max(n / 2 + 34, o.tail + n / 2 - 14)) : 300, x = cx - n / 2, ty = o.len || 98, h = "";
    W.forEach(function (w, i) { var k = w.toLowerCase().replace(/[^a-z]/g, ""); h += '<g transform="translate(' + (x + L[i] / 2) + ' 0)">' + lw17(w, tt9(w, 0, 51, fs, SELF17[k] ? dk17(k) : /^(her|him)$/.test(k) ? "#C2400E" : K17, SELF17[k] ? 800 : 700)) + "</g>"; x += L[i] + g; });
    return '<g class="pop">' + (o.tail ? '<path d="M' + (o.tail - 13) + " 66 L" + o.tail + " " + ty + " L" + (o.tail + 15) + ' 66Z" fill="#fff" stroke="' + K17 + '" stroke-width="4" stroke-linejoin="round"/>' : "") + '<rect x="' + (cx - n / 2 - 24) + '" y="9" width="' + (n + 48) + '" height="61" rx="20" fill="#fff" stroke="' + K17 + '" stroke-width="4"/>' + (o.tail ? '<path d="M' + (o.tail - 11) + " 64 h24 v6 h-24Z" + '" fill="#fff"/>' : "") + h + "</g>";
  }
  function top17(t, o) { setG("ui", strip17(t, o)); }
  // I -> myself, with the Chinese
  function pair17(a, b) { var c = SELF17[b]; return '<g class="pop"><rect x="70" y="7" width="460" height="72" rx="20" fill="' + TINT17[b] + '" stroke="' + c[1] + '" stroke-width="5"/>' + pl17(a, 128, 43, 32, c[1]) + '<path d="M176 43 H212 M200 31 L214 43 L200 55" stroke="' + c[1] + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + pl17(b, 316, 43, 34) + tt9(c[2], 466, 53, 28, "#1E2A4A", 800) + "</g>"; }
  /* ---------- somebody does something to himself: see, wash, dry, brush, lick, shake ---------- done = afterwards */
  function act17(w, v, done) {
    var p = pet17(w), o = {}, q = "", hx = p ? (w === "cat" ? 34 : 6) : 31, hy = p ? (w === "cat" ? -58 : -50) : -92, a = ""; if (w === "Mom" || w === "Dad") { hx *= 1.12; hy *= 1.12; }
    function pr(k, s, r) { return '<g transform="translate(' + hx + " " + hy + ") scale(" + s + ") rotate(" + (r || 0) + ')"><g class="rub17">' + prop17(k) + "</g></g>"; }
    if (v === "boom") return who17(w, { arm: done ? "" : "wave" });
    if (v === "wash") { o = { foam: 1, arm: "wave" }; if (!done) q = pr("sponge", 0.72); else o.arm = "up"; }
    else if (v === "dry") { o = { wet: !done, arm: done ? "up" : "wave" }; if (!done) q = pr("towel", 0.8, 8); }
    else if (v === "brush") { o = { mess: !done, arm: done ? "up" : "wave" }; if (!done) q = pr("brush", 0.82, -14); }
    else if (v === "shake") { o = { wet: !done }; if (!done) { a = "shiv17"; q = '<g class="spr17">' + [[-54, -70], [-62, -34], [66, -72], [72, -38], [8, -100], [-26, -92], [40, -98]].map(function (z) { return drop17(z[0], z[1], 1.2); }).join("") + "</g>"; } }
    else if (v === "lick") { o = { face: "silly" }; q = '<g class="lick17"><path d="M20 -16 Q34 -34 16 -42" stroke="#8A4B0C" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M20 -16 Q34 -34 16 -42" stroke="#F7A23B" stroke-width="11" fill="none" stroke-linecap="round"/></g>'; }
    return '<g class="' + a + '">' + who17(w, o) + q + "</g>";
  }
  function on17(w, x, h, s, y) { return '<g transform="translate(' + x + " " + (y || 300) + ") scale(" + (s || S17[w]) + ')">' + h + "</g>"; }
  /* ---------- the big mirror on the stage ----------
     o: x, word (on its plate) or none = "?", w (who is in the glass), v / done (what they do), lit, dark, col, tag (name in the glass) */
  function mir17(o) {
    var x = o.x || 412, g = o.w || !o.dark, s = (pet17(o.w) ? 1.12 : o.w === "Mom" || o.w === "Dad" ? 1.08 : 1.18) * (o.tag ? 0.9 : 1), inn = g ? '<rect width="130" height="156" fill="#DDF5FF"/><path d="M13 62 L52 10 M13 100 L74 14" stroke="#fff" stroke-width="7" stroke-linecap="round"/>' : "";
    if (o.w) inn += '<g transform="translate(65 149) scale(' + -s + " " + s + ')">' + (o.o ? who17(o.w, o.o) : act17(o.w, o.v || "see", o.done)) + "</g>";
    return '<g transform="translate(' + x + ' 306)"><g class="' + (o.sh ? "shiv17" : "") + '">' + mirror17(o.id || "mm", { w: 130, h: 156, col: o.col || SELF17[o.word] || GOLD17, lit: o.lit, "in": inn }) + (o.word ? pl17(o.word, 0, -4, 27) : '<g id="hole"><rect x="-52" y="-24" width="104" height="40" rx="11" fill="#fff" stroke="#8A5A20" stroke-width="4"/>' + tt9("?", 0, 7, 32, "#5B6B86", 800) + "</g>") + (o.tag ? name17(o.tag, 0, -164) : "") + "</g></g>";
  }
  function setM(o) { setG("mir", mir17(o)); }
  /* ---------- the arrow that comes back ---------- */
  function loop17(x, w, y) { w = w || 46; y = y || 0; var d = "M" + (x + w) + " " + (232 + y) + " C" + (x + w + 52) + " " + (232 + y) + " " + (x + w + 44) + " " + (106 + y) + " " + x + " " + (106 + y) + " C" + (x - w - 44) + " " + (106 + y) + " " + (x - w - 54) + " " + (216 + y) + " " + (x - w - 10) + " " + (228 + y);
    return '<g class="lp17"><path pathLength="1" d="' + d + '" stroke="#8E4A0A" stroke-width="16" fill="none" stroke-linecap="round"/><path pathLength="1" d="' + d + '" stroke="#FFB931" stroke-width="9" fill="none" stroke-linecap="round"/></g><path class="hd17" d="M' + (x - w - 20) + " " + (208 + y) + " L" + (x - w + 12) + " " + (232 + y) + " L" + (x - w - 26) + " " + (246 + y) + 'Z" fill="#FFB931" stroke="#8E4A0A" stroke-width="4" stroke-linejoin="round"/>'; }
  function back17(x, w) { setG("act", loop17(x, w)); SFX.whoosh(); }
  /* ---------- the stage ---------- o.big: Bolt stands near on the left and talks; o.mo / o.bolt 0: not there */
  function st17(h, o) {
    o = o || {}; LM.sc = null; if (typeof h !== "string") h = "";
    show(svg('<g id="wld">' + house17({ g: 226 }) + '</g><g id="mir">' + (o.mir ? mir17(o.mir) : "") + '</g><g id="grp">' + h + "</g>" + (o.mo === 0 ? "" : mo(o.big ? 562 : 42, 322, 0.6)) + (o.bolt === 0 ? "" : o.big ? prof(66, 318, 0.76) : prof(562, 322, 0.46)) + '<g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  // one actor in front of the mirror; #actr holds the drawing
  function actor17(w, v, o) { o = o || {}; var x = o.x || 205; return '<g transform="translate(' + x + ' 300)"><g id="' + (w === "Mia" ? "mia" : "act1") + '"><g id="hp17"><g id="actr" transform="scale(' + S17[w] + ')">' + act17(w, v) + "</g></g></g></g>" + (o.tag === 0 ? "" : name17(w, x, 316)); }
  function hp17(on) { var e = $("hp17"); if (e) e.setAttribute("class", on === false ? "" : "hopr"); }
  var SN17 = { wash: "splash", dry: "whir", brush: "squeak", lick: "tap", shake: "whir", see: "pop" };
  // an example: the actor, the mirror does the same, the sentence on top. word = the reflexive pronoun
  function EX(key, en, zh, w, v, word, o) {
    o = o || {}; var x = o.big ? 222 : 205; return [key, en, zh, function () {
      st17(actor17(w, v, { x: x, tag: o.tag }), { big: o.big, mir: { word: word, w: w, v: v } }); top17(o.t || plain(en), { tail: o.say ? x : o.big ? 78 : 0, len: o.big ? 150 : 0 }); SFX[SN17[v]]();
      atW(key, word, function () { back17(x, pet17(w) ? 56 : 46); });
      later(function () { if (v === "see") hp17(); else { setG("actr", act17(w, v, 1)); setM({ word: word, w: w, v: v, done: 1 }); if (v !== "lick") sparkle(x, 200, true); } SFX.chime(); }, DUR[key] + 150); H9(key, 1500);
    }];
  }
  /* ---------- the choices: big word plates ---------- */
  function btn17(id, w, i, n) { var x = n === 2 ? [202, 410][i] : [106, 300, 494][i]; return itm(id, '<g transform="translate(' + x + ' 45)"><rect x="-90" y="-35" width="180" height="70" rx="19" fill="' + (TINT17[w] || ["#FFE08A", "#CDE7FF"][i]) + '" stroke="' + (SELF17[w] ? dk17(w) : ["#A86400", "#1D4F8F"][i]) + '" stroke-width="5"/>' + tt9(w, 0, 12, 35, "#1E2A4A", 800) + "</g>"); }
  function bx17(i, n) { return [n === 2 ? [202, 410][i] : [106, 300, 494][i], 45]; }
  function hide17(n) { for (var i = 0; i < n; i++) $("w" + i).style.visibility = "hidden"; }
  /* ---------- put the right word on the mirror ----------
     d = { w, v, big, say, with: another person who listens }, sil[i] = who comes into the glass when word i is wrong (null: only water) */
  function WORD(key, en, zh, d, ws, ans, ok, okzh, nos, sil) {
    var n = ws.length, x = d.x || (d.big ? 222 : 205);
    return [key, en, zh, function () { st17(actor17(d.w, d.v, { x: x, tag: d.tag }) + (d.more || ""), { big: d.big, mo: d.mo, mir: { dark: 1 }, its: ws.map(function (w, i) { return btn17("w" + i, w, i, n); }).join("") }); SFX[SN17[d.v]](); },
      { act9: "car", items: ws.map(function (w, i) { return "w" + i; }), ans: ans, r: 130, at: ws.map(function (w, i) { var b = bx17(i, n); return [412 - b[0], 286 - b[1]]; }), hint: "Drag the right word to the mirror, or tap it <small>把正确的单词拖到镜子上，也可以直接点</small>",
        good: function (i) { hide17(n); setM({ word: ws[i], w: d.w, v: d.v, lit: 1 }); SFX.chime(); sparkle(412, 170, true); back17(x, pet17(d.w) ? 56 : 46); return 900; },
        bad: function (i) { $("w" + i).style.visibility = "hidden"; setM({ word: ws[i], w: sil[i] || "", tag: sil[i] || "", dark: !sil[i], sh: 1 }); later(function () { SFX.splash(); setG("act", splash17(x, 214)); setG("actr", who17(d.w, { wet: 1, face: "o" })); hp17(); }, 450); later(function () { setG("act", ""); hp17(false); }, 1500); return 1000; },
        back: function (i) { $("w" + i).style.visibility = ""; setG("actr", act17(d.w, d.v)); setM({ dark: 1 }); }, onOk: function () { setG("actr", act17(d.w, d.v, d.v !== "see")); hp17(); setM({ word: ws[ans], w: d.w, v: d.v, done: d.v !== "see", lit: 1 }); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- the flight (it stops when the lesson is paused) ---------- */
  function throw17(id, P, ms, cb) { // P: points [start, control, end, control, end ...]
    var t0 = vnow(), my = run, n = (P.length - 1) / 2; SFX.whoosh();
    function f() {
      var e = $(id); if (my !== run || !e) return; var q = Math.min(1, (vnow() - t0) / ms), k = Math.min(n - 1, Math.floor(q * n)), z = q * n - k, u = 1 - z, A = P[k * 2], C = P[k * 2 + 1], B = P[k * 2 + 2];
      e.style.transform = "translate(" + (u * u * A[0] + 2 * u * z * C[0] + z * z * B[0]).toFixed(1) + "px," + (u * u * A[1] + 2 * u * z * C[1] + z * z * B[1]).toFixed(1) + "px) rotate(" + (q * 720 * n).toFixed(0) + "deg)"; if (q < 1) window.requestAnimationFrame(f);
    }
    window.requestAnimationFrame(f); later(function () { if (cb) cb(); }, ms); return ms;
  }
  function fly9(k, x, y) { return '<g id="fl17" style="transform:translate(' + x + "px," + y + 'px)"><g transform="scale(1.25)">' + prop17(k) + "</g></g>"; }
  /* ---------- a group in a row. L = [[who, x], ...]; #q0, #q1 ... hold the drawings ---------- */
  function row9(L, o, it) { return L.map(function (p, i) { var h = '<g transform="translate(' + p[1] + ' 296)"><g id="qh' + i + '"><g id="q' + i + '" transform="scale(' + S17[p[0]] * 0.95 + ')">' + who17(p[0], o) + "</g></g></g>" + name17(p[0], p[1], 314); return it ? itm("p" + i, '<g><rect x="' + (p[1] - 58) + '" y="120" width="116" height="208" fill="#fff" fill-opacity="0"/>' + h + "</g>") : h; }).join(""); }
  function setQ(L, i, o) { setG("q" + i, who17(L[i][0], o)); }
  function hopQ(i, on) { var e = $("qh" + i); if (e) e.setAttribute("class", on === false ? "" : "hopr"); }
  // d throws the thing k; it lands on t (d === t: it comes back). after(t) changes the picture
  function hand17(p) { return pet17(p[0]) ? [p[1] - 34, 164] : [p[1] + 59, 212]; }
  function toss17(L, d, t, k, cb) {
    var A = hand17(L[d]), B = [L[t][1], 210], dir = L[d][1] < 300 ? 1 : -1; setG("act", fly9(k, A[0], A[1]));
    var P = d === t ? [A, [A[0] + dir * 90, 80], [A[0] + dir * (d === t && L.length > 2 ? 150 : 190), 150], [A[0] + dir * 90, 262], B] : [A, [(A[0] + B[0]) / 2, 70], B], ms = d === t ? 1500 : 900;
    throw17("fl17", P, ms, function () { setG("act", d === t ? loop17(L[t][1], pet17(L[t][0]) ? 54 : 46) : ""); if (k === "towel") SFX.pop(); else { SFX.splash(); $("fx").insertAdjacentHTML("beforeend", '<g id="sp17">' + splash17(L[t][1], 230) + "</g>"); later(function () { rm("sp17"); }, 600); } hopQ(t); cb(); }); return ms + 250;
  }
  /* ---------- who gets it? Tap somebody: the boomerang flies there ----------
     o: sent (on top), L, d = index of the thrower, ans, dry: a towel flies and everybody is wet */
  function PICK(key, en, zh, o, ok, okzh, nos) {
    var L = o.L, k = o.dry ? "towel" : "boom", st = o.dry ? { wet: 1 } : {};
    function reset() { L.forEach(function (p, i) { setQ(L, i, st); hopQ(i, false); }); setG("act", '<g class="wig9"><g>' + fly9(k, hand17(L[o.d])[0], hand17(L[o.d])[1]) + "</g></g>"); }
    function hit(t) { return function () { setQ(L, t, o.dry ? { arm: "up" } : { foam: 1, face: t === o.ans ? "silly" : "o" }); }; }
    return [key, en, zh, function () { st17("", { its: row9(L, st, true), mo: L.length > 2 ? 0 : 1, bolt: L.length > 2 ? 0 : 1 }); top17(o.sent, {}); reset(); },
      { act9: "car", tp: true, items: L.map(function (p, i) { return "p" + i; }), ans: o.ans, hint: "Tap the right one <small>点出正确的那一个</small>", good: function (i) { return toss17(L, o.d, i, k, hit(i)); }, bad: function (i) { return toss17(L, o.d, i, k, hit(i)); }, back: reset, onOk: function () { sparkle(L[o.ans][1], 190, true); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- two halves click together: him + self ---------- */
  function half17(w, c, r, flat) { return '<g>' + (r ? '<circle cx="-68" cy="0" r="15" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/><rect x="-65" y="-38" width="130" height="76" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/><rect x="-62" y="-11" width="10" height="22" fill="' + c[0] + '"/>' : '<rect x="-65" y="-38" width="130" height="76" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/>' + (w === "him" && !flat ? '<circle cx="54" cy="0" r="15" fill="#fff" stroke="' + c[1] + '" stroke-width="5"/>' : "")) + lw17(w, tt9(w, w === "him" && !flat ? -10 : 0, 14, 40, K17, 800)) + "</g>"; }
  var HC17 = { him: ["#CFE0FF", "#1D3F8A"], his: ["#FFE08A", "#A86400"], self: ["#CFE0FF", "#1D3F8A"] };
  function smir17(lit) { return '<g transform="translate(446 316) scale(.6)">' + mirror17("sm", { w: 120, h: 150, col: SELF17.himself, lit: lit, "in": '<rect width="120" height="150" fill="#DDF5FF"/>' + refl17("Ben", 120, 150, 1.2, lit ? { arm: "up" } : {}) }) + "</g>"; }
  function ben17() { return '<g transform="translate(300 296)"><g id="hp17"><g id="actr" transform="scale(.96)">' + who17("Ben", {}) + "</g></g></g>" + name17("Ben", 300, 314); }
  function self17(x) { return '<g transform="translate(' + (x || 366) + ' 142)">' + half17("self", HC17.self, 1) + "</g>"; }
  function whole17() { return '<g transform="translate(0 -24)"><g class="cldn16"><rect x="186" y="98" width="230" height="86" rx="20" fill="#CFE0FF" stroke="#1D3F8A" stroke-width="6"/>' + '<g transform="translate(301 0)">' + lw17("himself", tt9("himself", 0, 157, 48, "#1D3F8A", 800)) + "</g></g></g>"; }
  function BUILD(key, en, zh, ok, okzh, no) {
    var ws = ["his", "him"], Q = [202, 410];
    return [key, en, zh, function () { st17(ben17() + '<g id="smr">' + smir17(0) + '</g><g id="slf">' + self17() + "</g>", { its: ws.map(function (w, i) { return itm("w" + i, '<g transform="translate(' + Q[i] + ' 46)">' + half17(w, HC17[w], 0, 1) + "</g>"); }).join("") }); },
      { act9: "car", items: ["w0", "w1"], ans: 1, r: 80, at: [[222 - Q[0], 96], [236 - Q[1], 96]], hint: "Drag one half to <b>self</b>, or tap it <small>把一半拖到 self 旁边，也可以直接点</small>",
        good: function () { SFX.click(); later(function () { hide17(2); setG("slf", whole17()); SFX.chime(); sparkle(300, 140, true); }, 260); return 900; },
        bad: function () { var e = $("w0"); SFX.boing(); e.style.transition = "transform .55s ease-in"; e.style.transform = "translate(-70px,206px) rotate(-14deg)"; setG("actr", who17("Ben", { face: "o" })); return 700; },
        back: function () { setG("actr", who17("Ben", {})); }, onOk: function () { setG("smr", smir17(1)); hp17(); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: [no, null] }];
  }
  /* ---------- all five mirrors at the back. L: the words that shine ---------- */
  var RF17 = { myself: "Mia", yourself: "Mia", himself: "Ben", herself: "Kim", itself: "cat" };
  function five17(L, y, all) { return Object.keys(SELF17).map(function (w, i) { var on = L.indexOf(w) >= 0; return '<g transform="translate(' + (62 + i * 119) + " " + (y || 212) + ') scale(.84)"><g id="rw_' + w + '">' + mirror17("mr_" + w, { col: SELF17[w], lit: on || all, w: 96, h: 124, "in": on ? refl17(RF17[w], 96, 124, 0.95) : "" }) + (on ? pl17(w, 0, -4, 24) : '<rect x="-34" y="-23" width="68" height="38" rx="10" fill="#fff" stroke="' + SELF17[w][1] + '" stroke-width="4"/>' + tt9("?", 0, 6, 29, "#5B6B86", 800)) + "</g></g>"; }).join(""); }
  function hall17(L, h, o) { o = o || {}; show(svg('<g id="wld">' + house17({ g: 200 }) + '</g><g id="mir">' + five17(L, 212, o.all) + '</g><g id="grp">' + (h || "") + "</g>" + mo(o.mx || 200, 322, 0.78) + prof(o.bx || 390, 322, 0.56) + '<g id="its"></g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false); }
  /* ---------- the fun house from the outside, at night ---------- */
  function out17(open) {
    var h = '<rect width="600" height="330" fill="#2B2F78"/>', i; [[30, 40], [80, 92], [52, 160], [548, 36], [520, 104], [572, 168], [108, 24], [496, 22]].forEach(function (p) { h += '<circle class="cblink" cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#FFE45C"/>'; });
    h += '<rect y="284" width="600" height="46" fill="#5B4AA8"/><path d="M0 284 H600" stroke="#2A1F66" stroke-width="4"/>'; for (i = 0; i < 9; i++) h += '<rect x="' + (120 + i * 40) + '" y="100" width="40" height="184" fill="' + (i % 2 ? "#FFE9F1" : "#FF9DBE") + '"/>';
    h += '<rect x="120" y="100" width="360" height="184" fill="none" stroke="#7E1F60" stroke-width="5"/><path d="M104 104 L140 84 H460 L496 104Z" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="5" stroke-linejoin="round"/>' + [[172, 196], [428, 196]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="25" fill="' + (open ? "#FFE45C" : "#33437F") + '" stroke="#7E1F60" stroke-width="5"/><path d="M' + (p[0] - 25) + " " + p[1] + " h50 M" + p[0] + " " + (p[1] - 25) + ' v50" stroke="#7E1F60" stroke-width="4"/>'; }).join("");
    h += '<rect x="246" y="168" width="108" height="116" fill="' + (open ? "#FFF3A6" : "#5B1744") + '" stroke="#4B2C9A" stroke-width="6"/>' + (open ? '<g transform="translate(300 280) scale(.95)">' + who17("Kim", { arm: "up" }) + '</g><path d="M246 168 L214 156 V296 L246 284Z M354 168 L386 156 V296 L354 284Z" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="5" stroke-linejoin="round"/>' : '<rect x="249" y="171" width="50" height="112" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="4"/><rect x="301" y="171" width="50" height="112" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="4"/><circle cx="290" cy="230" r="5" fill="#FFE45C"/><circle cx="310" cy="230" r="5" fill="#FFE45C"/>');
    return h + '<rect x="128" y="42" width="344" height="58" rx="16" fill="#FFD84D" stroke="#8E4A0A" stroke-width="6"/>' + tt9("BOOMERANG FUN HOUSE", 300, 80, 27, "#7E1F60", 800) + '<g transform="translate(300 24) rotate(45)"><g class="' + (open ? "spin7" : "") + '">' + prop17("boom") + "</g></g>";
  }
  // everybody dances in front of the five bright mirrors
  function party17() { show(svg(house17({ g: 200 }) + five17(Object.keys(SELF17), 184) + Object.keys(WHO17).map(function (w, i) { return '<g transform="translate(' + [96, 164, 232, 300, 370, 436, 506][i] + ' 318)"><g class="jump16" style="animation-delay:' + -i * 0.13 + 's"><g transform="scale(.86)">' + who17(w, { arm: "up" }) + "</g></g></g>"; }).join("") + mo(36, 322, 0.68) + prof(565, 322, 0.48) + '<g id="ui"></g><g id="fx"></g>')); board(false); }

  /* ---------- the rest ---------- */
  function REST17(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { hall17(["myself", "yourself"], '<g transform="translate(300 320)"><g id="slp" transform="scale(1.35)">' + cat17({}) + "</g></g>", { mx: 150, bx: 470 }); saveAt(scene + 1); SFX.chime(); var my = run; later(function () { if (my !== run || window.__key !== key) return; add('<g id="zz9">' + tt9("Z", 356, 232, 34, "#4B2C9A", 800) + tt9("z", 384, 204, 26, "#4B2C9A", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); SFX.meow(); return 700; } }];
  }

  // who speaks: t = Bolt, m = Mo, a = Mia
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "a" ? $("mia") : null; }
  /* ---------- the voice says one of the words: it lights up where it stands ---------- */
  var LW17 = /^(i|you|he|she|it|him|her|his|self|myself|yourself|himself|herself|itself)$/;
  function sgs17(c) { var po = document.querySelectorAll(".prow.lit"), row = po[po.length - 1]; return row ? row.querySelectorAll('.tk b[data-c="' + c + '"]') : document.querySelectorAll('#sv [data-sg="' + c + '"]'); }
  function name13(L, n) { var x = L[n] ? L[n][0].toLowerCase().replace(/[^a-z]/g, "") : ""; if (L[n] && /'/.test(L[n][0])) return ""; return LW17.test(x) && sgs17(x).length ? x : ""; }
  function find13(key, c) {
    var r = null; Array.prototype.forEach.call(sgs17(c), function (e) {
      if (e.tagName === "B") { e.classList.add("lmpH13"); r = e; return; }
      var i = e.querySelector(".sgi"), b = i.getBBox(); i.insertAdjacentHTML("afterbegin", '<g class="lamp13 hk14" data-lamp="' + c + '"><rect class="lmp13" x="' + (b.x - 6) + '" y="' + (b.y - 3) + '" width="' + (b.width + 12) + '" height="' + (b.height + 6) + '" rx="13" fill="#FFEB3B" stroke="#E5533D" stroke-width="4"/></g>'); r = e;
    }); return r;
  }
  /* ===================== The Camp by the Lake: shared by the lesson and the games (needs herd.js and mirror.js) =====================
     Reflexive pronouns, more than one: the action comes back to all of them. */
  // word → [light, dark, Chinese]; always the same colour
  var SELF18 = { ourselves: ["#F26B3A", "#9C3310", "我们自己"], yourselves: ["#8C5BD9", "#4E2A94", "你们自己"], themselves: ["#14A0A0", "#0A5A5C", "他们自己"] };
  // the groups: L who, t the words for them, obj, zh
  var GRP18 = {
    girls: { L: ["Kim", "Mia"], t: "the girls", zh: "女孩们" }, boys: { L: ["Ben", "Sam"], t: "the boys", zh: "男孩们" }, kids: { L: ["Kim", "Ben"], t: "Kim and Ben", zh: "Kim 和 Ben" }, parents: { L: ["Mom", "Dad"], t: "Mom and Dad", zh: "妈妈和爸爸" },
    dogs: { L: ["dog", "dog2"], t: "the dogs", zh: "小狗们" }, cats: { L: ["cat", "cat2"], t: "the cats", zh: "小猫们" }, ducks: { L: ["duck", "duck2", "duck3"], t: "the ducks", zh: "小鸭子们" }
  };
  var N18 = "#1E2A4A";
  // a duck; feet at (0, 0), about 78 high. o as in who17 (wet, foam, face "o", flip, glasses)
  function duck18(o, c) {
    o = o || {}; c = c || "#FFD84D"; var k = "#8A5F00";
    return '<path d="M-8 -14 V-3 M9 -14 V-3" stroke="#E0701A" stroke-width="5"/><path d="M-17 0 Q-8 -9 -1 0Z M1 0 Q10 -9 18 0Z" fill="#FF9A3D" stroke="#A84B0A" stroke-width="2.400" stroke-linejoin="round"/><path d="M-30 -34 Q-46 -38 -40 -48 Q-34 -46 -24 -42Z" fill="' + c + '" stroke="' + k + '" stroke-width="3" stroke-linejoin="round"/><ellipse cx="0" cy="-28" rx="30" ry="19" fill="' + c + '" stroke="' + k + '" stroke-width="3"/><path d="M-18 -32 Q-4 -40 8 -30 Q0 -14 -14 -20Z" fill="#FFF0A8" stroke="' + k + '" stroke-width="2.400" stroke-linejoin="round"/>' +
      '<circle cx="14" cy="-57" r="19" fill="' + c + '" stroke="' + k + '" stroke-width="3"/><path d="M11 -75 Q12 -86 21 -84 Q17 -80 18 -75" fill="' + c + '" stroke="' + k + '" stroke-width="2.600" stroke-linejoin="round"/>' + (o.face === "o" ? '<path d="M28 -60 L46 -66 Q48 -58 30 -56Z M29 -54 L44 -46 Q36 -42 28 -48Z" fill="#FF9A3D" stroke="#A84B0A" stroke-width="2.600" stroke-linejoin="round"/>' : '<path d="M29 -62 Q48 -62 50 -53 Q40 -48 28 -50Z" fill="#FF9A3D" stroke="#A84B0A" stroke-width="2.600" stroke-linejoin="round"/><path d="M30 -56 H46" stroke="#A84B0A" stroke-width="2"/>') +
      (o.glasses ? '<path d="M-3 -62 H32" stroke="' + N18 + '" stroke-width="4"/><rect x="2" y="-66" width="13" height="12" rx="4" fill="' + N18 + '"/><rect x="18" y="-66" width="13" height="12" rx="4" fill="' + N18 + '"/>' : '<g class="cblink">' + eye16(9, -60, 4) + eye16(22, -60, 4) + "</g>") +
      (o.foam ? foam17([[4, -76, 9], [16, -80, 11], [28, -74, 8], [-14, -44, 9], [4, -44, 8]]) : "") + (o.wet ? wet17(74) : "");
  }
  // the goose that brings the sandwich back; long neck, about 112 high
  function goose18(o) {
    o = o || {}; var k = "#5B6B86";
    return '<path d="M-10 -20 V-3 M12 -20 V-3" stroke="#E0701A" stroke-width="6"/><path d="M-20 0 Q-10 -10 -2 0Z M4 0 Q13 -10 22 0Z" fill="#FF9A3D" stroke="#A84B0A" stroke-width="2.500"/><path d="M-40 -46 Q-56 -52 -50 -62 Q-38 -58 -28 -52Z" fill="#fff" stroke="' + k + '" stroke-width="3" stroke-linejoin="round"/><ellipse cx="-2" cy="-38" rx="38" ry="24" fill="#fff" stroke="' + k + '" stroke-width="3"/><path d="M-22 -44 Q-4 -54 12 -40 Q2 -20 -18 -28Z" fill="#E3EAF4" stroke="' + k + '" stroke-width="2.500"/>' +
      '<path d="M16 -44 Q38 -60 26 -96 Q44 -112 52 -94 Q50 -52 32 -28 Q20 -24 16 -44Z" fill="#fff" stroke="' + k + '" stroke-width="3" stroke-linejoin="round"/><circle cx="38" cy="-98" r="16" fill="#fff" stroke="' + k + '" stroke-width="3"/><path d="M50 -104 L74 -97 L51 -90Z" fill="#FF9A3D" stroke="#A84B0A" stroke-width="2.600" stroke-linejoin="round"/>' + eye16(40, -101, 4.4) + (o.food ? '<g transform="translate(76 -90) rotate(8) scale(.8)">' + food18() + "</g>" : "");
  }
  function food18() { return '<path d="M-28 6 L0 -22 L28 6Z" fill="#F6C26B" stroke="#9A5B12" stroke-width="3" stroke-linejoin="round"/><path d="M-30 6 Q-20 14 -10 7 Q0 15 10 7 Q20 14 30 6" fill="#6FCB6A" stroke="#2E7D32" stroke-width="3" stroke-linejoin="round"/><path d="M-26 11 H26" stroke="#E5533D" stroke-width="5" stroke-linecap="round"/><path d="M-28 20 L-26 14 H26 L28 20Z" fill="#F6C26B" stroke="#9A5B12" stroke-width="3" stroke-linejoin="round"/>'; }
  // like who17, with more characters: Sam (a boy), dog2, cat2, duck, duck2, duck3, goose
  function who18(w, o) {
    var h; o = o || {}; if (w.indexOf("duck") === 0) h = duck18(o, { duck: "#FFD84D", duck2: "#FFC163", duck3: "#FFE993" }[w]); else if (w === "goose") h = goose18(o); else return w === "Sam" ? who17("Ben", o).split("#241A16").join("#D07A22").split("#2F6FD6").join("#F2B705").split("#33437F").join("#7A5AA8") : w === "dog2" ? who17("dog", o).split(DOGC18).join("#B5713A") : w === "cat2" ? who17("cat", o).split("#F7A23B").join("#AAB4C6").split("#8A4B0C").join("#4A5670").split("#FFE6C2").join("#F1F4F9") : who17(w, o);
    return o.flip ? '<g transform="scale(-1 1)">' + h + "</g>" : h;
  }
  var DOGC18 = "#3A3F55";
  function high18(w) { return w === "Mom" || w === "Dad" ? 122 : w === "goose" ? 114 : w.indexOf("duck") === 0 ? 86 : w.indexOf("cat") === 0 ? 90 : w.indexOf("dog") === 0 ? 84 : 104; }
  // #id moves, #idb hops, #idi holds the drawing
  function put18(id, w, x, y, s, o) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g id="' + id + 'b"><g id="' + id + 'i">' + who18(w, o) + "</g></g></g>"; }
  function setWho18(id, w, o) { var e = document.getElementById(id + "i"); if (e) e.innerHTML = who18(w, o); }
  // several of them side by side around x: ids id0, id1 …
  function team18(id, L, x, y, gap, s, o) { return L.map(function (w, i) { return put18(id + i, w, x + (i - (L.length - 1) / 2) * gap, y, s, o); }).join(""); }
  function tag18(t, x, y, fs) { fs = fs || 20; var wd = t.length * fs * 0.55 + 22; return '<g transform="translate(' + x + " " + y + ')"><rect x="' + -wd / 2 + '" y="' + -fs * 0.72 + '" width="' + wd + '" height="' + fs * 1.44 + '" rx="10" fill="#fff" stroke="' + N18 + '" stroke-width="3"/>' + tt9(t, 0, fs * 0.36, fs, N18, 800) + "</g>"; }
  /* ---------- the camp, 600 × 330: night sky, hills, lake (o.lake: its top y, default 176, 0 = no lake), grass from o.g (default 236) ---------- */
  function camp18(o) {
    o = o || {}; var g = o.g || 236, k = o.lake === 0 ? 0 : (o.lake || 176), h = '<rect width="600" height="330" fill="#2B3A78"/><rect y="90" width="600" height="110" fill="#3D529B"/>', S = [[40, 30], [96, 66], [150, 24], [214, 58], [276, 22], [344, 64], [402, 28], [456, 74], [570, 96], [20, 92], [310, 100], [186, 96]];
    h += S.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 ? 2.4 : 3.6) + '" fill="#FFF3B0"/>'; }).join("") + '<circle cx="540" cy="46" r="26" fill="#FFF0A8" stroke="#E0B93A" stroke-width="3"/><circle cx="532" cy="40" r="5" fill="#EBD37A"/><circle cx="548" cy="54" r="4" fill="#EBD37A"/>';
    h += '<path d="M0 ' + (k || g) + " V140 Q70 96 150 142 Q230 90 330 146 Q430 100 510 140 Q560 118 600 136 V" + (k || g) + 'Z" fill="#26406B"/>' + [[30, 1], [82, 0.8], [560, 1], [508, 0.75]].map(function (p) { var b = (k || g) + 6; return '<g transform="translate(' + p[0] + " " + b + ") scale(" + p[1] + ')"><rect x="-5" y="-20" width="10" height="20" fill="#5A3A1E"/><path d="M-30 -18 L0 -62 L30 -18Z M-24 -44 L0 -84 L24 -44Z" fill="#1F6B4F" stroke="#134534" stroke-width="3" stroke-linejoin="round"/></g>'; }).join("");
    if (k) h += '<rect y="' + k + '" width="600" height="' + (330 - k) + '" fill="#3F7FC4"/><path d="M0 ' + k + ' H600" stroke="#1D3F6E" stroke-width="3"/><g class="wave18" stroke="#8CC4F0" stroke-width="4" stroke-linecap="round" fill="none">' + [[60, 16], [190, 30], [330, 14], [470, 34], [560, 18]].map(function (p) { return '<path d="M' + p[0] + " " + (k + p[1]) + ' h34"/>'; }).join("") + "</g>";
    return h + '<path d="M0 ' + (g + 4) + " Q150 " + (g - 10) + " 300 " + g + " T600 " + (g - 2) + ' V330 H0Z" fill="#5FAE5A" stroke="#2C6B35" stroke-width="3"/><path d="M40 ' + (g + 34) + " l5 -10 l5 10 M210 " + (g + 66) + " l5 -10 l5 10 M400 " + (g + 40) + " l5 -10 l5 10 M560 " + (g + 70) + ' l5 -10 l5 10" stroke="#3B8A3E" stroke-width="3" fill="none" stroke-linejoin="round"/>';
  }
  /* ---------- a lantern on a post; foot at (0, 0), about 150 high. o: word, lit, col ---------- */
  function lamp18(id, o) {
    o = o || {}; var c = o.col || SELF18[o.word] || ["#D9A441", "#8A5A20"], L = o.lit;
    return '<g id="' + id + '"><path d="M0 0 V-62" stroke="#5A3A1E" stroke-width="10" stroke-linecap="round"/>' + (L ? '<circle class="glow18" cx="0" cy="-98" r="52" fill="#FFE98A" stroke="#FFD23D" stroke-width="3"/>' : "") + '<path d="M-14 -134 Q0 -156 14 -134" stroke="' + c[1] + '" stroke-width="5" fill="none"/><path d="M-26 -122 L-18 -136 H18 L26 -122Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="4" stroke-linejoin="round"/><rect x="-22" y="-122" width="44" height="50" fill="' + (L ? "#FFF6C9" : "#6B7894") + '" stroke="' + c[1] + '" stroke-width="4"/>' + (L ? '<path class="fire18" d="M0 -112 Q14 -94 8 -82 Q0 -76 -8 -82 Q-14 -94 0 -112Z" fill="#FF8A1F" stroke="#D9540A" stroke-width="2.600"/>' : '<path d="M0 -78 V-92" stroke="#3A4562" stroke-width="4" stroke-linecap="round"/>') + '<rect x="-28" y="-74" width="56" height="12" rx="5" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="4"/>' + (o.word ? plate18(o.word, 0, -34, o.fs || 20) : o.q ? tag18("?", 0, -34, 22) : "") + "</g>";
  }
  function plate18(t, x, y, fs) { fs = fs || 24; var wd = t.length * fs * 0.56 + 24, c = SELF18[t] || SELF17[t]; return '<g transform="translate(' + x + " " + y + ')"><rect x="' + -wd / 2 + '" y="' + -fs * 0.76 + '" width="' + wd + '" height="' + fs * 1.52 + '" rx="10" fill="#fff" stroke="' + (c ? c[1] : N18) + '" stroke-width="4"/>' + tt9(t, 0, fs * 0.35, fs, N18, 800) + "</g>"; }
  /* ---------- the "monster": three ducks on top of each other under a blanket; foot at (0, 0), about 196 high.
     n 0: a dark shape, two big eyes; 1: orange feet; 2: feet, the blanket's colours and a duck's tail; 3: the blanket is off ---------- */
  function monster18(n) {
    if (n === 3) return gAt(0, 0, 1, duck18({}, "#FFC163")) + gAt(0, -66, 0.95, duck18({}, "#FFD84D")) + gAt(4, -128, 0.86, duck18({}, "#FFE993")) + '<g transform="translate(-74 2)">' + blanket18() + "</g>";
    var c = n >= 2 ? "#E5709B" : "#141B3A", k = n >= 2 ? "#8E2A54" : "#070B1C";
    return (n >= 2 ? '<path d="M-52 -34 Q-74 -38 -66 -54 Q-56 -52 -44 -46Z" fill="#FFC163" stroke="#8A5F00" stroke-width="3" stroke-linejoin="round"/>' : "") + (n >= 1 ? '<path d="M-26 2 Q-14 -12 -4 2Z M4 2 Q16 -12 28 2Z" fill="#FF9A3D" stroke="#A84B0A" stroke-width="3" stroke-linejoin="round"/>' : "") + '<path d="M-56 -8 Q-60 -90 -44 -140 Q-30 -198 4 -198 Q44 -196 50 -140 Q66 -80 58 -8 Q46 -20 34 -8 Q22 -20 10 -8 Q-2 -20 -14 -8 Q-28 -20 -36 -8 Q-46 -18 -56 -8Z" fill="' + c + '" stroke="' + k + '" stroke-width="4" stroke-linejoin="round"/>' + (n >= 2 ? '<g fill="#FFD1E1">' + [[-26, -110], [30, -96], [-34, -52], [14, -56], [40, -36], [-4, -84]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8"/>'; }).join("") + "</g>" : "") +
      '<circle cx="-14" cy="-150" r="17" fill="#FFF6C9" stroke="' + k + '" stroke-width="3"/><circle cx="26" cy="-150" r="17" fill="#FFF6C9" stroke="' + k + '" stroke-width="3"/><circle cx="-9" cy="-147" r="7" fill="#141B3A"/><circle cx="21" cy="-147" r="7" fill="#141B3A"/>';
  }
  function blanket18() { return '<path d="M-44 0 Q-50 -22 -20 -24 Q4 -36 24 -22 Q50 -22 44 0Z" fill="#E5709B" stroke="#8E2A54" stroke-width="4" stroke-linejoin="round"/><g fill="#FFD1E1"><circle cx="-20" cy="-12" r="6"/><circle cx="4" cy="-18" r="6"/><circle cx="24" cy="-9" r="6"/></g>'; }
  function fire18(x, y, s, col) { var c = col || ["#FF8A1F", "#D9540A", "#FFE45C"]; return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-34 0 L30 -12 M34 0 L-30 -12" stroke="#4E2F14" stroke-width="15" stroke-linecap="round"/><path d="M-34 0 L30 -12 M34 0 L-30 -12" stroke="#8A5A30" stroke-width="9" stroke-linecap="round"/><g class="fire18"><path d="M0 -84 Q14 -58 30 -46 Q36 -14 0 -10 Q-36 -14 -28 -44 Q-20 -40 -16 -50 Q-14 -70 0 -84Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="4" stroke-linejoin="round"/><path d="M0 -50 Q16 -30 12 -18 Q0 -10 -12 -18 Q-14 -32 0 -50Z" fill="' + c[2] + '"/></g></g>'; }
  /* ---------- a tent; foot in the middle at (0, 0), w × h (default 170 × 130). o: col [light, dark], in (drawn on the lit cloth, as a shadow when o.shadow), open (the inside in colour), flat (no air), id parts: #idt ---------- */
  function tent18(id, o) {
    o = o || {}; var w = o.w || 170, h = o.h || 130, c = o.col || ["#F5A623", "#9A5B00"];
    if (o.flat) return '<g id="' + id + '"><path d="M' + -w / 2 + " 0 Q" + -w * 0.42 + " -26 " + -w * 0.2 + " -18 Q" + w * 0.04 + " -38 " + w * 0.2 + " -16 Q" + w * 0.44 + " -24 " + w / 2 + ' 0Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="4" stroke-linejoin="round"/><path d="M' + -w * 0.2 + " -18 Q" + -w * 0.1 + " -8 " + -w * 0.16 + " -2 M" + w * 0.2 + " -16 Q" + w * 0.12 + " -8 " + w * 0.2 + ' -3" stroke="' + c[1] + '" stroke-width="3" fill="none"/></g>';
    return '<g id="' + id + '"><path d="M' + -w / 2 + " 0 Q" + -w * 0.5 + " " + -h * 0.96 + " 0 " + -h + " Q" + w * 0.5 + " " + -h * 0.96 + " " + w / 2 + ' 0Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5" stroke-linejoin="round"/><path d="M' + -w * 0.41 + " -4 Q" + -w * 0.41 + " " + -h * 0.84 + " 0 " + -h * 0.88 + " Q" + w * 0.41 + " " + -h * 0.84 + " " + w * 0.41 + ' -4Z" fill="' + (o["in"] ? "#FFF0B8" : c[1]) + '" stroke="' + c[1] + '" stroke-width="3"/><g id="' + id + 't"' + (o.shadow ? ' class="shad18"' : "") + ">" + (o["in"] || "") + "</g></g>";
  }
  function table18(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-46 -28 L-56 0 M46 -28 L56 0" stroke="#7A4A1C" stroke-width="8" stroke-linecap="round"/><rect x="-66" y="-42" width="132" height="16" rx="6" fill="#D9A066" stroke="#7A4A1C" stroke-width="4"/></g>'; }
  function stone18(t, w) { w = w || t.length * 13 + 40; return '<ellipse cx="0" cy="4" rx="' + w / 2 + '" ry="25" fill="#6E7F9A"/><ellipse cx="0" cy="0" rx="' + w / 2 + '" ry="24" fill="#D5DEEA" stroke="#4A5670" stroke-width="4"/>' + tt9(t, 0, 8, 23, N18, 800); }
  /* ===================== The camp by the lake, the lesson: stage, tasks and lights (people, lanterns and the shape come from cp/camp.js) ===================== */
  var TINT18 = { ourselves: "#FFC9A0", yourselves: "#DCC9FA", themselves: "#B5EBEA" }, SELVES18 = { self: ["#FFE08A", "#A86400"], selves: ["#DCE6F5", "#33437F"], our: ["#FFC9A0", "#9C3310"], them: ["#B5EBEA", "#0A5A5C"] };
  function dk17(w) { return SELF18[w] ? SELF18[w][1] : SELF17[w] ? SELF17[w][1] : /^selves$|^self$/.test(w) ? "#33437F" : K17; }
  function tint18(w) { return TINT18[w] || TINT17[w] || (SELVES18[w] || ["#fff"])[0]; }
  function pet18(w) { return /^(dog|cat|duck)/.test(w); }
  function drk18(t, x, y, fs) { fs = fs || 27; var wd = w14(t, fs) + fs; return '<g transform="translate(' + x + " " + y + ')">' + lw17(t, '<rect x="' + -wd / 2 + '" y="' + -fs * 0.78 + '" width="' + wd + '" height="' + fs * 1.56 + '" rx="' + fs * 0.4 + '" fill="#fff" stroke="' + dk17(t) + '" stroke-width="4"/>' + tt9(t, 0, fs * 0.35, fs, dk17(t), 800)) + "</g>"; }
  /* ---------- a sentence at the top (two lines: t is a list); o.tail: x of the one who says it ---------- */
  function strip18(t, o) {
    o = o || {}; if (typeof t !== "string") return t.map(function (x, i) { return '<g transform="translate(0 ' + i * 56 + ') ">' + strip18(x, { fs: 28, h: 50 }) + "</g>"; }).join("");
    var fs = o.fs || 33, W = t.split(" "), g = fs * 0.36, H = o.h || 61, key = function (w) { return w.toLowerCase().replace(/[^a-z]/g, ""); }, sf = function (k) { return SELF17[k] || SELF18[k]; }, L, n;
    for (;;) { L = W.map(function (w) { return w14(w, fs) * (sf(key(w)) ? 1.05 : 1); }); n = L.reduce(function (a, b) { return a + b; }, 0) + g * (W.length - 1); if (n < 520) break; fs *= 0.96; g = fs * 0.36; }
    var cx = o.tail ? Math.min(568 - n / 2, Math.max(n / 2 + 34, o.tail + n / 2 - 14)) : 300, x = cx - n / 2, ty = o.len || 98, h = "";
    W.forEach(function (w, i) { var k = key(w); h += '<g transform="translate(' + (x + L[i] / 2) + ' 0)">' + lw17(w, tt9(w, 0, 9 + H / 2 + fs * 0.35, fs, sf(k) ? dk17(k) : k === "them" ? "#C2400E" : K17, sf(k) ? 800 : 700)) + "</g>"; x += L[i] + g; });
    return '<g class="pop">' + (o.tail ? '<path d="M' + (o.tail - 13) + " 66 L" + o.tail + " " + ty + " L" + (o.tail + 15) + ' 66Z" fill="#fff" stroke="' + K17 + '" stroke-width="4" stroke-linejoin="round"/>' : "") + '<rect x="' + (cx - n / 2 - 24) + '" y="9" width="' + (n + 48) + '" height="' + H + '" rx="20" fill="#fff" stroke="' + K17 + '" stroke-width="4"/>' + (o.tail ? '<path d="M' + (o.tail - 11) + ' 64 h24 v6 h-24Z" fill="#fff"/>' : "") + h + "</g>";
  }
  function top18(t, o) { setG("ui", strip18(t, o)); }
  // we -> ourselves, with the Chinese
  function pair18(a, b) { var c = SELF18[b]; return '<g class="pop"><rect x="42" y="7" width="516" height="72" rx="20" fill="' + tint18(b) + '" stroke="' + c[1] + '" stroke-width="5"/>' + pl17(a, 102, 43, 32, c[1]) + '<path d="M156 43 H188 M176 31 L190 43 L176 55" stroke="' + c[1] + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + drk18(b, 312, 43, 34) + tt9(c[2], 488, 52, 26, "#1E2A4A", 800) + "</g>"; }
  /* ---------- everybody washes or dries only himself: an own sponge, an own towel ---------- */
  function act18(w, v, done) {
    var p = pet18(w), o = {}, q = "", a = "", b = w === "Mom" || w === "Dad" ? 1.12 : 1, H = /^cat/.test(w) ? [34, -58] : /^duck/.test(w) ? [2, -34] : p ? [6, -50] : [31 * b, -92 * b];
    function pr(k, s, r) { return '<g transform="translate(' + H[0] + " " + H[1] + ") scale(" + s + ") rotate(" + (r || 0) + ')"><g class="rub17">' + prop17(k) + "</g></g>"; }
    if (v === "wash") { o = { foam: 1, arm: done ? "up" : "wave" }; if (!done) q = pr("sponge", 0.68); }
    else if (v === "dry") { o = { wet: !done, arm: done ? "up" : "wave" }; if (!done) q = pr("towel", 0.76, 8); }
    else if (v === "shake") { o = { wet: !done }; if (!done) { a = "shiv17"; q = '<g class="spr17">' + [[-50, -66], [-56, -34], [60, -78], [64, -38], [4, -92], [-26, -86]].map(function (z) { return drop17(z[0], z[1], 1.2); }).join("") + "</g>"; } }
    else if (v === "wet") o = { wet: 1 }; else if (v === "wetO") o = { wet: 1, face: "o" }; else if (v === "foamO") o = { foam: 1, face: "o" }; else if (v === "o") o = { face: "o" }; else if (v === "up") o = { arm: "up" };
    return '<g class="' + a + '">' + who18(w, o) + q + "</g>";
  }
  // the group on the stage: who, where. #q0, #q1 ... : put18 ids
  var G18 = { L: [], X: [], s: 1.3, y: 300 };
  function xs18(n, cx, gap) { var o = [], i; for (i = 0; i < n; i++) o.push(cx + (i - (n - 1) / 2) * gap); return o; }
  function grp18(L, o) {
    o = o || {}; var n = L.length, s = o.s || (n > 2 ? 1.1 : 1.28), X = o.X || xs18(n, o.cx || 205, o.gap || (n > 2 ? 96 : 128)), y = o.y || 298; G18 = { L: L, X: X, s: s, y: y };
    return L.map(function (w, i) { return '<g id="q' + i + '" class="mv" style="transform:translate(' + X[i] + "px," + y + "px) scale(" + s + ')"><g id="q' + i + 'b"><g id="q' + i + 'i">' + act18(w, o.v) + "</g></g></g>" + (o.tag || o.tag === 0 ? "" : tag18(w, X[i], y + 17)); }).join("") + (o.tag ? tag18(o.tag, (X[0] + X[n - 1]) / 2, y + 17) : "");
  }
  function setA(i, v, done) { setG("q" + i + "i", act18(G18.L[i], v, done)); }
  function hopA(i, on) { cls("q" + i + "b", "hopr", on !== false); }
  function each18(A, f) { (A || G18.L.map(function (_, i) { return i; })).forEach(f); }
  /* ---------- the arrow that comes back, one for everybody ---------- */
  function loop18(x, y, s) { y = y || 298; s = s || 1; var d = "M36 -56 C74 -56 70 -146 0 -146 C-66 -146 -72 -76 -46 -62"; return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g class="lp17"><path pathLength="1" d="' + d + '" stroke="#8E4A0A" stroke-width="15" fill="none" stroke-linecap="round"/><path pathLength="1" d="' + d + '" stroke="#FFB931" stroke-width="8" fill="none" stroke-linecap="round"/></g><path class="hd17" d="M-60 -76 L-26 -54 L-64 -42Z" fill="#FFB931" stroke="#8E4A0A" stroke-width="4" stroke-linejoin="round"/></g>'; }
  // (behind the animals, so that their faces can be seen)
  function back18(A, s) { var h = "", p = 0; each18(A, function (i) { p = pet18(G18.L[i]); h += loop18(G18.X[i] + (p ? 6 : 0), G18.y, s || 1); }); setG(p ? "bak" : "act", h); if (p) setG("act", ""); SFX.whoosh(); }
  /* ---------- sounds of the night ---------- */
  SFX.hic = function () { bz(330, 0, 0.09, "sawtooth", 0.1); bz(700, 0.08, 0.07, "triangle", 0.2); };
  SFX.quack = function () { var c = ac(); if (!c) return; [0, 0.2].forEach(function (d) { var t = c.currentTime + d, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(330, t); o.frequency.exponentialRampToValueAtTime(190, t + 0.14); f.type = "bandpass"; f.frequency.value = 1200; f.Q.value = 2.4; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.008, 0.75, 0.13); o.start(t); o.stop(t + 0.18); }); };
  /* ---------- the lantern on the stage ---------- o: word, lit, q (a "?"), col, x, y, s */
  function lan18(o) {
    var x = o.x || 440, y = o.y || 318, s = o.s || 1.28; if (o.word && !o.col) o.col = SELF18[o.word] || SELF17[o.word]; var w = o.word; o.word = "";
    var h = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g class="' + (o.sh ? "shiv17" : "") + '">' + lamp18("lmp", o) + "</g></g>" + (w ? drk18(w, x, y - 34 * s, o.fs || 27) : "<g>" + tag18("?", x, y - 34 * s, 29) + "</g>"); o.word = w; return h;
  }
  function setL(o) { setG("lan", lan18(o)); }
  function smoke18(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="puf18" fill="#5B6B86" stroke="#1E2A4A" stroke-width="4"><circle cx="-26" cy="4" r="22"/><circle cx="26" cy="6" r="21"/><circle cx="0" cy="-14" r="28"/></g></g>'; }
  /* ---------- the horn; the middle at (0, 0) ---------- */
  function horn18() { return '<path d="M-26 6 L-20 32 H-8 L-8 8Z" fill="#8A97AD" stroke="#1E2A4A" stroke-width="4" stroke-linejoin="round"/><path d="M-38 -9 L24 -32 V32 L-38 10Z" fill="#E5533D" stroke="#8E2415" stroke-width="5" stroke-linejoin="round"/><ellipse cx="26" cy="0" rx="12" ry="35" fill="#FFF1B8" stroke="#8E2415" stroke-width="5"/><rect x="-48" y="-13" width="13" height="26" rx="5" fill="#8A97AD" stroke="#1E2A4A" stroke-width="4"/>'; }
  function spot18(cx, w) { return '<path d="M' + (cx - 16) + " 84 L" + (cx - w) + " 300 H" + (cx + w) + " L" + (cx + 16) + ' 84Z" fill="#FFE98A"/><ellipse cx="' + cx + '" cy="300" rx="' + w + '" ry="17" fill="#FFF6C9" stroke="#E0B93A" stroke-width="3"/>'; }
  function spotA(A) { var X = A.map(function (i) { return G18.X[i]; }), a = Math.min.apply(null, X), b = Math.max.apply(null, X); setG("spt", spot18((a + b) / 2, (b - a) / 2 + 54)); }
  /* ---------- the stage ---------- o.big: Bolt stands near on the left with the horn */
  function st18(h, o) {
    o = o || {}; LM.sc = null;
    show(svg('<g id="wld">' + camp18({ g: 250, lake: 184 }) + '</g><g id="spt"></g><g id="bak"></g><g id="lan">' + (o.lan ? lan18(o.lan) : "") + '</g><g id="grp">' + h + "</g>" + (o.mo === 0 ? "" : mo(o.big ? 568 : 40, 322, o.big ? 0.5 : 0.56)) + (o.bolt === 0 ? "" : o.big ? prof(56, 318, 0.72) : prof(566, 322, 0.44)) + '<g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  function hornIt(id) { return itm(id || "hrn", '<g transform="translate(' + HORN18[0] + " " + HORN18[1] + ')">' + horn18() + "</g>"); }
  var HORN18 = [134, 226];
  /* ---------- the bank of the lake: everybody looks into the water ---------- L: who stands there, R: who is seen in the water */
  function water18(R, X) { return R.map(function (w, i) { return '<g transform="translate(' + X[i] + ' 208) scale(0.98 -0.98)"><g class="ref18"><g class="wat18">' + who18(w, {}) + "</g></g></g>"; }).join("") + '<g class="wave18" stroke="#BDE2FA" stroke-width="5" stroke-linecap="round" fill="none"><path d="M86 246 h44 M176 268 h38 M250 250 h40 M120 300 h36 M226 306 h44"/></g>'; }
  function lake18(L, o) {
    o = o || {}; var X = o.X || xs18(L.length, 190, 128), b = camp18({ g: 192, lake: 170 }); LM.sc = null;
    show(svg('<g id="wld">' + b + '<path d="M0 206 Q150 196 300 206 T600 202 V330 H0Z" fill="#3F7FC4" stroke="#1D3F6E" stroke-width="4"/><path d="M352 330 Q366 282 452 276 Q560 268 600 280 V330Z" fill="#5FAE5A" stroke="#2C6B35" stroke-width="3"/></g><g id="rf">' + water18(o.R || L, X) + '</g><g id="lan">' + (o.lan ? lan18(o.lan) : "") + '</g><g id="grp">' + grp18(L, { X: X, y: 200, s: 0.98, tag: 0 }) + "</g>" + L.map(function (w, i) { return tag18(w, X[i] + 54, 192, 19); }).join("") + mo(42, 206, 0.5) + prof(566, 206, 0.44) + '<g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  /* ---------- the three lanterns and the shape by the lake ---------- o: n lanterns lit, mon (which shape, null = none), pot, all (lit without words), h more */
  var ORD18 = ["ourselves", "themselves", "yourselves"];
  function dark18() { var h = monster18(0); return h.slice(0, h.indexOf('<circle cx="-14" cy="-150"')); }
  function row18(n, all) { return ORD18.map(function (w, i) { var on = i < n, x = 70 + i * 132; return '<g transform="translate(' + x + ' 238) scale(.94)">' + lamp18("lw" + i, { lit: on || all, col: SELF18[w] }) + "</g>" + (all ? "" : on ? drk18(w, x, 206, 21) : tag18("?", x, 206, 24)); }).join(""); }
  function shape18(m, x, y, s) { return '<g transform="translate(' + (x || 486) + " " + (y || 284) + ") scale(" + (s || 0.9) + ')"><g id="shp"><g class="wad18"><g id="shpi">' + (m === "d" ? dark18() : monster18(m)) + "</g></g></g></g>"; }
  function pot18(x, y, s) { return prof(x, y - 24 * s, s).replace('<g class="pop">', '<g class="dip18">') + '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><path d="M-64 -62 H64 Q66 0 36 0 H-36 Q-66 0 -64 -62Z" fill="#5B6B86" stroke="#1E2A4A" stroke-width="6" stroke-linejoin="round"/><rect x="-74" y="-74" width="148" height="18" rx="9" fill="#8A97AD" stroke="#1E2A4A" stroke-width="6"/><path d="M-66 -44 Q-92 -44 -84 -22 M66 -44 Q92 -44 84 -22" stroke="#1E2A4A" stroke-width="8" fill="none" stroke-linecap="round"/></g>'; }
  function yard18(o) {
    o = o || {}; var bx = o.bx || 268; show(svg('<g id="wld">' + camp18({ g: 232, lake: 172 }) + '</g><g id="lan">' + row18(o.n || 0, o.all) + '</g><g id="mon">' + (o.mon == null ? "" : shape18(o.mon)) + '</g><g id="grp">' + (o.h || "") + "</g>" + mo(o.mx || 136, 324, o.ms || 0.8) + '<g id="blt">' + (o.pot ? pot18(bx, 326, 0.52) : prof(bx, 324, 0.56)) + '</g><g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  function hic18() { var e = $("shp"); if (!e) return; SFX.hic(); e.setAttribute("class", "hopr"); later(function () { if ($("shp")) $("shp").setAttribute("class", ""); }, 480); }
  function torch18(on) { return '<g transform="rotate(-24)">' + (on ? '<path d="M44 -24 L236 -92 V84 L44 24Z" fill="#FFF0A0"/>' : "") + '<rect x="-46" y="-15" width="62" height="30" rx="9" fill="#E5533D" stroke="#8E2415" stroke-width="5"/><path d="M14 -15 L44 -28 V28 L14 15Z" fill="#8A97AD" stroke="#1E2A4A" stroke-width="5" stroke-linejoin="round"/><ellipse cx="45" cy="0" rx="8" ry="27" fill="' + (on ? "#FFF6C9" : "#5B6B86") + '" stroke="#1E2A4A" stroke-width="4"/><circle cx="-14" cy="0" r="6" fill="#FFD84D"/></g>'; }

  /* ---------- an example: everybody does it to himself; the lantern shows the word ---------- */
  var SN18 = { wash: "splash", dry: "whir", shake: "whir", see: "pop" };
  function EX18(key, en, zh, L, v, word, o) {
    o = o || {}; return [key, en, zh, function () {
      if (v === "see") lake18(L, { lan: { word: word, x: 470, y: 326, s: 1.12, fs: 26 } }); else st18(grp18(L, { v: v, tag: o.tag }), { lan: { word: word } });
      top18(o.t || plain(en), { tail: o.say ? G18.X[0] : 0, len: v === "see" ? 82 : 116 }); SFX[SN18[v]]();
      atW(key, word, function () { if (v === "see") { each18(null, function (i) { hopA(i); }); SFX.whoosh(); } else back18(); });
      later(function () { each18(null, function (i) { if (v !== "see") setA(i, v, 1); else hopA(i, false); }); SFX.chime(); }, DUR[key] + 150); H9(key, 1500);
    }];
  }
  function PAIR18(key, a, b, en, zh, L, v, o) { o = o || {}; return [key, en, zh, function () { st18(grp18(L, { v: v, tag: o.tag }), { lan: { word: b } }); if (v) each18(null, function (i) { setA(i, v, 1); }); setG("ui", pair18(a, b)); SFX.ding(); H9(key, 900); }]; }
  /* ---------- the choices: big word plates ---------- */
  function bx18(i, n) { return [n === 2 ? [180, 402][i] : [104, 300, 496][i], 45]; }
  function btn18(id, w, i, n) { var b = bx18(i, n), hw = n === 2 ? 103 : 94; return itm(id, '<g transform="translate(' + b[0] + " " + b[1] + ')"><rect x="' + -hw + '" y="-35" width="' + hw * 2 + '" height="70" rx="19" fill="' + tint18(w) + '" stroke="' + (SELVES18[w] ? SELVES18[w][1] : dk17(w)) + '" stroke-width="5"/>' + tt9(w, 0, 12, n === 2 ? 36 : 33, "#1E2A4A", 800) + "</g>"); }
  /* ---------- put the right word where it belongs ----------
     d = { L, v, s (the finished sentence), at: "lamp" | "horn" | "lake" | "sign", T: who it is about (default everybody), tag, say }, b[i]: what happens after wrong word i:
     "spit" the lantern spits water, "one" only the first one gets it, "all" everybody gets it, or a list of people in the water */
  function WORD18(key, en, zh, d, ws, ans, ok, okzh, nos, b) {
    var n = ws.length, at = d.at || "lamp", big = at === "horn", P = big ? HORN18 : at === "lake" ? [470, 262] : at === "sign" ? [300, 122] : [440, 262], st0 = d.v === "dry" || d.v === "shake" ? "wet" : "";
    function lan() { return at === "lake" ? { x: 470, y: 326, s: 1.12, fs: 26 } : {}; }
    function lamp(w, lit, sh) { if (big || at === "sign") return; var o = lan(); o.word = w; o.lit = lit; o.sh = sh; setL(o); }
    function T() { return d.T || d.L.map(function (_, i) { return i; }); }
    function reset() { each18(null, function (i) { setA(i, st0); hopA(i, false); }); lamp("", 0); setG("act", ""); setG("bak", ""); if (at === "lake") setG("rf", water18([], [])); if (at === "sign") setG("lan", sign18("?")); }
    function get(i) { if (at === "lake" || at === "sign") hopA(i); else if (d.v === "wash") setA(i, "foamO"); else setA(i, "up"); }
    return [key, en, zh, function () {
      var its = ws.map(function (w, i) { return btn18("w" + i, w, i, n); }).join("");
      if (at === "lake") lake18(d.L, { R: [], X: d.X, its: its, lan: lan() }); else st18(grp18(d.L, { v: st0, tag: d.tag, cx: big ? 372 : at === "sign" ? 300 : 0, gap: big && d.L.length === 3 ? 102 : 0 }), { big: big, its: its, lan: big || at === "sign" ? 0 : lan() });
      if (big) { spotA(T()); $("grp").insertAdjacentHTML("beforeend", '<g id="hrn"><g><g transform="translate(' + HORN18[0] + " " + HORN18[1] + ')">' + horn18() + "</g></g></g>"); } if (at === "sign") setG("lan", sign18("?")); SFX[SN18[d.v] || "pop"]();
    },
      { act9: "car", items: ws.map(function (w, i) { return "w" + i; }), ans: ans, r: 120, at: ws.map(function (w, i) { var p = bx18(i, n); return [P[0] - p[0], P[1] - p[1]]; }),
        hint: big ? "Drag the right word into the horn, or tap it <small>把正确的单词拖进喇叭，也可以直接点</small>" : at === "sign" ? "Drag the right word to the sign, or tap it <small>把正确的单词拖到牌子上，也可以直接点</small>" : "Drag the right word to the lantern, or tap it <small>把正确的单词拖到灯笼上，也可以直接点</small>",
        good: function (i) { hide17(n); SFX.chime(); if (big) { cls("hrn", "shk9"); SFX.honk(); } else if (at === "sign") setG("lan", sign18(ws[i])); else { lamp(ws[i], 1); sparkle(P[0], 190, true); } if (at === "lake") setG("rf", water18(d.L, G18.X)); else if (at !== "sign") back18(T(), big && d.L.length === 3 ? 0.9 : 1); return 650; },
        bad: function (i) {
          var m = b[i]; $("w" + i).style.visibility = "hidden"; if (big) { SFX.honk(); cls("hrn", "shk9"); } if (at === "sign") setG("lan", '<g class="fal18">' + sign18(ws[i]) + "</g>"); else lamp(ws[i], 0, 1);
          later(function () {
            if (typeof m !== "string") { setG("rf", water18(m, m.length === d.L.length ? G18.X : m.map(function (_, k) { return G18.X[0] + k * 128; }))); each18(null, function (k) { setA(k, "o"); }); SFX.boing(); return; }
            if (m === "spit") { SFX.splash(); each18(T(), function (k) { setA(k, "wetO"); }); setG("act", T().map(function (k) { return splash17(G18.X[k], G18.y - 76); }).join("") + (big ? "" : smoke18(P[0], P[1] - 72))); }
            if (m === "one") { SFX[d.v === "wash" ? "splash" : "pop"](); each18(T(), function (k) { if (k !== T()[0]) setA(k, st0 ? "wetO" : "o"); }); get(T()[0]); hopA(T()[0]); }
            if (m === "all") { SFX.splash(); each18(null, get); }
          }, 420); later(function () { setG("act", ""); each18(null, function (k) { hopA(k, false); }); }, 1700); return 1000;
        },
        back: function (i) { if (big) cls("hrn", "shk9", false); $("w" + i).style.visibility = ""; reset(); },
        onOk: function () { if (d.s) top18(d.s, { tail: big ? 78 : d.say ? G18.X[0] : 0, len: big ? 176 : at === "lake" ? 82 : 116 }); each18(T(), function (k) { if (at !== "lake" && at !== "sign") setA(k, d.v, 1); hopA(k); }); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- the sign on two posts: self or selves ---------- */
  function sign18(w) { return '<path d="M176 146 V286 M424 146 V286" stroke="#5A3A1E" stroke-width="11" stroke-linecap="round"/><rect x="156" y="92" width="288" height="62" rx="15" fill="' + (w === "?" ? "#fff" : tint18(w)) + '" stroke="#5A3A1E" stroke-width="6"/>' + (w === "?" ? tt9("?", 300, 139, 44, "#5B6B86", 800) : '<g class="cldn16">' + (w === "selves" ? '<g transform="translate(300 0)">' + lw17("selves", '<rect x="-86" y="101" width="172" height="44" fill="' + tint18(w) + '"/>' + tt9("sel<tspan fill=\"#B3261E\">ves</tspan>", 0, 139, 44, "#1E2A4A", 800)) + "</g>" : '<g transform="translate(300 0)">' + lw17("self", '<rect x="-66" y="101" width="132" height="44" fill="' + tint18(w) + '"/>' + tt9("self", 0, 139, 44, "#1E2A4A", 800)) + "</g>") + "</g>"); }
  /* ---------- who gets it? Tap a group. o: sent, G: [[names, tag, x], ...], d: the group that does it, ans, dry, st: [state of group 0, of group 1] ---------- */
  function grps18(G, st, it) {
    var L = [], X = [], k = 0, h = ""; G.forEach(function (g) { L = L.concat(g[0]); X = X.concat(xs18(g[0].length, g[2], 104)); });
    G.forEach(function (g, i) { var n = "", X2 = xs18(g[0].length, g[2], 104); g[0].forEach(function (w, j) { n += '<g id="q' + k + '" class="mv" style="transform:translate(' + X2[j] + 'px,298px) scale(1.16)"><g id="q' + k + 'b"><g id="q' + k + 'i">' + act18(w, st[i]) + "</g></g></g>"; k++; }); n += tag18(g[1], g[2], 315, 21); h += it ? itm("p" + i, '<g><rect x="' + (g[2] - 112) + '" y="150" width="224" height="180" fill="#fff" fill-opacity="0"/>' + n + "</g>") : n; });
    G18 = { L: L, X: X, s: 1.16, y: 298 }; return h;
  }
  function idx18(G, i) { var a = 0, k; for (k = 0; k < i; k++) a += G[k][0].length; return G[i][0].map(function (_, j) { return a + j; }); }
  // everybody in group d throws; it lands on group t (d === t: it comes back to each one)
  function toss18(G, d, t, k, cb) {
    var D = idx18(G, d), T = idx18(G, t), dir = G[d][2] < 300 ? 1 : -1, ms = d === t ? 1500 : 950; setG("act", D.map(function (i, j) { return fly18("fl" + j, k, G18.X[i] + 26, 214); }).join(""));
    D.forEach(function (i, j) { var A = [G18.X[i] + 26, 214], e = T[j], B = [G18.X[e], 226]; throw17("fl" + j, d === t ? [A, [A[0] + dir * 70, 96], [A[0] + dir * 140, 150], [A[0] + dir * 90, 250], B] : [A, [(A[0] + B[0]) / 2, 60], B], ms, null); });
    later(function () { if (d === t) back18(T); else setG("act", ""); if (k === "towel") SFX.pop(); else { SFX.splash(); setG("fx", T.map(function (i) { return splash17(G18.X[i], 236); }).join("")); later(function () { setG("fx", ""); }, 600); } T.forEach(function (i) { hopA(i); }); cb(T); }, ms); return ms + 300;
  }
  function fly18(id, k, x, y) { return '<g id="' + id + '" style="transform:translate(' + x + "px," + y + 'px)"><g transform="scale(1.05)">' + prop17(k) + "</g></g>"; }
  function PICK18(key, en, zh, o, ok, okzh, nos) {
    var G = o.G, k = o.dry ? "towel" : "boom", st = o.st || (o.dry ? ["wet", "wet"] : ["", ""]);
    function reset() { G.forEach(function (g, i) { idx18(G, i).forEach(function (q) { setA(q, st[i]); hopA(q, false); }); }); setG("bak", ""); setG("act", '<g class="wig9"><g>' + idx18(G, o.d).map(function (i, j) { return fly18("fl" + j, k, G18.X[i] + 26, 214); }).join("") + "</g></g>"); }
    function hit(i) { return function (T) { T.forEach(function (q) { setA(q, o.dry ? "up" : i === o.ans ? "wash" : "foamO", 1); }); }; }
    return [key, en, zh, function () { st18("", { its: grps18(G, st, true), mo: 0, bolt: 0 }); top18(o.sent, {}); reset(); },
      { act9: "car", tp: true, items: G.map(function (g, i) { return "p" + i; }), ans: o.ans, hint: "Tap the right group <small>点出正确的那一组</small>", good: function (i) { return toss18(G, o.d, i, k, hit(i)); }, bad: function (i) { return toss18(G, o.d, i, k, hit(i)); }, back: reset, onOk: function () { sparkle(G[o.ans][2], 180, true); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- two halves click together: our + selves ---------- */
  function half18(w, r) { var c = SELVES18[w], hw = r ? 84 : 66; return '<rect x="' + -hw + '" y="-38" width="' + hw * 2 + '" height="76" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/>' + (r ? '<circle cx="' + (-hw - 5) + '" cy="0" r="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/><rect x="' + (-hw + 3) + '" y="-11" width="9" height="22" fill="' + c[0] + '"/>' : "") + lw17(w, tt9(w, 0, 14, 40, K17, 800)); }
  function whole18(w) { return '<g class="cldn16"><rect x="180" y="96" width="260" height="78" rx="20" fill="' + tint18(w) + '" stroke="' + dk17(w) + '" stroke-width="6"/><g transform="translate(310 0)">' + lw17(w, tt9(w, 0, 151, 45, dk17(w), 800)) + "</g></g>"; }
  function BUILD18(key, en, zh, s, ok, okzh, no) {
    var ws = ["them", "our"], Q = [180, 402], slf = '<g transform="translate(360 135)">' + half18("selves", 1) + "</g>";
    return [key, en, zh, function () { st18(grp18(["Kim", "Mia"], { v: "wet", cx: 300, gap: 150, s: 1.02 }) + '<g id="slf">' + slf + "</g>", { its: ws.map(function (w, i) { return itm("w" + i, '<g transform="translate(' + Q[i] + ' 45)">' + half18(w) + "</g>"); }).join("") }); },
      { act9: "car", items: ["w0", "w1"], ans: 1, r: 85, at: [[205 - Q[0], 90], [205 - Q[1], 90]], hint: "Drag one half to <b>selves</b>, or tap it <small>把一半拖到 selves 旁边，也可以直接点</small>",
        good: function () { SFX.click(); later(function () { hide17(2); setG("slf", whole18("ourselves")); SFX.chime(); sparkle(310, 135, true); }, 260); return 1250; },
        bad: function () { SFX.click(); later(function () { $("w0").style.visibility = "hidden"; setG("slf", '<g class="shk9">' + whole18("themselves") + "</g>"); each18(null, function (i) { setA(i, "wetO"); }); SFX.buzz(); }, 260); return 900; },
        back: function () { $("w0").style.visibility = ""; setG("slf", slf); each18(null, function (i) { setA(i, "wet"); }); }, onOk: function () { top18(s, { tail: G18.X[0], len: 150 }); setG("slf", '<g transform="translate(0 6)"></g>'); each18(null, function (i) { setA(i, "dry", 1); hopA(i); }); back18(); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: [no, null] }];
  }
  /* ---------- the end: the tower of ducks, the party ---------- */
  function tower18() { return ["duck2", "duck", "duck3"].map(function (w, i) { return '<g transform="translate(' + [0, 0, 4][i] + " " + [0, -66, -128][i] + ") scale(" + [1, 0.95, 0.86][i] + ')"><g id="tw' + i + '">' + who18(w, {}) + "</g></g>"; }).join(""); }
  function end18(h, o) { o = o || {}; show(svg('<g id="wld">' + camp18({ g: 232, lake: 172 }) + '</g><g id="lan">' + row18(3) + '</g><g id="grp">' + (h || "") + "</g>" + mo(136, 324, 0.8) + prof(268, 324, 0.5) + '<g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false); }
  function party18() {
    function P(w, x, y, s, i) { return '<g transform="translate(' + x + " " + y + ')"><g class="jump16" style="animation-delay:' + -i * 0.13 + 's"><g transform="scale(' + s + ')">' + who18(w, { arm: "up" }) + "</g></g></g>"; }
    var A = ["Mom", "Kim", "Ben", "Mia", "Sam", "Dad"], B = ["dog", "cat", "cat2", "dog2"], D = ["duck", "duck2", "duck3"];
    show(svg(camp18({ g: 196, lake: 150 }) + [70, 300, 530].map(function (x, i) { return '<g transform="translate(' + x + ' 156) scale(.8)">' + lamp18("pl" + i, { lit: 1, col: SELF18[ORD18[i]] }) + "</g>"; }).join("") + A.map(function (w, i) { return P(w, [48, 134, 212, 388, 466, 552][i], 240, 0.86, i); }).join("") + fire18(300, 262, 1.25) + B.map(function (w, i) { return P(w, [116, 190, 408, 484][i], 288, 0.66, i + 6); }).join("") + D.map(function (w, i) { return P(w, [236, 300, 364][i], 326, 0.7, i + 10); }).join("") + mo(44, 324, 0.72) + prof(556, 324, 0.46) + '<g id="ui"></g><g id="fx"></g>')); board(false);
  }
  /* ---------- the picture on the start screen: it does not tell who is under the blanket ---------- */
  function hero18() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="92 0 500 330">' + camp18({ g: 240, lake: 176 }) + '<g transform="translate(362 268) scale(1.02)">' + lamp18("hl", { q: 1, col: SELF18.themselves }) + "</g>" + shape18(0, 498, 312, 1.1) + pot18(188, 320, 0.84) + fire18(294, 318, 0.62) + "</svg></svg>"; }

  /* ---------- the rest: shake like a wet dog ---------- */
  function REST18(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { st18(grp18(["dog"], { v: "wet", s: 1.9, cx: 300, tag: 0 }), {}); saveAt(scene + 1); SFX.chime(); atW(key, "shake", function () { setA(0, "shake"); SFX.whir(); }); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { setA(0, "", 1); SFX.bark(); return 700; } }];
  }
  // who speaks: t = Bolt, m = Mo, a = Kim (always the first one on the stage)
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "a" ? $("q0b") : null; }
  LW17 = /^(we|they|you|them|our|self|selves|ourselves|yourself|yourselves|themselves|himself|herself)$/;
  /* ===================== The Frozen Circus: shared by the lesson and the games (needs herd.js, mirror.js and camp.js) =====================
     A complete sentence has two parts: who or what + what they do (or what they are like).
     Only "who": the performer is frozen. Only "what they do": the performer cannot be seen (a hat and two gloves do the trick). */
  var K19 = "#1E2A4A", P19 = { who: ["#F26B3A", "#9C3310", "#FFE7DA"], what: ["#14A0A0", "#0A5A5C", "#DDF5F3"] };
  var B19 = { lion: ["#F8B84A", "#8A4B0C", "#FFE3AE"], monkey: ["#A9714B", "#53301A", "#F3D2B0"], bear: ["#8B5E3C", "#43280F", "#E3C29B"], seal: ["#7D97BA", "#33476A", "#DCE6F2"], eleph: ["#A9BBD6", "#4A5B78", "#DCE5F2"], dog: ["#FFF4E2", "#4A3426", "#FFFFFF"], dog2: ["#D9A066", "#5A3410", "#FFF0DC"] };
  function s19(c, w) { return ' stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  // the red top hat: brim in the middle at (0, 0)
  function hat19(x, y, s, c) { c = c || ["#E5533D", "#8E2415"]; return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-15 0 L-18 -28 Q0 -34 18 -28 L15 0Z" fill="' + c[0] + '"' + s19(c[1]) + '/><path d="M-16 -9 H16 L15.500 -1 H-15.500Z" fill="#FFD84D"' + s19(c[1], 2) + '/><ellipse rx="27" ry="5.500" fill="' + c[0] + '"' + s19(c[1]) + "/></g>"; }
  // an arm from the shoulder; a: degrees (0 hangs down, 180 up); cl moves it
  function arm19(x, y, a, c, k, cl, end) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')"><g class="' + (cl || "") + '"><path d="M0 0 V27" stroke="' + k + '" stroke-width="15" stroke-linecap="round"/><path d="M0 0 V27" stroke="' + c + '" stroke-width="9.500" stroke-linecap="round"/>' + (end || "") + "</g></g>"; }
  function face19(o, y, k, mz) {
    var e = o.face === "sleep" ? '<path d="M-14 ' + y + " q5 5 10 0 M4 " + y + ' q5 5 10 0" fill="none"' + s19(K19, 3) + "/>" : '<g class="cblink">' + eye16(-9, y, 4) + eye16(9, y, 4) + "</g>";
    var my = y + 13, m = o.face === "o" ? '<ellipse cx="0" cy="' + (my + 4) + '" rx="6" ry="7" fill="#8E2415"' + s19(K19, 2.400) + "/>" : o.face === "sleep" ? '<path d="M-4 ' + (my + 3) + ' h8"' + s19(K19, 2.800) + "/>" : '<path d="M-9 ' + (my - 1) + " Q0 " + (my + 14) + " 9 " + (my - 1) + 'Z" fill="#8E2415"' + s19(K19, 2.400) + "/>";
    return (mz || "") + e + m;
  }
  // arms: o.arm "up", "wave", "out", "drum", "bar" (both hands hold a bar), or down; o.no: no arms
  function arms19(o, x, y, c, k) {
    var a = o.arm, L = a === "up" || a === "bar" ? 168 : a === "out" || a === "drum" ? 74 : 16, R = a === "up" || a === "wave" || a === "bar" ? -168 : a === "out" || a === "drum" ? -74 : -16, st = a === "drum" ? '<path d="M0 27 L0 52" stroke="#8A5A20" stroke-width="5" stroke-linecap="round"/><circle cy="54" r="5" fill="#FFF3DD" stroke="#8A5A20" stroke-width="2.500"/>' : "";
    if (a === "drum") { L = 34; R = -34; }
    return arm19(-x, y, L, c, k, a === "drum" ? "stk19" : a === "up" ? "wvv19" : "", st) + arm19(x, y, R, c, k, a === "drum" ? "stk19 b" : a === "up" || a === "wave" ? "wvv19 b" : "", st);
  }
  /* ---------- a performer, looking at us; feet at (0, 0), about 108 high ---------- */
  function perf19(w, o) {
    o = o || {}; var h;
    if (w === "bird" || w === "bird2") return '<g transform="translate(0 -40)">' + bird16({ v: w === "bird2" ? 1 : 0 }) + "</g>";
    if (o.hid) return hat19(0, -92, 1) + glov19(o);
    if (w === "Kim" || w === "Ben" || w === "Mia") return who17(w, o);
    if (w === "clown") {
      h = arms19(o, 17, -58, "#FFD84D", "#A8620A") + '<path d="M-14 -36 L-17 -5 H-3 L0 -26 L3 -5 H17 L14 -36Z" fill="#8C5BD9"' + s19("#4E2A94") + '/><path d="M-26 0 Q-26 -11 -12 -10 Q-3 -9 -3 0Z M26 0 Q26 -11 12 -10 Q3 -9 3 0Z" fill="#E5533D"' + s19("#8E2415") + '/><path d="M-19 -62 Q0 -72 19 -62 L21 -30 Q0 -22 -21 -30Z" fill="#FFD84D"' + s19("#A8620A") + '/><circle cy="-52" r="4" fill="#E5533D"/><circle cy="-39" r="4" fill="#2F6FD6"/><g fill="#F2558A"' + s19("#A81F52") + '><circle cx="-22" cy="-84" r="11"/><circle cx="-20" cy="-96" r="10"/><circle cx="22" cy="-84" r="11"/><circle cx="20" cy="-96" r="10"/></g><circle cy="-83" r="21" fill="#FFF3E6"' + s19(K19) + "/>" + face19(o, -87, K19) + '<circle cy="-80" r="6" fill="#E5533D"' + s19("#8E2415", 2.400) + '/><path d="M0 -122 L-11 -101 H11Z" fill="#2F6FD6"' + s19("#1D3F8A") + '/><circle cy="-123" r="5" fill="#FFD84D"' + s19("#A8620A", 2) + "/>";
      return h + (o.pie ? pieF19() : "");
    }
    var c = B19[w], C = c[0], K = c[1], L = c[2], st = s19(K), hd = -80;
    // tail, legs, body
    h = (w === "lion" ? '<path class="tl16" d="M16 -16 Q44 -14 40 -40" fill="none"' + s19(K, 9) + '/><path class="tl16" d="M16 -16 Q44 -14 40 -40" fill="none"' + s19(C, 4) + '/><circle cx="40" cy="-42" r="7" fill="#C8641B"' + s19(K, 2.500) + "/>" : w === "monkey" ? '<path class="tl16" d="M16 -14 Q48 -12 42 -36 Q36 -48 28 -38" fill="none"' + s19(K, 9) + '/><path class="tl16" d="M16 -14 Q48 -12 42 -36 Q36 -48 28 -38" fill="none"' + s19(C, 4) + "/>" : w.indexOf("dog") === 0 ? '<path class="tl16" d="M18 -18 Q38 -20 40 -38" fill="none"' + s19(K, 11) + '/><path class="tl16" d="M18 -18 Q38 -20 40 -38" fill="none"' + s19(C, 5) + "/>" : "");
    if (w === "seal") h += '<path d="M-4 -8 Q-30 -12 -34 2 Q-16 4 -2 -1 Q14 4 34 2 Q30 -12 4 -8Z" fill="' + C + '"' + st + "/>" + arms19(o, 19, -50, C, K) + '<path d="M-15 -66 Q-30 -30 -17 -6 Q0 2 17 -6 Q30 -30 15 -66Z" fill="' + C + '"' + st + '/><path d="M-9 -58 Q-18 -30 -9 -9 Q0 -5 9 -9 Q18 -30 9 -58Z" fill="' + L + '"/>';
    else h += arms19(o, 19, -54, C, K) + '<rect x="-18" y="-22" width="15" height="21" rx="7" fill="' + C + '"' + st + '/><rect x="3" y="-22" width="15" height="21" rx="7" fill="' + C + '"' + st + '/><path d="M-22 -3 Q-20 -10 -10 -9 Q-2 -8 -2 0 H-22Z M22 -3 Q20 -10 10 -9 Q2 -8 2 0 H22Z" fill="' + (w === "bear" ? K : C) + '"' + st + '/><path d="M-17 -64 Q-28 -38 -20 -14 Q0 -8 20 -14 Q28 -38 17 -64Z" fill="' + C + '"' + st + '/><path d="M-10 -56 Q-16 -36 -10 -18 Q0 -14 10 -18 Q16 -36 10 -56Z" fill="' + L + '"/>';
    // head
    if (w === "lion") h += '<g fill="#C8641B"' + s19(K) + ">" + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var a = i * 36 * Math.PI / 180; return '<circle cx="' + (Math.sin(a) * 23).toFixed(1) + '" cy="' + (hd - Math.cos(a) * 22).toFixed(1) + '" r="10.500"/>'; }).join("") + '</g><circle cy="' + hd + '" r="24" fill="#C8641B"/><circle cy="' + hd + '" r="20" fill="' + C + '"' + st + "/>";
    else if (w === "monkey") h += '<circle cx="-22" cy="-82" r="9" fill="' + L + '"' + st + '/><circle cx="22" cy="-82" r="9" fill="' + L + '"' + st + '/><circle cy="' + hd + '" r="22" fill="' + C + '"' + st + '/><path d="M0 -92 Q18 -100 18 -80 Q18 -60 0 -60 Q-18 -60 -18 -80 Q-18 -100 0 -92Z" fill="' + L + '"/>';
    else if (w === "bear") h += '<circle cx="-17" cy="-98" r="9" fill="' + C + '"' + st + '/><circle cx="17" cy="-98" r="9" fill="' + C + '"' + st + '/><circle cy="' + hd + '" r="23" fill="' + C + '"' + st + "/>";
    else if (w === "seal") h += '<circle cy="' + hd + '" r="21" fill="' + C + '"' + st + "/>";
    else if (w === "eleph") h += '<path d="M-14 -96 Q-46 -108 -46 -80 Q-44 -56 -14 -66Z M14 -96 Q46 -108 46 -80 Q44 -56 14 -66Z" fill="#8FA4C4"' + st + '/><path d="M-19 -91 Q-38 -97 -38 -80 Q-36 -66 -18 -71Z M19 -91 Q38 -97 38 -80 Q36 -66 18 -71Z" fill="#FFC7D6"/><circle cy="' + hd + '" r="22" fill="' + C + '"' + st + "/>";
    else h += '<circle cy="' + hd + '" r="21" fill="' + C + '"' + st + '/><path d="M-16 -95 Q-34 -92 -30 -66 Q-20 -64 -17 -80Z M16 -95 Q34 -92 30 -66 Q20 -64 17 -80Z" fill="' + (w === "dog" ? "#4A3426" : "#A8703C") + '"' + st + "/>";
    var ns = '<path d="M-6 -80 Q0 -84 6 -80 Q4 -73 0 -73 Q-4 -73 -6 -80Z" fill="' + K19 + '"/>';
    if (w === "eleph") h += face19({ face: o.face === "sleep" ? "sleep" : o.face }, -86, K).replace(/<path d="M-9 [^>]*Z"[^>]*>|<ellipse cx="0"[^>]*>/, "") + trunk19(o, C, K);
    else h += face19(o, -86, K, w === "monkey" ? "" : '<ellipse cx="0" cy="-73" rx="13" ry="9" fill="' + L + '"/>').replace('<path d="M-9 -74', ns + '<path d="M-9 -74') + (o.face ? ns : "") + (w === "seal" ? '<path d="M-12 -74 L-25 -77 M-12 -71 L-25 -69 M12 -74 L25 -77 M12 -71 L25 -69"' + s19(K, 2.400) + "/>" : "");
    return h + (o.pie ? pieF19() : "");
  }
  function trunk19(o, C, K) {
    var d = o.trunk === "up" ? "M0 -76 Q2 -58 18 -60 Q36 -62 34 -88" : o.trunk === "out" ? "M0 -76 Q6 -62 26 -66 Q44 -70 58 -66" : "M0 -76 Q-2 -56 6 -48 Q14 -42 22 -50";
    return '<path class="' + (o.trunk ? "" : "trk19") + '" d="' + d + '" fill="none"' + s19(K, 17) + '/><path class="' + (o.trunk ? "" : "trk19") + '" d="' + d + '" fill="none"' + s19(C, 11) + "/>";
  }
  // two white gloves where the hands would be
  function glov19(o) {
    var a = o.arm, P = a === "up" || a === "bar" ? [[-25, -94], [25, -94]] : a === "wave" ? [[-28, -32], [25, -94]] : a === "out" ? [[-48, -52], [48, -52]] : a === "drum" ? [[-34, -32], [34, -32]] : [[-28, -30], [28, -30]];
    return P.map(function (p, i) { return '<g transform="translate(' + p[0] + " " + p[1] + ')"><g class="' + (a === "drum" ? "stk19" + (i ? " b" : "") : "") + '">' + (a === "drum" ? '<path d="M0 0 L' + (i ? -8 : 8) + ' 22" stroke="#8A5A20" stroke-width="5" stroke-linecap="round"/>' : "") + '<path d="M-7 4 Q-10 -8 -3 -9 Q0 -13 4 -9 Q10 -9 8 4 Q0 9 -7 4Z" fill="#fff"' + s19(K19, 2.600) + "/></g></g>"; }).join("");
  }
  /* ---------- props; the middle or the foot at (0, 0) ---------- */
  function pie19() { return '<path d="M-24 0 H24 L18 12 H-18Z" fill="#D9A066"' + s19("#7A4A1C") + '/><path d="M-24 0 Q-26 -12 -13 -11 Q-8 -20 2 -15 Q12 -20 16 -10 Q27 -10 24 0Z" fill="#fff"' + s19("#7E93B8") + '/><circle cy="-17" r="5.500" fill="#E5533D"' + s19("#8E2415", 2) + "/>"; }
  function pieF19() { return '<path d="M-20 -88 Q-24 -104 -8 -104 Q4 -110 14 -102 Q26 -98 21 -86 Q28 -72 14 -68 Q10 -56 2 -62 Q-8 -54 -13 -66 Q-28 -72 -20 -88Z" fill="#fff"' + s19("#7E93B8") + '/>' + eye16(-8, -88, 4) + eye16(8, -88, 4) + '<path d="M-7 -75 Q0 -66 7 -75" fill="none"' + s19("#E5533D", 3.400) + "/>"; }
  function ball19(r) { r = r || 20; return '<circle r="' + r + '" fill="#2F6FD6"' + s19("#1D3F8A") + '/><path d="M0 ' + -r + " Q" + r * 0.75 + " 0 0 " + r + " Q" + -r * 0.75 + " 0 0 " + -r + 'Z" fill="#FFD84D"' + s19("#1D3F8A", 2.500) + '/><circle cy="' + -r * 0.78 + '" r="' + r * 0.2 + '" fill="#E5533D"/>'; }
  function box19(w, h) { w = w || 74; h = h || 34; return '<path d="M' + -w / 2 + " 0 L" + -w * 0.4 + " " + -h + " H" + w * 0.4 + " L" + w / 2 + ' 0Z" fill="#E5533D"' + s19("#8E2415") + '/><path d="M' + -w * 0.16 + " 0 L" + -w * 0.13 + " " + -h + " H" + w * 0.13 + " L" + w * 0.16 + ' 0Z" fill="#FFD84D"/><ellipse cy="' + -h + '" rx="' + w * 0.42 + '" ry="7" fill="#FFF3DD"' + s19("#8E2415") + "/>"; }
  function drum19() { return '<path d="M-34 -30 V-4 Q0 12 34 -4 V-30Z" fill="#2F6FD6"' + s19("#1D3F8A") + '/><path d="M-33 -26 L-20 2 L-7 -22 L7 5 L20 -22 L33 -4" fill="none"' + s19("#FFD84D", 3.500) + '/><ellipse cy="-30" rx="34" ry="9" fill="#FFF3DD"' + s19("#1D3F8A") + "/>"; }
  // a bike that rolls to the right; the seat at (-8, -48), the wheels stand on y = 0
  function bike19() { function wh(x) { return '<g transform="translate(' + x + ' -19)"><g class="whl19"><circle r="18" fill="#fff"' + s19(K19, 5) + '/><path d="M-16 0 H16 M0 -16 V16"' + s19("#7E93B8", 2.500) + "/></g></g>"; } return wh(-32) + wh(34) + '<path d="M-32 -19 L-8 -44 L22 -44 L34 -19 M-8 -44 L4 -19 L22 -44 M-32 -19 H4 M22 -44 L20 -60 L36 -62" fill="none"' + s19("#E5533D", 6) + '/><path d="M-22 -48 H4"' + s19(K19, 8) + "/>"; }
  function bikeF19() { return '<path d="M20 -60 L36 -62"' + s19(K19, 8) + '/><circle cx="4" cy="-19" r="7" fill="#FFD84D"' + s19(K19) + "/>"; }
  function note19(x, y, c, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g class="nte19"><ellipse cx="-4" cy="8" rx="7" ry="5" fill="' + c + '"/><path d="M2 8 V-14 L14 -10 V-4" fill="none"' + s19(c, 4) + "/></g></g>"; }
  function mic19() { return '<path d="M0 0 V-62"' + s19(K19, 5) + '/><path d="M-13 0 H13"' + s19(K19, 6) + '/><circle cy="-68" r="9" fill="#AAB4C6"' + s19(K19) + "/>"; }
  function zz19(x, y) { return '<g class="nte19">' + tt9("Z", x, y, 20, "#1D3F8A", 800) + tt9("z", x + 17, y - 17, 17, "#1D3F8A", 800) + tt9("z", x + 30, y - 31, 13, "#1D3F8A", 800) + "</g>"; }
  function soup19(hot) { return '<path d="M-44 -34 H44 Q42 0 14 0 H-14 Q-42 0 -44 -34Z" fill="' + (hot === 0 ? "#C9D3E0" : "#2F6FD6") + '"' + s19(hot === 0 ? "#5B6B86" : "#1D3F8A") + '/><ellipse cy="-34" rx="44" ry="11" fill="' + (hot === 0 ? "#AAB4C6" : "#F5A623") + '"' + s19(hot === 0 ? "#5B6B86" : "#1D3F8A") + "/>" + (hot ? '<g class="stm19" fill="none"' + s19("#fff", 6) + '><path d="M-18 -52 q-8 -10 0 -19 t0 -19"/><path d="M4 -54 q-8 -10 0 -19 t0 -19"/><path d="M26 -52 q-8 -10 0 -19 t0 -19"/></g>' : ""); }
  function pool19(w) { w = w || 130; return '<path d="M' + -w / 2 + " -26 V-6 Q0 14 " + w / 2 + ' -6 V-26Z" fill="#F2558A"' + s19("#A81F52") + '/><ellipse cy="-26" rx="' + w / 2 + '" ry="12" fill="#6DC1F5"' + s19("#1D6FB0") + '/><path d="M' + -w * 0.3 + " -27 q8 -5 16 0 t16 0 M" + w * 0.08 + ' -24 q8 -5 16 0 t16 0" fill="none"' + s19("#fff", 3) + "/>"; }
  function cake19() { return '<path d="M-58 -34 V-2 Q0 14 58 -2 V-34Z" fill="#FFC9DA"' + s19("#A81F52") + '/><path d="M-36 -62 V-36 Q0 -24 36 -36 V-62Z" fill="#FFF3DD"' + s19("#A81F52") + '/><ellipse cy="-62" rx="36" ry="9" fill="#fff"' + s19("#A81F52") + '/><path d="M-58 -34 Q-48 -18 -38 -28 Q-28 -14 -18 -24 Q-8 -10 4 -23 Q16 -10 26 -25 Q38 -16 58 -34" fill="#fff"' + s19("#A81F52") + "/>" + [-18, 0, 18].map(function (x) { return '<path d="M' + x + ' -64 v-14"' + s19("#2F6FD6", 5) + '/><path class="fire18" d="M' + x + " -92 q7 8 0 13 q-7 -5 0 -13Z\" fill=\"#FFD84D\"" + s19("#D9540A", 2) + "/>"; }).join(""); }
  function balo19(n) { var C = [["#E5533D", "#8E2415"], ["#FFD84D", "#A8620A"], ["#5CC48A", "#1F7A4B"], ["#4FA3F0", "#1D4F8F"], ["#F2558A", "#A81F52"]]; return [[-34, -70], [0, -92], [34, -72], [-18, -44], [20, -44]].slice(0, n || 5).map(function (p, i) { return '<path d="M' + p[0] + " " + (p[1] + 20) + ' Q0 -10 0 0" fill="none"' + s19("#5B6B86", 2.500) + '/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="18" ry="22" fill="' + C[i][0] + '"' + s19(C[i][1]) + "/>"; }).join(""); }
  // clues
  function foot19(x, y, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + (r || 0) + ')"><ellipse rx="19" ry="21" fill="#7A5A3A"/><circle cx="-12" cy="-21" r="5.500" fill="#7A5A3A"/><circle cy="-26" r="5.500" fill="#7A5A3A"/><circle cx="12" cy="-21" r="5.500" fill="#7A5A3A"/></g>'; }
  function peanut19(x, y, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + (r || 0) + ')"><path d="M-20 0 Q-22 -12 -10 -11 Q0 -6 10 -11 Q22 -12 20 0 Q22 12 10 11 Q0 6 -10 11 Q-22 12 -20 0Z" fill="#E3B877"' + s19("#7A4A1C") + '/><path d="M-13 -4 v7 M-6 -4 v8 M7 -4 v8 M14 -4 v7"' + s19("#A8733A", 2.400) + "/></g>"; }
  function glass19() { return '<path d="M15 15 L38 38"' + s19("#5A3410", 12) + '/><path d="M15 15 L38 38"' + s19("#B5713A", 7) + '/><circle r="23" fill="#DFF5FF"' + s19(K19, 6) + '/><path d="M-12 -4 Q-9 -13 1 -14" fill="none"' + s19("#fff", 5) + "/>"; }
  /* ---------- one act: v says what they do. o.hid: only a hat and gloves; o.ice: frozen (no trick); o.stop: nothing moves ---------- */
  function act19(w, v, o) {
    o = o || {}; var q = { hid: o.hid, face: o.face }, h, m = function (c, x) { return '<g class="' + (o.stop ? "" : c) + '">' + x + "</g>"; };
    function P(a, f) { q.arm = a; if (f && !q.face) q.face = f; return perf19(w, q); }
    if (o.ice) return ice19(w, v === "pie" ? { pie0: 1 } : {});
    if (v === "jump") h = gAt(0, 0, 1, box19(66, 26)) + m("jmp19", gAt(0, -34, 0.9, P("up")));
    else if (v === "hop") h = m("jmp19", P("up"));
    else if (v === "pie") h = o.done ? gAt(0, 0, 1, perf19(w, { hid: o.hid, arm: "out", pie: !o.hid })) + (o.hid ? gAt(0, -72, 1, pie19()) : "") : P("out", "o") + m("pie19", gAt(34, -66, 1, pie19()));
    else if (v === "ball") h = P("wave") + gAt(25, -118, 1, m("spn19", ball19(17)));
    else if (v === "bike") h = m("rde19", bike19() + gAt(-8, -34, 0.86, P("out")) + bikeF19());
    else if (v === "drum") h = P("drum") + gAt(0, 6, 1, drum19());
    else if (v === "dance") h = note19(-50, -92, "#E5533D") + note19(48, -98, "#2F6FD6") + m("dnc19", P("up"));
    else if (v === "sleep") h = m("slp19", P("", "sleep")) + zz19(30, -98);
    else if (v === "sing") h = m("sng19", P("out", "o")) + gAt(34, 2, 1, mic19()) + note19(-46, -96, "#8C5BD9") + note19(56, -96, "#E5533D");
    else if (v === "swim") h = m("sng19", gAt(0, 8, 0.94, P("up"))) + gAt(0, 12, 1, pool19(120));
    else if (v === "wave") h = P("wave"); else if (v === "clap") h = P("up"); else if (v === "fly") h = m("fly19", gAt(0, -60, 1, perf19(w, q)));
    else h = P(o.arm || "");
    return h;
  }
  // a frozen performer: pale and blue, on an ice block, snow on the head, icicles
  function ice19(w, o) {
    o = o || {}; return '<path d="M-44 0 L-38 -112 Q-20 -124 4 -118 Q30 -124 40 -110 L46 0 Q0 8 -44 0Z" fill="#BFE6FA"' + s19("#3E8FC4") + '/><path d="M-32 -96 L-22 -104 M-33 -78 L-16 -98 M30 -20 L38 -30 M22 -10 L38 -46"' + s19("#fff", 4) + '/><g class="cold19"><g transform="translate(0 -4) scale(.92)">' + perf19(w, { arm: o.arm || "", face: "o", trunk: o.trunk }) + (o.pie0 ? gAt(30, -58, 0.9, pie19()) : "") + "</g></g>" + '<path d="M-41 -108 Q-34 -124 -16 -122 Q4 -130 20 -122 Q40 -124 43 -106 Q36 -100 32 -108 L26 -92 L20 -108 Q12 -102 6 -109 L-2 -96 L-8 -109 Q-18 -102 -22 -109 L-28 -90 L-34 -107Z" fill="#fff"' + s19("#3E8FC4", 2.600) + "/>";
  }
  // #id moves, #idb hops, #idi holds the drawing
  function pose19(id, x, y, s, h) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g id="' + id + 'b"><g id="' + id + 'i">' + h + "</g></g></g>"; }
  function setPose19(id, h) { var e = document.getElementById(id + "i"); if (e) e.innerHTML = h; }
  /* ---------- inside the big tent, 600 × 330; o.y: where the ring starts (default 236); o.up: high up, only cloth, poles and lights ---------- */
  function circus19(o) {
    o = o || {}; var y = o.up ? 330 : (o.y || 236), h = '<rect width="600" height="330" fill="#FFE9B8"/>', i;
    for (i = 0; i < 7; i++) h += '<path d="M300 -170 L' + (i * 100 - 50) + " 330 H" + (i * 100) + 'Z" fill="#F0705A"/>';
    h += '<path d="M0 0 H600 V34 Q575 58 550 34 Q525 58 500 34 Q475 58 450 34 Q425 58 400 34 Q375 58 350 34 Q325 58 300 34 Q275 58 250 34 Q225 58 200 34 Q175 58 150 34 Q125 58 100 34 Q75 58 50 34 Q25 58 0 34Z" fill="#C83A2A"' + s19("#8E2415") + "/>";
    for (i = 0; i < 12; i++) h += '<circle class="blb19' + (i % 2 ? " b" : "") + '" cx="' + (25 + i * 50) + '" cy="50" r="6" fill="#FFF3B0" stroke="#A8620A" stroke-width="2.500"/>';
    if (o.up) return h;
    h += '<rect y="' + (y - 34) + '" width="600" height="38" fill="#3F4C8C"/>'; for (i = 0; i < 20; i++) h += '<circle cx="' + (14 + i * 30) + '" cy="' + (y - 32 + (i % 2) * 5) + '" r="9" fill="' + ["#5A69B0", "#4C5AA0", "#6A79C0"][i % 3] + '"/>';
    return h + '<rect y="' + y + '" width="600" height="' + (330 - y) + '" fill="#F2D49B"/><path d="M0 ' + (y - 4) + " H600 V" + (y + 14) + ' H0Z" fill="#E5533D"' + s19("#8E2415") + '/><g fill="#FFD84D">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<circle cx="' + (30 + n * 60) + '" cy="' + (y + 5) + '" r="5"/>'; }).join("") + '</g><ellipse cx="300" cy="' + (y + 58) + '" rx="270" ry="32" fill="#F9E3B4"/>';
  }
  // the curtain: two halves #id0, #id1 (open19 pulls them away); x: middle, y: top, w × h
  function curt19(id, x, y, w, h) {
    function half(d) { var u = w / 2, p = '<path d="M0 0 H' + d * u + " V" + (h - 6); for (var i = 3; i >= 0; i--) p += " Q" + d * u * (i + 0.5) / 4 + " " + (h + 10) + " " + d * u * i / 4 + " " + (h - 6); return p + 'Z" fill="#C2325A"' + s19("#7A1638", 4) + "/>" + [1, 2, 3].map(function (i) { return '<path d="M' + d * u * i / 4 + " 6 Q" + d * (u * i / 4 + 5) + " " + h / 2 + " " + d * u * i / 4 + " " + (h - 10) + '"' + s19("#8E1F44", 4) + ' fill="none"/>'; }).join("") + '<path d="M' + d * 5 + " 0 V" + (h - 8) + '"' + s19("#FFD84D", 6) + "/>"; }
    return '<g transform="translate(' + x + " " + y + ')" style="--u:' + w / 2 + 'px"><g id="' + id + '0" class="cur19">' + half(-1) + '</g><g id="' + id + '1" class="cur19 r">' + half(1) + '</g><path d="M' + (-w / 2 - 14) + " -4 H" + (w / 2 + 14) + '"' + s19("#7A4A1C", 12) + '/><circle cx="' + (-w / 2 - 16) + '" cy="-4" r="9" fill="#FFD84D"' + s19("#7A4A1C") + '/><circle cx="' + (w / 2 + 16) + '" cy="-4" r="9" fill="#FFD84D"' + s19("#7A4A1C") + "/></g>";
  }
  function open19(id, on) { [0, 1].forEach(function (i) { var e = document.getElementById(id + i); if (e) e.classList.toggle("on", on !== false); }); }
  // the two halves of a sentence, joined like a puzzle; the middle of the pair at (x, y). a or b empty: a gap with a red ? (o.plain: no colours, so the look is no hint)
  function wid19(t, fs) { return t.length * fs * 0.54 + 30; }
  function half19(id, t, x, y, fs, k, side) {
    var w = Math.max(wid19(t, fs), 74), h = fs * 1.7, c = P19[k] || ["#8C5BC9", "#5A2A9E", "#fff"], X = -w / 2;
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + (side === "r" ? '<path d="M' + (X + 12) + " " + -h / 2 + " H" + (w / 2 - 12) + " Q" + w / 2 + " " + -h / 2 + " " + w / 2 + " " + (-h / 2 + 12) + " V" + (h / 2 - 12) + " Q" + w / 2 + " " + h / 2 + " " + (w / 2 - 12) + " " + h / 2 + " H" + X + " V8 A9 9 0 0 0 " + X + " -8 V" + -h / 2 + 'Z"' : side === "l" ? '<path d="M' + (X + 12) + " " + -h / 2 + " H" + w / 2 + " V-8 A9 9 0 0 1 " + w / 2 + " 8 V" + h / 2 + " H" + (X + 12) + " Q" + X + " " + h / 2 + " " + X + " " + (h / 2 - 12) + " V" + (-h / 2 + 12) + " Q" + X + " " + -h / 2 + " " + (X + 12) + " " + -h / 2 + 'Z"' : '<rect x="' + X + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="13"') + ' fill="' + c[2] + '"' + s19(c[1], 4) + "/>" + tt9(t, side === "l" ? 2 : 3, fs * 0.35, fs, t === "?" ? "#D6321E" : K19, 700) + "</g></g>";
  }
  function pair19(a, b, x, y, o) {
    o = o || {}; var fs = o.fs || 30, wa = Math.max(wid19(a || "?", fs), 74), wb = Math.max(wid19(b || "?", fs), 74), mx = o.w || 560; if (wa + wb > mx) { fs *= mx / (wa + wb); wa = Math.max(wid19(a || "?", fs), 74); wb = Math.max(wid19(b || "?", fs), 74); }
    var g = o.gap || 0, L = x - (wa + wb + g) / 2; return half19((o.id || "pr") + "a", a || "?", L + wa / 2, y, fs, o.plain ? "" : "who", "l") + half19((o.id || "pr") + "b", b || "?", L + wa + g + wb / 2, y, fs, o.plain ? "" : "what", "r");
  }
  // sneeze: a big wind to the left (d -1) or right
  function sneez19(x, y, d, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + d * (s || 1) + " " + (s || 1) + ')"><g class="snz19" fill="none"' + s19("#fff", 9) + '><path d="M0 -12 Q50 -30 100 -16 T190 -26"/><path d="M4 4 Q60 -8 120 6 T220 0"/><path d="M0 20 Q50 34 100 22 T180 34"/></g><g class="snz19" fill="none"' + s19("#6DB9EA", 3.500) + '><path d="M0 -12 Q50 -30 100 -16 T190 -26"/><path d="M4 4 Q60 -8 120 6 T220 0"/><path d="M0 20 Q50 34 100 22 T180 34"/></g></g>'; }
  /* ===================== The Frozen Circus, the lesson: stage, sentence pieces and tasks (performers and props come from fc/circus.js) ===================== */
  function gAt(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + h + "</g>"; }
  LW17 = /^$/; // here whole halves light up, not single words
  function wid19(t, fs) { return w14(t, fs) + (t === "?" ? 34 : 30); }
  function kill19(h) { return h.replace(/ id="[^"]*"/g, ""); }
  // Bolt the ringmaster and Mo the detective
  function boltL19(x, y, s) { return prof(x, y, s).replace(/<\/g><\/g>$/, hat19(0, -148, 1.75) + "</g></g>"); }
  function moL19(x, y, s) { return mo(x, y, s).replace(/<\/g><\/g><\/g>$/, '<g transform="translate(-48 -48) scale(.68)">' + glass19() + "</g></g></g></g>"); }
  /* ---------- a sentence: two pieces that fit; the piece that is missing is white with a red ? ---------- a, b: words or "?"; o.na, o.nb: this piece has no colour (yet) */
  var SW19 = 560;
  function geo19(a, b, o) { var fs = o.fs || 31, wa, wb, g = o.gap || 0; for (;;) { wa = Math.max(wid19(a, fs), 74); wb = Math.max(wid19(b, fs), 74); if (wa + wb + g <= (o.w || SW19)) break; fs *= 0.97; } var L = (o.x || 300) - (wa + wb + g) / 2; return { fs: fs, a: L + wa / 2, b: L + wa + g + wb / 2, wa: wa, wb: wb }; }
  function sen19(a, b, o) { o = o || {}; var g = geo19(a, b, o), y = o.y || 35, id = o.id || "pr"; return half19(id + "a", a, g.a, y, g.fs, a === "?" || o.na ? "" : "who", "l") + half19(id + "b", b, g.b, y, g.fs, b === "?" || o.nb ? "" : "what", "r"); }
  function top19(a, b, o) { setG("ui", sen19(a, b, o)); }
  /* ---------- the voice says a half: this half lights up ---------- m: { element id: words } ; plus: the voice starts later */
  function light19(key, m, plus) {
    var W = (WB[key] || []).map(function (x) { return [x[0].toLowerCase().replace(/[^a-z]/g, ""), x[1]]; });
    Object.keys(m).forEach(function (id) {
      var P = m[id].toLowerCase().replace(/[^a-z ]/g, "").split(" "), i, j;
      for (i = 0; i + P.length <= W.length; i++) { for (j = 0; j < P.length && W[i + j][0] === P[j]; j++); if (j < P.length) continue; glow19(id, W[i][1] + (plus || 0) + 60, (W[i + j] ? W[i + j][1] : DUR[key] + 250) + (plus || 0)); }
    });
  }
  function glow19(id, t0, t1) { later(function () { cls(id, "glo19"); }, t0); later(function () { cls(id, "glo19", false); }, t1); }
  /* ---------- the stage ---------- h: who is there; o.bg, o.its, o.ui, o.mo / o.bolt 0: not here */
  var STEP19 = 0;
  function ring19(h, o) {
    o = o || {}; STEP19++; LM.sc = null;
    show(svg('<rect width="600" height="330" fill="#F0B070"/><g id="wld">' + (o.bg || circus19()) + '</g><g id="grp">' + h + "</g>" + (o.mo === 0 ? "" : moL19(o.mx || 46, o.my || 324, o.ms || 0.66)) + (o.bolt === 0 ? "" : boltL19(o.bx || 556, 324, o.bs || 0.52)) + '<g id="act"></g><g id="ui">' + (o.ui || "") + '</g><g id="its">' + (o.its || "") + '</g><g id="fx"></g>')); board(false);
  }
  function at19(x, h, s, y) { return gAt(x, y || 316, s || 1.3, h); }
  function toot19(v) { var c = ac(); if (!c) return; [0, 0.32].forEach(function (d) { var t = c.currentTime + d, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(330, t); o.frequency.linearRampToValueAtTime(d ? 620 : 470, t + 0.2); f.type = "lowpass"; f.frequency.value = 1500; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.02, v || 0.25, 0.26); o.start(t); o.stop(t + 0.32); }); }
  function iceUp19(id) { cls(id, "shk9", false); void ($(id) || document.body).getBoundingClientRect(); cls(id, "shk9"); SFX.buzz(); }
  /* ---------- clues ---------- n of them on Mo's cards */
  function clue19(k) { return k === 0 ? foot19(-17, 8, -14) + foot19(20, -2, 10) : k === 1 ? peanut19(-9, -9, -20) + peanut19(9, 13, 16) : say9(0, 2, "Toot!").replace('class="pop"', ""); }
  function clues19(n, y) { return [0, 1, 2].slice(0, n).map(function (i) { return gAt(300 + (i - (n - 1) / 2) * 124, y || 66, 1, '<rect x="-54" y="-44" width="108" height="88" rx="16" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>' + clue19(i)); }).join(""); }
  /* ---------- the task: put the right piece in ----------
     d = { a, b (one of them "?"), full: [a, b] with the period, s0 picture before, s1 picture when it is right, s2: [picture after wrong piece i], sfx, bg, mo, bolt } */
  function PUT19(key, en, zh, d, ws, ans, ok, okzh, nos) {
    var n = ws.length, who = d.a === "?", G, P, C = n === 1 ? [[300, 104]] : n === 2 ? [[156, 104], [444, 104]] : [[156, 98], [444, 98], [300, 151]];
    function lay() { G = geo19(d.a, d.b, {}); P = [who ? G.a : G.b, 35]; }
    function pic(h) { setG("grp", '<g id="pf"><g>' + h + "</g></g>"); }
    return [key, en, zh, function () {
      ring19("", { bg: d.park ? parkB19() : null, mo: d.mo, bolt: d.bolt, its: ws.map(function (w, i) { var fs = 28; while (wid19(w, fs) > 276) fs *= 0.97; return itm("w" + i, half19("wp" + i, w, C[i][0], C[i][1], fs, "", who ? "l" : "r")); }).join("") }); pic(d.s0); top19(d.a, d.b); light19(key, who ? { prb: d.b } : { pra: d.a });
    },
      { act9: "car", items: ws.map(function (w, i) { return "w" + i; }), ans: ans, r: 80, at0: function () { lay(); return ws.map(function (w, i) { return [P[0] - C[i][0], P[1] - C[i][1]]; }); },
        near: function (i, dx, dy) { return Math.abs(C[i][0] + dx - 300) < 110 && C[i][1] + dy > 190; },
        hint: n === 1 ? "Drag the piece to the red <b>?</b>, or tap it <small>把拼块拖到红色的问号上，也可以直接点</small>" : "Drag the right piece to the red <b>?</b>, or tap it <small>把正确的拼块拖到红色的问号上，也可以直接点</small>",
        good: function () { ws.forEach(function (w, i) { $("w" + i).style.visibility = "hidden"; }); top19(d.full[0], d.full[1]); SFX.click(); SFX.chime(); pic(d.s1); cls("pf", "cldn16"); if (d.sfx) d.sfx(); sparkle(300, 180, true); return 750; },
        bad: function (i) { $("w" + i).style.visibility = "hidden"; top19(who ? ws[i] : d.a, who ? d.b : ws[i], who ? { na: 1 } : { nb: 1 }); pic(d.s2[i]); iceUp19("pf"); var m = {}; m[who ? "pra" : "prb"] = ws[i]; m[who ? "prb" : "pra"] = who ? d.b : d.a; light19(key + "no" + i, m, 700); return 700; },
        back: function (i) { SFX.whoosh(); setG("fx", sneez19(600, 60, -1, 1)); later(function () { setG("fx", ""); }, 700); $("w" + i).style.visibility = ""; top19(d.a, d.b); pic(d.s0); },
        onOk: function () { light19(key + "ok", { pra: d.full[0], prb: d.full[1] }); if (d.onOk) d.onOk(); H9(key + "ok", 800); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- signs over little curtains ---------- G: [{ t: words on the sign, h: what is behind, full: with the period }] */
  function wrap19(t, fs, w) { var L = [""]; t.split(" ").forEach(function (x) { var k = L.length - 1, y = L[k] ? L[k] + " " + x : x; if (L[k] && w14(y, fs) > w) L.push(x); else L[k] = y; }); return L; }
  function col19(n) { return n === 2 ? { X: [158, 442], w: 262, fs: 29, c: 216 } : { X: [103, 300, 497], w: 188, fs: 25, c: 156 }; }
  function sign19(t, x, C, good, H) { var L = wrap19(t, C.fs, C.w - 22), lh = C.fs * 1.16; return '<rect x="' + (x - C.w / 2) + '" y="6" width="' + C.w + '" height="' + H + '" rx="16" fill="#fff" stroke="' + (good ? "#1F8F55" : "#1E2A4A") + '" stroke-width="' + (good ? 6 : 4) + '"/>' + L.map(function (l, i) { return tt9(l, x, 6 + H / 2 + (i - (L.length - 1) / 2) * lh + C.fs * 0.35, C.fs, K19, 700); }).join(""); }
  function cur19L(G, it) {
    var n = G.length, C = col19(n), H = Math.max.apply(null, G.map(function (g) { return wrap19(g.t, C.fs, C.w - 22).length; })) * C.fs * 1.16 + 16, y = H + 26;
    return G.map(function (g, i) { var x = C.X[i], h = '<g id="sg' + i + '">' + sign19(g.t, x, C, 0, H) + '</g><rect x="' + (x - C.c / 2) + '" y="' + y + '" width="' + C.c + '" height="' + (318 - y) + '" fill="' + (g.bg ? "#CDEBFF" : "#FFF3DD") + '" stroke="#7A4A1C" stroke-width="4"/>' + (g.bg ? park19(x, y, C.c) : "") + '<g id="in' + i + '"></g>' + curt19("cu" + i, x, y, C.c, 318 - y); return it ? itm("p" + i, h) : "<g>" + h + "</g>"; }).join("");
  }
  function see19(G, i, on) { var C = col19(G.length); setG("in" + i, on === false ? "" : "<g>" + gAt(C.X[i], 312, G[i].s || 1.12, G[i].h) + "</g>"); open19("cu" + i, on); if (on !== false) SFX.whoosh(); }
  function ok19(G, i) { var C = col19(G.length), H = +$("sg" + i).querySelector("rect").getAttribute("height"); setG("sg" + i, sign19(G[i].full, C.X[i], C, 1, H)); }
  function PICK19(key, en, zh, G, ans, ok, okzh, nos, sfx) {
    return [key, en, zh, function () { ring19("", { mo: 0, bolt: 0, its: cur19L(G, 1) }); },
      { act9: "car", tp: true, items: G.map(function (g, i) { return "p" + i; }), ans: ans, hint: "Tap a sign or its curtain <small>点一块牌子或它的幕布</small>", good: function (i) { see19(G, i); ok19(G, i); if (sfx) sfx(); later(function () { SFX.chime(); sparkle(col19(G.length).X[i], 200, true); }, 700); return 1000; }, bad: function (i) { see19(G, i); later(function () { if ($("in" + i)) iceUp19("in" + i); }, 600); return 1000; }, back: function (i) { see19(G, i, false); }, onOk: function () { light19(key + "ok", {}); H9(key + "ok", 800); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  // frozen, but the colour that the sentence names can still be seen
  function iceC19(w) { return ice19(w).replace('"cold19"', '"cold19 brn19"') + (w === "clown" ? '<g transform="translate(0 -4)"><path d="M0 -146 L-15 -115 H15Z" fill="#2F6FD6" stroke="#1D3F8A" stroke-width="3" stroke-linejoin="round"/><circle cy="-147" r="6" fill="#FFD84D" stroke="#A8620A" stroke-width="2"/></g>' : ""); }
  /* ---------- the park, the shadows ---------- */
  function park19(x, y, w) { var a = x - w / 2 + 2; w -= 4; return '<rect x="' + a + '" y="262" width="' + w + '" height="54" fill="#7CC97A"/><path d="M' + (a + 26) + ' 268 V214" stroke="#7A4A1C" stroke-width="12"/><circle cx="' + (a + 30) + '" cy="194" r="25" fill="#3E9B57" stroke="#1F6B3A" stroke-width="4"/>' + (w > 280 ? '<path d="M' + (a + w - 26) + ' 268 V204" stroke="#7A4A1C" stroke-width="14"/><circle cx="' + (a + w - 34) + '" cy="180" r="33" fill="#3E9B57" stroke="#1F6B3A" stroke-width="4"/>' : ""); }
  function parkB19() { return circus19() + '<rect x="98" y="134" width="404" height="184" fill="#CDEBFF" stroke="#7A4A1C" stroke-width="6"/>' + park19(300, 130, 398); }
  function birds19(o) { return '<g class="' + (o ? "" : "fly19") + '">' + gAt(-42, -96, 1.05, bird16({ v: 0 })) + "</g>" + '<g class="' + (o ? "" : "fly19") + '" style="animation-delay:-.45s">' + gAt(36, -50, 1.05, bird16({ v: 1 })) + "</g>"; }
  function giraffe19() { return '<path d="M-26 0 V-46 Q-30 -62 -12 -64 H10 L22 -124 L16 -140 L20 -142 L27 -132 L34 -142 L38 -140 L35 -130 L58 -118 Q60 -108 46 -108 L38 -108 L30 -50 V0 H20 V-34 H-14 V0Z M-26 -56 L-40 -30 L-34 -28 L-22 -46Z"/>'; }
  function whoS19(i) { return i === 0 ? gAt(-8, 0, 0.98, giraffe19()) : i === 1 ? gAt(-14, -4, 1.12, perf19("eleph", { trunk: "out" })) : gAt(-6, -4, 1.45, duck18({})); }
  var X4 = [112, 300, 488];
  function scr19(i, on, col) { return '<rect x="' + (X4[i] - 78) + '" y="64" width="156" height="152" rx="14" fill="' + (on ? "#FFE98A" : "#fff") + '" stroke="' + (on ? "#E5533D" : "#1E2A4A") + '" stroke-width="' + (on ? 7 : 5) + '"/><g class="' + (col ? "" : "shad19") + '">' + gAt(X4[i], 208, 0.93, whoS19(i)) + "</g>"; }
  function gset19(i) { try { localStorage.setItem("lef-guess-" + LEVEL_ID, i); } catch (e) {} GUESS19 = i; }
  var GUESS19 = null;
  function gget19() { if (GUESS19 !== null) return GUESS19; try { var g = localStorage.getItem("lef-guess-" + LEVEL_ID); return g === null ? null : +g; } catch (e) { return null; } }
  /* ---------- the rest: freeze dance ---------- */
  function frz19(on) {
    var W = [["monkey", 130], ["Kim", 245], ["lion", 355], ["seal", 470]]; setG("grp", W.map(function (w) { return at19(w[1], act19(w[0], "dance", { stop: !on }), 1.12, 300); }).join(""));
    setG("ui", '<g class="pop"><rect x="180" y="8" width="240" height="66" rx="20" fill="' + (on ? "#DDF7E8" : "#CDEBFF") + '" stroke="' + (on ? "#1F8F55" : "#1D4F8F") + '" stroke-width="5"/>' + tt9(on ? "Dance!" : "Freeze!", 300, 54, 40, K19, 800) + "</g>"); if (on) SFX.tune(); else SFX.ding();
  }
  function REST19(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      ring19("", {}); saveAt(scene + 1); var my = STEP19; frz19(true); cls("grp", "st19", true);
      [["dance", 1, 1], ["freeze", 2, 0], ["dance", 2, 1], ["freeze", 3, 0]].forEach(function (c) { atW(key, c[0], function () { if (my === STEP19 && !DONE19) frz19(!!c[2]); }, c[1]); });
      DONE19 = false; (function go(on, t) { later(function () { if (my !== STEP19 || DONE19) return; frz19(on); go(!on, on ? 4200 : 2600); }, t); })(true, DUR[key] + 1800);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE19 = true; frz19(true); return 700; } }];
  }
  var DONE19 = false;
  /* ---------- the picture on the start screen ---------- */
  function hero19() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="50 0 500 330">' + circus19() + at19(208, ice19("clown", { pie0: 1 }), 1.35) + at19(362, act19("lion", "jump", { hid: 1 }), 1.2) + kill19(moL19(104, 322, 0.94)) + kill19(boltL19(484, 322, 0.86)) + "</svg></svg>"; }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "a" ? $("eli") : null; }
  /* ===================== The Wish Machine: shared by the lesson and the games (needs herd.js, mirror.js, camp.js and circus.js) =====================
     A detail makes a sentence clearer: what kind (before the noun), where, when. The machine makes exactly what the sentence says and guesses the rest. */
  var D20 = { kind: ["#D6247A", "#8A0F4B", "#FFE1EF"], where: ["#1F9D55", "#0E5A2E", "#DDF6E5"], when: ["#6B4FD0", "#3A2490", "#E9E3FF"] };
  B19.dogB = ["#A9714B", "#4A2A12", "#F0D3B4"]; B19.dogK = ["#55607A", "#1E2A4A", "#C9D3E6"]; B19.dogP = ["#FF9CC4", "#A81F52", "#FFE1EE"]; B19.dogU = ["#7DBBF5", "#1D4F8F", "#E0F0FF"]; B19.dogY = ["#FFD84D", "#8A5A08", "#FFF3C4"];
  /* ---------- a puppy; o: c (W white, B brown, K black, P pink, U blue, Y yellow), fluffy, stripes, spots, mud, arm, face, v (act19 name) ---------- */
  function pup20(o) {
    o = o || {}; var w = o.c && o.c !== "W" ? "dog" + o.c : "dog", c = B19[w], K = c[1], h, i, back = "", top = "", mane = "";
    if (o.fluffy) {
      for (i = 0; i < 12; i++) { var a = i * 30 * Math.PI / 180; mane += '<circle cx="' + (Math.sin(a) * 25).toFixed(1) + '" cy="' + (-80 - Math.cos(a) * 24).toFixed(1) + '" r="10"/>'; back += '<circle cx="' + (Math.sin(a) * 27).toFixed(1) + '" cy="' + (-36 - Math.cos(a) * 27).toFixed(1) + '" r="11"/>'; }
      back = '<g fill="' + c[0] + '"' + s19(K) + ">" + back + mane + '</g><ellipse cy="-36" rx="28" ry="29" fill="' + c[0] + '"/><circle cy="-80" r="27" fill="' + c[0] + '"/>';
      top = '<g fill="' + c[0] + '"' + s19(K, 2.600) + '><circle cx="-12" cy="-102" r="8"/><circle cx="12" cy="-102" r="8"/><circle cy="-107" r="10"/></g><path d="M-14 -97 Q0 -88 14 -97 L10 -104 H-10Z" fill="' + c[0] + '"/>';
    }
    if (o.stripes) top += '<path d="M-20 -46 q7 4 11 1 M-21 -33 q7 4 11 1 M20 -46 q-7 4 -11 1 M21 -33 q-7 4 -11 1 M-19 -21 q6 3 10 1 M19 -21 q-6 3 -10 1 M-6 -100 v9 M0 -101 v11 M6 -100 v9"' + s19(o.stripes === 1 ? "#2F6FD6" : o.stripes, 5) + ' fill="none"/>';
    if (o.spots) top += '<g fill="' + (o.spots === 1 ? "#1E2A4A" : o.spots) + '"><circle cx="-14" cy="-44" r="5"/><circle cx="14" cy="-34" r="5.500"/><circle cx="-13" cy="-25" r="4"/><circle cx="4" cy="-52" r="4"/><circle cx="1" cy="-24" r="3.500"/><circle cx="8" cy="-96" r="4.500"/><circle cx="-8" cy="-97" r="3"/></g>';
    if (o.mud) top += '<g fill="#7A4A1C"><path d="M-20 -52 q8 -6 14 2 q-2 9 -9 8 q-8 -1 -5 -10Z M6 -36 q10 -6 14 2 q0 10 -9 9 q-9 -2 -5 -11Z M-18 -4 q1 -13 9 -13 q9 0 8 13Z M2 -4 q1 -13 9 -13 q8 0 8 13Z M4 -98 q8 -4 11 3 q-3 7 -9 4 q-5 -2 -2 -7Z"/><circle cx="-12" cy="-30" r="4"/><circle cx="-14" cy="-70" r="4"/></g>';
    h = perf19(w, { arm: o.arm, face: o.face });
    if (w !== "dog") h = h.split("#A8703C").join(K);
    return back + h + top;
  }
  /* ---------- the frog; feet at (0, 0), about 84 high; o: c [light, dark, belly], arm, face, hat ---------- */
  function frog20(o) {
    o = o || {}; var c = o.c || ["#6CC24A", "#1F6B2A", "#E4F7C9"], C = c[0], K = c[1], st = s19(K), y = -58;
    return '<path d="M-14 -14 Q-34 -22 -32 -4 Q-34 2 -20 1 H-4Z M14 -14 Q34 -22 32 -4 Q34 2 20 1 H4Z" fill="' + C + '"' + st + "/>" + arms19(o, 17, -36, C, K) + '<path d="M-16 -44 Q-26 -22 -17 -5 Q0 2 17 -5 Q26 -22 16 -44Z" fill="' + C + '"' + st + '/><path d="M-10 -38 Q-15 -20 -9 -9 Q0 -5 9 -9 Q15 -20 10 -38Z" fill="' + c[2] + '"/><circle cx="-15" cy="-77" r="11" fill="' + C + '"' + st + '/><circle cx="15" cy="-77" r="11" fill="' + C + '"' + st + '/><ellipse cy="' + y + '" rx="29" ry="20" fill="' + C + '"' + st + "/>" + (o.face === "sleep" ? '<path d="M-21 -76 q6 5 12 0 M9 -76 q6 5 12 0" fill="none"' + s19(K19, 3) + "/>" : '<circle cx="-15" cy="-78" r="7.500" fill="#fff"/><circle cx="15" cy="-78" r="7.500" fill="#fff"/><g class="cblink">' + eye16(-14, -78, 4) + eye16(14, -78, 4) + "</g>") + (o.face === "o" ? '<ellipse cy="-52" rx="7" ry="8" fill="#8E2415"' + s19(K19, 2.400) + "/>" : o.face === "sleep" ? '<path d="M-6 -52 h12"' + s19(K19, 2.800) + "/>" : '<path d="M-17 -57 Q0 -38 17 -57" fill="none"' + s19(K19, 3.200) + "/>") + '<circle cx="-21" cy="-56" r="4" fill="#FF9CA8"/><circle cx="21" cy="-56" r="4" fill="#FF9CA8"/>' + (o.hat ? cone20(0, -84) : "");
  }
  function cone20(x, y) { return '<g transform="translate(' + x + " " + y + ')"><path d="M0 -34 L-14 0 Q0 6 14 0Z" fill="#FFD84D"' + s19("#A8620A") + '/><path d="M-9 -12 L8 -16 M-12 -3 L12 -6"' + s19("#E5533D", 4) + '/><circle cy="-36" r="6" fill="#F2558A"' + s19("#A81F52", 2.400) + "/></g>"; }
  /* ---------- the dragon (tiny when its scale is small); feet at (0, 0), about 110 high; o: arm, face, fire (blows to the right), fly ---------- */
  function drag20(o) {
    o = o || {}; var C = "#8C5BD9", K = "#43208A", L = "#FFE9B8", st = s19(K), wg = function (d) { return '<g transform="scale(' + d + ' 1)"><g class="' + (o.fly ? "flp20" : "wng20") + '"><path d="M14 -52 Q36 -96 62 -92 Q56 -82 60 -72 Q48 -72 50 -58 Q38 -62 36 -48 Q24 -50 14 -42Z" fill="#F2A23A"' + s19("#8A4B0C") + '/><path d="M18 -52 Q38 -78 56 -88 M20 -48 Q36 -62 50 -66" fill="none"' + s19("#8A4B0C", 2.400) + "/></g></g>"; };
    var h = wg(-1) + wg(1) + '<path class="tl16" d="M14 -12 Q46 -6 48 -30" fill="none"' + s19(K, 15) + '/><path class="tl16" d="M14 -12 Q46 -6 48 -30" fill="none"' + s19(C, 9) + '/><path d="M48 -48 L38 -28 H58Z" fill="#F2A23A"' + s19("#8A4B0C") + "/>" + arms19(o, 18, -48, C, K) + '<path d="M-20 -2 Q-22 -18 -10 -18 Q-1 -18 -2 -2Z M20 -2 Q22 -18 10 -18 Q1 -18 2 -2Z" fill="' + C + '"' + st + '/><path d="M-17 -58 Q-29 -34 -19 -11 Q0 -4 19 -11 Q29 -34 17 -58Z" fill="' + C + '"' + st + '/><path d="M-11 -52 Q-18 -32 -11 -14 Q0 -10 11 -14 Q18 -32 11 -52Z" fill="' + L + '"/><path d="M-13 -40 H13 M-14 -29 H14 M-13 -19 H13"' + s19("#D9A441", 2.400) + "/>";
    h += '<path d="M-14 -94 Q-26 -108 -18 -120 Q-8 -112 -6 -98Z M14 -94 Q26 -108 18 -120 Q8 -112 6 -98Z" fill="#FFF3DD"' + s19("#8A5A20") + '/><path d="M-6 -99 L0 -113 L6 -99Z" fill="#F2A23A"' + s19("#8A4B0C", 2.600) + '/><ellipse cy="-80" rx="26" ry="22" fill="' + C + '"' + st + '/><ellipse cy="-70" rx="17" ry="11" fill="#B08CF0"' + s19(K, 2.400) + '/><circle cx="-6" cy="-75" r="2.500" fill="' + K + '"/><circle cx="6" cy="-75" r="2.500" fill="' + K + '"/>';
    h += o.face === "sleep" ? '<path d="M-16 -87 q5 5 10 0 M6 -87 q5 5 10 0" fill="none"' + s19(K19, 3) + "/>" : '<circle cx="-11" cy="-88" r="7" fill="#fff"/><circle cx="11" cy="-88" r="7" fill="#fff"/><g class="cblink">' + eye16(-10, -88, 4) + eye16(10, -88, 4) + "</g>";
    h += o.fire || o.face === "o" ? '<ellipse cy="-66" rx="6" ry="5" fill="#8E2415"' + s19(K19, 2.400) + "/>" : '<path d="M-9 -68 Q0 -59 9 -68" fill="none"' + s19(K19, 3) + "/>";
    if (o.hat) h += cone20(0, -104);
    if (o.fire) h += '<g transform="translate(8 -66)"><g class="fir20"><path d="M0 0 Q24 -20 50 -12 Q42 -4 62 0 Q44 6 50 14 Q22 18 0 0Z" fill="#FF8A2B"' + s19("#C2400A") + '/><path d="M8 0 Q24 -9 38 -3 Q34 0 42 2 Q26 9 8 0Z" fill="#FFE45C"/></g></g>';
    return o.fly ? '<g class="fly19">' + h + "</g>" : h;
  }
  /* ---------- the Wish Machine; foot in the middle at (0, 0), about 170 × 210. #idL the lever (class on: down), #idM the body (class shk20 while it works), #idF its face, #idW the screen ---------- */
  function face20(m) { return m === "work" ? '<g class="spn19"><circle cx="-24" r="10" fill="#fff"' + s19(K19) + '/><path d="M-24 0 v-8"' + s19(K19, 4) + '/></g><g class="spn19"><circle cx="24" r="10" fill="#fff"' + s19(K19) + '/><path d="M24 0 v-8"' + s19(K19, 4) + '/></g><path d="M-14 18 q5 -7 10 0 t10 0 t8 0" fill="none"' + s19(K19, 4) + "/>" : '<circle cx="-24" r="10" fill="#fff"' + s19(K19) + '/><circle cx="24" r="10" fill="#fff"' + s19(K19) + '/><g class="cblink">' + eye16(-22, 1, 5) + eye16(22, 1, 5) + "</g>" + (m === "oops" ? '<ellipse cy="19" rx="8" ry="7" fill="#8E2415"' + s19(K19) + "/>" : '<path d="M-15 14 Q0 30 15 14Z" fill="#8E2415"' + s19(K19) + "/>"); }
  function mach20(id, o) {
    o = o || {}; var i, b = ""; for (i = 0; i < 5; i++) b += '<circle class="lmp20" style="animation-delay:' + i * 0.16 + 's" cx="' + (-48 + i * 24) + '" cy="-24" r="7" fill="' + ["#FFD84D", "#F2558A", "#6DC1F5", "#5CC48A", "#FFD84D"][i] + '"' + s19(K19, 2.600) + "/>";
    return '<g id="' + id + '"><g transform="translate(76 -76)"><circle r="13" fill="#AAB4C6"' + s19(K19) + '/><g id="' + id + 'L" class="lev20"><path d="M0 0 V-62"' + s19(K19, 13) + '/><path d="M0 0 V-62"' + s19("#C9D3E6", 7) + '/><circle cy="-66" r="17" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M-7 -72 Q-3 -78 4 -77" fill="none"' + s19("#fff", 4) + '/></g></g><g id="' + id + 'M"><path d="M-52 0 L-46 -14 H-26 L-22 0Z M52 0 L46 -14 H26 L22 0Z" fill="#5B6B86"' + s19(K19) + '/><path d="M-46 -206 H46 L24 -166 H-24Z" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><ellipse cy="-206" rx="46" ry="9" fill="#8A5A08"' + s19("#8A5A08", 4) + '/><rect x="-72" y="-168" width="144" height="158" rx="26" fill="#14A0A0"' + s19("#0A4A52", 5) + '/><path d="M-60 -148 Q-58 -158 -44 -158" fill="none"' + s19("#fff", 5) + '/><rect x="-54" y="-150" width="108" height="66" rx="18" fill="#E4F9F7"' + s19("#0A4A52", 4) + '/><g transform="translate(0 -124)" id="' + id + 'F">' + face20(o.face) + '</g><g id="' + id + 'W"><rect x="-56" y="-76" width="112" height="34" rx="9" fill="#fff"' + s19("#0A4A52", 3.500) + "/>" + tt9(o.word || "WISH", 0, -52, 23, K19, 800) + "</g>" + b + "</g></g>";
  }
  function machWord20(id, t) { var e = document.getElementById(id + "W"); if (e) e.innerHTML = '<rect x="-56" y="-76" width="112" height="34" rx="9" fill="#fff"' + s19("#0A4A52", 3.500) + "/>" + tt9(t, 0, -52, Math.min(23, 150 / Math.max(4, t.length)), K19, 800); }
  function machFace20(id, m) { var e = document.getElementById(id + "F"), b = document.getElementById(id + "M"); if (e) e.innerHTML = face20(m); if (b) b.setAttribute("class", m === "work" ? "shk20" : ""); }
  // pull the lever: down, the machine shakes for ms, then up again
  function pull20(id, on) { var e = document.getElementById(id + "L"); if (e) e.classList.toggle("on", on !== false); }
  function poof20(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g class="pof20" fill="#fff"' + s19("#8C9BC4", 3) + '><circle cx="-34" cy="4" r="22"/><circle cx="34" cy="4" r="22"/><circle cx="-18" cy="-24" r="22"/><circle cx="18" cy="-24" r="22"/><circle cy="14" r="22"/></g><g class="pof20 b" fill="#FFD84D"' + s19("#A8620A", 2.400) + ">" + [[-62, -30], [60, -34], [0, -66], [-50, 34], [54, 32]].map(function (p) { return '<path transform="translate(' + p[0] + " " + p[1] + ')" d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3Z"/>'; }).join("") + "</g></g>"; }
  /* ---------- the big locked box; foot in the middle at (0, 0), 150 × 140. #idT the lid (class on: opens), #idB the box (class shk20), o: smoke, paw ---------- */
  function wbox20(id, o) {
    o = o || {}; return '<g id="' + id + '"><g id="' + id + 'B">' + (o.smoke === 0 ? "" : '<g id="' + id + 'S" fill="#C9D3E6"' + s19("#7E8CB0", 2.600) + '><circle class="smk20" cx="-56" cy="-138" r="14"/><circle class="smk20 b" cx="58" cy="-140" r="16"/><circle class="smk20 c" cx="26" cy="-150" r="12"/></g>') + '<rect x="-68" y="-104" width="136" height="104" rx="8" fill="#F2558A"' + s19("#8A0F4B", 5) + '/><path d="M-50 -88 h12 v12 h-12Z M-44 -30 h12 v12 h-12Z M34 -88 h12 v12 h-12Z M38 -34 h12 v12 h-12Z" fill="#FFC9DA"/><rect x="-13" y="-104" width="26" height="104" fill="#FFD84D"' + s19("#8A5A08", 3.500) + "/>" + (o.paw ? '<g id="' + id + 'P"><path d="M20 -100 Q22 -126 34 -124 Q46 -124 46 -100Z" fill="#8C5BD9"' + s19("#43208A") + '/><path d="M26 -121 l-2 -8 M34 -124 v-9 M42 -121 l3 -8"' + s19("#FFF3DD", 5) + "/></g>" : "") + '<g id="' + id + 'T" class="lid20"><rect x="-77" y="-128" width="154" height="28" rx="8" fill="#FF7FAE"' + s19("#8A0F4B", 5) + '/><rect x="-14" y="-128" width="28" height="28" fill="#FFD84D"' + s19("#8A5A08", 3.500) + '/><path d="M0 -130 Q-38 -164 -44 -138 Q-40 -124 0 -130 Q38 -164 44 -138 Q40 -124 0 -130Z" fill="#FFD84D"' + s19("#8A5A08", 3.500) + '/><circle cy="-131" r="8" fill="#F5A623"' + s19("#8A5A08", 3) + "/></g>" + (o.lock === 0 ? "" : '<g id="' + id + 'K" transform="translate(0 -74)"><path d="M-11 0 V-12 Q-11 -25 0 -25 Q11 -25 11 -12 V0" fill="none"' + s19(K19, 7) + '/><rect x="-19" y="-4" width="38" height="30" rx="7" fill="#AAB4C6"' + s19(K19, 3.500) + '/><circle cy="8" r="4.500" fill="' + K19 + '"/><path d="M0 9 v8"' + s19(K19, 4) + "/></g>") + "</g></g>";
  }
  // whipped cream on a card; #id: class on wipes it away
  function cream20(id, x, y, w) { var n = Math.max(3, Math.round(w / 22)), h = "", i; for (i = 0; i < n; i++) h += '<circle cx="' + (-w / 2 + 11 + i * (w - 22) / (n - 1)).toFixed(1) + '" cy="' + (i % 2 ? 4 : -4) + '" r="18"/>'; return '<g transform="translate(' + x + " " + y + ')"><g id="' + id + '" class="crm20"><g fill="#FFF3DD"' + s19("#C99A5B", 3) + ">" + h + '</g><rect x="' + (-w / 2 + 8) + '" y="-12" width="' + (w - 16) + '" height="24" rx="12" fill="#FFF3DD"/><circle cx="' + w * 0.2 + '" cy="-10" r="6" fill="#E5533D"' + s19("#8E2415", 2.400) + "/></g></g>"; }
  /* ---------- places, 600 × 330, the ground from y = 236; p: party, pond, park, beach, kitchen, bed, garden; o.night ---------- */
  function stars20() { return [[60, 40], [130, 78], [210, 34], [300, 62], [390, 30], [450, 88], [92, 116], [340, 112], [560, 120]].map(function (p, i) { return '<path class="twk20" style="animation-delay:' + i * 0.23 + 's" transform="translate(' + p[0] + " " + p[1] + ')" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z" fill="#FFE98A"/>'; }).join("") + '<circle cx="528" cy="58" r="28" fill="#FFF3B0"' + s19("#D9B93A") + '/><circle cx="519" cy="50" r="5" fill="#E8D37A"/><circle cx="536" cy="66" r="6" fill="#E8D37A"/>'; }
  function tree20(x, y, s, n) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-8 0 L-6 -44 H6 L8 0Z" fill="' + (n ? "#5A3A24" : "#9A6233") + '"' + s19(n ? "#2A1A12" : "#5A3410") + '/><g fill="' + (n ? "#1F6B4F" : "#5CB85C") + '"' + s19(n ? "#0C3A2C" : "#1F6B2A") + '><circle cx="-20" cy="-58" r="20"/><circle cx="20" cy="-58" r="20"/><circle cy="-80" r="24"/></g><circle cy="-60" r="19" fill="' + (n ? "#1F6B4F" : "#5CB85C") + '"/></g>'; }
  function flags20() { var h = '<path d="M0 26 Q150 70 300 34 Q450 70 600 26" fill="none"' + s19("#8A5A20", 3.500) + "/>", i, x, y; for (i = 0; i < 12; i++) { x = 25 + i * 50; y = 26 + (x <= 300 ? 1 : 1) * (Math.sin(((x % 300) / 300) * Math.PI) * 26) + (x > 200 && x < 400 ? 6 : 2); h += '<path d="M' + (x - 13) + " " + y.toFixed(1) + " h26 l-13 26Z\" fill=\"" + ["#E5533D", "#FFD84D", "#5CC48A", "#4FA3F0", "#F2558A"][i % 5] + '"' + s19("#5A3410", 2.400) + "/>"; } return h; }
  function scene20(p, o) {
    o = o || {}; var n = o.night, sky = n ? "#27306B" : "#BFE8FF", gr = n ? "#2F7A55" : "#9BDB7A", gk = n ? "#17493A" : "#4E9A3A", h = '<rect width="600" height="330" fill="' + sky + '"/>';
    if (p === "kitchen" || p === "bed") {
      var wl = p === "bed" ? (n ? "#5A5FA8" : "#FFD9E8") : (n ? "#6A6FA8" : "#FFEBC2");
      h = '<rect width="600" height="330" fill="' + wl + '"/><rect x="56" y="44" width="150" height="112" rx="10" fill="' + (n ? "#1C245A" : "#BFE8FF") + '"' + s19("#8A5A20", 7) + "/>" + (n ? '<circle cx="164" cy="82" r="18" fill="#FFF3B0"/><path class="twk20" transform="translate(94 78)" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z" fill="#FFE98A"/><path class="twk20" transform="translate(112 126)" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z" fill="#FFE98A"/>' : '<circle cx="164" cy="82" r="18" fill="#FFD84D"' + s19("#D98A0A") + '/><path d="M74 120 q14 -16 28 0 q16 -4 14 12 h-50 q-4 -10 8 -12Z" fill="#fff"/>') + '<path d="M131 48 V152 M60 100 H202"' + s19("#8A5A20", 5) + '/><rect y="236" width="600" height="94" fill="' + (n ? "#8A6A5A" : "#E0B27C") + '"/><path d="M0 236 H600"' + s19("#8A5A20", 5) + '/><path d="M0 268 H600 M0 300 H600"' + s19(n ? "#6E5246" : "#C4925A", 3) + "/>";
      if (p === "kitchen") h += '<rect x="420" y="60" width="150" height="66" rx="8" fill="#F5A623"' + s19("#8A5A08", 4) + '/><path d="M495 62 V124"' + s19("#8A5A08", 4) + '/><rect x="410" y="150" width="190" height="90" fill="#FFF3DD"' + s19("#8A5A20", 4) + '/><rect x="400" y="140" width="200" height="16" fill="#E5533D"' + s19("#8E2415", 4) + '/><rect x="428" y="172" width="70" height="54" rx="6" fill="#5B6B86"' + s19(K19) + '/><circle cx="530" cy="196" r="5" fill="#8A5A20"/>';
      else h += o.nobed ? "" : gAt(470, 300, 1, bed20());
      return h;
    }
    h += n ? stars20() : '<circle cx="528" cy="58" r="28" fill="#FFD84D"' + s19("#D98A0A", 4) + '/><g fill="#fff"><path d="M70 84 q10 -24 34 -16 q22 -14 34 10 q20 0 16 18 h-90 q-10 -10 6 -12Z"/><path d="M330 66 q8 -18 26 -12 q18 -10 26 8 q16 0 12 14 h-68 q-8 -8 4 -10Z"/></g>';
    if (p === "beach") return h + '<rect y="170" width="600" height="70" fill="' + (n ? "#1D4F8F" : "#4FB3F0") + '"/><path d="M20 192 q14 -9 28 0 t28 0 M210 206 q14 -9 28 0 t28 0 M430 190 q14 -9 28 0 t28 0" fill="none"' + s19("#fff", 3.500) + '/><path d="M0 232 Q150 218 300 232 T600 230 V330 H0Z" fill="' + (n ? "#B59A6A" : "#FFE3A1") + '"' + s19(n ? "#7A6238" : "#D9A441") + '/><path d="M70 300 L60 150"' + s19("#8A5A20", 7) + '/><path d="M-8 170 Q60 90 128 158Z" fill="#E5533D"' + s19("#8E2415") + '/><path d="M36 163 Q58 112 62 117 Q84 118 84 159Z" fill="#fff"/>';
    h += '<path d="M0 206 Q90 160 190 204 Q300 150 420 204 Q520 166 600 200 V250 H0Z" fill="' + (n ? "#25614A" : "#7CC763") + '"/><path d="M0 236 Q300 222 600 236 V330 H0Z" fill="' + gr + '"' + s19(gk) + "/>";
    if (p === "pond") h += tree20(56, 250, 1.1, n) + '<ellipse cx="330" cy="278" rx="230" ry="42" fill="' + (n ? "#1D5F9F" : "#6DC1F5") + '"' + s19(n ? "#12305E" : "#1D6FB0", 5) + '/><path d="M180 270 q12 -7 24 0 t24 0 M400 296 q12 -7 24 0 t24 0 M330 262 q12 -7 24 0 t24 0" fill="none"' + s19("#fff", 3) + '/><path d="M548 262 V206 M560 264 V218 M536 262 V222"' + s19(n ? "#17493A" : "#2F8A3A", 5) + '/><rect x="543" y="186" width="11" height="28" rx="5" fill="#8A5A20"/><rect x="555" y="200" width="10" height="24" rx="5" fill="#8A5A20"/>';
    else if (p === "park") h += tree20(54, 250, 1.15, n) + tree20(548, 254, 1.25, n) + '<g transform="translate(150 262)"><path d="M-34 0 V-84 M-14 0 V-84"' + s19("#8A5A20", 6) + '/><path d="M-34 -18 H-14 M-34 -38 H-14 M-34 -58 H-14"' + s19("#8A5A20", 5) + '/><path d="M-14 -84 Q30 -70 46 -20 Q52 -4 76 -2" fill="none"' + s19("#8E2415", 18) + '/><path d="M-14 -84 Q30 -70 46 -20 Q52 -4 76 -2" fill="none"' + s19("#E5533D", 11) + "/></g>";
    else if (p === "party") h += tree20(40, 252, 1.1, n) + tree20(566, 252, 1.1, n) + flags20();
    else h += tree20(54, 250, 1.1, n) + '<g transform="translate(540 262)">' + [[-26, "#E5533D"], [0, "#FFD84D"], [26, "#F2558A"]].map(function (f) { return '<path d="M' + f[0] + ' 0 v-26"' + s19("#2F8A3A", 4) + '/><g fill="' + f[1] + '"' + s19("#5A3410", 2) + '><circle cx="' + (f[0] - 7) + '" cy="-32" r="6"/><circle cx="' + (f[0] + 7) + '" cy="-32" r="6"/><circle cx="' + f[0] + '" cy="-40" r="6"/><circle cx="' + f[0] + '" cy="-25" r="6"/></g><circle cx="' + f[0] + '" cy="-32" r="4" fill="#8A5A08"/>'; }).join("") + "</g>";
    return h;
  }
  // a bed (a child sits or sleeps in it: draw them at (-20, -34) between bed20() and bedF20())
  function bed20() { return '<path d="M-96 0 V-96 Q-96 -106 -86 -106 H-78 V0Z M96 0 V-58 H80 V0Z" fill="#B5713A"' + s19("#5A3410", 4) + '/><rect x="-80" y="-44" width="164" height="30" rx="6" fill="#fff"' + s19("#7E93B8") + '/><rect x="-78" y="-68" width="50" height="28" rx="12" fill="#FFF3DD"' + s19("#7E93B8") + "/>"; }
  function bedF20() { return '<path d="M-52 -42 Q20 -66 84 -46 V-8 H-52Z" fill="#4FA3F0"' + s19("#1D4F8F", 4) + '/><path d="M-52 -42 Q20 -66 84 -46 V-34 Q20 -54 -52 -30Z" fill="#fff"' + s19("#1D4F8F") + '/><path d="M-20 -22 h12 M20 -26 h12 M56 -22 h12"' + s19("#FFD84D", 7) + "/>"; }
  function book20() { return '<path d="M0 -16 Q-14 -24 -28 -18 V8 Q-14 2 0 10 Q14 2 28 8 V-18 Q14 -24 0 -16Z" fill="#E5533D"' + s19("#8E2415", 3) + '/><path d="M0 -16 V9"' + s19("#8E2415", 3) + '/><circle cx="-14" cy="-6" r="5" fill="#FFD84D"/>'; }
  // the birthday cake; lit: the candles burn
  function cake20(lit) { return lit ? cake19() : cake19().replace(/<path class="fire18"[^>]*>/g, ""); }
  function moon20() { return '<path d="M8 -26 A27 27 0 1 0 26 12 A22 22 0 0 1 8 -26Z" fill="#FFE98A"' + s19("#A8770A", 3) + "/>"; }
  function pin20() { return '<path d="M0 26 Q-22 -2 -20 -12 Q-16 -30 0 -30 Q16 -30 20 -12 Q22 -2 0 26Z" fill="#E5533D"' + s19("#8E2415", 3) + '/><circle cy="-11" r="8" fill="#fff"/>'; }
  function brush20() { return '<path d="M-4 4 L-26 26"' + s19("#5A3410", 9) + '/><path d="M-4 4 L-26 26"' + s19("#D9A066", 5) + '/><path d="M-8 -2 L2 8 Q24 0 26 -26 Q0 -24 -8 -2Z" fill="#F2558A"' + s19("#8A0F4B", 3) + "/>"; }
  /* ---------- a word that can walk and dance; the middle of its body at (x, y); o: fs, k (kind, where, when), face, id ---------- */
  function word20(id, t, x, y, o) {
    o = o || {}; var fs = o.fs || 28, w = o.w || Math.max(56, t.length * fs * 0.56 + 26), h = fs * 1.6, c = D20[o.k] || ["#4F7FD6", "#1D3F8A", "#fff"];
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g class="lgs20"' + s19(c[1], 5) + '><path class="lg20" d="M' + -w * 0.22 + " " + (h / 2 - 2) + ' v15 h-7"/><path class="lg20 b" d="M' + w * 0.22 + " " + (h / 2 - 2) + ' v15 h7"/></g><circle cx="-9" cy="' + (-h / 2 - 5) + '" r="9" fill="#fff"' + s19(c[1], 3) + '/><circle cx="9" cy="' + (-h / 2 - 5) + '" r="9" fill="#fff"' + s19(c[1], 3) + "/>" + (o.face === "o" ? '<path d="M-13 ' + (-h / 2 - 9) + " l8 8 m0 -8 l-8 8 M5 " + (-h / 2 - 9) + ' l8 8 m0 -8 l-8 8"' + s19(K19, 2.600) + "/>" : eye16(-8, -h / 2 - 5, 4) + eye16(8, -h / 2 - 5, 4)) + '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="13" fill="' + c[2] + '"' + s19(c[1], 4) + "/>" + tt9(t, 0, fs * 0.35, fs, K19, 700) + "</g></g>";
  }
  // a soap bubble with a word in it
  function bub20(id, t, x, y, r, fs) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g class="flt20"><circle r="' + r + '" fill="#E4F6FF"' + s19("#2F7FC4", 4) + '/><path d="M' + -r * 0.68 + " " + -r * 0.3 + " Q" + -r * 0.5 + " " + -r * 0.68 + " " + -r * 0.12 + " " + -r * 0.76 + '" fill="none"' + s19("#fff", 6) + "/>" + tt9(t, 0, fs * 0.35, fs, K19, 700) + "</g></g></g>"; }
  /* ---------- the magic door; foot in the middle at (0, 0), inside w × h; #idD the leaf (class on: opens), #idV the view (put scene20 in it), q: the question on top ---------- */
  function door20(id, w, h, q, k) {
    var c = D20[k] || ["#F5A623", "#8A5A08", "#FFF3DD"], qw = q ? q.length * 15 + 40 : 0;
    return '<g id="' + id + '"><rect x="' + (-w / 2 - 14) + '" y="' + (-h - 14) + '" width="' + (w + 28) + '" height="' + (h + 14) + '" rx="12" fill="#FFD84D"' + s19("#8A5A08", 5) + '/><svg x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" viewBox="' + (300 - 165 * w / h) + " 0 " + 330 * w / h + ' 330" id="' + id + 'V"><rect x="-300" width="1200" height="330" fill="#1E2A4A"/></svg><g id="' + id + 'D" class="dor20" style="--w:' + -w / 2 + 'px"><rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" fill="#8C5BD9"' + s19("#43208A", 4) + '/><rect x="' + (-w / 2 + 14) + '" y="' + (-h + 16) + '" width="' + (w - 28) + '" height="' + (h * 0.4) + '" rx="8" fill="#A67DE8"' + s19("#43208A", 3) + '/><rect x="' + (-w / 2 + 14) + '" y="' + -h * 0.46 + '" width="' + (w - 28) + '" height="' + (h * 0.38) + '" rx="8" fill="#A67DE8"' + s19("#43208A", 3) + '/><circle cx="' + (w / 2 - 12) + '" cy="' + -h * 0.5 + '" r="7" fill="#FFD84D"' + s19("#8A5A08") + "/></g>" + (q ? '<rect x="' + -qw / 2 + '" y="' + (-h - 40) + '" width="' + qw + '" height="42" rx="14" fill="' + c[2] + '"' + s19(c[1], 4) + "/>" + tt9(q, 0, -h - 10, 28, K19, 800) : "") + "</g>";
  }
  /* ===================== The Wish Machine, the lesson: stage, sentences and tasks (people, places and the machine come from wm/wish.js) ===================== */
  var Q20 = { kind: ["What kind?", "什么样的？"], where: ["Where?", "在哪里？"], when: ["When?", "什么时候？"] }, POS20 = {}, OUT20 = null;
  function ic20(k, s) { return '<g transform="scale(' + (s || 1) + ')">' + (k === "kind" ? brush20() : k === "where" ? pin20() : '<g transform="translate(-6 2)">' + moon20() + "</g>") + "</g>"; }
  /* ---------- a sentence on a white bar ---------- T: "words", ["words", "kind" | "where" | "when"], "?" (the gap), "+" (a place to try), "." ; o: x, y, w, fs, h */
  function sen20(T, o) {
    o = o || {}; var fs = o.fs || 32, W, L, i, mx = o.w || 572, x, h = "", n = 0, m = 0, y = o.y || 34;
    function wd(t) { return t === "?" ? 66 : t === "+" ? 46 : t === "." ? w14(".", fs) : typeof t === "string" ? w14(t, fs) : w14(t[0], fs) + fs * 0.92 + 18; }
    function gp(i) { return i === 0 || T[i] === "." ? (typeof T[i - 1] === "string" ? 1 : 5) : T[i] === "+" || T[i - 1] === "+" ? 5 : fs * 0.27; }
    for (;;) { L = T.map(wd); W = L.reduce(function (a, b, i) { return a + b + gp(i); }, 0); if (W + 34 <= mx) break; fs *= 0.97; }
    var H = fs * 1.62; x = (o.x || 300) - W / 2; POS20 = { fs: fs, plus: [] };
    h = '<rect x="' + (x - 17) + '" y="' + (y - H / 2) + '" width="' + (W + 34) + '" height="' + H + '" rx="16" fill="#fff"' + s19(K19, 4) + "/>";
    for (i = 0; i < T.length; i++) {
      x += gp(i); var t = T[i], w = L[i], c = x + w / 2, b = y + fs * 0.35;
      if (t === "?") { POS20.slot = [c, y]; h += '<g id="slt"><rect x="' + x + '" y="' + (y - fs * 0.62) + '" width="66" height="' + fs * 1.24 + '" rx="11" fill="#FFF1B8"' + s19("#E5A50A", 3) + "/>" + tt9("?", c, b + 1, fs * 1.02, "#D6321E", 800) + "</g>"; }
      else if (t === "+") { POS20.plus.push([c, y]); h += '<g id="g' + m++ + '" class="spt20"><rect x="' + (c - 27) + '" y="' + (y - 34) + '" width="54" height="78" fill="#fff" fill-opacity="0"/><circle cx="' + c + '" cy="' + y + '" r="17" fill="#FFD84D"' + s19("#A8620A", 3.5) + '/><path d="M' + (c - 7) + " " + y + " h14 M" + c + " " + (y - 7) + ' v14"' + s19("#A8620A", 4) + "/></g>"; }
      else if (typeof t === "string") h += '<g id="tx' + i + '">' + tt9(t, c, b, fs, K19, 700) + "</g>";
      else { var D = D20[t[1]]; POS20["dt" + n] = [c, y]; h += '<g id="dt' + n++ + '" class="dt20"><rect x="' + x + '" y="' + (y - fs * 0.66) + '" width="' + w + '" height="' + fs * 1.32 + '" rx="11" fill="' + D[2] + '"' + s19(D[1], 3) + '/><g transform="translate(' + (x + 7 + fs * 0.44) + " " + y + ')">' + ic20(t[1], fs / 76) + "</g>" + tt9(t[0], x + 11 + fs * 0.92 + (w - fs * 0.92 - 18) / 2, b, fs, K19, 700) + "</g>"; }
      x += w;
    }
    return h;
  }
  function top20(T, o) { setG("ui", sen20(T, o)); }
  /* ---------- the voice says these words: this part lights up ---------- m: { element id: words } */
  function light20(key, m, plus) {
    var W = (WB[key] || []).map(function (x) { return [x[0].toLowerCase().replace(/[^a-z]/g, ""), x[1]]; });
    Object.keys(m).forEach(function (id) {
      var P = m[id].toLowerCase().replace(/[^a-z ]/g, "").split(" "), i, j;
      for (i = 0; i + P.length <= W.length; i++) { for (j = 0; j < P.length && W[i + j][0] === P[j]; j++); if (j < P.length) continue; glow20(id, W[i][1] + (plus || 0) + 60, (W[i + j] ? W[i + j][1] : (DUR[key] || 3000) + 250) + (plus || 0)); }
    });
  }
  function glow20(id, a, b) { later(function () { cls(id, "glo20"); }, a); later(function () { cls(id, "glo20", false); }, b); }
  /* ---------- the stage ---------- p: the place (scene20 name, "party night", or a drawing); h: who is there */
  function place20(p) { if (p.charAt(0) === "<") return p; var a = p.split(" "); return scene20(a[0], { night: a[1] === "night" }); }
  function ring20(p, h, o) {
    o = o || {}; LM.sc = null; var ms = o.ms || 0.52, bs = o.bs || 0.46;
    show(svg('<rect width="600" height="330" fill="#BFE8FF"/><g id="wld">' + place20(p) + "</g>" + (o.mach ? gAt(o.cx || 66, 322, o.cs || 0.6, mach20("mc", {})) : "") + '<g id="grp"><g>' + (h || "") + "</g></g>" + (o.mo === 0 ? "" : mo(o.mx || 506, 326, ms)) + (o.bolt === 0 ? "" : prof(o.bx || 562, 324, bs)) + '<g id="act">' + (o.act || "") + '</g><g id="ui">' + (o.t ? sen20(o.t) : "") + '</g><g id="its">' + (o.its || "") + '</g><g id="fx"></g>')); board(false);
  }
  SFX.poof = function () { SFX.whoosh(); SFX.pop(); };
  function poofs20(L) { (L || [[300, 240, 1.6]]).forEach(function (q) { fx(poof20(q[0], q[1], q[2] || 1.4)); }); SFX.poof(); }
  // the machine works, then the wish is there
  function pic20(p, h, L, quiet) { if (p) setG("wld", place20(p)); setG("grp", "<g>" + h + "</g>"); if (!quiet) poofs20(L); }
  function hic20() { machFace20("mc", "oops"); cls("mcM", "shk20"); SFX.hic(); setG("act", say9(118, 178, "Hic!")); later(function () { machFace20("mc", ""); setG("act", ""); }, 1300); }
  function lab20(k, y, x) { var c = D20[k], q = Q20[k]; return '<g class="cldn16"><rect x="' + ((x || 300) - 112) + '" y="' + (y || 70) + '" width="224" height="66" rx="16" fill="' + c[2] + '"' + s19(c[1], 4.5) + '/><g transform="translate(' + ((x || 300) - 80) + " " + ((y || 70) + 33) + ')">' + ic20(k, 0.78) + "</g>" + tt9(q[0], (x || 300) + 18, (y || 70) + 31, 27, K19, 800) + tt9(q[1], (x || 300) + 18, (y || 70) + 56, 20, K19, 700) + "</g>"; }
  function term20(t, zh, x, y, w, c) { return '<g class="cldn16"><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="64" rx="16" fill="#fff"' + s19(c || "#1D3F8A", 4.5) + "/>" + tt9(t, x, y + 31, 27, c || "#1D3F8A", 800) + tt9(zh, x, y + 55, 20, K19, 700) + "</g>"; }
  function card20(t, x, y, fs) { var w = Math.max(w14(t, fs) + 34, 92), h = fs * 1.72; return '<rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff"' + s19("#2F5FB8", 4.5) + "/>" + tt9(t, x, y + fs * 0.35, fs, K19, 700); }
  /* ---------- people, pets and things ---------- */
  var F20 = { pink: ["#FF9CC4", "#A81F52", "#FFE1EE"] };
  function at20(x, h, s, y) { return gAt(x, y || 316, s || 1.2, h); }
  function house20(x, y, s) { return gAt(x, y, s || 1, '<rect x="-44" y="-62" width="88" height="62" fill="#FFF3DD"' + s19("#8A5A20", 4) + '/><path d="M-58 -58 L0 -112 L58 -58Z" fill="#E5533D"' + s19("#8E2415", 4) + '/><rect x="-14" y="-38" width="26" height="38" rx="4" fill="#A9714B"' + s19("#5A3410") + '/><rect x="22" y="-46" width="16" height="16" fill="#BFE8FF"' + s19("#8A5A20") + '/><rect x="-37" y="-46" width="16" height="16" fill="#BFE8FF"' + s19("#8A5A20") + "/>"); }
  function run20(h) { return '<path d="M-74 -62 h-30 M-70 -36 h-42 M-74 -10 h-28"' + s19("#fff", 6) + '/><g class="run20">' + h + "</g>"; }
  function jump20(h) { return '<g class="jmp19">' + h + "</g>"; }
  function slp20(o) { o.face = "sleep"; return '<g class="slp19">' + pup20(o) + "</g>" + zz19(34, -96); }
  function play20(o) { o.arm = "up"; return '<g class="sng19">' + pup20(o) + '</g><g class="jmp19">' + gAt(0, -128, 1, ball19(16)) + "</g>"; }
  function bark20(o) { return '<g class="sng19">' + pup20(o) + "</g>" + '<g transform="translate(74 -104)">' + say9(0, 0, "Woof!") + "</g>"; }
  // Mia at her table; hot: steam
  function eat20(hot) { return at20(272, who17("Mia", {}), 1.3, 312) + '<rect x="176" y="258" width="250" height="16" rx="6" fill="#C98A4A"' + s19("#5A3410", 4) + '/><path d="M196 276 V322 M406 276 V322"' + s19("#5A3410", 12) + "/>" + gAt(352, 260, 1.25, soup19(hot ? 1 : undefined)) + '<g class="spo20"><path d="M330 214 L300 206"' + s19("#5B6B86", 6) + '/><ellipse cx="296" cy="205" rx="10" ry="6" fill="#AAB4C6"' + s19("#5B6B86", 3) + "/></g>"; }
  function frogY20(o, x, y, s) { return at20(x || 300, jump20(frog20(o || {})), s || 1.35, y || 312); }
  function pool20(o) { return at20(300, '<g class="sng19">' + gAt(0, 4, 1, frog20(o)) + "</g>" + gAt(0, 14, 1, pool19(170)), 1.35, 300); }
  function pondS20(o) { return at20(330, '<g class="sng19">' + frog20(o) + "</g>", 1.35, 282) + wav20(330, 280); }
  function wav20(x, y) { return '<path d="M' + (x - 64) + " " + (y - 6) + " q16 -11 32 0 t32 0 t32 0 t32 0 Q" + (x + 50) + " " + (y + 22) + " " + x + " " + (y + 22) + " Q" + (x - 50) + " " + (y + 22) + " " + (x - 64) + " " + (y - 6) + 'Z" fill="#6DC1F5"/><path d="M' + (x - 64) + " " + (y - 6) + ' q16 -11 32 0 t32 0 t32 0 t32 0" fill="none"' + s19("#1D6FB0", 3.5) + "/>"; }
  function bird20() { return at20(300, bird16({ v: 0, stand: 1 }), 2.1, 256) + note19(388, 168, "#8C5BD9", 1.3) + note19(424, 206, "#E5533D", 1.1); }
  function dawn20() { return scene20("garden").replace("#BFE8FF", "#FFD9B0").replace(/<circle cx="528"[^>]*>/, '<g class="rise20"><circle cx="440" cy="158" r="44" fill="#FFB52E"' + s19("#D9720A", 5) + '/><path d="M440 98 V82 M392 116 L380 104 M488 116 L500 104 M376 158 H360 M504 158 H520"' + s19("#F28A1C", 7) + "/></g>"); }
  // the boy with his book; bed: he sits in the bed
  function boy20(s, bed) { return bed ? at20(452, who17("Ben", {}), 0.8, 262) + at20(470, bedF20(), 1, 300) + at20(450, book20(), 0.8, 228) : at20(262, who17("Ben", {}) + gAt(0, -38, 1, book20()), s); }
  /* ---------- the box and its card ---------- n: details that can be read; its: the cream can be wiped */
  var C20 = [["tiny", "kind"], ["to the party", "where"], ["at night", "when"]];
  function wish20(n, y) {
    var fs = 25, a = w14("A", fs), Y = [y || 34, (y || 34) + 42], g = fs * 0.27, w = C20.map(function (c) { return w14(c[0], fs) + fs * 0.92 + 18; }), d = w14("dragon comes", fs), W1 = a + g + w[0] + g + d, W2 = w[1] + g + w[2] + 8, B = Math.max(W1, W2) + 40, X = [300 - W1 / 2 + a + g, 300 - W2 / 2, 300 - W2 / 2 + w[1] + g], h, i;
    h = '<g id="wc"><rect x="' + (300 - B / 2) + '" y="' + (Y[0] - 25) + '" width="' + B + '" height="92" rx="16" fill="#fff"' + s19(K19, 4.5) + "/>" + tt9("A", 300 - W1 / 2 + a / 2, Y[0] + 9, fs) + tt9("dragon comes", X[0] + w[0] + g + d / 2, Y[0] + 9, fs) + tt9(".", 300 + W2 / 2, Y[1] + 9, fs) + "</g>";
    for (i = 0; i < 3; i++) { var yy = Y[i ? 1 : 0]; h += '<g id="wd' + i + '" class="dt20" ' + (i < n ? "" : 'visibility="hidden"') + '><rect x="' + X[i] + '" y="' + (yy - 17) + '" width="' + w[i] + '" height="34" rx="10" fill="' + D20[C20[i][1]][2] + '"' + s19(D20[C20[i][1]][1], 3) + '/><g transform="translate(' + (X[i] + 18) + " " + yy + ')">' + ic20(C20[i][1], 0.33) + "</g>" + tt9(C20[i][0], X[i] + 11 + fs * 0.92 + (w[i] - fs * 0.92 - 18) / 2, yy + 9, fs) + "</g>"; }
    for (i = n; i < 3; i++) h += '<g id="cr' + i + '"><g>' + cream20("cm" + i, X[i] + w[i] / 2 + (i ? 0 : 2), Y[i ? 1 : 0], w[i] - (i ? 2 : 8)) + "</g></g>";
    return h;
  }
  function box20(o, x, s, y) { o = o || {}; return gAt(x || 300, y || 318, s || 1.25, boxL20("bx", o)); }
  function boxL20(id, o) {
    var h = wbox20(id, { smoke: o.smoke, lock: o.lock });
    if (o.paw) h = h.replace(/<\/g><\/g>$/, '<g id="' + id + 'P"><g class="paw20"><path d="M30 -108 V-84 H58 V-108Z" fill="#8C5BD9"' + s19("#43208A", 3.5) + '/>' + [32, 44, 56].map(function (x) { return '<path d="M' + (x - 4) + ' -72 L' + x + ' -62 L' + (x + 4) + ' -72Z" fill="#FFF3DD"' + s19("#43208A", 2.4) + '/><circle cx="' + x + '" cy="-78" r="8.500" fill="#8C5BD9"' + s19("#43208A", 3) + "/>"; }).join("") + '<path d="M32 -106 V-82 H56 V-106Z" fill="#8C5BD9"/></g></g></g></g>');
    h = h.replace('<rect x="-68" y="-104" width="136" height="104"', '<path d="M-66 -104 L-54 -122 H54 L66 -104Z" fill="#8A0F4B"' + s19("#8A0F4B", 5) + '/><rect x="-68" y="-104" width="136" height="104"'); if (o.open) h = h.replace('class="lid20"', 'visibility="hidden"');
    return h;
  }
  function shake20(on) { cls("bxB", "shk20", on !== false); }
  function WIPE20(key, en, zh, n, ok, okzh, then) {
    return [key, en, zh, function () { ring20("party", box20({ paw: n > 0 }), { its: wish20(n), mx: 80, ms: 0.9, bx: 512, bs: 0.72 }); shake20(); },
      { act9: "pull", sel: "cr" + n, hint: "Wipe off the cream: tap it <small>点一下奶油，把它擦掉</small>", doit: function () { $("wd" + n).setAttribute("visibility", "visible"); cls("cm" + n, "on"); SFX.splat(); later(function () { rm("cr" + n); SFX.chime(); sparkle(n === 0 ? 270 : n === 1 ? 250 : 380, n ? 76 : 34, true); }, 620); return 900; }, onOk: function () { var m = {}; m["wd" + n] = C20[n][0]; light20(key + "ok", m); if (then) then(); H9(key + "ok", 900); }, ok: [key + "ok", ok, okzh] }];
  }
  /* ---------- the votes ---------- */
  function mask20(i) { return i ? '<circle r="38" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><circle cx="-13" cy="-8" r="6" fill="#1E2A4A"/><circle cx="13" cy="-8" r="6" fill="#1E2A4A"/><path d="M-19 9 Q0 32 19 9Z" fill="#8E2415"' + s19(K19) + '/><circle cx="-26" cy="6" r="6" fill="#FF9CA8"/><circle cx="26" cy="6" r="6" fill="#FF9CA8"/>' : '<circle r="38" fill="#FF8A5B"' + s19("#8E2415", 4) + '/><path d="M-23 -20 L-5 -11 M23 -20 L5 -11"' + s19(K19, 5) + '/><circle cx="-13" cy="-5" r="5.500" fill="#1E2A4A"/><circle cx="13" cy="-5" r="5.500" fill="#1E2A4A"/><path d="M-23 11 H23 L19 25 L12 13 L6 27 L0 13 L-6 27 L-12 13 L-19 25Z" fill="#fff"' + s19(K19) + "/>"; }
  function vote20(i, on) { var x = i ? 498 : 102; return '<rect x="' + (x - 74) + '" y="112" width="148" height="142" rx="18" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + gAt(x, 166, 1.05, mask20(i)) + tt9(["scary", "friendly"][i], x, 240, 29, K19, 800); }
  function VOTE20(key, en, zh, n, ok, okzh) {
    return [key, en, zh, function () { var g = gget19(); if (!n) g = null; ring20("party", box20({ paw: n > 0 }, 300, 1.15), { its: "<g pointer-events=\"none\">" + wish20(n) + "</g>" + itm("p0", vote20(0, g === 0)) + itm("p1", vote20(1, g === 1)), mx: 40, bx: 562 }); shake20(); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); [0, 1].forEach(function (j) { $("p" + j).firstChild.innerHTML = vote20(j, i === j); }); SFX.pop(); sparkle(i ? 498 : 102, 170, true); return ok ? 500 : 1300; }, onOk: function () { H9(key + "ok", 300); }, ok: ok ? [key + "ok", ok, okzh] : null }];
  }
  var WHY20 = null, X20 = [106, 300, 494], Y20 = ["to see the stars", "to light candles", "to sleep"];
  function why20(i, on) { var x = X20[i], a = i === 0 ? stars20().replace(/<circle cx="5[^>]*>/g, "") : ""; return '<rect x="' + (x - 88) + '" y="112" width="176" height="132" rx="18" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + '/><svg x="' + (x - 78) + '" y="122" width="156" height="84" viewBox="0 0 156 84"><rect width="156" height="84" rx="10" fill="' + (i === 1 ? "#FFE9F1" : "#27306B") + '"/>' + (i === 0 ? '<g transform="translate(4 -4) scale(.3)">' + "" + "</g>" + [[26, 24], [60, 50], [92, 20], [126, 46], [38, 66], [104, 68]].map(function (p) { return '<path transform="translate(' + p[0] + " " + p[1] + ') scale(1.5)" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z" fill="#FFE98A"/>'; }).join("") : i === 1 ? gAt(78, 80, 0.78, cake20(1)) : gAt(76, 80, 0.7, bed20() + bedF20()) + '<g transform="translate(58 34)">' + tt9("Z", 0, 0, 22, "#FFE98A", 800) + tt9("z", 17, -8, 17, "#FFE98A", 800) + "</g>") + "</svg>" + tt9(Y20[i], x, 232, 21, K19, 700); }
  /* ---------- one detail goes into the sentence ----------
     d = { t0, t1: the sentence before and after, t2: [after wrong pick i; null: the machine hiccups and throws it out], s0, s1, s2: [place, drawing, poofs], tap: the child taps (does not drag), wish: Mia's picture } */
  function wishP20(p, h, vb, up) { return '<g transform="translate(0 ' + (up ? -114 : 0) + ')"><rect x="410" y="126" width="180" height="126" rx="14" fill="#fff"' + s19("#D6247A", 5) + '/><svg x="419" y="135" width="162" height="88" viewBox="' + (vb || "145 144 320 174") + '" preserveAspectRatio="xMidYMid slice">' + place20(p) + h + "</svg>" + tt9("Mia’s wish", 500, 244, 19, "#8A0F4B", 800) + "</g>"; }
  function ASK20(key, en, zh, d, ws, ans, ok, okzh, nos) {
    var n = ws.length, C = n === 1 ? [[300, 106]] : n === 2 ? [[200, 106], [400, 106]] : [[118, 100], [300, 100], [482, 100]], fs = 28;
    ws.forEach(function (w, i) { return w; });
    function P(s, q) { pic20(s[0], s[1], s[2], q); }
    return [key, en, zh, function () {
      ring20(d.s0[0], d.s0[1], { mach: d.mach !== 0, t: d.t0, mo: d.mo, bolt: d.bolt, act: d.wish || "", bs: d.wish ? 0.4 : 0, its: ws.map(function (w, i) { return itm("w" + i, card20(w, C[i][0], C[i][1], fs)); }).join("") }); if (d.on) d.on(); if (!d.tap && n > 1) return;
    },
      { act9: "car", tp: !!d.tap, items: ws.map(function (w, i) { return "w" + i; }), ans: ans, r: 80, at0: d.tap ? null : function () { sen20(d.t0); var s = POS20.slot; return ws.map(function (w, i) { return [s[0] - C[i][0], s[1] - C[i][1]]; }); },
        hint: d.tap ? "Tap the right detail <small>点正确的细节</small>" : n === 1 ? "Drag it to the red <b>?</b>, or tap it <small>拖到红色的问号上，也可以直接点</small>" : "Drag the right detail to the red <b>?</b>, or tap it <small>把正确的细节拖到红色的问号上，也可以直接点</small>",
        good: function () { ws.forEach(function (w, i) { $("w" + i).style.visibility = "hidden"; }); top20(d.t1); SFX.click(); machFace20("mc", "work"); SFX.whir(); later(function () { machFace20("mc", ""); P(d.s1); SFX.chime(); if (d.sfx) d.sfx(); }, 650); return 1300; },
        bad: function (i) {
          if (!d.t2[i]) { hic20(); later(function () { var e = $("w" + i); e.style.transition = "transform 420ms ease-out"; e.style.transform = "translate(0px,0px)"; SFX.boing(); }, 260); return 500; }
          $("w" + i).style.visibility = "hidden"; top20(d.t2[i]); machFace20("mc", "work"); light20(key + "no" + i, { dt0: ws[i] }, 900); later(function () { P(d.s2[i]); machFace20("mc", ""); }, 450); return 900; },
        back: function (i) { if (!d.t2[i]) return; $("w" + i).style.visibility = ""; top20(d.t0); P(d.s0, 1); },
        onOk: function () { var m = {}, k = 0; d.t1.forEach(function (t) { if (typeof t !== "string") m["dt" + k++] = t[0]; }); light20(key + "ok", m); if (d.onOk) d.onOk(); H9(key + "ok", d.hold == null ? 900 : d.hold); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- one word, and more than one place to put it: drag it, or tap a place ---------- d = { t0 (with "+"), w: [word, kind], need, t1, s0, s1 } */
  function SPOT20(key, en, zh, d, ok, okzh, nos) {
    return [key, en, zh, function () { ring20(d.s0[0], d.s0[1], { mach: 1, its: '<g id="sb"></g><g id="cmg"></g>' }); setG("ui", ""); setG("sb", sen20(d.t0)); },
      { act9: "spot", d: d, key: key, hint: "Drag <b>" + d.w[0] + "</b> to a <b>+</b>, or tap a <b>+</b> <small>把 " + d.w[0] + " 拖到一个加号上，也可以直接点加号</small>",
        good: function () { setG("sb", ""); setG("cmg", ""); top20(d.t1); SFX.click(); machFace20("mc", "work"); SFX.whir(); later(function () { machFace20("mc", ""); pic20(d.s1[0], d.s1[1], d.s1[2]); SFX.chime(); }, 650); return 1300; },
        onOk: function () { var m = {}, k = 0; d.t1.forEach(function (t) { if (typeof t !== "string") m["dt" + k++] = t[0]; }); light20(key + "ok", m); H9(key + "ok", 900); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  function spotTask20(q, cb) {
    var my = run, busy = false, re = false, d = q.d, off = {}, B = [300, 112], N, T;
    sen20(d.t0); N = POS20.plus; T = window.__t = { kind: "spot", ready: true, ids: N.map(function (x, i) { return i; }), need: [d.need] };
    setG("cmg", '<g id="cmd" class="mvT grabT wig9" style="transform:translate(0px,0px)"><g>' + card20(d.w[0], B[0], B[1], 29) + "</g></g>");
    function hint() { chEl.innerHTML = '<div class="taphint">👆 ' + q.hint + "</div>"; } hint();
    function to(i) { return [N[i][0] - B[0], N[i][1] - B[1]]; }
    function mv(x, y, ms) { var e = $("cmd"); e.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; e.style.transform = "translate(" + x + "px," + y + "px)"; }
    function put(i, near) {
      if (re) { re = false; player.pause(); LITK = ""; if (player.onended) player.onended(); }
      busy = true; T.ready = false; chEl.innerHTML = ""; $("cmd").classList.remove("wig9"); var p = to(i); mv(p[0], p[1], near ? 140 : 420);
      later(function () {
        if (i === d.need) { SFX.ding(); finish9(q, my, q.good(), cb); return; }
        hic20(); later(function () { mv(0, 0, 420); SFX.boing(); }, 240); var no = q.nos[i]; caption(no[1], no[2]);
        wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; off[i] = 1; $("g" + i).classList.add("offT"); wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; $("cmd").classList.add("wig9"); hint(); re = true; say(q.ask[0], function () { re = false; }); }, 400); }); }, 600);
      }, near ? 170 : 440);
    }
    N.forEach(function (x, i) { var g = $("g" + i); g.classList.add("grabT"); g.addEventListener("pointerdown", function (ev) { if (busy || paused || off[i] || my !== run) return; ev.preventDefault(); put(i, false); }); });
    $("cmd").addEventListener("pointerdown", function (ev) {
      if (busy || paused || my !== run) return; ev.preventDefault(); var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0; $("cmd").classList.remove("wig9");
      function m2(m) { dx = (m.clientX - sx) * k; dy = (m.clientY - sy) * k; mv(dx, dy, 0); }
      function up() { document.removeEventListener("pointermove", m2); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (my !== run || busy) return; var b = -1, bd = 66; N.forEach(function (x, i) { if (off[i]) return; var p = to(i), z = Math.sqrt((dx - p[0]) * (dx - p[0]) + (dy - p[1]) * (dy - p[1])); if (z < bd) { bd = z; b = i; } }); if (b >= 0) put(b, true); else { mv(0, 0, 300); if (Math.abs(dx) + Math.abs(dy) > 7) SFX.whoosh(); $("cmd").classList.add("wig9"); } }
      document.addEventListener("pointermove", m2); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  function act9Task(q, cb) { return q.act9 === "pull" ? pullTask(q, cb) : q.act9 === "spot" ? spotTask20(q, cb) : carTask(q, cb); }
  /* ---------- the lever: three pulls, three dogs ---------- */
  function LEVER20(key, en, zh, i, ok, okzh) {
    var D = [at20(300, pup20({ arm: "wave", stripes: 1 }), 1.25), at20(300, pup20({ c: "P", arm: "wave" }), 1.25), at20(290, pup20({ arm: "wave", c: "B" }), 2.3, 326)], before = i ? D[i - 1] : "";
    return [key, en, zh, function () { ring20("party", house20(432, 262) + '<g id="dg">' + before + "</g>", { mach: 1, cs: 0.74, cx: 76, t: ["A dog comes to the party", "."] }); setG("its", '<g id="lv"><circle cx="132" cy="210" r="44" fill="#fff" fill-opacity="0"/></g>'); setG("act", '<g id="arr20">' + arrowDn(133, 184) + "</g>"); },
      { act9: "pull", sel: "lv", hint: "Pull the lever: tap it <small>点一下拉杆</small>", doit: function () { setG("act", ""); pull20("mc"); SFX.press(); later(function () { machFace20("mc", "work"); SFX.whir(); }, 300); later(function () { pull20("mc", false); machFace20("mc", ""); setG("dg", D[i]); poofs20([i === 2 ? [290, 210, 2.6] : [300, 250, 1.7]]); if (i === 2) { SFX.stomp(); cls("wld", "boom19"); } else SFX.boing(); }, 1050); return 1500; }, onOk: function () { H9(key + "ok", i === 2 ? 900 : 350); }, ok: [key + "ok", ok, okzh] }];
  }
  /* ---------- the rest: be a frog ---------- */
  var DONE20 = false;
  function fro20(k) {
    if (k === 2) { setG("wld", scene20("pond")); setG("grp", "<g>" + at20(330, jump20(frog20({ arm: "up" })), 1.5, 292) + wav20(330, 292) + "</g>"); SFX.splash(); }
    else { setG("wld", scene20("garden")); setG("grp", "<g>" + at20(300, '<g class="sng19">' + frog20({ arm: k ? "up" : "" }) + "</g>", k ? 2.5 : 0.5, 318) + "</g>"); (k ? SFX.stomp : SFX.squeak)(); }
    setG("ui", '<g class="pop"><rect x="110" y="8" width="380" height="62" rx="20" fill="#fff"' + s19(K19, 5) + "/>" + tt9(["Be a tiny frog!", "Be a huge frog!", "Jump in the pond!"][k], 300, 51, 36, K19, 800) + "</g>");
  }
  function REST20(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      ring20("garden", at20(300, frog20({ arm: "wave" }), 1.4)); saveAt(scene + 1); var my = run; DONE20 = false;
      function f(k) { return function () { if (my === run && !DONE20 && window.__key === key) fro20(k); }; }
      atW(key, "tiny", f(0), 1, -300); atW(key, "huge", f(1), 1, -300); atW(key, "jump", f(2), 1, -100);
      (function go(k, t) { later(function () { if (DONE20 || window.__key !== key) return; fro20(k); go((k + 1) % 3, 3600); }, t); })(0, (DUR[key] || 9000) + 1800);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE20 = true; fro20(2); setG("ui", ""); return 500; } }];
  }
  /* ---------- the quiz with three pictures ---------- */
  var PX20 = [104, 300, 496];
  function pict20(i, p, h, st) { return '<rect x="' + (PX20[i] - 92) + '" y="84" width="184" height="142" rx="14" fill="#fff"' + s19(st || K19, st ? 7 : 5) + '/><svg x="' + (PX20[i] - 84) + '" y="92" width="168" height="126" viewBox="110 74 340 255">' + place20(p) + h + "</svg>"; }
  /* ---------- the night of the party ---------- o: open, lit, dragon */
  function cakeN20(lit) { return '<g id="ck">' + at20(392, cake20(lit), 1.05, 318) + '<rect x="326" y="206" width="132" height="120" fill="#fff" fill-opacity="0"/></g>'; }
  function drg20(x, y, o) { return '<g id="drg" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="drgi">' + dr20(o) + "</g></g>"; }
  function dr20(o) { o = o || {}; o.fly = 1; return gAt(0, 0, 0.56, drag20(o).replace('class="fly19"', o.fire ? "" : 'class="hov20"')); }
  var NB20 = { mx: 48, ms: 0.62, bx: 560, bs: 0.52 };
  function night20(o, z) { ring20("party night", box20({ smoke: o.open ? 0 : 1, lock: o.open ? 0 : 1, paw: o.open ? 0 : 1, open: o.open }, 176, 1.05) + at20(494, who17("Mia", { arm: o.arm || "" }), 1.15) + cakeN20(o.lit) + (o.dr ? drg20(o.dr[0], o.dr[1], {}) : ""), NB20); }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : null; }
  /* ---------- the picture on the start screen ---------- */
  function hero20() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="50 0 500 330">' + scene20("party") + gAt(166, 312, 1.02, kill19(mach20("h", {}))) + gAt(346, 314, 1.25, '<g class="shk20">' + kill19(wbox20("hb", {})) + "</g>") + kill19(mo(252, 326, 0.84)) + kill19(prof(486, 322, 0.86)) + "</svg></svg>"; }
  /* ===================== The Mixed-Up Map: shared by the lesson and the games (needs herd, mirror, camp, circus and wish .js) =====================
     The same words in a new order: who comes first matters; a time or a place can move to the front as one group. */
  B19.dogC = ["#F7A23B", "#8A4B0C", "#FFE6C2"];
  // blocks: who (red), do (blue), to = the one it happens to (yellow), when (purple), where (green)
  var D21 = { who: ["#E5533D", "#8E2415", "#FFE6DD"], act: ["#2F6FD6", "#1D3F8A", "#DDEAFF"], to: ["#E0A100", "#8A5A08", "#FFF3C4"], when: D20.when, where: D20.where };
  function cat21(o) { return perf19("dogC", o || {}).replace(/<path d="M-16 -95 Q-34[^>]*>/, '<path d="M-21 -84 L-22 -112 L-5 -99Z M21 -84 L22 -112 L5 -99Z" fill="#F7A23B"' + s19("#8A4B0C") + '/><path d="M-17 -94 L-17 -104 L-10 -98Z M17 -94 L17 -104 L10 -98Z" fill="#FFC7D6"/>') + '<path d="M-13 -74 L-29 -78 M-13 -70 L-29 -68 M13 -74 L29 -78 M13 -70 L29 -68"' + s19("#8A4B0C", 2.200) + '/><path d="M-5 -100 v8 M0 -101 v9 M5 -100 v8"' + s19("#8A4B0C", 3) + "/>"; }
  // a pirate hat on any head; (0, 0) = the top of the head
  function phat21(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-34 4 Q-30 -16 -14 -18 Q0 -36 14 -18 Q30 -16 34 4 Q0 -8 -34 4Z" fill="#1E2A4A"' + s19("#0B1226") + '/><path d="M-31 2 Q0 -10 31 2" fill="none"' + s19("#FFD84D", 3.500) + '/><path d="M0 -24 L2.600 -17 L10 -17 L4 -12.500 L6 -5.500 L0 -9.600 L-6 -5.500 L-4 -12.500 L-10 -17 L-2.600 -17Z" fill="#fff"/></g>'; }
  /* ---------- the parrot; feet at (0, 0), about 92 high; o: fly (wings beat), face "o" | "sleep", up (wings up), hat, beak: html held in the beak ---------- */
  function parr21(o) {
    o = o || {}; var K = "#8E1B12", R = "#EF4B3A", st = s19(K), w = function (d) { return '<g transform="translate(' + d * 19 + ' -52) scale(' + d + ' 1)"><g class="' + (o.fly ? "pfl21" : "") + '"' + (o.up ? ' transform="rotate(-112)"' : "") + '><path d="M-2 -8 Q18 -6 20 14 Q22 34 8 46 Q2 40 0 34 Q-6 26 -6 12Z" fill="#2F6FD6"' + s19("#1D3F8A") + '/><path d="M-1 -6 Q12 -4 15 8 Q8 16 -4 12Z" fill="#FFD84D"' + s19("#8A5A08", 2.400) + '/><path d="M6 20 Q9 30 6 38 M13 18 Q16 28 13 36" fill="none"' + s19("#1D3F8A", 2.400) + "/></g></g>"; };
    return '<path d="M-7 -14 Q-10 14 -3 26 Q3 20 0 -8Z" fill="#2F6FD6"' + s19("#1D3F8A") + '/><path d="M7 -14 Q10 14 3 26 Q-3 20 0 -8Z" fill="#FFD84D"' + s19("#8A5A08") + "/>" + (o.fly || o.up ? w(-1) + w(1) : "") + '<path d="M-17 -60 Q-26 -30 -14 -10 Q0 0 14 -10 Q26 -30 17 -60Z" fill="' + R + '"' + st + '/><path d="M-9 -48 Q-13 -26 -7 -14 Q0 -9 7 -14 Q13 -26 9 -48Z" fill="#FFB3A3"/><path d="M-12 -4 v6 M-6 -4 v7 M12 -4 v6 M6 -4 v7"' + s19("#8A5A08", 5) + "/>" + (o.fly || o.up ? "" : w(-1) + w(1)) + '<path d="M-6 -94 Q-14 -108 -20 -104 Q-14 -98 -10 -90Z M0 -96 Q-2 -114 -8 -112 Q-6 -104 -4 -94Z M5 -95 Q10 -110 5 -112 Q0 -106 0 -96Z" fill="#FFD84D"' + s19("#8A5A08", 2.600) + '/><circle cy="-76" r="21" fill="' + R + '"' + st + '/><path d="M-17 -82 Q-14 -94 -2 -88 Q-2 -70 -8 -68 Q-18 -70 -17 -82Z M17 -82 Q14 -94 2 -88 Q2 -70 8 -68 Q18 -70 17 -82Z" fill="#fff"/>' + (o.face === "sleep" ? '<path d="M-14 -80 q5 5 10 0 M4 -80 q5 5 10 0" fill="none"' + s19(K19, 3) + "/>" : '<g class="cblink">' + eye16(-8, -81, 4) + eye16(8, -81, 4) + "</g>") + (o.face === "o" ? '<path d="M-10 -72 Q0 -84 10 -72 Q4 -68 0 -66 Q-4 -68 -10 -72Z" fill="#FFB020"' + s19("#8A4B0C") + '/><path d="M-6 -62 Q0 -50 6 -62 Q0 -66 -6 -62Z" fill="#D98A0A"' + s19("#8A4B0C") + "/>" : '<path d="M-10 -73 Q0 -84 10 -73 Q8 -60 0 -54 Q-8 -60 -10 -73Z" fill="#FFB020"' + s19("#8A4B0C") + '/><path d="M-7 -67 Q0 -62 7 -67" fill="none"' + s19("#8A4B0C", 2.400) + "/>") + (o.hat ? phat21(0, -92, 0.72) : "") + (o.beak ? gAt(0, -56, 1, o.beak) : "");
  }
  /* ---------- sea animals; foot or middle at (0, 0) ---------- */
  function fish21(o) { o = o || {}; var C = o.c || "#5CC48A", K = o.k || "#1A6B48", st = s19(K); return '<path d="M-40 -38 L-66 -60 Q-58 -36 -66 -14Z" fill="' + C + '"' + st + '/><path d="M-10 -62 Q8 -84 24 -62Z M-6 -16 Q6 2 18 -14Z" fill="' + C + '"' + st + '/><path d="M-46 -38 Q-20 -72 16 -66 Q50 -58 52 -38 Q50 -16 16 -10 Q-20 -6 -46 -38Z" fill="' + C + '"' + st + '/><path d="M-18 -50 q8 6 0 13 M-4 -52 q9 8 0 18 M-18 -32 q8 5 0 9" fill="none"' + s19(K, 2.600) + '/><circle cx="26" cy="-46" r="9" fill="#fff"' + s19(K, 2.400) + '/><g class="cblink">' + eye16(28, -46, 4) + "</g>" + (o.face === "o" ? '<ellipse cx="45" cy="-30" rx="5" ry="6" fill="#8E2415"' + s19(K19, 2.400) + "/>" : '<path d="M50 -34 Q42 -22 30 -26" fill="none"' + s19(K19, 3) + "/>"); }
  function crab21(o) { o = o || {}; var C = "#FF7A4D", K = "#9C2F0C", st = s19(K), y = o.arm === "up" ? -62 : -40; return '<path d="M-26 -14 L-42 -2 M-20 -8 L-32 4 M26 -14 L42 -2 M20 -8 L32 4"' + s19(K, 6) + '/><path d="M-28 -26 L-42 ' + (y + 6) + " M28 -26 L42 " + (y + 6) + '"' + s19(K, 7) + '/><g fill="' + C + '"' + st + '><path d="M-44 ' + (y + 4) + " q-18 -6 -10 -24 q4 10 10 8 q0 -8 8 -12 q8 20 -8 28Z M44 " + (y + 4) + " q18 -6 10 -24 q-4 10 -10 8 q0 -8 -8 -12 q-8 20 8 28Z\"/></g><path d=\"M-10 -38 V-52 M10 -38 V-52\"" + s19(K, 5) + '/><ellipse cy="-22" rx="34" ry="21" fill="' + C + '"' + st + '/><circle cx="-10" cy="-55" r="8" fill="#fff"' + st + '/><circle cx="10" cy="-55" r="8" fill="#fff"' + st + '/><g class="cblink">' + eye16(-9, -55, 4) + eye16(11, -55, 4) + "</g>" + (o.face === "o" ? '<ellipse cy="-18" rx="6" ry="6" fill="#8E2415"' + s19(K19, 2.400) + "/>" : '<path d="M-11 -22 Q0 -9 11 -22" fill="none"' + s19(K19, 3) + "/>"); }
  function octo21(o) { o = o || {}; var C = "#B07AE8", K = "#4E2A94", st = s19(K); return '<g fill="none">' + [[-30, -44], [-14, -18], [14, 18], [30, 44]].map(function (p, i) { var d = "M" + p[0] * 0.6 + " -20 Q" + p[0] + " 8 " + p[1] + " -4"; return '<path d="' + d + '"' + s19(K, 15) + '/><path d="' + d + '"' + s19(C, 9) + "/>"; }).join("") + '</g><path d="M-30 -20 Q-38 -78 0 -80 Q38 -78 30 -20 Q0 -10 -30 -20Z" fill="' + C + '"' + st + '/><circle cx="-11" cy="-50" r="9" fill="#fff"' + s19(K, 2.400) + '/><circle cx="11" cy="-50" r="9" fill="#fff"' + s19(K, 2.400) + '/><g class="cblink">' + eye16(-10, -49, 4) + eye16(12, -49, 4) + "</g>" + (o.ink ? '<ellipse cy="-30" rx="7" ry="6" fill="#1E2A4A"/>' : '<path d="M-9 -34 Q0 -24 9 -34" fill="none"' + s19(K19, 3) + "/>") + '<circle cx="-21" cy="-38" r="4.500" fill="#FF9CC4"/><circle cx="21" cy="-38" r="4.500" fill="#FF9CC4"/>'; }
  function ink21() { return '<g class="ink21" fill="#1E2A4A"><path d="M0 0 Q-60 -14 -66 -48 Q-46 -80 -14 -66 Q14 -92 42 -66 Q76 -60 66 -26 Q52 2 0 0Z"/><circle cx="-84" cy="-24" r="9"/><circle cx="84" cy="-58" r="10"/><circle cx="8" cy="-104" r="8"/></g>'; }
  function shark21(o) { o = o || {}; var st = s19("#33476B"); return '<path d="M-46 0 Q-44 -60 6 -66 Q40 -66 56 -34 Q40 -30 34 -22 Q50 -18 52 -8 L44 0Z" fill="#8FA4C4"' + st + '/><path d="M-20 -52 L-24 -88 L8 -64Z" fill="#8FA4C4"' + st + '/><path d="M34 -22 L52 -32 L50 -10Z" fill="#8E2415"/><path d="M36 -26 l4 7 l4 -10 l4 8 l4 -11" fill="#fff"' + s19("#33476B", 2) + '/><circle cx="22" cy="-48" r="8" fill="#fff"' + s19("#33476B", 2.400) + '/><g class="cblink">' + eye16(24, -48, 4) + "</g>"; }
  /* ---------- treasure chest; foot at (0, 0), 120 × 96. #idL the lid (class on: opens), #idG the gold (shown with class on) ---------- */
  function coin21(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFD84D"' + s19("#A8620A", 2.600) + '/><circle cx="' + x + '" cy="' + y + '" r="' + r * 0.5 + '" fill="#FFB020"/>'; }
  function gold21() { var h = "", i; for (i = 0; i < 9; i++) h += coin21(-42 + i * 10.500, -58 - (i % 3) * 6 - (i > 2 && i < 6 ? 8 : 0), 10); return h + '<path d="M-6 -90 L6 -90 L12 -80 L0 -66 L-12 -80Z" fill="#6DC1F5"' + s19("#1D6FB0", 2.600) + "/>"; }
  function chest21(id, o) {
    o = o || {}; var W = "#B5713A", K = "#5A3410"; return '<g id="' + id + '"><path d="M-60 -52 H60 L56 -34 H-56Z" fill="#3A200C"/><path d="M-57 -50 L-55 -78 Q-50 -88 -40 -88 H40 Q50 -88 55 -78 L57 -50Z" fill="#3A200C"' + s19(K, 3) + '/><g id="' + id + 'G" class="gld21' + (o.open ? " on" : "") + '">' + gold21() + '</g><rect x="-60" y="-52" width="120" height="52" rx="6" fill="' + W + '"' + s19(K, 5) + '/><path d="M-58 -28 H58"' + s19(K, 3) + '/><path d="M-46 -52 V0 M46 -52 V0"' + s19("#8A5A08", 12) + '/><path d="M-46 -51 V-1 M46 -51 V-1"' + s19("#FFD84D", 7) + '/><g id="' + id + 'L" class="lid21' + (o.open ? " on" : "") + '"><path d="M-62 -52 Q-62 -92 -34 -94 H34 Q62 -92 62 -52Z" fill="#C98548"' + s19(K, 5) + '/><path d="M-46 -54 Q-46 -84 -38 -93 M46 -54 Q46 -84 38 -93" fill="none"' + s19("#FFD84D", 7) + '/></g><g transform="translate(0 -46)"><rect x="-13" y="-12" width="26" height="28" rx="6" fill="#FFD84D"' + s19("#8A5A08", 3.500) + '/><circle cy="-1" r="4" fill="#5A3410"/><path d="M0 0 V8"' + s19(K, 3.500) + "/></g></g>";
  }
  // a cloth that hides the chest; class on: pulled away
  function cloth21(id) { return '<g id="' + id + '" class="clo21"><path d="M-74 5 Q-78 -60 -63 -97 Q0 -109 63 -97 Q78 -60 74 5 Q60 -3 48 5 Q36 -3 24 5 Q12 -3 0 5 Q-12 -3 -24 5 Q-36 -3 -48 5 Q-60 -3 -74 5Z" fill="#4FA3F0"' + s19("#1D4F8F", 5) + '/><path d="M-44 -90 Q-54 -50 -48 -10 M-12 -98 Q-14 -50 -10 -12 M28 -98 Q34 -50 28 -12 M54 -88 Q62 -50 60 -12" fill="none"' + s19("#1D4F8F", 3) + '/><circle cx="-30" cy="-54" r="6" fill="#fff"/><circle cx="8" cy="-70" r="6" fill="#fff"/><circle cx="12" cy="-34" r="6" fill="#fff"/><circle cx="44" cy="-54" r="6" fill="#fff"/></g>'; }
  /* ---------- the map, 300 × 180, middle at (0, 0); three torn pieces #id0 #id1 #id2; have: how many are there (class on shows one) ---------- */
  function map21(id, have) {
    var E = ["M-150 -90 H-54 L-44 -60 L-58 -30 L-42 0 L-56 34 L-44 62 L-52 90 H-150Z", "M-54 -90 H50 L60 -58 L44 -24 L58 6 L46 40 L58 66 L50 90 H-52 L-44 62 L-56 34 L-42 0 L-58 -30 L-44 -60Z", "M50 -90 H150 V90 H50 L58 66 L46 40 L58 6 L44 -24 L60 -58Z"],
      A = ['<path d="M-136 40 Q-100 4 -64 40Z" fill="#9BDB7A"' + s19("#4E7A2A") + '/><path d="M-100 24 Q-104 -6 -96 -24"' + s19("#8A5A20", 6) + ' fill="none"/><path d="M-96 -26 Q-118 -38 -126 -22 M-96 -26 Q-104 -48 -118 -46 M-96 -26 Q-84 -46 -72 -36 M-96 -26 Q-78 -28 -72 -14"' + s19("#2F8A3A", 6) + ' fill="none"/><path d="M-138 62 q8 -6 16 0 t16 0 t16 0" fill="none"' + s19("#3E8FC4", 3.500) + "/>", '<path d="M-48 14 Q-10 -34 14 6 Q26 30 46 8" fill="none"' + s19("#E5533D", 5) + '/><path d="M-30 58 q8 -6 16 0 t16 0 M-4 -52 q8 -6 16 0 t16 0" fill="none"' + s19("#3E8FC4", 3.500) + '/><g transform="translate(-22 -48) scale(.34)">' + shark21() + "</g>", '<g transform="translate(102 34)"><path d="M0 0 V-74"' + s19("#8A5A20", 5) + '/><path d="M4 -70 Q34 -52 6 -18Z M-4 -64 Q-28 -46 -6 -20Z" fill="#fff"' + s19("#5A3410") + '/><path d="M-38 -4 H38 L26 20 H-26Z" fill="#B5713A"' + s19("#5A3410") + '/></g><path d="M92 26 L112 46 M112 26 L92 46"' + s19("#E5533D", 8) + '/><path d="M64 68 q8 -6 16 0 t16 0 t16 0 t16 0" fill="none"' + s19("#3E8FC4", 3.500) + '/><path d="M58 8 Q74 14 84 28" fill="none"' + s19("#E5533D", 5) + "/>"];
    return '<g id="' + id + '"><rect x="-162" y="-102" width="324" height="204" rx="12" fill="#C99A5B"' + s19("#5A3410", 5) + "/>" + E.map(function (e, i) { return '<path d="' + e + '" fill="#A8763C"/><g id="' + id + i + '" class="pcs21' + (i < have ? " on" : "") + '"><path d="' + e + '" fill="#FFF0C9"' + s19("#8A5A08", 3) + "/>" + A[i] + "</g>"; }).join("") + "</g>";
  }
  /* ---------- word planks and blocks; the middle at (x, y) ---------- */
  function wid21(t, fs) { return Math.max(fs * 2, t.length * fs * 0.545 + fs * 1.1); }
  function plank21(id, t, x, y, o) { o = o || {}; var fs = o.fs || 27, w = o.w || wid21(t, fs) + 14, h = fs * 1.75; return '<g id="' + id + '" class="mv ' + (o.cl || "") + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="7" fill="#F3D3A2"' + s19("#5A3410", 4) + '/><path d="M' + (-w / 2 + 5) + " " + (-h / 2 + 7) + " H" + (w / 2 - 5) + " M" + (-w / 2 + 5) + " " + (h / 2 - 7) + " H" + (w / 2 - 5) + '"' + s19("#D9A866", 3) + '/><circle cx="' + (-w / 2 + 8) + '" r="3" fill="#8A5A20"/><circle cx="' + (w / 2 - 8) + '" r="3" fill="#8A5A20"/>' + tt9(t, 0, fs * 0.35, fs, K19, 700) + "</g></g>"; }
  function block21(id, t, x, y, o) { o = o || {}; var fs = o.fs || 28, w = o.w || wid21(t, fs), h = fs * 1.75, c = D21[o.k] || ["#5A2A9E", "#43208A", "#fff"]; return '<g id="' + id + '" class="mv ' + (o.cl || "") + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="12" fill="' + c[2] + '"' + s19(c[1], 4) + "/>" + tt9(t, 0, fs * 0.35, fs, K19, 700) + (o.rope ? rope21(w, h) : "") + "</g></g>"; }
  // a rope round a group of words: it moves as one
  function rope21(w, h) { return '<g fill="none"><path d="M' + (-w / 2 + 12) + " " + (-h / 2 - 3) + " V" + (h / 2 + 3) + " M" + (w / 2 - 12) + " " + (-h / 2 - 3) + " V" + (h / 2 + 3) + '"' + s19("#5A3410", 8) + '/><path d="M' + (-w / 2 + 12) + " " + (-h / 2 - 3) + " V" + (h / 2 + 3) + " M" + (w / 2 - 12) + " " + (-h / 2 - 3) + " V" + (h / 2 + 3) + '"' + s19("#E8B45A", 4) + '/></g><path d="M0 ' + (-h / 2 - 2) + " q-20 -20 -22 -5 q2 9 22 5 q20 -20 22 -5 q-2 9 -22 5Z\" fill=\"#E8B45A\"" + s19("#5A3410", 3) + "/>"; }
  /* ---------- ship things ---------- */
  function wheel21(id) { var i, h = ""; for (i = 0; i < 8; i++) h += '<g transform="rotate(' + i * 45 + ')"><path d="M0 -8 V-54"' + s19("#5A3410", 10) + '/><path d="M0 -8 V-54"' + s19("#C98548", 5) + '/><circle cy="-56" r="6" fill="#C98548"' + s19("#5A3410") + "/></g>"; return '<g id="' + id + '" class="whl21"><circle r="37" fill="none"' + s19("#5A3410", 15) + '/><circle r="37" fill="none"' + s19("#C98548", 9) + "/>" + h + '<circle r="11" fill="#FFD84D"' + s19("#5A3410", 4) + "/></g>"; }
  // a round window: what the spyglass sees; r its radius; #idV the view (600 × 330 scene, the middle of the ground at 300, 316)
  function spy21(id, r, inn, z) { z = z || 1; var v = 240 / z; return '<g id="' + id + '"><clipPath id="' + id + 'C"><circle r="' + r + '"/></clipPath><g clip-path="url(#' + id + 'C)"><svg x="' + -r + '" y="' + -r + '" width="' + 2 * r + '" height="' + 2 * r + '" viewBox="' + (300 - v / 2) + " " + (330 - v) + " " + v + " " + v + '" id="' + id + 'V">' + inn + '</svg></g><circle r="' + (r + 3) + '" fill="none"' + s19("#5A3410", 15) + '/><circle r="' + (r + 3) + '" fill="none"' + s19("#FFD84D", 8) + "/></g>"; }
  function key21() { return '<g fill="none"><circle cx="-22" r="13"' + s19("#8A5A08", 12) + '/><path d="M-8 0 H36 M22 0 V13 M33 0 V13"' + s19("#8A5A08", 12) + '/><circle cx="-22" r="13"' + s19("#FFD84D", 6) + '/><path d="M-8 0 H36 M22 0 V13 M33 0 V13"' + s19("#FFD84D", 6) + "/></g>"; }
  function palm21(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-7 0 Q-14 -60 6 -108 L16 -104 Q2 -56 9 0Z" fill="#B5713A"' + s19("#5A3410") + '/><g fill="#5CB85C"' + s19("#1F6B2A") + '><path d="M10 -108 Q-24 -140 -56 -104 Q-22 -112 10 -108Z M10 -108 Q-14 -156 -46 -148 Q-14 -130 10 -108Z M10 -108 Q30 -156 62 -140 Q30 -130 10 -108Z M10 -108 Q50 -128 72 -92 Q40 -106 10 -108Z"/></g><circle cx="4" cy="-102" r="7" fill="#8A5A20"' + s19("#5A3410", 2) + '/><circle cx="17" cy="-100" r="7" fill="#8A5A20"' + s19("#5A3410", 2) + "/></g>"; }
  function rain21() { var h = "", i; for (i = 0; i < 26; i++) h += '<path class="rai21" style="animation-delay:-' + ((i * 37) % 90) / 100 + 's" d="M' + ((i * 97) % 600) + " " + ((i * 53) % 60 - 60) + ' l-7 20"' + s19("#4F8FD0", 4) + "/>"; return "<g>" + h + "</g>"; }
  function wind21() { return '<g class="wnd21" fill="none">' + [[0, 60, 260], [120, 104, 300], [40, 150, 240], [260, 40, 220]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + " q" + p[2] * 0.25 + " -22 " + p[2] * 0.5 + " 0 t" + p[2] * 0.5 + ' 0"' + s19("#7E93B8", 10) + '/><path d="M' + p[0] + " " + p[1] + " q" + p[2] * 0.25 + " -22 " + p[2] * 0.5 + " 0 t" + p[2] * 0.5 + ' 0"' + s19("#fff", 5) + "/>"; }).join("") + "</g>"; }
  function waves21(y, c, k) { var d = "M-60 " + y, i; for (i = 0; i < 9; i++) d += " q20 -16 40 0 t40 0"; return '<path class="wav21" d="' + d + ' V340 H-60Z" fill="' + c + '"' + s19(k, 4) + "/>"; }
  /* ---------- places, 600 × 330, feet at about y = 312; p: deck, sea, island, dock (o.night, o.storm, o.rain); everything else: scene20 ---------- */
  function scene21(p, o) {
    o = o || {}; var n = o.night, s = o.storm || o.rain, S = n ? "#1D4F8F" : s ? "#3E7FB0" : "#4FB3F0", Sk = "#1D6FB0", h;
    if (!/^(deck|sea|island|rain)$/.test(p)) { h = scene20(p, o); return o.rain ? h.replace(/<circle cx="528"[^>]*>/, "") + cloud21() + rain21() : h; }
    h = '<rect width="600" height="330" fill="' + (n ? "#27306B" : s ? "#A9BFD6" : "#BFE8FF") + '"/>' + (n ? stars20() : s ? cloud21() : '<circle cx="528" cy="58" r="28" fill="#FFD84D"' + s19("#D98A0A", 4) + '/><g fill="#fff"><path d="M190 74 q10 -24 34 -16 q22 -14 34 10 q20 0 16 18 h-90 q-10 -10 6 -12Z"/><path d="M380 56 q8 -18 26 -12 q18 -10 26 8 q16 0 12 14 h-68 q-8 -8 4 -10Z"/></g>');
    if (p === "deck") return h + '<rect y="164" width="600" height="80" fill="' + S + '"/><path d="M200 184 q12 -8 24 0 t24 0 M330 196 q12 -8 24 0 t24 0 M500 182 q12 -8 24 0 t24 0" fill="none"' + s19("#fff", 3.500) + '/><path d="M92 250 V-10"' + s19("#5A3410", 18) + '/><path d="M92 250 V-10"' + s19("#C98548", 11) + '/><path d="M20 24 H176"' + s19("#5A3410", 9) + '/><path d="M26 30 Q50 84 24 140 Q98 160 170 140 Q148 84 170 30Z" fill="#fff"' + s19("#5A3410", 4) + '/><path d="M36 62 Q98 74 160 62 L158 84 Q98 98 38 84Z M37 108 Q98 122 159 108 L166 126 Q98 142 28 126Z" fill="#E5533D"/><path d="M0 202 H600"' + s19("#5A3410", 13) + '/><path d="M0 202 H600"' + s19("#C98548", 7) + "/>" + [30, 150, 270, 390, 510, 590].map(function (x) { return '<rect x="' + (x - 7) + '" y="202" width="14" height="42" rx="4" fill="#C98548"' + s19("#5A3410") + "/>"; }).join("") + '<rect y="238" width="600" height="92" fill="#DDA467"/><path d="M0 238 H600"' + s19("#5A3410", 5) + '/><path d="M0 264 H600 M0 290 H600 M0 314 H600 M120 238 V264 M330 238 V264 M520 238 V264 M220 264 V290 M430 264 V290 M60 290 V314 M300 290 V314 M500 290 V314"' + s19("#B57E42", 3) + "/>" + (o.rain ? rain21() : "");
    if (p === "sea") return h + waves21(190, S, Sk) + '<path d="M60 230 q14 -9 28 0 t28 0 M210 274 q14 -9 28 0 t28 0 M400 236 q14 -9 28 0 t28 0 M470 300 q14 -9 28 0 t28 0 M90 304 q14 -9 28 0 t28 0" fill="none"' + s19("#fff", 3.500) + "/>" + (o.rain ? rain21() : "");
    if (p === "rain") return scene21("pond", { rain: 1 });
    return h + '<rect y="176" width="600" height="80" fill="' + S + '"/><path d="M30 198 q14 -9 28 0 t28 0 M230 206 q14 -9 28 0 t28 0 M450 196 q14 -9 28 0 t28 0" fill="none"' + s19("#fff", 3.500) + '/><path d="M-10 244 Q150 214 300 224 T610 240 V340 H-10Z" fill="' + (n ? "#B59A6A" : "#FFE3A1") + '"' + s19(n ? "#7A6238" : "#D9A441", 4) + "/>" + palm21(70, 262, 1.25) + palm21(548, 256, 1.05) + '<path d="M480 292 l8 -14 l8 14Z M150 306 q10 -14 20 0Z" fill="#fff"' + s19("#D9A441", 2.600) + "/>";
  }
  function cloud21() { return '<g fill="#7E8CB0"' + s19("#4A5670", 3) + '><path d="M30 60 q8 -34 46 -26 q24 -26 56 -4 q36 -2 32 30 q0 12 -14 12 H38 q-18 -2 -8 -12Z M350 52 q8 -34 46 -26 q24 -26 56 -4 q40 -6 40 30 q0 12 -14 12 H358 q-18 -2 -8 -12Z"/></g>'; }
  /* ---------- seen from the side, on the way to the right; feet at (0, 0), about 100 high. o.run (else it walks), o.back: looks back, o.face "o", o.grab: both arms reach forward, o.sneak: on tiptoe ---------- */
  var SD21 = { dog: ["#FFF6E8", "#4A3426", "#FFFFFF", "#4A3426"], cat: ["#F7A23B", "#8A4B0C", "#FFE6C2"], monkey: B19.monkey, bear: B19.bear, lion: B19.lion, Kim: ["#FF7A9C", K19, "#F6C9A0", "#6B4423"], Mia: ["#8C5BD9", K19, "#F6C9A0", "#241A16"], Ben: ["#2F6FD6", K19, "#F6C9A0", "#241A16"] };
  function side21(w, o) {
    o = o || {}; var r = o.run ? "r" : "", b, h, eye = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5.500" fill="#fff"/><circle cx="' + (x + 1.500) + '" cy="' + y + '" r="4" fill="#1E2A4A"/><circle cx="' + (x + 2.800) + '" cy="' + (y - 1.500) + '" r="1.400" fill="#fff"/>'; };
    function leg(x, y, c, k, B, foot) { return '<g transform="translate(' + x + " " + y + ')"><g class="lg21' + r + (B ? " b" : "") + '"><path d="M0 0 V' + (-y - 6) + '"' + s19(k, 15) + '/><path d="M0 0 V' + (-y - 6) + '"' + s19(c, 9) + '/><path d="M-6 ' + -y + " Q-8 " + (-y - 11) + " 3 " + (-y - 10) + " Q17 " + (-y - 9) + " 16 " + -y + 'Z" fill="' + (foot || c) + '"' + s19(k) + "/></g></g>"; }
    function arm(x, y, c, k, B, hand) { var a = o.grab ? -82 : 0; return '<g transform="translate(' + x + " " + y + ") rotate(" + (a + (B && a ? -16 : 0)) + ')"><g class="' + (o.grab ? "gr21" : "ar21" + r) + (B ? " b" : "") + '"><path d="M0 0 V25"' + s19(k, 14) + '/><path d="M0 0 V25"' + s19(c, 8) + '/><circle cy="28" r="6" fill="' + (hand || c) + '"' + s19(k, 2.400) + "/></g></g>"; }
    if (w === "duck") { h = duck18({ face: o.face }).replace(/^<path d="M-8 -14[^>]*><path d="M-17 0[^>]*>/, ""); var dl = function (x, B) { return '<g transform="translate(' + x + ' -14)"><g class="lg21' + r + (B ? " b" : "") + '"><path d="M0 0 V11"' + s19("#E0701A", 5) + '/><path d="M-5 14 Q4 4 14 14Z" fill="#FF9A3D"' + s19("#A84B0A", 2.400) + "/></g></g>"; }; return dl(-7, 1) + '<g class="bb21' + r + '">' + h + "</g>" + dl(8); }
    if (w === "parrot") {
      var K = "#8E1B12", R = "#EF4B3A", fl = o.run, pl = function (x, B) { return '<g transform="translate(' + x + ' -14)"><g class="lg21' + (B ? " b" : "") + '"><path d="M0 0 V11 M-4 13 H10"' + s19("#8A5A08", 5) + "/></g></g>"; };
      h = '<path d="M-14 -28 Q-44 -18 -62 2 Q-38 4 -8 -12Z" fill="#2F6FD6"' + s19("#1D3F8A") + '/><path d="M-12 -22 Q-34 -8 -48 8 Q-24 6 -4 -12Z" fill="#FFD84D"' + s19("#8A5A08") + '/><path d="M12 -66 Q-24 -58 -22 -26 Q-14 -6 6 -10 Q28 -20 24 -58Z" fill="' + R + '"' + s19(K) + '/><path d="M20 -58 Q26 -26 8 -14 Q20 -34 8 -56Z" fill="#FFB3A3"/>';
      b = '<g transform="translate(12 -78)"><g' + (o.back ? ' transform="scale(-1 1)"' : "") + '><path d="M-8 -16 Q-26 -30 -30 -20 Q-20 -18 -14 -6Z M-2 -18 Q-12 -38 -18 -32 Q-12 -24 -8 -12Z" fill="#FFD84D"' + s19("#8A5A08", 2.600) + '/><circle r="20" fill="' + R + '"' + s19(K) + '/><path d="M2 -13 Q18 -12 17 2 Q12 12 2 8 Q-6 -2 2 -13Z" fill="#fff"/>' + eye(8, -4) + (o.face === "o" ? '<path d="M15 -6 Q32 -10 34 2 Q24 0 17 3Z M16 6 Q26 6 27 13 Q18 14 14 9Z" fill="#FFB020"' + s19("#8A4B0C") + "/>" : '<path d="M15 -6 Q36 -8 32 14 Q28 8 16 7Z" fill="#FFB020"' + s19("#8A4B0C") + "/>") + "</g></g>";
      var wing = '<g transform="translate(-2 -48)"><g class="' + (fl ? "wn21" : "") + '"><path d="M12 -6 Q-14 -14 -34 14 Q-40 26 -46 40 Q-20 38 0 24 Q16 12 12 -6Z" fill="#2F6FD6"' + s19("#1D3F8A") + '/><path d="M10 -4 Q-8 -8 -18 10 Q-6 18 6 10 Q14 4 10 -4Z" fill="#FFD84D"' + s19("#8A5A08", 2.400) + "/></g></g>";
      return fl ? '<g transform="translate(0 -26)"><g class="bb21r"><g transform="rotate(22)">' + h + wing + "</g>" + b + "</g></g>" : pl(-4, 1) + pl(10) + '<g class="bb21">' + h + wing + b + "</g>";
    }
    var c = SD21[w]; if (!c) return ""; var C = c[0], K2 = c[1], L = c[2], st = s19(K2), kid = /^[A-Z]/.test(w), girl = w === "Kim" || w === "Mia", hd;
    if (kid) {
      var hr = c[3], pn = w === "Ben" ? "#33437F" : L;
      hd = (girl ? '<g transform="translate(-14 -8)"><path class="pt21' + r + '" d="M0 -6 Q-30 -10 -34 14 Q-34 24 -28 30 Q-20 14 0 8Z" fill="' + hr + '"' + st + "/></g>" : "") + '<circle r="20" fill="' + L + '"' + st + '/><path d="M19 0 Q26 3 19 7" fill="' + L + '"' + st + '/><path d="M16 -13 Q4 -14 2 -4 Q-2 8 -12 14 Q-24 6 -21 -8 Q-12 -28 8 -21 Q16 -18 16 -13Z" fill="' + hr + '"' + st + "/>" + eye(9, -3) + (o.face === "o" ? '<ellipse cx="12" cy="11" rx="4.500" ry="5" fill="#8E2415"' + s19(K19, 2) + "/>" : '<path d="M5 9 Q11 15 16 8" fill="none"' + s19(K19, 3) + "/>");
      b = arm(4, -56, C, K2, 1, L) + leg(-3, -30, pn, K2, 1, "#E5533D") + '<g class="bb21' + r + '">' + (girl ? '<path d="M-11 -64 H12 L24 -20 Q0 -12 -22 -20Z" fill="' + C + '"' + st + "/>" : '<path d="M-12 -62 Q0 -68 12 -62 L13 -26 H-13Z" fill="' + C + '"' + st + "/>") + "</g>" + leg(4, -30, pn, K2, 0, "#E5533D");
    } else {
      var tail = '<path class="tl21" d="M-14 -26 Q-40 -24 -42 ' + (w === "bear" ? "-26" : "-56") + '" fill="none"', bear = w === "bear"; if (w === "bear") tail = '<circle cx="-22" cy="-24" r="7" fill="' + C + '"' + st + "/>"; else tail = tail + s19(K2, 12) + "/>" + tail + s19(C, 6) + "/>" + (w === "lion" ? '<circle cx="-42" cy="-58" r="8" fill="#C8641B"' + st + "/>" : "");
      hd = (w === "lion" ? '<circle cx="-5" r="29" fill="#C8641B"' + st + "/>" : w === "bear" ? '<circle cx="-10" cy="-18" r="9" fill="' + C + '"' + st + "/>" : w === "monkey" ? "" : w === "cat" ? '<path d="M-17 -10 L-16 -36 L2 -19Z M4 -19 L16 -34 L18 -9Z" fill="' + C + '"' + st + "/>" : "") + '<circle r="21" fill="' + C + '"' + st + "/>" + (w === "monkey" ? '<path d="M4 -14 Q20 -14 20 0 L26 6 Q24 18 8 18 Q-4 14 0 0 Q-2 -10 4 -14Z" fill="' + L + '"/><circle cx="-12" cy="1" r="9" fill="' + L + '"' + st + "/>" : '<path d="M10 0 Q34 -4 34 8 Q32 18 12 17 Q4 10 10 0Z" fill="' + L + '"' + st + '/><ellipse cx="32" cy="2" rx="5" ry="4.500" fill="' + K19 + '"/>') + eye(9, -6) + (o.face === "o" ? '<ellipse cx="18" cy="12" rx="6" ry="5" fill="#8E2415"' + s19(K19, 2.400) + "/>" : '<path d="M10 11 Q18 17 26 11" fill="none"' + s19(K19, 3) + "/>") + (w === "dog" ? '<path class="er21' + r + '" d="M-6 -17 Q-26 -16 -26 8 Q-22 18 -12 12 Q-4 0 -6 -17Z" fill="' + c[3] + '"' + st + "/>" : "") + (w === "cat" ? '<path d="M16 8 L2 6 M16 11 L3 14"' + s19(K2, 2.200) + '/><path d="M-6 -20 v8 M0 -21 v8"' + s19(K2, 3) + "/>" : "");
      b = arm(6, -54, C, K2, 1) + leg(-7, -26, C, K2, 1, bear ? K2 : 0) + '<g class="bb21' + r + '">' + tail + '<path d="M-8 -64 Q-24 -40 -18 -18 Q0 -10 17 -18 Q24 -42 10 -64Z" fill="' + C + '"' + st + '/><path d="M12 -56 Q20 -38 15 -21 Q8 -17 2 -20 Q12 -36 6 -56Z" fill="' + L + '"/></g>' + leg(6, -26, C, K2, 0, bear ? K2 : 0);
    }
    b += '<g class="bb21' + r + '"><g transform="translate(6 -82)' + (o.back ? " scale(-1 1)" : "") + '">' + hd + "</g></g>" + arm(2, -54, C, K2, 0, kid ? L : 0);
    return '<g transform="rotate(' + (o.run ? 9 : 0) + ')">' + b + "</g>";
  }
  function dust21(x) { return '<g transform="translate(' + x + ' -4)">' + [0, 1, 2].map(function (i) { return '<g class="du21" style="animation-delay:-' + i * 0.2 + 's"><circle r="8" fill="#fff"' + s19("#AAB4C6", 2.400) + "/></g>"; }).join("") + "</g>"; }
  function swt21(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="sw21"><path d="M0 -8 Q7 2 0 7 Q-7 2 0 -8Z" fill="#6DC1F5"' + s19("#1D6FB0", 2) + '/></g><g transform="translate(-14 10)"><g class="sw21" style="animation-delay:-.3s"><path d="M0 -8 Q7 2 0 7 Q-7 2 0 -8Z" fill="#6DC1F5"' + s19("#1D6FB0", 2) + "/></g></g></g>"; }
  // a runs after b: they really run, turn round and run back; the one that chases is always behind
  function chase21(a, b) { return '<g class="lap21">' + dust21(-104) + dust21(34) + '<g transform="translate(-66 0)"><g class="lun21">' + side21(a, { run: 1, grab: 1 }) + '</g></g><g transform="translate(68 0)">' + side21(b, { run: 1, back: 1, face: "o" }) + "</g>" + swt21(48, -112) + "</g>"; }
  // a walks behind b, step by step
  function walk21(a, b) { return '<g transform="translate(-56 0)">' + side21(a, {}) + '</g><g transform="translate(62 0)">' + side21(b, {}) + "</g>"; }
  /* ---------- who does it to whom: the picture shows the order. A, B: functions (arm, face) → a drawing with its feet at (0, 0), about 100 high; the middle of the ground at (0, 0), about 250 wide ---------- */
  function who21(w, hat) { var F = function (a, f) { var o = { arm: a, face: f }, H = { cat: -99, dog: -99, parrot: -92, monkey: -99, lion: -99, bear: -101, duck: -74, crab: -60, fish: -66, seal: -99, eleph: -99, Kim: -98, Ben: -98, Mia: -98, frog: -84 }[w], h = w === "cat" ? cat21(o) : w === "dog" ? pup20({ c: "W", arm: a, face: f }) : w === "parrot" ? parr21({ up: a === "up" || a === "out", face: f }) : w === "duck" ? duck18(o) : w === "crab" ? crab21(o) : w === "fish" ? fish21(o) : w === "frog" ? frog20(o) : w === "octo" ? octo21(o) : perf19(w, o); return h + (hat && H ? phat21(w === "duck" ? 14 : 0, H, w === "parrot" ? 0.72 : 0.86) : ""); }; F.w = w; F.h = { duck: 78, crab: 62, fish: 40, frog: 84, octo: 80, parrot: 92 }[w] || 101; F.fish = w === "fish"; return F; }
  function tub21(front) { return front ? '<path d="M-52 -40 H52 L44 0 H-44Z" fill="#6DC1F5"' + s19("#1D4F8F", 4) + '/><path d="M-56 -40 H56"' + s19("#1D4F8F", 9) + '/><g fill="#fff"' + s19("#7E93B8", 2.400) + '><circle cx="-34" cy="-46" r="10"/><circle cx="-16" cy="-50" r="12"/><circle cx="6" cy="-47" r="11"/><circle cx="26" cy="-51" r="12"/><circle cx="42" cy="-45" r="8"/></g>' : ""; }
  function do21(v, A, B) {
    var ln = '<path d="M-150 -70 h26 M-160 -48 h30 M-150 -26 h24"' + s19("#fff", 6) + "/>";
    if (v === "chases" && (SD21[A.w] || /^(duck|parrot)$/.test(A.w)) && (SD21[B.w] || /^(duck|parrot)$/.test(B.w))) return chase21(A.w, B.w);
    if (v === "chases") return ln + '<g transform="translate(-68 0)"><g class="run21"><g transform="rotate(10)">' + A("out", "") + '</g></g></g><g transform="translate(66 0)"><g class="run21 b"><g transform="rotate(12)">' + B("up", "o") + "</g></g></g>";
    if (v === "carries") return '<g class="run21"><g transform="translate(0 0)">' + A("up", "") + '</g><g transform="translate(0 ' + -((A.h || 101) + 3) + ') scale(.8)">' + B("wave", "") + "</g></g>";
    if (v === "washes") return gAt(-78, 0, 1, A("out", "")) + '<g transform="translate(56 -14)">' + B("up", "o") + '</g><g transform="translate(56 0)">' + tub21(1) + '</g><g transform="translate(-14 -62)"><g class="scr21"><path d="M-14 0 H16"' + s19("#5A3410", 9) + '/><rect x="12" y="-12" width="13" height="26" rx="4" fill="#FFD84D"' + s19("#8A5A08") + "/></g></g>";
    if (v === "pulls") return '<g transform="translate(84 0)"><g class="run21">' + A("out", "") + '</g></g><path d="M62 -48 L-20 -26"' + s19("#8A5A20", 5) + '/><g transform="translate(-66 0)"><g transform="translate(0 -24)">' + B("up", "") + '</g><rect x="-48" y="-32" width="96" height="16" rx="6" fill="#E5533D"' + s19("#8E2415", 4) + '/><circle cx="-28" cy="-8" r="12" fill="#fff"' + s19(K19, 4) + '/><circle cx="28" cy="-8" r="12" fill="#fff"' + s19(K19, 4) + "/></g>";
    if (v === "catches") return gAt(-84, 0, 1, A("wave", "")) + '<path d="M-60 -88 Q-6 -170 50 -164" fill="none"' + s19("#8A5A20", 6) + '/><path d="M50 -164 V-112"' + s19(K19, 3) + '/><g transform="translate(50 -6)"><g class="swg21"><path d="M-8 -112 q0 12 8 12 q8 0 8 -9" fill="none"' + s19("#5B6B86", 4) + "/>" + (B.fish ? '<g transform="translate(36 -54) rotate(-90)">' + B("up", "o") + "</g>" : gAt(0, 0.94 * (B.h || 101) - 101, 0.94, B("up", "o"))) + "</g></g>";
    if (v === "hugs") return gAt(-22, 0, 1, A("out", "")) + gAt(26, 0, 0.94, B("", "")) + '<path d="M4 -122 q-12 -14 -20 -2 q-2 10 20 24 q22 -14 20 -24 q-8 -12 -20 2Z" fill="#F2558A"' + s19("#A81F52") + "/>";
    return gAt(-60, 0, 1, A("wave", "")) + gAt(60, 0, 1, B("", ""));
  }
  /* ===================== The Mixed-Up Map, the lesson: ship, blocks and tasks (people and ship things come from mp/map.js) ===================== */
  function cap21(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function at21(x, y, s, h) { return gAt(x, y, s, h); }
  function moL21(x, y, s) { var h = mo(x, y, s), i = h.lastIndexOf("</g></g></g>"); return h.slice(0, i) + phat21(0, -80, 0.95) + h.slice(i); }
  function cap21m() { return '<g id="moH">' + moL21(42, 326, 0.62) + "</g>"; }
  function bolt21() { return prof(122, 324, 0.56) + gAt(128, 290, 0.5, wheel21("whl")); }
  // the parrot sits on something big under a blue cloth
  function sit21(x, y, s, o) { return '<g id="clw">' + gAt(x, y, s, cloth21("clo")) + "</g>" + parAt21(x, y - 98 * s, s, o); }
  function parAt21(x, y, s, o) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g id="par"><g>' + parr21(o || {}) + "</g></g></g>"; }
  /* ---------- the stage ---------- o: p (place html), grp, act, its, cast: "deck" (default) | "boat" | "none" | html, par: 0 no parrot, night */
  function deck21(o) {
    o = o || {}; LM.sc = null; var c = o.cast || "deck", cast = c === "deck" ? cap21m() + bolt21() : c === "boat" ? dinghy21() : c === "none" ? "" : c;
    show(svg('<rect width="600" height="330" fill="#BFE8FF"/><g id="wld">' + (o.p || scene21("deck", { night: o.night })) + '</g><g id="cst">' + cast + (c === "deck" && o.par !== 0 ? sit21(530, 320, 0.76, o.pf) : "") + '</g><g id="grp">' + (o.grp || "") + '</g><g id="act">' + (o.act || "") + '</g><g id="ui">' + (o.ui || "") + '</g><g id="its">' + (o.its || "") + '</g><g id="sb"></g><g id="fx"></g>')); board(false);
  }
  function dinghy21() { return '<g class="sng19">' + moL21(50, 296, 0.6) + prof(112, 296, 0.54) + '<path d="M2 268 H168 Q160 314 128 316 H40 Q10 314 2 268Z" fill="#B5713A"' + s19("#5A3410", 5) + '/><path d="M6 282 H163"' + s19("#5A3410", 3) + "/></g>"; }
  function sea21(o) { return scene21("sea", o); }
  // the whole ship from outside; everybody is on board
  function ship21(h) {
    return '<g class="rock21"><path d="M-20 -78 V-250"' + s19("#5A3410", 16) + '/><path d="M-20 -78 V-250"' + s19("#C98548", 9) + '/><path d="M-110 -232 Q-78 -170 -112 -112 Q-20 -92 74 -112 Q44 -170 70 -232Z" fill="#fff"' + s19("#5A3410", 4) + '/><path d="M-98 -200 Q-20 -188 60 -200 L57 -174 Q-20 -160 -93 -174Z M-98 -142 Q-20 -126 60 -142 L68 -121 Q-20 -102 -106 -121Z" fill="#E5533D"/><path d="M-116 -234 H76"' + s19("#5A3410", 9) + '/>' + (h || "") + '<path d="M-214 -82 H206 Q212 -20 160 8 H-150 Q-196 -10 -214 -82Z" fill="#B5713A"' + s19("#5A3410", 5) + '/><path d="M-206 -54 H203 M-194 -28 H190"' + s19("#5A3410", 3) + '/><path d="M-222 -84 H214"' + s19("#5A3410", 14) + '/><path d="M-222 -84 H214"' + s19("#FFD84D", 7) + '/><g fill="#6DC1F5"' + s19("#5A3410", 4) + '><circle cx="-110" cy="-41" r="11"/><circle cx="-20" cy="-41" r="11"/><circle cx="70" cy="-41" r="11"/></g></g>';
  }
  function crew21(o) { o = o || {}; return moL21(-164, -86, 0.56) + prof(-104, -86, 0.42) + gAt(66, -86, 0.68, who21("Ben")(o.arm || "wave", "")) + gAt(168, -86, 0.5, cloth21("clo")) + parAt21(168, -135, 0.5, {}); }
  function sail21(o) { return deck21(Object.assign({ cast: "none", p: scene21("sea").replace(/<g fill="#fff">/, '<g fill="#fff" class="drf21">'), grp: '<g id="shp" class="mv" style="transform:translate(300px,302px)">' + ship21(crew21(o)) + "</g>" + waves21(300, "#4FB3F0", "#1D6FB0") }, o)); }
  /* ---------- pictures ---------- */
  function pc21(id, x, y, w, h, vb, inn, o) { o = o || {}; return '<g id="' + id + '"><rect x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14 + (o.t ? 24 : 0)) + '" rx="12" fill="' + (o.f || "#fff") + '"' + s19(o.c || "#5A3410", o.c ? 7 : 5) + '/><svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + vb + '" preserveAspectRatio="xMidYMid slice">' + inn + "</svg>" + (o.t ? tt9(o.t, x + w / 2, y + h + 21, 19, "#5A3410", 800) : "") + "</g>"; }
  function feather21() { return '<path d="M-26 22 Q-16 -14 26 -26 Q24 6 -14 18Z" fill="#EF4B3A"' + s19("#8E1B12", 3.5) + '/><path d="M-34 32 Q-10 6 16 -16"' + s19("#8E1B12", 3) + ' fill="none"/>'; }
  function foot21(x, y) { return '<g transform="translate(' + x + " " + y + ')" fill="#5A3410"><ellipse rx="7" ry="4.500"/><circle cx="9" cy="-4" r="2"/><circle cx="11" cy="0" r="2"/><circle cx="9" cy="4" r="2"/></g>'; }
  // A walks behind, B walks in front, to the right
  function fol21(A, B) { return [-128, -104].map(function (x, i) { return foot21(x, i % 2 ? 2 : -4); }).join("") + '<g transform="translate(-52 0)"><g class="wlk21">' + A("", "") + '</g></g><g transform="translate(58 0)"><g class="wlk21 b">' + B("", "") + "</g></g>"; }
  function clue21() { return scene21("deck", { night: 1 }) + gAt(280, 318, 1.12, fol21(who21("monkey"), who21("parrot"))) + gAt(488, 256, 0.42, map21("cm", 3)); }
  function nop21(h) { return kill19(h); }
  function mess21(n) { // the words lie all over the map
    return [["kicks", 216, 78, -12], ["Ben", 326, 60, 9], ["today", 424, 118, -8], ["the ducks", 240, 164, 10], ["at night", 366, 184, -9]].slice(0, n || 5).map(function (a, i) { return '<g transform="translate(' + a[1] + " " + a[2] + ") rotate(" + a[3] + ')"><g class="tmb21" style="animation-delay:-' + i * 0.3 + 's">' + block21("mw" + i, a[0], 0, 0, { fs: 27 }) + "</g></g>"; }).join("");
  }
  function clock21() { return '<circle r="17" fill="#fff"' + s19(D21.when[1], 5) + '/><path d="M0 -10 V0 L8 5" fill="none"' + s19(D21.when[1], 4) + "/>"; }
  /* ---------- a label right under the words it explains, in their colour ---------- L: [[first block, last block, kind]] */
  var LB21 = { who: ["who", "谁"], act: ["what they do", "做什么"], when: ["when", "什么时候"], where: ["where", "在哪里"] };
  function lb21(a, b, k) { var R = ROW21, A = R.P[a], Z = R.P[b], x0 = A.x - A.w / 2, x1 = Z.x + Z.w / 2, c = D21[k][1], t = LB21[k], y = R.y + R.fs * 0.875 + 7, w = Math.max(w14(t[0], 25), t[1].length * 20) + 26, m = Math.min(Math.max((x0 + x1) / 2, w / 2 + 6), 594 - w / 2); return '<g id="lb_' + k + '"><path d="M' + (x0 + 5) + " " + y + " v7 H" + (x1 - 5) + ' v-7" fill="none"' + s19(c, 5) + '/><g class="cldn16"><rect x="' + (m - w / 2) + '" y="' + (y + 11) + '" width="' + w + '" height="56" rx="13" fill="' + D21[k][2] + '"' + s19(c, 4.5) + "/>" + tt9(t[0], m, y + 36, 25, c, 800) + tt9(t[1], m, y + 59, 19, K19, 700) + "</g></g>"; }
  function addLb21(a, b, k) { var u = $("ui"); if (!u || $("lb_" + k)) return; u.insertAdjacentHTML("beforeend", lb21(a, b, k)); SFX.pop(); }
  function term21(t, zh, x, y, w, c) { return term20(t, zh, x, y, w, c); }
  /* ---------- the word blocks: one row ---------- */
  var ROW21 = null;
  function lay21(L, o) {
    o = o || {}; var fs = o.fs || 29, g = o.gap == null ? 9 : o.gap, mx = o.w || 580, W, ws, x;
    for (;;) { ws = L.map(function (t) { return wid21(t, fs) - fs * 0.12; }); W = ws.reduce(function (a, b) { return a + b + g; }, -g); if (W <= mx) break; fs *= 0.97; }
    x = (o.x || 300) - W / 2; return { fs: fs, y: o.y || (o.rope > -1 ? 47 : 38), P: ws.map(function (w) { var c = x + w / 2; x += w + g; return { x: c, w: w }; }) };
  }
  function rw21(L, K, o) { o = o || {}; var R = lay21(L, o), pre = o.id || "b"; ROW21 = R; return L.map(function (t, i) { return bl21(pre + i, t, R.P[i].x, R.y, { fs: R.fs, w: R.P[i].w, k: K && K[i], rope: o.rope === i }); }).join(""); }
  function bl21(id, t, x, y, o) { var h = block21(id, t, x, y, o), H = o.fs * 1.75; return h.replace(/<g id="[^"]*b">/, function (m) { return m + ""; }).replace(/<\/g><\/g>$/, '</g><rect x="' + (-o.w / 2 - 4) + '" y="' + (-H / 2 - 9) + '" width="' + (o.w + 8) + '" height="' + (H + 18) + '" fill="#fff" fill-opacity="0"/></g>'); }
  // the texts of blocks B in the order o: a capital letter first, a full stop at the end
  function tx21(B, o) { return o.map(function (i, n) { return (n ? B[i][0] : cap21(B[i][0])) + (n === o.length - 1 ? "." : ""); }); }
  function ks21(B, o) { return o.map(function (i) { return B[i][1]; }); }
  function top21(B, o, x) { x = x || {}; if (x.col !== 0) x.K = ks21(B, o); setG("sb", rw21(tx21(B, o), x.K, x)); }
  function put21(id, x, y, ms, e) { var b = $(id); if (!b) return; b.style.transition = ms ? "transform " + ms + "ms " + (e || "ease-out") : "none"; if (ms) void b.getBoundingClientRect(); b.style.transform = "translate(" + x + "px," + y + "px)"; }
  function litB21(key, B, o, plus) { var m = {}; o.forEach(function (i, n) { m["b" + n] = B[i][0]; }); light20(key, m, plus); }
  /* ---------- what every block task shares: a wrong try is explained, then the question is read again ---------- */
  function base21(q) {
    var my = run, U = { busy: false, re: false, live: function () { return my === run; } };
    U.T = window.__t = { kind: q.act9, ready: true };
    U.hint = function () { chEl.innerHTML = '<div class="taphint">👆 ' + q.hint + "</div>"; }; U.hint();
    U.ok = function () { return !U.busy && !paused && my === run; };
    U.stop = function () { if (U.re) { U.re = false; player.pause(); LITK = ""; if (player.onended) player.onended(); } };
    U.lock = function () { U.stop(); U.busy = true; U.T.ready = false; chEl.innerHTML = ""; };
    U.no = function (no, ms, back) { SFX.buzz(); caption(no[1], no[2]); wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; if (back) back(); wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); U.busy = false; U.T.ready = true; U.T.again = (U.T.again || 0) + 1; U.hint(); U.re = true; say(q.ask[0], function () { U.re = false; }); }, 400); }); }, ms || 0); };
    U.yes = function (cb) { SFX.ding(); finish9(q, my, (q.good && q.good()) || 0, cb); };
    return U;
  }
  // press on a block: tap() or drop(dx, dy)
  function grab21(id, U, home, tap, drop) {
    var e = $(id); e.classList.add("grabT");
    e.addEventListener("pointerdown", function (ev) {
      if (!U.ok()) return; ev.preventDefault(); var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0, mvd = false, h = home();
      function mv(m) { dx = (m.clientX - sx) * k; dy = (m.clientY - sy) * k; if (!mvd && Math.abs(dx) + Math.abs(dy) > 8) { mvd = true; e.parentNode.appendChild(e); } if (mvd) put21(id, h[0] + dx, h[1] + dy, 0); }
      function up() { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (!U.ok()) return; if (mvd) drop(h[0] + dx, h[1] + dy); else tap(); }
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  /* ---------- 1. put the blocks in order ---------- q: B [[text, colour]], right [indices], why(order) → { n: which explanation, act: f → ms }, good */
  function ord21(q) { // the picture of the task
    var B = q.B, mw = 0, fs = 29, n = B.length, X; for (;;) { mw = Math.max.apply(null, B.map(function (b) { return wid21(b[0], fs) - fs * 0.12; })); if (mw * n + 12 * (n + 1) <= 588) break; fs *= 0.97; }
    var sw = Math.max(mw + 6, 150); X = B.map(function (b, i) { return 300 + (i - (n - 1) / 2) * (sw + 9); }); q.G = { X: X, y0: 36, y1: 98, fs: fs };
    return X.map(function (x, i) { return '<g><rect x="' + (x - sw / 2) + '" y="' + (36 - fs * 0.95) + '" width="' + sw + '" height="' + fs * 1.9 + '" rx="13" fill="#FFF7DC"' + s19("#8A5A08", 4) + "/>" + tt9(i + 1, x, 36 + fs * 0.36, fs, "#B57E42", 800) + "</g>"; }).join("");
  }
  function ordB21(q) { var G = q.G; return q.B.map(function (b, i) { return bl21("b" + i, b[0], G.X[i], G.y1, { fs: G.fs, w: wid21(b[0], G.fs) - G.fs * 0.12 }); }).join(""); }
  function ordTask21(q, cb) {
    var U = base21(q), G = q.G, n = q.B.length, S0 = [], T = U.T; T.right = q.right; T.n = n; T.X = G.X; T.y0 = G.y0; T.slots = S0;
    function pos(i) { var s = S0.indexOf(i); return s >= 0 ? [G.X[s], G.y0] : [G.X[i], G.y1]; }
    function all(ms) { q.B.forEach(function (b, i) { var p = pos(i); put21("b" + i, p[0], p[1], ms || 260); }); }
    function place(i, s) {
      U.stop(); var o = S0.indexOf(i); if (o >= 0) S0[o] = undefined; if (s != null) S0[s] = i; all(); SFX.tap();
      var free = q.B.map(function (b, j) { return j; }).filter(function (j) { return S0.indexOf(j) < 0; });
      if (free.length > 1) return; U.lock();
      later(function () { if (free.length) { for (s = 0; s < n; s++) if (S0[s] === undefined) { S0[s] = free[0]; break; } all(); SFX.tap(); } later(judge, 330); }, 280);
    }
    function judge() {
      var o = S0.slice(0, n);
      if (o.join() === q.right.join()) { setG("ui", ""); (q.done22 || top21)(q.B, o); SFX.click(); U.yes(cb); return; }
      var w = q.why(o), ms = 480;
      function apart() { q.B.forEach(function (b, i) { cls("b" + i, "shk21", false); put21("b" + i, G.X[i], G.y1 + 46, 200); }); S0.length = 0; SFX.boing(); later(function () { all(280); }, 210); }
      if (w.act) { ms = w.act(); later(apart, ms); } else { q.B.forEach(function (b, i) { cls("b" + i, "shk21"); }); later(apart, ms); }
      U.no(q.nos[w.n], w.act ? 250 : ms + 200, function () { if (w.act && q.back) q.back(); });
    }
    q.B.forEach(function (b, i) {
      grab21("b" + i, U, function () { return pos(i); }, function () { if (S0.indexOf(i) >= 0) return place(i, null); for (var s = 0; s < n; s++) if (S0[s] === undefined) return place(i, s); },
        function (x, y) { var b0 = -1, bd = 78; G.X.forEach(function (X, s) { var d = Math.sqrt((x - X) * (x - X) + (y - G.y0) * (y - G.y0)); if (d < bd) { bd = d; b0 = s; } }); if (b0 < 0) { if (S0.indexOf(i) >= 0) place(i, null); else { all(300); SFX.whoosh(); } } else place(i, b0); });
    });
  }
  /* ---------- 2. two blocks change places ---------- q: B, from [order], to [order] */
  function swapTask21(q, cb) {
    var U = base21(q), P = ROW21.P, y = ROW21.y, sel = -1, T = U.T, ends = [0, P.length - 1]; T.ends = ends;
    function home() { P.forEach(function (p, i) { put21("b" + i, p.x, y, 260); }); }
    function go() {
      U.lock(); P.forEach(function (p, i) { cls("b" + i, "lift21", false); }); put21("b0", P[ends[1]].x, y + 34, 260); put21("b" + ends[1], P[0].x, y - 8, 260); SFX.whoosh();
      later(function () { put21("b0", P[ends[1]].x, y, 160); put21("b" + ends[1], P[0].x, y, 160); }, 280); later(function () { top21(q.B, q.to); U.yes(cb); }, 480);
    }
    function mid(i) { U.stop(); cls("b" + i, "shk21"); SFX.buzz(); later(function () { cls("b" + i, "shk21", false); }, 350); }
    P.forEach(function (p, i) {
      grab21("b" + i, U, function () { return [p.x, y]; }, function () {
        if (ends.indexOf(i) < 0) return mid(i); U.stop(); if (sel < 0) { sel = i; cls("b" + i, "lift21"); SFX.tap(); return; } if (sel === i) { sel = -1; cls("b" + i, "lift21", false); return; } go();
      }, function (x, yy) { if (ends.indexOf(i) < 0) { home(); return mid(i); } var o = P[ends[0] === i ? ends[1] : ends[0]]; if (Math.abs(x - o.x) < o.w / 2 + 40 && Math.abs(yy - y) < 70) go(); else { home(); SFX.whoosh(); } });
    });
  }
  /* ---------- 3. one block moves to the front ---------- q: B, from [0, 1, 2], ans (place in the row), to, nos, rope */
  function frontSpot21(L) { return '<g id="spt"><rect x="' + (L - 26) + '" y="14" width="42" height="48" rx="11" fill="#FFD84D"' + s19("#A8620A", 4) + '/><path d="M' + (L - 5) + ' 24 V46 M' + (L - 14) + " 38 L" + (L - 5) + " 49 L" + (L + 4) + ' 38" fill="none"' + s19("#8A4B0C", 6) + "/></g>"; }
  function frontRow21(B, o, rope) { setG("sb", rw21(tx21(B, o), null, { x: 324, w: 524, rope: rope })); var R = ROW21; setG("ui", frontSpot21(R.P[0].x - R.P[0].w / 2 - 28)); }
  function toFront21(B, from, to, i, done) { // the block flies to the front, the others make room
    var L = lay21(tx21(B, to), { rope: 0 }), y = ROW21.y; setG("ui", ""); from.forEach(function (b, n) { var k = to.indexOf(b); put21("b" + n, L.P[k].x, L.y, 420); }); SFX.whoosh(); later(done, 470);
  }
  function frontTask21(q, cb) {
    var U = base21(q), P = ROW21.P, y = ROW21.y, T = U.T; T.ans = q.ans; T.n = P.length; T.x = P[0].x - P[0].w / 2 - 30;
    function home(ms) { P.forEach(function (p, i) { put21("b" + i, p.x, y, ms || 300); }); }
    function pick(i) {
      U.lock();
      if (i === q.ans) return toFront21(q.B, q.from, q.to, i, function () { top21(q.B, q.to, { rope: q.rope == null ? -1 : 0 }); U.yes(cb); });
      if (i > 0) { var o = [q.from[i]].concat(q.from.filter(function (b, n) { return n !== i; })), L = lay21(o.map(function (b) { return q.B[b][0]; }), {}); setG("ui", ""); q.from.forEach(function (b, n) { put21("b" + n, L.P[o.indexOf(b)].x, y, 300); }); }
      later(function () { P.forEach(function (p, n) { cls("b" + n, "shk21", i > 0 || n === i); }); }, i ? 310 : 0);
      later(function () { P.forEach(function (p, n) { cls("b" + n, "shk21", false); if (i) put21("b" + n, p.x + (n - 1) * 26, y + 50 + n * 9, 200); }); SFX.boing(); }, i ? 720 : 400);
      later(function () { home(); setG("ui", frontSpot21(P[0].x - P[0].w / 2 - 28)); }, i ? 960 : 420);
      U.no(q.nos[i], i ? 1150 : 500);
    }
    P.forEach(function (p, i) { grab21("b" + i, U, function () { return [p.x, y]; }, function () { pick(i); }, function (x, yy) { if (x - p.w / 2 < T.x + 40 && Math.abs(yy - y) < 80 && (i || x < p.x - 20)) pick(i); else { home(); SFX.whoosh(); } }); });
  }
  /* ---------- 4. a rope goes round a group ---------- q: W [words], want [a, b], nos [left behind, too much], B/from/to: the same sentence in groups */
  function capW21(W) { return W.map(function (w, i) { return (i ? w : cap21(w)) + (i === W.length - 1 ? "." : ""); }); }
  function ropeRow21(W) { setG("sb", rw21(capW21(W), null, { gap: 7 })); }
  function lasso21(a, b) { var A = ROW21.P[a], Z = ROW21.P[b], x0 = A.x - A.w / 2 - 7, w = Z.x + Z.w / 2 + 7 - x0, h = ROW21.fs * 1.75 + 14; return '<g id="las" class="mv" style="transform:translate(' + (x0 + w / 2) + "px," + ROW21.y + 'px)"><g><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="16" fill="none"' + s19("#5A3410", 10) + '/><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="16" fill="none"' + s19("#E8B45A", 5) + '/><path d="M' + (w / 2 - 6) + " " + (h / 2) + ' q-20 20 -22 5 q2 -9 22 -5 q20 20 22 5 q-2 -9 -22 -5Z" fill="#E8B45A"' + s19("#5A3410", 3) + "/></g></g>"; }
  function ropeTask21(q, cb) {
    var U = base21(q), P = ROW21.P, y = ROW21.y, st = -1, T = U.T; T.want = q.want; T.n = P.length;
    function near(x) { var b = 0, d = 1e9; P.forEach(function (p, i) { var z = Math.max(0, Math.abs(x - p.x) - p.w / 2); if (z < d) { d = z; b = i; } }); return b; }
    function show2(a, b) { setG("act", lasso21(Math.min(a, b), Math.max(a, b))); }
    function done(a, b) {
      var lo = Math.min(a, b), hi = Math.max(a, b); st = -1; U.lock(); show2(lo, hi); SFX.click();
      if (lo === q.want[0] && hi === q.want[1]) {
        later(function () { setG("act", ""); var o = q.from; setG("sb", rw21(tx21(q.B, o), q.go ? null : ks21(q.B, o).map(function (k, i) { return i === o.length - 1 ? k : ""; }), { rope: o.length - 1 })); SFX.chime(); if (!q.go) return U.yes(cb); later(function () { toFront21(q.B, o, q.to, o.length - 1, function () { top21(q.B, q.to, { rope: 0 }); U.yes(cb); }); }, 350); }, 350); return;
      }
      var L = $("las"), lx = +/translate\(([-\d.]+)px/.exec(L.style.transform)[1];
      function mv(dx, dy, ms, e) { put21("las", lx + dx, y + dy, ms, e); for (var i = lo; i <= hi; i++) put21("b" + i, P[i].x + dx, y + dy, ms, e); }
      later(function () { mv(-34, 34, 300); SFX.whoosh(); }, 300); later(function () { mv(-60, 330, 480, "ease-in"); }, 640);
      later(function () { SFX.splash(); fx('<g class="pop" fill="#fff"' + s19("#1D6FB0", 3) + '><circle cx="' + (lx - 80) + '" cy="292" r="12"/><circle cx="' + (lx - 44) + '" cy="272" r="16"/><circle cx="' + (lx - 6) + '" cy="292" r="12"/></g>'); setG("act", ""); }, 1060);
      later(function () { for (var i = lo; i <= hi; i++) put21("b" + i, P[i].x, y, 480); SFX.boing(); }, 1500);
      U.no(q.nos[lo >= q.want[0] && hi <= q.want[1] ? 0 : 1], 1700);
    }
    P.forEach(function (p, i) {
      var e = $("b" + i); e.classList.add("grabT");
      e.addEventListener("pointerdown", function (ev) {
        if (!U.ok()) return; ev.preventDefault(); U.stop(); var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, mvd = false, z = i;
        if (st < 0) show2(i, i);
        function mv(m) { if (Math.abs(m.clientX - sx) > 9) mvd = true; if (mvd && st < 0) { var r = $("sv").getBoundingClientRect(), nz = near((m.clientX - r.left) * k); if (nz !== z) { z = nz; show2(i, z); SFX.tap(); } } }
        function up() { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (!U.ok()) return; if (st >= 0) return done(st, i); if (mvd && z !== i) return done(i, z); st = i; SFX.tap(); }
        document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
    });
  }
  function act9Task(q, cb) { var a = q.act9; return a === "pull" ? pullTask(q, cb) : a === "ord" ? ordTask21(q, cb) : a === "swap" ? swapTask21(q, cb) : a === "front" ? frontTask21(q, cb) : a === "rope" ? ropeTask21(q, cb) : carTask(q, cb); }
  /* ---------- the votes ---------- */
  var SUS21 = ["monkey", "cat", "parrot"], VX21 = [108, 300, 492];
  function face21(i) { return '<svg x="-46" y="-46" width="92" height="84" viewBox="' + (i === 2 ? "-34 -116 68 62" : "-38 -115 76 69") + '">' + who21(SUS21[i])("", "") + "</svg>"; }
  function vote21(i, on, y) { var x = VX21[i]; y = y || 24; return '<rect x="' + (x - 78) + '" y="' + y + '" width="156" height="138" rx="18" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + gAt(x, y + 58, 1.04, face21(i)) + tt9(SUS21[i], x, y + 125, 29, K19, 800); }
  function VOTE21(key, en, zh, n, ok, okzh, o) {
    return [key, en, zh, function () { var g = n ? gget19() : null; deck21(Object.assign({ its: [0, 1, 2].map(function (i) { return itm("p" + i, vote21(i, g === i)); }).join("") }, o)); if (!n) SUS21.forEach(function (w, i) { atW(key, w, function () { cls("p" + i, "wig9"); SFX.pop(); later(function () { cls("p" + i, "wig9", false); }, 700); }); }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); [0, 1, 2].forEach(function (j) { $("p" + j).firstChild.innerHTML = vote21(j, i === j); }); SFX.pop(); sparkle(VX21[i], 90, true); return ok ? 500 : 1300; }, onOk: function () { H9(key + "ok", 300); }, ok: ok ? [key + "ok", ok, okzh] : null }];
  }
  /* ---------- a piece of the map comes back ---------- */
  function piece21(n) { deck21({ par: 1, act: gAt(318, 122, 1.02, map21("mp", n - 1)) }); later(function () { cls("mp" + (n - 1), "on"); SFX.chime(); sparkle([214, 318, 420][n - 1], 122, true); }, 500); }
  /* ---------- Ben and his ball ---------- */
  function ben21(arm, f) { return gAt(262, 318, 1.32, who21("Ben")(arm, f)) + '<g id="bal" class="mv" style="transform:translate(334px,296px)"><g>' + ball19(21) + "</g></g>"; }
  /* ---------- the rest: be a sailor ---------- */
  var DONE21 = false;
  function sai21(k) {
    var g = k === 0 ? gAt(330, 316, 1.6, '<path d="M30 -56 L170 -190"' + s19("#5A3410", 12) + '/><path d="M30 -56 L170 -190"' + s19("#E8B45A", 6) + '/><g class="pul21">' + who21("Ben")("out", "") + "</g>") : k === 1 ? gAt(320, 200, 1.55, '<g class="trn21">' + kill19(wheel21("x")) + "</g>") : gAt(320, 268, 1.55, '<g class="hov20">' + parr21({ fly: 1 }) + "</g>");
    setG("grp", g); (k === 0 ? SFX.whoosh : k === 1 ? SFX.tick : SFX.tweet)();
    setG("ui", '<g class="pop"><rect x="110" y="8" width="380" height="58" rx="20" fill="#fff"' + s19(K19, 5) + "/>" + tt9(["Pull the rope!", "Turn the wheel!", "Fly like a parrot!"][k], 300, 49, 36, K19, 800) + "</g>");
  }
  function REST21(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      deck21({ grp: gAt(320, 316, 1.5, who21("Ben")("up", "")) }); saveAt(scene + 1); var my = run; DONE21 = false;
      function f(k) { return function () { if (my === run && !DONE21 && window.__key === key) sai21(k); }; }
      atW(key, "rope", f(0), 1, -500); atW(key, "wheel", f(1), 1, -500); atW(key, "fly", f(2), 1, -150);
      (function go(k, t) { later(function () { if (DONE21 || window.__key !== key) return; sai21(k); go((k + 1) % 3, 3600); }, t); })(0, (DUR[key] || 9000) + 1800);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE21 = true; sai21(2); setG("ui", ""); return 500; } }];
  }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "p" ? $("par") : null; }
  /* ---------- the picture on the start screen ---------- */
  function hero20() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="50 0 500 330">' + scene21("deck") + '<g transform="translate(330 104) rotate(-3) scale(1.06)">' + kill19(map21("h", 3)) + "</g>" + kill19([["today", 226, 62, -12], ["Ben", 336, 46, 8], ["kicks", 442, 92, -8], ["the ducks", 262, 150, 9], ["swim", 412, 160, -7]].map(function (a) { return '<g transform="translate(' + a[1] + " " + a[2] + ") rotate(" + a[3] + ')"><g class="tmb21">' + block21("h", a[0], 0, 0, { fs: 26 }) + "</g></g>"; }).join("") + moL21(98, 322, 0.92)) + gAt(214, 322, 1.12, who21("monkey", 1)("", "")) + gAt(328, 322, 1.12, who21("cat", 1)("wave", "")) + gAt(432, 322, 1.2, who21("parrot", 1)("", "")) + kill19(prof(512, 322, 0.7)) + "</svg></svg>"; }
  /* ===================== The Tandem Parade: shared by the lesson and the games (needs herd, mirror, camp, circus, wish and map .js) =====================
     Two complete sentences, joined with and / but, are one long bike: the first sentence rides in front (LEFT, the bike rides to the left), the second behind. */
  B19.dogD = ["#F4F0FA", "#6B5A8C", "#FFFFFF"];
  // the first sentence (orange), the second sentence (teal), and (green), but (pink)
  var D22 = { one: ["#F26B3A", "#9C3310", "#FFE7DA"], two: ["#14A0A0", "#0A5A5C", "#DDF5F3"], and: ["#1F9D55", "#0E5A2E", "#DDF6E5"], but: ["#D6247A", "#8A0F4B", "#FFE1EF"] };
  /* ---------- the rabbit; feet at (0, 0), o.arm, o.face like perf19; o.cap: a blue bike cap ---------- */
  function bun22(o) {
    o = o || {}; var K = "#6B5A8C", st = s19(K), ear = function (d) { return '<g transform="translate(' + d * 10 + ' -96) rotate(' + d * 9 + ')"><path d="M-7 2 Q-12 -44 0 -48 Q12 -44 7 2Z" fill="#F4F0FA"' + st + '/><path d="M-3 -4 Q-5 -36 0 -40 Q5 -36 3 -4Z" fill="#FFB7CC"/></g>'; };
    return '<circle cx="20" cy="-18" r="9" fill="#fff"' + st + "/>" + ear(-1) + ear(1) + perf19("dogD", o).replace(/<path d="M-16 -95 Q-34[^>]*>/, "").replace(/<path class="tl16"[^>]*>/g, "") + (o.face === "sleep" || o.face === "o" ? "" : '<rect x="-4.500" y="-70" width="9" height="8" rx="2" fill="#fff"' + s19(K, 2) + '/><path d="M0 -70 V-62"' + s19(K, 1.600) + "/>") + (o.cap ? '<path d="M-22 -88 Q-20 -108 0 -108 Q20 -108 22 -88Z" fill="#2F6FD6"' + s19("#1D3F8A") + '/><path d="M-24 -88 H-2 Q-14 -80 -34 -82Z" fill="#FFD84D"' + s19("#8A5A08") + "/>" : "");
  }
  // everybody: the drawings of who21 plus "bunny"; returns a function (arm, face)
  function who22(w) { var F = w === "bunny" ? function (a, f) { return bun22({ arm: a, face: f, cap: 1 }); } : who21(w); if (w === "bunny") F.h = 144; return F; }
  function pad22() { return '<rect x="-20" y="-16" width="40" height="30" rx="4" fill="#fff"' + s19("#1D3F8A") + '/><path d="M-12 4 L-4 -8 L4 4Z" fill="#5CC48A"/><circle cx="10" cy="-6" r="5" fill="#FFD84D"/>'; }
  function pen22() { return '<g class="scr21"><path d="M0 0 L14 -20"' + s19("#8A5A08", 9) + '/><path d="M0 0 L14 -20"' + s19("#FFD84D", 5) + "/></g>"; }
  /* what somebody does, standing on the ground at (0, 0) or on a bike seat; the names of the verbs: draw read sing dance sleep jump drum pie clap wave eat (soup) "" */
  function do22(w, v) {
    var F = who22(w), m = function (c, x) { return '<g class="' + c + '">' + x + "</g>"; };
    if (v === "draw") return F("", "") + gAt(0, -34, 1, pad22()) + gAt(4, -32, 1, pen22());
    if (v === "read") return F("", "") + gAt(0, -36, 0.9, book20());
    if (v === "sing") return m("sng19", F("wave", "o")) + note19(-40, -96, "#8C5BD9") + note19(50, -100, "#E5533D");
    if (v === "dance") return note19(-46, -96, "#E5533D") + note19(46, -100, "#2F6FD6") + m("dnc19", F("up", ""));
    if (v === "sleep") return m("slp19", F("", "sleep")) + zz19(28, -98);
    if (v === "jump") return m("jmp19", F("up", ""));
    if (v === "drum") return F("drum", "") + gAt(0, 2, 0.86, drum19());
    if (v === "pie") return F("out", "o") + m("pie19", gAt(32, -66, 1, pie19()));
    if (v === "soup") return F("", "") + gAt(0, -8, 0.62, soup19(1));
    if (v === "clap") return m("jmp19", F("up", "")); if (v === "wave") return F("wave", ""); if (v === "sad") return F("", "o");
    return F("", "");
  }
  /* ---------- half a tandem; the ground at y = 0, the seat at (0, -52). side "A" = the front half (wheel left), "B" = the back half (wheel right). The joint is at x = +92 (A) or -92 (B).
     #id moves (class mv), #idt tips (class fall22: the loose end drops to the ground), rider = html with its feet at (0, 0) ---------- */
  function whe22(x, r) { r = r || 24; return '<g transform="translate(' + x + " " + -r + ')"><g class="whl22"><circle r="' + (r - 1) + '" fill="#fff"' + s19(K19, 6) + '/><path d="M' + (4 - r) + " 0 H" + (r - 4) + " M0 " + (4 - r) + " V" + (r - 4) + " M" + -r * 0.58 + " " + -r * 0.58 + " L" + r * 0.58 + " " + r * 0.58 + " M" + r * 0.58 + " " + -r * 0.58 + " L" + -r * 0.58 + " " + r * 0.58 + '"' + s19("#7E93B8", 2.400) + '/><circle r="4.500" fill="#FFD84D"' + s19(K19, 2.400) + "/></g></g>"; }
  function bar22(c) { return s19(c[1], 11) + "/>|" + s19(c[0], 6) + "/>"; }
  function tube22(d, c) { return '<path d="' + d + '" fill="none"' + s19(c[1], 12) + '/><path d="' + d + '" fill="none"' + s19(c[0], 6.500) + "/>"; }
  function halfIn22(side, rider, o) {
    o = o || {}; var A = side === "A", c = o.c || D22[A ? "one" : "two"], d = A ? 1 : -1;
    return whe22(A ? -52 : 52) + tube22(A ? "M-52 -24 L-34 -72 M-40 -56 L0 -50 L8 -26 L-38 -56 M8 -26 L92 -34" : "M52 -24 L0 -50 L-8 -26 L52 -24 M-8 -26 L-92 -34 M-8 -26 L-36 -72", c) + '<path d="M-14 -52 H14"' + s19(K19, 9) + "/>" + (rider ? '<g transform="translate(0 -38) scale(.88)">' + rider + "</g>" : "") + tube22("M-38 -74 H-20", ["#8FA4C4", K19]) + '<circle cx="' + 8 * d + '" cy="-26" r="8" fill="#FFD84D"' + s19(K19) + '/><circle cx="' + 90 * d + '" cy="-34" r="9" fill="' + c[0] + '"' + s19(c[1], 4) + "/>";
  }
  function half22(id, side, x, y, rider, o) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 't" class="tip22' + (side === "B" ? " b22" : "") + '"><g id="' + id + 'i">' + halfIn22(side, rider, o) + "</g></g></g>"; }
  function setHalf22(id, side, rider, o) { var e = document.getElementById(id + "i"); if (e) e.innerHTML = halfIn22(side, rider, o); }
  // the joint with its word; k "and" | "but" coloured, "" neutral; t the word on it ("" = an empty joint)
  function link22(t, k) { var c = D22[k] || ["#8FA4C4", K19, "#fff"]; return '<rect x="-36" y="-18" width="72" height="36" rx="12" fill="' + c[0] + '"' + s19(c[1], 4) + '/><rect x="-29" y="-12" width="58" height="24" rx="7" fill="#fff"/>' + (t ? tt9(t, 0, 8, 23, c[1] === K19 ? K19 : c[1], 800) : ""); }
  /* the whole tandem, about 330 wide; the middle of the ground at (x, y), scale s. #id moves, #idA and #idB are the halves (half22, at x -92 and +92), #idL the joint (at 0, -34) */
  function tan22(id, x, y, s, a, b, t, o) {
    o = o || {}; return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g id="' + id + '" class="mv"><g id="' + id + 'b">' + half22(id + "A", "A", -92, 0, a, o.a) + half22(id + "B", "B", 92, 0, b, o.b) + '<g id="' + id + 'L" class="mv" style="transform:translate(0px,-34px)">' + (o.nolink ? "" : link22(t, o.k)) + "</g></g></g></g>";
  }
  /* the very long bike: L = the riders (html), 74 between two seats; the middle of the ground at (0, 0) */
  function long22(L, gap) { gap = gap || 74; var n = L.length, x0 = -(n - 1) * gap / 2, h = "", i, C = [D22.one, D22.two, D22.and, D22.but, D20.when], w = (n - 1) * gap / 2; h += whe22(-w - 52) + whe22(w + 52) + tube22("M" + (-w - 52) + " -24 L" + (-w - 34) + " -72 M" + (-w - 40) + " -56 L" + -w + " -50 M" + (w + 52) + " -24 L" + w + " -50 M" + (-w - 46) + " -30 H" + (w + 46), D22.one); for (i = 0; i < n; i++) { var x = x0 + i * gap; h += tube22("M" + x + " -50 L" + (x + 6) + " -30", C[i % 5]) + '<path d="M' + (x - 13) + " -52 h26\"" + s19(K19, 9) + "/>"; } for (i = 0; i < n; i++) { x = x0 + i * gap; h += '<g transform="translate(' + x + ' -38) scale(.8)">' + L[i] + "</g>" + tube22("M" + (x - 36) + " -72 h15", ["#8FA4C4", K19]) + '<circle cx="' + (x + 6) + '" cy="-28" r="7" fill="#FFD84D"' + s19(K19) + "/>"; } return h; }
  // a bell; class on: it rings
  function bell22(id) { return '<g id="' + id + '" class="bel22"><path d="M-30 14 Q-30 -26 0 -28 Q30 -26 30 14Z" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><path d="M-19 4 Q-18 -14 -6 -18" fill="none"' + s19("#fff", 5) + '/><path d="M-37 15 H37"' + s19("#8A5A08", 9) + '/><path d="M-37 15 H37"' + s19("#F5A623", 4) + '/><circle cy="-31" r="6" fill="#F5A623"' + s19("#8A5A08") + '/><path d="M-8 20 Q0 32 8 20Z" fill="#8A5A08"/></g>'; }
  /* the thing under the cloth: about 400 × 120, foot in the middle at (0, 0). #id: class on = the cloth flies away, class wig = it moves */
  function hide22(id) { return '<g id="' + id + '" class="hid22"><g class="wig22"><path d="M-206 5 Q-214 -44 -188 -78 Q-160 -104 -126 -82 Q-92 -112 -56 -86 Q-22 -116 14 -88 Q48 -114 84 -86 Q120 -108 156 -80 Q206 -72 206 5 Q188 -5 172 5 Q155 -5 138 5 Q121 -5 103 5 Q86 -5 69 5 Q52 -5 34 5 Q17 -5 0 5 Q-17 -5 -34 5 Q-52 -5 -69 5 Q-86 -5 -103 5 Q-121 -5 -138 5 Q-155 -5 -172 5 Q-188 -5 -206 5Z" fill="#8C5BD9"' + s19("#4E2A94", 5) + '/><path d="M-170 -76 Q-184 -40 -176 -8 M-90 -84 Q-96 -44 -88 -10 M-20 -88 Q-22 -46 -16 -10 M50 -88 Q56 -46 50 -10 M120 -82 Q132 -40 124 -8" fill="none"' + s19("#4E2A94", 3) + "/>" + [[-140, -48], [-56, -58], [18, -42], [86, -58], [160, -40], [-112, -22], [54, -20]].map(function (p) { return '<path transform="translate(' + p[0] + " " + p[1] + ')" d="M0 -9 L2.600 -3 L9 -3 L4 1.500 L6 8 L0 4 L-6 8 L-4 1.500 L-9 -3 L-2.600 -3Z" fill="#FFD84D"/>'; }).join("") + "</g></g>"; }
  /* ---------- what is under the cloth? side views, the foot at (0, 0), about 150 wide ---------- */
  function bus22() { return '<rect x="-74" y="-78" width="148" height="64" rx="12" fill="#FFB020"' + s19("#8A5A08", 4) + '/><g fill="#DFF5FF"' + s19("#8A5A08") + '><rect x="-66" y="-68" width="28" height="24" rx="4"/><rect x="-32" y="-68" width="28" height="24" rx="4"/><rect x="2" y="-68" width="28" height="24" rx="4"/><rect x="36" y="-68" width="30" height="24" rx="4"/></g><path d="M-74 -32 H74"' + s19("#E5533D", 5) + "/>" + [-42, 42].map(function (x) { return '<circle cx="' + x + '" cy="-14" r="14" fill="#fff"' + s19(K19, 6) + "/>"; }).join(""); }
  function trai22() { return '<rect x="-20" y="-74" width="46" height="56" rx="6" fill="#E5533D"' + s19("#8E2415", 4) + '/><rect x="-10" y="-66" width="26" height="22" rx="4" fill="#DFF5FF"' + s19("#8E2415") + '/><rect x="-74" y="-52" width="56" height="34" rx="10" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M-60 -52 L-64 -76 H-42 L-46 -52Z" fill="#5B6B86"' + s19(K19) + '/><rect x="34" y="-60" width="44" height="42" rx="6" fill="#4FA3F0"' + s19("#1D4F8F", 4) + "/>" + [-58, -30, 6, 44, 68].map(function (x) { return '<circle cx="' + x + '" cy="-11" r="11" fill="#fff"' + s19(K19, 5) + "/>"; }).join(""); }
  // key: bus, train, dragon, bike; x, y the middle of a w × w * .8 card
  function sus22(k) { return k === "bus" ? gAt(0, 36, 0.66, bus22()) : k === "train" ? gAt(0, 36, 0.62, trai22()) : k === "dragon" ? gAt(-2, 40, 0.62, drag20()) : gAt(0, 34, 0.36, tan22("sus", 0, 0, 1, "", "", "", { nolink: 1 })); }
  function motor22() { return '<rect x="-34" y="-34" width="68" height="44" rx="8" fill="#8FA4C4"' + s19(K19, 4) + '/><path d="M-22 -34 V-48 H-6 V-34 M8 -34 V-48 H24 V-34"' + s19(K19, 4) + ' fill="#C9D3E0"/><circle cx="-12" cy="-12" r="11" fill="#fff"' + s19(K19, 4) + '/><circle cx="18" cy="-12" r="8" fill="#FFD84D"' + s19(K19, 4) + '/><path d="M34 -20 H48 V0"' + s19(K19, 7) + ' fill="none"/>'; }
  function carr22() { return '<path d="M-20 12 Q-14 -10 8 -14 Q18 -8 14 2 Q0 14 -20 12Z" fill="#FF8A1F"' + s19("#A8480A") + '/><path d="M10 -12 q4 -14 12 -12 M12 -10 q10 -10 16 -4 M12 -8 q12 -2 14 4"' + s19("#2F8A3A", 4) + ' fill="none"/><path d="M-8 2 l5 4 M0 -4 l5 4"' + s19("#A8480A", 2.400) + "/>"; }
  function flow22(s) { return '<g transform="scale(' + (s || 1) + ')"><path d="M0 0 V-46"' + s19("#2F8A3A", 6) + '/><path d="M0 -14 q-20 -16 -26 0 q14 10 26 0Z" fill="#5CB85C"' + s19("#1F6B2A") + '/><g fill="#F2558A"' + s19("#A81F52") + '><circle cx="-14" cy="-58" r="11"/><circle cx="14" cy="-58" r="11"/><circle cx="-9" cy="-74" r="11"/><circle cx="9" cy="-74" r="11"/><circle cy="-48" r="11"/></g><circle cy="-62" r="9" fill="#FFD84D"' + s19("#8A5A08") + "/></g>"; }
  function cup22() { return '<path d="M-16 -46 H16 Q18 -20 0 -18 Q-18 -20 -16 -46Z M-10 0 H10 L6 -8 H-6Z M-3 -18 h6 v12 h-6Z" fill="#FFD84D"' + s19("#8A5A08") + '/><path d="M-16 -42 q-14 0 -10 12 q4 6 12 6 M16 -42 q14 0 10 12 q-4 6 -12 6" fill="none"' + s19("#8A5A08", 4) + "/>"; }
  /* ---------- places, 600 × 330 ---------- */
  // a street with a road from y = 262 on; o.p: a scene20 place behind (default: houses), o.flags, o.night. The bike's ground: y = 306
  function stre22(o) {
    o = o || {}; var h; if (o.p) h = scene20(o.p, o); else { var C = [["#FFD0D9", "#A81F52"], ["#FFE7A8", "#A8620A"], ["#CFE9FF", "#1D4F8F"], ["#D8F3D0", "#1F6B2A"], ["#E9DDFB", "#4E2A94"]]; h = '<rect width="600" height="330" fill="' + (o.night ? "#27306B" : "#BFE8FF") + '"/>' + (o.night ? stars20() : '<circle cx="540" cy="46" r="24" fill="#FFD84D"' + s19("#D98A0A", 4) + '/><g fill="#fff"><path d="M70 60 q10 -24 34 -16 q22 -14 34 10 q20 0 16 18 h-90 q-10 -10 6 -12Z"/><path d="M350 44 q8 -18 26 -12 q18 -10 26 8 q16 0 12 14 h-68 q-8 -8 4 -10Z"/></g>') + [[-14, 108, 96], [102, 92, 130], [218, 118, 86], [330, 98, 118], [442, 120, 100], [554, 90, 128]].map(function (q, i) { var c = C[i % 5], x = q[0], w = q[1], t = 250 - q[2]; return '<path d="M' + (x - 8) + " " + t + " L" + (x + w / 2) + " " + (t - 34) + " L" + (x + w + 8) + " " + t + 'Z" fill="' + c[1] + '"' + s19(K19) + '/><rect x="' + x + '" y="' + t + '" width="' + w + '" height="' + (252 - t) + '" fill="' + c[0] + '"' + s19(K19) + '/><rect x="' + (x + w / 2 - 12) + '" y="212" width="24" height="40" rx="4" fill="' + c[1] + '"/>' + [0.2, 0.8].map(function (f) { return '<rect x="' + (x + w * f - 11) + '" y="' + (t + 16) + '" width="22" height="24" rx="3" fill="' + (o.night ? "#FFE98A" : "#fff") + '"' + s19(c[1]) + "/>"; }).join(""); }).join("") + '<rect y="246" width="600" height="20" fill="#9BDB7A"' + s19("#4E9A3A") + "/>"; }
    return h + '<rect y="262" width="600" height="72" fill="#8A93A8"/><rect y="258" width="600" height="9" fill="#E9EDF5"' + s19("#5B6B86", 2.400) + '/><path d="M0 322 H600"' + s19("#FFFFFF", 5) + "/>" + (o.flags ? flags20() : "");
  }
  // clouds of trees and lamps that pass while the bike rides to the left (class roll22 moves them)
  function pass22() { var h = "", i; for (i = 0; i < 3; i++) h += '<g transform="translate(' + (i * 300 - 260) + ' 0)">' + tree20(40, 262, 0.9) + '<path d="M190 262 V170"' + s19("#5B6B86", 6) + '/><circle cx="190" cy="160" r="13" fill="#FFE98A"' + s19("#8A5A08", 4) + "/></g>"; return '<g class="roll22">' + h + "</g>"; }
  /* a sentence of two halves on cards, the middle at (x, y): a, b texts, t the word in the middle; o.fs, o.max; o.col: coloured (after the answer), o.lit "a" | "t" | "b" yellow. ids: o.id + "a", "t", "b" */
  function sen22(a, t, b, x, y, o) {
    o = o || {}; var fs = o.fs || 27, mx = o.max || 584, id = o.id || "sn", P = [[a, "one", "a"], [t, t, "t"], [b, "two", "b"]].filter(function (p) { return p[0]; }), W, S, h = "", X;
    for (;;) { W = P.map(function (p) { return p[0].length * fs * 0.52 + (p[2] === "t" ? 26 : 24); }); S = W.reduce(function (q, w) { return q + w + 6; }, -6); if (S <= mx) break; fs *= 0.97; }
    X = x - S / 2; P.forEach(function (p, i) { var c = o.col && D22[p[1]] ? D22[p[1]] : ["", "#5A2A9E", "#fff"], f = o.lit === p[2] ? "#FFEE58" : c[2]; h += '<g id="' + id + p[2] + '" class="mv" style="transform:translate(' + (X + W[i] / 2).toFixed(1) + "px," + y + 'px)"><rect x="' + -W[i] / 2 + '" y="' + -fs * 0.86 + '" width="' + W[i] + '" height="' + fs * 1.72 + '" rx="11" fill="' + f + '"' + s19(c[1], 4) + "/>" + tt9(p[0], 0, fs * 0.35, fs, K19, 700) + "</g>"; X += W[i] + 6; }); return h;
  }
  /* ===================== The Tandem Parade, the lesson: street, sentences and tasks (the bike itself comes from tb/bike.js) ===================== */
  var SX22 = 1.1;
  // the verbs of do22, with the action easy to see: a microphone, a twirl, a spoon, a high jump
  function mic22() { return '<g transform="translate(-19 -58) rotate(28)"><path d="M0 4 V30"' + s19(K19, 9) + '/><path d="M0 4 V30"' + s19("#5B6B86", 4) + '/><circle r="9" fill="#8FA4C4"' + s19(K19) + '/><path d="M-6 -2 H6 M-5 3 H5"' + s19(K19, 1.6) + "/></g>"; }
  function W22(w, v) {
    var F = who22(w), m = function (c, x) { return '<g class="' + c + '">' + x + "</g>"; };
    if (v === "sing") return m("sng19", F("", "o")) + mic22() + note19(-44, -92, "#8C5BD9") + note19(48, -104, "#E5533D") + note19(56, -64, "#2F6FD6");
    if (v === "dance") return note19(-52, -92, "#E5533D") + note19(54, -96, "#2F6FD6") + m("twl22", m("dnc19", F("up", "")));
    if (v === "jump") return '<path d="M-26 -4 v-16 M0 2 v-16 M26 -4 v-16"' + s19("#fff", 5) + "/>" + m("hjp22", F("up", ""));
    if (v === "soup") return F("", "o") + gAt(0, -8, 0.62, soup19(1)) + '<g class="spo22"><path d="M10 -40 L30 -58"' + s19("#5B6B86", 6) + '/><path d="M10 -40 L30 -58"' + s19("#fff", 2.4) + '/><ellipse cx="7" cy="-37" rx="8" ry="5.500" fill="#F5A623"' + s19("#5B6B86", 2.6) + "/></g>";
    return do22(w, v);
  }
  // Mo and Bolt roll along on boards
  function brd22(x) { return '<g transform="translate(' + x + ' 312)"><rect x="-32" y="-15" width="64" height="8" rx="4" fill="#FFD84D"' + s19("#8A5A08") + "/>" + [-20, 20].map(function (w) { return '<g transform="translate(' + w + ' -4)"><g class="whlS22"><circle r="6" fill="#fff"' + s19(K19, 3) + '/><path d="M-5 0 H5"' + s19("#7E93B8", 2) + "/></g></g>"; }).join("") + "</g>"; }
  function np22(h) { return h.replace('<g class="pop">', "<g>"); } // no new entrance at every step
  function cast22() { return brd22(42) + '<g id="moH">' + np22(mo(42, 298, 0.6)) + "</g>" + brd22(560) + np22(prof(560, 298, 0.52)); }
  /* ---------- the stage ---------- o: w (world html), p (place), ride, grp, act, its, ui, cast (html; not given = Mo and Bolt), sgn */
  function wld22(p) { return stre22({ p: p }) + pass22(); }
  function st22(o) {
    o = o || {}; LM.sc = null;
    show(svg('<rect width="600" height="330" fill="#BFE8FF"/><g id="wld">' + (o.w || wld22(o.p)) + '</g><g id="sgn">' + (o.sgn || "") + '</g><g id="cst">' + (o.cast == null ? cast22() : o.cast) + '</g><g id="grp">' + (o.grp || "") + '</g><g id="act">' + (o.act || "") + '</g><g id="ui">' + (o.ui || "") + '</g><g id="its">' + (o.its || "") + '</g><g id="sb"></g><g id="fx"></g>')); board(false); cls("sv", "stop22", !o.ride);
  }
  function ride22(on) { cls("sv", "stop22", on === false); }
  // the road turns: a new street comes in from the left
  function turn22(p, more) { var w = $("wld"); if (!w) return; w.innerHTML = '<g class="swp22">' + wld22(p) + '<g class="old22" transform="translate(600 0)">' + w.innerHTML + "</g></g>"; setG("sgn", ""); ride22(); var b = $("t1b"); if (b) { b.classList.remove("lea22"); void b.getBoundingClientRect(); b.classList.add("lea22"); } SFX.whoosh(); later(function () { var e = w.querySelector(".old22"); if (e) e.parentNode.removeChild(e); }, 1200); if (more) later(more, 950); }
  // a road sign between the riders: straight on (and), a turn (but)
  function arr22(k, c) { return k === "and" ? '<path d="M0 15 V-13 M-11 -3 L0 -15 L11 -3" fill="none"' + s19(c, 7) + "/>" : '<path d="M11 16 V2 Q11 -7 2 -7 H-12 M-3 -17 L-14 -7 L-3 3" fill="none"' + s19(c, 7) + "/>"; }
  function sign22(k, x) { var c = D22[k]; return '<g transform="translate(' + (x || 300) + ' 262)"><path d="M0 0 V-54"' + s19("#5B6B86", 7) + '/><g transform="translate(0 -84)"><g class="cldn16"><rect x="-27" y="-27" width="54" height="54" rx="12" fill="#fff"' + s19(c[1], 5) + "/>" + arr22(k, c[0]) + "</g></g></g>"; }
  /* ---------- halves ---------- */
  function sup22(id, side) { var e = $(id + "i"); if (e && !$(id + "w")) e.insertAdjacentHTML("beforeend", '<g id="' + id + 'w" class="up22">' + whe22(side === "A" ? 88 : -88, 15) + "</g>"); } // a little wheel: this half can ride alone
  function T22(a, b, t, o) { return tan22("t1", 300, 306, SX22, a, b, t, o); }
  function join22(t) { rm("t1Aw"); rm("t1Bw"); setG("t1L", link22(t, t)); SFX.click(); }
  /* ---------- the sentence: a row of cards ---------- P: [[text, "one" | "two" | "and" | "but" | "", id]]; "" text = an empty card */
  var R22 = { P: {} };
  function row22(P, o) {
    o = o || {}; var fs = o.fs || 28, mx = o.max || 586, y = o.y || 34, x0 = o.x || 300, W, S, h = "", X, gp = function (i) { return P[i + 1] ? (P[i + 1][1] && P[i + 1][1] === P[i][1] ? 2 : 7) : 0; };
    for (;;) { W = P.map(function (p) { return p[0] ? w22(p[0], fs) + 24 : 60; }); S = W.reduce(function (q, w, i) { return q + w + gp(i); }, 0); if (S <= mx) break; fs *= 0.98; }
    R22 = { P: {}, y: y, fs: fs }; X = x0 - S / 2;
    P.forEach(function (p, i) { var c = D22[p[1]] || ["", "#5A2A9E", "#fff"], H = fs * 1.72, w = W[i], x = X + w / 2; R22.P[p[2]] = { x: x, w: w, k: p[1] }; h += '<g id="' + p[2] + '" class="mv" style="transform:translate(' + x.toFixed(1) + "px," + y + 'px)"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="11" fill="' + (p[0] ? c[2] : "#FFF7DC") + '"' + s19(p[0] ? c[1] : "#8A5A08", 4) + "/>" + (p[0] ? tt9(p[0], 0, fs * 0.35, fs, K19, 700) : tt9("?", 0, fs * 0.35, fs, "#8A5A08", 800)) + '<rect x="' + (-w / 2 - 3) + '" y="' + (-H / 2 - 10) + '" width="' + (w + 6) + '" height="' + (H + 20) + '" fill="#fff" fill-opacity="0"/></g>'; X += w + gp(i); });
    return h;
  }
  function w22(t, fs) { var w = 0, i, c; for (i = 0; i < t.length; i++) { c = t.charAt(i); w += /[mwMW]/.test(c) ? 0.8 : /[il.,'!j]/.test(c) ? 0.27 : /[ tfr]/.test(c) ? 0.36 : /[A-Z]/.test(c) ? 0.62 : 0.54; } return w * fs; }
  // the usual row: sentence one, the joining word, sentence two; col 0 = neutral
  function rs22(a, t, b, o) { o = o || {}; var c = o.col !== 0; setG("sb", row22([[a, c ? "one" : "", "sa"], [t, c ? t : "", "st"], [b, c ? "two" : "", "sb1"]].filter(function (p) { return p[0] != null; }), o)); }
  function lt22(key, a, t, b) { var m = {}; if (a) m.sa = a; if (t) m.st = t; if (b) m.sb1 = b; light20(key, m); }
  // a label right under the words it explains, in their colour
  function lab22(a, z, t, zh, d) { // d: -1 the label ends at the right edge of its words, 1 it starts at their left edge
    var A = R22.P[a], Z = R22.P[z || a], c = D22[A.k] || ["", "#5A2A9E", "#fff"], x0 = A.x - A.w / 2, x1 = Z.x + Z.w / 2, y = R22.y + R22.fs * 0.86 + 6, w = Math.max(w22(t, 24), zh.length * 19) + 26, m = Math.min(Math.max(d && w > x1 - x0 - 6 ? (d < 0 ? x1 - w / 2 - 2 : x0 + w / 2 + 2) : (x0 + x1) / 2, w / 2 + 4), 596 - w / 2);
    return '<g id="' + "lb" + a + '"><path d="M' + (x0 + 5) + " " + y + " v7 H" + (x1 - 5) + ' v-7" fill="none"' + s19(c[1], 5) + '/><g class="cldn16"><rect x="' + (m - w / 2) + '" y="' + (y + 10) + '" width="' + w + '" height="54" rx="13" fill="' + c[2] + '"' + s19(c[1], 4.5) + "/>" + tt9(t, m, y + 34, 24, c[1], 800) + tt9(zh, m, y + 57, 19, K19, 700) + "</g></g>";
  }
  function add22(h) { var u = $("ui"); if (u && h) { u.insertAdjacentHTML("beforeend", h); SFX.pop(); } }
  // a word with its meaning on a white card
  function trm22(t, zh, x, y, k, big) { var c = k ? D22[k][1] : "#1D3F8A", f = big || 28, w = Math.max(w22(t, f), zh.length * f * 0.78) + 40; return '<g class="cldn16"><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + f * 2.45 + '" rx="16" fill="#fff"' + s19(c, 5) + "/>" + tt9(t, x, y + f * 1.12, f, c, 800) + tt9(zh, x, y + f * 2.02, f * 0.74, K19, 700) + "</g>"; }
  /* ---------- riders who do something special ---------- */
  function big22(w, s) { return gAt(0, 0, s, who22(w)("", "")); }
  function bub22(x, y, h) { return '<g transform="translate(' + x + " " + y + ')"><circle cx="-34" cy="34" r="5" fill="#fff"' + s19(K19, 2.4) + '/><circle cx="-26" cy="22" r="8" fill="#fff"' + s19(K19, 2.6) + '/><ellipse rx="36" ry="27" fill="#fff"' + s19(K19, 3) + "/>" + h + "</g>"; }
  function loud22() { return W22("lion", "sing") + note19(-62, -50, "#2F6FD6", 1.3) + note19(-14, -124, "#D6247A", 1.3); }
  function want22() { return who22("bear")("up", "o") + bub22(66, -112, gAt(0, 4, 1, pie19())); }
  function hot22(w) { return who22(w)("", "o") + '<g transform="translate(40 -122)"><g class="shw22"><circle r="14" fill="#FFD84D"' + s19("#D98A0A") + '/><path d="M0 -21 V-26 M0 21 V26 M-21 0 H-26 M21 0 H26 M-15 -15 L-19 -19 M15 15 L19 19 M15 -15 L19 -19 M-15 15 L-19 19"' + s19("#F28C1E", 4) + '/></g></g><g fill="#4FA3F0"' + s19("#1D4F8F", 2) + ">" + [[-27, -92, 0], [27, -84, 0.3]].map(function (p) { return '<g transform="translate(' + p[0] + " " + p[1] + ')"><path class="drp22" style="animation-delay:-' + p[2] + 's" d="M0 -8 Q7 2 0 5 Q-7 2 0 -8Z"/></g>'; }).join("") + '</g><circle cx="-12" cy="-76" r="5" fill="#FF7A6B"/><circle cx="12" cy="-76" r="5" fill="#FF7A6B"/>'; }
  function flk22(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g class="shw22"><path d="M0 -12 V12 M-10 -6 L10 6 M-10 6 L10 -6"' + s19("#2F6FD6", 4) + "/></g></g>"; }
  function cold22(w) { return '<g class="shv22">' + who22(w)("", "o") + '<path d="M-19 -64 Q0 -54 19 -64 L18 -54 Q0 -45 -18 -54Z M6 -54 L18 -56 L20 -30 L9 -29Z" fill="#E5533D"' + s19("#8E2415") + '/><path d="M10 -40 L20 -42"' + s19("#fff", 3) + "/></g>" + flk22(-42, -98) + flk22(42, -106) + flk22(-46, -56, 0.8) + flk22(46, -62, 0.8); }
  function pool22(h) { return h + '<path d="M-50 -22 Q-40 -30 -28 -22 T-4 -22 T20 -22 T50 -22 L46 2 Q0 12 -46 2Z" fill="#6DC1F5"' + s19("#1D6FB0") + '/><path d="M-32 -10 q8 -6 16 0 t16 0 t16 0" fill="none"' + s19("#fff", 3) + "/>"; }
  function cld22(h) { return h + [[-26, 0], [-8, 0.35], [10, 0.15], [28, 0.5]].map(function (p) { return '<g transform="translate(' + p[0] + ' -112)"><path class="drp22" style="animation-delay:-' + p[1] + 's" d="M0 -6 V6"' + s19("#2F6FD6", 4) + "/></g>"; }).join("") + '<path d="M-38 -120 q-6 -16 12 -18 q8 -18 28 -8 q20 -8 24 10 q16 2 12 16Z" fill="#C9D3E0"' + s19("#4A5670") + "/>"; }
  function swim22(ok) { return pool22('<g class="' + (ok ? "swm22" : "shv22") + '">' + who22(ok ? "duck" : "cat")(ok ? "" : "up", ok ? "" : "o") + "</g>"); }
  // two riders on one short bike: one sentence, no joint
  function solo22(id, a, b, x, s) { var h = long22([a, b], 88); D22.two.forEach(function (c, i) { h = h.split(c).join(D22.one[i]); }); return '<g transform="translate(' + (x || 300) + " 306) scale(" + (s || 1.18) + ')"><g id="' + id + '" class="mv"><g id="' + id + 'b">' + h + "</g></g></g>"; }
  function handle22(id, x, y, s, c) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g id="' + id + '"><circle r="58" fill="#fff"' + s19(K19, 5) + '/><g id="' + id + 't" class="' + (c || "trnO22") + '"><path d="M0 34 V-6 M-36 -14 Q-20 -22 0 -8 Q20 -22 36 -14"' + s19(K19, 14) + ' fill="none"/><path d="M0 34 V-6 M-36 -14 Q-20 -22 0 -8 Q20 -22 36 -14"' + s19("#FFD84D", 7) + ' fill="none"/><path d="M-44 -16 L-30 -18 M44 -16 L30 -18"' + s19("#E5533D", 14) + '/></g><path d="M22 -40 Q0 -54 -22 -40 M-20 -53 L-24 -39 L-9 -36" fill="none"' + s19("#D6247A", 5) + "/></g></g>"; }
  /* ---------- the guess cards ---------- */
  var SUS22 = ["bus", "train", "dragon", "bike"], SN22 = ["bus", "train", "dragon", "long bike"], VX22 = [80, 227, 373, 520], OFF22 = {};
  function vote22(i, on, y) { return '<g transform="translate(' + VX22[i] + " " + (y || 70) + ')"><rect x="-68" y="-58" width="136" height="122" rx="17" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + '/><g transform="translate(0 -12)">' + kill19(sus22(SUS22[i])) + "</g>" + tt9(SN22[i], 0, 54, 25, K19, 800) + "</g>"; }
  function x22(i, y) { return '<g transform="translate(' + VX22[i] + " " + ((y || 70) - 14) + ')"><g class="crs22"><path d="M-44 -34 L44 34 M44 -34 L-44 34"' + s19("#fff", 17) + '/><path d="M-44 -34 L44 34 M44 -34 L-44 34"' + s19("#D6321E", 10) + "/></g></g>"; }
  function crumbs22() { return gAt(96, 326, 0.5, carr22()) + gAt(500, 325, 0.44, carr22()) + '<g fill="#FF8A1F"' + s19("#A8480A", 1.6) + '><circle cx="112" cy="320" r="3"/><circle cx="120" cy="325" r="2.600"/><circle cx="482" cy="324" r="3"/></g>'; }
  // the thing under the cloth, up: the cloth is lifted a little and wheels show
  function hid22(s, up) { return '<g transform="translate(300 312) scale(' + (s || 0.92) + ')">' + (up ? whe22(-150) + whe22(150) : "") + '<g transform="translate(0 ' + (up ? -24 : 0) + ')">' + hide22("hh") + "</g></g>"; }
  function wig22(ms) { cls("hh", "wig"); SFX.squeak(); later(function () { cls("hh", "wig", false); }, ms || 1300); }
  function VOTE22(key, en, zh, ok, okzh) {
    return [key, en, zh, function () { st22({ grp: hid22(0.92) + crumbs22(), its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, vote22(i)); }).join("") }); later(function () { wig22(1600); }, 900); SN22.forEach(function (w, i) { atW(key, w.split(" ")[0], function () { cls("p" + i, "wig9"); SFX.pop(); later(function () { cls("p" + i, "wig9", false); }, 700); }); }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2", "p3"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); [0, 1, 2, 3].forEach(function (j) { $("p" + j).firstChild.innerHTML = vote22(j, i === j); }); SFX.pop(); sparkle(VX22[i], 70, true); return 500; }, onOk: function () { wig22(1500); H9(key + "ok", 300); }, ok: [key + "ok", ok, okzh] }];
  }
  /* ---------- a clue: the sentence and the cloth; then the cards ---------- */
  function CLUE22(key, en, zh, A, t, B, lit, more, m) {
    return [key, en, zh, function () { st22({ grp: hid22(1, m && m.up) + crumbs22() }); rs22(A, t, B); lt22(key, lit[0], t, lit[1]); later(function () { wig22(1200); }, 300); if (more) more(); H9(key, 900); }];
  }
  var CY22 = 126;
  function CROSS22(key, en, zh, S3, need, ok, okzh, nos, onok) {
    function redraw() { setG("ui", Object.keys(OFF22).map(function (i) { return x22(+i, CY22); }).join("")); }
    return [key, en, zh, function () {
      OFF22 = key === "cq3" ? {} : { 2: 1 };
      st22({ grp: hid22(0.74), its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, vote22(i, 0, CY22)); }).join("") }); $("its").parentNode.insertBefore($("its"), $("ui")); rs22(S3[0], S3[1], S3[2], { fs: 26, y: 30 }); redraw();
    }, { act9: "cross", items: ["p0", "p1", "p2", "p3"], need: need, nos: nos, hint: need.length > 1 ? "Tap two pictures <small>点两幅图</small>" : "Tap the picture <small>点这幅图</small>", redraw: redraw, ok: [key + "ok", ok, okzh], onOk: function () { if (onok) onok(); H9(key + "ok", 900); } }];
  }
  function crossTask22(q, cb) {
    var U = base21(q), left = q.need.slice(), T = U.T; T.need = q.need; T.items = q.items; T.off = Object.keys(OFF22).map(Number);
    q.items.forEach(function (id, i) {
      if (OFF22[i]) return; var e = $(id); e.classList.add("grabT");
      e.addEventListener("pointerdown", function (ev) {
        if (!U.ok() || OFF22[i]) return; ev.preventDefault();
        if (q.need.indexOf(i) >= 0) { U.stop(); OFF22[i] = 1; q.redraw(); SFX.stomp(); e.classList.remove("grabT"); left.splice(left.indexOf(i), 1); if (!left.length) { U.lock(); later(function () { U.yes(cb); }, 500); } return; }
        U.lock(); e.classList.add("shk21"); if (i !== 2) { $("fx").insertAdjacentHTML("beforeend", '<g id="hnk">' + say9(Math.min(Math.max(VX22[i], 80), 520), CY22 + 92, ["Beep, beep!", "Choo, choo!", "", "Ring, ring!"][i]) + "</g>"); (i === 3 ? ring22 : SFX.honk)(); later(function () { rm("hnk"); }, 2200); } later(function () { e.classList.remove("shk21"); }, 450); U.no(q.nos[i], 500);
      });
    });
  }
  /* ---------- drag the back half that fits ---------- A [rider, text], t, B [[rider, text, falls?]], ans */
  function HALF22(key, en, zh, A, t, B, ans, lit, ok, okzh, no, o) {
    o = o || {}; var X = o.X || [300, 486], CX = o.C || X, s = 0.86, AX = 116, JX = AX + 92 * s;
    function cardH(i) { var w = w22(B[i][1], 24) + 22; return '<g transform="translate(' + CX[i] + ' 104)"><rect x="' + -w / 2 + '" y="-22" width="' + w + '" height="44" rx="11" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9(B[i][1], 0, 8, 24, K19, 700) + "</g>"; }
    function half(i) { return '<g transform="translate(' + X[i] + " 306) scale(" + s + ')"><g id="k' + i + 't" class="tip22 b22"><g id="k' + i + 'r">' + halfIn22("B", '<g id="k' + i + 'f">' + B[i][0] + "</g>", { c: ["#C9B6F5", "#5A2A9E"] }) + "</g></g></g>"; }
    return [key, en, zh, function () {
      st22({ cast: '<g id="moH">' + mo(22, 318, 0.42) + "</g>" + prof(577, 318, 0.4), grp: '<g transform="translate(' + AX + " 306) scale(" + s + ')">' + half22("t1A", "A", 0, 0, A[0]) + '<g transform="translate(92 -34)">' + link22(t, "") + "</g></g>", its: [0, 1].map(function (i) { return itm("k" + i, '<rect x="' + (X[i] - 84) + '" y="86" width="150" height="230" fill="#fff" fill-opacity="0"/>' + half(i) + cardH(i)); }).join("") }); rs22(A[1], t, "", { col: 0 }); lt22(key, lit[0], t, null);
    }, { act9: "car", items: ["k0", "k1"], ans: ans, r: 120, at: [0, 1].map(function (i) { return [JX + 92 * s - X[i], 0]; }), hint: "Drag a back half to the bike, or tap it <small>把后半辆拖过去，也可以点一下</small>",
      good: function () { st22({ ride: 1, grp: T22(A[0], B[ans][0], t, { k: t }) }); rs22(A[1], t, B[ans][1]); SFX.click(); if (t === "but") turn22(o.p || "park"); else setG("sgn", sign22(t)); return t === "but" ? 900 : 300; },
      bad: function (i) { $("fx").insertAdjacentHTML("beforeend", '<g id="jlk" transform="translate(' + JX + " " + (306 - 34 * s) + ") scale(" + s + ')">' + link22(t, "") + "</g>"); if (i) put21("k0", X[1] - X[0], 0, 240); if (B[i][2]) { cls("k" + i + "t", "fall22"); later(function () { cls("k" + i + "f", "fal22"); SFX.stomp(); }, 350); } else { cls("k" + i + "r", "wob22"); SFX.honk(); } return 900; },
      back: function (i) { rm("jlk"); if (i) put21("k0", 0, 0, 350); cls("k" + i + "t", "fall22", false); cls("k" + i + "f", "fal22", false); cls("k" + i + "r", "wob22", false); },
      onOk: function () { lt22(key + "ok", lit[0], t, lit[1]); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- put "and" or "but" on the joint ---------- */
  function JOIN22(key, en, zh, A, B, ans, lit, ok, okzh, no, p) {
    var L = ["and", "but"], X = [218, 382], JY = 306 - 34 * SX22;
    return [key, en, zh, function () { st22({ grp: T22(A[0], B[0], "", {}), its: [0, 1].map(function (i) { return itm("w" + i, '<g transform="translate(' + X[i] + ' 104) scale(1.5)">' + link22(L[i], "") + "</g>"); }).join("") }); rs22(A[1], "", B[1], { col: 0 }); lt22(key, lit[0], null, lit[1]); },
      { act9: "car", items: ["w0", "w1"], ans: ans, r: 80, at: X.map(function (x) { return [300 - x, JY - 104]; }), hint: "Drag a word to the joint, or tap it <small>把词拖到连接处，也可以点一下</small>",
        good: function () { var t = L[ans]; setG("its", ""); setG("t1L", link22(t, t)); rs22(A[1], t, B[1]); SFX.click(); ride22(); if (t === "but") turn22(p || "garden"); else setG("sgn", sign22(t)); return 700; },
        bad: function () { cls("t1b", "wob22"); SFX.honk(); return 700; }, back: function () { cls("t1b", "wob22", false); },
        onOk: function () { lt22(key + "ok", lit[0], L[ans], lit[1]); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- one sentence or two? ---------- */
  function ONE22(key, en, zh, T, R, ans, ok, okzh, no) {
    var L = [["one sentence", "一个句子"], ["two sentences", "两个句子"]];
    function cd(i, st) { var x = i ? 445 : 155; return '<rect x="' + (x - 116) + '" y="66" width="232" height="70" rx="17" fill="' + (st ? st[0] : "#fff") + '"' + s19(st ? st[1] : "#2F5FB8", st ? 7 : 5) + "/>" + tt9(L[i][0], x, 97, 29, K19, 800) + tt9(L[i][1], x, 125, 22, K19, 700); }
    function P(col) { return ans ? [[T[0], col ? "one" : "", "sa"], ["and", col ? "and" : "", "st"], [T[1], col ? "two" : "", "sb1"]] : [[T[0], col ? "one" : "", "sa"], [T[1], col ? "one" : "", "st"]]; }
    function whole() { setG("sb", row22([[ans ? T[0] + " and " + T[1] : T.join(" "), "", "sa"]])); }
    function crowd() { setG("grp", gAt(228, 314, 1.12, R[0]) + gAt(372, 314, 1.12, R[1])); ride22(false); }
    return [key, en, zh, function () { st22({ its: itm("p0", cd(0)) + itm("p1", cd(1)) }); crowd(); whole(); light20(key, { sa: (T[0] + (ans ? " and " : " ") + T[1]) }); },
      { act9: "car", tp: true, items: ["p0", "p1"], ans: ans, hint: "Tap your answer <small>点你的答案</small>",
        good: function (i) { $("p" + i).firstChild.innerHTML = cd(i, ["#DFF5E7", "#1F8F55"]); later(function () {
          setG("its", ""); setG("sb", row22(P(1))); fx(poof20(300, 250, 2)); SFX.poof(); ride22();
          if (ans) { setG("grp", T22(R[0], R[1], "and", { k: "and" })); later(apart22, 1000); } else { setG("grp", solo22("s1", R[0], R[1])); add22(lab22("sa", "sa", "who", "谁", -1) + lab22("st", "st", "what they do", "做什么", 1)); }
        }, 650); return ans ? 1900 : 1100; },
        bad: function (i) { $("p" + i).firstChild.innerHTML = cd(i, ["#FFE1DB", "#E5533D"]); if (ans) { setG("grp", T22(R[0], R[1], "and")); later(apart22, 500); return 1300; } setG("grp", solo22("s1", R[0], R[1])); later(function () { cls("s1b", "wob22"); SFX.honk(); }, 400); return 1000; },
        back: function (i) { $("p" + i).firstChild.innerHTML = cd(i); crowd(); },
        onOk: function () { if (ans) light20(key + "ok", { sa: T[0], sb1: T[1] }); else light20(key + "ok", { sa: T[0], st: T[1] }); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: [no, no] }];
  }
  // the two halves go apart, and each one rides alone
  function apart22() { put21("t1L", 0, -250, 420); put21("t1A", -92 - 34, 0, 500); put21("t1B", 92 + 34, 0, 500); SFX.pop(); later(function () { setG("t1L", ""); sup22("t1A", "A"); sup22("t1B", "B"); SFX.chime(); ride22(); }, 520); }
  /* ---------- which one is a compound sentence? three rows ---------- */
  var PQ22 = ["The dog and the frog jump.", "The big red bus.", "Mia sings, and the bear dances."];
  function rwp22(i, c) { var y = 34 + i * 51; return '<rect x="76" y="' + (y - 22) + '" width="448" height="44" rx="13" fill="#fff"' + s19(c || "#2F5FB8", c ? 7 : 4.5) + "/>" + tt9(PQ22[i], 300, y + 10, 28, K19, 700); }
  /* ---------- choose the road ---------- */
  function ROAD22(key, en, zh, A, B, ans, lit, ok, okzh, no, p) {
    var L = ["and", "but"], X = [77, 523];
    function bd(i, st) { return '<rect x="' + (X[i] - 73) + '" y="68" width="146" height="72" rx="15" fill="' + (st ? st[0] : "#fff") + '"' + s19(st ? st[1] : "#2F5FB8", st ? 7 : 5) + "/>" + gAt(X[i] - 42, 104, 1.2, arr22(L[i], "#5B6B86")) + tt9(L[i], X[i] + 24, 116, 35, K19, 800); }
    return [key, en, zh, function () { st22({ grp: T22(A[0], B[0], "", {}), its: itm("p0", bd(0)) + itm("p1", bd(1)) }); rs22(A[1], "", B[1], { col: 0 }); lt22(key, lit[0], null, lit[1]); },
      { act9: "car", tp: true, items: ["p0", "p1"], ans: ans, hint: "Tap a road sign <small>点一块路牌</small>",
        good: function (i) { $("p" + i).firstChild.innerHTML = bd(i, ["#DFF5E7", "#1F8F55"]); later(function () { var t = L[ans]; setG("its", ""); setG("t1L", link22(t, t)); rs22(A[1], t, B[1]); ride22(); SFX.click(); if (t === "but") turn22(p || "beach"); else setG("sgn", sign22(t)); }, 450); return 1200; },
        bad: function (i) { $("p" + i).firstChild.innerHTML = bd(i, ["#FFE1DB", "#E5533D"]); cls("t1b", "wob22"); fx(poof20(118, 290, 1)); SFX.honk(); return 900; }, back: function (i) { $("p" + i).firstChild.innerHTML = bd(i); cls("t1b", "wob22", false); },
        onOk: function () { lt22(key + "ok", lit[0], L[ans], lit[1]); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  function act9Task(q, cb) { var a = q.act9; return a === "pull" ? pullTask(q, cb) : a === "ord" ? ordTask21(q, cb) : a === "cross" ? crossTask22(q, cb) : carTask(q, cb); }
  /* ---------- the rest: ride along ---------- */
  function mov22(k) {
    var g = k === 0 ? '<g class="rid22">' + solo22("s1", who22("Ben")("up", ""), who22("Mia")("up", ""), 300, 1.3) + "</g>" : k === 1 ? gAt(300, 230, 2.7, bell22("rb")) : handle22("rh", 300, 196, 1.75, "trnL22");
    setG("grp", g); ride22(k !== 1); if (k === 1) { cls("rb", "on"); ring22(); } else if (k === 0) SFX.whir(); else SFX.whoosh();
    setG("ui", '<g class="pop"><rect x="110" y="10" width="380" height="58" rx="20" fill="#fff"' + s19(K19, 5) + "/>" + tt9(["Pedal, pedal, pedal!", "Ring the bell!", "Turn left!"][k], 300, 51, 36, K19, 800) + "</g>");
  }
  function ring22() { [0, 0.16, 0.32].forEach(function (d) { bz(1760, d, 0.18, "sine", 0.16); bz(2217, d + 0.07, 0.2, "sine", 0.12); }); }
  function REST22(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      st22({ ride: 1, grp: solo22("s1", who22("Ben")("wave", ""), who22("Mia")("wave", ""), 300, 1.3) }); saveAt(scene + 1); var my = run; DONE21 = false;
      function f(k) { return function () { if (my === run && !DONE21 && window.__key === key) mov22(k); }; }
      atW(key, "pedal", f(0), 1, -400); atW(key, "ring", f(1), 1, -200); atW(key, "turn", f(2), 1, -200);
      (function go(k, t) { later(function () { if (DONE21 || window.__key !== key) return; mov22(k); go((k + 1) % 3, 3600); }, t); })(0, (DUR[key] || 9000) + 1800);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE21 = true; mov22(0); setG("ui", ""); return 500; } }];
  }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "r" ? $("bun") : null; }
  function bunR22(x, y, s, o) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g id="bun"><g>' + bun22(Object.assign({ cap: 1 }, o)) + "</g></g></g>"; }
  /* ---------- the picture on the start screen ---------- */
  function hero20() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="60 0 500 330">' + kill19(stre22({ flags: 1 }) + gAt(424, 268, 0.6, hide22("h")) + tan22("h", 296, 308, 1, W22("dog", "wave"), W22("cat", "sing"), "and", { k: "and" }) + mo(516, 322, 0.76) + prof(98, 322, 0.62)) + "</svg></svg>"; }
  /* ===================== The Snow Globe That Remembers: shared by the lesson and the games (needs herd, mirror, camp, circus, wish, map .js and bike.js) =====================
     The globe remembers last night: shake it, the vowel in the verb changes, and it plays what already happened. Yellow = every day (sun), purple = last night (moon). */
  var D23 = { day: ["#F5A623", "#8A5A08", "#FFF3C9"], night: ["#7A4FD0", "#43208A", "#EDE4FF"] };
  /* ---------- small things; the middle of the foot at (0, 0) ---------- */
  function sn23(c, w) { return s19(c || "#8FB4D9", w); }
  function pine23(x, y, s) { return gAt(x, y, s, '<rect x="-7" y="-20" width="14" height="20" fill="#8A5A20"' + s19("#5A3410") + '/><path d="M0 -118 L-26 -76 H-14 L-38 -44 H-22 L-48 -14 H48 L22 -44 H38 L14 -76 H26Z" fill="#2F8F6B"' + s19("#175540") + '/><path d="M0 -118 L-15 -94 Q-8 -88 0 -95 Q8 -88 15 -94Z M-30 -55 L-14 -76 Q0 -66 14 -76 L30 -55 Q18 -62 8 -53 Q-2 -62 -12 -53 Q-20 -61 -30 -55Z" fill="#fff"/>'); }
  function ball23(r) { return '<circle cy="' + -r + '" r="' + r + '" fill="#fff"' + sn23() + '/><path d="M' + -r * 0.55 + " " + -r * 1.35 + " Q" + -r * 0.4 + " " + -r * 1.65 + " " + -r * 0.05 + " " + -r * 1.68 + '" fill="none"' + s19("#DCEBFA", 5) + "/>"; }
  function box23(w, h, c, k) { return '<rect x="' + -w / 2 + '" y="' + -h + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || "#D9A25F") + '"' + s19(k || "#7A4A12", 4) + '/><path d="M' + (-w / 2 + 8) + " " + -h / 2 + " H" + (w / 2 - 8) + '"' + s19(k || "#7A4A12") + "/>"; }
  function log23() { return '<rect x="-62" y="-34" width="124" height="34" rx="17" fill="#A8672F"' + s19("#5A3410", 4) + '/><ellipse cx="50" cy="-17" rx="12" ry="16" fill="#E8C08A"' + s19("#5A3410") + '/><ellipse cx="50" cy="-17" rx="5" ry="8" fill="none"' + s19("#A8672F", 2.4) + '/><path d="M-48 -24 h30 M-36 -12 h44"' + s19("#7A4A1C") + '/><path d="M-62 -27 Q-56 -42 -40 -37 Q-26 -44 -14 -37 Q4 -44 18 -37 Q34 -42 40 -32 Q0 -28 -62 -27Z" fill="#fff"' + sn23() + "/>"; }
  function bench23() { return '<path d="M-84 0 V-34 M84 0 V-34"' + s19("#5A3410", 11) + '/><rect x="-104" y="-82" width="208" height="15" rx="5" fill="#C98A45"' + s19("#5A3410") + '/><path d="M-84 -34 V-72 M84 -34 V-72"' + s19("#5A3410", 8) + '/><rect x="-108" y="-44" width="216" height="15" rx="5" fill="#C98A45"' + s19("#5A3410") + "/>"; }
  function fence23() { return [-90, -45, 0, 45, 90].map(function (x) { return '<path d="M' + (x - 11) + " 0 V-58 L" + x + " -70 L" + (x + 11) + ' -58 V0Z" fill="#fff"' + s19("#7E93B8") + "/>"; }).join("") + '<rect x="-112" y="-48" width="224" height="11" rx="3" fill="#fff"' + s19("#7E93B8") + '/><rect x="-112" y="-24" width="224" height="11" rx="3" fill="#fff"' + s19("#7E93B8") + "/>"; }
  function cake23() { return '<path d="M-52 0 V-38 Q-52 -48 0 -48 Q52 -48 52 -38 V0Z" fill="#FFD9A0"' + s19("#8A4B0C", 4) + '/><path d="M-52 -30 V-38 Q-52 -48 0 -48 Q52 -48 52 -38 V-30 q-9 12 -18 0 q-8 14 -17 2 q-9 12 -17 0 q-9 12 -17 0 q-9 12 -17 -2 q-9 10 -18 0Z" fill="#FF9DBB"' + s19("#A81F52") + "/>"; }
  function pot23() { return '<path d="M-54 -62 H54 L42 0 H-42Z" fill="#E07A3C"' + s19("#8A3A10", 4) + '/><rect x="-60" y="-74" width="120" height="18" rx="6" fill="#F09455"' + s19("#8A3A10", 4) + "/>"; }
  function bed23() { return '<path d="M-96 0 V-78 M96 0 V-52"' + s19("#7A4A12", 12) + '/><rect x="-96" y="-54" width="192" height="26" rx="6" fill="#7FC4F5"' + s19("#1D4F8F", 4) + '/><rect x="-90" y="-68" width="54" height="22" rx="9" fill="#fff"' + s19("#7E93B8") + "/>"; }
  function boot23(s, c) { return '<path d="M-14 -46 H12 V-20 Q32 -18 32 -4 V0 H-14Z" fill="' + (c || "#3E6FD9") + '"' + s19("#1D3F8A") + '/><rect x="-18" y="-54" width="34" height="12" rx="6" fill="#fff"' + sn23() + '/><path d="M-14 -5 H32"' + s19("#1D3F8A", 4) + "/>"; }
  function boots23() { return gAt(-22, 0, 1, boot23()) + gAt(20, 2, 1, boot23()); }
  function print23(x, y, s) { return gAt(x, y, s || 1, '<path d="M-20 0 Q-22 -11 -6 -11 Q4 -8 14 -11 Q26 -10 24 0 Q22 9 12 8 Q2 5 -6 9 Q-20 10 -20 0Z" fill="#A9C6E8"' + s19("#7FA5CF", 2.4) + "/>"); }
  // a warm hat that looks like two long ears (the duck's hat); the head's top at (0, 0)
  function ears23() { return '<g><path d="M-13 -14 Q-24 -52 -11 -62 Q2 -50 -3 -14Z M13 -14 Q24 -52 11 -62 Q-2 -50 3 -14Z" fill="#FF9DBB"' + s19("#A81F52") + '/><path d="M-24 4 Q-26 -22 0 -23 Q26 -22 24 4Z" fill="#FF9DBB"' + s19("#A81F52") + '/><rect x="-28" y="-4" width="56" height="13" rx="6.5" fill="#fff"' + s19("#A81F52") + "/></g>"; }
  function hat23(c) { return '<path d="M-23 4 Q-24 -26 0 -27 Q24 -26 23 4Z" fill="' + (c || "#E5533D") + '"' + s19(K19) + '/><circle cy="-30" r="8" fill="#fff"' + s19(K19) + '/><rect x="-27" y="-3" width="54" height="12" rx="6" fill="#fff"' + s19(K19) + "/>"; }
  function scarf23(c) { return '<path d="M-24 -6 Q0 8 24 -6 V6 Q0 20 -24 6Z M8 6 L24 4 L28 34 L12 36Z" fill="' + (c || "#1F9D55") + '"' + s19(K19) + '/><path d="M14 27 L27 25"' + s19("#fff", 3) + "/>"; }
  // things to give, find or hold; the middle at (0, 0), about 40 wide
  function thing23(k) {
    var L = { cookie: '<circle r="17" fill="#E0A45A"' + s19("#8A4B0C") + '/><g fill="#6B3410"><circle cx="-6" cy="-5" r="3"/><circle cx="6" cy="-7" r="3"/><circle cx="7" cy="5" r="3"/><circle cx="-4" cy="7" r="3"/></g>',
      bone: '<path d="M-14 -5 H14 A7 7 0 1 1 20 0 A7 7 0 1 1 14 5 H-14 A7 7 0 1 1 -20 0 A7 7 0 1 1 -14 -5Z" fill="#fff"' + s19("#7E93B8") + "/>",
      ball: '<circle r="17" fill="#E5533D"' + s19("#8E2415") + '/><path d="M-16 -4 Q0 6 16 -4"' + s19("#fff", 4) + ' fill="none"/>',
      key: '<circle cx="-11" r="10" fill="none"' + s19("#8A5A08", 9) + '/><path d="M0 0 H22 M14 0 V9 M21 0 V8"' + s19("#8A5A08", 9) + '/><circle cx="-11" r="10" fill="none"' + s19("#FFD84D", 4.5) + '/><path d="M0 0 H22 M14 0 V9 M21 0 V8"' + s19("#FFD84D", 4.5) + "/>",
      sock: '<path d="M-9 -20 H9 V2 Q20 4 18 14 Q14 20 -2 16 Q-10 12 -9 0Z" fill="#E5533D"' + s19("#8E2415") + '/><path d="M-9 -12 H9"' + s19("#fff", 5) + "/>",
      gift: '<rect x="-18" y="-13" width="36" height="30" rx="4" fill="#FF9DBB"' + s19("#A81F52") + '/><path d="M0 -13 V17 M-18 0 H18"' + s19("#FFD84D", 6) + '/><path d="M0 -13 q-16 -14 -16 -3 q4 6 16 3 q16 -14 16 -3 q-4 6 -16 3Z" fill="#FFD84D"' + s19("#8A5A08", 2.4) + "/>",
      hat: gAt(0, 10, 0.8, hat23("#2F6FD6")), scarf: gAt(-4, -8, 0.8, scarf23()), boots: gAt(-4, 18, 0.66, boots23()), ears: gAt(0, 16, 0.62, ears23()),
      note: '<rect x="-17" y="-22" width="34" height="42" rx="4" fill="#fff"' + s19("#1D3F8A") + '/><path d="M-9 -10 H9 M-9 -1 H9 M-9 8 H3"' + s19("#8FA4C4") + "/>",
      letter: '<rect x="-23" y="-16" width="46" height="32" rx="4" fill="#fff"' + s19("#1D3F8A") + '/><path d="M-23 -14 L0 5 L23 -14"' + s19("#1D3F8A") + ' fill="none"/>',
      card: '<rect x="-16" y="-20" width="32" height="40" rx="4" fill="#FFF3C9"' + s19("#8A5A08") + '/><path d="M0 9 Q-14 -2 -7 -9 Q-2 -12 0 -5 Q2 -12 7 -9 Q14 -2 0 9Z" fill="#E5533D"/>',
      song: '<rect x="-17" y="-22" width="34" height="42" rx="4" fill="#fff"' + s19("#1D3F8A") + "/>" + gAt(-2, 4, 0.7, note19(0, 0, "#8C5BD9")) };
    return L[k] || "";
  }
  /* ---------- the red sled, 150 long, on its way to the right; side view, the ground at y = 0. R: a list of riders (html, feet at (0, 0)); their legs sit behind the red side ---------- */
  function sled23(R, o) {
    o = o || {}; R = R || []; var n = R.length, c = o.c || ["#E5533D", "#8E2415"];
    return '<path d="M-80 -4 H66 Q92 -6 90 -30"' + s19(K19, 11) + ' fill="none"/><path d="M-80 -4 H66 Q92 -6 90 -30"' + s19("#C9D3E0", 5) + ' fill="none"/><path d="M-52 -6 V-20 M44 -6 V-20"' + s19(K19, 8) + "/>" + R.map(function (r, i) { return gAt(n > 1 ? 32 - i * 66 : -8, -10, 1, r); }).join("") + '<path d="M-78 -20 V-44 Q-78 -52 -70 -52 H40 Q72 -52 84 -36 L78 -20Z" fill="' + c[0] + '"' + s19(c[1], 4) + '/><path d="M-66 -36 H64"' + s19("#fff", 5) + "/>";
  }
  function bikeR23(w) { return whe22(-46, 25) + whe22(48, 25) + tube22("M-46 -25 L-10 -62 H34 L48 -25 M-10 -62 L2 -25 H-46 M2 -25 L34 -62 L30 -78", ["#2F6FD6", "#1D3F8A"]) + (w ? gAt(-6, -20, 0.94, side23(w)) : "") + tube22("M24 -80 H42", ["#8FA4C4", K19]) + '<circle cx="2" cy="-25" r="7" fill="#FFD84D"' + s19(K19) + "/>"; }
  function scoot23(w) { return whe22(-44, 14) + whe22(46, 14) + tube22("M-44 -14 H36 L46 -14 L30 -88", ["#1F9D55", "#0E5A2E"]) + tube22("M20 -88 H42", ["#8FA4C4", K19]) + (w ? gAt(-10, -18, 1, side23(w)) : ""); }
  // somebody on the way to the right: from the side when we have that drawing
  function side23(w, o) { return /^(dog|cat|monkey|bear|lion|Kim|Mia|Ben|duck|parrot)$/.test(w) ? side21(w, o || {}) : who22(w)("wave", ""); }
  /* ---------- the eight verbs, about 200 to 260 wide, the ground at (0, 0). They really do it ---------- */
  function on23(k) { return { ball: [ball23(34), 62], log: [log23(), 34], drum: [gAt(0, 0, 1.3, drum19()), 46], cake: [cake23(), 46], bench: [bench23(), 42], fence: [fence23(), 66], sled: [sled23([]), 48] }[k] || ["", 0]; }
  function sit23(W, on) { var S = on23(on), L = [].concat(W), g = L.length > 1 ? 82 : 0; return S[0] + '<g class="sit23">' + L.map(function (w, i) { return gAt((i - (L.length - 1) / 2) * g, -S[1] + (w === "bird" ? 2 : 24), w === "bird" ? 1 : 0.95, w === "bird" ? perf19("bird", {}) : who22(w)("", "")); }).join("") + "</g>"; }
  function give23(a, b, k) { return gAt(-72, 0, 1, who22(a)("out", "")) + gAt(76, 0, 1, who22(b)("out", "")) + '<g class="giv23">' + gAt(0, -62, 1.15, thing23(k)) + "</g>"; }
  // where: tree | box | pot | bed
  function hid23(w, where) {
    var L = [].concat(w), f = function (h) { return '<g class="pek23">' + h + "</g>"; }, F = L.map(function (q, i) { return gAt((i - (L.length - 1) / 2) * 54, 0, L.length > 1 ? 0.8 : 1, who22(q)("", "")); }).join("");
    if (where === "tree") return '<g class="pks23">' + gAt(30, 0, 1, F) + "</g>" + pine23(0, 4, 1.35);
    if (where === "bed") return gAt(0, 2, 1, '<path d="M-92 -30 H92 V0 H-92Z" fill="#27306B"/>' + '<g class="pks23">' + gAt(4, -4, 1, '<svg x="-60" y="-34" width="120" height="36" viewBox="-60 -104 120 36" overflow="hidden">' + who22(L[0])("", "o") + "</svg>") + "</g>") + bed23();
    var h = where === "pot" ? 74 : 62; return f(gAt(0, -(h - 34), 1, F)) + (where === "pot" ? pot23() : box23(112, h));
  }
  function meet23(a, b) { var B = [].concat(b), n = B.length; return '<g class="mta23">' + gAt(-78, 0, 1, who22(a)("wave", "")) + '</g><g class="mtb23">' + B.map(function (w, i) { return gAt(78 + (n > 1 ? (i * 84 - 30) : 0), 0, n > 1 ? 0.86 : 1, who22(w)("wave", "")); }).join("") + "</g>"; }
  function find23(w, k) { return gAt(-40, 0, 1, who22(w)("up", "")) + '<g class="fnd23">' + gAt(42, -46, 1.3, thing23(k)) + '</g><path d="M-8 4 Q0 -22 22 -24 Q42 -38 62 -24 Q88 -22 92 4Z" fill="#fff"' + sn23() + "/>"; }
  // tells a story or a joke: the talker, a bubble with a picture, the listeners laugh or listen
  function tell23(w, L, k) { L = [].concat(L || []); var pic = k === "joke" ? tt9("Ha ha!", 0, 9, 25, "#D6321E", 800) : k === "secret" ? tt9("Psst!", 0, 9, 25, "#5A2A9E", 800) : gAt(0, 22, 0.42, k === "story" ? drag20() : ""); return gAt(-74, 0, 1, who22(w)("wave", "o")) + '<g class="tlk23"><path d="M-46 -188 h112 q12 0 12 12 v44 q0 12 -12 12 h-84 l-24 18 l4 -18 h-8 q-12 0 -12 -12 v-44 q0 -12 12 -12Z" fill="#fff"' + s19(K19, 4) + "/>" + gAt(10, -154, 1, pic) + "</g>" + L.map(function (q, i) { return '<g class="lsn23" style="animation-delay:-' + i * 0.2 + 's">' + gAt(50 + i * 78, 0, 0.88, who22(q)(k === "joke" ? "up" : "", k === "joke" ? "o" : "")) + "</g>"; }).join(""); }
  // v: sled | bike | scooter | fish; W: one name or two (the first in front). o.still: does not travel
  function ride23(W, v, o) {
    o = o || {}; var L = [].concat(W), h = v === "bike" ? bikeR23(L[0]) : v === "scooter" ? scoot23(L[0]) : v === "fish" ? '<g transform="translate(0 -46) scale(2.1)">' + fish21() + "</g>" + gAt(-8, -52, 0.9, side23(L[0])) : v === "letter" || v === "book" ? '<g class="fly19">' + gAt(0, -46, 2.4, v === "book" ? book20() : thing23("letter")) + gAt(0, -58, 0.95, who22(L[0])("up", "o")) + "</g>" : sled23(L.map(function (w) { return gAt(0, 0, 1, side23(w)); }));
    var spray = '<g class="spr23"><circle cx="-88" cy="-8" r="8" fill="#fff"' + sn23() + '/><circle cx="-104" cy="-20" r="6" fill="#fff"' + sn23() + '/><circle cx="-112" cy="-5" r="5" fill="#fff"' + sn23() + "/></g>";
    return '<g class="' + (o.still ? "" : "rid23") + '">' + (/^(bike|scooter|letter|book)$/.test(v) ? "" : spray) + '<g class="jog23">' + h + "</g></g>";
  }
  function write23(w, k) { return gAt(0, 0, 1, who22(w)("", "")) + gAt(0, -36, 1.25, thing23(k || "note")) + gAt(6, -34, 1.2, pen22()); }
  /* ---------- places, 600 × 330, the ground at y = 296 ---------- */
  function flakes23(n) { var h = "", i; for (i = 0; i < (n || 14); i++) h += '<circle class="flk23" cx="' + ((i * 97) % 590 + 5) + '" cy="' + ((i * 53) % 300) + '" r="' + (3 + i % 3) + '" fill="#fff" style="animation-delay:-' + (i * 0.7).toFixed(1) + 's"/>'; return "<g>" + h + "</g>"; }
  function sun23(x, y) { return gAt(x, y, 1, '<g class="spn23"><path d="M0 -44 V-34 M0 44 V34 M-44 0 H-34 M44 0 H34 M-31 -31 L-24 -24 M31 31 L24 24 M31 -31 L24 -24 M-31 31 L-24 24"' + s19("#F5A623", 6) + '/></g><circle r="27" fill="#FFD84D"' + s19("#D98A0A", 4) + "/>"); }
  function moon23(x, y) { return gAt(x, y, 1, '<circle r="28" fill="#FFF3B8"' + s19("#D9B84A", 4) + '/><circle cx="-9" cy="-7" r="5" fill="#EBDC95"/><circle cx="9" cy="8" r="7" fill="#EBDC95"/>'); }
  // o.night, o.lake (frozen lake), o.snow (falls), o.grass (melted), o.nosky: no sun and no moon, o.bare: no trees
  function snow23(o) {
    o = o || {}; var N = o.night, g = o.grass ? ["#9BDC79", "#4E9A2F", "#7CC95A"] : N ? ["#D5E3F7", "#8FA9D6", "#BCD0EE"] : ["#FFFFFF", "#A9C6E8", "#E4F0FC"];
    return '<rect width="600" height="330" fill="' + (N ? "#27306B" : "#BFE8FF") + '"/>' + (N ? stars20() : '<path d="M70 70 q10 -24 34 -18 q14 -20 36 -4 q26 -2 24 22Z" fill="#fff"/>') + (o.nosky ? "" : N ? moon23(540, 50) : sun23(540, 52)) + '<path d="M0 226 Q110 150 240 210 Q380 140 600 214 V330 H0Z" fill="' + g[2] + '"' + s19(g[1]) + "/>" + (o.bare ? "" : pine23(52, 244, 1) + pine23(124, 230, 0.66) + pine23(556, 240, 0.9)) + '<path d="M0 246 Q150 226 320 246 Q470 262 600 240 V330 H0Z" fill="' + g[0] + '"' + s19(g[1]) + "/>" + (o.lake ? '<ellipse cx="300" cy="296" rx="262" ry="34" fill="#A9DDF7"' + s19("#4E9CCB", 4) + '/><path d="M150 288 l40 -8 M330 306 l54 -8 M430 286 l30 -5"' + s19("#fff", 4) + "/>" : "") + (o.snow ? flakes23() : "");
  }
  /* ---------- the snow globe: a big glass with a scene in it. W 600 × 330 html inside; the globe is 440 × 300, the middle of its foot at (0, 0). #id: class shk23 = it is shaken, #id-in the scene inside, #id-gl the flakes (class on: a snow storm hides the scene for a moment) ---------- */
  var CP23 = 0;
  function globe23(id, html, o) {
    o = o || {}; var c = "gc" + (++CP23); return '<g id="' + id + '" class="glo23"><clipPath id="' + c + '"><path d="M-196 -46 Q-228 -150 -150 -230 Q-80 -284 0 -284 Q80 -284 150 -230 Q228 -150 196 -46Z"/></clipPath><path d="M-160 0 Q-172 -40 -196 -46 H196 Q172 -40 160 0Z" fill="#A8672F"' + s19("#5A3410", 5) + '/><g clip-path="url(#' + c + ')"><g id="' + id + '-in"><svg x="-232" y="-296" width="464" height="255" viewBox="0 0 600 330" preserveAspectRatio="xMidYMid slice">' + html + '</svg></g><g id="' + id + '-gl" class="gfl23">' + Array.apply(null, Array(46)).map(function (_, i) { return '<circle cx="' + ((i * 83) % 420 - 210) + '" cy="' + (-((i * 59) % 240) - 48) + '" r="' + (11 + i % 4 * 5) + '" fill="#fff"/>'; }).join("") + '</g></g><path d="M-196 -46 Q-228 -150 -150 -230 Q-80 -284 0 -284 Q80 -284 150 -230 Q228 -150 196 -46Z" fill="none"' + s19("#5B8FC7", 8) + '/><path d="M-168 -190 Q-150 -222 -118 -240" fill="none"' + s19("#fff", 9) + '/><rect x="-70" y="-30" width="140" height="24" rx="10" fill="#FFD84D"' + s19("#8A5A08") + "/>" + tt9(o.t || "Last night", 0, -12, 18, "#6B3410", 800) + "</g>";
  }
  // put another scene inside while the snow hides it: shake, white, the new scene. run(ms, f) = a timer
  function shake23(id, html, run) { var g = document.getElementById(id), f = document.getElementById(id + "-gl"); if (!g) return; g.classList.add("shk23"); f.classList.add("on"); run(520, function () { var s = document.querySelector("#" + id + "-in svg"); if (s && html) s.innerHTML = html; }); run(1000, function () { g.classList.remove("shk23"); f.classList.remove("on"); }); }
  /* ---------- a verb whose vowel sits in a snowball: P = ["s", "i", "t"]; the middle at (x, y). #id-v the vowel ball (class mv), k "day" | "night" | "" the colours; o.gap: an empty place ---------- */
  function vb23(t, k, fs) { var c = D23[k] || ["#fff", "#5A2A9E", "#fff"], r = fs * (t.length > 1 ? 0.62 : 0.52); return '<circle r="' + r + '" fill="' + c[2] + '"' + s19(c[1], 4) + "/>" + tt9(t, 0, fs * 0.33, fs * (t.length > 1 ? 0.8 : 1), c[1], 800); }
  function word23(id, P, x, y, o) {
    o = o || {}; var fs = o.fs || 46, W = P.map(function (p, i) { return i === 1 ? fs * (p.length > 1 ? 1.4 : 1.2) : p.length * fs * 0.56; }), S = W[0] + W[1] + W[2] + fs * 0.9, X = -S / 2 + fs * 0.45, c = D23[o.k] || ["", "#5A2A9E", "#fff"];
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><rect x="' + -S / 2 + '" y="' + -fs * 0.78 + '" width="' + S + '" height="' + fs * 1.56 + '" rx="16" fill="' + c[2] + '"' + s19(c[1], 5) + "/>" + tt9(P[0], X + W[0] / 2, fs * 0.33, fs, K19, 800) + '<g transform="translate(' + (X + W[0] + W[1] / 2) + ' 0)"><circle r="' + fs * 0.54 + '" fill="#E4EDF8"' + s19("#8FA4C4") + '/><g id="' + id + '-v" class="mv">' + (o.gap ? "" : vb23(P[1], o.k, fs)) + "</g></g>" + tt9(P[2], X + W[0] + W[1] + W[2] / 2, fs * 0.33, fs, K19, 800) + "</g>";
  }
  /* a shadow: the drawing in one dark colour */
  function shad23(html, c) { var id = "sh" + (++CP23); return '<filter id="' + id + '" x="-50%" y="-50%" width="200%" height="200%"><feFlood flood-color="' + (c || "#141A44") + '"/><feComposite in2="SourceAlpha" operator="in"/></filter><g filter="url(#' + id + ')">' + html + "</g>"; }
  /* the snowman: o.melt: only a hat in a puddle; o.hat */
  function man23(o) { o = o || {}; if (o.melt) return '<ellipse cy="-4" rx="62" ry="13" fill="#8FD0F5"' + s19("#4E9CCB") + "/><g class=\"bob23\">" + gAt(0, -14, 1, hat23()) + '</g><path d="M30 -10 l16 -3 l-15 -5Z" fill="#FF8A1F"' + s19("#A8480A", 2.4) + "/>"; return '<circle cy="-32" r="34" fill="#fff"' + sn23() + '/><circle cy="-82" r="25" fill="#fff"' + sn23() + '/><circle cx="-9" cy="-88" r="3.500" fill="' + K19 + '"/><circle cx="9" cy="-88" r="3.500" fill="' + K19 + '"/><path d="M0 -82 l24 4 l-24 5Z" fill="#FF8A1F"' + s19("#A8480A", 2.4) + '/><path d="M-9 -70 Q0 -63 9 -70" fill="none"' + s19(K19) + '/><path d="M-32 -42 L-62 -62 M32 -42 L62 -62"' + s19("#7A4A12", 5) + "/>" + gAt(0, -104, 0.95, hat23()) + gAt(0, -60, 0.95, scarf23()); }
  // an ice cube around somebody; class crk23 on #id: it breaks
  function ice23(id, w, h) { return '<g id="' + id + '" class="ice23"><path d="M' + -w / 2 + " 6 V" + -h + " H" + w / 2 + ' V6Z" fill="#8FD3F7" fill-opacity=".45"' + s19("#3E8FC4", 5) + '/><path d="M' + (-w / 2 + 14) + " " + (-h + 40) + " L" + (-w / 2 + 40) + " " + (-h + 14) + " M" + (-w / 2 + 14) + " " + (-h + 66) + " L" + (-w / 2 + 66) + " " + (-h + 14) + '"' + s19("#fff", 6) + "/></g>"; }
  // a fish with a word on it; the middle at (0, 0), 130 wide
  function wfish23(t, c, k) { c = c || "#7CC7F2"; k = k || "#1D5F92"; return '<g class="swm23"><path d="M58 0 L92 -26 Q84 0 92 26Z" fill="' + c + '"' + s19(k, 4) + '/><path d="M-10 -34 Q8 -56 28 -30Z" fill="' + c + '"' + s19(k, 4) + '/><ellipse rx="70" ry="37" fill="' + c + '"' + s19(k, 4) + '/><rect x="-34" y="-20" width="80" height="40" rx="12" fill="#fff"' + s19(k) + "/>" + tt9(t, 6, 11, t.length > 4 ? 27 : 32, K19, 800) + '<circle cx="-50" cy="-8" r="6.500" fill="#fff"/><circle cx="-51.500" cy="-8" r="4" fill="' + K19 + '"/><path d="M-66 10 Q-58 14 -53 8" fill="none"' + s19(k) + "/></g>"; }
  function bucket23(t) { return '<path d="M-44 -62 Q0 -108 44 -62" fill="none"' + s19(K19, 5) + '/><path d="M-50 -62 H50 L40 0 H-40Z" fill="#8FA4C4"' + s19(K19, 4) + '/><rect x="-38" y="-50" width="76" height="36" rx="9" fill="#fff"' + s19(K19) + "/>" + tt9(t, 0, -22, t.length > 4 ? 25 : 30, K19, 800); }
  function icic23(t) { var w = Math.max(74, t.length * 17 + 26); return '<path d="M' + -w / 2 + " 0 H" + w / 2 + " L" + w * 0.3 + " 50 L0 112 L" + -w * 0.3 + ' 50Z" fill="#CDEBFB"' + s19("#3E8FC4", 4) + '/><rect x="' + (-w / 2 + 4) + '" y="7" width="' + (w - 8) + '" height="38" rx="9" fill="#fff"' + s19("#3E8FC4") + "/>" + tt9(t, 0, 35, 28, K19, 800); }
  /* ===================== The Snow Globe That Remembers, the lesson: stage and tasks (the globe and the verbs come from sg/snow.js) ===================== */
  D22.past = D23.night; D22.day = D23.day; D22.time = ["#2F6FD6", "#1D3F8A", "#E2EDFF"];
  var V23 = { sit: [["s", "i", "t"], ["s", "a", "t"]], give: [["g", "i", "ve"], ["g", "a", "ve"]], hide: [["h", "i", "de"], ["h", "i", "d"]], meet: [["m", "ee", "t"], ["m", "e", "t"]], find: "found", tell: "told", ride: [["r", "i", "de"], ["r", "o", "de"]], write: [["wr", "i", "te"], ["wr", "o", "te"]] };
  function run23(ms, f) { later(f, ms); }
  function atX23(k, w, f, n, p) { atW(k, w, f, n, p); }
  // everybody has a warm hat, only the duck has none
  function hatted23(w, a, f) { var y = { bear: -101, eleph: -99, Kim: -98, Ben: -98, Mia: -98 }[w], c = { bear: "#2F6FD6", eleph: "#1F9D55" }[w]; return who22(w)(a || "", f || "") + (y ? gAt(0, y + 6, 0.86, hat23(c)) : ""); }
  function moS23(x, y, s) { var h = mo(x, y, s), i = h.lastIndexOf("</g></g></g>"); return h.slice(0, i) + gAt(0, -84, 0.72, hat23("#8C5BD9")) + h.slice(i); }
  function profS23(x, y, s) { return prof(x, y, s).replace("</g></g>", gAt(0, -74, 1.3, scarf23("#E5533D")) + "</g></g>"); }
  function np23(h) { return h.replace('<g class="pop">', "<g>"); }
  function cast23() { return '<g id="moH">' + np23(moS23(44, 322, 0.6)) + "</g>" + np23(profS23(558, 322, 0.5)); }
  /* ---------- the stage ---------- o: w (place), g (scene in the globe), t (the globe's label), gs, grp, act, ui, its, cast */
  var GY23 = 326, GS23 = 0.86;
  function in23(h, day, s, o) { return snow23(Object.assign({ night: !day }, o || {})) + gAt(300, 296, s || 1.4, h); }
  function gl23(h, t, s) { return gAt(300, GY23, s || GS23, globe23("gl", h, { t: t || "Last night" })); }
  function st23(o) {
    o = o || {}; LM.sc = null;
    show(svg('<rect width="600" height="330" fill="#BFE8FF"/><g id="wld">' + (o.w || snow23({ bare: 1, nosky: 1 })) + '</g><g id="cst">' + (o.cast == null ? cast23() : o.cast) + '</g><g id="grp">' + (o.g ? gl23(o.g, o.t, o.gs) : "") + (o.grp || "") + '</g><g id="act">' + (o.act || "") + '</g><g id="ui">' + (o.ui || "") + '</g><g id="sb"></g><g id="its">' + (o.its || "") + '</g><g id="fx"></g>')); board(false);
  }
  function lbl23(t) { var e = document.querySelector("#gl > text"); if (e) e.textContent = t; }
  // shake the globe: the snow storm, then the new scene
  function go23(h, t) { shake23("gl", h, run23); SFX.whoosh(); later(SFX.rewind, 200); run23(540, function () { lbl23(t || "Last night"); }); }
  function frz23(on) { cls("gl-in", "frz23", on !== false); }
  /* ---------- cards ---------- */
  function pl23(id, t, x, y, k, fs) { var c = D23[k] || ["", "#5A2A9E", "#fff"], w = w22(t, fs) + fs * 0.9; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><rect x="' + -w / 2 + '" y="' + -fs * 0.78 + '" width="' + w + '" height="' + fs * 1.56 + '" rx="' + Math.min(16, fs * 0.4) + '" fill="' + c[2] + '"' + s19(c[1], 4.5) + "/>" + tt9(t, 0, fs * 0.35, fs, K19, 800) + "</g>"; }
  function vw23(id, v, k, x, y, fs) { var q = V23[v]; return typeof q === "string" ? pl23(id, k === "day" ? v : q, x, y, k, fs) : word23(id, q[k === "day" ? 0 : 1], x, y, { k: k, fs: fs }); }
  function ico23(x, y, day) { return gAt(x, y, day ? 0.56 : 0.6, (day ? sun23 : moon23)(0, 0)); }
  // the pair in the two upper corners: every day and last night
  function base23(v) { return ico23(72, 72, 1) + vw23("pb", v, "day", 72, 116, 30); }
  function pair23(v) { return base23(v) + ico23(528, 72, 0) + vw23("pp", v, "night", 528, 116, 30); }
  function term23(t, zh, x, y, k, f) { return trm22(t, zh, x, y, k, f); }
  /* sentences: P = [[text, colour, id]] with ids s0, s1, ... ; vi = the place of the verb */
  function sen23(P, vi, col, o) { return row22(P.map(function (t, i) { return [t, col ? (i === vi ? "past" : i === 0 && /^(Last|Yes)/.test(t) ? "time" : "") : "", "s" + i]; }), Object.assign({ y: 30, fs: 29 }, o || {})); }
  function vlab23(vi) { return lab22("s" + vi, "s" + vi, "past tense", "过去式"); }
  /* ---------- shake: the vowel drops out, a new one goes in ---------- */
  function change23(v) {
    var q = V23[v];
    if (typeof q === "string") { setG("sb", pl23("wd", v, 300, 40, "day", 44)); later(function () { cls("wd", "shk21"); }, 60); later(function () { fx(poof20(300, 40, 1)); setG("sb", pl23("wd", q, 300, 40, "night", 44)); SFX.pop(); }, 800); return; }
    if (v === "hide") { later(function () { setG("sb", word23("wd", q[1], 300, 40, { k: "night", fs: 44 })); $("fx").insertAdjacentHTML("beforeend", gAt(372, 56, 1, '<g class="hop23">' + tt9("e", 0, 0, 44, "#8A5A08", 800) + "</g>")); SFX.boing(); }, 700); return; }
    put21("wd-v", 0, 0, 0); later(function () { put21("wd-v", 0, 130, 420, "ease-in"); SFX.pop(); }, 40);
    later(function () { setG("sb", word23("wd", q[1], 300, 40, { k: "night", fs: 44 })); put21("wd-v", 0, 120, 0); later(function () { put21("wd-v", 0, 0, 380); SFX.click(); }, 40); }, 640);
  }
  function SHAKE23(key, v, en, zh, day, night, P, vi, ok, okzh, o) {
    o = o || {};
    return [key, en, zh, function () { st23({ g: day, t: "Every day" }); setG("sb", vw23("wd", v, "day", 300, 40, 44)); atW(key, v, function () { cls("wd", "glo20"); later(function () { cls("wd", "glo20", false); }, 700); }); },
      { act9: "pull", sel: "gl", hint: "Shake the snow globe <small>摇一摇雪花球</small>", doit: function () { change23(v); go23(night); return 1500; },
        onOk: function () { var k = key + "ok"; setG("ui", pair23(v)); if (!o.nosen) atW(k, "last", function () { setG("sb", sen23(P, vi, 1)); SFX.pop(); }, 1, -100); light20(k, { pb: v, pp: P ? P[vi] : o.past }); if (P && !o.nosen) atW(k, P[vi], function () { if ($("s" + vi)) { cls("s" + vi, "glo20"); later(function () { cls("s" + vi, "glo20", false); if (!o.nolab) add22(vlab23(vi)); }, 500); } }, 2); if (o.more) o.more(k); H9(k, 1300); }, ok: [key + "ok", ok, okzh] }];
  }
  /* ---------- tap the past tense verb ---------- X: for every card the line that explains it */
  var XWHY23 = { when: ["xwhen", "These words tell when. Look for the verb!", "这些词说的是什么时候。找一找动词！"], who: ["xwho", "This tells who. Look for the verb!", "这里说的是谁。找一找动词！"], where: ["xwhere", "This tells where. Look for the verb!", "这里说的是在哪里。找一找动词！"], what: ["xwhat", "This tells what. Look for the verb!", "这里说的是什么东西。找一找动词！"] };
  function shkc23(id) { cls(id, "shk21"); later(function () { cls(id, "shk21", false); }, 420); return 450; }
  function TAP23(key, v, P, vi, X, night, en, zh, ok, okzh) {
    return [key, en, zh, function () { st23({ g: night }); setG("sb", sen23(P, vi, 0)); },
      { act9: "car", tp: true, items: P.map(function (p, i) { return "s" + i; }), ans: vi, hint: "Tap a word <small>点一个词</small>", bad: function (i) { SFX.boing(); return shkc23("s" + i); }, good: function () { setG("sb", sen23(P, vi, 1)); setG("ui", pair23(v)); sparkle(R22.P["s" + vi].x, 30, true); SFX.chime(); return 400; },
        onOk: function () { var m = { pb: v, pp: P[vi] }; m["s" + vi] = P[vi]; light20(key + "ok", m); add22(vlab23(vi)); H9(key + "ok", 800); }, ok: [key + "ok", ok, okzh], nos: X.map(function (x) { return x && XWHY23[x]; }) }];
  }
  /* ---------- put the vowel into the verb ---------- A, B: the words before and after; W the two vowels, ans */
  function VOW23(key, v, A, B, W, ans, night, day, en, zh, ok, okzh, no, o) {
    o = o || {}; var q = V23[v][1], X = [470, 548], BY = 112;
    function row() { setG("sb", row22([[A, "", "s0"], ["MMMM", "", "s1"], [B, "", "s2"]], { y: 30, fs: 29 })); }
    function verb(k, t) { var e = $("s1"); e.innerHTML = word23("wx", [q[0], t || "", q[2]], 0, 0, { k: k, fs: R22.fs, gap: !t }).replace(' class="mv"', ""); }
    return [key, en, zh, function () { st23({ g: night, ui: base23(v), its: [0, 1].map(function (i) { return itm("k" + i, '<g transform="translate(' + X[i] + " " + BY + ')">' + vb23(W[i], "", 52) + "</g>"); }).join("") }); row(); verb("", ""); frz23(); light20(key, { pb: v }); },
      { act9: "car", items: ["k0", "k1"], ans: ans, r: 90, at0: function () { var P = q[0].length * 0.56, w = P + 1.2 + q[2].length * 0.56 + 0.9, gx = R22.P.s1.x + (-w / 2 + 0.45 + P + 0.6) * R22.fs; return X.map(function (x) { return [gx - x, 30 - BY]; }); }, hint: "Drag a vowel into the word, or tap it <small>把元音拖进单词，也可以点一下</small>",
        good: function (i) { setG("its", ""); verb("night", W[i]); frz23(false); if (o.after) go23(o.after); setG("ui", pair23(v)); sparkle(R22.P.s1.x, 30, true); SFX.click(); return o.after ? 900 : 600; },
        bad: function (i) { $("k" + i).style.visibility = "hidden"; verb("day", W[i]); cls("s1", "shk21"); later(function () { cls("s1", "shk21", false); }, 500); go23(day, "Every day"); frz23(false); return 1100; },
        back: function (i) { $("k" + i).style.visibility = ""; verb("", ""); go23(night); later(frz23, 1000); },
        onOk: function () { light20(key + "ok", { s0: A, s1: q.join(""), s2: B }); if (o.more) o.more(key + "ok"); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- put the whole word in ---------- */
  function WORD23(key, v, A, B, W, ans, night, day, en, zh, ok, okzh, no) {
    var X = [76, 524], BY = 112;
    function row(t, k) { setG("sb", row22([[A, "", "s0"], [t, k || "", "s1"], [B, "", "s2"]], { y: 30, fs: 29 })); }
    return [key, en, zh, function () { st23({ g: night, its: [0, 1].map(function (i) { return itm("k" + i, pl23("kk" + i, W[i], X[i], BY, "", 34)); }).join("") }); row(""); frz23(); },
      { act9: "car", items: ["k0", "k1"], ans: ans, r: 100, at0: function () { return X.map(function (x) { return [R22.P.s1.x - x, 30 - BY]; }); }, hint: "Drag a word into the sentence, or tap it <small>把词拖进句子，也可以点一下</small>",
        good: function (i) { setG("its", ""); row(W[i], "past"); frz23(false); setG("ui", pair23(v)); sparkle(R22.P.s1.x, 30, true); SFX.click(); return 600; },
        bad: function (i) { $("k" + i).style.visibility = "hidden"; row(W[i], "day"); cls("s1", "shk21"); later(function () { cls("s1", "shk21", false); }, 500); go23(day, "Every day"); frz23(false); return 1100; },
        back: function (i) { $("k" + i).style.visibility = ""; row(""); go23(night); later(frz23, 1000); },
        onOk: function () { light20(key + "ok", { s0: A, s1: W[ans], s2: B }); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- words in order, after "Last night," ---------- */
  function ORDER23(key, en, zh, night, B, right, all, vi, ok, okzh, nos) {
    var q = { act9: "ord", B: B, right: right, nos: nos, hint: "Tap the words in order, or drag them <small>按顺序点一点，也可以拖上去</small>", ok: [key + "ok", ok, okzh] };
    q.why = function (o) { return { n: o[0] === right[1] ? 0 : o[0] === right[0] ? 1 : 2 }; };
    q.done22 = function () { setG("sb", sen23(all, vi, 1)); frz23(false); setG("ui", pair23("write")); };
    q.onOk = function () { var m = {}; all.forEach(function (t, i) { m["s" + i] = t; }); light20(key + "ok", m); H9(key + "ok", 1000); };
    return [key, en, zh, function () {
      st23({ g: night }); frz23(); var fs = 25, sw = 146, X = [0, 1, 2].map(function (i) { return 210 + i * 152; }), c = D22.time; q.G = { X: X, y0: 32, y1: 96, fs: fs };
      setG("ui", '<rect x="6" y="9" width="122" height="46" rx="11" fill="' + c[2] + '"' + s19(c[1], 4) + "/>" + tt9("Last night,", 67, 41, 23, K19, 700) + X.map(function (x, i) { return '<rect x="' + (x - sw / 2) + '" y="8" width="' + sw + '" height="48" rx="13" fill="#FFF7DC"' + s19("#8A5A08", 4) + "/>" + tt9(i + 1, x, 41, fs, "#B57E42", 800); }).join(""));
      setG("sb", B.map(function (b, i) { return bl21("b" + i, b[0], X[i], 96, { fs: fs, w: 138 }); }).join(""));
    }, q];
  }
  /* ---------- the four pieces of the memory ---------- */
  var PC23 = [[178, 118], [330, 96], [236, 218], [404, 206]];
  function shape23(n, f, s) { return '<path d="M-44 -30 L-8 -46 L40 -34 L50 8 L22 42 L-26 38 L-52 12Z" fill="' + (f || "#CFE0FF") + '"' + s19("#1D3F8A", s || 5) + "/>" + (n ? '<circle r="21" fill="#fff"' + s19("#1D3F8A") + "/>" + tt9(n, 0, 11, 32, "#1D3F8A", 800) : ""); }
  function brk23(n) { return snow23({ night: 1 }) + PC23.map(function (p, i) { return i < n ? "" : gAt(p[0], p[1], 1.5, shape23(0, "#fff") + tt9("?", 0, 16, 46, "#1D3F8A", 800)); }).join(""); }
  function PIECE23(n, key, en, zh, sc, ok, okzh, more) {
    var x = 78, y = 118, H = PC23[n - 1], tx = 300 + (H[0] - 300) * 0.773 * GS23, ty = GY23 - GS23 * (296 - H[1] * 0.773);
    return [key, en, zh, function () { st23({ g: brk23(n - 1), its: itm("k0", '<g transform="translate(' + x + " " + y + ')">' + shape23(n) + "</g>") }); SFX.chime(); },
      { act9: "car", items: ["k0"], ans: 0, r: 130, at: [[tx - x, ty - y]], hint: "Drag the piece into the globe, or tap it <small>把碎片拖进雪花球，也可以点一下</small>", good: function () { setG("its", ""); SFX.click(); go23(sc); return 1200; },
        onOk: function () { if (more) more(key + "ok"); H9(key + "ok", 1500); }, ok: [key + "ok", ok, okzh], nos: [null] }];
  }
  /* ---------- the shadow: a body, a head, no beak to be seen ---------- */
  function bod23(ears) { return shad23('<ellipse cy="-26" rx="28" ry="24"/><circle cx="2" cy="-60" r="20"/><path d="M-16 0 Q-8 -9 0 0Z M2 0 Q10 -9 18 0Z"/>' + (ears ? gAt(2, -76, 0.95, ears23()) : ""), "#0B1030"); }
  function sha23(n) {
    if (n === 1) return in23('<g class="sit23">' + sled23([bod23(1)]) + "</g>", 0, 1.5);
    if (n === 2) return in23('<g id="shw">' + gAt(44, 0, 1, bod23(0)) + '<g id="hts">' + gAt(46, -76, 0.95, shad23(ears23(), "#0B1030")) + "</g></g>" + pine23(0, 4, 1.35) + '<g id="htp"></g>', 0, 1.35);
    if (n === 3) return in23('<g id="prs"></g><g id="shw" class="mv" style="transform:translate(-120px,0px)"><g id="shh">' + bod23(0) + '</g></g><g id="bts" class="mv" style="transform:translate(0px,0px)">' + gAt(0, 0, 1.15, boots23()) + "</g>", 0, 1.35);
    if (n === 4) return in23(bod23(0) + gAt(0, -34, 1.25, thing23("note")) + gAt(6, -32, 1.2, pen22()), 0, 1.6);
    return in23('<g class="rid23"><g class="jog23">' + sled23([bod23(0)]) + "</g></g>", 0, 1.35);
  }
  function hatFalls23() { setG("hts", ""); setG("htp", gAt(46, -76, 0.95, '<g class="hatf23">' + ears23() + "</g>")); SFX.boing(); }
  function bootsOn23() {
    put21("shw", 0, -58, 420); SFX.boing(); later(function () { put21("shw", 0, -40, 160); SFX.stomp(); }, 430);
    [0, 1, 2, 3].forEach(function (i) { later(function () { var x = i * 42; if (!$("prs")) return; $("prs").insertAdjacentHTML("beforeend", print23(x - 14, 6, 1.1)); put21("shw", x + 42, -40, 300); put21("bts", x + 42, 0, 300); SFX.stomp(); }, 900 + i * 480); });
  }
  /* ---------- who is it? four cards ---------- */
  var SUS23 = ["bunny", "bear", "eleph", "duck"], SN23 = ["rabbit", "bear", "elephant", "duck"], VX23 = [80, 227, 373, 520];
  function vote23(i, on, y) { var w = SUS23[i]; return '<g transform="translate(' + VX23[i] + " " + (y || 72) + ')"><rect x="-68" y="-62" width="136" height="128" rx="17" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + gAt(w === "duck" ? -8 : 0, 32, w === "duck" ? 0.95 : w === "bunny" ? 0.6 : 0.68, kill19(hatted23(w))) + tt9(SN23[i], 0, 57, 24, K19, 800) + "</g>"; }
  function VOTE23(key, en, zh, sc, ok, okzh) {
    return [key, en, zh, function () { st23({ g: sc, gs: 0.62, its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, vote23(i)); }).join("") }); SN23.forEach(function (w, i) { atW(key, w, function () { cls("p" + i, "wig9"); SFX.pop(); later(function () { cls("p" + i, "wig9", false); }, 700); }); }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2", "p3"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { if (key === "aq1") gset19(i); [0, 1, 2, 3].forEach(function (j) { $("p" + j).firstChild.innerHTML = vote23(j, i === j); }); SFX.pop(); sparkle(VX23[i], 72, true); return 500; }, onOk: function () { H9(key + "ok", 300); }, ok: [key + "ok", ok, okzh] }];
  }
  function BACK23() {
    var f = function () { var g = gget19(), k = g === null ? "j4" : "j" + g; st23({ g: ride23x("duck"), gs: 0.62, act: [0, 1, 2, 3].map(function (i) { return vote23(i, i === g); }).join("") }); atW(k, "duck", function () { add22(""); $("fx").insertAdjacentHTML("beforeend", '<g class="cldn16"><rect x="' + (VX23[3] - 72) + '" y="6" width="144" height="136" rx="19" fill="none"' + s19("#1F8F55", 9) + "/></g>"); SFX.chime(); sparkle(VX23[3], 72, true); if (g === 3) confetti7(); }); H9(k, 1200); };
    var s = XL13.j4.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null ? "j4" : "j" + g].concat([f]); }; return s;
  }
  function ride23x(w) { return in23('<g class="rid23"><g class="spr23"><circle cx="-92" cy="-8" r="8" fill="#fff"/><circle cx="-106" cy="-20" r="6" fill="#fff"/></g><g class="jog23">' + sled23([side23(w)]) + "</g></g>", 0, 1.35); }
  /* ---------- the film of last night: light up the verb, and the globe plays it ---------- L: [[words], key, zh, scene] */
  function filmDots23(n) { return [0, 1, 2, 3, 4].map(function (i) { return gAt(30 + i * 27, 86, 0.4, i < n ? moon23(0, 0) : '<circle r="28" fill="#fff"' + s19("#8FA4C4", 6) + "/>"); }).join(""); }
  function filmTask23(q, cb) {
    var U = base21(q), n = 0, T = U.T; T.kind = "film";
    function row(col) { setG("sb", sen23(q.L[n][0], 1, col)); if (!col) q.L[n][0].forEach(function (t, i) { var e = $("s" + i); e.classList.add("grabT"); e.addEventListener("pointerdown", function (ev) { if (!U.ok()) return; ev.preventDefault(); pick(i); }); }); T.n = n; }
    function pick(i) {
      U.lock();
      if (i !== 1) { shkc23("s" + i); return U.no(i ? XWHY23.what : XWHY23.who, 450); }
      var L = q.L[n]; row(1); SFX.ding(); go23(L[3]); setG("ui", filmDots23(n + 1)); caption("<b>" + L[0].join(" ") + "</b>", L[2]);
      wait(function () { if (!U.live()) return; light20(L[1], { s0: "i", s1: L[0][1], s2: L[0][2] }); say(L[1], function () { if (!U.live()) return; wait(function () { if (!U.live()) return; n++; if (n === q.L.length) return cb(); U.busy = false; T.ready = true; row(0); caption(q.ask[1], q.ask[2]); U.hint(); }, 700); }); }, 1100);
    }
    row(0);
  }
  function act9Task(q, cb) { var a = q.act9; return a === "pull" ? pullTask(q, cb) : a === "ord" ? ordTask21(q, cb) : a === "film" ? filmTask23(q, cb) : carTask(q, cb); }
  /* ---------- the rest: sit, hide, ride ---------- */
  function mov23(k) {
    var h = k === 0 ? sit23(["Ben", "Mia"], "bench") : k === 1 ? hid23("Ben", "box") : ride23("Ben", "sled");
    var s = document.querySelector("#gl-in svg"); if (s) s.innerHTML = in23(h, 1, 1.4); [SFX.boing, SFX.squeak, SFX.whoosh][k]();
    setG("ui", '<g class="pop"><rect x="180" y="6" width="240" height="62" rx="20" fill="#fff"' + s19(K19, 5) + "/>" + tt9(["Sit!", "Hide!", "Ride!"][k], 300, 52, 44, K19, 800) + "</g>");
  }
  function REST23(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      st23({ g: in23(who22("Ben")("wave", ""), 1, 1.4), t: "Snow break!" }); saveAt(scene + 1); var my = run; DONE21 = false;
      function f(k) { return function () { if (my === run && !DONE21 && window.__key === key) mov23(k); }; }
      ["sit", "hide", "ride"].forEach(function (w, i) { atW(key, w, f(i), 1, -250); });
      (function go(k, t) { later(function () { if (DONE21 || window.__key !== key) return; mov23(k); go((k + 1) % 3, 3600); }, t); })(0, (DUR[key] || 9000) + 1500);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE21 = true; mov23(2); setG("ui", ""); return 500; } }];
  }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "r" ? $("dkc") : null; }
  function duckC23(x, y, s, a) { return '<g id="dkc" transform="translate(' + x + " " + y + ") scale(" + s + ')"><g>' + who22("duck")(a || "", "") + "</g></g>"; }
  /* ---------- the place where the sled should be ---------- */
  function rack23() { return '<path d="M-46 0 V-118 M46 0 V-118"' + s19("#5A3410", 10) + '/><rect x="-74" y="-150" width="148" height="66" rx="10" fill="#fff"' + s19("#5A3410", 5) + "/>" + gAt(-3, -96, 0.62, sled23([])); }
  function crowd23(o) { o = o || {}; return snow23({ bare: 1 }) + pine23(60, 236, 0.8) + pine23(520, 236, 0.8) + (o.sled ? gAt(300, 262, 0.95, sled23([])) : gAt(300, 252, 0.95, rack23())) + [["bunny", 130], ["bear", 205], ["eleph", 398], ["duck", 482]].map(function (p) { return gAt(p[1], 270, p[0] === "duck" ? 0.95 : 0.85, hatted23(p[0], o.arm)); }).join(""); }
  function prints23(n) { return Array.apply(null, Array(n)).map(function (_, i) { return print23(150 + i * 52, 306 - (i % 2) * 16, 1.35); }); }
  // the letters e d run away from the word sit
  function ed23(c) { return '<g class="' + c + '"><g class="leg23">' + '<path d="M-10 18 V34 h8"' + s19(K19, 5) + ' fill="none"/></g><g class="leg23" style="animation-delay:-.16s"><path d="M12 18 V34 h8"' + s19(K19, 5) + ' fill="none"/></g><rect x="-34" y="-28" width="68" height="50" rx="14" fill="#DDF6E5"' + s19("#0E5A2E", 5) + "/>" + tt9("ed", 0, 10, 38, "#0E5A2E", 800) + "</g>"; }
  /* ---------- quizzes ---------- */
  var RQ23 = ["We sit on a log.", "We met a bear.", "We write a song."];
  function rwq23(i, c) { var y = 34 + i * 50; return '<rect x="136" y="' + (y - 22) + '" width="328" height="44" rx="13" fill="#fff"' + s19(c || "#2F5FB8", c ? 7 : 4.5) + "/>" + tt9(RQ23[i], 300, y + 10, 28, K19, 700); }
  /* ---------- the picture on the start screen ---------- */
  function hero20() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="50 0 500 330">' + kill19(snow23({ bare: 1, nosky: 1 }) + print23(470, 312, 1.3) + print23(520, 298, 1.3)) + gAt(300, 322, 1.06, globe23("hg", sha23(1), {})) + kill19(np23(moS23(98, 324, 0.74)) + np23(profS23(506, 324, 0.6))) + "</svg></svg>"; }

  var DUR = {};
  /* ===================== Level 5 tasks: the dial, tapping a thing, the chant ===================== */
  // turn the dial (tap the moon, the sun or the star), then pull the lever
  function dialTask(q, cb) {
    var my = run, pick = CUR, busy = false, said = {};
    chEl.innerHTML = '<div class="taphint">👆 Turn the dial, then pull the lever! <small>先转转盘，再拉拉杆</small></div>';
    function turn(m) { if (busy || paused) return; pick = m; var d = $("dialp"); if (d) d.style.transform = "rotate(" + DIALA[m] + "deg)"; scr(TCOL[m][3], TCOL[m][0]); SFX.click(); ["y", "t", "f"].forEach(function (z) { cls("dk_" + z, "pulse", false); cls("dk_" + z, "on", z === m); }); $("lever").classList.add("pulse"); }
    ["y", "t", "f"].forEach(function (m) {
      var k = $("dk_" + m); if (!k) return;
      k.classList.add("tapc", "pulse");
      k.addEventListener("click", function (e) { e.stopPropagation(); turn(m); });
    });
    // the PAST / PRESENT / FUTURE signs on the track also turn the dial
    ["y", "t", "f"].forEach(function (m) {
      var k = $("st_" + m); if (!k) return;
      k.classList.add("tapc");
      k.addEventListener("click", function (e) { e.stopPropagation(); turn(m); });
    });
    // tapping the dial itself turns it one step: present → past → future → present
    var dw = $("dialw"); if (dw) { dw.classList.add("tapc"); dw.addEventListener("click", function (e) { e.stopPropagation(); turn({ t: "y", y: "f", f: "t" }[pick]); }); }
    window.__dialPick = function (m) { var k = $("dk_" + m); if (k) k.dispatchEvent(new MouseEvent("click", { bubbles: true })); };
    function lever() {
      if (busy || paused || my !== run) return;
      busy = true; pullLever(); $("lever").classList.remove("pulse");
      if (pick === q.dial) {
        ["y", "t", "f"].forEach(function (z) { cls("dk_" + z, "tapc", false); cls("dk_" + z, "pulse", false); cls("st_" + z, "tapc", false); }); cls("dialw", "tapc", false);
        chEl.innerHTML = "";
        var t = travel(q.dial, q.then);
        wait(function () { if (my === run) cb(); }, t + 300);
        return;
      }
      var r = q.no[pick], t2 = pick === CUR ? (cls("machb", "shake2"), SFX.buzz(), later(function () { cls("machb", "shake2", false); }, 600), 700) : oops(pick, CUR);
      if (pick !== CUR) { var d = $("dialp"); later(function () { if (d) d.style.transform = "rotate(" + DIALA[CUR] + "deg)"; }, t2 - 900); }
      wait(function () {
        if (my !== run) return;
        caption(r[1], r[2]);
        say(r[0], function () { if (my !== run) return; busy = false; pick = CUR; scr(TCOL[CUR][3], TCOL[CUR][0]); ["y", "t", "f"].forEach(function (z) { cls("dk_" + z, "on", z === CUR); }); caption(q.ask[1], q.ask[2]); ["y", "t", "f"].forEach(function (z) { cls("dk_" + z, "pulse", z !== CUR); }); });
      }, t2);
    }
    $("lever").addEventListener("click", function (e) { e.stopPropagation(); lever(); });
    $("mach").addEventListener("click", function (e) { var t = e.target; if (t.closest && (t.closest("#dialw") || t.closest(".dk"))) return; lever(); });
    window.__lever = lever;
    window.__dialReady = true; window.__dialT = q.dial;
  }
  // tap something on the stage (the cat, Mo's pocket …)
  function tapTask(q, cb) {
    var my = run, done = false, el = $(q.tap);
    chEl.innerHTML = '<div class="taphint">👆 ' + q.hint[0] + " <small>" + q.hint[1] + "</small></div>";
    if (!el) return cb();
    el.classList.add("tapc", "pulse", "tapt");
    function go(e) {
      if (e) e.stopPropagation();
      if (done || paused || my !== run) return; done = true; el.classList.remove("pulse");
      chEl.innerHTML = "";
      var t = q.act() || 0;
      wait(function () { if (my !== run) return; if (!q.ok) return cb(); caption(q.ok[1], q.ok[2]); say(q.ok[0], function () { if (my === run) cb(); }); }, t);
    }
    el.addEventListener("click", go);
    window.__tap = go;
  }

  /* ---------- the chant: an original little beat (made right here in the browser) + Bolt sings a line, then the child ---------- */
  var MUS = { bpm: 88, vol: 0.32 };
  function beatMs() { return 60000 / MUS.bpm; }
  // one beat of music: kick on 1 and 3, clap on 2 and 4, a bass note, and a xylophone note on the beat and between
  var CHORDS = [[48, 55, 64, 67, 72], [45, 52, 60, 64, 69], [41, 48, 57, 60, 65], [43, 50, 59, 62, 67]]; // C, Am, F, G
  function mtof(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  function tone(c, t, f, type, vol, dur, out) { var o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(out); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.start(t); o.stop(t + dur + 0.02); }
  function musBeat(n, soft) {
    var c = ac(); if (!c) return;
    if (!MUS.out) { MUS.out = c.createGain(); MUS.out.connect(c.destination); }
    MUS.out.gain.value = MUS.vol * (soft ? 0.6 : 1);
    var t = c.currentTime + 0.02, b = beatMs() / 1000, bar = Math.floor(n / 4) % 4, k = n % 4, ch = CHORDS[bar], out = MUS.out;
    if (k === 0 || k === 2) { var o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.16); o.connect(g); g.connect(out); g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); o.start(t); o.stop(t + 0.22); }
    else { var nz = noise(c, 0.12), f = c.createBiquadFilter(), g2 = c.createGain(); f.type = "bandpass"; f.frequency.value = 1500; nz.connect(f); f.connect(g2); g2.connect(out); g2.gain.setValueAtTime(0.5, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.11); }
    tone(c, t, mtof(ch[0] - 12), "triangle", 0.5, b * 0.9, out);
    tone(c, t, mtof(ch[2 + (k % 3)] + 12), "sine", 0.22, 0.35, out);
    tone(c, t + b / 2, mtof(ch[1 + ((k + 2) % 4)] + 12), "sine", 0.14, 0.3, out);
    window.__beats = (window.__beats || 0) + 1;
  }
  // the words of the song, big on the stage floor; each word lights up as it is sung
  function lyric(l, who) {
    var h = l.replace(/<b>(.*?)<\/b>/g, function (m, x) { return x.split(" ").map(function (w) { return "\u0001" + w; }).join(" "); }).split(" "), n = h.join(" ").length, fs = n > 40 ? 21 : 24;
    var t = h.map(function (w, i) { var b = w.charAt(0) === "\u0001"; return '<tspan class="lw" data-i="' + i + '"' + (b ? ' font-weight="800"' : "") + ">" + (b ? w.slice(1) : w) + "</tspan>"; }).join(" ");
    rm("lyr");
    add('<g id="lyr"><g class="pop"><rect x="92" y="262" width="500" height="56" rx="18" fill="' + (who === "m" ? "#FFE1EC" : "#fff") + '" stroke="' + (who === "m" ? "#D6457A" : "#C9D7E8") + '" stroke-width="3"/>' +
      '<text x="342" y="298" text-anchor="middle" font-size="' + fs + '" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + t + "</text></g></g>");
  }
  function lightLyric(key) { var L = WB[key] || [], sp = document.querySelectorAll("#lyr .lw"); L.forEach(function (w, i) { later(function () { if (sp[i]) sp[i].setAttribute("fill", "#E5533D"); }, w[1]); }); }
  // q.chant = [[key, html, draw, zh, [moKey, moText]], …]: Bolt sings a line, Mo shouts the echo, the music keeps going
  function chantTask(q, cb) {
    var my = run, B = beatMs(), n = 0, steps = [], beatAt = [], claps = 0;
    steps.push({ count: 1 }, { count: 2 }, { count: 3 }, { count: 4 });
    q.chant.forEach(function (l) {
      var bars = Math.max(1, Math.ceil(((DUR[l[0]] || 2400) + 250) / (4 * B))), mb = Math.max(1, Math.ceil(((DUR[l[4][0]] || 1200) + 200) / (4 * B))), i;
      for (i = 0; i < bars * 4; i++) steps.push(i === 0 ? { sing: l } : {});
      for (i = 0; i < mb * 4; i++) steps.push(i === 0 ? { echo: l } : {});
    });
    steps.push({ end: 1 }, {}, {});
    chEl.innerHTML = '<div class="chbar"><span class="chlamp" id="chlamp">🎵</span><span id="chwho">Sing with Bolt! <small>跟着 Bolt 唱</small></span><span class="chclap">👏 Tap to clap! <small>点屏幕拍手</small></span></div>';
    var sv = $("sv"); document.body.classList.add("chanting");
    function clap(e) {
      if (my !== run || paused) return;
      SFX.clap(); claps++; window.__claps = claps;
      var now = vnow(), near = beatAt.some(function (t) { return Math.abs(now - t) < 150; }) || Math.abs(now - (beatAt[beatAt.length - 1] + B)) < 150;
      if (near && sv) { var r = sv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 600, y = (e.clientY - r.top) / r.height * 330; add('<g transform="translate(' + x.toFixed(0) + " " + y.toFixed(0) + ')"><g class="pop spark"><path d="M0 -16 L5 -5 L16 -4 L7 3 L10 15 L0 8 L-10 15 L-7 3 L-16 -4 L-5 -5Z" fill="#FFD84D" stroke="#E0B400" stroke-width="2"/></g></g>'); }
    }
    stage.addEventListener("pointerdown", clap);
    function tick() {
      if (my !== run) return;
      var s = steps[n];
      if (!s) { stage.removeEventListener("pointerdown", clap); document.body.classList.remove("chanting"); chEl.innerHTML = ""; rm("lyr"); moHop(false); return cb(); }
      beatAt.push(vnow()); if (beatAt.length > 3) beatAt.shift();
      if (!s.end) musBeat(n, false);
      var lamp = $("chlamp"); if (lamp) { lamp.classList.remove("bt"); void lamp.offsetWidth; lamp.classList.add("bt"); }
      if (s.count) { lyric('<b>' + s.count + "</b>"); enEl.innerHTML = "Get ready to clap!"; zhEl.textContent = "准备好，跟着节拍拍手！"; SFX.click(); }
      if (s.sing) {
        moHop(false); lyric(s.sing[1], "t"); enEl.innerHTML = s.sing[1]; zhEl.textContent = s.sing[3] || "";
        var who = $("chwho"); if (who) who.innerHTML = "🎵 Sing with Bolt! <small>跟着 Bolt 唱</small>";
        player.pause(); player.src = AUDIO[s.sing[0]] || ""; var p = player.play(); if (p && p.catch) p.catch(function () {});
        var pr = $("prof"); if (pr) { pr.classList.add("talking"); later(function () { pr.classList.remove("talking"); }, DUR[s.sing[0]] || 2000); }
        lightLyric(s.sing[0]);
        if (s.sing[2]) s.sing[2]();
      }
      if (s.echo) {
        var e = s.echo[4]; lyric(e[1], "m"); enEl.innerHTML = e[1];
        var who2 = $("chwho"); if (who2) who2.innerHTML = "🐭 Mo's turn! <small>轮到 Mo</small>";
        player.pause(); player.src = AUDIO[e[0]] || ""; var p2 = player.play(); if (p2 && p2.catch) p2.catch(function () {});
        moHop(true); SFX.squeak(); lightLyric(e[0]);
      }
      if (s.end) { SFX.ding(); moHop(false); add(stars(342, 150)); }
      n++;
      wait(tick, B);
    }
    tick();
    window.__chant = { steps: steps.length };
  }

  /* ---------- pick up a tile/card: drag it, or tap it (then tap where it goes) ---------- */
  function grab(el, onDrop, onTap) {
    el.addEventListener("pointerdown", function (e) {
      if (el.classList.contains("used")) return;
      e.preventDefault();
      var r = el.getBoundingClientRect(), ghost = el.cloneNode(true), sx = e.clientX, sy = e.clientY, moved = false;
      ghost.classList.add("ghost"); ghost.style.position = "fixed"; ghost.style.zIndex = 50; ghost.style.margin = 0; ghost.style.pointerEvents = "none"; ghost.style.left = r.left + "px"; ghost.style.top = r.top + "px"; ghost.style.width = r.width + "px";
      function mv(ev) { var dx = ev.clientX - sx, dy = ev.clientY - sy; if (!moved && Math.abs(dx) + Math.abs(dy) > 6) { moved = true; document.body.appendChild(ghost); el.classList.add("lift"); } if (moved) ghost.style.transform = "translate(" + dx + "px," + dy + "px)"; }
      function up(ev) {
        document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up);
        el.classList.remove("lift"); if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
        if (!moved) return onTap();
        onDrop(document.elementFromPoint(ev.clientX, ev.clientY));
      }
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
    });
  }
  function shakeEl(el) { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }

  /* ---------- build a sentence: put the word tiles into the boxes ---------- */
  function buildTask(q, cb) {
    var my = run, busy = false, filled = 0, st = { slots: q.slots, ready: true };
    window.__build = st;
    var tiles = q.tiles.slice().sort(function () { return Math.random() - 0.5; });
    chEl.innerHTML = '<div class="bd"><div class="bsent"><span>' + q.pre + "</span>" + q.slots.map(function (w, i) { return '<span class="bslot" data-i="' + i + '"></span>'; }).join("") + "<span>" + q.post + '</span></div><div class="btray">' +
      tiles.map(function (w) { return '<div class="btile" data-w="' + w + '">' + w + "</div>"; }).join("") + "</div></div>";
    setTimeout(function () { try { chEl.scrollIntoView({ block: "nearest" }); } catch (e) {} }, 0);
    var slots = chEl.querySelectorAll(".bslot");
    function explain(r, el) { busy = true; st.ready = false; SFX.buzz(); if (el) shakeEl(el); if (q.oops) q.oops(); caption(r[1], r[2]); say(r[0], function () { if (my !== run) return; busy = false; st.ready = true; caption(q.ask[1], q.ask[2]); }); }
    function place(tile, i) {
      if (busy || paused || my !== run) return;
      var w = tile.getAttribute("data-w");
      if (i == null) for (i = 0; i < slots.length && slots[i].classList.contains("done"); i++);
      if (i >= slots.length || slots[i].classList.contains("done")) return;
      if (q.slots[i] !== w) return explain(q.slots.indexOf(w) < 0 ? q.no : q.order, slots[i]);
      slots[i].textContent = w; slots[i].classList.add("done"); tile.classList.add("used"); SFX.ding();
      if (++filled === q.slots.length) {
        busy = true; st.ready = false; st.done = true;
        var t = (q.done && q.done()) || 0;
        wait(function () { if (my !== run) return; caption(q.ok[1], q.ok[2]); say(q.ok[0], function () { if (my !== run) return; wait(function () { chEl.innerHTML = ""; cb(); }, 400); }); }, t);
      }
    }
    Array.prototype.forEach.call(chEl.querySelectorAll(".btile"), function (tile) {
      grab(tile, function (el) { var s = el && el.closest ? el.closest(".bslot") : null; if (s) place(tile, +s.getAttribute("data-i")); }, function () { place(tile, null); });
    });
  }

  /* ---------- sort sentences into the PAST / PRESENT / FUTURE doors ---------- */
  function sortTask(q, cb) {
    var my = run, busy = false, sel = null, left = q.cards.length, st = { cards: q.cards.map(function (c) { return c.m; }), ready: true };
    window.__sort = st;
    var order = q.cards.map(function (c, i) { return i; }).sort(function () { return Math.random() - 0.5; });
    chEl.innerHTML = '<div class="sd"><div class="scards">' + order.map(function (i) { return '<div class="scard" data-i="' + i + '">' + q.cards[i].t + "</div>"; }).join("") + '</div><div class="sdoors">' + ["y", "t", "f"].map(function (m) { return '<div class="sdoor" data-m="' + m + '" style="border-color:' + TCOL[m][1] + ";background:" + TCOL[m][2] + '"><b style="color:' + TCOL[m][1] + '">' + TCOL[m][3] + '</b><div class="sin"></div></div>'; }).join("") + "</div></div>";
    setTimeout(function () { try { chEl.scrollIntoView({ block: "nearest" }); } catch (e) {} }, 0);
    function drop(card, door) {
      if (busy || paused || my !== run || !door) return;
      var c = q.cards[+card.getAttribute("data-i")], m = door.getAttribute("data-m");
      card.classList.remove("sel"); sel = null;
      if (m !== c.m) {
        var r = c.no[m]; busy = true; st.ready = false; SFX.buzz(); shakeEl(door); caption(r[1], r[2]);
        say(r[0], function () { if (my !== run) return; busy = false; st.ready = true; caption(q.ask[1], q.ask[2]); });
        return;
      }
      card.classList.add("used"); door.querySelector(".sin").insertAdjacentHTML("beforeend", "<div>" + c.t + "</div>"); SFX.ding();
      busy = true; st.ready = false;
      var t = travel(m, function () { c.act(); });
      wait(function () {
        if (my !== run) return; busy = false; st.ready = true;
        if (--left === 0) { st.done = true; caption(q.ok[1], q.ok[2]); say(q.ok[0], function () { if (my !== run) return; wait(function () { chEl.innerHTML = ""; cb(); }, 400); }); }
      }, t + 1600);
    }
    Array.prototype.forEach.call(chEl.querySelectorAll(".scard"), function (card) {
      grab(card, function (el) { drop(card, el && el.closest ? el.closest(".sdoor") : null); }, function () { if (busy) return; Array.prototype.forEach.call(chEl.querySelectorAll(".scard.sel"), function (x) { x.classList.remove("sel"); }); sel = card; card.classList.add("sel"); });
    });
    Array.prototype.forEach.call(chEl.querySelectorAll(".sdoor"), function (d) { d.addEventListener("click", function () { if (sel) drop(sel, d); }); });
  }

  /* ===================== The Snow Globe That Remembers: irregular past tense verbs with a new vowel ===================== */
  var XL13 = {
    j0: ["j0", "You guessed the rabbit. Those long ears tricked us! It is the duck!", "你猜的是兔子。那对长耳朵把我们骗了！原来是鸭子！"],
    j1: ["j1", "You guessed the bear. Those big footprints tricked us! It is the duck!", "你猜的是熊。那些大脚印把我们骗了！原来是鸭子！"],
    j2: ["j2", "You guessed the elephant. Those big footprints tricked us! It is the duck!", "你猜的是大象。那些大脚印把我们骗了！原来是鸭子！"],
    j3: ["j3", "You guessed the duck, and you were right! It is the duck! Great detective work!", "你猜的是鸭子，你猜对了！就是鸭子！真是个好侦探！"],
    j4: ["j4", "Look! It is the duck!", "看！原来是鸭子！"]
  }, SPK9 = {};
  "a0 b3 cq4 dq4p aq1ok gb1 z8 dr drg".split(" ").forEach(function (k) { SPK9[k] = "m"; });
  "f1 f2 f3 f4 f5".split(" ").forEach(function (k) { SPK9[k] = "r"; });
  function H9(k, more) { hold9((DUR[k] || 3500) + (more == null ? 700 : more) * 0.5); }
  function I23(h, s) { return in23(h, 0, s); }
  function Y23(h, s) { return in23(h, 1, s); }

  var S = [
    { // 0 the red sled is gone
      start: function () {},
      steps: [
        ["a0", "Good morning! Oh no! Our red sled is gone!", "早上好！哎呀！我们的红雪橇不见了！", function () { st23({ w: crowd23({}) }); atW("a0", "gone", function () { add22(arrowDn(300, 190)); SFX.boing(); }); H9("a0", 500); }],
        ["a1", "Look at these footprints! They are very, very big.", "看这些脚印！好大好大呀。", function () { st23({ w: crowd23({}) }); setG("act", ""); prints23(7).forEach(function (h, i) { later(function () { $("act").insertAdjacentHTML("beforeend", '<g class="pop">' + h + "</g>"); SFX.stomp(); }, 500 + i * 330); }); H9("a1", 700); }],
        ["a2", "This is a magic snow globe. It remembers last night!", "这是一个神奇的雪花球。它记得昨晚发生的事！", function () { st23({ g: snow23({ night: 1, snow: 1 }) }); SFX.chime(); atW("a2", "remembers", function () { sparkle(300, 180, true); }); H9("a2", 500); }],
        ["a3", "But its picture is broken. We need four pieces to see it all!", "可是它的画面碎了。我们要找到四块碎片，才能看到全部！", function () { st23({ g: brk23(0) }); SFX.snip(); atW("a3", "four", function () { [0, 1, 2, 3].forEach(function (i) { later(function () { add22(gAt([72, 528, 72, 528][i], [70, 70, 170, 170][i], 0.8, '<g class="pop">' + shape23(i + 1) + "</g>")); }, i * 200); }); }); H9("a3", 900); }],
        VOTE23("aq1", "Who has the red sled? The rabbit, the bear, the elephant, or the duck?", "红雪橇在谁那里？兔子、熊、大象，还是鸭子？", brk23(0), "Good guess! Let's find the pieces!", "猜得不错！我们去找碎片吧！")
      ]
    },
    { // 1 past tense, irregular verb, the first shake
      start: function () {},
      steps: [
        ["b0", "<b>Every day</b>, the dog <b>barks</b>.", "Every day, the dog barks. 狗每天都叫。", function () { st23({ g: Y23(who22("dog")("", "o"), 1.7), t: "Every day" }); setG("sb", row22([["Every day,", "day", "s0"], ["the dog", "", "s1"], ["barks.", "day", "s2"]], { y: 30, fs: 30 })); light20("b0", { s0: "every day", s2: "barks" }); setG("ui", ico23(72, 90, 1)); atW("b0", "barks", function () { SFX.bark(); $("act").insertAdjacentHTML("beforeend", say9(392, 150, "Woof!")); }); H9("b0", 700); }],
        ["b1", "<b>Last night</b>, the dog <b>barked</b>. It already happened. That is the <b>past tense</b>.", "Last night, the dog barked. 狗昨晚叫了。这件事已经发生了，动词要用过去式。", function () {
          st23({ g: I23(who22("dog")("", "o"), 1.7) }); setG("sb", row22([["Last night,", "time", "s0"], ["the dog", "", "s1"], ["barked.", "past", "s2"]], { y: 30, fs: 30 })); light20("b1", { s0: "last night", s2: "barked" }); setG("ui", ico23(528, 90, 0));
          atW("b1", "barked", function () { SFX.bark(); $("act").insertAdjacentHTML("beforeend", say9(392, 168, "Woof!")); }); atW("b1", "past", function () { add22(vlab23(2)); }); H9("b1", 900); }],
        ["b2", "<b>Yesterday</b> and <b>last night</b> are clue words. They tell us it is over.", "yesterday（昨天）和 last night（昨晚）是线索词。它们告诉我们：事情已经过去了。", function () { st23({ g: snow23({ night: 1 }) }); atW("b2", "yesterday", function () { add22(trm22("yesterday", "昨天", 160, 14, "time", 34)); }); atW("b2", "night", function () { add22(trm22("last night", "昨晚", 440, 14, "time", 34)); }); H9("b2", 900); }],
        ["b3", "Many verbs add <b>E D</b>. Let's add it to <b>sit</b>! Oops! It slides off!", "很多动词的过去式加 ed。给 sit 也加一个吧！哎呀！它滑下来了！", function () {
          st23({ g: Y23(sit23("cat", "drum"), 1.4), t: "Every day" }); setG("sb", vw23("wd", "sit", "day", 230, 40, 44));
          atW("b3", "add", function () { setG("act", gAt(392, 44, 1, ed23("edin23"))); SFX.whoosh(); }); atW("b3", "oops", function () { setG("act", gAt(392, 44, 1, ed23("run23"))); SFX.boing(); later(SFX.squeak, 500); }, 1, -100); H9("b3", 1500); }],
        ["b4", "<b>Sit</b> is an <b>irregular verb</b>. It does not add E D in the past tense.", "sit 是不规则动词。它的过去式不加 ed。", function () { st23({ g: Y23(sit23("cat", "drum"), 1.4), t: "Every day" }); setG("sb", vw23("wd", "sit", "day", 110, 46, 40)); light20("b4", { wd: "sit" }); atW("b4", "irregular", function () { add22(trm22("irregular verb", "不规则动词", 400, 8, "past", 34)); }); H9("b4", 1000); }],
        SHAKE23("bq1", "sit", "What is the past tense of <b>sit</b>? Shake the globe!", "sit 的过去式是什么？摇一摇雪花球！", Y23(sit23("cat", "drum"), 1.4), I23(sit23("cat", "drum"), 1.4), null, 0, "<b>Sit, sat!</b> The vowel <b>I</b> drops out. The vowel <b>A</b> goes in.", "Sit, sat! 元音 i 掉出来，元音 a 放进去。", { nosen: 1, past: "sat" })
      ]
    },
    { // 2 sat, gave
      start: function () {},
      steps: [
        ["c1", "<b>Last night, the cat sat on a drum.</b> <b>Sat</b> is the past tense of <b>sit</b>.", "Last night, the cat sat on a drum. 昨晚，小猫坐在鼓上。sat 是 sit 的过去式。", function () { st23({ g: I23(sit23("cat", "drum"), 1.4), ui: pair23("sit") }); setG("sb", sen23(["Last night,", "the cat", "sat", "on a drum."], 2, 1)); light20("c1", { s0: "last night", s2: "sat", pp: "sat", pb: "sit" }); atW("c1", "sat", function () { add22(vlab23(2)); }, 2); H9("c1", 1000); }],
        SHAKE23("cq1", "give", "Here is <b>give</b>. Shake the globe!", "这是 give（给）。摇一摇雪花球！", Y23(give23("Kim", "dog", "cookie"), 1.4), I23(give23("Kim", "dog", "cookie"), 1.4), ["Last night,", "Kim", "gave", "the dog a cookie."], 2, "<b>Give, gave!</b> <b>I</b> changes to <b>A</b>. <b>Last night, Kim gave the dog a cookie.</b>", "Give, gave! i 变成 a。Last night, Kim gave the dog a cookie. 昨晚，Kim 给了狗一块饼干。"),
        TAP23("cq2", "sit", ["Last night,", "two birds", "sat", "on a fence."], 2, ["when", "who", null, "where"], I23(sit23(["bird", "bird"], "fence"), 1.4), "<b>Last night, two birds sat on a fence.</b> Tap the past tense verb!", "Last night, two birds sat on a fence. 昨晚，两只小鸟坐在栅栏上。点出过去式动词！", "Yes! <b>Sat!</b> The two birds <b>sat</b> on a fence.", "对！就是 sat！两只小鸟坐在栅栏上。"),
        VOW23("cq3", "give", "Last night, Ben", "Mia a scarf.", ["i", "a"], 1, I23(give23("Ben", "Mia", "scarf"), 1.4), Y23(give23("Ben", "Mia", "scarf"), 1.4), "<b>Last night, Ben ____ Mia a scarf.</b> Which vowel goes into <b>give</b>?", "Last night, Ben … Mia a scarf. 昨晚，Ben 给了 Mia 一条围巾。give 要换成哪个元音？", "<b>Last night, Ben gave Mia a scarf.</b> You did it!", "Last night, Ben gave Mia a scarf. 昨晚，Ben 给了 Mia 一条围巾。你做到了！", ["cq3no0", "The sun is up! <b>Give</b> is for every day. This was last night.", "太阳出来了！give 说的是每天的事。这是昨晚的事。"]),
        PIECE23(1, "cq4", "I have piece one! Put it into the globe!", "我找到第一块碎片了！把它放进雪花球！", sha23(1), "<b>Somebody sat on the red sled.</b> Look at the long ears!", "Somebody sat on the red sled. 有人坐在红雪橇上。看那对长耳朵！", function (k) { setG("sb", sen23(["Somebody", "sat", "on the red sled."], 1, 1)); light20(k, { s1: "sat" }); atW(k, "ears", function () { add22('<g transform="translate(366 118) rotate(60)">' + arrowDn(0, 0) + "</g>"); SFX.pop(); }); }),
        VOTE23("cq5", "Who is it now? Guess again!", "现在你觉得是谁？再猜一次！", sha23(1), "Maybe! Let's find piece two!", "有可能！我们去找第二块碎片吧！")
      ]
    },
    { // 3 hid, met
      start: function () {},
      steps: [
        SHAKE23("dq1", "hide", "Here is <b>hide</b>. Shake the globe!", "这是 hide（躲起来）。摇一摇雪花球！", Y23(hid23("monkey", "bed"), 1.4), I23(hid23("monkey", "bed"), 1.4), ["Last night,", "the monkey", "hid", "under the bed."], 2, "<b>Hide, hid!</b> The silent E jumps out! <b>Last night, the monkey hid under the bed.</b>", "Hide, hid! 不发音的 e 跳走了！Last night, the monkey hid under the bed. 昨晚，猴子躲在床底下。"),
        ["d1", "Listen! <b>Hide</b> has a long vowel. <b>Hid</b> has a short vowel.", "听！hide 里是长元音，hid 里是短元音。", function () { st23({ g: I23(hid23("monkey", "bed"), 1.4) }); setG("sb", vw23("w1", "hide", "day", 150, 38, 42) + vw23("w2", "hide", "night", 450, 38, 42)); light20("d1", { w1: "hide", w2: "hid" }); atW("d1", "long", function () { add22(trm22("long vowel", "长元音", 92, 84, "day", 27)); }); atW("d1", "short", function () { add22(trm22("short vowel", "短元音", 508, 84, "past", 27)); }); H9("d1", 900); }],
        SHAKE23("dq2", "meet", "Here is <b>meet</b>. Shake the globe!", "这是 meet（遇见）。摇一摇雪花球！", Y23(meet23("Ben", "frog"), 1.4), I23(meet23("Ben", "frog"), 1.4), ["Last night,", "Ben", "met", "a frog."], 2, "<b>Meet, met!</b> Long vowel, short vowel! <b>Last night, Ben met a frog.</b>", "Meet, met! 长元音变短元音！Last night, Ben met a frog. 昨晚，Ben 遇见了一只青蛙。"),
        TAP23("dq3", "hide", ["Last night,", "two crabs", "hid", "in a pot."], 2, ["when", "who", null, "where"], I23(hid23(["crab", "crab"], "pot"), 1.5), "<b>Last night, two crabs hid in a pot.</b> Tap the past tense verb!", "Last night, two crabs hid in a pot. 昨晚，两只螃蟹躲在花盆里。点出过去式动词！", "Yes! <b>Hid!</b> The two crabs <b>hid</b> in a pot.", "对！就是 hid！两只螃蟹躲在花盆里。"),
        VOW23("dq4", "meet", "Last night, Kim", "a lion.", ["e", "ee"], 0, I23(meet23("Kim", "lion"), 1.4), Y23(meet23("Kim", "lion"), 1.4), "<b>Last night, Kim ____ a lion.</b> Which vowel goes into <b>meet</b>?", "Last night, Kim … a lion. 昨晚，Kim 遇见了一只狮子。meet 要换成哪个元音？", "<b>Last night, Kim met a lion.</b> Hello, lion!", "Last night, Kim met a lion. 昨晚，Kim 遇见了一只狮子。你好，狮子！", ["dq4no1", "The sun is up! <b>Meet</b> is for every day. This was last night.", "太阳出来了！meet 说的是每天的事。这是昨晚的事。"]),
        PIECE23(2, "dq4p", "Here is piece two! Put it into the globe!", "这是第二块碎片！把它放进雪花球！", sha23(2), "<b>Somebody hid behind a tree.</b> Oh! The ears fall off. They are a hat!", "Somebody hid behind a tree. 有人躲在树后面。啊！耳朵掉下来了。原来是一顶帽子！", function (k) { setG("sb", sen23(["Somebody", "hid", "behind a tree."], 1, 1)); light20(k, { s1: "hid" }); atW(k, "fall", hatFalls23); atW(k, "hat", function () { sparkle(370, 250, true); }); }),
        VOTE23("dq5", "The ears are only a hat! Who is it now?", "耳朵只是一顶帽子！现在你觉得是谁？", I23(pine23(0, 4, 1.35) + gAt(90, 0, 1, ears23()), 1.35), "Hmm, maybe! Two more pieces!", "嗯，有可能！还有两块碎片！"),
        REST23("dr", "Stand up! Now sit! Now hide! Now ride!", "站起来！坐下！躲起来！滑雪橇！", "Good job! Let's go on!", "真棒！我们继续吧！")
      ]
    },
    { // 4 found, told
      start: function () {},
      steps: [
        ["e0", "The next two verbs are special. We learn the whole word!", "接下来的两个动词很特别，要把整个词记住！", function () { st23({ g: snow23({ night: 1, snow: 1 }) }); setG("sb", pl23("w1", "find", 170, 40, "day", 44) + pl23("w2", "tell", 430, 40, "day", 44)); atW("e0", "whole", function () { cls("w1", "glo20"); cls("w2", "glo20"); SFX.chime(); }); H9("e0", 700); }],
        SHAKE23("eq1", "find", "Here is <b>find</b>. Shake the globe!", "这是 find（找到）。摇一摇雪花球！", Y23(find23("dog", "bone"), 1.4), I23(find23("dog", "bone"), 1.4), ["Last night,", "the dog", "found", "a bone."], 2, "<b>Find, found!</b> <b>Last night, the dog found a bone.</b>", "Find, found! Last night, the dog found a bone. 昨晚，狗找到了一根骨头。"),
        SHAKE23("eq2", "tell", "Here is <b>tell</b>. Shake the globe!", "这是 tell（讲）。摇一摇雪花球！", Y23(tell23("parrot", ["Ben"], "joke"), 1.12), I23(tell23("parrot", ["Ben"], "joke"), 1.12), ["Last night,", "the parrot", "told", "a joke."], 2, "<b>Tell, told!</b> <b>Last night, the parrot told a joke.</b>", "Tell, told! Last night, the parrot told a joke. 昨晚，鹦鹉讲了一个笑话。", { nolab: 1 }),
        TAP23("eq3", "find", ["Last night,", "Mia", "found", "a key."], 2, ["when", "who", null, "what"], I23(find23("Mia", "key"), 1.4), "<b>Last night, Mia found a key.</b> Tap the past tense verb!", "Last night, Mia found a key. 昨晚，Mia 找到了一把钥匙。点出过去式动词！", "Yes! <b>Found!</b> Mia <b>found</b> a key.", "对！就是 found！Mia 找到了一把钥匙。"),
        WORD23("eq4", "tell", "Last night, the frog", "Kim a secret.", ["told", "tells"], 0, I23(tell23("frog", ["Kim"], "secret"), 1.12), Y23(tell23("frog", ["Kim"], "secret"), 1.12), "<b>Last night, the frog ____ Kim a secret.</b> Which word goes in?", "Last night, the frog … Kim a secret. 昨晚，青蛙告诉了 Kim 一个秘密。应该放哪个词？", "<b>Last night, the frog told Kim a secret.</b> Psst!", "Last night, the frog told Kim a secret. 昨晚，青蛙告诉了 Kim 一个秘密。嘘！", ["eq4no1", "The sun is up! <b>Tells</b> is for every day. This was last night.", "太阳出来了！tells 说的是每天的事。这是昨晚的事。"]),
        PIECE23(3, "eq5", "Here is piece three! Put it into the globe!", "这是第三块碎片！把它放进雪花球！", sha23(3), "<b>Somebody found big boots.</b> Stomp, stomp! Big boots make big footprints!", "Somebody found big boots. 有人找到了一双大靴子。咚，咚！大靴子踩出了大脚印！", function (k) { setG("sb", sen23(["Somebody", "found", "big boots."], 1, 1)); light20(k, { s1: "found" }); atW(k, "stomp", bootsOn23, 1, -500); }),
        VOTE23("eq6", "Maybe it is not a big animal! Who is it now?", "也许它不是大个子！现在你觉得是谁？", I23(prints23(5).map(function (h, i) { return print23(i * 46 - 150, 4 - (i % 2) * 12, 1.2); }).join("") + gAt(100, 0, 1.15, boots23()), 1.35), "One more piece, and we will know!", "再有一块碎片，我们就知道了！")
      ]
    },
    { // 5 rode, wrote, the last piece
      start: function () {},
      steps: [
        SHAKE23("fq1", "ride", "Here is <b>ride</b>. Shake the globe!", "这是 ride（骑）。摇一摇雪花球！", Y23(ride23("Ben", "bike"), 1.35), I23(ride23("Ben", "bike"), 1.35), ["Last night,", "Ben", "rode", "his bike."], 2, "<b>Ride, rode!</b> <b>I</b> changes to <b>O</b>. <b>Last night, Ben rode his bike.</b>", "Ride, rode! i 变成 o。Last night, Ben rode his bike. 昨晚，Ben 骑了自行车。"),
        SHAKE23("fq2", "write", "Here is <b>write</b>. Shake the globe!", "这是 write（写）。摇一摇雪花球！", Y23(write23("Mia", "card"), 1.6), I23(write23("Mia", "card"), 1.6), ["Last night,", "Mia", "wrote", "a card."], 2, "<b>Write, wrote!</b> <b>I</b> changes to <b>O</b>, too. <b>Last night, Mia wrote a card.</b>", "Write, wrote! i 也变成 o。Last night, Mia wrote a card. 昨晚，Mia 写了一张贺卡。"),
        TAP23("fq3", "ride", ["Last night,", "Kim", "rode", "a scooter."], 2, ["when", "who", null, "what"], I23(ride23("Kim", "scooter"), 1.35), "<b>Last night, Kim rode a scooter.</b> Tap the past tense verb!", "Last night, Kim rode a scooter. 昨晚，Kim 骑了滑板车。点出过去式动词！", "Yes! <b>Rode!</b> Kim <b>rode</b> a scooter.", "对！就是 rode！Kim 骑了滑板车。"),
        ORDER23("fq4", "Look into the globe! Build the sentence!", "看看雪花球！把句子拼出来！", I23(write23("octo", "song"), 1.7), [["wrote", ""], ["a song.", ""], ["the octopus", ""]], [2, 0, 1], ["Last night,", "the octopus", "wrote", "a song."], 2, "<b>Last night, the octopus wrote a song.</b> La, la, la!", "Last night, the octopus wrote a song. 昨晚，章鱼写了一首歌。啦啦啦！",
          [["fq4no0", "First we need to know who. Look into the globe. Who is there?", "先要知道是谁。看看雪花球，里面是谁？"], ["fq4no1", "Good start! After who, put the verb.", "开头对了！说完“谁”，再放动词。"], ["fq4no2", "Can a song write? No! First, tell who.", "歌会写字吗？不会！先说是谁。"]]),
        PIECE23(4, "fq5", "Here is the last piece! Put it into the globe!", "这是最后一块碎片！把它放进雪花球！", sha23(4), "<b>Somebody wrote a note.</b> Let's read it!", "Somebody wrote a note. 有人写了一张字条。我们来读一读！", function (k) { setG("sb", sen23(["Somebody", "wrote", "a note."], 1, 1)); light20(k, { s1: "wrote" }); }),
        VOW23("fq6", "ride", "Last night, I", "the red sled.", ["o", "i"], 0, sha23(5), in23('<g class="rid23"><g class="jog23">' + sled23([bod23(0)]) + "</g></g>", 1, 1.35), "<b>Last night, I ____ the red sled.</b> Which vowel goes into <b>ride</b>?", "Last night, I … the red sled. 昨晚，我滑了红雪橇。ride 要换成哪个元音？", "<b>Last night, I rode the red sled.</b> Look who it is!", "Last night, I rode the red sled. 昨晚，我滑了红雪橇。看看是谁！", ["fq6no1", "The sun is up! <b>Ride</b> is for every day. This was last night.", "太阳出来了！ride 说的是每天的事。这是昨晚的事。"], { more: function (k) { atW(k, "look", function () { go23(ride23x("duck")); later(function () { SFX.quack(); confetti7(); }, 900); }, 1, -300); } }),
        BACK23()
      ]
    },
    { // 6 the film of last night
      start: function () {},
      steps: [
        ["gq1", "But why? Let's watch last night! Tap the past tense verb!", "可是为什么呢？我们来看看昨晚的事！点出过去式动词！", function () { st23({ g: snow23({ night: 1, snow: 1 }), cast: '<g id="moH">' + np23(moS23(44, 322, 0.6)) + "</g>" + duckC23(552, 320, 0.95), ui: filmDots23(0) }); setG("sb", sen23(["I", "found", "big boots."], 1, 0)); },
          { act9: "film", hint: "Tap the past tense verb <small>点过去式动词</small>", L: [
            [["I", "found", "big boots."], "f1", "I found big boots. 我找到了一双大靴子。", I23(gAt(-20, 0, 1, who22("duck")("", "")) + gAt(74, 0, 1.15, '<g class="tlk23">' + boots23() + "</g>") , 1.5)],
            [["I", "rode", "the red sled."], "f2", "I rode the red sled. 我滑了红雪橇。", ride23x("duck")],
            [["I", "met", "a little bird."], "f3", "I met a little bird. 我遇见了一只小鸟。", I23(gAt(-70, 0, 1.05, who22("duck")("", "")) + cold23(70), 1.5)],
            [["I", "gave", "the bird my hat."], "f4", "I gave the bird my hat. 我把帽子送给了小鸟。", I23(gAt(-70, 0, 1.05, who22("duck")("", "")) + warm23(70), 1.5)],
            [["I", "told", "the bird, “Let’s go home!”"], "f5", "I told the bird, “Let’s go home!” 我对小鸟说：“我们回家吧！”", in23('<g class="rid23"><g class="jog23">' + sled23([side23("duck"), gAt(0, 0, 0.9, warm23(0))]) + "</g></g>", 0, 1.35)]
          ], oks: [["f1", "I found big boots."], ["f2", "I rode the red sled."], ["f3", "I met a little bird."], ["f4", "I gave the bird my hat."], ["f5", "I told the bird, “Let’s go home!”"]].map(function (x) { return x.concat(["见 f 行"]); }) }],
        ["ga1", "Now we know! The little bird was cold and lost. The duck helped it.", "现在我们知道了！小鸟又冷又迷了路，是鸭子帮了它。", function () { st23({ w: crowd23({ sled: 1, arm: "up" }), cast: cast23(), act: gAt(430, 300, 0.9, warm23(0)) }); atW("ga1", "cold", function () { SFX.tweet(); }); atW("ga1", "duck", function () { sparkle(482, 220, true); SFX.quack(); }); H9("ga1", 700); }],
        ["gb1", "Thank you, duck! And here is our red sled!", "谢谢你，鸭子！红雪橇也回来啦！", function () { st23({ w: crowd23({ sled: 1, arm: "up" }), cast: cast23(), act: gAt(430, 300, 0.9, warm23(0)) }); atW("gb1", "red", function () { sparkle(300, 240, true); SFX.cheer(); }); H9("gb1", 900); }]
      ]
    },
    { // 7 two quizzes and the poster
      start: function () {},
      steps: [
        ["hq1", "What is the past tense of <b>find</b>?", "find 的过去式是哪一个？", function () { st23({ g: Y23(find23("cat", "sock"), 1.4), t: "Every day", its: ["told", "rode", "found"].map(function (t, i) { return itm("p" + i, pl23("q" + i, t, 150 + i * 160, 36, "", 40)); }).join(""), ui: ico23(72, 90, 1) + pl23("pb", "find", 72, 134, "day", 32) }); light20("hq1", { pb: "find" }); },
          { act9: "car", tp: true, items: ["p0", "p1", "p2"], ans: 2, hint: "Tap a word <small>点一个词</small>",
            good: function (i) { setG("its", ""); setG("sb", pl23("wd", "found", 300, 40, "night", 44)); go23(I23(find23("cat", "sock"), 1.4)); return 1200; },
            bad: function (i) { shkc23("p" + i); go23(I23(i ? ride23("Ben", "bike") : tell23("parrot", ["Ben"], "joke"), i ? 1.35 : 1.12)); return 1200; }, back: function () { go23(Y23(find23("cat", "sock"), 1.4), "Every day"); },
            onOk: function () { atW("hq1ok", "last", function () { setG("ui", pair23("find")); setG("sb", sen23(["Last night,", "the cat", "found", "a sock."], 2, 1)); }, 1, -80); light20("hq1ok", { s2: "found", wd: "found" }); H9("hq1ok", 900); }, ok: ["hq1ok", "Yes! <b>Find, found! Last night, the cat found a sock.</b>", "对！Find, found! Last night, the cat found a sock. 昨晚，小猫找到了一只袜子。"],
            nos: [["hq1no0", "Ha, ha! <b>Told</b> is the past tense of <b>tell</b>.", "哈哈！told 是 tell 的过去式。"], ["hq1no1", "Ring, ring! <b>Rode</b> is the past tense of <b>ride</b>.", "叮铃铃！rode 是 ride 的过去式。"], null] }],
        ["hq2", "One of these already happened. Which one?", "有一件事已经发生了。是哪一件？", function () { st23({ g: snow23({ night: 1, snow: 1 }), gs: 0.62, its: [0, 1, 2].map(function (i) { return itm("p" + i, rwq23(i)); }).join("") }); },
          { act9: "car", tp: true, items: ["p0", "p1", "p2"], ans: 1, hint: "Tap a sentence <small>点一个句子</small>",
            good: function (i) { $("p" + i).firstChild.innerHTML = rwq23(i, "#1F8F55"); go23(I23(meet23("bear", ["Kim", "Ben"]), 1.3)); later(function () { st23({ g: I23(meet23("bear", ["Kim", "Ben"]), 1.3) }); setG("sb", sen23(["We", "met", "a bear."], 1, 1)); setG("ui", pair23("meet")); }, 1150); return 1300; },
            bad: function (i) { $("p" + i).firstChild.innerHTML = rwq23(i, "#E5533D"); go23(Y23(i ? gAt(-80, 0, 1, write23("Kim", "song")) + gAt(80, 0, 1, write23("Ben", "song")) : sit23(["Kim", "Ben"], "log"), 1.5), "Every day"); return 1200; },
            back: function (i) { $("p" + i).firstChild.innerHTML = rwq23(i); go23(snow23({ night: 1, snow: 1 })); }, onOk: function () { light20("hq2ok", { s1: "met", pp: "met" }); add22(vlab23(1)); H9("hq2ok", 900); }, ok: ["hq2ok", "Yes! <b>We met a bear.</b> <b>Met</b> tells us it already happened.", "对！We met a bear. 我们遇见了一只熊。met 告诉我们：事情已经发生了。"],
            nos: [["hq2no0", "<b>We sit on a log.</b> <b>Sit</b> is for every day.", "We sit on a log. 我们坐在木头上。sit 说的是每天的事。"], null, ["hq2no2", "<b>We write a song.</b> <b>Write</b> is for every day.", "We write a song. 我们写歌。write 说的是每天的事。"]] }],
        ["z1", "<b>Past tense</b> means it already happened. Clue words: <b>yesterday, last night</b>.", "过去式表示事情已经发生了。线索词：yesterday（昨天），last night（昨晚）。", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap23" id="poster"></div>'); post23(); $("pr_1").classList.add("lit"); light20("z1", { e1a: "yesterday", e1b: "last night" }); H9("z1", 700); }],
        ["z2", "An <b>irregular verb</b> does not add E D.", "不规则动词的过去式不加 ed。", lit23(2, "z2", {})],
        ["z3", "<b>I</b> changes to <b>A</b>. <b>Sit, sat. Give, gave.</b>", "i 变成 a。Sit, sat. Give, gave.", lit23(3, "z3", { e3a: "sit", e3b: "sat", e3c: "give", e3d: "gave" })],
        ["z4", "Long vowel, short vowel. <b>Hide, hid. Meet, met.</b>", "长元音变成短元音。Hide, hid. Meet, met.", lit23(4, "z4", { e4a: "hide", e4b: "hid", e4c: "meet", e4d: "met" })],
        ["z5", "Learn the whole word. <b>Find, found. Tell, told.</b>", "把整个词记住。Find, found. Tell, told.", lit23(5, "z5", { e5a: "find", e5b: "found", e5c: "tell", e5d: "told" })],
        ["z6", "<b>I</b> changes to <b>O</b>. <b>Ride, rode. Write, wrote.</b>", "i 变成 o。Ride, rode. Write, wrote.", lit23(6, "z6", { e6a: "ride", e6b: "rode", e6c: "write", e6d: "wrote" })],
        ["z7", "Not every verb changes like this. So we learn these eight by heart!", "不是每个动词都这样变。所以要把这八个词记住！", function () { H9("z7", 600); }],
        ["z8", "Great work! Now let's play some games!", "做得真棒！现在去玩游戏吧！", function () { document.body.classList.remove("posterMode"); st23({ w: crowd23({ sled: 1, arm: "up" }), act: gAt(430, 300, 0.9, warm23(0)) }); SFX.song(); confetti7(); saveAt(0); }]
      ]
    }
  ];
  /* ---------- steps ---------- */
  // the little bird: cold and lost, then warm in the pink hat (feet at x)
  function cold23(x) { return gAt(x, 0, 1, '<g class="brr23">' + perf19("bird", {}) + "</g>" + flk22(-40, -84, 0.9) + flk22(36, -92, 0.9)); }
  function warm23(x) { return gAt(x, 0, 1, perf19("bird", {}) + gAt(12, -56, 0.62, ears23())); }
  function lit23(n, key, m) { return function () { $("pr_" + n).classList.add("lit"); SFX.pop(); light20(key, m); H9(key, 700); }; }
  function post23() {
    var N = ["", "#43208A", "#EDE4FF"], B = ["", "#1D3F8A", "#EAF1FF"], G = ["", "#0E5A2E", "#DDF6E5"], O = ["", "#8A5A08", "#FFF3C9"];
    function row(n, C, t, zh, h, mean, ex) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + C[1] + ";background:" + C[2] + '"><div class="pn" style="color:' + C[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + '</small></div><svg class="ptr" viewBox="110 90 380 216" preserveAspectRatio="xMidYMid slice">' + kill19(h) + '</svg><div class="pt">' + (mean ? '<span class="mn">' + mean + "</span>" : "") + '<span class="exm">' + ex + "</span></div></div>"; }
    function b(t, k, id) { var c = D23[k] || D22.time; return '<b id="' + id + '" style="background:#fff;color:' + c[1] + '">' + t + "</b>"; }
    function two(n, a, p, c, q) { return b(a, "day", "e" + n + "a") + "→ " + b(p, "night", "e" + n + "b") + " &nbsp; " + b(c, "day", "e" + n + "c") + "→ " + b(q, "night", "e" + n + "d"); }
    $("poster").innerHTML = '<div class="zhead">' + '<svg viewBox="-215 -300 430 305">' + kill19(globe23("zg", snow23({ night: 1 }), {})) + '</svg>The SNOW GLOBE POSTER</div>' +
      row(1, N, "past tense", "过去式", I23(who22("dog")("", "o"), 1.6), "It already happened.", b("yesterday", "", "e1a") + b("last night", "", "e1b")) +
      row(2, G, "irregular verb", "不规则动词", snow23({}) + gAt(230, 210, 1.5, pl23("x", "sit", 0, 0, "day", 40)) + gAt(400, 200, 1.3, ed23("")), "It does not add ed.", "") +
      row(3, B, "i → a", "i 变成 a", I23(sit23("cat", "drum"), 1.35), "", two(3, "sit", "sat", "give", "gave")) +
      row(4, O, "long → short", "长元音 → 短元音", I23(hid23(["crab", "crab"], "pot"), 1.5), "", two(4, "hide", "hid", "meet", "met")) +
      row(5, N, "whole word", "整个记住", I23(find23("dog", "bone"), 1.4), "", two(5, "find", "found", "tell", "told")) +
      row(6, B, "i → o", "i 变成 o", I23(ride23("Ben", "bike", { still: 1 }), 1.35), "", two(6, "ride", "rode", "write", "wrote")); SFX.ding();
  }


  // pull the lever: the child taps the lever (or the machine) on the stage
  function leverTask(q, cb) {
    var my = run, done = false, lv = $("lever"), mb = $("mach");
    chEl.innerHTML = '<div class="taphint">👆 Pull the lever! <small>点一下拉杆</small></div>';
    lv.classList.add("pulse", "tapc");
    function go() {
      if (done || paused) return; done = true; lv.classList.remove("pulse");
      pullLever(); var t = q.lever(); chEl.innerHTML = "";
      wait(function () { if (my !== run) return; caption(q.ok[1], q.ok[2]); say(q.ok[0], function () { if (my === run) cb(); }); }, t);
    }
    mb.addEventListener("click", go);
    window.__lever = go;
  }
  // drag the scissors onto the letters to cut (or tap the scissors, then a letter)
  function snipTask(q, cb) {
    var my = run, sp = q.snip, g = $(sp.id), sel = false, done = false, saidNo = false;
    window.__snipFrom = sp.from;
    chEl.innerHTML = '<div class="dg"><div class="pc"><div class="pcard scis" id="scis">✂️ scissors <small>剪刀</small></div></div></div>';
    var card = $("scis");
    Array.prototype.forEach.call(g.querySelectorAll(".lt"), function (t) { t.classList.add("tapc"); t.addEventListener("click", function () { if (sel) cut(t); }); });
    function cut(t) {
      if (done || !t) return; sel = false; card.classList.remove("sel");
      var i = +t.getAttribute("data-i");
      if (i === sp.from) {
        done = true; card.classList.add("used");
        var ms = snipDo(sp.id, sp.from, sp.add);
        wait(function () { if (my !== run) return; if (sp.done) sp.done(); caption(q.ok[1], q.ok[2]); say(q.ok[0], function () { if (my === run) { chEl.innerHTML = ""; cb(); } }); }, ms + 300);
      } else {
        SFX.boing(); t.classList.remove("nope"); void t.getBoundingClientRect(); t.classList.add("nope");
        if (!saidNo) { saidNo = true; caption(q.no[1], q.no[2]); say(q.no[0], function () {}); }
      }
    }
    window.__snip = function (i) { cut(g.querySelector('[data-i="' + i + '"]')); };
    card.addEventListener("pointerdown", function (e) {
      if (done) return; e.preventDefault();
      var r = card.getBoundingClientRect(), ghost = card.cloneNode(true), sx = e.clientX, sy = e.clientY, moved = false;
      ghost.className = "pcard scis ghost"; ghost.style.left = r.left + "px"; ghost.style.top = r.top + "px"; ghost.style.width = r.width + "px";
      function mv(ev) { var dx = ev.clientX - sx, dy = ev.clientY - sy; if (!moved && Math.abs(dx) + Math.abs(dy) > 6) { moved = true; document.body.appendChild(ghost); card.classList.add("lift"); } if (moved) ghost.style.transform = "translate(" + dx + "px," + dy + "px)"; }
      function up(ev) {
        document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up);
        card.classList.remove("lift");
        if (!moved) { sel = !sel; card.classList.toggle("sel", sel); return; }
        if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
        var el = document.elementFromPoint(ev.clientX, ev.clientY), t = el && el.closest ? el.closest(".lt") : null;
        if (t && g.contains(t)) cut(t);
      }
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
    });
  }

  /* ---------- player ---------- */
  function say(key, cb) {
    var my = run; window.__key = key; LITK = key; SAY9 = true;
    player.pause();
    player.ontimeupdate = player.onloadedmetadata = null; player.src = AUDIO[key] || ""; pitch13(true); player.playbackRate = player.defaultPlaybackRate || 1;
    var done = false;
    function fin() {
      if (done || my !== run) return;
      done = true; SAY9 = false;
      wait(cb, 650);
    }
    var who = speakerEl(key);
    if (who) who.classList.add("talking");
    var fin0 = fin; fin = function () { if (who) who.classList.remove("talking"); fin0(); };
    player.onended = fin;
    player.onerror = function () { wait(fin, 1800); };
    var p = player.play();
    if (p && p.catch) p.catch(function () { if (!paused) wait(fin, 2200); });
  }
  function caption(en, zh) {
    enEl.innerHTML = en; wrap9(enEl);
    zhEl.textContent = zh;
    enEl.className = "en rise";
    void enEl.offsetWidth;
  }
  function dots() {
    var h = "";
    for (var i = 0; i < S.length; i++) h += '<i data-s="' + i + '" class="' + (i === scene ? "on" : i < scene ? "done" : "") + '"></i>';
    dotsEl.innerHTML = h;
  }
  function playScene(n) {
    run++;
    if (paused) setPause(false);
    $("pause").disabled = false;
    scene = n;
    document.getElementById("prev").disabled = n === 0;
    dots();
    chEl.innerHTML = "";
    nextB.style.visibility = "hidden";
    board(false); document.body.classList.remove("posterMode");
    S[n].start();
    step(0, run);
  }
  function step(i, my) {
    if (my !== run) return;
    var st = S[scene].steps;
    if (i >= st.length) {
      if (scene < S.length - 1) nextB.style.visibility = "visible";
      else { nextB.style.visibility = "visible"; nextB.innerHTML = "Let's play! <small>开始游戏</small>"; }
      return;
    }
    var s = st[i].pick ? st[i].pick() : st[i];
    caption(s[1], s[2]);
    if (s[3]) s[3]();
    holdUntil = 0;
    function go(f) { return function () { wait(f, Math.max(0, holdUntil - vnow())); }; }
    if (s[4] && s[4].chant) { holdUntil = 0; return chantTask(s[4], function () { step(i + 1, my); }); }
    if (s[4] && s[4].dial) { s[4].ask = [s[0], s[1], s[2]]; return say(s[0], go(function () { dialTask(s[4], function () { step(i + 1, my); }); })); }
    if (s[4] && s[4].tap) return say(s[0], go(function () { tapTask(s[4], function () { step(i + 1, my); }); }));
    if (s[4] && s[4].build) { s[4].ask = [s[0], s[1], s[2]]; return say(s[0], go(function () { buildTask(s[4], function () { step(i + 1, my); }); })); }
    if (s[4] && s[4].sort) { s[4].ask = [s[0], s[1], s[2]]; return say(s[0], go(function () { sortTask(s[4], function () { step(i + 1, my); }); })); }
    if (s[4] && s[4].lever) return say(s[0], go(function () { leverTask(s[4], function () { step(i + 1, my); }); }));
    if (s[4] && s[4].snip) return say(s[0], go(function () { snipTask(s[4], function () { step(i + 1, my); }); }));
    if (s[4] && s[4].drag) return say(s[0], go(function () { dragTask(s[4], function () { step(i + 1, my); }); }));
    if (s[4] && s[4].act9) { s[4].ask = [s[0], s[1], s[2]]; return say(s[0], go(function () { act9Task(s[4], function () { step(i + 1, my); }); })); }
    if (s[4] && s[4].now) { say(s[0], function () {}); ask(s[4], function () { step(i + 1, my); }); chEl.querySelector("button").className = "go9"; return; }
    if (s[4]) { s[4].ask = [s[0], s[1], s[2]]; return say(s[0], go(function () { ask(s[4], function () { step(i + 1, my); }); })); }
    say(s[0], go(function () { step(i + 1, my); }));
  }
  // drag each card onto the box it belongs to (tap a card, then a box, also works)
  function dragTask(q, cb) {
    var my = run, left = q.drag.length, sel = null;
    var saidNo = false, cards = q.drag.map(function (d) { return d[1]; }).concat(q.extra || []).sort(function () { return Math.random() - 0.5; });
    chEl.innerHTML = '<div class="dg"><div class="tg">' + q.drag.map(function (d) { return '<div class="tgt" data-p="' + d[1] + '">' + (d[2] ? '<svg class="ti" viewBox="-44 -58 88 64">' + d[2] + "</svg>" : "") + '<span class="nm">' + d[0] + '</span><span class="slot"></span></div>'; }).join("") +
      '</div><div class="pc">' + cards.map(function (c) { return '<div class="pcard" data-p="' + c + '">' + c + "</div>"; }).join("") + "</div></div>";
    try { chEl.scrollIntoView({ block: "nearest" }); } catch (e) {}
    function drop(card, tgt) {
      if (!tgt || tgt.classList.contains("done")) { card.classList.remove("sel"); return; }
      if (tgt.getAttribute("data-p") === card.getAttribute("data-p")) {
        tgt.classList.add("done"); tgt.querySelector(".slot").textContent = card.textContent; card.classList.add("used"); card.classList.remove("sel"); sel = null;
        SFX.ding(); var dd = q.drag.filter(function (d) { return d[0] === tgt.querySelector(".nm").textContent; })[0]; if (dd && dd[3]) tgt.querySelector(".slot").innerHTML = dd[3];
        if (--left === 0) { caption(q.ok[1], q.ok[2]); say(q.ok[0], function () { if (my !== run) return; wait(function () { chEl.innerHTML = ""; cb(); }, 300); }); }
      } else {
        SFX.buzz(); if (q.no && !saidNo) { saidNo = true; caption(q.no[1], q.no[2]); say(q.no[0], function () {}); } tgt.classList.remove("shake"); void tgt.offsetWidth; tgt.classList.add("shake"); card.classList.remove("sel"); sel = null;
      }
    }
    Array.prototype.forEach.call(chEl.querySelectorAll(".pcard"), function (card) {
      card.addEventListener("pointerdown", function (e) {
        if (card.classList.contains("used")) return;
        e.preventDefault();
        var r = card.getBoundingClientRect(), ghost = card.cloneNode(true), sx = e.clientX, sy = e.clientY, moved = false;
        ghost.className = "pcard ghost"; ghost.style.left = r.left + "px"; ghost.style.top = r.top + "px"; ghost.style.width = r.width + "px";
        function mv(ev) { var dx = ev.clientX - sx, dy = ev.clientY - sy; if (!moved && Math.abs(dx) + Math.abs(dy) > 6) { moved = true; document.body.appendChild(ghost); card.classList.add("lift"); } if (moved) ghost.style.transform = "translate(" + dx + "px," + dy + "px)"; }
        function up(ev) {
          document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up);
          card.classList.remove("lift");
          if (!moved) { Array.prototype.forEach.call(chEl.querySelectorAll(".pcard.sel"), function (x) { x.classList.remove("sel"); }); sel = card; card.classList.add("sel"); return; }
          if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
          var el = document.elementFromPoint(ev.clientX, ev.clientY);
          drop(card, el && el.closest ? el.closest(".tgt") : null);
        }
        document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
      });
    });
    Array.prototype.forEach.call(chEl.querySelectorAll(".tgt"), function (t) { t.addEventListener("click", function () { if (sel) drop(sel, t); }); });
  }
  // a question: pick a word. In a sentence on the stage the child taps the word itself;
  // otherwise picture buttons. A wrong pick is explained, then the child picks again.
  function ask(q, cb) {
    var my = run, done = false, sent = $("sent"), map = null; window.__q = q; q.tapMode = false; q.done = false; q.ready = false;
    setTimeout(function () { try { chEl.scrollIntoView({ block: "nearest" }); } catch (e) {} }, 0);
    var label = function (k) { return typeof q.opts[k] === "string" ? q.opts[k] : q.opts[k][0]; };
    if (sent) {
      map = [];
      for (var k = 0; k < q.opts.length && map; k++) {
        var hit = null;
        if (typeof q.opts[k] === "string") Array.prototype.forEach.call(sent.children, function (c) { if (c.textContent.replace(/[^A-Za-z']/g, "").toLowerCase() === q.opts[k].toLowerCase()) hit = c; });
        if (hit) map[k] = hit; else map = null;
      }
    }
    var els;
    if (map) {
      q.tapMode = true;
      chEl.innerHTML = '<div class="taphint">👆 ' + (sent.getAttribute("data-hint") || 'Tap the word in the sentence <small>点上面句子里的词</small>') + '</div>';
      els = map;
      Array.prototype.forEach.call(sent.children, function (c, n) {
        var bb = c.getBBox(), r = document.createElementNS(NS, "rect");
        r.setAttribute("x", bb.x - 4); r.setAttribute("y", bb.y - 14); r.setAttribute("width", bb.width + 8); r.setAttribute("height", bb.height + 28); r.setAttribute("fill", "#fff"); r.setAttribute("fill-opacity", "0");
        c.appendChild(r); c.classList.add("tapc"); c.setAttribute("data-n", n);
        var k = map.indexOf(c); if (k >= 0) c.setAttribute("data-opt", k);
        c.addEventListener("click", function () {
          if (done || paused) return;
          var k = map.indexOf(c);
          if (k < 0) { c.classList.remove("nope"); void c.getBoundingClientRect(); c.classList.add("nope"); SFX.boing(); return; }
          pick(k);
        });
      });
    } else {
      chEl.innerHTML = q.opts.map(function (o, k) { return typeof o === "string" ? '<button data-k="' + k + '">' + o + "</button>" : '<button data-k="' + k + '"><svg class="qi" viewBox="-44 -58 88 64">' + o[1] + "</svg>" + o[0] + "</button>"; }).join("");
      els = Array.prototype.slice.call(chEl.querySelectorAll("button"));
      els.forEach(function (b, k) { b.onclick = function () { if (!done) pick(k); }; });
    }
    q.ready = true;
    function paint(k, how) {
      var e = els[k]; if (!e) return;
      if (!map) { e.className = how; if (how === "gone") e.disabled = true; return; }
      var r = e.querySelector("rect"), t = e.querySelector("text"), C = { right: ["#DDF7E8", "#2FB36B", "#1E2A4A"], wrong: ["#FFE1DB", "#E5533D", "#1E2A4A"], gone: ["#EEF1F5", "#C9D7E8", "#9AA6B8"] }[how];
      r.setAttribute("fill", C[0]); r.setAttribute("stroke", C[1]); t.setAttribute("fill", C[2]); e.setAttribute("data-st", how);
    }
    function lock(on) { if (!map) els.forEach(function (b) { if (b.className !== "gone") b.disabled = on; }); }
    function pick(k) {
      var good = q.free || k === q.ans; done = true; q.ready = false; lock(true);
      paint(k, good ? "right" : "wrong");
      var r = q.free ? q.oks[k] : good ? q.ok : q.no;
      caption(r[1], r[2]);
      var dl = (q.after && q.after(good, label(k))) || 0;
      (dl ? function (k2, f2) { wait(function () { if (my === run) say(k2, f2); }, dl); } : say)(r[0], function () {
        if (my !== run) return;
        if (good) { q.done = true; wait(function () { chEl.innerHTML = ""; if (map) Array.prototype.forEach.call(sent.children, function (c) { c.classList.remove("tapc"); }); cb(); }, 300); return; }
        // try again: the wrong word goes grey, the question comes back
        wait(function () { paint(k, "gone"); if (map) map[k] = null; caption(q.ask[1], q.ask[2]); done = false; q.ready = true; lock(false); }, 500);
      });
    }
  }
  dotsEl.addEventListener("click", function (e) { var t = e.target; if (t && t.hasAttribute && t.hasAttribute("data-s") && scene >= 0) playScene(+t.getAttribute("data-s")); });
  var wasPlaying = false;
  function setPause(on) {
    if (on === paused) return;
    var pb = $("pause");
    if (on) {
      paused = true; pauseAt = Date.now();
      timers.forEach(function (t) { clearTimeout(t.h); });
      wasPlaying = !player.paused; player.pause();
      document.body.classList.add("isPaused");
      pb.innerHTML = "▶ Play <small>继续</small>"; pb.classList.add("go");
    } else {
      pausedMs += Date.now() - pauseAt; paused = false;
      timers.forEach(arm);
      if (wasPlaying) { var q = player.play(); if (q && q.catch) q.catch(function () {}); }
      document.body.classList.remove("isPaused");
      pb.innerHTML = "⏸ Pause <small>暂停</small>"; pb.classList.remove("go");
    }
  }
  $("pause").onclick = function () { setPause(!paused); };
  nextB.onclick = function () {
    if (scene < S.length - 1) playScene(scene + 1);
    else toGames();
  };
  document.getElementById("again").onclick = function () { playScene(scene); };
  // go back one part, so a child who forgot can look again
  document.getElementById("prev").onclick = function () { if (scene > 0) playScene(scene - 1); };
  document.getElementById("skip").onclick = toGames;
  function toGames() {
    run++; if (paused) setPause(false); player.pause(); $("pause").disabled = true;
    try { var S0 = JSON.parse(localStorage.getItem("lef_skills_v1")) || {}; S0.lv = S0.lv || {}; S0.lv[LEVEL_ID] = S0.lv[LEVEL_ID] || {}; S0.lv[LEVEL_ID].seen = 1; localStorage.setItem("lef_skills_v1", JSON.stringify(S0)); } catch (e) {}
    location.href = LEVEL_ID + ".html?play=1";
  }
  try { var pe = document.getElementById("pet"), pp = window.MathPet && MathPet.get(); if (pe && pp) pe.innerHTML = MathPet.pic(pp, "happy", 48); } catch (e) {}
    // the start screen's background, drawn from each level's own games (light colours, thin lines, a few slow moving parts)
  function heroBg(t) {
    var C = { zoo: ["#E1F2E6", "#CFEBD6"], words: ["#E5EBFA", "#D3DDF5"], factory: ["#F5EBD3", "#EBDDB8"], time: ["#DFF0ED", "#C9E6E1"] }[t] || ["#E4EDF9", "#D3E0F3"];
    var g = C[0], d = C[1], s = "";
    s += '<defs><pattern id="hgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 H0 V40" fill="none" stroke="' + g + '" stroke-width="1.5"/></pattern></defs><rect width="1000" height="440" fill="url(#hgrid)"/>';
    function gear(x, y, r, cls) {
      var p = "", n = 10, i, a;
      for (i = 0; i < n; i++) { a = i * Math.PI * 2 / n; p += '<rect x="' + (x - 6) + '" y="' + (y - r - 9) + '" width="12" height="14" rx="3" fill="' + d + '" transform="rotate(' + (a * 180 / Math.PI).toFixed(1) + " " + x + " " + y + ')"/>'; }
      return '<g class="' + cls + '">' + p + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + d + '"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.45).toFixed(1) + '" fill="#fff"/></g>';
    }
    if (t === "zoo") {
      s += '<path d="M0 380 Q160 330 330 372 T660 360 T1000 350 V440 H0Z" fill="#DDF2E2"/><path d="M0 410 Q220 372 470 404 T1000 392 V440 H0Z" fill="#CFEBD6"/>';
      s += '<path d="M600 404 H1000 M620 404 V376 M680 404 V376 M740 404 V376 M800 404 V376 M860 404 V376 M920 404 V376 M980 404 V376 M600 386 H1000" stroke="#C3E3CC" stroke-width="5" stroke-linecap="round"/>';
      [[70, 70, 20], [930, 60, -30], [520, 34, 50], [40, 250, -10]].forEach(function (l) { s += '<g class="drift" transform="translate(' + l[0] + " " + l[1] + ") rotate(" + l[2] + ')"><path d="M0 -26 Q22 -6 0 26 Q-22 -6 0 -26Z" fill="#CFEBD6"/><path d="M0 -20 V20" stroke="#F1FAF3" stroke-width="3"/></g>'; });
      [[180, 300], [228, 276], [276, 300]].forEach(function (p) { s += '<g transform="translate(' + p[0] + " " + p[1] + ')" fill="#D3EDDA"><ellipse cx="0" cy="6" rx="10" ry="8"/><circle cx="-9" cy="-8" r="4"/><circle cx="0" cy="-12" r="4"/><circle cx="9" cy="-8" r="4"/></g>'; });
    } else if (t === "words") {
      var tiles = [[60, 60, "a", "#FFE1DB", "#F5B8AA"], [900, 70, "b", "#DCE9FF", "#A9C4F2"], [80, 330, "N", "#DCE9FF", "#A9C4F2"], [930, 330, "V", "#FFE1DB", "#F5B8AA"], [965, 200, "A", "#FFF1B8", "#EED57A"]];
      tiles.forEach(function (q, i) { s += '<g class="drift" style="animation-delay:' + (i * 0.5) + 's"><rect x="' + (q[0] - 26) + '" y="' + (q[1] - 26) + '" width="52" height="52" rx="12" fill="' + q[3] + '" stroke="' + q[4] + '" stroke-width="3"/><text x="' + q[0] + '" y="' + (q[1] + 11) + '" text-anchor="middle" font-size="30" font-weight="700" fill="' + q[4] + '" style="font-family:Fredoka,sans-serif">' + q[2] + "</text></g>"; });
      s += '<g fill="#fff" stroke="' + d + '" stroke-width="3"><path d="M30 380 h120 a14 14 0 0 1 14 14 v28 a14 14 0 0 1 -14 14 h-80 l-18 16 v-16 h-22 a14 14 0 0 1 -14 -14 v-28 a14 14 0 0 1 14 -14Z"/></g>';
      s += '<g fill="' + d + '"><circle cx="60" cy="409" r="5"/><circle cx="82" cy="409" r="5"/><circle cx="104" cy="409" r="5"/></g>';
    } else if (t === "factory") {
      s += '<rect x="0" y="396" width="1000" height="44" fill="#F6E7C1"/>';
      for (var i = 0; i < 1000; i += 20) s += '<rect x="' + i + '" y="396" width="3" height="' + (i % 100 === 0 ? 22 : 12) + '" fill="#E2CC94"/>';
      s += '<g fill="#fff" stroke="' + d + '" stroke-width="3"><rect x="846" y="340" width="30" height="40" rx="6"/><rect x="886" y="316" width="30" height="64" rx="6"/><rect x="926" y="284" width="30" height="96" rx="6"/></g>';
      s += gear(70, 70, 34, "spin") + gear(126, 118, 22, "spinb") + gear(940, 70, 30, "spin");
    } else if (t === "time") {
      s += '<g transform="translate(910 320)"><circle r="150" fill="none" stroke="' + d + '" stroke-width="4"/><circle r="128" fill="none" stroke="' + g + '" stroke-width="3"/>';
      for (var k = 0; k < 12; k++) s += '<rect x="-3" y="-146" width="6" height="' + (k % 3 ? 12 : 22) + '" rx="3" fill="' + d + '" transform="rotate(' + (k * 30) + ')"/>';
      s += '<g class="spin" style="transform-box:view-box;transform-origin:910px 320px;animation-duration:60s"><rect x="-4" y="-100" width="8" height="100" rx="4" fill="' + d + '"/></g><circle r="10" fill="' + d + '"/></g>';
      s += gear(80, 70, 32, "spin") + gear(134, 118, 20, "spinb");
      s += '<ellipse cx="500" cy="420" rx="520" ry="70" fill="none" stroke="' + g + '" stroke-width="4"/><circle class="drift" cx="200" cy="380" r="9" fill="' + d + '"/><circle class="drift" cx="760" cy="374" r="7" fill="' + d + '" style="animation-delay:1s"/>';
    }
    return '<div class="hbg"><svg viewBox="0 0 1000 440" preserveAspectRatio="xMidYMid slice">' + s + "</svg></div>";
  }
  function heroStars(t) {
    var P = { zoo: ["#7FCF95", "#F2B33D"], words: ["#7CA8F0", "#F5A08C"], factory: ["#F2B33D", "#E8742C"], time: ["#3CC2B0", "#F2B33D"] }[t] || ["#7CA8F0", "#F2B33D"], h = "";
    [[4, 12], [44, 6], [92, 14], [96, 60], [62, 92], [36, 82]].forEach(function (s, i) { h += '<i class="hst" style="left:' + s[0] + "%;top:" + s[1] + "%;background:" + P[i % 2] + ";animation-delay:" + (i * 0.37).toFixed(2) + 's"></i>'; });
    return h;
  }
  function lessonHero(o) {
    var cols = ["#FF6B6B", "#FFA41B", "#2FB36B", "#3D8BFF"];
    var stops = o.stops.map(function (t, i) { return '<div class="hstop" style="--c:' + cols[i % 4] + ';animation-delay:' + (0.25 + i * 0.1).toFixed(2) + 's"><b>' + (i + 1) + "</b><span>" + t + "</span></div>"; }).join("");
    return '<div class="hz th-' + (o.theme || "plain") + '">' + heroBg(o.theme) + heroStars(o.theme) + '<div class="hchar">' + o.art + '</div><div class="hright"><div class="hkick">' + o.kick + '</div><div class="htitle">' + o.title + '</div><div class="hzh">' + o.zh + '</div><div class="hroute">' + stops +
      '</div><div class="hbtns"><button class="btn hgo" id="startBtn">▶ Start <small>开始</small></button></div></div></div>';
  }
  stage.classList.add("hero"); document.body.classList.add("heroOn");
  stage.innerHTML = lessonHero({ kick: "Grade 2 Grammar · Lesson", theme: "words", title: "The Snow Globe That Remembers", zh: "不规则过去式（元音变化） · Irregular Past Tense: A New Vowel", stops: ["<em>Sit</em> and give", "<em>Hide</em> and meet", "<em>Find</em> and tell", "<em>Ride</em> and write"], art: hero20() });
  function begin9(n) { stage.classList.remove("hero"); document.body.classList.remove("heroOn"); ac(); playScene(n); }
  document.getElementById("startBtn").onclick = function () { begin9(0); };
  // a child who took a rest can go on from there
  if (savedAt() > 0 && savedAt() < S.length) { document.querySelector(".hbtns").insertAdjacentHTML("beforeend", '<button class="btn hgo hcont" id="contBtn">Go on from my rest <small>接着上次学</small></button>'); $("contBtn").onclick = function () { begin9(savedAt()); }; }
  dots();
})();
