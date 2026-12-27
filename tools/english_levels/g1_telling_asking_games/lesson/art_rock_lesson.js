  /* ---------- lesson pictures of level g1-19 ---------- */
  function L63(w, k) { return '<b class="ar57" style="color:' + PR63[k || "verb"][0] + '">' + w + "</b>"; }
  function PL63(t, x, y, k, o) { return gAt(x, y, 1, pop59(pl63(t, k, o || {}))); }
  function CR63(h) { return R30(0, 0, 600, 330, 0, "#FFF8E8") + (h || ""); }
  // a speech bubble with its tail to (tx, ty)
  function bub63(t, x, y, tx, ty, fs, c) { fs = fs || 34; var w = wd20(t, fs) + 46, d = ty > y ? 1 : -1; return pop59('<path d="M' + (x - 14) + " " + (y + d * 22) + " L" + tx + " " + ty + " L" + (x + 18) + " " + (y + d * 22) + 'Z" fill="#fff"' + s19(c || K19, 5) + "/>" + R30(x - w / 2, y - 31, w, 62, 26, "#fff", c || K19, 5) + '<path d="M' + (x - 10) + " " + (y + d * 22) + " H" + (x + 14) + '" stroke="#fff" stroke-width="14"/>' + tt9(t, x, y + fs * 0.35, fs, K19, 800)); }
  // a sentence on a plain card that a child can tap (no colour before the answer)
  function sen63(t, w) { var fs = Math.min(32, (w - 28) / wd20(t, 1)); return R30(-w / 2, -32, w, 64, 14, "#fff", "#5B6B86", 5) + tt9(t, 0, fs * 0.35, fs, K19, 800); }
  function bar63(n) { return R30(150, 8, 300, 34, 17, "#1D3F7A", "#14305F", 4) + row63(n, 12, 170, 25, 23.6, 0.72); }
  function pk63(o, more) { o = o || {}; return prk63({ t: o.t, pud: o.t !== "night" && o.t !== "fog" }) + gAt(300, 304, 1.08, rok63(o)) + (more || ""); }
  function gma63(x, k, o) { return gAt(x, 312, k, gma30(o || { c: "purple" })); }
  function blt63(x, k) { return gAt(x, 312, k, np23(prof(0, 0, 1))); }
  function mia63(x, k, o) { return gAt(x, 312, k, mia35(0, 0, 1, o || {})); }
  /* the slide show: dark room, screen, the heads of the audience */
  function sld63(h, o) { o = o || {}; var i, s = R30(0, 0, 600, 330, 0, "#23264A") + R30(110, 14, 380, 226, 10, "#fff", "#8C96C0", 8) + '<svg x="118" y="22" width="364" height="210" viewBox="0 0 600 346" preserveAspectRatio="xMidYMid slice">' + (h || R30(0, 0, 600, 346, 0, "#FFF8E8")) + "</svg>"; for (i = 0; i < 6; i++) if (i !== 5) s += '<circle cx="' + (150 + i * 62) + '" cy="322" r="24" fill="#14162E"/>' + (o.zz && i % 2 === 0 ? '<g class="bob30">' + tt9("Z", 166 + i * 62, 286, 26, "#fff", 800) + "</g>" : ""); return s + gAt(548, 320, 0.86, np23(prof(0, 0, 1))) + (o.no ? "" : gAt(504, 262, 1, R30(-15, -11, 30, 22, 7, "#E5324E", "#8E1230", 4) + '<circle r="4.500" fill="#fff"/>')); }
  var PX63 = {
    small: function () { return prk63({ notree: 1 }) + tree63(150, 312, 2) + gAt(360, 306, 0.5, rok63({ of: 0, win: "?" })) + tree63(560, 296, 1.7); },
    shut: function () { return R30(0, 0, 600, 346, 0, "#4A90E2") + '<path d="M210 346 V130 Q210 60 300 60 Q390 60 390 130 V346Z" fill="#8CC0F5"' + s19("#1D3F7A", 12) + '/><circle cx="350" cy="220" r="13" fill="#FFD84D"' + s19("#7A4A08", 6) + '/><path d="M250 130 Q256 96 296 92" fill="none"' + s19("#DCEEFF", 9) + "/>"; },
    round: function () { return R30(0, 0, 600, 346, 0, "#4A90E2") + '<circle cx="300" cy="172" r="112" fill="#FFF3B0"' + s19("#DCE6F2", 30) + '/><circle cx="300" cy="172" r="129" fill="none"' + s19("#1D3F7A", 7) + "/>" + gAt(292, 212, 1.7, qm63(1, "#E08A00")); },
    blue: function () { return prk63({ notree: 1 }) + gAt(300, 330, 1.35, rok63({ of: 0, win: "?" })); },
    lamps: function () { return prk63({ t: "night", notree: 1 }) + lan63("#E5324E", "#8E1230"); }
  };
  function lan63(c, k, y) { var s = '<path d="M-10 ' + (y || 34) + " Q300 " + ((y || 34) + 70) + " 610 " + (y || 34) + '" fill="none"' + s19("#0E1230", 5) + "/>", i, x, z; for (i = 0; i < 6; i++) { x = 50 + i * 100; z = (y || 34) + 35 - Math.pow((x - 300) / 300, 2) * 33; s += gAt(x, z, 1, '<path d="M0 0 V12"' + s19("#0E1230", 4) + '/><ellipse cy="34" rx="25" ry="22" fill="' + c + '"' + s19(k, 4.500) + '/><path d="M-9 14 Q-16 34 -9 54 M9 14 Q16 34 9 54" fill="none"' + s19(k, 3) + '/><path d="M-10 12 H10 M-10 56 H10"' + s19("#FFD84D", 6) + "/>"); } return s; }
  /* the lantern dance: the evening park with the rocket small on the right */
  function dnc63(n, o) { o = o || {}; return prk63({ t: "night", notree: 1 }) + lan63(o.c || "#FFB13B", o.k || "#9C5E00", 8) + gAt(530, 318, 0.86, rok63({ n: n, win: "?", lamp: o.lamp })) + (o.more || ""); }
  // one word card; hop63: the words between the statement (u = 0) and the question (u = 1)
  function one63(t, fs, hot, cap) { var w = t === "." || t === "?" ? fs * 1.15 : wd20(t, fs) + fs * 0.72, h = fs * 1.6, c = hot ? PR63.verb : t === "." ? PR63.tell : t === "?" ? PR63.ask : ["#5B6B86", "#fff", "#1E2A4A"]; return R30(-w / 2, -h / 2, w, h, 11, c[1], c[0], 5) + tt9(t, 0, fs * 0.35, t === "." || t === "?" ? fs * 1.2 : fs, c[2], 800) + (cap ? hat63(-w / 2 + fs * 0.55, -h / 2 + 3, 0.66) : ""); }
  function hop63(A, v, B, fs, u) { var e = u * u * (3 - 2 * u); return A.map(function (t, j) { var k = j === v ? 0 : j < v ? j + 1 : j, x0 = wx63(A, j, fs), x1 = wx63(B, k, fs), y = j === v ? -86 * Math.sin(Math.PI * u) : 0; return '<g transform="translate(' + (x0 + (x1 - x0) * e).toFixed(1) + " " + y.toFixed(1) + ')">' + one63(u > 0.55 ? B[k] : t, fs, j === v, j === v && u > 0.8) + "</g>"; }).join(""); }
  function HOP63(id, A, v, B, fs, ms) { SFX.whoosh(); tw33(ms || 1100, function (u) { setG(id, hop63(A, v, B, fs, u)); }, function () { SFX.up63(); }); }
  // names under the parts of the sentence. L: [[from, to, text, kind]]
  function prt63(W, fs, y, L) { return L.map(function (p) { var ws = W.map(function (t) { return t === "." || t === "?" ? fs * 1.15 : wd20(t, fs) + fs * 0.72; }), a = wx63(W, p[0], fs) - ws[p[0]] / 2, b = wx63(W, p[1], fs) + ws[p[1]] / 2, c = p[3] ? PR63[p[3]][0] : "#5B6B86"; return pop59('<path d="M' + (300 + a + 4) + " " + y + " H" + (300 + b - 4) + '"' + s19(c, 6) + "/>" + tt9(p[2], 300 + (a + b) / 2, y + 28, 22, p[3] ? PR63[p[3]][2] : "#33425E", 800)); }).join(""); }
  /* the comic page and the line of the voice; d 0 down, 1 up; u how much of it is drawn */
  function com63(h) { var s = R30(0, 0, 600, 330, 0, "#fff"), i, j; for (i = 0; i < 9; i++) for (j = 0; j < 9 - i; j++) s += '<circle cx="' + (592 - i * 24) + '" cy="' + (322 - j * 24) + '" r="' + (9 - i * 0.7) + '" fill="#FFE68A"/>'; return s + R30(12, 12, 576, 306, 10, "none", K19, 7) + (h || ""); }
  function pts63(d) { var P = [], i, x, y; for (i = 0; i <= 60; i++) { x = 150 + i * 5.4; y = 176 + (i < 40 ? Math.sin(i / 4.2) * 11 * (1 - i / 60) : 0) + (i > 34 ? (d ? -1 : 1) * Math.pow((i - 34) / 26, 1.6) * (d ? 52 : 78) : 0); P.push([x, y]); } return P; }
  function lin63(d, u) { var P = pts63(d), n = Math.max(2, Math.round(P.length * u)), q = "M" + P.slice(0, n).map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L"); return '<path d="' + q + '" fill="none"' + s19(PR63[d ? "ask" : "tell"][0], 11) + "/>"; }
  function end63(d) { return d ? gAt(522, 122, 1, pop59(qm63(0.92))) : gAt(506, 262, 1, pop59(dot63(20))); }
  /* the X-ray: a wide dark screen, the rocket lies in it, the shadows are inside. L: list of shadows that are left */
  function sil63(h, c) { return h.replace(/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b/g, c); }
  function xry63(L, o) {
    o = o || {}; var T = { bird: gAt(176, 158, 1.05, sil63(bird16({}), "#7FE7F5")), fish: gAt(292, 164, 0.72, sil63(fish21({}), "#7FE7F5")), toy: gAt(398, 160, 0.72, '<g fill="#7FE7F5"' + s19("#7FE7F5", 4) + '><circle cx="-17" cy="-82" r="10"/><circle cx="17" cy="-82" r="10"/><circle cy="-64" r="25"/><ellipse cy="-24" rx="25" ry="24"/><ellipse cx="-29" cy="-32" rx="9" ry="14"/><ellipse cx="29" cy="-32" rx="9" ry="14"/><circle cx="-16" cy="-2" r="11"/><circle cx="16" cy="-2" r="11"/></g>') };
    return R30(0, 0, 600, 330, 0, "#CFE3EA") + R30(30, 48, 540, 168, 16, "#0B2A3A", "#33425E", 9) + '<path d="M110 78 H440 Q520 84 546 128 Q520 176 440 182 H110 Q96 130 110 78Z" fill="#12485E"' + s19("#7FE7F5", 5) + '/><path d="M112 80 L66 58 V112 M112 180 L66 202 V148" fill="none"' + s19("#7FE7F5", 5) + "/>" + L.map(function (k) { return '<g id="xr_' + k + '">' + T[k] + "</g>"; }).join("") + (o.who ? '<g class="shiver">' + gAt(300, 172, 0.72, '<path d="M-26 -20 Q-60 -14 -60 -42 Q-60 -62 -42 -70 Q-24 -80 -28 -102 Q-34 -122 -58 -118" fill="none"' + s19("#7FE7F5", 13) + '/><circle cy="-36" r="36" fill="#7FE7F5"/>') + "</g>" : "") + bar63(o.n || 5);
  }
  function lmp63(y) { return gAt(540, 28, 0.9, '<g class="lmp63"><circle r="20" fill="' + (y ? "#FFF06A" : "#FF6B6B") + '"' + s19(y ? "#C98A00" : "#8E1230", 6) + "/></g>"); }
  /* the fog */
  function fgp63(o) { o = o || {}; return prk63({ t: "fog", notree: 1 }) + tree63(500, 262, 1.7) + (o.eye ? '<circle cx="478" cy="90" r="9" fill="#fff"' + s19(K19, 3) + '/><circle cx="502" cy="90" r="9" fill="#fff"' + s19(K19, 3) + '/><circle cx="479" cy="91" r="4.500" fill="#1E2A4A"/><circle cx="503" cy="91" r="4.500" fill="#1E2A4A"/>' : "") + gAt(170, 300, 1.05, rok63({ door: 1, win: "dark", n: o.n || 8 })) + (o.lamp ? gAt(500, 120, 1, '<g class="lmp63"><circle r="17" fill="#FFF06A"' + s19("#C98A00", 5) + '/><path d="M-32 0 h-14 M32 0 h14 M0 -32 v-14 M0 32 v14"' + s19("#E08A00", 6) + "/></g>") : "") + fog63([[60, 296], [330, 300], [560, 306]]) + (o.sign ? gAt(300, 268, 1, '<path d="M0 0 V50"' + s19("#8A5628", 11) + "/>" + R30(-78, -44, 156, 62, 9, "#FFF3B0", "#7A4A08", 7) + tt9("ZUZU", 0, 0, 40, K19, 800)) : ""); }
  function sng63(o) { o = o || {}; return prk63({}) + gAt(300, 300, 1.05, rok63({ door: 1, win: "dark", n: o.n || 10, lamp: o.lamp })); }
  /* ---------- the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38 tmap39 tmap40 tmap44 tmap45 tmap47 tmap48 tmap50 tmap51 tmap54 tmap58 tmap59 tmap62 tmap63" id="poster"></div>'); pst63(); }
  function pst63() {
    var P = { tell: gAt(0, 0, 1, dot63(26)), ask: gAt(-4, 24, 0.92, qm63()) };
    function row(n, k, w, mn, ex) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + PR63[k][0] + ';background:#fff"><div class="pn"><span class="pr48">' + L63(w, k) + '</span></div><svg class="ptr" viewBox="-90 -56 180 112" preserveAspectRatio="xMidYMid meet">' + kill19(P[k]) + '</svg><div class="pt"><span class="mn" style="color:' + PR63[k][2] + '">' + mn + '</span><span class="exm">' + ex + "</span></div></div>"; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-100 -140 180 146">' + kill19(zuz63({ ask: 1 })) + "</svg>TELL OR ASK?</div>" +
      row(1, "tell", "statement", "tells something", "The rocket " + L63("is") + " small" + L63(".", "tell")) + row(2, "ask", "question", "asks, wants an answer", L63("Is") + " the rocket small" + L63("?", "ask")) +
      '<div class="prow r61" id="pr_3" style="border-color:#D9720B;background:#FFF6EA"><span>' + L63("is, are, can") + " to the front + capital letter + question mark</span></div>" +
      '<div class="prow r61" id="pr_4" style="border-color:#5B6B86;background:#F4F6FF"><span>Do we want an answer? ' + L63("question", "ask") + "</span><span>Does it tell something? " + L63("statement", "tell") + "</span></div>";
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(pk63({ win: "?", lamp: 1, n: 1 }) + mia63(110, 1.05, {}) + blt63(490, 0.98)) + "</svg>"; }
  MUS46.park63 = [[523, 0, 659, 0, 784, 0, 659, 0, 587, 0, 698, 0, 880, 0, 0, 0, 523, 0, 659, 0, 1047, 0, 880, 0, 784, 0, 698, 0, 523, 0, 0, 0], [131, 196, 147, 220, 131, 220, 196, 131], 150, "triangle"];
  MUS46.show63 = [[262, 0, 0, 0, 247, 0, 0, 0, 233, 0, 0, 0, 220, 0, 0, 0, 262, 0, 0, 0, 247, 0, 0, 0, 196, 0, 0, 0, 0, 0, 0, 0], [65, 98, 65, 98, 65, 98, 58, 65], 210, "sine"];
  MUS46.danc63 = [[587, 0, 784, 784, 988, 0, 784, 0, 659, 0, 880, 880, 1047, 0, 880, 0, 587, 0, 784, 784, 988, 0, 1175, 0, 1047, 0, 880, 0, 784, 0, 0, 0], [98, 147, 131, 165, 98, 147, 147, 98], 125, "triangle"];
  MUS46.comi63 = [[784, 0, 0, 659, 0, 0, 784, 0, 880, 0, 0, 784, 0, 0, 659, 0, 587, 0, 0, 698, 0, 0, 587, 0, 523, 0, 0, 0, 0, 0, 0, 0], [131, 131, 175, 131, 147, 147, 131, 131], 140, "square"];
  MUS46.fog63 = [[294, 0, 0, 0, 0, 0, 349, 0, 0, 0, 0, 0, 330, 0, 0, 0, 294, 0, 0, 0, 0, 0, 262, 0, 0, 0, 0, 0, 0, 0, 0, 0], [73, 0, 110, 0, 73, 0, 65, 0], 220, "sine"];
