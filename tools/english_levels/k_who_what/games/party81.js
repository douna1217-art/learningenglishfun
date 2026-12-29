  /* ---------- between the games: Leo comes one step closer ---------- */
  var FL81 = [["Everybody helps!", "搬家车空了！咦，篱笆上面有一双眼睛！"], ["A hand says hello!", "海报挂好了！看，一只小手在打招呼！"], ["Kim and Leo are friends!", "Kim 和 Leo 成了好朋友！游行要开始啦！"]];
  function hdc81(t, h) { return R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(110, 60, 0.8, "#fff") + cld65(480, 50, 0.6, "#fff") + (h || "") + '<svg x="0" y="0" width="600" height="330" viewBox="150 100 300 165">' + hdg80(110, 270, 380, t) + "</svg>"; }
  // the poster on the fence
  function fen81(h) { return R30(0, 0, 600, 330, 0, "#BDE6FB") + R30(0, 250, 600, 90, 0, "#8FCB74", "#4E8F45", 4) + hdg80(330, 262, 300, h) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M' + (12 + i * 40) + " 306 V148 L" + (28 + i * 40) + " 128 L" + (44 + i * 40) + ' 148 V306Z" fill="#fff"' + s19("#8A96B0", 4) + "/>"; }).join("") + gAt(166, 206, 1.24, '<g transform="translate(' + -PO81[0] + " " + -PO81[1] + ')">' + R30(PO81[0] - 74, PO81[1] - 72, 148, 152, 6, "#fff", "#8A5628", 6) + ["parcel", "mal", "gma"].map(function (w, i) { return gAt(PO81[0] + SL81[i][0], PO81[1] + SL81[i][1], 1, pic81(w)); }).join("") + "</g>"); }
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var N = FL81[i], end = wait60(2, function () { cb(); }); gtitle.innerHTML = "<b>" + N[0] + "</b><span>" + N[1] + "</span>"; world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["fx", "st"])); in28("st", bar69([3, 6, 9][i])); pn31("<b>Look and listen!</b>", N[1]); say("f" + (i + 1), end);
    if (i === 0) { in28("bg", hdc81(0)); SFX.rub55(); later(function () { SFX.pop(); in28("bg", hdc81(1)); }, T(600)); later(function () { SFX.pop39(); in28("bg", hdc81(2)); later(end, T(1500)); }, T(1500)); }
    else if (i === 1) { in28("bg", fen81(0)); SFX.chime(); later(function () { SFX.pop39(); in28("bg", fen81(3)); in28("fx", shn69(430, 90) + shn69(540, 110)); later(end, T(1500)); }, T(1700)); }
    else { in28("bg", str81(gAt(220, 316, 1.4, per80("kim", "wave")) + gAt(380, 316, 1.4, per80("leo", "clap", { bare: 1 })))); in28("fx", shn69(300, 170) + shn69(120, 210) + shn69(480, 210)); SFX.chime(); mus81(2, 12); later(end, T(3000)); }
  }
  /* ---------- the party: everybody in the street ---------- */
  function par81(v) { return str81(OR81.map(function (p, i) { return pai81(p, [70, 188, 366, 484][i], [124, 244, 422, 540][i], 206, 0.56, v || "march"); }).join("")); }
  function end81(done) {
    run++; var my = run, open = false; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🎸 The street party!</b><span>街上开派对啦！</span>"; world('<g pointer-events="none">' + par81() + "</g>" + lay59(["ck", "st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！");
    in28("ck", gAt(210, 322, 1.24, per80("kim", "clap", { bare: 1 })) + gAt(390, 322, 1.24, per80("leo", "clap", { bare: 1 }))); mus81(4, 14); confetti(40);
    say("g1", function () { if (my !== run) return; open = true; nextBtn(function () { song81(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); });
    window.__p = function () { return { can: false, open: open, X: [], Y: [], O: [], st: 0 }; };
  }
  /* ---------- the song: a rockabilly with a slapped bass; two knocks at the big door, it opens, and there is the answer. song_plain.mp3 (our own words, beat and tune) ---------- */
  var SB81 = 0.36, IN81 = 4, SA81 = [["who", "gpa"], ["what", "drum"], ["who", "leo"], ["what", "kite"]], KN81 = [-4, -3.33, -2, -1.33, 7, 7.67, 15, 15.67, 23, 23.67, 31, 31.67, 39.4, 43.6, 44];
  function big81d(open, h) { return gAt(300, 214, 1, R30(-70, -176, 140, 178, 6, "#8A5628", K19, 6) + (open ? R30(-60, -166, 120, 166, 3, "#FFE98A") + (h || "") + '<path d="M-60 -166 L-104 -178 V12 L-60 0Z" fill="#D9583A"' + s19(K19, 5) + "/>" : R30(-60, -166, 120, 166, 3, "#D9583A", K19, 4) + '<circle cy="-112" r="15" fill="#FFC93C"' + s19(K19, 4) + '/><circle cy="-112" r="8" fill="#1E2A4A"/><circle cx="44" cy="-76" r="6" fill="#FFC93C"' + s19(K19, 3) + "/>")); }
  function sgb81(L) { return R30(0, 0, 600, 330, 0, "#33396F") + [[40, 50], [150, 40], [450, 42], [566, 52]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3B0"/>'; }).join("") + hse80(66, 190, 0.8, { lit: 1 }) + hse80(530, 190, 0.8, { lit: 1, c: "#BFE0F2", r: "#8C5BC9" }) + R30(-6, 188, 612, 150, 0, "#8A86A8", "#4A4670", 5); }
  function song81(done) {
    run++; var my = run, open = false, lz = 0, now = "", fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎸 Knock, Knock, Rock!</b><span>咚咚咚，摇滚舞</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none"><g id="bg"></g>' + lay59(["cw", "dr", "tg", "k1", "k2"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🎸 <b>Dance with Kim and Leo!</b><small>跟着节拍，一起跳舞吧！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    function crew(h) { return (h ? "" : gAt(36, 246, 0.62, per80("gpa", "clap", { bare: 1 }))) + gAt(182, 236, 0.62, per80("gma", "clap", { bare: 1, off: 0.2 })) + gAt(418, 236, 0.62, per80("bak", "clap", { bare: 1, off: 0.1 })) + gAt(564, 246, 0.62, per80("mal", "clap", { bare: 1, off: 0.3 })); }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB81 - IN81, t = Date.now(), v = Math.floor(b / 8), q = b >= 0 && b < 32 ? SA81[v] : null, a = q && b - v * 8 >= 3.9 && b - v * 8 < 6.9, k = b < 0 ? "in" : q ? v + (a ? "a" : "q") : b < 36 ? "r1" : b < 40 ? "r2" : "end";
      if (!open && t - lz > 30) {
        lz = t; if (k !== now) {
          now = k; if (k === "in") in28("bg", sgb81()); in28("cw", crew(k === "in" || k[0] === "0")); /* the one behind the door is not in the crowd */ in28("dr", ""); in28("tg", "");
          if (q) { in28("dr", big81d(a, a ? gAt(0, -4, siz81(q[1], pp81(q[1]) && big81(q[1]) ? 156 : 124), one81(q[1], "wave", { bare: 1 })) : "")); in28("tg", a ? "" : '<g class="pop69" style="transform-origin:300px 245px">' + R30(200, 214, 200, 62, 18, "#fff", CO81[q[0]], 6) + tt9(q[0] === "who" ? "Who is it?" : "What is it?", 300, 256, 36, CO81[q[0]], 800) + "</g>"); if (a) confetti(10); }
          else if (k === "in") in28("dr", big81d(0)); else if (k === "end") { confetti(50); in28("dr", big81d(1, gAt(0, -4, 0.8, tng80("balloons")))); }
          else { var W = k === "r1" ? "who" : "what"; in28("dr", '<g class="pop69" style="transform-origin:300px 125px">' + R30(170, 36, 260, 178, 22, "#fff", CO81[W], 7) + tt9(WQ81[W], 300, 86, 46, CO81[W], 800) + (W === "who" ? gAt(236, 200, 0.5, per80("gma")) + gAt(300, 200, 0.5, per80("bak")) + gAt(364, 200, 0.5, per80("mal")) : gAt(226, 194, 0.92, tng80("drum")) + gAt(300, 206, 0.92, tng80("kite")) + gAt(372, 194, 0.92, tng80("lamp"))) + "</g>"); }
        }
        var z = 0; KN81.forEach(function (x) { if (b >= x && b < x + 0.3) z = 1 - (b - x) / 0.3; }); mv73("dr", 5 * z * Math.sin(b * 40), 0, 1); mv73("cw", 0, -6 * Math.abs(Math.sin(b * 1.5708)), 1);
        [["k1", 118, "kim", 1], ["k2", 482, "leo", -1]].forEach(function (d) { if (!$(d[0]).innerHTML) in28(d[0], per80(d[2], "dance", { bare: 1, t: 0.72 })); mv73(d[0], d[1] + (d[2] === "leo" ? 220 * Math.max(0, Math.min(1, (b - 14.6) / 1.2, (24.6 - b) / 1.2)) : 0) + d[3] * 14 * Math.sin(b * 1.5708), 322 - 12 * Math.abs(Math.sin(b * 3.1416)), 1.2, 6 * Math.sin(b * 1.5708)); });
      }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function clear() { ["cw", "dr", "tg", "k1", "k2"].forEach(function (k) { in28(k, ""); mv73(k, 0, 0, 1); }); }
    function after() { open = true; clear(); in28("bg", nig81(0)); say("n_kim", function () { if (my !== run || !open) return; in28("bg", nig81(1)); say("n_leo", function () { if (my !== run || !open) return; note("🎸 Tap the stage to sing again! 点一点舞台，再唱一遍！"); window.__bow = 1; }); }); }
    function sing() { open = false; now = ""; window.__bow = 0; note(""); clear(); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- night: two open windows with light, a tight red string ---------- */
  function nwn81(x, f, c, on) { return R30(x - 130, 60, 260, 290, 4, c, K19, 6) + '<path d="M' + (x - 150) + " 66 L" + x + " 4 L" + (x + 150) + ' 66Z" fill="' + (f ? "#8C5BC9" : "#D9583A") + '"' + s19(K19, 6) + "/>" + R30(x - 88, 88, 176, 170, 6, "#FFE98A", K19, 6) + '<svg x="' + (x - 85) + '" y="91" width="170" height="164" viewBox="' + (x - 85) + ' 91 170 164">' + gAt(x + (f ? 14 : -14), 306, 1.6, (f ? '<g transform="scale(-1 1)">' : "<g>") + per80(f ? "leo" : "kim", "ear", { still: 1 }) + "</g>") + "</svg>" + '<path d="M' + (x - 100) + " 262 H" + (x + 100) + '"' + s19(K19, 15) + '/><path d="M' + (x - 99) + " 262 H" + (x + 99) + '"' + s19("#fff", 7) + "/>" + (on ? '<g class="pop69">' + (f ? '<path d="M-34 -6 q-8 9 0 18 M-46 -13 q-14 16 0 32" fill="none"' : '<path d="M34 -6 q8 9 0 18 M46 -13 q14 16 0 32" fill="none"') + s19("#fff", 5) + ' transform="translate(' + (x + (f ? -70 : 70)) + ' 130)"/></g>' : ""); }
  function nig81(w, g) { var a = 141 - 14 + 80, y = 306 - 1.6 * 83.5; return R30(0, 0, 600, 330, 0, "#26346A") + '<circle cx="300" cy="62" r="24" fill="#FFF3B0"/>' + [[250, 120], [350, 110], [300, 24], [276, 230]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3B0"/>'; }).join("") + R30(-6, 296, 612, 40, 0, "#3E6E5E") + nwn81(141, 0, "#FFD9A0", w === 0) + nwn81(459, 1, "#BFE0F2", w === 1) + str80(a, y, 600 - a, y, g || 0); }
  function mine17() { return null; }
  function pho17(u) { return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + nig81(u) + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>"; }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + pho17() + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Tap the telephone! <small>点一点纸杯电话！</small></div>'; }
  function tz67() { var J = 0, fp = $("fp"); if (fp) fp.addEventListener("click", function () { var w = J++ % 2; hush(); SFX.buz81(); fp.innerHTML = pho17(w); say(w ? "n_leo" : "n_kim"); }); window.__fb = function () { return J; }; say("tz1"); }
  function her81() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + R30(-6, -6, 612, 390, 0, "#BDE6FB") + cld65(300, 60, 0.9, "#fff") + R30(-6, 280, 612, 110, 0, "#8FCB74", "#4E8F45", 5) + gAt(130, 372, 2.2, per80("kim", "ear")) + gAt(470, 372, 2.2, '<g transform="scale(-1 1)">' + per80("leo", "ear") + "</g>") + str80(240, 188, 360, 188, 0) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end81(function () { __lefTest.startGame(4, 0); }); };
