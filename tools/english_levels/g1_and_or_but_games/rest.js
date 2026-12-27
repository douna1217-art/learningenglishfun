  /* ===================== Who Sits at Table 7? and, or, but: the shared art (Grade 1, level 17) ===================== */
  var PR61 = { and: ["#3E8E2E", "#E6F7DA", "#1F5A18"], or: ["#1E6FD9", "#E1EEFF", "#0F3F8A"], but: ["#C2308A", "#FFE3F3", "#7A1252"] };
  function prp61(w) { return PR61[w.toLowerCase().replace(/[^a-z]/g, "")]; }
  function L61(w) { return '<b class="ar57" style="color:' + prp61(w)[0] + '">' + w + "</b>"; }
  // words on a card, the conjunction in its colour; o.hide: a yellow box instead of it; o.fs
  function crd61(t, o) {
    o = o || {}; var fs = o.fs || 36, g = fs * 0.45, P = t.split(" ").map(function (w) { var a = !o.plain && prp61(w), h = o.hide && a; return { t: w, a: a, h: h, w: h ? fs * 2.1 : wd20(w, fs) }; }), T = P.reduce(function (s, p) { return s + p.w + g; }, -g), W = T + fs * 0.9, H = fs * 1.6, x = -T / 2, s = "";
    P.forEach(function (p) { if (p.h) s += R30(x, -fs * 0.58, p.w, fs * 1.16, 8, "#FFF3B0", "#E08A00", 4); else { if (p.a) s += R30(x - fs * 0.16, -fs * 0.6, p.w + fs * 0.32, fs * 1.2, 8, p.a[1], p.a[0], 3); s += '<text x="' + x + '" y="' + fs * 0.35 + '" ' + F54(fs) + ' fill="' + (p.a ? p.a[2] : K19) + '">' + p.t + "</text>"; } x += p.w + g; });
    return R30(-W / 2, -H / 2, W, H, 13, "#fff", "#5B6B86", 5) + s;
  }
  function plt61(w, o) { o = o || {}; var c = o.plain ? ["#5B6B86", "#fff", K19] : prp61(w) || ["#5B6B86", "#fff", K19], fs = o.fs || 40, W = o.w || wd20(w, fs) + 36, H = o.h || fs * 1.6; return R30(-W / 2, -H / 2, W, H, 14, c[1], c[0], 6) + tt9(w, 0, fs * 0.33, fs, c[2], 800); }
  /* ---------- the sign of each word, about 90 wide: two rings joined, two doors, a jack-in-the-box ---------- */
  function sgn61(w) {
    if (w === "and") return '<circle cx="-17" r="22" fill="none"' + s19("#1F5A18", 15) + '/><circle cx="17" r="22" fill="none"' + s19("#1F5A18", 15) + '/><circle cx="-17" r="22" fill="none"' + s19("#7CC95F", 8) + '/><circle cx="17" r="22" fill="none"' + s19("#B7E89C", 8) + '/><path d="M-17 -22 A22 22 0 0 1 5 0" fill="none"' + s19("#7CC95F", 8) + "/>";
    if (w === "or") return dor61(1, "#6FB8F0", "", 0.42, -26, 34) + dor61(0, "#6FB8F0", "", 0.42, 26, 34);
    return gAt(0, 34, 0.62, jbx61(1));
  }
  // a door 100 wide, 160 high, its foot in the middle at (x, y); open: 1 | 0; what stands inside
  function dor61(open, c, inside, k, x, y) {
    c = c || "#6FB8F0"; return gAt(x || 0, y || 0, k || 1, R30(-58, -168, 116, 168, 6, "#8A5628", "#3A2010", 6) + (open ? R30(-48, -158, 96, 158, 3, "#FFF3C4", "#3A2010", 4) + (inside || "") + '<path d="M-48 -158 L-84 -146 V12 L-48 0Z" fill="' + c + '"' + s19("#3A2010", 5) + '/><circle cx="-76" cy="-68" r="6" fill="#FFD23F"' + s19("#7A4A08", 3) + "/>" : R30(-48, -158, 96, 158, 3, c, "#3A2010", 5) + R30(-34, -142, 68, 56, 4, "none", "#3A2010", 4) + R30(-34, -72, 68, 56, 4, "none", "#3A2010", 4) + '<circle cx="38" cy="-78" r="7" fill="#FFD23F"' + s19("#7A4A08", 3) + "/>"));
  }
  // the jack-in-the-box; u: 1 out, 0 closed; h: something else on the spring
  function jbx61(u, h) {
    return (u ? '<path d="M0 -50 q-20 -6 0 -13 q20 -6 0 -13 q-20 -6 0 -13" fill="none"' + s19("#33425E", 7) + "/>" + gAt(0, -92, 1, h || '<circle cy="-16" r="21" fill="#FFD9B8"' + s19("#7A1252", 4) + '/><path d="M-22 -26 L0 -66 L22 -26Z" fill="#FFD23F"' + s19("#7A1252", 4) + '/><circle cy="-67" r="6" fill="#E5324E"' + s19("#7A1252", 3) + '/><circle cx="-8" cy="-18" r="3.500" fill="#1E2A4A"/><circle cx="8" cy="-18" r="3.500" fill="#1E2A4A"/><path d="M-9 -8 Q0 4 9 -8Z" fill="#8E2415"' + s19("#7A1252", 2) + '/><circle cy="-13" r="4" fill="#E5324E"/>') : "") +
      R30(-36, -52, 72, 52, 5, "#E77FC0", "#7A1252", 5) + '<path d="M0 -44 L6 -32 L19 -31 L9 -22 L13 -9 L0 -16 L-13 -9 L-9 -22 L-19 -31 L-6 -32Z" fill="#FFD23F"' + s19("#7A1252", 3) + "/>" + (u ? '<path d="M36 -52 L66 -82" fill="none"' + s19("#7A1252", 9) + "/>" : R30(-42, -62, 84, 13, 4, "#C2308A", "#7A1252", 4));
  }
  /* ---------- the restaurant: the floor starts at y = 256; o.night dark, o.plain no lamps, o.st [c1, c2] stripes, o.bad 1: the stripes at (o.bx) do not fit ---------- */
  function rst61(o) {
    o = o || {}; var n = o.night, S = o.st || (n ? ["#23305F", "#2B3A70"] : ["#F7C873", "#FBDD9C"]), i, s = R30(0, 0, 600, 330, 0, S[1]);
    for (i = 0; i < 10; i++) s += '<path d="M' + (i * 60) + " 0 h30 V256 h-30Z" + '" fill="' + S[0] + '"/>';
    if (!o.nowin) s += gAt(88, 104, 1, R30(-46, -58, 92, 116, 46, "#141C44", n ? "#141A36" : "#8A4B0C", 7) + '<circle cx="12" cy="-22" r="13" fill="#FFF3B0"/><circle cx="-20" cy="6" r="2.500" fill="#FFF3B0"/><circle cx="22" cy="28" r="2.500" fill="#FFF3B0"/><path d="M0 -56 V56 M-44 4 H44"' + s19(n ? "#141A36" : "#8A4B0C", 5) + "/>");
    s += '<path d="M0 256 H600 V330 H0Z" fill="' + (n ? "#1B2148" : "#B5573A") + '"/>';
    for (i = 0; i < 9; i++) s += '<path d="M' + (i * 75 + 6) + " 330 L" + (i * 66 + 36) + ' 256 h33 L' + (i * 75 + 44) + ' 330Z" fill="' + (n ? "#232B5A" : "#C96B4A") + '"/>';
    s += '<path d="M0 256 H600"' + s19(n ? "#0E1230" : "#6B2A14", 7) + "/>";
    if (!o.plain) s += [220, 440].map(function (x) { return '<path d="M' + x + ' 0 V26"' + s19("#5A3410", 5) + '/><path d="M' + (x - 26) + " 50 Q" + (x - 22) + " 24 " + x + " 24 Q" + (x + 22) + " 24 " + (x + 26) + ' 50Z" fill="' + (n ? "#39446E" : "#E5533D") + '"' + s19(n ? "#0E1230" : "#7A1D10", 4) + '/><ellipse cx="' + x + '" cy="51" rx="13" ry="7" fill="' + (n ? "#5B6B9A" : "#FFF3B0") + '"/>'; }).join("");
    return s + (o.h || "");
  }
  /* ---------- table 7: its foot in the middle at (0, 0), the top at y = -76, 170 wide; h: what stands on it (drawn from y = -78); o.n the number, o.nochair ---------- */
  function chr61(c) { return '<path d="M-26 -52 V0 M26 -52 V0"' + s19("#5A3410", 9) + "/>" + R30(-30, -138, 60, 84, 12, c || "#C98A45", "#5A3410", 6) + R30(-34, -62, 68, 14, 5, c || "#C98A45", "#5A3410", 5); }
  function tab61(h, o) { o = o || {}; return (o.nochair ? "" : gAt(0, -8, 1, chr61())) + (o.who || "") + '<path d="M0 -70 V-6 M-32 0 Q0 -14 32 0"' + s19("#5A3410", 13) + ' fill="none"/><path d="M-88 -76 H88 L78 -34 q-13 12 -26 0 q-13 12 -26 0 q-13 12 -26 0 q-13 12 -26 0 q-13 12 -26 0 q-13 12 -26 0Z" fill="#fff"' + s19("#8E2415", 4) + '/><path d="M-84 -62 H84 M-80 -48 H80"' + s19("#F2A0A0", 4) + '/><ellipse cy="-76" rx="90" ry="11" fill="#fff"' + s19("#8E2415", 5) + "/>" + (o.n === 0 ? "" : gAt(62, -80, 1, '<path d="M-15 0 L-11 -34 H11 L15 0Z" fill="#FFD23F"' + s19("#7A4A08", 4) + "/>" + tt9(o.n || "7", 0, -8, 25, K19, 800))) + (h || ""); }
  /* ---------- food on a plate or in a bowl, the bottom at (0, 0), about 60 wide ---------- */
  function fd61(k, bare) {
    var pl = bare ? "" : '<ellipse cy="-3" rx="37" ry="8" fill="#fff"' + s19("#5B6B86", 4) + "/>", bw = function (c, t) { return '<path d="M-33 -28 Q-30 0 -12 0 H12 Q30 0 33 -28Z" fill="#6FB8F0"' + s19("#1E4F8A", 4) + '/><ellipse cy="-28" rx="33" ry="10" fill="' + c + '"' + s19("#1E4F8A", 4) + "/>" + (t || ""); };
    function gl(c, d) { return '<path d="M-19 -58 H19 L14 0 H-14Z" fill="#fff"' + s19("#5B6B86", 4) + '/><path d="M-16 -44 H16 L12 -4 H-12Z" fill="' + c + '"/>' + (d || ""); }
    if (k === "soup") return bw("#F08A2C", '<circle cx="-12" cy="-29" r="4" fill="#5DB85A"/><circle cx="8" cy="-26" r="4" fill="#5DB85A"/><circle cx="18" cy="-30" r="3.500" fill="#FFE98A"/><path d="M-10 -44 q-7 -8 0 -15 q7 -8 0 -15 M12 -44 q-7 -8 0 -15 q7 -8 0 -15" fill="none"' + s19("#fff", 5) + "/>");
    if (k === "noodles") return bw("#FFE07A", '<path d="M-24 -30 q6 -14 12 0 t12 0 t12 0 t12 0 M-18 -24 q6 -10 12 0 t12 0 t12 0" fill="none"' + s19("#C98A1E", 4) + "/>");
    if (k === "peas") return bw("#7CC95F", [[-18, -30], [-6, -33], [7, -33], [19, -30], [-11, -25], [2, -24], [14, -24]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6.500" fill="#7CC95F"' + s19("#2E6B1F", 2.6) + "/>"; }).join(""));
    if (k === "cheese") return pl + '<path d="M-28 -8 L26 -8 V-30 L-28 -20Z" fill="#FFD23F"' + s19("#A8620A", 4) + '/><path d="M-28 -20 L4 -42 L26 -30Z" fill="#FFE98A"' + s19("#A8620A", 4) + '/><circle cx="-8" cy="-15" r="4" fill="#E0A020"/><circle cx="12" cy="-20" r="5" fill="#E0A020"/>';
    if (k === "bread") return pl + '<path d="M-30 -8 V-28 Q-32 -46 0 -46 Q32 -46 30 -28 V-8Z" fill="#E0A35E"' + s19("#7A4A12", 4) + '/><path d="M-14 -40 l-5 12 M2 -42 l-5 12 M18 -39 l-5 12"' + s19("#FFE0B0", 5) + "/>";
    if (k === "cookies") return pl + [[-14, -14], [14, -14], [0, -30]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="#D9994A"' + s19("#6B3A0C", 3.4) + '/><circle cx="' + (p[0] - 5) + '" cy="' + (p[1] - 4) + '" r="2.800" fill="#5A2E0A"/><circle cx="' + (p[0] + 5) + '" cy="' + (p[1] + 1) + '" r="2.800" fill="#5A2E0A"/><circle cx="' + (p[0] - 2) + '" cy="' + (p[1] + 6) + '" r="2.600" fill="#5A2E0A"/>'; }).join("");
    if (k === "milk") return gl("#FDFDFD", '<path d="M-16 -44 H16"' + s19("#C9D7E8", 3) + "/>" + R30(-11, -34, 22, 16, 4, "#6FB8F0", "#1E4F8A", 2.6) + tt9("milk", 0, -22, 10, "#fff", 800));
    if (k === "juice") return gl("#FF9A2E", '<path d="M6 -50 L16 -78 H26"' + s19("#E5324E", 5) + ' fill="none"/><circle cx="-13" cy="-58" r="11" fill="#FFB84D"' + s19("#B85A00", 3) + "/>");
    if (k === "cake") return pl + gAt(0, -8, 1.12, '<path d="M-26 0 V-26 H26 V0Z" fill="#FFD9A0"' + s19("#8A4B0C") + '/><path d="M-26 -26 H26 V-12 q-6 8 -13 0 q-7 8 -13 0 q-7 8 -13 0 q-7 8 -13 0Z" fill="#FF9DBB"' + s19("#A81F52") + '/><circle cy="-32" r="7" fill="#E5533D"' + s19("#8E2415", 2.4) + "/>");
    if (k === "pepper") return '<path d="M-14 0 L-11 -40 H11 L14 0Z" fill="#fff"' + s19("#33425E", 4) + '/><path d="M-13 -40 Q-13 -58 0 -58 Q13 -58 13 -40Z" fill="#8C96C0"' + s19("#33425E", 4) + '/><circle cx="-4" cy="-50" r="1.800" fill="#1E2A4A"/><circle cx="4" cy="-50" r="1.800" fill="#1E2A4A"/>' + tt9("P", 0, -12, 22, "#33425E", 800);
    if (k === "empty") return pl + '<ellipse cy="-4" rx="22" ry="4" fill="#E4ECF7"/>';
    return "";
  }
  function spo61(r) { return '<g transform="rotate(' + (r || 0) + ')"><path d="M0 0 V-34"' + s19("#5B6B86", 9) + '/><path d="M0 0 V-34"' + s19("#D9E1EE", 4) + '/><ellipse cy="-46" rx="10" ry="14" fill="#D9E1EE"' + s19("#5B6B86", 3.4) + "/></g>"; }
  function bel61(k) { return gAt(0, 0, k || 1, '<path d="M-30 -6 Q-30 -36 0 -36 Q30 -36 30 -6Z" fill="#FFD23F"' + s19("#7A4A08", 4) + "/>" + R30(-36, -8, 72, 9, 4, "#C98A1E", "#7A4A08", 3.4) + '<circle cy="-40" r="6" fill="#FFF3B0"' + s19("#7A4A08", 3) + "/>"); }
  // a slip of paper with an order (words or pictures), about w wide
  function slp61(h, w, t) { return '<g transform="rotate(-3)">' + '<path d="M' + -w / 2 + " -" + t / 2 + " H" + w / 2 + " V" + t / 2 + " l-8 -7 l-8 7 l-8 -7 l-8 7".concat("") + " H" + -w / 2 + 'Z" fill="#FFFDF2"' + s19("#5B6B86", 4) + "/>" + h + "</g>"; }
  /* ---------- the monsters: the feet at (0, 0), about 110 high; o.mouth "" | "open" | "o", o.arm "up", o.fat 1 ... 1.4, o.sad ---------- */
  var MO61 = { red: ["#F0705A", "#8E2415", "#FFC9BC"], blue: ["#6FA8F0", "#1E3F8A", "#D3E5FF"], green: ["#7CC95F", "#2E6B1F", "#DDF5CF"], purple: ["#A97AE0", "#4A2388", "#E8D9FF"], orange: ["#FFB347", "#8A4B0C", "#FFE7C2"], pink: ["#FF9DC4", "#A81F62", "#FFE0EE"] };
  function mon61(k, o) {
    o = o || {}; var C = MO61[k], c = C[0], d = C[1], b = C[2], st = s19(d, 5), f = o.fat || 1, m = o.mouth || "", W = 44 * f, s = "", i;
    function eye(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff"' + s19(d, 3.4) + '/><circle cx="' + (x + (o.look || 0)) + '" cy="' + (y + 1) + '" r="' + r * 0.48 + '" fill="#1E2A4A"/><circle cx="' + (x + (o.look || 0) + r * 0.16) + '" cy="' + (y - r * 0.2) + '" r="' + r * 0.16 + '" fill="#fff"/>'; }
    function arm(x, q) { return '<path d="M' + x * W * 0.9 + " -52 Q" + x * (W + 20) + " " + (q ? -70 : -44) + " " + x * (W + 16) + " " + (q ? -96 : -22) + '"' + s19(d, 19) + ' fill="none"/><path d="M' + x * W * 0.9 + " -52 Q" + x * (W + 20) + " " + (q ? -70 : -44) + " " + x * (W + 16) + " " + (q ? -96 : -22) + '"' + s19(c, 10) + ' fill="none"/>'; }
    if (k === "blue") s += '<path d="M-26 -98 Q-44 -112 -38 -134 Q-22 -124 -12 -104Z M26 -98 Q44 -112 38 -134 Q22 -124 12 -104Z" fill="#FFF3C4"' + st + "/>";
    if (k === "green") s += '<path d="M-22 -94 Q-66 -126 -74 -96 Q-60 -78 -32 -80Z M22 -94 Q66 -126 74 -96 Q60 -78 32 -80Z" fill="' + c + '"' + st + "/>";
    if (k === "pink") s += '<path d="M0 -104 V-126"' + s19(d, 6) + '/><circle cy="-132" r="9" fill="#FFD23F"' + s19(d, 4) + "/>";
    s += arm(-1, o.arm === "up") + arm(1, o.arm === "up") + '<path d="M-20 -6 V0 M20 -6 V0"' + s19(d, 20) + '/><path d="M-20 -6 V0 M20 -6 V0"' + s19(c, 11) + "/>";
    if (k === "orange" || k === "red") { var p = "", n = 18, a, R, X, Y; for (i = 0; i < n * 2; i++) { a = i / n * Math.PI; R = i % 2 ? 1 : 1.14; X = (Math.sin(a) * W * R).toFixed(1); Y = (-54 - Math.cos(a) * 50 * R).toFixed(1); p += (i ? " L" : "M") + X + " " + Y; } s += '<path d="' + p + 'Z" fill="' + c + '"' + st + "/>"; }
    else s += '<path d="M' + -W + " -40 Q" + -W + " -106 0 -106 Q" + W + " -106 " + W + " -40 Q" + W + " -4 0 -4 Q" + -W + " -4 " + -W + ' -40Z" fill="' + c + '"' + st + "/>";
    s += '<ellipse cy="-26" rx="' + 25 * f + '" ry="19" fill="' + b + '"/>';
    s += k === "red" ? eye(0, -80, 17) : k === "blue" ? eye(-20, -80, 9) + eye(0, -86, 11) + eye(20, -80, 9) : k === "purple" ? eye(-13, -84, 13) + eye(15, -80, 9) : eye(-14, -82, 11) + eye(14, -82, 11);
    if (m === "open") s += '<path d="M-24 -62 Q0 -72 24 -62 Q26 -28 0 -26 Q-26 -28 -24 -62Z" fill="#6B1420"' + s19(d, 4) + '/><path d="M-12 -34 Q0 -46 12 -34 Q8 -28 0 -28 Q-8 -28 -12 -34Z" fill="#FF7A8A"/><path d="M-17 -64 l5 9 l5 -10 M8 -65 l5 10 l5 -9" fill="#fff"' + s19(d, 2) + "/>";
    else if (m === "o") s += '<ellipse cy="-54" rx="8" ry="10" fill="#6B1420"' + s19(d, 3.4) + "/>";
    else if (o.sad) s += '<path d="M-14 -48 Q0 -60 14 -48" fill="none"' + s19(d, 5) + "/>";
    else s += '<path d="M-18 -58 Q0 -40 18 -58" fill="#6B1420"' + s19(d, 4) + '/><path d="M-10 -53 l4 7 l4 -5" fill="#fff"' + s19(d, 1.6) + "/>";
    return s;
  }
  /* ---------- the cook with two heads: a the left head (moustache), b the right head (red hair); faces "" | "o" | "mad" | "happy"; o.L, o.R [x, y] the hands ---------- */
  function hed61(x, f, w) {
    return gAt(x, -112, 1, (w ? '<circle cx="-19" cy="4" r="9" fill="#D9582A"' + s19(K19, 3) + '/><circle cx="19" cy="4" r="9" fill="#D9582A"' + s19(K19, 3) + "/>" : "") + '<circle r="21" fill="' + (w ? "#FFDCC0" : "#F6C9A0") + '"' + s19(K19, 3.6) + "/>" + '<path d="M-19 -14 H19 V-26 Q32 -28 28 -42 Q22 -54 10 -48 Q0 -60 -10 -48 Q-22 -54 -28 -42 Q-32 -28 -19 -26Z" fill="#fff"' + s19("#5B6B86", 3.6) + '/><path d="M-19 -20 H19"' + s19("#C9D7E8", 4) + "/>" +
      (f === "happy" ? '<path d="M-12 -2 q4 -6 8 0 M4 -2 q4 -6 8 0" fill="none"' + s19(K19, 3.4) + "/>" : '<circle cx="-8" cy="-2" r="3" fill="#1E2A4A"/><circle cx="8" cy="-2" r="3" fill="#1E2A4A"/>') + (f === "mad" ? '<path d="M-14 -11 L-4 -7 M14 -11 L4 -7"' + s19(K19, 3.4) + "/>" : "") +
      (f === "o" || f === "mad" ? '<ellipse cy="11" rx="7" ry="6" fill="#8E2415"' + s19(K19, 2.6) + "/>" : '<path d="M-8 9 Q0 16 8 9" fill="none"' + s19(K19, 3) + "/>") + '<circle cy="4" r="4" fill="#F09A7A"/>' + (w ? "" : '<path d="M0 7 Q-8 2 -17 9 Q-8 13 0 8 Q8 13 17 9 Q8 2 0 7Z" fill="#5A3410"' + s19(K19, 2) + "/>"));
  }
  function cok61(o) {
    o = o || {}; function am(x, h) { h = h || [x * 54, -34]; return '<path d="M' + x * 34 + " -76 L" + h[0] + " " + h[1] + '"' + s19(K19, 17) + '/><path d="M' + x * 34 + " -76 L" + h[0] + " " + h[1] + '"' + s19("#fff", 11) + '/><circle cx="' + h[0] + '" cy="' + h[1] + '" r="8" fill="#F6C9A0"' + s19(K19, 3) + "/>"; }
    return '<path d="M-15 -20 V-2 M15 -20 V-2"' + s19("#33425E", 15) + '/><path d="M-25 0 H-7 M7 0 H25"' + s19(K19, 9) + "/>" + am(-1, o.L) + am(1, o.R) + '<path d="M-38 -84 Q0 -96 38 -84 L36 -18 H-36Z" fill="#fff"' + s19("#5B6B86", 5) + '/><path d="M0 -84 V-20"' + s19("#C9D7E8", 4) + '/><circle cx="-11" cy="-66" r="3" fill="#5B6B86"/><circle cx="11" cy="-66" r="3" fill="#5B6B86"/><circle cx="-11" cy="-48" r="3" fill="#5B6B86"/><circle cx="11" cy="-48" r="3" fill="#5B6B86"/><path d="M-30 -88 L-16 -76 L-4 -88Z" fill="#E5324E"' + s19("#8E1230", 3) + '/><path d="M4 -88 L16 -76 L30 -88Z" fill="#1E9E8E"' + s19("#0B5F5C", 3) + "/>" + hed61(-29, o.a, 0) + hed61(29, o.b, 1);
  }
  /* ---------- the chameleon, from the side, looks to the left, on the floor at (0, 0), about 210 wide and 120 high.
     o.c [c1, c2]: its colours in stripes; o.pink all pink; o.mouth "o"; o.tg [x, y] the end of the tongue; o.hat; o.shy (the look goes down); o.ghost 1: only the two eyes ---------- */
  function cha61(o) {
    o = o || {}; var C = o.pink ? ["#FF9DC4", "#FFB9D6"] : o.c || ["#6CC24A", "#A6DE7E"], K = o.pink ? "#A81F62" : o.k || "#1F5A18", id = "ch" + C[0].slice(1) + C[1].slice(1), st = s19(K, 5), E = o.eye || [-3, 2, 4, 0];
    function eye(x, y, dx, dy) { return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + (o.ghost ? "#fff" : C[1]) + '"' + s19(K, 4) + '/><circle cx="' + (x + dx) + '" cy="' + (y + dy) + '" r="8.500" fill="#fff"' + s19(K, 2.4) + '/><circle cx="' + (x + dx * 1.3) + '" cy="' + (y + dy * 1.3) + '" r="4.500" fill="#1E2A4A"/>'; }
    if (o.ghost) return eye(-74, -92, E[0], E[1]) + eye(-46, -96, E[2], E[3]);
    var B = "M-104 -66 Q-104 -98 -66 -104 Q-48 -128 -28 -104 Q18 -124 58 -84 Q74 -66 66 -44 Q52 -26 0 -28 Q-40 -26 -58 -44 Q-98 -44 -104 -66Z";
    return "<defs>" + '<pattern id="' + id + '" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill="' + C[1] + '"/><rect width="17" height="34" fill="' + C[0] + '"/></pattern></defs>' +
      '<path d="M58 -62 Q112 -76 114 -36 Q112 -4 82 -8 Q62 -14 70 -34 Q80 -46 92 -34" fill="none"' + s19(K, 21) + '/><path d="M58 -62 Q112 -76 114 -36 Q112 -4 82 -8 Q62 -14 70 -34 Q80 -46 92 -34" fill="none"' + s19(C[0], 12) + "/>" +
      [[-36, -36, -50, -14, -40, 0], [38, -38, 54, -16, 40, 0]].map(function (l) { var q = "M" + l[0] + " " + l[1] + " L" + l[2] + " " + l[3] + " L" + l[4] + " " + l[5] + " h-14 M" + l[4] + " " + l[5] + " h12"; return '<path d="' + q + '" fill="none"' + s19(K, 15) + '/><path d="' + q + '" fill="none"' + s19(C[1], 7) + "/>"; }).join("") +
      '<path d="' + B + '" fill="url(#' + id + ')"' + st + "/>" + (o.tg ? '<path d="M-100 -60 L' + o.tg[0] + " " + o.tg[1] + '"' + s19("#A81F52", 12) + '/><path d="M-100 -60 L' + o.tg[0] + " " + o.tg[1] + '"' + s19("#FF7A9C", 6) + '/><circle cx="' + o.tg[0] + '" cy="' + o.tg[1] + '" r="9" fill="#FF7A9C"' + s19("#A81F52", 4) + "/>" : "") +
      (o.mouth === "o" ? '<ellipse cx="-90" cy="-60" rx="11" ry="9" fill="#6B1420"' + s19(K, 3.4) + "/>" : o.shy ? '<path d="M-98 -56 Q-86 -62 -76 -55" fill="none"' + s19(K, 4.4) + "/>" : '<path d="M-101 -62 Q-86 -48 -62 -58" fill="none"' + s19(K, 4.4) + "/>") +
      (o.shy || o.pink ? '<ellipse cx="-62" cy="-68" rx="9" ry="5" fill="#FF6A9A"/>' : "") + eye(-70, -86, o.shy ? 0 : E[0], o.shy ? 5 : E[1]) + (o.hat ? '<path d="M-52 -106 L-30 -150 L-12 -106Z" fill="#FFD23F"' + s19("#8A4B0C", 4) + '/><circle cx="-30" cy="-152" r="7" fill="#E5324E"' + s19("#8E1230", 3) + "/>" : "");
  }
  /* ---------- small friends for "but" ---------- */
  function pno61() { return '<path d="M-70 0 V-26 M70 0 V-26 M0 0 V-26"' + s19("#1E2A4A", 11) + '/><path d="M-92 -34 V-92 Q-92 -108 -70 -108 H20 Q46 -108 50 -84 Q56 -62 92 -60 V-34Z" fill="#33425E"' + s19("#101A3A", 5) + "/>" + R30(-96, -40, 192, 20, 4, "#fff", "#101A3A", 5) + '<path d="M-78 -38 V-28 M-60 -38 V-28 M-42 -38 V-28 M-24 -38 V-28 M-6 -38 V-28 M12 -38 V-28 M30 -38 V-28 M48 -38 V-28 M66 -38 V-28 M82 -38 V-28"' + s19("#101A3A", 6) + "/>"; }
  // the dragon, sits, looks to the front, about 190 high; o.shy hides behind its hands, o.fire
  function dra61(o) {
    o = o || {}; var c = "#4FB6A8", d = "#0B5F5C", st = s19(d, 5), sh = o.shy;
    return '<path d="M34 -22 Q104 -8 108 -50 Q110 -66 98 -70" fill="none"' + s19(d, 25) + '/><path d="M34 -22 Q104 -8 108 -50 Q110 -66 98 -70" fill="none"' + s19(c, 15) + '/><path d="M84 -74 L98 -98 L112 -72Z" fill="#FFD23F"' + s19(d, 4) + '/><path d="M-44 -98 Q-104 -154 -112 -88 Q-96 -98 -88 -80 Q-76 -92 -66 -74 Q-56 -84 -46 -72Z M44 -98 Q104 -154 112 -88 Q96 -98 88 -80 Q76 -92 66 -74 Q56 -84 46 -72Z" fill="#FFB347"' + s19("#8A4B0C", 4) + '/><path d="M-54 -30 Q-58 -106 0 -106 Q58 -106 54 -30 Q50 0 0 0 Q-50 0 -54 -30Z" fill="' + c + '"' + st + '/><ellipse cy="-42" rx="32" ry="36" fill="#D9F5E4"/><path d="M-26 -58 H26 M-31 -40 H31 M-28 -22 H28"' + s19("#8FD0C0", 4) + '/><path d="M-40 0 H-14 M14 0 H40"' + s19(d, 19) + '/><path d="M-40 0 H-14 M14 0 H40"' + s19(c, 9) + "/>" +
      '<path d="M-30 -166 L-40 -196 L-14 -176Z M30 -166 L40 -196 L14 -176Z" fill="#FFF3C4"' + s19(d, 4) + '/><path d="M-46 -140 Q-46 -180 0 -180 Q46 -180 46 -140 Q50 -100 0 -98 Q-50 -100 -46 -140Z" fill="' + c + '"' + st + '/><ellipse cy="-118" rx="30" ry="16" fill="#8FD8CC"/><circle cx="-10" cy="-122" r="3.500" fill="' + d + '"/><circle cx="10" cy="-122" r="3.500" fill="' + d + '"/>' + [-19, 19].map(function (x) { return '<circle cx="' + x + '" cy="-150" r="12" fill="#fff"' + s19(d, 3.4) + '/><circle cx="' + (x + (sh ? 3 : 0)) + '" cy="' + (sh ? -144 : -149) + '" r="5.500" fill="#1E2A4A"/>'; }).join("") + (o.mouth === "o" ? '<ellipse cy="-108" rx="10" ry="7" fill="#6B1420"' + s19(d, 3) + "/>" : '<path d="M-12 -109 Q0 -' + (sh ? 112 : 101) + ' 12 -109" fill="none"' + s19(d, 4) + "/>") + (sh ? '<ellipse cx="-34" cy="-128" rx="9" ry="6" fill="#FF8FA8"/><ellipse cx="34" cy="-128" rx="9" ry="6" fill="#FF8FA8"/>' : "") +
      [-1, 1].map(function (x) { var q = sh ? "M" + x * 46 + " -78 Q" + x * 56 + " -96 " + x * 20 + " -104" : "M" + x * 48 + " -76 Q" + x * 66 + " -60 " + x * 54 + " -44"; return '<path d="' + q + '" fill="none"' + s19(d, 21) + '/><path d="' + q + '" fill="none"' + s19(c, 12) + "/>"; }).join("");
  }
  function spd61() { return '<path d="M-8 -12 q-14 -12 -20 2 M-9 -8 q-14 -4 -19 8 M8 -12 q14 -12 20 2 M9 -8 q14 -4 19 8" fill="none"' + s19("#1E2A4A", 3.4) + '/><circle cy="-11" r="12" fill="#5B4A8C"' + s19("#1E2A4A", 3.4) + '/><circle cx="-4" cy="-13" r="3.500" fill="#fff"/><circle cx="4" cy="-13" r="3.500" fill="#fff"/><circle cx="-4" cy="-12.500" r="1.700" fill="#1E2A4A"/><circle cx="4" cy="-12.500" r="1.700" fill="#1E2A4A"/><path d="M-3 -6 q3 3 6 0" fill="none"' + s19("#fff", 2) + "/>"; }
  function chk61(o) { o = o || {}; return '<path d="M-7 -4 V0 M7 -4 V0"' + s19("#E07A00", 5) + '/><circle cy="-22" r="20" fill="#FFE14D"' + s19("#8A6A08", 4) + '/><path d="M-18 -20 Q-30 -26 -28 -12 Q-22 -8 -17 -12Z M18 -20 Q30 -26 28 -12 Q22 -8 17 -12Z" fill="#FFD23F"' + s19("#8A6A08", 3) + '/><circle cx="-7" cy="-27" r="3" fill="#1E2A4A"/><circle cx="7" cy="-27" r="3" fill="#1E2A4A"/>' + (o.loud ? '<path d="M-9 -20 L0 -25 L9 -20 L0 -4Z" fill="#8E2415"' + s19("#B85A00", 3.4) + '/><path class="twk28" d="M30 -34 L46 -46 M34 -24 H54 M30 -14 L46 -4 M-30 -34 L-46 -46 M-34 -24 H-54 M-30 -14 L-46 -4"' + s19("#E5533D", 6) + "/>" : '<path d="M-6 -21 H6 L0 -14Z" fill="#FF9A2E"' + s19("#B85A00", 2.6) + "/>"); }
  /* ---------- sounds: click, a door slams, a tongue zips, a bell, a drum roll, sizzle ---------- */
  function hit61(c, t, type, fq, len, vol) { var n = noise(c, len + 0.05), f = c.createBiquadFilter(), g = c.createGain(); f.type = type; f.frequency.value = fq; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.002, vol, len); n.start(t); }
  SFX.clk61 = function () { bz(1250, 0, 0.04, "square", 0.16); bz(1750, 0.06, 0.05, "square", 0.18); bz(880, 0.12, 0.2, "triangle", 0.2); };
  SFX.slm61 = function () { var c = ac(); if (c) { hit61(c, c.currentTime, "lowpass", 420, 0.22, 0.9); } bz(88, 0, 0.2, "sine", 0.6); };
  SFX.zip61 = function () { for (var i = 0; i < 9; i++) bz(420 + i * 190, i * 0.022, 0.04, "sawtooth", 0.1); for (i = 0; i < 7; i++) bz(1900 - i * 220, 0.3 + i * 0.022, 0.04, "sawtooth", 0.08); bz(200, 0.5, 0.08, "square", 0.14); };
  SFX.bel61 = function () { [2093, 3136, 4186].forEach(function (f, i) { bz(f, 0, 0.7 - i * 0.15, "sine", 0.18 / (i + 1)); }); };
  SFX.rol61 = function (s) { var c = ac(), i, n = Math.round((s || 1.4) / 0.045); if (c) for (i = 0; i < n; i++) hit61(c, c.currentTime + i * 0.045, "bandpass", 260, 0.05, 0.16 + 0.34 * i / n); };
  SFX.siz61 = function () { var c = ac(), i; if (c) for (i = 0; i < 12; i++) hit61(c, c.currentTime + i * 0.07, "highpass", 3800, 0.09, 0.1); };
