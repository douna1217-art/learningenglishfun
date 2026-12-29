  /* ================= game 3: The Toy Train. The train follows the finger along the track; where the child lets go (or taps), it stops ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g94(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = [], Y = [], pos = 0, tar = 0, dn = null, go = null, L = null, cow = "on", J = 99999, cw = 1, par = 1;
    world('<g pointer-events="none"><g id="bg"></g><clipPath id="v94"><path d="M412 330 V262 Q412 220 486 220 Q562 220 562 262 V330Z"/></clipPath><g id="fr"></g><g id="cv" clip-path="url(#v94)"></g><g id="co"></g><g id="tr"></g><g id="co2"></g></g><g id="t0" class="tapc"><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["pa", "fx", "st", "sf", "ov"])); in28("st", bar69(6 + r));
    var tg = $("t0"); tg.style.touchAction = "none";
    function eng(roll) { return eng93({ roll: roll, par: par ? par94() : null }); }
    function draw(i) { var p = PT94[Math.round(i)], c = p[3]; if (S.c !== c || S.rl !== S.mv) { S.c = c; S.rl = S.mv; in28("tr", c ? "" : eng(S.mv)); in28("cv", c ? '<g id="tc">' + eng(S.mv) + "</g>" : ""); } if (c) mv73("tc", p[0], p[1] + 5, 0.5, 0, 1); else mv73("tr", p[0], p[1] + 1, 0.5, p[2]); }
    function frd() { in28("fr", gAt(156, 326, 0.72, rab94(S.h === "by" ? "clap" : "")) + gAt(566, 166 + 14, 1, "") ); in28("pa", ""); in28("co", gAt(554, 190, 0.72, dck62({ laugh: S.h === "on" })) + (S.h === "on" ? "" : "")); in28("co2", gAt(432, 312, 0.66, mus90().replace(/ class="[^"]*"/, ""))); }
    function item() {
      it = R3[r]; r = ["foot", "top", "cow"].indexOf(it.id); miss = false; title(GAMES[2], (r + 1) + " / 3"); note(""); ["fx", "pa", "fr", "co", "co2", "cv", "tr"].forEach(function (k) { in28(k, ""); }); S.h = ""; S.X = X; S.Y = Y; S.mv = 0; S.c = -1; par = 1;
      if (r < 2) { in28("bg", land94()); X = it.A.map(function (w) { return SZ94[w][0]; }); Y = it.A.map(function (w) { return SZ94[w][1]; }); frd(); pos = tar = 0; draw(0); loop(); } else { in28("bg", mea94()); X = [130, 130]; Y = [240, 240]; par = 0; in28("tr", eng93({ par: HAT94 })); mv73("tr", 118, 300, 0.92); cows(); }
      ask();
    }
    // the train runs along the track to where the finger is
    function loop() { var l = 0; if (L) L.on = 0; L = lop55(function (g, h) { if (!$("tr")) { h.on = 0; return; } var d = (g - l) / 1000 * 172; l = g; if (Math.abs(tar - pos) > 0.6) { S.mv = 1; pos += Math.max(-d, Math.min(d, tar - pos)); draw(pos); } else { if (S.mv) { S.mv = 0; draw(pos); } if (go) { var f = go; go = null; f(); } } }); }
    function xy(e) { var R = $("sv").getBoundingClientRect(), k = 600 / R.width; return [(e.clientX - R.left) * k, (e.clientY - R.top) * k]; }
    function proj(p) { var i, b = 0, d = 1e9, q; for (i = 0; i < PT94.length; i++) { if (PT94[i][3] ? p[0] < 412 || p[1] < 196 : PT94[i][0] > 566) continue; q = Math.pow(PT94[i][0] - p[0], 2) + Math.pow(PT94[i][1] - 24 - p[1], 2); if (q < d) { d = q; b = i; } } return b; }
    function zone(p) { var b = -1; X.forEach(function (x, i) { if (Math.abs(p[0] - x) < 76 && Math.abs(p[1] - Y[i]) < 76) if (b < 0 || Math.abs(p[1] - Y[i]) < Math.abs(p[1] - Y[b])) b = i; }); return b; }
    tg.addEventListener("pointerdown", function (e) { if (!can28(my, S)) return; e.preventDefault(); var p = xy(e); if (r === 2) return ride(); dn = { id: e.pointerId, m: 0, x: p[0], y: p[1] }; tar = proj(p); if (S.k0 !== r) { S.k0 = r; } SFX.rll94(); });
    function mv(e) { if (!$("t0") || my !== run) { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); return; } if (!dn || e.pointerId !== dn.id || !can28(my, S)) return; tar = proj(xy(e)); }
    function up(e) { if (!dn || e.pointerId !== dn.id) return; dn = null; if (my !== run || !can28(my, S)) return; if (e.type !== "pointerup") { tar = pos; return; } var z = zone(xy(e)); if (z >= 0) stop(it.A[z]); }
    window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    function ask() { S.busy = false; ask69(my, S, it.s, it.q); }
    function stop(w) { S.busy = true; hush(); note(""); tar = pt94(ST94[w][0], ST94[w][1]); go = function () { w === it.w ? right(w) : wrong(w); }; }
    // this friend shakes the head; the train rolls back
    function wrong(w) { miss = true; no69(); if (w !== "in") snd94(w); else SFX.boi55(); var id = { by: "fr", on: "co", in: "co2" }[w], on = 1; lop55(function (g, h) { if (!on || !$(id)) { h.on = 0; return; } mv73(id, 5 * Math.sin(g / 90), 0, 1); }); say(it.X[w], function () { on = 0; mv73(id, 0, 0, 1); SFX.rll94(); tar = 0; go = ask; }); }
    function right(w) {
      var n = wait60(3, more), x = SZ94[w][0], y = SZ94[w][1]; mark(!miss, rcq55(it, "ps-")); snd94(w); yes94(it); confetti(14); in28("fx", tag94(it, 300, 58, 0.86)); say("a3_" + it.id, n); fst69(6 + r, x, y, n); par = 0; S.c = -1; draw(pos);
      var a = [x - 32, y + 20], b = w === "by" ? [156, 316] : [554, 182]; in28("pa", '<g id="p1">' + par94() + "</g>"); run37(T(600), function (u) { var q = arcp(a, [b[0], b[1] - 84], es39(u), 24); mv73("p1", q[0], q[1], mix47(0.4, 0.62, u)); }, function () { SFX.zap20(); S.h = w; frd(); in28("pa", w === "by" ? gAt(108, 326, 0.8, toy90("ball")) : gAt(562, 150, 0.56, hat94())); if (w === "on") { SFX.boi55(); later(function () { SFX.gig55(); }, T(500)); } later(n, T(1500)); });
    }
    function more() { later(function () { in28("fx", ""); r++; r < R3.length ? (r === 2 ? cup94(my, "eng", "cup3", item) : item()) : last(); }, T(300)); }
    // the cow: 2.2 s on the track, walks away to the grass, stays there 2.4 s, comes back
    function cowAt(u) { var on = [400, 302], of = [468, 176], x = mix47(on[0], of[0], u), y = mix47(on[1], of[1], u); mv73("co", x, y - (u > 0 && u < 1 ? 5 * Math.abs(Math.sin(u * 16)) : 0), mix47(1.12, 0.84, u), 0, S.fl); }
    function cows() { in28("co", cow93()); if (L) L.on = 0; var g0 = -1; S.fl = 1; cow = "on"; L = lop55(function (g, h) { if (!$("co")) { h.on = 0; return; } if (g0 < 0) g0 = g; var t = (g - g0) % 6400; if (t < 2200) { cow = "on"; J = t; S.fl = 1; cowAt(0); } else if (t < 3100) { S.fl = 0; var u = (t - 2200) / 900; cow = u > 0.45 ? "off" : "on"; J = 9999; cowAt(es39(u)); } else if (t < 5500) { cow = "off"; S.fl = 1; cowAt(1); } else { u = (t - 5500) / 900; S.fl = 1; cow = u > 0.55 ? "on" : "off"; J = 9999; cowAt(1 - es39(u)); } }); }
    function ride() {
      S.busy = true; hush(); note(""); var ok = cow === "off" || (cow === "on" && J < 450); L.on = 0; in28("tr", eng93({ roll: 1, par: HAT94 })); SFX.rll94();
      if (ok) { mark(!miss, rcq55(it, "ps-")); snd94("off"); S.fl = 1; cowAt(1); yes94(it); confetti(14); in28("fx", tag94(it, 190, 56, 0.86)); var n = wait60(3, more); say("a3_cow", n); fst69(8, 468, 130, n); SFX.cho93(0.5); run37(T(2000), function (u) { mv73("tr", mix47(118, 760, u * u), 300, 0.92); }, n); return; }
      miss = true; no69(); cowAt(0); run37(T(420), function (u) { mv73("tr", mix47(118, 210, es39(u)), 300, 0.92); }, function () { in28("tr", eng93({ par: HAT94 })); SFX.moo39(); run37(T(500), function (u) { mv73("co", mix47(400, 366, es39(u)), 302, 1.12, -5 * Math.sin(u * 3.14), 1); }); say(it.X.on, function () { run37(T(420), function (u) { mv73("tr", mix47(210, 118, u), 300, 0.92); mv73("co", mix47(366, 400, u), 302, 1.12, 0, 1); }, function () { cows(); ask(); }); }); });
    }
    // the hat that was too big fits the cow, which trots along on the grass
    function last() { S.busy = S.over = true; if (L) L.on = 0; r = 3; ["fx", "pa", "co2", "cv", "fr"].forEach(function (k) { in28(k, ""); }); in28("bg", mea94()); in28("co", '<g class="trt94">' + cow93() + gAt(CH94[0], CH94[1], 0.62, hat94()) + "</g>"); in28("tr", eng93({ roll: 1 })); SFX.cho93(0.6); SFX.fanfare(); confetti(26); run37(T(3600), function (u) { mv73("tr", mix47(-120, 470, u), 300, 0.92); mv73("co", mix47(-60, 330, u), 196, 0.95); }); say("fin3", function () { later(done, T(900)); }); }
    pnl69("听一听，点一点那个地方，或者推着小火车走！", my, S, function () { ask69(my, S, it.s, it.q); });
    window.__c = function () { var q = hk73(S, my, X, Y, it.A, { w: it.w, r: r, id: it.id }); if (r === 2) q.now = cow === "off" || J < 450 ? "off" : "on"; return q; };
    item();
  }
  var CH94 = [36, -92], HAT94 = gAt(0, -22, 0.96, hat94());
  function open3g94(cb) {
    world('<g pointer-events="none">' + land94() + '<g id="tr">' + eng93({ roll: 1, par: par94() }) + "</g>" + gAt(156, 326, 0.72, rab94("wave")) + gAt(554, 190, 0.72, dck62({})) + gAt(432, 312, 0.66, mus90().replace(/ class="[^"]*"/, "")) + "</g>" + lay59(["st"])); in28("st", bar69(6)); SFX.toot69(); run37(T(1800), function (u) { mv73("tr", mix47(-70, 66, es39(u)), 297, 0.5); }, function () { });
    opn60("i3", 2, [], cb);
  }
