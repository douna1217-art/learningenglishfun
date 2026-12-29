  /* ================= game 3: Paint the Sign. Pick the picture, then rub it onto the empty sign ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g79(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, way = 0, lx = 0, ly = 0, C = [], AR = null, hand = 0;
    world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["pt", "ov", "a0", "a1", "a2", "lt", "br", "fx"]) + hits69(3) + '<g id="t3" class="tapc" style="touch-action:none;cursor:grab"></g>' + lay59(["hd", "st", "sf"])); in28("st", bar69(6 + r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function sg(id, x, y) { mv73(id, SGX[0] + (x || 0) * SGX[2], SGX[1] + (y || 0) * SGX[2], SGX[2]); }
    function item(old) { it = R3[r]; miss = false; S.rub = 0; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); ["fx", "lt", "ov", "pt", "br", "hd", "t3"].forEach(function (k) { in28(k, ""); }); in28("bg", nea79(r, "day")); it.A.forEach(function (w, i) { in28("a" + i, crd79(w, XF75[i])); in28("t" + i, hitAt(XF75[i], 256, 190, 148)); }); if (old) SFX.pop39(); ask(); }
    function ask() { S.busy = false; ask69(my, S, "q3_" + it.id); }
    function tap(i) { if (!can28(my, S) || S.rub) return; S.busy = true; hush(); note(""); in28("lt", ""); SFX.pop(); it.A[i] === it.w ? right(i) : wrong(i); }
    // it gets onto the sign, there is no room, and it slides off with the wet paint
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], b = b79(w), many = m79(w), dx = r === 1 ? 34 : 0, h = many ? b === "fox" ? [-46, 0, 46].map(function (x, j) { return gAt(x, 36, 0.62, fox78("stand", { still: 1, who: j })); }).join("") : [-26, 18, 62].map(function (x) { return gAt(x, 34, 1.1, thg78("peach")); }).join("") : b === "fox" ? gAt(-36, 36, 0.58, fox78("stand", { still: 1 })) : b === "peach" ? gAt(0, 38, 1.5, thg78("peach")) : b === "box" ? gAt(0, 36, 1.1, thg78("box")) : rnb79(1);
      in28("ov", h); SFX.rub55(); sg("ov", dx); run37(T(1000), function (u) { sg("ov", dx + 5 * Math.sin(u * 38), 0); }, function () {
        SFX.sld57(); in28("br", [-60, -20, 24, 66].map(function (x, j) { return '<path d="M' + (300 + (x + dx) * 1.45) + ' 150 v' + (16 + j % 3 * 12) + '"' + s19(["#F07F2E", "#FF7F6B", "#E5324E", "#FFC93C"][j], 9) + "/>"; }).join(""));
        run37(T(800), function (u) { sg("ov", dx, 190 * u * u); }, function () { SFX.boi55(); in28("ov", ""); in28("br", ""); both79(it, i, XF75, ask, 1); });
      });
    }
    function right(i) {
      var w = it.w; mark(!miss, rcq55(it, "ps-")); yes79(w); SFX.chime(); in28("br", grp79(w, { still: 1, bare: 1, k: 2 })); [0, 1, 2].forEach(function (j) { in28("a" + j, ""); in28("t" + j, ""); });
      AR = r === 0 ? [-136, -36, -62, 36] : r === 1 ? [66, -30, 130, 34] : [-118, -34, 118, 36]; var k = kg79(w);
      run37(T(480), function (u) { mv73("br", mix47(XF75[i], SGX[0] + (AR[0] + AR[2]) / 2 * SGX[2], u), mix47(312, 170, u), k * mix47(1, 0.4, u)); }, function () { in28("br", ""); mv73("br", 0, 0, 1); start(); });
    }
    /* ---- rubbing: the picture comes out where the finger was; three taps do it as well ---- */
    function pen(x, y) { in28("br", r === 2 ? ["#E5324E", "#FFC93C", "#2F7FD9"].map(function (c, j) { return gAt(x - 16 + j * 16, y, 0.9, thg78("brush", { k: 2, c: c })); }).join("") : gAt(x, y, 1, thg78("brush", { k: 2, c: r ? "#FF7F6B" : "#F07F2E" }))); }
    function show() { in28("pt", '<clipPath id="cp79">' + C.map(function (c) { return '<circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="' + c[2] + '"/>'; }).join("") + '</clipPath><g clip-path="url(#cp79)">' + pcs79(b79(it.w)) + "</g>"); sg("pt"); }
    function blob(x, y, R) { var a = (x - SGX[0]) / SGX[2], b = (y - SGX[1]) / SGX[2]; C.push([Math.max(AR[0] + 8, Math.min(AR[2] - 8, a)), Math.max(AR[1] + 8, Math.min(AR[3] - 8, b)), R]); show(); }
    function start() {
      S.rub = 1; S.busy = false; S.tk = (S.tk || 0) + 1; C = []; way = 0; hand = 1; note("🖌️ 用手指在招牌上涂一涂！"); in28("hd", '<g id="hn">' + hnp57() + "</g>"); in28("t3", R30(90, 28, 420, 160, 20, "#fff").replace("/>", ' fill-opacity="0"/>'));
      var cx = SGX[0] + (AR[0] + AR[2]) / 2 * SGX[2], a = r === 2 ? 110 : 34, h = lop55(function (g, q) { if (!hand || !S.rub) { q.on = 0; in28("hd", ""); return; } pos40("hn", cx + a * Math.sin(g / 330), 104, 1); if (g > 9000) { q.on = 0; hand = 0; in28("hd", ""); run37(1200, function (u) { if (S.rub) { var x = cx - a + 2 * a * (u * 3 % 1), y = 66 + 60 * u; pen(x, y); blob(x, y, r === 2 ? 34 : 26); } }, full); } }); S.h = h;
    }
    drag60("t3", function (x, y) { if (!can28(my, S) || !S.rub) return false; hand = 0; lx = x; ly = y; way += 110; SFX.rub55(); pen(x, y); blob(x, y, r === 2 ? 50 : 24); if (way > 420) full(); }, function (x, y) { if (!S.rub || !can28(my, S)) return; var d = Math.abs(x - lx) + Math.abs(y - ly); if (d < 9) return; way += d; lx = x; ly = y; if (C.length % 3 === 0) SFX.rub55(); pen(x, y); blob(x, y, r === 2 ? 34 : 20); if (way > (r === 2 ? 620 : 460)) full(); }, function () { if (S.rub) in28("br", ""); });
    function full() {
      if (!S.rub) return; S.rub = 0; S.busy = true; hand = 0; note(""); ["br", "hd", "t3", "pt"].forEach(function (k) { in28(k, ""); }); in28("bg", nea79(r === 2 ? 2 : r + 1, "day")); if (r === 2) { in28("pt", rnb79() + pcs79("fox") + pcs79("peach")); sg("pt"); }
      var n = wait60(2, next), px = SGX[0] + (AR[0] + AR[2]) / 2 * SGX[2]; SFX.sqz33(); in28("fx", tag79(it.w, 300, 236, 1.1) + shn69(px - 50, 70) + shn69(px + 50, 80)); confetti(20); say("a3_" + it.id, n); fst69(6 + r, px, 100, n);
    }
    function next() { later(function () { r++; r < R3.length ? item(1) : last(); }, T(700)); }
    // now the name comes onto the sign, and the voice reads it
    function last() { S.busy = S.over = true; in28("fx", ""); in28("pt", ""); in28("bg", nea79(3, "day")); in28("ov", '<g class="pop69">' + "</g>"); SFX.fanfare(); confetti(36); run37(T(500), function (u) { mv73("bg", 300 * (1 - (1 + 0.04 * Math.sin(u * 3.14))), 100 * (1 - (1 + 0.04 * Math.sin(u * 3.14))), 1 + 0.04 * Math.sin(u * 3.14)); }); in28("br", fox78("dance")); mv73("br", 300, 318, 1.05); say("fin3", function () { later(done, T(500)); }); }
    pnl69("听一听要画什么，点一点它！", my, S, function () { ask69(my, S, "q3_" + it.id); });
    window.__c = function () { var ru = !!S.rub, o = hk73(S, my, ru ? [SGX[0] + (AR[0] + AR[2]) / 2 * SGX[2]] : XF75, ru ? [104] : [256, 256, 256], ru ? ["rub"] : it.A, { w: ru ? "rub" : it.w, r: r, id: it.id }); o.st = ru ? 1 : 0; return o; };
    item();
  }
  function open3g79(cb) {
    world('<g pointer-events="none">' + nea79(0, "day") + "</g>" + lay59(["ck", "bk", "st"])); in28("st", bar69(6)); in28("ck", fox78("run", { spoons: 0 })); in28("bk", bck79(0, 0, 0.8, "#2F93D6"));
    run37(T(1300), function (u) { mv73("ck", mix47(-60, 300, u), 316, 1.1); mv73("bk", mix47(-6, 354, u), 316, 1); }, function () { in28("ck", fox78("point")); SFX.pop39(); });
    opn60("i3", 2, [[2600, function () { in28("ck", ""); in28("bk", R3[0].A.map(function (w, i) { return '<g class="pop69">' + crd79(w, XF75[i]) + "</g>"; }).join("")); mv73("bk", 0, 0, 1); SFX.pop39(); }]], cb);
  }
