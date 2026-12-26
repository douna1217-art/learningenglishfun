  /* ===================== Where Is Mo?, the lesson: the places, the poster (shared art: hide/hide.js) ===================== */
  function CRD59(t, x, y, o) { return gAt(x, y, 1, '<g class="pop28">' + crd59(t, o || {}) + "</g>"); }
  function PLT59(w, x, y, o) { return gAt(x, y, 1, '<g class="pop28">' + plt59(w, o || {}) + "</g>"); }
  function pop59(h) { return '<g class="pop28">' + h + "</g>"; }
  // a small label with one plain word or sound
  function lbl59(t, x, y, fs) { fs = fs || 26; var w = wd20(t, fs) + 26; return gAt(x, y, 1, pop59(R30(-w / 2, -fs * 0.8, w, fs * 1.6, 10, "#FFF4CF", "#8A6A2A", 4) + tt9(t, 0, fs * 0.34, fs, K19, 800))); }
  function wht59(h) { return h.replace(/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b/g, function (m, x) { if (x.length === 3) x = x[0] + x[0] + x[1] + x[1] + x[2] + x[2]; var l = (parseInt(x.slice(0, 2), 16) * 3 + parseInt(x.slice(2, 4), 16) * 6 + parseInt(x.slice(4), 16)) / 10; l = l < 80 ? 142 : Math.min(250, 196 + l * 0.22); l = Math.round(l).toString(16); return "#" + l + l + l; }); } // a stone statue
  function run59(w, o) { return w === "duck" ? side21("duck", o) : fr59(w, Object.assign({ run: 1 }, o || {})); }
  // the words learned so far, at the left; every word with its little picture (the same Mo and the same box as on the poster)
  function mox59(w) {
    var M = np23(mo(0, 0, 1)), B = TH59.box();
    if (w === "under") return gAt(0, -52, 0.8, TH59.table()) + gAt(0, 0, 0.5, M);
    if (w === "behind") return gAt(20, -30, 0.92, M) + gAt(0, 0, 1.2, B);
    if (w === "between") return gAt(-76, 0, 1, B) + gAt(76, 0, 1, B) + gAt(0, 0, 0.8, M);
    if (w === "toward") return gAt(-70, 0, 0.8, mo28({ run: 1 })) + '<path d="M-16 -34 H16 M4 -47 L18 -34 L4 -21" fill="none"' + s19("#D9325E", 9) + "/>" + gAt(88, 0, 1, B);
    return gAt(-88, 0, 1, B) + '<path d="M-44 -8 Q0 -92 44 -20 M46 -44 L46 -16 L20 -24" fill="none"' + s19("#1E6FD9", 7) + "/>" + gAt(96, 0, 0.8, M);
  }
  function sde59(L, x) { return L.map(function (w, i) { var c = prp59(w); return gAt(x || 62, 52 + i * 92, 1, pop59(R30(-56, -44, 112, 86, 10, "#fff", c[0], 5) + gAt(0, 10, w === "between" || w === "toward" || w === "beyond" ? 0.38 : 0.42, mox59(w)) + tt9(w, 0, 34, 23, c[2], 800))); }).join(""); }
  /* ---------- the clues: five little pictures, n of them are there ---------- */
  function clb59(n, y) {
    var P = [function () { return gAt(0, 20, 0.34, ear59()); }, function () { return tt9("Fffff!", 0, 7, 19, "#8A2F0A", 800); }, function () { return rop59(-28, 18, 28, -18); }, function () { return ftp59([[-20, 8], [-6, 0], [8, 8], [22, 0]], 0.8); }, function () { return zzz59(-16, 16, 0.78); }], s = R30(-196, -34, 392, 68, 10, "#5A3410", "#2B1608", 5), i;
    for (i = 0; i < 5; i++) s += gAt(-152 + i * 76, 0, 1, R30(-33, -24, 66, 48, 6, i < n ? "#fff" : "#7A4B22", i < n ? "#5B6B86" : "#5A3410", 3) + (i < n ? (i === n - 1 ? pop59(P[i]()) : P[i]()) : tt9("?", 0, 11, 30, "#B98A55", 800)));
    return gAt(300, y || 42, 1, s);
  }
  function ftp59(L, k) { return L.map(function (p) { return gAt(p[0], p[1], k || 1, '<ellipse rx="7" ry="4.500" fill="#5A3410"/><circle cx="8" cy="-4" r="2" fill="#5A3410"/><circle cx="10" cy="0" r="2" fill="#5A3410"/><circle cx="8" cy="4" r="2" fill="#5A3410"/>'); }).join(""); }
  /* ---------- 0 the park. o.c: friends (html) in front, o.t, o.ears 0 | 1, o.dk the duck in the pond ---------- */
  function bnh59() { return '<path d="M-66 0 V-34 M66 0 V-34"' + s19("#33425E", 9) + "/>" + R30(-86, -44, 172, 14, 4, "#C98A45", "#5A3410", 5) + R30(-86, -84, 172, 13, 4, "#C98A45", "#5A3410", 5) + R30(-86, -64, 172, 13, 4, "#C98A45", "#5A3410", 5); }
  function prk59(o) {
    o = o || {}; return lnd59({ t: o.t, hill: 1, b: o.ears === 0 ? "" : gAt(470, 138, 0.62, ear59()), h: gAt(40, 236, 0.9, tre58()) + gAt(326, 232, 0.6, hedge36(150)) + gAt(212, 262, 0.86, bnh59()) + gAt(212, 226, 0.72, th58("hat")) + '<g id="pd">' + pnd59(470, 286, 190) + (o.dk ? dkp59() : "") + "</g>" + (o.sn === 0 ? "" : gAt(330, 318, 0.9, sna53({}))) }) + (o.c || "");
  }
  function dkp59() { return gAt(470, 284, 0.86, '<g class="bo58">' + who22("duck")("up", "") + "</g>") + '<path d="M416 286 q54 20 108 0 l0 8 q-54 18 -108 0Z" fill="#5DB9EE"/><path d="M428 292 q10 -6 20 0 t20 0 t20 0 t20 0" fill="none"' + s19("#fff", 4) + "/>"; }
  function drk59(h) { return R30(0, 0, 600, 330, 0, "#141C44") + '<path d="M150 176 Q200 206 250 176 M350 176 Q400 206 450 176" fill="none"' + s19("#5B6BB0", 9) + '/><path d="M164 192 l-8 14 M200 200 v16 M236 192 l8 14 M364 192 l-8 14 M400 200 v16 M436 192 l8 14"' + s19("#5B6BB0", 6) + "/>" + (h || ""); }
  // the head of a rabbit, for the guess
  function rbh59() { return gAt(0, -34, 0.5, ear59()) + '<ellipse cy="-26" rx="34" ry="30" fill="#fff"' + s19("#6B5A9A", 4) + '/><circle cx="-13" cy="-32" r="5" fill="#3A2C5E"/><circle cx="13" cy="-32" r="5" fill="#3A2C5E"/><path d="M-5 -22 H5 L0 -16Z" fill="#FF7A9C"' + s19("#6B5A9A", 2.5) + '/><path d="M0 -16 V-11 M-8 -8 Q-2 -6 0 -11 Q2 -6 8 -8" fill="none"' + s19("#6B5A9A", 3) + "/>"; }
  /* ---------- 1 the old house: a flashlight in the dark. (x, y, r) the light ---------- */
  function lgt59(h, x, y, r) { return h + '<path fill-rule="evenodd" d="M-4 -4 H604 V334 H-4Z M' + (x - r) + " " + y + " a" + r + " " + r + " 0 1 0 " + 2 * r + " 0 a" + r + " " + r + " 0 1 0 " + -2 * r + ' 0Z" fill="#101636"/><circle cx="' + x + '" cy="' + y + '" r="' + (r + 2) + '" fill="none"' + s19("#FFE98A", 6) + "/>"; }
  function hos59(o) { // the wall and the wooden floor. o.n: at night (blue)
    o = o || {}; var i, s = R30(0, 0, 600, 330, 0, o.c || "#7C86B8"); for (i = 0; i < 10; i++) s += '<path d="M' + (30 + i * 60) + ' 0 V252" stroke="' + (o.c2 || "#6E78AA") + '" stroke-width="16"/>';
    return s + '<path d="M0 252 H600 V330 H0Z" fill="#8A6A5A"/><path d="M0 252 H600"' + s19("#3A2C3E", 7) + '/><path d="M0 278 H600 M0 304 H600 M140 254 V278 M380 254 V278 M250 278 V304 M500 278 V304"' + s19("#6A4C40", 4) + "/>" + (o.h || "");
  }
  // a bed, free below: 74 high, 250 wide; the foot at (0, 0)
  function bed59() { return '<path d="M-150 0 V-178 M150 0 V-138"' + s19("#5A3410", 19) + '/><path d="M-150 0 V-178 M150 0 V-138"' + s19("#C98A45", 10) + "/>" + R30(-146, -126, 292, 40, 10, "#fff", "#5B6B86", 5) + R30(-136, -156, 78, 36, 14, "#CFE3FF", "#33599A", 5) + '<path d="M-58 -128 H146 V-84 Q120 -72 94 -84 Q68 -72 42 -84 Q16 -72 -10 -84 Q-34 -72 -58 -84Z" fill="#E5533D"' + s19("#6B0F0A", 5) + '/><path d="M-20 -124 V-84 M30 -124 V-84 M80 -124 V-84"' + s19("#FFD23F", 6) + "/>"; }
  function ben59(o) { return '<g transform="translate(-52 -30) rotate(90)">' + kid40("Ben", o || {}) + "</g>"; } // Ben lies on the floor, the head at the right
  function slp59() { return '<path d="M-54 0 Q-58 -40 -22 -42 Q8 -44 22 -24 Q54 -26 60 0Z" fill="#7FB2F0"' + s19("#1D3F8A", 5) + '/><path d="M-46 -20 Q-30 -30 -8 -28" fill="none"' + s19("#1D3F8A", 4) + '/><g fill="#FFF3B0"' + s19("#B98A1E", 4) + '><circle cx="22" cy="-13" r="9"/><circle cx="45" cy="-13" r="9"/></g><g fill="#5A3410"><circle cx="20" cy="-15" r="1.800"/><circle cx="24" cy="-11" r="1.800"/><circle cx="43" cy="-15" r="1.800"/><circle cx="47" cy="-11" r="1.800"/></g>'; }
  function eys59(x, y) { return [-24, 24].map(function (d) { return '<circle cx="' + (x + d) + '" cy="' + y + '" r="17" fill="#FFF3B0"/><circle cx="' + (x + d) + '" cy="' + y + '" r="6" fill="#101636"/>'; }).join(""); }
  function crt59(h) { return '<path d="M300 34 H530"' + s19("#5A3410", 13) + '/><path d="M300 34 H530"' + s19("#C98A45", 6) + "/>" + (h || "") + '<path d="M312 40 H518 V258 Q500 246 484 258 Q466 246 450 258 Q432 246 416 258 Q398 246 380 258 Q362 246 346 258 Q328 246 312 258Z" fill="#C7306E"' + s19("#6B0F3A", 6) + '/><path d="M346 48 V250 M380 48 V250 M416 48 V250 M450 48 V250 M484 48 V250"' + s19("#8E1F52", 5) + "/>"; }
  // the open door: who stands behind it looks out at the side
  function dor59(h) { return R30(70, 60, 122, 196, 4, "#2A2F55", "#3A2010", 7) + (h || "") + '<path d="M192 60 L292 46 V274 L192 256Z" fill="#4FA3D9"' + s19("#17507A", 6) + '/><path d="M210 82 L274 73 V146 L210 148Z M210 170 L274 172 V246 L210 236Z" fill="#7CC4EE"' + s19("#17507A", 4) + '/><circle cx="278" cy="160" r="7" fill="#FFD23F"' + s19("#8A5A08", 4) + "/>"; }
  // the magic sofa: "under": it stands on long legs; "behind": low again
  function mag59(st, who) { var u = st === "under"; return u ? '<path d="M-86 -60 V0 M86 -60 V0"' + s19("#5A3410", 15) + '/><path d="M-86 -60 V0 M86 -60 V0"' + s19("#C98A45", 7) + "/>" + gAt(0, -54, 1, TH59.sofa()) + gAt(0, 0, 0.74, who) : gAt(0, -58, 1, who) + TH59.sofa(); }
  /* ---------- the question with a word to choose: the picture above, the sentence, two plates ---------- */
  function wqb59(h, c) { return R30(0, 0, 600, 330, 0, "#FFF8E8") + '<svg x="0" y="0" width="600" height="190" viewBox="0 0 600 190">' + h + '</svg><path d="M0 192 H600"' + s19(c || "#E0A35E", 6) + "/>"; }
  function gnd59(c, k, sky) { return R30(0, 0, 600, 200, 0, sky || "#CDEEFF") + '<path d="M0 150 H600 V200 H0Z" fill="' + (c || "#98D978") + '"/><path d="M0 150 H600"' + s19(k || "#3E7D2C", 5) + "/>"; }
  /* ---------- 2 the closed museum. o.m: who stands in the middle, o.g: the guard ---------- */
  function ped59(w) { w = w || 92; return R30(-w / 2, -40, w, 40, 3, "#D9DCE6", "#8A93A5", 4) + R30(-w / 2 - 7, -50, w + 14, 13, 3, "#ECEEF4", "#8A93A5", 4); }
  function stn59(x, h, w) { return gAt(x, 292, 1, ped59(w) + gAt(0, -50, 1, h)); }
  function bea59(k) { return '<g transform="scale(' + (k || 1) + ')">' + wht59(bearN28(1)) + "</g>"; }
  function mus59(o) {
    o = o || {}; var s = R30(0, 0, 600, 330, 0, "#5A5E86") + '<path d="M0 250 H600 V330 H0Z" fill="#3E4163"/><path d="M0 250 H600"' + s19("#22244A", 7) + '/><path d="M60 330 L110 252 M200 330 L220 252 M400 330 L380 252 M540 330 L490 252"' + s19("#2E3052", 4) + "/>";
    if (o.win !== 0) s += [70, 530].map(function (x) { return R30(x - 54, 24, 108, 132, 4, "#33365C", "#22244A", 6) + '<path d="M' + (x - 60) + " 18 H" + (x + 60) + '"' + s19("#8A5A20", 10) + '/><path d="M' + (x - 52) + " 24 H" + x + " V152 H" + (x - 52) + "Z M" + x + " 24 H" + (x + 52) + " V152 H" + x + 'Z" fill="#8E2F4E"' + s19("#4A1028", 5) + '/><path d="M' + (x - 26) + " 30 V148 M" + (x + 26) + ' 30 V148"' + s19("#6B1B38", 5) + "/>"; }).join("") + (o.clk === 0 ? "" : R30(256, 14, 88, 40, 6, "#FFF4CF", "#8A6A2A", 4) + tt9("closed", 300, 42, 23, "#6A4A10", 800));
    return s + (o.h || "");
  }
  function grd59(o) { return pol57(o); }
  function clk59(r) { return '<circle r="' + r + '" fill="#fff"' + s19("#8A5A20", 8) + "/>" + [0, 1, 2, 3].map(function (i) { return '<path transform="rotate(' + i * 90 + ')" d="M0 ' + (-r + 7) + " V" + (-r + 15) + '"' + s19(K19, 5) + "/>"; }).join("") + '<path d="M0 0 V' + -r * 0.58 + " M0 0 L" + r * 0.4 + " " + r * 0.2 + '"' + s19(K19, 6) + '/><circle r="5" fill="#E5533D"/>'; }
  /* ---------- 3 the snail race ---------- */
  function cke59(k) { return gAt(0, 0, k || 1.5, cake(0, 0, 1).replace(/ id="[^"]*"/g, "")); }
  function rac59(o) {
    o = o || {}; var i, s = R30(0, 0, 600, 330, 0, "#8FD3F7") + '<path d="M0 60 H600 V150 H0Z" fill="#33509A"' + s19("#17306A", 5) + "/>", C = ["#FF7A9C", "#FFD23F", "#7CC95F", "#FF9A3D", "#A97AE0"];
    for (i = 0; i < 26; i++) s += '<g><circle cx="' + (12 + i * 24) + '" cy="' + (i % 2 ? 92 : 122) + '" r="10" fill="' + ["#F6C9A0", "#C98E62", "#8A5A3A", "#FFE0C4"][i % 4] + '"' + s19("#17306A", 2.5) + '/><path d="M' + (1 + i * 24) + " " + (i % 2 ? 116 : 146) + " q11 -20 22 0" + '" fill="' + C[i % 5] + '"' + s19("#17306A", 2.5) + "/></g>";
    s += '<path d="M0 150 H600 V330 H0Z" fill="#7CC95F"/><path d="M0 150 H600"' + s19("#3E7D2C", 6) + '/><path d="M0 210 H600 V300 H0Z" fill="#E9A15E"' + s19("#8A4B1E", 5) + '/><path d="M20 255 H590" stroke="#fff" stroke-width="5"/>';
    for (i = 0; i < 11; i++) s += '<path d="M' + (i * 60 - 10) + ' 4 L' + (i * 60 + 22) + " 34 L" + (i * 60 + 50) + ' 4Z" fill="' + C[i % 5] + '"' + s19(K19, 3) + "/>";
    return s + (o.h || "");
  }
  function mcr59() { return '<path d="M0 0 V-22"' + s19("#1E2A4A", 9) + '/><circle cy="-30" r="12" fill="#8A93A5"' + s19("#1E2A4A", 4) + "/>"; }
  function rep59(o) { o = o || {}; return per48("Dad", { R: [26, -74], L: o.up ? [-46, -112] : [-36, -34], face: o.f || "" }) + gAt(28, -66, 0.9, mcr59()); }
  function arw59(x1, y1, x2, y2, c) { var a = Math.atan2(y2 - y1, x2 - x1), q = function (d) { return (x2 - 20 * Math.cos(a + d)).toFixed(1) + " " + (y2 - 20 * Math.sin(a + d)).toFixed(1); }, d = "M" + x1 + " " + y1 + " L" + x2 + " " + y2 + " M" + q(0.6) + " L" + x2 + " " + y2 + " L" + q(-0.6); return '<path d="' + d + '" fill="none"' + s19("#fff", 15) + '/><path d="' + d + '" fill="none"' + s19(c || "#D9325E", 8) + "/>"; }
  function stb59(k) { return '<g transform="scale(' + (k || 1) + ')"><path d="M0 0 Q-42 -30 -34 -62 Q-26 -80 0 -74 Q26 -80 34 -62 Q42 -30 0 0Z" fill="#E5333D"' + s19("#6B0F0A", 5) + '/><path d="M-26 -72 Q-14 -90 0 -78 Q14 -90 26 -72 Q12 -62 0 -70 Q-12 -62 -26 -72Z" fill="#4FAE4C"' + s19("#1F5E22", 4) + "/>" + [[-16, -52], [4, -50], [18, -54], [-8, -34], [10, -32], [0, -16]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.500" ry="4" fill="#FFE98A"/>'; }).join("") + "</g>"; }
  // a signpost with a picture; d -1 it shows to the left, 1 to the right
  function sgp59(d, h) { return '<path d="M0 0 V-60"' + s19("#5A3410", 14) + '/><path d="M0 0 V-60"' + s19("#C98A45", 7) + '/><path d="M' + d * -74 + " -128 H" + d * 58 + " L" + d * 94 + " -92 L" + d * 58 + " -56 H" + d * -74 + 'Z" fill="#FFF4CF"' + s19("#8A6A2A", 6) + "/>" + gAt(d * -8, -62, 1, h); }
  /* ---------- 4 the pop-up book: paper layers. o.hs the house, o.tr, o.fl flags, o.ea ears ---------- */
  function bok59(h, o) {
    o = o || {}; return R30(0, 0, 600, 330, 0, "#6C4BD8") + '<circle cx="80" cy="60" r="46" fill="#8467E6"/><circle cx="540" cy="80" r="70" fill="#8467E6"/>' + '<path d="M24 14 H576 V214 H24Z" fill="#DDF3FF"' + s19("#fff", 8) + '/><path d="M24 14 H576 V214 H24Z" fill="none"' + s19("#5B6B86", 3) + "/>" + (o.b || "") + '<path d="M24 210 H576 L592 316 H8Z" fill="#A6E08A"' + s19("#fff", 8) + '/><path d="M24 210 H576 L592 316 H8Z" fill="none"' + s19("#5B6B86", 3) + "/>" + (h || "");
  }
  function pup59(x, y, k, h, a) { return gAt(x, y, k, "<g" + (a ? ' class="pu59"' : "") + ">" + h + "</g>"); }
  function hse59() { return R30(-44, -58, 88, 58, 2, "#FFE2A8", "#8A5A20", 5) + '<path d="M-56 -54 L0 -100 L56 -54Z" fill="#E5533D"' + s19("#6B0F0A", 5) + "/>" + R30(-12, -34, 24, 34, 2, "#8A5628", "#4A2C10", 4) + R30(18, -46, 18, 17, 2, "#8FD3F7", "#17507A", 3); }
  function riv59() { return '<path d="M14 262 Q160 246 300 262 T588 258 L590 288 Q440 304 300 290 T10 292Z" fill="#5DB9EE"' + s19("#2D79A8", 5) + '/><path d="M80 274 q12 -7 24 0 t24 0 M260 278 q12 -7 24 0 t24 0 M440 276 q12 -7 24 0 t24 0" fill="none"' + s19("#fff", 4) + "/>"; }
  function fnc59() { var i, s = '<path d="M14 262 H586 M14 284 H586"' + s19("#8A5628", 9) + '/><path d="M14 262 H586 M14 284 H586"' + s19("#fff", 4) + "/>"; for (i = 0; i < 12; i++) s += '<path d="M' + (24 + i * 48) + " 302 V252 l10 -11 l10 11 V302Z" + '" fill="#fff"' + s19("#8A5628", 4) + "/>"; return s; }
  function flg59(c) { return '<path d="M0 0 V-74"' + s19("#5A3410", 7) + '/><path d="M2 -74 L50 -58 L2 -40Z" fill="' + (c || "#FF9A3D") + '"' + s19("#8A4300", 5) + "/>"; }
  function tab59() { return gAt(300, 312, 1, R30(-58, -17, 116, 34, 9, "#FFD23F", "#8A5A08", 5) + tt9("pull", 0, 9, 25, "#6A4A08", 800)); }
  function hlb59(o) { // the hill in the book with the ears and the trees beyond it
    o = o || {}; return bok59('<path d="M150 214 Q240 116 330 116 Q420 116 512 214Z" fill="#7CC95F"' + s19("#3E7D2C", 5) + "/>" + '<path d="M24 210 H576 L592 316 H8Z" fill="#A6E08A"/><path d="M24 210 H576"' + s19("#3E7D2C", 4) + "/>" + (o.h || ""), { b: o.b });
  }
  /* ---------- 5 the hill at sunset ---------- */
  function hil59(o) {
    o = o || {}; var s = sky58("#FFB27A", "#FFD9A0") + '<circle cx="96" cy="112" r="40" fill="#FF7A45"' + s19("#D9541B", 6) + "/>" + (o.b || "");
    return s + '<path d="M-10 330 V292 Q180 268 330 192 Q440 138 520 134 Q580 134 610 150 V330Z" fill="#8DBB55"' + s19("#4B7A2C", 6) + '/><path d="M60 306 l6 -12 6 12 M250 268 l6 -12 6 12 M420 214 l6 -12 6 12 M520 250 l6 -12 6 12 M360 300 l6 -12 6 12" fill="none"' + s19("#4B7A2C", 4) + "/>" + (o.h || "");
  }
  // the line of friends on the slope; u 0..1 how far they are
  function lin59(u) { function sl(x) { return x < 330 ? 292 - Math.pow(Math.max(0, x) / 330, 1.55) * 100 : 192 - Math.pow((x - 330) / 190, 0.7) * 58; } return ["Mia", "Kim", "Ben", "dog", "cat", "duck"].map(function (w, i) { var x = 34 + i * 54 + u * 150, y = sl(x) + 9; return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ') rotate(-16) scale(.66)"><g class="tip59" style="animation-delay:-' + i * 0.17 + 's">' + run59(w) + "</g></g>"; }).join(""); }
  // beyond the hill: the meadow with the balloon, trees of the same height
  function mdw59(o) {
    o = o || {}; return lnd59({ t: o.t || "eve", g: 232, h: gAt(60, 250, 1.7, tre58()) + gAt(552, 246, 1.7, tre58()) }) + (o.noz ? "" : '<path d="M420 304 V272"' + s19("#5A3410", 13) + "/>" + (o.cut ? '<path d="M420 280 q14 6 10 22" fill="none"' + s19("#5A3410", 8) + "/>" : rop59(o.x == null ? 322 : o.x, (o.y || 294) - 14, 420, 280))) + (o.no ? "" : '<g id="bl">' + gAt(290, 294, 0.8, rbl59({ sleep: 0 })) + "</g>") + (o.h || "");
  }
  /* ---------- 6 the radio tower at night ---------- */
  function nig59(h) { var i, s = sky58("#141C44", "#1C2758"); for (i = 0; i < 18; i++) s += '<circle cx="' + i * 97 % 600 + '" cy="' + (12 + i * 47 % 180) + '" r="' + (i % 3 ? 2 : 3.2) + '" fill="#FFF3B0"/>'; return s + (h || ""); }
  function twr59(o) { return nig59('<path d="M0 262 Q300 236 600 262 V330 H0Z" fill="#24502F"' + s19("#15331D", 5) + "/>" + '<path d="M130 330 L176 54 L222 330 M144 250 L210 250 M154 190 L200 190 M162 140 L190 140 M144 250 L200 190 L162 140 M210 250 L154 190 L190 140" fill="none"' + s19("#8A93A5", 7) + '/><circle cx="176" cy="46" r="11" fill="#E5533D"' + s19("#fff", 4) + '/><path d="M146 24 Q130 46 146 68 M206 24 Q222 46 206 68" fill="none"' + s19("#FFE98A", 5) + "/>" + (o && o.h || "")); }
  function cl59(x, y, k) { return gAt(x, y, k || 1, '<path d="M-60 18 Q-86 16 -76 -8 Q-66 -28 -42 -22 Q-28 -50 6 -36 Q36 -48 48 -16 Q78 -16 70 8 Q66 18 52 18Z" fill="#C9D3EA"' + s19("#5B6B9A", 5) + "/>"); }
  function wbl59(k) { return '<g transform="scale(' + (k || 0.36) + ')">' + rbl59({}) + "</g>"; }
  // in the basket, close: Mo sleeps on a cushion
  function bas59(o) { o = o || {}; var M = np23(mo(0, 0, 1)); if (o.sleep) M = M.replace(/<circle cx="-?(8|9|10)" cy="-6[0-9]" r="[^"]*" fill="#1E2A4A"[^>]*>/g, ""); return nig59('<path d="M150 -10 L176 120 M450 -10 L424 120"' + s19("#5A3410", 9) + "/>" + '<g class="' + (o.sleep ? "snr59" : "") + '">' + gAt(300, 262, 1.9, M) + (o.sleep ? gAt(300, 262, 1.9, '<path d="M-19 -64 h17 v13 h-17Z M2 -64 h17 v13 h-17Z" fill="#AEB8C8"/><path d="M-17 -58 q7 7 14 0 M3 -58 q7 7 14 0" fill="none"' + s19("#1E2A4A", 3) + "/>") : "") + '</g><path d="M130 196 H470 L446 340 H154Z" fill="#D9A05B"' + s19("#5A3410", 7) + '/><path d="M140 232 H460 M146 266 H454 M152 300 H448 M200 200 L210 330 M260 200 L264 330 M320 200 V330 M380 200 L374 330 M430 200 L420 330"' + s19("#9A6428", 5) + '/><path d="M120 196 H480"' + s19("#5A3410", 20) + '/><path d="M122 196 H478"' + s19("#F0C07E", 9) + "/>" + (o.h || "")); }
  /* ---------- the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38 tmap39 tmap40 tmap44 tmap45 tmap47 tmap48 tmap50 tmap51 tmap54 tmap58 tmap59" id="poster"></div>'); post59(); }
  function post59() {
    function im(w) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(gAt(150, 142, 1.12, mox59(w))) + "</svg>"; }
    function row(n, w, mn, ex) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + prp59(w)[0] + ';background:#fff"><div class="pn"><span class="pr48">' + L59(w) + "</span></div>" + im(w) + '<div class="pt"><span class="mn">' + mn + '</span><span class="exm">' + ex + "</span></div></div>"; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-60 -110 120 116">' + kill19(np23(mo(0, 0, 1))) + "</svg>WHERE IS MO?</div>" +
      row(1, "under", "below it", L59("under") + " the table") + row(2, "behind", "at the back of it", L59("behind") + " the box") + row(3, "between", "one on each side", L59("between") + " two boxes") + row(4, "toward", "on the way, not there yet", L59("toward") + " the box") + row(5, "beyond", "far past it, on the other side", L59("beyond") + " the box");
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(prk59({ c: gAt(120, 322, 0.86, np23(prof(0, 0, 1))) + gAt(228, 322, 1, kid40("Kim", { arm: "up", face: "o" })) })) + "</svg>"; }
  MUS46.park59 = [[523, 0, 587, 659, 0, 523, 784, 0, 698, 0, 587, 494, 0, 587, 523, 0, 659, 0, 698, 784, 0, 659, 880, 0, 784, 0, 587, 659, 587, 494, 523, 0], [131, 196, 147, 98, 131, 196, 98, 131], 140, "square"];
  MUS46.spy59 = [[330, 0, 0, 0, 311, 0, 330, 0, 0, 0, 392, 0, 370, 0, 0, 0, 294, 0, 0, 0, 277, 0, 294, 0, 0, 0, 349, 0, 330, 0, 0, 0], [82, 0, 82, 98, 73, 0, 73, 92], 170, "triangle"];
  MUS46.mus59 = [[784, 0, 0, 659, 0, 0, 698, 0, 0, 587, 0, 0, 659, 0, 0, 0, 587, 0, 0, 494, 0, 0, 523, 0, 0, 440, 0, 0, 392, 0, 0, 0], [131, 0, 98, 0, 110, 0, 98, 0], 190, "sine"];
  MUS46.race59 = [[392, 392, 523, 0, 523, 659, 784, 0, 698, 698, 587, 0, 494, 587, 698, 0, 659, 659, 784, 0, 784, 1047, 880, 0, 784, 698, 659, 587, 523, 0, 523, 0], [131, 131, 98, 98, 131, 110, 98, 131], 115, "square"];
  MUS46.book59 = [[1047, 0, 784, 0, 880, 0, 659, 0, 698, 0, 880, 0, 784, 0, 0, 0, 988, 0, 784, 0, 698, 0, 587, 0, 659, 0, 587, 0, 523, 0, 0, 0], [131, 0, 110, 0, 87, 0, 98, 0], 165, "sine"];
  MUS46.hill59 = [[220, 0, 0, 262, 0, 0, 294, 0, 0, 0, 262, 0, 0, 0, 0, 0, 220, 0, 0, 262, 0, 0, 330, 0, 0, 0, 294, 0, 0, 0, 0, 0], [55, 55, 65, 65, 55, 55, 73, 73], 185, "triangle"];
  MUS46.nite59 = [[523, 0, 0, 0, 659, 0, 0, 0, 587, 0, 0, 494, 0, 0, 0, 0, 440, 0, 0, 0, 523, 0, 0, 0, 494, 0, 0, 392, 0, 0, 0, 0], [131, 0, 98, 0, 110, 0, 98, 0], 210, "sine"];
  // from the level 14 lesson
  function moo58(x, y, k) { return gAt(x, y, k || 1, '<circle r="40" fill="#FFE98A"' + s19("#C99A1A", 5) + '/><circle cx="-12" cy="-8" r="8" fill="#F2D25A"/><circle cx="14" cy="12" r="10" fill="#F2D25A"/><circle cx="12" cy="-18" r="5" fill="#F2D25A"/>'); }
  function tre58() { return '<path d="M-9 0 L-7 -62 H7 L9 0Z" fill="#8A5628"' + s19("#4A2C10", 4) + '/><path d="M-46 -64 Q-62 -92 -36 -104 Q-34 -136 0 -134 Q34 -136 36 -104 Q62 -92 46 -64 Q20 -50 0 -58 Q-20 -50 -46 -64Z" fill="#4FA84A"' + s19("#1F5A22", 5) + '/><circle cx="-18" cy="-88" r="6" fill="#E5483D"/><circle cx="16" cy="-108" r="6" fill="#E5483D"/><circle cx="22" cy="-78" r="6" fill="#E5483D"/>'; }
