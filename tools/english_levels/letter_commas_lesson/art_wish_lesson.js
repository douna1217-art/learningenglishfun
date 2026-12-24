  /* ===================== The Wish Machine, the lesson: stage, sentences and tasks (people, places and the machine come from wm/wish.js) ===================== */
  var Q20 = { kind: ["What kind?", "什么样的？"], where: ["Where?", "在哪里？"], when: ["When?", "什么时候？"] }, POS20 = {}, OUT20 = null;
  function ic20(k, s) { return '<g transform="scale(' + (s || 1) + ')">' + (k === "kind" ? brush20() : k === "where" ? pin20() : '<g transform="translate(-6 2)">' + moon20() + "</g>") + "</g>"; }
  /* ---------- a sentence on a white bar ---------- T: "words", ["words", "kind" | "where" | "when"], "?" (the gap), "+" (a place to try), "." ; o: x, y, w, fs, h */
  function sen20(T, o) {
    o = o || {}; var fs = o.fs || 32, W, L, i, mx = o.w || 572, x, h = "", n = 0, m = 0, y = o.y || 34;
    function wd(t) { return t === "?" ? 66 : t === "+" ? 46 : t === "." ? w14(".", fs) : typeof t === "string" ? w14(t, fs) : w14(t[0], fs) + fs * 0.92 + 18; }
    function gp(i) { return i === 0 || T[i] === "." ? (typeof T[i - 1] === "string" ? 1 : 5) : T[i] === "+" || T[i - 1] === "+" ? 5 : fs * 0.27; }
    for (;;) { L = T.map(wd); W = L.reduce(function (a, b, i) { return a + b + gp(i); }, 0); if (W + 34 <= mx) break; fs *= 0.97; }
    var H = fs * 1.62; x = (o.x || 300) - W / 2; POS20 = { fs: fs, plus: [] };
    h = '<rect x="' + (x - 17) + '" y="' + (y - H / 2) + '" width="' + (W + 34) + '" height="' + H + '" rx="16" fill="#fff"' + s19(K19, 4) + "/>";
    for (i = 0; i < T.length; i++) {
      x += gp(i); var t = T[i], w = L[i], c = x + w / 2, b = y + fs * 0.35;
      if (t === "?") { POS20.slot = [c, y]; h += '<g id="slt"><rect x="' + x + '" y="' + (y - fs * 0.62) + '" width="66" height="' + fs * 1.24 + '" rx="11" fill="#FFF1B8"' + s19("#E5A50A", 3) + "/>" + tt9("?", c, b + 1, fs * 1.02, "#D6321E", 800) + "</g>"; }
      else if (t === "+") { POS20.plus.push([c, y]); h += '<g id="g' + m++ + '" class="spt20"><rect x="' + (c - 27) + '" y="' + (y - 34) + '" width="54" height="78" fill="#fff" fill-opacity="0"/><circle cx="' + c + '" cy="' + y + '" r="17" fill="#FFD84D"' + s19("#A8620A", 3.5) + '/><path d="M' + (c - 7) + " " + y + " h14 M" + c + " " + (y - 7) + ' v14"' + s19("#A8620A", 4) + "/></g>"; }
      else if (typeof t === "string") h += '<g id="tx' + i + '">' + tt9(t, c, b, fs, K19, 700) + "</g>";
      else { var D = D20[t[1]]; POS20["dt" + n] = [c, y]; h += '<g id="dt' + n++ + '" class="dt20"><rect x="' + x + '" y="' + (y - fs * 0.66) + '" width="' + w + '" height="' + fs * 1.32 + '" rx="11" fill="' + D[2] + '"' + s19(D[1], 3) + '/><g transform="translate(' + (x + 7 + fs * 0.44) + " " + y + ')">' + ic20(t[1], fs / 76) + "</g>" + tt9(t[0], x + 11 + fs * 0.92 + (w - fs * 0.92 - 18) / 2, b, fs, K19, 700) + "</g>"; }
      x += w;
    }
    return h;
  }
  function top20(T, o) { setG("ui", sen20(T, o)); }
  /* ---------- the voice says these words: this part lights up ---------- m: { element id: words } */
  function light20(key, m, plus) {
    var W = (WB[key] || []).map(function (x) { return [x[0].toLowerCase().replace(/[^a-z]/g, ""), x[1]]; });
    Object.keys(m).forEach(function (id) {
      var P = m[id].toLowerCase().replace(/[^a-z ]/g, "").split(" "), i, j;
      for (i = 0; i + P.length <= W.length; i++) { for (j = 0; j < P.length && W[i + j][0] === P[j]; j++); if (j < P.length) continue; glow20(id, W[i][1] + (plus || 0) + 60, (W[i + j] ? W[i + j][1] : (DUR[key] || 3000) + 250) + (plus || 0)); }
    });
  }
  function glow20(id, a, b) { later(function () { cls(id, "glo20"); }, a); later(function () { cls(id, "glo20", false); }, b); }
  /* ---------- the stage ---------- p: the place (scene20 name, "party night", or a drawing); h: who is there */
  function place20(p) { if (p.charAt(0) === "<") return p; var a = p.split(" "); return scene20(a[0], { night: a[1] === "night" }); }
  function ring20(p, h, o) {
    o = o || {}; LM.sc = null; var ms = o.ms || 0.52, bs = o.bs || 0.46;
    show(svg('<rect width="600" height="330" fill="#BFE8FF"/><g id="wld">' + place20(p) + "</g>" + (o.mach ? gAt(o.cx || 66, 322, o.cs || 0.6, mach20("mc", {})) : "") + '<g id="grp"><g>' + (h || "") + "</g></g>" + (o.mo === 0 ? "" : mo(o.mx || 506, 326, ms)) + (o.bolt === 0 ? "" : prof(o.bx || 562, 324, bs)) + '<g id="act">' + (o.act || "") + '</g><g id="ui">' + (o.t ? sen20(o.t) : "") + '</g><g id="its">' + (o.its || "") + '</g><g id="fx"></g>')); board(false);
  }
  SFX.poof = function () { SFX.whoosh(); SFX.pop(); };
  function poofs20(L) { (L || [[300, 240, 1.6]]).forEach(function (q) { fx(poof20(q[0], q[1], q[2] || 1.4)); }); SFX.poof(); }
  // the machine works, then the wish is there
  function pic20(p, h, L, quiet) { if (p) setG("wld", place20(p)); setG("grp", "<g>" + h + "</g>"); if (!quiet) poofs20(L); }
  function hic20() { machFace20("mc", "oops"); cls("mcM", "shk20"); SFX.hic(); setG("act", say9(118, 178, "Hic!")); later(function () { machFace20("mc", ""); setG("act", ""); }, 1300); }
  function lab20(k, y, x) { var c = D20[k], q = Q20[k]; return '<g class="cldn16"><rect x="' + ((x || 300) - 112) + '" y="' + (y || 70) + '" width="224" height="66" rx="16" fill="' + c[2] + '"' + s19(c[1], 4.5) + '/><g transform="translate(' + ((x || 300) - 80) + " " + ((y || 70) + 33) + ')">' + ic20(k, 0.78) + "</g>" + tt9(q[0], (x || 300) + 18, (y || 70) + 31, 27, K19, 800) + tt9(q[1], (x || 300) + 18, (y || 70) + 56, 20, K19, 700) + "</g>"; }
  function term20(t, zh, x, y, w, c) { return '<g class="cldn16"><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="64" rx="16" fill="#fff"' + s19(c || "#1D3F8A", 4.5) + "/>" + tt9(t, x, y + 31, 27, c || "#1D3F8A", 800) + tt9(zh, x, y + 55, 20, K19, 700) + "</g>"; }
  function card20(t, x, y, fs) { var w = Math.max(w14(t, fs) + 34, 92), h = fs * 1.72; return '<rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff"' + s19("#2F5FB8", 4.5) + "/>" + tt9(t, x, y + fs * 0.35, fs, K19, 700); }
  /* ---------- people, pets and things ---------- */
  var F20 = { pink: ["#FF9CC4", "#A81F52", "#FFE1EE"] };
  function at20(x, h, s, y) { return gAt(x, y || 316, s || 1.2, h); }
  function house20(x, y, s) { return gAt(x, y, s || 1, '<rect x="-44" y="-62" width="88" height="62" fill="#FFF3DD"' + s19("#8A5A20", 4) + '/><path d="M-58 -58 L0 -112 L58 -58Z" fill="#E5533D"' + s19("#8E2415", 4) + '/><rect x="-14" y="-38" width="26" height="38" rx="4" fill="#A9714B"' + s19("#5A3410") + '/><rect x="22" y="-46" width="16" height="16" fill="#BFE8FF"' + s19("#8A5A20") + '/><rect x="-37" y="-46" width="16" height="16" fill="#BFE8FF"' + s19("#8A5A20") + "/>"); }
  function run20(h) { return '<path d="M-74 -62 h-30 M-70 -36 h-42 M-74 -10 h-28"' + s19("#fff", 6) + '/><g class="run20">' + h + "</g>"; }
  function jump20(h) { return '<g class="jmp19">' + h + "</g>"; }
  function slp20(o) { o.face = "sleep"; return '<g class="slp19">' + pup20(o) + "</g>" + zz19(34, -96); }
  function play20(o) { o.arm = "up"; return '<g class="sng19">' + pup20(o) + '</g><g class="jmp19">' + gAt(0, -128, 1, ball19(16)) + "</g>"; }
  function bark20(o) { return '<g class="sng19">' + pup20(o) + "</g>" + '<g transform="translate(74 -104)">' + say9(0, 0, "Woof!") + "</g>"; }
  // Mia at her table; hot: steam
  function eat20(hot) { return at20(272, who17("Mia", {}), 1.3, 312) + '<rect x="176" y="258" width="250" height="16" rx="6" fill="#C98A4A"' + s19("#5A3410", 4) + '/><path d="M196 276 V322 M406 276 V322"' + s19("#5A3410", 12) + "/>" + gAt(352, 260, 1.25, soup19(hot ? 1 : undefined)) + '<g class="spo20"><path d="M330 214 L300 206"' + s19("#5B6B86", 6) + '/><ellipse cx="296" cy="205" rx="10" ry="6" fill="#AAB4C6"' + s19("#5B6B86", 3) + "/></g>"; }
  function frogY20(o, x, y, s) { return at20(x || 300, jump20(frog20(o || {})), s || 1.35, y || 312); }
  function pool20(o) { return at20(300, '<g class="sng19">' + gAt(0, 4, 1, frog20(o)) + "</g>" + gAt(0, 14, 1, pool19(170)), 1.35, 300); }
  function pondS20(o) { return at20(330, '<g class="sng19">' + frog20(o) + "</g>", 1.35, 282) + wav20(330, 280); }
  function wav20(x, y) { return '<path d="M' + (x - 64) + " " + (y - 6) + " q16 -11 32 0 t32 0 t32 0 t32 0 Q" + (x + 50) + " " + (y + 22) + " " + x + " " + (y + 22) + " Q" + (x - 50) + " " + (y + 22) + " " + (x - 64) + " " + (y - 6) + 'Z" fill="#6DC1F5"/><path d="M' + (x - 64) + " " + (y - 6) + ' q16 -11 32 0 t32 0 t32 0 t32 0" fill="none"' + s19("#1D6FB0", 3.5) + "/>"; }
  function bird20() { return at20(300, bird16({ v: 0, stand: 1 }), 2.1, 256) + note19(388, 168, "#8C5BD9", 1.3) + note19(424, 206, "#E5533D", 1.1); }
  function dawn20() { return scene20("garden").replace("#BFE8FF", "#FFD9B0").replace(/<circle cx="528"[^>]*>/, '<g class="rise20"><circle cx="440" cy="158" r="44" fill="#FFB52E"' + s19("#D9720A", 5) + '/><path d="M440 98 V82 M392 116 L380 104 M488 116 L500 104 M376 158 H360 M504 158 H520"' + s19("#F28A1C", 7) + "/></g>"); }
  // the boy with his book; bed: he sits in the bed
  function boy20(s, bed) { return bed ? at20(452, who17("Ben", {}), 0.8, 262) + at20(470, bedF20(), 1, 300) + at20(450, book20(), 0.8, 228) : at20(262, who17("Ben", {}) + gAt(0, -38, 1, book20()), s); }
  /* ---------- the box and its card ---------- n: details that can be read; its: the cream can be wiped */
  var C20 = [["tiny", "kind"], ["to the party", "where"], ["at night", "when"]];
  function wish20(n, y) {
    var fs = 25, a = w14("A", fs), Y = [y || 34, (y || 34) + 42], g = fs * 0.27, w = C20.map(function (c) { return w14(c[0], fs) + fs * 0.92 + 18; }), d = w14("dragon comes", fs), W1 = a + g + w[0] + g + d, W2 = w[1] + g + w[2] + 8, B = Math.max(W1, W2) + 40, X = [300 - W1 / 2 + a + g, 300 - W2 / 2, 300 - W2 / 2 + w[1] + g], h, i;
    h = '<g id="wc"><rect x="' + (300 - B / 2) + '" y="' + (Y[0] - 25) + '" width="' + B + '" height="92" rx="16" fill="#fff"' + s19(K19, 4.5) + "/>" + tt9("A", 300 - W1 / 2 + a / 2, Y[0] + 9, fs) + tt9("dragon comes", X[0] + w[0] + g + d / 2, Y[0] + 9, fs) + tt9(".", 300 + W2 / 2, Y[1] + 9, fs) + "</g>";
    for (i = 0; i < 3; i++) { var yy = Y[i ? 1 : 0]; h += '<g id="wd' + i + '" class="dt20" ' + (i < n ? "" : 'visibility="hidden"') + '><rect x="' + X[i] + '" y="' + (yy - 17) + '" width="' + w[i] + '" height="34" rx="10" fill="' + D20[C20[i][1]][2] + '"' + s19(D20[C20[i][1]][1], 3) + '/><g transform="translate(' + (X[i] + 18) + " " + yy + ')">' + ic20(C20[i][1], 0.33) + "</g>" + tt9(C20[i][0], X[i] + 11 + fs * 0.92 + (w[i] - fs * 0.92 - 18) / 2, yy + 9, fs) + "</g>"; }
    for (i = n; i < 3; i++) h += '<g id="cr' + i + '"><g>' + cream20("cm" + i, X[i] + w[i] / 2 + (i ? 0 : 2), Y[i ? 1 : 0], w[i] - (i ? 2 : 8)) + "</g></g>";
    return h;
  }
  function box20(o, x, s, y) { o = o || {}; return gAt(x || 300, y || 318, s || 1.25, boxL20("bx", o)); }
  function boxL20(id, o) {
    var h = wbox20(id, { smoke: o.smoke, lock: o.lock });
    if (o.paw) h = h.replace(/<\/g><\/g>$/, '<g id="' + id + 'P"><g class="paw20"><path d="M30 -108 V-84 H58 V-108Z" fill="#8C5BD9"' + s19("#43208A", 3.5) + '/>' + [32, 44, 56].map(function (x) { return '<path d="M' + (x - 4) + ' -72 L' + x + ' -62 L' + (x + 4) + ' -72Z" fill="#FFF3DD"' + s19("#43208A", 2.4) + '/><circle cx="' + x + '" cy="-78" r="8.500" fill="#8C5BD9"' + s19("#43208A", 3) + "/>"; }).join("") + '<path d="M32 -106 V-82 H56 V-106Z" fill="#8C5BD9"/></g></g></g></g>');
    h = h.replace('<rect x="-68" y="-104" width="136" height="104"', '<path d="M-66 -104 L-54 -122 H54 L66 -104Z" fill="#8A0F4B"' + s19("#8A0F4B", 5) + '/><rect x="-68" y="-104" width="136" height="104"'); if (o.open) h = h.replace('class="lid20"', 'visibility="hidden"');
    return h;
  }
  function shake20(on) { cls("bxB", "shk20", on !== false); }
  function WIPE20(key, en, zh, n, ok, okzh, then) {
    return [key, en, zh, function () { ring20("party", box20({ paw: n > 0 }), { its: wish20(n), mx: 80, ms: 0.9, bx: 512, bs: 0.72 }); shake20(); },
      { act9: "pull", sel: "cr" + n, hint: "Wipe off the cream: tap it <small>点一下奶油，把它擦掉</small>", doit: function () { $("wd" + n).setAttribute("visibility", "visible"); cls("cm" + n, "on"); SFX.splat(); later(function () { rm("cr" + n); SFX.chime(); sparkle(n === 0 ? 270 : n === 1 ? 250 : 380, n ? 76 : 34, true); }, 620); return 900; }, onOk: function () { var m = {}; m["wd" + n] = C20[n][0]; light20(key + "ok", m); if (then) then(); H9(key + "ok", 900); }, ok: [key + "ok", ok, okzh] }];
  }
  /* ---------- the votes ---------- */
  function mask20(i) { return i ? '<circle r="38" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><circle cx="-13" cy="-8" r="6" fill="#1E2A4A"/><circle cx="13" cy="-8" r="6" fill="#1E2A4A"/><path d="M-19 9 Q0 32 19 9Z" fill="#8E2415"' + s19(K19) + '/><circle cx="-26" cy="6" r="6" fill="#FF9CA8"/><circle cx="26" cy="6" r="6" fill="#FF9CA8"/>' : '<circle r="38" fill="#FF8A5B"' + s19("#8E2415", 4) + '/><path d="M-23 -20 L-5 -11 M23 -20 L5 -11"' + s19(K19, 5) + '/><circle cx="-13" cy="-5" r="5.500" fill="#1E2A4A"/><circle cx="13" cy="-5" r="5.500" fill="#1E2A4A"/><path d="M-23 11 H23 L19 25 L12 13 L6 27 L0 13 L-6 27 L-12 13 L-19 25Z" fill="#fff"' + s19(K19) + "/>"; }
  function vote20(i, on) { var x = i ? 498 : 102; return '<rect x="' + (x - 74) + '" y="112" width="148" height="142" rx="18" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + gAt(x, 166, 1.05, mask20(i)) + tt9(["scary", "friendly"][i], x, 240, 29, K19, 800); }
  function VOTE20(key, en, zh, n, ok, okzh) {
    return [key, en, zh, function () { var g = gget19(); if (!n) g = null; ring20("party", box20({ paw: n > 0 }, 300, 1.15), { its: "<g pointer-events=\"none\">" + wish20(n) + "</g>" + itm("p0", vote20(0, g === 0)) + itm("p1", vote20(1, g === 1)), mx: 40, bx: 562 }); shake20(); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); [0, 1].forEach(function (j) { $("p" + j).firstChild.innerHTML = vote20(j, i === j); }); SFX.pop(); sparkle(i ? 498 : 102, 170, true); return ok ? 500 : 1300; }, onOk: function () { H9(key + "ok", 300); }, ok: ok ? [key + "ok", ok, okzh] : null }];
  }
  var WHY20 = null, X20 = [106, 300, 494], Y20 = ["to see the stars", "to light candles", "to sleep"];
  function why20(i, on) { var x = X20[i], a = i === 0 ? stars20().replace(/<circle cx="5[^>]*>/g, "") : ""; return '<rect x="' + (x - 88) + '" y="112" width="176" height="132" rx="18" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + '/><svg x="' + (x - 78) + '" y="122" width="156" height="84" viewBox="0 0 156 84"><rect width="156" height="84" rx="10" fill="' + (i === 1 ? "#FFE9F1" : "#27306B") + '"/>' + (i === 0 ? '<g transform="translate(4 -4) scale(.3)">' + "" + "</g>" + [[26, 24], [60, 50], [92, 20], [126, 46], [38, 66], [104, 68]].map(function (p) { return '<path transform="translate(' + p[0] + " " + p[1] + ') scale(1.5)" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z" fill="#FFE98A"/>'; }).join("") : i === 1 ? gAt(78, 80, 0.78, cake20(1)) : gAt(76, 80, 0.7, bed20() + bedF20()) + '<g transform="translate(58 34)">' + tt9("Z", 0, 0, 22, "#FFE98A", 800) + tt9("z", 17, -8, 17, "#FFE98A", 800) + "</g>") + "</svg>" + tt9(Y20[i], x, 232, 21, K19, 700); }
  /* ---------- one detail goes into the sentence ----------
     d = { t0, t1: the sentence before and after, t2: [after wrong pick i; null: the machine hiccups and throws it out], s0, s1, s2: [place, drawing, poofs], tap: the child taps (does not drag), wish: Mia's picture } */
  function wishP20(p, h, vb, up) { return '<g transform="translate(0 ' + (up ? -114 : 0) + ')"><rect x="410" y="126" width="180" height="126" rx="14" fill="#fff"' + s19("#D6247A", 5) + '/><svg x="419" y="135" width="162" height="88" viewBox="' + (vb || "145 144 320 174") + '" preserveAspectRatio="xMidYMid slice">' + place20(p) + h + "</svg>" + tt9("Mia’s wish", 500, 244, 19, "#8A0F4B", 800) + "</g>"; }
  function ASK20(key, en, zh, d, ws, ans, ok, okzh, nos) {
    var n = ws.length, C = n === 1 ? [[300, 106]] : n === 2 ? [[200, 106], [400, 106]] : [[118, 100], [300, 100], [482, 100]], fs = 28;
    ws.forEach(function (w, i) { return w; });
    function P(s, q) { pic20(s[0], s[1], s[2], q); }
    return [key, en, zh, function () {
      ring20(d.s0[0], d.s0[1], { mach: d.mach !== 0, t: d.t0, mo: d.mo, bolt: d.bolt, act: d.wish || "", bs: d.wish ? 0.4 : 0, its: ws.map(function (w, i) { return itm("w" + i, card20(w, C[i][0], C[i][1], fs)); }).join("") }); if (d.on) d.on(); if (!d.tap && n > 1) return;
    },
      { act9: "car", tp: !!d.tap, items: ws.map(function (w, i) { return "w" + i; }), ans: ans, r: 80, at0: d.tap ? null : function () { sen20(d.t0); var s = POS20.slot; return ws.map(function (w, i) { return [s[0] - C[i][0], s[1] - C[i][1]]; }); },
        hint: d.tap ? "Tap the right detail <small>点正确的细节</small>" : n === 1 ? "Drag it to the red <b>?</b>, or tap it <small>拖到红色的问号上，也可以直接点</small>" : "Drag the right detail to the red <b>?</b>, or tap it <small>把正确的细节拖到红色的问号上，也可以直接点</small>",
        good: function () { ws.forEach(function (w, i) { $("w" + i).style.visibility = "hidden"; }); top20(d.t1); SFX.click(); machFace20("mc", "work"); SFX.whir(); later(function () { machFace20("mc", ""); P(d.s1); SFX.chime(); if (d.sfx) d.sfx(); }, 650); return 1300; },
        bad: function (i) {
          if (!d.t2[i]) { hic20(); later(function () { var e = $("w" + i); e.style.transition = "transform 420ms ease-out"; e.style.transform = "translate(0px,0px)"; SFX.boing(); }, 260); return 500; }
          $("w" + i).style.visibility = "hidden"; top20(d.t2[i]); machFace20("mc", "work"); light20(key + "no" + i, { dt0: ws[i] }, 900); later(function () { P(d.s2[i]); machFace20("mc", ""); }, 450); return 900; },
        back: function (i) { if (!d.t2[i]) return; $("w" + i).style.visibility = ""; top20(d.t0); P(d.s0, 1); },
        onOk: function () { var m = {}, k = 0; d.t1.forEach(function (t) { if (typeof t !== "string") m["dt" + k++] = t[0]; }); light20(key + "ok", m); if (d.onOk) d.onOk(); H9(key + "ok", d.hold == null ? 900 : d.hold); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- one word, and more than one place to put it: drag it, or tap a place ---------- d = { t0 (with "+"), w: [word, kind], need, t1, s0, s1 } */
  function SPOT20(key, en, zh, d, ok, okzh, nos) {
    return [key, en, zh, function () { ring20(d.s0[0], d.s0[1], { mach: 1, its: '<g id="sb"></g><g id="cmg"></g>' }); setG("ui", ""); setG("sb", sen20(d.t0)); },
      { act9: "spot", d: d, key: key, hint: "Drag <b>" + d.w[0] + "</b> to a <b>+</b>, or tap a <b>+</b> <small>把 " + d.w[0] + " 拖到一个加号上，也可以直接点加号</small>",
        good: function () { setG("sb", ""); setG("cmg", ""); top20(d.t1); SFX.click(); machFace20("mc", "work"); SFX.whir(); later(function () { machFace20("mc", ""); pic20(d.s1[0], d.s1[1], d.s1[2]); SFX.chime(); }, 650); return 1300; },
        onOk: function () { var m = {}, k = 0; d.t1.forEach(function (t) { if (typeof t !== "string") m["dt" + k++] = t[0]; }); light20(key + "ok", m); H9(key + "ok", 900); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  function spotTask20(q, cb) {
    var my = run, busy = false, re = false, d = q.d, off = {}, B = [300, 112], N, T;
    sen20(d.t0); N = POS20.plus; T = window.__t = { kind: "spot", ready: true, ids: N.map(function (x, i) { return i; }), need: [d.need] };
    setG("cmg", '<g id="cmd" class="mvT grabT wig9" style="transform:translate(0px,0px)"><g>' + card20(d.w[0], B[0], B[1], 29) + "</g></g>");
    function hint() { chEl.innerHTML = '<div class="taphint">👆 ' + q.hint + "</div>"; } hint();
    function to(i) { return [N[i][0] - B[0], N[i][1] - B[1]]; }
    function mv(x, y, ms) { var e = $("cmd"); e.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; e.style.transform = "translate(" + x + "px," + y + "px)"; }
    function put(i, near) {
      if (re) { re = false; player.pause(); LITK = ""; if (player.onended) player.onended(); }
      busy = true; T.ready = false; chEl.innerHTML = ""; $("cmd").classList.remove("wig9"); var p = to(i); mv(p[0], p[1], near ? 140 : 420);
      later(function () {
        if (i === d.need) { SFX.ding(); finish9(q, my, q.good(), cb); return; }
        hic20(); later(function () { mv(0, 0, 420); SFX.boing(); }, 240); var no = q.nos[i]; caption(no[1], no[2]);
        wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; off[i] = 1; $("g" + i).classList.add("offT"); wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; $("cmd").classList.add("wig9"); hint(); re = true; say(q.ask[0], function () { re = false; }); }, 400); }); }, 600);
      }, near ? 170 : 440);
    }
    N.forEach(function (x, i) { var g = $("g" + i); g.classList.add("grabT"); g.addEventListener("pointerdown", function (ev) { if (busy || paused || off[i] || my !== run) return; ev.preventDefault(); put(i, false); }); });
    $("cmd").addEventListener("pointerdown", function (ev) {
      if (busy || paused || my !== run) return; ev.preventDefault(); var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0; $("cmd").classList.remove("wig9");
      function m2(m) { dx = (m.clientX - sx) * k; dy = (m.clientY - sy) * k; mv(dx, dy, 0); }
      function up() { document.removeEventListener("pointermove", m2); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (my !== run || busy) return; var b = -1, bd = 66; N.forEach(function (x, i) { if (off[i]) return; var p = to(i), z = Math.sqrt((dx - p[0]) * (dx - p[0]) + (dy - p[1]) * (dy - p[1])); if (z < bd) { bd = z; b = i; } }); if (b >= 0) put(b, true); else { mv(0, 0, 300); if (Math.abs(dx) + Math.abs(dy) > 7) SFX.whoosh(); $("cmd").classList.add("wig9"); } }
      document.addEventListener("pointermove", m2); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  function act9Task(q, cb) { return q.act9 === "pull" ? pullTask(q, cb) : q.act9 === "spot" ? spotTask20(q, cb) : carTask(q, cb); }
  /* ---------- the lever: three pulls, three dogs ---------- */
  function LEVER20(key, en, zh, i, ok, okzh) {
    var D = [at20(300, pup20({ arm: "wave", stripes: 1 }), 1.25), at20(300, pup20({ c: "P", arm: "wave" }), 1.25), at20(290, pup20({ arm: "wave", c: "B" }), 2.3, 326)], before = i ? D[i - 1] : "";
    return [key, en, zh, function () { ring20("party", house20(432, 262) + '<g id="dg">' + before + "</g>", { mach: 1, cs: 0.74, cx: 76, t: ["A dog comes to the party", "."] }); setG("its", '<g id="lv"><circle cx="132" cy="210" r="44" fill="#fff" fill-opacity="0"/></g>'); setG("act", '<g id="arr20">' + arrowDn(133, 184) + "</g>"); },
      { act9: "pull", sel: "lv", hint: "Pull the lever: tap it <small>点一下拉杆</small>", doit: function () { setG("act", ""); pull20("mc"); SFX.press(); later(function () { machFace20("mc", "work"); SFX.whir(); }, 300); later(function () { pull20("mc", false); machFace20("mc", ""); setG("dg", D[i]); poofs20([i === 2 ? [290, 210, 2.6] : [300, 250, 1.7]]); if (i === 2) { SFX.stomp(); cls("wld", "boom19"); } else SFX.boing(); }, 1050); return 1500; }, onOk: function () { H9(key + "ok", i === 2 ? 900 : 350); }, ok: [key + "ok", ok, okzh] }];
  }
  /* ---------- the rest: be a frog ---------- */
  var DONE20 = false;
  function fro20(k) {
    if (k === 2) { setG("wld", scene20("pond")); setG("grp", "<g>" + at20(330, jump20(frog20({ arm: "up" })), 1.5, 292) + wav20(330, 292) + "</g>"); SFX.splash(); }
    else { setG("wld", scene20("garden")); setG("grp", "<g>" + at20(300, '<g class="sng19">' + frog20({ arm: k ? "up" : "" }) + "</g>", k ? 2.5 : 0.5, 318) + "</g>"); (k ? SFX.stomp : SFX.squeak)(); }
    setG("ui", '<g class="pop"><rect x="110" y="8" width="380" height="62" rx="20" fill="#fff"' + s19(K19, 5) + "/>" + tt9(["Be a tiny frog!", "Be a huge frog!", "Jump in the pond!"][k], 300, 51, 36, K19, 800) + "</g>");
  }
  function REST20(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      ring20("garden", at20(300, frog20({ arm: "wave" }), 1.4)); saveAt(scene + 1); var my = run; DONE20 = false;
      function f(k) { return function () { if (my === run && !DONE20 && window.__key === key) fro20(k); }; }
      atW(key, "tiny", f(0), 1, -300); atW(key, "huge", f(1), 1, -300); atW(key, "jump", f(2), 1, -100);
      (function go(k, t) { later(function () { if (DONE20 || window.__key !== key) return; fro20(k); go((k + 1) % 3, 3600); }, t); })(0, (DUR[key] || 9000) + 1800);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE20 = true; fro20(2); setG("ui", ""); return 500; } }];
  }
  /* ---------- the quiz with three pictures ---------- */
  var PX20 = [104, 300, 496];
  function pict20(i, p, h, st) { return '<rect x="' + (PX20[i] - 92) + '" y="84" width="184" height="142" rx="14" fill="#fff"' + s19(st || K19, st ? 7 : 5) + '/><svg x="' + (PX20[i] - 84) + '" y="92" width="168" height="126" viewBox="110 74 340 255">' + place20(p) + h + "</svg>"; }
  /* ---------- the night of the party ---------- o: open, lit, dragon */
  function cakeN20(lit) { return '<g id="ck">' + at20(392, cake20(lit), 1.05, 318) + '<rect x="326" y="206" width="132" height="120" fill="#fff" fill-opacity="0"/></g>'; }
  function drg20(x, y, o) { return '<g id="drg" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="drgi">' + dr20(o) + "</g></g>"; }
  function dr20(o) { o = o || {}; o.fly = 1; return gAt(0, 0, 0.56, drag20(o).replace('class="fly19"', o.fire ? "" : 'class="hov20"')); }
  var NB20 = { mx: 48, ms: 0.62, bx: 560, bs: 0.52 };
  function night20(o, z) { ring20("party night", box20({ smoke: o.open ? 0 : 1, lock: o.open ? 0 : 1, paw: o.open ? 0 : 1, open: o.open }, 176, 1.05) + at20(494, who17("Mia", { arm: o.arm || "" }), 1.15) + cakeN20(o.lit) + (o.dr ? drg20(o.dr[0], o.dr[1], {}) : ""), NB20); }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : null; }
  /* ---------- the picture on the start screen ---------- */
  function hero20() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="50 0 500 330">' + scene20("party") + gAt(166, 312, 1.02, kill19(mach20("h", {}))) + gAt(346, 314, 1.25, '<g class="shk20">' + kill19(wbox20("hb", {})) + "</g>") + kill19(mo(252, 326, 0.84)) + kill19(prof(486, 322, 0.86)) + "</svg></svg>"; }
