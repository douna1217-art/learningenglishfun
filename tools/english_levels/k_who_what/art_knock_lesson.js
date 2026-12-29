  /* ---------- lesson pictures of level k-7 ---------- */
  var C80 = ["#D9381E", "#1F6FD0"];
  SFX.knk80 = function () { [0, 0.2, 0.55].forEach(function (t) { bz(150, t, 0.07, "triangle", 0.5); bz(95, t, 0.09, "sine", 0.5); bz(420, t, 0.02, "square", 0.08); }); };
  SFX.drp80 = function () { bz(900, 0, 0.05, "sine", 0.2); bz(1400, 0.04, 0.05, "sine", 0.16); };
  function txt80(t, x, y, z, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Fredoka, Baloo 2, sans-serif" font-weight="800" font-size="' + z + '" fill="' + c + '">' + t + "</text>"; }
  // Kim and Grandpa inside, by the door
  function hal80(o) { o = o || {}; o.mat = 1; o.h = gAt(112, 318, 1.12, per80("gpa", o.gv || "stand")) + gAt(470, 320, 1.1, per80("kim", o.kv || "stand")) + (o.h || ""); return dor80(o); }
  function nob80(h) { return hal80({ open: 1, who: (h || "") + hdg80(196, 238, 210, 1) }); }
  // the doormat outside, very close: cloth 1, cup 0
  function mat80(c) { return R30(0, 0, 600, 330, 0, "#EBD8B4") + [60, 120, 180, 240, 300].map(function (y) { return '<path d="M0 ' + y + ' H600"' + s19("#D6BD90", 5) + "/>"; }).join("") + R30(60, 150, 480, 160, 12, "#7A5AB8", K19, 6) + '<path d="M78 172 H522 M78 200 H522 M78 228 H522 M78 256 H522 M78 284 H522"' + s19("#9A7AD6", 6) + "/>" + (c ? clo80(300, 270, 1.9) : gAt(300, 270, 2.6, tng80("cup", { k: 1 }))); }
  function clo80(x, y, k) { return gAt(x, y, k, '<path d="M-52 0 Q-46 -14 -34 -30 Q-28 -74 0 -74 Q28 -74 34 -30 Q46 -14 52 0 Q38 8 26 0 Q13 8 0 0 Q-13 8 -26 0 Q-38 8 -52 0Z" fill="#FF9DB4"' + s19(K19, 3.4) + '/><path d="M-22 -30 Q-20 -12 -26 -4 M20 -32 Q18 -14 26 -4"' + ' fill="none"' + s19("#D9688A", 3) + "/>"); }
  // the test table; m: 0 the cup under the cloth, 1 cup, 2 water runs through, 3 as a hat
  // the cup in a hand, its bottom turned to the child: the hole is seen; w: 1 = water drips out, who: gpa or kim holds it
  function hol80(w, who) {
    var W = WHO72[who], B = [230, 178, 84], T = [318, 134, 110], i, a = "", b = "", h = R30(0, 0, 600, 330, 0, "#D6F0E4") + R30(0, 292, 600, 60, 0, "#C98A55", "#7A4A22", 5);
    function c(t, e, f) { return '<circle cx="' + (T[0] + (B[0] - T[0]) * t).toFixed(1) + '" cy="' + (T[1] + (B[1] - T[1]) * t).toFixed(1) + '" r="' + (T[2] + (B[2] - T[2]) * t + e).toFixed(1) + '" fill="' + f + '"/>'; }
    for (i = 0; i <= 24; i++) { a += c(i / 24, 6, K19); b += c(i / 24, 0, i > 6 && i < 17 ? "#FFC93C" : "#fff"); }
    h += c(0, 14, K19) + c(0, 8, "#fff") + a + b + '<circle cx="230" cy="178" r="84" fill="#fff"' + s19(K19, 5) + '/><circle cx="230" cy="178" r="68" fill="#EDF1F7"' + s19("#B9C4D8", 5) + "/>";
    h += '<circle cx="230" cy="178" r="15" fill="' + K19 + '"/>';
    if (w) h += '<ellipse cx="236" cy="306" rx="86" ry="13" fill="#7CC4EE"' + s19("#2F7FB8", 4) + '/><path d="M230 180 Q222 230 230 300" fill="none"' + s19("#2F7FB8", 15) + '/><path d="M230 180 Q222 230 230 300" fill="none"' + s19("#7CC4EE", 8) + "/>";
    h += '<path d="M640 300 L432 196"' + s19(K19, 62) + '/><path d="M640 300 L450 205"' + s19(W.a, 52) + "/>" + '<circle cx="418" cy="184" r="33" fill="' + W.s + '"' + s19(K19, 5) + "/>" + [[388, 158], [382, 180], [388, 202]].map(function (q) { return '<path d="M' + (q[0] + 26) + " " + (q[1] + 4) + " L" + q[0] + " " + q[1] + '"' + s19(K19, 24) + '/><path d="M' + (q[0] + 26) + " " + (q[1] + 4) + " L" + q[0] + " " + q[1] + '"' + s19(W.s, 15) + "/>"; }).join("");
    return h;
  }
  function tst80(m) {
    var h = R30(0, 0, 600, 330, 0, "#D6F0E4") + R30(0, 262, 600, 70, 0, "#C98A55", "#7A4A22", 5) + R30(24, 30, 120, 92, 6, "#BDE6FB", K19, 5) + '<path d="M84 32 V120 M26 76 H142"' + s19(K19, 4) + "/>";
    h += gAt(452, 304, 1, m === 2 ? '<g transform="scale(-1 1)">' + per80("gpa", "pour") + "</g>" : per80("gpa", "stand")) + gAt(176, 304, 1.12, per80("kim", m === 2 ? "point" : "stand"));
    h += R30(218, 208, 164, 16, 5, "#E0A555", K19, 5) + '<path d="M236 224 V310 M364 224 V310"' + s19(K19, 14) + '/><path d="M236 224 V310 M364 224 V310"' + s19("#E0A555", 6) + "/>";
    if (m === 0) h += clo80(300, 206, 1.05); if (m === 1) h += gAt(300, 206, 1.5, tng80("cup"));
    if (m === 2) h += gAt(401, 175, 1, '<g transform="rotate(-62)"><path d="M-20 0 L-16 -54 H16 L20 0Z" fill="#CFEBFA"' + s19(K19, 4) + '/><path d="M-17 -30 H17 L20 -2 H-20Z" fill="#7CC4EE"/><path d="M19 -44 Q40 -42 36 -22 Q32 -10 20 -10" fill="none"' + s19(K19, 5) + "/></g>") + '<circle cx="398" cy="135" r="7.600" fill="#F6C9A0"' + s19(K19, 3.4) + '/><path d="M352 146 Q326 142 322 172" fill="none"' + s19("#5BB3E6", 7) + "/>" + '<path d="M262 208 Q310 196 372 208 Q360 215 318 215 Q276 215 262 208Z" fill="#7CC4EE"' + s19("#2F7FB8", 3) + "/>" + gAt(320, 206, 0.86, tng80("cup")) + '<path d="M376 212 Q396 230 398 296" fill="none"' + s19("#5BB3E6", 6) + '/><path d="M372 308 Q400 290 456 302 Q486 312 436 316 H388 Q366 316 372 308Z" fill="#7CC4EE"' + s19("#2F7FB8", 3) + "/>";
    if (m === 3) h += gAt(176, 304 - 105 * 1.12, 0.8, tng80("cup", { k: 1 }));
    return h;
  }
  // the room in the evening, a curtain in the doorway to the bright hall; m: 0 dark, only the shadow; 1 the curtain is open; both: draw Grandpa and the stand
  function bdr80(m, both) {
    var N = !m, k = N ? "#0E1430" : K19, h = R30(0, 0, 600, 330, 0, N ? "#1E2850" : "#7A86C4") + R30(0, 280, 600, 60, 0, N ? "#141B38" : "#A87348", k, 5);
    h += R30(200, 24, 340, 262, 4, N ? "#FFE9A8" : "#FFF0C4", k, 6);
    if (N) h += '<path d="M250 28 V282 M300 28 V282 M350 28 V282 M400 28 V282 M450 28 V282 M495 28 V282"' + s19("#F6D98A", 4) + "/>" + '<svg x="204" y="28" width="332" height="254" viewBox="204 28 332 254">' + shd80(cry80(), "#26346A") + "</svg>";
    else h += [186, 512].map(function (x) { return R30(x, 14, 44, 272, 8, "#FFD98A", k, 5) + '<path d="M' + (x + 15) + " 24 V278 M" + (x + 30) + ' 24 V278"' + s19("#E9B95A", 4) + "/>"; }).join("") + (both ? cry80() : "");
    h += '<path d="M170 14 H576"' + s19(N ? "#0E1430" : "#5A3410", 12) + "/>";
    return h + gAt(110, 316, 1.1, N ? shd80(per80("kim", "stand", { still: 1 }), "#3C4A86") : per80("kim", "stand"));
  }
  // Grandpa holds the coat stand with one hand, the other hand is up
  function gpc80() { return gAt(320, 312, 1.12, per80("gpa", "cry", { still: 1 })); }
  function csc80() { return gAt(390, 314, 1.3, tng80("stand")); }
  function cry80() { return csc80() + gpc80(); }
  // the front door from inside, morning: a red string at the door knob
  function kns80() { return hal80({ open: 1, who: hdg80(196, 238, 210, 1), h: str80(162, 158, 250, 296, 10) + str80(250, 296, 330, 236, 22) }); }
  // two answers side by side; n: how many are there
  function rul80(n, m) { return R30(0, 0, 600, 330, 0, "#FFF1DC") + [0, 1].slice(0, n).map(function (i) { var x = 14 + i * 292; return '<g class="' + (m === i + 1 ? "pop" : "") + '">' + R30(x, 12, 280, 306, 22, "#fff", C80[i], 7) + txt80(i ? "What?" : "Who?", x + 140, 74, 62, C80[i]) + (i ? gAt(x + 76, 232, 1.1, tng80("cup")) + gAt(x + 200, 236, 0.86, tng80("stand")) : gAt(x + 58, 244, 0.72, per80("bak", "stand")) + gAt(x + 140, 244, 0.72, per80("mal", "stand")) + gAt(x + 222, 244, 0.72, per80("gpa", "stand"))) + R30(x + 40, 254, 200, 50, 16, C80[i]) + txt80(i ? "a thing" : "a person", x + 140, 290, 36, "#fff") + "</g>"; }).join(""); }
  // the quiz show in a big moving box; q: 0 who, 1 what, null none
  function qzs80(q, h) { return R30(0, 0, 600, 330, 0, "#D9A15A") + '<path d="M0 0 H600 L560 34 H40Z" fill="#EDC184"' + s19("#8A5628", 5) + "/>" + R30(34, 40, 532, 274, 16, "#7345B0", "#8A5628", 8) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return '<circle cx="' + (60 + i * 43.6) + '" cy="54" r="6" fill="' + (i % 2 ? "#FFE14D" : "#fff") + '"/>'; }).join("") + (q == null ? "" : R30(196, 64, 208, 62, 18, "#fff", C80[q], 6) + txt80(q ? "What?" : "Who?", 300, 110, 46, C80[q])) + (h || ""); }
  function spk80() { return gAt(26, -50, 1, '<path d="M0 0 L-6 -26"' + s19(K19, 7) + '/><path d="M0 0 L-6 -26"' + s19("#E0A555", 3.4) + '/><ellipse cx="-8" cy="-34" rx="7" ry="9" fill="#E0A555"' + s19(K19, 2.8) + "/>"); }
  function ans80(i, h) { return gAt(130 + i * 170, 216, 1, R30(-76, -78, 152, 168, 16, "#fff", K19, 5) + h); }
  // breakfast table, very close: string and cup; m: 0 beside it, 1 through the hole, 2 with a knot, u: the cup jumps
  function thr80(m, u) {
    var y = 262 - 60 * (u || 0), h = R30(0, 0, 600, 330, 0, "#D6F0E4") + R30(330, 0, 210, 176, 6, "#BDE6FB", K19, 6) + cld65(420, 60, 0.7, "#fff") + R30(334, 130, 202, 44, 0, "#8FCB74") + '<path d="M316 178 H554"' + s19(K19, 14) + '/><path d="M318 178 H552"' + s19("#fff", 7) + "/>" + R30(-10, 250, 620, 90, 6, "#E0A555", K19, 6) + '<path d="M0 290 H600"' + s19("#C98A45", 5) + "/>";
    if (m === 0) return h + str80(440, 172, 330, 264, 40) + str80(330, 264, 250, 270, 16) + gAt(160, 262, 2.6, tng80("cup", { k: 1 }));
    return h + str80(440, 172, 220, y - 49, u ? 0 : 46) + gAt(160, y, 2.6, tng80("cup", { k: 2 })) + (m === 2 ? "" : str80(100, y - 46, 50, y + 2, 12));
  }
  // the knot, seen from the open side of the cup
  function knt80(k) { return R30(0, 0, 600, 330, 0, "#D6F0E4") + '<circle cx="300" cy="165" r="146" fill="#fff"' + s19(K19, 8) + '/><circle cx="300" cy="165" r="112" fill="#EDF1F7"' + s19("#C9D2E3", 5) + '/><circle cx="300" cy="165" r="7" fill="#1E2A4A"/>' + (k ? '<path d="M300 165 q26 -26 30 0 q-2 24 -30 14 q-26 -14 -6 -32 q24 -10 28 22 l18 30" fill="none"' + s19("#8E1230", 14) + '/><path d="M300 165 q26 -26 30 0 q-2 24 -30 14 q-26 -14 -6 -32 q24 -10 28 22 l18 30" fill="none"' + s19("#FF4A5F", 8) + "/>" : str80(300, 165, 420, 290, 30)); }
  // the garden; m: 0 the string lies in the grass, 1 it is tight; t: the tuft (0 1 2 3)
  function gdn80(m, t) {
    var h = R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(330, 50, 0.7, "#fff") + R30(0, 196, 600, 140, 0, "#8FCB74", "#4E8F45", 4) + hse80(116, 302, 1.12, { in: gAt(-6, 46, 0.95, m ? per80("kim", "ear") : per80("kim", "hold", { h: gAt(0, 6, 0.8, tng80("cup")) })) }) + [[270, 290], [340, 312], [250, 236]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="7" fill="#fff"' + s19("#4E8F45", 3) + '/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFC93C"/>'; }).join("");
    if (!m) return h + str80(168, 258, 300, 288, 24) + str80(300, 288, 500, 292, -22) + hdg80(462, 312, 160, t);
    return h + '<path d="M530 262 L480 226"' + s19(K19, 17) + '/><path d="M530 262 L480 226"' + s19("#1F9D8F", 10) + "/>" + str80(192, 206, 446, 214, 0) + gAt(464, 214, 0.8, '<g transform="rotate(90) translate(0 23)">' + tng80("cup") + "</g>") + '<circle cx="478" cy="222" r="7" fill="#F6C9A0"' + s19(K19, 3) + "/>" + hdg80(462, 312, 160, t);
  }
  // the split picture: Kim left, right Leo (m 0: only the cup and the tuft, 1: Leo)
  function spl80(m) { var L = '<g transform="scale(-1 1)">' + per80("leo", "ear") + "</g>"; return R30(0, 0, 300, 330, 0, "#FFE9C9") + R30(300, 0, 300, 330, 0, "#BDE6FB") + gAt(128, 352, 2.3, per80("kim", "ear")) + (m ? gAt(484, 352, 2.3, L) : gAt(520, 476, 2.3, per80("leo", "stand", { still: 1 })) + '<path d="M470 290 L424 184"' + s19(K19, 34) + '/><path d="M470 290 L424 184"' + s19("#1F9D8F", 22) + "/>" + gAt(400, 160, 1.43, '<g transform="rotate(90) translate(0 23)">' + tng80("cup") + "</g>") + '<circle cx="424" cy="178" r="12" fill="#F6C9A0"' + s19(K19, 5) + "/>") + hdg80(304, 336, 320, 0) + '<path d="M300 0 V330"' + s19("#fff", 10) + "/>" + str80(244, 160, 368, 160, 0); }
  // the three quick pictures: Leo knocks, runs, hides
  function run80(n) { return R30(0, 0, 600, 330, 0, "#FFF1DC") + [0, 1, 2].slice(0, n).map(function (i) { var x = 10 + i * 196; return '<g class="' + (i === n - 1 ? "pop" : "") + '">' + R30(x, 40, 188, 250, 14, "#BDE6FB", K19, 6) + R30(x + 3, 220, 182, 67, 0, "#8FCB74") + (i === 0 ? R30(x + 100, 60, 78, 196, 4, "#D9583A", K19, 5) + '<circle cx="' + (x + 138) + '" cy="96" r="12" fill="#FFC93C"' + s19(K19, 4) + "/>" + gAt(x + 62, 270, 1.2, per80("leo", "knock")) : i === 1 ? gAt(x + 100, 270, 1.2, per80("leo", "run", { t: 0.44 })) : hdg80(x + 12, 280, 164, 1)) + "</g>"; }).join(""); }
  // everybody on the telephone, for "Say it with me"
  function tel80(q) { return R30(0, 0, 600, 330, 0, "#BDE6FB") + R30(0, 250, 600, 90, 0, "#8FCB74", "#4E8F45", 4) + gAt(110, 316, 1.7, per80("kim", "ear")) + gAt(490, 316, 1.7, '<g transform="scale(-1 1)">' + per80("leo", "ear") + "</g>") + hdg80(214, 326, 172, 0) + str80(196, 176, 404, 176, 0) + (q == null ? "" : '<g class="pop">' + R30(150, 20, 300, 96, 24, "#fff", C80[q], 7) + txt80(q ? "What is it?" : "Who is it?", 300, 84, 48, C80[q]) + "</g>"); }
  function pst70() {
    function ic(h, b) { return '<svg viewBox="' + b + '">' + kill19(h) + "</svg>"; }
    function row(n, q, t, a) { return '<div class="prow r74" id="pr_' + n + '" style="border-color:' + C80[n - 1] + ';background:#fff"><span class="w80"><b class="q80" style="color:' + C80[n - 1] + '">' + q + '</b><b class="t80">' + t + '</b><span class="i80">' + a.join("") + "</span></span></div>"; }
    $("poster").innerHTML = '<div class="zhead">' + ic(per80("leo", "stand"), "-34 -128 68 70") + "QUESTION WORDS</div>" + row(1, "Who?", "a person", ["bak", "mal", "gpa"].map(function (w) { return ic(per80(w, "stand", { still: 1 }), "-52 -204 104 210"); })) + row(2, "What?", "a thing", [["cup", "-36 -60 72 66"], ["stand", "-60 -166 120 170"], ["kite", "-44 -94 88 100"]].map(function (q) { return ic(tng80(q[0]), q[1]); }));
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(hal80({ gv: "stand", kv: "point" }) + '<circle cx="300" cy="196" r="34" fill="#FFD84D"' + s19(K19, 5) + "/>" + tt9("?", 300, 213, 48, K19, 800)) + "</svg>"; }
