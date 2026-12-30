  /* ================= game 2: The Tent Pole. The word I is pulled up out of the cloth and becomes the pole of the tent ================= */
  var PX2 = [170, 392], PY2 = 266;
  function bgr112(it, n) {
    var a = it.W[it.n - 1] === "and" ? it.W[1] : 0; return R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(330, 58, 0.5, "#fff") + '<path d="M-4 104 Q300 88 604 104 V334 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + "/>" + (n ? gAt(486, 128, 0.56, ten112(n)) : "") + (a ? gAt(178, 134, a === "dog" ? 0.72 : 0.7, who112(a, "stand", { still: 1 })) : "") + gAt(78, 134, 0.74, who112("me", "wave", {}));
  }
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g112(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, u0 = 0, p0 = null, dr = 0, RX = [], up = 0;
    world('<g pointer-events="none">' + lay59(["bg", "cl", "wo", "po", "gh"]) + "</g>" + hits69(2) + lay59(["fx", "bd", "st", "sf"])); in28("st", bar69(3 + r));
    function words() {
      var W = it.W, a = W.slice(0, it.n).map(function (w, i) { return [i ? w : cap112(w), 0]; }), h = lin111(a, 300, 190, 46); RX = lin111.X.slice();
      in28("wo", a.map(function (q, i) { return '<g id="q' + i + '">' + wrd111(q[0], RX[i], 190, 46, {}) + "</g>"; }).join("") + '<g id="q' + it.z + '">' + wrd111(W[it.z] + ".", PX2[1], 290, 60, {}) + "</g>");
    }
    function rise(u) { up = u; in28("cl", clo112(u, mix47(PX2[0], 300, u))); $("wo").setAttribute("transform", u > 0.02 ? "translate(2000 0)" : ""); in28("po", u < 0.02 ? gi111(PX2[0], 290, 60, {}) : gI111(mix47(PX2[0], 300, u), mix47(290, 320, u), mix47(60, 116, u), { k: mix47(0.7, 3.1, u) })); }
    function item() { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / 3"); note(""); ["fx", "gh", "bd"].forEach(function (k) { in28(k, ""); }); in28("bg", bgr112(it, r)); words(); rise(0); S.X = PX2; S.Y = [PY2, PY2]; in28("t0", hitAt(PX2[0], PY2, 150, 124)); in28("t1", hitAt(PX2[1], PY2, 240, 124)); SFX.flp102(); later(ask, T(600)); }
    function ask() { S.busy = false; ask106(my, S, [sy106(it.s), sy106("q2")]); }
    function at(p) { if (p[1] > PY2 - 62) return Math.abs(p[0] - PX2[0]) < 90 ? it.n : Math.abs(p[0] - PX2[1]) < 130 ? it.z : -1; if (p[1] < 140) return -1; var b = -1, d = 90; RX.forEach(function (x, i) { if (Math.abs(x - p[0]) < d) { d = Math.abs(x - p[0]); b = i; } }); return b; }
    drg97(my, function () { return can28(my, S); }, function (p) { p0 = p; dr = at(p) === it.n; u0 = 0; }, function (p) { if (!p0 || !dr || S.busy) return; var u = Math.max(0, Math.min(1, (p0[1] - p[1]) / 150)); if (u > 0.04 && u0 <= 0.04) { hush(); note(""); } if (Math.floor(u * 8) !== Math.floor(u0 * 8)) SFX.pul54(); u0 = u; rise(u); }, function (ok, p) {
      if (!p0 || S.busy) return; var q = p0; p0 = null; if (dr) { if (u0 > 0.3 || (ok && u0 < 0.06)) return right(u0); if (u0 > 0) { S.busy = true; var a = u0; run106(T(300), function (u) { rise(a * (1 - u)); }, ask); } return; } if (!ok) return; var i = at(q); if (i >= 0) wrong(i);
    });
    function right(a) {
      S.busy = true; hush(); note(""); mark(!miss, rcq55(it, "kh-")); yes112(it); SFX.ri111(); run106(T(500 + 900 * (1 - a)), function (u) { rise(mix47(a, 1, es39(u))); }, function () {
        SFX.boi111(); confetti(16); say("y2", function () { SFX.pop105(); in28("cl", ""); in28("po", ""); in28("bg", R30(0, 0, 600, 330, 0, "#BDE6FB") + cld65(90, 50, 0.6, "#fff") + '<path d="M-4 226 Q300 206 604 226 V334 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + "/>" + gAt(444, 244, 0.95, ten112(r + 1)) + did112(it.id)); in28("bd", brd112(it.ra, 176, 92, 42)); if (it.id === "swim") SFX.spl105(); say(it.s, function () { later(function () { fst69(3 + r, 454, 110, function () { later(function () { r++; r < R2.length ? item() : last(); }, T(400)); }); }, T(1100)); }); });
      });
    }
    function wrong(i) {
      S.busy = true; hush(); miss = true; no112("Find the word I! 单词 I 在哪里？再找一找！"); SFX.oops(); $("q" + i).setAttribute("class", "wig106"); var n = wait60(2, function () { $("q" + i).setAttribute("class", ""); in28("gh", ""); in28("fx", ""); ask(); });
      if (i === it.z) { var w = it.W[i], k = w.indexOf("i"), x = PX2[1] - wd108(w + ".", 60) / 2 + wd108(w.slice(0, k), 60) + wd108("i", 60) / 2; in28("gh", '<g id="go">' + gho112() + "</g>"); SFX.gig55(); later(SFX.gig55, T(900)); run106(T(2300), function (u) { mv73("go", mix47(690, -90, u), 322 - 6 * Math.abs(Math.sin(u * 30)), 0.8, 4 * Math.sin(u * 26)); }, function () { in28("gh", ""); $("q" + i).setAttribute("class", ""); in28("fx", '<ellipse cx="' + x.toFixed(1) + '" cy="268" rx="17" ry="34" fill="none"' + s19("#E5324E", 6) + "/>"); n(); }); } else later(n, T(900));
      say(it.X[i], n);
    }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); later(done, T(1200)); }
    pnl106("帐篷布上有一句话。找到太小的那个词，把它往上拉，或者点一点它！", my, S);
    window.__b = function () { return hk73(S, my, S.X || [], S.Y || [], it ? [it.W[it.n], it.W[it.z]] : [], { w: "i", r: r, id: it && it.id, up: up, RX: RX }); };
    item();
  }
  function cap112(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
  function open2g112(cb) { world('<g pointer-events="none">' + bgr112(R2[0], 0) + clo112(0, 300) + gAt(210, 250, 1, '<g id="ow"></g>') + "</g>" + lay59(["st"])); in28("st", bar69(3)); later(function () { if (window.__o === "i2") { SFX.gig55(); in28("ow", '<g class="trv112">' + gAt(0, 60, 0.9, gho112()) + "</g>"); } }, T(1500)); opn60("i2", 1, [], cb); }
