  /* ================= the four games of Three Strange Tracks: pictures (prefix 115); shared art: kg18/track.js (114) ================= */
  var MK115 = [".", "?", "!"], KY115 = { ".": "p", "?": "q", "!": "e" };
  function flip115(h) { return '<g transform="scale(-1 1)">' + h + "</g>"; }
  // everybody; feet at (0, 0), 90 to 140 high. The old friends: Teddy, Elephant, Mouse, Penguin
  function who115(w, v, o) {
    o = o || {}; if (w === "walrus") return wal114(v, o); if (w === "teddy") return gAt(0, 0, 1.05, ted70({ fly: v === "wave" || v === "jump" || v === "dance", scarf: 1 }));
    if (w === "penguin") return gAt(0, 0, 1.25, act74("penguin", v === "wave" || v === "jump" ? "happy" : v === "dance" ? "flap" : v, o));
    if (w === "mouse") return gAt(0, 0, 1.25, mos99({ wave: v === "wave" }));
    if (w === "elephant") return elp115(v === "wave" || v === "sing" || v === "jump" || v === "dance");
    if (w === "dog" && !DOG74[v] && v !== "walk") return v === "dance" ? who112(w, v, o) : act74("dog", "stand", { bare: 1, still: 1 });
    return who112(w, v, o);
  }
  // Elephant with its body, feet at (0, 0), about 150 high
  function elp115(up) { var g = "#A9B4C8"; return [-30, 30].map(function (x) { return R30(x - 17, -40, 34, 40, 9, g, K19, 4) + '<path d="M' + (x - 9) + " -4 h18" + '"' + s19("#fff", 5) + "/>"; }).join("") + '<path d="M-52 -34 Q-60 -88 0 -92 Q60 -88 52 -34 Q0 -14 -52 -34Z" fill="' + g + '"' + s19(K19, 4) + "/>" + gAt(0, -78, 0.56, ele99({ red: 0, trunk: up ? "up" : "down", face: "happy" })); }

  /* ---- game 1: the sand from above. The place is 600 x 600; the crossing is a puddle at (300, 300) ---- */
  var LX1 = [106, 300, 494], EX1 = [100, 300, 500], EY1 = 80;
  function low115(i, w) { var x = LX1[i]; return crv114([[300, 572], [mix47(300, x, 0.8), 536], [x + (w ? (i - 1) * 6 : 0), 478], [mix47(x, 300, i === 1 ? 0 : 0.34) + (w ? [30, -34, -30][i] : i === 1 ? 16 : 0), 402], [300, 300]]); }
  function upp115(i, w) { var x = EX1[i]; return crv114([[300, 300], [mix47(300, x, 0.42) + (w ? [34, 36, -34][i] : i === 1 ? -16 : 0), 214], [x, 140], [x, EY1]]); }
  function shl115(x, y, r, c) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')"><path d="M0 12 Q-20 4 -15 -9 Q-8 -18 0 -14 Q8 -18 15 -9 Q20 4 0 12Z" fill="' + (c || "#FFD9C9") + '"' + s19("#C9826A", 3.4) + '/><path d="M0 10 L-8 -8 M0 10 V-10 M0 10 L8 -8"' + s19("#C9826A", 2.6) + "/></g>"; }
  function snd115() {
    var s = R30(-4, -4, 608, 608, 0, "#F8DFA3"); [[60, 40, 90], [420, 36, 80], [180, 190, 70], [470, 236, 90], [40, 330, 80], [400, 372, 70], [120, 560, 80], [470, 566, 90]].forEach(function (q) { s += '<path d="M' + q[0] + " " + q[1] + " q" + q[2] / 4 + " -9 " + q[2] / 2 + " 0 t" + q[2] / 2 + ' 0" fill="none"' + s19("#EBCB83", 5) + "/>"; });
    return s + shl115(200, 118, 20) + shl115(410, 134, -30, "#FFF1D6") + shl115(200, 560, -20, "#FFF1D6") + shl115(420, 548, 24) + shl115(30, 250, 12);
  }
  function pud115() { return '<ellipse cx="300" cy="300" rx="66" ry="42" fill="#7CC4EE"' + s19("#C99B4A", 6) + '/><path d="M262 292 q14 -8 28 0 t28 0 M292 314 q12 -7 24 0 t20 0" fill="none"' + s19("#fff", 4) + "/>"; }
  // tufts of beach grass: nobody sees what is behind; u 0 shut ... 1 open
  function bus115(u) { return [-1, 1].map(function (m) { return '<g transform="translate(' + m * (18 + 34 * u) + " 26) rotate(" + m * 34 * u + ')">' + [-26, -12, 2, 16, 28].map(function (x, j) { return '<path d="M' + (x - 8) * 0.8 + " 0 Q" + (x * 1.1 - 4) + " -34 " + (x * 1.4 + (j % 2 ? 6 : -6)) + " " + (-54 - (j % 3) * 8) + " Q" + (x * 1.1 + 8) + " -30 " + (x + 8) * 0.8 + ' 0Z" fill="' + ["#6DB04E", "#8AC765"][j % 2] + '"' + s19("#3F7A2B", 3.4) + "/>"; }).join("") + "</g>"; }).join(""); }
  // Frog's beach car from above, middle at (0, 0), looks up, 58 x 76; o.flat: a flat tyre
  function buy115(o) {
    o = o || {}; var W = function (x, y, f) { return f ? '<ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="13" fill="#39455F"' + s19(K19, 4) + '/><path d="M' + (x - 7) + " " + y + ' h14"' + s19("#8FA0B8", 3) + "/>" : R30(x - 7, y - 13, 14, 26, 6, "#5B6B86", K19, 4); };
    return W(-28, -22, o.flat) + W(28, -22) + W(-28, 24) + W(28, 24) + '<path d="M-22 -30 Q0 -48 22 -30 L25 32 Q0 42 -25 32Z" fill="#FF8A2E"' + s19(K19, 5) + '/><path d="M-13 -33 Q0 -41 13 -33"' + s19("#FFF3B0", 6) + ' fill="none"/><path d="M-18 -14 H18 V26 H-18Z" fill="#FFD9A8"' + s19(K19, 3.4) + '/><path d="M-13 2 L-9 -14 M13 2 L9 -14"' + s19("#2F7A36", 9) + '/><path d="M-13 2 L-9 -14 M13 2 L9 -14"' + s19("#58C36A", 4) + '/><ellipse cy="-15" rx="11" ry="5" fill="none"' + s19(K19, 4) + '/><circle cy="6" r="17" fill="#58C36A"' + s19(K19, 4) + "/>" + [-9, 9].map(function (x) { return '<circle cx="' + x + '" cy="-7" r="7" fill="#fff"' + s19(K19, 3.4) + '/><circle cx="' + x + '" cy="-10" r="3" fill="#1E2A4A"/>'; }).join("");
  }
  function hol115(h) { return '<ellipse cy="14" rx="40" ry="20" fill="#8A5A2A"' + s19("#C99B4A", 6) + "/>" + (h || ""); }
  // the tricycle at the side of the way gets back its wheels
  function tpn115(w, h) { return R30(96, 62, 408, 226, 20, "#BDE6FB", K19, 6) + '<path d="M99 226 Q300 206 501 226 V268 Q501 285 484 285 H116 Q99 285 99 268Z" fill="#F8DFA3"/>' + gAt(230, 272, 1.02, tri114({ w: w })) + gAt(414, 272, 1.02, wal114(h || "stand", {})); }

  /* ---- game 2: the sail in the evening, seen from the water ---- */
  function bea115() {
    return R30(0, 0, 600, 330, 0, "#F7A37A") + R30(0, 0, 600, 70, 0, "#C27A8E") + '<circle cx="86" cy="96" r="24" fill="#FFD84D"/><path d="M-4 128 Q70 88 150 118 Q240 142 330 120 Q440 88 604 126 V276 H-4Z" fill="#E3B27C"' + s19("#A56E45", 5) + "/>" + gra114(24, 126, 0.9) + gra114(576, 126, 0.9) + gra114(548, 122, 0.7)
      + '<path d="M-4 264 q25 -9 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V334 H-4Z" fill="#5C7FB8"' + s19("#fff", 5) + '/><path d="M40 300 h40 M170 318 h46 M330 306 h40 M470 322 h50"' + s19("#8FA8DC", 4) + "/>";
  }
  // the sail on its frame, 220 wide; o.g the light behind it, o.h the shadows on it
  function sil115(o) {
    o = o || {}; return [178, 422].map(function (x) { return '<path d="M' + x + ' 256 V40"' + s19(K19, 14) + '/><path d="M' + x + ' 256 V40"' + s19("#B98A56", 7) + "/>"; }).join("") + '<path d="M190 48 H410 Q418 124 408 202 Q300 212 192 202 Q182 124 190 48Z" fill="' + (o.g ? "#FFE9A8" : "#EFE3D0") + '"' + s19(K19, 5) + "/>" + (o.g ? '<ellipse cx="300" cy="124" rx="98" ry="74" fill="#FFF8DC"/>' : "") + (o.h || "") + '<path d="M166 42 H434"' + s19(K19, 14) + '/><path d="M166 42 H434"' + s19("#B98A56", 7) + "/>" + [190, 245, 300, 355, 410].map(function (x) { return '<path d="M' + x + ' 38 V52"' + s19("#FFF1D6", 5) + "/>"; }).join("");
  }
  // Monkey's umbrella: a big hook and a small roll of cloth, hangs from (0, 0); s = as a shadow. It is the upper part of a question mark
  var SH115 = "#4A3558";
  function umb115(s) { var d = "M-32 34 C-32 -6 38 -6 38 34 C38 60 0 56 0 84", D = s || K19; return (s ? '<path d="' + d + '" fill="none"' + s19(D, 26) + '/><path d="M-12 78 H12 L9 104 H-9Z" fill="' + D + '"' + s19(D, 6) + "/>" : '<path d="' + d + '" fill="none"' + s19(D, 26) + '/><path d="' + d + '" fill="none"' + s19("#C98A4B", 16) + '/><path d="M-14 72 H14 L9 104 H-9Z" fill="#FFC93C"' + s19(D, 5) + '/><path d="M-11 86 H11"' + s19("#E08A00", 5) + "/>"); }
  // Penguin's paddle: a straight line, hangs from (0, 0)
  function pad115(s) { var D = s || K19; return s ? '<path d="M0 14 V96"' + s19(D, 28) + "/>" : '<path d="M0 10 V100"' + s19(D, 25) + '/><path d="M0 10 V100"' + s19("#C98A4B", 14) + '/><path d="M0 10 V52"' + s19(D, 32) + '/><path d="M0 10 V52"' + s19("#E5432E", 22) + '/><path d="M-4 12 V46"' + s19("#FF8A7A", 5) + "/>"; }
  function dot115(c) { return '<circle cx="300" cy="180" r="17" fill="' + (c || SH115) + '"/>'; }
  // a small boat on the water, looks to the right, 150 wide; F two friends in it
  function boa115(F, o) { o = o || {}; return (F || []).map(function (w, i) { return gAt(-24 + i * 46, -8, 0.42, who115(w, o.v || "stand", { still: !o.v })); }).join("") + '<path d="M-70 -16 H74 Q66 14 46 20 H-48 Q-66 12 -70 -16Z" fill="' + (o.c || "#C9603A") + '"' + s19(K19, 5) + '/><path d="M-62 -4 H68"' + s19("#FFF1D6", 5) + '/><path d="M58 -16 V-46"' + s19(K19, 6) + '/><circle cx="58" cy="-52" r="10" fill="#FFE34D"' + s19(K19, 4) + '/><path d="M-84 24 q14 -8 28 0 t28 0 t28 0 t28 0 t28 0 t28 0" fill="none"' + s19("#fff", 5) + "/>"; }
  SFX.hrn115 = function () { [0, 0.5].forEach(function (t) { bz(196, t, 0.4, "sawtooth", 0.13); bz(294, t, 0.4, "triangle", 0.2); }); };

  /* ---- game 3: a boat with a sentence. Deck at y = 0, 500 wide, the front is on the left like the start of the sentence, the post is at the back ---- */
  var FR115 = { ".": ["teddy", "dog"], "?": ["elephant", "mouse"], "!": ["duck", "rabbit"] }, HU115 = { ".": "#3F82C9", "?": "#3DAA7A", "!": "#D9663A" };
  // the f of this font touches the dot of the i behind it: a small gap, so that the dot is seen
  function fsh115(h) { return h.replace(/>fish</g, '>f<tspan dx=".1em">ish</tspan><'); }
  function snt115(k) { var L = D.S[k].map(function (w) { return [w, 0]; }), z = k === "!" ? 38 : 42, h = fsh115(lin114(L, "", 0, 0, z, {})), sh = 158 - lin114.x1; return { h: '<g transform="translate(' + sh.toFixed(1) + ' 44)">' + h + "</g>", X: lin114.X.map(function (x) { return x + sh; }), W: lin114.W.slice(), x0: lin114.x0 + sh, z: z }; }
  // where the dot of the small i is: the second word of every sentence
  function idt115(k) { var s = snt115(k), w = D.S[k][1], b = wd114(w, s.z); return [s.X[1] - b / 2 + wd114(w.slice(0, w.indexOf("i")), s.z) + wd114("i", s.z) / 2 + (k === "!" ? 1.9 : 0), 44 - s.z * 0.72]; }
  function pos115(k, c) { return R30(174, -30, 54, 86, 8, "#FFF1D6", K19, 5) + '<path d="M201 -32 V-44"' + s19(K19, 16) + '/><path d="M201 -32 V-44"' + s19("#B98A56", 8) + '/><circle cx="201" cy="-50" r="10" fill="#B98A56"' + s19(K19, 4) + "/>" + mrk114(k, 201, 45, 64, { c: c || K19 }); }
  function lng115(k, o) {
    o = o || {}; return FR115[k].map(function (w, i) { return gAt(-88 + i * 92, 4, w === "elephant" ? 0.36 : w === "mouse" ? 0.72 : w === "dog" ? 0.66 : w === "rabbit" ? 0.6 : 0.47, who115(w, o.v || "stand", { still: !o.v })); }).join("") + '<path d="M-252 -8 Q-236 40 -214 60 H232 L246 0 H-236Z" fill="' + HU115[k] + '"' + s19(K19, 5) + "/>" + R30(-206, 6, 372, 48, 8, "#FFFDF4", K19, 3.6) + snt115(k).h + pos115(k, o.c);
  }
  function rpe115(d) { return '<path d="' + d + '" fill="none"' + s19("#6E4A1E", 9) + '/><path d="' + d + '" fill="none"' + s19("#E0B26A", 4) + "/>"; }
  function sea115() { return R30(0, 0, 600, 330, 0, "#C27A8E") + R30(0, 0, 600, 60, 0, "#8C6FB8") + '<path d="M-4 84 q25 -8 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V334 H-4Z" fill="#5C7FB8"' + s19("#8FA8DC", 5) + '/><path d="M20 196 h50 M120 206 h40 M40 314 h50 M180 320 h60 M330 312 h50"' + s19("#8FA8DC", 5) + "/>"; }
  function pie115() { return [548, 590].map(function (x) { return '<path d="M' + x + ' 296 V340"' + s19(K19, 16) + '/><path d="M' + x + ' 296 V340"' + s19("#9C6A3A", 8) + "/>"; }).join("") + R30(532, 286, 80, 18, 4, "#C98F58", K19, 5); }

  /* ---- game 4: one ride of the fair in the dark; the switch with its sign; Walrus ---- */
  var RD115 = { "?": fer114, ".": car114, "!": swb114 }, FW115 = ["?", ".", "!"];
  function rds115(k, v) { return FR115[k].map(function (w) { return w === "dog" ? gAt(6, 2, 0.95, sit46("dog", {})) : w === "mouse" ? gAt(0, -24, 1.3, who115(w, "wave", { still: 1 })) : gAt(0, 0, w === "elephant" ? 0.74 : w === "dog" ? 0.9 : 0.8, who115(w, v || "wave", { still: 1 })); }); }
  function rid115(k, on) { var R = on ? rds115(k) : []; if (k === "?") R = R.map(function (h) { return gAt(0, 26, 1, h); }); return RD115[k]({ on: on, r: on && k === "?" ? [R[0], "", R[1]] : R }); }
  function swi115(k, on, c) { return R30(-34, -70, 68, 70, 8, "#5B6B86", K19, 5) + '<path d="M0 -36 L' + (on ? 40 : -40) + " " + (on ? -58 : -74) + '"' + s19(K19, 15) + '/><path d="M0 -36 L' + (on ? 40 : -40) + " " + (on ? -58 : -74) + '"' + s19("#C9D3E6", 7) + '/><circle cx="' + (on ? 42 : -42) + '" cy="' + (on ? -60 : -76) + '" r="12" fill="#E5432E"' + s19(K19, 4) + '/><circle cy="-36" r="9" fill="#FFC93C"' + s19(K19, 4) + '/><path d="M0 -72 V-110"' + s19(K19, 13) + '/><path d="M0 -72 V-110"' + s19("#9AA9C4", 6) + "/>" + (on ? '<g class="glo97"><path d="M-66 -166 h-14 M66 -166 h14 M-54 -222 l-10 -9 M54 -222 l10 -9 M0 -230 v-12"' + s19("#FFE34D", 7) + "/></g>" : "") + gAt(0, -162, 1.16, R30(-46, -48, 92, 96, 14, on ? "#FFF6C9" : "#D3D9E8", K19, 5) + mrk114(k, 0, 32, 80, { c: c || K19 })); }
  function nig115(h) { return far114({ t: "eve", no: 1, h: h }); }
  SFX.crk115 = function () { var c = ac(), i; if (c) for (i = 0; i < 9; i++) hit4(c, c.destination, c.currentTime + i * 0.05 + Math.random() * 0.03, "highpass", 2600, 0.03, 0.26); bz(90, 0, 0.4, "sawtooth", 0.12); };
  function spk115(x, y) { return gAt(x, y, 1, '<path d="M-6 -20 L4 -46 L10 -30 L24 -58 M-24 -8 L-52 -20 L-38 -4 L-66 4 M22 -4 L48 -14 L40 2 L66 10" fill="none"' + s19("#FFE34D", 6) + "/>"); }
  // n rides are lit; e: nobody rides (they all stand in front)
  function allf115(n, h, e) { return far114({ t: "eve", on: FW115.map(function (k, i) { return n > i; }), r: FW115.map(function (k, i) { var R = n > i && !e ? rds115(k) : []; if (k === "?") R = R.map(function (h) { return gAt(0, 26, 1, h); }); return k === "?" ? [R[0], "", R[1]] : R; }), h: h }); }
