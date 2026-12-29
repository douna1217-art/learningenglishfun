  /* ===================== The Shelf That Shakes: art of the four games, prefix 94 (needs shelf.js 93, box.js 90, act.js 72, ship.js 74) ===================== */
  var CO94 = { on: "#1D6FB8", off: "#D2470E", by: "#2B8A3E" };
  // the sentence with its little word in colour, only after a right pick
  function spl94(it) { var t = it.vt.slice(it.vt.indexOf(" ") + 1), w = " " + it.k + " ", i = t.indexOf(w); return [t.slice(0, i), it.k, t.slice(i + w.length)]; }
  function tag94(it, x, y, s) {
    var P = spl94(it), C = CO94[it.k], a = wd20(P[0], 30), b = wd20(P[1], 30) + 20, c = wd20(P[2], 30), W = a + b + c + 44; s = s || 1;
    return gAt(Math.max(W * s / 2 + 6, Math.min(594 - W * s / 2, x)), y, s, '<g class="pop69">' + R30(-W / 2, -27, W, 54, 12, "#fff", C, 5) + tt9(P[0], -W / 2 + 14 + a / 2, 11, 30, "#1E2A4A", 800) + R30(-W / 2 + a + 22, -19, b, 38, 9, C) + tt9(P[1], -W / 2 + a + 22 + b / 2, 11, 30, "#fff", 800) + tt9(P[2], W / 2 - 14 - c / 2, 11, 30, "#1E2A4A", 800) + "</g>");
  }
  function yes94(it) { var P = spl94(it); ok31('<span class="wd69">' + P[0] + ' <b style="color:' + CO94[it.k] + '">' + P[1] + "</b> " + P[2] + "</span>"); }
  function snd94(k) { SFX[k + "93"](); }
  SFX.tap94 = function () { bz(900, 0, 0.03, "square", 0.08); bz(450, 0.01, 0.04, "triangle", 0.2); };
  SFX.plu94 = function () { bz(210, 0, 0.1, "sine", 0.6); bz(120, 0.05, 0.2, "sine", 0.6); };
  SFX.whr94 = function () { for (var i = 0; i < 7; i++) bz(500 + i * 90, i * 0.03, 0.03, "square", 0.025); };
  SFX.rll94 = function () { for (var i = 0; i < 8; i++) bz(120 + (i % 2) * 30, i * 0.08, 0.06, "triangle", 0.22); };
  function rab94(v) { return act72(v || "stand", "rabbit", v ? { bare: 1 } : { bare: 1, still: 1 }); }
  function mnk94(v) { return act72(v || "stand", "monkey", v ? { bare: 1 } : { bare: 1, still: 1 }); }
  function bea94(v) { return act72(v || "stand", "bear", v ? { bare: 1 } : { bare: 1, still: 1 }); }
  function pen94(v) { return gAt(0, 0, 0.72, act74("penguin", v || "stand", v ? {} : { still: 1 })); }
  // a toy of the games, bottom at (0, 0), about 76 high
  function tyy94(w) { return w === "penguin" ? pen94() : gAt(0, 0, w === "duck" ? 1.35 : 1.2, toy90(w)); }
  // glitter from a little pot over somebody's head; (0, 0) = the head
  function gli94() { var i, h = ""; for (i = 0; i < 22; i++) { var a = i * 0.9, r = 18 + (i * 17) % 46; h += '<g class="gli94" style="--dx:' + (Math.cos(a) * r).toFixed(0) + "px;--dy:" + (Math.sin(a) * r * 0.7 + 16).toFixed(0) + 'px"><circle r="4.500" fill="' + ["#FFD23F", "#FF8FB3", "#6FC0F0", "#9BD27F"][i % 4] + '"' + s19(K19, 1.6) + "/></g>"; } return h; }

  /* ---------- game 1: the bookcase, its top at y = 150, x 180 .. 420, the floor line at 306 ---------- */
  function she94(L) {
    return R30(190, 160, 220, 140, 0, "#8A5628") + [[206, 250, "#5DB85C"], [234, 236, "#2F7FD9"], [262, 244, "#FFD23F"], [330, 240, "#8C5BC9"], [358, 250, "#E5324E"], [206, 172, "#FFD23F"], [234, 180, "#E5637A"], [300, 176, "#2F9E8F"], [340, 172, "#2F7FD9"], [368, 182, "#5DB85C"]].map(function (b) { return R30(b[0], b[1], 24, (b[1] < 200 ? 220 : 290) - b[1], 2, b[2], K19, 3); }).join("") + R30(182, 218, 236, 12, 2, "#C98A4B", K19, 4) + R30(182, 288, 236, 14, 2, "#C98A4B", K19, 4) + R30(180, 156, 15, 150, 3, "#C98A4B", K19, 4.6) + R30(405, 156, 15, 150, 3, "#C98A4B", K19, 4.6) + '<g transform="translate(0 150)">' + (L || "") + "</g>" + R30(172, 150, 256, 15, 4, "#E0A55F", K19, 5);
  }

  /* ---------- the cup that never falls, very near: a table that ends at x = 390; k "eng": the ledge in the cab of the toy engine ---------- */
  function cup94(my, k, key, cb) {
    var day = k !== "night", h = k === "eng" ? R30(0, 0, 600, 340, 0, "#5DB85C") + R30(60, 34, 480, 196, 12, "#BFE6FB", K19, 9) + '<path d="M64 200 Q200 150 330 196 T536 176 V226 H64Z" fill="#9BD27F"/>' + gAt(502, 306, 1.6, ber82("stand", {})) : R30(0, 0, 600, 340, 0, day ? "#FFE3C2" : "#33427C") + [0, 1, 2, 3, 4, 5].map(function (i) { return R30(i * 110 + 30, 0, 26, 340, 0, day ? "#FFD9AF" : "#3B4B8A"); }).join("") + gAt(556, 334, 1.25, rob93({})) + gAt(474, 344, 1.25, mnk94());
    if (k === "dark") h = R30(0, 0, 600, 340, 0, "#202C5C") + '<circle cx="262" cy="180" r="176" fill="#FFE3C2"' + s19("#FFD23F", 6) + "/>" + gAt(520, 334, 1.7, mfl94().replace(/^/, '<g transform="scale(-1 1)">') + "</g>");
    in28("ov", "<g>" + h + R30(k === "eng" ? 60 : -10, 226, k === "eng" ? 330 : 400, 32, 7, "#D9974F", K19, 7) + (k === "eng" ? "" : R30(310, 258, 26, 90, 2, "#B87738", K19, 6)) + gAt(116, 228, 1.9, gls93(3)) + '<g id="cq">' + cup93() + "</g></g>"); SFX.rum93(); SFX.cho93(0.4);
    run37(T(1300), function (u) { mv73("cq", mix47(214, 352, u) + 2 * Math.sin(u * 60), 228, 2, 3 * Math.sin(u * 50)); }, function () { run37(T(900), function (u) { mv73("cq", 352, 228, 2, 17 * Math.sin(u * 14) * (1 - u)); }, function () { SFX.on93(); say(key, function () { later(function () { if (my === run) { in28("ov", ""); cb(); } }, T(250)); }); }); });
  }

  /* ---------- game 2: the long dark shop, three screens ---------- */
  var FU94 = [["chair", 116], ["drum", 712], ["clock", 1322]];
  function fur94(k) { return k === "chair" ? gAt(0, 0, 1.15, chr93("")) : k === "drum" ? gAt(0, 0, 0.84, drm93({})) : gAt(0, 0, 1.15, clk93()); }
  function lit94(h) { var i, s = R30(-20, -10, 1840, 290, 0, "#FFE3C2"); for (i = 0; i < 30; i++) s += R30(i * 60 + 22, -10, 14, 290, 0, "#FFD9AF"); s += R30(-20, 262, 1840, 90, 0, "#D9A06A", "#8A5628", 5) + FU94.map(function (f) { return gAt(f[1], 306, 1, fur94(f[0])); }).join(""); return s + gAt(470, 96, 0.8, R30(-60, -44, 120, 88, 5, "#fff", K19, 5) + gAt(0, 34, 1, toy90("kite"))) + gAt(1070, 96, 0.8, R30(-60, -44, 120, 88, 5, "#fff", K19, 5) + gAt(0, 32, 1, toy90("star"))) + gAt(1640, 96, 0.8, R30(-60, -44, 120, 88, 5, "#fff", K19, 5) + gAt(0, 32, 1, toy90("top"))) + (h || ""); }
  // without the light one sees only the big dark shapes
  function drk94() {
    var F = "#2C3A72", K = s19("#1A2350", 5); return R30(-20, -10, 1840, 290, 0, "#202C5C") + R30(-20, 262, 1840, 90, 0, "#2B2647", "#1A1A38", 5)
      + gAt(116, 306, 1.15, R30(-38, -132, 76, 74, 9, F) + '<path d="M-32 -50 V-4 M32 -50 V-4"' + s19(F, 13) + "/>" + R30(-44, -60, 88, 16, 5, F)) + gAt(712, 306, 0.84, '<path d="M-95 -92 V-14 Q0 14 95 -14 V-92 Q0 -124 -95 -92Z" fill="' + F + '"' + K + "/>") + gAt(1322, 306, 1.15, R30(-41, -150, 82, 150, 5, F, "#1A2350", 5)) + [470, 1070, 1640].map(function (x) { return R30(x - 48, 61, 96, 70, 4, F); }).join("");
  }
  function slp94(w) { return w === "teddy" ? gAt(0, 0, 0.744, [-11, 11].map(function (x) { return '<circle cx="' + x + '" cy="-81" r="6" fill="#C98A4B"/><path d="M' + (x - 6) + ' -81 q6 5 12 0"' + s19(K19, 3) + ' fill="none"/>'; }).join("")) : ""; }
  function zzz94(x, y) { return tt9("Z", x, y, 24, "#1D3F8A", 800) + tt9("z", x + 17, y - 15, 19, "#1D3F8A", 800); }
  // Monkey with the flashlight
  function mfl94() { return gAt(0, 0, 0.62, mnk94()) + '<path d="M14 -34 L36 -44 L42 -32 L20 -22Z" fill="#E5324E"' + s19(K19, 3.6) + '/><path d="M34 -46 L50 -56 L58 -38 L42 -30Z" fill="#FFD23F"' + s19(K19, 3.6) + "/>"; }

  /* ---------- game 3: the hill. The track as a list of points: along the foot, over the top; then from the right through the inside ---------- */
  function hil94(x) { if (x <= 290) return 296; var u, d; if (x < 430) { u = (x - 290) / 140; d = 0.45 * u + 0.55 * es39(u); } else if (x <= 540) d = 1; else { u = Math.min(1, (x - 540) / 120); d = 1 - 0.7 * (0.45 * u + 0.55 * es39(u)); } return 296 - 126 * d; }
  var PT94 = (function () { var A = [], x; for (x = 66; x <= 690; x += 3) A.push([x, hil94(x), Math.atan2(hil94(x + 3) - hil94(x - 3), 6) * 57.3, 0]); for (x = 650; x >= 484; x -= 3) A.push([x, 306, 0, 1]); return A; })();
  function pt94(x, c) { var i, b = 0, d = 1e9; for (i = 0; i < PT94.length; i++) if (PT94[i][3] === c && Math.abs(PT94[i][0] - x) < d) { d = Math.abs(PT94[i][0] - x); b = i; } return b; }
  var ST94 = { by: [226, 0], on: [460, 0], in: [502, 1] }, SZ94 = { by: [226, 250], on: [466, 106], in: [486, 257] };
  function trk94(A) { var d = A.map(function (p, i) { return (i ? "L" : "M") + p[0] + " " + (p[1] + 2); }).join(" "), z = ""; A.forEach(function (p, i) { if (i % 6 === 0) z += '<g transform="translate(' + p[0] + " " + (p[1] + 4) + ") rotate(" + p[2].toFixed(0) + ')">' + R30(-6, 0, 12, 8, 2, "#7A4E22") + "</g>"; }); return z + '<path d="' + d + '" fill="none"' + s19(K19, 7) + '/><path d="' + d + '" fill="none"' + s19("#C9D2E3", 2.6) + "/>"; }
  function land94() {
    var x, d = "M268 340 V304 L290 300"; for (x = 294; x <= 640; x += 6) d += " L" + x + " " + (hil94(x) + 4);
    return R30(0, 0, 600, 340, 0, "#BFE6FB") + '<circle cx="66" cy="66" r="26" fill="#FFD23F"' + s19("#F2A21D", 4) + "/>" + [[190, 70], [330, 46]].map(function (c) { return '<path d="M' + (c[0] - 34) + " " + c[1] + " q0 -18 18 -16 q8 -16 24 -6 q22 -4 22 18 q-2 8 -14 8 h-38 q-12 0 -12 -4Z\" fill=\"#fff\"/>"; }).join("") + R30(-6, 268, 612, 80, 0, "#9BD27F", "#5E9A45", 4) + '<path d="' + d + ' V340Z" fill="#6DBB57"' + s19("#2F7A2C", 5) + '/><path d="M402 318 V262 Q402 210 486 210 Q572 210 572 262 V318Z" fill="#7A4E22"' + s19(K19, 5) + '/><path d="M412 316 V262 Q412 220 486 220 Q562 220 562 262 V316Z" fill="#FFE59A"/>' + '<path d="M486 212 V226"' + s19(K19, 4) + '/><circle cx="486" cy="232" r="8" fill="#FFF6C9"' + s19(K19, 3) + "/>" + trk94([-14, -2, 10, 22, 34, 46, 58].map(function (x) { return [x, 296, 0, 0]; }).concat(PT94.filter(function (p) { return !p[3]; }))) + '<path d="M404 314 H570"' + s19(K19, 7) + '/><path d="M404 313 H570"' + s19("#C9D2E3", 2.6) + "/>";
  }
  function par94() { return R30(-50, -84, 100, 84, 5, "#FF8FB3", K19, 6) + R30(-9, -84, 18, 84, 0, "#FFD23F") + '<path d="M0 -84 Q-32 -116 -28 -88Z M0 -84 Q32 -116 28 -88Z" fill="#FFD23F"' + s19(K19, 5) + "/>"; }
  function hat94() { return '<path d="M-58 0 Q0 16 58 0 Q40 -12 32 -12 L26 -58 Q0 -68 -26 -58 L-32 -12 Q-40 -12 -58 0Z" fill="#8C5BC9"' + s19(K19, 5) + '/><path d="M-31 -20 Q0 -10 31 -20 L29 -32 Q0 -24 -29 -32Z" fill="#FFD23F"' + s19(K19, 3) + "/>"; }
  // the meadow with the cow, the track near us, a fence with an open gate
  function mea94(t) { return R30(0, 0, 600, 340, 0, "#BFE6FB") + '<path d="M0 110 Q150 60 300 104 T600 90 V340 H0Z" fill="#9BD27F"' + s19("#5E9A45", 4) + "/>" + [[60, 150], [250, 176], [560, 160], [160, 224], [300, 226]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + ' l-5 -12 M' + p[0] + " " + p[1] + " l0 -15 M" + p[0] + " " + p[1] + ' l6 -11"' + s19("#5E9A45", 3.6) + "/>"; }).join("") + '<g transform="translate(0 296)">' + rai93(600) + "</g>"; }

  /* ---------- game 4: the machine out of doors by the railway ---------- */
  function ram94() { return '<path d="M50 306 V110 H104 L236 200 V306Z" fill="#FFD23F"' + s19(K19, 5) + '/><path d="M50 114 H102 L236 204"' + s19("#fff", 5) + ' fill="none"/><path d="M66 288 V136 H98 L166 184Z" fill="#F2B52C"/>'; }
  function lmp94() { return R30(-16, -7, 32, 8, 3, "#5B6585", K19, 3.6) + '<path d="M0 -6 V-46"' + s19(K19, 6) + '/><path d="M-24 -42 L-13 -68 H13 L24 -42Z" fill="#FF8FB3"' + s19(K19, 4) + "/>"; }
  // the pieces of road on a table: "off" to the edge, "on" round in a circle, "by" to the lamp; the table top from x = -a .. a
  function roa94(w, a) { return w === "on" ? '<ellipse cx="' + -a * 0.22 + '" cy="-3" rx="' + a * 0.62 + '" ry="11" fill="none"' + s19("#5B6585", 11) + '/><ellipse cx="' + -a * 0.22 + '" cy="-3" rx="' + a * 0.62 + '" ry="11" fill="none"' + s19("#fff", 2) + "/>" : '<path d="M' + -a * 0.75 + " -3 H" + (w === "off" ? a - 4 : a * 0.36) + '"' + s19("#5B6585", 11) + '/><path d="M' + -a * 0.75 + " -3 H" + (w === "off" ? a - 6 : a * 0.34) + '"' + s19("#fff", 2) + "/>"; }
  // a picture of the desk: the table with the car, floor at (0, 0)
  function pcr94(w) { var car = gAt(0, 0, 0.72, toy90("car")); return '<g transform="translate(-14 0)">' + '<path d="M-52 -58 V-2 M44 -58 V-2"' + s19(K19, 11) + '/><path d="M-52 -58 V-3 M44 -58 V-3"' + s19("#B87738", 5) + "/>" + R30(-68, -66, 126, 12, 4, "#D9974F", K19, 4) + '<g transform="translate(0 -66)">' + (w !== "on" ? "" : "") + roa94(w, 62) + gAt(46, -3, 0.78, w === "off" ? "" : lmp94()) + (w === "off" ? "" : gAt(w === "on" ? -22 : 0, -6, 1, car)) + "</g></g>" + (w === "off" ? '<g transform="translate(66 -48) rotate(48)">' + car + "</g>" : ""); }
  function bll94(k) { return gAt(0, 0, k || 1, '<path d="M-24 0 H24 M0 0 V-8"' + s19(K19, 8) + '/><path d="M-30 -10 Q-22 -18 -22 -36 Q-20 -58 0 -58 Q20 -58 22 -36 Q22 -18 30 -10Z" fill="#FFD23F"' + s19(K19, 4.6) + '/><circle cy="-64" r="6" fill="#E5324E"' + s19(K19, 3.4) + '/><path d="M-12 -40 Q-10 -48 -4 -50"' + s19("#fff", 4) + ' fill="none"/>'); }
  // Jack, foot of the spring at (0, 0); u 0 .. 1 how far out, l: how far he leans to the right
  function jac94(u, l) { var H = 34 + 84 * u, i, d = "M0 0", x = 0, y = 0; for (i = 1; i <= 8; i++) { x = (l || 0) * Math.pow(i / 8, 2) + (i % 2 ? 13 : -13); y = -H * i / 8; d += " L" + x.toFixed(1) + " " + y.toFixed(1); } x = l || 0; return '<path d="' + d + '" fill="none"' + s19(K19, 9) + '/><path d="' + d + '" fill="none"' + s19("#C9D2E3", 4) + '/><g transform="translate(' + x.toFixed(1) + " " + -H + ") rotate(" + ((l || 0) * 0.6).toFixed(1) + ')">' + '<path d="M-30 6 L-16 -8 L0 8 L16 -8 L30 6 L18 16 H-18Z" fill="#FFD23F"' + s19(K19, 3.6) + '/><circle cy="-24" r="24" fill="#FFE0C2"' + s19(K19, 4.4) + '/><circle cx="-9" cy="-28" r="3.600" fill="#1E2A4A"/><circle cx="9" cy="-28" r="3.600" fill="#1E2A4A"/><circle cy="-20" r="5.500" fill="#E5324E"' + s19(K19, 2.6) + '/><path d="M-12 -14 Q0 -2 12 -14"' + s19(K19, 3.4) + ' fill="none"/><path d="M-23 -34 L-34 -62 L-10 -48 L0 -76 L10 -48 L34 -62 L23 -34Z" fill="#2F7FD9"' + s19(K19, 4) + "/></g>"; }
  // the box for Jack: 1.2 of the paper box; h between its walls; o: open
  function jbx94(h, o) { return gAt(0, 0, 1.2, o ? con90("box", h || "", { c: 1 }) : R30(-65, -78, 130, 78, 3, "#E3B981", K19, 5) + R30(-10, -78, 20, 78, 0, "#F3D9A8") + R30(-70, -90, 140, 16, 4, "#CB9A5F", K19, 5) + stk90("star", 36, -36)); }
  function pul94(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#E5324E"' + s19(K19, 4) + '/><circle cx="' + x + '" cy="' + y + '" r="4" fill="#fff"/>'; }
  // the sign between two posts; u: 0 rolled up .. 1 open
  function sig94(u, bow) { var H = 16 + 76 * u; return '<path d="M-118 0 V-206 M118 0 V-206"' + s19(K19, 15) + '/><path d="M-118 -2 V-206 M118 -2 V-206"' + s19("#C98A4B", 7) + "/>" + R30(-134, -214, 268, 14, 4, "#E5324E", K19, 5) + R30(-104, -200, 208, H, 5, "#FFF6E8", K19, 5) + (u > 0.95 ? tt9("TOY", 0, -166, 32, "#E5324E", 800) + tt9("STATION", 0, -132, 34, "#1D6FB8", 800) : "") + R30(-110, -200 + H - 9, 220, 16, 7, "#FFD23F", K19, 4) + (bow ? '<path d="M0 -188 Q-34 -218 -32 -186 Q-32 -168 0 -186 Q32 -168 32 -186 Q34 -218 0 -188Z" fill="#FF8FB3"' + s19(K19, 4) + "/>" : ""); }
  function doo94() { return R30(-46, -168, 92, 168, 5, "#C98A4B", K19, 6) + R30(-37, -159, 74, 156, 3, "#2F7FD9", K19, 4) + R30(-24, -146, 48, 50, 4, "#FFF3B0", K19, 4) + '<circle cx="24" cy="-72" r="6" fill="#FFD23F"' + s19(K19, 3) + "/>"; }
  function shk94(id, on) { var e = $(id); if (e) e.setAttribute("class", on ? "shk93" : ""); }
