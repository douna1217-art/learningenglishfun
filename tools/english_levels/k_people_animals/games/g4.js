  /* ================= game 4: Say Cheese! Call the family into the picture ================= */
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g69(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X, C = [], L = R4.slice(0, r).map(function (q) { return q.id; }), Y = 322, K = 0.74, st = 0, cam = -1, F = [];
    world('<g pointer-events="none">' + gar69() + arc69() + "</g>" + lay59(["gr", "sd", "c0", "c1", "c2", "c3", "fly", "fx"]) + hits69(4) + lay59(["st", "sf", "fl"])); in28("st", bar69(9 + r)); [0, 1, 2, 3].forEach(function (i) { ends37("t", i, tap); });
    function grp(g) { in28("gr", gAt(300, 200, 1, grp69(L, g))); }
    function cnd(w, o) { return w === "mom" ? mum69(o) : ppl69(w, o || {}); }
    function kk(w) { return AD69[w] ? K : 0.98; }
    function one(i, h) { var w = C[i]; in28("c" + i, i === cam ? gAt(X[i], Y, 0.82, cam69(L)) : w || h ? gAt(X[i], Y, kk(w), h || cnd(w)) : ""); }
    function hot() { [0, 1, 2, 3].forEach(function (i) { in28("t" + i, X[i] !== undefined && (C[i] || i === cam) ? hitAt(X[i], 252, X.length === 4 ? 149 : 190, 156) : ""); }); }
    function come(N, cb) { C = ["", "", "", ""]; cam = -1; [0, 1, 2, 3].forEach(function (i) { one(i); }); hot(); run37(T(650), function (v) { in28("fly", N.map(function (w, i) { var a = X[i] < 300 ? -90 - 60 * i : 690 + 60 * i; return trv69(w, mix47(a, X[i], es39(v)), Y, kk(w), a < X[i] ? 1 : -1, v, 5, { mum: 1 }); }).join("")); }, function () { in28("fly", ""); C = N.slice(); while (C.length < 4) C.push(""); [0, 1, 2, 3].forEach(function (i) { one(i); }); hot(); cb(); }); }
    function item() { it = R4[r]; miss = false; st = 0; X = [100, 300, 500]; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); in28("fx", ""); grp(); come(it.A, ask); }
    function ask() { S.busy = false; ask69(my, S, "q4_" + it.id); }
    function tap(i) { if (!can28(my, S) || (!C[i] && i !== cam)) return; S.busy = true; hush(); note(""); if (i === cam) return shoot(); if (st === 2) return free(i); C[i] === it.id ? right(i) : wrong(i); }
    // from the front into the picture, u 0 ... 1
    function into(i, w, cb) { var p = PO69[w], a = [X[i], Y], b = [300 + p[0], 200 + p[1]]; C[i] = ""; one(i); hot(); SFX.boi55(); run37(T(760), function (v) { var q = arcp(a, b, v, 10); in28("fly", trv69(w, q[0], q[1], +mix47(kk(w), p[2], v).toFixed(3), b[0] < a[0] ? -1 : 1, v, 5, { mum: 1, face: "laugh" })); }, function () { in28("fly", ""); L.push(w); grp(); SFX.pop39(); cb(); }); }
    function right(i) { var w = it.id, n = wait60(2, next); mark(!miss, rcq55(it, "sc-")); into(i, w, function () { var p = PO69[w]; snd69(w); yes69(it); away(function () {}); in28("fx", tag69(w, 300 + p[0] * 0.9, 238)); confetti(16); say("a4_" + w, n); fst69(9 + r, 300 + p[0], 150, n); });
      function next() { later(function () { in28("fx", ""); r++; r < R4.length ? item() : ready(); }, T(450)); } }
    function away(cb) { var o = C.slice(); C = ["", "", "", ""]; [0, 1, 2, 3].forEach(function (i) { one(i); }); hot(); run37(T(450), function (v) { in28("fly", o.map(function (w, i) { if (!w) return ""; var f = X[i] < 300 ? -1 : 1; return trv69(w, X[i] + f * 320 * v * v, Y, kk(w), f, v, 4); }).join("")); }, function () { in28("fly", ""); cb(); }); }
    // the wrong one runs through the picture, and a funny photo is taken
    function wrong(i) {
      miss = true; no69(); var w = C[i], k = kk(w), a = [X[i], Y], f = X[i] <= 300 ? 1 : -1, b = [300 - f * 100, 208], c = [300 + f * 100, 208]; C[i] = ""; one(i); C[i] = w; SFX.boi55();
      run37(T(420), function (v) { in28("fly", trv69(w, mix47(a[0], b[0], v), mix47(a[1], b[1], v), k, b[0] < a[0] ? -1 : 1, v, 4)); }, function () { var d = 0; run37(T(720), function (v) { in28("fly", trv69(w, mix47(b[0], c[0], v), 208 - 24 * Math.abs(Math.sin(v * 9.4)), k, f, v, 5)); if (v > 0.5 && !d) { d = 1; SFX.cam38(); in28("fl", fls69()); snd69(w); F.push(w); side(); later(function () { in28("fl", ""); }, T(500)); } }, function () {
        in28("fly", gAt(c[0], c[1], k, omg69(w, {}))); /* it stops and looks, while the voice explains */ say("x_" + w, function () { run37(T(420), function (v) { in28("fly", trv69(w, mix47(c[0], a[0], v), mix47(c[1], a[1], v), k, a[0] < c[0] ? -1 : 1, v, 4)); }, function () { in28("fly", ""); one(i); ask(); }); }); }); });
    }
    function side() { in28("sd", F.slice(-2).map(function (w, i) { return gAt(i ? 64 : 536, 92, 0.6, '<g class="pop69">' + pho69(grp69(L) + '<g transform="translate(10 34) rotate(-16) scale(' + (AD69[w] ? 0.8 : 1.1) + ')">' + omg69(w, {}) + "</g>", i ? -7 : 7) + "</g>"); }).join("")); }
    function ready() { st = 1; X = [100, 300, 500]; C = ["", "", "", ""]; note(""); cam = 1; one(1); hot(); SFX.pop39(); S.busy = false; ask69(my, S, "cam"); }
    function shoot() { hot(); var k = st; say("chz", function () { SFX.cam38(); grp(1); in28("fl", fls69()); later(function () { in28("fl", ""); }, T(500)); var g = grp69(L, 1), i = cam; my17["ph" + (k === 1 ? 1 : 2)] = L.slice(); in28("sd", ""); cam = -1; one(i); hot(); SFX.chime();
        run37(T(700), function (v) { in28("fx", gAt(300, mix47(190, 170, v).toFixed(1), mix47(0.4, 1.7, es39(v)).toFixed(2), pho69(g, -3))); }, function () { confetti(30); later(function () { run37(T(500), function (v) { in28("fx", gAt(mix47(300, 536, v).toFixed(1), mix47(170, 92, v).toFixed(1), mix47(1.7, 0.6, v).toFixed(2), pho69(g, 6))); }, function () { in28("fx", ""); in28("sd", gAt(536, 92, 0.6, pho69(g, 6))); k === 1 ? choose() : last(); }); }, T(900)); }); }); }
    // the free picture: everybody the child calls comes, no pick is wrong
    function choose() { st = 2; title(GAMES[3], "🎁"); var e = panel.querySelector(".task"); if (e) e.innerHTML = "<b>🎁 You choose!</b><small>这次你来选！想叫谁就点谁，再点照相机拍照！</small>"; X = [76, 226, 376, 526]; come(D.FREE, function () { S.busy = false; ask69(my, S, "free"); }); }
    function free(i) { var w = C[i]; say("n_" + w); into(i, w, function () { snd69(w); in28("fx", tag69(w, 300 + PO69[w][0], 224, 0.7)); if (cam < 0) { cam = i; } one(cam); hot(); S.busy = false; var left = C.some(function (c) { return c; }); later(function () { in28("fx", ""); if (!S.busy) ask69(my, S, left ? "more" : "cam"); }, T(900)); }); }
    function last() { S.busy = true; S.over = true; run37(T(500), function (v) { in28("fly", C.map(function (w, i) { return w ? trv69(w, X[i] + (X[i] < 300 ? -300 : 300) * v, Y, kk(w), X[i] < 300 ? -1 : 1, v, 4) : ""; }).join("")); if (v === 0 || C.length) [0, 1, 2, 3].forEach(function (i) { in28("c" + i, ""); }); }, function () { in28("fly", ""); confetti(40); SFX.fanfare(); say("fin4", function () { later(function () { end69(done); }, T(400)); }); }); }
    pnl69("听一听要叫谁，点一点他，让他来拍照！", my, S, function () { ask69(my, S, S.k); });
    window.__d = function () { var o = [0, 1, 2, 3].filter(function (i) { return C[i] || i === cam; }); return { can: can28(my, S), X: o.map(function (i) { return X[i]; }), Y: o.map(function () { return 268; }), O: o.map(function (i) { return i === cam ? "cam" : C[i]; }), w: st === 0 ? it.id : cam >= 0 ? "cam" : C[o[0]], r: r, id: st === 0 ? it.id : "st" + st, st: st, L: L.slice(), k: S.k }; };
    item();
  }
  function open4g69(cb) {
    world('<g pointer-events="none">' + gar69() + arc69() + "</g>" + lay59(["cm", "st", "fl"])); in28("st", bar69(9));
    opn60("i4", 3, [[60, function () { run37(T(900), function (v) { in28("cm", gAt(mix47(700, 300, es39(v)).toFixed(1), 322 - 6 * Math.abs(Math.sin(v * 12)), 1.05, cam69())); }, function () { SFX.clo55(); }); }], [1500, function () { SFX.cam38(); in28("cm", gAt(300, 322, 1.05, cam69()) + shn69(300, 120) + shn69(230, 150) + shn69(372, 146)); }], [2700, function () { SFX.cam38(); in28("fl", fls69()); later(function () { in28("fl", ""); }, T(450)); later(function () { SFX.pop39(); in28("cm", gAt(300, 322, 1.05, cam69()) + gAt(300, 118, 1, '<g class="pop69">' + pho69(tt9("?", 0, 6, 110, "#E5324E", 800), -4) + "</g>")); }, T(500)); }]], cb);
  }
