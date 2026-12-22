  /* ===================== The Comic Studio games: commas and quotation marks in dialogue ===================== */
  SFX.burp = function () { [170, 130, 98, 84].forEach(function (f, i) { beepX(f, i * 0.07, 0.12, "sawtooth"); }); };
  SFX.haha = function () { [0, 1, 2, 3, 4].forEach(function (i) { beepX(620 - i * 40, i * 0.13, 0.08, "triangle"); beepX(500 - i * 30, i * 0.13 + 0.05, 0.07, "triangle"); }); };
  var WHO13 = { "the frog": "frog", "the dog": "dog", "the cat": "cat", "the duck": "duck", "the snowman": "snowman", Mo: "mo" }, VO13R = { mouse: 1.55, giant: 0.66, robot: 1 };
  function act13(id, who, s) { var w = WHO13[who] || who; return w === "snowman" ? sman9(s) : fig12(id, w, s); }
  // play words a..b of a recorded sentence in the voice of the one who talks: what the twins hold is what we hear. mode = "" | mouse | giant | robot
  var RB13 = {};
  function speak13(key, a, b, mode, cb) {
    var my = run, W = D.T[key], n = W.length, t0 = Math.max(0, W[a] - 60) / 1000, r = VO13R[mode] || 1, end = b >= n - 1 ? -1 : (W[b + 1] - 70) / 1000, done = false; try { player.pause(); } catch (e) {}
    cls("tk13", "tlk13");
    function fin() { if (done) return; done = true; player.onended = null; player.ontimeupdate = null; try { player.pause(); player.playbackRate = 1; } catch (e) {} if (my !== run) return; cls("tk13", "tlk13", false); if (cb) wait(function () { if (my === run) cb(); }, 250); }
    if (FAST) { wait(fin, 120); return; }
    var c = ac();
    if (mode === "robot" && c && window.fetch) { // the robot: the voice times a fast hum
      var go = function (B) { if (my !== run) return; var s = c.createBufferSource(), g = c.createGain(), o = c.createOscillator(), d = end < 0 ? B.duration - t0 : end - t0; s.buffer = B; o.type = "square"; o.frequency.value = 62; g.gain.value = 0; o.connect(g.gain); s.connect(g); g.connect(c.destination); var k = c.createGain(); k.gain.value = 0.45; s.connect(k); k.connect(c.destination); o.start(); s.start(0, t0, d); o.stop(c.currentTime + d + 0.05); wait(fin, d * 1000); };
      if (RB13[key]) return go(RB13[key]);
      fetch(AUDIO[key]).then(function (x) { return x.arrayBuffer(); }).then(function (x) { return new Promise(function (y, z) { c.decodeAudioData(x, y, z); }); }).then(function (B) { RB13[key] = B; go(B); }, function () { speak13(key, a, b, "", cb); }); return;
    }
    player.src = AUDIO[key]; player.preservesPitch = player.webkitPreservesPitch = player.mozPreservesPitch = !mode; player.defaultPlaybackRate = r;
    player.onended = fin; player.onerror = function () { wait(fin, 800); }; player.ontimeupdate = function () { if (end > 0 && player.currentTime > end) fin(); };
    function st() { try { if (t0 > 0.02) player.currentTime = t0; } catch (e) {} player.playbackRate = r; if (end > 0) wait(fin, (end - t0) * 1000 / r + 260); }
    player.onloadedmetadata = st; var p = player.play(); if (p && p.catch) p.catch(function () { if (!paused) wait(fin, 900); });
  }
  // what each sentence talks about, drawn beside the one who talks: (0, 0) = the ground under the talker, b = behind, f = in front
  function at13(x, y, s, h) { return gAt(x, y, s, h); }
  var TBL13 = '<path d="M-34 -30 H34 M-26 -30 V0 M26 -30 V0" stroke="#8A5A20" stroke-width="7" stroke-linecap="round" fill="none"/>', SC13 = {
    hun: function () { return { f: at13(-88, 0, 1, TBL13) + at13(-88, -36, 1, '<ellipse rx="27" ry="8" fill="#fff" stroke="#5B6B86" stroke-width="3"/><ellipse rx="15" ry="4" fill="#E9EFF7"/>') }; },
    fly: function () { return { b: at13(-90, 0, 1, '<path d="M-22 0 V-62 M22 0 V-62" stroke="#8A5A20" stroke-width="6" stroke-linecap="round"/><path d="M-22 -54 H22" stroke="#E5533D" stroke-width="7" stroke-linecap="round"/>') }; },
    kite: function () { return { b: '<path d="M-24 -52 Q-60 -50 -86 -100" stroke="#5B6B86" stroke-width="2" fill="none"/>' + at13(-90, -124, 1.1, '<g class="flt13"><path d="M0 -26 L20 -2 L0 26 L-20 -2Z" fill="#E5533D" stroke="#A32A18" stroke-width="3" stroke-linejoin="round"/><path d="M0 -26 V26 M-20 -2 H20" stroke="#FFD84D" stroke-width="3"/><path d="M0 26 q10 8 2 16" stroke="#2F6FD6" stroke-width="3" fill="none"/></g>') }; },
    cold: function () { return { f: at13(0, 0, 1.15, pond12(0, -2, 1)) + tt9("❄", -84, -60, 34, "#2F6FD6", 700) + tt9("❄", 88, -34, 28, "#2F6FD6", 700) }; },
    ball: function () { return { f: at13(-86, -22, 1, '<circle r="21" fill="#E5533D" stroke="#A32A18" stroke-width="3.5"/><path d="M-20 -4 Q0 8 20 -4" stroke="#fff" stroke-width="6" fill="none"/>') }; },
    tired: function () { return { b: '<ellipse cy="-3" rx="76" ry="13" fill="#7DBDF2" stroke="#2F6FD6" stroke-width="3.5"/>', f: tt9("Z", -66, -84, 30, "#6C4BD8", 800) + tt9("z", -90, -110, 24, "#6C4BD8", 800) }; },
    sing: function () { return { f: at13(-84, 0, 1.1, mic13(0, 0, 1)) }; },
    rain: function () { return { b: tr13(), f: '<ellipse cx="-4" cy="3" rx="62" ry="8" fill="#6DB8F0"/>' }; },
    boat: function () { return { b: '<path d="M-150 -34 q14 -9 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V14 H-150Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="3"/>' }; },
    milk: function () { return { f: at13(-98, 0, 0.9, TBL13) + at13(-98, -34, 1, '<path d="M-13 -36 H13 L10 0 H-10Z" fill="#E6F5FF" stroke="#5B6B86" stroke-width="3" stroke-linejoin="round"/><path d="M-10 -4 H10" stroke="#fff" stroke-width="5"/>') }; },
    help: function () { return { b: '<path d="M-150 -34 q14 -9 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V14 H-150Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="3"/>' + at13(-100, 0, 0.8, '<path d="M-22 4 Q-10 -56 10 -40 Q4 -20 26 4Z" fill="#6C7A92" stroke="#1E2A4A" stroke-width="3.5"/>') + at13(98, 0, 0.8, '<path d="M-22 4 Q-10 -56 10 -40 Q4 -20 26 4Z" fill="#6C7A92" stroke="#1E2A4A" stroke-width="3.5"/>') }; },
    door: function () { return { b: at13(-96, 0, 1, '<rect x="-27" y="-118" width="54" height="118" rx="4" fill="#A86F36" stroke="#5B3A1E" stroke-width="4"/><rect x="-17" y="-106" width="34" height="38" rx="3" fill="#C98B4B"/><rect x="-17" y="-56" width="34" height="42" rx="3" fill="#C98B4B"/><circle cx="17" cy="-61" r="5" fill="#FFD84D" stroke="#8A5A20" stroke-width="2"/>') }; },
    cake: function () { return { f: at13(-96, 0, 0.8, TBL13) + at13(-96, -26, 0.72, gift12("cake", 1)) }; },
    nap: function () { return { b: at13(-88, 0, 0.9, '<path d="M-44 0 V-50 M44 0 V-32" stroke="#8A5A20" stroke-width="9" stroke-linecap="round"/><rect x="-42" y="-30" width="84" height="20" rx="8" fill="#7DBDF2" stroke="#2F6FD6" stroke-width="4"/><rect x="-40" y="-46" width="34" height="18" rx="9" fill="#fff" stroke="#5B6B86" stroke-width="3"/>') }; },
    moon: function () { return { b: at13(-78, -116, 1, '<circle r="34" fill="#FFF1C7" stroke="#F2C230" stroke-width="4"/><circle cx="-10" cy="-8" r="6" fill="#F5DE9A"/><circle cx="11" cy="7" r="8" fill="#F5DE9A"/>') }; },
    hat: function () { return { b: at13(-98, 0, 1, '<path d="M0 0 V-96 M-16 0 H16 M0 -84 l-15 -12 M0 -84 l15 -12" stroke="#8A5A20" stroke-width="6" stroke-linecap="round" fill="none"/>') + tt9("?", -72, -100, 32, "#E5533D", 800) }; },
    fish: function () { return { f: at13(-90, 6, 0.62, pond12(0, 0, 1)) + at13(-90, -28, 0.8, '<g class="flt13"><path d="M-18 0 Q2 -20 22 0 Q2 20 -18 0Z M-14 0 L-32 -13 V13Z" fill="#FF8A3C" stroke="#C2540A" stroke-width="3" stroke-linejoin="round"/><circle cx="10" cy="-3" r="3" fill="#1E2A4A"/></g>') }; },
    tea: function () { return { f: at13(-88, 0, 1, TBL13) + at13(-88, -30, 0.8, PROP13.bowl.slice(PROP13.bowl.indexOf("/>") + 2)) + '<path class="flt13" d="M-98 -66 q-8 -10 0 -20 q8 -10 0 -20 M-80 -66 q-8 -10 0 -20 q8 -10 0 -20" stroke="#8FA3C0" stroke-width="4" fill="none" stroke-linecap="round"/>' }; },
    bus: function () { return { b: at13(-60, -6, 0.84, '<rect x="-70" y="-78" width="126" height="66" rx="10" fill="#FFC93C" stroke="#C97A00" stroke-width="4"/><path d="M-60 -66 H-34 V-44 H-60Z M-26 -66 H0 V-44 H-26Z M8 -66 H34 V-44 H8Z" fill="#DDF3FF" stroke="#C97A00" stroke-width="3"/><path d="M-68 -30 H54" stroke="#1E2A4A" stroke-width="4"/><circle cx="-42" cy="-10" r="13" fill="#1E2A4A"/><circle cx="-42" cy="-10" r="5" fill="#C9D2DE"/><circle cx="28" cy="-10" r="13" fill="#1E2A4A"/><circle cx="28" cy="-10" r="5" fill="#C9D2DE"/>') }; },
    book: function () { return { f: at13(-88, 0, 1, TBL13) + at13(-88, -36, 1, '<path d="M0 0 Q-16 -10 -32 -2 V-30 Q-16 -38 0 -28 Q16 -38 32 -30 V-2 Q16 -10 0 0Z" fill="#fff" stroke="#2F6FD6" stroke-width="4" stroke-linejoin="round"/><path d="M0 -28 V0 M-24 -24 q8 -4 16 0 M-24 -15 q8 -4 16 0 M8 -24 q8 -4 16 0 M8 -15 q8 -4 16 0" stroke="#5B6B86" stroke-width="2.4" fill="none"/>') }; },
    leaf: function () { return { b: at13(-88, 0, 1, '<rect x="-30" y="-48" width="60" height="48" fill="#8EDB9F" stroke="#1F8F55" stroke-width="4"/><path d="M-40 -46 L0 -82 L40 -46Z" fill="#2FA866" stroke="#176B3E" stroke-width="4" stroke-linejoin="round"/><rect x="-10" y="-30" width="20" height="30" rx="8" fill="#176B3E"/>') }; },
    snow: function () { return { b: [[-92, -120], [-60, -84], [-104, -50], [70, -70], [96, -28]].map(function (p) { return tt9("❄", p[0], p[1], 24, "#fff", 700); }).join("") }; },
    bone: function () { return { f: at13(-86, 0, 1, '<path d="M-30 -20 H30 L36 0 H-36Z" fill="#E5533D" stroke="#A32A18" stroke-width="3.5" stroke-linejoin="round"/><ellipse cy="-20" rx="30" ry="7" fill="#7A1F2C" stroke="#A32A18" stroke-width="3"/>') + tt9("?", -86, -44, 32, "#E5533D", 800) }; },
    time: function () { return { b: at13(-82, -104, 1, '<circle r="29" fill="#fff" stroke="#6C4BD8" stroke-width="6"/><path d="M0 0 V-18 M0 0 L12 7" stroke="#1E2A4A" stroke-width="4.5" stroke-linecap="round"/><g fill="#1E2A4A"><circle cy="-22" r="2"/><circle cy="22" r="2"/><circle cx="-22" r="2"/><circle cx="22" r="2"/></g>') }; },
    play: function () { return { b: at13(-98, 0, 0.8, fig12("sk1", "Kim", 1)), f: at13(-58, -14, 0.6, '<circle r="21" fill="#E5533D" stroke="#A32A18" stroke-width="3.5"/><path d="M-20 -4 Q0 8 20 -4" stroke="#fff" stroke-width="6" fill="none"/>') }; },
    win: function () { return { f: at13(-84, 0, 1.1, '<path d="M-20 -58 H20 Q20 -24 0 -22 Q-20 -24 -20 -58Z" fill="#FFD84D" stroke="#C97A00" stroke-width="3.5"/><path d="M-20 -52 q-16 2 -8 14 q4 6 12 6 M20 -52 q16 2 8 14 q-4 6 -12 6 M0 -22 V-8 M-16 -4 H16" stroke="#C97A00" stroke-width="5" fill="none" stroke-linecap="round"/>') }; },
    stop: function () { return { b: at13(-84, -108, 1, '<g class="flt13"><ellipse rx="22" ry="14" fill="#4FA3E8" stroke="#1D3F86" stroke-width="3"/><circle cx="-20" cy="-9" r="10" fill="#4FA3E8" stroke="#1D3F86" stroke-width="3"/><path d="M-30 -9 l-10 3 l10 3Z" fill="#FFB020"/><circle cx="-23" cy="-11" r="2" fill="#1E2A4A"/><path d="M-4 -6 Q8 -34 22 -22 Q18 -6 8 0Z" fill="#7DC4F5" stroke="#1D3F86" stroke-width="3"/></g>') + '<path d="M-52 -118 h24 M-50 -106 h30 M-52 -94 h24" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' }; },
    sun: function () { return { b: at13(-80, -108, 1, '<g stroke="#F2A81D" stroke-width="5" stroke-linecap="round"><path d="M0 -36 V-44 M0 36 V44 M-36 0 H-44 M36 0 H44 M-26 -26 L-31 -31 M26 26 L31 31 M-26 26 L-31 31 M26 -26 L31 -31"/></g><circle r="28" fill="#FFD84D" stroke="#F2A81D" stroke-width="4"/>') }; },
    nice: function () { return { b: at13(-92, 0, 1, fig12("sb1", "Ben", 1.1)), f: at13(-50, 0, 0.9, PROP13.flower) }; }
  };
  function tr13() { var h = '<path d="M-124 -128 a18 18 0 0 1 28 -16 a24 24 0 0 1 44 0 a18 18 0 0 1 24 18 q0 10 -12 10 h-72 q-12 0 -12 -12Z" fill="#8FA3C0" stroke="#5B6B86" stroke-width="3"/>', i; for (i = 0; i < 12; i++) h += '<path d="M' + (-116 + i * 21) + " " + (-96 + (i % 3) * 26) + ' l-5 14" stroke="#2F6FD6" stroke-width="4" stroke-linecap="round"/>'; return h; }
  function sc13(id, k) { return SC13[id] ? SC13[id]()[k] || "" : ""; }
  // one line of sentence parts. els: { k: "t" text | "q" twin | "c" mark to set | "L" letter to set | "b" empty box, w, ... } → adds x (middle), returns { fs, els }
  function row13(els, maxW, fs, gap) {
    function W(e) { return e.k === "t" ? wid13(e.t, fs) + 6 : e.k === "q" ? fs * 1.06 : e.k === "c" ? fs * 1.22 : e.k === "b" ? fs * 1.3 : wid13(up13(e.t), fs) + fs * 0.6; }
    for (;;) { var t = 0; els.forEach(function (e, i) { e.w = W(e); t += e.w + (i ? (e.g == null ? gap : e.g) : 0); }); if (t <= maxW) break; fs *= 0.97; }
    var x = 300 - t / 2; els.forEach(function (e, i) { if (i) x += e.g == null ? gap : e.g; e.x = x + e.w / 2; x += e.w; }); return fs;
  }
  function gl13(x, y, s, n) { return gulp13("glp", x, y, s, { n: n }); }
  // the monster burps and one voice flies to the one who talks
  function burp13(x, y, tx, ty) { SFX.burp(); kick6("glpb", "brp13", T(700)); var o = document.createElementNS(NS, "g"); o.innerHTML = '<g id="vo13" class="mv" style="transform:translate(' + x + "px," + y + 'px)">' + tt9("♫", 0, 0, 44, "#E5533D", 800) + "</g>"; $("fx").appendChild(o.firstChild); moveTo("vo13", tx, ty, 0, T(650)); later(function () { rm("vo13"); sparkle(tx, ty, true); }, T(680)); }
  // the voice dial, after a right answer: tap a face and hear the same words in that voice
  function dialOn13(x, y, s, key, a, b, my, first) {
    add('<g id="dlw" class="pop">' + dial13("dl", x, y, s, "") + ["mouse", "giant", "robot"].map(function (k, i) { return '<g class="tapc dk13" data-v="' + k + '"><rect x="' + (x + (i * 44 - 66) * s) + '" y="' + (y - 72 * s) + '" width="' + 44 * s + '" height="' + 108 * s + '" fill="#fff" fill-opacity="0"/></g>'; }).join("") + "</g>"); top7();
    each(document.querySelectorAll(".dk13"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; var v = e.getAttribute("data-v"); setDial13("dl", v); SFX.click(); speak13(key, a, b, v); if (first) first(v); }); });
  }
  function setDial13(id, v) { var e = $(id), n; if (!e) return; n = e.querySelector(".ndl13"); n.style.transform = "rotate(" + VO13[v][2] + "deg)"; each(e.querySelectorAll("g > circle[r='15']"), function (c, i) { var on = ["mouse", "giant", "robot"][i] === v; c.setAttribute("fill", on ? "#FFD84D" : "#fff"); }); }
  function say13b(t, x, y) { var w = Math.max(70, wid13(t, 20) + 34); w = Math.min(w, 250); x = Math.max(12, Math.min(588 - w, x)); return bub13("bbl", x, y, w, 42, x + w * 0.3, y + 62, tt9(t, x + w / 2, y + 28, Math.min(20, 20 * 216 / Math.max(216, wid13(t, 20))), "#1E2A4A", 700), "pop"); }

  /* ================= game 1: Catch the Voice (also used for the child's own cartoon) ================= */
  function hold13(o, my, right) {
    var A = dlg13(o), W = A.ws, n = W.length, F, S = { busy: true, over: false, missed: false }, a = -1, b = -1, who = o.who, H = { l: [118, 176], r: [482, 176] };
    if (o.nomark) W[A.s1].a = ""; F = flow13(W, 300, 54, 540, 31, 46, 50); var two = F.rows.length > 1, SH = two ? 118 : 88; if (two) F = flow13(W, 300, 68, 540, 31, 46, 54); H.l[1] = H.r[1] = SH + 62;
    world(page13() + strip13(10, SH) + '<g id="bnd"></g><g id="wds">' + W.map(function (w, i) { return '<g id="tw' + i + '" class="tapc"><rect x="' + (F.p[i].l - 12) + '" y="' + (F.p[i].y - 24) + '" width="' + (F.p[i].w + 24) + '" height="48" fill="#fff" fill-opacity="0"/>' + tt9(w.t + w.a, F.p[i].x.toFixed(1), F.p[i].y + F.fs * 0.35, F.fs.toFixed(1), "#1E2A4A", 700) + "</g>"; }).join("") + "</g>" + panel13("pn", 170, SH + 22, 260, 302 - SH, o.place, gAt(300, 308, 1, sc13(o.id, "b")) + '<g id="tk13w"><g transform="translate(300 308)"><g id="tk13">' + act13("whk", who, two ? 1.35 : 1.6) + "</g></g></g>" + gAt(300, 308, 1, sc13(o.id, "f"))) + gl13(74, 322, 0.86, 4) + '<g id="bbs"></g>' + twinAt13("twl", "l", H.l[0], H.l[1], 1, "drag6") + twinAt13("twr", "r", H.r[0], H.r[1], 1, "drag6") + '<g id="fx"></g>');
    function P(s, i) { return s === "l" ? [F.p[i].l - 21, F.p[i].y - 5] : [F.p[i].r + 21, F.p[i].y - 5]; }
    function at(s) { var i = s === "l" ? a : b; return i < 0 ? H[s] : P(s, i); }
    function put() { [["l", a], ["r", b]].forEach(function (q) { var p = at(q[0]); moveTo("tw" + q[0], p[0], p[1], 0, T(180)); $("tw" + q[0] + "b").setAttribute("transform", q[1] < 0 ? "" : "scale(.82)"); }); draw(a, b); }
    function draw(x, y) { $("bnd").innerHTML = x >= 0 && y >= x ? band13("bd", F, x, y) : x >= 0 ? band13("bd", F, x, x) : y >= 0 ? band13("bd", F, y, y) : ""; }
    function near(s, x, y) { if (y > SH + 44) return -1; var k = -1, d = 1e9; W.forEach(function (_, i) { var p = P(s, i), q = Math.abs(p[0] - x) + Math.abs(p[1] - y) * 2; if (q < d) { d = q; k = i; } }); return k; }
    function set(s, i) { if (s === "l") { a = i; if (b >= 0 && b < a) b = -1; } else { b = i; if (a > b) a = -1; } put(); if (i >= 0) SFX.boing(); line(); if (a >= 0 && b >= 0) { S.busy = true; later(check, T(420)); } }
    function line() { var f = $("fs"); if (f) f.textContent = a >= 0 && b >= 0 ? text13(W, a, b) : W.map(function (w) { return w.t + w.a; }).join(" "); }
    S.can = function () { return !S.busy && !S.over && !locked() && my === run; };
    ["l", "r"].forEach(function (s) { drag12("tw" + s, function () { return at(s); }, S.can, function () { kick6("tw" + s + "b", "shk6", 500); SFX.squeak(); }, function (x, y) { set(s, near(s, x, y)); }, function (x, y) { var k = near(s, x, y); draw(s === "l" ? k : a, s === "l" ? b : k); }); });
    W.forEach(function (_, i) { $("tw" + i).addEventListener("click", function () { if (!S.can()) return; if (a < 0) set("l", i); else if (b < 0) set("r", i); else set(Math.abs(i - a) <= Math.abs(i - b) ? "l" : "r", i); }); });
    function check() {
      if (my !== run) return; $("bbs").innerHTML = say13b(W.slice(a, b + 1).map(function (w) { return w.t + w.a; }).join(" ").replace(/,$/, "."), 330, SH + 34);
      var ok = a === A.s0 && b === A.s1; if (ok) { S.over = true; burp13(74, 270, 300, 240); }
      speak13(o.voc, a, b, "", function () {
        if (ok) { SFX.ding(); confetti(14); kick6("tk13w", "hop7", T(1000)); right(S, A); return; }
        S.missed = true; SFX.buzz(); var N = D.GEN[a > A.s0 || b < A.s1 ? (a < A.s0 || b > A.s1 ? "w_both" : "w_less") : "w_more"]; bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; $("bbs").innerHTML = ""; S.busy = false; });
      });
    }
    line(); S.open = function () { S.busy = false; }; S.A = A;
    window.__c = function () { return { can: S.can(), a: a, b: b, s0: A.s0, s1: A.s1, n: n, L: W.map(function (_, i) { return [P("l", i), P("r", i)]; }), at: [at("l"), at("r")] }; };
    return S;
  }
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run;
    panel.innerHTML = taskHTML("Hold the words that <b>somebody says</b>!", "拖动引号双胞胎，抱住说出来的话！也可以点第一个词和最后一个词。", paper12());
    var S = hold13(it, my, function (S, A) { var G = D.GEN.ok1; good(G[1], G[2] + it.zh); mark(!S.missed, rc("cv-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.full)); $("fs").innerHTML = '<b class="fixed">' + it.full + "</b>"; dialOn13(520, 284, 0.98, it.voc, A.s0, A.s1, my); say(G[0]); nextBtn(function () { playG1(r + 1, done); }); });
    sayAll(first ? ["i1", "mo1"] : [], done9(my, S.open));
  }

  /* ================= game 2: Flip It ================= */
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, busy = true, over = false, missed = false, flipped = false, f = it.f, sp = up13(it.sp).split(" "), oT = f ? it.vb + " " + it.who + "." : up13(it.who) + " " + it.vb + ",", oS = "“" + sp.join(" ") + (f && it.p === "." ? "," : it.p) + "”", fs = 31, wS, wT, els = [];
    for (;;) { wS = wid13(oS, fs) + 34; wT = wid13(oT, fs) + 34; if (wS + wT + 12 <= 568) break; fs *= 0.97; }
    var x0 = 300 - (wS + wT + 12) / 2, xs = f ? x0 + wS / 2 : x0 + wT + 12 + wS / 2, xt = f ? x0 + wS + 12 + wT / 2 : x0 + wT / 2, Y = 58;
    function blk(id, x, w, t, c, cl) { return '<g id="' + id + '" class="mv ' + (cl || "") + '" style="transform:translate(' + x + "px," + Y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="-27" width="' + w + '" height="54" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="4"/>' + tt9(t, 0, fs * 0.35, fs.toFixed(1), "#1E2A4A", 700) + "</g></g>"; }
    world(page13(["#FFE08A", "#FFD36B", "#FFF0BF"]) + '<g id="stp">' + strip13(10, 96) + '</g>' + panel13("pn", 170, 122, 260, 198, it.place, gAt(300, 308, 1, sc13(it.id, "b")) + '<g transform="translate(300 312)"><path d="M-72 -26 H72" stroke="#2F6FD6" stroke-width="9" stroke-linecap="round"/><path d="M-60 -24 L-66 0 M60 -24 L66 0" stroke="#1D3F86" stroke-width="6" stroke-linecap="round"/></g><g transform="translate(300 284)"><g id="acr"><g id="tk13">' + act13("whk", it.who, 1.25) + "</g></g></g>" + gAt(300, 308, 1, sc13(it.id, "f"))) + gl13(78, 322, 0.86, 3) + '<g id="wds">' + blk("bS", xs, wS, oS, ["#fff", "#5B6B86"]) + blk("bT", xt, wT, oT, ["#D9C2FF", "#6C4BD8"], "drag6") + '</g><g id="bbs"></g><g id="clw"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Drag the <b>purple</b> part to the other side!", "把紫色的部分拖到另一边，句子就会翻跟头！也可以直接点它。", paper12(it.old));
    function can() { return !busy && !over && !locked() && my === run; }
    function flip() {
      busy = true; flipped = true; SFX.whoosh(); moveTo("bT", f ? x0 + wT / 2 : x0 + wS + 12 + wT / 2, Y, 0, T(500)); moveTo("bS", f ? x0 + wT + 12 + wS / 2 : x0 + wS / 2, Y, 0, T(500)); kick6("bTb", "flp13", T(800)); kick6("bSb", "flp13", T(800)); kick6("acr", "flp13", T(800)); later(SFX.boing, T(500));
      later(function () { if (my !== run) return; build(); puff(200, 60); puff(400, 60); SFX.pop(); $("clw").innerHTML = '<g id="clt" class="tapc pop">' + clap10("clb", 516, 262, 1.05, "Action!") + '<rect x="454" y="196" width="124" height="116" fill="#fff" fill-opacity="0"/></g>'; $("clt").addEventListener("click", go); panel.querySelector(".task").innerHTML = "Fix the <b>marks</b> and the <b>letters</b>. Then tap <b>Action</b>!<small>点一点空格换标点，点一点词换大小写。改好了就点场记板！</small>"; busy = false; }, T(850));
    }
    function build() {
      var rest = sp.slice(1).join(" "), m = it.p === "." ? { k: "c", v: "", want: f ? "." : ",", why: f ? "c_end" : "c_in", g: 2 } : { k: "t", t: it.p, g: 0 };
      els = f ? [{ k: "t", t: up13(it.who) + " " + it.vb }, { k: "c", v: "", want: ",", why: "c_tag", g: 2 }, { k: "q", s: "l" }, { k: "L", t: sp[0], big: false, want: true, why: "c_cap", g: 2 }] : [{ k: "q", s: "l" }, { k: "L", t: sp[0], big: false, want: true, why: "c_cap", g: 2 }];
      if (rest) els.push({ k: "t", t: rest }); els.push(m, { k: "q", s: "r", g: 2 });
      if (!f) els.push({ k: "L", t: it.vb, big: true, want: false, why: "c_low" }, { k: "t", t: it.who }, { k: "c", v: "", want: ".", why: "c_end", g: 2 });
      fs = row13(els, 566, 31, 11);
      $("wds").innerHTML = els.map(function (e, i) { return '<g id="el' + i + '" class="' + (e.k === "c" || e.k === "L" ? "tapc" : "") + '" transform="translate(' + e.x.toFixed(1) + " " + Y + ')">' + el(e) + "</g>"; }).join("");
      els.forEach(function (e, i) { if (e.k === "c" || e.k === "L") $("el" + i).addEventListener("click", function () { if (!can()) return; if (e.k === "c") e.v = e.v === "," ? "." : ","; else e.big = !e.big; e.w0 = 0; SFX.click(); $("el" + i).innerHTML = '<g class="grw12">' + el(e) + "</g>"; line(); }); }); line();
    }
    function word(e) { return e.big ? up13(e.t) : e.t.charAt(0).toLowerCase() + e.t.slice(1); }
    function el(e) {
      var h = fs * 1.5; if (e.k === "t") return tt9(e.t, 0, fs * 0.35, fs.toFixed(1), "#1E2A4A", 700); if (e.k === "q") return '<g transform="translate(0 ' + -fs * 0.2 + ')">' + twin13(e.s, fs / 38) + "</g>";
      var c = e.w0 === 1 ? ["#FFE68A", "#F2A81D"] : e.w0 === 2 ? ["#CDF2DA", "#1F8F55"] : ["#F1EBFF", "#6C4BD8"], w = e.k === "c" ? e.w : e.w - 4, b = '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3.5"/><rect x="' + -w / 2 + '" y="-40" width="' + w + '" height="80" fill="#fff" fill-opacity="0"/>';
      if (e.k === "L") return b + tt9(word(e), 0, fs * 0.35, fs.toFixed(1), "#1E2A4A", 700);
      return b + (e.v ? '<g transform="translate(0 2) scale(' + fs / 24 + ')">' + ball13(e.v).replace(/<circle r="24"[^>]*>/, "") + "</g>" : "");
    }
    function line() { var t = "", i, e, p = ""; for (i = 0; i < els.length; i++) { e = els[i]; var s = e.k === "q" ? (e.s === "l" ? "“" : "”") : e.k === "c" ? e.v : e.k === "L" ? word(e) : e.t; t += (i && !(e.k === "c" || (e.k === "q" && e.s === "r") || p === "“" || (e.k === "t" && /^[?!]$/.test(e.t))) ? " " : "") + s; p = s; } $("fs").textContent = t; }
    function go() {
      if (!can()) return; busy = true; cls("clb", "clp"); SFX.clap(); var w = -1, i; for (i = 0; i < els.length; i++) { var e = els[i]; if (e.k === "c" ? e.v !== e.want : e.k === "L" ? e.big !== e.want : false) { w = i; break; } }
      later(function () {
        if (my !== run) return;
        if (w < 0) { over = true; burp13(78, 270, 300, 230); els.forEach(function (e, i) { e.w0 = 2; if (e.k === "c" || e.k === "L") $("el" + i).innerHTML = '<g class="grw12">' + el(e) + "</g>"; }); $("fs").innerHTML = '<b class="fixed">' + it.full + "</b>"; SFX.ding(); confetti(14); var A = dlg13(it), G = D.GEN.ok2; good(G[1], G[2] + it.zh); mark(!missed, rc("fl-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.full)); $("bbs").innerHTML = say13b(up13(it.sp) + it.p, 330, 134); rm("clt"); dialOn13(520, 284, 0.98, it.voc, A.s0, A.s1, my); kick6("acr", "flp13", T(800)); speak13(it.voc, A.s0, A.s1, "", function () { say(G[0]); }); nextBtn(function () { playG2(r + 1, done); }); return; }
        missed = true; SFX.buzz(); els[w].w0 = 1; $("el" + w).innerHTML = '<g class="jit10">' + el(els[w]) + "</g>"; $("bbs").innerHTML = say13b(". . .", 330, 134); kick6("glpb", "brp13", T(700)); var N = D.GEN[els[w].why]; bad(N[1], N[2]); say(N[0], function () { if (my !== run) return; $("bbs").innerHTML = ""; cls("clb", "clp", false); busy = false; });
      }, T(450));
    }
    drag12("bT", function () { return [xt, Y]; }, function () { return can() && !flipped; }, function () { flip(); }, function (x) { if (f ? x < xs + wS * 0.2 : x > xs - wS * 0.2) flip(); else moveTo("bT", xt, Y, 0, T(250)); });
    window.__f = function () { return { can: can(), flipped: flipped, els: els.map(function (e) { return { k: e.k, v: e.v, want: e.want, big: e.big, x: e.x }; }), xt: xt, to: f ? x0 + 10 : 590 - x0, Y: Y }; };
    sayAll(first ? ["i2", "mo2"] : [], done9(my, function () { busy = false; }));
  }

  /* ================= game 3: Mark Slingshot (also used for the child's own cartoon) ================= */
  function shoot13(o, my, right) {
    var S = { busy: true, over: false, missed: false, gone: {} }, m = o.p === "." ? (o.f ? "." : ",") : o.p, sp = up13(o.sp), at = o.at || "in", M = [",", ".", "?", "!"], BX = [92, 190, 410, 508], BY = 288, want = o.mk || o.p, els, fs, gi, SX = 300, SY = 334, sc = 1.02;
    if (o.own) want = m;
    els = o.f ? (at === "tag" ? [{ k: "t", t: up13(o.who) + " " + o.vb }, { k: "b", g: 2 }] : [{ k: "t", t: up13(o.who) + " " + o.vb + "," }]).concat([ { k: "q", s: "l" }, { k: "t", t: at === "in" ? sp : sp + m, g: 2 }].concat(at === "in" ? [{ k: "b", g: 2 }] : [], [{ k: "q", s: "r", g: 2 }])) : [{ k: "q", s: "l" }, { k: "t", t: at === "in" ? sp : sp + m, g: 2 }].concat(at === "in" ? [{ k: "b", g: 2 }] : [], [{ k: "q", s: "r", g: 2 }]).concat(at === "end" ? [{ k: "t", t: o.vb + " " + o.who }, { k: "b", g: 2 }] : [{ k: "t", t: o.vb + " " + o.who + "." }]);
    fs = row13(els, 560, 32, 11); els.forEach(function (e, i) { if (e.k === "b") gi = i; }); var gx = els[gi].x, gy = 52;
    var emo = o.vb === "shouted" ? "hop7" : "";
    world(page13(["#C9B6F5", "#B9A2F0", "#DDD0FB"]) + strip13(8, 88) + '<g id="wds">' + els.map(function (e, i) { return '<g id="el' + i + '" transform="translate(' + e.x.toFixed(1) + ' 52)">' + (e.k === "t" ? tt9(e.t, 0, fs * 0.35, fs.toFixed(1), "#1E2A4A", 700) : e.k === "q" ? '<g transform="translate(0 ' + -fs * 0.2 + ')">' + twin13(e.s, fs / 38) + "</g>" : '<rect x="' + -e.w / 2 + '" y="' + -fs * 0.75 + '" width="' + e.w + '" height="' + fs * 1.5 + '" rx="9" fill="#FFF1C7" stroke="#F2A81D" stroke-width="4"/>') + "</g>"; }).join("") + "</g>" + '<g id="lst" class="tapc">' + panel13("pn", 186, 106, 228, 146, o.place, gAt(300, 242, 0.92, sc13(o.id, "b")) + '<g id="tk13w"><g transform="translate(300 242)"><g id="tk13">' + act13("whk", o.who, 1.18) + "</g></g></g>" + gAt(300, 242, 0.92, sc13(o.id, "f"))) + '<g transform="translate(394 126)"><circle r="16" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><path d="M-9 -4 H-4 L3 -10 V10 L-4 4 H-9Z" fill="#2F6FD6"/><path d="M7 -5 q5 5 0 10" stroke="#1D3F86" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></g>' + gl13(80, 232, 0.86, 3) + sling13(SX, SY, sc) + '<g id="bds"></g>' + M.map(function (q, i) { return '<g id="bl' + i + '" class="mv drag6" style="transform:translate(' + BX[i] + "px," + BY + 'px)"><g id="bl' + i + 'b">' + ball13(q, 1.12) + '</g><rect x="-36" y="-36" width="72" height="72" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="fx"></g>');
    function rest() { $("bds").innerHTML = bands13(SX, SY, sc, SX, SY - 50); } rest();
    S.can = function () { return !S.busy && !S.over && !locked() && my === run; };
    function shoot(i) {
      S.busy = true; SFX.whoosh(); rest(); SFX.boing(); moveTo("bl" + i, gx, gy, 0, T(260));
      later(function () {
        if (my !== run) return;
        if (M[i] === want) {
          S.over = true; $("el" + gi).innerHTML = '<g class="grw12"><rect x="' + -els[gi].w / 2 + '" y="' + -fs * 0.75 + '" width="' + els[gi].w + '" height="' + fs * 1.5 + '" rx="9" fill="#CDF2DA" stroke="#1F8F55" stroke-width="4"/><g transform="translate(0 2) scale(' + fs / 24 + ')">' + ball13(want).replace(/<circle r="24"[^>]*>/, "") + "</g></g>"; rm("bl" + i); sparkle(gx, gy, true); SFX.ding(); burp13(80, 180, 300, 190); confetti(14); right(S); return;
        }
        S.missed = true; S.gone[i] = 1; SFX.buzz(); moveTo("bl" + i, 80, 164, 0, T(420)); later(function () { kick6("glpb", "brp13", T(700)); SFX.honk(); moveTo("bl" + i, BX[i], BY, 0, T(700)); }, T(700));
        var N = D.GEN[want === "?" ? "c_ask" : want === "!" ? "c_loud" : M[i] === "?" ? "n_ask" : M[i] === "!" ? "n_loud" : at === "tag" ? "c_tag" : at === "end" ? "c_end" : "c_in"]; bad(N[1], N[2]); say(N[0], function () { if (my === run) S.busy = false; });
      }, T(280));
    }
    M.forEach(function (_, i) { drag12("bl" + i, function () { return [BX[i], BY]; }, S.can, function () { S.busy = true; moveTo("bl" + i, SX, SY - 44, 0, T(200)); later(function () { if (my !== run) return; $("bds").innerHTML = bands13(SX, SY, sc, SX, SY - 30); later(function () { if (my === run) shoot(i); }, T(220)); }, T(210)); }, function (x, y) { if (Math.abs(x - BX[i]) + Math.abs(y - BY) < 24) { rest(); moveTo("bl" + i, BX[i], BY, 0, T(200)); } else shoot(i); }, function (x, y) { $("bds").innerHTML = bands13(SX, SY, sc, x, y); }); });
    function hear(f) { S.busy = true; speak13(o.voc, 0, D.T[o.voc].length - 1, "", function () { if (my !== run) return; if (emo) kick6("tk13w", emo, T(700)); S.busy = false; if (f) f(); }); }
    $("lst").addEventListener("click", function () { if (S.can()) hear(); });
    S.open = function () { S.busy = false; }; S.hear = hear;
    window.__s = function () { return { can: S.can(), M: M, want: want, B: BX.map(function (x) { return [x, BY]; }), over: S.over }; };
    return S;
  }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run;
    panel.innerHTML = taskHTML("<b>Listen!</b> Then shoot the right mark!", "听一听语气，拉弹弓，把对的标点射进空格！点图可以再听一遍。", paper12(it.s.replace("___", '<b class="gap">__</b>')));
    var S = shoot13(it, my, function (S) { var A = dlg13(it), G = D.GEN.ok3; good(G[1], G[2] + it.zh); mark(!S.missed, rc("ms-" + it.id, it.tag, it.q, it.opts.slice(), it.ans, it.full)); $("fs").innerHTML = '<b class="fixed">' + it.full + "</b>"; dialOn13(520, 214, 0.9, it.voc, A.s0, A.s1, my); say(G[0]); nextBtn(function () { playG3(r + 1, done); }); });
    sayAll(first ? ["i3", "mo3"] : [], done9(my, function () { S.hear(); }));
  }

  /* ================= game 4: Joke Theatre ================= */
  function pr13(x, y, s, h) { return gAt(x, y, s || 1, h); }
  var PROP13 = {
    bowl: '<path d="M-58 0 H58 M-46 0 V26 M46 0 V26" stroke="#8A5A20" stroke-width="8" stroke-linecap="round"/><path d="M-32 -26 H32 Q30 -4 12 -4 H-12 Q-30 -4 -32 -26Z" fill="#fff" stroke="#5B6B86" stroke-width="3.5"/><ellipse cy="-26" rx="32" ry="8" fill="#F2A03C" stroke="#5B6B86" stroke-width="3"/>',
    fly: '<g class="flt13"><ellipse cx="-6" cy="-6" rx="7" ry="4" fill="#CFE6FF" stroke="#1E2A4A" stroke-width="1.5" transform="rotate(30 -6 -6)"/><ellipse cx="6" cy="-6" rx="7" ry="4" fill="#CFE6FF" stroke="#1E2A4A" stroke-width="1.5" transform="rotate(-30 6 -6)"/><ellipse rx="7" ry="5" fill="#1E2A4A"/><circle cx="6" cy="-1" r="1.8" fill="#fff"/></g>',
    clock: '<circle cy="-34" r="34" fill="#fff" stroke="#E5533D" stroke-width="7"/><path d="M0 -34 V-56 M0 -34 L15 -26" stroke="#1E2A4A" stroke-width="5" stroke-linecap="round"/><g fill="#1E2A4A"><circle cy="-61" r="2.5"/><circle cy="-7" r="2.5"/><circle cx="-27" cy="-34" r="2.5"/><circle cx="27" cy="-34" r="2.5"/></g>',
    crumb: '<ellipse cy="-3" rx="30" ry="7" fill="#fff" stroke="#5B6B86" stroke-width="3"/><path d="M-7 -5 V-15 H7 V-5Z" fill="#FFB3C7" stroke="#C2486B" stroke-width="2.5"/><path d="M0 -15 V-22" stroke="#2F6FD6" stroke-width="3"/>',
    comp: '<rect x="-36" y="-58" width="72" height="50" rx="6" fill="#33437F" stroke="#1E2A4A" stroke-width="3.5"/><rect x="-29" y="-51" width="58" height="36" rx="3" fill="#A6E3FA"/><path d="M-12 -8 H12 L16 0 H-16Z" fill="#5B6B86" stroke="#1E2A4A" stroke-width="3"/><path d="M34 -4 q14 -10 20 2" stroke="#1E2A4A" stroke-width="2.5" fill="none"/><ellipse cx="58" cy="0" rx="10" ry="7" fill="#fff" stroke="#1E2A4A" stroke-width="3"/>',
    bed: '<path d="M-66 0 V-44 M66 0 V-26" stroke="#8A5A20" stroke-width="8" stroke-linecap="round"/><rect x="-64" y="-26" width="128" height="18" rx="6" fill="#fff" stroke="#5B6B86" stroke-width="3"/><rect x="-60" y="-38" width="34" height="16" rx="7" fill="#CFE6FF" stroke="#5B6B86" stroke-width="3"/>',
    fridge: '<rect x="-42" y="-122" width="84" height="122" rx="8" fill="#DDF3FF" stroke="#5B6B86" stroke-width="5"/><path d="M42 -120 L66 -108 V-2 L42 0Z" fill="#fff" stroke="#5B6B86" stroke-width="4" stroke-linejoin="round"/><path d="M-38 -94 H38" stroke="#A9C6DD" stroke-width="4"/>',
    flower: '<path d="M0 0 V-34 M0 -10 q12 -10 16 -4 q-4 10 -16 8" stroke="#2E7D3B" stroke-width="5" fill="none"/><g fill="#FF9BB3" stroke="#C2486B" stroke-width="2"><circle cx="-10" cy="-40" r="8"/><circle cx="10" cy="-40" r="8"/><circle cy="-50" r="8"/><circle cy="-31" r="8"/></g><circle cy="-40" r="7" fill="#FFD84D"/>'
  };
  // the three pictures of a joke: before, somebody talks, the punch line. (0, 0) = middle of the ground, about 180 wide
  var JOKE13 = {
    soup: function (n) { return pr13(-34, 0, 1, n ? '<g id="' + (n === 1 ? "tka" : "tkb") + '">' + fig12("jf" + n, "frog", 1.2) + "</g>" : fig12("jf0", "frog", 1.2)) + pr13(34, -22, 0.8, PROP13.bowl) + pr13(34, n === 2 ? -72 : -50, 1, PROP13.fly); },
    clock: function (n) { return pr13(34, 0, 1.1, PROP13.clock) + pr13(34, -72, 1, n === 2 ? '<g id="tkb">' + mo(0, 0, 0.6) + "</g>" : mo(0, 0, 0.6)) + (n < 2 ? pr13(-48, 0, 1, (n ? '<g id="tka">' : "<g>") + fig12("jb" + n, "Ben", 1.15) + "</g>") : ""); },
    cake: function (n) { return n < 2 ? pr13(40, -24, 1, PROP13.crumb) + pr13(40, 0, 1, '<path d="M-34 -24 H34 M-26 -24 V0 M26 -24 V0" stroke="#8A5A20" stroke-width="7" stroke-linecap="round"/>') + pr13(-40, 0, 1, (n ? '<g id="tka">' : "<g>") + fig12("jk" + n, "Kim", 1.2) + "</g>") : pr13(0, 0, 1, '<g id="tkb">' + fig12("jd", "dog", 1.4) + "</g>") + pr13(62, -44, 0.55, gift12("cake", 1)); },
    comp: function (n) { return pr13(30, -24, 0.9, PROP13.comp) + '<path d="M-14 -22 H88 M-6 -22 V0 M80 -22 V0" stroke="#8A5A20" stroke-width="7" stroke-linecap="round"/>' + (n === 2 ? pr13(-46, 0, 1.1, '<g id="tkb">' + fig12("jc", "cat", 1.2) + "</g>") : pr13(-52, 0, 1, (n ? '<g id="tka">' : "<g>") + fig12("jm" + n, "Mia", 1.15) + "</g>") + (n ? "" : pr13(-4, 0, 0.7, fig12("jc0", "cat", 1)))); },
    wet: function (n) { return n === 2 ? pr13(0, 0, 1, '<g id="tkb">' + fig12("jw", "duck", 1.9) + "</g>") + '<ellipse cy="4" rx="60" ry="8" fill="#6DB8F0"/>' : pr13(48, 0, 1, fig12("jw" + n, "duck", 1.3)) + pr13(-36, 0, 1, (n ? '<g id="tka">' : "<g>") + fig12("jn" + n, "Ben", 1.1) + "</g>") + pr13(-14, -34, 1, umb9(0, 0)); },
    bed: function (n) { return pr13(26, 0, 0.95, PROP13.bed + '<g transform="translate(-42 -34) scale(.8)"><circle cy="-6" r="15" fill="#FFD9B8"/><path d="M-15 -8 Q0 -30 15 -8 Q0 -16 -15 -8Z" fill="#1E2A4A"/>' + (n === 2 ? '<circle cx="-5" cy="-5" r="2.4" fill="#1E2A4A"/><circle cx="6" cy="-5" r="2.4" fill="#1E2A4A"/>' : '<path d="M-8 -5 h6 M3 -5 h6" stroke="#1E2A4A" stroke-width="2.4"/>') + (n === 2 ? '<g id="tkb"><ellipse cy="3" rx="5" ry="3.6" fill="#A32A18"/></g>' : '<path d="M-3 3 h6" stroke="#A32A18" stroke-width="2.4"/>') + '</g><path d="M-26 -34 Q20 -50 64 -30 V-8 H-26Z" fill="#7DBDF2" stroke="#2F6FD6" stroke-width="3"/>') + (n < 2 ? pr13(-62, 0, 1, (n ? '<g id="tka">' : "<g>") + fig12("jz" + n, "Mia", 1.05) + "</g>") : ""); },
    ice: function (n) { return n === 2 ? pr13(0, 0, 1.08, PROP13.fridge) + pr13(0, -2, 1, '<g id="tkb">' + sman9(1.25) + "</g>") : pr13(34, 0, 0.95, PROP13.fridge) + pr13(34, -2, 1, sman9(0.95)) + pr13(-52, 0, 1, (n ? '<g id="tka">' : "<g>") + fig12("ji" + n, "Kim", 1.15) + "</g>"); },
    hide: function (n) { return (n === 2 ? pr13(48, 0, 1, mo(0, 0, 0.7)) : pr13(20, 0, 1, (n ? '<g id="tka">' : "<g>") + mo(0, 0, 0.95) + "</g>")) + pr13(n === 2 ? 48 : 20, 2, n === 2 ? 0.8 : 1.1, PROP13.flower) + (n === 2 ? pr13(-34, 0, 1, '<g id="tkb">' + fig12("jh", "dog", 1.2) + "</g>") : n ? "" : pr13(-60, 0, 0.6, fig12("jh0", "dog", 1))); }
  };
  function units13(o, err) { // the parts of the sentence that can be tapped; hit = the mistake
    var sp = up13(o.sp).split(" "), m = o.p === "." ? (o.f ? "." : ",") : o.p, S = [], n = sp.length, vb = err === "said" ? up13(o.vb) : o.vb, wh = (o.f ? up13(o.who) : o.who).split(" ");
    sp.forEach(function (w, i) { var t = i ? w : err === "cap" ? w.charAt(0).toLowerCase() + w.slice(1) : w; if (i === n - 1) t += err === "in" ? "." : err === "dbl" ? m + "," : err === "out" ? "" : m; S.push({ k: "t", t: t, y: i === n - 1 ? "y_mark" : "y_word", hit: (err === "cap" && !i) || ((err === "in" || err === "dbl" || err === "out") && i === n - 1), g: i ? null : 2 }); });
    var Q = [{ k: "q", s: "l", y: "y_twin" }].concat(S, [{ k: "q", s: "r", y: "y_twin", g: 2, hit: err === "out" }]); if (err === "out") Q.push({ k: "t", t: ",", hit: true, g: 0 });
    return o.f ? wh.map(function (w) { return { k: "t", t: w, y: "y_word" }; }).concat([{ k: "t", t: o.vb + (err === "tag" ? "" : ","), y: "y_mark", hit: err === "tag" }], Q) : Q.concat([{ k: "t", t: vb, y: "y_word", hit: err === "said" }], wh.map(function (w, i) { return { k: "t", t: w + (i === wh.length - 1 ? "." : ""), y: i === wh.length - 1 ? "y_mark" : "y_word" }; }));
  }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, last = r === R4.length - 1, busy = true, over = false, missed = false, els, fs, PX = [66, 226, 386], J = JOKE13[it.id];
    function put(e, f, col) { els = e; fs = row13(els, 556, 30, 10); $("wds").innerHTML = els.map(function (e, i) { return '<g id="el' + i + '" class="' + (f ? "tapc" : "") + '" transform="translate(' + e.x.toFixed(1) + ' 58)"><rect x="' + (-e.w / 2 - 4) + '" y="-38" width="' + (e.w + 8) + '" height="76" fill="#fff" fill-opacity="0"/><g id="el' + i + 'b">' + (e.k === "q" ? '<g transform="translate(0 ' + -fs * 0.2 + ')">' + twin13(e.s, fs / 38) + "</g>" : tt9(e.t, 0, fs * 0.35, fs.toFixed(1), col || "#1E2A4A", 700)) + "</g></g>"; }).join(""); if (f) els.forEach(function (e, i) { $("el" + i).addEventListener("click", function () { f(e, i); }); }); }
    world(hall10() + '<rect x="16" y="22" width="568" height="72" rx="14" fill="#fff" stroke="#FFD84D" stroke-width="5"/>' + PX.map(function (x, i) { return '<g id="jp' + i + '">' + panel13("jq" + i, x, 112, 148, 152, it.place, '<g transform="translate(' + (x + 74) + ' 252) scale(.9)">' + (i < 2 ? J(i) : "") + "</g>") + "</g>"; }).join("") + '<g id="cvr"><rect x="389" y="115" width="142" height="146" rx="4" fill="#C23A4B" stroke="#7A1F2C" stroke-width="3"/><path d="M412 116 V260 M436 116 V260 M484 116 V260 M508 116 V260" stroke="#7A1F2C" stroke-width="3"/><circle cx="460" cy="188" r="26" fill="#FFD84D" stroke="#C97A00" stroke-width="4"/>' + tt9("?", 460, 201, 36, "#7A1F2C", 800) + '</g><g id="wds"></g>' + [70, 180, 300, 420, 530].map(function (x, i) { return '<g id="ad' + i + '"><g transform="translate(' + x + ' 340)">' + fig12("adk" + i, ["frog", "Mia", "duck", "Ben", "cat"][i], 0.72) + "</g></g>"; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = taskHTML("Find the <b>one mistake</b> and tap it!", "找出唯一写错的地方，点一下！改好了就能看完笑话。", paper12());
    $("fs").textContent = it.wrong;
    function can() { return !busy && !over && !locked() && my === run; }
    function tap(e, i) {
      if (!can() || e.gone) return; busy = true;
      if (e.hit) {
        over = true; var u0 = 0; while (!els[u0].hit) u0++; SFX.ding(); mark(!missed, rc("jt-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.full)); put(units13(it, ""), null); var ft = $("el" + u0).querySelector("text"); if (ft) lamp13(ft, it.err === "cap" || it.err === "said" ? 0 : ft.textContent.length - 1); sparkle(e.x, 58, true); $("fs").innerHTML = '<b class="fixed">' + it.full + "</b>"; var N = D.GEN["c_" + it.err] || D.GEN[it.err === "out" ? "c_in" : "c_low"], n = D.T[it.voc].length, B = it.b, nb = D.T[B.voc].length;
        good(N[1], N[2] + it.zh); say(N[0], function () {
          if (my !== run) return; talk("tka"); speak13(it.voc, 0, n - 1, "", function () {
            off("tka"); SFX.fanfare(); moveUp(); $("jq2i").innerHTML = '<g transform="translate(460 252) scale(.9)">' + J(2) + "</g>"; put(units13(B, ""), null, "#6C2FA8"); $("fs").innerHTML = '<b class="fixed">' + it.full + "<br>" + B.full + "</b>";
            later(function () { talk("tkb"); speak13(B.voc, 0, nb - 1, "", function () { off("tkb"); laugh(); note('<span class="ok">😂</span> ' + B.full + ' <span class="zhs">' + B.zh + "</span>"); nextBtn(function () { if (last) own13(done); else playG4(r + 1, done); }); }); }, T(700));
          });
        }); return;
      }
      missed = true; e.gone = 1; SFX.buzz(); kick6("el" + i + "b", "shk6", T(500)); var q = D.GEN[e.y]; bad(q[1], q[2]); say(q[0], function () { if (my === run) busy = false; });
    }
    function talk(id) { cls(id, "tlk13"); } function off(id) { cls(id, "tlk13", false); }
    function moveUp() { var c = $("cvr"); c.style.transition = "transform " + T(500) + "ms ease-in"; void c.getBoundingClientRect(); c.style.transformBox = "fill-box"; c.style.transformOrigin = "50% 0"; c.style.transform = "scaleY(.02)"; later(function () { rm("cvr"); }, T(520)); }
    function laugh() { SFX.haha(); later(SFX.haha, 700); confetti(20); [0, 1, 2, 3, 4].forEach(function (i) { later(function () { kick6("ad" + i, "hop7", T(1200)); }, i * 90); }); fx('<g class="pop">' + tt9("HA HA HA!", 476, 283, 17, "#fff", 800) + "</g>"); }
    put(units13(it, it.err), tap);
    window.__j = function () { return { can: can(), over: over, els: els.map(function (e) { return { x: e.x, hit: !!e.hit, gone: !!e.gone }; }) }; };
    sayAll(first ? ["i4", "mo4"] : [], done9(my, function () { busy = false; }));
  }

  /* ---------- the child's own cartoon: one choice after each game ---------- */
  var PICK13 = [["w", ["frog", "dog", "mo"], "Who is the <b>star</b>?", "谁是主角？"], ["pl", ["park", "night", "snow"], "Pick a <b>place</b>!", "选一个地点！"], ["l", ["fly", "cake", "pizza"], "What does your star <b>say</b>?", "主角说什么话？"], ["v", ["mouse", "giant", "robot"], "Pick a <b>voice</b>! Tap to hear it.", "选一个声音！点一下就能听。"]], LN13 = { fly: "I can fly!", cake: "Where is my cake?", pizza: "I like pizza." };
  function ownIt13() { return D.OWN[(my13.w || "frog") + (my13.l || "fly")]; }
  // the star in the cartoon; feet at (0, 0). on = the show has started
  function star13(on, s) {
    var l = my13.l, w = my13.w || "frog", h = fig12("own", w, s || 1.5);
    if (!l) return h; if (l === "fly") return '<g class="' + (on ? "fly13" : "") + '"><path d="M-8 -56 Q-84 -56 -88 -4 Q-46 -22 -4 -22Z" fill="#E5533D" stroke="#A32A18" stroke-width="3.5" stroke-linejoin="round"/>' + h + "</g>"; if (l === "cake") return h + (on ? '<g class="hid13">' + gAt(-74, 0, 0.8, gift12("cake", 1)) + "</g>" : ""); return h + gAt(66, -12, 1.2, pizza12(1)) + (on ? gAt(66, -34, 1, '<g class="flt13">' + tt9("♥", 0, 0, 24, "#E5533D", 800) + "</g>") : "");
  }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK13[i], chosen = false; bag.push(i);
    gtitle.innerHTML = "<b>🎬 My cartoon</b><span>我的动画片</span>";
    function art(v) { return i === 0 ? gAt(0, 34, 1, fig12("pk" + v, v, 0.85)) : i === 1 ? '<g transform="translate(0 26) scale(.6)"><clipPath id="kq' + v + '"><rect x="-98" y="-104" width="196" height="122" rx="10"/></clipPath><g clip-path="url(#kq' + v + ')">' + back9(v) + "</g></g>" : i === 2 ? bub13("pb" + v, -72, -26, 144, 42, -40, 34, tt9(LN13[v], 0, 2, Math.min(19, 19 * 128 / Math.max(128, wid13(LN13[v], 19))), "#1E2A4A", 700)) : gAt(0, 2, 1.9, dial13("dz" + v, 0, 0, 1, "").match(/<g transform="translate\([^)]*\)"><circle r="15"[\s\S]*?<\/g>/g)[["mouse", "giant", "robot"].indexOf(v)].replace(/translate\([^)]*\)/, "translate(0 0)")); }
    function draw() {
      world(page13() + panel13("pv", 24, 30, 340, 272, my13.pl || "park", '<g transform="translate(194 286)">' + (my13.w || i ? star13(0, 1.7) : "") + "</g>") + (my13.l && i > 1 ? say13b(LN13[my13.l], Math.min(180, 350 - Math.max(70, wid13(LN13[my13.l], 20) + 34)), 44) : "") + K[1].map(function (v, j) { var on = my13[K[0]] === v && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(484 ' + (62 + j * 102) + ')"><rect x="-84" y="-46" width="168" height="92" rx="14" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFD84D") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(v) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my13[K[0]] = K[1][+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(194, 200, true); if (i === 3) { var o = ownIt13(), A = dlg13(o); speak13(o.voc, A.s0, A.s1, my13.v); } if (!$("nextq")) nextBtn(cb, i < GAMES.length - 1 ? "Next game ▶ <small>下一个游戏</small>" : "To my cartoon! ▶ <small>去拍动画片</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300);
    panel.innerHTML = '<div class="q"><div class="task">' + K[2] + "<small>" + K[3] + '</small></div><div class="note" id="note">🎬 ' + bag.length + " / " + GAMES.length + "</div></div>"; say("bag" + i);
  }
  function own13(done) {
    my13.w = my13.w || "frog"; my13.pl = my13.pl || "park"; my13.l = my13.l || "fly"; // a reviewer who jumped here has not picked yet
    bagScreen(3, function () {
      run++; var my = run, it = ownIt13(), o = {}, k; for (k in it) o[k] = it[k]; o.place = my13.pl; o.nomark = 1; o.own = 1; gtitle.innerHTML = "<b>🎬 My cartoon</b><span>我的动画片</span>";
      panel.innerHTML = taskHTML("This is <b>your</b> cartoon! Hold the words that your star says!", "这是你的动画片！抱住主角说的话！", paper12());
      var S = hold13(o, my, function () { good("The twins hold the speech!", "引号抱住了说出来的话！"); nextBtn(function () { aim13(o, done); }, "One more mark! ▶ <small>还差一个标点</small>", true); }); say("own", done9(my, S.open));
    });
  }
  function aim13(o, done) {
    run++; var my = run; panel.innerHTML = taskHTML("Shoot the <b>last mark</b>!", "把最后一个标点射进空格！", paper12(o.full.replace(/[,!?]”/, '<b class="gap">__</b>”')));
    var S = shoot13(o, my, function () { good("Your sentence is right!", "你的句子写对了！"); $("fs").innerHTML = '<b class="fixed">' + o.full + "</b>"; nextBtn(function () { film13(o, done); }, "Action! ▶ <small>开拍</small>", true); }); say("own2", done9(my, function () { S.hear(); }));
  }
  function film13(o, done) {
    run++; var my = run, on = false, A = dlg13(o), v = my13.v = my13.v || "mouse"; panel.innerHTML = '<div class="q"><div class="task"><b>' + o.full + '</b><small>你的动画片</small></div><div class="note" id="note">🎬 Tap the board! 点一下场记板！</div></div>';
    function set(s) { return page13(["#33437F", "#2B3A66", "#4A5578"]) + panel13("pn", 60, 14, 480, 300, my13.pl, '<g transform="translate(290 292)"><g id="tk13">' + star13(s, 2.1) + "</g></g>"); }
    world(set(0) + '<g id="clt" class="tapc">' + clap10("clb", 300, 160, 2, "Action!") + '<rect x="190" y="50" width="220" height="180" fill="#fff" fill-opacity="0"/></g><g id="fx"></g>'); say("act");
    $("clt").addEventListener("click", function () {
      if (on || my !== run || locked()) return; on = true; cls("clb", "clp"); SFX.clap();
      later(function () { world(set(1) + '<g id="fx"></g>'); if (my !== run) return; SFX.fanfare(); later(function () { add(say13b(up13(o.sp) + o.p, 330, 40)); top7(); speak13(o.voc, A.s0, A.s1, v, function () { SFX.cheer(); confetti(36); note('<span class="ok">⭐</span> ' + o.full + ' <span class="zhs">' + o.zh + "</span>"); nextBtn(function () { party13(done); }, "Show time! ▶ <small>首映派对</small>", true); dial2(); }); }, T(600)); }, T(700));
    });
    function dial2() { dialOn13(500, 268, 0.92, o.voc, A.s0, A.s1, my, function (x) { my13.v = x; }); setDial13("dl", v); }
  }
  function party13(done) {
    run++; var my = run, F = ["Kim", "frog", "Ben", "duck", "Mia", "mo"], open = false, XS = [44, 130, 212, 388, 474, 556];
    gtitle.innerHTML = "<b>🎉 Show time</b><span>首映派对</span>";
    world(hall10() + [70, 170, 300, 430, 530].map(function (x, i) { return '<circle class="blk12" style="animation-delay:' + (i % 2) * 0.4 + 's" cx="' + x + '" cy="40" r="9" fill="' + ["#FF9BB3", "#7DE0F2", "#FFD84D"][i % 3] + '"/>'; }).join("") + '<g id="gw" class="tapc">' + gulp13("glp", 300, 270, 1.75, { n: 5, open: 1 }) + '<path d="M392 176 L436 126" stroke="#5B3A1E" stroke-width="7" stroke-linecap="round"/><path d="M392 176 L436 126" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="206" y="80" width="188" height="190" fill="#fff" fill-opacity="0"/></g>' + XS.map(function (x, j) { return '<g class="tapc aud11" data-i="' + j + '" transform="translate(' + x + ' 322)"><g id="bp' + j + '"><g id="bq' + j + '">' + fig12("au" + j, F[j], 1.1) + '</g></g><rect x="-42" y="-94" width="84" height="98" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>Show time!</b><small>首映派对！</small></div><div class="note" id="note">🎶 Tap your friends, and tap the monster! 点一点朋友，再点一点小怪！</div></div>';
    BX9 = XS; confetti(40); SFX.fanfare();
    function burst() { SFX.burp(); kick6("glpb", "brp13", 700); var h = "", i, a; for (i = 0; i < 9; i++) { a = Math.PI + i * Math.PI / 8; h += '<text class="fw12" style="--dx:' + (Math.cos(a) * 190).toFixed(0) + "px;--dy:" + (Math.sin(a) * 120).toFixed(0) + 'px;font-family:Fredoka,sans-serif" x="300" y="180" text-anchor="middle" font-size="34" font-weight="800" fill="' + ["#FFD84D", "#7DE0F2", "#FF9BB3", "#B9F29A"][i % 4] + '">' + (i % 2 ? "♪" : "♫") + "</text>"; } fx("<g>" + h + "</g>"); }
    burst(); $("gw").addEventListener("click", function () { if (open && my === run && !locked()) burst(); });
    each(document.querySelectorAll(".aud11"), function (e) { e.addEventListener("click", function () { if (!open || my !== run || locked()) return; var j = +e.getAttribute("data-i"); kick6("bq" + j, "hop7", 900); sparkle(XS[j], 232, true); if (j % 2) [SFX.boing, SFX.honk, SFX.squeak][(j - 1) / 2](); else SFX.cheer(); }); });
    say("fin4", done9(my, function () { open = true; nextBtn(function () { playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true); music9({ n: 6, end: 48, show: true }); }));
  }
