  /* ---------- between the games: the sky of the story goes on, morning, noon, sunset, night ---------- */
  var FL83 = [["Noon!", "太阳升得高高的，木偶剧场开门了！"], ["Here comes the dog!", "太阳下山了，小狗来送信！"], ["Off to the park!", "天黑了，大家一起去公园！"]];
  function flw83c(u) { return sky82("noon", 600, 330, 214) + gAt(446, 316, 1, svw83(-150, -170, 300, 170, '<g transform="translate(-150 -170) scale(.5)">' + thf83(psk83(0) + [0, 1].map(function (s) { var W = 262 * (1 - u); return R30(s ? 520 - W : 0, 0, W, 176, 0, "#D9334F", K19, 4); }).join("")) + "</g>", "-150 -170 300 170")) + gAt(80, 318, 0.96, wal83("run", "monkey")) + gAt(170, 318, 0.86, per80("rabbit", "wave", {})) + gAt(254, 318, 1.05, dck62({})); }
  function flw79(i, cb) {
    run++; var my = run; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var N = FL83[i], end = wait60(2, function () { cb(); }); gtitle.innerHTML = "<b>" + N[0] + "</b><span>" + N[1] + "</span>"; world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["fx", "st"])); in28("st", bar69([3, 6, 9][i])); pn31("<b>Look and listen!</b>", N[1]); say("f" + (i + 1), end);
    if (i === 0) { run37(T(1500), function (u) { var a = -0.9 + 0.9 * es39(u); in28("bg", R30(0, 0, 600, 330, 0, "#8FD6FA") + sun82(180 + 190 * Math.sin(a) + 40, 200 - 130 * Math.cos(a), 34) + '<path d="M0 224 Q150 196 300 214 T600 206 V340 H0Z" fill="#7CC95E"' + s19("#4C9A3A", 5) + "/>"); }, function () { SFX.bel57(0.3); in28("bg", flw83c(0)); run37(T(900), function (u) { if (Math.floor(u * 12) !== flw79.k) { flw79.k = Math.floor(u * 12); in28("bg", flw83c(es39(u))); } }, function () { later(end, T(900)); }); }); }
    else if (i === 1) { in28("bg", set83() + gAt(120, 252, 1, mbx82({}))); SFX.wof45(); in28("fx", '<g id="dd">' + dog83(0, 1) + '<g transform="translate(-14 -58)"><path d="M-22 -14 H22 V14 H-22Z" fill="#fff"' + s19(K19, 4) + '/><path d="M-22 -14 L0 4 L22 -14" fill="none"' + s19(K19, 3.4) + "/></g></g>"); run37(T(2600), function (u) { mv73("dd", mix47(-120, 380, u), 324, 1.2); }, function () { var d = $("dd"); if (d) d.innerHTML = d.innerHTML.replace(/class="lg21[^"]*"/g, ""); later(end, T(300)); }); }
    else { in28("bg", prk82("night", { eyes: 0, notab: 1 })); SFX.cri62(); in28("fx", '<g id="dd">' + gAt(0, 0, 0.86, wal83("run", "monkey", { t: 0.8 })) + gAt(-90, 0, 0.8, per80("rabbit", "run", { bare: 1, t: 0.8 })) + gAt(-176, 0, 1, dck62({})) + gAt(-260, 0, 0.86, qud46("dog", { run: 1, collar: "#E5324E" })) + "</g>"); run37(T(4600), function (u) { mv73("dd", mix47(60, 640, u), 322, 1); }, function () { later(end, T(300)); }); }
  }
  /* ---------- the party in the dark park ---------- */
  function par83(v) { return prk82("night", { eyes: 2, cake: 1, lamps: 3, tab2: 0 }); }
  function end83(done) {
    run++; var my = run, open = false; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🥁 The owl party!</b><span>猫头鹰的派对开始啦！</span>"; world('<g pointer-events="none">' + par83() + "</g>" + lay59(["ck", "st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！");
    in28("ck", gAt(60, 322, 0.94, wal83("clap", "monkey")) + gAt(142, 322, 0.9, per80("rabbit", "wave", {})) + gAt(222, 324, 0.96, owl82({ hat: 1, wave: 1 })) + gAt(404, 322, 1.1, dck62({ laugh: 1 })) + gAt(478, 322, 0.94, who68("dog", {})) + gAt(552, 322, 0.76, ber82("stand", { face: "yum" }))); mus83(3, 16); confetti(40);
    say("g1", function () { if (my !== run) return; open = true; nextBtn(function () { song83(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); });
    window.__p = function () { return { can: false, open: open, X: [], Y: [], O: [], st: 0 }; };
  }
  /* ---------- the song: a bhangra with a big drum and claps. song_plain.mp3 (our own words, beat and tune) ---------- */
  var SB83 = 0.36, IN83 = 4, SA83 = [["where", "park"], ["when", "night"], ["where", "park"], ["when", "night"]];
  function song83(done) {
    run++; var my = run, open = false, lz = 0, now = "", fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🥁 Tell Me Where, Tell Me When!</b><span>大鼓舞</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none"><g id="bg"></g>' + lay59(["tg", "ow", "k0", "k1", "k2", "k3", "dm"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🥁 <b>Dance with Little Owl!</b><small>举起双手，跟着大鼓一起跳！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    // both arms up, the shoulders bounce
    function crew() { return [["k0", 70, gAt(0, 0, 0.98, per80("monkey", "dance", { bare: 1, t: 0.72 }))], ["k1", 180, gAt(0, 0, 0.92, per80("rabbit", "dance", { bare: 1, t: 0.72 }))], ["k2", 424, gAt(0, 0, 1.2, dck62({ laugh: 1 }))], ["k3", 524, gAt(0, 0, 0.8, ber82("stand", { L: [-54, -100], R: [54, -100], face: "yum" }))]]; }
    var CR = crew();
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB83 - IN83, t = Date.now(), v = Math.floor(b / 8), q = b >= 0 && b < 32 ? SA83[v] : null, a = q && b - v * 8 >= 3.9, k = b < 0 ? "in" : q ? v + (a ? "a" : "q") : "end";
      if (!open && t - lz > 30) {
        lz = t; if (k !== now) {
          now = k; if (k === "in") { in28("bg", par83()); CR.forEach(function (c) { in28(c[0], c[2]); }); in28("dm", gAt(300, 326, 1, tng80("drum"))); in28("ow", owl82({ fly: 1, hat: 1 })); in28("tg", ""); }
          if (q) { in28("tg", '<g class="pop69" style="transform-origin:300px 116px">' + (a ? gAt(300, 118, 1.5, pic82(q[1], 1, { c: "#FFE14D" })) : R30(196, 80, 208, 74, 20, "#fff", CO83[q[0]], 7) + tt9(WQ83[q[0]], 300, 132, 46, CO83[q[0]], 800)) + "</g>"); if (a) confetti(10); }
          else if (k === "end") { confetti(50); in28("tg", '<g class="pop69" style="transform-origin:300px 116px">' + gAt(206, 118, 1.34, pic82("park", 1, { c: "#FFE14D" })) + gAt(394, 118, 1.34, pic82("night", 1, { c: "#FFE14D" })) + "</g>"); }
        }
        var h = Math.abs(Math.sin(b * 3.1416)); mv73("dm", 0, 0, 1); mv73("dm", 300 * 0.06 * h * -1, 326 * 0.06 * h * -1, 1 + 0.06 * h);
        CR.forEach(function (c, i) { mv73(c[0], c[1] + 10 * Math.sin(b * 1.5708), 322 - 16 * Math.abs(Math.sin(b * 1.5708 + (i % 2) * 1.5708)), 1, 5 * Math.sin(b * 3.1416)); });
        // Little Owl flies past the moon, again and again
        var f = (b + 4) / 24 % 1, up = f < 0.5; mv73("ow", up ? mix47(90, 510, f * 2) : mix47(510, 90, f * 2 - 1), 76 + 12 * Math.sin(b * 1.2), 0.8, 5 * Math.sin(b * 1.5708));
      }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function clear() { ["ow", "tg", "k0", "k1", "k2", "k3", "dm"].forEach(function (k) { in28(k, ""); mv73(k, 0, 0, 1); }); }
    // the last picture: morning, all have gone home, Owl sleeps in the tree, a feather comes down
    function after() { open = true; clear(); in28("bg", bye83(1)); in28("tg", '<g id="fe">' + fth82(0, 0, 0, 1.1) + "</g>"); run37(T(4200), function (u) { mv73("fe", 230 + 26 * Math.sin(u * 12), mix47(150, 296, u), 1, 40 * Math.sin(u * 12)); }); say("n_owl", function () { if (my !== run || !open) return; in28("bg", bye83(0)); SFX.snr64(); note("🥁 Tap the stage to sing again! 点一点舞台，再唱一遍！"); window.__bow = 1; }); }
    function sing() { open = false; now = ""; window.__bow = 0; note(""); clear(); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  function bye83(e) { return prk82("morning", { eyes: e, tab2: 0 }) + (e ? "" : zzz83(172, 150, "#5A3410")) + gAt(330, 246, 0.6, thi82("balloon")); }
  function mine17() { return null; }
  function pho17(u) { return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + (u === 1 ? par83() + gAt(120, 322, 1, per80("rabbit", "wave", {})) + gAt(216, 324, 1, owl82({ hat: 1, wave: 1 })) + gAt(410, 322, 1.2, dck62({ laugh: 1 })) + gAt(524, 322, 0.84, ber82("stand", { L: [-54, -100], R: [54, -100], face: "yum" })) : bye83(0) + fth82(238, 288, 60, 1.1)) + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>"; }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + pho17() + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Tap the tree! <small>点一点大树！</small></div>'; }
  function tz67() { var J = 0, fp = $("fp"); if (fp) fp.addEventListener("click", function () { var w = J++ % 2; hush(); fp.innerHTML = pho17(w ? 0 : 1); if (w) say("n_owl"); else { SFX.bnd83(); say("o_hi"); } }); window.__fb = function () { return J; }; say("tz1"); }
  function her83() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + sky82("morning", 600, 375, 250) + gAt(300, 130, 1.24, crd82(0, 0, { eye: 72 })) + gAt(108, 366, 1.3, ber82("stand", { face: "o", R: [58, -110] })) + gAt(330, 366, 1.3, per80("monkey", "point", { bare: 1 })) + gAt(496, 366, 1.8, dck62({})) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end83(function () { __lefTest.startGame(4, 0); }); };
