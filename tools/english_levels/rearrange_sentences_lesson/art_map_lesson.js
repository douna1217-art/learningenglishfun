  /* ===================== The Mixed-Up Map, the lesson: ship, blocks and tasks (people and ship things come from mp/map.js) ===================== */
  function cap21(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function at21(x, y, s, h) { return gAt(x, y, s, h); }
  function moL21(x, y, s) { var h = mo(x, y, s), i = h.lastIndexOf("</g></g></g>"); return h.slice(0, i) + phat21(0, -80, 0.95) + h.slice(i); }
  function cap21m() { return '<g id="moH">' + moL21(42, 326, 0.62) + "</g>"; }
  function bolt21() { return prof(122, 324, 0.56) + gAt(128, 290, 0.5, wheel21("whl")); }
  // the parrot sits on something big under a blue cloth
  function sit21(x, y, s, o) { return '<g id="clw">' + gAt(x, y, s, cloth21("clo")) + "</g>" + parAt21(x, y - 98 * s, s, o); }
  function parAt21(x, y, s, o) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g id="par"><g>' + parr21(o || {}) + "</g></g></g>"; }
  /* ---------- the stage ---------- o: p (place html), grp, act, its, cast: "deck" (default) | "boat" | "none" | html, par: 0 no parrot, night */
  function deck21(o) {
    o = o || {}; LM.sc = null; var c = o.cast || "deck", cast = c === "deck" ? cap21m() + bolt21() : c === "boat" ? dinghy21() : c === "none" ? "" : c;
    show(svg('<rect width="600" height="330" fill="#BFE8FF"/><g id="wld">' + (o.p || scene21("deck", { night: o.night })) + '</g><g id="cst">' + cast + (c === "deck" && o.par !== 0 ? sit21(530, 320, 0.76, o.pf) : "") + '</g><g id="grp">' + (o.grp || "") + '</g><g id="act">' + (o.act || "") + '</g><g id="ui">' + (o.ui || "") + '</g><g id="its">' + (o.its || "") + '</g><g id="sb"></g><g id="fx"></g>')); board(false);
  }
  function dinghy21() { return '<g class="sng19">' + moL21(50, 296, 0.6) + prof(112, 296, 0.54) + '<path d="M2 268 H168 Q160 314 128 316 H40 Q10 314 2 268Z" fill="#B5713A"' + s19("#5A3410", 5) + '/><path d="M6 282 H163"' + s19("#5A3410", 3) + "/></g>"; }
  function sea21(o) { return scene21("sea", o); }
  // the whole ship from outside; everybody is on board
  function ship21(h) {
    return '<g class="rock21"><path d="M-20 -78 V-250"' + s19("#5A3410", 16) + '/><path d="M-20 -78 V-250"' + s19("#C98548", 9) + '/><path d="M-110 -232 Q-78 -170 -112 -112 Q-20 -92 74 -112 Q44 -170 70 -232Z" fill="#fff"' + s19("#5A3410", 4) + '/><path d="M-98 -200 Q-20 -188 60 -200 L57 -174 Q-20 -160 -93 -174Z M-98 -142 Q-20 -126 60 -142 L68 -121 Q-20 -102 -106 -121Z" fill="#E5533D"/><path d="M-116 -234 H76"' + s19("#5A3410", 9) + '/>' + (h || "") + '<path d="M-214 -82 H206 Q212 -20 160 8 H-150 Q-196 -10 -214 -82Z" fill="#B5713A"' + s19("#5A3410", 5) + '/><path d="M-206 -54 H203 M-194 -28 H190"' + s19("#5A3410", 3) + '/><path d="M-222 -84 H214"' + s19("#5A3410", 14) + '/><path d="M-222 -84 H214"' + s19("#FFD84D", 7) + '/><g fill="#6DC1F5"' + s19("#5A3410", 4) + '><circle cx="-110" cy="-41" r="11"/><circle cx="-20" cy="-41" r="11"/><circle cx="70" cy="-41" r="11"/></g></g>';
  }
  function crew21(o) { o = o || {}; return moL21(-164, -86, 0.56) + prof(-104, -86, 0.42) + gAt(66, -86, 0.68, who21("Ben")(o.arm || "wave", "")) + gAt(168, -86, 0.5, cloth21("clo")) + parAt21(168, -135, 0.5, {}); }
  function sail21(o) { return deck21(Object.assign({ cast: "none", p: scene21("sea").replace(/<g fill="#fff">/, '<g fill="#fff" class="drf21">'), grp: '<g id="shp" class="mv" style="transform:translate(300px,302px)">' + ship21(crew21(o)) + "</g>" + waves21(300, "#4FB3F0", "#1D6FB0") }, o)); }
  /* ---------- pictures ---------- */
  function pc21(id, x, y, w, h, vb, inn, o) { o = o || {}; return '<g id="' + id + '"><rect x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14 + (o.t ? 24 : 0)) + '" rx="12" fill="' + (o.f || "#fff") + '"' + s19(o.c || "#5A3410", o.c ? 7 : 5) + '/><svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + vb + '" preserveAspectRatio="xMidYMid slice">' + inn + "</svg>" + (o.t ? tt9(o.t, x + w / 2, y + h + 21, 19, "#5A3410", 800) : "") + "</g>"; }
  function feather21() { return '<path d="M-26 22 Q-16 -14 26 -26 Q24 6 -14 18Z" fill="#EF4B3A"' + s19("#8E1B12", 3.5) + '/><path d="M-34 32 Q-10 6 16 -16"' + s19("#8E1B12", 3) + ' fill="none"/>'; }
  function foot21(x, y) { return '<g transform="translate(' + x + " " + y + ')" fill="#5A3410"><ellipse rx="7" ry="4.500"/><circle cx="9" cy="-4" r="2"/><circle cx="11" cy="0" r="2"/><circle cx="9" cy="4" r="2"/></g>'; }
  // A walks behind, B walks in front, to the right
  function fol21(a, b) { return '<g class="fp21">' + [-150, -118, 6].map(function (x, i) { return foot21(x, i % 2 ? 2 : -4); }).join("") + "</g>" + walk21(a, b); }
  function clue21() { return scene21("deck", { night: 1 }) + gAt(488, 256, 0.42, map21("cm", 3)) + gAt(290, 318, 1.12, '<g class="in21">' + fol21("monkey", "parrot") + "</g>"); }
  function nop21(h) { return kill19(h); }
  function mess21(n) { // the words lie all over the map
    return [["kicks", 216, 78, -12], ["Ben", 326, 60, 9], ["today", 424, 118, -8], ["the ducks", 240, 164, 10], ["at night", 366, 184, -9]].slice(0, n || 5).map(function (a, i) { return '<g transform="translate(' + a[1] + " " + a[2] + ") rotate(" + a[3] + ')"><g class="tmb21" style="animation-delay:-' + i * 0.3 + 's">' + block21("mw" + i, a[0], 0, 0, { fs: 27 }) + "</g></g>"; }).join("");
  }
  function clock21() { return '<circle r="17" fill="#fff"' + s19(D21.when[1], 5) + '/><path d="M0 -10 V0 L8 5" fill="none"' + s19(D21.when[1], 4) + "/>"; }
  /* ---------- a label right under the words it explains, in their colour ---------- L: [[first block, last block, kind]] */
  var LB21 = { who: ["who", "谁"], act: ["what they do", "做什么"], when: ["when", "什么时候"], where: ["where", "在哪里"] };
  function lb21(a, b, k) { var R = ROW21, A = R.P[a], Z = R.P[b], x0 = A.x - A.w / 2, x1 = Z.x + Z.w / 2, c = D21[k][1], t = LB21[k], y = R.y + R.fs * 0.875 + 7, w = Math.max(w14(t[0], 25), t[1].length * 20) + 26, m = Math.min(Math.max((x0 + x1) / 2, w / 2 + 6), 594 - w / 2); return '<g id="lb_' + k + '"><path d="M' + (x0 + 5) + " " + y + " v7 H" + (x1 - 5) + ' v-7" fill="none"' + s19(c, 5) + '/><g class="cldn16"><rect x="' + (m - w / 2) + '" y="' + (y + 11) + '" width="' + w + '" height="56" rx="13" fill="' + D21[k][2] + '"' + s19(c, 4.5) + "/>" + tt9(t[0], m, y + 36, 25, c, 800) + tt9(t[1], m, y + 59, 19, K19, 700) + "</g></g>"; }
  function addLb21(a, b, k) { var u = $("ui"); if (!u || $("lb_" + k)) return; u.insertAdjacentHTML("beforeend", lb21(a, b, k)); SFX.pop(); }
  function term21(t, zh, x, y, w, c) { return term20(t, zh, x, y, w, c); }
  /* ---------- the word blocks: one row ---------- */
  var ROW21 = null;
  function lay21(L, o) {
    o = o || {}; var fs = o.fs || 29, g = o.gap == null ? 9 : o.gap, mx = o.w || 580, W, ws, x;
    for (;;) { ws = L.map(function (t) { return wid21(t, fs) - fs * 0.12; }); W = ws.reduce(function (a, b) { return a + b + g; }, -g); if (W <= mx) break; fs *= 0.97; }
    x = (o.x || 300) - W / 2; return { fs: fs, y: o.y || (o.rope > -1 ? 47 : 38), P: ws.map(function (w) { var c = x + w / 2; x += w + g; return { x: c, w: w }; }) };
  }
  function rw21(L, K, o) { o = o || {}; var R = lay21(L, o), pre = o.id || "b"; ROW21 = R; return L.map(function (t, i) { return bl21(pre + i, t, R.P[i].x, R.y, { fs: R.fs, w: R.P[i].w, k: K && K[i], rope: o.rope === i }); }).join(""); }
  function bl21(id, t, x, y, o) { var h = block21(id, t, x, y, o), H = o.fs * 1.75; return h.replace(/<g id="[^"]*b">/, function (m) { return m + ""; }).replace(/<\/g><\/g>$/, '</g><rect x="' + (-o.w / 2 - 4) + '" y="' + (-H / 2 - 9) + '" width="' + (o.w + 8) + '" height="' + (H + 18) + '" fill="#fff" fill-opacity="0"/></g>'); }
  // the texts of blocks B in the order o: a capital letter first, a full stop at the end
  function tx21(B, o) { return o.map(function (i, n) { return (n ? B[i][0] : cap21(B[i][0])) + (n === o.length - 1 ? "." : ""); }); }
  function ks21(B, o) { return o.map(function (i) { return B[i][1]; }); }
  function top21(B, o, x) { x = x || {}; if (x.col !== 0) x.K = ks21(B, o); setG("sb", rw21(tx21(B, o), x.K, x)); }
  function put21(id, x, y, ms, e) { var b = $(id); if (!b) return; b.style.transition = ms ? "transform " + ms + "ms " + (e || "ease-out") : "none"; if (ms) void b.getBoundingClientRect(); b.style.transform = "translate(" + x + "px," + y + "px)"; }
  function litB21(key, B, o, plus) { var m = {}; o.forEach(function (i, n) { m["b" + n] = B[i][0]; }); light20(key, m, plus); }
  /* ---------- what every block task shares: a wrong try is explained, then the question is read again ---------- */
  function base21(q) {
    var my = run, U = { busy: false, re: false, live: function () { return my === run; } };
    U.T = window.__t = { kind: q.act9, ready: true };
    U.hint = function () { chEl.innerHTML = '<div class="taphint">👆 ' + q.hint + "</div>"; }; U.hint();
    U.ok = function () { return !U.busy && !paused && my === run; };
    U.stop = function () { if (U.re) { U.re = false; player.pause(); LITK = ""; if (player.onended) player.onended(); } };
    U.lock = function () { U.stop(); U.busy = true; U.T.ready = false; chEl.innerHTML = ""; };
    U.no = function (no, ms, back) { SFX.buzz(); caption(no[1], no[2]); wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; if (back) back(); wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); U.busy = false; U.T.ready = true; U.T.again = (U.T.again || 0) + 1; U.hint(); U.re = true; say(q.ask[0], function () { U.re = false; }); }, 400); }); }, ms || 0); };
    U.yes = function (cb) { SFX.ding(); finish9(q, my, (q.good && q.good()) || 0, cb); };
    return U;
  }
  // press on a block: tap() or drop(dx, dy)
  function grab21(id, U, home, tap, drop) {
    var e = $(id); e.classList.add("grabT");
    e.addEventListener("pointerdown", function (ev) {
      if (!U.ok()) return; ev.preventDefault(); var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0, mvd = false, h = home();
      function mv(m) { dx = (m.clientX - sx) * k; dy = (m.clientY - sy) * k; if (!mvd && Math.abs(dx) + Math.abs(dy) > 8) { mvd = true; e.parentNode.appendChild(e); } if (mvd) put21(id, h[0] + dx, h[1] + dy, 0); }
      function up() { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (!U.ok()) return; if (mvd) drop(h[0] + dx, h[1] + dy); else tap(); }
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  /* ---------- 1. put the blocks in order ---------- q: B [[text, colour]], right [indices], why(order) → { n: which explanation, act: f → ms }, good */
  function ord21(q) { // the picture of the task
    var B = q.B, mw = 0, fs = 29, n = B.length, X; for (;;) { mw = Math.max.apply(null, B.map(function (b) { return wid21(b[0], fs) - fs * 0.12; })); if (mw * n + 12 * (n + 1) <= 588) break; fs *= 0.97; }
    var sw = Math.max(mw + 6, 150); X = B.map(function (b, i) { return 300 + (i - (n - 1) / 2) * (sw + 9); }); q.G = { X: X, y0: 36, y1: 98, fs: fs };
    return X.map(function (x, i) { return '<g><rect x="' + (x - sw / 2) + '" y="' + (36 - fs * 0.95) + '" width="' + sw + '" height="' + fs * 1.9 + '" rx="13" fill="#FFF7DC"' + s19("#8A5A08", 4) + "/>" + tt9(i + 1, x, 36 + fs * 0.36, fs, "#B57E42", 800) + "</g>"; }).join("");
  }
  function ordB21(q) { var G = q.G; return q.B.map(function (b, i) { return bl21("b" + i, b[0], G.X[i], G.y1, { fs: G.fs, w: wid21(b[0], G.fs) - G.fs * 0.12 }); }).join(""); }
  function ordTask21(q, cb) {
    var U = base21(q), G = q.G, n = q.B.length, S0 = [], T = U.T; T.right = q.right; T.n = n; T.X = G.X; T.y0 = G.y0; T.slots = S0;
    function pos(i) { var s = S0.indexOf(i); return s >= 0 ? [G.X[s], G.y0] : [G.X[i], G.y1]; }
    function all(ms) { q.B.forEach(function (b, i) { var p = pos(i); put21("b" + i, p[0], p[1], ms || 260); }); }
    function place(i, s) {
      U.stop(); var o = S0.indexOf(i); if (o >= 0) S0[o] = undefined; if (s != null) S0[s] = i; all(); SFX.tap();
      var free = q.B.map(function (b, j) { return j; }).filter(function (j) { return S0.indexOf(j) < 0; });
      if (free.length > 1) return; U.lock();
      later(function () { if (free.length) { for (s = 0; s < n; s++) if (S0[s] === undefined) { S0[s] = free[0]; break; } all(); SFX.tap(); } later(judge, 330); }, 280);
    }
    function judge() {
      var o = S0.slice(0, n);
      if (o.join() === q.right.join()) { setG("ui", ""); top21(q.B, o); SFX.click(); U.yes(cb); return; }
      var w = q.why(o), ms = 480;
      function apart() { q.B.forEach(function (b, i) { cls("b" + i, "shk21", false); put21("b" + i, G.X[i], G.y1 + 46, 200); }); S0.length = 0; SFX.boing(); later(function () { all(280); }, 210); }
      if (w.act) { ms = w.act(); later(apart, ms); } else { q.B.forEach(function (b, i) { cls("b" + i, "shk21"); }); later(apart, ms); }
      U.no(q.nos[w.n], w.act ? 250 : ms + 200, function () { if (w.act && q.back) q.back(); });
    }
    q.B.forEach(function (b, i) {
      grab21("b" + i, U, function () { return pos(i); }, function () { if (S0.indexOf(i) >= 0) return place(i, null); for (var s = 0; s < n; s++) if (S0[s] === undefined) return place(i, s); },
        function (x, y) { var b0 = -1, bd = 78; G.X.forEach(function (X, s) { var d = Math.sqrt((x - X) * (x - X) + (y - G.y0) * (y - G.y0)); if (d < bd) { bd = d; b0 = s; } }); if (b0 < 0) { if (S0.indexOf(i) >= 0) place(i, null); else { all(300); SFX.whoosh(); } } else place(i, b0); });
    });
  }
  /* ---------- 2. two blocks change places ---------- q: B, from [order], to [order] */
  function swapTask21(q, cb) {
    var U = base21(q), P = ROW21.P, y = ROW21.y, sel = -1, T = U.T, ends = [0, P.length - 1]; T.ends = ends;
    function home() { P.forEach(function (p, i) { put21("b" + i, p.x, y, 260); }); }
    function go() {
      U.lock(); P.forEach(function (p, i) { cls("b" + i, "lift21", false); }); put21("b0", P[ends[1]].x, y + 34, 260); put21("b" + ends[1], P[0].x, y - 8, 260); SFX.whoosh();
      later(function () { put21("b0", P[ends[1]].x, y, 160); put21("b" + ends[1], P[0].x, y, 160); }, 280); later(function () { top21(q.B, q.to); U.yes(cb); }, 480);
    }
    function mid(i) { U.stop(); cls("b" + i, "shk21"); SFX.buzz(); later(function () { cls("b" + i, "shk21", false); }, 350); }
    P.forEach(function (p, i) {
      grab21("b" + i, U, function () { return [p.x, y]; }, function () {
        if (ends.indexOf(i) < 0) return mid(i); U.stop(); if (sel < 0) { sel = i; cls("b" + i, "lift21"); SFX.tap(); return; } if (sel === i) { sel = -1; cls("b" + i, "lift21", false); return; } go();
      }, function (x, yy) { if (ends.indexOf(i) < 0) { home(); return mid(i); } var o = P[ends[0] === i ? ends[1] : ends[0]]; if (Math.abs(x - o.x) < o.w / 2 + 40 && Math.abs(yy - y) < 70) go(); else { home(); SFX.whoosh(); } });
    });
  }
  /* ---------- 3. one block moves to the front ---------- q: B, from [0, 1, 2], ans (place in the row), to, nos, rope */
  function frontSpot21(L) { return '<g id="spt"><rect x="' + (L - 26) + '" y="14" width="42" height="48" rx="11" fill="#FFD84D"' + s19("#A8620A", 4) + '/><path d="M' + (L - 5) + ' 24 V46 M' + (L - 14) + " 38 L" + (L - 5) + " 49 L" + (L + 4) + ' 38" fill="none"' + s19("#8A4B0C", 6) + "/></g>"; }
  function frontRow21(B, o, rope) { setG("sb", rw21(tx21(B, o), null, { x: 324, w: 524, rope: rope })); var R = ROW21; setG("ui", frontSpot21(R.P[0].x - R.P[0].w / 2 - 28)); }
  function toFront21(B, from, to, i, done) { // the block flies to the front, the others make room
    var L = lay21(tx21(B, to), { rope: 0 }), y = ROW21.y; setG("ui", ""); from.forEach(function (b, n) { var k = to.indexOf(b); put21("b" + n, L.P[k].x, L.y, 420); }); SFX.whoosh(); later(done, 470);
  }
  function frontTask21(q, cb) {
    var U = base21(q), P = ROW21.P, y = ROW21.y, T = U.T; T.ans = q.ans; T.n = P.length; T.x = P[0].x - P[0].w / 2 - 30;
    function home(ms) { P.forEach(function (p, i) { put21("b" + i, p.x, y, ms || 300); }); }
    function pick(i) {
      U.lock();
      if (i === q.ans) return toFront21(q.B, q.from, q.to, i, function () { top21(q.B, q.to, { rope: q.rope == null ? -1 : 0 }); U.yes(cb); });
      if (i > 0) { var o = [q.from[i]].concat(q.from.filter(function (b, n) { return n !== i; })), L = lay21(o.map(function (b) { return q.B[b][0]; }), {}); setG("ui", ""); q.from.forEach(function (b, n) { put21("b" + n, L.P[o.indexOf(b)].x, y, 300); }); }
      later(function () { P.forEach(function (p, n) { cls("b" + n, "shk21", i > 0 || n === i); }); }, i ? 310 : 0);
      later(function () { P.forEach(function (p, n) { cls("b" + n, "shk21", false); if (i) put21("b" + n, p.x + (n - 1) * 26, y + 50 + n * 9, 200); }); SFX.boing(); }, i ? 720 : 400);
      later(function () { home(); setG("ui", frontSpot21(P[0].x - P[0].w / 2 - 28)); }, i ? 960 : 420);
      U.no(q.nos[i], i ? 1150 : 500);
    }
    P.forEach(function (p, i) { grab21("b" + i, U, function () { return [p.x, y]; }, function () { pick(i); }, function (x, yy) { if (x - p.w / 2 < T.x + 40 && Math.abs(yy - y) < 80 && (i || x < p.x - 20)) pick(i); else { home(); SFX.whoosh(); } }); });
  }
  /* ---------- 4. a rope goes round a group ---------- q: W [words], want [a, b], nos [left behind, too much], B/from/to: the same sentence in groups */
  function capW21(W) { return W.map(function (w, i) { return (i ? w : cap21(w)) + (i === W.length - 1 ? "." : ""); }); }
  function ropeRow21(W) { setG("sb", rw21(capW21(W), null, { gap: 7 })); }
  function lasso21(a, b) { var A = ROW21.P[a], Z = ROW21.P[b], x0 = A.x - A.w / 2 - 7, w = Z.x + Z.w / 2 + 7 - x0, h = ROW21.fs * 1.75 + 14; return '<g id="las" class="mv" style="transform:translate(' + (x0 + w / 2) + "px," + ROW21.y + 'px)"><g><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="16" fill="none"' + s19("#5A3410", 10) + '/><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="16" fill="none"' + s19("#E8B45A", 5) + '/><path d="M' + (w / 2 - 6) + " " + (h / 2) + ' q-20 20 -22 5 q2 -9 22 -5 q20 20 22 5 q-2 -9 -22 -5Z" fill="#E8B45A"' + s19("#5A3410", 3) + "/></g></g>"; }
  function ropeTask21(q, cb) {
    var U = base21(q), P = ROW21.P, y = ROW21.y, st = -1, en = -1, tk = 0, T = U.T; T.want = q.want; T.n = P.length;
    function near(x) { var b = 0, d = 1e9; P.forEach(function (p, i) { var z = Math.max(0, Math.abs(x - p.x) - p.w / 2); if (z < d) { d = z; b = i; } }); return b; }
    function show2(a, b) { setG("act", lasso21(Math.min(a, b), Math.max(a, b))); }
    function done(a, b) {
      var lo = Math.min(a, b), hi = Math.max(a, b); st = en = -1; tk++; U.lock(); show2(lo, hi); SFX.click();
      if (lo === q.want[0] && hi === q.want[1]) {
        later(function () { setG("act", ""); var o = q.from; setG("sb", rw21(tx21(q.B, o), q.go ? null : ks21(q.B, o).map(function (k, i) { return i === o.length - 1 ? k : ""; }), { rope: o.length - 1 })); SFX.chime(); if (!q.go) return U.yes(cb); later(function () { toFront21(q.B, o, q.to, o.length - 1, function () { top21(q.B, q.to, { rope: 0 }); U.yes(cb); }); }, 350); }, 350); return;
      }
      var L = $("las"), lx = +/translate\(([-\d.]+)px/.exec(L.style.transform)[1];
      function mv(dx, dy, ms, e) { put21("las", lx + dx, y + dy, ms, e); for (var i = lo; i <= hi; i++) put21("b" + i, P[i].x + dx, y + dy, ms, e); }
      later(function () { mv(-34, 34, 300); SFX.whoosh(); }, 300); later(function () { mv(-60, 330, 480, "ease-in"); }, 640);
      later(function () { SFX.splash(); fx('<g class="pop" fill="#fff"' + s19("#1D6FB0", 3) + '><circle cx="' + (lx - 80) + '" cy="292" r="12"/><circle cx="' + (lx - 44) + '" cy="272" r="16"/><circle cx="' + (lx - 6) + '" cy="292" r="12"/></g>'); setG("act", ""); }, 1060);
      later(function () { for (var i = lo; i <= hi; i++) put21("b" + i, P[i].x, y, 480); SFX.boing(); }, 1500);
      U.no(q.nos[lo >= q.want[0] && hi <= q.want[1] ? 0 : 1], 1700);
    }
    // one word after the other: the rope grows with every tap; the whole group is tied at once, anything else after a short wait
    function add(i) { var n = ++tk; if (st < 0) { st = en = i; return; } st = Math.min(st, i); en = Math.max(en, i); show2(st, en); if (st === q.want[0] && en === q.want[1]) return done(st, en); later(function () { if (n === tk && st >= 0 && U.ok()) done(st, en); }, 2600); }
    P.forEach(function (p, i) {
      var e = $("b" + i); e.classList.add("grabT");
      e.addEventListener("pointerdown", function (ev) {
        if (!U.ok()) return; ev.preventDefault(); U.stop(); var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, mvd = false, z = i;
        if (st < 0) show2(i, i);
        function mv(m) { if (Math.abs(m.clientX - sx) > 9) mvd = true; if (mvd && st < 0) { var r = $("sv").getBoundingClientRect(), nz = near((m.clientX - r.left) * k); if (nz !== z) { z = nz; show2(i, z); SFX.tap(); } } }
        function up() { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); if (!U.ok()) return; if (st < 0 && mvd && z !== i) return done(i, z); SFX.tap(); add(i); }
        document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
    });
  }
  function act9Task(q, cb) { var a = q.act9; return a === "pull" ? pullTask(q, cb) : a === "ord" ? ordTask21(q, cb) : a === "swap" ? swapTask21(q, cb) : a === "front" ? frontTask21(q, cb) : a === "rope" ? ropeTask21(q, cb) : carTask(q, cb); }
  /* ---------- the votes ---------- */
  var SUS21 = ["monkey", "cat", "parrot"], VX21 = [108, 300, 492];
  function face21(i) { return '<svg x="-46" y="-46" width="92" height="84" viewBox="' + (i === 2 ? "-34 -116 68 62" : "-38 -115 76 69") + '">' + who21(SUS21[i])("", "") + "</svg>"; }
  function vote21(i, on, y) { var x = VX21[i]; y = y || 24; return '<rect x="' + (x - 78) + '" y="' + y + '" width="156" height="138" rx="18" fill="' + (on ? "#FFE98A" : "#fff") + '"' + s19(on ? "#E5533D" : K19, on ? 7 : 5) + "/>" + gAt(x, y + 58, 1.04, face21(i)) + tt9(SUS21[i], x, y + 125, 29, K19, 800); }
  function VOTE21(key, en, zh, n, ok, okzh, o) {
    return [key, en, zh, function () { var g = n ? gget19() : null; deck21(Object.assign({ its: [0, 1, 2].map(function (i) { return itm("p" + i, vote21(i, g === i)); }).join("") }, o)); if (!n) SUS21.forEach(function (w, i) { atW(key, w, function () { cls("p" + i, "wig9"); SFX.pop(); later(function () { cls("p" + i, "wig9", false); }, 700); }); }); },
      { act9: "car", tp: true, free: true, items: ["p0", "p1", "p2"], ans: 0, hint: "Tap your guess <small>点你的猜测</small>", good: function (i) { gset19(i); [0, 1, 2].forEach(function (j) { $("p" + j).firstChild.innerHTML = vote21(j, i === j); }); SFX.pop(); sparkle(VX21[i], 90, true); return ok ? 500 : 1300; }, onOk: function () { H9(key + "ok", 300); }, ok: ok ? [key + "ok", ok, okzh] : null }];
  }
  /* ---------- a piece of the map comes back ---------- */
  function piece21(n) { deck21({ par: 1, act: gAt(318, 122, 1.02, map21("mp", n - 1)) }); later(function () { cls("mp" + (n - 1), "on"); SFX.chime(); sparkle([214, 318, 420][n - 1], 122, true); }, 500); }
  /* ---------- Ben and his ball ---------- */
  function ben21(arm, f) { return gAt(262, 318, 1.32, who21("Ben")(arm, f)) + '<g id="bal" class="mv" style="transform:translate(334px,296px)"><g>' + ball19(21) + "</g></g>"; }
  /* ---------- the rest: be a sailor ---------- */
  var DONE21 = false;
  function sai21(k) {
    var g = k === 0 ? gAt(330, 316, 1.6, '<path d="M30 -56 L170 -190"' + s19("#5A3410", 12) + '/><path d="M30 -56 L170 -190"' + s19("#E8B45A", 6) + '/><g class="pul21">' + who21("Ben")("out", "") + "</g>") : k === 1 ? gAt(320, 200, 1.55, '<g class="trn21">' + kill19(wheel21("x")) + "</g>") : gAt(320, 268, 1.55, '<g class="hov20">' + parr21({ fly: 1 }) + "</g>");
    setG("grp", g); (k === 0 ? SFX.whoosh : k === 1 ? SFX.tick : SFX.tweet)();
    setG("ui", '<g class="pop"><rect x="110" y="8" width="380" height="58" rx="20" fill="#fff"' + s19(K19, 5) + "/>" + tt9(["Pull the rope!", "Turn the wheel!", "Fly like a parrot!"][k], 300, 49, 36, K19, 800) + "</g>");
  }
  function REST21(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () {
      deck21({ grp: gAt(320, 316, 1.5, who21("Ben")("up", "")) }); saveAt(scene + 1); var my = run; DONE21 = false;
      function f(k) { return function () { if (my === run && !DONE21 && window.__key === key) sai21(k); }; }
      atW(key, "rope", f(0), 1, -500); atW(key, "wheel", f(1), 1, -500); atW(key, "fly", f(2), 1, -150);
      (function go(k, t) { later(function () { if (DONE21 || window.__key !== key) return; sai21(k); go((k + 1) % 3, 3600); }, t); })(0, (DUR[key] || 9000) + 1800);
    }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { DONE21 = true; sai21(2); setG("ui", ""); return 500; } }];
  }
  function speakerEl(key) { var s = SPK[key]; return s === "t" ? $("prof") : s === "m" ? $("mo") : s === "p" ? $("par") : null; }
  /* ---------- the picture on the start screen ---------- */
  function hero20() { return '<svg viewBox="0 0 500 330"><svg x="0" y="0" width="500" height="330" viewBox="50 0 500 330">' + scene21("deck") + '<g transform="translate(330 104) rotate(-3) scale(1.06)">' + kill19(map21("h", 3)) + "</g>" + kill19([["today", 226, 62, -12], ["Ben", 336, 46, 8], ["kicks", 442, 92, -8], ["the ducks", 262, 150, 9], ["swim", 412, 160, -7]].map(function (a) { return '<g transform="translate(' + a[1] + " " + a[2] + ") rotate(" + a[3] + ')"><g class="tmb21">' + block21("h", a[0], 0, 0, { fs: 26 }) + "</g></g>"; }).join("") + moL21(98, 322, 0.92)) + gAt(214, 322, 1.12, who21("monkey", 1)("", "")) + gAt(328, 322, 1.12, who21("cat", 1)("wave", "")) + gAt(432, 322, 1.2, who21("parrot", 1)("", "")) + kill19(prof(512, 322, 0.7)) + "</svg></svg>"; }
