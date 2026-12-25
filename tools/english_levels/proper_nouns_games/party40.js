  /* ---------- the party: a stadium cheer, stomp stomp clap. song_plain.mp3 (our own words and tune); BT40 seconds a beat, 4 beats of intro, 8 beats a line ---------- */
  var BT40 = 0.42;
  var PT40 = [["Mia", 44, 324, 0.92], ["cow", 116, 324, 0.76], ["Ben", 188, 324, 0.92], ["Kim", 414, 324, 0.92], ["pig", 486, 324, 0.84], ["Max", 558, 324, 0.92]];
  function who40(k, o) { return KD40[k] ? kid40(k, o) : pic39(k, Object.assign({ bare: 1 }, o)); }
  function dn40(L, still, up) { return L.map(function (q, i) { return gAt(q[1], q[2], q[3], '<g class="' + (still ? "" : "stp40") + '" style="animation-delay:-' + (i % 2) * 0 + 's">' + who40(q[0], { arm: up === 0 ? "" : "up" }) + "</g>"); }).join(""); }
  function win40(still) { return gAt(300, 322, 0.5, pod40()) + gAt(352, 305, 0.36, cup40(nm40())) + gAt(300, 284, 0.95, '<g class="' + (still ? "" : "stp40") + '">' + pie39({ arm: "up", face: "happy" }) + "</g>"); }
  // the big screen over the stand
  function brd40s(h) { return R30(112, 60, 376, 134, 14, "#1B2244", "#0C1124", 6) + R30(124, 72, 352, 110, 8, "#FFFDF3", "#8FB9DD", 4) + h; }
  function clph40(x, y) { return gAt(x, y, 1, '<g class="pop28">' + tt9("👏", 0, 18, 54, K19, 800) + "</g>"); }
  function vs40(k, c) {
    var three = function (N) { return N.map(function (n, i) { return gAt(196 + i * 104, 178, 0.96, kid40(n, { arm: "up" })); }).join(""); }, one = function (n) { return '<path d="M300 72 L230 182 H370Z" fill="#FFF3B0"/>' + gAt(250, 178, 0.96, kid40(n, { arm: "up" })) + gAt(366, 126, 1, nam40(n, 0, 18, 54)); };
    var S = k === 0 ? three(["Mia", "Kim", "Ann"]) : k === 1 ? one("Mia") : k === 2 ? three(["Ben", "Sam", "Max"]) : k === 3 ? one("Ben") : k === 4 ? nam40("Mia", 196, 142, 50) + nam40("Ben", 300, 142, 50) + nam40(nm40(), 404, 142, 50) : gAt(214, 178, 0.96, kid40("Mia", { arm: "up" })) + gAt(386, 178, 0.96, kid40("Ben", { arm: "up" })) + gAt(300, 144, 1, nam40(nm40(), 0, 0, 58));
    return sta40({ m: 1 }) + gAt(0, 9, 1, brd40s('<g class="pop28">' + S + "</g>")) + dn40(PT40, 0, c ? 1 : 0) + win40() + (c ? clph40(56, 178) + clph40(544, 178) : "");
  }
  function sgn40(k) { var L = [[["Girl, girl,", ""], ["any girl!", "y"]], [["Mia! Mia!", "y"], ["One special girl!", ""]], [["Boy, boy,", ""], ["any boy!", "y"]], [["Ben! Ben!", "y"], ["One special boy!", ""]], [["Names begin with a", ""], ["capital letter!", "y"]], [["Mia!", "y"], ["Ben!", "y"], ["Hooray! Hooray!", ""]]][k]; return line30(L, 300, 36, 33, 594).h; }
  function mine17() { return null; }
  function all40(still) { return sta40({ m: still ? 0 : 1 }) + gar38() + dn40(PT40, still) + win40(still); }
  function photo17(id) { return photo25(id, all40(1).replace(/bobp34|chc38|stp40|hwv40/g, ""), "", 520); }
  function song37(done) {
    run++; var my = run, open = false, cur = "", fin = function () { player.pause(); player.ontimeupdate = null; gone40(done); }; gtitle.innerHTML = "<b>📣 The stadium song</b><span>体育场大合唱</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + all40(0) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">📣 <b>Stomp, stomp, clap!</b><small>跺脚，跺脚，拍手！看到 👏 就拍一下，一起唱！</small></div><div class="note" id="note"></div></div>';
    nextBtn(fin, "Next ▶ <small>下一步</small>", true);
    function words(b) {
      // two stomps, then a clap on the beats 2 and 4 of every bar
      var q = b < -0.2 ? -1 : Math.min(5, Math.floor((b + 0.2) / 8)), m = ((b % 2) + 2) % 2, c = m >= 0.95 && m < 1.6 ? 1 : 0, key = q + "-" + c; if (key === cur) return; var nq = cur.split("-")[0] !== String(q); cur = key;
      if (nq) { in28("bg", q < 0 ? all40(0) : vs40(q, 0)); in28("sgn", q < 0 ? line30([["Stomp, stomp, clap!", "y"]], 300, 36, 33, 594).h : sgn40(q)); }
      in28("fx", c ? clph40(50, 150) + clph40(550, 150) : ""); if (b > 45.4 && !S1) { S1 = 1; confetti(60); }
    }
    var S1 = 0;
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT40 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; S1 = 0; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("bg", all40(0)); in28("fx", ""); note("📣 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.clap33(); var q = $("sv").getBoundingClientRect(); add('<g id="tpk">' + clph40((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330) + "</g>"); later(function () { rm("tpk"); }, 400); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function () { my17 = { nm: "Pip" }; end40(function () { __lefTest.startGame(4, 0); }); };
