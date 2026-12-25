  /* ===================== Who Is the Winner? shared by the lesson and the games (Grade 1, level 2; needs everything up to ia/town.js) =====================
     Sports Day. A dark blur ran over the finish line first and nobody saw who it was. Six children with names; everybody stands with the feet on (0, 0).
     Two colours, always the same: common noun (girl, boy) blue, proper noun (Mia, Ben) pink. The first letter of a name is red. */
  var K40 = { com: ["#2F7FE0", "#174A8F", "#DDEEFF"], pro: ["#E5486A", "#8A1836", "#FFE1E8"], cap: "#D91E3A" };
  // name: girl?, hair, shirt, dark shirt edge, skin
  var KD40 = { Mia: [1, "#241A16", "#8C5BD9", "#4B2A8A", "#F6C9A0"], Kim: [1, "#6B4423", "#FF7A9C", "#A83E62", "#F6C9A0"], Ann: [1, "#D9661F", "#2FA36B", "#14562B", "#FFE0C4"], Ben: [0, "#241A16", "#2F6FD6", "#1D3F8A", "#F6C9A0"], Sam: [0, "#E8B23A", "#F08A24", "#8A4300", "#FFE0C4"], Max: [0, "#1E1A24", "#E5533D", "#8E1B12", "#A87048"] };
  var N40 = ["Mia", "Kim", "Ann", "Ben", "Sam", "Max"];
  function rc40(h, w) { var c = KD40[w], b = KD40[c[0] ? "Mia" : "Ben"]; return h.split(b[1]).join("#H#").split(b[2]).join("#S#").split(b[3]).join("#E#").split("#F6C9A0").join("#L#").split("#H#").join(c[1]).split("#S#").join(c[2]).split("#E#").join(c[3]).split("#L#").join(c[4]); }
  // front view, about 106 high. o.arm: "" | up | wave, o.face: "" | o
  function kid40(w, o) { return rc40(person17(KD40[w][0] ? "Mia" : "Ben", o), w); }
  // side view, looks to the right. o.run, o.face
  function sid40(w, o) { return rc40(side21(KD40[w][0] ? "Mia" : "Ben", o), w); }
  function sha40(h, c) { return h.replace(/(fill|stroke)="#[0-9A-Fa-f]{3,6}"/g, '$1="' + (c || "#141A2E") + '"'); }
  // what a word is: girl, boy, teacher ... = common noun; a name = proper noun
  function isN40(t) { return /^[A-Z]/.test(t); }
  // a word on a card; o.k: "com" | "pro" colours (only after the answer), o.big: the first letter of a name is red and has a line under it
  function wrd40(t, o) { o = o || {}; var fs = o.fs || 40, w = o.w || wd20(t, fs) + 36, k = o.k ? K40[o.k] : null, a = wd20(t.charAt(0), fs), W = wd20(t, fs); return R30(-w / 2, -fs * 0.8, w, fs * 1.6, 13, k ? k[2] : "#fff", k ? k[0] : "#5B6B86", 5) + (o.big ? nam40(t, 0, fs * 0.34, fs, k ? k[1] : K19) : tt9(t, 0, fs * 0.34, fs, k ? k[1] : K19, 800)); }
  // a name whose capital letter is red
  function nam40(t, x, y, fs, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" fill="' + (c || K19) + '"><tspan fill="' + K40.cap + '">' + t.charAt(0) + "</tspan>" + t.slice(1) + "</text>"; }
  /* ---------- the stadium: stand with people, grass, red running track. The track is at y 236-330 ---------- */
  function crd40(y, n, s) { var h = "", i, C = ["#FF7A9C", "#4C8CE8", "#FFD84D", "#5DB85A", "#8C5BD9", "#F08A24"], L = ["#F6C9A0", "#A87048", "#FFE0C4"]; for (i = 0; i < n; i++) h += '<g transform="translate(' + ((i + 0.5) * 600 / n) + " " + (y + (i % 2) * 5) + ") scale(" + (s || 1) + ')"><path d="M-13 20 Q-13 2 0 2 Q13 2 13 20Z" fill="' + C[(i * 5 + y) % 6] + '"/><circle cy="-6" r="9" fill="' + L[i % 3] + '"/><path d="M-9 -7 Q-9 -17 0 -17 Q9 -17 9 -7 Q0 -12 -9 -7Z" fill="' + ["#241A16", "#6B4423", "#D9A03A"][(i + y) % 3] + '"/></g>'; return h; }
  function std40(o) {
    o = o || {}; var n = o.night, i, h = R30(0, 0, 600, 330, 0, n ? "#23305F" : "#BDE6FF") + (n ? "" : cloud31(90, 34, 0.9, "#fff", "#8FB9DD") + cloud31(500, 40, 1, "#fff", "#8FB9DD"));
    h += '<path d="M-10 76 H610 V214 H-10Z" fill="' + (n ? "#3A4470" : "#C9D2E8") + '"/><path d="M-10 76 H610 M-10 122 H610 M-10 168 H610"' + s19(n ? "#1B2244" : "#7E8CB0", 5) + "/>" + (o.empty ? "" : crd40(100, 17) + crd40(146, 16) + crd40(192, 17));
    for (i = 0; i < 15; i++) h += '<path d="M' + i * 42 + " 58 l34 0 l-17 22Z" + '" fill="' + ["#FF7A9C", "#FFD84D", "#5DB85A", "#4C8CE8"][i % 4] + '"/>';
    h += '<path d="M-10 58 H610"' + s19("#5B6B86", 3) + '/><rect y="210" width="600" height="30" fill="' + (n ? "#3E7A50" : "#8FD07A") + '"/><path d="M0 211 H600"' + s19("#5C9A4A", 5) + '/><rect y="238" width="600" height="92" fill="' + (n ? "#8A4A3C" : "#E2795A") + '"/><path d="M0 240 H600 M0 270 H600 M0 300 H600"' + s19("#fff", 4) + "/>"; return h;
  }
  // the finish line across the track, with its arch; x = where the line is
  function fin40(x) { var i, h = ""; for (i = 0; i < 12; i++) h += '<rect x="' + (i % 2 ? 0 : 11) + '" y="' + (238 + i * 7.7) + '" width="11" height="7.700" fill="#10131F"/>'; return '<g transform="translate(' + x + ' 0)"><rect y="238" width="22" height="92" fill="#fff"/>' + h + '<path d="M-10 240 V126 M32 240 V126"' + s19("#33425E", 8) + "/>" + R30(-62, 102, 146, 40, 9, "#FFD84D", "#8A5A08", 5) + tt9("FINISH", 11, 132, 30, K19, 800) + "</g>"; }
  // the dark blur: too fast to see. No legs, no arms; dust behind it. Middle at (0, 0), about 190 long
  function zip40() { return '<path d="M-118 -26 H-60 M-136 0 H-56 M-112 26 H-60"' + s19("#8FA0C0", 8) + '/><path d="M-70 -8 Q-44 -40 6 -36 Q62 -34 66 -2 Q62 30 4 32 Q-42 34 -70 14 Q-40 8 -36 2 Q-44 -6 -70 -8Z" fill="#20263C"/><path d="M-30 -16 H20 M-12 2 H40 M-26 18 H16"' + s19("#5B688C", 5) + "/>"; }
  /* ---------- things ---------- */
  // a sports shirt, about 130 x 110, middle at (0, 0). t: the text (or ""), o.gap: an empty box for the first letter, o.c colour, o.k edge
  function shr40(t, o) { o = o || {}; var c = o.c || "#fff", k = o.k || "#33425E", fs = o.fs || 34, W = wd20(t || "", fs), g = o.gap ? 36 : 0; return '<path d="M-34 -52 L-68 -32 L-54 -4 L-40 -12 V54 H40 V-12 L54 -4 L68 -32 L34 -52 Q0 -32 -34 -52Z" fill="' + c + '"' + s19(k, 5) + '/><path d="M-34 -52 Q0 -32 34 -52" fill="none"' + s19(o.t || "#E5486A", 7) + "/>" + (o.gap ? R30(-(W + g) / 2 - 2, -10, 33, 42, 6, "#FFF3B0", "#E08A00", 4) + tt9(t, g / 2, 23, fs, K19, 800) : t ? (o.big ? nam40(t, 0, 23, fs) : tt9(t, 0, 23, fs, K19, 800)) : ""); }
  // the name shirt for a child, in the colour of that child
  function shk40(w, o) { return shr40(o && o.gap ? w.slice(1) : w, Object.assign({ c: "#fff", k: KD40[w][3], t: KD40[w][2], big: 1 }, o)); }
  // a loudspeaker that looks to the right; o.on: sound waves
  function spk40(o) { o = o || {}; return '<path d="M-10 6 L-2 34 H14 L8 8Z" fill="#5B6B86"' + s19(K19, 4) + '/><path d="M-34 -16 H-6 L44 -44 V44 L-6 16 H-34Z" fill="#E5486A"' + s19("#8A1836", 5) + '/><ellipse cx="44" rx="12" ry="44" fill="#FFD6DF"' + s19("#8A1836", 5) + '/><circle cx="46" r="9" fill="#8A1836"/>' + (o.on ? '<path d="M68 -26 Q80 0 68 26 M84 -40 Q104 0 84 40" fill="none"' + s19("#F0A020", 7) + "/>" : ""); }
  // the golden cup, 150 high, stands on (0, 0). t: the name on the plate ("" = an empty plate with a ?), o.g glow
  function cup40(t, o) { o = o || {}; var k = "#8A5A08"; return (o.g ? '<circle cy="-86" r="96" fill="#FFF3B0"/>' : "") + '<path d="M-44 -140 Q-84 -140 -76 -108 Q-68 -86 -34 -84 M44 -140 Q84 -140 76 -108 Q68 -86 34 -84" fill="none"' + s19(k, 15) + '/><path d="M-44 -140 Q-84 -140 -76 -108 Q-68 -86 -34 -84 M44 -140 Q84 -140 76 -108 Q68 -86 34 -84" fill="none"' + s19("#FFD84D", 7) + '/><path d="M-50 -152 H50 Q52 -76 0 -68 Q-52 -76 -50 -152Z" fill="#FFD84D"' + s19(k, 5) + '/><path d="M-34 -142 Q-34 -104 -20 -90"' + ' fill="none"' + s19("#FFF6CE", 8) + '/><path d="M-8 -70 h16 v22 h-16Z" fill="#F0B020"' + s19(k, 4) + "/>" + star31(6, -114, 18, "#fff", k) + R30(-68, -50, 136, 50, 8, "#6B4423", "#33200F", 5) + R30(-60, -43, 120, 36, 5, "#FFF3CF", k, 3) + (t ? nam40(t, 0, -15, 30) : tt9("?", 0, -13, 32, "#7A3FD0", 800)); }
  // a name tag on a string, middle at (0, 0)
  function tag40(t, o) { o = o || {}; var fs = o.fs || 26, w = wd20(t, fs) + 26; return R30(-w / 2, -fs * 0.72, w, fs * 1.44, 9, "#fff", o.c || "#5B6B86", 4) + (o.big ? nam40(t, 0, fs * 0.34, fs) : tt9(t, 0, fs * 0.34, fs, K19, 800)); }
  // a child with the name tag under the feet
  function kidn40(w, o) { return kid40(w, o) + gAt(0, 22, 1, tag40(w, { big: o && o.big })); }
  /* ---------- the finish photo: four blurred pieces from left to right; n = how many are clear. o.name: a tag for the bird. 300 x 200, middle at (0, 0) ---------- */
  function pho40(n) {
    var i, h = "", X = [-140, -70, 0, 70], C = ["#8FA0C0", "#A9B6D0", "#7E8FB4", "#B6C1D8"], j;
    for (i = 0; i < 4; i++) if (i >= n) { h += '<rect x="' + X[i] + '" y="-90" width="70" height="180" fill="' + C[i] + '"/>'; for (j = 0; j < 8; j++) h += '<rect x="' + (X[i] + (j % 2) * 35) + '" y="' + (-90 + (j >> 1) * 45) + '" width="35" height="45" fill="' + C[(i + j) % 4] + '"/>'; }
    return R30(-152, -102, 304, 204, 10, "#fff", K19, 5) + '<svg x="-140" y="-90" width="280" height="180" viewBox="60 73 400 257" preserveAspectRatio="xMidYMid slice">' + std40() + fin40(120) + gAt(330, 262, 1.7, pie39({ arm: "up", face: "happy" })) + "</svg>" + h + '<path d="M-140 -90 H140 V90 H-140Z" fill="none"' + s19("#8FA0C0", 3) + "/>";
  }
