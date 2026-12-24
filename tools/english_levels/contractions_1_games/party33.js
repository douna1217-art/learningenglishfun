  /* ---------- the party: a polka with the crickets. song_plain.mp3 (our own words and tune); BT31 seconds a beat, 4 beats of intro, 8 beats a line ---------- */
  var BT31 = 0.46;
  function mine17() { return my33(); }
  function dn33(x, h, s, d, y) { return gAt(x, y || 322, s || 0.86, '<g class="pol33" style="animation-delay:-' + (d || 0) + 's">' + h + "</g>"); }
  function crk33(o) { return stage33(4, o) + [["green", 40, "drum"], ["gold", 166, ""], ["pink", 296, "horn"], ["teal", 470, ""]].map(function (c, i) { return dn33(c[1], cric33({ c: c[0], t: c[2] }), 0.72, i * 0.2, 326); }).join(""); }
  function photo17(id) { return photo25(id, crk33({}).replace(/pol33/g, "").replace(/ id="pl[a-z]*"/g, ""), "", 520); }
  // the accordion with the two words; h: squeezed to one word
  function sq33(k, h, who) { return band33({ on: 4 }) + gAt(300, 156, 0.96, squ33(k, h ? 2 : 0, { eyes: 1, face: h ? "o" : "", pop: h }).h) + who; }
  var LY31 = [
    [[["I", "a"], ["am,", "b"], ["squeeze", ""], ["it!", ""], ["I'm,", "s"], ["I'm,", "s"], ["I'm!", "s"]], function (m, h) { return sq33("im", h, dn33(80, mo28({ still: 1, face: "o" }), 0.92, 0) + dn33(190, cric33({ c: "green" }), 1, 0.2) + dn33(410, cric33({ c: "gold" }), 1, 0.4) + dn33(520, kim32(), 0.92, 0.3)); }],
    [[["She", "a"], ["is,", "b"], ["squeeze", ""], ["it!", ""], ["She's", "s"], ["on", ""], ["time!", ""]], function (m, h) { return sq33("shes", h, dn33(110, person17("Mia", { arm: "wave" }), 0.9, 0) + gAt(196, 292, 1, '<circle r="25" fill="#fff"' + s19("#5A2E12", 5) + '/><path d="M0 0 V-15 M0 0 H10"' + s19("#5A2E12", 4) + "/>") + dn33(400, cric33({ c: "pink" }), 1, 0.2) + dn33(520, cric33({ c: "teal", t: "horn" }), 1, 0.4)); }],
    [[["They", "a"], ["are,", "b"], ["squeeze", ""], ["it!", ""], ["They're", "s"], ["so", ""], ["fun!", ""]], function (m, h) { return sq33("theyre", h, ["green", "gold", "pink", "teal", "green"].map(function (c, i) { return dn33(70 + i * 112, cric33({ c: c, t: ["drum", "", "acc", "", "horn"][i] }), 1.05, i * 0.18); }).join("")); }],
    [[["Two", ""], ["words", ""], ["in,", ""], ["and", ""], ["out", ""], ["comes", ""], ["one!", ""]], function (m, h) { return sq33("its", h, dn33(80, gma30({ arm: "up" }), 0.92, 0) + dn33(196, mo28({ still: 1, face: "o" }), 0.88, 0.2) + dn33(404, bolt32(), 0.55, 0.4) + dn33(520, cric33({ c: "green" }), 1, 0.1)); }],
    [[["Hooray!", ""]], function (m) { return crk33({ go: 1, w: 120 }); }]];
  function song31(done) {
    run++; var my = run, open = false, cur = "", m = my33(); D30.a = K33.a; D30.b = K33.b; D30.s = K33.p; gtitle.innerHTML = "<b>🎵 The midnight polka</b><span>午夜波尔卡派对</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + LY31[0][1](m) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing, dance and clap!</b><small>一起唱歌跳舞，点一点就能拍手！</small></div><div class="note" id="note"></div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; done(); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = Math.max(-1, Math.min(4, Math.floor((b + 0.2) / 8))), z = b - q * 8, h = z > (q === 3 ? 5.8 : 3.8) ? 1 : 0, key = q + "-" + h; if (key === cur) return; cur = key;
      if (q < 0) { in28("sgn", line30([["🪗 1, 2, 3, 4!", ""]], 300, 34, 32).h); return; }
      in28("bg", (h ? "<g>" : '<g class="pop23">') + LY31[q][1](m, h) + "</g>"); in28("sgn", line30(LY31[q][0], 300, 34, 32, 594).h); if (q === 4) confetti(40);
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT31 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); note("🎵 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.clap33(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (m) { my17 = m; end31(function () { __lefTest.startGame(4, 0); }); };
