  /* ================= game 1: The Crane. The child presses a picture on the desk, and the big toy crane really does it ================= */
  var CX91 = [130, 290], DX91 = [104, 300, 496], FY91 = 168, K91 = 0.8;
  function bot91(dy) { return FY91 + K91 * (-6 - dy); }
  function playG1(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open1g91(function () { playG1(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = DX91, Y = [253, 253, 253], C = { x: 0, y: 0, w: "", c: [], in: "", hx: 0, hy: 0, grip: 0, off: 0 }, V = [0.84, 0, 30];
    world('<g pointer-events="none"><g id="wo">' + R30(-10, -200, 760, 368, 0, "#4A5B9C") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return R30(i * 60 + 22, -200, 14, 368, 0, "#5567AA"); }).join("") + R30(-10, FY91 - 6, 760, 200, 0, "#7A6580", "#33294A", 5) + '<g id="sh"></g><g id="wa"></g><g id="ca"></g><g id="cb"></g><g id="fr"></g><path d="M-10 6 H740"' + s19(K19, 14) + '/><path d="M-10 6 H740"' + s19("#F7C948", 7) + '/><g id="cl"></g><g id="wx"></g></g></g>' + '<g id="dk"><g pointer-events="none">' + R30(-6, 174, 612, 170, 10, "#5B6585", K19, 5) + "</g>" + '<g id="cd" pointer-events="none"></g>' + hits69(3) + "</g>" + lay59(["st", "sf", "tg"])); in28("st", bar69(r)); [0, 1, 2].forEach(function (i) { ends37("t", i, tap); });
    function cam(s, x, y, ms, cb) { var a = V.slice(); V = [s, x, y]; if (!ms) { mv73("wo", x, y, s); return; } run37(T(ms), function (u) { u = es39(u); mv73("wo", mix47(a[1], x, u), mix47(a[2], y, u), mix47(a[0], s, u)); }, cb); }
    function desk(up, ms, cb) { run37(T(ms), function (u) { mv73("dk", 0, 168 * es39(up ? 1 - u : u), 1); }, cb); }
    // where the toy is: between the walls of a container, or free
    function cons(i) { return i < C.c.length && C.c[i]; }
    function draw() {
      [0, 1].forEach(function (i) { var c = cons(i); in28(i ? "cb" : "ca", c ? gAt(C.cx[i], FY91, K91, con90(c, '<g id="i' + i + '"></g>')) : ""); }); C.in = ""; put(C.x, C.y);
    }
    function put(x, y) {
      C.x = x; C.y = y; var z = "", i, h = lod91(it.id, { off: C.off, key: it.id === "teddy" });
      for (i = 0; i < 2; i++) if (cons(i) && Math.abs(x - C.cx[i]) < 5) z = "i" + i; z = z || "fr";
      if (z !== C.in) { if (C.in) in28(C.in, ""); in28(z, '<g id="tY">' + h + "</g>"); C.in = z; }
      if (z === "fr") { var th = (C.rot || 0) * Math.PI / 180, q = 30 * K91; mv73("tY", x - q * Math.sin(th), y - q + q * Math.cos(th), K91, C.rot || 0); }
      else mv73("tY", (x - C.cx[+z[1]]) / K91, (y - FY91) / K91 + 6, 1, C.rot || 0);
      if (C.grip) claw(x, y - TH91[it.id] * K91, 0);
    }
    function redo() { in28(C.in, '<g id="tY">' + lod91(it.id, { off: C.off, key: it.id === "teddy" }) + "</g>"); put(C.x, C.y); }
    function claw(x, y, u) { C.hx = x; C.hy = y; in28("cl", R30(x - 20, -4, 40, 20, 5, "#E5324E", K19, 4) + '<path d="M' + x + " 16 V" + (y - 22) + '"' + s19(K19, 5) + "/>" + gAt(x, y, 1, clw91(u))); }
    function go(x, y, ms, cb) { var a = C.x, b = C.y; run37(T(ms), function (u) { u = es39(u); put(mix47(a, x, u), mix47(b, y, u)); }, cb); }
    function hook(x, y, ms, cb, u0) { var a = C.hx, b = C.hy; run37(T(ms), function (u) { u = es39(u); claw(mix47(a, x, u), mix47(b, y, u), u0); }, cb); }
    function shelf() { in28("sh", shl90(430, 100, 270, []) + ["robot", "teddy", "ball"].slice(0, r).map(function (w, i) { return gAt(475 + i * 90, 100, 0.8, i === 2 ? con90("basket", toy90("ball"), { dy: 30 }) : lod91(w, { key: w === "teddy" })); }).join("")); }
    function item() {
      it = R1[r]; r = ["robot", "teddy", "ball"].indexOf(it.id); miss = false; title(GAMES[0], (r + 1) + " / 3"); note(""); in28("tg", ""); shelf(); mv73("dk", 0, 0, 1); mv73("ca", 0, 0, 1); cam(0.84, 0, 30);
      in28("cd", it.A.map(function (w, i) { return R30(X[i] - 88, 179, 176, 148, 14, "#fff", "#FFC21F", 6) + gAt(X[i], 318, 0.94, pic91(it.id, w)); }).join("")); it.A.forEach(function (w, i) { in28("t" + i, hitAt(X[i], 253, 176, 148)); }); S.X = X; S.Y = Y; C.c = CB91[it.id].filter(Boolean); C.cx = it.id === "ball" ? [230, 0] : CX91; in28("wa", gAt(390, FY91, 0.8, act72("stand", "rabbit", { bare: 1 }))); start(); ask();
    }
    function start() { C.off = 0; C.rot = 0; in28("wx", ""); in28("fr", ""); if (it.id === "ball") { C.grip = 1; C.x = 90; C.y = 120; draw(); } else { C.grip = 0; C.x = C.cx[0]; C.y = bot91(idy91(it.id, C.c[0])); draw(); claw(C.cx[0] + 70, 52, 1); } }
    function ask() { S.busy = false; ask69(my, S, it.s, it.q); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.tap91(); var w = it.A[i]; if (w !== it.w) { miss = true; no69(); } desk(0, 380); cam(1.36, it.id === "ball" ? -52 : -32, 50, 480, function () { w === it.w ? right() : wrong(w); }); }
    // the claw takes the toy, if it does not have it yet
    function grab(cb) { if (C.grip) return cb(); SFX.mot91(); hook(C.x, C.y - TH91[it.id] * K91, 520, function () { SFX.cl73 ? SFX.cl73() : SFX.tap91(); C.grip = 1; put(C.x, C.y); cb(); }, 0.7); }
    function back() { C.grip = 0; start(); SFX.whoosh(); cam(0.84, 0, 30, 420); desk(1, 420, ask); }
    function tell(w, f) { say(it.X[w], function () { if (f) f(); back(); }); }
    function wrong(w) {
      var on = 1, x = C.cx[0];
      if (it.id !== "ball" && w === "in") return grab(function () { var y = C.y; C.grip = 0; SFX.mot91(); run37(T(500), function (u) { put(x, y - 9 * Math.sin(u * 3.14)); claw(x, y - TH91[it.id] * K91 - 9 * Math.min(1, u * 2) - 26 * Math.max(0, u - 0.4), u); }, function () { SFX.plp91(); SFX.boi55(); lop55(function (g, h) { if (!on || !$("tY")) { h.on = 0; return; } put(x, y - 5 * Math.abs(Math.sin(g / 200))); }); }); tell(w, function () { on = 0; }); });
      if (it.id !== "ball") return grab(function () {
        var y0 = it.id === "robot" ? 86 : 80, y1 = bot91(idy91(it.id, C.c[1]) + (it.id === "teddy" ? -4 : 0)); SFX.mot91(); go(x, y0, 480, function () { SFX.pop91(); go(C.cx[1], y0, 520, function () { go(C.cx[1], y1, 380, function () { SFX.plp91(); later(function () { SFX.clang(); }, T(120)); C.grip = 0; claw(C.hx, C.hy - 22, 1); var bl = -1; lop55(function (g, h) { if (!on || !$("tY")) { h.on = 0; return; } var q = Math.floor(g / 300) % 2; if (it.id === "robot" && q !== bl) { bl = q; C.off = q; redo(); } put(C.cx[1], y1 - 3 * Math.abs(Math.sin(g / 160))); }); tell(w, function () { on = 0; }); }); }); });
      });
      // the ball: up = it rides round the crane and hangs there; by = it rolls once round the basket and lies on the floor
      if (w === "up") { SFX.mot91(); return go(x, 76, 520, function () { SFX.whoosh(); lop55(function (g, h) { if (!on || !$("tY")) { h.on = 0; return; } var q = 0.5 * Math.sin(g / 330); C.rot = 0; put(x + 34 * Math.sin(g / 330) + (Math.abs(34 * Math.sin(g / 330)) < 6 ? 6 : 0), 76 - 4 * Math.abs(q)); }); tell(w, function () { on = 0; }); }); }
      SFX.mot91(); go(330, 100, 520, function () { go(330, FY91 - 2, 300, function () { SFX.boi55(); C.grip = 0; claw(330, 60, 1); SFX.rol61 && SFX.rol61(); run37(T(900), function (u) { C.rot = -720 * u; put(mix47(330, 118, es39(u)), FY91 + 6 * Math.sin(u * 3.14)); }, function () { SFX.boi55(); lop55(function (g, h) { if (!on || !$("tY")) { h.on = 0; return; } C.rot = 10 * Math.sin(g / 330); put(118, FY91); }); }); tell(w, function () { on = 0; }); }); });
    }
    function right() {
      var n = wait60(3, store); mark(!miss, rcq55(it, "ps-"));
      function good() { yes91(it); SFX.chime(); confetti(14); in28("tg", tag91(it, 300, 302, 0.86)); say("a1_" + it.id, n); fst69(r, 300, 170, n); in28("wa", gAt(390, FY91, 0.8, act72("clap", "rabbit", { bare: 1 }))); }
      if (it.id === "ball") { SFX.mot91(); go(C.cx[0], 76, 560, function () { go(C.cx[0], bot91(30), 420, function () { SFX.plp91(); C.grip = 0; claw(C.cx[0], 50, 1); good(); lop1(); }); }); return; }
      grab(function () { SFX.mot91(); go(C.cx[0], it.id === "robot" ? 86 : 78, 700, function () { SFX.pop91(); in28("wx", [[-34, 0], [34, 0], [0, -14]].map(function (p) { return shn69(C.cx[0] + p[0] * 1.3, 96 + p[1]); }).join("")); good(); later(function () { in28("wx", ""); }, T(900)); lop1(); }); });
      function lop1() { later(n, T(1500)); }
    }
    // the crane carries the toy to the shelf
    function store() {
      in28("tg", ""); in28("wx", ""); cam(1, -112, 110, 460); SFX.mot91(); var x = 475 + r * 90;
      if (it.id === "ball") { hook(C.cx[0], FY91 - 110 * K91, 300, function () { run37(T(1100), function (u) { var a = es39(Math.min(1, u * 1.6)), b = es39(Math.max(0, (u - 0.35) / 0.65)), dx = (x - C.cx[0]) * b, dy = -118 * a + 50 * es39(Math.max(0, (u - 0.8) / 0.2)); mv73("ca", dx, dy, 1); claw(C.cx[0] + dx, FY91 - 110 * K91 + dy, 0); }, land); }, 0.4); return; }
      go(x, 66, 640, function () { go(x, 98, 300, land); });
      function land() { SFX.tap91(); r++; shelf(); r--; in28("fr", ""); C.in = ""; if (it.id === "ball") in28("ca", ""); claw(C.hx, 44, 1); later(next, T(420)); }
    }
    function next() { r++; r < R1.length ? item() : last(); }
    function last() { S.busy = S.over = true; r = 3; shelf(); in28("ca", ""); in28("cb", ""); in28("fr", ""); in28("wa", gAt(390, FY91, 0.8, act72("clap", "rabbit", { bare: 1 }))); cam(2, -830, 0, 700, function () { in28("wx", '<g class="tw18">' + shn69(600, 44) + shn69(533, 78) + "</g>"); SFX.chime(); }); SFX.fanfare(); confetti(30); say("fin1", function () { later(done, T(500)); }); }
    pnl69("听一听，按一按下面的一张图！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__a = function () { return hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  // the new toys have come in a box, a bag and on the claw
  function open1g91(cb) {
    world('<g pointer-events="none">' + shp90({ t: "eve", n: 0 }) + '<path d="M-10 34 H610"' + s19(K19, 14) + '/><path d="M-10 34 H610"' + s19("#F7C948", 7) + "/>" + gAt(170, 318, 1.1, con90("box", toy90("robot"), { dy: 36 })) + gAt(340, 318, 1.1, con90("bag", toy90("teddy"), { dy: 50 })) + gAt(500, 318, 0.96, act72("wave", "rabbit", { bare: 1 })) + "</g>" + lay59(["cw", "st"])); in28("st", bar69(0));
    function cw(x, y) { in28("cw", R30(x - 22, 24, 44, 22, 5, "#E5324E", K19, 4) + '<path d="M' + x + " 46 V" + (y - 100) + '"' + s19(K19, 5) + "/>" + gAt(x, y - 78, 1.3, clw91()) + gAt(x, y, 1.4, toy90("ball"))); } cw(60, 210); SFX.mot91(); run37(T(2600), function (u) { cw(mix47(60, 420, es39(u)), 210 - 8 * Math.sin(u * 9)); }, function () { SFX.tap91(); });
    opn60("i1", 0, [[1200, function () { SFX.mot91(); }], [2600, function () { SFX.boi55(); }]], cb);
  }
