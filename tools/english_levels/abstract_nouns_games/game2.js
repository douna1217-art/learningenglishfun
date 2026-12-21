  /* ================= game 2: Firefly Night ================= */
  // each firefly carries one word of the sentence (its nouns and its verb); the jar keeps the abstract nouns caught
  var JARK = [];
  var FFS = [[300, 106], [430, 96], [318, 196], [446, 186]];
  function nightBg() {
    var st = [[100, 26], [160, 58], [214, 20], [262, 96], [372, 236], [590, 120], [250, 238], [486, 140], [380, 150]].map(function (p, i) { return '<circle class="tw" style="animation-delay:' + (i * 0.3) + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="2.2" fill="#FFF7D6"/>'; }).join("");
    return '<rect width="600" height="330" fill="#1E2A4A"/>' + st + '<circle cx="44" cy="38" r="16" fill="#FFF1A8"/><circle cx="36" cy="33" r="16" fill="#1E2A4A"/>' +
      '<path d="M0 270 Q150 240 300 266 T600 256 V330 H0Z" fill="#1F4D3A"/><path d="M0 300 Q200 280 400 300 T600 296 V330 H0Z" fill="#163A2C"/>';
  }
  function firefly(i, x, y, w) {
    var ww = w.length * 10 + 22;
    return '<g id="ff' + i + '" class="mv tapc" data-w="' + w + '" style="transform:translate(' + x + "px," + y + 'px)"><g class="ffb" style="animation-delay:' + (i * 0.45) + 's">' +
      '<circle class="ffh" r="19" cy="-6" fill="#FFF59D"/><path d="M-3 -24 q-6 -10 -12 -10 M3 -24 q6 -10 12 -10" stroke="#1E2A4A" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-12" cy="-12" rx="10" ry="6" fill="#DCF3FF" stroke="#8FB8D8" stroke-width="1.5" transform="rotate(-30 -12 -12)"/><ellipse cx="12" cy="-12" rx="10" ry="6" fill="#DCF3FF" stroke="#8FB8D8" stroke-width="1.5" transform="rotate(30 12 -12)"/>' +
      '<ellipse cx="0" cy="-6" rx="7" ry="10" fill="#7A4A1A"/><circle class="fft" cx="0" cy="5" r="7" fill="#FFD84D" stroke="#FFB020" stroke-width="2"/><circle cx="0" cy="-18" r="7.5" fill="#1E2A4A"/><circle cx="-2.6" cy="-19" r="1.8" fill="#fff"/><circle cx="2.6" cy="-19" r="1.8" fill="#fff"/>' +
      '<rect class="fftag" x="' + (-ww / 2) + '" y="14" width="' + ww + '" height="26" rx="9" fill="#fff" stroke="#FFD84D" stroke-width="3"/><text x="0" y="33" text-anchor="middle" font-size="17" font-weight="700" fill="#1E2A4A" ' + F + ">" + w + "</text></g></g>";
  }
  function ffGrey(i) { var g = $("ff" + i); if (!g) return; each(g.querySelectorAll(".ffh,.fft"), function (e) { e.setAttribute("fill", "#8A97AD"); }); var t = g.querySelector(".fftag"); if (t) t.setAttribute("stroke", "#8A97AD"); g.classList.add("ffoff"); }
  function jarArt() {
    return '<g id="jar2"><rect x="508" y="150" width="80" height="156" rx="16" fill="#2B3A5E" stroke="#DCEFFF" stroke-width="4"/><rect x="514" y="136" width="68" height="16" rx="5" fill="#A86F36" stroke="#7A4A1A" stroke-width="2.5"/>' +
      '<path d="M520 166 V290" stroke="#5B6B86" stroke-width="5" stroke-linecap="round"/><g id="jarw">' + JARK.map(function (w, i) { return jarChip(w, i); }).join("") + "</g></g>";
  }
  function jarChip(w, i) { var ww = w.length * 7.4 + 12, y = 290 - i * 19; return '<g class="pop"><rect x="' + (548 - ww / 2) + '" y="' + (y - 9) + '" width="' + ww + '" height="18" rx="7" fill="#FFF59D" stroke="#FFD84D" stroke-width="2"/><text x="548" y="' + (y + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1E2A4A" ' + F + ">" + w + "</text></g>"; }
  /* ---------- the picture for each sentence: a frame on the left, ground at y 290 ---------- */
  function frameArt(inner, sky) {
    return '<rect x="14" y="74" width="216" height="232" rx="14" fill="#A86F36"/><rect x="22" y="82" width="200" height="216" rx="9" fill="' + (sky || "#CFEFFF") + '"/>' +
      '<rect x="22" y="274" width="200" height="24" fill="#8FD07A"/>' + inner;
  }
  function tears(x, y) { return '<g><path d="M' + x + " " + y + ' q-4 8 0 10 q4 -2 0 -10Z" fill="#4FA3E8"/><path d="M' + (x + 14) + " " + (y + 4) + ' q-4 8 0 10 q4 -2 0 -10Z" fill="#4FA3E8"/></g>'; }
  function sparks(x, y) { return '<g>' + [[0, 0], [24, -14], [-22, -10]].map(function (p, i) { return '<path class="tw" style="animation-delay:' + (i * 0.3) + 's" d="M' + (x + p[0]) + " " + (y + p[1] - 8) + " l3 5 5 3 -5 3 -3 5 -3 -5 -5 -3 5 -3Z" + '" fill="#FFD84D"/>'; }).join("") + "</g>"; }
  var SCN = {
    party: function () { return frameArt(balloon(54, 160, 1.6, "#E5533D") + balloon(190, 150, 1.6, "#2F6FD6") + '<path d="M22 96 q25 14 50 0 q25 14 50 0 q25 14 50 0 q25 14 50 0" stroke="#FFB020" stroke-width="4" fill="none"/>' + '<g class="jump">' + kid("sk", 120, 290, 0.62, KIM) + "</g>" + sparks(150, 140), "#FFF1D6"); },
    hide: function () { return frameArt('<g transform="translate(110 130)"><ellipse cx="0" cy="0" rx="44" ry="20" fill="#8A97AD"/><circle cx="-24" cy="-8" r="18" fill="#8A97AD"/><circle cx="16" cy="-14" r="22" fill="#8A97AD"/><path class="zap on" d="M0 18 l-10 20 h10 l-8 22 22 -30 h-10 l8 -12Z" fill="#FFD84D"/></g>' + '<path d="M60 170 l-4 12 M100 176 l-4 12 M150 168 l-4 12" stroke="#4FA3E8" stroke-width="3"/>' + '<g class="shiver">' + mo(176, 290, 0.45) + "</g>" + '<rect x="96" y="240" width="70" height="50" rx="6" fill="#B8742E" stroke="#7A4A1A" stroke-width="3"/>', "#9FB3CC"); },
    doglove: function () { return frameArt(kid("sk", 80, 290, 0.58, KIM) + dog("sd", 160, 290, 0.7) + hearts(124, 170)); },
    frog: function () { return frameArt('<ellipse cx="120" cy="286" rx="60" ry="10" fill="#4FA3E8"/><g class="jump">' + wrapAt(120, 230, 1, PIC.frog()) + "</g>" + sparks(160, 150)); },
    smile: function () { return frameArt('<circle cx="190" cy="112" r="16" fill="#FFD84D"/>' + kid("sk", 120, 290, 0.66, KIM) + sparks(160, 160) + '<path d="M60 290 V262" stroke="#2E8B57" stroke-width="4"/><circle cx="60" cy="256" r="9" fill="#FF8FB1"/><circle cx="60" cy="256" r="4" fill="#FFD84D"/>'); },
    cat: function () { return frameArt(kitten("sc", 74, 290, 1.1) + '<path d="M100 262 l22 -6 v14Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/>' + mo(166, 290, 0.45) + heart(110, 230, 1, "#1F9E5A")); },
    friends: function () { return frameArt(kid("sk", 90, 290, 0.58, KIM) + mo(160, 290, 0.45) + hearts(126, 168), "#FFE7EC"); },
    book: function () { return frameArt('<rect x="22" y="82" width="200" height="216" rx="9" fill="#FFF1D6"/><rect x="22" y="274" width="200" height="24" fill="#E3C796"/>' + mo(72, 290, 0.45) + '<g transform="translate(160 236) scale(.75)">' + PIC.book() + "</g>" + '<g transform="translate(160 160)"><rect x="-28" y="-30" width="56" height="56" rx="4" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/>' + wrapAt(0, 8, 1.2, baby()) + "</g>"); },
    baby: function () { return frameArt('<rect x="60" y="250" width="120" height="30" rx="8" fill="#FFB3C8"/>' + wrapAt(120, 262, 3.2, baby().replace('<path d="M-5 -37 q5 4 10 0"', '<path d="M-5 -35 q5 -4 10 0"')) + tears(110, 232), "#DCE9FF"); },
    bird: function () { return frameArt('<rect x="60" y="180" width="12" height="110" fill="#8A5A20"/><path d="M66 190 H190" stroke="#8A5A20" stroke-width="8" stroke-linecap="round"/>' + wrapAt(140, 168, 1.8, bird("sb", 0, 0)) + '<text class="tw" x="170" y="130" font-size="26" fill="#7A4FD8">♪</text><text class="tw" style="animation-delay:.4s" x="196" y="112" font-size="22" fill="#E5533D">♫</text>'); }
  };
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, missedQ = false, over = false, busy = true;
    var words = shuffle(it.con.concat([it.vb, it.ab])), spots = shuffle([0, 1, 2, 3]);
    world(nightBg(), SCN[it.id]() + words.map(function (w, i) { var p = FFS[spots[i]]; return firefly(i, p[0], p[1], w); }).join("") + jarArt() + prof(470, 322, 0.34));
    slAt(it.s, 414, 42, 330, "#fff");
    panel.innerHTML = taskHTML("Catch the firefly with the <b>abstract noun</b>!", "抓住带着抽象名词的萤火虫！", '<div class="sent" id="fs">' + it.s + '</div><div class="tray" id="tray"></div>');
    var card = rc("ff-" + it.id, "a", 'Which word is the abstract noun? "' + it.s + '"', words.slice(), it.ab, strip(it.ok[1]));
    var tray = $("tray");
    words.forEach(function (w, i) {
      var c = cardEl(w); c.style.animationDelay = (i * 0.12) + "s"; tray.appendChild(c);
      pickable(c, function () { return $("stage"); }, function () { choose(w); });
      var f = $("ff" + i); if (f) f.addEventListener("click", function () { choose(w); });
    });
    function go() { say(it.say[0], function () { if (my === run) busy = false; }); }
    if (first) sayAll(["i2", "mo2", "fix2"], function () { if (my === run) go(); });
    else go();
    function choose(w) {
      if (over || busy || locked() || my !== run) return;
      var i = words.indexOf(w), c = tray.querySelector('[data-w="' + w + '"]');
      if (c && c.classList.contains("gone")) return;
      busy = true;
      if (w === it.ab) {
        over = true; SFX.ding();
        each(tray.querySelectorAll(".card"), function (x) { if (x !== c) x.classList.add("used"); else x.classList.add("pulse"); });
        $("fs").innerHTML = it.s.replace(new RegExp("\\b" + w + "\\b"), '<b class="fixed">' + w + "</b>");
        slAt(it.s.replace(new RegExp("\\b" + w + "\\b"), '<tspan fill="#FFD84D" font-weight="700">' + w + "</tspan>"), 414, 42, 330, "#fff");
        moveTo("ff" + i, 548, 250, 0.4, T(900)); SFX.whoosh();
        JARK.push(w);
        later(function () { rm("ff" + i); var g = $("jarw"); if (g) g.insertAdjacentHTML("beforeend", jarChip(w, JARK.length - 1)); SFX.chime(); cls("jar2", "glowc"); later(function () { cls("jar2", "glowc", false); }, 1200); }, T(950));
        good(it.ok[1], it.ok[2]); mark(!missedQ, card);
        wait(function () { if (my !== run) return; say(it.ok[0]); nextBtn(function () { playG2(r + 1, done); }); }, T(1500));
      } else {
        missedQ = true; if (c) c.classList.add("gone");
        // the firefly's light goes out and it flutters down a little
        cls("ff" + i, "ffshake"); SFX.buzz(); later(function () { cls("ff" + i, "ffshake", false); ffGrey(i); }, T(600));
        explainLater(it.no[w], T(900), my, function () { busy = false; });
      }
    }
  }

