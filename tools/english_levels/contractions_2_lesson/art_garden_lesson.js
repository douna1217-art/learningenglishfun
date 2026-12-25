  /* ===================== Who Took the n't?, the lesson: the moving words, the n't switch, the places and the tasks (leaf signs, garden, comic page, magic stage ... come from he/garden.js) ===================== */
  function speakerEl(key) { var s = SPK[key]; return s === "k" ? $("kmx") : s === "v" ? $("fro") : s === "w" ? $("mgc") : s === "d" ? $("ddx") : s === "t" ? $("prof") : s === "n" ? $("rng") : s === "b" ? $("bea") : s === "r" ? $("none") : $("mos"); }
  // every n't in the line under the picture is purple
  function ntc34(el) { Array.prototype.forEach.call(el.querySelectorAll(".cwT"), function (e) { if (/n't$/.test(e.textContent)) e.innerHTML = e.textContent.replace(/n't$/, '<i class="nt34">n\'t</i>'); }); }
  /* ---------- sounds: every place opens with its own ---------- */
  SFX.det34 = function () { [[110, 0], [131, 0.4], [147, 0.8], [139, 1.2], [110, 1.8], [98, 2.2], [110, 2.6]].forEach(function (n) { bz(n[0], n[1], 0.32, "triangle", 0.3); bz(n[0] * 2, n[1], 0.2, "sine", 0.08); }); [0.2, 0.6, 1, 1.4, 2, 2.4].forEach(function (d) { bz(5200, d, 0.03, "square", 0.02); }); };
  SFX.com34 = function () { [[392, 0], [523, 0.12], [659, 0.24], [784, 0.36], [659, 0.5], [1047, 0.64]].forEach(function (n) { bz(n[0], n[1], 0.12, "square", 0.07); bz(n[0] / 2, n[1], 0.12, "triangle", 0.12); }); };
  SFX.doc34 = function () { [[330, 0], [392, 0.6], [494, 1.2], [440, 1.8]].forEach(function (n) { bz(n[0], n[1], 1.3, "sine", 0.1); bz(n[0] / 2, n[1], 1.5, "sine", 0.08); }); [0.9, 1.05, 1.2, 2.3, 2.42].forEach(function (d) { bz(2300 + d * 260, d, 0.08, "sine", 0.05); }); };
  SFX.rol34 = function (ms) { var n = Math.round((ms || 1400) / 55), i; for (i = 0; i < n; i++) bz(150 + (i % 2) * 20, i * 0.055, 0.04, "triangle", 0.1 + 0.22 * i / n); bz(90, n * 0.055, 0.5, "sine", 0.5); bz(3000, n * 0.055, 0.5, "square", 0.02); };
  SFX.eve34 = function () { [[392, 0], [330, 0.5], [349, 1], [294, 1.5], [330, 2], [262, 2.5]].forEach(function (n) { bz(n[0], n[1], 0.8, "sine", 0.12); }); [0.3, 0.38, 0.46, 1.3, 1.38, 1.46, 2.3, 2.38].forEach(function (d) { bz(4300, d, 0.05, "sine", 0.03); }); };
  SFX.sw34 = function (on) { bz(on ? 300 : 620, 0, 0.09, "square", 0.12); bz(on ? 620 : 300, 0.1, 0.16, "square", 0.12); };
  SFX.rst34 = function () { [0, 0.18, 0.5, 0.62, 1, 1.3].forEach(function (d) { var c = ac(); if (!c) return; var t = c.currentTime + d, n = noise(c, 0.2), f = c.createBiquadFilter(), g = c.createGain(); f.type = "highpass"; f.frequency.value = 2600; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.2, 0.13); n.start(t); }); };
  /* ---------- the moving words. Q34: key, x, y, s; p 0 apart .. 1 together; out: the letters are gone; apo: the apostrophe is in ---------- */
  var QW34 = { im: ["I", "am", [0]], isnt: ["is", "not", [1]], arent: ["are", "not", [1]], didnt: ["did", "not", [1]], dont: ["do", "not", [1]], doesnt: ["does", "not", [1]], cant: ["can", "not", [0, 1]] }, Q34 = null;
  function lay34(q) {
    var w = QW34[q.key], A = w[0].split(""), B = w[1].split(""), L = w[2], W = 46, H = q.out ? L.length * W + (34 - L.length * W) * q.p : L.length * W, tot = A.length * W + 42 * (1 - q.p) + (B.length - L.length) * W + H, x = -tot / 2, R = { a: [], b: [], w: tot }, first = 1;
    A.forEach(function () { R.a.push(x + W / 2); x += W; }); x += 42 * (1 - q.p); R.sec = x;
    B.forEach(function (c, i) { if (L.indexOf(i) < 0) { R.b[i] = x + W / 2; x += W; } else { R.b[i] = x + H / L.length / 2 + (first ? 0 : H / L.length * (L.indexOf(i))); if (first) { R.hole = x + H / 2; R.hw = H; } first = 0; if (L.indexOf(i) === 0) R.h0 = x; if (L.indexOf(i) === L.length - 1) x = R.h0 + H; R.b[i] = R.h0 + H / L.length * (L.indexOf(i) + 0.5); } });
    return R;
  }
  // the word in normal writing, under the cartoon apostrophe
  function nw34(t, x, y) { var w = wd20(t, 36) + 40; return gAt(x, y, 1, R30(-w / 2, -26, w, 52, 11, "#fff", "#8C4FE0", 4) + tt9(nt34(t), 0, 12, 36, K19, 800)); }
  function wa34(key, x, y, s, o) { Q34 = Object.assign({ key: key, x: x, y: y, s: s, p: 0, out: 0, apo: 0, fly: null, jmp: null, fl: [], jig: 0 }, o); if (!Q34.to) Q34.to = [[x + 150, 300], [x + 200, 296]]; d34(); }
  function d34() {
    var q = Q34, R = lay34(q), w = QW34[q.key], L = w[2], h = "", done = q.apo && q.p > 0.97;
    w[0].split("").forEach(function (c, i) { h += gAt(R.a[i], 0, 1, tile33(c, "a")); });
    if (!q.noB) w[1].split("").forEach(function (c, i) { if (L.indexOf(i) < 0) h += gAt(R.b[i], 0, 1, tile33(c, done ? "p" : "b")); else if (!q.out) h += gAt(R.b[i] + q.jig, 0, 1, tile33(c, "b", { on: q.lit || q.jig ? 1 : 0 })); });
    if (q.out && !q.noB) { if (!q.apo && q.p < 0.6) h += R30(R.hole - R.hw / 2 + 3, -25, R.hw - 6, 50, 9, "#F1F4FA", "#8A93B0", 3); if (q.apo) h += gAt(R.hole, -12, 0.95, apo33(1)); }
    h = gAt(q.x, q.y, q.s, h); q.fl.forEach(function (f) { h += gAt(f[1], f[2], 0.8, tile33(f[0], "b")); });
    if (q.fly) q.fly.forEach(function (f) { h += '<g transform="translate(' + f[1].toFixed(1) + " " + f[2].toFixed(1) + ") rotate(" + f[3].toFixed(0) + ") scale(" + f[4].toFixed(2) + ')">' + tile33(f[0], "b", { on: 1 }) + "</g>"; });
    if (done && q.lab) h += nw34(q.lab, q.x, q.y + 42 * q.s + 24);
    if (q.jmp) h += '<g transform="translate(' + q.jmp[0].toFixed(1) + " " + q.jmp[1].toFixed(1) + ") rotate(" + q.jmp[2].toFixed(0) + ") scale(" + q.s + ')">' + apo33(1, { up: 1 }) + "</g>";
    setG("acc", h);
  }
  function jg34(ms) { tw33(ms, function (u) { Q34.jig = u < 1 ? Math.sin(u * ms / 22) * 4 : 0; d34(); }); }
  // the letters fly out. q.wind: far away with the wind, they do not come back
  function out34(ms, cb) {
    var q = Q34, R = lay34(q), w = QW34[q.key], P = w[2].map(function (i, j) { return [w[1].charAt(i), q.x + R.b[i] * q.s, q.y, q.wind ? [680, 40 + j * 30] : q.to[j]]; }); q.jig = 0; q.out = 1; q.lit = 0; SFX.whoosh(); SFX.pop();
    tw33(ms, function (u) { q.fly = P.map(function (p) { return [p[0], p[1] + (p[3][0] - p[1]) * u, p[2] + (p[3][1] - p[2]) * u * u - 90 * 4 * u * (1 - u) * (1 - u * 0.4), 360 * u, q.s + (0.8 - q.s) * u]; }); d34(); }, function () { q.fly = null; if (!q.wind) q.fl = P.map(function (p) { return [p[0], p[3][0], p[3][1]]; }); d34(); if (!q.wind) SFX.tap(); if (cb) cb(); });
  }
  function in34(ms, cb) { var q = Q34, R = lay34(q), X = q.x + R.hole * q.s, Y = q.y - 12 * q.s, f = q.from || [Math.min(560, X + 170), q.y - 70]; SFX.boing(); tw33(ms, function (u) { q.jmp = [f[0] + (X - f[0]) * u, f[1] + (Y - f[1]) * u - 45 * 4 * u * (1 - u), 360 * u]; d34(); }, function () { q.jmp = null; q.apo = 1; d34(); SFX.click(); if (cb) cb(); }); }
  function cl34(ms, cb) { var q = Q34; tw33(ms, function (u) { q.p = u === 1 ? 1 : es33(u); d34(); }, function () { sparkle(q.x, q.y, true); SFX.ding(); if (cb) cb(); }); }
  function go34(f, cb) { f = f || 1; jg34(300 * f); lt33(function () { out34(900 * f); }, 310 * f); lt33(function () { in34(600 * f); }, 850 * f); lt33(function () { cl34(500 * f, cb); }, 1500 * f + 40); return 2000 * f + 150; }
  // the finished word as tiles: is + n't
  function don34(key, x, y, s) { var q = { key: key, x: x, y: y, s: s, p: 1, out: 1, apo: 1, fl: [], jig: 0 }, k = Q34, h; Q34 = q; var R = lay34(q), w = QW34[key]; h = w[0].split("").map(function (c, i) { return gAt(R.a[i], 0, 1, tile33(c, "a")); }).join("") + w[1].split("").map(function (c, i) { return w[2].indexOf(i) < 0 ? gAt(R.b[i], 0, 1, tile33(c, "p")) : ""; }).join("") + gAt(R.hole, -12, 0.95, apo33(1)); Q34 = k; return gAt(x, y, s, h); }
  /* ---------- a sentence on a white plate; n't is purple. P: [[text, "a" | "b"]..], "☐" is the gap ---------- */
  function ln34(P, x, y, fs) { var W = P.map(function (p) { return p[0] === "☐" ? fs * (p[2] || 2.3) : p[0] === "_" ? fs * 0.92 : wd20(p[0], fs); }), sp = fs * 0.24, w = W.reduce(function (a, b) { return a + b; }, 0) + sp * (P.length - 1), cx = x - w / 2, h = "", g = 0, bt = null; P.forEach(function (p, i) { if (p[0] === "_") bt = cx + W[i] / 2; else if (p[0] === "☐") { g = cx + W[i] / 2; h += R30(cx, y - fs * 0.62, W[i], fs * 1.16, 8, "#fff", "#8C4FE0", 4); } else h += tx30(nt34(p[0]), cx, y + fs * 0.33, fs, { a: K33.a[1], b: K33.b[1] }[p[1]] || K19); cx += W[i] + sp; }); return { h: h, w: w, g: g, bt: bt }; }
  function sn34(P, x, y, fs, o) { o = o || {}; if (typeof P === "string") P = P.split(" ").map(function (t) { return [t]; }); fs = fs || 32; var r = ln34(P, x, y, fs); return R30(x - r.w / 2 - 18, y - fs * 0.95, r.w + 36, fs * 1.9, 14, o.f || "#fff", o.k || "#1E2A4A", 4) + r.h; }
  // a sentence on a leaf sign; "_": there n't was bitten out; L: lines of parts. ground at (0, 0)
  function ls34(L, o) { o = o || {}; var fs = o.fs || 28; L = L.map(function (P) { return typeof P === "string" ? P.split(" ").map(function (t) { return [t]; }) : P; }); var bt = null, W = L.map(function (P, i) { var q = ln34(P, 0, 0, fs); if (q.bt !== null) bt = [q.bt, i]; return q.w; }), w = Math.max.apply(null, W) + (L.length > 1 ? 120 : 100), H = o.H || (L.length * fs * 1.25 + 40) / 2 + 62; return sg34(L.map(function () { return " "; }).join("|"), { fs: fs, w: w, H: H, bite: bt, nostick: o.nostick }) + L.map(function (P, i) { return ln34(P, 0, -H + (i - (L.length - 1) / 2) * fs * 1.28, fs).h; }).join(""); }
  function big34(t, x, y, r, c, fs) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')"><g class="pop28"><path d="M-70 0 L-56 -14 L-64 -34 L-38 -30 L-28 -48 L-6 -34 L14 -50 L26 -32 L54 -38 L54 -16 L76 -4 L58 12 L64 34 L36 30 L22 48 L0 34 L-24 46 L-34 28 L-62 30 L-54 12Z" fill="' + (c || "#FFE27A") + '"' + s19(K19, 4) + "/>" + tt9(t, 0, 10, fs || 32, "#C7263E", 800) + "</g></g>"; }
  /* ---------- the n't switch ---------- */
  function sw34(on) { return '<rect x="-72" y="-46" width="144" height="92" fill="#fff" fill-opacity="0"/>' + R30(-62, -30, 124, 70, 24, "#46208A", "#26104E", 5) + '<g transform="translate(0 ' + (on ? 2 : -8) + ')">' + R30(-54, -28, 108, 56, 20, on ? "#FFE98A" : "#8C4FE0", "#26104E", 5) + tt9("n't", 0, 13, 40, on ? "#5E2BB0" : "#fff", 800) + "</g>"; }
  function swG34(on, x, y) { return '<g id="swb">' + gAt(x, y, 1, '<g class="swp34">' + sw34(on) + "</g>") + "</g>"; }
  // q.set(on): the picture; q.n: how many times the child presses; q.on0: n't is on at the start; q.mid: the line between the two presses
  function swTask(q, cb) {
    var my = run, n = 0, done = false, last = 0, T = window.__t = { kind: "swn", ready: true, n: 0, need: q.n, sel: "#swb" }; function hint() { chEl.innerHTML = '<div class="taphint">👆 ' + (n && q.n > 1 ? "Press the button again <small>再按一次按钮</small>" : "Press the purple button <small>按紫色按钮</small>") + "</div>"; } hint();
    $("its").addEventListener("pointerdown", function (e) {
      if (done || paused || my !== run || !e.target.closest("#swb") || vnow() - last < 350) return; e.preventDefault(); last = vnow(); n++; T.n = n; hush32(); TK33++; var on = (n % 2 === 1) !== !!q.on0; SFX.sw34(on); q.set(on); setG("its", swG34(on, q.x, q.y));
      if (n === q.n) { done = true; T.ready = false; chEl.innerHTML = ""; $("swb").firstChild.firstChild.classList.remove("swp34"); return finish9(q, my, 500, cb); }
      caption(q.mid[1], q.mid[2]); hint(); wait(function () { if (my === run && T.n === n && !done) say(q.mid[0], function () {}); }, 250);
    });
  }
  function SW34(key, en, zh, ok, okzh, o) { return [key, en, zh, function () { o.ini(); setG("its", swG34(!!o.on0, o.x, o.y)); }, Object.assign({ act9: "swn", n: 1, ok: [key + "ok", ok, okzh], onOk: function () { H9(key + "ok", 900); } }, o)]; }
  /* ---------- a letter leaves the word not ---------- */
  var XN = ["xn", "The " + L33a("n") + " stays. We still hear the " + L33a("n") + " in the contraction.", "n 留下来。在缩写形式里，我们还能听到 n。"], XT = ["xt", "The " + L33a("t") + " stays. The " + L33a("t") + " stands at the end of the contraction.", "t 留下来。t 站在缩写形式的最后。"];
  function lt34c(i) { var R = lay34(Q34); return gAt(Q34.x + R.b[i] * Q34.s, Q34.y, Q34.s, '<rect x="-23" y="-40" width="46" height="80" fill="#fff" fill-opacity="0"/><g>' + tile33(QW34[Q34.key][1].charAt(i), "b") + "</g>"); }
  var HL34 = "Tap the letter that leaves <small>点一点要离开的字母</small>";
  function bad34(i) { SFX.hnk33(); cls("p" + i, "hop33"); lt33(function () { cls("p" + i, "hop33", false); }, 900); return 850; }
  function LET34(key, ini, en, zh, ok, okzh, o) { return PIC29(key, 3, 1, lt34c, function () { ini(); Q34.noB = 1; d34(); }, en, zh, ok, okzh, [XN, null, XT], Object.assign({ hint: HL34, bad: bad34, good: function () { setG("its", ""); Q34.noB = 0; d34(); return go34(1); }, onOk: function () { if (o && o.after) o.after(); H9(key + "ok", 800); } }, o)); }
  // can not: two letters leave
  function twoTask(q, cb) {
    var U = base21(q), T = U.T, off = {}, got = 0; T.kind = "cross"; T.items = ["p0", "p1", "p2"]; T.need = [0, 1]; T.off = []; setG("its", [0, 1, 2].map(function (i) { return itm("p" + i, lt34c(i), "grabT"); }).join(""));
    [0, 1, 2].forEach(function (i) { $("p" + i).addEventListener("pointerdown", function (ev) {
      if (!U.ok(i) || off[i]) return; ev.preventDefault();
      if (i < 2) { U.stop(); off[i] = 1; got++; SFX.pop(); $("p" + i).firstChild.innerHTML = gAt(Q34.x + lay34(Q34).b[i] * Q34.s, Q34.y - 46, Q34.s, tile33("no".charAt(i), "b", { on: 1 })); if (got === 2) { U.lock(); lt33(function () { setG("its", ""); Q34.noB = 0; go34(0.9); U.yes(cb); }, 350); } return; }
      U.stop(); U.busy = true; T.ready = false; chEl.innerHTML = ""; bad34(2); U.no(q.nos[0], 850, function () { off[2] = 1; var e = $("p2"); if (e) e.classList.add("offT"); }, 2);
    }); });
  }
  /* ---------- the word for the gap: a wrong word flies to the gap and bounces off before it lands ---------- */
  function tag34(t) { var w = Math.max(96, wd20(t, 34) + 34); return '<rect x="' + (-w / 2 - 8) + '" y="-38" width="' + (w + 16) + '" height="76" fill="#fff" fill-opacity="0"/>' + R30(-w / 2, -28, w, 56, 13, "#fff", K33.p[0], 5) + tt9(nt34(t), 0, 12, 34, K19, 800); }
  // o.gap: [x, y] of the gap; o.xs, o.y: where the cards stand; o.fill(): the sentence with the word
  function WRD34(key, W, ans, ini, en, zh, ok, okzh, nos, o) {
    var X = o.xs || (W.length === 2 ? [200, 400] : [130, 300, 470]), Y = o.y || 292;
    return PIC29(key, W.length, ans, function (i) { return gAt(X[i], Y, 1, tag34(W[i])); }, ini, en, zh, ok, okzh, nos, Object.assign({ hint: "Tap a word <small>点一个词</small>", bad: function (i) {
      var e = $("p" + i), dx = o.gap[0] - X[i], dy = o.gap[1] - Y; e.style.transition = "transform .3s ease-out"; e.style.transform = "translate(" + dx * 0.6 + "px," + dy * 0.6 + "px)"; if (o.funny) o.funny(i);
      lt33(function () { SFX.boing(); e.firstChild.classList.add("bnc32"); e.style.transition = "transform .4s ease-in"; e.style.transform = "translate(0px,0px)"; }, 320); lt33(function () { e.firstChild.classList.remove("bnc32"); }, 1150); return 1000; },
      good: function (i) { var e = $("p" + i); e.style.transition = "transform .3s ease-out"; e.style.transform = "translate(" + (o.gap[0] - X[i]) + "px," + (o.gap[1] - Y) + "px)"; lt33(function () { setG("its", ""); o.fill(); sparkle(o.gap[0], o.gap[1], true); SFX.click(); }, 310); return 650; }, onOk: function () { if (o.after) o.after(); H9(key + "ok", 900); } }, o));
  }
  // a picture to tap, or a place on it
  function TAP34(key, sel, ini, en, zh, ok, okzh, hint, o) { return [key, en, zh, ini, Object.assign({ act9: "pull", sel: sel, hint: hint, ok: [key + "ok", ok, okzh], onOk: function () { H9(key + "ok", 900); } }, o)]; }
  function ORD34(key, P, ini, to, en, zh, ok, okzh, no, o) { return [key, en, zh, ini, Object.assign({ act9: "order", B: P, to: to, hint: "Tap the pieces in order, or drag them <small>按顺序点，也可以拖过去</small>", no: no, ok: [key + "ok", ok, okzh], onOk: function () { if (o.after) o.after(); H9(key + "ok", 900); } }, o)]; }
  function pc34(t, c) { var w = Math.max(56, wd20(t, 36) + 30); return R30(-w / 2, -30, w, 60, 11, "#fff", K33[c][0], 4) + (t === "'" ? apo33(1.05) : tt9(t, 0, 12, 36, K33[c][1], 800)); }
  function act9Task(q, cb) { var a = q.act9; return a === "swn" ? swTask(q, cb) : a === "two" ? twoTask(q, cb) : a === "order" ? ordTask(q, cb) : a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
  /* ---------- people ---------- */
  function tk34(id, x, y, s, h) { return '<g id="' + id + '">' + gAt(x, y, s, '<g class="tk30">' + h + "</g>") + "</g>"; }
  function mo34(x, y, s) { return tk34("mos", x, y, s, moR({})); }
  function kim34(x, y, s, a, f) { return kimP(x, y, s, a || "", f || ""); }
  function dad34(x, y, s, o) { return tk34("ddx", x, y, s, person17("Dad", o || {})); }
  // Dad from behind, white stripes on the back
  function dadB34(x, y, s) { return tk34("ddx", x, y, s, person17("Dad", {}) + '<path d="M-23 -98 Q-24 -120 0 -121 Q24 -120 23 -98 Q22 -70 0 -69 Q-22 -70 -23 -98Z" fill="#5A3A1E"' + s19("#1E2A4A", 3) + '/><path d="M-8 -108 Q-14 -96 -10 -82 M4 -110 Q10 -96 6 -80" fill="none"' + s19("#7A5230", 3) + "/>" + gAt(0, -45, 0.86, strp34()) + '<path d="M-14 -21 H-4 M4 -21 H14 M-14 -12 H-5 M5 -12 H14"' + s19("#fff", 5) + "/>"); }
  // Dad sits on the bench; the bench stands on the same ground
  function dadS34(x, y, s, o) { var id = ++CP23; return tk34("ddx", x, y, s, '<clipPath id="sit' + id + '"><rect x="-70" y="-170" width="140" height="138"/></clipPath><g transform="translate(0 -8)"><g clip-path="url(#sit' + id + ')">' + person17("Dad", o || {}) + '</g></g><path d="M-12 -40 V-6 M12 -40 V-6"' + s19("#1E2A4A", 19) + '/><path d="M-12 -40 V-6 M12 -40 V-6"' + s19("#6E4E0C", 13) + '/><ellipse cx="-14" cy="-3" rx="12" ry="6" fill="#1E2A4A"/><ellipse cx="14" cy="-3" rx="12" ry="6" fill="#1E2A4A"/>'); }
  function fro34(x, y, s, o) { return tk34("fro", x, y, s, frog20(o || {})); }
  function umb34(c) { return '<path d="M0 0 V-96"' + s19("#3A2A0E", 5) + '/><path d="M0 0 q0 12 10 8" fill="none"' + s19("#3A2A0E", 5) + '/><path d="M-70 -84 Q-62 -146 0 -148 Q62 -146 70 -84 Q58 -96 46 -84 Q34 -96 22 -84 Q10 -96 0 -84 Q-10 -96 -22 -84 Q-34 -96 -46 -84 Q-58 -96 -70 -84Z" fill="' + (c || "#E5533D") + '"' + s19("#7A1408", 4) + '/><path d="M0 -148 V-88 M0 -148 Q-34 -124 -24 -88 M0 -148 Q34 -124 24 -88" fill="none"' + s19("#7A1408", 3) + "/>"; }
  // Mo the reporter: a microphone and an umbrella (u: how big)
  function rep34(x, y, s, u, o) { o = o || {}; return tk34("mos", x, y, s, gAt(30, -22, u || 0.9, umb34()) + (o.still ? '<g class="still29">' + moR({}) + "</g>" : moR({})) + '<path d="M-26 -30 L-20 -44"' + s19(K19, 7) + '/><circle cx="-18" cy="-49" r="8" fill="#8A93B0"' + s19(K19, 3) + "/>" + (o.wet ? wet17(80) : "")); }
  // the ranger of the wildlife film
  function rang34(x, y, s, o) { o = o || {}; return tk34("rng", x, y, s, person17("Ben", { arm: o.arm, face: o.face }).replace(/#2F6FD6/g, "#B99A5B").replace(/#33437F/g, "#7A6232") + gAt(0, -98, 0.86, dhat29()) + '<path d="M-14 -56 L-8 -42 M14 -56 L8 -42"' + s19("#1E2A4A", 3) + '/><path d="M-15 -42 H-3 V-28 H-15Z M3 -42 H15 V-28 H3Z M-3 -38 H3" fill="#3A4260"' + s19("#1E2A4A", 3) + "/>"); }
  // the magician: a lion with a top hat and a cape
  function mgc34(x, y, s, a, f) { return tk34("mgc", x, y, s, '<path d="M-20 -66 Q-52 -30 -50 -6 Q-20 -14 0 -8 Q20 -14 50 -6 Q52 -30 20 -66Z" fill="#7A35D8"' + s19("#26104E", 4) + "/>" + who22("lion")(a || "", f || "") + '<path d="M-10 -58 L0 -52 L10 -58 V-46 L0 -52 L-10 -46Z" fill="#E5533D"' + s19("#7A1408", 2.6) + '/>' + gAt(0, -104, 0.36, hat34())); }
  function bear34(x, y, s, o) { o = o || {}; return tk34("bea", x, y, s, who22("bear")(o.arm || "", o.face || "") + (o.cream ? cream34() : "")); }
  function cream34() { return '<g id="crm"><path d="M-17 -76 q-4 9 6 10 q2 8 10 5 q9 4 11 -4 q9 -1 6 -10 q-5 5 -9 1 q-7 6 -13 0 q-6 4 -11 -2Z" fill="#fff"' + s19("#C99A5B", 2.4) + '/><circle cx="-20" cy="-84" r="4.500" fill="#fff"' + s19("#C99A5B", 2) + '/><circle cx="20" cy="-68" r="4" fill="#fff"' + s19("#C99A5B", 2) + "/></g>"; }
  function bird34(o) { o = o || {}; return bird14(1).replace("<svg", "<svg"); }
  // a bird that flies: wings up and down
  function fbird34() { return '<g class="bzz34"><path d="M-30 4 L-48 -6 L-46 12Z" fill="#2F6FD6"' + s19("#173F85", 3) + '/><ellipse rx="30" ry="20" fill="#5AA9F2"' + s19("#173F85", 4) + '/><ellipse cx="6" cy="8" rx="16" ry="9" fill="#fff"/><g class="wng34"><path d="M-14 -6 Q-22 -46 4 -54 Q18 -30 10 -6Z" fill="#2F6FD6"' + s19("#173F85", 4) + '/></g><circle cx="17" cy="-6" r="6.500" fill="#fff"/><circle cx="19" cy="-6" r="4" fill="#1E2A4A"/><path d="M28 -4 L42 1 L28 6Z" fill="#FF9A3C"' + s19("#8A3F00", 3) + "/></g>"; }
  /* ---------- 0. the garden at dawn ---------- */
  function gd34(o) { o = o || {}; return gar34({ t: o.t || "dawn", bare: o.bare }) + (o.nosign ? "" : gAt(o.sx || 172, 300, o.ss || 0.95, ls34(o.L || ["The bench is _ dry."], { fs: 27, H: 118 }))) + gAt(o.bx || 462, 296, 0.92, benchw34(o.dry)); }
  function pho34(x, t, L, bite, c) { return '<g transform="translate(' + x + ' 124) rotate(' + (bite ? 2 : -2) + ') scale(.98)">' + R30(-136, -92, 272, 196, 6, "#fff", "#8A5A20", 4) + '<svg x="-124" y="-80" width="248" height="142" viewBox="-124 -112 248 142">' + R30(-124, -112, 248, 142, 0, c) + '<path d="M-124 -4 H124 V40 H-124Z" fill="#9ADB72"/>' + gAt(0, 16, 0.9, ls34(L, { fs: 25, H: 78 })) + "</svg>" + tt9(t, 0, 92, 25, bite ? "#C7263E" : "#8A5A20", 800) + "</g>"; }
  // a big leaf very close; the bite is where n't was
  function bx34() { return 290 + 1.35 * ln34([["The"], ["bench"], ["is"], ["_"], ["dry."]], 0, 0, 34).bt; }
  function clo34() { return R30(0, 0, 600, 330, 0, "#5CB35C") + '<circle cx="300" cy="165" r="260" fill="#7CC86A"/>' + gAt(290, 180, 1.35, ls34(["The bench is _ dry."], { fs: 34, nostick: 1, H: 1 })); }
  function mag34(x, y, s, h) { return gAt(x, y, s, '<path d="M66 66 L118 118"' + s19("#1E2A4A", 26) + '/><path d="M66 66 L118 118"' + s19("#8A5A20", 15) + '/>' + (h ? '<circle r="92" fill="#BFE8A0"/>' + h : "") + '<circle r="92" fill="none"' + s19("#1E2A4A", 16) + '/><circle r="92" fill="none"' + s19("#C9D7E8", 7) + "/>"); }
  var SU34 = ["bird", "bunny", "snail"];
  function sus34(i, on) { return R30(-78, -96, 156, 186, 12, on ? "#FFE98A" : "#FFF7DF", on ? "#E08A00" : "#8A5A20", 5) + gAt(0, 38, 1, i === 0 ? gAt(0, 0, 1.5, bird14(1)) : i === 1 ? gAt(0, 0, 0.84, bun22({})) : gAt(-4, 0, 1, snail34())) + tt9(SU34[i], 0, 76, 30, K19, 800); }
  /* ---------- 1. the weather news ---------- */
  function fre34(h) { return h.replace(/class="(rn34|bzz34|flt32|wng34|crw34)"/g, ""); }
  function out34g(o) { // the garden in the rain or in the sun
    o = o || {}; if (o.sun) return gar34({});
    var h = gar34({}).replace(/#BFE8FF/, "#A9BCD0").replace(/<circle cx="548" cy="44"[^>]*>/, "").replace(/#9ADB72/, "#7DBB62") + [[90, 50, 1.9], [250, 36, 1.7], [400, 52, 1.9], [540, 40, 1.7]].map(function (c) { return cloud31(c[0], c[1], c[2], o.white ? "#fff" : "#7F8DA3", "#3D4A63"); }).join("");
    if (!o.norain) h += [30, 80, 130, 180, 230, 280, 330, 380, 430, 480, 530, 580].map(function (x, i) { return [0, 1, 2].map(function (j) { return '<path class="rn34" style="animation-delay:-' + ((i * 0.17 + j * 0.3) % 0.8).toFixed(2) + 's" d="M' + (x + j * 14) + " " + (96 + j * 66 + (i % 3) * 14) + ' l-6 20"' + s19("#2F6FD6", 4) + "/>"; }).join(""); }).join("");
    h += '<ellipse cx="420" cy="296" rx="110" ry="15" fill="#6EA8DC"' + s19("#2F7FC4", 4) + '/><ellipse cx="70" cy="306" rx="56" ry="10" fill="#6EA8DC"' + s19("#2F7FC4", 4) + "/>"; return o.still ? fre34(h) : h;
  }
  function news34(o) { return wx34({ rain: o && o.rain }); }
  function scrn34(rain) { return fre34(wx34({ rain: rain })); }
  /* ---------- 2. the comic ---------- */
  // what happens in panel q, the ground at (0, 0) in its middle
  function pan34(q, h, bg) { var w = q[2] - 6, t = q[3] - 6; return '<svg x="' + (q[0] + 3) + '" y="' + (q[1] + 3) + '" width="' + w + '" height="' + t + '" viewBox="' + -w / 2 + " " + -(t - 34) + " " + w + " " + t + '">' + (bg || "") + '<rect x="' + -w / 2 + '" y="-6" width="' + w + '" height="60" fill="#D9935B"/><path d="M' + -w / 2 + " -6 H" + w / 2 + '"' + s19("#8A4B1E", 4) + "/>" + h + "</svg>"; }
  function grs34(q, h, sky) { var w = q[2] - 6, t = q[3] - 6; return '<svg x="' + (q[0] + 3) + '" y="' + (q[1] + 3) + '" width="' + w + '" height="' + t + '" viewBox="' + -w / 2 + " " + -(t - 100) + " " + w + " " + t + '">' + R30(-w / 2, -t, w, t, 0, sky || "#BFE8FF") + '<path d="M' + -w / 2 + " -16 H" + w / 2 + " V110 H" + -w / 2 + 'Z" fill="#9ADB72"/><path d="M' + -w / 2 + " -16 H" + w / 2 + '"' + s19("#5DA83E", 4) + "/>" + h + "</svg>"; }
  function tab34(h) { return '<path d="M-42 0 V-46 M42 0 V-46"' + s19("#5A3410", 9) + "/>" + R30(-56, -54, 112, 13, 4, "#C98A45", "#5A3410", 4) + (h || ""); }
  function ck34() { return gAt(0, -54, 0.8, cake19()); }
  function plt34() { return '<ellipse cy="-57" rx="36" ry="6" fill="#fff"' + s19("#7E93B8", 3) + '/><path d="M-18 -60 h5 M-4 -58 h6 M12 -61 h5 M4 -64 h3"' + s19("#E08AA8", 5) + "/>"; }
  function frame34(q) { return '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="4" fill="none"' + s19(K19, 6) + "/>"; }
  function pg34(n, L) { var c = comic34(n); return c.h + L.map(function (h, i) { return h ? '<g class="' + (h[1] ? "pop28" : "") + '">' + h[0](c.at[i]) + frame34(c.at[i]) + "</g>" : ""; }).join(""); }
  function banana34() { var k = s19("#8A5A08", 2.6); return '<path d="M0 -20 Q-10 -8 -28 0 Q-22 7 -8 1 Q-2 -4 0 -10 Q2 -4 8 1 Q22 7 28 0 Q10 -8 0 -20Z" fill="#FFD84D"' + k + '/><path d="M0 -14 Q-5 0 -3 9 Q3 9 5 -2 Q3 -8 0 -14Z" fill="#FFF3B8"' + k + '/><path d="M-3 -18 L-2 -28 H3 L4 -18Z" fill="#C98A1E"' + k + "/>"; }
  function jetty34() { return '<path d="M-150 -16 H10 V110 H-150Z" fill="#9ADB72"/><path d="M10 -6 H150 V110 H10Z" fill="#6EC1F2"/><path d="M10 -6 H150"' + s19("#2F7FC4", 4) + '/><path d="M36 26 q12 -7 24 0 M80 50 q12 -7 24 0"' + s19("#D9F1FF", 4) + ' fill="none"/>'; }
  function spl34() { return '<path d="M-34 -8 Q-30 -34 -44 -46 M-14 -14 Q-12 -44 -20 -62 M14 -14 Q12 -44 20 -62 M34 -8 Q30 -34 44 -46"' + s19("#2F7FC4", 6) + ' fill="none"/>'; }
  /* ---------- 3. the wildlife film ---------- */
  function bank34(o) { o = o || {}; return sky34(o.t) + '<path d="M0 116 Q150 96 300 110 T600 104 V330 H0Z" fill="' + (o.t === "night" ? "#1F4F3A" : "#5CB35C") + '"/><path d="M0 150 H600 V214 H0Z" fill="' + (o.t === "night" ? "#2B4F9E" : "#6EC1F2") + '"/><path d="M0 150 H600"' + s19(o.t === "night" ? "#1A2F6E" : "#2F7FC4", 4) + '/><path d="M60 178 q14 -8 28 0 t28 0 M260 172 q14 -8 28 0 t28 0 M440 186 q14 -8 28 0 t28 0" fill="none"' + s19(o.t === "night" ? "#5C84CF" : "#D9F1FF", 4) + '/><path d="M0 214 Q150 202 300 212 T600 208 V330 H0Z" fill="' + (o.t === "night" ? "#2F6B4A" : "#9ADB72") + '"/><path d="M0 214 Q150 202 300 212 T600 208" fill="none"' + s19(o.t === "night" ? "#17402C" : "#5DA83E", 5) + "/>" + [22, 44, 560, 580].map(function (x, i) { return '<path d="M' + x + " 216 V" + (118 - i * 4) + '"' + s19("#2C6B1E", 5) + '/><path d="M' + x + " " + (130 - i * 4) + " V" + (106 - i * 4) + '"' + s19("#8A4B1E", 11) + "/>"; }).join(""); }
  // seen through binoculars
  function bino34() { return '<path fill-rule="evenodd" d="M0 0 H600 V330 H0Z M196 26 A139 139 0 1 0 300 257 A139 139 0 1 0 300 73 A139 139 0 0 0 196 26Z" fill="#0E1424"/><path d="M196 26 A139 139 0 1 0 300 257 A139 139 0 1 0 300 73 A139 139 0 0 0 196 26Z" fill="none"' + s19("#5B6B86", 6) + "/>"; }
  function sho34(c) { return '<path d="M-34 0 V-34 Q-22 -40 -10 -34 Q-6 -16 18 -14 Q34 -12 34 0Z" fill="' + (c || "#E5533D") + '"' + s19("#7A1408", 4) + '/><path d="M-38 0 H36"' + s19("#fff", 7) + '/><path d="M-38 3 H36"' + s19("#7A1408", 3) + '/><path d="M-10 -28 L2 -34 M-4 -20 L8 -26"' + s19("#fff", 4) + "/>"; }
  function row34(n, h, gap) { var r = "", i; for (i = 0; i < n; i++) r += gAt((i - (n - 1) / 2) * gap, 0, 1, h(i)); return r; }
  function wlk34(ms, h) { return '<g class="wlk34" style="animation-duration:' + ms + 'ms">' + h + "</g>"; }
  function bran34() { return '<path d="M600 60 Q500 70 380 200 L600 210Z" fill="#5A3410"/><path d="M620 196 Q420 214 270 204"' + s19("#3A2008", 22) + ' fill="none"/><path d="M620 196 Q420 214 270 204"' + s19("#7A4A20", 13) + ' fill="none"/>'; }
  function trk34() { return '<path d="M470 330 V60 Q540 40 620 60 V330Z" fill="#7A4A20"' + s19("#3A2008", 5) + '/><path d="M500 110 V160 M560 200 V260"' + s19("#5A3410", 5) + '/><path d="M480 206 Q400 216 296 206"' + s19("#3A2008", 24) + ' fill="none"/><path d="M480 206 Q400 216 296 206"' + s19("#7A4A20", 15) + ' fill="none"/>'; }
  function water34() { return R30(0, 0, 600, 330, 0, "#BFE8FF") + '<path d="M0 126 H600 V330 H0Z" fill="#4AA3E0"/><path d="M360 126 V330 H600 V108 Q480 100 360 126Z" fill="#C98A5B"/><path d="M360 126 Q480 100 600 108 V84 Q470 76 344 116Z" fill="#9ADB72"' + s19("#5DA83E", 4) + '/><path d="M0 126 H352"' + s19("#fff", 5) + '/><path d="M40 330 Q30 290 46 262 M66 330 Q76 300 62 276 M300 330 Q290 296 306 270"' + s19("#2C8A5A", 8) + ' fill="none"/>' + [[150, 170, 6], [166, 150, 4], [250, 220, 5], [262, 200, 3]].map(function (b) { return '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#D9F1FF"/>'; }).join(""); }
  function bush34() { return '<path d="M-92 0 Q-104 -36 -76 -52 Q-78 -92 -40 -92 Q-22 -124 10 -108 Q44 -118 56 -84 Q92 -78 86 -42 Q104 -20 90 0Z" fill="#5CB35C"' + s19("#1F5A2A", 5) + '/><path d="M-50 -50 q10 -12 22 -4 M10 -72 q12 -10 22 0 M20 -30 q12 -10 24 0 M-40 -18 q10 -10 22 0" fill="none"' + s19("#2C7A32", 4) + "/>"; }
  /* ---------- 4. the magic show ---------- */
  function cur34() { return '<g class="cuo34">' + [0, 1].map(function (s) { return '<g class="cu' + s + '34"><path d="M' + (s ? 300 : 0) + " 0 H" + (s ? 600 : 300) + " V270 H" + (s ? 300 : 0) + 'Z" fill="#C7263E"' + s19("#7A1420", 5) + "/>" + [50, 110, 170, 230].map(function (x) { return '<path d="M' + (x + s * 300 + 10) + ' 0 V268"' + s19("#8E1B2E", 6) + "/>"; }).join("") + "</g>"; }).join("") + "</g>"; }
  function mst34(h) { return magic34('<path d="M206 268 V242 H394 V268" fill="#2B3A66"' + s19("#0B1226", 5) + "/>" + (h || "")); }
  // the rabbit's ears look out of the hat. up: how much of the rabbit can be seen
  function hatr34(up, c, o) { var id = ++CP23; return '<path d="M-56 -100 H56 L48 -14 H-48Z" fill="#0B1226"/><clipPath id="hr' + id + '"><rect x="-120" y="-400" width="240" height="305"/></clipPath><g clip-path="url(#hr' + id + ')"><g class="' + (c || "") + '"><g transform="translate(0 ' + (60 - up) + ')">' + bun22(o || {}) + '</g></g></g><g transform="translate(0 -100)">' + '<path d="M-46 0 L-40 90 H40 L46 0Z" fill="#1E2A4A"' + s19("#0B1226", 5) + '/><path d="M-44 20 H44"' + s19("#E5533D", 14) + "/></g>" + '<path d="M-74 -100 H74"' + s19("#0B1226", 18) + '/><path d="M-74 -100 H74"' + s19("#2B3A66", 10) + "/>"; }
  function wil34(y) { return ["w", "i", "l", "l"].map(function (c, i) { return gAt(170 + i * 46, y, 1, tile33(c, "a")); }).join("") + ["n", "o", "t"].map(function (c, i) { return gAt(374 + i * 46, y, 1, tile33(c, "b")); }).join(""); }
  function won34(x, y, s) { return gAt(x, y, s, gAt(-86, 0, 1, tile33("w", "a")) + gAt(-40, 0, 1, tile33("o", "a")) + gAt(6, 0, 1, tile33("n", "p")) + gAt(46, -12, 0.95, apo33(1)) + gAt(86, 0, 1, tile33("t", "p"))); }
  function hrt34(x, y, s) { return gAt(x, y, s, '<path d="M0 16 Q-30 -4 -20 -20 Q-8 -30 0 -14 Q8 -30 20 -20 Q30 -4 0 16Z" fill="#E5533D"' + s19("#7A1408", 4) + "/>"); }
  /* ---------- 5. the garden in the evening ---------- */
  function eve34(o) { return gar34({ t: "dawn", bare: o && o.bare }).replace("#FFD9C2", "#F7B27C").replace("#FFC3B0", "#D97C9E").replace('cx="90" cy="118"', 'cx="500" cy="124"').replace("#FFE27A", "#FF9A4A").replace("#9ADB72", "#86C766").replace("#5CB35C", "#4C9A56"); }
  function fen34(x) { return [-1, 1].map(function (d) { return '<g transform="translate(' + x + ' 0)">' + [62, 92, 122].map(function (q) { return '<path d="M' + d * q + " 0 V-58 l" + 8 * d + " -10 l" + 8 * d + ' 10 V0Z" fill="#fff"' + s19("#7E93B8", 4) + "/>"; }).join("") + '<path d="M' + d * 56 + " -20 H" + d * 142 + " M" + d * 56 + " -44 H" + d * 142 + '"' + s19("#7E93B8", 4) + "/></g>"; }).join(""); }
  function gate34() { return '<path d="M-52 0 V-84 M52 0 V-84"' + s19("#5A3410", 15) + '/><path d="M-52 0 V-84 M52 0 V-84"' + s19("#B97A3E", 8) + '/><path d="M-42 -66 H42 V-6 H-42Z" fill="#E8B36A"' + s19("#5A3410", 4) + '/><path d="M-20 -66 V-6 M0 -66 V-6 M20 -66 V-6 M-42 -14 L42 -58"' + s19("#5A3410", 4) + "/>" + R30(22, -46, 26, 22, 4, "#8A93B0", "#1E2A4A", 3) + '<path d="M28 -46 V-54 Q35 -64 42 -54 V-46" fill="none"' + s19("#1E2A4A", 4) + "/>"; }
  /* ---------- the guess of the first part comes back; nobody says if it is right ---------- */
  function BACK34() {
    var f = function () { var g = gget19(), k = g === null || g > 2 ? "j3" : "j" + g; sc33({ w: eve34({}) + gAt(170, 312, 0.95, ls34(["The bench isn't dry."], { fs: 26, H: 100 })), cast: kim34(500, 320, 1.4) + (g === null || g > 2 ? "" : gAt(362, 190, 1, sus34(g, 1))) }); SFX.chime(); H9(k, 600); };
    var s = XL13.j3.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null || g > 2 ? "j3" : "j" + g].concat([f]); }; return s;
  }
  function hero20() { return '<svg style="border-radius:18px" viewBox="0 0 600 330">' + kill19(gar34({ t: "dawn" }) + gAt(186, 296, 0.98, ls34([[["The"], ["bench"], ["is"], ["_"], ["dry."]]], { fs: 27, H: 124 })) + gAt(462, 292, 0.92, benchw34()) + dadB34(466, 318, 1.35) + gAt(66, 324, 1.2, moR({}) + gAt(34, -26, 0.34, mag34(0, 0, 1))) + gAt(318, 322, 1.2, who22("Kim")("up", "o")) + gAt(196, 88, 0.95, ntp34()) + gAt(318, 66, 0.7, ntp34())) + "</svg>"; }
  /* ---------- 6. the board of the garden ---------- */
  function sheet34() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap34" id="poster"></div>'); post34(); }
  function post34() {
    function im(h, s) { return '<svg class="ptr" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">' + kill19(gAt(150, 80, s || 1, h)) + "</svg>"; }
    function row(n, k, t, zh, h, mean, ex) { var c = K33[k]; return '<div class="prow" id="pr_' + n + '" style="border-color:' + c[0] + ';background:#fff"><div class="pn" style="color:' + c[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + "</small></div>" + h + '<div class="pt"><span class="mn">' + mean + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function nt(t) { return t.replace(/n't/g, '<i class="nt34">n\'t</i>'); }
    function wd(t, id) { return '<b id="' + id + '" class="wd34">' + nt(t) + "</b>"; }
    function lt(c) { return '<b class="ltr33">' + c + "</b>"; }
    var AR = '<path d="M-22 0 H16 M4 -13 L20 0 L4 13" fill="none"' + s19("#8C4FE0", 9) + "/>";
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-60 -60 120 120">' + kill19(bites34(0, 6, 1)) + "</svg>THE " + nt("n't") + ' RULES<svg viewBox="-40 -30 80 60">' + kill19(ntp34(1)) + "</svg></div>" +
      row(1, "b", "not", "否定", im(gAt(-88, 0, 0.62, benchw34(1)) + gAt(0, -20, 1, AR) + gAt(88, 0, 0.62, benchw34()), 1.02), "turns the meaning around", '<span id="e1a" class="wn34">is dry</span> → ' + wd("isn't", "e1b") + " dry") +
      row(2, "p", nt("n't"), "= not", im(don34("isnt", 0, -4, 1.25)), "the letter " + lt("o") + " leaves", wd("isn't", "e2a") + wd("aren't", "e2b") + wd("didn't", "e2c") + wd("don't", "e2d") + wd("doesn't", "e2e")) +
      row(3, "p", nt("can't"), "", im(don34("cant", 0, -4, 1.2)), lt("n") + " and " + lt("o") + " leave", '<b class="wa33">can</b> <b class="wb33">not</b> = ' + wd("can't", "e3")) +
      row(4, "p", nt("won't"), "", im(won34(0, -4, 1.2)), "learn it by heart", '<b class="wa33">will</b> <b class="wb33">not</b> = ' + wd("won't", "e4")) +
      row(5, "a", nt("don't") + "<br>" + nt("doesn't"), "", im(gAt(-92, 40, 0.84, row34(2, function () { return duck18({}); }, 62)) + gAt(66, 40, 0.8, turt28({})), 1), "more than one, I, you: " + wd("don't", "e5a"), '<span class="mn">one: ' + wd("doesn't", "e5b") + "</span>"); SFX.ding();
  }
  function lit34(n, key, m) { return function () { if (!$("poster")) sheet34(); $("pr_" + n).classList.add("lit"); SFX.pop(); Object.keys(m).forEach(function (id) { var a = wAt(key, m[id]); glow20(id, a, a + 1100); }); H9(key, 900); }; }
