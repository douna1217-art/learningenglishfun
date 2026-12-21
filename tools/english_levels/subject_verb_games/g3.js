  /* ================= game 3: Count Garden ================= */
  // the verb is there, the child picks who it goes with. The right sign is planted and a flower bed bursts open, with butterflies;
  // a wrong sign falls over and Bolt counts the picture. Tapping someone in the garden makes them hop.
  var BEDK = 0, BEDX = [44, 118, 192, 408, 482, 556], BEDC = [["#FF7A9A", "#C23A6B"], ["#FFD84D", "#C99A00"], ["#7A4FD8", "#4E2FA8"], ["#FFA41B", "#C97A00"], ["#4FA3E8", "#2F6FD6"], ["#E5533D", "#A32A18"]];
  function bed6(i, open) {
    var x = BEDX[i], c = BEDC[i], h = '<g id="bed_' + i + '"><ellipse cx="' + x + '" cy="318" rx="34" ry="9" fill="#8A5A20"/>';
    [[-20, 0], [0, -8], [20, 0]].forEach(function (p, j) {
      var fx = x + p[0], fy = 316 + p[1];
      if (!open) h += '<path d="M' + fx + " " + fy + ' v-10" stroke="#2E8B57" stroke-width="3"/><circle cx="' + fx + '" cy="' + (fy - 12) + '" r="4.5" fill="#5BD08A"/>';
      else h += '<g class="pop" style="animation-delay:' + j * 0.15 + 's"><path d="M' + fx + " " + fy + ' v-30" stroke="#2E8B57" stroke-width="3.5"/>' + [0, 60, 120, 180, 240, 300].map(function (a) { return '<circle cx="' + fx + '" cy="' + (fy - 41) + '" r="6" fill="' + c[0] + '" transform="rotate(' + a + " " + fx + " " + (fy - 33) + ')"/>'; }).join("") + '<circle cx="' + fx + '" cy="' + (fy - 33) + '" r="5" fill="' + (c[0] === "#FFD84D" ? "#fff" : "#FFD84D") + '"/></g>';
    });
    return h + "</g>";
  }
  function bfly(id, x, y, c) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g class="bfw"><ellipse cx="-8" cy="-4" rx="8" ry="10" fill="' + c + '"/><ellipse cx="8" cy="-4" rx="8" ry="10" fill="' + c + '"/></g><rect x="-1.5" y="-12" width="3" height="18" rx="1.5" fill="#1E2A4A"/></g>'; }
  function sign6(id, x, y, w, still) {
    var ww = Math.max(92, w.length * 12 + 30);
    return '<g id="' + id + '" class="mv' + (still ? "" : " tapc drag6") + '" data-w="' + w + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="-5" y="-14" width="10" height="38" fill="#8A5A20"/><rect x="' + -ww / 2 + '" y="-50" width="' + ww + '" height="42" rx="8" fill="#FFE7B0" stroke="#8A5A20" stroke-width="4"/>' + txt(0, -21, 23, "#1E2A4A", w) + "</g></g>";
  }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    BEDK = r;
    var it = R3[r], my = run, opts = shuffle(it.opts.slice()), last = r === R3.length - 1, X6 = [90, 510], Y6 = 252, beds = "";
    for (var i = 0; i < 6; i++) beds += bed6(i, i < BEDK);
    world('<rect width="600" height="330" fill="#CFEFFF"/><circle cx="556" cy="42" r="24" fill="#FFD84D"/>' + cloudS(70, 60) + cloudS(420, 84) + '<path d="M0 190 Q120 140 270 184 T600 170 V330 H0Z" fill="#B9E3B0"/><path d="M0 226 Q160 204 320 224 T600 220 V330 H0Z" fill="#8FD07A"/>' + [150, 196, 404, 450].map(function (x) { return '<rect x="' + x + '" y="196" width="12" height="36" rx="3" fill="#fff" stroke="#C9D7E8" stroke-width="2"/>'; }).join(""),
      '<ellipse cx="300" cy="246" rx="150" ry="20" fill="#A8DE92"/><g id="cast3" transform="translate(300 246) scale(1.42)">' + figs(it) + "</g>" + '<g id="hole3"><ellipse cx="300" cy="312" rx="62" ry="13" fill="#8A5A20"/><rect x="246" y="268" width="108" height="38" rx="8" fill="#fff" stroke="#7A4FD8" stroke-width="4"/>' + txt(300, 296, 26, "#7A4FD8", "?") + "</g>" +
      '<g id="beds3">' + beds + "</g>" + prof(28, 206, 0.32) + '<g id="mow3">' + mo(570, 206, 0.36) + "</g>" + opts.map(function (w, i) { return sign6("sg" + i, X6[i], Y6, w); }).join(""));
    slAt(sent6(it), 300, 32, 460);
    panel.innerHTML = taskHTML("Who is missing? Count the <b>picture</b> and plant the <b>right sign</b>!", "是谁不见了？数一数图里有几个，种下正确的牌子！", body6());
    // a tap makes someone in the garden hop, just for fun
    each(document.querySelectorAll("#cast3 .fig6"), function (f) { f.addEventListener("click", function () { if (locked()) return; f.classList.remove("tap6"); void f.getBoundingClientRect(); f.classList.add("tap6"); SFX.boing(); }); });
    var S = ask6(it, r, false, my, { pre: "cg", opts: opts, count: function (k) { count6(it, k, my); }, next: function () { playG3(r + 1, done); },
      right: function (w, after) {
        var i = opts.indexOf(w); each(document.querySelectorAll(".num6"), function (n) { n.parentNode.removeChild(n); });
        SFX.whoosh(); moveTo("sg" + i, 300, 303, 0, T(600));
        later(function () { rm("hole3"); rm("sg" + (1 - i)); SFX.tap(); kick6("sg" + i + "b", "plant6", T(500)); slAt(sent6(it, w), 300, 32, 460); }, T(620));
        later(function () {
          var b = $("bed_" + BEDK); if (b) b.outerHTML = bed6(BEDK, true); SFX.chime(); burst(BEDX[BEDK], 276, BEDC[BEDK][0]); BEDK++;
          add(bfly("bf1", BEDX[r], 290, "#FF8FB1") + bfly("bf2", BEDX[r] + 20, 296, "#FFB020"));
          later(function () { moveTo("bf1", 210, 130, 0, T(1200)); moveTo("bf2", 396, 120, 0, T(1300)); }, 60); kick6("mow3", "hopr", T(1500));
        }, T(1100));
        later(function () { if (last) { confetti(36); SFX.tune(); for (var j = 0; j < 6; j++) (function (j) { later(function () { burst(BEDX[j], 270, BEDC[j][0]); }, T(j * 160)); })(j); } after(); }, T(last ? 2300 : 1900));
      },
      wrong: function (w, after) {
        var i = opts.indexOf(w); SFX.whoosh(); moveTo("sg" + i, 300, 303, 0, T(550));
        later(function () { kick6("sg" + i + "b", "fall6", T(800)); SFX.boing(); }, T(600));
        later(function () { var e = $("sg" + i); if (e) e.classList.add("off6"); moveTo("sg" + i, X6[i], Y6, 0, T(500)); }, T(1350));
        later(after, T(1900));
      } });
    opts.forEach(function (w, i) { grab6("sg" + i, X6[i], Y6, near(300, 285, 95), S.can, function () { S.pick(w); }); });
    sayAll((first ? ["i3", "mo3"] : []).concat([it.say[0]]), function () { if (my === run) S.open(); });
  }
