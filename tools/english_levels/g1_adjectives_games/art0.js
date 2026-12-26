  /* ===================== What Will Dino Do?, the art of the four games (shared art: ik/tmw.js) ===================== */
  // pieces of the level before that are used again
  function chs50(u, h) { return (u ? '<path d="M-82 -76 L-70 -138 H70 L82 -76Z" fill="#A8603C"' + s19("#3A2010", 6) + '/><path d="M-72 -82 L-62 -128 H62 L72 -82Z" fill="#5A2A0A"/>' + (h || "") : "") + R30(-82, -76, 164, 76, 6, "#8A4B2E", "#3A2010", 6) + '<path d="M-52 -72 V-4 M52 -72 V-4"' + s19("#FFD84D", 9) + "/>" + (u ? '<ellipse cy="-76" rx="76" ry="11" fill="#2A1408"' + s19("#3A2010", 5) + "/>" : R30(-88, -104, 176, 34, 14, "#A8603C", "#3A2010", 6) + R30(-14, -84, 28, 28, 5, "#FFD84D", "#8A5A08", 4)); }
  function zz50(x, y) { return '<g class="bobp34">' + tt9("z", x, y, 30, "#FFE98A", 800) + tt9("Z", x + 22, y - 22, 40, "#FFE98A", 800) + "</g>"; }
  function arm51(w, p, h, o) { o = Object.assign({}, o || {}); var c = o.c == null ? "brs51" : o.c, q = {}; q[o.left ? "L" : "R"] = p; var b = Object.assign({ bare: 1 }, q, { face: o.face, cook: o.cook }); return per48(w, b) + '<g class="' + c + '">' + hnd48(w, q) + gAt(p[0], p[1], 1, h) + "</g>"; }
  function brt51(h, r) { return '<g transform="rotate(' + (r == null ? 58 : r) + ')">' + h + "</g>"; }
  function spk51(P) { return P.map(function (p, i) { return star31(p[0], p[1], p[2] || 10, "#FFE98A", "#C98A1C"); }).join(""); }
  function bub51(L) { return L.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#E6F6FF"' + s19("#5FB4DE", 3) + "/>"; }).join(""); }
  function splt51(P) { return P.map(function (q) { return gAt(q[0], q[1], q[3] || 1, '<path d="M-26 0 Q-30 -9 -14 -8 Q-8 -16 2 -8 Q18 -14 18 -4 Q34 -2 20 5 Q8 12 -4 6 Q-20 11 -26 0Z" fill="' + q[2] + '"' + s19("#5B2A8C", 2.6) + "/>"); }).join(""); }
  function drp51(P) { return P.map(function (q) { return '<path d="M' + q[0] + " " + (q[1] - 10) + ' q12 16 0 22 q-12 -6 0 -22Z" fill="#6CC3F5"' + s19("#1D5FA0", 3) + "/>"; }).join(""); }
  function crk51(x, y) { return gAt(x, y, 1, '<ellipse cx="0" cy="-9" rx="17" ry="8" fill="#5CA83A"' + s19("#24471A", 3.4) + '/><circle cx="17" cy="-14" r="7" fill="#5CA83A"' + s19("#24471A", 3.4) + '/><circle cx="19" cy="-16" r="2.200" fill="#1E2A4A"/><path d="M21 -20 q10 -10 18 -6 M-8 -10 L-16 -26 L-22 0 M4 -4 L8 2 M-2 -3 L-4 3" fill="none"' + s19("#24471A", 3) + "/>"); }
  function nte50(x, y, c, d) { return '<g class="hwv41" style="animation-delay:-' + (d || 0) + 's">' + gAt(x, y, 0.72, '<ellipse cx="-6" cy="0" rx="10" ry="8" fill="' + c + '"' + s19("#1E2A4A", 3) + '/><path d="M3 -1 V-34 h14" fill="none"' + s19("#1E2A4A", 5) + "/>") + "</g>"; }
  function pan51(h) { return R30(-46, -26, 92, 26, 5, "#5B6B86", "#1E2A4A", 5) + (h || "") + '<path d="M-38 -68 H38 V-36 Q36 -28 26 -28 H-26 Q-36 -28 -38 -36Z" fill="#E5533D"' + s19("#7A1D10", 5) + '/><path d="M-46 -68 H46"' + s19("#7A1D10", 9) + "/>"; }
  function pan52() { return '<path d="M-46 -56 H46 V-10 Q44 0 32 0 H-32 Q-44 0 -46 -10Z" fill="#E5533D"' + s19("#7A1D10", 5) + '/><ellipse cy="-56" rx="50" ry="11" fill="#5A1D10"' + s19("#7A1D10", 5) + '/><path d="M-30 -52 q4 22 12 20 q8 -2 6 -18 M10 -50 q4 16 12 12 q6 -4 4 -14" fill="#FFB84D"' + s19("#8A5A08", 3) + "/>"; }
  SFX.cam51 = function () { var c = ac(); if (c) [0, 0.09].forEach(function (d) { hit4(c, c.destination, c.currentTime + d, "highpass", 2600, 0.05, 0.4); }); };
  SFX.bel51 = function () { [0, 0.7, 1.4].forEach(function (d) { bz(392, d, 0.6, "sine", 0.24); bz(784, d, 0.4, "sine", 0.1); bz(1175, d, 0.25, "sine", 0.05); }); };
  SFX.spr51 = function () { [150, 210, 320, 480, 700, 980].forEach(function (f, i) { bz(f, i * 0.05, 0.09, "sawtooth", 0.08); }); };
  SFX.knk50 = function () { [0, 0.22, 0.44].forEach(function (d) { bz(150, d, 0.08, "triangle", 0.35); bz(420, d, 0.03, "square", 0.1); }); };
  SFX.stp50 = function () { [0, 0.36, 0.72, 1.08].forEach(function (d, i) { bz(i % 2 ? 120 : 140, d, 0.08, "triangle", 0.3); }); };
  SFX.chu50 = function () { var c = ac(), i; if (c) for (i = 0; i < 6; i++) hit4(c, c.destination, c.currentTime + i * 0.2, "bandpass", i % 2 ? 700 : 500, 0.09, 0.3); };
  SFX.wnd50 = function () { for (var i = 0; i < 10; i++) bz(240 + (i % 2) * 40, i * 0.08, 0.06, "square", 0.05); };
  // a photo, w wide, the middle at (0, 0); inn: a whole stage, 600 x 330
  function pho54(id, inn, w) { var h = w * 0.55, b = w * 0.05; return R30(-w / 2 - b, -h / 2 - b, w + 2 * b, h + 2 * b, 4, "#fff", "#33425E", Math.max(2.4, w * 0.024)) + '<svg x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" viewBox="0 0 600 330">' + inn + "</svg>"; }
  function stl54(h) { return h.replace(/ class="(?!old51)[^"]*"/g, ""); }
