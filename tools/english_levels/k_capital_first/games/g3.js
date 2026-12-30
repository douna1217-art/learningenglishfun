  /* ================= game 3: The Music Box. A capital letter in the middle clangs; tapped, it becomes small, gets a nightcap and hums ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g109(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X, Y = 254, left, tn = 0;
    world('<g pointer-events="none">' + noo109() + '<g id="dr"></g><g id="nb"></g><g id="be"></g><g id="bx"></g></g>' + lay59(["co", "b0", "b1", "b2", "b3"]) + hits69(4) + lay59(["fx", "cf", "st", "sf"])); in28("st", bar69(6 + r)); in28("co", cor109(2, r));
    [0, 1, 2, 3].forEach(function (i) { ends37("t", i, tap); });
    function eye(n) { in28("nb", nap109(n)); }
    function bear(o) { in28("be", gAt(424, 178, 0.98, ber109(o))); }
    function low(i) { return it.C.indexOf(i) >= 0 && left.indexOf(i) < 0; }
    function word(i) { var w = low(i) ? it.W[i].toLowerCase() : it.W[i]; return i === it.W.length - 1 ? w + "." : w; }
    function slat(i, o) { in28("b" + i, gAt(X[i], Y, 1, slt109(word(i), Object.assign({ c: i === 0 && !left.length, cap: low(i) }, o || {})))); }
    function all() { it.W.forEach(function (w, i) { slat(i); }); }
    function item() { it = R3[r]; miss = false; left = it.C.slice(); X = it.W.length > 3 ? [77, 225, 374, 523] : [110, 300, 490]; S.X = X; title(GAMES[2], (r + 1) + " / 3"); note(""); ["fx", "dr"].forEach(function (k) { in28(k, ""); }); [0, 1, 2, 3].forEach(function (i) { in28("b" + i, ""); in28("t" + i, i < it.W.length ? hitAt(X[i], Y, it.W.length > 3 ? 148 : 180, 149) : ""); }); in28("bx", box109(0)); eye(0); bear({ nod: 1 }); all(); S.busy = false; ask106(my, S, [sy106(it.s), tune, ask3]); }
    function ask3(nx) { say(it.C.length === left.length ? it.n : "q3_" + left.length, nx); }
    // the drum turns: every word sounds; a capital letter in the middle clangs, and the baby opens one eye
    function tune(nx) {
      var i = 0, me = ++tn; in28("bx", box109(1)); (function go() { if (my !== run || me !== tn) return; if (i) slat(i - 1); if (i >= it.W.length) { in28("bx", box109(0)); eye(left.length ? 1 : 0); return nx(); } var b = left.indexOf(i) >= 0; slat(i, b ? { bang: 1 } : { on: 1 }); if (b) { SFX.cla108(); eye(1); } else SFX.lul109(i); i++; later(go, T(b ? 760 : 560)); })();
    }
    function tap(i) {
      if (!can28(my, S) || i >= it.W.length) return; S.busy = true; tn++; hush(); note(""); SFX.tap97(); in28("bx", box109(0)); all(); var k = left.indexOf(i);
      if (k < 0) {
        miss = true; no109(i ? "再看一看！" : "The first word! 第一个词！");
        if (!i) { SFX.boi55(); bear({ fall: 1 }); slat(0, { bang: 1 }); eye(2); say("x3_first", function () { bear({ nod: 1 }); slat(0); eye(1); ask(); }); return; }
        SFX.gig55(); slat(i, { bang: 1 }); say("x3_" + it.W[i].toLowerCase(), function () { slat(i); ask(); }); return;
      }
      left.splice(k, 1); SFX.sml108(); slat(i, { on: 1 }); if (!left.length) { mark(!miss, rcq55(it, "kg-")); yes109(it); eye(0); }
      say("n3_" + it.W[i][0].toLowerCase(), function () { slat(i); if (left.length) ask(); else quiet(); });
    }
    function ask() { S.busy = false; ask106(my, S, [tune, ask3]); }
    // the lullaby without a clang: the baby sleeps and dreams it
    function quiet() { confetti(8); tune(function () { in28("dr", drm3109(it.id)); say(it.s, function () { later(function () { hang109(2, r, 300, 200, function () { later(function () { r++; r < R3.length ? item() : last(); }, T(500)); }); }, T(900)); }); }); }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); later(done, T(1200)); }
    pnl106("八音盒里有的词太吵了！点一点它，让它变成小写字母！", my, S);
    window.__c = function () { return hk73(S, my, X || [], [Y, Y, Y, Y], it ? it.W : [], { w: it && it.W[left[0]], r: r, id: it && it.id, st: left ? it.C.length - left.length : 0 }); };
    item();
  }
  // the nest on the branch: n 0 the baby sleeps, 1 one eye is open, 2 both
  function nap109(n) { return gAt(104, 128, 1.16, nst105({ tw: 3, h: gAt(0, 2, 1.25, bab105({ shut: n < 2, still: 1 }) + (n === 1 ? '<circle cx="8" cy="-29" r="6" fill="#fff"' + s19("#7A4E28", 2) + '/><circle cx="9" cy="-29" r="3" fill="#1E2A4A"/>' : "")) })) + (n ? "" : '<g class="swg109">' + txt80("z", 160, 78, 26, K19) + txt80("z", 178, 58, 19, K19) + "</g>"); }
  function drm3109(id) { return '<g class="pop69" style="transform-origin:180px 90px"><circle cx="184" cy="122" r="7" fill="#fff"/><ellipse cx="278" cy="108" rx="106" ry="70" fill="#fff"' + s19("#8A96B0", 4) + "/>" + gAt(278, 142, 0.68, act109(id)) + "</g>"; }
  function open3g109(cb) { world('<g pointer-events="none">' + noo109() + nap109(0) + gAt(424, 178, 0.98, ber109({ nod: 1 })) + box109(1) + ["The", "Dog", "sings."].map(function (w, i) { return gAt(110 + i * 190, 254, 1, '<g id="q' + i + '">' + slt109(w) + "</g>"); }).join("") + "</g>" + lay59(["st"])); in28("st", bar69(6)); [2700, 3300, 3900].forEach(function (t, i) { later(function () { if (window.__o === "i3") SFX.lul109(i); }, T(t)); }); later(function () { if (window.__o === "i3") { SFX.cla108(); in28("q1", slt109("Dog", { bang: 1 })); } }, T(5200)); opn60("i3", 2, [], cb); }
