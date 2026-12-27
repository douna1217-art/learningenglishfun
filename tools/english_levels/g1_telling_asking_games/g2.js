  /* ================= game 2: Leapfrog. One frog for every word; the child pulls the right one back and lets go: it flies over the others, and the sentence is new ================= */
  var RY63 = 268;
  function row63g(W, fs) { var g = W.length > 5 ? 17 : 20, ws = W.map(function (t, i) { return i === W.length - 1 ? 40 : Math.max(62, wd20(t, fs) + (W.length > 5 ? 18 : 30)); }), all, x, X = []; all = ws.reduce(function (a, b) { return a + b; }, 0) + g * (W.length - 1); x = 300 - all / 2; ws.forEach(function (w) { X.push(x + w / 2); x += w + g; }); return { X: X, ws: ws, all: all }; }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g63(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, W = [], q, fs = 26, hold = -1, hx = 0, hy = 0, ox = 0, oy = 0;
    world(pnd63() + lay59(["st", "jb", "si", "zu", "pa", "rb"]) + [0, 1, 2, 3, 4].map(function (i) { return '<g id="p' + i + '" class="tapc" style="touch-action:none;cursor:pointer"></g>'; }).join("") + lay59(["mk", "se", "fx", "sf"])); in28("st", bar63g(4 + r));
    function item() { it = R2[r]; miss = false; W = it.W.slice(0, -1); fs = it.W.length > 5 ? 25 : 27; q = row63g(it.W, fs); title(GAMES[1], (r + 1) + " / " + R2.length); note(""); ask(); }
    function pic(u) { in28("si", frm62(300, 134, 186, PIC63[it.id](u))); }
    function frog(i, o) { in28("p" + i, i < W.length ? fgw63(W[i], q.ws[i], Object.assign({ fs: fs }, o || {})) + (S.busy ? "" : hitAt(0, -32, Math.max(70, q.ws[i] + 18), 96)) : ""); if (i < W.length) pos40("p" + i, q.X[i], RY63, 1); }
    function pads() { in28("pa", W.map(function (w, i) { return gAt(q.X[i], RY63, 1, pad63(q.ws[i])); }).join("") + gAt(q.X[W.length], RY63, 1, pad63(36))); }
    function zu(o) { in28("zu", gAt(520, 176, 0.72, pad63(90) + zuz63(o || {}))); }
    function ask() { S.over = false; S.busy = false; hold = -1; ["fx", "se", "rb"].forEach(function (k) { in28(k, ""); }); in28("jb", job63(it.job, 300, 50, 24)); pic(0); zu({ ask: it.ans === "ask" }); pads(); in28("mk", gAt(q.X[W.length], RY63, 1, mk63(it.W[W.length]))); for (var i = 0; i < 5; i++) frog(i); say("q2_" + it.id); }
    [0, 1, 2, 3, 4].forEach(function (i) {
      drag60("p" + i, function (x, y) { if (!can28(my, S) || hold >= 0 || i >= W.length) return false; hold = i; hx = x; hy = y; SFX.rub55(); return true; }, function (x, y) { if (hold !== i || S.busy) return; ox = Math.max(-46, Math.min(46, x - hx)); oy = Math.max(-10, Math.min(38, y - hy)); pos40("p" + i, q.X[i] + ox, RY63 + oy, 1); in28("rb", '<path d="M' + (q.X[i] - 30) + " " + (RY63 + 8) + " L" + (q.X[i] + ox) + " " + (RY63 + oy - 4) + " L" + (q.X[i] + 30) + " " + (RY63 + 8) + '" fill="none"' + s19("#C9374E", 7) + "/>"); }, function (x, y, c) { if (hold !== i) return; hold = -1; in28("rb", ""); if (S.busy) return; if (c) return frog(i); go(i); });
    });
    function go(i) { S.busy = true; hush(); note(""); in28("jb", ""); SFX.boing(); i === it.v ? right() : wrong(i); }
    function right() {
      S.over = true; mark(!miss, rcq55(it, "lf-")); var N = it.N.slice(0, -1), q2 = row63g(it.N, fs), v = it.v, mp = W.map(function (w, j) { var L = W.map(function (_, z) { return z; }).filter(function (z) { return z !== v; }); L.splice(it.to, 0, v); return L.indexOf(j); }), x0 = q.X.slice(); ok31("<b>" + it.vt + "</b>");
      $("sv").appendChild($("p" + v)); $("sv").appendChild($("se")); $("sv").appendChild($("fx")); $("sv").appendChild($("sf"));
      run37(T(1050), function (u) { var e = es39(u); W.forEach(function (w, j) { pos40("p" + j, mix47(x0[j], q2.X[mp[j]], e), RY63 - (j === v ? 128 * Math.sin(u * 3.14) : 0), 1, j === v ? 360 * e * (it.to < v ? -1 : 1) : 0); }); }, function () {
        W = N; q = q2; SFX.plop34(); in28("rb", ""); pads(); W.forEach(function (w, j) { frog(j, { k: j === it.to ? "verb" : "", cap: j === 0 }); }); in28("mk", pop63(gAt(q.X[W.length], RY63, 1, mk63(it.N[W.length], it.ans)))); it.ans === "ask" ? SFX.up63() : SFX.bmp63(); in28("se", say63(it.vt, it.ans, 300, 306, 420, 1));
        say("a2_" + it.id, function () { var w = wait60(2, star); if (it.ans === "ask") { in28("fx", gAt(300, 116, 0.9, ans63(1))); say("yes", w); } else { zu({ ball: 1 }); later(w, T(300)); } if (it.id === "ducks" || it.id === "bear") { later(function () { in28("fx", ""); }, T(700)); if (it.id === "bear") SFX.spl50(); else [0, 1, 2, 3].forEach(function (z) { later(SFX.quack, T(z * 480)); }); run37(T(2300), function (u) { pic(Math.max(0.01, u)); }, w); } else { if (it.id === "pigs") [0, 1].forEach(function (z) { later(function () { bz(170, 0, 0.09, "sawtooth", 0.12); bz(120, 0.09, 0.12, "sawtooth", 0.12); }, T(z * 420)); }); later(w, T(1300)); } });
      });
    }
    function star() { in28("fx", ""); fst63(4 + r, 300, 116, function () { confetti(12); later(function () { r++; r < R2.length ? item() : last(); }, T(300)); }); }
    // the wrong frog jumps onto the back of its neighbour, and the whole row falls into the pond
    function wrong(i) {
      miss = true; var j = i > 0 ? i - 1 : 1, x0 = q.X[i], x1 = q.X[j]; W.forEach(function (w, z) { frog(z, { f: "o" }); }); SFX.boi55();
      run37(T(600), function (u) { pos40("p" + i, mix47(x0, x1, u), RY63 - 66 * u - 60 * Math.sin(u * 3.14), 1); }, function () {
        SFX.squeak && SFX.squeak(); run37(T(700), function (u) { W.forEach(function (w, z) { pos40("p" + z, z === i ? x1 : q.X[z], RY63 - (z === i ? 66 : 0), 1, 9 * Math.sin(u * 26 + z)); }); }, function () {
          SFX.fall47(); run37(T(520), function (u) { W.forEach(function (w, z) { pos40("p" + z, z === i ? x1 : q.X[z], RY63 - (z === i ? 66 : 0) + 190 * u * u, 1, (z % 2 ? 60 : -60) * u); }); }, function () {
            SFX.spl50(); run37(T(700), function (u) { in28("fx", q.X.slice(0, -1).map(function (x, z) { return [-24, 0, 24].map(function (d) { return '<path transform="translate(' + (x + d * (1 + u)).toFixed(1) + " " + (300 - (90 + (z % 2) * 20) * Math.sin(u * 3.14)).toFixed(1) + ') scale(1.3)" d="M0 -11 q-9 13 0 16 q9 -3 0 -16Z" fill="#fff"' + s19("#1E5F9A", 3) + "/>"; }).join(""); }).join("")); }, function () {
              in28("fx", ""); SFX.plop34(); run37(T(700), function (u) { W.forEach(function (w, z) { pos40("p" + z, q.X[z], RY63 + 100 * (1 - es39(u)), 1); }); }, function () { in28("jb", job63(it.job, 300, 50, 24)); say(wrong33("e2_" + it.id), ask); });
            });
          });
        });
      });
    }
    function last() { world(pnd63() + lay59(["st"]) + frm62(150, 130, 190, PIC63.ducks(0.3)) + frm62(450, 130, 190, PIC63.bear(0.5)) + '<g id="fa"></g>' + gAt(300, 214, 0.9, pad63(90) + zuz63({ up: 1 }))); in28("st", bar63g(8)); confetti(40); SFX.fanfare(); run37(T(3000), function (v) { in28("fa", [60, 180, 300, 420, 540].map(function (x, i) { return gAt(x, 304, 1, pad63(70)) + gAt(x, 304 - 44 * Math.abs(Math.sin(v * 16 + i)), 0.8, frg62(0, 1)); }).join("")); }); say("fin2", function () { later(done, T(500)); }); }
    pn31("<b>Which word must jump? Pull it, and let go!</b>", "哪个词要跳？把它往后拉，再松手！点一下也可以。", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.id); });
    window.__b = function () { return { can: can28(my, S), X: q.X.slice(0, W.length), Y: W.map(function () { return RY63 - 24; }), O: it.W.slice(0, -1), w: it.W[it.v], r: r, over: S.over, id: it.id, n: "q2_" + it.id }; };
    item();
  }
  function open2g63(cb) {
    var W = ["We", "can", "jump"], q = row63g(W.concat(["."]), 27);
    world(pnd63() + lay59(["st"]) + W.map(function (w, i) { return gAt(q.X[i], 268, 1, pad63(q.ws[i])); }).join("") + W.map(function (w, i) { return '<g id="f' + i + '">' + fgw63(w, q.ws[i], {}) + "</g>"; }).join("") + gAt(q.X[3], 268, 1, pad63(36) + mk63(".")) + gAt(500, 190, 0.72, pad63(90) + zuz63({ ask: 1 })) + lay59(["fx", "hd"])); in28("st", bar63g(4)); W.forEach(function (w, i) { pos40("f" + i, q.X[i], 268, 1); });
    opn60("i2", 1, [[1500, function () { SFX.boing(); run37(T(900), function (v) { W.forEach(function (w, i) { pos40("f" + i, q.X[i], 268 - 34 * Math.max(0, Math.sin(v * 9 - i)), 1); }); }, function () { W.forEach(function (w, i) { pos40("f" + i, q.X[i], 268, 1); }); }); }], [3600, function () { hnd60(q.X[1] + 6, 262); }]], cb);
  }
