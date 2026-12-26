  /* ===================== Where Is Mo?, the games: the farm, the flight, the landing, the barn, the garden party (shared art: hide/hide.js) ===================== */
  // Bolt from the side, looks right, feet at (0, 0), as high as fr59("Bolt"); o.run
  function blt59(o) {
    o = o || {}; var D = "#3E8E8C", r = o.run ? "r" : "", lg = function (b) { return '<g transform="translate(' + (b ? 7 : -5) + ' -24)"><g class="lg21' + r + (b ? " b" : "") + '"><path d="M0 0 V16"' + s19(D, 11) + '/><path d="M-8 24 Q-8 13 3 13 Q18 13 18 24Z" fill="' + D + '"/></g></g>'; };
    return gAt(0, 0, 0.72, lg(1) + '<g class="bb21' + r + '"><path d="M4 -140 V-156" stroke="#5B6B86" stroke-width="5"/><circle cx="4" cy="-160" r="9" fill="#FFD84D"/>' + R30(-24, -72, 48, 56, 16, "#5BC0BE", "#5BC0BE", 1) + '<path d="M12 -76 L0 -68 L12 -60Z" fill="#E5533D"/>' + R30(-34, -144, 76, 72, 24, "#7FD3D1", "#7FD3D1", 1) + '<circle cx="25" cy="-113" r="15" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><path d="M10 -114 H-30" stroke="#1E2A4A" stroke-width="4"/><circle cx="29" cy="-111" r="5" fill="#1E2A4A"/><path d="M22 -87 H40" stroke="#1E2A4A" stroke-width="7" stroke-linecap="round"/><path d="M-4 -58 L' + (o.run ? "16 -44" : "2 -34") + '"' + s19("#4AA9A7", 13) + "/></g>" + lg(0));
  }
  // a friend who makes itself small: only the upper part, the feet right below it; about 72 high
  function low59(w, f) {
    if (w === "dog" || w === "cat") return gAt(0, 0, 0.78, sit46(w, { face: f || "" })); if (w === "Mo") return gAt(0, 0, 0.7, fr59("Mo"));
    var B = w === "Bolt", H = B ? 118 : 110, c = B ? "#3E8E8C" : "#E5483D", h = stl54(fr59(w, { f: f }));
    return '<svg x="-60" y="' + -(H * 0.64 + 4) + '" width="120" height="' + H * 0.64 + '" viewBox="-60 ' + -H + " 120 " + H * 0.64 + '">' + h + '</svg><path d="M-19 0 Q-20 -10 -9 -10 Q1 -10 0 0Z M1 0 Q0 -10 10 -10 Q21 -10 20 0Z" fill="' + c + '"' + s19("#1E2A4A", 3) + "/>";
  }
  function run59(w) { return w === "Bolt" ? blt59({ run: 1 }) : fr59(w, { run: 1 }); }
  function kis59(x, y, k) { return gAt(x, y, k || 1, '<g class="pop28"><path d="M-14 0 Q-9 -10 0 -4 Q9 -10 14 0 Q0 12 -14 0Z" fill="#E5324E"' + s19("#8E1230", 2.4) + '/><path d="M-10 1 Q0 -3 10 1" fill="none"' + s19("#8E1230", 2) + "/></g>"); }
  // the goose with Bolt's radio in the beak; looks right; o.go: it walks; o.no: without the radio
  function goo59(o) {
    o = o || {}; var g = goose18({}), i = g.indexOf('<path d="M-40 -46'), L = function (x, b) { return '<g transform="translate(' + x + ' -21)"><g class="' + (o.go ? "lg21" + (b ? " b" : "") : "") + '"><path d="M0 0 V17"' + s19("#E0701A", 6) + '/><path d="M-9 21 Q0 11 13 21Z" fill="#FF9A3D"' + s19("#A84B0A", 2.5) + "/></g></g>"; };
    return L(12, 1) + L(-10, 0) + '<g class="' + (o.go ? "wdl59" : "") + '">' + g.slice(i) + (o.no ? "" : gAt(76, -52, 0.36, wlk47({ on: o.on ? 1 : 0 }))) + "</g>";
  }
  function bub59(x, y, h, k) { return gAt(x, y, k || 1, '<circle cx="-34" cy="42" r="6" fill="#fff"' + s19("#33425E", 3) + '/><circle cx="-24" cy="28" r="9" fill="#fff"' + s19("#33425E", 3) + '/><ellipse rx="42" ry="30" fill="#fff"' + s19("#33425E", 4) + "/>" + h); }
  // the snail on its long way: it thinks of the cake
  function snl59(go) { return '<g class="' + (go === 0 ? "" : "crp59") + '">' + sna53({}) + "</g>" + bub59(66, -78, gAt(0, 20, 0.42, cake19())); }
  function hen59(l) { return '<g class="' + (l ? "lgh59" : "") + '"><path d="M-6 -8 V0 M8 -8 V0"' + s19("#E0701A", 5) + '/><path d="M-26 -30 L-44 -48 L-40 -22Z" fill="#fff"' + s19("#5B3A1E", 3.4) + '/><path d="M-32 -26 Q-30 -6 0 -6 Q28 -6 28 -30 Q30 -58 14 -58 Q0 -58 -4 -38 Q-20 -34 -32 -26Z" fill="#fff"' + s19("#5B3A1E", 3.6) + '/><path d="M4 -58 Q0 -72 9 -66 Q12 -76 18 -66 Q26 -68 22 -57Z" fill="#E5483D"' + s19("#8E1F16", 3) + '/><path d="M27 -50 L42 -' + (l ? "50" : "44") + " L27 -" + (l ? "44" : "39") + 'Z" fill="#FFB02E"' + s19("#8A5A08", 2.6) + "/>" + (l ? '<path d="M27 -42 L39 -36 L26 -36Z" fill="#FFB02E"' + s19("#8A5A08", 2.6) + "/>" : "") + (l ? '<path d="M10 -48 q4 -6 8 0" fill="none"' + s19("#1E2A4A", 3) + "/>" : '<circle cx="15" cy="-48" r="4" fill="#1E2A4A"/>') + '<path d="M-14 -26 Q-4 -12 10 -24" fill="none"' + s19("#5B3A1E", 3) + "/></g>"; }
  function hah59(x, y, c) { return txt57("Ha!", x, y, 26, c || "#E5483D").replace("<text", '<text stroke="#fff" stroke-width="6" paint-order="stroke"'); }
  /* a wooden sign, all signs look the same; o.a: an arrow at the "u" upper, "d" lower, "r" right side; o.fs, o.max */
  function sgw59(t, x, y, o) {
    o = o || {}; var fs = o.fs || 23, w; while ((w = wd20(t, fs) + 26) > (o.max || 270)) fs *= 0.97; var h = fs + 18, A = o.a, AX = [].concat(o.ax || 0), S = 'fill="#FFE9B0"' + s19("#6E4310", 5) + "/>";
    return gAt(x, y, 1, '<g class="' + (o.cls || "") + '">' + AX.map(function (ax) { return A === "d" ? '<path d="M' + (ax - 13) + " " + (h / 2 - 3) + " h26 v14 h13 l-26 24 l-26 -24 h13Z\" " + S : A === "u" ? '<path d="M' + (ax - 13) + " " + (-h / 2 + 3) + " h26 v-14 h13 l-26 -24 l-26 24 h13Z\" " + S : ""; }).join("") + R30(-w / 2, -h / 2, w, h, 8, "#FFE9B0", "#6E4310", 5) + txt57(t, 0, fs * 0.34, fs, "#4A2A08") + "</g>");
  }

  /* ---------- game 1: the farm ---------- */
  function frm59(i) { // i: which part of the farm
    var s = R30(0, 0, 600, 330, 0, "#FFD9A8") + '<path d="M0 60 Q150 40 300 58 T600 52 V330 H0Z" fill="#FFEBC4"/><circle cx="' + (96 + i * 22) + '" cy="' + (176 - i * 34) + '" r="30" fill="#FFB84D"' + s19("#E08A1E", 5) + "/>";
    s += '<path d="M0 214 Q120 168 250 200 Q400 160 600 206 V330 H0Z" fill="#B9DB7A"' + s19("#7DA545", 4) + "/>";
    s += i % 2 ? gAt(552, 214, 0.42, TH59.barn()) + gAt(40, 214, 0.5, tre58()) : gAt(520, 210, 0.5, tre58()) + gAt(570, 214, 0.42, tre58());
    s += [0, 1, 2, 3, 4, 5].map(function (k) { return gAt(k * 118 + 10, 236, 0.52, fence23()); }).join("");
    return s + '<path d="M0 232 Q300 222 600 234 V330 H0Z" fill="#8FCB62"' + s19("#4B8A32", 5) + '/><path d="M0 306 Q300 296 600 306" fill="none"' + s19("#E9CF9C", 34) + '/><path d="M40 262 l6 -10 l6 10 M180 254 l6 -10 l6 10 M560 264 l6 -10 l6 10"' + ' fill="none"' + s19("#4B8A32", 4) + "/>";
  }
  // the table with a cloth that hangs low: who sits under it shows only the lower part
  function tcl59() { return TH59.table() + '<path d="M-88 -84 H88 V-38 q-11 9 -22 0 q-11 9 -22 0 q-11 9 -22 0 q-11 9 -22 0 q-11 9 -22 0 q-11 9 -22 0 q-11 9 -22 0 q-11 9 -22 0Z" fill="#7FC4F5"' + s19("#1D4F8F", 4) + "/>" + [-66, -33, 0, 33, 66].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (i % 2 ? -52 : -68) + '" r="5" fill="#fff"/>'; }).join("") + R30(-94, -94, 188, 14, 4, "#9AD3FA", "#1D4F8F", 5); }

  /* ---------- game 2: the flight ---------- */
  function scm59() { return '<path d="M-21 -46 Q0 -34 21 -46 L20 -36 Q0 -26 -20 -36Z" fill="#E5324E"' + s19("#8E1230", 3) + '/><path d="M10 -36 L18 -14 L6 -14 L2 -34Z" fill="#E5324E"' + s19("#8E1230", 3) + "/>"; }
  // the balloon with Mo and the passengers L in the basket; o.ns: no scarf, o.f: Mo is surprised, o.sleep
  function bln59(L, o) {
    o = o || {}; var P = { frog: [-31, -10, 0.62], owl: [32, -10, 0.64], hedgehog: [3, -14, 0.56] }, q = function (w) { return L.indexOf(w) >= 0 ? gAt(P[w][0], P[w][1], P[w][2], fr59(w)) : ""; };
    return rbl59({ sleep: o.sleep, fire: o.fire, "in": q("frog") + q("owl") + (o.nomo ? "" : gAt(0, L.indexOf("hedgehog") >= 0 ? -30 : -14, 0.84, fr59("Mo") + (o.ns ? "" : scm59()))) + q("hedgehog") });
  }
  function rcl59(k) { return gAt(0, 0, k || 1, '<path d="M-70 20 Q-96 14 -82 -12 Q-72 -34 -46 -26 Q-26 -58 10 -42 Q42 -56 56 -20 Q88 -20 80 10 Q74 22 58 20Z" fill="#6B7590"' + s19("#33425E", 5) + '/><path d="M-22 -4 q6 -6 12 0 M12 -4 q6 -6 12 0 M-6 10 q8 -7 16 0" fill="none"' + s19("#fff", 4) + "/>"); }
  function drops59(x, y, w, n, c) { var s = "", i; for (i = 0; i < n; i++) s += '<path class="rn59" style="animation-delay:-' + (i * 0.37 % 1).toFixed(2) + 's" d="M' + (x - w / 2 + (i * 37 % 100) / 100 * w).toFixed(0) + " " + y + ' q-6 12 0 14 q7 -2 0 -14Z" fill="' + (c || "#59B7F0") + '"' + s19("#17507A", 2.4) + "/>"; return s; }
  // things on the way; their middle at x = 0, the ground at y = 325. b: what is behind (drawn before the balloon), f: the thing itself
  var OB59 = [
    { b: function () { return gAt(20, 52, 1, rcl59()) + drops59(20, 74, 120, 9); }, // the stone bridge, free below: 200 wide, 180 high
      f: function () { return '<path d="M-176 325 V118 Q0 60 176 118 V325 H104 V214 Q100 138 0 134 Q-100 138 -104 214 V325Z" fill="#A9B0C6"' + s19("#454E70", 6) + '/><path d="M-182 112 Q0 52 182 112" fill="none"' + s19("#454E70", 17) + '/><path d="M-182 112 Q0 52 182 112" fill="none"' + s19("#D3D8E8", 8) + '/><path d="M-160 150 h26 M-150 186 h28 M-164 226 h26 M-150 262 h26 M-164 298 h26 M126 150 h26 M136 186 h26 M122 226 h26 M136 262 h26 M122 298 h26 M-80 118 h28 M50 118 h28 M-12 108 h26" fill="none"' + s19("#7E88A8", 5) + "/>"; } },
    { b: function () { return '<path d="M-156 300 Q-190 250 -168 190 Q-176 140 -130 124 Q-96 90 -60 118 Q-30 130 -40 190 Q-26 260 -50 300Z" fill="#3A3560"' + s19("#1E1A3A", 5) + "/>" + [[-146, 172], [-136, 230], [-52, 160]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + ' q4 -8 9 0 M' + (p[0] + 14) + " " + p[1] + ' q4 -8 9 0" fill="none"' + s19("#FFE98A", 4) + "/>"; }).join(""); },
      f: function () { return [-92, 92].map(function (x, i) { return gAt(x, 325, 1, twr59(i)); }).join(""); } },
    { b: function () { return ""; },
      f: function () { return '<path d="M-168 325 Q-178 200 -150 120 Q-120 62 -30 60 Q90 50 150 96 Q186 130 178 220 L188 325 H42 Q30 250 40 190 Q34 142 -20 140 Q-86 140 -92 200 Q-96 262 -88 325Z" fill="#C98E5A"' + s19("#5A3410", 6) + '/><path d="M-150 160 q20 -14 36 -2 M-160 236 q18 -12 40 0 M-140 290 q14 -8 28 0 M66 130 q30 -16 60 0 M70 200 q34 -14 70 4 M66 262 q30 -14 66 2 M-60 100 q24 -14 50 0" fill="none"' + s19("#8E5A2A", 5) + '/><path d="M-120 84 Q-60 48 0 60 M40 58 Q100 60 140 90" fill="none"' + s19("#8FCB62", 12) + "/>"; } },
    { b: function () { return ""; }, // the wooden bridge with the pig that waters the flowers
      f: function () { return '<path d="M-112 325 V132 M112 325 V132"' + s19("#5A3410", 19) + '/><path d="M-112 325 V132 M112 325 V132"' + s19("#C98A45", 9) + "/>" + '<path d="M-112 178 L-76 140 M112 178 L76 140"' + s19("#5A3410", 9) + "/>" + R30(-138, 116, 276, 24, 5, "#D9A25F", "#5A3410", 5) + '<path d="M-100 118 V138 M-60 118 V138 M-20 118 V138 M20 118 V138 M60 118 V138 M100 118 V138"' + s19("#8E5A2A", 4) + "/>" + [-6, 34, 74, 112].map(function (x, i) { return gAt(x, 118, 0.58, TH58.flower(i % 2 ? "#FFD23F" : null)); }).join("") + gAt(-74, 118, 0.62, wpg59()); } }
  ];
  function twr59(i) { return '<path d="M-44 0 V-172 H44 V0Z" fill="#B7A3C9"' + s19("#4B2A6A", 6) + '/><path d="M-54 -172 V-206 H-34 V-192 H-12 V-206 H12 V-192 H34 V-206 H54 V-172Z" fill="#CDBBE0"' + s19("#4B2A6A", 6) + '/><path d="M-12 -112 V-132 Q0 -150 12 -132 V-112Z" fill="#3A2455"' + s19("#4B2A6A", 4) + '/><path d="M-30 -84 h20 M8 -64 h22 M-32 -36 h22 M10 -24 h20 M-32 -150 h18 M20 -152 h14"' + s19("#8A6BA8", 5) + "/>" + (i ? "" : ""); }
  function bat59(s) { return '<g class="flp58"><path d="M-10 -8 Q-34 -34 -56 -10 Q-44 -12 -40 0 Q-30 -8 -24 4 Q-16 -4 -10 6Z M10 -8 Q34 -34 56 -10 Q44 -12 40 0 Q30 -8 24 4 Q16 -4 10 6Z" fill="#5B4A8A"' + s19("#1E1A3A", 4) + '/></g><path d="M-12 -14 L-10 -30 L-2 -20 H2 L10 -30 L12 -14 Q16 14 0 18 Q-16 14 -12 -14Z" fill="#7A66B0"' + s19("#1E1A3A", 4) + '/><circle cx="-5" cy="-7" r="4.500" fill="#fff"/><circle cx="5" cy="-7" r="4.500" fill="#fff"/><circle cx="-4" cy="-6" r="2" fill="#1E1A3A"/><circle cx="6" cy="-6" r="2" fill="#1E1A3A"/><path d="M-4 3 Q0 7 4 3" fill="none"' + s19("#1E1A3A", 2.4) + "/>" + (s ? '<path d="M-14 12 Q0 22 14 12 L12 20 Q0 28 -12 20Z M4 20 L10 40 L-2 38Z" fill="#E5324E"' + s19("#8E1230", 3) + "/>" : ""); }
  function dfl59() { return '<g class="flp58"><path d="M-8 -12 Q-20 -46 14 -40 Q20 -24 12 -10Z" fill="#fff"' + s19("#5B6B86", 3.4) + '/></g><path d="M-44 -12 Q-20 -24 6 -18 Q22 -34 36 -20 L56 -14 L38 -8 Q28 10 0 8 Q-28 6 -44 -12Z" fill="#fff"' + s19("#5B6B86", 3.6) + '/><path d="M36 -18 L56 -14 L38 -8Z" fill="#FF9A3D"' + s19("#A84B0A", 2.6) + '/><circle cx="29" cy="-18" r="3.500" fill="#1E2A4A"/>'; }
  function wpg59() { return fr59("pig") + '<g transform="rotate(24 40 -40)"><path d="M58 -38 L84 -54"' + s19("#17507A", 8) + '/><path d="M76 -62 L92 -50"' + s19("#17507A", 6) + '/><path d="M30 -52 H60 L58 -22 H32Z" fill="#59B7F0"' + s19("#17507A", 4) + '/><path d="M34 -52 Q44 -74 58 -52" fill="none"' + s19("#17507A", 5) + "/></g>"; }
  // the way the balloon can take: a thick arrow; P: points, r: the angle of its head at the end
  function way59(d, x, y, r) { var h = '<path d="M-16 -15 L14 0 L-16 15Z" transform="translate(' + x + " " + y + ") rotate(" + r + ')" fill="#FFD23F"'; return '<path d="' + d + '" fill="none"' + s19("#8A5A08", 20) + "/>" + h + s19("#8A5A08", 13) + "/>" + '<path d="' + d + '" fill="none"' + s19("#FFD23F", 11) + "/>" + h + s19("#FFD23F", 4) + "/>"; }

  /* ---------- game 3: the landing ---------- */
  // a small house behind a bush: h: who lives there
  function hut59(w, c) { return '<path d="M-34 0 V-44 H34 V0Z" fill="#FFF1CF"' + s19("#5A3410", 5) + '/><path d="M-46 -42 L0 -84 L46 -42Z" fill="' + c + '"' + s19("#5A3410", 5) + "/>" + R30(-11, -32, 22, 32, 4, "#8A5628", "#5A3410", 4) + '<circle cx="5" cy="-15" r="2.500" fill="#FFD23F"/>' + gAt(-46, 2, 0.46, fr59(w, { up: 1 })) + gAt(46, 2, 0.4, fr59(w, { up: 1 })); }
  function pen59() { return '<path d="M-8 -9 H44 V-22 L78 0 L44 22 V9 H-8Z" fill="#FF7AB0"' + s19("#8E1F5B", 5) + "/>"; } // the big arrow flag, looks right
  // the photo of the home that the passenger holds up
  function hph59(w, c) { return R30(-48, -44, 96, 88, 5, "#fff", "#33425E", 4) + '<svg x="-41" y="-37" width="82" height="62" viewBox="-41 -37 82 62">' + R30(-41, -37, 82, 62, 0, "#CDEEFF") + '<path d="M-41 14 Q0 4 41 14 V25 H-41Z" fill="#8FCB62"/>' + gAt(0, 20, 0.58, hut59(w, c)) + '</svg><path d="M-9 34 q4 -6 9 0 q5 -6 9 0 q-2 6 -9 9 q-7 -3 -9 -9Z" fill="#E5324E"/>'; }

  /* ---------- game 4: the barn, the wagon, the river ---------- */
  // the barn on posts: free below it 74 high, 176 wide; the whole 200 high
  function bar59() { return '<path d="M-86 0 V-78 M86 0 V-78 M-30 -60 V-78 M30 -60 V-78"' + s19("#5A3410", 15) + '/><path d="M-86 0 V-78 M86 0 V-78"' + s19("#C98A45", 6) + "/>" + gAt(0, -76, 0.86, TH59.barn()) + R30(-104, -84, 208, 14, 4, "#E0A35E", "#5A3410", 5); }
  function crn59() { return '<path d="M-12 0 L-15 -20 L-5 -11 L0 -24 L5 -11 L15 -20 L12 0Z" fill="#FFD23F"' + s19("#8A5A08", 3) + "/>"; }
  // two pigs that carry their chess board
  function pgs59(m) { return gAt(-34, 0, 0.8, fr59("pig", { up: 0 })) + gAt(34, 0, 0.8, '<g transform="scale(-1 1)">' + fr59("pig") + "</g>") + R30(-26, -34, 52, 12, 3, "#8A5628", "#5A3410", 3) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="' + (-23 + i * 8) + '" y="-32" width="8" height="8" fill="' + (i % 2 ? "#fff" : "#33425E") + '"/>'; }).join("") + '<path d="M-14 -34 v-10 M-14 -46 a4 4 0 1 0 .1 0 M10 -34 v-13 M10 -49 a4 4 0 1 0 .1 0"' + s19("#33425E", 4) + "/>" + '<circle cx="-26" cy="-28" r="5" fill="#FFB3C7"' + s19("#A83E62", 3) + '/><circle cx="26" cy="-28" r="5" fill="#FFB3C7"' + s19("#A83E62", 3) + "/>"; }
  function cwt59() { return fr59("cow") + '<path d="M30 -46 L30 -62"' + s19("#3B2A20", 16) + '/><path d="M30 -46 L30 -62"' + s19("#fff", 9) + "/>" + gAt(38, -62, 0.62, ins45("horn")) + '<circle cx="30" cy="-62" r="7" fill="#fff"' + s19("#3B2A20", 3.4) + "/>"; }
  function mea59(o) { // the big meadow of game 4; o.r: with the river
    o = o || {}; var s = sky58("#A9DDFA", "#CDEEFF") + cld58(90, 40, 0.8) + cld58(520, 34, 0.8) + '<path d="M0 168 Q120 130 260 158 Q420 120 600 162 V330 H0Z" fill="#A6D98A"' + s19("#5E9A48", 4) + "/>" + [40, 330, 566].map(function (x, i) { return gAt(x, 166, 0.36, tre58()); }).join("");
    if (o.r) return s + '<path d="M0 176 Q300 164 600 176 V330 H0Z" fill="#8FCB62"/><path d="M0 212 Q150 200 300 212 T600 208 V262 Q450 274 300 264 T0 268Z" fill="#5DB9EE"' + s19("#2D79A8", 5) + '/><path d="M40 236 q14 -8 28 0 t28 0 M190 246 q14 -8 28 0 t28 0 M330 230 q14 -8 28 0 t28 0 M556 240 q12 -7 24 0" fill="none"' + s19("#fff", 4) + "/>";
    return s + '<path d="M0 206 Q300 190 600 208 V330 H0Z" fill="#8FCB62"' + s19("#4B8A32", 5) + '/><path d="M60 236 l6 -10 l6 10 M250 226 l6 -10 l6 10 M540 236 l6 -10 l6 10" fill="none"' + s19("#4B8A32", 4) + "/>";
  }
  function brs59() { return '<path d="M-40 58 L-26 -48 H26 L40 58Z" fill="#D9A25F"' + s19("#5A3410", 5) + '/><path d="M-37 36 H37 M-34 14 H34 M-31 -8 H31 M-28 -30 H28"' + s19("#8E5A2A", 4) + '/><path d="M-44 60 V22 M-28 -46 V-74 M44 60 V22 M28 -46 V-74"' + s19("#5A3410", 8) + '/><path d="M-44 26 L-28 -70 M44 26 L28 -70"' + s19("#5A3410", 7) + "/>"; } // the foot bridge over the river, seen from the front bank

  /* ---------- the ending: the garden ---------- */
  function gar59() { return R30(0, 0, 600, 330, 0, "#FFE3B8") + '<path d="M0 66 Q150 46 300 62 T600 58 V330 H0Z" fill="#CDEEFF"/><path d="M0 176 Q150 140 300 164 Q450 138 600 174 V330 H0Z" fill="#A6D98A"' + s19("#5E9A48", 4) + '/><path d="M0 214 Q300 200 600 214 V330 H0Z" fill="#8FCB62"/>'; }
  function shl59() { return '<path d="M-26 0 Q-30 -10 -14 -12 H16 Q28 -10 26 0Z" fill="#F2C78C"' + s19("#8A4B1E", 3) + '/><circle cx="0" cy="-22" r="20" fill="#D98050"' + s19("#8A3A10", 4) + '/><path d="M0 -22 m-3 2 a5 5 0 1 1 7 3 a10 10 0 1 1 6 -12" fill="none"' + s19("#8A3A10", 3.4) + "/>"; }
