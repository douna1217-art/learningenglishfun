  /* ===================== Oh No, the Moon!, shared by the lesson and the games (Grade 1, level 16: before, during, after; needs everything up to hide/hide.js; styles: moon.css) =====================
     The garden theatre: the picture shows the time. before: lamps off, curtain closed, seats fill up. during: curtain open, lamps on. after: curtain open, lamps off, flowers on the floor, everybody claps.
     The moon is a stage moon of clear ice with yellow light. The picture is 600 x 330; the stage floor is y = 236 (feet), the row of seats is at the bottom. */
  var PR60 = { before: ["#1E6FD9", "#E1EDFF", "#143F85"], during: ["#E07A00", "#FFF0D9", "#8A4600"], after: ["#C2308A", "#FFE3F3", "#7A1455"] };
  function prp60(w) { return PR60[w.toLowerCase().replace(/[^a-z]/g, "")]; }
  function L60(w) { return '<b class="ar57 p60-' + w.toLowerCase().replace(/[^a-z]/g, "") + '">' + w + "</b>"; } // a word in a caption
  // a sentence on a card, the middle at (0, 0). o: fs, hide (a yellow box for the word), plain (no colours)
  function crd60(t, o) {
    o = o || {}; var fs = o.fs || 34, g = fs * 0.28, P = t.split(" ").map(function (w) { var a = !o.plain && prp60(w), h = o.hide && prp60(w); return { t: w, a: a, h: h, w: h ? fs * 3.2 : wd20(w, fs) }; }), T = P.reduce(function (s, p) { return s + p.w + g; }, -g), W = T + fs * 0.9, H = fs * 1.6, x = -T / 2, s = "";
    P.forEach(function (p) { if (p.h) s += R30(x, -fs * 0.58, p.w, fs * 1.16, 8, "#FFF3B0", "#E08A00", 4); else { if (p.a) s += R30(x - fs * 0.13, -fs * 0.6, p.w + fs * 0.24, fs * 1.2, 8, p.a[1], p.a[0], 3); s += '<text x="' + x + '" y="' + fs * 0.35 + '" ' + F54(fs) + ' fill="' + (p.a ? p.a[2] : K19) + '">' + p.t + "</text>"; } x += p.w + g; });
    return R30(-W / 2, -H / 2, W, H, 13, "#fff", "#5B6B86", 5) + s;
  }
  // one word on a plate; o.fs, o.w, o.h, o.plain (for choices)
  function plt60(w, o) { o = o || {}; var c = o.plain ? ["#5B6B86", "#fff", K19] : prp60(w), fs = o.fs || 40, W = o.w || wd20(w, fs) + 36, H = o.h || fs * 1.6; return R30(-W / 2, -H / 2, W, H, 14, c[1], c[0], 6) + tt9(w, 0, fs * 0.33, fs, c[2], 800); }
  /* ---------- the moon ---------- */
  function mix60(a, b, u) { var p = function (c, i) { return parseInt(c.substr(1 + i * 2, 2), 16); }, s = "#", i, v; for (i = 0; i < 3; i++) { v = Math.round(p(a, i) + (p(b, i) - p(a, i)) * u).toString(16); s += v.length < 2 ? "0" + v : v; } return s; }
  // the red mitten, about 30 wide and 36 high, the middle at (0, 0)
  function mit60(k, c) { c = c || ["#E5324E", "#8E1230", "#fff"]; return gAt(0, 0, k || 1, '<path d="M-9 17 V1 Q-10 -17 3 -17 Q15 -17 14 0 L13 17Z" fill="' + c[0] + '"' + s19(c[1], 3) + '/><path d="M-8 9 Q-20 6 -18 -3 Q-14 -8 -8 -1" fill="' + c[0] + '"' + s19(c[1], 3) + "/>" + R30(-11, 10, 26, 9, 4, c[2], c[1], 3)); }
  // the moon: s its size 1 ... 0 (radius 44 ... 15; 0 = gone), m how clear the red thing inside is: 0 nothing, 0.3 a dot, 0.6 a red shape, 1 the mitten.
  // o.off: no light, o.in: another thing inside (drawn at the middle, about 36 high), o.rope: length of the rope upwards, o.wet: it melts
  function rad60(s) { return s <= 0 ? 0 : 15 + 29 * s; }
  function mon60(s, m, o) {
    o = o || {}; var r = rad60(s), Y = o.off ? "#D9F1FF" : "#FFE27A", Y2 = o.off ? "#BFE3F8" : "#FFCF4D", x = "", h = "", i, d = "";
    if (o.rope) x = '<path d="M0 ' + -o.rope + " V" + -(r + 4) + '"' + s19("#4A2C10", 5) + '/><path d="M-6 ' + -(r + 3) + ' a6 6 0 1 1 12 0" fill="none"' + s19("#5B6B86", 4) + "/>";
    if (!r) return "";
    for (i = 0; i < 60; i++) { var a = i * 0.10472, q = r * (1 + (o.wet ? 0.03 * Math.sin(a * 5) + (Math.sin(a) > 0 ? 0.045 * Math.sin(a) * Math.sin(a * 11 + 1) : 0) : 0)); d += (i ? "L" : "M") + (q * Math.cos(a)).toFixed(1) + " " + (q * Math.sin(a)).toFixed(1); }
    x += '<path d="' + d + 'Z" fill="#E6F8FF"' + s19("#4E9CC9", 5) + '/><circle r="' + (r * 0.84).toFixed(1) + '" fill="' + Y + '"/>';
    x += [[-0.42, -0.34, 0.17], [0.44, 0.34, 0.15], [-0.3, 0.48, 0.12], [0.4, -0.46, 0.1]].map(function (c) { return '<circle cx="' + (c[0] * r).toFixed(1) + '" cy="' + (c[1] * r).toFixed(1) + '" r="' + (c[2] * r).toFixed(1) + '" fill="' + Y2 + '"/>'; }).join("");
    if (o["in"]) h = o["in"]; else if (m >= 0.85) h = mit60(Math.min(1, r / 27)); else if (m >= 0.45) h = gAt(0, 0, Math.min(1, r / 27), '<path d="M-11 13 Q-13 -15 2 -15 Q17 -14 14 11 Q12 18 0 17 Q-10 18 -11 13Z M-10 8 Q-20 6 -16 -4 Q-12 -8 -8 -1Z" fill="' + mix60(Y, "#E5324E", 0.72) + '"' + s19(mix60(Y, "#E5324E", 0.4), 6) + "/>"); else if (m > 0) h = '<ellipse cx="2" cy="2" rx="' + (4 + 8 * m).toFixed(1) + '" ry="' + (4 + 10 * m).toFixed(1) + '" fill="' + mix60(Y, "#E5324E", 0.45 + m * 0.6) + '"/>';
    return x + h + '<path d="M' + (-r * 0.66).toFixed(1) + " " + (-r * 0.22).toFixed(1) + " Q" + (-r * 0.56).toFixed(1) + " " + (-r * 0.62).toFixed(1) + " " + (-r * 0.16).toFixed(1) + " " + (-r * 0.7).toFixed(1) + '" fill="none"' + s19("#fff", Math.max(3, r * 0.11)) + "/>";
  }
  // drops that fall from (x, y) down to h below, n of them; drp60 one still drop; pud60 a puddle, w wide
  function drp60(k) { return '<path transform="scale(' + (k || 1) + ')" d="M0 -9 Q-8 3 0 6 Q8 3 0 -9Z" fill="#8FD6FA"' + s19("#1D6FB0", 2.4) + "/>"; }
  function dro60(x, y, h, n, w) { var s = "", i; for (i = 0; i < (n || 2); i++) s += '<g class="fal60" style="--h:' + h + "px;animation-delay:-" + (i * 0.43 % 1.1).toFixed(2) + 's">' + gAt(x + ((i * 0.618) % 1 - 0.5) * (w || 20), y, 1, drp60()) + "</g>"; return s; }
  function pud60(w) { w = w || 80; return '<path d="M' + -w / 2 + " 0 Q" + -w * 0.52 + " -10 " + -w * 0.25 + " -9 Q0 -14 " + w * 0.22 + " -9 Q" + w * 0.54 + " -9 " + w / 2 + " 1 Q" + w * 0.36 + " 9 0 8 Q" + -w * 0.4 + " 9 " + -w / 2 + ' 0Z" fill="#8FD6FA"' + s19("#1D6FB0", 3.4) + '/><path d="M' + -w * 0.24 + " -2 q" + w * 0.06 + " -4 " + w * 0.12 + " 0 M" + w * 0.06 + " 2 q" + w * 0.06 + " -4 " + w * 0.12 + ' 0" fill="none"' + s19("#fff", 3) + "/>"; }
  /* ---------- the garden theatre ---------- */
  function gdn60() { // the garden in the evening, without the stage
    return sky58("#575BA8", "#8C78C6") + '<path d="M0 156 Q150 134 300 150 T600 146 V330 H0Z" fill="#F4B08A"/>' + [[34, 28], [150, 16], [404, 22], [566, 36], [262, 12], [24, 92], [582, 104]].map(function (p, i) { return star31(p[0], p[1], i % 2 ? 5 : 7, "#FFF0B0", "#D9A62E"); }).join("") + gAt(28, 246, 1.02, tre58()) + gAt(576, 246, 1.02, tre58()) + '<path d="M0 220 Q300 206 600 220 V330 H0Z" fill="#5FA85A"' + s19("#2F6B38", 5) + "/>";
  }
  function lmp60(on) { // one lamp, hangs down from (0, 0)
    return '<path d="M0 -6 V6"' + s19("#2A3350", 5) + '/><path d="M-11 5 H11 L15 24 H-15Z" fill="#4A5578"' + s19("#1E2A4A", 3.4) + '/><ellipse cy="24" rx="15" ry="6" fill="' + (on === 2 ? "#9BE0FF" : on ? "#FFF27A" : "#8C96AE") + '"' + s19("#1E2A4A", 3.4) + "/>" + (on ? '<path d="M-22 32 l-7 7 M22 32 l7 7 M0 36 v9 M-12 35 l-4 8 M12 35 l4 8"' + s19(on === 2 ? "#4FB4E8" : "#FFD23F", 4) + "/>" : "");
  }
  var LX60 = [160, 253, 347, 440];
  function lms60(on) { return '<path d="M112 60 H488"' + s19("#2A3350", 6) + "/>" + LX60.map(function (x) { return gAt(x, 62, 1, lmp60(on)); }).join(""); }
  function bak60(on) { // the back of the stage; on: the light of the lamps is on it (2: the cool, blue lamps)
    return R30(100, 42, 400, 194, 0, on ? "#A77BE0" : "#6A5AA8") + (on ? LX60.map(function (x) { return '<path d="M' + (x - 14) + " 78 H" + (x + 14) + " L" + (x + 62) + " 236 H" + (x - 62) + 'Z" fill="' + (on === 2 ? "#C4ECFF" : "#FFE98A") + '"/>'; }).join("") + '<path d="M100 214 H500 V236 H100Z" fill="' + (on === 2 ? "#E6F8FF" : "#FFF3B8") + '"/>' : [[150, 104], [210, 140], [390, 128], [452, 98], [178, 190], [430, 186]].map(function (p) { return star31(p[0], p[1], 8, "#A9A0D6", "#8377BE"); }).join(""));
  }
  // the red curtain; u: 0 closed ... 1 open
  function cur60(u) {
    var w = 199 - 166 * (u || 0), n = 6, f = function (d) { var s = "M0 40 H" + w, i, z = w / n; s += " V232"; for (i = n; i > 0; i--) s += " Q" + (z * (i - 0.5)).toFixed(1) + " 243 " + (z * (i - 1)).toFixed(1) + " 232"; s += "Z"; var L = ""; for (i = 1; i < n; i++) L += "M" + (z * i).toFixed(1) + " 44 V230 "; return '<g transform="translate(' + (d ? 500 : 100) + " 0) scale(" + (d ? -1 : 1) + ' 1)"><path d="' + s + '" fill="#E0452F"' + s19("#7A1210", 4) + '/><path d="' + L + '"' + s19("#A82A1C", 4) + '/><path d="M' + (w - 5) + ' 44 V232"' + s19("#FFC23A", 6) + "/></g>"; };
    return f(0) + f(1);
  }
  function frm60() { // posts, roof and the edge of the stage
    var v = "M84 30 H516 V56", i; for (i = 0; i < 9; i++) v += " q-24 20 -48 0"; return [92, 508].map(function (x) { return R30(x - 11, 42, 22, 196, 3, "#F0B64A", "#7A4A08", 4) + R30(x - 16, 38, 32, 12, 3, "#FFD98A", "#7A4A08", 4); }).join("") + '<path d="' + v + 'Z" fill="#E0452F"' + s19("#7A1210", 4) + '/><path d="M78 20 H522 V38 H78Z" fill="#F0B64A"' + s19("#7A4A08", 4) + "/>";
  }
  function flo60() { return R30(68, 232, 464, 32, 5, "#D28A4C", "#6E3A0C", 5) + '<path d="M72 246 H528"' + s19("#A8622A", 3) + "/>"; }
  // one flower that lies on the floor; bou60: a bunch for throwing, stands on (0, 0)
  function flw60(c, r) { return '<g transform="rotate(' + (r || 0) + ')"><path d="M0 0 H24 M12 0 l7 -7"' + s19("#2F8A3A", 4) + "/>" + [0, 72, 144, 216, 288].map(function (a) { return '<circle cx="' + (7 * Math.cos(a / 57.3)).toFixed(1) + '" cy="' + (7 * Math.sin(a / 57.3)).toFixed(1) + '" r="5.500" fill="' + (c || "#FF7AB0") + '"' + s19("#8E1F5B", 2) + "/>"; }).join("") + '<circle r="4" fill="#FFE45C"/></g>'; }
  var FC60 = ["#FF7AB0", "#FFD23F", "#FF6A4D", "#fff", "#C79BFF"];
  function flr60(n) { var s = "", i; for (i = 0; i < n; i++) s += gAt(126 + (i * 73) % 350, 228 + (i * 29) % 13, 1, flw60(FC60[i % 5], (i * 67) % 180 - 90)); return s; }
  function bou60() { return '<path d="M-11 -20 L0 0 L11 -20Z" fill="#8FD6FA"' + s19("#1D6FB0", 3) + "/>" + [[-13, -26], [0, -34], [13, -26], [0, -22]].map(function (p, i) { return gAt(p[0], p[1], 1.1, [0, 72, 144, 216, 288].map(function (a) { return '<circle cx="' + (6 * Math.cos(a / 57.3)).toFixed(1) + '" cy="' + (6 * Math.sin(a / 57.3)).toFixed(1) + '" r="4.500" fill="' + FC60[i] + '"' + s19("#8E1F5B", 1.8) + "/>"; }).join("") + '<circle r="3.400" fill="#FFE45C"/>'); }).join(""); }
  // a guest from behind, the lower end at (0, 0), about 56 high; o.up: claps
  var HB60 = ["bunny", "pig", "frog", "duck", "owl", "sheep", "bunny2", "pig"], HC60 = { bunny: ["#F1ECFF", "#6B5A9A"], bunny2: ["#D9B48A", "#6E4A20"], pig: ["#FFB3C7", "#A83E62"], frog: ["#6CC24A", "#24601C"], duck: ["#FFD84D", "#8A5A08"], owl: ["#A86B3A", "#4A2A12"], sheep: ["#FFFFFF", "#6B7590"] };
  function hbk60(w, o) {
    o = o || {}; var c = HC60[w], k = s19(c[1], 4), e = w.indexOf("bunny") === 0 ? '<path d="M-14 -44 Q-22 -78 -10 -80 Q-1 -78 -3 -46Z M14 -44 Q22 -78 10 -80 Q1 -78 3 -46Z"' : w === "pig" ? '<path d="M-18 -44 L-24 -64 L-4 -54Z M18 -44 L24 -64 L4 -54Z"' : w === "frog" ? '<path d="M-20 -46 a9 9 0 1 1 17 -6 M20 -46 a9 9 0 1 0 -17 -6"' : w === "owl" ? '<path d="M-20 -44 L-22 -66 L-4 -54Z M20 -44 L22 -66 L4 -54Z"' : w === "duck" ? '<path d="M-3 -54 Q-10 -66 0 -68 Q8 -66 4 -54Z"' : "";
    var hd = w === "sheep" ? '<path d="M-20 -26 q-10 -8 0 -16 q-2 -14 12 -12 q8 -8 16 0 q14 -2 12 12 q10 8 0 16Z" fill="#fff"' + k + "/>" : '<circle cy="-36" r="21" fill="' + c[0] + '"' + k + "/>";
    return (o.up ? '<g class="clp60' + (o.b ? " b" : "") + '">' : "<g>") + (o.up ? '<path d="M-19 -8 Q-38 -26 -27 -56 M19 -8 Q38 -26 27 -56" fill="none"' + s19(c[1], 13) + '/><path d="M-19 -8 Q-38 -26 -27 -56 M19 -8 Q38 -26 27 -56" fill="none"' + s19(c[0], 6) + '/><path d="M-32 -70 l-4 -8 M32 -70 l4 -8 M-24 -70 l3 -7 M24 -70 l-3 -7"' + s19("#FFE45C", 4) + "/>" : "") + (e ? e + ' fill="' + c[0] + '"' + k + "/>" : "") + '<path d="M-22 4 Q-24 -20 0 -20 Q24 -20 22 4Z" fill="' + c[0] + '"' + k + "/>" + hd + "</g>";
  }
  function set60() { return '<path d="M-26 34 V-6 Q-26 -20 0 -20 Q26 -20 26 -6 V34Z" fill="#C93A52"' + s19("#6B1024", 4) + '/><path d="M-15 30 V-2 M15 30 V-2 M0 30 V-6"' + s19("#9A2238", 3) + "/>"; }
  var SO60 = [3, 5, 1, 6, 0, 4, 2, 7]; // the order in which the seats fill up
  // the row in front: n guests (0 ... 8), up: they stand and clap
  function aud60(n, up, gap) { var s = "", i; for (i = 0; i < 8; i++) { if (gap && gap.indexOf(i) >= 0) continue; var x = 41 + i * 74; if (SO60.indexOf(i) < n) s += gAt(x, up ? 308 : 314, 1, hbk60(HB60[i], { up: up, b: i % 2 })); s += gAt(x, 308, 1, set60()); } return s; }
  // the board that comes down when the show is over; hi: on the roof (the moon hangs in the stage)
  function enb60(hi) { return (hi ? "" : '<path d="M240 58 V70 M360 58 V70"' + s19("#5A3410", 5) + "/>") + gAt(300, hi ? 28 : 84, 1, R30(-84, -20, 168, 42, 8, "#FFF7DC", "#7A4A08", 5) + tt9("The End", 0, 11, 30, "#8E1230", 800)); }
  /* o.gap: the seats that are left out (somebody stands there on the grass), o.end: false no board
     the whole theatre. st "before" | "during" | "after"; o changes single things:
     o.moon 0 ... 1 (size; false: no moon), o.mit 0 ... 1 (the red thing inside), o.mx, o.my (where the moon hangs), o.mo (more for mon60), o.drops (n), o.pud (width of the puddle on the stage),
     o.act (what stands on the stage; feet at y = 236), o.front (in front of the stage, before the seats), o.top (over everything), o.back (behind the stage),
     o.cur 0 ... 1, o.lamps 0 | 1, o.fl (flowers on the floor), o.n (guests), o.clap 0 | 1, o.noseats */
  function the60(st, o) {
    o = o || {}; var d = { before: [0, 0, 0, 5, 0], during: [1, 1, 0, 8, 0], after: [1, 0, 0, 8, 1] }[st], g = function (k, i) { return o[k] === undefined ? d[i] : o[k]; }, on = g("lamps", 1), mx = o.mx === undefined ? 300 : o.mx, my = o.my === undefined ? 116 : o.my, M = o.moon === undefined ? 1 : o.moon;
    return gdn60() + (o.back || "") + bak60(on) + flo60() + (M === false ? "" : gAt(mx, my, 1, mon60(M, o.mit || 0, Object.assign({ rope: my - 44, wet: M < 1 }, o.mo))) + (o.drops ? dro60(mx, my + rad60(M) + 12, 232 - my - rad60(M) - 12, o.drops, rad60(M)) : "") + (o.pud ? gAt(mx, 238, 1, pud60(o.pud)) : "")) + flr60(g("fl", 2)) + (o.act || "") + cur60(g("cur", 0)) + lms60(on) + frm60() + (st === "after" && o.end !== false ? enb60(o.end === "hi" || (M !== false && M > 0.05) || (typeof EHI60 !== "undefined" && EHI60)) : "") + (o.front || "") + (o.noseats ? "" : aud60(g("n", 3), g("clap", 4), o.gap)) + (o.top || "");
  }
  // backstage, before the show: the dressing room; through the door the closed curtain; h: who is there (feet at y = 268, the middle at x = 280)
  function dre60(h, over) {
    var i, b = "", c = "", d = ""; for (i = 0; i < 4; i++) b += [96, 182].map(function (x) { return '<circle cx="' + x + '" cy="' + (76 + i * 28) + '" r="7" fill="#FFF27A"' + s19("#C28A1E", 3) + "/>"; }).join("");
    for (i = 1; i < 6; i++) c += "M" + (408 + i * 19) + " 62 V244 "; for (i = 0; i < 6; i++) d += " q-9.500 11 -19 0";
    return R30(0, 0, 600, 252, 0, "#FBE3BC") + '<path d="M0 30 H600" ' + s19("#EFC98C", 8) + "/>" + R30(0, 250, 600, 80, 0, "#C08A58") + '<path d="M0 250 H600"' + s19("#7A4A20", 5) + "/>" + R30(84, 56, 110, 124, 10, "#B5733A", "#5A3410", 5) + R30(108, 70, 62, 96, 6, "#CFEFFF", "#5A3410", 4) + '<path d="M118 104 L136 82 M124 122 L154 86"' + s19("#fff", 5) + "/>" + b + R30(72, 184, 136, 14, 4, "#D79A5E", "#5A3410", 5) + '<path d="M84 198 V262 M196 198 V262"' + s19("#5A3410", 9) + "/>" + gAt(100, 184, 0.62, bou60()) +
      R30(400, 42, 130, 214, 6, "#F0B64A", "#7A4A08", 5) + R30(408, 54, 114, 196, 0, "#6A5AA8") + (over ? star31(430, 140, 6, "#8C7CC8", "#8C7CC8") + star31(500, 170, 5, "#8C7CC8", "#8C7CC8") + '<path d="M408 54 h16 V246 h-16Z M506 54 h16 V246 h-16Z" fill="#E0452F"' + s19("#7A1210", 4) + "/>" + '<g transform="translate(465 84) scale(0.56)">' + '<g transform="translate(-300 -105)">' + enb60(0) + "</g></g>" : '<path d="M408 54 H522 V240' + d + 'Z" fill="#E0452F"' + s19("#7A1210", 4) + '/><path d="' + c + '"' + s19("#A82A1C", 4) + "/>") + R30(408, 244, 114, 12, 0, "#D28A4C", "#6E3A0C", 3) + (h || "");
  }
  // outside, after the show: the empty stage is far behind (The End, the lamps are off), the grass is in front; h: who is there; o.moon: the ice moon is still on the stage
  function out60(h, o) {
    o = o || {}; return gdn60() + '<g transform="translate(40 60) scale(0.62)">' + bak60(0) + flo60() + (o.moon ? gAt(400, 124, 0.8, mon60(1, 0, { rope: 80 })) : "") + cur60(1) + lms60(0) + frm60() + aud60(0) + "</g>" + '<g transform="translate(40 50)">' + enb60(1) + "</g>" + (h || "");
  }
  // a garden table with a cloth; its top is at y
  function gtb60(x, y, w) { return '<path d="M' + (x - w / 2 + 16) + " " + (y + 10) + " V" + (y + 56) + " M" + (x + w / 2 - 16) + " " + (y + 10) + " V" + (y + 56) + '"' + s19("#5A3410", 10) + '/><path d="M' + (x - w / 2) + " " + y + " H" + (x + w / 2) + " l6 26 H" + (x - w / 2 - 6) + 'Z" fill="#fff"' + s19("#5A3410", 4) + '/><path d="M' + (x - w / 2 - 3) + " " + (y + 15) + " H" + (x + w / 2 + 3) + '"' + s19("#E5324E", 5) + "/>"; }
  // the little stage picture for the side board, the wall and the poster: W wide, the middle at (0, 0); st as above; o.f: colour of its frame
  function ico60(st, W, o) { W = W || 120; var h = W * 0.6, c = o && o.f; return R30(-W / 2 - 4, -h / 2 - 4, W + 8, h + 8, 6, "#fff", c || "#33425E", 5) + '<svg x="' + -W / 2 + '" y="' + -h / 2 + '" width="' + W + '" height="' + h + '" viewBox="72 12 456 273.600" preserveAspectRatio="xMidYMid slice">' + the60(st, Object.assign({ moon: false, act: st === "before" ? "" : gAt(300, 236, 1, st === "after" ? bwg60(perf19("lion", {})) : perf19("lion", { arm: "out", face: "o" }) + gAt(0, 0, 0.9, mic19())) }, o)).replace(/ class="[^"]*"/g, "") + "</svg>"; }
  // somebody bows (h: a figure from the front, feet at (0, 0)); bwg60: the same, but still, for pictures
  function bow60(h) { return '<g class="bow60">' + h + "</g>"; }
  function bwg60(h) { return '<g transform="scale(1.04 .78)">' + h + "</g>"; }
  /* ---------- the penguin: o.mit 2 | 1 | 0 red mittens (1: only on the left of the picture), o.arm "" | "up" | "wave", o.cold: shivers, o.saw: with the saw, o.face "" | "o" | "sad" | "happy"; 106 high ---------- */
  function saw60() { return '<path d="M0 -8 H62 L66 4 H0Z" fill="#D5DEEA"' + s19("#33425E", 3.4) + '/><path d="M4 5 l5 6 l5 -6 l5 6 l5 -6 l5 6 l5 -6 l5 6 l5 -6 l5 6 l5 -6 l5 6 l5 -6" fill="none"' + s19("#33425E", 3) + "/>" + R30(-24, -12, 26, 22, 7, "#E0A35E", "#5A3410", 4); }
  function pen60(o) {
    o = o || {}; var n = o.mit === undefined ? 2 : o.mit, f = o.face || "", A = o.arm, up = function (d) { return A === "up" || (A === "wave" && d > 0); }, c = "#33405F", k = "#141B30", W = function (d) {
      var u = up(d), m = n === 2 || (n === 1 && d < 0); return '<path transform="scale(' + d + ' 1)" d="' + (u ? "M24 -58 L50 -86 L32 -38Z" : "M26 -60 Q46 -40 38 -18 L24 -34Z") + '" fill="' + c + '"' + s19(k, 4) + "/>" + (m ? '<g transform="translate(' + d * (u ? 49 : 37) + " " + (u ? -90 : -14) + ") scale(" + -d * 0.92 + " " + (u ? 0.92 : -0.92) + ')">' + mit60() + "</g>" : ""); };
    var e = f === "happy" ? '<path d="M-14 -77 q5 -7 10 0 M4 -77 q5 -7 10 0" fill="none"' + s19("#1E2A4A", 3.4) + "/>" : eye36(-9, -78, 5) + eye36(9, -78, 5) + (f === "sad" ? '<path d="M-15 -89 l9 -3 M15 -89 l-9 -3"' + s19("#1E2A4A", 3) + "/>" : "");
    return '<g class="' + (o.cold ? "cld60" : "") + '"><path d="M-18 -2 H-4 M4 -2 H18"' + s19("#E0701A", 9) + "/>" + '<path d="M-28 -70 Q-32 -106 0 -106 Q32 -106 28 -70 Q36 -6 0 -6 Q-36 -6 -28 -70Z" fill="' + c + '"' + s19(k, 4) + '/><path d="M-16 -60 Q-26 -12 0 -12 Q26 -12 16 -60Z" fill="#fff"/><path d="M0 -84 Q-24 -98 -21 -74 Q-18 -58 0 -58 Q18 -58 21 -74 Q24 -98 0 -84Z" fill="#fff"/>' + e + (f === "o" ? '<path d="M-8 -71 H8 L0 -66Z M-6 -61 H6 L0 -55Z" fill="#FFB020"' + s19("#8A4B0C", 3) + "/>" : '<path d="M-8 -70 H8 L0 -60Z" fill="#FFB020"' + s19("#8A4B0C", 3) + "/>") + (f === "sad" ? '<path d="M-17 -68 q-5 8 0 10 q5 -2 0 -10Z" fill="#8FD6FA"' + s19("#1D6FB0", 2) + "/>" : "") + W(-1) + (o.saw ? gAt(o.arm ? 52 : 40, o.arm ? -86 : -16, 0.9, saw60()) : "") + W(1) + (o.cold ? '<path d="M-48 -96 q-7 8 0 16 M48 -96 q7 8 0 16 M-58 -90 q-6 8 0 14 M58 -90 q6 8 0 14" fill="none"' + s19("#8FD6FA", 4) + "/>" : "") + "</g>";
  }
  // the ice box, 120 wide; o.open, o.in (what stands in it, drawn at its floor)
  function ibx60(o) { o = o || {}; var fl = '<path d="M0 -13 V13 M-11 -6.500 L11 6.500 M-11 6.500 L11 -6.500"' + s19("#fff", 5) + "/>"; return (o.open ? '<path d="M-60 -62 L-52 -104 H52 L60 -62Z" fill="#8FD3F7"' + s19("#17507A", 5) + '/><path d="M-58 -62 H58 V-50 H-58Z" fill="#EAF8FF"' + s19("#17507A", 4) + "/>" + (o["in"] ? gAt(0, -52, 1, o["in"]) : "") : "") + R30(-60, -56, 120, 56, 7, "#4FA3D9", "#17507A", 5) + gAt(0, -27, 1, fl) + (o.open ? "" : R30(-65, -72, 130, 20, 7, "#8FD3F7", "#17507A", 5)); }
  /* ---------- the lion (the star), 104 high: o.bow bow tie, o.crown, o.mess the mane is not combed, o.arm, o.face as perf19 ---------- */
  function btie60() { return '<path d="M0 -55 L-15 -63 V-47Z M0 -55 L15 -63 V-47Z" fill="#E5324E"' + s19("#8E1230", 3) + '/><circle cy="-55" r="4.500" fill="#FF7A9C"' + s19("#8E1230", 2.4) + "/>"; }
  function crn60() { return '<path d="M-17 0 L-21 -25 L-9 -13 L0 -30 L9 -13 L21 -25 L17 0Z" fill="#FFD23F"' + s19("#8A5A08", 3.4) + '/><circle cx="0" cy="-6" r="3" fill="#E5324E"/><circle cx="-10" cy="-5" r="2.500" fill="#3F82F0"/><circle cx="10" cy="-5" r="2.500" fill="#3F82F0"/>'; }
  function lio60(o) {
    o = o || {}; var h = perf19("lion", { arm: o.arm, face: o.face }); if (o.mess) h = '<path d="M-26 -96 L-46 -112 L-30 -108 L-30 -126 L-16 -110 L-8 -130 L0 -110 L12 -128 L16 -108 L34 -122 L28 -102 L46 -104 L28 -88 L44 -76 L26 -74 L34 -60 L18 -62 H-18 L-34 -58 L-28 -74 L-46 -74 L-30 -86Z" fill="#C8641B"' + s19("#8A4B0C", 3.4) + "/>" + h;
    return h + (o.bow ? btie60() : "") + (o.crown ? gAt(0, -101, 1, crn60()) : "");
  }
  // the monkey, 104 high; o as perf19; o.pop: with popcorn
  function mky60(o) { o = o || {}; return perf19("monkey", o) + (o.pop ? gAt(30, -14, 0.62, popcorn10(0, 0, 1)) : ""); }
  /* ---------- the bear sleeps, lying on the grass, about 150 wide and 74 high; o.awake: the head is up, the eyes are open ---------- */
  function ber60(o) {
    o = o || {}; var C = "#8B5E3C", K = "#43280F", L = "#E3C29B", st = s19(K, 4), a = o.awake, hd = '<circle cx="-17" cy="-19" r="9" fill="' + C + '"' + st + '/><circle cx="17" cy="-19" r="9" fill="' + C + '"' + st + '/><ellipse rx="27" ry="24" fill="' + C + '"' + st + '/><ellipse cy="9" rx="14" ry="10" fill="' + L + '"/><ellipse cy="4" rx="6" ry="4.500" fill="#1E2A4A"/>' + (a ? eye36(-10, -6, 5.4) + eye36(10, -6, 5.4) + '<ellipse cy="13" rx="4" ry="3.600" fill="#8E2415"/>' : '<path d="M-16 -5 q6 6 12 0 M4 -5 q6 6 12 0" fill="none"' + s19("#1E2A4A", 3.4) + '/><path d="M-4 13 q4 3 8 0" fill="none"' + s19("#1E2A4A", 2.6) + "/>");
    return '<g class="' + (a ? "" : "brt60") + '"><path d="M-24 0 Q-34 -62 22 -64 Q84 -62 84 -18 Q84 0 70 0Z" fill="' + C + '"' + st + '/><circle cx="84" cy="-22" r="7" fill="' + C + '"' + st + '/><path d="M36 0 Q32 -26 56 -26 Q78 -24 78 0Z" fill="' + C + '"' + st + '/></g><path d="M-64 0 Q-70 -14 -54 -15 H-20 Q-8 -12 -10 0Z" fill="' + C + '"' + st + "/>" + gAt(-34, a ? -50 : -26, 1, hd) + (a ? "" : zzz59(6, -66, 0.8));
  }
  /* ---------- the film machine with its crank. The crank turns round (0, 0) of its own group: give it an id and turn it with pos40(id, CK60[0], CK60[1], 1, angle).
     mch60(a, o): the whole machine standing on y = 0, 190 wide, 190 high; a: angle of the crank, o.id: ids "<id>c" (crank), "<id>r0", "<id>r1" (the reels) ---------- */
  var CK60 = [70, -62], RE60 = [[-52, -146], [28, -152]];
  function crk60() { return '<path d="M0 0 L0 -44"' + s19("#1E2A4A", 15) + '/><path d="M0 0 L0 -44"' + s19("#AAB4C6", 7) + '/><circle r="11" fill="#5B6B86"' + s19("#1E2A4A", 4) + '/><circle cy="-46" r="16" fill="#E5483D"' + s19("#7A1210", 4) + '/><circle cx="-5" cy="-51" r="4" fill="#fff"/>'; }
  function rel60() { return '<circle r="33" fill="#5B6B86"' + s19("#1E2A4A", 5) + "/>" + [0, 72, 144, 216, 288].map(function (a) { return '<circle cx="' + (19 * Math.sin(a / 57.3)).toFixed(1) + '" cy="' + (-19 * Math.cos(a / 57.3)).toFixed(1) + '" r="8" fill="#E6EDF6"' + s19("#1E2A4A", 3) + "/>"; }).join("") + '<circle r="5" fill="#FFD23F"' + s19("#1E2A4A", 3) + "/>"; }
  function mch60(a, o) {
    o = o || {}; var I = o.id, g = function (k, x, y, r, h) { return '<g' + (I ? ' id="' + I + k + '"' : "") + ' transform="translate(' + x + " " + y + ") scale(1) rotate(" + (r || 0) + ')">' + h + "</g>"; };
    return '<path d="M-60 -20 L-74 0 M46 -20 L60 0"' + s19("#1E2A4A", 11) + '/><path d="M-86 -132 L-22 -108 M-8 -124 L4 -108"' + s19("#1E2A4A", 6) + "/>" + g("r0", RE60[0][0], RE60[0][1], (a || 0) * 0.6, rel60()) + g("r1", RE60[1][0], RE60[1][1], (a || 0) * 0.6, rel60()) + R30(-76, -112, 140, 94, 10, "#3F8F8A", "#12403E", 6) + R30(-62, -98, 60, 42, 6, "#FFF3D6", "#12403E", 4) + '<path d="M-52 -98 V-56 M-12 -98 V-56"' + s19("#12403E", 3) + "/>" + '<path d="M-76 -88 L-104 -98 V-54 L-76 -64Z" fill="#FFD23F"' + s19("#12403E", 5) + '/><path d="M-60 -36 H-6"' + s19("#8FD0CC", 6) + "/>" + g("c", CK60[0], CK60[1], a, crk60());
  }
  /* ---------- the storm: one hat, one storm. sto60("before" | "during" | "after"): the hat on the scarecrow, in the air, on the cow. o.nohat, o.hat: [x, y, turn, size] ---------- */
  function hat60() { return '<path d="M-15 -2 Q-16 -24 0 -24 Q16 -24 15 -2Z" fill="#F2C45A"' + s19("#8A5A08", 3.6) + '/><path d="M-15 -5 H15"' + s19("#E5483D", 6) + '/><ellipse rx="29" ry="6" fill="#F2C45A"' + s19("#8A5A08", 3.6) + "/>"; } // the brim in the middle at (0, 0)
  // the scarecrow, 128 high without the hat, the hat sits at (0, -118)
  function scw60(w) { return '<path d="M0 0 V-90 M-52 -72 H52"' + s19("#5A3410", 9) + '/><path d="M0 0 V-90 M-52 -72 H52"' + s19("#C98A45", 3) + '/><path d="M-46 -80 H46 V-62 H22 L25 -28 H-25 L-22 -62 H-46Z" fill="#4C8CE8"' + s19("#173F85", 4) + '/><path d="M-6 -44 h13 v13 h-13Z" fill="#FFD23F"' + s19("#8A5A08", 2.6) + '/><path d="M-47 -78 l-13 -5 M-47 -71 h-15 M-47 -64 l-12 6 M47 -78 l13 -5 M47 -71 h15 M47 -64 l12 6 M-14 -28 v12 M0 -28 v8 M14 -28 v12"' + s19("#D9A62E", 4) + '/><circle cy="-102" r="20" fill="#F6E2B4"' + s19("#8A5A08", 4) + '/><circle cx="-7" cy="-105" r="3" fill="#1E2A4A"/><circle cx="7" cy="-105" r="3" fill="#1E2A4A"/><path d="M-4 -99 L0 -93 L4 -99Z" fill="#E08A1E"/>' + (w ? '<ellipse cy="-89" rx="5" ry="4" fill="#8E2415"/>' : '<path d="M-9 -91 q9 7 18 0" fill="none"' + s19("#1E2A4A", 3) + "/>"); }
  function sto60(st, o) {
    o = o || {}; var D = st === "during", A = st === "after", i, s = D ? sky58("#66708F", "#7C87A6") : A ? sky58("#BFE8FA", "#DDF4FF") : sky58("#A9DDFA", "#CDEEFF"), G = D ? ["#6E9A55", "#34572A"] : ["#8FCB62", "#4B8A32"];
    if (!D) s += '<circle cx="532" cy="56" r="28" fill="#FFE27A"' + s19("#E0A21A", 5) + "/>";
    if (A) s += [["#E5483D", 150], ["#FFB02E", 138], ["#FFE45C", 126], ["#5CC48A", 114], ["#4FA3F0", 102]].map(function (q) { return '<path d="M' + (190 - q[1]) + " 214 A" + q[1] + " " + q[1] + " 0 0 1 " + (190 + q[1]) + ' 214" fill="none"' + s19(q[0], 13) + "/>"; }).join("");
    s += D ? [[90, 52, 1.5], [270, 38, 1.7], [450, 54, 1.6], [560, 34, 1.2]].map(function (q) { return gAt(q[0], q[1], q[2], rcl60()); }).join("") + '<path d="M400 74 L374 120 H394 L370 168 L424 108 H402 L422 74Z" fill="#FFE45C"' + s19("#B97A08", 4) + "/>" : st === "before" ? cld58(110, 52) + cld58(330, 40, 0.8) + gAt(44, 96, 0.8, rcl60()) : cld58(430, 40, 0.7);
    s += '<path d="M0 214 Q300 196 600 214 V330 H0Z" fill="' + G[0] + '"' + s19(G[1], 5) + "/>";
    s += gAt(70, 276, 1.15, D ? '<g class="wnd60" style="transform-origin:0 0"><g transform="skewX(-16)">' + tre58() + "</g></g>" : tre58());
    if (A) s += gAt(210, 312, 1, pud60(130)) + gAt(108, 304, 1, '<path d="M-34 0 L30 -6 M-4 -3 L10 -20 M12 -5 L28 8"' + s19("#4A2C10", 9) + '/><path d="M-34 0 L30 -6 M-4 -3 L10 -20 M12 -5 L28 8"' + s19("#8A5628", 4) + "/>");
    s += gAt(240, 290, 1.1, scw60(D)) + gAt(478, 304, 1.2, cow39({ face: D ? "o" : "" }));
    if (!o.nohat) { var h = o.hat || (st === "before" ? [240, 162, 0, 1.15] : D ? [330, 128, 24, 1.3] : [478, 180, 0, 1.2]); s += '<g id="ht60" transform="translate(' + h[0] + " " + h[1] + ") scale(" + (h[3] || 1.1) + ") rotate(" + (h[2] || 0) + ')"><g class="' + (D ? "fly60" : "") + '">' + hat60() + "</g></g>"; }
    if (D) { for (i = 0; i < 26; i++) s += '<path class="rnf60" style="animation-delay:-' + (i * 0.17 % 0.55).toFixed(2) + 's" d="M' + (20 + i * 97 % 620) + " " + (90 + i * 61 % 200) + ' l-8 22"' + s19("#CFEBFF", 4) + "/>"; s += '<path d="M150 150 h64 q18 0 14 -14 q-8 -10 -16 0 M330 214 h60 q18 0 14 14 q-8 10 -16 0" fill="none"' + s19("#fff", 5) + "/>"; }
    return s;
  }
  function rcl60() { return '<path d="M-60 16 Q-84 10 -70 -12 Q-62 -30 -40 -24 Q-22 -50 8 -38 Q38 -50 50 -18 Q78 -18 70 8 Q64 20 50 18Z" fill="#4C5670"' + s19("#2A3350", 4) + "/>"; }
  /* ---------- the snail with its tiny umbrella: o.u: 1 the umbrella is open; about 62 wide ---------- */
  function snl60(o) { o = o || {}; return (o.u ? gAt(-6, -26, 0.4, umb47("#E5483D")) : "") + '<g class="crp59">' + sna53({}) + "</g>"; }
  /* ---------- sounds ---------- */
  SFX.plp60 = function (n) { for (var i = 0; i < (n || 1); i++) { bz(1250, i * 0.42, 0.05, "sine", 0.35); bz(1750, i * 0.42 + 0.05, 0.07, "sine", 0.3); } }; // plip, plip
  SFX.crk60 = function () { bz(170, 0, 0.03, "square", 0.12); bz(260, 0.03, 0.03, "square", 0.08); }; // one click of the crank
  SFX.lon60 = function () { bz(120, 0, 0.06, "square", 0.25); bz(1900, 0.05, 0.25, "sine", 0.1); }; // the lamps go on
  SFX.crt60 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 900, 0.8, 0.3); }; // the curtain
  SFX.thn60 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "lowpass", 260, 1.3, 1.4); bz(60, 0, 0.9, "sine", 0.6); }; // thunder
  SFX.sws60 = function () { var c = ac(); if (c) [0, 0.22, 0.44, 0.66].forEach(function (d) { hit4(c, c.destination, c.currentTime + d, "bandpass", d % 0.44 ? 2400 : 3000, 0.16, 0.25); }); }; // the saw
  SFX.fan60 = function () { [523, 523, 659, 784].forEach(function (f, i) { bz(f, [0, 0.16, 0.32, 0.48][i], i > 2 ? 0.5 : 0.13, "sawtooth", 0.13); }); }; // the show begins
  SFX.apl60 = function () { var c = ac(), i; if (c) for (i = 0; i < 34; i++) hit4(c, c.destination, c.currentTime + i * 0.05 + (i * 7 % 5) * 0.008, "bandpass", 1100 + (i * 977) % 1500, 0.05, 0.3); }; // clapping
