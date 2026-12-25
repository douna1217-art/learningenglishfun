  /* ===================== The Frozen Circus, the lesson: stage, sentence pieces and tasks (performers and props come from fc/circus.js) ===================== */
  function gAt(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + h + "</g>"; }
  LW17 = /^$/; // here whole halves light up, not single words
  function wid19(t, fs) { return w14(t, fs) + (t === "?" ? 34 : 30); }
  function kill19(h) { return h.replace(/ id="[^"]*"/g, ""); }
  // Bolt the ringmaster and Mo the detective
  function boltL19(x, y, s) { return prof(x, y, s).replace(/<\/g><\/g>$/, hat19(0, -148, 1.75) + "</g></g>"); }
  function moL19(x, y, s) { return mo(x, y, s).replace(/<\/g><\/g><\/g>$/, '<g transform="translate(-48 -48) scale(.68)">' + glass19() + "</g></g></g></g>"); }
  /* ---------- a sentence: two pieces that fit; the piece that is missing is white with a red ? ---------- a, b: words or "?"; o.na, o.nb: this piece has no colour (yet) */
  var SW19 = 560;
  function geo19(a, b, o) { var fs = o.fs || 31, wa, wb, g = o.gap || 0; for (;;) { wa = Math.max(wid19(a, fs), 74); wb = Math.max(wid19(b, fs), 74); if (wa + wb + g <= (o.w || SW19)) break; fs *= 0.97; } var L = (o.x || 300) - (wa + wb + g) / 2; return { fs: fs, a: L + wa / 2, b: L + wa + g + wb / 2, wa: wa, wb: wb }; }
  function sen19(a, b, o) { o = o || {}; var g = geo19(a, b, o), y = o.y || 35, id = o.id || "pr"; return half19(id + "a", a, g.a, y, g.fs, a === "?" || o.na ? "" : "who", "l") + half19(id + "b", b, g.b, y, g.fs, b === "?" || o.nb ? "" : "what", "r"); }
  function top19(a, b, o) { setG("ui", sen19(a, b, o)); }
  /* ---------- the voice says a half: this half lights up ---------- m: { element id: words } ; plus: the voice starts later */
  function light19(key, m, plus) {
    var W = (WB[key] || []).map(function (x) { return [x[0].toLowerCase().replace(/[^a-z]/g, ""), x[1]]; });
    Object.keys(m).forEach(function (id) {
      var P = m[id].toLowerCase().replace(/[^a-z ]/g, "").split(" "), i, j;
      for (i = 0; i + P.length <= W.length; i++) { for (j = 0; j < P.length && W[i + j][0] === P[j]; j++); if (j < P.length) continue; glow19(id, W[i][1] + (plus || 0) + 60, (W[i + j] ? W[i + j][1] : DUR[key] + 250) + (plus || 0)); }
    });
  }
  function glow19(id, t0, t1) { later(function () { cls(id, "glo19"); }, t0); later(function () { cls(id, "glo19", false); }, t1); }
  /* ---------- the stage ---------- h: who is there; o.bg, o.its, o.ui, o.mo / o.bolt 0: not here */
  var STEP19 = 0;
  function ring19(h, o) {
    o = o || {}; STEP19++; LM.sc = null;
    show(svg('<rect width="600" height="330" fill="#F0B070"/><g id="wld">' + (o.bg || circus19()) + '</g><g id="grp">' + h + "</g>" + (o.mo === 0 ? "" : moL19(o.mx || 46, o.my || 324, o.ms || 0.66)) + (o.bolt === 0 ? "" : boltL19(o.bx || 556, 324, o.bs || 0.52)) + '<g id="act"></g><g id="ui">' + (o.ui || "") + '</g><g id="its">' + (o.its || "") + '</g><g id="fx"></g>')); board(false);
  }
  function at19(x, h, s, y) { return gAt(x, y || 316, s || 1.3, h); }
  function toot19(v) { var c = ac(); if (!c) return; [0, 0.32].forEach(function (d) { var t = c.currentTime + d, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(330, t); o.frequency.linearRampToValueAtTime(d ? 620 : 470, t + 0.2); f.type = "lowpass"; f.frequency.value = 1500; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.02, v || 0.25, 0.26); o.start(t); o.stop(t + 0.32); }); }
  function iceUp19(id) { cls(id, "shk9", false); void ($(id) || document.body).getBoundingClientRect(); cls(id, "shk9"); SFX.buzz(); }
  /* ---------- clues ---------- n of them on Mo's cards */
  function clue19(k) { return k === 0 ? foot19(-17, 8, -14) + foot19(20, -2, 10) : k === 1 ? peanut19(-9, -9, -20) + peanut19(9, 13, 16) : say9(0, 2, "Toot!").replace('class="pop"', ""); }
  function clues19(n, y) { return [0, 1, 2].slice(0, n).map(function (i) { return gAt(300 + (i - (n - 1) / 2) * 124, y || 66, 1, '<rect x="-54" y="-44" width="108" height="88" rx="16" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>' + clue19(i)); }).join(""); }
  /* ---------- the task: put the right piece in ----------
     d = { a, b (one of them "?"), full: [a, b] with the period, s0 picture before, s1 picture when it is right, s2: [picture after wrong piece i], sfx, bg, mo, bolt } */
  function PUT19(key, en, zh, d, ws, ans, ok, okzh, nos) {
    var n = ws.length, who = d.a === "?", G, P, C = n === 1 ? [[300, 104]] : n === 2 ? [[156, 104], [444, 104]] : [[156, 98], [444, 98], [300, 151]];
    function lay() { G = geo19(d.a, d.b, {}); P = [who ? G.a : G.b, 35]; }
    function pic(h) { setG("grp", '<g id="pf"><g>' + h + "</g></g>"); }
    return [key, en, zh, function () {
      ring19("", { bg: d.park ? parkB19() : null, mo: d.mo, bolt: d.bolt, its: ws.map(function (w, i) { var fs = 28; while (wid19(w, fs) > 276) fs *= 0.97; return itm("w" + i, half19("wp" + i, w, C[i][0], C[i][1], fs, "", who ? "l" : "r")); }).join("") }); pic(d.s0); top19(d.a, d.b); light19(key, who ? { prb: d.b } : { pra: d.a });
    },
      { act9: "car", items: ws.map(function (w, i) { return "w" + i; }), ans: ans, r: 80, at0: function () { lay(); return ws.map(function (w, i) { return [P[0] - C[i][0], P[1] - C[i][1]]; }); },
        near: function (i, dx, dy) { return Math.abs(C[i][0] + dx - 300) < 110 && C[i][1] + dy > 190; },
        hint: n === 1 ? "Drag the piece to the red <b>?</b>, or tap it <small>把拼块拖到红色的问号上，也可以直接点</small>" : "Drag the right piece to the red <b>?</b>, or tap it <small>把正确的拼块拖到红色的问号上，也可以直接点</small>",
        good: function () { ws.forEach(function (w, i) { $("w" + i).style.visibility = "hidden"; }); top19(d.full[0], d.full[1]); SFX.click(); SFX.chime(); pic(d.s1); cls("pf", "cldn16"); if (d.sfx) d.sfx(); sparkle(300, 180, true); return 750; },
        bad: function (i) { $("w" + i).style.visibility = "hidden"; top19(who ? ws[i] : d.a, who ? d.b : ws[i], who ? { na: 1 } : { nb: 1 }); pic(d.s2[i]); iceUp19("pf"); var m = {}; m[who ? "pra" : "prb"] = ws[i]; m[who ? "prb" : "pra"] = who ? d.b : d.a; light19(key + "no" + i, m, 700); return 700; },
        back: function (i) { SFX.whoosh(); setG("fx", sneez19(600, 60, -1, 1)); later(function () { setG("fx", ""); }, 700); $("w" + i).style.visibility = ""; top19(d.a, d.b); pic(d.s0); },
        onOk: function () { light19(key + "ok", { pra: d.full[0], prb: d.full[1] }); if (d.onOk) d.onOk(); H9(key + "ok", 800); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- signs over little curtains ---------- G: [{ t: words on the sign, h: what is behind, full: with the period }] */
  function wrap19(t, fs, w) { var L = [""]; t.split(" ").forEach(function (x) { var k = L.length - 1, y = L[k] ? L[k] + " " + x : x; if (L[k] && w14(y, fs) > w) L.push(x); else L[k] = y; }); return L; }
  function col19(n) { return n === 2 ? { X: [158, 442], w: 262, fs: 29, c: 216 } : { X: [103, 300, 497], w: 188, fs: 25, c: 156 }; }
  function sign19(t, x, C, good, H) { var L = wrap19(t, C.fs, C.w - 22), lh = C.fs * 1.16; return '<rect x="' + (x - C.w / 2) + '" y="6" width="' + C.w + '" height="' + H + '" rx="16" fill="#fff" stroke="' + (good ? "#1F8F55" : "#1E2A4A") + '" stroke-width="' + (good ? 6 : 4) + '"/>' + L.map(function (l, i) { return tt9(l, x, 6 + H / 2 + (i - (L.length - 1) / 2) * lh + C.fs * 0.35, C.fs, K19, 700); }).join(""); }
  function cur19L(G, it) {
    var n = G.length, C = col19(n), H = Math.max.apply(null, G.map(function (g) { return wrap19(g.t, C.fs, C.w - 22).length; })) * C.fs * 1.16 + 16, y = H + 26;
    return G.map(function (g, i) { var x = C.X[i], h = '<g id="sg' + i + '">' + sign19(g.t, x, C, 0, H) + '</g><rect x="' + (x - C.c / 2) + '" y="' + y + '" width="' + C.c + '" height="' + (318 - y) + '" fill="' + (g.bg ? "#CDEBFF" : "#FFF3DD") + '" stroke="#7A4A1C" stroke-width="4"/>' + (g.bg ? park19(x, y, C.c) : "") + '<g id="in' + i + '"></g>' + curt19("cu" + i, x, y, C.c, 318 - y); return it ? itm("p" + i, h) : "<g>" + h + "</g>"; }).join("");
  }
  function see19(G, i, on) { var C = col19(G.length); setG("in" + i, on === false ? "" : "<g>" + gAt(C.X[i], 312, G[i].s || 1.12, G[i].h) + "</g>"); open19("cu" + i, on); if (on !== false) SFX.whoosh(); }
  function ok19(G, i) { var C = col19(G.length), H = +$("sg" + i).querySelector("rect").getAttribute("height"); setG("sg" + i, sign19(G[i].full, C.X[i], C, 1, H)); }
  function PICK19(key, en, zh, G, ans, ok, okzh, nos, sfx) {
    return [key, en, zh, function () { ring19("", { mo: 0, bolt: 0, its: cur19L(G, 1) }); },
      { act9: "car", tp: true, items: G.map(function (g, i) { return "p" + i; }), ans: ans, hint: "Tap a sign or its curtain <small>点一块牌子或它的幕布</small>", good: function (i) { see19(G, i); ok19(G, i); if (sfx) sfx(); later(function () { SFX.chime(); sparkle(col19(G.length).X[i], 200, true); }, 700); return 1000; }, bad: function (i) { see19(G, i); later(function () { if ($("in" + i)) iceUp19("in" + i); }, 600); return 1000; }, back: function (i) { see19(G, i, false); }, onOk: function () { light19(key + "ok", {}); H9(key + "ok", 800); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  // frozen, but the colour that the sentence names can still be seen
  function iceC19(w) { return ice19(w).replace('"cold19"', '"cold19 brn19"') + (w === "clown" ? '<g transform="translate(0 -4)"><path d="M0 -146 L-15 -115 H15Z" fill="#2F6FD6" stroke="#1D3F8A" stroke-width="3" stroke-linejoin="round"/><circle cy="-147" r="6" fill="#FFD84D" stroke="#A8620A" stroke-width="2"/></g>' : ""); }
  /* ---------- the park, the shadows ---------- */
  function park19(x, y, w) { var a = x - w / 2 + 2; w -= 4; return '<rect x="' + a + '" y="262" width="' + w + '" height="54" fill="#7CC97A"/><path d="M' + (a + 26) + ' 268 V214" stroke="#7A4A1C" stroke-width="12"/><circle cx="' + (a + 30) + '" cy="194" r="25" fill="#3E9B57" stroke="#1F6B3A" stroke-width="4"/>' + (w > 280 ? '<path d="M' + (a + w - 26) + ' 268 V204" stroke="#7A4A1C" stroke-width="14"/><circle cx="' + (a + w - 34) + '" cy="180" r="33" fill="#3E9B57" stroke="#1F6B3A" stroke-width="4"/>' : ""); }
  function parkB19() { return circus19() + '<rect x="98" y="134" width="404" height="184" fill="#CDEBFF" stroke="#7A4A1C" stroke-width="6"/>' + park19(300, 130, 398); }
  function birds19(o) { return '<g class="' + (o ? "" : "fly19") + '">' + gAt(-42, -96, 1.05, bird16({ v: 0 })) + "</g>" + '<g class="' + (o ? "" : "fly19") + '" style="animation-delay:-.45s">' + gAt(36, -50, 1.05, bird16({ v: 1 })) + "</g>"; }
  function giraffe19() { return '<path d="M-26 0 V-46 Q-30 -62 -12 -64 H10 L22 -124 L16 -140 L20 -142 L27 -132 L34 -142 L38 -140 L35 -130 L58 -118 Q60 -108 46 -108 L38 -108 L30 -50 V0 H20 V-34 H-14 V0Z M-26 -56 L-40 -30 L-34 -28 L-22 -46Z"/>'; }
  function whoS19(i) { return i === 0 ? gAt(-8, 0, 0.98, giraffe19()) : i === 1 ? gAt(-14, -4, 1.12, perf19("eleph", { trunk: "out" })) : gAt(-6, -4, 1.45, duck18({})); }
  var X4 = [112, 300, 488];
  function scr19(i, on, col) { return '<rect x="' + (X4[i] - 78) + '" y="64" width="156" height="152" rx="14" fill="' + (on ? "#FFE98A" : "#fff") + '" stroke="' + (on ? "#E5533D" : "#1E2A4A") + '" stroke-width="' + (on ? 7 : 5) + '"/><g class="' + (col ? "" : "shad19") + '">' + gAt(X4[i], 208, 0.93, whoS19(i)) + "</g>"; }
  function gset19(i) { try { localStorage.setItem("lef-guess-" + LEVEL_ID, i); } catch (e) {} GUESS19 = i; }
  var GUESS19 = null;
  function gget19() { if (GUESS19 !== null) return GUESS19; try { var g = localStorage.getItem("lef-guess-" + LEVEL_ID); return g === null ? null : +g; } catch (e) { return null; } }
  /* ---------- the rest: freeze dance ---------- */
  function frz19(on) {
    var W = [["monkey", 130], ["Kim", 245], ["lion", 355], ["seal", 470]]; setG("grp", W.map(function (w) { return at19(w[1], act19(w[0], "dance", { stop: !on }), 1.12, 300); }).join(""));
    setG("ui", '<g class="pop"><rect x="180" y="8" width="240" height="66" rx="20" fill="' + (on ? "#DDF7E8" : "#CDEBFF") + '" stroke="' + (on ? "#1F8F55" : "#1D4F8F") + '" stroke-width="5"/>' + tt9(on ? "Dance!" : "Freeze!", 300, 54, 40, K19, 800) + "</g>"); if (on) SFX.tune(); else SFX.ding();
  }
  function REST19(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      ring19("", {}); saveAt(scene + 1); var my = STEP19; frz19(true); cls("grp", "st19", true);
      [["dance", 1, 1], ["freeze", 2, 0], ["dance", 2, 1], ["freeze", 3, 0]].forEach(function (c) { atW(key, c[0], function () { if (my === STEP19 && !DONE19) frz19(!!c[2]); }, c[1]); });
      DONE19 = false; (function go(on, t) { later(function () { if (my !== STEP19 || DONE19) return; frz19(on); go(!on, on ? 4200 : 2600); }, t); })(true, DUR[key] + 1800);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE19 = true; frz19(true); return 700; } }];
  }
  var DONE19 = false;
  /* ---------- the picture on the start screen ---------- */
  function hero19() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="50 0 500 330">' + circus19() + at19(208, ice19("clown", { pie0: 1 }), 1.35) + at19(362, act19("lion", "jump", { hid: 1 }), 1.2) + kill19(moL19(104, 322, 0.94)) + kill19(boltL19(484, 322, 0.86)) + "</svg></svg>"; }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "a" ? $("eli") : null; }
