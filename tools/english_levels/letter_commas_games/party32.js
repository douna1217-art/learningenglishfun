  /* ---------- the party: reggae on the whale's back. song_plain.mp3 (our own words and tune); BT31 seconds a beat, 4 beats of intro, 8 beats a line ---------- */
  var BT31 = 0.5;
  function mine17() { return my32(); }
  function sw32(x, h, s, d, y) { return at28(x, '<g class="reg32" style="animation-delay:-' + (d || 0) + 's">' + h + "</g>", s || 1, y || 196); }
  function back32(who, o) { // everybody dances on the whale; the octopus plays eight sticks on one long drum
    o = o || {}; return sea32({ t: "sunset" }) + gAt(300, 276, 1.62, whale32({ sp: o.sp === undefined ? 0 : o.sp, face: o.face || "" })) + who + front32("sunset", 306);
  }
  function crew32(a, f) { return sw32(196, kim32(), 0.98, 0, 184) + sw32(262, mo28({ still: 1, face: f }), 0.98, 0.25, 180) + sw32(330, gma30({ arm: a }), 0.98, 0.1, 184) + sw32(402, bolt32(), 0.84, 0.35, 196); }
  function photo17(id) { var m = my32(); return photo25(id, back32(crew32("up", "o"), { sp: 0 }) + gAt(392, 330, 0.9, octp32({ t: "stick" })) + gAt(516, /kite/.test(m.b) ? 250 : 326, 1.1, gift32(m.b)), "", 520); }
  function lt32(o) { var m = my32(); return myl32({ fs: 24, w: 316, put: o.p || {}, lit: o.l, no: { g: o.p && o.p.g ? 0 : 1, c: o.p && o.p.c ? 0 : 1 }, pop: o.pop }); }
  var LY31 = [
    [[["Dear", "g"], ["Kim,", "g"], ["comma!", ""], ["Say", ""], ["hello!", ""]], function (m, h) { return back32(crew32("wave", "")) + gAt(530, 326, 1, octp32({ t: "stick" })); }],
    [[["Your", "c"], ["friend,", "c"], ["comma!", ""], ["Time", ""], ["to", ""], ["go!", ""]], function (m, h) { return beach32({ t: "sunset" }) + gAt(330, 178, 0.98, let32({ g: "Dear Kim", b: ["I like your light!"], c: "Your friend", n: "Whale" }, { fs: 24, w: 320, put: { g: 1, c: 1 }, lit: "c" }).h) + sw32(82, mo28({ still: 1, face: "o" }), 1.35, 0, 318) + sw32(540, gma30({ arm: "wave" }), 1.3, 0.25, 318); }],
    [[["One", ""], ["at", ""], ["the", ""], ["top,", "g"], ["and", ""], ["one", ""], ["near", ""], ["the", ""], ["end,", "c"]], function (m, h) { return beach32({ t: "sunset" }) + gAt(330, 178, 0.98, let32({ g: "Dear Kim", b: ["I like your light!"], c: "Your friend", n: "Whale" }, { fs: 24, w: 320, put: { g: 1, c: 1 }, lit: h ? "c" : "g" }).h) + sw32(82, kim32(), 1.35, 0, 318) + sw32(540, bolt32(), 1.15, 0.25, 320); }],
    [[["Comma,", ""], ["comma,", ""], ["write", ""], ["to", ""], ["a", ""], ["friend!", ""]], function (m) { return back32(crew32("up", "o"), { face: "o" }) + gAt(530, 326, 1, octp32({ t: "stick" })); }],
    [[["Hooray!", ""]], function (m) { return back32(crew32("up", "o"), { face: "o" }) + gAt(392, 330, 0.9, octp32({ t: "stick" })) + gAt(520, /kite/.test(m.b) ? 250 : 326, 1.1, gift32(m.b)); }]];
  function song31(done) {
    run++; var my = run, open = false, cur = "", m = my32(); D30.g = P32.g; D30.c = P32.c; gtitle.innerHTML = "<b>🎵 The reggae beach party</b><span>雷鬼海滩派对</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + LY31[0][1](m) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing, dance and tap the drum!</b><small>一起唱歌跳舞，点一点就能打鼓！</small></div><div class="note" id="note"></div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; done(); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = Math.max(-1, Math.min(4, Math.floor((b + 0.2) / 8))), z = b - q * 8, h = q === 2 && z > 3.7 ? 1 : 0, key = q + "-" + h; if (key === cur) return; cur = key;
      if (q < 0) { in28("sgn", line30([["🥁 1, 2, 3, 4!", ""]], 300, 30, 32).h); return; }
      in28("bg", (h ? "<g>" : '<g class="pop23">') + LY31[q][1](m, h) + "</g>"); in28("sgn", line30(LY31[q][0], 300, 30, 32, 594).h); if (q === 4) confetti(40);
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT31 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); note("🎵 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.don31(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (m) { my17 = m; end31(function () { __lefTest.startGame(4, 0); }); };
