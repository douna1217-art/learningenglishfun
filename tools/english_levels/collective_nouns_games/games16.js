  /* ===================== Big Photo Day: collective nouns ===================== */
  function off15(id, sel) { var e = $(id); if (e) e.style.display = sel ? "" : "none"; }
  function card15(id, x, y, w, h, inside) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="#8C5BC9" stroke-width="5"/>' + inside + "</g></g>"; }
  SFX.moo = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(150, t); o.frequency.linearRampToValueAtTime(190, t + 0.2); o.frequency.linearRampToValueAtTime(120, t + 0.8); f.type = "lowpass"; f.frequency.value = 700; o.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.05, 0.35, 0.75); o.start(t); o.stop(t + 0.9); };
  SFX.toot = function () { beepX(392, 0, 0.16, "sawtooth"); beepX(523, 0.18, 0.4, "sawtooth"); };
  function snd16(k) { ({ cows: SFX.moo, elephants: SFX.toot, birds: SFX.tweet, sheep: SFX.baa, fish: SFX.splash, bananas: SFX.pop, grapes: SFX.pop }[k] || SFX.cheer)(); }
  function hop16(id, k, n, c, ms) { for (var i = 0; i < (n || G16[k].n); i++) kick6(id + "m" + i + "b", c || "hop7", T(ms || 1200)); }
  function walk16(id, k, on) { var c = k === "fish" || k === "birds" ? "swim16" : "walk16"; for (var i = 0; i < G16[k].n; i++) cls(id + "m" + i + "b", c, on); }
  // a word sign the child can tap or drag, its middle at (0, 0)
  function tag16(id, w, x, y, col) { var wd = Math.max(92, w.length * 19 + 34); return '<g id="' + id + '" class="mv drag6" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + '<rect x="' + -wd / 2 + '" y="-24" width="' + wd + '" height="48" rx="14" fill="#fff" stroke="' + (col || "#2F6FD6") + '" stroke-width="5"/>' + tt9(w, 0, 11, 31, "#1E2A4A", 800) + '</g><rect x="' + (-wd / 2 - 8) + '" y="-34" width="' + (wd + 16) + '" height="68" fill="#fff" fill-opacity="0"/></g>'; }
  function win16(it, k) { var G = D.GEN[k]; SFX.ding(); confetti(16); good(G[1], G[2] + it.zh); }

  /* ================= game 1: Round Them Up ================= */
  function sub16() { return '<rect x="-34" y="-20" width="68" height="40" rx="20" fill="#FFC93C" stroke="#A8620A" stroke-width="4"/><path d="M-6 -20 V-36 H14" stroke="#A8620A" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-10" r="9" fill="#BFE7FF" stroke="#A8620A" stroke-width="3.5"/><circle cx="14" r="9" fill="#BFE7FF" stroke="#A8620A" stroke-width="3.5"/><path d="M-34 0 L-48 -13 V13Z" fill="#E5533D" stroke="#8E2415" stroke-width="3.5" stroke-linejoin="round"/>'; }
  function sweep16() { return fig14("mb", "mo", 0.62) + '<path d="M24 -44 L48 -8" stroke="#8A5A20" stroke-width="6" stroke-linecap="round"/><path d="M38 -8 L56 -16 L66 6 L42 8Z" fill="#FFD84D" stroke="#A8620A" stroke-width="3" stroke-linejoin="round"/>'; }
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, busy = true, over = false, missed = false, st = "drive", sea = it.k === "fish", ban = it.k === "bananas", two = it.pens === 2, S = { cows: 0.62, sheep: 0.66, fish: 0.72, bananas: 0.8 }[it.k], RY = 66, RX = two ? 88 : 116, CY = sea ? 190 : 246,
      PN = two ? [[98, CY], [502, CY]] : [[472, CY]], cap = it.n / it.pens, A = AT16[it.k].slice(-cap), mx = 0, my0 = 0, M = [], dog = two ? [300, 310] : [44, 306], goal = null, tm, BX = {};
    A.forEach(function (p) { mx += p[0] / cap; my0 += p[1] / cap; });
    var S0 = two ? [[196, 138], [246, 164], [298, 136], [350, 164], [400, 138], [298, 172]] : [[120, 170], [214, 142], [286, 196], [150, 244], [246, 262], [330, 140]];
    for (var i = 0; i < it.n; i++) M.push({ x: S0[i][0], y: S0[i][1], pen: -1, f: 1 });
    world((sea ? sea16() : town16({ g: 118 })) + PN.map(function (p, j) { return '<g transform="translate(' + p[0] + " " + p[1] + ')"><ellipse rx="' + RX + '" ry="' + RY + '" fill="' + (sea ? "#8FD3F7" : ban ? "#F2DFA8" : "#B9E8A4") + '" stroke="#E5533D" stroke-width="7"/></g><g id="pn' + j + '" transform="translate(' + p[0] + " " + p[1] + ')"></g>'; }).join("") + '<g id="wds"></g>' +
      M.map(function (m, i) { return '<g id="mb' + i + '" class="mv" style="transform:translate(' + m.x + "px," + m.y + 'px)"><g id="mf' + i + '"><g transform="scale(' + S + ')"><g id="mi' + i + '">' + one16(it.k, i, { eyes: ban }) + "</g></g></g></g>"; }).join("") +
      '<g id="dg" class="mv drag6" style="transform:translate(' + dog[0] + "px," + dog[1] + 'px)"><g id="dgf"><g id="dgb">' + (sea ? sub16() : ban ? sweep16() : dog16()) + '</g></g><rect x="-50" y="' + (sea ? -46 : -86) + '" width="112" height="98" fill="#fff" fill-opacity="0"/></g><g id="fx"></g>');
    var who = sea ? ["the submarine", "潜水艇"] : ban ? ["Mo", " Mo "] : ["the dog", "小狗"];
    panel.innerHTML = taskHTML("Move <b>" + who[0] + "</b>. Drive the " + it.of + " into the " + (two ? "rings" : "ring") + "!", "拖动" + who[1] + "，把它们赶进圈里！也可以点一点地面。", paper12(""));
    function can() { return !busy && !over && !locked() && my === run; }
    function face(id, l) { var e = $(id); if (e) { e.style.transition = "none"; e.setAttribute("transform", l ? "scale(-1 1)" : ""); } }
    function put(id, x, y, fast) { var e = $(id); if (!e) return; e.style.transition = "none"; e.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)"; }
    function room(j) { return M.filter(function (m) { return m.pen === j; }).length < cap; }
    function tick() {
      if (my !== run) { clearInterval(tm); return; } if (st !== "drive" || !can()) return; var q = FAST ? 5 : 1;
      if (goal) { var gx = goal[0] - dog[0], gy = goal[1] - dog[1], gd = Math.sqrt(gx * gx + gy * gy), gs = 9 * q; if (gd <= gs) { dog = goal; goal = null; cls("dgb", "walk16", false); } else { dog = [dog[0] + gx / gd * gs, dog[1] + gy / gd * gs]; face("dgf", gx < 0); } put("dg", dog[0], dog[1]); }
      M.forEach(function (m, i) {
        if (m.pen >= 0) return; var cy = m.y - (sea || ban ? 0 : 20), dx = m.x - dog[0], dy = cy - (dog[1] - (sea ? 0 : 30)), d = Math.sqrt(dx * dx + dy * dy) || 1, b = -1, bd = 1e9; PN.forEach(function (p, j) { if (!room(j)) return; var e = Math.abs(m.x - p[0]) + Math.abs(cy - p[1]); if (e < bd) { bd = e; b = j; } }); if (b < 0) return;
        var px = PN[b][0] - m.x, py = PN[b][1] - cy, pd = Math.sqrt(px * px + py * py) || 1, near = d < 108; cls("mi" + i, sea ? "swim16" : "walk16", near); if (!near) return;
        var vx = dx / d * 2.6 + px / pd * 3.6, vy = dy / d * 2.2 + py / pd * 3; m.x = Math.max(34, Math.min(566, m.x + vx * q)); m.y = Math.max(sea ? 60 : 130, Math.min(sea ? 290 : 312, m.y + vy * q)); if (Math.abs(vx) > 1) face("mf" + i, vx < 0); put("mb" + i, m.x, m.y);
        if (px * px / (RX * RX) + py * py / (RY * RY) < 0.62) { // in the ring: it finds its place
          m.pen = b; var z = A[M.filter(function (w) { return w.pen === b; }).length - 1]; m.x = PN[b][0] + (z[0] - mx) * S; m.y = PN[b][1] + (sea || ban ? 0 : 26) + (z[1] - my0) * S; face("mf" + i, false); cls("mi" + i, sea ? "swim16" : "walk16", false); moveTo("mb" + i, m.x, m.y, 0, T(260)); SFX.pop(); if (M.every(function (w) { return w.pen >= 0; })) full();
        }
      });
    }
    function full() {
      busy = true; st = "count"; clearInterval(tm); snd16(it.k); goal = null; cls("dgb", "walk16", false); $("dg").setAttribute("class", "mv"); if (!two) moveTo("dg", 60, 306, 0, T(500)); else moveTo("dg", 300, 316, 0, T(500));
      later(function () {
        if (my !== run) return; PN.forEach(function (p, j) { $("pn" + j).innerHTML = '<g class="pop15">' + sign16(it.w, 0, -RY - 4, "#E5533D") + "</g>"; $("sv").insertBefore($("pn" + j), $("dg")); sparkle(p[0], p[1] - 60); }); SFX.chime();
        var XB = two ? [246, 354] : [120, 236], N = it.opts.map(Number).sort(function (a, b) { return a - b; }), YB = two ? 190 : 200;
        add('<g id="qb"><g class="pop"><rect x="' + (two ? 200 : 78) + '" y="' + (YB - 100) + '" width="200" height="46" rx="14" fill="#1E2A4A"/>' + tt9("How many " + it.pl + "?", two ? 300 : 178, YB - 70, it.pl.length > 6 ? 21 : 23, "#fff", 800) + "</g>" + N.map(function (n, j) { BX[n] = [XB[j], YB]; return '<g class="tapc nb16" data-n="' + n + '" transform="translate(' + XB[j] + " " + YB + ')"><g class="pop"><circle r="40" fill="' + (j ? "#FFD84D" : "#8FD3F7") + '" stroke="' + (j ? "#A8620A" : "#1D4F8F") + '" stroke-width="6"/>' + tt9(n, 0, 17, 48, "#1E2A4A", 800) + "</g></g>"; }).join("") + "</g>"); top7();
        panel.innerHTML = taskHTML("How many <b>" + it.pl + "</b> are there?", "有几个 " + it.w + "（几群）？点一点数字！".replace("几群", ban ? "几串" : "几群"), paper12("")); each(document.querySelectorAll(".nb16"), function (e) { e.addEventListener("click", function () { if (can()) pick(+e.getAttribute("data-n")); }); }); say("q1", done9(my, function () { busy = false; }));
      }, T(700));
    }
    function pick(n) {
      busy = true;
      if (n === it.pens) {
        over = true; rm("qb"); PN.forEach(function (p, j) { sparkle(p[0], p[1], true); }); M.forEach(function (_, i) { later(function () { kick6("mi" + i, "hop7", T(1200)); }, T(i * 90)); }); snd16(it.k); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win16(it, "ok1");
        mark(!missed, rc("ru-" + it.id, it.tag, it.q, it.opts.slice(), it.ans, it.t)); sayAll([it.v, "ok1"]); nextBtn(function () { playG1(r + 1, done); }); return;
      }
      missed = true; SFX.boing(); bad(it.x[1], it.x[2]); M.forEach(function (_, i) { later(function () { if (my === run) { kick6("mi" + i, "hop7", T(500)); SFX.click(); } }, T(i * 260)); });
      later(function () { if (my === run) PN.forEach(function (p, j) { kick6("pn" + j, "sel12", T(1600)); }); }, T(it.n * 260 + 300)); say(it.x[0], function () { if (my !== run) return; busy = false; say(it.ask); });
    }
    drag12("dg", function () { goal = null; return dog; }, function () { return can() && st === "drive"; }, null, function (x, y) { dog = [Math.max(20, Math.min(580, x)), Math.max(sea ? 40 : 120, Math.min(322, y))]; put("dg", dog[0], dog[1]); }, function (x, y) { face("dgf", x < dog[0] - 0.5 || (x < dog[0] + 0.5 && $("dgf").getAttribute("transform"))); dog = [x, y]; });
    $("sv").addEventListener("click", function (e) { if (!can() || st !== "drive" || (e.target.closest && e.target.closest("#dg"))) return; var R = $("sv").getBoundingClientRect(), k = 600 / R.width; goal = [Math.max(24, Math.min(576, (e.clientX - R.left) * k)), Math.max(sea ? 50 : 130, Math.min(320, (e.clientY - R.top) * k + (sea ? 0 : 26)))]; cls("dgb", sea ? "swim16" : "walk16"); });
    tm = setInterval(tick, 33);
    window.__a = function () { return { can: can(), st: st, dog: dog, moving: !!goal, M: M.map(function (m) { return [m.x, m.y - (sea || ban ? 0 : 16), m.pen]; }), PN: PN, B: BX, want: it.pens, over: over }; };
    sayAll(first ? ["i1", "mo1"] : [], done9(my, function () { busy = false; }));
  }

  /* ================= game 2: Big Horn ================= */
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, busy = true, over = false, missed = false, O = shuffle(it.opts.slice()), X = [118, 300, 482], Y = 298, H = [96, 176], k = it.k, HS = { bananas: 0.62, grapes: 0.62, birds: 0.6, fish: 0.6, elephants: 0.56, sheep: 0.6, cows: 0.56, "class": 0.52, crowd: 0.56, team: 0.58, family: 0.62 }[k], air = k === "birds" || k === "fish";
    function cap16(w) { var P = [], fs; it.s.split("___").forEach(function (q, i) { if (i) P.push(w ? { t: w, k: "w", r: 1 } : { k: "g" }); q.trim().split(" ").forEach(function (t) { if (t) P.push({ t: t, k: "w" }); }); }); P.forEach(function (p) { if (p.k === "g") p.j = 0; }); fs = line14(P, 300, 540, 34, 0.4); return P.map(function (q) { return q.k === "w" ? tt9(q.t, q.x - 300, fs * 0.35, fs.toFixed(1), q.r ? "#1F9E5A" : "#1E2A4A", 700) : '<rect x="' + (q.x - 300 - fs * 0.55) + '" y="' + -fs * 0.58 + '" width="' + fs * 1.1 + '" height="' + fs * 1.16 + '" rx="8" fill="#FFF1CF" stroke="#E5533D" stroke-width="4"/>'; }).join(""); }
    world(town16({ g: 210 }) + '<g id="pst" transform="translate(446 160)"><rect x="-128" y="-78" width="256" height="150" rx="10" fill="#FFF6D6" stroke="#8A5A20" stroke-width="5"/><rect x="-128" y="-78" width="256" height="30" rx="8" fill="#E5533D" stroke="#8A5A20" stroke-width="5"/>' + tt9("MISSING!", 0, -56, 21, "#fff", 800) + group16("ms", k, k === "class" ? -22 : 0, air ? 58 : 62, HS) + "</g>" +
      '<g id="hn" transform="translate(' + H[0] + " " + H[1] + ')"><g id="hnb">' + horn16(1) + '</g></g><g transform="translate(36 244)">' + fig14("mo2", "mo", 0.8) + '</g><g id="wds">' + card15("cd", 300, 38, 580, 60, '<g id="cdt">' + cap16("") + "</g>") + '</g><g id="run"></g><g id="tags">' + O.map(function (w, i) { return tag16("tg" + i, w, X[i], Y, ["#2F6FD6", "#D9621A", "#8C5BC9"][i]); }).join("") + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Who is <b>missing</b>? Call them with one word!", "少了哪一群？选一个词，拖进大喇叭，把整群叫回来！", paper12(""));
    function can() { return !busy && !over && !locked() && my === run; }
    function call(i) {
      busy = true; var w = O[i], ok = w === it.w, g = ok ? k : D.COME[w], fly = g === "birds" || g === "fish", yy = fly ? 306 : 318; SFX.whoosh(); moveTo("tg" + i, H[0], H[1], 0.3, T(320));
      later(function () { if (my !== run) return; off15("tg" + i); SFX.toot(); kick6("hnb", "sel12", T(1100)); add('<g id="tt">' + toot16(212, 176) + "</g>"); say("h_" + w); off15("tags"); }, T(340));
      later(function () {
        if (my !== run) return; rm("tt"); $("run").innerHTML = group16("gr", g, -190, yy, 0.86); walk16("gr", g, true); snd16(g); if (g === "elephants" || g === "cows") { cls("sv", "quake16"); later(function () { cls("sv", "quake16", false); }, T(1000)); }
        void $("gr").getBoundingClientRect(); moveTo("gr", ok ? 300 : 800, yy, 0.86, T(ok ? 1100 : 2600));
        if (ok) {
          later(function () { if (my !== run) return; walk16("gr", g, false); hop16("gr", g); rm("pst"); sparkle(300, 230, true); $("cdt").innerHTML = cap16(it.w); kick6("cdb", "clk14", T(500)); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; }, T(1120));
          over = true; win16(it, "ok2"); mark(!missed, rc("bh-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.t)); sayAll([it.v, "ok2"]); nextBtn(function () { playG2(r + 1, done); }); return;
        }
        missed = true; var N = D.GEN["xw_" + w]; bad(N[1], N[2]); // the wrong group runs through the town
        say(N[0], function () { later(function () { if (my !== run) return; $("run").innerHTML = ""; off15("tg" + i, true); off15("tags", true); moveTo("tg" + i, X[i], Y, 0, T(320)); later(function () { if (my !== run) return; busy = false; say(it.p); }, T(360)); }, T(500)); });
      }, T(1300));
    }
    [0, 1, 2].forEach(function (i) { drag12("tg" + i, function () { return [X[i], Y]; }, can, function () { call(i); }, function (x, y) { if (y < 250 && x < 300) call(i); else moveTo("tg" + i, X[i], Y, 0, T(250)); }); });
    window.__b = function () { return { can: can(), want: O.indexOf(it.w), X: X, Y: Y, H: H, over: over }; };
    sayAll((first ? ["i2", "mo2"] : []).concat([it.p]), done9(my, function () { busy = false; }));
  }

  /* ================= game 3: Parade Gates ================= */
  function dust16(id) { return '<g id="' + id + '"><g class="walk16"><g fill="#F4EBD9" stroke="#B59B6A" stroke-width="4"><circle cx="-52" cy="-24" r="25"/><circle cx="52" cy="-24" r="25"/><circle cx="-24" cy="-46" r="28"/><circle cx="24" cy="-46" r="28"/><circle cx="0" cy="-24" r="30"/></g><ellipse cx="0" cy="-30" rx="56" ry="22" fill="#F4EBD9"/>' + tt9("?", 0, -18, 46, "#8A5A20", 800) + "</g></g>"; }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, busy = true, over = false, missed = false, O = shuffle(it.gates.slice()), X = [104, 300, 496], up = {};
    function pic(k) { var s = { "class": 0.42, crowd: 0.48, cows: 0.45, elephants: 0.46, team: 0.5, birds: 0.47, fish: 0.5, sheep: 0.5, bananas: 0.55, grapes: 0.6 }[k]; return '<rect x="-78" y="-46" width="156" height="92" fill="' + (k === "fish" ? "#5DB8EE" : k === "birds" ? "#BFE7FF" : "#CBEFB8") + '"/>' + group16("gp_" + k, k, k === "class" ? -20 : k === "birds" || k === "fish" ? -14 : k === "elephants" ? -6 : 0, k === "birds" || k === "fish" ? 38 : 40, s); }
    world(town16({ g: 150, big: 1 }) + O.map(function (k, i) {
      return '<g transform="translate(' + X[i] + ' 0)"><g class="tapc" id="gt' + i + '"><path d="M-90 258 V28 Q-90 10 -72 10 H72 Q90 10 90 28 V258 H62 V132 H-62 V258Z" fill="#D9C6A5" stroke="#6E5A46" stroke-width="5" stroke-linejoin="round"/><rect x="-62" y="132" width="124" height="126" fill="#5B4A3A"/>' + pic(k).replace(/^/, '<g transform="translate(0 72)">') + '<rect x="-80" y="-48" width="160" height="96" rx="6" fill="none" stroke="#6E5A46" stroke-width="5"/></g><g id="br' + i + '" class="mv drag6" style="transform:translate(0px,0px)"><rect x="-60" y="136" width="120" height="120" rx="6" fill="' + ["#E5533D", "#2F6FD6", "#F5A623"][i] + '" stroke="#1E2A4A" stroke-width="4"/><path d="M-30 140 V252 M0 140 V252 M30 140 V252" stroke="#fff" stroke-width="7"/><rect x="-20" y="188" width="40" height="18" rx="8" fill="#1E2A4A"/></g></g></g>';
    }).join("") + '<g id="wds"></g><g id="run"></g><g id="dsw" class="mv" style="transform:translate(-90px,322px)">' + dust16("ds") + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Listen! Who is coming? <b>Open the gate!</b>", "听一听，谁来了？把对的门往上拉开！也可以点一点门。", '<button class="hear15" id="hear">🔊 Listen <small>再听一遍</small></button>' + paper12(it.line));
    function can() { return !busy && !over && !locked() && my === run; }
    function open(i) {
      busy = true; SFX.whir(); moveTo("br" + i, 0, -122, 0, T(420)); $("br" + i).style.opacity = 1; later(function () { if (my === run) off15("br" + i); }, T(430)); moveTo("dsw", X[i], 316, 0, T(650));
      later(function () {
        if (my !== run) return; var k = O[i];
        if (k === it.k) {
          over = true; off15("dsw"); puff(X[i], 280); $("run").innerHTML = '<g class="pop15">' + group16("gr", k, Math.max(170, Math.min(430, X[i])), k === "birds" || k === "fish" ? 300 : 322, 0.9) + "</g>"; walk16("gr", k, true); snd16(k); sparkle(X[i], 250, true); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win16(it, "ok3");
          mark(!missed, rc("pg-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.t)); sayAll([it.v, "ok3"]); nextBtn(function () { playG3(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); kick6("ds", "no14", T(1300)); hop16("gp_" + k, k); var N = D.GEN["x3_" + k]; bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; off15("br" + i, true); moveTo("br" + i, 0, 0, 0, T(350)); moveTo("dsw", 70, 322, 0, T(500)); SFX.click(); later(function () { say(it.say); busy = false; }, T(520)); });
      }, T(720));
    }
    [0, 1, 2].forEach(function (i) { $("gt" + i).addEventListener("click", function () { if (can()) open(i); }); drag12("br" + i, function () { return [0, 0]; }, can, function () { open(i); }, function (x, y) { if (y < -36) open(i); else moveTo("br" + i, 0, 0, 0, T(250)); }); });
    $("hear").addEventListener("click", function () { if (can()) say(it.say); });
    window.__c = function () { return { can: can(), want: O.indexOf(it.k), X: X, Y: 220, over: over }; };
    later(function () { if (my === run) { moveTo("dsw", 70, 322, 0, T(1200)); SFX.drum(); later(SFX.drum, T(400)); later(SFX.drum, T(800)); } }, T(first ? 600 : 100));
    sayAll((first ? ["i3", "mo3"] : []).concat([it.say]), done9(my, function () { busy = false; }));
  }

  /* ================= game 4: Silly Photos ================= */
  function pic16(it, silly) {
    var k = it.k, o = it.one, W = 360, H = 176, bg, x = 170, y = 164, s = 0.82;
    if (silly && o.snk) { bg = sea16(); y = 160; } else if (k === "fish" && !silly) { bg = sea16(); y = 158; } else if (o.wing && silly) { bg = '<rect width="600" height="330" fill="#BFE7FF"/><g fill="#fff"><path d="M20 60 q6 -26 32 -20 q18 -22 40 0 q26 -2 22 20Z"/><path d="M250 156 q6 -26 32 -20 q18 -22 40 0 q26 -2 22 20Z"/><circle cx="336" cy="26" r="16" fill="#FFD84D"/></g>'; y = k === "fish" ? 158 : 142; } else if (k === "birds" && !silly) { bg = '<g transform="translate(-60 0)">' + town16({ g: 150 }) + "</g>"; y = 150; } else bg = '<g transform="translate(-60 -76)">' + town16({ g: 170 }) + "</g>";
    if (k === "birds" && silly) { return '<g transform="translate(-60 -76)">' + town16({ g: 170 }) + "</g>" + group16("ph", k, 166, 166, 0.82, { one: { horn: 1, stand: 1 }, cl: "walk16" }); }
    if (k === "bananas") s = 0.86; if (k === "elephants") s = 0.84; return bg + group16("ph", k, x, y, s, { one: silly ? o : null, plain: silly && k === "bananas", cl: k === "fish" || (silly && (o.wing || o.snk)) || k === "birds" ? "swim16" : silly ? "jump16" : "" }).replace("<svg", "<svg");
  }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, busy = true, over = false, missed = false, st = 0, O = shuffle(it.opts.slice()), X = [118, 300, 482], Y = 298, CY = 238, last = r === R4.length - 1, P;
    function lay(w, col) { P = ["a", w, "of", it.of].map(function (t) { return { t: t, k: "w" }; }); var fs = line14(P, 300, 420, 36, 0.6); return P.map(function (q, i) { return '<g class="tapc wd16" id="wd' + i + '"><g id="wd' + i + 'b">' + tt9(q.t, q.x - 300, 12, fs.toFixed(1), i === 1 && col ? col : "#1E2A4A", 700) + '</g><rect x="' + (q.x - 300 - q.w / 2 - 10) + '" y="-28" width="' + (q.w + 20) + '" height="56" fill="#fff" fill-opacity="0"/></g>'; }).join(""); }
    world('<rect width="600" height="330" fill="#F7D9B8"/><path d="M0 60 H600 M0 150 H600 M0 270 H600" stroke="#EFC79C" stroke-width="6"/><g transform="translate(300 104)"><g id="phw">' + print16("pr", 360, 176, '<g id="phi">' + pic16(it, true) + "</g>") + '</g></g><g id="wds">' + card15("cd", 300, CY, 460, 56, '<g id="cdt">' + lay(it.bad) + "</g>") + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("One word is <b>wrong</b>. Tap it!", "有一个词写错了，点一点照片下面的那个词！", paper12(""));
    function can() { return !busy && !over && !locked() && my === run; }
    function wire() { P.forEach(function (_, i) { $("wd" + i).addEventListener("click", function () { tap(i); }); }); }
    function tap(i) {
      if (!can() || st) return; busy = true;
      if (i !== 1) { missed = true; SFX.boing(); kick6("wd" + i + "b", "hop7", T(700)); var N = D.GEN.fine; bad(N[1], N[2]); say("fine", function () { if (my !== run) return; busy = false; say(it.c); }); return; }
      st = 1; SFX.pop(); $("cdt").innerHTML = lay(it.bad, "#D3221B"); kick6("wd1b", "no14", T(1000)); panel.innerHTML = taskHTML("Which <b>word</b> do we need?", "应该用哪个词？把它拖到照片下面！", paper12("")); note("🔍 " + D.GEN.found[1] + ' <span class="zhs">' + D.GEN.found[2] + "</span>");
      add('<g id="tags">' + O.map(function (w, j) { return tag16("tg" + j, w, X[j], Y, ["#2F6FD6", "#D9621A", "#8C5BC9"][j]); }).join("") + "</g>"); top7(); O.forEach(function (_, j) { drag12("tg" + j, function () { return [X[j], Y]; }, can, function () { fix(j); }, function (x, y) { if (y < 268) fix(j); else moveTo("tg" + j, X[j], Y, 0, T(250)); }); });
      say("found", done9(my, function () { busy = false; }));
    }
    function fix(j) {
      busy = true; SFX.whoosh(); moveTo("tg" + j, P[1].x, CY, 0.8, T(300));
      later(function () {
        if (my !== run) return;
        if (O[j] !== it.w) { missed = true; SFX.boing(); kick6("phw", "no14", T(1200)); var N = D.GEN["e_" + O[j]]; bad(N[1], N[2]); moveTo("tg" + j, X[j], Y, 0, T(400)); say(N[0], function () { if (my !== run) return; busy = false; say(it.p); }); return; }
        over = true; rm("tags"); $("cdt").innerHTML = lay(it.w, "#1F9E5A"); kick6("cdb", "clk14", T(500)); SFX.whir(); cls("phw", "trn15"); later(function () { if (my !== run) return; cls("phw", "trn15", false); $("phi").innerHTML = '<g class="pop15">' + pic16(it, false) + "</g>"; snd16(it.k); sparkle(300, 110, true); }, T(500));
        $("fs").innerHTML = '<b class="fixed">' + it.t.charAt(0).toUpperCase() + it.t.slice(1) + "</b>"; win16(it, "ok4"); mark(!missed, rc("sp-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.b + " → " + it.t)); sayAll([it.v, "ok4"]); nextBtn(function () { if (last) snap16(done); else playG4(r + 1, done); });
      }, T(320));
    }
    wire(); window.__d = function () { return { can: can(), st: st, X: P.map(function (q) { return q.x; }), CY: CY, want: O.indexOf(it.w), TX: X, TY: Y, over: over }; };
    sayAll((first ? ["i4", "mo4"] : []).concat([it.silly[0]]), done9(my, function () { busy = false; }));
  }

  /* ---------- the child's own big photo: one choice after each game, then the shutter ---------- */
  var ALL16 = ["birds", "elephants", "crowd", "class", "cows", "team", "sheep", "family", "bananas", "grapes", "fish"], FR16 = { gold: ["#FFD84D", "#B87400"], blue: ["#6DC1F5", "#1D4F8F"], pink: ["#FF9BC0", "#A81F52"] }, POSE16 = { jump: "jump16", dance: "sng12", silly: "" };
  var PICK16 = [["g", ["cows", "team", "fish"], "Who is in the <b>front</b>?", "谁站在最前面？"], ["p", ["jump", "dance", "silly"], "What do they <b>do</b>?", "他们做什么动作？"], ["c", ["gold", "blue", "pink"], "Pick a <b>frame</b>!", "选一个相框！"]];
  function mine16() { return { g: my16.g || "cows", p: my16.p || "jump", c: my16.c || "gold" }; }
  // the photo, 480 × 264, its middle at (0, 0)
  function photo16(id, m, tap) { var c = FR16[m.c]; return '<g id="' + id + '"><rect x="-256" y="-148" width="512" height="296" rx="16" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="6"/><svg x="-240" y="-132" width="480" height="264" viewBox="0 0 600 330">' + townPhoto16(ALL16, m.g, m.p === "silly" ? { face: 1 } : null).replace(new RegExp('(id="tp_' + m.g + 'm\\d+b" class=")', "g"), "$1" + POSE16[m.p]) + "</svg>" + [[-248, -140], [248, -140], [-248, 140], [248, 140]].map(function (p) { return gAt(p[0], p[1], 1, star5(14, "#fff", c[1])); }).join("") + "</g>"; }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK16[i], chosen = false; bag.push(i); gtitle.innerHTML = "<b>📸 My big photo</b><span>我的大合影</span>";
    function art(v) { var m = mine16(), k = i ? m.g : v, one = i === 1 && v === "silly" ? { face: 1 } : null; if (i === 2) return '<rect x="-58" y="-34" width="116" height="68" rx="9" fill="' + FR16[v][0] + '" stroke="' + FR16[v][1] + '" stroke-width="5"/><rect x="-42" y="-20" width="84" height="40" fill="#BFE7FF"/>'; if (i === 0) return group16("ar_" + v, k, 0, k === "fish" ? 36 : 32, k === "fish" ? 0.5 : 0.46); var h = k === "fish" ? gAt(0, -6, 0.9, '<g class="' + POSE16[v] + '">' + one16(k, 0, one) + "</g>") : gAt(-4, 20, k === "cows" ? 0.72 : 0.62, '<g class="' + POSE16[v] + '">' + one16(k, 0, one) + "</g>"); return h + tt9({ jump: "jump", dance: "dance", silly: "silly face" }[v], 0, 41, 19, "#1E2A4A", 800); }
    function draw() {
      world('<rect width="600" height="330" fill="#EFE6FF"/><g transform="translate(206 165) scale(.76)">' + photo16("mp", mine16()) + "</g>" + K[1].map(function (v, j) { var on = my16[K[0]] === v && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(508 ' + (62 + j * 102) + ')"><rect x="-82" y="-48" width="164" height="96" rx="14" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(v) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my16[K[0]] = K[1][+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(206, 220, true); if (!$("nextq")) nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[2] + "<small>" + K[3] + '</small></div><div class="note" id="note">📸 ' + bag.length + " / 3</div></div>"; say("bag" + i);
  }
  function snap16(done) {
    run++; var my = run, busy = true, over = false, m = mine16(), k; for (k in m) my16[k] = m[k]; gtitle.innerHTML = "<b>📸 My big photo</b><span>我的大合影</span>";
    world('<g transform="scale(1)">' + townPhoto16(ALL16, m.g, m.p === "silly" ? { face: 1 } : null) + '</g><g id="wds"></g><path d="M10 42 V10 H42 M558 10 H590 V42 M590 288 V320 H558 M42 320 H10 V288" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g id="cnt"></g><g id="sh" class="tapc" transform="translate(534 68)"><g id="shb"><circle r="44" fill="#fff" stroke="#1E2A4A" stroke-width="5"/><circle r="33" fill="#E5533D" stroke="#8E2415" stroke-width="4"/></g></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Three, two, one! Press the <b>red button</b>!", "三，二，一！按下红色快门！", "");
    function can() { return !busy && !over && !locked() && my === run; }
    var W = WB16.snap || [], at = function (w, d) { for (var i = 0; i < W.length; i++) if (W[i][0].toLowerCase() === w) return W[i][1]; return d; };
    [["3", at("three", 1500)], ["2", at("two", 2200)], ["1", at("one", 2900)]].forEach(function (q) { later(function () { if (my !== run || !$("cnt")) return; $("cnt").innerHTML = '<g class="pop"><circle cx="300" cy="92" r="52" fill="#1E2A4A"/>' + tt9(q[0], 300, 118, 74, "#FFD84D", 800) + "</g>"; SFX.click(); }, T(q[1])); });
    $("sh").addEventListener("click", function () { if (!can()) return; over = true; SFX.click(); SFX.snip(); add('<rect id="fl" width="600" height="330" fill="#fff"/>'); later(function () { if (my === run) show16(done); }, T(420)); });
    window.__e = function () { return { can: can(), P: [534, 68], over: over }; }; say("snap", done9(my, function () { busy = false; if ($("cnt")) $("cnt").innerHTML = ""; cls("shb", "sel12"); }));
  }
  function show16(done) {
    run++; var my = run, open = false, m = mine16(); gtitle.innerHTML = "<b>🎉 The photo show</b><span>全镇照片展</span>";
    world('<rect width="600" height="330" fill="#3B2A6E"/><path d="M0 306 H600" stroke="#6C4BD8" stroke-width="50"/><g transform="translate(300 148) scale(.94)">' + photo16("mp", m) + "</g>" + '<g id="wds"></g><g transform="translate(300 304)"><rect x="-190" y="-22" width="380" height="44" rx="12" fill="#fff" stroke="' + FR16[m.c][1] + '" stroke-width="5"/>' + tt9(G16[m.g].ph, 0, 11, 31, "#1E2A4A", 800) + '</g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>Our big town photo!</b><small>我们的全镇大合影！</small></div><div class="note" id="note">🎶 Tap your friends! 点一点照片里的朋友！</div></div>'; confetti(40); SFX.fanfare(); BX9 = [120, 210, 300, 390, 480];
    each(document.querySelectorAll(".tg16"), function (e) { e.addEventListener("click", function () { if (!open || my !== run || locked()) return; var k = e.getAttribute("data-k"), n = $("note"); snd16(k); hop16("tp_" + k, k, 0, "hop7", 900); if (n) n.innerHTML = "🎶 <b>" + G16[k].ph + "</b> " + G16[k].zh; say("v2_" + k); }); });
    sayAll(["v2_" + m.g, "fin"], done9(my, function () { open = true; nextBtn(function () { playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true); }));
  }
