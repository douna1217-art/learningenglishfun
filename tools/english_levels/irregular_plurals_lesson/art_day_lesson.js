  /* ===================== S Takes a Day Off, the lesson: stages and tasks (snake, people, places, signs come from od/day.js) ===================== */
  D22.sg = D27.one; D22.pl = D27.more;
  var R27 = "#D6321E";
  if (!SFX.fanfare) SFX.fanfare = function () { [523, 523, 523, 698, 880].forEach(function (f, i) { bz(f, [0, 0.14, 0.28, 0.42, 0.7][i], i > 2 ? 0.3 : 0.12, "triangle", 0.2); }); };
  function S27(x, y, s, o) { return '<g id="snk">' + gAt(x, y, s, snake27(o)) + "</g>"; }
  function B27(x, y, s) { return np23(prof(x, y, s)); }
  function two27(o, p) { p = p || {}; return S27(p.sx || 58, p.sy || 316, p.ss || 0.86, o) + (p.nb ? "" : B27(p.bx || 552, p.by || 324, p.bs || 0.5)); }
  /* ---------- word cards that can light up ---------- hi: the changed letters (red), the last place they are found */
  function wc27(id, t, k, x, y, fs, hi) {
    var c = D27[k] || ["#fff", K19, "#fff"], w = w22(t, fs) + fs * 1.05, i = hi ? t.lastIndexOf(hi) : -1, T = i < 0 ? t : t.slice(0, i) + '<tspan fill="' + R27 + '">' + hi + "</tspan>" + t.slice(i + hi.length);
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><rect x="' + -w / 2 + '" y="' + -fs * 0.86 + '" width="' + w + '" height="' + fs * 1.72 + '" rx="' + fs * 0.32 + '" fill="' + c[2] + '"' + s19(c[1], Math.max(3.4, fs * 0.1)) + "/>" + tt9(T, 0, fs * 0.35, fs, c[1], 800) + "</g>";
  }
  function pop27(h) { return '<g class="pop">' + h + "</g>"; }
  function arr27(x, y, s) { return gAt(x, y, s || 1, '<path d="M-22 -7 H4 V-18 L26 0 L4 18 V7 H-22Z" fill="#FFD84D"' + s19(K19) + "/>"); }
  // a sentence at the top: P the parts, K their colours (sg | pl | "")
  function sen27(P, K, o) { setG("sb", row22(P.map(function (t, i) { return [t, K[i] || "", "s" + i]; }), Object.assign({ y: 34, fs: 32, max: 580 }, o || {}))); }
  function litS27(key, P) { var m = {}; P.forEach(function (t, i) { m["s" + i] = t; }); light20(key, m); }
  function lab27(i, one) { return lab22("s" + i, "s" + i, one ? "singular noun" : "plural noun", one ? "单数名词" : "复数名词"); }
  /* ---------- 0. the comic page: three panels side by side, 186 x 306 inside ---------- */
  function pan27(i, h, c) { return '<g class="pop"><svg x="' + (12 + i * 195) + '" y="12" width="186" height="306" viewBox="0 0 186 306"><rect width="186" height="306" fill="' + c + '"/>' + h + '</svg><rect x="' + (12 + i * 195) + '" y="12" width="186" height="306" fill="none"' + s19(K19, 6) + "/></g>"; }
  function page27(L) { return '<rect width="600" height="330" fill="#fff"/>' + L.join(""); }
  function fl27() { return '<path d="M0 236 H186 V306 H0Z" fill="#D9DCEC"/><path d="M0 236 H186"' + s19("#8088B0", 4) + "/>"; }
  function p1_27() { return pan27(0, '<g transform="translate(-218 0)">' + town27() + "</g>" + gAt(84, 292, 1.75, snake27({})), "#CDEEFF"); }
  function ball27(x, y, c) { return gAt(x, y, 1, '<circle cy="-26" r="26" fill="' + c + '"' + s19(K19) + '/><path d="M-24 -34 Q0 -18 24 -34 M-24 -18 Q0 -36 24 -18" fill="none"' + s19("#fff", 5) + "/>"); }
  // the noun in panel i before and after S jumps to its end
  function job27(i, w, done) {
    var cat = w === "cat", th = cat ? (done ? gAt(50, 286, 0.98, who22("cat")("", "")) + gAt(134, 286, 0.98, who22("cat")("up", "")) : gAt(60, 286, 1, who22("cat")("", ""))) : (done ? ball27(38, 288, "#E5533D") + ball27(94, 270, "#4FA3F0") + ball27(148, 290, "#FFD84D") : ball27(60, 288, "#E5533D"));
    return pan27(i, fl27() + gAt(done ? 78 : 93, 56, 1, word27(w, done ? "more" : "one", 42)).replace('<g transform', '<g class="mv" transform') + (done ? gAt(147, 80, 0.62, '<g class="hop22">' + snake27({ still: 1 }) + "</g>") : "") + th, cat ? "#FFE9CC" : "#DDF7E7").replace('class="pop"', done ? "" : 'class="pop"');
  }
  function JOB27(key, i, w, en, zh, ok, okzh) {
    return [key, en, zh, function () { st26({}); setG("wld", page27([p1_27()].concat(i === 2 ? [job27(1, "cat", 1)] : []).concat([job27(i, w)])).replace(i === 2 ? /class="pop"/ : /$^/, "")); document.querySelectorAll("#wld .hop22").forEach(function (e) { e.classList.remove("hop22"); }); setG("act", '<g id="wrk">' + gAt(12 + i * 195 + 134, 300, 1, '<circle cy="-46" cx="4" r="62" fill="#fff" fill-opacity="0"/>' + snake27({})) + "</g>"); SFX.pop(); },
      { act9: "pull", sel: "wrk", hint: "Tap S <small>点一下 S</small>", doit: function () { setG("act", ""); setG("wld", page27([p1_27()].concat(i === 2 ? [job27(1, "cat", 1)] : []).concat([job27(i, w, 1)])).replace(/class="pop"/g, "").replace(/class="hop22"/, i === 2 ? "" : 'class="hop22"')); SFX.boing(); later(SFX.chime, 520); return 750; }, onOk: function () { H9(key + "ok", 500); }, ok: [key + "ok", ok, okzh] }];
  }
  function signs27(o) { return [[142, 160], [343, 166], [551, 160]].map(function (p) { return gAt(p[0], p[1] + 22, 0.42, sign27(o)); }).join(""); }
  /* ---------- the free guess: three cards ---------- */
  var GX27 = [108, 300, 492], GT27 = ["S is too loud.", "S is too long.", "It is a secret."];
  function long27() { var d = "M-78 40 H-50 Q-38 40 -38 28 T-26 16 H-12 Q0 16 0 4 T12 -8 H26 Q40 -8 40 -22 V-34"; return '<path d="' + d + '" fill="none"' + s19("#A33A14", 23) + '/><path d="' + d + '" fill="none"' + s19("#FF8A5C", 15) + "/>" + gAt(20, 26, 0.72, snake27({ still: 1 }).replace(/<path d="M26 -78[^>]*>(<path d="M26 -78[^>]*>)?<path d="M-10 -86[^>]*>/, "")); }
  function why27(i, on) { return '<g transform="translate(' + GX27[i] + ' 214)"><rect x="-90" y="-80" width="180" height="164" rx="16" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + (i === 0 ? gAt(-14, 36, 0.92, snake27({ face: "o", still: 1 })) + note19(44, -44, "#8C5BD9") + note19(60, 0, "#E5533D") : i === 1 ? gAt(4, -22, 0.95, long27()) : gAt(0, 36, 0.62, door27("", "#7A4FD0", "#3F2F73", "", 0)) + tt9("?", 0, 0, 46, "#FFD84D", 800)) + tt9(GT27[i], 0, 68, 24, K19, 800) + "</g>"; }
  function GUESS27(key, en, zh, pic, ok, okzh) {
    return [key, en, zh, function () { st26({ pic: pic, its: [0, 1, 2].map(function (i) { return itm("p" + i, why27(i)); }).join("") }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); [0, 1, 2].forEach(function (j) { $("p" + j).firstChild.innerHTML = why27(j, i === j); }); SFX.pop(); sparkle(GX27[i], 190, true); return 500; }, onOk: function () { H9(key + "ok", 200); }, ok: [key + "ok", ok, okzh] }];
  }
  function BACK27() {
    var f = function () { var g = gget19(), k = g === null || g > 2 ? "j3" : "j" + g; st26({ pic: hall27(), grp: gAt(100, 304, 1.35, snake27({ hat: 1 })), its: g === null || g > 2 ? "" : gAt(400 - GX27[g] * 0.95, 24, 0.95, why27(g, 1)) }); SFX.chime(); H9(k, 800); };
    var s = XL13.j3.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null || g > 2 ? "j3" : "j" + g].concat([f]); }; return s;
  }
  /* ---------- 1. the shoe shop ---------- */
  function shoe27(c) { return '<path d="M-44 0 V-46 Q-26 -36 -4 -46 Q16 -30 46 -30 Q66 -24 66 0Z" fill="' + (c || "#2F6FD6") + '"' + s19("#1D3F8A", 4) + '/><path d="M-48 0 H70 V10 H-48Z" fill="#fff"' + s19("#1D3F8A", 4) + '/><path d="M2 -40 l12 -10 M14 -32 l12 -10 M27 -28 l10 -9"' + s19("#fff", 5) + "/>"; }
  function box27(n) { return '<path d="M-104 0 V-54 H104 V0Z" fill="#E5533D"' + s19("#8E2415", 5) + '/><path d="M-104 -54 L-124 -92 H84 L104 -54Z" fill="#8E2415"' + s19("#8E2415", 4) + "/>" + (n > 0 ? gAt(-50, -44, 0.8, shoe27()) : "") + (n > 1 ? gAt(48, -44, 0.8, shoe27()) : "") + '<path d="M-104 0 V-54 H104 V0Z" fill="#E5533D"' + s19("#8E2415", 5) + "/>" + tt9("SHOES", 0, -17, 28, "#fff", 800); }
  // the word f..t with a window for the vowels
  function oo27(t) { return '<rect x="176" y="14" width="248" height="92" rx="20" fill="' + (t > 0.95 ? D27.more[2] : D27.one[2]) + '"' + s19(t > 0.95 ? D27.more[1] : D27.one[1], 6) + "/>" + tt9("f", 218, 82, 66, t > 0.95 ? D27.more[1] : D27.one[1], 800) + tt9("t", 382, 82, 66, t > 0.95 ? D27.more[1] : D27.one[1], 800) + '<rect x="252" y="22" width="96" height="76" rx="12" fill="#fff"' + s19("#8A5A08", 3) + '/><svg x="252" y="22" width="96" height="76" viewBox="0 0 96 76"><g transform="translate(0 ' + -80 * t + ')">' + tt9(t > 0.99 ? "ee" : "oo", 48, t > 0.99 ? 140 : 60, 66, R27, 800) + "</g></svg>"; }
  function ee27() { return '<g id="eeT" class="mv" style="transform:translate(300px,160px)"><g class="wig9"><g><rect x="-50" y="-36" width="100" height="72" rx="12" fill="#fff"' + s19(R27, 5) + "/>" + tt9("ee", 0, 22, 66, R27, 800) + "</g></g></g>"; }
  function split27(k, a, b, h1, h2, hi1, hi2) { return '<rect width="300" height="330" fill="#FFF3C9"/><rect x="300" width="300" height="330" fill="#DDF7E7"/><path d="M0 276 H300 V330 H0Z" fill="#F0CE7A"/><path d="M300 276 H600 V330 H300Z" fill="#8ED0A6"/><path d="M300 0 V330"' + s19("#fff", 9) + "/><g>" + gAt(150, 304, 1.5, h1) + '</g><g id="rgt">' + gAt(450, 304, 1.22, h2) + "</g>" + wc27("w1", a, "one", 150, 56, 42, hi1) + '<g id="w2g">' + wc27("w2", b, "more", 450, 56, 42, hi2) + "</g>"; }
  function rib27(x, y, s) { return gAt(x, y, s || 1, '<path d="M0 -6 Q-34 -34 -40 -8 Q-38 14 0 -2 Q38 14 40 -8 Q34 -34 0 -6Z" fill="#E5335C"' + s19("#8E1A38", 4) + '/><path d="M-4 0 Q-18 14 -30 16 M4 0 Q16 16 34 14"' + s19("#8E1A38", 12) + ' fill="none"/><path d="M-4 0 Q-18 14 -30 16 M4 0 Q16 16 34 14"' + s19("#E5335C", 6) + ' fill="none"/><circle cy="-4" r="8" fill="#E5335C"' + s19("#8E1A38", 3) + "/>"); }
  /* ---------- 2. the dentist ---------- */
  function xbt27() { return '<g id="xbt" class="wig9"><g><rect x="462" y="66" width="60" height="66" rx="12" fill="#fff"' + s19(K19, 4) + '/><circle cx="492" cy="99" r="21" fill="#E5533D"' + s19("#8E2415", 4) + '/><circle cx="485" cy="91" r="6" fill="#fff"/></g></g>'; }
  function dnt27() { return gAt(80, 304, 1.25, who27("woman", 0, "wave")); }
  function til27(t, x, y, c) { var w = t.length * 38 + 22; return '<rect x="' + (x - w / 2) + '" y="' + (y - 38) + '" width="' + w + '" height="76" rx="10" fill="#fff"' + s19(D27.more[1], 4.5) + "/>" + tt9(t, x, y + 21, 62, c || D27.more[1], 800); }
  function xray27() { var i, h = '<rect width="600" height="330" fill="#16305A"/><path d="'; for (i = 1; i < 8; i++) h += "M" + i * 75 + " 0V330 "; for (i = 1; i < 5; i++) h += "M0 " + i * 66 + "H600 "; return h + '"' + s19("#234A80", 2) + "/>"; }
  var CX27 = [[328, 328], [432, 432], [543, 543]], CT27 = [["f", "t"], ["ee", "ee"], ["t", "th"]];
  function col27(i, red) { var c = red ? R27 : D27.more[1], w = [76, 112, 106][i]; return '<g><rect x="' + (CX27[i][0] - w / 2) + '" y="40" width="' + w + '" height="250" rx="16" fill="' + (red ? "#FFEB3B" : "#2F5A94") + '"/>' + til27(CT27[i][0], CX27[i][0], 98, c) + til27(CT27[i][1], CX27[i][1], 232, c) + "</g>"; }
  function floor27() { return [0, 1, 2, 3, 4].map(function (i) { return gAt(160 + i * 82, i % 2 ? 274 : 306, 1.6, '<ellipse rx="19" ry="8" fill="#fff"' + s19("#8FA4C4", 2.4) + '/><circle cx="22" cy="-6" r="3.6" fill="#fff"' + s19("#8FA4C4", 2) + '/><circle cx="26" cy="0" r="3.6" fill="#fff"' + s19("#8FA4C4", 2) + '/><circle cx="24" cy="6" r="3.6" fill="#fff"' + s19("#8FA4C4", 2) + "/>"); }).join(""); }
  /* ---------- 3. the pond: the child teaches; the word g..se on a slate ---------- */
  function gse27(v) { var c = v === "ee" ? D27.more : D27.one; return '<rect x="150" y="12" width="300" height="88" rx="18" fill="' + c[2] + '"' + s19(c[1], 6) + "/>" + tt9("g", 192, 76, 64, c[1], 800) + tt9("se", 398, 76, 64, c[1], 800) + '<rect x="226" y="20" width="108" height="72" rx="12" fill="#fff"' + s19(v ? c[1] : "#8A5A08", 4) + "/>" + (v ? tt9(v, 280, 76, 64, R27, 800) : ""); }
  function vt27(t, x) { return gAt(x, 148, 1, '<rect x="-52" y="-34" width="104" height="68" rx="13" fill="#fff"' + s19(K19, 4.5) + "/>" + tt9(t, 0, 20, 60, R27, 800)); }
  function pond27(n, s) { return scene20("pond") + gAt(330, 292, s || 1.1, grp27("goose", n, { swim: 1 })); }
  /* ---------- 4. the race in slow motion: the vowel rolls from a to e ---------- */
  function reel27(a, z, x, y, t) { // a: letters before, z: after the vowel
    var fs = 60, wa = w22(a, fs), wz = w22(z, fs), W = wa + wz + 48 + 30, x0 = x - W / 2 + 15, c = t > 0.95 ? D27.more : D27.one;
    return '<rect x="' + (x - W / 2) + '" y="' + (y - 42) + '" width="' + W + '" height="84" rx="18" fill="' + c[2] + '"' + s19(c[1], 6) + "/>" + tt9(a, x0 + wa / 2, y + 20, fs, c[1], 800) + tt9(z, x0 + wa + 48 + wz / 2, y + 20, fs, c[1], 800) + '<rect x="' + (x0 + wa + 3) + '" y="' + (y - 34) + '" width="42" height="68" rx="9" fill="#fff"' + s19(c[1], 3) + '/><svg x="' + (x0 + wa + 3) + '" y="' + (y - 34) + '" width="42" height="68" viewBox="0 0 42 68"><g transform="translate(0 ' + -72 * t + ')">' + tt9("a", 21, 54, fs, R27, 800) + tt9("e", 21, 126, fs, R27, 800) + "</g></svg>";
  }
  function run27(k, i, id, x) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + 'px,302px)">' + gAt(0, 0, 1.12, side27(k, i, { run: 1 })) + "</g>"; }
  /* ---------- 5. the shadow theatre ---------- the cloth goes up: clo27(t) */
  function cloth27(sh) { return '<g id="clo"><rect x="92" y="30" width="416" height="216" fill="#FFF3B0"' + s19("#C98A1E", 5) + '/><circle cx="300" cy="140" r="102" fill="#FFFBE0"/><g class="shd27">' + (sh || "") + "</g></g>"; }
  function theat27(pic, sh) { return shade27((pic || "") + (sh == null ? "" : cloth27(sh)), 1); }
  function clo27(t) { var e = $("clo"); if (e) e.setAttribute("transform", "translate(0 " + -226 * t + ")"); }
  function rope27() { return '<g id="rop" class="mv" style="transform:translate(462px,0px)"><rect x="-34" y="20" width="68" height="160" fill="#fff" fill-opacity="0"/><path d="M0 -160 V118"' + s19("#8A5A08", 7) + '/><g class="bncT"><path d="M0 112 L-17 158 H17Z" fill="#E5335C"' + s19("#6E1028", 4) + '/><circle cy="112" r="13" fill="#FFD84D"' + s19("#8A5A08", 4) + "/></g></g>"; }
  function mice27(n, y) { return gAt(290, y || 238, n > 3 ? 1.05 : 1.3, grp27("mouse", n, n > 3 ? { gap: 84 } : {})); }
  function squeaks27(n, t0) { var i; for (i = 0; i < n; i++) later(function () { SFX.squeak(); }, (t0 || 0) + i * 620); }
  function PULL27(key, en, zh, n, ok, okzh, on) {
    return [key, en, zh, function () { st26({ pic: theat27(mice27(n), mice27(n)), act: rope27(), cast: two27({ face: "o" }) }); squeaks27(n, 300); },
      { act9: "track", sel: "rop", dir: [0, 90], ms: 900, hint: "Pull the rope <small>拉绳子</small>", at23: function (t) { put21("rop", 462, 90 * t, 0); clo27(t); }, good: function () { setG("act", ""); SFX.whoosh(); return 250; }, onOk: on, ok: [key + "ok", ok, okzh] }];
  }
  /* ---------- pick one of two words ---------- o: { pic, grp, its, X: [[x, y], [x, y]], fs, snd, after } */
  function PICK27(key, W, ans, en, zh, ok, okzh, no, start, o) {
    var X = o.X, fs = o.fs || 40;
    return [key, en, zh, function () { start(); setG("its", W.map(function (w, i) { return itm("k" + i, wc27("kk" + i, w, "", X[i][0], X[i][1], fs)); }).join("")); },
      { act9: "car", tp: true, items: W.map(function (w, i) { return "k" + i; }), ans: ans, hint: "Tap a word <small>点一个词</small>", bad: function (i) { SFX.boing(); if (o.bad) o.bad(i); return shkc23("k" + i); }, good: function (i) { setG("its", ""); sparkle(X[i][0], X[i][1], true); SFX.pop(); return o.good ? o.good(i) : 300; }, onOk: o.onOk, ok: [key + "ok", ok, okzh], nos: W.map(function (w, i) { return i === ans ? null : no; }) }];
  }
  /* ---------- 6. the playground ---------- */
  var HX27 = [118, 300, 482];
  function bush27(x) { return '<path d="M' + (x - 72) + " 306 Q" + (x - 88) + " 262 " + (x - 52) + " 252 Q" + (x - 44) + " 218 " + (x - 6) + " 226 Q" + (x + 34) + " 212 " + (x + 46) + " 248 Q" + (x + 86) + " 258 " + (x + 72) + ' 306Z" fill="#3BA05A"' + s19("#1B5E34", 5) + '/><path d="M' + (x - 34) + " 266 q8 -10 16 0 M" + (x + 10) + " 250 q8 -10 16 0 M" + (x + 4) + ' 286 q8 -10 16 0" fill="none"' + s19("#1B5E34", 4) + "/>"; }
  function hid27(i, n) { var x = HX27[i], c = one27("child", i, { a: n ? "up" : "" }); return n ? bush27(x) + '<g class="pop">' + gAt(x, 318, 1.45, c) + "</g>" + gAt(x + 58, 172, 1, '<g class="pop"><circle r="21" fill="#fff"' + s19(K19, 4) + "/>" + tt9(n, 0, 10, 29, K19, 800) + "</g>") : '<g class="tap27" style="animation-delay:-' + i * 0.3 + 's">' + gAt(x, 304, 0.98, c) + "</g>" + bush27(x); }
  function cross27(q, cb) { // tap every plural noun in the sentence
    var U = base21(q), off = [], left = q.need.length; U.T.kind = "cross"; U.T.items = q.items; U.T.need = q.need; U.T.off = off;
    q.items.forEach(function (id, i) { var e = $(id); e.classList.add("grabT"); e.addEventListener("pointerdown", function (ev) {
      if (!U.ok() || off.indexOf(i) >= 0) return; ev.preventDefault(); U.stop();
      if (q.need.indexOf(i) < 0) { U.lock(); SFX.boing(); var ms = shkc23(id); U.no(q.nos[i], ms); return; }
      off.push(i); left--; R22.P[id].k = "pl"; e.querySelector("rect").setAttribute("fill", D27.more[2]); e.querySelector("rect").setAttribute("stroke", D27.more[1]); SFX.pop(); sparkle(R22.P[id].x, R22.y, true); if (!left) { U.lock(); later(function () { U.yes(cb); }, 500); }
    }); });
  }
  function act9Task(q, cb) { var a = q.act9; return a === "every" ? everyTask26(q, cb) : a === "cross" ? cross27(q, cb) : a === "track" ? trackTask23(q, cb) : a === "look" ? lookTask23(q, cb) : a === "pull" ? pullTask(q, cb) : a === "ord" ? ordTask21(q, cb) : carTask(q, cb); }
  /* ---------- 7. the aquarium ---------- */
  var NW27 = ["", "one", "two", "three", "four", "five"], FP27 = [[180, 140], [290, 190], [400, 146], [506, 190]];
  function fsh27(i, x, y, c) { return '<g class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g class="' + (c || "") + '">' + gAt(0, 0, 1.5, '<g class="walk16">' + fish16({ v: i }) + "</g>") + "</g></g>"; }
  function bowl27(i, full) { var x = 170 + i * 130; return '<path d="M' + (x - 30) + " 250 Q" + (x - 62) + " 282 " + (x - 36) + " 318 H" + (x + 36) + " Q" + (x + 62) + " 282 " + (x + 30) + ' 250Z" fill="#CDEEFF"' + s19("#fff", 5) + "/>" + (full ? gAt(x, 292, 1.15, '<g class="walk16">' + fish16({ v: i + 1 }) + "</g>") : '<path d="M' + (x - 42) + ' 284 q10 -8 20 0 t20 0 t20 0 t20 0" fill="none"' + s19("#6DC1F5", 4) + "/>"); }
  function cnt27(n) { setG("ui", '<g class="' + (n > 1 ? "pop" : "") + '">' + wc27("cn", NW27[n] + " fish", n > 1 ? "more" : "one", 300, 60, 38) + "</g>"); }
  var PT27 = [["A vowel changes.", "a → e"], ["The word changes more.", "abc → xyz"], ["Nothing changes.", "="]];
  function pre27(i, on) { return '<g transform="translate(' + (103 + i * 197) + ' 286)"><rect x="-94" y="-36" width="188" height="72" rx="14" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 4) + "/>" + tt9(["one new vowel", "new letters", "no change"][i], 0, 9, 26, K19, 800) + "</g>"; }
  /* ---------- 8. the meadow at night ---------- */
  function slp27(i) { return sheep16({ v: i }).replace(/<circle cx="28" cy="-46" r="4.6".*?<circle cx="39"[^>]*>/, '<path d="M24 -46 q4 4 8 0 M35 -46 q4 4 8 0" fill="none"' + s19("#fff", 2.6) + "/>"); }
  function flock27(n, s, g) { var h = "", i; for (i = 0; i < n; i++) h += gAt((i - (n - 1) / 2) * (g || 96), i % 2 ? -26 : 0, s || 1, slp27(i)) + gAt((i - (n - 1) / 2) * (g || 96) + 30, (i % 2 ? -26 : 0) - 62, 0.8, zz19(0, 0)); return h; }
  function pic3_27(i) { return '<g transform="translate(' + [98, 292, 494][i] + ' 200)"><rect x="-' + [80, 100, 88][i] + '" y="-66" width="' + [160, 200, 176][i] + '" height="132" rx="14" fill="#3A4696"' + s19("#fff", 5) + "/>" + '<path d="M-' + ([80, 100, 88][i] - 6) + " 34 H" + ([80, 100, 88][i] - 6) + ' V60 H-' + ([80, 100, 88][i] - 6) + 'Z" fill="#2F7A55"/>' + gAt(-4, 50, [1.05, 0.72, 0.9][i], flock27([1, 3, 2][i], 1, 88)) + "</g>"; }
  function cndl27(x, y, s) { return gAt(x, y, s || 1, '<rect x="-9" y="-56" width="18" height="56" rx="4" fill="#F2558A"' + s19("#8E1A4A", 4) + '/><path d="M-8 -14 L8 -24 M-8 -32 L8 -42"' + s19("#fff", 5) + '/><path d="M0 -58 V-70"' + s19(K19, 4) + "/>"); }
  /* ---------- 9. the door and the party ---------- */
  function big27(o, s) { return '<rect width="600" height="330" fill="#7A4FD0"/><path d="M0 0 H600 V330 H0Z" fill="none"' + s19("#3F2F73", 16) + '/><rect x="60" y="236" width="480" height="120" rx="12" fill="none"' + s19("#3F2F73", 7) + "/>" + gAt(300, 158, s || 2.6, sign27(o)); }
  function party27(h) { return hall27() + h; }
  function cake27(x, y, s) { return gAt(x, y, s || 1, cake20(1)); }
  function tbl27(x, h) { return gAt(x, 300, 1, '<path d="M-84 0 V-56 M84 0 V-56"' + s19("#5A3410", 9) + '/><rect x="-100" y="-68" width="200" height="16" rx="5" fill="#fff"' + s19("#8A5A20", 4) + "/>" + (h || "")); }
  function flour27(w) { return w + '<g fill="#fff"' + s19("#8FA4C4", 1.4) + '><path d="M-13 -34 q-4 -9 5 -9 q6 -7 11 1 q9 1 5 8 q4 8 -5 7 q-6 6 -10 0 q-8 1 -6 -7Z"/><path d="M-22 -82 q-2 -6 4 -6 q6 -2 6 4 q2 6 -5 6 q-6 2 -5 -4Z"/><path d="M2 -98 q-1 -6 6 -5 q8 -3 8 3 q0 5 -7 4 q-7 3 -7 -2Z"/></g>'; }
  function bow27() { return '<path d="M-4 0 q-14 -12 -16 0 q2 10 16 0 q14 10 16 0 q-2 -12 -16 0Z" fill="#E5335C"' + s19("#8E1A38", 2.4) + "/>"; }
  function PARTY27(key, P, K, en, zh, pic) { return [key, en, zh, function () { st26({ pic: party27("") .replace(/<rect x="172" y="88"[^>]*>(<text[^>]*>[^<]*<\/text>)/, "") + pic, cast: "" }); sen27(P, K, { y: 40, fs: 34 }); litS27(key, P); SFX.pop(); H9(key, 600); }]; }
  function gift27(id, x, c, k, i, on) { var T = [["a vowel", "changes"], ["the word", "changes more"], ["nothing", "changes"]][i]; return '<g transform="translate(' + x + ' 0)"><rect x="-90" y="172" width="180" height="138" rx="8" fill="' + (on ? "#FFE98A" : c) + '"' + s19(k, 5) + '/><rect x="-96" y="150" width="192" height="30" rx="7" fill="' + c + '"' + s19(k, 5) + '/><path d="M0 152 V178"' + s19("#fff", 14) + "/>" + rib27(0, 142, 0.9) + '<rect x="-80" y="194" width="160" height="96" rx="10" fill="#fff"' + s19(k, 3) + "/>" + tt9(T[0], 0, 234, 27, K19, 800) + tt9(T[1], 0, 268, i === 1 ? 24 : 27, K19, 800) + "</g>"; }
  var GF27 = [["#FF9FB5", "#8E1A38"], ["#9FD0FF", "#1D4F8F"], ["#A9E3BC", "#14603B"]];
  function GIFT27(key, a, b, hi, ans, en, zh, ok, okzh, nos) {
    var X = [102, 300, 498];
    return [key, en, zh, function () { st26({ pic: '<rect width="600" height="330" fill="#FFE3A8"/><rect y="284" width="600" height="46" fill="#D9855B"/><path d="M0 284 H600"' + s19("#8A3F1C", 5) + "/>", its: X.map(function (x, i) { return itm("p" + i, gift27("", x, GF27[i][0], GF27[i][1], i)); }).join(""), cast: S27(66, 136, 0.96, {}) }); setG("sb", wc27("wa", a, "one", 210, 72, 40) + arr27(330, 72, 0.9) + wc27("wb", b, "more", 466, 72, 40)); light20(key, { wa: a, wb: b }); },
      { act9: "car", tp: true, items: ["p0", "p1", "p2"], ans: ans, hint: "Tap a present <small>点一个礼物盒</small>", bad: function (i) { SFX.boing(); return shkc23("p" + i); }, good: function (i) { setG("sb", wc27("wa", a, "one", 210, 72, 40, hi && hi[0]) + arr27(330, 72, 0.9) + wc27("wb", b, "more", 466, 72, 40, hi && hi[1])); $("p" + i).firstChild.innerHTML = gift27("", X[i], GF27[i][0], GF27[i][1], i, 1); sparkle(X[i], 200, true); SFX.chime(); return 500; }, onOk: function () { light20(key + "ok", { wa: a, wb: b }); H9(key + "ok", 700); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- the rest ---------- */
  function mov27(k) {
    setG("grp", k === 0 ? gAt(300, 300, 1.6, side27("man", 0, { run: 1 })) : k === 1 ? gAt(300, 300, 1.9, '<g class="wb25">' + goose14(1) + "</g>") : gAt(290, 300, 1.7, '<g class="wb25">' + snake27({}) + "</g>")); (k === 0 ? SFX.stomp : k === 1 ? SFX.honk : SFX.boing)();
    setG("ui", '<g class="pop"><rect x="130" y="8" width="340" height="60" rx="20" fill="#fff"' + s19(K19, 5) + "/>" + tt9(["Run on the spot!", "Flap like a goose!", "Wiggle like S!"][k], 300, 49, 35, K19, 800) + "</g>");
  }
  function REST27(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      st26({ pic: scene20("park") }); mov27(0); saveAt(scene + 1); var my = run; DONE21 = false;
      function f(k) { return function () { if (my === run && !DONE21 && window.__key === key) mov27(k); }; }
      ["run", "flap", "wiggle"].forEach(function (w, i) { atW(key, w, f(i), 1, -400); });
      (function go(k, t) { later(function () { if (DONE21 || window.__key !== key) return; mov27(k); go((k + 1) % 3, 3600); }, t); })(0, (DUR[key] || 9000) + 1500);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE21 = true; mov27(2); setG("ui", ""); return 500; } }];
  }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("snk") : null; }
  function hero20() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="50 0 500 330">' + kill19(town27() + gAt(420, 318, 1.5, door27("", "#4FA3F0", "#1D4F8F", "", {})) + gAt(200, 312, 2.1, snake27({ face: "sad" }))) + "</svg></svg>"; }
