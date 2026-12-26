  /* ===================== Help Me!, shared by the lesson and the games (Grade 1, level 7; needs everything up to if/walkie.js; styles: ig/bubble.css) =====================
     An object pronoun has the colour of its partner (he and him blue, she and her pink ...). All places are 600 x 330, the floor at y = 300.
     him = Dad, Grandpa, king, wizard, farmer, boy; her = Mom, Grandma, queen, captain, girl; it = things only; Kim, Mia, Ben only me / you / us. */
  PR47.me = PR47.i; PR47.him = PR47.he; PR47.her = PR47.she; PR47.us = PR47.we; PR47.them = PR47.they;
  // a sentence on a card, the middle at (0, 0): subject, verb, object. The pronouns are coloured. o: fs, end, hide (a yellow box instead of the object), hot ("a" or "b": the noun on yellow), w
  function snt48(a, v, b, o) {
    o = o || {}; var fs = o.fs || 38, g = fs * 0.3, end = o.end || ".", hd = !!o.hide, P = [a, v, b].filter(function (t, i) { return t || (i === 2 && hd); }), W = P.map(function (t) { return t ? wd20(t, fs) : fs * 2.1; }), T = W.reduce(function (s, w) { return s + w + g; }, -g) + wd20(end, fs), w = o.w || T + fs * 0.9, H = fs * 1.6, x = -T / 2, s = "";
    P.forEach(function (t, i) { var last = i === P.length - 1, k = PR47[t.toLowerCase()] && t !== v ? pk47(t) : null, F = 'font-size="' + fs + '" font-weight="800" style="font-family:Fredoka,sans-serif"';
      if (!t) s += R30(x, -fs * 0.57, W[i], fs * 1.14, 8, "#FFF3B0", "#E08A00", 4);
      else { if (k) s += R30(x - fs * 0.14, -fs * 0.6, W[i] + fs * 0.24, fs * 1.2, 8, k[2], k[0], 3); else if ((o.hot === "a" && t === a && i === 0) || (o.hot === "b" && last && t === b)) s += R30(x - fs * 0.14, -fs * 0.6, W[i] + fs * 0.24, fs * 1.2, 8, "#FFF3B0", "#E08A00", 3); s += '<text x="' + x + '" y="' + fs * 0.35 + '" ' + F + ' fill="' + (k ? k[1] : K19) + '">' + t + "</text>"; }
      x += W[i] + (last ? fs * 0.12 : g); if (last) s += '<text x="' + x + '" y="' + fs * 0.35 + '" ' + F + ' fill="' + K19 + '">' + end + "</text>"; });
    return R30(-w / 2, -H / 2, w, H, 13, "#fff", "#5B6B86", 5) + s;
  }
  /* ---------- the people with arms that reach a place: o.L, o.R = [x, y] of the hand (feet at (0, 0)); o.wet, o.foam (a foam wig), o.face, o.arm as in prs47 ---------- */
  var SL48 = { Dad: ["#2FA36B", 1.12], Mom: ["#F5A623", 1.12], Kim: ["#FF7A9C", 0.98], Mia: ["#8C5BD9", 0.98], Ben: ["#2F6FD6", 0.98], farmer: ["#2FA36B", 1.12], Grandma: ["#A97AE0", 1.1], Grandpa: ["#B5703A", 1.1], king: ["#7A4FD8", 1.1], wizard: ["#3B57C4", 1.1], captain: ["#24407A", 1.1, "#C98E62"], boy: ["#FFC93C", 1.1], girl: ["#3FB8A0", 1.1], queen: ["#C7306E", 1.08, "#D79A6C"] };
  function limb48(x1, y1, x2, y2, c, sk) { var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + 7, d = "M" + x1 + " " + y1 + " Q" + mx + " " + my + " " + x2 + " " + y2; return '<path d="' + d + '" fill="none"' + s19("#1E2A4A", 15) + '/><path d="' + d + '" fill="none"' + s19(c, 10) + '/><circle cx="' + x2 + '" cy="' + y2 + '" r="7" fill="' + (sk || "#F6C9A0") + '"' + s19("#1E2A4A", 2.6) + "/>"; }
  function hnd48(w, o) { // only the arms (to draw them in front of something)
    var q = SL48[w], z = q[1], X = 17 * z, Y = -(w === "queen" ? 66 : 61 * z); return (o.L ? limb48(-X, Y, o.L[0], o.L[1], q[0], q[2]) : "") + (o.R ? limb48(X, Y, o.R[0], o.R[1], q[0], q[2]) : "");
  }
  function per48(w, o) {
    o = o || {}; var h = w === "farmer" ? ppl39("farmer", { arm: o.arm, face: o.face, bare: 1 }) : prs47(w, { arm: o.arm, face: o.face, cook: o.cook });
    if (w === "queen") { if (o.L) h = h.replace(/<path d="M-20 -78 Q-38 -64 -32 -44"[^>]*>/g, "").replace(/<circle cx="-32" cy="-38"[^>]*>/, ""); if (o.R) h = h.replace(/<path d="M20 -78 Q38 -64 32 -44"[^>]*>/g, "").replace(/<circle cx="32" cy="-38"[^>]*>/, ""); }
    else { if (o.L) h = h.replace(/<g transform="rotate\((14|160) -17 -62\)">[^]*?<\/g><\/g>/, ""); if (o.R) h = h.replace(/<g transform="rotate\(-(14|160) 17 -62\)">[^]*?<\/g><\/g>/, ""); }
    return h + (o.bare ? "" : hnd48(w, o)) + (o.foam ? wig48() : "") + (o.wet ? drp48() : "");
  }
  function drp48() { return '<g fill="#4FA8E8"' + s19("#1D5FA0", 2) + ">" + [[-24, -104], [25, -98], [-34, -66], [33, -58], [4, -126]].map(function (p) { return '<path d="M' + p[0] + " " + (p[1] - 8) + " q8 11 0 15 q-8 -4 0 -15Z\"/>"; }).join("") + "</g>"; }
  function blb48(L, c) { return L.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#fff"' + s19(c || "#8FB9DC", 3) + "/>"; }).join("") + L.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] - 3) + '" fill="#fff"/>'; }).join("") + L.filter(function (p, i) { return i % 2 === 0; }).map(function (p) { return '<path d="M' + (p[0] - p[2] * 0.45) + " " + (p[1] - p[2] * 0.1) + " q" + p[2] * 0.1 + " " + -p[2] * 0.4 + " " + p[2] * 0.45 + " " + -p[2] * 0.42 + '" fill="none"' + s19("#C9E4F7", 3) + "/>"; }).join(""); }
  function wig48() { return blb48([[-20, -104, 11], [-10, -118, 13], [6, -124, 14], [20, -112, 12], [24, -99, 9]]); }
  // a hill of foam, w wide, h high, the floor at 0
  function hil48(w, h) { var L = [], n = Math.max(3, Math.round(w / 30)), i, u, y; for (i = 0; i <= n; i++) { u = i / n * 2 - 1; y = h * Math.sqrt(Math.max(0, 1 - u * u * 0.86)); L.push([u * (w / 2 - 16), -y + 16, 18]); } for (i = 0; i < n; i++) { u = (i + 0.5) / n * 2 - 1; L.push([u * (w / 2 - 14), -h * 0.36, 20 + h * 0.1]); L.push([u * (w / 2 - 12), -13, 16]); } return blb48(L); }
  // a big soap bubble with something inside; h stands on y = r * 0.78
  function bbl48(r, h) { return '<circle r="' + r + '" fill="#DDF4FF"' + s19("#3F9CCB", 5) + "/>" + (h || "") + '<path d="M' + -r * 0.82 + " " + -r * 0.26 + " Q" + -r * 0.7 + " " + -r * 0.72 + " " + -r * 0.24 + " " + -r * 0.84 + '" fill="none"' + s19("#fff", 8) + '/><circle cx="' + r * 0.66 + '" cy="' + r * 0.55 + '" r="6" fill="#fff"/><path d="M' + r * 0.86 + " " + r * 0.1 + " Q" + r * 0.8 + " " + r * 0.5 + " " + r * 0.5 + " " + r * 0.76 + '" fill="none"' + s19("#F7B5D8", 4) + "/>"; }
  function inb48(r, w, o) { return bbl48(r, gAt(0, r * 0.74, r / 78, per48(w, o || { arm: "up", face: "o" }))); }
  // Grandpa at the dishes: apron, yellow gloves, a crown of foam (the secret of the lesson)
  function dsh48(o) { o = o || {}; return per48("Grandpa", { cook: 1, L: o.L || [-31, -38], R: o.R || [31, -38], face: o.face }) + '<path d="M-14 -62 H14 L22 -10 H-22Z" fill="#FFD84D"' + s19("#8A5A08", 3) + '/><circle cx="-7" cy="-44" r="3.600" fill="#E5533D"/><circle cx="8" cy="-34" r="3.600" fill="#E5533D"/><circle cx="-9" cy="-22" r="3.600" fill="#E5533D"/>' + [o.L || [-31, -38], o.R || [31, -38]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#FF7AB0"' + s19("#8E1F5B", 3) + "/>"; }).join("") + blb48([[-23, -76, 8], [-14, -70, 7], [22, -72, 7]]) + (o.nocrown ? "" : gAt(0, -114, 1, crf48())); }
  function crf48() { return '<path d="M-24 8 L-28 -20 L-13 -7 L0 -28 L13 -7 L28 -20 L24 8Z" fill="#fff"' + s19("#8FB9DC", 4) + "/>" + blb48([[-28, -21, 6], [0, -29, 7], [28, -21, 6], [-14, 6, 7], [0, 7, 7], [14, 6, 7]]); }
  // the foggy bubble, r = 84: n = how many patches are wiped (0 ... 6), 7: clear. The voice inside calls "Help me!"
  var HO48 = [[0, 66, 13], [31, 25, 15], [-24, -14, 13], [0, -58, 25], [3, 22, 16], [-31, 26, 15]];
  function fgb48(n, o) {
    var r = 84, d = "M" + -(r - 3) + " 0 a" + (r - 3) + " " + (r - 3) + " 0 1 0 " + 2 * (r - 3) + " 0 a" + (r - 3) + " " + (r - 3) + " 0 1 0 " + -2 * (r - 3) + " 0Z", H = HO48.slice(0, n), f;
    H.forEach(function (p) { d += "M" + (p[0] - p[2]) + " " + p[1] + " a" + p[2] + " " + p[2] + " 0 1 0 " + 2 * p[2] + " 0 a" + p[2] + " " + p[2] + " 0 1 0 " + -2 * p[2] + " 0Z"; });
    f = n > 6 ? "" : '<path fill-rule="evenodd" d="' + d + '" fill="#C3D3E2"/>' + H.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="none"' + s19("#8FA9C4", 3) + "/>"; }).join("");
    return bbl48(r, gAt(0, 66, 1, dsh48(o || {})) + f);
  }
  /* ---------- who does what to whom: a does it, b gets it. About 320 wide, the floor at 0; o.flip: b stands on the left. Verbs: hugs helps splashes pulls pushes calls ---------- */
  function grp48(w) { return w === "girls" || w === "boys" || w === "ducks" || w === "friends"; }
  function who48(w, o) { if (w === "ducks") return gAt(0, 0, 0.8, tri47(function () { return pic38("duck", {}); }, 44)); if (w === "friends") return gAt(0, 0, 0.8, tri47(function (i) { return per48(["Mia", "Ben", "Kim"][i], o); }, 40)); return grp48(w) ? gAt(0, 0, 0.8, tri47(function () { return per48(w.slice(0, -1), o); }, 40)) : per48(w, o); }
  function cart48(w) { return '<path d="M' + -w / 2 + " -44 H" + w / 2 + " L" + (w / 2 - 8) + " -14 H" + (-w / 2 + 8) + 'Z" fill="#E0332B"' + s19("#6B0F0A", 5) + "/>" + [-w / 2 + 20, w / 2 - 20].map(function (x) { return '<circle cx="' + x + '" cy="-13" r="13" fill="#D9DEE8"' + s19("#1E2A4A", 6) + "/>"; }).join(""); }
  function hrt48(x, y, s) { return gAt(x, y, s, '<path d="M0 8 C-20 -8 -10 -22 0 -10 C10 -22 20 -8 0 8Z" fill="#E5486A"' + s19("#8A1836", 3) + "/>"); }
  // a real hug: cheek to cheek, one arm goes round the front with the hand on the other one's back, the other arm goes round behind (its fingers come out on the far shoulder). A group: the one who hugs stands behind it, with both arms round all of it
  function hug48(a, b, g) {
    var q = SL48[a], sk = q[2] || "#F6C9A0", none = { L: [0, 0], R: [0, 0], bare: 1 };
    function arm(d) { return '<path d="' + d + '" fill="none"' + s19("#1E2A4A", 17) + '/><path d="' + d + '" fill="none"' + s19(q[0], 12) + "/>"; }
    function hand(x, y, r) { return gAt(x, y, 1, '<g transform="rotate(' + r + ')"><path d="M-9 -7 Q8 -11 11 -3 Q13 6 4 8 Q-6 10 -10 6Z" fill="' + sk + '"' + s19("#1E2A4A", 2.6) + '/><path d="M3 -3 h7 M3 2 h7" fill="none"' + s19("#1E2A4A", 1.8) + "/></g>"); }
    if (g) return gAt(0, -16, 1.16, per48(a, none)) + who48(b, {}) + arm("M-24 -92 Q-70 -84 -62 -48") + hand(-56, -42, 40) + arm("M24 -92 Q70 -84 62 -48") + '<g transform="scale(-1 1)">' + hand(-56, -42, 40) + "</g>";
    var t = SL48[b] && SL48[b][1] < 1 ? 6 : 0; // children are shorter
    return gAt(31, 0, 1, '<g transform="rotate(-4)">' + per48(b, none) + "</g>") + [0, 1, 2].map(function (i) { return '<rect x="' + (39 + i * 0.8) + '" y="' + (-73 + t + i * 6.4) + '" width="14" height="7" rx="3.5" fill="' + sk + '"' + s19("#1E2A4A", 2.2) + "/>"; }).join("") + gAt(-26, 0, 1, '<g transform="rotate(4)">' + per48(a, none) + "</g>") + arm("M-28 -62 Q-14 -35 40 -" + (49 - t)) + hand(46, -50 + t, -10);
  }
  function act48(v, a, b, o) {
    o = o || {}; var g = grp48(b), h = "", w = o.still ? "" : " go48";
    if (v === "hugs") h = '<g class="sqz48' + w + '">' + hug48(a, b, g) + "</g>" + (g ? hrt48(-64, -128, 1.1) + hrt48(66, -124, 1.3) : hrt48(-76, -104, 1) + hrt48(-62, -132, 0.8) + hrt48(82, -112, 1.3));
    if (v === "helps") h = '<g class="tug48' + w + '">' + gAt(g ? 96 : 78, -2, 1, who48(b, g ? { arm: "up", face: "o" } : { face: "o", L: [-66, -74] })) + "</g>" + gAt(g ? 100 : 90, 6, 1, hil48(g ? 190 : 140, 52)) + '<g class="tug48' + w + '">' + gAt(-66, 0, 1, '<g transform="rotate(-7)">' + per48(a, { L: [g ? 84 : 70, -58], R: [g ? 98 : 84, -66] }) + "</g>") + "</g>";
    if (v === "splashes") h = gAt(96, 0, 1, who48(b, g ? { arm: "up", face: "o" } : { arm: "up", face: "o", wet: 1 })) + '<path d="M-150 -2 Q-176 -40 -128 -36 Q-96 -32 -82 -52" fill="none"' + s19("#14603A", 13) + '/><path d="M-150 -2 Q-176 -40 -128 -36 Q-96 -32 -82 -52" fill="none"' + s19("#3FB86A", 7) + "/>" + gAt(-112, 0, 1, per48(a, { L: [18, -44], R: [40, -56] })) + '<path d="M-84 -52 L-50 -66" ' + s19("#33425E", 13) + '/><path d="M-84 -52 L-50 -66"' + s19("#FFD84D", 7) + '/><g class="spr48' + w + '"><path d="M-46 -67 Q10 -112 76 -62 M-46 -67 Q16 -94 74 -46" fill="none"' + s19("#1D5FA0", 15) + '/><path d="M-46 -67 Q10 -112 76 -62 M-46 -67 Q16 -94 74 -46" fill="none"' + s19("#6CC3F5", 10) + "/>" + [[72, -78], [88, -92], [66, -34], [110, -40], [112, -82]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#6CC3F5"' + s19("#1D5FA0", 3) + "/>"; }).join("") + "</g>";
    if (v === "pulls") h = '<g class="tug48' + w + '">' + gAt(-84, -22, 1, who48(b, { arm: "up" })) + gAt(-84, 0, 1, cart48(g ? 150 : 104)) + '<path d="M' + (g ? -12 : -34) + ' -30 L102 -52"' + s19("#5A3410", 9) + '/><path d="M' + (g ? -12 : -34) + ' -30 L102 -52"' + s19("#E8C07A", 4) + '/><circle cx="' + (g ? -12 : -34) + '" cy="-30" r="7" fill="#D9DEE8"' + s19("#1E2A4A", 4) + "/>" + gAt(112, 0, 1, '<g transform="rotate(12)">' + per48(a, { L: [-34, -45], R: [-10, -46] }) + "</g>") + "</g>";
    if (v === "pushes") h = '<g class="tug48' + w + '">' + gAt(64, -22, 1, who48(b, { arm: "up" })) + gAt(64, 0, 1, cart48(g ? 150 : 104)) + '<path d="M' + (g ? -10 : 14) + ' -42 L' + (g ? -34 : -8) + ' -62"' + s19("#33425E", 9) + "/>" + gAt(g ? -74 : -50, 0, 1, '<g transform="rotate(10)">' + per48(a, { L: [30, -58], R: [34, -70] }) + "</g>") + "</g>";
    if (v === "calls") h = gAt(100, 0, 1, who48(b, { arm: "up" })) + gAt(-96, 0, 1, per48(a, { face: "o", L: [-16, -84], R: [24, -80] })) + '<g class="spr48' + w + '" fill="none"' + s19("#E08A00", 7) + '><path d="M-46 -96 q12 17 0 34 M-26 -106 q20 27 0 54 M-4 -116 q28 37 0 74"/></g>';
    return o.flip ? '<g transform="scale(-1 1)">' + h + "</g>" : h;
  }
  /* ---------- things ---------- */
  // the revolving door, 150 wide, 210 high, the floor at 0; t: 0 ... 1 = one turn
  function rdr48(t) { var i, s = "", c; for (i = 0; i < 4; i++) { c = Math.cos((t + i / 4) * 6.283) * 62; s += '<path d="M' + c.toFixed(1) + ' -178 V-6"' + s19(i % 2 ? "#8A5A08" : "#C98E1E", Math.abs(c) < 40 ? 7 : 5) + "/>"; } return '<path d="M-70 0 V-184 H70 V0Z" fill="#BFE6F7"' + s19("#5A3410", 6) + "/>" + s + '<path d="M-84 -182 Q0 -236 84 -182Z" fill="#E5533D"' + s19("#6B0F0A", 5) + '/><path d="M-80 0 H80"' + s19("#5A3410", 9) + "/>"; }
  function mega48() { return '<path d="M0 -8 L44 -26 V26 L0 8Z" fill="#FFD84D"' + s19("#8A5A08", 4) + "/>"; }
  function prt48(x, y, s, r) { return gAt(x, y, s, '<g transform="rotate(' + (r || 0) + ')"><ellipse rx="9" ry="15" fill="#4FA8E8"' + s19("#1D5FA0", 3) + '/><ellipse cy="21" rx="7" ry="7" fill="#4FA8E8"' + s19("#1D5FA0", 3) + "/></g>"); }
  /* ---------- sounds ---------- */
  SFX.bub48 = function () { [420, 560, 760, 1040].forEach(function (f, i) { bz(f, i * 0.05, 0.07, "sine", 0.16); }); };
  SFX.pop48 = function () { bz(1300, 0, 0.03, "square", 0.14); bz(520, 0.03, 0.08, "sine", 0.22); };
  SFX.wat48 = function () { var i; for (i = 0; i < 18; i++) bz(700 + ((i * 397) % 900), i * 0.045, 0.05, "sine", 0.07); };
  SFX.tug48 = function () { [180, 220, 270].forEach(function (f, i) { bz(f, i * 0.14, 0.13, "triangle", 0.18); }); };
