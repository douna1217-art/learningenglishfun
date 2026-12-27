  /* ================= game 1: Shh! Mo Is Coming! The letter on the door makes the door big or small; the thing has to fit through ================= */
  var DB66 = [126, 164], DS66 = [48, 56], DI66 = [62, 82], DO66 = [322, 270];
  function dtl66(t, k) { var cap = t === t.toUpperCase(); return ltr66(t, cap ? 38 : 25); }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g66(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [444, 530], Y = 186;
    world(lay59(["bg", "dr", "hp", "th"]) + '<g id="p0" class="tapc"></g><g id="p1" class="tapc"></g>' + lay59(["mo", "co", "se", "fly", "fx", "st", "sf"])); in28("st", bar66(r)); in28("co", cor66());
    function door(w, h, l, op, inh) { in28("dr", gAt(DO66[0], DO66[1], 1, dor66(w, h, { l: l === "?" ? "" : l, c: "#2F6FD6", open: op, "in": inh, bg: "#5A3A6E" }) + (l === "?" ? R30(-19, -52, 38, 40, 8, "#FFF3B0", "#E08A00", 5) : ""))); }
    function W() { return [it.a, it.b + "|" + it.r, "."]; }
    function sent(ok) { var c = {}; c[1] = ok ? it.k : "plain"; in28("se", sn66(W(), 300, 60, { fs: 31, open: ok ? {} : { 1: 1 }, c: c, pop: ok })); }
    // who brings the thing: the hands are on it
    function help(o) {
      var i = it.id, d = S.dx || 0; o = o || {}; if (i !== "toy" && d) { S.dx = 0; var h = help(o); S.dx = d; return '<g transform="translate(' + d.toFixed(1) + ' 0)">' + h + "</g>"; } if (i === "cake") return gAt(40, 296, 0.8, fr59("Bolt", o)) + (S.fr ? "" : '<path d="M58 250 L78 246"' + s19("#1E5E5C", 12) + '/><path d="M58 250 L78 246"' + s19("#5BC2BE", 6) + "/>");
      if (i === "toy") return gAt(52, 298, 0.86, fr59("Mia", o)) + gAt(188, 300, 0.72, tab66()) + [150, 190, 230].map(function (x, q) { return S.hat ? "" : gAt(x - 8, 262, 0.72, hat66(hatc66(q))); }).join(""); if (i === "ball") return gAt(60, 298, 0.86, fr59("Ben", o));
      return gAt(36, 298, 0.84, fr59("Ben", o)) + (S.fr ? "" : '<path d="M56 250 L72 246"' + s19("#1E2A4A", 11) + '/><path d="M56 250 L72 246"' + s19("#F6C9A0", 6) + "/>");
    }
    function tx0() { return it.id === "toy" ? 106 : it.id === "ball" ? 87 : 146; }
    function ty0() { return it.id === "ball" ? 288 : 296; }
    function thing(x, y, k, rot) { in28("th", '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + (k || 1) + ")" + (rot ? " rotate(" + rot.toFixed(1) + ")" : "") + '">' + thn66(it.id) + "</g>"); }
    function idle() { S.hat = 0; S.dx = 0; S.fr = 0; in28("bg", rm66("", it.id === "toy" ? 1 : undefined)); in28("hp", help()); thing(tx0(), ty0()); door(DI66[0], DI66[1], "?"); ["fly", "fx", "mo"].forEach(function (k) { in28(k, ""); }); }
    function item() { it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); ask(); }
    function ask() { S.over = false; idle(); sent(0); it.O.forEach(function (l, i) { in28("p" + i, R30(-42, 42, 84, 9, 3, "#C98A45", "#5A3410", 4) + (S.wv ? '<g class="wav65">' : "<g>") + gAt(0, l === l.toUpperCase() ? 0 : 13, 1, dtl66(l)) + "</g>" + hitAt(0, 4, 82, 96)); pos40("p" + i, X[i], Y, 1); }); S.wv = 0; S.busy = false; say("q1_" + it.id); }
    [0, 1].forEach(function (i) { ends37("p", i, function () { if (can28(my, S)) pick(i); }); });
    function pick(i) {
      S.busy = true; hush(); note(""); var l = it.O[i], ok = l === it.b, big = l === l.toUpperCase(), D1 = big ? DB66 : DS66; in28("p0", ""); in28("p1", ""); SFX.whoosh();
      run37(T(380), function (v) { in28("fly", gAt(mix47(X[i], DO66[0], es39(v)), mix47(Y, 234, es39(v)) - 40 * Math.sin(v * 3.14), mix47(1, 0.7, v), dtl66(l))); }, function () {
        in28("fly", ""); big ? SFX.grw66() : SFX.shr66(); run37(T(560), function (v) { var e = es39(v); door(mix47(DI66[0], D1[0], e), mix47(DI66[1], D1[1], e), l); }, function () { ok ? good(l, D1) : bad(l, D1); });
      });
    }
    // the thing fits exactly, the door shuts, and only then Mo looks round the corner
    function good(l, D1) {
      S.over = true; mark(!miss, rcq55(it, "bd-")); sent(1); ok31("<b>" + it.vt + "</b>"); SFX.chime(); var w = wait60(2, next), sm = !it.big; say("a1_" + it.id, w); door(D1[0], D1[1], l, 1); SFX.pop39();
      run37(T(1000), function (v) { var e = es39(v); if (it.id !== "toy") { S.dx = (DO66[0] - tx0()) * Math.min(1, e / 0.8) * 0.62; in28("hp", help()); } thing(mix47(tx0(), DO66[0], e), mix47(ty0(), DO66[1] - (it.id === "ball" ? 6 : 0), e) - (sm ? 0 : 3 * Math.abs(Math.sin(v * 20))), mix47(1, sm ? 0.82 : 0.95, e)); }, function () {
        var inh = gAt(0, it.id === "ball" ? -6 : 0, sm ? 0.82 : 0.95, thn66(it.id)); in28("th", ""); run37(T(420), function (v) { door(D1[0], D1[1], l, v < 0.6, inh); }, function () { door(D1[0], D1[1], l); SFX.clk61(); mo(w); }); });
    }
    function mo(cb) {
      var st = 0; S.fr = 1; in28("hp", help({ up: 0 })); [0, 0.22, 0.44].forEach(function (d) { bz(180, d, 0.05, "triangle", 0.25); });
      run37(T(2100), function (v) { var x = v < 0.3 ? mix47(640, 538, v / 0.3) : v < 0.75 ? 538 : mix47(538, 640, (v - 0.75) / 0.25), look = v >= 0.3 && v < 0.75; in28("mo", flp65(look ? mo28({ still: 1 }) : mo28({ run: 0 }), x, 296, 0.86) + (look ? tt9("?", 508, 188, 38, "#5B6B86", 800) : "")); if (look && !st) { st = 1; bz(880, 0, 0.1, "sine", 0.16); bz(988, 0.14, 0.12, "sine", 0.16); in28("fx", mus65(it.id === "toy" ? 60 : 70, 176)); } }, function () { in28("mo", ""); in28("fx", ""); cb(); });
    }
    function next() { fst66(r, DO66[0], 190, function () { confetti(12); later(function () { r++; r < R1.length ? item() : last(); }, T(250)); }); }
    function bad(l, D1) {
      miss = true; if (!it.big) return wind(l, D1); var i = it.id, x1 = DO66[0] - (i === "ball" ? 50 : 66), n = 5; door(D1[0], D1[1], l, 1); SFX.whoosh();
      run37(T(620), function (v) { S.dx = (x1 - tx0()) * v * v; in28("hp", help()); thing(mix47(tx0(), x1, v * v), mix47(ty0(), i === "ball" ? 268 : 294, v)); }, function () {
        SFX.bmp66(); if (i === "cake") { SFX.spl50(); S.fr = 1; in28("hp", help({ f: "o" }) + gAt(36 + S.dx, 214, 0.62, spl66(1)) + gAt(56 + S.dx, 262, 0.4, spl66(1, "#fff"))); in28("th", gAt(x1, 294, 1, trl66(112)) + gAt(x1 + 8, 272, 0.84, '<g transform="translate(16 0) scale(.8 1) rotate(14)">' + cke66(4) + "</g>") + gAt(x1 + 48, 232, 0.8, spl66(1)) + gAt(x1 - 34, 288, 0.5, spl66(1, "#fff"))); }
        else if (i === "ball") { in28("hp", help({ f: "o" })); (function pop() { if (my !== run) return; n -= 2; SFX.pop(); bz(140, 0, 0.12, "square", 0.3); in28("th", gAt(x1, 268, 1, gAt(0, -22, 1, bun66(Math.max(1, n)))) + '<path d="M' + (x1 - 20) + " 130 l-14 -14 M" + (x1 + 30) + " 120 l10 -18 M" + (x1 + 50) + ' 160 l20 -4"' + s19("#FFB020", 7) + "/>"); if (n > 1) later(pop, T(330)); })(); }
        else { S.fr = 1; in28("hp", help({ f: "o" })); in28("th", gAt(x1 - 10, 294, 1, trl66(118)) + '<g transform="translate(' + (x1 - 44) + ' 262) rotate(-16)">' + gft66(50, 44, "#E5324E", "#FFD84D") + '</g><g transform="translate(' + (x1 + 58) + ' 318) rotate(80)">' + gft66(46, 34, "#2F6FD6", "#fff") + '</g><g transform="translate(' + (x1 + 110) + ' 322) rotate(12)">' + gft66(44, 32, "#1F9D57", "#FFB3D1") + "</g>"); }
        later(function () { fall(l, function () { S.wv = 1; say(wrong33("e1_" + i), ask); }); }, T(1000)); });
    }
    // the wrong letter drops off the door
    function fall(l, cb) { door(DI66[0], DI66[1], "?"); SFX.shr66(); run37(T(620), function (v) { in28("fly", '<g transform="translate(' + (DO66[0] + 70 * v).toFixed(1) + " " + (230 + 80 * v * v - 30 * Math.sin(v * 3.14)).toFixed(1) + ") rotate(" + (200 * v).toFixed(0) + ') scale(.7)">' + dtl66(l) + "</g>"); }, function () { SFX.clo55(); in28("fly", ""); cb(); }); }
    // a big door for a tiny toy: the wind blows in, the hats fly out to Mo, and everybody plays a statue
    function wind(l, D1) {
      door(D1[0], D1[1], l, 1); SFX.sld57(); S.hat = 1; in28("hp", help()); in28("mo", flp65(mo28({ still: 1 }), 536, 296, 0.86));
      run37(T(1300), function (v) { in28("fx", [0, 1, 2].map(function (q) { var x = mix47(150 + q * 40, 520 + q * 12, es39(v)), y = mix47(258, 206 - q * 20, v) - 70 * Math.sin(v * 3.14 + q * 0.3); return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + ((1 - v) * 500 * (q % 2 ? 1 : -1)).toFixed(0) + ') scale(.72)">' + hat66(hatc66(q)) + "</g>"; }).join("") + [130, 180, 226].map(function (y, q) { var x = 270 + ((v * 700 + q * 90) % 260); return '<path d="M' + x.toFixed(0) + " " + y + ' q20 -10 40 0 t40 0" fill="none"' + s19("#9FC4E8", 6) + "/>"; }).join("")); }, function () {
        in28("fx", [0, 1, 2].map(function (q) { return gAt(520 + q * 12, 206 - q * 20, 0.72, hat66(hatc66(q))); }).join("") + tt9("?", 470, 210, 40, "#5B6B86", 800)); in28("hp", sta66(gAt(52, 298, 0.86, fr59("Mia", { up: 1 }))) + gAt(188, 300, 0.72, tab66())); in28("th", sta66(gAt(106, 296, 1, tym66()))); bz(988, 0, 0.12, "sine", 0.2); bz(784, 0.2, 0.2, "sine", 0.2);
        later(function () { run37(T(500), function (v) { in28("mo", flp65(mo28({}), 536 + 110 * v, 296, 0.86)); in28("fx", [0, 1, 2].map(function (q) { return gAt(520 + q * 12 + 110 * v, 206 - q * 20, 0.72, hat66(hatc66(q))); }).join("")); }, function () { in28("mo", ""); in28("fx", ""); fall(l, function () { S.wv = 1; say(wrong33("e1_" + it.id), ask); }); }); }, T(1500)); });
    }
    function last() { S.busy = true; ["th", "se", "p0", "p1", "hp", "fx"].forEach(function (k) { in28(k, ""); }); in28("dr", [["#2F6FD6", 110], ["#1F9D57", 250], ["#E5324E", 390]].map(function (p) { return gAt(p[1], 270, 0.86, dor66(DB66[0], DB66[1], { c: p[0] })); }).join("") + gAt(482, 270, 1, dor66(DS66[0], DS66[1], { c: "#8A5628" }))); in28("bg", rm66("").replace(/<g transform="translate\(98 138\)[\s\S]*$/, "")); in28("hp", gAt(180, 304, 0.86, fr59("Bolt", { up: 1 })) + gAt(320, 304, 0.86, fr59("Mia", { up: 1, f: "laugh" })) + gAt(538, 306, 0.82, fr59("Ben", { up: 1, f: "laugh" }))); confetti(40); SFX.fanfare(); say("fin1", function () { later(done, T(500)); }); }
    pn31("<b>Tap a letter on the shelf!</b>", "Mo 来了！点架子上的一个字母，门就会变大或变小，快把派对的东西藏进去！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: [Y, Y], O: it.O, w: it.b, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    it = R1[r]; item();
  }
  function open1g66(cb) {
    world(rm66("") + lay59(["dr"]) + gAt(40, 296, 0.8, fr59("Bolt", {})) + gAt(146, 296, 1, thn66("cake")) + lay59(["mo"]) + cor66() + lay59(["tl", "hd", "st"])); in28("st", bar66(0));
    function door(w, h) { in28("dr", gAt(DO66[0], DO66[1], 1, dor66(w, h, { c: "#2F6FD6" }) + R30(-19, -h * 0.6, 38, 40, 8, "#FFF3B0", "#E08A00", 5))); } door(DI66[0], DI66[1]);
    opn60("i1", 0, [[300, function () { run37(T(2200), function (v) { in28("mo", flp65(mo28({}), mix47(640, 540, v), 296, 0.86)); }, function () { run37(T(600), function (v) { in28("mo", flp65(mo28({}), 540 + 100 * v, 296, 0.86)); }); }); }], [3100, function () { SFX.pop39(); in28("tl", [444, 530].map(function (x, i) { return gAt(x, 186, 1, R30(-42, 42, 84, 9, 3, "#C98A45", "#5A3410", 4) + gAt(0, i ? 13 : 0, 1, R30(i ? -25 : -38, i ? -25 : -38, i ? 50 : 76, i ? 50 : 76, 10, "#fff", "#5B6B86", 6) + tt9("?", 0, i ? 12 : 18, i ? 36 : 54, K19, 800))); }).join("")); }], [3700, function () { hnd60(486, 206); }], [4700, function () { SFX.grw66(); run37(T(500), function (v) { door(mix47(62, 126, v), mix47(82, 164, v)); }, function () { later(function () { SFX.shr66(); run37(T(500), function (v) { door(mix47(126, 48, v), mix47(164, 66, v)); }); }, T(300)); }); }]], cb);
  }
