  /* ================= game 2: Tell the Pilot. Frog sees only cloud and asks by radio; the child sees the land and says Yes at the right place ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g106(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, lst = -1, now = -1, was = -1, sw = 0, p = { x: 300, y: 92 }, L = null, K = 0.66;
    world('<g pointer-events="none">' + dsk106() + '<svg id="win" x="7" y="37" width="432" height="238" viewBox="0 0 600 330" preserveAspectRatio="none"><g id="ld"></g><g id="wx"></g><g id="ar"></g></svg>' + '</g><g pointer-events="none"><g id="sc"></g><g id="rb"></g></g><g id="t0" class="tapc"><g id="bt"></g>' + hitAt(523, 240, 150, 172) + "</g>" + lay59(["co", "fx", "tg", "st", "sf"])); in28("st", bar69(3 + r)); $("t0").addEventListener("click", tap);
    function item() { it = R2[r]; miss = false; lst = -1; title(GAMES[1], (r + 1) + " / 3"); note(""); in28("tg", ""); in28("wx", ""); in28("ld", aer105({ tw: it.id })); up(); }
    function ship(o) { in28("ar", '<g id="as">' + air105(o) + "</g>"); mv73("as", p.x, p.y, K); }
    function cloud(on) { return on ? '<g id="cl">' + gAt(0, 0, 1, cld65(4, 20, 1.5, "#fff")) + "</g>" : ""; }
    function co(n) { return gAt(-162, 12, 1, cor106(n)); }
    function up() { p.x = 300; p.y = 84; in28("ar", '<g id="as">' + air105({}) + "</g>" + gAt(300, 128, 1, '<g class="swg106">' + cld65(0, 14, 1.35, "#fff") + "</g>")); mv73("as", p.x, p.y, K); in28("sc", scr106({})); in28("bt", btn106(0)); in28("rb", rib106("The airship flies ...")); ask(); }
    // the three places are asked round and round, each stays a moment
    function ask() { S.busy = false; now = was = -1; var i = lst, t = S.tk = (S.tk || 0) + 1, n = 0; S.L = [];
      say("q2", nx); function nx() { if (my !== run || S.tk !== t || S.busy) return; if (++n > 12) { in28("sc", scr106({})); return; } i = (i + 1) % 3; was = now; now = i; sw = Date.now(); in28("rb", '<g class="pop69" style="transform-origin:223px 305px">' + rib106("to the " + it.A[i] + "?") + "</g>"); in28("sc", scr106({ op: 1 })); in28("bt", btn106(1)); say("p2_" + it.A[i], function () { if (S.tk !== t || S.busy) return; in28("sc", scr106({})); later(nx, T(FAST ? 700 : 950)); }); } }
    function tap() {
      if (!can28(my, S)) return; if (now < 0) { SFX.tap97(); return; } S.busy = true; S.tk++; hush(); note(""); SFX.tap97(); SFX.cli102();
      var i = now, a, ok, q; if (!FAST && Date.now() - sw < 260 && was >= 0) i = was; a = it.A[i]; ok = a === it.id; now = was = -1; in28("bt", btn106(0)); in28("rb", rib106("to the " + a + "!")); in28("sc", scr106({ op: 1 }));
      if (ok) { mark(!miss, rcq55(it, "kf-")); yes106(it); } else { miss = true; lst = i; no106(1); }
      ship({}); SFX.eng40(); q = PL105[a]; var ex = q[0], ey = q[1] - 100 - (a === "pond" ? -4 : a === "yard" ? -18 : 6), x0 = p.x, y0 = p.y, n = wait60(2, function () { ok ? right(a) : wrong(a); }); if (ok) say("a2_" + it.id, n); else later(n, T(900));
      run106(T(1300), function (u) { u = es39(u); p.x = mix47(x0, ex, u); p.y = mix47(y0, ey, u) - 14 * Math.sin(u * 3.14); mv73("as", p.x, p.y, K, 6 * Math.sin(u * 12)); }, n);
    }
    function right(a) {
      SFX.cho102(); confetti(14); in28("ld", aer105({})); ship({ tw: 1 }); in28("rb", rib106(" ")); in28("tg", sen106(it.P, 223, 304, 0.8)); var y0 = p.y;
      run106(T(700), function (u) { p.y = mix47(y0, 72, es39(u)); mv73("as", p.x, p.y, K); }, function () { in28("co", co(3 + r)); in28("fx", '<g id="tf">' + thg105("twigs") + "</g>"); var x = 7 + p.x * 0.72, y = 150; ship({}); run106(T(700), function (u) { var q = arcp([x, y], [390, 88], es39(u), 24); mv73("tf", q[0], q[1], 0.7); }, function () { in28("fx", ""); in28("co", co(4 + r)); SFX.ham102(); fst69(3 + r, 390, 90, function () { later(function () { in28("co", ""); r++; r < R2.length ? item() : last(); }, T(500)); }); }); });
    }
    // it really flies to the place it was told: the pond splashes, the cow licks, on the hill there is only a hen
    function wrong(a) {
      var q = PL105[a]; if (a === "pond") { SFX.spl105(); in28("wx", ""); var y0 = p.y; run106(T(500), function (u) { mv73("as", p.x, y0 + 46 * Math.sin(u * 3.14), K); }, null); ship({ wet: 1 }); in28("sc", scr106({ wet: 1, sad: 1 })); in28("fx", '<g class="pop69" style="transform-origin:230px 236px">' + [-46, -20, 14, 40].map(function (x, i) { return '<path d="M' + (230 + x) + " " + (236 - i % 2 * 14) + ' q-9 15 0 20 q9 -5 0 -20" fill="#4FA3E8"' + s19("#2F6FD6", 3) + "/>"; }).join("") + "</g>"); }
      else if (a === "yard") { SFX.moo62(0.5); in28("wx", gAt(q[0] - 84, q[1] + 26, 1, ani76("cow", "stand", {}))); in28("sc", scr106({ op: 1, sad: 1 })); }
      else { SFX.boi55(); in28("wx", gAt(q[0] + 88, q[1] + 46, 0.9, flip106(ani76("hen", "stand", {})))); in28("sc", scr106({ op: 1, sad: 1 })); }
      say(it.X[a], function () { in28("fx", ""); SFX.whoosh(); ship({}); var x0 = p.x, y1 = p.y; run106(T(700), function (u) { p.x = mix47(x0, 300, es39(u)); p.y = mix47(y1, 84, es39(u)); mv73("as", p.x, p.y, K); }, function () { in28("wx", ""); up(); }); });
    }
    function last() { S.busy = S.over = true; SFX.fanfare(); confetti(30); in28("tg", ""); in28("bt", btn106(0)); in28("sc", scr106({ op: 1 })); later(done, T(1300)); }
    pnl106("青蛙问：去哪儿？你看得见小树枝。问对了，就点绿色的 Yes！", my, S);
    $("hear").onclick = function () { if (can28(my, S)) { hush(); ask(); } };
    window.__b = function () { return hk73(S, my, [523], [240], [now < 0 ? "" : it.A[now]], { w: it.id, now: now < 0 ? "" : it.A[now], r: r, id: it.id }); };
    item();
  }
  function open2g106(cb) { world('<g pointer-events="none">' + aer105({ tw: "hill" }) + '<g id="ia"></g></g>' + lay59(["st"])); in28("st", bar69(3)); in28("ia", '<g id="as">' + air105({ op: 1 }) + "</g>" + gAt(0, 0, 1, '<g id="cl">' + cld65(0, 0, 1.4, "#fff") + "</g>")); SFX.eng40(); run106(T(5200), function (u) { var x = mix47(110, 350, es39(u)); mv73("as", x, 96 + 6 * Math.sin(u * 14), 0.9); mv73("cl", mix47(520, 352, es39(u)), 152, 1); }, null); opn60("i2", 1, [], cb); }
