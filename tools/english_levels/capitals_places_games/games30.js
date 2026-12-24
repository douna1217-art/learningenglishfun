  function can28(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  function at28(x, h, s, y) { return gAt(x, y || 298, s || 1, h); }
  function in28(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function trv30(h, s, k, y) { return '<g class="trv28" style="animation-duration:' + k + "s;animation-delay:-" + (k * 0.32).toFixed(2) + 's"><g transform="translate(0 ' + (y || 304) + ") scale(" + s + ')">' + h + "</g></g>"; }
  function win30(id, x, y, w, inn) { var h = w * 0.55; return '<rect x="' + (x - w / 2 - 9) + '" y="' + (y - h / 2 - 9) + '" width="' + (w + 18) + '" height="' + (h + 18) + '" rx="12" fill="#5B6B86"' + s19(K19, 4) + '/><svg x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" viewBox="0 0 600 330"><g id="' + id + '">' + inn + "</g></svg>"; }
  function rcq30(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.vt); }
  /* ---------- the little shows, 600 x 330: what the sentence says really happens ---------- */
  // somebody who swims there and back, only the part above the water can be seen
  function pond30(w, x, y, s, d) { return '<g transform="translate(' + x + " " + y + ') scale(' + s + ')"><g class="swb30" style="animation-delay:-' + (d || 0) + 's"><svg x="-60" y="-96" width="120" height="96" viewBox="-60 -118 120 96">' + side21(w, { run: 1 }) + '</svg><path d="M-46 -2 q12 -9 23 0 t23 0 t23 0 t23 0"' + s19("#fff", 5) + ' fill="none"/></g></g>'; }
  function boat30(R) { return '<g class="bob21"><path d="M10 -20 V-122"' + s19("#5A3410", 7) + '/><path d="M17 -118 L72 -34 H17Z" fill="#fff"' + s19("#5B6B86", 4) + "/>" + gAt(-34, -16, 0.72, R) + '<path d="M-84 -30 H84 Q70 4 38 4 H-38 Q-70 4 -84 -30Z" fill="#E5533D"' + s19("#8E2415", 5) + "/></g>"; }
  function drift30(o) { return '<g class="trv28" style="animation-duration:11s;animation-delay:-4.500s"><g transform="translate(0 ' + (o && o.y || 262) + ') scale(.95)">' + hab30({ fire: 1, "in": gma30({ hat: "sun", arm: "wave" }) }) + "</g></g>"; }
  var SC30 = {
    fish: function () { return lake30() + at28(140, '<path d="M34 -66 L112 -122"' + s19("#5A3410", 6) + '/><path class="fln30" d="M112 -122 V-26"' + s19("#5B6B86", 3) + "/>" + gma30({ hat: "sun", arm: "wave" }), 1.35, 250) + '<g class="fsh30"><path d="M286 244 q18 -18 38 0 l14 -11 v22 l-14 -11 q-20 18 -38 0Z" fill="#FF9A3C"' + s19("#A8480A", 3) + "/></g>"; },
    swim: function () { return lake30() + pond30("bear", 210, 256, 1, 0) + pond30("dog", 400, 288, 1, 2.6); },
    ride: function () { return tex30() + trv30(horse30(gma30({ hat: "cow", arm: "wave" })), 1.15, 5, 304); },
    ship: function () { return sea30({ day: 1, noship: 1 }).replace(/(<g class="sw30" style="animation-delay:-0.4s">)/, trv30(ship30({ who: gma30({ hat: "sun", arm: "wave" }) }), 1.4, 8, 264) + "$1"); },
    walk: function () { return city30() + trv30(gmas30({ bag: 1, hat: "sun" }), 1.5, 8, 312); },
    sail: function () { return sky30("#CDEEFF", "#BDE6FF") + '<circle cx="506" cy="92" r="28" fill="#FFD84D"' + s19("#D98A0A", 4) + '/><path d="M0 176 Q150 146 300 170 T600 160 V330 H0Z" fill="#F0D79A"' + s19("#B98A2E", 4) + "/>" + palm21(60, 214, 0.8) + palm21(530, 212, 0.75) + '<path d="M0 210 Q150 196 300 210 T600 206 V304 Q450 292 300 304 T0 300Z" fill="#4FA3F0"' + s19("#1D4F8F", 5) + '/><path d="M60 240 q14 -9 28 0 t28 0 M420 232 q14 -9 28 0 t28 0 M250 280 q14 -9 28 0 t28 0"' + s19("#BFE4FF", 4) + ' fill="none"/>' + trv30(boat30(mo28({ still: 1 })), 1.05, 8, 268); },
    bus: function () { return city30() + trv30(bus30(), 1.1, 5, 314); },
    sled: function () { return alas30() + trv30(sled30(gma30({ hat: "snow", arm: "wave" })), 1.05, 5, 308); },
    one: function () { return sky30("#CDEEFF", "#BDE6FF") + mt30(330, 400, 170, {}) + '<path d="M0 272 Q150 246 300 270 T600 262 V330 H0Z" fill="#7CC46A"' + s19("#2F7A3A", 4) + "/>" + pine23(60, 306, 0.8) + pine23(546, 304, 0.8) + drift30({ y: 240 }); },
    fly: function () { return rock30({}) + drift30({ y: 250 }); }
  };
  function bus30() { return R30(-120, -110, 240, 96, 16, "#FFD84D", "#8A5A08", 5) + [-104, -52, 0].map(function (x, i) { return '<svg x="' + x + '" y="-98" width="44" height="40" viewBox="-40 -112 80 73"><rect x="-40" y="-112" width="80" height="73" fill="#DFF3FF"/>' + [mo28({ still: 1 }), who22("bear")("", ""), who22("Mia")("", "")][i] + "</svg>" + R30(x, -98, 44, 40, 5, "none", "#1D4F8F", 4); }).join("") + R30(58, -98, 48, 76, 5, "#BFE8FF", "#1D4F8F", 4) + '<path d="M-118 -38 H54"' + s19("#E5533D", 6) + "/>" + [-66, 66].map(function (x) { return '<circle cx="' + x + '" cy="-14" r="20" fill="#2A3350"' + s19(K19, 4) + '/><circle cx="' + x + '" cy="-14" r="8" fill="#C9D3E0"/>'; }).join(""); }
  var SND30 = { fish: "splash", swim: "splash", ride: "tune", ship: "honk", walk: "tune", sail: "splash", bus: "honk", sled: "chime", one: "whoosh", fly: "whoosh" };
  function snd30(k) { if (SFX[SND30[k]]) SFX[SND30[k]](); }
  // the whole screen shows the finished sentence and what it says; the label sits right under the noun
  function big30(it, pic) {
    var q = line30(it.P, 300, 42, 35, 592), a = 1e9, b = 0; it.P.forEach(function (p, i) { if (p[1]) { a = Math.min(a, q.mid[i]); b = Math.max(b, q.mid[i]); } });
    world('<g class="zm12">' + (pic || SC30[it.pic]()) + "</g>" + q.h + lab30(it.k, Math.max(80, Math.min(520, (a + b) / 2)), 42 + q.fs * 1.05 + 19, 20) + '<g id="fx" pointer-events="none"></g>');
  }

  /* ================= game 1: Satellite Zoom ================= */
  var SEAS30 = [[36, 118], [70, 180], [110, 246], [40, 270], [246, 100], [262, 160], [276, 270], [400, 210], [420, 258], [572, 130], [574, 190], [390, 20]];
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, S = { busy: true }, missed = false, O = shuffle([it.ans, it.o]), X = [162, 438], Y = 292, SX = 300, SY = 62;
    function spots(t) { return t === it.name ? [it.dots] : it.noun === "ocean" ? SEAS30 : LAKES30; }
    function plate(t, i) { return '<g id="pl' + i + '" class="mv drag6" style="transform:translate(' + X[i] + "px," + Y + 'px)"><g id="pb' + i + '">' + R30(-122, -30, 244, 60, 15, "#fff", K19, 5) + tt9(t, 0, 13, wd20(t, 36) > 224 ? 30 : 36, K19, 800) + "</g>" + hit20(250, 72) + "</g>"; }
    world(ctrl30({ scr: world30() }) + '<g id="sat" class="mv" style="transform:translate(' + SX + "px," + SY + 'px)"><g class="bob21">' + satl30() + "</g></g>" + O.map(plate).join("") + '<g id="fx" pointer-events="none"></g>');
    panel.innerHTML = taskHTML("<b>" + it.pe + "</b><br>Which words do we use?", it.pz + "用哪个词去找？", listen17());
    function can() { return can28(my, S); }
    function ask() { say(it.p); }
    function pick(i) {
      if (!can()) return; S.busy = true; try { player.pause(); } catch (e) {} var t = O[i], ok = t === it.ans, d = spots(t); SFX.click(); moveTo("pl" + i, X[i], Y, 1.08, T(160)); kick6("pb" + i, "prs30", T(200));
      moveTo("sat", 90 + it.dots[0] * 0.7, 14 + it.dots[1] * 0.7 - 34, 0.6, T(700)); SFX.beep();
      later(function () { if (my !== run) return; in28("scr30", world30({ dots: d })); SFX.zap20(); }, T(720));
      later(function () {
        if (my !== run) return; moveTo("pl" + i, X[i], Y, 1, T(160));
        if (ok) { S.over = true; SFX.whoosh(); var z = it.dots, e = $("scr30"); e.style.transition = "transform " + T(800) + "ms ease-in"; e.style.transformOrigin = z[0] + "px " + z[1] + "px"; e.style.transform = "scale(9)"; later(function () { if (my !== run) return; big30(it); snd30(it.pic); later(SFX.tune, T(350)); win17(it, "ok1"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rcq30(it, "sz-")); sayAll(["ok1", it.v]); nextBtn(function () { playG1(r + 1, done); }); }, T(820)); return; }
        missed = true; SFX.boing(); if (it.mode === "one") in28("scr30", world30({ dots: d }) + d.filter(function (_, i) { return i % 3 === 0; }).map(function (q, i) { return gAt(q[0], q[1] - 12, 0.42, '<g class="pop28">' + tt9("?", 0, -10, 96, "#fff", 800) + "</g>"); }).join("")); // which one is it?
        bad(it.x[1], it.x[2]); say(it.x[0], function () { if (my !== run) return; in28("scr30", world30()); moveTo("sat", SX, SY, 1, T(400)); S.busy = false; ask(); });
      }, T(1700));
    }
    [0, 1].forEach(function (i) { drag12("pl" + i, function () { return [X[i], Y]; }, can, function () { pick(i); }, function (x, y) { if (y < 236) { moveTo("pl" + i, X[i], Y, 1, T(200)); pick(i); } else moveTo("pl" + i, X[i], Y, 1, T(200)); }); });
    hear17(can, ask); window.__a = function () { return { can: can(), O: O, ans: it.ans, X: X, Y: Y, S: [300, 150], over: S.over, p: it.p }; };
    sayAll((first ? ["i1"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= letters: capital or small? used by games 2 and 4 =================
     o.draw(put, cur): the scene with the sentence; o.at(i): where letter i goes; o.tile(ch): one letter; the two tiles always stand at X, Y */
  function tile30(ch, k) { return k === "air" ? flap30(ch, 74) : R30(-39, -44, 78, 88, 10, "#F3C98B", "#8A4B0C", 5) + '<path d="M-28 -32 H28 M-28 34 H28"' + s19("#E0AE66", 4) + "/>" + tt9(ch, 0, 21, 62, "#5A2A08", 800); }
  function letters30(o) {
    var my = run, S = { busy: true }, n = 0, put = {}, missed = false, O = [], X = o.X || [190, 410], Y = o.Y || 236;
    function w() { return o.P[o.gaps[n]][0]; }
    function draw() {
      var f = w().charAt(0); O = shuffle([f.toUpperCase(), f.toLowerCase()]);
      world(o.scene(put, n) + '<g id="ln">' + o.line(put, n) + "</g>" + O.map(function (c, i) { return '<g id="tl' + i + '" class="mv drag6" style="transform:translate(' + X[i] + "px," + Y + 'px)"><g id="tb' + i + '">' + tile30(c, o.k) + "</g>" + hit20(130, 116) + "</g>"; }).join("") + '<g pointer-events="none">' + O.map(function (c, i) { var q = c === c.toUpperCase() ? "capital letter" : "small letter"; return R30(X[i] - 74, Y + 57, 148, 30, 9, "#fff", K19, 3) + tt9(q, X[i], Y + 79, 20, K19, 800); }).join("") + '</g><g id="fx" pointer-events="none"></g>');
      [0, 1].forEach(function (i) { drag12("tl" + i, function () { return [X[i], Y]; }, can, function () { pick(i); }, function (x, y) { if (y < Y - 46) pick(i); else moveTo("tl" + i, X[i], Y, 1, T(200)); }); });
    }
    function can() { return can28(my, S); }
    function pick(i) {
      if (!can()) return; S.busy = true; try { player.pause(); } catch (e) {} var c = O[i], ok = c === w().charAt(0), g = o.at(n); SFX.whoosh();
      if (ok) {
        moveTo("tl" + i, g[0], g[1], 0.5, T(380));
        later(function () { if (my !== run) return; put[o.gaps[n]] = c; n++; SFX.click(); SFX.chime(); if (n < o.gaps.length) { draw(); S.busy = false; return; } S.over = true; in28("ln", o.line(put, -1)); [0, 1].forEach(function (j) { off15("tl" + j, false); }); o.win(!missed); }, T(400)); return;
      }
      missed = true; moveTo("tl" + i, g[0], g[1] + 74, 0.6, T(320)); // it bounces off before it gets into the box
      later(function () { if (my !== run) return; SFX.boing(); moveTo("tl" + i, X[i], Y, 1, T(420)); kick6("ln", "shake12", T(400)); bad(o.x[1], o.x[2]); say(o.x[0], function () { if (my !== run) return; S.busy = false; o.ask(); }); }, T(340));
    }
    draw(); hear17(can, o.ask); window.__b = function () { return { can: can(), O: O, ans: S.over ? "" : w().charAt(0), n: n, X: X, Y: Y, S: S.over ? [0, 0] : o.at(n), over: S.over, p: o.p }; };
    return { open: function () { if (my === run) S.busy = false; } };
  }

  /* ================= game 2: Flip the Board ================= */
  function apron30() { return R30(0, 0, 600, 330, 0, "#CDEBFF") + '<path d="M0 190 H600 V330 H0Z" fill="#B9C4DA"/><path d="M0 190 H600"' + s19("#5B6B86", 5) + '/><path d="M20 318 H90 M260 318 H340 M510 318 H580"' + s19("#fff", 6) + "/>"; }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, BY = 62;
    function q(put) { var fs = 36, L; var gap = {}, ws = it.P.map(function (p) { return p[0]; }); it.gaps.forEach(function (g) { gap[g] = 1; }); do { L = nm30(ws, 300, BY, fs, { gap: gap, col: "#FFE27A" }); fs -= 1; } while (L.w > 536); L.fs = fs + 1; return L; }
    function row(put, n) { var L = q(put), h = ""; it.P.forEach(function (p, i) { var g = it.gaps.indexOf(i) >= 0; h += g ? gAt(L.at[i], BY, 1, '<g class="' + (it.gaps[n] === i ? "glp21" : "") + '">' + flap30(put[i] || "", L.lw, put[i] ? "#2F6B45" : "#4A5896") + "</g>") + tx30(p[0].slice(1), L.at[i] + L.lw / 2 + L.fs * 0.06, BY + L.fs * 0.35, L.fs, "#FFE27A") : tx30(p[0], L.mid[i] - L.ww[i] / 2, BY + L.fs * 0.35, L.fs, "#FFE27A"); }); return h; }
    panel.innerHTML = taskHTML("Which <b>first letter</b> is right?", "首字母用大写还是小写？点一点，或者拖到翻牌上！", listen17());
    function ask() { say(it.p); }
    var E = letters30({ P: it.P, gaps: it.gaps, k: "air", x: it.x, p: it.p, ask: ask, Y: 226, scene: function () { return apron30() + board30(16, 24, 568, 76) + '<g id="pln" class="mv" style="transform:translate(300px,166px)">' + gAt(0, 0, 0.44, plane30()) + "</g>"; }, line: row, at: function (n) { return [q({}).at[it.gaps[n]], BY]; },
      win: function (ok) { SFX.zap20(); var e = $("pln"); e.style.transition = "transform " + T(1300) + "ms ease-in"; void e.getBoundingClientRect(); e.style.transform = "translate(800px,60px) rotate(-14deg) scale(1.5)"; SFX.whoosh(); later(function () { if (my !== run) return; big30(it); snd30(it.pic); later(SFX.tune, T(350)); win17(it, "ok2"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(ok, rcq30(it, "fb-")); sayAll(["ok2", it.v]); nextBtn(function () { playG2(r + 1, done); }); }, T(1200)); } });
    sayAll((first ? ["i2"] : []).concat([it.p]), done9(my, E.open));
  }

  /* ================= game 3: Balloon Burner ================= */
  var BG30 = { briver: function () { return river30(); }, bcity: function () { return city30(); }, btexas: function () { return tex30(); }, balaska: function () { return alas30(); }, blake: function () { return lake30(); }, bocean: function () { return sea30({ day: 1, noship: 1 }); } };
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, S = { busy: true }, missed = false, n = 0, H = [306, 272, 238, 204], BX = 168, FX = 398, FY = 262, GX = 522, GY = 262, gap = {}; it.gaps.forEach(function (g) { gap[g] = 1; });
    function row(full) { return full ? line30(it.P, 300, 40, 34, 590).h : line30(it.P.map(function (p) { return p[1] ? [p[0], "gap"] : [p[0], ""]; }), 300, 40, 34, 590).h; }
    function lamps() { return [0, 1, 2].map(function (i) { return gAt(FX - 34 + i * 34, FY - 72, 0.62, '<path d="M0 -26 Q-22 -2 -14 14 Q0 28 14 14 Q22 -2 0 -26Z" fill="' + (i < n ? "#FF9A3C" : "#fff") + '"' + s19(i < n ? "#D6321E" : "#8FA4C4", 5) + "/>"); }).join(""); }
    function hab(f) { return hab30({ fire: f, "in": gma30({ hat: "sun", arm: "wave" }) }); }
    world(BG30[it.pic]() + '<g id="pad"></g><g id="hb" class="mv" style="transform:translate(' + BX + "px," + H[0] + 'px) scale(.78)"><g id="hbi">' + hab(0) + '</g></g><g id="sn">' + row() + '</g><g id="lm">' + lamps() + '</g><g id="fire" class="tapc" transform="translate(' + FX + " " + FY + ')"><g id="fireb"><circle r="46" fill="#fff"' + s19("#D6321E", 6) + '/><path d="M0 -34 Q-28 -4 -18 16 Q-10 4 -6 -2 Q0 18 6 -2 Q12 6 18 16 Q28 -4 0 -34Z" fill="#FF9A3C"' + s19("#D6321E", 4) + "/>" + tt9("FIRE", 0, 34, 18, "#A32A18", 800) + '</g></g><g id="fly" class="tapc" transform="translate(' + GX + " " + GY + ')"><g id="flyb">' + R30(-58, -36, 116, 72, 20, "#2FA866", "#14663A", 6) + tt9("Fly! ▶", 0, 11, 30, "#fff", 800) + '</g></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = taskHTML("How many <b>capital letters</b>? Tap the fire, then press <b>Fly!</b>", "需要几个大写字母，就点几次火，再按 Fly！一个都不用，就直接按 Fly！", listen17());
    function can() { return can28(my, S); }
    function ask() { say(it.p); }
    function rise(ms) { moveTo("hb", BX, H[n], 0.78, T(ms || 500)); }
    function fire() { if (!can()) return; if (n >= 3) { kick6("fireb", "shake12", T(300)); SFX.pop(); return; } n++; SFX.whoosh(); kick6("fireb", "prs30", T(200)); in28("hbi", hab(1)); in28("lm", lamps()); rise(); var k = n; later(function () { if (n === k && !S.busy) in28("hbi", hab(0)); }, T(900)); }
    // the landing place comes out only after the child presses Fly
    function go() {
      if (!can()) return; S.busy = true; try { player.pause(); } catch (e) {} SFX.click(); kick6("flyb", "prs30", T(200)); var y = H[it.n], ok = n === it.n; ["lm", "fire", "fly"].forEach(function (k) { off15(k, false); });
      in28("pad", '<g class="pop28"><path d="M392 ' + (y + 2) + " H552 L532 " + (y + 24) + " H412Z" + '" fill="#C98A45"' + s19("#5A3410", 5) + '/><path d="M424 ' + (y + 24) + " V340 M520 " + (y + 24) + ' V340"' + s19("#5A3410", 12) + "/>" + '<path d="M540 ' + y + " V" + (y - 62) + '"' + s19("#5A3410", 5) + '/><path d="M540 ' + (y - 62) + ' l-42 14 l42 14Z" fill="#FFD84D"' + s19("#A8780A", 4) + "/></g>"); in28("hbi", hab(1)); moveTo("hb", ok ? 462 : 330, H[n], 0.78, T(1300)); SFX.whoosh();
      later(function () {
        if (my !== run) return;
        if (ok) { S.over = true; SFX.click(); SFX.cheer(); in28("hbi", hab(0)); in28("sn", row(1)); win17(it, "ok3"); var q = line30(it.P, 300, 40, 34, 590), m = it.gaps.reduce(function (a, g) { return a + q.mid[g]; }, 0) / it.gaps.length; add('<g>' + lab30(it.k, Math.max(80, Math.min(520, m)), 40 + q.fs * 1.05 + 19, 20) + "</g>"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rcq30(it, "bb-")); sayAll(["ok3", it.v]); nextBtn(function () { playG3(r + 1, done); }); return; }
        missed = true; SFX.boing(); var low = n < it.n; add('<g id="oops">' + (low ? gAt(330, H[n] - 40, 1, '<g class="twk28"><path d="M0 -30 L8 -12 L27 -19 L16 0 L30 14 L9 13 L4 32 L-7 15 L-27 22 L-17 4 L-32 -8 L-12 -11Z" fill="#FFD84D"' + s19("#D6321E", 4) + "/></g>") : gAt(330, H[n] - 128, 1.1, '<path d="M-62 16 Q-74 -10 -40 -12 Q-30 -36 0 -28 Q34 -38 40 -10 Q72 -8 60 16Z" fill="#fff"' + s19("#7E93B8", 4) + "/>")) + "</g>"); kick6("hbi", "shake12", T(500));
        var F = D.GEN[low ? "few" : "many"]; bad(F[1] + " " + it.x[1], F[2] + it.x[2]); sayAll([low ? "few" : "many", it.x[0]], function () { if (my !== run) return; var e = $("oops"); if (e) e.parentNode.removeChild(e); in28("pad", ""); in28("hbi", hab(0)); n = 0; rise(700); in28("lm", lamps()); ["lm", "fire", "fly"].forEach(function (k) { off15(k, true); }); S.busy = false; ask(); });
      }, T(1400));
    }
    $("fire").addEventListener("click", fire); $("fly").addEventListener("click", go); hear17(can, ask);
    window.__c = function () { return { can: can(), n: n, want: it.n, F: [FX, FY], G: [GX, GY], over: S.over, p: it.p }; };
    sayAll((first ? ["i3"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 4: Name My Town ================= */
  // small things for the town: fruit and toys, about 60 high, bottom at (0, 0)
  function th30(k) {
    if (k === "pancake") return [0, 1, 2].map(function (i) { return '<ellipse cy="' + (-8 - i * 11) + '" rx="34" ry="11" fill="#F0B45C"' + s19("#8A4B0C", 3.4) + "/>"; }).join("") + '<path d="M-20 -33 Q0 -20 20 -33 L16 -14 Q10 -4 8 -20 Z" fill="#B5601C"/>' + R30(-8, -44, 16, 11, 3, "#FFF3B0", "#A8780A", 2.6);
    if (k === "rainbow") return ["#E5533D", "#FFD84D", "#5CC48A", "#4FA3F0"].map(function (c, i) { return '<path d="M' + (-34 + i * 8) + " 0 A" + (34 - i * 8) + " " + (44 - i * 9) + " 0 0 1 " + (34 - i * 8) + ' 0"' + s19(c, 8) + ' fill="none"/>'; }).join("");
    if (k === "heart") return '<path d="M0 0 Q-44 -26 -32 -48 Q-16 -64 0 -44 Q16 -64 32 -48 Q44 -26 0 0Z" fill="#FF6F9F"' + s19("#A81F52", 4) + "/>";
    if (k === "banana") return '<path d="M-34 -40 Q-22 4 32 -12 Q38 -18 32 -22 Q-8 -14 -22 -44 Q-30 -50 -34 -40Z" fill="#FFD84D"' + s19("#8A5A08", 4) + "/>";
    if (k === "noodle") return '<path d="M-26 -30 q8 -16 16 0 t16 0 t16 0 M-26 -40 q8 -14 16 0 t16 0 t16 0"' + s19("#A8780A", 8) + ' fill="none"/><path d="M-26 -30 q8 -16 16 0 t16 0 t16 0 M-26 -40 q8 -14 16 0 t16 0 t16 0"' + s19("#FFE9A8", 4) + ' fill="none"/><path d="M-36 -28 H36 Q32 0 14 0 H-14 Q-32 0 -36 -28Z" fill="#E5533D"' + s19("#8E2415", 4) + "/>";
    if (k === "moon") return '<path d="M10 -56 A28 28 0 1 0 26 -14 A24 24 0 0 1 10 -56Z" fill="#FFE27A"' + s19("#A8780A", 4) + "/>";
    if (k === "teddy") return gAt(0, 0, 0.62, toy28("bear"));
    if (k === "apple") return '<path d="M0 -44 Q-34 -54 -32 -22 Q-26 2 0 -3 Q26 2 32 -22 Q34 -54 0 -44Z" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M0 -44 V-58"' + s19("#5A3410", 5) + '/><path d="M3 -52 Q18 -66 26 -54 Q14 -44 3 -52Z" fill="#5CC48A"' + s19("#1F7A4B", 3) + "/>";
    if (k === "honey") return '<path d="M-28 -40 Q-36 -2 -20 0 H20 Q36 -2 28 -40Z" fill="#FFB020"' + s19("#8A4B0C", 4) + "/>" + R30(-32, -52, 64, 14, 6, "#FFE27A", "#8A4B0C", 4) + '<path d="M-14 -38 V-22 M2 -38 V-14 M16 -38 V-26"' + s19("#FFE27A", 8) + "/>";
    if (k === "duck") return gAt(0, 0, 0.7, side21("duck", {}));
    return "";
  }
  var SP30 = { lake: [440, 250], road: [150, 296], mountain: [150, 178] };
  /* the child's town. m.lake, m.road, m.mountain: the words of the names; the lake, the road and the mountain really become what they are called; o.signs */
  function town30(m, o) {
    m = m || {}; o = o || {}; var i, h = sky30("#CDEEFF", "#BDE6FF") + '<circle cx="548" cy="104" r="24" fill="#FFD84D"' + s19("#D98A0A", 4) + "/>", c = { teddy: "#C98B4B", apple: "#E5533D", honey: "#FFB62E" }[m.mountain];
    if (m.mountain === "teddy") h += '<circle cx="112" cy="104" r="22" fill="#C98B4B"' + s19("#6B3F12", 5) + '/><circle cx="188" cy="104" r="22" fill="#C98B4B"' + s19("#6B3F12", 5) + "/>";
    h += c ? '<path d="M20 226 Q60 96 150 92 Q240 96 280 226Z" fill="' + c + '"' + s19({ teddy: "#6B3F12", apple: "#8E2415", honey: "#8A4B0C" }[m.mountain], 5) + "/>" : mt30(150, 260, 196, {}).replace(/290/g, "226");
    if (m.mountain === "teddy") h += '<ellipse cx="150" cy="164" rx="32" ry="24" fill="#FFF0D6"/><circle cx="126" cy="134" r="6" fill="#1E2A4A"/><circle cx="174" cy="134" r="6" fill="#1E2A4A"/><circle cx="150" cy="154" r="8" fill="#6B3F12"/><path d="M138 170 q12 10 24 0" fill="none"' + s19("#6B3F12", 4) + "/>";
    if (m.mountain === "apple") h += '<path d="M150 94 V70"' + s19("#5A3410", 8) + '/><path d="M154 80 Q184 54 202 76 Q178 94 154 80Z" fill="#5CC48A"' + s19("#1F7A4B", 4) + "/>";
    if (m.mountain === "honey") h += '<path d="M88 134 Q150 60 212 134 V160 Q206 178 200 160 V146 Q190 138 184 148 V192 Q176 210 168 192 V150 Q158 140 150 150 V170 Q142 186 134 170 V148 Q124 138 116 150 V188 Q108 204 100 188 V150 Q92 146 88 134Z" fill="#FFE27A"' + s19("#8A4B0C", 4) + "/>";
    h += '<path d="M0 222 Q150 204 300 220 T600 212 V330 H0Z" fill="#9BD48A"' + s19("#3E8E4E", 4) + "/>";
    h += [[300, "#F2B0A0", "#8E2415"], [366, "#A9D3F5", "#1D4F8F"]].map(function (q) { return R30(q[0], 174, 50, 46, 0, q[1], q[2], 4) + '<path d="M' + (q[0] - 8) + " 176 L" + (q[0] + 25) + " 146 L" + (q[0] + 58) + ' 176Z" fill="' + q[2] + '"' + s19(K19, 3) + "/>" + R30(q[0] + 18, 194, 15, 26, 2, q[2], K19, 2.6); }).join("");
    var L = { pancake: ["#E9A94E", "#8A4B0C"], rainbow: ["#4FA3F0", "#1D4F8F"], heart: ["#FF9FC0", "#A81F52"] }[m.lake] || ["#4FA3F0", "#1D4F8F"];
    h += m.lake === "heart" ? '<path d="M446 282 Q330 252 368 226 Q412 210 446 232 Q480 210 524 226 Q562 252 446 282Z" fill="' + L[0] + '"' + s19(L[1], 5) + "/>" : '<ellipse cx="446" cy="250" rx="108" ry="30" fill="' + L[0] + '"' + s19(L[1], 5) + "/>";
    if (m.lake === "pancake") h += '<path d="M380 246 Q446 222 510 246 Q520 262 486 258 Q470 272 446 260 Q414 272 404 256 Q376 262 380 246Z" fill="#B5601C"/><g class="bob21">' + gAt(410, 254, 0.8, th30("pancake")) + gAt(488, 256, 0.7, th30("pancake")) + "</g>";
    if (m.lake === "rainbow") h += ["#E5533D", "#FFD84D", "#5CC48A", "#8C5BD9"].map(function (c, i) { return '<ellipse cx="446" cy="250" rx="' + (92 - i * 20) + '" ry="' + (24 - i * 5.4) + '" fill="none"' + s19(c, 7) + "/>"; }).join("");
    if (m.duck || m.lake === "duck") h += '<g class="bob21">' + gAt(410, 254, 1, duck18({ still: 1 }).replace(/^<path d="M-8 -14[^>]*><path d="M-17 0[^>]*>/, "")) + gAt(490, 260, 1, duck18({}).replace(/^<path d="M-8 -14[^>]*><path d="M-17 0[^>]*>/, "")) + "</g>";
    var rc0 = { banana: ["#FFD84D", "#8A5A08", "#fff"], noodle: ["#FFE9A8", "#A8780A", "#E0B04A"], moon: ["#3A4674", "#1D2448", "#FFE27A"] }[m.road] || ["#8B93AA", "#4A5270", "#fff"];
    h += '<path d="M-10 296 Q150 272 300 296 T610 292 V336 H-10Z" fill="' + rc0[0] + '"' + s19(rc0[1], 5) + "/>";
    if (m.road === "noodle") h += '<path d="M-10 308 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 M-10 322 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0"' + s19(rc0[2], 4) + ' fill="none"/>';
    else if (m.road === "moon") for (i = 0; i < 6; i++) h += gAt(40 + i * 104, 328, 0.4, th30("moon")); else h += '<path d="M20 312 H90 M170 306 H240 M320 314 H390 M470 312 H540"' + s19(rc0[2], 5) + "/>";
    if (m.road === "banana") h += gAt(50, 290, 0.8, th30("banana")) + gAt(320, 300, 0.7, th30("banana")) + gAt(560, 296, 0.8, th30("banana"));
    if (o.signs) ["mountain", "lake", "road"].forEach(function (k) { if (m[k]) h += { mountain: gAt(150, 214, 1, sg30(k, m)), lake: gAt(446, 292, 1, sg30(k, m)), road: gAt(120, 300, 1, sg30(k, m)) }[k]; });
    return h;
  }
  function sg30(k, m) { return sign30([up1(m[k]), up1(k)], 19, { kind: "pro" }); }
  function free1(k, v) { var m = {}; m[k] = v; return m; }
  function play4pic(it) { return '<g class="still29">' + p4pic(it) + "</g>"; }
  function p4pic(it) { var m = it.pic === "roadP" ? { road: "banana" } : it.pic === "lakeP" ? { lake: "duck" } : {}; return town30(m); }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length); if (R4[r].id === "free") return free30(r, done);
    var it = R4[r], my = run, gap = {}, BY = 52; it.gaps.forEach(function (g) { gap[g] = 1; });
    function q(put) { return nm30(it.P.map(function (p) { return p[0]; }), 300, BY, 38, { gap: gap, put: put }); }
    function row(put) { var L = q(put); return R30(300 - L.w / 2 - 24, BY - 40, L.w + 48, 80, 13, "#fff", "#8A4B0C", 8) + L.h; }
    panel.innerHTML = taskHTML("Finish the sign! Which <b>first letter</b> is right?", "把牌子写完整！首字母用大写还是小写？", listen17());
    function ask() { say(it.p); }
    var E = letters30({ P: it.P, gaps: it.gaps, k: "wood", x: it.x, p: it.p, ask: ask, Y: 222, scene: function () { return play4pic(it); }, line: row, at: function (n) { return [q({}).at[it.gaps[n]], BY]; },
      win: function (ok) { SFX.zap20(); later(function () { if (my !== run) return; big30(it, play4pic(it)); SFX.tune(); win17(it, "ok4"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(ok, rcq30(it, "nt-")); sayAll(["ok4", it.v]); nextBtn(function () { playG4(r + 1, done); }); }, T(500)); } });
    sayAll((first ? ["i4"] : []).concat([it.p]), done9(my, E.open));
  }
  // the child's own town: a name for the lake, the road and the mountain
  function free30(r, done) {
    var my = run, K = ["lake", "road", "mountain"], st = 0, m = {}, okAll = true, X = [120, 300, 480], Y = 262;
    function name() {
      var k = K[st], O = shuffle(D.FREE[k].slice()), S = { busy: true }, G = D.GEN["fr_" + k];
      world(town30(m, { signs: 1 }) + O.map(function (t, i) { return '<g id="nm' + i + '" class="tapc" transform="translate(' + X[i] + " " + Y + ')"><g>' + R30(-80, -76, 160, 134, 15, "#fff", "#FFB020", 6) + gAt(0, 14, 1.12, th30(t)) + tt9(t, 0, 47, 27, K19, 800) + "</g></g>"; }).join("") + '<g id="fx" pointer-events="none"></g>');
      panel.innerHTML = taskHTML("Name the <b>" + k + "</b>!", G[2], listen17()); function can() { return can28(my, S); } hear17(can, function () { say(G[0]); });
      O.forEach(function (t, i) { $("nm" + i).addEventListener("click", function () { if (!can()) return; S.over = true; try { player.pause(); } catch (e) {} SFX.chime(); m[k] = t; write(); }); });
      window.__f = function () { return { can: can(), st: st, X: X, Y: Y, k: k, over: S.over }; }; say(G[0], done9(my, function () { S.busy = false; }));
    }
    function write() {
      var k = K[st], t = m[k], Q = { P: [[up1(t), "pro"], [up1(k), "pro"]], gaps: [0, 1] }, BY = 56, key = "nm_" + t + "_" + k, F = D.GEN.frx;
      function q(put) { return nm30([up1(t), up1(k)], 300, BY, 42, { gap: { 0: 1, 1: 1 }, put: put }); }
      function row(put) { var L = q(put); return R30(300 - L.w / 2 - 26, BY - 42, L.w + 52, 84, 13, "#fff", "#8A4B0C", 8) + L.h; }
      panel.innerHTML = taskHTML("Write the <b>name</b>!", "写下名字！首字母用大写还是小写？", listen17());
      var E = letters30({ P: Q.P, gaps: Q.gaps, k: "wood", x: F, p: key, ask: function () { say(key); }, Y: 222, scene: function () { return town30(m); }, line: row, at: function (n) { return [q({}).at[n], BY]; },
        win: function (ok) { okAll = okAll && ok; world('<g class="zm12">' + town30(m, { signs: 1 }) + '</g><g id="fx"></g>'); SFX.tune(); sparkle(SP30[k][0], SP30[k][1], true); st++; if (st < 3) { say(key, function () { if (my === run) name(); }); return; } end(); } });
      say(key, done9(my, E.open));
    }
    function end() {
      my17.d = [m.lake, m.road, m.mountain]; SFX.cheer(); confetti(40); add(gAt(300, 322, 1.05, mo28({ still: 1 }))); var G = D.GEN.town, Z = D.FREE.Z, s = up1(m.lake) + " Lake, " + up1(m.road) + " Road, " + up1(m.mountain) + " Mountain"; good(G[1], G[2] + " " + Z[m.lake] + "湖、" + Z[m.road] + "路、" + Z[m.mountain] + "山"); $("fs").innerHTML = '<b class="fixed">' + s + "</b>";
      mark(okAll, rc("fr-" + m.lake, "d", "The name of your lake: ☐" + m.lake.slice(1) + " ☐ake.  Which first letters?", shuffle(["capital " + m.lake.charAt(0).toUpperCase() + ", capital L", "small " + m.lake.charAt(0) + ", small l"]), "capital " + m.lake.charAt(0).toUpperCase() + ", capital L", up1(m.lake) + " Lake is a proper noun. Two words, two capital letters!")); say("town"); nextBtn(function () { street30(done); }, "Go to the party ▶ <small>去派对</small>");
    }
    name();
  }

  /* ---------- new things for the party ---------- */
  var PICK17 = [["h", "Pick a <b>party hat</b> for Grandma!", "给奶奶选一顶派对帽！"], ["c", "Pick a <b>cake</b>!", "给派对选一个蛋糕！"], ["b", "Pick a color for the <b>balloons</b>!", "给气球选个颜色！"]];
  function mine17() { return { h: my17.h || "", c: my17.c || "", b: my17.b || "", d: my17.d || null }; }
  function full30() { var m = mine17(); m.h = m.h || "pink"; m.c = m.c || "yellow"; m.b = m.b || "red"; m.d = m.d && m.d[2] ? m.d : ["pancake", "banana", "honey"]; return m; }
  function phat30(c) { return hatg30("party").replace("#FF8FB8", CR29[c][0]).replace("#A81F52", CR29[c][1]); }
  function ghat30(c, o) { o = o || {}; o.hat = "party"; return gma30(o).replace(hatg30("party"), phat30(c)); }
  function ck30(c) { return cake30().replace(/#FFB3C7/, CR29[c][0]).replace(/#A81F52/, CR29[c][1]); }
  function bln30(c, n) { var h = "", i; n = n || 3; for (i = 0; i < n; i++) { var x = (i - (n - 1) / 2) * 32, y = -96 - (i % 2) * 20; h += '<path d="M0 0 L' + x + " " + (y + 22) + '"' + s19("#5B6B86", 2.6) + '/><ellipse cx="' + x + '" cy="' + y + '" rx="19" ry="24" fill="' + (i % 2 ? "#fff" : CR29[c][0]) + '"' + s19(CR29[c][1], 4) + "/>"; } return h; }
  function pst30(m, o) { o = o || {}; return st30({ lit: 1, party: 1, open: 1, fc: m.b, sign: o.nosign ? "" : sign30(["York", "Street"], 20, { kind: "pro" }) }) + gAt(196, 262, 1, '<g class="lft22">' + bln30(m.b) + "</g>") + gAt(36, 262, 1, '<g class="lft22">' + bln30(m.b) + "</g>"); }
  function tbl30(c, x, y, s) { return gAt(x, y, s || 1, '<path d="M-70 -46 H70 L62 0 H-62Z" fill="#fff"' + s19("#8C5BD9", 5) + "/>" + gAt(0, -46, 0.9, ck30(c))); }
  function photo17(id, m) { m = full30(); return photo25(id, pst30(m, { nosign: 1 }) + at28(300, ghat30(m.h, { arm: "up" }), 1.3, 318) + at28(180, mo28({ still: 1 }), 1.3, 318) + tbl30(m.c, 450, 318, 1), "", 520); }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], O = D.OWN[K[0]], chosen = false; bag.push(i); gtitle.innerHTML = "<b>⭐ A secret party!</b><span>秘密派对</span>";
    function pic(v) { return K[0] === "h" ? gAt(0, 26, 1.2, phat30(v)) : K[0] === "c" ? gAt(0, 28, 0.82, ck30(v)) : gAt(0, 30, 0.72, bln30(v)); }
    function draw() {
      var m = mine17(), g = full30(); world(rr29(0, 0, 600, 330, 0, "#EDE4FB") + '<g transform="translate(180 168) scale(.62)">' + photo25("mp", st30({ lit: 1, party: !!m.b, fc: m.b }) + (m.b ? gAt(130, 262, 1.2, bln30(m.b)) : "") + at28(300, m.h ? ghat30(g.h, { arm: chosen ? "up" : "" }) : gma30({}), 1.5, 318) + (m.c ? tbl30(m.c, 470, 318, 1.1) : ""), "", 520) + "</g>" + O.map(function (q, j) { var on = my17[K[0]] === q && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (422 + (j % 2) * 118) + " " + (88 + Math.floor(j / 2) * 146) + ')"><rect x="-56" y="-64" width="112" height="130" rx="13" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + pic(q) + tt9(q, 0, 57, 21, K19, 800) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = O[+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(180, 170, true); if (!$("nextq")) nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[1] + "<small>" + K[2] + '</small></div><div class="note" id="note">⭐ ' + bag.length + " / 3</div></div>"; say("bag" + i);
  }
  /* ---------- York Street: tap the door, light on, surprise! ---------- */
  function street30(done) {
    run++; var my = run, m = full30(), k, busy = false, open = false; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>🔑 York Street</b><span>敲开这扇门</span>";
    world('<g id="bg">' + st30({ sign: sign30(["York", "Street"], 20, { kind: "pro" }) }) + at28(212, mo28({ still: 1 }), 1.2, 316) + code30(5, 300, 34, 0.5) + '</g><g id="ky" class="tapc"><g transform="translate(300 224)"><circle class="glp21" r="54" fill="none"' + s19("#FFD84D", 7) + "/>" + hit20(120, 120) + '</g></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">Tap the <b>door</b>!<small>点一点门！</small></div><div class="note" id="note"></div></div>'; say("mov");
    $("ky").addEventListener("click", function () {
      if (my !== run || locked() || busy) return; busy = true; try { player.pause(); } catch (e) {} SFX.zap20(); SFX.cheer(); confetti(50); $("ky").style.display = "none";
      in28("bg", '<g class="pop23">' + pst30(m) + "</g>" + at28(300, '<g class="jmp19">' + ghat30(m.h, { arm: "up", face: "o" }) + "</g>", 1.2, 318) + at28(140, '<g class="jmp19">' + bolt(0, 0, 0.8).replace(/class="pop"/g, "") + "</g>", 1, 318) + at28(400, '<g class="jmp19">' + who22("bear")("up", "o") + "</g>", 1, 318) + at28(222, mo28({ still: 1, face: "o" }), 1, 322) + tbl30(m.c, 520, 322, 0.9)); in28("fx", tt9("Surprise!", 300, 56, 52, "#FFD84D", 800));
      panel.querySelector(".task").innerHTML = "<b>Surprise!</b><small>惊喜！</small>"; say("mov2", function () { if (my !== run) return; open = true; nextBtn(function () { song30(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); });
    });
    window.__p = function () { return { can: my === run && !busy, open: open, S: [300, 224], m: m }; };
  }
  /* the party song, a samba: song_plain.mp3 (our own words and tune); BT30 seconds a beat, 4 beats of intro, 8 beats a line */
  var BT30 = 0.49;
  function dn30(x, h, s, d, y) { return at28(x, '<g class="smb30" style="animation-delay:-' + (d || 0) + 's">' + h + "</g>", s || 1.2, y || 316); }
  function drm30(x) { return gAt(x, 322, 1.1, drum19()); }
  function shk30() { return '<g class="mrc30"><path d="M36 -78 V-94"' + s19("#5A3410", 6) + '/><ellipse cx="36" cy="-104" rx="11" ry="14" fill="#FFD84D"' + s19("#A8780A", 3) + "/></g>"; }
  function twn30(m, L) { return town30({ lake: m.d[0], road: m.d[1], mountain: m.d[2] }, { signs: L }); }
  var LY30 = [
    [[["Any", ""], ["lake,", "com"], ["any", ""], ["street:", "com"]], function (m) { return pst30(m, { nosign: 1 }) + dn30(110, bolt(0, 0, 0.8).replace(/class="pop"/g, ""), 1.05, 0) + dn30(300, ghat30(m.h, { arm: "up" }) + shk30(), 1.35, 0.2) + dn30(490, who22("bear")("up", ""), 1.2, 0.1); }],
    [[["small", ""], ["letters,", ""], ["small", ""], ["and", ""], ["neat!", ""]], function (m) { return pst30(m, { nosign: 1 }) + dn30(110, bolt(0, 0, 0.8).replace(/class="pop"/g, ""), 1.05, 0.1) + dn30(300, ghat30(m.h, { arm: "up", face: "o" }) + shk30(), 1.35, 0) + dn30(490, who22("bear")("up", "o"), 1.2, 0.2); }],
    [[["Lake", "pro"], ["Erie!", "pro"], ["York", "pro2"], ["Street!", "pro2"]], function (m) { return pst30(m) + dn30(120, mo28({ still: 1 }), 1.4, 0) + dn30(300, who22("parrot")("", "o"), 1.2, 0.15) + dn30(410, who22("lion")("up", "o"), 1.15, 0.25); }],
    [[["Capital", ""], ["letters", ""], ["for", ""], ["the", ""], ["names", ""], ["we", ""], ["meet!", ""]], function (m) { return twn30(m, 1) + dn30(272, ghat30(m.h, { arm: "up" }), 0.72, 0, 326) + dn30(344, mo28({ still: 1 }), 0.85, 0.1, 326) + dn30(566, who22("bear")("up", "o"), 0.7, 0.2, 326); }],
    [null, function (m) { return pst30(m, { nosign: 1 }) + dn30(74, bolt(0, 0, 0.8).replace(/class="pop"/g, ""), 0.95, 0) + dn30(182, mo28({ still: 1, face: "o" }), 1.2, 0.1) + dn30(300, ghat30(m.h, { arm: "up", face: "o" }) + shk30(), 1.35, 0.2) + dn30(418, who22("lion")("up", "o"), 1.1, 0.1) + dn30(526, who22("bear")("up", "o"), 1.1, 0); }]];
  function song30(done) {
    run++; var my = run, open = false, cur = "", m = full30(); D30.pro2 = D30.pro; gtitle.innerHTML = "<b>🎵 The samba party</b><span>桑巴派对</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + LY30[0][1](m) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing, shake and dance!</b><small>跟着桑巴的鼓点，一起唱歌跳舞！</small></div><div class="note" id="note">🎵 capital letter = 大写字母，small letter = 小写字母</div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = Math.max(-1, Math.min(4, Math.floor((b + 0.2) / 8))), z = b - q * 8, n = q === 4 ? Math.max(0, Math.min(5, Math.floor(z + 1.1))) : 0, key = q + "-" + n + (q === 4 && z > 5.2 ? "p" : ""); if (key === cur) return; var od = parseInt(cur, 10); cur = key;
      if (q < 0) { in28("sgn", line30([["🎵 1, 2, 3, 4!", ""]], 300, 40, 34).h); return; }
      if (od !== q) in28("bg", '<g class="pop23">' + LY30[q][1](m) + "</g>"); in28("sgn", q === 4 ? (z > 5.2 ? '<g class="pop28">' + code30(n, 300, 46, 0.74) + "</g>" : code30(n, 300, 40, 0.62)) : line30(LY30[q][0], 300, 40, 32, 592).h);
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT30 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); confetti(40); in28("bg", LY30[4][1](m)); in28("sgn", code30(5, 300, 40, 0.62)); note("🎵 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.chime(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (h, c, b, d) { my17 = { h: h, c: c, b: b, d: d }; street30(function () { __lefTest.startGame(3, 4); }); };
