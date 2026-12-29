  /* ================= game 4: Hello, Egg! Who is named sings for the egg, and somebody in the egg answers ================= */
  // the places of the singers left and right of Mama Hen
  var PL77 = [[92, 198], [542, 198], [460, 192]], PK77 = 0.6;
  function hbg77(o, x, y, k) { return gAt(x || 330, y || 178, k || 0.8, hen77(3, o)); }
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g77(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, fr = -1, A = [], X = XF75, SG = [], kk = 1;
    world('<g pointer-events="none">' + eve77(3, "", "night") + "</g>" + lay59(["hn", "s0", "s1", "s2", "nt", "lt", "c0", "c1", "c2", "c3", "ck", "fx"]) + hits69(4) + lay59(["st", "sf"])); in28("st", bar69(9 + r)); [0, 1, 2, 3].forEach(function (i) { ends37("t", i, tap); }); SG = R4.slice(0, r).map(function (q) { return q.w; });
    function hen(o) { in28("hn", hbg77(o)); }
    function band(v) { [0, 1, 2].forEach(function (j) { in28("s" + j, SG[j] ? gAt(PL77[j][0], PL77[j][1], PK77 * kg77(SG[j]), '<g class="' + (v ? "sng12" : "") + '">' + grp77(SG[j], v || "stand") + "</g>") : ""); }); }
    function put(i, v) { in28("c" + i, A[i] ? gAt(X[i], 314, kg77(A[i]) * kk, grp77(A[i], v || "stand")) : ""); }
    function cards(L) { A = L; X = L.length === 4 ? GX73 : XF75; kk = L.length === 4 ? 0.76 : 1; [0, 1, 2, 3].forEach(function (i) { put(i); in28("t" + i, L[i] ? hitAt(X[i], 256, L.length === 4 ? 149 : 190, 148) : ""); }); }
    function item(old) { it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); ["fx", "lt", "nt"].forEach(function (k) { in28(k, ""); }); hen({}); band(); cards(it.A); if (old) SFX.pop39(); ask(); }
    function ask() { S.busy = false; ask69(my, S, fr >= 0 ? (fr ? "more" : "free") : "q4_" + it.id); }
    function tap(i) { if (!can28(my, S) || !A[i]) return; S.busy = true; hush(); note(""); in28("lt", ""); SFX.pop(); fr >= 0 || A[i] === it.w ? sing(i) : wrong(i); }
    // they sing out of time, everybody laughs
    function wrong(i) {
      miss = true; no69(); var w = it.A[i], b = b77(w); hen({ shut: 1 }); put(i, "sing"); in28("nt", nts77(X[i], 214, 1)); [0, 260, 420, 900].forEach(function (d, j) { later(function () { one77(b); bz(j % 2 ? 233 : 370, 0, 0.16, "sawtooth", 0.1); bz(j % 2 ? 262 : 349, 0.02, 0.16, "sawtooth", 0.1); }, T(d)); });
      run37(T(1300), function (u) { mv73("c" + i, 8 * Math.sin(u * 40) * (1 - u), 0, 1); }, function () { in28("nt", ""); mv73("c" + i, 0, 0, 1); hen({}); SFX.gig55(); band("sing"); [0, 1, 2].forEach(function (j) { if (j !== i) in28("c" + j, '<g class="hop69">' + gAt(X[j], 314, kg77(A[j]), grp77(A[j], "sing")) + "</g>"); }); later(function () { it.A.forEach(function (z, j) { put(j); }); band(); both77(it, i, XF75, ask); }, T(700)); });
    }
    // up to the hen; the music has one more part, and then: peep!
    function sing(i) {
      var w = A[i], j = SG.length, free = fr >= 0, n = wait60(free ? 2 : 3, next), P = PL77[j], c = pos77(w, 0); if (!free) mark(!miss, rcq55(it, "ps-")); yes77(w); say(free ? "c_" + w : "a4_" + it.id, n); in28("c" + i, ""); snd77(w);
      in28("s" + j, grp77(w, "run")); run37(T(620), function (u) { mv73("s" + j, mix47(X[i], P[0], u), mix47(314, P[1], es39(u)) - 30 * Math.sin(u * 3.14), kg77(w) * mix47(kk, PK77, u)); }, function () {
        mv73("s" + j, 0, 0, 1); SG.push(w); band("sing"); in28("nt", nts77(P[0], P[1] - 84)); in28("fx", tag77(w, 466, 52, 0.95)); mus77(SG, 1900); if (!free) { confetti(16); fst69(9 + r, 300, 110, n); }
        later(function () { run37(T(300), function (u) { hen({ up: u, under: "egg", crack: 3, still: 1 }); }, function () { SFX.crk73(); SFX.pip77(); in28("fx", pip77(462, 56)); run37(T(700), function (u) { mv73("hn", 3 * Math.sin(u * 40) * (1 - u), 0, 1); }, function () { mv73("hn", 0, 0, 1); hen({}); in28("nt", ""); in28("fx", ""); band(); n(); }); }); }, T(2000));
      });
    }
    function next() { if (fr >= 0) return later(function () { fr < 2 ? free(fr + 1) : last(); }, T(300)); later(function () { r++; r < R4.length ? item(1) : (SG = [], [0, 1, 2].forEach(function (j) { in28("s" + j, ""); }), free(0)); }, T(400)); }
    // three singers of the child: nothing is wrong
    function free(k) { fr = k; title(GAMES[3], "🎁"); note(""); hen({}); band(); var e = panel.querySelector(".task"); if (e) e.innerHTML = "<b>🎁 You choose!</b><small>这次你来选！点一点，谁来唱歌？</small>"; cards(D.T.F[k]); ask(); }
    function last() { S.busy = S.over = true; my17.band = SG.slice(); [0, 1, 2, 3].forEach(function (i) { in28("c" + i, ""); in28("t" + i, ""); }); band("sing"); mus77(SG, 1500); confetti(20); later(function () { say("fin4", function () { end77(done); }); hen({ up: 1, under: "egg", crack: 3, still: 1 }); SFX.crk73(); run37(T(900), function (u) { mv73("hn", 4 * Math.sin(u * 40), 0, 1); }); }, T(1500)); }
    pnl69("听一听谁来唱，点一点它！", my, S, function () { ask69(my, S, S.k); });
    window.__d = function () { return hk73(S, my, X, X.map(function () { return 256; }), A, { w: fr >= 0 ? A[0] : it.w, r: r, id: fr >= 0 ? "free" : it.id, st: 0, fr: fr }); };
    item();
  }
  function open4g77(cb) {
    world('<g pointer-events="none">' + eve77(3, "", "night") + "</g>" + lay59(["hn", "fx", "st"])); in28("st", bar69(9)); in28("hn", hbg77({}));
    opn60("i4", 3, [[900, function () { SFX.crk73(); run37(T(400), function (u) { in28("hn", hbg77({ up: u, under: "egg", crack: 3, still: 1 })); }); }], [2900, function () { in28("hn", hbg77({})); SFX.pop39(); in28("fx", R4[0].A.map(function (w, i) { return gAt(XF75[i], 314, kg77(w), '<g class="hop69">' + grp77(w) + "</g>"); }).join("")); }]], cb);
  }
