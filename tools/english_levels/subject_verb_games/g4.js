  /* ================= game 4: Bolt's Matching Machine ================= */
  // the machine has lost its eight gears. Every right word clicks onto a peg and turns; a wrong one jams and drops out.
  // With all eight in place the machine prints a gold star and Bolt, Kim and Mo dance.
  var GEARK = 0, GCOL = {}, GC6 = ["#E5533D", "#2F6FD6", "#2FB36B", "#FFA41B", "#7A4FD8", "#FF8FB1", "#4FC3C9", "#FFD84D"], PEG = [];
  (function () { for (var i = 0; i < 8; i++) PEG.push([47 + (i % 4) * 57, 142 + Math.floor(i / 4) * 58]); })();
  function gear6(r, c, d) { var h = ""; for (var a = 0; a < 360; a += 45) h += '<rect x="' + -r * 0.2 + '" y="' + -r * 1.24 + '" width="' + r * 0.4 + '" height="' + r * 0.42 + '" rx="2" fill="' + c + '" stroke="' + d + '" stroke-width="2" transform="rotate(' + a + ')"/>'; return h + '<circle r="' + r + '" fill="' + c + '" stroke="' + d + '" stroke-width="3"/>'; }
  function onPeg(i) { return '<g id="pg_' + i + '" transform="translate(' + PEG[i][0] + " " + PEG[i][1] + ')"><g class="gsp' + (i % 2 ? " rev" : "") + '">' + gear6(19, GCOL[i] || GC6[i], "#1E2A4A") + '<circle r="7" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><path d="M0 -17 V-9" stroke="#fff" stroke-width="4"/></g></g>'; }
  function engine6(n) {
    var h = '<g id="eng"><g id="engb"><rect x="30" y="296" width="26" height="22" rx="5" fill="#5B6B86"/><rect x="208" y="296" width="26" height="22" rx="5" fill="#5B6B86"/><path d="M58 72 V54 M206 72 V54" stroke="#5B6B86" stroke-width="6"/><circle class="lmp4" cx="58" cy="48" r="10" fill="' + (n >= 8 ? "#2FB36B" : "#C9D2DE") + '" stroke="#5B6B86" stroke-width="3"/><circle class="lmp4" cx="206" cy="48" r="10" fill="' + (n >= 8 ? "#2FB36B" : "#C9D2DE") + '" stroke="#5B6B86" stroke-width="3"/>' +
      '<rect x="10" y="70" width="244" height="230" rx="24" fill="#FFB020" stroke="#B36B00" stroke-width="5"/><circle cx="106" cy="92" r="13" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><circle cx="158" cy="92" r="13" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><circle cx="109" cy="93" r="5" fill="#1E2A4A"/><circle cx="155" cy="93" r="5" fill="#1E2A4A"/>' +
      '<rect x="18" y="112" width="228" height="118" rx="14" fill="#FFE7B0" stroke="#B36B00" stroke-width="3"/>' + PEG.map(function (p, i) { return '<g id="ph_' + i + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="19" fill="#F3D08A" stroke="#D9A84E" stroke-width="2.5"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#8A5A20"/></g>'; }).join("") + '<g id="pgs">';
    for (var i = 0; i < n; i++) h += onPeg(i);
    return h + '</g><path id="mth4" d="' + (n >= 4 ? "M104 246 q28 18 56 0" : "M104 254 q28 -14 56 0") + '" stroke="#6B3A00" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="92" y="272" width="80" height="12" rx="6" fill="#1E2A4A"/></g></g>';
  }
  function lampsSet(c) { each(document.querySelectorAll(".lmp4"), function (l) { l.setAttribute("fill", c); }); }
  function wgear(id, x, y, w, c) { var light = c === "#FFD84D"; return '<g id="' + id + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + gear6(35, c, "#1E2A4A") + '<rect x="-39" y="-16" width="78" height="32" rx="10" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/>' + txt(0, 8, w.length > 5 ? 20 : 23, "#1E2A4A", w) + "</g></g>"; }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    GEARK = r;
    var it = R4[r], my = run, opts = shuffle(it.opts.slice()), last = r === R4.length - 1, X6 = [336, 436, 536], Y6 = 276, pg = PEG[r];
    // three colours that are not on the machine's last peg, in any order, so the colour never gives the answer away
    var cols = shuffle(GC6.filter(function (c) { return !r || c !== (GCOL[r - 1] || GC6[r - 1]); })).slice(0, 3);
    GCOL[r] = null;
    world('<rect width="600" height="330" fill="#EEF3FB"/><rect y="296" width="600" height="34" fill="#D5DEEC"/><path d="M270 60 H600 M270 60 V330" stroke="#E0E8F4" stroke-width="3"/>',
      engine6(GEARK) + '<g id="bo4">' + prof(294, 226, 0.36) + "</g>" + '<g id="mow4">' + mo(576, 226, 0.36) + "</g>" + '<g id="fr4">' + pic6("p4", 432, 204, 0.98, it, true) + "</g>" + opts.map(function (w, i) { return wgear("gr" + i, X6[i], Y6, w, cols[i]); }).join(""));
    slAt(sent6(it), 300, 32, 560);
    var ph = $("ph_" + r); if (ph) ph.classList.add("next6");
    panel.innerHTML = taskHTML("Look at the <b>picture</b>. Pick the gear that <b>fits</b> the sentence!", "看图片，选出适合句子的齿轮！", body6());
    var S = ask6(it, r, last, my, { pre: "mm", opts: opts, next: function () { playG4(r + 1, done); },
      right: function (w, after) {
        var i = opts.indexOf(w); SFX.whoosh(); if (ph) ph.classList.remove("next6"); moveTo("gr" + i, pg[0], pg[1], 0.54, T(650));
        later(function () {
          GCOL[r] = cols[i]; rm("gr" + i); opts.forEach(function (o, j) { if (j !== i) rm("gr" + j); });
          var g = $("pgs"); if (g) g.insertAdjacentHTML("beforeend", onPeg(r)); GEARK++; SFX.clang(); burst(pg[0] + 20, pg[1] - 20); lampsSet("#2FB36B"); slAt(sent6(it, w), 300, 32, 560);
          cls("eng", "go6"); kick6("engb", "joy6", T(1200)); SFX.whir(); var m = $("mth4"); if (m) m.setAttribute("d", "M104 246 q28 18 56 0");
        }, T(680));
        later(function () { if (!last) cls("eng", "go6", false); after(); }, T(1800));
      },
      wrong: function (w, after) {
        var i = opts.indexOf(w); SFX.whoosh(); moveTo("gr" + i, pg[0], pg[1], 0.54, T(600));
        later(function () {
          SFX.cough(); lampsSet("#E5533D"); kick6("engb", "shk6", T(700)); var m = $("mth4"); if (m) m.setAttribute("d", "M104 254 q28 -14 56 0");
          add('<g id="smk4">' + [0, 1, 2].map(function (j) { return '<g class="puff6" style="animation-delay:' + j * 0.15 + 's"><circle cx="' + (pg[0] - 14 + j * 14) + '" cy="' + (pg[1] - 16) + '" r="' + (10 + j * 2) + '" fill="#8A97AD"/></g>'; }).join("") + "</g>");
        }, T(620));
        later(function () { var e = $("gr" + i); if (e) e.classList.add("off6"); moveTo("gr" + i, X6[i], Y6, 1, T(500)); SFX.boing(); }, T(1100));
        later(function () { rm("smk4"); lampsSet("#C9D2DE"); after(); }, T(1750));
      },
      end: function () {
        // it works: all gears turn, a gold star is printed and everyone dances
        cls("eng", "go6"); SFX.whir(); kick6("engb", "joy6", T(3000)); rm("fr4"); rm("bo4"); rm("mow4"); rm("sline"); rm("arr4");
        add('<g id="floor4">' + [0, 1, 2, 3, 4].map(function (j) { return '<rect x="' + (272 + j * 64) + '" y="270" width="64" height="46" fill="' + (j % 2 ? "#FFD84D" : "#FF8FB1") + '"/>'; }).join("") + '</g><g id="party4"><g class="dnc dA">' + prof(350, 298, 0.62) + '</g><g class="dnc dB" style="animation-delay:-.2s">' + kid("kd4", 440, 298, 0.95, KIM) + '</g><g class="dnc dC" style="animation-delay:-.35s">' + mo(530, 298, 0.72) + "</g></g>");
        add('<g id="star4" class="mv" style="transform:translate(132px,278px) scale(.2)"><path d="M0 -44 L13 -15 L44 -12 L20 9 L28 41 L0 24 L-28 41 L-20 9 L-44 -12 L-13 -15Z" fill="#FFD84D" stroke="#C99A00" stroke-width="5" stroke-linejoin="round"/><path d="M-14 -4 v6 M14 -4 v6 M-12 10 q12 10 24 0" stroke="#6B4E00" stroke-width="4" fill="none" stroke-linecap="round"/></g>');
        SFX.chime(); later(function () { moveTo("star4", 440, 90, 1.5, T(1300)); }, T(500)); later(function () { confetti(50); SFX.tune(); burst(500, 60); burst(370, 70); }, T(1700));
        say("fin4", function () { if (my === run) partyMusic(); if (my === run) nextBtn(function () { playG4(R4.length, done); }); });
      } });
    opts.forEach(function (w, i) { grab6("gr" + i, X6[i], Y6, function (x, y) { return x < 275; }, S.can, function () { S.pick(w); }); });
    // every round starts with "Look at the picture": an arrow points at it, then the sentence is read
    function go() {
      add('<g id="arr4"><g class="pt4"><path d="M548 158 H584 M548 158 l14 -12 M548 158 l14 12" stroke="#E5533D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g></g>'); cls("fr4", "glowc");
      say("look4", function () { if (my !== run) return; rm("arr4"); cls("fr4", "glowc", false); say(it.say[0], function () { if (my === run) S.open(); }); });
    }
    if (first) sayAll(["i4", "mo4"], function () { if (my === run) go(); }); else go();
  }

  /* ---------- the dance party: an original tune made in the browser, 120 beats a minute, 8 bars, played twice ---------- */
  var PB = 0.5, CHD = [[48, 60, 64, 67], [45, 57, 60, 64], [41, 57, 60, 65], [43, 59, 62, 67]];
  // two eighth notes for every beat (0 = rest)
  var LEAD4 = [76, 79, 84, 79, 76, 74, 72, 0, 76, 76, 81, 79, 76, 0, 72, 74, 77, 77, 81, 84, 81, 79, 77, 0, 79, 81, 83, 86, 83, 0, 79, 0, 76, 79, 84, 79, 88, 86, 84, 0, 81, 81, 84, 81, 79, 0, 76, 79, 81, 84, 81, 77, 76, 77, 81, 0, 83, 79, 83, 86, 84, 0, 84, 0];
  function mhz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  function tone4(c, out, type, n, t, len, vol) { var o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = mhz(n); o.connect(g); g.connect(out); env(c, g, t, 0.008, vol, len); o.start(t); o.stop(t + len + 0.05); }
  function hit4(c, out, t, type, fq, len, vol) { var n = noise(c, len + 0.05), f = c.createBiquadFilter(), g = c.createGain(); f.type = type; f.frequency.value = fq; n.connect(f); f.connect(g); g.connect(out); env(c, g, t, 0.002, vol, len); n.start(t); }
  // everything that sounds in beat b, starting at time t
  function beat4(c, out, t, b) {
    var ch = CHD[Math.floor(b / 4) % 4], o = c.createOscillator(), g = c.createGain(), h = PB / 2, k = (b % 32) * 2;
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.12); o.connect(g); g.connect(out); env(c, g, t, 0.003, 0.6, 0.2); o.start(t); o.stop(t + 0.3);
    if (b % 2) hit4(c, out, t, "bandpass", 1700, 0.13, 0.5);
    hit4(c, out, t + h, "highpass", 7000, 0.05, 0.16); hit4(c, out, t + h * 1.5, "highpass", 8000, 0.03, 0.08);
    tone4(c, out, "triangle", ch[0], t, 0.18, 0.3); tone4(c, out, "triangle", ch[0] + (b % 4 === 3 ? 7 : 12), t + h, 0.16, 0.24);
    [1, 2, 3].forEach(function (i) { tone4(c, out, "sawtooth", ch[i], t + h, 0.09, 0.035); });
    [0, 1].forEach(function (i) { var n = LEAD4[k + i]; if (n) tone4(c, out, "square", n, t + i * h, 0.17, 0.075); });
  }
  // the beats go through the page's own clock, so Pause stops the music and Next ends it; every beat the floor changes and every two bars the dance step
  function partyMusic() {
    var c = ac(), my = run, b = 0, next = 0, END = 64, out, cols = ["#FF8FB1", "#FFD84D", "#5BC8F5", "#7ED957", "#B79CFF"], steps = ["sway4", "hop4", "spin4", "hop4"];
    if (!c) return;
    out = c.createGain(); out.gain.value = 0.95; out.connect(c.destination); window.__beats = 0;
    function tick() {
      if (my !== run) return;
      if (next < c.currentTime + 0.02) next = c.currentTime + 0.1;
      if (b === END) { [60, 64, 67, 72, 84].forEach(function (n) { tone4(c, out, "triangle", n, next, 0.9, 0.16); }); hit4(c, out, next, "highpass", 5000, 0.7, 0.2); later(function () { var p = $("party4"); if (p) p.setAttribute("class", "sway4"); }, 100); return; }
      beat4(c, out, next, b);
      var n = b;
      later(function () {
        window.__beats = n + 1;
        var f = $("floor4"), p = $("party4"), i; if (f) for (i = 0; i < f.children.length; i++) f.children[i].setAttribute("fill", cols[(i + n) % cols.length]);
        if (p && n % 8 === 0) p.setAttribute("class", steps[(n / 8) % 4]);
        if (n % 4 === 0) add('<text class="note4" x="' + (300 + (n * 37) % 270) + '" y="180" font-size="34" font-weight="900" fill="' + ["#7A4FD8", "#E5533D", "#1F9E5A"][n % 3] + '">' + (n % 8 ? "\u266B" : "\u266A") + "</text>");
      }, Math.max(0, (next - c.currentTime) * 1000));
      next += PB; b++;
      later(tick, Math.max(20, (next - c.currentTime) * 1000 - 110));
    }
    tick();
  }
