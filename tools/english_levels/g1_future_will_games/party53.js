  /* ---------- between the games: the school day goes on; one tap ---------- */
  function clue31(n, cb) {
    bkp54(543, 45, 1); run++; var my = run, d = 0, open = false, T5 = [["The school bus is here! Tap the door!", "校车来了！点一点车门！", "Hop on, Dino!", "上车吧，小恐龙！"], ["Here is the school! Ring the bell!", "学校到了！敲一敲铃！", "Ben and Mia open the door! Hello, Dino!", "Ben 和 Mia 来开门啦！你好，小恐龙！"], ["A big box for the class! Open it!", "班里收到一个大箱子！打开看看！", "A camera! Smile, everybody!", "是一台照相机！大家笑一笑！"], ["Dino's book is full of photos! Open it!", "小恐龙的书里装满了照片！打开看看！", "But look! The last page is empty! Why?", "可是看！最后一页是空的！为什么呢？"]][n], P = [[396, 196], [470, 120], [300, 210], [300, 176]][n]; window.__d = null;
    gtitle.innerHTML = "<b>📖 My first day</b><span>我上学的第一天</span>";
    var tap = function (h, w, H, still) { return '<g id="tp" class="tapc"><g class="' + (still ? "" : "bobp34") + '">' + h + "</g>" + hitAt(P[0], P[1], w, H) + "</g>"; }, FX5 = '<g id="fx" pointer-events="none"></g>', bk = gAt(BX54, BY54, 1, bok54(n * 4 + 4));
    if (n === 0) world(str54() + clo54(92, 46, 1) + clo54(300, 38, 1.1) + rai54() + tap(gAt(300, 312, 1.32, bus54(0, {}).replace(/<svg x="-16"[^]*?<\/svg>/, "")), 110, 200, 1) + '<g id="dd">' + gAt(80, 316, 1.3, dsc53({ bag: 1, scarf: 1, umb: 1 })) + "</g>" + bk + FX5);
    if (n === 1) world(sky54({ sch: [250, 266, 1.24], gray: 1 }) + rai54() + '<g id="dr"></g><path d="M424 48 H470 V70" fill="none"' + s19("#5A3410", 9) + "/>" + tap(gAt(470, 70, 1.4, '<path d="M0 0 V8 M-26 46 Q-22 36 -20 22 Q-18 4 0 4 Q18 4 20 22 Q22 36 26 46Z" fill="#FFC93C"' + s19("#8A5A08", 4) + '/><circle cy="52" r="6" fill="#C98A1C"' + s19("#8A5A08", 3) + "/>"), 130, 130) + '<g id="dd">' + gAt(400, 318, 1, dsc53({ bag: 1, scarf: 1, umb: 1 })) + "</g>" + gAt(512, 318, 0.9, gAt(36, -44, 1, umb47("#FFC93C")) + per48("boy", { R: [36, -62] })) + gAt(566, 318, 0.9, per48("girl")) + bk + FX5);
    if (n === 2) world(cls54() + tap(gAt(300, 306, 1.5, box47()), 220, 190) + [["Ben", 84], ["Mia", 150], ["girl", 450]].map(function (q) { return gAt(q[1], 316, 1.05, per48(q[0])); }).join("") + gAt(536, 318, 0.86, din54(R3.map(function (q) { return q.id; }), {}, 1)) + bk + FX5);
    if (n === 3) world(cls54() + tap(gAt(300, 176, 2.9, bok54(16)), 300, 230) + FX5);
    pn31("<b>" + T5[0] + "</b>", T5[1]); say("c" + (n + 1));
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || d) return; d = 1; hush(); SFX.pop39();
      var end = function () { confetti(14); panel.querySelector(".task").innerHTML = "<b>" + T5[2] + "</b><small>" + T5[3] + "</small>"; say("c" + (n + 1) + "b", function () { open = true; if (n < 3) nx32(cb); else nextBtn(cb, "To the end ▶ <small>看结局</small>", true); }); };
      if (n === 0) { SFX.dor54(); in28("tp", gAt(300, 312, 1.32, bus54(0, { open: 1 }).replace(/<svg x="-16"[^]*?<\/svg>/, ""))); run37(T(1300), function (u) { in28("dd", gAt(mix47(80, 396, u), 316 - 24 * Math.max(0, u - 0.8) * 5 - 6 * Math.abs(Math.sin(u * 19)), mix47(1.3, 0.86, u), dsc53({ bag: 1, scarf: 1, umb: u < 0.7 ? 1 : 0 }))); }, function () { in28("dd", ""); in28("tp", gAt(300, 312, 1.32, bus54(0, { lights: 1 }))); SFX.hrn53(get53("h")); end(); }); }
      if (n === 1) { SFX.bel51(); later(function () { SFX.dor54(); in28("dr", gAt(250, 266, 1.24, R30(-34, -88, 68, 88, 2, "#5A2A0A", "#3A2010", 5) + '<path d="M-34 -88 L-58 -80 V6 L-34 0Z M34 -88 L58 -80 V6 L34 0Z" fill="#8A4B2E"' + s19("#3A2010", 5) + "/>") + '<g class="pop28">' + gAt(176, 318, 1.08, per48("Ben", { arm: "up" })) + gAt(320, 318, 1.08, per48("Mia", { arm: "up" })) + "</g>"); end(); }, T(1300)); }
      if (n === 2) { SFX.chime(); in28("tp", gAt(300, 306, 1.5, box47({ open: 1 })) + '<g id="sk"></g>'); run37(T(700), function (u) { in28("sk", gAt(300, 160 - 64 * u, 0.6 + 0.5 * u, cmr54(0))); }, end); }
      if (n === 3) { SFX.pag38(); var L = [stl54(out54(0, 1)), wld54(R2[2], 1), stl54(flm54("star", 1)), stl54(flm54("goal", 0))]; in28("tp", '<g class="pop28">' + gAt(300, 176, 1, spr54(L)) + "</g>"); later(function () { SFX.pag38(); in28("tp", gAt(300, 176, 1, spr54(L.slice(0, 2)) + R30(2, -118, 258, 236, 5, NGT53, "#8A5A08", 4) + '<path d="M0 -118 V118"' + s19("#8A5A08", 5) + "/>" + tt9("?", 131, 40, 120, CHK53, 800))); end(); }, T(2600)); }
    });
    window.__q = function () { return { can: my === run && !d, P: P, open: open, n: n }; };
  }

  /* ---------- the end: the sun, the friends at the gate, the snail, and the last page of the book ---------- */
  // a day of the calendar as a number; the date of the finish: "2026-01-31"
  function day54(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""), t = m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; return m && new Date(t).toISOString().slice(0, 10) === s ? t / 864e5 : NaN; }
  function now54() { var d = new Date(), z = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); }
  function dne54() { try { localStorage.setItem("g1l11done", now54()); } catch (e) {} }
  // 0 = nothing to show, 1 = the finish was yesterday, 2 = it was earlier
  function old54() { try { var n = day54(now54()) - day54(localStorage.getItem("g1l11done")); return n === 1 ? 1 : n > 1 ? 2 : 0; } catch (e) { return 0; } }
  function gsc54(f, o) { return sky54({}) + gAt(300, 304, 1.6, frd53(f, o)); } // the friends at the gate, full stage
  function jmp54(y) { return gAt(498, y, 1, '<g transform="rotate(-14)">' + snl54({ o: 1, flip: 1 }) + "</g>"); }
  function umg54() { return gAt(498, 326, 0.72, umo53()); }
  function you54(k) { // two children do it, 300 wide, the floor at 0
    if (k === "paint") return gAt(0, 0, 1, esl54(1)) + gAt(-92, 4, 1.05, per48("boy", { R: [38, -76] })) + gAt(92, 4, 1.05, per48("girl", { L: [-38, -76] })) + gAt(-44, -84, 0.9, brt51(brs51(), 60)) + gAt(44, -84, 0.9, brt51(brs51(), -60));
    if (k === "jump") return [["boy", -62, -34], ["girl", 62, -34]].map(function (q) { return gAt(q[1], q[2], 1.14, per48(q[0], { arm: "up", face: "o" })) + '<path d="M' + (q[1] - 22) + " -16 V-4 M" + (q[1] + 22) + " -16 V-4 M" + (q[1] - 34) + " 4 H" + (q[1] + 34) + '"' + s19("#111111", 5) + "/>"; }).join("");
    return gAt(-104, 0, 1.14, per48("boy", { R: [34, -84], L: [-26, -80] })) + gAt(104, 0, 1.14, per48("girl", { L: [-34, -84], R: [26, -80] })) + gAt(0, -92, 0.72, bal47()) + '<path d="M-52 -122 Q-36 -138 -20 -142 M52 -122 Q36 -138 20 -142" fill="none"' + s19("#111111", 4) + "/>";
  }
  var YO54 = [["paint", "will paint", ""], ["jump", "will jump", ""], ["ball", "will play", "ball"]], XP54 = [168, 322, 476];
  function gli54(L) { return L.map(function (q, i) { return gAt(q[0], q[1], 1, '<g class="gli54" style="animation-delay:-' + i * 0.23 + 's">' + star31(0, 0, q[2] || 10, "#FFE98A", "#C98A1C") + "</g>"); }).join(""); }
  function end54(done) {
    run++; var my = run, open = false, st = 0, f = get53("f"); window.__q = null; gtitle.innerHTML = "<b>☀️ School is over!</b><span>放学啦</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    var DD = function (o) { return gAt(250, 312, 1.5, (o.hat ? "" : pek54("hat")) + dsc53(Object.assign({ bag: 1 }, o))); };
    world('<g id="bg">' + sky54({ sch: [150, 262, 0.98] }) + pud54(470, 304, 60) + gAt(420, 296, 0.62, umo53()) + '</g><g id="cl">' + clo54(360, 54, 1.15) + '</g><g id="sn"></g><g id="md">' + gAt(520, 318, 1.1, per48("Ben", { arm: "" })) + '</g><g id="mi">' + gAt(452, 320, 1.1, per48("Mia")) + '</g><g id="tp" class="tapc">' + DD({}) + hitAt(238, 222, 190, 190) + '</g><g id="se" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Look, no rain! Tap the bag!</b>", "放学啦，雨停了！点一点书包，看看早上装了什么！"); SFX.bel51(); say("g0");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || st) return; st = 1; hush(); sun(); });
    // the sun hat was for later: later is now
    function sun() {
      SFX.pop39(); in28("tp", gAt(250, 312, 1.5, dsc53({ bag: 1 }))); in28("fx", '<g id="hh">' + hat53() + "</g>"); var x0 = 250 - 46 * 1.5, y0 = 312 - 58 * 1.5;
      run37(T(900), function (u) { pos40("hh", mix47(x0, 250, u), mix47(y0, 312 - 94 * 1.5, u) - 70 * Math.sin(u * 3.14), mix47(1, 1.42, u), 360 * u); pos40("cl", -520 * es39(u), 0); if (u > 0.3) in28("sn", gAt(500, mix47(-60, 74, es39((u - 0.3) / 0.7)), 1, sun53(36))); }, function () {
        in28("fx", ""); in28("tp", DD({ hat: 1, L: [-44, -58], R: [42, -58] })); SFX.chime(); confetti(16); task("Now, the sun <b>shines</b>! Dino needs the hat now!", "早上放进书包的帽子，现在用上了！"); in28("se", gAt(300, 34, 1, '<g class="pop28">' + sen54("the sun", "shines", "", 34, 400, { time: "Now" }) + "</g>"));
        var e2 = both47(gate); say("g1", e2); in28("mi", '<g id="mm">' + side21("Mia", { run: 1 }) + "</g>"); run37(T(2000), function (u) { pos40("mm", mix47(452, 680, u), 320, 1.1); }, e2); });
    }
    // the third picture of the crystal ball: chalk, then the colour comes
    function gate() {
      if (my !== run) return; ["cl", "sn", "md", "mi", "se", "tp"].forEach(function (k) { in28(k, ""); }); rm("tp"); task("And who waits at the gate?", "谁在大门口等着呢？"); var C = gsc54(f), Q = stl54(C);
      in28("bg", '<g id="wc">' + ch54(Q) + "</g>"); SFX.chime(); say("g2", function () {
        SFX.zap20(); task("Everybody! Just like in the crystal ball!", "大家都在！和水晶球里的画面一模一样！"); var e2 = both47(hello); say("g3", e2);
        in28("wc", ch54(Q) + '<clipPath id="gwc"><rect id="gwr" x="0" y="0" width="0" height="330"/></clipPath><g clip-path="url(#gwc)">' + Q + "</g>"); run37(T(2600), function (u) { var e = $("gwr"); if (e) e.setAttribute("width", 600 * u); }, function () { in28("bg", C); e2(); }); });
    }
    function hello() {
      if (my !== run) return; SFX.cheer(); confetti(30); in28("bg", gsc54(f) + umg54()); in28("sn", gAt(498, 100, 1, snl54({ flip: 1 }))); in28("fx", '<g id="dd"></g>'); say("g3b");
      run37(T(1500), function (u) { in28("dd", gAt(mix47(-60, 74, u), 318 - 8 * Math.abs(Math.sin(u * 16)), 1.12, dsc53({ bag: 1, hat: 1, L: [-44, -58], R: [42, -58] }))); }, function () { in28("dd", gAt(74, 318, 1.12, '<g class="hop54">' + dsc53({ bag: 1, hat: 1, L: [-44, -58], R: [42, -58] }) + "</g>")); later(snail, T(900)); });
    }
    // the snail on the gate post loses its hold and lands on the umbrella, that lies upside down in the grass
    function snail() {
      if (my !== run) return; task("Oh! The snail!", "哎呀！小蜗牛！"); say("g4"); in28("sn", '<g id="sl">' + snl54({ o: 1, flip: 1 }) + "</g>"); run37(T(900), function (u) { pos40("sl", 498 + 3 * Math.sin(u * 40), 100, 1, -8 * u); }, function () { SFX.fall47(); run37(T(800), function (u) { pos40("sl", 498, mix47(100, 268, u * u), 1, -8 - 14 * u); }, function () {
        SFX.bng53(); task("The snail <b>jumps</b>!", ""); in28("se", gAt(300, 34, 1, '<g class="pop28">' + snt53("The snail", "jumps", "", { fs: 36 }) + "</g>")); var e2 = both47(page), e1 = both47(function () { e2(); }); say("g5", e1); later(e1, T(300)); confetti(40); SFX.cheer();
        var H = [176, 110, 50], i = 0; (function up() { if (i > 2) { SFX.plop34(); in28("sl", snl54({ flip: 1 })); pos40("sl", 498, 268, 1, 0); return later(e2, T(900)); } var h = H[i], k = i++; run37(T(1150 - k * 260), function (u) { pos40("sl", 498, 268 - 4 * h * u * (1 - u), 1, k ? 0 : -360 * u); }, function () { SFX.bng53(); up(); }); })(); }); });
    }
    // the last page: only chalk, tomorrow is not here yet, the child chooses
    function pg(h) { return R30(0, 0, 600, 330, 0, "#C98E5A") + R30(8, 8, 584, 318, 10, "#8C5BD9", "#3E1F78", 6) + R30(24, 18, 560, 298, 6, NGT53, CHK53, 5) + h; }
    function page() {
      if (my !== run) return; st = 2; gtitle.innerHTML = "<b>📖 My first day</b><span>最后一页</span>"; SFX.pag38(); ["sn", "fx"].forEach(function (k) { in28(k, ""); }); in28("se", ""); task("Tomorrow, you will ... Tap one!", "明天还没到，你可以自己选！点一个！");
      in28("bg", pg(gAt(300, 56, 1, tim53("tomorrow")) + gAt(76, 300, 0.62, bll53("lb", "")))); in28("cl", ""); $("cl").removeAttribute("transform");
      in28("md", YO54.map(function (q, i) { return btn40("yo" + i, XP54[i], 194, R30(-70, -94, 140, 188, 12, NGT53, CHK53, 5) + gAt(0, 28, 0.44, chk53(you54(q[0]))) + gAt(0, 62, 1, R30(-60, -22, 120, 44, 9, "#fff", "#5B6B86", 4) + tt9(["paint", "jump", "play ball"][i], 0, 9, 24, K19, 800)), 148, 196); }).join("")); YO54.forEach(function (q, i) { ends37("yo", i, pick); }); say("g6");
    }
    function pick(i) {
      if (my !== run || locked() || st !== 2) return; st = 3; hush(); SFX.chime(); var q = YO54[i], B = function (hic) { return gAt(82, 304, 0.86, bll53("lb", gAt(0, 44, 0.36, you54(q[0])), {})); };
      in28("md", '<g class="pop28" style="transform-origin:330px 200px">' + gAt(352, 290, [1.42, 1.14, 1.42][i], stl54(chk53(you54(q[0])))) + "</g>"); in28("bg", pg("") + B()); in28("fx", gli54([[160, 110], [226, 90, 8], [500, 104, 11], [552, 170, 8], [540, 270, 10], [190, 200, 8], [350, 92, 9], [470, 236, 7], [168, 280, 9]]));
      in28("se", gAt(306, 50, 1, '<g class="pop28">' + sen54("you", q[1], q[2], 34, 540, { time: "Tomorrow" }) + "</g>")); task("Tomorrow, you " + E53(q[1]) + (q[2] ? " " + q[2] : "") + "!", ""); dne54();
      var e2 = both47(ball); say("g7" + "abc"[i], e2); later(e2, T(2600));
    }
    function ball() {
      if (my !== run) return; st = 4; SFX.zap20(); task("Tomorrow, the ball " + E53("will open") + "!", "今天做完了，明天再回来看看！"); in28("se", gAt(306, 50, 1, '<g class="pop28">' + sen54("the ball", "will open", "", 34, 540, { time: "Tomorrow" }) + "</g>")); say("g8", function () { if (my !== run) return; open = true; nextBtn(function () { song54(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); });
    }
    window.__p = function () { return { can: my === run && !open && (st === 0 || st === 2), open: open, X: st ? XP54 : [230], Y: st ? [194, 194, 194] : [226], O: ["go"], w: "go", st: st, n: st }; };
  }

  /* ---------- the party at the school gate: Afrobeat. song_plain.mp3 (our own words and tune); BT54 seconds a beat, 4 beats of intro, 4 beats a line ---------- */
  var BT54 = 0.52;
  function dnc54(h, x, y, s, i, c) { return gAt(x, y, s, '<g class="' + (c || "afr54") + (i % 2 ? " b" : "") + '">' + h + "</g>"); }
  function prt54() { return R30(0, 0, 600, 330, 0, "#8FD0F0") + '<path d="M0 214 Q160 188 330 208 Q480 186 600 210 V330 H0Z" fill="#A3D68C"/><path d="M0 262 H600 V330 H0Z" fill="#8FCB7A"/>' + gAt(300, 262, 1.02, gte53()); }
  var BK54 = [["Grandma", 200], ["wizard", 268], ["captain", 336], ["Dad", 404]], FR54 = [["Mia", 92, 0.98], ["Ben", 178, 0.98], ["Kim", 422, 0.98], ["girl", 508, 0.92]];
  function drm54(w, x, y, s) { return gAt(x, y, s, per48(w, { L: [-24, -48], R: [24, -48] }) + gAt(0, 6, 0.64, drum37()) + '<g class="dru51"><path d="M-24 -48 L-10 -36"' + s19("#5A3410", 7) + '/></g><g class="dru51 b"><path d="M24 -48 L10 -36"' + s19("#5A3410", 7) + "/></g>"); }
  function gui54(w, x, y, s) { return dnc54(per48(w, { L: [-26, -44], R: [26, -56] }) + gAt(2, -30, 0.72, ins45("guitar")) + '<circle cx="-19" cy="-42" r="7" fill="#F6C9A0"' + s19("#1E2A4A", 3) + "/>", x, y, s, 0); }
  function bnd54() { return drm54("farmer", 40, 258, 0.8) + gui54("king", 106, 256, 0.8) + drm54("Mom", 560, 258, 0.8) + gui54("boy", 490, 256, 0.8); }
  function crw54(c, o, no) { return BK54.map(function (q, i) { return no ? "" : dnc54(per48(q[0], o || { arm: "up" }), q[1], 258, 0.82, i, c); }).join("") + FR54.map(function (q, i) { return dnc54(per48(q[0], o || { arm: "up" }), q[1], 322, q[2], i + 1, c); }).join("") + dnc54(dsc53({ hat: 1, L: [-44, -62], R: [42, -62], face: (o || {}).face }), 300, 320, 0.96, 0, c); }
  function pn54(q) {
    if (q === 0) return bnd54() + gAt(300, 300, 1.26, wal53(1)) + [["Mia", -1, 142], ["Ben", 1, 458]].map(function (p) { var s = p[1]; return gAt(p[2], 322, 1, per48(p[0], s < 0 ? { R: [44, -70] } : { L: [-44, -70] })) + gAt(p[2] - 48 * s, 322 - 76, 1, '<g class="brs51">' + brt51(brs51(s < 0 ? "#E5533D" : "#8C5BD9"), -62 * s) + "</g>"); }).join("") + gAt(300, 326, 0.8, din51({ L: [-44, -58], R: [42, -58] })) + gAt(300 + 42 * 0.8, 326 - 62 * 0.8, 0.9, '<g class="brs51">' + brs51("#5CC48A") + "</g>") + [["Kim", 62], ["girl", 540]].map(function (p, i) { return dnc54(per48(p[0], { arm: "up" }), p[1], 324, 0.96, i); }).join("");
    if (q === 1) return bnd54() + crw54() + [[150, 90], [236, 110], [364, 104], [452, 88]].map(function (p, i) { return nte50(p[0], p[1], MC[i % 5], i * 0.2); }).join("");
    if (q === 2) return bnd54() + BK54.map(function (p, i) { return dnc54(per48(p[0], { L: [-26, -80], R: [26, -80], face: "o" }), p[1], 258, 0.82, i, "sng50"); }).join("") + FR54.map(function (p, i) { return dnc54(per48(p[0], { arm: "up", face: "o" }), p[1], 322, p[2], i, "hop54"); }).join("") + dnc54(dsc53({ hat: 1, L: [-44, -62], R: [42, -62], face: "o" }), 300, 320, 0.96, 0, "hop54") + [[236, 124], [302, 112], [370, 124]].map(function (p, i) { return nte50(p[0], p[1], "#111111", i * 0.3); }).join("");
    if (q === 3) return gAt(300, 160, 1, '<g class="ris54">' + sun53(66) + "</g>") + bnd54() + crw54("", null, 1);
    if (q === 4) return bnd54() + crw54("hop54", { arm: "up", face: "o" });
    if (q === 5) return bnd54() + BK54.map(function (p, i) { return dnc54(per48(p[0], { arm: "up" }), p[1], 258, 0.82, i); }).join("") + [["Mia", 84], ["Ben", 196], ["Kim", 404], ["girl", 516]].map(function (p) { return drm54(p[0], p[1], 322, 0.96); }).join("") + gAt(300, 322, 0.92, act51("play"));
    return bnd54() + crw54(q === 7 ? "hop54" : "", q === 7 ? { arm: "up", face: "o" } : null);
  }
  // the whole stage in the style of the line: gray film, colour, chalk
  function sty54(q) { var h = prt54() + pn54(q); return q === 0 ? '<g class="old51">' + h + "</g>" : q > 1 && q < 7 ? ch54(h) : h; }
  function sgn54(q) { var b = function (t) { var f = t.length > 15 ? 35 : 40, w = wd20(t, f) + 46; return R30(-w / 2, -30, w, 60, 13, "#fff", "#5B6B86", 5) + tt9(t, 0, 13, f, K19, 800); }; return gAt(300, 36, 1, '<g class="pop28">' + (q === 0 ? sen54("we", "painted", "", 38, 580, { time: "Yesterday" }) : q === 1 ? sen54("we", "dance", "and play", 38, 580, { time: "Now" }) : q === 2 ? sen54("we", "will jump", "and sing", 38, 580, { time: "Tomorrow" }) : q === 3 ? b("Tomorrow is a brand-new day!") : q === 4 ? sen54("We", "will jump", "", 40, 580) : q === 5 ? sen54("We", "will play", "", 40, 580) : q === 6 ? gAt(0, 0, 1.3, tim53("tomorrow")) : b("Hip hooray!")) + "</g>"); }
  function song54(done) {
    run++; var my = run, open = false, cur = -9, S1 = 0, fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🥁 The party at the gate</b><span>校门口的派对</span>";
    world('<g class="tapc" id="swt"><g id="ln">' + prt54() + pn54(6) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🥁 <b>Clap, dance and sing!</b><small>跟着鼓点拍手跳舞！点一点舞台，会撒彩纸！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true);
    function words(b) { var q = b < -0.15 ? -1 : b > 32 ? 8 : Math.floor((b + 0.15) / 4); if (q === cur) return; cur = q; if (q < 0 || q > 7) { in28("ln", prt54() + pn54(6)); return in28("sgn", ""); } in28("ln", sty54(q)); in28("sgn", sgn54(q)); if (q === 7) confetti(30); }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT54 - 4; if (!open) words(b); if (b > 32 && !S1) { S1 = 1; confetti(60); } window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; S1 = 0; note(""); say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); in28("sgn", ""); in28("ln", prt54() + pn54(6)); note("🥁 Tap the stage to dance again! 点一点舞台，再跳一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: the photo of the day, then a wet sign (the teaser for the next level) ---------- */
  function mine17() { return null; }
  function snp54() { return stl54(gsc54(get53("f")) + umg54() + jmp54(136) + '<path d="M470 190 V212 M498 178 V206 M526 190 V212"' + s19("#fff", 6) + "/>" + gAt(74, 318, 1.12, dsc53({ bag: 1, hat: 1, L: [-44, -58], R: [42, -58] }))); }
  function photo17(id) { return photo25(id, snp54(), "", 520); }
  function wet54() { // the sign: the rain has washed the end of the sentence and the picture away
    var bl = function (x, y, w, h) { return '<path d="M' + x + " " + y + " q" + w * 0.25 + " " + -h + " " + w * 0.5 + " 0 q" + w * 0.3 + " " + -h * 0.7 + " " + w * 0.5 + " " + h * 0.4 + " q" + -w * 0.1 + " " + h + " " + -w * 0.5 + " " + h * 0.8 + " q" + -w * 0.5 + " " + h * 0.3 + " " + -w * 0.5 + " " + -h * 1.2 + 'Z" fill="#9DB6DA"/><path d="M' + (x + w * 0.24) + " " + y + " v" + h * 1.9 + " M" + (x + w * 0.62) + " " + y + " v" + h * 1.5 + '"' + s19("#9DB6DA", 5) + "/>"; };
    return '<path d="M-60 -66 L0 -84 L60 -66" fill="none"' + s19("#5A3410", 4) + "/>" + R30(-150, -66, 300, 126, 5, "#FFFBEA", "#5B6B86", 5) + tt9("Lost!", -84, -30, 34, "#C7302B", 800) + tt9("My pet is big and", -36, 6, 26, K19, 800) + bl(-134, 26, 96, 14) + bl(76, -26, 66, 30) + drp51([[-20, 40], [40, 32], [118, 34], [-140, 66], [130, 70]]);
  }
  function tzr49() { return '<div id="tz49" style="visibility:hidden"><svg id="tzs" viewBox="0 0 420 176" style="width:100%;max-width:440px;display:block;margin:6px auto 0"></svg></div>'; }
  function tz49() { dne54();
    later(function () { var e = $("tz49"), bg = function (h) { return R30(4, 4, 412, 168, 12, "#8FD0F0", "#33425E", 4) + '<path d="M6 142 H414 V170 H6Z" fill="#8FCB7A"/>' + [30, 390].map(function (x) { return R30(x - 12, 26, 24, 128, 3, "#C9CCD2", "#33425E", 4) + '<circle cx="' + x + '" cy="18" r="11" fill="#FFC93C"' + s19("#8A5A08", 4) + "/>"; }).join("") + (h || ""); }; if (!e) return; in28("tzs", bg('<path d="M42 36 H378"' + s19("#33425E", 9) + "/>")); e.style.visibility = "visible";
      say("tz1", function () { SFX.zap20(); in28("tzs", bg('<path d="M42 24 H378"' + s19("#33425E", 9) + "/>" + '<g class="pop28" style="transform-origin:210px 100px">' + gAt(210, 104, 0.98, wet54()) + "</g>")); say("tz2"); }); }, T(1400));
  }
  // the picture of the start page: half of the day is here in colour, the other half is still chalk; the day after the finish: a photo from the ball
  function her54() {
    var n = old54(), L = gAt(0, 0, 1.14, sky54({})) + gAt(116, 300, 0.98, bus53({ who: ["boy", "Ben"], lights: 0 }).replace(/<svg x="-16"[^]*?<\/svg>/, "")) + gAt(190, 366, 1.9, dsc53({ bag: 1, L: [-44, -58], R: [42, -58] })), R = '<rect x="300" width="300" height="375" fill="' + NGT53 + '"/>' + gAt(452, 356, 1.04, ch54(frd53(get53("f"))));
    var ph = n ? gAt(482, 82, 1, '<g transform="rotate(4)">' + R30(-112, -76, 224, 158, 5, "#fff", "#33425E", 5) + '<svg x="-104" y="-68" width="208" height="110" viewBox="330 8 270 143" preserveAspectRatio="xMidYMid slice"><g class="old51">' + '<g transform="translate(0 -154)">' + sky54({}) + gAt(498, 326, 0.72, umo53()) + "</g>" + jmp54(58) + "</g></svg>" + tt9(n === 1 ? "Yesterday," : "Look, the", 0, 58, 20, K19, 800) + tt9(n === 1 ? "the snail jumped!" : "snail jumped!", 0, 76, 20, K19, 800) + "</g>") : "";
    return '<svg viewBox="0 0 600 375"' + (n ? ' data-day="' + n + '"' : "") + '><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)">' + L + R + '<path d="M300 0 V375"' + s19(CHK53, 7) + "/>" + gAt(136, 56, 1.1, '<g transform="rotate(-5)">' + vrb53("plays") + "</g>") + (n ? ph : gAt(450, 62, 1.1, '<g transform="rotate(4)">' + vrb53("will play") + "</g>")) + "</g></svg>";
  }
  window.__party = function () { my17 = {}; end54(function () { __lefTest.startGame(4, 0); }); };
