  /* ================= the theatre ================= */
  // sent: the banner under the curtain
  function ban7(html, w) { rm("ban"); var n = html.replace(/<[^>]+>/g, "").length, fs = n > 34 ? 20 : 23, bw = Math.max(240, Math.min(500, n * fs * 0.56 + 44)), x = w || 300; add('<g id="ban"><rect x="' + (x - bw / 2) + '" y="40" width="' + bw + '" height="40" rx="15" fill="#fff" stroke="#7A4FD8" stroke-width="3.5"/><text x="' + x + '" y="68" text-anchor="middle" font-size="' + fs + '" font-weight="600" fill="#1E2A4A" ' + F + ">" + html + "</text></g>"); }
  function stage7(html, lamps) { world(theatre(), html + curtainFront() + '<g id="fx"></g>'); if (lamps) lampsOn(lamps); }
  function top7() { var f = $("fx"); if (f) f.parentNode.appendChild(f); }
  function own7(it) { var o = it.own; return o ? '<g transform="translate(' + o[1] + " " + o[2] + ") scale(" + o[3] + ')">' + THING[o[0]] + "</g>" : ""; }
  function crew7() { return prof(54, 320, 0.5) + '<g id="mow7" class="mv" style="transform:translate(0px,0px)"><g id="mowb">' + moM(122, 320, 0.78) + "</g></g>"; }
  function plate7(y, w) { return '<rect x="-31" y="' + (y - 17) + '" width="62" height="25" rx="8" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>' + txt(0, y + 2, 20, "#1E2A4A", w); }
  function hatB(c) { return '<path d="M-26 -4 L-33 -56 H33 L26 -4Z" fill="' + c + '" stroke="#1E2A4A" stroke-width="2.5"/><ellipse cx="0" cy="-57" rx="47" ry="11" fill="' + c + '" stroke="#1E2A4A" stroke-width="2.5"/><ellipse cx="0" cy="-57" rx="31" ry="6" fill="#0F1730"/>'; }
  function star7(id, x, y, w, c, i) { return '<g id="' + id + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + x + "px," + y + 'px)"><g class="bob6" style="animation-delay:' + i * -0.7 + 's">' + star5(41, c, "#1E2A4A") + plate7(6, w) + "</g></g>"; }

  /* ================= game 1: Magic Hats ================= */
  // the picture goes into the hat with the right word and comes out as a show; from a wrong hat the frog jumps out, wearing the hat
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, opts = shuffle(it.opts.slice()), HX = [250, 376, 502], HY = 322, PX = 376, PY = 200, col = shuffle(["#E5533D", "#2F6FD6", "#2FB36B", "#7A4FD8", "#D98A00", "#C23A6B"]).slice(0, 3);
    stage7(crew7() + opts.map(function (w, i) { return '<g id="ht' + i + '" class="mv tapc hat7" data-w="' + w + '" style="transform:translate(' + HX[i] + "px," + HY + 'px)"><g id="ht' + i + 'b">' + hatB(col[i]) + plate7(-24, w) + "</g></g>"; }).join("") +
      '<g id="pc1" class="mv drag6" style="transform:translate(' + PX + "px," + PY + 'px)"><g id="pc1b">' + pic6("p1", 0, 0, 0.86, it) + "</g></g>");
    ban7(sent6(it)); top7();
    panel.innerHTML = taskHTML("Look at the <b>picture</b>. Put it in the hat with the <b>right word</b>!", "看图片，把它放进词语正确的帽子里！", body6());
    var S = ask6(it, r, false, my, { pre: "mh", opts: opts, next: function () { playG1(r + 1, done); },
      right: function (w, after) {
        var i = opts.indexOf(w); moveTo("pc1", HX[i], HY - 66, 0.12, T(550)); SFX.whoosh();
        later(function () { var e = $("pc1"); if (e) e.style.visibility = "hidden"; puff(HX[i], HY - 66); SFX.pop(); kick6("ht" + i + "b", "shk6", T(700)); SFX.drum(); }, T(570));
        later(function () { var e = $("pc1"); if (!e) return; e.style.visibility = ""; puff(HX[i], HY - 80); SFX.chime(); moveTo("pc1", PX, PY, 1, T(550)); ban7(sent6(it, w)); top7(); }, T(1400));
        later(function () { sparkle(PX, PY - 50, true); burst(PX - 110, PY - 50); burst(PX + 110, PY - 50); kick6("mowb", "joy6", T(1200)); after(); }, T(2050));
      },
      wrong: function (w, after) {
        var i = opts.indexOf(w), h = "ht" + i, x2 = HX[i] + (i === 2 ? -60 : 60); moveTo("pc1", HX[i], HY - 66, 0.12, T(550)); SFX.whoosh();
        later(function () {
          var e = $("pc1"), q = $(h); if (e) e.style.visibility = "hidden"; if (q) q.style.visibility = "hidden"; puff(HX[i], HY - 60); SFX.boing();
          add('<g id="gag" class="mv" style="transform:translate(' + HX[i] + "px," + HY + 'px)"><g class="jump6">' + frog(0, 0, 1.15, false) + gAt(0, -38, 0.62, '<g transform="scale(1 -1) translate(0 58)">' + hatB(col[i]) + "</g>") + "</g></g>");
        }, T(570));
        later(function () { moveTo("gag", x2, HY, 0, T(450)); SFX.boing(); }, T(1050));
        later(function () { moveTo("gag", HX[i], HY, 0, T(450)); SFX.boing(); }, T(1600));
        later(function () { rm("gag"); var e = $("pc1"), q = $(h); if (q) { q.style.visibility = ""; q.classList.add("off6"); } puff(HX[i], HY - 50); if (e) { e.style.visibility = ""; moveTo("pc1", PX, PY, 1, T(450)); } }, T(2150));
        later(after, T(2600));
      } });
    opts.forEach(function (w, i) { var h = $("ht" + i); h.addEventListener("click", function () { S.pick(w); }); });
    // drag the picture onto a hat
    var hit = -1;
    grab6("pc1", PX, PY, function (x, y) { hit = -1; if (y > PY + 26) HX.forEach(function (a, i) { if (Math.abs(x - a) < 63) hit = i; }); return hit >= 0; }, S.can, function () { if (hit >= 0) { var w = opts[hit]; hit = -1; var e = $("ht" + opts.indexOf(w)); if (e.classList.contains("off6")) moveTo("pc1", PX, PY, 1, T(300)); else S.pick(w); } });
    sayAll((first ? ["i1", "mo1"] : []).concat([it.say[0]]), function () { if (my === run) S.open(); });
  }

  /* ================= game 2: Bubble Rescue ================= */
  // the right word pops the bubble and the thing drops to its owner, who uses it; off a wrong one the bubble bounces and bumps Mo
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, opts = shuffle(it.opts.slice()), OX = /:2/.test(it.who) ? 494 : 486, OY = 306, OS = /:2/.test(it.who) ? 1.14 : 1.32, BX = 330, BY = 148, SX = [206, 285, 364], SY = 268, o = it.own, col = shuffle(["#FFD84D", "#FF8FB1", "#8FC7F5", "#8EDB9E", "#C3A6F5"]).slice(0, 3);
    stage7(crew7() + '<g id="ow2"><g id="ow2b">' + gAt(OX, OY, OS, figs({ who: it.who, act: it.act })) + "</g></g>" + opts.map(function (w, i) { return star7("st" + i, SX[i], SY, w, col[i], i); }).join("") +
      '<g id="bb2" class="mv" style="transform:translate(' + BX + "px," + BY + 'px)"><g class="bob6"><g id="bbl2"><circle r="50" fill="#DDF1FF" stroke="#5BB4EE" stroke-width="4"/><path d="M-34 -18 Q-28 -34 -12 -39" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="32" cy="24" r="5" fill="#fff"/></g></g></g>' +
      '<g id="th2" class="mv" style="transform:translate(' + BX + "px," + BY + 'px) scale(1.2)"><g id="th2b" class="bob6">' + THING[o[0]] + "</g></g>");
    ban7(sent6(it)); top7();
    panel.innerHTML = taskHTML("Who is the <b>owner</b>? Pop the bubble with the right word!", "主人是谁？用正确的词戳破泡泡！", body6());
    var S = ask6(it, r, false, my, { pre: "br", opts: opts, next: function () { playG2(r + 1, done); },
      right: function (w, after) {
        var i = opts.indexOf(w); moveTo("st" + i, BX, BY, 0.5, T(450)); SFX.whoosh();
        later(function () { rm("st" + i); rm("bb2"); SFX.pop(); SFX.splash(); sparkle(BX, BY, true); puff(BX, BY); cls("th2b", "bob6", false); ban7(sent6(it, w)); top7(); }, T(470));
        later(function () { moveTo("th2", OX + o[1] * OS, OY + o[2] * OS, o[3] * OS, T(700)); SFX.whoosh(); }, T(850));
        later(function () { SFX.chime(); kick6("ow2b", "hop7", T(1500)); burst(OX - 70, 190); burst(OX + 66, 170); if (/apple|bone|bowl/.test(o[0])) SFX.chomp(); else if (o[0] === "drum") SFX.drum(); else if (o[0] === "ball") SFX.boing(); after(); }, T(1600));
        // the owner uses it: the ball is kicked up, the kite rises
        later(function () { var up = { kite: [10, -34], ball: [16, -56], balloon: [0, -10] }[o[0]]; if (!up) return; moveTo("th2", OX + (o[1] + (it.who === "cat:2" ? 0 : up[0])) * OS - (o[0] === "kite" || it.who === "cat:2" ? 0 : 10), Math.max(118, OY + (o[2] + up[1]) * OS), o[3] * OS, T(500)); if (o[0] === "ball") later(function () { moveTo("th2", OX + o[1] * OS, OY + o[2] * OS, o[3] * OS, T(500)); SFX.boing(); }, T(520)); }, T(1700));
      },
      wrong: function (w, after) {
        var i = opts.indexOf(w); moveTo("st" + i, BX - 34, BY + 26, 0.6, T(420)); SFX.whoosh();
        later(function () { SFX.boing(); moveTo("st" + i, SX[i], SY, 1, T(450)); var e = $("st" + i); if (e) e.classList.add("off6"); moveTo("bb2", 150, 200, 0, T(480)); moveTo("th2", 150, 200, 1.2, T(480)); }, T(440));
        later(function () { SFX.squeak(); burst(138, 226, "#FF8A6A"); moveTo("mow7", -14, 0, 0, T(160)); kick6("mowb", "spin7m", T(700)); moveTo("bb2", BX, BY, 0, T(650)); moveTo("th2", BX, BY, 1.2, T(650)); }, T(950));
        later(function () { moveTo("mow7", 0, 0, 0, T(250)); after(); }, T(1750));
      } });
    opts.forEach(function (w, i) { grab6("st" + i, SX[i], SY, near(BX, BY, 72), S.can, function () { S.pick(w); }); });
    sayAll((first ? ["i2", "mo2"] : []).concat([it.say[0]]), function () { if (my === run) S.open(); });
  }

  /* ================= game 3: Flashlight Search ================= */
  // the stage is dark; the child moves the light, finds the three groups and taps the one the sentence is about
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, opts = shuffle(it.opts.slice()), GX = [136, 304, 474], GY3 = 252, L = [222, 300], seen = {}, on = false, over = false, busy = true, missed = false, gone = {};
    function pw(s) { return s.replace(/^(\w+)/, '<tspan fill="#7A4FD8">$1</tspan>'); }
    stage7(opts.map(function (k, i) { return '<g id="gp' + i + '" class="gp7" data-w="' + k + '"><g id="gp' + i + 'b">' + gAt(GX[i], GY3, /:3/.test(k) ? 0.94 : 1.12, figs({ who: k, act: it.act, prop: it.prop })) + "</g></g>"; }).join("") +
      '<defs><mask id="mk3" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="330"><rect width="600" height="330" fill="#fff"/><circle id="mc3" cx="222" cy="300" r="86" fill="#000"/></mask></defs><g id="dark3"><rect y="32" width="600" height="298" fill="#1B2547" mask="url(#mk3)"/></g><circle id="ring3" cx="222" cy="300" r="86" fill="none" stroke="#FFD84D" stroke-width="5"/>' +
      GX.map(function (x, i) { return '<g id="q3' + i + '">' + gAt(x, 180, 1, '<g class="bob6">' + txt(0, 0, 40, "#FFD84D", "?") + "</g>") + "</g>"; }).join("") +
      prof(34, 326, 0.4) + '<g id="mowb">' + moM(92, 326, 0.6, true) + '</g><g id="tor3">' + torchAt(L) + "</g>");
    ban7(pw(it.s)); top7();
    panel.innerHTML = taskHTML("Listen. Move the <b>flashlight</b>. Find who it is, then <b>tap</b> the picture!", "听一听，移动手电筒，找到了就点一下！", '<div class="sent" id="fs">' + it.s.replace(/^(\w+)/, '<b class="gap">$1</b>') + "</div>");
    var card = rc("fs-" + it.id, it.tag, 'Who is it? "' + it.s + '"', it.opts.map(name3), name3(it.ans), strip(it.ok[1]));
    function light(x, y) { L = [Math.max(20, Math.min(580, x)), Math.max(60, Math.min(312, y))]; ["mc3", "ring3"].forEach(function (k) { var c = $(k); if (c) { c.setAttribute("cx", L[0]); c.setAttribute("cy", L[1]); } }); var t = $("tor3"); if (t) t.innerHTML = torchAt(L); look(); }
    function at3() { var b = -1; GX.forEach(function (x, i) { if (Math.abs(L[0] - x) < 72 && Math.abs(L[1] - 212) < 84) b = i; }); return b; }
    function look() { var i = at3(); if (i >= 0 && !seen[i]) { seen[i] = 1; rm("q3" + i); SFX.tap(); } }
    function pick(i) {
      var w = opts[i]; if (busy || over || locked() || my !== run || gone[w]) return; busy = true;
      if (w === it.ans) {
        over = true; SFX.ding(); mark(!missed, card); good(it.ok[1], it.ok[2]); rm("dark3"); rm("ring3"); rm("tor3"); [0, 1, 2].forEach(function (j) { rm("q3" + j); if (j !== i) { var e = $("gp" + j); if (e) e.classList.add("off6"); } });
        SFX.click(); sparkle(GX[i], 200, true); kick6("gp" + i + "b", "hop7", T(1600)); later(SFX.cheer, T(200)); burst(GX[i] - 64, 170); burst(GX[i] + 64, 170); kick6("mowb", "joy6", T(1500));
        later(function () { say(it.ok[0]); nextBtn(function () { playG3(r + 1, done); }); }, T(900));
      } else {
        missed = true; gone[w] = 1; SFX.buzz(); bad(it.no[w][1], it.no[w][2]); var e = $("gp" + i); kick6("gp" + i + "b", "shk6", T(600));
        later(function () { if (e) e.classList.add("off6"); say(it.no[w][0], function () { if (my === run) busy = false; }); }, T(600));
      }
    }
    var sv = $("sv"); sv.style.touchAction = "none"; sv.style.cursor = "pointer";
    function pt(e) { var b = sv.getBoundingClientRect(), k = 600 / b.width; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; }
    function can() { return !over && !locked() && my === run; }
    var was = -1, x0 = 0, y0 = 0;
    sv.addEventListener("pointerdown", function (e) { if (!can()) return; e.preventDefault(); was = at3(); x0 = e.clientX; y0 = e.clientY; on = true; try { sv.setPointerCapture(e.pointerId); } catch (x) {} if (was < 0 || e.pointerType !== "mouse") { var p = pt(e); if (e.pointerType !== "mouse" && was >= 0 && Math.abs(p[0] - GX[was]) < 80) return; light(p[0], p[1] - (e.pointerType === "mouse" ? 0 : 20)); } });
    sv.addEventListener("pointermove", function (e) { if (!can() || (!on && e.pointerType !== "mouse")) return; if (on && was >= 0 && Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) < 9) return; var p = pt(e); light(p[0], p[1] - (e.pointerType === "mouse" ? 0 : 20)); });
    sv.addEventListener("pointerup", function (e) { on = false; if (!can()) return; var i = at3(), p = pt(e); if (i >= 0 && i === was && Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) < 9 && Math.abs(p[0] - GX[i]) < 90) pick(i); });
    sv.addEventListener("pointercancel", function () { on = false; });
    sayAll((first ? ["i3", "mo3"] : []).concat([it.say[0]]), function () { if (my === run) busy = false; });
  }
  // the flashlight sits on the edge of its light and always stays on the stage
  function torchAt(L) { var dy = Math.max(-40, Math.min(82, 296 - L[1])), dx = Math.sqrt(122 * 122 - dy * dy) * (L[0] > 460 ? -1 : 1); return '<g transform="translate(' + (L[0] + dx).toFixed(1) + " " + (L[1] + dy).toFixed(1) + ") rotate(" + (Math.atan2(dy, dx) * 180 / Math.PI - 90 + 42).toFixed(1) + ')">' + torch7() + "</g>"; }
  function torch7() { return '<g transform="rotate(-42)"><path d="M-15 -26 H15 L9 -8 H-9Z" fill="#FFB020" stroke="#1E2A4A" stroke-width="2.5"/><rect x="-9" y="-8" width="18" height="40" rx="5" fill="#E5533D" stroke="#1E2A4A" stroke-width="2.5"/><circle cy="6" r="4" fill="#fff"/></g>'; }
  function name3(w) { var a = w.split(":"); return a[1] ? ["", "one ", "two ", "three "][+a[1]] + a[0] + (+a[1] > 1 ? "s" : "") : w.replace("+", " and "); }

  /* ================= game 4: the Big Show ================= */
  // a right ticket sends the act to its window on the show board; with six acts on the board the show starts
  var CX4 = [378, 450, 522], CY4 = [150, 212];
  function cell4(i, it) { var x = CX4[i % 3], y = CY4[Math.floor(i / 3)]; return '<g id="ce' + i + '">' + (it ? '<g class="pop">' + pic6("c4" + i, x, y, 0.36, it) + "</g>" : '<rect x="' + (x - 34) + '" y="' + (y - 40) + '" width="68" height="46" rx="6" fill="#fff" stroke="#B9A3EE" stroke-width="3"/>' + txt(x, y - 8, 24, "#7A4FD8", i + 1)) + "</g>"; }
  function tick4(id, x, y, w, c) { return '<g id="' + id + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><path d="M-54 -23 H54 V-8 A8 8 0 0 0 54 8 V23 H-54 V8 A8 8 0 0 0 -54 -8Z" fill="' + c + '" stroke="#1E2A4A" stroke-width="3"/><rect x="-38" y="-16" width="76" height="32" rx="7" fill="#fff"/>' + txt(0, 8, 23, "#1E2A4A", w) + "</g></g>"; }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, opts = shuffle(it.opts.slice()), last = r === R4.length - 1, X6 = [262, 384, 506], Y6 = 292, col = shuffle(["#FFD84D", "#FF8FB1", "#8FC7F5", "#8EDB9E"]).slice(0, 3), h = "", i;
    for (i = 0; i < R4.length; i++) h += cell4(i, i < r ? R4[i] : null);
    stage7(crew7() + '<rect x="335" y="92" width="230" height="134" rx="12" fill="#ECE3FF" stroke="#7A4FD8" stroke-width="4"/>' + h + '<g id="pw4" class="mv" style="transform:translate(232px,210px)"><g id="pw4b">' + pic6("p4", 0, 0, 0.94, it) + "</g></g>" + opts.map(function (w, j) { return tick4("tk" + j, X6[j], Y6, w, col[j]); }).join(""), r);
    ban7(sent6(it)); top7();
    panel.innerHTML = taskHTML("Look at the <b>act</b>. Pick the ticket with the <b>right word</b>!", "看看节目，选出词语正确的门票！", body6());
    var S = ask6(it, r, last, my, { pre: "bg", opts: opts, next: function () { playG4(r + 1, done); },
      right: function (w, after) {
        var j = opts.indexOf(w); moveTo("tk" + j, 300, 60, 0.6, T(450)); SFX.whoosh();
        later(function () { rm("tk" + j); ban7(sent6(it, w)); top7(); sparkle(300, 60, true); SFX.chime(); kick6("pw4b", "hop7", T(800)); }, T(470));
        later(function () { moveTo("pw4", CX4[r % 3], CY4[Math.floor(r / 3)], 0.37, T(650)); SFX.whoosh(); }, T(1300));
        later(function () { rm("pw4"); var c = $("ce" + r); if (c) c.innerHTML = cell4(r, it).replace(/^<g[^>]*>|<\/g>$/g, ""); lampsOn(r + 1); SFX.cheer(); burst(CX4[r % 3], CY4[Math.floor(r / 3)] - 20); after(); }, T(2000));
      },
      wrong: function (w, after) {
        var j = opts.indexOf(w); moveTo("tk" + j, 300, 60, 0.6, T(420)); SFX.whoosh();
        later(function () { SFX.honk(); kick6("tk" + j + "b", "shk6", T(500)); kick6("pw4b", "shk6", T(600)); }, T(440));
        later(function () { var e = $("tk" + j); if (e) e.classList.add("off6"); moveTo("tk" + j, X6[j], Y6, 1, T(500)); SFX.boing(); }, T(1000));
        later(after, T(1500));
      },
      end: function () { finale7(my, done); } });
    opts.forEach(function (w, j) { grab6("tk" + j, X6[j], Y6, function (x, y) { return y < 235; }, S.can, function () { S.pick(w); }); });
    sayAll((first ? ["i4", "mo4"] : []).concat([it.say[0]]), function () { if (my === run) S.open(); });
  }
  // the show: the curtain opens and all six acts perform to the music
  var SPOT = { a: [252, 196, 0.98], f: [384, 196, 0.94], e: [484, 198, 0.9], b: [232, 316, 1.08], d: [366, 316, 1.1], c: [498, 316, 1.15] };
  function finale7(my, done) {
    var h = '<rect x="196" y="198" width="372" height="22" rx="5" fill="#7A4FD8" stroke="#4E2FA8" stroke-width="3"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return '<circle class="bulb7" cx="' + (216 + i * 41) + '" cy="209" r="6" fill="#FFD84D"/>'; }).join("");
    ["a", "f", "e", "b", "d", "c"].forEach(function (k) { var it = R4.filter(function (z) { return z.k === k; })[0], p = SPOT[k]; if (it) h += '<g class="act7" id="ac_' + k + '">' + gAt(p[0], p[1], p[2], figs(it)) + "</g>"; });
    stage7(h + crew7() + '<g id="cl" class="mv" style="transform:translate(0px,0px)"><rect x="20" y="10" width="282" height="320" fill="#D8344A"/><path d="M70 10 V330 M130 10 V330 M190 10 V330 M250 10 V330" stroke="#9E1F33" stroke-width="4"/></g><g id="cr" class="mv" style="transform:translate(0px,0px)"><rect x="300" y="10" width="282" height="320" fill="#D8344A"/><path d="M350 10 V330 M410 10 V330 M470 10 V330 M530 10 V330" stroke="#9E1F33" stroke-width="4"/></g>', 5);
    var sv = $("sv"), m = $("prof"); if (m) sv.appendChild(m); m = $("mow7"); if (m) sv.appendChild(m); SFX.drum();
    ban7("Mo's Big Show!"); top7();
    say("fin4", function () {
      if (my !== run) return; moveTo("cl", -300, 0, 0, T(1200)); moveTo("cr", 300, 0, 0, T(1200)); SFX.cheer(); later(function () { rm("cl"); rm("cr"); confetti(50); sparkle(300, 130, true); }, T(1300));
      later(function () { showMusic(); }, T(700)); nextBtn(function () { playG4(R4.length, done); });
    });
  }
  /* ---------- the show music: an original circus march made in the browser, 132 beats a minute, 16 bars of 4 ---------- */
  var PB = 60 / 132, CHD = [[41, 60, 65, 69], [36, 60, 64, 70], [36, 58, 64, 67], [41, 60, 65, 69], [46, 62, 65, 70], [41, 60, 65, 69], [43, 59, 65, 67], [36, 58, 64, 70]];
  var LEAD7 = [77, 0, 81, 79, 77, 72, 69, 72, 70, 0, 76, 74, 72, 0, 70, 0, 79, 78, 79, 82, 79, 76, 72, 76, 77, 0, 81, 0, 77, 0, 72, 0, 74, 0, 82, 81, 79, 77, 74, 77, 81, 0, 77, 0, 72, 74, 77, 81, 83, 81, 79, 77, 74, 0, 79, 0, 84, 82, 79, 76, 77, 0, 77, 0];
  function mhz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  function tone4(c, out, type, n, t, len, vol) { var o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = mhz(n); o.connect(g); g.connect(out); env(c, g, t, 0.008, vol, len); o.start(t); o.stop(t + len + 0.05); }
  function hit4(c, out, t, type, fq, len, vol) { var n = noise(c, len + 0.05), f = c.createBiquadFilter(), g = c.createGain(); f.type = type; f.frequency.value = fq; n.connect(f); f.connect(g); g.connect(out); env(c, g, t, 0.002, vol, len); n.start(t); }
  // beat b: oom (bass and drum) on 1 and 3, pah (chord and snare) on 2 and 4, the tune in eighths; higher the second time
  function beat7(c, out, t, b) {
    var ch = CHD[Math.floor(b / 4) % 8], h = PB / 2, k = (b % 32) * 2, up = b >= 32 ? 12 : 0, o, g;
    if (b % 2 === 0) { o = c.createOscillator(); g = c.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.12); o.connect(g); g.connect(out); env(c, g, t, 0.003, 0.55, 0.2); o.start(t); o.stop(t + 0.3); tone4(c, out, "triangle", ch[0] + (b % 4 ? 7 : 0), t, 0.26, 0.4); }
    else { hit4(c, out, t, "bandpass", 1900, 0.1, 0.4); [1, 2, 3].forEach(function (i) { tone4(c, out, "sawtooth", ch[i], t, 0.12, 0.045); }); }
    hit4(c, out, t + h, "highpass", 7500, 0.04, 0.13);
    if (b % 32 === 0) hit4(c, out, t, "highpass", 4500, 0.8, 0.22);
    [0, 1].forEach(function (i) { var n = LEAD7[k + i]; if (n) { tone4(c, out, "square", n, t + i * h, 0.17, 0.07); if (up) tone4(c, out, "sine", n + 12, t + i * h, 0.15, 0.06); } });
  }
  // through the page's own clock: Pause stops the music, Next ends it. Every 8 beats another act steps forward.
  function showMusic() {
    var c = ac(), my = run, b = 0, next = 0, END = 64, out, ord = ["a", "b", "f", "c", "e", "d"], cols = ["#FFD84D", "#FF8FB1", "#5BC8F5", "#7ED957"]; if (!c) return;
    out = c.createGain(); out.gain.value = 0.95; out.connect(c.destination); window.__beats = 0;
    function tick() {
      if (my !== run) return;
      if (next < c.currentTime + 0.02) next = c.currentTime + 0.1;
      if (b === END) { [53, 60, 65, 69, 77, 81].forEach(function (n) { tone4(c, out, "triangle", n, next, 1, 0.15); }); hit4(c, out, next, "highpass", 5000, 0.8, 0.22); later(function () { each(document.querySelectorAll(".act7"), function (e) { e.setAttribute("class", "act7 bow7"); }); SFX.cheer(); confetti(50); }, 150); return; }
      beat7(c, out, next, b); var n = b;
      later(function () {
        window.__beats = n + 1; each(document.querySelectorAll(".bulb7"), function (e, i) { e.setAttribute("fill", cols[(i + n) % 4]); });
        if (n % 8 === 0) ord.forEach(function (k, i) { cls("ac_" + k, "beat7", n >= 48 || i === (n / 8) % 6); });
        if (n % 8 === 0) { cls("mowb", "sway7m"); if (n < 48) { var p = SPOT[ord[n / 8]]; sparkle(p[0], p[1] - 70, true); } }
        if (n % 4 === 0) add('<text class="note4" x="' + (200 + (n * 37) % 360) + '" y="190" font-size="30" font-weight="900" fill="' + ["#7A4FD8", "#E5533D", "#1F9E5A"][n % 3] + '">' + (n % 8 ? "\u266B" : "\u266A") + "</text>");
      }, Math.max(0, (next - c.currentTime) * 1000));
      next += PB; b++; later(tick, Math.max(20, (next - c.currentTime) * 1000 - 110));
    }
    tick();
  }
