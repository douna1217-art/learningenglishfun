  /* ===================== The Tail Shop games: spelling with suffixes ===================== */
  var SY15 = 296; // the floor of the pets
  function off15(id, sel) { var e = $(id); if (e) e.style.display = sel ? "" : "none"; }
  // the big finished word: the changed letters keep their look
  function done15(id, it, x, y, s, o) { o = o || {}; var m = {}, b = it.b || it.t.slice(0, -it.s.length); if (it.k === "two") { m[b.length - 1] = "twin"; m[b.length - 2] = "twin"; } if (it.k === "y") m[b.length - 1] = "i"; return pet15(id, b, x, y, s, { v: o.v, tail: it.s, tc: o.tc, st: o.st, m: m, md: o.md }); }
  function eq15(it, x, y) { return card15("eq", x, y, 232, 52, tt9(it.w + " + " + it.s, 0, 11, 32, "#1E2A4A", 700)); }
  function why15(it) { var N = D.GEN[it.r]; bad(N[1], N[2]); return N[0]; }
  function win15(it, k) { var G = D.GEN[k]; SFX.ding(); confetti(14); good(G[1], G[2] + (it.full ? "" : it.t + "：") + it.zh); }

  /* ================= game 1: Door and Hat ================= */
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, busy = true, over = false, missed = false, v = r % 4, n = it.w.length, p = at15(n, it.s.length), X = Math.max(232, p.w / 2 + 6), L = n - 1, HX = [410, 116], TX = [56, 112], DX = [536, 180], lx = p.l[L];
    function pet() { return pet15("pt", it.w, X, SY15, 1, { v: v, room: it.s.length }); }
    world(shop15({ g: 238 }) + '<g transform="translate(536 262)"><path d="M-46 0 V-134 Q-46 -152 -28 -152 H28 Q46 -152 46 -134 V0Z" fill="#8FD0A8" stroke="#2C6E49" stroke-width="6"/><path d="M-34 0 V-130 Q-34 -140 -24 -140 H24 Q34 -140 34 -130 V0Z" fill="#BFE7FF" stroke="#2C6E49" stroke-width="4"/><path d="M-34 -24 Q0 -44 34 -24 V0 H-34Z" fill="#7CC56A"/>' + tt9("OUT", 0, -158, 22, "#2C6E49", 800) + "</g>" +
      eq15(it, 300, 34) + '<g id="wds"></g><g id="ptw">' + pet() + '</g><g id="hat" class="mv drag6" style="transform:translate(' + HX[0] + "px," + HX[1] + 'px)"><g id="hatb"><path d="M-30 12 H30 M-18 12 V-24 H18 V12Z" fill="#8C5BC9" stroke="#4B2C9A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-18 2 H18" stroke="#FFD84D" stroke-width="7"/>' + tt9("i", 0, -4, 24, "#fff", 800) + '</g><rect x="-44" y="-38" width="88" height="66" fill="#fff" fill-opacity="0"/></g>' +
      '<path d="M20 86 H' + (TX[0] + it.s.length * 33 + 50) + '" stroke="#8A5A20" stroke-width="7" stroke-linecap="round"/><g id="tl" class="mv drag6" style="transform:translate(' + TX[0] + "px," + TX[1] + 'px)"><g id="tlb">' + tail15(it.s, null, r % 3) + '</g><rect x="-14" y="-32" width="' + (it.s.length * 33 + 50) + '" height="64" fill="#fff" fill-opacity="0"/></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Look at the <b>end of the word</b>. Does it change?", "看看词尾，要变吗？把字母拖出门、把 i 的帽子给它戴上，或者直接加后缀！", paper12(it.w + " + " + it.s));
    function can() { return !busy && !over && !locked() && my === run; }
    function letter() { return "ptL" + L; }
    function reset() { $("ptw").innerHTML = pet(); hold(); moveTo("tl", TX[0], TX[1], 0, T(380)); moveTo("hat", HX[0], HX[1], 0, T(300)); later(function () { busy = false; }, T(400)); }
    // a: "e" the last letter goes out | "y" it gets the hat | "add" only the tail
    function act(a) {
      busy = true; var b = a === "e" ? it.w.slice(0, -1) : a === "y" ? it.w.slice(0, -1) + "i" : it.w, w = b + it.s, tx = X + p.t + 3 - (a === "e" ? TW15 : 0), last = it.w.charAt(L);
      if (a === "e") { SFX.whir(); cls(letter() + "b", "tip15"); moveTo(letter(), DX[0] - X, DX[1] + 60 - SY15, 0, T(600)); later(function () { $("ptw").innerHTML = pet15("pt", it.w.slice(0, -1), X - TW15 / 2, SY15, 1, { v: v, room: it.s.length }); SFX.click(); }, T(640)); }
      if (a === "y") {
        moveTo("hat", X + lx, SY15 - 88, 0.6, T(300));
        if (last !== "y") { missed = true; later(function () { SFX.boing(); kick6(letter() + "b", "no14", T(1300)); moveTo("hat", HX[0], HX[1], 0, T(500)); say(why15(it), function () { if (my === run) busy = false; }); }, T(320)); return; } // the hat fits only y
        later(function () { SFX.pop(); moveTo("hat", HX[0], -80, 0, 0); off15("hat"); $(letter() + "b").innerHTML = tile15("i", "i"); kick6(letter() + "b", "trn15", T(620)); }, T(320));
      }
      var d = a === "add" ? 0 : T(760); later(function () { moveTo("tl", tx, SY15 - 46, 0, T(420)); SFX.whoosh(); $("fs").textContent = w; }, d);
      later(function () {
        if (my !== run) return; SFX.click();
        if (w === it.t) { over = true; rm("hat"); rm("eq"); $("ptw").innerHTML = done15("pt", it, X, SY15, 1, { v: v, st: r % 3 }); rm("tl"); cls("ptTb", "wag15"); kick6("ptb", "hop7", T(1400)); $("fs").innerHTML = '<b class="fixed">' + w + "</b>"; sparkle(X, 220, true); win15(it, "ok1"); mark(!missed, rc("t1-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.w + " + " + it.s + " = " + it.t)); sayAll([it.v, "ok1"]); nextBtn(function () { playG1(r + 1, done); }); return; }
        missed = true; kick6("ptb", "no14", T(1300)); SFX.boing(); cls("tlb", "spn14"); moveTo("tl", tx + 60, 110, 0, T(500)); // the tail does not fit: it springs off
        say(why15(it), function () { if (my !== run) return; cls("tlb", "spn14", false); off15("hat", true); $("fs").textContent = it.w + " + " + it.s; reset(); });
      }, d + T(560));
    }
    function hold() { cls(letter(), "drag6"); drag12(letter(), function () { return [lx, -46]; }, can, function () { act("e"); }, function (x, y) { if (x + X > 440) act("e"); else moveTo(letter(), lx, -46, 0, T(250)); }); }
    hold(); drag12("tl", function () { return TX; }, can, function () { act("add"); }, function (x, y) { if (y > 170) act("add"); else moveTo("tl", TX[0], TX[1], 0, T(250)); });
    drag12("hat", function () { return HX; }, can, function () { act("y"); }, function (x, y) { if (y > 150 && Math.abs(x - X - lx) < 90) act("y"); else moveTo("hat", HX[0], HX[1], 0, T(250)); });
    window.__a = function () { return { can: can(), k: it.k, L: [X + lx, SY15 - 46], D: DX, H: HX, T: [TX[0] + 30, TX[1]], J: [X + p.t + 20, SY15 - 46], over: over }; };
    sayAll(first ? ["i1", "mo1"] : [], done9(my, function () { busy = false; }));
  }

  /* ================= game 2: Hop or Hope ================= */
  function box15(tp) { return '<path d="M-36 -44 H36 V0 H-36Z" fill="#D9A05B" stroke="#8A5A20" stroke-width="4" stroke-linejoin="round"/><path d="M-36 -44 L-24 -56 H48 L36 -44 M48 -56 V-12 L36 0" fill="#E9BB80" stroke="#8A5A20" stroke-width="4" stroke-linejoin="round"/>' + (tp ? '<path d="M-36 -24 H36 M0 -44 V0" stroke="#8FD0F5" stroke-width="9"/>' : ""); }
  function tdrum15(tp) { return thing14("drum", 1.5) + (tp ? '<path d="M-37 -26 H37 M0 -54 V-2" stroke="#8FD0F5" stroke-width="9"/>' : ""); }
  function dream15(th) { return '<circle cx="42" cy="-86" r="4" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/><circle cx="54" cy="-100" r="6" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/><ellipse cx="104" cy="-118" rx="46" ry="33" fill="#fff" stroke="#8FA3C0" stroke-width="3.5"/>' + gAt(104, -96, 0.72, thing14(th)); }
  // the picture for a word: hopping | hoping | tapping | taping
  function pic2(it, w) {
    if (w === "hopping" || w === "hoping") { var hop = w === "hopping"; return gAt(190, 298, 1.35, it.who === "rabbit" ? '<g class="' + (hop ? "hop15" : "") + '">' + rabbit15(1, hop ? "hop" : "hope") + "</g>" : '<g class="' + (hop ? "hop15" : "") + '">' + fig14("fr", "frog", 1.3) + "</g>" + (hop ? "" : dream15("cake"))); }
    var tp = w === "taping", th = it.o === "box" ? gAt(268, 300, 1.2, box15(tp)) : gAt(268, 300, 1, tdrum15(tp)); return gAt(150, 300, 1.45, '<g class="' + (tp ? "" : "tip15") + '">' + fig14("bn", it.who, 1) + "</g>") + th + (tp ? gAt(212, 236, 1, '<circle r="17" fill="#8FD0F5" stroke="#2A6FA8" stroke-width="4"/><circle r="7" fill="#fff" stroke="#2A6FA8" stroke-width="4"/>') : gAt(268, 226, 1, '<g class="tip15"><path d="M-20 0 L-30 -16 M0 -6 V-24 M20 0 L30 -16" stroke="#E5533D" stroke-width="6" stroke-linecap="round"/></g>'));
  }
  function snd2(w) { if (w === "hopping") { SFX.boing(); later(SFX.boing, 450); } else if (w === "tapping") { SFX.drum(); later(SFX.drum, 300); } else if (w === "taping") SFX.squeak(); else SFX.chime(); }
  function pp15(n) { return n === 1 ? tile15("p") : gAt(-20, 0, 1, tile15("p", "twin")) + gAt(20, 0, 1, tile15("p", "twin")); }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, busy = true, over = false, missed = false, swap = rnd(2), PX = [444, 536], PY = 258, S = [swap ? 2 : 1, swap ? 1 : 2], CY = 50, P, fs, g;
    function lay(put) { P = it.s0.split(" ").map(function (t) { return { t: t, k: "w" }; }); P.push({ t: it.a, k: "w" }); if (put) P.push({ t: put === 1 ? "p" : "pp", k: "w", j: 1, r: 1 }); else P.push({ k: "g", j: 1 }); P.push({ t: "ing", k: "w", j: 1 }); it.s1.split(" ").forEach(function (t) { if (t) P.push({ t: t, k: "w" }); }); P.push({ t: ".", k: "w", j: 1 }); fs = line14(P, 300, 520, 36, 0.32); g = P.filter(function (q) { return q.k === "g"; })[0]; return P.map(function (q) { return q.k === "w" ? tt9(q.t, q.x - 300, fs * 0.35, fs.toFixed(1), q.r ? "#D3221B" : "#1E2A4A", 700) : '<rect x="' + (q.x - 300 - fs * 0.33) + '" y="' + -fs * 0.55 + '" width="' + fs * 0.66 + '" height="' + fs * 1.1 + '" rx="7" fill="#fff" stroke="#E5533D" stroke-width="3.5"/>'; }).join(""); }
    world(park14({ g: 214 }) + '<g id="pcw">' + pic2(it, it.w) + '</g><g id="wds">' + card15("cd", 300, CY, 566, 66, '<g id="cdt">' + lay(0) + "</g>") + "</g>" + S.map(function (n, i) { return '<g id="pp' + i + '" class="mv drag6" style="transform:translate(' + PX[i] + "px," + PY + 'px)"><g id="pp' + i + 'b">' + pp15(n) + '</g><rect x="-44" y="-44" width="88" height="80" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="fx"></g>');
    var GX = g.x;
    panel.innerHTML = taskHTML("Look and listen. One <b>p</b>, or two?", "看图，听句子。一个 p，还是两个 p？把它拖进红框里！", '<button class="hear15" id="hear">🔊 Listen <small>再听一遍</small></button>');
    function can() { return !busy && !over && !locked() && my === run; }
    function put(i) {
      busy = true; var n = S[i]; SFX.whoosh(); moveTo("pp" + i, GX, CY, 0.7, T(280));
      later(function () {
        if (my !== run) return; off15("pp" + i); $("cdt").innerHTML = lay(n); SFX.click(); kick6("cdb", "clk14", T(450)); var w = it.a + (n === 1 ? "p" : "pp") + "ing";
        if (n === it.n) { over = true; rm("pp" + (1 - i)); snd2(w); later(function () { if (my === run) sparkle(190, 210, true); }, T(300)); win15({ full: 1, zh: it.zh }, "ok2"); $("hear").outerHTML = '<div class="sent12" id="fs"><b class="fixed">' + it.t + "</b></div>"; mark(!missed, rc("hp-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.t)); sayAll([it.v, "ok2"]); nextBtn(function () { playG2(r + 1, done); }); return; }
        // the picture plays the wrong word
        missed = true; $("pcw").innerHTML = '<g class="pop15">' + pic2(it, w) + "</g>"; snd2(w); var N = D.GEN["w_" + (it.a === "ho" ? (it.n === 2 ? "hop" : "hope") : it.n === 2 ? "tap" : "tape")]; bad(N[1], N[2]);
        say(N[0], function () { later(function () { if (my !== run) return; $("pcw").innerHTML = pic2(it, it.w); $("cdt").innerHTML = lay(0); off15("pp" + i, true); moveTo("pp" + i, PX[i], PY, 0, T(320)); later(function () { busy = false; }, T(360)); }, T(500)); });
      }, T(300));
    }
    [0, 1].forEach(function (i) { drag12("pp" + i, function () { return [PX[i], PY]; }, can, function () { put(i); }, function (x, y) { if (y < 120) put(i); else moveTo("pp" + i, PX[i], PY, 0, T(250)); }); });
    $("hear").addEventListener("click", function () { if (can()) { snd2(it.w); say(it.v); } });
    window.__b = function () { return { can: can(), want: S.indexOf(it.n), P: PX, Y: PY, G: [GX, CY], over: over }; };
    snd2(it.w); sayAll(first ? ["i2", it.v] : [it.v], done9(my, function () { busy = false; }));
  }

  /* ================= game 3: Tail Express ================= */
  var ON15 = [], WAY15 = ["add", "e", "two", "y"], WN15 = { add: "Just add", e: "Drop e", two: "Double", y: "y → i" };
  var ENG15 = '<path d="M-36 -8 V-50 H-6 V-84 H36 V-8Z" fill="#E5533D" stroke="#7A1F2C" stroke-width="5" stroke-linejoin="round"/><rect x="4" y="-74" width="22" height="22" rx="4" fill="#BFE7FF" stroke="#7A1F2C" stroke-width="4"/><path d="M-28 -50 V-72 H-16 V-50" fill="#5B6B86" stroke="#1E2A4A" stroke-width="4"/><circle cx="-20" cy="0" r="13" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/><circle cx="18" cy="0" r="13" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/>';
  function wagon15(k, i, sfx) {
    var c = [["#FF9F6B", "#A8431B"], ["#B9A6F2", "#5A3FA8"], ["#FFD35C", "#B87400"], ["#8FDDB6", "#1F8A5B"]][i]; return '<rect x="-62" y="-96" width="124" height="90" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/><rect x="-54" y="-57" width="108" height="45" rx="9" fill="#fff"/>' + tt9(WN15[k], 0, -79, 17, "#1E2A4A", 800) + tt9("+ " + sfx, 0, -62, 16, "#1E2A4A", 800) + '<circle cx="-34" cy="0" r="13" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/><circle cx="34" cy="0" r="13" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/>';
  }
  // the words that already sit in wagon i, the changed letter and the suffix in colour, and their heads on top
  function in15(i, pop) {
    var L = ON15.filter(function (q) { return q[0] === i; });
    return L.map(function (q, j) { return gAt(L.length > 1 ? -24 + j * 48 : 0, -101, 0.5, head15(q[1])); }).join("") + "|" + L.map(function (q, j) {
      var it = q[2], b = it.w, m = "", col = ["", "#6B4BC4", "#2563D9", "#1F8A5B"][i], z = Math.min(L.length > 1 ? 19 : 25, 172 / it.t.length); if (it.k === "e") b = b.slice(0, -1); if (it.k === "two") m = b.slice(-1); if (it.k === "y") { b = b.slice(0, -1); m = "i"; }
      return '<g class="' + (pop && j === L.length - 1 ? "pop15" : "") + '"><text x="0" y="' + (L.length > 1 ? -39 + j * 20 : -26) + '" text-anchor="middle" font-size="' + z + '" font-weight="800" fill="#1E2A4A">' + b + '<tspan fill="' + col + '">' + m + '</tspan><tspan fill="#D2491B">' + it.s + "</tspan></text></g>";
    }).join("");
  }
  // the child picks a train: ed or ing. Every word on one train takes the same suffix
  function train15(done) {
    title(GAMES[2], ""); var my = run, gone = false;
    function mini(s, x, col, dk) { return '<g id="tr' + s + '" class="tapc" transform="translate(' + x + ' 262)"><rect x="-130" y="-124" width="260" height="164" rx="18" fill="#fff" stroke="' + dk + '" stroke-width="5"/><g id="tr' + s + 'b"><path d="M-116 20 H116" stroke="#6E5A46" stroke-width="6"/><g transform="translate(-70 6)">' + ENG15 + '</g><rect x="-28" y="-90" width="140" height="84" rx="12" fill="' + col + '" stroke="' + dk + '" stroke-width="5"/>' + tt9("+ " + s, 42, -36, 38, "#1E2A4A", 800) + '<circle cx="2" cy="6" r="13" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/><circle cx="82" cy="6" r="13" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/></g></g>'; }
    world(park14({ g: 190 }) + mini("ed", 156, "#FF9F6B", "#A8431B") + mini("ing", 444, "#8FC9FF", "#2563B0") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Which <b>train</b> do you want?", "你想开哪一列火车？点一点！一列火车只练一个后缀。", "");
    ["ed", "ing"].forEach(function (s) { $("tr" + s).addEventListener("click", function () { if (gone || my !== run || locked()) return; gone = true; R3 = RT15[s]; SFX.tune(); kick6("tr" + s + "b", "hop7", T(700)); later(function () { if (my === run) playG3(0, done, true, true); }, T(800)); }); });
    say("trn");
  }
  function playG3(r, done, first, picked) {
    if (first && !picked) return train15(done);
    if (r >= R3.length) return done(); ON15 = ON15.filter(function (q) { return q[3] < r && R3[q[3]] === q[2]; });
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, busy = true, over = false, missed = false, v = r % 4, ING = it.s === "ing", WG = WAY15.slice(0, ING ? 3 : 4), X = ING ? [213, 343, 473] : [148, 278, 408, 538], Y = 306, PX = 300, PY = 178;
    function pet() { return pet15("pt", it.w, PX, PY, 1, { v: v, room: it.s.length }); }
    world(park14({ g: 190 }) + '<path d="M0 320 H600" stroke="#6E5A46" stroke-width="7"/><path d="M0 184 H600" stroke="#C9B08A" stroke-width="12"/><g id="trn"><g transform="translate(' + (X[0] - 106) + ' 306)">' + ENG15 + "</g>" +
      WG.map(function (k, i) { return '<g id="wg' + i + '" class="tapc" transform="translate(' + X[i] + " " + Y + ')"><g id="hd' + i + '">' + in15(i).split("|")[0] + '</g><g id="wg' + i + 'b">' + wagon15(k, i, it.s) + '<g id="in' + i + '">' + in15(i).split("|")[1] + '</g></g></g>'; }).join("") + "</g>" + '<g id="wds">' + eq15(it, 300, 34) + '</g><g id="ptw">' + pet() + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Which <b>wagon</b>? Look at the end of the word!", "看看词尾，把单词小动物拖进对的车厢！也可以直接点车厢。", paper12(it.w + " + " + it.s));
    function can() { return !busy && !over && !locked() && my === run; }
    function hold() { cls("pt", "drag6"); drag12("pt", function () { return [PX, PY]; }, can, function () { kick6("ptb", "hop7", T(700)); SFX.squeak(); }, function (x, y) { if (y > 206) { var i = 0; X.forEach(function (q, j) { if (Math.abs(x - q) < Math.abs(x - X[i])) i = j; }); go(i); } else moveTo("pt", PX, PY, 0, T(250)); }); }
    function go(i) {
      busy = true; SFX.whoosh(); moveTo("pt", X[i], Y - 60, 0.35, T(380)); later(function () { if (my !== run) return; off15("ptw"); SFX.whir(); kick6("wg" + i + "b", "trm14", T(1000)); }, T(400));
      later(function () {
        if (my !== run) return;
        if (WAY15[i] === it.k) {
          over = true; ON15.push([i, v, it, r]); $("ptw").innerHTML = '<g class="pop15">' + done15("pt", it, PX, PY, 1, { v: v, st: r % 3 }) + "</g>"; off15("ptw", true); cls("ptTb", "wag15"); rm("eq"); puff(PX, 130); sparkle(PX, 120, true); $("fs").innerHTML = '<b class="fixed">' + it.w + " + " + it.s + " = " + it.t + "</b>"; win15(it, "ok3");
          later(function () { if (my !== run || !$("pt")) return; SFX.whoosh(); moveTo("pt", X[i], Y - 40, 0.2, T(600)); later(function () { if (my !== run || !$("in" + i)) return; off15("ptw"); var h = in15(i, true).split("|"); $("hd" + i).innerHTML = h[0]; $("in" + i).innerHTML = h[1]; SFX.click(); kick6("wg" + i + "b", "trm14", T(1000)); sparkle(X[i], Y - 40, true); }, T(600)); }, T(2000)); // the finished word gets on the train
          mark(!missed, rc("te-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.w + " + " + it.s + " = " + it.t)); sayAll([it.v, "ok3"]); nextBtn(function () { SFX.tune(); playG3(r + 1, done); }); return;
        }
        missed = true; SFX.burp(); kick6("wg" + i + "b", "brp13", T(700)); $("ptw").innerHTML = pet15("pt", it.w, X[i], Y - 90, 0.35, { v: v, room: it.s.length, md: "sad" }); off15("ptw", true); moveTo("pt", PX, PY, 1, T(500)); // the wagon burps the word out again
        say(why15(it), function () { if (my !== run) return; $("ptw").innerHTML = pet(); hold(); busy = false; });
      }, T(1100));
    }
    hold(); WG.forEach(function (_, i) { $("wg" + i).addEventListener("click", function () { if (can()) go(i); }); });
    window.__c = function () { return { can: can(), want: WAY15.indexOf(it.k), X: X, Y: Y - 40, P: [PX, PY - 46], over: over }; };
    sayAll(first ? ["i3", "mo3"] : [], done9(my, function () { busy = false; }));
  }

  /* ================= the letter keys: spell a word (game 4, and the child's own word) ================= */
  // o: t the right word, keys, ln letters in the tail, y line of the word, ok(), no(spelled, again)
  function keys15(o, my, S) {
    var W = "", n = o.keys.length + 2, st = Math.min(64, 580 / n), x0 = 300 - (n - 1) * st / 2, KY = 297, K = shuffle(o.keys.slice());
    add('<g id="spl"></g><g id="kys" class="pop">' + K.concat(["⌫", "OK"]).map(function (c, i) { var sp = i >= K.length; return '<g class="tapc ky15" data-c="' + c + '" transform="translate(' + (x0 + i * st) + " " + KY + ')"><g class="kb15"><rect x="' + -(st / 2 - 3) + '" y="-27" width="' + (st - 6) + '" height="54" rx="12" fill="' + (c === "OK" ? "#2FB36B" : sp ? "#DCE4EE" : "#fff") + '" stroke="' + (c === "OK" ? "#16733F" : "#5B6B86") + '" stroke-width="4"/>' + (c === "⌫" ? '<path d="M13 -10 H-5 L-15 0 L-5 10 H13Z M-1 -5 L8 5 M8 -5 L-1 5" stroke="#1E2A4A" stroke-width="3.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' : tt9(c, 0, c === "OK" ? 9 : 12, c === "OK" ? 25 : 36, c === "OK" ? "#fff" : "#1E2A4A", 800)) + '</g><rect x="' + -st / 2 + '" y="-34" width="' + st + '" height="70" fill="#fff" fill-opacity="0"/></g>'; }).join("") + "</g>"); top7();
    function draw(cl) { var w = Math.max(W.length + 1, 4) * 40, m = W.length; $("spl").innerHTML = '<g transform="translate(300 ' + o.y + ')"><g class="' + (cl || "") + '"><rect x="' + (-w / 2 - 12) + '" y="-30" width="' + (w + 24) + '" height="60" rx="14" fill="#EAF3FF" stroke="#2F6FD6" stroke-width="4"/>' + W.split("").map(function (c, i) { return gAt((i - (m - 1) / 2) * 40, 0, 0.95, tile15(c)); }).join("") + "</g></g>"; var f = $("fs"); if (f && o.line) f.innerHTML = o.line('<b class="gap">' + (W || "__") + "</b>"); }
    function press(c) {
      if (!S.can()) return; if (c === "⌫") { W = W.slice(0, -1); SFX.pop(); draw(); return; } if (c !== "OK") { if (W.length < 10) { W += c; SFX.click(); draw(); } return; }
      if (W.length < 3) { SFX.oops(); return; } S.busy = true;
      if (W === o.t) { S.over = true; rm("kys"); rm("spl"); o.ok(); return; }
      S.missed = true; draw("no14"); o.no(W, function () { if (my !== run) return; var i = 0; while (W.charAt(i) && W.charAt(i) === o.t.charAt(i)) i++; W = W.slice(0, i); draw(); S.busy = false; }); // the right letters stay
    }
    each(document.querySelectorAll(".ky15"), function (e) { e.addEventListener("click", function () { press(e.getAttribute("data-c")); }); });
    function kd(e) { if (my !== run || S.over) { document.removeEventListener("keydown", kd); return; } if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === "Backspace") { e.preventDefault(); press("⌫"); } else if (e.key === "Enter") { e.preventDefault(); press("OK"); } else if (K.indexOf(e.key.toLowerCase()) >= 0) press(e.key.toLowerCase()); }
    document.addEventListener("keydown", kd); draw(); S.K = K.concat(["⌫", "OK"]).map(function (c, i) { return [c, x0 + i * st, KY]; });
  }

  /* ================= game 4: Word Hospital ================= */
  function pic4(id) {
    var f = function (w, x, s, c) { return gAt(x, 218, s, '<g class="' + (c || "") + '">' + fig14("p4" + w, w, 1) + "</g>"); };
    if (id === "run") return f("dog", 300, 1.3, "tip15") + '<path d="M196 190 H160 M206 168 H150 M196 210 H166" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'; if (id === "swim") return gAt(300, 226, 2.4, thing14("pond")) + gAt(300, 206, 1.2, '<g class="tip15">' + fig14("p4d", "duck", 1) + "</g>"); if (id === "sit") return gAt(300, 226, 1.9, thing14("bed")) + gAt(300, 196, 1.05, fig14("p4c", "cat", 1));
    if (id === "smile") return f("Mia", 240, 1.25) + f("Ben", 380, 1.25) + gAt(312, 130, 1, '<path class="flt13" d="M0 12 C-26 -8 -12 -26 0 -12 C12 -26 26 -8 0 12Z" fill="#F2558A" stroke="#A81F52" stroke-width="3.5"/>'); if (id === "dance") return f("Kim", 300, 1.3, "tip15") + tt9("♪", 230, 150, 40, "#8C5BC9", 800) + tt9("♫", 372, 140, 40, "#E5533D", 800);
    if (id === "bake") return f("mo", 240, 0.95) + gAt(362, 220, 1.7, thing14("cake")); if (id === "fly") return gAt(300, 170, 1.15, '<g class="flt13">' + bird14(1) + "</g>") + '<path d="M196 150 q22 -14 44 0 q22 -14 44 0" transform="translate(-60 0)" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>'; return f("Ben", 300, 1.15) + gAt(300, 124, 0.62, box15(1));
  }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, S = { busy: true, over: false, missed: false, st: 0 }, last = r === R4.length - 1, ws = it.sen.replace(/\.$/, "").split(" "), bi = ws.indexOf("%"), P, fs;
    function lay(w, col) { P = ws.map(function (t) { return { t: t === "%" ? w : t, k: "w" }; }); P.push({ t: ".", k: "w", j: 1 }); fs = line14(P, 300, 536, 36, 0.4); return P.map(function (q, i) { return (i < ws.length ? '<g class="tapc wd15" id="wd' + i + '"><g id="wd' + i + 'b">' : "") + tt9(q.t, q.x - 300, fs * 0.35, fs.toFixed(1), i === bi && col ? col : "#1E2A4A", 700) + (i < ws.length ? '</g><rect x="' + (q.x - 300 - q.w / 2 - fs * 0.2) + '" y="-32" width="' + (q.w + fs * 0.4) + '" height="64" fill="#fff" fill-opacity="0"/></g>' : ""); }).join(""); }
    world((it.id === "sit" || it.id === "bake" || it.id === "carry" || it.id === "dance" ? '<rect width="600" height="330" fill="#E2F4EF"/><rect y="200" width="600" height="130" fill="#C9DCEB"/><path d="M0 200 H600" stroke="#7FA0B8" stroke-width="4"/>' : park14({ g: 176 })) + '<g transform="translate(556 112)"><rect x="-26" y="-26" width="52" height="52" rx="10" fill="#fff" stroke="#E5533D" stroke-width="5"/><path d="M0 -15 V15 M-15 0 H15" stroke="#E5533D" stroke-width="10"/></g><g id="pcw">' + pic4(it.id) + '</g><g id="wds">' + card15("cd", 300, 42, 580, 66, '<g id="cdt">' + lay(it.bad) + "</g>") + '</g><g id="fx"></g>');
    function tk(en, zh) { return taskHTML(en, zh, paper12("")); }
    panel.innerHTML = tk("One word is <b>sick</b>. Tap it!", "有一个词拼错了，点一点它！"); $("fs").textContent = it.sen.replace("%", it.bad);
    S.can = function () { return !S.busy && !S.over && !locked() && my === run; };
    function tap(i) {
      if (!S.can() || S.st) return; if (i !== bi) { kick6("wd" + i + "b", "hop7", T(700)); S.missed = true; S.busy = true; SFX.boing(); var N = D.GEN.w_fine; bad(N[1], N[2]); say(N[0], function () { if (my === run) S.busy = false; }); return; }
      S.st = 1; S.busy = true; SFX.achoo(); kick6("wd" + i + "b", "no14", T(1400)); $("cdt").innerHTML = lay(it.bad, "#D3221B"); $("wd" + bi).setAttribute("class", ""); panel.innerHTML = tk("Now <b>spell</b> the word: " + it.w + " + " + it.s, "现在把这个词拼对，再点 OK！也可以用键盘打字。"); var G = D.GEN.sick; note13(G);
      say("sick", function () {
        if (my !== run) return; keys15({ t: it.t, keys: it.keys, y: 232, line: function (w) { return it.sen.replace("%", w); }, ok: win, no: function (w, again) { SFX.achoo(); kick6("pcw", "no14", T(1200)); say(why15(it), again); } }, my, S); S.busy = false;
      });
    }
    function note13(G) { var n = $("note"); if (n) n.innerHTML = "🩺 " + G[1] + " " + G[2]; }
    function win() {
      $("cdt").innerHTML = lay(it.t, "#1F9E5A"); kick6("wd" + bi + "b", "clk14", T(500)); add('<g class="pop15">' + done15("pt", it, 300, 310, 0.95, { v: r % 4, st: r % 3 }) + "</g>"); cls("ptTb", "wag15"); $("fs").innerHTML = '<b class="fixed">' + it.full + "</b>"; sparkle(300, 160, true); win15({ full: 1, zh: it.zh }, "ok4");
      mark(!S.missed, rc("wh-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.full)); sayAll([it.v, "ok4"]); nextBtn(function () { if (last) own15(done); else playG4(r + 1, done); });
    }
    ws.forEach(function (_, i) { $("wd" + i).addEventListener("click", function () { tap(i); }); });
    window.__d = function () { return { can: S.can(), st: S.st, bi: bi, t: it.t, w: it.w, s: it.s, bad: it.bad, X: P.map(function (q) { return q.x; }), K: S.K, over: S.over }; };
    sayAll(first ? ["i4", "mo4"] : [], done9(my, function () { S.busy = false; }));
  }

  /* ---------- the child's own word animal: one choice after each game ---------- */
  var TC15 = { gold: ["#FFD84D", "#B87400"], blue: ["#6DC1F5", "#1D4F8F"], pink: ["#FF9BC0", "#A81F52"] }, PICK15 = [["w", ["dance", "skip", "jump"], "Pick a <b>word</b>!", "选一个词！"], ["v", [0, 1, 2], "Pick a <b>face</b>!", "选一张脸！"], ["st", [0, 1, 2], "Pick a <b>tail</b>!", "选一条尾巴！"], ["c", ["gold", "blue", "pink"], "Pick a <b>color</b>!", "选一个颜色！"]];
  function mine15() { return { w: my15.w || "dance", v: my15.v || 0, st: my15.st || 0, c: my15.c || "gold" }; }
  function myPet15(id, x, y, s, k) { var m = mine15(), O = D.OWN[m.w]; return k ? done15(id, O, x, y, s, { v: m.v, st: m.st, tc: TC15[m.c] }) : pet15(id, m.w, x, y, s, { v: m.v }); }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK15[i], chosen = false; bag.push(i); gtitle.innerHTML = "<b>🐾 My word animal</b><span>我的单词小动物</span>";
    function art(v) { return i === 0 ? tt9(v, 0, 10, 31, "#1E2A4A", 700) : i === 1 ? gAt(0, 9, 0.95, head15(v)) : i === 2 ? '<g transform="translate(-52 6) scale(.8)">' + tail15("ing", null, v) + "</g>" : '<g transform="translate(-52 6) scale(.8)">' + tail15("ing", TC15[v], mine15().st) + "</g>"; }
    function draw() {
      var m = mine15(); world(shop15({ g: 238, rail: 3 }) + pet15("mp", m.w, 214, 300, 0.95, { v: m.v }) + (i > 1 ? '<g transform="translate(120 176)">' + tail15("ing", i > 2 ? TC15[m.c] : null, m.st) + "</g>" : "") +
        K[1].map(function (v, j) { var on = my15[K[0]] === v && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(500 ' + (62 + j * 102) + ')"><rect x="-80" y="-46" width="160" height="92" rx="14" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(v) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my15[K[0]] = K[1][+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(214, 220, true); if (!$("nextq")) nextBtn(cb, i < GAMES.length - 1 ? "Next game ▶ <small>下一个游戏</small>" : "Put on the tail! ▶ <small>去装尾巴</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[2] + "<small>" + K[3] + '</small></div><div class="note" id="note">🐾 ' + bag.length + " / " + GAMES.length + "</div></div>"; say("bag" + i);
  }
  function own15(done) {
    bagScreen(3, function () {
      run++; var my = run, S = { busy: true, over: false, missed: false }, m = mine15(), O = D.OWN[m.w], k; for (k in m) my15[k] = m[k]; gtitle.innerHTML = "<b>🐾 My word animal</b><span>我的单词小动物</span>";
      world(shop15({ g: 200 }) + '<g id="wds">' + eq15(O, 300, 34) + '</g><g id="ptw">' + pet15("pt", m.w, 200, 196, 1, { v: m.v }) + '<g id="mt" transform="translate(' + (O.w.length > 4 ? 378 : 360) + ' 110)">' + tail15("ing", TC15[m.c], m.st) + '</g></g><g id="fx"></g>'); panel.innerHTML = taskHTML("Spell <b>your</b> word: " + O.w + " + ing", "拼出你的单词，再点 OK！也可以用键盘打字。", paper12(""));
      S.can = function () { return !S.busy && !S.over && !locked() && my === run; };
      keys15({ t: O.t, keys: O.keys, y: 232, line: function (w) { return O.w + " + ing = " + w; }, ok: function () { rm("eq"); $("ptw").innerHTML = '<g class="pop15">' + myPet15("pt", 300, 280, 1.15, 1) + "</g>"; cls("ptTb", "wag15"); kick6("ptb", "hop7", T(1400)); $("fs").innerHTML = '<b class="fixed">' + O.w + " + ing = " + O.t + "</b>"; confetti(24); SFX.cheer(); good("The tail is on!", "尾巴装好了！"); say("v_" + O.t); nextBtn(function () { card15s(done); }, "Next ▶ <small>下一步</small>", true); }, no: function (w, again) { SFX.boing(); kick6("ptb", "no14", T(1200)); say(why15(O), again); } }, my, S);
      window.__d = function () { return { can: S.can(), st: 1, t: O.t, w: O.w, s: "ing", bad: O.w + "ing", K: S.K, over: S.over }; }; say("own", done9(my, function () { S.busy = false; }));
    });
  }
  // the secret guest: the card says hopping, but the guest was hoping
  function card15s(done) {
    run++; var my = run, busy = true, over = false, TX = [0, 0], P;
    function lay(w) { P = [{ t: "I", k: "w" }, { t: "am", k: "w" }].concat(w === "hopping" ? [{ t: "ho", k: "w" }, { k: "g", id: 0, j: 0 }, { k: "g", id: 1, j: 1 }, { t: "ing", k: "w", j: 1 }] : [{ t: w, k: "w" }], [{ t: "for", k: "w" }, { t: "a", k: "w" }, { t: "tail!", k: "w" }]); P.forEach(function (p) { if (p.id === 0) p.j = 1; }); var fs = line14(P, 300, 500, 36, 0.34); return P.map(function (p) { if (p.k === "g") { TX[p.id] = p.x; return ""; } return tt9(p.t, p.x - 300, fs * 0.35, fs.toFixed(1), w === "hoping" && p.t === w ? "#1F9E5A" : "#1E2A4A", 700); }).join(""); }
    gtitle.innerHTML = "<b>💌 The secret guest</b><span>神秘嘉宾</span>"; var h = lay("hopping");
    world(stage15({ shut: true }) + gAt(300, 252, 1.25, snail15(1, true)) + '<g id="wds">' + card15("cd", 300, 74, 548, 72, '<g id="cdt">' + h + "</g>") + "</g>" + [0, 1].map(function (i) { return '<g id="cp' + i + '" class="mv drag6" style="transform:translate(' + TX[i] + 'px,74px)"><g id="cp' + i + 'b"><rect x="-13" y="-24" width="26" height="48" rx="7" fill="#FFE07A" stroke="#C97A00" stroke-width="3"/>' + tt9("p", 0, 12, 36, "#1E2A4A", 700) + '</g><rect x="' + (i ? -13 : -34) + '" y="-34" width="47" height="72" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Nobody is hopping! <b>Fix the card</b>!", "没有人在跳！把卡片上的词改对吧！", '<div class="sent12" id="fs">I am hopping for a tail!</div>');
    function can() { return !busy && !over && !locked() && my === run; }
    function out(i) {
      over = true; SFX.pop(); moveTo("cp" + i, TX[i], 380, 0, T(500)); later(function () { if (my !== run) return; rm("cp0"); rm("cp1"); $("cdt").innerHTML = lay("hoping"); kick6("cdb", "clk14", T(500)); $("fs").innerHTML = '<b class="fixed">I am hoping for a tail!</b>'; SFX.ding(); }, T(520));
      later(function () { if (my !== run) return; SFX.fanfare(); confetti(40); good("It is a snail! The snail was hoping!", "原来是一只蜗牛！它一直在盼着！"); sayAll(["snail"], function () { if (my === run) give15s(done); }); }, T(1000));
      later(function () { if (my !== run) return; world(stage15() + gAt(300, 276, 1.5, '<g class="pop15">' + snail15(1) + "</g>") + '<g id="wds">' + card15("cd", 300, 74, 548, 72, lay("hoping")) + '</g><g id="fx"></g>'); }, T(980));
    }
    [0, 1].forEach(function (i) { drag12("cp" + i, function () { return [TX[i], 74]; }, can, function () { out(i); }, function (x, y) { if (y > 116 || y < 24) out(i); else moveTo("cp" + i, TX[i], 74, 0, T(200)); }); });
    window.__e = function () { return { can: can(), P: TX, over: over }; }; say("card", done9(my, function () { busy = false; }));
  }
  function give15s(done) {
    run++; var my = run, busy = true, over = false, T3 = [[0, "gold"], [1, "blue"], [2, "pink"]]; gtitle.innerHTML = "<b>🎁 A tail for the snail</b><span>送蜗牛一条尾巴</span>";
    world(stage15() + '<g id="snw">' + gAt(290, 250, 1.35, snail15(1)) + "</g>" + T3.map(function (q, i) { return '<g id="gt' + i + '" class="mv drag6" style="transform:translate(' + (96 + i * 168) + 'px,298px)"><g id="gt' + i + 'b">' + tail15("ing", TC15[q[1]], q[0]) + '</g><rect x="-20" y="-34" width="150" height="66" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="wds"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Give the snail a <b>tail</b>!", "选一条尾巴，拖给蜗牛！", paper12("hope + ing = hoping"));
    function can() { return !busy && !over && !locked() && my === run; }
    function give(i) { over = true; var q = T3[i]; SFX.whoosh(); moveTo("gt" + i, 356, 234, 0.84, T(400)); later(function () { if (my !== run) return; [0, 1, 2].forEach(function (j) { rm("gt" + j); }); my15.sn = i; $("snw").innerHTML = '<g id="snj">' + gAt(290, 280, 1.5, snail15(1, false, "ing", TC15[q[1]], q[0])) + "</g>"; kick6("snj", "hop7", T(1500)); SFX.cheer(); confetti(36); sparkle(290, 200, true); good("Thank you! I love my tail!", "谢谢你！我好喜欢我的尾巴！"); say("thx"); nextBtn(function () { show15s(done); }, "The tail show! ▶ <small>时装秀</small>", true); }, T(420)); }
    [0, 1, 2].forEach(function (i) { drag12("gt" + i, function () { return [96 + i * 168, 298]; }, can, function () { give(i); }, function (x, y) { if (y < 262) give(i); else moveTo("gt" + i, 96 + i * 168, 298, 0, T(250)); }); });
    window.__e = function () { return { can: can(), P: [150, 318, 486], over: over }; }; say("snl2", done9(my, function () { busy = false; }));
  }
  function show15s(done) {
    run++; var my = run, open = false, q = [[0, "gold"], [1, "blue"], [2, "pink"]][my15.sn || 0], W = ["dog", "Mia", "mo", "Ben", "Kim"], XS = [52, 128, 214, 470, 548];
    gtitle.innerHTML = "<b>🎉 The tail show</b><span>尾巴时装秀</span>";
    world(stage15() + '<g id="mpw" class="tapc">' + myPet15("mp", 214, 206, 0.92, 1) + '<rect x="60" y="100" width="310" height="112" fill="#fff" fill-opacity="0"/></g><g id="snw" class="tapc" transform="translate(462 206)"><g id="snj">' + snail15(0.95, false, "ing", TC15[q[1]], q[0]) + '</g><rect x="-60" y="-90" width="150" height="96" fill="#fff" fill-opacity="0"/></g><path d="M40 208 H560" stroke="#8A4E22" stroke-width="7"/>' +
      gAt(330, 322, 0.95, '<g class="tapc aud11" data-i="5"><g id="bq5"><g class="hop15">' + rabbit15(1, "hop") + "</g></g></g>") + W.map(function (w, j) { return '<g class="tapc aud11" data-i="' + j + '" transform="translate(' + XS[j] + ' 324)"><g id="bq' + j + '">' + fig14("au" + j, w, 0.98) + '</g><rect x="-38" y="-96" width="76" height="98" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>The tail show!</b><small>尾巴时装秀！</small></div><div class="note" id="note">🎶 Tap your friends! 点一点台上和台下的朋友！</div></div>'; cls("mpTb", "wag15"); XS = XS.concat([330]); BX9 = XS; confetti(40); SFX.fanfare();
    $("mpw").addEventListener("click", function () { if (open && my === run && !locked()) { SFX.cheer(); confetti(30); kick6("mpb", "hop7", 900); } }); $("snw").addEventListener("click", function () { if (open && my === run && !locked()) { SFX.boing(); sparkle(462, 150, true); kick6("snj", "hop7", 900); } });
    each(document.querySelectorAll(".aud11"), function (e) { e.addEventListener("click", function () { if (!open || my !== run || locked()) return; var j = +e.getAttribute("data-i"); kick6("bq" + j, "hop7", 900); sparkle(XS[j], 260, true); if (j % 2) SFX.boing(); else SFX.cheer(); }); });
    say("fin4", done9(my, function () { open = true; nextBtn(function () { playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true); music9({ n: 6, end: 48, show: true }); }));
  }
