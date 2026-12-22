  /* ===================== The Sentence Train games: simple, compound and complex sentences ===================== */
  SFX.toot = function () { var c = ac(); if (!c) return; [[0, 0.16], [0.24, 0.5]].forEach(function (q) { [466, 587, 698].forEach(function (f) { var t = c.currentTime + q[0], o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(f * 0.96, t); o.frequency.linearRampToValueAtTime(f, t + 0.06); o.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.17, q[1]); o.start(t); o.stop(t + q[1] + 0.08); }); }); };
  SFX.chug = function (n) { var c = ac(); if (!c) return; for (var i = 0; i < (n || 6); i++) hit4(c, c.destination, c.currentTime + i * 0.16, "bandpass", i % 2 ? 420 : 640, 0.09, 0.4); };
  SFX.crash = function () { var c = ac(); if (!c) return; [0, 0.09, 0.2, 0.34].forEach(function (d, i) { hit4(c, c.destination, c.currentTime + d, i % 2 ? "highpass" : "bandpass", [700, 2600, 480, 3600][i], 0.22, 0.4); }); };
  function clr10(e) { var x = $(e); if (x) x.innerHTML = ""; }
  // a train part under a blanket: nobody can see yet if it is an engine or a wagon
  function cov10(id, cx, text, pic, w, c) {
    w = w || 226; var L = cx - w / 2, fs = Math.min(21, (w - 18) / (text.length * 0.53 || 1)), q = ["#B49AF0", "#7A4FD8"]; if (c) q = c;
    return '<g id="' + id + '" class="tmv tapc" data-w="' + text.replace(/[.,]$/, "") + '" style="transform:translate(0px,0px)"><g class="tcar">' + [0.18, 0.5, 0.82].map(function (k) { return whl9(L + w * k, 13, "#C9D2DE"); }).join("") + '<path d="M' + (L + 4) + " 256 V140 Q" + (L + 6) + " 122 " + (L + 26) + " 122 H" + (L + w - 26) + " Q" + (L + w - 6) + " 122 " + (L + w - 4) + " 140 V256 q-9 9 -" + ((w - 8) / 12).toFixed(1) + " 0" + " t-" + ((w - 8) / 6).toFixed(1) + " 0 t-" + ((w - 8) / 6).toFixed(1) + " 0 t-" + ((w - 8) / 6).toFixed(1) + " 0 t-" + ((w - 8) / 6).toFixed(1) + " 0 t-" + ((w - 8) / 6).toFixed(1) + ' 0Z" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      (pic ? pic9(id + "p", cx, 212, 0.74, pic) : "") + '<rect x="' + (L + 6) + '" y="229" width="' + (w - 12) + '" height="31" rx="8" fill="#FFF9E6" stroke="#1E2A4A" stroke-width="3"/>' + tt9(text, cx, 245 + fs * 0.35, fs.toFixed(1), 0, 600) + "</g></g>";
  }
  function moCap(id, x, y, s) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + mo(0, 0, s || 0.6) + cap9t(0, -92 * (s || 0.6), s || 0.6) + "</g></g>"; }
  function ord10(k, x, y) { var K = KC9[k.toLowerCase()]; return '<g transform="translate(' + x + " " + y + ')"><rect x="-150" y="-25" width="300" height="50" rx="12" fill="#fff" stroke="' + K[0] + '" stroke-width="4"/>' + tt9("Order:", -96, 8, 21, "#1E2A4A", 600) + tt9(K[2], 2, 9, 25, K[0], 800) + mini9(k.toLowerCase(), 104, 13, 1.15) + "</g>"; }

  /* ================= game 1: Switch the Track ================= */
  // drag the lever (or tap a station). The mystery train goes there: right, the blanket flies off and the sentence is acted out; wrong, into the frog's mud
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, SX = { Simple: 110, Compound: 300, Complex: 490 }, KS = ["Simple", "Compound", "Complex"], PX = 116, PY = 312, BX = 116, BY = 250;
    function rail(id, d) { return '<path d="' + d + '" stroke="#A86F36" stroke-width="17" fill="none"/><path id="' + id + '" d="' + d + '" stroke="#5B6B86" stroke-width="7" fill="none" stroke-linejoin="round"/>'; }
    world(land9({ notrack: 1 }) + rail("rm0", "M610 298 H346 Q300 298 300 262 V206") + rail("rSimple", "M300 210 Q300 184 250 184 H150 Q110 184 110 156") + rail("rComplex", "M300 210 Q300 184 350 184 H450 Q490 184 490 156") + rail("rCompound", "M300 222 V156") +
      KS.map(function (k) { return '<g class="tapc st10" data-w="' + k + '">' + stat9("st" + k, k.toLowerCase(), SX[k], 158, 0.98) + "</g>"; }).join("") +
      '<g id="mud"></g><g id="tr" class="mv" style="transform:translate(720px,298px)"><g id="trb"><g id="trin">' + myst10() + "</g></g></g>" + moCap("mow", 212, 316, 0.62) +
      '<g id="lev"><path d="M' + (PX - 40) + " 330 V" + (PY + 4) + " Q" + PX + " " + (PY - 26) + " " + (PX + 40) + " " + (PY + 4) + ' V330Z" fill="#5B6B86" stroke="#1E2A4A" stroke-width="3"/><path id="arm" d="M' + PX + " " + PY + " L" + BX + " " + BY + '" stroke="#1E2A4A" stroke-width="10" stroke-linecap="round"/><g id="ball" class="tapc drag6" style="transform:translate(' + BX + "px," + BY + 'px)"><circle r="30" fill="#7CCB6B"/><circle r="21" fill="#E5533D" stroke="#1E2A4A" stroke-width="3.5"/><path d="M-9 -4 L0 -13 L9 -4 M0 -12 V11" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g><g id="show"></g><g id="fx"></g>');
    ban9(it.s);
    panel.innerHTML = taskHTML("Read the sentence. Pull the <b>lever</b> to the right <b>station</b>!", "读句子，把拉杆拖向对的车站！", body6());
    function myst10() { return '<g><path d="M-62 -6 V-54 Q-60 -66 -48 -66 H52 Q64 -66 66 -54 V-6 q-8 8 -16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0Z" fill="#B49AF0" stroke="#7A4FD8" stroke-width="3.5" stroke-linejoin="round"/>' + tt9("?", 2, -22, 40, "#fff", 800) + [-42, -14, 16, 46].map(function (x) { return '<circle cx="' + x + '" cy="-3" r="8" fill="#2B3A66" stroke="#1E2A4A" stroke-width="2"/>'; }).join("") + "</g>"; }
    function ball(x, y, ms) { var b = $("ball"), a = $("arm"); if (!b) return; b.style.transition = ms ? "transform " + ms + "ms" : "none"; b.style.transform = "translate(" + x + "px," + y + "px)"; a.setAttribute("d", "M" + PX + " " + PY + " L" + x + " " + y); }
    function lit(k, on) { var e = $("r" + k); if (e) { e.setAttribute("stroke", on ? "#FFD84D" : "#5B6B86"); } }
    function go(k, then) {
      var x = SX[k]; ball(BX + (x - 300) * 0.16, BY - (x === 300 ? 12 : 4), T(250)); SFX.clang(); lit(k, true); SFX.toot(); SFX.chug(8);
      moveTo("tr", 330, 296, 0.9, T(500)); later(function () { moveTo("tr", 300, 224, 0.7, T(420)); }, T(500)); later(function () { moveTo("tr", x === 300 ? 300 : x > 300 ? 400 : 200, 194, 0.62, T(420)); }, T(930)); later(then, T(1360));
    }
    var S = ask6(it, r, false, my, { pre: "tr", opts: KS, next: function () { playG1(r + 1, done); },
      right: function (w, after) {
        go(w, function () {
          moveTo("tr", SX[w], 178, 0.6, T(400)); later(function () { moveTo("tr", SX[w], 204, 0.78, T(250)); }, T(620));
          later(function () { $("trin").innerHTML = '<g class="pop">' + mini9(w.toLowerCase(), 0, 0, 2.1) + "</g>"; puff(SX[w], 150); SFX.chime(); kick6("trb", "hop7", T(900)); }, T(450));
          later(function () { rm("lev"); rm("mow"); $("show").innerHTML = it.b ? pic9("g1a", 196, 306, 0.86, it.a) + pic9("g1b", 414, 306, 0.86, it.b) : pic9("g1a", 300, 306, 0.86, it.a); SFX.pop(); sparkle(300, 250, true); after(); }, T(1050));
        });
      },
      wrong: function (w, after) {
        go(w, function () {
          lit(w, false); $("mud").innerHTML = mudpit9(420); SFX.boing(); moveTo("tr", 420, 306, 0.8, T(420)); cls("trb", "tip9");
          later(function () { SFX.splat(); fx('<g transform="translate(420 290)">' + [-3, -2, -1, 0, 1, 2, 3].map(function (i) { return '<g transform="rotate(' + i * 22 + ')"><g class="spk7 bg7"><circle cy="-10" r="8" fill="#7A4A1A"/></g></g>'; }).join("") + "</g>");
            add('<g id="crn" class="mv" style="transform:translate(420px,-120px)"><path d="M0 -300 V-20" stroke="#1E2A4A" stroke-width="5"/>' + gAt(0, -16, 0.9, frog(0, 0, 1, false)) + '<path d="M0 -14 V6 q0 12 10 12 q10 0 10 -10" stroke="#1E2A4A" stroke-width="5" fill="none" stroke-linecap="round"/></g>'); }, T(430));
          later(function () { moveTo("crn", 420, 232, 0, T(500)); }, T(700));
          later(function () { SFX.squeak(); cls("trb", "tip9", false); moveTo("crn", 420, 120, 0, T(500)); moveTo("tr", 420, 194, 0.8, T(500)); }, T(1300));
          later(function () { moveTo("crn", 476, 214, 0, T(400)); moveTo("tr", 476, 298, 1, T(400)); $("mud").innerHTML = ""; }, T(1850));
          later(function () { moveTo("crn", 476, -140, 0, T(400)); ball(BX, BY, T(250)); var e = document.querySelector('.st10[data-w="' + w + '"]'); if (e) e.classList.add("off6"); after(); }, T(2300));
          later(function () { rm("crn"); }, T(2800));
        });
      } });
    each(document.querySelectorAll(".st10"), function (e) { e.addEventListener("click", function () { S.pick(e.getAttribute("data-w")); }); });
    // the lever follows the finger; let it go near a station
    $("ball").addEventListener("pointerdown", function (e) {
      if (!S.can()) return; e.preventDefault(); var pid = e.pointerId, R = $("sv").getBoundingClientRect(), k = 600 / R.width, x = BX, y = BY, near10 = null;
      function mv(ev) { if (ev.pointerId !== pid) return; x = Math.max(24, Math.min(576, (ev.clientX - R.left) * k)); y = Math.max(70, Math.min(300, (ev.clientY - R.top) * k)); ball(x, y); var n = y < 208 ? (x < 205 ? "Simple" : x < 395 ? "Compound" : "Complex") : null; if (n !== near10) { if (near10) lit(near10, false); near10 = n; if (n) { lit(n, true); SFX.tick(); } } }
      function up(ev) { if (ev.pointerId !== pid) return; window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); if (my !== run) return; if (near10) lit(near10, false); if (near10 && ev.type === "pointerup" && S.can() && !S.gone[near10]) S.pick(near10); else ball(BX, BY, T(250)); }
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    });
    later(function () { SFX.chug(6); moveTo("tr", 476, 298, 0, T(900)); }, 60);
    sayAll((first ? ["i1", "mo1"] : []).concat([it.say[0]]), done9(my, S.open));
  }

  /* ================= game 2: Runaway Wagon ================= */
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, X = [138, 462], tx = [it.l, it.r], col = r % 5, o = it.opts, HX = [-40, 640];
    world(land9({ snow: it.id === "snow" }) + '<g id="hay" class="mv" style="transform:translate(0px,0px)"></g>' + cov10("c0", X[0], tx[0], it.a, 236) + cov10("c1", X[1], tx[1], it.b, 236) + '<g id="hk"></g>' + moCap("mow", 300, 280, 0.62) + '<g id="fx"></g>');
    ban9('Which part can go by itself?');
    panel.innerHTML = taskHTML("Tap the part that <b>can go by itself</b>!", "点出自己能开走的那一半！", body6());
    function open(i, kind) { var e = $("c" + i); if (!e) return; e.outerHTML = tr9("c" + i, kind, X[i], tx[i], i ? it.b : it.a, kind === "W" ? { w: 236, shr: 1 } : { w: 236, c: col, ps: 0.8, fl: i }); puff(X[i], 150); }
    var S = ask6(it, r, false, my, { pre: "rw", opts: o, next: function () { playG2(r + 1, done); },
      right: function (w, after) {
        var i = o.indexOf(w), q = 1 - i; rm("ban"); open(i, "E"); SFX.toot();
        later(function () { if ($("c" + q)) open(q, "W"); SFX.pop(); top7(); }, T(500));
        // the engine runs a little, then comes back for the wagon
        later(function () { SFX.chug(7); tgo("c" + i, i ? 18 : -60, T(550)); }, T(900));
        later(function () { tgo("c" + i, 0, T(600)); }, T(1550));
        later(function () { $("hk").innerHTML = hook9("hkk", 300); SFX.clang(); sparkle(300, 250, true); moveTo("mow", X[q], 172, 0, T(420)); SFX.boing(); }, T(2200));
        later(function () { kick6("mowb", "hop7", T(1200)); SFX.cheer(); after(); }, T(2700));
        // the engine pulls its wagon: to the left, or to the right when the wagon comes first
        function roll(d) { ["c0", "c1", "hkk"].forEach(function (z) { tgo(z, d, T(800)); }); moveTo("mow", X[q] + d, 172, 0, T(800)); }
        later(function () { SFX.chug(7); roll(i ? 16 : -30); }, T(2900)); later(function () { roll(0); }, T(3900));
      },
      wrong: function (w, after) {
        var i = o.indexOf(w), d = i ? 1 : -1; open(i, "W"); SFX.oops(); moveTo("mow", X[i], 172, 0, T(420));
        later(function () { tset("c" + i, "stuck"); SFX.squeak(); }, T(500));
        later(function () { $("hay").innerHTML = hay9(i ? 572 : 28, 290, 1.25); SFX.whoosh(); tgo("c" + i, d * 420, T(800)); moveTo("mow", i ? 560 : 40, 214, 0, T(520)); }, T(1300));
        later(function () { SFX.splat(); puff(i ? 560 : 40, 240); cls("mowb", "dizzy10"); moveTo("mow", i ? 560 : 40, 250, 0, T(200)); }, T(1850));
        later(function () { tset("c" + i, "stuck", false); tgo("c" + i, 0, T(700)); cls("mowb", "dizzy10", false); moveTo("mow", 300, 280, 0, T(500)); $("hay").innerHTML = ""; after(); }, T(2700));
      } });
    each($("tray").querySelectorAll(".card"), function (c) { c.classList.add("long9"); });
    [0, 1].forEach(function (i) { grab6("c" + i, 0, 0, function (x) { return Math.abs(x) > 50; }, S.can, function () { moveTo("c" + i, 0, 0, 0, T(150)); S.pick(o[i]); }); });
    sayAll((first ? ["i2", "mo2"] : []).concat([it.say[0]]), done9(my, S.open));
  }

  /* ================= game 3: Train Factory ================= */
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, opts = shuffle(it.opts.slice()), CX = [104, 300, 496], CY = 86, comp = it.k === "Compound", sp = it.ans.split(" "), jw = comp ? sp[0] : "", rest = comp ? sp.slice(1).join(" ") : it.ans, col = r % 5;
    world('<rect width="600" height="330" fill="#E6ECF5"/><g fill="#CFEBFF" stroke="#8FA3C0" stroke-width="4"><rect x="262" y="124" width="76" height="64" rx="4"/><rect x="418" y="124" width="76" height="64" rx="4"/></g><path d="M0 60 H600" stroke="#F0A000" stroke-width="7"/><rect y="272" width="600" height="58" fill="#B9C4D4"/>' + track9(-10, 610) + ord10(it.k, 300, 29) +
      '<g id="slot"><rect x="356" y="166" width="212" height="112" rx="14" fill="#fff" stroke="#E5533D" stroke-width="4"/>' + tt9("?", 462, 242, 56, "#E5533D", 800) + "</g>" + tr9("en", "E", 132, it.eng, it.a, { c: col, w: 226 }) + '<g id="hk"></g><g id="nw"></g>' + moCap("mow", 300, 300, 0.56) +
      opts.map(function (w, i) { var fs = Math.min(18, 176 / (w.length * 0.52)); return '<g id="cr' + i + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + CX[i] + "px," + CY + 'px)"><g id="cr' + i + 'b"><path d="M0 -26 V-16" stroke="#1E2A4A" stroke-width="4"/><rect x="-96" y="-17" width="192" height="36" rx="7" fill="#F2C48A" stroke="#8A5A20" stroke-width="3.5"/>' + tt9(w, 0, 1 + fs * 0.35, fs.toFixed(1), 0, 700) + "</g></g>"; }).join("") + '<g id="rp"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Read the <b>order</b>. Hook on the <b>right part</b>!", "读订单，挂上对的一节！", body6());
    function carry(i, then) { moveTo("cr" + i, 462, 206, 1.05, T(480)); SFX.whoosh(); later(then, T(520)); }
    var S = ask6(it, r, false, my, { pre: "tf", opts: opts, next: function () { playG3(r + 1, done); },
      right: function (w, after) {
        var i = opts.indexOf(w);
        carry(i, function () {
          rm("cr" + i); rm("slot"); opts.forEach(function (z, j) { if (j !== i) rm("cr" + j); });
          var t = document.querySelector("#en .tbd text"); if (comp && t) t.textContent = it.eng + ",";
          moveTo("mow", 132, 134, 0, T(400)); $("nw").innerHTML = '<g class="pop">' + tr9("nx", comp ? "E" : "W", 466, rest + ".", it.b, { c: (col + 2) % 5, w: 226, shr: comp ? 0 : 1 }) + "</g>"; $("hk").innerHTML = hook9("hkk", 299, jw); top7(); SFX.clang(); sparkle(300, 240, true); puff(462, 150);
          $("rp").innerHTML = rope9("rope", 570); $("rope").classList.add("hint9"); say("pull3");
          var t0 = panel.querySelector(".task"); if (t0) t0.innerHTML = "Now pull the <b>whistle</b>!<small>现在拉汽笛，试一试！</small>";
          var pulled = false;
          function pull() {
            if (pulled || my !== run || locked()) return; pulled = true; stopSay10(); var e = $("rope"); e.classList.remove("hint9"); e.classList.add("pull"); SFX.toot();
            later(function () { SFX.chug(10); ["en", "nx", "hkk"].forEach(function (z) { tgo(z, -26, T(700)); }); moveTo("mow", 106, 134, 0, T(700)); }, T(450));
            later(function () { ["en", "nx", "hkk"].forEach(function (z) { tgo(z, 0, T(700)); }); moveTo("mow", 132, 134, 0, T(700)); kick6("mowb", "hop7", T(1200)); }, T(1200));
            later(function () { SFX.cheer(); burst(210, 110); burst(400, 110); after(); }, T(1950));
          }
          $("rope").addEventListener("pointerdown", function (e) { e.preventDefault(); pull(); }); window.__pull = pull;
        });
      },
      wrong: function (w, after) {
        var i = opts.indexOf(w);
        carry(i, function () { SFX.clang(); tset("en", "stuck"); moveTo("mow", 300, 300, 0, 10); });
        later(function () { SFX.crash(); puff(420, 200); puff(300, 230); cls("cr" + i + "b", "tip9"); moveTo("cr" + i, 430, 304, 1, T(300)); cls("mowb", "dizzy10");
          fx('<g transform="translate(330 250)">' + [-3, -2, -1, 0, 1, 2, 3].map(function (z) { return '<g transform="rotate(' + z * 24 + ')"><g class="spk7 bg7"><circle cy="-10" r="7" fill="#C9D2DE" stroke="#1E2A4A" stroke-width="2.5"/></g></g>'; }).join("") + "</g>"); }, T(1050));
        later(function () { tset("en", "stuck", false); cls("mowb", "dizzy10", false); cls("cr" + i + "b", "tip9", false); moveTo("cr" + i, CX[i], CY, 1, T(450)); var e = $("cr" + i); if (e) e.classList.add("off6"); after(); }, T(2100));
      } });
    each($("tray").querySelectorAll(".card"), function (c) { c.classList.add("long9"); });
    opts.forEach(function (w, i) { grab6("cr" + i, CX[i], CY, function (x, y) { return x > 320 && y > 140; }, S.can, function () { S.pick(w); }); });
    sayAll((first ? ["i3", "mo3"] : []).concat([it.say[0]]), done9(my, S.open));
  }
  function stopSay10() { try { player.pause(); } catch (e) {} }

  /* ================= game 4: Movie Train ================= */
  // first the movie (two pictures, one after the other), then three pieces on three cars; the finished train plays the child's own movie
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, last = r === R4.length - 1, busy = true, over = false, missed = false, gone = {}, put = [null, null, null], order = shuffle([0, 1]), P = [];
    // home places: two long pieces above, two short ones below
    var wd = shuffle(it.opts.slice());
    P = [{ t: it.p[order[0]], long: 1, x: 154, y: 262 }, { t: it.p[order[1]], long: 1, x: 446, y: 262 }, { t: wd[0], x: 226, y: 308 }, { t: wd[1], x: 374, y: 308 }];
    var SL = [{ x: 122, w: 216, long: 1 }, { x: 300, w: 112 }, { x: 478, w: 216, long: 1 }], SY = 200;
    var flash = it.k === "Complex" && 0;
    world('<rect width="600" height="330" fill="#3A2A6B"/><path d="M0 0 H70 Q56 90 0 150Z M600 0 H530 Q544 90 600 150Z" fill="#C23A4B" stroke="#8A1F30" stroke-width="3"/><g id="cin"><rect x="78" y="8" width="444" height="150" rx="12" fill="#1E2A4A" stroke="#FFD84D" stroke-width="5"/><g id="f0"></g><g id="f1"></g></g>' +
      '<g>' + SL.map(function (s, i) { return '<g id="sl' + i + '"><rect x="' + (s.x - s.w / 2) + '" y="' + (SY - 22) + '" width="' + s.w + '" height="44" rx="9" fill="#fff" stroke="' + (s.long ? "#7A4FD8" : "#F0A000") + '" stroke-width="4"/>' + [0.2, 0.8].map(function (k) { return '<circle cx="' + (s.x - s.w / 2 + s.w * k) + '" cy="' + (SY + 27) + '" r="8" fill="#1E2A4A" stroke="#fff" stroke-width="2"/>'; }).join("") + "</g>"; }).join("") + '<path d="M230 200 H244 M356 200 H370" stroke="#fff" stroke-width="6"/><path d="M0 237 H600" stroke="#C9D2DE" stroke-width="4"/></g>' +
      P.map(function (p, i) { var w = p.long ? 210 : 106, fs = Math.min(20, (w - 14) / (p.t.length * 0.53)); return '<g id="pc' + i + '" class="mv tapc drag6" data-w="' + p.t + '" style="transform:translate(' + p.x + "px," + p.y + 'px)"><g id="pc' + i + 'b"><rect x="' + -w / 2 + '" y="-18" width="' + w + '" height="36" rx="9" fill="' + (p.long ? "#D3BDFA" : "#FFD84D") + '" stroke="#1E2A4A" stroke-width="3"/>' + tt9(p.t, 0, fs * 0.35, fs.toFixed(1), 0, 700) + "</g></g>"; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Watch the <b>movie</b>. Build the sentence with <b>three pieces</b>!", "看电影，用三块车厢拼出句子！", '<div class="sent" id="fs"></div><div class="tray" id="tray"></div>');
    function txtline() { $("fs").innerHTML = put.map(function (p) { return p === null ? '<b class="gap">____</b>' : P[p].t; }).join(" "); }
    txtline();
    // both pictures, numbered 1 and 2 in the order they happen in the movie; backwards = 2 first
    // the picture that happens first is number 1: for "because" and "if" that is the second half of the sentence
    var ev = /^(because|when|if)$/.test(it.ans) ? [it.b, it.a] : [it.a, it.b];
    function frame(j, k, n) { var e = $("f" + j); if (e) e.innerHTML = k ? '<g class="pop">' + pic9("mv" + j, j ? 408 : 192, 138, 1.02, k) + '<circle cx="' + (j ? 322 : 106) + '" cy="38" r="15" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3"/>' + tt9(n, j ? 322 : 106, 45, 20, 0, 800) + "</g>" : ""; }
    function movie(back, then) { var a = back ? [ev[1], ev[0]] : ev; frame(0); frame(1); SFX.whir(); later(function () { frame(0, a[0], "1"); SFX.pop(); }, T(500)); later(function () { frame(1, a[1], "2"); SFX.pop(); }, T(1700)); later(then, T(2700)); }
    function can() { return !busy && !over && !locked() && my === run; }
    function cards() { var tr = $("tray"); if (!tr.firstChild) P.forEach(function (p, i) { var c = cardEl(p.t); c.classList.add("long9"); tr.appendChild(c); c.addEventListener("click", function () { tap(i); }); }); each(tr.children, function (c, i) { c.classList.toggle("in10", put.indexOf(i) >= 0); c.classList.toggle("gone", !!gone[P[i].t]); }); }
    function home(i, ms) { moveTo("pc" + i, P[i].x, P[i].y, 0, T(ms || 300)); }
    function place(i, s) { if (put[s] !== null) home(put[s]); var o = put.indexOf(i); if (o >= 0) put[o] = null; put[s] = i; moveTo("pc" + i, SL[s].x, SY, 0, T(250)); SFX.click(); txtline(); cards(); if (put.every(function (x) { return x !== null; })) check(); }
    function tap(i) {
      if (!can() || gone[P[i].t]) return; var o = put.indexOf(i);
      if (o >= 0) { put[o] = null; home(i); txtline(); cards(); return; }
      place(i, P[i].long ? (put[0] === null ? 0 : put[2] === null ? 2 : 0) : 1);
    }
    function drop(i, x, y) {
      if (y > 236) { var o = put.indexOf(i); if (o >= 0) put[o] = null; home(i); txtline(); cards(); return; }
      place(i, P[i].long ? (x < 300 ? 0 : 2) : 1);
    }
    function check() {
      busy = true; var w = P[put[1]].t, ok1 = P[put[0]].t === it.p[0], ok2 = w === it.ans;
      if (ok1 && ok2) {
        over = true; SFX.ding(); good(it.ok[1], it.ok[2]); $("fs").innerHTML = it.p[0] + ' <b class="fixed">' + w + "</b> " + it.p[1]; mark(!missed, rc("mt-" + it.id, it.tag, it.q, it.opts.slice(), it.ans, strip(it.ok[1])));
        P.forEach(function (p, i) { if (put.indexOf(i) < 0) rm("pc" + i); }); SFX.toot(); put.forEach(function (i, k) { later(function () { kick6("pc" + i + "b", "hop7", T(700)); }, T(k * 160)); });
        later(function () { movie(false, function () { SFX.cheer(); confetti(20); sparkle(300, 180, true); add('<g class="pop">' + mini9(it.k.toLowerCase(), 300, 306, 2.1) + "</g>"); if (last) say(it.ok[0], done9(my, function () { finale10(my, done); })); else { say(it.ok[0]); nextBtn(function () { playG4(r + 1, done); }); } }); }, T(500));
        return;
      }
      missed = true; SFX.buzz(); put.forEach(function (i) { kick6("pc" + i + "b", "shk6", T(600)); });
      var n = ok1 ? it.no[w] : D.GEN.ord4;
      if (ok1) gone[w] = 1;
      later(function () { movie(true, function () { SFX.honk(); bad(n[1], n[2]); say(n[0], done9(my, function () { movie(false, function () { put = [null, null, null]; P.forEach(function (p, i) { home(i); if (gone[p.t]) { var e = $("pc" + i); if (e) e.classList.add("off6"); } }); txtline(); cards(); later(function () { busy = false; }, T(300)); }); })); }); }, T(500));
    }
    P.forEach(function (p, i) {
      var g = $("pc" + i);
      g.addEventListener("pointerdown", function (e) {
        if (!can() || gone[p.t]) return; e.preventDefault(); var pid = e.pointerId, R = $("sv").getBoundingClientRect(), k = 600 / R.width, o = put.indexOf(i), bx = o >= 0 ? SL[o].x : p.x, by = o >= 0 ? SY : p.y, sx = e.clientX, sy = e.clientY, x = bx, y = by, moved = false;
        function mv(ev) { if (ev.pointerId !== pid) return; if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return; if (!moved) { moved = true; g.parentNode.insertBefore(g, $("fx")); } x = bx + (ev.clientX - sx) * k; y = by + (ev.clientY - sy) * k; g.style.transition = "none"; g.style.transform = "translate(" + x + "px," + y + "px)"; }
        function up(ev) { if (ev.pointerId !== pid) return; window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); if (my !== run) return; if (!moved) { if (ev.type === "pointerup") tap(i); return; } if (can() && ev.type === "pointerup") drop(i, x, y); else moveTo("pc" + i, bx, by, 0, T(250)); }
        window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
      });
    });
    window.__g4 = function () { return { can: can(), it: it }; };
    cards();
    sayAll((first ? ["i4", "mo4"] : []), done9(my, function () { if (first || r === 0) say("w4"); movie(false, function () { busy = false; }); }));
  }

  /* ---------- the child's own train: a prize after each game ---------- */
  var TOP10 = {
    crown: '<path d="M-26 0 L-30 -30 L-14 -15 L0 -36 L14 -15 L30 -30 L26 0Z" fill="#FFD84D" stroke="#C99A00" stroke-width="3" stroke-linejoin="round"/><circle cy="-9" r="4" fill="#E5533D"/>',
    party: '<path d="M-22 0 L0 -46 L22 0Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="3" stroke-linejoin="round"/><path d="M-13 -18 L8 -28 M-19 -4 L15 -14" stroke="#fff" stroke-width="5"/><circle cy="-48" r="7" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/>',
    flower: '<path d="M0 0 V-18" stroke="#2E8B57" stroke-width="5"/><g fill="#B49AF0" stroke="#7A4FD8" stroke-width="2"><circle cx="0" cy="-42" r="9"/><circle cx="12" cy="-32" r="9"/><circle cx="8" cy="-19" r="9"/><circle cx="-8" cy="-19" r="9"/><circle cx="-12" cy="-32" r="9"/></g><circle cy="-29" r="8" fill="#FFD84D"/>' };
  var FLG10 = { star: ["#2F86D6", function () { return star5(12, "#FFD84D", "#C99A00"); }], heart: ["#FFE0EA", function () { return '<path d="M0 11 C-22 -4 -9 -17 0 -6 C9 -17 22 -4 0 11Z" fill="#E5533D"/>'; }], paw: ["#FFF1B8", function () { return '<g fill="#8A5A20"><ellipse cy="5" rx="9" ry="7"/><circle cx="-10" cy="-4" r="4"/><circle cx="-3" cy="-9" r="4"/><circle cx="5" cy="-9" r="4"/><circle cx="11" cy="-3" r="4"/></g>'; }] };
  var MCH10 = {
    bubbles: '<rect x="-20" y="-20" width="40" height="20" rx="5" fill="#7DBDF2" stroke="#1D5C9A" stroke-width="3"/>' + [[-14, 9], [2, 12], [16, 7]].map(function (b, i) { return '<circle class="rise9" style="animation-delay:' + i * 0.6 + 's" cx="' + b[0] + '" cy="-34" r="' + b[1] + '" fill="#E6F6FF" stroke="#4FA3E8" stroke-width="2.5"/>'; }).join(""),
    balloons: '<path d="M0 0 L-20 -40 M0 0 L2 -52 M0 0 L22 -40" stroke="#5B6B86" stroke-width="2.5"/><g class="bob6"><ellipse cx="-20" cy="-50" rx="12" ry="15" fill="#E5533D"/><ellipse cx="2" cy="-64" rx="12" ry="15" fill="#FFD84D"/><ellipse cx="22" cy="-50" rx="12" ry="15" fill="#2FB36B"/></g>',
    disco: '<path d="M0 0 V-22" stroke="#5B6B86" stroke-width="5"/><circle cy="-38" r="18" fill="#C9D2DE" stroke="#5B6B86" stroke-width="3"/><g class="tw9"><path d="M-10 -46 h7 v7 h-7Z M4 -36 h7 v7 h-7Z" fill="#FF8FB1"/><path d="M2 -50 h7 v7 h-7Z M-9 -34 h7 v7 h-7Z" fill="#FFD84D"/></g>' };
  function deco10(m) {
    var h = ""; if (m.h) h += '<g transform="translate(-38 0)">' + TOP10[m.h] + "</g>"; if (m.m) h += '<g transform="translate(20 0)">' + MCH10[m.m] + "</g>";
    if (m.f) h += '<g transform="translate(68 0)"><path d="M0 0 V-50" stroke="#8A5A20" stroke-width="5"/><path d="M2 -50 H48 L40 -33 L48 -16 H2Z" fill="' + FLG10[m.f][0] + '" stroke="#1E2A4A" stroke-width="2.5" stroke-linejoin="round"/><g transform="translate(22 -33)">' + FLG10[m.f][1]() + "</g></g>"; return h;
  }
  function mine10(cx) { return tr9("mine", "E", cx, "My party train!", "moface", { c: my10.c, w: 226, deco: deco10(my10) }); }
  var PICK10 = [["c", [0, 2, 3, 4], ["red", "green", "purple", "yellow"], "Pick a <b>color</b> for your train!", "给你的火车选一个颜色！"], ["h", ["crown", "party", "flower"], 0, "Pick a <b>hat</b> for your train!", "给火车选一顶帽子！"], ["f", ["star", "heart", "paw"], 0, "Pick a <b>flag</b> for your train!", "给火车选一面旗！"], ["m", ["bubbles", "balloons", "disco"], 0, "Pick a <b>party machine</b>!", "选一台派对机器！"]];
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK10[i], chosen = false; bag.push(i);
    gtitle.innerHTML = "<b>🎁 My train</b><span>我的火车</span>";
    function draw() { world(land9({}) + '<g id="mm">' + mine10(170) + "</g>" + K[1].map(function (v, j) { var n = K[1].length, y = n === 4 ? 62 + j * 66 : 78 + j * 88; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(452 ' + y + ')"><rect x="-92" y="-30" width="184" height="' + (n === 4 ? 56 : 76) + '" rx="14" fill="#fff" stroke="' + (my10[K[0]] === v && chosen ? "#1F9E5A" : "#7A4FD8") + '" stroke-width="' + (my10[K[0]] === v && chosen ? 7 : 3.5) + '"/>' + (i === 0 ? '<rect x="-74" y="-18" width="148" height="32" rx="9" fill="' + TC9[v][0] + '" stroke="#1E2A4A" stroke-width="3"/>' + tt9(K[2][j], 0, 5, 20, v === 4 ? "#1E2A4A" : "#fff", 800) : i === 1 ? gAt(0, 34, 0.98, TOP10[v]) : i === 2 ? gAt(-22, 38, 1.15, '<path d="M0 0 V-50" stroke="#8A5A20" stroke-width="5"/><path d="M2 -50 H48 L40 -33 L48 -16 H2Z" fill="' + FLG10[v][0] + '" stroke="#1E2A4A" stroke-width="2.5"/><g transform="translate(22 -33)">' + FLG10[v][1]() + "</g>") : gAt(0, 40, 0.84, MCH10[v])) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my10[K[0]] = K[1][+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(170, 110, true); tset("mine", "go"); later(function () { tset("mine", "go", false); }, T(1500)); if (!$("nextq")) nextBtn(cb, i < GAMES.length - 1 ? "Next game ▶ <small>下一个游戏</small>" : "Finish ▶ <small>完成</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300);
    panel.innerHTML = '<div class="q"><div class="task">' + K[3] + "<small>" + K[4] + '</small></div><div class="note" id="note">🎁 ' + bag.length + " / " + GAMES.length + "</div></div>";
    say("bag" + i);
  }

  /* ---------- the parade: the child's train brings the whole band to Party Station ---------- */
  function finale10(my, done) {
    var W10 = [[372, 0, 1], [566, 2, 3], [760, 4, 5]], sx = 0.66, py = 104;
    function bush(x) { return '<g transform="translate(' + x + ' 214)"><path d="M0 0 V-40" stroke="#8A5A20" stroke-width="7"/><circle cy="-54" r="24" fill="#2FB36B" stroke="#16733F" stroke-width="3"/></g>'; }
    world('<rect width="600" height="330" fill="#CDEBFF"/><path d="M0 200 Q90 120 190 190 Q290 110 400 186 Q500 124 600 194 V330 H0Z" fill="#A8DE8E"/><path d="M0 222 H600 V330 H0Z" fill="#7CCB6B"/><g class="scr10">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return bush(i * 150 - 150); }).join("") + '</g><g id="stp" class="mv" style="transform:translate(-190px,0px)">' + stat9("fst", "simple", 84, 230, 1.05).replace(">Simple<", ">PARTY!<") + "</g>" + track9(-10, 610).replace(/<g>/, '<g transform="translate(0 6)">') +
      '<g id="par" class="mv" style="transform:translate(620px,0px)"><g transform="translate(0 ' + py + ") scale(" + sx + ')">' + mine10(130) + W10.map(function (q, j) { return '<g transform="translate(' + q[0] + ' 0)">' + [q[1], q[2]].map(function (b, z) { var x = z ? 44 : -44; return '<g id="bp' + b + '" class="bnd9" data-i="' + b + '" transform="translate(' + x + ' 236)"><g class="lamp9"><path d="M0 -108 l-9 -14 h18Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5"/></g><g id="bq' + b + '">' + BAND[b]() + "</g></g>"; }).join("") + '<rect x="-90" y="222" width="180" height="42" rx="8" fill="' + ["#FF8FB1", "#FFD84D", "#7DBDF2"][j] + '" stroke="#1E2A4A" stroke-width="3.5"/>' + '<path d="M-108 262 H-88" stroke="#1E2A4A" stroke-width="7"/><g id="pw' + j + '" class="go">' + whl9(-54, 14, "#fff") + whl9(54, 14, "#fff") + "</g></g>"; }).join("") + "</g></g>" + rope9("rope", 566) + '<g id="fx"></g>');
    ban9("Party Station!"); gtitle.innerHTML = "<b>🎉 The big parade</b><span>火车大游行</span>"; panel.innerHTML = '<div class="q"><div class="task">Pull the <b>whistle</b>! Tap a <b>player</b>!<small>拉汽笛，点乐手！</small></div><div class="note" id="note"></div></div>';
    BX9 = W10.reduce(function (a, q) { return a.concat([(q[0] - 44) * sx, (q[0] + 44) * sx]); }, []);
    SFX.toot(); SFX.chug(14); tset("mine", "go"); later(function () { moveTo("par", 4, 0, 0, T(2200)); }, 60); confetti(40);
    $("rope").addEventListener("pointerdown", function (e) { e.preventDefault(); if (my !== run) return; var q = $("rope"); q.classList.remove("pull"); void q.getBoundingClientRect(); q.classList.add("pull"); SFX.toot(); sparkle(60, 110, true); });
    later(function () { say("fin4", done9(my, function () {
      nextBtn(function () { playG4(R4.length, done); }); var M = music9({ n: 6, end: 64, show: true });
      each(document.querySelectorAll("#par .bnd9"), function (e) { e.style.cursor = "pointer"; e.addEventListener("click", function () { if (my === run && !locked()) M.solo(+e.getAttribute("data-i")); }); });
    })); }, T(2400));
  }
