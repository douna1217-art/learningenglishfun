  /* ---------- a card with a choice, at the places o.X (all at the height o.y) ---------- */
  function pick37(o) {
    run++; var my = run, done = false; gtitle.innerHTML = "<b>" + o.t[0] + "</b><span>" + o.t[1] + "</span>"; var w = o.w, H = o.h, y = o.y;
    world(o.bg + o.O.map(function (v, i) { return '<g class="tapc pk10" data-i="' + i + '" transform="translate(' + o.X[i] + " " + y + ')"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="14" fill="#fff"' + s19("#FFB020", 5) + "/>" + o.pic(v, i) + "</g>"; }).join("") + '<g id="fx"></g>');
    pn31(o.t[2], o.t[3]); say(o.k);
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked() || done) return; done = true; hush(); SFX.chime(); var v = o.O[+e.getAttribute("data-i")]; e.querySelector("rect").setAttribute("stroke", "#1F9E5A"); e.querySelector("rect").setAttribute("fill", "#DDF7E8"); say(o.say(v), function () { o.cb(v); }); }); });
    window.__k = function () { return { can: my === run && !done, X: o.X, Y: y, k: o.k }; };
  }
  // runs f(u) from 0 to 1 in ms, then cb
  function run37(ms, f, cb) { var my = run, l = 0, g = 0; function s(t) { if (my !== run) return; if (!paused && l) g += t - l; l = t; if (paused) return window.requestAnimationFrame(s); var u = Math.min(1, g / Math.max(1, ms)); f(u); if (u < 1) window.requestAnimationFrame(s); else if (cb) cb(); } window.requestAnimationFrame(s); }
  function ends37(id, i, f) { var e = $(id + i); if (e) e.addEventListener("click", function () { f(i); }); }
  function es39(u) { return u * u * (3 - 2 * u); }
  SFX.pop39 = function () { beepX(900, 0, 0.05, "sine"); beepX(1500, 0.03, 0.07, "sine"); };
  SFX.bang40 = function () { var c = ac(); SFX.boom19(); if (c) hit4(c, c.destination, c.currentTime, "lowpass", 900, 0.4, 0.9); };
  SFX.kick40 = function () { var c = ac(); beepX(160, 0, 0.3, "sine"); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 800, 0.08, 0.6); };
  SFX.zoom40 = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(1100, t + 0.35); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.09, t + 0.08); g.gain.linearRampToValueAtTime(0.0001, t + 0.4); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.42); };
  SFX.call40 = function () { [660, 880].forEach(function (f, i) { beepX(f, i * 0.12, 0.14, "triangle"); }); };
  function X40(n) { return n === 2 ? [180, 420] : [104, 300, 496]; }
  function pos40(id, x, y, s, r) { var e = $(id); if (e) e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + (s === undefined ? 1 : s) + ")" + (r ? " rotate(" + r.toFixed(1) + ")" : "")); }

