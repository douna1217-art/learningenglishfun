  /* ---------- between the games: the blue butterfly flies ahead by itself, the picture follows ---------- */
  function fly55(i, cb) {
    run++; var my = run, T5 = [["Pet Wash", "跟着蓝蝴蝶，去宠物洗澡店！"], ["The tree house", "跟着蓝蝴蝶，去黑黑的树屋！"], ["The wizard", "跟着蓝蝴蝶，去巫师家！"], ["The pet show", "跟着蓝蝴蝶，宠物表演开始啦！"]][i]; ["__a", "__b", "__c", "__d", "__k"].forEach(function (k) { window[k] = null; });
    gtitle.innerHTML = "<b>🦋 " + T5[0] + "</b><span>" + T5[1] + "</span>"; world('<g id="pn">' + gAt(0, 0, 1, '<svg width="600" height="330" viewBox="0 0 600 330">' + hil55() + plc55(i) + "</svg>") + gAt(599.500, 0, 1, '<svg width="600" height="330" viewBox="0 0 600 330">' + hil55() + plc55(i + 1) + "</svg>") + '</g><g id="mo"><g class="wlk54b">' + gAt(0, 0, 1, "") + '</g></g><g id="bf">' + bfl54({ flap: 1 }) + "</g>");
    pn31("<b>Follow the blue butterfly!</b>", T5[1]); SFX.flt54(); var end = both47(function () { cb(); }); say("f" + (i + 1), end);
    run37(T(4200), function (u) { var e = es39(Math.min(1, Math.max(0, (u - 0.12) / 0.7))); pos40("pn", -600 * e, 0, 1); pos40("bf", mix47(120, 440, es39(Math.min(1, u * 1.1))), 100 + 34 * Math.sin(u * 13), 0.95, 8 * Math.sin(u * 9)); }, end);
  }

  /* ---------- the ending: the pet show, the cup, and what kind of pet the child wants ---------- */
  var OC55 = ["red", "green", "blue"], OS55 = ["big", "small"], ME55 = null;
  function me55() { if (ME55) return ME55; var q = get54("own"); return q && q.length === 2 ? q : [0, "red"]; }
  function end55(done) {
    run++; var my = run, open = false, st = 0, X = [], Y = 0, Z = 0; gtitle.innerHTML = "<b>🎪 The Pet Show</b><span>宠物表演</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    world('<g id="bg">' + shw54() + '</g><g id="rw"></g><g id="r0"></g><g id="pt"></g><g id="r1"></g><g id="md"></g><g id="bt"></g><g id="se" pointer-events="none"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>The pet show starts!</b>", "请坐好，看表演！");
    var A = [["g1", "The happy dog", "happy", function () { return ani54("dog", "white", { run: 1 }); }, 1.15, function () { return gAt(0, 0, 0.74, dfl54("happy")); }], ["g2", "The small pig", "small", function () { return gAt(0, 0, 0.56, pig37()); }, 1, function () { return gAt(0, 0, 0.5, pig37()); }], ["g3", "The long snake", "long", function () { return gAt(-107, 0, 1, snk54(214, "green")); }, 1, function () { return gAt(-46, 0, 0.45, snk54(200, "green")); }], ["g4", "Our round clay pet", "round", clp55, 0.8, function () { return gAt(0, 0, 0.6, clp55()); }]], LX = [446, 494, 556, 80];
    function show(i) {
      if (my !== run) return; if (i > 3) return cup(); var q = A[i], x0 = -140, ring = i < 3; in28("r0", ring ? gAt(330, 304, 1.2, rng55()) : ""); in28("r1", ring ? '<svg x="260" y="100" width="70" height="210" viewBox="260 100 70 210">' + gAt(330, 304, 1.2, rng55()) + "</svg>" : "");
      in28("se", q[2] ? crd55(q[1], [q[2]], 300, 92, 34, 1, { max: 400 }) : ""); in28("md", i === 1 ? gAt(58, 252, 1.36, pig37()) : i === 2 ? gAt(20, 250, 1, snk54(66, "green")) : ""); in28("pt", '<g id="pp"><g class="' + (i === 2 ? "sli55" : i ? "hpy55" : "") + '">' + (i === 0 ? dfl54("happy") : q[3]()) + "</g></g>");
      var end = both47(function () { SFX.clap(); in28("pt", ""); $("rw").insertAdjacentHTML("beforeend", gAt(LX[i], 256, 1, q[5]())); show(i + 1); }); say(q[0], end);
      run37(T(900), function (u) { pos40("pp", mix47(x0, i === 2 ? 130 : 120, es39(u)), 304, q[4]); }, function () { in28("pt", '<g id="pp">' + q[3]() + "</g>"); pos40("pp", i === 2 ? 130 : 120, 304, q[4]); later(function () { SFX.whoosh(); run37(T(1500), function (u) { var h = Math.max(0, Math.sin((u * 1.25 - 0.12) * 3.14)); if (u > 0.9) h = 0; pos40("pp", mix47(i === 2 ? 130 : 120, i === 3 ? 380 : 480, u), 304 - 62 * h - (i === 3 ? 60 * h : 0), q[4], 0); if (i === 3) { var e = $("pp"), a = 360 * es39(u); e.setAttribute("transform", "translate(" + mix47(120, 400, u) + " " + (304 - 84 * Math.sin(u * 3.14)) + ") rotate(" + a + " 0 -60) scale(" + q[4] + ")"); } }, function () { SFX.cheer(); confetti(14); later(end, T(500)); }); }, T(450)); });
    }
    function cup() {
      ["r0", "r1", "pt", "se"].forEach(function (k) { in28(k, ""); }); task("The cup goes to the blue butterfly!", "奖杯给蓝蝴蝶！"); SFX.fanfare(); in28("md", gAt(264, 304, 0.9, cup40("1", {}))); in28("fx", '<g id="bf">' + bfl54({ flap: 1 }) + "</g>"); var end = both47(help); say("g5", end); confetti(50); run37(T(1700), function (u) { pos40("bf", mix47(640, 264, es39(u)), mix47(80, 134, es39(u)) + 14 * Math.sin(u * 12), 0.9); }, end);
    }
    // the tiny owner cannot carry it: the cup falls over the mouse and walks away on two little feet
    function help() {
      if (my !== run) return; in28("fx", gAt(264, 118, 0.8, bfl54({ flap: 1 }))); in28("pt", '<g id="ms">' + mou54({ arm: "up", face: "o" }) + "</g>"); run37(T(700), function (u) { pos40("ms", mix47(620, 356, u), 304 - 8 * Math.abs(Math.sin(u * 14)), 0.5); }, function () {
        in28("md", '<g id="cp">' + gAt(0, 0, 0.9, cup40("1", {})) + "</g>"); SFX.fall47(); run37(T(600), function (u) { var e = $("cp"); if (e) e.setAttribute("transform", "translate(" + mix47(264, 356, u) + " " + (304 - 50 * Math.sin(u * 3.14)) + ") rotate(" + 180 * es39(u) + " 0 -68)"); }, function () {
          SFX.bng53(); in28("pt", ""); say("g6", function () { run37(T(500), function () {}, ask1); }); lop55(function (g, h) { if (st || !$("cp")) { h.on = 0; return; } var x = 356 + 26 * Math.sin(g / 260), e = $("cp"); e.setAttribute("transform", "translate(" + x + " " + (300 - 5 * Math.abs(Math.sin(g / 120))) + ") rotate(180 0 -68)"); in28("pt", '<path d="M' + (x - 9) + " 294 V" + (g % 300 < 150 ? 306 : 301) + " M" + (x + 9) + " 294 V" + (g % 300 < 150 ? 301 : 306) + '"' + s19("#5A3A22", 8) + "/>"); }); }); });
    }
    function tab() { return shw54() + '<path d="M150 292 H470 L486 330 H134Z" fill="#D8A566"' + s19("#5A3410", 5) + '/><ellipse cx="310" cy="292" rx="160" ry="13" fill="#F2D3A0"' + s19("#5A3410", 4) + "/>"; }
    function crds(L) { X = L.length === 2 ? [190, 430] : [130, 310, 490]; Y = L.length === 2 ? 94 : 48; in28("bt", L.map(function (w, i) { return btn40("ow" + i, X[i], Y, wdc54(w, { fs: 42, w: 156, h: 74 }), 160, 84); }).join("")); L.forEach(function (w, i) { ends37("ow", i, pick); }); }
    function ask1() {
      if (my !== run) return; st = 1; ["fx", "pt", "md", "rw", "se"].forEach(function (k) { in28(k, ""); }); in28("bg", tab()); in28("rw", gAt(556, 318, 0.5, mou54({ R: [46, -70] })) + gAt(548, 210, 0.6, bfl54({ flap: 1 })) + gAt(70, 318, 0.74, clp55())); in28("pt", gAt(310, 290, 1, cly54({}, { lump: 1, col: "white" }))); task("What kind of pet do you want?", "你想要什么样的宠物？自己选！怎么选都对！"); say("g7"); crds(OS55);
    }
    function pick(i) {
      if (my !== run || locked() || S5) return; S5 = 1; hush(); SFX.chime(); in28("bt", ""); var c = st === 1 ? null : OC55[i]; if (st === 1) Z = i; else { ME55 = [Z, c]; set54("own", ME55); }
      var w = OS55[Z], t = "A " + w + (c ? " " + c : "") + " pet"; SFX.pul54(); run37(T(700), function (u) { var k = st === 1 ? mix47(0.4, 1, es39(u)) : 1 + 0.1 * Math.sin(u * 12); in28("pt", gAt(310, 290, k, own55(Z, c))); }, function () { in28("pt", gAt(310, 290, 1, '<g class="hpy55">' + own55(Z, c) + "</g>")); }); in28("se", crd55(t, c ? [w, c] : [w], 310, 34, 40, 1, { max: 460 })); task(t.replace(w, A54(w)).replace(c || "~", c ? A54(c) : "~") + "!", ""); confetti(20);
      say("p_" + w + (c ? "_" + c : ""), function () { if (st === 2) return hop(); st = 2; S5 = 0; in28("se", ""); task("What kind of pet do you want?", "再选一个颜色！"); crds(OC55); });
    }
    var S5 = 0;
    function hop() { if (my !== run) return; st = 3; SFX.whoosh(); in28("se", ""); in28("bg", shw54()); in28("rw", gAt(500, 306, 0.5, mou54({ arm: "up" })) + gAt(430, 120, 0.8, bfl54({ flap: 1 })) + gAt(90, 306, 0.74, clp55())); in28("pt", '<g id="ow">' + own55(Z, OC55[OC55.indexOf(ME55[1])]) + "</g>"); run37(T(900), function (u) { pos40("ow", 310, mix47(270, 304, u) - 110 * Math.sin(u * 3.14), 1, 360 * u); }, function () { SFX.boing(); confetti(40); in28("pt", gAt(310, 304, 1, '<g class="hpy55">' + own55(Z, ME55[1]) + "</g>")); }); task("Now your pet can dance!", "你的宠物要上台跳舞啦！"); say("g8", function () { if (my !== run) return; open = true; nextBtn(function () { song55(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }
    window.__p = function () { return { can: my === run && !open && !S5 && (st === 1 || st === 2) && !!$("ow0"), open: open, X: X, Y: X.map(function () { return Y; }), O: ["go"], w: "go", st: st, n: st }; };
    show(0);
  }

  /* ---------- the mariachi song. song_plain.mp3 (our own words and tune): BT55 seconds a beat, 6 beats of intro, 6 beats a line ---------- */
  var BT55 = 0.4;
  function dan55(h, x, y, s, i, c) { return gAt(x, y, s, '<g class="' + (c || "wlz55") + (i % 2 ? " b" : "") + '">' + h + "</g>"); }
  function band55() { return R30(-20, 204, 212, 60, 3, "#C2331F", "#8E1F16", 5) + R30(408, 204, 212, 60, 3, "#C2331F", "#8E1F16", 5) + mar55("king", "guitar", 52, 206, 0.8, 0) + mar55("boy", "guitar", 142, 206, 0.8, 1) + mar55("Mom", "horn", 446, 206, 0.8, 0) + mar55("Dad", "horn", 536, 206, 0.8, 1); }
  function fr55() { var q = me55(); return dan55(own55(q[0], q[1]), 86, 324, 0.8, 0, "hpy55") + dan55(mou54({ arm: "up" }), 556, 322, 0.5, 1) + dan55(art54({ arm: "up" }), 498, 324, 0.72, 0); }
  function qm55(x, i) { return dan55(R30(-44, -112, 88, 108, 12, "#7A4FD0", "#36207A", 6) + txt55("?", 0, -32, 84, "#FFD23F"), x, 312, 1, i, "hpy55"); }
  function ln55(q) {
    var sky = q === 5 || q === 7, bg = sky ? R30(0, 0, 600, 330, 0, "#8FD0F0") + [[110, 110, 1], [500, 96, 1.1]].map(function (c) { return gAt(c[0], c[1], c[2], cld53("#FFFFFF")); }).join("") + '<path d="M0 262 H600 V330 H0Z" fill="#8FCB7A"/>' : shw54(), m = "";
    if (q === 0) m = dan55(pig37(), 240, 312, 1.55, 0) + dan55(pig37(), 372, 312, 0.6, 1);
    if (q === 1) m = gAt(166, 312, 1, '<g class="sli55">' + snk54(180, "green") + "</g>") + dan55(rnd55(), 406, 312, 0.96, 1);
    if (q === 2) m = dan55(shp54("soft") + snk55(), 238, 312, 1.12, 0) + dan55(ctw55(1), 374, 310, 0.96, 1);
    if (q === 3) m = dan55(dfl54("happy"), 300, 312, 1.62, 0, "hpy55");
    if (q === 4 || q === 6) m = qm55(206, 0) + qm55(306, 1) + qm55(406, 0);
    if (q === 5) m = gAt(300, 122, 0.5, bfl54({ flap: 1 })) + dan55(dfl54("happy"), 240, 312, 0.94, 0) + dan55(pig37(), 340, 312, 0.94, 1);
    if (q === 7) m = '<g class="pop28" style="transform-origin:300px 190px">' + gAt(300, 190, 1.9, bfl54({ flap: 1 })) + "</g>";
    if (q < 0 || q > 7) m = dan55(dfl54("happy"), 210, 312, 1, 0) + dan55(clp55(), 300, 312, 0.72, 1) + dan55(pig37(), 392, 312, 0.86, 0) + gAt(300, 100, 0.7, bfl54({ flap: 1 }));
    return bg + (sky ? "" : "") + band55() + m + fr55();
  }
  var LT55 = [["A big pet, a small pet", ["big", "small"]], ["A long pet, a round pet", ["long", "round"]], ["A soft pet, a wet pet", ["soft", "wet"]], ["Hooray, a happy pet", ["happy"]], ["What kind? What kind", [], "?"], ["Look up at the sky", []], ["What kind? What kind", [], "?"], ["A blue butterfly", ["blue"]]];
  function song55(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎺 The song of the pet show</b><span>宠物表演之歌</span>";
    world('<g class="tapc" id="swt"><g id="ln">' + ln55(-1) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎺 <b>Clap, dance and sing!</b><small>跟着小号和吉他拍手跳舞！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) { var q = b < -0.2 ? -1 : b > 48 ? 8 : Math.floor((b + 0.2) / 6); if (q === cur) return; cur = q; if (q < 0 || q > 7) { in28("ln", ln55(-1)); return in28("sgn", ""); } in28("ln", ln55(q)); in28("sgn", crd55(LT55[q][0], LT55[q][1], 300, 36, 40, 1, { max: 580, end: LT55[q][2] || "!" })); if (q === 7 || q === 3) confetti(30); }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT55 - 6; if (!open) words(b); if (b > 48 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; note(""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", ln55(-1)); note("🎺 Tap the stage to dance again! 点一点舞台，再跳一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: the child's own pet on the stage; then the seller with the covered baskets (the teaser for the next level) ---------- */
  function mine17() { return null; }
  function snp55() { var q = me55(); return stl54(shw54() + gAt(150, 300, 1.2, dfl54("happy", { still: 1 })) + gAt(452, 300, 0.62, cup40("1", {})) + gAt(452, 188, 0.7, bfl54()) + gAt(538, 304, 0.5, mou54({ arm: "up" })) + gAt(66, 304, 0.7, art54({ arm: "up" })) + gAt(300, 304, 1.05, own55(q[0], q[1]))); }
  function photo17(id) { return photo25(id, snp55(), "", 520); }
  function tzr49() { return '<div id="tz49" style="visibility:hidden"><svg id="tzs" viewBox="0 0 420 176" style="width:100%;max-width:440px;display:block;margin:6px auto 0"></svg></div>'; }
  function tz49() {
    function pic(a) { return R30(4, 4, 412, 168, 12, "#BFE6FF", "#33425E", 4) + '<path d="M6 138 H414 V170 H6Z" fill="#8FCB7A"/><path d="M118 120 H406 V162 H118Z" fill="#D8A566"' + s19("#5A3410", 5) + "/>" + gAt(62, 164, 1.04, per48("Grandpa", { R: a ? [44, -74] : [38, -50], face: a ? "o" : "" })) + [190, 262, 334].map(function (x, i) { return bsk55(x, a === i + 1, ["#E5483D", "#3F82F0", "#5CC25A"][i]).replace("translate(" + x + " 0)", "translate(" + x + " 120)"); }).join("") + gAt(388, 48, 0.5, bfl54({ flap: 1 })); }
    later(function () { var e = $("tz49"); if (!e) return; in28("tzs", pic(0)); e.style.visibility = "visible"; say("tz1", function () { SFX.pop39(); in28("tzs", pic(1) + gAt(272, 30, 1, wdc54("I have a ...!", { fs: 26 }))); say("tz2", function () { in28("tzs", pic(2) + gAt(272, 30, 1, wdc54("I have an ...!", { fs: 26 }))); say("tz3", function () { in28("tzs", pic(3)); }); }); }); }, T(1400));
  }
  // the picture of the start page: the gate of the show stands open, the pets are gone, only the sign and big round eyes
  function her55() {
    var eye = function (x, y, s) { return gAt(x, y, s, '<circle cx="-11" r="9" fill="#fff"/><circle cx="11" r="9" fill="#fff"/><circle cx="-9" cy="1" r="4.500" fill="#14102A"/><circle cx="13" cy="1" r="4.500" fill="#14102A"/>'); };
    return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + gAt(0, 0, 1.14, hil55()) + gAt(470, 330, 1.05, '<path d="M-96 0 V-150 Q-96 -196 0 -196 Q96 -196 96 -150 V0Z" fill="#1D1F42"' + s19("#5A3410", 9) + "/>" + R30(-100, -226, 200, 54, 9, "#FFF4CF", "#8A6A2A", 6) + txt55("PET SHOW", 0, -188, 36, "#C2331F") + eye(-46, -124, 1) + eye(40, -92, 1.3) + eye(-34, -46, 0.8) + eye(52, -30, 0.7)) + gAt(164, 128, 1.12, sgn54({ words: ["green", "long", "soft"] })) + gAt(300, 366, 1.18, art54({ face: "o", arm: "up" })) + gAt(76, 362, 0.62, mou54({ face: "sad" })) + gAt(168, 366, 0.92, ani54("cat", "white")) + gAt(372, 62, 0.8, bfl54()) + "</g></svg>";
  }
  window.__party = function () { my17 = {}; end55(function () { __lefTest.startGame(4, 0); }); };
