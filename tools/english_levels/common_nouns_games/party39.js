  /* ---------- the party: a boogie-woogie piano song. song_plain.mp3 (our own words and tune); 0.4 seconds a beat, 4 beats of intro, 8 beats a line, two claps in the lines ---------- */
  var BT39 = 0.4, CL39 = [5, 6, 13, 14, 29, 30, 37, 38, 47.4];
  var PT39 = [["teacher", 60, 322, 0.86], ["cow", 148, 322, 0.92], ["Kim", 226, 322, 0.86], ["bird", 306, 322, 1.2], ["Ben", 384, 322, 0.86], ["duck", 456, 322, 1.05], ["bolt", 540, 322, 0.9]];
  var FL39 = [["teacher", 54, 322, 0.84], ["cow", 132, 322, 0.86], ["farmer", 548, 322, 0.84], ["duck", 480, 322, 1]];
  function pno39(up) { var h = "", i; for (i = 0; i < 9; i++) h += R30(-81 + i * 18, -50, 18, 20, 1, "#fff", "#2B1A3A", 2.6); for (i = 0; i < 8; i++) if (i % 7 !== 2 && i % 7 !== 6) h += R30(-69 + i * 18, -50, 11, 11, 1, "#2B1A3A"); return gAt(0, -62, 1.15, '<g class="' + (up ? "jmc38" : "brt38") + '">' + pie39({ arm: "up", face: "happy" }) + "</g>") + R30(-92, -52, 184, 26, 5, "#7A3FD0", "#2B1A3A", 5) + h + R30(-86, -26, 172, 24, 4, "#9A62EA", "#2B1A3A", 5) + '<path d="M-76 0 V6 M76 0 V6"' + s19("#2B1A3A", 9) + "/>"; }
  function clp39(x, y) { return gAt(x, y, 1, '<g class="pop28">' + tt9("👏", 0, 18, 56, K19, 800) + "</g>"); }
  function flr39() { return twn39({ night: 1 }) + tw39(["school", "farm", "shop"]) + gar38(); }
  function two39(a, b, z, at) { return [a, b].slice(0, z < at ? 1 : 2).map(function (w, i) { var g = G39[w]; return gAt(196 + i * 208, 140, 1, '<g class="pop28">' + R30(-76, -70, 152, 140, 16, K39[g][2], K39[g][0], 6) + gAt(0, PL39[w] ? 50 : w === "ball" ? 36 : 54, PL39[w] ? 1.1 : w === "ball" ? 1.6 : w === "cup" ? 1.5 : 0.88, pic39(w, { arm: "up", bare: 1 })) + "</g>"); }).join(""); }
  function vs39(k, z, ok) {
    var h = flr39() + dn39(FL39) + gAt(300, 322, 0.92, pno39(ok)), C = ok ? clp39(78, 176) + clp39(522, 176) : "";
    if (k === 0) return h + two39("teacher", "park", z, 2.4) + C; if (k === 1) return h + two39("cow", "cup", z, 2.4) + C; if (k === 3) return h + two39("teacher", "school", z, 2.4) + C; if (k === 4) return h + two39("cow", "ball", z, 2.4) + C;
    return h + ["person", "place", "animal", "thing"].map(function (g, i) { return gAt(118 + (i % 2) * 364, 116 + (i > 1 ? 66 : 0), 1, '<g class="chc38" style="animation-delay:-' + i * 0.2 + 's">' + tag39(g, { on: 1 }) + "</g>"); }).join("") + C;
  }
  function sgn39p(k) { var L = [[["A", ""], ["person,", "y"], ["a", ""], ["place!", "y"], ["👏👏", ""]], [["An", ""], ["animal,", "y"], ["a", ""], ["thing!", "y"], ["👏👏", ""]], [["Nouns are names,", "y"], ["so come and sing!", ""]], [["A", ""], ["teacher,", "y"], ["a", ""], ["school!", "y"], ["👏👏", ""]], [["A", ""], ["cow,", "y"], ["a", ""], ["ball!", "y"], ["👏👏", ""]], [["Nouns are names,", "y"], ["we know them all!", ""]]][k]; return line30(L, 300, 36, 34, 594).h; }
  function mine17() { return null; }
  function all39(still) { return twn39() + tw39(["school", "farm", "shop"]) + gar38() + dn39(PT39, still); }
  function photo17(id) { return photo25(id, all39(1).replace(/bobp34|chc38/g, ""), "", 520); }
  function song37(done) {
    run++; var my = run, open = false, cur = ""; gtitle.innerHTML = "<b>🎹 The piano party</b><span>钢琴摇摆舞会</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + all39(0) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎹 <b>Sing, dance and clap!</b><small>一起唱，一起跳！看到 👏 就拍两下手！</small></div><div class="note" id="note"></div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; done(); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = b < -0.2 ? -1 : Math.min(5, Math.floor((b + 0.2) / 8)), z = b - q * 8, ok = CL39.some(function (x) { return b >= x - 0.05 && b < x + 0.6; }) ? 1 : 0, key = q + "-" + ok + "-" + (z >= 2.4 ? 1 : 0); if (key === cur) return; var nq = cur.split("-")[0] !== String(q); cur = key;
      if (q < 0) { in28("sgn", line30([["🎹 1, 2, 3, 4!", ""]], 300, 36, 34).h); in28("bg", flr39() + dn39(FL39) + gAt(300, 322, 0.92, pno39())); return; }
      in28("bg", vs39(q, z, ok)); if (nq) in28("sgn", sgn39p(q)); if (b > 47) confetti(60);
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT39 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("bg", all39(0)); note("🎹 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.clap33(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function () { my17 = {}; end39(function () { __lefTest.startGame(4, 0); }); };

