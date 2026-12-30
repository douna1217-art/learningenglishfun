  /* ---------- between the games: the lines in the barn fill with cards ---------- */
  function lin109(n, o) {
    var A = N109[0].concat(N109[1], N109[2], N109[3]).slice(0, n), s = "", y = n > 9 ? [92, 158, 224] : [104, 178, 252]; [0, 1, 2].forEach(function (k) { var L = A.slice(k * 4, k * 4 + 4); if (!L.length) return; s += '<path d="M20 ' + (y[k] - 34) + " Q240 " + (y[k] - 18) + " 480 " + (y[k] - 34) + '" fill="none"' + s19("#6E4A1E", 4) + "/>" + L.map(function (id, i) { return gAt(74 + i * 112, y[k] + 6, 0.98, car109(id)); }).join(""); });
    return brn105({}) + s + gAt(536, 316, 1.6, brd105("mom", o ? "sing" : "stand", { flip: 1 }));
  }
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var my = run, N = ["三张卡片写好了！", "六张卡片写好了！", "九张卡片写好了！"][i]; gtitle.innerHTML = "<b>💌 The bird post</b><span>" + N + "</span>";
    world('<g pointer-events="none"><g id="bg">' + lin109(3 * i) + "</g></g>" + lay59(["fx", "st"])); in28("st", bar69(3 * i + 3)); pn31("<b>Look and listen!</b>", N);
    later(function () { SFX.flp102(); in28("bg", lin109(3 * i + 3, 1)); SFX.cho102(); confetti(20); say("fin" + (i + 1), function () { later(cb, T(700)); }); }, T(900));
  }
  /* ---------- the party under the post office tree ---------- */
  function pro109(h) { return sky108("eve", { h: '<path d="M-6 44 Q150 96 330 60 T470 60" fill="none"' + s19("#6E4A1E", 4) + "/>" + [["two", 56], ["birds", 150], ["frog", 244]].map(function (q, i) { return gAt(q[1], [79, 92, 91][i], 0.62, car109(q[0])); }).join("") + gAt(NP108[0], NP108[1], 0.9, nst105({ tw: 3, h: gAt(0, 6, 1, bab105({ op: 1 })) })) + (h || "") }); }
  var CR109 = ["bear", "frog", "duck", "monkey"], XD109 = [62, 146, 450, 534];
  function frn109(w, v, o) { return w === "bear" || w === "frog" || w === "duck" ? fig99(w, v, o || {}) : act72(v, w, o || {}); }
  // a clarinet: black with silver keys, blown downwards
  function cla109() { return '<g transform="rotate(4)"><path d="M0 0 V66"' + s19(K19, 11) + '/><path d="M-6 62 H6 L12 78 H-12Z" fill="' + K19 + '"' + s19(K19, 3) + '/><path d="M-3 18 h7 M-3 30 h7 M-3 42 h7 M-3 54 h7"' + s19("#D7DEE8", 4) + "/></g>"; }
  // Bear plays: the mouthpiece in the mouth, both paws on the keys
  function bcl109() { return fig99("bear", "hold", { still: 1 }) + gAt(0, -90, 0.98, cla109()) + [[-12, -55], [11, -42]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="12" ry="9" fill="#B9773D"' + s19("#5F3A14", 4) + "/>"; }).join(""); }
  function end109(done) {
    run++; var my = run; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🎶 The bird post party!</b><span>小鸟邮局派对！</span>"; window.__p = function () { return { can: false, open: false, X: [], Y: [], O: [], st: 0 }; };
    world('<g pointer-events="none">' + pro109() + CR109.map(function (w, i) { return gAt(XD109[i], 320, 1, frn109(w, "wave", { off: i * 0.3 })); }).join("") + gAt(300, 316, 1.4, brd105("mom", "stand", {})) + "</g>" + lay59(["st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！"); confetti(40); SFX.apl60(); say("g1", function () { if (my === run) later(function () { song109(done); }, T(300)); });
  }
  /* ---------- the song: klezmer with clarinet and claps. song_plain.mp3 (our own words, beat and tune); the lines start at these beats ---------- */
  var SB109 = 0.36, IN109 = 4, SL109 = [0, 7.6, 15, 23.6, 31.5, 35.6, 39.6, 47];
  function song109(done) {
    run++; var my = run, open = false, lz = 0, now = -9, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎶 Who goes first?</b><span>小鸟邮局派对的歌</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + pro109() + lay59(["mi", "d0", "d1", "d2", "d3"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🎶 <b>Sing and dance with us!</b><small>跟着音乐一起唱，一起跳！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200));
    function sen(L) { return '<g class="pop69" style="transform-origin:300px 180px">' + gAt(300, 176, 1, (function (h) { var W = lin108.W.reduce(function (a, b) { return a + b; }, 0) + 74; return R30(-W / 2, -40, W, 66, 12, "#FFFDF4", K19, 5) + h; })(lin108(L, 0, 9, 46))) + "</g>"; }
    function set(l) {
      CR109.forEach(function (w, i) { in28("d" + i, w === "bear" ? bcl109() : frn109(w, l === 1 || l === 3 || l === 5 ? "wave" : "clap", { off: i * 0.18 })); });
      var DR = [["the", 1], ["dog", 0], ["runs.", 0]];
      in28("mi", l === 0 ? gAt(300, 314, 0.8, drm109("dog", { go: 1 })) + gAt(212, 314, 0.62, drm109("the", { go: 1 })) + gAt(384, 314, 0.62, drm109("runs", { go: 1 })) : l === 1 ? gAt(300, 314, 1, drm109("the", { go: 1, c: 1, hat: 1 })) : l === 2 ? sen(DR) + gAt(300, 314, 1, '<g class="trv109"><g class="flp109">' + one109("dog", "run") + "</g></g>") : l === 3 ? '<g class="pop69" style="transform-origin:300px 230px">' + gAt(300, 232, 1.3, big108("T")) + "</g>" : l === 4 ? gAt(300, 314, 1, drm109("birds", { go: 1 })) : l === 5 ? gAt(300, 314, 1, drm109("birds", { go: 1, c: 1, hat: 1 })) : l === 6 || l === 7 ? sen([["birds", 1], ["sing.", 0]]) + gAt(300, 312, 0.94, act109("birds")) : gAt(300, 314, 1.4, brd105("mom", "sing", {})));
    }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB109 - IN109, t = Date.now(), l = -1, i; for (i = 0; i < 8; i++) if (b >= SL109[i]) l = i;
      if (!open && t - lz > 30) { lz = t; if (l !== now) { if (l === 6) confetti(50); set(l); now = l; } var u = Math.abs(Math.sin(b * 1.5708)); CR109.forEach(function (w, i) { mv73("d" + i, XD109[i], 320 - 9 * (i % 2 ? 1 - u : u), 1); }); }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function after() { open = true; set(-1); CR109.forEach(function (w, i) { mv73("d" + i, XD109[i], 320, 1); }); confetti(40); SFX.apl60(); note("🎶 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }
    function sing() { open = false; now = -9; note(""); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.tap97(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the finish page: the barn door, the birds make a heart, one more card under the tree ---------- */
  function mine17() { return null; }
  function bcd109(c, off) { return brd105("blue", "fly", { off: off }) + '<path d="M0 14 V30"' + s19("#6E4A1E", 3) + "/>" + R30(-31, 26, 62, 54, 7, "#fff", K19, 4) + txt80(c, 0, 71, 50, C108); }
  function hrt109() { var s = "", i, L = "TBRFTRTFDTBRFTDBTR"; var P = [], d = [0], n = 18, j, x, y, t; for (i = 0; i <= 400; i++) { t = i / 400 * 6.2832; x = 268 / 16 * 16 * Math.pow(Math.sin(t), 3) + 300; y = 138 - 8.8 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); P.push([x, y]); if (i) d.push(d[i - 1] + Math.hypot(x - P[i - 1][0], y - P[i - 1][1])); } for (i = 0; i < n; i++) { for (j = 0; d[j] < d[400] * i / n; j++); s += gAt(P[j][0] - 2, P[j][1] - 6, 0.56, bcd109(L.charAt(i), i * 0.17)); } return s; }
  // the card of the next level (kg17/tall.js)
  var GI109g = "#FFC21F";
  function gI109g(x, y, z, o) {
    o = o || {}; var h = z * 0.72 * (o.k || 1), b = z * 0.17, w = z * 0.13, e = w / 2, d = "M" + x + " " + (y - e) + " V" + (y - h + e) + " M" + (x - b) + " " + (y - e) + " H" + (x + b) + " M" + (x - b) + " " + (y - h + e) + " H" + (x + b);
    return '<path d="' + d + '" fill="none"' + s19(o.p ? K19 : o.c || K19, o.p || o.c ? w : w + z * 0.1) + "/>" + (o.p || o.c ? "" : '<path d="' + d + '" fill="none"' + s19(GI109g, w) + "/>");
  }
  function cro109g(t, x, y, z, c) { var p = x, s = "", i, w; for (i = 0; i < t.length; i++) { w = wd108(t[i], z) * 1.12; if (t[i] !== " ") s += '<g transform="translate(' + (p + w / 2) + " " + (y + [0, -4, 3, -2, 5][(i * 3 + t.length) % 5]) + ") rotate(" + [-9, 7, -4, 10, -7][(i * 2 + t.length) % 5] + ')">' + txt80(t[i], 0, 0, z, c).replace("/text>", "/text>").replace("<text", '<text stroke="' + c + '" stroke-width="2.4" stroke-linejoin="round"') + "</g>"; else w = z * 0.42; p += w; } cro109g.end = p; return s; }
  function crd109g(o) {
    o = o || {}; var c = "#6B3A1C", s = '<path d="M-200 -72 L-120 -80 L30 -76 L196 -82 L202 10 L198 78 L60 74 L-90 80 L-202 74 L-196 0Z" fill="#FFFDF4"' + s19(K19, 5) + "/>" + cro109g("The cat and", -178, -14, 46, c), x = cro109g.end + 34;
    crd109g.I = [x, -10]; s += (o.no ? "" : gI109g(x, -10, 58, { k: o.k, c: o.gold ? 0 : c })) + cro109g("wait on the hill.", -180, 46, 37, c);
    return s + (o.sig ? gAt(166, 54, 0.9, paw105(1, c)) : '<g transform="translate(166 46) rotate(14)">' + paw105(0.62, "#A5774C") + "</g>") + '<path d="M-214 -40 q14 -14 22 0 t-4 26 t10 18" fill="none"' + s19("#E5324E", 4) + "/>";
  }
  function fpc109(o) {
    var h; if (o === 0) h = R30(0, 0, 600, 330, 0, "#FFC98A") + '<path d="M-4 262 Q300 246 604 262 V334 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + "/>" + brn76(300, 292, 1.75, { open: 0 }) + gAt(80, 316, 1.3, frn109("bear", "wave", {})) + gAt(530, 316, 1.4, brd105("mom", "stand", { flip: 1 }));
    else if (o === 1) h = R30(0, 0, 600, 330, 0, "#FFA65C") + R30(0, 0, 600, 120, 0, "#FF9350") + '<path d="M-4 308 Q300 290 604 308 V334 H-4Z" fill="#6FA85A"' + s19("#3F6E33", 5) + "/>" + hrt109() + gAt(300, 170, 0.45, own109(my17.card || ["dog", "runs", "star"], 1));
    else if (o === 2) h = sky108("eve", { h: gAt(404, 138, 1, nst105({ tw: 3, h: gAt(0, 6, 1, bab105({})) })) + gAt(80, 318, 1.2, frn109("duck", "point", {}) || "") + gAt(292, 262, 0.62, crd109g({})) });
    else h = R30(0, 0, 600, 330, 0, "#A9DC7E") + [[40, 40], [560, 60], [70, 300], [520, 296], [300, 20]].map(function (p) { return '<path d="M' + (p[0] - 12) + " " + p[1] + " l6 -18 l6 18 l8 -14 l4 16" + '" fill="none"' + s19("#4C9A3A", 5) + "/>"; }).join("") + '<g transform="rotate(-3 300 165)">' + gAt(300, 165, 1.26, crd109g({})) + "</g>";
    return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + h + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>";
  }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + fpc109(0) + "</g>"; }
  function tzr67() { return '<div id="tzt" style="font-weight:800;margin-top:4px">Tap the barn door! <small>点一点谷仓的门！</small></div>'; }
  function tz67() {
    var o = 0, mv = 0, my = run, fp = $("fp"); window.__fb = function () { return mv; }; window.__fo = function () { return o; };
    if (fp) fp.addEventListener("click", function () {
      if (mv || my !== run) return; hush(); mv = 1; o = (o + 1) % 4; if ($("tzt")) $("tzt").innerHTML = o ? "Tap the picture! <small>点一点图片！</small>" : "Tap the barn door! <small>点一点谷仓的门！</small>"; fp.innerHTML = fpc109(o); later(function () { mv = 0; }, T(700));
      if (o === 1) { SFX.dor105(); SFX.apl60(); say("z_fly"); } else if (o === 2) { SFX.flp102(); say("z_card"); } else if (o === 3) { SFX.win102(); say("z_next"); } else say("tz1");
    });
    say("tz1");
  }
  function her109() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(1.14)">' + brn105({ door: 1 }) + "</g>" + gAt(392, 176, 1, crd108(1, 1, { str: 40 })) + gAt(112, 362, 1.28, drm109("the", { c: 1, hat: 1 })) + gAt(330, 362, 1.6, brd105("mom", "stand", {})) + gAt(390, 284, 0.9, fth108("brown", { p: 1 })) + gAt(520, 360, 1.25, fig99("frog", "wave", { still: 1 })) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end109(function () { __lefTest.startGame(4, 0); }); };
