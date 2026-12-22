  /* ===================== The Movie House games: capital letters in titles ===================== */
  SFX.zap = function () { var c = ac(); if (!c) return; [0, 0.07, 0.15].forEach(function (d, i) { hit4(c, c.destination, c.currentTime + d, "highpass", [3000, 5200, 2400][i], 0.09, 0.32); }); };
  SFX.crash = function () { var c = ac(); if (!c) return; [0, 0.09, 0.2, 0.34].forEach(function (d, i) { hit4(c, c.destination, c.currentTime + d, i % 2 ? "highpass" : "bandpass", [700, 2600, 480, 3600][i], 0.22, 0.4); }); };
  SFX.fanfare = function () { [523, 523, 523, 698, 880].forEach(function (f, i) { beepX(f, [0, 0.14, 0.28, 0.42, 0.7][i], i > 2 ? 0.3 : 0.12); }); };
  // pictures that only the games use
  V9.puthat = ["room", function () { return K9("Ben", 0) + '<g class="bob6"><g transform="translate(0 -62) scale(.62)">' + hatc9("#4FA3E8", "#2F6FD6").replace("translate(0 -14)", "translate(0 0)") + "</g></g>"; }];
  V9.miadrum = ["room", function () { return K9("Mia", -22, null, "bob6") + thg("drum", 34, -22, 1.3, "shk9"); }];
  V9.fishbowl = ["room", function () { return '<path d="M-50 -12 H50 M-42 -12 V0 M42 -12 V0" stroke="#8A5A20" stroke-width="6"/><circle cy="-52" r="40" fill="#CFEFFF" stroke="#5B6B86" stroke-width="3.5"/><path d="M-36 -64 Q0 -74 36 -64 A40 40 0 0 1 0 -13 A40 40 0 0 1 -36 -64Z" fill="#7CC8F2"/><g class="bob6"><path d="M-20 -44 q18 -20 40 0 q-22 20 -40 0Z M-17 -44 l-14 -12 v24Z" fill="#FF8A3C" stroke="#C2540A" stroke-width="2.5"/><circle cx="9" cy="-47" r="3" fill="#1E2A4A"/></g><circle class="flt" cx="26" cy="-56" r="3.5" fill="#fff"/>'; }];
  function mow11(x, y, s) { return '<g id="mow" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="mowb">' + mou10(s || 0.6) + "</g></g>"; }
  function paper11(txt) { return '<div class="sent" id="fs">' + (txt || "") + "</div>"; }
  function show11(ws, i) { return ws.map(function (w, j) { return j === i ? '<b class="fixed">' + w + "</b>" : w; }).join(" "); }
  function face11(ws, i) { return want10(ws, i).big ? "star" : "help"; }
  // the film starts: a screen with curtains comes down over the door
  function film11(k, x, y, s) { add('<g class="pop">' + screen10("scr", x, y, s, k) + "</g>"); top7(); later(function () { open10("scr"); SFX.whir(); }, T(500)); }
  function top7() { var f = $("fx"); if (f) f.parentNode.appendChild(f); }

  /* ================= game 1: Light Up the Sign (also used for the child's own movie) ================= */
  // o = { ws (small letters), title, no: [line per word] }; own(right) runs when the lever is pulled and every word is right
  function sign11(o, my, right) {
    var ws = o.ws, L = lay10(ws, 300, 88, 492, 33, 10), two = L[0].y !== L[ws.length - 1].y; if (two) L = lay10(ws, 300, 82, 400, 30, 10, 1.75); // two lines: a taller sign
    var st = ws.map(low10), S = { busy: true, over: false, missed: false };
    world(street10() + marq10("mq", 34, two ? 6 : 28, 532, two ? 152 : 122) + '<g id="wds">' + row10("tw", ws, L, "", "tapc") + "</g>" + mow11(168, 300, 0.62) + '<g id="lvw" class="tapc">' + lever10("lev", 446, 270).replace('class="lvr10"', 'class="lvr10 hint"').replace("translate(446 270)", "translate(446 270) scale(1.25)") + '<rect x="404" y="176" width="84" height="122" fill="#fff" fill-opacity="0"/></g><g id="fx"></g>');
    S.can = function () { return !S.busy && !S.over && !locked() && my === run; };
    S.state = function () { return st; };
    function line() { var f = $("fs"); if (f) f.textContent = st.join(" "); }
    line();
    ws.forEach(function (w, i) { $("tw" + i).addEventListener("click", function () { if (!S.can()) return; st[i] = st[i] === low10(w) ? cap10(w) : low10(w); wset10("tw" + i, st[i], L[i], "", "grw10"); SFX.click(); line(); }); });
    $("lvw").addEventListener("click", function () {
      if (!S.can()) return; S.busy = true; cls("lev", "hint", false); cls("lev", "dwn"); SFX.clang(); SFX.zap();
      var wrong = []; ws.forEach(function (w, i) { if (st[i] !== want10(ws, i).t) wrong.push(i); });
      if (!wrong.length) {
        S.over = true; SFX.ding(); ws.forEach(function (w, i) { later(function () { wset10("tw" + i, st[i], L[i], want10(ws, i).big ? "on" : "help"); SFX.pop(); }, T(150 + i * 170)); });
        later(function () { cls("mq", "lit"); SFX.fanfare(); sparkle(120, 60, true); sparkle(480, 60, true); right(S); }, T(300 + ws.length * 170)); return;
      }
      S.missed = true; var i = wrong[0], n = o.no[i];
      later(function () {
        wset10("tw" + i, st[i], L[i], "bad"); SFX.crash(); puff(L[i].x, L[i].y - 20); cls("mowb", "dizzy10");
        add('<g id="brd" class="mv" style="transform:translate(' + L[i].x + "px," + (L[i].y - 12) + 'px)">' + bird11() + "</g>"); top7(); SFX.tweet(); moveTo("brd", L[i].x > 300 ? 660 : -60, -30, 0, T(1500));
        bad(n[1] + (wrong.length > 1 ? " <b>" + wrong.length + " words to fix.</b>" : ""), n[2] + (wrong.length > 1 ? "一共有 " + wrong.length + " 个词要改。" : ""));
        say(n[0], function () { if (my !== run) return; rm("brd"); cls("mowb", "dizzy10", false); cls("lev", "dwn", false); cls("lev", "hint"); wset10("tw" + i, st[i], L[i], ""); S.busy = false; });
      }, T(650));
    });
    S.open = function () { S.busy = false; };
    return S;
  }
  function bird11() { return '<g class="bob6"><ellipse rx="15" ry="11" fill="#4FA3E8" stroke="#1D5C9A" stroke-width="2.5"/><circle cx="12" cy="-8" r="8" fill="#4FA3E8" stroke="#1D5C9A" stroke-width="2.5"/><path d="M19 -8 l9 3 l-9 3Z" fill="#FFD84D"/><circle cx="14" cy="-10" r="2" fill="#1E2A4A"/><path d="M-4 -4 q-10 -20 -18 -14 q2 14 12 18Z" fill="#7DBDF2" stroke="#1D5C9A" stroke-width="2"/></g>'; }
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run;
    panel.innerHTML = taskHTML("Tap the words that need a <b>big letter</b>. Then pull the <b>lever</b>!", "点一下要大写的词，再拉电闸！再点一下变回小写。", paper11());
    var S = sign11(it, my, function () {
      good(it.ok[1], it.ok[2]); mark(!S.missed, rc("ls-" + it.id, it.tag, it.q, it.opts.slice(), it.ans, it.title));
      film11(it.pic, 300, 166, 0.86); moveTo("mow", 110, 300, 0, T(400)); rm("lvw");
      later(function () { kick6("mowb", "hop7", T(1200)); SFX.cheer(); say(it.ok[0]); nextBtn(function () { playG1(r + 1, done); }); }, T(1000));
    });
    sayAll(first ? ["i1", "mo1"] : [], done9(my, S.open));
  }

  /* ================= game 2: Poster Detective ================= */
  // drag the magnifying glass onto the wrong word (or just tap the word)
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, L = lay10(it.wrong, 306, 60, 420, 31, 9), busy = true, over = false, missed = false, gone = {}, HX = 556, HY = 236, hot = -1;
    world(street10() + '<g id="frg" class="mv" style="transform:translate(306px,120px)">' + frog(0, 0, 0.9) + '</g><g id="pst"><rect x="78" y="8" width="456" height="316" rx="10" fill="#FFF1C7" stroke="#8A5A20" stroke-width="5"/><circle cx="306" cy="16" r="5" fill="#E5533D"/><g id="pp">' + pic9("ppq", 306, 296, 1.36, it.pic) + "</g></g>" + '<g id="wds">' + row10("tw", it.wrong, L, "", "tapc") + "</g>" + mow11(42, 316, 0.5) +
      '<g id="mag" class="mv drag6" style="transform:translate(' + HX + "px," + HY + 'px)"><path d="M14 20 L34 54" stroke="#8A5A20" stroke-width="13" stroke-linecap="round"/><circle r="26" fill="#fff" fill-opacity="0" stroke="#1E2A4A" stroke-width="7"/><circle r="26" fill="none" stroke="#FFD84D" stroke-width="3"/><path d="M-13 -9 Q-8 -17 2 -17" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Find the <b>one mistake</b>! Drag the magnifying glass to it, or tap the word.", "找出唯一的错！把放大镜拖过去，也可以直接点那个词。", paper11(it.wrong.join(" ")));
    function can() { return !busy && !over && !locked() && my === run; }
    function near(x, y) { var b = -1; L.forEach(function (p, i) { if (Math.abs(x - p.x) < p.w / 2 + 8 && Math.abs(y - p.y) < 34) b = i; }); return b; }
    function heat(i) { if (i === hot) return; if (hot >= 0) wset10("tw" + hot, it.wrong[hot], L[hot], "", "x"); hot = i; if (i >= 0) wset10("tw" + i, it.wrong[i], L[i], "", "mgn11"); }
    function home() { moveTo("mag", HX, HY, 0, T(400)); }
    function pick(i) {
      if (!can()) return; if (gone[i]) return home(); busy = true; heat(-1); moveTo("mag", L[i].x, L[i].y, 0, T(300)); SFX.whoosh();
      later(function () {
        if (i === it.bad) {
          over = true; SFX.ding(); home(); mark(!missed, rc("pd-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, strip(it.ok[0][1]))); wset10("tw" + i, it.title.split(" ")[i], L[i], face11(it.ws, i)); SFX.boing(); sparkle(L[i].x, L[i].y, true);
          good(it.ok[0][1] + " <b>" + it.title + "</b>", it.ok[0][2] + it.ok[1][2]); $("fs").innerHTML = show11(it.title.split(" "), i);
          // the poster comes alive
          later(function () { cls("pp", "aliv11"); SFX.tune(); confetti(14); kick6("mowb", "hop7", T(1200)); }, T(700));
          later(function () { sayAll([it.ok[0][0], it.ok[1][0]]); nextBtn(function () { playG2(r + 1, done); }); }, T(1100));
        } else {
          missed = true; gone[i] = 1; SFX.buzz(); var n = it.no[i]; bad(n[1], n[2]);
          $("sv").insertBefore($("frg"), $("wds")); moveTo("frg", L[i].x, 176, 0, T(10)); kick6("tw" + i + "b", "shk6", T(500)); later(function () { $("frg").innerHTML = '<g class="nono11">' + frog(0, 0, 0.9) + "</g>"; SFX.honk(); puff(L[i].x, 150); }, T(60));
          say(n[0], function () { if (my !== run) return; $("frg").innerHTML = frog(0, 0, 0.9); $("sv").insertBefore($("frg"), $("pst")); home(); busy = false; });
        }
      }, T(330));
    }
    it.wrong.forEach(function (w, i) { $("tw" + i).addEventListener("click", function () { pick(i); }); });
    $("mag").addEventListener("pointerdown", function (e) {
      if (!can()) return; e.preventDefault(); var pid = e.pointerId, R = $("sv").getBoundingClientRect(), k = 600 / R.width, sx = e.clientX, sy = e.clientY, x = HX, y = HY, g = $("mag");
      function mv(ev) { if (ev.pointerId !== pid) return; x = HX + (ev.clientX - sx) * k; y = HY + (ev.clientY - sy) * k; g.style.transition = "none"; g.style.transform = "translate(" + x + "px," + y + "px)"; heat(near(x, y)); }
      function up(ev) { if (ev.pointerId !== pid) return; window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); if (my !== run) return; var i = near(x, y); if (i >= 0 && ev.type === "pointerup" && can()) pick(i); else { heat(-1); home(); } }
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    });
    sayAll(first ? ["i2", "mo2"] : [], done9(my, function () { busy = false; }));
  }

  /* ================= game 3: Red Carpet or Helper Door ================= */
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, w = it.ws[it.ask], B = it.opts[0], s = it.opts[1], L = lay10(it.ws, 300, 50, 500, 27, 9), P = { w: wid10(w, 36), fs: 36 }, HX = 300, HY = 232, DX = {}; DX[B] = 118; DX[s] = 482;
    function door(x, k) { return k ? '<g><path d="M' + (x - 58) + " 262 V150 Q" + x + " 96 " + (x + 58) + ' 150 V262Z" fill="#7A1F2C" stroke="#FFD84D" stroke-width="6"/><g transform="translate(' + x + ' 128)">' + star5(13) + "</g></g>" : '<g><rect x="' + (x - 48) + '" y="164" width="96" height="98" rx="6" fill="#1D5C9A" stroke="#7DBDF2" stroke-width="6"/></g>'; }
    world(hall10() + '<rect x="40" y="16" width="520" height="70" rx="12" fill="#2B1D52" stroke="#FFD84D" stroke-width="4"/>' + '<g id="wds">' + it.ws.map(function (t, i) { return word10("tw" + i, i === it.ask ? "?" : low10(t), i === it.ask ? { x: L[i].x, y: L[i].y, w: L[i].w, fs: L[i].fs } : L[i], i === it.ask ? "ask" : ""); }).join("") + "</g>" +
      '<g class="tapc" id="dB" data-w="' + B + '">' + door(DX[B], 1) + '<g id="crp" class="crp11"><path d="M70 262 H166 L190 330 H46Z" fill="#E5533D" stroke="#7A1F2C" stroke-width="3"/></g>' + tt9("BIG", DX[B], 216, 25, "#FFD84D", 800) + '</g><g class="tapc" id="dS" data-w="' + s + '">' + door(DX[s], 0) + tt9("small", DX[s], 222, 23, "#fff", 700) + '<path d="M434 262 H530 L546 330 H418Z" fill="#7DBDF2" stroke="#1D5C9A" stroke-width="3"/></g>' + mow11(236, 318, 0.5) +
      '<g id="wk" class="mv drag6" style="transform:translate(300px,380px)"><g id="wkb">' + face10(w, P, "") + '<path d="M-12 28 v13 h-6 M12 28 v13 h6" stroke="#1E2A4A" stroke-width="4" fill="none" stroke-linecap="round"/></g></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Where is the word in the title? Drag it to its <b>door</b>!", "这个词在标题的哪里？把它拖到对的门！", body6());
    var S = ask6(it, r, false, my, { pre: "rd", opts: it.opts, next: function () { playG3(r + 1, done); },
      right: function (v, after) {
        $("wkb").innerHTML = face10(v, { w: P.w, fs: P.fs }, it.big ? "star" : "help"); moveTo("wk", DX[v], 226, 0, T(500)); SFX.whoosh(); later(it.big ? SFX.fanfare : SFX.squeak, T(200));
        later(function () { moveTo("wk", L[it.ask].x, L[it.ask].y, 0.62, T(600)); }, T(900));
        later(function () { rm("wk"); it.ws.forEach(function (t, i) { wset10("tw" + i, want10(it.ws, i).t, L[i], i === it.ask ? face11(it.ws, i) : want10(it.ws, i).big ? "on" : ""); }); sparkle(L[it.ask].x, L[it.ask].y, true); film11(it.pic, 300, 106, 0.98); rm("mow"); $("fs").innerHTML = show11(it.title.split(" "), it.ask); }, T(1550));
        later(function () { SFX.cheer(); after(); }, T(2300));
      },
      wrong: function (v, after) {
        moveTo("wk", DX[v], 236, 0, T(450)); cls("mowb", "dizzy10");
        later(function () {
          SFX.crash(); puff(DX[v], 220);
          if (v === B) { cls("crp", "rol11"); $("wkb").setAttribute("class", "spn11"); } else kick6("wkb", "shk6", T(600));
          later(function () { moveTo("wk", HX, HY, 0, T(700)); }, T(450));
        }, T(500));
        later(function () { cls("mowb", "dizzy10", false); cls("crp", "rol11", false); $("wkb").removeAttribute("class"); after(); }, T(1800));
      } });
    [["dB", B], ["dS", s]].forEach(function (d) { $(d[0]).addEventListener("click", function () { S.pick(d[1]); }); });
    grab6("wk", HX, HY, function (x) { return Math.abs(x - 300) > 70; }, S.can, function () { var e = $("wk"), m = /translate\((-?[\d.]+)px/.exec(e.style.transform), x = m ? +m[1] : 300; if (Math.abs(x - 300) > 70) S.pick(x < 300 ? B : s); });
    later(function () { moveTo("wk", HX, HY, 0, T(800)); }, 60);
    sayAll((first ? ["i3", "mo3"] : []).concat([it.say[0]]), done9(my, S.open));
  }

  /* ================= game 4: Little Director ================= */
  // the silent movie, then its title from word tiles: one tile more than needed (the same word in the wrong size)
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, last = r === R4.length - 1, n = it.ws.length, all = it.ws.concat([it.x]), ord = shuffle(all.map(function (_, i) { return i; })), busy = true, over = false, missed = false, put = [], P = [], i;
    var fs = 28, mw; for (;;) { mw = Math.max.apply(null, all.map(function (t) { return wid10(t, fs); })); if (mw * n + 8 * (n - 1) <= 560) break; fs *= 0.96; }
    var SY = 212, SL = it.ws.map(function (_, j) { return 300 + (j - (n - 1) / 2) * (mw + 8); }), HL = lay10(ord.map(function (j) { return all[j]; }), 300, 284, 572, fs, 9);
    ord.forEach(function (j, z) { P[j] = { x: HL[z].x, y: HL[z].y, w: wid10(all[j], HL[z].fs), fs: HL[z].fs }; }); for (i = 0; i < n; i++) put.push(null);
    world(hall10() + screen10("scr", 300, 18, 1.02, it.pic) + '<g id="sl">' + SL.map(function (x, j) { return '<rect id="so' + j + '" x="' + (x - mw / 2) + '" y="' + (SY - 23) + '" width="' + mw + '" height="46" rx="10" fill="#2B1D52" stroke="#FFD84D" stroke-width="3.5"/>'; }).join("") + "</g>" + clap10("clb", 102, 150, 0.86) + mow11(500, 178, 0.6) + '<g id="wds">' + all.map(function (t, j) { return word10("pc" + j, t, P[j], "", "drag6"); }).join("") + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Watch the <b>movie</b>. Then build its <b>title</b>! One word does not belong.", "看电影，再拼出片名！有一个词是多出来的。", paper11());
    function line() { $("fs").innerHTML = put.map(function (p) { return p === null ? '<b class="gap">__</b>' : all[p]; }).join(" "); }
    line();
    function can() { return !busy && !over && !locked() && my === run; }
    function home(j) { moveTo("pc" + j, P[j].x, P[j].y, 0, T(300)); }
    function place(j, s) { var o = put.indexOf(j); if (o >= 0) put[o] = null; if (put[s] !== null) home(put[s]); put[s] = j; moveTo("pc" + j, SL[s], SY, 0, T(220)); SFX.click(); line(); if (put.every(function (x) { return x !== null; })) check(); }
    function tap(j) { if (!can()) return; var o = put.indexOf(j); if (o >= 0) { put[o] = null; home(j); line(); return; } place(j, put.indexOf(null)); }
    function drop(j, x, y) { if (y > 250) { var o = put.indexOf(j); if (o >= 0) put[o] = null; home(j); line(); return; } var b = 0; SL.forEach(function (q, k) { if (Math.abs(q - x) < Math.abs(SL[b] - x)) b = k; }); place(j, b); }
    function check() {
      busy = true; var t = put.map(function (p) { return all[p]; }), bi = -1, k; for (k = 0; k < n; k++) if (t[k] !== it.ws[k]) { bi = k; break; }
      if (bi < 0) {
        over = true; SFX.ding(); good(it.ok[1], it.ok[2]); mark(!missed, rc("ld-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.title)); all.forEach(function (_, j) { if (put.indexOf(j) < 0) rm("pc" + j); });
        put.forEach(function (j, z) { later(function () { wset10("pc" + j, all[j], { w: P[j].w, fs: P[j].fs }, face11(it.ws, z)); SFX.pop(); }, T(120 * z)); }); cls("clb", "clp"); later(SFX.clap, T(250)); open10("scr", false);
        later(function () { open10("scr"); SFX.tune(); cls("clb", "clp", false); }, T(1300)); later(function () { SFX.cheer(); confetti(20); sparkle(300, 90, true); kick6("mowb", "hop7", T(1200)); say(it.ok[0]); nextBtn(function () { if (last) own11(done); else playG4(r + 1, done); }); }, T(2100));
        return;
      }
      // right letters in the wrong place = the order; the same word in the wrong size = its rule
      missed = true; SFX.rewind(); cls("scrp", "stuk11"); add('<g id="jam">' + '<path d="M196 60 L230 84 L212 100 L262 128 L250 146" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/>' + tt9("STOP!", 348, 74, 27, "#E5533D", 800) + "</g>"); top7(); kick6("pc" + put[bi] + "b", "shk6", T(600)); wset10("pc" + put[bi], t[bi], P[put[bi]], "bad");
      var N = low10(t[bi]) === low10(it.ws[bi]) ? it.no[bi] : D.GEN.ord4; if (!N) N = D.GEN.ord4;
      later(function () { SFX.honk(); bad(N[1], N[2]); say(N[0], done9(my, function () { rm("jam"); cls("scrp", "stuk11", false); wset10("pc" + put[bi], t[bi], P[put[bi]], ""); for (k = 0; k < n; k++) if (all[put[k]] !== it.ws[k]) { home(put[k]); put[k] = null; } line(); busy = false; })); }, T(700));
    }
    all.forEach(function (_, j) {
      var g = $("pc" + j);
      g.addEventListener("pointerdown", function (e) {
        if (!can()) return; e.preventDefault(); var pid = e.pointerId, R = $("sv").getBoundingClientRect(), k = 600 / R.width, o = put.indexOf(j), bx = o >= 0 ? SL[o] : P[j].x, by = o >= 0 ? SY : P[j].y, sx = e.clientX, sy = e.clientY, x = bx, y = by, moved = false;
        function mv(ev) { if (ev.pointerId !== pid) return; if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return; if (!moved) { moved = true; g.parentNode.appendChild(g); } x = bx + (ev.clientX - sx) * k; y = by + (ev.clientY - sy) * k; g.style.transition = "none"; g.style.transform = "translate(" + x + "px," + y + "px)"; }
        function up(ev) { if (ev.pointerId !== pid) return; window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); if (my !== run) return; if (!moved) { if (ev.type === "pointerup") tap(j); return; } if (can() && ev.type === "pointerup") drop(j, x, y); else moveTo("pc" + j, bx, by, 0, T(250)); }
        window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
      });
    });
    window.__g4 = function () { return { can: can(), all: all, put: put.slice() }; };
    later(function () { open10("scr"); SFX.whir(); }, T(500));
    sayAll(first ? ["i4", "mo4"] : [], done9(my, function () { later(function () { busy = false; }, T(first ? 100 : 1100)); }));
  }

  /* ---------- the child's own movie: one choice after each game ---------- */
  var HR11 = { frog: ["The Frog", "青蛙", function (s) { return frog(0, 0, s || 1.05); }], dog: ["The Dog", "小狗", function (s) { return dog("own", 0, 0, (s || 1.05) * 0.86); }], mo: ["Mo", "Mo", function (s) { return mo(0, 0, (s || 1.05) * 0.66); }] };
  var PL11 = { snow: ["in the Snow", "雪地里", "snow"], pool: ["in the Pool", "水池里", "pool"], moon: ["on the Moon", "月亮上", "night"] };
  var TH11 = { crown: 1, balloon: 1, umb: 1 }, HT11 = { frog: 44, dog: 62, mo: 66 };
  V9.own = ["snow", function () {
    var p = PL11[my11.p] ? my11.p : "", h = HR11[my11.h] ? my11.h : "frog", H = HT11[h], t = my11.t, x = "";
    if (t === "crown") x = '<g transform="translate(' + (h === "dog" ? 26 : 0) + " " + (-H - 4) + ') scale(.95)">' + THING.crown + "</g>"; if (t === "balloon") x = '<path d="M20 -20 L46 -50" stroke="#5B6B86" stroke-width="2.5"/>' + gAt(46, -78, 1.05, THING.balloon); if (t === "umb") x = gAt(34, -14, 0.95, umb9(0, 0));
    return (p === "moon" ? '<path d="M-100 -4 Q0 -26 100 -4 V24 H-100Z" fill="#E8E2C4" stroke="#BFB68C" stroke-width="3"/><g fill="#CFC79E"><ellipse cx="-58" cy="4" rx="14" ry="5"/><ellipse cx="52" cy="6" rx="17" ry="5"/></g><circle cx="-62" cy="-78" r="15" fill="#4FA3E8" stroke="#1D5C9A" stroke-width="2"/><path d="M-72 -82 q8 -8 14 0 q-4 8 -14 0Z" fill="#7CC95F"/>' : p === "snow" ? snow9() : "") + '<g transform="translate(0 ' + (p === "moon" ? -14 : 0) + ')"><g class="' + (p === "moon" ? "moon11" : p === "pool" ? "bob6" : "jump6") + '">' + HR11[h][2]() + x + "</g></g>";
  }];
  function ownPic() { V9.own[0] = my11.p ? PL11[my11.p][2] : "park"; return "own"; }
  function ownTitle() { return (HR11[my11.h || "frog"][0] + " " + PL11[my11.p || "snow"][0]); }
  var PICK11 = [["h", ["frog", "dog", "mo"], "Pick the <b>star</b> of your movie!", "给你的电影选一个主角！"], ["p", ["snow", "pool", "moon"], "Pick a <b>place</b>!", "选一个地点！"], ["t", ["crown", "balloon", "umb"], "Pick something for your star!", "给主角选一样东西！"], ["m", ["2", "4", "6"], "Pick the <b>music</b>!", "选音乐！"]];
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK11[i], chosen = false; bag.push(i);
    gtitle.innerHTML = "<b>🎬 My movie</b><span>我的电影</span>";
    function art(v) { if (i === 0) return gAt(0, v === "frog" ? 24 : 28, v === "mo" ? 0.9 : 1, HR11[v][2](v === "frog" ? 1 : 0.95)); if (i === 1) return '<g transform="translate(0 8) scale(.5)"><clipPath id="kp' + v + '"><rect x="-104" y="-84" width="208" height="92" rx="12"/></clipPath><g clip-path="url(#kp' + v + ')"><g transform="scale(1.1)">' + back9(PL11[v][2]) + (v === "moon" ? '<path d="M-100 -12 Q0 -44 100 -12 V24 H-100Z" fill="#E8E2C4" stroke="#BFB68C" stroke-width="3"/>' : v === "pool" ? '<path d="M-100 -34 q12 -10 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V24 H-100Z" fill="#4FA3E8"/>' : '<path d="M-100 -22 Q-40 -44 20 -24 T100 -30 V24 H-100Z" fill="#fff"/>' + sman9(0.8)) + "</g></g></g>" + tt9(PL11[v][0], 0, 31, 16, "#1E2A4A", 800); if (i === 2) return v === "crown" ? gAt(0, 2, 1.7, THING.crown) : v === "balloon" ? gAt(0, -8, 1.25, THING.balloon) : gAt(0, 34, 0.85, umb9(0, 0)); return tt9({ 2: "♪", 4: "♪ ♫", 6: "♪ ♫ ♪" }[v], 0, 2, 32, "#7A4FD8", 800) + tt9({ 2: "soft", 4: "bouncy", 6: "big band" }[v], 0, 28, 18); }
    function draw() { world(hall10() + screen10("scr", 206, 70, 1.12, ownPic(), 1) + K[1].map(function (v, j) { var on = my11[K[0]] === v && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(448 ' + (76 + j * 90) + ')"><rect x="-72" y="-38" width="144" height="78" rx="14" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFD84D") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(v) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my11[K[0]] = K[1][+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(206, 150, true); if (i === 3) prev11(+my11.m); if (!$("nextq")) nextBtn(cb, i < GAMES.length - 1 ? "Next game ▶ <small>下一个游戏</small>" : "To my movie! ▶ <small>去首映礼</small>", true); }); }); }
    draw(); SFX.ding(); later(SFX.tune, 300);
    panel.innerHTML = '<div class="q"><div class="task">' + K[2] + "<small>" + K[3] + '</small></div><div class="note" id="note">🎬 ' + bag.length + " / " + GAMES.length + "</div></div>";
    say("bag" + i);
  }
  function prev11(n) { var c = ac(); if (!c) return; for (var b = 0; b < 4; b++) for (var i = 0; i < n; i++) PART9[i](c, c.destination, c.currentTime + 0.05 + b * PB9, b); }

  /* ---------- the premiere: the child puts up the title, cuts the ribbon and shows the movie ---------- */
  function own11(done) {
    // the music is picked after game 4, so ask here first, then hang the sign
    // a reviewer who jumped here has not picked yet: the picture must still match the title
    my11.h = my11.h || "frog"; my11.p = my11.p || "snow";
    bagScreen(3, function () {
      run++; var my = run, ws = ownTitle().toLowerCase().split(" "), no = ws.map(function (w, i) { return D.OWN[want10(ws, i).why === "first" ? "first" : want10(ws, i).why === "last" ? "last" : w]; });
      gtitle.innerHTML = "<b>🎬 The premiere</b><span>首映礼</span>";
      panel.innerHTML = taskHTML("This is <b>your</b> movie! Tap the words that need a big letter. Then pull the lever!", "这是你的电影！点一下要大写的词，再拉电闸！", paper11());
      var S = sign11({ ws: ws, no: no }, my, function () { good("Your sign is bright!", "你的灯牌亮了！"); film11(ownPic(), 300, 166, 0.86); rm("lvw"); moveTo("mow", 110, 300, 0, T(400)); later(function () { nextBtn(function () { party11(done); }, "Movie night! ▶ <small>首映之夜</small>", true); }, T(900)); });
      say("own", done9(my, S.open));
    });
  }
  function party11(done) {
    run++; var my = run, KD = ["Kim", "Ben", "Mia"], open = false, M = null, XS = [70, 162, 254, 346, 438, 530];
    function seat(x, j) { return '<g class="tapc aud11" data-i="' + j + '" transform="translate(' + x + ' 330)"><g id="bp' + j + '"><g id="bq' + j + '"><g transform="translate(0 ' + [14, -26, 14, -22, 14, 4][j] + ')">' + (j % 2 ? [frog(0, 0, 1.05), dog("ad", 0, 0, 0.9), mo(0, 0, 0.74)][(j - 1) / 2] : kid("au" + j, 0, 0, 0.88, KID6[KD[j / 2]])) + '</g></g></g><path d="M-38 0 V-24 Q-38 -34 -28 -34 H28 Q38 -34 38 -24 V0Z" fill="#7A1F2C" stroke="#4A0F18" stroke-width="3"/></g>'; }
    gtitle.innerHTML = "<b>🎬 The premiere</b><span>首映礼</span>";
    world(hall10() + screen10("scr", 300, 20, 1.24, ownPic()) + '<g id="rib" class="tapc"><g id="rl" class="mv"><path d="M300 118 H-6 V138 H300Z" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/></g><g id="rr" class="mv"><path d="M300 118 H606 V138 H300Z" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/></g><g id="rb"><path d="M300 128 L262 104 V152Z M300 128 L338 104 V152Z" fill="#E5533D" stroke="#A32A18" stroke-width="3.5" stroke-linejoin="round"/><circle cx="300" cy="128" r="11" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/></g><rect x="0" y="90" width="600" height="76" fill="#fff" fill-opacity="0"/></g>' + XS.map(seat).join("") + '<g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>' + ownTitle() + '</b><small>你的电影</small></div><div class="note" id="note">✂️ Cut the ribbon! 剪彩带！</div></div>';
    BX9 = XS; say("rib");
    $("rib").addEventListener("click", function () {
      if (open || my !== run || locked()) return; open = true; SFX.snip(); rm("rb"); moveTo("rl", -320, 60, 0, T(700)); moveTo("rr", 320, 60, 0, T(700)); confetti(40); SFX.fanfare();
      later(function () { rm("rib"); open10("scr"); SFX.whir(); }, T(700));
      later(function () { note("Tap your friends! They cheer! 点一点观众，他们会欢呼！"); say("fin4", done9(my, function () { nextBtn(function () { playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true); M = music9({ n: +my11.m || 4, end: 48, show: true }); })); }, T(1500));
    });
    each(document.querySelectorAll(".aud11"), function (e) { e.addEventListener("click", function () { if (!open || my !== run || locked()) return; var j = +e.getAttribute("data-i"), h = "", i; for (i = 0; i < 7; i++) h += '<circle class="pcn11" style="--dx:' + (i * 16 - 48) + "px;animation-delay:" + i * 0.05 + 's" cx="' + XS[j] + '" cy="250" r="7" fill="#FFF1C7" stroke="#C99A00" stroke-width="2"/>'; fx(h); kick6("bq" + j, "hop7", 900); if (j % 2) [SFX.boing, SFX.bark, SFX.squeak][(j - 1) / 2](); else SFX.cheer(); }); });
  }
