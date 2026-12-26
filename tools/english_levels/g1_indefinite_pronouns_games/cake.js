  /* ===================== Someone Ate Everything!, shared by the lesson and the games (Grade 1, level 9; needs everything up to ih/shoe.js; styles: ii/cake.css) =====================
     The end of the word has the colour: one (a person) purple, thing (a thing) orange. All places are 600 x 330, the floor at y = 300.
     Someone and something = we do not know who or what (a sheet, a shadow, a bump); everyone and everything = really all; no one and nothing = really zero. */
  var ON50 = ["#7A4FD8", "#46258F", "#ECE4FF"], TH50 = ["#E08A00", "#7A4A00", "#FFF0CF"], AL50 = ["everyone", "someone", "no one", "everything", "something", "nothing"];
  AL50.forEach(function (w) { PR47[w] = PR47[w.replace(" ", "")] = /one$/.test(w) ? ON50 : TH50; });
  function E50(w) { return P47(w.toLowerCase().replace(" ", ""), w); } // the word in a caption
  // the two parts of a word: ["every", "one"]
  function prt50(w) { var e = /one$/i.test(w) ? "one" : "thing"; return [w.slice(0, w.length - e.length), e]; }
  function txt50(w, x, y, fs) { var p = prt50(w); return '<text x="' + x + '" y="' + y + '" xml:space="preserve" font-size="' + fs + '" font-weight="800" style="font-family:Fredoka,sans-serif"><tspan fill="' + K19 + '">' + p[0] + '</tspan><tspan fill="' + pk47(w)[0] + '">' + p[1] + "</tspan></text>"; }
  // a word card, the middle at (0, 0). o: fs, w, plain (gray, for answers: nothing is given away)
  function wrd50(w, o) { o = o || {}; var fs = o.fs || 36, T = wd20(w, fs), W = o.w || T + fs * 0.9, H = fs * 1.55, c = o.plain ? ["#5B6B86", K19, "#fff"] : pk47(w); return R30(-W / 2, -H / 2, W, H, 12, c[2], c[0], 5) + (o.plain ? tt9(w, 0, fs * 0.34, fs, K19, 800) : txt50(w, -T / 2, fs * 0.34, fs)); }
  // a sentence card "Everyone dances!", the middle at (0, 0). o: fs, end, hide (a yellow box instead of the word), half (only the end of the word is missing: "Every☐"), gap (width of the box)
  function snt50(w, rest, o) {
    o = o || {}; var fs = o.fs || 36, g = fs * 0.32, end = o.end || "!", p = prt50(w), c = pk47(w), B = fs * (o.gap || 3.4), W1 = o.hide ? B : o.half ? wd20(p[0], fs) + B * 0.62 : wd20(w, fs), W2 = wd20(rest + end, fs), T = W1 + g + W2, H = fs * 1.6, x = -T / 2, F = 'font-size="' + fs + '" font-weight="800" style="font-family:Fredoka,sans-serif"', s = R30(-T / 2 - fs * 0.45, -H / 2, T + fs * 0.9, H, 13, "#fff", "#5B6B86", 5);
    if (o.hide) s += R30(x, -fs * 0.6, W1, fs * 1.2, 8, "#FFF3B0", "#E08A00", 4);
    else if (o.half) s += '<text x="' + x + '" y="' + fs * 0.35 + '" ' + F + ' fill="' + K19 + '">' + p[0] + "</text>" + R30(x + wd20(p[0], fs) + 2, -fs * 0.6, B * 0.62, fs * 1.2, 8, "#FFF3B0", "#E08A00", 4);
    else s += R30(x - fs * 0.14, -fs * 0.6, W1 + fs * 0.24, fs * 1.2, 8, c[2], c[0], 3) + txt50(w, x, fs * 0.35, fs);
    return s + '<text x="' + (x + W1 + g) + '" y="' + fs * 0.35 + '" ' + F + ' fill="' + K19 + '">' + rest + end + "</text>";
  }
  /* ---------- the cake ---------- */
  function sld50(w, h, y, c, k) { return '<path d="M' + -w / 2 + " " + (y - h) + " V" + (y - 6) + " Q0 " + (y + 14) + " " + w / 2 + " " + (y - 6) + " V" + (y - h) + 'Z" fill="' + c + '"' + s19(k, 4) + "/>"; }
  function crm50(w, y) { var n = 6, i, d = "M" + -w / 2 + " " + y, s = w / n; for (i = 0; i < n; i++) d += " q" + s / 2 + " " + (i % 2 ? 26 : 34) + " " + s + " 0"; return '<path d="' + d + '" fill="#fff"' + s19("#C99AB0", 3) + '/><ellipse cy="' + y + '" rx="' + w / 2 + '" ry="' + w * 0.09 + '" fill="#fff"' + s19("#C99AB0", 3) + "/>"; }
  // the big party cake, 190 wide, about 190 high, the bottom at 0. o: n = layers 1 ... 3, cherry (false: none), boot (a boot print in the cream), dent, tilt (the top layer is crooked), nose (a print of a nose)
  function cak50(o) {
    o = o || {}; var n = o.n || 3, C = [["#FF9DC4", "#8E1F5B"], ["#FFD98A", "#8A5A08"], ["#B98AE8", "#46258F"]], W = [180, 134, 92], y = 0, s = '<ellipse cy="0" rx="112" ry="15" fill="#fff"' + s19("#5B6B86", 5) + "/>", i;
    for (i = 0; i < n; i++) { s += '<g transform="translate(' + (o.tilt && i === n - 1 ? "12 0) rotate(8" : "0 0") + ')">' + sld50(W[i], 50, y, C[i][0], C[i][1]) + crm50(W[i], y - 50) + "</g>"; y -= 52; }
    if (o.boot) s += '<g transform="translate(-34 -26) rotate(-18)"><ellipse rx="13" ry="18" fill="#7A4A2A"/><ellipse cy="28" rx="10" ry="8" fill="#7A4A2A"/><path d="M-9 -8 H9 M-11 0 H11 M-9 8 H9"' + s19("#FF9DC4", 3) + "/></g>";
    if (o.dent) s += '<path d="M' + W[0] / 2 + ' -44 Q58 -30 ' + (W[0] / 2 + 1) + ' -10Z" fill="#7A2E50"' + s19("#8E1F5B", 4) + "/>";
    if (o.nose) s += '<ellipse cx="34" cy="-78" rx="12" ry="9" fill="#D9A23B"' + s19("#8A5A08", 3) + "/>";
    if (o.cherry !== false) s += '<g transform="translate(' + (o.tilt ? 20 : 0) + " " + (y - 8) + ')"><path d="M0 -8 Q4 -24 14 -28" fill="none"' + s19("#2A6B1E", 4) + '/><circle r="12" fill="#E0332B"' + s19("#7A0F0A", 4) + '/><circle cx="-4" cy="-4" r="3" fill="#fff"/></g>';
    return s;
  }
  // one little slice, 60 wide, the bottom at 0; o.plate
  function sli50(o) { return (o && o.plate ? '<ellipse cy="0" rx="46" ry="9" fill="#fff"' + s19("#5B6B86", 4) + "/>" : "") + '<path d="M-28 -4 V-34 L30 -26 V-2Z" fill="#FF9DC4"' + s19("#8E1F5B", 4) + '/><path d="M-26 -18 L29 -13"' + s19("#fff", 6) + '/><path d="M-30 -35 Q-6 -52 32 -28 Q20 -22 8 -30 Q-2 -22 -12 -32 Q-20 -26 -30 -35Z" fill="#fff"' + s19("#C99AB0", 3) + '/><circle cx="-14" cy="-46" r="7" fill="#E0332B"' + s19("#7A0F0A", 3) + "/>"; }
  function crb50(n, w) { var i, s = ""; for (i = 0; i < (n || 9); i++) s += '<path d="M' + ((i * 53) % (w || 120) - (w || 120) / 2) + " " + (-3 - (i * 7) % 9) + ' l7 -3 l3 6 l-7 3Z" fill="' + ["#D9A23B", "#FF9DC4", "#C98E5A"][i % 3] + '"' + s19("#7A4A2A", 1.6) + "/>"; return s; }
  /* ---------- people with cream: king on the crown, farmer in the moustache, captain on the nose, everybody else on the cheek ---------- */
  var CR50 = { king: [6, -132, 1.1], farmer: [5, -76, 0.8], captain: [0, -91, 0.72], queen: [15, -75, 0.6], wizard: [10, -62, 1], Mo: [0, -60, 1] };
  function blo50(x, y, s) { return gAt(x, y, s, '<path d="M-13 5 Q-17 -5 -6 -7 Q-1 -17 6 -8 Q16 -7 13 4 Q8 10 0 7 Q-8 11 -13 5Z" fill="#fff"' + s19("#C99AB0", 2.6) + "/>"); }
  function cre50(w, o) { var c = CR50[w] || [14, -75, 0.6]; return per48(w, o) + blo50(c[0], c[1], c[2]); }
  // a white sheet with two feet: somebody is under it (nobody can see who); about 125 high. o.walk, o.b (colour of the boots)
  function sht50(o) { o = o || {}; return [-14, 14].map(function (x, i) { return '<g class="' + (o.walk ? "stp50" + (i ? " b" : "") : "") + '"><path d="M' + x + ' -26 V-6"' + s19("#1E2A4A", 13) + '/><ellipse cx="' + (x + 4) + '" cy="-5" rx="13" ry="7" fill="' + (o.b || "#7A4A2A") + '"' + s19("#1E2A4A", 3.4) + "/></g>"; }).join("") + '<path d="M-44 -23 Q-40 -122 0 -124 Q40 -122 44 -23 q-11 9 -22 0 q-11 9 -22 0 q-11 9 -22 0 q-11 9 -22 0Z" fill="#fff"' + s19("#5B6B86", 5) + '/><path d="M-20 -86 Q-26 -56 -22 -30 M14 -92 Q24 -60 20 -32"' + s19("#C9D3E2", 4) + ' fill="none"/>'; }
  // a round bump under a rug (a thing, no feet); w = width of the rug, x = the place of the bump
  function rug50(w, x) { return '<path d="M' + -w / 2 + " 0 H" + (x - 46) + " Q" + (x - 34) + " -44 " + x + " -46 Q" + (x + 34) + " -44 " + (x + 46) + " 0 H" + w / 2 + ' V14 H' + -w / 2 + 'Z" fill="#C7302B"' + s19("#5E0F0C", 5) + '/><path d="M' + (-w / 2 + 14) + " 7 H" + (w / 2 - 14) + '"' + s19("#FFD84D", 4) + '/><path d="M' + -w / 2 + " 2 h-9 M" + -w / 2 + " 11 h-9 M" + w / 2 + " 2 h9 M" + w / 2 + ' 11 h9"' + s19("#FFD84D", 4) + "/>"; }
  // things: a small set that can float, fall, fly into a bowl; the middle at (0, 0), about 50 high
  function thg50(k) {
    if (k === "apple") return '<path d="M0 -14 Q-26 -26 -24 4 Q-20 26 0 20 Q20 26 24 4 Q26 -26 0 -14Z" fill="#E0332B"' + s19("#7A0F0A", 4) + '/><path d="M0 -14 Q0 -26 8 -30"' + s19("#5A3410", 4) + ' fill="none"/>';
    if (k === "book") return R30(-24, -28, 48, 56, 5, "#2F6FD6", "#1B2A6B", 5) + '<path d="M-14 -28 V28"' + s19("#1B2A6B", 4) + '/><path d="M-4 -12 H14 M-4 -2 H14"' + s19("#fff", 4) + "/>";
    if (k === "shoe") return gAt(0, 16, 0.9, sho49(["#2FA36B", "#14402A"]));
    if (k === "ball") return gAt(0, 24, 0.8, bal47());
    if (k === "cup") return '<path d="M-20 -20 H18 L14 22 H-16Z" fill="#FFD84D"' + s19("#8A5A08", 5) + '/><path d="M18 -12 Q36 -10 32 4 Q28 14 16 12" fill="none"' + s19("#8A5A08", 6) + "/>";
    if (k === "lamp") return gAt(0, 34, 0.86, lmp50());
    if (k === "egg") return '<path d="M0 -26 Q22 -12 20 8 Q18 26 0 26 Q-18 26 -20 8 Q-22 -12 0 -26Z" fill="#FFF3E0"' + s19("#A8784A", 4) + "/>";
    if (k === "milk") return '<path d="M-17 -12 L-9 -30 H9 L17 -12 V28 H-17Z" fill="#fff"' + s19("#2F6FD6", 5) + '/><path d="M-17 -10 H17"' + s19("#2F6FD6", 4) + "/>" + tt9("MILK", 0, 13, 13, "#2F6FD6", 800);
    if (k === "flour") return '<path d="M-24 -20 Q0 -34 24 -20 L20 -12 Q30 10 24 28 H-24 Q-30 10 -20 -12Z" fill="#F3E3C4"' + s19("#7A5A2E", 5) + '/><path d="M-20 -13 H20"' + s19("#7A5A2E", 4) + "/>" + tt9("FLOUR", 0, 12, 13, "#7A5A2E", 800);
    if (k === "sugar") return R30(-22, -20, 44, 48, 5, "#FF9DC4", "#8E1F5B", 5) + tt9("SUGAR", 0, 10, 12, "#fff", 800) + '<path d="M-22 -20 L-10 -30 H14 L22 -20" fill="#FFD3E4"' + s19("#8E1F5B", 4) + "/>";
    if (k === "boot") return '<path d="M-14 -28 H10 V8 Q28 8 28 24 H-16Z" fill="#7A4A2A"' + s19("#3A2010", 5) + '/><path d="M-14 -18 H10"' + s19("#C98E5A", 5) + "/>";
    return "";
  }
  function lmp50() { return '<path d="M-14 0 H14 M0 0 V-26"' + s19("#5A3410", 7) + '/><path d="M-26 -26 L-15 -60 H15 L26 -26Z" fill="#7FD0F0"' + s19("#1D4F8F", 5) + "/>"; }
  // a little wind-up bird, looks right, about 80 wide, the middle at (0, 0)
  function brd50() { return '<path d="M-40 -8 V-26 M-48 -26 H-32"' + s19("#5B6B86", 6) + '/><path d="M-30 2 Q-52 10 -56 -6 Q-40 -8 -28 -8Z" fill="#E0332B"' + s19("#7A0F0A", 4) + '/><ellipse rx="33" ry="25" fill="#4FC3D9"' + s19("#0D5A6B", 5) + '/><path d="M-14 -4 Q0 22 16 0 Q2 -8 -14 -4Z" fill="#FFD84D"' + s19("#8A5A08", 3) + '/><circle cx="18" cy="-10" r="6.500" fill="#fff"/><circle cx="20" cy="-10" r="3.600" fill="#1E2A4A"/><path d="M31 -8 L47 -1 L30 7Z" fill="#FF9D3A"' + s19("#8A4B0C", 3) + '/><path d="M-6 24 V34 M8 24 V34"' + s19("#5B6B86", 5) + "/>"; }
  // the face of a photo for the wall "Just one little slice!", 96 x 112, the middle at (0, 0); w "" = empty with ?
  function pho50(w, h) { return R30(-48, -56, 96, 112, 7, "#fff", "#5A3410", 5) + (w || h ? '<svg x="-41" y="-49" width="82" height="98" viewBox="-41 -132 82 98" preserveAspectRatio="xMidYMid slice"><rect x="-60" y="-150" width="120" height="130" fill="#BDE6FF"/>' + (h || cre50(w)) + "</svg>" : tt9("?", 0, 18, 54, "#A9B4C9", 800)) + '<circle cy="-54" r="7" fill="#D92B1C"' + s19("#6B0F0A", 3) + "/>"; }
  /* ---------- sounds ---------- */
  SFX.eat50 = function () { [0, 0.13, 0.26].forEach(function (t, i) { bz(240 + i * 30, t, 0.05, "square", 0.12); bz(130, t + 0.03, 0.05, "triangle", 0.2); }); };
  SFX.rat50 = function () { for (var i = 0; i < 12; i++) bz(i % 2 ? 1500 : 1150, i * 0.06, 0.03, "square", 0.06); };
  SFX.bump50 = function () { [0, 0.09, 0.2].forEach(function (t, i) { bz(110 - i * 12, t, 0.16, "triangle", 0.34); }); };
  SFX.spl50 = function () { bz(420, 0, 0.05, "sine", 0.2); bz(210, 0.05, 0.12, "sine", 0.25); bz(150, 0.12, 0.1, "triangle", 0.2); };
