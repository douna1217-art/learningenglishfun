  /* ===================== The Party with No Where and No When: art of the four games, prefix 83 (needs party.js 82, knock.js 80, act.js 72, ted.js 70) ===================== */
  var CO83 = { where: "#1B8A5A", when: "#7A3FD0" }, WQ83 = { where: "Where?", when: "When?" }, SAY83 = { park: "at the park", school: "at the school", store: "at the store", home: "at home", morning: "in the morning", noon: "at noon", night: "at night" };
  // the word, only after a right pick: the question word in its colour, the answer beside it
  function tag83(k, w, x, y, s) { var t = SAY83[w], a = wd20(WQ83[k], 30) + 26, b = wd20(t, 32) + 30, W = a + b; s = s || 1; return gAt(Math.max(W * s / 2 + 6, Math.min(594 - W * s / 2, x)), y, s, '<g class="pop69">' + R30(-W / 2, -26, W, 52, 12, "#fff", CO83[k], 5) + '<path d="M' + -W / 2 + " -26 h" + a + " v52 h" + -a + 'Z" fill="' + CO83[k] + '"/>' + tt9(WQ83[k], -W / 2 + a / 2, 11, 30, "#fff", 800) + tt9(t, -W / 2 + a + b / 2, 11, 32, "#1E2A4A", 800) + "</g>"); }
  function yes83(it, w) { ok31('<span class="wd69"><b style="color:' + CO83[it.k] + '">' + WQ83[it.k] + "</b> " + it.vt.split(" ")[0] + " " + SAY83[w] + "</span>"); }
  function svw83(x, y, W, H, h, vb) { return '<svg x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" viewBox="' + (vb || x + " " + y + " " + W + " " + H) + '">' + h + "</svg>"; }
  function zzz83(x, y, c) { return [0, 1, 2].map(function (i) { return tt9("z", x + i * 13, y - i * 13, 17 + i * 6, c || "#fff", 800); }).join(""); }
  SFX.roo83 = function () { [[620, 0, 0.12], [820, 0.13, 0.12], [980, 0.27, 0.3], [700, 0.6, 0.34]].forEach(function (n) { bz(n[0], n[1], n[2], "sawtooth", 0.1); bz(n[0] * 1.5, n[1], n[2], "triangle", 0.06); }); };
  SFX.drm83 = function () { [0, 0.2, 0.3, 0.5].forEach(function (t, i) { bz(i % 2 ? 190 : 120, t, 0.16, "sine", 0.6); bz(260, t, 0.05, "triangle", 0.2); }); };
  SFX.bnd83 = function () { SFX.drm83(); [523, 659, 784, 659, 880, 784, 1047].forEach(function (f, i) { bz(f, i * 0.17, 0.17, "sawtooth", 0.06); bz(f / 2, i * 0.17, 0.17, "triangle", 0.1); }); };
  function wal83(v, w, o) { return w === "duck" ? dck62(o && o.laugh ? { laugh: 1 } : {}) : per80(w, v, Object.assign({ bare: 1 }, o || {})); }
  // things
  function acc83() { return R30(-27, -32, 16, 32, 4, "#E5324E", K19, 3.4) + R30(11, -32, 16, 32, 4, "#E5324E", K19, 3.4) + '<path d="M-11 -30 L-6 -27 L-1 -30 L4 -27 L11 -30 V-2 L4 -5 L-1 -2 L-6 -5 L-11 -2Z" fill="#fff"' + s19(K19, 3) + '/><path d="M-6 -27 V-5 M-1 -30 V-2 M4 -27 V-5"' + s19(K19, 2) + "/>"; }
  function roo83() { var K = s19(K19, 3.4); return '<path d="M-3 -8 V0 M7 -8 V0 M-7 0 H1 M3 0 H11"' + s19("#E58A1C", 4) + '/><path d="M-10 -20 Q-34 -22 -36 -46 Q-24 -50 -14 -36Z" fill="#2F7FD9"' + K + '/><path d="M-18 -26 Q-14 -6 6 -7 Q22 -10 20 -34 L22 -52 Q14 -62 5 -52 Q2 -36 -6 -34Z" fill="#fff"' + K + '/><path d="M4 -55 Q2 -66 9 -63 Q12 -71 16 -62 Q23 -65 21 -54Z" fill="#E5324E"' + K + '/><path d="M22 -50 L33 -45 L22 -41Z" fill="#FFB52E"' + K + '/><circle cx="16" cy="-48" r="2.600" fill="' + K19 + '"/><path d="M20 -40 q5 8 -1 10 q-4 -4 1 -10Z" fill="#E5324E"' + s19(K19, 2.4) + "/>"; }
  function bow83(full) { return (full ? '<ellipse cy="-27" rx="27" ry="8" fill="#F3D9A0"' + s19(K19, 3.6) + '/><circle cx="-8" cy="-29" r="4" fill="#E5324E"/><circle cx="6" cy="-27" r="4" fill="#2F7FD9"/><path d="M-14 -40 q-5 -5 0 -10 M10 -40 q-5 -5 0 -10" fill="none"' + s19("#fff", 4) + "/>" : '<ellipse cy="-27" rx="27" ry="8" fill="#E9EEF7"' + s19(K19, 3.6) + "/>") + '<path d="M-28 -26 Q-24 0 0 0 Q24 0 28 -26 Q14 -17 0 -17 Q-14 -17 -28 -26Z" fill="#5AA2EC"' + s19(K19, 3.6) + "/>"; }
  function tbl83() { return '<path d="M-44 0 V-34 M44 0 V-34"' + s19("#5A3410", 8) + "/>" + R30(-56, -44, 112, 13, 4, "#C98A45", "#5A3410", 4); }
  function not83(x, y, c) { return '<g class="bob6v">' + gAt(x, y, 1, '<path d="M0 0 V-24 L16 -28 V-4" fill="none"' + s19(c || "#fff", 4.500) + '/><ellipse cx="-4" cy="0" rx="6" ry="4.500" fill="' + (c || "#fff") + '"/><ellipse cx="12" cy="-4" rx="6" ry="4.500" fill="' + (c || "#fff") + '"/>') + "</g>"; }

  /* ---------- game 1: the big pop-up book, three pages, a flap with a picture on every page ---------- */
  var XF83 = [104, 300, 496], YF83 = 118, FK83 = 1.3;
  function mor83() { return sky82("morning", 600, 330, 206); }
  function bok83() { return '<path d="M4 34 L200 24 L400 34 L596 24 V214 L400 224 L200 214 L4 224Z" fill="#B5432C"' + s19(K19, 5) + "/>" + XF83.map(function (x, i) { var a = i % 2 ? 30 : 38, b = i % 2 ? 38 : 30; if (i === 1) { a = 30; b = 38; } return '<path d="M' + (i * 196 + 9 + (i ? 2 : 0)) + " " + (i === 1 ? 31 : 40) + " L" + (i * 196 + 199) + " " + (i === 1 ? 40 : 31) + " V" + (i === 1 ? 216 : 207) + " L" + (i * 196 + 9 + (i ? 2 : 0)) + " " + (i === 1 ? 207 : 216) + 'Z" fill="#FFF8E4"' + s19("#D9B98A", 3) + "/>"; }).join(""); }
  // what is behind a flap, 146 x 120, middle at (0, 0); u: how far it has popped up (0 ... 1)
  function beh83(w, u, e) { // e: the thing or the rooster has jumped out
    var h, v = u < 0.7 ? es39(u / 0.7) * 1.08 : 1.08 - 0.08 * (u - 0.7) / 0.3;
    if (PLA82.indexOf(w) >= 0) h = R30(-73, -60, 146, 120, 0, "#CDEEFF") + R30(-73, 34, 146, 30, 0, "#8FCB74") + '<g transform="translate(0 48) scale(' + (w === "school" ? 0.66 : 0.76) + " " + ((w === "school" ? 0.62 : 0.78) * v).toFixed(3) + ')">' + wht70(w) + "</g>";
    else if (w === "noon") h = R30(-73, -60, 146, 120, 0, "#8FD6FA") + sun82(0, mix47(30, -30, es39(u)), 13) + '<path d="M-73 20 Q-20 6 73 16 V64 H-73Z" fill="#7CC95E"' + s19("#4C9A3A", 3) + '/><path d="M-50 34 H50 L62 56 H-62Z" fill="#fff"' + s19(K19, 3) + '/><path d="M-28 34 L-34 56 M0 34 V56 M28 34 L34 56 M-56 45 H56"' + s19("#E5324E", 5) + "/>" + gAt(-40, 44, 0.52, wal83(u >= 1 ? "eat" : "stand", "monkey")) + gAt(40, 44, 0.6, '<g transform="scale(-1 1)">' + dck62({}) + "</g>") + gAt(0, 50, 0.7, '<path d="M-22 0 L-26 -22 H26 L22 0Z" fill="#C98A45"' + s19(K19, 4) + '/><path d="M-18 -22 Q0 -48 18 -22" fill="none"' + s19(K19, 5) + '/><circle cx="-8" cy="-26" r="7" fill="#E5324E"/><circle cx="8" cy="-26" r="7" fill="#FFB52E"/>');
    else if (w === "night") h = R30(-73, -60, 146, 120, 0, "#1C2B62") + mon82(44, -34, 13) + str82(-50, -40, 6) + str82(-10, -46, 5) + gAt(-8, 62, 0.72, ber82("sit", { pj: 1, night: 1, face: "shut" })) + zzz83(-62, -8);
    else if (w === "morning") h = R30(-73, -60, 146, 120, 0, "#FFD0B8") + sun82(0, mix47(50, 18, es39(u)), 22) + '<path d="M-73 28 Q-20 14 73 24 V64 H-73Z" fill="#9CCF86"' + s19("#5E9A50", 3) + "/>" + (e ? "" : gAt(-30, 52, 1, roo83()));
    else if (w === "umbrella") h = R30(-73, -60, 146, 120, 0, "#8FA3BE") + [[-54, -30], [-30, 6], [-58, 24], [54, -34], [32, 10], [60, 30], [-8, 40], [12, -46], [-32, -50], [16, 46]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + ' l-5 14"' + s19("#DDF1FF", 5) + "/>"; }).join("") + (e ? "" : gAt(0, 6, 1.1 * v, thi82("umbrella")));
    else h = R30(-73, -60, 146, 120, 0, w === "balloon" ? "#BDE6FB" : "#FFE3A3") + (e ? "" : gAt(0, w === "shoe" ? 12 : 4, 1.2 * Math.max(0.01, v), thi82(w)));
    return svw83(-73, -60, 146, 120, h) + R30(-73, -60, 146, 120, 4, "none", K19, 5);
  }
  // the flap: it falls down on its lower edge; u 0 closed, 1 open
  function flp83(w, u) { var v = Math.cos(u * 1.85); return '<g transform="translate(0 64) scale(1 ' + v.toFixed(3) + ')">' + (v > 0 ? '<g transform="translate(0 -64)">' + pic82(w, FK83) + "</g>" : R30(-80, -128, 160, 128, 14, "#F0D9AE", K19, 4)) + "</g>"; }
  // the cart of Rabbit; n: 1 the cake is on it, 2 the drum, too
  function crt83(n) { return (n > 0 ? gAt(-30, -40, 0.72, cak82()) : "") + (n > 1 ? gAt(34, -40, 0.72, tng80("drum")) : "") + '<path d="M-72 -34 L-132 -26"' + s19(K19, 9) + '/><path d="M-72 -34 L-132 -26"' + s19("#C98A45", 4) + "/>" + R30(-74, -42, 148, 24, 5, "#2F9FE0", K19, 5) + [-44, 44].map(function (x) { return '<circle cx="' + x + '" cy="-12" r="14" fill="#FFC93C"' + s19(K19, 5) + '/><circle cx="' + x + '" cy="-12" r="4" fill="' + K19 + '"/>'; }).join(""); }

  /* ---------- game 2: the puppet theatre; the stage is 520 x 170 at (40, 40), its floor y = 156 ---------- */
  var XL83 = [104, 300, 496], YL83 = 272;
  function psk83(t) { return t ? sky82(t, 520, 172, 124) : R30(0, 0, 520, 172, 0, "#DCE3EC") + cld65(110, 40, 0.5, "#fff") + cld65(270, 56, 0.6, "#fff") + cld65(430, 36, 0.5, "#fff") + '<path d="M0 138 Q130 114 260 124 T520 120 V172 H0Z" fill="#B9CDA8"' + s19("#7F9A6C", 3.4) + "/>"; }
  function thf83(h) {
    return R30(0, 0, 600, 330, 0, "#3A2140") + R30(18, 12, 564, 210, 12, "#C98A45", "#5A3410", 6) + svw83(40, 38, 520, 172, h, "0 0 520 172") + R30(40, 38, 520, 172, 0, "none", "#5A3410", 5) + '<path d="M40 38 H74 Q70 110 50 160 L40 210Z M560 38 H526 Q530 110 550 160 L560 210Z" fill="#D9334F"' + s19(K19, 4) + '/><path d="M34 34 H566 V50 ' + Array(19).join("q-14.780 14 -29.560 0 ") + 'Z" fill="#D9334F"' + s19(K19, 4) + "/>";
  }
  function dsk83() { return R30(8, 224, 584, 112, 14, "#7A4A8C", K19, 5) + [104, 300, 496].map(function (x) { return R30(x - 78, 230, 156, 14, 7, "#4A2A5A"); }).join(""); }
  // the little paper train, it looks to the right; h sits in the wagon
  function trn83(h, run) { function wh(x, r) { return gAt(x, -r, 1, '<g class="' + (run ? "whl70" : "") + '"><circle r="' + r + '" fill="#2A3350"' + s19(K19, 3.4) + '/><path d="M' + -(r - 4) + " 0 H" + (r - 4) + " M0 " + -(r - 4) + " V" + (r - 4) + '"' + s19("#C9D2E3", 3) + "/></g>"); } return (h || "") + '<path d="M-6 -14 H34"' + s19(K19, 6) + "/>" + R30(-76, -44, 74, 32, 5, "#2F9FE0", K19, 4) + wh(-58, 11) + wh(-20, 11) + R30(30, -58, 34, 46, 4, "#E5324E", K19, 4) + R30(36, -52, 20, 18, 3, "#CDEEFF", K19, 3) + R30(62, -40, 44, 28, 6, "#E5324E", K19, 4) + '<path d="M84 -40 V-58 H78 L74 -66 H100 L96 -58 H92 V-40Z" fill="#FFC93C"' + s19(K19, 4) + "/>" + wh(46, 12) + wh(88, 11); }
  function bed83() { return R30(-54, -76, 108, 76, 10, "#A8692F", "#5A3410", 5) + R30(-38, -64, 76, 32, 12, "#fff", "#8A96B0", 3.4) + svw83(-50, -108, 100, 82, gAt(0, 20, 0.62, ber82("stand", { night: 1, face: "shut" }))) + '<path d="M-58 -34 Q-30 -46 0 -40 Q30 -46 58 -34 V4 H-58Z" fill="#7CC4EE"' + s19("#174A74", 4.500) + '/><path d="M-57 -22 Q0 -34 57 -22"' + s19("#fff", 6) + ' fill="none"/>'; }
  function edb83() { return bed70({}); }

  /* ---------- game 3: two houses at sunset, the park far away between them ---------- */
  var XW83 = [112, 488], YW83 = 128;
  function set83() { return R30(0, 0, 600, 330, 0, "#FF9E6B") + R30(0, 0, 600, 70, 0, "#C77BA8") + R30(0, 70, 600, 60, 0, "#F0868A") + '<circle cx="300" cy="186" r="46" fill="#FFE27A"' + s19("#FFC04D", 6) + '/><path d="M-10 226 Q300 172 610 226 V340 H-10Z" fill="#7FA65E"' + s19("#4F7A3C", 4) + "/>" + gAt(300, 214, 0.5, prk70()) + R30(-10, 246, 620, 90, 0, "#B9A8B8", "#7E6C86", 4); }
  function map83() { return '<path d="M-50 -30 L-17 -36 L17 -30 L50 -36 V30 L17 36 L-17 30 L-50 36Z" fill="#FFF3D6"' + s19(K19, 4) + '/><path d="M-17 -36 V30 M17 -30 V36"' + s19("#D9B98A", 3) + '/><path d="M-40 20 Q-24 -6 -2 6 T34 -12"' + s19("#2F7FD9", 5) + ' fill="none"/><path d="M26 -24 l14 14 M40 -24 l-14 14"' + s19("#E5324E", 6) + '/><circle cx="-32" cy="-14" r="8" fill="#4FAE58"' + s19("#1F6B33", 3) + "/>"; }
  function whl83() { return '<g transform="scale(.76) translate(-540 -165)">' + whe82(0) + "</g>"; }
  // house i with its window: v = who is in it (html), k = "where" (a map) or "when" (the wheel), on: the window is lit; st: a picture that sticks on the map or the wheel
  function hou83(i, v, k, on, st, bag) {
    var x = XW83[i], C = i ? ["#CFE8C4", "#3E9B5B"] : ["#FFD9A0", "#D9583A"];
    return R30(x - 100, 44, 200, 206, 3, C[0], K19, 5) + '<path d="M' + (x - 118) + " 50 L" + (x - 84) + " 8 H" + (x + 84) + " L" + (x + 118) + ' 50Z" fill="' + C[1] + '"' + s19(K19, 5) + "/>" + R30(x - 74, 64, 148, 100, 5, on ? "#FFE98A" : "#8FB4DE", on ? "#F59A1C" : K19, on ? 8 : 5) + svw83(x - 70, 68, 140, 92, v + (bag ? gAt(x + (i ? -44 : 44), 160, 0.8, bag83()) : "")) + '<path d="M' + (x - 84) + " 166 H" + (x + 84) + '"' + s19(K19, 14) + '/><path d="M' + (x - 83) + " 166 H" + (x + 83) + '"' + s19("#fff", 7) + "/>" + gAt(x, 211, k === "where" ? 0.98 : 0.8, k === "where" ? map83() : whl83()) + (st ? gAt(x + 4, 212, 0.62, '<g transform="rotate(-12)">' + pic82(st) + "</g>") : "");
  }
  function bag83() { return '<path d="M-10 -44 Q-10 -56 0 -56 Q10 -56 10 -44" fill="none"' + s19(K19, 5) + "/>" + R30(-22, -46, 44, 46, 9, "#E5324E", K19, 4) + R30(-14, -24, 28, 18, 5, "#FFC93C", K19, 3.4); }
  function bus83(w, v) { return gAt(XW83[w === "monkey" ? 0 : 1], w === "monkey" ? 196 : 160, w === "monkey" ? 1.06 : 1.24, w === "monkey" ? wal83(v || "stand", w) : '<g transform="scale(-1 1)">' + (v === "clap" ? '<g class="bob6v">' + dck62({ laugh: 1 }) + "</g>" : dck62({})) + "</g>"); }
  // the dog with the card in its mouth, the feet at (0, 0)
  function dog83(w, run) { var q = qud46("dog", { run: run, collar: "#E5324E" }); /* it waits: the legs stand still */ return (run ? q : q.replace(/class="lg21[^"]*"/g, "")) + (w ? '<path d="M52 -48 L84 -62"' + s19(K19, 4) + "/>" + gAt(108, -52, 0.84, pic82(w)) : ""); }

  /* ---------- game 4: the dark park, three paper lanterns on a string ---------- */
  var XN83 = [226, 375, 524], YN83 = 116, DRK83 = "#14204A";
  function lan83(w, on) { var c = on === 0 ? "#3B4570" : on === 2 ? "#FFE14D" : "#FFF3D6"; return '<path d="M0 -92 V-58"' + s19("#C98A45", 4) + "/>" + R30(-26, -68, 52, 13, 5, "#E5324E", K19, 4) + R30(-26, 53, 52, 11, 5, "#E5324E", K19, 4) + '<path d="M-6 64 V78 M6 64 V78"' + s19("#FFC93C", 4) + "/>" + R30(-73, -57, 146, 112, 26, c, K19, 5) + pic82(w, on === 0 ? 0.9 : 1.02, { c: c }) /* the light is out, but the picture the voice talks about can be seen */; }
  function lit83(x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#4C8A5C"/>'; }
  // the three parts of the park: 0 the table with the cake, 1 the band, 2 the guests
  function prt83(j, v) {
    if (j === 0) return gAt(238, 322, 0.8, tab82("#FF8FA8") + gAt(0, -53, 0.86, cak82()));
    if (j === 1) return gAt(338, 322, 0.86, wal83(v || "stand", "monkey")) + gAt(338, 326, 0.62, tng80("drum")) + gAt(400, 322, 0.86, per80("rabbit", "hold", { h: acc83() }));
    return gAt(468, 324, 0.68, ber82("stand", v ? { L: [-50, -96], R: [50, -96] } : {})) + gAt(526, 326, 0.8, dck62(v ? { laugh: 1 } : {})) + gAt(570, 326, 0.66, who68("dog", {}));
  }
  // n parts are lit; eyes: 0 shut, 1 open, 2 empty hole
  function drk83(n, eyes, v) { var j, h = prk82("night", { eyes: eyes, notab: 1 }) + '<path d="M150 34 Q375 14 604 34"' + s19("#C98A45", 4) + ' fill="none"/>', E = [[238, 318, 58, 22], [368, 318, 72, 22], [520, 318, 84, 22]]; for (j = 0; j < 3; j++) h += j < n ? lit83(E[j][0], E[j][1], E[j][2], E[j][3]) + prt83(j, v) : shd80(prt83(j), DRK83); return h; }
  // a few beats of the big drum, claps, and a plucked string
  var MU83 = 0;
  function mus83(n, len) { var me = ++MU83, my = run, i = 0, M = [587, 587, 698, 587, 784, 698, 587, 523]; (function t() { if (me !== MU83 || my !== run || i > len) return; if (!FAST && !paused) { var c = ac(), k = i % 4; if (k !== 2) { bz(k ? 185 : 92, 0, 0.16, "sine", k ? 0.3 : 0.5); } if (n > 1) bz(M[i % 8], 0, 0.1, "sawtooth", 0.07); if (n > 2 && c && k % 2) hit4(c, c.destination, c.currentTime, "bandpass", 1500, 0.07, 0.3); } i++; later(t, T(k0(i))); })(); function k0(i) { return i % 2 ? 230 : 150; } }
  SFX.owl83 = function () { [[392, 0, 0.3], [392, 0.5, 0.16], [370, 0.7, 0.5]].forEach(function (n) { bz(n[0], n[1], n[2], "sine", 0.24); }); };
