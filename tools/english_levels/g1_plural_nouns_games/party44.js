  /* ---------- the party: a conga. song_plain.mp3 (our own words and tune); BT44 seconds a beat, 4 beats of intro, 8 beats a line; one more friend with every line ---------- */
  var BT44 = 0.44, CG44 = ["cat", "dog", "bear", "pig", "frog", "fox"];
  function lin44(k, still) { // S leads the line, k friends dance behind
    var h = "", i, gx = Math.min(82, 470 / (k + 1)), x0 = 300 + k * gx / 2; for (i = k; i >= 1; i--) h += gAt(x0 - i * gx, 316, 0.84, wrp41(still ? "" : i % 2 ? "cng44" : "cng44 b", pic39(CG44[i - 1], { arm: "up" }))); return h + gAt(x0, 316, 0.92, wrp41(still ? "" : "cng44", snake27({})));
  }
  function flr44() { return shp44({}) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M' + (20 + i * 112) + ' 0 q14 26 0 44 q-14 -18 0 -44" fill="' + ["#E5533D", "#FFD84D", "#5DB85A", "#4C8DF0", "#FF9DB8", "#F5A623"][i] + '"' + s19(K19, 3) + "/>"; }).join("") + '<path d="M-10 4 Q300 30 610 4" fill="none"' + s19("#8A5A08", 4) + "/>"; }
  var LS44 = [["frog", 2, "s"], ["box", 3, "es"], ["hat", 4, "s"], ["fox", 5, "es"], ["friend", 6, "s"]];
  // h = 0: one; h = 1: more than one
  function pan44(q, h) { var L = LS44[q], n = h ? L[1] : 1, w = L[0], th = function (i) { return w === "friend" ? pic39(CG44[i], {}) : thg44(w, { i: i }); }, g = Math.min(108, 384 / n), i, p = ""; for (i = 0; i < n; i++) p += gAt((i - (n - 1) / 2) * g, 0, n === 1 ? 1.08 : n < 4 ? 0.94 : n === 4 ? 0.86 : 0.62, th(i));
    return R30(86, 62, 428, 142, 16, "#FFFDF3", h ? K44.more[0] : K44.one[0], 6) + '<g class="pop28">' + gAt(300, 194, 1, p) + "</g>"; }
  var NM44 = ["", "One", "Two", "Three", "Four", "Five", "Six"];
  function sgn44(q, h) { var L = LS44[q], t = NM44[h ? L[1] : 1], e = h ? L[2] : "", w = wd20(t + " " + L[0] + e, 42), W = w + 50, c = h ? K44.more : K44.one, x = -w / 2; return gAt(300, 34, 1, '<g class="pop28">' + R30(-W / 2, -30, W, 60, 13, c[2], c[0], 5) + tt9(t, x + wd20(t, 42) / 2, 14, 42, K19, 800) + wrd44(L[0], e, x + w - wd20(L[0] + e, 42) / 2, 14, { fs: 42 }) + "</g>"); }
  function mine17() { return null; }
  function photo17(id) { return photo25(id, (flr44() + lin44(6, 1)).replace(/bobp34|cng44/g, ""), "", 520); }
  function song37(done) {
    run++; var my = run, open = false, cur = "", S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; gtitle.innerHTML = "<b>💃 The conga song</b><span>康加舞</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + flr44() + '</g><g id="pn"></g><g id="ln">' + lin44(0) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">💃 <b>One, two, three, kick!</b><small>排成一队跳康加舞：走，走，走，踢！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = b < -0.2 ? -1 : Math.min(5, Math.floor((b + 0.2) / 8)), z = b - q * 8, h = z < 1.9 ? 0 : 1, key = q + "|" + (q < 0 || q > 4 ? 0 : h); if (key === cur) return; cur = key;
      if (q < 0 || q > 4) { in28("pn", ""); in28("ln", lin44(q < 0 ? 0 : 6)); return in28("sgn", line30([[q < 0 ? "One, two, three, kick!" : "Conga!", "y"]], 300, 34, 33, 594).h); }
      in28("pn", pan44(q, h)); in28("sgn", sgn44(q, h)); in28("ln", lin44(h ? LS44[q][1] : q > 0 ? LS44[q - 1][1] : 1));
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT44 - 4; if (!open) words(b); if (b > 39.8 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; S1 = 0; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("pn", ""); in28("ln", lin44(6)); note("💃 Tap the friends to dance again! 点一点朋友们，再跳一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function () { my17 = {}; end44(function () { __lefTest.startGame(4, 0); }); };
