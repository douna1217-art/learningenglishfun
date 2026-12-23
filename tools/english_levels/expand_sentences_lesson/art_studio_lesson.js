  /* ===================== The Comic Studio lesson: stage, tasks and helpers (twins, monster, panels come from cs/studio.js) ===================== */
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
    if (q.at0) q.at = q.at0(); LM.sc = null;
    var my = run, busy = false, sv = $("sv"), T = window.__t = { kind: "car", ready: true, items: q.items, ans: q.ans, tap: !!q.tp, to: q.at };
    chEl.innerHTML = '<div class="taphint">👆 ' + (q.hint || (q.tp ? "Tap a car <small>点一节车</small>" : "Drag it to its place, or tap it <small>拖过去，也可以直接点</small>")) + "</div>";
    function put(e, x, y, ms) { e.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; e.style.transform = "translate(" + x + "px," + y + "px)"; }
    function choose(i, near) {
      var e = $(q.items[i]), good = i === q.ans; busy = true; T.ready = false; chEl.innerHTML = ""; e.classList.remove("wig9");
      if (!q.tp) { put(e, q.at[i][0], q.at[i][1], near ? 160 : 450); later(SFX.tap, near ? 150 : 430); if (q.shr) e.firstChild.classList.add("shr13"); }
      LM.it = e; LM.sc = /^k\d$/.test(q.items[i]) ? e : null;
      later(function () {
        if (good) { rm("arr9"); SFX.ding(); var ms = (q.good && q.good(i)) || 0; finish9(q, my, ms, cb); return; }
        SFX.buzz(); var mb = (q.bad && q.bad(i)) || 0; var no = q.nos ? q.nos[i] : q.no; caption(no[1], no[2]);
        wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; if (q.back) q.back(i); var z = $(q.items[i]); if (z) { z.firstChild.classList.remove("shr13"); if (!q.tp) put(z, 0, 0, 350); z.classList.add("offT"); } wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; chEl.innerHTML = '<div class="taphint">👆 ' + (q.hint2 || "Try again! <small>再试一次</small>") + "</div>"; }, 500); }); }, mb);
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
  function card13(k, a, b, zh) { var c = { on: ["#1F5FC4", "#DCE9FF"], st: ["#C2540A", "#FFF1E0"], no: ["#C23A6B", "#FFE0EA"], sa: ["#1F8F55", "#DFF5E7"] }[k]; return '<g class="pop"><rect x="110" y="92" width="380" height="156" rx="22" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="5"/>' + tt9(a, 300, 138, Math.min(34, 340 / (a.length * 0.52)), c[0], 800) + tt9(b, 300, 184, Math.min(30, 344 / (b.length * 0.52)), "#1E2A4A", 800) + tt9(zh, 300, 228, 21, "#4A5878") + "</g>"; }
  function bz(f, at, len, type, v) { var c = ac(); if (!c) return; var t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.01, v || 0.09, len); o.start(t); o.stop(t + len + 0.03); }
  SFX.burp2 = function () { [170, 130, 98, 84].forEach(function (f, i) { bz(f, i * 0.07, 0.12, "sawtooth", 0.13); }); };
  // the party song: our own little tune (three-beat, up and down the scale). [note, beats]
  var SONG13 = [[392, 1], [440, 1], [494, 1], [587, 2], [494, 1], [440, 1], [494, 1], [440, 1], [392, 3], [440, 1], [494, 1], [523, 1], [659, 2], [587, 1], [523, 1], [494, 1], [440, 1], [392, 3]];
  SFX.song = function () { var t = 0, b = 0.27; SONG13.forEach(function (n) { bz(n[0], t, n[1] * b * 0.9, "triangle", 0.2); bz(n[0] / 2, t, 0.16, "sine", 0.12); t += n[1] * b; }); return t * 1000; };
  var fig12 = pic9.fig12, back9 = pic9.back9;
  var F13 = { "the frog": "frog", "the dog": "dog", "the cat": "cat", "the duck": "duck", Mo: "mo" };
  function fg13(id, who, s) { return fig12(id, F13[who] || who, s); }

  /* ---------- the voices: what the twins hold is what we hear ---------- */
  var RATE13 = { mouse: 1.5, giant: 0.68, robot: 1 }, RB13 = {};
  var SAY9 = false; // true while the narrator talks
  function pitch13(keep) { player.preservesPitch = player.webkitPreservesPitch = player.mozPreservesPitch = keep; }
  // how long words a..b of a recorded sentence take, in the voice m
  function len13(key, a, b, m) { var W = WB[key] || [], n = W.length, t0 = W[a] ? Math.max(0, W[a][1] - 60) : 0, t1 = b >= n - 1 ? (DUR[key] || 3000) : W[b + 1][1] - 70; return { t0: t0, d: Math.max(300, t1 - t0), end: b < n - 1 ? t1 : 0, ms: Math.max(300, t1 - t0) / (RATE13[m] || 1) }; }
  // play them; returns how long it takes
  // (if the narrator is still talking, for example on a slow phone, wait for the last word first)
  function part13(key, a, b, m, who, n) {
    var my = run, L = len13(key, a, b, m), pend = player.onended; n = n || 0;
    if (SAY9 && n < 120) { holdUntil = Math.max(holdUntil, vnow() + L.ms + 1200); later(function () { part13(key, a, b, m, who, n + 1); }, 100); return L.ms + 350; }
    if (n) holdUntil = Math.max(holdUntil, vnow() + L.ms + 1000); if (SAY9 && pend) pend();
    var r = RATE13[m] || 1, done = false; player.onended = player.onerror = player.ontimeupdate = null; player.pause(); LITK = ""; who = who || "ac"; cls(who, "tlk13");
    function fin() { if (done) return; done = true; player.ontimeupdate = player.onloadedmetadata = null; if (window.__key === key13) { player.pause(); } cls(who, "tlk13", false); }
    var key13 = window.__key, c = ac(), base = player.defaultPlaybackRate || 1;
    if (m === "robot" && c && window.fetch) {
      var go = function (B) { if (my !== run) return; var s = c.createBufferSource(), g = c.createGain(), o = c.createOscillator(), k = c.createGain(), d = Math.min(L.d / 1000, B.duration - L.t0 / 1000); s.buffer = B; o.type = "square"; o.frequency.value = 62; g.gain.value = 0; o.connect(g.gain); s.connect(g); g.connect(c.destination); k.gain.value = 0.45; s.connect(k); k.connect(c.destination); o.start(); s.start(0, L.t0 / 1000, d); o.stop(c.currentTime + d + 0.05); };
      if (RB13[key]) go(RB13[key]); else fetch(AUDIO[key]).then(function (x) { return x.arrayBuffer(); }).then(function (x) { return new Promise(function (y, z) { c.decodeAudioData(x, y, z); }); }).then(function (B) { RB13[key] = B; go(B); }, function () {});
    } else {
      player.src = AUDIO[key] || ""; pitch13(!m || m === "robot");
      player.onloadedmetadata = function () { try { if (L.t0 > 20) player.currentTime = L.t0 / 1000; } catch (e) {} player.playbackRate = r * base; };
      if (L.end) player.ontimeupdate = function () { if (player.currentTime * 1000 > L.end) fin(); };
      var p = player.play(); if (p && p.catch) p.catch(function () {});
    }
    later(fin, L.ms + 120); return L.ms + 350;
  }

  /* ---------- a sentence on the paper strip ----------
     o: tw ("lr" both twins, "l", ""), no: [words shown without their mark], slot: a mark is missing after this word, box: this word is missing, gaps: round spots, wide (for the band) */
  var AA, EE, FS, GS, VN = 5, OO;
  function el13(id) { for (var i = 0; i < EE.length; i++) if (EE[i].id === id) return EE[i]; return null; }
  function list13(A, o) {
    var a = [], tw = o.tw == null ? "lr" : o.tw, no = o.no || [], n = 0;
    A.ws.forEach(function (w, i) {
      var last = i === A.ws.length - 1;
      if (i === A.s0 && tw.indexOf("l") >= 0) a.push({ k: "q", s: "l", id: "tl" });
      if (o.box === i) a.push({ k: "b", id: "bx", wd: o.bw || 3.4 }); else a.push({ k: "t", id: "w" + i, i: i, t: w.t + (o.slot === i || no.indexOf(i) >= 0 ? "" : w.a) });
      if (o.slot === i) a.push({ k: "c", id: "sl", g: 3 });
      if (o.gaps && !last) a.push({ k: "g", n: n++, i: i, inn: i === A.s1 && tw.indexOf("r") >= 0 });
      if (i === A.s1 && tw.indexOf("r") >= 0) { a.push({ k: "q", s: "r", id: "tr", g: o.gaps ? null : 3 }); if (o.gaps && !last) a.push({ k: "g", n: n++, i: i, out: true }); }
    });
    return a;
  }
  function lay13(els, y, maxW, fs, gap) {
    function W(e) { return e.k === "t" ? wid13(e.t, fs) + 4 : e.k === "q" ? fs * 1.15 : e.k === "c" ? fs * 1.2 : e.k === "g" ? 21 : e.wd * fs; }
    for (;;) { var t = 0; els.forEach(function (e, i) { e.w = W(e); if (i) { e.gg = e.g != null ? e.g : els[i - 1].k === "q" && els[i - 1].s === "l" ? 3 : gap; t += e.gg; } t += e.w; }); if (t <= maxW) break; fs *= 0.97; }
    var x = 300 - t / 2; els.forEach(function (e, i) { if (i) x += e.gg; e.x = x + e.w / 2; e.y = y; e.l = x; e.r = x + e.w; x += e.w; }); return fs;
  }
  function draw13(e, col) {
    if (e.k === "t") return txt13(e.id, e.t, e, FS, col);
    if (e.k === "q") return twinAt13(e.id, e.s, e.x, e.y - 6, FS / 32);
    if (e.k === "c") return '<rect id="' + e.id + '" x="' + e.l + '" y="' + (e.y - FS * 0.7) + '" width="' + e.w + '" height="' + FS * 1.4 + '" rx="8" fill="#EAF1FB" stroke="#5B6B86" stroke-width="3"/>';
    if (e.k === "b") return '<rect id="' + e.id + '" x="' + e.l + '" y="' + (e.y - FS * 0.75) + '" width="' + e.w + '" height="' + FS * 1.5 + '" rx="9" fill="#EAF1FB" stroke="#5B6B86" stroke-width="3"/>';
    return '<g id="g' + e.n + '" class="grabT" transform="translate(' + e.x.toFixed(1) + " " + e.y + ')"><rect x="-17" y="-36" width="34" height="76" fill="#fff" fill-opacity="0"/><circle cy="9" r="8.5" fill="#fff" stroke="#8A97AD" stroke-width="3.2"/></g>';
  }
  // the band runs from word a to word b (and holds the twins)
  function bandE(a, b) { var A = el13("w" + a) || el13("bx"), B = el13("w" + b) || el13("bx"), l = A.l, r = B.r, tl = el13("tl"), tr = el13("tr"); if (tl) l = tl.l + 2; if (tr) r = tr.r - 2; return '<rect class="bnd13" x="' + (l - 6) + '" y="' + (A.y - FS * 0.86) + '" width="' + (r - l + 12) + '" height="' + FS * 1.72 + '" rx="' + FS * 0.5 + '" fill="#FFE68A" stroke="#F2A81D" stroke-width="3"/>'; }
  function hold13() { setG("bdg", bandE(AA.s0, AA.s1)); }
  function tint13(ks, col) { EE.forEach(function (e) { if (e.k === "t" && AA.ws[e.i].k === ks) setG(e.id + "b", tt9(e.t, 0, FS * 0.35, FS.toFixed(1), col, 700)); }); }
  // draw the whole sentence again, finished: every mark in its place
  function full13(anim) { EE = list13(AA, {}); FS = lay13(EE, 54, 552, 33, 15); setG("sen", '<g id="bdg"></g><g class="' + (anim || "") + '">' + EE.map(function (e) { return draw13(e); }).join("") + "</g>"); hold13(); tint13("tg", "#1F5FC4"); }
  // one letter or mark of a word is the star: a yellow spot under it
  function spot13(e, dx) { var x = dx == null ? e.x : dx; return '<g id="arr9">' + arrowDn(x, e.y + 74).replace("<g transform", '<g transform') + "</g>"; }
  function arrUp(x, y) { return '<g transform="translate(' + x + " " + y + ') rotate(180)"><g class="bncT"><path d="M-9 -30 H9 V-8 H22 L0 16 L-22 -8 H-9Z" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/></g></g>'; }

  /* ---------- the stage: strip on top, one comic panel, the monster on the left, Bolt on the right ---------- */
  var DD = {};
  function stage13(d, o) {
    LM.sc = null; OO = o = o || {}; AA = dlg13(d); EE = list13(AA, o); FS = lay13(EE, 54, o.gaps ? 566 : o.wide ? 492 : 552, 33, o.gaps ? 5 : o.wide ? 34 : 15);
    GS = EE.filter(function (e) { return e.k === "g"; });
    var pr = PR13[d.pr] || {}; 
    show(svg(page13(o.pg || [["#7DD3F5", "#5CC3EC", "#A6E3FA"], ["#FFE08A", "#FFD36B", "#FFF0BF"], ["#C9B6F5", "#B9A2F0", "#DDD0FB"], ["#A8E6B8", "#93DBA6", "#CDF3D6"]][scene % 4]) + (o.nos ? "" : strip13(10, 88)) + '<g id="sen"><g id="bdg"></g>' + (o.nos ? "" : EE.map(function (e) { return draw13(e); }).join("")) + "</g>" +
      panel13("pn", 120, 110, 360, 208, d.pl || "park", '<g transform="translate(212 300) scale(1.25)">' + (pr.b || "") + '</g><g transform="translate(352 300)"><g id="ac" class="mv"><g>' + fg13("ac1", d.who, 1.42) + '</g></g><g transform="scale(1.42)">' + (pr.f || "") + "</g></g>") +
      '<g id="act"></g>' + gulp13("gl", 60, 318, 0.86, { n: VN, open: o.open }) + (o.noP ? "" : prof(553, 322, 0.5)) + '<g id="hmg"></g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  function burp13(tx, ty) { SFX.burp2(); var b = $("glb"); if (b) { b.classList.remove("brp13"); void b.getBoundingClientRect(); b.classList.add("brp13"); b.innerHTML = gulp13("zz", 0, 0, 0.86, { n: VN = Math.max(NV13[scene + 1], VN - 1), open: 1 }).replace(/^<g[^>]*><g[^>]*>/, "").replace(/<\/g><\/g>$/, ""); } $("fx").insertAdjacentHTML("beforeend", '<g id="vo13" class="mv" style="transform:translate(70px,250px)">' + tt9("♫", 0, 0, 46, "#E5533D", 800) + "</g>"); later(function () { moveTo("vo13", tx || 352, ty || 200, 0, 600); }, 60); later(function () { rm("vo13"); sparkle(tx || 352, ty || 200, true); SFX.chime(); }, 680); }
  // notes left in the belly when a scene starts
  var NV13 = [5, 4, 4, 3, 2, 2, 1, 0];

  /* ---------- the pictures beside the speaker: b = behind on the left, f = on the speaker ---------- */
  var tbl13 = '<path d="M-34 -30 H34 M-26 -30 V0 M26 -30 V0" stroke="#8A5A20" stroke-width="7" stroke-linecap="round" fill="none"/>';
  function mv13(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + h + "</g>"; }
  function cake13(n) { var h = '<rect x="-28" y="-30" width="56" height="30" rx="5" fill="#FF9BB3" stroke="#A81F52" stroke-width="3"/><path d="M-28 -20 q7 9 14 0 t14 0 t14 0 t14 0 V-30 H-28Z" fill="#fff" stroke="#A81F52" stroke-width="2"/>', i; for (i = 0; i < n; i++) { var x = (i - (n - 1) / 2) * 14; h += '<rect x="' + (x - 2.5) + '" y="-46" width="5" height="16" fill="#7DBDF5"/><path class="flt13" d="M' + x + " -60 q6 8 0 13 q-6 -5 0 -13Z" + '" fill="#FFB020"/>'; } return h; }
  function ball9(x, y, c) { return '<g class="flt13"><path d="M' + x + " " + (y + 26) + " Q" + (x + 6) + " " + (y + 50) + " " + x + " " + (y + 70) + '" stroke="#5B6B86" stroke-width="2.5" fill="none"/><ellipse cx="' + x + '" cy="' + y + '" rx="21" ry="26" fill="' + c + '" stroke="#1E2A4A" stroke-width="3"/><path d="M' + (x - 9) + " " + (y - 10) + ' q3 -7 9 -8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>'; }
  function note13(l) { return l.map(function (p) { return '<g class="flt13">' + tt9(p[2] || "♪", p[0], p[1], p[3] || 30, p[4] || "#6C4BD8", 800) + "</g>"; }).join(""); }
  var PR13 = {
    cake: { b: tbl13 + mv13(0, -34, 1, cake13(3)) },
    red: { b: ball9(0, -82, "#E5533D") },
    lights: { b: '<path d="M-60 0 V-84 M64 0 V-84" stroke="#8A5A20" stroke-width="6" stroke-linecap="round"/><path d="M-60 -80 Q2 -30 64 -80" stroke="#fff" stroke-width="3" fill="none"/>' + [[-44, -69, "#FFD84D"], [-22, -58, "#F2558A"], [2, -54, "#4FA3E8"], [26, -58, "#2FB36B"], [48, -69, "#FF8A3C"]].map(function (p) { return '<circle class="flt13" cx="' + p[0] + '" cy="' + (p[1] + 8) + '" r="9" fill="' + p[2] + '" stroke="#1E2A4A" stroke-width="2.5"/>'; }).join("") },
    gift: { b: parcel12("pg1", 0, 0, 0.9, { col: "#7DBDF5", wrap: "stars" }) },
    big: { b: parcel12("pg2", 4, 0, 1.45, { col: "#FF9BB3", wrap: "dots" }) },
    plate: { b: tbl13 + mv13(0, -35, 1, '<ellipse rx="27" ry="8" fill="#fff" stroke="#5B6B86" stroke-width="3"/><ellipse rx="15" ry="4" fill="#E9EFF7"/>') },
    wet: { b: '<ellipse cx="6" cy="-2" rx="44" ry="9" fill="#6DB8F0" stroke="#2F6FD6" stroke-width="3"/>', f: '<ellipse cy="3" rx="34" ry="6" fill="#6DB8F0" stroke="#2F6FD6" stroke-width="2.5"/>' + [[-26, -12], [26, -14], [-30, -28]].map(function (p) { return '<path class="flt13" d="M' + p[0] + " " + p[1] + 'q6 8 0 11 q-6 -3 0 -11Z" fill="#4FA3E8"/>'; }).join("") },
    star: { b: '<path d="M0 -180 V-112" stroke="#5B6B86" stroke-width="3"/>' + mv13(0, -92, 1.6, star5(17)) },
    sock: { b: '<path d="M-10 -52 H14 V-24 Q30 -18 28 -8 Q26 0 10 0 H-4 Q-14 -2 -12 -16Z" fill="#F2558A" stroke="#A81F52" stroke-width="3.5" stroke-linejoin="round"/><path d="M-10 -44 H14 M-11 -34 H14" stroke="#fff" stroke-width="4"/>' },
    loud: { b: '<rect x="-30" y="-62" width="60" height="62" rx="7" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/><circle cy="-24" r="17" fill="#8FA3C0" stroke="#1E2A4A" stroke-width="3"/><circle cy="-24" r="6" fill="#1E2A4A"/><circle cy="-50" r="6" fill="#8FA3C0"/>' + note13([[-36, -76, "♫", 36, "#E5533D"], [4, -92, "♪", 42], [40, -74, "♫", 34, "#1F8F55"]]) },
    clock: { b: mv13(0, -92, 1, '<circle r="29" fill="#fff" stroke="#6C4BD8" stroke-width="6"/><path d="M0 0 V-18 M0 0 H13" stroke="#1E2A4A" stroke-width="4.5" stroke-linecap="round"/>') + note13([[40, -56, "♫", 30, "#E5533D"], [-40, -40, "♪", 30]]) },
    boots: { b: '<path d="M-34 -44 H-12 V-16 Q2 -14 2 0 H-34Z M8 -44 H30 V-16 Q44 -14 44 0 H8Z" fill="#FFC93C" stroke="#C97A00" stroke-width="3.5" stroke-linejoin="round"/>' + mv13(44, -52, 0.5, star5(15)) + mv13(-42, -56, 0.5, star5(15)) },
    dance: { b: note13([[-34, -60, "♫", 38, "#E5533D"], [4, -96, "♪", 40], [34, -54, "♫", 34, "#1F8F55"]]) },
    juice: { b: tbl13 + mv13(0, -34, 1, '<path d="M-14 -44 H14 L10 0 H-10Z" fill="#FFB020" stroke="#C97A00" stroke-width="3.5" stroke-linejoin="round"/><path d="M4 -40 L14 -66" stroke="#E5533D" stroke-width="5" stroke-linecap="round"/><rect x="-8" y="-34" width="11" height="11" rx="2" fill="#DDF3FF" stroke="#7DBDF2" stroke-width="2"/>') + tt9("❄", -36, -64, 24, "#2F6FD6", 700) },
    candle: { b: tbl13 + mv13(0, -34, 1.2, cake13(3)) + '<path d="M-26 -118 q-7 -8 0 -16 q7 -8 0 -16 M24 -118 q-7 -8 0 -16 q7 -8 0 -16" stroke="#E5533D" stroke-width="4" fill="none" stroke-linecap="round"/>' },
    drum: { b: '<path d="M-32 -40 V-8 Q0 8 32 -8 V-40Z" fill="#E5533D" stroke="#7A1F2C" stroke-width="3.5"/><ellipse cy="-40" rx="32" ry="10" fill="#FFF9E6" stroke="#7A1F2C" stroke-width="3.5"/><path d="M-30 -34 L-16 -4 L0 -30 L16 -4 L30 -34" stroke="#FFD84D" stroke-width="3" fill="none"/><path d="M-14 -44 L-40 -74 M12 -44 L38 -74" stroke="#8A5A20" stroke-width="5" stroke-linecap="round"/>' },
    door: { b: '<rect x="-29" y="-110" width="62" height="110" fill="#FFF1C7" stroke="#5B3A1E" stroke-width="5"/><path d="M-29 -110 L-54 -98 V8 L-29 0Z" fill="#A86F36" stroke="#5B3A1E" stroke-width="4" stroke-linejoin="round"/><circle cx="-47" cy="-46" r="4" fill="#FFD84D"/>' },
    bike: { b: '<circle cx="-26" cy="-18" r="17" fill="none" stroke="#1E2A4A" stroke-width="5"/><circle cx="30" cy="-18" r="17" fill="none" stroke="#1E2A4A" stroke-width="5"/><path d="M-26 -18 L-10 -48 H20 L2 -18 H-26 M-10 -48 L2 -18 M30 -18 L18 -58 H28 M-16 -54 H-2" stroke="#E5533D" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
    snack: { b: '<path d="M-28 -22 H28 L20 0 H-20Z" fill="#7DBDF5" stroke="#1D3F86" stroke-width="3.5" stroke-linejoin="round"/><circle cx="-14" cy="-26" r="8" fill="#C98F4B" stroke="#8A5A20" stroke-width="2.5"/><circle cx="2" cy="-30" r="8" fill="#C98F4B" stroke="#8A5A20" stroke-width="2.5"/><circle cx="16" cy="-26" r="8" fill="#C98F4B" stroke="#8A5A20" stroke-width="2.5"/>' },
    quest: { b: '<path d="M0 0 V-62" stroke="#8A5A20" stroke-width="6"/><path d="M-40 -92 H28 L42 -76 L28 -60 H-40Z" fill="#FFE68A" stroke="#8A5A20" stroke-width="3.5" stroke-linejoin="round"/>' + tt9("?", -4, -66, 28, "#1E2A4A", 800) },
    huge: { b: mv13(0, 0, 2.1, cake13(3)) },
    forme: { b: parcel12("pg3", 0, 0, 0.95, { col: "#2FB36B", wrap: "stripes" }) + tt9("?", 0, -84, 34, "#E5533D", 800) },
    king: { f: '<path d="M-21 -78 L-25 -103 L-11 -91 L0 -108 L11 -91 L25 -103 L21 -78Z" fill="#FFD84D" stroke="#C97A00" stroke-width="3" stroke-linejoin="round"/>' },
    stars: { b: "" },
    help: { b: tbl13 + mv13(0, -34, 1, '<path d="M-24 -6 H24" stroke="#C9D2DE" stroke-width="7" stroke-linecap="round"/><path d="M-20 -14 H20 M-16 -21 H16" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-20 -14 H20 M-16 -21 H16" stroke="#7DBDF5" stroke-width="2"/>') },
    bencake: { b: tbl13 + mv13(0, -34, 1.15, cake13(3)) + '<rect x="-24" y="-24" width="48" height="19" rx="5" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>' + tt9("BEN", 0, -9, 15, "#1E2A4A", 800) },
    mic: { b: mic13(18, 0, 1.15) }
  };

  /* ---------- tap one thing ---------- q = { act9:"pull", sel:id, ok, doit, hint } */
  function pullTask(q, cb) {
    var my = run, done = false, r = $(q.sel); r.classList.add("grabT");
    chEl.innerHTML = '<div class="taphint">👆 ' + q.hint + "</div>";
    window.__t = { kind: "pull", ready: true, sel: "#" + q.sel };
    r.addEventListener("pointerdown", function (e) { if (done || paused || my !== run) return; e.preventDefault(); done = true; window.__t.ready = false; r.classList.remove("grabT"); chEl.innerHTML = ""; finish9(q, my, (q.doit && q.doit()) || 0, cb); });
  }
  /* ---------- put Comma (or a twin) on a round spot: drag, or tap a spot ---------- q = { act9:"gap", need:index in GS, why(e) → [key, en, zh], on() → ms, ok, hint } */
  var HM = [545, 158];
  function mover13(m) { return OO.mover === "r" ? twin13("r", 1.25, m) : com12(1.25, m); }
  function homeM() { setG("hmg", '<g id="cmd" class="mvT wig9" style="transform:translate(0px,0px)"><g><circle cx="' + HM[0] + '" cy="' + HM[1] + '" r="38" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><g class="mv" id="cmh" style="transform:translate(' + HM[0] + "px," + (HM[1] - 5) + 'px)"><g id="cmhb">' + mover13("") + "</g></g></g></g>"); }
  function cmdTo(dx, dy, ms, ease) { var e = $("cmd"); if (!e) return; e.style.transition = ms ? "transform " + ms + "ms " + (ease || "ease-out") : "none"; e.style.transform = "translate(" + dx + "px," + dy + "px)"; }
  function boing(dx, dy) { SFX.boing(); setG("cmhb", mover13("o")); var b = $("cmhb"); if (b) b.classList.add("spn12"); cmdTo(dx + 6, dy + 60, 260); later(function () { cmdTo(0, 0, 520, "ease-in"); }, 280); later(function () { setG("cmhb", mover13("")); if (b) b.classList.remove("spn12"); }, 900); }
  function gapTask(q, cb) {
    var my = run, busy = false, off = {}, ids = GS.map(function (e) { return e.n; }), T = window.__t = { kind: "gap", ready: true, ids: ids, need: [q.need()] }, nd = T.need[0];
    function hint(again) { chEl.innerHTML = '<div class="taphint">👆 ' + (again ? "Try again! <small>再试一次</small>" : q.hint) + "</div>"; }
    hint();
    function to(i) { return [GS[i].x - HM[0], GS[i].y + 10 - HM[1]]; }
    function put(i, near) {
      busy = true; T.ready = false; var e = $("cmd"); e.classList.remove("wig9"); e.querySelector("circle").setAttribute("visibility", "hidden"); chEl.innerHTML = ""; var p = to(i); cmdTo(p[0], p[1], near ? 140 : 420);
      later(function () {
        if (i === nd) { setG("hmg", ""); SFX.ding(); full13("grw12a"); sparkle(300, 60, true); finish9(q, my, q.on() + 200, cb); return; }
        var no = q.why(GS[i]); SFX.buzz(); later(function () { boing(p[0], p[1]); }, 450);
        later(function () { e.querySelector("circle").removeAttribute("visibility"); caption(no[1], no[2]); say(no[0], function () { if (my !== run) return; off[i] = 1; $("g" + i).classList.add("offT"); caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; e.classList.add("wig9"); hint(true); }); }, 1300);
      }, near ? 170 : 440);
    }
    ids.forEach(function (i) { $("g" + i).addEventListener("pointerdown", function (ev) { if (busy || paused || off[i] || my !== run) return; ev.preventDefault(); put(i, false); }); });
    var e = $("cmd"); e.classList.add("grabT");
    drag13(e, function () { return !(busy || paused || my !== run); }, function (dx, dy) { cmdTo(dx, dy, 0); }, function (dx, dy) {
      if (my !== run || busy) return; var best = -1, bd = 55;
      ids.forEach(function (i) { if (off[i]) return; var p = to(i), d = Math.sqrt((dx - p[0]) * (dx - p[0]) + (dy - p[1]) * (dy - p[1])); if (d < bd) { bd = d; best = i; } });
      if (best >= 0) put(best, true); else { cmdTo(0, 0, 300); SFX.whoosh(); e.classList.add("wig9"); }
    });
  }
  function drag13(e, ok, mvf, upf) {
    e.addEventListener("pointerdown", function (ev) {
      if (!ok()) return; ev.preventDefault(); e.classList.remove("wig9"); var k = 600 / $("sv").getBoundingClientRect().width, sx = ev.clientX, sy = ev.clientY, dx = 0, dy = 0;
      function mv(m) { dx = (m.clientX - sx) * k; dy = (m.clientY - sy) * k; mvf(dx, dy); }
      function up() { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up); upf(dx, dy); }
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  /* ---------- stretch the band: drag the twins (or tap a word), then press Listen ---------- q = { act9:"band", a, b, voc, ok } */
  var NB13 = { more: ["nM", "Oops! That is too much. Hold only the words that somebody says. Try again!", "哎呀！抱得太多了。只抱住说出来的话。再试一次！"], less: ["nL", "Some spoken words are still outside. Try again!", "还有说出来的话在外面。再试一次！"], both: ["nB", "Hold all the spoken words, and only the spoken words. Try again!", "把说出来的话全抱住，别的都不要。再试一次！"] };
  function bandTask(q, cb) {
    var my = run, busy = false, a = q.a, b = q.b, n = AA.ws.length, T = window.__t = { kind: "band", ready: true, a: a, b: b, want: [AA.s0, AA.s1], n: n };
    function lx(i) { return el13("w" + i).l - 17; } function rx(i) { return el13("w" + i).r + 17; }
    function put(ms) { setG("bdg", bandE(a, b)); ["l", "r"].forEach(function (s) { var e = $("t" + s); e.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; e.style.transform = "translate(" + (s === "l" ? lx(a) : rx(b)) + "px,48px)"; }); T.a = a; T.b = b; }
    $("sen").insertAdjacentHTML("beforeend", twinAt13("tl", "l", lx(a), 48, FS / 30, "grabT") + twinAt13("tr", "r", rx(b), 48, FS / 30, "grabT")); put(0);
    $("sen").insertAdjacentHTML("afterbegin", ""); EE.forEach(function (e) { $(e.id).insertAdjacentHTML("beforeend", '<rect x="' + (-e.w / 2 - 6) + '" y="-34" width="' + (e.w + 12) + '" height="66" fill="#fff" fill-opacity="0"/>'); $(e.id).classList.add("grabT"); $(e.id).addEventListener("pointerdown", function (ev) { if (busy || paused || my !== run) return; ev.preventDefault(); var i = e.i; if (i < a) a = i; else if (i > b) b = i; else if (i - a < b - i) a = i; else b = i; SFX.tap(); put(180); }); });
    setG("hmg", '<g id="hear" class="grabT"><g class="wig9"><g><circle cx="' + HM[0] + '" cy="' + HM[1] + '" r="38" fill="#2FB36B" stroke="#176B3E" stroke-width="5"/><path d="M' + (HM[0] - 11) + " " + (HM[1] - 25) + " V" + (HM[1] + 7) + " L" + (HM[0] + 19) + " " + (HM[1] - 9) + 'Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>' + tt9("Listen", HM[0], HM[1] + 25, 15, "#fff", 800) + "</g></g></g>");
    function hint(again) { chEl.innerHTML = '<div class="taphint">👆 ' + (again ? "Try again! <small>再试一次</small>" : "Pull the twins. Then tap Listen! <small>拉动双胞胎，再点 Listen</small>") + "</div>"; }
    hint();
    ["l", "r"].forEach(function (s) {
      var x0 = 0; drag13($("t" + s), function () { if (busy || paused || my !== run) return false; x0 = s === "l" ? lx(a) : rx(b); return true; }, function (dx) {
        var x = x0 + dx, e = $("t" + s), i, best = 0, bd = 1e9; for (i = s === "l" ? 0 : a; i < (s === "l" ? b + 1 : n); i++) { var d = Math.abs(x - (s === "l" ? lx(i) : rx(i))); if (d < bd) { bd = d; best = i; } }
        if (s === "l") { if (best !== a) SFX.tick(); a = best; } else { if (best !== b) SFX.tick(); b = best; } setG("bdg", bandE(a, b)); e.style.transition = "none"; e.style.transform = "translate(" + x + "px,48px)"; T.a = a; T.b = b;
      }, function () { put(150); SFX.boing(); });
    });
    $("hear").addEventListener("pointerdown", function (ev) {
      if (busy || paused || my !== run) return; ev.preventDefault(); busy = true; T.ready = false; chEl.innerHTML = ""; SFX.click(); var ok = a === AA.s0 && b === AA.s1, ms = part13(q.voc, a, b, "");
      if (ok) { setG("hmg", ""); later(function () { SFX.ding(); full13(); }, ms - 150); finish9(q, my, ms + 250, cb); return; }
      later(function () { SFX.buzz(); var no = NB13[a <= AA.s0 && b >= AA.s1 ? "more" : a >= AA.s0 && b <= AA.s1 ? "less" : "both"]; caption(no[1], no[2]); say(no[0], function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; hint(true); }); }, ms);
    });
  }
  /* ---------- the voice dial: tap a face, hear the same words in that voice ---------- */
  function dialTask13(q, cb) {
    var my = run, busy = false, x = 522, y = 262; setG("hmg", '<g class="pop">' + dial13("dl", x, y, 1, "") + ["mouse", "giant", "robot"].map(function (k, i) { return '<rect id="dk' + i + '" class="grabT" x="' + (x + (i * 44 - 66)) + '" y="' + (y - 76) + '" width="44" height="112" fill="#fff" fill-opacity="0"/>'; }).join("") + "</g>");
    chEl.innerHTML = '<div class="taphint">👆 Tap a face on the dial <small>点转盘上的一张脸</small></div>'; window.__t = { kind: "dial", ready: true };
    ["mouse", "giant", "robot"].forEach(function (k, i) { $("dk" + i).addEventListener("pointerdown", function (ev) { if (busy || paused || my !== run) return; ev.preventDefault(); busy = true; window.__t.ready = false; chEl.innerHTML = ""; SFX.click(); var o = $("dl").parentNode; $("dl").querySelector(".ndl13").style.transform = "rotate(" + VO13[k][2] + "deg)"; later(function () { var e = $("ac").firstChild; e.style.transition = "transform .4s"; e.style.transform = k === "mouse" ? "scale(.6)" : k === "giant" ? "scale(1.3)" : ""; if (k === "robot") $("ac").classList.add("rbt13"); wait(function () { if (my === run) cb(); }, part13(q.voc, AA.s0, AA.s1, k) + 900); }, 400); }); });
  }
  function act9Task(q, cb) { return q.act9 === "pull" ? pullTask(q, cb) : q.act9 === "gap" ? gapTask(q, cb) : q.act9 === "band" ? bandTask(q, cb) : q.act9 === "dial" ? dialTask13(q, cb) : carTask(q, cb); }

  // a rest: the child can stop here and go on another day
  function REST(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { show(svg(page13(["#C9B6F5", "#B9A2F0", "#DDD0FB"]) + '<ellipse cx="236" cy="296" rx="176" ry="20" fill="#7DBDF2" stroke="#2F6FD6" stroke-width="4"/>' + gulp13("gl", 110, 296, 1.1, { n: VN }) + twinAt13("cs", "l", 250, 236, 2.4, "", "z") + twinAt13("ct", "r", 350, 236, 2.4, "", "z") + prof(500, 318, 0.9) + '<g id="act"></g><g id="ui"></g><g id="fx"></g>')); saveAt(scene + 1); SFX.chime(); var my = run; later(function () { if (my !== run || window.__key !== key) return; add('<g id="zz9">' + tt9("Z", 312, 160, 32, "#4B2C9A", 800) + tt9("z", 340, 130, 25, "#4B2C9A", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); setG("csb", twin13("l", 2.4)); setG("ctb", twin13("r", 2.4)); SFX.chime(); return 700; } }];
  }
  // the words light up one by one while the voice reads them
  function wrap9(el) { Array.prototype.slice.call(el.childNodes).forEach(function (n) { if (n.nodeType === 1) return wrap9(n); if (n.nodeType !== 3) return; var f = document.createDocumentFragment(), re = /[A-Za-z0-9']+/g, t = n.nodeValue, m, at = 0, s; while ((m = re.exec(t))) { f.appendChild(document.createTextNode(t.slice(at, m.index))); s = document.createElement("span"); s.className = "cwT"; s.textContent = m[0]; f.appendChild(s); at = m.index + m[0].length; } f.appendChild(document.createTextNode(t.slice(at))); n.parentNode.replaceChild(f, n); }); }
  var LITK = "", LM = { k: "", c: "", on: null, sc: null, it: null };
  player.addEventListener("ended", function () { LITK = ""; Array.prototype.forEach.call(enEl.querySelectorAll(".cwT.on"), function (e) { e.classList.remove("on"); }); });
  setInterval(function () { if (LM.c && LITK && LITK !== LM.k) { lampsOff13(); LM.k = LM.c = ""; LM.on = null; } if (!LITK || paused || player.paused) return; var L = WB[LITK] || [], E = enEl.querySelectorAll(".cwT"), t = player.currentTime * 1000, i, n = -1; if (E.length !== L.length) return; for (i = 0; i < L.length; i++) if (L[i][1] <= t + 40) n = i; for (i = 0; i < E.length; i++) E[i].classList.toggle("on", i === n); lamps13(LITK, L, n); }, 60);
  /* ---------- the voice says "comma", "period", "question mark" ...: that mark lights up in the sentence, until the next one or the end of the line ---------- */
  // which mark does word n name? "no comma" and "not a period" light nothing
  function name13(L, n) {
    function w(i) { return L[i] ? L[i][0].toLowerCase().replace(/[^a-z]/g, "") : ""; }
    if (w(n - 1) === "no" || w(n - 2) === "not") return "";
    var x = w(n); return x === "comma" ? "," : x === "period" ? "." : x === "question" && w(n + 1) === "mark" ? "?" : x === "exclamation" ? "!" : x === "capital" ? "A" : x === "twins" || x === "quotation" ? "q" : "";
  }
  function lamps13(key, L, n) {
    if (key !== LM.k) { lampsOff13(); LM.k = key; LM.c = ""; LM.on = null; }
    var i, c = ""; for (i = 0; i <= n; i++) c = name13(L, i) || c; if (!c) return;
    if (c !== LM.c) { lampsOff13(); LM.c = c; LM.on = null; }
    if (LM.on && document.body.contains(LM.on)) return; LM.on = find13(key, c);
  }
  player.addEventListener("ended", function () { var k = LM.k; if (LM.c) later(function () { if (LM.k === k) { lampsOff13(); LM.k = ""; } }, 700); });
  function find13(key, c) {
    var po = document.querySelectorAll(".prow.lit"), row = po[po.length - 1], e, T, i, j, t, s;
    if (row) { // the map: the example of this row
      if (c === "q") { e = row.querySelector(".ptr"); e.classList.add("lmpT13"); return e; }
      T = row.querySelectorAll(".tk b, .mk13"); for (i = 0; i < T.length; i++) if (T[i].textContent === (c === "A" ? "I" : c)) { T[i].classList.add(T[i].classList.contains("mk13") ? "lmpT13" : "lmpH13"); return T[i]; } return null;
    }
    if (key === "fq4no") { t = LM.it && LM.it.querySelector("text"); return t && lampAt13(t, 0); } // the word that was tapped
    if (c === "q" && $("tlb") && !LM.sc) { ["tlb", "trb"].forEach(function (d) { var b = $(d); if (!b) return; b.classList.add("lmpT13"); b.insertAdjacentHTML("afterbegin", '<g class="lamp13"><circle cy="6" r="' + (FS * 0.72).toFixed(1) + '" fill="#FFEB3B" stroke="#E5533D" stroke-width="3.5"/></g>'); }); return $("tlb"); }
    if (LM.sc && !document.body.contains(LM.sc)) LM.sc = null;
    if (c === "A" && !LM.sc && $("sen")) { e = $("w" + AA.s0 + "b"); t = e && e.querySelector("text"); return t && lampAt13(t, 0); }
    T = (LM.sc || $("sen") || $("act") || document.createElement("i")).querySelectorAll("text"); T = Array.prototype.filter.call(T, function (z) { return !z.closest || !z.closest(".lamp13"); });
    if (c === "." && key !== "eq3no0") { for (j = T.length - 1; j >= 0; j--) { s = T[j].textContent; i = s.lastIndexOf("."); if (i >= 0) return lampAt13(T[j], i); } return null; }
    for (j = 0; j < T.length; j++) { s = T[j].textContent; if (c === "A") { i = s.indexOf("“") + 1; if (!i && T.length > 1) continue; return lampAt13(T[j], i); } i = s.indexOf(c === "q" ? "“" : c); if (i >= 0) { if (c === "q" && s.indexOf("”") > 0) lamp13(T[j], s.indexOf("”")); return lampAt13(T[j], i); } }
    return null;
  }
  function lampAt13(t, i) { var r = lamp13(t, i); return r && r[1]; }
