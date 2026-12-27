  /* ================= game 3: Day Taxi. The taxi stops at the date on its sign; one tap on the wrong part turns the drum to the date of the ticket ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g66(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, TX = 270, TY = 324, X = DX66.map(function (x) { return TX + x; }), Y = TY - 106, C, rot = 0;
    world(lay59(["bg", "tk", "tx"]) + [0, 1, 2].map(function (i) { return '<g id="p' + i + '" class="tapc"></g>'; }).join("") + lay59(["ld", "fly", "fx", "st", "sf"])); in28("st", bar66(8 + r));
    function taxi(dx) { in28("tx", rod66() + gAt(TX + (dx || 0), TY, 1, tax66({ r: rot }))); in28("ld", gAt(TX + (dx || 0) + 186, 270, 1, lod66(Math.min(3, r)))); }
    function drum(i, u, t2) { in28("p" + i, (S.wv ? '<g class="chm65">' : "<g>") + dru66(i, C[i], u, t2) + "</g>" + hitAt(0, 8, Math.max(DW66[i], 80) + (i ? 0 : 6), 84)); pos40("p" + i, X[i], TY - 110, 1); }
    function drums() { [0, 1, 2].forEach(function (i) { drum(i); }); }
    // the calendar pages fly by, then the taxi stands in another day
    function trip(k, ok, cb) {
      SFX.eng40(); SFX.whoosh(); var P = [0, 1, 2, 3, 4, 5, 6, 7]; run37(T(1000), function (v) { rot = 1200 * v; taxi(5 * Math.sin(v * 60)); in28("fly", R30(0, 30, 600, 232, 0, "#7CC4EE") + P.map(function (i) { var x = 700 - ((v * 1500 + i * 190) % 1500), y = 70 + i * 53 % 160; return '<g transform="translate(' + x.toFixed(0) + " " + y + ") rotate(" + ((i % 2 ? 1 : -1) * 300 * v).toFixed(0) + ') scale(.44)">' + pag66(MON66[(i * 5 + r) % 12].slice(0, 3), String(1 + i * 4)) + "</g>"; }).join("") + gAt(TX, TY, 1, tax66({ r: rot })) + gAt(TX + 186, 270, 1, lod66(Math.min(3, r)))); }, function () { in28("fly", ""); in28("bg", plc66(k, ok)); taxi(0); bz(523, 0, 0.1, "square", 0.12); bz(659, 0.12, 0.14, "square", 0.12); cb(); });
    }
    function item() { it = R3[r]; miss = false; C = it.tx.slice(); title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("fx", ""); in28("tk", ""); [0, 1, 2].forEach(function (i) { in28("p" + i, ""); }); S.busy = true; trip(it.id, 0, function () { drums(); ask(1); }); }
    function ask(f) { S.over = false; C = it.tx.slice(); in28("fx", ""); if (!f) in28("bg", plc66(it.id, 0)); taxi(0); drums(); in28("tk", '<g class="' + (f ? "pop28" : "") + '">' + gAt(140, 84, 1, tick66(it.tk)) + "</g>"); S.wv = 0; S.busy = false; if (it.id === "pty") SFX.lok66(); say("q3_" + it.id); }
    [0, 1, 2].forEach(function (i) { ends37("p", i, function () { if (can28(my, S)) turn(i); }); });
    function spin(i, to, cb) { var N = 6, l = [C[i]], j, n = 0; for (j = 1; j < N; j++) l.push(i === 0 ? MON66[(MON66.indexOf(to) + 12 - N + j) % 12] : i === 1 ? String(1 + (+to + 30 - N + j) % 30) : String(+to - N + j)); l.push(to); run37(T(900), function (v) { var u = es39(v) * N, k = Math.min(N - 1, Math.floor(u)); if (k > n) { n = k; bz(420 + 40 * k, 0, 0.04, "square", 0.12); } C[i] = l[k]; drum(i, Math.min(0.999, u - k) || 0.001, l[k + 1]); }, function () { C[i] = to; drum(i); SFX.clk61(); cb(); }); }
    function turn(i) {
      S.busy = true; hush(); note(""); var ok = i === it.w, k = ["month", "day", "year"][i]; if (ok) return spin(i, it.tk[i], good);
      miss = true; spin(i, [it.tk[0] === "November" ? "October" : "November", "29", "2127"][i], function () { trip(k, 0, function () { if (i === 0) SFX.sld57(); if (i === 1) { bz(330, 0, 0.3, "sine", 0.25); bz(294, 0.4, 0.5, "sine", 0.25); } if (i === 2) [880, 1175, 988, 1319].forEach(function (f, q) { bz(f, q * 0.12, 0.09, "square", 0.1); }); later(function () { S.wv = 1; say(wrong33("e3_" + k), function () { trip(it.id, 0, function () { ask(); }); }); }, T(900)); }); });
    }
    function good() {
      S.over = true; mark(!miss, rcq55(it, "tx-")); trip(it.id, 1, function () { SFX.chime(); ok31("<b>" + it.vt + "</b>"); confetti(14); var w = wait60(2, next); if (it.id === "pty") SFX.fanfare(); say("a3_" + it.id, w);
        later(function () { if (r > 2) return w(); var p = [[364, 102], [426, 180], [474, 180]][r], q = [38, 76, 114][r]; run37(T(900), function (v) { in28("fx", gAt(mix47(p[0], TX + 186 + q, es39(v)), mix47(p[1], 270, es39(v)) - 60 * Math.sin(v * 3.14), mix47(1, 0.7, v), r === 0 ? ice60() : bsk66(r === 1 ? "a" : "s"))); }, function () { in28("fx", ""); SFX.pop39(); in28("ld", gAt(TX + 186, 270, 1, lod66(r + 1))); later(w, T(600)); }); }, T(1300)); });
    }
    function next() { fst66(8 + r, 420, 180, function () { later(function () { r++; r < R3.length ? item() : last(); }, T(250)); }); }
    function last() { S.busy = true; confetti(30); SFX.cheer(); in28("tk", ""); say("fin3", function () { later(done, T(500)); }); }
    pn31("<b>Look at the ticket! Tap the wrong part on the taxi!</b>", "车票和出租车上的日期，有一个部分不一样。点出租车上不对的那个部分！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: [Y, Y, Y], O: ["month", "day", "year"], w: ["month", "day", "year"][it.w], r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    it = R3[r]; item();
  }
  function open3g66(cb) {
    world('<g id="bg">' + plc66("day") + "</g>" + rod66() + gAt(270, 324, 1, tax66({})) + DX66.map(function (x, i) { return gAt(270 + x, 214, 1, dru66(i, "?")); }).join("") + lay59(["tk", "hd", "st"])); in28("st", bar66(8));
    opn60("i3", 2, [[2300, function () { SFX.pop39(); in28("tk", '<g class="pop28">' + gAt(140, 84, 1, tick66(["?", "?", "?"])) + "</g>"); }], [3900, function () { hnd60(300, 214); }]], cb);
  }
