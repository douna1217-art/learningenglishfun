
  /* ================= K level 17: the word I. The Letter That Stays Tall, shared art (prefix 111) =================
     needs everything up to kg16/letter.js. The word I is gold with a dark edge and has two bars (never the plain stroke of the font).
     gI111(x, y, z, o)       the word I, base line y, size z like a font size; o.k = height (1; a spring squashed to 0.4), o.c other colour, o.p plain dark
     gi111(x, y, z, o)       a small i with a big round dot, as tall as the small letters; o.c
     wd111 / wrd111 / lin111 like wd108 / wrd108 / lin108, but "I" and "i" as words are drawn with these two (lin111.X, lin111.W)
     crd111(o)               the card of the dog, 400 x 160, middle at (0, 0), thick crooked letters in mud: The cat and I / wait on the hill. o.k height of the I, o.no without the I, o.sig signed with the paw; crd111.I = [x, y]
     me111(k, v, o)          the child, k 0..3 (four looks), from the front, feet at (0, 0), 122 high; v stand wave clap jump dance sing hop pull walk (side view, to the right) swim(only head and arms, water line at 0); o.still, o.off, o.arm (html at the raised right hand)
     mic111()                microphone on a stand, foot at (0, 0), 92 high
     tre111(o)               morning: big tree with the letter box, grass from y = 268; o.h
     hil111(o)               the top of the hill: two trees (x 96, 504), a rope and a striped curtain between them; o.u 0 closed .. 1 open, o.b html behind the curtain, o.sh = [[html, x], ...] shadows on it, o.t "day" | "eve", o.sand: the ring of sand, ground y = 268; o.h
     bbl111(x, y, w, h, tx, ty, s, c)   speech bubble, middle (x, y), its tip at (tx, ty), s html inside at (0, 0), c edge colour
     hop111(front)           a hoop on a stand, foot at (0, 0), hole middle at (0, -84), radius 52; draw hop111(0), then who jumps, then hop111(1)
     SFX.boi111 spring, SFX.bar111 the big dog barks, SFX.ri111 the I grows, SFX.crk111 crank, SFX.wnd111 wind, SFX.clp111 claps */
  var GI111 = "#FFC21F";
  SFX.boi111 = function () { for (var i = 0; i < 14; i++) bz(180 + 260 * Math.abs(Math.sin(i * 0.9)) + i * 26, i * 0.035, 0.035, "triangle", 0.2); };
  SFX.bar111 = function () { [0, 0.34].forEach(function (t) { bz(170, t, 0.05, "sawtooth", 0.3); bz(120, t + 0.05, 0.1, "sawtooth", 0.3); bz(90, t + 0.1, 0.06, "square", 0.12); }); };
  SFX.ri111 = function () { [262, 330, 392, 523, 659].forEach(function (f, i) { bz(f, i * 0.07, 0.18, "triangle", 0.26); }); };
  SFX.crk111 = function () { for (var i = 0; i < 18; i++) bz(i % 2 ? 900 : 640, i * 0.07, 0.02, "square", 0.06); };
  SFX.wnd111 = function () { for (var i = 0; i < 26; i++) bz(300 + 160 * Math.sin(i * 0.5) + (i * 97) % 60, i * 0.05, 0.05, "sine", 0.05); };
  SFX.clp111 = function () { for (var i = 0; i < 12; i++) bz(1100 + (i * 379) % 900, i * 0.09 + (i % 3) * 0.02, 0.02, "square", 0.09); };
  function gI111(x, y, z, o) {
    o = o || {}; var h = z * 0.72 * (o.k || 1), b = z * 0.17, w = z * 0.13, e = w / 2, d = "M" + x + " " + (y - e) + " V" + (y - h + e) + " M" + (x - b) + " " + (y - e) + " H" + (x + b) + " M" + (x - b) + " " + (y - h + e) + " H" + (x + b);
    return '<path d="' + d + '" fill="none"' + s19(o.p ? K19 : o.c || K19, o.p || o.c ? w : w + z * 0.1) + "/>" + (o.p || o.c ? "" : '<path d="' + d + '" fill="none"' + s19(GI111, w) + "/>");
  }
  function gi111(x, y, z, o) { o = o || {}; var c = o.c || K19, w = z * 0.14; return '<path d="M' + x + " " + (y - w / 2) + " V" + (y - z * 0.44) + '"' + s19(c, w) + '/><circle cx="' + x + '" cy="' + (y - z * 0.67) + '" r="' + z * 0.105 + '" fill="' + c + '"/>'; }
  function wd111(t, z) { return t === "I" || t === "I." ? z * 0.44 : t === "i" ? z * 0.24 : wd108(t, z); }
  function wrd111(t, x, y, z, o) { o = o || {}; return t === "I" ? gI111(x, y, z, o) : t === "i" ? gi111(x, y, z, { c: o.c2 || o.f }) : wrd108(t, x, y, z, { c: o.c, f: o.f }); }
  function lin111(L, x, y, z, o) {
    o = o || {}; var g = o.g == null ? z * 0.36 : o.g, w = L.map(function (q) { return wd111(q[0], z); }), W = w.reduce(function (a, b) { return a + b; }, 0) + g * (L.length - 1), p = x - W / 2;
    lin111.X = []; lin111.W = w; return L.map(function (q, i) { var m = p + w[i] / 2; p += w[i] + g; lin111.X.push(m); return wrd111(q[0], m, y, z, { c: q[1], c2: q[2], f: o.f }); }).join("");
  }
  function cro111(t, x, y, z, c) { var p = x, s = "", i, w; for (i = 0; i < t.length; i++) { w = wd108(t[i], z) * 1.12; if (t[i] !== " ") s += '<g transform="translate(' + (p + w / 2) + " " + (y + [0, -4, 3, -2, 5][(i * 3 + t.length) % 5]) + ") rotate(" + [-9, 7, -4, 10, -7][(i * 2 + t.length) % 5] + ')">' + txt80(t[i], 0, 0, z, c).replace("/text>", "/text>").replace("<text", '<text stroke="' + c + '" stroke-width="2.4" stroke-linejoin="round"') + "</g>"; else w = z * 0.42; p += w; } cro111.end = p; return s; }
  function crd111(o) {
    o = o || {}; var c = "#6B3A1C", s = '<path d="M-200 -72 L-120 -80 L30 -76 L196 -82 L202 10 L198 78 L60 74 L-90 80 L-202 74 L-196 0Z" fill="#FFFDF4"' + s19(K19, 5) + "/>" + cro111("The cat and", -178, -14, 46, c), x = cro111.end + 34;
    crd111.I = [x, -10]; s += (o.no ? "" : gI111(x, -10, 58, { k: o.k, c: o.gold ? 0 : c })) + cro111("wait on the hill.", -180, 46, 37, c);
    return s + (o.sig ? gAt(166, 54, 0.9, paw105(1, c)) : '<g transform="translate(166 46) rotate(14)">' + paw105(0.62, "#A5774C") + "</g>") + '<path d="M-214 -40 q14 -14 22 0 t-4 26 t10 18" fill="none"' + s19("#E5324E", 4) + "/>";
  }
  var ME111 = [["#2B2230", "#F6C9A0", "#FFC93C", "#2F6FD6"], ["#8A4B1C", "#FFE0C4", "#3DAA5C", "#5B4A8A"], ["#1E1A24", "#A87048", "#E5533D", "#2B4A78"], ["#E2A92E", "#FFE0C4", "#8C5BD9", "#3A7D8C"]];
  function mef111(k, p, o) {
    var C = ME111[k], h = C[0], sk = C[1], D = K19, y = p.y || 0, L = p.L || [[-13, 0], [13, 0]], A = p.A || [-30, -34], B = p.B || [30, -34], s = "";
    var leg = L.map(function (q, i) { var x = (i ? 11 : -11) * (p.side ? 0.35 : 1); return lim102("M" + x + " -34 Q" + (q[2] == null ? (x + q[0]) / 2 : q[2]) + " " + (-18 + q[1] / 2) + " " + q[0] + " " + (q[1] - 6), C[3], 12, D) + '<ellipse cx="' + (q[0] + (i || p.side ? 4 : -4)) + '" cy="' + (q[1] - 4) + '" rx="10" ry="6" fill="#fff"' + s19(D, 3.6) + "/>"; }).join("");
    var arm = function (q, i) { var x = (i ? 19 : -19) * (p.side ? 0.3 : 1); return lim102("M" + x + " -58 Q" + (x + q[0]) / 2 * 1.25 + " " + ((-58 + q[1]) / 2 + 5) + " " + q[0] + " " + q[1], sk, 9, D) + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="7" fill="' + sk + '"' + s19(D, 3.4) + "/>"; };
    s += p.water ? "" : leg; var back = k === 0 ? '<path d="M-33 -92 Q-36 -128 0 -128 Q36 -128 33 -92 V-70 Q26 -62 18 -68 H-18 Q-26 -62 -33 -70Z" fill="' + h + '"' + s19(D, 4) + "/>" : k === 3 ? '<path d="M26 -112 Q58 -118 52 -84 Q48 -68 38 -72 Q44 -90 26 -98Z" fill="' + h + '"' + s19(D, 4) + "/>" : "";
    s = back + s + '<path d="M-19 -64 Q0 -72 19 -64 L22 -32 H-22Z" fill="' + C[2] + '"' + s19(D, 4) + "/>";
    s += '<circle cy="-94" r="28" fill="' + sk + '"' + s19(D, 4) + '/>' + (k === 0 ? '<path d="M-28 -96 Q-30 -124 0 -124 Q30 -124 28 -96 Q14 -100 0 -108 Q-14 -100 -28 -96Z" fill="' + h + '"' + s19(D, 3.6) + "/>" : k === 1 ? '<path d="M-29 -98 Q-34 -128 2 -126 Q34 -126 29 -98 L22 -108 L8 -102 L-4 -110 L-16 -102Z" fill="' + h + '"' + s19(D, 3.6) + "/>" : k === 2 ? [[-22, -112], [-10, -121], [5, -123], [18, -116], [26, -105], [-28, -102]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="10" fill="' + h + '"/>'; }).join("") : '<path d="M-28 -96 Q-30 -124 0 -124 Q30 -124 28 -96 Q18 -112 -8 -110 Q-20 -108 -28 -96Z" fill="' + h + '"' + s19(D, 3.6) + "/>");
    s += (p.side ? '<g transform="translate(10 0)">' : "") + (p.side ? [-6, 10] : [-10, 10]).map(function (x) { return '<circle cx="' + x + '" cy="-92" r="3.900" fill="#1E2A4A"/><circle cx="' + (x + 1.3) + '" cy="-93.500" r="1.300" fill="#fff"/><circle cx="' + x * 1.8 + '" cy="-83" r="4" fill="#F59A9A"/>'; }).join("") + (p.op ? '<ellipse cy="-79" rx="6" ry="7" fill="#7A1F2B"' + s19(D, 2.8) + "/>" : '<path d="M-7 -82 q7 7 14 0" fill="none"' + s19(D, 3.2) + "/>") + (p.side ? "</g>" : "");
    s += arm(A, 0) + arm(B, 1) + (o.arm ? gAt(B[0], B[1], 1, o.arm) : "") + (p.x || "");
    return gAt(0, y, 1, p.water ? '<svg x="-80" y="-140" width="160" height="' + (140 - 44) + '" viewBox="-80 -140 160 96">' + s + "</svg>" : s);
  }
  function me111(k, v, o) {
    o = o || {}; var P, up = [-38, -98], ur = [38, -98];
    if (v === "clap") P = [{ A: [-6, -54], B: [6, -54], op: 1, x: '<path d="M-16 -66 l-7 -7 M16 -66 l7 -7"' + s19("#E08A00", 4) + "/>" }, { A: [-24, -52], B: [24, -52], op: 1 }];
    else if (v === "jump") P = [{ y: 0, A: [-32, -40], B: [32, -40], L: [[-18, 0, -24], [18, 0, 24]] }, { y: -22, A: up, B: ur, op: 1, L: [[-15, 4], [15, 4]] }, { y: -40, A: up, B: ur, op: 1, L: [[-20, -4, -26], [20, -4, 26]] }, { y: -22, A: up, B: ur, op: 1, L: [[-15, 4], [15, 4]] }];
    else if (v === "hop") P = [{ y: 0, L: [[-12, 0], [12, 0]] }, { y: -24, A: [-36, -70], B: [36, -70], op: 1, L: [[-17, -2, -24], [17, -2, 24]] }];
    else if (v === "dance") P = [{ A: up, B: [32, -36], op: 1, L: [[-16, 0], [14, -10, 22]] }, { A: up, B: ur, y: -5, op: 1 }, { A: [-32, -36], B: ur, op: 1, L: [[-14, -10, -22], [16, 0]] }, { A: up, B: ur, y: -5, op: 1 }];
    else if (v === "sing") P = [{ A: [-28, -42], B: [28, -42], op: 1 }, { A: [-32, -48], B: [32, -48] }];
    else if (v === "wave") P = [{ B: [34, -100] }, { B: [44, -92] }];
    else if (v === "walk") P = [{ side: 1, y: 0, A: [-20, -38], B: [24, -40], L: [[-19, 0], [19, 0]] }, { side: 1, y: -3, A: [-2, -36], B: [6, -36], L: [[2, -5], [2, 3]] }, { side: 1, y: 0, A: [24, -40], B: [-20, -38], L: [[19, 0], [-19, 0]] }, { side: 1, y: -3, A: [6, -36], B: [-2, -36], L: [[2, 3], [2, -5]] }];
    else if (v === "pull") P = [{ A: [30, -52], B: [40, -46], L: [[-20, 0], [10, 0]] }, { A: [22, -50], B: [34, -44], L: [[-22, 0], [8, 0]] }];
    else if (v === "swim") P = [{ y: 44, water: 1, A: [-36, -58], B: [36, -58], op: 1 }, { y: 47, water: 1, A: [-42, -66], B: [42, -66] }];
    else P = [{}];
    if (o.still || P.length === 1) return mef111(k, P[o.still === 2 ? P.length > 2 ? 2 : 1 : 0], o);
    if (P.length === 2) P = [P[0], P[1], P[0], P[1]];
    return fr74([0, 1, 2, 3], o.t || 0.8, o.off, function (z, i) { return mef111(k, P[i], o); });
  }
  function mic111() { return '<ellipse rx="20" ry="6" fill="#5B6B86"' + s19(K19, 4) + '/><path d="M0 -2 V-62"' + s19(K19, 9) + '/><path d="M0 -2 V-62"' + s19("#8FA4C4", 4) + "/>" + R30(-12, -94, 24, 38, 12, "#E5324E", K19, 4) + '<path d="M-10 -80 H10 M-10 -70 H10"' + s19(K19, 2.6) + "/>"; }
  function tre111(o) {
    o = o || {}; var s = sky108("eve").split("#FFC98A").join("#BDE6FB");
    return s + '<circle cx="70" cy="60" r="28" fill="#FFC93C"/>' + cld65(200, 52, 0.7, "#fff") + gAt(528, 236, 1, R30(-34, -52, 68, 52, 10, "#2F7FD9", K19, 5) + '<path d="M-20 -34 H20"' + s19("#fff", 7) + '/><path d="M-20 -34 H20"' + s19(K19, 3) + "/>" + txt80("POST", 0, -10, 18, "#fff")) + (o.h || "");
  }
  function cut111(u) {
    var i, s = "", W = 176 * (1 - 0.86 * u);
    [0, 1].forEach(function (d) { for (i = 0; i < 5; i++) { var a = d ? 476 - W + i * W / 5 : 124 + i * W / 5, w = W / 5; s += '<path d="M' + a + " 92 H" + (a + w) + " V252 Q" + (a + w / 2) + " 264 " + a + ' 252Z" fill="' + ["#FFF1D6", "#F2784B"][(i + d) % 2] + '"' + s19("#8A3A1C", 3) + "/>"; } });
    return s;
  }
  function hil111(o) {
    o = o || {}; var e = o.t === "eve", s = R30(0, 0, 600, 330, 0, e ? "#FFB98A" : "#BDE6FB") + (e ? "" : cld65(150, 40, 0.6, "#fff") + cld65(430, 34, 0.7, "#fff")) + '<path d="M-6 250 Q300 226 606 250 V334 H-6Z" fill="' + (e ? "#86C267" : "#A9DC7E") + '"' + s19("#4C9A3A", 5) + "/>" + (o.sand ? '<ellipse cx="300" cy="292" rx="214" ry="32" fill="#F5DE9B"' + s19("#C99B4A", 5) + "/>" : "");
    if (o.b) s += '<svg x="124" y="84" width="352" height="190" viewBox="124 84 352 190">' + o.b + "</svg>";
    s += o.cur === 0 ? "" : cut111(o.u || 0) + (o.sh ? '<g style="filter:brightness(0) invert(.2)">' + o.sh.map(function (q) { return gAt(q[1], 244, q[2] || 1, q[0]); }).join("") + "</g>" : "");
    s += (o.cur === 0 ? "" : '<path d="M96 90 Q300 96 504 90" fill="none"' + s19("#6E4A1E", 6) + "/>") + [96, 504].map(function (x) { return '<path d="M' + (x - 13) + " 262 Q" + (x - 6) + " 170 " + (x - 12) + " 60 H" + (x + 12) + " Q" + (x + 6) + " 170 " + (x + 13) + ' 262Z" fill="#A8713A"' + s19("#5B371B", 5) + "/>" + [[-34, 48], [34, 48], [0, 22], [-18, 70], [20, 72]].map(function (q) { return '<circle cx="' + (x + q[0]) + '" cy="' + q[1] + '" r="32" fill="#5FBF6A"/>'; }).join(""); }).join("");
    return s + (o.h || "");
  }
  function bbl111(x, y, w, h, tx, ty, s, c) {
    c = c || K19; var dn = ty > y + h / 2 ? 1 : ty < y - h / 2 ? -1 : 0, sd = tx < x ? -1 : 1, bx = Math.max(x - w / 2 + 34, Math.min(x + w / 2 - 34, tx)), a, b, m;
    if (dn) { a = [bx - 14, y + dn * h / 2]; b = [bx + 14, y + dn * h / 2]; m = "M" + (bx - 11) + " " + (y + dn * (h / 2 - 1)) + " H" + (bx + 11); } else { a = [x + sd * w / 2, y - 14]; b = [x + sd * w / 2, y + 14]; m = "M" + (x + sd * (w / 2 - 1)) + " " + (y - 11) + " V" + (y + 11); }
    return R30(x - w / 2, y - h / 2, w, h, Math.min(24, h / 2), "#fff", c, 5) + '<path d="M' + a[0] + " " + a[1] + " L" + tx + " " + ty + " L" + b[0] + " " + b[1] + '" fill="#fff"' + s19(c, 5) + '/><path d="' + m + '"' + s19("#fff", 8) + "/>" + gAt(x, y, 1, s || "");
  }
  function hop111(f) { return f ? '<path d="M0 -32 A26 52 0 0 0 0 -136" fill="none"' + s19(K19, 15) + '/><path d="M0 -32 A26 52 0 0 0 0 -136" fill="none"' + s19("#E5324E", 7) + "/>" : '<path d="M0 0 V-32 M-24 0 H24"' + s19(K19, 9) + '/><path d="M0 -32 A26 52 0 0 1 0 -136" fill="none"' + s19(K19, 15) + '/><path d="M0 -32 A26 52 0 0 1 0 -136" fill="none"' + s19("#C0243C", 7) + "/>"; }
