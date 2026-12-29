  /* ---------- between the games: the way of the wool ---------- */
  var FL88 = [["Off we go!", "羊毛装上雪橇，出发去长颈鹿家！"], ["A knitting machine!", "山洞那边有一台织布机！"], ["The long scarf!", "长围巾织好了，去找长颈鹿！"]];
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var N = FL88[i], end = wait60(2, function () { cb(); }); gtitle.innerHTML = "<b>" + N[0] + "</b><span>" + N[1] + "</span>"; world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["fx", "st"])); in28("st", bar69([3, 6, 9][i])); pn31("<b>Look and listen!</b>", N[1]); say("f" + (i + 1), end);
    if (i === 0) { in28("bg", rdg88() + '<path d="M-10 300 H610 V340 H-10Z" fill="#fff"' + s19("#8FA9CC", 5) + "/>"); in28("fx", gAt(400, 306, 1, sle88({}).replace(gAt(-64, -24, 0.7, bsk88()), "")) + '<g id="wk">' + bsk88() + "</g>"); run37(T(1500), function (u) { mv73("wk", mix47(120, 336, es39(u)), mix47(306, 282, u) - 110 * Math.sin(u * 3.14), mix47(1.1, 0.7, u)); }, function () { SFX.pop39(); in28("fx", '<g id="gs">' + gAt(0, 306, 1, sle88({})) + "</g>"); SFX.whoosh(); run37(T(1300), function (u) { mv73("gs", mix47(400, 760, u * u), 0, 1); }, end); }); }
    else if (i === 1) { in28("bg", mch88(1) + R30(-4, 222, 610, 114, 0, "#C98A5A", "#8A5628", 5)); in28("fx", gAt(203, 121, 1, '<circle r="66" fill="#fff"' + s19("#FFC93C", 8) + "/>" + '<g class="whl70">' + wol88(0, 2.6) + "</g>") + '<g id="dd">' + gAt(0, 0, 0.94, act72("run", "monkey", { bare: 1, t: 0.7 })) + gAt(-90, 2, 0.84, ber82("stand", { face: "o" })) + "</g>"); SFX.cla88(); run37(T(1700), function (u) { mv73("dd", mix47(-40, 330, es39(u)), 320, 1); }, function () { SFX.cla88(); in28("dd", gAt(0, 0, 0.94, act72("wave", "monkey", { bare: 1 })) + gAt(-90, 2, 0.84, ber82("stand", { L: [-54, -98], face: "yum" }))); later(end, T(900)); }); }
    else { in28("bg", yrd88({ house: [430, 124, 168], tree: undefined })); in28("fx", '<g id="dd">' + [0, 1, 2].map(function (j) { return gAt(-80 - j * 103, -50, 0.9, stp88(["car", "nose", "boat"][j])); }).join("") + gAt(0, 0, 0.94, act72("run", "monkey", { bare: 1, t: 0.7 })) + gAt(-346, 0, 0.94, act72("run", "rabbit", { bare: 1, t: 0.7 })) + "</g>"); SFX.whoosh(); run37(T(2800), function (u) { mv73("dd", mix47(-20, 420, u), 322, 1); }, function () { later(end, T(200)); }); }
  }
  /* ---------- the party in Giraffe's high, warm house, everybody in socks ---------- */
  function dgi88(f) { return gir88({ face: f || "happy", L: ST88 }) + gsx88(); }
  function dkc88() { return dck62({ laugh: 1 }) + dks88(); }
  function dks88() { return [-7, 9].map(function (x) { return '<path d="M' + (x - 5) + " -14 H" + (x + 5) + " V-5 Q" + (x + 11) + " -4 " + (x + 9) + " 3 H" + (x - 11) + " Q" + (x - 12) + " -5 " + (x - 5) + ' -6Z" fill="#2F7FD9"' + s19(K19, 2.6) + '/><path d="M' + (x - 3) + ' -9 h7"' + s19("#fff", 3) + "/>"; }).join(""); }
  function end88(done) {
    run++; var my = run, open = false; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🧦 The sock party!</b><span>长颈鹿家的袜子舞会！</span>"; world('<g pointer-events="none">' + trm88() + "</g>" + lay59(["ck", "st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！");
    in28("ck", gAt(286, 322, GK88, dgi88()) + gAt(70, 322, 1, sox88(per80("monkey", "wave", {}), 4)) + gAt(160, 322, 1, sox88(per80("rabbit", "wave", {}), 3)) + gAt(424, 318, 1.12, dkc88()) + gAt(540, 322, 0.86, brs88(ber82("stand", { L: [-54, -98], R: [54, -98], face: "yum" }), 0))); confetti(40); SFX.apl60();
    say("g1", function () { if (my !== run) return; say("n_gir", function () { if (my !== run) return; open = true; nextBtn(function () { song88(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); });
    window.__p = function () { return { can: false, open: open, X: [], Y: [], O: [], st: 0 }; };
  }
  /* ---------- the song: zydeco with accordion and washboard. song_plain.mp3 (our own words, beat and tune) ---------- */
  var SB88 = 0.36, IN88 = 4, SA88 = [["why", "snow"], ["how", "scarf"], ["why", "snow"], ["how", "scarf"]];
  function wdp88(w) { return w === "scarf" ? gAt(0, 0, 1, R30(-92, -52, 184, 104, 16, "#fff", CO88.how, 7) + [0, 1, 2].map(function (i) { return gAt(-52 + i * 52, 0, 1, '<g transform="rotate(90)">' + str88([0, 1, 4][i], 84, 50) + "</g>"); }).join("")) : R30(-92, -52, 184, 104, 16, "#7DB7E8", CO88.why, 7) + '<path d="M-88 48 Q-60 -10 -20 6 Q10 -34 44 -6 Q80 -10 88 48Z" fill="#fff"/>' + [[-60, -30], [-20, -32], [66, -34]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#fff"/>'; }).join("") + '<path d="M-52 -2 L-20 -30 L14 0" fill="#B9483A"' + s19(K19, 5) + '/><path d="M-60 48 V6 Q-30 -8 -8 2 Q10 -8 30 4 V48Z" fill="#fff"/>'; }
  // the accordion of Rabbit and the washboard of Monkey
  function acn88(u) { var w = 20 + 12 * u; return '<path d="M' + -w + " -17 L" + -w * 0.66 + " -13 L" + -w * 0.33 + " -17 L0 -13 L" + w * 0.33 + " -17 L" + w * 0.66 + " -13 L" + w + " -17 V17 L" + w * 0.66 + " 13 L" + w * 0.33 + " 17 L0 13 L" + -w * 0.33 + " 17 L" + -w * 0.66 + " 13 L" + -w + ' 17Z" fill="#fff"' + s19(K19, 3.4) + "/>" + R30(-w - 13, -20, 14, 40, 4, "#E5324E", K19, 3.6) + R30(w - 1, -20, 14, 40, 4, "#E5324E", K19, 3.6); }
  function song88(done) {
    run++; var my = run, open = false, lz = 0, now = "", af = -1, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🪗 Why, Oh Why?</b><span>袜子舞曲</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none"><g id="bg"></g>' + lay59(["gd", "k0", "k1", "k2", "k3", "ac", "tg"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🪗 <b>Dance in your socks!</b><small>穿着袜子，跟着手风琴一起跳！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    var CR = [["k0", 62, sox88(per80("monkey", "dance", { bare: 1, t: 0.72 }), 4)], ["k1", 160, sox88(per80("rabbit", "stand", {}), 3)], ["k2", 424, gAt(0, 0, 1.12, dkc88())], ["k3", 540, gAt(0, 0, 0.82, brs88(ber82("stand", { L: [-54, -100], R: [54, -100], face: "yum" }), 0))]];
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB88 - IN88, t = Date.now(), v = Math.floor(b / 8), q = b >= 0 && b < 32 ? SA88[v] : null, a = q && b - v * 8 >= 3.9, k = b < 0 ? "in" : q ? v + (a ? "a" : "q") : "end";
      if (!open && t - lz > 30) {
        lz = t; if (k !== now) {
          now = k; if (k === "in") { in28("bg", trm88()); in28("gd", dgi88("laugh")); CR.forEach(function (c) { in28(c[0], c[2]); }); in28("tg", ""); }
          if (q) { in28("tg", '<g class="pop69" style="transform-origin:498px 100px">' + (a ? gAt(498, 100, 0.98, wdp88(q[1])) : R30(408, 60, 180, 80, 20, "#fff", CO88[q[0]], 7) + tt9(WQ88[q[0]], 498, 117, 48, CO88[q[0]], 800)) + "</g>"); if (a) confetti(10); }
          else if (k === "end") { confetti(50); in28("tg", '<g class="pop69" style="transform-origin:498px 100px">' + gAt(498, 100, 0.98, wdp88("scarf")) + "</g>"); }
        }
        var h = Math.abs(Math.sin(b * 3.1416)); mv73("gd", 286, 322, GK88, 2 * Math.sin(b * 1.5708)); CR.forEach(function (c, i) { mv73(c[0], c[1] + 9 * Math.sin(b * 1.5708), 322 - 14 * Math.abs(Math.sin(b * 1.5708 + (i % 2) * 1.5708)), 1, 5 * Math.sin(b * 3.1416)); });
        var y = 322 - 14 * Math.abs(Math.sin(b * 1.5708 + 1.5708)), z = Math.round(h * 4); if (z !== af) { af = z; in28("ac", '<g id="aa">' + acn88(z / 4) + [-1, 1].map(function (d) { return '<circle cx="' + d * (26 + 3 * z) + '" cy="2" r="6" fill="#fff"' + s19("#6B5F58", 2.8) + "/>"; }).join("") + "</g>"); } mv73("aa", 160 + 9 * Math.sin(b * 1.5708), y - 44, 0.9, 5 * Math.sin(b * 3.1416));
      }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function clear() { ["tg", "gd", "k0", "k1", "k2", "k3", "ac"].forEach(function (k) { in28(k, ""); mv73(k, 0, 0, 1); }); af = -1; }
    // the last picture: night, everybody sleeps, the stripes of light in the window
    function after() { open = true; in28("tg", ""); in28("ac", ""); in28("gd", dgi88("happy")); mv73("gd", 286, 322, GK88); in28("fx", ""); confetti(40); SFX.apl60(); [["k0", per80("monkey", "wave", {}), 4], ["k1", per80("rabbit", "wave", {}), 3]].forEach(function (q) { in28(q[0], sox88(q[1], q[2])); }); CR.forEach(function (c) { mv73(c[0], c[1], 322, 1); }); note("🪗 Tap the stage to sing again! 点一点舞台，再唱一遍！"); window.__bow = 1; }
    function sing() { open = false; now = ""; window.__bow = 0; note(""); clear(); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the finish page: the next morning the socks are back, but thick; in every sock there is an apple ---------- */
  var FX88 = [["s", 0], ["s", 3], ["s", 1], ["m", 2]];
  function mine17() { return null; }
  function fpc88(O) { return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + R30(0, 0, 600, 330, 0, "#CFE6F7") + '<path d="M0 250 Q150 226 300 244 T600 236 V330 H0Z" fill="#fff"' + s19("#A9BCD6", 4) + "/>" + '<path d="M-10 26 Q300 48 610 26"' + s19(K19, 7) + ' fill="none"/>' + FX88.map(function (f, i) { var x = 78 + i * 148, op = O[i], m = f[0] === "m"; return (m ? '<path d="M' + (x - 6) + ' 36 V96"' + s19(K19, 4) + "/>" + (op ? gAt(x - 4, 106, 1.5, mou88()) : "") : "") + gAt(x - (m ? 6 : 10), m ? 92 : 42, m ? 2.5 : 2, m ? mit86(f[1]) : sok86(f[1], 1, { full: !op })) + '<path d="M' + (x - (m ? 6 : 10)) + ' 26 v22"' + s19(K19, 13) + '/><path d="M' + (x - (m ? 6 : 10)) + ' 26 v22"' + s19("#E0A555", 7) + "/>" + (!m && op ? '<g class="pop69" style="transform-origin:' + (x + 4) + 'px 276px">' + gAt(x + 4, 274, 1.05, thi86("apple")) + "</g>" : ""); }).join("") + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>"; }
  function mou88() { return '<g class="bob6v"><path d="M22 6 Q38 -6 36 -28" fill="none"' + s19("#6B5F58", 10) + '/><path d="M22 6 Q38 -6 36 -28" fill="none"' + s19("#D9D3CE", 5) + '/><circle cx="-20" cy="-34" r="14" fill="#D9D3CE"' + s19("#6B5F58", 3) + '/><circle cx="20" cy="-34" r="14" fill="#D9D3CE"' + s19("#6B5F58", 3) + '/><circle cx="-20" cy="-34" r="7" fill="#F4B6C4"/><circle cx="20" cy="-34" r="7" fill="#F4B6C4"/><path d="M-24 12 V-16 Q-22 -38 0 -38 Q22 -38 24 -16 V12Z" fill="#D9D3CE"' + s19("#6B5F58", 3) + '/><circle cx="-8" cy="-18" r="3.600" fill="#1E2A4A"/><circle cx="8" cy="-18" r="3.600" fill="#1E2A4A"/><ellipse cy="-9" rx="4.500" ry="3.400" fill="#E5637A"/><path d="M-6 -4 q6 6 12 0" fill="none"' + s19("#1E2A4A", 2.4) + "/></g>"; }
  function pho17() { return fpc88([0, 0, 0, 0]); }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + pho17() + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">The socks are back! Tap the socks! <small>袜子都回来了！点一点袜子！</small></div>'; }
  function tz67() {
    var O = [0, 0, 0, 0], J = 0, fp = $("fp"); window.__fb = function () { return J; }; window.__fo = function () { return O; };
    if (fp) fp.addEventListener("click", function (e) {
      var s = fp.ownerSVGElement.getBoundingClientRect(), i = Math.max(0, Math.min(3, Math.floor((e.clientX - s.left) / s.width * 4))); hush(); J++; if (O[i]) { if (O[0] + O[1] + O[2] + O[3] === 4) O = [0, 0, 0, 0]; else i = O.indexOf(0); } O[i] = 1; fp.innerHTML = fpc88(O); SFX.pop39(); SFX.not88(i);
      var all = O.indexOf(0) < 0; if (i === 3) { SFX.squeak(); if (all) say("z_all"); } else say("z_ap", function () { if (all && O.indexOf(0) < 0) say("z_all"); });
    }); say("tz1");
  }
  function her88() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + '<g transform="translate(0 0) scale(1.14)">' + str86({ L: ["s0", "", "m0", "", "s3", "", "", "s5"] }) + "</g>" + gAt(330, 520, 1.35, nek86(270, { sock: 2, face: "sorry" })) + gAt(100, 368, 1.3, per80("monkey", "point", { bare: 1 })) + gAt(220, 368, 1.05, ber82("stand", { face: "o", R: [58, -104] })) + gAt(540, 366, 1.7, '<g transform="scale(-1 1)">' + dck62({}) + "</g>") + "</g></svg>"; }
  window.__party = function () { my17 = {}; end88(function () { __lefTest.startGame(4, 0); }); };
