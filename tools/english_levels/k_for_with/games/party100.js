  /* ---------- between the games: Elephant is a little better, the trunk tries a note ---------- */
  function flw79(i, cb) { sick100(i + 1, cb); }
  /* ---------- the party ---------- */
  function lan100() { return '<path d="M-6 40 Q150 84 300 42 T606 42" fill="none"' + s19(K19, 4) + "/>" + [60, 140, 220, 380, 460, 540].map(function (x, i) { return gAt(x, [66, 74, 64, 38, 34, 42][i], 1, '<path d="M-13 -4 H13 L0 22Z" fill="' + ["#FFD23F", "#C2255C", "#6FC0F0"][i % 3] + '"' + s19(K19, 3.6) + "/>"); }).join(""); }
  function pro100(t) { return R30(0, 0, 600, 330, 0, "#FFE3B8") + '<path d="M0 100 H600 M0 170 H600 M0 234 H600"' + s19("#F7D09A", 5) + "/>" + R30(-6, 262, 612, 80, 0, "#C98A4B", K19, 5) + lan100(); }
  function end100(done) {
    run++; var my = run; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🎸 The get-well party!</b><span>康复舞会！</span>"; window.__p = function () { return { can: false, open: false, X: [], Y: [], O: [], st: 0 }; };
    world('<g pointer-events="none">' + pro100() + gAt(166, 306, 0.72, bed99({ red: 0, trunk: "up", face: "happy", mouse: 1, wave: 1 })) + gAt(384, 322, 0.9, fig99("bear", "wave", {})) + gAt(470, 322, 1.04, fig99("frog", "wave", {})) + gAt(548, 322, 1.02, fig99("duck", "wave", {})) + "</g>" + lay59(["st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！"); confetti(40); SFX.apl60(); say("g1", function () { if (my === run) later(function () { song100(done); }, T(300)); });
  }
  /* ---------- the song: highlife. song_plain.mp3 (our own words, beat and tune) ---------- */
  var SB100 = 0.36, IN100 = 4;
  function word100(b) { return b < 0 || b >= 48 ? "" : b < 6 ? "for1" : b < 11.6 ? "gift" : b < 17.8 ? "with1" : b < 23.6 ? "dance" : b < 26.8 ? "for2" : b < 29.4 ? "for3" : b < 35.6 ? "for4" : b < 38.8 ? "with2" : b < 41.4 ? "with3" : "all"; }
  function sgn100(i) { var w = i ? 206 : 186; return R30(-w / 2, -36, w, 72, 16, "#fff", C99[i], 7) + (i ? rin99(-54, 0, 0.62) : gAt(-50, 4, 0.62, rib99(-46, 0, 22, 0))) + tt9(["for", "with"][i], i ? 38 : 36, 15, 44, C99[i], 800); }
  function song100(done) {
    run++; var my = run, open = false, lz = 0, now = "-", fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎸 For you, with you!</b><span>康复舞会的歌</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + pro100() + lay59(["be", "gi", "d0", "d1", "d2", "tg"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🎸 <b>Sing for Elephant, and sing with Mouse!</b><small>跟着音乐一起唱，一起跳！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    function bed(up, w) { in28("be", '<g id="bd">' + bed99({ red: 0, trunk: up ? "up" : "down", face: "happy", mouse: 1, wave: w }) + "</g>"); mv73("bd", 160, 306, 0.72); }
    function trio(v) { ["bear", "frog", "duck"].forEach(function (w, i) { in28("d" + i, fig99(w, v, v === "stand" ? { still: 1 } : { t: v === "dance" ? 1.44 : 0.72, off: i * 0.3 })); }); }
    function set(k) {
      var i = k.slice(0, 4) === "with" ? 1 : k.slice(0, 3) === "for" ? 0 : -1; in28("tg", i < 0 ? "" : '<g class="pop69" style="transform-origin:300px 90px">' + gAt(330, 104, 1, sgn100(i)) + "</g>"); in28("gi", "");
      bed(k === "for4" || k === "all" || k === "dance" || k === "-", k === "for2" || k === "all" || k === "dance" || k === "with3");
      if (k === "gift") { trio("sing"); in28("gi", '<g class="hop97">' + gAt(372, 156, 1.3, tng80("drum", {})) + '</g><g class="hop97" style="animation-delay:-.18s">' + gAt(276, 166, 1.1, tng80("kite", {})) + "</g>"); }
      else if (k === "with1" || k === "with2") { in28("d0", duo99("bear", "duck", { t: 1.44 })); in28("d2", ""); in28("d1", fig99("frog", "dance", { t: 1.44 })); }
      else if (k === "with3") { in28("d0", duo99("bear", "frog", { t: 1.44 })); in28("d1", ""); in28("d2", fig99("duck", "dance", { t: 1.44 })); }
      else if (k === "for3") { trio("clap"); in28("d2", '<g class="hop97">' + fig99("duck", "wave", {}) + "</g>"); in28("gi", rib99(430, 210, 516, 224)); }
      else if (k === "for2") { trio("clap"); in28("gi", rib99(330, 200, 262, 206)); } else if (k === "for4") { trio("clap"); in28("gi", rib99(330, 180, 216, 172)); }
      else trio(k === "for1" ? "clap" : k === "" ? "stand" : "dance"); if (k === "for1") in28("gi", rib99(330, 180, 216, 172));
    }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB100 - IN100, t = Date.now(), k = word100(b);
      if (!open && t - lz > 30) { lz = t; if (k !== now) { if (k === "" && now !== "-" && now !== "") confetti(50); if (k || now === "-") { set(k || "-"); now = k; } } var u = Math.abs(Math.sin(b * 1.5708)), pr = now === "with1" || now === "with2" || now === "with3"; mv73("d0", pr ? 452 : 384, 322 - 8 * u, 0.9); mv73("d1", pr ? 296 : 470, 322 - 8 * (1 - u), 1.04); mv73("d2", 556, 322 - 8 * u, 1.02); }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function after() { open = true; in28("tg", ""); in28("gi", ""); trio("wave"); mv73("d0", 384, 322, 0.9); mv73("d1", 470, 322, 1.04); mv73("d2", 556, 322, 1.02); bed(1, 1); confetti(40); SFX.apl60(); note("🎸 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }
    function sing() { open = false; now = "-"; note(""); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.tap97(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the finish page: the next morning; where is Duck? ---------- */
  function mine17() { return null; }
  function dbd100(o) { o = o || {}; return R30(-92, -120, 22, 120, 8, "#A8653A", K19, 5) + R30(78, -76, 22, 76, 8, "#A8653A", K19, 5) + R30(-76, -44, 160, 30, 5, "#C98A4B", K19, 5) + '<path d="M-72 -44 Q-78 -84 -50 -84 H20 Q40 -84 34 -44Z" fill="#fff"' + s19(K19, 4.4) + "/>" + gAt(-16, 12, 1.15, '<g class="' + (o.hop ? "hop97" : "") + '">' + gAt(0, 0, 1, hed99("duck", { red: 1, sad: !o.ok, shut: o.shut }, 1)) + "</g>") + (o.book ? '<path d="M6 -84 Q20 -94 34 -82 Q48 -94 62 -84 V-40 H6Z" fill="#fff"' + s19(K19, 4) + '/><path d="M34 -82 V-44"' + s19(K19, 3) + "/>" : "") + '<path d="M-74 -46 Q0 -60 82 -48 V-14 H-74Z" fill="#8C5BC9"' + s19(K19, 5) + '/><circle cx="-40" cy="-32" r="7" fill="#FFD23F"/><circle cx="4" cy="-34" r="7" fill="#FFD23F"/><circle cx="48" cy="-32" r="7" fill="#FFD23F"/>'; }
  // half a page: up 1 the upper half of a picture, 0 the lower half
  function hlf100(x, y, r, up, h) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')"><svg x="-44" y="-30" width="88" height="60" viewBox="' + (up ? "-64 -128 128 74" : "-64 -58 128 74") + '"><rect x="-90" y="-200" width="200" height="300" fill="#fff"/>' + h + '</svg><rect x="-44" y="-30" width="88" height="60" fill="none"' + s19(K19, 4.4) + "/></g>"; }
  function fpc100(o) {
    var h, g = my17.gift || "kite", W = function (w, x, k) { return gAt(x, 312, k, fig99(w, "wave", {})); };
    if (o === 1) h = rom99({ t: "morning", h: gAt(220, 306, 1.5, dbd100({})) + gAt(440, 312, 0.95, boo102({ feather: 1 })) });
    else if (o === 2) h = rom99({ t: "morning", h: gAt(100, 300, 0.78, els100({ face: "happy" })) + gAt(286, 306, 1.08, dbd100({ ok: 1 })) + gAt(334, 262, 0.86, mos99({ wave: 1 })) + gAt(516, 316, 0.6, crt99({ steam: 2, lid: 0 })) + gAt(510, 176, 0.86, crd99("Duck")) + gAt(418, 320, 0.86, gft100(g, 1)) + gAt(418, 204, 0.62, crd99("Duck")) });
    else if (o === 3) h = rom99({ t: "morning", h: gAt(190, 306, 1.5, dbd100({ shut: 1, hop: 1 })) + gAt(256, 262, 0.72, bok102(0)) + gAt(404, 312, 0.95, boo102({ feather: 1 })) + [[0, "bear", 338, 60, -12], [0, "monkey", 452, 66, 8], [0, "frog", 548, 130, 14], [0, "rabbit", 352, 176, -8], [1, "carry", 462, 176, -10], [1, "dig", 532, 262, 12]].map(function (p) { return '<g transform="rotate(' + p[4] + " " + p[2] + " " + p[3] + ')">' + gAt(p[2], p[3], 0.56, hlf102(p[0], p[1], { still: 1 })) + "</g>"; }).join("") });
    else h = rom99({ t: "morning", h: gAt(130, 306, 1.1, els100({ face: "happy", trunk: "up" })) + gAt(236, 312, 1.2, mos99({ wave: 1 })) + W("bear", 330, 1) + W("frog", 430, 1.2) + gAt(530, 312, 1.1, sit46("cat", {})) });
    return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + h + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>";
  }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + fpc100(0) + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Where is Duck? Tap the picture! <small>小鸭去哪儿了？点一点图！</small></div>'; }
  function tz67() {
    var o = 0, mv = 0, my = run, fp = $("fp"); window.__fb = function () { return mv; }; window.__fo = function () { return o; };
    if (fp) fp.addEventListener("click", function () {
      if (mv || my !== run) return; hush(); mv = 1; o = (o + 1) % 4; fp.innerHTML = fpc100(o); later(function () { mv = 0; }, T(700)); var c = function (f) { return function () { if (my === run) f(); }; };
      if (o === 1) { SFX.ach99(0); later(function () { if (o === 1) say("z_sick"); }, T(900)); } else if (o === 2) { SFX.for99(); say("z_card", c(function () { if (o === 2) say("c_" + (my17.gift || "kite") + "_duck", c(function () { if (o === 2) { SFX.wit99(); say("z_with"); } })); })); } else if (o === 3) { SFX.ach99(0); later(function () { if (o === 3) { SFX.win100(); say("z_next"); } }, T(800)); } else { SFX.whoosh(); say("tz1"); }
    });
    say("tz1");
  }
  function her100() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(1.14)">' + rom99({ t: "night" }) + "</g>" + gAt(236, 356, 1.16, bed99({ red: 3, face: "", mouse: 1, mred: 1, wave: 1 })) + gAt(470, 366, 0.7, crt99({ lid: 1, steam: 3 })) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end100(function () { __lefTest.startGame(4, 0); }); };
