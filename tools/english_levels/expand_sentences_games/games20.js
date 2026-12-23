  /* ===================== The Wish Machine: expanding sentences with details ===================== */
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
  /* ---------- who can be in a wish: dog, frog, bear, dragon; k: tiny, huge, pink, spotted ---------- */
  B19.bearP = ["#FF9CC4", "#A81F52", "#FFE1EE"];
  function dots20(w) { return '<g fill="#1E2A4A">' + (w === "frog" ? [[-12, -32, 4], [12, -22, 4.5], [-9, -14, 3], [4, -36, 3], [-20, -66, 3], [21, -65, 3]] : [[-14, -46, 5], [14, -36, 5.5], [-13, -27, 4], [6, -52, 4], [1, -24, 3.5], [-15, w === "bear" ? -94 : -95, 3.5], [13, w === "bear" ? -96 : -97, 3.5]]).map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }).join("") + "</g>"; }
  function cre20(w, k, o) {
    var h = w === "dog" ? pup20({ c: k === "pink" ? "P" : "W", spots: k === "spotted" ? 1 : 0, arm: o.arm, face: o.face }) : w === "frog" ? frog20({ arm: o.arm, face: o.face, c: k === "pink" ? ["#FF9CC4", "#A81F52", "#FFE1EE"] : null }) : w === "bear" ? perf19("bear", o) : drag20(o);
    if (k === "pink" && w === "bear") { B19.bk = B19.bear; B19.bear = B19.bearP; h = perf19("bear", o); B19.bear = B19.bk; }
    if (k === "pink" && w === "dragon") h = h.split("#8C5BD9").join("#FF9CC4").split("#B08CF0").join("#FFC9DE").split("#43208A").join("#A81F52");
    return k === "spotted" && w !== "dog" ? h + dots20(w) : h;
  }
  function size20(k) { return k === "tiny" ? 0.52 : k === "huge" ? 1.5 : 1; }
  function act20(f, v) {
    var m = function (c, x) { return '<g class="' + c + '">' + x + "</g>"; };
    return v === "jump" || v === "hop" ? m("jmp19", f("up")) : v === "dance" ? note19(-50, -92, "#E5533D") + note19(48, -98, "#2F6FD6") + m("dnc19", f("up")) : v === "sing" ? m("sng19", f("out", "o")) + gAt(36, 2, 1, mic19()) + note19(-46, -96, "#8C5BD9") + note19(56, -96, "#E5533D") : v === "sleep" ? m("slp19", f("", "sleep")) + zz19(30, -98) : v === "wave" ? f("wave") : f("");
  }
  function star20(m) { return gAt(0, 0, size20(m.k), act20(function (a, e) { return cre20(m.w, m.k, { arm: a, face: e }); }, m.v)); }
  function mor20() { return scene20("garden").replace("#BFE8FF", "#FFD7A6").replace('cx="528" cy="58" r="28"', 'cx="300" cy="172" r="46"'); }
  function place20(p, t) { return t === "morning" ? mor20() : scene20(p, { night: t === "night" }); }
  function soup20(k) { var h = soup19(k === "hot" ? 1 : 0); if (k === "hot") return h; h = soup19(1).replace(/<g class="stm19"[\s\S]*$/, ""); return k === "green" ? h.replace("#F5A623", "#6CC24A") : k === "cold" ? h.replace("#F5A623", "#BFE6FA") + '<g fill="#fff"' + s19("#3E8FC4", 2.600) + '><rect x="-24" y="-46" width="18" height="16" rx="3" transform="rotate(-12 -15 -38)"/><rect x="4" y="-48" width="18" height="16" rx="3" transform="rotate(10 13 -40)"/></g><path d="M-38 -14 v12 M-20 -4 v12 M20 -4 v12 M38 -14 v12"' + s19("#9ADCFA", 6) + "/>" : h; }
  // the thing of game 1 as the word says; k "" = plain
  function obj20(ob, k, v, still) {
    if (ob === "soup") return gAt(0, 0, 1.5, soup20(k)); if (ob === "cake") { var c = cake20(0); return gAt(0, 0, k === "big" ? 1.6 : k === "small" ? 0.5 : 1, k === "blue" ? c.replace("#FFC9DA", "#4FA3F0").replace("#FFF3DD", "#BFE0FF") : c); }
    var o = { c: k === "black" ? "K" : k === "pink" ? "P" : "W" }; if (k === "fluffy") o.fluffy = 1; if (k === "striped") o.stripes = 1; if (k === "spotted") o.spots = 1; if (k === "muddy") o.mud = 1;
    var f = function (a, e) { o.arm = a; o.face = e; return pup20(o); }; return gAt(0, 0, k === "small" ? 0.52 : k === "huge" ? 1.75 : 1.1, still ? f("") : act20(f, v));
  }
  // a picture in a golden frame, w × h, its middle at (x, y); inside: a part of 600 × 330 is not needed: (0, 0) is the middle of the ground line
  function frame20(x, y, w, h, inn, bg, id) { return '<g transform="translate(' + x + " " + y + ')"' + (id ? ' id="' + id + '"' : "") + '><rect x="' + (-w / 2 - 7) + '" y="' + (-h / 2 - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="12" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><svg x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" viewBox="' + -w / 2 + " " + (-h + 14) + " " + w + " " + h + '"><rect x="-200" y="-300" width="400" height="400" fill="' + (bg || "#E4F6FF") + '"/><rect x="-200" y="-6" width="400" height="60" fill="' + (bg ? "#2F7A55" : "#9BDB7A") + '"/>' + inn + "</svg></g>"; }

  /* ================= game 1: Bubble Zap ================= */
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, busy = true, over = false, missed = false, O = shuffle([0, 1, 2]), want = O.indexOf(0), X = [170, 278, 386], Y = 118, C = [300, 262], food = it.ob !== "dog";
    function pic(k, still) { return food ? gAt(0, 0, 1, '<path d="M-96 6 H96 L88 22 H-88Z M-78 20 V44 M78 20 V44" fill="#D9A066"' + s19("#5A3410", 5) + "/>") + obj20(it.ob, k) : obj20(it.ob, k, it.v, still); }
    function put(k, still) { $("act").innerHTML = pic(k, still); }
    world(scene20("garden") + '<g transform="translate(74 322) scale(.74)">' + mach20("m") + '</g><g id="wds">' + sent20([[it.a, ""], ["", "gap"], [it.b + ".", ""]], 232, 32, 29, 440) + "</g>" + frame20(524, 108, 112, 126, gAt(0, 0, it.ob === "cake" ? 0.6 : it.ob === "soup" ? 0.72 : 0.82, obj20(it.ob, it.o[0], it.v, 1)), "", "ph") + '<g transform="translate(524 194)"><rect x="-58" y="-15" width="116" height="30" rx="10" fill="#fff"' + s19("#8A5A08", 3) + "/>" + tt9("Mia’s wish", 0, 7, 19, "#1E2A4A", 800) + '</g><g transform="translate(300 ' + (food ? 296 : 318) + ')" id="act">' + pic("", 1) + "</g>" + (it.ob === "soup" ? gAt(446, 318, 0.95, who17("Mia", {})) : it.ob === "cake" ? moM(446, 312, 0.8, 1) : "") + X.map(function (x, i) { return bub20("bb" + i, it.o[O[i]], x, Y, 47, 21).replace('class="mv"', 'class="mv drag6"').replace(/<\/g>$/, hit20(98, 98) + "</g>"); }).join("") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Look at <b>Mia’s wish</b>. Which detail makes it come true? Pop that bubble!", "看看 Mia 的愿望图片，哪个细节对？把泡泡拖过去，也可以直接点！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { sayAll([it.p, "q1"]); }
    function go(i, x, y) {
      busy = true; SFX.whoosh(); fly17("bb" + i, [x || X[i], y || Y], [(X[i] + C[0]) / 2, 90], [C[0], C[1] - 40], T(520), 0, function () { return my === run; }, function () {
        off15("bb" + i); SFX.pop(); SFX.zap20(); fx(poof20(C[0], C[1] - 10, 1.1)); machFace20("m", i === want ? "" : "oops"); later(function () { if (my !== run) return; put(it.o[O[i]]); if (i === want) win(); else miss(i); }, T(260));
      });
    }
    function win() {
      over = true; [0, 1, 2].forEach(function (j) { off15("bb" + j); }); $("wds").innerHTML = sent20([[it.a, ""], [it.o[0], "kind"], [it.b + ".", ""]], 232, 32, 29, 440); sparkle(C[0], 200, true); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok1");
      mark(!missed, rc("bz-" + it.id, it.tag, "Which detail tells what kind? “" + it.t + "”", [it.o[0], "the", it.b.split(" ")[0]], it.o[0], "“" + it.o[0] + "” tells what kind.")); sayAll(["ok1", it.v1]); nextBtn(function () { playG1(r + 1, done); });
    }
    function miss(i) {
      missed = true; SFX.boing(); var N = it.x[O[i]]; bad(N[1], N[2]); [0, 1, 2].forEach(function (j) { off15("bb" + j); });
      say(N[0], function () { later(function () { if (my !== run) return; fx(poof20(C[0], C[1] - 10, 1.1)); put("", 1); machFace20("m", ""); var e = $("bb" + i); e.style.transition = "none"; e.style.transform = "translate(" + X[i] + "px," + Y + "px)"; [0, 1, 2].forEach(function (j) { off15("bb" + j, true); }); busy = false; ask(); }, T(500)); });
    }
    X.forEach(function (x, i) { drag12("bb" + i, function () { return [x, Y]; }, can, function () { go(i); }, function (a, b) { if (b > 160) go(i, a, b); else moveTo("bb" + i, x, Y, 0, T(250)); }); });
    hear17(can, ask); window.__a = function () { return { can: can(), want: want, X: X, Y: Y, C: C, over: over }; };
    sayAll((first ? ["i1"] : []).concat(first ? [it.p] : [it.p, "q1"]), done9(my, function () { busy = false; }));
  }

  /* ================= game 2: Conga Line ================= */
  function cat20(p, dn) {
    var j = dn ? "jmp19" : "";
    if (p === "dog") return gAt(300, 192, 1, act20(function (a, e) { return pup20({ c: "B", arm: a, face: e }); }, "wave"));
    if (p === "frog") return gAt(232, 194, 1.25, perf19("bear", {})) + gAt(350, 194, 0.62, act20(function (a, e) { return frog20({ arm: a, face: e }); }, "jump"));
    if (p === "soup") return gAt(262, 192, 0.98, who17("Mia", { arm: "" })) + gAt(352, 190, 1, soup20("hot"));
    if (p === "cake") return gAt(236, 192, 0.98, who17("Ben", {})) + gAt(356, 192, 1.15, cake20(0));
    if (p === "see") return gAt(220, 194, 1.1, pup20({ c: "W" })) + gAt(362, 194, 0.55, frog20({ arm: "wave" }));
    return gAt(240, 192, 0.98, who17("Ben", { arm: "" })) + gAt(352, 192, 0.86, pup20({ spots: 1 }));
  }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, busy = true, over = false, missed = false, n = it.w.length, fs = 27, Y = 238, GY = 296, H = [82, 128], GX = [], X = [], XX;
    function w(t) { return Math.max(fs * 2, t.length * fs * 0.56 + fs * 0.9); }
    function tot() { return it.w.concat([it.adj]).reduce(function (a, t) { return a + w(t); }, 0) + n * fs * 0.9; } while (tot() > 584) fs *= 0.97;
    function lay(L, g) { var t = L.reduce(function (a, q) { return a + w(q); }, 0) + (L.length - 1) * g, x = 300 - t / 2; return L.map(function (q) { var m = x + w(q) / 2; x += w(q) + g; return m; }); }
    // the open places are after each word
    var g0 = Math.min(46, (560 - it.w.reduce(function (a, t) { return a + w(t); }, 0)) / n); X = lay(it.w, g0); it.w.forEach(function (t, i) { GX.push(i < n - 1 ? (X[i] + w(t) / 2 + X[i + 1] - w(it.w[i + 1]) / 2) / 2 : Math.min(578, X[i] + w(t) / 2 + 20)); });
    function wrd(i, end) { return word20("wd" + i, it.w[i] + (end ? "." : ""), X[i], Y, { fs: fs, w: w(it.w[i]) }); }
    function spot(i) { return '<g id="gp' + i + '" class="tapc" transform="translate(' + GX[i].toFixed(1) + " " + GY + ')"><g id="gp' + i + 'b"><path d="M0 -18 L15 6 H-15Z" fill="#FFD84D"' + s19("#8A5A08", 4) + '/></g><rect x="-22" y="-92" width="44" height="122" fill="#fff" fill-opacity="0"/></g>'; }
    world(scene20("party") + '<g id="act">' + cat20(it.pic) + '</g><g id="wds"></g><g id="row">' + it.w.map(function (_, i) { return wrd(i, i === n - 1); }).join("") + "</g>" + it.w.map(function (_, i) { return spot(i); }).join("") + word20("adj", it.adj, H[0], H[1], { fs: Math.max(fs, 25) }).replace('class="mv"', 'class="mv drag6"').replace(/<\/g>$/, hit20(150, 84) + "</g>") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Where does <b>" + it.adj + "</b> go? Drag it into the line!", "“" + it.adj + "” 该站在哪里？把它拖进队伍，也可以直接点黄色箭头！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { sayAll([it.p, it.pa, "q2"]); }
    function near(x, y) { if (y < 180) return -1; var b = 0; GX.forEach(function (q, i) { if (Math.abs(q - x) < Math.abs(GX[b] - x)) b = i; }); return b; }
    function go(i) {   // i: after word i
      busy = true; var k = i + 1, L = it.w.slice(0, k).concat([it.adj], it.w.slice(k)); XX = lay(L, fs * 0.36); it.w.forEach(function (_, j) { off15("gp" + j); moveTo("wd" + j, XX[j < k ? j : j + 1], Y, 0, T(300)); }); moveTo("adj", XX[k], Y, 0, T(300)); SFX.whoosh();
      later(function () { if (my !== run) return; if (k === it.at) win(k); else miss(k, i); }, T(420));
    }
    function win(k) {
      over = true; SFX.zap20(); $("row").innerHTML = ""; off15("adj"); var L = it.s.slice(0, -1).split(" "), h = ""; L.forEach(function (t, j) { h += word20("wn" + j, t + (j === L.length - 1 ? "." : ""), XX[j], Y, { fs: fs, w: w(t), k: j === k ? "kind" : "" }); }); $("row").innerHTML = '<g class="wlk20">' + h + "</g>"; L.forEach(function (_, j) { var e = $("wn" + j + "b"); e.setAttribute("class", "cng20"); e.style.animationDelay = -(j % 2) * 0.42 + "s"; });
      sparkle(XX[k], Y - 10, true); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok2"); conga20(my);
      mark(!missed, rc("cl-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "The adjective goes before the noun.")); sayAll(["ok2", it.v2]); nextBtn(function () { playG2(r + 1, done); });
    }
    function miss(k, i) {
      missed = true; SFX.boom19(); var N = it.y && it.y[0] === k ? it.y.slice(1) : it.x; it.w.concat([0]).forEach(function (_, j) { var id = j < n ? "wd" + j : "adj", e = $(id + "b"); e.style.transition = "transform " + T(300) + "ms ease-in"; e.style.transform = "translateY(" + (10 + (j % 3) * 8) + "px) rotate(" + [24, -30, 16, -18, 34, -26][j % 6] + "deg)"; }); puff(XX[k], Y + 30);
      bad(N[1], N[2]); say(N[0], function () { later(function () { if (my !== run) return; it.w.concat([0]).forEach(function (_, j) { var id = j < n ? "wd" + j : "adj"; $(id + "b").style.transform = ""; if (j < n) { moveTo(id, X[j], Y, 0, T(300)); off15("gp" + j, true); } }); moveTo("adj", H[0], H[1], 0, T(300)); later(function () { busy = false; ask(); }, T(360)); }, T(300)); });
    }
    drag12("adj", function () { return H; }, can, null, function (x, y) { var i = near(x, y); if (i < 0) moveTo("adj", H[0], H[1], 0, T(250)); else go(i); });
    it.w.forEach(function (_, i) { $("gp" + i).addEventListener("click", function () { if (can()) go(i); }); });
    hear17(can, ask); window.__b = function () { return { can: can(), want: it.at - 1, X: GX, Y: GY - 6, H: H, over: over }; };
    sayAll((first ? ["i2"] : []).concat([it.p, it.pa, "q2"]), done9(my, function () { busy = false; }));
  }
  // conga: one, two, three, kick
  function conga20(my) { var i = 0; (function b() { if (my !== run || i > 15) return; var q = i++; if (q % 4 === 3) { SFX.pop(); beepX(784, 0, 0.12, "triangle"); } else beepX([392, 440, 494][q % 4], 0, 0.1, "triangle"); beepX(q % 2 ? 1800 : 110, 0, 0.05, "square"); later(b, T(210)); })(); }

  /* ================= game 3: Magic Door ================= */
  function who20(w, v) { return v === "pie" ? act19(w, "pie") : act20(function (a, e) { return w === "frog" ? frog20({ arm: a, face: e }) : w === "dog" ? pup20({ c: "B", arm: a, face: e }) : perf19(w, { arm: a, face: e }); }, v); }
  function pal20(d) { return d === "with Mo" ? moM(0, -4, 0.95, 1) : who17(d.split(" ")[1], { arm: "wave" }); }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, busy = true, over = false, missed = false, O = shuffle([0, 1, 2]), want = O.indexOf(0), X = 296, Y = [112, 172, 232], DX = 492, DY = 324, where = it.k === "where", still = it.v === "pie" ? "" : "wave";
    var PL = { "in the pond": ["pond"], "at the beach": ["beach"], "in the park": ["park"], "in the kitchen": ["kitchen"], "at night": ["garden", "night"], "in the morning": ["garden", "morning"] };
    world(scene20("garden") + '<g id="wds">' + sent20([[it.a, ""], ["", "gap"]], 232, 32, 29, 440) + "</g>" + door20("d", 136, 210, where ? "Where?" : "When?", "") + '<g id="ch" class="mv" style="transform:translate(96px,318px)">' + gAt(0, 0, 1.15, who20(it.w, still)) + "</g>" + Y.map(function (y, i) { return chip20("cd" + i, it.o[O[i]], X, y, 23, 206); }).join("") + '<g id="fx"></g>'); $("d").setAttribute("transform", "translate(" + DX + " " + DY + ")");
    panel.innerHTML = taskHTML(where ? "The door asks: <b>Where?</b> Which detail opens it?" : "The door asks: <b>When?</b> Which detail opens it?", (where ? "门问：在哪里？" : "门问：什么时候？") + "把对的细节拖到门上，也可以直接点！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { say(it.p); }
    function open(on) { $("dD").classList.toggle("on", on); }
    function go(i) {
      busy = true; SFX.whoosh(); moveTo("cd" + i, DX, DY - 110, 0.5, T(320));
      later(function () {
        if (my !== run) return; off15("cd" + i); var t = it.o[O[i]], p = PL[t]; $("dV").innerHTML = p ? place20(p[0], p[1]) : scene20("garden") + gAt(300, 300, 2, pal20(t)); SFX.chime(); open(true);
        later(function () { if (my !== run) return; if (i === want) win(); else miss(i); }, T(650));
      }, T(340));
    }
    function win() {
      over = true; [0, 1, 2].forEach(function (j) { off15("cd" + j); }); $("wds").innerHTML = sent20([[it.a, ""], [it.o[0], it.k], [".", ""]], 232, 32, 27, 440); SFX.ding();
      fly17("ch", [96, 318], [300, 190], [DX, 318], T(900), 0, function () { return my === run; }, function () {
        world(place20(it.sc[0], it.sc[1]) + '<g transform="translate(300 ' + (it.sc[0] === "pond" ? 296 : 316) + ') scale(1.35)">' + who20(it.w, it.v) + '</g><g id="wds">' + sent20([[it.a, ""], [it.o[0], it.k], [".", ""]], 300, 32, 32, 580) + '</g><g id="fx"></g>'); if (it.v === "jump" && it.w === "dog") $("wds").insertAdjacentHTML("beforebegin", gAt(420, 316, 1, '<g transform="translate(0 -20)"><g class="spn19">' + ball19(20) + "</g></g>"));
        sparkle(300, 190, true); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok3"); mark(!missed, rc("md-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "“" + it.ans + "” tells " + it.k + ".")); sayAll(["ok3", it.v3]); nextBtn(function () { playG3(r + 1, done); });
      });
    }
    function miss(i) {
      missed = true; SFX.boing(); var N = it.x[O[i]]; bad(N[1], N[2]);
      say(N[0], function () { open(false); later(function () { if (my !== run) return; SFX.pop(); off15("cd" + i, true); moveTo("cd" + i, X, Y[i], 1, T(300)); busy = false; ask(); }, T(600)); });
    }
    Y.forEach(function (y, i) { drag12("cd" + i, function () { return [X, y]; }, can, function () { go(i); }, function (x) { if (x > 370) go(i); else moveTo("cd" + i, X, y, 0, T(220)); }); });
    hear17(can, ask); window.__c = function () { return { can: can(), want: want, X: X, Y: Y, C: [DX, DY - 110], over: over }; };
    sayAll((first ? ["i3"] : []).concat([it.p]), done9(my, function () { busy = false; }));
  }

  /* ================= game 4: Secret Pick ================= */
  function kid20(n, k) { var o = { face: "sleep" }; if (n === "frog") return gAt(0, 0, k === "big" ? 1.12 : 0.62, frog20(o)); if (k === "fluffy") o.fluffy = 1; if (k === "spotted") o.spots = 1; if (k === "striped") o.stripes = 1; if (k === "muddy") o.mud = 1; if (k === "brown") o.c = "B"; if (k === "pink") o.c = "P"; return gAt(0, 0, 0.86, pup20(o)); }
  // the sleeper on or in its place; the foot at (0, 0)
  function bedP20(n, k, p) {
    var a = '<g class="slp20">' + kid20(n, k) + "</g>";
    if (p === "in a box") return '<path d="M-44 -34 H44 V-10 H-44Z" fill="#A8763C"' + s19("#5A3410", 4) + "/>" + gAt(0, -8, 1, a) + '<path d="M-50 -36 H50 L44 4 H-44Z" fill="#D9A066"' + s19("#5A3410", 4) + '/><path d="M-22 -16 H22"' + s19("#5A3410", 4) + "/>";
    if (p === "on a rug") return '<ellipse cy="0" rx="54" ry="13" fill="#E5533D"' + s19("#8E2415", 4) + '/><ellipse cy="-1" rx="38" ry="7" fill="#FFD84D"/>' + a;
    if (p === "on a chair") return '<path d="M-36 6 V-84 Q-36 -98 -22 -98 H22 Q36 -98 36 -84 V6 M-36 -34 H36" fill="#4FA3F0"' + s19("#1D4F8F", 5) + '/><path d="M-42 -34 H42 V-20 H-42Z" fill="#7DBBF5"' + s19("#1D4F8F", 4) + "/>" + gAt(0, -30, 0.92, a) + '<path d="M-42 -28 H42 V-18 H-42Z" fill="#7DBBF5"' + s19("#1D4F8F", 4) + "/>";
    return '<path d="M0 -132 L-60 4 H60Z" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><path d="M0 -118 L-44 4 H44Z" fill="#7A4A1C"/>' + gAt(0, 2, 0.86, a) + '<path d="M0 -132 L-60 4 H-38 Q-34 -50 0 -120 Q34 -50 38 4 H60Z" fill="#F5A623"' + s19("#8A5A08", 4) + "/>";
  }
  function mask20() { return '<path d="M-23 -7 H23 V7 H-23Z" fill="#5A2A9E"' + s19("#2A1060", 3) + "/>"; }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, busy = true, over = false, missed = false, mine = r >= 2, step = mine ? 0 : 1, cur = "", X = [176, 290, 404, 518], Y = 312, S = shuffle([[0, 0], [0, 1], [1, 0], [1, 1]]), tg = mine ? -1 : Math.floor(Math.random() * 4), gone = [0, 0, 0, 0], CX = [], CY = 116, CH = [], last = r === R4.length - 1;
    function slot(i) { return '<g id="sl' + i + '" class="mv tapc" style="transform:translate(' + X[i] + "px," + Y + 'px)"><g id="sl' + i + 'b">' + gAt(0, 0, 1, bedP20(it.n, it.K[S[i][0]], it.P[S[i][1]])) + '</g><rect x="-56" y="-136" width="112" height="148" fill="#fff" fill-opacity="0"/></g>'; }
    function photo() { return tg < 0 ? "" : frame20(64, 84, 100, 124, gAt(0, 0, 0.88, bedP20(it.n, it.K[S[tg][0]], it.P[S[tg][1]])), "#27306B"); }
    function face() { return mine ? '<g transform="translate(58 314)">' + bolt(0, 0, 0.62) + "</g>" : gAt(58, 322, 1.2, who17("Mia", {})); }
    function sen(k, p) { return sent20([["The", ""]].concat(k ? [[k, "kind"]] : []).concat([[it.n + " sleeps", ""]]).concat(p ? [[p, "where"]] : []).concat([[".", ""]]), 362, 34, 28, 456); }
    world(scene20("garden", { night: 1 }) + '<g id="wds">' + sen() + '</g><g id="wh">' + face() + '</g><g id="ph">' + photo() + "</g>" + X.map(function (_, i) { return slot(i); }).join("") + '<g id="op"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("", "", listen17()); text();
    function text() { var t = document.querySelector(".task"); t.innerHTML = step === 0 ? "Pick one! It is <b>your secret</b>!<small>悄悄选一只，点一下它！</small>" : step === 1 ? (mine ? "Tell Bolt about your secret. <b>What kind?</b>" : "Look at the picture. <b>What kind?</b>") + "<small>" + (mine ? "用细节告诉 Bolt：是什么样的？" : "看看图片：是什么样的？") + "</small>" : (mine ? "One more detail: <b>Where?</b>" : "Look at the picture. <b>Where?</b>") + "<small>再加一个细节：在哪里？</small>"; }
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { sayAll(step === 0 ? [] : step === 1 ? [it.p, mine ? "q6" : "q4"] : [cur, "q5"]); }
    function chips() { var L = step === 1 ? it.K : it.P; CH = shuffle(L.map(function (_, i) { return i; })); var W = L.map(function (t, i) { return Math.max(96, wd20(L[CH[i]], 22) + 32); }), t = W.reduce(function (a, b) { return a + b; }, 0) + (L.length - 1) * 14, x = 362 - t / 2; CX = W.map(function (w) { var m = x + w / 2; x += w + 14; return m; }); $("op").innerHTML = CX.map(function (c, i) { return chip20("op" + i, L[CH[i]], c, CY, 22, W[i]).replace("drag6", "tapc"); }).join(""); CX.forEach(function (_, i) { $("op" + i).addEventListener("click", function () { if (can()) pick(i); }); }); }
    function up(i, back) { var e = $("sl" + i); if (!back) { e.firstChild.insertAdjacentHTML("afterbegin", '<g class="bln20" transform="translate(0 -96) scale(.8)">' + balo19(3) + "</g>"); } moveTo("sl" + i, X[i], back ? Y : -80, 0, T(back ? 500 : 1100)); }
    function pick(i) {
      busy = true; var j = CH[i], q = step === 1 ? 0 : 1, L = step === 1 ? it.K : it.P; try { player.pause(); } catch (e) {} SFX.pop(); each(document.querySelectorAll("#op .mv"), function (e, n) { if (n !== i) e.style.display = "none"; });
      if (j === S[tg][q]) {
        $("wds").innerHTML = step === 1 ? sen(L[j]) : sen(it.K[S[tg][0]], L[j]); SFX.zap20(); $("op").innerHTML = ""; S.forEach(function (s, n) { if (!gone[n] && s[q] !== j) { gone[n] = 1; up(n); } }); SFX.whoosh();
        later(function () {
          if (my !== run) return; S.forEach(function (_, n) { if (gone[n]) off15("sl" + n); });
          if (step === 1) { step = 2; cur = "k4_" + it.id + j; text(); var G = D.GEN.ok4; good(G[1], G[2]); chips(); sayAll(["ok4", cur, "q5"], done9(my, function () { busy = false; })); return; }
          over = true; var s = "The " + it.K[S[tg][0]] + " " + it.n + " sleeps " + L[j] + ".", k1 = "The " + it.K[S[tg][0]] + " " + it.n + " sleeps."; moveTo("sl" + tg, 362, Y, 1.35, T(500)); later(function () { if (my === run) { sparkle(362, 210, true); confetti(16); } }, T(520)); if (mine) $("wh").innerHTML = '<g transform="translate(58 314)">' + bolt(0, 0, 0.62) + "</g>";
          $("fs").innerHTML = '<b class="fixed">' + s + "</b>"; win17({ zh: it.Z[S[tg][0]] + "的" + it.zn + "睡在" + it.ZP[S[tg][1]] + "。" }, mine ? "ok6" : "ok5"); mark(!missed, rc("sp-" + it.id, it.tag, "Which sentence has two details?", shuffle([it.s, k1, s]), s, "“" + it.K[S[tg][0]] + "” tells what kind. “" + L[j] + "” tells where."));
          sayAll([mine ? "ok6" : "ok5", "v4_" + it.id + S[tg][0] + S[tg][1]]); nextBtn(function () { if (last) bagScreen(3, function () { show20(done); }); else playG4(r + 1, done); });
        }, T(1200)); return;
      }
      missed = true; var N = it.x[(q ? "p" : "k") + j], all = j === 2; bad(N[1], N[2]); SFX.boing(); if (all) S.forEach(function (_, n) { if (!gone[n]) kick6("sl" + n + "b", "shake12", T(500)); }); else { up(tg); later(function () { if (my !== run) return; each($("sl" + tg).querySelectorAll(".bln20"), function (e) { e.parentNode.removeChild(e); }); up(tg, 1); SFX.pop(); }, T(1100)); }
      say(N[0], function () { later(function () { if (my !== run) return; each(document.querySelectorAll("#op .mv"), function (e) { e.style.display = ""; }); busy = false; ask(); }, T(400)); });
    }
    X.forEach(function (_, i) { $("sl" + i).addEventListener("click", function () { if (!can() || step) return; tg = i; busy = true; SFX.chime(); sparkle(X[i], 230, true); $("ph").innerHTML = photo(); step = 1; text(); chips(); ask20(); }); });
    function ask20() { sayAll([it.p, "q6"], done9(my, function () { busy = false; })); }
    if (mine) $("wh").innerHTML += '<g transform="translate(58 314)">' + '<g id="msk" transform="translate(0 ' + MSK20 + ')">' + mask20() + "</g></g>"; else chips();
    hear17(can, ask); window.__d = function () { return { can: can(), step: step, tg: tg, ch: CH, S: S, X: X, Y: Y - 60, CX: CX, CY: CY, over: over, mine: mine, p: step === 2 ? cur : it.p }; };
    sayAll(mine ? ["i5"] : (first ? ["i4"] : []).concat([it.p, "q4"]), done9(my, function () { busy = false; }));
  }
  var MSK20 = -85;

  /* ---------- the child's own wish: who, what kind, what it does, where or when; then the machine makes it, and the song that grows ---------- */
  var PICK17 = [["w", "Who is in <b>your wish</b>?", "你的愿望里有谁？"], ["k", "<b>What kind?</b>", "什么样的？"], ["v", "What does it <b>do</b>?", "它在做什么？"], ["c", "<b>Where</b>, or <b>when</b>?", "在哪里，或者什么时候？"]];
  function mine17() { return { w: my17.w || "frog", k: my17.k || "", v: my17.v || "", c: my17.c || "" }; }
  function full20() { var m = mine17(); return { w: m.w, k: m.k || "tiny", v: m.v || "dance", c: m.c || "party" }; }
  function lab19(k, v) { return D.OWN[k].filter(function (q) { return q[0] === v; })[0][1]; }
  function words20(m) { return [["The", ""]].concat(m.k ? [[lab19("k", m.k), "kind"]] : []).concat([[lab19("w", m.w) + (m.v ? " " + lab19("v", m.v) : ""), ""]]).concat(m.c ? [[lab19("c", m.c), m.c === "night" ? "when" : "where"]] : []); }
  function line17(m) { return words20(m).map(function (p) { return p[0]; }).join(" "); }
  function sc20(c) { return c === "night" ? scene20("garden", { night: 1 }) : scene20(c || "garden"); }
  function photo17(id, m) { return '<g id="' + id + '"><rect x="-256" y="-148" width="512" height="296" rx="16" fill="#FFD84D" stroke="#A8620A" stroke-width="6"/><svg x="-240" y="-132" width="480" height="264" viewBox="0 0 600 330">' + sc20(m.c) + gAt(300, m.c === "pond" ? 298 : 316, 1.25, star20(m)) + (m.v ? sent20(words20(m), 300, 34, 30, 570) : "") + "</svg>" + [[-248, -140], [248, -140], [-248, 140], [248, 140]].map(function (p) { return gAt(p[0], p[1], 1, star5(14, "#fff", "#A8620A")); }).join("") + "</g>"; }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], O = D.OWN[K[0]], chosen = false; bag.push(i); gtitle.innerHTML = "<b>⭐ My wish</b><span>我的愿望</span>";
    function art(v) { var m = mine17(); return i === 0 ? gAt(0, 26, 0.62, cre20(v, "", { arm: "wave" })) : i === 1 ? gAt(0, 28, 0.5, gAt(0, 0, v === "huge" ? 1.35 : v === "tiny" ? 0.6 : 1.1, cre20(m.w, v, {}))) : i === 2 ? gAt(0, 24, 0.55, act20(function (a, e) { return cre20(m.w, m.k, { arm: a, face: e }); }, v)) : '<svg x="-48" y="-44" width="96" height="70" viewBox="60 0 480 330" preserveAspectRatio="xMidYMid slice">' + sc20(v) + "</svg>"; }
    function draw() {
      var m = mine17(); world('<rect width="600" height="330" fill="#EFE6FF"/><g transform="translate(180 165) scale(.66)">' + photo17("mp", m) + "</g>" + O.map(function (q, j) { var on = my17[K[0]] === q[0] && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (420 + (j % 2) * 116) + " " + (100 + Math.floor(j / 2) * 130) + ')"><rect x="-54" y="-54" width="108" height="112" rx="13" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(q[0]) + tt9(q[1], 0, 48, q[1].length > 11 ? 16 : 19, "#1E2A4A", 800) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = O[+e.getAttribute("data-i")][0]; chosen = true; draw(); SFX.chime(); sparkle(180, 220, true); if (i === 1) { var z = mine17(); say("v5_" + z.w + "_" + z.k); } if (!$("nextq")) nextBtn(cb, i === 3 ? "Make my wish ▶ <small>实现愿望</small>" : "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[1] + "<small>" + K[2] + '</small></div><div class="note" id="note">⭐ ' + bag.length + " / 4</div></div>"; say("bag" + i);
  }
  function show20(done) {
    run++; var my = run, k, m = full20(), did = false; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>⭐ My wish</b><span>我的愿望</span>";
    world(scene20("party") + '<g id="stt"></g><g id="big" class="tapc" transform="translate(300 322) scale(1.2)">' + mach20("m") + '<g transform="translate(70 -110)">' + hit20(120, 170) + '</g></g><g id="sgn">' + sent20(words20(m).concat([["!", ""]]), 300, 36, 30, 580) + '</g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>Pull the lever!</b><small>拉下拉杆，实现你的愿望！</small></div><div class="note" id="note"></div></div>';
    function go() {
      if (did || my !== run || locked()) return; did = true; try { player.pause(); } catch (e) {} pull20("m"); machFace20("m", "work"); SFX.whir(); SFX.drum();
      later(function () { if (my !== run) return; SFX.boom19(); fx(poof20(300, 210, 2.2)); }, T(1300));
      later(function () { if (my !== run) return; off15("big"); $("stt").innerHTML = sc20(m.c) + gAt(300, m.c === "pond" ? 298 : 316, 1.3, star20(m)); $("sgn").innerHTML = sent20(words20(m).concat([["!", ""]]), 300, 36, 32, 580); SFX.cheer(); confetti(40); note("🎉 " + line17(m) + "!"); sayAll(["v5_" + m.w + "_" + m.k, "v6_" + m.v + "_" + m.c, "fin", "sing"], done9(my, function () { song20(done); })); }, T(1650));
    }
    $("big").addEventListener("click", go); window.__p = function () { return { can: !did && my === run, P: [384, 170] }; }; say("pull");
  }
  /* the song that grows: song_grow.mp3, 2 beats a second, 4 beats before the first word. The music stops twice; the child pulls the lever, and one more detail comes in */
  var LY20 = [[0, ["The frog", 0], ["dances!", 2]], [8, ["The", 8], ["green", 9, "kind"], ["frog", 10], ["dances!", 12]], [16, ["The", 16], ["green", 17, "kind"], ["frog", 18], ["dances", 20], ["in the pond!", 22, "where"]], [28, ["Add a detail!", 28], ["Make it clear!", 32]], [34.8, ["Hooray!", 35]]], STOP20 = [6.4, 14.4];
  function song20(done) {
    run++; var my = run, nx = 0, froze = false, open = false, tok = "", pl = "", fc = {}, WH = "🎵 The sentence grows! 句子变长啦！";
    gtitle.innerHTML = "<b>🎵 The song that grows</b><span>越唱越长的歌</span>";
    world('<g id="bgd"></g><g id="dn">' + ["dg", "fr", "dr"].map(function (d) { return '<g id="' + d + '"><g id="' + d + 'i"></g></g>'; }).join("") + '</g><g class="tapc" id="swt"><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="big" class="tapc" transform="translate(76 324) scale(.84)">' + mach20("m", { word: "♪ ♪" }) + '<g transform="translate(20 -100)">' + hit20(200, 210) + '</g></g><g id="sgn"></g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing and dance!</b> When the music stops, pull the lever!<small>一起唱，一起跳！音乐一停，就拉下拉杆！</small></div><div class="note" id="note">' + WH + "</div></div>";
    nextBtn(function () { player.pause(); player.ontimeupdate = null; playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
    function verse(b) { var q = LY20[0]; LY20.forEach(function (l) { if (b >= l[0] - 0.6) q = l; }); return q; }
    function put(id, k, f) { if (fc[id] === k) return; fc[id] = k; $(id + "i").innerHTML = f(); }
    function words(b) {
      var q = verse(b), P = q.slice(1), j = -1; P.forEach(function (p, i) { if (b >= p[1] - 0.12) j = i; }); var k = q[0] + "/" + j; if (k === tok) return; tok = k;
      if (q[0] > 30 && b < 40) { SFX.cheer(); confetti(40); }
      $("sgn").innerHTML = sent20(q[0] < 28 ? P.map(function (p, i) { return [p[0], p[2] || ""]; }) : P.map(function (p) { return [p[0], ""]; }), 300, 34, 31, 580).replace(/(<text )/g, function (m) { return m; }); var T9 = $("sgn").querySelectorAll("text"); if (T9[j]) T9[j].setAttribute("fill", "#D6321E");
    }
    function pose(b, still) {
      var v = b >= 15.4 && b < 40 ? 2 : b >= 7.4 ? 1 : 0, s = v === 2 || b >= 40 ? "pond" : "party", hop = still ? 0 : Math.abs(Math.sin(Math.PI * b)), sw = still ? 0 : Math.sin(Math.PI * b), upb = b - Math.floor(b) < 0.5, L = ((b % 8) + 8) % 8, big = b >= 27.6 || (b >= 0 && (v === 2 ? b >= 19.8 && b < 25 : L >= 1.8 + v * 2 && L < 5.8 + v));
      if (pl !== s) { pl = s; $("bgd").innerHTML = scene20(s); }
      var gr = v > 0 || b >= 40, y = s === "pond" ? 290 : 306, m = upb && !still ? "o" : "";
      put("fr", gr + m + big, function () { return frog20({ arm: big ? "up" : "", face: big ? m : "", c: gr ? null : ["#F4F6FA", "#5B6B86", "#FFFFFF"] }); }); $("fr").setAttribute("transform", "translate(330 " + (y - hop * (big ? 30 : 6)).toFixed(1) + ") rotate(" + (sw * (big ? 14 : 5)).toFixed(1) + ") scale(1.5)");
      put("dg", "d" + (b >= 27.6), function () { return pup20({ c: "B", arm: b >= 27.6 ? "up" : "" }); }); $("dg").setAttribute("transform", "translate(218 " + (y + 8 - hop * 8).toFixed(1) + ") rotate(" + (-sw * 6).toFixed(1) + ") scale(.9)");
      put("dr", "r" + (b >= 34.6) + (b >= 27.6), function () { return drag20({ arm: b >= 27.6 ? "up" : "", fire: b >= 34.6 && b < 40 }); }); $("dr").setAttribute("transform", "translate(470 " + (y + 4 - hop * 12).toFixed(1) + ") rotate(" + (sw * 7).toFixed(1) + ") scale(.72)");
    }
    function frame() {
      if (my !== run) return; var t = FAST ? 0 : player.currentTime || 0, b = open ? (Date.now() % 100000) / 500 % 4 + 40 : t * 2 - 4;
      if (froze && !player.paused) player.pause();
      if (!open && !froze && nx < 2 && b >= STOP20[nx]) { froze = true; player.pause(); SFX.hic(); pose(b, 1); $("sgn").innerHTML = sent20(nx ? [["The", ""], ["green", "kind"], ["frog dances", ""], ["", "gap"]] : [["The", ""], ["", "gap"], ["frog dances.", ""]], 300, 34, 31, 580); tok = ""; cls("big", "glo20"); note(nx ? "🤚 <b>Where?</b> Pull the lever! 在哪里？拉下拉杆！" : "🤚 <b>What kind?</b> Pull the lever! 什么样的？拉下拉杆！"); }
      if (!froze) { pose(b); if (!open) words(b); } window.__sb = b; window.requestAnimationFrame(frame);
    }
    function sing() { open = false; froze = false; nx = 0; tok = ""; fc = {}; pl = ""; say("song_grow", function () { if (my !== run) return; open = true; SFX.cheer(); note("👏 Tap the dancers to sing again! 点一点他们，再唱一遍！"); }); }
    $("big").addEventListener("click", function () { if (my !== run || locked()) return; if (!froze) { if (open) sing(); else SFX.pop(); return; } froze = false; nx++; pull20("m"); machFace20("m", "work"); cls("big", "glo20", false); SFX.zap20(); fx(poof20(330, 230, 1.6)); note(WH); player.play(); later(function () { pull20("m", false); machFace20("m", ""); }, 900); });
    $("swt").addEventListener("click", function () { if (open && my === run && !locked()) sing(); });
    window.__e = function () { return { can: my === run, froze: froze, open: open, P: [140, 170] }; }; sing(); frame();
  }
  window.__party = function (w, k, v, c) { my17 = { w: w, k: k, v: v, c: c }; show20(function () { __lefTest.startGame(3, 4); }); };
