  /* ===================== The Sixth Bed, the lesson: places and tasks (hotel, puppies, beds, plates come from hf/hotel.js) ===================== */
  function speakerEl(key) { var s = SPK[key]; return $({ k: "kmx", d: "ddx", t: "prof", y: "mia35", b: "ben35", q: "pps", p: "rep", m: "mos" }[s] || "none") || (s === "m" ? $("mo") : null); }
  // words in the text next to the picture: the owner's name in blue, 's in purple. One word for the voice
  function O35(t) { return '<span class="cwT"><b class="ca33">' + t + "</b><b class=\"cp33\">'s</b></span>"; }
  var S35 = '<b class="cs35">s</b>';
  // ☐ in the text, but the voice says the word (dogs and dog's sound the same)
  function H35(say) { return '<span class="cwT" data-say="' + say + '">☐</span>'; }
  /* ---------- sounds ---------- */
  SFX.brk35 = function (n, f) { var c = ac(), i; if (!c) return; for (i = 0; i < (n || 2); i++) { var t = c.currentTime + i * 0.24, o = c.createOscillator(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime((f || 420) * 1.5, t); o.frequency.exponentialRampToValueAtTime((f || 420) * 0.7, t + 0.1); o.connect(g); g.connect(c.destination); env(c, g, t, 0.006, 0.16, 0.11); o.start(t); o.stop(t + 0.14); } };
  SFX.all35 = function () { [420, 560, 340, 640, 480].forEach(function (f, i) { lt33(function () { SFX.brk35(2, f); }, i * 260); }); };
  // night: a slow, quiet tune
  SFX.sec35 = function () { [[330, 0], [392, 0.6], [370, 1.2], [494, 1.8], [330, 3]].forEach(function (n) { bz(n[0], n[1], 0.9, "sine", 0.07); }); };
  // fashion show: a cool bass and a beat
  SFX.fas35 = function (bars) { for (var b = 0; b < (bars || 2); b++) [[110, 0], [110, 0.38], [131, 0.56], [147, 0.94], [165, 1.32], [147, 1.5]].forEach(function (n) { bz(n[0], b * 1.88 + n[1], 0.2, "sawtooth", 0.09); }); for (b = 0; b < (bars || 2) * 4; b++) { bz(62, b * 0.47, 0.12, "sine", 0.3); bz(5200, b * 0.47 + 0.235, 0.04, "square", 0.025); } };
  // the shadow theatre: deep and slow
  SFX.sha35 = function () { [[98, 0, 1.5], [147, 0.1, 1.4], [117, 1.4, 1.5], [175, 1.5, 1.4], [98, 2.8, 2]].forEach(function (n) { bz(n[0], n[1], n[2], "triangle", 0.12); bz(n[0] * 1.004, n[1], n[2], "sawtooth", 0.02); }); };
  SFX.lit35 = function () { [523, 659, 784, 1047].forEach(function (f, i) { bz(f, i * 0.06, 0.3, "triangle", 0.12); }); SFX.clap(); };
  SFX.brf35 = function () { [[523, 0], [587, 0.16], [659, 0.32], [523, 0.48], [784, 0.64], [659, 0.96]].forEach(function (n) { bz(n[0], n[1], 0.16, "triangle", 0.13); }); };
  SFX.pst35 = function () { bz(180, 0, 0.5, "triangle", 0.3); bz(1240, 0, 0.6, "sine", 0.14); };
  /* ---------- people and puppies ---------- */
  function per35(id, w, x, y, s, o, more) { return '<g id="' + id + '">' + gAt(x, y, s, '<g class="tk30">' + person17(w, o || {}) + (more || "") + "</g>") + "</g>"; }
  function mia35(x, y, s, o, more) { return per35("mia35", "Mia", x, y, s, o, more); }
  function dad35(x, y, s, o) { return per35("ddx", "Dad", x, y, s, o); }
  function grdc35() { return '<path d="M-24 -78 Q-28 -100 0 -102 Q28 -100 24 -78Z" fill="#2B3A66"' + s19("#0B1226", 4) + '/><path d="M-27 -78 Q0 -90 27 -78 Q0 -68 -27 -78Z" fill="#0B1226"/>' + star31(0, -90, 6, "#FFD84D", "#9C5E00"); }
  function mog35(x, y, s) { return '<g id="mos">' + gAt(x, y, s, '<g class="tk30">' + moR({}) + grdc35() + "</g>") + "</g>"; }
  function bolt35(x, y, s) { return np23(prof(x, y, s)); }
  // a puppy from the side; o.run, o.still
  function sdog35(n, o) { // o.bare: no scarf
    var q = SD21.dog, c = B19["dog" + PU35[n][0]], p = PU35[n][1], r = (o || {}).run ? "r" : "", h; SD21.dog = [c[0], c[1], c[2], c[1]]; h = side21("dog", o || {}); SD21.dog = q;
    if (!(o || {}).bare) h += '<g class="bb21' + r + '"><path d="M-9 -66 Q4 -52 22 -58 L20 -50 Q2 -44 -12 -58Z M-6 -58 L-26 -52 L-20 -44 L-8 -52Z" fill="' + p[0] + '"' + s19(p[1], 3) + "/></g>"; return (o || {}).still ? h.replace(/class="(lg21|ar21|bb21|er21)[^"]*"/g, "") : h;
  }
  function wave35(x, y) { return '<g fill="none">' + [0, 26, 52].map(function (d) { return '<path d="M' + (x + d) + " " + y + ' q-9 -11 0 -22 t0 -22"' + s19("#8E2415", 9) + '/><path d="M' + (x + d) + " " + y + ' q-9 -11 0 -22 t0 -22"' + s19("#FF8A4A", 5) + "/>"; }).join("") + "</g>"; }
  function bad35(x, y, n, on) { return '<g class="pop28"><circle cx="' + x + '" cy="' + y + '" r="19" fill="' + (on ? "#E5533D" : "#FFD84D") + '"' + s19(on ? "#7A1408" : "#8A4B08", 4) + "/>" + tt9(n, x, y + 10, 28, on ? "#fff" : K19, 800) + "</g>"; }
  /* ---------- things ---------- */
  function hair35b() { return '<path d="M-18 -4 Q-40 20 -20 40 Q2 60 -14 86" fill="none"' + s19("#241A16", 4) + "/>"; }
  function bite35(x, y) { return '<g fill="none">' + [0, 9, 18].map(function (d) { return '<path d="M' + (x + d) + " " + y + ' l4 7 l4 -7"' + s19("#1E2A4A", 2.6) + "/>"; }).join("") + "</g>"; }
  function gball35() { return ball35(PU35.Peanut[1]) + bite35(-14, -24); }
  function chz35() { return '<path d="M-46 0 L-40 -30 L30 -52 Q40 -46 44 -36 Q33 -36 34 -26 Q24 -20 33 -12 Q33 -3 45 0Z" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><path d="M-40 -30 L33 -28" fill="none"' + s19("#8A5A08", 3) + '/><circle cx="-18" cy="-13" r="6" fill="#F0B23C"' + s19("#C98A08", 2) + '/><circle cx="8" cy="-16" r="5" fill="#F0B23C"' + s19("#C98A08", 2) + "/>"; }
  function cup35(c) { return '<path d="M20 -34 Q40 -34 36 -18 Q32 -8 18 -10" fill="none"' + s19(c[1], 9) + '/><path d="M20 -34 Q40 -34 36 -18 Q32 -8 18 -10" fill="none"' + s19(c[0], 4) + '/><path d="M-24 -44 H24 L19 0 H-19Z" fill="' + c[0] + '"' + s19(c[1], 4) + '/><ellipse cy="-44" rx="24" ry="6" fill="#8FD0F5"' + s19(c[1], 3) + "/>"; }
  function pedl35(x, y) { return gAt(x, y, 1, '<path d="M-62 0 H62 L50 62 H-50Z" fill="#FFD84D"' + s19("#8A4B08", 5) + '/><ellipse rx="66" ry="12" fill="#FFF1A8"' + s19("#8A4B08", 5) + "/>"); }
  // Ben with one sock, the other foot is bare
  function ben1s35() { return '<rect x="-14" y="-17" width="13" height="14" fill="#F6C9A0"' + s19(K19, 2.4) + '/><ellipse cx="-9" cy="-2" rx="10" ry="5" fill="#F6C9A0"' + s19(K19, 2.4) + '/><rect x="1" y="-22" width="14" height="20" fill="#2F6FD6"' + s19("#1D3F8A", 2.4) + '/><path d="M2 -15 H14"' + s19("#fff", 4) + '/><ellipse cx="10" cy="-2" rx="11" ry="5.500" fill="#2F6FD6"' + s19("#1D3F8A", 2.4) + "/>"; }
  /* ---------- the name plate, piece by piece. P: [[text, "a" | "p" | "b"]..]; n: so many pieces are written; o.box: an empty box for the others ---------- */
  function plt35(P, fs, n, o) {
    o = o || {}; var W = P.map(function (p) { return Math.max(wd20(p[0], fs), o.min || 0) + (o.pad || 0); }), g = P.map(function (p, i) { return i === 0 ? 0 : p[1] === "p" || p[2] ? (o.pad ? 3 : -fs * 0.07) : fs * 0.32; }), w = W.reduce(function (a, b, i) { return a + b + g[i]; }, 0), x = -w / 2, h = o.nobg ? "" : R30(x - (o.px || 20), -fs * 0.86, w + (o.px || 20) * 2, fs * 1.72, 12, "#fff", "#5B6B86", 5), at = [];
    P.forEach(function (p, i) { x += g[i]; at.push([x + W[i] / 2, W[i]]); if (o.skip) { x += W[i]; return; } if (n === undefined || i < n) h += tt9(p[0], x + W[i] / 2, fs * 0.34, fs, K33[p[1]][1], 800); else if (o.box) h += R30(x + 1, -fs * 0.6, W[i] - 2, fs * 1.16, 7, "#F1F4FA", "#8A93B0", 3); x += W[i]; });
    return { h: h, at: at, w: w };
  }
  function p35(t) { var i = t.indexOf("'s "); return [[t.slice(0, i), "a"], ["'s", "p"], [t.slice(i + 3), "b"]]; }
  // the plate writes itself: owner, 's, thing at the times T (ms)
  function wrt35(t, x, y, fs, T) { function d(n) { setG("grp", gAt(x, y, 1, plt35(p35(t), fs, n, { box: 1 }).h)); if (n) { SFX.pen32 ? SFX.pen32() : SFX.tap(); sparkle(x + plt35(p35(t), fs).at[n - 1][0], y, false); } } d(0); T.forEach(function (ms, i) { lt33(function () { d(i + 1); }, Math.max(200, ms)); }); }
  /* ---------- 0. the security room ---------- */
  function ndin35() { return room35({ t: "night" }) + R30(0, 176, 600, 22, 0, "#7A5A3E", "#231B3A", 5); }
  function nbed35(o) { return beds35(Object.assign({ t: "night", pups: 1 }, o)); }
  function hall35n() { return room35({ t: "night" }) + R30(60, 70, 110, 158, 6, "#7A5A3E", "#231B3A", 6) + '<circle cx="150" cy="156" r="7" fill="#FFD84D"' + s19("#231B3A", 3) + "/>" + R30(430, 70, 110, 158, 6, "#7A5A3E", "#231B3A", 6) + '<circle cx="450" cy="156" r="7" fill="#FFD84D"' + s19("#231B3A", 3) + "/>"; }
  function scrs35(o) { return [nbed35(o), yard35("night"), ndin35(), hall35n()]; }
  var CX35 = [[24, 16], [312, 16], [24, 160], [312, 160]];
  function off35(i) { var p = CX35[i]; return R30(p[0], p[1], 264, 136, 2, "#0B1226") + gAt(p[0] + 132, p[1] + 74, 1, '<g class="pls32"><path d="M-16 -16 A24 24 0 1 0 16 -16" fill="none"' + s19("#8BE08A", 7) + '/><path d="M0 -30 V-6"' + s19("#8BE08A", 7) + "/></g>") + tt9("CAM " + (i + 1), p[0] + 37, p[1] + 22, 15, "#8BE08A", 800); }
  function guard35() { return R30(0, 0, 600, 330, 0, "#33407E") + '<path d="M0 262 H600 V330 H0Z" fill="#4A3C5E"/><path d="M0 262 H600"' + s19("#1A2148", 6) + "/>" + R30(208, 18, 372, 212, 10, "#1E2A4A", "#0B1226", 6) + '<svg x="214" y="24" width="360" height="198" viewBox="0 0 600 330">' + cams35(["", "", "", ""]).replace(/<g id="cm\d">/g, "<g>") + [0, 1, 2, 3].map(function (i) { return off35(i).replace('class="pls32"', ""); }).join("") + "</svg>" + R30(190, 246, 410, 22, 4, "#C98A45", "#5A3410", 5) + R30(214, 268, 20, 62, 0, "#8A5A2E", "#5A3410", 4) + R30(556, 268, 20, 62, 0, "#8A5A2E", "#5A3410", 4) + gAt(300, 246, 0.9, '<path d="M-14 0 V-26 H14 V0Z" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M14 -22 Q28 -20 14 -6" fill="none"' + s19("#8E2415", 4) + "/>"); }
  // the sixth bed, very close
  function six35(o, t) { return room35({ t: t || "day" }) + '<g id="b6">' + gAt(400, 306, 2.15, dbed35(Object.assign({ t: 1, bit: 1 }, o))) + "</g>"; }
  function plate35() { return R30(0, 0, 600, 330, 0, "#C98A45") + '<path d="M0 60 H600 M0 270 H600"' + s19("#A86E30", 8) + "/>" + gAt(296, 252, 4.4, '<path d="M-6 -34 H52 V-4 H-12 L-4 -10 L-14 -16 L-3 -22 L-12 -28Z" fill="#fff"' + s19("#5A3410", 2) + "/>" + tt9("'s", 8, -12, 20, K33.p[1], 800) + tt9("bed", 34, -12, 18, K33.b[1], 800)); }
  var SU35 = ["a puppy", "Dad", "Mo"];
  function sus35(i, on) { return R30(-74, -92, 148, 178, 12, on ? "#FFE98A" : "#FFF7DF", on ? "#E08A00" : "#5B6B86", 5) + gAt(0, 34, i === 1 ? 0.95 : 1.02, i === 0 ? pup35("Daisy", {}) : i === 1 ? person17("Dad", {}) : moR({})) + tt9(SU35[i], 0, 70, 28, K19, 800); }
  // is + n o t. u: 0 the o is in, 1 it is gone and the apostrophe is in
  function rev35(u, noT) { var s = 1.25, W = 58, y = 150, h = "", X = u ? [221, 279, 343, 390, 437] : [190, 248, 348, 406, 464]; h += gAt(X[0], y, s, tile33("i", "a")) + gAt(X[1], y, s, tile33("s", "a")); if (!noT) h += gAt(X[2], y, s, tile33("n", "b")) + gAt(X[3], y - (u ? 14 : 0), s, u ? apo33(0.95) : tile33("o", "b")) + gAt(X[4], y, s, tile33("t", "b")); return h; }
  function revf35(ms) { SFX.whoosh(); setG("its", ""); tw33(ms, function (u) { var y = 150; setG("grp", rev35(0, 1) + gAt(348, y, 1.25, tile33("n", "b")) + gAt(464, y, 1.25, tile33("t", "b")) + '<g transform="translate(' + (406 + 90 * u) + " " + (y - 170 * u + 330 * u * u) + ") rotate(" + 360 * u + ') scale(1)">' + tile33("o", "b", { on: 1 }) + "</g>" + (u > 0.4 ? gAt(406, 20 + (u - 0.4) / 0.6 * 116, 1.25, apo33(0.95)) : "")); }, function () { setG("grp", '<g class="pop28">' + rev35(1) + "</g>" + gAt(496, 310, 1, tile33("o", "b"))); SFX.click(); }); return ms + 200; }
  /* ---------- 1. the quiz show ---------- */
  function qz35(o) { o = o || {}; sc33({ w: quiz35() + (o.w || ""), grp: o.grp, act: o.act, cast: bolt35(66, 316, 0.74) + (o.cast || ""), ui: o.ui }); }
  var QX35 = [256, 386, 516];
  function own35(i, w, hit) { var pup = !!PU35[w]; return gAt(QX35[i], 284, 1, '<rect x="-62" y="-118" width="124" height="158" fill="#fff" fill-opacity="0"/><g class="' + (hit ? "jmp35" : "") + '">' + (pup ? gAt(0, 0, 1.02, pup35(w, { arm: hit ? "up" : "" })) : person17(w, { arm: hit ? "up" : "" })) + "</g>" + R30(-46, 6, 92, 32, 9, "#fff", "#8A4B08", 4) + tt9(w, 0, 30, 23, K19, 800)); }
  function OWN35(key, L, ans, ini, en, zh, ok, okzh, nos, o) { return PIC29(key, 3, ans, function (i, h) { return own35(i, L[i], h); }, ini, en, zh, ok, okzh, nos, Object.assign({ hint: "Tap the owner <small>点一点主人</small>", bad: function (i) { SFX.hnk33(); cls("p" + i, "shk35"); lt33(function () { cls("p" + i, "shk35", false); }, 700); return 500; }, good: function (i) { SFX.png32 ? SFX.png32() : SFX.ding(); $("p" + i).firstChild.innerHTML = own35(i, L[i], 1); sparkle(QX35[i], 210, true); return 700; } }, o)); }
  // the parts of a big plate, to tap
  var PT35 = [["Ben", "a"], ["'s", "p"], ["sock", "b"]];
  function prt35(i) { var q = plt35(PT35, 66, 0, { pad: 14 }), a = q.at[i]; return gAt(350 + a[0], 142, 1, R30(-a[1] / 2, -46, a[1], 92, 10, K33[PT35[i][1]][2], K33[PT35[i][1]][0], 4) + tt9(PT35[i][0], 0, 22, 66, K33[PT35[i][1]][1], 800)); }
  function PRT35(key, ans, en, zh, ok, okzh, nos, more) { return PIC29(key, 3, ans, prt35, function () { qz35({ w: gAt(350, 142, 1, plt35(PT35, 66, 0, { pad: 14 }).h) + gAt(262, 276, 1.4, sock35()), cast: per35("ben35", "Ben", 470, 322, 1.05, {}, ben1s35()) }); }, en, zh, ok, okzh, nos, Object.assign({ hint: "Tap one part of the plate <small>点牌子上的一个部分</small>", bad: function (i) { SFX.boing(); return shkc23("p" + i); }, good: function (i) { var a = plt35(PT35, 66, 0, { pad: 14 }).at[i]; sparkle(350 + a[0], 142, true); return 500; } }, more)); }
  /* ---------- 2. the fashion show ---------- */
  function mic35() { return '<path d="M26 -52 L20 -28"' + s19(K19, 7) + '/><circle cx="27" cy="-57" r="8" fill="#8FA4C4"' + s19(K19, 3) + "/>"; }
  function mod35(k) {
    return k === "hat" ? person17("Mia", { arm: "wave" }) + gAt(0, -92, 1, cap35()) : k === "coat" ? person17("Ben", {}).split("#2F6FD6").join("#F5A623") + '<path d="M-17 -64 L-27 -14 H27 L17 -64 Q0 -70 -17 -64Z" fill="#F5A623"' + s19("#8A4B08", 3) + '/><path d="M0 -60 V-14" ' + s19("#8A4B08", 3) + '/><circle cx="7" cy="-50" r="3.4" fill="#8A4B08"/><circle cx="7" cy="-37" r="3.4" fill="#8A4B08"/><circle cx="7" cy="-24" r="3.4" fill="#8A4B08"/><path d="M-13 -66 L0 -54 L13 -66 L8 -70 H-8Z" fill="#FFD84D"' + s19("#8A4B08", 3) + "/>" :
      k === "boots" ? person17("Dad", {}) + [1, -1].map(function (m) { return '<g transform="scale(' + m + ' 1)"><path d="M1 -36 H20 V-14 Q32 -12 32 0 H1Z" fill="#E5533D"' + s19("#7A1408", 4) + '/><path d="M2 -28 H19"' + s19("#fff", 5) + "/></g>"; }).join("") :
      pup35("Coco", { arm: "wave" }) + '<path d="M-24 -66 Q0 -50 24 -66 L24 -52 Q0 -36 -24 -52Z" fill="#E5533D"' + s19("#8E2415", 3) + '/><path d="M4 -50 L22 -50 L26 -4 H8Z" fill="#E5533D"' + s19("#8E2415", 3) + '/><path d="M6 -38 H23 M7 -24 H25 M9 -11 H26"' + s19("#fff", 5) + "/>";
  }
  // o.lit, o.walk: the model comes and turns
  function fas35(k, o) { o = o || {}; sc33({ w: '<g id="stg">' + show35(o.lit) + "</g>", act: k ? '<g id="mdl">' + (o.walk ? '<g class="wlk35"><g class="trn35">' + mod35(k) + "</g></g>" : gAt(300, 292, 1.4, mod35(k))) + "</g>" : "", cast: kimP(52, 318, 1.1) }); $("kmx").querySelector(".tk30").insertAdjacentHTML("beforeend", mic35()); }
  function lits35(k, t) { fas35(k, { lit: 1, walk: 1 }); setG("grp", '<g class="pop28">' + gAt(468, 92, 1, plt35(p35(t), 30).h) + "</g>"); SFX.lit35(); SFX.fas35(3); }
  function hng35(P, n) { return gAt(468, 92, 1, '<path d="M-60 -24 V-92 M60 -24 V-92"' + s19("#2A1638", 4) + "/>" + plt35(P, 32, n, { box: 1 }).h); }
  function pl35c(t, x, y, fs) { var P = p35(t); return gAt(x, y, 1, plt35(P, fs || 27, 9, { px: 9 }).h); }
  /* ---------- 3. the shadow theatre ---------- */
  function shd35(more) { return shad35('<svg x="56" y="32" width="488" height="250" viewBox="56 32 488 250"><g id="shg">' + (more || "") + "</g></svg>"); }
  function leg35(x, run, b) { return '<g transform="translate(' + x + ' -26)"><g class="lg21' + (run ? "r" : "") + (b ? " b" : "") + '"><path d="M0 0 V20 H9"' + s19("#8A6A3A", 6) + ' fill="none"/></g></g>'; }
  function nest35() { return '<path d="M-50 -30 Q-46 0 0 0 Q46 0 50 -30Z" fill="#8A5A2E"/><path d="M-60 -34 L56 -22 M-56 -20 L62 -32 M-46 -8 L56 -14 M-54 -14 L44 -4" ' + s19("#8A5A2E", 5) + '/><ellipse cx="-18" cy="-34" rx="12" ry="15" fill="#fff"/><ellipse cx="14" cy="-34" rx="12" ry="15" fill="#fff"/>'; }
  function brd35(fl) { return '<g class="' + (fl ? "bb21r" : "") + '"><path d="M-34 -30 L-66 -46 L-62 -30 L-68 -18 L-34 -20Z" fill="#000"/><ellipse cx="-8" cy="-28" rx="34" ry="24" fill="#000"/><circle cx="26" cy="-54" r="19" fill="#000"/><path d="M42 -60 L64 -50 L42 -44Z" fill="#000"/>' + (fl ? '<path d="M-10 -40 Q-40 -96 -10 -92 Q20 -80 8 -38Z" fill="#000"/>' : "") + "</g>" + (fl ? "" : '<path d="M-12 -8 V0 M2 -8 V0"' + s19("#000", 5) + "/>"); }
  function tph35() { return '<path d="M-60 0 Q-58 -10 -30 -10 L-36 -70 Q0 -80 36 -70 L30 -10 Q58 -10 60 0 Q0 10 -60 0Z" fill="#000"' + s19("#000", 4) + "/>"; }
  // what stands on the shadow stage: [owner(run), thing(run)], where they stand, and the words
  var SH35 = {
    dog: { a: function (r) { return gAt(0, 0, 1.45, sdog35("Lucky", r ? { run: 1, bare: 1 } : { still: 1, bare: 1 })); }, b: function (r) { return r ? gAt(0, 0, 1.4, boneleg35({ run: 1 })) : gAt(0, -28, 1.4, bone35()); }, ax: 180, bx: 410, y: 266, by: 266, wa: "the dog", wb: "the bone", t: ["the dog", "bone"] },
    bird: { a: function (r) { return gAt(0, 0, 1.25, brd35(r)); }, b: function (r) { return (r ? gAt(0, 0, 1.4, leg35(-12, 1, 1) + leg35(10, 1)) : "") + gAt(0, r ? -32 : 0, 1.15, nest35()); }, ax: 180, bx: 410, y: 226, by: 226, wa: "the bird", wb: "the nest", t: ["the bird", "nest"], w: '<path d="M56 232 Q240 222 548 236"' + s19("#000", 16) + ' fill="none"/><path d="M120 236 L90 270 M500 238 L530 262"' + s19("#000", 9) + "/>" },
    robot: { a: function (r) { return '<g class="' + (r ? "jmp35" : "") + '">' + gAt(0, 0, 0.92, np23(prof(0, 0, 1)).replace(/ id="prof"/, "")) + "</g>"; }, b: function (r) { return (r ? gAt(0, 0, 1.4, leg35(-12, 1, 1) + leg35(10, 1)) : '<path d="M0 0 V-70 M-34 -2 H34 M-22 -10 H22"' + s19("#000", 9) + "/>") + gAt(0, r ? -34 : -70, 1.05, tph35()); }, ax: 420, bx: 180, y: 266, by: 266, wa: "the robot", wb: "the hat", t: ["the robot", "hat"] }
  };
  function put35(k, ax, bx, run) { var q = SH35[k]; return (q.w || "") + gAt(ax, q.y, 1, q.a(run)) + gAt(bx, q.by, 1, q.b(run)); }
  function sha35(k, words) { var q = SH35[k]; sc33({ w: shd35(put35(k, q.ax, q.bx)), ui: words === false ? "" : tt9(q.wa, q.ax, 316, 27, "#FFE9B0", 800) + tt9(q.wb, q.bx, 316, 27, "#FFE9B0", 800) }); }
  // the thing thinks it is the owner: it runs away to the right, the owner runs after it, and both come back
  function run35(k, ms, cb) { var q = SH35[k], d = Math.max(60, q.bx - q.ax), b0 = q.bx, W = 700; SFX.whi33(); tw33(ms, function (u) { var s = W * u, b = b0 + s, a = q.ax + s; if (b > 640) b -= W; if (a > 640) a -= W; setG("shg", put35(k, a, b, 1)); }, function () { setG("shg", put35(k, q.ax, q.bx)); if (cb) cb(); }); }
  // throw the tag: drag it, or tap a shadow. kind "spot"
  function tagTask(q, cb) {
    var U = base21(q), T = U.T, S = SH35[q.k], H = [300, 104], off = {}, c, P = [{ x: S.ax, y: S.y - 74 }, { x: S.bx, y: S.by - (q.k === "robot" ? 90 : 40) }];
    T.kind = "spot"; T.ids = [0, 1]; T.need = [0]; T.nk = [null, q.nos[1][0]];
    setG("its", P.map(function (p, i) { return '<g id="g' + i + '"><rect x="' + (p.x - 84) + '" y="' + (p.y - 74) + '" width="168" height="170" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="cmd" class="mvT grabT" style="transform:translate(0px,0px)"><g>' + gAt(H[0], H[1], 0.95, '<g class="wig32">' + tag35(1, { still: 1 }) + "</g>") + "</g></g>"); c = $("cmd");
    function mv(x, y, ms) { c.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; c.style.transform = "translate(" + x + "px," + y + "px)"; }
    function go(i) {
      if (!U.ok(i) || off[i]) return; U.stop(); if (off[i]) return; U.busy = true; T.ready = false; chEl.innerHTML = ""; var p = P[i], dx = p.x - H[0], dy = p.y - H[1]; SFX.whoosh();
      if (i === 0) { mv(dx, dy + 10, 380); later(function () { SFX.click(); sparkle(p.x, p.y, true); SFX.pst35(); U.yes(cb); }, 420); }
      else { mv(dx * 0.7, dy * 0.7 - 10, 300); later(function () { c.firstChild.classList.add("bnc32"); SFX.boing(); }, 310); later(function () { c.firstChild.classList.remove("bnc32"); mv(0, 0, 250); }, 1500); lt33(function () { run35(q.k, 3600); if (q.k === "dog") SFX.brk35(3, 300); }, 700); U.no(q.nos[i], 1100, function () { off[i] = 1; $("g" + i).classList.add("offT"); TK33++; setG("shg", put35(q.k, S.ax, S.bx)); }, i); }
    }
    P.forEach(function (p, i) { $("g" + i).addEventListener("pointerdown", function (ev) { ev.preventDefault(); go(i); }); });
    c.addEventListener("pointerdown", function (ev) {
      if (!U.ok()) return; ev.preventDefault(); var b = $("sv").getBoundingClientRect(), k = 600 / b.width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0; c.firstChild.classList.add("hld32");
      function m(e) { dx = (e.clientX - sx) * k; dy = (e.clientY - sy) * k; if (U.live()) mv(dx, dy, 0); }
      function up() { document.removeEventListener("pointermove", m); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (!U.live()) return; c.firstChild.classList.remove("hld32"); var best = -1, bd = 92; P.forEach(function (p, i) { if (off[i]) return; var x = H[0] + dx - p.x, y = H[1] + dy - p.y, d = Math.sqrt(x * x + y * y); if (d < bd) { bd = d; best = i; } }); if (best >= 0 && U.ok(best)) go(best); else { mv(0, 0, 300); SFX.whoosh(); } }
      document.addEventListener("pointermove", m); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  function TAG35(key, k, en, zh, no, nozh, ok, okzh, o) {
    var S = SH35[k]; return [key, en, zh, function () { sha35(k); if (o && o.ini) o.ini(); }, Object.assign({ act9: "tag", k: k, nos: [null, [key + "no", no, nozh]], hint: "Throw the tag: drag it, or tap a shadow <small>把狗牌扔过去：拖动它，或者点一个影子</small>", ok: [key + "ok", ok, okzh], onOk: function () { setG("its", '<g class="wag35b">' + gAt(S.ax + (k === "bird" ? -12 : 0), S.y - (k === "bird" ? 40 : 58), k === "bird" ? 0.55 : 0.66, tag35(1, { still: 1 })) + "</g>"); setG("ui", ""); setG("grp", '<g class="pop28">' + gAt(300, 304, 1, plt35([[S.t[0], "a"], ["'s", "p"], [S.t[1], "b"]], 29).h) + "</g>"); H9(key + "ok", 900); } })];
  }
  /* ---------- 4. football ---------- */
  function rep35() { return '<g id="rep">' + gAt(44, 324, 0.92, '<g class="tk30">' + who22("lion")("", "") + hs33() + "</g>") + "</g>"; }
  function fb35(r) { r = r || 17; return '<circle r="' + r + '" fill="#fff"' + s19(K19, 3.4) + '/><path d="M0 ' + -r * 0.42 + " L" + r * 0.4 + " " + -r * 0.1 + " L" + r * 0.25 + " " + r * 0.36 + " H" + -r * 0.25 + " L" + -r * 0.4 + " " + -r * 0.1 + 'Z" fill="#1E2A4A"/><path d="M0 ' + -r * 0.4 + " V" + -r + " M" + r * 0.4 + " " + -r * 0.1 + " L" + r * 0.92 + " " + -r * 0.34 + " M" + -r * 0.4 + " " + -r * 0.1 + " L" + -r * 0.92 + " " + -r * 0.34 + '"' + s19(K19, 2.6) + "/>"; }
  function row35(L, f) { return L.map(function (n, i) { return gAt((i - (L.length - 1) / 2) * 100, 0, 1, f(n, i)); }).join(""); }
  function fig35(k) {
    var B = PU35.Lucky[1];
    return k === "jump" ? gAt(300, 262, 1, row35(["Coco", "Daisy", "Pepper"], function (n, i) { return '<g class="jmp35" style="animation-delay:-' + i * 0.21 + 's">' + pup35(n, { arm: "up" }) + "</g>"; })) :
      k === "roll" ? '<g class="rll35">' + gAt(130, 262, 1, sdog35("Lucky", { run: 1 })) + gAt(210, 242, 1, '<g class="spn35">' + gAt(0, 20, 1, ball35(B)) + "</g>") + "</g>" :
      k === "fly" ? gAt(210, 262, 1.05, pup35("Daisy", { bare: 1, arm: "out", face: "o" })) + '<path d="M262 150 h34 M430 214 h40 M262 206 h30"' + s19("#fff", 6) + '/><g class="scf35"><path d="M300 176 Q330 150 356 172 T414 164 L418 184 Q388 200 360 192 T304 198Z" fill="#F2558A"' + s19("#A81F52", 4) + '/><path d="M404 166 l14 -4 M408 178 l16 0"' + s19("#A81F52", 3) + "/></g>" :
      gAt(300, 262, 1.05, row35(["Peanut", "Coco"], function (n, i) { return '<g class="dnc35" style="animation-delay:-' + i * 0.35 + 's">' + pup35(n, { arm: "up" }) + "</g>"; })) + note33(210, 190, "#FFC23A", 0) + note33(396, 186, "#F2688A", 1) + note33(300, 160, "#fff", 0.5);
  }
  var WX35 = [208, 376];
  function wc35(i, t, nob) { return gAt(WX35[i], 298, 1, R30(-76, -27, 152, 54, 13, "#fff", K19, 5) + gAt(-50, 0, 1, nob ? "" : fb35(17)) + tt9(t, 20, 11, 33, K19, 800)); }
  function gol35(n, w) { return pitch35({ t: "PUPS " + n + " : 0" }) + (w || "") + gAt(492, 258, 1, goal35()); }
  // the ball flies: into the goal, or against the post and back
  function kick35(i, good, cb) { var x0 = WX35[i] - 50, y0 = 298, x1 = good ? 546 : 492, y1 = good ? 206 : 168; SFX.pst35 && SFX.stomp && SFX.stomp(); tw33(good ? 620 : 900, function (u) { var v = good ? u : u < 0.55 ? u / 0.55 : 1 - (u - 0.55) / 0.45, x = x0 + (x1 - x0) * v, y = y0 + (y1 - y0) * v - 60 * 4 * v * (1 - v) * 0.5; if (!good && u >= 0.55 && !kick35.b) { kick35.b = 1; SFX.pst35(); } setG("act", '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (720 * v).toFixed(0) + ')">' + fb35(17) + "</g>"); }, function () { kick35.b = 0; if (cb) cb(); }); }
  function DOG35(key, n, L, ans, k, sen, voice, zh, ok, okzh) {
    function sg(w) { return sgn33(356, 92, [["The"], w ? [w] : ["☐"], [sen]], 32); }
    return PIC29(key, 2, ans, function (i) { return wc35(i, L[i]); }, function () { sc33({ w: gol35(n - 1), grp: fig35(k), ui: '<g id="sg">' + sg() + "</g>", cast: rep35() }); if (n === 1) SFX.whi33(); }, voice, zh, ok, okzh, [ans === 0 ? null : L[0] === "dogs" ? XD2 : XD1, ans === 1 ? null : L[1] === "dogs" ? XD2 : XD1], {
      hint: "Tap a word and shoot <small>点一个词，射门</small>",
      bad: function (i) { $("p" + i).firstChild.innerHTML = wc35(i, L[i], 1); cls("p" + i, "fgp35"); kick35(i, false, function () { cls("p" + i, "fgp35", false); $("p" + i).firstChild.innerHTML = wc35(i, L[i]); setG("act", ""); }); return 1000; },
      back: function (i) { TK33++; kick35.b = 0; setG("act", ""); cls("p" + i, "fgp35", false); $("p" + i).firstChild.innerHTML = wc35(i, L[i]); },
      good: function (i) { $("p" + i).firstChild.innerHTML = wc35(i, L[i], 1); setG("sg", sg(L[i])); kick35(i, true, function () { setG("wld", gol35(n)); setG("act", gAt(546, 238, 1, fb35(17))); SFX.whi33(); SFX.cheer(); sparkle(540, 190, true); }); return 1000; }, onOk: function () { H9(key + "ok", 900); } });
  }
  /* ---------- 5. breakfast ---------- */
  function din35(o) { o = o || {}; sc33({ w: dine35() + (o.w || ""), grp: o.grp, act: o.act, ui: o.ui, cast: dad35(o.dx || 58, 322, 1.12, o.d) + (o.cast || "") }); }
  // a puppy eats: the head goes down to the food
  function eat35(n, x, y, s, th) { return gAt(x, y, s, '<g class="mun35">' + pup35(n, { face: "o" }) + "</g>") + gAt(x, y + 10, s * 0.95, th); }
  function own35d(i, w, hit) { return gAt([210, 350, 490][i], 292, 1, '<rect x="-62" y="-112" width="124" height="146" fill="#fff" fill-opacity="0"/><g class="' + (hit ? "jmp35" : "") + '">' + gAt(0, 0, 0.96, pup35(w, { arm: hit ? "up" : "" })) + "</g>" + R30(-44, 3, 88, 30, 9, "#fff", "#5A3410", 4) + tt9(w, 0, 26, 22, K19, 800)); }
  /* ---------- the tasks ---------- */
  function camTask(q, cb) {
    var U = base21(q), T = U.T, on = {}; T.kind = "cross"; T.items = ["p0", "p1", "p2", "p3"]; T.need = [0, 1, 2, 3]; T.off = [];
    T.items.forEach(function (id, i) { var e = $(id); e.classList.add("grabT"); e.addEventListener("pointerdown", function (ev) { if (!U.ok() || on[i]) return; ev.preventDefault(); hush32(); on[i] = 1; e.style.display = "none"; SFX.click(); lt33([SFX.lull28, SFX.owl30, SFX.tick, SFX.tick][i], 120); if (Object.keys(on).length === 4) { U.lock(); lt33(function () { U.yes(cb); }, 700); } }); });
  }
  function act9Task(q, cb) { var a = q.act9; return a === "tag" ? tagTask(q, cb) : a === "cams" ? camTask(q, cb) : a === "order" ? ordTask(q, cb) : a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
  // pieces to put on a plate in the right order. P: the plate, B: [piece index, x, y]
  function pc35(p, y0) { var fs = 38, w = Math.max(56, wd20(p[0], fs) + 30); return R30(-w / 2, -32, w, 64, 12, "#fff", K33[p[1]][0], 5) + (p[0] === "'" ? gAt(0, 0, 1.15, apo33(1, { plain: 1 })) : tt9(p[0], 0, 13, fs, K33[p[1]][1], 800)); }
  function ORD35(key, P, L, at, box, ini, en, zh, no, ok, okzh, onOk) {
    return [key, en, zh, function () { ini(); setG("grp", at(P, 0)); }, { act9: "order", B: L.map(function (l) { return { h: pc35(P[l[0]]), x: l[1], y: l[2] }; }), ord: P.map(function (p, i) { return L.findIndex(function (l) { return l[0] === i; }); }).filter(function (i) { return i >= 0; }), to: box, hint: "Tap the pieces in order, or drag them to the plate <small>按顺序点，也可以拖到牌子上</small>", no: no, put: function (n) { setG("grp", at(P, n)); }, ok: [key + "ok", ok, okzh], onOk: function () { onOk(); H9(key + "ok", 800); } }];
  }
  // the guess of the first part comes back; nobody says if it is right
  function BACK35() {
    function sc() { var g = gget19(); sc33({ w: '<g class="still29">' + six35({}) + "</g>", cast: kim33(70, 322, 1.35) + (g === null || g > 2 ? "" : gAt(200, 140, 0.9, sus35(g, 1))) }); SFX.sec35(); H9(XL13["j" + (g === null || g > 2 ? 3 : g)][0], 600); }
    var s = XL13.j3.concat([sc]); s.pick = function () { var g = gget19(); return XL13["j" + (g === null || g > 2 ? 3 : g)].concat([sc]); }; return s;
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(room35({ t: "night" }) + [["Coco", 80, 236], ["Lucky", 190, 226], ["Daisy", 410, 226], ["Pepper", 524, 236]].map(function (p) { return gAt(p[1], p[2], 1, pup35(p[0], { arm: p[0] === "Lucky" ? "up" : "", face: "o" })); }).join("") + gAt(300, 316, 2.05, dbed35({ t: 1, bit: 1, lump: 1 })) + gAt(60, 326, 1.25, moR({}) + grdc35()) + gAt(540, 326, 1.1, pup35("Peanut", { arm: "wave" }))) + "</svg>"; }
  /* ---------- 6. the poster on the notice board ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35" id="poster"></div>'); post35(); }
  function post35() {
    function im(h, s, y) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(gAt(150, y || 140, s, h)).replace(/class="(lg21|ar21|bb21|er21|wag35)[^"]*"/g, "") + "</svg>"; }
    function row(n, k, t, zh, h, mean, ex) { var c = K33[k]; return '<div class="prow" id="pr_' + n + '" style="border-color:' + c[0] + ';background:#fff"><div class="pn" style="color:' + c[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + "</small></div>" + h + '<div class="pt"><span class="mn">' + mean + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function o(t) { return "<i class='pa35'>" + t + "</i><i class='pp35'>'s</i>"; }
    function ex(a, b, id) { return '<b class="px35" id="' + id + '">' + o(a) + " <i class='pb35'>" + b + "</i></b>"; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-46 -50 92 80">' + kill19(tag35(1, { still: 1 })) + '</svg>WHOSE IS IT?<svg viewBox="-60 -30 120 60">' + kill19(bone35()) + "</svg></div>" +
      row(1, "p", "'s", "名词所有格", im(mod35("hat"), 1.05), "shows the owner 主人", '<b class="px35" id="e1">' + o("Mia") + "</b>") +
      row(2, "a", "owner + 's + thing", "主人 + 's + 东西", im(gAt(-46, 0, 1, person17("Mia", {})) + gAt(48, -22, 1.6, cap35()), 1.05), "the owner comes first", ex("Mia", "hat", "e2")) +
      row(3, "b", "on the owner", "加在主人后面", im(gAt(-50, 0, 1, pup35("Lucky", {})) + gAt(56, -26, 1, bone35()), 1.05), "not on the thing", ex("the dog", "bone", "e3")) +
      row(4, "p", "dog's or dogs?", "", im(gAt(-104, 0, 0.9, pup35("Lucky", {})) + gAt(-50, 0, 0.9, ball35(PU35.Lucky[1])) + '<path d="M-14 -96 V0"' + s19("#C9D2E6", 4) + "/>" + gAt(28, 0, 0.9, pup35("Coco", {})) + gAt(92, 0, 0.9, pup35("Daisy", {})), 1.05), "one dog owns it · more than one dog", ex("the dog", "ball", "e4") + '<b class="px35" id="e4b">dogs</b>'); SFX.ding();
  }
