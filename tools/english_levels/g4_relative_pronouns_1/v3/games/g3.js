  /* ================= game 3: Plug It In. The plug takes the place of she or it; the cable goes to the noun it tells about ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g4(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, st = 0, PC = null, X = [], NX = [], CX = 300, W = [];
    world('<g pointer-events="none"><g id="pc"></g>' + R30(0, 192, 600, 138, 0, "#26305A") + '<path d="M0 192 H600"' + s19("#141A33", 8) + "/>" + lay59(["ra", "rb", "cl", "fx"]) + "</g>" + '<g id="ta"></g>');
    mov4(function (u) { if (PC) in28("pc", pic4(it.n, PC.k, u)); });
    function dark() { PC = null; in28("pc", R30(0, 0, 600, 192, 0, "#1D2340") + '<path d="M300 0 V44"' + s19("#5B6B86", 6) + '/><path d="M284 44 H316 V56 H284Z" fill="#5B6B86"' + s19("#141A33", 3) + '/><circle cx="300" cy="78" r="24" fill="#4A5583"' + s19("#141A33", 4) + '/><path d="M290 76 l6 10 l6 -10 l6 10"' + s19("#8FA2DC", 3) + ' fill="none"/>' + at4(520, 188, bolt4({ face: "lost" }), 0.72)); }
    function plug(t, x, y) { var a = Math.max(96, wd20(t, 28) + 34), C = KD4[it.k < 0 ? "v" : "w"]; return R30(x - a / 2, y - 25, a, 50, 12, C[2], C[0], 4) + '<path d="M' + (x - a / 2 - 14) + " " + (y - 10) + " H" + (x - a / 2 - 2) + " M" + (x - a / 2 - 14) + " " + (y + 10) + " H" + (x - a / 2 - 2) + '"' + s19("#C9D3E6", 7) + "/>" + tt9(t, x, y + 10, 28, C[1], 800); }
    function hits() { $("ta").innerHTML = X.map(function (q, i) { return '<rect id="h' + i + '" class="tapc" x="' + (q[0] - q[2] / 2) + '" y="' + (q[1] - 34) + '" width="' + q[2] + '" height="68" fill="#fff" fill-opacity="0"/>'; }).join(""); X.forEach(function (q, i) { $("h" + i).addEventListener("click", function () { tap(i); }); }); }
    function item() {
      it = R3[r]; miss = false; st = 0; title(GAMES[2], (r + 1) + " / 5"); in28("fx", ""); in28("cl", ""); dark(); W = it.W.slice();
      pnl4(it.k < 0 ? "<b>Which verb fits?</b>" : "<b>Pick the plug!</b>", it.k < 0 ? "哪个动词合适？点一点插头！" : "两句话接成一句：用哪个插头换掉粉色的词？", "", my, S); $("hear").classList.add("sm4"); two(); ask4(my, S, "q3_" + it.n);
    }
    // step 1: two sentences and two plugs
    function two() {
      st = 0; X = []; if (it.k < 0) { in28("ra", row4([[it.R[0][0], ""]], 300, 226, 29, 560, "#fff").h); in28("rb", row4([["", "gap"], ["my friend.", ""]], 170, 292, 29, 300, "#fff").h); }
      else { var a = row4(it.A.map(function (p) { return typeof p === "string" ? [p.trim(), ""] : [p[0], "n"]; }), 300, 226, 29, 560, "#fff"); in28("ra", a.h); NX = a.C.filter(function (c, i) { return typeof it.A[i] !== "string"; }).map(function (c) { return [c[0], 226, Math.max(c[1] + 16, 120)]; }); in28("rb", row4([[it.P, "p"], [it.B.trim(), ""]], 176, 292, 29, 320, "#fff").h); }
      X = W.map(function (w, i) { return [406 + i * 122, 292, 118]; }); in28("cl", W.map(function (w, i) { return plug(w, X[i][0] + 6, 292); }).join("")); hits();
    }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); S.tk++; note(""); SFX.tap(); st ? noun(i) : word(i); }
    function word(i) {
      var w = W[i], ok = w === it.w, x0 = X[i][0] + 6, tx = it.k < 0 ? 104 : 80; $("ta").innerHTML = "";
      run106(T(450), function (u) { in28("cl", W.map(function (q, j) { return j === i ? plug(q, mix47(x0, tx, es39(u)), 292) : plug(q, X[j][0] + 6, 292); }).join("")); }, function () {
        var t = it.k < 0 ? "my friend." : it.B.trim(), z = Math.max(96, wd20(w, 28) + 34); in28("rb", row4([[t, ""]], tx + z / 2 + 10 + wd20(t, 29) / 2, 292, 29, 330, "#fff").h);
        if (!ok) { miss = true; SFX.zap4(); in28("fx", at4(tx, 292, ray4(56, 82, 11, "#FF6A4D"))); if (it.k < 0) { PC = { k: 1 }; SFX.woof4(); } var n = 0; run106(T(500), function (u) { in28("fx", Math.floor(u * 10) % 2 ? "" : at4(tx, 292, ray4(56, 82, 11, "#FF6A4D"))); }); no4("p3_" + it.n); return say("p3_" + it.n, function () { later(function () { in28("fx", ""); dark(); two(); ask4(my, S, "q3_" + it.n); }, T(200)); }); }
        SFX.on4(); if (it.k < 0) return right(0); st = 1; cable(); $("panel").querySelector(".task").innerHTML = "<b>Plug it into the right noun!</b><small>它说明的是哪个名词？点一点这个名词！</small>"; ask4(my, S, "q3_n");
      });
    }
    // step 2: the clause is ready, both nouns are sockets
    function cable() {
      in28("rb", ""); var c = row4([[W[W.indexOf(it.w)] + " " + it.B.replace(/\.$/, "").trim(), "c"]], 320, 294, 29, 420); in28("cl", '<path d="M0 306 Q40 326 ' + (c.C[0][0] - c.C[0][1] / 2 - 4) + ' 294" fill="none"' + s19("#FFD84D", 8) + "/>" + c.h);
      in28("ra", '<g class="soc4">' + row4(it.A.map(function (p) { return typeof p === "string" ? [p.trim(), ""] : [p[0], "n"]; }), 300, 226, 29, 560, "#fff").h + "</g>" ); in28("fx", NX.map(function (q) { return '<g class="soc4"><path d="M' + (q[0] - 9) + " 257 V266 M" + (q[0] + 9) + ' 257 V266"' + s19("#FFD84D", 6) + "/></g>"; }).join("")); X = NX; hits();
    }
    function one(k, bad) { in28("fx", ""); in28("cl", ""); in28("ra", row4(lit4(it.R[k][0], bad ? "x" : it.k < 0 ? "v" : "c"), 300, 226, 30, 570, "#fff").h); in28("rb", row4(lit4(it.R[k][1], bad ? "x" : it.k < 0 ? "v" : "c"), 300, 292, 30, 570, "#fff").h); }
    function noun(k) {
      $("ta").innerHTML = ""; var q = NX[k]; run106(T(400), function (u) { in28("fx", '<path d="M' + mix47(120, q[0], u) + " " + mix47(294, 262, u) + ' Q200 320 60 320" fill="none"' + s19("#FFD84D", 8) + "/>"); }, function () {
        one(k, k !== it.k); PC = { k: k }; SFX.on4(); if (k === it.k) return right(k); miss = true; later(function () { SFX.boing(); if (it.n === 3) SFX.tick4(); if (it.n === 1) SFX.woof4(); }, T(200));
        later(function () { no4("n3_" + it.n); say("n3_" + it.n, function () { later(function () { dark(); cable(); ask4(my, S, "q3_n"); }, T(500)); }); }, T(900));
      });
    }
    function right(k) {
      one(k); PC = { k: 0 }; if (it.k >= 0) PC.k = it.k; else PC.k = 0; mark(!miss, rc4(it.id, "c", it.k < 0 ? "The boy who feeds the dogs ___ my friend." : it.A.map(function (p) { return typeof p === "string" ? p : p[0]; }).join("") + " " + it.P + it.B + " Make one sentence!", it.k < 0 ? ["is", "are"] : it.R.map(function (q) { return q.join(" ").replace(/\*/g, ""); }), it.k < 0 ? "is" : it.R[it.k].join(" ").replace(/\*/g, ""), D.TX[(it.k < 0 ? "p3_" : "n3_") + it.n][0])); note('<span class="ok">✓</span>'); confetti(20);
      if (it.n === 1 || it.n === 5) SFX.woof4(); else if (it.n === 3) SFX.tick4(); else SFX.chime(); say("f3_" + it.n, function () { later(function () { r++; r < 5 ? item() : last(); }, T(900)); });
    }
    function last() { S.over = true; H4 = null; SFX.fanfare(); confetti(40); later(done, T(1200)); }
    H4 = function () { return it ? hk4(3, r, my, S, it.id, st, X.map(function (q, i) { return [st ? "noun" + i : W[i], st ? i === it.k : W[i] === it.w, [q[0], q[1]]]; })) : null; };
    item();
  }
  var open3g4 = opn4("i3", 2, function () { return shp4({}) + at4(150, 318, bolt4({ face: "joy", R: [56, -92] }), 1.15); }, function (u) { var v = Math.min(1, u / 2.4), g = 70 * (1 - es39(v)), P = [["#E5486A", 330 - g], ["#2F6FD6", 484 + g]]; in28("o0", '<path d="M206 206 Q250 190 ' + (P[0][1] - 46) + ' 176 M600 190 Q580 170 ' + (P[1][1] + 46) + ' 176" fill="none"' + s19(K19, 11) + '/><path d="M206 206 Q250 190 ' + (P[0][1] - 46) + ' 176 M600 190 Q580 170 ' + (P[1][1] + 46) + ' 176" fill="none"' + s19("#FFD84D", 6) + "/>" + R30(P[0][1] - 46, 146, 92, 60, 12, P[0][0], K19, 5) + R30(P[1][1] - 46, 146, 92, 60, 12, P[1][0], K19, 5) + '<path d="M' + (P[0][1] + 46) + " 162 h24 M" + (P[0][1] + 46) + ' 190 h24"' + s19(K19, 11) + '/><path d="M' + (P[0][1] + 46) + " 162 h24 M" + (P[0][1] + 46) + ' 190 h24"' + s19("#C9D3E6", 6) + "/>" + (v === 1 ? at4(408, 176, ray4(66, 92, 12, "#E08A00")) : "")); });
