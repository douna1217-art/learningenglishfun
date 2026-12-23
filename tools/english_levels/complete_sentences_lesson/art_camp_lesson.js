  /* ===================== The camp by the lake, the lesson: stage, tasks and lights (people, lanterns and the shape come from cp/camp.js) ===================== */
  var TINT18 = { ourselves: "#FFC9A0", yourselves: "#DCC9FA", themselves: "#B5EBEA" }, SELVES18 = { self: ["#FFE08A", "#A86400"], selves: ["#DCE6F5", "#33437F"], our: ["#FFC9A0", "#9C3310"], them: ["#B5EBEA", "#0A5A5C"] };
  function dk17(w) { return SELF18[w] ? SELF18[w][1] : SELF17[w] ? SELF17[w][1] : /^selves$|^self$/.test(w) ? "#33437F" : K17; }
  function tint18(w) { return TINT18[w] || TINT17[w] || (SELVES18[w] || ["#fff"])[0]; }
  function pet18(w) { return /^(dog|cat|duck)/.test(w); }
  function drk18(t, x, y, fs) { fs = fs || 27; var wd = w14(t, fs) + fs; return '<g transform="translate(' + x + " " + y + ')">' + lw17(t, '<rect x="' + -wd / 2 + '" y="' + -fs * 0.78 + '" width="' + wd + '" height="' + fs * 1.56 + '" rx="' + fs * 0.4 + '" fill="#fff" stroke="' + dk17(t) + '" stroke-width="4"/>' + tt9(t, 0, fs * 0.35, fs, dk17(t), 800)) + "</g>"; }
  /* ---------- a sentence at the top (two lines: t is a list); o.tail: x of the one who says it ---------- */
  function strip18(t, o) {
    o = o || {}; if (typeof t !== "string") return t.map(function (x, i) { return '<g transform="translate(0 ' + i * 56 + ') ">' + strip18(x, { fs: 28, h: 50 }) + "</g>"; }).join("");
    var fs = o.fs || 33, W = t.split(" "), g = fs * 0.36, H = o.h || 61, key = function (w) { return w.toLowerCase().replace(/[^a-z]/g, ""); }, sf = function (k) { return SELF17[k] || SELF18[k]; }, L, n;
    for (;;) { L = W.map(function (w) { return w14(w, fs) * (sf(key(w)) ? 1.05 : 1); }); n = L.reduce(function (a, b) { return a + b; }, 0) + g * (W.length - 1); if (n < 520) break; fs *= 0.96; g = fs * 0.36; }
    var cx = o.tail ? Math.min(568 - n / 2, Math.max(n / 2 + 34, o.tail + n / 2 - 14)) : 300, x = cx - n / 2, ty = o.len || 98, h = "";
    W.forEach(function (w, i) { var k = key(w); h += '<g transform="translate(' + (x + L[i] / 2) + ' 0)">' + lw17(w, tt9(w, 0, 9 + H / 2 + fs * 0.35, fs, sf(k) ? dk17(k) : k === "them" ? "#C2400E" : K17, sf(k) ? 800 : 700)) + "</g>"; x += L[i] + g; });
    return '<g class="pop">' + (o.tail ? '<path d="M' + (o.tail - 13) + " 66 L" + o.tail + " " + ty + " L" + (o.tail + 15) + ' 66Z" fill="#fff" stroke="' + K17 + '" stroke-width="4" stroke-linejoin="round"/>' : "") + '<rect x="' + (cx - n / 2 - 24) + '" y="9" width="' + (n + 48) + '" height="' + H + '" rx="20" fill="#fff" stroke="' + K17 + '" stroke-width="4"/>' + (o.tail ? '<path d="M' + (o.tail - 11) + ' 64 h24 v6 h-24Z" fill="#fff"/>' : "") + h + "</g>";
  }
  function top18(t, o) { setG("ui", strip18(t, o)); }
  // we -> ourselves, with the Chinese
  function pair18(a, b) { var c = SELF18[b]; return '<g class="pop"><rect x="42" y="7" width="516" height="72" rx="20" fill="' + tint18(b) + '" stroke="' + c[1] + '" stroke-width="5"/>' + pl17(a, 102, 43, 32, c[1]) + '<path d="M156 43 H188 M176 31 L190 43 L176 55" stroke="' + c[1] + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + drk18(b, 312, 43, 34) + tt9(c[2], 488, 52, 26, "#1E2A4A", 800) + "</g>"; }
  /* ---------- everybody washes or dries only himself: an own sponge, an own towel ---------- */
  function act18(w, v, done) {
    var p = pet18(w), o = {}, q = "", a = "", b = w === "Mom" || w === "Dad" ? 1.12 : 1, H = /^cat/.test(w) ? [34, -58] : /^duck/.test(w) ? [2, -34] : p ? [6, -50] : [31 * b, -92 * b];
    function pr(k, s, r) { return '<g transform="translate(' + H[0] + " " + H[1] + ") scale(" + s + ") rotate(" + (r || 0) + ')"><g class="rub17">' + prop17(k) + "</g></g>"; }
    if (v === "wash") { o = { foam: 1, arm: done ? "up" : "wave" }; if (!done) q = pr("sponge", 0.68); }
    else if (v === "dry") { o = { wet: !done, arm: done ? "up" : "wave" }; if (!done) q = pr("towel", 0.76, 8); }
    else if (v === "shake") { o = { wet: !done }; if (!done) { a = "shiv17"; q = '<g class="spr17">' + [[-50, -66], [-56, -34], [60, -78], [64, -38], [4, -92], [-26, -86]].map(function (z) { return drop17(z[0], z[1], 1.2); }).join("") + "</g>"; } }
    else if (v === "wet") o = { wet: 1 }; else if (v === "wetO") o = { wet: 1, face: "o" }; else if (v === "foamO") o = { foam: 1, face: "o" }; else if (v === "o") o = { face: "o" }; else if (v === "up") o = { arm: "up" };
    return '<g class="' + a + '">' + who18(w, o) + q + "</g>";
  }
  // the group on the stage: who, where. #q0, #q1 ... : put18 ids
  var G18 = { L: [], X: [], s: 1.3, y: 300 };
  function xs18(n, cx, gap) { var o = [], i; for (i = 0; i < n; i++) o.push(cx + (i - (n - 1) / 2) * gap); return o; }
  function grp18(L, o) {
    o = o || {}; var n = L.length, s = o.s || (n > 2 ? 1.1 : 1.28), X = o.X || xs18(n, o.cx || 205, o.gap || (n > 2 ? 96 : 128)), y = o.y || 298; G18 = { L: L, X: X, s: s, y: y };
    return L.map(function (w, i) { return '<g id="q' + i + '" class="mv" style="transform:translate(' + X[i] + "px," + y + "px) scale(" + s + ')"><g id="q' + i + 'b"><g id="q' + i + 'i">' + act18(w, o.v) + "</g></g></g>" + (o.tag || o.tag === 0 ? "" : tag18(w, X[i], y + 17)); }).join("") + (o.tag ? tag18(o.tag, (X[0] + X[n - 1]) / 2, y + 17) : "");
  }
  function setA(i, v, done) { setG("q" + i + "i", act18(G18.L[i], v, done)); }
  function hopA(i, on) { cls("q" + i + "b", "hopr", on !== false); }
  function each18(A, f) { (A || G18.L.map(function (_, i) { return i; })).forEach(f); }
  /* ---------- the arrow that comes back, one for everybody ---------- */
  function loop18(x, y, s) { y = y || 298; s = s || 1; var d = "M36 -56 C74 -56 70 -146 0 -146 C-66 -146 -72 -76 -46 -62"; return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g class="lp17"><path pathLength="1" d="' + d + '" stroke="#8E4A0A" stroke-width="15" fill="none" stroke-linecap="round"/><path pathLength="1" d="' + d + '" stroke="#FFB931" stroke-width="8" fill="none" stroke-linecap="round"/></g><path class="hd17" d="M-60 -76 L-26 -54 L-64 -42Z" fill="#FFB931" stroke="#8E4A0A" stroke-width="4" stroke-linejoin="round"/></g>'; }
  // (behind the animals, so that their faces can be seen)
  function back18(A, s) { var h = "", p = 0; each18(A, function (i) { p = pet18(G18.L[i]); h += loop18(G18.X[i] + (p ? 6 : 0), G18.y, s || 1); }); setG(p ? "bak" : "act", h); if (p) setG("act", ""); SFX.whoosh(); }
  /* ---------- sounds of the night ---------- */
  SFX.hic = function () { bz(330, 0, 0.09, "sawtooth", 0.1); bz(700, 0.08, 0.07, "triangle", 0.2); };
  SFX.quack = function () { var c = ac(); if (!c) return; [0, 0.2].forEach(function (d) { var t = c.currentTime + d, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(330, t); o.frequency.exponentialRampToValueAtTime(190, t + 0.14); f.type = "bandpass"; f.frequency.value = 1200; f.Q.value = 2.4; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.008, 0.75, 0.13); o.start(t); o.stop(t + 0.18); }); };
  /* ---------- the lantern on the stage ---------- o: word, lit, q (a "?"), col, x, y, s */
  function lan18(o) {
    var x = o.x || 440, y = o.y || 318, s = o.s || 1.28; if (o.word && !o.col) o.col = SELF18[o.word] || SELF17[o.word]; var w = o.word; o.word = "";
    var h = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g class="' + (o.sh ? "shiv17" : "") + '">' + lamp18("lmp", o) + "</g></g>" + (w ? drk18(w, x, y - 34 * s, o.fs || 27) : "<g>" + tag18("?", x, y - 34 * s, 29) + "</g>"); o.word = w; return h;
  }
  function setL(o) { setG("lan", lan18(o)); }
  function smoke18(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="puf18" fill="#5B6B86" stroke="#1E2A4A" stroke-width="4"><circle cx="-26" cy="4" r="22"/><circle cx="26" cy="6" r="21"/><circle cx="0" cy="-14" r="28"/></g></g>'; }
  /* ---------- the horn; the middle at (0, 0) ---------- */
  function horn18() { return '<path d="M-26 6 L-20 32 H-8 L-8 8Z" fill="#8A97AD" stroke="#1E2A4A" stroke-width="4" stroke-linejoin="round"/><path d="M-38 -9 L24 -32 V32 L-38 10Z" fill="#E5533D" stroke="#8E2415" stroke-width="5" stroke-linejoin="round"/><ellipse cx="26" cy="0" rx="12" ry="35" fill="#FFF1B8" stroke="#8E2415" stroke-width="5"/><rect x="-48" y="-13" width="13" height="26" rx="5" fill="#8A97AD" stroke="#1E2A4A" stroke-width="4"/>'; }
  function spot18(cx, w) { return '<path d="M' + (cx - 16) + " 84 L" + (cx - w) + " 300 H" + (cx + w) + " L" + (cx + 16) + ' 84Z" fill="#FFE98A"/><ellipse cx="' + cx + '" cy="300" rx="' + w + '" ry="17" fill="#FFF6C9" stroke="#E0B93A" stroke-width="3"/>'; }
  function spotA(A) { var X = A.map(function (i) { return G18.X[i]; }), a = Math.min.apply(null, X), b = Math.max.apply(null, X); setG("spt", spot18((a + b) / 2, (b - a) / 2 + 54)); }
  /* ---------- the stage ---------- o.big: Bolt stands near on the left with the horn */
  function st18(h, o) {
    o = o || {}; LM.sc = null;
    show(svg('<g id="wld">' + camp18({ g: 250, lake: 184 }) + '</g><g id="spt"></g><g id="bak"></g><g id="lan">' + (o.lan ? lan18(o.lan) : "") + '</g><g id="grp">' + h + "</g>" + (o.mo === 0 ? "" : mo(o.big ? 568 : 40, 322, o.big ? 0.5 : 0.56)) + (o.bolt === 0 ? "" : o.big ? prof(56, 318, 0.72) : prof(566, 322, 0.44)) + '<g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  function hornIt(id) { return itm(id || "hrn", '<g transform="translate(' + HORN18[0] + " " + HORN18[1] + ')">' + horn18() + "</g>"); }
  var HORN18 = [134, 226];
  /* ---------- the bank of the lake: everybody looks into the water ---------- L: who stands there, R: who is seen in the water */
  function water18(R, X) { return R.map(function (w, i) { return '<g transform="translate(' + X[i] + ' 208) scale(0.98 -0.98)"><g class="ref18"><g class="wat18">' + who18(w, {}) + "</g></g></g>"; }).join("") + '<g class="wave18" stroke="#BDE2FA" stroke-width="5" stroke-linecap="round" fill="none"><path d="M86 246 h44 M176 268 h38 M250 250 h40 M120 300 h36 M226 306 h44"/></g>'; }
  function lake18(L, o) {
    o = o || {}; var X = o.X || xs18(L.length, 190, 128), b = camp18({ g: 192, lake: 170 }); LM.sc = null;
    show(svg('<g id="wld">' + b + '<path d="M0 206 Q150 196 300 206 T600 202 V330 H0Z" fill="#3F7FC4" stroke="#1D3F6E" stroke-width="4"/><path d="M352 330 Q366 282 452 276 Q560 268 600 280 V330Z" fill="#5FAE5A" stroke="#2C6B35" stroke-width="3"/></g><g id="rf">' + water18(o.R || L, X) + '</g><g id="lan">' + (o.lan ? lan18(o.lan) : "") + '</g><g id="grp">' + grp18(L, { X: X, y: 200, s: 0.98, tag: 0 }) + "</g>" + L.map(function (w, i) { return tag18(w, X[i] + 54, 192, 19); }).join("") + mo(42, 206, 0.5) + prof(566, 206, 0.44) + '<g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  /* ---------- the three lanterns and the shape by the lake ---------- o: n lanterns lit, mon (which shape, null = none), pot, all (lit without words), h more */
  var ORD18 = ["ourselves", "themselves", "yourselves"];
  function dark18() { var h = monster18(0); return h.slice(0, h.indexOf('<circle cx="-14" cy="-150"')); }
  function row18(n, all) { return ORD18.map(function (w, i) { var on = i < n, x = 70 + i * 132; return '<g transform="translate(' + x + ' 238) scale(.94)">' + lamp18("lw" + i, { lit: on || all, col: SELF18[w] }) + "</g>" + (all ? "" : on ? drk18(w, x, 206, 21) : tag18("?", x, 206, 24)); }).join(""); }
  function shape18(m, x, y, s) { return '<g transform="translate(' + (x || 486) + " " + (y || 284) + ") scale(" + (s || 0.9) + ')"><g id="shp"><g class="wad18"><g id="shpi">' + (m === "d" ? dark18() : monster18(m)) + "</g></g></g></g>"; }
  function pot18(x, y, s) { return prof(x, y - 24 * s, s).replace('<g class="pop">', '<g class="dip18">') + '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><path d="M-64 -62 H64 Q66 0 36 0 H-36 Q-66 0 -64 -62Z" fill="#5B6B86" stroke="#1E2A4A" stroke-width="6" stroke-linejoin="round"/><rect x="-74" y="-74" width="148" height="18" rx="9" fill="#8A97AD" stroke="#1E2A4A" stroke-width="6"/><path d="M-66 -44 Q-92 -44 -84 -22 M66 -44 Q92 -44 84 -22" stroke="#1E2A4A" stroke-width="8" fill="none" stroke-linecap="round"/></g>'; }
  function yard18(o) {
    o = o || {}; var bx = o.bx || 268; show(svg('<g id="wld">' + camp18({ g: 232, lake: 172 }) + '</g><g id="lan">' + row18(o.n || 0, o.all) + '</g><g id="mon">' + (o.mon == null ? "" : shape18(o.mon)) + '</g><g id="grp">' + (o.h || "") + "</g>" + mo(o.mx || 136, 324, o.ms || 0.8) + '<g id="blt">' + (o.pot ? pot18(bx, 326, 0.52) : prof(bx, 324, 0.56)) + '</g><g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  function hic18() { var e = $("shp"); if (!e) return; SFX.hic(); e.setAttribute("class", "hopr"); later(function () { if ($("shp")) $("shp").setAttribute("class", ""); }, 480); }
  function torch18(on) { return '<g transform="rotate(-24)">' + (on ? '<path d="M44 -24 L236 -92 V84 L44 24Z" fill="#FFF0A0"/>' : "") + '<rect x="-46" y="-15" width="62" height="30" rx="9" fill="#E5533D" stroke="#8E2415" stroke-width="5"/><path d="M14 -15 L44 -28 V28 L14 15Z" fill="#8A97AD" stroke="#1E2A4A" stroke-width="5" stroke-linejoin="round"/><ellipse cx="45" cy="0" rx="8" ry="27" fill="' + (on ? "#FFF6C9" : "#5B6B86") + '" stroke="#1E2A4A" stroke-width="4"/><circle cx="-14" cy="0" r="6" fill="#FFD84D"/></g>'; }

  /* ---------- an example: everybody does it to himself; the lantern shows the word ---------- */
  var SN18 = { wash: "splash", dry: "whir", shake: "whir", see: "pop" };
  function EX18(key, en, zh, L, v, word, o) {
    o = o || {}; return [key, en, zh, function () {
      if (v === "see") lake18(L, { lan: { word: word, x: 470, y: 326, s: 1.12, fs: 26 } }); else st18(grp18(L, { v: v, tag: o.tag }), { lan: { word: word } });
      top18(o.t || plain(en), { tail: o.say ? G18.X[0] : 0, len: v === "see" ? 82 : 116 }); SFX[SN18[v]]();
      atW(key, word, function () { if (v === "see") { each18(null, function (i) { hopA(i); }); SFX.whoosh(); } else back18(); });
      later(function () { each18(null, function (i) { if (v !== "see") setA(i, v, 1); else hopA(i, false); }); SFX.chime(); }, DUR[key] + 150); H9(key, 1500);
    }];
  }
  function PAIR18(key, a, b, en, zh, L, v, o) { o = o || {}; return [key, en, zh, function () { st18(grp18(L, { v: v, tag: o.tag }), { lan: { word: b } }); if (v) each18(null, function (i) { setA(i, v, 1); }); setG("ui", pair18(a, b)); SFX.ding(); H9(key, 900); }]; }
  /* ---------- the choices: big word plates ---------- */
  function bx18(i, n) { return [n === 2 ? [180, 402][i] : [104, 300, 496][i], 45]; }
  function btn18(id, w, i, n) { var b = bx18(i, n), hw = n === 2 ? 103 : 94; return itm(id, '<g transform="translate(' + b[0] + " " + b[1] + ')"><rect x="' + -hw + '" y="-35" width="' + hw * 2 + '" height="70" rx="19" fill="' + tint18(w) + '" stroke="' + (SELVES18[w] ? SELVES18[w][1] : dk17(w)) + '" stroke-width="5"/>' + tt9(w, 0, 12, n === 2 ? 36 : 33, "#1E2A4A", 800) + "</g>"); }
  /* ---------- put the right word where it belongs ----------
     d = { L, v, s (the finished sentence), at: "lamp" | "horn" | "lake" | "sign", T: who it is about (default everybody), tag, say }, b[i]: what happens after wrong word i:
     "spit" the lantern spits water, "one" only the first one gets it, "all" everybody gets it, or a list of people in the water */
  function WORD18(key, en, zh, d, ws, ans, ok, okzh, nos, b) {
    var n = ws.length, at = d.at || "lamp", big = at === "horn", P = big ? HORN18 : at === "lake" ? [470, 262] : at === "sign" ? [300, 122] : [440, 262], st0 = d.v === "dry" || d.v === "shake" ? "wet" : "";
    function lan() { return at === "lake" ? { x: 470, y: 326, s: 1.12, fs: 26 } : {}; }
    function lamp(w, lit, sh) { if (big || at === "sign") return; var o = lan(); o.word = w; o.lit = lit; o.sh = sh; setL(o); }
    function T() { return d.T || d.L.map(function (_, i) { return i; }); }
    function reset() { each18(null, function (i) { setA(i, st0); hopA(i, false); }); lamp("", 0); setG("act", ""); setG("bak", ""); if (at === "lake") setG("rf", water18([], [])); if (at === "sign") setG("lan", sign18("?")); }
    function get(i) { if (at === "lake" || at === "sign") hopA(i); else if (d.v === "wash") setA(i, "foamO"); else setA(i, "up"); }
    return [key, en, zh, function () {
      var its = ws.map(function (w, i) { return btn18("w" + i, w, i, n); }).join("");
      if (at === "lake") lake18(d.L, { R: [], X: d.X, its: its, lan: lan() }); else st18(grp18(d.L, { v: st0, tag: d.tag, cx: big ? 372 : at === "sign" ? 300 : 0, gap: big && d.L.length === 3 ? 102 : 0 }), { big: big, its: its, lan: big || at === "sign" ? 0 : lan() });
      if (big) { spotA(T()); $("grp").insertAdjacentHTML("beforeend", '<g id="hrn"><g><g transform="translate(' + HORN18[0] + " " + HORN18[1] + ')">' + horn18() + "</g></g></g>"); } if (at === "sign") setG("lan", sign18("?")); SFX[SN18[d.v] || "pop"]();
    },
      { act9: "car", items: ws.map(function (w, i) { return "w" + i; }), ans: ans, r: 120, at: ws.map(function (w, i) { var p = bx18(i, n); return [P[0] - p[0], P[1] - p[1]]; }),
        hint: big ? "Drag the right word into the horn, or tap it <small>把正确的单词拖进喇叭，也可以直接点</small>" : at === "sign" ? "Drag the right word to the sign, or tap it <small>把正确的单词拖到牌子上，也可以直接点</small>" : "Drag the right word to the lantern, or tap it <small>把正确的单词拖到灯笼上，也可以直接点</small>",
        good: function (i) { hide17(n); SFX.chime(); if (big) { cls("hrn", "shk9"); SFX.honk(); } else if (at === "sign") setG("lan", sign18(ws[i])); else { lamp(ws[i], 1); sparkle(P[0], 190, true); } if (at === "lake") setG("rf", water18(d.L, G18.X)); else if (at !== "sign") back18(T(), big && d.L.length === 3 ? 0.9 : 1); return 650; },
        bad: function (i) {
          var m = b[i]; $("w" + i).style.visibility = "hidden"; if (big) { SFX.honk(); cls("hrn", "shk9"); } if (at === "sign") setG("lan", '<g class="fal18">' + sign18(ws[i]) + "</g>"); else lamp(ws[i], 0, 1);
          later(function () {
            if (typeof m !== "string") { setG("rf", water18(m, m.length === d.L.length ? G18.X : m.map(function (_, k) { return G18.X[0] + k * 128; }))); each18(null, function (k) { setA(k, "o"); }); SFX.boing(); return; }
            if (m === "spit") { SFX.splash(); each18(T(), function (k) { setA(k, "wetO"); }); setG("act", T().map(function (k) { return splash17(G18.X[k], G18.y - 76); }).join("") + (big ? "" : smoke18(P[0], P[1] - 72))); }
            if (m === "one") { SFX[d.v === "wash" ? "splash" : "pop"](); each18(T(), function (k) { if (k !== T()[0]) setA(k, st0 ? "wetO" : "o"); }); get(T()[0]); hopA(T()[0]); }
            if (m === "all") { SFX.splash(); each18(null, get); }
          }, 420); later(function () { setG("act", ""); each18(null, function (k) { hopA(k, false); }); }, 1700); return 1000;
        },
        back: function (i) { if (big) cls("hrn", "shk9", false); $("w" + i).style.visibility = ""; reset(); },
        onOk: function () { if (d.s) top18(d.s, { tail: big ? 78 : d.say ? G18.X[0] : 0, len: big ? 176 : at === "lake" ? 82 : 116 }); each18(T(), function (k) { if (at !== "lake" && at !== "sign") setA(k, d.v, 1); hopA(k); }); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- the sign on two posts: self or selves ---------- */
  function sign18(w) { return '<path d="M176 146 V286 M424 146 V286" stroke="#5A3A1E" stroke-width="11" stroke-linecap="round"/><rect x="156" y="92" width="288" height="62" rx="15" fill="' + (w === "?" ? "#fff" : tint18(w)) + '" stroke="#5A3A1E" stroke-width="6"/>' + (w === "?" ? tt9("?", 300, 139, 44, "#5B6B86", 800) : '<g class="cldn16">' + (w === "selves" ? '<g transform="translate(300 0)">' + lw17("selves", '<rect x="-86" y="101" width="172" height="44" fill="' + tint18(w) + '"/>' + tt9("sel<tspan fill=\"#B3261E\">ves</tspan>", 0, 139, 44, "#1E2A4A", 800)) + "</g>" : '<g transform="translate(300 0)">' + lw17("self", '<rect x="-66" y="101" width="132" height="44" fill="' + tint18(w) + '"/>' + tt9("self", 0, 139, 44, "#1E2A4A", 800)) + "</g>") + "</g>"); }
  /* ---------- who gets it? Tap a group. o: sent, G: [[names, tag, x], ...], d: the group that does it, ans, dry, st: [state of group 0, of group 1] ---------- */
  function grps18(G, st, it) {
    var L = [], X = [], k = 0, h = ""; G.forEach(function (g) { L = L.concat(g[0]); X = X.concat(xs18(g[0].length, g[2], 104)); });
    G.forEach(function (g, i) { var n = "", X2 = xs18(g[0].length, g[2], 104); g[0].forEach(function (w, j) { n += '<g id="q' + k + '" class="mv" style="transform:translate(' + X2[j] + 'px,298px) scale(1.16)"><g id="q' + k + 'b"><g id="q' + k + 'i">' + act18(w, st[i]) + "</g></g></g>"; k++; }); n += tag18(g[1], g[2], 315, 21); h += it ? itm("p" + i, '<g><rect x="' + (g[2] - 112) + '" y="150" width="224" height="180" fill="#fff" fill-opacity="0"/>' + n + "</g>") : n; });
    G18 = { L: L, X: X, s: 1.16, y: 298 }; return h;
  }
  function idx18(G, i) { var a = 0, k; for (k = 0; k < i; k++) a += G[k][0].length; return G[i][0].map(function (_, j) { return a + j; }); }
  // everybody in group d throws; it lands on group t (d === t: it comes back to each one)
  function toss18(G, d, t, k, cb) {
    var D = idx18(G, d), T = idx18(G, t), dir = G[d][2] < 300 ? 1 : -1, ms = d === t ? 1500 : 950; setG("act", D.map(function (i, j) { return fly18("fl" + j, k, G18.X[i] + 26, 214); }).join(""));
    D.forEach(function (i, j) { var A = [G18.X[i] + 26, 214], e = T[j], B = [G18.X[e], 226]; throw17("fl" + j, d === t ? [A, [A[0] + dir * 70, 96], [A[0] + dir * 140, 150], [A[0] + dir * 90, 250], B] : [A, [(A[0] + B[0]) / 2, 60], B], ms, null); });
    later(function () { if (d === t) back18(T); else setG("act", ""); if (k === "towel") SFX.pop(); else { SFX.splash(); setG("fx", T.map(function (i) { return splash17(G18.X[i], 236); }).join("")); later(function () { setG("fx", ""); }, 600); } T.forEach(function (i) { hopA(i); }); cb(T); }, ms); return ms + 300;
  }
  function fly18(id, k, x, y) { return '<g id="' + id + '" style="transform:translate(' + x + "px," + y + 'px)"><g transform="scale(1.05)">' + prop17(k) + "</g></g>"; }
  function PICK18(key, en, zh, o, ok, okzh, nos) {
    var G = o.G, k = o.dry ? "towel" : "boom", st = o.st || (o.dry ? ["wet", "wet"] : ["", ""]);
    function reset() { G.forEach(function (g, i) { idx18(G, i).forEach(function (q) { setA(q, st[i]); hopA(q, false); }); }); setG("bak", ""); setG("act", '<g class="wig9"><g>' + idx18(G, o.d).map(function (i, j) { return fly18("fl" + j, k, G18.X[i] + 26, 214); }).join("") + "</g></g>"); }
    function hit(i) { return function (T) { T.forEach(function (q) { setA(q, o.dry ? "up" : i === o.ans ? "wash" : "foamO", 1); }); }; }
    return [key, en, zh, function () { st18("", { its: grps18(G, st, true), mo: 0, bolt: 0 }); top18(o.sent, {}); reset(); },
      { act9: "car", tp: true, items: G.map(function (g, i) { return "p" + i; }), ans: o.ans, hint: "Tap the right group <small>点出正确的那一组</small>", good: function (i) { return toss18(G, o.d, i, k, hit(i)); }, bad: function (i) { return toss18(G, o.d, i, k, hit(i)); }, back: reset, onOk: function () { sparkle(G[o.ans][2], 180, true); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- two halves click together: our + selves ---------- */
  function half18(w, r) { var c = SELVES18[w], hw = r ? 84 : 66; return '<rect x="' + -hw + '" y="-38" width="' + hw * 2 + '" height="76" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/>' + (r ? '<circle cx="' + (-hw - 5) + '" cy="0" r="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/><rect x="' + (-hw + 3) + '" y="-11" width="9" height="22" fill="' + c[0] + '"/>' : "") + lw17(w, tt9(w, 0, 14, 40, K17, 800)); }
  function whole18(w) { return '<g class="cldn16"><rect x="180" y="96" width="260" height="78" rx="20" fill="' + tint18(w) + '" stroke="' + dk17(w) + '" stroke-width="6"/><g transform="translate(310 0)">' + lw17(w, tt9(w, 0, 151, 45, dk17(w), 800)) + "</g></g>"; }
  function BUILD18(key, en, zh, s, ok, okzh, no) {
    var ws = ["them", "our"], Q = [180, 402], slf = '<g transform="translate(360 135)">' + half18("selves", 1) + "</g>";
    return [key, en, zh, function () { st18(grp18(["Kim", "Mia"], { v: "wet", cx: 300, gap: 150, s: 1.02 }) + '<g id="slf">' + slf + "</g>", { its: ws.map(function (w, i) { return itm("w" + i, '<g transform="translate(' + Q[i] + ' 45)">' + half18(w) + "</g>"); }).join("") }); },
      { act9: "car", items: ["w0", "w1"], ans: 1, r: 85, at: [[205 - Q[0], 90], [205 - Q[1], 90]], hint: "Drag one half to <b>selves</b>, or tap it <small>把一半拖到 selves 旁边，也可以直接点</small>",
        good: function () { SFX.click(); later(function () { hide17(2); setG("slf", whole18("ourselves")); SFX.chime(); sparkle(310, 135, true); }, 260); return 1250; },
        bad: function () { SFX.click(); later(function () { $("w0").style.visibility = "hidden"; setG("slf", '<g class="shk9">' + whole18("themselves") + "</g>"); each18(null, function (i) { setA(i, "wetO"); }); SFX.buzz(); }, 260); return 900; },
        back: function () { $("w0").style.visibility = ""; setG("slf", slf); each18(null, function (i) { setA(i, "wet"); }); }, onOk: function () { top18(s, { tail: G18.X[0], len: 150 }); setG("slf", '<g transform="translate(0 6)"></g>'); each18(null, function (i) { setA(i, "dry", 1); hopA(i); }); back18(); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: [no, null] }];
  }
  /* ---------- the end: the tower of ducks, the party ---------- */
  function tower18() { return ["duck2", "duck", "duck3"].map(function (w, i) { return '<g transform="translate(' + [0, 0, 4][i] + " " + [0, -66, -128][i] + ") scale(" + [1, 0.95, 0.86][i] + ')"><g id="tw' + i + '">' + who18(w, {}) + "</g></g>"; }).join(""); }
  function end18(h, o) { o = o || {}; show(svg('<g id="wld">' + camp18({ g: 232, lake: 172 }) + '</g><g id="lan">' + row18(3) + '</g><g id="grp">' + (h || "") + "</g>" + mo(136, 324, 0.8) + prof(268, 324, 0.5) + '<g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false); }
  function party18() {
    function P(w, x, y, s, i) { return '<g transform="translate(' + x + " " + y + ')"><g class="jump16" style="animation-delay:' + -i * 0.13 + 's"><g transform="scale(' + s + ')">' + who18(w, { arm: "up" }) + "</g></g></g>"; }
    var A = ["Mom", "Kim", "Ben", "Mia", "Sam", "Dad"], B = ["dog", "cat", "cat2", "dog2"], D = ["duck", "duck2", "duck3"];
    show(svg(camp18({ g: 196, lake: 150 }) + [70, 300, 530].map(function (x, i) { return '<g transform="translate(' + x + ' 156) scale(.8)">' + lamp18("pl" + i, { lit: 1, col: SELF18[ORD18[i]] }) + "</g>"; }).join("") + A.map(function (w, i) { return P(w, [48, 134, 212, 388, 466, 552][i], 240, 0.86, i); }).join("") + fire18(300, 262, 1.25) + B.map(function (w, i) { return P(w, [116, 190, 408, 484][i], 288, 0.66, i + 6); }).join("") + D.map(function (w, i) { return P(w, [236, 300, 364][i], 326, 0.7, i + 10); }).join("") + mo(44, 324, 0.72) + prof(556, 324, 0.46) + '<g id="ui"></g><g id="fx"></g>')); board(false);
  }
  /* ---------- the picture on the start screen: it does not tell who is under the blanket ---------- */
  function hero18() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="92 0 500 330">' + camp18({ g: 240, lake: 176 }) + '<g transform="translate(362 268) scale(1.02)">' + lamp18("hl", { q: 1, col: SELF18.themselves }) + "</g>" + shape18(0, 498, 312, 1.1) + pot18(188, 320, 0.84) + fire18(294, 318, 0.62) + "</svg></svg>"; }

  /* ---------- the rest: shake like a wet dog ---------- */
  function REST18(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { st18(grp18(["dog"], { v: "wet", s: 1.9, cx: 300, tag: 0 }), {}); saveAt(scene + 1); SFX.chime(); atW(key, "shake", function () { setA(0, "shake"); SFX.whir(); }); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { setA(0, "", 1); SFX.bark(); return 700; } }];
  }
  // who speaks: t = Bolt, m = Mo, a = Kim (always the first one on the stage)
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "a" ? $("q0b") : null; }
  LW17 = /^(we|they|you|them|our|self|selves|ourselves|yourself|yourselves|themselves|himself|herself)$/;
