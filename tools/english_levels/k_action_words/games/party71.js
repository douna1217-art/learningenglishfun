  /* ---------- between the games ---------- */
  var FL71 = [["To Teddy's town!", "开往小熊的小镇！"], ["Up, up, up!", "飞起来啦！"], ["Ben has an idea!", "Ben 想到一个好主意！"]];
  function fly71(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var N = FL71[i], my = run; gtitle.innerHTML = "<b>" + N[0] + "</b><span>" + N[1] + "</span>"; world('<g id="bg" pointer-events="none"></g>' + lay59(["p0", "p1", "p2", "p3", "fr", "fx", "st"])); in28("st", bar69([3, 6, 9][i])); pn31("<b>Look and listen!</b>", N[1]); var end = wait60(2, cb); say("f" + (i + 1), end);
    if (i === 0) { // the truck drives in, and the store hops from the tower into the town
      in28("bg", twn71(228, 1)); TW71.forEach(function (w, j) { if (w !== "store") in28("p" + j, gAt(TX71[j], 228, TK71, plc71(w, 0))); }); SFX.eng71(); var P = ["bed", "desk", "store"], S1 = 0;
      function trk(x, L, t) { return '<g transform="translate(' + x.toFixed(1) + ' 68) scale(0.82)">' + cab71(t) + flat71(t) + twr71(L, 0) + crn71(130, 60) + "</g>"; }
      return run37(T(2300), function (v) { in28("fr", trk(mix47(720, 330, es39(v)), P, -v * 800)); }, function () { SFX.hrn55(); in28("fr", trk(330, ["bed", "desk"], 0)); run37(T(900), function (v) { var p = arcp([330 + 82 * 0.82, 68 + 168 * 0.82], [226, 228], v, 30); in28("fx", gAt(p[0].toFixed(1), p[1].toFixed(1), mix47(0.574, TK71, v).toFixed(3), str70())); }, function () { in28("fx", ""); SFX.bom57(); in28("p1", gAt(226, 228, TK71, plc71("store", 0))); in28("bg", twn71(228, 1)); run37(T(1500), function (v) { in28("fr", trk(mix47(330, -190, v * v), ["bed", "desk"], -v * 700)); }, end); }); });
    }
    if (i === 1) { // Teddy hops out of the bus, gets balloons and flies away
      in28("bg", twn71(228, 1)); liv71(228, awk71(3)); return run37(T(700), function (v) { var p = arcp([478, 270], [330, 318], v, 30); in28("fr", gAt(526, 318, 0.8, bus70({ door: 1 })) + gAt(p[0].toFixed(1), p[1].toFixed(1), 0.6, ted70({ hat: 1, scarf: 1, shoes: 2, fly: 1 }))); }, function () { [0, 220, 440].forEach(function (d, j) { later(function () { SFX.pop39(); in28("fr", gAt(526, 318, 0.8, bus70({ door: 1 })) + gAt(330, 318, 0.6, bln71(j + 1))); }, T(d + 200)); });
        later(function () { SFX.whoosh(); run37(T(2200), function (v) { in28("fr", gAt(526, 318, 0.8, bus70({})) + rot71(330 + 26 * Math.sin(v * 9), 318 - 330 * v * v, 0.6, 6 * Math.sin(v * 9), bln71(3))); }, end); }, T(1100)); });
    }
    in28("bg", twn71(300, 0)); liv71(300, awk71(3).concat(["store"])); run37(T(900), function (v) { in28("fr", gAt(200, 318 - 10 * Math.abs(Math.sin(v * 9.4)), 0.7, ted70({ hat: 1, scarf: 1, shoes: 2, fly: 1 })) + gAt(mix47(690, 400, es39(v)).toFixed(1), 322 - 5 * Math.abs(Math.sin(v * 12)), 1.5, person17("Ben", {}))); }, function () { SFX.chime(); in28("fx", '<g class="pop69">' + '<circle cx="372" cy="150" r="7" fill="#fff"' + s19(K19, 4) + "/>" + '<circle cx="352" cy="132" r="10" fill="#fff"' + s19(K19, 4) + "/>" + R30(44, 34, 330, 92, 40, "#fff", K19, 5) + gAt(66, 38, 0.48, mac71(["bed", "slide", "desk", "bus"], -1)) + "</g>"); later(end, T(2400)); });
  }
  /* ---------- the ending: the evening; something moves under the blanket ---------- */
  function eve71() { return rom71({ late: 1, wx: 240 }) + TW71.map(function (w, i) { return gAt([28, 78, 130, 180][i], 262, 0.29, wht70(w)); }).join(""); }
  function bedy71(l, t) { return gAt(442, 316, 2, (l ? bed70({ lump: 1 }) : bed70({}) + gAt(4, -46, 0.62, ted70({ fly: 1 })) + '<path d="M-24 -44 H56 Q64 -44 64 -38 V-22 H-24Z" fill="#7CC4EE"' + s19("#174A74", 5) + "/>")); }
  function end71(done) {
    run++; var my = run, B = 1, open = false; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🌙 Good night!</b><span>晚安，小熊！</span>";
    world('<g id="bg" pointer-events="none">' + eve71() + "</g>" + lay59(["bd", "be", "fx"]) + '<g id="e0" class="tapc"></g>' + lay59(["st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！");
    function ben(o) { in28("be", gAt(236, 324, 1.6, person17("Ben", o))); } in28("bd", bedy71(1)); ben({});
    later(function () { ben({ face: "o" }); }, T(2300)); say("g0", function () { SFX.gig55(); in28("bd", '<g class="wgl71">' + bedy71(1) + "</g>"); in28("e0", hitAt(442, 220, 320, 210)); pn31("<b>👂 Listen and tap!</b>", "点一点会动的地方，看看是谁！", lis69()); $("hear").addEventListener("click", function () { if (!B && !locked()) say("g1"); }); B = 0; say("g1"); });
    ends37("e", 0, function () { if (my !== run || B || locked()) return; B = 2; hush(); in28("e0", ""); SFX.whoosh(); in28("bd", bedy71(0)); SFX.gig55(); SFX.cheer(); ben({}); in28("fx", tag69("bed", 442, 300) + shn69(356, 130) + shn69(540, 130)); confetti(30); say("g2", function () { say("g3", function () { if (my !== run) return; open = true; nextBtn(function () { song71(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }); });
    window.__p = function () { return { can: my === run && !B && !locked(), open: open, X: [442], Y: [220], O: ["bed"], st: 0 }; };
  }

  /* ---------- the song: a tarantella, round and round. Who is named jumps up. song_plain.mp3 (our own words and tune) ---------- */
  var BT71 = 0.5, IN71 = 4, NM71 = [[4, 5, "bus"], [5, 6.2, "slide"], [8, 9, "bed"], [9, 10, "desk"], [12, 13, "home"], [13, 14, "school"], [14, 15, "park"], [15, 16, "store"], [24, 28, "teddy"], [28, 29.6, "bus"], [29.6, 32, "teddy"]], X71 = { home: [66, 196], school: [190, 196], park: [410, 196], store: [534, 196], bed: [72, 314], desk: [186, 314], slide: [404, 314], bus: [512, 314] };
  function dnc71(b) {
    var END = b >= 32 && b < 35.8, play = b >= 0 && b < 36, who = NM71.filter(function (q) { return b >= q[0] - 0.12 && b < q[1]; }).map(function (q) { return q[2]; }), u = play ? b * 1.5708 : 0, ut = Math.abs(Math.sin(b * 3.1416));
    function one(w, i) {
      var on = who.indexOf(w) >= 0, p = X71[w], pl = PLC70.indexOf(w) >= 0, k = (pl ? 0.6 : w === "slide" ? 0.6 : 0.66) * (on ? 1.2 : 1), x = p[0] + (play ? 9 * Math.cos(u + i * 0.8) : 0), y = p[1] + (play ? 5 * Math.sin(u + i * 0.8) : 0) - (on ? 14 : END ? 14 * ut : 3) * (play ? ut : 0), r = play ? (on ? 7 : 3.5) * Math.sin(b * 3.1416 + i) : 0;
      return rot71(x, y, k.toFixed(2), r, w === "bus" ? bus70({ run: play, lit: on, ted: on && b > 27 }) : pl ? plc71(w, 1, 0) : toy71(w)) + (on ? tag69(w, Math.min(528, Math.max(72, p[0])), pl ? 74 : 200, 0.72) : "");
    }
    var L = PLC70.concat(THG70), f = function (z) { return who.indexOf(z) >= 0 ? 1 : 0; }, h = L.map(function (w, i) { return [w, i]; }).sort(function (p, q) { return (THG70.indexOf(p[0]) < 0 ? 0 : 1) - (THG70.indexOf(q[0]) < 0 ? 0 : 1) || f(p[0]) - f(q[0]); }), T1 = f("teddy"), hid = who.indexOf("bus") >= 0 && b > 27;
    return h.slice(0, 4).map(function (z) { return one(z[0], z[1]); }).join("") + gAt((300 + (play ? 12 * Math.sin(u) : 0)).toFixed(1), (234 - (play ? 6 * ut : 0)).toFixed(1), 1.25, person17("Ben", { arm: play ? "up" : undefined })) + h.slice(4).map(function (z) { return one(z[0], z[1]); }).join("") + (hid ? "" : '<g transform="translate(300 ' + (322 - (play ? (T1 || END ? 20 : 8) * ut : 0)).toFixed(1) + ") scale(" + (play ? Math.cos(u).toFixed(2) < 0 ? -1 : 1 : 1) * (T1 ? 1.02 : 0.86) + " " + (T1 ? 1.02 : 0.86) + ')">' + ted70({ scarf: 1, hat: 1, shoes: 2, fly: play && (T1 || END || Math.floor(b) % 2 === 0) }) + "</g>");
  }
  function song71(done) {
    run++; var my = run, open = false, S1 = 0, lz = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🪘 Round the Town</b><span>绕着小镇转圈跳</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none">' + rom71({ late: 1, wx: 240, y: 200 }) + '</g><g id="ln"></g><g id="sgn"></g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🪘 <b>Sing and dance!</b><small>一起转圈跳舞！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT71 - IN71, t = Date.now(); if (!open && t - lz > 30) { lz = t; in28("ln", dnc71(b)); } if (b > 32 && !S1) { S1 = 1; confetti(60); in28("sgn", tag69("Hey!", 300, 48, 1.1)); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; S1 = 0; note(""); in28("sgn", ""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", dnc71(-4)); note("🪘 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: the child's own machine (a tap: Teddy hops) ---------- */
  function mine17() { return null; }
  function pho17(u) { return rom71({ nowin: 1, pic: 0, y: 206 }) + gAt(0, 40, 1, mac71(my17.ord || ["bed", "slide", "desk", "bus"], -1) + (u ? '<g class="hop69">' : "<g>") + td71(546, MY71 + 2) + "</g>") + (u ? shn69(480, 90) + shn69(580, 80) + shn69(300, 70) : ""); }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + pho17(0) + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Tap your machine! <small>点一点你搭的机关！</small></div>'; }
  function tz67() { var J = 0, fp = $("fp"); if (fp) fp.addEventListener("click", function () { J++; SFX.boi55(); SFX.cheer(); fp.innerHTML = pho17(1); }); window.__fb = function () { return J; }; say("tz1"); }
  function her71() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="scale(1 1.15)">' + twn71(196, 1) + "</g>" + gAt(96, 236, 0.92, plc71("home", 1, 0)) + gAt(300, 236, 0.86, plc71("school", 1, 0)) + gAt(504, 236, 0.92, plc71("store", 1, 0)) + gAt(160, 340, 1.1, bus70({ ted: 1, lit: 1 })) + gAt(440, 362, 1.35, bln71(3)) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end71(function () { __lefTest.startGame(4, 0); }); };
