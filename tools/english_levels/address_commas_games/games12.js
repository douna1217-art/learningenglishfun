  /* ===================== The Post Office games: commas in addresses ===================== */
  SFX.crash = function () { var c = ac(); if (!c) return; [0, 0.09, 0.2, 0.34].forEach(function (d, i) { hit4(c, c.destination, c.currentTime + d, i % 2 ? "highpass" : "bandpass", [700, 2600, 480, 3600][i], 0.22, 0.4); }); };
  SFX.brake = function () { var c = ac(); if (!c) return; [0, 0.06, 0.12, 0.18].forEach(function (d, i) { hit4(c, c.destination, c.currentTime + d, "bandpass", [2600, 2300, 2000, 1700][i], 0.09, 0.22); }); };
  SFX.beep2 = function () { beepX(466, 0, 0.12); beepX(466, 0.2, 0.2); };
  SFX.fanfare = function () { [523, 523, 523, 698, 880].forEach(function (f, i) { beepX(f, [0, 0.14, 0.28, 0.42, 0.7][i], i > 2 ? 0.3 : 0.12); }); };
  SFX.bang = function () { var c = ac(); if (!c) return; hit4(c, c.destination, c.currentTime, "bandpass", 300, 0.3, 0.4); hit4(c, c.destination, c.currentTime + 0.12, "highpass", 4200, 0.35, 0.16); };
  function top7() { var f = $("fx"); if (f) f.parentNode.appendChild(f); }
  function paper12(t) { return '<div class="sent" id="fs">' + (t || "") + "</div>"; }
  function mow12(x, y, s, hat) { return '<g id="mow" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="mowb">' + mo(0, 0, s || 0.6) + (hat ? '<g transform="scale(' + (s || 0.6) + ')">' + hat + "</g>" : "") + "</g></g>"; }
  var CAP12 = '<g transform="translate(0 -88)"><path d="M-24 2 Q-22 -20 0 -20 Q22 -20 24 2Z" fill="#2F6FD6" stroke="#1D3F86" stroke-width="3"/><path d="M-27 2 H27 L32 9 H-20Z" fill="#1D3F86"/><circle cy="-8" r="5" fill="#FFD84D"/></g>', NUR12 = '<g transform="translate(0 -88)"><path d="M-22 4 L-26 -20 H26 L22 4Z" fill="#fff" stroke="#5B6B86" stroke-width="3"/><path d="M0 0 C-12 -9 -8 -18 0 -11 C8 -18 12 -9 0 0Z" fill="#E5533D"/></g>';
  // a friend, feet at (0, 0), about 80 high at s = 1
  function fig12(id, w, s) { s = s || 1; return w === "frog" ? frog(0, 0, 1.15 * s) : w === "dog" ? dog(id, 0, 0, 0.92 * s) : w === "mo" ? mo(0, 0, 0.78 * s) : w === "cat" ? kitten(id, 0, 0, 1.05 * s) : w === "duck" ? duck(0, 0, 1.05 * s) : kid(id, 0, 0, 0.76 * s, KID6[w]); }
  // the presents, bottom at (0, 0), about 70 high at s = 1
  function gift12(k, s) {
    var h = { cake: '<rect x="-38" y="-30" width="76" height="30" rx="6" fill="#FFB3C7" stroke="#C2486B" stroke-width="3"/><rect x="-26" y="-54" width="52" height="25" rx="6" fill="#FFF1C7" stroke="#C97A00" stroke-width="3"/><path d="M-37 -20 q9 10 18 0 t18 0 t18 0 t19 0" stroke="#fff" stroke-width="5" fill="none"/><path d="M-13 -54 V-66 M0 -54 V-68 M13 -54 V-66" stroke="#2F6FD6" stroke-width="4"/><g fill="#FFB62E"><circle class="flt" cx="-13" cy="-71" r="4"/><circle class="flt" cy="-73" r="4"/><circle class="flt" cx="13" cy="-71" r="4"/></g>',
      fish: '<g class="sng12"><path d="M-34 -34 q32 -36 66 0 q-34 36 -66 0Z M-28 -34 l-24 -19 v38Z" fill="#FF8A3C" stroke="#C2540A" stroke-width="3.5" stroke-linejoin="round"/><circle cx="14" cy="-40" r="7" fill="#fff"/><circle cx="16" cy="-40" r="3.4" fill="#1E2A4A"/><ellipse class="mth12" cx="27" cy="-29" rx="5" ry="6" fill="#7A1F2C"/></g>' + tt9("♪", 44, -52, 26, "#6C4BD8", 800) + tt9("♫", -10, -66, 24, "#E5533D", 800),
      balloon: '<path d="M0 0 q-6 -14 0 -26" stroke="#5B6B86" stroke-width="3" fill="none"/><g class="bob12"><ellipse cy="-54" rx="24" ry="29" fill="#E5533D" stroke="#A32A18" stroke-width="3.5"/><path d="M-6 -24 h12 l-6 -6Z" fill="#A32A18"/><path d="M-11 -66 q3 -9 10 -10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>',
      spring: '<path d="M-14 0 H14 L-14 -9 H14 L-14 -18 H14 L-14 -27 H14" stroke="#5B6B86" stroke-width="4.5" fill="none" stroke-linejoin="round"/><g class="sprg12">' + gAt(0, -27, 0.62, frog(0, 0, 1)) + "</g>",
      bone: gAt(0, -30, 2.1, THING.bone), cheese: '<path d="M-42 0 V-26 L30 -56 Q42 -44 42 -26 V0Z" fill="#FFD84D" stroke="#C97A00" stroke-width="3.5" stroke-linejoin="round"/><path d="M-42 -26 H42" stroke="#C97A00" stroke-width="3"/><g fill="#F2B21E" stroke="#C97A00" stroke-width="2"><circle cx="-18" cy="-12" r="7"/><circle cx="12" cy="-9" r="5"/><circle cx="27" cy="-17" r="4"/><circle cx="14" cy="-37" r="5"/></g>', drum: gAt(0, -22, 1.15, THING.drum) }[k];
    return '<g transform="scale(' + (s || 1) + ')">' + h + "</g>";
  }
  var GSFX = { cake: function () { SFX.chime(); }, fish: function () { [523, 659, 784, 659, 880].forEach(function (f, i) { beepX(f, i * 0.16, 0.16, "triangle"); }); }, balloon: function () { SFX.pop(); }, spring: function () { SFX.boing(); later(SFX.boing, 350); }, bone: function () { SFX.bark(); }, cheese: function () { SFX.squeak(); }, drum: function () { SFX.bang(); later(SFX.bang, 260); later(SFX.bang, 520); } };
  // why a gap wants a comma, or not (A = adr12, i = the gap after word i; env = the lines of an envelope)
  function why12(A, i, env) { if (env && A.kd[i] === "st" && A.kd[i + 1] === "ci") return "nl"; if (A.cm[i]) return A.kd[i] === "st" ? "sc" : "cs"; return A.kd[i] === "" ? "pre" : A.kd[i] === "st" ? "st" : A.kd[i + 1] === "zp" ? "zp" : "nm"; }
  // press, move, let go: tap() when the finger did not move, drop(x, y) when it did. base() = where the thing is now
  function drag12(id, base, can, tap, drop, move) {
    var g = $(id); if (!g) return;
    g.addEventListener("pointerdown", function (e) {
      if (!can()) return; e.preventDefault(); var pid = e.pointerId, my = run, R = $("sv").getBoundingClientRect(), k = 600 / R.width, b = base(), sx = e.clientX, sy = e.clientY, x = b[0], y = b[1], mvd = false;
      function mv(ev) { if (ev.pointerId !== pid) return; if (!mvd && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return; if (!mvd) { mvd = true; g.parentNode.appendChild(g); } x = b[0] + (ev.clientX - sx) * k; y = b[1] + (ev.clientY - sy) * k; g.style.transition = "none"; g.style.transform = "translate(" + x + "px," + y + "px)"; if (move) move(x, y); }
      function up(ev) { if (ev.pointerId !== pid) return; window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); if (my !== run) return; if (!mvd) { if (ev.type === "pointerup" && tap) tap(); return; } if (can() && ev.type === "pointerup") drop(x, y); else moveTo(id, b[0], b[1], 0, T(250)); }
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    });
  }
  // Commas on a board of gaps: put, take away, drag. G = [{x, y}] per gap (undefined = no gap there); st = true / false per gap
  function board12(G, st, home, s, can, change) {
    function near(x, y) { var b = -1, d = 1e9; G.forEach(function (g, i) { if (!g) return; var q = Math.abs(g.x - x) + Math.abs(g.y + 14 - y) * 0.7; if (Math.abs(g.x - x) < 34 && Math.abs(g.y + 14 - y) < 50 && q < d) { d = q; b = i; } }); return b; }
    function put(i, fromXY) {
      if (st[i]) return; st[i] = true; var g = document.createElementNS(NS, "g"); g.innerHTML = inGap12("cm" + i, G[i], s, "drag6 cmm12"); g = g.firstChild; $("cms").appendChild(g); $("cm" + i + "b").innerHTML = '<g class="drp12">' + com12(s) + '</g><rect x="-22" y="-20" width="44" height="60" fill="#fff" fill-opacity="0"/>'; SFX.pop();
      drag12("cm" + i, function () { return [G[i].x, G[i].y + 12]; }, can, function () { off(i); }, function (x, y) { var j = near(x, y); if (j === i) return moveTo("cm" + i, G[i].x, G[i].y + 12, 0, T(150)); off(i, 1); if (j >= 0) put(j); change(); }); if (change) change();
    }
    function off(i, quick) { if (!st[i]) return; st[i] = false; var e = $("cm" + i); if (e) { e.id = "gone" + i; e.style.transition = "transform " + T(280) + "ms ease-in"; void e.getBoundingClientRect(); e.style.transform = "translate(" + home[0] + "px," + home[1] + "px)"; later(function () { if (e.parentNode) e.parentNode.removeChild(e); }, quick ? 30 : T(280)); } SFX.whoosh(); change(); }
    G.forEach(function (g, i) { if (g) $("gp" + i).addEventListener("click", function () { if (can()) put(i); }); });
    drag12("cmd", function () { return home; }, can, function () { kick6("cmdb", "hol12", 500); SFX.squeak(); }, function (x, y) { var j = near(x, y); moveTo("cmd", home[0], home[1], 0, T(j >= 0 ? 10 : 300)); if (j >= 0) put(j); });
    return { put: put, off: off };
  }
  function nest12(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + gAt(-30, -36, 1, com12(1.05)) + gAt(30, -34, 1, com12(1.05)) + '<path d="M-56 -26 H56 L46 14 H-46Z" fill="#C98F4B" stroke="#8A5A20" stroke-width="4" stroke-linejoin="round"/><path d="M-52 -13 H52 M-49 0 H49" stroke="#8A5A20" stroke-width="3"/></g>'; }
  function line12(ws, st) { return ws.map(function (w, i) { return w + (st[i] ? "," : ""); }).join(" "); }

  /* ================= game 1: Load the Balloon ================= */
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, n = it.parts.length, busy = true, missed = false, left = n, inb = {}, W = n === 4 ? { st: 186, ci: 122, sa: 134, zp: 108 } : { st: 210, ci: 160, sa: 160 }, X = {}, x = 300 - (it.parts.reduce(function (t, p) { return t + W[p[0]]; }, 0) + (n - 1) * 8) / 2;
    it.parts.forEach(function (p) { X[p[0]] = x + W[p[0]] / 2; x += W[p[0]] + 8; });
    var ord = shuffle(it.parts.map(function (_, i) { return i; })); if (ord.every(function (j, z) { return j === z; })) ord.reverse();
    var L = lay12(ord.map(function (j) { return it.parts[j][1]; }), [292], 580, 23, 12), C = {}; ord.forEach(function (j, z) { C[j] = L.p[z]; });
    var fs = Math.min(L.fs, 21); it.parts.forEach(function (p) { while (wid12(p[1], fs) > W[p[0]] - 12) fs *= 0.97; }); // one letter size in the baskets
    function bsk(k) { var w = W[k], q = KC12[k]; return '<g class="tapc" id="bk_' + k + '" data-k="' + k + '" transform="translate(' + X[k] + ' 150)"><path d="M' + -w * 0.36 + " 0 V20 M" + w * 0.36 + ' 0 V20" stroke="#8A5A20" stroke-width="3.5"/><g id="bs_' + k + '"><path d="M' + -w / 2 + " 18 H" + w / 2 + " L" + (w / 2 - 7) + " 92 H" + (-w / 2 + 7) + 'Z" fill="#E9B45C" stroke="#8A5A20" stroke-width="4" stroke-linejoin="round"/><rect x="' + (-w / 2 + 9) + '" y="58" width="' + (w - 18) + '" height="28" rx="7" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="3"/>' + tt9(KN12[k][0], 0, 79, 19, q[2], 800) + "</g></g>"; }
    world(land12({ g: 226 }) + '<g id="air" class="mv"><g id="airb"><g transform="translate(300 206) scale(1.35 1)"><path d="M-30 -80 C-100 -130 -80 -202 0 -202 C80 -202 100 -130 30 -80Z" fill="#E5533D" stroke="#7A1F2C" stroke-width="3.5"/><path d="M-12 -80 C-52 -130 -40 -201 0 -201 C40 -201 52 -130 12 -80Z" fill="#FFD84D"/></g><path d="M262 126 L' + (X.st - 40) + " 146 M338 126 L" + (X[it.parts[n - 1][0]] + 30) + ' 146 M276 126 V146 M324 126 V146" stroke="#8A5A20" stroke-width="3.5"/><g id="flm"><path d="M288 134 Q300 100 312 134Z" fill="#FFB62E" stroke="#E5533D" stroke-width="3"/></g><rect x="' + (X.st - W.st / 2) + '" y="144" width="' + (X[it.parts[n - 1][0]] + W[it.parts[n - 1][0]] / 2 - X.st + W.st / 2) + '" height="11" rx="5" fill="#8A5A20" stroke="#5B3A1E" stroke-width="2.5"/>' + it.parts.map(function (p) { return bsk(p[0]); }).join("") + '</g></g><g id="wds">' + it.parts.map(function (p, j) { return sign12("cd" + j, p[1], C[j], "", "drag6"); }).join("") + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Drag each card to the right <b>basket</b>!", "把每张卡拖进对的篮子！也可以先点卡片，再点篮子。", paper12("")); $("fs").innerHTML = "…";
    var sel = -1;
    function can() { return !busy && !locked() && my === run; }
    function pick(j) { if (sel >= 0 && $("cd" + sel + "b")) $("cd" + sel + "b").removeAttribute("class"); sel = j === sel ? -1 : j; if (sel >= 0) { $("cd" + sel + "b").setAttribute("class", "sel12"); SFX.click(); } }
    function go(j, k) {
      if (!can() || inb[k]) return moveTo("cd" + j, C[j].x, C[j].y, 0, T(300)); if (sel >= 0) pick(sel); busy = true; moveTo("cd" + j, X[k], 176, 0, T(260)); SFX.whoosh();
      later(function () {
        if (it.parts[j][0] === k) {
          inb[k] = 1; left--; SFX.ding(); rm("cd" + j); var e = document.createElementNS(NS, "g"); e.innerHTML = sign12("in" + j, it.parts[j][1], { x: 0, y: 32, w: wid12(it.parts[j][1], fs), fs: fs }, k); $("bs_" + k).appendChild(e.firstChild); sparkle(X[k], 176); moveTo("air", 0, -(n - left) * 3, 0, T(300)); kick6("flm", "flm12", 700); SFX.whir();
          $("fs").innerHTML = it.parts.map(function (p) { return inb[p[0]] ? '<b class="fixed">' + p[1] + "</b>" : "…"; }).join(" &nbsp;·&nbsp; "); note("");
          if (left) { busy = false; return; }
          good(it.ok[1], it.ok[2]); mark(!missed, rc("lb-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.full)); say(it.ok[0], function () { if (my === run) ride(); });
          later(function () { SFX.cheer(); confetti(14); moveTo("air", 60, -360, 0, T(2200)); }, T(900));
          return;
        }
        missed = true; SFX.buzz(); kick6("bs_" + k, "tip12", T(700)); var q = it.no[it.parts[j][0]]; bad(q[1], q[2]);
        later(function () { SFX.boing(); moveTo("cd" + j, C[j].x, C[j].y, 0, T(450)); kick6("cd" + j + "b", "shk6", T(600)); }, T(320));
        say(q[0], function () { if (my === run) busy = false; });
      }, T(280));
    }
    // the ride: street, city, state, one bigger than the other
    function ride() {
      var V = [["st", it.a.st, it.a.st.split(" ")[0]], ["ci", it.a.ci], ["sa", it.a.sa]]; $("fs").innerHTML = '<b class="fixed">' + it.full + "</b>";
      function v(i) { if (my !== run) return; world('<g class="zm12">' + view12(V[i][0], V[i][1], V[i][2]) + "</g>" + air12("ab", [90, 110, 516][i], 306, [1, 0.72, 0.5][i], it.who === "mo" ? mo(0, 0, 0.6) : fig12("abw", it.who, 0.62), null).replace('id="abb"', 'id="abb" class="bob12"') + '<g id="fx"></g>'); SFX.whoosh(); if (i < 2) later(function () { v(i + 1); }, T(1500)); else later(function () { nextBtn(function () { playG1(r + 1, done); }); }, T(500)); }
      v(0); say(it.say[0]);
    }
    it.parts.forEach(function (p, j) { drag12("cd" + j, function () { return [C[j].x, C[j].y]; }, can, function () { pick(j); }, function (x, y) { var b = "", d = 1e9; it.parts.forEach(function (q) { var e = Math.abs(X[q[0]] - x) - W[q[0]] / 2; if (e < d) { d = e; b = q[0]; } }); if (y < 256 && !inb[b]) go(j, b); else moveTo("cd" + j, C[j].x, C[j].y, 0, T(300)); }); });
    each(document.querySelectorAll('[id^="bk_"]'), function (e) { e.addEventListener("click", function () { if (sel >= 0 && can()) go(sel, e.getAttribute("data-k")); }); });
    window.__g = function () { return { can: can(), X: X, done: inb }; };
    sayAll(first ? ["i1", "mo1"] : [], done9(my, function () { busy = false; }));
  }

  /* ================= game 2: Hit the Brakes (also used for the child's own parcel) ================= */
  function brake12(o, my, right) {
    var A = adr12(o.a), n = A.ws.length, two = o.a.pre && o.a.st, L = two ? lay12(A.ws, [36, 146], 572, 29, 38, null, o.a.pre.split(" ").length) : lay12(A.ws, [82], 572, 30, n > 5 ? 32 : 40), RY = two ? [100, 210] : [164], st = A.ws.map(function () { return false; }), S = { busy: true, over: false, missed: false }, i, NX = [150, two ? 288 : 270], ts = two ? 0.66 : 0.86, X0 = two ? 44 : 54, G = L.g.slice(0, n - 1), TY = RY[0], warn = -1;
    world(land12({ g: two ? 60 : 96, sky: two }) + RY.map(function (y) { return road12(y); }).join("") + (two ? "" : gAt(560, 158, 0.5, hay12(0, 0, 1))) + '<g id="wds">' + signs12("tw", A, L) + "</g><g id=\"gps\">" + G.map(function (g, i) { return gap12("gp" + i, g); }).join("") + "</g>" + truck12("trk", X0, RY[0], ts) + '<g id="cms"></g><g id="nst">' + nest12(NX[0], NX[1] + 28, 1) + '<g id="cmd" class="mv drag6" style="transform:translate(' + NX[0] + "px," + NX[1] + 'px)"><g id="cmdb">' + com12(1.35) + '</g><rect x="-34" y="-30" width="68" height="78" fill="#fff" fill-opacity="0"/></g></g>' +
      '<g id="gob" class="tapc" transform="translate(480 ' + (two ? 278 : 262) + ')"><circle r="42" fill="#2FB36B" stroke="#16733F" stroke-width="6"/><path d="M-10 -26 L20 -11 L-10 4Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>' + tt9("Go!", 0, 28, 24, "#fff", 800) + '</g><g id="fx"></g>');
    S.can = function () { return !S.busy && !S.over && !locked() && my === run; }; S.st = st;
    function line() { var f = $("fs"); if (f) f.textContent = line12(A.ws, st); if (warn >= 0) { $("gp" + warn).querySelector("circle").setAttribute("fill", "#fff"); warn = -1; } }
    var B = board12(G, st, NX, 0.95, S.can, line); line();
    S.put = B.put; S.off = B.off;
    function drive(x, f, v) { var e = $("trk"), m = /translate\((-?[\d.]+)px/.exec(e.style.transform), d = Math.abs(x - (m ? +m[1] : X0)), ms = T(Math.max(260, d * (v || 5.4))); cls("trk", "drv12"); moveTo("trk", x, TY, 0, ms); SFX.whir(); later(function () { cls("trk", "drv12", false); f(); }, ms + 40); }
    function to(i, f) { var y = RY[L.p[i].row]; if (y !== TY) drive(670, function () { jump(y); later(function () { drive(G[i] ? G[i].x : L.p[i].x, f); }, T(450)); }); else drive(G[i] && i < n - 1 ? G[i].x : Math.min(L.p[i].x, 540), f); }
    // out of sight at the right, in again at the left: never through the picture
    function jump(y) { TY = y; var e = $("trk"); e.style.transition = "none"; e.style.transform = "translate(-70px," + y + "px)"; void e.getBoundingClientRect(); }
    function home() { drive(670, function () { jump(RY[0]); drive(X0, function () { S.busy = false; }); }, 2.6); }
    function step(i) {
      while (i < n - 1 && !A.cm[i] && !st[i]) i++;
      if (i >= n - 1) return to(n - 1, win);
      to(i, function () {
        if (A.cm[i] && st[i]) { SFX.brake(); kick6("trkb", "brk12", T(600)); kick6("cm" + i + "b", "hol12", T(500)); later(SFX.beep2, T(200)); return later(function () { step(i + 1); }, T(850)); }
        S.missed = true; var q = D.WHY[why12(A, i)]; 
        if (A.cm[i]) { SFX.crash(); add('<g id="hay">' + hay12(Math.min(G[i].x + 40 * ts + 14, 566), TY + 4, two ? 0.8 : 1.05) + "</g>"); top7(); kick6("trkb", "brk12", T(600)); puff(G[i].x + 30, TY - 30); }
        else { SFX.brake(); kick6("trkb", "spn12", T(800)); later(SFX.honk, T(500)); puff(G[i].x, TY - 20); }
        bad(q[1], q[2]); warn = i; $("gp" + i).querySelector("circle").setAttribute("fill", "#FFD84D");
        say(q[0], function () { if (my !== run) return; rm("hay"); home(); });
      });
    }
    function win() {
      S.over = true; SFX.beep2(); SFX.ding(); each(document.querySelectorAll('[id^="gp"]'), function (e) { if (e.id !== "gps") e.style.display = "none"; }); rm("nst"); rm("gob");
      A.ws.forEach(function (t, i) { later(function () { paint12("tw" + i, t, L.p[i], A.kd[i]); }, T(i * 90)); });
      var hy = 324, hs = two ? 0.86 : 1.06, num = o.a.st ? o.a.st.split(" ")[0] : "";
      later(function () { add('<g class="pop">' + house12("hs", 456, hy, hs, { num: num, who: "" }) + '</g><g id="wh" class="mv" style="transform:translate(456px,' + hy + 'px)"></g>'); top7(); SFX.pop(); }, T(400));
      later(function () { open12("hs"); $("wh").innerHTML = '<g id="whb">' + fig12("whk", o.who, two ? 0.98 : 1.15) + "</g>"; moveTo("wh", 336, hy, 0, T(600)); SFX.fanfare(); }, T(1000));
      later(function () { kick6("whb", "hop7", T(1400)); add((o.own ? own12p("pl", 226, hy, 1.1) : parcel12("pl", 226, hy, two ? 0.9 : 1.1, {}))); top7(); confetti(16); sparkle(336, 260, true); right(S); }, T(1700));
    }
    $("gob").addEventListener("click", function () { if (!S.can()) return; S.busy = true; SFX.click(); step(0); });
    S.open = function () { S.busy = false; };
    window.__b = function () { return { can: S.can(), st: st.slice(0, n - 1), cm: A.cm.slice(0, n - 1), G: G, home: NX }; };
    return S;
  }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run;
    panel.innerHTML = taskHTML("Drag <b>Comma</b> to each stop. Then press <b>Go</b>!", "把逗号拖到要停的地方，也可以直接点小圆点。再按 Go！点一下逗号就能拿走。", paper12());
    var S = brake12(it, my, function () { good(it.ok[1], it.ok[2]); mark(!S.missed, rc("hb-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.full)); SFX.cheer(); say(it.ok[0]); nextBtn(function () { playG2(r + 1, done); }); });
    sayAll(first ? ["i2", "mo2"] : [], done9(my, S.open));
  }

  /* ================= game 3: Envelope Hospital ================= */
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, A = adr12(it.a), n = A.ws.length, ci = A.kd.indexOf("ci"), S = { busy: true, over: false, missed: false }, st = [], P = [], G = [], i, JX = [50, 92], LX = 110;
    var b = lay12(A.ws.slice(ci), [214], 392, 29, 22, LX), a = lay12(A.ws.slice(0, ci), [150], 330, b.fs, 24, LX);
    for (i = 0; i < n; i++) { P[i] = i < ci ? a.p[i] : b.p[i - ci]; G[i] = i < ci ? a.g[i] : b.g[i - ci]; st[i] = false; } G.length = n - 1;
    function want(i) { return A.cm[i] && i !== ci - 1; }
    function face(ok) { return ok ? '<path d="M-22 -4 q6 -8 12 0 M10 -4 q6 -8 12 0" stroke="#1E2A4A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-12 6 Q0 20 12 6Z" fill="#E5533D" stroke="#1E2A4A" stroke-width="3"/><circle cx="-31" cy="6" r="6" fill="#FF9BB3"/><circle cx="31" cy="6" r="6" fill="#FF9BB3"/>' : '<circle cx="-16" cy="-4" r="4.5" fill="#1E2A4A"/><circle cx="16" cy="-4" r="4.5" fill="#1E2A4A"/><path d="M-24 -15 l12 -4 M24 -15 l-12 -4" stroke="#1E2A4A" stroke-width="3" stroke-linecap="round"/><path d="M-10 13 Q0 4 10 13" stroke="#1E2A4A" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M8 9 L38 -5" stroke="#5B6B86" stroke-width="7" stroke-linecap="round"/><path d="M8 9 L36 -4" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="38" cy="-5" r="5" fill="#E5533D"/>'; }
    var room = '<rect width="600" height="330" fill="#DDF5EC"/><path d="M0 60 H600 M0 120 H600 M0 180 H600 M0 240 H600 M75 0 V276 M150 0 V276 M225 0 V276 M300 0 V276 M375 0 V276 M450 0 V276 M525 0 V276" stroke="#C5E8DA" stroke-width="2.5"/><rect y="276" width="600" height="54" fill="#A9C6DD"/><rect x="92" y="286" width="420" height="22" rx="8" fill="#fff" stroke="#5B6B86" stroke-width="4"/><path d="M106 308 V326 M498 308 V326" stroke="#5B6B86" stroke-width="7" stroke-linecap="round"/>';
    world(room + '<g id="env" class="mv"><g id="envb"><rect x="96" y="36" width="412" height="254" rx="12" fill="#FFF9E6" stroke="#C97A00" stroke-width="5"/>' + stamp12(462, 84, 1.5, ["star", "sun", "frog", "heart"][r % 4]) + '<g id="pmk"></g>' + '<g id="plst" transform="translate(250 60) rotate(-14)"><rect x="-32" y="-10" width="64" height="20" rx="10" fill="#F2C9A0" stroke="#B9813F" stroke-width="2.5"/><rect x="-11" y="-10" width="22" height="20" fill="#FFE9D6" stroke="#B9813F" stroke-width="2"/></g><g id="efc" transform="translate(436 262)">' + face(0) + "</g>" +
      '<g id="nmw">' + '<text x="' + LX + '" y="102" font-size="30" font-weight="700" fill="#1E2A4A" font-family="Fredoka,Nunito,Arial,sans-serif">' + it.nm + "</text></g>" + '<g id="wds">' + A.ws.map(function (t, i) { return '<g id="tw' + i + '" class="mv" style="transform:translate(' + P[i].x.toFixed(1) + "px," + P[i].y + 'px)">' + tt9(t, 0, P[i].fs * 0.35, P[i].fs.toFixed(1), "#1E2A4A", 700) + "</g>"; }).join("") + "</g>" + '<g id="gps">' + G.map(function (g, i) { return '<g id="gp' + i + '" class="tapc" transform="translate(' + g.x.toFixed(1) + " " + g.y + ')"><rect x="-22" y="-28" width="44" height="60" fill="#fff" fill-opacity="0"/><circle cy="10" r="7.5" fill="#fff" stroke="#8A97AD" stroke-width="3"/></g>'; }).join("") + '</g><g id="cms"></g></g></g>' + mow12(48, 324, 0.68, NUR12) +
      '<g id="jar"><rect x="12" y="66" width="76" height="92" rx="14" fill="#CFE9F7" stroke="#5B6B86" stroke-width="4"/><rect x="18" y="52" width="64" height="16" rx="5" fill="#E5533D" stroke="#7A1F2C" stroke-width="3"/>' + gAt(32, 126, 1, com12(0.8)) + gAt(68, 124, 1, com12(0.8)) + '</g><g id="cmd" class="mv drag6" style="transform:translate(' + JX[0] + "px," + JX[1] + 'px)"><g id="cmdb">' + com12(1.15) + '</g><rect x="-36" y="-26" width="72" height="80" fill="#fff" fill-opacity="0"/></g>' + '<g id="stb" class="tapc"><rect x="516" y="246" width="76" height="18" rx="5" fill="#7A1F2C" stroke="#4A0F18" stroke-width="3"/>' + tt9("Stamp!", 554, 292, 21, "#1E2A4A", 800) + rubber12("rub", 554, 246, 1.25) + '<rect x="510" y="160" width="88" height="140" fill="#fff" fill-opacity="0"/></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Find the <b>mistake</b>! Take a comma away, or put one in. Then <b>stamp</b> it!", "找出写错的地方！点一下逗号就拿走，点小圆点就加上。治好了就盖邮戳！", paper12());
    S.can = function () { return !S.busy && !S.over && !locked() && my === run; };
    var warn = -1;
    function line() { var f = $("fs"); if (f) f.innerHTML = it.nm + "<br>" + line12(A.ws.slice(0, ci), st.slice(0, ci)) + "<br>" + line12(A.ws.slice(ci), st.slice(ci)); if (warn >= 0) { $("gp" + warn).querySelector("circle").setAttribute("fill", "#fff"); warn = -1; } }
    var B = board12(G, st, JX, 0.82, S.can, line);
    // the envelope arrives ill: right everywhere except the gaps named in it.bad
    G.forEach(function (_, i) { var on = want(i) !== (it.bad.indexOf(why12(A, i, 1)) >= 0 && !(why12(A, i, 1) === "st" && i > 0)); if (on) B.put(i); }); line();
    $("stb").addEventListener("click", function () {
      if (!S.can()) return; S.busy = true; var w = -1, i; for (i = 0; i < n - 1; i++) if (st[i] !== want(i)) { w = i; break; }
      moveTo("rub", 420, 96, 0, T(380)); SFX.whoosh();
      later(function () {
        if (w < 0) {
          S.over = true; SFX.clang(); $("pmk").innerHTML = '<g class="grw12">' + mark12(412, 84, 1.3) + "</g>"; SFX.ding(); rm("plst"); rm("gps"); $("efc").innerHTML = face(1); moveTo("rub", 554, 246, 0, T(400)); A.ws.forEach(function (t, i) { paint12("tw" + i, t, { w: wid12(t, P[i].fs), fs: P[i].fs }, A.kd[i]); });
          good(it.ok[1], it.ok[2]); mark(!S.missed, rc("eh-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.full)); sparkle(300, 160, true); kick6("mowb", "hop7", T(1200)); say(it.ok[0]);
          later(function () { $("envb").insertAdjacentHTML("afterbegin", '<g class="wng12"><path d="M98 150 C20 60 30 40 60 60 C40 20 80 20 110 90Z" fill="#fff" stroke="#8DBCDD" stroke-width="4"/></g><g class="wng12"><path d="M506 150 C584 60 574 40 544 60 C564 20 524 20 494 90Z" fill="#fff" stroke="#8DBCDD" stroke-width="4"/></g>'); SFX.cheer(); kick6("envb", "bob6", T(1800)); }, T(900));
          later(function () { SFX.whoosh(); confetti(14); moveTo("env", 120, -400, 0, T(1500)); }, T(2900)); later(function () { nextBtn(function () { playG3(r + 1, done); }); }, T(3300)); return;
        }
        S.missed = true; SFX.boing(); moveTo("rub", 554, 246, 0, T(400)); kick6("envb", "ach12", T(700)); add('<g id="acho" class="pop"><g transform="translate(330 302) scale(-.86 .86) translate(-392 -244)"><path d="M344 232 L392 214 L386 232 L436 226 L410 246 L440 262 L388 258 L386 274 L352 258Z" fill="#FFD84D" stroke="#C97A00" stroke-width="3"/></g>' + tt9("Achoo!", 330, 307, 16, "#7A1F2C", 800) + "</g>"); top7(); later(SFX.honk, T(150));
        var q = D.WHY[why12(A, w, 1)]; bad(q[1], q[2]); warn = w; $("gp" + w).querySelector("circle").setAttribute("fill", "#FFD84D");
        say(q[0], function () { if (my !== run) return; rm("acho"); S.busy = false; });
      }, T(400));
    });
    window.__b = function () { return { can: S.can(), st: st.slice(0, n - 1), cm: G.map(function (_, i) { return want(i); }), G: G, home: JX }; };
    sayAll(first ? ["i3", "mo3"] : [], done9(my, function () { S.busy = false; }));
  }

  /* ================= game 4: Mystery Parcel ================= */
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, last = r === R4.length - 1, K = ["st", "ci", "sa"], all = [it.a.st, it.a.ci, it.a.sa, it.x], ord = shuffle([0, 1, 2, 3]), busy = true, over = false, missed = false, put = [null, null, null], SW = [216, 150, 160], SX = [], x = 300 - (216 + 150 + 160 + 44) / 2, SY = 34, P = [], fs = 25;
    SW.forEach(function (w, i) { SX[i] = x + w / 2; x += w + 22; });
    var L = lay12(ord.map(function (j) { return all[j]; }), [298], 584, fs, 10); ord.forEach(function (j, z) { P[j] = L.p[z]; });
    var num = it.a.st.split(" ")[0], hx = 508, FX = 412;
    world(land12({ g: 150 }) + '<rect x="4" y="4" width="592" height="60" rx="12" fill="#FFF9E6" stroke="#C97A00" stroke-width="4"/>' + road12(248) + house12("hs", hx, 240, 1.14, { num: "?", col: ["#FFD0B0", "#CFE6FF", "#CDF2DA", "#FFE9A8", "#E6DAFF", "#FFE0EA"][r % 6] }) + '<g id="sl">' + SX.map(function (x, i) { return '<rect id="so' + i + '" x="' + (x - SW[i] / 2) + '" y="' + (SY - 21) + '" width="' + SW[i] + '" height="42" rx="9" fill="#fff" stroke="#8A97AD" stroke-width="3.5"/>'; }).join("") + '</g><g id="cms"></g>' + truck12("trk", 84, 248, 0.92) +
      '<g id="frd" class="tapc"><g id="whb"><g transform="translate(' + FX + ' 240)">' + fig12("whk", it.who, 1.1) + '</g></g><g id="lst"><path d="M262 84 H378 Q392 84 392 98 V120 L404 134 L382 134 H262 Q248 134 248 120 V98 Q248 84 262 84Z" fill="#fff" stroke="#1E2A4A" stroke-width="3.5" stroke-linejoin="round"/><g transform="translate(278 109)"><path d="M-14 -7 H-5 L6 -16 V16 L-5 7 H-14Z" fill="#2F6FD6" stroke="#1D3F86" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 -8 q7 8 0 16 M18 -13 q11 13 0 26" stroke="#1D3F86" stroke-width="3" fill="none" stroke-linecap="round"/></g>' + tt9("Listen", 346, 116, 21, "#1E2A4A", 800) + '</g></g><g id="wds">' + all.map(function (t, j) { return sign12("pc" + j, t, P[j], "", "drag6"); }).join("") + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("<b>Listen!</b> Where does your friend live? Put the cards in order.", "听一听，朋友住在哪里？按顺序拼好地址。有一张卡是多出来的！点朋友可以再听。", paper12());
    function line() { $("fs").innerHTML = put.map(function (p) { return p === null ? '<b class="gap">____</b>' : all[p]; }).join(" "); } line();
    function can() { return !busy && !over && !locked() && my === run; }
    function home(j) { moveTo("pc" + j, P[j].x, P[j].y, 0, T(300)); }
    function place(j, s) { var o = put.indexOf(j); if (o >= 0) put[o] = null; if (put[s] !== null) home(put[s]); put[s] = j; moveTo("pc" + j, SX[s], SY, 0, T(220)); SFX.click(); line(); if (put.every(function (x) { return x !== null; })) check(); }
    function check() {
      busy = true; var b = -1, i; for (i = 0; i < 3; i++) if (put[i] !== i) { b = i; break; }
      if (b < 0) {
        over = true; mark(!missed, rc("mp-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.full)); rm("pc3"); SFX.ding(); each(document.querySelectorAll("#sl rect"), function (e) { e.style.display = "none"; });
        // Comma jumps in between, then the truck drives to the door
        var Z = lay12(all.slice(0, 3), [SY], 560, 26, 40), q; [0, 1, 2].forEach(function (i) { paint12("pc" + i, all[i], Z.p[i], K[i]); moveTo("pc" + i, Z.p[i].x, SY, 0, T(300)); });
        [0, 1].forEach(function (i) { later(function () { add('<g class="drp12">' + inGap12("jc" + i, Z.g[i], 0.95) + "</g>"); top7(); SFX.pop(); }, T(500 + i * 350)); }); $("fs").innerHTML = '<b class="fixed">' + it.full + "</b>"; $("lst").style.display = "none";
        later(function () { cls("trk", "drv12"); moveTo("trk", 236, 248, 0, T(1100)); SFX.whir(); }, T(1200));
        later(function () { cls("trk", "drv12", false); kick6("trkb", "brk12", T(600)); SFX.brake(); SFX.beep2(); var e = $("hs"); e.outerHTML = house12("hs", hx, 240, 1.14, { num: num, col: ["#FFD0B0", "#CFE6FF", "#CDF2DA", "#FFE9A8", "#E6DAFF", "#FFE0EA"][r % 6] }); later(function () { open12("hs"); }, 60); add('<g id="pw" class="tapc"><g class="drp12">' + parcel12("pl", 322, 316, 1.36, { wrap: ["dots", "stars", "stripes"][r % 3], col: ["#FF9BB3", "#7DBDF2", "#2FB36B"][r % 3] }) + '</g><rect x="252" y="214" width="140" height="112" fill="#fff" fill-opacity="0"/></g>'); top7(); good(it.ok[1], it.ok[2]); say(it.ok[0]); $("pw").addEventListener("click", ribbon); }, T(2350));
        return;
      }
      missed = true; SFX.buzz(); var N = put.indexOf(3) >= 0 ? it.no.st : it.no.ord; kick6("pc" + put[b] + "b", "shk6", T(600)); kick6("trkb", "brk12", T(600)); SFX.honk(); bad(N[1], N[2]);
      later(function () { say(N[0], done9(my, function () { for (var k = 0; k < 3; k++) if (put[k] !== k) { home(put[k]); put[k] = null; } line(); busy = false; })); }, T(300));
    }
    var op = false;
    function ribbon() {
      if (op || my !== run || locked()) return; op = true; SFX.snip(); cls("pl", "opn"); SFX.fanfare(); var e = $("plg"); if (e) e.innerHTML = '<g class="rse12">' + gift12(it.gift, 1.25) + "</g>"; confetti(26); sparkle(322, 220, true);
      later(function () { GSFX[it.gift](); kick6("whb", "hop7", T(1800)); note('<span class="ok">🎁</span> ' + it.wow[1] + ' <span class="zhs">' + it.wow[2] + "</span>"); say(it.wow[0]); nextBtn(function () { if (last) own12(done); else playG4(r + 1, done); }); }, T(600));
    }
    all.forEach(function (_, j) { drag12("pc" + j, function () { var o = put.indexOf(j); return o >= 0 ? [SX[o], SY] : [P[j].x, P[j].y]; }, can, function () { var o = put.indexOf(j); if (o >= 0) { put[o] = null; home(j); line(); } else place(j, put.indexOf(null)); }, function (x, y) { if (y > 150) { var o = put.indexOf(j); if (o >= 0) put[o] = null; home(j); line(); return; } var b = 0; SX.forEach(function (q, k) { if (Math.abs(q - x) < Math.abs(SX[b] - x)) b = k; }); place(j, b); }); });
    $("frd").addEventListener("click", function () { if (!can()) return; busy = true; kick6("whb", "hop7", T(900)); say(it.say[0], done9(my, function () { busy = false; })); });
    window.__g4 = function () { return { can: can(), all: all, put: put.slice(), over: over }; };
    sayAll((first ? ["i4", "mo4"] : []).concat([it.say[0]]), done9(my, function () { busy = false; }));
  }

  /* ---------- the child's own parcel: one choice after each game ---------- */
  var WH12 = { frog: ["The frog", "青蛙"], dog: ["The dog", "小狗"], mo: ["Mo", "Mo"] }, WP12 = { dots: "#FF9BB3", stars: "#7DBDF2", stripes: "#2FB36B" };
  var PICK12 = [["w", ["frog", "dog", "mo"], "Who is your parcel for?", "你的包裹送给谁？"], ["g", ["cake", "fish", "drum"], "Pick a <b>present</b>!", "选一个礼物！"], ["p", ["dots", "stars", "stripes"], "Pick the <b>paper</b>!", "选包装纸！"], ["s", ["frog", "sun", "heart"], "Pick a <b>stamp</b>!", "选一张邮票！"]];
  function own12p(id, x, y, s, open) { var w = my12.p || "dots"; return '<g>' + parcel12(id, x, y, s, { wrap: w, col: WP12[w], open: open }) + (my12.s ? gAt(x + 27 * s, y - 25 * s, 1, stamp12(0, 0, 0.62 * s, my12.s)) : "") + "</g>"; }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK12[i], chosen = false; bag.push(i);
    gtitle.innerHTML = "<b>📦 My parcel</b><span>我的包裹</span>";
    function art(v) { return i === 0 ? gAt(0, 32, 1, fig12("pk" + v, v, 0.8)) : i === 1 ? gAt(0, 32, 1, gift12(v, 0.86)) : i === 2 ? parcel12("pk" + v, 0, 32, 0.86, { wrap: v, col: WP12[v] }) : stamp12(0, 1, 1.35, v); }
    function draw() {
      world(land12({ g: 190 }) + office12(110, 262, 0.86) + (my12.w ? gAt(110, 316, 1, fig12("pvw", my12.w, 1.15)) : "") + own12p("pv", 262, 312, 1.6, i < 2) + (my12.g && i < 2 ? '<g class="pop">' + gAt(262, 214, 1, gift12(my12.g, 1.25)) + "</g>" : "") + K[1].map(function (v, j) { var on = my12[K[0]] === v && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(478 ' + (62 + j * 102) + ')"><rect x="-80" y="-46" width="160" height="92" rx="14" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFD84D") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(v) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my12[K[0]] = K[1][+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(262, 230, true); if (i === 1) GSFX[my12.g](); if (!$("nextq")) nextBtn(cb, i < GAMES.length - 1 ? "Next game ▶ <small>下一个游戏</small>" : "Send it! ▶ <small>寄出包裹</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300);
    panel.innerHTML = '<div class="q"><div class="task">' + K[2] + "<small>" + K[3] + '</small></div><div class="note" id="note">📦 ' + bag.length + " / " + GAMES.length + "</div></div>";
    say("bag" + i);
  }
  function ownAdr() { return D.OWN[my12.w || "frog"]; }
  function own12(done) {
    my12.w = my12.w || "frog"; my12.g = my12.g || "cake"; my12.p = my12.p || "stars"; // a reviewer who jumped here has not picked yet
    bagScreen(3, function () {
      run++; var my = run; gtitle.innerHTML = "<b>📦 Send my parcel</b><span>寄出我的包裹</span>";
      panel.innerHTML = taskHTML("This is <b>your</b> parcel! Drag <b>Comma</b> to each stop. Then press <b>Go</b>!", "这是你的包裹！把逗号拖到要停的地方，再按 Go！", paper12());
      var S = brake12({ a: ownAdr(), who: my12.w, own: 1 }, my, function () { good("The address is right!", "地址写对了！"); SFX.cheer(); nextBtn(function () { fly12(done); }, "Fly there! ▶ <small>坐气球去送货</small>", true); });
      say("own", done9(my, S.open));
    });
  }
  // the balloon carries the parcel over the hills; the child cuts the rope
  function fly12(done) {
    run++; var my = run, cut = false, num = ownAdr().st.split(" ")[0]; my12.s = my12.s || "sun";
    gtitle.innerHTML = "<b>🎈 Special delivery</b><span>空中快递</span>";
    function cl(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><path d="M-40 10 Q-44 -12 -20 -12 Q-10 -30 10 -20 Q32 -24 34 -4 Q48 0 42 12Z" fill="#fff" stroke="#B5D9F2" stroke-width="3"/></g>'; }
    world(land12({ g: 216 }) + cl(60, 60, 0.9) + cl(420, 74, 1.1) + house12("hs", 508, 300, 1.12, { num: num, open: 1 }) + '<g id="wh"><g id="whb"><g transform="translate(396 312)">' + fig12("whk", my12.w, 1.1) + '</g></g></g><g id="bal" class="mv" style="transform:translate(-130px,0px)"><g class="bob12">' + air12("ab", 150, 176, 0.84, mo(0, 0, 0.62)) + '<g id="rop"><path d="M150 176 V214" stroke="#8A5A20" stroke-width="6"/><g class="tapc" id="cutr"><circle cx="150" cy="194" r="15" fill="#FFD84D" stroke="#C97A00" stroke-width="3.5"/><path d="M143 187 L157 201 M157 187 L143 201" stroke="#7A1F2C" stroke-width="4" stroke-linecap="round"/><rect x="106" y="168" width="88" height="54" fill="#fff" fill-opacity="0"/></g></g></g></g><g id="prc" class="mv" style="transform:translate(-130px,0px)"><g id="chu" style="display:none"><path d="M94 176 Q100 118 150 118 Q200 118 206 176 Q192 164 178 176 Q164 164 150 176 Q136 164 122 176 Q108 164 94 176Z" fill="#FF9BB3" stroke="#C2486B" stroke-width="3.5"/><path d="M96 176 L132 214 M204 176 L168 214 M150 176 V214" stroke="#5B6B86" stroke-width="2.5"/></g>' + own12p("pr", 150, 262, 0.82) + '</g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>' + text12(adr12(ownAdr()).ws, adr12(ownAdr()).cm) + '</b><small>你的包裹飞来啦！</small></div><div class="note" id="note">✂️ Tap the rope! 点一下绳子！</div></div>';
    later(function () { moveTo("bal", 160, 0, 0, T(2600)); moveTo("prc", 160, 0, 0, T(2600)); SFX.whoosh(); }, 60); say("fly");
    $("cutr").addEventListener("click", function () {
      if (cut || my !== run || locked()) return; cut = true; SFX.snip(); rm("rop"); $("chu").style.display = ""; moveTo("bal", 160, 0, 0, 1); moveTo("prc", 160, 0, 0, 1);
      later(function () { moveTo("prc", 130, 56, 0, T(1500)); moveTo("bal", 330, -260, 0, T(3200)); SFX.whir(); }, 60);
      later(function () { $("chu").style.display = "none"; SFX.boing(); puff(280, 300); cls("pr", "opn"); $("prg").innerHTML = '<g class="rse12">' + gift12(my12.g, 1.5) + "</g>"; SFX.fanfare(); confetti(36); GSFX[my12.g](); kick6("whb", "hop7", T(2600)); }, T(1750));
      later(function () { nextBtn(function () { party12(done); }, "Party time! ▶ <small>派对开始</small>", true); }, T(2600));
    });
  }
  function boom12(x, y) {
    var C = [["#FFD84D", "#FF8A3C"], ["#7DE0F2", "#4FA3E8"], ["#FF9BB3", "#E5533D"], ["#B9F29A", "#2FB36B"], ["#D9C2FF", "#8C5BC9"]][rnd(5)], h = "", i, a; for (i = 0; i < 14; i++) { a = i * Math.PI / 7; h += '<circle class="fw12" style="--dx:' + (Math.cos(a) * 58).toFixed(0) + "px;--dy:" + (Math.sin(a) * 58).toFixed(0) + 'px" cx="' + x + '" cy="' + y + '" r="6" fill="' + C[i % 2] + '"/>'; if (i % 2) h += '<circle class="fw12" style="--dx:' + (Math.cos(a) * 30).toFixed(0) + "px;--dy:" + (Math.sin(a) * 30).toFixed(0) + 'px" cx="' + x + '" cy="' + y + '" r="5" fill="#fff"/>'; }
    fx("<g>" + h + "</g>"); SFX.bang();
  }
  function party12(done) {
    run++; var my = run, F = ["Kim", "frog", "Ben", "dog", "Mia", "mo"], open = false, XS = [40, 122, 206, 400, 480, 556], i, h = '<rect width="600" height="330" fill="#26346B"/><g id="sky" class="tapc"><rect width="600" height="214" fill="#26346B"/>';
    my12.g = my12.g || "cake"; for (i = 0; i < 16; i++) h += '<circle cx="' + (16 + i * 39) + '" cy="' + (14 + (i * 53) % 130) + '" r="2.4" fill="#FFE68A"/>'; h += '<path d="M44 44 a22 22 0 1 0 22 26 a18 18 0 0 1 -22 -26Z" fill="#FFE68A"/></g>';
    gtitle.innerHTML = "<b>🎉 Parcel party</b><span>包裹派对</span>";
    world(h + '<path d="M0 214 Q150 190 300 212 T600 206 V330 H0Z" fill="#3E7A4E"/>' + office12(120, 226, 0.74) + house12("hs", 480, 226, 0.86, { num: ownAdr().st.split(" ")[0], open: 1 }) + '<path d="M0 84 Q100 126 200 90 T400 90 T600 84" stroke="#FFD84D" stroke-width="3" fill="none"/>' + [30, 80, 130, 180, 240, 300, 360, 420, 470, 520, 570].map(function (x, i) { return '<circle class="blk12" style="animation-delay:' + (i % 2) * 0.4 + 's" cx="' + x + '" cy="' + ([134, 144, 142, 133, 120, 128, 122, 130, 138, 138, 128][i] - 32) + '" r="7" fill="' + ["#FF9BB3", "#7DE0F2", "#FFD84D"][i % 3] + '"/>'; }).join("") + own12p("pr", 300, 306, 1.2, 1) + '<g id="gft" class="bob12">' + gAt(300, 246, 1, gift12(my12.g, 1.6)) + "</g>" + XS.map(function (x, j) { return '<g class="tapc aud11" data-i="' + j + '" transform="translate(' + x + ' 326)"><g id="bp' + j + '"><g id="bq' + j + '">' + fig12("au" + j, F[j], 1.06) + '</g></g><rect x="-44" y="-92" width="88" height="96" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>Parcel party!</b><small>包裹派对！</small></div><div class="note" id="note">🎆 Tap your friends, and tap the sky! 点一点朋友，再点一点天空！</div></div>';
    BX9 = XS; confetti(40); SFX.fanfare(); [[150, 60], [430, 50], [300, 80]].forEach(function (p, i) { later(function () { if (my === run) boom12(p[0], p[1]); }, 500 + i * 450); });
    $("sky").addEventListener("click", function (e) { if (!open || my !== run || locked()) return; var R = $("sv").getBoundingClientRect(), k = 600 / R.width; boom12((e.clientX - R.left) * k, (e.clientY - R.top) * k); });
    each(document.querySelectorAll(".aud11"), function (e) { e.addEventListener("click", function () { if (!open || my !== run || locked()) return; var j = +e.getAttribute("data-i"); kick6("bq" + j, "hop7", 900); sparkle(XS[j], 236, true); if (j % 2) [SFX.boing, SFX.bark, SFX.squeak][(j - 1) / 2](); else SFX.cheer(); }); });
    $("gft").setAttribute("class", "bob12 tapc"); $("gft").addEventListener("click", function () { if (open && my === run && !locked()) { GSFX[my12.g](); sparkle(300, 190, true); } });
    say("fin4", done9(my, function () { open = true; nextBtn(function () { playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true); music9({ n: 6, end: 48, show: true }); }));
  }
