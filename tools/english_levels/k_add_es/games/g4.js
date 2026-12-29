  /* ================= game 4: Open the Gate! Who is named may drive in; the foxes bring buckets and spoons. Then the child drums and the foxes play it back ================= */
  var FY79 = [[232, 1], [300, 0], [368, 2]];
  function sml79(v, b) { return FY79.map(function (q) { return gAt(q[0], 222, 0.62, b ? drf79(q[1], CB79[q[1]], v, { hat: q[1] ? 0 : 1, off: q[1] * 0.13 }) : fox78(v || "stand", { who: q[1] }) + bag79(34, 2, 0.8)); }).join(""); }
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g79(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false;
    world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["g0", "g1", "g2", "lt", "a0", "a1", "a2", "bd", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(9 + r)); [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(XF75[i], 256, 190, 148)); ends37("t", i, tap); });
    function gate(i, u) { in28("g" + i, gat79(XF75[i], u)); }
    function put(i, v) { in28("a" + i, grp79(it.A[i], { who: 3, v: v })); mv73("a" + i, XF75[i], 314, kg79(it.A[i])); }
    function item(old) { it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); ["fx", "lt", "bd"].forEach(function (k) { in28(k, ""); }); in28("bg", eve79(r)); it.A.forEach(function (w, i) { gate(i, 0); put(i); }); if (old) SFX.pop39(); ask(); }
    function ask() { S.busy = false; ask69(my, S, "q4_" + it.id); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); in28("lt", ""); SFX.pop(); SFX.sqz33(); run37(T(360), function (u) { gate(i, es39(u)); }, function () { it.A[i] === it.w ? right(i) : wrong(i); }); }
    // they really come, and there is a muddle; then they roll back and the gate shuts
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], b = b79(w), k = kg79(w), x = XF75[i], L = "";
      if (b === "bus") { SFX.bus79(); later(SFX.bus79, T(330)); if (m79(w)) later(SFX.hrn55, T(600)); } else { put(i, "jump"); SFX.gig55(); if (w === "fox") L = [0, 1, 2, 3, 4].map(function (j) { return '<g id="lz' + j + '">' + R30(-13, -9, 26, 18, 2, "#fff", K19, 3) + '<path d="M-12 -8 L0 2 L12 -8" fill="none"' + s19(K19, 2.6) + "/></g>"; }).join(""); in28("fx", L); }
      run37(T(1200), function (u) { mv73("a" + i, x + (b === "bus" ? 5 * Math.sin(u * 44) : 0), 314 - 26 * Math.min(1, u * 3), k); if (L) for (var j = 0; j < 5; j++) pos40("lz" + j, x + (j - 2) * 44 * u, 270 - 130 * Math.sin(u * 3.14) + 40 * u, 1); }, function () { in28("fx", ""); put(i); run37(T(420), function (u) { mv73("a" + i, x, 288 + 26 * u, k); gate(i, 1 - u); }, function () { SFX.clo55(); both79(it, i, XF75, ask); }); });
    }
    function right(i) {
      var w = it.w, k = kg79(w), x = XF75[i], n = wait60(3, next), L = w === "bus", xm = mix47(x, 300, 0.12); mark(!miss, rcq55(it, "ps-")); yes79(w); say("a4_" + it.id, n); if (w === "foxes") put(i, "run"); else { SFX.bus79(); }
      run37(T(800), function (u) { mv73("a" + i, mix47(x, xm, u), mix47(314, 206, u) - (w === "foxes" ? 8 * Math.abs(Math.sin(u * 16)) : 0), k * mix47(1, 0.62, u)); }, function () {
        if (w === "foxes") { in28("a" + i, ""); in28("bd", sml79("stand")); SFX.pop39(); return later(function () { SFX.poof(); in28("bd", sml79("drum", 1)); end(); var j = 0; (function b() { if (my !== run || j++ > 7) return; SFX.bkt79(); later(b, T(210)); })(); }, T(1100)); }
        // at the tables the guests get out, then the bus drives on to its place
        SFX.hrn55(); run37(T(900), function (u) { flp55("a" + i, mix47(xm, L ? -90 : 720, u * u), 204, k * 0.62, L ? 1 : 0); }, function () { in28("a" + i, ""); }); in28("bg", eve79(r + 1, "clap")); SFX.cheer(); end();
      });
      function end() { gate(i, 0); [0, 1, 2].forEach(function (j) { if (j !== i) in28("a" + j, ""); }); in28("fx", tag79(w, 300, 262, 1.05) + (w === "foxes" ? "" : shn69(L ? 110 : 474, 100) + shn69(L ? 168 : 540, 104))); confetti(20); fst69(9 + r, w === "foxes" ? 300 : L ? 138 : 506, 130, n); later(n, T(1500)); }
    }
    function next() { later(function () { in28("bg", eve79(r + 1)); r++; r < R4.length ? item(1) : last(); }, T(350)); }
    function last() { S.busy = S.over = true; in28("fx", ""); [0, 1, 2].forEach(function (i) { ["a", "g", "t"].forEach(function (k) { in28(k + i, ""); }); }); in28("bg", eve79(3, "clap")); in28("bd", sml79("drum", 1)); SFX.fanfare(); confetti(30); say("fin4", function () { later(function () { fre79(done); }, T(400)); }); }
    pnl69("听一听给谁开门，点一点！", my, S, function () { ask69(my, S, S.k); });
    window.__d = function () { return hk73(S, my, XF75, [256, 256, 256], it.A, { w: it.w, r: r, id: it.id, fr: -1 }); };
    item();
  }
  function open4g79(cb) {
    world('<g pointer-events="none">' + eve79(0) + "</g>" + lay59(["g0", "g1", "g2", "fx", "st"])); in28("st", bar69(9)); [0, 1, 2].forEach(function (i) { in28("g" + i, gat79(XF75[i], 0)); });
    opn60("i4", 3, [[1100, function () { SFX.bus79(); in28("fx", R4[0].A.map(function (w, i) { return gAt(XF75[i], 314, kg79(w), '<g class="hop69">' + grp79(w, { who: 3 }) + "</g>"); }).join("")); }]], cb);
  }
  /* ---- free: the child drums any rhythm, the foxes play it back; the curtain starts the show ---- */
  function fre79(done) {
    run++; var my = run, S = { busy: false }, B = [], t0 = 0, tok = 0, on = false; title(GAMES[3], "🎁");
    world('<g pointer-events="none">' + sta79() + '<g id="cu">' + cur79(0) + '</g><g id="sw"></g></g>' + lay59(["bd", "bk", "nt"]) + '<g id="t1" class="tapc">' + R30(0, 32, 600, 150, 0, "#fff").replace("/>", ' fill-opacity="0"/>') + '</g><g id="t0" class="tapc">' + hitAt(300, 252, 260, 156) + "</g>" + lay59(["st"])); in28("st", bar69(12));
    in28("sw", '<g class="sng12" style="transform-origin:90px 40px">' + '<path d="M50 40 L62 74 M130 40 L118 74"' + s19(K19, 5) + "/>" + R30(24, 72, 132, 54, 12, "#FFE14D", K19, 5) + tt9("Show ▶", 90, 109, 30, "#1E2A4A", 800) + "</g>"); in28("bd", bnd79("stand", 232)); in28("bk", bck79(0, 0, 1.45, "#3FA9F5")); mv73("bk", 300, 326, 1);
    pnl69("敲敲小桶！点一点幕布，演出开始！", my, S, function () { ask69(my, S, "free"); }); var e = panel.querySelector(".task"); if (e) e.innerHTML = "<b>🪣 Drum!</b><small>敲敲你的小桶，狐狸们会跟着敲！点一点幕布，演出开始！</small>";
    function hit(id, x, y) { run37(T(150), function (u) { mv73(id, x, y - 9 * Math.sin(u * 3.14), 1); }); }
    ends37("t", 0, function () { if (!can28(my, S)) return; var t = Date.now(); S.tk = (S.tk || 0) + 1; if (on) { on = false; in28("bd", bnd79("stand", 232)); B = []; } hush(); if (!B.length) t0 = t; if (B.length < 16) B.push(t - t0); SFX.bkt79(); hit("bk", 300, 326); in28("nt", nts79(300, 212)); var k = ++tok; later(function () { if (tok === k && my === run) play(); }, T(950)); });
    function play() { var L = B, k = tok; B = []; on = true; in28("nt", ""); in28("bd", bnd79("drum", 232, { t: 0.5 })); L.forEach(function (d, j) { later(function () { if (tok !== k || my !== run) return; j % 2 ? SFX.tin78() : SFX.bkt79(); hit("bd", 0, 0); in28("nt", nts79(120 + j * 97 % 380, 100)); }, T(d)); }); later(function () { if (tok !== k || my !== run) return; on = false; in28("nt", ""); in28("bd", bnd79("stand", 232)); S.busy = false; }, T(L[L.length - 1] + 600)); }
    ends37("t", 1, function () { if (!can28(my, S)) return; S.busy = true; tok++; hush(); SFX.whoosh(); end79(done); });
    ask69(my, S, "free");
    window.__d = function () { return { can: can28(my, S), fr: 0, r: 3, id: "free", X: [300, 90], Y: [262, 100], O: ["bucket", "curtain"], w: "curtain", st: 0, on: on, k: "free" }; };
  }
