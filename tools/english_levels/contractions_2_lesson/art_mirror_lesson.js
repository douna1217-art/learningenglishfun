  /* ===================== The Boomerang Fun House, the lesson: stage, tasks and lights (people, mirrors and props come from cr/mirror.js) ===================== */
  var S17 = { Kim: 1.45, Mia: 1.45, Ben: 1.45, Mom: 1.33, Dad: 1.33, cat: 1.5, dog: 1.5 }, GOLD17 = ["#D9A441", "#8A5A20"], GREY17 = ["#8A97AD", "#4A5878"];
  var TINT17 = { myself: "#FFD6CF", yourself: "#FFE6B0", himself: "#CFE0FF", herself: "#FAD0EA", itself: "#C9F0DA" };
  function dk17(w) { return SELF17[w] ? SELF17[w][1] : K17; }
  function pet17(w) { return w === "cat" || w === "dog"; }
  /* ---------- a word that lights up when the voice says it ---------- */
  function lw17(w, h) { return '<g data-sg="' + w.toLowerCase().replace(/[^a-z]/g, "") + '"><g class="sgi">' + h + "</g></g>"; }
  function pl17(t, x, y, fs, c) { fs = fs || 26; var wd = Math.max(fs * 1.7, w14(t, fs) + fs); return '<g transform="translate(' + x + " " + y + ')">' + lw17(t, '<rect x="' + -wd / 2 + '" y="' + -fs * 0.78 + '" width="' + wd + '" height="' + fs * 1.56 + '" rx="' + fs * 0.42 + '" fill="#fff" stroke="' + (c || dk17(t)) + '" stroke-width="4"/>' + tt9(t, 0, fs * 0.35, fs, SELF17[t] ? dk17(t) : K17, 800)) + "</g>"; }
  // a sentence at the top; o.tail: x of the one who says it
  function strip17(t, o) {
    o = o || {}; var fs = o.fs || 33, W = t.split(" "), g = fs * 0.36, L = W.map(function (w) { return w14(w, fs) * (SELF17[w.toLowerCase().replace(/[^a-z]/g, "")] ? 1.05 : 1); }), n = L.reduce(function (a, b) { return a + b; }, 0) + g * (W.length - 1), cx = o.tail ? Math.min(300, Math.max(n / 2 + 34, o.tail + n / 2 - 14)) : 300, x = cx - n / 2, ty = o.len || 98, h = "";
    W.forEach(function (w, i) { var k = w.toLowerCase().replace(/[^a-z]/g, ""); h += '<g transform="translate(' + (x + L[i] / 2) + ' 0)">' + lw17(w, tt9(w, 0, 51, fs, SELF17[k] ? dk17(k) : /^(her|him)$/.test(k) ? "#C2400E" : K17, SELF17[k] ? 800 : 700)) + "</g>"; x += L[i] + g; });
    return '<g class="pop">' + (o.tail ? '<path d="M' + (o.tail - 13) + " 66 L" + o.tail + " " + ty + " L" + (o.tail + 15) + ' 66Z" fill="#fff" stroke="' + K17 + '" stroke-width="4" stroke-linejoin="round"/>' : "") + '<rect x="' + (cx - n / 2 - 24) + '" y="9" width="' + (n + 48) + '" height="61" rx="20" fill="#fff" stroke="' + K17 + '" stroke-width="4"/>' + (o.tail ? '<path d="M' + (o.tail - 11) + " 64 h24 v6 h-24Z" + '" fill="#fff"/>' : "") + h + "</g>";
  }
  function top17(t, o) { setG("ui", strip17(t, o)); }
  // I -> myself, with the Chinese
  function pair17(a, b) { var c = SELF17[b]; return '<g class="pop"><rect x="70" y="7" width="460" height="72" rx="20" fill="' + TINT17[b] + '" stroke="' + c[1] + '" stroke-width="5"/>' + pl17(a, 128, 43, 32, c[1]) + '<path d="M176 43 H212 M200 31 L214 43 L200 55" stroke="' + c[1] + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + pl17(b, 316, 43, 34) + tt9(c[2], 466, 53, 28, "#1E2A4A", 800) + "</g>"; }
  /* ---------- somebody does something to himself: see, wash, dry, brush, lick, shake ---------- done = afterwards */
  function act17(w, v, done) {
    var p = pet17(w), o = {}, q = "", hx = p ? (w === "cat" ? 34 : 6) : 31, hy = p ? (w === "cat" ? -58 : -50) : -92, a = ""; if (w === "Mom" || w === "Dad") { hx *= 1.12; hy *= 1.12; }
    function pr(k, s, r) { return '<g transform="translate(' + hx + " " + hy + ") scale(" + s + ") rotate(" + (r || 0) + ')"><g class="rub17">' + prop17(k) + "</g></g>"; }
    if (v === "boom") return who17(w, { arm: done ? "" : "wave" });
    if (v === "wash") { o = { foam: 1, arm: "wave" }; if (!done) q = pr("sponge", 0.72); else o.arm = "up"; }
    else if (v === "dry") { o = { wet: !done, arm: done ? "up" : "wave" }; if (!done) q = pr("towel", 0.8, 8); }
    else if (v === "brush") { o = { mess: !done, arm: done ? "up" : "wave" }; if (!done) q = pr("brush", 0.82, -14); }
    else if (v === "shake") { o = { wet: !done }; if (!done) { a = "shiv17"; q = '<g class="spr17">' + [[-54, -70], [-62, -34], [66, -72], [72, -38], [8, -100], [-26, -92], [40, -98]].map(function (z) { return drop17(z[0], z[1], 1.2); }).join("") + "</g>"; } }
    else if (v === "lick") { o = { face: "silly" }; q = '<g class="lick17"><path d="M20 -16 Q34 -34 16 -42" stroke="#8A4B0C" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M20 -16 Q34 -34 16 -42" stroke="#F7A23B" stroke-width="11" fill="none" stroke-linecap="round"/></g>'; }
    return '<g class="' + a + '">' + who17(w, o) + q + "</g>";
  }
  function on17(w, x, h, s, y) { return '<g transform="translate(' + x + " " + (y || 300) + ") scale(" + (s || S17[w]) + ')">' + h + "</g>"; }
  /* ---------- the big mirror on the stage ----------
     o: x, word (on its plate) or none = "?", w (who is in the glass), v / done (what they do), lit, dark, col, tag (name in the glass) */
  function mir17(o) {
    var x = o.x || 412, g = o.w || !o.dark, s = (pet17(o.w) ? 1.12 : o.w === "Mom" || o.w === "Dad" ? 1.08 : 1.18) * (o.tag ? 0.9 : 1), inn = g ? '<rect width="130" height="156" fill="#DDF5FF"/><path d="M13 62 L52 10 M13 100 L74 14" stroke="#fff" stroke-width="7" stroke-linecap="round"/>' : "";
    if (o.w) inn += '<g transform="translate(65 149) scale(' + -s + " " + s + ')">' + (o.o ? who17(o.w, o.o) : act17(o.w, o.v || "see", o.done)) + "</g>";
    return '<g transform="translate(' + x + ' 306)"><g class="' + (o.sh ? "shiv17" : "") + '">' + mirror17(o.id || "mm", { w: 130, h: 156, col: o.col || SELF17[o.word] || GOLD17, lit: o.lit, "in": inn }) + (o.word ? pl17(o.word, 0, -4, 27) : '<g id="hole"><rect x="-52" y="-24" width="104" height="40" rx="11" fill="#fff" stroke="#8A5A20" stroke-width="4"/>' + tt9("?", 0, 7, 32, "#5B6B86", 800) + "</g>") + (o.tag ? name17(o.tag, 0, -164) : "") + "</g></g>";
  }
  function setM(o) { setG("mir", mir17(o)); }
  /* ---------- the arrow that comes back ---------- */
  function loop17(x, w, y) { w = w || 46; y = y || 0; var d = "M" + (x + w) + " " + (232 + y) + " C" + (x + w + 52) + " " + (232 + y) + " " + (x + w + 44) + " " + (106 + y) + " " + x + " " + (106 + y) + " C" + (x - w - 44) + " " + (106 + y) + " " + (x - w - 54) + " " + (216 + y) + " " + (x - w - 10) + " " + (228 + y);
    return '<g class="lp17"><path pathLength="1" d="' + d + '" stroke="#8E4A0A" stroke-width="16" fill="none" stroke-linecap="round"/><path pathLength="1" d="' + d + '" stroke="#FFB931" stroke-width="9" fill="none" stroke-linecap="round"/></g><path class="hd17" d="M' + (x - w - 20) + " " + (208 + y) + " L" + (x - w + 12) + " " + (232 + y) + " L" + (x - w - 26) + " " + (246 + y) + 'Z" fill="#FFB931" stroke="#8E4A0A" stroke-width="4" stroke-linejoin="round"/>'; }
  function back17(x, w) { setG("act", loop17(x, w)); SFX.whoosh(); }
  /* ---------- the stage ---------- o.big: Bolt stands near on the left and talks; o.mo / o.bolt 0: not there */
  function st17(h, o) {
    o = o || {}; LM.sc = null; if (typeof h !== "string") h = "";
    show(svg('<g id="wld">' + house17({ g: 226 }) + '</g><g id="mir">' + (o.mir ? mir17(o.mir) : "") + '</g><g id="grp">' + h + "</g>" + (o.mo === 0 ? "" : mo(o.big ? 562 : 42, 322, 0.6)) + (o.bolt === 0 ? "" : o.big ? prof(66, 318, 0.76) : prof(562, 322, 0.46)) + '<g id="its">' + (o.its || "") + '</g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  // one actor in front of the mirror; #actr holds the drawing
  function actor17(w, v, o) { o = o || {}; var x = o.x || 205; return '<g transform="translate(' + x + ' 300)"><g id="' + (w === "Mia" ? "mia" : "act1") + '"><g id="hp17"><g id="actr" transform="scale(' + S17[w] + ')">' + act17(w, v) + "</g></g></g></g>" + (o.tag === 0 ? "" : name17(w, x, 316)); }
  function hp17(on) { var e = $("hp17"); if (e) e.setAttribute("class", on === false ? "" : "hopr"); }
  var SN17 = { wash: "splash", dry: "whir", brush: "squeak", lick: "tap", shake: "whir", see: "pop" };
  // an example: the actor, the mirror does the same, the sentence on top. word = the reflexive pronoun
  function EX(key, en, zh, w, v, word, o) {
    o = o || {}; var x = o.big ? 222 : 205; return [key, en, zh, function () {
      st17(actor17(w, v, { x: x, tag: o.tag }), { big: o.big, mir: { word: word, w: w, v: v } }); top17(o.t || plain(en), { tail: o.say ? x : o.big ? 78 : 0, len: o.big ? 150 : 0 }); SFX[SN17[v]]();
      atW(key, word, function () { back17(x, pet17(w) ? 56 : 46); });
      later(function () { if (v === "see") hp17(); else { setG("actr", act17(w, v, 1)); setM({ word: word, w: w, v: v, done: 1 }); if (v !== "lick") sparkle(x, 200, true); } SFX.chime(); }, DUR[key] + 150); H9(key, 1500);
    }];
  }
  /* ---------- the choices: big word plates ---------- */
  function btn17(id, w, i, n) { var x = n === 2 ? [202, 410][i] : [106, 300, 494][i]; return itm(id, '<g transform="translate(' + x + ' 45)"><rect x="-90" y="-35" width="180" height="70" rx="19" fill="' + (TINT17[w] || ["#FFE08A", "#CDE7FF"][i]) + '" stroke="' + (SELF17[w] ? dk17(w) : ["#A86400", "#1D4F8F"][i]) + '" stroke-width="5"/>' + tt9(w, 0, 12, 35, "#1E2A4A", 800) + "</g>"); }
  function bx17(i, n) { return [n === 2 ? [202, 410][i] : [106, 300, 494][i], 45]; }
  function hide17(n) { for (var i = 0; i < n; i++) $("w" + i).style.visibility = "hidden"; }
  /* ---------- put the right word on the mirror ----------
     d = { w, v, big, say, with: another person who listens }, sil[i] = who comes into the glass when word i is wrong (null: only water) */
  function WORD(key, en, zh, d, ws, ans, ok, okzh, nos, sil) {
    var n = ws.length, x = d.x || (d.big ? 222 : 205);
    return [key, en, zh, function () { st17(actor17(d.w, d.v, { x: x, tag: d.tag }) + (d.more || ""), { big: d.big, mo: d.mo, mir: { dark: 1 }, its: ws.map(function (w, i) { return btn17("w" + i, w, i, n); }).join("") }); SFX[SN17[d.v]](); },
      { act9: "car", items: ws.map(function (w, i) { return "w" + i; }), ans: ans, r: 130, at: ws.map(function (w, i) { var b = bx17(i, n); return [412 - b[0], 286 - b[1]]; }), hint: "Drag the right word to the mirror, or tap it <small>把正确的单词拖到镜子上，也可以直接点</small>",
        good: function (i) { hide17(n); setM({ word: ws[i], w: d.w, v: d.v, lit: 1 }); SFX.chime(); sparkle(412, 170, true); back17(x, pet17(d.w) ? 56 : 46); return 900; },
        bad: function (i) { $("w" + i).style.visibility = "hidden"; setM({ word: ws[i], w: sil[i] || "", tag: sil[i] || "", dark: !sil[i], sh: 1 }); later(function () { SFX.splash(); setG("act", splash17(x, 214)); setG("actr", who17(d.w, { wet: 1, face: "o" })); hp17(); }, 450); later(function () { setG("act", ""); hp17(false); }, 1500); return 1000; },
        back: function (i) { $("w" + i).style.visibility = ""; setG("actr", act17(d.w, d.v)); setM({ dark: 1 }); }, onOk: function () { setG("actr", act17(d.w, d.v, d.v !== "see")); hp17(); setM({ word: ws[ans], w: d.w, v: d.v, done: d.v !== "see", lit: 1 }); H9(key + "ok", 1100); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- the flight (it stops when the lesson is paused) ---------- */
  function throw17(id, P, ms, cb) { // P: points [start, control, end, control, end ...]
    var t0 = vnow(), my = run, n = (P.length - 1) / 2; SFX.whoosh();
    function f() {
      var e = $(id); if (my !== run || !e) return; var q = Math.min(1, (vnow() - t0) / ms), k = Math.min(n - 1, Math.floor(q * n)), z = q * n - k, u = 1 - z, A = P[k * 2], C = P[k * 2 + 1], B = P[k * 2 + 2];
      e.style.transform = "translate(" + (u * u * A[0] + 2 * u * z * C[0] + z * z * B[0]).toFixed(1) + "px," + (u * u * A[1] + 2 * u * z * C[1] + z * z * B[1]).toFixed(1) + "px) rotate(" + (q * 720 * n).toFixed(0) + "deg)"; if (q < 1) window.requestAnimationFrame(f);
    }
    window.requestAnimationFrame(f); later(function () { if (cb) cb(); }, ms); return ms;
  }
  function fly9(k, x, y) { return '<g id="fl17" style="transform:translate(' + x + "px," + y + 'px)"><g transform="scale(1.25)">' + prop17(k) + "</g></g>"; }
  /* ---------- a group in a row. L = [[who, x], ...]; #q0, #q1 ... hold the drawings ---------- */
  function row9(L, o, it) { return L.map(function (p, i) { var h = '<g transform="translate(' + p[1] + ' 296)"><g id="qh' + i + '"><g id="q' + i + '" transform="scale(' + S17[p[0]] * 0.95 + ')">' + who17(p[0], o) + "</g></g></g>" + name17(p[0], p[1], 314); return it ? itm("p" + i, '<g><rect x="' + (p[1] - 58) + '" y="120" width="116" height="208" fill="#fff" fill-opacity="0"/>' + h + "</g>") : h; }).join(""); }
  function setQ(L, i, o) { setG("q" + i, who17(L[i][0], o)); }
  function hopQ(i, on) { var e = $("qh" + i); if (e) e.setAttribute("class", on === false ? "" : "hopr"); }
  // d throws the thing k; it lands on t (d === t: it comes back). after(t) changes the picture
  function hand17(p) { return pet17(p[0]) ? [p[1] - 34, 164] : [p[1] + 59, 212]; }
  function toss17(L, d, t, k, cb) {
    var A = hand17(L[d]), B = [L[t][1], 210], dir = L[d][1] < 300 ? 1 : -1; setG("act", fly9(k, A[0], A[1]));
    var P = d === t ? [A, [A[0] + dir * 90, 80], [A[0] + dir * (d === t && L.length > 2 ? 150 : 190), 150], [A[0] + dir * 90, 262], B] : [A, [(A[0] + B[0]) / 2, 70], B], ms = d === t ? 1500 : 900;
    throw17("fl17", P, ms, function () { setG("act", d === t ? loop17(L[t][1], pet17(L[t][0]) ? 54 : 46) : ""); if (k === "towel") SFX.pop(); else { SFX.splash(); $("fx").insertAdjacentHTML("beforeend", '<g id="sp17">' + splash17(L[t][1], 230) + "</g>"); later(function () { rm("sp17"); }, 600); } hopQ(t); cb(); }); return ms + 250;
  }
  /* ---------- who gets it? Tap somebody: the boomerang flies there ----------
     o: sent (on top), L, d = index of the thrower, ans, dry: a towel flies and everybody is wet */
  function PICK(key, en, zh, o, ok, okzh, nos) {
    var L = o.L, k = o.dry ? "towel" : "boom", st = o.dry ? { wet: 1 } : {};
    function reset() { L.forEach(function (p, i) { setQ(L, i, st); hopQ(i, false); }); setG("act", '<g class="wig9"><g>' + fly9(k, hand17(L[o.d])[0], hand17(L[o.d])[1]) + "</g></g>"); }
    function hit(t) { return function () { setQ(L, t, o.dry ? { arm: "up" } : { foam: 1, face: t === o.ans ? "silly" : "o" }); }; }
    return [key, en, zh, function () { st17("", { its: row9(L, st, true), mo: L.length > 2 ? 0 : 1, bolt: L.length > 2 ? 0 : 1 }); top17(o.sent, {}); reset(); },
      { act9: "car", tp: true, items: L.map(function (p, i) { return "p" + i; }), ans: o.ans, hint: "Tap the right one <small>点出正确的那一个</small>", good: function (i) { return toss17(L, o.d, i, k, hit(i)); }, bad: function (i) { return toss17(L, o.d, i, k, hit(i)); }, back: reset, onOk: function () { sparkle(L[o.ans][1], 190, true); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  /* ---------- two halves click together: him + self ---------- */
  function half17(w, c, r, flat) { return '<g>' + (r ? '<circle cx="-68" cy="0" r="15" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/><rect x="-65" y="-38" width="130" height="76" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/><rect x="-62" y="-11" width="10" height="22" fill="' + c[0] + '"/>' : '<rect x="-65" y="-38" width="130" height="76" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/>' + (w === "him" && !flat ? '<circle cx="54" cy="0" r="15" fill="#fff" stroke="' + c[1] + '" stroke-width="5"/>' : "")) + lw17(w, tt9(w, w === "him" && !flat ? -10 : 0, 14, 40, K17, 800)) + "</g>"; }
  var HC17 = { him: ["#CFE0FF", "#1D3F8A"], his: ["#FFE08A", "#A86400"], self: ["#CFE0FF", "#1D3F8A"] };
  function smir17(lit) { return '<g transform="translate(446 316) scale(.6)">' + mirror17("sm", { w: 120, h: 150, col: SELF17.himself, lit: lit, "in": '<rect width="120" height="150" fill="#DDF5FF"/>' + refl17("Ben", 120, 150, 1.2, lit ? { arm: "up" } : {}) }) + "</g>"; }
  function ben17() { return '<g transform="translate(300 296)"><g id="hp17"><g id="actr" transform="scale(.96)">' + who17("Ben", {}) + "</g></g></g>" + name17("Ben", 300, 314); }
  function self17(x) { return '<g transform="translate(' + (x || 366) + ' 142)">' + half17("self", HC17.self, 1) + "</g>"; }
  function whole17() { return '<g transform="translate(0 -24)"><g class="cldn16"><rect x="186" y="98" width="230" height="86" rx="20" fill="#CFE0FF" stroke="#1D3F8A" stroke-width="6"/>' + '<g transform="translate(301 0)">' + lw17("himself", tt9("himself", 0, 157, 48, "#1D3F8A", 800)) + "</g></g></g>"; }
  function BUILD(key, en, zh, ok, okzh, no) {
    var ws = ["his", "him"], Q = [202, 410];
    return [key, en, zh, function () { st17(ben17() + '<g id="smr">' + smir17(0) + '</g><g id="slf">' + self17() + "</g>", { its: ws.map(function (w, i) { return itm("w" + i, '<g transform="translate(' + Q[i] + ' 46)">' + half17(w, HC17[w], 0, 1) + "</g>"); }).join("") }); },
      { act9: "car", items: ["w0", "w1"], ans: 1, r: 80, at: [[222 - Q[0], 96], [236 - Q[1], 96]], hint: "Drag one half to <b>self</b>, or tap it <small>把一半拖到 self 旁边，也可以直接点</small>",
        good: function () { SFX.click(); later(function () { hide17(2); setG("slf", whole17()); SFX.chime(); sparkle(300, 140, true); }, 260); return 900; },
        bad: function () { var e = $("w0"); SFX.boing(); e.style.transition = "transform .55s ease-in"; e.style.transform = "translate(-70px,206px) rotate(-14deg)"; setG("actr", who17("Ben", { face: "o" })); return 700; },
        back: function () { setG("actr", who17("Ben", {})); }, onOk: function () { setG("smr", smir17(1)); hp17(); H9(key + "ok", 1000); }, ok: [key + "ok", ok, okzh], nos: [no, null] }];
  }
  /* ---------- all five mirrors at the back. L: the words that shine ---------- */
  var RF17 = { myself: "Mia", yourself: "Mia", himself: "Ben", herself: "Kim", itself: "cat" };
  function five17(L, y, all) { return Object.keys(SELF17).map(function (w, i) { var on = L.indexOf(w) >= 0; return '<g transform="translate(' + (62 + i * 119) + " " + (y || 212) + ') scale(.84)"><g id="rw_' + w + '">' + mirror17("mr_" + w, { col: SELF17[w], lit: on || all, w: 96, h: 124, "in": on ? refl17(RF17[w], 96, 124, 0.95) : "" }) + (on ? pl17(w, 0, -4, 24) : '<rect x="-34" y="-23" width="68" height="38" rx="10" fill="#fff" stroke="' + SELF17[w][1] + '" stroke-width="4"/>' + tt9("?", 0, 6, 29, "#5B6B86", 800)) + "</g></g>"; }).join(""); }
  function hall17(L, h, o) { o = o || {}; show(svg('<g id="wld">' + house17({ g: 200 }) + '</g><g id="mir">' + five17(L, 212, o.all) + '</g><g id="grp">' + (h || "") + "</g>" + mo(o.mx || 200, 322, 0.78) + prof(o.bx || 390, 322, 0.56) + '<g id="its"></g><g id="act"></g><g id="ui"></g><g id="fx"></g>')); board(false); }
  /* ---------- the fun house from the outside, at night ---------- */
  function out17(open) {
    var h = '<rect width="600" height="330" fill="#2B2F78"/>', i; [[30, 40], [80, 92], [52, 160], [548, 36], [520, 104], [572, 168], [108, 24], [496, 22]].forEach(function (p) { h += '<circle class="cblink" cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#FFE45C"/>'; });
    h += '<rect y="284" width="600" height="46" fill="#5B4AA8"/><path d="M0 284 H600" stroke="#2A1F66" stroke-width="4"/>'; for (i = 0; i < 9; i++) h += '<rect x="' + (120 + i * 40) + '" y="100" width="40" height="184" fill="' + (i % 2 ? "#FFE9F1" : "#FF9DBE") + '"/>';
    h += '<rect x="120" y="100" width="360" height="184" fill="none" stroke="#7E1F60" stroke-width="5"/><path d="M104 104 L140 84 H460 L496 104Z" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="5" stroke-linejoin="round"/>' + [[172, 196], [428, 196]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="25" fill="' + (open ? "#FFE45C" : "#33437F") + '" stroke="#7E1F60" stroke-width="5"/><path d="M' + (p[0] - 25) + " " + p[1] + " h50 M" + p[0] + " " + (p[1] - 25) + ' v50" stroke="#7E1F60" stroke-width="4"/>'; }).join("");
    h += '<rect x="246" y="168" width="108" height="116" fill="' + (open ? "#FFF3A6" : "#5B1744") + '" stroke="#4B2C9A" stroke-width="6"/>' + (open ? '<g transform="translate(300 280) scale(.95)">' + who17("Kim", { arm: "up" }) + '</g><path d="M246 168 L214 156 V296 L246 284Z M354 168 L386 156 V296 L354 284Z" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="5" stroke-linejoin="round"/>' : '<rect x="249" y="171" width="50" height="112" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="4"/><rect x="301" y="171" width="50" height="112" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="4"/><circle cx="290" cy="230" r="5" fill="#FFE45C"/><circle cx="310" cy="230" r="5" fill="#FFE45C"/>');
    return h + '<rect x="128" y="42" width="344" height="58" rx="16" fill="#FFD84D" stroke="#8E4A0A" stroke-width="6"/>' + tt9("BOOMERANG FUN HOUSE", 300, 80, 27, "#7E1F60", 800) + '<g transform="translate(300 24) rotate(45)"><g class="' + (open ? "spin7" : "") + '">' + prop17("boom") + "</g></g>";
  }
  // everybody dances in front of the five bright mirrors
  function party17() { show(svg(house17({ g: 200 }) + five17(Object.keys(SELF17), 184) + Object.keys(WHO17).map(function (w, i) { return '<g transform="translate(' + [96, 164, 232, 300, 370, 436, 506][i] + ' 318)"><g class="jump16" style="animation-delay:' + -i * 0.13 + 's"><g transform="scale(.86)">' + who17(w, { arm: "up" }) + "</g></g></g>"; }).join("") + mo(36, 322, 0.68) + prof(565, 322, 0.48) + '<g id="ui"></g><g id="fx"></g>')); board(false); }

  /* ---------- the rest ---------- */
  function REST17(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { hall17(["myself", "yourself"], '<g transform="translate(300 320)"><g id="slp" transform="scale(1.35)">' + cat17({}) + "</g></g>", { mx: 150, bx: 470 }); saveAt(scene + 1); SFX.chime(); var my = run; later(function () { if (my !== run || window.__key !== key) return; add('<g id="zz9">' + tt9("Z", 356, 232, 34, "#4B2C9A", 800) + tt9("z", 384, 204, 26, "#4B2C9A", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); SFX.meow(); return 700; } }];
  }

  // who speaks: t = Bolt, m = Mo, a = Mia
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "a" ? $("mia") : null; }
  /* ---------- the voice says one of the words: it lights up where it stands ---------- */
  var LW17 = /^(i|you|he|she|it|him|her|his|self|myself|yourself|himself|herself|itself)$/;
  function sgs17(c) { var po = document.querySelectorAll(".prow.lit"), row = po[po.length - 1]; return row ? row.querySelectorAll('.tk b[data-c="' + c + '"]') : document.querySelectorAll('#sv [data-sg="' + c + '"]'); }
  function name13(L, n) { var x = L[n] ? L[n][0].toLowerCase().replace(/[^a-z]/g, "") : ""; if (L[n] && /'/.test(L[n][0])) return ""; return LW17.test(x) && sgs17(x).length ? x : ""; }
  function find13(key, c) {
    var r = null; Array.prototype.forEach.call(sgs17(c), function (e) {
      if (e.tagName === "B") { e.classList.add("lmpH13"); r = e; return; }
      var i = e.querySelector(".sgi"), b = i.getBBox(); i.insertAdjacentHTML("afterbegin", '<g class="lamp13 hk14" data-lamp="' + c + '"><rect class="lmp13" x="' + (b.x - 6) + '" y="' + (b.y - 3) + '" width="' + (b.width + 12) + '" height="' + (b.height + 6) + '" rx="13" fill="#FFEB3B" stroke="#E5533D" stroke-width="4"/></g>'); r = e;
    }); return r;
  }
