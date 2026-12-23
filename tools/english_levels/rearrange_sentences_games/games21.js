  /* ===================== The Mixed-Up Map: rearranging sentences ===================== */
  function off15(id, sel) { var e = $(id); if (e) e.style.display = sel ? "" : "none"; }
  function win17(it, k) { var G = D.GEN[k]; SFX.ding(); confetti(16); good(G[1], G[2] + " " + it.zh); }
  function listen17(en) { return '<button class="hear15" id="hear">🔊 Listen <small>再听一遍</small></button>' + paper12(en || ""); }
  function hear17(can, f) { $("hear").addEventListener("click", function () { if (can()) f(); }); }
  SFX.hic = function () { beepX(260, 0, 0.12); beepX(620, 0.09, 0.14); };
  SFX.zap20 = function () { [880, 1174, 1568].forEach(function (f, i) { beepX(f, i * 0.07, 0.16, "triangle"); }); };
  SFX.boom19 = function () { beepX(90, 0, 0.35, "sawtooth"); beepX(60, 0.05, 0.5, "square"); };
  function hit20(w, h) { return '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" fill="#fff" fill-opacity="0"/>'; }
  // a sentence on a white card; P: [text, kind]: "" plain, kind / where / when coloured, "gap" a red ?, the middle at (x, y)
  function wd20(t, fs) { return t.length * fs * 0.535; }
  function sent20(P, x, y, fs, max) {
    // plain words side by side are one piece; . and ! stand close to the word before
    P = P.reduce(function (a, p) { var z = a[a.length - 1]; if (z && !z[1] && !p[1]) a[a.length - 1] = [z[0] + (/^[.!]$/.test(p[0]) ? "" : " ") + p[0], ""]; else a.push(p); return a; }, []); function gp(i, f) { return i >= P.length - 1 ? 0 : /^[.!]$/.test(P[i + 1][0]) ? f * 0.02 : f * 0.3; }
    function ws(f) { return P.map(function (p) { return p[1] === "gap" ? f * 2 : wd20(p[0], f) + (p[1] ? f * 0.5 : 0); }); }
    function sum(f) { return ws(f).reduce(function (a, b, i) { return a + b + gp(i, f); }, 0) + 34; }
    while (sum(fs) > (max || 580)) fs *= 0.97; var W = ws(fs), w = Math.max(sum(fs), 120), h = fs * 1.75, X = -w / 2 + 17 + (w - sum(fs)) / 2, o = '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff"' + s19("#43208A", 4) + "/>";
    P.forEach(function (p, i) { var c = D20[p[1]], m = X + W[i] / 2; if (c) o += '<rect x="' + X + '" y="' + -fs * 0.68 + '" width="' + W[i] + '" height="' + fs * 1.36 + '" rx="9" fill="' + c[2] + '"' + s19(c[1], 3) + "/>"; if (p[1] === "gap") o += '<rect x="' + (X + 2) + '" y="' + -fs * 0.62 + '" width="' + (W[i] - 4) + '" height="' + fs * 1.24 + '" rx="9" fill="#FFF1F0"' + s19("#D6321E", 3) + "/>"; o += tt9(p[1] === "gap" ? "?" : p[0], m, fs * 0.35, fs, p[1] === "gap" ? "#D6321E" : c ? c[1] : "#1E2A4A", 700); X += W[i] + gp(i, fs); });
    return '<g transform="translate(' + x + " " + y + ')">' + o + "</g>";
  }
  function chip20(id, t, x, y, fs, w) { w = w || Math.max(84, wd20(t, fs) + 32); return '<g id="' + id + '" class="mv drag6" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -fs * 0.95 + '" width="' + w + '" height="' + fs * 1.9 + '" rx="14" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9(t, 0, fs * 0.35, fs, "#1E2A4A", 700) + "</g>" + hit20(w + 8, Math.max(48, fs * 1.9)) + "</g>"; }
  function act20(f, v) {
    var m = function (c, x) { return '<g class="' + c + '">' + x + "</g>"; };
    return v === "jump" || v === "hop" ? m("jmp19", f("up")) : v === "dance" ? note19(-50, -92, "#E5533D") + note19(48, -98, "#2F6FD6") + m("dnc19", f("up")) : v === "sing" ? m("sng19", f("out", "o")) + gAt(36, 2, 1, mic19()) + note19(-46, -96, "#8C5BD9") + note19(56, -96, "#E5533D") : v === "sleep" ? m("slp19", f("", "sleep")) + zz19(30, -98) : v === "wave" ? f("wave") : f("");
  }
  function mor20() { return scene20("garden").replace("#BFE8FF", "#FFD7A6").replace('cx="528" cy="58" r="28"', 'cx="300" cy="172" r="46"'); }
  function frame20(x, y, w, h, inn, bg, id) { return '<g transform="translate(' + x + " " + y + ')"' + (id ? ' id="' + id + '"' : "") + '><rect x="' + (-w / 2 - 7) + '" y="' + (-h / 2 - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="12" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><svg x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" viewBox="' + -w / 2 + " " + (-h + 14) + " " + w + " " + h + '"><rect x="-200" y="-300" width="400" height="400" fill="' + (bg || "#E4F6FF") + '"/><rect x="-200" y="-6" width="400" height="60" fill="' + (bg ? "#2F7A55" : "#9BDB7A") + '"/>' + inn + "</svg></g>"; }

  D20.who = D21.who; D20.act = D21.act; D20.to = D21.to;
  SFX.spl21 = function () { beepX(420, 0, 0.09); beepX(240, 0.07, 0.14); beepX(130, 0.16, 0.25, "triangle"); };
  function sc21(q) { return q[1] === "morning" ? mor20() : scene21(q[0], { night: q[1] === "night", rain: q[1] === "rain" }); }
  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function nm21(w) { return /^[A-Z]/.test(w) ? w : "the " + w; }
  // who does it to whom, with its place; foot of the scene at (300, 314)
  function film21(sc, v, a, b, s) { return sc21(sc) + gAt(300, 314, s || 1.12, do21(v, who21(a), who21(b))); }
  // a part of a scene in a golden frame, w wide, its middle at (x, y)
  function pic21(x, y, w, inn, id) { var h = w * 0.62; return '<g transform="translate(' + x + " " + y + ')"' + (id ? ' id="' + id + '"' : "") + '><rect x="' + (-w / 2 - 6) + '" y="' + (-h / 2 - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="10" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><svg x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" viewBox="112 97 376 233">' + inn + "</svg></g>"; }
  function btn21(id, t, zh, x, y, w, col) { return '<g id="' + id + '" class="tapc" transform="translate(' + x + " " + y + ')"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="-23" width="' + w + '" height="46" rx="14" fill="' + col[0] + '"' + s19(col[1], 4) + "/>" + tt9(t, 0, zh ? 0 : 8, 22, "#fff", 800) + (zh ? tt9(zh, 0, 16, 13, "#fff", 700) : "") + "</g></g>"; }
  function evx(e) { var s = $("sv").getBoundingClientRect(), k = s.width / 600; return [(e.clientX - s.left) / k, (e.clientY - s.top) / k]; }

  /* ================= game 1: Shark Bridge ================= */
  function pose1(id) {
    return id === "ball" ? gAt(270, 314, 1.3, who17("Ben", { arm: "wave" })) + gAt(362, 288, 1.3, '<g class="spn19">' + ball19(18) + "</g>") + '<path d="M318 296 h18 M316 278 h14"' + s19("#fff", 5) + "/>" : id === "drum" ? gAt(300, 308, 1.4, act19("bear", "drum")) : id === "bike" ? gAt(300, 312, 1.3, act19("monkey", "bike")) : id === "pie" ? gAt(290, 314, 1.4, act19("lion", "pie")) : id === "soup" ? gAt(250, 314, 1.35, who17("Mia", { arm: "out" })) + gAt(348, 310, 1.5, soup19(1)) : gAt(300, 314, 1.1, do21("catches", who21("cat"), who21("fish")));
  }
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, busy = true, over = false, missed = false, O = shuffle([0, 1, 2]), X = [128, 300, 472], Y = 286, BY = 208, fs = 24, ord = [];
    if (O[0] === 0) O = [O[1], O[0], O[2]];   // the first plank is never "who"
    function w(j) { return wid21(it.w[j], fs) + 14; }
    var tot = w(0) + w(1) + w(2) + 8, x0 = 300 - tot / 2;
    function px(k) { var x = x0, q; for (q = 0; q < k; q++) x += w(ord[q]) + 4; return x + w(ord[k]) / 2; }
    function pk(i) { var j = O[i]; return plank21("pk" + i, it.w[j], X[i], Y, { fs: fs, cl: "drag6" }).replace('id="pk' + i + 'b"', 'id="pk' + i + 'b" class="bob21"').replace(/<\/g><\/g>$/, hit20(w(j) + 6, 52) + "</g></g>"); }
    world(scene21("sea") + '<path d="M-6 196 H84 Q84 262 58 336 H-6Z" fill="#B5713A"' + s19("#5A3410", 5) + '/><path d="M-6 218 H82 M-6 246 H76"' + s19("#8A5A20", 4) + '/><path d="M516 336 Q512 214 560 196 H606 V336Z" fill="#FFE3A1"' + s19("#D9A441", 5) + "/>" + palm21(580, 200, 0.72) + '<path d="M78 200 Q300 226 530 206 M78 226 Q300 250 526 230"' + s19("#5A3410", 5) + ' fill="none"/><g id="shk" class="mv" style="transform:translate(300px,420px)">' + shark21() + "</g>" + pic21(300, 86, 214, scene21(it.id === "fish" ? "island" : "deck") + pose1(it.id), "ph") + '<g id="pks">' + [0, 1, 2].map(pk).join("") + '</g><g id="ch" class="mv" style="transform:translate(46px,196px)">' + gAt(0, 0, 0.72, who21("dog", 1)("wave")) + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Look at the picture. Put the planks in order!", "看图片，把木板按顺序放到桥上：先放谁，再放做什么？点一下或拖过去！".replace("：先放谁，再放做什么", ""), listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { say("q1"); }
    function put(i) {
      if (ord.indexOf(O[i]) >= 0) { SFX.pop(); ord.splice(ord.indexOf(O[i]), 1); moveTo("pk" + i, X[i], Y, 0, T(250)); re(); return; }
      ord.push(O[i]); cls("pk" + i + "b", "bob21", false); SFX.pop(); re(); if (ord.length === 2) { busy = true; try { player.pause(); } catch (e) {} later(function () { if (my !== run) return; ord.push(3 - ord[0] - ord[1]); SFX.pop(); re(); later(go, T(420)); }, T(380)); }
    }
    function re() { ord.forEach(function (j, k) { moveTo("pk" + O.indexOf(j), px(k), BY, 0, T(260)); }); [0, 1, 2].forEach(function (i) { cls("pk" + i + "b", "bob21", ord.indexOf(O[i]) < 0); }); }
    function hop(P, cb) { var k = 0, A = [46, 196]; (function n() { if (my !== run) return; if (k >= P.length) return cb(); var B = P[k++], a = A; A = B; SFX.pop(); fly17("ch", a, [(a[0] + B[0]) / 2, Math.min(a[1], B[1]) - 60], B, T(330), 0, function () { return my === run; }, n); })(); }
    function go() {
      if (my !== run) return; var P = [0, 1, 2].map(function (k) { return [px(k), BY - 18]; });
      if (ord[0] === 0 && ord[1] === 1) {
        over = true; $("pks").innerHTML = it.w.map(function (t, k) { return block21("bk" + k, k === 0 ? up1(t) : k === 2 ? t + "." : t, P[k][0], BY, { fs: fs, w: w(k), k: ["who", "act", "to"][k] }); }).join(""); SFX.ding();
        hop(P.concat([[556, 200]]), function () { sparkle(550, 170, true); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok1"); mark(!missed, rc("sb-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "First who, then what they do.")); sayAll(["ok1", it.v1]); nextBtn(function () { playG1(r + 1, done); }); }); return;
      }
      missed = true; hop(P.slice(0, 1), function () {
        var N = ord[0] === 1 ? it.x.act : ord[0] === 2 ? it.x.to : it.x.mid; SFX.boing(); [0, 1, 2].forEach(function (i) { var e = $("pk" + i + "b"); e.style.transition = "transform " + T(300) + "ms"; e.style.transform = "rotate(" + [-38, 30, -24][i] + "deg) translateY(12px)"; });
        fly17("ch", P[0], [300, 40], [300, 330], T(620), 360, function () { return my === run; }, function () { SFX.spl21(); fx(splash17(300, 300)); bad(N[1], N[2]); moveTo("shk", 250, 322, 0, T(400)); say(N[0], function () { moveTo("shk", 90, 322, 0, T(500)); fly17("ch", [300, 330], [170, 150], [46, 196], T(620), 0, function () { return my === run; }, function () { moveTo("shk", 60, 430, 0, T(300)); ord = []; [0, 1, 2].forEach(function (i) { $("pk" + i + "b").style.transform = ""; moveTo("pk" + i, X[i], Y, 0, T(300)); cls("pk" + i + "b", "bob21", true); }); later(function () { if (my !== run) return; if ($("fx")) $("fx").innerHTML = ""; busy = false; ask(); }, T(340)); }); }); });
      });
    }
    X.forEach(function (x, i) { drag12("pk" + i, function () { var k = ord.indexOf(O[i]); return k < 0 ? [x, Y] : [px(k), BY]; }, can, function () { put(i); }, function (a, b) { if (ord.indexOf(O[i]) < 0 ? b < 250 : b > 240) put(i); else { moveTo("pk" + i, x, Y, 0, T(220)); re(); } }); });
    hear17(can, ask); window.__a = function () { return { can: can(), O: O, X: X, Y: Y, C: [300, BY], F: ord.length ? [px(0), BY] : 0, over: over, n: ord.length, p: "q1" }; };
    sayAll(first ? ["i1", "q1"] : ["q1"], done9(my, function () { busy = false; }));
  }

  /* ================= game 2: Flip the Movie ================= */
  var SC2 = { chases: ["park", ""], catches: ["island", ""], carries: ["deck", ""], washes: ["island", ""], pulls: ["park", ""] };
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, busy = true, over = false, missed = false, cur = it.st, rot = 0, sc = SC2[it.v], heard = false;
    function P(c) { return c ? [it.b, it.a] : [it.a, it.b]; }
    function sen(col) { var p = P(cur); return sent20(col ? [[up1(nm21(p[0])), "who"], [it.v, "act"], [nm21(p[1]), "to"], [".", ""]] : [[up1(nm21(p[0])) + " " + it.v + " " + nm21(p[1]) + ".", ""]], 392, 30, 27, 396); }
    function mv() { return film21(sc, it.v, P(cur)[0], P(cur)[1], 1.05); }
    world('<rect width="600" height="330" fill="#3A2490"/><rect x="190" y="58" width="404" height="264" rx="12" fill="#1E2A4A"' + s19("#FFD84D", 5) + '/><svg x="198" y="66" width="388" height="248" viewBox="115 90 370 240" preserveAspectRatio="xMidYMid slice" id="mv">' + mv() + '</svg><g id="wds">' + sen() + "</g>" + gAt(96, 80, 1, spy21("sp", 64, film21(sc, it.v, it.a, it.b, 0.86), 1)) + '<g class="tapc" id="whb" transform="translate(96 214) scale(.92)">' + '<circle r="66" fill="#fff" fill-opacity="0"/>' + wheel21("wh") + "</g>" + btn21("act", "🎬 Action!", "", 96, 300, 160, ["#1F9E5A", "#0E5A2E"]) + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Look in the spyglass. Turn the wheel to flip the movie. The same? Press <b>Action!</b>", "看看望远镜里的画面。点船舵，电影就会对调。两边一样了，就按 Action！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function key() { return cur ? it.v1 : it.v0; }
    function ask() { sayAll([key(), "q2"]); }
    $("whb").addEventListener("click", function () { if (!can()) return; cur = 1 - cur; rot += 180; $("wh").style.transform = "rotate(" + rot + "deg)"; SFX.whir(); $("mv").innerHTML = mv() + poof20(300, 220, 1.7); $("wds").innerHTML = sen(); say(key()); });
    $("act").addEventListener("click", function () {
      if (!can()) return; busy = true; try { player.pause(); } catch (e) {} SFX.pop(); SFX.drum();
      if (cur === 0) { over = true; $("wds").innerHTML = sen(1); later(function () { if (my !== run) return; SFX.cheer(); sparkle(392, 180, true); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok2"); mark(!missed, rc("fm-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "The one that does it comes first.")); sayAll(["ok2", it.v0]); nextBtn(function () { playG2(r + 1, done); }); }, T(500)); return; }
      missed = true; SFX.boing(); kick6("mv", "shake12", T(500)); bad(it.x[1], it.x[2]); kick6("sp", "glw21", T(2400)); say(it.x[0], function () { later(function () { if (my !== run) return; busy = false; ask(); }, T(300)); });
    });
    hear17(can, ask); window.__b = function () { return { can: can(), cur: cur, W: [96, 214], A: [96, 300], over: over, p: key() }; };
    sayAll((first ? ["i2"] : []).concat([key(), "q2"]), done9(my, function () { busy = false; }));
  }

  /* ================= game 3: Lasso ================= */
  function star3(it) {
    var a = function (w) { return act20(function (m, e) { return who21(w)(m, e); }, it.v); };
    return it.w === "ducks" ? [[210, 290], [300, 304], [392, 288]].map(function (p) { return gAt(p[0], p[1] - 34, 0.86, '<g class="flt20">' + duck18() + "</g>"); }).join("") : it.v === "read" ? gAt(450, 230, 1.05, who17("Kim", {})) + gAt(470, 266, 1, bedF20()) + gAt(449, 194, 0.95, book20()) : gAt(300, 252, 1.15, a(it.w));
  }
  function bg3(it) { var h = sc21(it.sc); return it.v === "read" ? scene20("bed", { night: 1, nobed: 1 }) + gAt(470, 266, 1, bed20()) : h; }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, busy = true, over = false, missed = false, W = it.base.concat(it.grp), n = W.length, g0 = it.base.length, fs = 27, Y = 290, gp = 7, ws, X = [], A = -1, B = -1, dn = false, fr = -1, tk = 0, HM = [76, 128];
    function wd(t) { return Math.max(38, t.length * fs * 0.545 + 18); }
    do { ws = W.map(function (t, i) { return wd(t + (i === n - 1 ? "." : "")); }); var tot = ws.reduce(function (a, b) { return a + b; }, 0) + (n - 1) * gp; if (tot > 560) fs *= 0.97; } while (tot > 560);
    (function () { var x = 300 - tot / 2; ws.forEach(function (w, i) { X[i] = x + w / 2; x += w + gp; }); })();
    function tile(i) { return '<g id="wt' + i + '" class="mv" style="transform:translate(' + X[i].toFixed(1) + "px," + Y + 'px)"><rect x="' + -ws[i] / 2 + '" y="-24" width="' + ws[i] + '" height="48" rx="10" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9(W[i] + (i === n - 1 ? "." : ""), 0, fs * 0.35, fs, K19, 700) + "</g>"; }
    world(bg3(it) + '<g id="star">' + star3(it) + '</g><rect y="258" width="600" height="80" fill="#4FB3F0"/>' + waves21(262, "#4FB3F0", "#1D6FB0") + '<g id="tl">' + W.map(function (_, i) { return tile(i); }).join("") + '</g><g id="rp"></g><g id="pa" class="mv" style="transform:translate(' + HM[0] + "px," + HM[1] + 'px)">' + parr21({ fly: 1 }) + '</g><g id="fx"></g>');
    var z = $("sv"); z.style.touchAction = "none";
    panel.innerHTML = taskHTML("Which words tell <b>" + it.k + "</b>? Rope the whole group!", "哪些词说的是“" + (it.k === "when" ? "什么时候" : "在哪里") + "”？用手指画过整组词，或者一个一个点！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { sayAll([it.p, "q3_" + it.k]); }
    function at(x, y) { if (y < Y - 44 || y > Y + 44) return -1; var b = 0; X.forEach(function (q, i) { if (Math.abs(q - x) < Math.abs(X[b] - x)) b = i; }); return b; }
    function rope() { if (A < 0) { $("rp").innerHTML = ""; return; } var a = Math.min(A, B), b = Math.max(A, B), l = X[a] - ws[a] / 2 - 6, w = X[b] + ws[b] / 2 + 6 - l, R = '<rect x="' + l + '" y="' + (Y - 32) + '" width="' + w + '" height="64" rx="20" fill="none"'; $("rp").innerHTML = '<g style="pointer-events:none">' + R + s19("#5A3410", 11) + "/>" + R + s19("#E8B45A", 6) + '/><path transform="translate(' + (l + w / 2) + " " + (Y - 32) + ')" d="M0 0 q-22 -22 -24 -5 q2 10 24 5 q22 -22 24 -5 q-2 10 -24 5Z" fill="#E8B45A"' + s19("#5A3410", 3.500) + "/></g>"; }
    z.onpointerdown = function (e) { if (!can()) return; var p = evx(e), i = at(p[0], p[1]); if (i < 0) return; dn = true; tk++; fr = A; if (A < 0) A = B = i; else { var l = Math.min(A, B, i); B = Math.max(A, B, i); A = l; } SFX.pop(); rope(); };
    z.onpointermove = function (e) { if (!dn || !can()) return; if (fr >= 0) return; var p = evx(e), i = at(p[0], Y); if (i !== B) { B = i; SFX.pop(); rope(); } };
    z.onpointerup = z.onpointercancel = function () { if (!dn) return; dn = false; if (!can() || my !== run) return; var a = Math.min(A, B), b = Math.max(A, B), k = tk; if (a === b && fr < 0) return; if (fr < 0 || (a === g0 && b === n - 1)) return go(a, b); later(function () { if (my === run && k === tk && !dn && can()) go(a, b); }, T(2600)); };
    function go(a, b) {
      busy = true; tk++; try { player.pause(); } catch (e) {} var gx = (X[a] - ws[a] / 2 + X[b] + ws[b] / 2) / 2, ok = a === g0 && b === n - 1; SFX.whoosh(); moveTo("pa", gx, Y - 36, 0, T(450));
      later(function () {
        if (my !== run) return; var i; if (ok) return win(gx);
        for (i = a; i <= b; i++) moveTo("wt" + i, X[i], Y - 84, 0, T(380)); $("rp").innerHTML = ""; moveTo("pa", gx, Y - 120, 0, T(380));
        later(function () { if (my !== run) return; missed = true; for (i = a; i <= b; i++) moveTo("wt" + i, X[i], Y + 70, 0, T(260)); SFX.spl21(); fx(splash17(gx, 286)); moveTo("pa", HM[0], HM[1], 0, T(500)); var N = D.GEN[(a >= g0 ? "few_" : b < g0 ? "oth_" : "big_") + it.k]; bad(N[1], N[2]); say(N[0], function () { for (i = a; i <= b; i++) moveTo("wt" + i, X[i], Y, 0, T(320)); A = B = fr = -1; later(function () { if (my !== run) return; if ($("fx")) $("fx").innerHTML = ""; busy = false; ask(); }, T(360)); }); }, T(520));
      }, T(480));
    }
    function win(gx) {
      over = true; z.onpointerdown = null; $("rp").innerHTML = ""; var i, gt = it.grp.join(" "), gw = wid21(gt, fs), F = it.base.map(function (t, i) { return i === 0 && !/^(Kim|Ben|Mia)$/.test(t) ? t.toLowerCase() : t; }), Fw = F.map(function (t, i) { return wd(t + (i === F.length - 1 ? "." : "")); }), all = gw + 10 + Fw.reduce(function (a, b) { return a + b + gp; }, -gp), l = 300 - all / 2, x = l + gw + 10, q = l + gw / 2;
      for (i = g0; i < n; i++) off15("wt" + i); $("tl").insertAdjacentHTML("beforeend", block21("gb", gt, gx, Y, { fs: fs, k: it.k, rope: 1 })); moveTo("pa", gx, 170, 0, T(420)); moveTo("gb", gx, 206, 0, T(420));
      later(function () { if (my !== run) return; F.forEach(function (_, i) { moveTo("wt" + i, x + Fw[i] / 2, Y, 0, T(500)); x += Fw[i] + gp; }); moveTo("pa", q, 170, 0, T(600)); moveTo("gb", q, 206, 0, T(600)); }, T(450));
      later(function () { if (my !== run) return; moveTo("gb", q, Y, 0, T(300)); moveTo("pa", HM[0], HM[1], 0, T(600)); }, T(1100));
      later(function () {
        if (my !== run) return; SFX.zap20(); var x2 = l + gw + 10; $("tl").innerHTML = block21("gb", up1(gt), q, Y, { fs: fs, k: it.k, rope: 1 }) + F.map(function (t, i) { var c = x2 + Fw[i] / 2; x2 += Fw[i] + gp; return '<g transform="translate(' + c + " " + Y + ')"><rect x="' + -Fw[i] / 2 + '" y="-24" width="' + Fw[i] + '" height="48" rx="10" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9(t + (i === F.length - 1 ? "." : ""), 0, fs * 0.35, fs, K19, 700) + "</g>"; }).join("");
        sparkle(q, Y - 30, true); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok3"); mark(!missed, rc("la-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "The group “" + gt + "” moves together. The meaning stays the same.")); sayAll(["ok3", it.v3]); nextBtn(function () { playG3(r + 1, done); });
      }, T(1460));
    }
    hear17(can, ask); window.__c = function () { return { can: can(), X: X, Y: Y, g: g0, n: n, over: over, p: it.p }; };
    sayAll((first ? ["i3"] : []).concat([it.p, "q3_" + it.k]), done9(my, function () { busy = false; }));
  }

  /* ================= game 4: Octopus Guard ================= */
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, busy = true, over = false, missed = false, O = shuffle([0, 1, 2]), want = O.indexOf(0), Y = [102, 184, 266], last = r === R4.length - 1, S = [[it.a, it.b], [it.b, it.a], [it.a, it.b]];
    function two(k) { var a = nm21(S[k][0]), b = nm21(S[k][1]), c = a + " " + it.v + " " + b; return k === 2 ? [up1(c), it.h + "."] : [up1(it.g), c + "."]; }
    function row(i) { var t = two(O[i]), f4 = Math.min(21, 21 * 23.5 / Math.max(t[0].length, t[1].length)); return '<g id="rw' + i + '" class="tapc" transform="translate(0 ' + Y[i] + ')"><rect x="236" y="-38" width="360" height="76" fill="#fff" fill-opacity="0"/><g transform="translate(274 32) scale(.58)">' + chest21("ct" + i) + '</g><g id="rc' + i + '"><rect x="318" y="-35" width="274" height="70" rx="14" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9(t[0], 455, -7, f4, K19, 700) + tt9(t[1], 455, 20, f4, K19, 700) + "</g></g>"; }
    function pic(k) { return pic21(118, 128, 206, film21(k === 2 ? it.sh : it.sc, it.v, S[k][0], S[k][1], 1.02), "pp"); }
    world(scene21("island") + '<rect width="600" height="330" fill="#BFE8FF"/><rect y="190" width="600" height="140" fill="#4FB3F0"/><path d="M-10 262 Q150 236 300 250 T610 256 V340 H-10Z" fill="#FFE3A1"' + s19("#D9A441", 4) + "/>" + sent20([[it.s, ""]], 300, 30, 27, 580) + '<g id="oc" transform="translate(118 318) scale(1.35)">' + octo21() + '</g><g id="pc"></g>' + [0, 1, 2].map(row).join("") + '<g id="ik"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Which chest means <b>the same</b>? Tap it!", "哪个宝箱上的句子和章鱼说的意思一样？点一下！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { sayAll([it.p, "q4"]); }
    function pick(i) {
      busy = true; try { player.pause(); } catch (e) {} SFX.chime(); var k = O[i]; $("pc").innerHTML = pic(k);
      if (k === 0) { over = true; $("ct" + i + "L").classList.add("on"); $("ct" + i + "G").classList.add("on"); sparkle(274, Y[i], true); confetti(20); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok4"); mark(!missed, rc("og-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "The words moved, but it still means the same.")); sayAll(["ok4", it.v4]); nextBtn(function () { if (last) bagScreen(3, function () { show21(done); }); else playG4(r + 1, done); }); return; }
      missed = true; $("ct" + i + "L").classList.add("on"); SFX.boing(); var N = it.x[k]; bad(N[1], N[2]);
      say(N[0], function () { if (my !== run) return; $("oc").innerHTML = octo21({ ink: 1 }); $("ik").innerHTML = gAt(330, 250, 2, ink21()); SFX.spl21(); later(function () { if (my !== run) return; $("ik").innerHTML = ""; $("pc").innerHTML = ""; $("oc").innerHTML = octo21(); $("ct" + i + "L").classList.remove("on"); busy = false; ask(); }, T(1100)); });
    }
    [0, 1, 2].forEach(function (i) { $("rw" + i).addEventListener("click", function () { if (can()) pick(i); }); });
    hear17(can, ask); window.__d = function () { return { can: can(), want: want, X: 440, Y: Y, over: over, p: it.p }; };
    sayAll((first ? ["i4"] : []).concat([it.p, "q4"]), done9(my, function () { busy = false; }));
  }

  /* ---------- my pirate movie: who, does, whom, where or when; swap turns the story round, move keeps it ---------- */
  var PICK17 = [["w", "Who comes <b>first</b>?", "谁在最前面？"], ["v", "What <b>happens</b>?", "发生了什么？"], ["b", "Who is the <b>other star</b>?", "另一位主角是谁？"], ["c", "<b>Where</b>, or <b>when</b>?", "在哪里，或者什么时候？"]];
  function mine17() { return { w: my17.w || "cat", v: my17.v || "", b: my17.b || "", c: my17.c || "" }; }
  function full21() { var m = mine17(); return { w: m.w, v: m.v || "chases", b: m.b || "dog", c: m.c || "deck", sw: my17.sw, mv: my17.mv }; }
  function pl21(c) { return D.OWN.c.filter(function (q) { return q[0] === c; })[0][1]; }
  function words21(m, end) {
    var a = m.sw ? m.b : m.w, b = m.sw ? m.w : m.b, k = m.c === "night" ? "when" : "where", c = m.c ? pl21(m.c) : "", P = [[nm21(a), "who"]]; if (m.v) P.push([m.v, "act"]); if (m.b) P.push([nm21(b), "to"]); if (c) { if (m.mv) P.unshift([c, k]); else P.push([c, k]); }
    P[0] = [up1(P[0][0]), P[0][1]]; if (end) P.push([end, ""]); return P;
  }
  function line17(m) { return words21(m).map(function (p) { return p[0]; }).join(" "); }
  function msc21(m) { var c = !m.c ? ["deck", ""] : m.c === "night" ? ["garden", "night"] : m.c === "rain" ? ["park", "rain"] : [m.c, ""], a = m.sw ? m.b : m.w, b = m.sw ? m.w : m.b; return m.v && m.b ? film21(c, m.v, a, b, 1.06) : sc21(c) + gAt(300, 314, 1.3, who21(a, 1)("wave")); }
  function photo17(id, m) { return '<g id="' + id + '"><rect x="-256" y="-148" width="512" height="296" rx="16" fill="#FFD84D" stroke="#A8620A" stroke-width="6"/><svg x="-240" y="-132" width="480" height="264" viewBox="0 0 600 330">' + msc21(m) + (m.v ? sent20(words21(m), 300, 34, 30, 570) : "") + "</svg>" + [[-248, -140], [248, -140], [-248, 140], [248, 140]].map(function (p) { return gAt(p[0], p[1], 1, star5(14, "#fff", "#A8620A")); }).join("") + "</g>"; }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], O = D.OWN[K[0]], chosen = false; bag.push(i); gtitle.innerHTML = "<b>⭐ My pirate movie</b><span>我的海盗电影</span>"; my17.sw = my17.mv = 0;
    function art(v) { var m = mine17(); return K[0] === "w" || K[0] === "b" ? gAt(0, v === "parrot" ? 6 : 24, v === "parrot" ? 0.5 : 0.62, who21(v, 1)("wave")) : K[0] === "v" ? gAt(0, 24, v === "carries" ? 0.38 : 0.36, do21(v, who21(m.w), who21("dog"))) : '<svg x="-48" y="-46" width="96" height="70" viewBox="60 0 480 330" preserveAspectRatio="xMidYMid slice">' + sc21(v === "night" ? ["garden", "night"] : v === "rain" ? ["park", "rain"] : [v, ""]) + "</svg>"; }
    function draw() {
      world('<rect width="600" height="330" fill="#DDF1FF"/><g transform="translate(180 165) scale(.66)">' + photo17("mp", mine17()) + "</g>" + O.map(function (q, j) { var on = my17[K[0]] === q[0] && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (420 + (j % 2) * 116) + " " + (100 + Math.floor(j / 2) * 130) + ')"><rect x="-54" y="-54" width="108" height="112" rx="13" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(q[0]) + tt9(q[1], 0, 48, q[1].length > 11 ? 16 : 19, "#1E2A4A", 800) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = O[+e.getAttribute("data-i")][0]; chosen = true; draw(); SFX.chime(); sparkle(180, 220, true); if (i === 2) { var z = full21(); say("m_" + z.w + "_" + z.v + "_" + z.b); } if (!$("nextq")) nextBtn(cb, i === 3 ? "Watch my movie ▶ <small>看我的电影</small>" : "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[1] + "<small>" + K[2] + '</small></div><div class="note" id="note">⭐ ' + bag.length + " / 4</div></div>"; say("bag" + i);
  }
  function show21(done) {
    run++; var my = run, k, m = full21(), used = {}; m.sw = m.mv = 0; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>⭐ My pirate movie</b><span>我的海盗电影</span>";
    world('<g id="stt"></g><g id="sgn"></g>' + btn21("swb", "🔄 Swap", "对调", 78, 298, 136, ["#E5533D", "#8E2415"]) + btn21("mvb", "🦜 Move", "搬家", 522, 298, 136, ["#6B4FD0", "#3A2490"]) + '<g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>Swap</b> the stars, or <b>move</b> the words!<small>对调两位主角，或者让词搬家，看看会发生什么！</small></div><div class="note" id="note"></div></div>';
    function keys() { var a = m.sw ? m.b : m.w, b = m.sw ? m.w : m.b, s = "m_" + a + "_" + m.v + "_" + b; return m.mv ? ["f_" + m.c, s] : [s, "e_" + m.c]; }
    function draw(pf) { my17.sw = m.sw; my17.mv = m.mv; $("stt").innerHTML = msc21(m) + (pf ? poof20(300, 220, 2.2) : ""); $("sgn").innerHTML = sent20(words21(m, "!"), 300, 32, 31, 585); }
    function press(w) { if (my !== run || locked()) return; used[w] = 1; m[w] = m[w] ? 0 : 1; SFX.pop(); SFX.zap20(); draw(w === "sw"); if (w === "mv") sparkle(m.mv ? 110 : 490, 34, true); var G = D.GEN[w === "sw" ? "swp" : "mvd"]; note((w === "sw" ? "🔄 " : "🦜 ") + "<b>" + G[1] + "</b> " + G[2]); sayAll(keys().concat([G[0]])); if (used.sw && used.mv && !$("nextq")) nextBtn(function () { song21(done); }, "Sing and dance ▶ <small>唱歌跳舞</small>", true); }
    draw(); SFX.cheer(); confetti(30); $("swb").addEventListener("click", function () { press("sw"); }); $("mvb").addEventListener("click", function () { press("mv"); }); window.__p = function () { return { can: my === run, S: [78, 298], M: [522, 298], m: m }; }; sayAll(keys().concat(["mov"]));
  }
  /* the sailor song: song_sail.mp3, 2 beats a second, 4 beats before the first word. The music stops twice; the child taps the parrot, and the words move */
  var LY21 = [[0, ["We sail", 0], ["today!", 2, "when"]], [4, ["Yo ho!", 4]], [8, ["Today", 8, "when"], ["we sail!", 10]], [12, ["Yo ho!", 12]], [16, ["The parrot", 16], ["sings", 18], ["at night!", 20, "when"]], [24, ["At night", 24, "when"], ["the parrot", 26], ["sings!", 28]], [32, ["New order!", 32], ["Same meaning!", 34]], [36, ["Yo ho ho!", 36]]], STOP21 = [6.4, 22.4];
  function song21(done) {
    run++; var my = run, nx = 0, froze = false, open = false, tok = "", pl = "", fc = {}, WH = "🎵 The words move! 词搬家啦！", PX = [500, 210];
    gtitle.innerHTML = "<b>🎵 The sailor song</b><span>水手歌</span>";
    world('<g id="bgd"></g>' + gAt(500, 314, 1.05, chest21("ch", { open: 0 })) + '<g id="dn">' + ["ct", "cr", "dg"].map(function (d) { return '<g id="' + d + '"><g id="' + d + 'i"></g></g>'; }).join("") + '</g><g class="tapc" id="swt"><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="big" class="tapc"><g id="pr" class="mv" style="transform:translate(' + PX[0] + "px," + PX[1] + 'px)"><g id="pri"></g>' + '<g transform="translate(0 -50)">' + hit20(150, 150) + '</g></g></g><g id="sgn"></g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing and dance!</b> When the music stops, tap the parrot!<small>一起唱，一起跳！音乐一停，就点鹦鹉！</small></div><div class="note" id="note">' + WH + "</div></div>";
    nextBtn(function () { player.pause(); player.ontimeupdate = null; playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
    function put(id, k, f) { if (fc[id] === k) return; fc[id] = k; $(id + "i").innerHTML = f(); }
    function words(b) {
      var q = LY21[0]; LY21.forEach(function (l) { if (b >= l[0] - 0.4) q = l; }); var P = q.slice(1), j = -1; P.forEach(function (p, i) { if (b >= p[1] - 0.12) j = i; }); var k = q[0] + "/" + j; if (k === tok) return; tok = k; if (q[0] === 36) { if (j === 0) { SFX.cheer(); confetti(40); $("chL").classList.add("on"); $("chG").classList.add("on"); } }
      $("sgn").innerHTML = lyr(P, j);
    }
    function lyr(P, j) { var h = "", fs = 31, W = P.map(function (p) { return wd20(p[0], fs) + (p[2] ? 18 : 4); }), t = W.reduce(function (a, b) { return a + b + 10; }, 24), x = 300 - t / 2 + 17; h = '<rect x="' + (300 - t / 2) + '" y="8" width="' + t + '" height="54" rx="14" fill="#fff"' + s19("#43208A", 4) + "/>"; P.forEach(function (p, i) { var c = D20[p[2]]; if (c) h += '<rect x="' + x + '" y="14" width="' + W[i] + '" height="42" rx="9" fill="' + c[2] + '"' + s19(c[1], 3) + "/>"; h += tt9(p[0], x + W[i] / 2, 46, fs, i === j ? "#D6321E" : c ? c[1] : K19, 700); x += W[i] + 10; }); return h; }
    function pose(b, still) {
      var s = b >= 15.4 && b < 40 ? "night" : "day", hop = still ? 0 : Math.abs(Math.sin(Math.PI * b)), sw = still ? 0 : Math.sin(Math.PI * b), upb = b - Math.floor(b) < 0.5, L = ((b % 8) + 8) % 8, big = b >= 31.6 || (b >= 0 && L >= 3.8 && L < 6 && b < 16), m = upb && !still ? "o" : "", psing = b >= 17.6 && b < 31.5;
      if (pl !== s) { pl = s; $("bgd").innerHTML = scene21("deck", { night: s === "night" }); }
      [["ct", "cat", 170, 1], ["cr", "crab", 280, 1.15], ["dg", "dog", 390, 1]].forEach(function (d, i) { var f = big ? "up" : i === 1 ? "" : "wave"; put(d[0], f + (big ? m : ""), function () { return who21(d[1], 1)(f, big ? m : ""); }); $(d[0]).setAttribute("transform", "translate(" + d[2] + " " + (312 - hop * (big ? 26 : 9)).toFixed(1) + ") rotate(" + (sw * (i % 2 ? -8 : 8)).toFixed(1) + ") scale(" + d[3] + ")"); });
      put("pr", "p" + (psing ? m : "") + big + (froze ? 1 : 0), function () { return parr21({ up: big || froze, face: psing ? m : "", hat: 1 }); }); $("pri").setAttribute("transform", "translate(0 " + (-hop * 8).toFixed(1) + ") rotate(" + (sw * 6).toFixed(1) + ")");
    }
    function frame() {
      if (my !== run) return; var t = FAST ? 0 : player.currentTime || 0, b = open ? (Date.now() % 100000) / 500 % 4 + 40 : t * 2 - 4;
      if (froze && !player.paused) player.pause();
      if (!open && !froze && nx < 2 && b >= STOP21[nx]) { froze = true; player.pause(); SFX.hic(); pose(b, 1); $("sgn").innerHTML = lyr(nx ? [["The parrot", 0], ["sings", 0], ["at night.", 0, "when"]] : [["We sail", 0], ["today.", 0, "when"]], -1); tok = ""; cls("big", "glp21"); note("🤚 <b>Move " + (nx ? "at night" : "today") + "!</b> Tap the parrot! 点鹦鹉，把 " + (nx ? "at night" : "today") + " 搬到句首！"); }
      if (!froze) { pose(b); if (!open) words(b); } window.__sb = b; window.requestAnimationFrame(frame);
    }
    function sing() { open = false; froze = false; nx = 0; tok = ""; fc = {}; pl = ""; $("chL").classList.remove("on"); $("chG").classList.remove("on"); say("song_sail", function () { if (my !== run) return; open = true; SFX.cheer(); note("👏 Tap the dancers to sing again! 点一点他们，再唱一遍！"); }); }
    $("big").addEventListener("click", function () { if (my !== run || locked()) return; if (!froze) { if (open) sing(); else SFX.pop(); return; } froze = false; var P = LY21[nx ? 5 : 2].slice(1); nx++; cls("big", "glp21", false); SFX.zap20(); $("sgn").innerHTML = lyr(P, -1); tok = "x"; fx(poof20(200, 40, 1)); note(WH); moveTo("pr", 190, 160, 0, 350); later(function () { if (my === run) moveTo("pr", PX[0], PX[1], 0, 500); }, 420); player.play(); });
    $("swt").addEventListener("click", function () { if (open && my === run && !locked()) sing(); });
    window.__e = function () { return { can: my === run, froze: froze, open: open, P: [PX[0], PX[1] - 50] }; }; sing(); frame();
  }
  window.__party = function (w, v, b, c) { my17 = { w: w, v: v, b: b, c: c }; show21(function () { __lefTest.startGame(3, 4); }); };
