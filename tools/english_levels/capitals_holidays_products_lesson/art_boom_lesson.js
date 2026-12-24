  /* ===================== Don't Open Me Yet!, the lesson: the box talks, home movies, shadow play, ads, the food film, the quiz (box, Boom and places come from hb/boom.js) ===================== */
  function speakerEl(key) { var s = SPK[key]; return s === "b" ? $("boo") || $("bxx") : s === "v" ? $("hst") : $({ t: "prof", a: "gma" }[s] || "none") || (s === "m" ? $("mos") || $("mo") : null); }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(shop31() + gAt(330, 312, 1.25, box31({ lit: 1, open: 1, face: "none", hand: 1, sign: "Not yet!" })) + gAt(92, 324, 1.25, np23(mo(0, 0, 1))) + gAt(538, 324, 0.72, np23(prof(0, 0, 1)))) + "</svg>"; }
  function bxP(x, y, s, o) { return '<g id="bxx">' + gAt(x, y, s, '<g class="tk30">' + box31(o) + "</g>") + "</g>"; }
  function booP(x, y, s, o) { return '<g id="boo">' + gAt(x, y, s, '<g class="tk30">' + boom31(o) + "</g>") + "</g>"; }
  function sti30(h) { return '<g class="still29">' + h + "</g>"; }
  /* ---------- sounds ---------- */
  SFX.crk31 = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(), i; o.type = "sawtooth"; o.frequency.setValueAtTime(90, t); for (i = 1; i < 9; i++) o.frequency.linearRampToValueAtTime(90 + (i % 2 ? 70 : 20) + i * 12, t + i * 0.15); o.connect(g); g.connect(c.destination); env(c, g, t, 0.1, 0.05, 1.3); o.start(t); o.stop(t + 1.5); [[110, 0.2], [104, 1.2], [98, 2.2]].forEach(function (n) { bz(n[0], n[1], 0.9, "triangle", 0.2); }); };
  SFX.knk31 = function () { [0, 0.2, 0.4].forEach(function (d) { bz(170, d, 0.09, "triangle", 0.5); bz(95, d, 0.1, "sine", 0.5); }); };
  SFX.prj31 = function () { for (var i = 0; i < 16; i++) bz(i % 2 ? 420 : 340, i * 0.085, 0.025, "square", 0.05); [[523, 0.1], [494, 0.45], [440, 0.8], [392, 1.15]].forEach(function (n) { bz(n[0], n[1], 0.3, "triangle", 0.12); }); };
  SFX.gng31 = function () { [[98, 0.4], [147, 0.25], [233, 0.12], [311, 0.07]].forEach(function (n) { bz(n[0], 0, 2.2, "sine", n[1]); }); [[784, 0.7], [880, 1], [1047, 1.3], [880, 1.7], [784, 2]].forEach(function (n) { bz(n[0], n[1], 0.32, "sine", 0.12); }); };
  SFX.jgl31 = function (k) { ([[523, 659, 784, 1047, 784, 1047], [587, 784, 698, 587, 784, 988], [659, 659, 988, 880, 988, 1319]][k || 0]).forEach(function (f, i) { bz(f, i * 0.13, 0.12, "square", 0.06); bz(f / 2, i * 0.13, 0.12, "triangle", 0.16); }); };
  SFX.zap31 = function () { bz(1900, 0, 0.03, "square", 0.08); var c = ac(); if (!c) return; var n = noise(c, 0.25), g = c.createGain(); n.connect(g); g.connect(c.destination); env(c, g, c.currentTime, 0.005, 0.12, 0.22); n.start(); };
  SFX.slo31 = function () { [[262, 0], [330, 0.7], [392, 1.4], [494, 2.1]].forEach(function (n) { bz(n[0], n[1], 1.6, "sine", 0.12); bz(n[0] / 2, n[1], 1.8, "triangle", 0.1); }); };
  SFX.qz31 = function () { [[392, 0], [494, 0.14], [587, 0.28], [784, 0.42], [587, 0.62], [784, 0.76]].forEach(function (n) { bz(n[0], n[1], 0.16, "sawtooth", 0.06); bz(n[0] / 2, n[1], 0.16, "square", 0.04); }); later(function () { SFX.cheer(); }, 900); };
  SFX.bzr31 = function () { bz(150, 0, 0.35, "sawtooth", 0.14); bz(156, 0, 0.35, "square", 0.08); };
  SFX.drm31 = function (n) { for (var i = 0; i < (n || 1); i++) later(function () { SFX.drum(); }, i * 330); };
  SFX.lny31 = function () { [0, 0.24, 0.48, 0.6, 0.72, 0.96, 1.2, 1.44, 1.56, 1.68].forEach(function (d) { later(function () { SFX.drum(); }, d * 1000); bz(1870, d, 0.08, "square", 0.03); bz(2630, d, 0.1, "square", 0.02); }); };
  /* ---------- 0. the note, the guess ---------- */
  function rbt31() { return '<path d="M0 -112 V-126"' + s19(K19, 4) + '/><circle cy="-130" r="7" fill="#FFD84D"' + s19(K19, 3) + "/>" + R30(-30, -112, 60, 46, 9, "#F2688A", "#8E1F4B", 4) + '<circle cx="-13" cy="-92" r="8" fill="#fff"' + s19(K19, 3) + '/><circle cx="13" cy="-92" r="8" fill="#fff"' + s19(K19, 3) + '/><circle cx="-12" cy="-92" r="3" fill="#1E2A4A"/><circle cx="14" cy="-92" r="3" fill="#1E2A4A"/><path d="M-12 -76 H12"' + s19(K19, 4) + "/>" + R30(-58, -58, 20, 40, 8, "#8FA4C4", K19, 4) + R30(38, -58, 20, 40, 8, "#8FA4C4", K19, 4) + R30(-36, -62, 72, 48, 8, "#F2688A", "#8E1F4B", 4) + '<circle cx="-14" cy="-38" r="6" fill="#FFD84D"/><circle cx="6" cy="-38" r="6" fill="#4FBF7F"/>' + R30(-26, -14, 20, 14, 4, "#4A5578", K19, 3) + R30(6, -14, 20, 14, 4, "#4A5578", K19, 3); }
  function gues31(i, on) { return '<g transform="translate(' + [108, 300, 492][i] + ' 176)">' + R30(-88, -86, 176, 172, 17, on ? "#FFE98A" : "#fff", on ? "#E5533D" : K19, on ? 7 : 5) + (i === 0 ? gAt(0, 62, 1.25, cake30()) : i === 1 ? gAt(0, 72, 1.05, rbt31()) : gAt(0, 70, 1.25, kill19(pup20({ c: "W", arm: "", face: "" })))) + "</g>"; }
  function BACK31() {
    var f = function () { var g = gget19(), k = g === null || g > 2 ? "j3" : "j" + g; st28({ w: ny31({}), its: g === null || g > 2 ? "" : gAt(210 - [108, 300, 492][g], -46, 1, gues31(g, 1)), cast: booP(g === null || g > 2 ? 300 : 400, 318, g === null || g > 2 ? 1.3 : 1.15, { arm: "wave" }) + moP28(70, 322, 0.85) + boP28(530, 322, 0.64) }); SFX.chime(); H9(k, 600); };
    var s = XL13.j3.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null || g > 2 ? "j3" : "j" + g].concat([f]); }; return s;
  }
  /* ---------- 1. the home movies ---------- */
  function hatw31() { return '<path d="M-34 0 Q0 -10 34 0 Q0 12 -34 0Z M-20 -4 L4 -46 L20 -4Z" fill="#6E40C4"' + s19("#2B1A5C", 4) + '/><path d="M-19 -8 Q0 -14 19 -8"' + s19("#FFB020", 6) + ' fill="none"/>'; }
  function ghst31() { return '<path d="M-17 -10 V0 M17 -10 V0"' + s19(K19, 11) + '/><path d="M-38 -8 Q-40 -98 0 -100 Q40 -98 38 -8 L25 -17 L12 -7 L0 -17 L-12 -7 L-25 -17Z" fill="#fff"' + s19("#5B6B86", 4) + '/><ellipse cx="-13" cy="-68" rx="7" ry="9" fill="#1E2A4A"/><ellipse cx="13" cy="-68" rx="7" ry="9" fill="#1E2A4A"/><path d="M-8 -48 Q0 -40 8 -48" fill="none"' + s19(K19, 4) + "/>"; }
  function k31(w, a, f) { return who22(w)(a || "", f || ""); }
  function hal31() { return hallow31() + gAt(250, 314, 1.2, '<g class="nod31">' + k31("Mia", "", "") + gAt(0, -88, 1, hatw31()) + "</g>") + gAt(352, 314, 1.15, '<g class="nod31" style="animation-delay:-.4s">' + ghst31() + "</g>"); }
  // a green park on a sunny day
  function mead31() { return sky30("#CDEEFF", "#BDE6FF") + '<circle cx="506" cy="60" r="30" fill="#FFD84D"' + s19("#D9861A", 4) + '/><path d="M0 206 Q150 176 300 202 T600 194 V330 H0Z" fill="#8FD07C"' + s19("#2F7A3A", 4) + "/>" + [[70, 232], [556, 228]].map(function (q) { return gAt(q[0], q[1], 1, '<path d="M0 0 V-46"' + s19("#6E3A0C", 13) + '/><circle cy="-74" r="38" fill="#5CB868"' + s19("#1F6B3A", 4) + "/>"); }).join("") + '<path d="M150 260 q6 -14 12 0 M452 300 q6 -14 12 0 M300 316 q6 -14 12 0"' + s19("#2F7A3A", 4) + ' fill="none"/>'; }
  // the family sits behind the table; a piece of turkey goes from the plate to every mouth
  function than31() {
    var h = thanks31(), a = h.indexOf('y="236"'), i = h.indexOf('<path', a), e = h.indexOf('<rect', a); i = Math.min(i < 0 ? 1e9 : i, e < 0 ? 1e9 : e);
    var P = [[84, 1.15, gma30({}), 0], [396, 1.15, k31("Mia"), 0.5], [500, 1.15, k31("Ben"), 1]];
    return h.slice(0, i) + P.map(function (p) { return gAt(p[0], 276, p[1], p[2]); }).join("") + h.slice(i) + P.map(function (p) { return '<ellipse cx="' + p[0] + '" cy="214" rx="24" ry="6" fill="#fff"' + s19("#5B6B86", 3) + '/><g transform="translate(' + p[0] + ' 208)"><g class="bit31" style="animation-delay:-' + p[3] + 's"><path d="M0 0 V14"' + s19("#5B6B86", 4) + '/><ellipse rx="11" ry="7" fill="#C46A2C"' + s19("#6E2E0C", 3) + "/></g></g>"; }).join("");
  }
  // they sit on the blanket: the legs are behind the food
  function sit31(x, y, h) { return '<svg x="' + (x - 72) + '" y="' + (y - 110) + '" width="144" height="110" viewBox="-60 -112 120 92">' + h + "</svg>"; }
  function labr31() { return labor31() + sit31(196, 286, k31("Ben", "up", "o")) + sit31(404, 286, '<g class="nod31">' + k31("Mia") + "</g>"); }
  // people sell the product in a shop
  function sell31() { return shop31() + moP28(440, 236, 1.05) + counter31() + [340, 540].map(function (x) { return gAt(x, 203, 0.8, pack31("cereal")); }).join(""); }
  function sun31() { return sti30(mead31() + gAt(210, 312, 1, k31("Ben")) + gAt(390, 312, 1, k31("Mia"))); }
  function film31(h) { return '<g class="jig31">' + movie31(h) + "</g>"; }
  function reel31(i, on) { return gAt([108, 300, 492][i], 178, 1, '<circle r="82" fill="' + (on ? "#FFE98A" : "#8A7F74") + '"' + s19("#2B2622", 6) + "/>" + [0, 60, 120, 180, 240, 300].map(function (a) { return '<circle cx="' + (66 * Math.cos(a / 57.3)).toFixed(1) + '" cy="' + (66 * Math.sin(a / 57.3)).toFixed(1) + '" r="8" fill="#2B2622"/>'; }).join("") + '<circle r="50" fill="#F2E6CC"' + s19("#2B2622", 5) + "/>" + (i === 0 ? gAt(0, 26, 0.95, pump31()) : i === 1 ? gAt(0, 22, 1, bask31()) : gAt(0, 24, 0.9, trk31()))); }
  function bask31() { return '<path d="M-26 -26 Q0 -66 26 -26" fill="none"' + s19("#6E3A0C", 6) + '/><path d="M-36 -28 H36 L28 6 H-28Z" fill="#D9964E"' + s19("#6E3A0C", 4) + '/><path d="M-33 -16 H33 M-30 -5 H30"' + s19("#A8662A", 3) + '/><path d="M-38 -30 H38 L26 -14 L12 -30 L0 -14 L-12 -30 L-26 -14Z" fill="#E5533D"' + s19("#8E2415", 3) + "/>"; }
  function trk31() { return '<ellipse cy="0" rx="42" ry="7" fill="#fff"' + s19("#5B6B86", 3.4) + '/><path d="M-28 -2 Q-34 -40 0 -42 Q34 -40 28 -2Z" fill="#C46A2C"' + s19("#6E2E0C", 4) + '/><path d="M-24 -10 L-42 -24 M24 -10 L42 -24"' + s19("#6E2E0C", 10) + '/><path d="M-24 -10 L-42 -24 M24 -10 L42 -24"' + s19("#E09A5C", 4) + "/>"; }
  function prj31(x) { return gAt(x || 500, 250, 1, '<path d="M-20 26 L-34 80 M20 26 L34 80"' + s19(K19, 7) + "/>" + R30(-44, -16, 84, 44, 8, "#5B6B86", K19, 4) + R30(-66, -4, 24, 20, 3, "#8FA4C4", K19, 4) + '<circle cx="-18" cy="-36" r="24" fill="#8A7F74"' + s19(K19, 4) + '/><circle cx="26" cy="-36" r="24" fill="#8A7F74"' + s19(K19, 4) + '/><circle cx="-18" cy="-36" r="7" fill="#F2E6CC"/><circle cx="26" cy="-36" r="7" fill="#F2E6CC"/>'); }
  function room31() { return R30(0, 0, 600, 330, 0, "#6B4A3A") + R30(0, 262, 600, 70, 0, "#4A3024", "#2B1A12", 5); }
  // two big buttons: only the rule
  function btn31(i, on, A, x, y, w) { var q = A[i], c = D30[q[2]] || ["", K19, "#fff"]; return gAt(x[i], y, 1, R30(-w / 2, -44, w, 88, 16, on ? "#FFE98A" : c[2], c[1], on ? 8 : 5) + tt9(q[0], 0, -4, 26, c[1], 800) + tt9(q[1], 0, 28, 20, K19, 700)); }
  var KD31 = [["the name of a holiday", "节日名称", ""], ["any day", "普通的一天", ""]];
  function hday31(i, on) { var x = [208, 462], w = [310, 160]; return gAt(x[i], 74, 1, R30(-w[i] / 2, -40, w[i], 80, 16, on ? "#FFE98A" : "#fff", K19, on ? 8 : 5) + tt9(KD31[i][0], 0, -4, 26, K19, 800) + tt9(KD31[i][1], 0, 26, 20, "#4A5878", 700)); }
  /* ---------- 2. the shadow play and the cards for the box ---------- */
  function shp31(h) { return shadow31(shad31('<g class="flk31" style="transform-origin:300px 270px">' + h + "</g>")); }
  function lshd31() { return [[150, 214, 1.2], [300, 190, 1.5], [450, 214, 1.2]].map(function (q) { return lant31(q[0], q[1], q[2]); }).join(""); }
  var WD31 = ["a sunny day", "Halloween", "Labor Day"];
  function card31b(i) { var w = wd20(WD31[i], 30) + 40; return '<g id="crd">' + gAt(150, 176, 1, '<g class="glw30">' + '<g transform="scale(.96)">' + R30(-w / 2, -34, w, 68, 10, "#FFFDF2", "#8A5A08", 5) + tt9(WD31[i], 0, 11, 30, K19, 800) + "</g></g>") + "</g>"; }
  function shopx31(o) { st28({ w: shop31(), grp: (o.nobox ? "" : bxP(o.bx || 410, 312, 1.1, o.b)) + (o.x || ""), cast: moP28(92, 324, 1.05) + (o.bolt ? boP28(556, 324, 0.6) : ""), its: o.its }); }
  function cnt31(i, on) { return gAt(i ? 440 : 160, 84, 1, R30(-124, -42, 248, 84, 16, on ? "#FFE98A" : "#fff", K19, on ? 8 : 5) + tt9(i ? "capital letters" : "small letters", 0, -4, 28, K19, 800) + tt9(i ? "大写字母" : "小写字母", 0, 27, 20, "#4A5878", 700)); }
  /* ---------- 3. the ads ---------- */
  function rays31(a, b) { var i, h = R30(0, 0, 600, 330, 0, a); for (i = 0; i < 12; i++) h += '<path transform="rotate(' + i * 30 + ' 300 165)" d="M300 165 L260 -260 H340Z" fill="' + b + '"/>'; return h; }
  var AD31 = [["#FFE14D", "#FFEE96", "cereal"], ["#8FD8FF", "#BDE9FF", "soap"], ["#FFB3CC", "#FFD0E0", "shoes"]];
  function ad31(k, t) { var q = AD31[k], P = '<g transform="translate(' + (t ? 220 : 210) + ' 298)"><g class="' + (t ? "" : "kick30") + '"><g transform="scale(' + (t ? 1.55 : 1.9) + ')">' + pack31(q[2]) + "</g></g></g>"; return tv31(rays31(q[0], q[1]) + P + (k === 0 ? gAt(420, 300, 1.5, plain31("cereal")) : k === 1 ? gAt(420, 310, 1.5, tubm31()) : gAt(430, 300, 1.35, plain31("shoes")) + (t ? "" : '<svg x="310" y="60" width="240" height="160" viewBox="0 0 240 160">' + gAt(120, 146, 1.1, '<g class="run31" style="animation-duration:2.2s">' + side21("dog", { run: 1 }) + "</g>") + "</svg>"))); }
  function tubm31() { return tub21() + '<svg x="-60" y="-110" width="120" height="90" viewBox="-60 -110 120 90">' + kill19(np23(mo(0, 0, 1))) + "</svg>" + tub21(1) + [[-44, -80, 9, 0], [44, -90, 11, 0.8], [20, -120, 8, 1.4]].map(function (b) { return '<g class="bub31" style="animation-delay:-' + b[3] + 's"><circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#E9F7FF"' + s19("#1D4F8F", 3) + "/></g>"; }).join(""); }
  function remo31() { return '<g id="rem">' + gAt(556, 252, 1, '<g class="glw30"><g transform="scale(.9)">' + R30(-26, -62, 52, 124, 13, "#2B3350", "#0F1530", 5) + '<circle cy="-40" r="11" fill="#E5533D"' + s19("#fff", 3) + "/>" + [[-10, -12], [10, -12], [-10, 10], [10, 10], [-10, 32], [10, 32]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="6.500" fill="#C9D3E0"/>'; }).join("") + "</g></g>") + '<rect x="516" y="176" width="80" height="150" fill="#fff" fill-opacity="0"/></g>'; }
  function wgrp31(i, on) { return gAt(i ? 440 : 226, 60, 1, R30(i ? -80 : -124, -38, i ? 160 : 248, 76, 14, on ? "#FFE98A" : "#fff", K19, on ? 7 : 5) + tt9(i ? "shoes" : "Star Dash", 0, 15, 43, K19, 800)); }
  /* ---------- 4. the food film ---------- */
  function crkI31() { return '<g id="crk">' + gAt(232, 300, 1, '<g class="glw30">' + gAt(0, 20, 1.5, plain31("crackers")) + "</g>") + '<rect x="172" y="232" width="122" height="96" fill="#fff" fill-opacity="0"/></g>'; }
  /* ---------- 5. the quiz: a screen in the middle shows the sentence ---------- */
  function scr31(h) { return R30(182, 90, 236, 136, 12, "#1E2A4A", K19, 5) + '<svg x="190" y="98" width="220" height="120" viewBox="0 0 600 330" preserveAspectRatio="xMidYMid slice">' + h + "</svg>"; }
  function qzz31(h, t) { return quiz31() + gAt(120, 210, 0.8, kill19(np23(mo(0, 0, 1)))) + gAt(480, 210, 0.52, kill19(np23(prof(0, 0, 1)))) + (h ? scr31(h) : ""); }
  function play31() { return mead31() + gAt(180, 312, 1.3, k31("Ben", "up", "o")) + gAt(420, 312, 1.3, k31("Mia", "up", "o")) + '<g transform="translate(300 250)"><g class="bal31"><circle r="20" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M-19 0 Q0 -12 19 0"' + s19("#fff", 5) + ' fill="none"/></g></g>'; }
  function wash31(p) { return R30(0, 0, 600, 330, 0, "#D9F1FF") + '<path d="M0 60 H600 M0 120 H600 M0 180 H600 M75 0 V240 M175 0 V240 M275 0 V240 M375 0 V240 M475 0 V240"' + s19("#B5DDF2", 4) + "/>" + R30(0, 240, 600, 90, 0, "#8FC7E0", "#1D4F8F", 5) + gAt(220, 312, 2.3, tubm31()) + (p ? gAt(456, 312, 2, pack31("soap", { t: 0 })) : gAt(456, 312, 2, plain31("soap"))); }
  function bzz31(i, on) { var x = i ? 480 : 120; return gAt(x, 252, 1, R30(-82, -44, 164, 90, 14, i ? "#E1F0FF" : "#FFE5DE", i ? "#1D4F8F" : "#A32A18", on ? 9 : 6) + tt9(i ? "small letter" : "capital letter", 0, -2, 24, i ? "#1D4F8F" : "#A32A18", 800) + tt9(i ? "小写字母" : "大写字母", 0, 27, 20, K19, 700)); }
  // hit the right buzzer: the letter lands in the box, a wrong one bounces off before it lands
  function BZ31(key, P, g, L, ans, K, h, en, zh, ok, okzh, no, lab) {
    var W = P.map(function (p, i) { return i === g ? [p[0], "gap"] : p; }), F = P.map(function (p, i) { return [p[0], K[i] || ""]; });
    return PIC29(key, 2, ans, bzz31, function () { st28({ w: qzz31(h) }); ln30(W); }, en, zh, ok, okzh, ans ? [no, null] : [null, no], { hint: "Hit the right buzzer <small>按对的抢答器</small>",
      good: function (i) { SFX.drm31(1); $("p" + i).firstChild.innerHTML = bzz31(i, 1); ln30(F); sparkle(LN.at[g], LN.y, true); return 500; },
      bad: function (i) { SFX.bzr31(); $("p" + i).firstChild.innerHTML = bzz31(i, 1); cls("pgw", "shk21"); add('<g id="flt">' + gAt(LN.at[g], LN.y, 0.62, '<g class="fal31">' + tile30(L[i]) + "</g>") + "</g>"); later(function () { cls("pgw", "shk21", false); rm("flt"); }, 1150); return 1200; },
      back: function (i) { $("p" + i).firstChild.innerHTML = bzz31(i); }, onOk: function () { SFX.clap(); lab(); H9(key + "ok", 700); } });
  }
  /* ---------- 6. the New Year street ---------- */
  var HO31 = ["Halloween", "Earth Day", "Chinese New Year"];
  function hol31(i, on) { var w = [156, 150, 252], x = [90, 251, 460]; return gAt(x[i], 48, 1, R30(-w[i] / 2, -34, w[i], 68, 14, on ? "#FFE98A" : "#fff", K19, on ? 7 : 5) + tt9(HO31[i], 0, 10, 26, K19, 800)); }
  function str31(o) { st28({ w: ny31({ off: o.off }), grp: (o.b ? bxP(o.x || 410, 312, 1.02, o.b) : "") + (o.g || ""), cast: moP28(66, 324, 0.95) + (o.nb ? "" : boP28(196, 324, 0.6)), its: o.its }); }
  function drmI31(id) { return '<g id="' + (id || "drm") + '">' + gAt(150, 316, 1.25, drum31({}) + gAt(-14, -80, 1, stick31())) + "</g>"; }
  function drumTask31(q, cb) {
    var U = base21(q), e = $("drm"), n = 0, N = q.items.length; U.T.kind = "all"; U.T.items = q.items; U.T.need = q.items.map(function (x, i) { return i; }); e.classList.add("grabT");
    e.addEventListener("pointerdown", function (ev) { if (!U.ok() || n >= N) return; ev.preventDefault(); U.stop(); n++; SFX.drum(); setG("lio", ""); setG("lio", '<g class="jmp31">' + booms31({ jump: 1, face: "o" }) + "</g>"); sparkle(150, 210); if (n === N) { U.lock(); later(function () { U.yes(cb); }, 800); } });
  }
  function act9Task(q, cb) { var a = q.act9; return a === "drum" ? drumTask31(q, cb) : a === "every" ? everyTask26(q, cb) : a === "caps" ? capTask30(q, cb) : a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
