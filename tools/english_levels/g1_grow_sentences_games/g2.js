  /* ================= game 2: The Sleepy Frog Railway. The sign asks, the child turns the switch, the right words roll in and build the world ================= */
  var SY65 = [152, 230, 308], SX65 = 122;
  function wag65(t, k) { return R30(-86, -20, 172, 12, 4, "#8A5628", "#3A2410", 4) + '<circle cx="-54" cy="-5" r="9" fill="#fff"' + s19("#1E2A4A", 5) + '/><circle cx="54" cy="-5" r="9" fill="#fff"' + s19("#1E2A4A", 5) + "/>" + gAt(0, -42, 1, pl64(t, k || "plain", { fs: 24, w: Math.max(96, wd20(t, 24) + 24), h: 40 })); }
  function trk65(i) { return ["M0 152 H232 C292 152 262 308 340 308 H600", "M0 230 H236 C286 230 272 308 340 308 H600", "M0 308 H600"][i]; }
  function ral65(sel) { var s = "", i; for (i = 0; i < 3; i++) s += '<path d="' + trk65(i) + '" fill="none"' + s19("#5A3410", 13) + "/>"; for (i = 0; i < 3; i++) s += '<path d="' + trk65(i) + '" fill="none"' + s19("#C9D1DE", 5) + "/>"; if (sel >= 0) s += '<path d="' + trk65(sel) + '" fill="none"' + s19("#FFC93C", 8) + "/>"; return s + gAt(306, 250, 0.8, '<path d="M0 46 L' + (sel < 0 ? 0 : [-22, 0, 22][sel]) + ' 0"' + s19("#1E2A4A", 9) + '/><circle cx="' + (sel < 0 ? 0 : [-22, 0, 22][sel]) + '" cy="-4" r="11" fill="#E5324E"' + s19("#8E1230", 4) + "/>" + R30(-20, 40, 40, 14, 4, "#5B6B86", "#1E2A4A", 4)); }
  function rpt65(i, u) { // a point of the track, u 0 ... 1 from x = 122 on
    var x = mix47(SX65, 700, u), y = SY65[i], y0 = y; if (i < 2 && x > 232) y = x >= 340 ? 308 : mix47(y0, 308, es39((x - 232) / 108)); return [x, y]; }
  function sgn65(a) { return '<path d="M0 0 V-86"' + s19("#5A3410", 11) + "/>" + R30(-56, -132, 112, 50, 9, PR64[a][1], PR64[a][0], 6) + tt9(a === "where" ? "Where?" : "When?", 0, -97, 27, PR64[a][2], 800); }
  function hay65() { return '<path d="M-52 0 Q-56 -52 0 -58 Q56 -52 52 0Z" fill="#F2C94C"' + s19("#8A5A08", 5) + '/><path d="M-30 -10 l10 -26 M-6 -8 l4 -34 M20 -10 l-4 -28"' + s19("#C98A00", 4) + "/>"; }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g65(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, Y = SY65.map(function (y) { return y - 30; }), X = [122, 122, 122], day = 1;
    world(lay59(["bg", "pc", "rl", "wn"]) + [0, 1, 2].map(function (i) { return '<g id="p' + i + '" class="tapc"></g>'; }).join("") + lay59(["se", "fly", "fx", "st", "sf"])); in28("st", bar65(4 + (r >> 1)));
    function bg(n, h) { in28("bg", mdw65("", n) + (n ? gAt(400, 118, 0.7, mon65(28)) : sun64s(400, 124, 0.62)) + (h || "") + '<path d="M0 100 H238 Q258 100 262 124 L300 330 H0Z" fill="' + (n ? "#2C6247" : "#8FCF6E") + '"' + s19(n ? "#1B4530" : "#5FA344", 4) + "/>"); }
    function frg(o, x, y) { return gAt(x || 420, y || 268, 0.86, frog20(o)); }
    // st: what is already there
    function scene(st) {
      var i = it.id, sg = st === "ok" ? "" : gAt(543, 292, 0.86, sgn65(it.ask)); if (i === "frogw") { bg(0); in28("pc", (st === "ok" ? gAt(420, 276, 0.95, log65(170)) + frg({ face: "sleep" }, 420, 236) + zzz64(466, 160, 0.8, "#33425E") : frg({ face: "o", arm: "up" }) + gAt(346, 196, 1, tt9("Yawn", 0, 0, 20, "#33425E", 800))) + sg); }
      if (i === "frogt") { var n = st === "ok"; bg(n); in28("pc", gAt(420, 276, 0.95, log65(170)) + frg({ face: n ? "sleep" : "o" }, 420, 236) + (n ? zzz64(466, 160, 0.8, "#FFE14D") : '<path d="M396 146 L410 164 M424 146 V166"' + s19("#FFB020", 5) + "/>") + sg); }
      if (i === "bandw") { if (st === "ok") { bg(1, gAt(330, 246, 0.66, fnt65()) + gAt(560, 246, 0.6, bch65())); in28("pc", gAt(440, 276, 0.92, ban65({ m: 1 })) + mus65(360, 160)); } else { bg(1); in28("pc", gAt(344, 276, 0.6, log65(150)) + gAt(340, 250, 0.72, frog20({ face: "o", arm: "up" })) + gAt(456, 276, 0.64, ban65({ m: 1 })) + gAt(566, 292, 0.6, sgn65(it.ask))); } }
      if (i === "bandt") { var d = st === "ok"; bg(d ? 0 : 1, gAt(330, 246, 0.66, fnt65()) + gAt(546, 246, 0.6, bch65())); in28("pc", gAt(d ? 430 : 404, 276, d ? 0.86 : 0.78, ban65({ m: d })) + (d ? mus65(350, 160) + gAt(530, 140, 0.4, clk65(13)) : zzz64(470, 150, 0.7, "#FFE14D")) + (d ? "" : gAt(554, 292, 0.72, sgn65(it.ask)))); }
    }
    function wr(ra) { var W = it.B.concat([ra === undefined ? it.ra : ra, "."]), c = {}; if (it.bk[0]) c[1] = it.bk[0]; if (ra === undefined) c[W.length - 2] = it.ask; return [W, c]; }
    function sent(ok) { var q = wr(); in28("se", snt64(q[0], 300, 58, { c: ok ? q[1] : (it.bk[0] ? { 1: it.bk[0] } : {}), hide: ok ? undefined : q[0].length - 2, max: 580, fs: 28, pop: ok })); }
    function item() { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); ["fx", "fly", "wn"].forEach(function (k) { in28(k, ""); }); if (r === 2) { S.busy = true; scene(); in28("se", ""); in28("rl", ral65(-1)); [0, 1, 2].forEach(function (i) { in28("p" + i, ""); }); SFX.drm61 && SFX.drm61(); SFX.fanfare(); return later(ask, T(1500)); } ask(); }
    function ask() { S.over = false; scene(); in28("rl", ral65(-1)); in28("wn", ""); in28("fx", ""); sent(0); it.O.forEach(function (o, i) { in28("p" + i, gAt(0, 30, 1, (S.wv ? '<g class="wav65">' : "<g>") + wag65(o[0]) + "</g>") + hitAt(0, 0, 200, 77)); pos40("p" + i, X[i], Y[i], 1); }); S.busy = false; S.wv = 0; say("q2_" + it.id); }
    [0, 1, 2].forEach(function (i) { ends37("p", i, function () { if (can28(my, S)) go(i); }); });
    function go(i) {
      S.busy = true; hush(); note(""); var o = it.O[i], ok = o[1] === it.ask; SFX.clk61(); in28("rl", ral65(i)); in28("p" + i, ""); var n = 0;
      run37(T(ok ? 1300 : 1700), function (v) { var u = ok ? es39(v) * 0.55 : v * v * 0.82, p = rpt65(i, u), q = rpt65(i, u + 0.02), a = Math.atan2(q[1] - p[1], q[0] - p[0]) * 57.3; in28("wn", '<g transform="translate(' + p[0].toFixed(1) + " " + p[1].toFixed(1) + ") rotate(" + a.toFixed(1) + ')">' + wag65(o[0], ok ? o[1] : "plain") + "</g>"); var k = Math.floor(v * 7); if (k > n) { n = k; SFX.chu50 && SFX.chu50(); } }, function () { ok ? good(i, o) : bad(i, o); });
    }
    function good(i, o) {
      S.over = true; mark(!miss, rcq55(it, "rw-")); var p = rpt65(i, 0.55), q = wr(), tx = bx64(q[0], q[0].length - 2, 300, { max: 580, fs: 28 }); in28("wn", '<g transform="translate(' + p[0] + ' 308)">' + wag65(o[0], o[1]).replace(/<g transform="translate\(0 -42\)[\s\S]*$/, "") + "</g>");
      run37(T(520), function (v) { in28("fly", gAt(mix47(p[0], tx, es39(v)), mix47(266, 58, es39(v)), 1, pl64(o[0], o[1], { fs: 25 }))); }, function () { in28("fly", ""); sent(1); ok31("<b>" + it.vt + "</b>"); SFX.chime(); var k = it.id; scene("ok"); if (k === "frogw") SFX.plop34(); else if (k === "frogt") SFX.snr64(); else SFX.fanfare(); confetti(14); run37(T(700), function (v) { in28("wn", gAt(p[0] + 420 * v * v, 308, 1, wag65("", "plain").replace(/<g transform="translate\(0 -42\)[\s\S]*$/, ""))); }); var w = wait60(2, next); say("a2_" + k, w); later(w, T(2300)); });
    }
    function next() { var pg = it.id === "frogt" ? "frog2" : it.id === "bandt" ? "band" : "", g = function () { later(function () { r++; r < R2.length ? item() : last(); }, T(300)); }; pg ? page65(pg, function () { fst65(4 + (r >> 1), 300, 170, g); }) : g(); }
    // the wrong wagon does not stop: into the hay. And nobody can sleep in a puddle
    function bad(i, o) {
      miss = true; SFX.pff57(); in28("wn", gAt(566, 312, 1, hay65()) + '<g transform="translate(566 262) rotate(-24)">' + pl64(o[0], "plain", { fs: 22 }) + "</g>"); run37(T(900), function (v) { in28("fx", [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return '<path d="M' + (566 + (k - 3.5) * 34 * v).toFixed(1) + " " + (262 - 110 * Math.sin(v * 2.8) + k % 3 * 12).toFixed(1) + ' l12 -9"' + s19("#F2C94C", 6) + "/>"; }).join("")); }, function () {
        in28("fx", ""); SFX.spl50(); var fr = it.id === "bandt" ? '<g transform="translate(400 262) rotate(64) scale(.7)">' + fr59("Kim", { f: "o" }) + "</g>" + gAt(490, 270, 0.72, fr59("Mia", { f: "o" }) + gAt(0, -80, 0.62, drm44())) : '<ellipse cx="400" cy="272" rx="92" ry="16" fill="#7CC4EE"' + s19("#2A6E9C", 5) + '/><g transform="translate(364 262) rotate(76) scale(.8)">' + frog20({ face: "o" }) + "</g>" + '<path d="M338 224 l-14 -14 M372 214 v-18 M408 218 l12 -16"' + s19("#5AB4EE", 6) + "/>";
        in28("pc", fr + (it.id === "bandw" ? gAt(486, 276, 0.52, ban65({ m: 1 })) + mus65(450, 150) : "") + gAt(562, 292, it.id === "bandw" ? 0.6 : 0.64, sgn65(it.ask))); in28("wn", ""); SFX.boi55(); S.wv = 1; say(wrong33("e2_" + it.id + "_" + o[0].replace(/ /g, "_")), ask); });
    }
    function last() { S.busy = true; world(nig65(gAt(110, 90, 1, mon65(30)) + yrd65(1) + gAt(300, 304, 1.4, log65(210)) + gAt(290, 246, 1.25, frog20({ face: "sleep" })) + zzz64(356, 120, 1, "#FFE14D")) + lay59(["st"])); in28("st", bar65(6)); SFX.snr64(); say("fin2", function () { later(done, T(600)); }); }
    pn31("<b>Read the sign! Tap the right wagon!</b>", "看看牌子问什么，点对的那节车厢，让它开过来！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: it.O.map(function (o) { return o[0]; }), w: it.ra, r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    it = R2[r]; item();
  }
  function open2g65(cb) {
    world(mdw65(sun64s(400, 124, 0.62)) + '<path d="M0 100 H238 Q258 100 262 124 L300 330 H0Z" fill="#8FCF6E"' + s19("#5FA344", 4) + "/>" + gAt(420, 268, 0.86, frog20({ face: "o", arm: "up" })) + lay59(["sg", "rl", "wn", "hd", "st"])); in28("st", bar65(4)); in28("rl", ral65(-1)); in28("wn", SY65.map(function (y) { return gAt(122, y, 1, wag65("?")); }).join(""));
    opn60("i2", 1, [[1800, function () { SFX.pop39(); in28("sg", gAt(543, 292, 0.86, sgn65("where"))); }], [3000, function () { hnd60(150, 210); }], [3900, function () { SFX.clk61(); in28("rl", ral65(1)); }]], cb);
  }
