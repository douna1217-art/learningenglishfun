  /* ===================== The Frozen Circus: complete sentences ===================== */
  function off15(id, sel) { var e = $(id); if (e) e.style.display = sel ? "" : "none"; }
  function win17(it, k) { var G = D.GEN[k]; SFX.ding(); confetti(16); good(G[1], G[2] + " " + it.zh); }
  function listen17(en) { return '<button class="hear15" id="hear">🔊 Listen <small>再听一遍</small></button>' + paper12(en || ""); }
  function hear17(can, f) { $("hear").addEventListener("click", function () { if (can()) f(); }); }
  SFX.achoo = function () { beepX(700, 0, 0.12, "sawtooth"); beepX(300, 0.14, 0.4, "sawtooth"); SFX.whoosh(); };
  SFX.boom19 = function () { beepX(90, 0, 0.35, "sawtooth"); beepX(60, 0.05, 0.5, "square"); };
  // w can also be the soup or the ball
  function pic19(w, v, o) { return w === "soup" ? soup19(o && (o.ice || o.cold) ? 0 : 1) : w === "ball" ? gAt(0, -22, 1, '<g class="rde19"><g class="spn19">' + ball19(20) + "</g></g>") : act19(w, v, o); }
  function acts19(L, v, x, y, s, gap, o) { return L.map(function (w, i) { return gAt(x + (i - (L.length - 1) / 2) * (gap || 100), y, s || 1, pic19(w, v, o)); }).join(""); }
  // a white card with one sentence; the middle at (x, y); id moves, idc holds the text
  function txtw19(t, fs) { return t.length * fs * 0.52; }
  function sen19(id, t, x, y, w, h, fs, col) { while (txtw19(t, fs) > w - 26) fs *= 0.97; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect id="' + id + 'r" x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="13" fill="#fff" stroke="' + (col || "#8C5BC9") + '" stroke-width="4"/><g id="' + id + 'c">' + tt9(t, 0, (fs * 0.35).toFixed(1), fs.toFixed(1), "#1E2A4A", 700) + "</g></g></g>"; }
  function lit19(id, on) { var e = $(id + "r"); if (e) { e.setAttribute("fill", on ? "#FFF1B8" : "#fff"); } }
  // the sentence in its two colours, joined: who or what + what they do
  function done19(it, y, w) { return pair19(it.a, it.b + ".", 300, y || 34, { fs: 30, w: w || 560 }); }
  function neu19(id, t, x, y, fs) { return half19(id, t, x, y, fs || 23, "", "").replace(/<\/g><\/g>$/, '<rect x="-92" y="-30" width="184" height="60" fill="#fff" fill-opacity="0"/></g></g>'); }

  /* ================= game 1: Flying Trapeze ================= */
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, busy = true, over = false, missed = false, O = shuffle([0, 1, 2]), want = O.indexOf(0), X = [102, 300, 498], Y = 232, B = [300, 142], n = R1.length;
    function meter(k) { return '<path d="M26 306 V84" stroke="#7A4A1C" stroke-width="7" stroke-linecap="round"/>' + R1.map(function (_, i) { var y = 190 - i * 100 / Math.max(1, n - 1), c = i < k; return '<path d="M28 ' + (y - 13) + " L56 " + y + " L28 " + (y + 13) + 'Z" fill="' + (c ? "#FFD84D" : "#fff") + '" stroke="' + (c ? "#A8620A" : "#8A97AD") + '" stroke-width="3" stroke-linejoin="round"/>'; }).join(""); }
    function flyer(o) { o = o || {}; return it.w === "soup" ? '<g transform="translate(0 74)">' + soup19(o.hot ? 1 : 0) + "</g>" : '<g transform="translate(0 88) scale(.86)">' + perf19(it.w, { arm: "bar", hid: it.miss === "a" && !o.seen, face: o.face }) + "</g>"; }
    function rope() { return '<g class="swg19" id="swg"><path d="M-30 -190 V0 M30 -190 V0" stroke="#7A4A1C" stroke-width="4"/><path d="M-38 0 H38" stroke="#1E2A4A" stroke-width="8" stroke-linecap="round"/></g>'; }
    world(circus19({ y: 268 }) + '<g id="mt">' + meter(r) + '</g><g transform="translate(300 74)">' + rope() + '</g><g id="wds">' + pair19(it.miss === "a" ? "" : it.a, it.miss === "b" ? "" : it.b + ".", 300, 30, { fs: 27, plain: 1 }) + '</g><g id="act"></g>' +
      X.map(function (x, i) { return '<g id="tr' + i + '" class="tapc">' + gAt(x, 314, 0.92, popcorn10(0, 0, 1.25)) + neu19("cd" + i, it.o[O[i]], x, Y, 23) + "</g>"; }).join("") + '<g id="fly" class="mv drag6" style="transform:translate(' + B[0] + "px," + B[1] + 'px)"><g class="swg19" id="flb"><g transform="translate(0 -68)" id="fli">' + flyer() + '</g></g><rect x="-52" y="-66" width="104" height="96" fill="#fff" fill-opacity="0"/></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Who can catch the flyer? Make a <b>complete sentence</b>!", "哪一半能接住飞人？组成一个完整的句子！把飞人拖过去，也可以直接点。", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { say(it.p); }
    function near(x, y) { if (y < 160) return -1; var b = 0; X.forEach(function (q, i) { if (Math.abs(q - x) < Math.abs(X[b] - x)) b = i; }); return b; }
    function go(i, x, y) {
      busy = true; SFX.whoosh(); cls("flb", "swg19", false); fly17("fly", [x || B[0], y || B[1]], [(300 + X[i]) / 2, 60], [X[i], Y - 34], T(620), 360, function () { return my === run; }, function () {
        $("fly").style.transform = "translate(" + X[i] + "px," + (Y - 34) + "px)"; if (i === want) win(i); else fall(i);
      });
    }
    function win(i) {
      over = true; SFX.pop(); sparkle(X[i], Y - 20, true); $("wds").innerHTML = done19(it, 30); [0, 1, 2].forEach(function (j) { off15("tr" + j); }); off15("fly");
      $("act").innerHTML = '<g id="lift" class="mv" style="transform:translate(300px,330px)"><g transform="translate(0 14)"><path d="M-74 0 H74" stroke="#7A4A1C" stroke-width="16" stroke-linecap="round"/><path d="M-74 0 H74" stroke="#FFD84D" stroke-width="8" stroke-linecap="round"/><path d="M-52 8 V120 M52 8 V120" stroke="#7A4A1C" stroke-width="7"/></g>' + (it.v === "bike" ? gAt(0, 6, 1.02, act19(it.w, it.v)) : gAt(0, 6, 1.08, pic19(it.w, it.v))) + "</g>"; if (it.v === "pie") later(function () { var a = $("lift"); if (a) { a.lastChild.innerHTML = act19(it.w, "pie", { done: 1 }); SFX.pop(); } }, T(1500));
      moveTo("lift", 300, 252, 0, T(700)); $("mt").innerHTML = meter(r + 1); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok1"); if (r === n - 1) works19(my);
      mark(!missed, rc("tz-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.x[1][1])); sayAll(["ok1", it.v1]); nextBtn(function () { playG1(r + 1, done); });
    }
    function fall(i) {
      missed = true; SFX.boing(); kick6("cd" + i + "b", "shake12", T(500)); $("fli").innerHTML = flyer({ face: "o" }); var N = it.x[O[i]];
      later(function () { if (my !== run) return; fly17("fly", [X[i], Y - 34], [X[i] + 30, Y - 70], [X[i], 300], T(420), 0, function () { return my === run; }, function () { SFX.pop(); puff(X[i], 292); }); }, T(320));
      bad(N[1], N[2]); say(N[0], function () { later(function () { if (my !== run) return; $("fli").innerHTML = flyer(); var e = $("fly"); e.style.transition = "none"; e.style.transform = "translate(300px," + B[1] + "px)"; cls("flb", "swg19"); busy = false; ask(); }, T(500)); });
    }
    drag12("fly", function () { return B; }, can, null, function (x, y) { var i = near(x, y); if (i < 0) moveTo("fly", B[0], B[1], 0, T(250)); else go(i, x, y); });
    X.forEach(function (_, i) { $("tr" + i).addEventListener("click", function () { if (can()) go(i); }); });
    hear17(can, ask); window.__a = function () { return { can: can(), want: want, X: X, Y: Y, B: [B[0], B[1] - 10], over: over }; };
    sayAll((first ? ["i1", "mo1"] : []).concat([it.p]), done9(my, function () { busy = false; }));
  }
  function works19(my) { [[130, 110], [470, 104], [230, 130], [390, 140], [300, 100]].forEach(function (p, i) { later(function () { if (my === run) { sparkle(p[0], p[1], true); SFX.pop(); } }, T(700 + i * 420)); }); later(function () { if (my === run) { SFX.cheer(); confetti(30); } }, T(900)); }

  /* ================= game 2: Behind the Curtain ================= */
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, busy = true, over = false, missed = false, X = [66, 534], RY = 196, want = it.miss === "a" ? 0 : 1, two = it.w.length > 1, hidden = it.miss === "a";
    function rope(i) { var W = [["Who", "or what?"], ["What do", "they do?"]][i]; return '<g id="rp' + i + '" class="mv drag6" style="transform:translate(' + X[i] + "px," + RY + 'px)"><path d="M0 -330 V18" stroke="#7A4A1C" stroke-width="11"/><path d="M0 -330 V18" stroke="#FFD84D" stroke-width="5"/><path d="M-13 62 L-8 22 H8 L13 62 Q0 68 -13 62Z" fill="#FFD84D" stroke="#7A4A1C" stroke-width="3.500" stroke-linejoin="round"/><rect x="-60" y="-42" width="120" height="66" rx="13" fill="#fff" stroke="#8C5BC9" stroke-width="5"/>' + tt9(W[0], 0, -14, 25, "#1E2A4A", 800) + tt9(W[1], 0, 14, 25, "#1E2A4A", 800) + '<rect x="-64" y="-46" width="128" height="116" fill="#fff" fill-opacity="0"/></g>'; }
    world(circus19({ y: 250 }) + '<g id="act">' + acts19(it.w, it.v, 300, 314, two ? 0.98 : 1.2, 116, hidden ? { hid: 1 } : { ice: 1 }) + "</g>" + curt19("cu", 300, 82, 312, 246) + '<g id="sp"></g>' + rope(0) + rope(1) + '<g id="wds">' + sen19("cd", it.c, 300, 32, Math.min(580, Math.max(250, txtw19(it.c, 32) + 50)), 54, 32) + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Read the card. <b>What is missing?</b> Pull the rope!", "读一读卡片。缺了“谁或什么”，还是缺了“做什么”？拉那根绳子！也可以直接点。", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { sayAll([it.p, "q2"]); }
    function pull(i) {
      busy = true; SFX.whir(); moveTo("rp" + i, X[i], RY + 40, 0, T(200)); later(function () { if (my === run) moveTo("rp" + i, X[i], RY, 0, T(260)); }, T(260));
      later(function () {
        if (my !== run) return;
        if (i === want) {
          over = true; open19("cu"); SFX.whoosh(); win17(it, "ok2"); mark(!missed, rc("cu-" + it.id, it.tag, it.q, it.opts.slice(), it.ans, it.x[1]));
          say("ok2", function () { if (my !== run) return; $("wds").innerHTML = done19(it, 32); $("act").innerHTML = acts19(it.w, it.v, 300, 314, two ? 0.98 : 1.2, 116); SFX.chime(); sparkle(300, 190, true); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; say(it.v2); if (it.v === "pie") later(function () { if (my === run && $("act")) { $("act").innerHTML = acts19(it.w, it.v, 300, 314, 1.2, 0, { done: 1 }); SFX.pop(); } }, T(2200)); nextBtn(function () { playG2(r + 1, done); }); }); return;
        }
        missed = true; $("sp").innerHTML = splash17(X[i], 280); SFX.splash(); kick6("cu0", "shiv19", T(500)); bad(it.x[1], it.x[2]); later(function () { if (my === run) $("sp").innerHTML = ""; }, T(800));
        say(it.x[0], function () { later(function () { if (my === run) { busy = false; ask(); } }, T(300)); });
      }, T(420));
    }
    [0, 1].forEach(function (i) { drag12("rp" + i, function () { return [X[i], RY]; }, can, function () { pull(i); }, function (_, y) { if (y > RY + 16) pull(i); else moveTo("rp" + i, X[i], RY, 0, T(200)); }, function (_, y) { $("rp" + i).style.transform = "translate(" + X[i] + "px," + Math.max(RY, Math.min(RY + 46, y)) + "px)"; }); });
    hear17(can, ask); window.__b = function () { return { can: can(), want: want, X: X, Y: RY, over: over }; };
    sayAll((first ? ["i2", "mo2"] : []).concat([it.p, "q2"]), done9(my, function () { busy = false; }));
  }

  /* ================= game 3: Human Cannonball ================= */
  function land19(k) { return k === "pool" ? pool19(150) : k === "cake" ? gAt(0, 0, 1.05, cake19()) : k === "balo" ? balo19() : gAt(0, 6, 1.7, popcorn10(0, 0, 1)); }
  function cannon19() { return '<g id="cnb"><path d="M-46 -18 L58 -62 Q74 -64 82 -46 Q86 -30 74 -22 L-26 26 Q-52 28 -58 6 Q-60 -10 -46 -18Z" fill="#4C5AA0" stroke="#1E2A4A" stroke-width="4" stroke-linejoin="round"/><path d="M58 -62 Q74 -64 82 -46 Q86 -30 74 -22" stroke="#FFD84D" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M22 -46 L40 -4 M4 -39 L22 4" stroke="#FFD84D" stroke-width="5"/></g><circle cx="-6" cy="30" r="25" fill="#C8641B" stroke="#1E2A4A" stroke-width="4"/><path d="M-31 30 H19 M-6 5 V55" stroke="#1E2A4A" stroke-width="4"/><circle cx="-6" cy="30" r="7" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3"/>'; }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, busy = true, over = false, missed = false, O = shuffle([0, 1, 2]), want = O.indexOf(0), X = 388, Y = [72, 126, 180], W = 392, CX = 92, CY = 262, LX = 470, two = it.w.length > 1;
    world(circus19({ y: 236 }) + '<g id="ld">' + gAt(LX, 318, 0.8, land19(it.land)) + '</g><g id="fly" class="mv"></g><g transform="translate(' + CX + " " + CY + ')">' + cannon19() + '</g><rect x="20" y="180" width="170" height="146" fill="#fff" fill-opacity="0"/><g id="wds"></g>' + Y.map(function (y, i) { return sen19("cd" + i, it.o[O[i]], X, y, W, 48, 26).replace('class="mv"', 'class="mv drag6"'); }).join("") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Which one is a <b>complete sentence</b>? Put it into the cannon!", "哪一句是完整的句子？把它拖进大炮，也可以直接点！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    // the voice reads the three cards; the child may answer at any time
    function ask() { var a = ++tk, i = 0; (function nx() { [0, 1, 2].forEach(function (j) { lit19("cd" + j, 0); }); if (a !== tk || my !== run || over) return; if (i > 2) return say("q3"); var j = i++; lit19("cd" + j, 1); say(it.k[O[j]], nx); })(); }
    var tk = 0;
    function put(i) {
      busy = true; tk++; [0, 1, 2].forEach(function (j) { lit19("cd" + j, 0); }); try { player.pause(); } catch (e) {} SFX.whoosh(); moveTo("cd" + i, CX + 30, CY - 40, 0.24, T(320));
      later(function () {
        if (my !== run) return; off15("cd" + i); kick6("cnb", "shiv19", T(620)); SFX.drum();
        later(function () {
          if (my !== run) return;
          if (i === want) {
            over = true; [0, 1, 2].forEach(function (j) { off15("cd" + j); }); $("wds").innerHTML = done19(it, 34); SFX.boom19(); puff(CX + 84, CY - 58); $("fly").innerHTML = it.w.map(function (w, j) { return gAt((j - (it.w.length - 1) / 2) * 60, 20, 0.7, pic19(w, w.indexOf("bird") === 0 ? "" : "clap")); }).join(""); mark(!missed, rc("cb-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.x[1][1]));
            fly17("fly", [CX + 70, CY - 50], [300, 20], [LX, 268], T(900), 720, function () { return my === run; }, function () {
              if (it.land === "pool") { SFX.splash(); fx(splash17(LX, 280)); } else SFX.boing(); sparkle(LX, 220, true); $("fly").innerHTML = ""; win17(it, "ok3"); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>";
              $("ld").innerHTML = it.land === "pool" ? gAt(LX - 40, 312, 1.35, act19(it.w[0], "swim")) : it.land === "cake" ? gAt(LX - 70, 322, 1.3, cake19()) + acts19(it.w, it.v, LX - 70, 240, 0.98, 76) : it.land === "balo" ? gAt(LX - 40, 330, 1.2, balo19()) + acts19(it.w, it.v, LX - 160, 290, 1.35, 84) : gAt(LX, 322, 1.2, land19("popc")) + acts19(it.w, it.v, LX - 130, 316, 1.5, 100);
              sayAll(["ok3", "v3_" + it.id + "0"]); nextBtn(function () { playG3(r + 1, done); });
            }); return;
          }
          missed = true; SFX.pop(); puff(CX + 84, CY - 58); var N = it.x[O[i]]; bad(N[1], N[2]); off15("cd" + i, true); var e = $("cd" + i); e.style.transition = "none"; e.style.transform = "translate(" + (CX + 60) + "px," + (CY - 50) + "px) scale(.24)"; moveTo("cd" + i, X, Y[i], 1, T(500));
          lit19("cd" + i, 1); say(N[0], function () { later(function () { if (my === run) { busy = false; ask(); } }, T(300)); });
        }, T(640));
      }, T(340));
    }
    Y.forEach(function (y, i) { drag12("cd" + i, function () { return [X, y]; }, can, function () { put(i); }, function (x, yy) { if (x < 300) put(i); else moveTo("cd" + i, X, y, 0, T(220)); }); });
    hear17(can, ask); window.__c = function () { return { can: can(), want: want, X: X, Y: Y, C: [CX + 60, CY - 30], over: over }; };
    sayAll((first ? ["i3", "mo3"] : ["q3"]), done9(my, function () { busy = false; ask(); }));
  }

  /* ================= game 4: Achoo! Fix the Poster ================= */
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, busy = true, over = false, missed = false, step = 0, tk = 0, X = 382, Y = [66, 118, 170], W = 388, O = shuffle([0, 1, 2]), want = O.indexOf(0), OX = [102, 300, 498], OY = 296, last = r === R4.length - 1, a = it.miss === "a";
    world(circus19({ y: 268 }) + '<g id="act"></g><g id="wds"><path d="M' + (X - W / 2 - 12) + " 32 H" + (X + W / 2 + 12) + " V204 H" + (X - W / 2 - 12) + 'Z" fill="#FFD84D" stroke="#7A4A1C" stroke-width="5" stroke-linejoin="round"/></g>' + Y.map(function (y, i) { return '<g class="tapc" id="tp' + i + '">' + sen19("ln" + i, it.L[i], X, y, W, 46, 26, "#7A4A1C") + "</g>"; }).join("") + '<g id="op"></g><g id="el" transform="translate(80 262)">' + perf19("eleph", {}) + '</g><g id="sz"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Tap the sentence that is <b>not complete</b>!", "哪一句不完整？点一下它！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function el(o) { $("el").innerHTML = perf19("eleph", o || {}); }
    function achoo(cb) { el({ trunk: "up", face: "o" }); later(function () { if (my !== run) return; el({ trunk: "out", face: "sleep" }); SFX.achoo(); $("sz").innerHTML = sneez19(144, 186, 1, 1.15); [0, 1, 2].forEach(function (j) { kick6("ln" + j + "b", "shiv19", T(700)); }); later(function () { if (my !== run) return; $("sz").innerHTML = ""; el(); if (cb) cb(); }, T(1100)); }, T(700)); }
    function ask() {
      var q = ++tk, i = 0; if (step === 1) return say("q5"); if (step === 2) return;
      (function nx() { [0, 1, 2].forEach(function (j) { lit19("ln" + j, 0); }); if (q !== tk || my !== run || step) return; if (i > 2) return say("q4"); var j = i++; lit19("ln" + j, 1); say(it.k[j], nx); })();
    }
    function hush() { tk++; [0, 1, 2].forEach(function (j) { lit19("ln" + j, 0); }); try { player.pause(); } catch (e) {} }
    function tapL(i) {
      busy = true; hush(); lit19("ln" + i, 1);
      if (i !== it.bad) { missed = true; SFX.boing(); kick6("ln" + i + "b", "shake12", T(500)); var N = it.ok[i]; bad(N[1], N[2]); say(N[0], function () { later(function () { if (my === run) { busy = false; ask(); } }, T(300)); }); return; }
      SFX.ding(); step = 1; var G = D.GEN.ok5; good(G[1], G[2]); $("ln" + i + "c").innerHTML = pair19(a ? "" : it.a, a ? it.b + "." : "", 0, 0, { fs: 25, w: W - 14, plain: 1, id: "lp" });
      $("op").innerHTML = OX.map(function (x, j) { return neu19("op" + j, it.o[O[j]], x, OY, 24).replace('class="mv"', 'class="mv drag6"'); }).join("");
      OX.forEach(function (x, j) { drag12("op" + j, function () { return [x, OY]; }, can, function () { fix(j); }, function (_, y) { if (y < 250) fix(j); else moveTo("op" + j, x, OY, 0, T(200)); }); });
      say("ok5", function () { if (my !== run) return; document.querySelector(".task").innerHTML = "Now <b>fix it</b>! Which part is missing?<small>缺的是哪一部分？把它拖上去，也可以直接点。</small>"; busy = false; say("q5"); });
    }
    function fix(j) {
      busy = true; hush(); SFX.whoosh(); moveTo("op" + j, X + (a ? -110 : 110), Y[it.bad], 0, T(320));
      later(function () {
        if (my !== run) return;
        if (j === want) {
          over = true; step = 2; $("op").innerHTML = ""; $("ln" + it.bad + "c").innerHTML = pair19(it.a, it.b + ".", 0, 0, { fs: 25, w: W - 14, id: "lp" }); SFX.chime(); sparkle(X, Y[it.bad], true); $("act").innerHTML = acts19(it.w, it.v, X, 322, 0.86, 104); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok4");
          if (it.v === "pie") later(function () { if (my === run) $("act").innerHTML = acts19(it.w, it.v, X, 322, 0.86, 104, { done: 1 }); }, T(2400));
          mark(!missed, rc("ac-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "“" + it.s + "” is complete now.")); sayAll(["ok4", it.v4]); nextBtn(function () { if (last) show19(done); else playG4(r + 1, done); }); return;
        }
        missed = true; var N = it.x[O[j]]; achoo(function () { moveTo("op" + j, 690, 60, 0, T(350)); bad(N[1], N[2]); say(N[0], function () { later(function () { if (my !== run) return; moveTo("op" + j, OX[j], OY, 0, T(300)); busy = false; ask(); }, T(300)); }); });
      }, T(340));
    }
    [0, 1, 2].forEach(function (i) { $("tp" + i).addEventListener("click", function () { if (can() && !step) tapL(i); }); });
    hear17(can, ask); window.__d = function () { return { can: can(), step: step, bad: it.bad, want: want, X: X, Y: Y, OX: OX, OY: OY, over: over }; };
    sayAll((first ? ["i4"] : []), done9(my, function () { achoo(function () { if (first) sayAll(["mo4", "q4"], done9(my, function () { busy = false; ask(); })); else say("q4", done9(my, function () { busy = false; ask(); })); }); }));
  }

  /* ---------- the child's own circus act: one choice after each game (5 x 5 x 4), then the show and the freeze dance ---------- */
  var PICK17 = [["w", "Who is the <b>star</b>?", "谁是明星？"], ["v", "What does your star <b>do</b>?", "你的明星表演什么？"], ["c", "And <b>where</b>?", "在哪里表演？"]];
  function mine17() { return { w: my17.w || "lion", v: my17.v || "dance", c: my17.c || "box" }; }
  function lab19(k, v) { return D.OWN[k].filter(function (q) { return q[0] === v; })[0][1]; }
  function line17(m) { return lab19("w", m.w) + " " + lab19("v", m.v) + " " + lab19("c", m.c); }
  function cloud19() { return '<path d="M-70 -4 Q-92 -8 -80 -28 Q-72 -44 -50 -38 Q-38 -60 -12 -50 Q8 -66 30 -48 Q56 -52 62 -34 Q88 -32 80 -12 Q74 0 58 -2Z" fill="#fff" stroke="#5E7FA8" stroke-width="4" stroke-linejoin="round"/>'; }
  // the star on, in, over the place; the foot of all at (0, 0)
  function star19(m) { var a = act19(m.w, m.v); return m.c === "box" ? gAt(0, 0, 1.35, box19(110, 34)) + gAt(0, -44, 1, a) : m.c === "cake" ? gAt(0, 0, 1.25, cake19().replace(/<path class="fire18"[^>]*>/g, "").replace(/<path d="M-?\d+ -64 v-14"[^>]*>/g, "")) + gAt(0, -74, 0.92, a) : m.c === "cloud" ? gAt(0, -26, 1.1, cloud19()) + gAt(0, -66, 0.92, a) : gAt(0, -26, 1, a) + gAt(0, -2, 1.5, '<path d="M-65 -26 V-6 Q0 14 65 -6 V-26 Q40 -14 0 -14 Q-40 -14 -65 -26Z" fill="#F2558A" stroke="#A81F52" stroke-width="3" stroke-linejoin="round"/><path d="M-63 -26 Q-40 -12 0 -12 Q40 -12 63 -26 Q40 -20 0 -20 Q-40 -20 -63 -26Z" fill="#6DC1F5" stroke="#1D6FB0" stroke-width="3"/>'); }
  function photo17(id, m) { return '<g id="' + id + '"><rect x="-256" y="-148" width="512" height="296" rx="16" fill="#FFD84D" stroke="#A8620A" stroke-width="6"/><svg x="-240" y="-132" width="480" height="264" viewBox="0 0 600 330">' + circus19({ y: 250 }) + gAt(300, 312, 1.25, star19(m)) + "</svg>" + [[-248, -140], [248, -140], [-248, 140], [248, 140]].map(function (p) { return gAt(p[0], p[1], 1, star5(14, "#fff", "#A8620A")); }).join("") + "</g>"; }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], O = D.OWN[K[0]], chosen = false; bag.push(i); gtitle.innerHTML = "<b>🎪 My circus act</b><span>我的马戏表演</span>";
    function art(v) { return i === 0 ? gAt(0, 26, 0.6, perf19(v, { arm: "wave" })) : i === 1 ? gAt(0, 22, 0.52, act19(mine17().w, v)) : v === "cloud" ? gAt(0, 14, 0.5, cloud19()) : v === "box" ? gAt(0, 20, 0.8, box19(100, 40)) : v === "pool" ? gAt(0, 18, 0.65, pool19(130)) : gAt(0, 20, 0.56, cake19()); }
    function draw() {
      var m = mine17(); world('<rect width="600" height="330" fill="#EFE6FF"/><g transform="translate(180 165) scale(.66)">' + photo17("mp", m) + "</g>" + O.map(function (q, j) { var on = my17[K[0]] === q[0] && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (O.length === 5 && j === 4 ? 478 : 420 + (j % 2) * 116) + " " + ((O.length === 5 ? 58 : 100) + Math.floor(j / 2) * (O.length === 5 ? 107 : 130)) + ')"><rect x="-54" y="-49" width="108" height="98" rx="13" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(q[0]) + tt9(q[1].replace("The ", "").trim(), 0, 43, q[1].length > 12 ? 15 : 17, "#1E2A4A", 800) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = O[+e.getAttribute("data-i")][0]; chosen = true; draw(); SFX.chime(); sparkle(180, 220, true); if (i === 2) { var z = mine17(); say("v5_" + z.w + "_" + z.v + "_" + z.c); } if (!$("nextq")) nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[1] + "<small>" + K[2] + '</small></div><div class="note" id="note">🎪 ' + bag.length + " / 3</div></div>"; say("bag" + i);
  }
  function show19(done) {
    run++; var my = run, k, m = mine17(); for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>🎉 Show time!</b><span>表演开始</span>";
    world(circus19({ y: 250 }) + '<g id="wds"></g><g id="stt">' + gAt(300, 314, 1.25, star19(m)) + "</g>" + curt19("cu", 300, 62, 430, 268) + '<g id="sgn">' + "</g>" + '<g id="fx"></g>'); BX9 = [120, 210, 300, 390, 480];
    panel.innerHTML = '<div class="q"><div class="task"><b>My circus act!</b><small>我的马戏表演！</small></div><div class="note" id="note">🥁 Here comes the star! 明星来啦！</div></div>'; SFX.drum(); SFX.fanfare();
    later(function () { if (my !== run) return; open19("cu"); SFX.cheer(); confetti(40); $("sgn").innerHTML = pair19(lab19("w", m.w), lab19("v", m.v) + " " + lab19("c", m.c) + "!", 300, 30, { fs: 27 }); sayAll(["v5_" + m.w + "_" + m.v + "_" + m.c, "fin", "sing"], done9(my, function () { dance19(done); })); }, T(1300));
  }
  /* the freeze dance: song_freeze.mp3, 2 beats a second, 4 beats before the first word. After "The lion …" the music stops and everybody freezes; the child taps the drum and the song goes on */
  var LY19 = [["The lion", "jumps!", 0, "lion"], ["The clowns", "dance!", 8, "clown"], ["The dogs", "sing!", 16, "dog"]], STOP19 = [3.3, 11.3, 19.3];
  function dance19(done) {
    run++; var wt = 0, my = run, W = [["clown", 92], ["dog", 196], ["lion", 300], ["dog2", 404], ["clown", 508]], nx = 0, froze = false, open = false, raf = 0, tok = "", face = [], beat0 = -9, n = 0;
    gtitle.innerHTML = "<b>🥁 Freeze dance!</b><span>冻结舞</span>";
    world(circus19({ y: 214 }) + '<g id="dn">' + W.map(function (_, i) { return '<g id="dz' + i + '"><g id="dz' + i + 'i"></g></g>'; }).join("") + '</g><g class="tapc" id="swt"><rect x="0" y="0" width="600" height="330" fill="#fff" fill-opacity="0"/></g><g class="tapc" id="dr" transform="translate(300 330)"><g id="drb"><g transform="scale(1.3)">' + drum19() + '</g></g><rect x="-60" y="-66" width="120" height="70" fill="#fff" fill-opacity="0"/></g><g id="wds"></g><g id="sgn"></g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Dance! When the music stops, freeze!</b><small>一起跳！音乐一停，就不许动！</small></div><div class="note" id="note">🥁 Tap the drum to go on! 敲一下鼓，继续！</div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
    function mine(i, b) { var w = W[i][0].replace("2", ""), q = null; LY19.forEach(function (l) { if (b >= l[2] - 0.2) q = l; }); return b >= 24 || (q && q[3] === w); }
    function sign(h) { return '<rect x="-272" y="-26" width="544" height="54" rx="13" fill="#fff" stroke="#8E2415" stroke-width="5"/>' + h; }
    function put(i, o, ice) { var k = JSON.stringify(o) + (ice || ""); if (face[i] === k) return; face[i] = k; $("dz" + i + "i").innerHTML = ice ? ice19(W[i][0], { arm: o.arm }) : perf19(W[i][0], o); }
    function words(b) {
      var P, j = -1, q = LY19[0]; LY19.forEach(function (l) { if (b >= l[2] - 0.5) q = l; });
      if (b >= 23.6) { P = [["Two parts", 24], ["make a", 26], ["complete sentence!", 28]]; if (b >= 31.8) P = [["Hooray!", 32]]; P.forEach(function (p, i) { if (b >= p[1] - 0.1) j = i; }); var k = "e" + P.length + j; if (k === tok) return; tok = k; $("sgn").innerHTML = '<g transform="translate(300 34)">' + sign('<text y="11" text-anchor="middle" font-size="29" font-weight="800" ' + F + ">" + P.map(function (p, i) { return '<tspan fill="' + (i === j ? "#D6321E" : "#1E2A4A") + '">' + p[0] + "</tspan>"; }).join(" ") + "</text>") + "</g>"; if (b >= 31.8) { SFX.cheer(); confetti(40); } return; }
      var on = b >= q[2] + 3.7, td = b >= q[2] + 5.7 && b < q[2] + 7.8, z = q[2] + (td ? "c" : on ? "b" : "a"); if (z === tok) return; tok = z; $("sgn").innerHTML = pair19(q[0], on ? q[1] : "", 300, 34, { fs: 32 }) + (td ? sen19("td", "Ta-da!", 300, 92, 130, 44, 30, "#8E2415") : ""); if (on && !td) { SFX.pop(); sparkle(300, 60, true); }
    }
    function pose(b, still) {
      var hop = Math.abs(Math.sin(Math.PI * b)), beat = Math.floor(b), up = b - beat < 0.5;
      W.forEach(function (w, i) {
        var me = mine(i, b), x = w[1], y = 262, rot = 0, h = 0, act = b >= 24 ? "all" : me && b % 8 >= 3.8 ? { lion: "jump", clown: "dance", dog: "sing" }[w[0].replace("2", "")] : "sway";
        if (still) { put(i, { arm: "up" }, 1); $("dz" + i).setAttribute("transform", "translate(" + x + " " + y + ") scale(.98)"); return; }
        if (act === "jump") h = hop * 52; else if (act === "dance") { rot = Math.sin(Math.PI * b) * 17; h = hop * 10; } else if (act === "all") { h = hop * 22; rot = Math.sin(Math.PI * b) * 9; } else rot = Math.sin(Math.PI * b) * (me ? 7 : 4);
        put(i, { arm: act === "sing" ? "out" : act === "sway" ? "" : "up", face: act === "sing" ? (up ? "o" : "") : act === "all" && up ? "o" : "" }); $("dz" + i).setAttribute("transform", "translate(" + x + " " + (y - h).toFixed(1) + ") rotate(" + rot.toFixed(1) + ") scale(" + (me ? 1.06 : 0.94) + ")");
      });
      if (beat !== beat0) { beat0 = beat; if (b > 0 && b < 34) { n++; } }
    }
    function frame() {
      if (my !== run) return; var t = FAST ? 0 : player.currentTime || 0, b = open ? (Date.now() % 100000) / 500 % 4 + 40 : t * 2 - 4;
      if (froze && !player.paused) player.pause();
      if (!open && !froze && nx < 3 && b >= STOP19[nx]) { froze = true; player.pause(); SFX.buzz(); words(b); pose(b, 1); cls("drb", "sel12"); note("🧊 <b>Freeze!</b> Tap the drum! 不许动！敲一下鼓！"); wt = Date.now(); }
      if (froze && !locked() && Date.now() - wt > 4000) $("dr").dispatchEvent(new MouseEvent("click"));
      if (!froze) { pose(b); if (!open) words(b); } window.__sb = b; window.__fz = froze; raf = window.requestAnimationFrame(frame);
    }
    function sing() { open = false; froze = false; nx = 0; tok = ""; face = []; say("song_freeze", function () { if (my !== run) return; open = true; SFX.cheer(); note("👏 Tap the dancers to dance again! 点一点他们，再跳一遍！"); }); }
    $("dr").addEventListener("click", function () { if (my !== run || locked()) return; kick6("drb", "clk14", T(260)); SFX.drum(); if (froze) { froze = false; nx++; cls("drb", "sel12", false); note("🎵 Go! 继续跳！"); player.play(); } });
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (froze) $("dr").dispatchEvent(new MouseEvent("click")); else if (open) sing(); });
    window.__e = function () { return { can: my === run, froze: froze, open: open, P: [300, 300] }; }; sing(); frame();
  }
  window.__party = function (w, v, c) { my17 = { w: w, v: v, c: c }; show19(function () { __lefTest.startGame(3, 4); }); };
