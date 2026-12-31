  /* ================= Grade 4, level 2 games: Whose Name Is in the Time Capsule? (whose, whom). One mission: deliver every postcard to the right friend ================= */
  function pop59(h) { return '<g class="pop">' + h + "</g>"; }
  function kill19(h) { return h.replace(/ id="[^"]*"/g, ""); }
  function qst72(x, y) { return gAt(x, y, 1, '<circle r="24" fill="#FFD84D"' + s19(K19, 4) + "/>" + tt9("?", 0, 12, 34, K19, 800)); }
  var GT41 = null; window.__gt = function () { return GT41; };
  function gtw41(S, my, ans, n, tap) { GT41 = { ready: function () { return can28(my, S); }, ans: ans, n: n, tap: tap }; }
  function task41(en, zh) { pn31('<b>' + en + "</b>", zh); }
  function done41(S, k, done) { S.busy = S.over = true; SFX.fanfare(); confetti(30); say(k, function () { later(done, T(400)); }); }
  function tl42(t, x, y, fs, c) { var w = Math.max(120, wd20(t, fs) + 40); return crd41(t, x, y, fs, c || K19, w); }
  var NS = 23; // stars: 5 + 5 + 5 + 5 + 3
  /* ---------- game 1: Whose Is It? Look at the next word: who or whose. The thing flies back to its owner ---------- */
  function slot42(i, on, t) { var x = i ? 482 : 118, c = i ? C41.wh : C41.cl; return gAt(x, 118, 1, R30(-84, -52, 168, 104, 18, on ? "#FFF3B0" : c[2], c[0], 6) + tt9(t, 0, 14, 38, c[1], 800)); }
  function own42(id, got) { return gdn42({}) + gAt(0, -50, 1, own42b(id, got)); }
  function own42b(id, got) {
    var g = "";
    if (id === "h0") return g + kim42(300, 0.95, {}).replace(gAt(0, -101, 1, hat42()), got ? gAt(0, -101, 1, hat42()) : "") + (got ? "" : gAt(392, 300, 1.1, hat42()));
    if (id === "h1") return g + k41("Ben", 300, 0.95, {}, gAt(0, -22, 0.9, drm41()));
    if (id === "h2") return g + mia42(300, 0.95, {}, !!got) + (got ? "" : gAt(392, 300, 1.2, '<g transform="rotate(125)">' + pcl42() + "</g>"));
    if (id === "h3") return g + gAt(300, 300, 1.4, hat42()) + qst72(300, 220);
    return g + dg42("Pip", 300, 1.15) + (got ? gAt(346, 264, 0.9, bal42()) : gAt(410, 322, 1.1, bal42()));
  }
  function playG1(r, done, first, seen) {
    run++; var my = run, S = { busy: true }, it, miss = false;
    world('<g pointer-events="none"><g id="bg"></g><g id="sl"></g><g id="cd"></g><g id="fx"></g></g>' + '<g id="t0" class="tapc">' + hitAt(118, 118, 180, 120) + '</g><g id="t1" class="tapc">' + hitAt(482, 118, 180, 120) + "</g>" + lay59(["st", "sf"])); in28("st", bar69(r));
    [0, 1].forEach(function (i) { ends37("t", i, tap); });
    function slots(on) { in28("sl", slot42(0, on === 0, it.o[0]) + slot42(1, on === 1, it.o[1])); }
    function item() { it = R1[r]; miss = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fx", ""); slots(-1); in28("bg", own42(it.id)); in28("cd", crd41(it.s, 300, 298, 22)); task41(it.q, it.qzh); S.busy = false; gtw41(S, my, it.a, 2, tap); ask69(my, S, it.k); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); slots(i); SFX.pop();
      if (i === it.a) { mark(!miss, rcq55(it, "ps-")); SFX.chime(); ok31(it.vt); var n = wait60(2, next); confetti(14); run37(T(700), function (u) { in28("fx", gAt(mix47(i ? 482 : 118, 300, u), mix47(118, 298, u), 1 - 0.5 * u, crd41(it.o[i], 0, 0, 26, C41.ok))); }, function () { in28("fx", ""); in28("cd", crd41(it.s.replace("___", it.w), 300, 298, 22, C41.ok)); in28("bg", own42(it.id, 1)); n(); }); say("ok_" + it.id, n); fst69(r + 1, 300, 150, function () {}); }
      else { miss = true; no69(); SFX.boing(); bad(it.xen, it.xzh); say("x_" + it.id, function () { slots(-1); S.busy = false; gtw41(S, my, it.a, 2, tap); ask69(my, S, it.k); }); }
    }
    function next() { later(function () { r++; r < R1.length ? item() : done41(S, "fin1", done); }, T(500)); }
    item();
  }
  /* ---------- game 2: To Whom? The postcard flies into the right mailbox, or into the puddle ---------- */
  function playG2(r, done, first, seen) {
    run++; var my = run, S = { busy: true }, it, miss = false;
    world('<g pointer-events="none"><g id="bg"></g><g id="cd"></g><g id="fx"></g></g>' + '<g id="t0" class="tapc">' + hitAt(150, 240, 150, 170) + '</g><g id="t1" class="tapc">' + hitAt(450, 240, 150, 170) + "</g>" + lay59(["st", "sf"])); in28("st", bar69(5 + r));
    [0, 1].forEach(function (i) { ends37("t", i, tap); });
    function bg(on) { in28("bg", str42() + gAt(300, 304, 1, pdl42()) + gAt(150, 322, 1.1, mbx42("who", on === 0 ? [C41.cl[0], C41.cl[1], "#FFF3B0"] : C41.cl)) + gAt(450, 322, 1.1, mbx42("whom", on === 1 ? [C41.wh[0], C41.wh[1], "#FFF3B0"] : C41.wh))); }
    function item() { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fx", ""); bg(-1); in28("cd", pc42(it.s, 300, 52, 22)); task41(it.q, it.qzh); S.busy = false; gtw41(S, my, it.a, 2, tap); ask69(my, S, it.k); }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); bg(i); SFX.pop(); var ok = i === it.a, tx = ok ? (i ? 450 : 150) : 300, ty = ok ? 222 : 300;
      in28("cd", ""); run37(T(700), function (u) { in28("fx", gAt(mix47(300, tx, u), mix47(52, ty, u), 1 - 0.75 * u, pc42(it.s, 0, 0, 22))); }, function () { in28("fx", ok ? "" : gAt(300, 290, 1, '<g class="pop"><circle cx="-30" cy="-8" r="7" fill="#7FB8E0"/><circle cx="26" cy="-14" r="6" fill="#7FB8E0"/><circle cx="0" cy="-22" r="8" fill="#7FB8E0"/></g>')); in28("cd", pc42(it.s.replace("___", ok ? it.w : "___"), 300, 52, 22, ok ? C41.ok : C41.bad)); });
      if (ok) { mark(!miss, rcq55(it, "ps-")); SFX.chime(); confetti(14); ok31(it.vt); var n = wait60(2, next); say("ok_" + it.id, n); fst69(5 + r + 1, 300, 150, n); }
      else { miss = true; SFX.boing(); bad(it.xen, it.xzh); say("x_" + it.id, function () { in28("fx", ""); bg(-1); in28("cd", pc42(it.s, 300, 52, 22)); S.busy = false; gtw41(S, my, it.a, 2, tap); ask69(my, S, it.k); }); }
    }
    function next() { later(function () { r++; r < R2.length ? item() : done41(S, "fin2", done); }, T(600)); }
    item();
  }
  /* ---------- game 3: Sentence Welder. His, her and their go; whose takes their place; two verbs, two jobs ---------- */
  function inp41(t, y) { var w = wd20(t, 16) + 40; return crd41(t, 12 + w / 2, y, 16, K19, w); }
  function playG3(r, done, first, seen) {
    run++; var my = run, S = { busy: true }, it, miss = false;
    world('<g pointer-events="none"><g id="bg"></g><g id="cd"></g><g id="fx"></g></g>' + [0, 1].map(function (i) { return '<g id="t' + i + '" class="tapc"></g>'; }).join("") + lay59(["st", "sf"])); in28("st", bar69(10 + r));
    [0, 1].forEach(function (i) { ends37("t", i, tap); });
    function fbg(smoke) { in28("bg", fac41({ lab: it.lab, mx: it.a1 ? 90 : 0, smoke: smoke, inn: it.a1 ? inp41(it.a1, 120) + inp41(it.a2, 190) : "" })); }
    function item() {
      it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); task41(it.q, it.qzh); fbg(0);
      in28("cd", it.out ? crd41(it.out, 300, 52, it.out.length > 40 ? 16 : 19) : "");
      if (it.find) { [0, 1].forEach(function (i) { in28("t" + i, crd41(it.o[i], 300, 262 + i * 46, 18, K19, 520) + hitAt(300, 262 + i * 46, 520, 40)); }); }
      else { var bx = it.a1 ? 310 : 200, sp = it.a1 ? 160 : 200; [0, 1].forEach(function (i) { in28("t" + i, tl42(it.o[i], bx + i * sp, 284, it.a1 ? 30 : 26) + hitAt(bx + i * sp, 284, 170, 60)); }); }
      S.busy = false; gtw41(S, my, it.a, 2, tap); ask69(my, S, it.k);
    }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); SFX.pop();
      if (i === it.a) { mark(!miss, rcq55(it, "ps-")); SFX.chime(); in28("cd", crd41(it.res, 300, 52, it.res.length > 40 ? 16 : 19, C41.ok)); in28("fx", '<g class="pop"><circle cx="' + (it.a1 ? 390 : 300) + '" cy="150" r="10" fill="#FFD84D"/><circle cx="' + (it.a1 ? 360 : 270) + '" cy="130" r="6" fill="#FFD84D"/><circle cx="' + (it.a1 ? 422 : 332) + '" cy="126" r="7" fill="#FFD84D"/></g>'); confetti(14); ok31(it.vt); var n = wait60(2, next); say("ok_" + it.id, n); fst69(10 + r + 1, 300, 150, n); }
      else { miss = true; SFX.boing(); fbg(1); bad(it.xen, it.xzh); say("x_" + it.id, function () { item(); }); }
    }
    function next() { later(function () { in28("fx", ""); r++; r < R3.length ? item() : done41(S, "fin3", done); }, T(600)); }
    item();
  }
  /* ---------- game 4: Read It Right! Read the postcard, then give it to the right friend on the street ---------- */
  var PX42 = [120, 300, 480];
  function ppl42(sc, lit) {
    var f = lit == null ? -1 : lit, fr = function (i, h) { return (i === f ? R30(PX42[i] - 70, 150, 140, 176, 14, "#FFF3B0", "#E0A800", 4) : "") + h; };
    if (sc === "dog") return str42() + fr(0, mia42(120, 1, {}, false)) + fr(1, mow42(316, ["Pip"], 0.95)) + fr(2, k41("Ben", 470, 1, {}) + '<path d="M484 274 Q510 296 530 284"' + s19("#2F6FD6", 3) + ' fill="none"/>' + dg42("Rex", 545, 0.7));
    if (sc === "bike") return str42() + fr(0, k41("Ava", 120, 1, {}, gAt(36, -20, 0.7, whl41()))) + fr(1, k41("Kim", 300, 1, {}, gAt(-32, -40, 0.8, wrn41()))) + fr(2, k41("Lily", 480, 1, {}));
    return gdn42({}) + mia42(300, 0.85, { arm: "wave" });
  }
  function playG4(r, done, first, seen) {
    run++; var my = run, S = { busy: true }, it, miss = false;
    world('<g pointer-events="none"><g id="bg"></g><g id="cd"></g><g id="fx"></g></g>' + [0, 1, 2].map(function (i) { return '<g id="t' + i + '" class="tapc"></g>'; }).join("") + lay59(["st", "sf"])); in28("st", bar69(15 + r));
    [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function cards(sel, c) { in28("cd", it.scene === "snt" ? crd41(it.card, 300, 52, 20) + it.o.map(function (o, i) { return crd41(o, 300, 112 + i * 42, 17, i === sel ? c : K19, 520); }).join("") : pc42(it.card, 300, 52, 22, sel == null ? null : c)); }
    function item() {
      it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); in28("fx", ""); in28("bg", ppl42(it.scene)); cards(); task41(it.q, it.qzh);
      [0, 1, 2].forEach(function (i) { in28("t" + i, it.scene === "snt" ? hitAt(300, 112 + i * 42, 520, 36) : hitAt(PX42[i], 238, 140, 176)); });
      S.busy = false; gtw41(S, my, it.a, 3, tap); ask69(my, S, it.k);
    }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); SFX.pop(); var ok = i === it.a;
      if (it.scene !== "snt") in28("bg", ppl42(it.scene, i));
      if (ok) { mark(!miss, rcq55(it, "ps-")); cards(i, C41.ok); if (it.scene !== "snt") run37(T(600), function (u) { in28("fx", gAt(mix47(300, PX42[i], u), mix47(52, 200, u), 1 - 0.7 * u, pc42(it.card, 0, 0, 22, C41.ok))); }, function () { in28("fx", ""); }); SFX.chime(); confetti(16); ok31(it.vt); var n = wait60(2, next); say("ok_" + it.id, n); fst69(15 + r + 1, 300, 120, n); }
      else { miss = true; cards(i, C41.bad); SFX.boing(); if (it.scene !== "snt") in28("fx", pop59(gAt(PX42[i], 200, 1, '<g transform="rotate(-10)">' + R30(-74, -20, 148, 40, 8, "#fff", C41.bad, 5) + tt9("Wrong friend!", 0, 7, 20, C41.bad, 800) + "</g>"))); bad(it.xs[i], "再读一读！"); say("x" + i + "_" + it.id, function () { in28("fx", ""); in28("bg", ppl42(it.scene)); cards(); S.busy = false; gtw41(S, my, it.a, 3, tap); ask69(my, S, it.k); }); }
    }
    function next() { later(function () { r++; r < R4.length ? item() : done41(S, "fin4", done); }, T(600)); }
    item();
  }
  /* ---------- game 5: Proofreader. Mia's last postcard has three mistakes ---------- */
  function playG5(r, done, first, seen) {
    run++; var my = run, S = { busy: true }, it, miss = false, R5 = D.G5;
    world('<g pointer-events="none"><g id="bg"></g><g id="cd"></g><g id="fx"></g></g>' + [0, 1].map(function (i) { return '<g id="t' + i + '" class="tapc"></g>'; }).join("") + lay59(["st", "sf"])); in28("st", bar69(20 + r));
    [0, 1].forEach(function (i) { ends37("t", i, tap); });
    function pcd(fix, c) { var t = it.pre + (fix == null ? it.bad : it.o[fix]) + it.post, fs = 22, w = wd20(t, fs) + 90; var a = wd20(it.pre, fs), b = wd20(fix == null ? it.bad : it.o[fix], fs), x0 = -12 - wd20(t, fs) / 2 + a; return gAt(300, 120, 1, R30(-w / 2, -56, w, 112, 10, "#FFF8E8", "#8A5A34", 5) + R30(w / 2 - 34, -48, 22, 28, 2, "#F48FB1", K19, 2) + tt9("From Mia", -w / 2 + 60, -26, 15, "#8A5A34", 800) + tt9(t, -12, 14, fs, K19, 800) + '<path d="M' + x0 + " 24 H" + (x0 + b) + '"' + s19(c || C41.bad, 4) + "/>"); }
    function item() {
      it = R5[r]; miss = false; title(GAMES[4], (r + 1) + " / " + R5.length); note(""); task41(it.q, it.qzh); in28("bg", tbl42()); in28("cd", pcd());
      [0, 1].forEach(function (i) { in28("t" + i, tl42(it.o[i], 180 + i * 240, 276, 26) + hitAt(180 + i * 240, 276, 210, 60)); });
      S.busy = false; gtw41(S, my, it.a, 2, tap); ask69(my, S, it.k);
    }
    function tap(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); SFX.pop();
      if (i === it.a) { mark(!miss, rcq55(it, "ps-")); in28("cd", pcd(i, C41.ok)); SFX.chime(); confetti(14); ok31(it.vt); var n = wait60(2, next); say("ok_" + it.id, n); fst69(20 + r + 1, 300, 150, n); }
      else { miss = true; SFX.boing(); in28("cd", pcd(i, C41.bad)); bad(it.xen, it.xzh); say("x_" + it.id, function () { in28("cd", pcd()); S.busy = false; gtw41(S, my, it.a, 2, tap); ask69(my, S, it.k); }); }
    }
    function next() { later(function () { r++; r < R5.length ? item() : end42(done); }, T(600)); }
    item();
  }
  /* ---------- the party: the time capsule opens; everybody swing-dances in the garden ---------- */
  function end42(done) {
    run++; var my = run; GT41 = null; gtitle.innerHTML = "<b>📮 Every postcard found its friend!</b><span>每张明信片都送对了！</span>";
    world('<g pointer-events="none">' + gdn42({ sun: 1, hole: 1 }) + gAt(300, 296, 1.2, cap42(1)) + '<g class="sprg12">' + kim42(70, 1, { arm: "up" }) + mia42(150, 1, { arm: "up" }) + "</g>" + '<g class="sng12" style="transform-origin:300px 320px">' + bolt41(240, 1) + "</g>" + '<g class="sprg12" style="animation-delay:.25s">' + k41("Ben", 440, 1, { arm: "up" }) + dno42(530, 0.85) + "</g>" + dg42("Pip", 370, 0.7) + "</g>" + lay59(["fx", "st"])); in28("st", bar69(NS));
    panel.innerHTML = '<div class="q"><div class="task">🎺 <b>Whose plus a thing, who plus a doing!</b><small>whose 后面跟东西，who 后面跟动作！</small></div><div class="note" id="note">' + SONG42.map(function (l) { return "<div>" + l + "</div>"; }).join("") + "</div></div>";
    mus81(4, 40); confetti(40); say("song_plain", function () { if (my !== run) return; later(done, T(FAST ? 100 : 9000)); });
  }
  var SONG42 = ["Whose plus a thing, who plus a doing!", "To whom, for whom, with whom, ring-a-ding!", "The boy whose kite is stuck,", "the friend with whom I walk!"];
  function her42() { return '<svg viewBox="0 0 600 330">' + kill19(gdn42({ hole: 1 }) + bolt41(250, 1.1) + gAt(420, 296, 1.2, cap42(1)) + pc42("To the boy whose kite …", 300, 60, 22) + kim42(90, 1.05, { arm: "wave" }) + dno42(530, 0.85, false)) + "</svg>"; }
  // the star bar: 23 stars in one row
  function bar69(n) { var h = "", i; for (i = 0; i < NS; i++) h += gAt(300 + (i - (NS - 1) / 2) * 15, 15, 0.56, star69(i < n ? "#FFC93C" : "#fff")); return R30(120, 1, 360, 28, 14, "#EAF1FB", "#8A96B0", 3) + h; }
  function fst69(n, x, y, cb) { SFX.chime(); in28("sf", '<g id="s1" transform="translate(' + x + " " + y + ') scale(3.4)">' + star69("#FFC93C") + "</g>"); run37(T(560), function (v) { pos40("s1", mix47(x, 300 + (n - 1 - (NS - 1) / 2) * 15, es39(v)), mix47(y, 15, es39(v)) - 26 * Math.sin(v * 3.14), mix47(3.4, 0.56, v)); }, function () { in28("sf", ""); in28("st", bar69(n)); if (cb) cb(); }); }
