  // the pet of the whole house: the bear sleeps; the snore gets louder
  function snore60() { SFX.snr59(0.35); }
  // two or more things must be ready before f runs
  function wait60(n, f) { var k = 0; return function () { if (++k === n) f(); }; }
  // where a finger is on the picture
  function at60(e) { var b = $("sv").getBoundingClientRect(), k = 600 / b.width; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; }
  // follows one finger from pointerdown until it is up: mv(x, y), up(x, y, cancelled)
  function drag60(id, dn, mv, up) {
    $(id).addEventListener("pointerdown", function (e) {
      var q = at60(e), pid = e.pointerId; if (dn(q[0], q[1]) === false) return; e.preventDefault();
      function m(ev) { if (ev.pointerId !== pid) return; if (!$("sv")) return u(ev); var z = at60(ev); mv(z[0], z[1]); }
      function u(ev) { if (ev.pointerId !== pid) return; window.removeEventListener("pointermove", m); window.removeEventListener("pointerup", u); window.removeEventListener("pointercancel", u); if (!$("sv")) return; var z = at60(ev); up(z[0], z[1], ev.type !== "pointerup"); }
      window.addEventListener("pointermove", m); window.addEventListener("pointerup", u); window.addEventListener("pointercancel", u);
    });
  }

  /* ================= game 1: Turn Back Time. The child turns the crank, the film of last night runs on and back; the child stops at the right time ================= */
  var MX60 = 503, MY60 = 196, FX60 = [22, 51, 372, 204.6]; // the crank; where the film is shown
  // the film at the moment p (0 ... 1): nothing moves by itself
  function flmst60() { // the parts that change have ids
    var L = function (k) { return '<g id="' + k + '"></g>'; };
    return stl54(gdn60()) + '<ellipse cx="36" cy="262" rx="38" ry="11" fill="#8A5628"' + s19("#4A2C10", 4) + "/>" + L("fpg") + L("fbk") + flo60() + L("ffl") + '<g id="fac"><g id="fa2"></g></g>' + L("fcu") + L("fla") + frm60() + L("fen") + L("fau") + L("fpo") + L("fmo");
  }
  function zon60(p) { return p < 0.335 ? "before" : p < 0.665 ? "during" : "after"; }
  function film60(F, p) {
    var u = p < 0.3 ? 0 : p < 0.37 ? (p - 0.3) / 0.07 : 1, on = p > 0.315 && p < 0.665 ? 1 : 0, n = p < 0.3 ? Math.round(p / 0.3 * 8) : 8, cl = p > 0.67, fl = p > 0.69 ? Math.min(9, Math.ceil((p - 0.69) / 0.018)) : 0, ac = p < 0.3 ? 0 : p < 0.665 ? 1 : 2, i, s = "", v;
    if (F.u !== u) { F.u = u; in28("fcu", cur60(u)); } if (F.on !== on) { if (F.on !== undefined) SFX.lon60(); F.on = on; in28("fbk", bak60(on)); in28("fla", lms60(on)); }
    if (F.n !== n || F.cl !== cl) { F.n = n; F.cl = cl; in28("fau", stl54(aud60(n, cl))); } if (F.en !== cl) { F.en = cl; in28("fen", cl ? enb60(1) : ""); } if (F.fl !== fl) { F.fl = fl; in28("ffl", flr60(fl)); }
    if (F.ac !== ac) { F.ac = ac; in28("fa2", ac === 1 ? stl54(lio60({ bow: 1, crown: 1, arm: "out", face: "o" }) + gAt(38, 0, 0.92, mic19())) : ac ? stl54(lio60({ bow: 1, crown: 1 })) : ""); }
    if (ac === 1) pos40("fac", 300 + 26 * Math.sin(p * 74), 236 - 9 * Math.abs(Math.sin(p * 148)), 1.2); if (ac === 2) { v = Math.abs(Math.sin((p - 0.665) * 30)); $("fac").setAttribute("transform", "translate(300 236) scale(1.2 " + (1.2 - 0.3 * v).toFixed(3) + ")"); }
    // the pig comes out of the mud before the show (or jumps back)
    v = Math.max(0, Math.min(1, (p - 0.05) / 0.09)); if (F.pg !== (v > 0.5)) { F.pg = v > 0.5; in28("fpg", '<g id="pgg">' + stl54(pig37({ arm: "up" })) + (F.pg ? "" : '<path d="M-29 -4 Q-34 -40 -20 -46 Q0 -34 20 -46 Q34 -40 29 -4Z M-18 -82 q8 -10 18 0 q-2 10 -9 9 q-9 0 -9 -9Z" fill="#8A5628"/>') + "</g>"); } pos40("pgg", 36 + 6 * v, 262 - 50 * Math.sin(v * 3.14), 0.62);
    // the guests eat popcorn; it flies out of the mouths again when the film runs back
    if (p > 0.36 && p < 0.66) for (i = 0; i < 8; i++) { v = (p * 26 + i * 0.37) % 1; s += '<circle cx="' + (41 + 74 * i + 28 - 26 * v).toFixed(1) + '" cy="' + (292 - 26 * v - 34 * Math.sin(v * 3.14)).toFixed(1) + '" r="6" fill="#FFF6D6"' + s19("#C99A00", 2.4) + "/>"; } if (F.po || s) in28("fpo", s); F.po = !!s;
  }
  function mch1g60(w) { // the big machine with the crank at (MX60, MY60)
    return '<path d="M452 300 L440 324 M556 300 L568 324"' + s19("#1E2A4A", 13) + "/>" + '<g id="q0">' + rel60() + '</g><g id="q1">' + rel60() + "</g>" + R30(414, 112, 178, 192, 14, "#3F8F8A", "#12403E", 6) + '<path d="M414 150 L394 138 V188 L414 176Z" fill="#FFD23F"' + s19("#12403E", 5) + '/><circle cx="' + MX60 + '" cy="' + MY60 + '" r="68" fill="#2F706C"' + s19("#12403E", 5) + '/><g class="' + (w ? "wve59" : "") + '"><g id="ck">' + crk1g60() + "</g></g>";
  }
  function crk1g60() { return '<path d="M0 0 V-52"' + s19("#1E2A4A", 20) + '/><path d="M0 0 V-52"' + s19("#AAB4C6", 11) + '/><circle r="14" fill="#5B6B86"' + s19("#1E2A4A", 5) + '/><circle cy="-56" r="25" fill="#E5483D"' + s19("#7A1210", 5) + '/><circle cx="-8" cy="-64" r="6" fill="#fff"/>'; }
  function room60() { return R30(0, 0, 600, 330, 0, "#6C5BA8") + '<path d="M0 268 H600 V330 H0Z" fill="#B97A48"/><path d="M0 268 H600"' + s19("#5A3410", 5) + '/><path d="M0 298 H600"' + s19("#8E5A2A", 3) + "/>"; }
  function scr60(id) { return R30(8, 43, 400, 221, 8, "#1E2A4A") + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return R30(11, 52 + i * 27, 8, 14, 2, "#fff") + R30(397, 52 + i * 27, 8, 14, 2, "#fff"); }).join("") + sbx60("", "0 0 600 330", FX60[0], FX60[1], FX60[2], FX60[3], id); }
  var BO60 = [["red", "drum"], ["blue", "hat"], ["green", "ladder"], ["yellow", "bubbles"]];
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g60(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, F = {}, p = [0.12, 0.8, 0.5, 0.2][r] || 0.12, a = 0, mvd = 0, tk = 0, dn = 0, tkA = 0, lA = 0, t0 = 0;
    world(room60() + scr60("flm") + '<g id="mc"></g>' + lay59(["bo", "se", "fx"]) + '<g id="cz" class="tapc" style="touch-action:none;cursor:grab">' + hitAt(MX60, MY60 + 6, 188, 216) + "</g>" + lay59(["ax"]));
    in28("flm", flmst60()); mach(0);
    function mach(w) { in28("mc", mch1g60(w)); turn(0); }
    function turn(d) { a += d; pos40("ck", MX60, MY60, 1, a); pos40("q0", 456, 86, 0.78, a * 0.6); pos40("q1", 548, 86, 0.78, a * 0.6); var k = Math.floor(a / 30); if (k !== tkA) { tkA = k; SFX.crk60(); } }
    function boxes(op, sh) { in28("bo", BO60.map(function (q, i) { return gAt(54 + i * 96, 325, 0.64, '<g class="' + (sh === i ? "gig57" : "") + '">' + bx60(q[0], { open: i < op, "in": PP60[q[1]]() }) + "</g>"); }).join("")); }
    function item() { it = R1[r]; miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fmo", ""); boxes(r); film60(F, p); ask(); }
    function ask() { in28("fmo", ""); in28("fx", ""); mach(miss); sgn(); mvd = 0; S.z0 = zon60(p); S.busy = false; sent(); say("q1_" + it.id); }
    function sent(o) { in28("se", cd60(it.vt, 300, 23, 27, Object.assign({ plain: 1, max: 580 }, o))); }
    function sgn() { in28("ax", sgw59("Turn!", MX60, 306, { fs: 24, cls: miss ? "wve59" : "" })); }
    function roll(d) { p += d / 1000; if (p < 0.02) { d -= (p - 0.02) * 1000; p = 0.02; } if (p > 0.98) { d -= (p - 0.98) * 1000; p = 0.98; } mvd += Math.abs(d); turn(d); film60(F, p); }
    drag60("cz", function (x, y) { if (!can28(my, S) || S.rw) return false; dn = 1; tk++; t0 = mvd; lA = Math.atan2(y - MY60, x - MX60); hush(); return true; }, function (x, y) {
      if (!can28(my, S)) return; var dx = x - MX60, dy = y - MY60; if (Math.hypot(dx, dy) < 12) return; var n = Math.atan2(dy, dx), d = (n - lA) * 57.3; if (d > 180) d -= 360; if (d < -180) d += 360; lA = n; roll(Math.max(-60, Math.min(60, d)));
    }, function () { dn = 0; if (!can28(my, S)) return; if (mvd - t0 < 8) half(); else stop(); });
    // a tap turns the crank half a turn by itself; at the end the film runs back to the start
    function half() { var k = ++tk, end = p > 0.9, m = end ? -860 : 170, l = 0; S.rw = end; run37(T(end ? 1000 : 600), function (u) { if (k !== tk || !can28(my, S)) return; roll(m * u - l); l = m * u; }, function () { S.rw = 0; if (k === tk && can28(my, S)) stop(); }); }
    // the film stands still: after a moment the choice counts; whoever takes the crank again goes on turning
    function stop() { var k = ++tk; later(function () { if (k !== tk || dn || !can28(my, S)) return; var z = zon60(p); if (z === S.z0 && mvd < 130) return; pick(z); }, T(850)); }
    function pick(z) {
      S.busy = true; hush(); note(""); in28("ax", ""); var ok = z === it.ans, q = p, b = z === "before" ? [0.05, 0.27] : z === "during" ? [0.4, 0.62] : [0.78, 0.95]; b = Math.max(b[0], Math.min(b[1], p)); if (ok) { S.over = true; mark(!miss, rcq55(it, "tb-")); ok31("<b>" + it.vt + "</b>"); sent({ plain: 0, pop: 1 }); } else miss = true;
      run37(T(260), function (u) { p = mix47(q, b, u); film60(F, p); }, function () { ok ? good1() : wrong(z); });
    }
    function mon(h, x, y, k) { in28("fmo", '<g id="mm">' + h + "</g>"); pos40("mm", x, y, k); }
    function bx(o) { return gAt(132, 324, 1.35, bx60(it.c, o)); }
    function good1() {
      var end = wait60(2, function () { r++; r < R1.length ? item() : last(); }), w = it.id; say("q1_" + w, end); SFX.pop39(); in28("fmo", bx({ open: 1 }) + '<g id="mm">' + mkc60(w) + "</g>");
      run37(T(1500), function (u) { pos40("mm", mix47(680, 268, u), 326 - 8 * Math.abs(Math.sin(u * 22)), 1.7); }, function () {
        if (w === "hat") SFX.fall47(); else if (w === "bubbles") SFX.boi55(); else SFX.whoosh();
        in28("fmo", '<g id="mm">' + gAt(0, 0, 1, mky60({ arm: w === "hat" ? "up" : "wave", face: w === "hat" ? "o" : "" })) + '</g><g id="pp">' + PP60[w]() + "</g>" + bx({ open: 1 }) + (w === "bubbles" ? [[92, 196, 18], [140, 150, 24], [186, 190, 15], [60, 140, 14], [200, 128, 18]].map(function (q) { return bbl60(q[0], q[1], q[2]); }).join("") : "")); pos40("mm", 268, 326, 1.7); pos40("pp", 206, 264, 1.2);
        run37(T(700), function (u) { pos40("pp", mix47(206, 132, u), mix47(264, 296, u) - 70 * Math.sin(u * 3.14), 1.15); }, function () { SFX.plop34(); in28("fmo", '<g id="mm">' + mky60({ arm: "wave" }) + "</g>" + bx()); pos40("mm", 268, 326, 1.7);
          boxes(r, r); SFX.sqz33(); later(function () { boxes(r + 1); SFX.boing(); in28("fx", '<g id="pq">' + gAt(0, 0, 0.7, PP60[w]()) + "</g>" + star31(54 + r * 96 - 34, 262, 8, "#FFD23F", "#8A5A00") + star31(54 + r * 96 + 34, 262, 8, "#FFD23F", "#8A5A00")); run37(T(800), function (u) { pos40("pq", 54 + r * 96, 300 - 70 * Math.sin(u * 3.14), 1); }, function () { in28("fx", ""); if (w === "drum") { SFX.bom57(); later(SFX.bom57, T(250)); } confetti(12); later(end, T(400)); }); }, T(600)); });
      });
    }
    function wrong(z) { mon(mky60({ arm: "wave", pop: 1 }), 300, 420, 1.9); SFX.gig55(); run37(T(450), function (u) { pos40("mm", 300, mix47(440, 330, es39(u)), 1.9); }, function () { mon('<g class="wob39">' + mky60({ arm: "wave", pop: 1, face: "o" }) + "</g>", 300, 330, 1.9); SFX.chomp(); later(function () { say(wrong33("e1_" + it.ans + "_" + z), ask); }, T(900)); }); }
    function last() {
      r = 3; ["mc", "se", "fx", "ax", "bo"].forEach(function (k) { in28(k, ""); }); world(the60("before", { cur: 1, moon: false, n: 0, noseats: 1, act: [["drum", 186], ["hat", 272], ["ladder", 350], ["bubbles", 418]].map(function (q, i) { return gAt(q[1], 238, 0.92, '<g class="hpy57' + (i % 2 ? " b" : "") + '">' + PP60[q[0]]() + "</g>"); }).join(""), front: gAt(40, 320, 0.95, fr59("Kim", { up: 1, f: "laugh" })) + gAt(108, 322, 0.95, fr59("Ben", { up: 1, f: "laugh" })) + gAt(240, 326, 0.8, mky60({ arm: "wave" })) + gAt(340, 326, 0.8, sit46("dog", {})) + gAt(478, 318, 1.15, ber60()) }));
      SFX.fanfare(); confetti(30); later(snore60, T(1500)); say("fin1", function () { later(done, T(400)); });
    }
    pn31("<b>Listen! Turn the film, then stop!</b>", "听一听，把手柄转一转，转到对的时间就松手！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q1_" + it.id); });
    window.__a = function () { return { can: can28(my, S) && !dn, X: [MX60, MX60, MX60], Y: [MY60, MY60, MY60], O: ["before", "during", "after"], w: it.ans, r: r, over: S.over, id: it.id, z: zon60(p), p: p, n: "q1_" + it.id }; };
    item();
  }
  function open1g60(cb) {
    world('<g id="a1">' + the60("before", { cur: 1, moon: false, noseats: 1, front: gAt(84, 318, 1.15, fr59("Kim", { f: "o" })) + gAt(168, 318, 1.15, fr59("Ben", { f: "o" })) + gAt(500, 318, 1.1, ber60()) }) + '</g><g id="fx" pointer-events="none"></g><g id="hd" pointer-events="none"></g>'); SFX.snr59(0.2);
    later(function () { in28("fx", [180, 260, 340, 420].map(function (x, i) { return '<g class="pop28" style="animation-delay:' + i * 0.12 + 's">' + txt57("?", x, 200, 64, "#FFD23F").replace("<text", '<text stroke="#7A1210" stroke-width="9" paint-order="stroke"') + "</g>"; }).join("")); }, T(900));
    var F = {}, p = 0.1, a = 0, spin = function (d) { a += d; p = Math.max(0.03, Math.min(0.96, p + d / 1000)); pos40("ck", MX60, MY60, 1, a); pos40("q0", 456, 86, 0.78, a * 0.6); pos40("q1", 548, 86, 0.78, a * 0.6); if ($("flm")) film60(F, p); };
    opn60("i1", 0, [[4100, function () { SFX.whir(); in28("fx", ""); in28("a1", room60() + scr60("flm") + mch1g60(0)); in28("flm", flmst60()); spin(0); }], [6200, function () { in28("hd", '<g id="hn">' + hnp57() + "</g>"); var l = 0; run37(T(1900), function (u) { var m = 620 * es39(u); spin(m - l); l = m; var t = (a - 90) / 57.3; pos40("hn", MX60 + 56 * Math.cos(t), MY60 + 56 * Math.sin(t), 1); if (Math.random() < 0.2) SFX.crk60(); }, function () { run37(T(500), function (u) { pos40("hn", MX60 + 56, MY60 + 60 * u, 1); }); }); }]], cb);
  }
