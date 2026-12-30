  /* ---------- between the games: the key, the camera, the photo ---------- */
  var FL91 = [["The elevator works!", "小熊玩具拿着电梯钥匙！"], ["A camera!", "楼上有一台照相机！"], ["Who walks there?", "照片里有三个纸箱在走！"]];
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var N = FL91[i], end = wait60(2, function () { cb(); }); gtitle.innerHTML = "<b>" + N[0] + "</b><span>" + N[1] + "</span>"; world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["fx", "st"])); in28("st", bar69([3, 6, 9][i])); pn31("<b>Look and listen!</b>", N[1]); say("f" + (i + 1), end);
    if (i === 0) {
      var pan = function (on) { return R30(0, 0, 600, 340, 0, "#FFE3C2") + R30(200, -10, 330, 360, 0, "#46506E", K19, 6) + R30(222, 40, 286, 300, 0, on ? "#FFD23F" : "#6B7388", K19, 5) + (on ? "" : '<path d="M365 42 V338"' + s19(K19, 6) + "/>") + R30(60, 110, 104, 130, 10, "#C9D2E3", K19, 5) + '<circle cx="112" cy="144" r="15" fill="' + (on ? "#5DDC7A" : "#E5324E") + '"' + s19(K19, 4) + '/><circle cx="112" cy="196" r="13" fill="#1E2A4A"/>' + R30(108, 196, 8, 24, 2, "#1E2A4A"); };
      in28("bg", pan(0)); in28("fx", '<g id="ty">' + toy90("teddy") + '</g><g id="ke">' + key91() + "</g>"); mv73("ty", 300, 316, 2.6); mv73("ke", 362, 240, 2.2); run37(T(1300), function (u) { u = es39(u); mv73("ke", mix47(362, 112, u), mix47(240, 196, u) - 50 * Math.sin(u * 3.14), 2.2, 90 * u); }, function () { SFX.tap91(); run37(T(400), function (u) { mv73("ke", 112, 196, 2.2, 90 - 90 * u); }, function () { SFX.bel57(0.25); SFX.chime(); in28("bg", pan(1)); later(end, T(700)); }); });
    } else if (i === 1) {
      in28("bg", R30(0, 0, 600, 270, 0, "#FFE3C2") + R30(0, 262, 600, 80, 0, "#D9A06A", "#8A5628", 5) + gAt(420, 316, 1, con90("tub", "")) + gAt(120, 190, 1, "")); in28("fx", '<g id="dd">' + act72("run", "rabbit", { bare: 1, t: 0.7 }) + '</g><g id="ca">' + cam91() + "</g>"); SFX.stp61 && SFX.stp61(); run37(T(1700), function (u) { var x = mix47(-90, 170, es39(u)); mv73("dd", x, 318, 1.05); mv73("ca", x + 66, 300 - 6 * Math.abs(Math.sin(u * 20)), 1); }, function () { SFX.tap91(); mv73("ca", 236, 318, 1.2); SFX.cam91(); in28("fx", gAt(170, 318, 1.05, act72("clap", "rabbit", { bare: 1 })) + gAt(250, 318, 1.2, cam91())); later(end, T(700)); });
    } else {
      in28("bg", shp90({ t: "eve", L: LL91 })); in28("fx", '<g id="dd">' + ["m", "d", "u"].map(function (f, j) { return gAt(-j * 150, 0, [0.95, 0.85, 0.7][j], box90({ feet: f, walk: 1, c: j, s: ["ball", "star", "car"][j] })); }).join("") + "</g>" + '<g id="rb">' + act72("run", "rabbit", { bare: 1, t: 0.6 }) + "</g>"); SFX.gig55(); run37(T(2700), function (u) { mv73("dd", mix47(240, 760, u), 318, 1); mv73("rb", mix47(-160, 240, u), 320, 1); }, function () { later(end, T(200)); });
    }
  }
  /* ---------- the party: the box in the middle of the full shop ---------- */
  function shf91() { return shp90({ t: "eve", L: ["robot", "teddy", "ball", "duck", "star", "", "", "", ""] }); }
  function end91(done) {
    run++; var my = run; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>📦 The box party!</b><span>纸箱舞会！</span>"; world('<g pointer-events="none">' + shf91() + bgb91() + bgf91(0) + "</g>" + lay59(["ck", "st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！");
    in28("ck", FR91.map(function (w, i) { return gAt(FX91[i], 322, 1, w === "monkey" || w === "rabbit" ? fri91(w, "wave") : fri91(w, 1)); }).join("")); confetti(40); SFX.apl60();
    window.__p = function () { return { can: false, open: false, X: [], Y: [], O: [], st: 0 }; }; say("g1", function () { if (my !== run) return; later(function () { song91(done); }, T(300)); });
  }
  /* ---------- the song: salsa with piano and congas. song_plain.mp3 (our own words, beat and tune) ---------- */
  var SB91 = 0.35, IN91 = 4, SA91 = ["in", "out", "in", "out", "in", "out"];
  function sgn91(k) { return R30(-92, -34, 184, 68, 16, "#fff", CO91[k], 7) + tt9(k === "in" ? "in" : "out of", 0, 16, 46, CO91[k], 800); }
  // Bear plays two congas, foot at (0, 0)
  function cga91(b) {
    var h = Math.floor(b * 2) % 2, C = WHO72.bear, P = [-20, 20].map(function (x, i) { return [x, h === i ? -46 : -62]; });
    return gAt(0, -4, 0.84, act72("stand", "bear", { bare: 1, still: 1 })) + [-20, 20].map(function (x, i) { return '<path d="M' + (x - 16) + " -42 Q" + (x - 22) + " -20 " + (x - 11) + " 4 H" + (x + 11) + " Q" + (x + 22) + " -20 " + (x + 16) + ' -42Z" fill="' + (i ? "#E5324E" : "#2FA8A0") + '"' + s19(K19, 3.6) + '/><ellipse cx="' + x + '" cy="-42" rx="17" ry="6" fill="#FFF3DC"' + s19(K19, 3.6) + "/>"; }).join("")
      + P.map(function (p, i) { var d = '<path d="M' + (i ? 13 : -13) + " -58 Q" + (i ? 32 : -32) + " -62 " + p[0] + " " + p[1] + '" fill="none"'; return d + s19(C.k || "#4A2A14", 13) + "/>" + d + s19("#8A5A3C", 7) + "/>" + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#8A5A3C"' + s19(C.k || "#4A2A14", 3) + "/>"; }).join("");
  }
  // Duck looks away from Bear in the middle
  function sfr91(w, v) { return w === "duck" ? '<g transform="scale(-1 1)">' + fri91(w, v) + "</g>" : fri91(w, v); }
  function song91(done) {
    run++; var my = run, open = false, lz = 0, now = "", ch = -1, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎹 In the Box!</b><span>纸箱萨尔萨</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + shf91() + '<g id="bb">' + bgb91() + "</g>" + lay59(["b0", "b1", "b2", "b3", "bf", "f0", "f1", "f2", "f3", "cg", "tg"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🎹 <b>Dance with the box!</b><small>跟着音乐一起跳！in 就蹲下，out of 就跳起来！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    var I = -1, t0 = 0, V = [0, 0, 0, 0];
    function set(q) { I = q; FR91.forEach(function (w, i) { in28("b" + i, q ? sfr91(w) : ""); in28("f" + i, q ? "" : w === "monkey" || w === "rabbit" ? sfr91(w, "dance") : sfr91(w, 1)); }); in28("bf", bgf91(q ? 4 : 0)); }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB91 - IN91, t = Date.now(), v = Math.floor(b / 8), q = b >= 0 && b < 48 ? SA91[v] : null, k = b < 0 ? "0" : q ? v + q : "end";
      if (!open && t - lz > 30) {
        lz = t; if (k !== now) { now = k; t0 = b; if (!q) { if (I !== 0) set(0); in28("tg", ""); if (k === "end") confetti(50); } else { set(q === "in" ? 1 : 0); q === "in" ? 0 : confetti(10); in28("tg", '<g class="pop69" style="transform-origin:300px 56px">' + gAt(300, 62, 1, sgn91(q)) + "</g>"); } }
        // everybody jumps over the rim in the first beat of the line, then dances on the beat
        var j = Math.max(0, Math.min(1, (b - t0) / 1.1)), n3 = v === 4 && b - 32 >= 3.6 ? Math.floor(Math.min(2, (b - 35.6) / 1.2)) : -1;
        FR91.forEach(function (w, i) { var beat = Math.abs(Math.sin(b * 1.5708 + (i % 2) * 1.5708)), up = (1 - j) * 60, x = FX91[i] + (I ? 5 : 9) * Math.sin(b * 1.5708); if (I) mv73("b" + i, x, yin91(w) - up - (n3 === i ? 40 : 12) * beat, 1, 5 * Math.sin(b * 3.1416)); else mv73("f" + i, x, 322 - (b > 0 ? up : 0) - 14 * beat, 1, 5 * Math.sin(b * 3.1416)); });
        mv73("bf", 0, 0, 1); var c = Math.floor(b * 2); if (c !== ch) { ch = c; in28("cg", gAt(300, 324, 1, cga91(Math.abs(b)))); }
      }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function after() { open = true; set(0); in28("tg", ""); FR91.forEach(function (w, i) { mv73("f" + i, FX91[i], 322, 1); in28("f" + i, w === "monkey" || w === "rabbit" ? sfr91(w, "wave") : sfr91(w, 1)); }); confetti(40); SFX.apl60(); note("🎹 Tap the stage to sing again! 点一点舞台，再唱一遍！"); window.__bow = 1; }
    function sing() { open = false; now = ""; window.__bow = 0; note(""); I = -1; in28("tg", ""); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.tap91(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the finish page: the next morning; the box with two long white feet stands in the shop window ---------- */
  function mine17() { return null; }
  function bel91(on) { return '<g class="' + (on ? "sng12" : "") + '"><path d="M0 -20 V-6"' + s19(K19, 5) + '/><path d="M-20 20 Q-14 14 -14 2 Q-14 -10 0 -10 Q14 -10 14 2 Q14 14 20 20Z" fill="#FFD23F"' + s19(K19, 4) + '/><circle cy="24" r="5" fill="#E5324E"' + s19(K19, 3) + "/></g>"; }
  // o: 1 = Rabbit is out of the box, the door is open
  function fpc91(o) {
    return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + R30(0, 0, 600, 330, 0, "#FFE3A3") + R30(0, 268, 600, 70, 0, "#E9C48A", "#B98F4E", 4) + R30(16, 26, 372, 244, 10, "#C93A4C", K19, 6) + R30(32, 62, 340, 196, 6, "#CFE9FB", K19, 5) + tt9("TOY SHOP", 202, 54, 26, "#fff", 800)
      + svw91(35, 65, 334, 190, R30(0, 0, 352, 190, 0, "#FFF1CF") + R30(0, 150, 352, 50, 0, "#D9A06A", "#8A5628", 4) + R30(12, 22, 84, 122, 4, "#46506E", K19, 4) + R30(22, 36, 64, 106, 2, "#FFD23F", K19, 3.6) + gAt(284, 184, 0.72, con90("pot", ""))
        + shl90(110, 34, 0.01 + 220, ["", "", ""]) + [0, 1, 2].map(function (i) { return gAt(142 + i * 76, 74, 0.52, pht91(R3A[i], "ok")); }).join("")
        + (o ? gAt(186, 188, 0.86, box90({ lid: "open", feet: "", nohole: 1 })) : gAt(186, 188, 0.86, box90({ lid: "shut", feet: "r" }))), "0 0 334 190") + '<path d="M32 62 H372 V258 H32Z" fill="none"' + s19(K19, 5) + "/>"
      + R30(402, 92, 104, 178, 6, o ? "#FFF1CF" : "#2F7FD9", K19, 6) + (o ? '<path d="M402 92 L384 104 V286 L402 270Z" fill="#2F7FD9"' + s19(K19, 5) + "/>" : R30(418, 108, 72, 76, 4, "#CFE9FB", K19, 4) + '<circle cx="492" cy="198" r="6" fill="#FFD23F"' + s19(K19, 3) + "/>") + gAt(454, 66, 0.9, bel91(o))
      + (o ? '<g class="pop69" style="transform-origin:446px 266px">' + gAt(446, 268, 1, act72("wave", "rabbit", { bare: 1 })) + "</g>" + (o === 2 ? "" : "") : "") + '<g class="' + (o ? "hop91" : "") + '">' + gAt(o ? 516 : 452, 318, 1.02, kdf91(0)) + gAt(o ? 560 : 518, 322, 0.94, kdf91(1)) + "</g>" + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>";
  }
  // a child from behind: it looks at the door
  function kdf91(b) { return '<path d="M-8 -34 V-5 M8 -34 V-5"' + s19(K19, 14) + '/><path d="M-8 -34 V-7 M8 -34 V-7"' + s19(b ? "#3E5C99" : "#F6C9A0", 8) + '/><path d="M-15 0 h13 M3 0 h13"' + s19(K19, 10) + '/><path d="M-17 -70 Q0 -78 17 -70 L' + (b ? "17 -30 H-17Z" : "25 -28 H-25Z") + '" fill="' + (b ? "#5DB85C" : "#FF7A9A") + '"' + s19(K19, 4) + '/><circle cy="-88" r="20" fill="#F6C9A0"' + s19(K19, 4) + '/><path d="M-21 -84 Q-24 -112 0 -112 Q24 -112 21 -84 Q14 -72 0 -72 Q-14 -72 -21 -84Z" fill="' + (b ? "#2E2320" : "#8A4B1E") + '"' + s19(K19, 4) + "/>" + (b ? "" : '<path d="M-20 -96 l-14 -6 M20 -96 l14 -6"' + s19("#8A4B1E", 13) + '/><circle cx="-24" cy="-98" r="4" fill="#E5324E"/><circle cx="24" cy="-98" r="4" fill="#E5324E"/>'); }
  function pho17() { return fpc91(0); }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + pho17() + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Good morning! Tap the box! <small>早上好！点一点纸箱！</small></div>'; }
  function tz67() {
    var o = 0, J = 0, my = run, fp = $("fp"); window.__fb = function () { return J; }; window.__fo = function () { return o; };
    if (fp) fp.addEventListener("click", function () { hush(); J++; o = o ? 0 : 1; fp.innerHTML = fpc91(o); if (o) { SFX.pop91(); later(function () { if (o) { SFX.bel57(); } }, T(500)); say("z_out"); } else { SFX.plp91(); say("z_in"); } });
    say("tz1", function () { if (my !== run || J) return; say("tz2", function () { if (J) return; say("tz3", function () { if (J) return; say("tz4"); }); }); });
  }
  function her91() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + '<g transform="translate(0 0) scale(1.14)">' + shp90({ t: "eve", L: ["robot", "teddy", "ball", "duck", "star", "", "", "", ""] }) + "</g>" + gAt(128, 364, 1.36, box90({ lid: "open", feet: "m", c: 0, s: "ball", dy: 26, h: gAt(-8, 0, 1, hed91("monkey")) })) + gAt(330, 366, 1.2, box90({ feet: "d", c: 1, eye: 1 })) + gAt(500, 366, 1.05, box90({ lid: "open", feet: "u", c: 2, s: "car", dy: 26, h: hed91("mouse") })) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end91(function () { __lefTest.startGame(4, 0); }); };
