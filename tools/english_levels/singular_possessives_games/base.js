  /* ===================== The Sixth Bed: four games, one night in the puppy hotel =====================
     A game is one mission without a stop. Nothing is explained before the child has tried; a mistake first does something funny,
     then one sentence explains it, then the voice reads again and the child tries again. Example sentences stay in English. */
  function can28(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  function in28(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  function rcq31(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.vt); }
  function pn31(en, zh, x) { panel.innerHTML = taskHTML(en, zh, x || ""); }
  function ok31(t) { note('<span class="ok">✓</span> ' + (t || "")); }
  function hush() { SAYN++; try { player.pause(); } catch (e) {} }
  function kim32() { return kid("k" + Math.floor(Math.random() * 1e6), 0, 0, 1, KIM); }
  function bolt32() { return prof(0, 0, 1).replace(/ id="[^"]*"/g, "").replace('class="pop"', ""); }
  function wrong33(k) { var x = D.X[k]; bad(x[1], x[2]); return x[0]; }
  function bear33(o) { return who22("bear")(o || "", ""); }
  SFX.clap33 = function () { var c = ac(); if (c) [0, 0.012].forEach(function (d) { hit4(c, c.destination, c.currentTime + d, "bandpass", 1500, 0.09, 0.5); }); };
  SFX.plop34 = function () { beepX(420, 0, 0.16, "sine"); beepX(210, 0.07, 0.2, "sine"); };
  SFX.spl34 = function () { var c = ac(); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 700, 0.4, 0.7); SFX.plop34(); };
  SFX.honk34 = function () { [0, 0.24].forEach(function (t) { beepX(392, t, 0.09, "sawtooth"); beepX(494, t, 0.08, "sawtooth"); }); };
  SFX.yawn34 = function () { [330, 300, 260, 220, 190].forEach(function (f, i) { beepX(f, i * 0.14, 0.16, "triangle"); }); };
  // a card with a choice: O = values, pic(v), tapped once
  function pick31(o) {
    run++; var my = run, done = false; gtitle.innerHTML = "<b>" + o.t[0] + "</b><span>" + o.t[1] + "</span>";
    var n = o.O.length, w = o.w || Math.min(136, 560 / n - 12), H = o.h || 168;
    world(o.bg + o.O.map(function (v, i) { return '<g class="tapc pk10" data-i="' + i + '" transform="translate(' + (300 + (i - (n - 1) / 2) * (w + 14)) + " " + (o.y || 214) + ')"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="14" fill="#fff"' + s19("#FFB020", 5) + "/>" + o.pic(v) + "</g>"; }).join("") + '<g id="fx"></g>');
    pn31(o.t[2], o.t[3]); say(o.k);
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked() || done) return; done = true; SFX.chime(); var v = o.O[+e.getAttribute("data-i")]; e.querySelector("rect").setAttribute("stroke", "#1F9E5A"); if (o.say) say(o.say(v), function () { o.cb(v); }); else later(function () { o.cb(v); }, T(450)); }); });
    window.__k = function () { return { can: my === run && !done, X: o.O.map(function (_, i) { return 300 + (i - (n - 1) / 2) * (w + 14); }), Y: o.y || 214, k: o.k }; };
  }
  // #id goes from a to b in an arc
  function arc34(id, a, b, hgt, ms, cb) { var my = run, t0 = 0; function f(t) { if (my !== run) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / Math.max(1, ms)), e = $(id); if (!e) return; e.setAttribute("transform", "translate(" + (a[0] + (b[0] - a[0]) * q).toFixed(1) + " " + (a[1] + (b[1] - a[1]) * q - hgt * 4 * q * (1 - q)).toFixed(1) + ")"); if (q < 1) window.requestAnimationFrame(f); else if (cb) cb(); } window.requestAnimationFrame(f); }
  function word34(id, t, x, y, fs, w) { return '<g id="' + id + '" class="tapc"><g transform="translate(' + x + " " + y + ')"><g id="' + id + 'b">' + R30(-w / 2, -28, w, 56, 14, "#fff", K33.p[0], 5) + tt9(t, 0, fs * 0.34, fs, K33.p[1], 800) + "</g></g></g>"; }

  function sdad34(o) { return gAt(0, 0, 1.12, side21("Ben", o || {}).split("#2F6FD6").join("#2FA36B").split("#33437F").join("#6E4E0C").split("#241A16").join("#5A3A1E")); }
  function dad34(o) { return "<g>" + person17("Dad", o || {}) + "</g>"; }
  /* ---------- the clues between the games ---------- */
  function clue31(i, cb) { return [clue1, clue2, clue3][i](cb); }
  function cT31(t, zh) { gtitle.innerHTML = "<b>🔍 " + t + "</b><span>" + zh + "</span>"; }
  function nx32(cb) { nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }
