  /* ---------- lesson pictures of level k-12 (prefix 98) ---------- */
  SFX.spl98 = function () { bz(520, 0, 0.05, "sine", 0.4); bz(300, 0.05, 0.09, "sine", 0.4); [900, 1300, 1100].forEach(function (f, i) { bz(f, 0.14 + i * 0.06, 0.05, "sine", 0.16); }); };
  var C98 = ["#2B8A3E", "#7B2FB5"], W98 = ["from", "to"], M98 = ["the start", "the end"], E98 = ["The frog hops <i>from</i> the log.", "The frog hops <i>to</i> the flower.", "The sock goes <i>from</i> the farm <i>to</i> the sea."];
  function wrd98(i, x, y) { return '<g class="pop">' + R30(x - 98, y - 40, 196, 80, 18, "#fff", C98[i], 6) + gAt(x - 82, y + 28, 0.68, flg96(W98[i])) + txt80(W98[i], x + 32, y + 17, i ? 52 : 46, C98[i]) + "</g>"; }
  function lbl98(i, t, x, y) { var w = t.length * 16 + 40; return '<g class="pop">' + R30(x - w / 2, y - 25, w, 50, 15, C98[i], K19, 5) + txt80(t, x, y + 10, 30, "#fff") + "</g>"; }
  function fth98(k) { return '<g transform="scale(' + (k || 1) + ')"><path d="M0 0 Q-20 -22 -10 -56 Q12 -44 8 -14Z" fill="#FF8FB3"' + s19(K19, 4) + '/><path d="M4 12 Q0 -18 -8 -46"' + s19(K19, 2.6) + ' fill="none"/></g>'; }
  function bll98(k) { return '<g transform="scale(' + (k || 1) + ')"><path d="M-15 8 Q-14 -18 0 -18 Q14 -18 15 8Z" fill="#FFD23F"' + s19(K19, 4) + '/><circle cy="12" r="5" fill="#C98A1B"' + s19(K19, 3) + "/></g>"; }
  // Duck gets the boat out of the water: u 0 in the water ... 1 on the bank
  function net98(u) { var x = 330 - 30 * u, y = 270 - 78 * u; return stm96({ h: gAt(150, 226, 1.5, dck62({})) + '<path d="M176 168 L' + x + " " + (y - 2) + '"' + s19(K19, 11) + '/><path d="M176 168 L' + x + " " + (y - 2) + '"' + s19("#D9974F", 5) + "/>" + gAt(x + 34, y + 4, 1.25, boa96({})) + '<path d="M' + x + " " + (y - 8) + " Q" + (x + 34) + " " + (y + 34) + " " + (x + 76) + " " + (y - 14) + '" fill="none"' + s19(K19, 6) + "/>" }); }
  // the detective's desk in the evening
  function dsk98(h) { return R30(0, 0, 600, 330, 0, "#37305E") + '<path d="M150 66 L-30 262 H400Z" fill="#6E5A8C"/>' + R30(-6, 256, 612, 90, 0, "#9A5B34", K19, 5) + '<ellipse cx="190" cy="282" rx="190" ry="20" fill="#C98A4B"/>' + '<path d="M150 -4 V34"' + s19(K19, 7) + '/><path d="M108 70 Q112 30 150 30 Q188 30 192 70Z" fill="#2FA84F"' + s19(K19, 5) + '/><circle cx="150" cy="74" r="13" fill="#FFF0A0"' + s19(K19, 4) + "/>" + (h || ""); }
  function hat98() { return '<path d="M-46 -16 Q-30 -60 0 -60 Q30 -60 46 -16Z" fill="#C98A4B"' + s19(K19, 5) + '/><path d="M-30 -48 L-10 -16 M0 -60 V-16 M30 -48 L10 -16 M-40 -30 H40"' + s19("#8A5628", 3) + '/><path d="M-66 -10 Q-46 -24 -34 -16 H34 Q46 -24 66 -10 Q0 6 -66 -10Z" fill="#B5753C"' + s19(K19, 5) + "/>"; }
  function mag98(h) { return '<path d="M392 236 L470 300"' + s19(K19, 34) + '/><path d="M392 236 L470 300"' + s19("#8A5628", 22) + '/><circle cx="300" cy="150" r="132" fill="#FFF6DF"' + s19(K19, 22) + '/><circle cx="300" cy="150" r="132" fill="none"' + s19("#FFD23F", 11) + "/>" + (h || ""); }
  function bgs98(n) { return gAt(292, 206, 3.1, sok96({})) + (n > 0 ? gAt(268, 90, 1.7, bll98()) : "") + (n > 1 ? '<g class="pop">' + gAt(340, 110, 1.5, fth98()) + "</g>" : ""); }
  function sus98(i) { return gAt(108 + i * 192, 0, 1, R30(-86, 96, 172, 214, 14, "#FFF6DF", K19, 6) + '<circle cy="104" r="8" fill="#E5324E"' + s19(K19, 3.4) + "/>" + [gAt(-6, 284, 1.6, sna53({})), gAt(0, 222, 1.35, sta96({})), '<path d="M-54 300 Q-62 220 -36 176 Q-10 128 32 156 Q64 190 54 300Z" fill="#3A3558"' + s19(K19, 5) + "/>" + txt80("?", 0, 272, 96, "#FFD23F") + gAt(58, 168, 0.95, fth98())][i]); }
  // the stadium
  function std98(h, o) {
    var i, s = R30(0, 0, 600, 330, 0, "#BFE6FB") + R30(-6, 40, 612, 128, 0, "#5B6BB5", K19, 5), C = ["#FFD23F", "#FF8FB3", "#5DB85C", "#fff", "#FF9D3A", "#8FD6FA"];
    for (i = 0; i < 45; i++) s += '<circle cx="' + (14 + (i % 15) * 41 + (Math.floor(i / 15) % 2) * 18) + '" cy="' + (64 + Math.floor(i / 15) * 36) + '" r="13" fill="' + C[(i * 5 + Math.floor(i / 15)) % 6] + '"' + s19(K19, 3) + "/>";
    s += R30(-6, 160, 612, 22, 0, "#fff", K19, 4) + R30(-6, 182, 612, 160, 0, "#E98352") + '<path d="M0 200 H600 M0 318 H600"' + s19("#fff", 5) + "/>";
    return s + (o ? "" : "") + (h || "");
  }
  function mic98() { return R30(14, 110, 132, 52, 8, "#FFD23F", K19, 5) + gAt(66, 112, 1.05, dck62({})) + '<path d="M116 112 V74"' + s19(K19, 7) + '/><circle cx="116" cy="66" r="10" fill="#5C6684"' + s19(K19, 4) + "/>" + txt80("RACE", 80, 147, 28, K19); }
  // a trip in hops from x0 to x1 (ground y), u 0..1; the trail is a solid line; f(jumping) draws the traveller
  function hop98(x0, x1, y, n, u, c, f, H) {
    var q = Math.min(0.9999, u) * n, k = Math.floor(q), w = (x1 - x0) / n, i, d = "M" + x0 + " " + (y - 6), v = q - k, x = x0 + w * (k + v), z = 4 * v * (1 - v); H = H || 46; if (u >= 1) { x = x1; z = 0; k = n; }
    for (i = 0; i < k; i++) d += " q" + w / 2 + " " + -H * 1.7 + " " + w + " 0"; if (u > 0 && k < n) for (i = 1; i <= 8; i++) { var t = v * i / 8; d += " L" + (x0 + w * (k + t)).toFixed(1) + " " + (y - 6 - 4 * t * (1 - t) * H * 0.85).toFixed(1); }
    return '<path d="' + d + '" fill="none"' + s19("#fff", 11) + '/><path d="' + d + '" fill="none"' + s19(c || "#E08A00", 5) + "/>" + gAt(x, y - H * z, 1, f(z > 0.12));
  }
  function flo98(x, y, k) { return gAt(x, y, k, ani76("flower")); }
  function frj98(j, k) { return j ? gAt(0, 24 * k, k, ani76("frog", "jump", { still: 1 }).replace(/<ellipse[^>]*fill="#5A7A3A"[^>]*>/, "")) : gAt(0, 0, k, ani76("frog", "stand", { still: 1 })); }
  function rac98(u, o) { o = o || {}; return std98((o.from ? gAt(44, 296, 0.95, flg96("from")) : "") + (o.to ? gAt(520, 296, 0.95, flg96("to")) : "") + gAt(118, 308, 0.92, log65(118)) + flo98(478, 308, 1.75) + hop98(206, 412, 308, 2, u, 0, function (j) { return frj98(j, 1.3); }, 60)); }
  function rbr98(u, o) { o = o || {}; return std98((o.from ? gAt(24, 296, 0.95, flg96("from")) : "") + (o.to ? gAt(548, 296, 0.9, flg96("to")) : "") + gAt(120, 310, 0.95, con90("box")) + gAt(490, 310, 0.62, drm93({})) + hop98(208, 400, 310, 2, u, 0, function (j) { return act72(j ? "run" : "stand", "rabbit", { still: 1, bare: 1 }); }, 50)); }
  // three lanes: every rabbit really travels, arrives, waits, then again
  function lan98(i) {
    var y = 10 + i * 106, D = gAt(66, y + 88, 0.52, drm93({})), B = function (x) { return gAt(x, y + 90, 0.66, con90("box")); }, C = gAt(536, y + 90, 0.62, chr93("")), left = i === 1, x0 = left ? 456 : 142, dx = left ? -316 : 316;
    return R30(6, y, 588, 98, 16, ["#FFE3C2", "#DDF1D2", "#DCE9FB"][i], K19, 5) + (i === 2 ? B(66) + C : D + B(534)) + '<path d="M' + x0 + " " + (y + 86) + " h" + dx + '"' + s19("#fff", 9) + '/><path d="M' + x0 + " " + (y + 86) + " h" + dx + '"' + s19("#E08A00", 4) + "/>" + gAt(x0, y + 86, 1, '<g class="trv98" style="--dx:' + dx + 'px"><g class="hpp98"><g transform="scale(' + (left ? -0.6 : 0.6) + ' .6)">' + act72("run", "rabbit", { still: 1, bare: 1 }) + "</g></g></g>");
  }
  // sentence with its two parts; k 0 from, 1 to
  function frm98(k, n) {
    var T = ["The frog hops", W98[k], ["the log", "the flower"][k]], W = [244, 112, k ? 176 : 130], g = 10, x = (600 - W[0] - W[1] - W[2] - 2 * g) / 2;
    var A = k ? hop98(110, 350, 214, 2, 1, 0, function () { return gAt(0, 0, 1.5, ani76("frog", "stand", { still: 1 })); }, 62) + flo98(424, 214, 1.8) + gAt(504, 214, 1.25, flg96("to")) : gAt(76, 214, 1.25, flg96("from")) + gAt(206, 214, 1.15, log65(118)) + hop98(300, 540, 214, 2, 0.75, 0, function () { return frj98(1, 1.5); }, 62);
    return R30(0, 0, 600, 330, 0, "#FFF1DC") + A + T.map(function (t, i) { var on = n > i, m = i === 1, x0 = x; x += W[i] + g; return '<g class="' + (n === i + 1 ? "pop" : "") + '">' + R30(x0, 248, W[i], 60, 14, on ? (m ? C98[k] : "#fff") : "#F1E2C8", on ? (m ? K19 : "#8A5628") : "#D9C3A0", 5) + (on ? txt80(t, x0 + W[i] / 2, 290, 33, m ? "#fff" : K19) : "") + "</g>"; }).join("");
  }
  // the play rug from above; o.b [x, y, angle], o.w words: [start, end] (0 ... 1: the swap), o.from, o.to
  var PLC98 = { school: 92, pond: 300, park: 508 };
  function bus98(x, y, a) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ') scale(.82)">' + '<path d="M-30 -24 h12 M14 -24 h12 M-30 24 h12 M14 24 h12"' + s19(K19, 9) + "/>" + R30(-44, -22, 88, 44, 10, "#FFD23F", K19, 5) + R30(20, -16, 14, 32, 4, "#BFE6FB", K19, 3.4) + R30(-34, -13, 44, 26, 5, "#F2B51D", K19, 3) + '<circle cx="42" cy="-13" r="4" fill="#fff"/><circle cx="42" cy="13" r="4" fill="#fff"/></g>'; }
  function rug98(o) {
    o = o || {}; var sg = function (t, x) { var w = t.length * 14 + 22; return R30(x - w / 2, 102, w, 32, 8, "#fff", K19, 4) + txt80(t, x, 126, 24, K19); }, b = o.b || [92, 190, 0], u = o.u || 0, X = [262, 508], cy = 290 - 0, ch = function (t, x, y) { return R30(x - 66, y - 26, 132, 52, 12, "#FFF6DF", K19, 5) + txt80("the " + t, x, y + 9, t === "?" ? 28 : 24, K19); };
    var s = R30(0, 0, 600, 330, 0, "#D9A06A") + '<path d="M0 60 H600 M0 150 H600 M0 240 H600"' + s19("#C08A54", 4) + "/>" + R30(12, 10, 576, 226, 16, "#8FCB72", "#E5324E", 9) + '<path d="M92 142 V190 H508 V142 M300 142 V190" fill="none"' + s19("#7C86A0", 46) + '/><path d="M112 190 h28 M168 190 h28 M224 190 h28 M348 190 h28 M404 190 h28 M460 190 h28"' + s19("#fff", 4) + "/>"
      + gAt(100, 104, 0.36, sch53()) + '<ellipse cx="300" cy="66" rx="66" ry="34" fill="#5DB5EC"' + s19("#2F7FA8", 5) + '/><path d="M262 62 q12 -7 24 0 t24 0 M280 80 q12 -7 24 0 t24 0"' + s19("#fff", 4) + ' fill="none"/>' + gAt(484, 104, 0.52, tre95()) + gAt(536, 104, 0.42, tre95()) + sg("school", 92) + sg("pond", 300) + sg("park", 508)
      + (o.from ? gAt(PLC98[o.from] + (o.from === "park" ? 38 : -58), 224, 0.84, flg96("from")) : "") + (o.to ? gAt(PLC98[o.to] + (o.to === "school" ? -58 : 38), 224, 0.84, flg96("to")) : "") + bus98(b[0], b[1], b[2]);
    if (o.w) { var e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u), z = Math.sin(Math.PI * e) * 34, d = X[1] - X[0]; s += R30(6, 250, 588, 76, 14, "#fff", K19, 5) + txt80("The bus goes", 92, 297, 23, K19) + R30(-1000, 0, 0, 0, 0, "#fff") + ""; X = [328, 516]; d = X[1] - X[0]; s += R30(172, 268, 82, 42, 11, C98[0], K19, 4) + txt80("from", 213, 298, 28, "#fff") + R30(402, 268, 42, 42, 11, C98[1], K19, 4) + txt80("to", 423, 298, 28, "#fff") + ch(o.w[1], X[1] - d * e, 289 + z * 0.2) + ch(o.w[0], X[0] + d * e, 289 - z * 1.7); }
    return s;
  }
  // the way of the bus: L list of points, u 0..1 -> [x, y, angle]
  function way98(L, u) { var i, l = [], T = 0, a, b, q; for (i = 1; i < L.length; i++) { q = Math.abs(L[i][0] - L[i - 1][0]) + Math.abs(L[i][1] - L[i - 1][1]); l.push(q); T += q; } T *= Math.min(1, u); for (i = 0; i < l.length - 1 && T > l[i]; i++) T -= l[i]; a = L[i]; b = L[i + 1]; q = Math.min(1, T / l[i]); return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3]; }
  var SP98 = [[92, 182], [92, 190], [508, 190], [508, 182]], PS98 = SP98.slice().reverse(), PP98 = [[508, 182], [508, 190], [300, 190], [300, 182]];
  // the land from the farm to the sea; stream point at u
  function riv98(u) { var P = [[104, 170], [220, 340], [250, 60], [360, 190], [448, 292], [470, 210], [560, 236]], a = u < 0.5 ? P.slice(0, 4) : P.slice(3), t = (u < 0.5 ? u : u - 0.5) * 2, m = 1 - t; return [0, 1].map(function (k) { return m * m * m * a[0][k] + 3 * m * m * t * a[1][k] + 3 * m * t * t * a[2][k] + t * t * t * a[3][k]; }); }
  function lnd98(o) {
    o = o || {}; var d = "M104 170 C220 340 250 60 360 190 C448 292 470 210 560 236", t = function (x, y, k) { return gAt(x, y, k || 0.42, tre95()); };
    var s = R30(0, 0, 600, 330, 0, "#9BD27F") + '<path d="M150 20 L290 10 L300 80 L170 96Z" fill="#F2D06B"' + s19("#C9A23C", 4) + '/><path d="M176 30 L186 92 M206 26 L214 90 M236 22 L242 88 M266 18 L272 84"' + s19("#C9A23C", 4) + "/>" + '<path d="M500 -6 Q470 90 500 150 Q470 230 500 340 H610 V-6Z" fill="#4FAFE8"' + s19("#F6DDA0", 18) + '/><path d="M524 60 q14 -8 28 0 t28 0 M530 120 q14 -8 28 0 t28 0 M530 300 q14 -8 28 0 t28 0"' + s19("#fff", 4) + ' fill="none"/><path d="' + d + '" fill="none"' + s19("#2F7FA8", 36) + '/><path d="' + d + '" fill="none"' + s19("#5DB5EC", 27) + "/>" + '<ellipse cx="560" cy="234" rx="46" ry="34" fill="#4FAFE8"/>'
      + t(40, 316) + t(96, 322, 0.36) + t(420, 150, 0.4) + t(444, 90, 0.36) + t(300, 300, 0.42) + t(350, 320, 0.36)
      + '<g transform="translate(372 204) rotate(-46)">' + R30(-13, -36, 26, 72, 4, "#C98A4B", K19, 4.4) + '<path d="M-13 -22 h26 M-13 -8 h26 M-13 6 h26 M-13 20 h26"' + s19("#8A5628", 3) + "/></g>";
    s += gAt(76, 158, 0.86, frm96()) + (o.sh ? gAt(200, 144, 0.46, she96({ bell: 1 })) : "");
    if (o.cloud) s += gAt(84 - 300 * (o.cloud - 1), 128, 3, '<path d="M-44 14 Q-56 -4 -36 -12 Q-32 -34 -8 -30 Q10 -44 26 -26 Q48 -24 44 -4 Q52 12 38 14Z" fill="#fff"' + s19("#9FB2C8", 2.4) + "/>");
    if (o.from) s += gAt(20, 158, 0.86, flg96("from")); if (o.to) s += gAt(500, 196, 0.86, flg96("to"));
    (o.L || []).forEach(function (l) { var p = riv98(l[0]); s += gAt(p[0], p[1], l[2] || 1, l[1]); });
    return s + (o.h || "");
  }
  // Rabbit by the stream with a leaf; x: where the leaf is on the water (0: still in its paw)
  function lfr98(x, y) { var w = x ? gAt(x, y || 270 + 4 * Math.sin(x / 22), 1.5, lef96()) : gAt(196, 184, 1.5, lef96()); return stm96({ back: gAt(500, 190, 0.7, tre95()) + gAt(430, 196, 0.6, tre95()), h: gAt(140, 240, 1.4, act72("stand", "rabbit", { still: 1, bare: 1 })) + w }); }
  function mea98(o) { return fbg62({}) + gAt(96, 296, 0.95, frm96()) + gAt(258, 306, 1.1, grk96()) + gAt(400, 308, 1.15, she96({ bell: 1, chew: 1 })) + gAt(524, 312, 1.05, she96({ bell: 1 })); }
  // the beach, low camera: four thin pink sticks go up out of the picture
  function low98(o) {
    o = o || {}; var i, s = R30(0, 0, 600, 330, 0, "#FFC58A") + R30(-6, 176, 612, 60, 0, "#E88A6E") + '<path d="M-20 196 q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0"' + s19("#FFD3A0", 4) + ' fill="none"/><path d="M-6 220 Q150 208 300 216 T606 212 V336 H-6Z" fill="#F2C48A"' + s19("#C98A52", 5) + "/>";
    for (i = 0; i < 4; i++) s += gAt(372 + i * 62, 296 + (i % 2) * 12, 1.35, '<g' + (o.mv === i ? ' class="shk93"' : "") + ">" + fla96({ legs: 1, L: 240 }) + "</g>");
    s += '<ellipse cx="262" cy="288" rx="66" ry="22" fill="#6FC0F0"' + s19("#2F7FA8", 5) + "/>" + gAt(262, 262, 0.95, sta96({ sock: o.star, face: o.star ? "o" : "" })) + '<path d="M204 292 q12 -7 24 0 t24 0 t24 0 t24 0"' + s19("#fff", 4) + ' fill="none"/>';
    return s + (o.snail === 0 ? "" : gAt(o.sx == null ? 110 : o.sx, 300, 1.35, (o.snail === 2 ? '<g transform="scale(-1 1)">' : "<g>") + sna96({ sock: o.snail === 2 }) + "</g>")) + (o.sock ? gAt(40, 306, 1, sok96({})) : "");
  }
  function bnd98(L, o) { return bea96({ t: "eve" }) + [96, 226, 356, 486].map(function (x, i) { return gAt(x, 316 - (i % 2) * 14, 1, fla96(L[i] || { shut: 1 })); }).join("") + (o || ""); }
  function pic98(i) { return i ? hop98(-84, 6, 0, 1, 1, 0, function () { return gAt(0, 0, 0.9, ani76("frog", "stand", { still: 1 })); }, 48) + flo98(56, 0, 1.15) : gAt(-52, 0, 0.6, log65(118)) + hop98(4, 92, 0, 1, 0.62, 0, function () { return frj98(1, 0.9); }, 48); }
  function pib98(i) { return i ? gAt(-52, 0, 0.8, act72("stand", "rabbit", { still: 1, bare: 1 })) + gAt(36, 0, 0.6, drm93({})) : gAt(-48, 0, 0.72, con90("box")) + gAt(52, -14, 0.74, act72("run", "rabbit", { still: 1, bare: 1 })); }
  function rul98(n) { return R30(0, 0, 600, 330, 0, "#FFF1DC") + [0, 1].slice(0, n).map(function (i) { var x = 14 + i * 292; return '<g class="' + (n === i + 1 ? "pop" : "") + '">' + R30(x, 14, 280, 302, 20, "#fff", C98[i], 7) + gAt(x + 34, 88, 0.74, flg96(W98[i])) + txt80(W98[i], x + 168, 78, 62, C98[i]) + gAt(x + 136, 232, 1.32, pic98(i)) + R30(x + 24, 250, 232, 52, 14, C98[i]) + txt80(M98[i], x + 140, 288, 35, "#fff") + "</g>"; }).join(""); }
  function pst70() {
    function ic(h, b) { return '<svg viewBox="' + (b || "-96 -118 192 124") + '">' + kill19(h) + "</svg>"; }
    var both = '<path d="M-92 -8 H92"' + s19("#7C86A0", 20) + '/><path d="M-70 -8 H70"' + s19("#fff", 4) + "/>";
    $("poster").innerHTML = '<div class="zhead">' + ic(gAt(0, 0, 1.4, boa96({})), "-56 -106 112 112") + "PREPOSITIONS</div>" + [0, 1].map(function (i) { return '<div class="prow r74" id="pr_' + (i + 1) + '" style="border-color:' + C98[i] + ';background:#fff"><span class="w95 v98"><b class="q85" style="color:' + C98[i] + '">' + W98[i] + ic(gAt(0, 0, 1, flg96(W98[i])), "-8 -98 72 102").replace("<svg", '<svg class="fl98"') + '</b><b class="t85">' + M98[i] + '<em class="s85">' + E98[i] + '</em></b><span class="i85 j98">' + ic(gAt(0, 0, 0.86, pic98(i))) + ic(pib98(i)) + "</span></span></div>"; }).join("")
      + '<div class="prow r74" id="pr_3" style="border-color:#E08A00;background:#fff"><span class="w98"><b class="t85"><em class="s98">The sock goes <i style="color:' + C98[0] + '">from</i> the farm <i style="color:' + C98[1] + '">to</i> the sea.</em></b><span class="i98">' + ic('<path d="M-190 -12 H190"' + s19("#5DB5EC", 20) + "/>" + gAt(-150, -4, 0.9, frm96()) + gAt(-78, 0, 0.8, flg96("from")) + gAt(8, -2, 1.05, boa96({})) + gAt(78, 0, 0.8, flg96("to")) + gAt(158, 0, 0.62, fla96({ s1: 1 })), "-226 -130 440 138") + "</span></span></div>";
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19('<path d="M10 270 q24 -16 48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t48 0 t48 0 V326 H10Z" fill="#4FAFE8"' + s19("#fff", 6) + "/>" + gAt(290, 282, 2.9, boa96({})) + gAt(96, 306, 1.5, dck62({})) + gAt(478, 316, 1.5, ani76("frog", "stand", { still: 1 }))) + "</svg>"; }
