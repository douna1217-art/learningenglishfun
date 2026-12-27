  /* ================= game 4: Save the Moon. The picture shows the time; the child puts the word on the switchboard, and the whole theatre does it at once ================= */
  function arm60(c, d, k) { return '<path d="' + d + '" fill="none"' + s19("#1E2A4A", 13) + '/><path d="' + d + '" fill="none"' + s19(c, 8) + "/>"; }
  // a friend with an ice cream in the hand
  function ici60(w, c) { var m = w === "monkey", q = { Kim: "#FF7A9C", Ben: "#2F6FD6" }[w] || B19[w][0]; return (m ? mky60({}) : w === "lion" ? lio60({ bow: 1, crown: 1 }) : fr59(w, { f: "laugh" })) + arm60(q, "M16 -54 Q34 -44 38 -58") + gAt(38, -62, 1, ice60(c)) + hd60(38, -60, m || w === "lion" ? q : "#F6C9A0", "#1E2A4A"); }
  // the rope runs from the moon over the beam into the hands; y: where the moon is; hx: where the hands are
  function pul60(y, x, hx) { return '<path d="M' + x + " " + (y - 50) + " V48 H" + hx + ' V190"' + ' fill="none"' + s19("#4A2C10", 5) + '/><circle cx="' + x + '" cy="48" r="7" fill="#AAB4C6"' + s19("#1E2A4A", 3) + '/><circle cx="' + hx + '" cy="48" r="7" fill="#AAB4C6"' + s19("#1E2A4A", 3) + "/>" + gAt(x, y, 1, mon60(1, 0, {})) + '<path d="M' + x + " " + (y - 44) + ' v-8"' + s19("#4A2C10", 5) + "/>"; }
  function hau60(hx) { return gAt(hx + 24, 240, 1, fr59("Kim", { f: "laugh" })) + arm60("#FF7A9C", "M" + (hx + 12) + " 186 L" + hx + " 178") + hd60(hx, 176, "#F6C9A0", "#1E2A4A") + '<path d="M' + hx + " 190 q-6 24 4 50" + '" fill="none"' + s19("#4A2C10", 5) + "/>"; }
  // the monkey on the swing: hangs from (0, 0); the hands hold the bar
  function swg60(h, L) { return '<path d="M-26 0 V' + L + " M26 0 V" + L + '"' + s19("#4A2C10", 5) + "/>" + (h ? gAt(0, L + 104, 1, h) : "") + '<path d="M-34 ' + L + ' H34"' + s19("#5A3410", 9) + '/><path d="M-34 ' + L + ' H34"' + s19("#FFD23F", 4) + "/>" + (h ? hd60(-19, L) + hd60(19, L) : ""); }
  // what the penguin has drawn: the thing at the right time
  function pic60(id) {
    if (id === "moon") return the60("before", { moon: false, act: "", front: "", top: gAt(0, 0, 1, pul60(132, 250, 528) + hau60(528)) });
    if (id === "monkey") return the60("during", { mx: 420, act: gAt(230, 46, 1, '<g transform="rotate(12)">' + swg60(mky60({ arm: "bar" }), 70) + "</g>") });
    if (id === "ice") return out60(gAt(350, 306, 1.15, ici60("Kim", "#FF9EC4")) + gAt(430, 306, 1.1, ici60("lion", "#8FD6FA")) + gAt(505, 306, 1.15, ici60("Ben", "#B8F08A")), { moon: 1 });
    return the60("during", { lamps: 2, mx: 390, act: gAt(220, 236, 1.12, lio60({ bow: 1, crown: 1, arm: "out", face: "o" }) + gAt(38, 0, 0.92, mic19())) });
  }
  function pap60(h, W, vb) { var H = W * 0.6; return '<g transform="rotate(-1.5)">' + R30(-W / 2 - 9, -H / 2 - 9, W + 18, H + 18, 5, "#fff", "#5B6B86", 5) + sbx60(stl54(h), vb || "72 12 456 273.600", -W / 2, -H / 2, W, H) + R30(-W / 2 - 16, -H / 2 - 15, 38, 14, 2, "#FFD23F", "#8A5A08", 3) + R30(W / 2 - 22, -H / 2 - 15, 38, 14, 2, "#FFD23F", "#8A5A08", 3) + "</g>"; }
  function cart60() { return '<path d="M0 -62 V-108"' + s19("#5A3410", 6) + '/><path d="M-44 -100 Q0 -146 44 -100Z" fill="#FF7AB0"' + s19("#8E1F5B", 4) + '/><path d="M-16 -101 Q-10 -126 0 -122 Q10 -126 16 -101Z" fill="#fff"' + s19("#8E1F5B", 3) + "/>" + R30(-38, -62, 76, 46, 6, "#8FD6FA", "#17507A", 5) + gAt(0, -32, 0.9, ice60()) + '<circle cx="-20" cy="-10" r="10" fill="#FFD23F"' + s19("#1E2A4A", 4) + '/><circle cx="20" cy="-10" r="10" fill="#FFD23F"' + s19("#1E2A4A", 4) + "/>"; }
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g60(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, O = ["before", "during", "after"], miss = false, X = [106, 300, 494], Y = 291;
    world(lay59(["bg", "ac", "pp", "bd"]) + '<g id="tp"></g>' + lay59(["se", "fx"]));
    function keep(n) { return (n > 1 ? gAt(150, 46, 1, swg60("", 50)) : "") + (n > 2 ? gAt(548, 262, 0.85, cart60()) : ""); }
    function th(z, o) { o = o || {}; if (o.moon === undefined) o.moon = r > 0 ? 1 : false; o.act = keep(Math.min(r, 2)) + (o.act || ""); if (r > 2) o.top = gAt(548, 262, 0.85, cart60()) + (o.top || ""); in28("bg", the60(z, o)); }
    function board(z) { in28("bd", R30(-6, 256, 612, 82, 0, "#4A5578", "#1E2A4A", 5) + [24, 203, 397, 576].map(function (x) { return '<circle cx="' + x + '" cy="291" r="8" fill="' + (z ? "#7BE08A" : "#FFD23F") + '"' + s19("#1E2A4A", 4) + "/>"; }).join("")); }
    function plates() { in28("tp", O.map(function (w, i) { return '<g id="pt' + i + '" class="tapc"><g class="' + (miss ? "wve59" : "") + '">' + plt60(w, { plain: 1, fs: 36, w: 158, h: 56 }) + "</g>" + hitAt(0, 0, 184, 84) + "</g>"; }).join("")); O.forEach(function (w, i) { pos40("pt" + i, X[i], Y, 1); ends37("pt", i, pick); }); }
    function sent(on) { in28("se", cd60(it.vt, 300, 24, 32, { hide: !on, pop: on, max: 588 })); }
    function item() { it = R4[r]; miss = false; S.over = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); ask(); }
    function ask() { in28("fx", ""); in28("ac", ""); th("before"); in28("pp", gAt(300, 150, 1, pap60(pic60(it.id), 300, it.id === "moon" ? "40 0 550 330" : "")) + gAt(70, 256, 1.05, pen60({ arm: "wave", face: "happy" }))); board(); plates(); sent(0); S.busy = false; say("q4_" + it.id); }
    function pick(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = O[i], ok = w === it.ans; SFX.bang40 && SFX.lon60(); if (ok) { S.over = true; mark(!miss, rcq55(it, "sm-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
      run37(T(320), function (u) { O.forEach(function (q, j) { pos40("pt" + j, X[j], Y + (j === i ? 0 : 60 * u), j === i ? 1 + 0.14 * Math.sin(u * 3.14) : 1); }); }, function () { in28("tp", gAt(X[i], Y, 1, plt60(w, { plain: !ok, fs: 36, w: 158, h: 56 }))); in28("pp", ""); board(ok); if (ok) { sent(1); SFX.chime(); good(); } else { in28("se", ""); bad(w); } });
    }
    function good() {
      var id = it.id, end = wait60(2, function () { later(function () { r++; r < R4.length ? item() : last(); }, T(400)); }); say("a4_" + id, end);
      if (id === "moon") { th("before"); in28("ac", '<g id="pl"></g>' + hau60(528)); SFX.whoosh(); run37(T(2200), function (u) { var y = mix47(190, 116, es39(u)) - 3 * Math.sin(u * 25); in28("pl", pul60(y, 300, 528)); }, function () { SFX.chime(); confetti(14); end(); }); }
      if (id === "monkey") { th("during", { mx: 420 }); in28("ac", '<g id="sw">' + swg60(mky60({ arm: "bar", face: "o" }), 74) + "</g>"); SFX.fan60(); run37(T(3000), function (u) { pos40("sw", 250, 46, 1, 30 * Math.sin(u * 15.7)); }, function () { SFX.cheer(); confetti(14); end(); }); }
      if (id === "ice") { in28("ac", '<g transform="translate(0 -40)">' + out60(["Kim", "lion", "Ben", "monkey"].map(function (w, i) { return gAt(300 + i * 82, 288, 1.15, '<g class="hpy57' + (i % 2 ? " b" : "") + '">' + ici60(w, ["#FF9EC4", "#8FD6FA", "#B8F08A", "#FFC46B"][i]) + "</g>"); }).join(""), { moon: 1 }) + "</g>"); SFX.chomp(); later(SFX.chomp, T(700)); SFX.apl60(); later(end, T(1900)); }
      if (id === "lamps") { th("during", { lamps: 0, act: gAt(230, 236, 1.12, sng60("during")), mx: 390 }); later(function () { SFX.lon60(); th("during", { lamps: 2, act: gAt(230, 236, 1.12, sng60("during")), mx: 390, mo: { rope: 72 } }); in28("fx", [[330, 92], [452, 84], [444, 164]].map(function (q) { return gAt(q[0], q[1], 1, '<g class="wve59">' + star31(0, 0, 9, "#fff", "#4E9CC9") + "</g>"); }).join("")); tun60(0); later(end, T(1900)); }, T(500)); }
    }
    function bad(w) {
      var id = it.id, tell = function (ms) { later(function () { say(wrong33("e4_" + it.ans + "_" + w), ask); }, T(ms)); };
      if (id === "moon") {
        if (w === "during") { th("during", { moon: false }); in28("ac", '<g id="pl"></g>' + hau60(528)); SFX.crt60(); run37(T(1700), function (u) { var y = mix47(204, 172, es39(u)); in28("pl", pul60(y, 280, 528) + gAt(280, y - 40, 0.76, lio60({ bow: 1, crown: 1, arm: "out", face: "o" })).replace(/^/, "")); if (u > 0.5 && !S.g) { S.g = 1; SFX.boi55(); } }, function () { S.g = 0; tell(500); }); }
        else { th("after", { moon: false, n: 0 }); in28("ac", '<g id="pl"></g>' + hau60(528) + '<g id="sna">' + gAt(0, 0, 0.9, snl60({})) + "</g>"); run37(T(1700), function (u) { in28("pl", pul60(mix47(190, 116, es39(u)), 300, 528)); pos40("sna", mix47(120, 170, u), 252, 1); }, function () { SFX.fall47(); tell(300); }); }
      }
      if (id === "monkey") {
        if (w === "before") { th("before"); in28("ac", '<g id="sw">' + swg60(mky60({ arm: "bar", face: "o" }), 74) + "</g>"); SFX.whoosh(); run37(T(800), function (u) { pos40("sw", 250, 46, 1, 34 * Math.sin(u * 4.7)); }, function () { SFX.bang40(); in28("ac", gAt(330, 236, 1.1, '<g class="wob39"><path d="M-40 -6 Q-52 -66 -30 -100 Q0 -122 30 -100 Q52 -66 40 -6 q-13 12 -27 0 q-13 12 -26 0 q-13 12 -27 0Z" fill="#E0452F"' + s19("#7A1210", 5) + '/><path d="M-20 -14 Q-28 -60 -14 -96 M20 -14 Q28 -60 14 -96"' + ' fill="none"' + s19("#A81E16", 4) + '/><g transform="translate(0 34) scale(.9)">' + sbx60(mky60({ face: "o" }), "-34 -112 68 56", -34, -112, 68, 56) + "</g></g>")); in28("fx", bmp59(262, 116) + bmp59(396, 112)); tell(900); }); }
        else { th("after"); in28("ac", '<g id="sw">' + swg60(mky60({ arm: "bar", face: "o" }), 74) + "</g>"); SFX.whoosh(); run37(T(900), function (u) { pos40("sw", 250, 46, 1, 34 * Math.sin(u * 4.7)); }, function () { SFX.plop34(); in28("ac", gAt(330, 240, 1.15, mky60({ face: "o", arm: "out" }) + gAt(0, -98, 1.2, bou60()) + flw60("#FF7AB0", 20).replace("<g ", '<g style="translate:-34px -4px" ') + gAt(30, -6, 1.2, flw60("#FFD23F", 40)))); tell(900); }); }
      }
      if (id === "ice") { // the ice cream lands in the wrong place
        var hat = '<g transform="translate(4 -96) rotate(176) scale(1.5)">' + ice60() + "</g>";
        if (w === "during") { th("during", { mx: 440, act: gAt(230, 236, 1.12, '<g class="sng12">' + lio60({ bow: 1, arm: "out", face: "o" }) + hat + '<path d="M-14 -84 q-3 14 3 20 M12 -82 q4 10 0 16"' + ' fill="none"' + s19("#FF9EC4", 7) + "/></g>") + gAt(284, 236, 1.2, mic19()) }); SFX.plop34(); tun60(1); tell(1500); }
        else { th("before", { act: "", n: 0, top: gAt(230, 292, 1.05, fr59("Kim", { f: "o" }) + hat) + gAt(360, 292, 1.05, '<g class="wob39">' + lio60({ bow: 1, face: "o" }) + hat + "</g>") }); SFX.plop34(); later(SFX.plop34, T(300)); tell(1500); }
      }
      if (id === "lamps") {
        th(w, { lamps: 2, n: 0, mx: 390, act: "" }); SFX.lon60(); later(function () { SFX.crt60(); SFX.lon60(); th("during", { lamps: 1, mx: 390, moon: 0.95, act: gAt(230, 236, 1.12, sng60("during")) }); var k = 0; run37(T(2200), function (u) { var n = Math.floor(u * 6); if (n > k) { k = n; th("during", { lamps: 1, mx: 390, moon: 0.95 - n * 0.11, drops: 3, pud: 30 + n * 14, act: gAt(230, 236, 1.12, lio60({ bow: 1, crown: 1, face: "o" })) }); SFX.plp60(1); } }, function () { tell(200); }); }, T(1300));
      }
    }
    function last() {
      r = 4; ["pp", "bd", "tp", "se", "fx", "ac"].forEach(function (k) { in28(k, ""); }); in28("bg", the60("after", { act: gAt(150, 46, 1, swg60("", 50)) + gAt(180, 238, 0.92, '<g class="hpy57">' + mky60({ arm: "up" }) + "</g>") + gAt(420, 238, 0.92, '<g class="hpy57 b">' + pen60({ arm: "up", face: "happy" }) + "</g>"), noseats: 1, front: gAt(60, 318, 1.1, '<g class="hpy57">' + fr59("Kim", { up: 1, f: "laugh" }) + "</g>") + gAt(150, 318, 1.1, '<g class="hpy57 b">' + fr59("Ben", { up: 1, f: "laugh" }) + "</g>") + gAt(300, 322, 1.15, '<g class="hpy57">' + lio60({ bow: 1, crown: 1, arm: "up" }) + "</g>") + gAt(500, 320, 1.1, ber60()) }));
      SFX.fanfare(); SFX.cheer(); confetti(50); later(snore60, T(2600)); say("fin4", function () { later(function () { end60(done); }, T(500)); });
    }
    pn31("<b>Look at the picture! Tap the word!</b>", "看看图上是什么时候，再点一个词！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: [Y, Y, Y], O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q4_" + it.id }; };
    item();
  }
  function open4g60(cb) {
    world('<g id="a1">' + the60("before", { moon: false }) + "</g>" + lay59(["ac", "fx", "hd"])); var W = '<g id="mw">' + trn60("") + gAt(-37, -62, 0.95, mon60(1, 0, {})) + "</g>"; in28("ac", W + '<g id="pn6">' + pen60({ arm: "wave", face: "happy" }) + "</g>");
    run37(T(2200), function (u) { pos40("mw", mix47(-60, 240, es39(u)), 322, 1.2); pos40("pn6", mix47(-180, 110, es39(u)), 322 - 4 * Math.abs(Math.sin(u * 20)), 1.05); });
    opn60("i4", 3, [[2900, function () { SFX.whoosh(); in28("fx", gAt(330, 140, 1, '<g class="pop28">' + pap60("", 260) + '<path d="M-60 20 Q-30 -40 0 10 T60 -10"' + ' fill="none"' + s19("#8A4FE0", 9) + "/></g>")); }], [5600, function () { in28("fx", $("fx").innerHTML + [330].map(function (x) { return gAt(x, 286, 1, plt60("", { plain: 1, w: 158, h: 56 }) + '<path d="M-36 0 H36"' + s19("#5B6B86", 9) + "/>"); }).join("")); hnd60(344, 292); }]], cb);
  }
