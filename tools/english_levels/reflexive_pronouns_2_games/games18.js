  /* ===================== The Camp by the Lake: reflexive pronouns, more than one ===================== */
  function off15(id, sel) { var e = $(id); if (e) e.style.display = sel ? "" : "none"; }
  function card15(id, x, y, w, h, inside) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="#8C5BC9" stroke-width="5"/>' + inside + "</g></g>"; }
  function win17(it, k) { var G = D.GEN[k]; SFX.ding(); confetti(16); good(G[1], G[2] + it.zh); }
  SFX.burp = function () { beepX(150, 0, 0.12, "sawtooth"); beepX(104, 0.1, 0.3, "sawtooth"); };
  SFX.quack = function () { beepX(420, 0, 0.09, "sawtooth"); beepX(330, 0.08, 0.14, "sawtooth"); };
  SFX.skip = function () { beepX(620, 0, 0.05, "sine"); beepX(900, 0.05, 0.07, "sine"); };
  // a sentence on a card; ___ is the gap; w fills it. Middle of the card at (0, 0)
  function sent17(s, w, wd, fs) {
    var P = [], z; s.split("___").forEach(function (q, i) { if (i) P.push(w ? { t: w + (/^[.!”]/.test(q) ? q : ""), k: "w", r: 1 } : { k: "g" }); (i && w && /^[.!”]/.test(q) ? "" : q).trim().split(" ").forEach(function (t) { if (t && !/^[.!”]+$/.test(t)) P.push({ t: t, k: "w" }); }); }); P.forEach(function (p) { if (p.k === "g") p.j = 0; });
    z = line14(P, 300, wd, fs || 32, 0.4); return P.map(function (q) { return q.k === "w" ? tt9(q.t, q.x - 300, z * 0.35, z.toFixed(1), q.r ? "#1F9E5A" : "#1E2A4A", 700) : '<rect x="' + (q.x - 300 - z * 0.55) + '" y="' + -z * 0.58 + '" width="' + z * 1.1 + '" height="' + z * 1.16 + '" rx="8" fill="#FFF1CF" stroke="#E5533D" stroke-width="4"/>'; }).join("");
  }
  function listen17(en) { return '<button class="hear15" id="hear">🔊 Listen <small>再听一遍</small></button>' + paper12(en || ""); }
  function hear17(can, k) { $("hear").addEventListener("click", function () { if (can()) say(k); }); }
  // a small hand mirror, only for the child's own show
  function pr17(p) { return p === "food" ? food18() : p !== "glass" ? prop17(p) : '<rect x="-5" y="8" width="10" height="28" rx="5" fill="#C2489B" stroke="#1E2A4A" stroke-width="3"/><ellipse cy="-8" rx="20" ry="22" fill="#FF9BC0" stroke="#1E2A4A" stroke-width="4"/><ellipse cy="-8" rx="13" ry="15" fill="#DFF5FF" stroke="#1E2A4A" stroke-width="2"/><path d="M-6 -6 L4 -17 M-2 1 L8 -10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'; }
  // before and after washing or drying
  function pre18(p, w) { return p === "towel" ? { wet: 1 } : p === "sponge" && !/^(dog|cat)/.test(w) ? { mess: 1 } : {}; }
  function post18(p) { return p === "sponge" ? { foam: 1, face: "silly" } : p === "glass" ? { arm: "wave" } : { arm: "up" }; }
  // everybody has an own thing: it flies away and comes back to the same one. ids of the characters id0, id1 …; X their places, y their feet
  function act18(p, id, L, X, y, my, cb) {
    var alive = function () { return my === run; }, n = 0; SFX.whoosh();
    $("ac").innerHTML = L.map(function (w, i) { return '<g id="ap' + i + '" class="mv" style="transform:translate(' + X[i] + "px," + (y - 56) + 'px)"><g id="ap' + i + 'b">' + pr17(p) + "</g></g>"; }).join("");
    L.forEach(function (w, i) {
      var a = [X[i], y - 56], m = [X[i] - 60, y - 128], b = [X[i], y - (/^(dog|cat|duck)/.test(w) ? 42 : 58)];
      fly17("ap" + i, a, [a[0] - 60, a[1] - 20], m, T(450), 200, alive, function () { fly17("ap" + i, m, [a[0] + 60, m[1] - 10], b, T(480), 160, alive, function () {
        cls("ap" + i + "b", "rub17"); if (!i) { if (p === "sponge") SFX.squeak(); else if (p === "glass") SFX.chime(); else SFX.whir(); }
        later(function () { if (!alive()) return; setWho18(id + i, w, post18(p)); kick6(id + i + "b", "hop7", T(1300)); }, T(700)); later(function () { if (alive() && ++n === L.length) { $("ac").innerHTML = ""; if (cb) cb(); } }, T(1900));
      }); });
    });
  }
  function spots18(L, x, gap) { return L.map(function (_, i) { return x + (i - (L.length - 1) / 2) * gap; }); }

  /* ================= game 1: Sandwich Slingshot ================= */
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, busy = true, over = false, missed = false, O = shuffle([it.one, it.many]), want = O.indexOf(it.w === "yourself" ? it.one : it.many), X = [118, 482], Y = 262, B = [300, 236], fd = it.prop === "food", gap = function (L) { return L.length > 2 ? 58 : 70; };
    // what Bolt says; lit: the end of the word (self or selves) lights up, only after an answer
    function words(lit) { var e = it.w === "yourself" ? "self" : "selves"; return '<text x="0" y="13" text-anchor="middle" font-size="38" font-weight="700" fill="#1E2A4A" ' + F + ">" + it.s.split(e)[0] + '<tspan fill="' + (lit ? "#D9480F" : "#1E2A4A") + '">' + e + "</tspan>!</text>"; }
    function light() { $("cdt").innerHTML = words(1); kick6("cdb", "clk14", T(500)); }
    world(camp18({ g: 208, lake: 160 }) + '<g id="wds">' + card15("cd", 300, 36, 400, 58, '<g id="cdt">' + words() + "</g>") + '<path d="M280 62 L300 90 L318 62Z" fill="#fff"/><path d="M280 65 L300 90 L318 65" fill="none" stroke="#8C5BC9" stroke-width="5" stroke-linejoin="round"/></g>' + prof(300, 212, 0.56) +
      O.map(function (L, i) { return '<g class="tapc" id="tp' + i + '"><ellipse id="rg' + i + '" cx="' + X[i] + '" cy="' + (Y + 8) + '" rx="106" ry="26" fill="#8FD07F" stroke="#3B8A3E" stroke-width="4"/><g id="gp' + i + '">' + team18("g" + i + "_", L, X[i], Y, gap(L), 0.94, fd ? {} : it.prop === "towel" ? { wet: 1 } : { mess: 1 }) + "</g>" + (fd ? table18(X[i], Y + 22, 1.15) : "") + '<rect x="' + (X[i] - 112) + '" y="130" width="224" height="164" fill="#fff" fill-opacity="0"/></g>'; }).join("") +
      '<path d="M300 326 V282 M300 286 Q270 278 270 236 M300 286 Q330 278 330 236" stroke="#4E2F14" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M300 326 V282 M300 286 Q270 278 270 236 M300 286 Q330 278 330 236" stroke="#A8703C" stroke-width="10" fill="none" stroke-linecap="round"/><path id="bnd" stroke="#E5533D" stroke-width="6" fill="none" stroke-linecap="round"/><g id="aw"></g><g id="ac"></g><g id="shot" class="mv drag6" style="transform:translate(' + B[0] + "px," + B[1] + 'px)"><g id="shotb">' + pr17(it.prop) + '</g><rect x="-46" y="-42" width="92" height="84" fill="#fff" fill-opacity="0"/></g><g id="gs"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Bolt talks to <b>one person</b>, or <b>more than one</b>?", "Bolt 在对一个人说，还是对好几个人说？把弹弓往后拉，松手，送给他们！也可以直接点。", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function band(x, y) { $("bnd").setAttribute("d", "M270 238 L" + x + " " + y + " L330 238"); }
    function ring(i) { [0, 1].forEach(function (j) { $("rg" + j).setAttribute("fill", j === i ? "#FFE45C" : "#8FD07F"); $("rg" + j).setAttribute("stroke", j === i ? "#D99A00" : "#3B8A3E"); }); }
    function arrow(i) { var d = i ? 1 : -1; $("aw").innerHTML = i < 0 ? "" : '<path d="M' + (300 + d * 34) + " 196 Q" + (300 + d * 70) + ' 128 ' + (300 + d * 120) + ' 142" stroke="#FFD84D" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M' + (300 + d * 112) + " 124 L" + (300 + d * 140) + " 148 L" + (300 + d * 106) + ' 160Z" fill="#FFD84D"/>'; }
    function side(x) { return Math.abs(x - 300) < 12 ? -1 : x < 300 ? 1 : 0; }
    function put(x, y) { x = Math.max(215, Math.min(385, x)); y = Math.max(236, Math.min(304, y)); var e = $("shot"); e.style.transition = "none"; e.style.transform = "translate(" + x + "px," + y + "px)"; band(x, y); var i = side(x); ring(i); arrow(i); }
    function rest(ms) { band(B[0], B[1]); moveTo("shot", B[0], B[1], 0, T(ms)); ring(-1); arrow(-1); }
    function shoot(i) {
      busy = true; arrow(-1); var L = O[i], xs = spots18(L, X[i], gap(L)), ok = i === want, from = [300 + (i ? -70 : 70), 290]; put(from[0], from[1]); arrow(-1); SFX.whir();
      later(function () { if (my !== run) return; band(B[0], B[1]); SFX.boing(); fly17("shot", from, [(300 + X[i]) / 2, 40], [X[i], Y - 60], T(720), 360, function () { return my === run; }, land); }, T(380));
      function land() {
        SFX.pop(); off15("shot"); sparkle(X[i], 190, ok);
        if (ok) {
          over = true; $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok1"); light(); var N1 = D.GEN["x1_" + it.w]; good(N1[1], N1[2] + it.zh); mark(!missed, rc("sl-" + it.id, it.tag, it.q, it.opts.slice(), it.ans, D.GEN["x1_" + it.w][1]));
          if (fd) { $("ac").innerHTML = xs.map(function (x) { return gAt(x, Y - 36, 0.8, food18()); }).join(""); L.forEach(function (w, j) { setWho18("g" + i + "_" + j, w, { arm: "up", face: "silly" }); kick6("g" + i + "_" + j + "b", "hop7", T(1400)); }); } else act18(it.prop, "g" + i + "_", L, xs, Y, my);
          sayAll([it.v, "ok1", N1[0]]); nextBtn(function () { playG1(r + 1, done); }); return;
        }
        missed = true; L.forEach(function (w, j) { setWho18("g" + i + "_" + j, w, { face: "o" }); }); var N = D.GEN["x1_" + it.w], d = i ? -1 : 1; SFX.quack(); light(); bad(N[1], N[2]);
        $("gs").innerHTML = '<g id="gse" class="mv" style="transform:translate(' + (X[i] + d * 90) + 'px,322px)"><g class="wad18"><g transform="scale(' + d * 0.84 + ' .84)">' + goose18({}) + gAt(78, -88, 0.8, pr17(it.prop)) + "</g></g></g>"; later(function () { if (my === run) moveTo("gse", 300 - d * 60, 322, 0, T(1500)); }, T(250));
        say(N[0], function () { later(function () { if (my !== run) return; $("gs").innerHTML = ""; L.forEach(function (w, j) { setWho18("g" + i + "_" + j, w, fd ? {} : pre18(it.prop, w)); }); var e = $("shot"); e.style.transition = "none"; e.style.transform = "translate(300px,236px)"; off15("shot", true); ring(-1); $("cdt").innerHTML = words(); busy = false; say(it.v); }, T(700)); });
      }
    }
    band(B[0], B[1]);
    drag12("shot", function () { return B; }, can, null, function (x) { var i = side(x); if (i < 0) rest(200); else shoot(i); }, put);
    O.forEach(function (_, i) { $("tp" + i).addEventListener("click", function () { if (can()) shoot(i); }); });
    hear17(can, it.v); window.__a = function () { return { can: can(), want: want, X: X, Y: 200, B: B, P: [[372, 292], [228, 292]], over: over }; };
    sayAll((first ? ["i1", "mo1"] : []).concat([it.v]), done9(my, function () { busy = false; }));
  }

  /* ================= game 2: Skip the Stone ================= */
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, busy = true, over = false, missed = false, O = shuffle(it.opts.slice()), want = O.indexOf(it.w), X = [104, 300, 496], Y = 298, GX = 430, xs = spots18(it.who, GX, 92), GY = 170;
    world(camp18({ g: 268, lake: 150 }) + '<path d="M296 150 H600 V178 Q460 188 330 178 Q300 172 296 150Z" fill="#5FAE5A" stroke="#2C6B35" stroke-width="3"/><g id="rf"></g><g id="wds">' + card15("cd", 300, 34, 570, 54, '<g id="cdt">' + sent17(it.s, "", 540, 31) + "</g>") + "</g>" + (it.sp === "mo" ? gAt(250, 166, 1, fig14("mo5", "mo", 0.62)) : "") +
      it.who.map(function (w, i) { return put18("pk" + i, w, xs[i], GY, 0.94, it.sp && it.sp === w ? { arm: "up" } : {}); }).join("") + '<g id="rp"></g><g id="dk"></g>' +
      O.map(function (w, i) { return '<g id="st' + i + '" class="mv drag6" style="transform:translate(' + X[i] + "px," + Y + 'px)"><g id="st' + i + 'b">' + stone18(w, 172) + '</g><rect x="-94" y="-36" width="188" height="72" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Throw the stone with the <b>right word</b>!", "把写着对的词的石头扔到湖面上！点一下也可以。", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function ripple(x, y) { $("rp").innerHTML += '<ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="9" fill="none" stroke="#CDEBFF" stroke-width="4"/>'; }
    function toss(i, x0, y0) {
      busy = true; var w = O[i], ok = i === want, H = [[x0 + (GX - x0) * 0.34, 246], [x0 + (GX - x0) * 0.68, 232], [GX, 222]], al = function () { return my === run; }; SFX.whoosh();
      (function hop(k, a) { fly17("st" + i, a, [(a[0] + H[k][0]) / 2, Math.min(a[1], H[k][1]) - 70 + k * 16], H[k], T(430 - k * 50), 0, al, function () { SFX.skip(); ripple(H[k][0], H[k][1]); if (k < 2) hop(k + 1, H[k]); else sink(); }); })(0, [x0, y0]);
      function sink() {
        SFX.splash(); off15("st" + i); later(function () { if (my === run) $("rp").innerHTML = ""; }, T(500));
        if (ok) {
          over = true; $("rf").innerHTML = '<g transform="translate(0 ' + (GY + 14) + ')">' + it.who.map(function (q, j) { return '<g transform="translate(' + xs[j] + ' 0) scale(.94 -.72)"><g class="ref18">' + who18(q, { arm: "wave" }) + "</g></g>"; }).join("") + "</g>";
          SFX.chime(); it.who.forEach(function (q, j) { setWho18("pk" + j, q, { arm: "wave" }); kick6("pk" + j + "b", "hop7", T(1200)); }); $("cdt").innerHTML = sent17(it.s, it.w, 540, 31); kick6("cdb", "clk14", T(500)); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok2");
          mark(!missed, rc("sk-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.t)); sayAll([it.v, "ok2"]); nextBtn(function () { playG2(r + 1, done); }); return;
        }
        missed = true; SFX.quack(); $("dk").innerHTML = '<g id="dke" class="mv" style="transform:translate(' + GX + 'px,262px)"><g class="wad18">' + gAt(0, 0, 1.1, duck18({ glasses: 1, wet: 0 })) + '</g><path d="M-52 -6 Q-26 -18 0 -8 Q28 -18 54 -6 V10 H-52Z" fill="#3F7FC4"/><path d="M-52 -6 Q-26 -18 0 -8 Q28 -18 54 -6" stroke="#CDEBFF" stroke-width="4" fill="none"/></g>'; it.who.forEach(function (q, j) { setWho18("pk" + j, q, { face: "o" }); });
        var N = D.GEN["xw_" + w]; bad(N[1], N[2]);
        sayAll(["duckx", N[0]], function () { later(function () { if (my !== run) return; $("dk").innerHTML = ""; it.who.forEach(function (q, j) { setWho18("pk" + j, q, it.sp && it.sp === q ? { arm: "up" } : {}); }); off15("st" + i, true); moveTo("st" + i, X[i], Y, 0, T(300)); later(function () { if (my !== run) return; busy = false; say(it.p); }, T(320)); }, T(400)); });
      }
    }
    O.forEach(function (_, i) { drag12("st" + i, function () { return [X[i], Y]; }, can, function () { toss(i, X[i], Y); }, function (x, y) { if (y < 268) toss(i, x, y); else moveTo("st" + i, X[i], Y, 0, T(250)); }); });
    hear17(can, it.p); window.__b = function () { return { can: can(), want: want, X: X, Y: Y, B: [300, 235], over: over }; };
    sayAll((first ? ["i2", "mo2"] : []).concat([it.p]), done9(my, function () { busy = false; }));
  }

  /* ================= game 3: Pump the Tent ================= */
  // a puzzle half: "l" has a knob on its right side, "r" has the hole on its left side. The seam is at x = 0
  function wd18(t) { return Math.max(74, t.length * 20 + 30); }
  function half18(t, side, col) { var w = wd18(t); return side === "r" ? '<path d="M0 -30 H' + (w - 12) + " Q" + w + " -30 " + w + " -18 V18 Q" + w + " 30 " + (w - 12) + ' 30 H0 V12 A12 12 0 0 0 0 -12Z" fill="' + col + '" stroke="#1E2A4A" stroke-width="4" stroke-linejoin="round"/>' + tt9(t, w / 2 + 5, 12, 36, "#fff", 800) : '<path d="M0 -30 V-12 A12 12 0 0 1 0 12 V30 H' + (-w + 12) + " Q" + -w + " 30 " + -w + " 18 V-18 Q" + -w + " -30 " + (-w + 12) + ' -30Z" fill="' + col + '" stroke="#1E2A4A" stroke-width="4" stroke-linejoin="round"/>' + tt9(t, -w / 2, 12, 36, "#fff", 800); }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, busy = true, over = false, missed = false, K = 0.74, A = shuffle(["our", "your", "them"]), Z = shuffle(["self", "selves"]), CL = { our: "#C2489B", your: "#2F6FD6", them: "#D9621A", self: "#1F9E5A", selves: "#7A4FD8" }, LX = 104, LY = [112, 164, 216], RX = 128, RY = [112, 164], SX = 372, SY = 104, TX = 366, TY = 306, PX = 262, PY = 306, l = -1, rr = -1, n = 0, xs = spots18(it.who, 528, 74), U = it.who.length > 1 ? 0.88 : 1;
    world(camp18({ g: 236, lake: 0 }) + '<g id="wds">' + card15("cd", 300, 34, 560, 54, '<g id="cdt">' + sent17(it.s, "", 530, 31) + "</g>") + '</g><rect x="10" y="78" width="228" height="172" rx="16" fill="#FFF3DD" stroke="#8A5A20" stroke-width="4"/><rect x="' + (SX - 96) + '" y="' + (SY - 28) + '" width="216" height="56" rx="14" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><path d="M' + SX + " " + (SY - 18) + " v36" + '" stroke="#C9CFDC" stroke-width="4"/>' +
      (it.sp === "mo" ? gAt(36, 316, 1, fig14("mo8", "mo", 0.62)) : "") + '<path d="M' + (PX + 14) + " " + (PY - 6) + " Q" + (PX + 40) + " " + (PY + 12) + " " + (TX - 70) + " " + (PY - 4) + '" stroke="#1E2A4A" stroke-width="8" fill="none"/><g id="tn" class="mv" style="transform:translate(' + TX + "px," + TY + 'px)"></g>' + it.who.map(function (w, i) { return put18("pk" + i, w, xs[i], 308, U, pre18(it.prop, w)); }).join("") +
      '<g id="pm"><g id="hd" class="mv"><path d="M' + PX + " " + (PY - 50) + " V" + (PY - 96) + '" stroke="#1E2A4A" stroke-width="9"/><rect x="' + (PX - 30) + '" y="' + (PY - 108) + '" width="60" height="17" rx="8" fill="#E5533D" stroke="#1E2A4A" stroke-width="4"/></g><rect x="' + (PX - 15) + '" y="' + (PY - 62) + '" width="30" height="60" rx="6" fill="#FFC928" stroke="#1E2A4A" stroke-width="4"/><rect x="' + (PX - 28) + '" y="' + (PY - 6) + '" width="56" height="12" rx="5" fill="#5B6B86" stroke="#1E2A4A" stroke-width="4"/><g id="cn"></g></g>' +
      A.map(function (t, i) { return '<g id="ha' + i + '" class="mv drag6" style="transform:translate(' + LX + "px," + LY[i] + 'px)"><g transform="scale(' + K + ')">' + half18(t, "l", CL[t]) + '<rect x="' + (-wd18(t) - 6) + '" y="-34" width="' + (wd18(t) + 20) + '" height="68" fill="#fff" fill-opacity="0"/></g></g>'; }).join("") +
      Z.map(function (t, i) { return '<g id="hz' + i + '" class="mv drag6" style="transform:translate(' + RX + "px," + RY[i] + 'px)"><g transform="scale(' + K + ')">' + half18(t, "r", CL[t]) + '<rect x="-4" y="-36" width="' + (wd18(t) + 10) + '" height="72" fill="#fff" fill-opacity="0"/></g></g>'; }).join("") + '<g id="ac"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Pick <b>two pieces</b>. Make the word!", "选两块，拼成一个词，帐篷就会充气！", listen17());
    function can() { return !busy && !over && !locked() && my === run; }
    function tent(open) { var k = [0, 0.4, 0.7, 1][n], c = ["#F5A623", "#9A5B00"]; $("tn").innerHTML = n ? '<g transform="scale(' + (0.86 + 0.14 * k) + " " + k + ')">' + tent18("tt", { w: 156, h: 142, col: c, "in": open ? '<circle class="glow18" cx="0" cy="-60" r="22" fill="#FFD23D" stroke="#D99A00" stroke-width="3"/>' : "" }) + "</g>" : tent18("tt", { w: 156, flat: 1, col: c }); $("cn").innerHTML = [0, 1, 2].map(function (i) { return '<circle cx="' + (PX - 24 + i * 24) + '" cy="' + (PY - 122) + '" r="7" fill="' + (i < n ? "#FFE45C" : "#7C86A0") + '" stroke="#1E2A4A" stroke-width="3"/>'; }).join(""); }
    function deflate() { n = 0; tent(); }
    function setA(i) { if (l === i) return; if (l >= 0) moveTo("ha" + l, LX, LY[l], 0, T(260)); l = i; moveTo("ha" + i, SX, SY, 0, T(260)); SFX.click(); go(); }
    function setZ(i) { if (rr === i) return; if (rr >= 0) moveTo("hz" + rr, RX, RY[rr], 0, T(260)); rr = i; moveTo("hz" + i, SX, SY, 0, T(260)); SFX.click(); go(); }
    function backA(i) { moveTo("ha" + i, LX, LY[i], 0, T(260)); if (l === i) { l = -1; deflate(); } } function backZ(i) { moveTo("hz" + i, RX, RY[i], 0, T(260)); if (rr === i) { rr = -1; deflate(); } }
    // both pieces are in: the pump works by itself, three times
    function go() { if (l < 0 || rr < 0) return; busy = true; later(pump, T(420)); }
    function pump() {
      if (my !== run) return; moveTo("hd", 0, 32, 0, T(130)); later(function () { if (my === run) moveTo("hd", 0, 0, 0, T(130)); }, T(150));
      n++; SFX.whoosh(); beepX(200 + n * 90, 0, 0.16, "triangle"); tent(); later(n < 3 ? pump : check, T(400));
    }
    function check() {
      if (my !== run) return;
      if (A[l] === it.l && Z[rr] === it.r) {
        over = true; tent(1); SFX.pop(); SFX.chime(); sparkle(TX, 200, true); $("cdt").innerHTML = sent17(it.s, it.w, 530, 31); kick6("cdb", "clk14", T(500)); $("fs").innerHTML = '<b class="fixed">' + it.l + " + " + it.r + " = " + it.w + "</b>"; win17(it, "ok3"); act18(it.prop, "pk", it.who, xs, 308, my);
        mark(!missed, rc("tn-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.l + " + " + it.r + " = " + it.w + ". " + it.t)); sayAll([it.v, "ok3"]); nextBtn(function () { playG3(r + 1, done); }); return;
      }
      // the wrong piece makes the air run out: the tent flies around and falls down flat
      missed = true; var L0 = A[l] !== it.l, N = D.GEN["x3_" + (L0 ? it.l : it.r)], al = function () { return my === run; }; SFX.burp(); bad(N[1], N[2]); $("tn").parentNode.insertBefore($("tn"), $("ac"));
      fly17("tn", [TX, TY], [560, 60], [470, 190], T(500), 400, al, function () { SFX.squeak(); n = 2; tent(); fly17("tn", [470, 190], [330, 40], [260, 200], T(500), -400, al, function () { SFX.burp(); n = 1; tent(); fly17("tn", [260, 200], [300, 80], [TX, TY], T(500), 360, al, function () { deflate(); SFX.pop(); }); }); });
      say(N[0], function () { later(function () { if (my !== run) return; if (L0) backA(l); if (Z[rr] !== it.r) backZ(rr); deflate(); later(function () { if (my === run) { busy = false; say(it.p); } }, T(300)); }, T(900)); });
    }
    A.forEach(function (_, i) { drag12("ha" + i, function () { return l === i ? [SX, SY] : [LX, LY[i]]; }, can, function () { if (l === i) backA(i); else setA(i); }, function (x) { if (x > 250) { if (l === i) moveTo("ha" + i, SX, SY, 0, T(200)); else setA(i); } else backA(i); }); });
    Z.forEach(function (_, i) { drag12("hz" + i, function () { return rr === i ? [SX, SY] : [RX, RY[i]]; }, can, function () { if (rr === i) backZ(i); else setZ(i); }, function (x) { if (x > 240) { if (rr === i) moveTo("hz" + i, SX, SY, 0, T(200)); else setZ(i); } else backZ(i); }); });
    deflate();
    hear17(can, it.p); window.__c = function () { return { can: can(), wl: A.indexOf(it.l), wr: Z.indexOf(it.r), l: l, r: rr, n: n, L: LY.map(function (y) { return [LX - 34, y]; }), Z: RY.map(function (y) { return [RX + 40, y]; }), SL: [SX - 34, SY], SR: [SX + 40, SY], P: [PX, PY - 60], over: over }; };
    sayAll((first ? ["i3", "mo3"] : []).concat([it.p]), done9(my, function () { busy = false; }));
  }

  /* ================= game 4: Whose Shadow? ================= */
  // who is in the tent: S.d do it, S.g get it (none = they do it to themselves, each with an own thing). Feet at y = -6
  function scene18(S, p, col) {
    var one = S.d.length === 1, h = "", s, pr = function (x, y, z, k) { return '<g class="shp18" transform="translate(' + x + " " + y + ") scale(" + z + ')"><g class="rub17" style="animation-delay:' + k * 0.15 + 's">' + prop17(p) + "</g></g>"; }, got = p === "sponge" ? { foam: 1 } : {}, at = function (w, x, z, o) { return gAt(x, -6, z, who18(w, o)); };
    if (!S.g) { s = one ? 0.78 : 0.68; S.d.forEach(function (w, i) { var x = one ? 0 : i ? 34 : -34, dg = /^(dog|cat)/.test(w); h += at(w, x, s, got) + pr(x + (i ? 16 : -16), dg ? -30 : -40, 0.5, i); }); return h; }
    if (one) return at(S.d[0], -42, 0.68, {}) + S.g.map(function (w, i) { return at(w, 6 + i * 38, 0.46, got) + pr(-2 + i * 38, -34, 0.42, i); }).join("");
    return S.d.map(function (w, i) { return at(w, i ? 54 : -54, 0.58, {}); }).join("") + S.g.map(function (w, i) { return at(w, i ? 17 : -19, 0.42, got) + pr(i ? 27 : -29, -34, 0.4, i); }).join("");
  }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, busy = true, over = false, missed = false, O = shuffle([0, 1, 2]), want = O.indexOf(0), X = [103, 300, 497], Y = 318, W = 190, H = 206, ZY = 138, COL = [["#F5A623", "#9A5B00"], ["#14A0A0", "#0A5A5C"], ["#E5709B", "#8E2A54"]], last = r === R4.length - 1;
    function tent(i, open) { return tent18("tt" + i, { w: W, h: H, col: COL[i], shadow: !open, "in": scene18(it.sc[O[i]], it.prop) }); }
    world(camp18({ g: 230, lake: 0 }) + '<g id="wds">' + card15("cd", 300, 36, 500, 56, sent17(it.s, "", 470, 34)) + "</g>" +
      X.map(function (x, i) { return '<g class="tapc" id="tp' + i + '"><g transform="translate(' + x + " " + Y + ')" id="tw' + i + '">' + tent(i) + '</g><path id="zl' + i + '" d="M' + x + " " + ZY + ' V204" stroke="' + COL[i][1] + '" stroke-width="7" stroke-linecap="round"/></g><g id="zp' + i + '" class="mv drag6" style="transform:translate(' + x + "px," + ZY + 'px)"><circle r="12" fill="#FFD84D" stroke="#1E2A4A" stroke-width="4"/><rect x="-7" y="9" width="14" height="24" rx="6" fill="#FFD84D" stroke="#1E2A4A" stroke-width="4"/><rect x="-32" y="-26" width="64" height="68" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Read. Look at the <b>shadows</b>. Pull the right zipper!", "读句子，看影子，把对的那顶帐篷的拉链往下拉！点一下帐篷也可以。", listen17(it.s));
    function can() { return !busy && !over && !locked() && my === run; }
    function open(i) {
      busy = true; SFX.whir(); moveTo("zp" + i, X[i], 204, 0, T(300));
      later(function () {
        if (my !== run) return; $("tw" + i).innerHTML = tent(i, 1); off15("zl" + i); off15("zp" + i); SFX.pop(); var o = O[i];
        if (!o) {
          over = true; sparkle(X[i], 210, true); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; win17(it, "ok4"); mark(!missed, rc("sh-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.x[1][1])); sayAll([it.v, "ok4"]); nextBtn(function () { if (last) snap17(done); else playG4(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); var N = it.x[o]; bad(N[1], N[2]);
        say(N[0], function () { later(function () { if (my !== run) return; $("tw" + i).innerHTML = tent(i); off15("zl" + i, true); off15("zp" + i, true); moveTo("zp" + i, X[i], ZY, 0, T(260)); later(function () { if (my === run) { busy = false; say(it.v); } }, T(280)); }, T(600)); });
      }, T(340));
    }
    X.forEach(function (x, i) { $("tp" + i).addEventListener("click", function () { if (can()) open(i); }); drag12("zp" + i, function () { return [x, ZY]; }, can, function () { open(i); }, function (_, y) { if (y > ZY + 26) open(i); else moveTo("zp" + i, x, ZY, 0, T(200)); }, function (_, y) { $("zp" + i).style.transform = "translate(" + x + "px," + Math.max(ZY, Math.min(204, y)) + "px)"; }); });
    hear17(can, it.v); window.__d = function () { return { can: can(), want: want, X: X, Y: 270, ZY: ZY + 14, over: over }; };
    sayAll((first ? ["i4", "mo4"] : []).concat([it.v]), done9(my, function () { busy = false; }));
  }

  /* ---------- the child's own campfire party: one choice after each game, then five beats on the drum ---------- */
  var FR17 = { orange: ["#FF8A1F", "#D9540A", "#FFE45C"], blue: ["#3FA9F5", "#1D4F8F", "#D6F1FF"], pink: ["#F25A9B", "#A81F52", "#FFD9EA"] }, VB17 = { sponge: "wash", towel: "dry", glass: "look at" };
  var PICK17 = [["w", ["girls", "boys", "dogs"], "Who is in the <b>show</b>?", "谁来表演？"], ["p", ["sponge", "towel", "glass"], "What do they <b>do</b>?", "他们做什么？"], ["c", ["orange", "blue", "pink"], "Pick the <b>fire</b>!", "给篝火选个颜色！"]];
  function mine17() { return { w: my17.w || "girls", p: my17.p || "sponge", c: my17.c || "orange" }; }
  function line17(m) { return "The " + m.w + " " + VB17[m.p] + " themselves"; }
  var SX18 = [190, 410], ROW18 = ["duck", "duck2", "duck3"];
  // the three lanterns hang on a rope over the lake
  function lamps18() { return '<path d="M0 66 Q150 84 300 78 T600 66" stroke="#8A5A30" stroke-width="5" fill="none"/>' + ["ourselves", "yourselves", "themselves"].map(function (w, i) { return gAt([84, 300, 516][i], [166, 170, 166][i], 0.62, lamp18("lm" + i, { word: w, lit: 1, fs: 25 }).replace('<path d="M0 0 V-62" stroke="#5A3A1E" stroke-width="10" stroke-linecap="round"/>', "")); }).join(""); }
  function stage18(id, m, o, ducks) { return camp18({ g: 216, lake: 160 }) + lamps18() + fire18(300, 304, 1.25, FR17[m.c]) + '<g class="tapc" id="' + id + 't">' + GRP18[m.w].L.map(function (w, i) { return put18(id + i, w, SX18[i], 304, 1.3, o); }).join("") + "</g>" + (ducks ? [[60, 316], [124, 324], [540, 318]].map(function (p, i) { return put18(id + "d" + i, ROW18[i], p[0], p[1], 0.8, {}); }).join("") : ""); }
  function photo17(id, m) { var c = FR17[m.c]; return '<g id="' + id + '"><rect x="-256" y="-148" width="512" height="296" rx="16" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="6"/><svg x="-240" y="-132" width="480" height="264" viewBox="0 0 600 330">' + stage18(id + "s", m, post18(m.p), 1) + "</svg>" + [[-248, -140], [248, -140], [-248, 140], [248, 140]].map(function (p) { return gAt(p[0], p[1], 1, star5(14, "#fff", c[1])); }).join("") + "</g>"; }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], chosen = false; bag.push(i); gtitle.innerHTML = "<b>🔥 My party</b><span>我的篝火晚会</span>";
    function art(v) { return i === 0 ? GRP18[v].L.map(function (w, j) { return gAt(j ? 36 : -36, 40, 0.74, who18(w, {})); }).join("") : i === 1 ? gAt(0, v === "glass" ? -16 : -10, v === "glass" ? 0.8 : 1, pr17(v)) + tt9({ sponge: "wash", towel: "dry", glass: "look at" }[v], 0, 41, 20, "#1E2A4A", 800) : fire18(0, 38, 0.9, FR17[v]); }
    function draw() {
      var m = mine17(); world('<rect width="600" height="330" fill="#EFE6FF"/><g transform="translate(206 165) scale(.76)">' + photo17("mp", m) + "</g>" + K[1].map(function (v, j) { var on = my17[K[0]] === v && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(508 ' + (62 + j * 102) + ')"><rect x="-82" y="-48" width="164" height="96" rx="14" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(v) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = K[1][+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(206, 220, true); if (!$("nextq")) nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[2] + "<small>" + K[3] + '</small></div><div class="note" id="note">🔥 ' + bag.length + " / 3</div></div>"; say("bag" + i);
  }
  // five beats: with every beat somebody comes to the fire
  function snap17(done) {
    run++; var my = run, busy = true, over = false, m = mine17(), k, n = 0, L = GRP18[m.w].L, C = [[L[0], 92, 300, 1.05], [L[1], 180, 306, 1.05], ["duck", 428, 312, 0.95], ["duck2", 500, 304, 0.95], ["duck3", 562, 314, 0.9]]; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>🥁 Play the drum!</b><span>敲五下鼓</span>";
    world(camp18({ g: 216, lake: 160 }) + lamps18() + '<g id="wds"></g><g id="ff"></g><g id="cm"></g><g class="tapc" id="dr" transform="translate(300 268)"><g id="drb"><path d="M-62 -18 V30 Q0 58 62 30 V-18Z" fill="#E5533D" stroke="#8E2415" stroke-width="5"/><path d="M-60 -8 L-34 38 L-8 -2 L18 42 L44 -4 L60 26" stroke="#FFE45C" stroke-width="5" fill="none" stroke-linejoin="round"/><ellipse cy="-18" rx="62" ry="20" fill="#FFF3DD" stroke="#8E2415" stroke-width="5"/></g></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Play the <b>drum</b> five times!", "敲五下鼓，大家就都来啦！", paper12(""));
    function can() { return !busy && !over && !locked() && my === run; }
    $("dr").addEventListener("click", function () {
      if (!can()) return; busy = true; var c = C[n], id = "cc" + n; n++; SFX.drum(); kick6("drb", "clk14", T(260)); if (n > 2) SFX.quack();
      $("cm").insertAdjacentHTML("beforeend", put18(id, c[0], c[1] < 300 ? -80 : 680, c[2], c[3], {})); var e = $(id); if (e) void e.getBoundingClientRect(); moveTo(id, c[1], c[2], c[3], T(420)); later(function () { if (my === run) cls(id + "b", "sprg12"); }, T(440)); $("fs").innerHTML = "<b>" + n + " / 5</b>";
      if (n === 5) { over = true; later(function () { if (my !== run) return; SFX.cheer(); confetti(30); }, T(500)); later(function () { if (my === run) show17(done); }, T(1700)); } else later(function () { busy = false; }, T(260));
    });
    window.__e = function () { return { can: can(), P: [0, 1, 2, 3, 4].map(function () { return [300, 262]; }), over: over }; }; say("snap", done9(my, function () { busy = false; }));
  }
  /* the song: song_sponge / towel / glass.mp3, 2 beats a second, 4 beats before the first word. Everybody dances on the beat; the word that is sung lights up */
  var LY18 = [["We", "ourselves", 0], ["You", "yourselves", 8], ["They", "themselves", 16]];
  function show17(done) {
    run++; var my = run, open = false, m = mine17(), L = GRP18[m.w].L, v = "v5_" + m.w + "_" + m.p, song = "song_" + m.p, C = FR17[m.c][1]; gtitle.innerHTML = "<b>🎉 Party time!</b><span>晚会开始</span>";
    function sign(h) { return '<rect x="-236" y="-26" width="472" height="52" rx="12" fill="#fff" stroke="' + C + '" stroke-width="5"/>' + h; }
    world(stage18("sw", m, pre18(m.p, L[0]), 1) + '<g id="wds"></g><g id="ac"></g><g transform="translate(300 38)" id="sgn">' + sign(tt9(line17(m) + "!", 0, 12, 32, "#1E2A4A", 800)) + '</g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>My campfire party!</b><small>我的篝火晚会！</small></div><div class="note" id="note">🎉 Here they come! 他们来啦！</div></div>'; confetti(40); SFX.fanfare(); BX9 = [120, 210, 300, 390, 480];
    [0, 1, 2].forEach(function (i) { cls("swd" + i + "b", "sprg12"); });
    var n = 0; function both() { if (++n === 2 && my === run) party(); }
    later(function () { act18(m.p, "sw", L, SX18, 296, my, function () { if (my !== run) return; SFX.cheer(); both(); }); }, T(900)); sayAll([v, "fin", "sing"], done9(my, both));
    function party() {
      // 7 dancers in a ring around the fire
      var W = [L[0], "duck", L[1], "duck2", "bolt", "mo", "duck3"], R = Math.PI / 180, A0 = W.map(function (_, i) { return (90 + (i + 0.5) * 360 / 7) * R; }), face = W.map(function () { return ""; }), ord = "", last = -9, tok = "", nn = 0, NT = [], raf = 0, fade = 0;
      function pic(i, o) { return W[i] === "bolt" ? prof(0, 0, 0.6).split('class="pop"').join("") : W[i] === "mo" ? fig14("dmo", "mo", 0.95).split('class="pop"').join("") : who18(W[i], o || {}); }
      world(camp18({ g: 216, lake: 160 }) + lamps18() + '<g class="tapc" id="swt"><g id="dn"><g id="dzf">' + fire18(300, 296, 0.95, FR17[m.c]) + "</g>" + W.map(function (_, i) { return '<g id="dz' + i + '"><g id="dz' + i + 'i">' + pic(i) + "</g></g>"; }).join("") + '</g></g><g id="nt"></g><g id="wds"></g><g transform="translate(300 38)" id="sgn"></g><g id="fx"></g>');
      panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing and dance with us!</b><small>一起唱，一起跳！</small></div><div class="note" id="note">👏 Tap the dancers to sing again! 点一点他们，再唱一遍！</div></div>';
      nextBtn(function () { player.pause(); playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
      // the words of the song; b = the beat that is sung now
      function words(b) {
        var l = null, P, j; LY18.forEach(function (q) { if (b >= q[2] - 0.5) l = q; });
        if (b >= 23.5) P = [["Everybody", 24], ["dance!", 26], ["Hooray!", 28]]; else { l = l || LY18[0]; P = [[l[0], l[2]], [VB17[m.p], l[2] + 1], [l[1] + ",", l[2] + 2, l[1]], ["la", l[2] + 4], ["la", l[2] + 5], ["la!", l[2] + 6]]; }
        j = -1; P.forEach(function (p, i) { if (b >= p[1] - 0.1) j = i; }); if (b > 31.6) j = -1; var k = (l ? l[2] : 0) + (b >= 23.5 ? "e" : "") + j; if (k === tok) return; tok = k;
        $("sgn").innerHTML = sign('<text y="11" text-anchor="middle" font-size="30" font-weight="800" ' + F + ">" + P.map(function (p, i) { return '<tspan fill="' + (i === j ? (p[2] ? SELF18[p[2]][0] : "#E5533D") : "#1E2A4A") + '">' + p[0] + "</tspan>"; }).join(" ") + "</text>");
        if (j === 2 && P[2][2]) { var x = ["ourselves", "yourselves", "themselves"].indexOf(P[2][2]); kick6("lm" + x, "sel12", 2000); sparkle([84, 300, 516][x], 120, true); }
        if (b >= 28 && b < 29) { confetti(40); sparkle(150, 120, true); sparkle(450, 120, true); }
      }
      function note18() { var i = nn % 7, p = NT[i] || [300, 200], c = ["#FFE45C", "#FF9BC0", "#9ADCFA", "#A8E6A1"][nn % 4]; nn++; var e = document.createElementNS(NS, "g"); e.setAttribute("transform", "translate(" + p[0].toFixed(0) + " " + (p[1] - 74).toFixed(0) + ")"); e.innerHTML = '<g class="nt18">' + tt9(nn % 2 ? "♪" : "♫", 0, 0, 34, c, 800) + "</g>"; $("nt").appendChild(e); while ($("nt").childNodes.length > 5) $("nt").removeChild($("nt").firstChild); }
      function pose(b) {
        var beat = Math.floor(b), f = b - beat, hop = Math.abs(Math.sin(Math.PI * b)), turn = b < 16 ? 0 : b < 28 ? (b - 16) / 12 : 1, Q = W.map(function (_, i) {
          var a = A0[i] + turn * 2 * Math.PI, x = 300 + 236 * Math.cos(a), y = 274 + 44 * Math.sin(a), up = hop * 7, rot = 0, flip = 1, z = 0.72 + 0.12 * (Math.sin(a) + 1) / 2;
          if (b >= 0 && b < 8) { rot = Math.sin(Math.PI * b) * 11; x += Math.sin(Math.PI * b) * 9; }                                   // we: sway together
          else if (b >= 8 && b < 16) up = (beat % 2 === i % 2 ? Math.sin(Math.PI * f) : 0) * 30;                                         // you: one half jumps, then the other half
          else if (b >= 16 && b < 28) { flip = Math.sin(a) > 0 ? -1 : 1; up = hop * 11; rot = Math.sin(Math.PI * b) * 5; }              // they: around the fire
          else if (b >= 28 && b < 32) { flip = Math.cos(Math.PI * (b - 28)); if (Math.abs(flip) < 0.12) flip = 0.12; up = hop * 24; }    // hooray: jump and spin
          return { i: i, x: x, y: y, up: up, rot: rot, z: z * (W[i] === "Mom" ? 0.9 : 1), flip: flip };
        });
        Q.forEach(function (q) { NT[q.i] = [q.x, q.y]; $("dz" + q.i).setAttribute("transform", "translate(" + q.x.toFixed(1) + " " + (q.y - q.up).toFixed(1) + ") rotate(" + q.rot.toFixed(1) + ") scale(" + (q.z * q.flip).toFixed(3) + " " + q.z.toFixed(3) + ")"); });
        var S = Q.concat([{ i: "f", y: 280 }]).sort(function (p, q) { return p.y - q.y; }), k = S.map(function (q) { return q.i; }).join(""); if (k !== ord) { ord = k; S.forEach(function (q) { $("dn").appendChild($("dz" + q.i)); }); }
        // they sing: the mouths open and close on the beat
        var sung = b >= 0 && b < 31.5; W.forEach(function (w, i) { if (w === "bolt" || w === "mo") return; var o = sung && f < 0.55 ? "o" : "n", up = b >= 28 || (b >= 8 && b < 16 && beat % 2 === i % 2) ? "u" : "", c = o + up; if (c !== face[i]) { face[i] = c; $("dz" + i + "i").innerHTML = pic(i, { face: o === "o" ? "o" : "", arm: up ? "up" : "wave" }); } });
        if (beat !== last) { last = beat; if (sung) note18(); }
      }
      function frame() { if (my !== run) return; var t = FAST ? 0 : player.currentTime || 0, b = open ? (Date.now() % 100000) / 500 % 1 - 2 : t * 2 - 4; pose(b); if (!open) words(b); window.__sb = b; raf = window.requestAnimationFrame(frame); }
      function sing() { open = false; tok = ""; $("nt").innerHTML = ""; say(song, function () { if (my !== run) return; open = true; $("nt").innerHTML = ""; SFX.cheer(); $("sgn").innerHTML = sign(tt9(line17(m) + "!", 0, 12, 32, "#1E2A4A", 800)); }); }
      $("swt").addEventListener("click", function () { if (open && my === run && !locked()) sing(); }); sing(); frame();
    }
  }
  window.__party = function (w, p) { my17 = { w: w, p: p, c: "pink" }; show17(function () { __lefTest.startGame(3, 4); }); };
