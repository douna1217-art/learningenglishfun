  /* ================= game 1: Match Train ================= */
  // the picture rides on the train; the child hooks on the wagon with the right verb. The train rolls out, whistles and comes
  // back round, and the long train on the bridge gets one more wagon.
  var LONGK = 0, WC6 = ["#E5533D", "#2F6FD6", "#FFB020", "#2FB36B", "#7A4FD8", "#FF8FB1", "#4FC3C9", "#FFA41B"];
  function wheel6(x, y, r) { return '<g transform="translate(' + x + " " + y + ')"><g class="whl"><circle r="' + r + '" fill="#3E4B63" stroke="#1E2A4A" stroke-width="2.5"/><path d="M' + -r + " 0 H" + r + " M0 " + -r + " V" + r + '" stroke="#C9D2DE" stroke-width="2.5"/></g><circle r="3" fill="#FFD84D"/></g>'; }
  function wagon6(id, x, y, w, c) { return '<g id="' + id + '" class="mv tapc drag6" data-w="' + w + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="-68" y="-20" width="14" height="6" rx="3" fill="#3E4B63"/><rect x="-56" y="-54" width="112" height="42" rx="9" fill="' + c + '" stroke="#1E2A4A" stroke-width="3"/><rect x="-47" y="-47" width="94" height="28" rx="7" fill="#fff"/>' + txt(0, -25, 23, "#1E2A4A", w) + wheel6(-32, -9, 9) + wheel6(32, -9, 9) + "</g></g>"; }
  function loco6(it) {
    var who = it.s.split(" ___")[0];
    return '<g id="puffs"></g><path d="M14 -20 L-4 0 H18Z" fill="#FFD84D" stroke="#1E2A4A" stroke-width="2.5"/><rect x="26" y="-82" width="16" height="30" fill="#1E2A4A"/><rect x="21" y="-88" width="26" height="9" rx="3" fill="#FFD84D" stroke="#1E2A4A" stroke-width="2.5"/><rect x="14" y="-56" width="60" height="42" rx="12" fill="#E5533D" stroke="#1E2A4A" stroke-width="3"/><rect x="62" y="-84" width="36" height="70" rx="7" fill="#C23A2A" stroke="#1E2A4A" stroke-width="3"/><rect x="68" y="-76" width="24" height="24" rx="4" fill="#CFEFFF" stroke="#1E2A4A" stroke-width="2"/>' +
      '<circle cx="30" cy="-40" r="4" fill="#1E2A4A"/><circle cx="46" cy="-40" r="4" fill="#1E2A4A"/><path d="M30 -29 q8 7 16 0" stroke="#1E2A4A" stroke-width="3" fill="none" stroke-linecap="round"/>' + wheel6(30, -10, 10) + wheel6(54, -10, 10) + wheel6(82, -10, 10) +
      '<rect x="98" y="-20" width="12" height="6" fill="#3E4B63"/><rect x="108" y="-34" width="176" height="22" rx="6" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3"/>' + txt(196, -17, 17, "#1E2A4A", who) + wheel6(140, -8, 8) + wheel6(252, -8, 8) + '<rect x="284" y="-20" width="12" height="6" rx="3" fill="#3E4B63"/>' + pic6("p1", 196, -48, 0.87, it);
  }
  function bridge6(n) {
    var h = '<path d="M0 66 H600" stroke="#8A97AD" stroke-width="7"/>'; for (var x = 20; x < 600; x += 80) h += '<path d="M' + x + ' 69 v12 M' + x + " 81 q40 -20 80 0" + '" stroke="#8A97AD" stroke-width="5" fill="none"/>';
    h += '<g id="longt" class="mv" style="transform:translate(0px,0px)"><g transform="translate(130 62) scale(.4)"><rect x="-18" y="-64" width="14" height="26" fill="#1E2A4A"/><rect x="-30" y="-44" width="54" height="34" rx="9" fill="#E5533D" stroke="#1E2A4A" stroke-width="4"/><rect x="18" y="-66" width="34" height="56" rx="6" fill="#C23A2A" stroke="#1E2A4A" stroke-width="4"/><circle cx="-14" cy="-6" r="9" fill="#1E2A4A"/><circle cx="30" cy="-6" r="9" fill="#1E2A4A"/></g>';
    for (var i = 0; i < n; i++) h += mini6(i);
    return h + "</g>";
  }
  function mini6(i) { var x = 174 + i * 46; return '<g class="mini6"><g class="pop"><path d="M' + (x - 25) + ' 57 h8" stroke="#1E2A4A" stroke-width="3"/><rect x="' + (x - 18) + '" y="42" width="38" height="16" rx="4" fill="' + WC6[i % 8] + '" stroke="#1E2A4A" stroke-width="2"/><circle cx="' + (x - 9) + '" cy="59" r="4" fill="#1E2A4A"/><circle cx="' + (x + 11) + '" cy="59" r="4" fill="#1E2A4A"/>' + '<path d="M' + x + ' 45 l1.8 3.4 3.8 .4 -2.8 2.6 .8 3.8 -3.6 -1.9 -3.6 1.9 .8 -3.8 -2.8 -2.6 3.8 -.4Z" fill="#fff"/></g></g>'; }
  function rail6(y) { var h = ""; for (var x = 6; x < 600; x += 24) h += '<rect x="' + x + '" y="' + (y + 1) + '" width="10" height="8" fill="#A86F36"/>'; return h + '<path d="M0 ' + y + ' H600" stroke="#5B6B86" stroke-width="4"/>'; }
  function puff6(n) { for (var i = 0; i < n; i++) (function (i) { later(function () { var p = $("puffs"); if (p) p.insertAdjacentHTML("beforeend", '<g class="puff6"><circle cx="34" cy="-96" r="' + (9 + i % 3 * 3) + '" fill="#fff" stroke="#C9D7E8" stroke-width="2"/></g>'); }, T(i * 220)); })(i); }
  SFX.choo = function () { var c = ac(); if (!c) return; [0, 0.42].forEach(function (d) { [523, 659].forEach(function (f) { beepX(f, d, 0.12, "triangle"); beepX(f, d + 0.12, 0.1, "triangle"); }); }); };
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    if (first || r === 0) LONGK = r; else LONGK = r;
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, opts = shuffle(it.opts.slice()), WX6 = [330, 470], WY6 = 320, SX = 354, SY6 = 246, col = [WC6[(r * 2 + 1) % 8], WC6[(r * 2 + 4) % 8]];
    world('<rect width="600" height="330" fill="#DDF3FF"/><path d="M0 120 Q110 76 230 120 T470 112 T600 118 V250 H0Z" fill="#B9E3B0"/><path d="M0 178 Q160 150 320 178 T600 172 V330 H0Z" fill="#8FD07A"/>',
      bridge6(LONGK) + rail6(246) + rail6(320) + '<g id="slot1"><rect x="298" y="192" width="112" height="42" rx="9" fill="#fff" stroke="#7A4FD8" stroke-width="4"/>' + txt(354, 223, 28, "#7A4FD8", "?") + "</g>" +
      '<g transform="translate(508 246)"><rect x="-54" y="-74" width="120" height="70" rx="4" fill="#FFE7B0" stroke="#C97A00" stroke-width="3"/><path d="M-64 -72 H76 L60 -98 H-48Z" fill="#7A4FD8" stroke="#4E2FA8" stroke-width="3"/>' + txt(6, -79, 15, "#fff", "MATCH STATION") + "</g>" + prof(484, 246, 0.34) + '<g id="mow1">' + mo(538, 246, 0.42) + "</g>" +
      '<g id="tr1" class="mv" style="transform:translate(0px,246px)">' + loco6(it) + '<g id="hook1"></g></g>' + opts.map(function (w, i) { return wagon6("wg" + i, WX6[i], WY6, w, col[i]); }).join(""));
    slAt(sent6(it), 300, 28, 560);
    panel.innerHTML = taskHTML("Who is on the train? Hook on the wagon with the <b>right verb</b>!", "看看谁在火车上？挂上动词正确的车厢！", body6());
    var S = ask6(it, r, false, my, { pre: "mt", opts: opts, next: function () { playG1(r + 1, done); },
      right: function (w, after) {
        var i = opts.indexOf(w), wid = "wg" + i;
        moveTo(wid, SX, SY6, 0, T(500)); SFX.whoosh();
        later(function () {
          rm(wid); rm("slot1"); rm("wg" + (1 - i)); var h = $("hook1"); if (h) h.innerHTML = '<g transform="translate(354 0)">' + wagon6("wgd", 0, 0, w, col[i]) + "</g>";
          SFX.clang(); burst(298, 200); slAt(sent6(it, w), 300, 28, 560);
        }, T(520));
        later(function () { SFX.choo(); puff6(7); cls("tr1", "roll6"); kick6("mow1", "hopr", T(1500)); }, T(950));
        // out on the left, back in on the right: once around the hill
        later(function () { moveTo("tr1", -470, 246, 0, T(1000)); }, T(1250));
        later(function () { var t = $("tr1"); if (t) { t.style.transition = "none"; t.style.transform = "translate(640px,246px)"; } }, T(2300));
        later(function () { var t = $("tr1"); if (t) { void t.getBoundingClientRect(); t.style.transition = "transform " + T(1300) + "ms ease-out"; t.style.transform = "translate(0px,246px)"; } }, T(2360));
        later(function () { cls("tr1", "roll6", false); var L6 = $("longt"); if (L6) L6.insertAdjacentHTML("beforeend", mini6(LONGK)); SFX.chime(); LONGK++; }, T(3700));
        later(function () { if (r === R1.length - 1) { SFX.choo(); moveTo("longt", 34, 0, 0, T(900)); confetti(30); } after(); }, T(3900));
      },
      wrong: function (w, after) {
        var i = opts.indexOf(w), wid = "wg" + i;
        moveTo(wid, SX + 14, SY6, 0, T(500)); SFX.whoosh();
        later(function () { SFX.boing(); kick6("tr1", "shk6", T(500)); burst(SX - 58, 212, "#FF8A6A"); }, T(520));
        later(function () { var e = $(wid); if (e) e.classList.add("off6"); moveTo(wid, WX6[i], WY6, 0, T(500)); }, T(640));
        later(after, T(1250));
      } });
    opts.forEach(function (w, i) { grab6("wg" + i, WX6[i], WY6, function (x, y) { return y < 285; }, S.can, function () { S.pick(w); }); });
    var intro = first ? ["i1", "mo1", it.say[0]] : [it.say[0]];
    sayAll(intro, function () { if (my === run) S.open(); });
  }
