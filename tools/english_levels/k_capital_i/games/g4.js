  /* ================= game 4: The Trampoline. A right capital letter shoots up and throws a friend to the cord of the lamps ================= */
  function pos4(n) { return n > 3 ? [[142, 218], [300, 218], [458, 218], [180, 292], [394, 292]] : [[118, 262], [286, 262], [452, 262]]; }
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g112(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, G = [], Q, Z, cy = 0;
    world('<g pointer-events="none"><g id="wd">' + sky112() + lay59(["hi", "pp"]) + mat112() + lay59(["wo", "lt", "fl"]) + "</g></g>" + hits69(5) + lay59(["fx", "st", "sf"])); [0, 1, 2, 3, 4].forEach(function (i) { ends37("t", i, function () { tap(i); }); });
    function cam(c) { cy = c; $("wd").setAttribute("transform", "translate(0 " + c.toFixed(1) + ")"); }
    function ppl(v) {
      var a = it.W[1], f = it.W.length > 3 ? a : 0, fl = function (w, x, j) { return S.fl === j ? "" : gAt(x, 162, 0.8, who112(w, v ? "clap" : "stand", v ? {} : { still: 1 })); };
      in28("pp", fl("frog", 72, 0) + fl("monkey", 528, 1) + (f ? gAt(222, f === "cat" ? 158 : 162, f === "bear" ? 0.76 : 0.84, who112(f, v || "stand", v ? {} : { still: 1 })) : "") + gAt(f ? 372 : 300, 162, 0.84, who112("me", v || "wave", {})) + (v === "sing" ? not109(300, 60, 34, "#2F6FD6") + not109(430, 74, 34, "#E5324E") : ""));
    }
    function word(i) { var w = it.W[i], e = i === it.W.length - 1 ? "." : "", d = G.indexOf(i) >= 0, t = w === "i" ? d ? "I" : "i" : (d ? cap112(w) : w) + e; return '<g id="q' + i + '">' + wrd111(t, Q[i][0], Q[i][1], Z, d && w !== "i" ? { c: 1 } : {}) + "</g>"; }
    function words() { in28("wo", it.W.map(function (w, i) { return word(i); }).join("")); }
    function item() {
      it = R4[r]; miss = false; G = []; S.fl = -1; Q = pos4(it.W.length); Z = it.W.length > 3 ? 52 : 62; title(GAMES[3], (r + 1) + " / 3"); note(""); in28("st", bar69(9 + r)); in28("fx", ""); in28("hi", hig112(r, 0)); ppl(); words(); in28("fl", ""); in28("lt", ""); cam(0); S.X = Q.map(function (q) { return q[0]; }); S.Y = Q.map(function (q) { return q[1] - 20; });
      [0, 1, 2, 3, 4].forEach(function (i) { var q = Q[i]; in28("t" + i, !q ? "" : it.W.length > 3 ? hitAt(q[0], q[1] - 16 + (i > 2 ? 12 : -10), i > 2 ? 206 : 158, 96) : hitAt(q[0], q[1] - 20, 170, 152)); }); SFX.boi55(); later(ask, T(600));
    }
    function ask() { S.busy = false; ask106(my, S, G.length ? [sy106("q4b")] : [sy106(it.s), sy106("q4")]); }
    function tap(i) {
      if (!can28(my, S) || !Q[i]) return; if (G.indexOf(i) >= 0) { SFX.boi66(); return; } S.busy = true; hush(); note(""); SFX.tap97(); if (it.C.indexOf(i) >= 0) return fly(i); miss = true; no112("Not the first word! 再想一想，哪两个词要大写？");
      var w = it.W[i], C = w.charAt(0).toUpperCase(), x = Q[i][0], y = Q[i][1]; $("q" + i).setAttribute("class", "wig106"); in28("lt", '<g id="ll">' + txt80(C, 0, 22, 66, "#5B6B86") + "</g>"); SFX.swi112(); var n = wait60(2, function () { in28("lt", ""); $("q" + i).setAttribute("class", ""); ask(); }); run106(T(1000), function (u) { mv73("ll", x - 40, u < 0.4 ? y - 20 - 90 * u : y - 56 + 110 * (u - 0.4), u < 0.4 ? 0.6 + u : Math.max(0.02, 1 - (u - 0.4) * 1.7), 10 * Math.sin(u * 20)); }, function () { in28("lt", ""); SFX.plp60(); n(); }); say(it.X[i], n);
    }
    // a friend jumps on the letter; boing: both go up, the friend catches the knot
    function fly(i) {
      var j = G.length, w = j ? "monkey" : "frog", x = Q[i][0], y = Q[i][1] - 6, KX = j ? 470 : 130, ky = KY4[r], top = 142 - ky, C = it.W[i].charAt(0).toUpperCase(), Y1 = ky + (j ? 118 : 116); if (r === 2) Y1 += 2; S.fl = j; ppl(); in28("fl", '<g id="ff">' + who112(w, "stand", { still: 1 }) + "</g>"); SFX.hop57();
      run106(T(520), function (u) { var q = arcp([j ? 528 : 72, 162], [x, y - 40], u, 60); mv73("ff", q[0], q[1], 0.8); }, function () {
        G.push(i); words(); SFX.boi111(); confetti(8); in28("fl", '<g id="ff">' + who112(w, "wave", { still: 1, op: 1 }) + "</g>"); in28("lt", '<g id="ll">' + (C === "I" ? gI111(0, 40, 96) : txt80(C, 0, 34, 96, C108)) + "</g>");
        run106(T(1100), function (u) { var v = 1 - (1 - u) * (1 - u), q = [mix47(x, KX, v), mix47(y - 40, Y1, v)]; mv73("ff", q[0], q[1], 0.8); mv73("ll", mix47(x, KX + (j ? -90 : 90), v), mix47(y - 20, ky + 40, v), 1, 0); cam(top * es39(Math.min(1, u * 1.2))); }, function () {
          SFX.lit112(); in28("hi", hig112(r, G.length)); confetti(16); mv73("ff", KX, Y1 + 12, 0.8); later(function () {
            run106(T(900), function (u) { var v = u * u; mv73("ff", mix47(KX, j ? 528 : 72, v), mix47(Y1 + 12, 162, v), 0.8); mv73("ll", KX + (j ? -90 : 90), mix47(ky + 40, 420, v), mix47(1, 0.5, v)); cam(top * (1 - es39(u))); }, function () { in28("fl", ""); in28("lt", ""); S.fl = -1; ppl(); SFX.tap(); G.length < 2 ? ask() : right(); });
          }, T(700));
        });
      });
    }
    function right() { mark(!miss, rcq55(it, "kh-")); yes112(it); ppl(it.id); if (it.id === "sing") SFX.lal112(); else SFX.tot109(); say(it.s, function () { later(function () { fst69(9 + r, 300, 150, function () { later(function () { r++; r < R4.length ? item() : last(); }, T(400)); }); }, T(1000)); }); }
    function last() { S.busy = S.over = true; confetti(40); SFX.fanfare(); later(function () { shw112(function () { fre112(done); }); }, T(900)); }
    pnl106("两个词要大写！点一点它们，把朋友弹上去开灯！", my, S);
    window.__d = function () { return hk73(S, my, S.X || [], S.Y || [], it ? it.W : [], { w: it && it.W[it.C.filter(function (c) { return G.indexOf(c) < 0; })[0]], r: r, id: it && it.id, st: G.length }); };
    item();
  }
  function open4g112(cb) { world('<g pointer-events="none"><g id="wd">' + sky112() + hig112(0, 0) + [[72, "frog"], [222, "cat"], [372, "me"], [528, "monkey"]].map(function (q) { return gAt(q[0], 162, 0.82, who112(q[1], "stand", { still: 1 })); }).join("") + mat112() + "</g></g>" + lay59(["st"])); in28("st", bar69(9)); $("wd").setAttribute("transform", "translate(0 0)"); later(function () { run106(T(900), function (u) { if (window.__o === "i4") $("wd").setAttribute("transform", "translate(0 " + 130 * es39(u) + ")"); }); }, T(1500)); opn60("i4", 3, [], cb); }
