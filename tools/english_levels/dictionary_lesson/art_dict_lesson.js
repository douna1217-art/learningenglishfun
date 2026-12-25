  /* ===================== The Dictionary Sneeze, the lesson: places and tasks (dictionary, library, animals, train come from hj/dict.js) ===================== */
  function speakerEl(key) { var s = SPK[key]; return $({ k: "kmx", t: "prof", q: "owl38", s: "dcx38", m: "mos", b: "bat38", p: "bug38" }[s] || "none") || (s === "m" ? $("mo") : null); }
  function L38(t, k) { return '<b class="l36 l36' + (k || "b") + '">' + t + "</b>"; }
  function C38(w, h) { return '<span class="cwT" data-say="' + w + '"><b>' + (h ? w.slice(0, h[0]) + "☐☐" + w.slice(h[1]) : w) + "</b></span>"; }
  /* ---------- sounds ---------- */
  SFX.ach38 = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 0.7), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(2600, t + 0.5); f.Q.value = 0.8; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.6, 0.6); n.start(t); bz(120, 0, 0.3, "triangle", 0.4); };
  SFX.nit38 = function () { [[294, 0], [349, 0.4], [440, 0.8], [415, 1.4]].forEach(function (n) { bz(n[0], n[1], 0.7, "sine", 0.12); }); };
  SFX.trn38 = function (n) { for (var i = 0; i < (n || 8); i++) bz(i % 2 ? 150 : 190, i * 0.2, 0.07, "square", 0.1); bz(740, 0, 0.3, "triangle", 0.15); bz(880, 0, 0.3, "triangle", 0.12); bz(740, 0.42, 0.5, "triangle", 0.15); bz(880, 0.42, 0.5, "triangle", 0.12); };
  SFX.spt38 = function () { [[523, 0], [523, 0.13], [659, 0.26], [784, 0.42], [659, 0.6], [784, 0.74]].forEach(function (n) { bz(n[0], n[1], n[1] > 0.7 ? 0.5 : 0.12, "square", 0.08); bz(n[0] / 2, n[1], 0.12, "triangle", 0.16); }); };
  SFX.cin38 = function () { [[262, 0], [330, 0.16], [392, 0.32], [330, 0.48], [294, 0.64], [370, 0.8], [440, 0.96]].forEach(function (n) { bz(n[0], n[1], 0.14, "triangle", 0.18); }); };
  SFX.cas38 = function () { [[147, 0], [175, 0.32], [220, 0.64], [208, 0.96]].forEach(function (n) { bz(n[0], n[1], 0.5, "triangle", 0.18); }); };
  SFX.pag38 = function () { [0, 0.12, 0.24].forEach(function (d) { bz(900, d, 0.06, "sawtooth", 0.04); bz(500, d + 0.04, 0.05, "sawtooth", 0.04); }); };
  /* ---------- people ---------- */
  function bol37(x, y, s) { return np23(prof(x, y, s)); }
  function own38(x, y, s) { return '<g id="owl38">' + gAt(x, y, s, '<g class="tk30">' + owl33({ awake: 1 }) + "</g>") + "</g>"; }
  function dcx38(x, y, s, o, c) { return '<g id="dcx38">' + gAt(x, y, s, '<g class="tk30"><g class="' + (c || "") + '">' + dic38(o) + "</g></g>") + "</g>"; }
  function mos37(x, y, s) { return '<g id="mos">' + gAt(x, y, s, moR({})) + "</g>"; }
  function an38(id, w, x, y, s, o, c) { return '<g id="' + id + '">' + gAt(x, y, s, '<g class="tk30"><g class="' + (c || "") + '">' + ani38(w, o) + "</g></g>") + "</g>"; }
  /* ---------- 0. the sneeze ---------- */
  function nig38(o) { return lib38(o) + tab38(300, 282, 230); }
  var FW38 = [["sun", 70, 60], ["fish", 180, 40], ["ball", 430, 44], ["moon", 540, 80], ["duck", 60, 160], ["bus", 176, 130], ["hat", 440, 130], ["frog", 540, 176], ["egg", 80, 252], ["zoo", 516, 262]];
  function boom38() { tw33(900, function (u) { setG("grp", FW38.map(function (f, i) { return '<g transform="translate(' + (300 + (f[1] - 300) * es33(u)) + " " + (190 + (f[2] - 190) * es33(u) - 60 * 4 * u * (1 - u)) + ") rotate(" + (i % 2 ? 1 : -1) * 360 * (1 - u) + ')">' + wrd38(f[0], { fs: 30 }).h + "</g>"; }).join("")); }, function () { setG("grp", FW38.map(function (f, i) { return gAt(f[1], f[2], 1, '<g class="fly38" style="animation-delay:-' + i * 0.6 + 's">' + wrd38(f[0], { fs: 30 }).h + "</g>"); }).join("")); }); }
  // the page with the empty place: pig, ?, puppy. o.mid: what stands there
  function row38(o) {
    o = o || {}; var y = o.y || 206; return R30(26, y - 160, 548, 176, 12, "#FFFDF3", "#8A6A3A", 6) + '<path d="M209 ' + (y - 150) + " V" + (y + 8) + " M391 " + (y - 150) + " V" + (y + 8) + '"' + s19("#D9C79A", 4) + "/>" + gAt(118, y - 46, 1.15, ani38("pig")) + gAt(118, y - 14, 1, wrd38("pig", { fs: 30, bg: false, on: o.on }).h) +
      gAt(482, y - 42, 0.98, ani38("puppy")) + gAt(482, y - 14, 1, wrd38("puppy", { fs: 30, bg: false, on: o.on }).h) + (o.mid === undefined ? tt9("?", 300, y - 40, 100, "#7A3FD0", 800) : o.mid) + gAt(26, y - 160, 1, ltr38("P", { s: 46, on: 1 }));
  }
  var ID38 = null;
  function idea38(i, on) { return R30(-84, -96, 168, 188, 13, on ? "#FFE98A" : "#FFF7DF", on ? "#E08A00" : "#5B6B86", 5) + (i < 2 ? gAt(0, 48, 1.12, ani38(["parrot", "penguin"][i])) : tt9("?", 0, 26, 110, "#7A3FD0", 800)) + tt9(["parrot", "penguin", "somebody else"][i], 0, 77, 23, K19, 800); }
  function BACK38() {
    function sc() { var g = ID38; brd38({ st: ["x", "x"], ui: g === null ? "" : '<g class="pop28">' + gAt(300, 170, 1.05, idea38(g, 1)) + "</g>" }); H9(XL13["j" + (g === null ? 3 : g)][0], 700); }
    var s = XL13.j3.concat([sc]); s.pick = function () { return XL13["j" + (ID38 === null ? 3 : ID38)].concat([sc]); }; return s;
  }
  /* ---------- 1. the alphabet train ---------- */
  function stn38() { return R30(0, 0, 600, 330, 0, "#BDE6FF") + cloud31(90, 50, 1.1, "#fff", "#8FB9DD") + cloud31(470, 40, 0.9, "#fff", "#8FB9DD") + '<path d="M0 150 Q90 96 200 140 T420 128 T600 144 V230 H0Z" fill="#8FD07A"' + s19("#3E7A34", 5) + '/><rect y="214" width="600" height="46" fill="#8A7A66"/><path d="M0 232 H600 M0 214 H600"' + s19("#4A3D30", 5) + '/><rect y="258" width="600" height="72" fill="#D9B98A"/><path d="M0 258 H600"' + s19("#7A5420", 6) + "/>"; }
  function trn38(x, a, n, W, s, y) { s = s || 1; var h = a === "A" ? gAt(x, y, s, loc38()) : "", i, c; for (i = 0; i < n; i++) { c = String.fromCharCode(a.charCodeAt(0) + i); h += gAt(x + (80 + i * 104) * s, y, s, wag38(c, W && W[c])); } return h; }
  function T5(W) { return trn38(76, "A", 5, W, 0.95, 232); }
  function wx38(i) { return 76 + (80 + i * 104) * 0.95; }
  function sta38(o) { sc33({ w: stn38() + (o.sky || ""), grp: '<g id="tr">' + T5(o.W) + "</g>", cast: bol37(54, 326, 0.62), act: o.act, ui: o.ui, its: o.its }); }
  var WG38 = {};
  function WAG38(key, w, ans, en, zh, ok, okzh, no) {
    return PIC29(key, 5, ans, function (i) { return '<rect x="' + (wx38(i) - 46) + '" y="178" width="92" height="62" fill="#fff" fill-opacity="0"/>'; }, function () { sta38({ W: WG38, act: '<g id="who">' + gAt(330, 326, 0.9, pic38(w)) + "</g>", ui: gAt(330, 60, 1, wrd38(w, { fs: 44 }).h) }); }, en, zh, ok, okzh, [0, 1, 2, 3, 4].map(function (i) { return i === ans ? null : no; }), { hint: "Tap a wagon <small>点一节车厢</small>", bad: function () { SFX.boing(); cls("who", "shk21"); later(function () { cls("who", "shk21", false); }, 420); return 450; },
      good: function () { setG("its", ""); var x1 = wx38(ans), h = pic38(w); tw33(700, function (u) { setG("who", gAt(330 + (x1 - 330) * u, 326 - 134 * u - 70 * 4 * u * (1 - u), 0.9 - 0.31 * u, h)); }, function () { WG38[w[0].toUpperCase()] = h; setG("who", ""); setG("tr", T5(WG38)); SFX.pop(); }); return 900; }, onOk: function () { setG("ui", gAt(330, 60, 1, wrd38(w, { fs: 44, on: 1 }).h)); SFX.trn38(4); H9(key + "ok", 900); } });
  }
  /* ---------- 2. the cinema door ---------- */
  function cin38(o) {
    o = o || {}; sc33({ w: R30(0, 0, 600, 330, 0, "#6B1F3A") + '<rect y="268" width="600" height="62" fill="#3A1022"/><path d="M0 268 H600"' + s19("#2A0A18", 6) + "/>" + R30(330, 66, 236, 204, 8, "#2A0A18", "#FFD84D", 8) + '<path d="M448 70 V266"' + s19("#FFD84D", 5) + "/>" + R30(348, 14, 200, 44, 10, "#FFE27A", "#8A5A08", 5) + tt9("Row B", 448, 46, 32, "#7A1D3A", 800) + [40, 96, 152, 208, 264].map(function (x, i) { return '<circle cx="' + x + '" cy="20" r="8" fill="' + (i % 2 ? "#FFD84D" : "#fff") + '"/>'; }).join(""), act: (o.seat || "") + (o.act || ""), cast: own38(296, 312, 0.72) + (o.cast || ""), grp: o.grp, ui: o.ui, its: o.its });
  }
  function seat38(x, n, h) { return R30(x - 46, 150, 92, 78, 14, "#E5533D", "#5B1420", 5) + (h ? gAt(x, 246, 0.86, h) : "") + R30(x - 52, 224, 104, 34, 10, "#C23A2A", "#5B1420", 5) + '<circle cx="' + x + '" cy="241" r="14" fill="#fff"' + s19("#5B1420", 4) + "/>" + tt9(n, x, 249, 22, K19, 800); }
  function sts38(a, b) { return seat38(390, 1, a) + seat38(506, 2, b); }
  /* ---------- 3. the race ---------- */
  function trk38() { return R30(0, 0, 600, 330, 0, "#BDE6FF") + '<rect y="46" width="600" height="72" fill="#5B6B86"/>' + [0, 1, 2].map(function (r) { var h = "", i; for (i = 0; i < 24; i++) h += '<circle cx="' + (14 + i * 25 + (r % 2) * 12) + '" cy="' + (62 + r * 20) + '" r="8.500" fill="' + ["#F6C9A0", "#FFD84D", "#E5533D", "#8FD0F5", "#fff"][(i * 3 + r) % 5] + '"/>'; return h; }).join("") + R30(-6, 112, 612, 16, 2, "#fff", "#33425E", 4) + '<rect y="128" width="600" height="202" fill="#D9743F"/><path d="M0 190 H600 M0 252 H600"' + s19("#fff", 5) + "/>"; }
  function run38(w, x, y, on, still) { return gAt(x, y, 0.72, '<g class="' + (still ? "" : "brt38") + '"><path d="M-14 -18 L' + (still ? "-14 0" : "-26 -4 L-32 -8") + " M14 -18 L" + (still ? "14 0" : "26 -6 L32 0") + '" fill="none"' + s19(K19, 7) + "/>" + gAt(0, -40, 1, wrd38(w, { fs: 36, on: on }).h) + eye36(-10, -74, 7, 2) + eye36(10, -74, 7, 2) + "</g>"); }
  function pod38() { return R30(160, 216, 90, 60, 3, "#E6ECF6", "#33425E", 5) + R30(250, 190, 100, 86, 3, "#FFE27A", "#33425E", 5) + R30(350, 234, 90, 42, 3, "#F2B27A", "#33425E", 5) + tt9("2", 205, 258, 34, K19, 800) + tt9("1", 300, 242, 40, K19, 800) + tt9("3", 395, 266, 30, K19, 800); }
  var PX38 = [[300, 160], [205, 186], [395, 204]];
  function RACE38(key, W, ord, en, zh, ok, okzh, no, nozh) { // W: the words on the ground, ord: which one is first, second, third
    function put(n) { setG("grp", pod38() + ord.slice(0, n).map(function (k, i) { return gAt(PX38[i][0], PX38[i][1], 1, wrd38(W[k], { fs: 32, on: 2 }).h); }).join("")); }
    return [key, en, zh, function () { sc33({ w: trk38(), cast: mos37(64, 312, 0.95) }); put(0); }, { act9: "order", B: W.map(function (w, i) { return { h: wrd38(w, { fs: 36 }).h, x: 200 + i * 130, y: 302 }; }), ord: ord, to: [300, 190, 190, 80], hint: "Tap the words in order: 1, 2, 3 <small>按 1、2、3 的顺序点单词</small>", no: ["x" + key, no, nozh], put: put, ok: [key + "ok", ok, okzh], onOk: function () { SFX.cheer(); SFX.spt38(); H9(key + "ok", 900); } }];
  }
  /* ---------- 4. the letter ---------- */
  function dsk38(o) { o = o || {}; sc33({ w: R30(0, 0, 600, 330, 0, "#F6D9C0") + R30(28, 26, 104, 92, 6, "#1C2A5C", "#7A4A1E", 7) + '<path d="M86 48 a18 18 0 1 0 16 26 a14 14 0 0 1 -16 -26Z" fill="#FFF3B0"/><path d="M80 28 V116"' + s19("#7A4A1E", 5) + '/><rect y="284" width="600" height="46" fill="#B9763A"/><path d="M0 284 H600"' + s19("#5A3410", 6) + "/>", cast: kim33(74, 322, 1.2, o.a || "", o.f || ""), grp: R30(166, 18, 416, 172, 6, "#FFFDF3", "#8A6A3A", 5) + '<path d="M184 70 H564 M184 116 H564 M184 162 H564"' + s19("#BFD6EE", 3) + "/>" + tt9("Dear Owl,", 262, 62, 30, K19, 700) + tt9("you are my best", 300, 108, 30, K19, 700) + gAt(244, 150, 1, wrd38("friend", { fs: 34, hole: [2, 4], fill: o.fill, bg: false }).h) + (o.fill ? tt9(".", 304, 162, 34, K19, 800) : ""), ui: o.ui, act: o.act }); }
  function chc38(i) { return R30(-92, -52, 184, 104, 13, "#fff", "#5B6B86", 5) + (i ? gAt(-48, 42, 0.42, dic38({})) + tt9("Look", 38, -6, 28, K19, 800) + tt9("it up!", 38, 26, 28, K19, 800) : gAt(-52, 44, 0.72, person17("Kim", { face: "o" })) + tt9("Guess!", 28, 10, 30, K19, 800)); }
  /* ---------- 5. under the magnifying glass ---------- */
  function mgn38(o) { sc33({ w: lib38({ day: 1 }), cast: dcx38(74, 324, 0.8, { face: o.f || "" }), grp: '<g id="ent">' + pge38(o.w || "friend", o.n, o.on) + "</g>", act: o.act, ui: o.ui, its: o.its }); }
  var MN38 = { friend: ["a person you like"], school: ["a place where children learn"] };
  function pge38(w, n, on) { return R30(186, 14, 250, 226, 8, "#FFFDF3", "#8A6A3A", 6) + gAt(192, 30, 1, ltr38(w[0].toUpperCase(), { s: 44, on: 1 })) + (on ? R30(206, [40, 92, 192][on - 1], 210, [48, 98, 38][on - 1], 9, "#FFF3B0", "#E08A00", 4) : "") + (n > 0 ? tt9(w, 311, 78, 40, K19, 800) : "") + (n > 1 ? gAt(311, 184, w === "school" ? 0.86 : 0.92, pic38(w)) : "") + (n > 2 ? tt9(MN38[w][0], 311, 218, 15.5, K19, 700) : ""); }
  function pcs38(L, y) { var n = L.length; return function (i) { return gAt(330 + (i - (n - 1) / 2) * 116, y || 292, 1, R30(-48, -32, 96, 62, 13, "#fff", "#5B6B86", 5) + tt9(L[i], 0, 14, 42, K19, 800)); }; }
  /* ---------- 6. the detective wall ---------- */
  function brd38(o) {
    var st = o.st || ["", ""]; sc33({ w: R30(0, 0, 600, 330, 0, "#5B3B26") + R30(10, 8, 580, 314, 8, "#D9A86A", "#7A4A1E", 9) + gAt(150, 14, 0.74, row38({ mid: o.mid, on: o.on, y: 180 })) + [0, 1].map(function (i) { var w = ["parrot", "penguin"][i], x = 226 + i * 142; return gAt(x, 246, 1, R30(-62, -72, 124, 140, 6, "#FFFDF3", "#5A3410", 4) + gAt(0, 34, 0.8, ani38(w)) + gAt(0, 52, 1, wrd38(w, { fs: 21, bg: false, on: st[i] ? 2 : 0 }).h) + '<circle cy="-72" r="7" fill="#E5533D"' + s19("#7A1D10", 3) + "/>" + (st[i] === "x" ? '<path d="M-52 -58 L52 40 M52 -58 L-52 40"' + s19("#C2284B", 11) + "/>" : st[i] === "1" ? gAt(56, -66, 1, star31(0, 0, 25, "#FFD84D", "#9C5E00") + tt9("1", 0, 10, 26, K19, 800)) : "")); }).join(""), cast: kim33(82, 322, 1.25, o.ka, o.kf), grp: o.grp, ui: o.ui, act: o.act });
  }
  function mid38(w) { return gAt(300, 146, 0.84, ani38(w)) + gAt(300, 166, 1, wrd38(w, { fs: 26, bg: false, on: 2 }).h); }
  function yn38(i) { return gAt([504, 504][i], [218, 286][i], 1, R30(-50, -28, 100, 54, 13, "#fff", "#5B6B86", 5) + tt9(["yes", "no"][i], 0, 12, 36, K19, 800)); }
  /* ---------- 7. the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38" id="poster"></div>'); post37(); }
  function post37() {
    function im(h) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(h) + "</svg>"; }
    function row(n, c, t, zh, h, mean, ex) { return '<div class="prow" id="pr_' + n + '" style="border-color:' + c[0] + ';background:#fff"><div class="pn" style="color:' + c[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + "</small></div>" + h + '<div class="pt"><span class="mn">' + mean + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function w(t, id, on) { return '<b class="px35" id="' + id + '">' + (on === undefined ? t : t.slice(0, on) + '<i class="s38">' + t[on] + "</i>" + t.slice(on + 1)) + "</b> "; }
    var ic = '<svg viewBox="-110 -200 220 210">' + dic38({ face: "happy" }) + "</svg>";
    $("poster").innerHTML = '<div class="zhead">' + ic + "THE DICTIONARY" + ic + "</div>" +
      row(1, ["#8C5BD9", "#4E2A94"], "dictionary", "字典", im(gAt(80, 146, 0.7, dic38({})) + gAt(214, 146, 1.2, pic38("friend"))), "how to write a word, and what it means", w("friend", "e1a")) +
      row(2, K38.a, "alphabetical order", "字母顺序", im(gAt(-24, 116, 0.98, ["A", "B", "C"].map(function (c, i) { return gAt(80 + i * 104, 0, 1, wag38(c, pic38(["apple", "bear", "cat"][i]))); }).join(""))), "look at the first letter", w("apple", "e2a", 0) + w("bear", "e2b", 0) + w("cat", "e2c", 0)) +
      row(3, K38.b, "same first letter", "首字母相同", im(gAt(80, 120, 0.94, ani38("bat")) + gAt(222, 120, 0.94, ani38("bug")) + tt9("1", 80, 146, 26, K19, 800) + tt9("2", 222, 146, 26, K19, 800)), "look at the second letter", w("bat", "e3a", 1) + w("bug", "e3b", 1)) +
      row(4, ["#36A877", "#0E5A2E"], "not sure?", "不确定怎么写", im(gAt(20, 146, 1.1, person17("Kim", {})) + gAt(192, 142, 0.64, open38(ent38("school", [], { n: 1 }), gAt(0, 40, 1, pic38("school"))))), "look it up, then write it right", w("school", "e4a")); SFX.ding();
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(nig38() + gAt(300, 276, 1.1, dic38({ face: "ach", arm: "up" })) + [["sun", 66, 70], ["frog", 168, 40], ["bat", 456, 48], ["bus", 540, 110], ["duck", 70, 190], ["moon", 520, 220]].map(function (f, i) { return '<g transform="translate(' + f[1] + " " + f[2] + ") rotate(" + [-14, 9, 12, -10, 8, -9][i] + ')">' + wrd38(f[0], { fs: 36 }).h + "</g>"; }).join("")) + "</svg>"; }
  function act9Task(q, cb) { var a = q.act9; return a === "order" ? ordTask(q, cb) : a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
