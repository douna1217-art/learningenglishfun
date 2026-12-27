  /* ================= game 4: Paper Planes. First the letter, then the comma; the invitation flies away, the guest comes and plays on ================= */
  var BX66 = [214, 318, 424, 540];
  function playG4(r, done, first, seen, B) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g66(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, st = 0, X = [], Y = [], O = [], TL = [42, 558], CY = 142, nb = r, M = mus66(r), PX;
    world('<g pointer-events="none">' + rm66("", 1).replace(/<g transform="translate\(98 138\)[\s\S]*$/, "") + "</g>" + lay59(["bd", "ck", "pa"]) + [0, 1, 2].map(function (i) { return '<g id="p' + i + '" class="tapc"></g>'; }).join("") + lay59(["fly", "fx", "st", "sf"])); in28("st", bar66(12 + r));
    function band(n, m) { in28("bd", bnd66(n, BX66, 322, 0.86, m === undefined ? 1 : m)); }
    function cake(sp) { in28("ck", gAt(74, 324, 0.72, tab66()) + gAt(74, 288, 0.62, cke66(4)) + (sp ? '<g transform="translate(74 226) rotate(62) scale(.62)">' + pln66() + "</g>" + gAt(74, 238, 0.44, spl66(1)) + gAt(38, 262, 0.3, spl66(1, "#fff")) + gAt(112, 256, 0.34, spl66(1)) : "")); }
    // the date with its empty places; a: the letter is in, c: the comma is in
    function lay() { var fs = 28, W = [it.b + "|" + it.r, it.d, it.y, "."], ws = wsz66(W, fs), g = 36, x, all; ws[3] = fs * 0.8; all = ws.reduce(function (a, b) { return a + b; }, 0) + 3 * g + 20; x = 300 - all / 2; PX = { w: ws, g: g, fs: fs, c: [], p: [] }; [0, 1, 2].forEach(function (i) { PX.c.push(x + ws[i] / 2); x += ws[i] + 3; PX.p.push(x + g / 2); x += g + 3; }); PX.c.push(x + ws[3] / 2); PX.a = all; }
    function crd(t, x, k, op) { return gAt(x, CY, 1, crd66(t, PX.fs, k, op)); }
    function paper(o) {
      o = o || {}; var h = R30(82, 50, 436, 128, 8, "#fff", "#5B6B86", 5) + '<path d="M84 52 L300 92 L516 52" fill="none"' + s19("#DCE4F0", 4) + "/>" + R30(300 - wd20(it.a, 31) / 2 - 12, 66, wd20(it.a, 31) + 24, 42, 8, "#fff") + tt9(it.a, 300, 98, 31, K19, 800), W;
      if (o.done) { W = [it.b + "|" + it.r, it.d, ",", it.y, "."]; h += gAt(300, CY, 1, '<g class="pop28">' + wds66(W, { fs: 32, c: { 0: "month", 1: "day", 2: "comma", 3: "year" } }) + "</g>"); }
      else h += crd(it.b + "|" + it.r, PX.c[0], "month", st < 1) + crd(it.d, PX.c[1], "day") + crd(it.y, PX.c[2], "year") + gAt(PX.c[3], CY, 1, tt9(".", 0, 10, 36, K19, 800)) + (st < 1 ? PX.p.map(function (x) { return gAt(x, CY, 1, slot(0)); }).join("") : "");
      return h;
    }
    function slot(l) { return R30(-17, -24, 34, 48, 8, "#FFF3B0", "#E08A00", l ? 5 : 3.4); }
    function item() { it = R4[r]; st = 0; miss = false; lay(); title(GAMES[3], (r + 1) + " / " + R4.length); note(""); band(nb); M.n = nb; ask(); }
    function ask() {
      S.over = false; cake(); in28("fly", ""); in28("fx", ""); in28("pa", (S.wv ? "<g>" : '<g class="' + (st ? "" : "pop28") + '">') + paper() + "</g>"); [0, 1, 2].forEach(function (i) { in28("p" + i, ""); });
      if (!st) { O = it.O; X = TL; Y = [150, 150]; O.forEach(function (l, i) { in28("p" + i, (S.wv ? '<g class="wav65">' : "<g>") + ltr66(l, l === l.toUpperCase() ? 36 : 25) + "</g>" + hitAt(0, 0, 82, 88)); pos40("p" + i, X[i], Y[i], 1); }); }
      else { O = ["after the month", "between", "after the year"]; X = PX.p; Y = [CY, CY, CY]; O.forEach(function (l, i) { in28("p" + i, '<g class="' + (S.wv ? "wav65" : "chm65") + '">' + slot(1) + "</g>" + hitAt(0, 4, 80, 88)); pos40("p" + i, X[i], Y[i], 1); }); in28("fx", gAt(558, 150, 1, ltr66(",", 32, "comma"))); }
      var tk = panel.querySelector(".task"); if (tk) { tk.querySelector("b").innerHTML = st ? "Tap a yellow box for the comma!" : "Tap a letter card!"; tk.querySelector("small").innerHTML = st ? "点一个黄色格子，把逗号放进去，纸飞机就能飞出去！" : "写请帖：点一张字母卡片！"; }
      S.wv = 0; S.busy = false; say((st ? "m4_" : "q4_") + it.id);
    }
    [0, 1, 2].forEach(function (i) { ends37("p", i, function () { if (can28(my, S) && i < O.length) pick(i); }); });
    function pick(i) {
      S.busy = true; hush(); note(""); SFX.pop39(); [0, 1, 2].forEach(function (j) { in28("p" + j, ""); }); if (st) { in28("pa", paper() + PX.p.map(function (x) { return gAt(x, CY, 1, slot(0)); }).join("")); in28("fx", ""); }
      var l = O[i], lx = PX.c[0] - PX.w[0] / 2 + 21, x0 = st ? 558 : X[i], x1 = st ? PX.p[i] : lx, y0 = 150, h = st ? ltr66(",", 32, "comma") : ltr66(l, l === l.toUpperCase() ? 36 : 25), ok = st ? i === 1 : l === it.b;
      run37(T(380), function (v) { in28("fly", gAt(mix47(x0, x1, es39(v)), mix47(y0, CY, es39(v)) - 24 * Math.sin(v * 3.14), mix47(1, 0.6, v), h)); }, function () { ok ? (st ? good() : half()) : bad(i, l, h); });
    }
    function half() { in28("fly", ""); st = 1; SFX.chime(); in28("pa", paper() + PX.p.map(function (x) { return gAt(x, CY, 1, slot(0)); }).join("")); later(ask, T(350)); }
    // the paper folds itself, u 0 ... 1
    function fold(u) { in28("pa", ""); in28("fly", '<g transform="translate(300 114) scale(' + (1 - 0.8 * u).toFixed(3) + " " + (1 - 0.66 * u).toFixed(3) + ') translate(-300 -114)">' + R30(82, 50, 436, 128, 8, "#fff", "#5B6B86", 5) + '<path d="M84 52 L300 112 L516 52 M84 176 L300 112 L516 176" fill="none"' + s19("#5B6B86", 5) + "/></g>"); }
    function plane(x, y, a, k) { in28("fly", '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ") scale(" + (k || 1) + ')">' + pln66() + "</g>"); }
    function good() {
      S.over = true; in28("fly", ""); mark(!miss, rcq55(it, "pp-")); in28("pa", paper({ done: 1 })); ok31("<b>" + it.vt + "</b>"); SFX.chime(); var i = r;
      say("a4_" + it.id, function () { SFX.sld57(); run37(T(420), fold, function () { SFX.whoosh(); run37(T(700), function (v) { plane(300 + 370 * v * v, 114 - 74 * v + 26 * Math.sin(v * 6), -14, 1); }, function () { in28("fly", ""); enter(i); }); }); });
    }
    // the guest runs in with an instrument, stands in the row and plays on at once
    function enter(i) { var n = 0; run37(T(900), function (v) { var k = Math.floor(v * 6); if (k > n) { n = k; bz(200, 0, 0.05, "triangle", 0.2); } in28("bd", bnd66(i, BX66, 322, 0.86, 1) + gAt(mix47(660, BX66[i], es39(v)), 322 - 12 * Math.abs(Math.sin(v * 16)), 0.86, BND66[i](0))); }, function () { nb = i + 1; M.n = nb; band(nb); confetti(12); in28("fx", mus65(BX66[i] - 14, 204)); later(function () { in28("fx", ""); fst66(12 + r, BX66[i], 240, function () { later(function () { r++; r < R4.length ? item() : last(); }, T(200)); }); }, T(1300)); }); }
    // a loop, and right into the cake
    function bad(i, l, h) {
      miss = true; run37(T(300), function (v) { var x = st ? PX.p[i] : PX.c[0] - PX.w[0] / 2 + 21; in28("fly", '<g transform="translate(' + x + " " + mix47(CY, 214, v * v).toFixed(1) + ") rotate(" + (120 * v).toFixed(0) + ') scale(.6)">' + h + "</g>"); }, function () { SFX.clo55(); run37(T(320), fold, function () {
        SFX.fall47(); run37(T(1500), function (v) { var x, y, a; if (v < 0.6) { a = v / 0.6 * 6.283; x = 300 + 120 * Math.sin(a); y = 114 - 0 + 48 * (1 - Math.cos(a)) * 0.9 - 30 * Math.sin(a) * 0.3; plane(x, y, a * 57.3 * 1, 0.9); } else { a = (v - 0.6) / 0.4; x = mix47(300, 84, a); y = mix47(114, 226, a * a); plane(x, y, 180 - 60 * a, mix47(0.9, 0.62, a)); } }, function () {
          in28("fly", ""); SFX.spl50(); cake(1); later(function () { S.wv = 1; in28("pa", paper() + (st ? PX.p.map(function (x) { return gAt(x, CY, 1, slot(0)); }).join("") : "")); say(wrong33(st ? (i === 0 ? "e2_m" : "e2_y") : "e4_" + it.id), ask); }, T(900)); }); }); });
    }
    function last() { S.busy = true; ["pa", "fx", "fly"].forEach(function (k) { in28(k, ""); }); in28("bd", bnd66(4, [120, 236, 356, 480], 300, 1.2, 1)); in28("ck", ""); confetti(40); SFX.cheer(); say("fin4", function () { later(function () { end66g(done); }, T(1500)); }); }
    pn31("<b>Tap a letter card!</b>", "写请帖：点一张字母卡片！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say((st ? "m4_" : "q4_") + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: st ? "between" : it.b, r: r, st: st, steps: 2, over: S.over, id: it.id, n: (st ? "m4_" : "q4_") + it.id }; };
    it = R4[r]; item();
  }
  function open4g66(cb) {
    world(rm66("", 1).replace(/<g transform="translate\(98 138\)[\s\S]*$/, "") + gAt(74, 324, 0.72, tab66()) + gAt(74, 288, 0.62, cke66(4)) + lay59(["pa", "fly", "hd", "st"])); in28("st", bar66(12)); in28("pa", R30(82, 50, 436, 128, 8, "#fff", "#5B6B86", 5) + '<path d="M84 52 L300 92 L516 52" fill="none"' + s19("#DCE4F0", 4) + "/>" + [170, 300, 400].map(function (x, i) { return gAt(x, 140, 1, R30([-70, -30, -44][i], -24, [140, 60, 88][i], 48, 10, "#E4EEFF", "#5B6B86", 5) + tt9("?", 0, 11, 32, K19, 800)); }).join(""));
    opn60("i4", 3, [[1500, function () { hnd60(180, 140); }], [3000, function () { hnd60(346, 140); }], [4300, function () { in28("hd", ""); in28("pa", ""); SFX.whoosh(); run37(T(900), function (v) { in28("fly", '<g transform="translate(' + (300 + 370 * v * v).toFixed(0) + " " + (114 - 60 * v).toFixed(0) + ') rotate(-14)">' + pln66() + "</g>"); }); }]], cb);
  }
