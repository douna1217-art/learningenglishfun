  /* ---------- the party: a surf song. song_plain.mp3 (our own words and tune); BT41 seconds a beat, 4 beats of intro, 8 beats a line ---------- */
  var BT41 = 0.38;
  function brd41(c, h, o) { o = o || {}; return wrp41(o.still ? "" : "srf41", '<ellipse cy="4" rx="58" ry="11" fill="' + c + '"' + s19(K19, 4) + '/><path d="M-50 4 H50"' + s19("#fff", 4) + "/>" + h, o.d || 0); }
  var PT41 = [["Kim", 62, 292, 0.95, "#FF7A9C"], ["duck", 168, 312, 0.95, "#4C8CE8"], ["dog", 432, 312, 0.95, "#5DB85A"], ["Ben", 538, 292, 0.95, "#F08A24"]];
  function who41(k, o) { return KD40[k] ? kid40(k, o) : pic39(k, o); }
  function sea41() { return '<rect width="600" height="330" fill="#BDE6FF"/><circle cx="530" cy="62" r="34" fill="#FFD84D"' + s19("#E08A00", 5) + "/>" + wav41(196, "#8CD2F2") + '<path d="M0 262 Q0 176 92 178 Q166 184 150 226 Q120 206 96 232 Q88 262 130 268 H0Z" fill="#3FA0D2"' + s19("#1F6A9A", 5) + '/><path d="M20 236 Q30 196 78 194" fill="none"' + s19("#fff", 7) + "/>" + wav41(250); }
  function frt41(still) { return foam41([[14, 326, 22], [52, 334, 20], [92, 328, 18], [128, 336, 20], [222, 336, 18], [262, 330, 15], [340, 330, 15], [380, 336, 18], [474, 336, 20], [512, 328, 18], [552, 334, 20], [590, 326, 22]]); }
  function dnc41(still, up) { return PT41.map(function (q, i) { return gAt(q[1], q[2], q[3], brd41(q[4], who41(q[0], { arm: up === 0 ? "" : "up" }), { still: still, d: (i % 2) * 0.72 })); }).join(""); }
  function star41(still) { return gAt(300, 322, 0.86, wrp41(still ? "" : "hwv41", tub41({ who: gAt(0, -58, 1.12, pic39("frog", { arm: "up", face: still ? "" : "o" })) }))) ; }
  function all41(still, up) { return sea41() + dnc41(still, up) + star41(still) + frt41(still); }
  // the big picture of a line, over the waves
  function pan41(h) { return R30(108, 62, 384, 132, 16, "#FFFDF3", "#8A5A08", 6) + h; }
  function vs41(k, up) {
    var A = function (x, w, s) { return gAt(x, 184, s || 0.98, who41(w, { arm: "up" })); }, P = k === 0 ? A(200, "dog") + gAt(388, 146, 1.7, bon41()) : k === 1 ? A(200, "Kim") + gAt(388, 136, 1.35, map41())
      : k === 2 ? gAt(300, 128, 1, phr41("dog", "bone", 0, -10, { the: 1, fs: 38 }) + phr41("Kim", "map", 0, 40, { fs: 38 }))
      : k === 3 ? A(196, "cow", 0.7) + gAt(196, 115, 0.6, hat41()) + gAt(400, 186, 0.98, bak41("pig", "")) + gAt(400, 162, 0.92, wrp41("wag41", tal41("pig")))
      : k === 4 ? (function () { var a = wd20("dog's", 44), b = wd20("bone", 44), g = wd20("dog's bone", 44) - a - b, x = 300 - (a + b + g) / 2, U = function (x, w) { return '<path d="M' + x + " 160 v14 h" + w + ' v-14" fill="none"' + s19("#8A5A08", 5) + "/>"; }; return phr41("dog", "bone", 300, 144, { fs: 44 }) + U(x, a) + U(x + a + g, b) + tt9("1", x + a / 2, 102, 30, K41.own[0], 800) + tt9("2", x + a + g + b / 2, 102, 30, K41.thg[0], 800); })()
      : gAt(206, 184, 1.08, pie39({ arm: "up", face: "happy" })) + gAt(392, 188, 0.74, cup40(nm41()));
    return sea41() + '<g class="pop28">' + pan41(P) + "</g>" + dnc41(0, up) + star41(0) + frt41();
  }
  function sgn41(k) { var L = [[["The dog’s bone!", "y"]], [["Kim’s map!", "y"]], [["Apostrophe s", "y"], ["shows the owner!", ""]], [["The cow’s hat!", "y"], ["The pig’s tail!", ""]], [["First the owner,", "y"], ["then the thing!", ""]], [["The magpie’s cup!", "y"]]][k]; return line30(L, 300, 34, 33, 594).h; }
  function mine17() { return null; }
  function photo17(id) { return photo25(id, all41(1).replace(/bobp34|srf41|hwv41/g, ""), "", 520); }
  function song37(done) {
    run++; var my = run, open = false, cur = "", S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; gtitle.innerHTML = "<b>🏄 The surf song</b><span>冲浪歌</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + all41(0) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🏄 <b>Surf and sing!</b><small>张开手臂，像冲浪一样摇一摇，一起唱！点一点水面，会冒泡泡！</small></div><div class="note" id="note"></div></div>';
    nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = b < -0.2 ? -1 : Math.min(5, Math.floor((b + 0.2) / 8)), key = "" + q; if (key === cur) return; cur = key;
      in28("bg", q < 0 ? all41(0) : vs41(q, 1)); in28("sgn", q < 0 ? line30([["Surf and sing!", "y"]], 300, 34, 33, 594).h : sgn41(q));
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT41 - 4; if (!open) words(b); if (b > 47.2 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; S1 = 0; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("bg", all41(0)); note("🏄 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); var q = $("sv").getBoundingClientRect(), x = (e.clientX - q.left) / q.width * 600, y = (e.clientY - q.top) / q.height * 330; rm("tpk"); add('<g id="tpk"><g class="pop28">' + foam41([[x, y, 24], [x + 34, y - 18, 16], [x - 30, y - 22, 14]]) + "</g></g>"); later(function () { rm("tpk"); }, 500); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function () { my17 = {}; end41(function () { __lefTest.startGame(4, 0); }); };
