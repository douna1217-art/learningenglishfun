  /* ---------- between the games: the friends mend the little bed; one tap ---------- */
  var FA51 = ["Mia", "king", "farmer", "Ben", "wizard", "queen", "captain", "Grandma", "Grandpa", "Dad", "Mom", "Kim"];
  function crd51(n, y, s) { return FA51.slice(0, n).map(function (w, i) { var a = i % 6, b = Math.floor(i / 6); return gAt(336 + a * 48 + b * 24 - (n > 6 ? 40 : 0), (y || 322) - (n > 6 ? (1 - b) * 40 : 0), s || 0.76, '<g class="' + (i % 2 ? "bobp34" : "") + '">' + per48(w) + "</g>"); }).join(""); }
  function lph51(n) { var P = [["dog", 0], ["gate", 0], ["row", 0], ["mud", 0], ["win", 0], ["rope", 0], ["box", 0]]; return lin51(2, 600) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].slice(0, n).map(function (i) { return gAt(36 + i * 58, 8, 0.36, pht51("lp" + i, gAt(0, 40, 1, fil51(P[i % 7][0])), {})); }).join(""); }
  function bsh51() { return [[-84, -30, 34], [-52, -62, 40], [0, -76, 46], [52, -62, 40], [84, -30, 34], [0, -26, 46], [-42, -22, 34], [42, -22, 34]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#4FA35A"' + s19("#1E5A2A", 5) + "/>"; }).join("") + [[-84, -30, 32], [-52, -62, 38], [0, -76, 44], [52, -62, 38], [84, -30, 32], [0, -26, 44], [-42, -22, 32], [42, -22, 32]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#4FA35A"/>'; }).join("") + '<path d="M-50 -70 q10 -10 20 0 M20 -86 q10 -10 20 0 M-10 -40 q10 -10 20 0 M50 -34 q10 -10 20 0 M-70 -26 q10 -10 20 0" fill="none"' + s19("#1E5A2A", 4) + "/>"; }
  function stk51() { return [-24, -10, 4, 18].map(function (x, i) { return '<path d="M' + x + " 0 L" + (x + 10 - i * 4) + ' -92"' + s19("#5A3410", 13) + '/><path d="M' + x + " 0 L" + (x + 10 - i * 4) + ' -92"' + s19("#D9A25F", 7) + "/>"; }).join("") + '<path d="M-30 -44 H28"' + s19("#C7302B", 10) + "/>"; }
  function env51(o) { return (o ? R30(-78, -148, 156, 120, 5, "#FFFDF3", "#8A5A08", 5) + tt9("Party!", 0, -104, 40, "#D6408C", 800) + bow51(-52, -64, 0.8) + bow51(52, -64, 0.8) + gAt(0, -44, 0.4, din51({ L: [-44, -62], R: [42, -62] })) : "") + R30(-92, -78, 184, 122, 6, "#FFD9E6", "#8E1F5B", 5) + (o ? '<path d="M-92 -78 L0 -10 L92 -78" fill="none"' + s19("#8E1F5B", 5) + "/>" : '<path d="M-92 -78 L0 2 L92 -78Z" fill="#FF9DBB"' + s19("#8E1F5B", 5) + '/><circle cy="-4" r="17" fill="#E5486A"' + s19("#8E1F5B", 4) + "/>"); }
  function clue31(n, cb) {
    run++; var my = run, d = 0, open = false, T5 = [["Something is behind the bush! Tap it!", "灌木丛后面有东西！点一点！", "The pieces of Dino's little bed! Now we can mend it!", "是小恐龙的小床，坏掉的那张！现在我们可以把它修好！"], ["A box for Dino! Open it!", "有一个送给小恐龙的箱子！打开看看！", "New sticks for the bed! Thank you, friends!", "修小床用的新枝条！谢谢大家！"], ["A letter for Dino! Open it!", "小恐龙的信！打开看看！", "A thank-you party! Come to Party Street!", "是感谢派对的邀请！去派对街吧！"], ["The snail is still very big! Tap the snail!", "蜗牛还是好大！点一点蜗牛！", "Now the snail is small again! And Dino?", "蜗牛变回小小的了！那小恐龙呢？"]][n], P = [[190, 236], [180, 236], [190, 190], [180, 220]][n], z = SZ51(n * 4 + 4); window.__d = null;
    gtitle.innerHTML = "<b>📷 Photos of yesterday</b><span>昨天的照片</span>";
    var tap = function (h, w, H) { return '<g id="tp" class="tapc"><g class="bobp34">' + h + "</g>" + hitAt(P[0], P[1], w, H) + "</g>"; }, FX5 = '<g id="fx" pointer-events="none"></g>', D5 = function (x, y, k) { return gAt(x, y, z * (k || 1), din51({ L: [-44, -58], R: [42, -58] })); }, L = lph51([4, 8, 10, 10][n]);
    if (n === 0) world(gar51(3) + L + D5(456, 372, 1) + tap(gAt(190, 306, 1.15, bsh51()), 260, 170) + crd51(4, 326) + FX5);
    if (n === 1) world(R30(0, 0, 600, 330, 0, "#BFE6FF") + '<path d="M0 190 L150 80 L280 180 L420 70 L600 190 V330 H0Z" fill="#8E9BB8"' + s19("#33425E", 5) + '/><path d="M0 236 Q300 214 600 236 V330 H0Z" fill="#8FCB7A"/>' + L + D5(470, 330, 1) + tap(gAt(180, 310, 1.5, box47()), 210, 180) + crd51(8, 326, 0.68) + FX5);
    if (n === 2) world(gde51(3) + L + D5(470, 284, 1) + tap(gAt(190, 210, 1.1, env51()), 240, 180) + crd51(12, 326, 0.64) + FX5);
    if (n === 3) world(str51(3) + L + D5(470, 276, 1) + '<g id="cb">' + gAt(330, 318, 0.9, cab51g(1)) + "</g>" + tap(gAt(180, 316, 1, '<g transform="scale(-2.1 2.1)">' + snail34() + "</g>"), 250, 190) + crd51(12, 326, 0.64) + FX5);
    pn31("<b>" + T5[0] + "</b>", T5[1]); say("c" + (n + 1));
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || d) return; d = 1; hush(); SFX.pop39();
      var end = function () { confetti(14); panel.querySelector(".task").innerHTML = "<b>" + T5[2] + "</b><small>" + T5[3] + "</small>"; say("c" + (n + 1) + "b", function () { open = true; if (n < 3) nx32(cb); else nextBtn(cb, "To the end ▶ <small>看结局</small>", true); }); };
      if (n === 0) { SFX.whoosh(); in28("tp", '<g id="bu">' + gAt(190, 306, 1.15, bsh51()) + '</g><g id="bk"></g>'); run37(T(700), function (u) { pos40("bu", -150 * u, 0); in28("bk", gAt(210, 312, 0.5 + 0.9 * u, bsk51({ burst: 1 }))); }, end); }
      if (n === 1) { SFX.chime(); in28("tp", gAt(180, 310, 1.5, box47({ open: 1 })) + '<g id="sk"></g>'); run37(T(700), function (u) { in28("sk", gAt(180, 250 - 60 * u, 0.7 + 0.5 * u, stk51())); }, end); }
      if (n === 2) { SFX.pag38(); in28("tp", '<g class="pop28">' + gAt(190, 230, 1.25, env51(1)) + "</g>"); later(end, T(500)); }
      if (n === 3) { SFX.shr51(); run37(T(1200), function (u) { var s = 2.1 - 1.55 * es39(u); in28("tp", gAt(180 + 20 * u, 316, 1, '<g transform="scale(' + -s + " " + s + ')">' + snail34() + "</g>")); in28("cb", gAt(330, 318, 0.9 - 0.5 * es39(u), cab51g(1))); }, function () { SFX.boing(); end(); }); }
    });
    window.__q = function () { return { can: my === run && !d, P: P, open: open, n: n }; };
  }

  /* ---------- the end: one last slide on big Dino, then everybody helps Dino ---------- */
  var SL51 = [[14, -101], [-6, -96], [-19, -76], [-31, -44], [-46, -24], [-68, -28], [-84, -6]];
  function sld51(u) { var n = SL51.length - 1, k = Math.min(n - 1, Math.floor(u * n)), v = u * n - k, a = SL51[k], b = SL51[k + 1]; return [mix47(a[0], b[0], v), mix47(a[1], b[1], v)]; }
  function hld51(w, side, o) { var q = {}; q[side < 0 ? "R" : "L"] = [side < 0 ? 42 : -42, -40]; return per48(w, Object.assign(q, o || {})); }
  function end51(done) {
    run++; var my = run, open = false, st = 0, BX = 390, BY = 318, Z = 2.1; window.__q = null; gtitle.innerHTML = "<b>💚 We help Dino!</b><span>我们来帮小恐龙</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    function vil(h) { return str51(0) + (h || ""); }
    world('<g id="bg">' + vil() + '</g><g id="md">' + [["Dad", 34], ["Mom", 76]].map(function (q) { return gAt(q[1], 320, 0.8, per48(q[0], { arm: "up" })); }).join("") + [["Grandma", 520], ["wizard", 566]].map(function (q) { return gAt(q[1], 320, 0.84, per48(q[0], { arm: "up" })); }).join("") + '</g><g id="tp" class="tapc">' + gAt(BX, BY, Z, dsd51({})) + hitAt(360, 210, 300, 220) + '</g><g id="sl"></g><g id="se" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>First, a slide! Tap Dino's back!</b>", "先滑个滑梯！点一点小恐龙的背！"); say("g0");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || st) return; st = 1; hush(); slide(); });
    // one after the other slides down Dino's back and off the end of the tail
    function slide() {
      var L = ["king", "Kim", "farmer", "Ben"], G = [], i = 0, two = both47(last1); task("Wheee!", "哇——！"); later(function () { say("g1", two); }, T(400));
      (function one() { if (i >= L.length) return two(); var w = L[i]; SFX.fall47(); run37(T(1250), function (u) { var p = u < 0.86 ? sld51(u / 0.86) : [-84 - 26 * (u - 0.86) / 0.14, -6 + 6 * (u - 0.86) / 0.14]; in28("sl", G.join("") + gAt(BX + p[0] * Z, BY + p[1] * Z + (u < 0.86 ? 6 : 2), 0.72, '<g transform="rotate(' + (u < 0.1 ? 0 : u < 0.86 ? -24 : 0) + ')">' + per48(w, { arm: "up", face: "o" }) + "</g>")); }, function () { SFX.plop34(); G = L.slice(0, i + 1).map(function (q, k) { return gAt(BX - 110 * Z - 44 * (i - k) + 0, 322, 0.72, per48(q, { arm: "up" })); }); in28("sl", G.join("")); i++; later(one, T(150)); }); })();
    }
    // the last photo: Dino helped us
    function last1() {
      if (my !== run) return; st = 2; task("Now we help Dino! Tap the last photo!", "现在，我们来帮小恐龙！点一点最后一张照片！"); in28("sl", ""); in28("md", lin51(2, 600) + gAt(112, 322, 1.4, din51({ L: [-44, -50], R: [42, -50] })) + people51(0)); in28("tp", ""); rm("tp");
      in28("se", '<g id="tp2" class="tapc" pointer-events="auto"><g class="bobp34">' + gAt(300, 8, 1.24, pht51("lst", gAt(-20, 40, 1, act51("push")), {})) + "</g>" + hitAt(300, 80, 200, 150) + "</g>"); say("g2");
      $("tp2").addEventListener("click", function () { if (my !== run || locked() || st !== 2) return; st = 3; hush(); SFX.chime(); helped(); });
    }
    // two friends hold the mended bed, the others stand around it; d: Dino sits in it
    function people51(d) { return gAt(410, 322, 1.2, bsk51({ who: d ? gAt(0, -14, 0.62, din51({ L: [-44, -62], R: [42, -62] })) : "" })) + gAt(318, 324, 0.86, hld51("Kim", -1)) + gAt(502, 324, 0.86, hld51("farmer", 1)) + [["king", 246, 296], ["queen", 540, 288], ["captain", 562, 320]].map(function (q) { return gAt(q[1], q[2], 0.76, per48(q[0], d ? { arm: "up" } : {})); }).join(""); }
    function helped() {
      task("Yesterday, Dino " + E51("helped") + " us!", ""); in28("se", gAt(300, 34, 1, '<g class="pop28">' + snt51("Dino", "helped", "us", { fs: 36, time: "Yesterday" }) + "</g>")); in28("md", gAt(300, 76, 0.94, pht51("ls2", gAt(-20, 40, 1, act51("push")), {})) + '<g id="dd">' + gAt(112, 322, 1.4, din51({ L: [-44, -50], R: [42, -50] })) + "</g>" + people51(0)); var end = both47(small); say("g3", end); later(end, T(2300));
    }
    function small() {
      if (my !== run) return; st = 4; SFX.shr51(); run37(T(1600), function (u) { in28("dd", gAt(112, 322, mix47(1.4, 0.7, es39(u)) + 0.08 * Math.sin(u * 25) * (1 - u), din51({ L: [-44, -50], R: [42, -50], face: "o" }))); }, function () { SFX.cheer(); confetti(30); later(function () { SFX.boing(); run37(T(900), function (u) { in28("dd", gAt(mix47(112, 410, u), mix47(322, 305, u) - 150 * Math.sin(u * 3.14), 0.7, din51({ L: [-44, -62], R: [42, -62] }))); }, function () { SFX.plop34(); in28("dd", ""); in28("md", people51(1)); in28("se", ""); SFX.fanfare(); confetti(50); task("Dino is small again! And the little bed fits!", "小恐龙变回小小的了！小床也刚刚好！"); say("g4", function () { if (my !== run) return; open = true; nextBtn(function () { song51(function () { mid51(done); }); }, "Dance with Dino ▶ <small>和小恐龙一起跳舞</small>", true); }); }); }, T(500)); });
    }
    window.__p = function () { return { can: my === run && !open && (st === 0 || st === 2), open: open, X: [st ? 300 : 360], Y: [st ? 80 : 210], O: ["go"], w: "go", st: st, n: st }; };
  }

  /* ---------- the party: electro pop with neon lights. song_plain.mp3 (our own words and tune); BT51 seconds a beat, 4 beats of intro, 4 beats a line ---------- */
  var BT51 = 0.5, DN51 = ["king", "queen", "wizard", "farmer", "captain", "Mom"], DF51 = ["Mia", "Dad", "Grandma", "Ben"];
  function neo51(d, c, w) { return '<path d="' + d + '" fill="none"' + s19(c, w || 8) + '/><path d="' + d + '" fill="none"' + s19("#fff", (w || 8) * 0.3) + "/>"; }
  // the stage: dark blue, neon tubes, a floor of light tiles
  function nst51g() { var h = R30(0, 0, 600, 330, 0, "#150F3A"), i, j, C = ["#FF3FA4", "#2FE0FF", "#FFE14D", "#7CFF6B"]; for (i = 0; i < 3; i++) h += neo51("M" + (20 + i * 22) + " 240 V" + (70 - i * 20) + " Q" + (20 + i * 22) + " " + (20 - i * 6) + " " + (70 + i * 22) + " " + (20 - i * 6), C[i], 7) + neo51("M" + (580 - i * 22) + " 240 V" + (70 - i * 20) + " Q" + (580 - i * 22) + " " + (20 - i * 6) + " " + (530 - i * 22) + " " + (20 - i * 6), C[i], 7); for (j = 0; j < 3; j++) for (i = 0; i < 10; i++) h += '<rect class="til51" style="animation-delay:-' + ((i + j * 3) % 4) * 0.5 + 's" x="' + (i * 60 + 2) + '" y="' + (242 + j * 30) + '" width="56" height="27" rx="4" fill="' + C[(i + j) % 4] + '"/>'; return h; }
  function dnc51(h, x, y, s, i, c) { return gAt(x, y, s, '<g class="' + (c || "bha50") + (i % 2 ? " b" : "") + '">' + h + "</g>"); }
  function clp51(w) { return '<g class="cla50">' + per48(w, { L: [-7, -124], R: [7, -124] }).replace(/ class="cblink"/g, "") + '</g><g class="cla50 b">' + per48(w, { L: [-44, -98], R: [44, -98] }).replace(/ class="cblink"/g, "") + "</g>"; }
  function row51d(f) { return DN51.map(function (w, i) { return i === 2 || i === 3 ? "" : f(w, [70, 148, 0, 0, 452, 530][i], 262, 0.8, i); }).join("") + DF51.map(function (w, i) { return f(w, [86, 182, 418, 514][i], 320, 0.95, i + 1); }).join(""); }
  function din52(x, y, s, o, c) { return gAt(x, y, s, '<g class="' + (c || "bobp34") + '">' + din51(o || { L: [-44, -62], R: [42, -62] }) + "</g>"); }
  // yesterday: a gray film on a big screen, the people in front dance; now: everybody does it, in colour
  function scr51(h) { return R30(138, 62, 324, 180, 8, "#2B313C", "#2FE0FF", 8) + '<svg x="148" y="72" width="304" height="160" viewBox="-160 -128 320 168"><g class="old51"><rect x="-160" y="-128" width="320" height="168" fill="#CDE9F7"/><rect x="-160" y="4" width="320" height="40" fill="#9CCB86"/>' + h + "</g></svg>" + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return '<rect x="' + (146 + i * 35) + '" y="64" width="18" height="6" fill="#fff"/><rect x="' + (146 + i * 35) + '" y="234" width="18" height="6" fill="#fff"/>'; }).join(""); }
  function sid52() { return [["king", 60, 262, 0.8], ["queen", 540, 262, 0.8], ["Mia", 66, 322, 0.95], ["Ben", 534, 322, 0.95], ["farmer", 118, 318, 0.86], ["Grandma", 482, 318, 0.86]].map(function (q, i) { return dnc51(per48(q[0], { arm: "up" }), q[1], q[2], q[3], i); }).join("") + din52(300, 324, 0.86); }
  function pn51(q) {
    if (q === 0) return scr51(gAt(0, 10, 1.06, act51("paint"))) + sid52();
    if (q === 1) return scr51(gAt(0, 18, 1.24, act51("play"))) + sid52();
    if (q === 2) return scr51(gAt(-14, 10, 1.1, act51("push"))) + sid52();
    if (q === 3) return row51d(function (w, x, y, s, i) { return gAt(x, y, s, clp51(w)); }) + din52(300, 314, 0.95, null, "hop50");
    if (q === 4) return row51d(function (w, x, y, s, i) { return dnc51(per48(w, { arm: "up", face: "o" }), x, y, s, i, "stb51"); }) + gAt(300, 314, 0.95, din51({ leg: 1, L: [-44, -62], R: [42, -62] }));
    if (q === 5) return [["Mia", 70, 262], ["Ben", 530, 262], ["Kim", 120, 320], ["Mom", 480, 320]].map(function (p, i) { return gAt(p[1], p[2], 0.95, per48(p[0], { L: [-22, -46], R: [22, -46] }) + gAt(0, 4, 0.6, drum37()) + '<g class="dru51"><path d="M-22 -46 L-9 -36"' + s19("#5A3410", 6) + '/></g><g class="dru51 b"><path d="M22 -46 L9 -36"' + s19("#5A3410", 6) + "/></g>"); }).join("") + [["king", 200, 262, "guitar"], ["queen", 400, 262, "horn"]].map(function (p) { return dnc51(p[3] === "horn" ? per48("queen", { L: [18, -62], R: [40, -62] }) + gAt(40, -56, 0.72, ins45("horn")) : per48("king", { L: [-26, -44], R: [26, -56] }) + gAt(2, -30, 0.72, ins45("guitar")), p[1], p[2], 0.86, 0); }).join("") + gAt(300, 318, 0.95, act51("play"));
    if (q === 6) return neo51("M250 78 H196 V150 H250 M196 113 H242", "#FF3FA4", 15) + neo51("M350 78 V150 H368 Q404 146 404 114 Q404 82 368 78Z", "#FF3FA4", 15) + row51d(function (w, x, y, s, i) { return dnc51(per48(w, { arm: "up", face: "o" }), x, y, s, i, "hop50"); }) + din52(300, 314, 0.95, { L: [-44, -62], R: [42, -62], face: "o" }, "hop50");
    return scr51('<path d="M-160 -112 Q0 -98 160 -112"' + s19("#5B6472", 4) + ' fill="none"/>' + [["paint", -106], ["play", 0], ["push", 106]].map(function (p, i) { return gAt(p[1], -100, 0.68, pht51("sp" + i, gAt(0, 36, 1, act51(p[0])), {})); }).join("")) + sid52();
  }
  function all51() { return row51d(function (w, x, y, s, i) { return dnc51(per48(w, { arm: "up" }), x, y, s, i); }) + din52(300, 314, 0.95); }
  function sgn51(q) { var b = function (t) { var w = wd20(t, 42) + 50; return R30(-w / 2, -31, w, 62, 13, "#fff", "#5B6B86", 5) + tt9(t, 0, 14, 42, K19, 800); }; return gAt(300, 34, 1, '<g class="pop28">' + (q < 3 ? snt51("Dino", ["painted", "played", "helped"][q], q === 2 ? "us" : "", { fs: 36, time: "Yesterday" }) : q === 3 ? b("Hip, hip, hip, hooray!") : q === 4 || q === 5 ? snt51("we", ["stomp", "play"][q - 4], "", { fs: 38, time: "Now" }) : q === 6 ? b("E-D! E-D!") : gAt(0, 0, 1.4, tim51("yesterday"))) + "</g>"); }
  function song51(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; gtitle.innerHTML = "<b>🎹 The neon party</b><span>霓虹灯派对</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + nst51g() + '</g><g id="ln">' + all51() + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎹 <b>Clap and stomp!</b><small>跟着节拍拍手、跺脚！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "It is late ▶ <small>夜深了</small>", true);
    function words(b) { var q = b < -0.15 ? -1 : b > 32 ? 8 : Math.floor((b + 0.15) / 4); if (q === cur) return; cur = q; if (q < 0 || q > 7) { in28("ln", all51()); return in28("sgn", ""); } in28("ln", pn51(q)); in28("sgn", sgn51(q)); }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT51 - 4; if (!open) words(b); if (b > 32 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; note(""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", all51()); note("🎹 Tap the stage to dance again! 点一点舞台，再跳一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- midnight: now becomes yesterday; the party turns gray, shrinks to a photo and flies onto the washing line ---------- */
  function stl51(h) { return h.replace(/ class="(?!old51)[^"]*"/g, ""); }
  function pty51() { return stl51(nst51g() + all51()); }
  function big51(id, s, g) { return '<g transform="scale(' + s + ')">' + R30(-312, -177, 624, 354, 8, "#fff", "#33425E", 5) + '<svg x="-300" y="-165" width="600" height="330" viewBox="0 0 600 330"><g class="gry51' + (g ? " on" : "") + '" id="' + id + '">' + pty51() + "</g></svg></g>"; }
  // the new now: night, small Dino asleep in the mended bed
  function nig51() { var i, h = R30(0, 0, 600, 330, 0, "#1E2A5E"); for (i = 0; i < 24; i++) h += '<circle cx="' + ((i * 89) % 600) + '" cy="' + ((i * 47) % 190 + 12) + '" r="2.400" fill="#FFE98A"/>'; return h + '<circle cx="520" cy="96" r="30" fill="#FFF3C4"/><path d="M0 248 Q300 226 600 248 V330 H0Z" fill="#3E7A56"/>' + lin51(18, 600) + gAt(300, 312, 1.6, bsk51({ who: gAt(0, -10, 0.66, din51({ face: "sleep" })) })) + zz50(350, 190) + gAt(430, 314, 0.34, snail34()) + gAt(150, 312, 0.36, cab51g(1)); }
  function mid51(done) {
    run++; var my = run; window.__p = window.__e = null; window.__m = 1; gtitle.innerHTML = "<b>🕛 Midnight</b><span>半夜十二点</span>";
    world('<g id="bg"></g><g id="big">' + nst51g() + all51() + '</g><g id="ck"></g><g id="fx" pointer-events="none"></g>'); panel.innerHTML = '<div class="q"><div class="task"><b>Listen! It is midnight!</b><small>听！半夜十二点了！</small></div><div class="note" id="note"></div></div>';
    in28("ck", gAt(300, 62, 1.5, '<g class="pop28">' + clk44(12) + "</g>")); SFX.bel51(); later(function () { SFX.bel51(); }, T(2100)); var end = both47(gray); say("n1", end); later(end, T(3400));
    function gray() { in28("ck", ""); in28("bg", nig51()); in28("big", '<g id="ph">' + big51("gy", 1) + "</g>"); pos40("ph", 300, 165, 1); later(function () { var e = $("gy"); if (e) e.setAttribute("class", "gry51 on"); SFX.yawn34(); }, 60); later(fly, T(3000)); }
    function fly() { panel.querySelector(".task").innerHTML = "<b>Now it is over. Yesterday, we " + E51("played") + "!</b><small>派对结束了。</small>"; say("n2", function () { panel.querySelector(".task").innerHTML = "<b>And now, Dino sleeps. Good night!</b><small>晚安！</small>"; say("n3", function () { if (my === run) nextBtn(done, "Finish ▶ <small>完成</small>", true); }); }); SFX.whoosh(); run37(T(1700), function (u) { var e = es39(u); pos40("ph", mix47(300, 130, e), mix47(165, 78, e), mix47(1, 0.32, e), 0); }, function () { SFX.click(); in28("fx", gAt(130, 26, 1, R30(-6, -9, 12, 26, 3, "#FFC93C", "#8A5A08", 3))); }); }
  }
  function mine17() { return null; }
  function photo17(id) { return photo25(id, stl51(nig51()) + gAt(130, 78, 0.32, big51("fgy", 1, 1)) + gAt(130, 26, 1, R30(-6, -9, 12, 26, 3, "#FFC93C", "#8A5A08", 3)), "", 520); }
  /* ---------- the very last thing on the finish card: the crystal ball of the wizard says only half of it ---------- */
  function cry51(on) { return '<path d="M-44 0 H44 L34 -24 H-34Z" fill="#8A5A08"' + s19("#3A2010", 5) + '/><circle cy="-70" r="52" fill="' + (on ? "#8C5BD9" : "#33285E") + '"' + s19("#24103F", 6) + "/>" + (on ? '<g class="bobp34">' + sha45(gAt(0, -36, 0.7, din51({ L: [-44, -62], R: [42, -62] })), "#4A2A8C") + "</g>" + spk51([[-28, -92, 8], [30, -98, 6], [34, -48, 7]]) + tt9("?", 0, -52, 46, "#FFE98A", 800) : "") + '<path d="M-34 -88 Q-26 -106 -10 -110" fill="none"' + s19(on ? "#fff" : "#5B4A8E", 6) + "/>"; }
  function tzr49() { return '<div id="tz49" style="visibility:hidden"><svg id="tzs" viewBox="0 0 420 150" style="width:100%;max-width:420px;display:block;margin:6px auto 0"></svg></div>'; }
  function tz49() {
    later(function () { var e = $("tz49"), dk = R30(4, 4, 412, 142, 14, "#150F2E", "#24103F", 4); if (!e) return; in28("tzs", dk + gAt(100, 140, 1, cry51())); e.style.visibility = "visible";
      say("tz1", function () { SFX.zap20(); in28("tzs", dk + gAt(100, 140, 1, '<g class="pop28">' + cry51(1) + "</g>") + '<path d="M180 74 L154 66 L184 92Z" fill="#fff"' + s19("#1E2A4A", 4) + "/>" + gAt(292, 76, 1, R30(-112, -40, 224, 80, 14, "#fff", "#1E2A4A", 4) + tt9("Tomorrow,", 0, -6, 28, "#7A4FD8", 800) + tt9("Dino will ...", 0, 26, 28, K19, 800))); say("tz2"); }); }, T(1400));
  }
  // the picture of the start page
  function her51() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + gAt(0, 0, 1.14, gar51(1)) + gAt(300, 372, 2.9, din51({ face: "o", R: [70, -41] })) + gAt(70, 362, 1.1, per48("king", { face: "o", arm: "up" })) + gAt(152, 366, 1.1, per48("Kim", { arm: "up" })) + gAt(530, 362, 1.1, per48("farmer", { face: "o", arm: "up" })) + gAt(430, 180, 0.6, lns51("hln", 84, '<rect x="-90" y="40" width="180" height="60" fill="#8FCB7A"/>' + gAt(0, 46, 0.54, act51("paint")))) + gAt(112, 60, 1.1, '<g transform="rotate(-6)">' + vrb51("plays") + "</g>") + gAt(488, 50, 1.1, '<g transform="rotate(5)">' + vrb51("played") + "</g>") + "</g></svg>"; }
  window.__party = function () { my17 = {}; end51(function () { __lefTest.startGame(4, 0); }); };
