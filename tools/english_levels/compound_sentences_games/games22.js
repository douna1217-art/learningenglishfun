  /* ===================== The Float Parade: compound sentences with and, but ===================== */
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

  D20.one = D22.one; D20.two = D22.two; D20.and = D22.and; D20.but = D22.but; D20.gap = ["#fff", "#5A2A9E", "#fff"];
  SFX.ring22 = function () { [0, 0.16].forEach(function (d) { beepX(1976, d, 0.3, "triangle"); beepX(2637, d + 0.02, 0.22, "sine"); }); };
  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  // what stands on a float: a friend doing something, or a thing that does nothing
  function pin22(p) { return '<path d="M0 0 V-40"' + s19("#8A5A20", 6) + '/><g transform="translate(-36 -112)"><rect x="-5" y="-5" width="82" height="82" rx="9" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><svg width="72" height="72" viewBox="' + (p === "beach" ? "0" : "150") + ' 70 260 260">' + scene20(p) + "</svg></g>"; }
  function seat22(k) {
    return k === "bal" ? '<path d="M0 -4 V-58"' + s19(K19, 3) + '/><ellipse cy="-88" rx="26" ry="32" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M-12 -98 q2 -10 11 -12" fill="none"' + s19("#fff", 5) + "/>" : k === "*flag" ? gAt(46, 40, 1, flag22()) : k === "drum" ? gAt(0, -12, 1.2, drum19()) : k === "song" ? '<rect x="-28" y="-84" width="56" height="70" rx="6" fill="#fff"' + s19(K19, 4) + "/>" + gAt(-4, -52, 1.3, note19(0, 0, "#E5533D")) : /^(park|pond|beach)$/.test(k) ? pin22(k) : who22(k)("", "") + '<g transform="translate(38 -106)"><path d="M-22 -18 h44 q8 0 8 8 v18 q0 8 -8 8 h-28 l-12 12 v-12 h-4 q-8 0 -8 -8 v-18 q0 -8 8 -8Z" fill="#fff"' + s19(K19) + "/>" + tt9("...", 0, 5, 28, K19, 800) + "</g>";
  }
  function ride22(w, v) { return w.charAt(0) === "*" ? seat22(w) : v === "fly" ? '<g class="fly19">' + gAt(0, -26, 0.82, parr21({ fly: 1 })) + "</g>" : do22(w, v); }
  function press22(id, t, zh, x, y, w, h, fs) { return '<g id="' + id + '" class="mv tapc" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9(t, 0, zh ? -h * 0.02 : fs * 0.35, fs, K19, 700) + (zh ? tt9(zh, 0, h * 0.34, fs * 0.68, "#4A5878", 700) : "") + "</g></g>"; }

  /* ================= game 1: Hop On! ================= */
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, busy = true, over = false, missed = false, O = shuffle([0, 1, 2]), Y = [112, 176, 240], X = 466, fs = Math.min(27, 224 / (it.opts.reduce(function (a, t) { return Math.max(a, t.length); }, 0) * 0.52));
    function sen(b, col) { return sen22(it.a, it.t, b, 300, 34, { col: col, fs: 28 }); }
    world('<g id="wr" class="stop22">' + stre22({ flags: 0 }) + pass22() + tan22("tb", 186, 306, 1.02, do22(it.A[0], it.A[1]), "", it.t) + '</g><g id="sn">' + sen("?") + '</g><g id="cds">' + O.map(function (j, i) { return press22("cd" + i, it.opts[j], "", X, Y[i], 240, 50, fs); }).join("") + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Who can go on the second float? Finish the sentence!", "谁能站上第二辆花车？把句子补完整，点一下，也可以拖上去！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { sayAll([it.p, "q1"]); }
    function pick(i) {
      busy = true; try { player.pause(); } catch (e) {} var j = O[i]; SFX.whoosh(); moveTo("cd" + i, 280, 226, 0.6, T(420));
      later(function () {
        if (my !== run) return; $("cd" + i).style.display = "none"; SFX.pop();
        if (j === 0) {
          over = true; setHalf22("tbB", "B", do22(it.B[0], it.B[1])); $("tbL").innerHTML = link22(it.t, it.t); $("cds").innerHTML = ""; $("sn").innerHTML = sen(it.b, 1); $("wr").classList.remove("stop22"); SFX.ring22(); moveTo("tb", 112, 0, 0, T(900)); sparkle(290, 180, true);
          $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; win17(it, "ok1"); mark(!missed, rc("ho-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "Both halves are complete sentences.")); sayAll(["ok1", it.v1]); nextBtn(function () { playG1(r + 1, done); }); return;
        }
        missed = true; var N = it.x[j - 1]; setHalf22("tbB", "B", seat22(it.pic[j - 1])); kick6("tbb", "wob22", T(900)); later(function () { cls("tbBt", "fall22"); SFX.boing(); }, T(500)); bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; cls("tbBt", "fall22", false); setHalf22("tbB", "B", ""); $("cd" + i).style.display = ""; moveTo("cd" + i, X, Y[i], 1, T(350)); later(function () { if (my !== run) return; busy = false; ask(); }, T(380)); });
      }, T(460));
    }
    O.forEach(function (_, i) { drag12("cd" + i, function () { return [X, Y[i]]; }, can, function () { pick(i); }, function (a) { if (a < 390) pick(i); else moveTo("cd" + i, X, Y[i], 0, T(220)); }); });
    hear17(can, ask); window.__a = function () { return { can: can(), O: O, X: X, Y: Y, S: [280, 220], over: over, p: it.p }; };
    sayAll((first ? ["i1"] : []).concat([it.p, "q1"]), done9(my, function () { busy = false; }));
  }

  /* ================= game 2: Which Way? ================= */
  // a float from the front
  function front22(h) { var c = D22.one; return '<rect x="-70" y="-150" width="140" height="156" fill="#fff" fill-opacity="0"/><path d="M-38 -14 V0 M38 -14 V0"' + s19(K19, 15) + '/><rect x="-60" y="-46" width="120" height="34" rx="9" fill="' + c[0] + '"' + s19(c[1], 4) + '/><path d="M-60 -28 q15 18 30 0 t30 0 t30 0 t30 0Z" fill="' + c[2] + '"' + s19(c[1], 3) + '/><path d="M-54 -43 H54"' + s19("#fff", 4) + "/>" + [-44, 44].map(function (x) { return '<circle cx="' + x + '" cy="-10" r="6" fill="#FFD84D"' + s19(K19, 2.4) + "/>"; }).join("") + gAt(0, -45, 0.95, h); }
  function hay22() { return '<path d="M-46 0 V-34 Q-46 -46 -34 -46 H34 Q46 -46 46 -34 V0Z" fill="#FFD36B"' + s19("#A8620A", 4) + '/><path d="M-22 -46 V0 M22 -46 V0"' + s19("#A8620A", 4) + '/><path d="M-38 -30 l8 -6 M-36 -12 l8 5 M-10 -32 l10 5 M-6 -12 l12 -4 M30 -30 l8 5 M30 -10 l8 -5"' + s19("#D9971E", 3) + "/>"; }
  function first22(it) { return it.id === "mo" ? who22("monkey")("", "o") + '<circle cx="34" cy="-98" r="5" fill="#fff"' + s19(K19, 2.4) + '/><ellipse cx="66" cy="-124" rx="32" ry="24" fill="#fff"' + s19(K19) + "/>" + gAt(66, -118, 0.9, pie19()) : it.id === "do" ? who22("dog")("", "o") + '<circle cx="34" cy="-98" r="5" fill="#fff"' + s19(K19, 2.4) + '/><ellipse cx="66" cy="-124" rx="32" ry="24" fill="#fff"' + s19(K19) + "/>" + tt9("Zzz", 66, -115, 26, "#1D3F8A", 800) : who22(it.w)("", ""); }
  function out22(it) {
    var g = scene20("garden"), W = who22(it.w);
    if (it.id === "el") return g + gAt(300, 316, 1.5, W("out", "")) + gAt(300, 318, 2.05, flow22());
    if (it.id === "mo") return g + gAt(290, 312, 1.7, do22("monkey", "pie"));
    if (it.id === "do") return g + gAt(300, 312, 1.7, do22("dog", "dance"));
    if (it.id === "li") return g + gAt(300, 318, 1.6, W("up", "") + '<g class="lft22"><path d="M-58 -112 H58"' + s19(K19, 8) + '/><rect x="-72" y="-134" width="16" height="44" rx="5" fill="#E5533D"' + s19("#8E2415") + '/><rect x="56" y="-134" width="16" height="44" rx="5" fill="#E5533D"' + s19("#8E2415") + '/><rect x="-86" y="-126" width="13" height="28" rx="4" fill="#2F6FD6"' + s19("#1D3F8A") + '/><rect x="73" y="-126" width="13" height="28" rx="4" fill="#2F6FD6"' + s19("#1D3F8A") + "/></g>");
    if (it.id === "du") return scene20("park") + '<path d="M330 316 V120 M520 316 V120"' + s19("#8A5A20", 8) + '/><rect x="322" y="96" width="206" height="46" rx="8" fill="#fff"' + s19("#E5533D", 5) + "/>" + tt9("FINISH", 425, 130, 32, "#8E2415", 800) + gAt(125, 314, 0.9, side21("dog", { run: 1 })) + gAt(235, 314, 0.9, side21("cat", { run: 1 })) + gAt(420, 314, 1.25, '<g class="jmp19">' + duck18() + "</g>") + gAt(488, 314, 1.1, cup22());
    return g + gAt(300, 316, 1.3, do21("carries", who21("cat"), who21("bear")));
  }
  function two22(t, max) { var w = t.split(" "), a = w.slice(), b = []; if (t.length <= max) return [t]; while (a.join(" ").length > t.length / 2 + 1) b.unshift(a.pop()); return [a.join(" "), b.join(" ")]; }
  function sign22(id, t, x) { var L = two22(t, 15), w = 244; return '<g id="' + id + '" class="tapc"><path d="M' + x + ' 96 V196"' + s19("#8A5A20", 11) + '/><g id="' + id + 'b"><rect x="' + (x - w / 2) + '" y="66" width="' + w + '" height="78" rx="14" fill="#fff"' + s19("#5A2A9E", 5) + "/>" + (L.length > 1 ? tt9(L[0], x, 98, 26, K19, 700) + tt9(L[1], x, 129, 26, K19, 700) : tt9(t, x, 114, 28, K19, 700)) + "</g></g>"; }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, busy = true, over = false, missed = false, want = Math.random() < 0.5 ? 0 : 1, H = [300, 322], E = [[150, 236], [450, 236]];
    function road(c, k, w) { return '<path d="M300 350 Q300 262 140 190 M300 350 Q300 262 460 190" fill="none"' + s19(c, w) + "/>"; }
    world(scene20("garden").replace(/<g transform="translate\(540 262\)">[\s\S]*$/, "") + '<g id="rds" class="tapc">' + road("#5B6B86", 0, 74) + road("#A9B1C2", 0, 64) + "</g>" + sign22("sa", want ? it.no : it.ok, 136) + sign22("sb2", want ? it.ok : it.no, 464) + '<g id="hy"></g><g id="bk" class="mv" style="transform:translate(' + H[0] + "px," + H[1] + 'px)"><g id="bkb">' + gAt(0, 0, 1.12, front22(first22(it))) + '</g></g><g id="sn">' + sen22(it.a, it.t, "?", 300, 32, { fs: 27 }) + '</g><g id="out"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Which road finishes the sentence?", "哪条路上的话能接上这个句子？点路牌，也可以把花车拖过去！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { sayAll([it.p, "q2"]); }
    function go(d) {
      busy = true; try { player.pause(); } catch (e) {} SFX.whir(); cls("sab", "glp21", d === 0); cls("sb2b", "glp21", d === 1); if (d !== want) $("hy").innerHTML = gAt(E[d][0] + (d ? 26 : -26), E[d][1] + 8, 0.8, hay22()); moveTo("bk", E[d][0], E[d][1], 0.58, T(800));
      later(function () {
        if (my !== run) return; cls("sab", "glp21", false); cls("sb2b", "glp21", false);
        if (d === want) {
          over = true; $("bk").style.display = "none"; $("out").innerHTML = '<rect y="60" width="600" height="270" fill="' + D22[it.t][2] + '"/><rect x="78" y="66" width="444" height="256" rx="14" fill="#FFD84D"' + s19("#8A5A08", 5) + '/><svg x="88" y="76" width="424" height="236" viewBox="0 0 600 330" preserveAspectRatio="xMidYMax slice">' + out22(it) + "</svg>"; $("sn").innerHTML = sen22(it.a, it.t, it.ok, 300, 32, { fs: 28, col: 1 }); SFX.ring22(); if (it.t === "but") later(function () { SFX.cheer(); }, T(300)); sparkle(300, 190, true);
          $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; win17(it, it.t === "but" ? "ok2b" : "ok2a"); mark(!missed, rc("ww-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.t === "but" ? "But tells something different." : "And adds one more thing.")); sayAll([it.t === "but" ? "ok2b" : "ok2a", it.v2]); nextBtn(function () { playG2(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); fx(poof20(E[d][0], E[d][1] - 20, 1)); $("bkb").style.transition = "transform " + T(300) + "ms"; $("bkb").style.transform = "rotate(" + (d ? 24 : -24) + "deg)"; bad(it.x[1], it.x[2]);
        say(it.x[0], function () { if (my !== run) return; $("bkb").style.transform = ""; moveTo("bk", H[0], H[1], 1, T(500)); later(function () { if (my !== run) return; $("hy").innerHTML = ""; busy = false; ask(); }, T(540)); });
      }, T(860));
    }
    $("sa").addEventListener("click", function () { if (can()) go(0); }); $("sb2").addEventListener("click", function () { if (can()) go(1); }); $("rds").addEventListener("click", function (e) { if (!can()) return; var s = $("sv").getBoundingClientRect(), x = (e.clientX - s.left) / s.width * 600; if (Math.abs(x - 300) > 50) go(x < 300 ? 0 : 1); });
    drag12("bk", function () { return H; }, can, function () { kick6("bkb", "wob22", T(500)); SFX.pop(); }, function (x) { if (x < 240) go(0); else if (x > 360) go(1); else moveTo("bk", H[0], H[1], 0, T(220)); });
    hear17(can, ask); window.__b = function () { return { can: can(), want: want, S: [[136, 104], [464, 104]], H: [H[0], H[1] - 60], E: E, over: over, p: it.p }; };
    sayAll((first ? ["i2"] : []).concat([it.p, "q2"]), done9(my, function () { busy = false; }));
  }

  /* ================= game 3: Pull It Apart! ================= */
  function shop22() { return '<rect width="600" height="330" fill="#DCEBFA"/><path d="M0 100 H600"' + s19("#AFC6DD", 4) + '/><rect y="222" width="600" height="110" fill="#B9C4D6"/><path d="M0 222 H600"' + s19("#5B6B86", 5) + "/>"; }
  function hook22(d) { return '<path d="M' + d * 260 + ' 0 H' + d * 14 + '"' + s19(K19, 11) + '/><path d="M' + d * 260 + ' 0 H' + d * 14 + '"' + s19("#8FA4C4", 6) + '/><path d="M' + d * 14 + " -16 H" + -d * 8 + " V16 H" + d * 14 + '" fill="none"' + s19(K19, 9) + '/><path d="M' + d * 14 + " -16 H" + -d * 8 + " V16 H" + d * 14 + '" fill="none"' + s19("#E5533D", 4) + "/>"; }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, busy = true, over = false, missed = false, C = [300, 226], PX = [152, 448], PY = 284, S = 0.86;
    function plain(t) { return sen22("", "", t, 300, 34, { fs: 30 }); }
    world(shop22() + '<g id="hkA" class="mv" style="transform:translate(-60px,196px)">' + hook22(-1) + '</g><g id="hkB" class="mv" style="transform:translate(660px,196px)">' + hook22(1) + "</g>" + press22("p1", "Two sentences", "两个句子", PX[0], PY, 268, 66, 27) + press22("p0", "One sentence", "一个句子", PX[1], PY, 268, 66, 27) + '<g id="bk" class="mv" style="transform:translate(' + C[0] + "px," + C[1] + 'px)"><rect x="-150" y="-130" width="300" height="134" fill="#fff" fill-opacity="0"/><g id="wr" class="stop22">' + tan22("tb", 0, 0, S, ride22(it.A[0], it.A[1]), ride22(it.B[0], it.B[1]), it.t) + '</g></g><g id="sn">' + plain(it.s) + '</g><g id="ps"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Can we pull it apart? One sentence, or two?", "能拆开吗？是一个句子，还是两个句子？点一下，也可以把花车拖过去！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { sayAll([it.p, "q3"]); }
    function parts(on) { $("ps").innerHTML = on ? it.parts.map(function (t, i) { var ok = it.two, w = t.length * 23 * 0.52 + 24; return '<g transform="translate(' + (i ? 452 : 148) + ' 86)"><rect x="' + -w / 2 + '" y="-20" width="' + w + '" height="40" rx="11" fill="' + (ok ? D22[i ? "two" : "one"][2] : "#fff") + '"' + s19(ok ? D22[i ? "two" : "one"][1] : "#5A2A9E", 4) + "/>" + tt9(t, 0, 8, 23, K19, 700) + "</g>"; }).join("") : ""; }
    function apart(on) { var d = on ? 100 : 0; moveTo("tbA", -92 - d, 0, 0, T(420)); moveTo("tbB", 92 + d, 0, 0, T(420)); moveTo("hkA", on ? 62 : -60, 196, 0, T(420)); moveTo("hkB", on ? 538 : 660, 196, 0, T(420)); $("tbL").style.opacity = on ? 0 : 1; }
    function pick(two) {
      busy = true; try { player.pause(); } catch (e) {} SFX.pop(); moveTo("bk", C[0], C[1], 0, T(200)); cls(two ? "p1b" : "p0b", "glp21"); moveTo("hkA", 148, 196, 0, T(380)); moveTo("hkB", 452, 196, 0, T(380));
      later(function () {
        if (my !== run) return; cls("p1b", "glp21", false); cls("p0b", "glp21", false); SFX.whir();
        var right = two === it.two, bk = it.id === "flag" ? "tbBt" : "tbAt";
        if (it.two || two) { apart(1); parts(1); if (it.two) $("wr").classList.remove("stop22"); else later(function () { cls(bk, "fall22"); SFX.boing(); }, T(460)); } else { kick6("tbb", "wob22", T(700)); later(function () { moveTo("hkA", -60, 196, 0, T(400)); moveTo("hkB", 660, 196, 0, T(400)); $("wr").classList.remove("stop22"); }, T(700)); }
        if (right) {
          over = true; later(function () {
            if (my !== run) return; SFX.ring22(); sparkle(300, 160, true); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; win17(it, it.two ? "ok3t" : "ok3o"); mark(!missed, rc("pa-" + it.id, it.tag, it.q, it.opts, it.ans, it.two ? "Each half is a complete sentence." : "It can not be pulled apart."));
            sayAll([it.two ? "ok3t" : "ok3o"], function () { if (my !== run) return; if (it.two) { apart(0); parts(0); $("tbL").innerHTML = link22(it.t, it.t); var q = it.s.split(", "); $("sn").innerHTML = sen22(q[0] + ",", it.t, q[1].replace(it.t + " ", ""), 300, 34, { col: 1, fs: 28 }); } say(it.p); }); nextBtn(function () { playG3(r + 1, done); });
          }, T(700)); return;
        }
        missed = true; bad(it.x[1], it.x[2]); say(it.x[0], function () { if (my !== run) return; cls(bk, "fall22", false); apart(0); parts(0); moveTo("hkA", -60, 196, 0, T(400)); moveTo("hkB", 660, 196, 0, T(400)); $("wr").classList.add("stop22"); later(function () { if (my !== run) return; busy = false; ask(); }, T(460)); });
      }, T(420));
    }
    [0, 1].forEach(function (k) { $("p" + k).addEventListener("click", function () { if (can()) pick(k); }); });
    drag12("bk", function () { return C; }, can, function () { kick6("tbb", "wob22", T(500)); SFX.pop(); }, function (x, y) { if (y > C[1] + 26 && Math.abs(x - 300) > 40) pick(x < 300 ? 1 : 0); else moveTo("bk", C[0], C[1], 0, T(220)); });
    hear17(can, ask); window.__c = function () { return { can: can(), want: it.two, P: [[PX[1], PY], [PX[0], PY]], C: [C[0] + 92, C[1] - 60], over: over, p: it.p }; };
    sayAll((first ? ["i3"] : []).concat([it.p, "q3"]), done9(my, function () { busy = false; }));
  }

  /* ================= game 4: Float Spinner ================= */
  function float22(t) { return '<path d="M-6 0"/><rect x="22" y="262" width="556" height="38" rx="12" fill="#E5533D"' + s19("#8E2415", 5) + '/><path d="M30 262 q19 26 38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0 t38 0" fill="#FFD84D"' + s19("#8A5A08", 3) + "/>" + [80, 230, 370, 520].map(function (x) { return '<g transform="translate(' + x + ' 8)">' + '<g transform="translate(0 306)"><g class="whl22"><circle r="15" fill="#fff"' + s19(K19, 6) + '/><path d="M-11 0 H11 M0 -11 V11"' + s19("#7E93B8", 2.4) + "/></g></g></g>"; }).join(""); }
  function disc22(k) { var c = D22[k]; return '<path d="M-104 0 V14 Q0 40 104 14 V0Z" fill="' + c[1] + '"' + s19(c[1], 4) + '/><ellipse rx="104" ry="17" fill="' + c[2] + '"' + s19(c[1], 4) + '/>' + '<path d="M-34 23 Q0 32 30 24" fill="none"' + s19("#fff", 5) + '/><path d="M26 15 L40 21 L30 32Z" fill="#fff"' + s19("#fff", 2) + "/>"; }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, busy = true, over = false, missed = false, I = it.st.slice(), DX = [148, 452], DY = 250, last = r === R4.length - 1;
    function act(k) { var q = it.P[k][I[k]]; return gAt(0, 2, 1.18, do22(q[0], q[1])); }
    function sen(o) { return sen22(it.a, it.t, it.b, 300, 34, { fs: 27, col: o && o.col, lit: o && o.lit }); }
    world('<g id="bg">' + stre22({ flags: 1 }) + '</g><g id="fl" class="mv"><g id="flw" class="stop22">' + float22(it.t) + "</g>" + [0, 1].map(function (k) { return '<g id="ds' + k + '" class="tapc" transform="translate(' + DX[k] + " " + DY + ')"><rect x="-112" y="-150" width="224" height="190" fill="#fff" fill-opacity="0"/>' + disc22(k ? "two" : "one") + '<g id="da' + k + '" class="trn22">' + act(k) + "</g></g>"; }).join("") + '<g id="bl" class="tapc" transform="translate(300 232)"><rect x="-46" y="-46" width="92" height="96" fill="#fff" fill-opacity="0"/><path d="M0 14 V32"' + s19(K19, 9) + "/>" + bell22("bel") + '</g></g><g id="sn">' + sen() + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Tap a stage to turn it. Do both sides fit? Ring the bell!", "点舞台，它就会转。两边都和句子一样了，就按铃！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ask() { sayAll([it.p, "q4"]); }
    [0, 1].forEach(function (k) { $("ds" + k).addEventListener("click", function () { if (!can()) return; I[k] = (I[k] + 1) % 3; SFX.whir(); var e = $("da" + k); e.classList.add("on"); later(function () { if (my !== run) return; e.innerHTML = act(k); e.classList.remove("on"); }, T(170)); }); });
    $("bl").addEventListener("click", function () {
      if (!can()) return; busy = true; try { player.pause(); } catch (e) {} SFX.ring22(); kick6("bel", "on", T(800));
      later(function () {
        if (my !== run) return; var b = I[0] ? 0 : I[1] ? 1 : -1;
        if (b < 0) {
          over = true; $("sn").innerHTML = sen({ col: 1 }); $("flw").classList.remove("stop22"); SFX.cheer(); confetti(30); sparkle(148, 190, true); later(function () { sparkle(452, 190, true); }, T(200));
          $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; win17(it, "ok4"); mark(!missed, rc("fs-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "Both halves fit the picture.")); sayAll(["ok4", it.p]); nextBtn(function () { if (last) bagScreen(3, function () { show22(done); }); else playG4(r + 1, done); }); return;
        }
        missed = true; var q = it.P[b][I[b]], N = it.h[q[0] + "_" + q[1]]; SFX.boing(); kick6("da" + b, "shake12", T(500)); $("sn").innerHTML = sen({ lit: b ? "b" : "a" }); bad(N[1], N[2]); say(N[0], function () { if (my !== run) return; busy = false; ask(); later(function () { if (my === run && !over) $("sn").innerHTML = sen(); }, T(2600)); });
      }, T(520));
    });
    hear17(can, ask); window.__d = function () { return { can: can(), I: I, D: [[DX[0], 200], [DX[1], 200]], B: [300, 232], over: over, p: it.p }; };
    sayAll((first ? ["i4"] : []).concat([it.p, "q4"]), done9(my, function () { busy = false; }));
  }

  /* ---------- my float: two friends, two actions, then and / but ---------- */
  var PICK17 = [["w", "Who is on the <b>first float</b>?", "谁在第一辆花车上？"], ["v", "What does your <b>first friend</b> do?", "第一位朋友做什么？"], ["b", "Who is on the <b>second float</b>?", "谁在第二辆花车上？"], ["c", "What does your <b>second friend</b> do?", "第二位朋友做什么？"]];
  function mine17() { return { w: my17.w || "dog", v: my17.v || "", b: my17.b || "", c: my17.c || "", t: my17.t || "and" }; }
  function full22() { var m = mine17(); return { w: m.w, v: m.v || "dance", b: m.b || "cat", c: m.c || "still", t: m.t }; }
  function own22(k, x) { return D.OWN[k].filter(function (q) { return q[0] === x; })[0][1]; }
  function bk22(m, x, y, s) { return tan22("ow", x, y, s, do22(m.w, m.v), m.b ? do22(m.b, m.c) : "", m.c ? m.t : "", { k: m.c ? m.t : "" }); }
  function ws22(m, end) { return m.v ? sen22(up1(own22("w", m.w)) + " " + own22("v", m.v) + (m.b ? "," : "."), m.b ? m.t : "", m.b ? own22("b", m.b) + (m.c ? " " + own22("c", m.c) + (end || ".") : " ...") : "", 300, 34, { fs: 28, col: 1, id: "os" }) : ""; }
  function photo17(id, m) { return '<g id="' + id + '"><rect x="-256" y="-148" width="512" height="296" rx="16" fill="#FFD84D" stroke="#A8620A" stroke-width="6"/><svg x="-240" y="-132" width="480" height="264" viewBox="0 0 600 330">' + stre22({ flags: m.v ? 0 : 1, p: m.t === "but" ? "beach" : "" }) + bk22(m, 300, 306, 1.36) + ws22(m) + "</svg>" + [[-248, -140], [248, -140], [-248, 140], [248, 140]].map(function (p) { return gAt(p[0], p[1], 1, star5(14, "#fff", "#A8620A")); }).join("") + "</g>"; }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], O = D.OWN[K[0]], chosen = false; bag.push(i); gtitle.innerHTML = "<b>⭐ My float</b><span>我的花车</span>"; my17.t = "and";
    function art(v) { var m = mine17(); return gAt(0, 26, K[0] === "v" || K[0] === "c" ? 0.58 : v === "bunny" ? 0.52 : 0.68, K[0] === "w" || K[0] === "b" ? who22(v)("wave", "") : do22(K[0] === "v" ? m.w : m.b || "cat", v)); }
    function draw() {
      world('<rect width="600" height="330" fill="#DDF1FF"/><g transform="translate(180 165) scale(.66)">' + photo17("mp", mine17()) + "</g>" + O.map(function (q, j) { var on = my17[K[0]] === q[0] && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (420 + (j % 2) * 116) + " " + (100 + Math.floor(j / 2) * 130) + ')"><rect x="-54" y="-54" width="108" height="112" rx="13" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(q[0]) + tt9(q[1], 0, 50, q[1].length > 11 ? 14.5 : 19, "#1E2A4A", 800) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = O[+e.getAttribute("data-i")][0]; chosen = true; draw(); SFX.chime(); sparkle(180, 220, true); var z = full22(); if (i === 1) say("oa_" + z.w + "_" + z.v); if (i === 3) sayAll(["oa_" + z.w + "_" + z.v, ok22(z)]); if (!$("nextq")) nextBtn(cb, i === 3 ? "Drive my float ▶ <small>开动我的花车</small>" : "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[1] + "<small>" + K[2] + '</small></div><div class="note" id="note">⭐ ' + bag.length + " / 4</div></div>"; say("bag" + i);
  }
  function ok22(m) { return "o" + m.t.charAt(0) + "_" + m.b + "_" + m.c; }
  function show22(done) {
    run++; var my = run, k, m = full22(), used = {}; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>⭐ My float</b><span>我的花车</span>";
    world('<g id="stt"></g><g id="sgn"></g>' + btn21("bna", "and", "", 60, 108, 96, D22.and) + btn21("bnb", "but", "", 540, 108, 96, D22.but) + '<g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task">Press <b>and</b>, or press <b>but</b>!<small>按 and，或者按 but，听听你的句子！</small></div><div class="note" id="note"></div></div>';
    function keys() { return ["oa_" + m.w + "_" + m.v, ok22(m)]; }
    function draw(pf) { my17.t = m.t; $("stt").innerHTML = stre22({ flags: 0, p: m.t === "but" ? "beach" : "" }) + pass22() + bk22(m, 300, 306, 1.3) + (pf ? poof20(300, 200, 2.2) : ""); $("sgn").innerHTML = ws22(m, "!"); }
    function press(t) { if (my !== run || locked()) return; used[t] = 1; m.t = t; SFX.ring22(); draw(1); var G = D.GEN["md_" + t]; note("<b>" + t + "</b>: " + G[1] + " " + G[2]); sayAll(keys().concat([G[0]])); if (used.and && used.but && !$("nextq")) nextBtn(function () { song22(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }
    draw(); SFX.cheer(); confetti(30); $("bna").addEventListener("click", function () { press("and"); }); $("bnb").addEventListener("click", function () { press("but"); }); window.__p = function () { return { can: my === run, S: [60, 108], M: [540, 108], m: m }; }; sayAll(keys().concat(["mov"]));
  }
  function btn21(id, t, zh, x, y, w, col) { return '<g id="' + id + '" class="tapc" transform="translate(' + x + " " + y + ')"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="-26" width="' + w + '" height="52" rx="14" fill="' + col[0] + '"' + s19(col[1], 5) + "/>" + tt9(t, 0, 10, 30, "#fff", 800) + "</g></g>"; }
  /* the float song: song_bike.mp3, 2 beats a second, 4 beats before the first word. It never stops; and / but snaps in just before it is sung */
  var LY22 = [[0, ["You ride,", 0], ["and", 3, "and"], ["I ride!", 4], ["Ring ring!", 6.5]], [8, ["You sing,", 8], ["and", 11, "and"], ["I sing!", 12], ["Ring ring!", 14.5]], [16, ["Birds can fly,", 16], ["but", 20, "but"], ["fish can swim!", 21]], [24, ["Two sentences,", 24], ["one big float!", 28]], [32, ["Ring ring ring!", 32]]], STOP22 = [2.6, 19.4];
  function song22(done) {
    run++; var my = run, nx = 0, open = false, tok = "", pl = "", WH = "🎵 Two sentences, one big float! 两个句子，一辆大花车！", BX = [536, 112];
    gtitle.innerHTML = "<b>🎵 The float song</b><span>花车歌</span>";
    world('<g class="tapc" id="swt"><g id="wr">' + stre22({ flags: 0 }) + pass22() + '<g id="ex"></g><g id="dn"></g></g></g><g id="big" class="tapc"><g transform="translate(' + BX[0] + " " + BX[1] + ')">' + hit20(130, 120) + '<circle r="50" fill="#fff"' + s19("#8A5A08", 5) + "/>" + bell22("bel") + '</g></g><g id="sgn"></g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing and dance!</b> Ring the bell when you hear <b>Ring ring!</b><small>一起唱，一起跳！听到 Ring ring，就按铃铛！</small></div><div class="note" id="note">' + WH + "</div></div>";
    nextBtn(function () { player.pause(); player.ontimeupdate = null; playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
    function lyr(P, j) { var h = "", fs = 31, W, t; for (;;) { W = P.map(function (p) { return wd20(p[0], fs) + (p[2] ? 18 : 4); }); t = W.reduce(function (a, b) { return a + b + 10; }, 24); if (t <= 580) break; fs *= 0.97; } var x = 300 - t / 2 + 17; h = '<rect x="' + (300 - t / 2) + '" y="8" width="' + t + '" height="54" rx="14" fill="#fff"' + s19("#43208A", 4) + "/>"; P.forEach(function (p, i) { var c = D20[p[2]]; if (c) h += '<rect x="' + x + '" y="14" width="' + W[i] + '" height="42" rx="9" fill="' + c[2] + '"' + s19(c[1], 3) + "/>"; h += tt9(p[0], x + W[i] / 2, 46, fs, i === j ? "#D6321E" : c ? c[1] : K19, 700); x += W[i] + 10; }); return h; }
    function words(b) { var q = LY22[0]; LY22.forEach(function (l) { if (b >= l[0] - 0.4) q = l; }); var P = q.slice(1), j = -1; P.forEach(function (p, i) { if (b >= p[1] - 0.12) j = i; }); var k = q[0] + "/" + j; if (k === tok) return; tok = k; if (/^Ring/.test((P[j] || [""])[0])) kick6("bel", "on", 700); if (q[0] === 32 && j === 0) { SFX.cheer(); confetti(40); } $("sgn").innerHTML = lyr(P, j); }
    function pose(b, still) {
      // who sings, and the joint: empty until the bell rings
      var part = b >= 23.4 ? 2 : b >= 15.4 ? 1 : 0, up = !still && b >= 0 && b - Math.floor(b) < 0.5, L = ((b % 8) + 8) % 8, s1 = part === 0 && b >= 0 && L < 2.6, s2 = part === 0 && L >= 3.9 && L < 6.2, ring = L >= 6.3, t = part === 0 ? (b >= 2.7 ? "and" : "") : b >= 19.5 ? "but" : "", hop = still ? 0 : Math.abs(Math.sin(Math.PI * b)) * 5;
      var key = part + (part < 2 ? t + (s1 && up ? 1 : 0) + (s2 && up ? 1 : 0) + (ring ? 1 : 0) : (up ? 1 : 0)) + (still ? "s" : "");
      if (key !== pl) { pl = key; $("dn").innerHTML = '<g id="dn2">' + (part === 0 ? tan22("sb", 270, 306, 1.36, who22("Kim")(ring ? "up" : "wave", s1 && up ? "o" : ""), who22("bunny")(ring ? "up" : "wave", s2 && up ? "o" : ""), t, { k: t }) : part === 1 ? tan22("sb", 270, 306, 1.36, '<g class="fly19">' + gAt(-24, 0, 0.92, perf19("bird", {})) + gAt(30, -52, 0.92, perf19("bird", {})) + "</g>", gAt(0, -16, 1, pool19(96)) + '<g class="jmp19">' + gAt(-24, -34, 0.56, fish21()) + gAt(26, -62, 0.56, fish21()) + "</g>", t, { k: t }) : gAt(270, 306, 0.98, flt22(["Kim", "bunny", "dog", "cat", "bear", "Ben"].map(function (w, i) { return who22(w)(up === (i % 2 === 0) ? "up" : "wave", up ? "o" : ""); })))) + "</g>"; }
      $("dn2").setAttribute("transform", "translate(0 " + (-hop).toFixed(1) + ")"); cls("wr", "stop22", !!still);
    }
    function frame() {
      if (my !== run) return; var t = FAST ? 0 : player.currentTime || 0, b = open ? (Date.now() % 100000) / 500 % 4 + 32 : t * 2 - 4;
      if (!open && nx < 2 && b >= STOP22[nx]) join();
      pose(b); if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame);
    }
    function sing() { open = false; nx = 0; tok = ""; pl = ""; say("song_bike", function () { if (my !== run) return; open = true; SFX.cheer(); note("👏 Tap the bell to sing again! 按铃铛，再唱一遍！"); }); }
    $("big").addEventListener("click", function () { if (my !== run || locked()) return; kick6("bel", "on", 700); SFX.ring22(); if (open) sing(); });
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else SFX.pop(); });
    // and / but snaps onto the hook in time with the song
    function join() { nx++; kick6("bel", "on", 700); SFX.ring22(); sparkle(270, 250, true); }
    window.__e = function () { return { can: my === run, open: open, P: BX }; }; sing(); frame();
  }
  window.__party = function (w, v, b, c) { my17 = { w: w, v: v, b: b, c: c }; show22(function () { __lefTest.startGame(3, 4); }); };
