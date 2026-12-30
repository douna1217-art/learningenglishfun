  /* ===================== The Boat with One Sock: art of the four games, prefix 97 (needs sock.js 96, act.js 72, farm.js 76) ===================== */
  var CO97 = { from: "#2B8A3E", to: "#7B2FB5" }, RED97 = "#D7263D";
  // from and to in their colours, on the page
  function col97(t) { return t.replace(/\b(from|to)\b/gi, function (w) { return '<b class="' + (w.toLowerCase() === "from" ? "fr97" : "to97") + '">' + w + "</b>"; }); }
  // the same in the picture: one or two lines, only after a right pick
  function tag97(t, x, y, s, max) {
    s = s || 1; var f = 30, w = wd20(t, f), L = [t], i, H; if (w * s > (max || 560)) { i = t.lastIndexOf(" to "); if (i < 0) i = t.lastIndexOf(" from "); if (i > 0) L = [t.slice(0, i), t.slice(i + 1)]; }
    w = Math.max.apply(null, L.map(function (q) { return wd20(q, f); })) + 40; H = L.length * 38 + 16; x = Math.max(w * s / 2 + 6, Math.min(594 - w * s / 2, x));
    return gAt(x, y, s, '<g class="pop69">' + R30(-w / 2, -H / 2, w, H, 12, "#fff", K19, 5) + L.map(function (q, j) { return '<text y="' + (-H / 2 + 36 + j * 38) + '" text-anchor="middle" font-size="' + f + '" font-weight="800" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + q.replace(/\b(from|to)\b/gi, function (z) { return '<tspan fill="' + CO97[z.toLowerCase()] + '">' + z + "</tspan>"; }) + "</text>"; }).join("") + "</g>");
  }
  function sen97(it) { return it.vt.slice(it.vt.indexOf(" ") + 1); }
  function yes97(it) { ok31('<span class="wd69">' + col97(sen97(it)) + "</span>"); }
  // ask: the question in the panel, from and to in their colours
  function ask97(my, S, k, q) { ask69(my, S, k, q); if ($("qtx")) $("qtx").innerHTML = col97(q); }
  function fla97(w, x, y, k, f) { return '<g transform="translate(' + x + " " + y + ") scale(" + (f ? -k : k) + " " + k + ')"><g class="pop69">' + flg96(w) + "</g></g>"; }
  SFX.tap97 = function () { bz(900, 0, 0.03, "square", 0.08); bz(450, 0.01, 0.04, "triangle", 0.2); };
  SFX.snp97 = function () { [0, 0.16].forEach(function (d) { bz(2600, d, 0.03, "square", 0.1); bz(1500, d + 0.05, 0.03, "square", 0.12); }); };
  SFX.rol97 = function () { for (var i = 0; i < 10; i++) bz(300 + i * 26, i * 0.06, 0.05, "triangle", 0.14); };
  SFX.spr97 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "highpass", 1800, 0.7, 0.3); };
  // where the finger is, in units of the picture
  function pt97(e) { var r = $("sv").getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 600 / r.width]; }
  // down, move and up on the whole picture
  function drg97(my, dn, mv, up) {
    var v = $("sv"), id = null; v.classList.add("dr97");
    v.addEventListener("pointerdown", function (e) { if (my !== run || locked() || id !== null) return; id = e.pointerId; try { v.setPointerCapture(id); } catch (x) {} dn(pt97(e)); });
    v.addEventListener("pointermove", function (e) { if (my === run && e.pointerId === id && !locked()) mv(pt97(e)); });
    ["pointerup", "pointercancel"].forEach(function (n) { v.addEventListener(n, function (e) { if (e.pointerId !== id) return; id = null; if (my === run) up(n === "pointerup" && !locked(), pt97(e)); }); });
  }
  function gma97(v) { return per80("gma", v || "stand", v ? {} : { still: 1 }); }
  function pen97() { return '<path d="M-20 -8 L22 6 M-20 8 L22 -6"' + s19(K19, 9) + '/><path d="M-20 -8 L22 6 M-20 8 L22 -6"' + s19("#C9D2E3", 4) + '/><circle cx="-27" cy="-11" r="8" fill="none"' + s19("#E5324E", 5) + '/><circle cx="-27" cy="11" r="8" fill="none"' + s19("#E5324E", 5) + "/>"; }
  /* ---------- game 1: the meadow. barn on the left, one tree in the middle, the pond on the right ---------- */
  function mea97() {
    return R30(0, 0, 600, 340, 0, "#BFE8FB") + '<circle cx="548" cy="64" r="22" fill="#FFD84D"' + s19("#E8A21B", 5) + '/><path d="M0 128 Q150 84 320 122 T600 108 V340 H0Z" fill="#A9DB8A"' + s19("#6DAA4E", 4) + '/><path d="M-6 176 Q300 158 606 176 V340 H-6Z" fill="#8FD071"' + s19("#5E9E45", 4) + "/>"
      + '<path d="M-6 214 H128 Q150 250 146 346 H-6Z" fill="#DDBE82"' + s19("#C39C58", 4) + '/><ellipse cx="300" cy="238" rx="58" ry="13" fill="#6DAE52"/>' + gAt(64, 218, 1.08, frm96()) + tre72(300, 238, 1.12) + '<path d="M600 184 Q520 190 512 240 Q506 312 600 326Z" fill="#55B4EC"' + s19("#1F78B8", 6) + '/><path d="M540 226 q9 -7 18 0 t18 0 M534 266 q9 -7 18 0 t18 0 M552 300 q9 -7 18 0"' + s19("#D6F0FF", 5) + ' fill="none"/>' + [[518, 200], [506, 316]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + " q-3 -20 -9 -30 M" + p[0] + " " + p[1] + " q2 -22 3 -36 M" + p[0] + " " + p[1] + ' q8 -16 14 -24" fill="none"' + s19("#3F8A3C", 5) + "/>"; }).join("");
  }
  function hoo97(a, b, y) { var h = "", d = b > a ? 1 : -1, x; for (x = a; (b - x) * d > 6; x += 20 * d) h += '<ellipse cx="' + x.toFixed(0) + '" cy="' + (y + 3) + '" rx="5" ry="3" fill="#4C7F38"/><ellipse cx="' + (x + 8 * d).toFixed(0) + '" cy="' + (y - 5) + '" rx="5" ry="3" fill="#4C7F38"/>'; return h; }
  /* ---------- game 2: the map from above ---------- */
  var PL97 = { farm: [92, 96], store: [508, 96], house: [92, 250], sea: [512, 254] }, AN97 = { farm: [168, 132], store: [434, 132], house: [160, 284], sea: [424, 278] };
  function map97() {
    return R30(0, 0, 600, 340, 0, "#BFE3A0") + '<path d="M196 30 H330 L318 104 H188Z M356 214 L420 188 L410 330 H342Z" fill="#F4DC8E"/><path d="M210 236 H330 L322 330 H204Z" fill="#9FD27F"/><path d="M208 46 H326 M205 62 H324 M202 78 H322 M200 94 H320"' + s19("#E3C468", 4) + "/>" + '<path d="M606 178 Q470 176 446 236 Q430 290 450 340 H606Z" fill="#F6DDA0"' + s19("#D9B263", 5) + '/><path d="M606 200 Q498 200 474 246 Q462 292 480 340 H606Z" fill="#4FAFE8"' + s19("#1F78B8", 4) + '/><path d="M506 246 q9 -7 18 0 t18 0 M544 276 q9 -7 18 0 t18 0 M500 306 q9 -7 18 0 t18 0"' + s19("#fff", 5) + ' fill="none"/>' + tre72(380, 78, 0.34) + tre72(404, 84, 0.3) + tre72(228, 180, 0.34, "#6DBE5A")
      + gAt(PL97.farm[0], 146, 0.92, frm96()) + gAt(PL97.store[0], 146, 0.92, sto96()) + gAt(PL97.house[0], 302, 0.92, hou96());
  }
  function yrn97(P, old) { var d = "M" + P.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"); return '<path d="' + d + '" fill="none"' + s19(old ? "#A81D30" : "#8E1626", old ? 5 : 9) + '/>' + (old ? "" : '<path d="' + d + '" fill="none"' + s19(RED97, 4.6) + "/>"); }
  function knt97(p) { return gAt(p[0], p[1], 1, '<circle r="9" fill="' + RED97 + '"' + s19(K19, 4) + "/>"); }
  // a soft way between two places when they are only tapped
  function wig97(a, b) { var P = [], i, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy); for (i = 0; i <= 24; i++) { var u = i / 24, s = 13 * Math.sin(u * 6.283); P.push([a[0] + dx * u - dy / l * s, a[1] + dy * u + dx / l * s]); } return P; }
  function len97(P) { var i, L = [0]; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return L; }
  // the point at the part u of the way; and the piece of the way up to there
  function at97(P, L, u) { var t = u * L[L.length - 1], i = 1; while (i < P.length - 1 && L[i] < t) i++; if (P.length < 2) return { p: P[0], i: 0, f: 0 }; var v = L[i] > L[i - 1] ? Math.max(0, Math.min(1, (t - L[i - 1]) / (L[i] - L[i - 1]))) : 0; return { p: [mix47(P[i - 1][0], P[i][0], v), mix47(P[i - 1][1], P[i][1], v)], i: i, f: P[i][0] < P[i - 1][0] }; }
  function cut97(P, L, u) { var q = at97(P, L, u); return P.slice(0, q.i).concat([q.p]); }
  /* ---------- game 3: morning on the sea; three places, each with a sleeping flamingo ---------- */
  var SX97 = { isl: 100, lig: 300, hut: 500 };
  function mor97() { return R30(0, 0, 600, 340, 0, "#F9D9C8") + '<circle cx="204" cy="132" r="32" fill="#FFF0B8"' + s19("#F7BE8E", 5) + "/>" + R30(-6, 140, 612, 200, 0, "#7FB9DC") + [166, 236, 270, 304].map(function (y, i) { return '<path d="M' + (-30 - i * 9) + " " + y + " q15 -8 30 0" + " t30 0".repeat(21) + '" fill="none"' + s19("#fff", 4) + "/>"; }).join(""); }
  function plc97(w) { return w === "lig" ? rck96(74, "#B9BDC9") + gAt(-24, -12, 0.9, lig96(0)) : w === "hut" ? rck96(74, "#F4D58B") + gAt(-22, -10, 0.94, hut96()) : rck96(74, "#F4D58B") + palm21(-26, -14, 1); }
  function flo97(o) { return gAt(0, 0, 0.56, fla96(o)); }
  function fog97(x, y, k) { return gAt(x, y, k, '<path d="M-92 20 Q-116 18 -112 -2 Q-108 -20 -84 -16 Q-76 -38 -48 -32 Q-34 -50 -8 -40 Q12 -54 34 -36 Q60 -42 70 -20 Q102 -24 106 0 Q108 20 84 20Z" fill="#F4F6FB"' + s19("#C5CFE2", 5) + '/><path d="M-70 0 q10 -10 22 -2 M-10 -14 q12 -10 24 0 M44 2 q10 -8 20 0" fill="none"' + s19("#C5CFE2", 4) + "/>"); }
  // Seal comes up out of the water, in front of the place
  function sel97(o) { return sea96(o || {}); }
  /* ---------- game 4: the evening world, 1000 wide, the ground at y = 0: farm 100, house 320, store 520, table on the beach 850 ---------- */
  var GX97 = { farm: 100, house: 318, store: 524, table: 840 };
  function eve97() {
    var i, h = R30(-200, -520, 1400, 420, 0, "#FFB36B") + '<circle cx="716" cy="-118" r="60" fill="#FFE07A"' + s19("#FF9A4A", 6) + "/>" + R30(540, -118, 700, 90, 0, "#E87A6A") + [-96, -70].map(function (y) { return '<path d="M530 ' + y + " q15 -8 30 0" + " t30 0".repeat(20) + '" fill="none"' + s19("#FFD3A0", 4) + "/>"; }).join("") + '<path d="M-200 -110 Q100 -170 360 -124 T676 -36 V60 H-200Z" fill="#8DBF6A"' + s19("#5E9E45", 5) + '/><path d="M-200 -34 H640 Q700 -20 720 200 H-200Z" fill="#7CB85E"/><path d="M640 -34 Q900 -52 1220 -38 V200 H716 Q700 -20 640 -34Z" fill="#F2C48A"' + s19("#C98A52", 5) + "/>";
    return h + gAt(GX97.farm, 0, 1.12, frm96()) + gAt(GX97.house, 0, 1.12, hou96()) + gAt(GX97.store, 0, 1.12, sto96()) ;
  }
  function lmo97(on) { return '<g transform="translate(0 0)">' + ["#FFD23F", "#FF8FB3", "#6FC0F0"].map(function (c, i) { var x = (i - 1) * 27; return R30(x - 11, -40, 22, 30, 7, on ? c : "#C9CFDD", K19, 4) + R30(x - 8, -46, 16, 7, 2, "#8A5628", K19, 3) + R30(x - 8, -11, 16, 8, 2, "#8A5628", K19, 3); }).join("") + "</g>"; }
  // the three things: k grey-brown shape on the table = it is missing
  function thi97(w, on) { return w === "cake" ? gAt(0, -2, 0.92, cak82()) : w === "drum" ? gAt(0, -4, 0.42, drm93({})) : lmo97(on); }
  var TX97 = { drum: -92, cake: 0, lamps: 92 };
  function mis97(w) { var c = "#B9793F", k = s19("#8A5628", 4); return gAt(0, 0, 1, w === "cake" ? '<path d="M-38 0 V-8 H-32 V-32 H-22 V-54 H22 V-32 H32 V-8 H38 V0Z" fill="' + c + '"' + k + "/>" : w === "drum" ? '<path d="M-42 -44 Q0 -58 42 -44 V-8 Q0 6 -42 -8Z" fill="' + c + '"' + k + "/>" : [-27, 0, 27].map(function (x) { return R30(x - 11, -44, 22, 42, 6, c, "#8A5628", 4); }).join("")) + tt9("?", 0, w === "lamps" ? -12 : -14, 34, "#fff", 800); }
  // H: what stands there, m: the thing that is missing
  function tbl97(H, m) { return tbl93(["drum", "cake", "lamps"].map(function (w) { return H.indexOf(w) >= 0 ? gAt(TX97[w], 0, 1.05, thi97(w, 1)) : w === m ? gAt(TX97[w], 0, 1.05, mis97(w)) : ""; }).join(""), 300); }
  // Monkey carries something over the head; the hands hold it
  function mon97(v, h) { return act72(v || "stand", "monkey", v ? { bare: 1, t: 0.34 } : { bare: 1, still: 1 }) + (h || ""); }
  function hld97(h) { return '<path d="M-24 -56 L-34 -112 M24 -56 L34 -112"' + s19(K19, 15) + '/><path d="M-24 -56 L-34 -112 M24 -56 L34 -112"' + s19("#A5653A", 8) + "/>" + gAt(0, -114, 1, h) + '<circle cx="-34" cy="-114" r="8" fill="#F6D2A2"' + s19(K19, 3.6) + '/><circle cx="34" cy="-114" r="8" fill="#F6D2A2"' + s19(K19, 3.6) + "/>"; }
  function plt97() { return '<ellipse cy="-6" rx="40" ry="9" fill="#fff"' + s19(K19, 4) + '/><ellipse cy="-7" rx="24" ry="4" fill="#DDE5F2"/>'; }
  function doo97() { return R30(-46, -168, 92, 168, 5, "#C98A4B", K19, 6) + R30(-37, -159, 74, 156, 3, "#2F7FD9", K19, 4) + R30(-24, -146, 48, 50, 4, "#FFF3B0", K19, 4) + '<circle cx="24" cy="-72" r="6" fill="#FFD23F"' + s19(K19, 3) + "/>"; }
