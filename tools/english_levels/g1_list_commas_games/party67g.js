  /* ---------- between the games: three short walks along the beach ---------- */
  var FL67 = [["To the zip line!", "去滑索那边！"], ["The wind!", "起风了！"], ["Back to the picnic!", "回去野餐！"]];
  function fly67(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var N = FL67[i], n = 0; gtitle.innerHTML = "<b>🏖️ " + N[0] + "</b><span>" + N[1] + "</span>"; world('<g pointer-events="none">' + bch67("") + "</g>" + lay59(["wd", "fr", "st"])); in28("st", bar67([4, 8, 12][i])); pn31("<b>Look and listen!</b>", N[1]); var end = wait60(2, cb); say("f" + (i + 1), end); if (i === 1) SFX.sld57();
    run37(T(3400), function (u) { var k = Math.floor(u * 12), x = mix47(-290, i === 1 ? 420 : 700, u), H = function (j) { return 304 - 9 * Math.abs(Math.sin(u * 19 + j * 1.2)); }, h = ""; if (k > n) { n = k; bz(900 + 120 * (k % 2), 0, 0.03, "sine", 0.1); }
      if (i === 0) { h = gAt(x, H(0), 0.94, fr59("Mia", { run: 1 })) + gAt(x + 90, H(1), 0.94, fr59("Ben", { run: 1 })); var y = H(2) - 100; h += gAt(x + 210, H(2), 0.94, bot67({ L: [-40, -108], R: [40, -108] })) + gAt(x + 210, y - 6, 0.62, row67(["bread", "corn", "soup"], 72)) + R30(x + 134, y - 8, 152, 8, 4, "#C98A45", "#5A3410", 4); }
      else if (i === 1) { in28("wd", [90, 140, 190, 236].map(function (y, q) { var z = ((u * 1500 + q * 210) % 800) - 120; return '<path d="M' + z.toFixed(0) + " " + y + ' q24 -12 48 0 t48 0" fill="none"' + s19("#fff", 7) + "/>"; }).join("")); h = '<g transform="translate(' + x.toFixed(1) + " " + H(0).toFixed(1) + ') rotate(7)">' + who67("Dino") + '</g><g transform="translate(' + (x + 130).toFixed(1) + " " + H(1).toFixed(1) + ') rotate(7)">' + mo28({ run: 1 }) + '<g transform="translate(-2 -88) rotate(' + (10 * Math.sin(u * 40)).toFixed(1) + ')">' + hat60() + "</g></g>"; }
      else h = gAt(x, H(0), 0.94, fr59("Mia", { run: 1 })) + gAt(x + 100, H(1), 0.94, mo28({ run: 1 }) + gAt(-2, -88, 1, hat60())) + gAt(x + 230, H(2), 0.94, dno67("run"));
      in28("fr", h); }, end);
  }
  /* ---------- the ending: the evening, the jellyfish goes home and lights the beach; then the party gets music, hats and friends ---------- */
  var PT67 = ["music", "hats", "friends"], CR67 = [["Mia", 118], ["Bolt", 214], ["Mo", 300], ["Ben", 386]];
  function end67g(done) {
    run++; var my = run, B = 1, st = 0, open = false, O = ["bucket"], X = [470], Y = [252], P = []; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🌅 The evening</b><span>傍晚的海滩</span>";
    function task(t, z) { var e = panel.querySelector(".task"); if (e) e.innerHTML = "<b>" + t + "</b><small>" + z + "</small>"; }
    world('<g id="bg" pointer-events="none"></g>' + lay59(["pc", "se"]) + '<g id="tp"></g>' + lay59(["fly", "fx", "st", "sf"])); in28("st", bar67(16)); pn31("<b>Tap the bucket!</b>", "水母想回家了！点一点水桶，送它回大海！");
    in28("bg", bch67("", { t: "eve" })); in28("pc", blk67(210, 296, 1) + [["Mia", 90], ["Kim", 170], ["Ben", 250], ["Mo", 330]].map(function (p) { return gAt(p[1], 282, 0.86, sit64(p[0], { f: "laugh" })); }).join("") + gAt(560, 306, 0.9, bot67({})) + gAt(470, 306, 1, bkt67({})));
    say("g0", function () { in28("tp", '<g id="e0" class="tapc">' + hitAt(470, 250, 116, 140) + "</g>"); ends37("e", 0, home); B = 0; say("g1"); });
    function home() {
      if (my !== run || locked() || B) return; B = 1; hush(); in28("tp", ""); SFX.whoosh(); var pl = blk67(210, 296, 1) + [["Mia", 90], ["Kim", 170], ["Ben", 250], ["Mo", 330]].map(function (p) { return gAt(p[1], 282, 0.86, sit64(p[0], { f: "laugh" })); }).join("");
      run37(T(620), function (v) { in28("pc", '<g transform="translate(' + mix47(470, 440, v).toFixed(1) + " " + mix47(306, 236, v).toFixed(1) + ") scale(" + mix47(1, 0.8, v).toFixed(2) + ')">' + bkt67({}) + "</g>" + pl + gAt(mix47(560, 486, v), mix47(306, 246, v), 0.86, bot67({ L: [-40, -78], R: [30, -18] }))); }, function () {
        run37(T(900), function (v) { in28("pc", '<g transform="translate(440 236) rotate(-60) scale(.8)">' + bkt67({ no: 1 }) + "</g>" + pl + gAt(486, 246, 0.86, bot67({ L: [-40, -50], R: [30, -18] }))); in28("fly", gAt(mix47(390, 300, v), mix47(190, 160, v) - 60 * Math.sin(v * 3.14), 0.7, jfs67({}))); }, function () {
          SFX.spl67(); in28("fly", gAt(300, 160, 0.6, jfs67({}))); later(function () { in28("fly", ""); in28("bg", nig67(glo67(300, 146, 0.42))); SFX.sqz33(); var n = 1; (function more() { if (n > 4) return; later(function () { n++; SFX.pop39(); in28("fly", [[300, 146, 0.42], [178, 166, 0.5], [424, 166, 0.5], [70, 150, 0.4], [534, 150, 0.4]].slice(0, n).map(function (p) { return glo67(p[0], p[1], p[2]); }).join("")); more(); }, T(380)); })(); say("g2", function () { in28("bg", nig67(glw67(0))); in28("fly", ""); later(pack, T(200)); }); }, T(400)); }); });
    }
    function sent() { var w = P.slice(), i; for (i = w.length; i < 3; i++) w.push("____"); in28("se", sg67(["We have", w[0], w[1], "and", w[2] + (P.length === 3 ? "!" : ".")], P.length === 3 ? { 1: 1, 2: 1 } : {}, 300, 66, { pop: P.length === 3 }).h); }
    function scene(b) { return (P.indexOf("music") >= 0 ? bnd67(b) : "") + CR67.map(function (p, i) { return gAt(p[1], 306, 0.94, who67(p[0], { up: 1, f: "laugh" }) + (P.indexOf("hats") >= 0 ? hed67(p[0], i) : p[0] === "Mo" ? "" : "")); }).join("") + (P.indexOf("friends") >= 0 ? [["Grandma", 34], ["Kim", 470], ["Dino", 556]].map(function (p, i) { return gAt(p[1], 306, 0.9, who67(p[0], { up: 1, f: "laugh" }) + (P.indexOf("hats") >= 0 ? hed67(p[0], i + 3) : "")); }).join("") : ""); }
    function pack() {
      st = 1; gtitle.innerHTML = "<b>🌙 The beach party</b><span>海滩派对</span>"; task("Tap all three things!", "派对还缺什么？三样都点一点！"); in28("bg", nig67(glw67(0))); in28("pc", ""); sent(); X = [104, 300, 496]; Y = [252, 252, 252]; O = PT67;
      in28("tp", PT67.map(function (t, i) { return '<g id="e' + i + '" class="tapc">' + gAt(X[i], Y[i], 1, R30(-82, -64, 164, 128, 14, "#FFFDF3", "#8A5628", 5) + (i === 0 ? gAt(-20, 24, 0.72, drm44()) + tt9("♪", 44, 6, 54, "#C2378A", 800) : i === 1 ? gAt(-30, 16, 1.2, hat60()) + gAt(34, 2, 1.1, hat60().replace(/#F2C45A/g, "#FF9BB3")) : gAt(-42, 26, 0.62, who67("Grandma")) + gAt(4, 26, 0.62, who67("Kim")) + gAt(46, 26, 0.6, who67("Dino"))) + tt9(t, 0, 54, 24, K19, 800)) + "</g>"; }).join("")); [0, 1, 2].forEach(function (i) { ends37("e", i, pick); }); B = 0; say("g3");
    }
    function pick(i) {
      if (my !== run || locked() || B || P.indexOf(PT67[i]) >= 0) return; B = 1; hush(); P.push(PT67[i]); in28("e" + i, ""); sent(); if (i === 0) SFX.fanfare(); else if (i === 1) SFX.pop39(); else SFX.cheer();
      if (P.length < 3) { say("p_" + PT67[i]); return later(function () { B = 0; }, T(250)); }
      in28("tp", ""); in28("pc", scene(0)); confetti(50); var ab = P.map(function (t) { return t.charAt(0); }).join(""); say("p_" + ab, function () { say("g4", function () { if (my !== run) return; open = true; nextBtn(function () { song67(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); });
    }
    window.__p = function () { var q = [0, 1, 2]; return { can: my === run && !open && !B && !locked(), open: open, X: X, Y: Y, O: O, st: st, P: P.length }; };
  }
  function bnd67(b) { return [0, 1, 2, 3].map(function (i) { return gAt([92, 226, 372, 508][i], 224 - 4 * Math.abs(Math.sin(b * 3.1416 + i)), 0.6, BND66[i](1)); }).join(""); }

  /* ---------- the song: a Charleston on the night beach, a clap at every comma. song_plain.mp3 (our own words and tune) ---------- */
  var BT67 = 0.29, IN67 = 8, LT67 = [0, 8, 16, 24, 32, 40, 48, 56], CL67 = [2, 4.5, 7, 15, 22.6, 23.3, 31.2, 47, 50, 52.5, 55, 64, 66];
  var LY67 = [[["Jelly", "fish", "and", "bread!"], { 0: 1, 1: 1 }], [["Clap your hands above your head!"], {}], [["Every comma gets a clap!"], {}], [["Come and dance and wave your cap!"], {}], [["Only two? No comma", "no!"], { 0: 1 }], [["Milk and cookies! Off we go!"], {}], [["Jelly", "fish", "and", "bread!"], { 0: 1, 1: 1 }], [["Dance until it\u2019s time for bed!"], {}]];
  function dnc67(b, t) { var L = ["Grandma", "Mia", "Bolt", "Mo", "Ben", "Dino", "Kim"], s = nig67(glw67(t)) + bnd67(b), o = 12 * Math.sin(b * 0.7854); return s + L.map(function (w, i) { return gAt(50 + i * 82 + o, i % 2 ? 300 : 314, 0.86, chd67(w, b, i, { up: b >= 7.8 && b < 15.6, wave: b >= 26.4 && b < 31.8 })); }).join(""); }
  function song67(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, lz = 0, lc = -9, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎺 Jellyfish Charleston</b><span>水母查尔斯顿舞</span>";
    world('<g class="tapc" id="swt"><g id="ln"></g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["sgn", "fx"])); panel.innerHTML = '<div class="q"><div class="task">🎺 <b>Sing, dance, and clap!</b><small>每个逗号拍一下手！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    function words(b) { var n = -1, i; if (b > -0.4 && b < 64) for (i = 0; i < 8; i++) if (b >= LT67[i] - 0.3) n = i; if (n !== cur) { cur = n; in28("sgn", n < 0 ? "" : sg67(LY67[n][0], LY67[n][1], 300, 48, { fs: 38, max: 584, pop: 1 }).h); } }
    function claps(b) { var c = -1, i; for (i = 0; i < CL67.length; i++) if (b >= CL67[i] && b < CL67[i] + 0.6) c = i; if (c !== lc) { lc = c; in28("fx", c < 0 ? "" : [[46, 116], [554, 116]].map(function (p) { return gAt(p[0], p[1], 1, '<g class="pop28"><path d="M-14 -20 L-22 -34 M0 -24 V-40 M14 -20 L22 -34"' + s19("#FFC93C", 7) + "/>" + gAt(0, 0, 0.62, com66(1)) + "</g>"); }).join("")); } }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT67 - IN67, t = Date.now(); if (!open && t - lz > 30) { lz = t; words(b); claps(b); in28("ln", dnc67(b, (b + 8) * BT67)); } if (b > 64 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; note(""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("fx", ""); in28("ln", dnc67(0, 0)); note("🎺 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.clp67(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: a photo of the own picnic (a tap: everybody waves) ---------- */
  function mine17() { return null; }
  function pho67(u) { var A = my17.food && my17.food.length ? my17.food : ["milk", "fish", "bread", "corn", "jelly"]; return bch67([["Mo", 150], ["Mia", 226], ["Kim", 374], ["Ben", 450]].map(function (p) { return gAt(p[1], 250, 0.9, u ? '<g class="hop65">' + sit64(p[0], { up: 1, f: "laugh" }) + "</g>" : sit64(p[0], {})); }).join("") + blk67(300, 294, 1) + bnk67(A, 300, 294, 1.08) + gAt(70, 306, 0.9, bot67(u ? { L: [-40, -84], R: [40, -84] } : {})) + gAt(534, 306, 0.9, who67("Dino", { up: u }))) + (u ? gAt(300, 150, 0.8, '<g class="hop65">' + jfs67({}) + "</g>") : ""); }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + pho67(0) + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Tap your picnic! <small>点一点你的野餐照片！</small></div>'; }
  function tz67() {
    var J = 0, fp = $("fp"); if (fp) fp.addEventListener("click", function () { J++; SFX.cheer(); SFX.spl67(); fp.innerHTML = pho67(1); }); window.__fb = function () { return J; };
    say("tz1");
  }
  function her67() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="translate(0 -4) scale(1 1.15)">' + bch67("") + "</g>" + gAt(300, 336, 1.15, blk67(0, 0, 1)) + gAt(96, 346, 1.2, fr59("Mia", { f: "o" })) + gAt(506, 346, 1.2, bot67({ L: [-40, -84], R: [40, -84] })) + gAt(300, 344, 1.75, bkt67({})) + gAt(190, 350, 0.95, fod67("bread")) + gAt(300, 54, 1, R30(-226, -34, 452, 68, 10, "#FFFDF3", "#8A5628", 5)) + gAt(300, 54, 1, sg67(["jelly", "fish", "and", "bread"], { 0: 0, 1: 0 }, 0, 0, { fs: 38 }).h) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end67g(function () { __lefTest.startGame(4, 0); }); };
