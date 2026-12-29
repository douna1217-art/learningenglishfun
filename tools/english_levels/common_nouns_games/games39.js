  /* ---------- a card with a choice, at the places o.X (all at the height o.y) ---------- */
  function pick37(o) {
    run++; var my = run, done = false; gtitle.innerHTML = "<b>" + o.t[0] + "</b><span>" + o.t[1] + "</span>"; var w = o.w, H = o.h, y = o.y;
    world(o.bg + o.O.map(function (v, i) { return '<g class="tapc pk10" data-i="' + i + '" transform="translate(' + o.X[i] + " " + y + ')"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="14" fill="#fff"' + s19("#FFB020", 5) + "/>" + o.pic(v, i) + "</g>"; }).join("") + '<g id="fx"></g>');
    pn31(o.t[2], o.t[3]); say(o.k);
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked() || done) return; done = true; hush(); SFX.chime(); var v = o.O[+e.getAttribute("data-i")]; e.querySelector("rect").setAttribute("stroke", "#1F9E5A"); e.querySelector("rect").setAttribute("fill", "#DDF7E8"); say(o.say(v), function () { o.cb(v); }); }); });
    window.__k = function () { return { can: my === run && !done, X: o.X, Y: y, k: o.k }; };
  }
  // runs f(u) from 0 to 1 in ms, then cb
  function run37(ms, f, cb) { var my = run, l = 0, g = 0; function s(t) { if (my !== run) return; if (!paused && l) g += t - l; l = t; if (paused) return window.requestAnimationFrame(s); var u = Math.min(1, g / Math.max(1, ms)); f(u); if (u < 1) window.requestAnimationFrame(s); else if (cb) cb(); } window.requestAnimationFrame(s); }
  function ends37(id, i, f) { var e = $(id + i); if (e) e.addEventListener("click", function () { f(i); }); }
  function es39(u) { return u * u * (3 - 2 * u); }
  /* ---------- sounds and pictures ---------- */
  SFX.moo39 = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(150, t); o.frequency.linearRampToValueAtTime(190, t + 0.3); o.frequency.linearRampToValueAtTime(120, t + 1.1); f.type = "lowpass"; f.frequency.value = 620; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.3, t + 0.12); g.gain.linearRampToValueAtTime(0.0001, t + 1.1); o.connect(f); f.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 1.2); };
  SFX.bel39 = function () { [0, 0.22].forEach(function (d) { beepX(1319, d, 0.3, "sine"); }); };
  SFX.chu39 = function () { var c = ac(); if (c) [0, 0.18, 0.36, 0.54].forEach(function (d) { hit4(c, c.destination, c.currentTime + d, "bandpass", 900, 0.1, 0.25); }); };
  SFX.eng39 = function () { for (var i = 0; i < 8; i++) beepX(i % 2 ? 74 : 88, i * 0.1, 0.1, "sawtooth"); };
  SFX.pop39 = function () { beepX(900, 0, 0.05, "sine"); beepX(1500, 0.03, 0.07, "sine"); };
  function bas39(k, o) { return k === "Mia" || k === "Ben" || k === "Kim" || k === "Dad" ? person17(k, { arm: o.arm || "", face: o.face === "o" ? "o" : "" }) : pic39(k, o); }
  function dn39(L, still) { return L.map(function (q, i) { return gAt(q[1], q[2], q[3], '<g class="' + (still ? "" : "chc38") + '" style="animation-delay:-' + (i % 2) * 0.4 + 's">' + (q[0] === "bolt" ? bol37g(0, 0, 0.62) : bas39(q[0], { arm: "up" })) + "</g>"); }).join(""); }
  // somebody does the action v
  function act39(v) {
    var B = function (a, f) { return person17("Ben", { arm: a || "", face: f || "" }); };
    return v === "run" ? '<g class="rnb39">' + side21("Ben", { run: 1 }) + "</g>" : v === "jump" ? '<g class="jmb39">' + B("up") + "</g>" : v === "eat" ? '<g class="brt38">' + B("", "o") + gAt(22, -58, 0.62, pic39("apple")) + "</g>" : act20(function (a, f) { return B(a, f === "sleep" ? "sleep" : f); }, v);
  }
  function trk39(t, u) { // the truck; u = 0..1 the ladder, its foot at (-52, -62)
    var c = "#8A1D10"; return (u > 0 ? '<path d="M-10 -58 V' + (-58 - 108 * u) + " M14 -58 V" + (-58 - 108 * u) + '"' + s19("#5B6B86", 7) + '/><path d="' + [0, 1, 2, 3, 4, 5].map(function (i) { return "M-10 " + (-66 - 17 * i * u) + " H14"; }).join(" ") + '"' + s19("#5B6B86", 5) + "/>" : "") +
      R30(-112, -66, 158, 54, 8, "#FF7A4D", c, 6) + R30(46, -84, 66, 72, 12, "#FF7A4D", c, 6) + R30(56, -76, 46, 34, 6, "#CDEBFF", c, 4) + '<svg x="58" y="-74" width="42" height="30" viewBox="0 0 42 30">' + bol37g(21, 52, 0.4) + "</svg>" + [-74, 74].map(function (x) { return gAt(x, -8, 1, '<circle r="19" fill="#33323F"' + s19("#10131F", 4) + '/><circle r="8" fill="#C9D2E0"/>'); }).join("") + (t ? gAt(-33, -41, 1, sgn39(t, { fs: 34, w: 140, hang: false })) : "");
  }
  var SUS39 = ["wind", "cat", "else"];
  function wnd39() { return '<path d="M-54 -58 H18 Q44 -58 44 -78 Q44 -94 28 -94 Q16 -94 16 -82 M-60 -34 H34 M-50 -10 H8 Q28 -10 28 6 Q28 18 14 18 Q6 18 6 10" fill="none"' + s19("#2F7FE0", 10) + "/>"; }
  function sup39(v) { return (v === "wind" ? gAt(4, 16, 1, wnd39()) : v === "cat" ? gAt(0, 40, 1.15, pic39("cat")) : tt9("?", 0, 30, 120, "#7A3FD0", 800)) + tt9(v === "wind" ? "the wind" : v === "cat" ? "the cat" : "somebody else", 0, 74, v === "else" ? 22 : 26, K19, 800); }
  function tw39(S) { return ["school", "farm", "shop"].map(function (k, i) { return gAt(104 + i * 196, 250, 0.94, plc39(k, { sign: S[i] })); }).join(""); }
  function guess39(cb) { pick37({ t: ["🔎 The lost signs", "牌子不见了", "Who took the signs? <b>Guess!</b>", "谁拿走了镇上的牌子？猜一猜，点一点！"], k: "guess", O: SUS39, X: [108, 300, 492], w: 172, h: 200, y: 176, bg: twn39() + tw39(["", "", ""]), pic: sup39, say: function (v) { return "g_" + v; }, cb: function (v) { my17.g = v; cb(); } }); }

  /* ================= game 1: Ladder Truck. A tap on the right place: the truck drives there and hangs the sign ================= */
  function playG1(r, done, first) {
    if (first && !my17.g) return guess39(function () { playG1(r, done, first); });
    run++; var my = run, S = { busy: true }, it, miss = false, X = [104, 300, 496], TY = 322, tx = 300, sg = {}, GO = { shop: function () { return gAt(34, -58, 1.1, brd39()); }, school: function () { return gAt(36, -46, 1, bok39()); }, farm: function () { return gAt(40, 0, 0.5, pic39("duck")); }, zoo: function () { return gAt(48, 0, 0.55, pic39("penguin")); }, park: function () { return gAt(42, -4, 0.7, pic39("ball")); } };
    world('<g id="bk">' + twn39() + '</g><g id="rw"></g><g id="wh"></g><g id="tk39"></g><g id="fx" pointer-events="none"></g>');
    function row(on) { in28("rw", it.opts.map(function (k, i) { return btn37g("pl" + i, gAt(X[i], 250, 0.94, plc39(k, { sign: sg[k] || "" }) + hitAt(0, -70, 196, 190))); }).join("")); if (on) X.forEach(function (x, i) { ends37("pl", i, go); }); }
    function truck(t, u, x) { if (x !== undefined) tx = x; in28("tk39", gAt(tx, TY, 1, trk39(t, u || 0))); }
    function drive(to, t, cb) { var a = tx; SFX.eng39(); run37(T(Math.abs(to - a) * 2.2 + 120), function (u) { truck(t, 0, a + (to - a) * es39(u)); }, cb); }
    function item() { it = R1[r]; miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("wh", ""); row(1); var a = r ? -140 : tx; truck(it.w, 0, a); if (r) drive(300, it.w); S.busy = false; sayAll((first && !S.told ? ["i1"] : []).concat(["w_" + it.w])); S.told = 1; }
    function live(i) { var k = it.w, x = X[i]; in28("wh", (k === "farm" ? [["cow", -60], ["duck", 66]] : k === "shop" ? [["baker", -58], ["Mia", 60]] : k === "school" ? [["teacher", -58], ["Ben", 58]] : [["monkey", -60], ["penguin", 30]]).map(function (q) { return gAt(x + q[1], 262, 0.72, '<g class="hop38">' + bas39(q[0], { arm: "up" }) + "</g>"); }).join("")); (k === "farm" ? SFX.moo39 : k === "school" ? SFX.bel39 : SFX.cheer)(); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var k = it.opts[i], ok = k === it.w, old = sg[k];
      drive(X[i] - 2, it.w, function () { SFX.whoosh(); run37(T(620), function (u) { truck("", u); in28("fx", gAt(X[i] - 34 * (1 - u), 281 + (250 + SY39[k] * 0.94 - 281) * u, 1, sgn39(it.w, { fs: 32, hang: false }))); }, function () {
        in28("fx", ""); sg[k] = it.w; row(); SFX.shut38();
        if (ok) { S.over = true; mark(!miss, rcq31(it, "lt-")); ok31("<b>" + it.w + "</b>"); say("y_" + it.w); SFX.ding(); sparkle(X[i], 130, true); live(i); later(function () { truck("", 0); }, T(500));
          return later(function () { drive(760, "", function () { r++; if (r >= R1.length) { SFX.cheer(); confetti(40); return later(done, T(900)); } item(); }); }, T(2400)); }
        miss = true; later(function () { // somebody who belongs to the sign comes out of the wrong house
          SFX.boing(); if (it.who === "cow") SFX.moo39(); in28("wh", gAt(X[i] + (i === 2 ? -46 : 46), 272, it.who === "baker" ? 0.66 : 0.8, '<g class="wob39">' + bas39(it.who, { arm: "up", face: "o", bare: 1 }) + GO[k]() + "</g>")); drive(X[i] < 300 ? 480 : 116, "");
          later(function () { say(wrong33("e1_" + it.w + "_" + k), function () { sg[k] = old; row(1); in28("wh", ""); SFX.pop(); truck(it.w, 0); S.busy = false; say("w_" + it.w); }); }, T(700)); }, T(500)); }); });
    }
    pn31("<b>Hang the new signs!</b> Tap the right place!", "这块牌子该挂在哪里？点一点那个地方！", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: 190, O: it.opts, w: it.ans, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 2: Bubble Pop. Pop the noun: the real thing falls into the cart ================= */
  function crt39(L, sq) { return gAt(300, 322, 1, '<g class="' + (sq ? "sqz39" : "") + '">' + L.map(function (w, i) { return gAt(-84 + i * 56, -44, ({ zoo: 0.72, farmer: 0.5, cup: 0.9 })[w] || 0.62, pic39(w)); }).join("") + '<path d="M-124 -52 H124 L108 -10 H-108Z" fill="#C98F55"' + s19("#5A3410", 6) + '/><path d="M-116 -32 H116"' + s19("#5A3410", 4) + "/>" + [-74, 74].map(function (x) { return gAt(x, -4, 1, '<circle r="17" fill="#FFD84D"' + s19("#5A3410", 5) + '/><path d="M-15 0 H15 M0 -15 V15"' + s19("#5A3410", 3) + "/>"); }).join("") + "</g>"); }
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, miss = false, X = [106, 300, 494], Y = 142, got = R2.slice(0, r).map(function (z) { return z.w; }), t0 = Date.now(), hide = -1, sn = 0;
    world(lwn39() + '<g id="ct"></g>' + [0, 1, 2].map(function (i) { return '<g id="bb' + i + '" class="tapc"></g>'; }).join("") + '<g id="fl"></g><g id="fx" pointer-events="none"></g>');
    function bub(i, inn, c) { in28("bb" + i, '<g id="bi' + i + '" class="' + (c || "") + '"><circle r="80" fill="#F2FBFF"' + s19("#4C9BE0", 6) + '/><path d="M-52 -36 Q-40 -56 -18 -62"' + s19("#fff", 9) + '/><path d="M-52 -36 Q-40 -56 -18 -62" fill="none"' + s19("#BDE6FF", 7) + "/>" + (inn || tt9(it.opts[i], 0, 15, Math.min(46, 128 / wd20(it.opts[i], 1)), K19, 800)) + "</g>"); }
    function flo() { if (my !== run) return; if (!paused) { var t = (Date.now() - t0) / 1000; [0, 1, 2].forEach(function (i) { var e = $("bb" + i), w = r === undefined ? 0 : Math.max(0, 1 - (Date.now() - sn) / T(700)); if (e) e.setAttribute("transform", "translate(" + (X[i] + 6 * Math.sin(t * 0.9 + i * 2)).toFixed(1) + " " + (i === hide ? -300 : Y + 10 * Math.sin(t * 1.3 + i * 1.7) + 300 * w * w).toFixed(1) + ")"); }); } window.requestAnimationFrame(flo); }
    // the voice reads the three words, one bubble after the other
    function read(pre) { var my2 = ++S.rd || (S.rd = 1); sayAll(pre || [], function () { (function nx(i) { if (i > 2 || S.rd !== my2 || S.busy) return; var e = $("bi" + i); if (e) e.classList.add("bp39"); say("w_" + it.opts[i], function () { var q = $("bi" + i); if (q) q.classList.remove("bp39"); nx(i + 1); }); })(0); }); }
    function item() { it = R2[r]; miss = false; hide = -1; S.over = false; S.busy = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); sn = Date.now(); in28("fl", ""); in28("ct", crt39(got)); X.forEach(function (x, i) { bub(i); }); read(first && !S.told ? ["i2"] : []); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var w = it.opts[i];
      if (w === it.w) { S.over = true; hide = i; SFX.pop39(); sparkle(X[i], Y, true); mark(!miss, rcq31(it, "bp-")); ok31("<b>" + w + "</b>"); X.forEach(function (x, k) { if (k !== i) later(function () { in28("bb" + k, ""); SFX.pop39(); }, T(500 + k * 160)); });
        in28("fl", '<g id="fa">' + pic39(w, { arm: "up", face: "o" }) + "</g>"); say("y_" + w); var gx = 216 + got.length * 56, s1 = ({ zoo: 1, cup: 1.8 })[w] || 1.1; SFX.whoosh();
        return run37(T(1100), function (u) { var e = $("fa"), q = Math.max(0, (u - 0.25) / 0.75); if (e) e.setAttribute("transform", "translate(" + (X[i] + (gx - X[i]) * q) + " " + (Y + 40 + (238 - Y) * q * q) + ") scale(" + (s1 - (s1 - 0.7) * q) + ")"); }, function () {
          got.push(w); in28("fl", ""); in28("ct", crt39(got, 1)); SFX.boing(); if (w === "duck") SFX.quack && SFX.quack(); in28("fx", gAt(X[i], 120, 1, '<g class="pop28">' + wcd39(w, { fs: 46 }) + "</g>"));
          later(function () { in28("fx", ""); r++; if (r >= R2.length) { SFX.cheer(); confetti(40); return later(done, T(900)); } item(); }, T(1700)); }); }
      miss = true; SFX.boing(); bub(i, '<g transform="translate(0 40) scale(.82)">' + act39(w) + "</g>" + gAt(0, 70, 1, wcd39(w, { fs: 28 })), ({ jump: "jmb39", run: "dsh39", eat: "wob39", sing: "wob39", dance: "wob39", sleep: "" })[w]);
      later(function () { say(wrong33("e2_" + w), function () { bub(i); S.busy = false; read(); }); }, T(900));
    }
    X.forEach(function (x, i) { ends37("bb", i, go); });
    pn31("<b>Pop the noun!</b>", "哪个泡泡里的词是名词（noun）？戳破它！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); read(); });
    window.__b = function () { return { can: can28(my, S) && Date.now() - sn > T(700), X: X, Y: Y, O: it.opts, w: it.ans, r: r, over: S.over, id: it.id }; };
    item(); flo();
  }

  /* ================= game 3: Photo Train. The train is on its way: a tap on a station turns the track ================= */
  var SG39 = ["person", "place", "animal", "thing"], SX39 = 500, SY3 = [46, 125, 204, 283];
  function scn39(g, w) { // what happens at the station g
    var h = R30(-190, -124, 380, 248, 16, "#fff", K39[g][1], 7), s = PL39[w] ? 1.7 : w === "cup" ? 1.9 : 1.25, P = function (x, y) { return gAt(x, y, s, '<g class="wob39">' + pic39(w, { face: "o", bare: 1 }) + "</g>"); }, bg = function (c, f) { return R30(-180, -114, 360, 228, 10, c) + R30(-180, 66, 360, 48, 0, f); };
    if (g === "person") return h + bg("#FFE9C9", "#C98F55") + R30(-160, -100, 190, 96, 6, "#2F7A55", "#5A3410", 7) + tt9("1 + 1", -92, -40, 36, "#fff", 700) + '<path d="M54 -60 V96 M126 20 V96 M54 24 H130"' + s19("#8A5A2E", 13) + "/>" + P(90, 26);
    if (g === "place") return h + bg("#BDE6FF", "#8FD07A") + '<path d="M-168 98 Q-60 64 0 96" fill="none"' + s19("#E8D9A8", 26) + "/>" + '<path d="M-120 86 V10"' + s19("#5A3410", 9) + "/>" + gAt(-112, 0, 1, '<path d="M-46 -20 H40 L62 0 L40 20 H-46Z" fill="#FFF3CF"' + s19("#7A4A1E", 5) + "/>" + gAt(-4, 15, 0.66, grp39("place"))) + P(76, 90);
    if (g === "animal") return h + bg("#C24A3A", "#8A5A2E") + '<path d="M-180 -70 H180 M-180 -20 H180 M-180 30 H180"' + s19("#8A1D10", 5) + "/>" + P(20, 88) + '<path d="M-120 108 Q-130 66 -60 70 Q0 58 60 70 Q140 62 130 108Z" fill="#F0C040"' + s19("#8A5A08", 5) + '/><path d="M-90 96 L-60 78 M-30 98 L-6 76 M30 98 L52 78 M84 98 L104 80"' + s19("#8A5A08", 4) + "/>";
    return h + bg("#FFF0DC", "#E8C79A") + P(0, 40) + '<path d="M-96 20 H96 L82 100 H-82Z" fill="#F08A24"' + s19("#8A4300", 6) + '/><path d="M0 22 V98"' + s19("#FFE98A", 16) + '/><path d="M-96 20 L-140 -14 M96 20 L140 -14"' + s19("#8A4300", 9) + "/>";
  }
  function lok39() { var c = "#14304F"; return R30(-40, -58, 40, 52, 6, "#2F7FE0", c, 5) + R30(-34, -50, 26, 22, 4, "#CDEBFF", c, 3.6) + R30(-2, -42, 46, 36, 10, "#2F7FE0", c, 5) + R30(20, -64, 14, 24, 3, "#FFD84D", c, 4) + [-24, 8, 32].map(function (x) { return '<circle cx="' + x + '" cy="-2" r="11" fill="#E5486A"' + s19(c, 4) + "/>"; }).join(""); }
  function wag39(w, s) { var c = "#14304F"; return gAt(0, 0, s, R30(-64, -14, 128, 14, 5, "#FFD84D", c, 5) + [-38, 38].map(function (x) { return '<circle cx="' + x + '" cy="4" r="11" fill="#E5486A"' + s19(c, 4) + "/>"; }).join("") + gAt(0, -76, 1, pho39(w, 128, 118)) + gAt(0, -152, 1, wcd39(w, { fs: 34 }))); }
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, miss = false, d = -60, go2 = -1, moving = false, LN = 290, FK = 236, BY = 236, bn = {}, last = 0, YY = SY3.map(function (y) { return y; });
    world(lwn39() + '<g id="tr"></g><g id="sts"></g><g id="wg"></g><g id="sc"></g><g id="fx" pointer-events="none"></g>');
    R3.slice(0, r).forEach(function (z) { bn[z.ans] = z.w; });
    function pt(q, i) { if (q <= FK || i < 0) return [q, BY]; var t = Math.min(1, (q - FK) / LN), a = 1 - t, y = YY[i] + 14; return [a * a * a * FK + 3 * a * a * t * 310 + 3 * a * t * t * 300 + t * t * t * 358, a * a * a * BY + 3 * a * a * t * BY + 3 * a * t * t * y + t * t * t * y]; }
    function path(i) { var y = YY[i] + 20; return "M" + FK + " " + (BY + 6) + " C310 " + (BY + 6) + " 300 " + y + " 416 " + y; }
    function tracks() { in28("tr", '<path d="M-10 ' + (BY + 6) + " H" + FK + '" fill="none"' + s19("#5A3410", 13) + "/>" + YY.map(function (y, i) { return '<path d="' + path(i) + '" fill="none"' + s19(i === go2 ? "#FFB020" : "#8A7A66", i === go2 ? 13 : 9) + "/>"; }).join("")); }
    function stations(on) { in28("sts", SG39.map(function (g, i) { return btn37g("st" + i, gAt(SX39, YY[i], 1, (bn[g] ? gAt(-106, 0, 1, pho39(bn[g], 62, 62)) : "") + tag39(g, { w: 166 }) + hitAt(0, 0, 190, 78))); }).join("")); if (on) SG39.forEach(function (g, i) { ends37("st", i, tap); }); }
    function train() { var a = pt(d, go2), z = Math.max(0, Math.min(1, (d - FK) / LN)), b = pt(d - 108 + 46 * z, go2); in28("wg", (S.off ? "" : gAt(b[0], b[1], 1, wag39(it.w, 1 - 0.55 * z))) + gAt(a[0] + 8, a[1] + 4, 1 - 0.35 * z, lok39())); }
    function loop(t) { if (my !== run) return; var dt = Math.min(60, t - (last || t)); last = t; if (!paused && moving) { var lim = go2 < 0 ? FK - 30 : FK + LN; if (d < lim) { d = Math.min(lim, d + dt * (go2 < 0 ? 0.13 : 0.36) * (FAST ? 5 : 1)); train(); if (d >= lim && go2 >= 0) { moving = false; arrive(); } } } window.requestAnimationFrame(loop); }
    function item() { it = R3[r]; miss = false; S.over = false; S.off = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); start(first && !S.told ? ["i3"] : []); S.told = 1; }
    function start(pre) { d = -60; go2 = -1; moving = true; S.busy = false; in28("sc", ""); tracks(); stations(1); train(); SFX.chu39(); sayAll(pre.concat(["w_" + it.w])); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); go2 = i; tracks(); SFX.shut38(); SFX.chu39(); }
    function arrive() {
      var g = SG39[go2]; if (g === it.ans) { S.over = true; bn[g] = it.w; S.off = true; stations(); train(); mark(!miss, rcq31(it, "tr-")); ok31("<b>" + it.w + "</b>"); SFX.bel39(); SFX.ding(); sparkle(SX39 - 60, YY[go2], true); say("g3_" + it.w); if (it.w === "cow") SFX.moo39();
        in28("sc", '<g class="pop28">' + gAt(150, 124, 1, R30(-116, -112, 232, 216, 16, K39[g][2], K39[g][0], 8) + gAt(0, PL39[it.w] ? 44 : 44, PL39[it.w] ? 1.38 : it.w === "cup" ? 1.9 : 0.98, '<g class="hop38">' + pic39(it.w, { arm: "up" }) + "</g>") + gAt(0, 76, 1, wcd39(it.w, { fs: 34, g: g }))) + "</g>");
        return later(function () { r++; if (r >= R3.length) { SFX.cheer(); confetti(40); return later(done, T(1000)); } item(); }, T(2900)); }
      miss = true; SFX.boing(); in28("sc", '<g class="pop28">' + gAt(300, 166, 1.1, scn39(g, it.w)) + "</g>"); later(function () { say(wrong33("e3_" + it.w + "_" + g), function () { start([]); }); }, T(700));
    }
    pn31("<b>Person, place, animal, or thing?</b> Tap the right station!", "小火车该开到哪一站？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { say("w_" + it.w); });
    window.__c = function () { return { can: can28(my, S), X: [SX39, SX39, SX39, SX39], Y: YY, O: SG39, w: it.ans, r: r, over: S.over, id: it.id }; };
    item(); window.requestAnimationFrame(loop);
  }

  /* ================= game 4: My Funny Town. The child picks who, then a name for the sentence; it is acted out at once; at the end the own film ================= */
  function fun39(i, w, on) { // the picture of sentence i with w
    var p = function (o, c, x, y, s) { return gAt(x, y, s, '<g class="' + (c || "") + '">' + pic39(w, o) + "</g>"); };
    if (i === 0) return lwn39() + tre39(90, 246, 1) + tre39(530, 246, 0.9) + (on ? '<g class="rid39">' + gAt(0, 268, 1.2, pic39(w, { arm: "up", bare: 1 })) + gAt(0, 314, 2.1, pic39("bike")) + "</g>" : p({}, "", 170, 244, 1.15));
    if (i === 1) return twn39() + gAt(456, 252, 1.12, plc39("school", on ? { sign: "school" } : { sign: "" })) + (on ? '<g class="wtg39">' + gAt(0, 320, 1.3, '<g class="jmc38">' + pic39(w, { bare: 1 }) + "</g>") + "</g>" : p({}, "", 104, 246, 1.15));
    if (i === 2) return R30(0, 0, 600, 330, 0, "#FFE0EC") + '<rect y="222" width="600" height="108" fill="#C98F55"/><path d="M0 222 H600"' + s19("#7A4A1E", 6) + "/>" + '<path d="M300 -4 V26"' + s19("#5B6B86", 4) + '/><circle cx="300" cy="46" r="22" fill="#C9D2F5"' + s19("#5B6B86", 4) + "/>" + (on ? p({ arm: "up" }, "chc38", 210, 306, 1.5) + gAt(390, 306, 1.6, '<g class="chc38" style="animation-delay:-.4s">' + pic39("cat", { arm: "up" }) + "</g>") + note19(300, 130, "#E5533D") + note19(118, 110, "#2F6FD6") + note19(480, 106, "#8C5BD9") : p({}, "", 180, 246, 1.2));
    return twn39({ night: 1 }) + gAt(452, 252, 1.3, R30(-92, -170, 184, 172, 6, "#FFE0A8", "#7A4A1E", 6) + (on ? R30(-46, -140, 92, 84, 4, "#FFF3B0", "#7A4A1E", 6) + '<svg x="-43" y="-137" width="86" height="78" viewBox="-43 -124 86 78">' + pic39("teacher", { arm: "up" }) + "</svg>" : R30(-46, -140, 92, 84, 4, "#5B6B86", "#7A4A1E", 6))) + (on ? p({ arm: "up", face: "o" }, "brt38", 170, 318, 1.45) + note19(258, 160, "#FFD84D") + note19(300, 110, "#FF9DB5") + note19(84, 130, "#8FE0FF") : p({}, "", 150, 246, 1.15));
  }
  function sen39(w, s, t, y) { return line30([["The " + w + " " + s, ""], t ? [t + ".", "y"] : ["☐", ""]], 300, y, 34, 590); }
  function gap39(w, s, t, y) { // the sentence; the empty place is a box, or the word t in it
    var fs = 32, a = "The " + w + " " + s, A = wd20(a, fs), B = t ? wd20(t + ".", fs) + 26 : 104, W = A + B + 48, k = W > 588 ? 588 / W : 1, x = -W / 2 + 18; D30.g39 = [300 + (x + A + 12 + B / 2) * k, y];
    return gAt(300, y, k, R30(-W / 2, -30, W, 60, 14, "#fff", K19, 5) + tt9(a, x + A / 2, 11, fs, K19, 800) + R30(x + A + 12, -22, B, 44, 9, t ? "#FFE98A" : "#E6ECF6", t ? "#E08A00" : "#5B6B86", 4) + (t ? tt9(t + ".", x + A + 12 + B / 2, 11, fs, K19, 800) : ""));
  }
  function own39() { return my17.e && my17.e.length === 4 ? my17.e : ["cow", "duck", "frog", "dog"]; }
  function playG4(r, done, first) {
    var it = R4[r]; if (r === 0 || !my17.e) my17.e = [];
    pick37({ t: ["4. My Funny Town · " + (r + 1) + " / 4", "我的搞笑小镇", "<b>Pick one!</b> Who is in your funny town?", "选一个，让谁来表演？"], k: "pwho", O: it.A, X: [166, 434], w: 220, h: 236, y: 166, bg: twn39() + tw39(["school", "farm", "shop"]), pic: function (v) { return gAt(0, 58, /^(duck|frog|dog)$/.test(v) ? 1.55 : 1.25, pic39(v)) + tt9(v, 0, 100, 38, K19, 800); }, say: function (v) { return "y_" + v; }, cb: function (w) { gapg39(r, w, done); } });
    if (r === 0 && first) sayAll(["i4", "pwho"]);
  }
  function gapg39(r, w, done) {
    run++; var my = run, it = R4[r], S = { busy: false }, miss = false, X = [108, 300, 492], Y = 286, i4 = D.G4.indexOf(it), H = function (t) { in28("sn", gap39(w, it.s, t, 38)); };
    title(GAMES[3], (r + 1) + " / 4"); world('<g id="bg"></g><g id="bx"></g><g id="sn"></g><g id="cs"></g><g id="fx" pointer-events="none"></g>');
    function bx(h) { in28("bx", h === "" ? "" : gAt(i4 === 1 ? 252 : 404, i4 === 1 ? 166 : 158, 1, '<g class="' + (h ? "pop28" : "bobp34") + '">' + R30(-62, -62, 124, 124, 16, "#FFF6DA", "#E08A00", 6) + (h || tt9("?", 0, 34, 96, "#7A3FD0", 800)) + "</g>")); }
    function cards(on) { in28("cs", on ? it.O.map(function (t, i) { return btn37g("cd" + i, gAt(X[i], Y, 1, wcd39(t, { fs: 40, w: 178 }) + hitAt(0, 0, 186, 80))); }).join("") : ""); if (on) it.O.forEach(function (t, i) { ends37("cd", i, go); }); }
    function base() { in28("bg", fun39(i4, w, 0)); bx(); H(); cards(1); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.whoosh(); var t = it.O[i], g = D30.g39; cards(0); in28("fx", '<g id="fy">' + wcd39(t, { fs: 34 }) + "</g>");
      arc34("fy", [X[i], Y], g, 30, T(420), function () {
        if (t === it.w) { S.over = true; in28("fx", ""); H(t); bx(""); in28("bg", '<g class="pop28">' + fun39(i4, w, 1) + "</g>"); mark(!miss, rcq31({ id: w, tag: "b", q: "Which word fits? The " + w + " " + it.s + " ☐.", opts: it.O, ans: it.w, vt: "The " + w + " " + it.s + " " + it.w + "." }, "ft-")); ok31("<b>" + t + "</b>"); SFX.ding(); my17.e = my17.e.slice(0, r).concat([w]); snd39(i4); var t0 = Date.now();
          return say("s_" + w, function () { later(function () { if (r + 1 >= R4.length) return show39(done); playG4(r + 1, done, false); }, Math.max(T(600), T(4200) - (Date.now() - t0))); }); }
        miss = true; SFX.boing(); in28("fx", ""); bx('<g transform="translate(0 52) scale(.9)">' + act39(t) + "</g>"); arcback(t); later(function () { say(wrong33("e4_" + t), function () { base(); S.busy = false; say("q_" + w); }); }, T(700));
        function arcback(t) { in28("fx", '<g id="fy">' + wcd39(t, { fs: 34 }) + "</g>"); arc34("fy", g, [X[i], Y], 60, T(520)); }
      });
    }
    base(); pn31("<b>Which word fits?</b> Tap it!", "哪个词能放进句子里？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { say("q_" + w); }); say("q_" + w);
    window.__d = function () { return { can: can28(my, S), id: w, O: it.O, w: it.w, X: X, Y: Y, r: r, over: S.over, n: "q_" + w }; };
  }
  function snd39(i) { if (i === 0) SFX.bel39(); else if (i === 1) SFX.bel39(); else if (i === 2) SFX.tune ? SFX.tune() : SFX.chime(); else [523, 587, 659, 784].forEach(function (f, k) { beepX(f, k * 0.25, 0.22, "triangle"); }); }
  // a funny little walking tune for the film (our own), one step = 0.25 s, 32 steps
  var MR39 = [60, 0, 64, 0, 67, 0, 69, 67, 0, 0, 64, 0, 60, 0, 0, 0, 65, 0, 69, 0, 72, 0, 69, 0, 67, 0, 71, 0, 72, 0, 0, 0];
  function mar39(i) { var h = function (n) { return 440 * Math.pow(2, (n - 69) / 12); }; if (MR39[i]) beepX(h(MR39[i]), 0, 0.05, "triangle"); if (i % 4 === 0) beepX(h([48, 43, 48, 43, 41, 48, 43, 48][i / 4]), 0, 0.06, "triangle"); }
  function show39(done) {
    run++; var my = run, E = own39(); gtitle.innerHTML = "<b>🎬 My Funny Town</b><span>我的搞笑小镇</span>"; window.__d = null; window.__f = 0;
    world('<g id="fr"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Enjoy your funny town!</b>", "请欣赏你自己的小电影！"); in28("fr", R30(0, 0, 600, 330, 0, "#3A1F6B") + R30(70, 66, 460, 190, 20, "#FFD84D", "#8A5A08", 8) + tt9("My Funny", 300, 146, 64, K19, 800) + tt9("Town", 300, 220, 72, "#C2263F", 800));
    say("film", function () {
      var over = false; (function beat(i) { if (over || my !== run) return; if (!FAST) mar39(i % 32); later(function () { beat(i + 1); }, T(250)); })(0);
      (function next(i) {
        if (i === E.length) { over = true; SFX.cheer(); confetti(50); return later(function () { end39(done); }, T(1800)); }
        var t = Date.now(), it = D.G4[i]; in28("fr", '<g class="pop28">' + fun39(i, E[i], 1) + gap39(E[i], it.s, it.w, 38) + "</g>"); window.__f = i + 1; say("s_" + E[i], function () { later(function () { next(i + 1); }, Math.max(T(300), T(4200) - (Date.now() - t))); });
      })(0);
    });
  }

  /* ---------- the clues: one tap each ---------- */
  function clu39(n, bg, P, h, en, zh, ok, cb) {
    run++; var my = run, d = 0, open = false; cT31("Clue " + (n + 1), "线索" + "一二三"[n]); world('<g id="bg">' + bg + '</g><g id="tp" class="tapc pk10">' + h + hitAt(P[0], P[1], 200, 170) + '</g><g id="ex"></g><g id="fx" pointer-events="none"></g>');
    pn31(en, zh); say("c" + (n + 1)); $("tp").addEventListener("click", function () { if (my !== run || locked() || d) return; d = 1; hush(); SFX.chime(); ok(); say("c" + (n + 1) + "b", function () { open = true; nx32(cb); }); });
    window.__q = function () { return { can: my === run && !d, P: P, open: open }; };
  }
  function not39(v) { return R30(-88, -96, 176, 192, 14, "#fff", "#5B6B86", 5) + gAt(0, 0, 0.94, sup39(v)) + '<path d="M-60 -66 L60 60 M60 -66 L-60 60"' + s19("#D6321E", 13) + "/>"; }
  function mag39(h) { return '<path d="M74 74 L128 128"' + s19("#5A3410", 24) + '/><circle r="100" fill="#FFF7E6"' + s19("#5A3410", 13) + "/>" + h; }
  function clue1(cb) { var f = [[80, 300, 60], [150, 280, 75], [220, 302, 80], [300, 278, 85], [380, 300, 90], [460, 276, 95], [540, 298, 95]].map(function (q) { return gAt(q[0], q[1], 1.5, '<g transform="rotate(' + q[2] + ')">' + fot39() + "</g>"); }).join(""); clu39(0, lwn39() + gAt(110, 236, 0.8, plc39("shop", { sign: "shop" })) + gAt(480, 236, 0.8, plc39("farm", { sign: "farm" })), [300, 280], f, "<b>Who walked here?</b> Tap the footprints!", "地上有小脚印！点一点，看清楚！", function () { in28("ex", '<g class="pop28">' + gAt(176, 158, 1.05, mag39(gAt(0, 0, 4.6, fot39()))) + "</g>"); later(function () { in28("ex", gAt(176, 158, 1.05, mag39(gAt(0, 0, 4.6, fot39()))) + gAt(452, 160, 1.12, '<g class="pop28">' + not39("cat") + "</g>")); SFX.boing(); }, T(3300)); }, cb); }
  function clue2(cb) { clu39(1, lwn39() + gAt(0, 0, 1, crt39(["duck", "cup", "farmer", "zoo"])), [300, 206], gAt(300, 226, 1.1, '<g class="bobp34">' + ftr39() + "</g>"), "<b>What is that?</b> Tap it!", "小车上有一样奇怪的东西！点一点！", function () { $("tp").innerHTML = ""; in28("ex", '<g class="pop28">' + gAt(176, 158, 1.05, mag39(gAt(0, -8, 1.7, ftr39()))) + "</g>"); later(function () { in28("ex", gAt(176, 158, 1.05, mag39(gAt(0, -8, 1.7, ftr39()))) + gAt(452, 160, 1.12, '<g class="pop28">' + not39("wind") + "</g>")); SFX.boing(); }, T(2400)); }, cb); }
  function clue3(cb) { clu39(2, big39({}), [300, 110], "", "<b>Where are the old signs?</b> Tap the tree!", "旧牌子到底在哪儿？点一点大树！", function () { SFX.whoosh(); in28("ex", '<g class="pop28">' + gAt(300, 112, 1.15, nst39(["farm", "cat", "ball", "duck", "park"])) + "</g>"); sparkle(300, 100, true); }, cb); }

  /* ---------- the end: three taps up the tree, one last sign, and the lights of the town ---------- */
  function lad39(n) { var h = "", i; for (i = 0; i < 11; i++) h += "M152 " + (318 - i * 24) + " H200 "; return '<path d="M152 330 V' + 60 + " M200 330 V" + 60 + '"' + s19("#8A5A08", 8) + '/><path d="' + h + '"' + s19("#8A5A08", 6) + "/>" + gAt(176, [318, 270, 222, 174][n], 1, kmb39(n)); }
  // Kim climbs: from behind, the face to the ladder, hands and feet on the rungs (24 apart)
  function kmb39(n) {
    var r = n % 2 ? -1 : 1, H = "#6B4423", S = "#F6C9A0"; function l(d, c, w) { return '<path d="' + d + '" fill="none"' + s19(K19, w + 5) + '/><path d="' + d + '" fill="none"' + s19(c, w) + "/>"; }
    return '<g transform="scale(' + r + ' 1)">' + l("M-7 -30 Q-13 -16 -9 -4", S, 6) + l("M7 -30 Q18 -34 10 -27", S, 6) + '<ellipse cx="-9" cy="-3" rx="8" ry="4.500" fill="#fff"' + s19(K19, 2.6) + '/><ellipse cx="11" cy="-27" rx="8" ry="4.500" fill="#fff"' + s19(K19, 2.6) + "/>" +
      l("M-13 -52 Q-26 -66 -18 -94", "#FF7A9C", 6) + l("M13 -52 Q28 -58 19 -71", "#FF7A9C", 6) + '<circle cx="-18" cy="-96" r="5.500" fill="' + S + '"' + s19(K19, 2.6) + '/><circle cx="19" cy="-73" r="5.500" fill="' + S + '"' + s19(K19, 2.6) + "/>" +
      '<path d="M-14 -56 Q0 -62 14 -56 L15 -40 L21 -25 Q0 -18 -21 -25 L-15 -40Z" fill="#FF7A9C"' + s19(K19, 2.8) + '/><circle cx="0" cy="-74" r="19" fill="' + H + '"' + s19(K19, 2.8) + '/><path d="M-4 -80 Q-9 -58 -2 -46 Q9 -56 5 -80Z" fill="' + H + '"' + s19(K19, 2.6) + '/><path d="M-7 -81 H8" ' + s19("#FFC93C", 5) + "/></g>";
  }
  function end39(done) {
    run++; var my = run, n = 0, open = false, wt = false, st = 0, miss = false; window.__q = null; gtitle.innerHTML = "<b>🌳 Who is it?</b><span>到底是谁？</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    function tree() { in28("lf", gAt(0, 0, 1, '<g class="' + (n ? "" : "brt38") + '">' + gAt(372, 116, 1.1, nst39(["farm", "cat", "ball", "duck"], n > 2 ? gAt(0, -8, 1.2, '<g class="pop28">' + pie39({ face: "sad" }) + "</g>") : gAt(0, 10, 1.1, pie39({ sil: 1 })))) + "</g>") + lad39(n)); }
    world('<g id="bg">' + big39({ night: 1 }) + '</g><g id="tp" class="tapc pk10">' + hitAt(300, 170, 420, 300) + '<g id="lf"></g></g><g id="ex"></g><g id="fx" pointer-events="none"></g>'); tree();
    pn31("<b>Climb the tree! Tap, tap, tap!</b>", "树上有个小声音！点三下，爬上去看看！"); sayAll(["c4", "end"]);
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || wt || n > 2) return; wt = true; hush(); n++; SFX.boing(); tree(); if (n < 3) return say("l" + n, function () { wt = false; });
      $("tp").style.pointerEvents = "none"; SFX.chime(); task("Hello!", "原来是它！");
      sayAll(["l3", "l4"], function () { ask(); });
      later(function () { in28("lf", gAt(300, 290, 2.3, pie39({ face: "sad" }))); }, T(900));
    });
    var W = ["jump", "bird"];
    function two() { in28("ex", W.map(function (w, i) { return btn37g("bs" + i, gAt([104, 496][i], 150, 1, '<g class="bobp34">' + sgn39(w, { fs: 46, w: 160, hang: false }) + "</g>" + hitAt(0, 0, 190, 120))); }).join("")); W.forEach(function (w, i) { ends37("bs", i, give); }); }
    function ask() { st = 1; two(); task("Which word is the right name? Tap it!", "它是什么？把正确的牌子送给它！"); say("d1"); }
    function give(i) {
      if (my !== run || locked() || st !== 1) return; st = 2; hush(); note(""); if (!i) { SFX.boing(); in28("lf", gAt(300, 290, 2.3, '<g class="jmb39">' + pie39({ arm: "up", face: "o" }) + "</g>")); bad("Jump is an action. Which word names an animal?", "jump（跳）是动作。哪个词是动物的名称？"); return say("ebird", function () { in28("lf", gAt(300, 290, 2.3, pie39({ face: "sad" }))); st = 1; say("d1"); }); }
      note(""); SFX.fanfare(); confetti(50); in28("ex", gAt(300, 52, 1, '<g class="pop28">' + sgn39("bird", { fs: 52, hang: false }) + "</g>")); in28("lf", gAt(300, 312, 2.2, '<g class="hop38">' + pie39({ face: "happy", arm: "up" }) + "</g>")); task("I am a bird!", "它终于知道自己是什么了！");
      say("d2", function () { // the signs come back, one light after the other
        in28("ex", ""); in28("bg", twn39({ night: 1 }) + '<g id="rw">' + tw39(["", "", ""]) + "</g>"); in28("lf", gAt(300, 90, 1, '<g class="bobp34">' + pie39({ face: "happy", arm: "up" }) + "</g>")); task("The signs are back!", "牌子一块一块回来啦！"); var K = ["school", "farm", "shop"];
        [0, 1, 2].forEach(function (i) { later(function () { in28("rw", tw39(K.map(function (k, j) { return j <= i ? k : ""; }))); beepX([523, 659, 784][i], 0, 0.3, "triangle"); sparkle(104 + i * 196, 150, true); }, T(700 + i * 700)); });
        later(function () { say("d3", function () { in28("bg", twn39() + tw39(K)); in28("lf", dn39(PT39)); SFX.cheer(); confetti(60); task("Hooray!", "案子破了！大家一起庆祝！"); say("b4", function () { if (my !== run) return; open = true; nextBtn(function () { song37(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }); }, T(3000)); });
    }
    window.__p = function () { return { can: my === run && !wt && n < 3, open: open, S: [300, 170], n: n, st: st }; };
  }
