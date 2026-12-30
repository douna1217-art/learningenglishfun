  /* ---------- lesson pictures of level k-14 (prefix 104) ---------- */
  var PK104 = 0;
  SFX.pia104 = function () { [523, 494, 466, 440, 415, 392, 370, 349, 330, 349, 370, 392].forEach(function (f, i) { bz(f, i * 0.13, 0.09, "triangle", 0.2); if (i % 3 === 0) bz(f / 2, i * 0.13, 0.09, "sine", 0.24); }); };
  SFX.flp104 = function () { [523, 659, 784, 659, 587, 740, 880, 740, 523, 659, 784, 1046].forEach(function (f, i) { bz(f, i * 0.2, 0.16, "triangle", 0.18); if (i % 2 === 0) bz(f / 4, i * 0.2, 0.13, "sine", 0.28); }); };
  SFX.gig104 = function () { for (var i = 0; i < 10; i++) bz(620 + (i * 137) % 260, i * 0.11, 0.06, "triangle", 0.18); };
  // a part of the sentence: k 0 blue (who), 1 orange (does what); no text: an empty box with a "?"
  function prt104(k, t, x, y, w, c) { return '<g class="' + (c || "") + '">' + R30(x, y, w, 54, 14, t ? (k ? O102 : B102) : "#fff", K19, 5) + txt80(t || "?", x + w / 2, y + 38, 32, t ? "#fff" : k ? O102 : B102) + "</g>"; }
  // the sentence in two parts, middle at x = 300; n: how many parts are there
  function sen104(a, b, y, n) { var w = [a.length * 17 + 44, b.length * 16.5 + 44], x = (600 - w[0] - w[1] - 8) / 2; return (n > 0 ? prt104(0, a, x, y, w[0], n === 1 ? "pop" : "") : "") + (n > 1 ? prt104(1, b, x + w[0] + 8, y, w[1], n === 2 ? "pop" : "") : ""); }
  // the rule as a formula at the top, n 1..3 pieces
  function frm104(n, y) { y = y == null ? 8 : y; return R30(20, y, 560, 62, 16, "#fff", K19, 5) + (n > 0 ? gAt(50, y + 31, 0.68, sig102(0)) + txt80("who", 108, y + 42, 32, B102) : "") + (n > 1 ? txt80("+", 156, y + 42, 32, K19) + gAt(192, y + 31, 0.68, sig102(1)) + txt80("does what", 290, y + 42, 29, OD102) : "") + (n > 2 ? '<g class="pop">' + txt80("= a sentence", 472, y + 42, 29, K19) + "</g>" : ""); }
  // the split screen of the telephone: Duck at the left, the friends at the right
  function spl104(o) {
    o = o || {}; var F = o.fr == null ? ["bear", "frog", "rabbit", "monkey"].map(function (w, i) { return gAt(286 + i * 76, 312, 0.78, wrk102(w, w === "frog" ? "phone" : "stand", { still: 1, op: w === "frog" ? !!o.talk : 0 })); }).join("") : o.fr;
    return '<svg x="0" y="0" width="300" height="330" viewBox="138 24 278 306">' + bdr102({ n: o.n || 0, t: o.t, phone: o.off ? 0 : 1, f: o.f == null ? "" : o.f, red: 1, boots: 0 }) + '</svg><svg x="300" y="0" width="300" height="330" viewBox="250 0 300 330">' + yrd102({ n: o.n || 0, t: o.t || "day", x: 420, k: 0.62, h: F }) + "</svg>"
      + '<path d="M312 -10 L286 160 L314 172 L288 340" fill="none"' + s19(K19, 20) + '/><path d="M312 -10 L286 160 L314 172 L288 340" fill="none"' + s19("#fff", 10) + "/>" + (o.h || "");
  }
  // what comes out of the telephone
  function bub104(t, x, y, w, c) { return '<g class="pop">' + R30(x - w / 2, y - 30, w, 58, 20, "#fff", K19, 5) + txt80(t, x, y + 11, 31, c || K19) + "</g>"; }
  // all four run to the one plank, u 0..1
  function bmp104(u) {
    var X = [286, 362, 438, 514], T = [330, 376, 436, 486], hit = u >= 1; return R30(296, 250, 224, 20, 4, "#D9A066", K19, 4.4) + ["bear", "frog", "rabbit", "monkey"].map(function (w, i) { var x = X[i] + (T[i] - X[i]) * u, y = [306, 322, 322, 306][i]; return gAt(x, y, 0.9, '<g transform="rotate(' + (hit ? [14, -8, 8, -14][i] : 0) + ')">' + wrk102(w, "grab", { still: 1, op: hit }) + "</g>"); }).join("") + (hit ? '<path d="M400 92 l8 20 l21 -6 l-9 19 l19 12 l-21 6 l3 22 l-18 -13 l-15 16 l-3 -22 l-22 0 l14 -17 l-14 -17 l22 0Z" fill="#FFD23F"' + s19("#E5324E", 4) + ' class="pop"/>' : "");
  }
  function tbl104(c) { return R30(0, 0, 600, 330, 0, c || "#E9D3B4") + '<path d="M0 82 H600 M0 166 H600 M0 250 H600"' + s19("#D9BE97", 4) + "/>"; }
  // pages fly out of the book, u 0..1
  function snz104(u) {
    var L = [[0, "bear", 150, 60], [1, "carry", 80, 210], [0, "monkey", 392, 54], [1, "climb", 356, 150], [0, "frog", 214, 30], [0, "rabbit", 520, 90], [1, "nails", 540, 232]];
    return bdr102({ n: 0, f: u > 0.85 ? "" : "op", red: 1, h: gAt(300, 268, 0.62, bok102(0)) + L.map(function (p, i) { var x = 300 + (p[2] - 300) * u, y = 220 + (p[3] - 220) * u - Math.sin(u * 3.14) * 50; return '<g transform="rotate(' + ((i % 2 ? -1 : 1) * (14 + 200 * (1 - u)) * (u > 0 ? 1 : 0)).toFixed(1) + " " + x + " " + y + ')">' + gAt(x, y, 0.46 * Math.max(0.1, u), hlf102(p[0], p[1], { still: 1 })) + "</g>"; }).join("") });
  }
  // the blanket with the page of Monkey and three closed rolls; w: this roll wiggles; op: this roll is open
  var RL104 = ["frog", "rabbit", "climb"];
  function rls104(w, op) {
    var s = R30(0, 0, 600, 330, 0, "#8C5BC9"), i; for (i = 0; i < 18; i++) s += '<circle cx="' + ((i * 97) % 590 + 8) + '" cy="' + ((i * 61) % 310 + 12) + '" r="8" fill="#FFD23F"/>';
    return s + gAt(150, 176, 1.28, pag102("monkey", "", { still: 1, q: 1 })) + RL104.map(function (n, i) { return gAt(446, 62 + i * 104, op === i ? 0.78 : 1.7, op === i ? hlf102(i === 2 ? 1 : 0, n, { still: 1 }) : w === i ? '<g class="sway7">' + rol102() + "</g>" : rol102()); }).join("");
  }
  // the flip book with its rings
  function flp104(w, j, o) { o = o || {}; var s = R30(0, 0, 600, 330, 0, "#5B3FA0"), i; for (i = 0; i < 12; i++) s += '<path d="M300 170 L' + (300 + 700 * Math.cos(i * 0.5236)).toFixed(0) + " " + (170 + 700 * Math.sin(i * 0.5236)).toFixed(0) + " L" + (300 + 700 * Math.cos(i * 0.5236 + 0.26)).toFixed(0) + " " + (170 + 700 * Math.sin(i * 0.5236 + 0.26)).toFixed(0) + 'Z" fill="#6E50B8"/>'; return s + (w || j ? gAt(o.x || 300, 176, o.k || 1.32, pag102(w, j, { col: 1, still: o.still }) + [-48, 0, 48].map(function (x) { return '<path d="M' + x + ' -108 v-24"' + s19(K19, 11) + '/><path d="M' + x + ' -108 v-24"' + s19("#DCE3EE", 5) + "/>"; }).join("")) : "") + (o.h || ""); }
  function hdc104(i) { return gAt(104 + i * 196, 196, 1.1, hlf102(0, ["frog", "bear", "rabbit"][i], { still: 1 })); }
  function jbc104(i) { return gAt(104 + i * 196, 200, 1.12, hlf102(1, ["jump", "sing", "sleep"][i], {})); }
  // the dog and the cat, from the side
  function pet104(n) { return R30(0, 0, 600, 330, 0, "#CFEBFF") + R30(-6, 236, 612, 100, 0, "#8ED06A", "#5E9E48", 5) + gAt(150, 246, 1.5, ani76("dog", "run", {})) + (n > 1 ? '<ellipse cx="446" cy="252" rx="100" ry="24" fill="#E5324E"' + s19(K19, 5) + "/>" + gAt(446, 246, 1.5, cat104()) + txt80("z", 524, 148, 34, B102) + txt80("z", 548, 118, 25, B102) : "") + prt104(0, "The dog", 34, 268, 144) + prt104(1, "runs.", 184, 268, 106) + (n > 1 ? prt104(0, "The cat", 312, 268, 142) + prt104(1, "sleeps.", 460, 268, 128) : ""); }
  // a cat that lies curled up and sleeps
  function cat104() { var K = s19("#8A4B0C", 4); return '<path d="M-44 -6 Q-52 -46 -8 -48 Q44 -48 46 -14 Q46 0 30 0 H-30 Q-42 0 -44 -6Z" fill="#F7A23B"' + K + '/><path d="M2 -47 v12 M14 -46 v11 M26 -42 v10"' + s19("#8A4B0C", 4) + '/><path d="M44 -10 Q52 10 20 6 Q0 4 -6 2" fill="none"' + s19("#8A4B0C", 15) + '/><path d="M44 -10 Q52 10 20 6 Q0 4 -6 2" fill="none"' + s19("#F7A23B", 8) + '/><path d="M-50 -32 L-48 -50 L-34 -40 M-18 -40 L-6 -50 L-4 -32" fill="#F7A23B"' + K + '/><ellipse cx="-27" cy="-20" rx="24" ry="20" fill="#F7A23B"' + K + '/><path d="M-40 -22 q5 5 10 0 M-24 -22 q5 5 10 0 M-31 -11 q4 4 8 0" fill="none"' + s19("#4A2612", 3) + '/><path d="M-29 -15 h4"' + s19("#E07A8E", 4) + "/>"; }
  // the silent film: black, white and gray, holes at both sides
  function flm104(h, col) { var i, s = R30(0, 0, 600, 330, 0, "#17191F"); for (i = 0; i < 9; i++) s += R30(10, 10 + i * 36, 20, 22, 4, "#fff") + R30(570, 10 + i * 36, 20, 22, 4, "#fff"); return s + '<svg x="42" y="12" width="516" height="306" viewBox="42 12 516 306"><g' + (col ? "" : ' style="filter:grayscale(1)"') + ">" + h + "</g></svg>" + R30(42, 12, 516, 306, 14, "none", "#fff", 5); }
  function two104() { return yrd102({ n: 1, t: "day", x: 300, k: 0.7, h: gAt(140, 296, 1.05, wrk102("frog", "point", { op: 1 })) + '<g transform="translate(460 296) scale(-1.05 1.05)">' + wrk102("rabbit", "point", { op: 1 }) + "</g>" }); }
  function hds104() { return R30(0, 0, 600, 330, 0, "#EDEDED") + gAt(300, 100, 1.12, hlf102(0, "frog", { still: 1 })) + gAt(300, 238, 1.12, hlf102(0, "rabbit", { still: 1 })); }
  function hlc104(i) { return gAt(420, [68, 166, 264][i], 0.76, hlf102(i === 1 ? 1 : 0, ["monkey", "dig", "bear"][i], { still: 1 })); }
  function chg104(bad) { return R30(0, 0, 600, 330, 0, "#EDEDED") + gAt(170, 180, 1.1, bad == null ? pag102("rabbit", "", { still: 1, q: 1 }) : gAt(0, -58, 1, hlf102(0, "rabbit", { still: 1 })) + gAt(0, 62, 1, hlf102(0, bad ? "bear" : "monkey", { still: 1 }))) + [0, 1, 2].map(hlc104).join(""); }
  // the page of Frog, one half already in its colour
  function hlb104(k) { return gAt(0, 44, 1, hlf102(1, "jump", { col: k === 1 })) + gAt(0, -58, 1, hlf102(0, "frog", { still: 1, col: k === 0 })); }
  // the telephone line above the split screen; 1: broken
  function wir104(b) { return b ? '<path d="M60 14 Q200 40 262 30 Q270 60 258 96 M540 14 Q400 40 342 30 Q332 64 346 104" fill="none"' + s19(K19, 6) + "/>" + '<path d="M252 104 l-6 12 M262 104 l4 13 M340 112 l-5 12 M350 112 l6 11"' + s19("#FFB52E", 5) + "/>" : '<path d="M60 14 Q300 66 540 14" fill="none"' + s19(K19, 6) + "/>"; }
  // the detective: a dark desk, the light of a lamp
  function dsk104(h) { return R30(0, 0, 600, 330, 0, "#2C2A4A") + '<ellipse cx="300" cy="176" rx="268" ry="150" fill="#F7D98B"/>' + (h || ""); }
  function mag104(x, y, k) { return gAt(x, y, k, '<path d="M30 30 L70 74"' + s19(K19, 20) + '/><path d="M30 30 L70 74"' + s19("#A8653A", 11) + '/><circle r="42" fill="none"' + s19(K19, 15) + '/><circle r="42" fill="none"' + s19("#DCE3EE", 7) + "/>"); }
  function rul104(n) { return R30(0, 0, 600, 330, 0, "#FFF1DC") + gAt(300, 250, 1.36, wrk102("bear", "carry", {})) + (n > 0 ? '<g class="' + (n === 1 ? "pop" : "") + '"><path d="M182 136 H232"' + s19(B102, 8) + "/>" + gAt(146, 136, 1.1, sig102(0)) + "</g>" : "") + (n > 1 ? '<g class="' + (n === 2 ? "pop" : "") + '"><path d="M418 208 H444"' + s19(O102, 8) + "/>" + gAt(484, 208, 1.1, sig102(1)) + "</g>" : "") + sen104("Bear", "carries the wood.", 266, n > 2 ? 3 : n) + (n > 2 ? frm104(3, 6) : ""); }
  function pst70() {
    function ic(h, b) { return '<svg viewBox="' + (b || "-84 -62 168 124") + '">' + kill19(h) + "</svg>"; }
    var W = ["who", "does what"], C = [B102, OD102], Z = ["谁", "做什么"], H = [["bear", "monkey", "duck"], ["carry", "climb", "open"]], E = ["Bear, Monkey, Duck", "carries the wood, climbs the ladder, opens the door"];
    $("poster").innerHTML = '<div class="zhead">' + ic(gAt(0, 0, 1, bok102(0)), "-54 -112 108 118") + "A SENTENCE</div>" + [0, 1].map(function (i) { return '<div class="prow r74" id="pr_' + (i + 1) + '" style="border-color:' + (i ? O102 : B102) + ';background:#fff"><span class="w104"><b class="q85" style="color:' + C[i] + '">' + W[i] + "<small>" + Z[i] + '</small></b><span class="i104">' + H[i].map(function (n, j) { return "<span>" + ic(hlf102(i, n, { still: 1, col: 1 }), i ? "-84 -56 168 104" : "-84 -62 168 126") + '<em style="color:' + C[i] + '">' + E[i].split(", ")[j] + "</em></span>"; }).join("") + "</span></span></div>"; }).join("")
      + '<div class="prow r74" id="pr_3" style="border-color:#1E9E57;background:#fff"><span class="x104"><b class="s98"><i style="color:' + B102 + '">who</i> + <i style="color:' + OD102 + '">does what</i> = a sentence</b><b class="s98"><i style="color:' + B102 + '">Bear</i> <i style="color:' + OD102 + '">carries the wood</i>.</b><small>两部分都有，才是一个句子</small></span></div>';
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(gAt(150, 300, 2.1, bok102(0)) + gAt(340, 300, 1.75, wrk102("bear", "carry", {})) + gAt(520, 300, 1.4, wrk102("frog", "stand", {}))) + "</svg>"; }
  // the hole for the first post
  function hol104(x, y) { return gAt(x, y, 1, '<ellipse rx="30" ry="10" fill="#4A2C17"' + s19(K19, 4) + "/>"); }
