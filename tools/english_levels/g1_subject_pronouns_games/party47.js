  /* ---------- the party: a twist. song_plain.mp3 (our own words and tune); BT47 seconds a beat, 4 beats of intro, 4 beats a line ---------- */
  var BT47 = 0.44, LS47 = ["I", "You", "He", "She", "It", "We", "They", "We all"], VB47 = "dance";
  function tw47(h, x, y, s, b) { return gAt(x, y, s, '<g class="twi47' + (b ? " b" : "") + '">' + h + "</g>"); }
  function all47() { return tw47(prs47("Dad", { arm: "up" }), 54, 296, 0.86) + tw47(prs47("Grandma", { arm: "up", jac: 1 }), 128, 302, 0.86, 1) + tw47(prs47("Kim", { arm: "up" }), 202, 306, 0.9) + tw47(you47(), 276, 308, 0.9, 1) + tw47(prs47("Mia", { arm: "up" }), 346, 306, 0.9) + tw47(prs47("Grandpa", { arm: "up" }), 416, 302, 0.86, 1) + tw47(mot47(), 520, 300, 0.74) + ["pig", "duck", "frog"].map(function (w, i) { return tw47(pic38(w, { arm: "up" }), 130 + i * 170, 328, 0.62, i % 2); }).join(""); }
  function flr47g() { var i, h = lit47(); for (i = 0; i < 15; i++) h += R30(i * 40, 282, 40, 24, 0, i % 2 ? "#FFFFFF" : "#1E1E30") + R30(i * 40, 306, 40, 24, 0, i % 2 ? "#1E1E30" : "#FFFFFF"); return h; }
  // line q of the song: exactly the ones who are sung about; the singer with the microphone stands at the side when the line needs a speaker
  function pan47(q) {
    var U = { arm: "up" }; if (q === 0) return tw47(spk47("Kim", "me"), 300, 300, 1.5); if (q === 1) return gAt(130, 300, 1.15, spk47("Kim", "you")) + tw47(you47(), 340, 300, 1.36);
    if (q === 2) return tw47(prs47("Grandpa", U), 300, 300, 1.5); if (q === 3) return tw47(prs47("Grandma", { arm: "up", jac: 1 }), 300, 300, 1.5); if (q === 4) return tw47(mot47(), 300, 300, 1.5);
    if (q === 5) return tw47(prs47("Mia", U), 180, 300, 1.36, 1) + tw47(spk47("Kim", ""), 300, 300, 1.36) + tw47(prs47("Ben", U), 420, 300, 1.36, 1); if (q === 6) return ["pig", "duck", "frog"].map(function (w, i) { return tw47(pic38(w, U), 170 + i * 130, 300, 1.3, i % 2); }).join(""); return all47();
  }
  function sng47(q) { var p = LS47[Math.min(7, q)], v = VB47 + (/^(He|She|It)$/.test(p) ? "s" : ""); return gAt(300, 48, 1, '<g class="pop28">' + (q > 6 ? snt47("We", "all " + VB47, { fs: 48, end: "!" }) : snt47(p, v, { fs: 48, end: "!" })) + "</g>"); }
  function mine17() { return null; }
  function photo17(id) { return photo25(id, (flr47g() + all47()).replace(/twi47( b)?/g, ""), "", 520); }
  function song37(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; gtitle.innerHTML = "<b>🎸 The twist song</b><span>扭扭舞</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + flr47g() + '</g><g id="ln">' + all47() + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎸 <b>Dance the twist!</b><small>扭扭腰，弯弯膝盖，一起跳！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) { var q = b < -0.15 ? -1 : Math.min(8, Math.floor((b + 0.15) / 4)); if (q === cur) return; cur = q; if (q < 0 || q > 7) { in28("ln", all47()); return in28("sgn", q < 0 ? "" : sng47(7).replace("pop28", "bobp34")); } in28("ln", pan47(q)); in28("sgn", sng47(q)); }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT47 - 4; if (!open) words(b); if (b > 34.8 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", all47()); note("🎸 Tap the stage to dance again! 点一点舞台，再跳一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the very last thing on the finish card: a new message and footprints ---------- */
  function tzr47() { var f = function (x, y, a) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')"><ellipse rx="7" ry="11" fill="#46258F"/><ellipse cy="16" rx="5" ry="5" fill="#46258F"/></g>'; }; return '<div id="tz47" style="visibility:hidden"><svg viewBox="0 0 420 130" style="width:100%;max-width:420px;display:block;margin:6px auto 0">' + gAt(48, 122, 0.74, '<g class="crk45">' + wtk47({ on: 1 }) + "</g>") + gAt(250, 34, 1, R30(-112, -27, 224, 54, 14, "#fff", "#1E2A4A", 4) + tt9("Follow him!", 0, 10, 30, K19, 800)) + [0, 1, 2, 3, 4, 5].map(function (i) { return f(150 + i * 32, i % 2 ? 84 : 104, 78); }).join("") + tt9("?", 372, 116, 60, "#D92B1C", 800) + "</svg></div>"; }
  function tz47() { later(function () { var e = $("tz47"), h; if (!e) return; h = e.innerHTML; e.innerHTML = h; e.style.visibility = "visible"; if (!FAST) SFX.krr47(); later(function () { say("tz1", function () { say("tz2"); }); }, T(900)); }, T(1400)); }
  window.__party = function () { my17 = {}; end47(function () { __lefTest.startGame(4, 0); }); };
