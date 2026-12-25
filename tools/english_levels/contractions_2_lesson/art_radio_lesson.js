  /* ===================== Who Ate the Words?, the lesson: the script page on the stage, the places and the tasks (goat, parrot, studio ... come from rd/radio.js) ===================== */
  function speakerEl(key) { return $({ t: "prof", m: "mo", a: "goa", v: "hst", r: "dgt" }[SPK[key]] || "none"); }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(studio29({ on: 1 }) + gAt(300, 318, 1, host29({ face: "o" })) + page29([["The", ""], ["", "gap"], ["turtle", ""], ["eats", ""], [".", ""]], 300, 104, 32).h + gAt(76, 322, 0.95, mo(0, 0, 1)) + np23(prof(522, 322, 0.76)) + crumbs29(180, 312) + crumbs29(430, 316)) + "</svg>"; }
  /* ---------- the script page. P: [[word, kind]], kind "gap" = the bitten hole, "tap" = can be tapped. Every word is a group w0, w1 ... ---------- */
  var PG = {}, HO = {};
  function pg29(P, o) {
    o = o || {}; var y = o.y || 44, x = o.x || 300, id = o.id || "", Q = P.map(function (p) { return p[1] === "tap" ? [p[0], "tap"] : p; }), r = page29(Q, x, y, o.fs || 34, o.max || 580), h = "";
    P.forEach(function (p, i) { if (p[1] === "gap" || p[0] === ".") return; var c = D28[p[1]], w = w22(p[0], r.fs) + (p[1] ? r.fs * 0.5 : 6), t = p[1] === "tap"; h += '<g id="w' + id + i + '" class="mv"><rect x="' + (r.at[i] - w / 2) + '" y="' + (y - r.fs * 0.8) + '" width="' + w + '" height="' + r.fs * 1.6 + '" rx="9" fill="' + (c ? c[2] : t ? "#fff" : "#FFFDF4") + '"' + (c ? s19(c[1], 3) : t ? s19("#8FA4C4", 3) : "") + "/>" + tt9(p[0], r.at[i], y + r.fs * 0.36, r.fs, c ? c[1] : K19, 800) + "</g>"; });
    PG = { at: r.at, y: y, fs: r.fs, P: P, o: o, w: r.w }; h = r.h + h; if (o.ret) return h; setG("sb", '<g id="pgw"><g class="' + (o.pop ? "pop" : "") + '">' + h + "</g></g>");
  }
  // the words light up while the voice reads them; m: { word number: words }
  function lt29(key, m, id) { var q = {}; Object.keys(m).forEach(function (i) { q["w" + (id || "") + i] = m[i]; }); light20(key, q); }
  // a label right under word i, in the colour of the word
  function lab29(i, t, zh, k, more) { var c = D28[k], fs = 19, w = Math.max(w22(t, fs), (zh || "").length * 16) + 16, y = PG.y + PG.fs * 1.15 + 4, x = PG.at[i]; add22('<g class="cldn16"><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + (zh ? 45 : 28) + '" rx="8" fill="#fff"' + s19(c[1], 3.4) + "/>" + tt9(t, x, y + 20, fs, c[1], 800) + (zh ? tt9(zh, x, y + 39, 16, K19, 700) : "") + (more || "") + "</g>"); }
  function arw29(i, j, k) { var c = D28[k][0], y = PG.y - PG.fs * 1.15 - 3, a = PG.at[i], b = PG.at[j], d = b > a ? 1 : -1, q = "M" + a + " " + y + " Q" + (a + b) / 2 + " " + (y - 26) + " " + b + " " + (y - 5); add22('<g class="cldn16"><path d="' + q + '" fill="none"' + s19(K19, 10) + '/><path d="' + q + '" fill="none"' + s19(c, 5) + '/><path d="M' + (b - d * 14) + " " + (y - 17) + " L" + (b + d * 4) + " " + (y - 1) + " L" + (b - d * 18) + " " + (y + 2) + 'Z" fill="' + c + '"' + s19(K19, 2.6) + "/></g>"); }
  // a scrap flies from (x, y) into the hole i, then the page shows P
  function fly29(t, x, y, i, P, then) { add('<g id="fly" class="mv" style="transform:translate(' + x + "px," + y + 'px)">' + scrap29(t, 28) + "</g>"); SFX.whoosh(); later(function () { put21("fly", PG.at[i], PG.y, 520); }, 40); later(function () { rm("fly"); pg29(P, PG.o); sparkle(PG.at[i], PG.y, true); SFX.click(); if (then) then(); }, 600); }
  /* ---------- drag or tap the right scrap into the hole; a wrong one never lands: it flutters away ---------- */
  function CH29(key, P, g, W, ans, K, en, zh, ok, okzh, no, o) {
    var X = o.C || [[210, 118], [390, 118]], F = P.map(function (p, i) { return i === g ? [W[ans], K[i]] : [p[0], K[i]]; });
    return [key, en, zh, function () { o.ini(); pg29(P, o.pg); setG("its", [0, 1].map(function (i) { return itm("k" + i, '<g transform="translate(' + X[i][0] + " " + X[i][1] + ')"><g>' + scrap29(W[i], 28) + "</g></g>"); }).join("")); },
      { act9: "car", items: ["k0", "k1"], ans: ans, r: 118, at0: function () { return X.map(function (x, i) { return [PG.at[g] - x[0], PG.y - x[1] + (i === ans ? 0 : 64)]; }); }, hint: "Drag a word into the hole, or tap it <small>把词拖进洞里，也可以点一下</small>",
        good: function () { setG("its", ""); pg29(F, o.pg); sparkle(PG.at[g], PG.y, true); SFX.click(); return (o.good && o.good()) || 500; },
        bad: function (i) { cls("pgw", "shk21"); var e = $("k" + i).querySelector("g g"); e.setAttribute("class", "flu29"); SFX.boing(); later(function () { cls("pgw", "shk21", false); }, 600); return 900; },
        back: function (i) { $("k" + i).querySelector("g g").setAttribute("class", ""); },
        onOk: function () { var k = key + "ok", m = {}; F.forEach(function (p, i) { if (p[0] !== ".") m[i] = p[0]; }); lt29(k, m); if (o.ok) o.ok(k); H9(k, 900); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- tap the word that is described ---------- P2: the page after the right answer */
  function TW29(key, P, T, ans, P2, en, zh, ok, okzh, no, o) {
    return [key, en, zh, function () { o.ini(); pg29(P, o.pg); },
      { act9: "car", tp: true, items: T.map(function (i) { return "w" + i; }), ans: ans, hint: "Tap a word <small>点一个词</small>", bad: function (i) { SFX.boing(); return shkc23("w" + T[i]); }, good: function () { pg29(P2, o.pg); sparkle(PG.at[T[ans]], PG.y, true); SFX.chime(); return 400; }, onOk: function () { if (o.ok) o.ok(key + "ok"); H9(key + "ok", 900); }, ok: [key + "ok", ok, okzh], nos: T.map(function (x, i) { return i === ans ? null : no; }) }];
  }
  /* ---------- two or three pictures to tap ---------- */
  function PIC29(key, n, ans, card, ini, en, zh, ok, okzh, nos, o) {
    var I = []; for (var i = 0; i < n; i++) I.push(i);
    return [key, en, zh, function () { ini(); setG("its", I.map(function (i) { return itm("p" + i, card(i)); }).join("")); }, Object.assign({ act9: "car", tp: true, items: I.map(function (i) { return "p" + i; }), ans: ans, hint: "Tap a picture <small>点一幅图</small>", onOk: function () { H9(key + "ok", 700); }, ok: [key + "ok", ok, okzh], nos: nos }, o)];
  }
  /* ---------- sounds ---------- */
  SFX.jin29 = function (n) { (n ? [659, 784, 988, 1319] : [523, 659, 784, 1047]).forEach(function (f, i) { bz(f, i * 0.12, 0.2, "triangle", 0.2); bz(f / 2, i * 0.12, 0.12, "square", 0.04); }); };
  SFX.noir29 = function () { [[147, 0], [175, 0.32], [220, 0.64], [208, 0.96]].forEach(function (n) { bz(n[0], n[1], 0.5, "triangle", 0.18); }); };
  SFX.nat29 = function () { [[392, 0], [440, 0.3], [587, 0.6], [523, 1.1]].forEach(function (n) { bz(n[0], n[1], 0.6, "sine", 0.12); }); };
  SFX.cam29 = function () { bz(1500, 0, 0.03, "square", 0.12); bz(900, 0.08, 0.04, "square", 0.12); };
  SFX.fan29 = function () { [[392, 0], [392, 0.14], [392, 0.28], [523, 0.42], [659, 0.7]].forEach(function (n) { bz(n[0], n[1], n[1] > 0.6 ? 0.6 : 0.13, "sawtooth", 0.08); }); };
  SFX.nib29 = function () { [0, 0.22, 0.44, 0.9, 1.12, 1.34].forEach(function (d) { bz(260, d, 0.05, "triangle", 0.09); bz(190, d + 0.07, 0.05, "triangle", 0.08); }); };
  SFX.baa29 = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), l = c.createOscillator(), a = c.createGain(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(430, t); o.frequency.linearRampToValueAtTime(330, t + 0.8); l.frequency.value = 9; a.gain.value = 38; l.connect(a); a.connect(o.frequency); o.connect(g); g.connect(c.destination); env(c, g, t, 0.05, 0.09, 0.8); o.start(t); l.start(t); o.stop(t + 0.9); l.stop(t + 0.9); };
  // the party: a hip-hop beat of our own
  SFX.song29 = function () {
    var c = ac(); if (!c) return; var T = c.currentTime + 0.05, b = 0.3;
    function kick(t) { var o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.14); o.connect(g); g.connect(c.destination); env(c, g, t, 0.004, 0.7, 0.22); o.start(t); o.stop(t + 0.3); }
    function sn(t, v, l) { var n = noise(c, 0.2), f = c.createBiquadFilter(), g = c.createGain(); f.type = "highpass"; f.frequency.value = l ? 1400 : 6500; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.002, v, l || 0.04); n.start(t); }
    for (var i = 0; i < 32; i++) { var t = T + i * b, s = i % 8; if (s === 0 || s === 3 || s === 5) kick(t); if (s === 2 || s === 6) sn(t, 0.32, 0.16); sn(t, 0.09); if (i % 2) sn(t + b / 2, 0.06); }
    [98, 98, 117, 131, 98, 98, 87, 73].forEach(function (f, i) { bz(f, 0.05 + i * 4 * b, 0.5, "triangle", 0.32); bz(f, 0.05 + (i * 4 + 1.5) * b, 0.2, "triangle", 0.26); });
    [[392, 0], [466, 1], [523, 2], [466, 3.5], [392, 5], [349, 6], [392, 7]].forEach(function (n) { [0, 8, 16, 24].forEach(function (q) { bz(n[0] * (q === 16 ? 1.335 : 1), 0.05 + (n[1] + q) * b, 0.2, "square", 0.05); }); });
  };
  /* ---------- 0. the studio ---------- */
  function par29(o) { return '<g id="hst">' + gAt(300, o && o.y || 320, o && o.s || 1, '<g class="tk29">' + host29(o).slice(0, -desk29().length) + "</g>" + desk29()) + "</g>"; }
  function three29() { return '<rect width="600" height="330" fill="#C98A45"/><path d="M0 60 H600 M0 150 H600 M0 240 H600"' + s19("#B5763A", 6) + "/>" + [["The", "gap", "turtle eats."], ["The turtle walks", "gap", "."], ["Mia sings", "gap", "."]].map(function (P, i) { HO[i] = 0; var r = page29(P.map(function (w) { return w === "gap" ? ["", "gap"] : [w, ""]; }), [250, 330, 290][i], 60 + i * 105, 36); HO[i] = [r.at[1], 60 + i * 105]; return '<g transform="rotate(' + [-1.5, 1, -1][i] + " 300 " + (60 + i * 105) + ')">' + r.h + "</g>"; }).join(""); }
  function hole29(i, on) { var x = HO[i][0], y = HO[i][1]; return '<rect x="' + (x - 62) + '" y="' + (y - 42) + '" width="124" height="84" rx="14" fill="#fff" fill-opacity="0"' + (on ? s19("#FFD84D", 7) : "") + "/>" + (on ? '<g class="fal29">' + crumbs29(x, y + 26) + "</g>" : ""); }
  function jin29(x, k, q, a, azh, n, nzh) { var c = D28[k]; return '<g class="pop"><rect x="' + (x - 138) + '" y="74" width="276" height="122" rx="18" fill="' + c[2] + '"' + s19(c[1], 6) + "/>" + tt9(q, x, 108, 31, c[1], 800) + tt9(a + " " + azh, x, 143, 25, c[1], 800) + tt9("describes " + n + " " + nzh, x, 178, 21, K19, 800) + "</g>"; }
  /* ---------- 1. the detective ---------- */
  function dog29(x, f) { return '<g id="dgt">' + gAt(x || 74, 314, 1.05, "<g>" + who22("dog")("", f || "") + gAt(0, -88, 0.8, dhat29()) + "</g>") + "</g>"; }
  function noir29(h) { return film29() + grey28(h || ""); }
  var DP = { x: 340, y: 158, fs: 36, max: 500 };
  function lens29(t) { return '<g id="gls" class="mv" style="transform:translate(660px,250px)">' + gAt(0, 0, 0.62, mag28(tt9(t, 0, 17, t.length > 5 ? 46 : 54, K19, 800))) + "</g>"; }
  /* ---------- 2. the nature film: the camera ---------- */
  function world29(n, h) { return '<g id="cmr" style="transform-origin:0 0;transform:translate(0px,0px) scale(1)">' + sav29({ night: n }) + h + "</g>"; }
  function cam29to(s, x, y, ms, e) { var c = $("cmr"); if (!c) return; c.style.transition = ms ? "transform " + ms + "ms " + (e || "ease-in-out") : "none"; void c.getBoundingClientRect(); c.style.transform = "translate(" + (300 - s * x) + "px," + (190 - s * y) + "px) scale(" + s + ")"; }
  function vf29() { return '<path d="M16 132 V100 H48 M584 132 V100 H552 M16 286 V316 H48 M584 286 V316 H552"' + s19("#fff", 6) + ' fill="none"/><circle class="twl29" cx="560" cy="122" r="8" fill="#E5533D"/>'; }
  function lionJ29() { return gAt(300, 300, 1, hedge28() + '<g class="jmp28 low29">' + side21("lion", { run: 1 }) + "</g>"); }
  function lionS29() { return gAt(300, 300, 1, hedge28()) + gAt(432, 300, 1, still29(side21("lion", {}))); }
  function lionN29() { return gAt(96, 296, 0.8, who22("monkey")("", "sleep") + zn29(24, -96)) + '<g class="lnw29">' + gAt(0, 300, 1, side21("lion", {}).replace(/class="(lg21|ar21|bb21)( b)?"/g, 'class="$1$2 slw28"')) + "</g>"; }
  function camb29(i, on) { return '<g transform="translate(' + (i ? 440 : 160) + ' 121)"><rect x="-134" y="-32" width="268" height="64" rx="16" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, 5) + "/>" + (i ? '<path d="M-118 0 H-80 M-94 -15 L-76 0 L-94 15"' + s19("#7A3FC0", 9) + ' fill="none"/>' : gAt(-102, -4, 0.19, mag28(tt9("+", 0, 44, 130, "#B57E00", 800)))) + tt9(i ? "Follow the action!" : "Zoom in on the lion!", 27, -3, 21, K19, 800) + tt9(i ? "跟着动作拍" : "拉近拍狮子", 27, 21, 18, K19, 700) + "</g>"; }
  /* ---------- 3. the dark booth: sound first, then the light shows who it was ---------- */
  function dark29(k) { return booth29() + (k ? wave29(k, 320, 186, 420) + gAt(62, 186, 1.05, ear29()) : ""); }
  function spot29(h) { return booth29() + '<g class="pop"><ellipse cx="300" cy="300" rx="250" ry="26" fill="#FFE9A8"/><path d="M250 86 L70 296 H530 L350 86Z" fill="#4A5590"/></g>' + h; }
  function benT29() { return gAt(300, 304, 1.5, who22("Ben")("", "o")) + '<path class="twk28" d="M352 178 L392 160 M356 202 H400 M352 226 L392 244 M248 178 L208 160 M244 202 H200 M248 226 L208 244"' + s19("#FF9A3C", 9) + "/>"; }
  function mouN29() { return gAt(470, 302, 1.25, who22("cat")("", "sleep") + zn29(24, -96)) + gAt(230, 302, 1, lap28(90, 11, gAt(0, 0, 1.35, mouse28()))); }
  function vot29(i, on) { return '<g transform="translate(' + [108, 300, 492][i] + ' 180)"><rect x="-88" y="-92" width="176" height="184" rx="17" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + gAt(0, 48, 1.05, i === 0 ? who22("lion")("", "") : i === 1 ? who22("duck")("", "") : goat29({})) + tt9(["the lion", "the duck", "the goat"][i], 0, 80, 26, K19, 800) + "</g>"; }
  function BACK29() {
    var f = function () { var g = gget19(), k = g === null || g > 2 ? "j3" : "j" + g; st28({ w: hall29({ lit: 1 }) + crumbs29(330, 312), grp: gt29(430, { face: "o", arm: "up" }), its: g === null || g > 2 ? "" : gAt(150 - [108, 300, 492][g], 0, 1, vot29(g, 1)) }); SFX.chime(); if (g === 2) confetti7(); H9(k, 700); };
    var s = XL13.j3.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null || g > 2 ? "j3" : "j" + g].concat([f]); }; return s;
  }
  function gt29(x, o, s) { return '<g id="goa">' + gAt(x, 308, s || 1.45, "<g>" + goat29(o) + "</g>") + "</g>"; }
  /* ---------- 4. photo and film ---------- */
  function fr29(x, h, k, s, y) { return gAt(x, y || 214, s || 0.93, frame29("fr" + k + x, h, k)); }
  function cros29(o) { return cross28() + gAt(300, 304, 2, turt28(o)); }
  function crosW29() { return cross28() + gAt(300, 304, 1, lap28(150, 12, gAt(0, 0, 2, turt28({ go: "slow" })))); }
  function drmP29(on) { return '<rect width="600" height="420" fill="#FFE6C2"/><rect y="296" width="600" height="124" fill="#D9A766"/>' + gAt(300, 330, 2, on ? drm28("loud") : still29(drm28("loud"))); }
  function drmO29() { return '<rect width="600" height="420" fill="#FFE6C2"/><rect y="296" width="600" height="124" fill="#D9A766"/>' + gAt(300, 330, 3.6, drum19()) + [[110, 130, "#E5533D"], [490, 120, "#F2558A"], [140, 250, "#FF8A1F"], [470, 250, "#E5533D"]].map(function (n) { return note19(n[0], n[1], n[2], 3.4); }).join("").replace(/nte19/g, ""); }
  function still29(h) { return h.replace(/class="(stk28|nte19|twk28|lg21|ar21|bb21|cap28|tip28)[^"]*"/g, ""); }
  function mouP29(on) { return scene20("garden") + '<rect y="330" width="600" height="90" fill="#9BDB7A"/>' + (on ? gAt(300, 316, 1, lap28(140, 8, gAt(0, 0, 2.1, mouse28()))) : gAt(300, 316, 2.1, mouse28({ still: 1 }))); }
  function capL29(d) { return '<path d="M-16 -66 Q-56 -36 -58 -6 Q-30 -18 0 -8 Q30 -18 58 -6 Q56 -36 16 -66Z" fill="#E5533D"' + s19("#8E2415", 4) + "/>" + who22("lion")(d, "") + gAt(0, -50, 1.1, star28()); }
  function lionP29() { return sav29().replace(/width="600" height="330"/, 'width="600" height="420"') + '<rect y="328" width="600" height="92" fill="#E8C06A"/>' + gAt(190, 330, 1.9, capL29("up")) + gAt(410, 330, 1.9, capL29("")); }
  function play29() { return '<g id="ply" class="wig9"><circle cx="430" cy="212" r="42" fill="#2EA866"' + s19("#0E5A2E", 6) + '/><path d="M416 190 L450 212 L416 234Z" fill="#fff"/></g>'; }
  function two29(i, on) { return '<g transform="translate(' + (i ? 440 : 160) + ' 216) scale(.95)">' + (on ? '<rect x="-136" y="-106" width="272" height="226" rx="12" fill="#FFD84D"' + s19("#E5533D", 5) + "/>" : "") + frame29("tw" + i, i ? mouP29(1) : mouP29(0), i ? "film" : "photo") + "</g>"; }
  function bite29() { return '<path d="M392 88 L470 84 L474 166 q-14 6 -20 -6 q-14 6 -18 -8 q-16 4 -18 -12 q-16 2 -14 -16 q-16 -2 -10 -18Z" fill="#fff"/><path d="M392 100 q-6 16 10 18 q-2 18 14 16 q2 16 18 12 q4 14 18 8 q6 12 20 6"' + s19(K19, 4) + ' fill="none"/>'; }
  /* ---------- 5. the talent show ---------- */
  function tal29(n, w, h) { return talent29({ lit: n }) + gAt(224, 290, 1, smic29("red")) + '<g id="who">' + gAt(164, 292, 1.18, h || who22(w)("", "")) + "</g>"; }
  var TP = { x: 384, y: 124, fs: 30, max: 390 };
  function pair29(i) { return '<g id="pr' + i + '"><g transform="translate(' + [118, 300, 482][i] + ' 170)">' + word28(["slow", "quick", "loud"][i], "adj", 34) + '</g></g><g id="cp' + i + '" class="mv" style="transform:translate(' + [118, 300, 482][i] + 'px,262px)">' + gAt(0, 0, 0.8, clip29()) + "</g>"; }
  function snap29(i) { put21("cp" + i, [118, 300, 482][i] + 70, 170, 260); later(function () { rm("cp" + i); setG("pr" + i, '<g transform="translate(' + [118, 300, 482][i] + ' 170)"><g class="pop">' + word28(["slowly", "quickly", "loudly"][i], "adv", 34) + "</g></g>"); SFX.click(); }, 280); }
  /* ---------- 6. the corridor ---------- */
  // clear two-toed prints: r is the way the toes point (80 = to the right)
  function hf29(x, y, n, dx, k, r) { var h = "", i; for (i = 0; i < n; i++) h += '<g transform="translate(' + (x + i * dx) + " " + (y + (i % 2 ? 11 : 0)) + ") rotate(" + (r === undefined ? 90 : r) + ')"><path d="M-2.6 9 Q-11 11 -10.5 1 Q-9.5 -9 -4 -14 Q-1.6 -4 -2.6 9Z M2.6 9 Q11 11 10.5 1 Q9.5 -9 4 -14 Q1.6 -4 2.6 9Z" fill="' + (k || "#5A4A3E") + '"/></g>'; return h; }
  function zn29(x, y) { return zz19(x, y).replace(/#1D3F8A/g, "#BFE0FF"); }
  function hallD29() { return hall29() + hf29(24, 276, 11, 44, "#C9D3E0"); }
  function door29(i, on) { var x = [70, 250, 430][i]; return '<rect x="' + (x - 6) + '" y="84" width="116" height="172" fill="#fff" fill-opacity="0"/>' + (on ? '<rect x="' + x + '" y="92" width="104" height="158" fill="#0F1430"' + s19(K19, 4) + '/><path d="M' + x + " 92 L" + (x - 26) + " 104 V262 L" + x + ' 250Z" fill="#4A5590"' + s19(K19, 4) + "/>" + tt9("?", x + 52, 190, 54, "#C9D3E0", 800) : ""); }
  function pap29(h) { return '<rect width="600" height="330" fill="#23284A"/><rect y="286" width="600" height="44" fill="#3A3050"' + s19(K19, 4) + '/><rect x="160" y="-10" width="280" height="300" rx="8" fill="#6B4630"' + s19(K19, 7) + "/>" + '<circle cx="410" cy="190" r="13" fill="#FFD84D"' + s19(K19, 4) + '/><rect x="236" y="156" width="128" height="50" rx="8" fill="#8C92B8"' + s19(K19, 4) + "/>" + tt9("PAPER", 300, 191, 31, K19, 800) + hf29(80, 306, 6, 40, "#C9D3E0") + (h || ""); }
  function nib29() { return [[474, 178, 22], [498, 216, 19], [468, 252, 16]].map(function (q, i) { return '<g class="twk28" style="animation-delay:-' + i * 0.2 + 's">' + tt9("munch", q[0] + 30, q[1], q[2], "#8FD0F5", 800) + "</g>"; }).join(""); }
  function swi29() { return '<g id="swi" class="wig9"><rect x="58" y="120" width="70" height="96" rx="12" fill="#fff"' + s19(K19, 6) + '/><rect x="78" y="140" width="30" height="56" rx="8" fill="#FFD84D"' + s19("#8A5A08", 5) + "/></g>"; }
  /* ---------- 7. the party ---------- */
  function party29() { return block29() + '<g id="goa">' + gAt(300, 314, 1.05, "<g>" + goat29({ cap: 1, arm: "up" }) + "</g>") + "</g>" + gAt(300, 322, 1.02, dj29()) + [["lion", 112], ["Mia", 178], ["dog", 426], ["parrot", 490]].map(function (p) { return gAt(p[1], 312, 1.08, dance25(p[0])); }).join(""); }
  function act9Task(q, cb) { var a = q.act9; return a === "every" ? everyTask26(q, cb) : a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
