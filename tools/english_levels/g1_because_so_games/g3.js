  /* ================= game 3: The Crazy Machine. Two gaps, two pieces: the little word decides which one goes first. The child pulls the lever, the machine runs from its beginning; it grows with every sentence ================= */
  var MX62 = function (i) { return 250 + 165 * i; }, BY62 = 214, TX62 = [215, 425];
  SFX.mod62 = function (k) { ({ ball: SFX.rol61, bell: function () { SFX.bel57(0.4); later(function () { SFX.bel57(0.3); }, T(330)); }, fan: SFX.fan60 || SFX.whir, bucket: function () { later(SFX.clang, T(420)); }, water: SFX.pou61, wheel: function () { for (var i = 0; i < 7; i++) bz(500 + (i % 2) * 120, i * 0.11, 0.04, "square", 0.1); }, spring: SFX.boi55, pancake: SFX.whoosh }[k] || SFX.pop39)(); };
  function flt62g(i, on) { return '<circle cx="' + (MX62(i) + 82) + '" cy="' + (BY62 + 8) + '" r="8" fill="' + (on ? "#FFF07A" : "#8C96C0") + '"' + s19(on ? "#E08A00" : "#33425E", 4) + "/>"; }
  function kit62() { var i, s = R30(0, 0, 600, 330, 0, "#FFE8C2"); for (i = 0; i < 8; i++) s += R30(i * 80 - 6, 0, 40, 262, 0, "#FFF0D6"); return s + '<path d="M0 262 H600 V330 H0Z" fill="#C98F5A"/><path d="M0 262 H600"' + s19("#5A3410", 6) + "/>"; }
  function bol62(n, o) { return gAt(0, 0, 1.15, fr59("Bolt", { f: o || "" })) + (n ? pnk62(0, -130, 0) : ""); }
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g62(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, P = [], O = [], st = 0, cam = 0, hold = -1, hx = 0, hy = 0, LV = [130, 158];
    world(kit62() + '<g id="mc" pointer-events="none"><g id="ck"></g>' + '<path d="M96 ' + (BY62 + 7) + " H" + (MX62(7) + 86) + '"' + s19("#5A3410", 20) + '/><path d="M96 ' + (BY62 + 7) + " H" + (MX62(7) + 86) + '"' + s19("#D9A55B", 12) + "/>" + [120, 400, 730, 1060, 1390].map(function (x) { return '<path d="M' + x + " 228 V318" + '"' + s19("#5A3410", 14) + '/><path d="M' + x + ' 228 V318"' + s19("#D9A55B", 6) + "/>"; }).join("") + '<g id="lm"></g><g id="gp"></g>' + ML62.map(function (k, i) { return '<g id="m' + i + '" transform="translate(' + MX62(i) + " " + BY62 + ')"></g>'; }).join("") + '<g id="lv" transform="translate(130 ' + (BY62 - 2) + ')"></g><g id="en"></g><g id="cx"></g></g><g id="p0" class="tapc" style="touch-action:none;cursor:pointer"></g><g id="p1" class="tapc" style="touch-action:none;cursor:pointer"></g><g id="lt" class="tapc"></g>' + lay59(["se", "fx"]));
    function task(e, z) { var t = panel.querySelector(".task"); if (t) t.innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    function cams(x) { cam = x; $("mc").setAttribute("transform", "translate(" + (-x).toFixed(1) + " 0)"); }
    function mod(i, k, u, o) { in28("m" + i, k ? MOD62[k](u, i === 7 ? Object.assign({ long: 1 }, o || {}) : o) : ""); }
    function lights(n) { var s = "", i; for (i = 0; i < 8; i++) s += flt62g(i, i < n); in28("lm", s); }
    function cook(o, h) { in28("ck", R30(8, 104, 84, 10, 3, "#D9A55B", "#5A3410", 5) + (h ? "" : gAt(50, 104, 0.94, flo62())) + gAt(50, 324, 0.98, cok62(o))); }
    function lev(u, c) { in28("lv", '<g class="' + (c || "") + '">' + lvr62(u) + "</g>"); }
    function base() { var i; for (i = 0; i < 8; i++) mod(i, i < 2 * r ? ML62[i] : "", 0); lights(0); lev(0); in28("en", gAt(1590, 322, 1.2, tab61("", { nochair: 1, n: 0 })) + gAt(1716, 322, 1, bol62(0))); }
    function sent(o) { in28("se", gcd61(it.vt, 300, 27, 32, Object.assign({ plain: 1 }, o || {}))); }
    function item() { it = R3[r]; miss = false; O = r % 2 ? it.f.slice() : it.f.slice().reverse(); title(GAMES[2], (r + 1) + " / " + R3.length); note(""); ask(); }
    function gap(h) { in28("gp", [0, 1].map(function (j) { return h && h[j] ? "" : R30(MX62(2 * r + j) - 70, BY62 - 146, 140, 140, 12, "#FFF3B0", "#E08A00", 5); }).join("")); }
    function card(i) { in28("p" + i, R30(-98, -44, 196, 90, 12, "#fff", "#5B6B86", 5) + gAt(-52, 38, 0.52, MOD62[O[i]](0)) + tt9(O[i], 38, 9, 22, K19, 800) + hitAt(0, 0, 204, 96)); pos40("p" + i, TX62[i], 278, 1); }
    function ask() {
      S.over = false; S.busy = true; st = 0; hold = -1; P = []; in28("fx", ""); in28("cx", ""); in28("lt", ""); base(); cook({}); gap(); sent(); task("Put the pieces in the right order!", "哪个先放？把零件按顺序放进空格！"); var a = cam, b = 330 * r;
      run37(T(Math.abs(a - b) > 5 ? 700 : 60), function (v) { cams(mix47(a, b, es39(v))); }, function () { card(0); card(1); S.busy = false; say("q3_" + it.id); });
    }
    [0, 1].forEach(function (i) { drag60("p" + i, function (x, y) { if (!can28(my, S) || st || hold >= 0) return false; hold = i; hx = TX62[i] - x; hy = 278 - y; SFX.pop39(); return true; }, function (x, y) { if (hold === i) pos40("p" + i, x + hx, y + hy, 1); }, function (x, y, c) { if (hold !== i) return; hold = -1; var X = x + hx, Y = y + hy, mv = Math.abs(X - TX62[i]) + Math.abs(Y - 278) > 30; if (S.busy) return; if (c || mv && Y > 236) return card(i); place(i, mv && X > 322 ? 1 : 0, X, Y); }); });
    // the other piece jumps into the other gap by itself
    function place(i, g, X, Y) {
      S.busy = true; hush(); note(""); P[g] = O[i]; P[1 - g] = O[1 - i]; var k = 1 - i, gx = [MX62(2 * r) - cam, MX62(2 * r + 1) - cam]; SFX.whoosh();
      run37(T(480), function (v) { var e = es39(v); pos40("p" + i, mix47(X, gx[g], e), mix47(Y, 146, e), mix47(1, 0.7, e)); pos40("p" + k, mix47(TX62[k], gx[1 - g], e), mix47(278, 146, e) - 40 * Math.sin(v * 3.14), mix47(1, 0.7, e)); }, function () {
        SFX.clk61(); in28("p0", ""); in28("p1", ""); gap([1, 1]); mod(2 * r, P[0], 0); mod(2 * r + 1, P[1], 0); var a = cam;
        run37(T(a > 5 ? 800 : 60), function (v) { cams(mix47(a, 0, es39(v))); }, function () { st = 1; task("Now pull the lever!", "拉下拉杆，机器开动！"); lev(0, "wve59"); in28("lt", hitAt(LV[0] - 6, 150, 104, 134)); S.busy = false; say("lev"); });
      });
    }
    $("lt").addEventListener("pointerdown", function (e) { if (!can28(my, S) || st !== 1) return; e.preventDefault(); S.busy = true; hush(); in28("lt", ""); var ok = P[0] === it.f[0]; SFX.clk61(); if (ok) { S.over = true; mark(!miss, rcq55(it, "cm-")); } else miss = true; run37(T(300), function (v) { lev(v); }, function () { SFX.eng62(); step(0, ok); }); });
    function step(i, ok) {
      var n = 2 * r + (ok ? 2 : 0); if (i === 2 * r && ok) { sent({ plain: 0, pop: 1 }); ok31("<b>" + it.vt + "</b>"); S.w = wait60(2, next); say("q3_" + it.id, S.w); }
      if (i === n) return ok ? S.w() : back();
      var k = ML62[i], a = cam, fin = r === 3 && i === 7, b = fin ? 1225 : Math.max(0, MX62(i) - (i >= 2 * r ? 300 : 280)); SFX.mod62(k); lights(i);
      run37(T(i < 2 * r ? 560 : fin ? 2300 : 1150), function (v) { cams(mix47(a, b, es39(Math.min(1, v * (fin ? 2.4 : 1.5))))); if (fin) return cakes(v); mod(i, k, v); if (i === 6) mod(7, "pancake", 0, { t: v > 0.12 }); }, function () { lights(i + 1); if (!fin) mod(i, k, k === "ball" || k === "bucket" || k === "spring" ? 1 : 0); step(i + 1, ok); });
    }
    // the pancakes fly to the party table, the last one lands on the head of the robot
    function cakes(v) {
      var S3 = [1572, 1600, 1586, 1716]; mod(7, "pancake", 0, { t: 1, gone: v > 0.22 }); in28("cx", v < 0.22 ? "" : S3.map(function (x, j) { var u = Math.max(0, Math.min(1, (v - 0.22 - j * 0.13) / 0.36)), y = j === 3 ? 192 : 224 - (j > 1 ? 8 : 0) - j * 3; return u ? pnk62(mix47(1409, x, u), mix47(142, y, u) - 110 * Math.sin(u * 3.14), u === 1 ? 0 : 360 * u) : ""; }).join("")); if (v > 0.97 && !S.pl) { S.pl = 1; SFX.plop34 && SFX.plop34(); }
    }
    function next() { if (my !== run) return; confetti(22); SFX.ding && SFX.ding(); later(function () { r++; r < R3.length ? item() : last(); }, T(500)); }
    // the wrong order: the machine shakes, runs backward and throws the flour on the cook
    function back() {
      var i = 2 * r, a = cam, b = Math.max(0, MX62(i) - 300); SFX.buzz(); in28("cx", gAt(MX62(i) + 82, 292, 1, '<g class="jig57">' + tt9("BZZZ!", 0, 0, 50, "#fff", 800) + "</g>"));
      run37(T(1000), function (v) { cams(mix47(a, b, Math.min(1, v * 3)) + 4 * Math.sin(v * 70)); [0, 1].forEach(function (j) { $("m" + (i + j)).setAttribute("transform", "translate(" + MX62(i + j) + " " + BY62 + ") rotate(" + (5 * Math.sin(v * 60 + j)).toFixed(1) + ")"); }); }, function () {
        [0, 1].forEach(function (j) { $("m" + (i + j)).setAttribute("transform", "translate(" + MX62(i + j) + " " + BY62 + ")"); }); in28("cx", ""); SFX.rewind ? SFX.rewind() : SFX.fall47(); var c = cam;
        run37(T(500 + 260 * i), function (v) { cams(mix47(c, 0, es39(v))); for (var j = 0; j < i; j++) mod(j, ML62[j], Math.max(0.001, 1 - v)); lev(1 - v); }, function () {
          cook({ f: "o" }, 1); run37(T(420), function (v) { in28("cx", '<g transform="translate(50 ' + mix47(104, 164, v * v).toFixed(1) + ") rotate(" + (180 * v).toFixed(0) + ' 0 -24)">' + flo62() + "</g>"); }, function () { SFX.poof(); cook({ fl: 1, f: "o" }, 1); in28("cx", gAt(60, 190, 1, '<g class="pop28"><path d="M-54 10 Q-78 -12 -48 -26 Q-46 -60 -10 -48 Q14 -76 40 -48 Q78 -48 66 -14 Q86 12 50 24 Q30 46 0 30 Q-34 44 -54 10Z" fill="#fff"' + s19("#C9BFA6", 5) + "/>" + tt9("POOF!", 4, 4, 32, "#8A5A28", 800) + "</g>")); later(function () { in28("cx", ""); SFX.ach61(); cook({ fl: 1, f: "sneeze" }, 1); later(function () { say(wrong33("e3_" + it.id), ask); }, T(700)); }, T(900)); });
        });
      });
    }
    function last() { world(kit62() + gar61(60, 12) + gAt(120, 322, 1.1, cok62({ f: "happy", up: 1 })) + gAt(310, 322, 1.7, tab61("", { nochair: 1, n: 0 })) + pnk62(280, 182, 0) + pnk62(330, 182, 0) + pnk62(305, 172, 0) + gAt(480, 322, 1.35, bol62(0)) + pnk62(480, 148, -5) + gAt(222, 326, 0.9, chk62({ loud: 1 }))); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(400)); }); }
    pn31("<b>Put the pieces in the right order!</b>", "哪个先放？把零件按顺序放进空格！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), st: st, X: TX62, Y: [278, 278], O: O, w: it.f[0], r: r, over: S.over, id: it.id, n: "q3_" + it.id, M: [MX62(2 * r) - cam, 146], M2: [MX62(2 * r + 1) - cam, 146], L: LV }; };
    item();
  }
  function open3g62(cb) {
    world(kit62() + R30(8, 104, 84, 10, 3, "#D9A55B", "#5A3410", 5) + gAt(50, 104, 0.94, flo62()) + gAt(50, 324, 0.98, cok62({ f: "o" })) + '<path d="M96 221 H610"' + s19("#5A3410", 20) + '/><path d="M96 221 H610"' + s19("#D9A55B", 12) + "/>" + [120, 400].map(function (x) { return '<path d="M' + x + ' 228 V318"' + s19("#5A3410", 14) + '/><path d="M' + x + ' 228 V318"' + s19("#D9A55B", 6) + "/>"; }).join("") + '<g id="g0"></g><g id="g1"></g><g id="ov"></g>' + gAt(560, 322, 1, fr59("Bolt", {})) + lay59(["fx", "hd"]));
    in28("ov", gAt(130, 212, 1, lvr62(0))); in28("g0", MOD62.ball(0)); in28("g1", MOD62.bell(0)); pos40("g0", 250, 214, 1); pos40("g1", 415, 214, 1);
    opn60("i3", 2, [[1800, function () { SFX.boing(); run37(T(1000), function (v) { pos40("g0", 250 - 20 * v, mix47(214, 318, v * v) - 80 * Math.sin(v * 3.14), 1 - 0.4 * v, -20 * v); pos40("g1", 415 + 20 * v, mix47(214, 318, v * v) - 80 * Math.sin(v * 3.14), 1 - 0.4 * v, 20 * v); }, function () { SFX.clang(); in28("fx", R30(180, 68, 140, 140, 12, "#FFF3B0", "#E08A00", 5) + R30(345, 68, 140, 140, 12, "#FFF3B0", "#E08A00", 5)); }); }], [4800, function () { hnd60(120, 130); }]], cb);
  }
