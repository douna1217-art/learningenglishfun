  /* ===================== The Midnight Accordion, the lesson: the moving accordion, the places and the tasks (accordion, hall, lab, album, stadium ... come from hd/accordion.js) ===================== */
  function speakerEl(key) { var s = SPK[key]; return s === "k" ? $("kmx") : s === "v" ? $("rep") : s === "w" ? $("rp2") : s === "a" ? $("gmx") : s === "d" ? $("ddx") : s === "t" ? $("prof") : s === "r" ? $("none") : $("mos") || $("mo"); }
  // colours in the text next to the picture
  function A33(t) { return '<b class="ca33">' + t + "</b>"; }
  function B33(t) { return '<b class="cb33">' + t + "</b>"; }
  function P33(t) { return '<b class="cp33">' + t + "</b>"; }
  function L33a(t) { return '<b class="cl33">' + t + "</b>"; }
  /* ---------- time: a new picture stops every animation of the old one ---------- */
  var TK33 = 0;
  function sc33(o) { TK33++; o.grp = (o.grp || "") + '<g id="acc"></g>'; st28(o); }
  function lt33(f, ms) { var t = TK33; later(function () { if (t === TK33) f(); }, ms); }
  function at33(key, w, f, nth, plus) { lt33(f, Math.max(0, wAt(key, w, nth) + (plus || 0))); }
  function tw33(ms, f, end) { var t0 = vnow(), t = TK33; (function go() { if (t !== TK33) return; var u = Math.min(1, (vnow() - t0) / ms); f(u); if (u < 1) later(go, 30); else if (end) end(); })(); }
  function es33(u) { return u * u * (3 - 2 * u); }
  /* ---------- sounds ---------- */
  function ab33(f, at, len, v) { bz(f, at, len, "sawtooth", v || 0.05); bz(f * 1.006, at, len, "square", (v || 0.05) * 0.5); }
  // the midnight tune: a slow waltz in a minor key
  SFX.tun33 = function () { [[440, 0, 0.5], [523, 0.55, 0.22], [494, 0.8, 0.22], [440, 1.05, 0.5], [330, 1.6, 0.5], [349, 2.15, 0.22], [415, 2.4, 0.22], [440, 2.65, 0.95]].forEach(function (n) { ab33(n[0], n[1], n[2], 0.05); }); [[220, 0], [220, 1.05], [165, 1.6], [220, 2.65]].forEach(function (n) { ab33(n[0], n[1], 0.3, 0.03); }); };
  SFX.sqz33 = function (f) { f = f || 1; ab33(262, 0, 0.3 * f, 0.045); ab33(330, 0.05, 0.3 * f, 0.04); ab33(392, 0.1, 0.36 * f, 0.04); ab33(523, 0.34 * f, 0.4 * f, 0.05); };
  SFX.hnk33 = function () { ab33(196, 0, 0.16, 0.07); ab33(185, 0.2, 0.34, 0.07); };
  SFX.bel33 = function () { for (var i = 0; i < 12; i++) [[196, 0.24], [392, 0.1], [523, 0.05]].forEach(function (n) { bz(n[0], i * 0.34, 0.8, "sine", n[1]); }); };
  SFX.clp33 = function () { bz(1500, 0, 0.04, "square", 0.3); bz(240, 0, 0.09, "square", 0.3); };
  SFX.lab33 = function () { [0, 0.22, 0.44].forEach(function (d) { bz(880, d, 0.09, "square", 0.05); }); bz(1760, 0.7, 0.3, "square", 0.05); };
  SFX.alb33 = function () { [[392, 0], [523, 0.3], [659, 0.6], [587, 0.9], [523, 1.2], [659, 1.5], [784, 1.8]].forEach(function (n) { bz(n[0], n[1], 0.7, "sine", 0.11); bz(n[0] / 2, n[1], 0.5, "triangle", 0.05); }); };
  SFX.pag33 = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.5), f = c.createBiquadFilter(), g = c.createGain(); f.type = "highpass"; f.frequency.setValueAtTime(1500, t); f.frequency.linearRampToValueAtTime(4000, t + 0.4); n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.15, 0.18, 0.3); n.start(t); };
  SFX.spo33 = function () { [[523, 0], [523, 0.14], [523, 0.28], [698, 0.42], [659, 0.7], [698, 0.84], [880, 0.98]].forEach(function (n) { bz(n[0], n[1], 0.16, "sawtooth", 0.07); bz(n[0] / 2, n[1], 0.16, "square", 0.05); }); SFX.cheer(); };
  SFX.whi33 = function () { [2100, 2250, 2100, 2250, 2100, 2250].forEach(function (f, i) { bz(f, i * 0.07, 0.08, "sine", 0.12); }); };
  SFX.hrn33 = function () { [[349, 0], [440, 0.14], [523, 0.28]].forEach(function (n) { bz(n[0], n[1], 0.2, "sawtooth", 0.08); }); };
  SFX.qui33 = function () { [[523, 0], [659, 0.15], [784, 0.3], [1047, 0.45], [784, 0.6], [1047, 0.75]].forEach(function (n) { bz(n[0], n[1], 0.18, "triangle", 0.2); }); };
  /* ---------- the accordion that really moves. p 0: open ... 1: closed; hole "l" the letter is in, "" its place is empty, "a" the apostrophe is in.
     At rest every picture is squ33(key, 0 | 1 | 2) itself ---------- */
  function fr33(key, p, hole, o) {
    o = o || {}; var q = C33[key], A = q[0].split(""), B = q[1].split("").slice(1), W = 46, g = 44 * (1 - p), H = hole === "l" ? 46 : 46 - 20 * p, tot = A.length * W + g + H + B.length * W, w = tot + 26, x = -tot / 2, h, R = { w: w, h: "", a: [], b: [], hole: null };
    A.forEach(function (c) { R.a.push(x + W / 2); x += W; }); x += g; R.hole = [x + H / 2, -14 * p - (hole === "a" ? 5 * (1 - p) : 0)]; x += H; B.forEach(function () { R.b.push(x + W / 2); x += W; });
    if (!o.noB && !o.jig && ((p === 0 && hole !== "a") || p === 1)) { h = squ33(key, p === 1 ? 2 : hole ? 0 : 1, { on: o.on, eyes: o.eyes, face: o.face, s: o.s }); R.h = h.h; return R; }
    h = acc33(w, o); A.forEach(function (c, i) { h += gAt(R.a[i], 0, 1, tile33(c, "a")); });
    if (hole !== "l" && !o.noB && p < 0.7) h += R30(R.hole[0] - H / 2 + 2, -26, H - 4, 52, 9, "#FBE3DC", "#7A1420", 3);
    if (hole === "a") h += gAt(R.hole[0], R.hole[1], 0.95, apo33(1));
    if (!o.noB) { if (hole === "l") h += gAt(R.hole[0] + (o.jig || 0), 0, 1, tile33(q[2], "b", { on: 1 })); B.forEach(function (c, i) { h += gAt(R.b[i], 0, 1, tile33(c, "b", { on: o.on === i + 1 })); }); }
    R.h = h; return R;
  }
  var AQ33 = null;
  // o.hole, o.p, o.fl: letters that lie on the floor already [[letter, x, y]], o.to: where the letter lands, o.fs: size of a letter on the floor
  function ac33(key, x, y, s, o) { AQ33 = Object.assign({ key: key, x: x, y: y, s: s, p: 0, hole: "l", fl: [], fs: 0.8, fly: null, jmp: null, dx: 0 }, o); AQ33.w0 = fr33(key, 0, "").w; if (!AQ33.to) AQ33.to = [x - 40, 306]; dr33(); }
  function po33() { var r = fr33(AQ33.key, AQ33.p, AQ33.hole, AQ33); return [AQ33.x + AQ33.dx + r.hole[0] * AQ33.s, AQ33.y + r.hole[1] * AQ33.s]; }
  function dr33() {
    var a = AQ33, r = fr33(a.key, a.p, a.hole, a), h = ""; if (a.left) a.dx = -(a.w0 - r.w) / 2 * a.s;
    h += a.fl.map(function (f) { return gAt(f[1], f[2], a.fs, tile33(f[0], "b")); }).join("") + gAt(a.x + a.dx, a.y, a.s, r.h);
    if (a.fly) h += '<g transform="translate(' + a.fly[0].toFixed(1) + " " + a.fly[1].toFixed(1) + ") rotate(" + a.fly[2].toFixed(0) + ") scale(" + a.fly[3].toFixed(2) + ')">' + tile33(C33[a.key][2], "b", { on: 1 }) + "</g>";
    if (a.jmp) h += '<g transform="translate(' + a.jmp[0].toFixed(1) + " " + a.jmp[1].toFixed(1) + ") rotate(" + a.jmp[2].toFixed(0) + ") scale(" + a.s + ')">' + apo33(1, { up: 1 }) + "</g>";
    setG("acc", h);
  }
  // the letter wiggles: no room
  function jg33(ms) { tw33(ms, function (u) { AQ33.jig = u < 1 ? Math.sin(u * ms / 22) * 5 : 0; dr33(); }); }
  // the letter flies out, high over the bellows, and falls on the floor
  function out33(ms, cb) {
    var a = AQ33, p0 = po33(), to = a.to, up = Math.min(a.up || 120, p0[1] - 26 + (to[1] - p0[1]) * 0.25); a.jig = 0; a.on = undefined; a.hole = ""; SFX.whoosh(); SFX.pop();
    tw33(ms, function (u) { a.fly = [p0[0] + (to[0] - p0[0]) * u, p0[1] + (to[1] - p0[1]) * u * u - up * 4 * u * (1 - u) * (1 - u * 0.4), 360 * u, a.s + (a.fs - a.s) * u]; dr33(); }, function () { a.fly = null; a.fl = a.fl.concat([[C33[a.key][2], to[0], to[1]]]); dr33(); SFX.tap(); if (cb) cb(); });
  }
  // the apostrophe jumps into the empty place
  function in33(ms, cb) {
    var a = AQ33, h = po33(), f = a.from || [a.x + 190 * a.s, a.y - 118 * a.s]; SFX.boing();
    tw33(ms, function (u) { a.jmp = [f[0] + (h[0] - f[0]) * u, f[1] + (h[1] - 5 * a.s - f[1]) * u - 60 * a.s * 4 * u * (1 - u), 360 * u]; dr33(); }, function () { a.jmp = null; a.hole = "a"; dr33(); SFX.click(); if (cb) cb(); });
  }
  // the bellows close
  function cl33(ms, cb) { var a = AQ33, p0 = a.p, d0 = a.dx; SFX.sqz33(ms / 600); tw33(ms, function (u) { a.p = u === 1 ? 1 : p0 + (1 - p0) * es33(u); if (a.left && u === 1) a.dx0 = a.dx; dr33(); }, function () { if (a.left) { a.left = 0; d0 = a.dx; tw33(260, function (u) { a.dx = d0 * (1 - u); dr33(); }); } if (cb) cb(); }); }
  // the whole squeeze; f 1: 2.2 seconds
  function go33(f, cb) { f = f || 1; jg33(300 * f); lt33(function () { out33(900 * f); }, 310 * f); lt33(function () { in33(600 * f); }, 850 * f); lt33(function () { cl33(600 * f, cb); }, 1500 * f + 40); return 2200 * f + 120; }
  /* ---------- small things ---------- */
  function sgn33(x, y, P, fs, o) { o = o || {}; fs = fs || 30; var W = P.map(function (p) { return p[0] === "☐" ? fs * 1.5 : wd20(p[0], fs); }), sp = fs * 0.26, w = W.reduce(function (a, b) { return a + b; }, 0) + sp * (P.length - 1), cx = x - w / 2, h = R30(x - w / 2 - 16, y - fs * 0.92, w + 32, fs * 1.72, 12, o.f || "#fff", o.k || "#1E2A4A", 4); P.forEach(function (p, i) { var c = { a: K33.a[1], b: K33.b[1], p: K33.p[1] }[p[1]] || K19; h += p[0] === "☐" ? R30(cx, y - fs * 0.62, fs * 1.5, fs * 1.1, 6, "#F1F4FA", "#8A93B0", 3) : tx30(p[0], cx, y + fs * 0.3, fs, c); cx += W[i] + sp; }); return h; }
  function box33(t, zh, x, y, k) { var K = K33[k || "p"], w = wd20(t, 27) + (zh ? wd20(zh, 21) + 12 : 0) + 34; return R30(x - w / 2, y - 24, w, 48, 12, K[2], K[0], 4) + tx30(t, x - w / 2 + 17, y + 9, 27, K[1]) + (zh ? tx30(zh, x - w / 2 + 29 + wd20(t, 27), y + 8, 21, K[1]) : ""); }
  function note33(x, y, c, d) { return gAt(x, y, 1, '<g class="flt32" style="animation-delay:-' + (d || 0) + 's"><path d="M8 0 V-34 Q22 -30 22 -14" fill="none"' + s19(c, 5) + '/><ellipse cx="0" cy="0" rx="10" ry="8" fill="' + c + '"' + s19(K19, 2.6) + "/></g>"); }
  function kim33(x, y, s, a, f) { return kimP(x, y, s, a, f); }
  function mo33(x, y, s) { return '<g id="mos">' + gAt(x, y, s, '<g class="tk30">' + moR({}) + "</g>") + "</g>"; }
  function gm33(x, y, s, a, f) { return '<g id="gmx">' + gAt(x, y, s, '<g class="tk30">' + gma30({ arm: a, face: f }) + "</g>") + "</g>"; }
  function lamp33() { return '<path d="M0 -40 V-26"' + s19(K19, 4) + '/><circle cy="-6" r="34" fill="#FFF0A8"/><path d="M-13 -26 H13 L17 14 H-17Z" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><path d="M0 8 q-9 -12 0 -24 q9 12 0 24Z" fill="#FF9A3C"/>' + R30(-19, 12, 38, 8, 3, "#8A5A08", "#4A2A08", 3); }
  function dad33(x, y, s) { return '<g id="ddx">' + gAt(x, y, s, '<g class="tk30">' + person17("Dad", {}) + gAt(37, -20, 0.55, lamp33()) + "</g>") + "</g>"; }
  /* ---------- 0. midnight in the museum ---------- */
  function clk33(x, y, s) { return gAt(x, y, s, '<circle r="46" fill="#FFF7DF"' + s19("#8A5A20", 9) + "/>" + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return '<path transform="rotate(' + i * 30 + ')" d="M0 -38 V-' + (i % 3 ? 34 : 29) + '"' + s19(K19, i % 3 ? 3 : 5) + "/>"; }).join("") + '<path d="M0 0 V-20 M3 0 V-31"' + s19(K19, 5) + '/><circle r="5" fill="#C7263E"/>'); }
  function open33(w, o) { return gAt(300, 262, 1, stand33()) + gAt(300, 140, 0.86, acc33(w, o)); }
  // the accordion plays by itself for ms; let: letters that fall at these times [[ms, letter, x]]
  function play33(ms, let3) {
    var L = let3 || [], D = L.map(function () { return 0; }), t0 = vnow();
    setG("acc", ""); tw33(ms, function (u) {
      var t = u * ms, w = 78 + 52 * Math.sin(t / 210), h = open33(w, { eyes: 1, face: Math.floor(t / 420) % 2 ? "o" : "" });
      L.forEach(function (q, i) { var v = (t - q[0]) / 1000; if (v < 0) return; if (!D[i]) { D[i] = 1; SFX.pop(); } v = Math.min(1, v); h += '<g transform="translate(' + (300 + (q[2] - 300) * v).toFixed(1) + " " + (130 + 172 * v * v - 150 * v * (1 - v)).toFixed(1) + ") rotate(" + (360 * v).toFixed(0) + ') scale(.8)">' + tile33(q[1], "b") + "</g>"; });
      setG("acc", h);
    }, function () { setG("acc", open33(78, { eyes: 1 }) + fal33()); });
  }
  var FL33 = [["a", 150], ["i", 300], ["a", 450]];
  function fal33(on) { return FL33.map(function (q, i) { return gAt(q[1], 304, 0.8, tile33(q[0], "b", { on: on === i })); }).join(""); }
  function gho33() { return '<g class="flt32"><path d="M-36 6 V-52 Q-36 -96 0 -96 Q36 -96 36 -52 V6 q-12 -14 -24 0 q-12 14 -24 0 q-12 -14 -24 0Z" fill="#fff"' + s19("#7C86A8", 4) + '/><path d="M-22 -30 q8 -8 16 0 M4 -14 q9 -8 18 0" fill="none"' + s19("#C9D2E6", 4) + '/><circle cx="-12" cy="-60" r="6" fill="#1E2A4A"/><circle cx="12" cy="-60" r="6" fill="#1E2A4A"/><path d="M-9 -44 q9 9 18 0" fill="none"' + s19("#1E2A4A", 4) + '/><circle cx="-23" cy="-49" r="6" fill="#FFB3C6"/><circle cx="23" cy="-49" r="6" fill="#FFB3C6"/></g>'; }
  function wnd33() { return '<path d="M-44 -66 H10 q20 0 20 -16 q-2 -14 -16 -12 M-50 -44 H28 q20 2 20 17 q-2 15 -17 12 M-40 -22 H-2 q15 2 14 14 q-4 11 -14 8" fill="none"' + s19("#2F6FA8", 9) + '/><path d="M-44 -66 H10 q20 0 20 -16 q-2 -14 -16 -12 M-50 -44 H28 q20 2 20 17 q-2 15 -17 12 M-40 -22 H-2 q15 2 14 14 q-4 11 -14 8" fill="none"' + s19("#BDE6FF", 4) + "/>"; }
  var SU33 = ["cat", "ghost", "owl", "wind"];
  function sus33(i, on) { return R30(-64, -92, 128, 178, 12, on ? "#FFE98A" : "#FFF7DF", on ? "#E08A00" : "#8A5A20", 5) + gAt(0, 34, 0.98, i === 0 ? who22("cat")("", "") : i === 1 ? gho33() : i === 2 ? owl33({ awake: 1 }) : wnd33()) + tt9(SU33[i], 0, 70, 28, K19, 800); }
  function frm33(x, y, w, h, bg, inn) { return gAt(x, y, 1, R30(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, 6, "#FFC23A", "#8A5A08", 4) + '<svg x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" viewBox="' + -w / 2 + " " + -h / 2 + " " + w + " " + h + '">' + R30(-w / 2, -h / 2, w, h, 0, bg) + inn + "</svg>"); }
  function two33(y, s) { return gAt(-38, y, s, who22("duck")("", "")) + gAt(34, y, s, who22("duck")("", "")); }
  function rev33(n) {
    var X = [110, 300, 490], P = [["#FFD9E8", gAt(0, 74, 1.15, who22("Kim")("", "")), "I", "am"], ["#CFEFF0", gAt(0, 74, 1.15, person17("Ben", {})), "he", "is"], ["#DFF6E6", two33(62, 0.84), "they", "are"]];
    return X.map(function (x, i) { return '<g class="still29">' + frm33(x, 118, 148, 148, P[i][0], P[i][1]) + "</g>" + (i < n ? '<g class="' + (i === n - 1 ? "pop28" : "") + '">' + sgn33(x, 244, [[P[i][2], "a"], [P[i][3], "b"]], 34) + "</g>" : ""); }).join("");
  }
  /* ---------- 1. the slow-motion film ---------- */
  function clap33(op) { return '<g><path d="M-120 -30 H120 V96 H-120Z" fill="#26304F"' + s19("#0E1630", 6) + "/>" + tt9("THE BIG SQUEEZE", 0, 18, 27, "#fff", 800) + '<path d="M-104 34 H104"' + s19("#8A93B0", 4) + "/>" + tt9("SLOW MOTION", 0, 72, 27, "#BFF7E0", 800) + '<g class="' + (op ? "clo33" : "cla33") + '"><path d="M-120 -64 H120 V-32 H-120Z" fill="#fff"' + s19("#0E1630", 6) + "/>" + [0, 1, 2, 3].map(function (i) { return '<path d="M' + (-100 + i * 58) + " -64 h28 l-16 32 h-28Z" + '" fill="#0E1630"/>'; }).join("") + "</g></g>"; }
  function film33(l) { return R30(0, 0, 600, 18, 0, "#0E1630") + R30(0, 312, 600, 18, 0, "#0E1630") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (i) { return R30(8 + i * 41, 4, 18, 10, 2, "#fff") + R30(8 + i * 41, 316, 18, 10, 2, "#fff"); }).join("") + (l ? R30(14, 26, wd20(l, 21) + 48, 34, 8, "#1F5568", "#0E3140", 4) + '<circle class="rec33" cx="32" cy="43" r="7" fill="#FF5A4A"/>' + tx30(l, 46, 50, 21, "#fff") : ""); }
  // the lab without the bottle and the sign: room for people
  function labn33() { var h = lab33(""); return h.slice(0, h.lastIndexOf('<g transform="translate(66 240)')); }
  function labc33() { return R30(0, 0, 600, 330, 0, "#8FC7CC") + '<circle cx="300" cy="165" r="250" fill="#B4E0E2"/><circle cx="300" cy="165" r="176" fill="#D6F3F3"/>'; }
  /* ---------- 2. the family album ---------- */
  function pho33(k) {
    var g = '<path d="M-104 40 Q0 24 104 40 V92 H-104Z" fill="#8FD07C"/>', r = R30(-104, -92, 208, 184, 0, "#FFE3B8") + R30(-104, 50, 208, 42, 0, "#D9935B");
    return '<g class="still29">' + (k === "dad" ? R30(-104, -92, 208, 184, 0, "#BDE6FF") + '<circle cx="74" cy="-62" r="16" fill="#FFD84D"/>' + g + gAt(0, 84, 1.32, person17("Dad", { arm: "wave" })) : k === "mom" ? r + gAt(0, 84, 1.32, person17("Mom", { arm: "wave" })) : k === "drum" ? r + gAt(0, 76, 1.35, drum31({ c: "blue" })) : k === "sing" ? R30(-104, -92, 208, 184, 0, "#5A46A0") + '<path d="M-40 -92 L-74 60 H74 L40 -92Z" fill="#8C6FE0"/>' + R30(-104, 60, 208, 32, 0, "#C98A4B") + gAt(0, 84, 1.3, person17("Mom", { face: "o", arm: "up" })) + note33(-74, 0, "#FFC23A", 0) + note33(68, -16, "#F2688A", 1) : "") + "</g>";
  }
  function pg33(P) { return P.map(function (p, i) { return tt9(p[0], 0, p[2] || (i * 46 - 16), p[3] || 36, { p: K33.p[1], b: K33.b[1], a: K33.a[1] }[p[1]] || K19, 800); }).join(""); }
  // the pages turn: the new ones are under the leaf that flies to the left
  function alb33(L, R, turn) { return album33(L, R) + (turn ? '<g class="lef33">' + R30(302, 44, 252, 238, 6, "#FFFDF4", "#8A5A20", 3) + '<path d="M330 100 H526 M330 140 H526 M330 180 H526 M330 220 H526"' + s19("#E9DFC6", 5) + "/></g>" : ""); }
  function tab33(k, x) { return R30(0, 0, 600, 330, 0, "#F2C9A0") + '<path d="M0 40 H600 M0 120 H600 M0 200 H600 M0 280 H600"' + s19("#E3B184", 4) + "/>" + '<g transform="translate(' + (x || 110) + ' 132) rotate(-4)">' + R30(-92, -104, 184, 208, 5, "#fff", "#8A5A20", 4) + '<svg x="-82" y="-94" width="164" height="170" viewBox="-88 -92 176 184">' + pho33(k) + "</svg></g>"; }
  /* ---------- 3. the race ---------- */
  function hs33() { return '<path d="M-22 -84 Q-24 -114 0 -114 Q24 -114 22 -84" fill="none"' + s19("#26304F", 6) + '/><rect x="-31" y="-92" width="13" height="22" rx="6" fill="#E5533D"' + s19("#7A1408", 3) + '/><rect x="18" y="-92" width="13" height="22" rx="6" fill="#E5533D"' + s19("#7A1408", 3) + "/>"; }
  // the two commentators at their desk
  function com33(id, w, x) { return '<g id="' + id + '">' + gAt(x, 318, 1.25, '<g class="tk30">' + who22(w)("", "") + hs33() + "</g>") + "</g>"; }
  function both33() { return com33("rep", "lion", 180) + com33("rp2", "bear", 420) + R30(40, 256, 520, 80, 10, "#26304F", "#0E1630", 5) + tt9("THE BIG RACE", 300, 305, 34, "#FFD84D", 800) + [262, 338].map(function (x, i) { return '<path d="M' + x + " 256 q" + (i ? 4 : -4) + " -24 " + (i ? 16 : -16) + ' -34"' + s19("#5B6B86", 5) + ' fill="none"/><circle cx="' + (x + (i ? 18 : -18)) + '" cy="218" r="8" fill="#8A93B0"' + s19(K19, 3) + "/>"; }).join(""); }
  function run33(k) { return k === "you" ? gAt(-58, 0, 1, side21("Mia", { run: 1 })) + gAt(40, 0, 1, side21("Ben", { run: 1 })) : k === "we" ? gAt(-64, 0, 1.05, mo28({ run: 1 })) + gAt(40, 0, 1, side21("Kim", { run: 1 })) : gAt(-92, 0, 1.15, side21("duck", { run: 1 })) + gAt(-8, 0, 1.15, side21("duck", { run: 1 })) + gAt(76, 0, 1.15, side21("duck", { run: 1 })); }
  // the team runs through the stadium, again and again
  function team33(k) { return '<g class="run33"><g id="' + (k === "we" ? "kmx" : "tmx") + '">' + gAt(0, 322, 0.92, run33(k)) + "</g></g>"; }
  function scr33(l) { return stad33({}) + R30(28, 16, 544, 196, 14, "#26304F", "#0E1630", 6) + R30(42, 38, 516, 162, 8, "#4A5FA8", "#0E1630", 3) + (l ? R30(50, 3, wd20(l, 20) + 42, 30, 7, "#D6321E", "#7A1408", 3) + '<circle class="rec33" cx="65" cy="18" r="6" fill="#fff"/>' + tx30(l, 78, 25, 20, "#fff") : ""); }
  function win33b() { return stad33({}) + [[110, 80, 246, "youre"], [300, 110, 216, "were"], [490, 80, 246, "theyre"]].map(function (q) { return R30(q[0] - 86, q[2], 172, 330 - q[2], 6, "#FFC23A", "#8A5A08", 5) + gAt(q[0], q[2] + 46, 1, short33(q[3], { fs: 34 })); }).join("") + gAt(110, 244, 1, '<g class="hop33i">' + gAt(-34, 0, 0.95, who22("Mia")("up", "")) + gAt(34, 0, 0.95, person17("Ben", { arm: "up" })) + "</g>") + gAt(300, 214, 1, '<g class="hop33i" style="animation-delay:-.2s">' + gAt(-34, 0, 0.95, moR({})) + gAt(34, 0, 0.95, who22("Kim")("up", "")) + "</g>") + gAt(490, 244, 1, '<g class="hop33i" style="animation-delay:-.4s">' + [-50, 0, 50].map(function (x) { return gAt(x, 0, 0.8, who22("duck")("up", "")); }).join("") + "</g>"); }
  /* ---------- 4. the quiz: instruments are the buzzers ---------- */
  var XQ33 = [218, 368, 520];
  function ins33(i, hit) { return i === 0 ? gAt(0, 0, 0.74, gong33({ hit: hit })) : i === 1 ? gAt(0, 0, 0.98, drum31({ c: "blue" })) : gAt(0, -14, 0.98, horn33()) + '<path d="M-10 -8 L-26 2 M6 -8 L24 2 M-2 -10 V2"' + s19("#5A2E12", 6) + "/>"; }
  function buz33(i, h, hit) { return gAt(XQ33[i], 320, 1, '<rect x="-72" y="-166" width="144" height="168" fill="#fff" fill-opacity="0"/><g class="' + (hit ? "shi33" : "") + '">' + ins33(i, hit) + "</g>" + gAt(0, -138, 1, h)); }
  function tone33(i) { [SFX.gng31, function () { SFX.drm31(2); }, SFX.hrn33][i](); }
  function quiz33(o) { o = o || {}; sc33({ w: hall33({ d: 1, bare: 1 }) + (o.w || ""), grp: o.grp, cast: gm33(66, 320, 1.12, o.arm || "") }); }
  /* ---------- 5. the night watch ---------- */
  // n lamps are on
  function dark33(n) { return hall33({ bare: 1 }).replace("#4B4A82", ["#2E2D5C", "#454486", "#6362A6", "#8E7FB0"][n]).replace("#5E4470", ["#3E2D50", "#5A4270", "#7A5C86", "#9A7490"][n]) + [190, 345, 500].map(function (x, i) { var on = i < n; return '<path d="M' + x + ' 22 V50"' + s19("#14183A", 5) + "/>" + (on ? '<circle cx="' + x + '" cy="72" r="32" fill="#FFE98A"/>' : "") + '<path d="M' + (x - 26) + " 70 Q" + x + " 26 " + (x + 26) + ' 70Z" fill="' + (on ? "#FFC23A" : "#5B6B86") + '"' + s19("#14183A", 4) + '/><circle cx="' + x + '" cy="76" r="10" fill="' + (on ? "#FFF7DF" : "#3A4260") + '"' + s19("#14183A", 3) + "/>"; }).join(""); }
  /* ---------- the tasks ---------- */
  var HP33 = "Tap the letter that flies out <small>点一点飞出去的字母</small>";
  // letters that stay: one sentence each
  var XM = ["xm", "The m stays. We still hear the m in the contraction.", "m 留下来。在缩写形式里，我们还能听到 m。"], XS = ["xs", "The s stays. We still hear the s in the contraction.", "s 留下来。在缩写形式里，我们还能听到 s。"], XR = ["xr", "The r stays. We still hear the r in the contraction.", "r 留下来。在缩写形式里，我们还能听到 r。"], XE = ["xe", "The e stays. The e stays behind the r.", "e 留下来。e 还是跟在 r 的后面。"], XP = ["xp", "No letter was taken out here. The apostrophe takes the empty place.", "这里没有去掉字母。撇号要站在空出来的位置上。"];
  [XM, XS, XR, XE].forEach(function (x) { x[1] = x[1].replace(/\b([msre])\b/g, L33a("$1")); });
  var NO33 = { am: [null, XM], is: [null, XS], are: [null, XR, XE] };
  function bt33(i) { var r = fr33(AQ33.key, 0, "l"); return [AQ33.x + (i ? r.b[i - 1] : r.hole[0]) * AQ33.s, AQ33.y]; }
  function ltr33(i) { var p = bt33(i); return gAt(p[0], p[1], AQ33.s, '<rect x="-23" y="-62" width="46" height="124" fill="#fff" fill-opacity="0"/><g>' + tile33(C33[AQ33.key][1].charAt(i), "b") + "</g>"); }
  // one letter goes; f(): what happens then (default: the whole squeeze)
  function LET33(key, K, ini, en, zh, ok, okzh, o) {
    o = o || {}; var n = C33[K][1].length;
    return PIC29(key, n, 0, ltr33, function () { ini(); AQ33.noB = 1; dr33(); }, en, zh, ok, okzh, NO33[C33[K][1]], Object.assign({ hint: HP33, bad: function (i) { SFX.hnk33(); cls("p" + i, "hop33"); lt33(function () { cls("p" + i, "hop33", false); }, 900); return 850; }, good: function () { setG("its", ""); AQ33.noB = 0; dr33(); if (o.only) { out33(900); return 1100; } return go33(1.05); } }, o));
  }
  // push the accordion together. q.pick: first the letter, then the push
  function sqTask(q, cb) {
    var H = "Push the accordion together, or tap the yellow arrow <small>把手风琴推合起来，也可以点黄色箭头</small>"; q.hint = q.pick ? HP33 : H;
    var U = base21(q), T = U.T, a = AQ33, n = C33[a.key][1].length, popped = 0, t = 0, fin = 0, c, off = {};
    T.kind = "sqz"; T.t = 0; T.items = []; T.sel = "#hnd"; T.dir = [-64 * a.s, 0];
    function pop(cb2) { popped = 1; out33(850); lt33(function () { in33(480, function () { popped = 2; if (cb2) cb2(); }); }, 420); }
    function push() {
      T.phase = "push"; q.hint = H; if (!T.ready) { T.ready = true; U.busy = false; U.hint(); } a.left = 1;
      var x = a.x + (fr33(a.key, 0, "").w / 2 + 26) * a.s; setG("its", '<g id="hnd" class="grabT" style="transform:translate(0px,0px)"><rect x="' + (x - 34 * a.s - 8) + '" y="' + (a.y - 84 * a.s) + '" width="' + (68 * a.s + 50) + '" height="' + 168 * a.s + '" fill="#fff" fill-opacity="0"/>' + gAt(x + 4, a.y, 1, '<g class="psh33"><path d="M-30 0 L-2 -24 V-10 H28 V10 H-2 V24Z" fill="#FFD84D"' + s19("#8A5A08", 4) + "/></g>") + "</g>"); c = $("hnd");
      c.addEventListener("pointerdown", function (ev) {
        if (!U.ok() || fin) return; ev.preventDefault(); hush32(); var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, t0 = t, md = 0;
        function mv(e) { if (!U.live() || fin) return; var d = (sx - e.clientX) * k; if (Math.abs(d) > 5) md = 1; if (!md) return; t = Math.max(0, Math.min(1, t0 + d / (64 * a.s))); T.t = t; if (t > 0.25 && !popped) pop(function () { if (!fin) { a.p = t * 0.9; dr33(); } }); if (popped !== 1) a.p = popped ? t * 0.9 : Math.min(t, 0.25); dr33(); c.style.transform = "translate(" + -(a.w0 - fr33(a.key, a.p, a.hole).w) * a.s + "px,0px)"; if (t >= 0.97) end(); }
        function up() { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (!U.live() || fin) return; if (!md || t > 0.75) end(); }
        document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
    }
    function end() { if (fin) return; fin = 1; U.lock(); setG("its", ""); function z() { cl33(520, function () { sparkle(a.x, a.y, true); lt33(function () { U.yes(cb); }, 350); }); } if (popped === 2) z(); else if (!popped) pop(z); else (function w() { if (popped === 2) z(); else lt33(w, 40); })(); }
    if (!q.pick) return push();
    T.phase = "pick"; T.ans = 0; T.nos = NO33[C33[a.key][1]].map(function (x) { return x && x[0]; }); a.noB = 1; dr33(); var h = "", i; for (i = 0; i < n; i++) { T.items.push("p" + i); h += itm("p" + i, ltr33(i), "grabT"); } setG("its", h);
    T.items.forEach(function (id, j) { $(id).addEventListener("pointerdown", function (ev) {
      if (!U.ok(j) || off[j] || T.phase !== "pick") return; ev.preventDefault(); U.stop(); if (off[j]) return; U.busy = true; T.ready = false; chEl.innerHTML = "";
      if (j === 0) { T.phase = "fly"; setG("its", ""); a.noB = 0; SFX.ding(); pop(function () { push(); }); }
      else { SFX.hnk33(); cls(id, "hop33"); lt33(function () { cls(id, "hop33", false); }, 900); U.no(NO33[C33[a.key][1]][j], 850, function () { off[j] = 1; var e = $(id); if (e) e.classList.add("offT"); }, j); }
    }); });
  }
  function SQZ33(key, ini, en, zh, ok, okzh, o) { return [key, en, zh, ini, Object.assign({ act9: "sqz", hint: o && o.pick ? HP33 : "", ok: [key + "ok", ok, okzh], onOk: function () { H9(key + "ok", 700); } }, o)]; }
  /* the place of the apostrophe. q.P: "h" the empty place, "a1" after letter 1 of the first word, "b1" after letter 1 of what stays of the second word */
  function apoTask(q, cb) {
    var U = base21(q), T = U.T, a = AQ33, r = fr33(a.key, 0, ""), H = q.H, off = {}, c, need = q.P.indexOf("h");
    var P = q.P.map(function (k) { var n = +k.charAt(1) - 1, x = k === "h" ? r.hole[0] : k.charAt(0) === "a" ? r.a[n] + 23 : r.b[n] + 23; return { x: a.x + x * a.s, y: a.y - 5 * a.s, by: a.y + 50 * a.s }; });
    T.kind = "spot"; T.ids = q.P.map(function (p, i) { return i; }); T.need = [need]; T.nk = q.P.map(function (p) { return p === "h" ? null : XP[0]; });
    setG("its", P.map(function (p, i) { return pad32(i, p); }).join("") + '<g id="cmd" class="mvT grabT" style="transform:translate(0px,0px)"><g>' + gAt(H[0], H[1], 1, '<g class="wig32">' + R30(-30, -32, 60, 64, 13, "#fff", K33.p[0], 4) + apo33(1.05) + "</g>") + "</g></g>"); c = $("cmd");
    function mv(x, y, ms) { c.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; c.style.transform = "translate(" + x + "px," + y + "px)"; }
    function go(i) {
      if (!U.ok(i) || off[i]) return; U.stop(); if (off[i]) return; U.busy = true; T.ready = false; chEl.innerHTML = ""; var p = P[i], dx = p.x - H[0], dy = p.y - H[1];
      if (i === need) { mv(dx, dy, 380); later(function () { setG("its", ""); a.hole = "a"; dr33(); SFX.click(); cl33(700, function () { sparkle(a.x, a.y, true); U.yes(cb); }); }, 400); }
      else { mv(dx * 0.72, dy * 0.72 - 10, 300); later(function () { c.firstChild.classList.add("bnc32"); SFX.hnk33(); }, 310); later(function () { c.firstChild.classList.remove("bnc32"); mv(0, 0, 250); }, 1500); U.no(XP, 1450, function () { off[i] = 1; var g = $("g" + i); if (g) g.classList.add("offT"); }, i); }
    }
    P.forEach(function (p, i) { $("g" + i).addEventListener("pointerdown", function (ev) { ev.preventDefault(); go(i); }); });
    c.addEventListener("pointerdown", function (ev) {
      if (!U.ok()) return; ev.preventDefault(); var b = $("sv").getBoundingClientRect(), k = 600 / b.width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0; c.firstChild.classList.add("hld32");
      function m(e) { dx = (e.clientX - sx) * k; dy = (e.clientY - sy) * k; if (U.live()) mv(dx, dy, 0); }
      function up() { document.removeEventListener("pointermove", m); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (!U.live()) return; c.firstChild.classList.remove("hld32"); var best = -1, bd = 58; P.forEach(function (p, i) { if (off[i]) return; var x = H[0] + dx - p.x, y = H[1] + dy - p.y, d = Math.min(Math.sqrt(x * x + y * y), Math.sqrt(x * x + Math.pow(H[1] + dy - p.by, 2))); if (d < bd) { bd = d; best = i; } }); if (best >= 0 && U.ok(best)) go(best); else { mv(0, 0, 300); SFX.whoosh(); } }
      document.addEventListener("pointermove", m); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  function APO33(key, ini, en, zh, ok, okzh, o) { return [key, en, zh, ini, Object.assign({ act9: "apo", nos: [XP], hint: "Put the apostrophe in its place: drag, or tap a round button <small>把撇号放到正确的位置：拖过去，或者点一个圆按钮</small>", ok: [key + "ok", ok, okzh], onOk: function () { H9(key + "ok", 700); } }, o)]; }
  function act9Task(q, cb) { var a = q.act9; return a === "sqz" ? sqTask(q, cb) : a === "apo" ? apoTask(q, cb) : a === "order" ? ordTask(q, cb) : a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
  // the guess of the first part comes back; nobody says if it is right
  function BACK33() {
    var f = function () { var g = gget19(), k = g === null ? "j4" : "j" + g; sc33({ w: dark33(3) + open33(60, {}), cast: kim33(110, 322, 1.4) + (g === null ? "" : gAt(490, 206, 1, sus33(g, 1))) }); SFX.nig32(); H9(k, 600); };
    var s = XL13.j4.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null ? "j4" : "j" + g].concat([f]); }; return s;
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(hall33({}) + gAt(300, 262, 1, stand33()) + gAt(300, 140, 0.9, acc33(110, { eyes: 1, face: "o" })) + note33(170, 90, "#FFC23A", 0) + note33(430, 70, "#F2688A", 1) + FL33.map(function (q, i) { return gAt(q[1], 300, 0.9, tile33(q[0], "b")); }).join("") + gAt(90, 326, 1.35, who22("Kim")("up", "o")) + gAt(524, 326, 1.2, moR({}))) + "</svg>"; }
  /* ---------- 6. the big sheet of music ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33" id="poster"></div>'); post33(); }
  function post33() {
    function im(h, s) { s = s || 1; return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(gAt(150, 80, s, h)) + "</svg>"; }
    function row(n, k, t, zh, h, mean, ex) { var c = K33[k]; return '<div class="prow" id="pr_' + n + '" style="border-color:' + c[0] + ';background:#fff"><div class="pn" style="color:' + c[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + "</small></div>" + h + '<div class="pt"><span class="mn">' + mean + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function wd(t, id) { return '<b id="' + id + '" style="background:' + K33.p[2] + ";color:" + K33.p[1] + '">' + t + "</b>"; }
    function lt(c) { return '<b class="ltr33">' + c + "</b>"; }
    function fly(key, ch) { return im(fr33(key, 0, "").h + gAt(fr33(key, 0, "").hole[0], -78, 0.9, '<g transform="rotate(14)">' + tile33(ch, "b", { on: 1 }) + "</g>"), 0.73); }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-110 -80 220 160">' + kill19(acc33(90, { eyes: 1 })) + '</svg>THE ACCORDION RULE<svg viewBox="-26 -28 52 56">' + kill19(apo33(1, { up: 1 })) + "</svg></div>" +
      row(1, "p", "contraction", "缩写形式", im(squ33("hes", 2, { nolab: 1 }).h, 0.95), "two words in one", '<b class="wa33">he</b> + <b class="wb33">is</b> = ' + wd("he's", "e1")) +
      row(2, "b", "am", "", fly("im", "a"), "the letter " + lt("a") + " leaves", wd("I'm", "e2")) +
      row(3, "b", "is", "", fly("hes", "i"), "the letter " + lt("i") + " leaves", wd("he's", "e3a") + wd("she's", "e3b") + wd("it's", "e3c")) +
      row(4, "b", "are", "", fly("were", "a"), "the letter " + lt("a") + " leaves", wd("you're", "e4a") + wd("we're", "e4b") + wd("they're", "e4c")) +
      row(5, "p", "apostrophe", "撇号", im(apo33(2.6, { up: 1 }), 1), "stands where the letter was", '<span id="e5" class="ap33">' + "I<i>'</i>m &nbsp; he<i>'</i>s &nbsp; we<i>'</i>re</span>"); SFX.ding();
  }
