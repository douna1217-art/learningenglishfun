  /* ---------- between the games: everybody runs after the balloon ---------- */
  function trv59(t) { var n = t === 1 ? ["#FFD9A8", "#FFEBC4"] : t === 3 ? ["#FFC98F", "#FFE0B0"] : ["#A9DDFA", "#CDEEFF"], P = function (x0) { return [0, 1, 2, 3].map(function (i) { return gAt(x0 + 70 + i * 160, 226, 0.52, t === 1 ? (i % 2 ? TH59.barn() : tre58()) : i % 2 ? TH59.hay() : tre58()); }).join(""); }; return sky58(n[0], n[1]) + cld58(150, 60, 0.8) + cld58(470, 80, 0.7) + '<path d="M0 226 H600 V330 H0Z" fill="#A6D98A"/><path d="M0 226 H600"' + s19("#5E9A48", 4) + '/><g id="pn">' + P(0) + P(640) + P(1280) + '</g><path d="M0 258 H600 V330 H0Z" fill="#8FCB62"/><path d="M0 258 H600"' + s19("#4B8A32", 5) + '/><path d="M0 306 H600"' + s19("#E9CF9C", 34) + "/>"; }
  function fly59(i, cb) {
    run++; var T9 = [["To the balloon!", "有对讲机啦！追上气球！"], ["To the green land!", "篮子坐满啦！追上气球！"], ["Mo comes down!", "气球降落啦！快跑！"]][i], L = [[], ["frog", "owl", "hedgehog"], []][i]; ["__a", "__b", "__c", "__d", "__k"].forEach(function (k) { window[k] = null; });
    gtitle.innerHTML = "<b>🎈 " + T9[0] + "</b><span>" + T9[1] + "</span>"; world(trv59(i + 1) + '<g id="bb">' + bln59(L) + '</g><g id="fr">' + FR59.map(function (n, j) { return gAt(290 - j * 56, 314, 0.95, run59(n)); }).join("") + gAt(40, 316, 0.95, goo59({ no: 1, go: 1 })) + "</g>");
    pn31("<b>Follow the balloon!</b>", T9[1]); var end = both47(function () { cb(); }), n = 0; say("f" + (i + 1), end); SFX.his59();
    run37(T(3900), function (u) { var k = Math.floor(u * 15); if (k > n) { n = k; SFX.stm59(); } pos40("pn", -900 * u, 0, 1); pos40("bb", mix47(400, 480, u), (i === 2 ? mix47(170, 250, u * u) : 190) + 7 * Math.sin(u * 12), 0.5, 4 * Math.sin(u * 10)); }, end);
  }

  /* ---------- the ending: the child hides the friends, Bolt seeks; the last one sits on Bolt's own head; the snail arrives ---------- */
  var HF59 = ["duck", "cat", "pig", "frog"], HP59 = ["tree", "bush", "table", "cart"], HN59 = { tree: "behind the tree", bush: "between the two bushes", table: "under the table", cart: "behind the cart" };
  // where the friend number n hides: [x, y, size, drawn before the thing]
  function hps59(p, n) { return { tree: [96 + [-26, 28, -40, 40][n], 222, 0.62], bush: [148 + [-14, 16, 0, 0][n], 306, 0.66], table: [404 + [-34, 4, 38, 60][n], 312, 0.62], cart: [496 + [-22, 30, 4, 56][n], 214, 0.72] }[p]; }
  function grd59(H, o) { // H: friend -> place
    o = o || {}; var at = { tree: "", bush: "", table: "", cart: "" }, c = { tree: 0, bush: 0, table: 0, cart: 0 }; HF59.forEach(function (w) { var p = H[w]; if (!p || o.out && o.out.indexOf(w) >= 0) { if (p) c[p]++; return; } var q = hps59(p, c[p]++); at[p] += gAt(q[0], q[1], q[2], w === "cat" ? sit46("cat") : fr59(w)); });
    return gar59() + flg57(14) + at.tree + gAt(96, 230, 1.12, tre58()) + at.cart + gAt(496, 232, 0.86, TH59.cart()) + at.bush + gAt(72, 318, 0.86, hedge36(120)) + gAt(224, 318, 0.86, hedge36(120)) + at.table + gAt(404, 318, 0.92, TH59.table()) + (o.nocake ? "" : gAt(364, 233, 0.52, cake19()));
  }
  function end59(done) {
    run++; var my = run, open = false, st = 0, B = 0, H = {}, X = [96, 148, 404, 496], Y = [100, 284, 300, 170]; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🙈 Hide and seek!</b><span>捉迷藏</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    world(lay59(["gr", "bo"]) + '<g id="tp"></g>' + lay59(["mv", "se", "fx", "ax"])); pn31("<b>Now you hide the friends!</b>", "现在你来藏！Bolt 闭上眼睛啦！");
    function bolt(x, y, shut, up, run2) { in28("bo", '<g id="bt">' + (run2 ? blt59({ run: 1 }) : fr59("Bolt") + (shut ? '<g transform="scale(0.62)"><circle cx="-18" cy="-122" r="17" fill="#4AA9A7"' + s19("#2E7A78", 4) + '/><circle cx="18" cy="-122" r="17" fill="#4AA9A7"' + s19("#2E7A78", 4) + '/><path d="M-41 -66 L-24 -112 M41 -66 L24 -112"' + s19("#4AA9A7", 14) + "/></g>" : "")) + (up || "") + "</g>"); pos40("bt", x, y, 0.95); }
    function gr(o) { in28("gr", grd59(H, o)); }
    gr(); bolt(300, 246, 1); say("g0", ask);
    function ask() {
      if (st >= 4) return seek(); var w = HF59[st]; B = 0; in28("se", ""); task("Where does the " + w + " hide?", "藏在哪里？点一点！怎么藏都对！"); in28("mv", '<g id="ff">' + (w === "cat" ? sit46("cat") : fr59(w)) + "</g>"); pos40("ff", 292, 322, 0.72);
      in28("tp", HP59.map(function (p, i) { return '<g id="ow' + i + '" class="tapc">' + sgw59(HN59[p], [100, 136, 428, 482][i], [100, 268, 284, 116][i], { fs: 21, max: 232, a: p === "tree" || p === "cart" ? "d" : "" }) + rct59([[[100, 150, 190, 150]], [[148, 284, 250, 80]], [[412, 284, 200, 86]], [[484, 160, 216, 150]]][i]) + "</g>"; }).join("")); HP59.forEach(function (p, i) { ends37("ow", i, pick); }); say("g" + (st + 1));
    }
    function pick(i) {
      if (my !== run || locked() || B || open || st > 3) return; B = 1; hush(); var w = HF59[st], p = HP59[i], n = HF59.filter(function (f) { return H[f] === p; }).length, q = hps59(p, n); in28("tp", ""); SFX.whoosh();
      run37(T(800), function (u) { pos40("ff", mix47(292, q[0], u), mix47(322, q[1], u) - 40 * Math.abs(Math.sin(u * 9.42)), mix47(0.72, q[2], u)); }, function () { in28("mv", ""); H[w] = p; gr(); SFX.plop34(); confetti(8); var t = "The " + w + " is " + HN59[p] + "!"; in28("se", cd59(t, 300, 28, 30, { pop: 1, max: 580 })); task(t, ""); st++; say("s_" + w + "_" + p, function () { later(ask, T(250)); }); });
    }
    // Bolt opens the eyes and runs from place to place; the frog has moved
    function seek() {
      in28("se", ""); task("Bolt looks for everybody!", "Bolt 来找大家啦！"); say("g5", function () {
        bolt(300, 246); SFX.pop39(); var L = HF59.slice(0, 3), out = ["frog"], k = 0, x0 = 300, y0 = 246; gr({ out: out }); bolt(300, 246, 0, frg());
        (function next() { if (k >= 3) return home(); var w = L[k], p = H[w], q = { tree: [170, 262], bush: [276, 326], table: [320, 326], cart: [420, 262] }[p]; bolt(x0, y0, 0, frg(1), 1); run37(T(850), function (u) { flp55("bt", mix47(x0, q[0], u), mix47(y0, q[1], u), 0.95, q[0] < x0); }, function () { x0 = q[0]; y0 = q[1]; bolt(x0, y0, 0, frg()); out.push(w); gr({ out: out }); SFX[w === "duck" ? "quack" : w === "cat" ? "meow" : "pop39"](); in28("mv", $("mv").innerHTML + gAt(210 + k * 66, 316, 0.8, '<g class="hpy57' + (k % 2 ? " b" : "") + '">' + (w === "cat" ? sit46("cat") : fr59(w, { up: 1 })) + "</g>")); k++; later(next, T(550)); }); })();
        function home() { bolt(x0, y0, 0, frg(1), 1); run37(T(700), function (u) { flp55("bt", mix47(x0, 300, u), mix47(y0, 236, u), 0.95, 300 < x0); }, function () { bolt(300, 236, 0, frg()); in28("fx", qm59(236, 130) + qm59(364, 130)); task("Where is the frog?", "青蛙在哪里？"); say("g6", function () { in28("fx", arw57(300, 66)); SFX.rib39(); task("The frog is on Bolt's head!", ""); confetti(16); say("g7", snail); }); }); }
      });
    }
    function frg(r2) { return gAt(r2 ? 3 : 0, r2 ? -112 : -100, 0.44, fr59("frog", { up: 1 })); }
    function qm59(x, y) { return txt57("?", x, y, 44, "#8A3FD1").replace("<text", '<text stroke="#fff" stroke-width="8" paint-order="stroke"'); }
    // the snail is there at last
    function snail() {
      in28("fx", ""); for (var i = 0; i < 14; i++) later(SFX.stm59, T(i * 110)); task("The snail!", "看，小蜗牛！"); world('<g pointer-events="none">' + gar59() + flg57(14) + gAt(300, 330, 2.1, TH59.table()) + gAt(388, 138, 1.25, cake19()) + '<g id="sna">' + sna53({}) + '</g></g><g id="fx" pointer-events="none"></g>'); var end = both47(fin); say("g8", end);
      run37(T(2700), function (u) { pos40("sna", mix47(120, 262, u), 138, 1.5); }, function () { SFX.fanfare(); SFX.cheer(); confetti(50); in28("sna", '<g class="hpy57">' + sna53({}) + "</g>"); in28("fx", [["Kim", 40], ["Ben", 96], ["dog", 510], ["Mo", 556]].map(function (q, i) { return gAt(q[1], 322, 1, '<g class="hpy57' + (i % 2 ? " b" : "") + '">' + fr59(q[0], { up: 1 }) + "</g>"); }).join("")); later(function () { in28("sna", '<g class="gig57">' + shl59() + "</g>"); SFX.plop34(); later(end, T(700)); }, T(1700)); });
    }
    function fin() { if (my !== run) return; pn31("<b>The party starts!</b>", "派对开始啦！"); say("g9", function () { if (my !== run) return; open = true; nextBtn(function () { song59(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }
    window.__p = function () { return { can: my === run && !open && !B && st < 4 && !!$("ow0"), open: open, X: X, Y: Y, O: HP59, w: "tree", st: st, n: st }; };
  }

  /* ---------- the merengue song. song_plain.mp3 (our own words and tune): BT59 seconds a beat, IN59 beats of intro, 8 beats a line ---------- */
  var BT59 = 0.4, IN59 = 4, LT59 = ["Under the table, one, two, three!", "Behind the curtain, you can't see me!", "Between two friends I dance, I dance!", "Toward the music, clap your hands!", "Beyond the hill, beyond the sea:", "Mo, come home and dance with me!"];
  function dc59(h, x, y, s, i, c) { return gAt(x, y, s, '<g class="' + (c || "jig57") + (i % 2 ? " b" : "") + '">' + h + "</g>"); }
  function f59(w) { return w === "dog" || w === "cat" ? sit46(w) : fr59(w, { up: 1, f: w === "duck" || w === "Mo" || w === "pig" ? "" : "laugh" }); }
  // the band: accordion, drum, claps
  function acc59() { return '<path d="M-26 -18 L26 -18 L26 18 L-26 18Z" fill="#E5533D"' + s19("#6B0F0A", 4) + '/><path d="M-14 -18 L-9 18 M-4 -18 L1 18 M6 -18 L11 18"' + s19("#fff", 4) + "/>" + R30(-38, -22, 16, 44, 4, "#FFF6E0", "#33425E", 4) + R30(22, -22, 16, 44, 4, "#33425E", "#1E2A4A", 4) + [-12, 0, 12].map(function (y) { return '<circle cx="-30" cy="' + y + '" r="3" fill="#33425E"/><circle cx="30" cy="' + y + '" r="3" fill="#fff"/>'; }).join(""); }
  function bnd59(y) { var hd = function (x, y2) { return '<circle cx="' + x + '" cy="' + y2 + '" r="6.500" fill="#C98A5A"' + s19("#1E2A4A", 3) + "/>"; }; return gAt(54, y, 0.86, '<g class="mch57">' + per48("farmer", { L: [-36, -44], R: [36, -44] }) + '<g class="sqz59">' + acc59().replace(/^/, '<g transform="translate(0 -42)">') + "</g></g>" + hd(-36, -42) + hd(36, -42) + "</g>") + gAt(546, y, 0.86, '<g class="mch57 b">' + per48("captain", { L: [-24, -56], R: [24, -56] }) + gAt(0, 4, 0.86, thg57("drum")) + hd(-24, -58) + hd(24, -58) + "</g>"); }
  function ln59(q) {
    var N = q === 4, bg = N ? "" : grd59({}, { nocake: 1 }).replace(/<g transform="translate\((404|72|224) 318\)[\s\S]*$/, ""), base = '<path d="M0 262 H600 V330 H0Z" fill="#F2D9A0"/><path d="M0 262 H600"' + s19("#C08A2E", 4) + "/>", m = "";
    bg = N ? lnd59({ t: "eve", g: 214 }) : gar59() + flg57(52) + gAt(150, 224, 0.8, tre58()) + gAt(450, 224, 0.8, tre58()); if (!N) bg += base + bnd59(300);
    if (q === 0) m = [[-64, "cat"], [0, "frog"], [62, "duck"]].map(function (z, i) { return dc59(f59(z[1]), 300 + z[0], 312, 0.86, i); }).join("") + gAt(300, 318, 1.34, TH59.table()) + gAt(300, 195, 0.66, cake19()) + [0, 1, 2].map(function (i) { return '<g id="nm' + i + '" visibility="hidden">' + gAt(238 + i * 62, 118, 1, '<g class="pop28"><circle r="25" fill="#FFD23F"' + s19("#8A5A08", 5) + "/>" + txt57(String(i + 1), 0, 12, 36) + "</g>") + "</g>"; }).join("");
    if (q === 1) m = '<path d="M176 92 H424"' + s19("#5A3410", 11) + "/>" + gAt(300, 312, 1.05, f59("pig")) + '<g class="swy57"><path d="M190 96 H410 V282 q-13.750 14 -27.500 0 q-13.750 14 -27.500 0 q-13.750 14 -27.500 0 q-13.750 14 -27.500 0 q-13.750 14 -27.500 0 q-13.750 14 -27.500 0 q-13.750 14 -27.500 0 q-13.750 14 -27.500 0Z" fill="#8A4FE0"' + s19("#36207A", 5) + '/><path d="M224 100 V278 M262 100 V278 M300 100 V278 M338 100 V278 M376 100 V278"' + s19("#6E35C2", 6) + "/></g>" + dc59(f59("Kim"), 150, 318, 0.95, 0) + dc59(f59("dog"), 456, 318, 0.9, 1);
    if (q === 2) m = dc59(f59("Kim"), 196, 318, 1.15, 0) + dc59(f59("Ben"), 404, 318, 1.15, 1) + gAt(300, 318, 1.2, '<g class="hpy57">' + f59("duck") + "</g>");
    if (q === 3) m = '<g id="mus">' + ["Kim", "dog", "Ben", "cat"].map(function (w, i) { return gAt(150 + i * 62, 316, 0.95, fr59(w, { run: 1 })); }).join("") + "</g>" + [[482, 150], [452, 118], [512, 104]].map(function (p, i) { return gAt(p[0], p[1], 1, '<g class="bt57' + (i % 2 ? " b" : "") + '">' + nte57(0, 0, ["#FF7AB0", "#FFD23F", "#59B7F0"][i]) + "</g>"); }).join("");
    if (q === 4) return '<g>' + bg.replace(/<path d="M0 222[\s\S]*$/, "") + "</g>" + '<path d="M0 176 H600 V330 H0Z" fill="#5AA7CF"/><path d="M60 196 q14 -8 28 0 t28 0 M300 190 q14 -8 28 0 t28 0 M480 204 q14 -8 28 0 t28 0"' + ' fill="none"' + s19("#fff", 4) + '/><g id="fb">' + bln59([]) + '</g><path d="M-10 336 V262 Q150 196 300 232 Q450 196 610 262 V336Z" fill="#8DBB55"' + s19("#4B7A2C", 5) + "/>" + ["Kim", "Bolt", "Ben", "dog"].map(function (w, i) { return dc59(f59(w), 180 + i * 80, 316, 0.95, i, "hpy57"); }).join("");
    if (q === 5) m = dc59(f59("Mo"), 300, 316, 1.35, 0, "hpy57") + dc59(f59("Kim"), 200, 318, 1.05, 0) + dc59(f59("Ben"), 400, 318, 1.05, 1) + dc59(f59("frog"), 130, 322, 0.86, 1) + dc59(f59("dog"), 474, 322, 0.86, 0);
    if (q < 0 || q > 5) m = ["duck", "Kim", "Mo", "Ben", "cat"].map(function (w, i) { return dc59(f59(w), 150 + i * 75, 318, w === "Mo" ? 1.15 : 0.98, i); }).join("");
    return bg + m;
  }
  // clap your hands: everybody has arrived at the music, arms up, a clap over every head
  function clq59() { return ["Kim", "dog", "Ben", "cat"].map(function (w, i) { var k = w === "Kim" || w === "Ben"; return dc59(f59(w), 160 + i * 86, 316, k ? 1.1 : 0.95, i) + (k ? gAt(160 + i * 86, 198, 1, '<g class="hpy57">' + [[-24, 4, -50], [0, -8, 0], [24, 4, 50]].map(function (q) { return '<path d="M0 0 V-16" transform="translate(' + q[0] + " " + q[1] + ") rotate(" + q[2] + ')"' + s19("#E5324E", 6) + "/>"; }).join("") + "</g>") : ""); }).join(""); }
  function song59(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🪗 The party song</b><span>派对之歌</span>";
    world('<g class="tapc" id="swt"><g id="ln">' + ln59(-1) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["sgn", "fx"]));
    panel.innerHTML = '<div class="q"><div class="task">🪗 <b>Clap, dance and sing!</b><small>跟着手风琴拍手跳舞！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) { var q = b < -0.3 ? -1 : b > 48.4 ? 6 : Math.min(5, Math.floor((b + 0.3) / 8)); if (q === cur) return; cur = q; in28("ln", ln59(q)); in28("sgn", q < 0 || q > 5 ? "" : cd59(LT59[q], 300, 30, 36, { max: 584, pop: 1 })); if (q === 5 || q === 2) confetti(30); }
    function acts(b) { var u; if (cur === 0) [0, 1, 2].forEach(function (i) { var e = $("nm" + i); if (e && b > NB59[i]) e.setAttribute("visibility", "visible"); }); if (cur === 3) { if (b < 27.6) pos40("mus", 70 * Math.min(1, (b - 24) / 3.6) - 40, 0, 1); else if (!$("clq")) { pos40("mus", 0, 0, 1); in28("mus", '<g id="clq">' + clq59() + "</g>"); } } if (cur === 4) { u = Math.max(0, Math.min(1, (b - 32) / 8)); pos40("fb", mix47(420, 330, u), mix47(150, 176, u), mix47(0.16, 0.42, u)); } }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT59 - IN59; if (!open) { words(b); acts(b); } if (b > 48.6 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; note(""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", ln59(-1)); note("🪗 Tap the stage to dance again! 点一点舞台，再跳一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  var NB59 = [3.2, 4.6, 6];

  /* ---------- the finish card: the photo of the party; then the evening show with the mixed-up pictures (the teaser for the next level) ---------- */
  function mine17() { return null; }
  function photo17(id) { return photo25(id, stl54(ln59(6)), "", 520); }
  function tzr59() { return '<div id="tz49" style="visibility:hidden"><svg id="tzs" viewBox="0 0 420 176" style="width:100%;max-width:440px;display:block;margin:6px auto 0"></svg></div>'; }
  function tz59() {
    var P = [["duck", "drum"], ["cat", "umbrella"], ["pig", "ball"]];
    function pic(a) { return R30(4, 4, 412, 168, 12, "#1C2758", "#33425E", 4) + [[40, 30], [380, 28], [210, 20], [300, 40], [120, 34]].map(function (p) { return star31(p[0], p[1], 6, "#FFE98A", "#C98A1C"); }).join("") + '<path d="M6 140 H414 V166 Q414 170 404 170 H16 Q6 170 6 162Z" fill="#C98A50"/><path d="M8 140 H412"' + s19("#8E5A2A", 4) + "/>" + R30(120, 14, 180, 32, 8, "#E5483D", "#7A1210", 4) + txt57("The Show", 210, 38, 24, "#fff") + P.map(function (q, i) { return '<g id="cd' + i + '">' + R30(-42, -40, 84, 80, 7, "#fff", "#5B6B86", 4) + gAt(-12, 30, 0.6, q[0] === "cat" ? sit46("cat") : fr59(q[0])) + gAt(24, 30, 0.42, thg57(q[1])) + "</g>"; }).join("") + '<g id="tq">' + (a ? [80, 210, 340].map(function (x) { return gAt(x, 152, 1, '<circle r="15" fill="#FFD23F"' + s19("#8A5A08", 4) + "/>" + txt57("?", 0, 8, 24)); }).join("") : "") + "</g>"; }
    function put(u) { P.forEach(function (q, i) { pos40("cd" + i, 80 + i * 130 + (u ? (260 - i * 130 * 1.7) * Math.sin(u * 3.14 * 3 + i) * (1 - u) : 0), 94 - (u ? 26 * Math.abs(Math.sin(u * 14 + i * 2)) * (1 - u) : 0), 1, (u ? 40 * Math.sin(u * 20 + i * 3) * (1 - u) : 0) + (u ? [-9, 7, -5][i] * u : 0)); }); }
    later(function () { var e = $("tz49"); if (!e) return; in28("tzs", pic(0)); put(0); e.style.visibility = "visible"; later(function () { if ($("tzs")) { SFX.whoosh(); run37(T(2200), put); } }, T(3400)); say("tz1", function () { in28("tzs", pic(1)); put(1); say("tz2"); }); }, T(1400));
  }
  // the start page: the park in the morning; tails and ears look out everywhere, the rabbit balloon stands far away
  function her59() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + lnd59({ hill: 0, g: 246 }).replace("V330 H0Z", "V400 H0Z") + gAt(446, 244, 0.72, '<g class="flo59">' + bln59([]) + "</g>") + gAt(110, 330, 1.05, hid59("table", "under", low59("dog"), 0, 0, 0.95)) + gAt(300, 330, 1, gAt(76, 0, 0.9, sit46("cat")) + TH59.hay()) + gAt(498, 352, 0.95, gAt(-36, -16, 0.9, fr59("Kim")) + gAt(36, -16, 0.9, fr59("Ben")) + hedge36(170)) + gAt(208, 362, 1.15, fr59("Bolt")) + qmh59(256, 210) + qmh59(150, 180) + "</g></svg>"; }
  function qmh59(x, y) { return txt57("?", x, y, 56, "#fff").replace("<text", '<text stroke="#8A3FD1" stroke-width="11" paint-order="stroke"'); }
  window.__party = function () { my17 = {}; end59(function () { __lefTest.startGame(4, 0); }); };
