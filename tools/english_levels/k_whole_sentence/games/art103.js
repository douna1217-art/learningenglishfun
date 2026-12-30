  /* ===================== The Wrong Book: art and helpers of the four games, prefix 103 (needs ke/plan.js 102 and everything before) ===================== */
  function txt80(t, x, y, z, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Fredoka, Baloo 2, sans-serif" font-weight="800" font-size="' + z + '" fill="' + c + '">' + t + "</text>"; }
  // the sentence in its two colours: the first word tells who, the rest tells what the friend does. Only after the pick
  function cut103(t) { var i = t.indexOf(" "); return [t.slice(0, i), t.slice(i + 1)]; }
  function col103(t) { var q = cut103(t); return '<b class="who103">' + q[0] + '</b> <b class="job103">' + q[1] + "</b>"; }
  function sen103(it) { return it.vt.slice(it.vt.indexOf(" ") + 1); }
  function tag103(t, x, y, s) { s = s || 1; var f = 30, w = wd20(t, f) + 40, q = cut103(t); s = Math.min(s, 500 / w); var m = w * s / 2 * 1.15 + 10; x = Math.max(m, Math.min(600 - m, x)); y = Math.max(y, 66); return gAt(x, y, s, '<g class="pop69">' + R30(-w / 2, -27, w, 54, 12, "#fff", K19, 5) + '<text y="11" text-anchor="middle" font-size="' + f + '" font-weight="800" style="font-family:Fredoka,sans-serif"><tspan fill="#1F63B0">' + q[0] + '</tspan><tspan fill="#B85C0A"> ' + q[1] + "</tspan></text></g>"); }
  function yes103(it) { ok31('<span class="wd69">' + it.vt.slice(0, it.vt.indexOf(" ")) + " " + col103(sen103(it)) + "</span>"); }
  function no103() { note('<span class="bad">✗</span> <b class="who103">who</b> + <b class="job103">does what</b>：<b class="who103">谁</b> + <b class="job103">做什么</b>。再听一听！'); }
  // a task of several sounds: L = functions (next); it stops as soon as somebody taps, and is heard again after a long silence (twice at most)
  function ask103(my, S, L) {
    var t = S.tk = (S.tk || 0) + 1, n = 0; S.L = L; if ($("qtx")) $("qtx").textContent = "";
    function go() { var i = 0; (function nx() { if (my !== run || S.tk !== t || S.busy || i >= L.length) return; L[i++](nx); })(); } go();
    (function w() { later(function () { if (S.tk !== t || S.busy || paused || ++n > 2) return; go(); w(); }, T(FAST ? 90000 : 16000)); })();
  }
  function sy103(k) { return function (nx) { say(k, nx); }; }
  function fx103(k, ms) { return function (nx) { SFX[k](); later(nx, T(ms)); }; }
  function pnl103(zh, my, S) { pn31("<b>👂 Listen!</b>", zh, lis69()); $("hear").addEventListener("click", function () { if (can28(my, S)) { hush(); ask103(my, S, S.L); } }); }
  SFX.tap97 = function () { bz(900, 0, 0.03, "square", 0.08); bz(450, 0.01, 0.04, "triangle", 0.2); };
  SFX.bel103 = function () { [0, 0.22, 0.44].forEach(function (d) { bz(1318, d, 0.4, "sine", 0.3); bz(2637, d, 0.2, "sine", 0.1); }); };
  SFX.spl103 = function () { for (var i = 0; i < 7; i++) bz(700 - i * 80, i * 0.03, 0.05, "sine", 0.25); };
  SFX.pul103 = function () { for (var i = 0; i < 6; i++) bz(300 + i * 40, i * 0.12, 0.05, "square", 0.06); };
  // where the finger is, in units of the picture
  function pt97(e) { var r = $("sv").getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 600 / r.width]; }
  function drg97(my, dn, mv, up) {
    var v = $("sv"), id = null; v.classList.add("dr97");
    v.addEventListener("pointerdown", function (e) { if (my !== run || locked() || id !== null) return; id = e.pointerId; try { v.setPointerCapture(id); } catch (x) {} dn(pt97(e)); });
    v.addEventListener("pointermove", function (e) { if (my === run && e.pointerId === id && !locked()) mv(pt97(e)); });
    ["pointerup", "pointercancel"].forEach(function (n) { v.addEventListener(n, function (e) { if (e.pointerId !== id) return; id = null; if (my === run) up(n === "pointerup" && !locked(), pt97(e)); }); });
  }
  function run103(ms, f, cb) { f(0); run37(ms, f, cb); }  // the first picture is right at once, too
  // asleep: the friend lies in the sleeping bag on the ground, the head at the left; the rest is as in the plan. Feet line at y 0
  function wrk103(w, j, o) { return j === "sleep" ? '<g transform="translate(52 -45) rotate(-90)">' + wrk102(w, j, o).replace(/<text.*?<\/text>/g, "") + '</g><g class="lea103">' + txt80("z", -62, -98, 26, B102) + txt80("z", -44, -114, 19, B102) + "</g>" : wrk102(w, j, o); }
  // the ladder leans on the tree, it stands in front of the body, the face and the hands stay free; u: how far up (0 to 1)
  function clm103(w, u) { var y = -14 - 52 * u; return '<g transform="translate(404 324) rotate(15)">' + lad102(-196, 0) + '<g transform="translate(0 ' + y.toFixed(1) + ')">' + wrk102(w, "climb", { nl: 1, still: Math.floor(u * 11) % 4 }) + "</g>" + lad102(+(y - 47).toFixed(1), 0, 1) + "</g>"; }
  function flip103(h) { return '<g transform="scale(-1 1)">' + h + "</g>"; }
  function ask4103(x, y) { return gAt(x, y, 1, '<g class="pop69"><circle r="17" fill="#fff"' + s19(K19, 4) + "/>" + txt80("?", 0, 9, 26, K19) + "</g>"); }
  /* ---------- game 1: Duck's window, the kite, the rolls ---------- */
  function win103() { return R30(-8, 226, 108, 112, 4, "#F2D2A2", K19, 5) + '<path d="M-14 228 L48 196 L112 228Z" fill="#C9503C"' + s19(K19, 5) + "/>" + '<svg x="14" y="240" width="68" height="62" viewBox="0 0 68 62">' + R30(0, 0, 68, 62, 0, "#FFF3C8") + gAt(32, 60, 0.74, hed102("duck", { red: 1 })) + "</svg>" + R30(14, 240, 68, 62, 4, "none", K19, 5) + R30(6, 300, 84, 9, 3, "#fff", K19, 4); }
  function kit103(w, j, o) { o = o || {}; return '<path d="M0 -104 L82 -10 L0 88 L-82 -10Z" fill="#E5324E"' + s19(K19, 5) + '/><path d="M0 -104 L82 -10 L0 -10Z" fill="#FFD23F"/><path d="M0 -104 L82 -10 L0 88 L-82 -10Z" fill="none"' + s19(K19, 5) + "/>" + gAt(0, 8, 0.6, pag102(w, j, { col: o.col, still: o.col ? 0 : 1, op: o.op, sad: o.sad })) + (o.bow ? '<path d="M0 88 q14 16 0 30 q-14 14 2 28"' + s19(K19, 4) + ' fill="none"/>' + gAt(4, 112, 1, bow103("#8FD6FA")) + gAt(0, 138, 0.9, bow103("#FFD23F")) : ""); }
  function bow103(c) { return '<path d="M0 0 L-13 -8 V8Z M0 0 L13 -8 V8Z" fill="' + c + '"' + s19(K19, 3.4) + "/>"; }
  function spk103() { return '<path d="M56 -20 q10 -6 14 -16 M62 2 q12 0 20 -5 M-56 -20 q-10 -6 -14 -16 M-62 2 q-12 0 -20 -5"' + s19("#E08A00", 5) + ' fill="none"/>'; }
  function crw103(o) { return ["bear", "frog", "rabbit", "monkey"].map(function (w, i) { return gAt(150 + i * 82, 320, 0.86, wrk102(w, o || "stand", { still: 1, op: 1 })) + ask4103(150 + i * 82, 172 + (i === 1 ? 14 : 0)); }).join(""); }
  /* ---------- game 2: poles, wires, leaves, the bell ---------- */
  function lvs103(n) { var s = "", i; for (i = 0; i < 7; i++) { var x = -48 + i * 16, y = (i % 2 ? 9 : -9) + (i % 3) * 3; s += '<path d="M' + x + " " + y + " q12 -20 28 0 q-14 18 -28 0Z" + '" fill="' + ["#4FAE5B", "#7CC46A", "#3E9650"][(i + n) % 3] + '"' + s19("#1F6B2A", 3) + "/>"; } return '<g class="lea103" style="animation-delay:-' + n * 0.5 + 's">' + s + "</g>"; }
  function wir103(k, st) { // k 0 the wire of who, 1 of does what; st "" = leaves on it, "cut" two ends, "ok" tied and lit
    var y = k ? 232 : 96, c = st === "ok" ? (k ? O102 : B102) : "#5A6478", d = function (a) { return '<path d="' + a + '" fill="none"' + s19(K19, 11) + '/><path d="' + a + '" fill="none"' + s19(c, 5) + "/>"; };
    return (st === "cut" ? d("M136 " + (y - 12) + " Q230 " + (y + 10) + " 292 " + (y + 34)) + d("M430 " + (y - 12) + " Q390 " + (y + 8) + " 362 " + (y + 36)) + '<path d="M292 ' + (y + 34) + " l9 3 m-8 2 l4 7 M362 " + (y + 36) + ' l-8 5 m9 0 l1 8"' + s19("#E08A00", 4) + "/>" : d("M136 " + (y - 12) + " Q283 " + (y + 24) + " 430 " + (y - 12))) + (st === "ok" ? gAt(326, y + 5, 1.5, bow103("#fff")) : st === "" ? gAt(328, y + 6, 1.05, lvs103(k * 2)) : "") + gAt(212, y + 4, 1.42, sig102(k));
  }
  function pol103(x) { return R30(x - 8, 40, 16, 292, 3, "#9A6237", K19, 5) + [84, 220].map(function (y) { return R30(x - 26, y - 6, 52, 11, 3, "#B97F45", K19, 4); }).join(""); }
  function bll103(on) { return '<path d="M452 330 V52 H524 V66"' + s19(K19, 13) + ' fill="none"/><path d="M452 330 V52 H524 V66"' + s19("#8A5628", 6) + ' fill="none"/>' + gAt(524, 66, 1.2, '<g class="' + (on ? "bel103" : "") + '"><circle cy="72" r="9" fill="#7A4A26"' + s19(K19, 4) + '/><path d="M0 0 Q-30 6 -31 44 Q-32 58 -44 68 H44 Q32 58 31 44 Q30 6 0 0Z" fill="#4FB86A"' + s19(K19, 5) + '/><path d="M-16 24 Q-18 40 -20 54" fill="none"' + s19("#D6F5DC", 5) + "/></g>"); }
  function caw103(o) { // Duck in bed with the telephone, small, at the left
    return R30(0, 0, 122, 334, 0, "#DCEFD8") + '<path d="M122 0 V334"' + s19(K19, 6) + "/>" + '<svg x="0" y="150" width="119" height="184" viewBox="0 150 119 184">' + gAt(58, 334, 0.94, dib102({ phone: 1, red: 1, f: (o || {}).f || "" })) + "</svg>"; }
  function bub103(h) { return gAt(-6, 30, 0.76, '<g class="pop69"><path d="M54 128 q-6 -12 4 -16 M66 112 q-4 -10 6 -13" fill="none"' + s19(K19, 5) + '/><path d="M16 74 Q6 40 40 32 Q60 6 98 16 Q142 0 164 30 Q196 44 184 76 Q178 108 136 104 Q104 122 74 104 Q28 108 16 74Z" fill="#fff"' + s19(K19, 5) + "/>" + h + "</g>"); }
  /* ---------- what happens at the tree: a picture of the building site ---------- */
  var RY103 = { bear: 0 };
  function sit103(o) { o = o || {}; return yrd102({ t: o.t || "day" }) + gAt(o.x || 442, 316, 0.8, thr102(o.n, { lit: o.lit, door: o.door })) + (o.h || ""); }
  function rof103() { return '<path d="M-108 -290 L0 -346 L108 -290Z" fill="#C9503C"' + s19(K19, 5) + '/><path d="M-60 -304 H60 M-32 -320 H32"' + s19("#A33A2A", 3) + "/>"; }
  /* ---------- game 3: photos on a line, seen through a round glass ---------- */
  var PJ103 = { paint: "paint", lamp: "lamp", floor: "sweep", sleeps: "sleep", jumps: "jump", sings: "sing" };
  function pho103(w, j, mv) { return R30(-78, -76, 156, 158, 6, "#fff", K19, 5) + R30(-68, -66, 136, 124, 3, j === "sweep" ? "#F6D9A8" : "#CDE9FB") + (j === "sweep" ? '<path d="M-68 -36 H68 M-68 -6 H68"' + s19("#E3BD82", 3) + "/>" : "") + '<path d="M-68 34 H68 V58 H-68Z" fill="' + (j === "sweep" ? "#B97F45" : "#8ED06A") + '"/>' + gAt({ paint: -12, lamp: -18, sweep: -14 }[j] || 0, 50, 0.76, wrk103(w, j, mv ? {} : { still: 1 })); }
  // inside the tree house: a wooden floor with some leaves
  function rom103(h) { return R30(0, 0, 600, 334, 0, "#F6D9A8") + '<path d="M0 60 H600 M0 118 H600 M0 176 H600 M0 234 H600"' + s19("#E3BD82", 4) + "/>" + R30(-6, 282, 612, 56, 0, "#B97F45", K19, 5) + '<path d="M0 308 H600 M110 284 V308 M270 308 V330 M430 284 V308"' + s19("#8A5628", 3) + "/>" + R30(414, 78, 116, 96, 5, "#F6B48C", K19, 6) + '<path d="M472 80 V172 M416 126 H528"' + s19(K19, 5) + "/>" + R30(380, 74, 30, 104, 3, "#5FBF6A", K19, 5) + R30(534, 74, 30, 104, 3, "#5FBF6A", K19, 5) + gAt(130, 60, 1.6, lan102({ lit: 1 })) + [[392, 300], [430, 316], [476, 298], [516, 318], [556, 304]].map(function (p, i) { return '<path d="M' + p[0] + " " + p[1] + ' q12 -14 26 0 q-14 12 -26 0Z" fill="' + ["#4FAE5B", "#F08A24", "#7CC46A"][i % 3] + '"' + s19(K19, 3) + "/>"; }).join("") + h; }
  function plk103(x) { return R30(x - 110, 310, 232, 14, 3, "#B97F45", K19, 5) + [40, 66, 92].map(function (d, i) { return '<path d="M' + (x + d) + " " + 306 + ' q9 -11 20 0 q-11 9 -20 0Z" fill="' + ["#4FAE5B", "#F08A24", "#7CC46A"][i] + '"' + s19(K19, 3) + "/>"; }).join(""); }
  function clp103(y) { return R30(-5, y - 12, 10, 24, 3, "#E8B77C", K19, 3.4); }
  function lin103(L) { return '<path d="M-6 74 Q300 100 606 74" fill="none"' + s19(K19, 5) + "/>" + (L || ""); }
  function dk103() { // the dark garden
    return R30(0, 0, 600, 334, 0, "#141B3C") + '<path d="M-4 236 Q150 196 320 236 T604 226 V336 H-4Z" fill="#1C2650"/>' + '<path d="M-6 74 Q300 100 606 74" fill="none"' + s19("#39457A", 5) + "/>" + [104, 300, 496].map(function (x) { return R30(x - 78, 94, 156, 158, 6, "#2A3566", "#4A588F", 5); }).join("") + [[40, 50], [196, 56], [420, 44], [566, 58]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#FFF1B8"/>'; }).join("");
  }
  function glo103() { return '<circle r="104" fill="none"' + s19(K19, 20) + '/><circle r="104" fill="none"' + s19("#E0A81E", 11) + '/><path d="M76 82 L112 122"' + s19(K19, 30) + '/><path d="M76 82 L112 122"' + s19("#B8791A", 19) + "/>"; }
  /* ---------- game 4: the basket, the three floors ---------- */
  function bsk103(w, o) { o = o || {}; return '<path d="M-34 -30 L0 -132 L34 -30"' + s19("#8A5628", 5) + ' fill="none"/>' + (w ? gAt(0, -6, 0.62, wrk102(w, "stand", { still: 1 })) : "") + '<path d="M-40 -34 H40 L33 4 H-33Z" fill="#E8B77C"' + s19(K19, 5) + '/><path d="M-37 -20 H37 M-35 -8 H35 M-20 -32 L-17 2 M0 -32 V2 M20 -32 L17 2"' + s19("#B97F45", 3) + "/>"; }
  var FY103 = [124, 219, 314];
  function flo103(d, act) { // the open house, floors from the top: flag, window, cake. d: what is done; act: the job that a friend is doing now
    var s = R30(0, 0, 600, 334, 0, "#A9DDFB") + '<circle cx="556" cy="24" r="60" fill="#4FAE5B"' + s19("#2F7D45", 6) + '/><circle cx="600" cy="130" r="54" fill="#4FAE5B"' + s19("#2F7D45", 6) + '/><circle cx="190" cy="16" r="44" fill="#4FAE5B"' + s19("#2F7D45", 6) + "/>";
    s += R30(196, 34, 388, 90, 0, "#D8F0FF") + R30(196, 129, 388, 90, 0, "#F6D9A8") + R30(196, 224, 388, 90, 0, "#F9E3BC") + '<path d="M196 160 H584 M196 190 H584 M196 254 H584 M196 284 H584"' + s19("#E3BD82", 3) + "/>";
    s += '<path d="M200 92 H580 M220 92 V122 M300 92 V122 M380 92 V122 M460 92 V122 M540 92 V122"' + s19(K19, 9) + '/><path d="M200 92 H580 M220 92 V122 M300 92 V122 M380 92 V122 M460 92 V122 M540 92 V122"' + s19("#E8B77C", 4) + "/>";
    s += '<path d="M430 124 V38"' + s19(K19, 9) + '/><path d="M430 124 V38"' + s19("#D9A066", 4) + "/>" + (d.flag && act !== "flag" ? '<path d="M434 42 L494 58 L434 78Z" fill="#FFD23F"' + s19(K19, 4.4) + "/>" : act === "flag" ? "" : '<path d="M452 118 q4 -16 20 -14 q20 -4 26 14Z" fill="#FFD23F"' + s19(K19, 4) + "/>");
    var op = d.window; s += R30(396, 142, 84, 60, 4, "#BDE7FF", K19, 5) + (op ? '<circle cx="452" cy="158" r="10" fill="#FFD23F"/>' + R30(372, 142, 24, 60, 2, "#5FBF6A", K19, 4) + R30(480, 142, 24, 60, 2, "#5FBF6A", K19, 4) : R30(396, 142, 42, 60, 2, "#5FBF6A", K19, 4) + R30(438, 142, 42, 60, 2, "#5FBF6A", K19, 4) + '<path d="M404 156 h26 M404 170 h26 M404 184 h26 M446 156 h26 M446 170 h26 M446 184 h26"' + s19("#2F7D45", 3) + "/>");
    s += '<path d="M392 312 V274 M500 312 V274"' + s19(K19, 9) + "/>" + R30(376, 264, 140, 12, 4, "#D9A066", K19, 4) + (d.cake && act !== "cake" ? gAt(446, 262, 1.05, cak102()) : '<path d="M412 261 H480"' + s19(K19, 7) + '/><path d="M413 261 H479"' + s19("#fff", 3) + "/>") + '<ellipse cx="396" cy="261" rx="12" ry="3.500" fill="#fff"' + s19(K19, 3) + '/><ellipse cx="496" cy="261" rx="12" ry="3.500" fill="#fff"' + s19(K19, 3) + "/>";
    return s + FY103.map(function (y) { return R30(186, y, 408, 10, 3, "#B97F45", K19, 4.4); }).join("") + R30(186, 30, 12, 300, 3, "#9A6237", K19, 4.4) + R30(580, 30, 12, 300, 3, "#9A6237", K19, 4.4);
  }
  // Bear on the ground at the left, the rope goes over the wheel to the basket: one rope from the paws to the basket
  function lif103(y, mv) { return '<path d="M96 0 V20 H140"' + s19(K19, 9) + ' fill="none"/>' + '<path d="M132 24 V' + (y - 132 * 0.94) + '"' + s19("#8A5628", 7) + '/><path d="M132 24 V' + (y - 132 * 0.94) + '"' + s19("#F1D9A8", 3) + "/>" + '<circle cx="116" cy="24" r="16" fill="#C9D2E3"' + s19(K19, 5) + '/><circle cx="116" cy="24" r="4" fill="#1E2A4A"/>' + gAt(40, 326, 0.62, wrk102("bear", "rope", { still: mv ? 0 : 1, rx: 60 / 0.62, ry: -302 / 0.62 })); }
  function yr4103(n, h) { return yrd102({ t: "morning" }) + gAt(506, 312, 0.72, thr102(n, {})) + (h || ""); }
