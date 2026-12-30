  /* ================= K level 15: a longer sentence. The Foggy Photo, shared art (prefix 105) =================
     needs everything up to ke/plan.js. Blue who and orange does what stay (B102, O102); the new parts are green: G105.
     Two of the same animal: k 1 big, 0 little (big is more than twice as big), both with the feet at (0, 0), side view, look to the right, move by themselves (css); o: still, t, off, flip
     dog105(k, v, o): v stand run sing (barks); o.mouth: html held in the mouth, (0, 0) = the lips; o.pot: a cooking pot on the head; o.sniff: the head is down (stand)
     frg105(k, v, o): from the front, v stand jump sing (the throat is blown up) sleep; o.arm: html on the head
     rab105(k, v, o): a real rabbit on four legs, v stand hop; o.rope: a roll of rope on its back; o.onion: an onion in the mouth
     brd105(c, v, o): bird, c "red" | "blue" | "yellow" | "mom" (the mother: brown, red breast), v stand fly (middle of the body at (0, 0)) sing; o.beak: html in the beak, (0, 0) = the beak.   bab105(o): the baby bird, bottom at (0, 0), 40 high; o.op beak open, o.shut asleep, o.blk only head and neck
     nst105(o): the nest, bottom middle at (0, 0), 110 wide: o.tw 0..3 (how many twigs mend it; 0 = broken at the right), o.st straw, o.mo moss, o.fe feather, o.rp hangs on a rope (its end goes up to y = o.rp), o.h (sits in it)
     thg105(w): what the nest needs, bottom middle at (0, 0), about 60 wide: straw moss feather twigs rope
     btb105(o): Duck's one red boot lies with the baby bird in it, bottom at (0, 0), 90 wide; o.big: 1.0; o.empty; o.bf: a blue feather in it
     pht105(h, o): instant photo, middle at (0, 0), 208 x 200 (picture 184 x 126, h drawn in 0..184 x 0..126). o.fog 0 clear, 1 the place is still in fog (h2 not seen: give o.back), 2 also which one, 3 = all fog, only a gray shape o.sil (html); o.bar: list for bar105 below the picture
     bar105(L, w): the sentence as a bar, middle at (0, 0): L of "b" (who) "o" (does what) "g" (new part) "w" (closed), longer with every part; w = width of one part (46)
     sig105(0|1): the sign of a new part, middle at (0, 0), 60 wide: 0 which one (a big and a little paw), 1 where (a pin on a map).  paw105(k, c): a paw
     hrn105(c, o): a toy horn, middle at (0, 0), 90 wide; o.on: it sounds
     brn105(o): inside the barn, warm light, floor from y = 262: the beam at y = 62; o.nest: html hangs at (o.nx 420, 62); o.door: the open door at the left with the morning in it; o.dark; o.hay; o.h
     air105(o): Frog's small airship, middle of the balloon at (0, 0), 150 wide, the basket's floor at y = 112, hook rope down to y = 112 + o.rope (34); o.wet (wet hat), o.tw twigs on the hook, o.blind (a cloud before Frog), o.flip
     aer105(o): the land seen from the side, 600 x 330, ground y = 270: hill (x 110, top y = 170), pond (x 310), yard (x 500, fence and barn); PL105 = [x, y] of the three landing places; o.tw "hill" | "pond" | "yard": here the twigs lie; o.t, o.h
     pon105(o): the pond at night 600 x 330: log (LG105 = [x, y] of its top), a big leaf (LF105) and a stone (ST105); o.lt list of light pools [x, y, rx]: only what stands there is seen; o.h.   drk105(h): h as a dark shape at night
     SFX.pep105 peep, SFX.hrn105(n) horn, SFX.gro105(n) the sentence grows (n = 1, 2 parts), SFX.fro105 frog, SFX.spl105 splash, SFX.dor105 the barn door creaks, SFX.pop105 */
  var G105 = "#2FA85A", GD105 = "#1C7038", K105 = [0.62, 1.4], PL105 = { hill: [110, 172], pond: [310, 268], yard: [500, 272] }, LG105 = [150, 226], LF105 = [330, 262], ST105 = [490, 238];
  SFX.pep105 = function () { [0, 0.16, 0.42].forEach(function (t) { bz(2300, t, 0.05, "sine", 0.2); bz(2750, t + 0.045, 0.06, "sine", 0.16); }); };
  SFX.hrn105 = function (n) { bz(n ? 392 : 294, 0, 0.16, "sawtooth", 0.14); bz(n ? 392 : 294, 0.2, 0.34, "sawtooth", 0.14); };
  SFX.gro105 = function (n) { [523, 659, 784, 1046].slice(0, 2 + (n || 1)).forEach(function (f, i) { bz(f, i * 0.09, 0.2, "triangle", 0.28); }); };
  SFX.fro105 = function () { [0, 0.34].forEach(function (t) { for (var i = 0; i < 8; i++) bz(150 + i * 9, t + i * 0.024, 0.018, "square", 0.12); }); };
  SFX.spl105 = function () { for (var i = 0; i < 12; i++) bz(900 - i * 55 + (i * 311) % 260, i * 0.03, 0.04, "triangle", 0.12); };
  SFX.dor105 = function () { for (var i = 0; i < 18; i++) bz(230 + i * 12 + (i % 3) * 22, i * 0.05, 0.03, "sawtooth", 0.05); };
  SFX.pop105 = function () { bz(420, 0, 0.04, "sine", 0.3); bz(840, 0.04, 0.06, "sine", 0.25); };
  function flp105(o, s) { return o.flip ? '<g transform="scale(-1 1)">' + s + "</g>" : s; }
  function dog105(k, v, o) {
    o = o || {}; var q = { still: o.still, off: o.off, t: o.t };
    return flp105(o, gAt(0, 0, K105[k], ani76("dog", v || "stand", q) + (o.mouth ? gAt(66, -46, 1 / K105[k], o.mouth) : "") + (o.pot ? gAt(44, -74, 1, '<path d="M-26 -30 H26 V-2 Q0 8 -26 -2Z" fill="#8FA0B8"' + s19(K19, 4.4) + '/><path d="M-30 -30 H30"' + s19(K19, 7) + '/><path d="M-26 -18 h-12 M26 -18 h12"' + s19(K19, 5) + "/>") : "")));
  }
  function frg105(k, v, o) {
    o = o || {}; v = v || "stand"; var F = function (i) {
      var s = frg76(v === "sing" ? 0 : i, v === "sing" ? "stand" : v, o), op = v === "sing" && i % 2 === 1;
      if (v === "sleep") s = frg76(0, "stand", o) + [-13, 13].map(function (x) { return '<circle cx="' + x + '" cy="-38" r="9" fill="#58C36A"' + s19(K19, 3.6) + '/><path d="M' + (x - 6) + ' -37 q6 6 12 0" fill="none"' + s19(K19, 3) + "/>"; }).join("");
      if (v === "sing") s += '<circle cy="' + (op ? -6 : -9) + '" r="' + (op ? 21 : 10) + '" fill="#DDF5C8"' + s19(K19, 3.6) + "/>" + (op ? '<path d="M-10 -14 Q-6 -22 2 -22" fill="none"' + s19("#fff", 4) + "/>" : "");
      return s;
    };
    return flp105(o, gAt(0, 0, K105[k] * 1.15, (o.still || v === "stand" || v === "sleep" ? F(v === "jump" ? 2 : 1) : fr74([0, 1, 2, 3], o.t || (v === "jump" ? 0.9 : 0.8), o.off, function (z, i) { return F(i); })) + (o.arm ? gAt(0, -46, 1, o.arm) : "")));
  }
  // a real rabbit, side view: i 0 sits, 1 pushes, 2 in the air, 3 lands
  function rbf105(i, o) {
    var C = "#EDE8E4", D = "#6B5F58", y = [0, -10, -30, -8][i], r = [0, -16, 0, 12][i], L = [["M-26 -14 Q-40 -4 -14 -3", "M22 -16 L24 -3"], ["M-28 -12 L-46 6 L-34 10", "M24 -14 L38 -10"], ["M-28 -12 L-58 -2", "M24 -14 L48 -4"], ["M-26 -14 L-24 2", "M22 -14 L30 8"]][i];
    return (i === 2 ? '<ellipse cy="2" rx="34" ry="4" fill="#5A7A3A"/>' : "") + '<g transform="translate(0 ' + y + ") rotate(" + r + ' 0 -24)">' + L.map(function (d) { return lim102(d, C, 11, D); }).join("") + '<circle cx="-42" cy="-28" r="10" fill="#fff"' + s19(D, 4) + '/><path d="M-42 -20 Q-44 -52 -12 -50 Q18 -50 32 -32 Q34 -8 6 -8 H-24 Q-40 -8 -42 -20Z" fill="' + C + '"' + s19(D, 4.4) + "/>" + (o.rope ? gAt(-10, -50, 0.62, thg105("rope")) : "") + '<path d="M24 -60 Q' + (i === 2 ? "-10 -76 -14 -66 Q-8 -54 22 -50" : "4 -92 14 -96 Q26 -94 32 -60") + 'Z M34 -60 Q' + (i === 2 ? "4 -88 0 -78 Q4 -62 30 -54" : "26 -96 36 -96 Q46 -92 42 -58") + 'Z" fill="' + C + '"' + s19(D, 4) + '/><ellipse cx="36" cy="-46" rx="20" ry="17" fill="' + C + '"' + s19(D, 4.4) + '/><circle cx="41" cy="-50" r="4" fill="#1E2A4A"/><circle cx="42.500" cy="-51.500" r="1.400" fill="#fff"/><path d="M54 -48 l5 2 l-5 4Z" fill="#E07A8E"' + s19("#E07A8E", 2) + '/><circle cx="32" cy="-40" r="4" fill="#F9C9D4"/>' + (o.onion ? gAt(64, -34, 1, '<path d="M0 -14 Q-4 -24 -8 -28 M0 -14 Q4 -24 8 -28"' + s19(G105, 4) + ' fill="none"/><path d="M0 -14 Q18 -8 14 6 Q8 14 0 14 Q-8 14 -14 6 Q-18 -8 0 -14Z" fill="#F0C987"' + s19("#8A5A20", 3.6) + "/>") : "") + "</g>";
  }
  function rab105(k, v, o) { o = o || {}; return flp105(o, gAt(0, 0, K105[k] * 0.98, v === "hop" ? o.still ? rbf105(2, o) : fr74([0, 1, 2, 3], o.t || 0.8, o.off, function (z, i) { return rbf105(i, o); }) : rbf105(0, o))); }
  function brd105(c, v, o) {
    o = o || {}; var P = { red: ["#E5324E", "#A81E36", "#FFD9DE"], yellow: ["#FFD23F", "#D99A12", "#FFF6D2"], mom: ["#B07A4A", "#7A4E28", "#F2784B"], blue: 0 }[c], s = act74("bird", v === "fly" ? "fly" : "stand", { still: o.still, off: o.off, t: o.t });
    if (P) s = s.split("#3F8DE8").join(P[0]).split("#1F5FB5").join(P[1]).split("#EAF4FF").join(P[2]);
    if (v === "sing") s += '<path d="M23 -58 L42 -62 L30 -53 L40 -46 L23 -47Z" fill="#FFC93C"' + s19(K19, 3) + "/>";
    return flp105(o, s + (o.beak ? v === "fly" ? gAt(58, -6, 1, o.beak) : gAt(38, -51, 1, o.beak) : ""));
  }
  function bab105(o) {
    o = o || {}; var e = [-6, 8].map(function (x) { return o.shut ? '<path d="M' + (x - 4) + ' -28 q4 4 8 0" fill="none"' + s19(K19, 2.8) + "/>" : '<circle cx="' + x + '" cy="-28" r="3.400" fill="#1E2A4A"/><circle cx="' + (x + 1.2) + '" cy="-29.200" r="1.200" fill="#fff"/>'; }).join("");
    return (o.blk ? '<path d="M-10 0 V-14 H10 V0Z" fill="#E9C79A"/>' : '<ellipse cy="-10" rx="17" ry="11" fill="#E9C79A"' + s19("#7A4E28", 3.6) + "/>") + '<path d="M-4 -40 Q-10 -50 -6 -52 M0 -42 Q2 -54 6 -53"' + s19("#7A4E28", 3.4) + ' fill="none"/><circle cy="-27" r="15" fill="#E9C79A"' + s19("#7A4E28", 3.6) + "/>" + e + (o.op ? '<path d="M-7 -23 L1 -36 L10 -23 L1 -10Z" fill="#FFB52E"' + s19(K19, 2.8) + '/><path d="M-3 -23 L1 -30 L6 -23 L1 -15Z" fill="#E5533D"/>' : '<path d="M-4 -23 H7 L1 -16Z" fill="#FFB52E"' + s19(K19, 2.6) + "/>");
  }
  function thg105(w) {
    var i, s = "", z = { straw: ["#F2CF5A", "#A97F1C"], moss: ["#6FBF4A", "#2F7D45"], twigs: ["#A8713A", "#5B371B"] }[w];
    if (w === "straw") { for (i = 0; i < 9; i++) s += lim102("M" + (-28 + i * 1.5) + " " + (-4 - i * 2.6) + " Q0 " + (-14 - i * 2) + " " + (30 - i * 2) + " " + (-8 - (i * 7) % 22), z[0], 5, z[1]); return s + R30(-5, -32, 11, 32, 4, "#E5533D", K19, 3.4); }
    if (w === "moss") return '<path d="M-32 0 Q-38 -14 -24 -18 Q-20 -32 -6 -27 Q6 -38 16 -25 Q32 -26 30 -12 Q38 -4 32 0Z" fill="' + z[0] + '"' + s19(z[1], 4.4) + '/><path d="M-18 -10 q4 -5 8 0 M0 -16 q4 -5 8 0 M10 -7 q4 -5 8 0"' + s19(z[1], 3) + ' fill="none"/>';
    if (w === "feather") return '<path d="M-30 -2 Q-12 -34 32 -32 Q26 -4 -12 -4Z" fill="#E5324E"' + s19(K19, 4) + '/><path d="M-36 2 Q-8 -10 24 -28" fill="none"' + s19("#fff", 3) + "/>";
    if (w === "rope") return '<ellipse cy="-22" rx="28" ry="22" fill="none"' + s19("#6E4A1E", 19) + '/><ellipse cy="-22" rx="28" ry="22" fill="none"' + s19("#E3B66E", 12) + '/><path d="M20 -8 Q36 0 44 -8" fill="none"' + s19("#6E4A1E", 13) + '/><path d="M20 -8 Q36 0 44 -8" fill="none"' + s19("#E3B66E", 7) + '/><path d="M-32 -30 l9 6 M-12 -46 l5 9 M14 -46 l-2 10 M32 -28 l-9 4 M-20 -4 l6 -8 M4 1 l1 -10"' + s19("#A97F3A", 3) + "/>";
    return [[-34, -4, 34, -10], [-30, -14, 32, -2], [-24, -20, 30, -18], [-32, -9, 24, -26]].map(function (p) { return lim102("M" + p[0] + " " + p[1] + " L" + p[2] + " " + p[3], z[0], 6, z[1]); }).join("") + '<path d="M10 -8 L18 -24 M-8 -10 L-14 -24"' + s19(z[1], 5) + "/>";
  }
  function nst105(o) {
    o = o || {}; var t = o.tw == null ? 3 : o.tw, L = [], i, s, C = ["#B9824A", "#A8713A", "#C9965A"], R = [-4, 24, 44, 58][t];
    for (i = 0; i < 5; i++) { var w = 56 - i * i * 1.9, y = -38 + i * 8.6, r = Math.min(R + (i % 2 ? 5 : -4), w); L.push(lim102("M" + -w + " " + y + " Q" + (r - w) / 2 + " " + (y + 9 + i) + " " + r + " " + (y + (r < w ? 7 : 0)), C[i % 3], 7, "#5B371B")); }
    s = '<path d="M-52 -40 Q0 -54 ' + R * 0.92 + " -36 L" + R * 0.8 + ' -26 H-46Z" fill="#6E4526"' + s19("#5B371B", 4) + "/>" + (o.st ? '<path d="M-46 -42 q8 -12 16 0 q8 -14 16 0 q8 -12 16 0 q8 -12 14 0" fill="#F2CF5A"' + s19("#A97F1C", 3.4) + "/>" : "") + (o.mo ? '<path d="M-44 -38 q10 -16 24 -6 q14 -12 26 0 q14 -8 20 6Z" fill="#6FBF4A"' + s19("#2F7D45", 3.6) + "/>" : "") + (o.fe ? gAt(-32, -38, 0.7, thg105("feather")) : "") + (o.h ? gAt(0, -34, 1, o.h) : "") + L.reverse().join("") + '<path d="M-50 -30 l-14 -8 M-40 -8 l-14 4 M-20 0 l-8 8"' + s19("#5B371B", 4) + "/>" + (t < 3 ? '<path d="M' + (R + 6) + " -30 l12 -6 M" + (R + 2) + " -14 l14 2 M" + (R - 6) + ' -2 l10 8"' + s19("#5B371B", 4) + "/>" : '<path d="M52 -30 l14 -8 M42 -8 l12 4"' + s19("#5B371B", 4) + "/>");
    return (o.rp ? lim102("M-46 -34 L0 " + o.rp + " L46 -34", "#E3B66E", 5, "#6E4A1E") : "") + s;
  }
  function btb105(o) {
    o = o || {}; var c = "#E5324E";
    return (o.empty ? "" : gAt(-34, -26, 0.95, '<g class="' + (o.still || o.shut ? "" : "pip105") + '">' + bab105({ op: o.op, shut: o.shut, blk: 1 }) + "</g>")) + (o.bf ? '<path d="M-44 -30 Q-74 -56 -66 -78 Q-46 -72 -34 -38" fill="#4FA3F2"' + s19(K19, 3.8) + '/><path d="M-60 -66 L-38 -32"' + s19("#fff", 2.6) + "/>" : "") + '<path d="M-52 -40 Q-60 -22 -52 -2 L20 0 Q46 2 48 -14 Q50 -30 34 -32 L26 -64 Q14 -74 4 -62 L0 -38Z" fill="' + c + '"' + s19(K19, 4.6) + '/><path d="M-44 -36 Q-51 -21 -44 -5" fill="none"' + s19("#fff", 5) + '/><path d="M26 -64 Q14 -74 4 -62 L1 -44" fill="none"' + s19("#8E1428", 0.1) + "/>";
  }
  function paw105(k, c) { return gAt(0, 0, k, '<path d="M0 -4 Q16 -2 15 10 Q12 20 0 16 Q-12 20 -15 10 Q-16 -2 0 -4Z" fill="' + c + '"/>' + [[-17, -6], [-7, -16], [7, -16], [17, -6]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="6" ry="7.500" fill="' + c + '"/>'; }).join("")); }
  function sig105(k) { return R30(-32, -30, 64, 60, 14, "#EAFBEF", G105, 5) + (k ? '<path d="M-22 -8 L-8 -14 L8 -6 L22 -12 V16 L8 22 L-8 14 L-22 20Z" fill="#fff"' + s19(GD105, 3.4) + '/><path d="M4 8 Q-12 -10 -8 -18 Q-2 -28 8 -24 Q20 -18 4 8Z" fill="#E5324E"' + s19(K19, 3.4) + '/><circle cx="4" cy="-14" r="4.600" fill="#fff"/>' : gAt(-9, 2, 0.94, paw105(1, GD105)) + gAt(19, 14, 0.4, paw105(1, GD105))); }
  function bar105(L, w) { w = w || 46; var n = L.length, x = -w * n / 2; return L.map(function (c, i) { return R30(x + i * w + 2, -9, w - 4, 18, 6, { b: B102, o: O102, g: G105, w: "#fff" }[c], K19, 3.4); }).join(""); }
  function hrn105(c, o) { o = o || {}; return '<path d="M-14 -8 L30 -30 V30 L-14 8Z" fill="' + c + '"' + s19(K19, 5) + '/><ellipse cx="30" rx="9" ry="30" fill="#FFF6D2"' + s19(K19, 4.4) + '/><circle cx="-30" r="17" fill="#3A4A6B"' + s19(K19, 4.4) + '/><path d="M-37 -6 Q-32 -11 -27 -10" fill="none"' + s19("#fff", 4) + "/>" + (o.on ? '<path d="M48 -20 l14 -8 M50 0 h16 M48 20 l14 8"' + s19("#FFB52E", 6) + "/>" : ""); }
  function fog105(x, y, w, h) { var i, s = R30(x, y, w, h, 0, "#DDE5EC"); for (i = 0; i < 7; i++) s += '<ellipse cx="' + (x + w * (0.08 + i * 0.14)) + '" cy="' + (y + h * (0.24 + (i * 5 % 7) * 0.1)) + '" rx="' + w * 0.17 + '" ry="' + h * 0.1 + '" fill="' + (i % 2 ? "#EDF2F6" : "#CFDAE3") + '"/>'; return s; }
  function pht105(h, o) {
    o = o || {}; var f = o.fog || 0, P = f === 3 ? fog105(0, 0, 184, 126) + '<g style="filter:brightness(0) invert(.62)">' + (o.sil || "") + "</g>" + '<ellipse cx="40" cy="104" rx="46" ry="12" fill="#EDF2F6"/><ellipse cx="146" cy="110" rx="52" ry="13" fill="#CFDAE3"/><ellipse cx="96" cy="118" rx="60" ry="12" fill="#EDF2F6"/>' : f >= 1 ? fog105(0, 0, 184, 126) + h : h;
    return R30(-104, -84, 208, o.bar ? 196 : 184, 10, "#fff", K19, 5) + '<svg x="-92" y="-72" width="184" height="126" viewBox="0 0 184 126">' + P + '</svg><path d="M-92 -72 H92 V54 H-92Z" fill="none"' + s19(K19, 4) + "/>" + (o.bar ? gAt(0, 82, 1, bar105(o.bar, o.bw || 42)) : "");
  }
  function brn105(o) {
    o = o || {}; var i, on = !o.dark, s = R30(0, 0, 600, 330, 0, on ? "#D99A5A" : "#4A3550"); for (i = 0; i < 10; i++) s += '<path d="M' + (30 + i * 60) + ' 0 V262"' + s19(on ? "#B97A3E" : "#3A2940", 4) + "/>";
    if (o.door) s += R30(24, 74, 132, 188, 0, "#FFE9BE", K19, 6) + '<circle cx="66" cy="126" r="22" fill="#FFC93C"/><path d="M27 206 Q90 186 153 206 V259 H27Z" fill="#A9DC7E"/>';
    s += '<path d="M0 262 H600 V330 H0Z" fill="' + (on ? "#F2CF7A" : "#5C4A5E") + '"' + s19(on ? "#B98F4E" : "#33243A", 5) + "/>" + [40, 130, 260, 350, 470, 560].map(function (x, j) { return '<path d="M' + x + " " + (288 + j % 3 * 14) + ' l22 -7 M' + (x + 8) + " " + (296 + j % 3 * 14) + ' l22 5"' + s19(on ? "#B98F4E" : "#7A6478", 4) + "/>"; }).join("") + (o.hay ? hay76(o.hay, 268, 0.9) : "");
    return s + R30(-10, 44, 620, 24, 3, on ? "#9A6237" : "#5A3A4A", K19, 5) + (o.nest ? gAt(o.nx || 420, 62, 1, o.nest) : "") + (o.h || "");
  }
  function air105(o) {
    o = o || {}; var L = 112 + (o.rope == null ? 34 : o.rope);
    return flp105(o, '<path d="M-74 -8 L-100 -30 V22Z" fill="#E5533D"' + s19(K19, 4.6) + '/><path d="M-36 22 L-25 84 M36 22 L25 84"' + s19(K19, 4) + '/><path d="M0 112 V' + (L - 6) + '"' + s19("#6E4A1E", 5) + '/><path d="M0 ' + (L - 8) + " v8 q0 12 10 10 q8 -2 6 -10" + '" fill="none"' + s19(K19, 5) + "/>" + (o.tw ? gAt(6, L + 26, 0.9, thg105("twigs")) : "") + gAt(0, 88, 0.8, hed102("frog", { op: o.op, sad: o.wet })) + (o.wet ? '<path d="M-20 47 q4 -11 20 -11 q16 0 20 11Z" fill="#4FA3E8"' + s19(K19, 4) + '/><path d="M-34 52 q-5 9 0 12 q5 -3 0 -12 M34 52 q-5 9 0 12 q5 -3 0 -12" fill="#4FA3E8"' + s19("#2F6FD6", 2.6) + "/>" : "") + R30(-30, 82, 60, 32, 8, "#C98A4B", K19, 4.6) + '<path d="M-27 94 H27 M-14 85 V111 M4 85 V111"' + s19("#8A5A20", 3) + '/><ellipse rx="78" ry="34" fill="#FFD23F"' + s19(K19, 5) + '/><path d="M-30 -31 Q-46 0 -30 31 M30 -31 Q46 0 30 31" fill="none"' + s19("#E5533D", 9) + '/><ellipse rx="78" ry="34" fill="none"' + s19(K19, 5) + "/>" + (o.blind ? gAt(0, 66, 1, '<path d="M-58 14 q-14 -20 8 -26 q4 -22 28 -16 q16 -16 34 0 q26 -4 26 16 q20 8 8 26Z" fill="#fff"' + s19("#8FA0B8", 4) + "/>") : ""));
  }
  function aer105(o) {
    o = o || {}; var P = o.tw && PL105[o.tw];
    return R30(0, 0, 600, 330, 0, o.t === "eve" ? "#FFD9A8" : "#BDE6FB") + cld65(420, 40, 0.6, "#fff") + '<path d="M-10 280 Q30 172 110 168 Q190 172 236 280Z" fill="#8ED06A"' + s19("#4C9A3A", 5) + '/><path d="M-4 268 Q300 256 604 268 V334 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + '/>' + gAt(310, 284, 0.72, pnd65(200)) + brn76(548, 262, 0.62, { open: 1 }) + '<path d="M414 268 V236 M446 268 V236 M478 268 V236 M408 244 H484 M408 257 H484"' + s19(K19, 9) + '/><path d="M414 268 V236 M446 268 V236 M478 268 V236 M408 244 H484 M408 257 H484"' + s19("#fff", 4.4) + "/>" + (P ? gAt(P[0] + (o.tw === "pond" ? 0 : 0), P[1] + (o.tw === "pond" ? 14 : o.tw === "yard" ? 34 : 4), 0.9, thg105("twigs")) : "") + (o.h || "");
  }
  function drk105(h) { return '<g style="filter:brightness(.42) saturate(.7) hue-rotate(20deg)">' + h + "</g>"; }
  function pon105(o) {
    o = o || {}; var R = (o.lt || []).map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[2] * 0.42 + '" fill="#FFF3A8"/>'; }).join("");
    return R30(0, 0, 600, 330, 0, "#28386E") + mon65s105(520, 56) + [[60, 40], [170, 70], [300, 34], [420, 80], [250, 96], [380, 30]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3B0"/>'; }).join("") + '<path d="M0 160 Q150 136 300 152 T600 148 V210 H0Z" fill="#2B5443"/><path d="M0 188 Q300 172 600 188 V334 H0Z" fill="#2F6FA8"' + s19("#1B3F6B", 5) + "/>" + R + [[40, 300], [230, 212], [400, 318], [560, 290]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + ' q10 -7 20 0 t20 0" fill="none"' + s19("#5FA0D6", 4) + "/>"; }).join("") + gAt(LG105[0], LG105[1], 1, R30(-92, 0, 184, 34, 16, "#A8713A", K19, 5) + '<ellipse cx="80" cy="17" rx="13" ry="17" fill="#E9C08A"' + s19(K19, 4.4) + '/><ellipse cx="80" cy="17" rx="5" ry="7" fill="none"' + s19("#A8713A", 3) + '/><path d="M-70 12 H-10 M-50 23 H30"' + s19("#6E4526", 3.4) + "/>") + gAt(LF105[0], LF105[1], 1, '<path d="M0 0 L62 -10 A64 17 0 1 0 60 12Z" fill="#5FBF6A"' + s19("#1F6B2A", 4.6) + '/><path d="M-6 0 H-48 M-4 -3 L-30 -11 M-4 3 L-30 11"' + s19("#1F6B2A", 3) + "/>") + gAt(ST105[0], ST105[1], 1, '<path d="M-62 26 Q-60 -4 -22 -3 H24 Q62 -2 64 26 Q0 40 -62 26Z" fill="#A9B4C4"' + s19(K19, 5) + '/><path d="M-34 10 q10 -5 20 0 M10 14 q10 -5 20 0" fill="none"' + s19("#6E7F99", 3.4) + "/>") + (o.h || "");
  }
  function mon65s105(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="26" fill="#FFF3B0"/>'; }
