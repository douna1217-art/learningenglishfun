  /* ================= K level 14: who + does what = a sentence. The Wrong Book, shared art (prefix 102) =================
     needs everything up to kd/soup.js. Builders wear orange overalls, so every head fits every body.
     Colours: B102 blue = who, O102 orange = does what.
     Sounds: SFX.who102 high note, SFX.doe102 low note, SFX.cho102 both together, SFX.cra102 crackle, SFX.ham102 hammer, SFX.tel102 telephone, SFX.cli102 click, SFX.win102 wind, SFX.flp102 paper; Duck's sneeze: SFX.ach99(0)
     hed102(who, o): a head, its neck at (0, 0): bear frog rabbit monkey duck; o: shut, op (mouth open), sad, still, red (Duck's red nose)
     bod102(job, i, o): body + arms + tool of frame i 0..3, feet at (0, 0), neck at (0, -62). Jobs J102: carry dig nails climb wall rope door key paint lamp sweep window cake flag open; jump sing sleep; stand, grab, phone, point, wave
       o.boots (red), o.rx, o.ry: where the rope of "rope" goes to (from the feet); o.u 0..1: how far the door is painted (paint), the window open (window), the door open (open)
     wrk102(who, job, o): head + body, moves by itself; o.still, o.t; about 130 high
     pag102(who, job, o): a page of the plan, middle (the cut at the neck) at (0, 0), 160 wide, 116 above, 88 below; who or job "" = this half is missing; o.col 1: blue and orange, o.still, o.q: a "?" in the missing half, o.gap: distance between the halves
     hlf102(0|1, name, o): only one half, middle of the piece at (0, 0), 160 x 116 (who) or 160 x 88 (job)
     rol102(k): a closed white paper roll, middle at (0, 0), 92 x 34
     sig102(0|1, k): the sign, middle at (0, 0): 0 a round face (who), 1 a hand with a hammer (does what)
     bok102(k, o): the red book, bottom middle at (0, 0), 84 x 104: k 0 plan (hammer), 1 "Get well, Duck!" (heart), o.open
     boo102(o): Duck's red rain boots, 60 wide, bottom at (0, 0), o.feather.    tel102(o): the red telephone
     thr102(n, o): the big tree with the house, trunk at (0, 0), about 300 wide, 330 high; n = how much stands: 0 only the tree, 1 wood, 2 post, 3 nails and ladder, 4 walls, 5 roof, 6 door, 7 key, 8 paint, 9 lamp, 10 clean, 11 window open, 12 flag.
       Floors FL102 = y of the three floors (-64, -142, -220); o.lit: evening light, o.door 0..1 open
     yrd102(o): the meadow 600 x 330, ground from y = 262, o.t "morning" | "day" | "eve" | "night"; o.n: tree house at x = 452 with stage n, scale o.k (0.92); o.h
     bdr102(o): Duck's bedroom 600 x 330; o.n stage in the window; o.t; o.f face of Duck "" | "sad" | "op" | "shut", o.red; o.phone; o.el 0: without Elephant and Mouse; o.boots 0: no boots; o.back: Duck turns round, the paper is on its back; o.h */
  var B102 = "#2F7FD9", O102 = "#F08A24", OD102 = "#B85C0A", FL102 = [-64, -142, -220];
  var J102 = ["carry", "dig", "nails", "climb", "wall", "rope", "door", "key", "paint", "lamp", "sweep", "window", "cake", "flag", "open", "jump", "sing", "sleep"];
  SFX.who102 = function () { bz(784, 0, 0.22, "triangle", 0.3); bz(1568, 0, 0.12, "sine", 0.12); };
  SFX.doe102 = function () { bz(262, 0, 0.26, "triangle", 0.4); bz(131, 0, 0.26, "sine", 0.3); };
  SFX.cho102 = function () { [262, 392, 523, 784].forEach(function (f, i) { bz(f, i * 0.05, 0.5, "triangle", 0.24); }); };
  SFX.cra102 = function () { for (var i = 0; i < 22; i++) bz(300 + (i * 733) % 2300, i * 0.035 + (i % 3) * 0.006, 0.014, "square", 0.09); };
  SFX.ham102 = function () { [0, 0.26, 0.52].forEach(function (t) { bz(190, t, 0.06, "square", 0.2); bz(1250, t, 0.03, "square", 0.1); }); };
  SFX.tel102 = function () { for (var j = 0; j < 2; j++) for (var i = 0; i < 14; i++) bz(i % 2 ? 1046 : 1318, j * 0.95 + i * 0.04, 0.035, "triangle", 0.2); };
  SFX.cli102 = function () { bz(900, 0, 0.02, "square", 0.25); bz(420, 0.05, 0.04, "square", 0.2); };
  SFX.win102 = function () { for (var i = 0; i < 16; i++) bz(240 + 130 * Math.sin(i * 0.5), i * 0.07, 0.1, "sine", 0.13); };
  SFX.flp102 = function () { for (var i = 0; i < 6; i++) bz(700 + i * 210, i * 0.022, 0.016, "square", 0.07); };
  // a limb: outline and colour
  function lim102(d, c, w, k) { return '<path d="' + d + '" fill="none"' + s19(k || K19, w + 7) + '/><path d="' + d + '" fill="none"' + s19(c, w) + "/>"; }
  function hed102(w, o) {
    o = o || {}; var s, e, m;
    if (w === "bear") return gAt(0, 66, 0.86, hed99("bear", o, 1));
    if (w === "duck") return gAt(0, 59, 1.16, hed99("duck", o, 1));
    if (w === "frog") return gAt(0, 48, 1.06, hed99("frog", o, 1));
    e = [-10, 10].map(function (x) { return o.shut ? '<path d="M' + (x - 6) + ' -30 q6 6 12 0" fill="none"' + s19(K19, 3.2) + "/>" : '<circle cx="' + x + '" cy="-30" r="4.600" fill="#1E2A4A"/><circle cx="' + (x + 1.6) + '" cy="-31.600" r="1.600" fill="#fff"/>'; }).join("");
    m = o.op ? '<ellipse cy="-11" rx="6" ry="5.500" fill="#8E2415"' + s19(K19, 2.4) + "/>" : '<path d="M-7 ' + (o.sad ? -9 : -14) + " q7 " + (o.sad ? -6 : 7) + ' 14 0" fill="none"' + s19(K19, 3) + "/>";
    if (w === "rabbit") s = '<path d="M-8 -46 Q-24 -86 -12 -90 Q0 -88 -1 -48Z M8 -46 Q24 -86 12 -90 Q0 -88 1 -48Z" fill="#EDE8E4"' + s19("#6B5F58", 4.4) + '/><path d="M-10 -54 Q-16 -78 -11 -80 M10 -54 Q16 -78 11 -80" fill="none"' + s19("#F7A8BC", 5) + '/><ellipse cy="-26" rx="29" ry="26" fill="#EDE8E4"' + s19("#6B5F58", 4.4) + "/>" + e + '<path d="M-5 -22 H5 L0 -17Z" fill="#E07A8E"' + s19("#E07A8E", 2) + "/>" + m + (o.op ? "" : R30(-4, -9, 8, 7, 1.5, "#fff", "#6B5F58", 2)) + '<circle cx="-19" cy="-18" r="4" fill="#F9C9D4"/><circle cx="19" cy="-18" r="4" fill="#F9C9D4"/>';
    else s = '<path d="M-3 -52 Q-6 -66 8 -64" fill="none"' + s19("#4A2612", 5) + '/><circle cx="-29" cy="-28" r="11" fill="#F6CFA0"' + s19("#4A2612", 4.4) + '/><circle cx="29" cy="-28" r="11" fill="#F6CFA0"' + s19("#4A2612", 4.4) + '/><ellipse cy="-27" rx="28" ry="26" fill="#A5633A"' + s19("#4A2612", 4.4) + '/><path d="M0 -40 Q-10 -48 -20 -39 Q-25 -27 -17 -21 Q-20 -6 0 -5 Q20 -6 17 -21 Q25 -27 20 -39 Q10 -48 0 -40Z" fill="#F6CFA0"/>' + e + '<path d="M-3 -21 h0.1 M3 -21 h0.1"' + s19("#4A2612", 3.4) + "/>" + m;
    return s;
  }
  function pnt102(x, y, w, h, u, o) { o = o || {}; return R30(x, y, w, h, 5, "#D9A066", K19, 4.4) + (u > 0 ? R30(x + 2, y + 2, w - 4, (h - 4) * u, 3, "#E5324E") : "") + '<circle cx="' + (x + w * 0.5) + '" cy="' + (y + h * 0.27) + '" r="' + w * 0.18 + '" fill="#BDE7FF"' + s19(K19, 3) + "/>" + (o.nk ? "" : '<circle cx="' + (x + (o.l ? w - 8 : 8)) + '" cy="' + (y + h * 0.58) + '" r="3.600" fill="#FFD23F"' + s19(K19, 2) + "/>"); }
  function lan102(o) { return '<path d="M-9 0 Q0 -16 9 0" fill="none"' + s19(K19, 3.4) + "/>" + (o && o.lit ? '<circle cy="16" r="26" fill="#FFF3A8"/>' : "") + R30(-13, 0, 26, 7, 3, "#C9503C", K19, 3) + R30(-10, 7, 20, 20, 3, o && o.off ? "#E3E8F0" : "#FFE070", K19, 3) + R30(-13, 27, 26, 7, 3, "#C9503C", K19, 3); }
  function flg102(c) { return '<path d="M0 0 V-52"' + s19(K19, 5) + '/><path d="M2 -50 L38 -40 L2 -28Z" fill="' + (c || "#FFD23F") + '"' + s19(K19, 3.6) + "/>"; }
  function cak102() { return R30(-26, -20, 52, 20, 4, "#FFE3B8", K19, 3.6) + '<path d="M-26 -20 H26 V-13 q-6 7 -13 0 q-6 7 -13 0 q-6 7 -13 0 q-7 7 -13 0Z" fill="#FF9DC0"' + s19(K19, 3) + '/><path d="M-12 -21 V-32 M0 -21 V-32 M12 -21 V-32"' + s19("#8FD6FA", 4) + '/><path d="M-12 -36 v-1 M0 -36 v-1 M12 -36 v-1"' + s19("#FFB52E", 6) + '/><path d="M-34 1 H34"' + s19(K19, 6) + '/><path d="M-33 1 H33"' + s19("#fff", 2.4) + "/>"; }
  function key102() { return '<circle cx="0" cy="-12" r="11" fill="none"' + s19(K19, 11) + '/><path d="M0 0 V28 M0 18 h9 M0 27 h9"' + s19(K19, 10) + '/><circle cx="0" cy="-12" r="11" fill="none"' + s19("#FFD23F", 5) + '/><path d="M0 0 V28 M0 18 h9 M0 27 h9"' + s19("#FFD23F", 4.6) + "/>"; }
  function bot102(x, k) { return '<path d="M' + (x - 7) + " -26 H" + (x + 7) + " V-10 H" + (x + (k < 0 ? 7 : 16)) + " V1 H" + (x - (k < 0 ? 16 : 7)) + ' V-10 H' + (x - 7) + 'Z" fill="#E5324E"' + s19(K19, 3.6) + '/><path d="M' + (x - 6) + " -22 H" + (x + 6) + '"' + s19("#fff", 3) + "/>"; }
  function bod102(j, i, o) {
    o = o || {}; i = i || 0; var C = O102, D = OD102, W = ["#fff", 0], up = [0, 1, 0, -1][i], tk = i % 2, y = 0, A = [-34, -22], B = [34, -22], L = [0, 0], bk = "", ft = "", ht = "", nl = 0, u = o.u;
    if (j === "carry") { L = [[-7, 0], [0, 0], [0, -7], [0, 0]][i]; A = [-30, -36]; B = [30, -36]; ft = R30(-76, -46, 152, 17, 4, "#D9A066", K19, 4.4) + '<path d="M-64 -38 H-20 M6 -38 H58"' + s19("#B97F45", 2.4) + "/>"; }
    else if (j === "grab") { A = [-20, -50 + up * 2]; B = [22, -50 - up * 2]; }
    else if (j === "dig") { var dx = [0, 6, 12, 6][i], dy = [0, 6, 0, -8][i]; A = [16 + dx * 0.3, -44 + dy]; B = [36 + dx * 0.5, -24 + dy]; bk = '<path d="M36 3 Q58 -22 82 3Z" fill="#8A5A34"' + s19(K19, 4) + "/>"; ft = '<path d="M' + (12 + dx * 0.3) + " " + (-54 + dy) + " L" + (48 + dx) + " " + (-4 + dy) + '"' + s19(K19, 10) + '/><path d="M' + (12 + dx * 0.3) + " " + (-54 + dy) + " L" + (48 + dx) + " " + (-4 + dy) + '"' + s19("#D9A066", 5) + '/><path d="M' + (38 + dx) + " " + (-8 + dy) + " l14 -9 l10 14 q-2 12 -12 10Z" + '" fill="#AEB9CC"' + s19(K19, 4) + "/>" + (i === 3 ? '<circle cx="72" cy="-26" r="4" fill="#8A5A34"/><circle cx="82" cy="-18" r="3" fill="#8A5A34"/>' : ""); }
    else if (j === "nails") { L = [[-7, 0], [0, 0], [0, -7], [0, 0]][i]; A = [-24, -30]; B = [24, -30]; ft = '<path d="M-14 -44 v-12 M-5 -44 v-15 M4 -44 v-12 M13 -44 v-15 M-18 -57 h8 M-9 -60 h8 M0 -57 h8 M9 -60 h8"' + s19("#6E7A92", 4) + "/>" + R30(-24, -44, 48, 26, 4, "#8FD6FA", K19, 4.4) + '<path d="M-6 -36 h12 M0 -36 V-24"' + s19(K19, 4) + "/>"; }
    else if (j === "climb") { L = [[-12, 0], [-6, 0], [0, -12], [0, -6]][i]; A = [-30, -58 + (i < 2 ? -6 : 4)]; B = [30, -58 + (i < 2 ? 4 : -6)]; if (!o.nl) { bk = lad102(-116, 14); ft = lad102(-52, 4, 1); } }
    else if (j === "wall") { A = [-30, -26]; B = [[42, -66], [48, -50], [50, -44], [46, -60]][i]; bk = [0, 1, 2].map(function (q) { return R30(56, -20 - q * 21, 40, 20, 2, q % 2 ? "#E8B77C" : "#D9A066", K19, 4); }).join(""); ft = gAt(B[0], B[1], 1, '<g transform="rotate(' + [-38, 12, 26, -14][i] + ')"><path d="M0 14 V-22"' + s19(K19, 10) + '/><path d="M0 14 V-22"' + s19("#D9A066", 5) + "/>" + R30(-9, -34, 24, 14, 3, "#8C97AC", K19, 3.6) + "</g>") + (i === 2 ? '<path d="M66 -66 l5 -8 M74 -62 l9 -5"' + s19("#E08A00", 4) + "/>" : ""); }
    else if (j === "rope") { var rx = o.rx == null ? 78 : o.rx, ry = o.ry == null ? -64 : o.ry, a = [16, -40], b = [38, -46]; if (tk) { a = [10, -34]; b = [32, -44]; } A = a; B = b; bk = ""; ft = lim102("M-34 2 Q-20 -10 " + a[0] + " " + a[1] + " L" + b[0] + " " + b[1] + " L" + rx + " " + ry, "#F1D9A8", 3.4, "#8A5628"); L = tk ? [0, 0] : [-4, 0]; }
    else if (j === "door") { L = [[-7, 0], [0, 0], [0, -7], [0, 0]][i]; A = [-6, -34]; B = [30, -54]; bk = ""; ft = pnt102(8, -82, 46, 80, 0); A = [10, -28]; B = [52, -44]; }
    else if (j === "key") { B = [40, -50 + up * 2]; ft = gAt(44, -62 + up * 2, 0.86, key102()) + '<path d="M64 -78 l7 -7 M68 -64 h9 M26 -84 l-4 -6"' + s19("#FFB52E", 4) + "/>"; }
    else if (j === "paint") { var py = [-56, -40, -24, -40][i]; B = [44, py]; bk = pnt102(54, -82, 44, 82, u == null ? [0.45, 0.62, 0.8, 0.62][i] : u, { nk: 1 }) + R30(-56, -20, 24, 20, 3, "#8C97AC", K19, 3.6) + '<path d="M-56 -20 H-32"' + s19("#E5324E", 6) + "/>"; ft = '<path d="M38 ' + (py + 4) + " L56 " + (py - 4) + '"' + s19(K19, 10) + '/><path d="M38 ' + (py + 4) + " L56 " + (py - 4) + '"' + s19("#D9A066", 5) + "/>" + R30(55, py - 13, 12, 18, 3, "#E5324E", K19, 3.4); }
    else if (j === "lamp") { B = [42, -72 + up * 1.5]; A = [-30, -26]; bk = '<path d="M20 -108 H92 M52 -108 v10" fill="none"' + s19(K19, 9) + '/><path d="M21 -108 H91" ' + s19("#D9A066", 4) + "/>"; ft = gAt(52, -86 + up * 1.5, 1.12, lan102({ lit: 1 })); }
    else if (j === "sweep") { var sx = [-8, 6, 20, 6][i]; A = [2 + sx * 0.3, -46]; B = [22 + sx * 0.5, -30]; ft = '<path d="M' + (-6 + sx * 0.2) + " -60 L" + (36 + sx) + ' -14"' + s19(K19, 9) + '/><path d="M' + (-6 + sx * 0.2) + " -60 L" + (36 + sx) + ' -14"' + s19("#D9A066", 4) + '/><path d="M' + (28 + sx) + " -18 l13 -6 l17 22 h-26Z" + '" fill="#FFD23F"' + s19(K19, 3.6) + "/>" + (tk ? '<circle cx="' + (68 + sx) + '" cy="-6" r="5" fill="#D8CDBD"/><circle cx="' + (78 + sx) + '" cy="-14" r="4" fill="#D8CDBD"/>' : ""); }
    else if (j === "window") { var op = u == null ? [0, 0.5, 1, 0.5][i] : u; B = [48 - op * 4, -46]; bk = R30(52, -82, 46, 52, 4, "#BDE7FF", K19, 5) + (op > 0.6 ? '<circle cx="82" cy="-66" r="7" fill="#FFD23F"/>' : "") + R30(98 - (1 - op) * 23, -82, 23 - op * 15 + 1, 52, 2, "#5FBF6A", K19, 4) + R30(52 - op * 4, -82, 23 - op * 15 + 1, 52, 2, "#5FBF6A", K19, 4); }
    else if (j === "cake") { L = [[-7, 0], [0, 0], [0, -7], [0, 0]][i]; A = [-26, -28]; B = [26, -28]; ft = gAt(0, -32, 1, cak102()); }
    else if (j === "flag") { B = [40, -50]; A = [-28, -26]; ft = gAt(46, -28 + up, 1.05, flg102()); }
    else if (j === "open") { var q = u == null ? 0.7 : u; B = [50 - q * 8, -36]; bk = R30(46, -92, 54, 92, 4, q > 0.2 ? "#FFF3C8" : "#8A5628", K19, 5) + '<path d="M' + (100 - 50 * (1 - q) - 0) + " " + (-90 + q * 0) + " L100 -90 V-1 L" + (100 - 50 * (1 - q)) + " " + (q * 7) + 'Z" fill="#E5324E"' + s19(K19, 4) + "/>"; bk = R30(46, -92, 54, 92, 4, "#FFF3C8", K19, 5) + '<path d="M48 -90 L' + (98 - q * 34) + " " + (-90 - q * 6) + " V" + (q * 6) + ' L48 -1Z" fill="#E5324E"' + s19(K19, 4) + '/><circle cx="' + (90 - q * 32) + '" cy="-40" r="4" fill="#FFD23F"' + s19(K19, 2) + "/>"; B = [88 - q * 32, -38]; }
    else if (j === "jump") { y = [0, -14, -22, -10][i]; A = [-34, -74]; B = [34, -74]; L = i ? [-6, -6] : [0, 0]; nl = 1; bk = '<path d="M-22 2 H22"' + s19("#C9D2E3", 5) + "/>"; }
    else if (j === "sing") { B = [12, -58]; A = [-32, -40 + up * 5]; ft = '<path d="M12 -48 L15 -62"' + s19(K19, 9) + '/><circle cx="16" cy="-68" r="8" fill="#5A6478"' + s19(K19, 3.4) + "/>" + not99(52, -62 + up * 4, "#C2255C") + not99(-54, -70 - up * 4, "#1D6FB8"); }
    else if (j === "phone") { B = [30, -78]; ft = lim102("M24 -92 Q38 -84 32 -66", "#E5324E", 9); }
    else if (j === "point") { B = [58, -54 + up]; }
    else if (j === "wave") { B = [44 + up * 5, -84]; }
    if (j === "sleep") return '<path d="M-34 -60 Q-44 0 -30 2 H30 Q44 0 34 -60 Q0 -48 -34 -60Z" fill="#6EA5E8"' + s19(K19, 4.4) + '/><path d="M-34 -58 Q0 -46 34 -58"' + s19("#fff", 7) + ' fill="none"/><circle cx="-14" cy="-30" r="5" fill="#FFD23F"/><circle cx="14" cy="-18" r="5" fill="#FFD23F"/><circle cx="12" cy="-38" r="5" fill="#FFD23F"/>' + txt80("z", 52, -56 + up * 3, 26, B102) + txt80("z", 68, -74 + up * 3, 19, B102);
    var leg = [0, 1].map(function (q) { var m = q ? 1 : -1, x = 11 * m, d = L[q]; return lim102("M" + x + " -24 V" + (-8 + d), C, 12, D) + (o.boots || j === "open" ? gAt(0, d, 1, bot102(x, m)) : '<ellipse cx="' + (x + m * 4) + '" cy="' + (-3 + d) + '" rx="13" ry="6.500" fill="#7A4A26"' + s19(K19, 3.6) + "/>"); }).join("");
    function arm(m, h) { var x = 19 * m, ex = (x + h[0]) / 2 + m * 8, ey = (-54 + h[1]) / 2 + (h[1] < -54 ? 4 : 6); return lim102("M" + x + " -54 Q" + ex + " " + ey + " " + h[0] + " " + h[1], C, 10, D) + '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="7.500" fill="#fff"' + s19(K19, 3.4) + "/>"; }
    var bd = '<path d="M-20 -64 H20 Q28 -40 24 -20 Q0 -12 -24 -20 Q-28 -40 -20 -64Z" fill="' + C + '"' + s19(D, 4.4) + '/>' + R30(-13, -48, 26, 17, 4, "#FFC27A", D, 3) + '<circle cx="-13" cy="-56" r="2.600" fill="#FFD23F"/><circle cx="13" cy="-56" r="2.600" fill="#FFD23F"/>';
    return (nl ? bk : "") + '<g transform="translate(0 ' + y + ')">' + (nl ? "" : bk) + leg + bd + (j === "climb" ? ft + arm(-1, A) + arm(1, B) : ft + arm(-1, A) + arm(1, B)) + "</g>";
  }
  // a ladder from y a to y b; its rungs every 26; o: only the rungs and rails in front of the body
  function lad102(a, b, o) { var s = lim102("M-31 " + a + " V" + b + " M31 " + a + " V" + b, "#E8B77C", 6, "#8A5628"), y; for (y = b - 12; y > a + 6; y -= 26) s += lim102("M-29 " + y + " H29", "#F1CB95", 4, "#8A5628"); return s; }
  var DY102 = { jump: [0, -14, -22, -10] };
  function wrk102(w, j, o) {
    o = o || {}; var q = {}, k; for (k in o) q[k] = o[k]; if (j === "sleep") q.shut = 1; if (j === "sing") q.op = 1; if (j === "phone" && o.op == null) q.op = 1;
    function one(i) { return (j === "sleep" && w ? R30(-44, -112, 88, 62, 24, "#fff", K19, 4) : "") + (j ? bod102(j, i, o) : "") + (w ? gAt(0, -60 + (j === "jump" ? DY102.jump[i] : 0), 1, hed102(w, q)) : "") + (j === "sing" ? '<path d="M12 -48 L15 -58"' + s19(K19, 9) + '/><circle cx="16" cy="-62" r="8" fill="#5A6478"' + s19(K19, 3.4) + "/>" : ""); }
    if (o.still) return one(o.still === 2 ? 2 : 0); if (j === "stand" || !j) return one(0);
    return fr74([0, 1, 2, 3], o.t || { jump: 0.8, sleep: 2.4, sweep: 0.9, climb: 0.8, sing: 1 }[j] || 1, o.off, function (z, i) { return one(i); });
  }
  function hlf102(k, n, o) {
    o = o || {}; var c = o.col ? (k ? "#FFE3C2" : "#D6E8FF") : "#fff", e = o.col ? (k ? O102 : B102) : K19;
    if (!k) return '<path d="M-80 58 V-46 Q-80 -58 -68 -58 H68 Q80 -58 80 -46 V58 l-16 -6 l-16 6 l-16 -6 l-16 6 l-16 -6 l-16 6 l-16 -6 l-16 6 l-16 -6Z" fill="' + c + '"' + s19(e, 5) + "/>" + gAt(0, 54, 1.04, hed102(n, o));
    var u = '<path d="M-80 -44 l16 -6 l16 6 l16 -6 l16 6 l16 -6 l16 6 l16 -6 l16 6 l16 -6 l16 6 V32 Q80 44 68 44 H-68 Q-80 44 -80 32Z" fill="' + c + '"' + s19(e, 5) + "/>", x = { carry: 0, nails: 0, cake: 0, climb: 0, jump: 0, sing: 0, sleep: -8, sweep: -20, dig: -20, rope: -16, door: -16, key: -14, flag: -22, paint: -24, window: -28 }[n]; if (x == null) x = -32;
    return u + gAt(x, 34, 0.88, o.still ? bod102(n, o.still === 2 ? 2 : 0, { u: o.u, rx: 88, ry: -52 }) : fr74([0, 1, 2, 3], 1, 0, function (z, i) { return bod102(n, i, { u: o.u, rx: 88, ry: -52 }); }));
  }
  function pag102(w, j, o) {
    o = o || {}; var g = (o.gap || 0) / 2, q = function (y, h) { return R30(-80, y, 160, h, 10, "#E6EBF3", "#B4BFD0", 4) + (o.q ? txt80("?", 0, y + h / 2 + 24, 66, "#7C8AA3") : ""); }, k, p = {}; for (k in o) p[k] = o[k]; if (j === "sleep") p.shut = 1; if (j === "sing") p.op = 1;
    return (w ? "" : q(-116, 112)) + (j ? "" : q(4, 84)) + (j ? gAt(0, 44 + g, 1, hlf102(1, j, p)) : "") + (w ? gAt(0, -58 - g, 1, hlf102(0, w, p)) : "");
  }
  function rol102() { return R30(-46, -15, 92, 30, 8, "#fff", K19, 5) + '<ellipse cx="42" cy="0" rx="8" ry="15" fill="#E6EBF3"' + s19(K19, 4.4) + '/><path d="M42 -5 q5 5 0 9" fill="none"' + s19(K19, 2.6) + "/>" + R30(-14, -17, 13, 34, 3, "#C9D2E3", K19, 3.4); }
  function sig102(k, z) { return gAt(0, 0, z || 1, '<circle r="30" fill="' + (k ? O102 : B102) + '"' + s19(K19, 5) + "/>" + (k ? '<g transform="rotate(24)"><path d="M0 17 V-9"' + s19(K19, 10) + '/><path d="M0 17 V-9"' + s19("#E8B77C", 5) + "/>" + R30(-14, -20, 28, 13, 3, "#E3E8F0", K19, 3.6) + "</g>" + '<circle cx="-4" cy="10" r="7.500" fill="#fff"' + s19(K19, 3.4) + "/>" : '<circle r="19" fill="#FFE3B8"' + s19(K19, 3.6) + '/><circle cx="-6" cy="-3" r="2.800" fill="#1E2A4A"/><circle cx="6" cy="-3" r="2.800" fill="#1E2A4A"/><path d="M-7 5 q7 7 14 0" fill="none"' + s19(K19, 3) + "/>")); }
  function bok102(k, o) {
    o = o || {}; var pic = k ? '<path d="M0 -34 Q-30 -56 -17 -71 Q-7 -80 0 -68 Q7 -80 17 -71 Q30 -56 0 -34Z" fill="#fff"' + s19(K19, 3.6) + "/>" : gAt(-3, -48, 1.05, '<g transform="rotate(30)"><path d="M0 24 V-12"' + s19(K19, 11) + '/><path d="M0 24 V-12"' + s19("#E8B77C", 5.5) + "/>" + R30(-17, -26, 34, 15, 4, "#E3E8F0", K19, 4) + "</g>");
    return R30(-38, -100, 84, 104, 5, "#fff", K19, 4.4) + R30(-44, -104, 84, 104, 6, "#D8263F", K19, 5) + '<path d="M-33 -102 V-2"' + s19("#9C1730", 5) + "/>" + gAt(3, 0, 1, pic) + (k ? txt80("Get well,", 3, -86, 14, "#fff") + txt80("Duck!", 3, -13, 17, "#fff") : "");
  }
  function boo102(o) { o = o || {}; return (o.feather ? '<path d="M18 -36 Q32 -66 44 -64 Q46 -46 24 -34" fill="#FFD84D"' + s19("#7A5A08", 3.4) + '/><path d="M22 -38 L38 -58"' + s19("#7A5A08", 2.4) + "/>" : "") + [-16, 16].map(function (x) { return '<path d="M' + (x - 11) + " -40 H" + (x + 11) + " V-16 Q" + (x + 24) + " -14 " + (x + 23) + " 0 H" + (x - 11) + 'Z" fill="#E5324E"' + s19(K19, 4.4) + '/><path d="M' + (x - 9) + " -33 H" + (x + 9) + '"' + s19("#fff", 4) + "/>"; }).join(""); }
  function tel102(o) { o = o || {}; var r = lim102("M-24 -34 Q0 -48 24 -34", "#E5324E", 9) + '<circle cx="-24" cy="-32" r="9" fill="#E5324E"' + s19(K19, 3.6) + '/><circle cx="24" cy="-32" r="9" fill="#E5324E"' + s19(K19, 3.6) + "/>"; return '<path d="M-26 0 L-16 -24 H16 L26 0Z" fill="#E5324E"' + s19(K19, 4.4) + '/><circle cy="-10" r="8" fill="#fff"' + s19(K19, 3.4) + "/>" + (o.off ? "" : r) + (o.ring ? '<path d="M-42 -40 l-10 -7 M-42 -26 h-12 M42 -40 l10 -7 M42 -26 h12"' + s19("#FFB52E", 5) + "/>" : ""); }
  function thr102(n, o) {
    o = o || {}; var F = FL102, s, i, wd = "#D9A066", w2 = "#E8B77C", lv = "#4FAE5B", ld = "#2F7D45", lt = o.lit;
    s = '<path d="M-20 4 Q-14 -120 -30 -250 H26 Q14 -120 22 4 Q40 6 44 10 H-44 Q-36 6 -20 4Z" fill="#9A6237"' + s19("#5B371B", 5) + "/>";
    s = [[0, -300, 62], [-84, -254, 50], [84, -254, 50], [-112, -186, 40], [112, -186, 40]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="' + lv + '"' + s19(ld, 6) + "/>"; }).join("") + '<ellipse cy="-236" rx="112" ry="66" fill="' + lv + '"/>' + s + '<path d="M-70 -226 q16 18 34 4 q18 16 36 2 q18 14 36 -2 q18 14 34 -4 V-290 H-70Z" fill="' + lv + '"/>';
    if (n === 1) for (i = 0; i < 4; i++) s += R30(-128 + i * 5, -14 - i * 13, 92, 12, 3, i % 2 ? w2 : wd, K19, 3.6);
    if (n >= 2) s += [-74, 74].map(function (x, q) { return n === 2 && !q ? "" : R30(x - 7, (n >= 3 ? F[2] : F[0] - 20), 14, (n >= 3 ? -F[2] : -F[0] + 20) + 4, 3, wd, K19, 4); }).join("");
    if (n >= 3) {
      if (n >= 4) s += R30(-70, F[0] - 66, 140, 66, 3, lt ? "#F2B65C" : w2, K19, 4.4) + '<path d="M-68 ' + (F[0] - 44) + " H68 M-68 " + (F[0] - 22) + ' H68"' + s19("#C08A50", 2.6) + "/>" + R30(-70, F[1] - 66, 140, 66, 3, lt ? "#F2B65C" : w2, K19, 4.4) + '<path d="M-68 ' + (F[1] - 44) + " H68 M-68 " + (F[1] - 22) + ' H68"' + s19("#C08A50", 2.6) + "/>";
      if (n >= 4) { var dr = n >= 6; s += R30(-52, F[0] - 60, 40, 60, 3, lt || o.door ? "#FFF3C8" : "#6B4423", K19, 4); if (dr) s += o.door ? '<path d="M-51 ' + (F[0] - 59) + " l-" + 22 * o.door + " -5 V" + (F[0] + 4) + " L-51 " + F[0] + 'Z" fill="#E5324E"' + s19(K19, 4) + "/>" : pnt102(-52, F[0] - 60, 40, 60, n >= 8 ? 1 : 0, { l: 1 }); s += R30(-22, F[1] - 54, 48, 38, 3, lt ? "#FFF3A8" : "#BDE7FF", K19, 4.4) + (n >= 11 ? R30(-34, F[1] - 54, 12, 38, 2, "#5FBF6A", K19, 3.6) + R30(26, F[1] - 54, 12, 38, 2, "#5FBF6A", K19, 3.6) : R30(-22, F[1] - 54, 24, 38, 2, "#5FBF6A", K19, 3.6) + R30(2, F[1] - 54, 24, 38, 2, "#5FBF6A", K19, 3.6)); }
      F.forEach(function (y, q) { s += R30(-94, y, 188, 11, 3, wd, K19, 4.4); });
      s += '<path d="M-90 -244 H90 M-90 -220 V-246 M-54 -220 V-244 M-18 -220 V-244 M18 -220 V-244 M54 -220 V-244 M90 -220 V-246"' + s19(K19, 8) + '/><path d="M-90 -244 H90 M-90 -220 V-246 M-54 -220 V-244 M-18 -220 V-244 M18 -220 V-244 M54 -220 V-244 M90 -220 V-246"' + s19(w2, 3.4) + "/>";
      s += gAt(70, 0, 0.62, lad102(-120, 6));
      if (n >= 5) s += R30(-82, -300, 9, 82, 2, wd, K19, 3.6) + R30(73, -300, 9, 82, 2, wd, K19, 3.6) + '<path d="M-108 -290 L0 -346 L108 -290Z" fill="#C9503C"' + s19(K19, 5) + '/><path d="M-60 -304 H60 M-32 -320 H32"' + s19("#A33A2A", 3) + "/>";
      if (n >= 9) s += '<path d="M8 ' + (F[0] - 58) + ' v6"' + s19(K19, 4) + "/>" + gAt(8, F[0] - 46, 0.62, lan102({ lit: 1 }));
      if (n >= 12) s += gAt(60, -238, 1.1, flg102()) + gAt(-66, -238, 1.1, flg102("#8FD6FA"));
    }
    return s;
  }
  function sky102(t) { return { morning: ["#CFEBFF", "#FFE9A8"], day: ["#A9DDFB", "#FFD23F"], eve: ["#F6B58A", "#FFE070"], night: ["#1B2450", "#FFF1B8"] }[t || "day"]; }
  function yrd102(o) {
    o = o || {}; var S = sky102(o.t), nt = o.t === "night", g = nt ? "#2F6B4C" : o.t === "eve" ? "#7FAE5B" : "#8ED06A";
    return R30(0, 0, 600, 330, 0, S[0]) + '<circle cx="78" cy="' + (o.t === "eve" ? 176 : 62) + '" r="28" fill="' + S[1] + '"/>' + (nt || o.t === "eve" ? "" : '<path d="M190 78 q-2 -22 20 -20 q10 -18 28 -6 q24 -4 20 18 q0 8 -8 8Z" fill="#fff"/>') + (nt ? [[160, 50], [250, 90], [330, 40], [560, 60], [40, 130]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#FFF1B8"/>'; }).join("") : "") + '<path d="M-4 222 Q150 176 320 224 T604 212 V332 H-4Z" fill="' + (nt ? "#28543F" : o.t === "eve" ? "#94B968" : "#A9DB80") + '"/><path d="M-4 262 Q300 246 604 262 V334 H-4Z" fill="' + g + '"' + s19(nt ? "#1E4B36" : "#5E9E48", 4) + "/>" + (o.n == null ? "" : gAt(o.x || 452, 286, o.k || 0.78, thr102(o.n, { lit: o.lit, door: o.door }))) + (o.h || "");
  }
  // Duck in bed: head, wing(s), blanket; o.back: from behind, with the lost half page
  function dib102(o) {
    o = o || {}; var K = s19("#7A5A08", 5), f = o.f || "", h;
    if (o.back) h = '<path d="M-3 -156 q-8 -16 4 -16 M3 -157 q0 -10 9 -11" fill="none"' + s19("#7A5A08", 4.4) + '/><path d="M-38 -30 Q-46 -84 -20 -94 H20 Q46 -84 38 -30Z" fill="#FFD84D"' + K + '/><circle cy="-124" r="32" fill="#FFD84D"' + K + "/>" + (o.nopage ? "" : '<g transform="rotate(-7 0 -66)">' + gAt(0, -92, 0.52, hlf102(0, "duck", { still: 1 })) + "</g>");
    else h = '<path d="M-36 -30 Q-42 -80 -20 -92 H20 Q42 -80 36 -30Z" fill="#FFD84D"' + K + "/>" + gAt(0, -84, 1.28, hed102("duck", { sad: f === "sad", op: f === "op", shut: f === "shut", red: o.red })) + (o.scarf === 0 ? "" : R30(-26, -92, 52, 14, 7, "#8FD6FA", K19, 4)) + (o.phone ? lim102("M36 -66 Q62 -78 44 -106", "#FFD84D", 12, "#7A5A08") + lim102("M40 -138 Q58 -124 46 -100", "#E5324E", 10) : "");
    return R30(-116, -150, 20, 150, 8, "#A8653A", K19, 5) + R30(-100, -118, 78, 60, 20, "#fff", K19, 4.4) + h + '<path d="M-100 -44 Q0 -60 116 -44 V-6 H-100Z" fill="#8C5BC9"' + s19(K19, 5) + '/><path d="M-100 -44 Q0 -60 116 -44" fill="none"' + s19(K19, 13) + '/><path d="M-98 -44 Q0 -60 114 -44" fill="none"' + s19("#fff", 6) + '/><circle cx="-56" cy="-24" r="6" fill="#FFD23F"/><circle cx="6" cy="-30" r="6" fill="#FFD23F"/><circle cx="66" cy="-22" r="6" fill="#FFD23F"/>' + R30(110, -92, 18, 92, 8, "#A8653A", K19, 5) + (o.hand || "");
  }
  function bdr102(o) {
    o = o || {}; var S = sky102(o.t || "morning"), W = o.t === "eve" ? "#F7D3B0" : o.t === "night" ? "#8C86B8" : "#DCEFD8", i, s = R30(0, 0, 600, 330, 0, W);
    for (i = 0; i < 10; i++) s += '<path d="M' + (30 + i * 62) + ' 0 V262"' + s19(o.t === "night" ? "#7F79AC" : o.t === "eve" ? "#F1C69E" : "#CDE6C8", 8) + "/>";
    s += R30(-6, 262, 612, 74, 0, "#C98A4B", K19, 5) + '<path d="M0 294 H600"' + s19("#A8653A", 3) + "/>";
    s += R30(412, 30, 160, 176, 8, "#fff", K19, 5) + '<svg x="420" y="38" width="144" height="160" viewBox="0 0 144 160">' + R30(0, 0, 144, 160, 0, S[0]) + '<circle cx="22" cy="24" r="12" fill="' + S[1] + '"/><path d="M0 132 Q70 116 144 134 V160 H0Z" fill="' + (o.t === "night" ? "#2F6B4C" : "#8ED06A") + '"/>' + (o.rain ? '<path d="M20 20 l-6 16 M50 10 l-6 16 M110 14 l-6 16 M130 50 l-6 16 M14 70 l-6 16 M124 96 l-6 16"' + s19("#5E9BD6", 4) + "/>" : "") + gAt(76, 146, 0.4, thr102(o.n || 0, { lit: o.t === "eve" || o.t === "night", door: o.door })) + "</svg>" + '<path d="M402 212 H582"' + s19(K19, 14) + '/><path d="M403 212 H581"' + s19("#fff", 7) + "/>";
    if (o.el !== 0) s += ('<path d="M8 318 Q-6 236 40 222 H92 Q134 236 124 318Z" fill="#9FB1CC"' + s19(K19, 5) + "/>" + '<path d="M52 318 v-26 h26 v26"' + s19("#8296B8", 4) + ' fill="none"/>') + gAt(68, 222, 0.52, ele99({ face: "happy", scarf: 1 })) + gAt(68, 158, 0.9, mos99({}));
    s += gAt(o.x || 274, 292, o.k || 1.12, dib102(o)); if (o.boots !== 0) s += gAt(456, 312, 0.92, boo102({ feather: 1 }));
    return s + (o.h || "");
  }
