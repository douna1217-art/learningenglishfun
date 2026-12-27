  /* ================= game 2: Back or On? Half a sentence, two gates with pictures: a reason, or what happens then. The child drives the tractor through one of them ================= */
  var GX62 = [104, 496], RY62 = 318, LO62 = [["balloons", -112], ["lemonade", -26], ["cake", -26], ["drum", -26]];
  function rod62g() { return '<path d="M0 296 H600 V330 H0Z" fill="#D9B27A"/><path d="M0 296 H600"' + s19("#8A6A3A", 5) + '/><path d="M20 316 h50 M130 316 h50 M240 316 h50 M350 316 h50 M460 316 h50 M560 316 h30"' + s19("#F3DCB0", 5) + "/>"; }
  function brd62(i, P) { var x = GX62[i]; return '<path d="M' + (x - 78) + " 170 V300 M" + (x + 78) + ' 170 V300"' + s19("#5A3410", 13) + '/><path d="M' + (x - 78) + " 170 V300 M" + (x + 78) + ' 170 V300"' + s19("#D9A55B", 6) + "/>" + frm62(x, 110, 170, PIC62[P[0]](), "#8A4B0C") + R30(x - 92, 164, 184, 55, 10, "#FFE9B0", "#6E4310", 5) + tt9(P[1], x, 187, 25, "#4A2A08", 800) + tt9(P[2], x, 211, 25, "#4A2A08", 800); }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g62(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, P = [], hold = -1, x0 = 0, X = 300, fl = 0, a = 0, mud = 0;
    world(fbg62({ nofe: 1, sx: -60 }) + rod62g() + lay59(["mu", "si", "bo", "g0", "g1"]) + '<g id="p0" class="tapc"></g><g id="p1" class="tapc"></g><g id="tr" class="tapc" style="touch-action:none;cursor:pointer"></g>' + lay59(["se", "sc", "fx"]));
    function rig(n) { in28("tr", trc62(n, { a: a, mud: mud, f: mud ? "o" : "happy" }) + hitAt(-4, -44, 244, 96)); }
    function pos(x) { X = x; flp55("tr", x, RY62, 0.85, fl); }
    function gates(k, u) { [0, 1].forEach(function (i) { in28("g" + i, gAt(i ? 566 : 34, 326, 0.92, gte62(k === i ? u : 0))); }); }
    // first the big picture of the half sentence while the tractor comes, then the two gates
    function item() {
      it = R2[r]; miss = false; mud = 0; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); ["mu", "bo", "p0", "p1", "fx"].forEach(function (k) { in28(k, ""); }); gates(-1, 0); P = it.side ? [it.bad, it.good] : [it.good, it.bad]; sent(); in28("si", frm62(300, 158, 330, PIC62[it.id](0.45))); drive(-170, 300, 1000, ask);
    }
    function sent() { in28("se", gcd61(it.half + (it.ans === "so" ? ", so ☐" : " because ☐"), 300, 27, 32, { plain: 1 })); }
    function drive(x1, x2, ms, cb) { fl = x2 < x1 ? 1 : 0; SFX.eng62(); later(SFX.eng62, T(620)); var l = x1; run37(T(ms), function (v) { var x = mix47(x1, x2, v); a += Math.abs(x - l) * 2.2; l = x; rig(r); pos(x); }, function () { cb && cb(); }); }
    function ask() {
      S.over = false; hold = -1; in28("fx", ""); in28("sc", ""); in28("mu", ""); gates(-1, 0); in28("si", frm62(300, 112, 158, PIC62[it.id](0.45))); in28("bo", brd62(0, P[0]) + brd62(1, P[1])); [0, 1].forEach(function (i) { in28("p" + i, hitAt(GX62[i], 148, 196, 196)); }); a = 0; fl = 0; rig(r); pos(300); S.busy = false; say("q2_" + it.id);
    }
    [0, 1].forEach(function (i) { ends37("p", i, function () { if (can28(my, S) && hold < 0) go(i); }); });
    drag60("tr", function (x) { if (!can28(my, S) || hold >= 0) return false; hold = 1; x0 = x; SFX.eng62(); return true; }, function (x) { if (hold < 0 || S.busy) return; var n = Math.max(150, Math.min(450, 300 + x - x0)); if (Math.abs(n - X) > 0.5) fl = n < X ? 1 : 0; a += Math.abs(n - X) * 2.2; rig(r); pos(n); }, function () { if (hold < 0) return; hold = -1; if (S.busy) return; if (Math.abs(X - 300) > 45) go(X > 300 ? 1 : 0); else { fl = 0; a = 0; rig(r); pos(300); } });
    function go(i) {
      S.busy = true; hush(); note(""); in28("p0", ""); in28("p1", ""); var ok = P[i] === it.good; SFX.boing(); run37(T(300), function (v) { gates(i, v); }); if (!ok) in28("mu", gAt(i ? 490 : 110, 316, 1, mud62(190)));
      if (ok) { S.over = true; mark(!miss, rcq55(it, "bo-")); ok31("<b>" + it.vt + "</b>"); in28("se", gcd61(it.vt, 300, 27, 32, { pop: 1 })); return drive(X, i ? 760 : -160, 900, play); }
      miss = true; drive(X, i ? 490 : 110, 700, function () {
        SFX.spl50(); mud = 1; a = 0; rig(r); pos(X); var c = X; in28("fx", '<g id="ms"></g>'); run37(T(900), function (v) { in28("ms", [[-90, 90], [-50, 130], [-14, 150], [30, 140], [70, 110], [104, 80]].map(function (q) { return '<path transform="translate(' + (c + q[0] * (0.6 + v)).toFixed(1) + " " + (304 - q[1] * Math.sin(v * 3.14)).toFixed(1) + ') scale(1.1)" d="M-10 0 Q-12 -10 -2 -9 Q8 -14 10 -2 Q14 8 2 9 Q-8 12 -10 0Z" fill="#8A5628"' + s19("#5A3410", 3) + "/>"; }).join("")); pos(c + 5 * Math.sin(v * 50)); }, function () { in28("fx", ""); pos(c); SFX.baa && SFX.baa(); later(function () { say(wrong33("e2_" + it.id), ask); }, T(500)); });
      });
    }
    // the scene of the whole sentence plays; then something for the party flies onto the trailer
    function play() {
      var K = { pig: "pigbee", wet: "slip", snz: "pepsnz", baby: "dadsing" }[it.id], w = wait60(2, load); in28("bo", ""); in28("si", ""); gates(-1, 0); in28("sc", frm62(300, 170, 372, '<g id="pl"></g>', "#8A4B0C")); say("a2_" + it.id, w);
      if (it.id === "pig") for (var i = 0; i < 14; i++) later(function () { bz(240, 0, 0.1, "sawtooth", 0.07); bz(265, 0.09, 0.08, "sawtooth", 0.07); }, T(i * 180)); if (it.id === "wet") later(function () { SFX.sld57(); later(SFX.bom57, T(600)); }, T(1000)); if (it.id === "snz") later(SFX.ach61, T(900)); if (it.id === "baby") { SFX.cry61(); later(SFX.pno61, T(1100)); }
      run37(T(2700), function (v) { in28("pl", PIC62[K](v)); }, w);
    }
    function load() {
      var y = [-34, -34, -66, -98][r]; in28("sc", ""); drive(-170, 300, 900, function () {
        a = 0; rig(r); var F = [gAt(0, 0, 0.62, bln61(BC61[0][0], BC61[0][1]) + gAt(20, 6, 0.95, bln61(BC61[1][0], BC61[1][1])) + gAt(-18, 6, 0.9, bln61(BC61[2][0], BC61[2][1]))), gAt(0, 0, 0.62, lem62()), gAt(0, 0, 0.56, fd61("cake")), gAt(0, 0, 0.32, drm44())][r]; in28("fx", '<g id="ld">' + F + "</g>"); SFX.whoosh(); var tx = 300 + LO62[r][1] * 0.85, ty = RY62 + y * 0.85;
        run37(T(900), function (v) { pos40("ld", mix47(300, tx, v), mix47(150, ty, v * v), mix47(2.6, 0.85, v), 360 * v); }, function () { in28("fx", ""); SFX.pop39(); confetti(14); a = 20; r++; rig(r); pos(300); run37(T(500), function (v) { pos(300 + 4 * Math.sin(v * 30) * (1 - v)); }, function () { drive(300, 770, 800, function () { r < R2.length ? item() : last(); }); }); });
      });
    }
    function last() { world(fbg62({}) + gAt(480, 300, 0.92, barn62({})) + rod62g() + '<g id="tr"></g>'); SFX.fanfare(); confetti(40); run37(T(1500), function (v) { a = 500 * v; in28("tr", trc62(4, { a: a })); pos40("tr", mix47(-260, 250, es39(v)), 322, 1.75); }, function () { in28("tr", trc62(4, {})); }); say("fin2", function () { later(done, T(400)); }); }
    pn31("<b>Listen! Drive the tractor to the right gate!</b>", "听一听，把拖拉机开到对的门！也可以点一下图。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: GX62, Y: [130, 130], O: P.map(function (p) { return p[0]; }), w: it.good[0], r: r, over: S.over, id: it.id, n: "q2_" + it.id, M: [300, RY62 - 40] }; };
    item();
  }
  function open2g62(cb) {
    world(fbg62({ t: "dawn", nofe: 1 }) + gAt(490, 300, 0.8, barn62({})) + rod62g() + gAt(66, 326, 0.92, gte62(0)) + '<g id="tr"></g>' + lay59(["fx", "hd"]));
    opn60("i2", 1, [[300, function () { SFX.eng62(); later(SFX.eng62, T(700)); run37(T(1700), function (v) { in28("tr", trc62(0, { a: 460 * v })); pos40("tr", mix47(-200, 300, es39(v)), 320, 1.25); }, function () { in28("tr", trc62(0, {})); }); }], [3000, function () { hnd60(320, 262); }]], cb);
  }
