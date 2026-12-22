  function ban7(html, w) { rm("ban"); var n = html.replace(/<[^>]+>/g, "").length, fs = n > 34 ? 20 : 23, bw = Math.max(240, Math.min(500, n * fs * 0.56 + 44)), x = w || 300; add('<g id="ban"><rect x="' + (x - bw / 2) + '" y="40" width="' + bw + '" height="40" rx="15" fill="#fff" stroke="#7A4FD8" stroke-width="3.5"/><text x="' + x + '" y="68" text-anchor="middle" font-size="' + fs + '" font-weight="600" fill="#1E2A4A" ' + F + ">" + html + "</text></g>"); }
  function top7() { var f = $("fx"); if (f) f.parentNode.appendChild(f); }
  function ban9(html) { ban7(html); var b = $("ban"); if (b) b.setAttribute("transform", "translate(0 -30)"); }
  function moc9(x, y, s) { return gAt(x, y, s, mo(0, 0, 0.82) + '<g class="cak9">' + gAt(0, -80, 0.52, cake6()) + "</g>"); }
  function plank9(x, y, w, t, c) { return '<g transform="translate(' + x + " " + y + ')"><rect x="' + -w / 2 + '" y="-15" width="' + w + '" height="30" rx="7" fill="' + (c || "#D9A066") + '" stroke="#8A5A20" stroke-width="3.5"/><circle cx="' + (-w / 2 + 9) + '" r="3" fill="#5B3A1E"/><circle cx="' + (w / 2 - 9) + '" r="3" fill="#5B3A1E"/>' + txt(0, 7, 21, "#1E2A4A", t) + "</g>"; }
  function post9(x) { return '<rect x="' + (x - 5) + '" y="196" width="10" height="34" fill="#A86F36"/>'; }
  function bubbles9(x, y) { var h = ""; for (var i = 0; i < 6; i++) h += '<circle class="bub9" style="animation-delay:' + i * 0.17 + 's" cx="' + (x + [-172, -154, -138, 138, 154, 172][i]) + '" cy="' + y + '" r="' + (5 + i % 3 * 2) + '" fill="#fff" stroke="#2F87C9" stroke-width="2"/>'; return '<g id="bubs">' + h + "</g>"; }
  function drops9(x, y) { SFX.splash(); fx('<g transform="translate(' + x + " " + y + ')">' + [-3, -2, -1, 0, 1, 2, 3].map(function (i) { return '<g transform="rotate(' + i * 22 + ')"><g class="spk7 bg7"><path d="M0 -12 q8 13 0 18 q-8 -5 0 -18Z" fill="#fff" stroke="#2F87C9" stroke-width="2"/></g></g>'; }).join("") + "</g>"); }
  function done9(my, f) { return function () { if (my === run) f(); }; }

  /* ================= game 1: Wobbly Bridge ================= */
  // the right word closes the gap and Mo carries the cake over, a friend follows; a wrong plank is a seesaw: Mo flies up and the frog saves the cake
  var PAL9 = [["hop7", function () { return frog(0, 0, 0.9, false); }], ["waddle9", function () { return duck(0, 0, 1); }], ["run6", function () { return dog("pl", 0, 0, 0.6); }], ["walk6", function () { return gAt(0, 0, 0.8, kitten("pl", 0, 0, 1)); }]];
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, opts = shuffle(it.opts.slice()), PX = [170, 300, 430], PY = 298, GX = 300, GY9 = 228, M0 = 212, M1 = 392, pal = PAL9[r % 4], col = shuffle(["#FFD84D", "#FFB3C7", "#A9DDF9", "#A8E6B4", "#D3BDFA"]).slice(0, 3);
    world(sea9(244), isle9(118, 222, 230) + isle9(482, 222, 230) + post9(98) + post9(502) + pic9("pa", 98, 188, 0.86, it.a) + pic9("pb", 502, 188, 0.86, it.b) +
      '<g id="slot"><rect x="242" y="214" width="116" height="28" rx="7" fill="#fff" stroke="#E5533D" stroke-width="3.5"/>' + txt(300, 235, 22, "#E5533D", "?") + "</g>" +
      '<g id="pal" class="mv" style="transform:translate(-40px,' + GY9 + 'px)"><g class="' + pal[0] + '">' + pal[1]() + "</g></g>" +
      '<g id="m9" class="mv" style="transform:translate(' + M0 + "px," + (GY9 - 2) + 'px)"><g id="m9b">' + moc9(0, 0, 0.74) + "</g></g>" +
      opts.map(function (w, i) { return '<g id="pk' + i + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + PX[i] + "px," + PY + 'px)"><g id="pk' + i + 'b"><g class="bob6" style="animation-delay:' + i * -0.7 + 's">' + plank9(0, 0, 116, w, col[i]) + "</g></g></g>"; }).join("") + '<g id="fx"></g>');
    ban9(sent6(it));
    panel.innerHTML = taskHTML("Look at the <b>two pictures</b>. Fix the bridge with the <b>right word</b>!", "看两幅图，用正确的词把桥修好！", body6());
    function bobOff(i) { var e = document.querySelector("#pk" + i + " .bob6"); if (e) e.classList.remove("bob6"); }
    var S = ask6(it, r, false, my, { pre: "wb", opts: opts, next: function () { playG1(r + 1, done); },
      right: function (w, after) {
        var i = opts.indexOf(w); bobOff(i); moveTo("pk" + i, GX, GY9, 1.06, T(450)); SFX.whoosh();
        later(function () { rm("slot"); SFX.drum(); sparkle(GX, GY9 - 10, true); ban9(sent6(it, w)); cls("m9b", "walk6"); moveTo("m9", M1, GY9 - 2, 0, T(1300)); }, T(470));
        later(function () { moveTo("pal", M0 + 20, GY9, 0, T(500)); }, T(700));
        later(function () { moveTo("pal", 436, GY9 + 4, 0, T(1000)); if (r % 4 === 0) SFX.boing(); else if (r % 4 === 1) SFX.squeak(); else if (r % 4 === 3) SFX.meow(); }, T(1500));
        later(function () { cls("m9b", "walk6", false); kick6("m9b", "hop7", T(1200)); SFX.chime(); burst(M1 - 30, 150); burst(M1 + 60, 140); after(); }, T(2150));
      },
      wrong: function (w, after) {
        var i = opts.indexOf(w); bobOff(i); moveTo("pk" + i, GX, GY9, 1, T(420)); SFX.whoosh();
        later(function () { cls("m9b", "walk6"); moveTo("m9", GX + 30, GY9 - 14, 0, T(500)); }, T(440));
        later(function () { cls("m9b", "walk6", false); cls("pk" + i + "b", "tip9"); SFX.boing(); moveTo("m9", 268, 96, 0, T(420)); var k = document.querySelector("#m9 .cak9"); if (k) k.style.visibility = "hidden";
          add('<g id="ck9" class="mv" style="transform:translate(330px,150px)">' + gAt(0, 0, 0.42, cake6()) + '</g><g id="fg9" class="mv" style="transform:translate(356px,350px)">' + frog(0, 0, 1.15, false) + "</g>"); moveTo("ck9", 356, 70, 0, T(420)); moveTo("fg9", 356, 296, 0, T(450)); }, T(980));
        later(function () { moveTo("ck9", 356, 252, 0, T(420)); moveTo("m9", M0, GY9 - 2, 0, T(450)); drops9(330, 262); moveTo("pk" + i, GX, 372, 0, T(400)); }, T(1450));
        later(function () { SFX.squeak(); moveTo("ck9", M0, 172, 0, T(500)); }, T(2150));
        later(function () { rm("ck9"); moveTo("fg9", 356, 360, 0, T(400)); var k = document.querySelector("#m9 .cak9"); if (k) k.style.visibility = ""; cls("pk" + i + "b", "tip9", false); moveTo("pk" + i, PX[i], PY, 0, T(400)); var e = $("pk" + i); if (e) e.classList.add("off6"); }, T(2700));
        later(function () { rm("fg9"); after(); }, T(3150));
      } });
    opts.forEach(function (w, i) { grab6("pk" + i, PX[i], PY, near(GX, GY9, 62), S.can, function () { S.pick(w); }); });
    sayAll((first ? ["i1", "mo1"] : []).concat([it.say[0]]), done9(my, S.open));
  }

  /* ================= game 2: Silly Story Machine ================= */
  // the machine plays every ending on its screen, the silly ones, too
  function gear9(x, y, r, c) { var h = ""; for (var i = 0; i < 8; i++) h += '<rect x="-5" y="' + (-r - 7) + '" width="10" height="12" rx="2" transform="rotate(' + i * 45 + ')"/>'; return '<g transform="translate(' + x + " " + y + ')"><g class="gsp" fill="' + c + '">' + h + '<circle r="' + r + '"/><circle r="' + r * 0.4 + '" fill="#fff"/></g></g>'; }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, opts = shuffle(it.opts.slice()), TX = [104, 300, 496], TY = 300, col = shuffle(["#FFD84D", "#FFB3C7", "#A9DDF9", "#A8E6B4", "#D3BDFA"]).slice(0, 3), long = Math.max.apply(null, opts.map(function (w) { return w.length; }));
    function screen(k) { var e = $("scr"); if (e) e.innerHTML = '<g class="pop">' + (k ? pic9("sb", 0, 0, 1.14, k) : "") + "</g>"; }
    world('<rect width="600" height="330" fill="#FFF1D6"/><rect y="262" width="600" height="68" fill="#E9C48C"/>', '<g id="mach"><rect x="10" y="78" width="580" height="186" rx="22" fill="#7A4FD8" stroke="#4E2FA8" stroke-width="5"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<circle class="bulb9" cx="' + (55 + i * 70) + '" cy="88" r="5" fill="#FFD84D"/>'; }).join("") +
      gear9(280, 122, 15, "#FFD84D") + gear9(318, 112, 11, "#FF8FB1") + pic9("sa", 142, 236, 1.14, it.a) +
      '<rect x="350" y="110.6" width="216.6" height="143.6" rx="14" fill="#1E2A4A" stroke="#5B6B86" stroke-width="6"/>' + txt(458, 200, 58, "#FFD84D", "?") + '<g id="scr" transform="translate(458 236)"></g></g>' +
      '<g id="mow7" class="mv" style="transform:translate(0px,0px)"><g id="mowb">' + moM(300, 262, 0.62, true) + "</g></g>" + '<rect x="260" y="146" width="80" height="30" rx="9" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + txt(300, 168, 20, "#1F6FD6", it.w) +
      opts.map(function (w, i) { return '<g id="en' + i + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + TX[i] + "px," + TY + 'px)"><g id="en' + i + 'b"><rect x="-95" y="-20" width="190" height="40" rx="10" fill="' + col[i] + '" stroke="#1E2A4A" stroke-width="3"/>' + txt(0, 6, long > 19 ? 16.5 : 18, "#1E2A4A", w) + "</g></g>"; }).join("") + '<g id="fx"></g>');
    ban9(sent6(it)); var bt = document.querySelector("#ban text"); if (bt && it.s.length < 40) bt.setAttribute("font-size", 21);
    panel.innerHTML = taskHTML("Pick an <b>ending</b>. The machine plays it! Which one <b>makes sense</b>?", "选一个结尾，机器会演出来！哪个才合理？", body6());
    function feed(i, k, then) {
      moveTo("en" + i, 300, 150, 0.3, T(450)); SFX.whoosh();
      later(function () { var e = $("en" + i); if (e) e.style.visibility = "hidden"; cls("mach", "go6"); cls("mach", "shk9"); SFX.whir(); screen(null); }, T(460));
      later(function () { cls("mach", "shk9", false); cls("mach", "go6", false); screen(k); SFX.pop(); then(); }, T(1350));
    }
    var S = ask6(it, r, false, my, { pre: "sm", opts: opts, next: function () { playG2(r + 1, done); },
      right: function (w, after) { feed(opts.indexOf(w), it.vig[w], function () { var l = it.s.replace("___", w); ban9(l.length > 44 ? '<tspan font-size="18">' + l + "</tspan>" : l); SFX.chime(); sparkle(458, 170, true); kick6("mowb", "joy6", T(1500)); later(function () { SFX.cheer(); after(); }, T(700)); }); },
      wrong: function (w, after) {
        var i = opts.indexOf(w); feed(i, it.vig[w], function () { SFX.honk(); kick6("mowb", "spin7m", T(700)); puff(300, 110); later(function () { var e = $("en" + i); if (e) { e.style.visibility = ""; e.classList.add("off6"); } moveTo("en" + i, TX[i], TY, 1, T(350)); after(); }, T(900)); });
      } });
    each($("tray").querySelectorAll(".card"), function (c) { c.classList.add("long9"); });
    opts.forEach(function (w, i) { grab6("en" + i, TX[i], TY, function (x, y) { return y < 250; }, S.can, function () { S.pick(w); }); });
    sayAll((first ? ["i2", "mo2"] : []).concat([it.say[0]]), done9(my, S.open));
  }

  /* ================= game 3: Captain Frog ================= */
  // can it stand alone? the boat floats. If not, it sinks until the right life ring brings a whole sentence
  function sail9(t) {
    var a = t.split(" "), l = [t], best = 99, i, x, y, fs = 21;
    if (t.length > 19) for (i = 1; i < a.length; i++) { x = a.slice(0, i).join(" "); y = a.slice(i).join(" "); if (Math.abs(x.length - y.length) < best) { best = Math.abs(x.length - y.length); l = [x, y]; } }
    return '<path d="M-124 -176 H124 Q134 -132 124 -86 H-124 Q-114 -132 -124 -176Z" fill="#fff" stroke="#5B6B86" stroke-width="4"/>' + l.map(function (z, j) { return txt(0, (l.length > 1 ? -138 : -123) + j * 28, fs, "#1E2A4A", z); }).join("");
  }
  function buoy9(id, x, y, t, c, w) { return '<g id="' + id + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g class="bob6">' + '<rect x="-68" y="-22" width="136" height="44" rx="22" fill="' + c + '" stroke="#1E2A4A" stroke-width="3.5"/>' + txt(0, 8, 23, "#1E2A4A", t) + "</g></g></g>"; }
  function ring9(id, x, y, t, w) { return '<g id="' + id + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g class="bob6"><circle r="28" fill="none" stroke="#1E2A4A" stroke-width="19"/><circle r="28" fill="none" stroke="#E5533D" stroke-width="13"/><path d="M0 -28 A28 28 0 0 1 14 -24 M28 0 A28 28 0 0 1 24 14 M0 28 A28 28 0 0 1 -14 24 M-28 0 A28 28 0 0 1 -24 -14" stroke="#fff" stroke-width="13" fill="none"/><rect x="-100" y="-16" width="200" height="32" rx="9" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + txt(0, 7, 19, "#1E2A4A", t) + "</g></g></g>"; }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, OP = it.opts, BX = 300, BY = 252, busy = true, over = false, missed = false, gone = {}, ph = 1, cur = OP;
    world(sea9(236), palm9(60, 240, 0.9) + isle9(60, 236, 110) + '<g id="boat" class="mv" style="transform:translate(' + BX + "px," + BY + 'px)"><g class="rock9"><path d="M-4 -30 V-186 H4 V-30Z" fill="#8A5A20"/><g id="sail">' + sail9(it.s) + '</g><g id="cap" class="mv" style="transform:translate(-52px,-28px)">' + frog(0, 0, 1.05, false) + gAt(0, -41, 1, '<path d="M-20 4 Q0 -8 20 4 L15 -14 Q0 -24 -15 -14Z" fill="#2B3A66" stroke="#1E2A4A" stroke-width="2"/><circle cy="-8" r="4" fill="#FFD84D"/>') + '</g><path d="M-104 -34 H104 Q94 18 58 24 H-58 Q-94 18 -104 -34Z" fill="#E5533D" stroke="#A32A18" stroke-width="4"/><path d="M-99 -18 H99" stroke="#fff" stroke-width="7"/></g></g>' +
      '<g id="sea3"><rect y="254" width="600" height="76" fill="#3E9BDC"/><g class="wv"><path d="M-40 256 q14 -12 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V272 H-40Z" fill="#5BB4EE"/></g></g>' +
      buoy9("by0", 150, 298, OP[0], "#A8E6B4", OP[0]) + buoy9("by1", 450, 298, OP[1], "#FFB3C7", OP[1]) + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Read the <b>sail</b>. Can it <b>stand alone</b>?", "读船帆上的话。它能单独成句吗？", body6()); $("fs").textContent = it.s;
    var card = rc("cf-" + it.id, it.tag, 'Can this stand alone as a sentence? "' + it.s + '"', ["Yes", "No"], it.half ? "No" : "Yes", it.half ? "它不能单独成句。" + it.full : strip(it.ok[1])), paint = tray6(OP, pick);
    function can() { return !busy && !over && !locked() && my === run; }
    function sink(d, ms) { moveTo("boat", BX, BY + d, 0, ms); }
    function salute() { SFX.honk(); later(SFX.cheer, T(350)); sparkle(BX, 90, true); burst(BX - 150, 120); burst(BX + 150, 120); }
    function fin(k) { over = true; mark(!missed, card); say(k); nextBtn(function () { playG3(r + 1, done); }); }
    function pick(w) {
      if (!can() || gone[w]) return; busy = true;
      if (ph === 2) return throwR(w);
      var i = OP.indexOf(w), e = $("by" + i);
      if (w === it.ans) {
        SFX.ding(); paint(w, "ok"); good(it.ok[1], it.ok[2]); rm("by" + (1 - i)); kick6("by" + i + "b", "hop7", T(900));
        if (!it.half) { later(function () { rm("by" + i); moveTo("boat", BX + 26, BY, 0, T(500)); salute(); }, T(700)); later(function () { moveTo("boat", BX, BY, 0, T(500)); fin(it.ok[0]); }, T(1500)); return; }
        later(function () { rm("by" + i); if (!$("bubs")) add(bubbles9(BX, 250)); sink(86, T(1300)); moveTo("cap", 0, -184, 0, T(1200)); SFX.splash(); later(SFX.oops, T(500)); }, T(700));
        later(function () { say(it.ok[0], done9(my, rings)); }, T(2000));
      } else {
        missed = true; gone[w] = 1; paint(w, "no"); SFX.buzz(); bad(it.no[w][1], it.no[w][2]); kick6("by" + i + "b", "shk6", T(600));
        if (it.half) { add(bubbles9(BX, 250)); sink(40, T(900)); SFX.splash(); } else { SFX.boing(); moveTo("boat", BX, BY - 16, 0, T(260)); later(function () { moveTo("boat", BX, BY, 0, T(260)); }, T(300)); }
        later(function () { if (e) e.classList.add("off6"); say(it.no[w][0], done9(my, function () { busy = false; })); }, T(900));
      }
    }
    function rings() {
      ph = 2; gone = {}; cur = shuffle(it.ring.slice()); add(ring9("rg0", 130, 292, cur[0], cur[0]) + ring9("rg1", 470, 292, cur[1], cur[1])); top7(); SFX.pop();
      $("tray").innerHTML = ""; $("note").innerHTML = ""; $("fs").innerHTML = '<b class="gap">____</b>&nbsp;' + it.s.charAt(0).toLowerCase() + it.s.slice(1); panel.querySelector(".task").innerHTML = "Throw the <b>ring</b> that saves the boat!<small>扔出能救船的救生圈！</small>"; paint = tray6(cur, pick);
      cur.forEach(function (w, i) { grab6("rg" + i, i ? 470 : 130, 292, near(BX, 190, 110), can, function () { pick(w); }); }); busy = false;
    }
    function throwR(w) {
      var i = cur.indexOf(w), hx = i ? 470 : 130; moveTo("rg" + i, BX, 210, 0.8, T(500)); SFX.whoosh();
      if (w === it.ring[0]) {
        over = true; SFX.ding(); paint(w, "ok"); good(it.rok[1], it.rok[2]); $("fs").innerHTML = '<b class="fixed">' + w + "</b>&nbsp;" + it.s.charAt(0).toLowerCase() + it.s.slice(1);
        later(function () { rm("rg" + i); rm("rg" + (1 - i)); rm("bubs"); $("sail").innerHTML = sail9(it.full); sink(0, T(700)); moveTo("cap", -52, -28, 0, T(700)); SFX.splash(); }, T(560));
        later(salute, T(1300)); later(function () { fin(it.rok[0]); }, T(2000));
      } else {
        missed = true; gone[w] = 1; paint(w, "no");
        later(function () { SFX.buzz(); drops9(BX, 250); sink(98, T(200)); moveTo("rg" + i, hx, 292, 1, T(500)); bad(it.rno[1], it.rno[2]); }, T(520));
        later(function () { var e = $("rg" + i); if (e) e.classList.add("off6"); sink(86, T(300)); say(it.rno[0], done9(my, function () { busy = false; })); }, T(1100));
      }
    }
    [0, 1].forEach(function (i) { grab6("by" + i, i ? 450 : 150, 298, near(BX, 190, 110), can, function () { moveTo("by" + i, i ? 450 : 150, 298, 0, T(250)); pick(OP[i]); }); });
    sayAll((first ? ["i3", "mo3"] : []).concat([it.say[0]]), done9(my, function () { busy = false; }));
  }

  /* ================= game 4: Island Band ================= */
  // every right word brings one more player, and the player brings one more part of the music
  var BAND = [
    function () { return frog(0, 0, 1.05, false) + gAt(0, 0, 1, '<rect x="-20" y="-20" width="40" height="22" rx="4" fill="#E5533D" stroke="#A32A18" stroke-width="2.5"/><ellipse cy="-20" rx="20" ry="6" fill="#fff" stroke="#A32A18" stroke-width="2.5"/><path d="M-22 -40 L-6 -22 M22 -40 L6 -22" stroke="#8A5A20" stroke-width="3.5" stroke-linecap="round"/>'); },
    function () { return gAt(20, 0, 1, '<path d="M-3 -100 h6 v40 h-6Z" fill="#5B3A1E"/><path d="M0 -66 q17 2 15 18 q-6 8 2 16 q9 30 -17 32 q-26 -2 -17 -32 q8 -8 2 -16 q-2 -16 15 -18Z" fill="#C87A33" stroke="#7A4A1A" stroke-width="2.5"/><path d="M-3 -94 V-10 M3 -94 V-10" stroke="#fff" stroke-width="1.4"/>') + gAt(-14, 0, 0.62, dog("bd", 0, 0, 1)); },
    function () { return duck(0, 0, 1.15) + gAt(28, -36, 1, '<path d="M-8 -3 H14 L30 -14 V14 L14 3 H-8Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 -3 v-8 M6 -3 v-8" stroke="#C99A00" stroke-width="3"/>'); },
    function () { return gAt(0, 0, 0.95, kitten("bc", 0, 0, 1)) + '<g stroke="#1E2A4A" stroke-width="2"><rect x="-32" y="-18" width="12" height="20" rx="3" fill="#E5533D"/><rect x="-18" y="-17" width="12" height="18" rx="3" fill="#FFB020"/><rect x="-4" y="-16" width="12" height="16" rx="3" fill="#2FB36B"/><rect x="10" y="-15" width="12" height="14" rx="3" fill="#4FA3E8"/><rect x="24" y="-14" width="12" height="12" rx="3" fill="#7A4FD8"/></g>'; },
    function () { return K9("Kim", 0) + gAt(2, -30, 1, '<g transform="rotate(-24)"><rect x="6" y="-4" width="38" height="7" fill="#5B3A1E"/><ellipse cx="-8" rx="15" ry="13" fill="#E0A050" stroke="#7A4A1A" stroke-width="2.5"/><circle cx="-6" r="5" fill="#5B3A1E"/><path d="M-16 -1 H42" stroke="#fff" stroke-width="1.5"/></g>'); },
    function () { return K9("Ben", 0) + [-23, 23].map(function (x, i) { return '<g transform="translate(' + x + ' -46)"><path d="M0 0 V18" stroke="#8A5A20" stroke-width="4.5"/><ellipse cy="-7" rx="9" ry="12" fill="' + (i ? "#7A4FD8" : "#2FB36B") + '" stroke="#1E2A4A" stroke-width="2"/></g>'; }).join(""); }
  ];
  var BX9 = [58, 154, 250, 344, 440, 536];
  function band9(n, y, s) { var h = ""; for (var i = 0; i < 6; i++) h += '<g id="bp' + i + '" class="bnd9" data-i="' + i + '" transform="translate(' + BX9[i] + " " + y + ") scale(" + (s || 0.86) + ')"><g class="lamp9"><path d="M0 -108 l-9 -14 h18Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5"/></g><g id="bq' + i + '">' + (i < n ? BAND[i]() : '<ellipse rx="25" ry="6" fill="#C99A4B"/>' + txt(0, 5, 0, "#fff", "")) + "</g></g>"; return h; }
  function beach9(y) { return sea9(y - 34) + '<path d="M0 ' + (y - 12) + " Q300 " + (y - 38) + " 600 " + (y - 12) + ' V330 H0Z" fill="#F6D58A" stroke="#C99A4B" stroke-width="3"/>'; }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[GAMES.length - 1], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, opts = shuffle(it.opts.slice()), last = r === R4.length - 1, NX = 516, NY = [78, 124, 170], col = shuffle(["#FFD84D", "#FFB3C7", "#A9DDF9", "#A8E6B4", "#D3BDFA"]).slice(0, 3);
    world(beach9(246), band9(r, 316) + pic9("qa", 102, 182, 0.84, it.a) + pic9("qb", 350, 182, 0.84, it.b) + '<g id="slot"><rect x="188" y="120" width="76" height="36" rx="9" fill="#fff" stroke="#E5533D" stroke-width="3.5"/>' + txt(226, 146, 24, "#E5533D", "?") + "</g>" +
      opts.map(function (w, i) { return '<g id="nt' + i + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + NX + "px," + NY[i] + 'px)"><g id="nt' + i + 'b"><rect x="-60" y="-19" width="120" height="38" rx="19" fill="' + col[i] + '" stroke="#1E2A4A" stroke-width="3"/>' + txt(0, 7, 21, "#1E2A4A", w) + "</g></g>"; }).join("") + '<g id="fx"></g>');
    ban9(sent6(it));
    panel.innerHTML = taskHTML("Pick the <b>right word</b>. Bring one more <b>player</b>!", "选对词，请来一位新乐手！", body6());
    var S = ask6(it, r, last, my, { pre: "ib", opts: opts, next: function () { playG4(r + 1, done); },
      right: function (w, after) {
        var i = opts.indexOf(w); moveTo("nt" + i, 226, 138, w.length > 5 ? 0.8 : 0.72, T(450)); SFX.whoosh();
        later(function () { rm("slot"); ban9(sent6(it, w)); sparkle(226, 138, true); SFX.chime(); }, T(470));
        later(function () { var q = $("bq" + r); if (q) q.innerHTML = '<g class="pop">' + BAND[r]() + "</g>"; puff(BX9[r], 280); SFX.pop(); }, T(900));
        later(function () { music9({ n: r + 1, end: FAST ? 2 : 8, then: after }); }, T(1300));
      },
      wrong: function (w, after) {
        var i = opts.indexOf(w); moveTo("nt" + i, 226, 138, 0.72, T(420)); SFX.whoosh();
        later(function () { SFX.honk(); kick6("nt" + i + "b", "shk6", T(500)); for (var j = 0; j < r; j++) kick6("bq" + j, "shk6", T(600)); }, T(440));
        later(function () { var e = $("nt" + i); if (e) e.classList.add("off6"); moveTo("nt" + i, NX, NY[i], 1, T(500)); SFX.boing(); }, T(1000)); later(after, T(1500));
      },
      end: function () { finale9(my, done); } });
    opts.forEach(function (w, i) { grab6("nt" + i, NX, NY[i], near(226, 138, 74), S.can, function () { S.pick(w); }); });
    sayAll((first ? ["i4", "mo4"] : []).concat([it.say[0]]), done9(my, S.open));
  }
  function finale9(my, done) {
    world(beach9(224), palm9(26, 214, 1.2) + palm9(574, 214, 1.2) + [92, 508].map(function (x) { return gAt(x, 118, 1, '<g class="bob6">' + THING.balloon + "</g>"); }).join("") + prof(200, 218, 0.52) + '<rect x="248" y="184" width="104" height="10" rx="4" fill="#D9A066" stroke="#8A5A20" stroke-width="2.5"/><path d="M260 194 V218 M340 194 V218" stroke="#A86F36" stroke-width="7"/>' + gAt(300, 184, 1.05, cake6()) + '<g id="mowb">' + moM(400, 218, 0.66, true) + "</g>" + '<g id="bandg">' + band9(6, 312, 0.95) + '</g><g id="fx"></g>');
    ban9("Party Island!"); SFX.drum(); confetti(40);
    say("fin4", done9(my, function () {
      nextBtn(function () { playG4(R4.length, done); }); var M = music9({ n: 6, end: 64, show: true });
      each(document.querySelectorAll("#bandg .bnd9"), function (e) { e.style.cursor = "pointer"; e.addEventListener("click", function () { if (my === run && !locked()) M.solo(+e.getAttribute("data-i")); }); });
    }));
  }
  /* ---------- the band: an original island tune made in the browser, 120 beats a minute, 8 bars; one part for every player ---------- */
  var PB9 = 0.5, CH9 = [[48, 64, 67, 72], [45, 64, 69, 72], [41, 65, 69, 72], [43, 62, 67, 71], [48, 64, 67, 72], [41, 65, 69, 72], [43, 62, 67, 71], [48, 64, 67, 72]];
  var TUNE9 = [76, 0, 79, 76, 0, 72, 74, 0, 72, 0, 76, 72, 0, 69, 0, 0, 69, 72, 0, 77, 0, 76, 74, 72, 74, 0, 71, 0, 67, 0, 0, 0, 76, 0, 79, 84, 0, 79, 76, 0, 77, 0, 81, 77, 0, 72, 0, 0, 79, 77, 74, 71, 0, 74, 77, 0, 76, 0, 72, 0, 72, 0, 0, 0];
  function mhz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  function tone4(c, out, type, n, t, len, vol) { var o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = mhz(n); o.connect(g); g.connect(out); env(c, g, t, 0.008, vol, len); o.start(t); o.stop(t + len + 0.05); }
  function hit4(c, out, t, type, fq, len, vol) { var n = noise(c, len + 0.05), f = c.createBiquadFilter(), g = c.createGain(); f.type = type; f.frequency.value = fq; n.connect(f); f.connect(g); g.connect(out); env(c, g, t, 0.002, vol, len); n.start(t); }
  var PART9 = [
    function (c, o, t, b) { var h = PB9 / 2, x, g; if (b % 2 === 0) { x = c.createOscillator(); g = c.createGain(); x.frequency.setValueAtTime(150, t); x.frequency.exponentialRampToValueAtTime(48, t + 0.13); x.connect(g); g.connect(o); env(c, g, t, 0.003, 0.6, 0.22); x.start(t); x.stop(t + 0.3); } else hit4(c, o, t, "bandpass", 1700, 0.12, 0.5); if (b % 4 === 3) hit4(c, o, t + h, "bandpass", 900, 0.09, 0.4); },
    function (c, o, t, b) { var k = CH9[Math.floor(b / 4) % 8][0], n = [0, 0, 7, 12][b % 4]; if (b % 4 !== 1) tone4(c, o, "triangle", k + n, t, 0.34, 0.5); if (b % 4 === 1) tone4(c, o, "triangle", k + 7, t + PB9 / 2, 0.22, 0.45); },
    function (c, o, t, b) { [0, 1].forEach(function (i) { var n = TUNE9[(b % 32) * 2 + i]; if (n) { tone4(c, o, "sawtooth", n - 12, t + i * PB9 / 2, 0.2, 0.07); tone4(c, o, "square", n, t + i * PB9 / 2, 0.2, 0.05); } }); },
    function (c, o, t, b) { var k = CH9[Math.floor(b / 4) % 8]; [0, 1].forEach(function (i) { tone4(c, o, "sine", k[1 + (b * 2 + i) % 3] + 12, t + i * PB9 / 2, 0.3, 0.14); }); },
    function (c, o, t, b) { var k = CH9[Math.floor(b / 4) % 8]; [1, 2, 3].forEach(function (i) { tone4(c, o, "triangle", k[i], t + PB9 / 2 + i * 0.012, 0.16, 0.13); }); },
    function (c, o, t, b) { [0, 1, 2, 3].forEach(function (i) { hit4(c, o, t + i * PB9 / 4, "highpass", 6500, 0.05, i % 2 ? 0.09 : 0.2); }); }
  ];
  // through the page's own clock: Pause stops the music, Next ends it. solo(i): that player alone for 8 beats
  function music9(q) {
    var c = ac(), my = run, b = 0, next = 0, out, solo = -1, sEnd = 0, END = q.end, on = true;
    if (!c) { if (q.then) later(q.then, 50); return { solo: function () {} }; }
    out = c.createGain(); out.gain.value = 0.9; out.connect(c.destination); window.__beats = 0; window.__solo = -1;
    function pose(n) {
      for (var i = 0; i < q.n; i++) { cls("bq" + i, "beat9", solo < 0 || solo === i); cls("bp" + i, "solo9", solo === i); }
      if (n % 2 === 0) add('<text class="note4" x="' + (BX9[solo >= 0 ? solo : (n / 2) % q.n] - 8) + '" y="' + (q.show ? 226 : 246) + '" font-size="28" font-weight="900" fill="' + ["#7A4FD8", "#E5533D", "#1F9E5A"][n % 3] + '">' + (n % 4 ? "\u266B" : "\u266A") + "</text>");
      if (q.show && n % 8 === 0) { sparkle([120, 300, 480, 210, 390][(n / 8) % 5], 96, true); if (n % 16 === 0) confetti(24); cls("mowb", "sway7m"); }
    }
    function stop() { on = false; for (var i = 0; i < q.n; i++) { cls("bq" + i, "beat9", false); cls("bp" + i, "solo9", false); } if (q.show) { SFX.cheer(); confetti(50); } if (q.then) q.then(); }
    function tick() {
      if (my !== run) return;
      if (next < c.currentTime + 0.02) next = c.currentTime + 0.1;
      if (solo >= 0 && b >= sEnd) { solo = -1; window.__solo = -1; }
      if (b >= END) { later(stop, 150); return; }
      for (var i = 0; i < q.n; i++) if (solo < 0 || solo === i) PART9[i](c, out, next, b);
      (function (n) { later(function () { window.__beats = n + 1; pose(n); }, Math.max(0, (next - c.currentTime) * 1000)); })(b);
      next += PB9; b++; later(tick, Math.max(20, (next - c.currentTime) * 1000 - 110));
    }
    tick();
    return { solo: function (i) { solo = i; window.__solo = i; sEnd = b + 8; if (END < b + 16) END = b + 16; if (!on) { on = true; tick(); } } };
  }
  window.__v9 = function () { var k = Object.keys(V9), h = ""; k.forEach(function (n, i) { h += '<g transform="translate(' + (105 + (i % 10) * 200) + " " + (118 + Math.floor(i / 10) * 160) + ')">' + pic9("v" + i, 0, 0, 1, n) + txt(0, 34, 15, "#000", n) + "</g>"; }); document.body.innerHTML = '<svg width="1500" height="1400" viewBox="0 0 2000 1866">' + h + "</svg>"; return k.length; };
