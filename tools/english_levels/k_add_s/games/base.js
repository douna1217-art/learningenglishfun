  /* ===================== Nobody Said the Name!: four games, one mystery =====================
     A game is one mission without a stop. Nothing is explained before the child has tried; a mistake first does something funny,
     then one sentence explains it, then the voice reads again and the child tries again. Example sentences stay in English. */
  function can28(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  function in28(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  function rcq31(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.vt); }
  function pn31(en, zh, x) { panel.innerHTML = taskHTML(en, zh, x || ""); }
  function ok31(t) { note('<span class="ok">✓</span> ' + (t || "")); }
  function hush() { SAYN++; try { player.pause(); } catch (e) {} }
  function wrong33(k) { var x = D.X[k]; bad(x[1], x[2]); return x[0]; }
  SFX.clap33 = function () { var c = ac(); if (c) [0, 0.012].forEach(function (d) { hit4(c, c.destination, c.currentTime + d, "bandpass", 1500, 0.09, 0.5); }); };
  // #id goes from a to b in an arc
  function arc34(id, a, b, hgt, ms, cb) { var my = run, l = 0, g = 0; function f(t) { if (my !== run) return; if (!paused && l) g += t - l; l = t; if (paused) return window.requestAnimationFrame(f); var q = Math.min(1, g / Math.max(1, ms)), e = $(id); if (!e) return; e.setAttribute("transform", "translate(" + (a[0] + (b[0] - a[0]) * q).toFixed(1) + " " + (a[1] + (b[1] - a[1]) * q - hgt * 4 * q * (1 - q)).toFixed(1) + ")"); if (q < 1) window.requestAnimationFrame(f); else if (cb) cb(); } window.requestAnimationFrame(f); }

  /* ---------- the clues between the games ---------- */
  function cT31(t, zh) { gtitle.innerHTML = "<b>🔍 " + t + "</b><span>" + zh + "</span>"; }
  function nx32(cb) { nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }
  SFX.plop34 = function () { beepX(420, 0, 0.16, "sine"); beepX(210, 0.07, 0.2, "sine"); };
  SFX.spl34 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 700, 0.4, 0.7); SFX.plop34(); };
  SFX.yawn34 = function () { [330, 300, 260, 220, 190].forEach(function (f, i) { beepX(f, i * 0.14, 0.16, "triangle"); }); };
  if (!SFX.quack) SFX.quack = function () { [0, 0.18].forEach(function (d) { beepX(420, d, 0.14, "sawtooth"); beepX(300, d + 0.05, 0.12, "sawtooth"); }); };
  if (!SFX.moo39) SFX.moo39 = function () { [170, 160, 140, 120].forEach(function (f, i) { beepX(f, i * 0.16, 0.16, "sawtooth"); }); };
  if (!SFX.rib39) SFX.rib39 = function () { [0, 0.22].forEach(function (d) { beepX(190, d, 0.16, "sawtooth"); beepX(260, d + 0.07, 0.12, "sawtooth"); }); };
  SFX.eng40 = function () { for (var i = 0; i < 6; i++) beepX(70 + i * 14, i * 0.08, 0.1, "sawtooth"); };
