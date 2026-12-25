  /* ===================== The Town with No Signs, the lesson: places and tasks (people, animals, places and things come from ia/town.js) ===================== */
  function speakerEl(key) { var s = SPK[key]; return $({ k: "kmx", t: "prof", q: "owl38", m: "mos" }[s] || "none") || (s === "m" ? $("mo") : null); }
  function N39(w, g) { return '<b class="n39 n39' + (g || G39[w]) + '">' + w + "</b>"; }
  function A39(w) { return N39(w, "act"); }
  /* ---------- sounds ---------- */
  SFX.moo39 = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(150, t); o.frequency.linearRampToValueAtTime(190, t + 0.3); o.frequency.linearRampToValueAtTime(120, t + 1.2); f.type = "lowpass"; f.frequency.value = 620; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.12, 0.35, 1.1); o.start(t); o.stop(t + 1.3); };
  SFX.rib39 = function () { [0, 0.34].forEach(function (d) { for (var i = 0; i < 5; i++) bz(190 + i * 26, d + i * 0.035, 0.03, "square", 0.12); }); };
  SFX.nws39 = function () { [[523, 0], [523, 0.16], [784, 0.32], [659, 0.52], [784, 0.68], [1047, 0.9]].forEach(function (n) { bz(n[0], n[1], n[1] > 0.8 ? 0.6 : 0.13, "triangle", 0.18); bz(n[0] / 2, n[1], 0.12, "square", 0.05); }); };
  SFX.bel39 = function () { [0, 0.22].forEach(function (d) { bz(1319, d, 0.3, "sine", 0.2); bz(1976, d, 0.2, "sine", 0.08); }); };
  SFX.mgc39 = function () { [523, 659, 784, 1047, 1319, 1568].forEach(function (f, i) { bz(f, i * 0.07, 0.2, "sine", 0.14); }); };
  SFX.eng39 = function (n) { for (var i = 0; i < (n || 14); i++) bz(i % 2 ? 74 : 88, i * 0.14, 0.12, "sawtooth", 0.05); };
  function bol37(x, y, s) { return np23(prof(x, y, s)); }
  function own38(x, y, s) { return '<g id="owl38">' + gAt(x, y, s, '<g class="tk30">' + owl33({ awake: 1 }) + "</g>") + "</g>"; }
  function mos37(x, y, s) { return '<g id="mos">' + gAt(x, y, s, moR({})) + "</g>"; }
  function sil39(h) { return h.replace(/(fill|stroke)="#[0-9A-Fa-f]{3,6}"/g, '$1="#141A2E"'); }
  /* ---------- 0. the news ---------- */
  function row39(S) { return ["school", "farm", "shop"].map(function (k, i) { return gAt(104 + i * 196, 250, 0.94, '<g id="pl' + i + '">' + plc39(k, { sign: S[i] }) + "</g>"); }).join(""); }
  function studio39(scr) { return R30(0, 0, 600, 330, 0, "#24386E") + '<path d="M0 60 H600 M0 130 H600 M0 200 H600"' + s19("#2F478A", 5) + "/>" + R30(192, 18, 392, 220, 10, "#10182F", "#FFD84D", 7) + '<svg x="200" y="26" width="376" height="204" viewBox="0 0 600 326" preserveAspectRatio="xMidYMid slice">' + scr + "</svg>"; }
  function desk39() { return '<path d="M-10 270 H610 V340 H-10Z" fill="#E5486A"' + s19("#8A1836", 6) + "/>" + R30(24, 282, 552, 40, 9, "#fff", "#8A1836", 4) + tt9("TOWN NEWS", 300, 313, 32, "#8A1836", 800); }
  function news39(scr, o) { o = o || {}; sc33({ w: studio39(scr), cast: kim33(98, 286, 1.42, o.a || "", o.f || "") + desk39(), ui: o.ui, its: o.its }); }
  function bask39(o) { return '<path d="M-26 -30 H26 L20 0 H-20Z" fill="#E8C07A"' + s19("#8A5A08", 4) + '/><path d="M-24 -30 Q-22 -48 -8 -40 Q0 -56 12 -42 Q26 -46 25 -30Z" fill="#fff"' + s19("#5B6B86", 3.6) + '/><path d="M-6 -42 L-2 -54 L8 -52 L6 -40Z" fill="#E5486A"' + s19("#8A1836", 3) + "/>"; }
  function wash39(x) { return gAt(x, 318, 1.05, person17("Dad", {}) + gAt(0, -14, 1, bask39())); }
  var GS39 = null;
  function wind39() { return '<path d="M-54 -58 H18 Q44 -58 44 -78 Q44 -94 28 -94 Q16 -94 16 -82 M-60 -34 H34 M-50 -10 H8 Q28 -10 28 6 Q28 18 14 18 Q6 18 6 10" fill="none"' + s19("#2F7FE0", 10) + "/>"; }
  function sus39(i, on) { return R30(-78, -104, 156, 186, 14, on ? "#FFE98A" : "#fff", on ? "#E08A00" : "#5B6B86", 5) + (i === 0 ? gAt(4, 12, 1, wind39()) : i === 1 ? gAt(0, 38, 1.15, pic39("cat")) : tt9("?", 0, 26, 120, "#7A3FD0", 800)) + tt9(["the wind", "the cat", "somebody else"][i], 0, 69, i > 1 ? 21 : 25, K19, 800); }
  /* ---------- 1. the park: the action signs are still there ---------- */
  function post39(t, x, y, s) { return gAt(x, y, s || 1, '<path d="M0 0 V-70"' + s19("#5A3410", 11) + "/>" + gAt(0, -92, 1, sgn39(t, { fs: 34, hang: false, c: K39.act[2], k: K39.act[1], tc: K39.act[1] }))); }
  function prk39(o) { o = o || {}; sc33({ w: lwn39() + gAt(300, 246, 0.72, plc39("park")), act: post39("jump", 130, 262) + post39("run", 470, 262), grp: '<g id="kd">' + (o.kd || "") + "</g>", cast: o.cast === undefined ? bol37(300, 326, 0.68) : o.cast, ui: o.ui, its: o.its }); }
  function jum39(x, y) { return gAt(x, y || 322, 1.02, '<g class="jmp39">' + person17("Ben", { arm: "up" }) + "</g>"); }
  function rnn39(y) { return '<g class="rn39">' + gAt(0, y || 322, 1.02, side21("Mia", { run: 1 })) + "</g>"; }
  function noun39(n) { var L = ["person", "place", "animal", "thing"]; return R30(170, 8, 260, 78, 18, "#FFD84D", "#8A5A08", 6) + tt9("noun", 300, 65, 56, K19, 800) + L.slice(0, n).map(function (g, i) { return gAt(170 + (i % 2) * 260, 126 + (i > 1 ? 72 : 0), 1.16, '<g class="' + (i === n - 1 ? "pop28" : "") + '">' + tag39(g, { on: 1, w: 176 }) + "</g>"); }).join(""); }
  /* ---------- 2. the dressing room ---------- */
  function room39() { var h = R30(0, 0, 600, 330, 0, "#FFD9E6") + '<path d="M0 60 H600 M0 120 H600 M0 180 H600"' + s19("#F7C2D4", 6) + '/><rect y="276" width="600" height="54" fill="#C98F55"/><path d="M0 276 H600"' + s19("#7A4A1E", 6) + "/>", i; for (i = 0; i < 9; i++) h += '<circle cx="' + (40 + i * 65) + '" cy="16" r="10" fill="' + (i % 2 ? "#FFF3B0" : "#FFD84D") + '"' + s19("#8A5A08", 3) + "/>"; return h; }
  function boo39(x, w, h, u, col) { // a booth: h stands inside, u = 0 closed .. 1 open
    var a = (w / 2) * (1 - 0.82 * u); return '<g transform="translate(' + x + ' 0)">' + R30(-w / 2 - 8, 44, w + 16, 240, 6, "#6B3A5E", "#3D1B35", 6) + R30(-w / 2, 58, w, 222, 0, "#FFF3DD") + (h || "") + [-1, 1].map(function (d) { var x0 = d < 0 ? -w / 2 : w / 2 - a, i, f = ""; for (i = 1; i < 4; i++) f += "M" + (x0 + a * i / 4) + " 62 V276 "; return R30(x0, 58, a, 222, 4, col || "#E5486A", "#8A1836", 4) + '<path d="' + f + '"' + s19("#8A1836", 3) + "/>"; }).join("") + '<path d="M' + (-w / 2 - 14) + " 56 H" + (w / 2 + 14) + '"' + s19("#8A5A08", 9) + "/></g>"; }
  function dres39(w, u, o) { o = o || {}; return boo39(330, 200, gAt(0, 276, 1.42, pic39(w, o.p)), u); }
  function open39(w, ms, p) { SFX.whoosh(); tw33(ms || 800, function (u) { setG("grp", dres39(w, es33(u), { p: p })); }); }
  function bad39(w, x, y, on) { return gAt(x, y, 1, '<g class="' + (on ? "pop28" : "") + '">' + wcd39(w, { fs: 40, g: G39[w] }) + "</g>"); }
  // two words, one names what the picture shows. o: scene function, g: the group
  function WRD39(key, W, ans, ini, en, zh, ok, okzh, no, o) {
    var at = o.at || [[494, 120], [494, 210]];
    return PIC29(key, 2, ans, function (i) { return gAt(at[i][0], at[i][1], 1, wcd39(W[i], { fs: 42, w: 170 })); }, function () { ini(0); W.forEach(function (w, i) { at33(key, w, function () { var e = $("p" + i); if (e) { e.firstChild.classList.add("bp39"); later(function () { if (e.firstChild) e.firstChild.classList.remove("bp39"); }, 700); } }, 1, -60); }); }, en, zh, ok, okzh, W.map(function (w, i) { return i === ans ? null : no; }), Object.assign({ hint: "Tap the noun <small>点一点名词</small>", bad: function (i) { SFX.boing(); return shkc23("p" + i); }, good: function () { return 300; }, onOk: function () { setG("its", ""); ini(1); SFX.chime(); H9(key + "ok", 800); } }, o));
  }
  function bkr39(ok) { sc33({ w: room39(), grp: boo39(284, 200, gAt(0, 276, 1.36, ppl39("baker", ok ? { arm: "up" } : {})), 1), cast: kim33(56, 322, 0.86), ui: ok ? bad39("baker", 494, 150, 1) : "" }); }
  /* ---------- 3. the bus ---------- */
  function bus39(k) { var c = "#8A5A08"; return R30(-150, -136, 290, 112, 18, "#FFD84D", c, 6) + '<path d="M-148 -56 H138"' + s19("#E08A00", 7) + "/>" + [-136, -76, -16].map(function (x, i) { return R30(x, -122, 52, 50, 6, "#BDE6FF", c, 4) + '<svg x="' + (x + 2) + '" y="-120" width="48" height="46" viewBox="-24 -106 48 46">' + person17(["Mia", "Ben", "Kim"][i], { arm: "" }) + "</svg>"; }).join("") + R30(48, -122, 84, 58, 8, "#BDE6FF", c, 4) + '<svg x="50" y="-120" width="80" height="54" viewBox="0 0 80 54"><g id="bdr">' + bol37(40, 88, 0.62) + "</g></svg>" + '<circle cx="142" cy="-40" r="8" fill="#fff"' + s19(c, 4) + "/>" + [-92, 82].map(function (x) { return gAt(x, -20, 1, '<g class="' + (k ? "whl39" : "") + '"><circle r="23" fill="#33323F"' + s19("#10131F", 4) + '/><circle r="10" fill="#C9D2E0"/><path d="M-9 0 H9 M0 -9 V9"' + s19("#5B6B86", 3) + "/></g>"); }).join(""); }
  // the world moves past the bus: stops at 0 = school, 1 = park
  function lin39(p, S) { return ["school", "park", "shop"].map(function (k, i) { return gAt(424 + i * 620 - p, 250, 1.16, plc39(k, { sign: S && S[i] || "" })); }).join("") + [120, 740, 1360].map(function (x, i) { return tre39(x - p, 250, 0.9); }).join(""); }
  function drv39(p, S, go) { return '<g id="lin">' + lin39(p, S) + "</g>" + gAt(168, 322, 1, '<g class="' + (go ? "bmp39" : "") + '">' + bus39(go) + "</g>"); }
  function stop39(i, S, go) { sc33({ w: twn39(), grp: drv39(i * 620, S, go) }); }
  function ride39(a, b, S, ms) { sc33({ w: twn39(), grp: drv39(a * 620, S, 1) }); SFX.eng39(Math.round(ms / 140)); tw33(ms, function (u) { setG("lin", lin39((a + (b - a) * es33(u)) * 620, S)); }, function () { setG("grp", drv39(b * 620, S)); SFX.bel39(); }); }
  /* ---------- 4. the night farm ---------- */
  function lan39(on) { return '<path d="M-12 -52 Q0 -72 12 -52" fill="none"' + s19("#10131F", 5) + "/>" + R30(-16, -52, 32, 44, 6, on ? "#FFE27A" : "#5B6B86", "#10131F", 5) + R30(-20, -10, 40, 10, 3, "#8A5A2E", "#10131F", 4) + (on ? '<path d="M0 -16 q-10 -12 0 -26 q10 14 0 26Z" fill="#F08A24"/>' : ""); }
  function ngt39(o) { o = o || {}; sc33({ w: lwn39({ night: 1 }) + gAt(500, 250, 0.98, plc39("farm")) + '<path d="M0 258 H600 M0 284 H600"' + s19("#6B4A2A", 9) + "/>" + [40, 150, 260, 370, 480, 590].map(function (x) { return '<path d="M' + x + ' 236 V300"' + s19("#8A5A2E", 13) + "/>"; }).join(""), cast: own38(74, 252, 0.86), grp: o.grp, act: o.act, ui: o.ui, its: o.its }); }
  function drk39(w, on, x, y, s) { return (on ? '<circle cx="' + x + '" cy="' + (y - 54 * s) + '" r="' + 82 * s + '" fill="#FFF0B8"' + s19("#F0C040", 5) + "/>" : "") + gAt(x, y, s, on ? pic39(w, { arm: "up" }) : sil39(pic39(w)) + '<circle cx="-9" cy="-82" r="5" fill="#FFF3B0"/><circle cx="9" cy="-82" r="5" fill="#FFF3B0"/>'); }
  function lit39(w, on) { setG("grp", drk39(w, on, 290, 318, 1.42) + gAt(408, 322, 1.2, lan39(on))); }
  /* ---------- 5. the magic show ---------- */
  function mag39() { var h = R30(0, 0, 600, 330, 0, "#3A1F6B"), i; for (i = 0; i < 7; i++) h += '<path d="M' + (60 + i * 82) + ' 70 l5 11 l12 1 l-9 8 l3 12 l-11 -6 l-11 6 l3 -12 l-9 -8 l12 -1Z" fill="#FFD84D"/>'; h += '<rect y="268" width="600" height="62" fill="#B9763A"/><path d="M0 268 H600"' + s19("#5A3410", 6) + "/>"; for (i = 0; i < 3; i++) h += R30(-8 + i * 26, -6, 28, 300, 6, "#D9413A", "#7A1D10", 4) + R30(528 + i * 26, -6, 28, 300, 6, "#D9413A", "#7A1D10", 4); for (i = 0; i < 8; i++) h += '<path d="M' + (i * 75) + " -4 h75 v26 q-37 32 -75 0Z" + '" fill="#D9413A"' + s19("#7A1D10", 4) + "/>"; return h; }
  function top39(s) { return gAt(0, 0, s || 1, '<path d="M-44 0 H44 L52 -78 H-52Z" fill="#262B3D"' + s19("#10131F", 5) + '/><path d="M-46 -14 H46 L48 -34 H-48Z" fill="#E5486A"' + s19("#10131F", 4) + '/><ellipse cy="-78" rx="68" ry="13" fill="#3B4260"' + s19("#10131F", 5) + '/><ellipse cy="-78" rx="50" ry="8" fill="#10131F"/>'); }
  function wand39(x, y) { return gAt(x, y, 1, '<g class="wnd39"><path d="M0 0 L52 -34"' + s19("#10131F", 9) + '/><path d="M40 -26 L52 -34"' + s19("#fff", 7) + "/></g>"); }
  function show39(o) { o = o || {}; sc33({ w: mag39(), cast: mos37(128, 312, 1.2) + (o.wand === 0 ? "" : wand39(166, 220)), grp: '<g id="itm39"></g>' + (o.hat === 0 ? "" : gAt(380, 306, 1.3, top39())), ui: o.ui, its: o.its }); }
  function rise39(w, x, y, s) { SFX.mgc39(); tw33(900, function (u) { var e = es33(u); setG("itm39", gAt(x || 380, (y || 232) - 60 * e, (s || 1.7) * (0.4 + 0.6 * e), pic39(w))); }, function () { sparkle(x || 380, 120, true); }); }
  /* ---------- 6. the office ---------- */
  function off39(o) { o = o || {}; var h = R30(0, 0, 600, 330, 0, "#7A4B34"), i, j; for (j = 0; j < 7; j++) for (i = -1; i < 9; i++) h += R30(i * 76 + (j % 2) * 38, j * 40, 74, 38, 3, "#8C5A40", "#6A3E2A", 3); return h + (o.win ? R30(236, 26, 330, 200, 6, "#23305F", "#4A2C10", 10) + '<circle cx="500" cy="74" r="24" fill="#FFF3B0"/>' + '<g id="shd"></g><path d="M401 30 V222 M240 126 H562"' + s19("#4A2C10", 8) + "/>" : "") + '<rect y="280" width="600" height="50" fill="#5A3410"/><path d="M0 280 H600"' + s19("#2B1A10", 6) + "/>"; }
  var BRD39 = { person: ["teacher", "farmer", "doctor"], place: ["school", "park", "farm"], animal: ["cow", "duck", "frog"], thing: ["ball", "cup", "book"] };
  function wal39(n) { return R30(140, 10, 450, 262, 8, "#D9A86A", "#5A3410", 8) + ["person", "place", "animal", "thing"].slice(0, n).map(function (g, i) { return gAt(200 + i * 110, 46, 0.7, tag39(g, { on: 1 })) + BRD39[g].map(function (w, j) { return gAt(200 + i * 110, 103 + j * 65, 1, pho39(w, 82, 60, { max: 0.8 })); }).join(""); }).join(""); }
  function dgr39() { return '<g class="rnl39">' + gAt(0, 0, 1.5, side21("dog", { run: 1 })) + "</g>"; }
  function tls39(W, y, fs, on, g) { // the words of a sentence in a row; gives [html, xs, w]
    fs = fs || 44; var w = W.map(function (t) { return wd20(t, fs) + 26; }), tw = w.reduce(function (a, b) { return a + b; }, 0) + 6 * (W.length - 1), x = 300 - tw / 2, X = []; W.forEach(function (t, i) { X.push(x + w[i] / 2); x += w[i] + 6; }); return { X: X, w: w, one: function (i, k) { return gAt(X[i], y, 1, R30(-w[i] / 2, -fs * 0.76, w[i], fs * 1.5, 12, k ? K39[k][2] : "#fff", k ? K39[k][0] : "#5B6B86", 5) + tt9(W[i], 0, fs * 0.34, fs, k ? K39[k][1] : K19, 800)); } };
  }
  // find the noun in the sentence; the picture shows it. nos: why another word is wrong
  function FND39(key, W, ans, pic, en, zh, ok, okzh, nos, o) {
    var Z = tls39(W, 62, W.length > 4 ? 40 : 46);
    return PIC29(key, W.length, ans, function (i) { return Z.one(i); }, function () { pic(); }, en, zh, ok, okzh, nos, Object.assign({ hint: "Tap the word <small>点一点句子里的词</small>", bad: function (i) { SFX.boing(); return shkc23("p" + i); }, good: function (i) { $("p" + i).firstChild.innerHTML = Z.one(i, o.g); sparkle(Z.X[i], 62, true); return 400; }, onOk: function () { SFX.chime(); H9(key + "ok", 5200); } }, o));
  }
  /* ---------- the words we know stay on the screen: each new word flies to the others of its group ---------- */
  var KP39 = "", LS39 = { person: ["teacher", "farmer", "doctor", "baker"], place: ["school", "park", "farm"], animal: ["cow", "duck", "frog"], thing: ["ball", "cup", "book", "apple"] };
  var CL39 = { person: [84, 62, 0, 45, 26], place: [80, 34, 132, 0, 26], animal: [82, 34, 0, 45, 26], thing: [128, 62, 0, 40, 23] };
  function slt39(g, i) { var c = CL39[g]; return [c[0] + i * c[2], c[1] + i * c[3]]; }
  function kpc39(g, w) { return wcd39(w, { fs: CL39[g][4], g: g, w: g === "thing" ? 100 : 122 }); }
  function col39(g, n) { return LS39[g].slice(0, n).map(function (w, i) { var p = slt39(g, i); return gAt(p[0], p[1], 1, kpc39(g, w)); }).join(""); }
  function got39(g, i, x, y) { var w = LS39[g][i], p = slt39(g, i); add22('<g id="gt39"></g>'); SFX.whoosh(); tw33(700, function (u) { var e = es33(u); setG("gt39", gAt(x + (p[0] - x) * e, y + (p[1] - y) * e, 1.4 - 0.4 * e, kpc39(g, w))); }, function () { SFX.ding(); sparkle(p[0], p[1], true); }); }
  // at the end of a group: every picture with its word, one after the other
  function all39(key, g, bg) { var L = LS39[g], n = L.length, X = L.map(function (w, i) { return 300 + (i - (n - 1) / 2) * (n > 3 ? 144 : 190); }); sc33({ w: bg, grp: L.map(function (w, i) { return '<g id="al' + i + '"></g>'; }).join("") }); L.forEach(function (w, i) { at33(key, w, function () { setG("al" + i, gAt(X[i], 236, 1, '<g class="pop28">' + gAt(0, 0, { place: 1.5, thing: 1.7, animal: 1.5, person: 1.3 }[g], pic39(w, g === "person" ? { bare: 1 } : {})) + gAt(0, 42, 1, wcd39(w, { fs: 30, g: g, w: n > 3 ? 136 : 150 })) + "</g>")); SFX.pop(); }, 1, -100); }); }
  /* ---------- 7. the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38 tmap39" id="poster"></div>'); post39p(); }
  function post39p() {
    function im(h) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(h) + "</svg>"; }
    function row(n, g, zh, A, s) { var c = K39[g]; return '<div class="prow" id="pr_' + n + '" style="border-color:' + c[0] + ';background:#fff"><div class="pn" style="color:' + c[1] + '">' + g + '<small style="color:#1E2A4A">' + zh + "</small></div>" + im(A.map(function (w, i) { return gAt(76 + i * 140, 144, s[i], pic39(w)); }).join("")) + '<div class="pt"><span class="mn">names ' + (g === "animal" ? "an " : "a ") + g + '</span><span class="exm">' + A.map(function (w, i) { return '<b class="px35 n39' + g + '" id="e' + n + "ab"[i] + '">' + w + "</b> "; }).join("") + "</span></div></div>"; }
    var ic = '<svg viewBox="-60 -56 120 70">' + grp39("place") + "</svg>";
    $("poster").innerHTML = '<div class="zhead">' + ic + "NOUNS" + ic + "</div>" + row(1, "person", "人", ["teacher", "farmer"], [1.1, 0.96]) + row(2, "place", "地方", ["school", "park"], [1.16, 1.16]) + row(3, "animal", "动物", ["cow", "duck"], [1.12, 1.4]) + row(4, "thing", "东西", ["ball", "cup"], [1.9, 1.55]); SFX.ding();
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(twn39() + row39(["", "", ""]) + tt9("?", 300, 100, 104, "#7A3FD0", 800) + kim33(110, 328, 0.95, "", "o") + gAt(300, 328, 0.95, ppl39("baker", { face: "o" })) + gAt(480, 328, 0.92, cow39({ face: "o" }))) + "</svg>"; }
  function act9Task(q, cb) { var a = q.act9; return a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
