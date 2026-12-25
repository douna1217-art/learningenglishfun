  /* ===================== Too Many Frogs!, the lesson: the word columns, the places and the small S at work (shared art: id/shop.js) ===================== */
  function W44(w) { return '<b class="n44o">' + w + "</b>"; }
  function M44(w) { return '<b class="n44m">' + w + "</b>"; }
  /* ---------- the learned words stay at the side: s on the left, es on the right ---------- */
  var LS44 = { s: ["frog", "cup", "duck", "hat"], es: ["box", "fox", "bus", "dish"] }, KP44 = [0, 0], KO44 = [0, 0]; // KO44: the first words of this scene (the side shows only what this scene teaches)
  function slt44(g, i) { return g === "s" ? [46, 26 + (i - KO44[0]) * 37] : [54, 26 + (i - KO44[1]) * 37]; }
  function kpc44(g, w) { return wcd44(w, g, { fs: 21.5, w: g === "s" ? 82 : 94 }); }
  function col44(a, b) { var g = b > KO44[1] ? "es" : "s", o = KO44[g === "s" ? 0 : 1], n = (g === "s" ? a : b) - o, h, i; if (n <= 0) return ""; h = R30(2, 2, g === "s" ? 90 : 104, 10 + n * 37, 8, "#D9A86A", "#8A5A2E", 5); for (i = o; i < o + n; i++) { var p = slt44(g, i); h += gAt(p[0], p[1], 1, kpc44(g, LS44[g][i])); } return h; }
  function fly44(g, i, x, y) { var id = "gt44" + g + i, p = slt44(g, i); add22('<g id="' + id + '"></g>'); SFX.whoosh(); tw33(800, function (u) { var e = es33(u); setG(id, gAt(x + (p[0] - x) * e, y + (p[1] - y) * e, 1.8 - 0.8 * e, kpc44(g, LS44[g][i]))); }, function () { SFX.ding(); sparkle(p[0], p[1], true); }); }
  function fl44(key, w, g, i, x, y, nth, plus) { at33(key, w, function () { fly44(g, i, x, y); }, nth || 1, plus == null ? 900 : plus); }
  // all words of one ending with their pictures, one after the other as they are read
  function all44(key, g, bg, o) { var L = LS44[g], N = { frog: 3, cup: 2, duck: 3, hat: 2, box: 2, fox: 3, bus: 2, dish: 4 }; o = o || {}; sc33({ w: bg, cast: o.cast, grp: L.map(function (w, i) { return '<g id="al' + i + '"></g>'; }).join("") }); L.forEach(function (w, i) { at33(key, w + g, function () { var n = N[w], x = 292 + (i % 2) * 208, y = 112 + (i > 1 ? 150 : 0); setG("al" + i, '<g class="pop28">' + gAt(x, y, Math.min(1, 176 / (n * WD44[w])) * (w === "dish" ? 1.5 : 1), row44(w, n, { pile: w === "dish" })) + gAt(x, y + 26, 1, wcd44(w, g, { fs: 29 })) + "</g>"); SFX.pop(); }, 1, -200); }); }
  /* ---------- the small S beside a word: it sits right behind the card ---------- */
  function sna44(x, y, s, o) { return '<g id="sn">' + gAt(x, y, s, snake27(o || {})) + "</g>"; }
  function run44(x0, x1, y, s, ms, end, o) { tw33(ms, function (u) { setG("sn", gAt(x0 + (x1 - x0) * u, y - Math.abs(Math.sin(u * 15)) * 14, s, snake27(o || {}))); }, end); }
  /* ---------- the places ---------- */
  function mic44() { return '<path d="M0 0 L10 -30"' + s19("#1E2A4A", 8) + '/><circle cx="12" cy="-38" r="11" fill="#5B6B86"' + s19("#1E2A4A", 4) + "/>"; }
  function nws44(o) { return sc33({ w: frt44({ t: o.t || 8, open: o.open }), grp: '<g id="fl"></g>', cast: kim33(76, 324, 1.35, o.arm || "", o.face || "") + gAt(112, 276, 1, mic44()), act: o.act, ui: R30(0, 0, 118, 32, 0, "#D91E3A") + tt9("NEWS", 58, 24, 25, "#fff", 800) + (o.ui || ""), its: o.its }); }
  function cam44(h) { return R30(0, 0, 600, 330, 0, "#1B2A3F") + '<path d="M190 250 H590 V330 H190Z" fill="#101B2B"/>' + (h || "") + [[196, 14, 1, 1], [586, 14, -1, 1], [196, 316, 1, -1], [586, 316, -1, -1]].map(function (q) { return '<path d="M' + q[0] + " " + (q[1] + 26 * q[3]) + " V" + q[1] + " H" + (q[0] + 26 * q[2]) + '" fill="none"' + s19("#fff", 5) + "/>"; }).join("") + '<circle cx="520" cy="34" r="8" fill="#E5533D"/>' + tt9("REC", 552, 42, 22, "#fff", 800); }
  function tab44(x) { return R30(x - 120, 262, 240, 16, 4, "#8A5A34", "#33200F", 4) + '<path d="M' + (x - 100) + " 278 V322 M" + (x + 100) + ' 278 V322"' + s19("#33200F", 9) + "/>"; }
  function par44() { var h = lwn39(), i; for (i = 0; i < 13; i++) h += '<path d="M' + i * 48 + " 8 h40 l-20 28Z" + '" fill="' + ["#E5533D", "#FFD84D", "#4C8DF0", "#5DB85A"][i % 4] + '"' + s19("#1E2A4A", 3) + "/>"; return h + '<path d="M0 250 H600 V330 H0Z" fill="#C9D2E0"/><path d="M0 250 H600"' + s19("#5B6B86", 5) + "/>"; }
  function rad44(h) { return R30(0, 0, 600, 330, 0, "#24526B") + '<path d="M0 276 H600 V330 H0Z" fill="#8A5A34"/><path d="M0 276 H600"' + s19("#33200F", 6) + "/>" + R30(330, 10, 118, 34, 8, "#D91E3A", "#7A0E22", 4) + tt9("ON AIR", 389, 36, 26, "#fff", 800) + (h || ""); }
  function stg44(h) { var s = R30(0, 0, 600, 330, 0, "#2A1458"), i; for (i = 0; i < 4; i++) s += '<path d="M' + (230 + i * 100) + " 0 l-60 270 h120Z" + '" fill="' + ["#3E2280", "#4A2A94"][i % 2] + '"/>'; for (i = 0; i < 12; i++) s += '<circle cx="' + (25 + i * 50) + '" cy="12" r="7" fill="' + ["#FFD84D", "#FF7A9C", "#7FC4F0"][i % 3] + '"/>'; return s + '<path d="M0 268 H600 V330 H0Z" fill="#8A4FD0"/><path d="M0 268 H600"' + s19("#FFD84D", 6) + "/>" + (h || ""); }
  function shw44(o) { // the mystery box; o.in: what comes out
    var h = R30(0, 0, 600, 330, 0, "#0E6A5A"), i; for (i = 0; i < 9; i++) h += '<path d="M390 -20 L' + (-210 + i * 150) + " 340 L" + (-140 + i * 150) + ' 340Z" fill="#138773"/>'; return h + '<path d="M0 286 H600 V330 H0Z" fill="#0A3F36"/><path d="M0 286 H600"' + s19("#FFD84D", 6) + "/>";
  }
  function big44(op) { return (op ? '<path d="M-74 -96 L-116 -132 H-30 L0 -96 L30 -132 H116 L74 -96Z" fill="#B98CF0"' + s19("#3D2585", 5) + "/>" : R30(-82, -112, 164, 22, 4, "#B98CF0", "#3D2585", 5)) + R30(-74, -94, 148, 94, 4, "#8C5BD9", "#3D2585", 5) + tt9("?", 0, -24, 70, "#FFD84D", 800); }
  /* ---------- single letters and claps ---------- */
  function ltb44(c, x, y, on) { return gAt(x, y, 1, R30(-30, -36, 60, 70, 10, on ? K44.more[2] : "#fff", on ? K44.more[0] : "#5B6B86", 5) + tt9(c, 0, 14, 46, on ? "#0F8A4E" : K19, 800)); }
  function clp44(x, y) { return gAt(x, y, 1, '<path d="M-20 -26 l-10 -12 M0 -32 V-48 M20 -26 l10 -12"' + s19("#FFD84D", 6) + '/><path d="M-26 22 Q-34 -14 -8 -20 L4 14Z" fill="#F6C9A0"' + s19("#5A3410", 4) + '/><path d="M26 22 Q34 -14 8 -20 L-4 14Z" fill="#FFDDBB"' + s19("#5A3410", 4) + "/>"); }
  function end44(w, e, fs) { return '<text text-anchor="middle" y="' + fs * 0.34 + '" font-size="' + fs + '" font-weight="800" style="font-family:Fredoka,sans-serif" fill="' + K19 + '">' + w.slice(0, -e) + '<tspan fill="#D91E3A">' + w.slice(-e) + "</tspan></text>"; }
  function hsc44(w, e, fs) { return R30(-wd20(w, fs) / 2 - 16, -fs * 0.78, wd20(w, fs) + 32, fs * 1.55, 12, "#fff", "#5B6B86", 5) + end44(w, e, fs); }
  // a choice of words in a column on the right of the board
  function wch44(L, i, o) { o = o || {}; return gAt(o.x || 494, (o.y || 90) + i * (o.dy || 74), 1, wcd44(L[i][0], L[i][1], { fs: 38, plain: 1, w: o.w || 180 })); }
  // the question "s or es?": two endings under the word
  function sfx44(i) { return gAt(320 + i * 140, 146, 1, R30(-52, -34, 104, 66, 12, "#fff", "#5B6B86", 5) + tt9(["s", "es"][i], 0, 14, 48, K19, 800)); }
  function SES44(key, w, n, en, zh, ok, okzh, no, g, slot) {
    var a = g === "es" ? 1 : 0, nos = [null, null]; nos[1 - a] = no;
    return PIC29(key, 2, a, sfx44, function () { sc33({ w: stg44(), cast: kim33(76, 324, 1.2), grp: '<g id="pc">' + gAt(390, 314, 1, thg44(w)) + "</g>", ui: '<g id="wd">' + gAt(390, 66, 1, wcd44(w, "", { fs: 54 })) + "</g>" }); }, en, zh, ok, okzh, nos, { hint: "Tap s or es <small>点 s 或 es</small>", bad: function (i) { SFX.boing(); $("p" + i).firstChild.innerHTML = '<g class="ftr44">' + sfx44(i) + "</g>"; return 900; }, back: function (i) { $("p" + i).firstChild.innerHTML = sfx44(i); }, good: function () { return 200; }, onOk: function () { setG("its", ""); setG("wd", gAt(390, 66, 1, '<g class="pop28">' + wcd44(w, g, { fs: 54 }) + "</g>")); setG("pc", gAt(390, 300, Math.min(1.1, 380 / (n * WD44[w])), '<g class="pop28">' + row44(w, n) + "</g>")); SFX.chime(); sparkle(390, 66, true); if (slot != null) lt33(function () { fly44(g, slot, 390, 66); }, 1300); H9(key + "ok", 2600); } });
  }
  /* ---------- the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38 tmap39 tmap40 tmap44" id="poster"></div>'); post44(); }
  function post44() {
    function im(h) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(h) + "</svg>"; }
    function row(n, t, zh, pic, mn, ex, k) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + K44[k][0] + ';background:#fff"><div class="pn" style="color:' + K44[k][1] + '">' + t + '<small style="color:#1E2A4A">' + zh + "</small></div>" + im(pic) + '<div class="pt"><span class="mn">' + mn + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function m(w, g) { return '<b class="px35 n44m">' + w + (g === "es" ? '<span style="color:#7A3FD0">e</span>' : "") + '<span style="color:#0F8A4E">s</span></b> '; }
    function o(w) { return '<b class="px35 n44o">' + w + "</b> "; }
    var ic = '<svg viewBox="-60 -110 120 116">' + pic38("frog", {}) + "</svg>";
    $("poster").innerHTML = '<div class="zhead">' + ic + "ONE OR MORE?" + ic + "</div>" + row(1, "singular noun", "\u5355\u6570\u540d\u8bcd", gAt(150, 142, 1.3, pic38("frog", {})), "only one", o("frog") + o("box"), "one") + row(2, "plural noun", "\u590d\u6570\u540d\u8bcd", gAt(150, 142, 1.05, row44("frog", 3)), "more than one", m("frog", "s") + m("box", "es"), "more") + row(3, "add s", "\u52a0 s", gAt(150, 142, 1.25, row44("hat", 2)), "most nouns", m("hat", "s") + m("cup", "s"), "more") + row(4, "add es", "\u52a0 es", gAt(150, 142, 1.1, row44("fox", 2)), "after s, x, sh, ch", m("fox", "es") + m("dish", "es"), "more"); SFX.ding();
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(shp44({ f: 0.55, v: 5 }) + gAt(300, 150, 1.05, wcd44("frog", "s", { fs: 62 })) + gAt(460, 208, 1.15, snake27({ face: "o" }))) + "</svg>"; }
  function lab44() { return R30(0, 0, 600, 330, 0, "#D8F1EE") + '<path d="M0 268 H600 V330 H0Z" fill="#9FCFC8"/><path d="M0 268 H600"' + s19("#3E7A72", 5) + '/>' + R30(110, 20, 74, 54, 6, "#24526B", "#33425E", 5) + '<path d="M118 48 h14 l7 -16 l10 32 l8 -16 h18" fill="none"' + s19("#7FE0B0", 4) + "/>"; }
