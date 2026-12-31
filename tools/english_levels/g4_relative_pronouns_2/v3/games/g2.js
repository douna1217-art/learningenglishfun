  /* ================= game 2: Pass It On! The word on the stone decides what happens on the pond ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g4(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], on = -1, m = 0, v = 0, now = 0;
    world('<g pointer-events="none">' + '<g id="bg"></g><g id="pc"></g>' + frt2() + lay59(["st", "sn"]) + '</g><g id="ta"></g>');
    mov4(function (u) { now = u; draw(); }); function draw() { if (it) in28("pc", SC2[it.id](m, v, now)); }
    function line(w, k) { in28("sn", sen2(gps2(it, w, k), 32, 29, 576)); }
    function stones() { in28("st", it.W.map(function (w, i) { return at4(X[i], 300, stn2(w, on === i)); }).join("")); }
    function item() {
      it = R2[r]; miss = false; m = v = 0; on = -1; X = it.W.length === 2 ? [200, 400] : [130, 300, 470]; title(GAMES[1], (r + 1) + " / 5"); note(""); in28("bg", pnd2(it.id === "rope" ? 420 : 466)); line(); stones(); draw();
      $("ta").innerHTML = X.map(function (x, i) { return '<rect id="h' + i + '" class="tapc" x="' + (x - 78) + '" y="264" width="156" height="66" fill="#fff" fill-opacity="0"/>'; }).join(""); X.forEach(function (x, i) { $("h" + i).addEventListener("click", function () { pick(i); }); }); ask4(my, S, "q2_" + it.n);
    }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); S.tk++; note(""); SFX.tap(); on = i; stones(); var ok = it.W[i] === it.w; line(it.W[i], ok ? "w" : "f"); m = ok ? 1 : 2; v = 0;
      if (ok) {
        mark(!miss, rc4(it.id, "b", it.a + " ___ " + it.b, it.W, it.w, /to$|with$|for$/.test(it.a) ? "After to, for, and with, we use whom." : it.w === "who" ? "After the gap comes a verb, so we use who." : "After the gap comes a noun, so we use whose.")); note('<span class="ok">✓</span>'); confetti(18);
        it.id === "hole" ? SFX.drip4() : it.id === "row" ? SFX.splash() : SFX.whoosh(); var n = 0; function both() { if (++n === 2) later(function () { r++; r < 5 ? item() : last(); }, T(800)); }
        run106(T(it.id === "row" || it.id === "rope" ? 2600 : 1700), function (u) { v = u; }, function () { v = 1; if (r < 2) SFX.ding(); both(); }); return say("f2_" + it.n, both);
      }
      miss = true; if (r < 2) SFX.whoosh(); else SFX.boing(); if (r < 2) { later(function () { SFX.splash(); }, T(1560)); later(function () { SFX.quack(); }, T(2000)); } if (it.id === "hole") later(function () { SFX.splash(); }, T(300));
      var c = 0, k = "n2_" + it.n + it.W[i]; function two() { if (++c === 2) { m = v = 0; on = -1; line(); stones(); ask4(my, S, "q2_" + it.n); } }
      run106(T(3000), function (u) { v = u; }, function () { v = 1; two(); }); later(function () { no4(k); say(k, two); }, T(r < 2 ? 1500 : 700));
    }
    function last() { S.over = true; H4 = null; $("ta").innerHTML = ""; SFX.fanfare(); confetti(40); later(done, T(1200)); }
    pnl4("<b>Tap the right stone!</b>", "点一点写着合适的词的石头！", "", my, S); $("hear").classList.add("sm4");
    H4 = function () { return it ? hk4(2, r, my, S, it.id, 0, it.W.map(function (w, i) { return [w, w === it.w, [X[i], 298]]; })) : null; }; item();
  }
  var open2g4 = opn4("i2", 1, function () { return pnd2(466) + frt2(); }, function (u) { in28("o0", thr2(0, 0, u)); in28("o1", ["Dino", "Mo"].map(function (w, i) { return at4([200, 270][i], 316, prs2(w), 0.8, 4 * sn4(u + i * 0.4)); }).join("") + at4(360, 316, prs2("Kim"), 0.8, 4 * sn4(u + 0.2)) + at4(430, 316, prs2("Ben"), 0.8, 4 * sn4(u + 0.6))); });
