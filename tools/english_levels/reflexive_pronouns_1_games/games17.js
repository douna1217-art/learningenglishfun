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
        missed = true; bad(it.x[1], it.x[2]); say(it.x[0], function () { if (my !== run) return; dry(i); cls("bkt", "on", false); moveTo("bk", B0, BY, 0, T(350)); at = B0; later(function () { if (my !== run) return; busy = false; say(it.v); }, T(380)); });
      }, T(640));
    }
    drag12("bk", function () { return [at, BY]; }, can, null, function (x) { aim(-1); pour(near(x)); }, function (x) { put(x); aim(near(at)); });
    O.forEach(function (_, i) { $("tp" + i).addEventListener("click", function () { if (can()) pour(i); }); });
    hear17(can, it.v); window.__a = function () { return { can: can(), want: O.indexOf(it.tgt), X: X, Y: 250, B: [at, BY], over: over }; };
    sayAll((first ? ["i1", "mo1"] : []).concat([it.v]), done9(my, function () { busy = false; }));
  }

  /* ================= game 2: Magic Mirror ================= */
  // one step: point the flashlight at a word (or tap the word); the big mirror shows it at once
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, busy = true, over = false, missed = false, E = [[82, 188], [193, 112], [304, 188]], LX = 193, LY = 284, O = shuffle(it.opts.slice()), want = O.indexOf(it.w);
    function ang(i) { return Math.atan2(E[i][0] - LX, LY - E[i][1]) * 180 / Math.PI; }
    function cone(i) { var a = ang(i) * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), x0 = LX + ux * 40, y0 = LY + uy * 40, x1 = E[i][0], y1 = E[i][1]; return '<path d="M' + (x0 - uy * 16) + " " + (y0 + ux * 16) + " L" + (x1 - uy * 58) + " " + (y1 + ux * 58) + " L" + (x1 + uy * 58) + " " + (y1 - ux * 58) + " L" + (x0 + uy * 16) + " " + (y0 - ux * 16) + 'Z" fill="#FFE45C"/><circle cx="' + x1 + '" cy="' + y1 + '" r="60" fill="#FFE45C"/>'; }
    world('<rect width="600" height="330" fill="#4B3A86"/><path d="M0 0 H600 V10 Q575 28 550 10 Q525 28 500 10 Q475 28 450 10 Q425 28 400 10 Q375 28 350 10 Q325 28 300 10 Q275 28 250 10 Q225 28 200 10 Q175 28 150 10 Q125 28 100 10 Q75 28 50 10 Q25 28 0 10Z" fill="#7A4FD8" stroke="#2B1F55" stroke-width="3"/><rect x="386" y="70" width="214" height="260" fill="#FFE1EC"/><rect x="386" y="292" width="214" height="38" fill="#F2C48B"/><path d="M386 70 V330 M386 292 H600" stroke="#2B1F55" stroke-width="4"/>' +
      '<g id="bm"></g><g id="wds">' + card15("cd", 300, 40, 560, 54, '<g id="cdt">' + sent17(it.s, "", 530, 31) + "</g>") + "</g>" +
      E.map(function (e, i) { return '<g class="tapc" id="wd' + i + '"><rect x="' + (e[0] - 74) + '" y="' + (e[1] - 34) + '" width="148" height="68" fill="#fff" fill-opacity="0"/><g id="wd' + i + 'b">' + plate17(O[i], e[0], e[1], 25) + "</g></g>"; }).join("") +
      '<g id="lp" class="mv drag6" style="transform:translate(' + LX + "px," + LY + 'px)"><rect x="-13" y="-6" width="26" height="44" rx="8" fill="#E5533D" stroke="#2B1F55" stroke-width="4"/><path d="M-13 -4 L-25 -34 H25 L13 -4Z" fill="#FFC928" stroke="#2B1F55" stroke-width="4" stroke-linejoin="round"/><ellipse cy="-34" rx="25" ry="7" fill="#FFF8D0" stroke="#2B1F55" stroke-width="4"/><circle cy="12" r="6" fill="#fff" stroke="#2B1F55" stroke-width="3"/><rect x="-46" y="-56" width="92" height="100" fill="#fff" fill-opacity="0"/></g>' +
      put17("pk", it.who, 438, 306, 0.9) + '<g transform="translate(538 316)" id="mg">' + mirror17("mm", { w: 82, h: 128, lit: 0 }) + "</g>" + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Shine the light on the <b>right word</b>!", "把手电筒对准对的词！也可以直接点那个词。", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function show(w, ok) { // what the big mirror shows
      var who = ok ? it.who : w === "himself" ? (it.who === "Ben" ? "Dad" : "Ben") : w === "herself" ? (it.who === "Kim" ? "Mom" : "Kim") : w === "itself" ? (it.who === "cat" ? "dog" : "cat") : "";
      $("mg").innerHTML = mirror17("mm", { w: 82, h: 128, lit: 1, col: SELF17[w], "in": who ? refl17(who, 82, 128, 0.92, ok ? { arm: "wave" } : { face: "o" }) : tt9(w === "myself" ? "I" : "you", 41, 84, 38, "#1E2A4A", 800) });
    }
    function turn(a, ms) { var e = $("lp"); e.style.transition = ms ? "transform " + ms + "ms" : "none"; e.style.transform = "translate(" + LX + "px," + LY + "px) rotate(" + a.toFixed(1) + "deg)"; }
    function aim(x, y) { var a = Math.atan2(x - LX, Math.max(30, LY + 40 - y)) * 180 / Math.PI; return Math.max(-62, Math.min(62, a)); }
    function near(a) { var b = 0; E.forEach(function (_, i) { if (Math.abs(ang(i) - a) < Math.abs(ang(b) - a)) b = i; }); return b; }
    function shine(e) {
      busy = true; var w = O[e]; turn(ang(e), T(220)); SFX.click();
      later(function () {
        if (my !== run) return; $("bm").innerHTML = cone(e); kick6("wd" + e + "b", "clk14", T(600)); show(w, w === it.w);
        if (w === it.w) {
          over = true; SFX.chime(); sparkle(538, 200, true); setWho17("pk", it.who, { arm: "wave" }); kick6("pkb", "hop7", T(1100)); $("cdt").innerHTML = sent17(it.s, it.w, 530, 31); kick6("cdb", "clk14", T(500)); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok2");
          mark(!missed, rc("mm-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.t)); sayAll([it.v, "ok2"]); nextBtn(function () { playG2(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); setWho17("pk", it.who, { face: "o" }); kick6("pkb", "shiv17", T(900)); var N = D.GEN["xw_" + w]; bad(N[1], N[2]);
        say(N[0], function () { later(function () { if (my !== run) return; $("mg").innerHTML = mirror17("mm", { w: 82, h: 128, lit: 0 }); setWho17("pk", it.who, {}); $("bm").innerHTML = ""; turn(0, T(200)); busy = false; say(it.p); }, T(500)); });
      }, T(240));
    }
    drag12("lp", function () { return [LX, LY]; }, can, null, function (x, y) { if (Math.abs(x - LX) + Math.abs(y - LY) < 24) return turn(0, T(150)); shine(near(aim(x, y))); }, function (x, y) { turn(aim(x, y)); });
    E.forEach(function (_, i) { $("wd" + i).addEventListener("click", function () { if (can()) shine(i); }); });
    hear17(can, it.p); window.__b = function () { return { can: can(), want: want, E: E, L: [LX, LY], over: over }; };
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
        say(N[0], function () { later(function () { if (my === run) { busy = false; say(it.p); } }, T(700)); });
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
  // one step: watch the scene, then pick the word. A wrong word is acted out too, then the right scene again
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, busy = true, over = false, missed = false, C = [it.doer].concat(shuffle(it.cast.filter(function (w) { return w !== it.doer; }))), X = [116, 330, 496], Y = 300, O = shuffle(it.opts.slice()), want = O.indexOf(it.w), WX = [112, 300, 488], WY = 104, last = r === R4.length - 1, dirt = it.prop === "towel" ? { wet: 1 } : { mess: 1 }, cols = ["#2F6FD6", "#C2489B", "#D9621A"];
    function look(w) { return (w === "cat" || w === "dog") && !dirt.wet ? {} : dirt; }
    function cardW(w) { return w.length * 15 + 40; }
    world(house17({ g: 232 }) + '<g id="wds">' + card15("cd", 300, 36, 500, 56, '<g id="cdt">' + sent17(it.s, "", 470, 33) + "</g>") + '</g><ellipse cx="' + X[0] + '" cy="304" rx="84" ry="20" fill="#FFF6C9" stroke="#D99A00" stroke-width="5"/>' +
      C.map(function (w, i) { return put17("pw" + i, w, X[i], Y, 0.98, look(w)) + name17(w, X[i], Y + 15); }).join("") + '<g id="ac"></g>' +
      O.map(function (w, i) { return '<g id="wc' + i + '" class="mv drag6" style="transform:translate(' + WX[i] + "px," + WY + 'px)"><g id="wc' + i + 'b"><rect x="' + -cardW(w) / 2 + '" y="-24" width="' + cardW(w) + '" height="48" rx="14" fill="#fff" stroke="' + cols[i] + '" stroke-width="5"/>' + tt9(w, 0, 10, 29, "#1E2A4A", 800) + '</g><rect x="-86" y="-32" width="172" height="64" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Watch the show. Pick the <b>right word</b>!", "看表演：动作做给谁了？选对的词！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function wash() { $("ac").innerHTML = ""; C.forEach(function (w, i) { setWho17("pw" + i, w, look(w)); }); }
    function scene(who, cb) { var t = C.indexOf(who); wash(); act17(it.prop, "pw0", C[0], X[0], Y, "pw" + t, who, X[t], Y, my, cb); }
    // the scene and the sentence together; the child can pick when both are over
    function show(keys) { var n = 0; busy = true; function one() { if (++n === 2 && my === run) busy = false; } scene(it.tgt, one); sayAll(keys, one); }
    function pick(i) {
      busy = true; SFX.pop(); moveTo("wc" + i, 300, 70, 0, T(200)); var w = O[i];
      later(function () {
        if (my !== run) return; off15("wc" + i);
        if (w === it.w) {
          over = true; $("cdt").innerHTML = sent17(it.s, it.w, 470, 33); kick6("cdb", "clk14", T(500)); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; SFX.cheer(); win17(it, "ok4"); scene(it.tgt);
          mark(!missed, rc("di-" + it.id, it.tag, it.q, it.opts.slice(), it.ans, it.t + " " + it.x[1])); sayAll([it.v, "ok4"]); nextBtn(function () { if (last) snap17(done); else playG4(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); var N = it.wx[w]; bad(N[1], N[2]); var n = 0;
        function one() { if (++n < 2 || my !== run) return; off15("wc" + i, true); moveTo("wc" + i, WX[i], WY, 0, T(260)); show([it.p]); }
        scene(N[3], one); say(N[0], one);
      }, T(230));
    }
    O.forEach(function (_, i) { drag12("wc" + i, function () { return [WX[i], WY]; }, can, function () { pick(i); }, function (x, y) { if (y < WY - 24) pick(i); else moveTo("wc" + i, WX[i], WY, 0, T(220)); }); });
    hear17(can, it.p); window.__d = function () { return { can: can(), want: want, X: WX, Y: WY, B: [300, 40], over: over }; };
    show((first ? ["i4", "mo4"] : []).concat([it.p]));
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
