  /* ===================== The Post Office lesson: stage, tasks and helpers (signs, truck, Comma and views come from mp/post.js) ===================== */
  GY = 246;
  function plain(t) { return t.replace(/<[^>]+>/g, ""); }
  function board(on) { var b = $("board"); if (b) b.innerHTML = ""; document.body.classList.toggle("withBoard", !!on); }
  function saveAt(n) { try { if (n) localStorage.setItem("lef-lesson-" + LEVEL_ID, n); else localStorage.removeItem("lef-lesson-" + LEVEL_ID); } catch (e) {} }
  function savedAt() { try { return +localStorage.getItem("lef-lesson-" + LEVEL_ID) || 0; } catch (e) { return 0; } }
  function hold9(ms) { later(function () { holdUntil = vnow() + ms; }, 0); }
  SFX.tune = function () { var c = ac(); if (!c) return; [523, 659, 784, 659, 784, 1047].forEach(function (f, i) { var t = c.currentTime + i * 0.17, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.35, 0.2); o.start(t); o.stop(t + 0.26); }); };
  function setG(id, html) { var e = $(id); if (e) e.innerHTML = html || ""; }
  function arrowDn(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="bncT"><path d="M-9 -30 H9 V-8 H22 L0 16 L-22 -8 H-9Z" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/></g></g>'; }
  function say9(x, y, t) { var w = t.length * 11 + 24; return '<g transform="translate(' + x + " " + y + ')"><g class="pop"><path d="M-6 12 l-6 18 l18 -16Z" fill="#fff" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/><rect x="' + (-w / 2) + '" y="-18" width="' + w + '" height="33" rx="13" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + tt9(t, 0, 7, 19) + "</g></g>"; }

  function tclean() { ["mean"].forEach(rm); ["ui", "act", "trav", "dip"].forEach(function (i) { setG(i, ""); }); vis("bal", true); }
  function vis(id, on) { var e = $(id); if (e) e.style.visibility = on ? "" : "hidden"; }
  function hopM(on) { hop("moH", on); }
  function itm(id, h, c) { return '<g id="' + id + '" class="mvT ' + (c || "") + '" style="transform:translate(0px,0px)"><g>' + h + "</g></g>"; }
  function finish9(q, my, ms, cb) { document.querySelectorAll(".offT").forEach(function (e) { e.classList.remove("offT"); });
    var talk = q.at == null ? ms : q.at;
    wait(function () { if (my !== run) return; if (!q.ok) return cb(); caption(q.ok[1], q.ok[2]); if (q.onOk) q.onOk(); say(q.ok[0], function () { if (my === run) wait(function () { if (my === run) cb(); }, Math.max(200, holdUntil - vnow())); }); }, talk);
  }
  /* ---------- cars, hooks and boards: tap one, or drag it to its place ----------
     q = { act9:"car", items:[ids], ans, tap (no dragging), at:[[dx,dy]…] where each item goes, r (how near), good(i) → ms, bad(i) → ms, ok, no, hint } */
  function carTask(q, cb) {
    if (q.at0) q.at = q.at0();
    var my = run, busy = false, sv = $("sv"), T = window.__t = { kind: "car", ready: true, items: q.items, ans: q.ans, tap: !!q.tp, to: q.at };
    chEl.innerHTML = '<div class="taphint">👆 ' + (q.hint || (q.tp ? "Tap a car <small>点一节车</small>" : "Drag it to its place, or tap it <small>拖过去，也可以直接点</small>")) + "</div>";
    function put(e, x, y, ms) { e.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; e.style.transform = "translate(" + x + "px," + y + "px)"; }
    function choose(i, near) {
      var e = $(q.items[i]), good = i === q.ans; busy = true; T.ready = false; chEl.innerHTML = ""; e.classList.remove("wig9");
      if (!q.tp) { put(e, q.at[i][0], q.at[i][1], near ? 160 : 450); later(SFX.tap, near ? 150 : 430); }
      later(function () {
        if (good) { rm("arr9"); SFX.ding(); var ms = (q.good && q.good(i)) || 0; finish9(q, my, ms, cb); return; }
        SFX.buzz(); var mb = (q.bad && q.bad(i)) || 0; var no = q.nos ? q.nos[i] : q.no; caption(no[1], no[2]);
        wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; if (q.back) q.back(i); var z = $(q.items[i]); if (z) { if (!q.tp) put(z, 0, 0, 350); z.classList.add("offT"); } wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; chEl.innerHTML = '<div class="taphint">👆 ' + (q.hint2 || "Try again! <small>再试一次</small>") + "</div>"; }, 500); }); }, mb);
      }, q.tp ? 0 : near ? 200 : 470);
    }
    q.items.forEach(function (id, i) {
      var e = $(id); if (!e) return; e.classList.add("grabT"); if (!q.tp) e.classList.add("wig9");
      e.addEventListener("pointerdown", function (ev) {
        if (busy || paused || e.classList.contains("offT")) return; ev.preventDefault();
        if (q.tp) { choose(i); return; }
        var b = sv.getBoundingClientRect(), k = 600 / b.width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0, moved = false; e.classList.remove("wig9"); e.parentNode.appendChild(e);
        function mv(m) { dx = (m.clientX - sx) * k; dy = (m.clientY - sy) * k; if (Math.abs(dx) + Math.abs(dy) > 7) moved = true; if (moved) put(e, dx, dy, 0); }
        function up() {
          document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
          if (my !== run || busy) return;
          if (!moved) return choose(i, false);
          var t = q.at[i], d = Math.sqrt((dx - t[0]) * (dx - t[0]) + (dy - t[1]) * (dy - t[1]));
          if (d < (q.r || 95)) choose(i, true); else { put(e, 0, 0, 300); SFX.whoosh(); e.classList.add("wig9"); }
        }
        document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
    });
  }

  /* ---------- a card with the rule ---------- */
  function card12(k, a, b, zh) { var c = { on: ["#1F5FC4", "#DCE9FF"], st: ["#C2540A", "#FFF1E0"], no: ["#C23A6B", "#FFE0EA"], sa: ["#1F8F55", "#DFF5E7"], zp: ["#6C4BD8", "#EFE8FF"] }[k]; return '<g class="pop"><rect x="120" y="96" width="360" height="152" rx="22" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="5"/>' + tt9(a, 300, 144, Math.min(36, 320 / (a.length * 0.52)), c[0], 800) + tt9(b, 300, 186, Math.min(29, 324 / (b.length * 0.52)), "#1E2A4A", 800) + tt9(zh, 300, 228, 22, "#4A5878") + "</g>"; }
  SFX.brake = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(1500, t); o.frequency.linearRampToValueAtTime(900, t + 0.32); o.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.16, 0.34); o.start(t); o.stop(t + 0.4); };
  SFX.beep = function () { var c = ac(); if (!c) return; [0, 0.2].forEach(function (d) { [392, 494].forEach(function (f) { var t = c.currentTime + d, o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.01, 0.07, 0.15); o.start(t); o.stop(t + 0.18); }); }); };
  function capP(s) { return '<g transform="translate(0 -84) scale(' + s + ')"><path d="M-24 2 Q-22 -22 0 -22 Q22 -22 24 2Z" fill="#2F6FD6" stroke="#1D3F86" stroke-width="3"/><path d="M-26 2 H30 Q34 8 24 8 H-24 Q-28 6 -26 2Z" fill="#1D3F86"/><rect x="-9" y="-15" width="18" height="12" rx="2" fill="#FFF1C7" stroke="#C97A00" stroke-width="2"/></g>'; }
  function moP(s) { return '<g transform="scale(' + (s || 1) + ')">' + mo(0, 0, 1) + capP(0.95) + "</g>"; }
  function kidAt(f, o, s) { return '<g transform="translate(0 ' + -GY + ')">' + f(0, o || null, s || 0.42) + "</g>"; }
  var WHO12 = { kim: function () { return kidAt(kim); }, ben: function () { return kidAt(ben); }, mia: function () { return kidAt(mia); }, frog: function () { return frog(0, 0, 1); }, mo: function () { return '<g transform="scale(.5)">' + mo(0, 0, 1) + "</g>"; } };
  function gift12(k, s) { return k === "pizza" ? '<g transform="translate(0 -8)">' + pizza12(s) + "</g>" : k === "letter" ? '<g transform="translate(0 -12) scale(' + s + ')"><rect x="-22" y="-14" width="44" height="28" rx="3" fill="#FFF1C7" stroke="#C97A00" stroke-width="3"/><path d="M-22 -13 L0 4 L22 -13" fill="none" stroke="#C97A00" stroke-width="3"/></g>' : parcel12("gf", 0, 0, s * 0.7, { col: k === "blue" ? "#7DBDF5" : k === "green" ? "#2FB36B" : "#FF9BB3", wrap: k === "blue" ? "stars" : k === "green" ? "stripes" : "dots" }); }

  /* ---------- the road with an address ----------
     o: two (two roads), cm: [gaps that already have a Comma], col (coloured words), gaps (round spots), home (Comma waits here), who, num, gift, tk:false = no truck */
  var CA, CL, CO;
  function first12(k) { return CA.kd.indexOf(k); }
  function lastP(s) { return CO.two ? 0.72 : 0.95; }
  function yR(r) { return CO.two ? [106, 230][r] : 205; }
  function road(a, o) {
    CO = o = o || {}; CA = adr12(a); var two = o.two, h, i;
    CL = two ? lay12(CA.ws, [34, 158], 560, 27, 34, null, o.brk || first12("st")) : lay12(CA.ws, [96], 566, 29, 36);
    h = land12({ g: two ? 150 : 160 }) + (two ? road12(106) + road12(230) : road12(205));
    if (two && o.who) h += house12("hs", 540, 327, 0.7, { who: WHO12[o.who](), num: o.num, col: o.hc, roof: o.hr });
    h += '<g id="dip"></g>' + signs12("w", CA, CL, o.col);
    for (i = 0; i < CA.ws.length - 1; i++) { if ((o.cm || []).indexOf(i) >= 0) h += cmaAt(i); else if (o.gaps) h += gap12("g" + i, CL.g[i], "grabT"); }
    h += '<g id="act"></g>';
    if (!two) h += (o.who ? house12("hs", 534, 324, 0.86, { who: WHO12[o.who](), num: o.num, col: o.hc, roof: o.hr }) : "") + prof(56, 326, 0.5);
    if (o.home) h += '<g id="hmg"></g>';
    h += '<g id="trav">' + (o.tk === false ? "" : truck12("tk", o.tx != null ? o.tx : 60, yR(0), lastP())) + '</g>' + '<g id="ui"></g><g id="fx"></g>';
    show(svg(h)); board(false); if (o.home) homeC();
  }
  function hm12() { return CO.env ? [36, 250] : CO.two ? [62, 280] : [168, 262]; }
  function homeC() { var p = hm12(); setG("hmg", '<g id="cmd" class="mvT wig9" style="transform:translate(0px,0px)"><g><rect x="' + (p[0] - 34) + '" y="' + (p[1] - 26) + '" width="68" height="72" fill="#fff" fill-opacity="0"/>' + comma12("cmh", p[0], p[1], 1.15) + "</g></g>"); }
  function cmaAt(i, cl) { var g = CL.g[i]; return '<g id="cc' + i + '" class="mvT" style="transform:translate(0px,0px)"><g class="' + (cl || "") + '"><rect x="' + (g.x - 18) + '" y="' + (g.y - 20) + '" width="36" height="66" fill="#fff" fill-opacity="0"/>' + inGap12("ci" + i, g, CO.two ? 0.85 : 1) + "</g></g>"; }
  function dropC(i) { rm("g" + i); $("act").insertAdjacentHTML("beforeend", cmaAt(i, "drp12")); SFX.pop(); }
  // colour the words of these kinds: colK(["st", "ci"])
  function colK(ks) { CA.kd.forEach(function (k, i) { if (k && (!ks || ks.indexOf(k) >= 0)) paint12("w" + i, CA.ws[i], CL.p[i], k); }); }
  function commas() { var r = []; CA.cm.forEach(function (c, i) { if (c && !(CO.fold && CA.kd[i] === "st")) r.push(i); }); return r; }
  // two friends hold hands over the gap after word i
  function hands(i, an) { var g = CL.g[i], w = (CO.env ? 24 : CO.two ? 34 : 36) / 2; return '<g id="hd' + i + '" class="' + (an ? "pop" : "") + '"><path d="M' + (g.x - w) + " " + g.y + " H" + (g.x + w) + '" stroke="#8A5A20" stroke-width="12"/><path d="M' + (g.x - w) + " " + g.y + " H" + (g.x + w) + '" stroke="#F6C9A0" stroke-width="7"/><circle cx="' + (g.x - 3.5) + '" cy="' + g.y + '" r="7" fill="#F6C9A0" stroke="#8A5A20" stroke-width="2.5"/><circle cx="' + (g.x + 4.5) + '" cy="' + (g.y + 1) + '" r="7" fill="#F6C9A0" stroke="#8A5A20" stroke-width="2.5"/></g>'; }
  function holdH(i) { rm("g" + i); rm("hd" + i); $("act").insertAdjacentHTML("beforeend", hands(i, 1)); SFX.pop(); }
  function pairs(k) { var r = [], i; for (i = 0; i < CA.ws.length - 1; i++) { if (CA.kd[i] === "st" && CA.kd[i + 1] === "st" && (!k || k === "st")) r.push(i); if (CA.kd[i] === "sa" && CA.kd[i + 1] === "zp" && (!k || k === "zp")) r.push(i); } return r; }

  /* ---------- the truck drives; it stops at every Comma. returns how long it takes ---------- */
  function tkTo(x, y, ms) { var e = $("tk"); if (!e) return; e.style.transition = ms ? "transform " + ms + "ms linear" : "none"; e.style.transform = "translate(" + x + "px," + y + "px)"; void e.getBoundingClientRect(); cls("tk", "drv12", ms > 0); }
  function brakeAt(i) { cls("tk", "drv12", false); var b = $("tkb"); if (b) { b.classList.remove("brk12"); void b.getBoundingClientRect(); b.classList.add("brk12"); } SFX.brake(); if (i != null) { var c = $("ci" + i + "b"); if (c) { c.classList.remove("hol12"); void c.getBoundingClientRect(); c.classList.add("hol12"); } } }
  function stopX(i) { return CL.g[i].x - 48 * lastP(); }
  function drive(o) {
    o = o || {}; var t = o.t0 || 0, x = o.x != null ? o.x : 60, v = o.v || 0.24, s = lastP(), st = o.stops || commas(), r, R = CO.two ? 2 : 1;
    function go(x2, y) { var d = Math.max(200, Math.abs(x2 - x) / v); later(function () { tkTo(x2, y, d); }, t); t += d; x = x2; }
    for (r = o.row || 0; r < R; r++) {
      if (r > (o.row || 0)) { x = -70; (function (y) { later(function () { tkTo(-70, y, 0); }, t); })(yR(r)); t += 500; }
      st.forEach(function (i) { if (CL.g[i].row !== r || stopX(i) <= x) return; go(stopX(i), yR(r)); later(function () { brakeAt(i); }, t); t += 800; });
      if (r < R - 1) go(680, yR(r)); else if (o.end !== false) { go(CO.who ? (CO.two ? 526 : 520) : 690, yR(r)); if (CO.who) { later(function () { brakeAt(); arrive(); }, t); t += 1300; } }
    }
    return t;
  }
  // the truck is there: the door opens and the mail pops out
  function arrive() { open12("hs"); SFX.chime(); later(function () { var two = CO.two; $("trav").insertAdjacentHTML("beforeend", '<g transform="translate(' + (two ? "478 324" : "462 322") + ')"><g class="pop">' + gift12(CO.gift || "letter", two ? 0.9 : 1.05) + "</g></g>"); SFX.ding(); sparkle(two ? 520 : 510, two ? 278 : 262, true); }, 450); }

  /* ---------- the envelope: two lines, the words start at the left ---------- */
  function envl(a, o) {
    CO = o = o || {}; o.env = true; o.fold = true; CA = adr12(a); CL = lay12(CA.ws, [172, 232], 384, 29, 24, 106, first12("ci"));
    var h = land12({ sky: 1, g: 250 }) + env12("en", 300, 158, 2.02, { stamp: o.stamp }) + '<path d="M106 198 H400 M106 258 H494" stroke="#EBCB8B" stroke-width="3"/><g id="dip"></g>' + signs12("w", CA, CL, o.col), i;
    for (i = 0; i < CA.ws.length - 1; i++) { if ((o.cm || []).indexOf(i) >= 0) h += cmaAt(i); else if (o.gaps) h += gap12("g" + i, CL.g[i], "grabT"); }
    show(svg(h + '<g id="act"></g>' + (o.home ? '<g id="hmg"></g>' : "") + '<g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false); if (o.home) homeC();
  }
  // the rubber stamp comes down
  function stampIt() { $("trav").innerHTML = rubber12("rb", 409, 40, 1.4); later(function () { var e = $("rb"); if (!e) return; e.style.transition = "transform .3s ease-in"; e.style.transform = "translate(409px,82px)"; later(function () { SFX.stomp(); setG("enm", mark12(54, -44, 0.9)); }, 300); later(function () { e.style.transform = "translate(409px,-40px)"; }, 700); }, 300); }

  /* ---------- tap or pull one thing ---------- q = { act9:"pull", sel:id, ok, doit, hint } */
  function pullTask(q, cb) {
    var my = run, done = false, r = $(q.sel); r.classList.add("grabT");
    chEl.innerHTML = '<div class="taphint">👆 ' + q.hint + "</div>";
    window.__t = { kind: "pull", ready: true, sel: "#" + q.sel };
    r.addEventListener("pointerdown", function (e) { if (done || paused || my !== run) return; e.preventDefault(); done = true; window.__t.ready = false; r.classList.remove("grabT"); chEl.innerHTML = ""; finish9(q, my, (q.doit && q.doit()) || 0, cb); });
  }
  /* ---------- put the Commas into the gaps: drag Comma, or tap a gap ---------- q = { act9:"gap", need:[gaps], on, onOk, ok, hint } */
  var NOS = {
    fr: ["nS", "Boing! <b>#</b> is one part. No comma inside! Try again!", "弹开啦！门牌号和街道名是一个整体，里面不加逗号。再试一次！"],
    zp: ["nZ", "Boing! The state and the ZIP code hold hands. No comma! Try again!", "弹开啦！州和邮编手拉手，中间不加逗号。再试一次！"],
    nl: ["nL", "Boing! A new line needs no comma. Try again!", "弹开啦！换了新的一行，就不用逗号。再试一次！"],
    pre: ["nW", "Boing! The place does not get bigger here. Try again!", "弹开啦！这里地方没有变大，不加逗号。再试一次！"]
  };
  NOS.fr[1] = "Boing! The number and the street name stay together. Try again!"; 
  function why12(i) { var a = CA.kd[i], b = CA.kd[i + 1]; return a === "st" && b === "st" ? "fr" : a === "sa" && b === "zp" ? "zp" : a === "st" && b === "ci" && CO.fold ? "nl" : "pre"; }
  function cmdTo(dx, dy, ms, ease) { var e = $("cmd"); if (!e) return; e.style.transition = ms ? "transform " + ms + "ms " + (ease || "ease-out") : "none"; e.style.transform = "translate(" + dx + "px," + dy + "px)"; }
  // Comma is thrown out of the gap and flies home
  function boing(dx, dy) { SFX.boing(); setMood("o"); var b = $("cmhb"); if (b) b.classList.add("spn12"); cmdTo(dx + 6, dy - 70, 260); later(function () { cmdTo(0, 0, 520, "ease-in"); }, 280); later(function () { setMood(""); if (b) b.classList.remove("spn12"); }, 900); }
  function setMood(m) { var b = $("cmhb"); if (b) b.innerHTML = com12(1.15, m); }
  function gapTask(q, cb) {
    var my = run, busy = false, got = {}, n = CA.ws.length - 1, ids = [], off = {}, need = q.need || commas(), h = hm12(), i;
    for (i = 0; i < n; i++) if ($("g" + i)) ids.push(i);
    var T = window.__t = { kind: "gap", ready: true, ids: ids, need: need };
    function hint(again) { chEl.innerHTML = '<div class="taphint">👆 ' + (again ? "Try again! <small>再试一次</small>" : q.hint || "Drag Comma to its place, or tap a circle <small>把 Comma 拖过去，也可以点圆圈</small>") + "</div>"; }
    hint();
    function to(i) { return [CL.g[i].x - h[0], CL.g[i].y + 12 - h[1]]; }
    function put(i, near) {
      busy = true; T.ready = false; $("cmd").classList.remove("wig9"); chEl.innerHTML = ""; var p = to(i); cmdTo(p[0], p[1], near ? 140 : 420);
      later(function () {
        if (need.indexOf(i) >= 0) {
          got[i] = 1; setG("hmg", ""); dropC(i); SFX.ding(); sparkle(CL.g[i].x, CL.g[i].y, true); if (q.on) q.on(i);
          if (need.filter(function (k) { return !got[k]; }).length) { homeC(); arm(); busy = false; T.ready = true; hint(); return; }
          ids.forEach(function (k) { rm("g" + k); }); finish9(q, my, 700, cb); return;
        }
        var w = why12(i), no = NOS[w]; SFX.buzz();
        paint12("w" + i, CA.ws[i], CL.p[i], "", "bad"); paint12("w" + (i + 1), CA.ws[i + 1], CL.p[i + 1], "", "bad"); later(function () { boing(p[0], p[1]); }, 450);
        later(function () { caption(no[1], no[2]); say(no[0], function () { if (my !== run) return; paint12("w" + i, CA.ws[i], CL.p[i], "", "", ""); paint12("w" + (i + 1), CA.ws[i + 1], CL.p[i + 1], "", "", ""); off[i] = 1; var g = $("g" + i); if (g) g.classList.add("offT"); caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; $("cmd").classList.add("wig9"); hint(true); }); }, 1300);
      }, near ? 170 : 440);
    }
    ids.forEach(function (i) { $("g" + i).addEventListener("pointerdown", function (ev) { if (busy || paused || got[i] || off[i] || my !== run) return; ev.preventDefault(); put(i, false); }); });
    function arm() {
      var e = $("cmd"); e.classList.add("grabT");
      e.addEventListener("pointerdown", function (ev) {
        if (busy || paused || my !== run) return; ev.preventDefault(); e.classList.remove("wig9");
        var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0;
        function mv(m) { dx = (m.clientX - sx) * k; dy = (m.clientY - sy) * k; cmdTo(dx, dy, 0); }
        function up() {
          document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
          if (my !== run || busy) return; var best = -1, bd = 62;
          ids.forEach(function (i) { if (got[i] || off[i]) return; var p = to(i), d = Math.sqrt((dx - p[0]) * (dx - p[0]) + (dy - p[1]) * (dy - p[1])); if (d < bd) { bd = d; best = i; } });
          if (best >= 0) put(best, true); else { cmdTo(0, 0, 300); SFX.whoosh(); e.classList.add("wig9"); }
        }
        document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
    }
    arm();
  }
  function act9Task(q, cb) { return q.act9 === "pull" ? pullTask(q, cb) : q.act9 === "gap" ? gapTask(q, cb) : carTask(q, cb); }

  /* ---------- the balloon ride ---------- */
  function rope12() { return '<g id="rp" class="mvT" style="transform:translate(0px,0px)"><g class="wig9"><g><rect x="386" y="196" width="60" height="104" fill="#fff" fill-opacity="0"/><path d="M416 200 V262" stroke="#8A5A20" stroke-width="6"/><circle cx="416" cy="276" r="14" fill="#FFD84D" stroke="#C97A00" stroke-width="5"/></g></g></g>'; }
  function ball12() { return '<g class="bob12">' + air12("bl", 514, 318, 0.92, '<g transform="scale(.62)">' + moP(1) + "</g>") + '<path d="M416 200 Q440 196 474 236" stroke="#8A5A20" stroke-width="6" fill="none"/>' + rope12() + "</g>"; }
  function ride(k, name) { show(svg('<g id="vw">' + view12(k, name) + '</g><g id="dip"></g><g id="act"></g><g id="trav">' + ball12() + '</g><g id="ui"></g><g id="fx"></g>')); board(false); }
  // up we go: the old view shrinks into its spot on the new, bigger view
  function rise(k0, n0, k, name, cx, cy) {
    var v = $("vw"); SFX.whoosh(); SFX.whir(); v.innerHTML = view12(k, "") + '<g id="old" style="transition:transform 1.5s ease-in-out;transform:translate(0px,0px) scale(1)"><rect width="600" height="330" fill="none" stroke="#fff" stroke-width="6"/>' + view12(k0, n0) + "</g>";
    var b = $("bl"); b.style.transition = "transform .7s ease-out"; b.style.transform = "translate(514px,296px)"; later(function () { if ($("old")) $("old").style.transform = "translate(" + (cx - 300 * 0.06) + "px," + (cy - 165 * 0.06) + "px) scale(.06)"; }, 60); later(function () { b.style.transform = "translate(514px,318px)"; }, 1000);
    later(function () { rm("old"); SFX.chime(); sparkle(cx, cy, true); }, 1650);
    CO = { vk: k, vn: name }; return 1800;
  }
  function nameV(key, k, name, w) { atW(key, w, function () { var n = view12(k, name), i = n.lastIndexOf('<g id="vname">'); $("dip").innerHTML = '<g class="pop">' + n.slice(i) + "</g>"; SFX.pop(); }); }
  // a street in a city in a state
  function nest(j, name) { var g = [[190, 176, 220, 74, "st"], [130, 110, 340, 156, "ci"], [70, 44, 460, 240, "sa"]][j], c = KC12[g[4]]; return '<rect x="' + g[0] + '" y="' + g[1] + '" width="' + g[2] + '" height="' + g[3] + '" rx="18" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/>' + tt9(name, 300, j ? g[1] + 46 : g[1] + 47, [28, 32, 38][j], c[2], 800); }
  function nestV(names, on) { show(svg(land12({ sky: 1, g: 250 }) + [2, 1, 0].map(function (j) { return '<g id="ns' + j + '"' + (on ? "" : ' style="visibility:hidden"') + ">" + nest(j, names[j]) + "</g>"; }).join("") + '<g id="dip"></g><g id="act"></g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false); }
  function nestOn(j) { vis("ns" + j, true); var e = $("ns" + j); e.innerHTML = '<g class="grw12" style="transform-box:fill-box;transform-origin:50% 50%">' + e.innerHTML + "</g>"; SFX.pop(); }

  // a rest: the child can stop here and go on another day
  function REST(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { show(svg(land12({ g: 170 }) + office12(170, 276, 1.15) + '<g id="trav">' + truck12("tk", 380, 296, 1.3) + prof(520, 316, 0.72) + '</g><g id="act">' + comma12("cs", 296, 238, 1.2, "z", "") + '</g><g id="ui"></g><g id="fx"></g>')); saveAt(scene + 1); SFX.chime(); var my = run; later(function () { if (my !== run || window.__key !== key) return; add('<g id="zz9">' + tt9("Z", 330, 206, 26, "#1D3F86", 800) + tt9("z", 350, 186, 20, "#1D3F86", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); setG("csb", com12(1.2)); SFX.beep(); return 700; } }];
  }
  // the words light up one by one while the voice reads them
  function wrap9(el) { Array.prototype.slice.call(el.childNodes).forEach(function (n) { if (n.nodeType === 1) return wrap9(n); if (n.nodeType !== 3) return; var f = document.createDocumentFragment(), re = /[A-Za-z0-9']+/g, t = n.nodeValue, m, at = 0, s; while ((m = re.exec(t))) { f.appendChild(document.createTextNode(t.slice(at, m.index))); s = document.createElement("span"); s.className = "cwT"; s.textContent = m[0]; f.appendChild(s); at = m.index + m[0].length; } f.appendChild(document.createTextNode(t.slice(at))); n.parentNode.replaceChild(f, n); }); }
  var LITK = "";
  player.addEventListener("ended", function () { LITK = ""; Array.prototype.forEach.call(enEl.querySelectorAll(".cwT.on"), function (e) { e.classList.remove("on"); }); });
  setInterval(function () { if (!LITK || paused || player.paused) return; var L = WB[LITK] || [], E = enEl.querySelectorAll(".cwT"), t = player.currentTime * 1000, i, n = -1; if (E.length !== L.length) return; for (i = 0; i < L.length; i++) if (L[i][1] <= t + 40) n = i; for (i = 0; i < E.length; i++) E[i].classList.toggle("on", i === n); }, 60);
