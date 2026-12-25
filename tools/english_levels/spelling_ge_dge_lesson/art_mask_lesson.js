  /* ===================== Who Is Behind the Mask?, the lesson: stages and tasks (friends, places and verbs come from mk/mask.js) ===================== */
  D22.past = D25.past; D22.day = D25.day;
  var Y26 = 30, F26 = "full", V26 = { have: "had", make: "made", say: "said", do: "did", see: "saw", take: "took", eat: "ate", go: "went" };
  /* ---------- Mo and Bolt, the detectives ---------- */
  function dcap26() { return '<path d="M-24 2 Q-24 -26 0 -28 Q24 -26 24 2Z" fill="#B98A4E"' + s19("#5A3410") + '/><path d="M-24 1 Q-42 4 -44 12 Q-20 12 0 4 Q20 12 44 12 Q42 4 24 1Z" fill="#8A5A20"' + s19("#5A3410") + '/><path d="M-12 -26 V2 M12 -26 V2 M-24 -10 H24"' + s19("#8A5A20", 2) + "/>"; }
  function moD26(x, y, s) { var h = mo(x, y, s), i = h.lastIndexOf("</g></g></g>"); return '<g id="moH">' + np23(h.slice(0, i) + gAt(0, -84, 0.74, dcap26()) + h.slice(i)) + "</g>"; }
  function boD26(x, y, s) { return np23(prof(x, y, s)); }
  function cast26() { return moD26(44, 322, 0.6) + boD26(558, 322, 0.5); }
  /* ---------- the stage ---------- f: full | photo | card (a postcard) | tv | board; pic: the scene in it */
  function fr26(f, pic, t) {
    if (f === "tv") return tv25('<g id="scr">' + pic + "</g>", "").replace(/<circle cx="(440|484|528)" cy="286"[^>]*>/g, "") + '<g id="tvl">' + tvl26(t) + "</g>";
    if (f === "photo") return pic + '<path d="M0 0 H600 V330 H0Z M14 14 V304 H586 V14Z" fill="#fff" fill-rule="evenodd"/><rect x="14" y="14" width="572" height="290" fill="none"' + s19("#7E93B8") + "/>";
    if (f === "card") return pic + '<path d="M0 0 H600 V330 H0Z M16 16 V314 H584 V16Z" fill="#FFF7DC" fill-rule="evenodd"/><rect x="16" y="16" width="568" height="298" fill="none"' + s19("#C98A1E") + '/><g transform="translate(546 266) rotate(6)"><rect x="-26" y="-32" width="52" height="64" fill="#fff"' + s19("#D6245A", 5) + "/>" + gAt(0, 2, 0.8, moon23(0, 0)) + "</g>";
    return pic;
  }
  function tvl26(t) { t = t || "YESTERDAY"; return '<rect x="146" y="178" width="' + (t.length * 13 + 16) + '" height="26" rx="4" fill="#0E1626"/>' + tt9(t, 154 + t.length * 6.5, 198, 20, t === "YESTERDAY" ? "#C9B6F5" : "#FFD84D", 800); }
  function st26(o) {
    o = o || {}; LM.sc = null; F26 = o.f || "full"; Y26 = F26 === "tv" ? 232 : F26 === "photo" || F26 === "card" ? 44 : 30;
    show(svg('<rect width="600" height="330" fill="#3E1D66"/><g id="wld">' + fr26(F26, o.pic || "", o.t) + '</g><g id="grp">' + (o.grp || "") + '</g><g id="act">' + (o.act || "") + '</g><g id="cst">' + (o.cast || "") + '</g><g id="ui">' + (o.ui || "") + '</g><g id="sb"></g><g id="its">' + (o.its || "") + '</g><g id="fx"></g>')); board(false);
  }
  /* sentences: ids s0, s1 ...; k: day | past | "" */
  function sen26(P, vi, k) { setG("sb", row22(P.map(function (t, i) { return [t, i === vi || i === 0 && /^(Every|Yesterday)/.test(t) ? k : "", "s" + i]; }), { y: Y26, fs: F26 === "tv" ? 26 : 30, max: F26 === "tv" ? 590 : F26 === "full" ? 586 : 550 })); }
  function litS26(key, P) { var m = {}; P.forEach(function (t, i) { m["s" + i] = t; }); light20(key, m); }
  function lab26(vi) { return lab22("s" + vi, "s" + vi, "past tense", "过去式"); }
  function pl26(id, t, x, y, k, fs) { var c = D25[k], w = w22(t, fs) + fs * 0.9; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><rect x="' + -w / 2 + '" y="' + -fs * 0.78 + '" width="' + w + '" height="' + fs * 1.56 + '" rx="' + fs * 0.4 + '" fill="' + c[2] + '"' + s19(c[1], 4.5) + "/>" + tt9(t, 0, fs * 0.35, fs, c[1], 800) + "</g>"; }
  // the pair: every day on the left, yesterday on the right
  var PY26 = 0;
  function pair26(v, one) { var tv = F26 === "tv", y = PY26 ? PY26 : tv ? 154 : F26 === "full" ? 104 : 118, x = tv ? 68 : F26 === "full" ? 62 : 76, f = tv ? 25 : 30; return pl26("pb", v, x, y, "day", f) + (one ? "" : pl26("pp", V26[v], 600 - x, y, "past", f)); }
  /* ---------- a verb every day; a verb yesterday ---------- */
  function DAY26(key, v, en, zh, f, pic, P, vi, more) { return [key, en, zh, function () { st26({ f: f, pic: pic, t: "EVERY DAY" }); setG("ui", pair26(v, 1)); sen26(P, vi, "day"); var m = { pb: v }; P.forEach(function (t, i) { m["s" + i] = t; }); light20(key, m); if (more) more(key); H9(key, 700); }]; }
  function past26(key, v, f, pic, P, vi, more) { PY26 = more && more.y || 0; st26({ f: f, pic: pic }); setG("ui", pair26(v)); sen26(P, vi, "past"); atW(key, V26[v], function () { add22(lab26(vi)); }, more && more.n || 1, 350); PY26 = 0; if (more && more.f) more.f(key); }
  function PAST26(key, v, en, zh, f, pic, P, vi, more) { return [key, en, zh, function () { past26(key, v, f, pic, P, vi, more); var m = { pp: V26[v] }; P.forEach(function (t, i) { m["s" + i] = t; }); light20(key, m); H9(key, 1100); }]; }
  // after "Have, had!" the scene of yesterday comes in
  function okP26(key, v, f, pic, P, vi, more) { return function () { var k = key + "ok"; atW(k, "yesterday", function () { past26(k, v, f, pic, P, vi, Object.assign({ n: 9 }, more || {})); add22(lab26(vi)); litL26(k, P); }, 1, -260); H9(k, 1300); }; }
  // light20 counts from the start of the line; here the row is new, so only what is still to come
  function litL26(key, P) { var t0 = wAt(key, "yesterday") - 260; P.forEach(function (t, i) { var w = t.toLowerCase().replace(/[^a-z ]/g, "").split(" ")[0], n = i === 2 && wAt(key, w, 2) ? 2 : 1, a = wAt(key, w, n) - t0; if (a < 0) a = 0; var b = i < P.length - 1 ? a + 480 : a + 900; later(function () { cls("s" + i, "glo20"); }, a); later(function () { cls("s" + i, "glo20", false); }, b); }); }
  /* ---------- 1. the morning hall: drag yesterday's costume onto the verb ---------- */
  function rack26() { return '<path d="M372 296 V88 H540 V296 M352 296 H392 M520 296 H560"' + s19("#5A3410", 9) + ' fill="none"/>'; }
  function COAT26(key, v, en, zh, ok, okzh, f, pic, P, vi) {
    return [key, en, zh, function () { st26({ pic: ball25({ day: 1, empty: 1 }), grp: rack26() + '<g id="vb">' + gAt(236, 294, 1.5, verb25(v, "day")) + "</g>", cast: moD26(44, 322, 0.6) + boD26(112, 324, 0.44), its: itm("k0", '<g transform="translate(456 104) scale(1.15)">' + cape25(V26[v], D25.past[0], D25.past[1]) + "</g>") }); atW(key, v, function () { SFX.pop(); }); },
      { act9: "car", items: ["k0"], ans: 0, r: 130, at: [[-220, 36]], hint: "Drag the costume onto the verb, or tap it <small>把衣服拖到动词上，也可以点一下</small>", good: function () { setG("its", ""); setG("vb", gAt(236, 294, 1.5, verb25(V26[v], "past"))); fx(poof20(236, 210, 1.9)); SFX.poof(); return 700; }, onOk: okP26(key, v, f, pic, P, vi), ok: [key + "ok", ok, okzh], nos: [null] }];
  }
  /* ---------- 2. the security room: rewind to yesterday ---------- */
  function rew26() { return '<g id="rwb" class="wig9"><rect x="222" y="232" width="156" height="66" rx="18" fill="' + D25.past[0] + '"' + s19("#0E1626", 5) + '/><path d="M262 250 V280 L240 265Z M286 250 V280 L264 265Z" fill="#fff"/>' + tt9("rewind", 332, 273, 23, "#fff", 800) + "</g>"; }
  function snow26() { var h = '<rect width="600" height="330" fill="#8FA4C4"/>', i; for (i = 0; i < 90; i++) h += '<rect class="stc26" style="animation-delay:-' + (i % 5) * 0.06 + 's" x="' + (i * 67) % 590 + '" y="' + (i * 41) % 325 + '" width="' + (20 + i % 4 * 14) + '" height="7" fill="' + ["#fff", "#22304A", "#C9D3E0"][i % 3] + '"/>'; return h; }
  function castTv26() { return moD26(52, 332, 0.52) + boD26(548, 332, 0.44); }
  function REW26(key, v, en, zh, ok, okzh, day, pic, P, vi, more) {
    return [key, en, zh, function () { st26({ f: "tv", pic: day, t: "EVERY DAY", act: rew26(), cast: castTv26() }); setG("ui", pair26(v, 1)); },
      { act9: "pull", sel: "rwb", hint: "Press rewind <small>按倒带键</small>", doit: function () { cls("rwb", "prs23"); SFX.click(); later(function () { setG("scr", snow26()); setG("tvl", ""); SFX.rewind(); }, 200); later(function () { setG("act", ""); setG("scr", pic); setG("tvl", tvl26()); setG("ui", pair26(v)); SFX.chime(); }, 1150); return 1500; }, onOk: function () { var k = key + "ok"; atW(k, "yesterday", function () { sen26(P, vi, "past"); add22(lab26(vi)); litL26(k, P); }, 1, -260); if (more) more(k); H9(k, 1300); }, ok: [key + "ok", ok, okzh] }];
  }
  /* ---------- 3. the photo studio and its darkroom ---------- */
  function blank26(w) { return '<rect width="600" height="330" fill="#5B6B86"/>' + tt9(w || "?", 300, 230, 190, "#8FA4C4", 800); }
  function SNAP26(key, v, en, zh, ok, okzh, pic, P, vi, more) {
    return [key, en, zh, function () { st26({ pic: studio25(), act: gAt(300, 302, 1, '<g id="kam26" class="wig9"><g>' + gAt(0, 0, 2.1, cam16(1)) + "</g></g>"), cast: cast26() }); setG("ui", pair26(v, 1)); },
      { act9: "pull", sel: "kam26", hint: "Press the camera <small>点相机</small>", doit: function () {
        cls("kam26", "wig9", false); SFX.click(); $("fx").insertAdjacentHTML("beforeend", '<rect id="flsh" width="600" height="330" fill="#fff"/>'); later(function () { rm("flsh"); put21("kam26", -165, 0, 450); $("grp").innerHTML = '<g id="phm" class="mv" style="transform:translate(140px,190px)">' + photo25("ph0", '<g class="dev26">' + pic + "</g>", "", 290) + "</g>"; later(function () { put21("phm", 412, 196, 700); SFX.whoosh(); }, 60); }, 180); later(function () { setG("ui", pair26(v)); SFX.chime(); }, 1500); return 2300; }, onOk: okP26(key, v, "photo", pic, P, vi, more), ok: [key + "ok", ok, okzh] }];
  }
  function dark26(h) { return '<rect width="600" height="330" fill="#5C1220"/><path d="M0 250 H600 V330 H0Z" fill="#2E0810"/><circle cx="300" cy="8" r="30" fill="#FF5A4A"' + s19("#2E0810", 5) + '/><path d="M-6 96 Q300 132 606 96" fill="none"' + s19("#F6C7B0", 5) + "/>" + (h || ""); }
  function peg26(x, y) { return '<path d="M' + (x - 6) + " " + (y - 14) + " h12 v30 h-12Z" + '" fill="#E8B36A"' + s19("#2E0810") + "/>"; }
  function tray26(x, c) { return '<path d="M' + (x - 62) + " 270 H" + (x + 62) + " L" + (x + 50) + " 312 H" + (x - 50) + 'Z" fill="' + c + '"' + s19("#1B0408", 4) + '/><ellipse cx="' + x + '" cy="273" rx="58" ry="8" fill="#BFE7FF"' + s19("#1B0408") + "/>"; }
  function HANG26(key, v, en, zh, ok, okzh, pic, P, vi) {
    return [key, en, zh, function () { st26({ pic: dark26(tray26(150, "#4FA3F0") + tray26(300, "#5CC48A") + peg26(400, 118)), its: itm("k0", '<g transform="translate(150 214)">' + photo25("ph0", '<g id="dvp">' + blank26() + "</g>", "", 190) + "</g>"), cast: moD26(552, 324, 0.62) }); setG("ui", pair26(v, 1)); },
      { act9: "car", items: ["k0"], ans: 0, r: 130, at: [[250, -22]], hint: "Drag the photo to the line, or tap it <small>把照片拖到绳子上，也可以点一下</small>", good: function () { $("ph0").classList.add("swg26"); setG("dvp", '<g class="dev26">' + pic + "</g>"); SFX.click(); later(function () { setG("ui", pair26(v)); SFX.chime(); }, 700); return 1900; }, onOk: okP26(key, v, "photo", pic, P, vi), ok: [key + "ok", ok, okzh], nos: [null] }];
  }
  /* ---------- 4. the kitchen at night ---------- */
  function kit26(h) { return '<rect width="600" height="330" fill="#6B5AA8"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<path d="M' + (i * 92 + 24) + ' 0 V250"' + s19("#5D4D98", 5) + "/>"; }).join("") + '<path d="M300 0 V26 M262 58 Q262 26 300 26 Q338 26 338 58Z" fill="#FFD84D"' + s19("#8A5A08", 5) + '/><rect x="60" y="82" width="110" height="92" rx="8" fill="#1B2257"' + s19("#fff", 7) + "/>" + gAt(130, 116, 0.6, moon23(0, 0)) + star24b(86, 108, 6) + star24b(94, 146, 5) + '<path d="M115 82 V174"' + s19("#fff", 5) + '/><path d="M0 250 H600 V330 H0Z" fill="#C98A45"/><path d="M0 250 H600"' + s19("#5A3410", 6) + '/><path d="M0 280 H600 M0 306 H600"' + s19("#B0733A", 3) + "/>" + (h || ""); }
  function fridge26() { return '<rect width="600" height="330" fill="#6B5AA8"/><rect x="66" y="-20" width="468" height="370" rx="26" fill="#DDF1FF"' + s19("#5B6B86", 7) + '/><path d="M66 196 H534"' + s19("#5B6B86", 7) + '/><path d="M96 222 V300 M96 90 V172"' + s19("#8FA4C4", 13) + "/>"; } // very near: the door of the fridge
  function MAG26(key, en, zh, ok, okzh, pic, P, vi, nos) {
    var q = { act9: "ord", B: [["e", ""], ["a", ""], ["t", ""]], right: [1, 2, 0], nos: nos, hint: "Tap the letters in order, or drag them <small>按顺序点字母，也可以拖上去</small>", ok: [key + "ok", ok, okzh] };
    q.why = function (o) { return { n: o[0] === 2 ? 0 : o[0] === 1 ? 1 : 2 }; };
    q.done22 = function () { setG("sb", '<g class="pop">' + pl26("wd", "ate", 300, 104, "past", 76) + "</g>"); };
    q.onOk = okP26(key, "eat", "full", pic, P, vi);
    return [key, en, zh, function () {
      st26({ pic: fridge26(), cast: "" }); var X = [200, 300, 400]; q.G = { X: X, y0: 116, y1: 254, fs: 46 }; setG("ui", X.map(function (x) { return '<rect x="' + (x - 44) + '" y="74" width="88" height="86" rx="16" fill="' + D25.past[2] + '"' + s19(D25.past[1], 5) + "/>"; }).join("") + gAt(300, 40, 0.62, mask25()));
      setG("sb", q.B.map(function (b, i) { return bl21("b" + i, b[0], X[i], 254, { fs: 46, w: 78 }); }).join(""));
    }, q];
  }
  function door26() { return '<rect x="300" y="78" width="132" height="190" fill="#2E1D5C"' + s19("#5A3410", 9) + '/><g id="drd"><rect x="302" y="80" width="128" height="186" rx="4" fill="#E5533D"' + s19("#5A3410", 5) + '/><rect x="320" y="98" width="92" height="66" rx="5" fill="none"' + s19("#8E2415", 5) + '/><rect x="320" y="182" width="92" height="66" rx="5" fill="none"' + s19("#8E2415", 5) + '/><circle cx="318" cy="174" r="8" fill="#FFD84D"' + s19("#5A3410") + "/></g>"; }
  function DOOR26(key, en, zh, ok, okzh, f, pic, P, vi) {
    return [key, en, zh, function () { st26({ pic: kit26(), act: '<g id="dor">' + door26() + '</g><g id="vb" class="mv" style="transform:translate(212px,292px)">' + gAt(0, 0, 1.15, verb25("go", "day")) + "</g>", cast: cast26() }); },
      { act9: "pull", sel: "dor", hint: "Open the door <small>点一下，打开门</small>", doit: function () {
        cls("drd", "opn26"); SFX.squeak(); later(function () { put21("vb", 366, 268, 600); }, 250); later(function () { cls("drd", "opn26", false); setG("vb", ""); SFX.stomp(); }, 1000); later(function () { fx(poof20(366, 190, 1.4)); SFX.poof(); cls("dor", "shk21"); }, 1450);
        later(function () { cls("dor", "shk21", false); cls("drd", "opn26"); setG("vb", gAt(0, 0, 1.15, verb25("went", "past"))); put21("vb", 226, 292, 700); SFX.chime(); }, 2000); return 2900; }, onOk: okP26(key, "go", f, pic, P, vi), ok: [key + "ok", ok, okzh] }];
  }
  /* ---------- tap the past tense verb ---------- */
  function TAP26(key, v, P, vi, X, f, pic, en, zh, ok, okzh) {
    return [key, en, zh, function () { st26({ f: f, pic: pic, cast: f === "tv" ? "" : "" }); sen26(P, vi, ""); },
      { act9: "car", tp: true, items: P.map(function (p, i) { return "s" + i; }), ans: vi, hint: "Tap a word <small>点一个词</small>", bad: function (i) { SFX.boing(); return shkc23("s" + i); }, good: function () { sen26(P, vi, "past"); setG("ui", pair26(v)); sparkle(R22.P["s" + vi].x, Y26, true); SFX.chime(); return 400; },
        onOk: function () { var m = { pb: v, pp: V26[v] }; m["s" + vi] = P[vi]; light20(key + "ok", m); add22(lab26(vi)); H9(key + "ok", 800); }, ok: [key + "ok", ok, okzh], nos: X.map(function (x) { return x && XWHY23[x]; }) }];
  }
  /* ---------- drag the right verb into the sentence ---------- W: the two verbs, k their colours; o.cx: where they wait */
  function WORD26(key, v, A, B, W, ans, f, pic, en, zh, ok, okzh, no, o) {
    o = o || {}; var X = o.cx || (f === "tv" ? [[200, 300], [400, 300]] : f === "full" ? [[82, 112], [518, 112]] : [[96, 126], [504, 126]]), kc = function (w) { return V26[w] ? "day" : "past"; };
    function row(t, k) { setG("sb", row22([[A, k && /^Yest/.test(A) ? "past" : "", "s0"], [t, k || "", "s1"], [B, "", "s2"]], { y: Y26, fs: f === "tv" ? 26 : 30, max: f === "full" ? 586 : 550 })); }
    return [key, en, zh, function () { st26({ f: o.st || f, pic: pic, cast: o.cast || "", ui: o.ui, its: [0, 1].map(function (i) { return itm("k" + i, pl26("kk" + i, W[i], X[i][0], X[i][1], "day", 32).replace(D25.day[2], "#fff").split(D25.day[1]).join("#1D3F8A")); }).join("") }); row(""); },
      { act9: "car", items: ["k0", "k1"], ans: ans, r: 100, at0: function () { return X.map(function (x) { return [R22.P.s1.x - x[0], Y26 - x[1]]; }); }, hint: "Drag a verb into the sentence, or tap it <small>把动词拖进句子，也可以点一下</small>",
        good: function (i) { setG("its", ""); row(W[i], "past"); if (!o.ui) setG("ui", pair26(v)); sparkle(R22.P.s1.x, Y26, true); SFX.click(); return 600; },
        bad: function (i) { $("k" + i).style.visibility = "hidden"; row(W[i], kc(W[i])); cls("s1", "shk21"); later(function () { cls("s1", "shk21", false); }, 500); return 900; },
        back: function (i) { $("k" + i).style.visibility = ""; row(""); },
        onOk: function () { light20(key + "ok", { s0: A, s1: W[ans], s2: B }); if (o.more) o.more(key + "ok"); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: ans ? [no, null] : [null, no] }];
  }
  /* ---------- tap everything: footprints, food ---------- its: [html], done(i) the new html */
  function ALL26(key, en, zh, scene0, L, done, hint, snd, ok, okzh, onOk) { return [key, en, zh, function () { scene0(); setG("its", L.map(function (h, i) { return itm("f" + i, h); }).join("")); }, { act9: "every", items: L.map(function (h, i) { return "f" + i; }), done: done, hint: hint, snd: snd, ok: [key + "ok", ok, okzh], onOk: onOk }]; }
  function everyTask26(q, cb) {
    var U = base21(q), left = q.items.length, off = {}; U.T.kind = "all"; U.T.items = q.items; U.T.need = q.items.map(function (x, i) { return i; });
    q.items.forEach(function (id, i) { var e = $(id); e.classList.add("grabT"); e.addEventListener("pointerdown", function (ev) { if (!U.ok() || off[i]) return; ev.preventDefault(); U.stop(); off[i] = 1; left--; e.firstChild.innerHTML = q.done(i, q.items.length - left); e.classList.remove("grabT"); SFX[q.snd](); if (!left) { U.lock(); later(function () { U.yes(cb); }, 600); } }); });
  }
  function act9Task(q, cb) { var a = q.act9; return a === "every" ? everyTask26(q, cb) : a === "look" ? lookTask23(q, cb) : a === "pull" ? pullTask(q, cb) : a === "ord" ? ordTask21(q, cb) : carTask(q, cb); }
  /* ---------- the guests: four cards ---------- */
  var SUS26 = ["bear", "duck", "Ben", "frog"], VX26 = [80, 227, 373, 520];
  function vote26(i, on) { var w = SUS26[i]; return '<g transform="translate(' + VX26[i] + ' 82)"><rect x="-68" y="-70" width="136" height="138" rx="17" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + gAt(w === "duck" ? -6 : 0, 34, w === "duck" ? 0.95 : 0.86, kill19(who22(w)(on ? "up" : "", ""))) + tt9(w, 0, 60, 26, K19, 800) + "</g>"; }
  function GUESS26(key, en, zh, pic, ok, okzh) { var o26 = !ok;
    return [key, en, zh, function () { st26({ pic: pic, cast: cast26(), grp: o26 ? gAt(300, 246, 1, '<g transform="rotate(-4)">' + photo25("", on26(ball25(), guest25({}), 1.3), "", 176) + "</g>") : "", its: [0, 1, 2, 3].map(function (i) { return itm("p" + i, vote26(i)); }).join("") }); SUS26.forEach(function (w, i) { if (wAt(key, w)) atW(key, w, function () { cls("p" + i, "wig9"); SFX.pop(); later(function () { cls("p" + i, "wig9", false); }, 700); }); }); },
      Object.assign({ act9: "car", tp: true, free: true, items: ["p0", "p1", "p2", "p3"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); [0, 1, 2, 3].forEach(function (j) { $("p" + j).firstChild.innerHTML = vote26(j, i === j); }); SFX.pop(); sparkle(VX26[i], 80, true); return ok ? 500 : 1200; } }, ok ? { onOk: function () { H9(key + "ok", 200); }, ok: [key + "ok", ok, okzh] } : {})];
  }
  function BACK26() {
    var f = function () { var g = gget19(), k = g === null ? "j4" : "j" + g; st26({ pic: ball25(), grp: gAt(300, 304, 1.25, coat25("Ben", "duck", { open: 1 })), act: g === null ? "" : '<g transform="translate(' + (g === 2 ? 0 : 0) + ' 0)">' + gAt(80 - VX26[g], 60, 1, vote26(g, g === 1 || g === 2)) + "</g>" }); if (g === 1 || g === 2) { SFX.cheer(); confetti7(); } else SFX.chime(); H9(k, 1000); };
    var s = XL13.j4.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null ? "j4" : "j" + g].concat([f]); }; return s;
  }
  /* ---------- the magnifying glass over a photo ---------- */
  function lens26(pic) { return '<clipPath id="lnp"><circle id="lnc" cx="130" cy="150" r="62"/></clipPath><g clip-path="url(#lnp)"><g id="lng">' + kill19(pic) + '</g></g><circle id="lnr" cx="130" cy="150" r="62" fill="none"' + s19(K19, 11) + "/>" + lkb23() + '<g id="lk" class="mv" style="transform:translate(130px,150px)">' + INV23(0, 0, 62) + '<path d="M46 46 L84 84"' + s19(K19, 22) + '/><path d="M54 54 L82 82"' + s19("#E5533D", 13) + "/></g>"; }
  /* ---------- scenes ---------- */
  function on26(p, h, s, o) { return (p.charAt(0) === "<" ? p : scene20(p, o)) + gAt(o && o.x || 300, 296, s || 1.45, h); }
  function two26(a, b, d) { return gAt(-(d || 52), 0, 1, a) + gAt(d || 52, 0, 1, b); }
  function home26(h, s) { return env23("home", 1, h, s || 1.4); }
  function rain26(h, s) { return scene20("garden").replace(/#BFE8FF/g, "#9DB4CC") .replace(/<circle[^>]*fill="#FFD84D"[^>]*>/, "") + gAt(170, 296, s || 1.4, h) + [60, 130, 200, 400, 470, 540, 95, 505].map(function (x, i) { return '<path class="rn26" style="animation-delay:-' + i * 0.17 + 's" d="M' + x + ' 100 l-6 22"' + s19("#2F6FD6", 5) + "/>"; }).join(""); }
  function school26(h) { return '<rect width="600" height="330" fill="#BFE8FF"/>' + gAt(96, 66, 0.7, sun23(0, 0)) + '<path d="M0 250 H600 V330 H0Z" fill="#8ED081"/><path d="M0 282 H600 V322 H0Z" fill="#E9CB94"' + s19("#B8914F") + '/><path d="M396 254 V150 H580 V254Z" fill="#F2A65A"' + s19("#7A3E10", 5) + '/><path d="M380 152 L488 92 L596 152Z" fill="#E5533D"' + s19("#8E2415", 5) + '/><path d="M466 254 V204 H510 V254Z" fill="#7A4A12"' + s19("#4A2A08", 4) + '/><g fill="#BFE8FF"' + s19("#7A3E10", 4) + '><rect x="414" y="186" width="36" height="32"/><rect x="528" y="186" width="36" height="32"/></g><rect x="432" y="158" width="112" height="24" rx="5" fill="#fff"' + s19("#7A3E10") + "/>" + tt9("SCHOOL", 488, 177, 19, K19, 800) + h; }
  function going26(w, x, y, s, o) { return gAt(x, y, s, '<g class="trv26">' + go25(w, Object.assign({ still: 1 }, o || {})) + "</g>"); }
  function birds26() { return [[0, 0], [70, -26], [128, 8]].map(function (p) { return gAt(368 + p[0], 146 + p[1], 0.9, '<g class="bob23">' + perf19("bird", {}) + "</g>"); }).join(""); }
  function hello26(a, b) { return two26(say25(a, "Hello!"), who22(b)("wave", ""), 70); }
  function pies26() { return scene20("kitchen") + gAt(166, 296, 1.15, mak25("bear", "pie")) + gAt(436, 296, 1.15, mak25("bear", "pie")); }
  function print26(i, on) { // two shoe prints and two orange prints of a bird
    var x = 150 + i * 104, y = i % 2 ? 268 : 292, c = on ? "#FFE98A" : i < 2 ? "#8A5A20" : "#FF9A3D", k = i < 2 ? "#5A3410" : "#A8480A";
    return INV23(x, y - 6, 46) + '<g transform="translate(' + x + " " + y + ') scale(1.35)">' + (i < 2 ? '<path d="M-24 0 Q-26 -13 -10 -12 H6 Q26 -14 27 0 Q26 13 8 11 H-12 Q-25 12 -24 0Z" fill="' + c + '"' + s19(k) + '/><path d="M-7 -11 V11"' + s19(k) + "/>" : '<path d="M-22 0 L20 -17 L15 -6 L28 0 L15 6 L20 17Z" fill="' + c + '"' + s19(k) + '/><path d="M-16 0 H20"' + s19(k, 2.4) + "/>") + "</g>" + (on ? '<g class="pop"><circle cx="' + x + '" cy="' + (y - 48) + '" r="21" fill="#fff"' + s19(K19, 4) + "/>" + tt9(on, x, y - 38, 29, K19, 800) + "</g>" : "");
  }
  function half26(k, on) { var x = k ? 392 : 208, h = k ? gAt(0, -20, 1.9, food25("corn")) : gAt(0, -16, 1.9, food25("pizza")); return INV23(x, 214, 60) + gAt(x, 246, 1, '<ellipse rx="66" ry="15" fill="#fff"' + s19("#7E93B8", 4) + "/>" + h + '<circle cx="' + (k ? 26 : 34) + '" cy="-46" r="15" fill="#6B5AA8"/><circle cx="' + (k ? 28 : 34) + '" cy="-26" r="13" fill="#6B5AA8"/><g fill="#FFD84D"' + s19("#A8691C", 1.6) + '><circle cx="-46" cy="4" r="4"/><circle cx="-30" cy="9" r="3"/><circle cx="48" cy="6" r="4"/></g>') + (on ? '<g class="pop">' + tick26(x + 54, 170) + "</g>" : ""); }
  function tick26(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="19" fill="#2EA866"' + s19("#fff", 4) + '/><path d="M' + (x - 8) + " " + y + ' l6 7 l11 -14" fill="none"' + s19("#fff", 5) + "/>"; }
  function gfood26() { return guest25({ feet: "four", arm: "up" }) + gAt(58, -172, 1, food25("pizza")) + '<ellipse cx="8" cy="-52" rx="19" ry="15" fill="#123F36"/><g class="pie19">' + gAt(26, -54, 0.95, food25("corn")) + "</g>" + '<g class="crm26" fill="#FFD84D"' + s19("#A8691C", 1.6) + '><circle cx="50" cy="-30" r="3.4"/><circle cx="62" cy="-22" r="3"/><circle cx="44" cy="-16" r="3"/></g>'; }
  /* ---------- the detectives' board ---------- */
  var BP26 = [];
  function board26(n) { var h = '<rect width="600" height="330" fill="#D9A55B"/><rect x="7" y="7" width="586" height="316" rx="8" fill="none"' + s19("#7A4A12", 14) + "/>", i, x; for (i = 0; i < 5; i++) { x = 100 + i * 100; h += '<path d="M' + x + " 268 L" + (i < 4 ? x + 100 + " 268" : "300 150") + '"' + s19("#C62839", 4) + "/>"; } for (i = 0; i < 5; i++) { x = 100 + i * 100; h += gAt(x, 280, 1, i < n ? photo25("", BP26[i], "", 72) : '<rect x="-43" y="-27" width="86" height="54" rx="4" fill="#fff"' + s19("#7A4A12", 4) + "/>" + tt9("?", 0, 14, 38, "#7E93B8", 800)) + '<circle cx="' + x + '" cy="254" r="7" fill="#E5533D"' + s19("#8E2415") + "/>"; } return h; }
  function pin26(n) { return photo25("phb", BP26[n], "", 280) + '<circle cy="-84" r="9" fill="#E5533D"' + s19("#8E2415") + "/>"; }
  function PIN26(n, key, v, A, B, W, ans, en, zh, ok, okzh, no) { return WORD26(key, v, A, B, W, ans, "full", board26(n), en, zh, ok, okzh, no, { cx: [[82, 160], [518, 160]], ui: " " + gAt(300, 154, 1, pin26(n)) }); }
  /* ---------- the rest: move like the guests ---------- */
  function mov26(k) {
    var w = ["bear", "frog", "duck"][k], h = k === 0 ? '<g class="wb25">' + who22("bear")("up", "o") + "</g>" : k === 1 ? '<g class="hjp22">' + who22("frog")("up", "") + "</g>" : '<g class="wb25">' + side23("duck") + "</g>";
    setG("grp", gAt(300, 300, 1.9, h)); (k === 0 ? SFX.stomp : k === 1 ? SFX.boing : SFX.quack)(); setG("ui", '<g class="pop"><rect x="130" y="8" width="340" height="60" rx="20" fill="#fff"' + s19(K19, 5) + "/>" + tt9(["Stomp like a bear!", "Jump like a frog!", "Walk like a duck!"][k], 300, 49, 35, K19, 800) + "</g>");
  }
  function REST26(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      st26({ pic: scene20("park") }); mov26(0); saveAt(scene + 1); var my = run; DONE21 = false;
      function f(k) { return function () { if (my === run && !DONE21 && window.__key === key) mov26(k); }; }
      ["bear", "frog", "duck"].forEach(function (w, i) { atW(key, w, f(i), 1, -500); });
      (function go(k, t) { later(function () { if (DONE21 || window.__key !== key) return; mov26(k); go((k + 1) % 3, 3600); }, t); })(0, (DUR[key] || 9000) + 1500);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE21 = true; mov26(2); setG("ui", ""); return 500; } }];
  }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : null; }
  function hero20() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="50 0 500 330">' + kill19(ball25() + gAt(300, 300, 1.42, guest25({})) + moD26(112, 324, 0.78) + boD26(498, 324, 0.62)) + "</svg></svg>"; }

  function umb9(x, y) { return gAt(x, y, 1, '<path d="M0 0 V-46" stroke="#5B3A1E" stroke-width="3.5"/><path d="M-36 -44 Q-32 -76 0 -76 Q32 -76 36 -44 q-9 -7 -18 0 q-9 -7 -18 0 q-9 -7 -18 0 q-9 -7 -18 0Z" fill="#7A4FD8" stroke="#4E2FA8" stroke-width="2.5"/>'); }
  function icecream9(x, y) { return gAt(x, y, 1, '<path d="M-8 0 L0 22 L8 0Z" fill="#E0A050" stroke="#A86F36" stroke-width="2"/><circle cy="-5" r="10" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2"/><circle cx="-3" cy="-16" r="7" fill="#fff" stroke="#C9D2DE" stroke-width="2"/>'); }
