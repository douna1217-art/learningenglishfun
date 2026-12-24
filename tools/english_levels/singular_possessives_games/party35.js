  /* ---------- the party: a clap-along funk song in the puppy hotel. song_plain.mp3 (our own words and tune); BT31 seconds a beat, 4 beats of intro, 8 beats a line ---------- */
  var BT31 = 0.5;
  function mine17() { return my35(); }
  function dn35(x, h, s, d, y) { return gAt(x, y || 312, s || 0.98, '<g class="fnk35" style="animation-delay:-' + (d || 0) + 's">' + h + "</g>"); }
  function spk35(x) { return R30(x - 34, 118, 68, 128, 8, "#2A3350", "#0B1226", 5) + '<circle cx="' + x + '" cy="152" r="16" fill="#8FA4C4"' + s19("#0B1226", 5) + '/><circle cx="' + x + '" cy="206" r="25" fill="#8FA4C4"' + s19("#0B1226", 5) + '/><circle cx="' + x + '" cy="206" r="9" fill="#2A3350"/>'; }
  function hall35() { var h = R30(0, 0, 600, 330, 0, "#4B2A86"), i; for (i = 0; i < 5; i++) h += '<path d="M' + (60 + i * 120) + " -6 L" + (i * 130 - 10) + " 240 H" + (90 + i * 130) + 'Z" fill="' + ["#5F3AA6", "#6A3FB4"][i % 2] + '"/>'; h += '<path d="M0 240 H600 V330 H0Z" fill="#F2A93B"' + s19("#8A4B08", 5) + "/>"; for (i = 0; i < 12; i++) h += '<path d="M' + (i * 50) + " 240 L" + (i * 66 - 96) + " 330 H" + (i * 66 - 30) + " L" + (i * 50 + 50) + ' 240Z" fill="' + ["#F2558A", "#FFD84D", "#2FB3C8"][i % 3] + '"' + s19("#8A4B08", 3) + "/>"; for (i = 0; i < 9; i++) h += '<circle class="lit35" style="animation-delay:-' + i % 2 * 0.5 + 's" cx="' + (36 + i * 66) + '" cy="78" r="8" fill="#FFD84D"' + s19("#2A1638", 3) + "/>"; return h + spk35(40) + spk35(560); }
  var PA35 = { mia: function () { return person17("Mia", { arm: "up" }) + gAt(0, -92, 1, cap35()); }, mia0: function () { return person17("Mia", {}); }, dad: function () { return dad34({ arm: "up" }) + '<path d="M-20 -94 H20"' + s19("#1E2A4A", 5) + '/><path d="M-18 -94 H-3 V-86 H-16Z M3 -94 H18 L16 -86 H3Z" fill="#1E2A4A"/>'; }, bolt: function () { return gAt(0, 0, 0.62, bolt32()); }, kit: function () { return kit35({ arm: "up" }); }, me: function () { return pup35(my35().p, { arm: "up" }); } };
  function row35(K) { return K.map(function (k, i) { return dn35(300 + (i - (K.length - 1) / 2) * (500 / K.length), PA35[k] ? PA35[k]() : pup35(k, { arm: i % 2 ? "up" : "out", face: i % 2 ? "" : "o" }), 0.98, i * 0.25); }).join(""); }
  function pals35(x) { return ["Coco", "Lucky", "Daisy", "Peanut", "Pepper"].filter(function (n) { return n !== x; }); }
  function all35() { return hall35() + gAt(0, -56, 1, dn35(120, PA35.mia(), 0.9, 0.1, 300) + dn35(210, PA35.bolt(), 0.9, 0.3, 300) + dn35(390, PA35.dad(), 0.86, 0.5, 300) + dn35(480, pup35("Pepper", { arm: "up" }), 0.9, 0.7, 300)) + ["Coco", "Lucky", "kit", "Daisy", "Peanut"].map(function (k, i) { return dn35(80 + i * 110, PA35[k] ? PA35[k]() : pup35(k, { arm: "up" }), 0.98, i * 0.2, 322); }).join(""); }
  function photo17(id) { return photo25(id, all35().replace(/fnk35|lit35/g, ""), "", 520); }
  function big35(h) { return gAt(300, 190, 1, '<g class="hop35">' + h + "</g>"); }
  function qm35(h) { return h + '<g class="hop35">' + tt9("?", 392, 210, 74, "#FFD84D", 800) + "</g>"; }
  var LY31 = [
    [[["Whose", ""], ["hat?", "b"], ["Mia's", "s"], ["hat!", "b"]], function (h) { return hall35() + (h ? gAt(300, 262, 1.5, '<g class="fnk35">' + PA35.mia() + "</g>") + dn35(150, pup35("Coco", { arm: "up" })) + dn35(450, pup35("Daisy", { arm: "up" }), 0, 0.4) : qm35(big35(gAt(0, 0, 2.4, cap35()))) + dn35(150, pup35("Coco", { face: "o" })) + dn35(450, pup35("Daisy", { face: "o" }), 0, 0.4)); }],
    [[["Whose", ""], ["ball?", "b"], ["The", ""], ["dog's", "s"], ["ball!", "b"]], function (h) { return hall35() + (h ? gAt(300, 290, 1.5, '<g class="fnk35">' + PA35.me() + "</g>") + gAt(392, 262, 1.1, ball35()) + dn35(140, PA35.bolt(), 0, 0.2) + dn35(480, PA35.dad(), 0.9, 0.5) : qm35(big35(gAt(0, 30, 2, ball35()))) + dn35(150, PA35.bolt()) + dn35(450, PA35.dad(), 0.9, 0.4)); }],
    [[["One", ""], ["owner?", "a"], ["Apostrophe", "s"], ["s!", "s"]], function (h) { return hall35() + (h ? gAt(300, 190, 2.1, tag35()) : gAt(300, 262, 1.3, '<g class="fnk35">' + PA35.me() + "</g>")) + pals35(my35().p).map(function (n, i) { return dn35([112, 190, 410, 488][i], pup35(n, { arm: "up" }), 0.98, i * 0.25); }).join(""); }],
    [[["Whose", ""], ["bed?", "b"], ["The", ""], ["kitten's", "s"], ["bed!", "b"]], function (h) { return hall35() + (h ? gAt(300, 302, 1.6, '<g class="fnk35">' + PA35.kit() + "</g>") + gAt(300, 312, 1.4, front35(["#C98A45", "#5A3410"])) : qm35(big35(gAt(0, 50, 1.4, dbed35({}))))) + dn35(110, pup35("Daisy", { arm: "up" })) + dn35(490, pup35("Peanut", { arm: "up" }), 0, 0.5); }],
    [[["Meow!", ""]], function () { return all35(); }]];
  function song31(done) {
    run++; var my = run, open = false, cur = ""; D30.a = K33.a; D30.b = K33.b; D30.s = K33.p; gtitle.innerHTML = "<b>🎵 The puppy funk party</b><span>小狗放克派对</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + LY31[0][1](0) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Clap, bark and sing!</b><small>拍手、汪汪叫、一起唱！点一点就能拍手！</small></div><div class="note" id="note"></div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; done(); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = Math.max(-1, Math.min(4, Math.floor((b + 0.2) / 8))), z = b - q * 8, h = z > 3.4 ? 1 : 0, key = q + "-" + h; if (key === cur) return; cur = key;
      if (q < 0) { in28("sgn", line30([["🐶 1, 2, 3, 4!", ""]], 300, 34, 32).h); return; }
      in28("bg", LY31[q][1](h)); in28("sgn", line30(LY31[q][0], 300, 34, 32, 594).h); if (q === 4) confetti(40);
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT31 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); note("🎵 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.clap33(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (m) { my17 = m; end31(function () { __lefTest.startGame(4, 0); }); };
