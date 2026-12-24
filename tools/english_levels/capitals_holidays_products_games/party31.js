  /* ---------- the party: rock and roll with a lion dance drum. song_plain.mp3 (our own words and tune); BT31 seconds a beat, 4 beats of intro, 8 beats a line ---------- */
  var BT31 = 0.42;
  function mine17() { return full31(); }
  function jv31(x, h, s, d, y) { return at28(x, '<g class="jiv31" style="animation-delay:-' + (d || 0) + 's">' + h + "</g>", s || 1, y || 316); }
  function bo31(o) { o = o || {}; o.still = 1; return boom31(o); }
  function ni31(m, o) { o = o || {}; o.mf = m.mf; o.still = 1; return nian31(o); }
  function photo17(id) { var m = full31(); return photo25(id, ny31({}) + at28(420, ni31(m, { arm: "wave" }), 1.05, 318) + at28(250, bo31({ arm: "up" }), 1.2, 318) + at28(110, opk31(m), 0.95, 316) + at28(520, mo28({ still: 1 }), 1.1, 322) + at28(330, drum31({ c: m.drm }), 0.7, 326), "", 520); }
  var LY31 = [
    [[["Halloween!", "pro"], ["Labor", "pro2"], ["Day!", "pro2"]], function (m, h) { return (h ? labor31() : hallow31()) + jv31(180, bo31({ arm: "up", face: h ? "" : "o" }), 1.25, 0) + jv31(410, ni31(m, { arm: "up" }), 1, 0.2); }],
    [[["Capital", ""], ["letters", ""], ["lead", ""], ["the", ""], ["way!", ""]], function (m, h) { return ny31({}) + jv31(92, mo28({ still: 1 }), 1.25, 0.1) + jv31(212, bo31({ arm: "up" }), 1.2, 0) + jv31(390, ni31(m, { arm: h ? "wave" : "up" }), 0.98, 0.2) + at28(524, drum31({ c: m.drm }), 1.15, 322); }],
    [[["Crunchy", "pro"], ["Cloud!", "pro"], ["What", ""], ["a", ""], ["name!", ""]], function (m) { return shop31({ goods: 0, night: 1 }) + jv31(300, pack31("crackers"), 1.5, 0) + jv31(120, bo31({ arm: "up", face: "o" }), 1.15, 0.1) + jv31(482, ni31(m, { arm: "up" }), 0.92, 0.2); }],
    [[["But", ""], ["crackers", "com"], ["stay", ""], ["the", ""], ["same!", ""]], function (m) { return shop31({ goods: 0, night: 1 }) + jv31(300, plain31("crackers"), 1.6, 0) + jv31(120, bo31({ arm: "up" }), 1.15, 0.2) + jv31(482, mo28({ still: 1, face: "o" }), 1.6, 0.1); }],
    [[["Chinese!", "pro"], ["New!", "pro"], ["Year!", "pro"]], function (m) { return ny31({}) + jv31(66, gma30({ arm: "up" }), 1.15, 0.1) + jv31(174, mo28({ still: 1, face: "o" }), 1.15, 0.2) + jv31(286, bo31({ arm: "up", face: "o" }), 1.2, 0) + jv31(424, ni31(m, { arm: "up" }), 1, 0.15) + jv31(546, who22("bear")("up", "o"), 1.05, 0.05); }]];
  function song31(done) {
    run++; var my = run, open = false, cur = "", m = full31(); D30.pro2 = D30.pro; gtitle.innerHTML = "<b>🎵 The rock and roll party</b><span>摇滚舞狮派对</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + LY31[1][1](m) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing, dance and tap the drum!</b><small>一起唱歌跳舞，点一点就能打鼓！</small></div><div class="note" id="note">🎵 lead the way = 走在最前面</div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; done(); }, "Finish ▶ <small>完成</small>", true);
    function big(t, i) { in28("sgn", '<g class="pop28">' + line30(t.map(function (w) { return [w, "pro"]; }), 300, 44, 50, 592).h + "</g>"); }
    function words(b) {
      var q = Math.max(-1, Math.min(4, Math.floor((b + 0.2) / 8))), z = b - q * 8, h = z > 3.8 ? 1 : 0, n = q === 4 ? (z < 0.9 ? 1 : z < 1.9 ? 2 : z < 3.9 ? 3 : z < 5.9 ? 4 : 5) : 0, key = q + "-" + h + "-" + n; if (key === cur) return; var o = cur.split("-"); cur = key;
      if (q < 0) { in28("sgn", line30([["🥁 1, 2, 3, 4!", ""]], 300, 40, 34).h); return; }
      if (+o[0] !== q || (q < 2 && +o[1] !== h)) in28("bg", (+o[0] !== q || q === 0 ? '<g class="pop23">' : "<g>") + LY31[q][1](m, h) + "</g>");
      if (q < 4) in28("sgn", line30(LY31[q][0], 300, 40, 34, 592).h); else if (n < 4) big(["Chinese", "New", "Year!"].slice(0, n)); else { in28("sgn", '<g class="pop28">' + line30([[n === 4 ? "Boom, boom!" : "Hooray!", ""]], 300, 44, 50).h + "</g>"); if (n === 5) confetti(40); }
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT31 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("bg", LY31[4][1](m)); big(["Chinese", "New", "Year!"]); note("🎵 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.don31(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (m) { my17 = m; end31(function () { __lefTest.startGame(4, 0); }); };
