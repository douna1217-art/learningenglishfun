  /* ================= game 3: Boats in the Fog. Three places in plain sight, fog on the water; one tap ================= */
  var ALL3 = ["isl", "lig", "hut"];
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g97(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = ALL3.map(function (w) { return SX97[w]; }), Y = [140, 140, 140], has = {}, zz;
    world('<g pointer-events="none">' + mor97() + ALL3.map(function (w, i) { return gAt(X[i], 212, 1, plc97(w)) + '<g id="f' + i + '"></g>'; }).join("") + '<g id="fl"></g><g id="bo"></g><g id="se"></g><g id="fg0"></g><g id="fg1"></g><g id="fg2"></g></g>' + ALL3.map(function (w, i) { return '<g id="t' + i + '" class="tapc">' + hitAt(X[i], 176, 190, 270) + "</g>"; }).join("") + lay59(["fx", "st", "sf"])); in28("st", bar69(6 + r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); in28("fg" + i, fog97(0, 0, 1)); }); fog(0);
    function bird(i, o, c) { in28("f" + i, gAt(X[i] + 40, 198, 1, (c ? '<g class="' + c + '">' : "<g>") + flo97(Object.assign({ s1: has[ALL3[i]] }, o || { shut: 1 })) + "</g>" + (o ? "" : '<g class="zzz97">' + tt9("Z", 38, -118, 22, "#5B6BA8", 800) + tt9("z", 53, -134, 17, "#5B6BA8", 800) + "</g>"))); }
    // the fog lies on the water; u = 1: it is gone
    function fog(u) { zz = u; mv73("fg0", 92 - 260 * u, 268, 1.02); mv73("fg1", 304, 288 + 130 * u, 1.05); mv73("fg2", 512 + 260 * u, 266, 1.02); }
    function item() { it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / 3"); note(""); ["fx", "bo", "se", "fl"].forEach(function (k) { in28(k, ""); }); [0, 1, 2].forEach(function (i) { bird(i); }); S.X = X; S.Y = Y; if (zz > 0) { SFX.wav96(); run37(T(500), function (u) { fog(1 - u); }, ask); } else ask(); }
    function ask() { S.busy = false; ask97(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap97(); ALL3[i] === it.w ? right(i) : wrong(i); }
    // a sleepy seal comes up, sprays water and shakes its head
    function wrong(i) {
      miss = true; no69(); SFX.spl34(); var x = X[i] - 12; in28("se", "<g id='sl'>" + sel97({}) + "</g>"); clp(1); run37(T(420), function (u) { mv73("sl", x, 322 - 40 * es39(u), 0.98); }, function () { SFX.spr97(); in28("sl", sel97({ spray: 1, no: 1 })); later(function () { say(it.X[ALL3[i]], function () { SFX.plop34(); in28("sl", sel97({})); run37(T(360), function (u) { mv73("sl", x, 282 + 100 * u * u, 0.98); }, function () { in28("se", ""); clp(0); ask(); }); }); }, T(350)); });
    }
    // Seal looks out in front of the fog
    function clp(on) { var s = $("se"), f = $("fg0"), p = s.parentNode; on ? p.appendChild(s) : p.insertBefore(s, f); }
    function right(i) {
      var n = wait60(3, more), a = SX97[it.a], b = SX97[it.b], ib = ALL3.indexOf(it.b), f = b < a, k = it.k; mark(!miss, rcq55(it, "kc-")); yes97(it); confetti(10); SFX.wav96();
      function sail() {
        in28("fl", fla97("from", a - 72, 212, 0.7) ); SFX.frm96(); in28("bo", boa96({})); mv73("bo", a, 262, 1.25, 0, f); say("a3_" + it.id, n); in28("fx", tag97(sen97(it), 300, 62, 0.8));
        run37(T(400), function (u) { fog(u); }, function () { run37(T(1700), function (u) { u = es39(u); mv73("bo", mix47(a, b, u), 262, 1.25, 4 * Math.sin(u * 22), f); }, function () {
          in28("fl", fla97("from", a - 72, 212, 0.7) + fla97("to", b - 72, 212, 0.7)); SFX.to96(); in28("fx", ""); bird(ib, { o: 1 }, "hop97"); in28("bo", boa96({ sock: 0 })); in28("se", '<g id="sk">' + sok96({}) + "</g>"); run37(T(700), function (u) { var q = arcp([b, 236], [b + 40, 196], u, 60); mv73("sk", q[0], q[1], mix47(0.92, 0.56, u), 360 * u); }, function () { in28("se", ""); has[it.b] = 1; bird(ib, {}, "hop97"); SFX.chime(); SFX.gig55(); fst69(6 + r, b + 40, 170, n); later(n, T(900)); });
        }); });
      }
      if (k === "to") { bird(i, { o: 1 }, "hop97"); SFX.sqz33(); later(sail, T(500)); } else { SFX.spl34(); sail(); }
    }
    function more() { later(function () { r++; r < R3.length ? item() : last(); }, T(350)); }
    function last() { S.busy = S.over = true; ["fx", "bo", "se", "fl"].forEach(function (k) { in28(k, ""); }); fog(1); R3.forEach(function (q) { has[q.b] = 1; }); [0, 1, 2].forEach(function (i) { bird(i, {}, "hop97"); }); SFX.fanfare(); confetti(30); say("fin3", function () { later(done, T(400)); }); }
    pnl69("听一听，点一点那个地方！", my, S, function () { ask97(my, S, it.s, it.q); });
    window.__c = function () { return hk73(S, my, X, Y, ALL3, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open3g97(cb) {
    world('<g pointer-events="none">' + mor97() + ALL3.map(function (w) { return gAt(SX97[w], 212, 1, plc97(w)) + gAt(SX97[w] + 40, 198, 1, '<g class="zzz97">' + flo97({ shut: 1 }) + "</g>"); }).join("") + '<g id="fg0">' + fog97(0, 0, 1.02) + '</g><g id="fg1">' + fog97(0, 0, 1.05) + '</g><g id="fg2">' + fog97(0, 0, 1.02) + "</g></g>" + lay59(["st"])); in28("st", bar69(6)); SFX.wav96();
    run37(T(3000), function (u) { var v = 1 - es39(u); mv73("fg0", 92 - 260 * v, 268, 1); mv73("fg1", 304, 288 + 130 * v, 1); mv73("fg2", 512 + 260 * v, 266, 1); }); opn60("i3", 2, [], cb);
  }
