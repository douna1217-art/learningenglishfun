  /* ===================== The Box That Walks: art of the four games, prefix 91 (needs box.js 90, party.js 82, act.js 72, ship.js 74, quad.js 46) ===================== */
  var CO91 = { in: "#1D6FB8", out: "#D2470E" }, WD91 = { in: "in", out: "out of" };
  function ans91(it) { return it.vt.slice(it.vt.indexOf(" ") + 1); }
  // the sentence with its little word in colour, only after a right pick
  function spl91(it) { var t = ans91(it), w = " " + WD91[it.k] + " ", i = t.indexOf(w); return [t.slice(0, i), WD91[it.k], t.slice(i + w.length)]; }
  function tag91(it, x, y, s) {
    var P = spl91(it), C = CO91[it.k], a = wd20(P[0], 30), b = wd20(P[1], 30) + 20, c = wd20(P[2], 30), W = a + b + c + 44; s = s || 1;
    return gAt(Math.max(W * s / 2 + 6, Math.min(594 - W * s / 2, x)), y, s, '<g class="pop69">' + R30(-W / 2, -27, W, 54, 12, "#fff", C, 5) + tt9(P[0], -W / 2 + 14 + a / 2, 11, 30, "#1E2A4A", 800) + R30(-W / 2 + a + 22, -19, b, 38, 9, C) + tt9(P[1], -W / 2 + a + 22 + b / 2, 11, 30, "#fff", 800) + tt9(P[2], W / 2 - 14 - c / 2, 11, 30, "#1E2A4A", 800) + "</g>");
  }
  function yes91(it) { var P = spl91(it); ok31('<span class="wd69">' + P[0] + ' <b style="color:' + CO91[it.k] + '">' + P[1] + "</b> " + P[2] + "</span>"); }
  // the two sounds of the level; they follow what really happens. A tap makes a click, never pop
  SFX.plp91 = function () { bz(520, 0, 0.07, "sine", 0.5); bz(300, 0.05, 0.1, "sine", 0.6); bz(170, 0.12, 0.2, "sine", 0.7); };
  SFX.pop91 = function () { bz(260, 0, 0.05, "sine", 0.5); bz(620, 0.04, 0.06, "sine", 0.6); bz(1150, 0.08, 0.09, "triangle", 0.4); };
  SFX.tap91 = function () { bz(900, 0, 0.03, "square", 0.08); bz(450, 0.01, 0.04, "triangle", 0.2); };
  SFX.mot91 = function () { for (var i = 0; i < 8; i++) bz(150 + (i % 2) * 22, i * 0.09, 0.08, "triangle", 0.2); };
  SFX.ele91 = function () { for (var i = 0; i < 12; i++) bz(200 + i * 16, i * 0.09, 0.1, "triangle", 0.14); };
  SFX.mbx91 = function () { [1047, 1319, 1568, 1319, 1760, 1568, 1319, 1047].forEach(function (f, i) { bz(f, i * 0.17, 0.3, "sine", 0.16); }); };
  function glo91(x, y, r) { return '<g class="glo91"><circle cx="' + x + '" cy="' + y + '" r="' + (r || 64) + '" fill="#FFF3B0"' + s19("#FFC21F", 6) + "/></g>"; }
  function svw91(x, y, W, H, h, vb) { return '<svg x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" viewBox="' + vb + '">' + h + "</svg>"; }

  // Mouse without the little pop-in of its class
  function mou91() { return mus90().replace(/ class="[^"]*"/, ""); }

  /* ---------- game 1: the crane ---------- */
  var CB91 = { robot: ["box", "bucket"], teddy: ["bag", "pot"], ball: ["basket", ""] }, TK91 = 0.72, TH91 = { robot: 73, teddy: 64, ball: 54 };
  function key91(k) { return gAt(0, 0, k || 1, '<circle r="9" fill="none"' + s19(K19, 9) + '/><path d="M0 9 V34 M0 24 H10 M0 33 H12"' + s19(K19, 9) + '/><circle r="9" fill="none"' + s19("#FFD23F", 4) + '/><path d="M0 9 V34 M0 24 H10 M0 33 H12"' + s19("#FFD23F", 4) + "/>"); }
  // a toy as it is lifted: bottom at (0, 0); o.off: the lamps of the robot are out, o.key: the teddy holds the key
  function lod91(w, o) { o = o || {}; return w === "robot" && o.off ? gAt(0, 0, 0.8, rob90({ off: 1, arms: 1 })) : toy90(w) + (o.key ? gAt(24, -30, 0.8, key91()) : ""); }
  // the two arms of the crane round the top of a toy, top at (0, 0); u: open 0..1
  function clw91(u) { u = u || 0; var a = 17 + 10 * u, d = '<path d="M0 -14 Q' + -a * 1.3 + " -10 " + -a + " 12 l6 5 M0 -14 Q" + a * 1.3 + " -10 " + a + ' 12 l-6 5" fill="none"'; return d + s19(K19, 10) + "/>" + d + s19("#F7C948", 5) + "/>" + R30(-10, -24, 20, 13, 4, "#E5324E", K19, 3.6); }
  // one of the three pictures of the desk, floor at (0, 0), about 160 x 136
  function pic91(id, w) {
    var c = CB91[id], a = c[0], T = lod91(id), k = 0.78, up = id === "robot" ? -60 : id === "teddy" ? -78 : -64, th = up - TH91[id] * 0.67;
    if (id === "ball" && w === "by") return gAt(-26, 0, 0.72, con90(a, "")) + gAt(50, 0, k, T);
    if (w === "in") return gAt(0, 0, 0.92, con90(a, gAt(0, 0, 0.85, T), { dy: idy91(id, a) }));
    if (w === "other") return gAt(0, 0, 0.92, con90(c[1], gAt(0, 0, 0.85, T), { dy: idy91(id, c[1]) }));
    return gAt(0, 0, id === "teddy" ? 0.58 : 0.66, con90(a, "", id === "teddy" ? {} : {})) + gAt(0, up, 0.67, T) + '<path d="M0 ' + (th - 20) + ' V-142"' + s19(K19, 5) + "/>" + gAt(0, th, 0.86, clw91());
  }
  function idy91(id, c) { return c === "box" ? 48 : c === "bucket" ? 34 : c === "bag" ? 50 : c === "pot" ? 40 : 34; }

  /* ---------- game 2: the elevator. Bear, Rabbit = act72; Cat, Dog on four legs; Frog and Penguin from the side ---------- */
  function leg91(x, b, c, k) { return '<g class="stp91' + (b ? " b" : "") + '"><path d="M' + x + ' -14 V-4"' + s19(K19, 11) + "/><path d=\"M" + (x - 7) + " 0 Q" + (x - 6) + " -9 " + (x + 4) + " -9 Q" + (x + 19) + " -8 " + (x + 19) + " 0Z\" fill=\"" + c + '"' + s19(K19, 3.6) + "/></g>"; }
  function pen91() { return leg91(-10, 0, "#FF9A2E") + leg91(6, 1, "#FF9A2E") + '<path d="M-26 -12 Q-44 -10 -40 -2 Q-24 -2 -14 -8Z" fill="#22305F"' + s19(K19, 4) + '/><path d="M-4 -100 Q26 -100 27 -70 Q34 -44 28 -22 Q22 -8 0 -8 Q-24 -8 -29 -28 Q-34 -52 -28 -74 Q-24 -100 -4 -100Z" fill="#2B3A6B"' + s19(K19, 5) + '/><path d="M8 -62 Q30 -58 27 -28 Q22 -12 6 -12 Q-4 -20 -2 -40 Q0 -58 8 -62Z" fill="#fff"/><path d="M6 -90 Q24 -90 24 -74 Q22 -64 10 -64 Q0 -70 0 -80 Q0 -88 6 -90Z" fill="#fff"/><path d="M25 -80 L46 -72 L25 -66Z" fill="#FF9A2E"' + s19(K19, 3.6) + '/><circle cx="14" cy="-78" r="4.500" fill="#1E2A4A"/><path d="M-10 -58 Q-26 -44 -20 -24 Q-6 -28 -2 -52Z" fill="#22305F"' + s19(K19, 4) + "/>"; }
  function frg91() { return '<g class="hop91"><path d="M-30 -14 Q-52 -30 -36 -44 Q-18 -48 -8 -30 L-14 -8 H-44 Q-42 -14 -30 -14Z" fill="#3E9C46"' + s19(K19, 4.4) + '/><path d="M-26 -16 Q-32 -52 0 -58 Q10 -82 28 -70 Q50 -64 44 -46 Q40 -34 24 -32 Q26 -12 4 -10Z" fill="#5DC264"' + s19(K19, 5) + '/><path d="M8 -28 Q20 -28 23 -32 Q24 -14 4 -12 Q-2 -20 8 -28Z" fill="#DDF3C0"/><path d="M14 -20 L22 -4 H36"' + s19(K19, 12) + ' fill="none"/><path d="M14 -20 L22 -4 H36"' + s19("#5DC264", 5) + ' fill="none"/><circle cx="22" cy="-72" r="11" fill="#fff"' + s19(K19, 4) + '/><circle cx="26" cy="-72" r="4.600" fill="#1E2A4A"/><path d="M24 -45 Q36 -40 45 -48" fill="none"' + s19("#1E2A4A", 3.6) + "/></g>"; }
  // somebody who walks to the right, feet at (0, 0), about 100 high
  function wlk91(w) { return w === "bear" ? gAt(0, 0, 1.02, act72("run", "bear", { bare: 1, t: 0.8 })) : w === "rabbit" ? gAt(0, 0, 0.96, act72("run", "rabbit", { bare: 1, t: 0.8 })) : w === "monkey" ? act72("run", "monkey", { bare: 1, t: 0.8 }) : w === "duck" ? gAt(0, 0, 1.24, side21("duck", { run: 1 })) : w === "frog" ? gAt(0, 0, 1.12, frg91()) : w === "penguin" ? pen91() : gAt(0, 0, 0.98, qud46(w, { run: 1 })); }
  // sits on the floor and looks to us
  function sit91(w) { return w === "bear" ? act72("sit", "bear", { still: 1 }) : w === "rabbit" ? act72("sit", "rabbit", { still: 1, bare: 1 }) : w === "frog" ? gAt(0, 0, 1.1, ani76("frog", "stand", { still: 1 })) : w === "penguin" ? gAt(0, -6, 0.86, act74("penguin", "sad", { still: 1 })) + [-1, 1].map(function (d) { return '<ellipse cx="' + d * 24 + '" cy="-8" rx="13" ry="15" fill="#FF9A2E"' + s19(K19, 4) + "/>"; }).join("") : gAt(0, 0, 0.92, sit46(w, {})); }
  var FC91 = ["#FFE3C2", "#D8ECC8", "#F7D3DC", "#CFE0F8"], FD91 = ["#A9927A", "#90A08C", "#A78E99", "#8C98B4"];
  function cam91() { return '<path d="M0 -52 L-26 0 M0 -52 L26 0 M0 -52 V-4"' + s19(K19, 9) + '/><path d="M0 -52 L-26 0 M0 -52 L26 0 M0 -52 V-4"' + s19("#C98A4B", 4) + "/>" + R30(-34, -96, 68, 46, 8, "#3F4A6B", K19, 5) + R30(-14, -108, 28, 14, 4, "#E5324E", K19, 4) + '<circle cy="-73" r="16" fill="#CFE9FB"' + s19(K19, 5) + '/><circle cy="-73" r="7" fill="#1E2A4A"/><circle cx="24" cy="-88" r="4" fill="#FFD23F"/>'; }
  function mbx91(x, y, c) { return gAt(x, y, 1, R30(-24, -26, 48, 26, 4, c, K19, 4) + '<path d="M-24 -26 L-18 -46 H30 L24 -26Z" fill="#FFF3B0"' + s19(K19, 4) + '/><path d="M24 -12 h12 v-10"' + s19(K19, 5) + ' fill="none"/><circle cx="36" cy="-24" r="5" fill="#FFD23F"' + s19(K19, 3) + "/>" + '<circle cx="2" cy="-54" r="6" fill="#FFE0C2"' + s19(K19, 2.6) + '/><path d="M-7 -36 L2 -50 L11 -36Z" fill="#E5637A"' + s19(K19, 2.6) + "/>") + '<g class="nte91"><path d="M' + (x - 8) + " " + (y - 66) + " v-18 l14 -4 v18\"" + s19("#C2410C", 4) + ' fill="none"/><circle cx="' + (x - 12) + '" cy="' + (y - 66) + '" r="5" fill="#C2410C"/><circle cx="' + (x + 2) + '" cy="' + (y - 70) + '" r="5" fill="#C2410C"/></g>'; }
  // one floor of the shop with the elevator in the middle of the wall (cab91: the room of the elevator, lfd91: its two doors over it); n 0..3, on: the lamps are lit, the surprise plays
  function flo91(n, on) {
    var c = on ? FC91[n] : FD91[n], h = R30(0, 0, 600, 334, 0, c) + '<path d="M0 236 H600 V334 H0Z" fill="' + (on ? "#D9A06A" : "#9A7A62") + '"/><path d="M0 236 H600"' + s19("#8A5628", 5) + "/>"; h += [70, 530].map(function (x) { return '<path d="M' + x + ' 0 V34"' + s19(K19, 4) + '/><path d="M' + (x - 22) + " 54 L" + (x - 10) + " 32 H" + (x + 10) + " L" + (x + 22) + ' 54Z" fill="#E5324E"' + s19(K19, 4) + '/><circle cx="' + x + '" cy="58" r="8" fill="' + (on ? "#FFF3B0" : "#6B7388") + '"' + s19(K19, 3) + "/>"; }).join("");
    if (n === 1) h += shl90(486, 126, 108, []) + (on ? mbx91(530, 126, "#8C5BC9") : gAt(530, 126, 1, R30(-24, -26, 48, 26, 4, "#8C5BC9", K19, 4)));
    if (n === 2) h += svw91(484, 78, 112, 70, '<path d="M0 62 H180"' + s19(K19, 8) + '/><path d="M0 62 H180"' + s19("#C9D2E3", 3) + "/>" + '<g class="' + (on ? "trn91" : "") + '">' + gAt(on ? 0 : 56, 60, 1, toy90("train")) + "</g>", "0 0 112 70");
    if (n === 3) h += on ? [[40, 0], [96, 0.9], [150, 1.7], [486, 0.5], [512, 1.4], [570, 2.2], [66, 2.4], [524, 0.1], [120, 1.2], [540, 2.6]].map(function (b, i) { return '<g class="bub91" style="animation-delay:-' + b[1] + 's"><circle cx="' + b[0] + '" cy="300" r="' + (9 + i % 4 * 4) + '" fill="#E4F4FF"' + s19("#5AA2EC", 3.6) + '/><path d="M' + (b[0] - 4) + ' 295 q2 -5 6 -4"' + s19("#fff", 3) + ' fill="none"/></g>'; }).join("") + gAt(536, 252, 1.05, cam91()) : gAt(536, 252, 1.05, cam91());
    return h + (n < 3 ? R30(8, 74, 38, 40, 8, "#fff", K19, 4) + tt9(String(n), 27, 104, 28, "#1E2A4A", 800) : "") + cab91(n);
  }
  // the elevator: a small room behind the wall, x 150 .. 450, y 64 .. 236; over it the number of the floor, at the right the two buttons
  function cab91(n) {
    var h = R30(150, 64, 300, 172, 0, "#C9D6EA") + R30(186, 64, 228, 132, 0, "#EDF3FB", "#8FA0B8", 4) + '<path d="M243 66 V194 M300 66 V194 M357 66 V194"' + s19("#C3CEE2", 4) + '/><path d="M186 196 L150 236 H450 L414 196Z" fill="#8C6BC9"' + s19("#5B3F9A", 4) + '/><path d="M150 64 L186 64 V196 L150 236Z M450 64 L414 64 V196 L450 236Z" fill="#AFC0DA"' + s19("#8FA0B8", 4) + '/><path d="M192 152 H408"' + s19(K19, 9) + '/><path d="M192 152 H408"' + s19("#FFC93C", 4) + "/>" + R30(258, 64, 84, 12, 5, "#FFF6C4", "#E0A81E", 3);
    return h + '<path d="M143 238 V57 H457 V238"' + s19(K19, 20) + ' fill="none"/><path d="M143 238 V57 H457 V238"' + s19("#E5324E", 10) + ' fill="none"/><path d="M134 238 H466"' + s19(K19, 7) + "/>" + R30(256, 31, 88, 32, 8, "#1E2A4A", K19, 4) + tt9(String(n), 284, 57, 27, "#FFD23F", 800) + '<path d="M314 54 V42 M307 47 L314 39 L321 47"' + s19("#FFD23F", 4) + ' fill="none"/>' + R30(471, 146, 24, 48, 6, "#E8EEF8", K19, 3.6) + '<circle cx="483" cy="159" r="7" fill="#FFD23F"' + s19(K19, 2.6) + '/><circle cx="483" cy="181" r="7" fill="#fff"' + s19(K19, 2.6) + "/>";
  }
  // the two doors slide apart; u 0 shut .. 1 open
  function lfd91(u) {
    var w = 150 - 132 * u, d = function (x, e) { return R30(x, 66, w, 169, 0, "#9FB2CE", K19, 4) + (w > 60 ? R30(x + 14, 82, w - 28, 136, 6, "#B9C8DE", "#7F92B0", 3) : '<path d="M' + (x + w / 2) + ' 76 V226"' + s19("#DCE6F4", 4) + "/>") + '<path d="M' + e + ' 66 V235"' + s19(K19, 5) + "/>"; };
    return d(150, 150 + w) + d(450 - w, 450 - w);
  }
  // far is a bit smaller than near; the shadow under the feet
  function dep91(y) { return 0.8 + 0.22 * (y - 224) / 92; }
  function sdw91(w) { return '<ellipse rx="' + { bear: 38, rabbit: 36, cat: 52, dog: 52, frog: 46, penguin: 32 }[w] + '" ry="9" fill="#B07A35"/>'; }

  /* ---------- game 3: photos ---------- */
  var CP91 = { duck: ["tub", 1.12, 190, 400, "#CFE9FB"], mouse: ["cup", 1.4, 170, 350, "#FFE9B8"], monkey: ["pot", 1.5, 180, 378, "#D8ECC8"] };
  function who91(w, act) { return w === "duck" ? gAt(0, 0, 1.36, dck62({ laugh: act })) : w === "mouse" ? gAt(0, 0, 1.4, mou91()) : gAt(0, 0, 1.06, act72(act || "stand", "monkey", { still: 1, bare: 1 })); }
  function dyy91(w) { return w === "duck" ? 30 : w === "mouse" ? 44 : 38; }
  // friend w at (x, y) with its thing; ins: drawn between the walls of the thing
  function pai91(w, x, y, ins) { var c = CP91[w], k = c[1]; return gAt(c[2], 312, k, con90(c[0], ins ? gAt((x - c[2]) / k, (y - 312) / k + 6, 1 / k, who91(w)) : "")) + (ins ? "" : gAt(x, y, 1, who91(w))); }
  function pos91(w, s) { var c = CP91[w]; return s === "in" ? [c[2], 306 - dyy91(w) * c[1]] : [c[3], 314]; }
  function bck91(w) { return R30(0, 0, 600, 270, 0, CP91[w][4]) + R30(0, 262, 600, 80, 0, "#D9A06A", "#8A5628", 5); }
  // a paper photo, middle at (0, 0), 120 x 104; m: "ok" | "no" (a silly one); box: three boxes walk away in the background
  function pht91(w, m, o) {
    o = o || {}; var s = w === "monkey" ? "in" : "out", p = pos91(w, s), h = bck91(w), vb = w === "duck" ? "50 100 440 300" : w === "mouse" ? "60 116 400 273" : "50 90 440 300";
    if (m !== "no") h += (o.box ? [[330, "b", 0.5], [408, "d", 0.44], [470, "u", 0.38]].map(function (b) { return gAt(b[0], 262, b[2], box90({ feet: b[1], walk: 1 })); }).join("") : "") + pai91(w, p[0], p[1], s === "in");
    else if (w === "duck") h += gAt(190, 312, 1.12, con90("tub", "")) + [[120, 190, 2.4], [170, 130, 3], [240, 150, 2.6], [300, 200, 2.2], [90, 250, 1.8], [340, 250, 1.8]].map(function (d) { return gAt(d[0], d[1], d[2], '<path d="M0 0 q-9 15 0 21 q9 -6 0 -21Z" fill="#5BB3E6"' + s19("#2F7FB8", 2.4) + "/>"); }).join("") + '<path d="M120 236 L108 180 L146 214 L172 140 L198 210 L250 166 L250 236Z" fill="#8FD0F2"' + s19("#2F7FB8", 5) + "/>";
    else if (w === "mouse") h += gAt(250, 330, 1.8, mou91()) + '<g transform="translate(250 206) rotate(180) scale(1.4)">' + con90("cup", "").replace(/<path d="M-60 2[^>]*>/, "") + "</g>";
    else h += gAt(150, 312, 1.5, con90("pot", "")) + '<path d="M500 250 Q430 270 420 210 Q414 170 446 172 Q466 176 456 196" fill="none"' + s19("#5A3110", 22) + '/><path d="M500 250 Q430 270 420 210 Q414 170 446 172 Q466 176 456 196" fill="none"' + s19("#A8653A", 13) + "/>";
    return R30(-60, -52, 120, 104, 5, "#fff", K19, 3.6) + svw91(-53, -45, 106, 74, h, vb) + R30(-53, -45, 106, 74, 2, "none", K19, 3);
  }

  /* ---------- game 4: boxes that walk. A friend in its box, or in front of it with the rope; feet at y = 0, middle of the group at x = 0, looks to the right ---------- */
  var BK91 = { monkey: 1.06, duck: 0.92, mouse: 0.74 }, BF91 = { monkey: "m", duck: "d", mouse: "u" }, BC91 = { monkey: 0, duck: 1, mouse: 2 }, BS91 = { monkey: "ball", duck: "star", mouse: "car" };
  function hed91(w) { return w === "monkey" ? act72("stand", "monkey", { still: 1, bare: 1 }) : w === "duck" ? gAt(0, 0, 1.2, dck62({})) : gAt(0, 0, 1.35, mou91()); }
  // o.toy: this toy lies in the box, o.open
  function grp91(w, inn, walk, o) {
    o = o || {}; var k = BK91[w] * (inn ? 1 : 0.9), T = o.toy ? gAt(36, 8, 0.62, toy90(o.toy)) : "";
    if (inn) return gAt(0, 0, k, box90({ lid: "open", feet: BF91[w], walk: walk, c: BC91[w], s: BS91[w], dy: w === "monkey" ? 24 : w === "duck" ? 34 : 26, h: T + gAt(-8, 0, 1 / k, hed91(w)) }));
    var bx = w === "monkey" ? -54 : w === "duck" ? -44 : -34, hx = w === "monkey" ? 74 : w === "duck" ? 72 : 58, r = bx + 65 * k, P = w === "monkey" ? [hx - 18, -52] : w === "duck" ? [hx - 22, -36] : [hx - 12, -24];
    return gAt(bx, 0, k, box90({ lid: o.open ? "open" : "shut", feet: "", c: BC91[w], s: BS91[w], h: T, dy: 40 })) + rop90(r, -26 * k, P[0], P[1]) + '<circle cx="' + r + '" cy="' + -26 * k + '" r="5" fill="#E5324E"' + s19(K19, 3) + "/>" + gAt(hx, 0, 1, walk ? (w === "mouse" ? '<g class="hop91">' + hed91(w) + "</g>" : wlk91(w)) : hed91(w)) + '<circle cx="' + P[0] + '" cy="' + P[1] + '" r="6.500" fill="' + { monkey: "#E9B77F", duck: "#FFD84D", mouse: "#C9CED8" }[w] + '"' + s19({ monkey: "#5A3110", duck: "#8A5F00", mouse: "#6B7388" }[w], 3) + "/>";
  }
  function wid91(w, inn) { return inn ? 150 : w === "monkey" ? 216 : w === "duck" ? 196 : 162; }

  /* ---------- the big box of the free part and the song: x 24 .. 576, rim at y 204, bottom at 306; n friends in it: it gets fatter ---------- */
  function bgb91() { return '<path d="M30 204 L58 176 H542 L570 204Z" fill="#C08B4E"' + s19(K19, 5) + "/>" + R30(34, 198, 532, 70, 0, "#5B3716"); }
  function bgf91(n) { var b = 4 + n * 5; return '<path d="M30 204 L4 228 L10 238 L32 220 M570 204 L596 228 L590 238 L568 220" fill="#CB9A5F"' + s19(K19, 5) + '/><path d="M30 204 H570 Q' + (570 + b) + " 256 570 306 H30 Q" + (30 - b) + ' 256 30 204Z" fill="#E3B981"' + s19(K19, 5) + "/>" + R30(290, 204, 20, 102, 0, "#F3D9A8") + '<path d="M30 204 H570"' + s19(K19, 5) + "/>" + [[52, 236], [52, 266], [548, 236], [548, 266]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#4A2C12"' + s19("#7A4E22", 3) + "/>"; }).join("") + stk90("star", 214, 256) + stk90("star", 386, 256); }
