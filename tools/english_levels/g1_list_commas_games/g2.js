  /* ================= game 2: Zip It Over! The commas in the list say how many things the guest wants ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g67(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [111, 111], Y = [172, 279], FT = [206, 313], K = 0.92, O, W, st, GX = 520, EX = 396;
    world('<g pointer-events="none">' + zip67() + "</g>" + '<g id="p0" class="tapc"></g><g id="p1" class="tapc"></g>' + lay59(["gu", "tr", "fx", "se", "fly", "st", "sf"])); in28("st", bar67(4 + r));
    function guest(o) {
      o = o || {}; var i = it.id, h; if (i === "trio") h = gAt(494, 286, 0.76, who67("Dino", o)) + gAt(560, 292, 0.76, who67("Mia", o)) + gAt(526, 314, 0.8, who67("Ben", o)); else h = gAt(i === "gma" ? 548 : GX, i === "gma" ? 296 : 304, 0.9, who67(it.who, o)) + (i === "gma" ? gAt(508, 318, 0.72, pot67(o.pink)) : i === "mo" ? gAt(GX, 250, 1, '<path d="M-27 -6 Q0 12 27 -6 L24 8 Q0 22 -24 8Z" fill="#E5324E"' + s19("#7E1230", 4) + '/><path d="M12 8 L20 36 H4 L4 12Z" fill="#E5324E"' + s19("#7E1230", 4) + "/>") : "");
      in28("gu", (o.shk ? '<g class="shk64">' : "<g>") + h + "</g>" + (i === "gma" ? gAt(578, 320, 0.72, jug67(o.ice)) : ""));
    }
    function sent(o) { in28("se", '<path d="M440 88 L' + (it.id === "gma" ? 540 : it.id === "trio" ? 540 : 520) + ' 178 L486 88Z" fill="#FFFDF3"' + s19("#8A5628", 5) + "/>" + (o = o || {}, o.max = 540, sg67(W, st, 306, 66, o).h)); }
    function item() {
      it = R2[r]; miss = false; O = it.up ? [it.B, it.P] : [it.P, it.B]; W = [it.a].concat(it.L.slice(0, -1), ["and", it.L[it.L.length - 1] + "."]); st = it.L.length === 3 ? { 1: 1, 2: 1 } : {}; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); guest(); sent({ pop: 1 }); in28("tr", ""); in28("fx", ""); ask("q2_" + it.id);
    }
    function lay() { [0, 1].forEach(function (i) { in28("p" + i, gAt(X[i], FT[i], K, tra67(O[i])) + hitAt(X[i], Y[i], 206, 102)); }); }
    function ask(k) { S.over = false; guest(); lay(); S.busy = false; if (k) say(k); }
    [0, 1].forEach(function (i) { ends37("p", i, function () { if (can28(my, S)) pick(i); }); });
    // the basket goes up to the rope and slides over the water
    function tray(x, y, L) { in28("tr", gAt(x, y, K, tra67(L))); }
    function pick(i) {
      S.busy = true; hush(); note(""); in28("p" + i, ""); var L = O[i], ok = L === it.P, x0 = ZA67[0] + 30, hk = 112 * K; SFX.whoosh();
      run37(T(340), function (v) { tray(mix47(X[i], x0, es39(v)), mix47(FT[i], zy67(x0) + hk, es39(v)), L); }, function () {
        SFX.zip61(); run37(T(820), function (v) { var x = mix47(x0, EX, v * v); tray(x, zy67(x) + hk, L); in28("fx", pul67(x)); }, function () { run37(T(260), function (v) { tray(EX, mix47(zy67(EX) + hk, 310, v), L); }, function () { SFX.plop34(); ok ? good() : bad(i); }); }); });
    }
    function good() {
      S.over = true; mark(!miss, rcq55(it, "zp-")); ok31("<b>" + it.vt + "</b>"); var w = wait60(2, next); say("a2_" + it.id, w); guest({ up: 1, f: "laugh", ice: 1 }); SFX.cheer();
      run37(T(1300), function (v) { in28("tr", gAt(EX, 310, K, tra67([], { no: 1 })) + it.P.map(function (t, i) { var d = it.P.length > 2 ? 58 : 82, u = Math.max(0, Math.min(1, v * 1.5 - i * 0.24)); return gAt(EX + (i - (it.P.length - 1) / 2) * d * K, 299 - 46 * Math.sin(u * 3.14), 0.68 * K, fod67(t)); }).join("")); }, w);
    }
    function next() { fst67(4 + r, EX, 220, function () { confetti(12); later(function () { r++; r < R2.length ? item() : last(); }, T(250)); }); }
    // the wrong food: something funny happens to the guest, then the basket slides back
    function bad(i) {
      miss = true; var L = O[i], id = it.id, n = 0, rest = { kim: ["cream", "corn"], gma: ["corn"], trio: ["bread"], mo: ["soup", "bread"] }[id], fl = { kim: "ice", gma: "icecream", trio: "chsoup", mo: "chicken" }[id], to = { kim: [520, 217, 0.62, 0], gma: [508, 268, 0.62, 180], trio: [526, 258, 0.6, 180], mo: [520, 228, 0.66, 0] }[id];
      guest({ f: "o" }); function left() { in28("tr", gAt(EX, 310, K, tra67(rest))); } left(); SFX.boi55();
      run37(T(620), function (v) { in28("fly", '<g transform="translate(' + mix47(EX - 40, to[0], v).toFixed(1) + " " + (mix47(290, to[1], v) - 70 * Math.sin(v * 3.14)).toFixed(1) + ") rotate(" + (to[3] * v).toFixed(0) + ") scale(" + to[2] + ')">' + fod67(fl) + "</g>"); }, function () {
        if (id === "gma") { SFX.spl67(); guest({ pink: 1 }); in28("fx", [[-22, -8], [24, -14], [2, -40]].map(function (p) { return '<circle cx="' + (508 + p[0]) + '" cy="' + (284 + p[1]) + '" r="8" fill="#FF9BB3"' + s19("#A81F52", 3) + "/>"; }).join("")); } else if (id === "trio") { SFX.spl67(); in28("fx", [[-30, 6], [30, 8], [-22, 34], [26, 36]].map(function (p) { return '<circle cx="' + (526 + p[0]) + '" cy="' + (236 + p[1]) + '" r="6" fill="#FFD75A"' + s19("#B88A00", 3) + "/>"; }).join("")); } else { SFX.clo55(); if (id === "kim") guest({ f: "o", shk: 1 }); }
        later(function () { var e = wait60(2, function () { ask("a2_" + id); }); say(wrong33("e2_" + id), e); later(function () { in28("fly", ""); in28("fx", ""); guest(); back(i, e); }, T(1500)); }, T(700)); });
    }
    function back(i, cb) { var L = O[i], x0 = ZA67[0] + 30, hk = 112 * K; SFX.zip61(); run37(T(800), function (v) { var x = mix47(EX, x0, es39(v)); tray(x, zy67(x) + hk, L); in28("fx", pul67(x)); }, function () { in28("fx", ""); run37(T(300), function (v) { tray(mix47(x0, X[i], es39(v)), mix47(zy67(x0) + hk, FT[i], es39(v)), L); }, function () { in28("tr", ""); lay(); cb(); }); }); }
    function last() { S.busy = true; ["p0", "p1", "tr", "se", "fx"].forEach(function (k) { in28(k, ""); }); it = R2[2]; guest({ up: 1, f: "laugh" }); in28("tr", gAt(400, 312, 0.8, who67("Grandma", { up: 1 })) + gAt(352, 318, 0.72, who67("Mo")) + gAt(110, 316, 0.92, bot67({ L: [-42, -84], R: [42, -84] }))); confetti(40); SFX.fanfare(); say("fin2", function () { later(done, T(400)); }); }
    pn31("<b>Tap the right basket!</b>", "岛上的朋友饿了！看清楚清单，点对的篮子，它就会滑过去！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("a2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: [0, 1], w: O[0] === it.P ? 0 : 1, r: r, over: S.over, id: it.id, n: "a2_" + it.id }; };
    item();
  }
  function open2g67(cb) {
    world(zip67() + gAt(512, 304, 0.94, who67("Kim", {})) + lay59(["tl", "tr", "hd", "st"])); in28("st", bar67(4));
    opn60("i2", 1, [[900, function () { SFX.pop39(); in28("tl", '<path d="M440 88 L512 176 L486 88Z" fill="#FFFDF3"' + s19("#8A5628", 5) + "/>" + sg67(["I want", "...", "and", "..."], {}, 330, 66, {}).h); }], [2700, function () { SFX.pop39(); in28("tr", gAt(111, 206, 0.92, tra67([], { no: 1 })) + gAt(111, 313, 0.92, tra67([], { no: 1 }))); }], [3700, function () { swp67([130, 130], 180, 296); }]], cb);
  }
