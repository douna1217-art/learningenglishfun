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

  /* ================= game 1: Catch the Thief! Three photos show the same thing done before, during and after the show; the walkie-talkie says when the thief does it; one tap on a photo ================= */
  var BX1 = [210, 254, 312, 382]; // the things on the table
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g60(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, nm = 0;
    world(wal60() + lay59(["sh", "wk"]) + '<g id="ph"></g>' + lay59(["big", "se", "fx"]));
    function wk(on) { in28("wk", gAt(50, 326, 0.5, wlk47({ on: on }))); }
    function shelf(n, k) { in28("sh", TO60.map(function (t, i) { return gAt(SX60[i], 320, 1, i < n ? '<g class="' + (i === k ? "gig57" : "") + '">' + TG60[t]() + "</g>" : shd60(TG60[t]())); }).join("")); }
    // ok: the right photo gets a green frame, and nobody is left on it
    function photos(cl, ok) { in28("ph", '<path d="M104 60 H496"' + s19("#E5324E", 3) + "/>" + it.ph.map(function (p, i) { return '<g id="p' + i + '" class="tapc">' + gAt(PX60[i], 154, 1, '<g class="' + (cl || "") + '">' + pht60(scn60(p[0], p[1], it.id, { nobody: ok === i }), 174, ok === i ? "#1F9D55" : "") + gAt(0, -84, 1, pin60()) + "</g>") + hitAt(PX60[i], 154, 192, 200) + "</g>"; }).join("")); it.ph.forEach(function (p, i) { ends37("p", i, pick); }); }
    function item() { it = R1[r]; miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); shelf(r); ask(); }
    function ask() { in28("big", ""); in28("fx", ""); shelf(r); photos(miss ? "wve59" : "pop28"); wk(1); sent(); S.busy = false; read(); if (miss) { var m = my; later(function () { if (m === run && !S.busy) photos(""); }, T(2400)); } }
    function read() { var k = ++S.k || (S.k = 1); wk(1); say("q1_" + it.id, function () { if (k === S.k && !S.busy) wk(0); }); }
    function sent(o) { in28("se", cd60(it.vt, 300, 22, 27, Object.assign({ plain: 1, max: 590 }, o))); }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); wk(0); var z = it.ph[i][0], w = it.ph[i][1]; SFX.pop39();
      if (z === it.ans) { S.over = true; mark(!miss, rcq55(it, "tb-")); ok31("<b>" + it.vt + "</b>"); sent({ plain: 0, pop: 1 }); good1(i, w); } else { miss = true; wrong(z, w); }
    }
    function snd() { it.id === "popcorn" ? SFX.chomp() : it.id === "juice" ? SFX.sip60() : it.id === "drum" ? (SFX.bom57(), later(SFX.bom57, T(200))) : SFX.boing(); }
    // the thief jumps out of the photo, the net falls, the thing flies home to the shelf
    function good1(i, w) {
      var end = wait60(2, function () { r++; r < R1.length ? item() : last(); }), k = TF60[w].k * 1.12, X = PX60[i], tx = SX60[r]; say("q1_" + it.id, end); photos("", i); SFX.boing();
      in28("big", '<g id="th">' + thf60(w, it.id, { f: "o" }) + "</g>");
      run37(T(480), function (u) { pos40("th", X, 256 - 40 * Math.sin(u * 3.14), k * mix47(0.7, 1, u)); }, function () {
        in28("fx", '<g id="nt">' + net60() + "</g>"); SFX.fall47(); pos40("nt", X, -20, 1);
        run37(T(480), function (u) { pos40("nt", X, mix47(-10, 260, u * u), 1); }, function () {
          SFX.plop34(); in28("big", '<g id="th"><g class="wob39">' + thf60(w, it.id, { bare: 1, f: "o" }) + "</g></g>"); pos40("th", X, 256, k); in28("fx", '<g id="nt">' + net60() + '</g><g id="tg">' + TG60[it.id]() + "</g>"); pos40("nt", X, 260, 1);
          SFX.whoosh(); run37(T(850), function (u) { pos40("tg", mix47(X, tx, es39(u)), mix47(236, 320, u) - 110 * Math.sin(u * 3.14), 1.5 - 0.5 * u, 360 * u); }, function () { in28("fx", '<g id="nt">' + net60() + "</g>" + star31(tx - 34, 284, 8, "#FFD23F", "#8A5A00") + star31(tx + 34, 284, 8, "#FFD23F", "#8A5A00")); pos40("nt", X, 260, 1); shelf(r + 1, r); SFX.sqz33(); snd(); confetti(14); later(end, T(900)); });
        });
      });
    }
    // the wrong animal comes out and shows its own photo: Not me!
    function wrong(z, w) {
      var k = TF60[w].k * 1.62, B = pht60(scn60(z, w, it.id), 246), H = [(262 - 140) / k, (190 - 322) / k]; shelf(0); in28("ph", ""); in28("sh", ""); SFX.whoosh();
      in28("big", gAt(300, 154, 1, "") + '<g id="bp">' + B + '</g><g id="th">' + thf60(w, it.id) + "</g>"); snd();
      run37(T(420), function (u) { pos40("bp", mix47(300, 432, es39(u)), 178, mix47(0.7, 1, u)); pos40("th", 140, mix47(420, 322, es39(u)), k); }, function () {
        later(function () { in28("big", '<g id="bp">' + B + '</g><g id="th">' + thf60(w, it.id, { hold: [(300 - 140) / k, (214 - 322) / k], f: "o" }) + "</g>"); pos40("bp", 432, 178, 1); pos40("th", 140, 322, k); in28("fx", '<g class="pop28">' + bub34(140, 76, "Not me!", 27, 0) + "</g>"); SFX.boing(); say("nm" + (nm++ % 3 + 1), function () { later(function () { say(wrong33("e1_" + it.id + "_" + z), ask); }, T(150)); }); }, T(750)); });
    }
    function last() {
      world(the60("before", { moon: false, n: 0, noseats: 1, front: gAt(54, 304, 1.3, thf60("duck", "", { bare: 1 })) + gAt(134, 304, 1.12, thf60("eleph", "", { bare: 1 })) + gAt(470, 304, 1.05, thf60("goat", "", { bare: 1 })) + gAt(550, 304, 1.25, thf60("pig", "", { bare: 1 })) + gtb60(300, 256, 236) + TO60.map(function (t, i) { return gAt(BX1[i], 258, 0.98, '<g class="hpy57' + (i % 2 ? " b" : "") + '">' + TG60[t]() + "</g>"); }).join("") + gAt(290, 328, 0.8, ber60()) }) + '<g class="pop28">' + bub34(110, 136, "Sorry!", 25, -10) + "</g>");
      SFX.fanfare(); confetti(30); later(snore60, T(1500)); say("fin1", function () { later(done, T(400)); });
    }
    pn31("<b>Listen! Tap the photo of the thief!</b>", "听一听，点一点小偷的照片！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); read(); });
    window.__a = function () { return { can: can28(my, S), X: PX60, Y: [154, 154, 154], O: it.ph.map(function (p) { return p[0]; }), w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.id }; };
    item();
  }
  // the things for the show stand on the table; one after the other they are gone; then the wall of the detective
  function open1g60(cb) {
    function tab(n, f) { return the60("before", { moon: false, noseats: 1, n: 0, front: gAt(60, 312, 1.15, fr59("Kim", { f: f, up: f === "o" })) + gAt(140, 312, 1.15, fr59("Ben", { f: f })) + gAt(498, 318, 1.05, ber60()) + gtb60(300, 256, 236) + TO60.map(function (t, i) { return i < n ? "" : gAt(BX1[i], 258, 0.98, TG60[t]()); }).join("") }) + gAt(300, 268, 1, '<g transform="translate(0 6)">' + sgw59("For the show", 0, 0, { fs: 19 }) + "</g>"); }
    world('<g id="a1">' + tab(0, "") + '</g><g id="fx" pointer-events="none"></g>'); SFX.snr59(0.2); var q = "";
    opn60("i1", 0, [0, 1, 2, 3].map(function (i) { return [500 + i * 420, function () { in28("a1", tab(i + 1, "o")); SFX.pop39(); q += txt57("?", BX1[i], 250, 50, "#FFD23F").replace("<text", '<text stroke="#7A1210" stroke-width="8" paint-order="stroke"'); in28("fx", q); }]; }).concat([[3500, function () { SFX.whir(); in28("fx", ""); in28("a1", wal60() + '<path d="M104 60 H496"' + s19("#E5324E", 3) + "/>" + TO60.map(function (t, i) { return gAt(SX60[i], 320, 1, shd60(TG60[t]())); }).join("") + gAt(50, 326, 0.5, wlk47({ on: 1 })) + D.G1[0].ph.map(function (p, i) { return '<g class="pop28" style="animation-delay:' + i * 0.15 + 's">' + gAt(PX60[i], 154, 1, pht60(scn60(p[0], p[1], D.G1[0].id), 174) + gAt(0, -84, 1, pin60())) + "</g>"; }).join("")); }]]), cb);
  }
