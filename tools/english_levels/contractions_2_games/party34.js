  /* ---------- the party: a country hoedown in the garden. song_plain.mp3 (our own words and tune); BT31 seconds a beat, 4 beats of intro, 8 beats a line ---------- */
  var BT31 = 0.44;
  function mine17() { return my34(); }
  function hat34c(h, y, s) { return h + gAt(0, y, s || 0.62, hatg30("cow")); }
  function dn34(x, h, s, d, y) { return gAt(x, y || 318, s || 0.9, '<g class="hoe34" style="animation-delay:-' + (d || 0) + 's">' + h + "</g>"); }
  function yard34() { return gar34({ t: "dawn", bare: 1 }) + '<path d="M0 26 Q150 74 300 34 T600 26" fill="none"' + s19("#5A3410", 4) + "/>" + [50, 110, 170, 230, 290, 350, 410, 470, 530].map(function (x, i) { return '<circle cx="' + x + '" cy="' + ([44, 56, 60, 54, 42, 44, 48, 46, 38][i]) + '" r="8" fill="' + ["#FFD84D", "#F2558A", "#6CE0C8"][i % 3] + '"' + s19("#5A3410", 2.6) + "/>"; }).join("") + hay9(36, 246, 1.2) + hay9(566, 246, 1.2); }
  var PA34 = { dad: function () { return hat34c(dad34({ arm: "up" }), -118); }, kim: function () { return hat34c(kim32(), -101); }, mo: function () { return mo28({ still: 1, face: "o" }); }, frog: function () { return hat34c(frog20({ arm: "up", face: "o" }), -84, 0.7); }, bear: function () { return hat34c(bear33("up"), -98); }, bolt: function () { return gAt(0, 0, 0.62, bolt32()); }, bun: function () { return bun22({ arm: "up" }); }, dog: function () { return hat34c(dog34(), -96); } };
  function row34(K) { return K.map(function (k, i) { return dn34(300 + (i - (K.length - 1) / 2) * (520 / K.length), PA34[k](), k === "dad" ? 0.8 : 0.88, i * 0.22); }).join(""); }
  function bf34(x, y, s) { return gAt(x, y, s || 0.7, '<g class="fly34">' + bfly34({}) + "</g>"); }
  function all34() { return yard34() + bf34(300, 158, 0.9) + row34(["dad", "kim", "mo", "frog", "bear", "bolt"]); }
  function photo17(id) { return photo25(id, all34().replace(/hoe34|fly34|flp34/g, ""), "", 520); }
  // the big sign of the line: two words, or the short word
  function two34(k, h) { var c = C34[k]; return gAt(300, 150, 1, h ? '<g class="pop28">' + sg34(c[3], { nostick: 1, H: 0, fs: 62 }) + "</g>" : sg34("  ", { nostick: 1, H: 0, fs: 62, w: 340 }).replace(/<\/g>$/, "") + tt9(c[0], -62, 20, 58, K33.a[1], 800) + tt9(c[1], 70, 20, 58, K33.b[1], 800) + "</g>"); }
  var LY31 = [
    [[["Is", "a"], ["not,", "b"], ["o", ""], ["jumps", ""], ["out,", ""], ["isn't!", "s"]], function (h) { return yard34() + two34("isnt", h) + row34(["frog", "mo", "bolt", "frog"]); }],
    [[["Did", "a"], ["not,", "b"], ["o", ""], ["jumps", ""], ["out,", ""], ["didn't!", "s"]], function (h) { return yard34() + two34("didnt", h) + row34(["bear", "dog", "bun", "bear"]); }],
    [[["Will", "a"], ["not,", "b"], ["learn", ""], ["by", ""], ["heart,", ""], ["won't,", "s"], ["won't!", "s"]], function (h) { return yard34() + two34("wont", h) + row34(["bun", "kim", "dad", "bun"]); }],
    [[["We", ""], ["don't", "s"], ["stop,", ""], ["we", ""], ["can't", "s"], ["stop!", ""]], function (h) { return yard34() + bf34(300, 160, 0.95) + row34(["dad", "kim", "mo", "dog", "bolt"]); }],
    [[["Hooray!", ""]], function () { return all34(); }]];
  function song31(done) {
    run++; var my = run, open = false, cur = ""; D30.a = K33.a; D30.b = K33.b; D30.s = K33.p; gtitle.innerHTML = "<b>🎵 The garden hoedown</b><span>花园踢踏舞派对</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + LY31[0][1](0) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Stomp, clap and sing!</b><small>跺脚、拍手、一起唱！点一点就能拍手！</small></div><div class="note" id="note"></div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; done(); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = Math.max(-1, Math.min(4, Math.floor((b + 0.2) / 8))), z = b - q * 8, h = z > 4.8 ? 1 : 0, key = q + "-" + h; if (key === cur) return; cur = key;
      if (q < 0) { in28("sgn", line30([["🤠 1, 2, 3, 4!", ""]], 300, 34, 32).h); return; }
      in28("bg", LY31[q][1](h)); in28("sgn", line30(LY31[q][0], 300, 34, 32, 594).h); if (q === 4) confetti(40);
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT31 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); note("🎵 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.clap33(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (m) { my17 = m; end31(function () { __lefTest.startGame(4, 0); }); };
