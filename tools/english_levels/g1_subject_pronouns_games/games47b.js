  function frog47() { return gAt(290, 324, 0.82, '<g class="jmp45">' + pic38("frog", { arm: "up" }) + "</g>"); }
  // the beep of the shared sounds (if/walkie.js): f, start, length, kind, loudness
  function bz(f, at, len, type, vol) { var c = ac(), o, g, t; if (!c) return; t = c.currentTime + (at || 0); o = c.createOscillator(); g = c.createGain(); o.type = type || "sine"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.008, vol || 0.1, len || 0.1); o.start(t); o.stop(t + (len || 0.1) + 0.05); }
  SFX.fall47 = function () { for (var i = 0; i < 9; i++) beepX(900 - i * 85, i * 0.07, 0.08, "triangle"); };
  SFX.run47 = function () { for (var i = 0; i < 6; i++) beepX(i % 2 ? 210 : 170, i * 0.12, 0.04, "triangle"); };
  SFX.lift47 = function () { for (var i = 0; i < 6; i++) beepX(260 + i * 60, i * 0.13, 0.12, "sine"); };
  function both47(f) { var n = 0; return function () { if (++n === 2) f(); }; }
  function mix47(a, b, u) { return a + (b - a) * u; }

  /* ================= game 1: Party Lift. Everybody who gets in stays in; one floor higher after each round ================= */
  function playG1(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [76, 198, 320], Y = 218, CX = 496, FY = 276, miss = false, IN = R1.slice(0, r).map(function (q) { return q.P[0]; });
    world('<g id="fl"></g><g id="cn"></g><g id="cr"></g><g id="jl"></g><g id="cl"></g><g id="se"></g><g id="fx" pointer-events="none"></g>');
    function floors(a, b) { var h = "", k; for (k = a; k <= b; k++) h += gAt(0, -330 * k, 1, k < 0 ? bas47() : k >= R1.length ? roo47() : flo47(k)); in28("fl", '<g id="fs">' + h + "</g>"); }
    function cam(v) { $("fs").setAttribute("transform", "translate(0 " + (330 * v).toFixed(1) + ")"); }
    function verb(w) { return R1.filter(function (q) { return q.P[0] === w; })[0].v.replace(/s$/, ""); }
    function car(L, x) { var A = L.map(function (w) { return [w, SEAT47[w]]; }).sort(function (a, b) { return a[1][1] - b[1][1]; }); in28("cr", '<g id="cg">' + car47() + (x === "o" && S.g && L.indexOf("wizard") >= 0 ? gAt(-24, -46, 0.66, wh47(S.g, "", "o")) : "") + A.map(function (q) { return gAt(q[1][0], q[1][1], q[1][2], wh47(q[0], x === "o" ? "" : verb(q[0]), x === "o" ? "o" : "")); }).join("") + (x === "o" && S.g && L.indexOf("wizard") < 0 ? gAt(0, 0, 0.66, wh47(S.g, "", "o")) : "") + car47(1) + "</g>"); pos40("cg", CX, FY); }
    function sent(p) { in28("se", gAt(230, 40, 1, (p ? '<g class="pop28">' : "<g>") + snt47(it.p, it.v, { fs: 42, end: "!" }) + "</g>")); }
    function cands(k) { in28("cn", it.L.map(function (w, i) { return k === i ? "" : btn40("cd" + i, X[i], Y, gAt(0, FY - Y, /girls|boys/.test(w) ? 0.7 : 1, wh47(w, it.v.replace(/s$/, ""))), 118, 122); }).join("")); it.L.forEach(function (w, i) { ends37("cd", i, go); }); }
    function ask(pre) { cands(); sent(); S.busy = false; sayAll((pre || []).concat(["q1_" + it.id])); }
    function item(up) {
      it = R1[r]; it.L = shuffle(it.P.slice()); O = it.L.map(function (w) { return w === it.P[0] ? it.ans : w; }); miss = false; S.over = false; S.g = null; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); in28("cl", ck47(0, r)); in28("cn", ""); in28("se", ""); car(IN); var pre = first && !S.told ? ["i1"] : []; S.told = 1;
      if (!up) { floors(r - 1, r + 1); cam(r); return ask(pre); }
      SFX.lift47(); run37(T(1300), function (u) { cam(r - 1 + es39(u)); }, function () { SFX.ding(); floors(r - 1, r + 1); cam(r); ask(pre); });
    }
    // somebody hops into the lift
    function hop(i, cb) { var w = it.L[i], big = /girls|boys/.test(w) ? 0.7 : 1; in28("fx", '<g id="hp">' + wh47(w, "") + "</g>"); SFX.boing(); run37(T(650), function (u) { pos40("hp", mix47(X[i], CX, es39(u)), FY - 60 * Math.sin(u * 3.14), mix47(big, 0.66, u)); }, function () { in28("fx", ""); cb(); }); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = it.L[i], ok = w === it.P[0]; cands(i);
      if (ok) { S.over = true; mark(!miss, rcq31(it, "pl-")); ok31("<b>" + it.vt + "</b>"); return hop(i, function () { IN.push(w); car(IN); SFX.cheer(); sent(1); confetti(14); var end = both47(function () { r++; if (r >= R1.length) return last(); item(true); }); say("q1_" + it.id, end); later(end, T(2300)); }); }
      miss = true; hop(i, function () { S.g = w; drop(w); });
    }
    // the wrong one: the lift falls into the jelly
    function drop(w) {
      car(IN, "o"); in28("cn", ""); in28("cl", ""); in28("se", ""); floors(-1, r); cam(r); SFX.buzz && SFX.buzz(); in28("jl", '<g id="jg">' + jel47() + "</g>"); $("jg").setAttribute("transform", "translate(0 " + 330 * (r + 1) + ")"); SFX.fall47();
      run37(T(800 + r * 160), function (u) { var v = mix47(r, -1, u * u); cam(v); $("jg").setAttribute("transform", "translate(0 " + (330 * (v + 1)).toFixed(1) + ")"); }, function () {
        SFX.spl34(); SFX.boing(); run37(T(1300), function (u) { var k = 1 - u; pos40("cg", CX, FY + 22 * Math.sin(u * 20) * k, 1, 7 * Math.sin(u * 26) * k); $("jg").setAttribute("transform", "translate(0 " + (12 * Math.sin(u * 22) * k).toFixed(1) + ")"); }, function () { pos40("cg", CX, FY); say(wrong33("e1_" + it.id + "_" + w), back); }); });
    }
    function back() { S.g = null; car(IN); SFX.lift47(); run37(T(900), function (u) { var v = mix47(-1, r, es39(u)); cam(v); $("jg").setAttribute("transform", "translate(0 " + (330 * (v + 1)).toFixed(1) + ")"); }, function () { in28("jl", ""); floors(r - 1, r + 1); cam(r); in28("cl", ck47(0, r)); ask(); }); }
    function last() { in28("se", ""); in28("cn", ""); in28("cl", ""); floors(r - 1, r); SFX.lift47(); run37(T(1500), function (u) { cam(r - 1 + es39(u)); }, function () { SFX.fanfare(); confetti(40); in28("fx", '<g id="bn">' + blo47() + "</g>"); run37(T(1500), function (u) { pos40("bn", 40 + 170 * u, 60 + 176 * es39(u), 1); }); say("fin1", function () { later(done, T(600)); }); }); }
    pn31("<b>Listen! Who gets in?</b>", "听一听：谁可以坐电梯？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item();
  }

  /* ================= game 2: Secret Radio. Nobody may say the names, so a pronoun calls the performer: whoever it means runs into the spotlight and does it ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [214, 354, 494], Y = 276, SX = 440, FY = 207, miss = false, WHO = { He: "king", She: "queen", It: "clock", They: "ducks" }, W = { king: [76, 0.7], queen: [140, 0.72], clock: [199, 0.62], ducks: [289, 0.62] }, SC = { king: 0.98, queen: 0.98, clock: 0.98, ducks: 0.92 };
    world('<g id="bg"></g><g id="wt"></g><g id="ac"></g><g id="cl"></g><g id="se"></g><g id="wk"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>');
    function wait47(out, v, puz) { in28("wt", Object.keys(W).map(function (w) { return w === out ? "" : gAt(W[w][0], FY, W[w][1], act47(w, v || "")) + (w === puz ? gAt(W[w][0] + 20, 96, 1, '<g class="pop28"><circle r="15" fill="#fff"' + s19("#5B6B86", 4) + "/>" + tt9("?", 0, 9, 25, "#D92B1C", 800) + "</g>") : ""); }).join("")); }
    function lamps(n, spot) { in28("bg", stg47(n, spot)); }
    function radio(on) { in28("wk", R30(118, 224, 474, 104, 18, "#FFC93C", "#1E2A4A", 5) + gAt(70, 326, 0.7, wtk47({ on: on }))); }
    function keys(k) { in28("bs", O.map(function (p, i) { return btn40("rb" + i, X[i], Y, btn47(p, k === i), 134, 104); }).join("")); O.forEach(function (p, i) { ends37("rb", i, go); }); }
    function card(k, v, p) { in28("se", gAt(218, 38, 1, shc47(it.n, v || it.v, k, p))); }
    function ask(pre) { lamps(r); wait47(); in28("ac", ""); in28("fx", ""); card(1); radio(0); keys(); S.busy = false; sayAll((pre || []).concat(["q2_" + it.id])); }
    function item() { it = R2[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("cl", ck47(1, r)); var pre = first && !S.told ? ["i2"] : []; S.told = 1; ask(pre); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans, w = WHO[p], b = it.v.replace(/s$/, ""), v = p === "They" ? b : b + "s"; keys(i); radio(1); SFX.krr47();
      if (ok) { S.over = true; mark(!miss, rcq31(it, "sr-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      // the noun turns over and the pronoun is there; with They the s of the verb falls off
      run37(T(260), function (u) { card(1 - u); }, function () {
        if (it.v !== v && p === "They") { in28("fx", '<g id="fs">' + tt9("s", 0, 13, 37, K19, 800) + "</g>"); run37(T(900), function (u) { pos40("fs", 218 + wd20(it.n + it.v, 37) / 2 + 24 * u, 38 + 190 * u * u, 1, 200 * u); }, function () { in28("fx", ""); }); }
        run37(T(260), function (u) { card(u, v, p); }, function () { card(1, v, p); });
        var next = both47(function () { show(w, b, ok); }); later(function () { say("s2_" + it.id + "_" + p, next); }, T(330)); later(function () { come(w, next); }, T(500)); });
    }
    function come(w, cb) { wait47(w, "", w === WHO[it.ans] ? "" : WHO[it.ans]); lamps(r, 1); SFX.run47(); in28("ac", '<g id="pf">' + run47(w) + "</g>"); run37(T(900), function (u) { pos40("pf", mix47(W[w][0], SX, u), FY, mix47(W[w][1], SC[w], u)); }, function () { in28("pf", act47(w, "")); cb(); }); }
    function leave(w, cb) { SFX.run47(); in28("ac", '<g id="pf">' + run47(w) + "</g>"); run37(T(650), function (u) { pos40("pf", mix47(SX, W[w][0], u), FY, mix47(SC[w], W[w][1], u)); $("pf").setAttribute("transform", $("pf").getAttribute("transform") + " scale(-1 1)"); }, function () { in28("ac", ""); lamps(S.over ? r + 1 : r); wait47(); cb(); }); }
    // the show: what the sentence says can be seen and heard
    function show(w, b, ok) {
      in28("ac", '<g id="pf">' + act47(w, b === "jump" ? "up" : b) + "</g>"); pos40("pf", SX, FY, SC[w]); var end = both47(function () { ok ? clap(w) : leave(w, function () { say(wrong33("e2_" + it.id + "_" + O.filter(function (p) { return WHO[p] === w; })[0]), function () { ask(); }); }); });
      if (b === "jump") run37(T(2100), function (u) { pos40("pf", SX, FY - 58 * Math.sin(Math.min(1, (u * 3 % 1) / 0.94) * Math.PI), SC[w]); }, end); else later(end, T(2100)); say("p_" + b + (b === "sing" || b === "ring" ? "_" + w : ""), end);
    }
    function clap(w) { in28("ac", gAt(SX, FY, SC[w], act47(w, ""))); wait47(w, "clap"); lamps(r + 1, 1); SFX.cheer(); SFX.chime(); confetti(16); later(function () { leave(w, function () { r++; if (r >= R2.length) return last(); item(); }); }, T(1300)); }
    function last() {
      in28("se", ""); in28("bs", ""); in28("cl", ""); in28("fx", ""); radio(0); in28("bg", stg47(4, 1)); wait47("", "clap"); SFX.fanfare(); confetti(40);
      in28("wk", ""); in28("ac", gAt(SX, FY, 0.95, '<g class="pop28">' + flr47() + "</g>")); say("fin2", function () { later(done, T(600)); });
    }
    pn31("<b>Which pronoun fits?</b>", "嘘！不能说名字！点对讲机上的一个代词，代替黄色的名词！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    item();
  }

  /* ================= game 3: Zip Line. The microphone shows who speaks, the helmet shows who flies ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X = [314, 428, 542], Y = 282, PX = { Kim: 66, Ben: 178 }, GY = 232, RY = 96, miss = false, CO = ["#4FA3F0", "#F2558A", "#5CC48A", "#FFC93C"];
    world('<g id="bg"></g><path d="M-10 96 H610"' + s19("#1E2A4A", 5) + '/><g id="bd"></g><g id="pl"></g><g id="rd"></g><g id="cd"></g><g id="cl"></g><g id="bb"></g><g id="fx" pointer-events="none"></g>');
    function sky(s) { in28("bg", R30(0, 0, 600, 330, 0, SK3[r]) + '<circle cx="470" cy="190" r="44" fill="#FFE27A"/>' + gAt(-(s || 0) + r * 0, 0, 1, cty47(-90 - r * 30))); }
    function px(w) { return it && it.id === "we" ? { Kim: 78, Ben: 150 }[w] : PX[w]; }
    function man(w) { var sp = it.s === w, f = it.f.indexOf(w) >= 0, m = !sp ? "" : it.id === "you" ? "you" : it.id === "we" ? "" : "me"; return (f ? '<ellipse cy="0" rx="42" ry="9" fill="#FFE98A"/>' : "") + (sp ? spk47(w, m) : prs47(w, {})) + (f ? hel47() : ""); }
    function crew(out) { var L = ["Ben", "Kim"].filter(function (w) { return out.indexOf(w) < 0; }); in28("pl", '<g id="pf">' + bld47() + (it.id === "we" && !out.length ? "" : "") + L.map(function (w) { return gAt(px(w), GY, 1, man(w)); }).join("") + (it.id === "we" && !out.length ? gAt(78, GY, 1, arm47g([[18, -56], [46, -50], [60, -58]], "#FF7A9C")) : "") + "</g>"); }
    function bubble(p) { var x = it.s === "Kim" ? 76 : 188; in28("bb", bbl47(p || "I", "fly", p ? 150 : 158, 42, x, GY - (it.f.indexOf(it.s) >= 0 ? 134 : 124), { hide: p ? 0 : 1, pop: p ? 1 : 0, fs: 38 })); }
    function cards(k) { in28("cd", O.map(function (p, i) { return k === i ? "" : btn40("zc" + i, X[i], Y, '<g class="bobp34" style="animation-delay:-' + i * 0.5 + 's">' + prn47(p, { fs: 42, plain: 1, w: 100 }) + "</g>", 108, 82); }).join("")); O.forEach(function (p, i) { ends37("zc", i, go); }); }
    function ask(pre) { crew([]); bubble(); cards(); in28("rd", ""); in28("fx", ""); S.busy = false; sayAll((pre || []).concat(["q3_" + it.id])); }
    function item() { it = R3[r]; O = ["I", "You", "We"]; miss = false; S.over = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); sky(); in28("bd", ""); in28("cl", ck47(2, r)); var pre = first && !S.told ? ["i3"] : []; S.told = 1; ask(pre); }
    function who(p) { var o = it.s === "Kim" ? "Ben" : "Kim"; return p === "I" ? [it.s] : p === "You" ? [o] : ["Kim", "Ben"]; }
    function riders(L, f) { in28("rd", L.map(function (w, i) { return '<g id="z' + i + '">' + hng47(w, f) + "</g>"; }).join("")); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans, L = who(p), n = L.length; cards(i); SFX.pop39();
      if (ok) { S.over = true; mark(!miss, rcq31(it, "zl-")); ok31("<b>" + it.vt + "</b>"); bubble(p); say("a3_" + p, function () { fly(L); }); return; }
      miss = true; in28("bb", ""); lift(L, "o", function () { bump(L, p); });
    }
    // they hang on the rope: from the roof up to it
    function lift(L, f, cb) { crew(L); riders(L, f); SFX.key45 && SFX.key45(); run37(T(500), function (u) { L.forEach(function (w, i) { pos40("z" + i, mix47(px(w), 180 + (i - (L.length - 1) / 2) * 92, u), mix47(GY - 106, RY + 52, es39(u)), 1); }); }, cb); }
    function fly(L) {
      in28("bb", ""); in28("cl", ""); in28("cd", ""); lift(L, "", function () {
        SFX.zoom40(); SFX.cheer(); in28("bd", [0, 1, 2].map(function (i) { return '<g id="b' + i + '">' + brd47g(CO[(i + r) % 4]) + "</g>"; }).join("")); in28("fx", '<g id="cd2">' + cloud31(0, 0, 3.1, "#fff", "#C9A8C0") + "</g>"); var n = L.length, rest = ["Kim", "Ben"].filter(function (w) { return L.indexOf(w) < 0; }), land = 0, h = [180, 180];
        run37(T(3800), function (u) {
          var s = 1500 * es39(u); $("bg").lastChild.setAttribute("transform", "translate(" + -(s * 0.34).toFixed(1) + " 0)"); pos40("pf", -s * 1.1, 0, 1);
          var v = Math.min(1, u / 0.3), e = Math.max(0, (u - 0.8) / 0.2), sw = Math.sin(u * 22) * 9 * (1 - e); L.forEach(function (w, i) { var q = $("z" + i); if (!q) return; pos40("z" + i, mix47(180, 330, es39(v)) + (i - (n - 1) / 2) * 92 + 260 * e * e, RY + 52, 1, sw + 6); });
          [0, 1, 2].forEach(function (i) { pos40("b" + i, 700 + i * 130 - 900 * Math.max(0, u - 0.05 - i * 0.08) * 1.6, 60 + i * 34 + 10 * Math.sin(u * 20 + i), 1); }); pos40("cd2", 900 - 1700 * Math.max(0, (u - 0.36) / 0.5), 150, 1);
          if (u > 0.4 && !land) { land = 1; SFX.whoosh(); }
        }, function () { SFX.ding(); r++; if (r >= R3.length) return last(); next(L, rest); });
      });
    }
    // the next roof comes; both land there
    function next(L, rest) {
      it = R3[r]; sky(); in28("fx", ""); in28("bd", ""); in28("cd", ""); in28("pl", '<g id="pf">' + bld47() + "</g>"); var A = ["Kim", "Ben"]; riders(A, ""); SFX.whoosh();
      run37(T(900), function (u) { var e = es39(u); pos40("pf", 620 * (1 - e), 0, 1); A.forEach(function (w, i) { pos40("z" + i, mix47(-160 - (rest.indexOf(w) >= 0 ? 260 : 0), px(w), Math.min(1, u * 1.15)), mix47(RY + 52, GY - 106, Math.max(0, (u - 0.8) * 5)), 1); }); }, function () { SFX.kick40(); item(); });
    }
    // the wrong pronoun: these riders fly into a sleeping bear and turn upside down
    function bump(L, p) {
      var n = L.length; in28("bd", '<g id="be">' + bea47() + "</g>"); pos40("be", 760, RY + 48, 0.95); SFX.zoom40(); run37(T(900), function (u) { pos40("be", 760 - 236 * es39(Math.min(1, u * 1.3)), RY + 48, 0.95); L.forEach(function (w, i) { pos40("z" + i, 180 + (i - (n - 1) / 2) * 92 + (n > 1 ? 190 : 256) * u * u, RY + 52, 1, 8); }); }, function () {
        SFX.kick40(); SFX.boing(); in28("fx", gAt(n > 1 ? 474 : 480, 170, 1, '<g class="pop28">' + star31(0, 0, 34, "#FFD84D", "#C9562E") + tt9("Boing!", 0, 7, 19, K19, 800) + "</g>")); run37(T(900), function (u) { pos40("be", 524 + 14 * Math.sin(u * 14) * (1 - u), RY + 48, 0.95); L.forEach(function (w, i) { var x = 180 + (i - (n - 1) / 2) * 92 + (n > 1 ? 190 : 256) - 60 * u; $("z" + i).setAttribute("transform", "translate(" + x.toFixed(1) + " " + (RY + 52 - 40 * u) + ") rotate(" + (540 * es39(u)).toFixed(0) + " 0 " + (40 - 80 * u * 0) + ")"); }); }, function () { SFX.fall47(); in28("fx", ""); L.forEach(function (w, i) { var x = 180 + (i - (n - 1) / 2) * 92 + (n > 1 ? 130 : 196); $("z" + i).setAttribute("transform", "translate(" + x + " " + (RY + 52) + ")"); in28("z" + i, up47(w)); }); in28("cd", ""); say(wrong33("e3_" + it.id + "_" + p), function () { back(L); }); }); });
    }
    function up47(w) { return '<g class="sng12">' + '<path d="M-26 -36 H26"' + s19("#1E2A4A", 8) + '/><circle cx="-13" cy="-44" r="8" fill="#C9D2E0"' + s19("#1E2A4A", 4) + '/><circle cx="13" cy="-44" r="8" fill="#C9D2E0"' + s19("#1E2A4A", 4) + '/><path d="M-9 -36 V-14 M9 -36 V-14"' + s19("#1E2A4A", 5) + "/>" + '<g transform="translate(0 -20) rotate(180) scale(.95)">' + prs47(w, { arm: "up", face: "o" }) + hel47() + "</g></g>"; }
    function back(L) { SFX.whoosh(); var n = L.length; run37(T(700), function (u) { pos40("be", 524 + 240 * u, RY + 48, 0.95); L.forEach(function (w, i) { pos40("z" + i, mix47(180 + (i - (n - 1) / 2) * 92 + (n > 1 ? 130 : 196), px(w), es39(u)), RY + 52, 1); }); }, function () { in28("bd", ""); ask(); }); }
    function last() { it = R3[3]; in28("rd", ""); in28("bd", ""); in28("fx", ""); in28("bg", R30(0, 0, 600, 330, 0, "#8E6CA8") + cty47(-60)); in28("pl", gAt(180, 0, 1, bld47()) + gAt(200, GY, 1, prs47("Kim", { arm: "up" })) + gAt(280, GY, 1, prs47("Ben", { arm: "up" })) + gAt(384, GY, 0.9, '<g class="pop28">' + bxl47() + "</g>")); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(500)); }); }
    pn31("<b>Who flies? Pick the pronoun!</b>", "看话筒：谁在说话？戴头盔的人要飞！点一个代词！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }
  function bxl47() { return R30(-54, -56, 108, 56, 5, "#D9A25F", "#5A3410", 5) + '<path d="M-54 -56 L-78 -78 M54 -56 L78 -78"' + s19("#5A3410", 6) + "/>" + gAt(0, -8, 0.66, lam47(0, 150)); }

  /* ================= game 4: Cake Rescue. The picture shows who pulls; Kim always speaks ================= */
  function playG4(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X, Y = 282, miss = false, C = 104, mv = 0, PL, V = { t: 0, go: 0, p: 0, x: 0, n: 3, a: 5, on: 1 };
    world('<g id="bg"></g><g id="ck"></g><g id="pu"></g><g id="rp"></g><g id="pv"></g><g id="sp"></g><g id="km"></g><g id="cl"></g><g id="bb"></g><g id="cd"></g><g id="fx" pointer-events="none"></g>');
    // the cart, the pullers and the rope are always placed together: the rope starts at the ring of the cart and goes through every hand. V.go: they pull, V.p: 0 the rope hangs ... 1 it is tight
    function gy(x) { return V.flat ? 306 : hy47(x); }
    function cake(n, a) { V.n = n; V.a = a; in28("ck", '<g id="cg">' + cak47(n, a) + "</g>"); place(); }
    function crew(go) { V.go = go; PL = pul47(it.id); in28("pu", PL.map(function (q, i) { return '<g id="pb' + i + '">' + q.body(go) + "</g>"; }).join("")); in28("pv", PL.map(function (q, i) { return '<g id="po' + i + '">' + q.over(go) + "</g>"; }).join("")); place(); }
    function place() {
      if (!PL || !$("cg") || !$("pb0")) return; var an = V.flat ? 0 : HA47, z = V.flat ? 0.86 : 1, cx = C + V.x, w = V.go ? Math.sin(V.t * 9) : 0, cy = gy(cx) + (V.go ? 1.2 * Math.sin(V.t * 23) : 0), R;
      $("cg").setAttribute("transform", "translate(" + cx.toFixed(1) + " " + cy.toFixed(1) + ") rotate(" + an + ") scale(" + z + ")"); R = [pt47(cx, cy, z, an, HK47)];
      PL.forEach(function (q, i) { var x = cx + (V.flat ? 128 + i * 58 : q.x) - 13 * (1 - V.p) + w * 2, s = q.s * z, y = gy(x), tr = "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + an + ") scale(" + s.toFixed(3) + ")"; $("pb" + i).setAttribute("transform", tr); $("po" + i).setAttribute("transform", tr); q.H.forEach(function (h) { R.push(pt47(x, y, s, an, h)); }); });
      in28("rp", rop47(R, V.p)); window.__rope = { hook: R[0], rope: R };
    }
    // f(u) runs along while they pull; the rope gets tight first
    function haul(ms, f, cb) { crew(1); var t0 = V.t; run37(ms, function (u) { V.t = t0 + u * ms / 1000 * (FAST ? 5 : 1); V.p = Math.min(1, u * 5); f(u); place(); }, cb); }
    function slack() { crew(0); V.p = 0; place(); }
    function kim() { in28("km", it.id === "we" ? "" : gAt(556, hy47(556), 0.92, spk47("Kim", ""))); }
    function bubble(p) { var we = it.id === "we"; in28("bb", bbl47(p || "I", it.v, 392, 44, we ? 404 : 552, we ? 134 : 112, { hide: p ? 0 : 1, pop: p ? 1 : 0, fs: 38 })); }
    function cards(k) { in28("cd", O.map(function (p, i) { return k === i ? "" : btn40("cc" + i, X[i], Y, '<g class="bobp34" style="animation-delay:-' + i * 0.5 + 's">' + prn47(p, { fs: 40, plain: 1, w: 124 }) + "</g>", 130, 80); }).join("")); O.forEach(function (p, i) { ends37("cc", i, go); }); }
    function ask(pre) { in28("sp", ""); in28("fx", ""); cake(3 + r, 5); slack(); kim(); bubble(); cards(); S.busy = false; sayAll((pre || []).concat(["q4_" + it.id])); }
    function item() { it = R4[r]; O = shuffle(it.opts.slice()); X = O.length > 2 ? [230, 362, 494] : [286, 426]; miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); in28("bg", hil47(r, mv)); in28("cl", ck47(3, r)); var pre = first && !S.told ? ["i4"] : []; S.told = 1; ask(pre); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var p = O[i], ok = p === it.ans; cards(i); SFX.pop39();
      if (ok) { S.over = true; mark(!miss, rcq31(it, "cr-")); ok31("<b>" + it.vt + "</b>"); bubble(p); in28("cd", ""); SFX.eng40(); var end = both47(function () { in28("fx", ""); r++; if (r >= R4.length) return last(); item(); }); say("a4_" + it.id, end); return roll(end); }
      miss = true; in28("bb", ""); lean(p);
    }
    // up the hill, and one more layer drops onto the cake
    function roll(cb) {
      var m0 = mv, n = 3 + r, dr = 0; in28("fx", '<g id="ly">' + '</g>'); haul(T(3000), function (u) { mv = m0 + 560 * es39(u); in28("bg", hil47(r, mv)); var a = 6 * Math.sin(u * 16) * (1 - u); cake(u > 0.86 ? n + 1 : n, a); if (u > 0.55 && u < 0.86) { var q = (u - 0.55) / 0.31, w = 104 - n * 10; if (!dr) { dr = 1; in28("ly", R30(-w / 2, -25, w, 25, 6, CK47[n][0], CK47[n][1], 4)); } pos40("ly", C + n * 2.6, mix47(-20, hy47(C) - 30 - n * 25, q * q), 1); } else if (u >= 0.86 && dr === 1) { dr = 2; in28("ly", ""); SFX.kick40(); SFX.chime(); } }, function () { SFX.cheer(); slack(); later(cb, T(300)); });
    }
    // the cake leans and leans; cream flies on everybody
    function lean(p) {
      SFX.eng40(); haul(T(900), function (u) { cake(3 + r, 5 + 24 * es39(u)); }, function () { SFX.fall47(); in28("fx", [0, 1, 2, 3, 4].map(function (i) { return '<g id="cs' + i + '">' + spt47g([[0, 0, 0.9]]) + "</g>"; }).join("")); var E = it.id === "we" ? [[244, 170], [320, 162], [392, 156], [286, 230], [456, 208]] : it.id === "ducks" ? [[254, 180], [328, 172], [402, 164], [548, 172], [440, 214]] : it.id === "king" ? [[262, 158], [298, 150], [262, 180], [548, 172], [336, 226]] : [[300, 160], [352, 184], [296, 196], [548, 172], [400, 216]];
        run37(T(700), function (u) { E.forEach(function (e, i) { pos40("cs" + i, mix47(C + 40, e[0], u), mix47(130, e[1], u) - 70 * Math.sin(u * 3.14), 0.5 + 0.5 * u); }); }, function () { SFX.spl34(); in28("fx", ""); in28("sp", spt47g(E.map(function (e) { return [e[0], e[1], 0.9]; }))); slack(); cake(3 + r, 26); say(wrong33("e4_" + it.id + "_" + p), function () { SFX.boing(); run37(T(500), function (u) { cake(3 + r, 26 - 21 * es39(u)); }, function () { ask(); }); }); }); });
    }
    // the children pull the cart to the secret door
    function last() { ["bb", "cd", "cl", "km", "fx", "sp"].forEach(function (k) { in28(k, ""); }); in28("bg", out47(4.9) + gAt(416, 278, 1, dor47())); V.flat = 1; V.x = -470; cake(7, 0); SFX.whoosh(); haul(T(2200), function (u) { V.x = mix47(-470, -36, es39(u)); }, function () { slack(); SFX.fanfare(); confetti(40); say("fin4", function () { later(function () { clue31(3, function () { end47(done); }); }, T(500)); }); }); }
    pn31("<b>Who pulls? Pick the pronoun!</b>", "蛋糕要倒了！看图：谁在拉？Kim 应该怎么说？", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q4_" + it.id }; };
    item();
  }

  /* ---------- after each game: one more strange thing on the spy table; one tap ---------- */
  function clue31(n, cb) {
    run++; var my = run, d = 0, open = false, P5 = [[72, 0.62], [170, 0.62], [286, 0.72]], T5 = [["Somebody lost a balloon!", "有人丢了一个气球！点一点！", "A red balloon! Strange!", "一个红气球！奇怪，这是要干什么？"], ["A bag of flour!", "一袋面粉！点一点！", "Atchoo! Who needs so much flour?", "阿嚏！谁要用这么多面粉？"], ["A box of little lamps!", "一箱小彩灯！点一点，让它们亮起来！", "So many lamps! What for?", "这么多彩灯，用来做什么？"], ["A card! Open it!", "一张卡片！点一点，打开它！", "For you! Hurry, to the secret door!", "是给你的！快，去秘密之门！"]][n]; window.__d = null;
    gtitle.innerHTML = "<b>🔍 The spy table</b><span>侦探桌</span>";
    function th(i, on) { return [blo47(), flr47(on), i === 2 ? (on ? lam47(1, 190) : lam47(0, 190)) : "", crd47(on)][i]; }
    function old() { return [0, 1, 2].slice(0, n).map(function (i) { return gAt(P5[i][0], 250, P5[i][1], i === 2 ? lam47(1) : th(i)); }).join(""); }
    var CX = n === 0 ? 300 : n === 1 ? 330 : 440, SC = [1.35, 1.35, 1.35, 1.5][n]; world(rom47('<g id="ol">' + old() + '</g><g id="tp" class="tapc"><g class="bobp34">' + gAt(CX, 252, SC, th(n)) + "</g>" + hitAt(CX, 180, 220, 180) + '</g><g id="fx" pointer-events="none"></g>'));
    pn31("<b>" + T5[0] + "</b>", T5[1]); say("c" + (n + 1));
    $("tp").addEventListener("click", function () { if (my !== run || locked() || d) return; d = 1; hush(); in28("tp", '<g class="pop28">' + gAt(CX, 252, SC, th(n, 1)) + "</g>"); if (n === 0) { SFX.zoom40(); in28("tp", '<g id="bz">' + blo47() + "</g>"); run37(T(1500), function (u) { pos40("bz", CX + 150 * Math.sin(u * 9) * (1 - u), 252 - 70 * Math.sin(u * 3.14), SC + 0.3 * Math.sin(u * 6.28), 40 * Math.sin(u * 12) * (1 - u)); }); } else if (n === 1) { SFX.spl34(); SFX.hic(); } else if (n === 2) { SFX.click(); SFX.zap20(); } else SFX.chime(); sparkle(CX, 150, true); panel.querySelector(".task").innerHTML = "<b>" + T5[2] + "</b><small>" + T5[3] + "</small>"; later(function () { say("c" + (n + 1) + "b", function () { open = true; if (n < 3) nx32(cb); else nextBtn(cb, "To the secret door ▶ <small>去秘密之门</small>", true); }); }, T(900)); });
    window.__q = function () { return { can: my === run && !d, P: [CX, 190], open: open, n: n }; };
  }

  /* ---------- the end: behind the secret door ---------- */
  function end47(done) {
    run++; var my = run, S = { busy: false }, open = false, st = 0, L = []; window.__q = null; gtitle.innerHTML = "<b>🚪 The secret door</b><span>秘密之门</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    function card(p, v) { var L = v.length > 12 && p === "She"; in28("se", gAt(L ? 268 : 300, 48, 1, '<g class="pop28">' + snt47(p, v, { fs: L ? 40 : 44, end: "!" }) + "</g>")); }
    world('<g id="bg">' + out47() + '</g><g id="pp">' + gAt(120, 312, 1.1, prs47("Kim", {})) + gAt(214, 312, 0.95, cak47(7, 0, { rope: 1 })) + '</g><g id="tp" class="tapc"><g class="bobp34">' + gAt(410, 278, 1, dor47()) + "</g>" + hitAt(410, 186, 150, 196) + '</g><g id="md"></g><g id="se"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Five minutes to five! Knock on the door!</b>", "差五分五点！敲一敲秘密之门！"); say("g0");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || S.busy) return; S.busy = true; st = 1; hush(); [0, 0.2, 0.4].forEach(function (d) { beepX(150, d, 0.09, "square"); }); in28("tp", '<g class="hop38">' + gAt(410, 278, 1, dor47()) + "</g>"); later(function () { in28("tp", gAt(410, 278, 1, dor47(1))); SFX.eng40(); later(dark, T(700)); }, T(700)); });
    function dark() { st = 2; rm("tp"); in28("pp", ""); in28("bg", drk47()); SFX.nig32 ? SFX.nig32() : 0; card("They", "hide"); task("It is so dark! They hide!", "好黑呀！里面有好多眼睛！"); say("g1", function () { later(light, T(500)); }); }
    function light() { st = 3; SFX.click(); in28("se", ""); in28("bg", lit47()); L = []; in28("md", scene()); in28("fx", gAt(300, 100, 1, '<g class="pop28">' + bub40("Surprise!", 0, 0, 54) + "</g>")); confetti(50); SFX.fanfare(); task("Surprise!", "惊喜！藏起来的是朋友们！"); say("g2", function () { later(function () { in28("fx", ""); show(0); }, T(900)); }); }
    // everybody stands in the room already shown; the newest one steps into the light
    function scene(k) { var h = '<g id="s0">' + fri47("jmp45") + "</g>", Q = [["ma", 46, 312, 0.98, function () { return prs47("Grandma", { jac: 1, arm: "wave" }); }], ["pa", 150, 314, 0.98, function () { return chef47(1); }], ["mo", 540, 304, 0.8, mot47], ["da", 444, 314, 1, dad47]]; return h + gAt(296, 316, 1, tab47()) + frog47() + Q.map(function (q, i) { return L.indexOf(i) >= 0 ? gAt(q[1], q[2], q[3], q[4]()) : ""; }).join(""); }
    var W = [["g3", "She", "comes at five", "She comes at five! It was Grandma!", "原来五点来的是奶奶！", function (a) { return a ? prs47("Grandma", { jac: 1, arm: "wave" }) : rid47(); }], ["g4", "He", "cooks", "He cooks! It was Grandpa!", "原来做饭的是爷爷！", function () { return chef47(1); }], ["g5", "It", "beeps", "It beeps! It was the red motorbike!", "原来哔哔响的是红色摩托车！", function () { return gAt(0, 0, 1, mot47()); }], ["g6", "I", "talk", "I talk! Over!", "原来对讲机里的声音是爸爸！", function () { return dad47(); }]];
    function show(i) {
      st = 4 + i; var w = W[i], tx = i === 2 ? 440 : 300; in28("md", scene() + '<path d="M250 0 H350 L430 330 H170Z" fill="#FFF6C8"/>' + '<g id="nw">' + w[5](0) + "</g>"); if (i === 0) in28("fx", gAt(548, 56, 1.1, '<g class="pop28">' + clk44(5) + "</g>")); else in28("fx", ""); (i === 2 ? SFX.vrm47 : SFX.whoosh)();
      run37(T(1000), function (u) { pos40("nw", mix47(i === 1 || i === 0 ? -110 : 710, 300, es39(u)), 318 - (i === 2 ? 0 : 10 * Math.abs(Math.sin(u * 14))), 1.6); }, function () {
        if (i === 0) { in28("nw", w[5](1)); in28("fx", $("fx").innerHTML + '<g id="hl">' + hlm47() + "</g>"); run37(T(700), function (u) { pos40("hl", 300 + 130 * u, 164 - 60 * Math.sin(u * 3.14) + 130 * u, 1.6, 90 * u); }); }
        if (i === 2) SFX.bip47(); if (i === 3) SFX.krr47(); card(w[1], w[2]); task(w[3], w[4]); SFX.chime(); sparkle(300, 160, true); var end = both47(function () { L.push(i); if (i < 3) show(i + 1); else gift(); }); say(w[0], end); later(end, T(2300)); });
    }
    // the party is for the child
    function gift() {
      st = 8; in28("fx", ""); in28("se", ""); in28("md", scene() + '<g id="cq" class="tapc"><g class="bobp34">' + gAt(296, 316, 1.5, tab47()) + frog47() + "</g>" + hitAt(296, 220, 210, 200) + "</g>"); in28("se", gAt(300, 44, 1, '<g class="pop28">' + R30(-130, -32, 260, 62, 10, "#FFF6E0", "#C7302B", 5) + tt9("For You!", 0, 13, 40, "#07505A", 800) + "</g>")); task("This party is for you! Cut the cake!", "这个派对是为你准备的！点一点，切蛋糕！"); S.cut = 1; say("g7");
      $("cq").addEventListener("click", function () { if (my !== run || locked() || S.cut !== 1) return; S.cut = 2; st = 9; hush(); SFX.shut38(); in28("md", scene().replace(tab47(), "").replace(frog47(), "") + gAt(296, 316, 1.5, tab47(1)) + frog47() + '<g id="kn"><path d="M0 0 L10 -86 L26 -86 L20 0Z" fill="#D9DEE8"' + s19("#1E2A4A", 4) + '/><path d="M12 -86 L16 -122"' + s19("#8A5A2E", 12) + "/></g>"); card("You", "cut the cake"); task("You cut the cake!", "派对开始啦！"); run37(T(600), function (u) { pos40("kn", 296, 120 + 120 * u, 1); }, function () { SFX.kick40(); SFX.cheer(); confetti(60); rm("kn"); });
        say("g8", function () { say("g9", function () { if (my !== run) return; open = true; nextBtn(function () { song37(done); }, "Dance the twist ▶ <small>一起跳扭扭舞</small>", true); }); }); });
    }
    window.__p = function () { return { can: my === run && !open && (!S.busy && st === 0 || S.cut === 1), open: open, X: [st === 8 ? 296 : 410], Y: [st === 8 ? 220 : 180], O: ["go"], w: "go", st: st, n: st }; };
  }
