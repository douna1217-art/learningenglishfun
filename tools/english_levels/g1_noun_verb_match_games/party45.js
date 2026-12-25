  /* ---------- the party: ska. song_plain.mp3 (our own words and tune); BT45 seconds a beat, 4 beats of intro, 4 beats a line ---------- */
  var BT45 = 0.44, LS45 = [["frog", "hop", 1], ["frog", "hop", 3], ["cat", "run", 1], ["cat", "run", 3], ["Dad", "jump", 1], ["us", "jump", 3], ["monkey", "play", 1], ["all", "play", 9]];
  function dan45(w, x, y, s, b) { return gAt(x, y, s, '<g class="ska45' + (b ? " b" : "") + '">' + (/^(Dad|Kim|Mia|Ben)$/.test(w) ? person17(w, { arm: "up" }) : w === "S" ? snake27({ face: "o" }) : pic38(w, { arm: "up" })) + "</g>"); }
  function all45() { return dan45("Dad", 74, 294, 0.94) + dan45("Kim", 150, 300, 0.94, 1) + dan45("Mia", 442, 300, 0.94) + dan45("Ben", 518, 296, 0.94, 1) + gAt(300, 292, 1.06, mky45({ play: 1 })) + dan45("frog", 206, 322, 0.76) + dan45("pig", 396, 322, 0.76, 1) + dan45("S", 300, 328, 0.62); }
  function flr45() { return stg45({ open: 1, on: '<path d="M210 34 H390 L520 300 H80Z" fill="#5A34A0"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return R30(60 + i * 40, 300, 40, 14, 0, i % 2 ? "#FFFFFF" : "#1E1E30") + R30(60 + i * 40, 314, 40, 14, 0, i % 2 ? "#1E1E30" : "#FFFFFF"); }).join("") }); }
  // line q of the song: who is on the stage (S and the goose dance at the sides)
  function pan45(q) {
    if (q < 0 || q > 6) return all45(); var L = LS45[q], side = dan45("S", 84, 300, 0.9) + gAt(520, 300, 0.86, '<g class="ska45 b">' + goose18({}) + "</g>");
    if (L[0] === "monkey") return side + gAt(306, 292, 1.35, mky45({ play: 1 })); if (L[0] === "us") return side + ["Kim", "Mia", "Ben"].map(function (w, i) { return gAt(210 + i * 92, 294, 1, act45(w, "jump", { i: i })); }).join("");
    return side + gAt(304, 294, L[0] === "cat" && L[2] > 1 ? 0.86 : 1.12, grp45(L[0], L[1], L[2], { gap: 1.02 }));
  }
  function sng45(q) { var L = LS45[q], one = L[2] === 1, s = q === 4 ? { n: "He", v: "jump", vs: 1 } : q === 5 ? { n: "We", v: "jump" } : q === 7 ? { n: "We", v: "all play" } : q === 6 ? { n: "The monkey", v: "play", vs: 1 } : { n: (one ? "One " : "Three ") + L[0], ns: one ? 0 : 1, v: L[1], vs: one ? 1 : 0 }; s.end = "!"; return gAt(300, 66, 1, '<g class="pop28">' + snt45(s, { fs: 46 }) + "</g>"); }
  function mine17() { return null; }
  function photo17(id) { return photo25(id, (flr45() + all45()).replace(/ska45( b)?|bmp45/g, ""), "", 520); }
  function song37(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; grv45(-1); gtitle.innerHTML = "<b>🎷 The ska song</b><span>斯卡舞</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + flr45() + '</g><g id="ln">' + all45() + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎷 <b>Dance the ska!</b><small>原地跑，甩胳膊，一起跳！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) { var q = b < -0.15 ? -1 : Math.min(8, Math.floor((b + 0.15) / 4)); if (q === cur) return; cur = q; if (q < 0 || q > 7) { in28("ln", all45()); return in28("sgn", q < 0 ? "" : sng45(7).replace("pop28", "bobp34")); } in28("ln", pan45(q)); in28("sgn", sng45(q)); }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT45 - 4; if (!open) words(b); if (b > 34.8 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", all45()); note("🎷 Tap the stage to dance again! 点一点舞台，再跳一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the very last thing: a walkie-talkie on the finish card ---------- */
  function tzr45() { return '<div id="tz45" style="visibility:hidden"><svg viewBox="0 0 420 116" style="width:100%;max-width:420px;display:block;margin:6px auto 0">' + gAt(52, 108, 1, '<g class="crk45"><path d="M18 -70 V-102"' + s19("#1E2A4A", 9) + "/>" + R30(-28, -74, 56, 74, 10, "#3F8F6B", "#1E2A4A", 5) + R30(-17, -64, 34, 20, 4, "#DDF7E7", "#1E2A4A", 3) + '<path d="M-14 -32 H14 M-14 -23 H14 M-14 -14 H14"' + s19("#1E2A4A", 4) + "/></g>") + '<path d="M92 34 l14 -10 M94 50 h18"' + s19("#D92B1C", 5) + "/>" + gAt(266, 34, 1, R30(-142, -27, 284, 54, 14, "#fff", "#1E2A4A", 4) + tt9("She comes at five!", 0, 10, 28, K19, 800)) + tt9("Who is she?", 266, 100, 27, "#7A3FD0", 800) + "</svg></div>"; }
  function tz45() {
    grv45(-1); later(function () { var e = $("tz45"), h; if (!e) return; h = e.innerHTML; e.innerHTML = h; e.style.visibility = "visible"; var c = ac(), i; if (c && !FAST) for (i = 0; i < 9; i++) hit4(c, c.destination, c.currentTime + i * 0.07, "bandpass", 1800 + (i % 3) * 500, 0.06, 0.25); later(function () { say("tz1", function () { say("tz2"); }); }, T(800)); }, T(1400));
  }
  window.__party = function () { my17 = {}; end45(function () { __lefTest.startGame(4, 0); }); };
