  /* ================= K level 7: who, what. The new house, shared art (prefix 80) =================
     needs kv/act.js, kw/ship.js, kx/farm.js, ky/fox.js
     per80(who, verb, o): a person, feet at (0, 0). Children kim, leo (red tuft of hair), mia, ben about 112 high; grown-ups gpa (Grandpa), gma (Grandma), bak (baker), mal (mail carrier) 1.36 times as big
       verbs of act72 and "hold" (both hands carry o.h, its bottom at (0, 0)), "ear" (a cup at one ear), "march"; o.still, t, off, sh: 1 = a dark shadow
     tng80(thing, o): one thing, bottom at (0, 0): cup (o.k: 0 upright, 1 bottom up, 2 lying, bottom to the right), parcel (round wrapping), box, bread, letter, kite, drum, balloons, clock, stand (coat stand), lamp, chair, plant
     str80(x1, y1, x2, y2, sag): the red string.  hdg80(x, y, w, tuft): hedge, bottom at y; tuft: 0 none, 1 hair, 2 hair and eyes, 3 and a waving hand
     dor80(o): the door from inside: o.open, who (html in the doorway), mat, knob (string), night.  pep80(html): through the round peephole.  hse80(x, y, k, o): Kim's house with an open window */
  WHO72.leo = { a: "#1F9D8F", b: "#1F9D8F", l: "#33437F", s: "#F6C9A0", h: "#D9481E", f: "#fff" };
  WHO72.gpa = { a: "#5B8C3A", b: "#5B8C3A", l: "#6B5237", s: "#F6C9A0", h: "#D5DAE3", f: "#8C4A1E" };
  WHO72.gma = { a: "#8C5BC9", b: "#8C5BC9", l: "#5A3FA0", s: "#F6C9A0", h: "#E7EAF1", f: "#D9334F" };
  WHO72.bak = { a: "#fff", b: "#fff", l: "#8FA0B8", s: "#C98E62", h: "#3A2418", f: "#5A3410" };
  WHO72.mal = { a: "#2F6FD6", b: "#2F6FD6", l: "#1F3F86", s: "#8A5A3C", h: "#1E1A24", f: "#33251C" };
  // more poses: pour (one arm high), knock (hand at a door), cry (one arm up, the other holds a pole at x = 40)
  (function () {
    var R = POS72.stand[0]; function q(o) { var a = {}, k; for (k in R) a[k] = R[k]; for (k in o) a[k] = o[k]; return a; }
    var H = q({ A: [[-26, -50], [-15, -38]], B: [[26, -50], [15, -38]] }); POS72.hold = [H, H, H, H];
    [["pour", { B: [[32, -88], [40, -124]] }], ["knock", { B: [[27, -60], [39, -72]] }], ["cry", { A: [[-32, -62], [-40, -86]], B: [[27, -54], [40, -48]] }]].forEach(function (a) { var g = q(a[1]); POS72[a[0]] = [g, g, g, g]; STL72[a[0]] = 0; SPD72[a[0]] = 1; });
    var E = q({ B: [[32, -62], [27, -82]] }); POS72.ear = [E, E, E, E];
    POS72.march = [q({ y: -3, D: [[14, -30], [16, -14]], A: [[-26, -56], [-16, -64]], B: [[24, -46], [26, -32]] }), q({}), q({ y: -3, C: [[-14, -30], [-16, -14]], B: [[26, -56], [16, -64]], A: [[-24, -46], [-26, -32]] }), q({})];
    var M = POS72.march.map(function (p) { var a = {}, k; for (k in p) a[k] = p[k]; a.A = H.A; a.B = H.B; return a; }); POS72.carry = M;
    ["hold", "ear", "march", "carry"].forEach(function (v) { STL72[v] = 0; SPD72[v] = 0.8; });
  })();
  var BIG80 = { gpa: 1, gma: 1, bak: 1, mal: 1 }, hed80 = hed72;
  hed72 = function (w, W, p, o) {
    var s = "";
    if (w === "leo") return hed80(w, W, p, o) + '<path d="M-9 -103 Q-14 -116 -4 -112 Q-4 -124 4 -114 Q14 -120 9 -103 Q0 -108 -9 -103Z" fill="' + W.h + '"' + s19(K19, 2.6) + "/>";
    if (!BIG80[w]) return hed80(w, W, p, o);
    s = w === "gma" ? '<circle cy="-107" r="9" fill="' + W.h + '"' + s19(K19, 2.6) + "/>" : ""; s += hed80(w, W, p, o);
    if (w === "gpa") s = '<circle cx="-18" cy="-88" r="8" fill="' + W.h + '"' + s19(K19, 2.6) + '/><circle cx="18" cy="-88" r="8" fill="' + W.h + '"' + s19(K19, 2.6) + '/><circle cy="-86" r="19.500" fill="' + W.s + '"' + s19(K19, 3) + '/><circle cx="-7" cy="-87" r="3" fill="#1E2A4A"/><circle cx="7" cy="-87" r="3" fill="#1E2A4A"/><path d="M-6 -74 Q0 -69 6 -74" fill="none"' + s19(K19, 2.4) + '/><path d="M0 -80 Q-12 -86 -15 -76 Q-6 -73 0 -77 Q6 -73 15 -76 Q12 -86 0 -80Z" fill="' + W.h + '"' + s19(K19, 2.2) + "/>";
    if (w === "gma" || w === "gpa") s += '<circle cx="-7.500" cy="-87" r="6.500" fill="none"' + s19("#7A3FB8", 2.6) + '/><circle cx="7.500" cy="-87" r="6.500" fill="none"' + s19("#7A3FB8", 2.6) + '/><path d="M-1 -88 h2"' + s19("#7A3FB8", 2.6) + "/>";
    if (w === "bak") s += '<path d="M-17 -98 V-122 Q-28 -134 -16 -142 Q-6 -150 1 -144 Q12 -150 19 -140 Q27 -130 17 -122 V-98 Q0 -92 -17 -98Z" fill="#fff"' + s19(K19, 3) + '/><path d="M-17 -106 Q0 -100 17 -106"' + ' fill="none"' + s19("#C9D2E3", 3) + "/>";
    if (w === "mal") s += '<path d="M-20 -96 Q-20 -113 0 -113 Q20 -113 20 -96Z" fill="#2F6FD6"' + s19(K19, 3) + '/><path d="M-22 -95 H24"' + s19(K19, 7) + '/><path d="M-21 -95 H23"' + s19("#1F3F86", 3) + '/><path d="M-6 -108 h12 v8 h-12Z" fill="#fff"' + s19(K19, 2) + '/><path d="M-6 -108 l6 5 l6 -5" fill="none"' + s19(K19, 1.8) + "/>";
    return s;
  };
  // a picture as a dark shadow
  function shd80(h, c) { return h.replace(/#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3}/g, c || "#26346A"); }
  function per80(w, v, o) {
    o = o || {}; v = v || "stand"; var W = WHO72[w], T = o.t || SPD72[v] || 1, k = BIG80[w] ? 1.36 : 1, q = { bare: 1, still: o.still }, s;
    function F(i) { var p = POS72[v][i], y = p.y || 0, h = frm72(v, w, i, q); if (w === "bak") h += '<path d="M-12 ' + (-58 + y) + " H12 L15 " + (-28 + y) + " Q0 " + (-22 + y) + " -15 " + (-28 + y) + 'Z" fill="#F7E3C0"' + s19(K19, 2.6) + "/>"; if (o.h) h += '<g transform="translate(0 ' + (-38 + y) + ") scale(" + 1 / k + ')">' + o.h + "</g>" + ((v === "hold" || v === "carry") ? [-15, 15].map(function (x) { return '<circle cx="' + x + '" cy="' + (-38 + y) + '" r="5.600" fill="' + W.s + '"' + s19(K19, 2.6) + "/>"; }).join("") : ""); if (v === "ear") h += gAt(27, -84 + y, 0.62, '<g transform="translate(-8 4) rotate(90)">' + tng80("cup", { k: 1 }) + "</g>") + '<circle cx="29" cy="' + (-78 + y) + '" r="5" fill="' + W.s + '"' + s19(K19, 2.4) + "/>"; return h; }
    s = o.still || v === "stand" || v === "hold" || v === "ear" || v === "pour" || v === "knock" || v === "cry" ? F(STL72[v] || 0) : [0, 1, 2, 3].map(function (i) { return '<g class="fr72" style="animation-duration:' + T + "s;animation-delay:" + (i * T / 4 - T - (o.off || 0)).toFixed(3) + 's">' + F(i) + "</g>"; }).join("");
    if (o.sh) s = shd80(s); return k === 1 ? s : '<g transform="scale(' + k + ')">' + s + "</g>";
  }
  function tng80(w, o) {
    o = o || {}; var K = s19(K19, 4), c = o.c;
    if (w === "cup") { var U = '<path d="M-19 -46 H19 L13 0 H-13Z" fill="#fff"' + K + '/><path d="M-17.500 -33 H17.500 L15.500 -17 H-15.500Z" fill="' + (c || "#FFC93C") + '"/><path d="M-19 -46 H19 L13 0 H-13Z" fill="none"' + K + '/><path d="M-20 -46 H20"' + s19(K19, 7) + '/><path d="M-19 -46 H19"' + s19("#fff", 3) + "/>"; return o.k === 1 ? '<g transform="translate(0 -46) scale(1 -1)">' + U + '</g><ellipse cy="-46" rx="13" ry="4.600" fill="#fff"' + K + '/><ellipse cy="-46" rx="4.200" ry="1.900" fill="' + K19 + '"/>' : o.k === 2 ? '<g transform="translate(23 -19) rotate(-90)">' + U + "</g>" : U; }
    if (w === "parcel") return '<circle cy="-34" r="34" fill="' + (c || "#B28BE0") + '"' + K + '/><path d="M0 -68 V0 M-34 -34 H34"' + s19("#FFD84D", 7) + '/><path d="M0 -66 Q-22 -92 -24 -72 Q-22 -62 0 -66 Q22 -92 24 -72 Q22 -62 0 -66Z" fill="#FFD84D"' + K + "/>" + [[-16, -48], [18, -20], [-17, -18], [17, -50]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4" fill="#fff"/>'; }).join("");
    if (w === "box") return thg78("box");
    if (w === "bread") return '<path d="M-30 0 Q-38 -26 -16 -28 H16 Q38 -26 30 0Z" fill="#E0A04A"' + K + '/><path d="M-15 -24 L-9 -12 M-1 -25 L5 -12 M13 -24 L19 -12"' + s19("#FFE1A6", 4) + "/>";
    if (w === "letter") return R30(-24, -32, 48, 32, 3, "#fff", K19, 4) + '<path d="M-22 -30 L0 -13 L22 -30" fill="none"' + K + '/><circle cy="-11" r="4" fill="#E5324E"/>';
    if (w === "kite") return '<path d="M0 -84 L30 -50 L0 -8 L-30 -50Z" fill="#FF7A5C"' + K + '/><path d="M0 -84 L30 -50 H0Z M0 -8 L-30 -50 H0Z" fill="#FFD84D"/><path d="M0 -84 V-8 M-30 -50 H30"' + s19(K19, 3) + '/><path d="M0 -84 L30 -50 L0 -8 L-30 -50Z" fill="none"' + K + '/><path d="M0 -8 q10 5 0 9 q-10 4 0 9" fill="none"' + s19("#2F7FD9", 4) + "/>";
    if (w === "drum") return '<path d="M-32 -40 V-8 Q0 8 32 -8 V-40" fill="#E5324E"' + K + '/><path d="M-32 -34 L-16 -3 L0 -32 L16 -3 L32 -34" fill="none"' + s19("#FFE14D", 4) + '/><ellipse cy="-40" rx="32" ry="10" fill="#FFF6E2"' + K + "/>";
    if (w === "balloons") return '<path d="M0 0 L-20 -62 M0 0 V-74 M0 0 L20 -62" fill="none"' + s19(K19, 2.6) + "/>" + [[-22, -78, "#2F9FE0"], [22, -78, "#58C36A"], [0, -96, "#E5324E"]].map(function (q) { return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="17" ry="20" fill="' + q[2] + '"' + K + '/><path d="M' + (q[0] - 8) + " " + (q[1] - 5) + ' q2 -7 7 -8"' + ' fill="none"' + s19("#fff", 3.4) + "/>"; }).join("");
    if (w === "clock") return '<path d="M-16 -4 L-21 2 M16 -4 L21 2"' + s19(K19, 7) + '/><circle cx="-16" cy="-56" r="9" fill="#FFC93C"' + K + '/><circle cx="16" cy="-56" r="9" fill="#FFC93C"' + K + '/><circle cy="-30" r="28" fill="#E5324E"' + K + '/><circle cy="-30" r="19" fill="#fff"' + s19(K19, 3) + '/><path d="M0 -30 V-42 M0 -30 L8 -26"' + s19(K19, 4) + "/>";
    if (w === "stand") return '<path d="M0 -8 V-150 M-26 -2 L0 -14 L26 -2" fill="none"' + s19(K19, 13) + '/><path d="M0 -8 V-150 M-26 -2 L0 -14 L26 -2" fill="none"' + s19("#C98A4B", 6) + '/><path d="M0 -118 Q-22 -118 -26 -136 M0 -118 Q22 -118 26 -136" fill="none"' + s19(K19, 10) + '/><path d="M0 -118 Q-22 -118 -26 -136 M0 -118 Q22 -118 26 -136" fill="none"' + s19("#C98A4B", 5) + '/><path d="M-44 -134 H-8 M-37 -136 Q-37 -156 -26 -156 Q-15 -156 -15 -136Z" fill="#E5324E"' + K + '/><path d="M26 -130 V-62 Q26 -52 34 -56" fill="none"' + s19(K19, 5) + '/><path d="M26 -126 L18 -70 H34Z" fill="#2F9FE0"' + K + "/>";
    if (w === "lamp") return '<path d="M0 0 V-52"' + s19(K19, 9) + '/><path d="M0 0 V-52"' + s19("#C98A4B", 4) + '/><ellipse cy="-3" rx="20" ry="6" fill="#C98A4B"' + K + '/><path d="M-28 -44 L-15 -84 H15 L28 -44Z" fill="' + (o.off ? "#B9A8D9" : "#FFE98A") + '"' + K + "/>";
    if (w === "chair") return '<path d="M-22 -46 V0 M22 -46 V0 M-22 -46 V-92 M22 -46 V-92"' + s19(K19, 12) + '/><path d="M-22 -46 V0 M22 -46 V0 M-22 -46 V-92 M22 -46 V-92"' + s19("#E0A555", 6) + "/>" + R30(-24, -88, 48, 12, 4, "#E0A555", K19, 3.6) + R30(-24, -70, 48, 10, 4, "#E0A555", K19, 3.6) + R30(-28, -50, 56, 13, 5, "#2F9FE0", K19, 4);
    return '<path d="M0 -26 Q-34 -40 -30 -66 Q-6 -58 0 -30 Q4 -70 28 -74 Q34 -46 0 -26Z" fill="#58B96A"' + K + '/><path d="M-19 -28 H19 L14 0 H-14Z" fill="#D97A3A"' + K + "/>";
  }
  function str80(x1, y1, x2, y2, g) { var d = "M" + x1 + " " + y1 + " Q" + (x1 + x2) / 2 + " " + ((y1 + y2) / 2 + (g || 0)) + " " + x2 + " " + y2; return '<path d="' + d + '" fill="none"' + s19("#8E1230", 7) + '/><path d="' + d + '" fill="none"' + s19("#FF4A5F", 3.6) + "/>"; }
  function hdg80(x, y, w, t) {
    var i, n = Math.round(w / 38), s = ""; if (t) s += '<svg x="' + (x + w * 0.5 - 60) + '" y="' + (y - 160) + '" width="120" height="156" viewBox="-60 -160 120 156">' + gAt(0, t === 1 ? 26 : t === 2 ? 5 : -14, 1, per80("leo", t === 3 ? "wave" : "stand", {})) + "</svg>";
    s += '<path d="M' + x + " " + y + " V" + (y - 62); for (i = 0; i < n; i++) s += " q" + w / n / 2 + " -22 " + w / n + " 0"; s += " V" + y + 'Z" fill="#4FA75E"' + s19("#22603A", 5) + "/>"; for (i = 0; i < n * 2; i++) s += '<path d="M' + (x + 12 + i * w / n / 2) + " " + (y - 14 - i * 17 % 38) + ' q7 -9 14 0" fill="none"' + s19("#22603A", 3.4) + "/>"; return s;
  }
  // the door from inside, 170 x 268 in the middle; the floor begins at y = 276
  function dor80(o) {
    o = o || {}; var N = o.night, h = R30(0, 0, 600, 330, 0, N ? "#46527F" : "#FFE9C9"), i; for (i = 0; i < 10; i++) h += '<path d="M' + (30 + i * 60) + ' 0 V270"' + s19(N ? "#3B466F" : "#F9DDB4", 8) + "/>";
    h += R30(0, 276, 600, 60, 0, "#C98A55", "#7A4A22", 5) + R30(206, 6, 188, 272, 6, "#8A5628", K19, 5);
    if (o.open) h += R30(216, 16, 168, 262, 2, N ? "#26346A" : "#BDE6FB") + R30(216, 214, 168, 64, 0, "#8FCB74") + '<path d="M276 278 L284 214 H316 L326 278Z" fill="#EBD8B4"/>' + '<svg x="206" y="6" width="188" height="272" viewBox="206 6 188 272">' + (o.who || "") + "</svg>" + '<path d="M216 16 L150 4 V304 L216 278Z" fill="#D9583A"' + s19(K19, 5) + '/><circle cx="162" cy="156" r="7" fill="#FFC93C"' + s19(K19, 3.6) + "/>";
    else h += R30(216, 16, 168, 262, 4, "#D9583A", K19, 5) + R30(236, 164, 128, 92, 6, "#C24A2E", "#8E2E18", 4) + '<circle cx="300" cy="92" r="24" fill="#FFC93C"' + s19(K19, 5) + '/><circle cx="300" cy="92" r="15" fill="#1E2A4A"/><path d="M291 88 q4 -8 11 -8" fill="none"' + s19("#fff", 3.4) + '/><circle cx="364" cy="150" r="9" fill="#FFC93C"' + s19(K19, 4) + "/>";
    if (o.mat) h += '<path d="M216 296 H384 L398 322 H202Z" fill="#7A5AB8"' + s19(K19, 4.5) + '/><path d="M224 304 H378 M217 313 H385"' + s19("#B79BE6", 4) + "/>"; return h + (o.h || "");
  }
  // through the round peephole: only what is in the circle (r 128, middle 300, 165) is seen
  function pep80(h) { return R30(0, 0, 600, 330, 0, "#B5452F") + '<circle cx="300" cy="165" r="152" fill="#FFC93C"' + s19(K19, 6) + '/><svg x="172" y="37" width="256" height="256" viewBox="172 37 256 256"><defs><clipPath id="pp80"><circle cx="300" cy="165" r="128"/></clipPath></defs><g clip-path="url(#pp80)">' + R30(170, 30, 262, 270, 0, "#BDE6FB") + cld65(240, 90, 0.7, "#fff") + R30(170, 236, 262, 70, 0, "#8FCB74") + (h || "") + '</g></svg><circle cx="300" cy="165" r="128" fill="none"' + s19(K19, 6) + "/>"; }
  // Kim's house, bottom at (x, y), 190 x 190; window w at (0, -96), open; o.lit, o.in (html in the window, window 76 x 70), o.c wall, o.r roof
  function hse80(x, y, k, o) { o = o || {}; return gAt(x, y, k, R30(-90, -136, 180, 136, 4, o.c || "#FFD9A0", K19, 5) + '<path d="M-106 -132 L0 -204 L106 -132Z" fill="' + (o.r || "#D9583A") + '"' + s19(K19, 5) + "/>" + R30(-74, -84, 44, 84, 4, o.d || "#2F7FD9", K19, 4.500) + '<circle cx="-40" cy="-40" r="4" fill="#FFC93C"' + s19(K19, 2.6) + "/>" + R30(-4, -112, 76, 70, 4, o.lit ? "#FFE98A" : "#5A7BB0", K19, 5) + (o.in ? '<svg x="-2" y="-110" width="72" height="66" viewBox="-36 -66 72 66">' + o.in + "</svg>" : "") + '<path d="M-4 -112 L-18 -118 V-36 L-4 -42Z M72 -112 L86 -118 V-36 L72 -42Z" fill="#fff"' + s19(K19, 3.6) + '/><path d="M-12 -40 H80"' + s19(K19, 9) + '/><path d="M-11 -40 H79"' + s19("#fff", 4) + "/>"); }
