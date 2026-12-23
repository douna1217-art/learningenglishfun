  /* ===================== The Boomerang Fun House: reflexive pronouns ===================== */
  function off15(id, sel) { var e = $(id); if (e) e.style.display = sel ? "" : "none"; }
  function card15(id, x, y, w, h, inside) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="#8C5BC9" stroke-width="5"/>' + inside + "</g></g>"; }
  function win17(it, k) { var G = D.GEN[k]; SFX.ding(); confetti(16); good(G[1], G[2] + it.zh); }
  SFX.burp = function () { beepX(150, 0, 0.12, "sawtooth"); beepX(104, 0.1, 0.3, "sawtooth"); };
  // a sentence on a card; ___ is the gap; w fills it. Middle of the card at (0, 0)
  function sent17(s, w, wd, fs) {
    var P = [], z; s.split("___").forEach(function (q, i) { if (i) P.push(w ? { t: w + (/^[.”]/.test(q) ? q : ""), k: "w", r: 1 } : { k: "g" }); (i && w && /^[.”]/.test(q) ? "" : q).trim().split(" ").forEach(function (t) { if (t && !/^[.”]+$/.test(t)) P.push({ t: t, k: "w" }); }); }); P.forEach(function (p) { if (p.k === "g") p.j = 0; });
    z = line14(P, 300, wd, fs || 32, 0.4); return P.map(function (q) { return q.k === "w" ? tt9(q.t, q.x - 300, z * 0.35, z.toFixed(1), q.r ? "#1F9E5A" : "#1E2A4A", 700) : '<rect x="' + (q.x - 300 - z * 0.55) + '" y="' + -z * 0.58 + '" width="' + z * 1.1 + '" height="' + z * 1.16 + '" rx="8" fill="#FFF1CF" stroke="#E5533D" stroke-width="4"/>'; }).join("");
  }
  function listen17(en) { return '<button class="hear15" id="hear">🔊 Listen <small>再听一遍</small></button>' + paper12(en || ""); }
  function hear17(can, k) { $("hear").addEventListener("click", function () { if (can()) say(k); }); }
  function scale17(w) { return { cat: 1.02, dog: 1 }[w] || 1; }
  function high17(w) { return { cat: 90, dog: 84, Dad: 122, Mom: 122 }[w] || 104; }

  /* ================= game 1: Splash! ================= */
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, busy = true, over = false, missed = false, O = shuffle(it.cast.slice()).concat(["mo"]), X = [92, 236, 380, 520], Y = 296, B0 = 300, BY = 112, at = B0;
    world(house17({ g: 240 }) + '<g id="wds">' + card15("cd", 300, 34, 470, 56, sent17(it.s, "", 440, 34)) + '</g><path d="M0 76 H600" stroke="#5B6B86" stroke-width="7"/>' + '<ellipse id="aim" cx="0" cy="304" rx="54" ry="13" fill="#FFE45C" stroke="#D99A00" stroke-width="4" style="display:none"/>' +
      O.map(function (w, i) { return '<g class="tapc" id="tp' + i + '"><rect x="' + (X[i] - 66) + '" y="150" width="132" height="176" fill="#fff" fill-opacity="0"/>' + (w === "mo" ? '<g id="pw' + i + 'b">' + gAt(X[i], Y, 0.9, fig14("mo5", "mo", 0.9)) + "</g>" : put17("pw" + i, w, X[i], Y, scale17(w))) + (w === "mo" ? '<g transform="translate(' + X[i] + ' 317)"><rect x="-27" y="-13" width="54" height="26" rx="10" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + tt9("Mo", 0, 7, 20, "#1E2A4A", 800) + "</g>" : name17(w, X[i], 317)) + "</g>"; }).join("") +
      '<g id="run"></g><g id="bk" class="mv drag6" style="transform:translate(' + B0 + "px," + BY + 'px)"><path d="M0 -36 V-16" stroke="#5B6B86" stroke-width="5"/><circle cy="-36" r="8" fill="#FFC93C" stroke="#A8620A" stroke-width="3"/><g id="bkt" class="tlt17">' + prop17("bucket") + '</g><rect x="-46" y="-48" width="92" height="92" fill="#fff" fill-opacity="0"/></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Who gets <b>wet</b>? Pull the bucket!", "谁会被泼湿？把水桶拉到那一位头上，松手！也可以点一点那一位。", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function put(x) { at = Math.max(50, Math.min(550, x)); var e = $("bk"); e.style.transition = "none"; e.style.transform = "translate(" + at.toFixed(1) + "px," + BY + "px)"; }
    function near(x) { var b = 0; X.forEach(function (q, i) { if (Math.abs(q - x) < Math.abs(X[b] - x)) b = i; }); return b; }
    function aim(i) { var a = $("aim"); if (i < 0) a.style.display = "none"; else { a.setAttribute("cx", X[i]); a.style.display = ""; } }
    function dry(i) { if (O[i] !== "mo") setWho17("pw" + i, O[i], {}); $("run").innerHTML = ""; }
    function pour(i) {
      busy = true; aim(-1); SFX.whir(); moveTo("bk", X[i], BY, 0, T(320)); var w = O[i], h = w === "mo" ? 70 : high17(w);
      later(function () { if (my !== run) return; cls("bkt", "on"); }, T(340));
      later(function () {
        if (my !== run) return; SFX.splash(); $("run").innerHTML = splash17(X[i], Y - h + 6); if (w !== "mo") setWho17("pw" + i, w, { wet: 1, face: "o" }); kick6("pw" + i + "b", "shiv17", T(1100));
        later(function () { if (my === run) $("run").innerHTML = w === "mo" ? gAt(X[i], Y, 1, wet17(76)) : ""; }, T(750));
        if (w === it.tgt) {
          over = true; sparkle(X[i], 200, true); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok1"); later(function () { if (my === run) { setWho17("pw" + i, w, { wet: 1, face: "silly" }); kick6("pw" + i + "b", "hop7", T(1200)); } }, T(1200));
          mark(!missed, rc("sp-" + it.id, it.tag, it.q, it.opts.slice(), it.ans, it.t + " " + it.x[1])); sayAll([it.v, "ok1"]); nextBtn(function () { playG1(r + 1, done); }); return;
        }
        missed = true; bad(it.x[1], it.x[2]); say(it.x[0], function () { if (my !== run) return; dry(i); cls("bkt", "on", false); moveTo("bk", B0, BY, 0, T(350)); at = B0; later(function () { busy = false; }, T(380)); });
      }, T(640));
    }
    drag12("bk", function () { return [at, BY]; }, can, null, function (x) { aim(-1); pour(near(x)); }, function (x) { put(x); aim(near(at)); });
    O.forEach(function (_, i) { $("tp" + i).addEventListener("click", function () { if (can()) pour(i); }); });
    hear17(can, it.v); window.__a = function () { return { can: can(), want: O.indexOf(it.tgt), X: X, Y: 250, B: [at, BY], over: over }; };
    sayAll((first ? ["i1", "mo1"] : []).concat([it.v]), done9(my, function () { busy = false; }));
  }

  /* ================= game 2: Mirror Maze ================= */
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, busy = true, over = false, missed = false, MX = 192, YS = [104, 192, 284], E = [[78, 104], [306, 104], [78, 284], [306, 284]], O = shuffle(it.opts.concat(["mo"])), want = O.indexOf(it.w), S = [0, 0, 0], BT = [300, 192], tries = 0;
    // mirror 0 sends the light up (0) or down (1); mirrors 1 (top) and 2 (bottom) send it left (0) or right (1)
    function end() { return S[0] ? 2 + S[2] : S[1]; }
    do { S = [rnd2(), rnd2(), rnd2()]; } while (end() === want && ++tries < 60);
    function rnd2() { return Math.random() < 0.5 ? 0 : 1; }
    function ang(i) { return i === 0 ? (S[0] ? 45 : -45) : i === 1 ? (S[1] ? -45 : 45) : (S[2] ? 45 : -45); }
    function beam(on) { var e = E[end()], y = S[0] ? YS[2] : YS[0], x = e[0] < MX ? e[0] + 62 : e[0] - 62; return '<path d="M74 192 H' + MX + " V" + y + " H" + x + '" stroke="' + (on ? "#FFB000" : "#FFD84D") + '" stroke-width="' + (on ? 14 : 8) + '" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M74 192 H' + MX + " V" + y + " H" + x + '" stroke="#FFF8D0" stroke-width="' + (on ? 5 : 3) + '" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'; }
    function word(i) { return O[i] === "mo" ? gAt(E[i][0], E[i][1] + 34, 1, fig14("mo6", "mo", 0.72)) + '<g id="sung" style="display:none" transform="translate(' + E[i][0] + " " + (E[i][1] + 2) + ')"><path d="M-18 -4 H18" stroke="#1E2A4A" stroke-width="4"/><rect x="-16" y="-6" width="14" height="11" rx="4" fill="#1E2A4A"/><rect x="2" y="-6" width="14" height="11" rx="4" fill="#1E2A4A"/></g>' : plate17(O[i], E[i][0], E[i][1], 25); }
    var glass = "";
    world('<rect width="600" height="330" fill="#4B3A86"/><path d="M0 0 H600 V10 Q575 28 550 10 Q525 28 500 10 Q475 28 450 10 Q425 28 400 10 Q375 28 350 10 Q325 28 300 10 Q275 28 250 10 Q225 28 200 10 Q175 28 150 10 Q125 28 100 10 Q75 28 50 10 Q25 28 0 10Z" fill="#7A4FD8" stroke="#2B1F55" stroke-width="3"/><rect x="386" y="70" width="214" height="260" fill="#FFE1EC"/><rect x="386" y="292" width="214" height="38" fill="#F2C48B"/><path d="M386 70 V330 M386 292 H600" stroke="#2B1F55" stroke-width="4"/>' +
      '<g id="wds">' + card15("cd", 300, 40, 560, 54, '<g id="cdt">' + sent17(it.s, "", 530, 31) + "</g>") + '</g><g id="bm">' + beam() + '</g><g id="lamp"><rect x="6" y="166" width="46" height="52" rx="12" fill="#E5533D" stroke="#2B1F55" stroke-width="4"/><path d="M50 172 L76 160 V224 L50 212Z" fill="#FFD84D" stroke="#2B1F55" stroke-width="4" stroke-linejoin="round"/></g>' +
      E.map(function (_, i) { return '<g id="wd' + i + '">' + word(i) + "</g>"; }).join("") +
      YS.map(function (_, i) { var y = [192, 104, 284][i]; return '<g class="tapc" id="mi' + i + '"><circle cx="' + MX + '" cy="' + y + '" r="44" fill="#fff" fill-opacity="0"/><circle cx="' + MX + '" cy="' + y + '" r="24" fill="#6A56B0" stroke="#2B1F55" stroke-width="4"/><g transform="translate(' + MX + " " + y + ')"><g id="mr' + i + '" class="trn17" style="transform:rotate(' + ang(i) + 'deg)"><rect x="-33" y="-7" width="66" height="14" rx="6" fill="#BFE7FF" stroke="#1D4F8F" stroke-width="4"/><path d="M-24 -2 H18" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g></g></g>'; }).join("") +
      '<g class="tapc" id="sh" transform="translate(' + BT[0] + " " + BT[1] + ')"><g id="shb"><rect x="-58" y="-26" width="116" height="52" rx="26" fill="#FFC928" stroke="#2B1F55" stroke-width="5"/>' + tt9("Shine!", 0, 10, 29, "#1E2A4A", 800) + "</g></g>" +
      put17("pk", it.who, 438, 306, 0.9) + '<g transform="translate(538 316)" id="mg">' + mirror17("mm", { w: 82, h: 128, lit: 0 }) + "</g>" + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Turn the mirrors. Light the <b>right word</b>!", "点小镜子转方向，把光送到对的词，再按 Shine！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function show(w, ok) { // what the big mirror shows
      var who = ok ? it.who : w === "himself" ? (it.who === "Ben" ? "Dad" : "Ben") : w === "herself" ? (it.who === "Kim" ? "Mom" : "Kim") : w === "itself" ? (it.who === "cat" ? "dog" : "cat") : "";
      $("mg").innerHTML = mirror17("mm", { w: 82, h: 128, lit: 1, col: SELF17[w], "in": who ? refl17(who, 82, 128, 0.92, ok ? { arm: "wave" } : { face: "o" }) : tt9(w === "myself" ? "I" : "you", 41, 84, 38, "#1E2A4A", 800) });
    }
    function turn(i) { if (!can()) return; S[i] = 1 - S[i]; SFX.click(); $("mr" + i).style.transform = "rotate(" + ang(i) + "deg)"; $("bm").innerHTML = beam(); }
    function shine() {
      busy = true; var e = end(), w = O[e]; SFX.whir(); $("bm").innerHTML = beam(1); kick6("shb", "clk14", T(450));
      later(function () {
        if (my !== run) return; kick6("wd" + e, "sel12", T(900));
        if (w === "mo") { SFX.squeak(); off15("sung", true); var M = D.GEN.momax; note("😎 " + M[1] + ' <span class="zhs">' + M[2] + "</span> 转一转镜子！"); sayAll(["momax", "w_x"], done9(my, function () { off15("sung"); $("bm").innerHTML = beam(); busy = false; })); return; }
        show(w, w === it.w);
        if (w === it.w) {
          over = true; SFX.chime(); sparkle(538, 200, true); setWho17("pk", it.who, { arm: "wave" }); kick6("pkb", "hop7", T(1100)); $("cdt").innerHTML = sent17(it.s, it.w, 530, 31); kick6("cdb", "clk14", T(500)); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok2");
          mark(!missed, rc("mm-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.t)); sayAll([it.v, "ok2"]); nextBtn(function () { playG2(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); setWho17("pk", it.who, { face: "o" }); kick6("pkb", "shiv17", T(900)); var N = D.GEN["xw_" + w]; bad(N[1], N[2]);
        say(N[0], function () { later(function () { if (my !== run) return; $("mg").innerHTML = mirror17("mm", { w: 82, h: 128, lit: 0 }); setWho17("pk", it.who, {}); $("bm").innerHTML = beam(); busy = false; }, T(500)); });
      }, T(420));
    }
    [0, 1, 2].forEach(function (i) { $("mi" + i).addEventListener("click", function () { turn(i); }); }); $("sh").addEventListener("click", function () { if (can()) shine(); });
    hear17(can, it.p); window.__b = function () { return { can: can(), want: want, mo: O.indexOf("mo"), end: end(), S: S.slice(), M: [[MX, 192], [MX, 104], [MX, 284]], BT: BT, over: over }; };
    sayAll((first ? ["i2", "mo2"] : []).concat([it.p]), done9(my, function () { busy = false; }));
  }

  /* ================= game 3: Snap Together ================= */
  // a puzzle half: "l" has a knob on its right side, "r" (self) has the hole on its left side. The seam is at x = 0
  function half17(t, side, col) { var w = Math.max(74, t.length * 21 + 30); return side === "r" ? '<path d="M0 -30 H92 Q104 -30 104 -18 V18 Q104 30 92 30 H0 V12 A12 12 0 0 0 0 -12Z" fill="' + col + '" stroke="#1E2A4A" stroke-width="4" stroke-linejoin="round"/>' + tt9(t, 56, 12, 36, "#fff", 800) : '<path d="M0 -30 V-12 A12 12 0 0 1 0 12 V30 H' + (-w + 12) + " Q" + -w + " 30 " + -w + " 18 V-18 Q" + -w + " -30 " + (-w + 12) + ' -30Z" fill="' + col + '" stroke="#1E2A4A" stroke-width="4" stroke-linejoin="round"/>' + tt9(t, -w / 2, 12, 36, "#fff", 800); }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, busy = true, over = false, missed = false, O = shuffle(it.opts.slice()), HX = [250, 390, 530], HY = 292, SX = 410, SY = 168, C = ["#C2489B", "#2F6FD6", "#D9621A"], px = 84, py = 292;
    world(house17({ g: 232 }) + '<g id="wds">' + card15("cd", 300, 36, 560, 54, '<g id="cdt">' + sent17(it.s, "", 530, 31) + "</g>") + "</g>" + (it.sp === "mo" ? gAt(28, 172, 1, fig14("mo8", "mo", 0.6)) : "") + put17("pk", it.who, px, py, 1.15, it.prop === "towel" ? { wet: 1 } : { mess: it.who !== "cat" && it.who !== "dog" ? 1 : 0 }) + name17(it.who, px, 315) +
      '<g id="mc"><rect x="238" y="84" width="336" height="158" rx="26" fill="#7A4FD8" stroke="#2B1F55" stroke-width="5"/><rect x="262" y="120" width="288" height="96" rx="16" fill="#EFE6FF" stroke="#2B1F55" stroke-width="4"/>' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<circle id="lb' + i + '" cx="' + (286 + i * 48) + '" cy="103" r="8" fill="#7C86A0" stroke="#2B1F55" stroke-width="3"/>'; }).join("") + '<g transform="translate(' + SX + " " + SY + ')">' + half17("self", "r", "#1F9E5A") + "</g></g>" +
      O.map(function (t, i) { var w = Math.max(74, t.length * 21 + 30); return '<g id="hf' + i + '" class="mv drag6" style="transform:translate(' + (HX[i] + w / 2 - 6) + "px," + HY + 'px)">' + half17(t, "l", C[i]) + '<rect x="' + (-w - 8) + '" y="-40" width="' + (w + 32) + '" height="76" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="ac"></g><g id="fx"></g>');
    var BX = O.map(function (t, i) { return HX[i] + Math.max(74, t.length * 21 + 30) / 2 - 6; });
    panel.innerHTML = taskHTML("Push the right piece next to <b>self</b>!", "把对的那一块推到 self 旁边，拼成一个词！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function bulbs(on) { for (var i = 0; i < 6; i++) $("lb" + i).setAttribute("fill", on ? "#FFE45C" : "#7C86A0"); }
    function push(i) {
      busy = true; var t = O[i], ok = t === it.half; SFX.whoosh(); moveTo("hf" + i, ok ? SX : SX - 26, SY, 0, T(330));
      later(function () {
        if (my !== run) return;
        if (ok) {
          over = true; SFX.click(); SFX.chime(); bulbs(1); sparkle(SX, SY, true); O.forEach(function (_, j) { if (j !== i) off15("hf" + j); }); $("mc").parentNode.insertBefore($("hf" + i), $("fx")); $("cdt").innerHTML = sent17(it.s, it.w, 530, 31); kick6("cdb", "clk14", T(500)); $("fs").innerHTML = '<b class="fixed">' + it.half + " + self = " + it.w + "</b>"; win17(it, "ok3");
          act17(it.prop, "pk", it.who, px, py, "pk", it.who, px, py, my); mark(!missed, rc("st-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.half + " + self = " + it.w + ". " + it.t)); sayAll([it.v, "ok3"]); nextBtn(function () { playG3(r + 1, done); }); return;
        }
        missed = true; SFX.burp(); kick6("mc", "shiv17", T(900)); var N = D.GEN["x3_" + t]; bad(N[1], N[2]); later(function () { if (my === run) { SFX.whoosh(); fly17("hf" + i, [SX - 26, SY], [BX[i] - 60, 60], [BX[i], HY], T(620), -360, function () { return my === run; }, function () { moveTo("hf" + i, BX[i], HY, 0, 1); }); } }, T(700));
        say(N[0], function () { later(function () { if (my === run) busy = false; }, T(700)); });
      }, T(350));
    }
    O.forEach(function (_, i) { drag12("hf" + i, function () { return [BX[i], HY]; }, can, function () { push(i); }, function (x, y) { if (y < 244 && x > 220) push(i); else moveTo("hf" + i, BX[i], HY, 0, T(250)); }); });
    hear17(can, it.p); window.__c = function () { return { can: can(), want: O.indexOf(it.half), X: BX.map(function (x) { return x - 36; }), Y: HY, B: [SX - 36, SY], over: over }; };
    sayAll((first ? ["i3", "mo3"] : []).concat([it.p]), done9(my, function () { busy = false; }));
  }
  // the action flies like a boomerang: away from the one who does it and back again (reflexive), or over to another one.
  // p the thing; a, wa, (ax, ay) the one who does it; b, wb, (bx, by) the one who gets it; the drawing goes into #ac
  function act17(p, a, wa, ax, ay, b, wb, bx, by, my, cb) {
    var self = a === b, y0 = ay - 56, y1 = by - (wb === "cat" || wb === "dog" ? 46 : 62), alive = function () { return my === run; }; $("ac").innerHTML = '<g id="acp" class="mv" style="transform:translate(' + ax + "px," + y0 + 'px)"><g id="acpb">' + pr17(p) + "</g></g>"; SFX.whoosh();
    function rub() {
      if (!alive()) return; cls("acpb", "rub17"); if (p === "sponge") SFX.squeak(); else if (p === "glass") SFX.chime(); else SFX.whir();
      later(function () { if (!alive()) return; setWho17(b, wb, p === "sponge" ? { foam: 1, face: "silly" } : { arm: "up" }); kick6(b + "b", "hop7", T(1300)); sparkle(bx, by - 90, true); }, T(700)); later(function () { if (!alive()) return; $("ac").innerHTML = ""; if (cb) cb(); }, T(1900));
    }
    if (self) { var o = ax < 300 ? 1 : -1; fly17("acp", [ax, y0], [ax + o * 90, y0 - 100], [ax + o * 165, y0 - 40], T(480), 200, alive, function () { fly17("acp", [ax + o * 165, y0 - 40], [ax + o * 150, y0 + 40], [bx, y1], T(480), 160, alive, rub); }); }
    else fly17("acp", [ax, y0], [(ax + bx) / 2, y0 - 110], [bx, y1], T(800), 360, alive, rub);
  }

  /* ================= game 4: Director ================= */
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, busy = true, over = false, missed = false, O = shuffle(it.cast.slice()), X = [282, 402, 524], Y = 300, SX = 110, PR = shuffle(["sponge", "towel", "brush"]), PX = [60, 140, 220], PY = 96, AB = [508, 100], star = -1, pr = -1, tg = -1, last = r === R4.length - 1, dirt = it.prop === "towel" ? { wet: 1 } : { mess: 1 };
    function look(i) { return (O[i] === "cat" || O[i] === "dog") && !dirt.wet ? {} : dirt; }
    world(house17({ g: 232 }) + '<rect x="16" y="52" width="250" height="92" rx="14" fill="#C98E52" stroke="#8A5A20" stroke-width="4"/><rect x="26" y="62" width="230" height="66" rx="8" fill="#FFF3DD"/><g id="wds"></g><ellipse cx="' + SX + '" cy="306" rx="78" ry="19" fill="#FFF6C9" stroke="#D99A00" stroke-width="5"/><g id="str" transform="translate(' + SX + ' 262)">' + star5(26, "#FFD84D", "#C99A00") + '</g><path d="M208 326 V160" stroke="#C23A6B" stroke-width="6"/>' +
      '<g class="tapc" id="ab"><g id="abb"><rect x="' + (AB[0] - 78) + '" y="' + (AB[1] - 30) + '" width="156" height="60" rx="14" fill="#1E2A4A" stroke="#fff" stroke-width="4"/><path d="M' + (AB[0] - 74) + " " + (AB[1] - 14) + ' h148" stroke="#fff" stroke-width="4"/><path d="M' + (AB[0] - 60) + " " + (AB[1] - 28) + " l-10 13 M" + (AB[0] - 28) + " " + (AB[1] - 28) + " l-10 13 M" + (AB[0] + 4) + " " + (AB[1] - 28) + " l-10 13 M" + (AB[0] + 36) + " " + (AB[1] - 28) + " l-10 13 M" + (AB[0] + 68) + " " + (AB[1] - 28) + ' l-10 13" stroke="#fff" stroke-width="7"/>' + tt9("Action!", AB[0], AB[1] + 20, 28, "#FFD84D", 800) + "</g></g>" +
      O.map(function (w, i) { return '<g id="ps' + i + '" class="mv drag6" style="transform:translate(' + X[i] + "px," + Y + 'px)">' + put17("pw" + i, w, 0, 0, 0.98, look(i)) + name17(w, 0, 14) + '<rect x="-56" y="-124" width="112" height="152" fill="#fff" fill-opacity="0"/></g>'; }).join("") +
      PR.map(function (p, i) { return '<g id="pp' + i + '" class="mv drag6" style="transform:translate(' + PX[i] + "px," + PY + 'px)"><g id="pp' + i + 'b">' + prop17(p) + '</g><rect x="-38" y="-36" width="76" height="72" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="ac"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Who does it? Go to the <b>star</b>! Then give the thing to the one who <b>gets it</b>.", "做动作的站到星星上。再把道具给接受动作的那一位，然后按 Action！", listen17(it.s));
    function can() { return !busy && !over && !locked() && my === run; }
    function px(i) { return star === i ? SX : X[i]; }
    function hold() { if (pr < 0) return; if (tg < 0) moveTo("pp" + pr, PX[pr], PY, 0, T(260)); else moveTo("pp" + pr, px(tg) + (px(tg) > 480 ? -38 : 40), Y - 54, 0, T(260)); $("pp" + pr).parentNode.insertBefore($("pp" + pr), $("ac")); }
    function toStar(i) { if (star >= 0 && star !== i) { var o = star; star = -1; moveTo("ps" + o, X[o], Y, 0, T(300)); } star = i; moveTo("ps" + i, SX, Y, 0, T(300)); off15("str"); SFX.pop(); hold(); }
    function toWing(i) { if (star === i) { star = -1; off15("str", true); } moveTo("ps" + i, X[i], Y, 0, T(260)); hold(); }
    function give(p, i) { if (pr >= 0 && pr !== p) { moveTo("pp" + pr, PX[pr], PY, 0, T(260)); cls("pp" + pr + "b", "sel12", false); } pr = p; tg = i; cls("pp" + p + "b", "sel12", i < 0); SFX.pop(); hold(); }
    O.forEach(function (_, i) {
      drag12("ps" + i, function () { return [px(i), Y]; }, can, function () { if (pr >= 0 && tg < 0) give(pr, i); else if (star !== i) toStar(i); }, function (x) { if (x < 206) toStar(i); else toWing(i); });
      drag12("pp" + i, function () { return pr === i && tg >= 0 ? [px(tg) + (px(tg) > 480 ? -38 : 40), Y - 54] : [PX[i], PY]; }, can, function () { give(i, -1); }, function (x, y) { var b = -1; O.forEach(function (_, j) { if (y > 150 && Math.abs(px(j) - x) < 66 && (b < 0 || Math.abs(px(j) - x) < Math.abs(px(b) - x))) b = j; }); if (b >= 0) give(i, b); else { if (pr === i) { pr = -1; tg = -1; cls("pp" + i + "b", "sel12", false); } moveTo("pp" + i, PX[i], PY, 0, T(260)); } });
    });
    function action() {
      kick6("abb", "clk14", T(450)); SFX.snip();
      if (star < 0 || pr < 0 || tg < 0) { var Q = D.GEN.x4need; busy = true; note("🎬 " + Q[1] + ' <span class="zhs">' + Q[2] + "</span>"); say("x4need", function () { if (my === run) busy = false; }); return; }
      busy = true; var N = O[star] !== it.doer ? D.GEN.x4who : PR[pr] !== it.prop ? D.GEN["x4_" + it.prop] : O[tg] !== it.tgt ? it.x : null, bug = O[star] !== it.doer ? 0 : PR[pr] !== it.prop ? 1 : 2;
      off15("pp" + pr); act17(PR[pr], "pw" + star, O[star], SX, Y, "pw" + tg, O[tg], px(tg), Y, my, null);
      // act17 moves the characters' drawings, not their places
      later(function () {
        if (my !== run) return;
        if (!N) {
          over = true; SFX.cheer(); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok4"); mark(!missed, rc("di-" + it.id, it.tag, it.q, it.opts.slice(), it.ans, it.t + " " + it.x[1])); sayAll([it.v, "ok4"]); nextBtn(function () { if (last) snap17(done); else playG4(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); bad(N[1], N[2]);
        say(N[0], function () { later(function () { if (my !== run) return; $("ac").innerHTML = ""; O.forEach(function (w, i) { setWho17("pw" + i, w, look(i)); }); off15("pp" + pr, true); if (bug === 0) toWing(star); if (bug === 1) { var q = pr; pr = -1; tg = -1; moveTo("pp" + q, PX[q], PY, 0, T(300)); } if (bug === 2) { var z = pr; pr = -1; tg = -1; moveTo("pp" + z, PX[z], PY, 0, T(300)); } later(function () { busy = false; }, T(320)); }, T(500)); });
      }, T(3000));
    }
    $("ab").addEventListener("click", function () { if (can()) action(); });
    hear17(can, it.v); window.__d = function () { return { can: can(), O: O.slice(), PR: PR.slice(), X: O.map(function (_, i) { return px(i); }), Y: Y - 50, PX: PX, PY: PY, star: star, pr: pr, tg: tg, AB: AB, SX: SX, over: over }; };
    sayAll((first ? ["i4", "mo4"] : []).concat([it.v]), done9(my, function () { busy = false; }));
  }

  /* ---------- the child's own show: one choice after each game, then the five lights ---------- */
  var FR17 = { gold: ["#FFD84D", "#B87400"], blue: ["#6DC1F5", "#1D4F8F"], pink: ["#FF9BC0", "#A81F52"] }, VB17 = { sponge: "washes", towel: "dries", glass: "looks at" };
  var PICK17 = [["w", ["Kim", "Ben", "cat"], "Who is the <b>star</b>?", "谁来当主角？"], ["p", ["sponge", "towel", "glass"], "What does the star <b>do</b>?", "主角做什么？"], ["c", ["gold", "blue", "pink"], "Pick a <b>mirror</b>!", "选一面镜子！"]];
  function mine17() { return { w: my17.w || "Kim", p: my17.p || "sponge", c: my17.c || "gold" }; }
  function line17(m) { return (m.w === "cat" ? "The cat" : m.w) + " " + VB17[m.p] + " " + WHO17[m.w].self; }
  function state17(m) { return m.p === "sponge" ? { foam: 1, face: "silly" } : { arm: m.p === "glass" ? "wave" : "up" }; }
  // a small hand mirror, only for the child's own show
  function pr17(p) { return p !== "glass" ? prop17(p) : '<rect x="-5" y="8" width="10" height="28" rx="5" fill="#C2489B" stroke="#1E2A4A" stroke-width="3"/><ellipse cy="-8" rx="20" ry="22" fill="#FF9BC0" stroke="#1E2A4A" stroke-width="4"/><ellipse cy="-8" rx="13" ry="15" fill="#DFF5FF" stroke="#1E2A4A" stroke-width="2"/><path d="M-6 -6 L4 -17 M-2 1 L8 -10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'; }
  // the stage of the show, 600 × 330
  function stage17(id, m, st) { return house17({ g: 236 }) + '<ellipse cx="196" cy="304" rx="104" ry="22" fill="#FFF6C9" stroke="#D99A00" stroke-width="5"/><g class="tapc" id="' + id + 't">' + put17(id, m.w, 196, 302, 1.55, st) + '</g><g transform="translate(424 316)"><g id="' + id + 'm">' + mirror17(id + "x", { w: 146, h: 178, lit: 1, col: FR17[m.c], "in": refl17(m.w, 146, 178, 1.42, st) }) + "</g></g>"; }
  function photo17(id, m) { var c = FR17[m.c]; return '<g id="' + id + '"><rect x="-256" y="-148" width="512" height="296" rx="16" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="6"/><svg x="-240" y="-132" width="480" height="264" viewBox="0 0 600 330">' + stage17(id + "s", m, state17(m)) + "</svg>" + [[-248, -140], [248, -140], [-248, 140], [248, 140]].map(function (p) { return gAt(p[0], p[1], 1, star5(14, "#fff", c[1])); }).join("") + "</g>"; }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], chosen = false; bag.push(i); gtitle.innerHTML = "<b>🎪 My show</b><span>我的表演</span>";
    function art(v) { return i === 0 ? gAt(0, 42, 0.74, who17(v, {})) : i === 1 ? gAt(0, v === "glass" ? -16 : -10, v === "glass" ? 0.8 : 1, pr17(v)) + tt9({ sponge: "wash", towel: "dry", glass: "look at" }[v], 0, 41, 20, "#1E2A4A", 800) : gAt(0, 42, 0.5, mirror17("ar_" + v, { w: 110, h: 104, lit: 1, col: FR17[v] })); }
    function draw() {
      var m = mine17(); world('<rect width="600" height="330" fill="#EFE6FF"/><g transform="translate(206 165) scale(.76)">' + photo17("mp", m) + "</g>" + K[1].map(function (v, j) { var on = my17[K[0]] === v && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(508 ' + (62 + j * 102) + ')"><rect x="-82" y="-48" width="164" height="96" rx="14" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(v) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = K[1][+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(206, 220, true); if (!$("nextq")) nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[2] + "<small>" + K[3] + '</small></div><div class="note" id="note">🎪 ' + bag.length + " / 3</div></div>"; say("bag" + i);
  }
  function snap17(done) {
    run++; var my = run, busy = true, over = false, m = mine17(), k, W = Object.keys(SELF17), F = { myself: "Mia", yourself: "Ben", himself: "Dad", herself: "Kim", itself: "cat" }, on = {}; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>🎪 Lights on!</b><span>点亮五面镜子</span>";
    var XM = W.map(function (_, i) { return 62 + i * 119; }); function one(w, i, lit) { return '<g transform="translate(' + XM[i] + ' 286) scale(.84)">' + mirror17("mr_" + w, { word: w, lit: lit, w: 96, h: 132, "in": lit ? refl17(F[w], 96, 132, 1, { arm: "wave" }) : "" }) + "</g>"; }
    world(house17({ g: 236 }) + '<g id="wds"></g>' + W.map(function (w, i) { return '<g class="tapc" id="ml' + i + '">' + one(w, i, 0) + "</g>"; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Tap the <b>five mirrors</b>!", "点一点五面镜子，把灯全部点亮！", paper12(""));
    function can() { return !busy && !over && !locked() && my === run; }
    W.forEach(function (w, i) { $("ml" + i).addEventListener("click", function () {
      if (!can()) return; busy = true; if (!on[w]) { on[w] = 1; $("ml" + i).innerHTML = one(w, i, 1); sparkle(XM[i], 170, true); } SFX.chime(); $("fs").innerHTML = "<b>" + w + '</b> <span class="zhs">' + SELF17[w][2] + "</span>";
      say("w_" + w, function () { if (my !== run) return; busy = false; if (Object.keys(on).length === 5 && !over) { over = true; SFX.cheer(); confetti(30); later(function () { if (my === run) show17(done); }, T(900)); } });
    }); });
    window.__e = function () { return { can: can(), P: XM.map(function (x) { return [x, 200]; }), over: over }; }; say("snap", done9(my, function () { busy = false; }));
  }
  function show17(done) {
    run++; var my = run, open = false, m = mine17(), v = "v5_" + m.w + "_" + m.p, st0 = m.p === "towel" ? { wet: 1 } : m.p === "glass" ? {} : { mess: m.w === "cat" ? 0 : 1 }; gtitle.innerHTML = "<b>🎉 Show time!</b><span>演出开始</span>";
    world(stage17("sw", m, st0) + '<g id="wds"></g><g id="ac"></g><g transform="translate(300 38)"><rect x="-196" y="-24" width="392" height="48" rx="12" fill="#fff" stroke="' + FR17[m.c][1] + '" stroke-width="5"/>' + tt9(line17(m) + "!", 0, 12, 32, "#1E2A4A", 800) + '</g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>My fun house show!</b><small>我的游乐屋表演！</small></div><div class="note" id="note">👏 Tap the star! 点一点主角，再演一次！</div></div>'; confetti(40); SFX.fanfare(); BX9 = [120, 210, 300, 390, 480];
    function act() { act17(m.p, "sw", m.w, 196, 288, "sw", m.w, 196, 288, my, function () { if (my !== run) return; $("swm").innerHTML = mirror17("swx", { w: 146, h: 178, lit: 1, col: FR17[m.c], "in": refl17(m.w, 146, 178, 1.42, state17(m)) }); SFX.cheer(); open = true; }); }
    $("swt").addEventListener("click", function () { if (!open || my !== run || locked()) return; open = false; setWho17("sw", m.w, st0); say(v); act(); });
    later(act, T(900)); sayAll([v, "fin"], done9(my, function () { nextBtn(function () { playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true); }));
  }
