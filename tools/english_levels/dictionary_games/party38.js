  /* ---------- the party: a cha-cha for the end of Grade 2. song_plain.mp3 (our own words and tune); 0.46 seconds a beat, 4 beats of intro, 8 beats a line. The singers take turns; in the pause of every line the dictionary sneezes ---------- */
  var BT38 = 0.46, AC38 = [5.9, 13.9, 21.9, 29.9, 37.9];
  function flr38() { var h = lib38({ day: 1 }), i, j; for (j = 0; j < 2; j++) for (i = 0; i < 10; i++) h += R30(i * 60, 262 + j * 34, 60, 34, 0, (i + j) % 2 ? "#FFB7D2" : "#FFF3C4", "#8A4A1E", 3); return h + gar38(); }
  function low38(L) { return dan38(L); }
  var FL38 = [["platypus", 60, 324, 1], ["bolt", 536, 324, 0.56], ["pig", 150, 324, 0.86], ["Mia", 446, 324, 0.84]];
  function dcs38(ok) { return gAt(300, 322, ok ? 0.8 : 0.6, '<g class="' + (ok ? "snz38" : "chc38") + '">' + dic38({ face: ok ? "ach" : "happy", arm: "up" }) + "</g>"); }
  function boo38() { return [["a", 130, 210], ["m", 206, 120], ["z", 300, 122], ["q", 396, 122], ["b", 470, 206]].map(function (q, i) { return gAt(q[1], q[2], 1, '<g class="pop28" style="animation-delay:' + i * 0.03 + 's"><g transform="rotate(' + (i * 14 - 28) + ')">' + ltr38(q[0], { s: 54, f: ["#FFE98A", "#CFE8FF", "#D8F5DE", "#FFD9E6", "#E9DBFF"][i] }) + "</g></g>"); }).join(""); }
  function cds38(W, n, on) { return W.slice(0, n).map(function (w, i) { return gAt(300 + (i - (W.length - 1) / 2) * 134, 146, 1, '<g class="' + (i === n - 1 ? "pop28" : "") + '">' + R30(-60, -62, 120, 118, 13, "#FFFDF3", "#8A6A3A", 5) + gAt(0, 12, 0.76, ani38(w)) + wrd38(w, { fs: 30, bg: false, on: on }).h.replace(/^/, '<g transform="translate(0 36)">') + "</g></g>"); }).join(""); }
  function vs38(k, z, ok) { // k: the line, z: the beat of the line
    var h = flr38() + dan38(FL38); if (ok) return h + dcs38(1) + boo38(); if (k !== 1 || 1) h += dcs38(0);
    if (k === 0) return h + ["A", "B", "C"].slice(0, z < 0.9 ? 1 : z < 1.9 ? 2 : 3).map(function (c, i) { return gAt(170 + i * 130, 134, 1, '<g class="pop28">' + ltr38(c, { s: 92, f: ["#FFE98A", "#CFE8FF", "#D8F5DE"][i] }) + "</g>"); }).join("");
    if (k === 1) return h + cds38(["bear", "cat", "dog", "fox"], z < 0.9 ? 1 : z < 1.4 ? 2 : z < 2.4 ? 3 : 4, 1);
    if (k === 2) return h + cds38(["bat", "bug"], z < 1.9 ? 1 : 2, z < 1.9 ? 1 : 2);
    if (k === 3) return h + gAt(300, 214, 0.72, open38(z < 2.4 ? tt9("?", 0, 34, 100, "#7A3FD0", 800) : tt9("friend", 0, 14, 46, K19, 800), gAt(0, 40, 1.1, pic38("friend")), { tab: "F" }));
    if (k === 4) return h + gAt(300, 138, 1.35, wrd38("friend", { fs: 48, hole: [2, 4], fill: z > 1.4 }).h);
    return h;
  }
  function sgn38p(k) { var L = [[["A,", "y"], ["B,", "y"], ["C,", "y"], ["cha-cha-cha!", ""]], [["Words", "y"], ["in", ""], ["order,", "y"], ["cha-cha-cha!", ""]], [["Letter", ""], ["one,", "y"], ["then", ""], ["letter", ""], ["two!", "i"]], [["Not", ""], ["so", ""], ["sure?", ""], ["Look", "i"], ["it", "i"], ["up!", "i"]], [["Write", "y"], ["it", ""], ["right,", "y"], ["cha-cha-cha!", ""]]][k]; return line30(L, 300, 36, 34, 594).h; }
  function mine17() { return null; }
  function all38(still) { return lib38({ day: 1 }) + gar38() + dan38(PT38, still); }
  function photo17(id) { return photo25(id, all38(1).replace(/bobp34|chc38/g, ""), "", 520); }
  function song37(done) {
    run++; var my = run, open = false, cur = ""; gtitle.innerHTML = "<b>🎺 The cha-cha party</b><span>二年级毕业恰恰舞会</span>"; D30.y = K38.a; D30.i = K38.b;
    world('<g class="tapc" id="swt"><g id="bg">' + all38(0) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎺 <b>Sing, dance and sneeze: Ah-choo!</b><small>一起唱，一起跳！字典打喷嚏的时候，你也一起喊！</small></div><div class="note" id="note"></div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; done(); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = b < -0.2 ? -1 : Math.min(4, Math.floor((b + 0.2) / 8)), z = b - q * 8, ok = AC38.some(function (x) { return b >= x && b < x + (x > 30 ? 9 : 1.7); }) ? 1 : 0, C = [[0.9, 1.9], [0.9, 1.4, 2.4], [1.9], [2.4], [1.4]][Math.max(0, q)], p = C.filter(function (x) { return z >= x; }).length, key = q + "-" + ok + "-" + p; if (key === cur) return; cur = key;
      if (q < 0) { in28("sgn", line30([["🎺 1, 2, 3, 4!", ""]], 300, 36, 34).h); in28("bg", all38(0)); return; }
      if (ok && b > 36) confetti(60); in28("bg", vs38(q, z, ok)); in28("sgn", ok ? '<g class="pop28">' + line30([["Ah-choo!", ""]], 300, 40, 44, 594).h + "</g>" : sgn38p(q));
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT38 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("bg", all38(0)); note("🎺 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { beepX(784, 0, 0.18, "sine"); beepX(1568, 0.02, 0.12, "sine"); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function () { my17 = {}; end37(function () { __lefTest.startGame(4, 0); }); };
