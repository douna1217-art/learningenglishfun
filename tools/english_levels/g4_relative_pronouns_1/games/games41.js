  /* ================= Grade 4, level 1 games: The Robot Who Forgot Everyone (who, which, that). One mission: give Bolt his memory back ================= */
  function pop59(h) { return '<g class="pop">' + h + "</g>"; }
  function kill19(h) { return h.replace(/ id="[^"]*"/g, ""); }
  function qst72(x, y) { return gAt(x, y, 1, '<circle r="24" fill="#FFD84D"' + s19(K19, 4) + "/>" + tt9("?", 0, 12, 34, K19, 800)); }
  // what each friend on the wall shows (only what is drawn): F41 index -> tags
  var AT41 = { 0: ["girl", "bike", "smile", "orange"], 1: ["girl", "bike", "fix", "smile"], 2: ["boy", "drum", "smile"], 3: ["girl", "brush", "smile"], 4: ["mouse", "banana"], 5: ["girl", "yellow", "smile"], 7: ["dino", "brush", "banana"] };
  function lit41(ids, need) { return ids.filter(function (k) { return need.every(function (t) { return AT41[k].indexOf(t) >= 0; }); }); }
  var GT41 = null; window.__gt = function () { return GT41; };
  function gtw41(S, my, ans, n, tap) { GT41 = { ready: function () { return can28(my, S); }, ans: ans, n: n, tap: tap }; }
  function task41(en, zh) { pn31('<b>' + en + "</b>", zh); }
  function done41(S, k, done) { S.busy = S.over = true; SFX.fanfare(); confetti(30); say(k, function () { later(done, T(400)); }); }
  /* ---------- game 1: Memory Sorter. A card falls; tap the memory slot: PERSON who, or THING / ANIMAL which ---------- */
  function slot41(i, on) { var x = i ? 482 : 118, c = i ? C41.cl : C41.no; return gAt(x, 206, 1, R30(-96, -70, 192, 140, 18, on ? "#FFF3B0" : c[2], c[0], 6) + tt9(i ? "THING / ANIMAL" : "PERSON", 0, -30, 20, c[1], 800) + tt9(i ? "which / that" : "who", 0, 14, i ? 30 : 38, c[1], 800) + R30(-60, 40, 120, 14, 7, "#16233F")); }
  function playG1(r, done, first, seen) {
    run++; var my = run, S = { busy: true }, it, miss = false;
    world('<g pointer-events="none"><g id="bg"></g><g id="sl"></g><g id="cd"></g><g id="fx"></g></g>' + '<g id="t0" class="tapc">' + hitAt(118, 206, 200, 150) + '</g><g id="t1" class="tapc">' + hitAt(482, 206, 200, 150) + "</g>" + lay59(["st", "sf"]));
    in28("bg", shop41({}) + bolt41(300, 1.05) + scr41(["MEMORY " + r + " / 5"], "#5CE0A0", 205, 36, 190)); in28("st", bar69(r));
    [0, 1].forEach(function (i) { ends37("t", i, tap); });
    function slots(on) { in28("sl", slot41(0, on === 0) + slot41(1, on === 1)); }
    function item() { it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); slots(-1); in28("bg", shop41({}) + bolt41(300, 1.05) + scr41(["MEMORY " + r + " / 5"], "#5CE0A0", 205, 36, 190)); in28("cd", crd41(it.s, 300, 290, it.s.length > 34 ? 18 : 22)); task41(it.q, it.qzh); S.busy = false; gtw41(S, my, it.w === "who" ? 0 : 1, 2, tap); ask69(my, S, it.k); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var ok = (i === 0) === (it.w === "who"); slots(i); SFX.pop();
      if (ok) { mark(!miss, rcq55(it, "ps-")); SFX.chime(); ok31(it.vt); var n = wait60(2, next); confetti(14); run37(T(700), function (u) { in28("fx", gAt(mix47(i ? 482 : 118, 300, u), mix47(220, 290, u), 1 - 0.5 * u, crd41(it.w, 0, 0, 26, C41.ok))); }, function () { in28("fx", ""); in28("cd", crd41(it.s.replace("___", it.w), 300, 290, it.s.length > 34 ? 18 : 22, C41.ok)); in28("bg", shop41({}) + bolt41(300, 1.05) + scr41(["MEMORY " + (r + 1) + " / 5"], "#5CE0A0", 205, 36, 190)); n(); }); say("ok_" + it.id, n); fst69(r + 1, 300, 150, function () {}); }
      else { miss = true; no69(); SFX.boing(); run37(T(700), function (u) { in28("fx", gAt(i ? 482 : 118, 206 - 60 * Math.sin(u * 3.14), 1, '<rect x="-60" y="-16" width="120" height="32" rx="8" fill="#fff"' + s19(C41.bad, 4) + "/>")); }, function () { in28("fx", ""); }); bad(it.xen, it.xzh); say("x_" + it.id, function () { slots(-1); S.busy = false; gtw41(S, my, it.w === "who" ? 0 : 1, 2, tap); ask69(my, S, it.k); }); }
    }
    function next() { later(function () { r++; r < R1.length ? item() : done41(S, "fin1", done); }, T(500)); }
    item();
  }
  /* ---------- game 2: Only One! Three descriptions; the one that lights only the friend in the frame ---------- */
  function playG2(r, done, first, seen) {
    run++; var my = run, S = { busy: true }, it, miss = false, IDS = [0, 1, 2, 3, 4, 5, 7];
    world('<g pointer-events="none"><g id="bg"></g><g id="cd"></g><g id="fx"></g></g>' + [0, 1, 2].map(function (i) { return '<g id="t' + i + '" class="tapc">' + hitAt(300, 226 + i * 36, 560, 32) + "</g>"; }).join("") + lay59(["st", "sf"])); in28("st", bar69(5 + r));
    [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function wall(lit) { in28("bg", wall41(IDS, lit || [], gAt(300, 182, 1, R30(-210, -16, 420, 30, 10, "#FFF3B0", "#E0A800", 3) + tt9("Light up only " + it.who + "!", 0, 6, 18, K19, 800)))); }
    function cards(sel, c) { in28("cd", it.o.map(function (o, i) { return crd41(o[0], 300, 226 + i * 36, 17, i === sel ? c : K19, 520).replace("rx=\"16\"", "rx=\"10\""); }).join("")); }
    function item() { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); wall([]); cards(-1); task41(it.q, it.qzh); S.busy = false; gtw41(S, my, it.a, 3, tap); ask69(my, S, it.k); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var L = lit41(IDS, it.o[i][1]); wall(L); SFX.pop();
      if (i === it.a) { mark(!miss, rcq55(it, "ps-")); cards(i, C41.ok); SFX.chime(); confetti(16); ok31(it.vt); var n = wait60(2, next); say("ok_" + it.id, n); fst69(5 + r + 1, 300, 120, n); }
      else { miss = true; cards(i, C41.bad); SFX.boing(); var x = L.length ? it.xen : it.xen0, z = L.length ? it.xzh : it.xzh0; bad(x, z); say(L.length ? "x_" + it.id : "x0_" + it.id, function () { wall([]); cards(-1); S.busy = false; gtw41(S, my, it.a, 3, tap); ask69(my, S, it.k); }); }
    }
    function next() { later(function () { r++; r < R2.length ? item() : done41(S, "fin2", done); }, T(600)); }
    item();
  }
  /* ---------- game 3: Sentence Welder. Two cards go in, the pronoun falls out, the right word is welded in ---------- */
  function inp41(t, y) { var w = wd20(t, 16) + 40; return crd41(t, 12 + w / 2, y, 16, K19, w); }
  function playG3(r, done, first, seen) {
    run++; var my = run, S = { busy: true }, it, miss = false;
    world('<g pointer-events="none"><g id="bg"></g><g id="cd"></g><g id="fx"></g></g>' + [0, 1].map(function (i) { return '<g id="t' + i + '" class="tapc"></g>'; }).join("") + lay59(["st", "sf"])); in28("st", bar69(10 + r));
    [0, 1].forEach(function (i) { ends37("t", i, tap); });
    function item() {
      it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); task41(it.q, it.qzh);
      in28("bg", fac41({ lab: it.lab, mx: it.a1 ? 90 : 0, inn: it.a1 ? inp41(it.a1, 120) + inp41(it.a2, 190) : "" }));
      in28("cd", it.out ? crd41(it.out, 300, 52, it.out.length > 34 ? 17 : 20) : "");
      if (it.find) { [0, 1].forEach(function (i) { in28("t" + i, crd41(it.o[i], 300, 262 + i * 46, 18, K19, 520) + hitAt(300, 262 + i * 46, 520, 40)); }); }
      else { [0, 1].forEach(function (i) { var bx = it.a1 ? 310 : 220; in28("t" + i, crd41(it.o[i], bx + i * 160, 284, 30, K19, 120) + hitAt(bx + i * 160, 284, 130, 60)); }); }
      S.busy = false; gtw41(S, my, it.a, 2, tap); ask69(my, S, it.k);
    }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); SFX.pop();
      if (i === it.a) { mark(!miss, rcq55(it, "ps-")); SFX.chime(); in28("cd", crd41(it.res, 300, 52, it.res.length > 34 ? 17 : 20, C41.ok)); in28("fx", '<g class="pop"><circle cx="300" cy="150" r="10" fill="#FFD84D"/><circle cx="270" cy="130" r="6" fill="#FFD84D"/><circle cx="332" cy="126" r="7" fill="#FFD84D"/></g>'); confetti(14); ok31(it.vt); var n = wait60(2, next); say("ok_" + it.id, n); fst69(10 + r + 1, 300, 150, n); }
      else { miss = true; SFX.boing(); in28("bg", fac41({ lab: it.lab, mx: it.a1 ? 90 : 0, smoke: 1, inn: it.a1 ? inp41(it.a1, 120) + inp41(it.a2, 190) : "" })); bad(it.xen, it.xzh); say("x_" + it.id, function () { item(); }); }
    }
    function next() { later(function () { in28("fx", ""); r++; r < R3.length ? item() : done41(S, "fin3", done); }, T(600)); }
    item();
  }
  /* ---------- game 4: Write the Clue. Pick the ending so Bolt lights only the friend in the frame ---------- */
  function playG4(r, done, first, seen) {
    run++; var my = run, S = { busy: true }, it, miss = false, IDS = [0, 1, 2, 3, 4, 5, 7];
    world('<g pointer-events="none"><g id="bg"></g><g id="cd"></g><g id="fx"></g></g>' + [0, 1, 2].map(function (i) { return '<g id="t' + i + '" class="tapc">' + hitAt(300, 226 + i * 36, 560, 32) + "</g>"; }).join("") + lay59(["st", "sf"])); in28("st", bar69(15 + r));
    [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function wall(lit) { in28("bg", wall41(IDS, lit || [], gAt(300, 182, 1, R30(-230, -16, 460, 30, 10, "#fff", K19, 3) + tt9(it.head + " …", 0, 6, 18, K19, 800)))); }
    function cards(sel, c) { in28("cd", it.o.map(function (o, i) { return crd41(it.head + " " + o[0], 300, 226 + i * 36, 17, i === sel ? c : K19, 520).replace("rx=\"16\"", "rx=\"10\""); }).join("")); }
    function item() { it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); wall([]); cards(-1); task41(it.q, it.qzh); S.busy = false; gtw41(S, my, it.a, 3, tap); ask69(my, S, it.k); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var o = it.o[i], L = o[1] ? lit41(IDS, o[1]) : []; wall(L); SFX.pop();
      if (i === it.a) { mark(!miss, rcq55(it, "ps-")); cards(i, C41.ok); SFX.chime(); confetti(16); ok31(it.vt); var n = wait60(2, next); say("ok_" + it.id, n); fst69(15 + r + 1, 300, 120, n); }
      else { miss = true; cards(i, C41.bad); SFX.boing(); bad(o[2], o[3]); say("x" + i + "_" + it.id, function () { wall([]); cards(-1); S.busy = false; gtw41(S, my, it.a, 3, tap); ask69(my, S, it.k); }); }
    }
    function next() { later(function () { r++; r < R4.length ? item() : end41(done); }, T(600)); }
    item();
  }
  /* ---------- the party: Bolt's memory is full; everybody dances; the song (electro-pop) ---------- */
  function end41(done) {
    run++; var my = run; GT41 = null; gtitle.innerHTML = "<b>🤖 Bolt remembers everybody!</b><span>Bolt 全都想起来了！</span>";
    world('<g pointer-events="none">' + shop41({}) + scr41(["MEMORY FULL"], "#5CE0A0", 380, 16, 200) + '<g class="sng12" style="transform-origin:300px 320px">' + bolt41(300, 1.15) + "</g>" + '<g class="sprg12">' + k41("Kim", 90, 1, { arm: "up" }) + k41("Mia", 170, 1, { arm: "up" }) + "</g>" + '<g class="sprg12" style="animation-delay:.25s">' + k41("Ben", 430, 1, { arm: "up" }) + dino41(520, 0.9) + "</g></g>" + lay59(["fx", "st"])); in28("st", bar69(20));
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Who for people, which for things!</b><small>人用 who，东西用 which / that！</small></div><div class="note" id="note">' + SONG41.map(function (l) { return "<div>" + l + "</div>"; }).join("") + "</div></div>";
    mus81(4, 40); confetti(40); say("song_plain", function () { if (my !== run) return; later(done, T(FAST ? 100 : 9000)); });
  }
  var SONG41 = ["Who for people, which for things!", "That can join them too!", "The girl who fixes bikes, the box that ticks,", "Just one, just one, the one who … is you!"];
  function her41() { return '<svg viewBox="0 0 600 330">' + kill19(shop41({}) + bolt41(300, 1.25) + scr41(["the girl who …", "?"], "#5CE0A0", 380, 30, 200) + k41("Kim", 120, 1.2, { arm: "wave" }) + dino41(480, 1)) + "</svg>"; }
  // the star bar: 20 stars in one row
  function bar69(n) { var h = "", i; for (i = 0; i < 20; i++) h += gAt(300 + (i - 9.5) * 17, 15, 0.62, star69(i < n ? "#FFC93C" : "#fff")); return R30(120, 1, 360, 28, 14, "#EAF1FB", "#8A96B0", 3) + h; }
  function fst69(n, x, y, cb) { SFX.chime(); in28("sf", '<g id="s1" transform="translate(' + x + " " + y + ') scale(3.4)">' + star69("#FFC93C") + "</g>"); run37(T(560), function (v) { pos40("s1", mix47(x, 300 + (n - 1 - 9.5) * 17, es39(v)), mix47(y, 15, es39(v)) - 26 * Math.sin(v * 3.14), mix47(3.4, 0.62, v)); }, function () { in28("sf", ""); in28("st", bar69(n)); if (cb) cb(); }); }
