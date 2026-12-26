  /* ---------- the party: soul from the 1960s, in bubbles over the town at night. song_plain.mp3 (our own words and tune); BT48 seconds a beat, 4 beats of intro, 4 beats a line ---------- */
  var BT48 = 0.46, LS48 = [["", "Help", "me"], ["I", "see", "you"], ["", "Help", "him"], ["", "Help", "her"], ["", "Catch", "it"], ["", "Help", "us"], ["", "Help", "them"], ["We", "all clap", ""]];
  function flt48(h, x, y, s, i) { return gAt(x, y, s, '<g class="sou48' + (i % 2 ? " b" : "") + '">' + h + "</g>"); }
  function cbb48(w, r, i) { var g = w === "Grandpa", y = -48; return bbl48(r, gAt(0, r * 0.76, r / 74 * (g ? 0.86 : 0.92), g ? '<g class="cla48">' + dsh48({ L: [-5, y], R: [6, y] }) + '</g><g class="clb48">' + dsh48({ L: [-32, y - 6], R: [32, y - 6] }) + "</g>" : clp48(w, i % 2))); }
  function all48() { return [["Dad", 62, 152, 0.72], ["Grandma", 176, 112, 0.74], ["Grandpa", 300, 146, 0.92], ["queen", 424, 112, 0.74], ["king", 538, 152, 0.72], ["Mia", 116, 248, 0.72], ["Kim", 238, 268, 0.72], ["Ben", 362, 268, 0.72], ["Mom", 484, 248, 0.72]].map(function (q, i) { return flt48(cbb48(q[0], 76, 0), q[1], q[2], q[3], i); }).join(""); }
  // who sings: the mouth is open and the tail of a note goes up; who is meant is in the big bubble
  function sgr48(w, o) { return per48(w, { face: "o", arm: "", L: o && o.L, R: o && o.R }); }
  function sbg48(w, r, o) { return bbl48(r, gAt(0, r * 0.76, r / 74 * 0.92, sgr48(w, o))); }
  function nte48(x, y) { return '<g class="hwv41">' + gAt(x, y, 1, '<ellipse cx="-6" cy="0" rx="10" ry="8" fill="#FFD84D"' + s19("#1B1638", 3) + '/><path d="M3 -1 V-34 h14" fill="none"' + s19("#FFD84D", 5) + "/>") + "</g>"; }
  // line q of the song: exactly the ones who are sung about; the singer calls from the side and points
  function pan48(q) {
    var side = function (w) { return flt48(sbg48(w, 80, { R: [58, -62], L: [-14, -62] }), 112, 196, 1, 1) + nte48(178, 104); }, big = function (h) { return flt48(h, 392, 190, 1.24, 0); };
    if (q === 0) return flt48(sbg48("Kim", 86, { L: [-40, -108], R: [40, -108] }), 300, 194, 1.3, 0) + nte48(150, 150) + nte48(450, 130);
    if (q === 1) return side("Dad") + big(sbb48("Ben", 80)); if (q === 2) return side("Mom") + big(sbb48("Grandpa", 80)); if (q === 3) return side("Grandma") + big(sbb48("queen", 80));
    if (q === 4) return flt48(sbg48("Kim", 86, { L: [-30, -112], R: [30, -112] }), 190, 214, 1.16, 1) + '<g class="cat48">' + gAt(410, 130, 1.1, bbl48(58, gAt(0, 34, 0.62, plt48("clean")))) + "</g>" + nte48(70, 120);
    if (q === 5) return flt48(bbl48(112, [["Mia", -62, 66], ["Kim", 0, 78], ["Ben", 62, 66]].map(function (k) { return gAt(k[1], k[2], 0.96, sgr48(k[0], { L: [-30, -104], R: [30, -104] })); }).join("")), 300, 200, 1.06, 0) + nte48(128, 140) + nte48(476, 130);
    if (q === 6) return side("Mom") + flt48(bbl48(104, gAt(0, 72, 1.16, ani48("ducks", "up"))), 400, 194, 1.08, 0); return gAt(48, 54, 0.84, all48());
  }
  function sng48(q) { var p = LS48[Math.min(7, q)]; return gAt(300, 40, 1, '<g class="pop28">' + (q > 6 ? snt48("We", "all clap!", "", { fs: 44, end: " " }) : snt48(p[0], p[1], p[2], { fs: 44, end: "!" })) + "</g>"); }
  function mine17() { return null; }
  function photo17(id) { return photo25(id, (nig48() + all48()).replace(/ class="(sou48|clb48)( b)?"/g, "").replace(/<g class="cla48( b)?">/g, '<g style="display:none">'), "", 520); }
  function song48(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, land = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; gtitle.innerHTML = "<b>🎷 The soul song</b><span>灵魂乐</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + nig48() + '</g><g id="ln">' + all48() + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎷 <b>Clap your hands!</b><small>跟着节拍一起拍手唱歌！点一点舞台，会冒泡泡！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) { var q = b < -0.15 ? -1 : Math.min(8, Math.floor((b + 0.15) / 4)); if (q === cur) return; cur = q; if (q < 0 || q > 7) { in28("ln", all48()); if (q > 7) in28("ln", pan48(7)); return in28("sgn", q < 0 ? "" : sng48(7).replace("pop28", "bobp34")); } in28("ln", pan48(q)); in28("sgn", sng48(q)); }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT48 - 4; if (!open && !land) words(b); if (b > 34.8 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    // the dishwasher is off: the bubbles sink into the hill of foam, and Grandpa holds one clean plate
    function down() {
      land = 1; in28("sgn", ""); in28("ln", '<g id="dn">' + all48() + "</g>"); SFX.fall47(); run37(T(1200), function (u) { pos40("dn", 0, 250 * u * u, 1); }, function () {
        SFX.pop48(); SFX.spl34(); in28("bg", kit48(gAt(520, 288, 0.94, dsw48(2, 0)))); in28("ln", [["queen", 66, 268], ["Dad", 138, 262], ["king", 352, 266], ["Mom", 424, 262]].map(function (q) { return gAt(q[1], q[2], 0.96, per48(q[0], { arm: "up", foam: 1 })); }).join("") + gAt(246, 322, 1, hil48(500, 82)) + gAt(246, 292, 1.3, dsh48({ L: [-31, -38], R: [30, -112], nocrown: 1 })) + gAt(288, 158, 0.72, plt48("clean")) + gAt(285, 146, 1.3, '<circle r="9" fill="#FF7AB0"' + s19("#8E1F5B", 3) + "/>") + [["Mia", 104, 316], ["Kim", 176, 322], ["Ben", 330, 318]].map(function (q) { return gAt(q[1], q[2], 0.96, per48(q[0], { arm: "up", foam: 1 })); }).join("") + gAt(210, 356, 1, hil48(420, 54)));
        SFX.cheer(); confetti(30); say("g7", function () { if (my !== run) return; open = true; land = 0; note("🎷 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }); });
    }
    function sing() { open = false; land = 0; cur = -9; S1 = 0; note(""); in28("bg", nig48()); say("song_plain", function () { if (my === run) down(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked() || land) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the very last thing on the finish card: whose plate is it? ---------- */
  function sho48() { return '<path d="M-34 0 Q-38 -20 -24 -34 Q-8 -40 0 -26 Q18 -18 32 -13 Q42 -8 38 0Z" fill="#E5272B"' + s19("#6B0F0A", 4) + '/><path d="M-36 0 H40"' + s19("#fff", 5) + '/><path d="M-4 -24 l10 -7 M4 -20 l10 -7"' + s19("#fff", 3) + "/>"; }
  function tzr48() { var hd = function (x, k) { return '<path d="M' + x + " 66 L" + (x + k * 34) + " 74" + '"' + s19("#1E2A4A", 13) + '/><path d="M' + x + " 66 L" + (x + k * 34) + " 74" + '"' + s19(k > 0 ? "#B5703A" : "#FF7A9C", 8) + '/><circle cx="' + (x + k * 38) + '" cy="75" r="8" fill="#F6C9A0"' + s19("#1E2A4A", 3) + "/>"; }; return '<div id="tz48" style="visibility:hidden"><svg viewBox="0 0 420 150" style="width:100%;max-width:420px;display:block;margin:6px auto 0">' + gAt(214, 146, 1.05, sho48()) + gAt(210, 112, 0.94, plt48("clean")) + hd(88, 1) + hd(332, -1) + gAt(86, 28, 1, R30(-78, -25, 156, 50, 13, "#fff", "#1E2A4A", 4) + tt9("My plate!", 0, 9, 27, K19, 800)) + gAt(330, 28, 1, R30(-84, -25, 168, 50, 13, "#fff", "#1E2A4A", 4) + tt9("Your plate?", 0, 9, 27, K19, 800)) + "</svg></div>"; }
  function tz48() { later(function () { var e = $("tz48"), h; if (!e) return; h = e.innerHTML; e.innerHTML = h; e.style.visibility = "visible"; later(function () { say("tz1", function () { say("tz2"); }); }, T(700)); }, T(1400)); }
  window.__party = function () { my17 = {}; end48(function () { __lefTest.startGame(4, 0); }); };
