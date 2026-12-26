  /* ===================== What Is That?, the lesson: the places, the poster (shared art: in/far.js) ===================== */
  function CRD58(t, x, y, o) { return gAt(x, y, 1, '<g class="pop28">' + crd58(t, o || {}) + "</g>"); }
  function bub58(t, x, y, w, tx, o) { o = o || {}; var fs = o.fs || 28, tp = tx || x, dy = o.dy || 54; tx = Math.max(x - w / 2 + 30, Math.min(x + w / 2 - 30, tp)); return '<g class="pop28"><path d="M' + (tx - 12) + " " + (y + 24) + " L" + tp + " " + (y + dy) + " L" + (tx + 14) + " " + (y + 24) + 'Z" fill="#fff"' + s19("#5B6B86", 5) + "/>" + R30(x - w / 2, y - 28, w, 56, 14, "#fff", "#5B6B86", 5) + '<path d="M' + (tx - 9) + " " + (y + 25) + " H" + (tx + 11) + '" stroke="#fff" stroke-width="7"/>' + crdt58(t, x, y, fs) + "</g>"; }
  function crdt58(t, x, y, fs) { var P = t.split(" "), g = fs * 0.28, T = P.reduce(function (s, p) { return s + wd20(p, fs) + g; }, -g), X = x - T / 2, s = ""; P.forEach(function (p) { var a = art58(p); s += '<text x="' + X + '" y="' + (y + fs * 0.35) + '" ' + F54(fs) + ' fill="' + (a ? a[0] : K19) + '">' + p + "</text>"; X += wd20(p, fs) + g; }); return s; }
  function cpt58(o) { return per48("captain", o || {}); }
  // a small sign: near, far, one, more
  function sgn58(t, x, y, c, fs) { fs = fs || 26; var w = wd20(t, fs) + 26; return gAt(x, y, 1, '<g class="pop28">' + R30(-w / 2, -fs * 0.75, w, fs * 1.5, 10, c ? c[1] : "#FFF4CF", c ? c[0] : "#8A6A2A", 4) + tt9(t, 0, fs * 0.34, fs, c ? c[2] : K19, 800) + "</g>"); }
  // a pointing hand (to the right) and a flat hand that touches (from above), both with the captain's sleeve; the finger tip / the palm at (0, 0)
  function pnt58(c, k) { c = c || "#24407A"; k = k || "#C98E62"; return '<path d="M-92 6 H-60"' + s19("#1E2A4A", 34) + '/><path d="M-92 6 H-60"' + s19(c, 25) + '/><path d="M-58 -10 H-6 Q4 -4 -6 3 H-26 Q-18 8 -26 12 Q-20 18 -30 20 Q-28 26 -38 25 H-58 Q-68 8 -58 -10Z" fill="' + k + '"' + s19("#1E2A4A", 4) + "/>"; }
  function tch58(c, k) { c = c || "#24407A"; k = k || "#C98E62"; return '<path d="M0 -84 V-48"' + s19("#1E2A4A", 34) + '/><path d="M0 -84 V-48"' + s19(c, 25) + '/><path d="M-18 -46 Q-24 -20 -22 -4 Q-16 6 -12 -4 Q-8 8 -3 -2 Q2 9 7 -2 Q13 6 15 -6 L18 -24 L30 -16 Q36 -26 18 -42Z" fill="' + k + '"' + s19("#1E2A4A", 4) + "/>"; }
  /* ---------- 0 the balcony of the lighthouse. o.t, o.c the captain (options), o.a the telescope turned, o.bug, o.hill (what is on the far hill), o.h ---------- */
  function bal58(o) {
    o = o || {}; var i, s = shr58({ t: o.t, norock: 1 }), n = o.t === "night"; s = s.slice(0, s.lastIndexOf('<path d="M0 262'));
    s += '<path d="M420 170 Q450 104 510 104 Q572 106 604 170Z" fill="' + (n ? "#24502F" : "#7CC95F") + '"' + s19(n ? "#15331D" : "#3E7D2C", 5) + "/>" + (o.hill || "") + (o.moon ? moo58(150, 64) : "");
    s += '<path d="M0 214 H600"' + s19("#5A3410", 15) + '/><path d="M0 214 H600"' + s19("#D8A05A", 8) + "/>"; for (i = 0; i < 11; i++) s += '<path d="M' + (i * 60) + ' 220 V276"' + s19("#5A3410", 11) + '/><path d="M' + (i * 60) + ' 220 V276"' + s19("#D8A05A", 5) + "/>";
    s += '<path d="M0 272 H600 V330 H0Z" fill="#B97B42"' + s19("#5A3410", 5) + '/><path d="M0 292 H600 M0 312 H600 M130 274 V292 M390 274 V292 M250 292 V312 M490 292 V312 M80 312 V330 M340 312 V330"' + s19("#8A5628", 4) + "/>";
    return s + gAt(300, 316, 1.15, tel58({ a: o.a, bug: o.bug })) + (o.noc ? "" : gAt(170, 318, 1.12, cpt58(o.c))) + (o.h || "");
  }
  function moo58(x, y, k) { return gAt(x, y, k || 1, '<circle r="40" fill="#FFE98A"' + s19("#C99A1A", 5) + '/><circle cx="-12" cy="-8" r="8" fill="#F2D25A"/><circle cx="14" cy="12" r="10" fill="#F2D25A"/><circle cx="12" cy="-18" r="5" fill="#F2D25A"/>'); }
  function bby58(k) { return bab57({ arm: "up", face: k || "" }); }
  // what the big telescope shows: p = "hill" | "sea" | "moon"; m = the monster (html) or ""
  function see58(p, m, o) {
    o = o || {}; var s;
    if (p === "hill") s = sky58("#A9DDFA", "#CDEEFF") + cld58(210, 60) + '<path d="M60 330 Q150 170 320 172 Q500 176 560 330Z" fill="#7CC95F"' + s19("#3E7D2C", 6) + "/>" + (o.b === 0 ? "" : gAt(388, 214, 0.5, bby58(o.f)));
    else if (p === "moon") s = sky58("#141C44") + [[190, 70], [230, 250], [400, 90], [420, 220], [180, 180], [340, 40]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4" fill="#FFF3B0"/>'; }).join("") + moo58(300, 178, 2.5);
    else s = sky58("#A9DDFA", "#CDEEFF") + '<path d="M0 190 H600 V330 H0Z" fill="#5DB9EE"/><path d="M180 226 q14 -8 28 0 t28 0 M340 250 q14 -8 28 0 t28 0 M240 282 q14 -8 28 0 t28 0" fill="none"' + s19("#fff", 5) + "/>" + gAt(396, 214, 0.6, th58("ship"));
    return vw58(s + (m == null ? gAt(288, 142, 0.92, mon58()) : m), o.r);
  }
  /* ---------- the board of clues: five little pictures, n of them are there ---------- */
  function clb58(n, y) {
    var P = [function () { return '<path d="M-26 6 H26 V20 H-26Z" fill="#5DB9EE"/>' + gAt(0, -3, 0.17, mon58()); }, function () { return tt9("A-choo!", 0, 6, 15, "#8A2F0A", 800); }, function () { return [-17, 0, 17].map(function (x) { return gAt(x, 0, 0.085, mon58()); }).join(""); }, function () { return gAt(0, 21, 0.34, bby58("o")); }, function () { return gAt(0, 2, 0.72, spy58()); }], s = R30(-196, -34, 392, 68, 10, "#5A3410", "#2B1608", 5), i;
    for (i = 0; i < 5; i++) s += gAt(-152 + i * 76, 0, 1, R30(-33, -24, 66, 48, 6, i < n ? "#fff" : "#7A4B22", i < n ? "#5B6B86" : "#5A3410", 3) + (i < n ? (i === n - 1 ? '<g class="pop28">' + P[i]() + "</g>" : P[i]()) : tt9("?", 0, 11, 30, "#B98A55", 800)));
    return gAt(300, y || 42, 1, s);
  }
  /* ---------- 2 the concert: the pond under the balcony. o.near, o.far: how many frogs; o.dark; o.on: "near" | "far" | "both" they sing; o.lit ---------- */
  function sng58(x, y, k, sing) { return gAt(x, y, k, (sing ? '<g class="hop58">' : "<g>") + frog20() + "</g>"); }
  function con58(o) {
    o = o || {}; var d = o.dark, i, C = d ? { s: "#0E1430", s2: "#141C44", w: "#152650", b: "#1B3524", bk: "#0F2116", l: "#2B3352" } : { s: "#F2A889", s2: "#FBD0A6", w: "#4E93BE", b: "#6DB457", bk: "#2F6B27", l: "#FFE98A" }, s = sky58(C.s, C.s2);
    // the lighthouse with its balcony at the left
    s += '<path d="M-20 330 L-6 78 H92 L112 330Z" fill="' + (d ? "#2B3352" : "#fff") + '"' + s19(d ? "#0A0F24" : "#5A1410", 5) + '/><path d="M-14 230 L-10 160 H98 L103 230Z" fill="' + (d ? "#3A2233" : "#E5533D") + '"/>' + R30(-20, 62, 168, 14, 3, d ? "#33284A" : "#D8A05A", d ? "#0A0F24" : "#5A3410", 4) + (d ? "" : gAt(96, 62, 0.42, tel58({ bug: 1 }))) + '<path d="M-10 40 H142 M20 40 V62 M54 40 V62 M138 40 V62"' + s19(d ? "#0A0F24" : "#5A3410", 5) + "/>";
    s += '<path d="M104 176 Q300 150 604 168 V330 H60Z" fill="' + C.w + '"/>' + '<path d="M400 184 Q440 148 520 146 Q580 146 610 160 V194 Q500 204 400 184Z" fill="' + C.b + '"' + s19(C.bk, 5) + "/>";
    // lamps on a string
    s += '<path d="M150 26 Q360 78 604 20" fill="none"' + s19(d ? "#0A0F24" : "#5A3410", 4) + "/>"; for (i = 0; i < 7; i++) { var x = 176 + i * 66, y = 32 + 24 * Math.sin((i + 0.6) / 7 * 3.1); s += '<circle cx="' + x + '" cy="' + (y + 12) + '" r="9" fill="' + (d ? C.l : ["#FFE98A", "#FF9EC0", "#9BE8FF"][i % 3]) + '"' + s19(d ? "#0A0F24" : "#5A3410", 3) + "/>"; }
    s += o.nofar ? "" : '<g id="ff">' + frf58(o.far, o.on === "far" || o.on === "both") + "</g>";
    s += '<path d="M60 330 Q120 258 300 262 Q440 266 520 330Z" fill="' + C.b + '"' + s19(C.bk, 5) + "/>";
    if (d) return s + (o.h || "");
    return s + gAt(166, 318, 1.04, kid40("Mia", {})) + '<g id="nf">' + frn58(o.near, o.on === "near" || o.on === "both") + "</g>" + '<g id="mh">' + (o.near ? (o.on === "far" ? limb48(180, 262, 214, 186, "#8C5BD9") : limb48(180, 262, 226, 250, "#8C5BD9")) : "") + "</g>" + (o.h || "");
  }
  function frn58(n, sing) { var s = "", i; for (i = 0; i < (n || 0); i++) s += sng58(248 + i * 84, 318, 1, sing); return s; }
  function frf58(n, sing) { var s = "", i; for (i = 0; i < (n || 0); i++) s += sng58(466 + i * 38, 176, 0.42, sing); return s; }
  function nts58(near) { return near ? note33(246, 200, "#D9541B", 0) + note33(310, 178, "#D9541B", 0.2) + note33(374, 200, "#D9541B", 0.4) : gAt(470, 116, 0.5, note33(0, 0, "#1E6FD9", 0) + note33(70, -10, "#1E6FD9", 0.3)); }
  /* ---------- 3 the detective's office: yellow and black. The board: near | far, one | more. f = how many words are already filled ---------- */
  var BX58 = [["this", 342, 108], ["that", 506, 108], ["these", 342, 240], ["those", 506, 240]];
  function pt58(i) { // the four photos and the monster's three (600 x 330 each)
    if (i === 0) return shr58({ norock: 1, h: gAt(230, 322, 1.9, cpt58({ R: [62, -26] })) + gAt(372, 322, 1.7, th58("shell")) });
    if (i === 1) return shr58({ norock: 1, h: gAt(190, 330, 1.9, cpt58({ R: [66, -96] })) + gAt(400, 70, 0.6, brd58()) + gAt(470, 98, 0.6, brd58()) + gAt(530, 60, 0.6, brd58()) });
    if (i === 2) return shr58({ norock: 1, h: gAt(190, 330, 1.9, cpt58({ R: [68, -80] })) + gAt(490, 160, 0.62, th58("ship")) });
    if (i === 3) return shr58({ norock: 1, h: gAt(230, 322, 1.9, cpt58({ R: [66, -40] })) + gAt(400, 324, 1.7, th58("boots")) });
    return see58(["hill", "sea", "moon"][i - 4]);
  }
  function off58(o) {
    o = o || {}; var i, s = R30(0, 0, 600, 330, 0, "#E9B62E"); for (i = 0; i < 9; i++) s += '<path d="M0 ' + (i * 26 + 14) + ' H214"' + s19("#C99512", 7) + "/>";
    s += '<path d="M0 262 H600 V330 H0Z" fill="#17140C"/><path d="M0 262 H600"' + s19("#5A4408", 6) + "/>" + '<path d="M110 0 V22"' + s19("#17140C", 5) + '/><path d="M76 44 Q80 20 110 20 Q140 20 144 44Z" fill="#17140C"/><path d="M80 46 L10 262 H214 L140 46Z" fill="#FFE98A"/>' + R30(22, 248, 182, 18, 5, "#5A3410", "#17140C", 5);
    s += R30(228, 10, 366, 308, 10, "#2A2414", "#0B0904", 6) + tt9("near", 342, 42, 24, "#FFB48F", 800) + tt9("far", 506, 42, 24, "#9CC4FF", 800) + '<g transform="translate(248 108) rotate(-90)">' + tt9("one", 0, 8, 22, "#FFE98A", 800) + '</g><g transform="translate(248 240) rotate(-90)">' + tt9("more than one", 0, 8, 17, "#FFE98A", 800) + "</g>";
    if (!o.nob) BX58.forEach(function (b, k) { s += bx58(k, o.f && o.f.indexOf(k) >= 0, o); });
    return s + (o.h || "");
  }
  function bx58(k, full, o) { var b = BX58[k], c = o && o.plain && !full ? ["#5B6B86", "#fff", K19] : art58(b[0]); return gAt(b[1], b[2], 1, R30(-76, -58, 152, 118, 8, "#FFF8E2", c[0], 5) + (full ? pho58(pt58([0, 2, 3, 1][k]), 104, 58, {}).replace("<g ", '<g data-z="1" ').replace(/^/, '<g transform="translate(0 -18) scale(.94)">') + "</g>" + tt9(b[0], 0, 50, 26, c[2], 800) : tt9(b[0], 0, 14, 38, c[2], 800))); }
  /* ---------- 4 the phone call: two pictures side by side. o.L, o.R: lit (the one who speaks), o.tree ---------- */
  function pct58(x, w, inn, lit, c) { return '<svg x="' + x + '" y="8" width="' + w + '" height="314" viewBox="0 0 ' + w + ' 314">' + inn + "</svg>" + R30(x, 8, w, 314, 8, "none", lit ? c || "#E08A00" : "#1E2A4A", lit ? 10 : 6); }
  function cal58(o) {
    o = o || {}; var n = '<path d="M-10 250 H300 V320 H-10Z" fill="#B97B42"' + s19("#5A3410", 5) + "/>", L = '<g transform="translate(0 -6)">' + shr58({ t: "night", norock: 1 }).replace(/<path d="M0 262[^>]*>/, "") + "</g>" + '<path d="M0 206 H300"' + s19("#5A3410", 13) + '/><path d="M0 206 H300"' + s19("#D8A05A", 6) + "/>" + [20, 80, 140, 200, 260].map(function (x) { return '<path d="M' + x + ' 212 V250"' + s19("#D8A05A", 6) + "/>"; }).join("") + n + gAt(236, 162, 0.42, '<path d="M-110 6 Q-60 -76 0 -76 Q70 -74 110 6Z" fill="#2F6B3C"' + s19("#15331D", 8) + "/>" + (o.tree ? gAt(-20, -66, 0.7, tre58()) : "") + gAt(34, -56, 0.34, bab57())) + gAt(96, 300, 1.5, cpt58({ L: [-26, -80], R: o.Lh || null, face: o.L ? "o" : "" }) + gAt(-29, -64, 0.3, wlk47({ on: 1 })));
    var R = R30(0, 0, 320, 330, 0, "#17204C") + [[30, 40], [90, 24], [150, 60], [250, 30], [280, 80], [200, 96]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3B0"/>'; }).join("") + '<path d="M-10 330 V210 Q120 176 310 214 V330Z" fill="#2F6B3C"' + s19("#15331D", 5) + "/>" + (o.tree ? gAt(226, 250, 1.24, tre58()) : "") + gAt(110, 292, 1.35, bab57({ face: o.R ? "o" : "", arm: o.R ? "up" : "" })) + gAt(52, 252, 0.42, wlk47({ on: 1 }));
    return R30(0, 0, 600, 330, 0, "#0F1626") + pct58(8, 288, L, o.L, NR58[0]) + pct58(304, 288, R, o.R, NR58[0]) + '<path d="M300 0 L292 60 L308 110 L292 170 L308 220 L292 280 L300 330" fill="none"' + s19("#FFD23F", 6) + "/>" + (o.h || "");
  }
  function tre58() { return '<path d="M-9 0 L-7 -62 H7 L9 0Z" fill="#8A5628"' + s19("#4A2C10", 4) + '/><path d="M-46 -64 Q-62 -92 -36 -104 Q-34 -136 0 -134 Q34 -136 36 -104 Q62 -92 46 -64 Q20 -50 0 -58 Q-20 -50 -46 -64Z" fill="#4FA84A"' + s19("#1F5A22", 5) + '/><circle cx="-18" cy="-88" r="6" fill="#E5483D"/><circle cx="16" cy="-108" r="6" fill="#E5483D"/><circle cx="22" cy="-78" r="6" fill="#E5483D"/>'; }
  /* ---------- 5 the night trip, from the side. dx: how far the boat has come; o.br: the bridge (0 far ... 1 at the boat), o.fl: the fireflies (0 far, 1 on the arm), o.R: the captain's hand, o.hill, o.oar (angle) ---------- */
  function brg58() { return '<path d="M-170 0 V-96 Q0 -196 170 -96 V0 H112 Q104 -96 0 -98 Q-104 -96 -112 0Z" fill="#8A93B0"' + s19("#2E3658", 6) + '/><path d="M-170 -96 Q0 -196 170 -96" fill="none"' + s19("#C3CADF", 9) + '/><path d="M-148 -60 h24 M-150 -28 h24 M124 -60 h24 M126 -28 h24 M-60 -128 h26 M34 -128 h26"' + s19("#5B6480", 5) + "/>"; }
  function ffl58(x, y, i) { return gAt(x, y, 1, '<g class="ff58" style="animation-delay:-' + i * 0.23 + 's"><circle r="13" fill="#4B5A3A"/><circle r="6.500" fill="#F4FF8A"' + s19("#8FA02A", 2) + '/><path d="M-3 -6 Q-10 -16 -14 -8 M3 -6 Q10 -16 14 -8" fill="none"' + s19("#C9D8F5", 3) + "/></g>"); }
  function boa58(o) { o = o || {}; var a = o.oar || 0; return gAt(-4, 4, 1.02, cpt58({ L: [-34, -44], R: o.R || [42, -52], face: o.face })) + gAt(-70, 4, 1, kid40("Kim", {})) + gAt(-128, 8, 0.78, prow58()) + '<path d="M-182 -34 H92 Q86 6 54 24 H-138 Q-172 8 -182 -34Z" fill="#E5533D"' + s19("#6B0F0A", 6) + '/><path d="M-176 -20 H88"' + s19("#fff", 6) + '/><g transform="translate(-60 -30) rotate(' + a + ')"><path d="M0 -26 V54"' + s19("#5A3410", 11) + '/><path d="M0 -26 V54"' + s19("#E9C48D", 5) + '/><path d="M-10 48 H10 L13 84 Q0 92 -13 84Z" fill="#E9C48D"' + s19("#5A3410", 4) + "/></g>" + limb48(-86, -50, -63, -46, "#FF7FAE") + limb48(-56, -50, -58, -37, "#FF7FAE"); }
  function prow58() { return np23(prof(0, 0, 1)); }
  function tri58(dx, o) {
    o = o || {}; var i, s = sky58("#141C44", "#1C2758"), b = o.br == null ? -1 : o.br, e; for (i = 0; i < 16; i++) s += '<circle cx="' + (((i * 97 - dx * 0.06) % 640 + 640) % 640) + '" cy="' + (12 + i * 41 % 120) + '" r="' + (i % 3 ? 2 : 3.2) + '" fill="#FFF3B0"/>'; s += moo58(90, 56, 0.8);
    s += '<path d="M0 176 H600 V330 H0Z" fill="#23407F"/>';
    if (o.hill != null) { e = o.hill; s += gAt(560 - 80 * e, 186 + 46 * e, 0.42 + 0.72 * e, '<path d="M-190 8 Q-110 -112 10 -114 Q130 -110 200 8Z" fill="#2F6B3C"' + s19("#15331D", 6) + "/>" + gAt(-20, -106, 0.6, bab57({ arm: "up", face: "laugh" })) + gAt(84, -88, 0.6, tre58())); }
    if (b >= 0) { e = b; s += gAt(500 - 82 * e, 178 + 62 * e, 0.34 + 0.86 * e, brg58()); }
    s += '<path d="M0 238 q30 -12 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V330 H0Z" fill="#1F3873"/>';
    for (i = 0; i < 6; i++) { var x = ((i * 118 - dx) % 700 + 700) % 700 - 50; s += '<path d="M' + x + " " + (200 + (i % 3) * 12) + ' q14 -8 28 0 t28 0" fill="none"' + s19("#4F6FB5", 4) + "/>"; }
    s += '<g class="bo58">' + gAt(214, 274, 1, boa58(o)) + "</g>";
    if (o.fl != null) { var F = [[0, 0, 0, 0], [28, -16, 20, -8], [54, 6, 38, -18], [16, 24, -16, 8]], E = o.fl; F.forEach(function (f, k) { s += ffl58(500 + f[0] * 0.8 + (262 + f[2] - 500 - f[0] * 0.8) * E, 130 + f[1] * 0.8 + (200 + f[3] - 130 - f[1] * 0.8) * E - 40 * Math.sin(E * 3.14), k); }); }
    s += '<path d="M0 296 q30 -12 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V330 H0Z" fill="#1A2F63"/>';
    return s + (o.h || "");
  }
  /* ---------- 6 the laboratory: the glass is as big as the room ---------- */
  function lab58x(h, o) { o = o || {}; return R30(0, 0, 600, 330, 0, "#0F1A2E") + '<circle cx="300" cy="176" r="230" fill="#CDEBFA"' + s19("#F5B52E", 26) + '/><circle cx="300" cy="176" r="244" fill="none"' + s19("#8A5A08", 5) + '/><path d="M118 92 Q150 30 216 4" fill="none"' + s19("#fff", 16) + '/><path d="M104 128 L108 116"' + s19("#fff", 14) + "/>" + (h || "") + '<path d="M-10 -10 H70 L-10 90Z M610 -10 H530 L610 90Z" fill="#0F1A2E"/>'; }
  /* ---------- the poster: a hand touches, a finger points ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38 tmap39 tmap40 tmap44 tmap45 tmap47 tmap48 tmap50 tmap51 tmap54 tmap58" id="poster"></div>'); post58(); }
  function post58() {
    function im(h) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(h) + "</svg>"; }
    function row(n, w, pic, mn, ex) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + art58(w)[0] + ';background:#fff"><div class="pn"><span class="pr48">' + L58(w) + "</span></div>" + pic + '<div class="pt"><span class="mn">' + mn + '</span><span class="exm">' + ex + "</span></div></div>"; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-60 -100 120 106">' + lby58({ arm: "up" }) + "</svg>NEAR AND FAR</div>" +
      row(1, "this", im(gAt(150, 146, 1.15, lby58()) + gAt(150, 44, 0.72, tch58())), "one, near", L58("this") + " ladybug") +
      row(2, "that", im('<path d="M0 118 H300 V150 H0Z" fill="#5DB9EE"/>' + gAt(238, 122, 0.62, th58("ship")) + gAt(120, 92, 1.1, pnt58())), "one, far", L58("that") + " ship") +
      row(3, "these", im(gAt(150, 146, 1, row58("frog", 3, 84, 1.02)) + gAt(150, 58, 0.72, tch58())), "more than one, near", L58("these") + " frogs") +
      row(4, "those", im(gAt(210, 34, 0.56, brd58()) + gAt(262, 58, 0.56, brd58()) + gAt(222, 88, 0.56, brd58()) + gAt(120, 92, 1.1, pnt58())), "more than one, far", L58("those") + " birds");
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(bal58({ c: { arm: "up", face: "o" }, hill: gAt(510, 108, 0.34, mon58()), h: "" })) + "</svg>"; }
  /* ---------- the tunes of this lesson ---------- */
  MUS46.sail58 = [[392, 0, 523, 0, 659, 523, 0, 0, 440, 0, 587, 0, 698, 587, 0, 0, 392, 0, 523, 0, 659, 784, 0, 659, 587, 0, 494, 0, 523, 0, 0, 0], [131, 131, 147, 147, 131, 131, 98, 131], 150, "triangle"];
  MUS46.pack58 = [[659, 0, 0, 698, 659, 0, 523, 0, 587, 0, 0, 659, 587, 0, 440, 0, 494, 0, 0, 523, 494, 0, 392, 0, 440, 494, 523, 587, 523, 0, 0, 0], [131, 196, 147, 220, 98, 147, 131, 131], 125, "square"];
  MUS46.look58 = [[330, 0, 0, 392, 0, 0, 466, 0, 440, 0, 0, 0, 330, 0, 0, 0, 330, 0, 0, 392, 0, 0, 494, 0, 466, 0, 0, 0, 370, 0, 0, 0], [82, 98, 110, 98, 82, 98, 123, 110], 175, "triangle"];
  MUS46.row58 = [[523, 0, 0, 659, 0, 0, 784, 0, 0, 659, 0, 0, 587, 0, 0, 0, 494, 0, 0, 587, 0, 0, 698, 0, 0, 587, 0, 0, 523, 0, 0, 0], [131, 196, 165, 147, 98, 147, 123, 131], 210, "sine"];
  MUS46.glas58 = [[784, 0, 0, 0, 0, 0, 740, 0, 0, 0, 0, 0, 659, 0, 0, 0, 0, 0, 622, 0, 0, 0, 0, 0, 587, 0, 0, 0, 0, 0, 0, 0], [98, 0, 98, 0, 92, 0, 92, 0], 200, "sine"];
