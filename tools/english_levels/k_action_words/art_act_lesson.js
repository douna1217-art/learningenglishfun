  /* ---------- lesson pictures of level k-3 ---------- */
  PR64.act = ["#1F9D57", "#E2F7EA", "#0E5A30"];
  SFX.bng72 = function () { [196, 293, 415, 622].forEach(function (f, i) { bz(f, 0.01 * i, 0.7 - i * 0.12, i ? "triangle" : "square", i ? 0.16 : 0.1); }); bz(70, 0, 0.3, "sine", 0.4); };
  SFX.stp72 = function () { bz(150, 0, 0.05, "triangle", 0.22); bz(110, 0.11, 0.05, "triangle", 0.18); };
  MUS46.cha72 = [[659, 0, 0, 0, 587, 0, 659, 0, 784, 0, 784, 0, 784, 0, 0, 0, 587, 0, 0, 0, 523, 0, 587, 0, 698, 0, 698, 0, 698, 0, 0, 0], [131, 196, 165, 196, 147, 220, 175, 196], 150, "triangle"];
  // a part that travels while its css frames go on: only its transform is changed
  function mg72(id, x, y, k, h) { return '<g id="' + id + '" transform="translate(' + x + " " + y + ") scale(" + k + ')">' + h + "</g>"; }
  function mt72(id, x, y, k) { var e = $(id); if (e) e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + k + ")"); }
  function qst72(x, y) { return pop59(gAt(x, y, 1, '<circle r="25" fill="#FFD84D"' + s19(K19, 5) + "/>" + tt9("?", 0, 13, 38, K19, 800))); }
  function vcd72(v, W, H, still) { return R30(-W / 2, -H / 2, W, H, 16, "#fff", PR64.act[0], 6) + crd72(v, "monkey", -W / 2 + 5, -H / 2 + 6, W - 10, H - 52, { still: still }) + tt9(v, 0, H / 2 - 13, 32, PR64.act[2], 800); }
  function rv72(v, x, y, t) { return pop59(gAt(x, y, 1, R30(-79, -86, 158, 170, 16, "#fff", PR64.act[0], 6) + crd72(v, "monkey", -72, -80, 144, 126) + tt9(v, 0, 74, 29, PR64.act[2], 800)) + (t ? R30(x - 66, y + 90, 132, 36, 12, "#fff", PR64.act[0], 4) + tt9(t, x, y + 116, 25, PR64.act[0], 800) : "")); }
  function sde72(L, hi) { return L.map(function (v, i) { return gAt(8, 8 + i * 106, 1, R30(0, 0, 100, 100, 12, "#fff", PR64.act[0], 5) + crd72(v, "monkey", 6, 4, 88, 68, { still: 1 }) + tt9(v, 50, 92, 21, PR64.act[2], 800)); }).join(""); }
  function sgn72(v) { var c = PR64.act; return pop59(R30(20, 20, wd20(v, 46) + 44, 66, 16, "#fff", c[0], 6) + tt9(v, 42 + wd20(v, 46) / 2, 68, 46, c[2], 800)); }
  function rul72(h) { return R30(0, 0, 600, 330, 0, "#BFEBCD") + '<circle cx="300" cy="150" r="230" fill="#A5DFB8"/>' + h; }
  // the zoo in the morning: v = what the monkey does; o.bs = size of the balloon
  function mor72(v, o) { o = o || {}; return zoo72(gAt(200, 246, 1, hom72(gAt(-10, -56, 1.05, act72(v, "monkey")))) + tre72(500, 244, 1.15) + gAt(500, 142, 0.8 * (o.bs || 1), bln72()) + gAt(410, 300, 1.15, pot72(1)) + cnf72(34, 30, 266, 540, 52) + prt72(268, 300, 70, 0)); }
  // a round window: only one part of the monkey is seen
  function pep72(v, vb) { return '<g transform="translate(5 28) scale(0.83)"><circle cx="106" cy="165" r="96" fill="#5B6B86"' + s19(K19, 5) + '/><svg x="26" y="85" width="160" height="160" viewBox="0 0 160 160"><defs><clipPath id="pc72"><circle cx="80" cy="80" r="78"/></clipPath></defs><g clip-path="url(#pc72)"><rect width="160" height="160" fill="#BDE6FB"/><rect y="92" width="160" height="68" fill="#EBD2A0"/><svg width="160" height="160" viewBox="' + vb + '">' + act72(v, "monkey") + "</svg></g></svg></g>"; }
  function pec72() { return [["-26 -146 52 46", 18], ["-26 -40 52 46", 172]].map(function (q) { return R30(222, q[1], 156, 142, 20, "#BDE6FB", K19, 7) + '<svg x="228" y="' + (q[1] + 6) + '" width="144" height="130" viewBox="' + q[0] + '">' + act72("climb", "monkey") + "</svg>"; }).join(""); }
  // three shadow cards at the right
  function shc72(i, v) { return gAt(249 + i * 134, 165, 1, R30(-63, -112, 126, 224, 16, "#A9BDF2", K19, 6) + crd72(v, "shadow", -58, -102, 116, 204)); }
  // the monkey thinks of last night
  function mzo72(h, v) { return zoo72('<g transform="translate(92 -8) scale(0.88)">' + mem72(nit72(h, 236)) + "</g>" + gAt(62, 324, 0.92, act72(v || "point", "monkey"))); }
  // the kitchen window from outside; u: 0 wet .. 1 clear; v: what the shadows do; r: 1 radio off, 2 on; still
  function kit72(u, v, r, st) {
    var i, d = "", o = { still: st, bare: st }; for (i = 0; i < 24; i++) { var x = 96 + (i * 83) % 410, y = 60 + (i * 59) % 180; if (x > 90 + 430 * u) d += '<path d="M' + x + " " + y + ' q-9 18 0 23 q10 -5 0 -23Z" fill="#fff"' + s19("#9DB2CC", 3) + "/>"; }
    var T = R30(196, 236, 208, 60, 0, "#C98A45", K19, 5) + R30(184, 226, 232, 16, 4, "#F0BE74", K19, 5) + gAt(300, 226, 1.1, r ? rad72(r > 1) : bwl72());
    return R30(0, 0, 600, 330, 0, "#D99A5B") + '<path d="M0 60 H600 M0 130 H600 M0 200 H600 M0 270 H600"' + s19("#A86B32", 4) + "/>" + R30(66, 30, 468, 256, 14, "#FFE58A", K19, 11) + '<svg x="72" y="36" width="456" height="244" viewBox="72 36 456 244">' + gAt(150, 290, 1.45, act72(v, "shadow", o)) + gAt(450, 290, 1.45, act72(v, "shadow", { still: st, bare: st, off: 0.2 })) + T + (u < 1 ? '<rect x="' + (72 + 456 * u) + '" y="36" width="' + 456 * (1 - u) + '" height="244" fill="#CBD8E6"/>' + d : "") + "</svg>" + R30(50, 282, 500, 18, 4, "#8A5628", K19, 5);
  }
  function hou72(open, near) { return zoo72((near ? "" : tre72(60, 236, 0.9)) + gAt(400, near ? 290 : 276, near ? 1.3 : 1.15, hut72({ open: open })) + (near ? prt72(440, 306, 84, 1) + prt72(370, 318, 84, 1) + prt72(300, 306, 84, 1) + prt72(230, 318, 84, 1) : "")); }
  function ins72(w) { return R30(0, 0, 600, 330, 0, "#FFE9C9") + R30(0, 262, 600, 68, 0, "#D9A86A", "#B98247", 5) + R30(246, 40, 108, 84, 6, "#BDE6FB", "#8A5628", 7) + '<path d="M300 40 V124 M246 82 H354"' + s19("#8A5628", 5) + "/>" + (w ? [["ann", 150], ["tom", 450]].map(function (q) { return gAt(q[1], 300, 1.75, act72("wave", q[0], { hat: 1, cream: 1 })); }).join("") + gAt(300, 312, 1.35, act72("jump", "monkey")) : gAt(150, 278, 1.8, slp72("ann", { l: 1 })) + gAt(450, 278, 1.8, slp72("tom")) + gAt(300, 320, 1, act72("point", "monkey"))); }
  // the birthday place in front of the monkey house
  function bdy72() { return zoo72(R30(150, 68, 300, 46, 12, "#fff", "#C2378A", 6) + tt9("Happy birthday, Monkey!", 300, 99, 23, "#8E1F62", 800) + gAt(300, 290, 0.9, hom72(gAt(0, -40, 1, act72("dance", "monkey", { hat: 1, bare: 1 })), 1)) + gAt(84, 312, 1.25, act72("clap", "ann", { hat: 1 })) + gAt(516, 312, 1.25, act72("clap", "tom", { hat: 1 })) + cnf72(30, 30, 276, 540, 44), { party: 1 }); }
  function pst70() {
    function row(n, k, q, r) { return '<div class="prow r61 r68" id="pr_' + n + '" style="border-color:' + PR64[k][0] + ';background:#fff"><span class="q65" style="color:' + PR64[k][2] + '">' + q + '</span><span class="w68">' + r + "</span></div>"; }
    function P(L) { return L.map(function (v) { return '<i class="p68"><svg viewBox="0 0 80 70">' + kill19(crd72(v, "monkey", 0, 0, 80, 70, { still: 1 })) + "</svg>" + v + "</i>"; }).join(""); }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-34 -112 68 60">' + kill19(act72("stand", "monkey", { still: 1 })) + "</svg>ACTION WORDS</div>" + row(1, "act", "action word = what we do", P(ACT72.slice(0, 4))) + row(2, "act", "action word = what we do", P(ACT72.slice(4))) + row(3, "act", "action word", '<b class="n68" style="color:#1F9D57">= verb</b>');
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(mor72("point", {}) + '<g transform="translate(268 -6) scale(0.52)">' + mem72(nit72(gAt(230, 236, 1.05, act72("dance", "shadow", { still: 1 })) + gAt(400, 236, 1.05, act72("jump", "shadow", { still: 1 })), 236)) + "</g>") + "</svg>"; }
