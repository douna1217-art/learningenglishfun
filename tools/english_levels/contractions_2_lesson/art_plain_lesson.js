  /* ===================== Who Is Behind the Wall?, the lesson: stages, extra drawings and tasks (Addy, Lee, the wall, the places come from pd/plain.js) ===================== */
  D22.adj = D28.adj; D22.adv = D28.adv; D22.noun = D28.noun; D22.verb = D28.verb;
  function wd20(t, fs) { return w22(t, fs); }
  function moP28(x, y, s) { return '<g id="moH">' + np23(mo(x, y, s)) + "</g>"; }
  function boP28(x, y, s) { return np23(prof(x, y, s)); }
  function cast28() { return moP28(40, 322, 0.6) + boP28(562, 322, 0.5); }
  function st28(o) {
    o = o || {}; LM.sc = null;
    show(svg('<rect width="600" height="330" fill="#CDEEFF"/><g id="wld">' + (o.w || "") + '</g><g id="grp">' + (o.grp || "") + '</g><g id="act">' + (o.act || "") + '</g><g id="cst">' + (o.cast || "") + '</g><g id="ui">' + (o.ui || "") + '</g><g id="sb"></g><g id="its">' + (o.its || "") + '</g><g id="fx"></g>')); board(false);
  }
  function A28(x, y, s, o) { return '<g id="adx">' + gAt(x, y, s, "<g>" + addy28(o) + "</g>") + "</g>"; }
  function L28(x, y, s, o) { return '<g id="lex">' + gAt(x, y, s, "<g>" + lee28(o) + "</g>") + "</g>"; }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "a" ? $("adx") : s === "v" ? $("lex") : s === "r" ? $("bea") : null; }
  function lap28(a, s, h) { return '<g class="lap28" style="--a:' + a + "px;animation-duration:" + s + 's">' + h + "</g>"; } // there and back
  /* ---------- sounds ---------- */
  SFX.tap28 = function (v) { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(v > 0.4 ? 170 : 240, t); o.frequency.exponentialRampToValueAtTime(v > 0.4 ? 48 : 120, t + 0.18); o.connect(g); g.connect(c.destination); env(c, g, t, 0.004, v, v > 0.4 ? 0.3 : 0.09); o.start(t); o.stop(t + 0.36); };
  function beat28(n, gap, v, t0) { for (var i = 0; i < n; i++) later(function () { SFX.tap28(v); }, (t0 || 0) + i * gap); }
  SFX.bell28 = function () { bz(1318, 0, 0.5, "sine", 0.2); bz(1046, 0.22, 0.6, "sine", 0.18); };
  SFX.lull28 = function () { [523, 440, 523, 440, 392].forEach(function (f, i) { bz(f, i * 0.34, 0.4, "sine", 0.1); }); };
  SFX.lab28 = function () { [500, 720, 610, 900, 760, 1100].forEach(function (f, i) { bz(f, i * 0.1, 0.09, "sine", 0.12); }); };
  SFX.cry28 = function () { [0, 0.5, 1].forEach(function (d) { bz(620, d, 0.18, "sawtooth", 0.05); bz(520, d + 0.18, 0.22, "sawtooth", 0.05); }); };
  /* ---------- words ---------- a big row with room for the labels: P = [[text, kind, id]] */
  var RP28 = {};
  function rul28(P, o) {
    o = o || {}; var fs = o.fs || 40, y = o.y || 70, W = P.map(function (p) { return Math.max(w22(p[0], fs) + fs * 0.9, p[1] ? 158 : 0); }), g = 16, S = W.reduce(function (a, b) { return a + b + g; }, -g), x = (o.x || 300) - S / 2, h = ""; RP28 = {};
    P.forEach(function (p, i) { var c = D28[p[1]] || [0, "#5A2A9E", "#fff"], w = W[i], m = x + w / 2; RP28[p[2]] = { x: m, y: y, w: w, k: p[1], fs: fs }; h += '<g id="' + p[2] + '" class="mv" style="transform:translate(' + m + "px," + y + 'px)"><rect x="' + -w / 2 + '" y="' + -fs * 0.82 + '" width="' + w + '" height="' + fs * 1.64 + '" rx="13" fill="' + c[2] + '"' + s19(c[1], 4.5) + "/>" + tt9(p[0], 0, fs * 0.35, fs, c[1], 800) + "</g>"; x += w + g; });
    setG("sb", '<g class="pop">' + h + "</g>"); // the row, then labels and arrows go to #ui
  }
  function lb28(id, t, zh) { var p = RP28[id], c = D28[p.k], y = p.y + p.fs * 0.82 + 6; add22('<g class="cldn16"><rect x="' + (p.x - 76) + '" y="' + y + '" width="152" height="54" rx="12" fill="#fff"' + s19(c[1], 4) + "/>" + tt9(t, p.x, y + 24, 25, c[1], 800) + tt9(zh, p.x, y + 46, 19, K19, 700) + "</g>"); }
  function arc28(a, b) { var A = RP28[a], B = RP28[b], c = D28[A.k][0], y = A.y - A.fs * 0.82 - 4, d = B.x > A.x ? 1 : -1, x1 = A.x, x2 = B.x; add22('<g class="cldn16"><path d="M' + x1 + " " + y + " Q" + (x1 + x2) / 2 + " " + (y - 38) + " " + x2 + " " + (y - 6) + '" fill="none"' + s19(K19, 11) + '/><path d="M' + x1 + " " + y + " Q" + (x1 + x2) / 2 + " " + (y - 38) + " " + x2 + " " + (y - 6) + '" fill="none"' + s19(c, 6) + '/><path d="M' + (x2 - d * 17) + " " + (y - 20) + " L" + (x2 + d * 3) + " " + (y - 3) + " L" + (x2 - d * 21) + " " + (y + 2) + 'Z" fill="' + c + '"' + s19(K19, 3) + "/></g>"); }
  // a sentence at the top: ids s0, s1 ...; K the kinds
  function sen28(P, K, o) { setG("sb", row22(P.map(function (t, i) { return [t, K && K[i] || "", "s" + i]; }), Object.assign({ y: 32, fs: 32, max: 584 }, o || {}))); }
  function litS28(key, P) { var m = {}; P.forEach(function (t, i) { m["s" + i] = t; }); light20(key, m); }
  // what somebody says; k: adj | adv | ""; d: where the tail points (x), dy: down
  function bub28(x, y, t, k, tx, ty) { var c = D28[k] || [0, K19, "#fff"], fs = 27, w = w22(t, fs) + 36; x = Math.min(Math.max(x, w / 2 + 5), 595 - w / 2); return '<g class="pop"><path d="M' + (x + (tx - x) * 0.25 - 13) + " " + (y + 18) + " L" + tx + " " + ty + " L" + (x + (tx - x) * 0.25 + 13) + " " + (y + 18) + 'Z" fill="' + c[2] + '"' + s19(c[1], 4) + '/><rect x="' + (x - w / 2) + '" y="' + (y - 26) + '" width="' + w + '" height="50" rx="17" fill="' + c[2] + '"' + s19(c[1], 4) + '/><path d="M' + (x + (tx - x) * 0.25 - 10) + " " + (y + 21) + ' h20 v4 h-20Z" fill="' + c[2] + '"/>' + tt9(t, x, y + 8, fs, c[1], 800) + "</g>"; }
  /* ---------- characters ---------- */
  function rab28(o) { // a rabbit from the side, runs to the right, 74 high
    o = o || {}; var r = o.still ? "" : "r", C = "#fff", K = "#7E6A9E";
    function lg(x, b, w) { var q = '<path d="M0 0 V11"' + s19(K, 13) + '/><path d="M0 0 V11"' + s19(C, 7) + '/><path d="M-6 14 Q0 6 ' + w + " 9 Q" + (w + 6) + " 13 " + w + ' 15Z" fill="#fff"' + s19(K, 2.6) + "/>"; return '<g transform="translate(' + x + ' -16)">' + (o.still ? q : '<g class="lg21' + r + (b ? " b" : "") + '">' + q + "</g>") + "</g>"; }
    return lg(-14, 1, 16) + lg(20, 0, 8) + '<g class="' + (o.still ? "" : "bb21r") + '"><circle cx="-36" cy="-30" r="9" fill="#fff"' + s19(K) + '/><path d="M-34 -18 Q-38 -50 -6 -50 Q26 -52 32 -28 Q30 -10 0 -10 Q-26 -8 -34 -18Z" fill="#fff"' + s19(K, 3.4) + '/><g transform="rotate(' + (o.still ? 0 : -24) + ' 30 -58)"><path d="M22 -58 Q8 -92 18 -98 Q30 -94 30 -60Z M32 -60 Q30 -96 40 -98 Q50 -88 40 -58Z" fill="#fff"' + s19(K, 3.2) + '/><path d="M23 -66 Q16 -86 20 -90 M36 -66 Q36 -86 40 -90"' + s19("#FF9AC0", 4) + '/></g><circle cx="38" cy="-46" r="19" fill="#fff"' + s19(K, 3.4) + '/><circle cx="44" cy="-50" r="4.5" fill="#1E2A4A"/><circle cx="57" cy="-44" r="4.5" fill="#FF6FA0"/><path d="M44 -38 Q50 -34 55 -38" fill="none"' + s19(K19, 2.6) + "/></g>" + lg(-24, 0, 16) + lg(12, 1, 8);
  }
  function dogC28(o) { return '<path class="cap28" d="M10 -62 Q-34 -76 -70 -44 Q-58 -30 -66 -8 Q-28 -18 -4 -30Z" fill="#E5533D"' + s19("#8E2415", 4) + "/>" + side21("dog", o || { run: 1 }) + gAt(8, -44, 0.95, star28()); }
  function mouse28(o) { return mo28(o || { tip: 1 }).replace(/#AEB8C8/g, "#D9B48A").replace(/#5B6B86/g, "#7A5230"); } // a brown mouse, not Mo
  // a brave dog jumps over the water, there and back
  function hedge28() { return '<ellipse cx="0" cy="4" rx="70" ry="13" fill="#6DC1F5"' + s19("#1D6FB0", 4) + '/><path d="M-34 4 q10 -5 20 0 M8 7 q10 -5 20 0"' + s19("#fff", 3) + ' fill="none"/>'; }
  function brave28(s) { return hedge28() + '<g class="jmp28">' + gAt(0, 0, s || 0.95, dogC28()) + "</g>"; }
  function pot28(x, y, r, c) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')"><path d="M0 -24 V-44" ' + s19("#2F8F3E", 5) + "/>" + [0, 72, 144, 216, 288].map(function (a) { return '<circle cx="' + 10 * Math.cos(a / 57.3) + '" cy="' + (-52 + 10 * Math.sin(a / 57.3)) + '" r="8" fill="' + c + '"' + s19("#7A2E4A", 2) + "/>"; }).join("") + '<circle cy="-52" r="6" fill="#FFD84D"/><path d="M-15 -26 H15 L11 0 H-11Z" fill="#D9774A"' + s19("#6E2F1A") + "/></g>"; }
  function pots28(neat) { var C = ["#F2558A", "#FF9A3D", "#A97AE0", "#F2558A", "#FF9A3D"]; return C.map(function (c, i) { return neat ? pot28(i * 46, 0, 0, c) : pot28([0, 40, 124, 150, 236][i], [0, -14, 0, -14, 0][i], [0, 84, -14, 80, 16][i], c); }).join(""); }
  function bearN28(neat) { return who22("bear")(neat ? "up" : "", neat ? "" : "o") + gAt(0, -66, 1, tie28()); }
  function neat28(neat, s) { return gAt(-116, 0, s || 1.1, bearN28(neat)) + gAt(-40, 0, 1, pots28(neat)); }
  // Ben and the drum; m: quiet | loud | ""
  function drm28(m) {
    var L = m === "loud", st = function (x, b) { return '<g transform="translate(' + x + ' -40)"><g class="' + (m ? "stk28 " + m + (b ? " b" : "") : "") + '" style="--r:' + (x < 0 ? 1 : -1) + '"><path d="M0 0 L' + (x < 0 ? 16 : -16) + ' 18"' + s19("#5A3410", 8) + '/><path d="M0 0 L' + (x < 0 ? 16 : -16) + ' 18"' + s19("#F2C98A", 4) + '/><circle r="7" fill="#F6C9A0"' + s19(K19, 2.4) + "/></g></g>"; };
    return who22("Ben")("", L ? "o" : "") + gAt(0, 2, 0.86, drum19()) + st(-26) + st(26, 1) + (L ? [[-62, -96, "#E5533D"], [62, -110, "#F2558A"], [-84, -44, "#FF8A1F"], [90, -58, "#E5533D"]].map(function (n) { return note19(n[0], n[1], n[2], 1.75); }).join("") + '<path class="twk28" d="M-46 -30 L-66 -38 M-48 -14 H-70 M46 -30 L66 -38 M48 -14 H70"' + s19("#E5533D", 6) + "/>" : m ? note19(50, -52, "#8FA4C4", 0.72) : "");
  }
  /* ---------- the hat shop ---------- */
  var HX28 = { red: 100, tall: 236, small: 356, big: 492 };
  function shop28(off) { return hatshop28() + ["red", "tall", "small", "big"].map(function (k) { return k === off ? "" : gAt(HX28[k], 126, 0.66, hat28(k)); }).join(""); }
  function cust28(w, f, arm) { return '<g id="bea">' + gAt(186, 306, 1.12, "<g>" + who22(w)(arm || "", f || "") + "</g>") + "</g>"; }
  function onH28(k) { return gAt(186, k === "big" ? 232 : k === "small" ? 202 : 206, k === "big" ? 1 : 0.86, '<g class="cldn16">' + hat28(k) + "</g>"); }
  function wish28(k) { return '<g transform="translate(-16 0)"><circle cx="248" cy="206" r="7" fill="#fff"' + s19(K19) + '/><circle cx="268" cy="196" r="10" fill="#fff"' + s19(K19) + '/><g class="pop"><path d="M286 206 q-18 -14 0 -28 q0 -26 28 -24 q18 -14 38 0 q30 -4 30 24 q18 16 0 30 q-4 20 -30 16 q-20 12 -38 0 q-28 4 -28 -18Z" fill="#fff"' + s19(K19, 4) + "/>" + gAt(334, 214, k === "tall" ? 0.6 : 0.74, hat28(k)) + "</g></g>"; }
  function moS28() { return moP28(500, 320, 0.95); }
  function fly28(k) { setG("wld", shop28(k)); setG("act", '<g id="hfl" class="mv" style="transform:translate(' + HX28[k] + 'px,126px)">' + gAt(0, 0, 0.7, hat28(k)) + "</g>"); SFX.whoosh(); later(function () { put21("hfl", 186, k === "big" ? 226 : 196, 600); }, 40); later(function () { setG("act", onH28(k)); SFX.boing(); }, 680); }
  /* ---------- a word goes into the gap ---------- A, B: the text round it; W: two words; k: their kind; o.ini, good, bad, back, C: where the cards wait */
  function WORD28(key, A, B, W, ans, k, en, zh, ok, okzh, no, o) {
    var X = o.C || [[420, 100], [520, 100]];
    function row(t) { sen28([A, t, B].filter(function (x, i) { return i === 1 || x; }), t ? ["", k, ""] : 0); }
    return [key, en, zh, function () { o.ini(); setG("its", [0, 1].map(function (i) { return itm("k" + i, pl28(W[i], X[i][0], X[i][1])); }).join("")); row(""); },
      { act9: "car", items: ["k0", "k1"], ans: ans, r: 100, at0: function () { return X.map(function (x) { return [R22.P.s1.x - x[0], 32 - x[1]]; }); }, hint: "Drag a word into the sentence, or tap it <small>把词拖进句子，也可以点一下</small>",
        good: function (i) { setG("its", ""); row(W[i]); sparkle(R22.P.s1.x, 32, true); SFX.click(); return o.good(i) || 700; },
        bad: function (i) { $("k" + i).style.visibility = "hidden"; row(W[i]); cls("s1", "shk21"); later(function () { cls("s1", "shk21", false); }, 500); return o.bad(i) || 900; },
        back: function (i) { $("k" + i).style.visibility = ""; row(""); o.back(i); },
        onOk: function () { litS28(key + "ok", [A, W[ans], B]); if (o.ok) o.ok(key + "ok"); H9(key + "ok", 900); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  function pl28(t, x, y) { var fs = 32, w = w22(t, fs) + 30; return '<g transform="translate(' + x + " " + y + ')"><rect x="' + -w / 2 + '" y="-26" width="' + w + '" height="52" rx="13" fill="#fff"' + s19("#1D3F8A", 5) + "/>" + tt9(t, 0, 11, fs, "#1D3F8A", 800) + "</g>"; }
  /* ---------- tap a word of the sentence ---------- T: which words can be tapped; ans: the place in T */
  function TAP28(key, P, K, T, ans, scn, en, zh, ok, okzh, nos, o) {
    o = o || {}; return [key, en, zh, function () { scn(); sen28(P, o.k0); },
      { act9: "car", tp: true, items: T.map(function (i) { return "s" + i; }), ans: ans, hint: "Tap a word <small>点一个词</small>", bad: function (i) { SFX.boing(); if (o.bad) o.bad(i); return shkc23("s" + T[i]); }, good: function () { sen28(P, K); sparkle(R22.P["s" + T[ans]].x, 32, true); SFX.chime(); return 400; },
        onOk: function () { litS28(key + "ok", P); if (o.ok) o.ok(key + "ok"); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  function tag28(i, t, zh, d) { add22(lab22("s" + i, "s" + i, t, zh, d)); }
  /* ---------- 0. two photos of the square ---------- */
  function twin28() { function pic(x, h) { return '<svg x="' + x + '" y="60" width="284" height="256" viewBox="0 24 376 306" preserveAspectRatio="xMidYMid slice">' + h + '</svg><rect x="' + x + '" y="60" width="284" height="256" rx="4" fill="none"' + s19("#fff", 12) + '/><rect x="' + (x - 6) + '" y="54" width="296" height="268" rx="7" fill="none"' + s19("#7E93B8", 3) + "/>"; } return '<rect width="600" height="330" fill="#8FB7E8"/>' + pic(11, town28({})) + pic(305, town28({ plain: 1 })) + gAt(153, 28, 1, word28("yesterday", "", 27)) + gAt(447, 28, 1, word28("today", "", 27)); }
  var DF28 = [[74, 156, 62, "red"], [148, 194, 40, "green"], [226, 232, 58, "blue"]];
  function diff28(i, on) { var d = DF28[i], c = CT28[d[3]], h = ""; [0, 294].forEach(function (q) { h += '<circle cx="' + (11 + d[0] + q) + '" cy="' + d[1] + '" r="' + d[2] * 0.76 + '" fill="#fff" fill-opacity="0"' + (on ? s19(q ? "#FFFFFF" : c[0], 12) : "") + "/>" + (on ? '<circle cx="' + (11 + d[0] + q) + '" cy="' + d[1] + '" r="' + d[2] * 0.76 + '" fill="none"' + s19(K19, 3) + "/>" : ""); }); return h + (on ? '<g class="pop">' + gAt(11 + d[0] - (i === 1 ? 10 : 0), d[1] + d[2] * 0.76 + 8, 1, '<rect x="-40" y="-16" width="80" height="33" rx="10" fill="#fff"' + s19(c[1], 4) + "/>" + tt9(d[3], 0, 9, 25, c[1], 800)) + gAt(305 + d[0], d[1] + d[2] * 0.76 + 8, 1, '<rect x="-22" y="-16" width="44" height="33" rx="10" fill="#fff"' + s19("#5B6B86", 4) + "/>" + tt9("?", 0, 10, 27, "#5B6B86", 800)) + "</g>" : ""); }
  function same28() { return ["Kim", "dog", "Ben", "bear"].map(function (w, i) { return gAt(-210 + i * 140, 0, 1.12, grey28(side21(w, {}))); }).join(""); }
  /* ---------- the wall and the two voices ---------- */
  function sq28(n, o) { o = o || {}; return (o.night ? night28(town28({ plain: 1 })) + star24b(90, 36, 9) + star24b(214, 26, 7) + star24b(420, 32, 9) : town28({ plain: 1 })) + '<g id="wal">' + gAt(300, 306, o.s || 1, '<g id="wlb">' + wall28(n, o) + "</g>") + "</g>"; }
  function night28(h) { return h.replace(/#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b/g, function (m, c) { if (c.length === 3) c = c.replace(/./g, "$&$&"); return "#" + [0, 2, 4].map(function (i, j) { return ("0" + Math.round(parseInt(c.slice(i, i + 2), 16) * 0.38 + [16, 20, 66][j])).slice(-4) && ("0" + Math.round(parseInt(c.slice(i, i + 2), 16) * 0.38 + [16, 20, 66][j]).toString(16)).slice(-2); }).join(""); }); }
  function say28(k, t, o) { o = o || {}; var a = k === "adj"; add22(bub28(a ? 160 : 440, o.y || 34, t, k, a ? 232 : 366, o.ty || 108)); cls("wlb", "shk21", false); later(function () { cls("wlb", "shk21"); }, 20); (a ? SFX.pop : SFX.boing)(); }
  function near28(n) { return '<g id="wlb">' + gAt(300, n === 1 ? 520 : 480, n === 1 ? 2.7 : 2, wall28(n)) + "</g>"; } // a close-up
  /* ---------- the free guess ---------- */
  var GX28 = [108, 300, 492], GT28 = ["two cats", "two monkeys", "a brush and a key"];
  function vot28(i, on) {
    var c = i === 0 ? gAt(-36, 40, 0.86, who22("cat")("", "")) + gAt(36, 40, 0.86, who22("cat")("up", "")) : i === 1 ? gAt(-36, 40, 0.86, who22("monkey")("", "")) + gAt(36, 40, 0.86, who22("monkey")("up", "")) : '<g transform="translate(-34 -8) rotate(16)"><path d="M-7 4 V44" ' + s19("#8A4B0C", 13) + '/><rect x="-15" y="-10" width="16" height="16" fill="#C9D3E0"' + s19("#5B6B86", 3) + '/><path d="M-16 -10 Q-22 -30 -6 -44 Q8 -30 2 -10Z" fill="#FF8A1F"' + s19("#A8480A", 4) + '/></g><g transform="translate(38 -14)"><path d="M0 0 V52" ' + s19("#8A5A08", 13) + '/><path d="M0 0 V52"' + s19("#FFD84D", 7) + '/><path d="M0 0 Q-12 -22 -30 -13 Q-37 0 -30 13 Q-12 22 0 0Z M0 0 Q12 -22 30 -13 Q37 0 30 13 Q12 22 0 0Z" fill="#FFD84D"' + s19("#8A5A08", 4) + "/></g>";
    return '<g transform="translate(' + GX28[i] + ' 176)"><rect x="-90" y="-80" width="180" height="168" rx="16" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + c + tt9(GT28[i], 0, 75, 21, K19, 800) + "</g>";
  }
  function GUESS28(key, en, zh, ok, okzh) {
    return [key, en, zh, function () { st28({ w: near28(2), its: [0, 1, 2].map(function (i) { return itm("p" + i, vot28(i)); }).join("") }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); [0, 1, 2].forEach(function (j) { $("p" + j).firstChild.innerHTML = vot28(j, i === j); }); SFX.pop(); sparkle(GX28[i], 160, true); return 500; }, onOk: function () { H9(key + "ok", 200); }, ok: [key + "ok", ok, okzh] }];
  }
  function BACK28() {
    var f = function () { var g = gget19(), k = g === null || g > 2 ? "j3" : "j" + g; st28({ w: town28({ plain: 1 }), grp: A28(396, 306, 1.2, { arm: "hips", face: "cross" }) + L28(510, 306, 1.2, { arm: "hips", face: "cross" }), its: g === null || g > 2 ? "" : gAt(170 - GX28[g], 0, 1, vot28(g, 1)) }); SFX.chime(); H9(k, 800); };
    var s = XL13.j3.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null || g > 2 ? "j3" : "j" + g].concat([f]); }; return s;
  }
  /* ---------- 3. the crossing: the dial really changes the turtle ---------- */
  var TA28 = null;
  function crossing28(o) { return cross28(o) + '<g id="tur">' + gAt(0, 300, 1.12, '<g id="tub">' + turt28({}) + "</g>") + "</g>"; }
  function turGo28(m) { // slow | quick | "" stands still
    var e = $("tur"), s = m === "quick" ? 5.2 : 1; if (!e) return; setG("tub", turt28({ go: m }) + (m === "quick" ? '<path class="twk28" d="M-74 -56 h-34 M-78 -38 h-44 M-74 -20 h-34"' + s19("#fff", 6) + "/>" : ""));
    if (!e.animate) { e.setAttribute("transform", "translate(250 0)"); return; }
    if (!TA28 || TA28.el !== e) { TA28 = e.animate([{ transform: "translateX(150px)" }, { transform: "translateX(700px)" }], { duration: 17000, iterations: 1 }); TA28.el = e; TA28.onfinish = function () { TA28 = e.animate([{ transform: "translateX(-110px)" }, { transform: "translateX(700px)" }], { duration: 25000, iterations: Infinity }); TA28.el = e; TA28.playbackRate = e.rt || 1; }; }
    e.rt = s; if (m) { TA28.playbackRate = s; TA28.play(); } else TA28.pause();
  }
  function dialG28(l, r) { return '<g id="dlg"><rect x="86" y="8" width="428" height="112" rx="26" fill="#fff"' + s19(K19, 5) + "/>" + gAt(300, 96, 1.05, dial28("ndl", 0)) + '<g id="dl0">' + (l || gAt(160, 88, 0.72, toy28("snail"))) + '</g><g id="dl1">' + (r || gAt(438, 92, 0.82, toy28("rocket"))) + "</g></g>"; }
  function hit28(id, x) { return '<g id="' + id + '" class="grabT"><rect x="' + x + '" y="8" width="212" height="112" fill="#fff" fill-opacity="0"/></g>'; }
  function turnTask28(q, cb) { // both ends of the dial, in any order; the needle can also be dragged
    var U = base21(q), left = [0, 1]; U.T.kind = "turn"; U.T.need = [0, 1];
    function go(i) {
      if (!U.ok() || left.indexOf(i) < 0) return; U.lock(); left.splice(left.indexOf(i), 1); $("ndl").style.transform = "rotate(" + (i ? 58 : -58) + "deg)"; SFX.click(); SFX.whir(); turGo28(i ? "quick" : "slow"); setG("dl" + i, gAt(i ? 442 : 156, 66, 1, word28(i ? "quickly" : "slowly", "adv", 30))); $("h" + i).classList.remove("grabT");
      var L = q.nos[i]; caption(L[1], L[2]); sen28(["The turtle", "walks", i ? "quickly." : "slowly."], ["", "", "adv"], { y: 149, fs: 30 }); litS28(L[0], ["the turtle", "walks", i ? "quickly" : "slowly"]);
      var my = run; say(L[0], function () { if (my !== run) return; wait(function () { if (my !== run) return; if (!left.length) return U.yes(cb); caption(q.ask2[1], q.ask2[2]); U.busy = false; U.T.ready = true; U.hint(); $("h" + left[0]).classList.add("wig9"); U.re = true; say(q.ask2[0], function () { U.re = false; }); }, 1500); });
    }
    [0, 1].forEach(function (i) { $("h" + i).addEventListener("pointerdown", function (ev) { ev.preventDefault(); go(i); }); });
    $("dlg").style.pointerEvents = "none";
  }
  /* ---------- 4. will the baby wake? ---------- */
  function room28(m, f) { return nursery28({ night: 1 }) + '<path d="M22 296 V92 H176 V296Z" fill="#FFE9A8"' + s19("#2A2352", 7) + '/><path d="M176 92 L206 80 V312 L176 296Z" fill="#8A5A2E"' + s19("#2A2352", 5) + "/>" + '<g id="dru">' + gAt(100, 298, 1.05, drm28(m)) + '</g><g id="bby"><g class="' + (m === "loud" ? "shiver" : "") + '">' + gAt(446, 308, 1.22, baby28(f)) + "</g></g>"; }
  function bcard28(i, on) { return '<g transform="translate(' + (i ? 420 : 280) + ' 116)"><rect x="-64" y="-50" width="128" height="104" rx="15" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(K19, 5) + '/><svg x="-58" y="-46" width="116" height="72" viewBox="-92 -142 116 116" preserveAspectRatio="xMidYMid slice"><rect x="-92" y="-142" width="180" height="150" fill="#DDF1FF"/>' + baby28(i ? "cry" : "sleep") + "</svg>" + tt9(i ? "cries" : "sleeps", 0, 47, 24, K19, 800) + "</g>"; }
  function BABY28(key, m, en, zh, ok, okzh, no) {
    var L = m === "loud", P = ["Ben", "plays", "the drum", L ? "loudly." : "quietly."];
    return [key, en, zh, function () { st28({ w: room28("", "sleep"), its: [0, 1].map(function (i) { return itm("p" + i, bcard28(i)); }).join("") }); sen28(P, ["", "", "", "adv"], { fs: 30 }); SFX.lull28(); },
      { act9: "car", tp: true, items: ["p0", "p1"], ans: L ? 1 : 0, hint: "Tap your answer <small>点你的答案</small>",
        bad: function (i) { $("p" + i).firstChild.innerHTML = bcard28(i, 1); setG("dru", gAt(100, 298, 1.05, drm28(m))); if (L) { beat28(6, 330, 0.7); cls("bby", "shiver"); } else beat28(4, 620, 0.1); return 1300; }, back: function (i) { setG("dru", gAt(100, 298, 1.05, drm28(""))); cls("bby", "shiver", false); },
        good: function (i) { $("p" + i).firstChild.innerHTML = bcard28(i, 1); setG("dru", gAt(100, 298, 1.05, drm28(m))); beat28(L ? 7 : 4, L ? 300 : 620, L ? 0.7 : 0.1); later(function () { setG("its", ""); setG("wld", room28(m, L ? "cry" : "sleep")); if (L) SFX.cry28(); }, L ? 1300 : 1900); return L ? 2600 : 2500; },
        onOk: function () { litS28(key + "ok", P.map(function (x) { return x; })); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: L ? [no, null] : [null, no] }];
  }
  /* ---------- 5. the child moves: Mo and Bolt clap and march, seen from the front ---------- */
  function clapP28(c, k, y, m) { function p(d) { return '<g class="clp28 ' + m + '" style="--d:' + d + '"><path d="M' + d * 34 + " " + (y - 2) + " Q" + d * 42 + " " + (y + 18) + " " + d * 24 + " " + (y + 8) + '" fill="none"' + s19(k, 14) + '/><path d="M' + d * 34 + " " + (y - 2) + " Q" + d * 42 + " " + (y + 18) + " " + d * 24 + " " + (y + 8) + '" fill="none"' + s19(c, 8) + '/><circle cx="' + d * 21 + '" cy="' + (y + 4) + '" r="11" fill="' + c + '"' + s19(k, 3) + "/></g>"; } return p(-1) + p(1) + (m === "loud" ? '<path class="twk28" d="M-56 ' + (y - 12) + " l-15 -9 M-60 " + (y + 6) + " h-18 M56 " + (y - 12) + " l15 -9 M60 " + (y + 6) + ' h18"' + s19("#E5533D", 6) + "/>" : ""); }
  function legs28(c, k, x, m, y) { return [-1, 1].map(function (d) { return '<g class="mar28 ' + m + (d > 0 ? " b" : "") + '"><path d="M' + d * x + " " + y + ' V-9"' + s19(k, 17) + '/><path d="M' + d * x + " " + y + ' V-9"' + s19(c, 10) + '/><ellipse cx="' + d * x * 1.15 + '" cy="-5" rx="16" ry="8" fill="' + c + '"' + s19(k, 3) + "/></g>"; }).join(""); }
  function mover28(v, m) { // v: clap | march
    var M = np23(mo(0, 0, 1)).replace(/ id="mo"/, ' id="mo"'), B = np23(prof(0, 0, 1)), put = function (h, x) { return h.replace(/<\/g><\/g>$/, x + "</g></g>"); };
    if (v === "clap") { M = put(M, clapP28("#C2CAD8", "#5B6B86", -34, m)); B = put(B.replace(/<rect x="-48" y="-66"[^>]*>/, "").replace(/<g transform="rotate\(-35 41 -62\)">[\s\S]*?<\/g>/, ""), clapP28("#7FD3D1", "#2F7A78", -44, m)); }
    if (v === "march") { M = put(M.replace(/<ellipse cx="-?12" cy="-3"[^>]*>/g, ""), legs28("#FF8FB1", "#A8446A", 13, m, -18)); B = put(B.replace(/<ellipse cx="-?20" cy="-4"[^>]*>/g, ""), legs28("#3E8E8C", "#1F5553", 20, m, -20)); }
    var c = v === "march" ? "bdy28 " + m : ""; return gAt(126, 300, 1.75, '<g class="' + c + '">' + M + "</g>") + gAt(480, 300, 1.12, '<g class="' + c + ' b">' + B + "</g>");
  }
  function MOVE28(key, v, m, en, zh, word, ok, okzh) {
    return [key, en, zh, function () { st28({ w: env23("home", 1, "", 1), grp: mover28(v, m) }); rul28([[en.replace(/<[^>]+>/g, "").replace(/[ !].*/, ""), "verb", "wa"], [word, "adv", "wb"]], { y: 38, fs: 34 }); light20(key, { wa: v, wb: word }); snd28(v, m); },
      { act9: "pull", sel: "did", hint: "Do it, then tap the button <small>做一做，再点按钮</small>", doit: function () { setG("its", ""); SFX.chime(); sparkle(300, 180, true); return 500; }, ok: [key + "ok", ok, okzh] }];
  }
  function snd28(v, m) { var key = window.__key, n = 0, g = v === "clap" ? (m === "loud" ? 460 : 800) : m === "quick" ? 260 : 1000; (function f() { later(function () { if (window.__key !== key || n++ > 60) return; if (v === "clap") { if (m === "loud") SFX.clap(); else SFX.tap28(0.08); } else SFX.tap28(0.2); f(); }, g); })(); }
  function did28() { return '<g id="did" class="wig9"><rect x="210" y="272" width="180" height="52" rx="22" fill="#2EA866"' + s19("#0E5A2E", 5) + "/>" + tt9("I did it!", 300, 307, 28, "#fff", 800) + "</g>"; }
  function moveTask28(q, cb) { setG("its", did28()); pullTask(q, cb); var key = window.__key; later(function () { var e = $("did"); if (e && window.__key === key && window.__t.ready) e.dispatchEvent(new Event("pointerdown", { bubbles: true, cancelable: true })); }, 9000); }
  /* ---------- the short break ---------- */
  function glass28() { return '<path d="M-30 -84 H30 L23 0 H-23Z" fill="#fff"' + s19("#2F6FA8", 5) + '/><path d="M-26 -62 Q-12 -70 0 -62 T26 -62 L21 -5 H-21Z" fill="#8FD0F5"/><path d="M12 -96 L-4 -20"' + s19("#E5533D", 6) + "/>"; }
  function REST28(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { st28({ w: scene20("park"), grp: gAt(170, 306, 1.4, np23(mo(0, 0, 1))) + gAt(430, 306, 1, np23(prof(0, 0, 1))) + gAt(300, 306, 1.35, glass28()) }); saveAt(scene + 1); DONE21 = false; SFX.tweet(); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE21 = true; return 300; } }];
  }
  /* ---------- 6. the word lab ---------- */
  var LW28 = ["slow", "quiet", "brave", "neat"];
  function wtab28(on) { return '<rect x="96" y="20" width="330" height="236" rx="18" fill="#fff"' + s19("#5B6B86", 6) + "/>" + LW28.map(function (w, i) { var y = 68 + i * 53; return '<text x="316" y="' + y + '" text-anchor="end" font-family="Fredoka,sans-serif" font-size="46" font-weight="700" fill="' + (on ? "#7E93B8" : K19) + '">' + w + '</text><text x="319" y="' + y + '" font-family="Fredoka,sans-serif" font-size="46" font-weight="700" fill="' + (on ? "#0B5F5C" : K19) + '">ly</text>'; }).join(""); }
  function lzone28(i, on) { return '<rect x="' + (i ? 316 : 128) + '" y="27" width="' + (i ? 56 : 184) + '" height="222" rx="14" fill="' + (on ? "#FFE98A" : "#fff") + '" fill-opacity="' + (on ? 1 : 0) + '"' + (on ? s19("#E5533D", 5) : "") + "/>"; }
  function mini28(x, h, w) { return '<g class="pop"><svg x="' + (x - 70) + '" y="58" width="140" height="150" viewBox="-100 -140 200 214" preserveAspectRatio="xMidYMid slice"><rect x="-100" y="-140" width="200" height="214" fill="#CDEEFF"/><rect x="-100" y="24" width="200" height="60" fill="#9BDB7A"/>' + h + '</svg><rect x="' + (x - 70) + '" y="58" width="140" height="150" rx="8" fill="none"' + s19("#5B6B86", 5) + "/>" + gAt(x, 232, 1, word28(w, "adv", 29)) + "</g>"; }
  function MINI28() { return [mini28(78, '<g transform="translate(0 50)">' + lap28(28, 9, turt28({ go: "slow" })) + "</g>", "slowly"), mini28(226, '<g transform="translate(0 50)">' + lap28(24, 7, gAt(0, 0, 1.25, mouse28())) + "</g>" + gAt(40, -92, 1, '<rect x="-30" y="-20" width="64" height="34" rx="13" fill="#fff"' + s19("#5B3A9A") + "/>" + tt9("shh", 2, 5, 24, "#5B3A9A", 800)), "quietly"), mini28(374, gAt(0, 44, 0.8, brave28(1.05)), "bravely"), mini28(522, gAt(-52, 46, 0.86, bearN28(1)) + gAt(4, 46, 0.72, [0, 1, 2].map(function (i) { return pot28(i * 42, 0, 0, ["#F2558A", "#FF9A3D", "#A97AE0"][i]); }).join("")), "neatly")]; }
  // -ly is dragged onto the word, then the action happens as the word says
  function LY28(key, w, en, zh, ok, okzh, P, before, after) {
    function tag(t, x, on) { return gAt(x, 76, 1, word28(t, on ? "adv" : "adj", 52)); }
    return [key, en, zh, function () { st28({ w: lab28(), grp: '<g id="pic">' + before + "</g>", ui: '<g id="wdb">' + tag(w, 214) + "</g>", its: itm("k0", gAt(470, 76, 1, word28("ly", "adv", 52))) }); },
      { act9: "car", items: ["k0"], ans: 0, r: 130, at: [[-470 + 214 + w22(w, 52) / 2 + 62, 0]], hint: "Drag <b>ly</b> to the word, or tap it <small>把 ly 拖到单词后面，也可以点一下</small>", good: function () { setG("its", ""); setG("wdb", tag(w + "ly", 300, 1)); SFX.click(); sparkle(300, 76, true); return 700; },
        onOk: function () { atW(key + "ok", "the", function () { setG("wdb", ""); setG("pic", after); sen28(P, ["", "verb", "adv"], { y: 44, fs: 38 }); litS28(key + "ok", P); SFX.chime(); }, 1, -120); H9(key + "ok", 1300); }, ok: [key + "ok", ok, okzh], nos: [null] }];
  }
  /* ---------- 7. one turtle, two pictures ---------- */
  function leaf28() { return '<path d="M0 0 Q-6 -34 26 -44 Q34 -12 0 0Z" fill="#5CC48A"' + s19("#1F7A4B", 4) + '/><path d="M2 -4 L20 -34"' + s19("#1F7A4B", 3) + "/>"; }
  function eat28() { return '<g class="nod28">' + turt28({ face: "" }) + "</g>" + '<g class="bit28">' + gAt(86, -36, 0.95, '<g transform="rotate(52)">' + leaf28() + "</g>") + "</g>" + gAt(120, 6, 0.8, leaf28()) + gAt(136, 6, 0.6, leaf28()); }
  function split28(k) { // k: 0 only the left picture has colours, 1 the right one, 2 both
    function half(x, h, on) { var s = '<rect width="300" height="330" fill="#CDEEFF"/><path d="M0 180 Q150 140 300 180 V240 H0Z" fill="#9BD67F"/><rect y="228" width="300" height="102" fill="' + (x ? "#E9CB94" : "#B5E39A") + '"/><path d="M0 228 H300"' + s19(x ? "#A88A5A" : "#4E9A3A", 4) + "/>" + h; return '<svg x="' + x + '" y="0" width="300" height="330" viewBox="0 0 300 330">' + (on ? s : grey28(s)) + "</svg>"; }
    return half(0, gAt(112, 300, 1.15, eat28()), k !== 1) + half(300, '<g transform="translate(150 300)">' + lap28(62, 11, gAt(0, 0, 1.15, k === 0 ? turt28({}) : turt28({ go: "slow" }))) + "</g>", k !== 0) + '<path d="M300 0 V330"' + s19("#fff", 11) + '/><path d="M300 0 V330"' + s19(K19, 3) + "/>";
  }
  /* ---------- 8. the judge: each one goes back to the right place ---------- */
  var MM28 = [[-76, 210], [76, 210]];
  function plug28(k) { return k ? '<circle r="24" fill="#12A5A0"' + s19("#0B5F5C", 4) + "/>" : '<circle r="24" fill="#FF8A1F"' + s19("#A8480A", 4) + "/>"; }
  function mroom28(o, c) { return town28({ plain: 1, c: c || {} }) + '<g id="mch">' + gAt(300, 300, 1.16, mach28(o)) + "</g>"; }
  function judge28(o) { o = o || {}; return '<g id="ada">' + (o.noA ? "" : A28(70, 306, 1.12, o.a || { arm: "out", face: "" })) + '</g><g id="lea">' + (o.noL ? "" : L28(534, 306, 1.12, o.l || { face: "sad" })) + "</g>"; }
  function PLUG28(key, k, en, zh, ok, okzh, no, doneF) { // k: 0 Addy, 1 Lee
    var H = [[212, 200], [388, 200]], B = k ? [534, 96] : [70, 96];
    return [key, en, zh, function () { st28({ w: mroom28(k ? { a: "a" } : {}, k ? { h: "red", t: "green", f: "yellow", w: "blue" } : {}), grp: judge28(k ? { a: { arm: "up" }, l: { face: "" } } : {}), its: '<g id="g0"><circle cx="212" cy="200" r="52" fill="#fff" fill-opacity="0"/></g><g id="g1"><circle cx="388" cy="200" r="52" fill="#fff" fill-opacity="0"/></g>' + '<g id="cmd" class="mvT grabT" style="transform:translate(0px,0px)"><g>' + gAt(B[0], B[1], 1.16, "<g>" + plug28(k) + "</g>") + '<circle cx="' + B[0] + '" cy="' + B[1] + '" r="44" fill="#fff" fill-opacity="0"/></g></g>' }); if (!k) SFX.whir(); },
      { act9: "plug", k: k, H: H, B: B, hint: "Drag the " + (k ? "teal" : "orange") + " plug to its place, or tap the place <small>把插头拖到它的位置，也可以直接点那个位置</small>", good: function () { return doneF(key + "ok") || 900; }, onOk: function () { H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: k ? [no, null] : [null, no] }];
  }
  function plugTask28(q, cb) {
    var U = base21(q), T = U.T, off = {}, B = q.B; T.kind = "spot"; T.ids = [0, 1]; T.need = [q.k];
    function mv(x, y, ms) { put21("cmd", x, y, ms); }
    function put(i) {
      U.lock(); cls("cmd", "wig9", false); mv(q.H[i][0] - B[0], q.H[i][1] - B[1], 320);
      later(function () {
        SFX.click(); if (i === q.k) return U.yes(cb);
        cls("mch", "shk21"); $("mch").insertAdjacentHTML("beforeend", '<g id="jam">' + gAt(300, 126, 1.2, '<g class="smk28"><circle cx="-20" cy="-10" r="17" fill="#9AA3B8"/><circle cx="8" cy="-26" r="22" fill="#B4BCCD"/><circle cx="34" cy="-8" r="15" fill="#9AA3B8"/></g>') + "</g>"); SFX.stomp();
        later(function () { SFX.boing(); mv(0, 0, 500); cls("mch", "shk21", false); }, 700);
        U.no(q.nos[i], 1000, function () { rm("jam"); off[i] = 1; $("g" + i).classList.add("offT"); });
      }, 340);
    }
    [0, 1].forEach(function (i) { $("g" + i).classList.add("grabT"); $("g" + i).addEventListener("pointerdown", function (ev) { if (!U.ok() || off[i]) return; ev.preventDefault(); put(i); }); });
    $("cmd").addEventListener("pointerdown", function (ev) {
      if (!U.ok()) return; ev.preventDefault(); var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0;
      function m2(m) { dx = (m.clientX - sx) * k; dy = (m.clientY - sy) * k; mv(dx, dy, 0); }
      function up() { document.removeEventListener("pointermove", m2); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (!U.live() || U.busy) return; var b = -1, bd = 64; [0, 1].forEach(function (i) { var d = Math.hypot(B[0] + dx - q.H[i][0], B[1] + dy - q.H[i][1]); if (d < bd && !off[i]) { bd = d; b = i; } }); if (b >= 0) put(b); else mv(0, 0, 300); }
      document.addEventListener("pointermove", m2); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  // the square with everybody in it; col: in colour, go: they move (each in its own way)
  function life28(col, go) {
    var h = [gAt(104, 300, 0.95, go ? lap28(50, 11, turt28({ go: "slow" })) : turt28({})), gAt(300, 322, 0.95, go ? lap28(200, 3.2, rab28({})) : rab28({ still: 1 })), gAt(492, 300, 1, go ? brave28(0.95) : hedge28() + gAt(-76, 0, 0.95, still28(dogC28({}))))].join("");
    return town28(col ? {} : { plain: 1 }) + (col ? h : grey28(h)) + (go ? "" : "");
  }
  function still28(h) { return h.replace(/class="(lg21|ar21|bb21|er21|cap28|tl21|pt21)[^"]*"/g, 'class=""'); }
  function jcard28(i, on) { return '<g transform="translate(' + [108, 300, 492][i] + ' 92)"><rect x="-86" y="-82" width="172" height="164" rx="17" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + (i === 0 ? gAt(0, 48, 0.84, addy28({ arm: "hips" })) : i === 1 ? gAt(0, 48, 0.84, lee28({ arm: "hips" })) : gAt(-36, 48, 0.84, addy28({})) + gAt(38, 48, 0.84, lee28({}))) + tt9(["Addy", "Lee", "both"][i], 0, 74, 25, K19, 800) + "</g>"; }
  function JUDGE28(key, en, zh, ok, okzh, nos) {
    return [key, en, zh, function () { st28({ w: life28(1, 1), its: [0, 1, 2].map(function (i) { return itm("p" + i, jcard28(i)); }).join("") }); },
      { act9: "car", tp: true, items: ["p0", "p1", "p2"], ans: 2, hint: "Tap your answer <small>点你的答案</small>", bad: function (i) { $("p" + i).firstChild.innerHTML = jcard28(i, 1); setG("wld", i ? life28(0, 1) : life28(1, 0)); SFX.whir(); return 900; }, back: function (i) { $("p" + i).firstChild.innerHTML = jcard28(i); setG("wld", life28(1, 1)); },
        good: function (i) { $("p2").firstChild.innerHTML = jcard28(2, 1); SFX.cheer(); confetti7(); return 700; }, onOk: function () { later(function () { st28({ w: town28({}), grp: A28(236, 306, 1.5, { arm: "up" }) + L28(366, 306, 1.5, { arm: "up" }) }); }, 1200); H9(key + "ok", 1200); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  // a sentence with both: The quick rabbit runs quickly.
  function both28(key, A) { // A: [[words], drawing]
    function one(i) { setG("grp", A[i][1]); sen28(A[i][0], ["", "adj", "noun", "verb", "adv"], { y: 40, fs: 34 }); var P = A[i][0], n = i ? 2 : 1, t0 = i ? wAt(key, "the", 2) - 120 : 0; P.forEach(function (w, j) { var x = w.toLowerCase().replace(/[^a-z]/g, ""), a = wAt(key, x, x === "the" ? n : 1) - t0; later(function () { cls("s" + j, "glo20"); }, Math.max(0, a)); later(function () { cls("s" + j, "glo20", false); }, Math.max(0, a) + 560); }); SFX.pop(); }
    st28({ w: town28({}) }); one(0); atW(key, "the", function () { one(1); }, 2, -120); H9(key, 1300);
  }
  function act9Task(q, cb) { var a = q.act9; return a === "every" ? everyTask26(q, cb) : a === "turn" ? turnTask28(q, cb) : a === "plug" ? plugTask28(q, cb) : a === "pull" ? (q.sel === "did" ? moveTask28(q, cb) : pullTask(q, cb)) : carTask(q, cb); }
  function dance28() { return [["cat", 58], ["Kim", 158], ["bear", 444], ["monkey", 544]].map(function (p) { return gAt(p[1], 300, 1.12, dance25(p[0])); }).join("") + '<g class="wlk21">' + gAt(256, 304, 1.1, addy28({ arm: "up" })) + "</g>" + '<g class="wlk21 b">' + gAt(344, 304, 1.1, lee28({ arm: "up" })) + "</g>"; }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(town28({ plain: 1 }) + gAt(300, 306, 1.08, wall28(1)) + gAt(80, 322, 0.95, mo(0, 0, 1)) + np23(prof(520, 322, 0.76))) + "</svg>"; }
