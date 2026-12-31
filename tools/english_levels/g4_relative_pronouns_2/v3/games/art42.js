  /* ===================== Whose Box Is This? : pictures that only the games use (shared: ga/bolt4.js, gb/art2.js). Feet or base middle at (0, 0) ===================== */
  function at4(x, y, h, s, r, f) { s = s || 1; return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ")" + (r ? " rotate(" + r.toFixed(1) + ")" : "") + " scale(" + (f ? -s : s) + " " + s + ')">' + h + "</g>"; }
  function sn4(u, n) { return Math.sin(u * 6.283 * (n || 1)); }
  function cl2(u) { return u < 0 ? 0 : u > 1 ? 1 : u; }
  function sg2(u, a, b) { return cl2((u - a) / (b - a)); }
  function ray4(r, R, n, c) { var i, h = ""; for (i = 0; i < n; i++) { var a = i / n * 6.283; h += "M" + (Math.cos(a) * r).toFixed(1) + " " + (Math.sin(a) * r).toFixed(1) + " L" + (Math.cos(a) * R).toFixed(1) + " " + (Math.sin(a) * R).toFixed(1) + " "; } return '<path d="' + h + '"' + s19(c || "#E5533D", 5) + "/>"; }
  function pth2(d, c, w, k) { return '<path d="' + d + '" fill="none"' + s19(K19, w + 5) + '/><path d="' + d + '" fill="none"' + s19(c, w) + (k || "") + "/>"; }
  var RED4 = "#E5533D", PC2 = { Kim: ["#E5533D", "#FFD84D"], Ben: ["#2F6FD6", "#FFFFFF"], Dino: ["#8C5BD9", "#FFD84D"], Mo: ["#2FB36B", "#FFD84D"], Mia: ["#FF7A9C", "#FFFFFF"] };
  F4.Boy = ["#A87048", "#3A2418", "#F08A24", "#8A4300", "#5B4A3A", 0]; // the second boy of "the boys"
  /* ---------- places ---------- */
  function clo2(x, y, s) { return at4(x, y, '<path d="M-34 12 Q-48 10 -44 -4 Q-40 -16 -24 -12 Q-14 -32 8 -24 Q20 -34 32 -18 Q48 -14 42 2 Q40 12 30 12Z" fill="#fff"/>', s); }
  function tre2(x, y, s) { var C = [[-46, -108, 38], [44, -104, 38], [-22, -142, 42], [24, -144, 42], [0, -108, 44]]; return at4(x, y, '<path d="M-12 0 L-8 -90 H8 L12 0Z" fill="#8A5A34"' + s19(K19, 5) + "/>" + C.map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#3FA35B"' + s19(K19, 5) + "/>"; }).join("") + C.map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 2) + '" fill="#3FA35B"/>'; }).join(""), s || 1); }
  // y: where the grass begins; eve: late in the day
  function gdn2(y, eve) { return R30(0, 0, 600, 330, 0, eve ? "#FFC592" : "#BFE6FF") + (eve ? '<circle cx="306" cy="' + (y + 4) + '" r="44" fill="#FF8A4A"/>' : clo2(90, 104, 0.9) + clo2(500, 92, 1.1)) + '<path d="M0 ' + y + " Q150 " + (y - 26) + " 300 " + (y - 6) + " T600 " + (y - 8) + ' V330 H0Z" fill="' + (eve ? "#7DB85A" : "#9BD56A") + '"' + s19(eve ? "#4F7F34" : "#5E9E3A", 4) + "/>"; }
  // the wind: white curls that travel to the right; leaves, too
  function wnd2(u, Y) { return (Y || [92, 168, 244]).map(function (y, i) { var x = ((u * 210 + i * 260) % 860) - 180; return '<path d="M' + x.toFixed(0) + " " + y + " h110 q26 0 26 -16 q0 -14 -14 -14 q-12 0 -12 11 M" + (x + 26).toFixed(0) + " " + (y + 15) + ' h64" fill="none"' + s19("#fff", 5) + "/>" + at4(((u * 250 + i * 330) % 800) - 100, y + 34 + 12 * sn4(u + i * 0.3, 0.8), '<path d="M-9 0 Q0 -11 9 0 Q0 11 -9 0Z" fill="#F2A24A"' + s19("#9A5B22", 2.4) + "/>", 1, u * 300 % 360); }).join(""); }
  /* ---------- things ---------- */
  function prs2(w) { return A42X.pre42x(PC2[w]); }
  function hto2(c) { return at4(0, 98, hat4(c)); } // a hat; middle of its rim at (0, 0)
  function kit2(c, t) { return '<path d="M0 -40 L28 0 L0 46 L-28 0Z" fill="' + c + '"' + s19(K19, 4) + '/><path d="M0 -40 V46 M-28 0 H28"' + s19(K19, 2.4) + '/><path d="M0 46 Q-12 58 0 70 Q12 82 0 94" fill="none"' + s19(K19, 3) + '/><path d="M-7 62 L7 70 M-7 70 L7 62 M-7 86 L7 94 M-7 94 L7 86"' + s19("#E5533D", 4) + "/>"; }
  function str2(x, y, a, b, k) { var p = '<path d="M' + x.toFixed(1) + " " + y.toFixed(1) + " Q" + ((x + a) / 2).toFixed(1) + " " + ((y + b) / 2 + (k == null ? 14 : k)).toFixed(1) + " " + a.toFixed(1) + " " + b.toFixed(1) + '" fill="none"'; return p + s19(K19, 5) + "/>" + p + s19("#fff", 2.2) + "/>"; }
  // a scarf round a neck w wide; the long end blows to the right
  function scf2(w, u) { var q = 8 * sn4(u, 1.6); return '<path d="M' + (w - 8) + " 2 Q" + (w + 16) + " " + (-10 + q).toFixed(1) + " " + (w + 34) + " " + (4 + q).toFixed(1) + " L" + (w + 52) + " " + (-2 - q).toFixed(1) + " L" + (w + 54) + " " + (14 - q).toFixed(1) + " L" + (w + 34) + " " + (20 + q).toFixed(1) + " Q" + (w + 14) + " " + (8 + q).toFixed(1) + " " + (w - 10) + ' 14Z" fill="#E5324E"' + s19(K19, 4) + "/>" + R30(-w, -8, 2 * w, 19, 9, "#E5324E", K19, 4) + '<path d="M' + (w + 40) + " " + (4).toFixed(1) + ' v12"' + s19("#FFD84D", 0.01) + "/>"; }
  // the scarf that flies, about 110 long, middle at (0, 0)
  function scl2(u) { var a = 9 * sn4(u, 1.4), b = -a; return '<path d="M-56 ' + (-8 + a).toFixed(1) + " Q-28 " + (-22 + b).toFixed(1) + " 0 " + (-8).toFixed(1) + " T56 " + (-8 + b).toFixed(1) + " V" + (9 + b).toFixed(1) + " Q28 " + (22 + a * 0.5).toFixed(1) + " 0 9 T-56 " + (9 + a).toFixed(1) + 'Z" fill="#E5324E"' + s19(K19, 4) + '/><path d="M-46 ' + (-8 + a).toFixed(1) + " v15 M46 " + (-8 + b).toFixed(1) + ' v15"' + s19("#FFD84D", 5) + "/>"; }
  // an umbrella; the hand holds it at (0, 0); inv: blown inside out
  function umb2(inv) { return pth2("M0 -66 V12 q0 12 10 12 q9 0 9 -9", "#C98A45", 4) + (inv ? '<path d="M-56 -112 Q-34 -62 0 -60 Q34 -62 56 -112 Q34 -92 18 -104 Q0 -88 -18 -104 Q-34 -92 -56 -112Z" fill="#8C5BD9"' + s19(K19, 4) + "/>" : '<path d="M-58 -62 Q-54 -112 0 -114 Q54 -112 58 -62 Q44 -74 29 -62 Q14 -74 0 -62 Q-14 -74 -29 -62 Q-44 -74 -58 -62Z" fill="#8C5BD9"' + s19(K19, 4) + '/><path d="M0 -114 V-122 M0 -112 Q-24 -92 -29 -62 M0 -112 Q24 -92 29 -62"' + s19(K19, 3) + ' fill="none"/>'); }
  // a word on a paper bird, about 150 wide; looks right (f: left); the wings beat with u
  function brd2(t, u, f) { var w = 26 + 20 * sn4(u, 1.3); return '<g transform="scale(' + (f ? -1 : 1) + ' 1)"><path d="M-62 4 L-92 -18 L-86 16Z" fill="#DCEBFF"' + s19(K19, 4) + '/><path d="M-20 -18 L14 -18 L-24 ' + (-22 - w).toFixed(1) + 'Z" fill="#DCEBFF"' + s19(K19, 4) + '/><path d="M60 -14 L92 2 L60 16Z" fill="#FFD84D"' + s19(K19, 4) + "/>" + R30(-66, -24, 132, 48, 14, "#fff", K19, 4) + '</g>' + tt9(t, 0, 11, 32, WC2[t], 800) + '<circle cx="' + (f ? -56 : 56) + '" cy="-12" r="4" fill="' + K19 + '"/>'; }
  function mou2(o) { o = o || {}; return np23(mo(0, 0, 1)).replace(' id="mo"', ""); } // Mo from the front
  // every friend from the front; about as big as fr4
  function who2(w, o) { return w === "Mo" ? mou2(o) : w === "Dino" ? din51(o || {}) : fr4(w, o); }
  // a friend with a present in both hands
  function gif2(w, o) { o = o || {}; var q = {}, z; for (z in o) q[z] = o[z]; if (w === "Mo") return mou2() + at4(0, -8, prs2("Mo"), 0.62) + '<circle cx="-18" cy="-24" r="6" fill="#FF8FB1"' + s19(K19, 2.4) + '/><circle cx="18" cy="-24" r="6" fill="#FF8FB1"' + s19(K19, 2.4) + "/>"; q.L = [-18, -40]; q.R = [18, -40]; if (w === "Dino") { q.L = [-19, -30]; q.R = [19, -30]; } q.face = q.face == null ? "joy" : q.face; return who2(w, w === "Dino" ? { L: [-34, -26], R: [34, -26], face: "" } : { face: q.face, L: [-26, -30], R: [26, -30], hat: q.hat }) + at4(0, w === "Dino" ? -14 : -26, prs2(w), 0.62) + "" + (w === "Dino" ? "" : ""); }
  function nam2(x, y, w) { var a = wd20(w, 27) + 14; return R30(x - a / 2, y - 15, a, 30, 8, "#fff", K19, 3) + tt9(w, x, y + 10, 27, K19, 700); }
  // joints of a standing kid (kid42x) and of Mo from the side
  function stj2(x, fy, s, left, lean) { var d = left ? -1 : 1, l = lean || 0; return { left: left, hip: [x, fy - 33 * s], sh: [x + l, fy - 59 * s], hd: [x + l * 1.2 + d * 2 * s, fy - 85 * s], hf: [x + l + d * 5 * s, fy - 26 * s], hb: [x + l - d * 5 * s, fy - 26 * s], ff: [x + d * 7 * s, fy], fb: [x - d * 7 * s, fy] }; }
  function stm2(x, fy, s, left) { var d = left ? -1 : 1; return { arm: 19, left: left, hip: [x, fy - 19 * s], sh: [x + d * 2 * s, fy - 44 * s], hd: [x + d * 8 * s, fy - 66 * s], hf: [x + d * 8 * s, fy - 18 * s], hb: [x - d * 2 * s, fy - 18 * s], ff: [x + d * 6 * s, fy], fb: [x - d * 6 * s, fy] }; }
  /* ================= game 1: n = 1 ... 5, u seconds, bad: the wrong word; the ground is at y 312, Bolt stands on the right ================= */
  function pic12(n, u, bad, got) {
    var B = { face: bad ? "lost" : "joy" }, b = "", h = "", v = es39(cl2(u / 0.9)), X = 210, G = 314;
    if (n === 1) {
      h = got ? at4(X, G, gif2("Kim"), 1.25) : at4(X, G, fr4("Kim", { face: bad ? "sad" : "o", L: bad ? [-29, -23] : [-29, -112], R: bad ? [29, -23] : [40, -112] }), 1.25);
      if (bad) b = at4(mix47(X, 500, v), mix47(180, 176, v) - 60 * Math.sin(v * 3.14), hto2(RED4), 1.5, 360 * v); else h += at4(got ? 420 + 40 * sn4(u, 0.3) : X + 60 + (u * 60) % 210, 130 + 10 * sn4(u, 0.6), hto2(RED4), 1.25, 18 * sn4(u, 0.7));
    } else if (n === 2) {
      if (bad) h = at4(X, G, fr4("Ben", { face: "sad", L: [-42, -40], R: [42, -40] }), 1.25) + at4(mix47(380, 360, v), mix47(140, 296, v), kit2("#FFD84D"), 1, 70 * v);
      else { var kx = 380 + 14 * sn4(u, 0.5), ky = 122 + 9 * sn4(u, 0.7); h = str2(X + 52, G - 82, kx, ky + 4) + (got ? at4(X, G, fr4("Ben", { face: "joy", L: [-30, -34], R: [42, -66] }), 1.25) + at4(X - 14, G - 34, prs2("Ben"), 0.72) + '<circle cx="' + (X - 30) + '" cy="' + (G - 44) + '" r="7.500" fill="#F6C9A0"' + s19(K19, 3) + "/>" : at4(X, G, fr4("Ben", { face: "joy", R: [42, -66] }), 1.25)) + at4(kx, ky, kit2("#FFD84D")); }
    } else if (n === 3) {
      h = got ? at4(X, G, gif2("Dino"), 1.4) : at4(X, G, din51({ face: bad ? "o" : "", L: bad ? [-16, -50] : 0, R: bad ? [16, -50] : 0 }), 1.4);
      if (bad) { if (v < 1) b = at4(mix47(X, 520, v), mix47(250, 246, v) - 70 * Math.sin(v * 3.14), scl2(u)); else b = at4(500, G - 71, scf2(42, u)); } else h += at4(X, G - 58, scf2(38, u));
    } else if (n === 4) {
      var M = stm2(330, G, 1.55, 1); h = at4(140, G, din51({ face: bad ? "sad" : "", L: [-42, -38], R: [46, -56] }), 1.3) + (got ? at4(140, G - 54, scf2(35, u)) : "");
      if (got) h += at4(320, G, gif2("Mo"), 1.4); else {
        if (bad) { M.hf = [306, G - 98]; M.hb = [330, G - 98]; h += A42X.mo42x(M, 1.55, "Mo") + at4(mix47(200, 520, es39(cl2(u / 1.6))), 108 + 12 * sn4(u, 0.8), scl2(u)); if (u > 1.6) h = h.slice(0); }
        else { var x = mix47(190, 280, v); M.hf = [300, G - 54]; M.hb = [316, G - 58]; if (v < 1) { h += A42X.mo42x(M, 1.55, "Mo") + at4(x, mix47(120, G - 54, v), scl2(u)); } else { M.hold = at4(288, G - 54, scl2(u)); h += A42X.mo42x(M, 1.55, "Mo"); } }
      }
    } else {
      if (bad) b = at4(mix47(260, 330, v), 262 + 10 * sn4(u, 0.6), umb2(u > 0.5), 1.25, 22 * sn4(u, 0.8)); else h = at4(X, G, fr4("Mia", { face: "joy", R: [38, -56] }), 1.25) + at4(X + 48, G - 70, umb2(), 1.05, 7 + 3 * sn4(u, 0.7)) + '<circle cx="' + (X + 48) + '" cy="' + (G - 70) + '" r="7.500" fill="#F6C9A0"' + s19(K19, 3) + "/>";
    }
    return h + at4(500, G, bolt4(B), 0.95) + b;
  }
  /* ================= game 2: the pond; banner above y 60, the stones below y 266 ================= */
  function pnd2(R) { return R30(0, 0, 600, 330, 0, "#BFE6FF") + clo2(150, 92, 0.7) + clo2(400, 84, 0.8) + '<path d="M0 186 Q160 166 300 182 T600 178 V330 H0Z" fill="#9BD56A"' + s19("#5E9E3A", 4) + '/><path d="M0 200 H600 V272 H0Z" fill="#7FC4EC"' + s19("#2F7DB8", 4) + '/><path d="M180 218 q14 -7 28 0 M300 252 q14 -7 28 0 M250 210 q14 -7 28 0"' + s19("#fff", 4) + ' fill="none"/><path d="M-6 196 H128 Q158 226 132 276 H-6Z" fill="#9BD56A"' + s19("#5E9E3A", 4) + '/><path d="M606 196 H' + (R + 6) + " Q" + (R - 26) + " 226 " + R + ' 276 H606Z" fill="#9BD56A"' + s19("#5E9E3A", 4) + "/>"; }
  function frt2() { return '<path d="M-6 270 Q150 258 300 268 T606 264 V336 H-6Z" fill="#7DBB55"' + s19("#4F8A2E", 4) + "/>"; }
  function stn2(t, on) { return '<ellipse cx="0" cy="4" rx="64" ry="27" fill="#7C8AA2"' + s19(K19, 4) + '/><ellipse cx="0" cy="-2" rx="62" ry="25" fill="' + (on ? "#FFF0A8" : "#E8EDF5") + '"' + s19(K19, 3) + "/>" + tt9(t, 0, 9, 31, WC2[t], 800); }
  function dck2() { return '<path d="M-22 0 Q-27 -20 -7 -20 H9 Q25 -20 22 0Z" fill="#fff"' + s19(K19, 3.4) + '/><circle cx="14" cy="-27" r="10" fill="#fff"' + s19(K19, 3.4) + '/><path d="M23 -30 L35 -25 L23 -21Z" fill="#FF9A3D"' + s19(K19, 3) + '/><circle cx="16" cy="-29" r="2.400" fill="' + K19 + '"/>'; }
  function spl2(x, y, k) { return at4(x, y, '<path d="M-30 0 Q-34 -24 -44 -30 M-12 -4 Q-12 -34 -18 -46 M12 -4 Q12 -34 18 -46 M30 0 Q34 -24 44 -30" fill="none"' + s19("#2F7DB8", 9) + '/><path d="M-30 0 Q-34 -24 -44 -30 M-12 -4 Q-12 -34 -18 -46 M12 -4 Q12 -34 18 -46 M30 0 Q34 -24 44 -30" fill="none"' + s19("#fff", 4) + "/>", k || 1); }
  // Kim on the left bank, Ben on the right one. m: 0 waits, 1 the throw arrives, 2 the box falls and the duck brings it back; v 0 ... 1
  function thr2(m, v, u) {
    var fy = 250, s = 1.12, K = stj2(80, fy, s, 0), B = stj2(520, fy, s, 1), P0 = [115, 214], P1 = [485, 214], p = P0, h = "", bx = A42X.box42x({}), dk = "", inK = 1, inB = 0;
    K.hf = [118, 212]; K.hb = [104, 214]; B.hf = [484, 200]; B.hb = [492, 208];
    if (m === 1) { if (v > 0.12 && v < 0.88) { var t = sg2(v, 0.12, 0.88); inK = 0; p = [mix47(P0[0], P1[0], t), 214 - 390 * t * (1 - t)]; } else if (v >= 0.88) { inK = 0; inB = 1; } }
    if (m === 2) {
      if (v > 0.06 && v < 0.94) { inK = 0; if (v < 0.24) { var q = sg2(v, 0.06, 0.24); p = [mix47(P0[0], 310, q), 214 - 110 * Math.sin(q * 1.57)]; } else if (v < 0.42) p = [310 + 4 * sn4(v, 40), 104]; else if (v < 0.52) p = [310, mix47(104, 246, Math.pow(sg2(v, 0.42, 0.52), 2))]; else { var w = sg2(v, 0.56, 0.94); p = [mix47(310, 158, w), 246 + 3 * sn4(u, 1.2)]; dk = at4(p[0] + 64, 250 + 3 * sn4(u, 1.2), dck2(), 1.15, 0, 1); if (v < 0.6) dk += spl2(310, 236, 0.9); } }
      if (v < 0.52) dk = at4(430, 226, dck2(), 1.15, 0, 1);
    } else dk = at4(290 + 20 * sn4(u, 0.1), 226, dck2(), 1);
    if (!inK && v < 0.94) { K.hf = [116, 172]; K.hb = [104, 170]; } if (inK) K.hold = at4(P0[0], P0[1], bx, 0.52);
    if (inB) { B.hf = [482, 212]; B.hb = [496, 214]; B.hold = at4(P1[0], P1[1], bx, 0.52); }
    h = dk + A42X.kid42x("Kim", K, s, "Kim") + A42X.kid42x("Ben", B, s, "Ben") + (inK || inB ? "" : at4(p[0], p[1], bx, 0.52, m === 2 && v > 0.24 && v < 0.42 ? 8 * sn4(v, 30) : 0)); return h + nam2(80, 108, "Kim") + nam2(520, 108, "Ben");
  }
  // an oar through the rowlock P; g1, g2: where the hands hold it
  function oar2(P, a) { var d = [Math.cos(a), Math.sin(a)], A = [P[0] - 30 * d[0], P[1] - 30 * d[1]], Q = [P[0] + 50 * d[0], P[1] + 50 * d[1]]; return { h: pth2("M" + A[0].toFixed(1) + " " + A[1].toFixed(1) + " L" + Q[0].toFixed(1) + " " + Q[1].toFixed(1), "#D9A05B", 4) + at4(Q[0], Q[1], R30(-6, -9, 28, 18, 6, "#D9A05B", K19, 3), 1, a * 57.3), g1: [P[0] - 26 * d[0], P[1] - 26 * d[1]], g2: [P[0] - 16 * d[0], P[1] - 16 * d[1]] }; }
  // Mo and Mia row; at (0, 0) = the middle of the bottom of the boat
  function row2(u) {
    var a = (62 + 16 * sn4(u, 0.7)) / 57.3, O1 = oar2([-36, -38], a), O2 = oar2([66, -40], a);
    return A42X.mo42x({ arm: 17, hip: [-60, -32], sh: [-56, -58], hd: [-48, -80], hf: O1.g1, hb: O1.g2, ff: [-42, -20], fb: [-46, -18] }, 1.05, "Mo") + A42X.kid42x("Mia", { hip: [40, -30], sh: [42, -58], hd: [46, -85], hf: O2.g1, hb: O2.g2, ff: [66, -16], fb: [60, -14] }, 1, "Mia") + A42X.boat42x({}) + O1.h + O2.h;
  }
  function roS2(m, v, u) { var x = m === 1 ? mix47(270, 350, v) : 270, c = m === 2 ? Math.cos(v * 12.566) : 1; if (Math.abs(c) < 0.12) c = c < 0 ? -0.12 : 0.12; return '<g transform="translate(' + x.toFixed(1) + " " + (254 + 2 * sn4(u, 0.6)).toFixed(1) + ") scale(" + (1.08 * c).toFixed(3) + ' 1.08)">' + row2(m === 1 ? u * 1.4 : u) + "</g>" + (m === 2 && v > 0 && v < 1 ? '<ellipse cx="' + x + '" cy="250" rx="128" ry="14" fill="none"' + s19("#fff", 5) + "/>" + '<g transform="translate(' + x + ' 0)"></g>' : nam2(x - 60, 124, "Mo") + nam2(x + 56, 118, "Mia")) + (m === 2 && v > 0 && v < 1 ? at4(x - 34, 128, star31(0, 0, 12, "#FFD84D", "#8A5A08"), 1, v * 700) + at4(x + 40, 120, star31(0, 0, 12, "#FFD84D", "#8A5A08"), 1, -v * 700) : ""); }
  function hol2(m, v, u) { // Dino and the boat; 1: water comes in; 2: the boat leaves without Dino
    var X = 300, y = 254 + 2 * sn4(u, 0.6), bx = X + (m === 2 ? 170 * Math.sin(v * 3.14) : 0), f = m === 1 && v > 0.2 ? "o" : m === 2 && v > 0.1 && v < 0.9 ? "o" : "", alone = m === 2 && v > 0.06 && v < 0.94;
    var d = at4(X + 16, y - 10, din51({ face: f, L: m && f ? [-44, -70] : [-42, -38], R: m && f ? [44, -70] : [38, -40] }), 1.02), b = at4(bx, y, A42X.boat42x(m === 1 ? { hole: cl2(v * 1.6) } : {}), 1.08);
    return d + (alone ? '<path d="M230 238 Q316 224 402 238 V262 H230Z" fill="#7FC4EC"/>' + spl2(316, 240, 1.2) : "") + b + nam2(X + 16, 112, "Dino");
  }
  // Ben holds the rope that is tied to the boat; Kim steps out along it (1), or it lies slack and the boat turns away (2)
  function rop2(m, v, u) {
    var D = m === 2 ? -46 * Math.sin(cl2(v) * 3.14) : 0, O = [84 + D, -46], by = 298 + O[1], Rb = [272 + O[0], 264 + O[1]], w = m === 1 ? es39(cl2(v)) : 0, B = stj2(556, 304 + O[1], 1, 1, 6), Hf = [B.sh[0] - 26, B.sh[1] + 6], dl = Math.hypot(Hf[0] - Rb[0], Hf[1] - Rb[1]), Hb = [Hf[0] + 12 * (Hf[0] - Rb[0]) / dl, Hf[1] + 12 * (Hf[1] - Rb[1]) / dl], h, slack = m === 2 && v > 0.05 && v < 0.95 ? 1 : 0;
    B.hf = Hf; B.hb = Hb; B.ff = [546, 304 + O[1]]; B.fb = [566, 304 + O[1]]; h = at4(176 + O[0], by, A42X.boat42x({}));
    h += pth2("M" + Rb[0].toFixed(1) + " " + Rb[1].toFixed(1) + (slack ? " Q" + (Rb[0] + 40) + " 270 " + (Rb[0] + 80).toFixed(1) + " 252 T" + Hf[0].toFixed(1) + " " + Hf[1].toFixed(1) : " L" + Hf[0].toFixed(1) + " " + Hf[1].toFixed(1)) + " L" + Hb[0].toFixed(1) + " " + Hb[1].toFixed(1) + " Q" + (Hb[0] + 34) + " " + (Hb[1] - 4) + " 584 252", "#D9A05B", 4) + A42X.kid42x("Ben", B, 1, "Ben");
    function P(a, b) { return [mix47(a[0], b[0], w) + O[0], mix47(a[1], b[1], w) + O[1]]; } function on(p, r) { var t, q, z = Hf, bd = 1e9, e; for (t = 0; t <= 1; t += 0.01) { q = [mix47(Rb[0], Hf[0], t), mix47(Rb[1], Hf[1], t)]; if (q[0] < p[0]) continue; e = Math.abs(Math.hypot(q[0] - p[0], q[1] - p[1]) - r); if (e < bd) { bd = e; z = q; } } return z; }
    var hip = P([246, 262], [334, 276]), sh = P([262, 238], [346, 251]), hd = P([268, 212], [352, 225]), K = { hip: hip, sh: sh, hd: hd, hf: slack ? [sh[0] + 26, sh[1] - 18] : on(sh, 25), hb: slack ? [sh[0] + 18, sh[1] - 26] : on(sh, 12), ff: P([262, 288], [352, 304]), fb: P([236, 288], [312, 300]), face: slack ? "o" : "" };
    h += A42X.kid42x("Kim", K, 1, "Kim"); if (w < 0.5) h += at4(176 + O[0], by, '<path d="M-105 -38 Q-8 -30 108 -42 Q96 -8 66 0 H-70 Q-98 -8 -105 -38Z" fill="#C9553F"' + s19(K19, 4) + '/><path d="M-102 -30 Q-8 -22 104 -34" fill="none"' + s19("#F4F0E6", 5) + '/><circle cx="96" cy="-34" r="4" fill="#FFD84D"' + s19(K19, 2.4) + "/>");
    return h + nam2(hd[0], hd[1] - 42, "Kim") + nam2(556, 124, "Ben");
  }
  var SC2 = { throw: thr2, thrower: thr2, row: roS2, hole: hol2, rope: rop2 };
  /* ================= game 3: the picture above y 190; T: how many things (0 = not known yet), W: how many persons, f: 0 ... 1 the kites get free ================= */
  function puf2(x, y) { return at4(x, y, '<path d="M-22 10 Q-34 2 -24 -10 Q-22 -24 -6 -20 Q6 -30 16 -18 Q32 -14 26 2 Q28 14 12 14 Q-4 22 -22 10Z" fill="#fff"' + s19("#8FA0BA", 4) + "/>"); }
  function qst2(x, y) { return at4(x, y, bub4(38, tt9("?", 0, 17, 48, "#2F6FD6", 800))); }
  function pic32(n, T, W, u, f, o) {
    o = o || {}; f = es39(cl2(f || 0)); var h = gdn2(156), G = 186, tree = n !== 3 && n !== 4, sad = n === 3 || n === 5 || f > 0.5 ? "joy" : "sad", KC = ["#FFD84D", "#5BC0BE"], two = n === 1 || n === 3, th = "", pe = "", ha = [], i, c;
    if (tree) h += tre2(462, 176, 0.98);
    var PX = n === 2 || n === 4 ? [140, 226] : [150, 226];
    // the persons
    var nw = n === 2 || n === 4 ? 2 : 1, who = n === 3 ? ["Kim", "Kim"] : n === 4 ? ["Kim", "Dino"] : n === 2 ? ["Ben", "Boy"] : ["Ben", "Ben"], S = 0.86;
    if (!W) pe = qst2(180, 118); else for (i = 0; i < Math.max(W, nw); i++) {
      if (i >= W) { pe += puf2(PX[i], 140); continue; } c = { face: W !== nw ? "o" : sad, L: [-29, -23], R: [29, -23] };
      if (W === nw && T && (n === 3 || n === 5 || f > 0.02)) { if (n === 3 || n === 1) { c.L = [-36, -92]; c.R = [36, -92]; } else if (i === 1 || nw === 1) c.R = [40, -78]; }
      if (n === 4 && i === 1 && W === 2) c.R = [44, -66]; if (n === 4 && i === 1) { c.L = [-42, -38]; }
      ha[i] = [[PX[i] + c.L[0] * S, G + c.L[1] * S], [PX[i] + c.R[0] * S, G + c.R[1] * S]]; pe += at4(PX[i], G, who2(who[i], c), S);
    }
    var ok = W === nw;
    if (!T) th = qst2(n === 3 || n === 4 ? 420 : 440, n === 5 ? 70 : 74); else if (n === 5) {
      // a rope with big knots holds the presents
      var N = T, px = [360, 452], a = ok ? ha[0][1] : [270, 130], L = [mix47(384, 330, f), mix47(478, 420, f)], Y = [mix47(74, 150, f), mix47(52, 150, f)]; if (ok) th += pth2("M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " L" + L[0].toFixed(1) + " " + Y[0].toFixed(1) + " L" + L[1].toFixed(1) + " " + Y[1].toFixed(1), "#D9A05B", 5);
      for (i = 0; i < 2; i++) th += i >= N ? puf2(L[i], Y[i] + 10) : at4(L[i], Y[i] + 54, prs2(i ? "Mo" : "Dino"), 0.86) + '<g transform="translate(' + L[i].toFixed(1) + " " + Y[i].toFixed(1) + ')"><circle r="13" fill="#D9A05B"' + s19(K19, 4) + '/><path d="M-8 -5 Q0 6 8 -5 M-8 5 Q0 -6 8 5" fill="none"' + s19("#8A5A20", 3.4) + "/></g>";
    } else {
      var K0 = n === 3 ? [[330, 62], [450, 50]] : n === 4 ? [[300, 92], [396, 92]] : [[410, 62], [512, 66]], K1 = n === 4 ? [[430, 46], [396, 92]] : [[300, 44], [380, 60]], NT = two ? 2 : 1;
      for (i = 0; i < Math.max(T, NT); i++) {
        if (i >= T) { th += puf2(K0[i][0], K0[i][1]); continue; } var x = mix47(K0[i][0], n === 3 ? K0[i][0] : K1[i][0], f), y = mix47(K0[i][1], n === 3 ? K0[i][1] : K1[i][1], f), st = tree && f < 0.3, w = st ? 0 : 5 * sn4(u + i * 0.3, 0.6), k = n === 4 ? 0.8 : 0.82;
        if (ok && ha[0] && T === NT) { var hd = n === 4 ? ha[1][1] : n === 2 ? ha[1][1] : ha[0][i]; if (n === 3 || n === 4 || f > 0.02) th += str2(hd[0], hd[1], x + w, y + 3, n === 4 ? 4 : 16); else th += str2(x, y + 4, x - 8 + i * 6, y + 104, 0); } else th += str2(x + w, y + 3, x + w - (n === 4 ? 34 : 18), y + (n === 4 ? 36 : 96), 6);
        th += at4(x + w, y, kit2(KC[i]), k, st ? (i ? -22 : 24) : w);
      }
    }
    return h + (n === 4 || n === 3 ? th + pe : th + pe);
  }
  /* ================= game 4: who is where. Every friend is there in every round; Z = [friend, x] ================= */
  var Z42 = [[["Kim", 146], ["Ben", 236], ["Mo", 372], ["Dino", 538]], [["Kim", 118], ["Ben", 350], ["Dino", 446], ["Mo", 548]], [["Dino", 66], ["Mo", 184], ["Kim", 298], ["Ben", 540]], [["Ben", 120], ["Mo", 254], ["Kim", 382], ["Dino", 530]]], G42 = 290;
  function sgn2(t) { var a = wd20(t, 27) + 14; return R30(-a / 2, -16, a, 32, 6, "#FFF3B0", K19, 4) + tt9(t, 0, 10, 27, "#8E2C10", 800); }
  function flo2(x, y, a) { var i, h = '<path d="M0 6 V-26"' + s19(K19, 7) + '/><path d="M0 6 V-26"' + s19("#2FA36B", 3.4) + "/>"; for (i = 0; i < 5; i++) h += '<g transform="translate(0 -32) rotate(' + i * 72 + ')"><ellipse cy="-10" rx="7" ry="9.500" fill="#F48FB1"' + s19(K19, 2.4) + "/></g>"; return at4(x, y, h + '<circle cy="-32" r="6.500" fill="#FFD84D"' + s19(K19, 2.4) + "/>", 1, a); }
  // Mo holds a flower out to Kim; no face is covered
  function fld2(u) { var M = stm2(254, G42, 1.2), K = stj2(382, G42, 1.08, 1), d = 3 * sn4(u, 0.6); M.hf = [298 + d, 246]; K.hf = [352, 232]; K.hb = [354, 244]; return A42X.kid42x("Kim", K, 1.08, "Kim") + A42X.mo42x(M, 1.2, "Mo") + flo2(299 + d, 247, 56); }
  // g: { friend: extra picture (a present or a thing) }
  function pic42(r, u, F) {
    F = F || {}; var h = gdn2(206, 1), S = 0.92, Z = Z42[r];
    function st(w, x) { var q = F[w] || ""; return at4(x, G42, w === "Mo" ? mou2() : who2(w, { face: q === "joy" ? "joy" : q === "o" ? "o" : "" }), w === "Mo" ? 0.98 : w === "Dino" ? 0.98 : S); }
    if (r === 0) { var M = stm2(372, G42, 1.3), kx = 462 + 8 * sn4(u, 0.4), ky = 126 + 5 * sn4(u, 0.6), d = 4 * sn4(u, 0.7); M.hf = [404 + d, 236 - d]; M.hb = [392 + d, 246 - d]; h += str2(404 + d, 236 - d, kx, ky + 4, 6) + pth2("M" + (404 + d) + " " + (236 - d) + " L" + (392 + d) + " " + (246 - d), "#fff", 2) + st("Kim", 146) + st("Ben", 236) + st("Dino", 538) + A42X.mo42x(M, 1.3, "Mo") + at4(kx, ky, kit2("#FFD84D"), 1.15) + at4(kx, ky, sgn2("Ben"), 1); }
    else if (r === 3) { h += st("Ben", 120) + fld2(u) + st("Dino", 530); }
    else { var x = Z.filter(function (q) { return q[0] === "Kim"; })[0][1] + 60; h += at4(x, G42, fix4("Kim", u * 0.7), 1) + at4(x + 50, G42 - 12, sgn2("Dino")); Z.forEach(function (q) { if (q[0] !== "Kim") h += st(q[0], q[1]); }); }
    return h + Z.map(function (q) { return nam2(q[1] + (r === 3 ? 0 : 0), 311, q[0]); }).join("");
  }
  // what is in the presents
  function gft2(k) { return k === "kite" ? R30(-22, -26, 44, 26, 8, "#FFD84D", K19, 4) + '<path d="M-10 -26 V0 M0 -26 V0 M10 -26 V0"' + s19("#fff", 4) + "/>" + R30(-32, -30, 10, 34, 4, "#C98A45", K19, 3) + R30(22, -30, 10, 34, 4, "#C98A45", K19, 3) : k === "bell" ? '<path d="M-24 -2 Q-24 -34 0 -34 Q24 -34 24 -2Z" fill="#C9D3E2"' + s19(K19, 4) + "/>" + R30(-28, -4, 56, 8, 4, "#8FA0BA", K19, 3) + '<path d="M22 -22 L38 -28"' + s19(K19, 7) + '/><circle cx="0" cy="-37" r="4" fill="#FFD84D"' + s19(K19, 2.4) + "/>" : k === "gloves" ? [-17, 17].map(function (x, i) { return at4(x, 0, '<path d="M-11 0 V-20 Q-11 -36 0 -36 Q11 -36 11 -20 L18 -26 Q24 -20 11 -8 V0Z" fill="#2FB36B"' + s19(K19, 4) + "/>" + R30(-13, -6, 26, 9, 4, "#fff", K19, 3), 1, 0, i === 0); }).join("") : '<path d="M-30 0 V-16 L24 -34 Q32 -28 30 0Z" fill="#FFD84D"' + s19(K19, 4) + '/><circle cx="-10" cy="-8" r="5" fill="#E0A500"/><circle cx="10" cy="-18" r="5" fill="#E0A500"/><circle cx="18" cy="-6" r="4" fill="#E0A500"/>'; }
  function lmp2(y) { var h = '<path d="M0 ' + y + " Q150 " + (y + 34) + " 300 " + (y + 8) + " T600 " + (y + 4) + '" fill="none"' + s19(K19, 4) + "/>", i, C = ["#FFD84D", "#FF7A9C", "#7FE0C0", "#FFB347"]; for (i = 0; i < 8; i++) { var x = 40 + i * 74, t = (x % 300) / 300, q = 1 - t, v = x < 300 ? 68 * t * q + 8 * t * t : 8 * q * q - 36 * t * q + 4 * t * t; h += '<circle cx="' + x + '" cy="' + (y + v + 10).toFixed(1) + '" r="10" fill="' + C[i % 4] + '"' + s19(K19, 3) + "/>"; } return h; }
  // the last page of game 4: everybody has a present, Mia has none; got: Mia has the card
  function lst2(u, joy) { return gdn2(132, 1) + lmp2(12) + [["Kim", 70], ["Ben", 158], ["Dino", 430], ["Mo", 528]].map(function (q) { return at4(q[1], 184, gif2(q[0]), 0.86); }).join("") + at4(294, 186, fr4("Mia", { face: joy ? "joy" : "sad", L: joy ? [-42, -92] : [-10, -40], R: joy ? [42, -92] : [10, -40] }), 0.98); }
  // the start screen and the last picture
  function her4() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(1.14)">' + gdn2(230) + wnd2(1.2, [90, 180]) + "</g>" + at4(520, 356, bolt4({ face: "lost", R: [30, -60] }), 1.02) + at4(120, 352, fr4("Kim", { face: "o" }), 1.4) + at4(210, 352, "", 1) + '<path d="M196 356 Q236 316 316 314 Q396 316 436 356Z" fill="#8A5A34"' + s19(K19, 5) + "/>" + at4(316, 320, A42X.box42x({ open: 0.8 }), 1.5) + [["Kim", 250, 150, -14], ["Ben", 330, 92, 10], ["Dino", 410, 160, 16], ["Mo", 180, 86, -8]].map(function (q) { return at4(q[1], q[2], prs2(q[0]), 1.1, q[3]); }).join("") + "</g></svg>"; }
  function las4() { return gdn2(220, 1) + lmp2(30) + [["Kim", 56], ["Ben", 142], ["Dino", 420], ["Mo", 508]].map(function (q) { return at4(q[1], 312, gif2(q[0]), 1); }).join("") + at4(278, 316, gif2("Mia"), 1.25); }
