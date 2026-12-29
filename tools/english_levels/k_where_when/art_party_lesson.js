  /* ---------- lesson pictures of level k-8 (prefix 85) ---------- */
  var C85 = ["#16803C", "#7A3FC0"], W85 = ["Where?", "When?"];
  SFX.shk85 = function () { [0, 0.1, 0.2, 0.32].forEach(function (t) { bz(210, t, 0.06, "triangle", 0.4); bz(520, t, 0.02, "square", 0.06); }); };
  SFX.plop85 = function () { bz(300, 0, 0.07, "sine", 0.4); bz(180, 0.05, 0.12, "sine", 0.4); };
  SFX.whe85 = function () { [0, 1, 2, 3, 4, 5].forEach(function (i) { bz(700 + i * 40, i * 0.06, 0.025, "square", 0.07); }); };
  SFX.horn85 = function () { [0, 0.28].forEach(function (t) { bz(330, t, 0.2, "sawtooth", 0.12); bz(415, t, 0.2, "sawtooth", 0.12); }); };
  // the question word on a card over the picture
  function wrd85(i, x, y) { return '<g class="pop">' + R30(x - 100, y - 38, 200, 76, 18, "#fff", C85[i], 6) + txt80(W85[i], x, y + 17, 50, C85[i]) + "</g>"; }
  // a small stage on top, the learned words below it; hot = the new one
  function row85(h, L, hot) { return R30(0, 0, 600, 330, 0, "#FFF1DC") + '<svg x="66" y="0" width="468" height="257.400" viewBox="0 0 600 330">' + h + "</svg>" + R30(63, -8, 474, 268, 6, "none", K19, 5) + [0, 1, 2].map(function (i) { var x = 14 + i * 196; return L[i] ? '<g class="' + (i === hot ? "pop" : "") + '">' + R30(x, 266, 180, 60, 14, "#fff", C85[TIM82.indexOf(L[i]) >= 0 ? 1 : 0], 5) + '<svg x="' + (x + 6) + '" y="271" width="60" height="50" viewBox="-56 -46 112 92">' + pic82(L[i], 1, { bare: 1 }) + "</svg>" + tt9(L[i], x + 122, 304, L[i].length > 6 ? 23 : 27, K19, 800) + "</g>" : ""; }).join(""); }
  function mrn85(h) { return sky82("morning", 600, 330, 206) + (h || ""); }
  function rab85(v, o) { return act72(v || "stand", "rabbit", o || {}); }
  function bre85() { return '<path d="M-20 10 Q-26 -12 -8 -16 Q14 -22 22 -8 Q26 10 14 12Z" fill="#F2C98B"' + s19("#8A5A1E", 4) + '/><path d="M-14 -2 Q-6 -12 6 -9 Q18 -8 14 4 l-4 9 l-5 -9 Q-10 8 -14 -2Z" fill="#F5A81C"/>'; }
  // the garden in the morning; m 0 the box is shut, 1 it shakes, 2 the card flies out (u 0..1), 3 Bear holds the card
  function gar85(m, u) {
    var h = mrn85(gAt(500, 214, 0.8, hom70())), b = m < 2;
    h += gAt(330, 306, 1.35, '<g class="' + (m === 1 ? "shk85" : "") + '">' + mbx82({ open: m > 1 }) + "</g>");
    h += gAt(130, 314, 1.6, ber82("sit", { honey: 1, park: m > 2, moon: m > 2, face: m === 1 || m === 2 ? "o" : "", R: b ? [22, -52] : [52, -96], L: b ? undefined : [-52, -96] }) + (b ? gAt(18, -58, 0.9, bre85()) : ""));
    if (m === 2) h += '<g transform="translate(' + (300 - 170 * u) + " " + (150 - 90 * Math.sin(Math.PI * u) - 40 * u) + ") rotate(" + 360 * u + ') scale(.42)">' + crd82("park", "night") + "</g>";
    if (m === 3) h += gAt(130, 100, 0.62, crd82(0, 0));
    return h;
  }
  function cls85(o) { return R30(0, 0, 600, 330, 0, "#FFD9C4") + gAt(300, 165, 1.55, crd82(o.p || 0, o.t || 0, { eye: o.eye })); }
  // both with the empty card: Bear shows (without a word) what sticks to it
  function hol85(q) { return mrn85("") + gAt(300, 176, 0.8, crd82(0, 0)) + gAt(100, 318, 1.5, ber82("lift", { park: 1, moon: 1, face: "o" })) + gAt(505, 318, 1.6, rab85("stand", { still: 1 })) + (q || ""); }
  // through the telescope
  function sce85(w) { return sky82("morning", 600, 330, 214) + (w === "park" ? gAt(300, 212, 1.05, wht70("park")) + gAt(238, 272, 0.78, tab82("#FF8FA8")) + gAt(358, 278, 0.78, tab82("#7CC4EE")) : gAt(300, 252, 1.24, wht70(w)) + (w === "school" ? gAt(300, 292, 0.86, act72("wave", "monkey")) : w === "store" ? gAt(300, 294, 0.78, who68("dog", {})) : "")); }
  function tlb85(w, u) { return tel82('<g transform="translate(' + (u || 0) + ' 0)">' + (w ? sce85(w) : sky82("morning", 600, 330, 214)) + "</g>"); }
  function rnd85(w, x) { return '<svg x="' + (x - 92) + '" y="60" width="184" height="184" viewBox="155 20 290 290">' + '<circle cx="300" cy="165" r="145" fill="' + K19 + '"/>' + '<svg x="158" y="23" width="284" height="284" viewBox="158 23 284 284">' + sce85(w) + '</svg><path fill-rule="evenodd" d="M155 20 H445 V310 H155Z M158 165 a142 142 0 1 0 284 0 a142 142 0 1 0 -284 0Z" fill="#10162E"/><circle cx="300" cy="165" r="139" fill="none"' + s19("#C98A45", 9) + "/></svg>"; }
  // the park, Rabbit with a present; m 1 the feather comes, u 0..1
  function prs85() { return R30(-20, -30, 40, 30, 4, "#7CC4EE", K19, 4) + '<path d="M0 -30 V0 M-20 -16 H20"' + s19("#E5324E", 5) + '/><path d="M0 -31 q-14 -14 -16 -3 q2 6 16 3 q14 -14 16 -3 q-2 6 -16 3"' + s19("#E5324E", 4) + ' fill="none"/>'; }
  function pkr85(v, h, x) { return prk82("morning", { eyes: 0, tab2: 1 }) + gAt(x || 224, 318, 1.15, rab85(v, { still: v === "stand" })) + gAt((x || 224) + 44, 320, 0.8, prs85()) + (h || ""); }
  function hcl85(u) { return R30(0, 0, 600, 330, 0, "#A8692F") + '<path d="M60 0 Q70 160 40 330 M540 0 Q520 170 560 330 M120 0 Q110 60 130 100 M470 330 Q480 270 462 240"' + s19("#8A5226", 9) + ' fill="none"/>' + gAt(300, 130, 3.4, hol82(0)) + (u == null ? "" : fth82(330 + 60 * Math.sin(u * 7), 150 + 150 * u, 30 * Math.sin(u * 7), 1.9)); }
  function snz85(m) { return mrn85("") + gAt(300, 470, 3, rab85("stand", { still: 1 })) + (m ? '<circle cx="269" cy="205" r="17" fill="#D9D3CE"/><circle cx="331" cy="205" r="17" fill="#D9D3CE"/><path d="M256 198 L278 206 L256 214 M344 198 L322 206 L344 214" fill="none"' + s19(K19, 7) + '/><ellipse cx="300" cy="250" rx="24" ry="17" fill="#D9D3CE"/><ellipse cx="300" cy="249" rx="11" ry="13" fill="#8E2415"' + s19("#6B5F58", 5) + "/>" + '<g class="pop">' + [[-1, 0], [1, 0], [-0.8, 0.5], [0.8, 0.5]].map(function (q) { return '<path d="M' + (300 + q[0] * 90) + " " + (220 + q[1] * 60) + " l" + q[0] * 46 + " " + q[1] * 40 + '"' + s19("#fff", 9) + "/>"; }).join("") + "</g>" : "") + fth82(m ? 470 : 306, m ? 90 : 208, m ? 70 : 20, 1.5); }
  // the paper theatre of the family: Bear eats, sleeps, waits
  function bwl85() { return '<path d="M-24 -16 H24 Q20 4 0 4 Q-20 4 -24 -16Z" fill="#7CC4EE"' + s19(K19, 4) + "/>"; }
  function thx85(t, v) {
    var h = v === "eat" ? gAt(330, 262, 0.92, ber82("sit", { R: [16, -58] })) + gAt(330, 266, 0.8, bwl85()) : v === "sleep" ? gAt(330, 262, 0.92, ber82("sit", { pj: 1, night: 1, face: "shut" })) + tt9("Z", 376, 160, 26, "#fff", 800) + tt9("z", 396, 140, 20, "#fff", 800) : v === "pic" ? gAt(330, 262, 0.92, ber82("sit", { face: "" })) + gAt(400, 262, 0.7, '<path d="M-34 -4 L-28 -34 H28 L34 -4Z" fill="#E0A555"' + s19("#5A3410", 5) + '/><path d="M-22 -34 Q0 -66 22 -34" fill="none"' + s19("#5A3410", 6) + "/>") : v === "lost" ? gAt(340, 262, 0.86, ber82("stand", { face: "o" })) + gAt(400, 262, 0.7, '<path d="M-34 -4 L-28 -34 H28 L34 -4Z" fill="#E0A555"' + s19("#5A3410", 5) + '/><path d="M-22 -34 Q0 -66 22 -34" fill="none"' + s19("#5A3410", 6) + "/>") : "";
    return thr82(t, v === "lost" ? "school" : v === "pic" ? "park" : "home", h, { wheel: true });
  }
  // the little station: Bear with the cap at the desk; the friends wait. m "" | "night" (night caps, pillows) | "bowls" (they run with bowls) | "bus" | "lunch"
  function ncp85(k) { return gAt(0, 0, k || 1, '<path d="M-20 0 Q-10 -30 18 -26 Q34 -20 36 0 Q26 -10 18 0Z" fill="#7FB3F0"' + s19(K19, 4) + '/><circle cx="36" cy="4" r="6" fill="#fff"' + s19(K19, 3) + "/>"); }
  function sta85(m, h) {
    var o = R30(0, 0, 600, 330, 0, "#CFE9F7") + R30(0, 250, 600, 90, 0, "#D9B98A", "#8A5A1E", 5) + R30(24, 26, 160, 50, 8, "#2F6FD6", K19, 5) + tt9("Station", 104, 61, 30, "#fff", 800) + '<svg x="210" y="40" width="380" height="80" viewBox="0 0 380 80">' + sky82("morning", 380, 80) + '</svg><path d="M210 40 H590 V120 H210Z" fill="none"' + s19(K19, 5) + '/><path d="M336 40 V120 M464 40 V120"' + s19(K19, 5) + "/>";
    o += gAt(104, 312, 1.28, ber82("sit", { cap: 1, park: 1, moon: 1, R: [44, -72], face: "" }));
    var F = ["monkey", "rabbit"], bw = m === "bowls";
    o += F.map(function (w, i) { var x = 376 + i * 104 + (bw ? 40 : 0); return gAt(x, 312, 1.15, act72(bw ? "run" : "stand", w, bw ? { t: 0.44, off: i * 0.1 } : { still: 1 }) + (m === "night" ? gAt(0, w === "rabbit" ? -100 : -104, 1, ncp85(0.95)) : "")) + (bw ? gAt(x + 34, 262, 0.8, bwl85()) : m === "night" ? gAt(x + 36, 282, 0.7, R30(-24, -16, 48, 32, 12, "#fff", K19, 5)) : ""); }).join("") + gAt(bw ? 262 : 270, 314, 1, dck62({})) + (bw ? gAt(300, 292, 0.7, bwl85()) : m === "night" ? gAt(286, 246, 0.8, ncp85()) : "");
    return o + (h || "");
  }
  function bub85(w) { return '<g class="pop"><path d="M176 170 L214 150 L214 180Z" fill="#fff"' + s19(K19, 5) + "/>" + gAt(268, 150, 1.05, pic82(w, 1, { c: "#fff" })) + "</g>"; }
  function bus85() { return sky82("morning", 600, 330, 206) + gAt(458, 256, 1.24, scl70()) + gAt(160, 308, 1.4, '<g class="roll85">' + bus70({ door: 1 }) + "</g>"); }
  function lun85() { return sky82("noon", 600, 330, 206) + gAt(300, 306, 1.3, tab82("#FFD23F")) + [["monkey", 170], ["rabbit", 430]].map(function (q) { return gAt(q[1], 314, 1.15, act72("eat", q[0], { food: "spoon" })); }).join("") + [250, 300, 350].map(function (x) { return gAt(x, 238, 0.8, bwl85()); }).join(""); }
  function rul85(n, m) { return R30(0, 0, 600, 330, 0, "#FFF1DC") + [0, 1].slice(0, n).map(function (i) { var x = 14 + i * 292; return '<g class="' + (m === i + 1 ? "pop" : "") + '">' + R30(x, 12, 280, 306, 22, "#fff", C85[i], 7) + txt80(W85[i], x + 140, 72, 60, C85[i]) + [0, 1, 2].map(function (j) { return gAt(x + 82 + (j === 2 ? 58 : j * 116), j === 2 ? 210 : 122, j === 2 ? 0.76 : 0.76, pic82((i ? TIM82 : PLA82)[j])); }).join("") + R30(x + 40, 256, 200, 50, 16, C85[i]) + txt80(i ? "a time" : "a place", x + 140, 292, 36, "#fff") + "</g>"; }).join(""); }
  function fot85(m) { return R30(0, 0, 600, 330, 0, "#CFE9F7") + gAt(230, 304, 2.6, ber82("sit", { cap: 1, park: 1, moon: 1, face: m ? "o" : "" })); }
  function fly85(u) { function L(a, b) { return a + (b - a) * u; } return sta85("") + gAt(420, 120, 0.9, crd82(u >= 1 ? "park" : 0, u >= 1 ? "night" : 0)) + (u >= 1 ? "" : gAt(L(80, 355), L(250, 154), L(0.45, 0.8), pic82("park")) + gAt(L(140, 485), L(294, 154), L(0.4, 0.8), pic82("night"))); }
  function ful85(q) { return R30(0, 0, 600, 330, 0, "#FFE3A3") + gAt(300, 165, 1.55, crd82("park", "night")) + (q == null ? "" : '<g class="pop">' + R30(q ? 308 : 85, 154, 208, 148, 18, "none", C85[q], 12) + "</g>"); }
  function say85(q) { return mrn85("") + gAt(300, 86, 1, R30(-220, -66, 440, 100, 24, "#fff", C85[q], 7) + txt80(q ? "When is the party?" : "Where is the party?", 0, 1, 42, C85[q])) + gAt(130, 316, 1.4, ber82("stand", { face: "o" })) + gAt(300, 316, 1.3, act72("wave", "monkey")) + gAt(470, 316, 1.3, rab85("wave")); }


  function pst70() {
    function ic(h, b) { return '<svg viewBox="' + b + '">' + kill19(h) + "</svg>"; }
    function row(n, q, t, a) { return '<div class="prow r74" id="pr_' + n + '" style="border-color:' + C85[n - 1] + ';background:#fff"><span class="w85"><b class="q85" style="color:' + C85[n - 1] + '">' + q + '</b><b class="t85">' + t + '</b><span class="i85">' + a.map(function (w) { return ic(pic82(w), "-64 -54 128 108"); }).join("") + "</span></span></div>"; }
    $("poster").innerHTML = '<div class="zhead">' + ic(ber82("sit", {}), "-46 -140 92 80") + "QUESTION WORDS</div>" + row(1, "Where?", "a place", ["park", "school", "store"]) + row(2, "When?", "a time", TIM82);
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(hol85("")) + "</svg>"; }
