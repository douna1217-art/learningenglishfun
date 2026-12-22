  /* ===================== The Movie House lesson: stage, tasks and helpers (words, signs and screens come from mt/cinema.js) ===================== */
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

  function tclean() { ["mean"].forEach(rm); ["ui", "act", "trav", "dip", "scrg"].forEach(function (i) { setG(i, ""); }); vis("bal", true); }
  function vis(id, on) { var e = $(id); if (e) e.style.visibility = on ? "" : "hidden"; }
  // an opera box; the character stands behind the panel
  function box10(x, who) { return '<rect x="' + (x - 54) + '" y="40" width="108" height="104" rx="8" fill="#5A3FB0" stroke="#4B2C9A" stroke-width="3"/>' + who + '<rect x="' + (x - 58) + '" y="134" width="116" height="40" rx="7" fill="#E5533D" stroke="#7A1F2C" stroke-width="3.5"/><path d="M' + (x - 58) + " 144 H" + (x + 58) + '" stroke="#FFD84D" stroke-width="4"/>'; }
  function moB() { return '<g id="moH" class="mv" style="transform:translate(96px,160px)"><g>' + mou10(0.86) + "</g></g>"; }
  // inside the Movie House: the screen in the middle, Mo in the left box, Bolt in the right box
  function hallT() {
    show(svg(hall10() + '<g id="bal">' + box10(96, moB()) + box10(504, prof(504, 160, 0.58)) + '</g><g id="scrg"></g><g id="dip"></g><g id="act"></g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  function streetT() {
    show(svg(street10() + '<g id="dip"></g><g id="scrg"></g><g id="act"></g>' + prof(424, 312, 0.66) + '<g id="moH" class="mv" style="transform:translate(180px,310px)"><g>' + mou10(0.82) + '</g></g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false);
  }
  function scr(k, open) { setG("scrg", screen10("scr", 300, 20, 0.94, k, open)); }
  function hopM(on) { hop("moH", on); }
  // m and w are wide letters: give them more room
  var wid0 = wid10; wid10 = function (t, fs) { return wid0(t, fs) + (t.match(/[MWmw]/g) || []).length * fs * 0.22; };
  /* ---------- a title on the stage ---------- */
  var WS = [], WL = [];
  // one line of words, as big as the stage allows
  function line10(ws, cy, maxW, fs, gap) { var t; for (;;) { t = ws.reduce(function (a, w) { return a + wid10(w, fs) + gap; }, -gap); if (t <= maxW) break; fs *= 0.97; } return lay10(ws, 300, cy, maxW + 1, fs, gap); }
  function itm(id, h, c) { return '<g id="' + id + '" class="mvT ' + (c || "") + '" style="transform:translate(0px,0px)"><g>' + h + "</g></g>"; }
  // the words as they are shown now; o.st = states, o.skip = this word is somewhere else
  function words(ws, o) { o = o || {}; WS = ws.slice(); WL = line10(ws, o.y || 232, 510, o.fs || 33, 14); return ws.map(function (t, i) { return o.skip === i ? "" : itm("k" + i, word10("w" + i, t, WL[i], (o.st || [])[i] || "")); }).join(""); }
  function setW(i, t, st, an) { wset10("w" + i, t, WL[i], st, an); }
  // what a word is: a star (sunglasses), a little helper, or a little word that grew at the first or last place; lv = the rules taught so far (1 first, 2 stars, 3 little words, 4 last)
  function kind(ws, i) { var lv = [0, 0, 1, 2, 3, 4, 4, 4][scene]; if (lv === 1) return i ? "" : "on"; if (!isLit10(ws[i])) return "star"; if (lv === 2) return ""; return i === 0 || i === ws.length - 1 ? "on" : "help"; }
  // every word shows what it is (after the answer)
  function showAll(ws) { ws.forEach(function (w, i) { setW(i, want10(ws, i).t, kind(ws, i)); }); }
  function stepUnder(id, i) { var p = WL[i]; return "<g>" + step10(id, p.x, p.y + p.fs * 0.78 + 4, Math.max(64, p.w)) + "</g>"; }
  function slot10(i) { var p = WL[i], h = p.fs * 1.55; return '<rect id="slt" x="' + (p.x - p.w / 2) + '" y="' + (p.y - h / 2) + '" width="' + p.w + '" height="' + h + '" rx="' + p.fs * 0.32 + '" fill="#2B1D52" stroke="#FFD84D" stroke-width="4"/>'; }
  function openIt() { open10("scr"); SFX.whir(); later(function () { SFX.tune(); }, 700); }
  // Mo jumps with joy, the movie plays, and the picture stays a while after the voice
  function premiere(key, more) { return function () { openIt(); hopM(true); hold9((DUR[key + "ok"] || 3000) + (more || 1500)); later(function () { hopM(false); }, 2600); }; }
  // a card with the rule
  function card10(k, a, b, zh) { var c = { first: ["#0E7C86", "#D6F3F5"], star: ["#C2540A", "#FFF1C7"], little: ["#2F6FD6", "#DCE9FF"], last: ["#1F8F55", "#DFF5E7"], title: ["#6C4BD8", "#EFE8FF"], trap: ["#C23A6B", "#FFE0EA"] }[k]; rm("mean"); setG("ui", '<g id="mean"><g class="pop"><rect x="160" y="26" width="280" height="' + (b ? 136 : 100) + '" rx="20" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="5"/>' + tt9(a, 300, 68, Math.min(33, 250 / (a.length * 0.54)), c[0], 800) + (b ? tt9(b, 300, 104, Math.min(28, 254 / (b.length * 0.54)), "#1E2A4A", 800) : "") + tt9(zh, 300, b ? 142 : 104, 21, "#4A5878") + "</g></g>"); SFX.chime(); }

  /* ---------- the electric lever ---------- q = { act9:"pull", ok, doit } */
  function pullTask(q, cb) {
    var my = run, done = false, r = $("lv"); r.classList.add("hint");
    r.insertAdjacentHTML("beforeend", '<rect x="-34" y="-74" width="68" height="100" fill="#fff" fill-opacity="0"/>');
    chEl.innerHTML = '<div class="taphint">👆 ' + (q.hint || "Pull the lever! <small>拉下电闸</small>") + "</div>";
    window.__t = { kind: "pull", ready: true, sel: "#lv" };
    r.addEventListener("pointerdown", function (e) { if (done || paused) return; e.preventDefault(); done = true; window.__t.ready = false; r.classList.remove("hint"); r.classList.add("dwn"); SFX.clang(); chEl.innerHTML = ""; finish9(q, my, (q.doit && q.doit()) || 0, cb); });
  }
  /* ---------- tap every word that belongs, one after the other ---------- q = { act9:"all", items, need:[index], on(i) → ms, bad(i) → ms, back(i), ok, no, hint } */
  function allTask(q, cb) {
    var my = run, busy = false, got = {}, T = window.__t = { kind: "all", ready: true, items: q.items, need: q.need };
    function hint() { chEl.innerHTML = '<div class="taphint">👆 ' + (q.hint || "" + (q.need.length > 1 ? "Tap the words <small>点一点这些词</small>" : "Tap the word <small>点一点这个词</small>")) + "</div>"; }
    hint();
    q.items.forEach(function (id, i) {
      var e = $(id); if (!e) return; e.classList.add("grabT");
      e.addEventListener("pointerdown", function (ev) {
        if (busy || paused || got[i] || my !== run || e.classList.contains("offT")) return; ev.preventDefault(); busy = true; T.ready = false;
        if (q.need.indexOf(i) >= 0) {
          got[i] = 1; SFX.ding(); var ms = q.on(i) || 0, left = q.need.filter(function (n) { return !got[n]; }).length;
          if (!left) { chEl.innerHTML = ""; finish9(q, my, Math.max(ms, 700), cb); return; }
          later(function () { busy = false; T.ready = true; }, Math.max(ms, 300)); return;
        }
        SFX.buzz(); chEl.innerHTML = ""; var mb = q.bad(i) || 0; caption(q.no[1], q.no[2]);
        wait(function () { if (my !== run) return; say(q.no[0], function () { if (my !== run) return; if (q.back) q.back(i); e.classList.add("offT"); caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; hint(); }); }, mb);
      });
    });
  }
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
  function act9Task(q, cb) { return q.act9 === "pull" ? pullTask(q, cb) : q.act9 === "all" ? allTask(q, cb) : carTask(q, cb); }
  // a rest: the child can stop here and go on another day
  function REST(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { tclean(); scr("kinghill", true); act(popcorn10(210, 300, 1.35) + popcorn10(390, 300, 1.35)); saveAt(scene + 1); SFX.chime(); var my = run; later(function () { if (my !== run || window.__key !== key) return; add('<g id="zz9">' + tt9("Z", 140, 60, 26, "#FFD84D", 800) + tt9("z", 160, 40, 20, "#FFD84D", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); hopM(true); SFX.chime(); return 700; } }];
  }
  // the words light up one by one while the voice reads them
  function wrap9(el) { Array.prototype.slice.call(el.childNodes).forEach(function (n) { if (n.nodeType === 1) return wrap9(n); if (n.nodeType !== 3) return; var f = document.createDocumentFragment(), re = /[A-Za-z']+/g, t = n.nodeValue, m, at = 0, s; while ((m = re.exec(t))) { f.appendChild(document.createTextNode(t.slice(at, m.index))); s = document.createElement("span"); s.className = "cwT"; s.textContent = m[0]; f.appendChild(s); at = m.index + m[0].length; } f.appendChild(document.createTextNode(t.slice(at))); n.parentNode.replaceChild(f, n); }); }
  var LITK = "";
  player.addEventListener("ended", function () { LITK = ""; Array.prototype.forEach.call(enEl.querySelectorAll(".cwT.on"), function (e) { e.classList.remove("on"); }); });
  setInterval(function () { if (!LITK || paused || player.paused) return; var L = WB[LITK] || [], E = enEl.querySelectorAll(".cwT"), t = player.currentTime * 1000, i, n = -1; if (E.length !== L.length) return; for (i = 0; i < L.length; i++) if (L[i][1] <= t + 40) n = i; for (i = 0; i < E.length; i++) E[i].classList.toggle("on", i === n); }, 60);
