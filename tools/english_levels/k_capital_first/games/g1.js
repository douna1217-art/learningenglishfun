  /* ================= game 1: The Marching Band. The word that goes first leads the band: then it finds the narrow bridge; behind a wrong one all march into the pond ================= */
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g109(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [198, 356, 514], FY = 276, M;
    world('<g pointer-events="none"><g id="wd">' + mea109() + '<g id="br">' + mir109(brg109()) + '</g><g id="aa"></g><g id="ac"></g><g id="pf"></g></g></g>' + lay59(["co"]) + hits69(3) + lay59(["fx", "tg", "cf", "st", "sf"])); in28("st", bar69(r)); in28("co", cor109(0, r));
    [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function cam(x) { $("wd").setAttribute("transform", "translate(" + Math.max(0, Math.min(680, x)).toFixed(1) + " 0)"); }
    function one(w, o) { in28("n" + M.indexOf(w), drm109(w, o)); }
    function put() { in28("aa", M.map(function (w, i) { return '<g id="n' + i + '">' + drm109(w) + "</g>"; }).join("")); M.forEach(function (w, i) { mv73("n" + i, X[i], FY, 1); }); in28("pf", ""); in28("fx", ""); $("aa").setAttribute("class", ""); cam(0); }
    function item() { it = R1[r]; M = it.M; miss = false; S.X = X; title(GAMES[0], (r + 1) + " / 3"); note(""); in28("tg", ""); in28("ac", ""); put(); SFX.drm109(); M.forEach(function (w, i) { one(w, { go: 1 }); in28("t" + i, hitAt(X[i], 200, 156, 190)); }); later(function () { M.forEach(function (w) { one(w); }); ask(); }, T(900)); }
    function ask() { S.busy = false; ask106(my, S, [sy106(it.s), sy106("q1")]); }
    // the picked word goes to the front, the others follow in their order
    function line(w, o, cb) { var L = [w].concat(it.W.filter(function (v) { return v !== w; })); SFX.drm109(); L.forEach(function (v) { one(v, { go: 1 }); }); one(w, Object.assign({ go: 1 }, o)); run106(T(800), function (u) { L.forEach(function (v, k) { var i = M.indexOf(v); mv73("n" + i, mix47(X[i], X[k], es39(u)), FY - (Math.abs(X[i] - X[k]) > 9 ? (v === w ? 34 : 0) * Math.sin(u * 3.14) : 0), 1); }); }, function () { cb(L); }); $("aa").appendChild($("n" + M.indexOf(w))); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap97(); var w = M[i], ok = w === it.w; if (ok) { mark(!miss, rcq55(it, "kg-")); yes109(it); SFX.cap108(); } else { miss = true; no109("Who goes first? 谁走在最前面？再听一听！"); }
      line(w, ok ? { c: 1, hat: 1 } : {}, ok ? over : wet);
    }
    function drums(ms) { for (var t = 0; t < ms; t += 720) later(SFX.drm109, T(t)); }
    // h = how far the leader has marched to the left. Over the bridge, and on the other side it comes true
    function over(L) {
      drums(3600); run106(T(4300), function (u) { var h = 402 + 1300 * u; cam(h - 400); L.forEach(function (v, k) { var x = h - 158 * k; mv73("n" + M.indexOf(v), 600 - x, bry109(x), 1); }); }, function () {
        in28("aa", ""); var fi = it.id === "red", tx = fi ? 300 : 240; if (fi) cam(406); in28("ac", fi ? gAt(-106, 299, 1.1, act109("red", { bare: 1 })) : gAt(-470, 296, 1.15, act109(it.id))); in28("tg", '<g class="pop69">' + gAt(tx, 128, 1, R30(-204, -44, 408, 74, 14, "#FFFDF4", K19, 5) + lin108(it.W.map(function (w, i) { return [i === 2 ? w + "." : w, i ? 0 : 1]; }), 0, 9, 47)) + "</g>"); confetti(14);
        say(it.s, function () { later(function () { in28("tg", ""); hang109(0, r, tx, 128, function () { later(function () { r++; r < R1.length ? item() : last(); }, T(500)); }); }, T(900)); });
      });
    }
    // past the bridge into the water, one after the other
    function wet(L) {
      var n = wait60(2, function () { SFX.boi55(); say(it.E[L[0]], function () { put(); ask(); }); }), s = [0, 0, 0]; say(it.X[L[0]], n); in28("pf", mir109('<path d="M530 304 Q706 294 882 304 Q880 324 862 336 H548 Q530 324 530 304Z" fill="#7CC4EE"/><path d="M590 322 h40 M700 318 h46 M790 326 h30"' + s19("#fff", 5) + "/>")); drums(2000);
      run106(T(2500), function (u) { var h = mix47(402, 806, u); cam((h - 402) * 0.75); L.forEach(function (v, k) { var x = h - mix47(158, 104, u) * k, d = Math.max(0, Math.min(1, (x - 520) / 60)); if (d >= 1 && !s[k]) { s[k] = 1; SFX.spl105(); in28("fx", spl109(600 - x + (h - 402) * 0.75, 300)); one(v); } mv73("n" + M.indexOf(v), 600 - x, FY + 62 * d, 1, d ? 5 * Math.sin(u * 30 + k) : 0); }); }, function () { in28("fx", ""); $("aa").setAttribute("class", "swg109"); n(); });
    }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); later(done, T(1200)); }
    pnl106("听句子，点一点应该走在最前面的词！", my, S);
    window.__a = function () { return hk73(S, my, X, [200, 200, 200], M || [], { w: it && it.w, r: r, id: it && it.id }); };
    item();
  }
  function open1g109(cb) { world('<g pointer-events="none"><g id="ow">' + mea109() + mir109(brg109()) + "</g>" + ["swim", "dogs", "sing"].map(function (w, i) { return gAt(212 + i * 148, 312, 0.98, drm109(w, { go: 1 })); }).join("") + gAt(50, 306, 1.2, brd105("mom", "stand", {})) + "</g>" + lay59(["st"])); $("ow").setAttribute("transform", "translate(330 0)"); in28("st", bar69(0)); [2600, 3800].forEach(function (t) { later(function () { if (window.__o === "i1") SFX.drm109(); }, T(t)); }); opn60("i1", 0, [], cb); }
