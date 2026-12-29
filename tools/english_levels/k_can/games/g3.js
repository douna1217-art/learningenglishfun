  /* ================= game 3: Four Ways. The friend that is named goes its way over the island and brings a thing for the show ================= */
  var Y75 = 306, XF75 = [104, 300, 496];
  function pth75(w, i) { var x = XF75[i], b = WB75[w]; return w === "bird" ? [[0, x, Y75, "fly"], [1100, b[0] - 30, b[1] + 30, "fly", {}, 0, 0, 8]] : w === "fish" ? [[0, x, Y75, "swim"], [620, 126, 196, "swim", {}, 0, 1, 70], [560, b[0] + 30, b[1] + 42, "swim", {}, 0, 1]] : [[0, x, Y75, "run"], [560, b[0], 196, "run", {}, 0, 1], [900, b[0], b[1] + 54, "climb", { bare: 1 }]]; }
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g75(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, hold = -1, sx = 0, sy = 0, Q = ["bird", "fish", "monkey"];
    world('<g pointer-events="none">' + isl75() + "</g>" + lay59(["bn", "th", "p0", "p1", "p2", "a0", "a1", "a2", "bk", "fx"]) + [0, 1, 2].map(function (i) { return '<g id="t' + i + '" class="tapc" style="touch-action:none;cursor:grab">' + hitAt(XF75[i], 256, 190, 148) + "</g>"; }).join("") + lay59(["st", "sf"])); in28("st", bar69(6 + r));
    function bun() { in28("bn", ["bird", "fish", "monkey", "dog"].filter(function (w) { return Q.slice(0, r).indexOf(w) < 0; }).map(function (w) { return gAt(WB75[w][0], WB75[w][1], w === "dog" ? 0.62 : 0.74, bnd75()); }).join("")); in28("th", Q.slice(0, r).map(function (w, i) { return gAt(202 + i * 196, 214, 0.5, thg75(w)); }).join("")); }
    function put(i, v, o) { var w = it.A[i]; in28("a" + i, fig75(w, v || (w === "fish" ? "swim" : "stand"), o)); mv73("a" + i, XF75[i], Y75, 1); }
    function item(old) { it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("fx", ""); in28("bk", ""); bun(); it.A.forEach(function (w, i) { in28("p" + i, w === "fish" ? pol75(XF75[i], 304) : ""); put(i); }); if (old) SFX.pop39(); ask(); }
    function ask() { S.busy = false; ask69(my, S, "q3_" + it.id); }
    [0, 1, 2].forEach(function (i) {
      drag60("t" + i, function (x, y) { if (!can28(my, S) || hold >= 0) return false; hold = i; sx = x; sy = y; }, function (x, y) { if (hold !== i || !can28(my, S)) return; mv73("a" + i, XF75[i] + x - sx, Y75 + y - sy, 1.06); }, function (x, y, no) { if (hold !== i) return; hold = -1; if (!can28(my, S)) return; var d = Math.abs(x - sx) + Math.abs(y - sy); if (no || d > 14 && y > 214) return put(i); pick(i, d > 14 ? [XF75[i] + x - sx, Y75 + y - sy] : 0); });
    });
    function pick(i, p) { S.busy = true; hush(); note(""); SFX.pop(); it.A[i] === it.w ? right(i, p) : wrong(i, p); }
    // looks up, shakes the head and stays here
    function wrong(i, p) {
      miss = true; no75(); var w = it.A[i], a = p || [XF75[i], Y75], n = wait60(2, function () { in28("fx", ""); put(i); ask(); }); SFX.boi55();
      run37(T(p ? 420 : 20), function (u) { mv73("a" + i, mix47(a[0], XF75[i], u), mix47(a[1], Y75, u), 1); }, function () { if (w === "penguin") { in28("a" + i, fig75(w, "sad", { wet: 1 })); } say("n_" + w, n); in28("fx", tt9("?", XF75[i] + 62, 220, 46, "#C24A12", 800)); run37(T(1100), function (u) { mv73("a" + i, XF75[i] + 9 * Math.sin(u * 25) * (1 - u), Y75, 1, 5 * Math.sin(u * 25) * (1 - u)); }, n); });
    }
    function right(i, p) {
      var w = it.w, n = wait60(3, next), P = pth75(w, i), b = WB75[w]; if (p) { P[0][1] = p[0]; P[0][2] = p[1]; } mark(!miss, rcq55(it, "fw-")); yes75(w, CAN74[w]); snd75(CAN74[w]); in28("fx", sen75(w, CAN74[w], 300, 290, 0.6)); say("a3_" + it.id, n);
      if (w === "fish") later(SFX.spl68, T(560));
      run75("a" + i, w, 1, P, function () {
        SFX.pop39(); r++; bun(); r--; var id = Q[r], f = w === "bird" ? "fly" : w === "fish" ? "swim" : "run", s = P[P.length - 1]; in28("th", Q.slice(0, r).map(function (z, j) { return gAt(202 + j * 196, 214, 0.5, thg75(z)); }).join(""));
        // it brings the bundle: the fish pushes it, the bird carries it, the monkey holds it
        in28("a" + i, fig75(w, w === "monkey" ? "jump" : f, { still: w === "monkey", bare: 1 })); run37(T(1000), function (u) { var x = mix47(s[1], XF75[i], u), y = mix47(s[2], Y75, u) - (w === "fish" ? 160 : 40) * u * (1 - u); mv73("a" + i, x, y, 1); in28("bk", gAt((x + (w === "fish" ? 34 : 0)).toFixed(1), (w === "bird" ? y + 14 : w === "monkey" ? y - 104 : y - 66).toFixed(1), 0.74, bnd75())); }, function () {
          SFX.poof(); in28("bk", ""); in28("fx", gAt(300, 262, 1, '<g class="pop69"><ellipse cy="-26" rx="104" ry="62" fill="#fff"' + s19("#FFC93C", 6) + "/>" + gAt(0, 12, 1.45, thg75(id)) + "</g>") + shn69(196, 206) + shn69(406, 214)); put(i); if (XF75[i] === 300) mv73("a" + i, 300, 180, 0.8); SFX.chime(); confetti(16); fst69(6 + r, 300, 200, n); later(n, T(1300));
        });
      });
    }
    function next() { later(function () { r++; r < R3.length ? item(1) : last(); }, T(500)); }
    function last() { S.busy = true; in28("bk", ""); [0, 1, 2].forEach(function (i) { in28("p" + i, ""); in28("a" + i, '<g class="hop69" style="animation-delay:-' + i * 0.2 + 's">' + [fig75("monkey", "wave"), "", fig75("penguin", "happy")][i] + "</g>"); mv73("a" + i, XF75[i] + (i - 1) * 10, Y75, 1); }); bun(); in28("th", ""); in28("fx", [["bird", 212], ["fish", 300], ["monkey", 388]].map(function (q) { return '<g class="pop69" style="transform-origin:' + q[1] + 'px 300px">' + gAt(q[1], 310, 1, thg75(q[0])) + "</g>"; }).join("")); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(400)); }); }
    pnl69("听一听谁去拿东西，点一点它（拖过去也行）！", my, S, function () { ask69(my, S, "q3_" + it.id); });
    window.__c = function () { return hk73(S, my, XF75, [256, 256, 256], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open3g75(cb) {
    var B = ["fish", "monkey", "bird", "dog"]; world('<g pointer-events="none">' + isl75() + "</g>" + lay59(["bn", "a0", "a1", "a2", "st"])); in28("st", bar69(6)); in28("a1", gAt(300, 316, 0.95, cap74("wave")));
    function b(on) { in28("bn", B.map(function (w, i) { return '<g class="' + (on ? "hop69" : "") + '" style="animation-delay:-' + i * 0.14 + 's">' + gAt(WB75[w][0], WB75[w][1], w === "dog" ? 0.62 : 0.74, bnd75()) + "</g>"; }).join("")); } b(0);
    opn60("i3", 2, [[2000, function () { SFX.chime(); in28("a1", gAt(300, 316, 0.95, cap74("point"))); b(1); }], [5000, function () { b(0); in28("a1", ""); SFX.pop39(); R3[0].A.forEach(function (w, i) { in28("a" + i, (w === "fish" ? pol75(0, -2) : "") + '<g class="hop69">' + fig75(w, w === "fish" ? "swim" : "stand") + "</g>"); mv73("a" + i, XF75[i], Y75, 1); }); }]], cb);
  }
