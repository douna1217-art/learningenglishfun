  /* ===================== The Sentence Train lesson: stage, tasks and helpers (shared trains come from st/train.js) ===================== */
  GY = 246;
  function plain(t) { return t.replace(/<[^>]+>/g, ""); }
  function board(on) { var b = $("board"); if (b) b.innerHTML = ""; document.body.classList.toggle("withBoard", !!on); }
  function saveAt(n) { try { if (n) localStorage.setItem("lef-lesson-" + LEVEL_ID, n); else localStorage.removeItem("lef-lesson-" + LEVEL_ID); } catch (e) {} }
  function savedAt() { try { return +localStorage.getItem("lef-lesson-" + LEVEL_ID) || 0; } catch (e) { return 0; } }
  function hold9(ms) { later(function () { holdUntil = vnow() + ms; }, 0); }
  SFX.tune = function () { var c = ac(); if (!c) return; [523, 659, 784, 659, 784, 1047].forEach(function (f, i) { var t = c.currentTime + i * 0.17, o = c.createOscillator(), g = c.createGain(); o.type = "triangle"; o.frequency.value = f; o.connect(g); g.connect(c.destination); env(c, g, t, 0.02, 0.35, 0.2); o.start(t); o.stop(t + 0.26); }); };
  SFX.toot = function () { var c = ac(); if (!c) return; [0, 0.3].forEach(function (d, i) { var t = c.currentTime + d, L = i ? 0.55 : 0.18, g = c.createGain(), n = noise(c, L + 0.1), f = c.createBiquadFilter(), g2 = c.createGain(); [523, 659, 784].forEach(function (q) { var o = c.createOscillator(); o.type = "triangle"; o.frequency.setValueAtTime(q * 0.97, t); o.frequency.linearRampToValueAtTime(q, t + 0.06); o.connect(g); o.start(t); o.stop(t + L + 0.15); }); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.16, t + 0.03); g.gain.setValueAtTime(0.16, t + L); g.gain.linearRampToValueAtTime(0.0001, t + L + 0.1); g.connect(c.destination); f.type = "highpass"; f.frequency.value = 3000; n.connect(f); f.connect(g2); g2.connect(c.destination); env(c, g2, t, 0.02, 0.06, L); n.start(t); }); };
  SFX.chug = function (k) { var c = ac(), i; if (!c) return; for (i = 0; i < (k || 8); i++) (function (i) { var t = c.currentTime + i * 0.2, n = noise(c, 0.12), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.value = i % 4 ? 700 : 1100; n.connect(f); f.connect(g); g.connect(c.destination); env(c, g, t, 0.01, i % 4 ? 0.22 : 0.4, 0.09); n.start(t); })(i); };
  // Bolt stands on a signal tower at the top right, so the trains can pass under Bolt
  function tower9b() { return '<path d="M536 98 V290 M580 98 V290 M536 150 L580 190 M580 150 L536 190" stroke="#8A5A20" stroke-width="5"/><rect x="524" y="93" width="68" height="9" rx="3" fill="#C98F4B" stroke="#8A5A20" stroke-width="2.5"/>'; }
  function stageT(o) {
    o = o || {};
    show(svg(land9(o) + '<g id="far"></g>' + tower9b() + prof(558, 94, 0.44) + '<g id="act"></g><g id="trav"></g><g id="dip"></g><g id="ui"></g><g id="fx"></g>'));
    board(false);
  }
  function setG(id, html) { var e = $(id); if (e) e.innerHTML = html || ""; }
  function tclean() { ["mean", "rope"].forEach(rm); ["ui", "act", "trav", "dip"].forEach(function (i) { setG(i, ""); }); }
  // Mo with the driver's cap; feet at (x, y)
  function moT(x, y, s) { s = s || 0.5; setG("trav", '<g id="moT" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g>' + '<g transform="scale(' + s + ')">' + mo(0, 0, 1) + cap9t(0, -88, 1.2) + "</g></g></g>"); }
  function moGo(x, y, ms) { moveTo("moT", x, y, 1, ms); }
  // a big card: the name of the sentence, what it is made of, the Chinese, and the little train
  function mean9t(k, name, en, zh) { var K = KC9[k]; rm("mean"); setG("ui", '<g id="mean"><g class="pop"><rect x="60" y="12" width="420" height="180" rx="22" fill="' + K[1] + '" stroke="' + K[0] + '" stroke-width="5"/>' + tt9(name, 270, 56, 36, K[0], 800) + tt9(zh, 270, 84, 21, "#4A5878") + mini9(k, 270, 142, 1.75) + tt9(en, 270, 174, 23) + "</g></g>"); SFX.chime(); }
  function arrowDn(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="bncT"><path d="M-9 -30 H9 V-8 H22 L0 16 L-22 -8 H-9Z" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/></g></g>'; }
  function say9(x, y, t) { var w = t.length * 11 + 24; return '<g transform="translate(' + x + " " + y + ')"><g class="pop"><path d="M-6 12 l-6 18 l18 -16Z" fill="#fff" stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round"/><rect x="' + (-w / 2) + '" y="-18" width="' + w + '" height="33" rx="13" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + tt9(t, 0, 7, 19) + "</g></g>"; }
  // a closed car: nobody can see yet if it is an engine or a wagon
  function box9t(id, cx, text, pic) {
    var w = 214, L = cx - w / 2, fs = Math.min(21, (w - 20) / (tlen9(text) * 0.53));
    return '<g id="' + id + '" class="tmv" style="transform:translate(0px,0px)"><g class="tcar"><rect x="' + L + '" y="128" width="' + w + '" height="130" rx="10" fill="#8FA3C0" stroke="#3C4A66" stroke-width="3.5"/><path d="M' + L + " 142 H" + (L + w) + '" stroke="#3C4A66" stroke-width="3"/>' + (pic ? pic9(id + "p", cx, 214, 0.78, pic) : '<circle cx="' + cx + '" cy="186" r="28" fill="#fff" stroke="#3C4A66" stroke-width="3"/>' + tt9("?", cx, 199, 38, "#3C4A66", 800)) + '<rect x="' + (L + 5) + '" y="230" width="' + (w - 10) + '" height="31" rx="8" fill="#FFF9E6" stroke="#3C4A66" stroke-width="3"/>' + tt9(text, cx, 245.5 + fs * 0.35, fs.toFixed(1), 0, 600) + whl9(L + w * 0.2, 13, "#C9D2DE") + whl9(L + w * 0.8, 13, "#C9D2DE") + "</g></g>";
  }
  // one long covered train with the whole sentence on it
  function cover9(id, text) {
    var h = '<g id="' + id + '" class="tmv" style="transform:translate(0px,0px)"><g class="tcar"><rect x="22" y="130" width="500" height="128" rx="14" fill="#7A4FD8" stroke="#1E2A4A" stroke-width="3.5"/>', i, fs = Math.min(29, 468 / (tlen9(text) * 0.545));
    for (i = 0; i < 8; i++) h += '<path d="M' + (22 + i * 62.5) + ' 134 h31.2 v66 h-31.2Z" fill="' + (i % 2 ? "#FFD84D" : "#9B75EE") + '"/>';
    h += '<path d="M22 130 H522 V200 ' + [0, 1, 2, 3, 4, 5, 6, 7].map(function () { return "q-31.25 22 -62.5 0"; }).join(" ") + 'Z" fill="none" stroke="#1E2A4A" stroke-width="3"/><circle cx="272" cy="168" r="25" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>' + tt9("?", 272, 181, 36, "#4B2C9A", 800);
    h += '<rect x="28" y="216" width="488" height="45" rx="10" fill="#FFF9E6" stroke="#1E2A4A" stroke-width="3"/>' + tt9(text, 272, 238.5 + fs * 0.36, fs.toFixed(1), 0, 600) + "</g>";
    for (i = 0; i < 6; i++) h += whl9(70 + i * 81, 14, "#C9D2DE");
    return h + "</g>";
  }
  // a word board the child can drag; it stands in the middle of its own group
  function sign9t(id, x, y, t, w, c) { w = w || t.length * 11.5 + 30; c = c || "#1E2A4A"; return '<g id="' + id + '" class="tmv" style="transform:translate(0px,0px)"><g class="pop"><rect x="' + (x - w / 2) + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="12" fill="#fff" stroke="' + c + '" stroke-width="4"/>' + tt9(t, x, y + 8, Math.min(22, (w - 18) / (t.length * 0.53)).toFixed(1), c === "#1E2A4A" ? c : c) + "</g></g>"; }
  function hookW(id, x, y, w) { return '<g transform="translate(0 ' + (y - 262) + ')">' + hook9(id, x, w) + "</g>"; }
  function swap9(id, html) { var e = $(id), g = document.createElementNS(NS, "g"); if (!e) return; g.innerHTML = html; while (g.firstChild) e.parentNode.insertBefore(g.firstChild, e); e.parentNode.removeChild(e); }
  function setSign(id, t) { var e = $(id), b = e && e.querySelector(".tbd text"), w = e && e.querySelector(".tbd rect"); if (!b) return; b.innerHTML = t; b.setAttribute("font-size", Math.min(21, (+w.getAttribute("width") - 10) / (tlen9(t) * 0.53)).toFixed(1)); }
  function stuck9(id) { tset(id, "stuck", false); var e = $(id); if (e) void e.getBoundingClientRect(); tset(id, "stuck"); SFX.click(); later(SFX.click, 260); later(SFX.click, 520); later(function () { tset(id, "stuck", false); }, 1300); }
  // the whole train leaves: every car goes left from where it is; Mo on the roof goes with it
  function leave9(ids, ms, dx) { ms = ms || 2600; dx = dx || (ids.some(function (i) { var e = $(i); return e && e.getAttribute("data-fl"); }) ? 680 : -680); SFX.toot(); later(function () { SFX.chug(ms / 220 | 0); ids.forEach(function (i) { var e = $(i); if (!e) return; var m = /translate\((-?[\d.]+)px/.exec(e.style.transform); tgo(i, (m ? +m[1] : 0) + dx, ms); }); if (moOn) { var q = $("moT"), n = q && /translate\((-?[\d.]+)px,\s*(-?[\d.]+)px/.exec(q.style.transform); if (n) { q.style.transition = "transform " + ms + "ms cubic-bezier(.45,.05,.4,1)"; q.style.transform = "translate(" + (+n[1] + dx) + "px," + n[2] + "px)"; } } }, 650); return ms + 700; }
  var moOn = true;

  /* ---------- the whistle: the child pulls (or taps) the rope ---------- q = { act9:"pull", ok, ms, doit } */
  function ropeOn() { rm("rope"); add(rope9("rope", 450)); }
  function pullTask(q, cb) {
    var my = run, done = false, r; if (!$("rope")) ropeOn(); r = $("rope"); tset("rope", "hint9");
    r.insertAdjacentHTML("beforeend", '<rect x="415" y="0" width="70" height="112" fill="#fff" fill-opacity="0"/>');
    chEl.innerHTML = '<div class="taphint">👆 ' + (q.hint || "Pull the whistle! <small>拉一下汽笛</small>") + "</div>";
    window.__t = { kind: "pull", ready: true, sel: "#rope" };
    r.addEventListener("pointerdown", function (e) {
      if (done || paused) return; e.preventDefault(); done = true; window.__t.ready = false; tset("rope", "hint9", false); tset("rope", "pull"); SFX.toot(); chEl.innerHTML = "";
      later(function () { rm("rope"); }, 700);
      var ms = (q.doit && q.doit()) || 0; finish9(q, my, ms, cb);
    });
  }
  function finish9(q, my, ms, cb) {
    var talk = q.at == null ? ms : q.at;
    wait(function () { if (my !== run) return; if (!q.ok) return cb(); caption(q.ok[1], q.ok[2]); if (q.onOk) q.onOk(); say(q.ok[0], function () { if (my === run) wait(function () { if (my === run) cb(); }, Math.max(200, holdUntil - vnow())); }); }, talk);
  }
  /* ---------- cars, hooks and boards: tap one, or drag it to its place ----------
     q = { act9:"car", items:[ids], ans, tap (no dragging), at:[[dx,dy]…] where each item goes, r (how near), good(i) → ms, bad(i) → ms, ok, no, hint } */
  function carTask(q, cb) {
    var my = run, busy = false, sv = $("sv"), T = window.__t = { kind: "car", ready: true, items: q.items, ans: q.ans, tap: !!q.tp, to: q.at };
    chEl.innerHTML = '<div class="taphint">👆 ' + (q.hint || (q.tp ? "Tap a car <small>点一节车</small>" : "Drag it to its place, or tap it <small>拖过去，也可以直接点</small>")) + "</div>";
    function put(e, x, y, ms) { e.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; e.style.transform = "translate(" + x + "px," + y + "px)"; }
    function choose(i, near) {
      var e = $(q.items[i]), good = i === q.ans; busy = true; T.ready = false; chEl.innerHTML = ""; e.classList.remove("wig9");
      if (!q.tp) { put(e, q.at[i][0], q.at[i][1], near ? 160 : 450); later(SFX.tap, near ? 150 : 430); }
      later(function () {
        if (good) { rm("arr9"); SFX.ding(); var ms = (q.good && q.good(i)) || 0; finish9(q, my, ms, cb); return; }
        SFX.buzz(); var mb = (q.bad && q.bad(i)) || 0; caption(q.no[1], q.no[2]);
        wait(function () { if (my !== run) return; say(q.no[0], function () { if (my !== run) return; if (q.back) q.back(i); var z = $(q.items[i]); if (z) { if (!q.tp) put(z, 0, 0, 350); z.classList.add("offT"); } wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; chEl.innerHTML = '<div class="taphint">👆 ' + (q.hint2 || "Try again! <small>再试一次</small>") + "</div>"; }, 500); }); }, mb);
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
  function act9Task(q, cb) { return q.act9 === "pull" ? pullTask(q, cb) : carTask(q, cb); }
  // a rest: the child can stop here and go on another day
  function REST(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { tclean(); setG("far", stat9("sr", "simple", 110, 250, 1.2)); setG("act", tr9("rE", "E", 680, "", null, { c: 1, deco: DECO })); later(function () { tgo("rE", -240, 2200); SFX.chug(9); }, 50); moT(250, 300, 0.72); saveAt(scene + 1); SFX.chime(); later(function () { add('<g id="zz9">' + tt9("Z", 288, 226, 24, "#7A4FD8", 800) + tt9("z", 306, 206, 19, "#7A4FD8", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); hop("moT"); SFX.toot(); return 700; } }];
  }
  // the words light up one by one while the voice reads them
  function wrap9(el) { Array.prototype.slice.call(el.childNodes).forEach(function (n) { if (n.nodeType === 1) return wrap9(n); if (n.nodeType !== 3) return; var f = document.createDocumentFragment(), re = /[A-Za-z']+/g, t = n.nodeValue, m, at = 0, s; while ((m = re.exec(t))) { f.appendChild(document.createTextNode(t.slice(at, m.index))); s = document.createElement("span"); s.className = "cwT"; s.textContent = m[0]; f.appendChild(s); at = m.index + m[0].length; } f.appendChild(document.createTextNode(t.slice(at))); n.parentNode.replaceChild(f, n); }); }
  var LITK = "";
  player.addEventListener("ended", function () { LITK = ""; Array.prototype.forEach.call(enEl.querySelectorAll(".cwT.on"), function (e) { e.classList.remove("on"); }); });
  setInterval(function () { if (!LITK || paused || player.paused) return; var L = WB[LITK] || [], E = enEl.querySelectorAll(".cwT"), t = player.currentTime * 1000, i, n = -1; if (E.length !== L.length) return; for (i = 0; i < L.length; i++) if (L[i][1] <= t + 40) n = i; for (i = 0; i < E.length; i++) E[i].classList.toggle("on", i === n); }, 60);
