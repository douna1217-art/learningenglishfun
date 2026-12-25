  /* ===================== Grandma's Secret Code, the lesson: the sentence with its letter box, the places and the tasks (Grandma, stamps, sea, Alaska ... come from ge/grandma.js) ===================== */
  function speakerEl(key) { var s = SPK[key]; return $({ t: "prof", a: "gma", v: "cap" }[s] || "none") || (s === "m" ? $("mos") || $("mo") : null); }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(st30({ lit: 1, party: 1, sign: sign30(["York", "Street"], 22, { kind: "pro" }) }) + gAt(236, 318, 1.35, gma30({ arm: "wave", hat: "sun" })) + gAt(86, 322, 0.98, np23(mo(0, 0, 1))) + gAt(376, 322, 0.62, np23(prof(0, 0, 1)))) + "</svg>"; }
  // the empty box in the line under the stage: the letter goes in only after the right answer
  function bx(l) { return '<i class="bx30" data-l="' + l + '"></i>'; }
  function bw(l, w) { return '<span style="white-space:nowrap">' + bx(l) + w + "</span>"; }
  /* ---------- the sentence on the stage; LN remembers where the words are ---------- */
  var LN = {}, C = "com", Q = "pro";
  function ln30(P, o) {
    o = o || {}; var y = o.y || 44, r = line30(P.map(function (p, i) { var n = P[i + 1]; return n && D30[n[1]] && n[1] !== p[1] ? [p[0] + " ", p[1]] : p; }), o.x || 300, y, o.fs || 35, o.max || 584, o.put); LN = { mid: r.mid, at: r.at, fs: r.fs, y: y, P: P, o: o, lw: r.lw };
    setG("sb", '<g id="pgw"><g class="' + (o.pop ? "pop" : "") + '">' + r.h + "</g></g>"); setG("ui", "");
  }
  // the label right under words i to j, in their colour
  function lb30(i, j, k, t, zh) {
    var c = D30[k], fs = 19; t = t || (k === C ? "common noun" : "proper noun"); zh = zh || (k === C ? "普通名词" : "专有名词"); var w = Math.max(w22(t, fs), zh.length * 17) + 18, x = Math.max(w / 2 + 6, Math.min(594 - w / 2, (LN.mid[i] + LN.mid[j]) / 2)), y = LN.y + LN.fs * 1.05 + 5;
    if (LN.o.one) { w = w22(t, 17) + zh.length * 16 + 28; add22('<g class="cldn16">' + R30(x - w / 2, y, w, 26, 8, "#fff", c[1], 3.4) + tt9(t + " " + zh, x, y + 19, 17, c[1], 800) + "</g>"); return; }
    add22('<g class="cldn16">' + R30(x - w / 2, y, w, 46, 8, "#fff", c[1], 3.4) + tt9(t, x, y + 20, fs, c[1], 800) + tt9(zh, x, y + 39, 16.5, K19, 700) + "</g>");
  }
  // a ring round the first letter of word i
  function rg30(i, k) { var f = LN.fs; add22('<g transform="translate(' + LN.at[i] + " " + LN.y + ')"><g class="rng30"><circle r="' + f * 0.62 + '" fill="none"' + s19(D30[k][1], 4) + "/></g></g>"); }
  function tile30(l) { var cap = l === l.toUpperCase(); return R30(-45, -46, 90, 92, 13, "#fff", K19, 5) + '<path d="M-32 9 H32"' + s19("#8FA4C4", 3) + "/>" + tt9(l, 0, 9, 54, K19, 800) + tt9(cap ? "capital" : "small", 0, 37, 18, "#4A5878", 800); }
  /* ---------- drag or tap the right letter into the box; a wrong one never lands ---------- g: the word with the box, L: two letters, K: the kinds after the answer */
  function CH30(key, P, g, L, ans, K, en, zh, ok, okzh, no, o) {
    var X = o.C || [[210, 268], [340, 268]], W = P.map(function (p, i) { return i === g ? [p[0], "gap"] : p; }), F = o.F || P.map(function (p, i) { return [p[0], K[i] || ""]; });
    return [key, en, zh, function () { o.ini(); ln30(W, o.pg); setG("its", [0, 1].map(function (i) { return itm("k" + i, '<g transform="translate(' + X[i][0] + " " + X[i][1] + ')"><g>' + tile30(L[i]) + "</g></g>"); }).join("")); },
      { act9: "car", items: ["k0", "k1"], ans: ans, r: 112, at0: function () { return X.map(function (x, i) { return [LN.at[g] - x[0], LN.y - x[1] + (i === ans ? 0 : 92)]; }); }, hint: "Drag a letter into the box, or tap it <small>把字母拖进格子里，也可以点一下</small>",
        good: function () { setG("its", ""); ln30(F, o.pg); sparkle(LN.at[g], LN.y, true); SFX.click(); return (o.good && o.good()) || 500; },
        bad: function (i) { cls("pgw", "shk21"); $("k" + i).querySelector("g g").setAttribute("class", "flu30"); SFX.boing(); later(function () { cls("pgw", "shk21", false); }, 600); return 900 + ((o.bad && o.bad()) || 0); },
        back: function (i) { $("k" + i).querySelector("g g").setAttribute("class", ""); if (o.back) o.back(); },
        onOk: function () { if (o.ok) o.ok(key + "ok"); H9(key + "ok", 900); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- letters on keys: tap every capital letter ---------- ws: words */
  var KY = [];
  function keys30(ws, x, y, w) { var n = ws.join("").length, g = w * 1.12, tot = n * g + (ws.length - 1) * w * 0.7, cx = x - tot / 2 + g / 2; KY = []; ws.forEach(function (t, k) { t.split("").forEach(function (l) { KY.push([l, cx, y, w]); cx += g; }); cx += w * 0.7; }); return KY.map(function (q, i) { return itm("c" + i, key30(i)); }).join(""); }
  function key30(i, on) { var q = KY[i], w = q[3]; return R30(q[1] - w / 2, q[2] - w * 0.68, w, w * 1.36, w * 0.18, on ? "#FFE5DE" : "#fff", on ? "#A32A18" : K19, 4) + tt9(q[0], q[1], q[2] + w * 0.32, w * 0.94, on ? "#D6321E" : K19, 800); }
  function capTask30(q, cb) {
    var U = base21(q), need = [], off = {}, L = q.items; U.T.kind = "all"; U.T.items = L; L.forEach(function (id, i) { if (/[A-Z]/.test(KY[i][0])) need.push(i); }); U.T.need = need.slice(); var left = need.length;
    L.forEach(function (id, i) { var e = $(id); e.classList.add("grabT"); e.addEventListener("pointerdown", function (ev) { if (!U.ok() || off[i]) return; ev.preventDefault(); U.stop(); if (need.indexOf(i) < 0) { U.lock(); cls(id, "shk21"); later(function () { cls(id, "shk21", false); }, 450); U.no(q.no, 350); return; } off[i] = 1; left--; e.firstChild.innerHTML = key30(i, 1); e.classList.remove("grabT"); SFX.pop(); sparkle(KY[i][1], KY[i][2]); if (!left) { U.lock(); later(function () { U.yes(cb); }, 500); } }); });
  }
  /* ---------- the code in its corner, always bottom right ---------- */
  function cod30(n) { return n ? gAt(507, 309, 1, R30(-90, -18, 180, 36, 6, "#fff", K19, 3) + code30(n, 0, 0, 0.3)) : ""; }
  function st30x(o) { st28(o); if (o.n) $("cst").insertAdjacentHTML("afterbegin", '<g id="cod">' + cod30(o.n) + "</g>"); }
  // the new stamp: big first, then it flies to its place
  function new30(n, ms) { add('<g id="stp" class="mv" style="transform:translate(300px,176px) scale(1.25)"><g class="pop">' + stamp30("PARTY".charAt(n - 1)) + "</g></g>"); SFX.chime(); later(function () { var e = $("stp"); if (!e) return; e.style.transition = "transform 800ms ease-in-out"; e.style.transform = "translate(" + (507 + (n - 3) * 34.2) + "px,309px) scale(.3)"; }, ms || 1900); later(function () { if (!$("stp")) return; rm("stp"); if (!$("cod")) $("cst").insertAdjacentHTML("afterbegin", '<g id="cod"></g>'); setG("cod", cod30(n)); SFX.click(); }, (ms || 1900) + 850); }
  /* ---------- the friends ---------- */
  function moh30(hat, s) { return '<g id="mo"><g class="mwig">' + np23(mo(0, 0, 1)).replace(/ id="mo"/, "") + (hat ? gAt(0, -80, 0.9, hatg30(hat)) : "") + "</g></g>"; }
  function gmaP(x, y, s, o) { return '<g id="gma">' + gAt(x, y, s, '<g class="tk30">' + gma30(o) + "</g>") + "</g>"; }
  function capt30(x, y, s) { return '<g id="cap">' + gAt(x, y, s, '<g class="tk30">' + who22("bear")("", "") + gAt(0, -98, 0.92, '<path d="M-30 -4 Q-34 -26 0 -28 Q34 -26 30 -4Z" fill="#fff"' + s19("#1D3F8A", 4) + '/><path d="M-30 -8 H30 L26 6 Q0 12 -26 6Z" fill="#1D3F8A"' + s19(K19, 3) + '/><circle cy="-16" r="6" fill="#FFD84D"' + s19("#A8780A", 2.4) + "/>") + "</g>") + "</g>"; }
  /* ---------- sounds ---------- */
  SFX.mor30 = function () { [[523, 0], [659, 0.2], [784, 0.4], [659, 0.6], [1047, 0.8]].forEach(function (n) { bz(n[0], n[1], 0.28, "sine", 0.16); }); };
  SFX.bee30 = function () { [0, 0.45, 0.9].forEach(function (d) { bz(740, d, 0.1, "square", 0.06); }); bz(1180, 1.35, 0.35, "square", 0.06); };
  SFX.typ30 = function () { [0, 0.09, 0.2, 0.28, 0.4].forEach(function (d, i) { bz(1300 + i * 90, d, 0.03, "square", 0.05); }); };
  SFX.crk30 = function () { var c = ac(); if (!c) return; [0, 0.16, 0.24, 0.42].forEach(function (d) { var n = noise(c, 0.12), g = c.createGain(); n.connect(g); g.connect(c.destination); env(c, g, c.currentTime + d, 0.005, 0.12, 0.08); n.start(c.currentTime + d); }); bz(980, 0.56, 0.12, "square", 0.05); };
  SFX.sbl30 = function () { [[784, 0], [659, 0.7], [988, 1.4], [784, 2.1]].forEach(function (n) { bz(n[0], n[1], 1, "sine", 0.12); bz(n[0] * 2, n[1], 0.6, "sine", 0.03); }); };
  SFX.ech30 = function (all) { [0, 0.4, 0.8].forEach(function (d, i) { (all ? [196, 262, 330] : [262, 392]).forEach(function (f) { bz(f, d, 0.3, "triangle", 0.15 / (i + 1)); }); }); };
  SFX.pia30 = function () { [[262, 0], [523, 0.16], [392, 0.32], [523, 0.48], [262, 0.64], [587, 0.8], [392, 0.96], [659, 1.12], [523, 1.44]].forEach(function (n) { bz(n[0], n[1], 0.14, "triangle", 0.2); bz(n[0] * 2, n[1], 0.07, "square", 0.03); }); };
  SFX.gal30 = function () { for (var i = 0; i < 9; i++) [0, 0.09, 0.18].forEach(function (d) { later(function () { SFX.tap28(0.16); }, (i * 0.36 + d) * 1000); }); };
  SFX.owl30 = function () { [[392, 0, 0.3], [392, 0.5, 0.16], [370, 0.7, 0.5]].forEach(function (n) { bz(n[0], n[1], n[2], "sine", 0.13); }); };
  // the party: a conga line, one, two, three, kick!
  SFX.song30 = function () {
    var c = ac(); if (!c) return; var T = c.currentTime + 0.05, b = 0.28;
    function hit(t, f, v, l) { var o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + l); o.connect(g); g.connect(c.destination); env(c, g, t, 0.004, v, l); o.start(t); o.stop(t + l + 0.05); }
    function shk(t, v) { var n = noise(c, 0.1), f = c.createBiquadFilter(), g = c.createGain(); f.type = "highpass"; f.frequency.value = 6000; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.002, v, 0.04); n.start(t); }
    for (var i = 0; i < 32; i++) { var t = T + i * b, s = i % 4; if (s < 3) hit(t, 190, 0.42, 0.12); else { hit(t, 330, 0.5, 0.2); hit(t, 90, 0.5, 0.2); } shk(t, 0.12); shk(t + b / 2, 0.07); }
    [131, 175, 196, 131].forEach(function (f, k) { [0, 3, 4, 7].forEach(function (q) { bz(f, 0.05 + (k * 8 + q) * b, 0.24, "triangle", 0.3); }); });
    [[523, 0], [523, 1], [523, 2], [784, 3], [698, 4], [659, 5], [587, 6], [784, 7]].forEach(function (n) { [0, 8, 16, 24].forEach(function (q) { bz(n[0] * (q === 8 ? 1.122 : 1), 0.05 + (n[1] + q) * b, n[1] % 4 === 3 ? 0.3 : 0.16, "sawtooth", 0.05); }); });
  };
  /* ---------- 0. the kitchen and the postcard ---------- */
  function kitch30(card) { return kit30() + (card || ""); }
  function lcard30() { return card30({ pic: '<g class="still29">' + lake30() + "</g>", txt: tx30("I am at", 22, 6, 24) + tx30("a lake.", 22, 36, 24) + tx30("Grandma", 22, 76, 21, "#7A3FC0") }); }
  function bcard30() { return card30({ stamp: "", txt: tx30("Read my", -132, -14, 33) + tx30("big letters!", -132, 28, 33) + tx30("Grandma", -132, 74, 24, "#7A3FC0") }); }
  var QM = [[140, 92, [0, 1, 2, 3, 4, 5, 6]], [320, 178, [18, 19, 20]], [430, 88, [9, 10, 11, 12, 13, 14, 15, 16, 17]]];
  function qm30(i, on) { var q = QM[i]; return on ? q[2].map(function (n) { return dot30(LAKES30[n][0], LAKES30[n][1], n); }).join("") : '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="31" fill="#fff"' + s19(K19, 5) + "/>" + tt9("?", q[0], q[1] + 16, 46, "#7A3FC0", 800); }
  /* ---------- 1. the control room ---------- */
  function room30(dots) { return ctrl30({ scr: world30({ dots: dots }) }); }
  var CT = { y: 268, fs: 25, max: 300, one: 1 };
  function pair30() { return boP28(66, 324, 0.56) + moP28(536, 324, 0.72); }
  function fly30(x, y) { var e = $("scr30"); e.style.transformOrigin = "0 0"; e.style.transition = "transform 1500ms ease-in"; void e.getBoundingClientRect(); e.style.transform = "translate(" + (300 - 6 * x) + "px," + (165 - 6 * y) + "px) scale(6)"; SFX.whir(); }
  function knd30(i, on) { var k = i ? Q : C, c = D30[k]; return gAt(i ? 406 : 194, 130, 1, R30(-98, -56, 196, 112, 16, on ? "#FFE98A" : c[2], c[1], on ? 8 : 5) + tt9(i ? "proper noun" : "common noun", 0, -20, 27, c[1], 800) + tt9(i ? "专有名词" : "普通名词", 0, 8, 21, K19, 700) + tt9(i ? "one special place" : "any one", 0, 38, 21, K19, 800)); }
  function boston30() { return city30() + '<path d="M300 100 V200"' + s19(K19, 0.1) + "/>"; }
  /* ---------- 2. the storm ---------- */
  function cabin30(day) { return R30(0, 0, 600, 330, 0, "#B5763A") + '<path d="M0 64 H600 M0 128 H600 M0 192 H600"' + s19("#8A5A2E", 4) + "/>" + '<svg x="150" y="92" width="270" height="128" viewBox="0 20 600 284" preserveAspectRatio="none">' + sea30({ day: day, noship: 1 }) + "</svg>" + R30(150, 92, 270, 128, 12, "none", "#5A3410", 9) + R30(0, 244, 600, 90, 0, "#8A5A2E", "#5A3410", 5) + radio30(46, 178) + '<g transform="translate(470 80)"><g class="lmp30">' + '<path d="M0 -30 V14"' + s19("#5A3410", 5) + '/><path d="M-20 14 H20 L14 44 H-14Z" fill="#FFE27A"' + s19("#A8780A", 4) + "/></g></g>"; }
  function radio30(x, y) { return gAt(x, y, 1, '<path d="M26 -26 L44 -66"' + s19(K19, 5) + "/>" + R30(-36, -26, 72, 50, 8, "#4A5578", K19, 4) + '<circle cx="-14" cy="0" r="14" fill="#C9D3E0"' + s19(K19, 3) + '/><circle class="twl29" cx="18" cy="-10" r="6" fill="#E5533D"/><path d="M8 10 H28"' + s19("#FFD84D", 5) + "/>" + '<path class="twk28" d="M54 -74 q10 -8 8 -20 M66 -64 q18 -14 14 -36"' + s19("#fff", 5) + ' fill="none"/>'); }
  function whl30() { var h = "", i; for (i = 0; i < 4; i++) h += '<path transform="rotate(' + i * 45 + ')" d="M-46 0 H46"' + s19("#5A3410", 9) + "/>"; return '<path d="M430 256 V330"' + s19("#5A3410", 14) + '/><g transform="translate(430 248)"><g class="lmp30">' + h + '<circle r="32" fill="none"' + s19("#5A3410", 14) + '/><circle r="32" fill="none"' + s19("#C98A45", 7) + '/><circle r="10" fill="#FFD84D"' + s19("#5A3410", 4) + "/></g></g>"; }
  function crew30() { return moP28(104, 326, 1.02) + capt30(520, 326, 1.22) + whl30(); }
  function hatw30() { return gAt(210, 262, 1, '<g class="bob30">' + gAt(0, 0, 1.5, hatg30("sun")) + "</g>") + '<rect x="140" y="206" width="140" height="80" fill="#fff" fill-opacity="0"/>'; }
  /* ---------- 3. Alaska ---------- */
  function sleigh30(x, s, still) { return '<g id="sld" class="mv" style="transform:translate(' + x + 'px,300px)"><g><g transform="scale(' + (s || 0.8) + ')">' + sled30(moh30("snow"), { still: still }) + "</g></g></g>"; }
  var TR = [[286, 262], [366, 248], [446, 262], [528, 246]];
  function tr30(i, on) { var q = TR[i]; return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="30" fill="#fff" fill-opacity="0"/>' + gAt(q[0], q[1], on ? 1.25 : 1, '<g class="' + (on ? "" : "glw30") + '"><circle r="19" fill="' + (on ? "#5CE0A8" : "#C48BFF") + '"' + s19(on ? "#1F7A4B" : "#5A2A9E", 4) + "/>" + star5(10, "#fff", "#fff") + "</g>"); }
  /* ---------- 4. the mountain choir: two green Smoky Mountains, three Rocky Mountains ---------- */
  function green30(h) { return h.replace(/fill="#fff"( stroke="#4A5880")/, 'fill="#4E9A6A"$1'); }
  function val30(o) {
    o = o || {}; var G = { c: "#7FC096", f: o.s ? "o" : undefined, bob: o.s }, R = { f: o.r ? "o" : undefined, bob: o.r };
    return sky30("#CDEEFF", "#BDE6FF") + green30(mt30(62, 158, 122, G)) + green30(mt30(176, 160, 146, G)) + mt30(300, 176, 172, Object.assign({ c: "#A9B7D6" }, R)) + mt30(416, 214, 200, R) + mt30(538, 170, 158, Object.assign({ c: "#A9B7D6" }, R)) + '<path d="M0 268 Q150 250 300 268 T600 260 V330 H0Z" fill="#7CC46A"' + s19("#2F7A3A", 4) + "/>";
  }
  function horn30() { return '<path d="M0 -9 L58 -32 V32 L0 9Z" fill="#FFD84D"' + s19("#A8780A", 5) + '/><ellipse cx="58" rx="9" ry="32" fill="#FFF3B0"' + s19("#A8780A", 4) + '/><rect x="-12" y="-11" width="15" height="22" rx="5" fill="#E5533D"' + s19("#8E2415", 4) + "/>"; }
  function hrnI30() { return '<g id="hrn">' + gAt(92, 288, 0.8, '<g class="glw30">' + horn30() + "</g>") + '<rect x="74" y="246" width="84" height="80" fill="#fff" fill-opacity="0"/></g>'; }
  function call30(i, on) { return gAt(i ? 430 : 128, 48, 1, R30(i ? -158 : -116, -32, i ? 316 : 232, 64, 24, on ? "#FFE98A" : "#fff", on ? "#E5533D" : K19, on ? 7 : 5) + tt9(i ? "Hello, Smoky Mountains!" : "Hello, mountains!", 0, 9, 25, K19, 800)); }
  function climb30() { return '<g class="clm30">' + gAt(330, 262, 0.62, '<g transform="rotate(-38)">' + mo28({}) + "</g>") + gAt(284, 296, 0.34, np23(prof(0, 0, 1))) + "</g>"; }
  /* ---------- 5. the old western film ---------- */
  function sep30(h) { return h.replace(/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b/g, function (m, c) { if (c.length === 3) c = c.replace(/./g, "$&$&"); var g = 34 + 0.84 * (0.3 * parseInt(c.slice(0, 2), 16) + 0.59 * parseInt(c.slice(2, 4), 16) + 0.11 * parseInt(c.slice(4), 16)); return "#" + [1, 0.87, 0.67].map(function (k) { return ("0" + Math.min(255, Math.round(g * k)).toString(16)).slice(-2); }).join(""); }); }
  function film30(h) { return sep30(h) + '<g class="scr30"><path d="M130 0 V330 M352 0 V330"' + s19("#FFF3D6", 2) + '/><circle cx="240" cy="210" r="4" fill="#3A2A18"/><circle cx="438" cy="112" r="3" fill="#3A2A18"/></g>' + '<path fill-rule="evenodd" d="M0 0 H600 V330 H0Z M40 8 Q8 8 8 40 V290 Q8 322 40 322 H560 Q592 322 592 290 V40 Q592 8 560 8Z" fill="#1A140C"/>'; }
  function card31(a, b) { return R30(0, 0, 600, 330, 0, "#1A140C") + R30(46, 44, 508, 242, 10, "none", "#F2E3C2", 5) + R30(58, 56, 484, 218, 6, "none", "#F2E3C2", 2) + [[80, 78], [520, 78], [80, 252], [520, 252]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="9" fill="#F2E3C2"/>'; }).join("") + tt9(a, 300, b ? 156 : 182, 50, "#F2E3C2", 800) + (b ? tt9(b, 300, 212, 30, "#F2E3C2", 700) : "") + '<g class="scr30"><path d="M150 0 V330 M392 0 V330"' + s19("#6B5A3E", 2) + "/></g>"; }
  function two30(still) { return gAt(80, 0, 0.92, horse30(moh30("cow"), { still: still })) + gAt(-104, 0, 0.92, horse30(gAt(0, 0, 0.62, np23(prof(0, 0, 1))), { still: still })); }
  function post30(t, x) { return '<path d="M' + x + ' 296 V196"' + s19("#5A3410", 10) + "/>" + gAt(x, 176, 1, t); }
  function thorse30(x, k, s) { return '<g class="' + (k || "") + '">' + gAt(x, 306, s || 1, two30(k === "")) + "</g>"; }
  function gues30(i, on) { return '<g transform="translate(' + [108, 300, 492][i] + ' 164)">' + R30(-88, -86, 176, 172, 17, on ? "#FFE98A" : "#fff", on ? "#E5533D" : K19, on ? 7 : 5) + (i === 0 ? gAt(-24, 62, 1, cake30()) + [["#E5533D", 34, -34], ["#4FA3F0", 60, -14]].map(function (b) { return '<path d="M' + b[1] + " " + (b[2] + 20) + ' Q44 40 48 62"' + s19(K19, 2.4) + ' fill="none"/><ellipse cx="' + b[1] + '" cy="' + b[2] + '" rx="16" ry="20" fill="' + b[0] + '"' + s19(K19, 3) + "/>"; }).join("") : i === 1 ? gAt(0, 54, 1.05, who22("parrot")("", "")) : '<svg x="-76" y="-72" width="152" height="144" viewBox="0 52 285 270">' + scene20("park") + "</svg>" + R30(-76, -72, 152, 144, 8, "none", K19, 3)) + "</g>"; }
  function BACK30() {
    var f = function () { var g = gget19(), k = g === null || g > 2 ? "j3" : "j" + g; st28({ w: street30({ lit: 1, open: 1, party: 1 }), its: g === null || g > 2 ? "" : gAt(300 - [108, 300, 492][g], 6, 1, gues30(g, 1)), cast: moP28(70, 322, 0.8) + boP28(534, 322, 0.62) }); SFX.chime(); if (g === 0) confetti7(); H9(k, 700); };
    var s = XL13.j3.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null || g > 2 ? "j3" : "j" + g].concat([f]); }; return s;
  }
  /* ---------- 6. York Street at night ---------- */
  function street30(o) { o = o || {}; return st30(Object.assign({ sign: sign30(["York", "Street"], 22, o.sg || { kind: "pro" }) }, o)); }
  function tor30(x, y, r) { r = r || 100; return '<g id="tor" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><path fill-rule="evenodd" fill="#0B0F22" d="M-760 -520 H760 V520 H-760Z M' + -r + " 0 a" + r + " " + r + " 0 1 0 " + 2 * r + " 0 a" + r + " " + r + " 0 1 0 " + -2 * r + ' 0Z"/><circle r="' + r + '" fill="none"' + s19("#FFE27A", 6) + "/></g>"; }
  function mot30() { return moP28(52, 324, 0.78) + gAt(92, 288, 1, R30(-14, -8, 40, 16, 5, "#8FA4C4", K19, 3.4) + R30(24, -13, 14, 26, 4, "#4A5578", K19, 3.4) + '<circle cx="4" r="3.5" fill="#E5533D"/><path d="M41 -11 V11"' + s19("#FFE27A", 6) + "/>"); }
  function gst30(a) { return gAt(62, 318, 0.52, np23(prof(0, 0, 1))) + gAt(150, 318, 0.92, who22("dog")("up", "o")) + gmaP(262, 318, 1, { arm: "up", face: "o", hat: "party" }) + gAt(500, 318, 0.92, who22("bunny")("up", "o")) + (a || ""); }
  function table30() { return R30(-62, -58, 124, 12, 4, "#C98A45", "#5A3410", 4) + '<path d="M-48 -46 V0 M48 -46 V0"' + s19("#5A3410", 8) + "/>" + gAt(0, -58, 0.9, cake30()); }
  /* ---------- 7. the conga line ---------- */
  function conga30() { function k(x, h, d) { return gAt(x, 0, 1, '<g class="kick30" style="animation-delay:-' + d + 's">' + h + "</g>"); }
    return st30({ lit: 1, party: 1 }) + gAt(44, 316, 0.46, '<g class="kick30">' + np23(prof(0, 0, 1)) + "</g>") + gAt(338, 316, 1, lap28(20, 7, k(-168, side21("lion", {}), 0) + k(-56, side21("dog", {}), 0.28) + k(56, mo28({}) + gAt(2, -88, 0.62, hatg30("party")), 0) + k(168, gmas30({ hat: "party" }), 0.28))); }
  function swim30() { return lake30() + gAt(210, 276, 1, '<g class="lap28" style="--a:44px;animation-duration:6s">' + swmr30(gmas30({ still: 1 })) + "</g>") + gAt(400, 270, 1, '<g class="lap28" style="--a:40px;animation-duration:5s">' + swmr30(mo28({ still: 1 })) + "</g>"); }
  // a swimmer: only the head and the arms are above the water
  function swmr30(h) { return '<g class="bob30"><svg x="-70" y="-84" width="140" height="84" viewBox="-60 -118 120 72">' + h + '</svg></g><path class="twk28" d="M44 -8 L70 -20 M50 2 H78"' + s19("#fff", 5) + '/><path d="M-66 0 q11 -10 22 0 t22 0 t22 0 t22 0 t22 0 t22 0 V18 H-66Z" fill="#4FA3F0"/><path d="M-66 0 q11 -10 22 0 t22 0 t22 0 t22 0 t22 0 t22 0"' + s19("#fff", 4) + ' fill="none"/>'; }
  function act9Task(q, cb) { var a = q.act9; return a === "every" ? everyTask26(q, cb) : a === "caps" ? capTask30(q, cb) : a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
  // the Ohio River: a green valley with trees and a bridge, no desert
  function ohio30() { return '<rect width="600" height="330" fill="#BDE6FF"/><path d="M0 150 Q150 90 300 140 T600 130 V330 H0Z" fill="#9AD389"' + s19("#3F8F52", 4) + '/><path d="M260 138 Q330 180 250 222 T330 330 H520 Q430 270 440 220 T330 138Z" fill="#4F9FF0"' + s19("#1D3F8A", 4) + '/><path d="M330 200 q14 -8 28 0 M340 262 q14 -8 28 0 M400 300 q14 -8 28 0"' + s19("#D9EFFF", 4) + "/>" + [[70, 200], [150, 250], [90, 310], [520, 190], [560, 270]].map(function (q) { return '<rect x="' + (q[0] - 6) + '" y="' + (q[1] - 8) + '" width="12" height="28" fill="#8A5A34"' + s19("#5B3818", 3) + '/><circle cx="' + q[0] + '" cy="' + (q[1] - 26) + '" r="27" fill="#5DBB63"' + s19("#2E7D43", 4) + "/>"; }).join(""); }
