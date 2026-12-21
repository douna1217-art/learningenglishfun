  /* ================= game 2: Mo's Balloon Shop ================= */
  // three balloons carry a word each. The right one is tied to Mo's basket, and Mo floats a little higher every time;
  // a wrong one pops. After the last question Mo flies across the sky.
  var UPK = 0, BC6 = ["#E5533D", "#2F6FD6", "#2FB36B", "#FF8A1F", "#7A4FD8", "#C23A6B", "#1F9E9A", "#B07A00"];
  var BUN = [[0, -116], [-20, -108], [20, -108], [-10, -134], [12, -136], [-32, -128], [32, -128], [0, -154]];
  function basket6(n) {
    var h = ""; for (var i = 0; i < n; i++) h += bun6(i);
    return '<g id="strs">' + h + '</g><path d="M-26 -14 L0 -72 L26 -14" stroke="#5B6B86" stroke-width="2.5" fill="none"/>' + mo(0, -10, 0.42) + '<path d="M-28 -20 H28 L22 8 H-22Z" fill="#C98A4B" stroke="#7A4A1A" stroke-width="3"/><path d="M-25 -10 H25 M-23 0 H23" stroke="#7A4A1A" stroke-width="2"/>';
  }
  function bun6(i) { var p = BUN[i]; return '<g class="pop"><path d="M' + p[0] + " " + (p[1] + 14) + ' L0 -66" stroke="#5B6B86" stroke-width="1.8"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="15" ry="18" fill="' + BC6[i] + '" stroke="#fff" stroke-width="2"/><ellipse cx="' + (p[0] - 5) + '" cy="' + (p[1] - 7) + '" rx="3" ry="5" fill="#fff"/></g>'; }
  function wball6(id, x, y, w, c, i) {
    return '<g id="' + id + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + x + "px," + y + 'px)"><g class="bob6" style="animation-delay:' + i * -0.7 + 's"><path d="M0 38 q-8 16 2 30" stroke="#5B6B86" stroke-width="2.5" fill="none"/><path d="M-7 42 h14 l-7 -9Z" fill="' + c + '"/><ellipse rx="37" ry="38" fill="' + c + '" stroke="#fff" stroke-width="3"/><ellipse cx="-15" cy="-20" rx="6" ry="9" fill="#fff"/>' + txt(0, 9, 26, "#fff", w) + "</g></g>";
  }
  function moY(k) { return 306 - k * 14; }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    UPK = r;
    var it = R2[r], my = run, opts = shuffle(it.opts.slice()), last = r === R2.length - 1, BX6 = [240, 352, 464], BY6 = 98;
    var col = shuffle(BC6.slice(0, 8)).slice(0, 3);
    world('<rect width="600" height="330" fill="#CDEBFF"/>' + cloudS(60, 70) + cloudS(560, 190) + '<path d="M0 306 Q150 290 300 304 T600 300 V330 H0Z" fill="#8FD07A"/>',
      '<g transform="translate(196 312)"><rect x="-36" y="-58" width="72" height="58" rx="4" fill="#FFE7B0" stroke="#C97A00" stroke-width="3"/><path d="M-44 -56 L-36 -82 H36 L44 -56Z" fill="#fff" stroke="#A32A18" stroke-width="3" stroke-linejoin="round"/><path d="M-26 -56 l4 -26 h14 l0 26Z M8 -56 l0 -26 h14 l4 26Z" fill="#E5533D"/>' + txt(0, -34, 13, "#A32A18", "MO'S") + txt(0, -18, 13, "#A32A18", "BALLOONS") + "</g>" +
      prof(264, 316, 0.34) + pic6("p2", 432, 296, 0.98, it, true) + '<g id="bk2" class="mv" style="transform:translate(82px,' + moY(UPK) + 'px)"><g id="bk2b">' + basket6(UPK) + "</g></g>" + opts.map(function (w, i) { return wball6("wb" + i, BX6[i], BY6, w, col[i], i); }).join(""));
    slAt(sent6(it), 330, 30, 470);
    panel.innerHTML = taskHTML("Look at the <b>picture</b>. Pick the balloon that <b>fits</b>!", "看图片，选出词语合适的气球！", body6());
    var S = ask6(it, r, last, my, { pre: "bs", opts: opts, next: function () { playG2(r + 1, done); },
      right: function (w, after) {
        var i = opts.indexOf(w); SFX.whoosh(); moveTo("wb" + i, 82, moY(UPK) - 120, 0.45, T(700));
        later(function () {
          rm("wb" + i); opts.forEach(function (o, j) { if (j !== i) rm("wb" + j); });
          var s = $("strs"); if (s) s.insertAdjacentHTML("beforeend", bun6(UPK)); UPK++; SFX.chime(); slAt(sent6(it, w), 330, 30, 470);
        }, T(720));
        later(function () { moveTo("bk2", 82, moY(UPK), 0, T(700)); SFX.squeak(); burst(120, moY(UPK) - 70); }, T(950));
        later(after, T(1700));
      },
      wrong: function (w, after) {
        var i = opts.indexOf(w); kick6("wb" + i, "swell6", T(420));
        later(function () { rm("wb" + i); SFX.splat(); add('<g id="bits2">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<g transform="translate(' + BX6[i] + " " + BY6 + ") rotate(" + a + ')"><path class="bit6" d="M10 -4 l12 4 -12 5Z" fill="' + col[i] + '"/></g>'; }).join("") + "</g>"); kick6("bk2b", "shk6", T(600)); }, T(420));
        later(function () { rm("bits2"); after(); }, T(1200));
      },
      end: function () {
        // Mo takes off, flies across the sky and comes back to land in the middle
        opts.forEach(function (o, j) { rm("wb" + j); }); rm("sline"); rm("p2"); var sv = $("sv"), b = $("bk2"); if (sv && b) sv.appendChild(b);
        SFX.whoosh(); moveTo("bk2", 250, 150, 1.15, T(1100));
        later(function () { moveTo("bk2", 520, 190, 1.15, T(1100)); SFX.squeak(); }, T(1150));
        later(function () { moveTo("bk2", 330, 262, 1.25, T(1100)); confetti(44); SFX.tune(); }, T(2300));
        wait(function () { if (my !== run) return; say("fin2", function () { if (my === run) nextBtn(function () { playG2(R2.length, done); }); }); }, T(900));
      } });
    opts.forEach(function (w, i) { grab6("wb" + i, BX6[i], BY6, function (x, y) { return x < 190 || y < 52 && Math.abs(x - BX6[i]) + Math.abs(y - BY6) > 40; }, S.can, function () { S.pick(w); }); });
    var intro = first ? ["i2", "mo2"] : it.past && (r === 0 || !R2[r - 1].past) ? ["y2"] : [];
    sayAll(intro.concat([it.say[0]]), function () { if (my === run) S.open(); });
  }
