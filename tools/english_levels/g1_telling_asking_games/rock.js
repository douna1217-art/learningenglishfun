  /* ===================== The Rocket That Answers: shared art (level g1-19), prefix 63 ===================== */
  // tell = statement, ask = question: [frame, plate, letters]
  var PR63 = { tell: ["#2F6FD6", "#E4EEFF", "#163E86"], ask: ["#C2378A", "#FFE6F4", "#7E1257"], verb: ["#D9720B", "#FFEEDA", "#7A3C00"] };
  function pl63(t, k, o) { o = o || {}; var c = o.plain ? ["#5B6B86", "#fff", "#1E2A4A"] : PR63[k || "tell"], fs = o.fs || 34, w = o.w || Math.max(o.min || 0, wd20(t, fs) + fs * 0.9), h = o.h || fs * 1.6; return R30(-w / 2, -h / 2, w, h, Math.min(16, h * 0.28), c[1], c[0], Math.max(4, fs * 0.15)) + tt9(t, 0, fs * 0.35, fs, c[2], 800); }
  // the big end marks
  function dot63(r, c) { return '<circle r="' + (r || 14) + '" fill="' + (c || PR63.tell[0]) + '"' + s19("#fff", 5) + "/>"; }
  function qm63(k, c) { return gAt(0, 0, k || 1, '<path d="M-22 -48 Q-22 -80 4 -80 Q32 -80 32 -52 Q32 -34 12 -26 Q2 -20 2 -6" fill="none"' + s19("#fff", 24) + '/><circle cx="2" cy="18" r="15" fill="#fff"/><path d="M-22 -48 Q-22 -80 4 -80 Q32 -80 32 -52 Q32 -34 12 -26 Q2 -20 2 -6" fill="none"' + s19(c || PR63.ask[0], 14) + '/><circle cx="2" cy="18" r="9.500" fill="' + (c || PR63.ask[0]) + '"/>'); }
  // a sentence as word cards in one row, centred on (0, 0). W: words, the end mark is a card of its own ("." or "?")
  // o.hot: index of the lit word (am, is, are, can), o.hide: index that stays empty, o.gap: a wide place in front, o.fs
  function wds63(W, o) {
    o = o || {}; var fs = o.fs || 32, g = 9, ws = W.map(function (t) { return t === "." || t === "?" ? fs * 1.15 : wd20(t, fs) + fs * 0.72; }), all = ws.reduce(function (a, b) { return a + b; }, 0) + g * (W.length - 1), x = -all / 2;
    return W.map(function (t, i) { var c = i === o.hot ? PR63.verb : t === "." ? PR63.tell : t === "?" ? PR63.ask : ["#5B6B86", "#fff", "#1E2A4A"], q = x + ws[i] / 2, h = fs * 1.6, r; x += ws[i] + g; r = o.hide === i ? R30(-ws[i] / 2, -h / 2, ws[i], h, 11, "#FFF3B0", "#E08A00", 5) : R30(-ws[i] / 2, -h / 2, ws[i], h, 11, c[1], c[0], 5) + tt9(t, 0, fs * 0.35, t === "." || t === "?" ? fs * 1.2 : fs, c[2], 800) + (i === o.cap ? hat63(-ws[i] / 2 + fs * 0.62, -h / 2 + 3, 0.62) : ""); return '<g class="w63 w63_' + i + '" transform="translate(' + q.toFixed(1) + ' 0)">' + r + "</g>"; }).join("");
  }
  function wx63(W, i, fs) { fs = fs || 32; var ws = W.map(function (t) { return t === "." || t === "?" ? fs * 1.15 : wd20(t, fs) + fs * 0.72; }), all = ws.reduce(function (a, b) { return a + b; }, 0) + 9 * (W.length - 1), x = -all / 2, j; for (j = 0; j < i; j++) x += ws[j] + 9; return x + ws[i] / 2; }
  // the hat of the capital letter
  function hat63(x, y, k) { return gAt(x, y, k || 1, '<path d="M-20 0 V-30 H20 V0Z" fill="#7A3FB8"' + s19("#3A1660", 5) + '/><path d="M-20 -10 H20"' + s19("#FFD23F", 7) + '/><path d="M-34 0 H34"' + s19("#3A1660", 9) + "/>"); }
  /* ---------- places ---------- */
  function tree63(x, y, k) { return gAt(x, y, k, '<path d="M-9 0 V-60 H9 V0Z" fill="#8A5628"' + s19("#5A3410", 5) + '/><circle cx="0" cy="-104" r="52" fill="#4FAE5B"' + s19("#1F6B33", 5) + '/><path d="M-26 -112 q8 -16 24 -16 M8 -84 q16 0 22 -12" fill="none"' + s19("#2F8540", 5) + "/>"); }
  // the park; t: day, storm (after the storm, morning), night, fog
  function prk63(o) {
    o = o || {}; var t = o.t || "day", C = { day: ["#A9DDF7", "#CDEEFF", "#8CCB6B", "#7ABB57"], night: ["#1C2350", "#2B3672", "#2F6B4A", "#27583D"], fog: ["#C4CBD3", "#D3D9DF", "#A9B5AE", "#9BA8A0"], dawn: ["#FFD0A6", "#FFE4C4", "#8CCB6B", "#7ABB57"] }[t];
    return R30(0, 0, 600, 330, 0, C[0]) + '<path d="M0 120 Q150 90 300 118 T600 110 V260 H0Z" fill="' + C[1] + '"/>' + (t === "night" ? [[60, 40], [150, 78], [240, 34], [420, 60], [500, 30], [560, 84]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.4" fill="#fff"/>'; }).join("") : t === "fog" ? "" : '<circle cx="534" cy="56" r="29" fill="#FFD84D"' + s19("#E08A00", 5) + "/>") +
      '<path d="M0 214 Q160 186 330 210 T600 204 V330 H0Z" fill="' + C[2] + '"/><path d="M0 262 Q260 238 600 260 V330 H0Z" fill="' + C[3] + '"/>' + (o.notree ? "" : tree63(60, 232, 0.86) + tree63(546, 228, 0.72)) + (o.pud ? '<ellipse cx="128" cy="304" rx="58" ry="11" fill="#7CC4EE"' + s19("#3F86B8", 4) + '/><path d="M420 292 l44 -9 M452 300 l26 6"' + s19("#8A5628", 6) + "/>" : "");
  }
  // fog lies over the picture: full grey clouds, nothing see-through
  function fog63(L) { return (L || [[60, 250], [220, 286], [400, 262], [560, 292]]).map(function (p, i) { return '<g class="' + (i % 2 ? "fl63" : "fr63") + '">' + gAt(p[0], p[1], p[2] || 1, '<path d="M-110 28 q-26 -30 14 -40 q6 -34 44 -28 q26 -28 56 -4 q40 -14 50 20 q46 4 34 40 q-6 14 -30 14 H-88 q-18 0 -22 -2Z" fill="#E4E9EE"' + s19("#B4BEC8", 4) + "/>") + "</g>"; }).join(""); }
  /* ---------- the rocket: from (0, 0) at the ground up, 226 high.
     o.lamp 1 on / 2 red (no), o.n number of lit stars of o.of (12), o.door open, o.win "?" (glowing curl) | "dark" | html, o.sh (shivers), o.fly (fire), o.sleep ---------- */
  function rok63(o) {
    o = o || {}; var B = "#4A90E2", K = "#1D3F7A", st = s19(K, 5), n = o.n || 0, of = o.of == null ? 12 : o.of, i, s = "", x, y;
    s += '<path d="M-48 -44 L-82 0 L-46 -10Z M48 -44 L82 0 L46 -10Z" fill="#E5324E"' + s19("#8E1230", 5) + "/>" + (o.fly ? '<g class="fir63"><path d="M-30 -8 Q-34 40 0 78 Q34 40 30 -8Z" fill="#FF9A3D"' + s19("#A84B0A", 5) + '/><path d="M-15 -8 Q-18 20 0 44 Q18 20 15 -8Z" fill="#FFE14D"/></g>' : '<path d="M-26 -6 L-34 0 H34 L26 -6Z" fill="#33425E"' + s19("#1E2A4A", 4) + "/>");
    s += '<path d="M-44 -10 Q-66 -110 0 -200 Q66 -110 44 -10Z" fill="' + B + '"' + st + '/><path d="M-26 -164 Q-14 -184 0 -200 Q14 -184 26 -164 Q0 -154 -26 -164Z" fill="#E5324E"' + s19("#8E1230", 4) + '/><path d="M-36 -36 Q-50 -100 -20 -146" fill="none"' + s19("#8CC0F5", 7) + "/>";
    s += '<path d="M0 -200 V-212"' + s19(K, 6) + "/>" + (o.lamp ? '<g class="lmp63"><path d="M-30 -226 h-14 M30 -226 h14 M-22 -246 l-9 -9 M22 -246 l9 -9 M0 -254 v-11"' + s19(o.lamp === 2 ? "#E5324E" : "#E08A00", 6) + '/><circle cy="-224" r="15" fill="' + (o.lamp === 2 ? "#FF6B6B" : "#FFF06A") + '"' + s19(o.lamp === 2 ? "#8E1230" : "#C98A00", 5) + "/></g>" : '<circle cy="-224" r="13" fill="#D5DCE6"' + s19("#5B6B86", 5) + "/>");
    s += '<circle cy="-116" r="29" fill="' + (o.win === "dark" || !o.win ? "#22305E" : "#FFF3B0") + '"' + s19("#DCE6F2", 9) + '/><circle cy="-116" r="33.500" fill="none"' + s19(K, 3.4) + "/>" + (o.win === "?" ? gAt(-2, -104, 0.44, qm63(1, "#E08A00")) : o.win && o.win !== "dark" ? '<svg x="-27" y="-143" width="54" height="54" viewBox="-27 -27 54 54">' + o.win + "</svg>" : "") + (o.sleep ? '<path d="M-14 -116 q14 9 28 0" fill="none"' + s19("#9BB0DC", 5) + "/>" : "");
    s += o.door ? '<path d="M-17 -12 V-52 Q-17 -68 0 -68 Q17 -68 17 -52 V-12Z" fill="#22305E"' + st + '/><path d="M17 -12 V-52 Q17 -62 24 -66 L42 -54 V-4Z" fill="#8CC0F5"' + st + "/>" : '<path d="M-17 -12 V-52 Q-17 -68 0 -68 Q17 -68 17 -52 V-12Z" fill="#8CC0F5"' + st + '/><circle cx="9" cy="-36" r="4" fill="#FFD84D"' + s19("#7A4A08", 2.6) + "/>";
    if (of) for (i = 0; i < of; i++) { x = (i % 2 ? 1 : -1) * (31 + [0, 5, 7, 5, 1, -7][Math.floor(i / 2)]); y = -28 - Math.floor(i / 2) * 22; s += str63(x, y, i < n, 0.56); } if (of === 12) s += str63(0, -174, n > 12, 0.66);
    return (o.sh ? '<g class="shiver">' : "<g>") + s + "</g>";
  }
  function str63(x, y, on, k) { return gAt(x, y, k || 1, '<path d="M0 -13 L4 -4.500 L13 -3.500 L6 2.500 L8.500 12 L0 6.500 L-8.500 12 L-6 2.500 L-13 -3.500 L-4 -4.500Z" fill="' + (on ? "#FFE14D" : "#2B4F8C") + '"' + s19(on ? "#C98A00" : "#1D3F7A", 3.4) + "/>"); }
  // the big row of stars; n lit of "of", from (x, y), step d
  function row63(n, of, x, y, d, k) { var s = "", i; for (i = 0; i < of; i++) s += str63(x + i * d, y, i < n, k || 1); return s; }
  // the answer of the lamp: big card with a light
  function ans63(y) { return pop59(R30(-52, -34, 104, 68, 14, y ? "#E6FBE9" : "#FFE9EC", y ? "#1F9D57" : "#D6283C", 6) + (y ? '<path d="M-20 2 l13 14 l27 -30" fill="none"' + s19("#1F9D57", 11) + "/>" : '<path d="M-16 -16 L16 16 M16 -16 L-16 16"' + s19("#D6283C", 11) + "/>")); }
  /* ---------- Zuzu: round, violet, (0, 0) at the feet, about 92 high (tail 140).
     The tail stands up behind the back as a question mark with a lamp as the dot; tell: Zuzu is rolled up, a period.
     o.ask (the lamp glows), o.ball, o.f happy|o|sad|sleep, o.up arms up, o.point ---------- */
  function zuz63(o) {
    o = o || {}; var B = "#9B6BE0", K = "#4A2690", st = s19(K, 4.6), f = o.f || "happy", e;
    if (o.ball) return '<circle cy="-36" r="36" fill="' + B + '"' + st + '/><path d="M-24 -50 Q-14 -64 2 -64" fill="none"' + s19("#C9AEF5", 7) + '/><path d="M-20 -34 q8 7 16 0 M6 -34 q8 7 16 0" fill="none"' + s19(K, 4.4) + '/><path d="M-6 -20 q6 6 13 0" fill="none"' + s19(K, 4) + '/><circle cx="28" cy="-10" r="8" fill="#FFE14D"' + s19("#C98A00", 4) + "/>";
    e = f === "sleep" ? '<path d="M-22 -46 q8 7 16 0 M8 -46 q8 7 16 0" fill="none"' + s19(K, 4.4) + "/>" : [-14, 16].map(function (x) { return '<circle cx="' + x + '" cy="-48" r="11" fill="#fff"' + s19(K, 3) + '/><circle cx="' + (x + 2) + '" cy="' + (f === "o" ? -50 : -47) + '" r="6" fill="#1E2A4A"/><circle cx="' + (x + 4) + '" cy="-50" r="2" fill="#fff"/>'; }).join("");
    return '<g class="tz63"><path d="M-26 -22 Q-62 -14 -62 -44 Q-62 -62 -44 -70 Q-24 -80 -28 -102 Q-34 -124 -58 -120 Q-78 -116 -76 -96" fill="none"' + s19(K, 15) + '/><path d="M-26 -22 Q-62 -14 -62 -44 Q-62 -62 -44 -70 Q-24 -80 -28 -102 Q-34 -124 -58 -120 Q-78 -116 -76 -96" fill="none"' + s19(B, 7) + "/></g>" +
      '<path d="M-14 -6 V2 M14 -6 V2"' + s19(K, 14) + '/><path d="M-14 -6 V1 M14 -6 V1"' + s19(B, 6) + "/>" + (o.up ? '<path d="M-28 -44 L-50 -66 M28 -44 L50 -66"' + s19(K, 14) + '/><path d="M-28 -44 L-50 -66 M28 -44 L50 -66"' + s19(B, 6) + "/>" : o.point ? '<path d="M-30 -28 L-46 -14 M28 -34 L58 -44"' + s19(K, 14) + '/><path d="M-30 -28 L-46 -14 M28 -34 L58 -44"' + s19(B, 6) + "/>" : '<path d="M-30 -28 L-46 -14 M30 -28 L46 -14"' + s19(K, 14) + '/><path d="M-30 -28 L-46 -14 M30 -28 L46 -14"' + s19(B, 6) + "/>") +
      '<circle cy="-38" r="36" fill="' + B + '"' + st + '/><ellipse cx="2" cy="-22" rx="20" ry="14" fill="#D9C4FA"/>' + e + (f === "o" || o.ask ? '<ellipse cx="2" cy="-26" rx="6" ry="7" fill="#7E1257"' + s19(K, 3) + "/>" : f === "sad" ? '<path d="M-8 -22 q10 -9 20 0" fill="none"' + s19(K, 4) + "/>" : '<path d="M-10 -29 q12 14 24 0" fill="none"' + s19(K, 4) + "/>") +
      '<path d="M-10 -72 Q-12 -84 -4 -90 M10 -72 Q12 -84 20 -86" fill="none"' + s19(K, 4.6) + "/>" + '<circle cx="-62" cy="-4" r="' + (o.ask ? 11 : 8) + '" fill="' + (o.ask ? "#FFF06A" : "#FFE9A0") + '"' + s19("#C98A00", 4) + "/>" + (o.ask ? '<path d="M-82 -4 h-9 M-76 10 l-7 7 M-62 16 v9 M-48 10 l7 7"' + s19("#E08A00", 5) + "/>" : "");
  }
  // Zuzu inside the round window
  function zwin63() { return gAt(0, 24, 0.62, zuz63({ ask: 1 })); }
  /* ---------- the dark planet Huh: n windows are lit (of 9) ---------- */
  function hub63(n) { var s = '<circle r="92" fill="' + (n > 8 ? "#6F63C9" : "#2B2A52") + '"' + s19("#15142E", 7) + "/>", i, L = [[-46, -40], [0, -54], [44, -36], [-62, 4], [-18, -8], [26, 0], [64, 8], [-34, 44], [22, 46]]; for (i = 0; i < 9; i++) s += R30(L[i][0] - 11, L[i][1] - 13, 22, 26, 5, i < n ? "#FFE14D" : "#1B1A38", i < n ? "#C98A00" : "#15142E", 4); return s; }
  function spc63(h) { var s = R30(0, 0, 600, 330, 0, "#14183A"), i; for (i = 0; i < 26; i++) s += '<circle cx="' + (i * 89 + 23) % 600 + '" cy="' + (i * 53 + 17) % 330 + '" r="' + (1.6 + i % 3) + '" fill="#fff"/>'; return s + (h || ""); }
  /* ---------- one picture for each sentence ---------- */
  var PC63 = {
    rocket: function (o) { return prk63({ pud: 1 }) + gAt(300, 304, 1.12, rok63(o || {})); }
  };
  /* ---------- sounds: a statement goes down and lands (bump), a question slides up ---------- */
  SFX.bmp63 = function () { SFX.dom62(); };
  SFX.up63 = function () { for (var i = 0; i < 14; i++) bz(330 * Math.pow(1.095, i), i * 0.034, 0.05, "sine", 0.16); };
