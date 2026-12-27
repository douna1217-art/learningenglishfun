  /* ---------- between the games: everybody runs to the theater, and the bear sleeps on ---------- */
  function trv60() { var P = function (x0) { return [0, 1, 2, 3].map(function (i) { return gAt(x0 + 70 + i * 160, 226, 0.6, i % 2 ? TH59.bush() : tre58()); }).join(""); }; return sky58("#575BA8", "#8C78C6") + [[60, 40], [180, 24], [330, 50], [470, 28], [560, 66]].map(function (p) { return star31(p[0], p[1], 7, "#FFF0B0", "#D9A62E"); }).join("") + '<path d="M0 226 H600 V330 H0Z" fill="#7DBD6A"/><path d="M0 226 H600"' + s19("#3F7A3A", 4) + '/><g id="pn">' + P(0) + P(640) + P(1280) + gAt(900, 262, 0.95, ber60()) + '</g><path d="M0 262 H600 V330 H0Z" fill="#8FCB62"/><path d="M0 262 H600"' + s19("#4B8A32", 5) + '/><path d="M0 308 H600"' + s19("#E9CF9C", 34) + "/>"; }
  function fly60(i, cb) {
    run++; var N = [["To the theater!", "道具都在啦！快去剧场！"], ["To the stage!", "狮子准备好啦！快去舞台！"], ["Save the moon!", "灯太热啦！快去救月亮！"]][i]; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; });
    gtitle.innerHTML = "<b>🌙 " + N[0] + "</b><span>" + N[1] + "</span>"; var C = i === 1 ? gAt(0, 0, 0.62, lio60({ bow: 1, crown: 1, arm: "up" })) : i === 2 ? gAt(0, -34, 0.78, mon60(0.9, 0, { wet: 1 })) : "";
    world(trv60() + '<g id="tn">' + (i ? trn60(C) : '<g transform="scale(-1 1)">' + mkc60("drum") + "</g>") + '</g><g id="fr">' + ["Kim", "Ben", "dog"].map(function (n, j) { return gAt(250 - j * 70, 314, 1, run59(n)); }).join("") + "</g>");
    pn31("<b>Run with the friends!</b>", N[1]); var end = wait60(2, cb), n = 0; say("f" + (i + 1), end); later(snore60, T(1100));
    run37(T(3900), function (u) { var k = Math.floor(u * 15); if (k > n) { n = k; i ? SFX.tch60() : SFX.stm59(); if (i === 2 && k % 4 === 0) SFX.plp60(1); if (i && k === 2) SFX.hoo60(); } pos40("pn", -1000 * u, 0, 1); pos40("tn", mix47(410, 470, u), 312 - (i ? 0 : 5 * Math.abs(Math.sin(u * 40))), i ? 1.3 : 1.1); }, end);
  }
  /* ---------- the ending: a surprise goes into the next ice moon before the show, shines during the show, comes out after the show; then the bear wakes up ---------- */
  var SW60 = ["star", "ball", "fish"];
  function end60(done) {
    run++; var my = run, open = false, st = 0, B = 1, w = "", X = [130, 300, 470]; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🌙 One more moon!</b><span>再做一个月亮</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    function In(k) { return gAt(0, 0, k || 1.25, SU60[w]()); }
    world(lay59(["bg", "mo"]) + '<g id="tp"></g>' + lay59(["se", "fx"])); pn31("<b>What goes into the moon? Tap it!</b>", "月亮里放什么？点一个！放什么都对！"); in28("bg", the60("before", { moon: false, front: gAt(70, 250, 1.05, pen60({ arm: "wave", face: "happy" })) }));
    in28("mo", '<g id="mm">' + mon60(1, 0, { off: 1 }) + "</g>"); pos40("mm", 300, 130, 1.5);
    in28("tp", SW60.map(function (q, i) { return '<g id="su' + i + '" class="tapc">' + gAt(X[i], 270, 1, R30(-52, -44, 104, 88, 12, "#fff", "#5B6B86", 5) + gAt(0, 0, 1.6, SU60[q]())) + hitAt(X[i], 270, 120, 104) + "</g>"; }).join("")); SW60.forEach(function (q, i) { ends37("su", i, put); }); B = 0; say("g0");
    function put(i) {
      if (my !== run || locked() || B || st) return; B = 1; hush(); w = SW60[i]; in28("tp", ""); in28("fx", '<g id="ff">' + SU60[w]() + "</g>"); SFX.whoosh(); run37(T(700), function (u) { pos40("ff", mix47(X[i], 300, u), mix47(270, 130, u) - 60 * Math.sin(u * 3.14), 1.6, 360 * u); }, function () { SFX.ice57(); in28("fx", ""); in28("mo", '<g id="mm">' + mon60(1, 0, { off: 1, "in": In() }) + "</g>"); pos40("mm", 300, 130, 1.5); confetti(10); sen("sb_" + w, show); });
    }
    function sen(k, cb) { var t = D9[k]; in28("se", cd60(t, 300, 24, 30, { pop: 1, max: 588 })); task(t, ""); say(k, function () { later(cb, T(400)); }); }
    function show() {
      SFX.crt60(); SFX.fan60(); in28("bg", ""); in28("mo", ""); in28("bg", the60("during", { lamps: 2, mx: 380, my: 126, moon: false, act: gAt(200, 236, 1.12, sng60("during")) })); in28("mo", '<path d="M380 44 V68"' + s19("#4A2C10", 5) + '/><g class="wob39">' + gAt(380, 130, 1.4, mon60(1, 0, { "in": In() })) + "</g>"); later(function () { tun60(0); }, T(2500)); sen("sd_" + w, over);
    }
    function over() {
      SFX.apl60(); in28("se", ""); in28("bg", the60("after", { moon: false, act: gAt(170, 238, 1.05, pen60({ arm: "up", face: "happy" })) + gAt(430, 238, 1.05, lio60({ bow: 1, crown: 1, arm: "up" })) })); in28("mo", '<g id="mm">' + mon60(1, 0, { "in": In() }) + "</g>"); run37(T(700), function (u) { pos40("mm", mix47(380, 300, u), mix47(130, 172, u), 1.4); });
      task("The show is over! Tap the moon!", "演出结束啦！点一点月亮！"); st = 1; in28("tp", '<g id="mt0" class="tapc">' + sgw59("Tap!", 300, 78, { fs: 26, cls: "" }) + hitAt(300, 160, 170, 180) + "</g>"); ends37("mt", 0, crack); B = 0; say("g1");
    }
    function crack() {
      if (my !== run || locked() || B || st !== 1) return; B = 1; st = 2; hush(); in28("tp", ""); SFX.ice57(); later(SFX.ice57, T(250)); in28("fx", '<path d="M300 114 l-10 24 l16 14 l-14 26 l12 20 l-8 30" fill="none"' + s19("#1D6FB0", 6) + "/>");
      later(function () { SFX.bang40(); in28("fx", ""); in28("mo", gAt(236, 214, 1.4, '<g transform="rotate(-50)">' + hlf60(-1) + "</g>") + gAt(364, 214, 1.4, '<g transform="rotate(50)">' + hlf60(1) + "</g>") + '<g id="ff">' + SU60[w]() + "</g>"); confetti(40); run37(T(900), function (u) { pos40("ff", 300, 176 - 46 * Math.sin(Math.min(1, u * 1.2) * 1.57), 1.2 + 1.7 * es39(u)); }); sen("sa_" + w, bear); }, T(650));
    }
    // half of the empty moon
    function hlf60(d) { return '<path d="M0 -44 A44 44 0 0 ' + (d > 0 ? 1 : 0) + ' 0 44 L' + d * 8 + " 20 L" + -d * 5 + " 2 L" + d * 7 + ' -20Z" fill="#E6F8FF"' + s19("#4E9CC9", 5) + "/>"; }
    function bear() {
      in28("se", ""); var S2 = function (a, b) { in28("bg", the60("after", { moon: false, noseats: 1, act: gAt(170, 238, 1.05, pen60({ arm: "up", face: "happy" })) + gAt(430, 238, 1.05, lio60({ bow: 1, crown: 1 })), front: gAt(80, 318, 1.1, fr59("Kim", { f: b })) + gAt(160, 318, 1.1, fr59("Ben", { f: b })) + gAt(248, 318, 1.15, fr59("Mo")) + gAt(420, 320, 1.6, ber60({ awake: a })) })); }; in28("mo", gAt(300, 208, 1.5, SU60[w]())); S2(0, "o"); SFX.snr59(0.35); task("Look, the bear!", "看，大熊！");
      later(function () { SFX.boing(); S2(1, "o"); say("g2", function () { S2(1, "laugh"); SFX.gig55(); say("g3", fin); }); }, T(1900));
    }
    function fin() { if (my !== run) return; pn31("<b>The party starts!</b>", "派对开始啦！"); say("g9", function () { if (my !== run) return; open = true; nextBtn(function () { song60(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }
    window.__p = function () { return { can: my === run && !open && !B && !locked(), open: open, X: st ? [300, 300, 300] : X, Y: st ? [150, 150, 150] : [270, 270, 270], O: SW60, w: "star", st: st, n: st }; };
  }
  var D9 = {}; ["star", "ball", "toy fish"].forEach(function (t, i) { D9["sb_" + SW60[i]] = "The " + t + " goes into the ice before the show!"; D9["sd_" + SW60[i]] = "The " + t + " shines during the show!"; D9["sa_" + SW60[i]] = "The " + t + " comes out after the show!"; });

  /* ---------- the can-can. song_plain.mp3 (our own words and tune): BT60 seconds a beat, IN60 beats of intro, 8 beats a line ---------- */
  var BT60 = 0.375, IN60 = 4, LT60 = ["Before the show we brush our hair!", "Before the show we find a chair!", "During the show we sing and play!", "During the show we dance this way!", "After the show we clap, hooray!", "After the show we clear away!"];
  function dc60(h, x, y, s, i, c) { return gAt(x, y, s, '<g class="' + (c || "jig57") + (i % 2 ? " b" : "") + '">' + h + "</g>"); }
  // one can-can dancer: the upper part of the figure, a frilly skirt, one leg stands, one leg is kicked high
  function cnc60(w, i, still) {
    var Q = { Kim: ["#F6C9A0", "#E5324E", "#7A1210", "#E5324E"], Mia: ["#F6C9A0", "#8A4FE0", "#36207A", "#8A4FE0"], duck: ["#FF9A3D", "#2F9FE0", "#17507A", ""], ostrich: ["#F2A08C", "#E5324E", "#7A1210", ""], Ben: ["#2A3F78", "", "", "#1E2A4A"] }[w], os = w === "ostrich", dk = w === "duck", hy = os ? -58 : dk ? -22 : -34, L = os ? 58 : dk ? 30 : 38;
    var leg = function (x) { return '<path d="M0 0 V' + (L - 5) + '"' + s19("#1E2A4A", dk || os ? 11 : 16) + '/><path d="M0 0 V' + (L - 5) + '"' + s19(Q[0], dk || os ? 6 : 10) + "/>" + (Q[3] ? '<path d="M-8 ' + (L - 16) + " H8 V" + (L - 7) + " H16 V" + L + ' H-8Z" fill="' + Q[3] + '"' + s19("#1E2A4A", 3.4) + "/>" : '<path d="M-6 ' + L + " L0 " + (L - 9) + " L16 " + L + 'Z" fill="' + Q[0] + '"' + s19("#1E2A4A", 3.4) + "/>"); };
    var up = os ? sbx60(ost57({ arm: "" }), "-80 -260 160 204", -80, -260, 160, 204) : sbx60(fr59(w, { up: 1, f: w === "duck" ? "" : "laugh" }), "-60 -150 120 " + (150 + hy + 4), -60, -150, 120, 150 + hy + 4);
    var sk = Q[1] ? '<path d="M-20 ' + (hy - 14) + " H20 L46 " + (hy + 14) + ' q-9 12 -18 0 q-9 12 -18 0 q-10 12 -20 0 q-9 12 -18 0 q-9 12 -18 0Z" fill="#fff"' + s19(Q[2], 3.4) + '/><path d="M-20 ' + (hy - 14) + " H20 L41 " + (hy + 6) + ' q-8 10 -16 0 q-8 10 -17 0 q-8 10 -16 0 q-8 10 -17 0 q-8 10 -16 0Z" fill="' + Q[1] + '"' + s19(Q[2], 3.4) + "/>" : "";
    return gAt(-9, hy, 1, leg()) + sk + up + '<g class="kck60' + (i % 2 ? " b" : "") + (still ? " st" : "") + '" style="--k:' + (dk ? 1.75 : os ? 1.05 : 1.45) + ';transform-origin:9px ' + hy + 'px">' + gAt(9, hy, 1, leg()) + "</g>" + '<circle cx="9" cy="' + (hy - (Q[1] ? 1 : 0)) + '" r="' + (dk || os ? 11 : 13) + '" fill="' + (Q[1] || Q[0]) + '"/>';
  }
  function row60(still) { return [["Kim", 64, 1], ["duck", 178, 1.22], ["ostrich", 300, 0.92], ["Ben", 410, 1], ["Mia", 516, 1]].map(function (q, i) { return gAt(q[1], 318, q[2] * 1.22, still ? cnc60(q[0], i, 1) : '<g class="hop60">' + cnc60(q[0], i) + "</g>"); }).join(""); }
  function brs60(w, c) { return fr59(w, { f: "laugh" }) + arm60(c, "M16 -54 Q44 -54 34 -84") + '<g class="saw60"><g transform="translate(26 -96) rotate(60)">' + R30(-16, -5, 32, 10, 5, "#8A4FE0", "#36207A", 3) + '<path d="M-12 5 v7 M-6 5 v7 M0 5 v7 M6 5 v7 M12 5 v7"' + s19("#36207A", 3) + "/></g></g>" + hd60(35, -86, "#F6C9A0", "#1E2A4A"); }
  function chr60() { return '<path d="M-24 0 V-34 H24 V0"' + ' fill="none"' + s19("#6B1024", 6) + '/><path d="M-26 -34 V-84 Q-26 -94 0 -94 Q26 -94 26 -84 V-34Z" fill="#C93A52"' + s19("#6B1024", 4) + "/>" + R30(-29, -40, 58, 13, 5, "#E8506A", "#6B1024", 4); }
  function brm60() { return '<g class="saw60"><path d="M20 -78 L40 -10"' + s19("#5A3410", 7) + '/><path d="M28 -14 L52 -14 L60 4 H24Z" fill="#FFD23F"' + s19("#8A5A08", 4) + "/></g>"; }
  function trb60(w) { return fr59(w, { f: "" }) + '<g transform="translate(8 -78) rotate(-8)">' + '<path d="M0 0 H46 L66 -13 V13 L46 3 H0Z" fill="#FFD23F"' + s19("#8A5A08", 4) + '/><path d="M12 2 q0 14 14 14 q12 0 12 -13" fill="none"' + s19("#8A5A08", 4) + "/></g>" + arm60("#2F6FD6", "M14 -54 Q34 -54 32 -70") + hd60(32, -72, "#F6C9A0", "#1E2A4A"); }
  function ln60(q, still) {
    var c = function (h, x, y, s, i, k) { return still ? gAt(x, y, s, h) : dc60(h, x, y, s, i, k); }, m;
    if (q === 0) return the60("before", { noseats: 1, moon: false, front: c(brs60("Kim", "#FF7A9C"), 140, 316, 1.4, 0) + c(lac60("comb"), 300, 316, 1.45, 1) + c(brs60("Mia", "#8A4FE0"), 455, 316, 1.4, 0) });
    if (q === 1) return the60("before", { noseats: 1, moon: false, front: [["duck", 90], ["pig", 230], ["frog", 370], ["owl", 510]].map(function (w, i) { return gAt(w[1], 318, 1.15, chr60()) + '<g id="ch' + i + '">' + fr59(w[0], { up: 1 }) + "</g>"; }).join("") });
    if (q === 2) return the60("during", { mx: 420, act: c(sng60("during"), 260, 236, 1.12, 0), front: "", top: nte57(180, 110, "#E5324E") + nte57(350, 104, "#8A4FE0"), noseats: 1 }) + c(trb60("Ben"), 90, 320, 1.15, 0) + c(crw60("drum", 1), 500, 318, 1.1, 1);
    if (q === 3 || q < 0 || q > 5) return the60("during", { mx: 420, noseats: 1, front: row60(still) });
    if (q === 4) return the60("after", { mx: 300, my: 100, act: [["Kim", 176], ["Ben", 256], ["lion", 340], ["Mia", 424]].map(function (w, i) { return c(w[0] === "lion" ? lio60({ bow: 1, crown: 1, arm: "up" }) : w[0] === "monkey" ? mky60({ arm: "up" }) : fr59(w[0], { up: 1, f: "laugh" }), w[1], 238, 1.1, i, "hpy57"); }).join("") });
    return the60("after", { moon: false, clap: 0, n: 0, noseats: 1, fl: 5, front: c(fr59("Kim", { f: "laugh" }) + arm60("#FF7A9C", "M16 -54 L26 -58") + brm60() + hd60(26, -58, "#F6C9A0", "#1E2A4A"), 120, 318, 1.25, 0) + '<g id="mk"><g class="mch57">' + mkc60("ladder") + "</g></g>" + c(fr59("Ben", { f: "laugh" }) + gAt(0, -34, 0.62, bx60("red")) + hd60(-27, -44, "#F6C9A0", "#1E2A4A") + hd60(27, -44, "#F6C9A0", "#1E2A4A"), 480, 318, 1.25, 1) });
  }
  function song60(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🎺 The party song</b><span>派对之歌</span>";
    world('<g class="tapc" id="swt"><g id="ln">' + ln60(-1) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["sgn", "fx"]));
    panel.innerHTML = '<div class="q"><div class="task">🎺 <b>Kick, clap and sing!</b><small>跟着小号一起踢腿、拍手！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) { var q = b < -0.3 ? -1 : b > 48.4 ? 6 : Math.min(5, Math.floor((b + 0.3) / 8)); if (q === cur) return; cur = q; in28("ln", ln60(q)); in28("sgn", q < 0 || q > 5 ? "" : cd60(LT60[q], 300, 26, 34, { max: 588, pop: 1 })); if (q === 3 || q === 4) confetti(30); }
    function acts(b) { var i, u; if (cur === 1) for (i = 0; i < 4; i++) { u = Math.max(0, Math.min(1, (b - 8 - i * 1.6) / 1.5)); pos40("ch" + i, 90 + i * 140 - 50 * (1 - u), mix47(322, 280, u) - 46 * Math.sin(u * 3.14) - (u >= 1 ? 8 * Math.abs(Math.sin(b * 3.14)) : 0), 1); } if (cur === 5) { u = (b - 40) / 8; pos40("mk", mix47(370, 250, u), 318, 1.2); } }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT60 - IN60; if (!open) { words(b); acts(b); } if (b > 48.6 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; note(""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", ln60(-1)); note("🎺 Tap the stage to dance again! 点一点舞台，再跳一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: the photo of the dance; then the restaurant for monsters (the teaser for the next level) ---------- */
  function mine17() { return null; }
  function photo17(id) { return photo25(id, stl54(ln60(6, 1)), "", 520); }
  function tzr60() { return '<div id="tz49" style="visibility:hidden"><svg id="tzs" viewBox="0 0 420 176" style="width:100%;max-width:440px;display:block;margin:6px auto 0"></svg></div>'; }
  function tz60() {
    function tbl(x) { return gAt(x, 166, 1, '<path d="M0 0 V-34"' + s19("#5A3410", 9) + '/><path d="M-46 -34 H46 L40 -46 H-40Z" fill="#fff"' + s19("#5B6B86", 4) + "/>"); }
    function pic(a) { return R30(4, 4, 412, 168, 12, "#3B2A6B", "#33425E", 4) + '<path d="M6 142 H414 V166 Q414 170 404 170 H16 Q6 170 6 162Z" fill="#8E5BC4"/>' + R30(108, 12, 204, 34, 8, "#FFD23F", "#8A5A08", 4) + txt57("Restaurant", 210, 37, 25) + gAt(70, 160, 0.95, mst60("#5CC48A", "#1F6B40", 1)) + gAt(348, 160, 0.95, mst60("#FF7A5C", "#8E2415")) + gAt(210, 160, 0.98, mst60("#5AA8F0", "#17507A")) + tbl(132) + tbl(288) + (a ? gAt(132, 119, 1, '<g class="pop28">' + sou60() + "</g>") + gAt(288, 120, 0.62, '<g class="pop28">' + cake19() + "</g>") : ""); }
    later(function () { var e = $("tz49"); if (!e) return; in28("tzs", pic(0)); e.style.visibility = "visible"; say("tz1", function () { if (!$("tzs")) return; in28("tzs", pic(1)); SFX.pop39(); say("tz2"); }); }, T(1400));
  }
  function sou60() { return '<path d="M-26 -22 H26 Q24 0 0 0 Q-24 0 -26 -22Z" fill="#E5483D"' + s19("#7A1210", 4) + '/><ellipse cy="-22" rx="26" ry="6" fill="#B8E06A"' + s19("#7A1210", 3.4) + '/><path d="M-9 -34 q-5 -7 0 -13 M9 -34 q-5 -7 0 -13" fill="none"' + s19("#fff", 4) + "/>"; }
  // the start page: the theatre during the show, the moon drips a little, the friends look up
  function her60() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + gAt(0, 14, 1, the60("during", { noseats: 1, moon: 0.95, mx: 380, my: 124, mit: 0, drops: 2, pud: 70, act: gAt(220, 236, 1.12, sng60("during")) })) + '<path d="M0 300 H600 V400 H0Z" fill="#5FA85A"/>' + gAt(70, 364, 1.2, fr59("Kim", { f: "o" })) + gAt(158, 364, 1.2, fr59("Ben", { f: "o" })) + gAt(250, 366, 1.15, mky60({ arm: "wave", pop: 1 })) + gAt(462, 368, 1.45, ber60()) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end60(function () { __lefTest.startGame(4, 0); }); };
