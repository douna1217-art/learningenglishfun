  // the beep of the shared sounds (if/walkie.js): f, start, length, kind, loudness
  function bz(f, at, len, type, vol) { var c = ac(), o, g, t; if (!c) return; t = c.currentTime + (at || 0); o = c.createOscillator(); g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.008, vol || 0.1, len || 0.1); o.start(t); o.stop(t + (len || 0.1) + 0.05); }
  SFX.fall47 = function () { for (var i = 0; i < 9; i++) beepX(900 - i * 85, i * 0.07, 0.08, "triangle"); };
  if (!SFX.poof) SFX.poof = function () { SFX.whoosh(); SFX.pop(); };
  SFX.sqz33 = SFX.sqz33 || function () { [262, 330, 392, 523].forEach(function (f, i) { bz(f, i * 0.09, 0.3, "triangle", 0.12); }); };
  SFX.wof45 = SFX.wof45 || function () { bz(420, 0, 0.07, "sawtooth", 0.12); bz(260, 0.07, 0.12, "sawtooth", 0.12); };
  SFX.hrn55 = function () { [0, 0.24].forEach(function (d) { bz(392, d, 0.16, "sawtooth", 0.12); bz(494, d, 0.16, "sawtooth", 0.1); }); };
  SFX.rub55 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 1900 + Math.random() * 900, 0.09, 0.22); };
  SFX.hwl55 = function () { [0, 0.5].forEach(function (d) { for (var i = 0; i < 8; i++) bz(420 + 190 * Math.sin(i / 7 * 3.14), d + i * 0.055, 0.08, "triangle", 0.16); }); };
  SFX.gig55 = function () { for (var i = 0; i < 7; i++) bz(780 + (i % 2 ? 190 : 0) + i * 14, i * 0.085, 0.06, "triangle", 0.16); };
  SFX.boi55 = function () { for (var i = 0; i < 9; i++) bz(200 + 170 * Math.abs(Math.sin(i * 1.3)) * (1 - i / 10), i * 0.07, 0.08, "triangle", 0.24); };
  SFX.clo55 = function () { bz(700, 0, 0.06, "square", 0.12); bz(350, 0.05, 0.14, "triangle", 0.3); };
  function both47(f) { var n = 0; return function () { if (++n === 2) f(); }; }
  function mix47(a, b, u) { return a + (b - a) * u; }
  function rcq55(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.ro.slice()), it.ra, it.vt); }
  // f(ms, handle) again and again until h.on = 0; stands still while the game is paused
  function lop55(f) { var my = run, l = 0, g = 0, h = { on: 1 }; function s(t) { if (my !== run || !h.on) return; if (!paused && l) g += Math.min(80, t - l) * (FAST ? 5 : 1); l = t; if (!paused) f(g, h); if (h.on) window.requestAnimationFrame(s); } window.requestAnimationFrame(s); return h; }
  function flp55(id, x, y, s, f, r) { var e = $(id); if (e) e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + (f ? -s : s) + " " + s + ")" + (r ? " rotate(" + r.toFixed(1) + ")" : "")); }
  SFX.pip57 = function () { for (var i = 0; i < 6; i++) bz(900 + Math.random() * 700, i * 0.07 + Math.random() * 0.04, 0.04, "square", 0.07); };
  SFX.bel57 = function (v) { [1318, 2637, 3310].forEach(function (f, i) { bz(f, 0, 0.7 - i * 0.18, "sine", (v || 0.3) / (i + 1)); }); };
  SFX.bom57 = function () { bz(80, 0, 0.35, "sine", 0.8); bz(130, 0, 0.12, "triangle", 0.4); };
  SFX.pff57 = function () { for (var i = 0; i < 16; i++) bz(300 + 160 * Math.sin(i * 1.7) - i * 9, i * 0.08, 0.09, "sawtooth", 0.09); };
  SFX.ice57 = function () { bz(1900, 0, 0.05, "square", 0.12); bz(900, 0.03, 0.12, "triangle", 0.4); };
  SFX.sld57 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 1500, 0.9, 0.2); };
  SFX.not58 = function (n, at) { bz(n, at || 0, 0.5, "triangle", 0.4); bz(n * 2, at || 0, 0.3, "sine", 0.14); };
  SFX.mun58 = function () { for (var i = 0; i < 5; i++) bz(180 + (i % 2) * 60, i * 0.19, 0.07, "square", 0.16); };
  var NT58 = { that: [392], these: [523, 659, 784], "this": [880], those: [784, 659, 523] };
  // the photos of the child, the mistakes too: they come back at the party
  function pho58s() { var p = get58("p"); return p && p.length ? p : []; }
  // the scene before a game: the voice tells, the picture shows it at the same moment; a tap on the picture skips it. Q: [ms, what happens]
  function opn58(key, i, Q, cb) {
    var my = run, st = 0, go = function () { if (st || my !== run) return; st = 1; window.__o = 0; hush(); run++; cb(); }; title(GAMES[i], ""); window.__o = key;
    pn31("<b>Look and listen!</b>", "先看一看，听一听！点一下图，马上开始玩！"); $("sv").addEventListener("click", function () { if (!locked()) go(); }); Q.forEach(function (q) { later(function () { if (!st) q[1](); }, T(q[0])); }); say(key, function () { later(go, T(400)); });
  }
  function hnp58() { return '<path d="M-7 26 V4 Q-7 -4 0 -4 Q7 -4 7 4 V22 L26 27 Q36 30 34 42 L30 64 H-2 Q-14 50 -20 38 Q-18 28 -7 36Z" fill="#F6C9A0"' + s19("#1E2A4A", 4.4) + '/><path d="M-4 64 H32 V76 H-4Z" fill="#3F82F0"' + s19("#1E2A4A", 4.4) + "/>"; }
  function hnd58(x, y, to) { in28("hd", '<g id="hn">' + hnp58() + "</g>"); run37(T(500), function (u) { pos40("hn", mix47(x + 50, x, es39(u)), mix47(y + 60, y, es39(u)), 1); }, function () { SFX.pop39(); run37(T(560), function (u) { pos40("hn", x, y, 1 - 0.22 * Math.sin(Math.min(1, u * 2) * 3.14)); }, function () { in28("hd", ""); to(); }); }); }
  function lay58(ids) { return ids.map(function (k) { return '<g id="' + k + '"' + (/^(cd|pl|sp)$/.test(k) ? "" : ' pointer-events="none"') + "></g>"; }).join(""); }

  /* ================= game 1: Bolt's Long Arm. The captain calls for a thing, the long arm brings it, and it is used at once ================= */
  var CX58 = 150, GY58 = 304, BX58 = 392, CD58 = { umbrella: 1, cake: 1, boot: 1, bucket: 1 };
  // near things that nobody wants: a torn umbrella on the sand, boots with a crab at home
  function trn58() { return '<path d="M0 -92 V-8 Q0 4 -10 4 Q-19 4 -19 -6" fill="none"' + s19("#5B3A1E", 7) + '/><path fill-rule="evenodd" d="M-64 -50 Q-54 -98 0 -101 Q54 -98 64 -50 L52 -58 L43 -40 L33 -57 L21 -50 Q10 -58 0 -50 Q-10 -58 -21 -50 L-31 -56 L-38 -36 L-47 -57Z M-38 -76 L-27 -88 L-16 -76 L-20 -62 L-34 -60Z M14 -82 L28 -86 L38 -70 L26 -60 L15 -66Z" fill="#E5483D"' + s19("#5A1230", 5) + '/><path d="M0 -101 V-110 M64 -50 L74 -34"' + s19("#5A1230", 5) + "/>"; }
  function crb58() { return gAt(-24, -43, 0.5, crab21({ arm: "up" })) + pic58("boot", 2); }
  function pc58(c) { return !c.far && c.w === "umbrella" ? '<g transform="rotate(-10) scale(0.84)">' + trn58() + "</g>" : !c.far && c.w === "boot" ? crb58() : pic58(c.w, c.n); }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g58(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, C, miss = false, sh, BO;
    world('<g id="bg" pointer-events="none">' + shr58({}) + "</g>" + lay58(["bt", "pu", "cp", "by", "bo", "cd", "wa", "ar", "rn", "um", "se", "fx", "hd"]));
    function cap(o) { in28("cp", gAt(CX58, GY58, 1, '<g class="' + ((o && o.c) || "") + '">' + cap58(Object.assign({ L: S.L, R: S.R }, o || {})) + ((o && o.x) || "") + "</g>")); }
    function baby(o, c) { in28("by", gAt(BO ? 352 : 322, 308, 0.66, '<g class="' + (c || "") + '">' + bab57(o || {}) + "</g>")); }
    function boat(o) { o = o || {}; in28("bt", gAt(486, 282 + (o.dy || 0), 0.6, bot58(BO ? gAt(-6, 26, 1.02, blt58(0, 0, 1)) : "", { w: o.w, j: o.j }))); in28("bo", BO ? "" : blt58(BX58, 316, 0.7)); }
    function show(w) { return C.filter(function (c) { return !w || c === w; }); }
    function draw(wv) { in28("cd", C.map(function (c, i) { return '<g id="cd' + i + '" class="tapc" transform="translate(' + c.x + " " + c.y + ')"><g class="' + (wv ? "wvp57" : "") + '"><g id="ci' + i + '"><g transform="scale(' + c.s + ')">' + pc58(c) + "</g></g></g>" + hitAt(0, c.far ? -28 : -44, c.far ? 98 : 124, c.far ? 100 : 124) + "</g>"; }).join("")); C.forEach(function (c, i) { ends37("cd", i, pick); }); }
    function item() {
      it = R1[r]; BO = it.id === "bkt"; miss = false; S.over = false; sh = BO ? [452, 232] : [BX58 - 26, 270]; in28("bg", it.id === "umb" ? gry58() : shr58({})); title(GAMES[0], (r + 1) + " / " + R1.length); note(""); var f = shuffle([440, 545]), n = shuffle([246, 56]); if (it.id === "bkt") n = [246, 56]; else if (it.id === "umb") n = [58]; else n = it.id === "cake" ? [56] : [236];
      C = it.C.map(function (q, i) { var x = q[2] ? f.shift() : n.shift(); return { w: q[0], n: q[1], far: q[2], x: q[2] ? x : x, y: q[2] ? 148 : GY58, s: q[2] ? 0.42 : 1, ok: i === 0 }; }); if (it.id !== "boots" && it.id !== "umb") C.forEach(function (c) { if (c.far) c.x = 492; });
      S.L = S.R = null; C.forEach(function (c) { if (c.far || c.w === "umbrella" || c.w === "boot") return; var d = c.x - CX58, h = { cake: [d + (d > 0 ? -34 : 34), -44], bucket: [d + (d > 0 ? -28 : 28), (c.n === 1 ? -52 : -52)] }[c.w]; if (c.w === "bucket" && c.n === 1) h[0] = d + (d > 0 ? -8 : 8); if (d > 0) S.R = h; else S.L = h; });
      ["rn", "um", "wa", "ar", "fx", "se"].forEach(function (k) { in28(k, ""); }); in28("pu", it.id === "boots" ? pud58(CX58, 306, 58) : ""); in28("cd", ""); base(); draw(); sit(); say("s1_" + it.id, ask);
    }
    function base(o) { cap(Object.assign(it.id === "boots" ? { face: "o" } : {}, o || {})); baby(it.id === "cake" ? { face: "o" } : {}); boat(BO ? { w: 26, j: 58, dy: 10 } : {}); }
    function sit() { S.busy = false; if (it.id === "umb") { SFX.wat48 ? SFX.wat48() : SFX.splash(); in28("rn", rai58()); base({ wet: 1, face: "o" }); } if (it.id === "cake") { SFX.pep57(); baby({ face: "o", arm: "up" }, "hop57"); } if (it.id === "boots") SFX.spl34(); if (BO) SFX.spl34(); }
    function ask() { S.busy = false; sent(0); say("q1_" + it.id); }
    function sent(on) { in28("se", sc58(it.t, 300, 36, 36, { max: 560, plain: !on, pop: on })); }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var c = C[i], ok = c.ok; sent(ok); SFX.click(); draw(); if (ok) { S.over = true; mark(!miss, rcq55(it, "ar-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      var ty = c.y - TP58[c.w] * c.s, a = sh; SFX.arm58(); if (c.far) later(SFX.arm58, T(260));
      run37(T(c.far ? 750 : 480), function (u) { var e = es39(u); in28("ar", arm58(a[0], a[1], +mix47(a[0], c.x, e).toFixed(1), +mix47(a[1], ty, e).toFixed(1))); }, function () {
        SFX.clo55(); in28("ci" + i, ""); if (!c.far) { if (c.x > CX58) S.R = null; else S.L = null; base(it.id === "umb" ? { wet: 1, face: "o" } : {}); } if (ok) say("a1_" + it.id);
        var d = { umb: [CX58 + 46, 210], cake: [it && 268, 244], boots: [CX58 + 54, 250], bkt: [420, 214] }[it.id]; if (it.id === "cake") d = [272, 246];
        run37(T(c.far ? 950 : 650), function (u) { var e = es39(u), k = mix47(c.s, it.id === "cake" ? 0.8 : 1, e), x = +mix47(c.x, d[0], e).toFixed(1), y = +(mix47(ty, d[1], e) - (c.far ? 0 : 50) * Math.sin(u * 3.14)).toFixed(1); in28("ar", arm58(a[0], a[1], x, y, { h: '<g transform="translate(0 ' + TP58[c.w] * k + ") scale(" + k + ')">' + pc58(c) + "</g>" })); }, function () { in28("ar", ""); SFX.pop39(); USE[it.id](ok, c, ok ? next : function () { say(wrong33("e1_" + it.id), back); }); });
      });
    }
    function back() { SFX.whoosh(); ["um", "wa", "fx", "ar"].forEach(function (k) { in28(k, ""); }); S.L = S.R = null; C.forEach(function (c) { if (c.far || c.w === "umbrella" || c.w === "boot") return; var d = c.x - CX58, h = { cake: [d + (d > 0 ? -34 : 34), -44], bucket: [d + (d > 0 ? -28 : 28), -52] }[c.w]; if (c.w === "bucket" && c.n === 1) h[0] = d + (d > 0 ? -8 : 8); if (d > 0) S.R = h; else S.L = h; }); base(it.id === "umb" ? { wet: 1, face: "o" } : {}); draw(1); if (it.id === "umb") in28("rn", rai58()); ask(); }
    function next() { r++; if (r >= R1.length) return last(); item(); }
    // what the thing does: the right one helps, the wrong one has a surprise
    var USE = {
      umb: function (ok, c, cb) {
        if (ok) { SFX.whoosh(); S.L = null; S.R = [48, -76]; C.forEach(function (q) { q.gone = 1; }); in28("cd", ""); run37(T(420), function (u) { in28("um", gAt(198, 300, 1, '<g transform="scale(' + (0.15 + 0.85 * es39(u)).toFixed(2) + ' 1)">' + umB58() + "</g>")); }, function () { SFX.chime(); in28("rn", '<clipPath id="rnc"><path d="M0 0 H12 V330 H0Z M388 0 H600 V330 H388Z M12 0 H388 V120 H12Z"/></clipPath><g clip-path="url(#rnc)">' + rai58() + "</g>"); cap({ face: "" }); in28("bo", blt58(346, 316, 0.7)); in28("by", gAt(270, 308, 0.66, '<g class="hop57">' + bab57({ face: "laugh", arm: "up" }) + "</g>")); confetti(14); later(cb, T(1900)); }); return; }
        if (c.far) { S.R = [40, -96]; S.L = [-40, -96]; SFX.whoosh(); var two = gAt(-52, -96, 0.4, umB58()) + gAt(52, -96, 0.4, umB58()); return run37(T(1700), function (u) { var h = Math.sin(u * 3.14); in28("cp", gAt(CX58, GY58 - 62 * h, 1, '<g transform="rotate(' + (9 * Math.sin(u * 12.56)).toFixed(1) + ')">' + cap58({ L: S.L, R: S.R, wet: 1, face: "o", lf: "o" }) + two + "</g>")); }, function () { S.L = S.R = null; SFX.spl34(); in28("fx", pud58(CX58 + 20, 308, 66)); cap({ wet: 1, face: "o", lf: "sad", c: "gig57" }); later(cb, T(700)); }); }
        S.R = [46, -90]; S.L = null; cap({ wet: 1, face: "o" }); in28("um", gAt(CX58 + 46, GY58 - 90, 1.1, trn58())); SFX.boing(); later(function () { SFX.spl34(); in28("um", gAt(CX58 + 46, GY58 - 90, 1.1, trn58() + '<path class="drp58" d="M-26 -72 V-26 M-20 -64 V-18 M26 -72 V-30 M32 -66 V-20" fill="none"' + s19("#59B7F0", 6) + "/>")); cap({ wet: 1, face: "o", lf: "sad", c: "gig57" }); in28("fx", pud58(CX58 + 20, 308, 66)); later(cb, T(1100)); }, T(600));
      },
      cake: function (ok, c, cb) {
        var b = 0; baby({ face: "o", arm: "up" }); if (ok) { in28("wa", gAt(272, 306, 0.8, cab58(0))); (function bite() { if (b === 3) { baby({ face: "laugh", arm: "up" }, "jig57"); SFX.gig55(); confetti(14); return later(cb, T(1100)); } b++; (SFX.eat50 || SFX.mun58)(); baby({ face: b % 2 ? "" : "o" }, "hop57"); in28("wa", gAt(272, 306, 0.8, cab58(b))); later(bite, T(480)); })(); return; }
        in28("wa", gAt(272, 306, 0.8, cab58(0))); later(function () { (SFX.eat50 || SFX.mun58)(); in28("wa", gAt(272, 306, 0.8, cab58(1))); later(function () { SFX.pff57(); in28("wa", gAt(268, 308, 1, snd58())); baby({ face: "o" }, "gig57"); in28("fx", [[-20, -8], [-30, 6], [-14, 12], [-38, -4], [-26, 20]].map(function (p) { return '<circle cx="' + (300 + p[0] * 0.8) + '" cy="' + (252 + p[1]) + '" r="4" fill="#E3BE6B"' + s19("#9A6A1E", 2) + "/>"; }).join("")); later(cb, T(1000)); }, T(600)); }, T(350));
      },
      boots: function (ok, c, cb) {
        var on = function (n) { return n === 1 ? gAt(9, 3, 0.62, boot23()) : gAt(-13, 3, 0.62, boot23()) + gAt(9, 3, 0.62, boot23()); };
        if (ok) { S.R = null; S.L = null; var i; cap({ arm: "up", x: on(2), c: "jig57" }); SFX.tune ? SFX.tune() : SFX.chime(); for (i = 0; i < 4; i++) later(function () { SFX.spl34(); in28("fx", ""); fx(gAt(CX58, 312, 0.42, splash17(-70, 0) + splash17(70, 0))); }, T(200 + i * 420)); confetti(14); in28("fx", nte58(76, 170, "#FF7AB0") + nte58(222, 160, "#FFD23F")); return later(cb, T(2100)); }
        if (c.n === 1) { cap({ L: [-54, -96], R: null, x: on(1), face: "o", lf: "o" }); SFX.boi55(); return run37(T(1500), function (u) { var h = Math.abs(Math.sin(u * 12.56)); in28("cp", gAt(CX58, GY58 - 30 * h, 1, '<g transform="rotate(' + (10 * Math.sin(u * 12.56)).toFixed(1) + ')">' + cap58({ L: [-54, -100], R: [54, -100], face: "o", lf: "o" }) + on(1) + "</g>")); }, function () { SFX.spl34(); in28("cp", gAt(CX58, GY58, 1, cap58({ arm: "up", face: "o", lf: "laugh", wet: 1 }) + on(1))); in28("fx", pud58(CX58, 312, 80)); later(cb, T(500)); }); }
        S.R = null; cap({ x: on(2) + gAt(34, -8, 0.62, crab21({ arm: "up" })), face: "o" }); later(function () { SFX.clo55(); SFX.gig55(); in28("cp", gAt(CX58, GY58, 1, '<g class="gig57">' + cap58({ arm: "up", face: "o", lf: "o" }) + on(2) + "</g>" + gAt(34, -8, 0.62, '<g class="rck57">' + crab21({ arm: "up" }) + "</g>"))); later(cb, T(1200)); }, T(600));
      },
      bkt: function (ok, c, cb) {
        var bl = function (w, j, dy, h) { in28("bt", gAt(486, 282 + dy, 0.6, bot58(gAt(-6, 26, 1.02, blt58(0, 0, 1)) + h, { w: w, j: j }))); }, bk = function (k) { return function (x, y, a) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')">' + k + "</g>"; }; }, B = bk(th58("bucket", 0.72)), X = bk(bbk58()), HB = '<path d="M-40 -34 L-62 -52 M30 -38 L56 -52"' + s19("#4AA9A7", 13) + "/>";
        function pour(x, y) { fx('<path class="por58" d="M' + x + " " + y + ' q-22 6 -26 54 M' + (x + 8) + " " + y + ' q-18 10 -18 50" fill="none"' + s19("#59B7F0", 8) + "/>"); }
        if (ok) { SFX.chime(); var n = 0; (function dip() { if (n === 4) { bl(0, 0, 0, HB + B(-62, 10, 0) + B(58, 10, 0)); SFX.fanfare(); confetti(18); return later(cb, T(900)); } n++; SFX.spl34(); pour(n % 2 ? 416 : 566, 246); bl(26 - n * 6, n < 3 ? 58 - n * 16 : 0, 10 - n * 2.5, HB + (n % 2 ? B(-74, -40, -50) + B(56, 12, 0) : B(-62, 12, 0) + B(72, -40, 50))); later(dip, T(480)); })(); return; }
        if (c.n === 1) { bl(30, 74, 14, HB + B(-62, 10, 0)); SFX.spl34(); pour(416, 250); return later(function () { SFX.bub48 ? SFX.bub48() : SFX.plop34(); run37(T(1200), function (u) { bl(30 + 16 * u, 80, 14 + 16 * u, HB + B(-62, 6 - 60 * Math.abs(Math.sin(u * 9.4)), -30 * Math.sin(u * 9.4))); }, cb); }, T(500)); }
        bl(28, 60, 12, HB + X(-62, 4, 0) + X(56, 4, 0)); SFX.spl34(); later(function () { SFX.spl34(); bl(30, 66, 14, HB + X(-62, -26, 0) + X(56, -26, 0) + '<path class="drp58" d="M-70 -34 V6 M-54 -34 V2 M48 -34 V4 M64 -34 V6"' + s19("#59B7F0", 7) + "/>"); later(cb, T(1200)); }, T(600));
      }
    };
    function last() { r = 3; ["cd", "se", "pu", "cp", "by", "bo", "wa", "um"].forEach(function (k) { in28(k, ""); }); SFX.fanfare(); SFX.hrn55(); confetti(30); in28("bt", '<g id="go1">' + bot58(crw58(1)) + "</g>"); pos40("go1", 380, 232, 0.8); var n2 = both47(function () { later(done, T(300)); }); say("fin1", n2); later(function () { run37(T(2300), function (u) { pos40("go1", 380 + 360 * u * u, 232 - 20 * u, 0.8 - 0.25 * u, 2 * Math.sin(u * 14)); }, n2); }, T(700)); }
    pn31("<b>Listen! Tap the thing!</b>", "听一听船长要什么，点一点，波特的长手臂就去拿！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: C.map(function (c) { return c.x; }), Y: C.map(function (c) { return c.y - (c.far ? 28 : 44); }), O: C.map(function (c, i) { return c.ok ? "good" : "no" + i; }), w: "good", r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item();
  }
  function gry58() { return shr58({}).replace(/<circle cx="70" cy="46"[^>]*>/, "").replace("#A9DDFA", "#A3AFC2").replace("#CDEEFF", "#BCC7D6").replace(/#5DB9EE/g, "#7FA3BF").replace(/#3FA0DC/g, "#648DAE").replace(/fill="#fff"\/>/g, 'fill="#6F7C93"/>'); }
  // the crew in the boat (inside bot58)
  function crw58(up) { var a = up ? "up" : ""; return gAt(-66, 26, 0.86, cap58({ arm: a })) + gAt(2, 26, 0.72, ost57({ arm: a, face: up ? "laugh" : "" })) + blt58(66, 22, 0.66) + gAt(104, 14, 0.52, bab57({ arm: a, face: up ? "laugh" : "" })); }
  function open1g58(cb) {
    world(shr58({}) + lay58(["bt", "cp", "bo", "cd", "ar", "se", "fx", "hd"])); in28("bt", gAt(486, 282, 0.6, '<g class="rck57">' + bot58("") + "</g>")); in28("bo", blt58(BX58, 316, 0.7) + gAt(322, 308, 0.66, bab57({}))); var c = function (o) { in28("cp", gAt(CX58, GY58, 1, cap58(o))); }; c({}); in28("cd", gAt(492, 148, 0.42, th58("ball")));
    opn58("i1", 0, [[1700, function () { c({ arm: "up", face: "o" }); in28("fx", bbl58("!", 60, 1).replace(/^<g/, '<g transform="translate(222 150)"><g') + "</g>"); }], [4200, function () { in28("fx", ""); c({ R: [66, -84] }); }], [5500, function () { hnd58(500, 142, function () {}); }], [7900, function () { SFX.arm58(); later(SFX.arm58, T(260)); run37(T(900), function (u) { var e = es39(u); in28("ar", arm58(366, 270, +mix47(366, 492, e).toFixed(1), +mix47(270, 122, e).toFixed(1))); }, function () { SFX.clo55(); in28("cd", ""); run37(T(1000), function (u) { var e = es39(u), k = mix47(0.42, 0.8, e); in28("ar", arm58(366, 270, +mix47(492, 214, e).toFixed(1), +mix47(122, 220, e).toFixed(1), { h: gAt(0, 62 * k, k, th58("ball")) })); }, function () { SFX.chime(); c({ arm: "up" }); }); }); }]], cb);
  }

  /* ================= game 2: The Flying Camera. The word sends the camera: to the hand of the captain or over the water ================= */
  function lin58(P) { var n = Math.max(4, P.length), w = n > 4 ? 30 : 44; return P.map(function (k, i) { var x = 34 + i * (182 / (n - 1)); return '<path d="M' + x + ' 74 v8"' + s19("#8A5A08", 5) + "/>" + gAt(x, 98, w / 200, ph58(k, 200, i % 2 ? 4 : -4)); }).join(""); }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) { set58("p", []); return open2g58(function () { playG2(0, done, 0, 1); }); }
    var my = run, S = { busy: true }, it, O, miss = false, PX = [346, 512], PY = 288, P = pho58s().slice(), HM = [330, 128], XK = { frog: "xfish", whale: "xnose", goats: "xgoat", flowers: "xflower" };
    world('<g id="bg" pointer-events="none"></g>' + lay58(["fa", "bt", "ln", "pl", "cm", "se", "ph", "fx", "hd"]));
    function sent(on) { var t = it.id === "frog" || it.id === "whale" ? it.t : it.t; in28("se", on ? sc58(it.t, 268, 34, 34, { max: 430, pop: 1 }) : it.ph2 ? hid58(it) : sc58(it.t, 268, 34, 34, { max: 430, hide: 1 })); }
    function hid58() { return gAt(268, 34, 1, R30(-190, -27, 380, 54, 13, "#fff", "#5B6B86", 5) + '<text x="-176" y="12" ' + F54(34) + ' fill="' + K19 + '">Look at</text>' + R30(-40, -20, 202, 40, 8, "#FFF3B0", "#E08A00", 4) + txt58("!", 174, 12, 34)); }
    function cap(o) { in28("bt", gAt(125, 262, 1, '<g class="swy57">' + bot58(gAt(-22, 14, 1, cap58(o)) + (o.inn || ""), { m: -190 }) + "</g>")); }
    function near(f) { return it.id === "frog" ? gAt(46, -44, 0.62, '<g class="' + (f ? "gig57" : "") + '">' + (f ? frf58() : frog20({})) + "</g>") : it.id === "flowers" ? gAt(46, -40, 0.8, '<g class="' + (f ? "rck57" : "") + '">' + th58("flowers") + "</g>") + '<circle cx="46" cy="-46" r="7" fill="#C98A5A"' + s19("#1E2A4A", 3) + "/>" : ""; }
    function crew(o) { var n = it.id === "frog" || it.id === "flowers"; cap(Object.assign(n ? { R: it.id === "frog" ? [66, -56] : [66, -58], inn: near(o && o.pose) } : { R: [66, -92] }, o || {})); }
    function far(p) { in28("fa", it.id === "whale" ? gAt(494, 176, 0.36, whl58(p)) + '<path d="M420 190 q14 -8 28 0 t28 0 t28 0 t28 0 t28 0"' + ' fill="none"' + s19("#fff", 4) + "/>" : it.id === "goats" ? gAt(492, 148, 0.42, p ? twr58("rck57") : gAt(-96, 0, 1, gos57()) + gAt(0, 0, 1, gos57()) + gAt(96, 0, 1, '<g transform="scale(-1 1)">' + gos57() + "</g>")) : ""); }
    function cam(x, y, s, fl) { in28("cm", gAt(+x.toFixed(1), +y.toFixed(1), s || 0.62, fcm58({ fl: fl }))); }
    function plates(wv) { in28("pl", O.map(function (w, i) { return '<g id="pt' + i + '" class="tapc"><g class="' + (wv ? "wvp57" : "") + '">' + plt58(w, { plain: 1, fs: Math.min(38, 134 / Math.max(wd20(O[0], 1), wd20(O[1], 1))), w: 156, h: 60 }) + "</g>" + hitAt(0, 0, 162, 82) + "</g>"; }).join("")); O.forEach(function (w, i) { pos40("pt" + i, PX[i], PY, 1); ends37("pt", i, pick); }); }
    function item() {
      it = R2[r]; it.ph2 = it.id === "goats" || it.id === "flowers"; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("bg", sea58({ norock: it.id === "whale" })); in28("ph", ""); in28("fx", ""); in28("ln", lin58(P)); cam(HM[0], HM[1]); far(0); crew(); sent(0); plates(); S.busy = false; SFX.pop39(); say("s2_" + it.id, function () { say("q2_" + it.id); });
    }
    function ask() { S.busy = false; in28("ph", ""); crew(); far(0); sent(0); plates(1); cam(HM[0], HM[1]); say("q2_" + it.id); }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.ans, nr = /^th(is|ese)/.test(w), gx = nr ? 268 : it.id === "goats" ? 366 : 402, gy = nr ? 200 : 118; SFX.click();
      if (ok) { S.over = true; mark(!miss, rcq55(it, "fc-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      var e = $("pt" + (1 - i)); if (e) e.innerHTML = "";
      // the word flies into the camera, the camera obeys
      run37(T(420), function (u) { pos40("pt" + i, mix47(PX[i], HM[0], es39(u)), mix47(PY, HM[1], es39(u)), 1 - 0.8 * u); }, function () {
        in28("pl", ""); if (ok) sent(1); SFX.whir ? SFX.whir() : SFX.whoosh(); if (ok) say("a2_" + it.id);
        run37(T(800), function (u) { var a = es39(u); cam(mix47(HM[0], gx, a), mix47(HM[1], gy, a) - 26 * Math.sin(u * 3.14), 0.62); }, function () {
          var x = !ok && XK[it.id]; if (ok) { crew({ pose: 1, face: "" }); far(1); (it.id === "frog" ? SFX.rib39 : it.id === "whale" ? SFX.spl34 : it.id === "goats" ? SFX.baa || SFX.chime : SFX.chime)(); } else if (x === "xfish") { SFX.spl34(); in28("fa", gAt(474, 218, 0.5, fish21({ face: "o" }) + gAt(14, -64, 0.9, bap58())) + '<path d="M440 220 q14 -8 28 0 t28 0"' + ' fill="none"' + s19("#fff", 4) + "/>"); } else if (x === "xgoat") far(1); else if (x === "xflower") SFX.snz58();
          later(function () { SFX.snap58(); cam(gx, gy, 0.62, 1); later(function () { cam(gx, gy, 0.62); print(ok ? it.id : x, ok); }, T(300)); }, T(650));
        });
      });
    }
    function print(k, ok) {
      in28("ph", '<g id="bp">' + ph58(k, 330) + "</g>"); if (P.indexOf(k) < 0) P.push(k); set58("p", P); run37(T(350), function (u) { pos40("bp", 330, 168, 0.2 + 0.8 * es39(u), -3 * u); }, function () {
        if (ok) { SFX.chime(); confetti(14); } else (SFX.boing || SFX.gig55)();
        var go = function () { run37(T(550), function (u) { var e = es39(u); pos40("bp", mix47(330, 34 + (P.length - 1) * 52, e), mix47(168, 98, e), 1 - 0.87 * e); }, function () { in28("ph", ""); in28("ln", lin58(P)); if (!ok) return ask(); r++; if (r >= R2.length) return last(); item(); }); };
        if (ok) later(go, T(1500)); else { SFX.gig55(); later(function () { say(wrong33("e2_" + it.id), go); }, T(900)); }
      });
    }
    function last() { r = 3; ["pl", "se", "cm"].forEach(function (k) { in28(k, ""); }); in28("ph", P.slice(0, 8).map(function (k, i, a) { var n = a.length, c = n > 4 ? 4 : 2, w = n > 4 ? 124 : 200, x = c === 4 ? 78 + (i % 4) * 148 : 186 + (i % 2) * 230, y = n > 4 ? 110 + Math.floor(i / 4) * 114 : 96 + Math.floor(i / 2) * 150; return gAt(x, y, 1, '<g class="pop28" style="animation-delay:' + i * 0.12 + 's">' + ph58(k, w, i % 2 ? 4 : -4) + "</g>"); }).join("")); SFX.fanfare(); confetti(40); say("fin2", function () { later(done, T(900)); }); }
    pn31("<b>Tap the word! The camera flies!</b>", "哪个词合适？点一点，相机就飞过去拍照！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: PX, Y: [PY, PY], O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    item();
  }
  function open2g58(cb) {
    world(sea58({ norock: 1 }) + lay58(["bt", "ln", "pl", "cm", "ph", "fx", "hd"])); in28("bt", gAt(125, 262, 1, '<g class="swy57">' + bot58(gAt(-22, 14, 1, cap58({ arm: "up", lf: "laugh" })) + blt58(66, 22, 0.62), { m: -190 }) + "</g>")); var cm = function (x, y, f) { in28("cm", gAt(+x.toFixed(1), +y.toFixed(1), 0.8, fcm58({ fl: f }))); }; run37(T(1500), function (u) { cm(mix47(700, 400, es39(u)), 130 - 40 * Math.sin(u * 3.14)); });
    var sn = '<circle cx="300" cy="165" r="100" fill="#FFE27A"' + s19("#E0A21A", 12) + '/><path d="M250 180 Q300 230 350 180" fill="none"' + s19("#8A5A08", 10) + '/><circle cx="262" cy="140" r="11" fill="#8A5A08"/><circle cx="338" cy="140" r="11" fill="#8A5A08"/>';
    opn58("i2", 1, [[3700, function () { in28("pl", [0, 1].map(function (i) { return gAt([346, 512][i], 288, 1, plt58("", { plain: 1, w: 152, h: 60 }) + '<path d="M-34 0 H34"' + s19("#5B6B86", 9) + "/>"); }).join("")); hnd58(360, 290, function () { in28("pl", ""); SFX.pop39(); }); }], [6100, function () { SFX.whoosh(); run37(T(900), function (u) { cm(mix47(400, 190, es39(u)), 130 - 20 * Math.sin(u * 3.14)); }, function () { SFX.snap58(); cm(190, 130, 1); later(function () { cm(190, 130); in28("ph", gAt(420, 160, 1, '<g class="pop28">' + pho58(R30(0, 0, 600, 330, 0, "#A9DDFA") + sn, 220, 121, { r: 4 }) + "</g>")); }, T(300)); }); }]], cb);
  }

  /* ================= game 3: Who Is Calling? Two hills in the fog; the words tell who speaks ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g58(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [84, 516], TX = [186, 414], HY = 240, RY = 138, OP;
    world('<g id="bg" pointer-events="none">' + two58({ b: '<path d="M8 262 V130 M592 262 V130"' + s19("#33425E", 11) + '/><path d="M8 ' + RY + " L592 " + RY + '"' + s19("#33425E", 5) + "/>" }) + "</g>" + lay58(["pw"]) + '<g id="sp"></g>' + lay58(["th", "cr", "bb", "se", "fx", "hd"]));
    function who(i, o) { return i ? gAt(X[1], HY, 0.66, '<g class="' + (o.c || "") + '">' + osw58(o) + (o.x || "") + "</g>") : gAt(X[0], HY, 0.92, '<g class="' + (o.c || "") + '">' + cap58(o) + (o.x || "") + "</g>"); }
    // the hand of the one beside the thing is on it
    function hold(i, o) { var y = { cake: -34, drum: -62, balloons: -14, apples: -34 }[it.th]; return Object.assign(it.h === i ? (i ? { L: [(TX[1] + 26 - X[1]) / 0.66, y / 0.66] } : { R: [(TX[0] - 26 - X[0]) / 0.92, y / 0.92] }) : {}, o || {}); }
    function hill(i, wv) { in28("sp" + i, (OP[i] ? "" : gAt(X[i], HY, 0.96, '<g class="' + (wv ? "wvp57" : "") + '">' + shp58() + fog58() + qm58() + "</g>")) + hitAt(i ? 470 : 130, 196, 260, 268)); }
    function hills(wv) { in28("sp", [0, 1].map(function (i) { return '<g id="sp' + i + '" class="tapc"></g>'; }).join("")); [0, 1].forEach(function (i) { hill(i, wv); ends37("sp", i, pick); }); in28("bb", [0, 1].map(function (i) { return OP[i] ? "" : gAt(i ? 516 : 84, 82, 0.9, bbl58("", 84, i ? -1 : 1)); }).join("")); }
    function thing(x, y, s) { in28("th", it ? gAt(x == null ? TX[it.h] : x, y == null ? HY : y, s || 1, thn58(it.th)) : ""); }
    function sent(on) { in28("se", sc58(it.t, 300, 34, 34, { max: 420, plain: !on, pop: on })); }
    function blow(i, cb) { SFX.whoosh(); SFX.wnd50 && SFX.wnd50(); OP[i] = 1; in28("sp" + i, '<g id="fg' + i + '">' + gAt(X[i], HY, 0.96, fog58()) + "</g>"); run37(T(520), function (u) { pos40("fg" + i, (i ? 1 : -1) * 260 * u * u, -20 * u, 1); }, function () { hill(i); if (cb) cb(); }); }
    function item() { it = R3[r]; OP = [0, 0]; miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); ["pw", "cr", "fx"].forEach(function (k) { in28(k, ""); }); thing(); hills(); ask(); }
    function ask() { S.busy = false; sent(0); say("q3_" + it.id); }
    function pick(i) {
      if (!can28(my, S) || OP[i]) return; S.busy = true; hush(); note(""); var ok = i === it.a; SFX.pop39(); if (ok) { S.over = true; mark(!miss, rcq55(it, "wc-")); ok31("<b>" + it.vt + "</b>"); } else miss = true; in28("bb", "");
      if (ok) { in28("pw", who(i, hold(i, { face: "laugh", arm: i === it.h ? "" : "up" }))); blow(i, function () { good3(i); }); return; }
      in28("pw", who(i, hold(i, { face: "" }))); blow(i, function () { chew(i); });
    }
    // the one who was silent: a full mouth, a shake of the head
    function chew(i) {
      (SFX.eat50 || SFX.mun58)(); later(SFX.eat50 || SFX.mun58, T(500)); var hy = i ? 240 - 206 * 0.66 : 240 - 88 * 0.92, hs = i ? { R: [46, -178] } : { L: [-34, -66] }, sw = gAt(i ? X[1] + 34 : X[0] - 30, hy + (i ? 20 : 24), 0.42, th58("sandwich"));
      run37(T(1500), function (u) { in28("pw", who(i, hold(i, Object.assign({ face: "" }, hs))) + sw + gAt(X[i], hy + (i ? 6 : 12), 1, '<ellipse cx="' + (i ? 9 : 10) + '" rx="' + (6 + 2 * Math.sin(u * 40)).toFixed(1) + '" ry="6" fill="' + (i ? "#F2A08C" : "#DB9A68") + '"' + s19("#1E2A4A", 2.4) + "/>")); var e = $("pw"); if (e) e.setAttribute("transform", "translate(" + (5 * Math.sin(u * 28)).toFixed(1) + " 0)"); }, function () { in28("fx", gAt(i ? 424 : 184, 88, 1, bbl58("No, no!", 122, i ? -1 : 1, 1))); $("pw").setAttribute("transform", ""); later(function () { say(wrong33("e3_" + it.id), function () { in28("fx", ""); in28("pw", ""); OP = [0, 0]; hills(1); SFX.whoosh(); ask(); }); }, T(400)); });
    }
    function good3(i) {
      sent(1); SFX.chime(); var w = wd20(it.ph, 26) + 30; in28("fx", gAt(i ? 486 - w / 2 : 122 + w / 2, 92, 1, bbl58(it.ph, w, i ? -1 : 1, 1))); say("q3_" + it.id, function () { in28("fx", ""); in28("se", ""); if (OP[1 - i]) return ride(i); in28("pw", who(i, hold(i, { face: "laugh", arm: i === it.h ? "" : "up" })) + who(1 - i, hold(1 - i, {}))); blow(1 - i, function () { ride(i); }); });
    }
    function ride(i) {
      in28("sp", ""); var a = it.h, b = 1 - a, x0 = TX[a], x1 = TX[b], car = function (x, h) { in28("cr", gAt(+x.toFixed(1), RY, 0.96, car58({ h: h }))); }, P2 = function (oa, ob) { var o = [0, 0]; o[a] = oa; o[b] = ob; in28("pw", who(0, o[0]) + who(1, o[1])); }; in28("th", ""); SFX.bel51 ? SFX.bel51() : SFX.bel57(0.3); car(x0, thn58(it.th)); P2({ arm: "up", face: "laugh" }, { arm: "up" });
      run37(T(1500), function (u) { car(mix47(x0, x1, es39(u)), thn58(it.th)); if (Math.floor(u * 20) % 4 === 0) SFX.tick && 0; }, function () { SFX.pop39(); in28("cr", ""); use3(a, b, P2); });
    }
    function use3(a, b, P2) {
      var i = b, end = function () { r++; if (r >= R3.length) return last(); item(); }; confetti(16);
      if (it.th === "drum") { var n = 0; thing(TX[b]); (function hit() { if (n === 6) return later(end, T(300)); n++; SFX.bom57(); P2({ arm: "up", face: "laugh", c: "jig57" }, b ? { L: [-110, n % 2 ? -150 : -86], face: "laugh" } : { R: [66, n % 2 ? -100 : -62], L: [-50, -80] }); later(hit, T(240)); })(); return; }
      if (it.th === "balloons") { in28("th", ""); SFX.fall47 && SFX.sqz33(); var o = b ? { L: [-84, -150], face: "laugh" } : { R: [70, -100] }; return run37(T(2300), function (u) { var h = 44 * Math.sin(Math.min(1, u * 1.15) * 3.14 * 0.5) * (u > 0.8 ? 1 - (u - 0.8) * 5 * 0.6 : 1); in28("pw", who(a, { arm: "up", face: "laugh" }) + '<g transform="translate(0 ' + (-h).toFixed(1) + ')">' + who(b, Object.assign({ x: gAt(b ? -84 : 70, b ? -150 : -100, b ? 1.1 : 0.86, bal58()) }, o)) + "</g>"); }, end); }
      thing(TX[b]); var k = 0, N = it.th === "cake" ? 3 : 3; (function eat() { if (k === N) { in28("th", it.th === "cake" ? gAt(TX[b], HY, 0.8, cab58(3)) : ""); P2({ arm: "up" }, { arm: "up", face: "laugh", c: "jig57" }); SFX.gig55(); return later(end, T(900)); } k++; (SFX.eat50 || SFX.mun58)(); in28("th", it.th === "cake" ? gAt(TX[b], HY, 0.8, cab58(k)) : gAt(TX[b], HY, 1, [-31, 0, 31].slice(k).map(function (x) { return gAt(x, 0, 0.62, thg57("apple", 0.8)); }).join(""))); P2({ arm: "up" }, b ? { face: k % 2 ? "o" : "", x: it.th === "apples" ? '<g class="gulp58"><circle cx="0" cy="-168" r="17" fill="#F4B5A4"' + s19("#8A3F32", 4) + "/></g>" : "" } : { face: k % 2 ? "o" : "" }); later(eat, T(520)); })();
    }
    function last() { r = 3; ["sp", "bb", "se", "th", "cr", "fx"].forEach(function (k) { in28(k, ""); }); in28("pw", who(0, { arm: "up", c: "hpy57" }) + who(1, { arm: "up", face: "laugh", c: "hpy57 b" }) + '<g id="b3">' + bot58(gAt(-40, 26, 0.7, bab57({ arm: "up", face: "laugh" })) + blt58(40, 22, 0.7)) + "</g>"); run37(T(2200), function (u) { pos40("b3", 300, 300 - 16 * es39(u), 0.62 * (0.8 + 0.2 * u), 2 * Math.sin(u * 14)); }); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(600)); }); }
    pn31("<b>Who says it? Tap the cloud!</b>", "两团雾里各藏着一个人，东西就在其中一个人的身边。听一听，这句话是谁喊的？点那团雾！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: [170, 170], O: [0, 1].map(function (i) { return i === it.a ? "good" : "no" + i; }), w: "good", r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }
  function qm58() { return txt58("?", 0, -12, 54, "#D9541B"); }
  function open3g58(cb) {
    world(two58({ b: '<path d="M8 262 V130 M592 262 V130"' + s19("#33425E", 11) + '/><path d="M8 138 L592 138"' + s19("#33425E", 5) + "/>" }) + lay58(["pw", "sp", "bb", "fx", "hd"])); var X = [84, 516], f = function (P) { in28("sp", P.map(function (i) { return '<g id="fo' + i + '">' + gAt(X[i], 240, 0.96, shp58() + fog58() + qm58()) + "</g>"; }).join("")); }; f([0, 1]);
    opn58("i3", 2, [[2300, function () { in28("bb", [0, 1].map(function (i) { return gAt(X[i], 82, 0.9, bbl58("", 84, i ? -1 : 1)); }).join("")); SFX.pop39(); }], [5000, function () { in28("fx", txt58("?", 300, 110, 90, "#D9541B")); }], [7700, function () { in28("fx", ""); hnd58(94, 190, function () { in28("bb", gAt(516, 82, 0.9, bbl58("", 84, -1))); in28("pw", gAt(84, 240, 1.2, gull37({ laugh: 1 }))); SFX.whoosh(); SFX.gul58(); in28("sp", '<g id="fo9">' + gAt(84, 240, 0.96, fog58()) + "</g>" + gAt(516, 240, 0.96, shp58() + fog58() + qm58())); run37(T(600), function (u) { pos40("fo9", -260 * u * u, 0, 1); }); }); }]], cb);
  }

  /* ================= game 4: Light the Way Home. Four words, four switches; the ladybug hovers over the dark lamps it needs ================= */
  var LG58 = { "this": [[52, 0.78]], these: [[262, 0.78], [322, 0.78], [382, 0.78]], that: [[424, 0.42]], those: [[496, 0.42], [532, 0.42], [568, 0.42]] };
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g58(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, O = ["this", "that", "these", "those"], miss = false, PX = [80, 227, 374, 521], PY = 296, NY = 256, FY = 147, lb = { x: 160, y: 60, s: 0.4 }, hv = null, ON = {};
    world('<g id="bg" pointer-events="none">' + shr58({ t: "night" }) + "</g>" + lay58(["is", "wf", "lm", "cp", "pl", "se", "lb", "fx", "hd"]));
    function lamps(want) { in28("lm", O.map(function (w, k) { return LG58[w].map(function (q) { return gAt(q[0], q[1] < 0.5 ? FY : NY, q[1], lmq58(ON[w], k, want === w)); }).join(""); }).join("")); }
    function cap(o) { in28("cp", gAt(156, NY + 2, 0.86, cap58(Object.assign({ nl: 1, L: [-88, -56], R: [106, -56] }, o || {})))); }
    function bug(f, fc) { in28("lb", '<g id="lbg">' + lby58({ fly: 1, face: fc || "" }) + tag58(0, 20, lb.s < 0.35 ? 1.5 : 1.15) + "</g>"); put(); }
    function put() { pos40("lbg", lb.x, lb.y, lb.s); }
    // over the dark lamps: one place, or along all three
    function hover(w) { var Q = LG58[w], far = Q[0][1] < 0.5, y = far ? 58 : 128, n = Q.length; if (hv) hv.on = 0; hv = lop55(function (g) { var x = n === 1 ? Q[0][0] : (Q[0][0] + Q[2][0]) / 2 + (Q[2][0] - Q[0][0]) / 2 * Math.sin(g / 620), y1 = y + 5 * Math.sin(g / 170); lb.x += (x - lb.x) * 0.12; lb.y += (y1 - lb.y) * 0.12; lb.s += ((far ? 0.27 : 0.4) - lb.s) * 0.12; put(); }); }
    function plates(wv) { in28("pl", O.map(function (w, i) { return '<g id="pt' + i + '" class="tapc"><g class="' + (wv ? "wvp57" : "") + '">' + plt58(w, { plain: 1, fs: 38, w: 134, h: 58 }) + "</g>" + hitAt(0, 0, 145, 82) + "</g>"; }).join("")); O.forEach(function (w, i) { pos40("pt" + i, PX[i], PY, 1); ends37("pt", i, pick); }); }
    function sent(on) { in28("se", sc58(it.t, 214, 34, 34, { max: 400, hide: !on, pop: on })); }
    function item() { it = R4[r]; ON = {}; miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); in28("fx", ""); in28("wf", ""); lamps(it.id); cap(); sent(0); plates(); hover(it.id); ask(); }
    function ask() { S.busy = false; say("q4_" + it.n); }
    function ring(w) { NT58[w].forEach(function (f, i) { SFX.not58(f, i * 0.2); }); }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.id; SFX.click(); if (ok) { S.over = true; mark(!miss, rcq55(it, "lw-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      ON = {}; ON[w] = 1; lamps(ok ? "" : it.id); ring(w);
      if (ok) { in28("pl", ""); sent(1); cap({ arm: "up", L: null, R: null }); bug(0, "laugh"); hv.on = 0; say("a4_" + it.id, function () { fly4(); }); confetti(14); return; }
      // the word falls off before it touches the noun
      run37(T(520), function (u) { pos40("pt" + i, PX[i], PY - 60 * Math.sin(u * 2.2) + 120 * u * u, 1, 60 * u); }, function () { in28("pt" + i, ""); }); SFX.fall47(); bug(0, "o"); later(function () { guest(w); later(function () { say(wrong33("e4_" + it.id), function () { ON = {}; in28("wf", ""); in28("fx", ""); lamps(it.id); bug(0, ""); plates(1); SFX.whoosh(); ask(); }); }, T(1300)); }, T(300));
    }
    // who is there under the wrong lamps?
    function guest(w) { (w === "this" ? SFX.bub48 || SFX.plop34 : w === "these" ? SFX.rub55 : w === "that" ? SFX.gul58 : SFX.rib39)(); if (w === "these") later(SFX.rub55, T(300)); in28("fx", w === "this" ? gAt(66, NY + 6, 0.92, bth58()) : w === "these" ? LG58.these.map(function (q, i) { return gAt(q[0] - 26, NY + 8, 0.6, owb58(i)); }).join("") : zom58(w === "that" ? gAt(0, 34, 0.95, gln58()) : [-44, 0, 44].map(function (x, i) { return gAt(x, 36, 0.56, frn58(i)); }).join(""), w === "that" ? 398 : 470)); }
    // the far guests are seen through the telescope
    function zom58(h, x) { return '<g class="pop28"><path d="M' + x + ' 126 L316 150"' + s19("#8A5A08", 9) + '/><path d="M' + x + ' 126 L316 150"' + s19("#F5B52E", 4) + "/><ellipse cx=\"" + (x === 398 ? 424 : 532) + '" cy="118" rx="' + (x === 398 ? 26 : 62) + '" ry="36" fill="none"' + s19("#F5B52E", 5) + '/><circle cx="246" cy="164" r="78" fill="#1C2758"' + s19("#8A5A08", 14) + '/><circle cx="246" cy="164" r="78" fill="none"' + s19("#F5B52E", 7) + '/><path d="M176 200 Q246 188 316 200 A78 78 0 0 1 176 200Z" fill="#4A5478"/>' + gAt(246, 164, 1, h) + "</g>"; }
    function fly4() { SFX.chime(); var Q = LG58[it.id], x0 = lb.x, y0 = lb.y, x1 = r % 2 ? 300 : 500, end = r >= R4.length - 1; run37(T(900), function (u) { var e = es39(u); lb.x = mix47(x0, x1, e); lb.y = mix47(y0, end ? 70 : 84, e) - 26 * Math.sin(u * 9.4); put(); }, function () { r++; if (r >= R4.length) return last(); item(); }); }
    // all the lamps: the way home becomes a tune, the island is there
    function last() {
      r = 3; ["pl", "se", "fx", "wf"].forEach(function (k) { in28(k, ""); }); if (hv) hv.on = 0; var Q = ["that", "these", "this", "those"], F = [392, 523, 659, 784, 880, 784, 659, 523], i = 0; ON = {}; bug(0, "laugh");
      (function step() { if (i < 4) { ON[Q[i]] = 1; lamps(); ring(Q[i]); i++; return later(step, T(620)); } SFX.fanfare(); in28("is", '<g id="isg">' + isl58({ n: 5 }) + "</g>"); confetti(40); run37(T(900), function (u) { pos40("isg", 262, 152, 0.2 + 0.52 * es39(u)); }, function () { var x0 = lb.x, y0 = lb.y; say("fin4"); run37(T(2400), function (u) { var e = es39(u); lb.x = mix47(x0, 276, e); lb.y = mix47(y0, 86, e) - 20 * Math.abs(Math.sin(u * 12)); lb.s = mix47(0.4, 0.26, e); put(); }, function () { later(function () { end58(done); }, T(700)); }); }); })();
    }
    pn31("<b>Which lamps? Tap the word!</b>", "小瓢虫飞到哪些灯上面？它要哪些灯？点一点合适的词！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.n); });
    window.__d = function () { return { can: can28(my, S), X: PX, Y: PX.map(function () { return PY; }), O: O, w: it.id, r: r, over: S.over, id: it.id, n: "q4_" + it.n }; };
    bug(); item();
  }
  function open4g58(cb) {
    world(shr58({ t: "night" }) + lay58(["lm", "cp", "pl", "lb", "fx", "hd"])); var lm = function (on) { in28("lm", gAt(330, 256, 0.9, lmq58(on, 0, !on))); }; lm(0); in28("cp", gAt(156, 258, 0.86, cap58({ nl: 1, arm: "up" }))); in28("lb", '<g id="lbg">' + lby58({ fly: 1 }) + tag58(0, 20, 1.15) + "</g>");
    run37(T(3600), function (u) { var e = es39(u); pos40("lbg", mix47(156, 330, e), mix47(110, 92, e) - 36 * Math.sin(u * 3.14) + 5 * Math.sin(u * 24), 0.5); }, function () { lop55(function (g) { pos40("lbg", 330, 92 + 6 * Math.sin(g / 170), 0.5); }); });
    opn58("i4_" + get58("n"), 3, [[4300, function () { in28("fx", txt58("?", 416, 150, 70, "#FFE98A")); }], [6300, function () { in28("fx", ""); in28("pl", gAt(330, 296, 1, plt58("", { plain: 1, w: 134, h: 58 }) + '<path d="M-34 0 H34"' + s19("#5B6B86", 9) + "/>")); hnd58(344, 300, function () { in28("pl", ""); lm(1); SFX.not58(523); SFX.not58(784, 0.2); confetti(10); }); }]], cb);
  }
