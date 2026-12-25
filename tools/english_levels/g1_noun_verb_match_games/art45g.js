  /* ---------- pictures for the four games of One Chair or Ten? ---------- */
  function tim45(g, r) { return 7 + (g * 4 + r) * 3.6 / 60; } // the clock runs from seven to almost eight
  function ck45(g, r) { return gAt(558, 42, 0.92, clk44(tim45(g, r))); }
  // cats and dogs jump on four legs, seen from the side
  var ac45 = act45; act45 = function (w, v, o) { o = o || {}; if (!pet46(w) || v !== "jump") return ac45(w, v, o); return o.still ? qud46(w, {}) : '<g class="jmp45"' + (o.i ? ' style="animation-delay:-' + (o.i * 0.17).toFixed(2) + 's"' : "") + ">" + qud46(w, { run: 1 }) + "</g>"; };
  // the same drawing in the dark: every colour goes halfway to night blue
  function dim45(h, k) {
    k = k || 0.5; var N = [27, 27, 69];
    return h.replace(/"#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})"/g, function (m, c) { if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2]; return '"#' + [0, 1, 2].map(function (i) { var v = Math.round(parseInt(c.substr(i * 2, 2), 16) * (1 - k) + (N[i] + 28) * k); return (v < 16 ? "0" : "") + v.toString(16); }).join("") + '"'; });
  }
  // a way made of points; at(s): place and angle after s units
  function way45(P) {
    var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    return { P: P, L: L[L.length - 1], d: "M" + P.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"),
      at: function (s) { s = Math.max(0, Math.min(L[L.length - 1] - 0.01, s)); var a = 0, b = L.length - 1, m; while (b - a > 1) { m = (a + b) >> 1; if (L[m] <= s) a = m; else b = m; } var q = (s - L[a]) / Math.max(0.001, L[b] - L[a]); return [P[a][0] + (P[b][0] - P[a][0]) * q, P[a][1] + (P[b][1] - P[a][1]) * q, Math.atan2(P[b][1] - P[a][1], P[b][0] - P[a][0]) * 57.296]; } };
  }
  function bez45(P, a, b, c, d) { for (var i = 1; i <= 24; i++) { var t = i / 24, m = 1 - t; P.push([0, 1].map(function (k) { return m * m * m * a[k] + 3 * m * m * t * b[k] + 3 * m * t * t * c[k] + t * t * t * d[k]; })); } }
  function lop45(P, x, y, r) { for (var i = 1; i <= 48; i++) { var t = i / 48 * 6.2832; P.push([x + r * Math.sin(t), y - r + r * Math.cos(t)]); } }

  /* ---- game 1: the way from the toy box to the theatre ---- */
  var FL45 = 214, KC45 = [["#FFD84D", "#8A5A08"], ["#7FD6E8", "#17566B"]];
  function key45(t, i) { var c = KC45[i]; return '<path d="M48 0 H98 M76 0 V18 M92 0 V18"' + s19(c[1], 17) + '/><path d="M48 0 H98 M76 0 V18 M92 0 V18"' + s19(c[0], 8) + "/>" + R30(-78, -31, 138, 62, 30, c[0], c[1], 5) + R30(-64, -21, 110, 42, 20, "#fff", c[1], 3) + tt9(t, -9, 11, 32, K19, 800); }
  function wky45(on) { return gAt(-26, -46, 1, '<path d="M0 0 H-18"' + s19("#8A5A08", 11) + '/><path d="M0 0 H-18"' + s19("#FFD84D", 5) + "/>" + gAt(-26, 0, 1, '<g class="' + (on ? "trn45" : "") + '"><circle cy="-11" r="9" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><circle cy="11" r="9" fill="#FFD84D"' + s19("#8A5A08", 4) + "/></g>")); }
  // a wind-up toy, looks to the right. m: "" stands, "run", "act"
  function toy45(w, v, m, i) { return (w === "dog" ? "" : wky45(m)) + (m === "act" ? act45(w, v, { i: i }) : w === "frog" || w === "pig" ? (m === "run" ? '<g class="run45">' : "<g>") + pic38(w, m === "o" ? { face: "o" } : {}) + "</g>" : m === "run" ? act45(w, "run", { i: i }) : side21(w, m === "o" ? { face: "o" } : {})) + (w === "dog" ? '<g transform="translate(-14 -56) rotate(90)">' + wky45(m).replace("translate(-26 -46)", "translate(0 0)") + "</g>" : ""); }
  function snd45(u) { var c = "#F2CF7E", k = "#A87A2A", x, h = ""; for (x = -95; x < 90; x += 38) h += R30(x, -118, 38, 20, 3, c, k, 4); return h + R30(-64, -158, 34, 60, 3, c, k, 4) + R30(30, -158, 34, 60, 3, c, k, 4) + '<path d="M-47 -158 V-186 L-22 -176 L-47 -167 M47 -158 V-186 L72 -176 L47 -167" fill="#E5533D"' + s19("#5A3410", 4) + "/>" + R30(-95, -104, 190, 104, 3, c, k, 4) + [[-66, -84], [-10, -88], [52, -82], [22, -92]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + k + '"/>'; }).join("") + (u > 0.02 ? R30(-97, -80, 194 * u, 81, 6, "#6E4A1E", "#4A2A10", 4) : ""); }
  function bks45g() { var B = function (x, y, c, k, h) { return gAt(x, y, 1, R30(-31, -52, 62, 52, 6, c, k, 5) + h); }; return B(-32, 0, "#4C8CE8", "#1D3F8A", '<circle cy="-26" r="13" fill="#fff"/>') + B(32, 0, "#5DB85A", "#1F6B34", star31(0, -25, 17, "#FFD84D", "#8A5A08")) + B(0, -52, "#E5533D", "#7A1D10", '<path d="M-13 -14 H13 L0 -38Z" fill="#fff"/>'); }
  function tub45() { return '<path d="M-112 -10 H112 V8 Q112 42 80 42 H-80 Q-112 42 -112 8Z" fill="#fff"' + s19("#5B6B86", 5) + '/><path d="M-100 -6 q12 -9 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V10 Q100 32 78 32 H-78 Q-100 32 -100 10Z" fill="#5FB4EE"' + s19("#2F7FC0", 3) + "/>"; }
  function hol45() { return '<path d="M-68 -3 H68 V28 Q60 40 0 40 Q-60 40 -68 28Z" fill="#2B2230"' + s19("#14101A", 4) + "/>" + [-84, 84].map(function (x) { return gAt(x, 0, 1, '<path d="M-10 0 L0 -34 L10 0Z" fill="#FF8A2E"' + s19("#7A3008", 4) + '/><path d="M-5 -13 H5"' + s19("#fff", 5) + "/>"); }).join(""); }
  function scr45(r) { // one screen of the way: play room, bathroom, garden, street, theatre
    var fl = function (c, k) { return '<path d="M0 ' + FL45 + ' H602 V330 H0Z" fill="' + c + '"/><path d="M0 ' + FL45 + ' H602"' + s19(k, 5) + "/>"; }, i, h = "";
    if (r === 0) return R30(0, 0, 602, 330, 0, "#FFE3C2") + gAt(166, 0, 1, R30(40, 70, 120, 90, 6, "#2A3A78", "#8A5A08", 6) + '<circle cx="124" cy="98" r="13" fill="#FFF3B0"/><path d="M100 70 V160 M40 115 H160"' + s19("#8A5A08", 5) + "/>") + R30(470, 146, 100, 68, 6, "#C77B3A", "#5A2E0C", 5) + tt9("TOYS", 520, 189, 26, "#FFF6E0", 800) + fl("#D9A877", "#8A5A2E");
    if (r === 1) { for (i = 0; i < 30; i++) h += R30(8 + (i % 10) * 60, 70 + Math.floor(i / 10) * 48, 50, 38, 4, i % 4 ? "#CFEAF5" : "#A9D8EC"); return R30(0, 0, 602, 330, 0, "#EAF7FC") + h + fl("#9FC3D6", "#4F7F98"); }
    if (r === 2) return R30(0, 0, 602, 330, 0, "#F7B98A") + '<circle cx="90" cy="150" r="34" fill="#FFE27A"/><path d="M0 ' + (FL45 - 34) + " Q140 " + (FL45 - 92) + " 300 " + (FL45 - 34) + " T602 " + (FL45 - 34) + " V" + FL45 + ' H0Z" fill="#6FAE63"/>' + fl("#8FCB78", "#4C8A44");
    if (r === 3) { for (i = 0; i < 4; i++) h += R30(16 + i * 152, 74 + (i % 2) * 24, 112, FL45 - 74 - (i % 2) * 24, 4, ["#C98A6B", "#8C97B8", "#B98AC0", "#7FA9A0"][i], "#33345E", 4) + [0, 1, 2, 3].map(function (z) { return R30(32 + i * 152 + (z % 2) * 48, 90 + (i % 2) * 24 + (z > 1 ? 44 : 0), 30, 28, 3, z === i ? "#33345E" : "#FFE98A", "#33345E", 3); }).join(""); return R30(0, 0, 602, 330, 0, "#4A4A8C") + h + fl("#7C829C", "#4A4F68"); }
    return tht45({ t: 7.24 });
  }

  /* ---- game 2: the dark stage ---- */
  var SL45 = [[140, 172], [460, 172], [140, 300], [460, 300]], NG45 = ["#15153A", "#1D1D4C", "#262661", "#303076"];
  function drk45(r, on, lit) { // on: the lit place; lit: how many lamps are on already
    var h = R30(0, 0, 600, 330, 0, NG45[r]), i, p;
    if (on != null) { p = SL45[on]; h += '<path d="M292 88 H308 L' + (p[0] + 118) + " " + p[1] + " L" + (p[0] - 118) + " " + p[1] + 'Z" fill="#FFF0A8"/>'; if (p[0] < 300) h += '<path d="M292 88 L' + (p[0] - 118) + " " + (p[1] - 90) + " V" + p[1] + " H" + (p[0] + 118) + ' Z" fill="#FFF0A8"/>'; else h += '<path d="M308 88 L' + (p[0] + 118) + " " + (p[1] - 90) + " V" + p[1] + " H" + (p[0] - 118) + ' Z" fill="#FFF0A8"/>'; }
    h += SL45.map(function (q, k) { return R30(q[0] - 122, q[1], 244, 13, 5, k === on ? "#FFD84D" : "#4B4B8C", k === on ? "#8A5A08" : "#0C0C26", 4); }).join("");
    h += gAt(300, 78, 1, '<path d="M0 -12 V-30"' + s19("#8A8AC0", 5) + '/><path d="M-15 -12 H15 L20 12 H-20Z" fill="#8A8AC0"' + s19("#0C0C26", 4) + '/><ellipse cy="13" rx="17" ry="6" fill="' + (on == null ? "#4B4B8C" : "#FFF6C8") + '"' + s19("#0C0C26", 3) + "/>");
    for (i = 0; i < 4; i++) h += '<circle cx="' + (24 + i * 21) + '" cy="84" r="8" fill="' + (i < lit ? "#FFD84D" : "#3A3A70") + '"' + s19("#0C0C26", 3) + "/>";
    return h;
  }
  function gr2p45(p, o) { // [animal, action, number]
    o = o || {}; var g = p[2] === 1 ? 1 : p[1] === "dig" ? 0.78 : p[1] === "bark" ? 0.95 : 1.02, z = p[2] > 1 && pet46(p[0]) ? 0.54 : 0.62, i, h = "";
    if (o.wave) { for (i = 0; i < p[2]; i++) h += gAt((i - (p[2] - 1) / 2) * (pet46(p[0]) ? 118 : 104), 0, 1, pic38(p[0], { arm: "up", face: "o" })); } else h = grp45(p[0], p[1], p[2], { gap: g });
    h = gAt(p[1] === "dig" && !o.wave ? -22 : 0, 0, z, h); return p[1] === "run" && !o.wave && !o.still ? '<g class="rng45' + (p[2] > 1 ? " b" : "") + '">' + h + "</g>" : h;
  }

  /* ---- game 3: the water slide ---- */
  var WY45 = null; function sli45() { if (WY45) return WY45; var P = [[40, 88], [92, 90]]; bez45(P, [92, 90], [150, 92], [150, 182], [222, 184]); lop45(P, 222, 184, 45); bez45(P, [222, 184], [270, 184], [270, 142], [306, 142]); bez45(P, [306, 142], [342, 142], [342, 204], [396, 204]); lop45(P, 396, 204, 45); bez45(P, [396, 204], [430, 204], [444, 196], [462, 186]); return (WY45 = way45(P)); }
  function pol45(r) {
    var W = sli45(), c = [["#FF9A5C", "#9A3C0A"], ["#FFD84D", "#8A5A08"], ["#C98AE8", "#5A2280"], ["#7FD68A", "#1F6B34"]][r];
    return sky39({}).replace(/<circle cx="534"[^>]*>/, "") + '<rect y="196" width="600" height="134" fill="#9ADB86"/><path d="M0 196 H600"' + s19("#5C9A4A", 4) + "/>" + '<path d="M38 92 V262 M86 92 V262 M38 130 H86 M38 164 H86 M38 198 H86 M38 232 H86"' + s19("#5B6B86", 7) + "/>" + R30(24, 84, 70, 12, 4, "#8FA3C0", "#33425E", 4) +
      '<path d="M222 190 V226 M306 148 V214 M396 210 V240"' + s19("#5B6B86", 8) + '/><path d="' + W.d + '" fill="none"' + s19(c[1], 21) + '/><path d="' + W.d + '" fill="none"' + s19(c[0], 14) + '/><path d="' + W.d + '" fill="none"' + s19("#BFE8FF", 5) + "/>" +
      '<ellipse cx="518" cy="274" rx="84" ry="44" fill="#4FA9E6"' + s19("#fff", 9) + '/><ellipse cx="518" cy="274" rx="88" ry="48" fill="none"' + s19("#2F6F9E", 4) + '/><path d="M464 262 q12 -8 24 0 t24 0 M516 296 q12 -8 24 0 t24 0"' + s19("#DDF4FF", 4) + ' fill="none"/>';
  }
  function who45(t) { return { "He": ["Dad"], "We": ["Kim", "Mia", "You"], "The duck": ["duck"], "The ducks": ["duck", "duck", "duck"], "The pig": ["pig"], "The pigs": ["pig", "pig", "pig"] }[t]; }
  function rng45(t) { return '<ellipse cy="-14" rx="42" ry="20" fill="#FF6F91"' + s19("#8A1638", 5) + '/><ellipse cy="-24" rx="22" ry="6" fill="#BFE8FF"' + s19("#8A1638", 4) + "/>" + (t ? tt9(t, 0, 2, 19, "#fff", 800) : '<path d="M-36 -8 l12 8 M24 0 l12 -8"' + s19("#fff", 6) + "/>"); }
  function pul45(w, o) { return /^(Dad|Kim|Mia)$/.test(w) ? person17(w, o || {}) : pic38(w, o || {}); }
  function rid45(w, o) { if (w === "You") return rng45("You"); return gAt(0, 12, 1, pul45(w, o)) + '<path d="M-42 -14 A42 20 0 0 0 42 -14 L24 -17 A24 9 0 0 1 -24 -17Z" fill="#FF6F91"' + s19("#8A1638", 5) + "/>"; }
  function wai45(t, o) { var W = who45(t), g = W.length === 1 ? 0 : W[0] === "Kim" ? 86 : 98; return W.map(function (w, i) { return gAt((i - (W.length - 1) / 2) * g, 0, 1, w === "You" ? gAt(4, -5, 1.12, rng45("You")) : pul45(w, o)); }).join(""); }
  function drp45(L) { return L.map(function (p) { return '<path class="drp45" style="animation-delay:-' + (p[0] % 7) / 10 + 's" d="M' + p[0] + " " + p[1] + ' q-9 14 0 18 q9 -4 0 -18Z" fill="#5FB4EE"' + s19("#1F6FA8", 3) + "/>"; }).join(""); }

  /* ---- game 4: the coaster ---- */
  function trk45(k) { var P = [[-90, 262]], r = k > 2 ? 58 : 74, i, x; for (i = 0; i < k; i++) { x = 600 * (i + 0.5) / k; var x0 = P[P.length - 1][0], g = x - x0; var m = x0 + g / 2, ym = i ? 234 : 262; bez45(P, [x0, 262], [x0 + g * 0.25, 262], [m - g * 0.2, ym], [m, ym]); bez45(P, [m, ym], [m + g * 0.2, ym], [x - g * 0.25, 262], [x, 262]); lop45(P, x, 262, r); } var e = P[P.length - 1][0]; bez45(P, [e, 262], [e + 60, 262], [600, 262], [700, 262]); return way45(P); }
  function cst45(k, last) {
    var W = trk45(k), i, h = ""; for (i = 0; i < 12; i++) h += '<path d="M' + (25 + i * 50) + ' 262 V300"' + s19("#8A5A2E", 6) + "/>";
    return R30(0, 0, 600, 330, 0, ["#8FC7EE", "#A9B4E4", "#7E83C8", "#1E2A5A"][k - 1]) + '<path d="M0 230 Q150 180 300 230 T600 226 V330 H0Z" fill="' + ["#7CC46C", "#6BB062", "#4F9058", "#35704A"][k - 1] + '"/><path d="M0 296 H600 V330 H0Z" fill="#6E8F5A"/>' + (last ? '<path d="M300 240 Q360 128 410 128 H566 Q590 128 600 134 V300 H300Z" fill="#35704A"/>' + gAt(396, 36, 0.32, tht45({ t: 7.95, open: 1 })) : "") + h + '<path d="' + W.d + '" fill="none"' + s19("#5A1E1A", 13) + '/><path d="' + W.d + '" fill="none"' + s19("#FFD84D", 6) + "/>";
  }
  function car45(h, c) { return gAt(0, -8, 0.42, h) + '<path d="M-24 -26 H24 L20 -6 H-20Z" fill="' + c + '"' + s19(K19, 4) + '/><circle cx="-12" cy="-5" r="6" fill="#33323F"' + s19(K19, 2) + '/><circle cx="12" cy="-5" r="6" fill="#33323F"' + s19(K19, 2) + "/>"; }
  function sta45(r) { return R30(0, 0, 600, 330, 0, ["#BDE6FF", "#CFD6F6", "#AEB2E6", "#6E70B8"][r]) + '<path d="M0 282 H600 V330 H0Z" fill="#8A6A4A"/><path d="M0 298 H600 M0 314 H600"' + s19("#C9CFDC", 6) + "/>" + R30(-6, 268, 116, 62, 5, "#D9A25F", "#5A3410", 5) + '<path d="M-6 284 H110"' + s19("#FFD84D", 6) + "/>" + R30(118, 12, 372, 172, 12, "#8A5A08") + R30(126, 20, 356, 156, 8, "#E9F8E4", "#5A3410", 4) + '<path d="M128 148 H480 V174 H128Z" fill="#9ADB86"/>'; }
  // the sentence as a train; q.sn / q.sv: the s that sits already
  function trn45(it, full) { var q = { n: "The " + it.w, ns: full && it.n > 1 ? 1 : 0, v: it.v, vs: full && it.n === 1 ? 1 : 0 }, T = txt45(q, 42, full ? {} : { gap: "nv" }), W = T.w + 46, i, w = ""; for (i = 0; i < 4; i++) w += '<circle cx="' + (-W / 2 + 34 + i * (W - 68) / 3) + '" cy="44" r="13" fill="#33323F"' + s19("#C9CFDC", 4) + "/>"; return w + gAt(W / 2 + 34, 0, 1, '<path d="M-36 34 H-24"' + s19(K19, 7) + "/>" + R30(-24, -34, 52, 74, 9, "#E5533D", "#7A1D10", 5) + R30(-14, -24, 32, 28, 5, "#BDE6FF", "#7A1D10", 4) + '<circle cx="2" cy="44" r="13" fill="#33323F"' + s19("#C9CFDC", 4) + '/><circle cx="28" cy="22" r="7" fill="#FFF3B0"' + s19("#7A1D10", 3) + "/>") + snt45(q, full ? { fs: 42, w: W } : { fs: 42, gap: "nv", w: W }); }
  function wid45(it) { return txt45({ n: "The " + it.w, v: it.v }, 42, { gap: "nv" }).w + 46; }
  function sea45(it) { var fs = 42, a = wd20("The", fs) + fs * 0.28 + wd20(it.w, fs) + 3 + fs * 0.45, b = a + fs * 0.45 + fs * 0.3 + wd20(it.v, fs) + 3 + fs * 0.45, w = b + fs * 0.45 + wd20(".", fs); return [a - w / 2, b - w / 2]; }
