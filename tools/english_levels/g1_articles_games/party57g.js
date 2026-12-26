  /* ---------- between the games: the baby hops ahead by itself, the picture follows ---------- */
  function fly57(i, cb) {
    run++; var my = run, T7 = [["The sled", "跟着小宝宝，去雪山滑雪橇！"], ["The machine", "跟着小宝宝，去玩抓娃娃机！"], ["The theatre", "跟着小宝宝，去看小剧场！"], ["The party", "跟着小宝宝，派对开始啦！"]][i]; ["__a", "__b", "__c", "__d", "__k"].forEach(function (k) { window[k] = null; }); var svg = function (x, h) { return gAt(x, 0, 1, '<svg width="600" height="330" viewBox="0 0 600 330">' + hil57() + h + "</svg>"); };
    gtitle.innerHTML = "<b>🐾 " + T7[0] + "</b><span>" + T7[1] + "</span>"; world('<g id="pn">' + svg(0, plc57(i)) + svg(599.500, plc57(i + 1)) + '</g><g id="ho">' + bab57({ face: "laugh", arm: "up", run: 1 }) + "</g>");
    pn31("<b>Follow the baby!</b>", T7[1]); var end = both47(function () { cb(); }), n = 0; say("f" + (i + 1), end);
    run37(T(3900), function (u) { var e = es39(Math.min(1, Math.max(0, (u - 0.1) / 0.75))), k = Math.floor(u * 9); if (k > n) { n = k; SFX.hop57(); } pos40("pn", -600 * e, 0, 1); pos40("ho", mix47(110, 420, u), 312 - 46 * Math.abs(Math.sin(u * 28.27)), 0.86, 5 * Math.sin(u * 28)); }, end);
  }

  /* ---------- the ending: the child is the seller. What does it hide, which cloth, ring the bell; the friends guess wrong, the baby pulls the cloth away ---------- */
  var OW57 = ["drum", "umbrella", "kite"], OC57 = ["red", "blue", "yellow"];
  function end57(done) {
    run++; var my = run, open = false, st = 0, B = 0, X = [120, 300, 480], Y = 230, w = "", col = "red", C0 = "red"; gtitle.innerHTML = "<b>🎁 What is under the cloth?</b><span>布底下是什么？</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    var fr = function (f) { in28("fr", gAt(66, 306, 1.05, frog20({ face: f, arm: f ? "" : "up" })) + gAt(540, 306, 1.1, '<g transform="scale(-1 1)">' + duck18({}) + "</g>")); };
    world(gdn57() + flg57(18) + ptb57(120, 196, 360) + '<g id="fr"></g><g id="by"></g><g id="bk"></g><g id="bt"></g><g id="se" pointer-events="none"></g><g id="fx" pointer-events="none"></g><g id="hd" pointer-events="none"></g>'); pn31("<b>Now you are the seller!</b>", "现在你来当卖家！");
    function ask1() { st = 1; X = [120, 300, 480]; Y = 236; task("What do you hide?", "你想藏什么？自己选！怎么选都对！"); in28("bt", OW57.map(function (t, i) { return btn40("ow" + i, X[i], Y + 74, (t === "kite" ? pcd57(t, { t: 1, w: 150, h: 148, k: 0.92 }).replace("translate(0 -38)", "translate(0 -54)") : pcd57(t, { t: 1, w: 150, h: 148, k: 1.05 })) + hitAt(0, -74, 156, 154), 10, 10); }).join("")); OW57.forEach(function (t, i) { ends37("ow", i, pick); }); say("g1"); }
    function bsk(u, h, b) { in28("bk", gAt(300, 312, 1.12, '<g class="' + (b || "") + '">' + bsk57(col, { h: h ? thg57(w) : "", up: u, nc: u === -1 }) + "</g>")); }
    function ask2() { st = 2; B = 0; X = [120, 300, 480]; Y = 246; in28("bk", ""); task("What colour is the cloth?", "再选一块布！"); in28("bt", OC57.map(function (c, i) { return btn40("ow" + i, X[i], Y + 58, bsk57(c) + hitAt(0, -56, 150, 130), 10, 10); }).join("")); OC57.forEach(function (c, i) { ends37("ow", i, pick); }); say("g2"); }
    function ask3() { st = 3; B = 0; X = [470]; Y = 262; task("Ring the bell!", "摇一摇铃铛，客人就来啦！"); bsk(0); in28("bt", btn40("ow0", 470, 304, '<g class="rck57">' + thg57("bell") + "</g>" + hitAt(0, -40, 110, 110), 10, 10)); ends37("ow", 0, pick); say("g3"); }
    function pick(i) {
      if (my !== run || locked() || B || open) return; B = 1; hush(); in28("bt", ""); if (st === 1) { w = OW57[i]; col = "red"; SFX.chime(); in28("fx", '<g id="ff">' + thg57(w) + "</g>"); bsk(-1, 0); return run37(T(700), function (u) { pos40("ff", mix47(X[i], 300, u), mix47(290, 246, u) - 90 * Math.sin(u * 3.14), 1.12); }, function () { SFX.plop34(); in28("fx", ""); bsk(-1, 1); confetti(14); later(ask2, T(500)); }); }
      if (st === 2) { col = OC57[i]; SFX.chime(); set57("own", [w, col]); bsk(1, 1); SFX.whoosh(); return run37(T(600), function (u) { bsk(1 - es39(u), 1); }, function () { bsk(0); SFX.plop34(); later(ask3, T(300)); }); }
      SFX.bel57(0.5); later(function () { SFX.bel57(0.5); }, T(300)); fr(); SFX.rib39(); later(call, T(700));
    }
    function bub(x, t, tail) { return gAt(x, 92, 1, '<g class="pop28"><path d="M' + tail * 24 + " 56 L" + tail * 62 + " 96 L" + tail * -6 + ' 58Z" fill="#fff"' + s19("#1E2A4A", 4) + "/>" + R30(-76, -62, 152, 124, 18, "#fff", "#1E2A4A", 4) + gAt(0, 26, 0.86, t === "cow" ? gAt(0, 0, 0.78, cow39({})) : thg57(t)) + txt57(({ cow: "A cow?", dragon: "A dragon?", elephant: "An elephant?", octopus: "An octopus?" })[t], 0, 52, 23) + "</g>"); }
    // the word a or an is said; the guesses fit the word, but they are wrong
    function call() {
      var an = w === "umbrella", g = an ? ["elephant", "octopus"] : ["cow", "dragon"], k = an ? "gn" : "ga"; task("What is in the basket?", "客人们猜一猜！"); in28("se", sc57("I have " + (an ? "an" : "a") + " ...!", 300, 40, 32, { max: 240, pop: 1 })); bsk(0, 0, "rck57");
      say("q1_" + (an ? "an" : "a"), function () { in28("fx", bub(92, g[0], -1)); SFX.pop39(); say(k + "1", function () { in28("fx", bub(92, g[0], -1) + bub(508, g[1], 1)); SFX.pop39(); say(k + "2", function () { in28("se", ""); in28("fx", ""); in28("by", '<g id="ba">' + bab57({ arm: "up", run: 1 }) + "</g>"); SFX.pep57(); say("g5"); run37(T(900), function (u) { pos40("ba", mix47(660, 420, u), 308 - 14 * Math.abs(Math.sin(u * 16)), 1); }, function () { later(pull, T(600)); }); }); }); });
    }
    function pull() { SFX.whoosh(); run37(T(600), function (u) { in28("bk", gAt(300, 312, 1.12, bsk57(col, { h: thg57(w), nc: 1 })) + gAt(300 + 260 * u, 312 - 120 * Math.sin(u * 2.2), 1.12, '<g transform="rotate(' + 40 * u + ')">' + cloth57(col) + "</g>")); }, function () { SFX.chime(); bsk(-1, 1, "hop57"); confetti(30); var t = (w === "umbrella" ? "An " : "A ") + w + "!"; in28("se", sc57(t, 300, 40, 42, { max: 320, pop: 1 })); task(t, ""); var u2 = both47(fin); say("r_" + w, u2); later(function () { bsk(-1, 0); SFX.pop39(); in28("by", gAt(w === "umbrella" ? 440 : 430, 308, 1, use57(w, 1))); if (w === "drum") [0, 1, 2, 3, 4, 5].forEach(function (i) { later(SFX.bom57, T(i * 300)); }); later(u2, T(1800)); }, T(1800)); }); }
    function fin() { if (my !== run) return; fr(); SFX.fanfare(); confetti(40); task("The party starts!", "派对开始啦！"); say("g8", function () { if (my !== run) return; open = true; nextBtn(function () { song57(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }
    window.__p = function () { return { can: my === run && !open && !B && st > 0 && !!$("ow0"), open: open, X: X, Y: X.map(function () { return Y; }), O: ["go"], w: "go", st: st, n: st }; };
    ask1();
  }
  function cloth57(c) { var a = bsk57(c); return a.slice(a.lastIndexOf("<g", a.indexOf("M-72 -52")), a.lastIndexOf('<g transform="translate(0 -34)')); } // only the cloth of a basket

  /* ---------- the Dixieland song. song_plain.mp3 (our own words and tune): BT57 seconds a beat, 8 beats of intro, 8 beats a line ---------- */
  var BT57 = 0.3;
  function dan57(h, x, y, s, i, c) { return gAt(x, y, s, '<g class="' + (c || "jig57") + (i % 2 ? " b" : "") + '">' + h + "</g>"); }
  function umbs57() { return [["boy", 116, "#E5483D"], ["girl", 300, "#FFC93C"], ["wizard", 484, "#4DB848"]].map(function (q, i) { return gAt(q[1], 250, 0.72, '<g class="umu57" style="animation-delay:-' + i * 0.3 + 's">' + per48(q[0], { R: [32, -78] }) + gAt(32, -66, 0.62, umb47(q[2])) + '<circle cx="32" cy="-78" r="7" fill="#F6C9A0"' + s19("#1E2A4A", 3) + "/></g>"); }).join(""); }
  function band57(n) { return mus57("horn", "king", 60, 262, 0.86, 0) + mus57("tuba", "farmer", 172, 262, 0.86, 1) + mus57("banjo", "Mom", 428, 262, 0.86, 0) + mus57("block", "Dad", 538, 262, 0.86, 1); }
  function str57(n) { return gdn57(n) + '<g class="prd57">' + [0, 1, 2, 3, 4, 5].map(function (i) { return gAt(i * 150 - 20, 222, 0.62, '<path d="M0 0 V-40"' + s19("#5A3410", 13) + '/><circle cy="-74" r="42" fill="' + (n ? "#1F5C3A" : "#5CB85A") + '"' + s19(n ? "#0E3A22" : "#1F6B2B", 5) + "/>"); }).join("") + "</g>" + '<path d="M0 258 H600 V330 H0Z" fill="' + (n ? "#5B6B9C" : "#E9D3A6") + '"/><path d="M0 258 H600"' + s19(n ? "#33425E" : "#A8834A", 4) + "/>"; }
  function me57(m) { var q = own57(); return use57(q[0], m); }
  function pls57(m) { return ["a", "an", "the"].map(function (t, i) { return gAt([176, 300, 424][i], 268, 1, '<g class="' + (m ? "hpy57" + (i % 2 ? " b" : "") : "") + '">' + plt57(t, { fs: 54, w: 112, h: 92 }) + "</g>"); }).join(""); }
  function ln57(q) {
    var n = q === 5, bg = str57(n), m = "", f = "";
    if (q === 0) m = dan57(thg57("apple"), 240, 318, 1.5, 0) + dan57(thg57("pear"), 370, 318, 1.5, 1);
    if (q === 1) return bg.replace('<g class="prd57">', '<path d="M190 214 Q300 74 410 214Z" fill="#7DBB68"/><g>') + gAt(300, 147, 0.62, '<g class="rck57">' + egg57() + "</g>") + band57() + gAt(214, 322, 1.1, frog20({ arm: "up" })) + gAt(386, 322, 1.1, '<g transform="scale(-1 1)">' + duck18({}) + "</g>");
    if (q === 2) m = dan57(egg57(), 300, 324, 1.35, 0, "gig57") + gAt(214, 290, 1, '<g class="bt57"><path d="M0 0 L18 -10 M-6 -18 H14 M0 -36 L18 -26"' + s19("#E08A00", 6) + "/></g>") + gAt(386, 290, 1, '<g class="bt57 b"><path d="M0 0 L-18 -10 M6 -18 H-14 M0 -36 L-18 -26"' + s19("#E08A00", 6) + "/></g>");
    if (q === 3) m = '<g id="hb" visibility="hidden">' + gAt(300, 326, 1.35, gAt(0, -14, 1, bab57({ face: "laugh", arm: "up" })) + shl57()) + gAt(300, 150, 1.2, '<g class="umu57">' + cap57() + "</g>") + '</g><g id="wh" class="gig57">' + gAt(300, 326, 1.35, egg57({ c: 3 })) + "</g>";
    if (q === 4) f = '<g id="su">' + gAt(300, 84, 1, sun53(44)) + "</g>";
    if (q === 5) f = '<g id="mo">' + gAt(300, 84, 1, mon57()) + "</g>" + [[90, 60], [180, 110], [430, 50], [520, 116], [240, 34]].map(function (p) { return star31(p[0], p[1], 8, "#FFE98A", "#C98A1C"); }).join("");
    if (q === 6) m = pls57(1);
    if (q === 4 || q === 5) return bg.replace('<path d="M0 214', f + '<path d="M0 214') + band57() + dan57(me57(1), 300, 322, 0.96, 0) + dan57(frog20({ arm: "up" }), 200, 322, 0.96, 1) + dan57('<g transform="scale(-1 1)">' + duck18({}) + "</g>", 402, 322, 1, 1);
    if (q === 7 || q < 0 || q > 7) m = dan57(me57(1), 300, 322, 1.12, 0, "") + dan57(frog20({ arm: "up" }), 186, 322, 1.05, 1) + dan57('<g transform="scale(-1 1)">' + duck18({}) + "</g>", 416, 322, 1.1, 0);
    return bg + (q > 0 && q < 7 ? "" : umbs57()) + band57() + m;
  }
  function mon57() { return '<circle r="42" fill="#FFF3B0"' + s19("#C98A1C", 5) + '/><circle cx="-14" cy="-16" r="7" fill="#F0DC8A"/><circle cx="20" cy="14" r="9" fill="#F0DC8A"/><path d="M-20 -2 q6 6 12 0 M6 -2 q6 6 12 0 M-10 16 Q0 26 10 16" fill="none"' + s19("#8A5A08", 4) + "/>"; }
  var LT57 = ["An apple, a pear!", "An egg over there!", "The egg, tap, tap, tap!", "The egg goes crack, crack!", "The sun in the sky!", "The moon, oh so high!", "A, an, and the!", "Come sing it with me!"];
  function song57(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎺 The party song</b><span>派对之歌</span>";
    world('<g class="tapc" id="swt"><g id="ln">' + ln57(-1) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎺 <b>Clap, dance and sing!</b><small>跟着小号和班卓琴拍手跳舞！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) { var q = b < -0.3 ? -1 : b > 65 ? 8 : Math.min(7, Math.floor((b + 0.3) / 8)); if (q === cur) return; cur = q; if (q < 0 || q > 7) { in28("ln", ln57(-1)); return in28("sgn", ""); } in28("ln", ln57(q)); in28("sgn", sgt57(q)); if (q === 7 || q === 3) confetti(30); }
    function sgt57(q) { return sc57(LT57[q], 300, 34, 38, { max: 580, pop: 1 }); }
    // the sun goes down at the end of its line, the moon comes up at the start of the next one
    function sky(b) { if (cur === 4) { var u = Math.max(0, Math.min(1, (b - 37.6) / 2)); pos40("su", 0, 54 + 190 * u * u, 1); } if (cur === 5) { var v = Math.max(0, Math.min(1, (b - 39.7) / 1.3)); pos40("mo", 0, 54 + 170 * (1 - es39(v)), 1); } if (cur === 3 && b > 27.6 && $("wh") && $("wh").innerHTML) { in28("wh", ""); $("hb").setAttribute("visibility", "visible"); sparkle(300, 230, true); } }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT57 - 8; if (!open) { words(b); sky(b); } if (b > 65 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; note(""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", ln57(-1)); note("🎺 Tap the stage to dance again! 点一点舞台，再跳一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: the party with the child's own present; then the far hill and the telescope (the teaser for the next level) ---------- */
  function mine17() { return null; }
  function snp57() { return stl54(gdn57() + flg57(18) + ptb57(120, 196, 360) + gAt(300, 312, 1.25, me57(0)) + gAt(150, 312, 1.1, frog20({ arm: "up" })) + gAt(462, 312, 1.15, '<g transform="scale(-1 1)">' + duck18({}) + "</g>") + gAt(62, 316, 0.78, ost57({ hat: 1, scarf: 1, face: "laugh", arm: "up" })) + gAt(552, 312, 0.96, ani54("dog", "white", {}).replace(/^/, '<g transform="scale(-1 1)">') + "</g>")); }
  function photo17(id) { return photo25(id, snp57(), "", 520); }
  function tzr49() { return '<div id="tz49" style="visibility:hidden"><svg id="tzs" viewBox="0 0 420 176" style="width:100%;max-width:440px;display:block;margin:6px auto 0"></svg></div>'; }
  function tz49() {
    function pic(a) {
      var far = '<path d="M150 138 Q300 30 414 96 V138Z" fill="#7DBB68"/><path d="M6 138 Q200 110 414 132 V170 H6Z" fill="#8FCB7A"/>', tel = '<path d="M4 -14 L52 -34 L58 -20 L10 0Z" fill="#FFC93C"' + s19("#8A5A08", 4) + '/><path d="M48 -38 L72 -48 L80 -28 L56 -18Z" fill="#E5483D"' + s19("#8E1F16", 4) + "/>";
      return R30(4, 4, 412, 168, 12, "#BFE6FF", "#33425E", 4) + '<svg x="6" y="6" width="408" height="164" viewBox="6 6 408 164">' + far + "</svg>" + (a ? "" : '<g id="dt"><circle r="5" fill="#8A5A2A"/></g>') + gAt(64, 164, 1, per48("captain", { R: a ? [22, -76] : [38, -50], face: a ? "o" : "" }) + (a ? gAt(14, -74, 1, tel) + '<circle cx="24" cy="-76" r="6.500" fill="#C98A5A"' + s19("#1E2A4A", 3) + "/>" : gAt(36, -40, 0.7, tel))) + (a ? '<circle cx="292" cy="88" r="74" fill="#E9F6FF"' + s19("#33425E", 11) + '/><path d="M222 112 Q292 84 362 112 A74 74 0 0 1 222 112Z" fill="#8FCB7A"/>' + gAt(264, 140, 0.5, bab57({ face: "o" })) + gAt(322, 138, 1, '<path d="M-26 0 Q-36 -44 -14 -60 L-10 -78 L0 -62 L12 -80 L14 -60 Q36 -42 26 0Z" fill="#5B567A"' + s19("#1E1A28", 4) + "/>" + (a > 1 ? txt57("?", 0, -14, 44, "#FFD23F") : "")) : "");
    }
    later(function () { var e = $("tz49"); if (!e) return; in28("tzs", pic(0)); e.style.visibility = "visible"; run37(T(4300), function (u) { pos40("dt", mix47(150, 366, u), mix47(134, 76, Math.sin(u * 1.5)), 1.6 - 1.1 * u); }); later(function () { if ($("tzs")) { SFX.pop39(); in28("tzs", pic(1)); } }, T(4700)); say("tz1", function () { in28("tzs", pic(2)); say("tz2"); }); }, T(1400));
  }
  // the start page: the market in the morning, the seller sits on the biggest basket, and somebody knocks inside
  function her57() {
    var th = get57("s"), ls = 0; try { ls = JSON.parse(localStorage.getItem("g1l13") || "{}").s != null; } catch (e) {}
    return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + gAt(0, 0, 1.14, mkt57()) + gAt(300, 356, 1.15, big57({ kn: 1 })) + gAt(300, 209, 1.05, slr57({ sit: 1, face: "o" })) + gAt(94, 360, 1.2, bsk57("red")) + gAt(508, 360, 1.2, bsk57("yellow")) + (ls ? gAt(424, 366, 0.72, bab57({ arm: "up" })) : "") + txt57("?", 94, 246, 60, "#fff").replace("<text", '<text stroke="#8E1F16" stroke-width="10" paint-order="stroke"') + txt57("?", 508, 246, 60, "#fff").replace("<text", '<text stroke="#8A5A00" stroke-width="10" paint-order="stroke"') + "</g></svg>";
  }
  window.__party = function () { my17 = {}; end57(function () { __lefTest.startGame(4, 0); }); };
