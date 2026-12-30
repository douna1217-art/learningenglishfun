  /* ================= the four games of The Letter That Stays Tall: pictures (prefix 112) ================= */
  function txt80(t, x, y, z, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Fredoka, Baloo 2, sans-serif" font-weight="800" font-size="' + z + '" fill="' + c + '">' + t + "</text>"; }
  function sy106(k) { return function (nx) { say(k, nx); }; }
  function fx106(k, ms) { return function (nx) { SFX[k](); later(nx, T(ms)); }; }
  SFX.tap97 = function () { bz(900, 0, 0.03, "square", 0.08); bz(450, 0.01, 0.04, "triangle", 0.2); };
  function pt97(e) { var r = $("sv").getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 600 / r.width]; }
  function run106(ms, f, cb) { f(0); run37(ms, f, cb); }  // the first picture is right at once, too
  SFX.cam29 = function () { bz(1500, 0, 0.03, "square", 0.12); bz(900, 0.08, 0.04, "square", 0.12); };
  function ask106(my, S, L) {
    var t = S.tk = (S.tk || 0) + 1, n = 0; S.L = L; if ($("qtx")) $("qtx").textContent = "";
    function go() { var i = 0; (function nx() { if (my !== run || S.tk !== t || S.busy || i >= L.length) return; L[i++](nx); })(); } go();
    (function w() { later(function () { if (S.tk !== t || S.busy || paused || ++n > 2) return; go(); w(); }, T(FAST ? 90000 : 16000)); })();
  }
  function pnl106(zh, my, S) { pn31("<b>👂 Listen!</b>", zh, lis69()); $("hear").onclick = function () { if (can28(my, S)) { hush(); ask106(my, S, S.L); } }; }
  function drg97(my, on, dn, mv, up) {
    var v = $("sv"), id = null; v.classList.add("dr97");
    v.addEventListener("pointerdown", function (e) { if (my !== run || !on() || locked() || id !== null) return; id = e.pointerId; try { v.setPointerCapture(id); } catch (x) {} dn(pt97(e)); });
    v.addEventListener("pointermove", function (e) { if (my === run && e.pointerId === id && !locked()) mv(pt97(e)); });
    ["pointerup", "pointercancel"].forEach(function (n) { v.addEventListener(n, function (e) { if (e.pointerId !== id) return; id = null; if (my === run) up(n === "pointerup" && !locked(), pt97(e)); }); });
  }
  function not109(x, y, z, c) { return '<g class="hop97">' + txt80("♪", x, y, z || 34, c || "#2F6FD6") + "</g>"; }
  function spl109(x, y) { return gAt(x, y, 1, '<path d="M-60 0 Q-70 -50 -84 -62 M-26 -6 Q-28 -70 -40 -92 M26 -6 Q28 -70 40 -92 M60 0 Q70 -50 84 -62" fill="none"' + s19("#fff", 9) + '/><path d="M-60 0 Q-70 -50 -84 -62 M-26 -6 Q-28 -70 -40 -92 M26 -6 Q28 -70 40 -92 M60 0 Q70 -50 84 -62" fill="none"' + s19("#4FB0EA", 5) + "/>"); }
  SFX.drm109 = function () { [0, 0.18, 0.27, 0.36, 0.54].forEach(function (t, i) { bz(i % 2 ? 210 : 150, t, 0.1, "triangle", 0.4); var c = ac(); if (c) hit4(c, c.destination, c.currentTime + t, "highpass", 1800, 0.05, 0.14); }); };
  SFX.lul109 = function (i) { var f = [523, 440, 494, 392][i % 4]; bz(f, 0, 0.5, "sine", 0.26); bz(f * 2, 0, 0.3, "sine", 0.1); bz(f * 4, 0, 0.08, "triangle", 0.05); };
  SFX.tot109 = function () { [0, 0.42].forEach(function (t) { [523, 659, 784].forEach(function (f) { bz(f, t, t ? 0.6 : 0.26, "triangle", 0.14); }); }); };
  SFX.lal112 = function () { [0, 1, 2, 3].forEach(function (i) { later(function () { SFX.lul109(i); }, T(i * 420)); }); };
  var ME112 = 0;
  function kme112(k) { ME112 = k; try { localStorage.setItem("lef_k17_me", String(k)); } catch (e) { } }
  function has112() { try { var v = localStorage.getItem("lef_k17_me"); if (v !== null) ME112 = +v % 4 || 0; return v !== null; } catch (e) { return false; } }
  has112();
  function cp112(t) { return String(t).split(/(<[^>]*>)/).map(function (p) { return p.charAt(0) === "<" ? p : p.replace(/(^|[^A-Za-z'’])I(?![A-Za-z'’])/g, '$1<span class="I113 g112">I</span>'); }).join(""); }
  function yes112(it) { ok31('<span class="wd69">' + cp112(it.vt) + "</span>"); }
  function no112(t) { note('<span class="bad">✗</span> ' + cp112(t)); }
  SFX.swi112 = function () { for (var i = 0; i < 10; i++) bz(420 - i * 24, i * 0.03, 0.04, "sine", 0.18); };
  SFX.lit112 = function () { bz(1200, 0, 0.03, "square", 0.12); [784, 988, 1318].forEach(function (f, i) { bz(f, 0.05 + i * 0.05, 0.3, "triangle", 0.18); }); };
  SFX.sha112 = function () { for (var i = 0; i < 16; i++) bz(700 + (i * 531) % 900, i * 0.035, 0.02, "square", 0.05); };
  // everybody of the show; feet at (0, 0), all of them about 110 to 150 high
  function who112(w, v, o) {
    o = o || {}; v = v || "stand"; if (w === "me") return gAt(0, 0, 1.12, me111(ME112, v, o));
    if (w === "bear" || w === "duck" || w === "frog") return gAt(0, 0, w === "bear" ? 1.05 : w === "duck" ? 1.3 : 1.35, v === "jump" || v === "hop" ? jmp112(fig99(w, "wave", { still: 1, op: 1 }), v === "hop") : fig99(w, v, o));
    if (w === "monkey") return gAt(0, 0, 1.1, act72(v === "sing" ? "stand" : v, "monkey", o));
    if (w === "rabbit") return gAt(0, 0, 1.45, rab105(0, v === "hop" || v === "jump" ? "hop" : "stand", o));
    if (w === "cat") return v === "jump" ? jmp112(gAt(0, 0, 1.2, qud46("cat", { run: 1 }))) : v === "dance" ? '<g class="dnc112">' + gAt(0, 0, 1.2, qud46("cat", { run: 1 })) + "</g>" : gAt(0, 0, 1.2, qud46("cat", { run: v === "walk", face: v === "sing" ? "o" : "" }));
    return v === "dance" ? '<g class="dnc112">' + act74("dog", "run", { bare: 1 }) + "</g>" : v === "sing" ? '<g class="wig106">' + act74("dog", "stand", { bare: 1, still: 1 }) + "</g>" : act74("dog", v === "walk" ? "run" : v, o.still ? { bare: 1, still: 1 } : { bare: 1 });
  }
  function jmp112(h, s) { return '<g class="' + (s ? "hpp112" : "jpp112") + '">' + h + "</g>"; }
  function mea112(x) { return R30(x, 0, 602, 330, 0, "#BDE6FB") + cld65(x + 130, 66, 0.7, "#fff") + cld65(x + 430, 60, 0.6, "#fff") + '<path d="M' + (x - 2) + " 236 Q" + (x + 150) + " 210 " + (x + 300) + " 232 T" + (x + 604) + " 234 V334 H" + (x - 2) + 'Z" fill="#A9DC7E"/><path d="M' + (x - 2) + " 236 Q" + (x + 150) + " 210 " + (x + 300) + " 232 T" + (x + 604) + ' 234" fill="none"' + s19("#4C9A3A", 5) + "/>" + [[60, 262], [250, 314], [400, 256], [560, 316]].map(function (q, i) { return gAt(x + q[0], q[1], 1, '<path d="M-10 0 l5 -14 l5 14 l6 -12 l4 14" fill="none"' + s19("#4C9A3A", 4) + "/>" + (i % 2 ? '<circle cx="22" cy="-8" r="6" fill="#fff"' + s19("#E08A00", 3) + "/>" : "")); }).join(""); }
  function shd112(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="8" fill="#7FBF5C"/>'; }
  // a sentence on a white board, middle at (x, y); two lines when it is long
  function sen112(id, x, y, z) {
    var it = D.G1.concat(D.G2, D.G3, D.G4).filter(function (q) { return q.id === id; })[0]; return brd112(it.ra, x, y, z);
  }
  function brd112(t, x, y, z) {
    var W = t.split(" "), n = W.length, k = n > 3 ? n > 5 ? 4 : 3 : n, L = [W.slice(0, k)].concat(n > k ? [W.slice(k)] : []), h = "", mx = 0; z = z || 46;
    L.forEach(function (q, i) { h += lin111(q.map(function (w) { return [w, 0]; }), 0, (L.length > 1 ? -8 : 16) + i * z * 1.06, z); mx = Math.max(mx, lin111.W.reduce(function (a, b) { return a + b; }, 0) + z * 0.36 * (q.length - 1)); });
    var H = L.length > 1 ? z * 2.5 : z * 1.7; return gAt(x, y, 1, '<g class="pop69">' + R30(-mx / 2 - 26, -H / 2, mx + 52, H, 16, "#FFFDF4", K19, 5) + h + "</g>");
  }

  /* ---- game 1: three friends and a thing ---- */
  var X1 = { rope: [206, 384, 528], drum: [82, 218, 446], hoop: [80, 222, 478] }, MO1 = { dog: { rope: [352, 150] }, bear: { drum: [446, 158] }, me: { hoop: [478, 178] } };
  function wlk112(P) { return fr74([0, 1, 2, 3], 0.7, 0, function (z, i) { return P(i); }); }
  function rop112(d) { return '<path d="' + d + '" fill="none"' + s19("#6E4A1E", 9) + '/><path d="' + d + '" fill="none"' + s19("#E0B26A", 4) + "/>"; }
  // go: 1 they do it; the one who only watches is drawn alone
  function grp112(id, go) {
    if (id === "rope") return gAt(206, 304, 1, '<g transform="scale(-1 1)">' + who112("cat", "stand") + "</g>") + gAt(384, 306, 1.12, '<g transform="scale(-1 1)">' + act74("dog", "stand", { bare: 1, still: 1 }) + "</g>") + rop112("M96 92 L154 238 Q236 262 314 251");
    if (id === "drum") { var f = function (i) { var L = go ? [[0, -9], [0, 0], [-9, 0], [0, 0]][i] : [0, 0], y = go && i % 2 ? -4 : 0; return gAt(218, 304, 1.5, frg99("frog", { A: [-27, -18], B: [31, -44], L: L, y: y }, {}, 0)) + gAt(446, 304, 1.12, frg99("bear", { A: [-46, -58], B: [36, -36], L: [L[1], L[0]], y: y }, {}, 0)) + gAt(330, 264 + y, 0.8, drm93()) + gAt(218, 304 + y * 1.5, 1.5, '<circle cx="31" cy="-44" r="6.5" fill="#58C36A"' + s19(K19, 3.4) + "/>") + gAt(446, 304 + y, 1.12, '<circle cx="-42" cy="-56" r="10" fill="#B9793E"' + s19("#5E3A14", 4) + "/>"); }; return go ? wlk112(f) : f(1); }
    var c = K19, r = 62; return '<g id="hp">' + gAt(362, 304 - r, 1, '<g class="' + (go ? "rol112" : "") + '"><circle r="' + r + '" fill="none"' + s19(c, 17) + '/><circle r="' + r + '" fill="none"' + s19("#E5324E", 8) + '/><path d="M0 ' + -r + ' v0.1 M0 ' + r + " v0.1 M" + r + " 0 h0.1 M" + -r + ' 0 h0.1"' + s19("#FFE08A", 8) + "/></g>") + "</g>" + gAt(222, 306, 1.05, act74("dog", go ? "run" : "stand", go ? { bare: 1 } : { bare: 1, still: 1 }))
      + gAt(478, 304, 1.2, go ? wlk112(function (i) { return mef111(ME112, { side: 1, y: i % 2 ? -3 : 0, A: [-42, -60], B: [[20, -40], [6, -36], [-4, -38], [6, -36]][i], L: [[[-17, 0], [17, 0]], [[2, -5], [2, 3]], [[17, 0], [-17, 0]], [[2, 3], [2, -5]]][i] }, {}); }) : mef111(ME112, { A: [-42, -60], B: [30, -36] }, {}));
  }
  function wat112(id, no) { var q = { rope: ["duck", 526, 1.45, 1], drum: ["rabbit", 74, 1.5, 0], hoop: ["monkey", 80, 1.12, 0] }[id]; return gAt(q[1], 304, q[2], '<g class="' + (no ? "shk112" : "") + '">' + (q[0] === "duck" ? fig99("duck", no ? "wave" : "stand", {}) : q[0] === "rabbit" ? rab105(0, no ? "hop" : "stand", no ? {} : { still: 1 }) : act72(no ? "wave" : "stand", "monkey", { still: no ? 0 : 1 })) + "</g>"); }
  function mir112(w, P) { P = P || 142; return '<g class="pop69">' + '<path d="M0 ' + P + ' V88 M-26 ' + P + ' H26"' + s19(K19, 20) + '/><path d="M0 ' + P + ' V88 M-26 ' + P + ' H26"' + s19("#C98A00", 11) + '/><ellipse rx="66" ry="86" fill="#D9F1FF"' + s19("#C98A00", 13) + '/><svg x="-56" y="-76" width="112" height="152" viewBox="-56 -76 112 152"><ellipse rx="58" ry="78" fill="#D9F1FF"/>' + gAt(-8, 50, 0.9, (w === "cat" ? '<g transform="scale(1 1)">' : "<g>") + who112(w, "stand", { still: 1 }) + "</g>") + '<path d="M-40 -30 L-16 -62 M-34 -8 L4 -58"' + s19("#fff", 6) + "/></svg></g>"; }

  /* ---- game 2: the tent. n tops, feet at y = 0, 280 wide and 170 high ---- */
  var TC2 = ["#F2784B", "#FFF1D6"];
  function ten112(n, o) {
    o = o || {}; var T = n === 0 ? [] : n === 1 ? [[0, 170]] : n === 2 ? [[-66, 150], [66, 150]] : [[-88, 132], [88, 132], [0, 184]], i, s = "";
    T.forEach(function (q) { var x = q[0], h = q[1], w = n === 1 ? 130 : 84; for (i = 0; i < 4; i++) s += '<path d="M' + x + " " + -h + " L" + (x - w + i * w / 2) + " 0 H" + (x - w + (i + 1) * w / 2) + 'Z" fill="' + TC2[i % 2] + '"' + s19("#8A3A1C", 4) + "/>"; s += gI111(x, -h + 12, 34); });
    if (n) s += '<path d="M-26 0 Q-20 -50 0 -78 Q20 -50 26 0Z" fill="#6B2A3A"' + s19("#8A3A1C", 4) + "/>" + (o.star ? gAt(0, n === 3 ? -230 : -210, 1, str112(o.star > 1)) : ""); return s;
  }
  // a big star with a round middle; on = it shines
  function str112(on) { var i, d = ""; for (i = 0; i < 10; i++) { var a = -1.5708 + i * 0.62832, q = i % 2 ? 15 : 33; d += (i ? "L" : "M") + (q * Math.cos(a)).toFixed(1) + " " + (q * Math.sin(a)).toFixed(1); } return (on ? '<g class="glo97"><path d="M0 -54 V-44 M54 0 H44 M-54 0 H-44 M36 -40 L29 -32 M-36 -40 L-29 -32 M36 42 L30 35 M-36 42 L-30 35 M0 40 V52"' + s19("#FFC21F", 6) + "/></g>" : "") + '<path d="' + d + 'Z" fill="' + (on ? "#FFE14D" : "#8A8FA8") + '"' + s19(K19, 5) + "/>"; }
  // the cloth on the way from flat (u = 0) to a tent (u = 1); top middle at x
  function clo112(u, x) {
    var a = [mix47(24, 30, u), mix47(136, 322, u)], b = [mix47(576, 570, u), mix47(136, 322, u)], t = [x, mix47(136, 58, u)], i, s = "", N = 6, C = [], E = [];
    for (i = 0; i <= N; i++) { var v = i / N; C.push(v < 0.5 ? [mix47(a[0], t[0], v * 2), mix47(a[1], t[1], v * 2)] : [mix47(t[0], b[0], v * 2 - 1), mix47(t[1], b[1], v * 2 - 1)]); E.push([mix47(14, 586, v), 324]); }
    for (i = 0; i < N; i++) s += '<path d="M' + C[i] + " L" + C[i + 1] + " L" + E[i + 1] + " L" + E[i] + 'Z" fill="' + ["#FFE2B8", "#FFF1D6"][i % 2] + '"/>';
    return s + '<path d="M' + a + " L" + t + " L" + b + ' L586 324 H14Z" fill="none"' + s19("#8A3A1C", 6) + "/>" + '<path d="M' + a + " L" + t + " L" + b + '" fill="none"' + s19("#F2784B", 7) + "/>";
  }
  // Monkey under the cloth: a lump with two feet and a tail
  function gho112() { return gAt(0, 0, 1, '<path d="M44 -20 q34 6 30 -24 q-2 -14 -14 -8" fill="none"' + s19(K19, 11) + '/><path d="M44 -20 q34 6 30 -24 q-2 -14 -14 -8" fill="none"' + s19("#A5672F", 5) + "/>" + fr74([0, 1, 2, 3], 0.4, 0, function (z, i) { return [[-18, 0], [18, -8]].map(function (q, j) { return '<ellipse cx="' + (q[0] + (i % 2 ? 6 : -4)) + '" cy="' + (((i + j) % 2) ? -9 : 0) + '" rx="14" ry="8" fill="#A5672F"' + s19(K19, 4) + "/>"; }).join(""); }) + '<path d="M-52 -8 Q-56 -112 0 -116 Q56 -112 52 -8 Q36 -20 22 -8 Q8 -20 -6 -8 Q-20 -20 -34 -8 Q-44 -18 -52 -8Z" fill="#FFF1D6"' + s19("#8A3A1C", 5) + '/><path d="M-30 -14 Q-34 -80 -12 -112 M30 -14 Q34 -80 12 -112" fill="none"' + s19("#F2784B", 7) + "/>"); }
  // on a stool: the body rests on the seat, the lower legs hang down
  function sit112(op) { return R30(-36, -44, 72, 12, 5, "#C98645", K19, 5) + '<path d="M-26 -30 L-32 0 M26 -30 L32 0"' + s19(K19, 10) + '/><path d="M-26 -30 L-32 0 M26 -30 L32 0"' + s19("#C98645", 4) + "/>" + gAt(0, -14, 1, '<svg x="-80" y="-150" width="160" height="122" viewBox="-80 -150 160 122">' + mef111(ME112, { A: [-20, -36], B: [20, -36], op: op }, {}) + "</svg>") + [-1, 1].map(function (m) { return lim102("M" + m * 10 + " -43 L" + m * 15 + " -38 L" + m * 15 + " -9", ME111[ME112][3], 13) + '<ellipse cx="' + m * 18 + '" cy="-4" rx="12" ry="7" fill="#fff"' + s19(K19, 4) + "/>"; }).join(""); }
  function dig112() { return gAt(0, 0, 1, '<path d="M24 0 Q40 -26 66 -20 Q88 -20 94 0Z" fill="#8A5A2E"' + s19("#4A2A10", 4) + "/>" + fr74([0, 1, 2, 3], 0.9, 0, function (z, i) { var d = [0, 10, 14, 5][i]; return mef111(ME112, { side: 1, A: [20, -44 + d], B: [34, -34 + d], L: [[-12, 0], [10, 0]] }, {}) + '<path d="M14 ' + (-62 + d) + " L46 " + (-12 + d) + '"' + s19(K19, 9) + '/><path d="M14 ' + (-62 + d) + " L46 " + (-12 + d) + '"' + s19("#C98645", 4) + '/><path d="M38 ' + (-20 + d) + " l16 -8 l8 22 l-12 4Z" + '" fill="#AEB9CC"' + s19(K19, 4) + "/>" + '<circle cx="20" cy="' + (-44 + d) + '" r="6.5" fill="' + ME111[ME112][1] + '"' + s19(K19, 3.4) + '/><circle cx="34" cy="' + (-34 + d) + '" r="6.5" fill="' + ME111[ME112][1] + '"' + s19(K19, 3.4) + "/>"; })); }
  // what the sentences of game 2 say, in front of the tent
  function did112(id) {
    if (id === "sit") return gAt(300, 316, 1.25, sit112(1));
    if (id === "swim") return '<ellipse cx="300" cy="286" rx="270" ry="40" fill="#6FC0F0"' + s19("#2F7FD9", 6) + "/>" + gAt(190, 290, 1.5, '<g class="bob30">' + frg112() + "</g>") + gAt(410, 292, 1.3, me111(ME112, "swim", {})) + '<path d="M356 292 q14 -9 27 0 t27 0 t27 0 t27 0 M90 306 q14 -10 28 0 t28 0 M250 306 q14 -10 28 0 t28 0 t28 0 M460 300 q14 -10 28 0 t28 0"' + s19("#fff", 5) + ' fill="none"/>';
    return gAt(150, 312, 1.05, dgd112()) + gAt(400, 312, 1.3, dig112());
  }
  // the dog digs with its front paws, the earth flies back
  function dgd112() { return '<path d="M66 4 Q82 -26 108 -22 Q134 -20 140 4Z" fill="#8A5A2E"' + s19("#4A2A10", 4) + "/>" + '<g transform="rotate(12)">' + act74("dog", "run", { bare: 1, t: 0.3 }) + "</g>" + fr74([0, 1, 2, 3], 0.6, 0, function (z, i) { return [[-60, -30], [-84, -14], [-72, -52]].map(function (q, j) { var v = ((i + j) % 4) / 4; return '<circle cx="' + (60 + (q[0] - 60) * v).toFixed(1) + '" cy="' + (-6 + q[1] * 4 * v * (1.2 - v)).toFixed(1) + '" r="6" fill="#8A5A2E"' + s19("#4A2A10", 3) + "/>"; }).join(""); }); }
  function frg112() { return '<svg x="-60" y="-110" width="120" height="96" viewBox="-60 -110 120 96">' + gAt(0, 8, 1, fig99("frog", "wave", { op: 1 })) + '</svg><path d="M-38 -14 q9 -7 19 0 t19 0 t19 0 t19 0" fill="none"' + s19("#fff", 5) + "/>"; }

  /* ---- game 3: the stream ---- */
  // a stone with a word, top at (0, 0); wat: under water by y
  var RK112 = "M-80 46 Q-90 6 -52 1 Q-6 -9 50 0 Q92 6 82 48 Q86 86 54 92 H-56 Q-88 86 -80 46Z";
  function stn112(w) { return '<path d="' + RK112 + '" fill="#8E9AB0"' + s19(K19, 5) + '/><path d="M-66 20 Q-40 9 0 9 T64 18" fill="none"' + s19("#C3CDDD", 8) + '/><path d="M-60 76 l12 -8 M50 80 l14 -6"' + s19("#66728C", 5) + "/>" + (w ? w === "I" ? gI111(0, 67, 46, { c: "#fff" }) : wrd111(w, 0, 67, wd111(w, 46) > 132 ? 42 : 46, { c2: "#fff", f: "#fff" }) : ""); }
  // the same stone awake: it was a turtle
  function tur112() { return '<path d="M70 44 Q112 30 118 6 Q122 -18 100 -20 Q78 -20 76 4 Z" fill="#7CC46A"' + s19(K19, 5) + '/><circle cx="104" cy="-4" r="4.5" fill="' + K19 + '"/><path d="M94 12 q10 8 18 0" fill="none"' + s19(K19, 4) + '/><path d="M-76 50 l-26 12 M-50 74 l-18 20 M52 74 l22 18"' + s19(K19, 20) + '/><path d="M-76 50 l-26 12 M-50 74 l-18 20 M52 74 l22 18"' + s19("#7CC46A", 11) + '/><path d="M-82 60 Q-84 -14 0 -16 Q84 -14 82 60 Q0 86 -82 60Z" fill="#8E9AB0"' + s19(K19, 5) + '/><path d="M-30 16 L0 0 L30 16 L30 42 L0 56 L-30 42Z M-30 16 L-62 8 M30 16 L62 8 M-30 42 L-62 56 M30 42 L62 56 M0 0 V-14 M0 56 V70" fill="none"' + s19("#5E6B84", 5) + "/>"; }
  function box112(o) { return R30(-34, -40, 68, 40, 5, "#C98645", K19, 5) + (o ? [[-20, "#FFC93C"], [0, "#E5324E"], [20, "#2F7FD9"]].map(function (q) { return '<circle cx="' + q[0] + '" cy="-44" r="11" fill="' + q[1] + '"' + s19(K19, 4) + "/>"; }).join("") + R30(-34, -38, 68, 38, 5, "#C98645", K19, 5) : "") + '<path d="M0 -30 q-8 -10 0 -10 M-8 -14 a9 9 0 1 1 16 0 l-3 5 h-10Z" fill="#FFE98A"' + s19(K19, 3.4) + "/>"; }
  // the travellers on a stone: the child with the box in both hands, and a friend
  function trv112(id, v) { return gAt(0, 0, 0.92, trw112(id, v)); }
  function trw112(id, v) {
    var up = v === "hop", me = function (x) { return gAt(x, 0, 1.02, mef111(ME112, up ? { y: 0, A: [-29, -46], B: [29, -46], op: 1, L: [[-16, -4], [16, -4]] } : { A: [-29, -46], B: [29, -46] }, {}) + gAt(0, -30, 0.82, box112(1)) + '<circle cx="-29" cy="-46" r="6.5" fill="' + ME111[ME112][1] + '"' + s19(K19, 3.4) + '/><circle cx="29" cy="-46" r="6.5" fill="' + ME111[ME112][1] + '"' + s19(K19, 3.4) + "/>"); };
    if (id === "ihop") return me(0); return gAt(-36, 0, 1, id === "fhop" ? gAt(0, 0, 1.05, fig99("frog", up ? "wave" : "stand", { still: 1 })) : gAt(-14, 0, 1.25, rab105(0, up ? "hop" : "stand", { still: 1 }))) + me(36);
  }
  // all of them in the water
  function wet112(id) { var a = gAt(id === "ihop" ? 0 : 50, 0, 1.05, me111(ME112, "swim", {})) + gAt(id === "ihop" ? -70 : 128, -2, 0.8, '<g class="bob30">' + '<svg x="-40" y="-60" width="80" height="50" viewBox="-40 -60 80 50">' + box112(1) + "</svg></g>"); return id === "ihop" ? a : a + gAt(-52, 0, 1.15, '<g class="bob30">' + (id === "fhop" ? frg112() : '<svg x="-60" y="-110" width="120" height="96" viewBox="-60 -110 120 96">' + gAt(-10, 4, 1.25, rab105(0, "stand", { still: 1 })) + '</svg><path d="M-38 -14 q9 -7 19 0 t19 0 t19 0 t19 0" fill="none"' + s19("#fff", 5) + "/>") + "</g>"); }
  function bnk112(d) { return '<path d="M' + (d < 0 ? "-400 222 H126 Q148 226 140 262 L152 336 H-400Z" : "500 222 H14 Q-8 226 0 262 L-12 336 H500Z") + '" fill="#A9DC7E"' + s19("#4C9A3A", 5) + "/>"; }

  /* ---- game 4: the trampoline in the evening ---- */
  function mat112() {
    var i, s = "", z = function (x1, y1, x2, y2) { return '<path d="M' + x1 + " " + y1 + " L" + x2 + " " + y2 + '"' + s19("#5B6B86", 5) + "/>"; };
    for (i = 0; i < 12; i++) s += z(70 + i * 42, 158, 72 + i * 41.6, 170) + z(36 + i * 48, 318, 38 + i * 47.6, 306); for (i = 1; i < 6; i++) s += z(54 - i * 7, 154 + i * 26, 66 - i * 7, 154 + i * 26) + z(546 + i * 7, 154 + i * 26, 534 + i * 7, 154 + i * 26);
    return [40, 560].map(function (x) { return '<path d="M' + x + ' 300 V338"' + s19(K19, 13) + '/><path d="M' + x + ' 300 V338"' + s19("#8FA4C4", 6) + "/>"; }).join("") + '<path d="M56 154 H544 L592 322 H8Z" fill="#fff"' + s19(K19, 14) + "/>" + s + '<path d="M56 154 H544 L592 322 H8Z" fill="none"' + s19("#2F6FD6", 8) + '/><path d="M72 170 H528 L570 306 H30Z" fill="#CFE2FF"' + s19("#8FB0E8", 4) + "/>";
  }
  function sky112() { return R30(-2, -420, 604, 760, 0, "#FFB98A") + R30(-2, -420, 604, 200, 0, "#8C6FB8") + '<path d="M-2 -240 Q150 -220 300 -240 T602 -240 V-150 Q450 -130 300 -150 T-2 -150Z" fill="#C487A8"/>' + [[60, -380], [180, -320], [420, -390], [520, -300], [300, -350], [90, -260], [480, -250]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.6" fill="#fff"/>'; }).join("") + '<circle cx="520" cy="-20" r="0" fill="#fff"/><path d="M-6 180 Q300 150 606 180 V340 H-6Z" fill="#86C267"' + s19("#4C9A3A", 5) + "/>"; }
  // the thing that must be switched on, high up: r = round, n = how many cords are pulled
  function hig112(r, n) {
    var y = [-96, -186, -300][r], h = '<path d="M-10 ' + (y - 40) + " Q300 " + y + " 610 " + (y - 40) + '" fill="none"' + s19("#5B371B", 6) + "/>", i, x, v, C = ["#FFD23F", "#FF8FA8", "#7CC4EE", "#9BE07A"];
    if (r < 2) for (i = 0; i < 8; i++) { x = 40 + i * 74; v = y - 40 + 80 * (x / 600) * (1 - x / 600); if (r === 0) h += '<circle cx="' + x + '" cy="' + (v + 20) + '" r="16" fill="' + (n > (i > 3 ? 1 : 0) ? C[i % 4] : "#8A8FA8") + '"' + s19(K19, 4) + "/>" + (n > (i > 3 ? 1 : 0) ? '<circle cx="' + (x - 5) + '" cy="' + (v + 14) + '" r="4" fill="#fff"/>' : ""); else h += n > (i > 3 ? 1 : 0) ? '<path d="M' + (x - 24) + " " + (v - 1) + " H" + (x + 24) + " L" + x + " " + (v + 48) + 'Z" fill="' + C[i % 4] + '"' + s19(K19, 4) + "/>" : R30(x - 22, v - 2, 44, 12, 6, C[i % 4], K19, 4); }
    else h += ten112(0) + gAt(300, y + 10, 1.7, str112(n > 1)) + (n ? [[110, -30], [490, -30], [200, -12], [400, -12]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + (y + q[1] + 22) + '" r="14" fill="#FFD23F"' + s19(K19, 4) + "/>"; }).join("") : "");
    return h + [0, 1].map(function (j) { var X = j ? 470 : 130, dn = n > j ? 14 : 0; return '<path d="M' + X + " " + (y - 24) + " V" + (y + 62 + dn) + '"' + s19(K19, 7) + '/><path d="M' + X + " " + (y - 24) + " V" + (y + 62 + dn) + '"' + s19("#FFE08A", 3) + '/><circle cx="' + X + '" cy="' + (y + 70 + dn) + '" r="13" fill="#FFC21F"' + s19(K19, 5) + "/>"; }).join("");
  }
  var KY4 = [-26, -116, -230];

  /* ---- the place of the show, bit by bit: n = number of games that are done; o.eve ---- */
  function fair112(n, o) {
    o = o || {}; var s = o.eve ? R30(0, 0, 600, 330, 0, "#FFB98A") + '<path d="M-4 238 Q300 220 604 238 V334 H-4Z" fill="#86C267"' + s19("#4C9A3A", 5) + "/>" : mea112(0);
    s += '<ellipse cx="410" cy="296" rx="176" ry="26" fill="#F5DE9B"' + s19("#C99B4A", 5) + "/>" + (n > 1 ? gAt(134, 266, 0.76, ten112(3)) : "") + [262, 568].map(function (x) { return '<path d="M' + x + ' 268 V62"' + s19(K19, 15) + '/><path d="M' + x + ' 268 V62"' + s19("#A8713A", 8) + "/>"; }).join("") + '<path d="M262 70 H568"' + s19("#6E4A1E", 6) + "/>";
    if (n > 0) s += gAt(148.6, -8, 0.85, cut111(o.u || 0)).replace("scale(0.85)", "scale(0.89 0.95)") + gAt(332, 304, 0.46, drm93()) + gAt(492, 312, 0.72, hop111(0) + hop111(1));
    return s + (n > 2 ? gAt(424, 316, 1.05, box112(1)) : "") + (o.h || "");
  }
