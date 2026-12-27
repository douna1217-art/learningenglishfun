  /* ---------- between the games: the waiter's cart rolls through the restaurant; one more table lights up, one more guest sits down ---------- */
  function fly61(i, cb) {
    run++; var N = [["Find some helpers!", "小怪兽都饱啦！快去找帮手！"], ["Find the chameleon!", "餐厅布置好啦！变色龙在哪里？"], ["To the kitchen!", "快去水管厨房！"]][i]; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; });
    gtitle.innerHTML = "<b>🍽️ " + N[0] + "</b><span>" + N[1] + "</span>"; var M = ["blue", "green", "purple", "orange"];
    function tab(j) { var on = j <= i; return '<g id="tl' + j + '">' + lmp61(0, 96, "#E5533D", on ? 1 : 0) + (on ? '<path d="M-22 102 L-96 206 H96 L22 102Z" fill="#FFF0B8"/>' : "") + gAt(0, 266, 0.92, tab61(on ? gAt(-26, -78, 0.9, fd61(["cake", "juice", "noodles"][j] || "soup")) : "", { n: String(j + 4), who: on ? gAt(0, -48, 0.98, mon61(M[j], { arm: "up", mouth: "open" })) : "" })) + "</g>"; }
    world(rst61({ nowin: 1, plain: 1, night: 0 }) + '<g id="pn">' + [0, 1, 2, 3].map(function (j) { return gAt(170 + j * 260, 0, 1, tab(j)); }).join("") + '</g><g id="ct">' + R30(-60, -66, 120, 12, 5, "#C9D3E3", "#33425E", 5) + R30(-60, -28, 120, 10, 4, "#C9D3E3", "#33425E", 4) + '<path d="M-54 -66 V-10 M54 -66 V-10 M-60 -62 L-78 -84"' + s19("#33425E", 6) + '/><circle cx="-46" cy="-6" r="9" fill="#FFD23F"' + s19("#5A3410", 4) + '/><circle cx="46" cy="-6" r="9" fill="#FFD23F"' + s19("#5A3410", 4) + "/>" + gAt(-22, -66, 0.8, fd61(["bread", "cake", "milk"][i])) + gAt(28, -66, 0.8, fd61(["soup", "cookies", "juice"][i])) + '</g><g id="fr">' + gAt(212, 320, 1, run59("Kim")) + gAt(130, 320, 1, run59("Ben")) + gAt(52, 320, 0.9, run59("dog")) + "</g>");
    pn31("<b>Run with the friends!</b>", N[1]); var end = wait60(2, cb), n = 0; say("f" + (i + 1), end); later(SFX.bel61, T(500));
    run37(T(3900), function (u) { var k = Math.floor(u * 15); if (k > n) { n = k; SFX.stm59(); } pos40("pn", -260 * Math.min(2, i + 0.4) * u * 0.9, 0, 1); pos40("ct", mix47(300, 318, u), 320 - 2 * Math.abs(Math.sin(u * 40)), 1.1); }, end);
  }
  /* ---------- the ending: the child's own party plate (food, little word, food), then the candles and the big sneeze ---------- */
  var FO61 = ["soup", "noodles", "cookies", "cake"], EX61 = [96, 232, 368, 504];
  function end61(done) {
    run++; var my = run, open = false, st = 0, B = 1, a = "", b = "", w = "", got = "", L = []; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🎂 The party plate</b><span>我的派对餐</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    function hatch(h) { return kit61() + R30(120, 62, 360, 120, 10, "#FFF3C4", "#3A2010", 8) + (h || ""); }
    function cards() { in28("se", gcd61((a ? a.charAt(0).toUpperCase() + a.slice(1) : "☐") + " " + (w || "☐") + " " + (b ? b + "!" : "☐!"), 300, 30, 36, { pop: 1 })); }
    function menu() { L = FO61.filter(function (f) { return f !== a; }); if (a) L = L.slice(0, 3); var X = L.length === 4 ? EX61 : [150, 300, 450]; in28("tp", L.map(function (f, i) { return '<g id="e' + i + '" class="tapc">' + gAt(X[i], 262, 1, R30(-56, -66, 112, 126, 12, "#fff", "#5B6B86", 5) + gAt(0, 14, f === "soup" ? 0.95 : 1.15, fd61(f)) + tt9(f, 0, 50, 24, K19, 800)) + hitAt(X[i], 260, 122, 136) + "</g>"; }).join("")); L.forEach(function (f, i) { ends37("e", i, food); }); XX = X; }
    var XX = EX61;
    world('<g id="bg">' + hatch(gAt(300, 262, 1, "")) + "</g>" + lay59(["ck", "sv"]) .replace('id="sv"', 'id="sx"') + '<g id="tp"></g>' + lay59(["se", "fx"])); pn31("<b>Make your own party plate!</b>", "做一份你自己的派对餐！点什么都对！"); cook("", ""); cards(); menu(); B = 0; say("g0");
    function cook(x, y, o) { in28("ck", sbx60(gAt(300, 262, 1.15, cok61(Object.assign({ a: x, b: y }, o || {}))), "124 66 352 112", 124, 66, 352, 112)); }
    function food(i) {
      if (my !== run || locked() || B) return; hush(); SFX.pop39();
      if (st === 0) { B = 1; a = L[i]; cards(); st = 1; task("Tap a little word!", "点一个小小的连词！"); in28("tp", ["and", "or"].map(function (q, j) { return '<g id="v' + j + '" class="tapc">' + gAt(200 + j * 200, 256, 1.35, plt61(q)) + hitAt(200 + j * 200, 256, 170, 110) + "</g>"; }).join("")); ends37("v", 0, word); ends37("v", 1, word); XX = [200, 400]; B = 0; say("g1"); return; }
      B = 1; b = L[i]; cards(); in28("tp", ""); st = 3; serve();
    }
    function word(j) { if (my !== run || locked() || B || st !== 1) return; hush(); w = j ? "or" : "and"; j ? SFX.slm61() : SFX.clk61(); cards(); st = 2; task("Tap one more food!", "再点一样食物！"); menu(); say("g2"); }
    // both heads call the same word; then the kitchen serves
    function serve() {
      task("Listen!", "听一听，厨师在喊什么？"); say("m_" + a + "_" + w + "_" + b, function () { cook("o", "", { L: [-62, -100] }); in28("fx", cue61(w + "!", 190, 112, 262, 122, 28)); say(w === "and" ? "ca1" : "co1", function () { cook("", "o", { R: [62, -100] }); in28("fx", cue61(w + "!", 190, 112, 262, 122, 28) + cue61(w + "!", 412, 112, 342, 122, 28)); say(w === "and" ? "ca2" : "co2", function () { later(plate, T(300)); }); }); });
    }
    function plate() {
      in28("fx", ""); cook("happy", "happy"); SFX.bel61();
      if (w === "and") { SFX.clk61(); in28("sx", ""); return run37(T(900), function (v) { var e = es39(v); in28("sx", gAt(mix47(-60, 262, e), 300, 1.5, fd61(a)) + gAt(mix47(660, 352, e), 300, 1.5, fd61(b)) ); }, function () { SFX.clk61(); in28("sx", R30(196, 298, 220, 14, 6, "#C9D3E3", "#5B6B86", 4) + gAt(256, 298, 1.5, fd61(a)) + gAt(356, 298, 1.5, fd61(b))); confetti(24); SFX.cheer(); later(candles, T(1500)); }); }
      // or: two doors, only one
      task("Only one! Tap your food!", "or：只能选一个！点你想要的！"); L = [a, b]; XX = [200, 400]; in28("tp", L.map(function (f, i) { return '<g id="d' + i + '" class="tapc">' + gAt(XX[i], 306, 0.68, dor61(1, i ? "#2F6FD6" : "#E5533D", gAt(0, -8, 1.3, fd61(f)))) + hitAt(XX[i], 250, 130, 126) + "</g>"; }).join("")); ends37("d", 0, one); ends37("d", 1, one); B = 0; say("g3");
    }
    function one(i) { if (my !== run || locked() || B || st !== 3) return; B = 1; hush(); SFX.slm61(); in28("tp", gAt(XX[1 - i], 306, 0.68, dor61(0, i ? "#E5533D" : "#2F6FD6"))); in28("sx", '<g id="pl">' + fd61(L[i]) + "</g>"); run37(T(900), function (v) { pos40("pl", mix47(XX[i], XX[i] , v), mix47(300, 312, v), mix47(0.9, 1.7, es39(v))); }, function () { confetti(24); SFX.cheer(); later(candles, T(1300)); }); }
    var GS = [["blue", 66], ["green", 158], ["orange", 540]];
    function room(on, f, p) {
      return rst61({ nowin: 1, plain: 1 }) + gar61(18, 12) + GS.map(function (g, i) { var h = mon61(g[0], { arm: "up", mouth: f || "" }); return gAt(g[1], 262, 0.8, p ? pnt61(h, MO61[g[0]][0], i) : h); }).join("") + gAt(300, 316, 1.3, tab61(gAt(-12, -78, 1.25, fd61("cake")) + [-30, -12, 6].map(function (x) { return cnd61g(x, -118, on); }).join(""), { nochair: 1 })) + gAt(110, 326, 0.95, p ? pnt61(fr59("Kim", { up: 1, f: "laugh" }), "#FF7A9C", 3) : fr59("Kim", { f: f === "o" ? "o" : "" }));
    }
    function candles() { if (my !== run) return; in28("ck", ""); in28("sx", ""); in28("tp", ""); in28("se", ""); in28("bg", room(1, "") + '<g id="cc">' + chm61("red", "yellow", 3, { hat: 1 }) + "</g>"); pos40("cc", 482, 324, 0.95); st = 4; XX = [285]; task("Tap the candles!", "点一点蜡烛！"); in28("tp", '<g id="k0" class="tapc">' + hitAt(285, 130, 130, 120) + "</g>"); ends37("k", 0, blow); B = 0; say("g4"); }
    function blow() {
      if (my !== run || locked() || B || st !== 4) return; B = 1; hush(); in28("tp", ""); SFX.whoosh(); in28("cc", chm61("red", "yellow", 3, { hat: 1, mouth: "o" }));
      later(function () { SFX.ach61(); later(function () { in28("bg", room(0, "open", 1) + '<g id="cc">' + chm61("red", "yellow", 3, { hat: 1, mouth: "o" }) + "</g>"); pos40("cc", 482, 324, 0.95); in28("fx", gAt(300, 96, 1.2, '<g class="pop28">' + tt9("ACHOO!", 0, 0, 50, "#8E2415", 800) + "</g>")); task("Achoo!", "阿嚏！大家都穿上了派对花衣！"); confetti(60); later(function () { in28("fx", ""); }, T(1500)); say("g5", fin); }, T(460)); }, T(600));
    }
    function fin() { if (my !== run) return; pn31("<b>The party starts!</b>", "派对开始啦！"); say("g9", function () { if (my !== run) return; open = true; nextBtn(function () { song61(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }
    window.__p = function () { return { can: my === run && !open && !B && !locked(), open: open, X: XX, Y: XX.map(function () { return st === 4 ? 130 : 256; }), O: st === 1 ? ["and", "or"] : L, w: "", st: st, n: st }; };
  }
  // everybody gets the colours of the chameleon: the main colour of the figure becomes a pattern
  function pnt61(h, c, i) { var id = "pt" + i, P = [["#EE4B3C", "#FFD42E"], ["#3F86EE", "#FFFFFF"], ["#FFD42E", "#4DB84A"], ["#FFD42E", "#EE4B3C"]][i % 4]; return '<defs><pattern id="' + id + '" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="' + P[1] + '"/>' + (i % 2 ? '<circle cx="12" cy="12" r="7" fill="' + P[0] + '"/>' : '<rect width="12" height="24" fill="' + P[0] + '"/>') + "</pattern></defs>" + h.split('fill="' + c + '"').join('fill="url(#' + id + ')"'); }

  /* ---------- the twist. song_plain.mp3 (our own words and tune): BT61 seconds a beat, IN61 beats of intro, 8 beats a line ---------- */
  var BT61 = 0.375, IN61 = 4, LT61 = ["Soup and cake, a yummy plate!", "Milk or juice? Pick one, don't wait!", "Red or blue? Now you decide!", "Big but shy, come out, don't hide!", "Small but strong, we twist all night!", "You and I can dance just right!"];
  // twist: the upper part turns one way, the legs the other way
  function twi61(h, i, y, st) { y = y || -34; return st ? h : '<g class="tup61' + (i % 2 ? " b" : "") + '">' + h + "</g>"; }
  function ln61(q, st) {
    var T1 = function (h, x, y, s, i) { return gAt(x, y, s, twi61(h, i, 0, st)); }, fl = '<path d="M0 256 H600 V330 H0Z" fill="#33425E"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return '<path d="M' + (i * 75 - 40) + " 330 L" + (i * 62 + 8) + " 256 h31 L" + (i * 75 - 3) + ' 330Z" fill="#fff"/>'; }).join("") + '<path d="M0 292 H600"' + s19("#33425E", 5) + '/><path d="M0 256 H600"' + s19("#1E2A4A", 7) + "/>", R = R30(0, 0, 600, 330, 0, ["#FFB9D6", "#8FD6FA", "#FFD98A", "#B8F08A", "#D3B5FF", "#FFC46B"][Math.max(0, q) % 6]) + fl + gar61(58, 12);
    if (q === 0) return R + T1(cok61({ a: "happy", b: "happy", L: [-62, -104], R: [62, -104] }), 300, 318, 1.12, 0) + T1(fr59("Kim", { up: 1, f: "laugh" }) + gAt(-32, -92, 0.85, fd61("soup")), 110, 318, 1.25, 1) + T1(fr59("Ben", { up: 1, f: "laugh" }) + gAt(32, -92, 0.85, fd61("cake")), 490, 318, 1.25, 1);
    if (q === 1) return R + gAt(210, 300, 0.8, dor61(1, "#E5533D", gAt(0, -10, 1.6, fd61("milk")))) + gAt(400, 300, 0.8, dor61(0, "#2F6FD6")) + T1(mon61("green", { arm: "up", mouth: "open" }), 78, 320, 1.15, 0) + T1(mon61("purple", { arm: "up", mouth: "open" }), 526, 320, 1.15, 1);
    if (q === 2) return R + T1(gAt(-32, -96, 1, bln61(BC61[0][0], BC61[0][1])) + fr59("Mia", { up: 1, f: "laugh" }), 130, 320, 1.25, 0) + T1(gAt(32, -96, 1, bln61(BC61[1][0], BC61[1][1])) + fr59("Ben", { up: 1, f: "laugh" }), 470, 320, 1.25, 1) + T1(fr59("Mo"), 300, 320, 1.5, 0);
    if (q === 3) return R + T1(chm61("red", "yellow", 3, { hat: 1, shy: 0 }), 300, 318, 1.35, 0) + T1(mon61("pink", { arm: "up" }), 74, 320, 1, 1) + T1(fr59("Kim", { up: 1, f: "laugh" }), 530, 320, 1.15, 1);
    if (q === 4) return R + '<g id="tp61">' + gAt(296, 256, 0.95, pno61()) + "</g>" + T1(wrn61("ant", ""), 300, 318, 1, 0) + T1(gAt(0, 0, 0.68, side21("bear", {})) ? wrn61("frog", "loud") : "", 90, 320, 1.2, 1) + T1(mon61("orange", { arm: "up", mouth: "open" }), 512, 320, 1.05, 1);
    return R + [["blue", 62], ["green", 540]].map(function (m, i) { return T1(mon61(m[0], { arm: "up", mouth: "open" }), m[1], 300, 0.9, i); }).join("") + T1(fr59("Kim", { up: 1, f: "laugh" }), 162, 322, 1.2, 1) + T1(chm61("red", "yellow", 3, { hat: 1 }), 312, 322, 1.05, 0) + T1(fr59("Ben", { up: 1, f: "laugh" }), 458, 322, 1.2, 1);
  }
  function song61(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎷 The party song</b><span>派对之歌</span>";
    world('<g class="tapc" id="swt"><g id="ln">' + ln61(-1) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["sgn", "fx"]));
    panel.innerHTML = '<div class="q"><div class="task">🎷 <b>Twist and sing!</b><small>左扭扭，右扭扭，一起唱！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) { var q = b < -0.3 ? -1 : b > 48.4 ? 6 : Math.min(5, Math.floor((b + 0.3) / 8)); if (q === cur) return; cur = q; in28("ln", ln61(q)); in28("sgn", q < 0 || q > 5 ? "" : cd60(LT61[q], 300, 26, 34, { max: 588, pop: 1 })); if (q === 1) later(SFX.slm61, 100); if (q === 3 || q === 5) confetti(30); }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT61 - IN61; if (!open) { words(b); if (cur === 4 && $("tp61")) $("tp61").setAttribute("transform", "translate(0 " + (-9 * Math.abs(Math.sin(b * 1.571))).toFixed(1) + ")"); } if (b > 48.6 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; note(""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", ln61(-1)); note("🎷 Tap the stage to dance again! 点一点舞台，再跳一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: the photo of the dance; then the morning with the strange footprints (the teaser for the next level) ---------- */
  function mine17() { return null; }
  function photo17(id) { return photo25(id, stl54(ln61(6, 1)), "", 520); }
  function tzr61() { return '<div id="tz49" style="visibility:hidden"><svg id="tzs" viewBox="0 0 420 176" style="width:100%;max-width:440px;display:block;margin:6px auto 0"></svg></div>'; }
  // sunrise: the monsters go home over the hill; far away on the red barn stands a cow (c: 0 not seen yet, 1, "q" asks)
  function brn61() { return '<path d="M-74 0 V-56 L-46 -92 H46 L74 -56 V0Z" fill="#D8392F"' + s19("#6B1410", 5) + '/><path d="M-84 -54 L-50 -98 H50 L84 -54" fill="none"' + s19("#6B1410", 11) + '/><path d="M-84 -54 L-50 -98 H50 L84 -54" fill="none"' + s19("#fff", 4) + "/>" + R30(-26, -50, 52, 50, 2, "#B52A22", "#fff", 5) + '<path d="M-24 -48 L24 -2 M24 -48 L-24 -2"' + s19("#fff", 5) + "/>" + R30(-11, -82, 22, 18, 3, "#5B2A1A", "#fff", 4); }
  function tz61() {
    var M = ["blue", "green", "purple"];
    function pic(u, c) {
      var s = R30(4, 4, 412, 168, 12, "#FFC9A0", "#33425E", 4), i; s += '<defs><clipPath id="tzc"><rect x="6" y="6" width="408" height="164" rx="10"/></clipPath></defs><g clip-path="url(#tzc)">'; for (i = -4; i < 5; i++) s += '<path d="M120 112 L' + (120 + 190 * Math.sin(i * 0.36 - 0.1)).toFixed(0) + " " + Math.max(8, 112 - 190 * Math.cos(i * 0.36 - 0.1)).toFixed(0) + " L" + (120 + 190 * Math.sin(i * 0.36 + 0.08)).toFixed(0) + " " + Math.max(8, 112 - 190 * Math.cos(i * 0.36 + 0.08)).toFixed(0) + 'Z" fill="#FFDDB0"/>';
      s += '</g><circle cx="120" cy="112" r="34" fill="#FFD23F"' + s19("#E08A00", 4) + '/><path d="M6 112 Q110 92 214 116 T414 108 V160 Q414 170 404 170 H16 Q6 170 6 160Z" fill="#9CCB62"' + s19("#4B8A32", 4) + "/>" + gAt(318, 142, 0.86, brn61()) + '<path d="M8 168 Q150 128 262 140 L300 140 Q190 150 150 169Z" fill="#E9CF9C"/>';
      if (c) s += gAt(318, 57, 0.46, '<g class="pop28">' + cow16({}) + "</g>") + (c === "q" ? gAt(248, 42, 1, cue61("Moo?", 0, 0, 38, -2, 19)) : "");
      return s + M.map(function (k, j) { var v = u - j * 0.36; return gAt(94 + 110 * v, 166 - 12 * v - 3 * Math.abs(Math.sin(v * 22)), 0.5 - 0.14 * v, mon61(k, { arm: j === 1 ? "up" : "", look: 3, mouth: c ? "o" : "" })); }).join("") + (c ? gAt(28, 168, 0.6, fr59("Mo")) : "");
    }
    later(function () { var e = $("tz49"); if (!e) return; in28("tzs", pic(0)); e.style.visibility = "visible"; run37(T(2600), function (v) { in28("tzs", pic(v)); }, function () { if (!$("tzs")) return; SFX.boing(); in28("tzs", pic(1, 1)); say("tz1", function () { if (!$("tzs")) return; in28("tzs", pic(1, "q")); say("tz2", function () { if ($("tzs")) say("tz3"); }); }); }); }, T(1400));
  }
  // the start page: the restaurant in the evening, table 7 with an empty chair ... and somebody in the wallpaper
  function her61() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + gAt(0, 14, 1, rst61({ plain: 1, nowin: 1 })) + '<path d="M0 270 H600 V400 H0Z" fill="#B5573A"/><path d="M0 270 H600"' + s19("#6B2A14", 7) + "/>" + gar61(24, 12) + gAt(468, 250, 1.05, cha61({ ghost: 1, k: "#8A4B0C", eye: [-4, 3, 5, -2] })) + gAt(300, 350, 1.35, tab61(gAt(-38, -78, 1.05, fd61("soup")) + gAt(18, -78, 1.05, fd61("cake")))) + gAt(486, 362, 1.12, cok61({ a: "o", b: "mad" })) + gAt(76, 364, 1.05, mon61("blue", { arm: "up", mouth: "open" })) + gAt(178, 368, 1.05, fr59("Kim", { f: "o" })) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end61(function () { __lefTest.startGame(4, 0); }); };
