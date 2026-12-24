  /* ===================== The Writer with No Hands, the lesson: letters (let32), commas, posters and sea places come from hc/whale.js ===================== */
  function speakerEl(key) { var s = SPK[key]; return s === "k" ? $("kmx") : s === "v" ? $("rep") : s === "t" ? $("prof") : $("mos") || $("mo"); }
  // how wide the words really are: the comma must stand clear of the last letter
  var CV32 = document.createElement("canvas").getContext("2d");
  try { document.fonts.load("700 40px Fredoka"); } catch (e) {}
  function wd20(t, fs) { CV32.font = "700 100px Fredoka, sans-serif"; return CV32.measureText(t).width * fs / 100 + (t ? fs * 0.08 : 0); }
  // a letter with more air under some parts (o.air "gcn": room for the round buttons), the lines are the same as in let32
  function air32(L, o) {
    if (!o.air) return let32(L, o);
    var fs = o.fs, w = o.w, y = fs * 0.55, h = "", at = {}, row = {}, only = o.only || "gbcn", H, P = [], x = Object.assign({}, o, { paper: 0 });
    "gbcn".split("").forEach(function (k) { if (only.indexOf(k) < 0) return; x.only = k; var r = let32(L, Object.assign({}, x)); y += fs * 0.68; P.push([k, r, y]); y += fs * (0.68 + 0.24 + (o.air.indexOf(k) < 0 ? 0 : k === "n" ? 0.5 : 0.9)); });
    H = y + fs * 0.31;
    P.forEach(function (p) { var k = p[0], r = p[1], d = p[2] - H / 2 - r.row[k][1], q = r.row[k]; h += gAt(0, d, 1, r.h); row[k] = [q[0], q[1] + d, q[2], q[3]]; if (r.at[k]) at[k] = [r.at[k][0], r.at[k][1] + d]; });
    return { h: R30(-w / 2, -H / 2, w, H, 7, "#FFFDF2", "#B98A2E", 4) + '<path d="M' + (w / 2 - 22) + " " + -H / 2 + " V" + (-H / 2 + 22) + " H" + w / 2 + 'Z" fill="#F0DDAA"' + s19("#B98A2E", 3) + "/>" + h, w: w, H: H, at: at, row: row };
  }
  // a rock at the shore to stand on
  function rock32(x, w) { return '<path d="M' + (x - w) + " 336 Q" + (x - w * 0.9) + " 306 " + (x - w * 0.4) + " 304 Q" + x + " 298 " + (x + w * 0.45) + " 305 Q" + (x + w * 0.92) + " 308 " + (x + w) + ' 336Z" fill="#8C93B0"' + s19("#4A4F6E", 4) + "/>"; }
  function sti30(h) { return '<g class="still29">' + h + "</g>"; }
  function kimP(x, y, s, a, f) { return '<g id="kmx">' + gAt(x, y, s, '<g class="tk30">' + who22("Kim")(a || "", f || "") + "</g>") + "</g>"; }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(sea32({ t: "storm", lh: 500 }) + gAt(330, 236, 1.5, '<g class="bob30">' + bot32({ cork: 1 }) + "</g>") + front32("storm") + gAt(110, 322, 1.7, who22("Kim")("up", "o")) + gAt(236, 324, 1.3, np23(mo(0, 0, 1)))) + "</svg>"; }
  /* ---------- sounds ---------- */
  SFX.png32 = function () { [0, 0.75].forEach(function (d, i) { bz(1480, d, 0.9, "sine", 0.16 / (i + 1)); bz(740, d, 0.6, "sine", 0.06 / (i + 1)); }); };
  SFX.sil32 = function () { [[523, 0], [659, 0.11], [784, 0.22], [1047, 0.33], [784, 0.44], [659, 0.55], [587, 0.66], [698, 0.77], [880, 0.88], [698, 0.99], [523, 1.1], [1047, 1.32]].forEach(function (n, i) { bz(n[0], n[1], 0.1, "triangle", 0.2); if (i % 2 === 0) bz(i % 4 ? 196 : 131, n[1], 0.1, "square", 0.05); }); };
  SFX.stm32 = function () { SFX.drum(); bz(70, 0, 0.25, "sine", 0.6); bz(180, 0, 0.08, "square", 0.14); };
  SFX.pup32 = function () { [[523, 0], [659, 0.32], [784, 0.64], [659, 0.96], [698, 1.28], [587, 1.6], [523, 1.92]].forEach(function (n) { bz(n[0], n[1], 0.6, "sine", 0.13); bz(n[0] * 2, n[1], 0.3, "sine", 0.05); }); };
  SFX.nws32 = function () { [[784, 0], [784, 0.12], [784, 0.24], [1047, 0.36], [988, 0.6], [1175, 0.74]].forEach(function (n) { bz(n[0], n[1], 0.15, "sawtooth", 0.06); bz(n[0] / 2, n[1], 0.15, "square", 0.05); }); };
  SFX.gst32 = function () { var c = ac(); if (!c) return; var t = c.currentTime, n = noise(c, 1.5), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.Q.value = 2; f.frequency.setValueAtTime(300, t); f.frequency.linearRampToValueAtTime(1100, t + 0.6); f.frequency.linearRampToValueAtTime(260, t + 1.4); n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.3, 0.5, 1.1); n.start(t); };
  SFX.far32 = function () { var c = ac(); if (!c) return; [[330, 440, 0], [440, 294, 1.3], [294, 392, 2.5]].forEach(function (q) { var t = c.currentTime + q[2], o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(q[0], t); o.frequency.linearRampToValueAtTime(q[1], t + 1); o.connect(g); g.connect(c.destination); env(c, g, t, 0.25, 0.14, 0.95); o.start(t); o.stop(t + 1.4); }); };
  SFX.fls32 = function () { [784, 1047, 1568].forEach(function (f, i) { bz(f, i * 0.07, 0.5, "sine", 0.14); }); };
  SFX.nig32 = function () { [[196, 0], [247, 0.5], [294, 1], [370, 1.5]].forEach(function (n) { bz(n[0], n[1], 1.6, "sine", 0.12); }); };
  SFX.air32 = function () { var c = ac(); if (!c) return; [[500, 1500, 0], [1500, 400, 0.75]].forEach(function (q) { var t = c.currentTime + q[2], n = noise(c, 0.7), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.setValueAtTime(q[0], t); f.frequency.linearRampToValueAtTime(q[1], t + 0.6); n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.15, 0.3, 0.5); n.start(t); }); };
  SFX.pen32 = function () { [660, 780, 700, 860].forEach(function (f, i) { bz(f, i * 0.13, 0.09, "sine", 0.12); }); };
  /* ---------- the letter on the stage and the places where a comma can go ---------- */
  var LT = null;
  // a letter with its middle at (x, y); it stays there and can be drawn again with other settings
  function letP(L, x, y, o) { var r = air32(L, o); LT = { L: L, x: x, y: y, o: o, r: r }; setG("lt", "<g>" + gAt(x, y, 1, r.h) + "</g>"); return r; }
  function reL(o) { LT.o = Object.assign({}, LT.o, o); LT.r = air32(LT.L, LT.o); setG("lt", "<g>" + gAt(LT.x, LT.y, 1, LT.r.h) + "</g>"); }
  // the place after word n (0: after the last word) of the part k: where the comma is on the line, where the round button is under the line
  function pos32(k, n) { var r = LT.r.row[k], W = LT.L[k].split(" "), last = !n || n === W.length, t = n ? W.slice(0, n).join(" ") : LT.L[k], x = r[0] + wd20(t, r[3]) + r[3] * (last ? 0.34 : 0.14); return { x: LT.x + x, y: LT.y + r[1], by: LT.y + r[1] + r[3] * 0.92 }; }
  function pad32(i, p) { return '<g id="g' + i + '" class="pad32"><g>' + gAt(p.x, p.by, 1, '<g class="pls32"><path d="M0 -17 L9 -6 H-9Z" fill="#E08A00"/><circle cy="4" r="12" fill="#FFF1A8"' + s19("#E08A00", 4) + "/></g>") + "</g>" + '<rect x="' + (p.x - 27) + '" y="' + (p.y - 12) + '" width="54" height="' + (p.by - p.y + 38) + '" fill="#fff" fill-opacity="0"/></g>'; }
  function cmd32(H) { return '<g id="cmd" class="mvT" style="transform:translate(0px,0px)"><g>' + gAt(H[0], H[1], 1, '<g class="wig32">' + com32(H[2] || 1.15, { box: 1 }) + "</g>") + "</g></g>"; }
  /* put the comma in: drag it to a round button or tap a button. q.P: [[part, word]...], q.need: the right ones, q.H: home of the comma, q.nos, q.land(i, left), q.bad(i) */
  function comTask(q, cb) {
    var U = base21(q), T = U.T, P = q.P.map(function (p) { return pos32(p[0], p[1]); }), left = q.need.slice(), off = {}, H = q.H, c, k = 1;
    T.kind = "spot"; T.ids = q.P.map(function (p, i) { return i; }); T.need = q.need.slice(); T.nk = q.nos.map(function (n) { return n && n[0]; });
    setG("its", P.map(function (p, i) { return pad32(i, p); }).join("") + cmd32(H)); c = $("cmd"); c.classList.add("grabT");
    function mv(x, y, ms) { c.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; c.style.transform = "translate(" + x + "px," + y + "px)"; }
    function go(i) {
      if (!U.ok(i) || off[i]) return; U.stop(); if (off[i]) return; U.busy = true; T.ready = false; chEl.innerHTML = ""; var p = P[i], dx = p.x - H[0], dy = p.y - H[1], g;
      if (left.indexOf(i) >= 0) {
        mv(dx, dy, 380); later(function () { off[i] = 1; left.splice(left.indexOf(i), 1); g = $("g" + i); if (g) g.style.display = "none"; mv(0, 0, 0); if (!left.length) setG("its", ""); q.land(i, left.length); sparkle(p.x, p.y, true); SFX.click(); if (left.length) { T.ready = true; U.busy = false; U.hint(); } else { U.busy = true; U.yes(cb); } }, 400);
      } else {
        mv(dx * 0.72, dy * 0.72 - 10, 300); later(function () { c.firstChild.classList.add("bnc32"); (q.bad || function () { SFX.boing(); })(i); }, 310); later(function () { c.firstChild.classList.remove("bnc32"); mv(0, 0, 250); }, 1500);
        U.no(q.nos[i], 1450, function () { off[i] = 1; g = $("g" + i); if (g) g.classList.add("offT"); if (q.back) q.back(i); }, i);
      }
    }
    P.forEach(function (p, i) { $("g" + i).addEventListener("pointerdown", function (ev) { ev.preventDefault(); go(i); }); });
    c.addEventListener("pointerdown", function (ev) {
      if (!U.ok()) return; ev.preventDefault(); var b = $("sv").getBoundingClientRect(), sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0; k = 600 / b.width; c.firstChild.classList.add("hld32");
      function m(e) { dx = (e.clientX - sx) * k; dy = (e.clientY - sy) * k; if (U.live()) mv(dx, dy, 0); }
      function up() { document.removeEventListener("pointermove", m); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (!U.live()) return; c.firstChild.classList.remove("hld32"); var best = -1, bd = 58; P.forEach(function (p, i) { if (off[i]) return; var x = H[0] + dx - p.x, y = H[1] + dy - p.y, d = Math.min(Math.sqrt(x * x + y * y), Math.sqrt(x * x + Math.pow(H[1] + dy - p.by, 2))); if (d < bd) { bd = d; best = i; } }); if (best >= 0 && U.ok(best)) go(best); else { mv(0, 0, 300); SFX.whoosh(); } }
      document.addEventListener("pointermove", m); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  /* put pieces in order: q.B: the pieces [{h, x, y}], q.ord: their right order, q.to: [x, y] for a drop, q.put(n): draws the first n pieces, q.no */
  function ordTask(q, cb) {
    var U = base21(q), T = U.T, n = 0; T.kind = "order"; T.ord = q.ord; T.to = q.to; T.nk = q.no[0];
    setG("its", q.B.map(function (b, i) { return itm("b" + i, gAt(b.x, b.y, 1, '<g class="pc32">' + b.h + "</g>")); }).join(""));
    q.B.forEach(function (b, i) {
      var e = $("b" + i); e.classList.add("grabT");
      function mv(x, y, ms) { e.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; e.style.transform = "translate(" + x + "px," + y + "px)"; }
      function pick() {
        U.stop(); if (i === q.ord[n]) { n++; T.n = n; SFX.pop(); e.style.display = "none"; q.put(n); if (n === q.ord.length) { U.lock(); later(function () { U.yes(cb); }, 500); } }
        else { U.busy = true; T.ready = false; chEl.innerHTML = ""; mv(0, 0, 250); e.querySelector(".pc32").classList.add("bnc32"); SFX.boing(); later(function () { var z = e.querySelector(".pc32"); if (z) z.classList.remove("bnc32"); }, 1250); if (q.bad) q.bad(i); U.no(q.no, 1000, q.back, i); }
      }
      e.addEventListener("pointerdown", function (ev) {
        if (!U.ok(i)) return; ev.preventDefault(); var B = $("sv").getBoundingClientRect(), k = 600 / B.width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0, md = false; e.parentNode.appendChild(e);
        function m(v) { dx = (v.clientX - sx) * k; dy = (v.clientY - sy) * k; if (Math.abs(dx) + Math.abs(dy) > 7) md = true; if (md && U.live()) mv(dx, dy, 0); }
        function up() { document.removeEventListener("pointermove", m); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (!U.ok(i)) return; if (!md) return pick(); var x = b.x + dx - q.to[0], y = b.y + dy - q.to[1]; if (Math.abs(x) < q.to[2] && Math.abs(y) < q.to[3]) pick(); else { mv(0, 0, 300); SFX.whoosh(); } }
        document.addEventListener("pointermove", m); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
    });
  }
  function act9Task(q, cb) { var a = q.act9; return a === "com" ? comTask(q, cb) : a === "order" ? ordTask(q, cb) : a === "pull" ? pullTask(q, cb) : carTask(q, cb); }
  /* ---------- 0. the storm, the five posters ---------- */
  var SU = ["pir", "mer", "oct", "crab", "wha"];
  function sX(i) { return 62 + i * 119; }
  function susp32(i, o, y) { return gAt(sX(i), y || 248, 0.98, sus32(SU[i], o)); }
  function wall32() { return R30(0, 0, 600, 330, 0, "#4A4A7E") + '<path d="M0 60 H600 M0 120 H600 M0 180 H600 M0 240 H600 M0 300 H600"' + s19("#3E3E6E", 5) + "/>"; }
  // a big letter from the bottle on the wall, the posters under it. out: crossed out already
  var LW = { g: "Dear Kim", c: "Your friend", n: "~" };
  function clue32(t, o) { return let32(Object.assign({}, LW, { b: [t] }), Object.assign({ put: { g: 1, c: 1 }, smear: 1, lit: "b", w: 340, fs: 21 }, o)).h; }
  function CLU32(key, t, out, ans, en, zh, ok, okzh, no) {
    var R = [0, 1, 2, 3, 4].filter(function (i) { return out.indexOf(i) < 0; });
    return [key, en, zh, function () { st28({ w: wall32(), grp: '<g class="crd30">' + gAt(300, 86, 1, clue32(t)) + "</g>", act: out.map(function (i) { return susp32(i, { out: 1 }); }).join(""), its: R.map(function (i) { return itm("p" + i, susp32(i)); }).join("") }); SFX.whoosh(); },
      { act9: "car", tp: true, items: R.map(function (i) { return "p" + i; }), ans: R.indexOf(ans), hint: "Cross out a poster <small>划掉一张海报</small>", bad: function (j) { SFX.boing(); return shkc23("p" + R[j]); },
        good: function (j) { $("p" + R[j]).firstChild.innerHTML = susp32(R[j], { out: 1 }); SFX.zap31(); SFX.stm32(); return 600; }, onOk: function () { H9(key + "ok", 700); }, ok: [key + "ok", ok, okzh], nos: R.map(function (i) { return i === ans ? null : no; }) }];
  }
  function BACK32() {
    var f = function () { var g = gget19(), k = g === null ? "j5" : "j" + g; st28({ w: room32({ night: 1 }), grp: g === null ? gAt(220, 150, 1.2, sus32("oct")) + gAt(380, 150, 1.2, sus32("wha")) : gAt(300, 160, 1.7, sus32(SU[g], { on: 1, out: g !== 2 && g !== 4 })), cast: kimP(90, 322, 1.35) + moP28(520, 322, 1.05) }); SFX.whoosh(); H9(k, 600); };
    var s = XL13.j5.concat([f]); s.pick = function () { var g = gget19(); return XL13[g === null ? "j5" : "j" + g].concat([f]); }; return s;
  }
  /* ---------- 1. the submarine between two letters ---------- */
  function subB(x, y, s) { return '<g id="sbm" class="mvT" style="transform:translate(' + x + "px," + y + 'px)">' + gAt(0, 0, s, sub32({ who: gAt(0, 2, 0.6, np23(prof(0, 0, 1))) })) + "</g>"; }
  var LA = { g: "Dear Kim", b: ["I drew a ship!"], c: "Your friend", n: "Ben" }, LB = { g: "Dear Grandma", b: ["I miss you!"], c: "Love", n: "Kim" }, LC = { g: "Dear Mo", b: ["Come and play!"], c: "Love", n: "Grandma" };
  var PK = "gbcn", SY = [92, 132, 200, 252];
  function two32(n, lit) { var o = { put: { g: 1, c: 1 }, w: 240, fs: 20, lab: PK.slice(0, n), zh: 1, lit: lit, col: 1 }; return gAt(124, 168, 1, let32(LA, o).h) + gAt(476, 168, 1, let32(LB, o).h); }
  // n: the part that is reached now (1 to 4)
  function dive32(n, key, words, e1, e2) {
    return function () {
      st28({ w: under32({ d: [0, 1, 1, 2][n - 1] }), grp: two32(n - 1), cast: subB(300, n > 1 ? SY[n - 2] : 40, 0.48) }); SFX.png32(); later(function () { put21("sbm", 300, SY[n - 1], 1300, "ease-in-out"); }, 100);
      atW(key, words, function () { setG("grp", two32(n, PK.charAt(n - 1))); SFX.ding(); }, 1, -150); H9(key, 800);
    };
  }
  function rowP32(L, X, Y, o) { var r = let32(L, o), h = {}; PK.split("").forEach(function (k) { var q = r.row[k]; h[k] = [X + q[0] - 14, Y + q[1] - o.fs * 0.74, q[2] + 30, o.fs * 1.5]; }); return h; }
  /* ---------- 2. the funny film (in color), title cards ---------- */
  function film32(h) { return '<g class="jig32">' + h + '</g><path fill-rule="evenodd" fill="#14101C" d="M0 0 H600 V330 H0Z M52 12 Q18 12 18 46 V284 Q18 318 52 318 H548 Q582 318 582 284 V46 Q582 12 548 12Z"/><path d="M52 12 Q18 12 18 46 V284 Q18 318 52 318 H548 Q582 318 582 284 V46 Q582 12 548 12Z" fill="none"' + s19("#FFC23A", 5) + "/>"; }
  function parl32() { return R30(0, 0, 600, 330, 0, "#FFD98A") + [40, 120, 200, 280, 360, 440, 520].map(function (x) { return R30(x, 0, 34, 244, 0, "#FFC96A"); }).join("") + R30(0, 244, 600, 90, 0, "#D9566A", "#7A1F33", 5) + '<path d="M0 262 H600"' + s19("#F2869A", 4) + "/>" + gAt(500, 120, 1, R30(-40, -44, 80, 88, 6, "#BDE6FF", "#8A5A08", 7) + '<path d="M-40 14 q20 -14 40 0 t40 0 V44 H-40Z" fill="#4FA3F0"/>'); }
  function card32(L, h) { return R30(0, 0, 600, 330, 0, "#1F3F7A") + R30(44, 34, 512, 262, 16, "#FFFDF2", "#C97A00", 6) + R30(56, 46, 488, 238, 10, "#FFFDF2", "#E2B95A", 3) + [[76, 66], [524, 66], [76, 264], [524, 264]].map(function (q) { return star31(q[0], q[1], 13, "#FFC23A", "#9C5E00"); }).join("") + L.map(function (t, i) { return tt9(t[0], 300, t[1], t[2], t[3] || K19, 800); }).join("") + (h || ""); }
  // Mo in front: o.red: a red face, o.puff: full cheeks, o.w: walks about
  function moR(o) { o = o || {}; var h = np23(mo(0, 0, 1)); if (o.red) h = h.replace(/(<circle cx="0" cy="-62" r="24" fill=)"#AEB8C8"/, '$1"#EF4B3A"').replace(/(<circle cx="-?26" cy="-84" r="18" fill=)"#AEB8C8"/g, '$1"#F26B5A"'); if (o.puff) h = h.replace(/<rect class="tmouth"/, '<circle cx="-19" cy="-54" r="10" fill="' + (o.red ? "#FF7A66" : "#C5CEDC") + '"/><circle cx="19" cy="-54" r="10" fill="' + (o.red ? "#FF7A66" : "#C5CEDC") + '"/><rect class="tmouth"'); return h; }
  function pap32() { return '<g transform="translate(0 -12) rotate(-3)">' + R30(-26, -20, 52, 36, 3, "#FFFDF2", "#B98A2E", 3) + '<path d="M-18 -10 H8 M-18 -2 H18 M-2 6 H16"' + s19("#8A93B0", 3) + "/></g>"; }
  function moF(x, y, s, o, c) { return '<g id="mos">' + gAt(x, y, s, '<g class="' + (c || "") + '"><g class="tk30">' + moR(o) + (o && o.nop ? "" : pap32()) + "</g></g>") + "</g>"; }
  function puffs32(x, y) { return [[0, 0, 13], [26, -14, 18], [60, -26, 24]].map(function (q, i) { return '<g class="blw32" style="animation-delay:' + i * 0.12 + 's"><circle cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" r="' + q[2] + '" fill="#fff"' + s19("#7CB4E8", 4) + "/></g>"; }).join(""); }
  // a small word tile, or the comma tile
  function pc32(t, w) { return t === "," ? com32(1.2, { box: 1 }) : R30(-(w || wd20(t, 34) + 32) / 2, -30, w || wd20(t, 34) + 32, 60, 10, "#fff", "#1D4F8F", 5) + tt9(t, 0, 12, 34, K19, 800); }
  /* ---------- 3. letters around the world ---------- */
  function envl32(k) { var S = [["#E1F4FF", snowm32, 0.52], ["#2A2F66", astro32, 0.5], ["#DFF6E6", function () { return gma30({}); }, 0.5]][k]; return R30(0, 0, 600, 330, 0, ["#7CC4F5", "#8C6FE0", "#8FD07C"][k]) + '<g class="env32">' + R30(90, 50, 420, 236, 10, "#FFF6DC", "#B98A2E", 6) + '<path d="M92 54 L300 180 L508 54"' + s19("#E2C98A", 5) + ' fill="none"/>' + R30(398, 66, 94, 104, 3, "#fff", "#B98A2E", 4) + '<svg x="404" y="72" width="82" height="92" viewBox="-41 -70 82 92">' + R30(-41, -70, 82, 92, 0, S[0]) + gAt(0, 16, S[2], S[1]()) + '</svg></g><g class="bng32">' + gAt(388, 160, 1, '<g transform="rotate(-14)"><circle r="46" fill="none"' + s19("#D6321E", 7) + '/><circle r="33" fill="none"' + s19("#D6321E", 4) + "/>" + star31(0, 0, 19, "#D6321E", "#D6321E") + "</g>") + "</g>"; }
  function snowp32() { return R30(0, 0, 600, 330, 0, "#BFE0FF") + '<path d="M0 210 Q90 120 180 190 Q280 90 400 196 Q500 140 600 200 V330 H0Z" fill="#DCEEFF"' + s19("#8FA4C4", 4) + '/><path d="M0 262 Q160 234 320 260 T600 250 V330 H0Z" fill="#fff"' + s19("#8FA4C4", 4) + "/>" + gAt(118, 306, 1.45, snowm32()) + flakes23(22); }
  function spac32() { return R30(0, 0, 600, 330, 0, "#1B1F4A") + stars31([[40, 40], [120, 90], [220, 36], [300, 110], [560, 50], [520, 150], [60, 200], [250, 220], [580, 250]]) + '<circle cx="40" cy="330" r="110" fill="#4FA3F0"' + s19("#1D4F8F", 5) + '/><path d="M-20 290 Q30 250 60 280 T120 300 Q90 340 20 330Z" fill="#6CC47A"/>' + gAt(140, 196, 1.35, '<g class="flt32">' + astro32() + "</g>"); }
  function gard32() { var i, h = mead31(); for (i = 0; i < 7; i++) h += gAt(20 + i * 92, 318 - (i % 2) * 12, 1, '<path d="M0 0 V-26"' + s19("#2F7A3A", 5) + "/>" + [0, 72, 144, 216, 288].map(function (a) { return '<circle cx="' + (10 * Math.cos(a / 57.3)).toFixed(1) + '" cy="' + (-32 + 10 * Math.sin(a / 57.3)).toFixed(1) + '" r="8" fill="' + ["#F2688A", "#FFD84D", "#fff"][i % 3] + '"' + s19(K19, 2.4) + "/>"; }).join("") + '<circle cy="-32" r="6" fill="#FFB020"/>'); return h + gAt(130, 312, 1.35, gma30({})); }
  // the envelope flies in, the stamp bangs down, then the place opens
  function trip32(k, f) { st28({ w: envl32(k) }); later(function () { SFX.stm32(); }, 520); later(f, 1500); }
  /* ---------- 4. the puppet show at sunset ---------- */
  function pup32(a, b, o) {
    o = o || {}; var X = 24, W = 300; function p(w, x, d) { return w ? '<g transform="translate(' + x + ' 150)"><g class="pup32" style="animation-delay:-' + d + 's">' + w + "</g></g>" : ""; }
    return sea32({ t: "sunset" }) + front32("sunset", 262) + '<path d="M0 306 Q160 296 320 304 T600 300 V330 H0Z" fill="#E8B87C"' + s19("#8A5A30", 4) + "/>" +
      R30(X, 60, W, 262, 8, "#5A2A6E", "#2E1244", 5) + '<svg x="' + (X + 16) + '" y="84" width="' + (W - 32) + '" height="132" viewBox="0 0 268 132">' + R30(0, 0, 268, 132, 0, "#FFE9B8") + '<path d="M0 104 Q70 84 140 102 T268 96 V132 H0Z" fill="#8FD07C"/>' + p(a, 78, 0) + p(b, 190, 0.35) + "</svg>" +
      '<g id="cur">' + curt32(o.open == null ? 1 : o.open) + "</g>" + R30(X - 8, 212, W + 16, 18, 5, "#FFC23A", "#8A5A08", 4) + [0, 1, 2, 3, 4, 5].map(function (i) { return R30(X + 2 + i * 50, 232, 46, 86, 2, i % 2 ? "#FFF1D6" : "#E5533D"); }).join("") + '<path d="M' + (X - 14) + " 84 V56 H" + (X + W + 14) + " V84" + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return " q-20.500 22 -41 0"; }).join("") + 'Z" fill="#E5533D"' + s19("#8E2415", 4) + "/>" + star31(X + W / 2, 50, 22, "#FFD84D", "#9C5E00");
  }
  function curt32(op) { var w = op ? 40 : 135; return [[40, 1], [308, -1]].map(function (q) { return '<path d="M' + q[0] + " 84 h" + q[1] * w + " q" + -q[1] * 14 + " 70 " + -q[1] * (op ? 16 : 0) + " 132 H" + q[0] + 'Z" fill="#C2331F"' + s19("#7A1408", 4) + '/><path d="M' + (q[0] + q[1] * w * 0.35) + " 88 V210 M" + (q[0] + q[1] * w * 0.65) + ' 88 V210"' + s19("#E5533D", 4) + "/>"; }).join(""); }
  function pf32(w, a, f) { return gAt(0, 0, 1.12, w === "gma" ? gma30({}) : who22(w)(a || "", f || "")); }
  function rop32() { return '<g id="rpe">' + gAt(384, 90, 1, '<g class="glw32"><path d="M0 -60 V70"' + s19("#8A5A08", 9) + '/><path d="M0 -60 V70"' + s19("#FFD84D", 4) + '/><path d="M-13 70 H13 L18 104 H-18Z" fill="#E5533D"' + s19("#8E2415", 4) + "/></g>") + '<rect x="346" y="60" width="76" height="150" fill="#fff" fill-opacity="0"/></g>'; }
  /* ---------- 5. live from the boat ---------- */
  function live32(o) {
    o = o || {}; var i, h = sea32({ t: "day" }), g = "";
    for (i = 0; i < 9; i++) g += '<path class="wnd32" style="animation-delay:-' + i * 0.23 + 's" d="M0 ' + (36 + i * 25) + ' h70 q16 0 16 -10"' + s19("#fff", 4) + ' fill="none"/>';
    return h + g + '<g class="rock32"><path d="M112 262 V70"' + s19("#5A2E12", 12) + '/><path d="M112 262 V70"' + s19("#B9764A", 6) + '/><path d="M112 72 L58 88 L112 104Z" fill="#FFC23A"' + s19("#8A5A08", 4) + '/><path d="M20 250 H232 Q222 312 190 318 H66 Q30 312 20 250Z" fill="#E5533D"' + s19("#8E2415", 5) + '/><path d="M24 268 H229"' + s19("#fff", 8) + "/>" + rep32(o.r) + "</g>" + front32("day", 294) + R30(14, 14, 84, 32, 8, "#D6321E", "#7A1408", 4) + '<circle cx="32" cy="30" r="6" fill="#fff"/>' + tt9("LIVE", 64, 37, 20, "#fff", 800);
  }
  // the reporter holds the mast; r 1: the wind takes the feet up
  function rep32(r) { var d = who22("dog")("up", "o"), m = '<path d="M26 -58 l14 -14"' + s19(K19, 7) + '/><circle cx="43" cy="-76" r="9" fill="#5B6B86"' + s19(K19, 3) + "/>"; return '<g id="rep"><g><g transform="translate(' + (r ? 128 : 160) + " " + (r ? 158 : 256) + ')"><g class="' + (r ? "hng32" : "sws32") + '"><g class="tk30">' + d + m + "</g></g></g></g></g>"; }
  /* ---------- 6. the lamp room at night ---------- */
  function desk32() { return ""; }
  // always night outside; the lamp makes the walls warm. st: rain in the window
  function lroom32(on, st) {
    var h = room32({ night: 1 }), s = stars31([[360, 58], [410, 80], [480, 56], [524, 88]]);
    if (on) h = h.replace("#4A4A7E", "#F5CF86").replace("#33335E", "#D9A24F");
    if (st) h = h.replace(s, '<path d="M366 46 l-8 22 M404 58 l-8 22 M422 88 l-6 18 M466 48 l-8 22 M500 70 l-8 22 M528 46 l-8 22 M378 92 l-6 18 M516 104 l-6 16"' + s19("#8FB4E6", 4) + "/>");
    return h + gAt(92, 316, 1.15, lamp32(on));
  }
  function horz32(on) { return sea32({ t: "night", lh: 480, on: 1 }) + (on ? '<g class="blk32"><circle cx="150" cy="186" r="7" fill="#FFF0A8"' + s19("#FFC23A", 3) + '/><circle cx="178" cy="186" r="7" fill="#FFF0A8"' + s19("#FFC23A", 3) + "/></g>" : "") + front32("night"); }
  function strp32(k, t) { var c = P32[k], w = Math.max(150, wd20(t, 27) + 36); return R30(-w / 2, -23, w, 46, 8, "#FFFDF2", "#B98A2E", 4) + tt9(t, 0, 10, 27, K19, 800); }
  /* ---------- 7. the chart; the last picture ---------- */
  function pen32() { return '<g class="bob30"><g transform="rotate(-38)"><path d="M-11 -66 Q-11 -76 0 -76 Q11 -76 11 -66 V-14 H-11Z" fill="#2F6FD6"' + s19(K19, 5) + '/><path d="M-9 -14 H9 L7 28 H-7Z" fill="#4FA3F0"' + s19(K19, 5) + '/><path d="M-11 -14 H11"' + s19("#FFD84D", 7) + '/><path d="M7 -62 H15 V-28" fill="none"' + s19("#FFD84D", 5) + '/><path d="M-8 28 H8 Q10 42 0 62 Q-10 42 -8 28Z" fill="#E3E8F0"' + s19(K19, 4) + '/><path d="M0 40 V60"' + s19(K19, 2.6) + '/><circle cy="39" r="3" fill="#1E2A4A"/></g><path class="drp32" d="M40 40 q-8 14 0 17 q9 -3 0 -17Z" fill="#1E2A8A"' + s19("#14183A", 2.4) + "/></g>"; }
  function post32x() {
    function row(n, k, t, zh, h, mean, ex) { var c = P32[k]; return '<div class="prow" id="pr_' + n + '" style="border-color:' + c[1] + ";background:" + c[2] + '"><div class="pn" style="color:' + c[1] + '">' + t + '<small style="color:#1E2A4A">' + zh + '</small></div><svg class="ptr" viewBox="0 0 300 187" preserveAspectRatio="xMidYMid meet">' + kill19(R30(0, 0, 300, 187, 0, "#BDE6FF") + gAt(150, 94, 1, h)) + '</svg><div class="pt"><span class="mn">' + mean + '</span><span class="exm">' + ex + "</span></div></div>"; }
    function nm(k, t, id) { var c = P32[k]; return '<b id="' + id + '" style="background:#fff;color:' + c[1] + '">' + t.replace(",", '<span class="pcm32">,</span>') + "</b>"; }
    function l(k) { return let32(LA, { put: { g: 1, c: 1 }, lit: k, w: 270, fs: 24 }).h; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-70 -40 150 80">' + kill19(bot32({ cork: 1 })) + "</svg>Kim's LETTER CHART" + '<svg viewBox="-60 -230 130 240">' + kill19(lh32({ on: 1 })) + "</svg></div>" +
      row(1, "b", "a letter", "信", let32(LA, { put: { g: 1, c: 1 }, col: 1, w: 270, fs: 24 }).h, "four parts", nm("g", "greeting", "e1a") + nm("b", "body", "e1b") + nm("c", "closing", "e1c") + nm("n", "name", "e1d")) +
      row(2, "g", "greeting", "称呼", l("g"), "says hello, then a comma", nm("g", "Dear Kim,", "e2")) +
      row(3, "c", "closing", "结尾敬语", l("c"), "says goodbye, then a comma", nm("c", "Your friend,", "e3")) +
      row(4, "n", "name", "名字", l("n"), "tells who wrote the letter", nm("n", "Ben", "e4")); SFX.ding();
  }
