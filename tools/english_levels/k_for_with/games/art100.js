  /* ===================== The Mystery Soup: art of the four games, prefix 100 (needs soup.js 99 and everything before) ===================== */
  var CO100 = { "for": "#C2255C", "with": "#0B7285" }, WH100 = { bear: "Bear", duck: "Duck", frog: "Frog" };
  function col100(t) { return t.replace(/\b(for|with)\b/g, function (w) { return '<b class="' + (w === "for" ? "fo100" : "wi100") + '">' + w + "</b>"; }); }
  function tag100(t, x, y, s) {
    s = s || 1; var f = 30, w = wd20(t, f), L = [t], i, H; if (w * s > 560) { i = t.indexOf("! ") + 1; if (i < 2) i = t.lastIndexOf(" with "); if (i > 0) L = [t.slice(0, i), t.slice(i + 1)]; }
    w = Math.max.apply(null, L.map(function (q) { return wd20(q, f); })) + 40; H = L.length * 38 + 16; x = Math.max(w * s / 2 + 6, Math.min(594 - w * s / 2, x));
    return gAt(x, y, s, '<g class="pop69">' + R30(-w / 2, -H / 2, w, H, 12, "#fff", K19, 5) + L.map(function (q, j) { return '<text y="' + (-H / 2 + 36 + j * 38) + '" text-anchor="middle" font-size="' + f + '" font-weight="800" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + q.replace(/\b(for|with)\b/g, function (z) { return '<tspan fill="' + CO100[z] + '">' + z + "</tspan>"; }) + "</text>"; }).join("") + "</g>");
  }
  function sen100(it) { return it.vt.slice(it.vt.indexOf(" ") + 1); }
  function yes100(it) { ok31('<span class="wd69">' + col100(sen100(it)) + "</span>"); }
  function ask100(my, S, k, q) { ask69(my, S, k, q); if ($("qtx")) $("qtx").innerHTML = col100(q); }
  function pnl100(zh, my, S, f) { pnl69(zh, my, S, f); }
  SFX.tap97 = function () { bz(900, 0, 0.03, "square", 0.08); bz(450, 0.01, 0.04, "triangle", 0.2); };
  SFX.win100 = function () { var c = ac(); if (c) { hit4(c, c.destination, c.currentTime, "bandpass", 700, 0.5, 0.24); hit4(c, c.destination, c.currentTime + 0.25, "bandpass", 1100, 0.5, 0.2); } };
  SFX.mus100 = function () { [523, 659, 784, 659, 698, 880, 784, 659, 523].forEach(function (f, i) { bz(f, i * 0.17, 0.16, "triangle", 0.22); bz(f * 2, i * 0.17, 0.08, "sine", 0.06); }); };
  SFX.dru100 = function () { [0, 0.24, 0.36, 0.6, 0.84, 0.96, 1.2].forEach(function (d, i) { bz(i % 3 ? 170 : 95, d, 0.16, "sine", 0.6); bz(250, d, 0.05, "triangle", 0.25); }); };
  // where the finger is, in units of the picture
  function pt97(e) { var r = $("sv").getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 600 / r.width]; }
  function drg97(my, dn, mv, up) {
    var v = $("sv"), id = null; v.classList.add("dr97");
    v.addEventListener("pointerdown", function (e) { if (my !== run || locked() || id !== null) return; id = e.pointerId; try { v.setPointerCapture(id); } catch (x) {} dn(pt97(e)); });
    v.addEventListener("pointermove", function (e) { if (my === run && e.pointerId === id && !locked()) mv(pt97(e)); });
    ["pointerup", "pointercancel"].forEach(function (n) { v.addEventListener(n, function (e) { if (e.pointerId !== id) return; id = null; if (my === run) up(n === "pointerup" && !locked(), pt97(e)); }); });
  }
  function two100(t, f) { return fr74([0, 1, 0, 1], t, 0, function (z, i) { return f(z); }); }
  function zz100(x, y) { return '<g class="zzz97">' + tt9("Z", x, y, 24, "#5B6BA8", 800) + tt9("z", x + 16, y - 18, 18, "#5B6BA8", 800) + "</g>"; }
  // Mom, feet at (0, 0): stand, wave, clap, sing, listen (claps slowly)
  function mom100(v, st) { var B = [[27, -47]], q = function (o) { return who68("mom", o); }; if (v === "wave") return st ? q({ R: [52, -142] }) : two100(0.6, function (i) { return q({ R: [46 + i * 12, -142] }); }); if (v === "clap") return st ? q({ L: [-5, -82], R: [5, -82] }) : two100(0.6, function (i) { return q({ L: [-5 - i * 16, -82], R: [5 + i * 16, -82] }); }); if (v === "sing") return st ? q({ face: "o", L: [-46, -84], R: [46, -84] }) : two100(0.8, function (i) { return q({ face: i ? "" : "o", L: [-46, -84 - i * 8], R: [46, -84 - i * 8] }); }); return q({}); }
  // cat or dog asleep, rolled up on the floor, about 110 wide
  function cur100(w) { var c = w === "cat" ? "#F7A23B" : "#C98545", k = w === "cat" ? "#8A4B0C" : "#1E2A4A", K = s19(k, 4.6); return '<path d="M40 -12 Q66 -20 58 -40" fill="none"' + s19(k, 18) + '/><path d="M40 -12 Q66 -20 58 -40" fill="none"' + s19(c, 9) + '/><ellipse cx="4" cy="-25" rx="50" ry="26" fill="' + c + '"' + K + "/>" + (w === "cat" ? '<path d="M6 -48 v12 M20 -46 v12 M34 -40 v12"' + s19(k, 4) + '/><path d="M-60 -30 L-58 -52 L-42 -40 M-28 -40 L-14 -52 L-12 -30" fill="' + c + '"' + K + "/>" : "") + '<circle cx="-36" cy="-22" r="24" fill="' + c + '"' + K + "/>" + (w === "dog" ? '<path d="M-54 -36 Q-72 -30 -64 -6 Q-52 -8 -52 -30Z M-20 -38 Q-2 -34 -8 -8 Q-20 -8 -22 -30Z" fill="#6B3F14"' + K + "/>" : "") + '<path d="M-49 -22 q5 5 10 0 M-33 -22 q5 5 10 0 M-41 -9 q5 4 10 0" fill="none"' + s19(K19, 3.4) + '/><circle cx="-36" cy="-14" r="3.400" fill="#1E2A4A"/>' + zz100(-6, -62); }
  function sin100(x, y) { return '<g class="bob30">' + not99(x - 18, y, "#1D6FB8") + not99(x + 20, y - 16, "#C2255C") + "</g>"; }
  /* ---------- the sick room: n games are done; the trunk tries a note ---------- */
  var DAY100 = ["morning", "noon", "eve", "night"];
  function rom100(n, o) { o = o || {}; o.mouse = 1; if (o.red == null) o.red = Math.max(0, 3 - n); o.mred = o.red > 0; return rom99({ t: DAY100[Math.max(0, n - 1)], h: gAt(236, 304, 1.06, bed99(o) + (n > 0 ? '<path d="M-150 -92 Q-60 -124 34 -100 L30 -70 Q-60 -92 -150 -62Z" fill="#E5723A"' + s19(K19, 5) + '/><path d="M-120 -100 L-118 -72 M-84 -108 L-82 -80 M-46 -110 L-46 -82 M-10 -106 L-12 -78"' + s19("#FFD23F", 5) + "/>" : "")) }); }
  function sick100(n, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var my = run, N = [["Only air!", "大象吹了吹长鼻子……"], ["A little sound!", "大象又试了一次……"], ["Much better!", "大象再试一次……"], ["Elephant is well!", "大象的病好了！"]][n - 1]; gtitle.innerHTML = "<b>🐘 " + (n < 4 ? "Can Elephant play?" : "Now, Elephant!") + "</b><span>" + N[1] + "</span>";
    world('<g pointer-events="none"><g id="bg">' + rom100(n, { face: "", red: 4 - n }) + "</g></g>" + lay59(["fx", "st"])); in28("st", bar69(n * 3)); pn31("<b>Look and listen!</b>", N[1]);
    say("fin" + n, function () { in28("bg", rom100(n, { trunk: "up", face: "happy", wave: n > 2 })); SFX.tru99(n - 1); in28("fx", n === 1 ? '<g class="pop69">' + gAt(262, 66, 0.3, fog100()) + "</g>" : gAt(262, 62, [0, 0.5, 0.9, 1.5][n - 1], sin100(0, 0))); if (n === 4) { confetti(60); later(SFX.fanfare, T(1500)); } later(function () { say("n" + n, function () { later(cb, T(350)); }); }, T([700, 600, 900, 1700][n - 1])); });
  }
  function fog100() { return '<path d="M-92 20 Q-116 18 -112 -2 Q-108 -20 -84 -16 Q-76 -38 -48 -32 Q-34 -50 -8 -40 Q12 -54 34 -36 Q60 -42 70 -20 Q102 -24 106 0 Q108 20 84 20Z" fill="#F4F6FB"' + s19("#C5CFE2", 5) + "/>"; }
  /* ---------- game 1: who looks out of a window (window coordinates, cut at its frame) ---------- */
  function win100(w, o) {
    o = o || {}; var h, V, X = o.no ? "sha100" : ""; if (w === "elephant") { V = [50, 95, 200, 150, "-100 -146 200 150"]; h = gAt(0, -26, 0.76, ele99({ red: 3, face: o.no ? "sad" : "happy" })) + (o.got ? '<path d="M-100 4 V-34 Q-60 -52 -34 -26 Q0 -8 34 -26 Q60 -52 100 -34 V4Z" fill="#E5723A"' + s19(K19, 5) + '/><path d="M-78 -42 V4 M-50 -36 V4 M-20 -18 V4 M20 -18 V4 M50 -36 V4 M78 -42 V4 M-100 -14 H100"' + s19("#FFD23F", 5) + "/>" : ""); }
    else if (w === "mouse") { V = [282, 198, 60, 56, "-30 -53 60 56"]; h = (o.got ? R30(-28, -40, 56, 40, 14, "#fff", K19, 3.4) + '<path d="M-20 -8 H20"' + s19("#8FD6FA", 4) + "/>" : "") + gAt(0, 3, 0.96, mos99({ red: 1, sad: o.no, wave: o.wave })); }
    else { V = [445, 127, 110, 98, "-55 -94 110 98"]; h = gAt(0, 44, 0.84, who68("mom", o.got ? { L: [-28, -84], R: [28, -84], hold: "" } : o.wave ? { R: [48, -118] } : {})) + (o.got ? R30(-30, -36, 60, 42, 3, "#fff", K19, 4) + gAt(-2, -4, 0.22, ele99({ red: 3 })) : ""); }
    return '<svg x="' + V[0] + '" y="' + V[1] + '" width="' + V[2] + '" height="' + V[3] + '" viewBox="' + V[4] + '"><g class="' + (o.hop ? "hop97" : X) + '">' + h + "</g></svg>";
  }
  function fth100() { var s = "", i; for (i = 0; i < 12; i++) { var a = i * 0.524, r = 40 + (i % 3) * 22; s += '<g transform="translate(' + (r * Math.cos(a)).toFixed(0) + " " + (r * 0.8 * Math.sin(a)).toFixed(0) + ") rotate(" + i * 47 + ')"><path d="M-13 0 Q0 -11 15 0 Q0 11 -13 0Z M-18 0 H10" fill="#fff"' + s19("#8A96B0", 3) + "/></g>"; } return '<g class="pop69">' + s + "</g>"; }
  // the sign under a window: whose window is it
  function sig100() { var B = function (x, y, w, h, t) { return gAt(x, y, 1, R30(-w / 2, -15, w, 30, 7, "#fff", "#8A5628", 4) + h + tt9(t, 13, 7, 18, "#1E2A4A", 800)); }; return B(143, 277, 130, gAt(-46, 8, 0.12, ele99({})), "Elephant") + B(312, 281, 88, gAt(-28, 8, 0.36, mos99({})), "Mouse") + B(502, 256, 84, '<svg x="-37" y="-12" width="24" height="24" viewBox="-30 -162 60 60">' + who68("mom", {}) + "</svg>", "Mom"); }
  /* ---------- game 2: the cable car in the rain ---------- */
  function sky100() { return R30(0, 0, 600, 340, 0, "#B4C6DB") + '<path d="M-6 250 L90 150 L180 236 L290 130 L400 232 L500 150 L610 240 V340 H-6Z" fill="#8FA9C4"' + s19("#7089A6", 4) + '/><path d="M-6 286 Q150 262 300 284 T606 280 V340 H-6Z" fill="#7CB07A"' + s19("#5A8E5A", 4) + "/>" + '<path d="M0 44 H600"' + s19(K19, 8) + '/><path d="M0 44 H600"' + s19("#8A93A5", 3) + "/>" + '<path d="M382 270 V340 M560 270 V340"' + s19(K19, 20) + '/><path d="M382 270 V340 M560 270 V340"' + s19("#8A5628", 11) + "/>" + R30(338, 262, 280, 20, 4, "#D9974F", K19, 5); }
  function flr100(x, y) { return gAt(x, y, 1, '<path d="M0 22 V-14"' + s19("#1F6B2A", 6) + '/><path d="M-17 -34 L-9 -24 L0 -38 L9 -24 L17 -34 V-20 Q16 -8 0 -8 Q-16 -8 -17 -20Z" fill="#E5324E"' + s19(K19, 4) + "/>"); }
  function hnd100(w, B, o) { var f = F99[w], a = f.A, S = f.sh; o = o || {}; return frg99(w, { A: o.A || [S[0] - a * 0.35, S[1] + a * 0.95], B: B, x: o.x }, o, 0); }
  // [in the car, on the platform]; g: the flower has changed its place
  function car100(id, v, g) {
    var F = function (o) { return gAt(48, -4, 1.18, o); };
    if (id === "sing") { var D = function (p, s) { return gAt(-44, 0, 1.02, fig99("duck", p, {})) + (s ? gAt(-44, -114, 0.72, sin100(0, 0)) : ""); }; return v === "both" ? [D("sing", 1) + gAt(42, -30, 0.8, sit46("cat", { face: "o" })) + gAt(46, -114, 0.72, sin100(0, 0)), ""] : v === "duck" ? [D("sing", 1), gAt(420, 262, 1.1, sit46("cat", {}))] : [D("clap"), gAt(420, 262, 1.1, sit46("cat", { face: "o" })) + sin100(420, 140)]; }
    if (v === "both") return [gAt(-42, -2, 0.8, fig99("bear", "wave", {})) + F(fig99("frog", "wave", {})), ""];
    if (v === "alone") return [F(fig99("frog", "stand", { still: 1 })), gAt(424, 262, 1.02, fig99("bear", "wave", {}))];
    if (v === "give") return [F(hnd100("frog", [44, -46], { x: g ? "" : gAt(47, -56, 0.76, flr100(0, 0)) })), gAt(430, 262, 1.02, '<g transform="scale(-1 1)">' + hnd100("bear", [62, -66], { x: g ? flr100(66, -78) : "", op: g }) + "</g>")];
    return [F(hnd100("frog", [44, -46], { x: g ? gAt(47, -56, 0.76, flr100(0, 0)) : "" })), gAt(430, 262, 1.02, '<g transform="scale(-1 1)">' + hnd100("bear", [66, -66], { x: g ? "" : flr100(72, -78), op: g }) + "</g>")];
  }
  /* ---------- game 3: the kitchen. The pot is high, so the little ones stand on a box ---------- */
  // an empty bowl and a spoon on the table: here somebody eats
  var kit100 = kit99; kit99 = function (o) { o = o || {}; var q = {}, k; for (k in o) q[k] = o[k]; if (!o.soup) q.h = gAt(306, 233, 1, '<path d="M-22 -14 H22 Q20 2 9 4 H-9 Q-20 2 -22 -14Z" fill="#2F7FD9"' + s19(K19, 4) + '/><ellipse cy="-14" rx="22" ry="5.500" fill="#fff"' + s19(K19, 3.4) + "/>") + (o.h || ""); return kit100(q); };
  function box100(x, h) { return R30(x - 34, 300 - h, 68, h, 5, "#7DB3E8", K19, 5) + '<path d="M' + (x - 26) + " " + (300 - h / 2) + " H" + (x + 26) + '"' + s19("#fff", 5) + "/>"; }
  function stc100(w, wild) {
    var b = w === "bear", H = b ? [50, -112] : w === "duck" ? [34, -66] : [36, -58], E = b ? [66, -100] : [58, -50], f = F99[w], dn = [f.sh[0] - f.A * 0.35, f.sh[1] + f.A * 0.95];
    return fr74([0, 1, 2, 3], wild ? 0.4 : 0.9, 0, function (z, i) { var s = (wild ? 14 : 7) * [0, 1, 0, -1][i], h = [H[0] + s * 0.6, H[1] - (wild ? 6 * (i % 2) : 0)], d = '<path d="M' + (h[0] - 4) + " " + (h[1] - 22) + " L" + (E[0] + s + 6) + " " + (E[1] + 6) + '"'; return frg99(w, { A: dn, B: h, x: d + s19(K19, 11) + "/>" + d + s19("#D9974F", 5) + "/>" }, { apron: 1, hat: 1 }, 0); });
  }
  // the cook at the left side (0) or at the right side (1) of the pot
  function cok100(w, side, wild) { if (w === "cat") return '<path d="M194 230 L186 300 M234 230 L242 300 M190 272 H238"' + s19(K19, 9) + "/>" + gAt(214, 238, 1, cat99({ apron: 1, spoon: 1, stir: 1 })); var b = w === "bear", x = side ? (b ? 200 : 208) : b ? 47 : 36; return box100(x, b ? 24 : 56) + gAt(x, b ? 276 : 244, b ? 0.82 : 1, side ? '<g transform="scale(-1 1)">' + stc100(w, wild) + "</g>" : stc100(w, wild)); }
  function frn100(w, v) { return w === "cat" ? gAt(0, 0, 0.94, v ? qud46("cat", { run: 1 }) : sit46("cat", {})) : fig99(w, v ? "dance" : "stand", v ? { t: 0.5 } : { still: 1 }); }
  function crr100(x, y, r) { return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + r.toFixed(0) + ')"><path d="M-20 -7 Q4 -12 24 0 Q4 12 -20 7Z" fill="#F2842B"' + s19(K19, 4) + '/><path d="M-20 0 L-33 -8 M-20 0 L-35 0 M-20 0 L-33 8"' + s19("#1F8F46", 5) + "/></g>"; }
  /* ---------- game 4: one show, middle at (0, 0) on the floor, about 330 wide, 180 high; st: a still picture ---------- */
  function drm100(who, on, side, st) { // a player beside the drum
    var f = F99[who], b = who === "bear", X = b ? 74 : 62, h = b ? [44, -76] : [40, -52], t = b ? [66, -56] : [60, -40];
    function one(i) { var hh = [h[0], h[1] - i * 18], d = '<path d="M' + hh[0] + " " + hh[1] + " L" + t[0] + " " + (t[1] - i * 26) + '"'; return frg99(who, { A: [f.sh[0] - f.A * 0.35, f.sh[1] + f.A * 0.95], B: hh, x: d + s19(K19, 9) + "/>" + d + s19("#F3D9A6", 4) + "/>" }, {}, 0); }
    return '<g transform="scale(' + (side ? -1 : 1) + ' 1)">' + (st ? one(1) : fr74([0, 1, 0, 1], 0.36, side ? 0.09 : 0, function (z) { return one(z); })) + "</g>";
  }
  function catj100(st) { var c = '<g transform="rotate(-8)">' + qud46("cat", { run: 1 }) + "</g>"; return '<ellipse rx="34" ry="5" fill="#8A7A6A"/>' + (st ? gAt(0, -44, 1, c) : '<g class="jmp100">' + c + "</g>"); }
  function sho100(id, v, st) {
    var o = st ? { still: 1 } : {};
    if (id === "jump") { var J = function (w, x, f) { var h = w === "cat" ? catj100(st) : st ? ani76(w, "jump", o) : '<g class="jmq100">' + ani76(w, "jump", { still: 1 }) + "</g>"; return gAt(x, 0, 1.12, f ? '<g transform="scale(-1 1)">' + h + "</g>" : h); }; return v === "both" ? J("dog", -84) + J("cat", 84, 1) : v === "a" ? J("dog", -70) + gAt(96, 0, 1.05, sit46("cat", {})) : J("cat", 76, 1) + gAt(-84, 0, 1.12, cur100("dog")); }
    if (id === "sing") { var F = gAt(st ? -62 : -76, 0, 1.36, fig99("frog", v === "b" ? "clap" : "sing", st ? { still: 1 } : {})), M = gAt(st ? 58 : 76, 0, 0.98, mom100(v === "a" ? "clap" : "sing", st)); return F + M + (v === "b" ? "" : sin100(st ? -72 : -86, -144)) + (v === "a" ? "" : sin100(st ? 108 : 134, -138)); }
    var D = gAt(0, 0, 0.58, drm93({})), B = function (h) { return gAt(-98, 0, 1, h); }, K = function (h) { return R30(56, -26, 70, 26, 5, "#7DB3E8", K19, 5) + gAt(86, -26, 1.12, h); };
    return v === "both" ? B(drm100("bear", 1, 0, st)) + K(drm100("duck", 1, 1, st)) + D + not99(-20, -92, "#1D6FB8") + not99(26, -106, "#C2255C") : v === "a" ? B(drm100("bear", 1, 0, st)) + D + gAt(116, 0, 1, chr93(gAt(0, 0, 1.1, fig99("duck", "clap", { sit: 1, still: st ? 1 : 0 })))) + not99(6, -96, "#1D6FB8") : K(drm100("duck", 1, 1, st)) + D + gAt(-112, 0, 0.92, chr93(fig99("bear", "sleep", {}))) + zz100(-66, -160) + not99(6, -96, "#1D6FB8");
  }
  function pos100(id, v, on) { return R30(-90, -86, 180, 172, 10, on ? "#FFE14D" : "#FFF6DF", K19, 6) + R30(-80, -76, 160, 152, 5, { jump: "#CFEBC4", sing: "#D7E6FB", drum: "#FBDDE6" }[id]) + gAt(0, { jump: 44, sing: 62, drum: 56 }[id], { jump: 0.48, sing: 0.58, drum: 0.5 }[id], sho100(id, v, 1)) + '<circle cy="-78" r="6" fill="#E5324E"' + s19(K19, 3.4) + "/>"; }
  // the noses of the band look out between the curtains
  function nos100(id) { var P = { jump: gAt(0, -92, 1.1, gAt(0, 0, 1, sit46("cat", {}))) + gAt(0, 0, 1.1, '<svg x="-60" y="-130" width="120" height="130" viewBox="6 -106 82 89">' + ani76("dog", "stand", { still: 1 }) + "</svg>"), sing: gAt(0, -70, 1, who68("mom", {})) + gAt(0, 0, 1.3, fig99("frog", "stand", { still: 1 })), drum: gAt(0, -78, 1, fig99("bear", "stand", { still: 1 })) + gAt(0, 0, 1.2, fig99("duck", "stand", { still: 1 })) }[id]; return gAt(300, 0, 1, '<path d="M-10 40 Q-34 150 -30 268 H30 Q34 150 10 40Z" fill="#3B1520"/><clipPath id="ns100"><path d="M-10 40 Q-34 150 -30 268 H30 Q34 150 10 40Z"/></clipPath><g clip-path="url(#ns100)">' + gAt(0, 268, 0.96, P) + "</g>"); }
  /* ---------- Elephant on its feet, 210 high, about 190 wide ---------- */
  function els100(o) { var K = s19(K19, 5); return [-44, -16, 16, 44].map(function (x) { return R30(x - 15, -50, 30, 50, 8, "#8FA5C4", K19, 5) + '<path d="M' + (x - 9) + " -4 h5 M" + (x + 1) + ' -4 h5"' + s19("#fff", 4) + "/>"; }).join("") + '<ellipse cy="-74" rx="74" ry="50" fill="#9DB2CF"' + K + "/>" + gAt(0, -84, 0.84, ele99(o || { face: "happy" })); }
