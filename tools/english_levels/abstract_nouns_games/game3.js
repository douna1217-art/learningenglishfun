  /* ================= game 3: Word Smoothie Bar ================= */
  // a word goes into the blender; the child presses ness, ship or hood (on the blender, or a card in the tray).
  // Words that end in y then need one more fix: the gap takes i, not y. Every new word goes up on the menu board.
  var MENUK = [];
  var BLX = 330, BTX = [-46, 0, 46], SUF3 = ["ness", "ship", "hood"], SUFC3 = { ness: ["#2FB36B", "#16733F"], ship: ["#4FA3E8", "#2F6FD6"], hood: ["#FF8FB1", "#C23A6B"] };
  function barBg() {
    var st = ""; for (var x = 0; x < 600; x += 40) st += '<rect x="' + x + '" y="0" width="20" height="250" fill="#FFE2C6"/>';
    return '<rect width="600" height="330" fill="#FFEFDF"/>' + st + '<rect x="0" y="250" width="600" height="80" fill="#B8742E"/><rect x="0" y="250" width="600" height="10" fill="#E3A15A"/>';
  }
  function blender(word) {
    var b = '<g id="bl3"><g id="bljar"><path d="M296 106 H364 L356 208 H304Z" fill="#EAF6FF" stroke="#8FB8D8" stroke-width="4"/>' +
      '<path id="blfill" d="M304 208 L302 180 H358 L356 208Z" fill="#EAF6FF"/><path d="M306 118 V196" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="290" y="94" width="80" height="14" rx="5" fill="#5B6B86"/><rect x="324" y="84" width="12" height="12" rx="3" fill="#5B6B86"/></g>' +
      '<rect x="270" y="206" width="120" height="46" rx="10" fill="#E5533D" stroke="#A8321F" stroke-width="3"/>';
    SUF3.forEach(function (s, i) {
      var cx = BLX + BTX[i], c = SUFC3[s];
      b += '<g id="b3_' + s + '" class="tapc b3" data-w="' + s + '"><rect x="' + (cx - 21) + '" y="215" width="42" height="28" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3"/>' +
        '<text x="' + cx + '" y="234" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" ' + F + ">" + s + "</text></g>";
    });
    return b + "</g>" + fruit(word);
  }
  // the word rides in on a fruit above the blender
  function fruit(word) {
    var ww = word.length * 11 + 26;
    return '<g id="fr3" class="mv" style="transform:translate(' + BLX + 'px,62px)"><g class="pop"><circle cx="0" cy="-2" r="16" fill="#FFA41B" stroke="#C97A00" stroke-width="2.5"/><path d="M0 -18 q6 -8 12 -6 q-4 6 -12 6Z" fill="#2FB36B"/>' +
      '<rect x="' + (-ww / 2) + '" y="18" width="' + ww + '" height="28" rx="10" fill="#fff" stroke="#FFA41B" stroke-width="3"/><text id="fr3t" x="0" y="38" text-anchor="middle" font-size="19" font-weight="700" fill="#1E2A4A" ' + F + ">" + word + "</text></g></g>";
  }
  function cup3(id, x, y, col, word, s) {
    var ww = word.length * 9 + 18;
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><path d="M-18 -44 H18 L13 0 H-13Z" fill="' + col + '" stroke="#5B6B86" stroke-width="2.5"/>' +
      '<path d="M6 -44 L14 -64" stroke="#FF7A9A" stroke-width="4" stroke-linecap="round"/><rect x="' + (-ww / 2) + '" y="6" width="' + ww + '" height="22" rx="8" fill="#fff" stroke="' + col + '" stroke-width="2.5"/>' +
      '<text x="0" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="#1E2A4A" ' + F + ">" + word + "</text></g>";
  }
  function menuArt() {
    return '<g id="menu3"><rect x="442" y="18" width="148" height="196" rx="10" fill="#2E3B32" stroke="#A86F36" stroke-width="6"/>' +
      '<text x="516" y="44" text-anchor="middle" font-size="16" font-weight="700" fill="#FFD84D" ' + F + ">MENU</text>" +
      '<path d="M462 52 H570" stroke="#FFD84D" stroke-width="2"/><g id="menuw">' + MENUK.map(function (w, i) { return menuLine(w, i); }).join("") + "</g></g>";
  }
  function menuLine(w, i) { return '<text class="pop" x="516" y="' + (76 + i * 24) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#fff" ' + F + ">" + w + "</text>"; }
  function smoke3() { return '<g id="smoke3"><g class="smk"><circle cx="318" cy="76" r="14" fill="#AEB8C8"/><circle cx="340" cy="66" r="18" fill="#C4CCD8"/><circle cx="362" cy="78" r="12" fill="#AEB8C8"/></g></g>'; }
  /* ---------- the picture for each word, in the frame on the left ---------- */
  function pillow(x, y) { return '<rect x="' + (x - 46) + '" y="' + (y - 22) + '" width="92" height="30" rx="14" fill="#C9B6FF" stroke="#7A4FD8" stroke-width="2.5"/>'; }
  var SCN3 = {
    kind: function () { return SCN.cat(); },
    sad: function () { return SCN.baby(); },
    dark: function () { return frameArt('<circle cx="170" cy="120" r="16" fill="#FFF1A8"/><circle cx="162" cy="115" r="16" fill="#1E2A4A"/>' + [[50, 110], [90, 150], [130, 100], [200, 180]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="#FFF7D6"/>'; }).join("") +
      '<rect x="60" y="200" width="70" height="74" fill="#3A2A5A"/><path d="M54 202 L95 168 L136 202Z" fill="#2A1E44"/><rect x="84" y="226" width="22" height="22" fill="#1E2A4A"/>', "#1E2A4A").replace('fill="#8FD07A"', 'fill="#1F4D3A"'); },
    soft: function () { return frameArt(pillow(120, 270) + kitten("s3k", 120, 262, 1.3) + '<text x="168" y="180" font-size="22" font-weight="700" fill="#7A4FD8" ' + F + ">z</text>"); },
    friend: function () { return SCN.friends(); },
    child: function () { return frameArt(kid("sk", 90, 290, 0.58, KIM) + '<g transform="translate(170 170) rotate(6)"><rect x="-32" y="-34" width="64" height="64" rx="4" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/>' + wrapAt(0, 8, 1.3, baby()) + "</g>", "#FFF1D6"); },
    happy: function () { return SCN.smile(); },
    silly: function () { return frameArt('<g class="shiver">' + mo(120, 290, 0.5) + "</g>" + '<g class="shiver"><path d="M104 246 L120 212 L136 246Z" fill="#FF7A9A" stroke="#C23A6B" stroke-width="2.5"/><circle cx="120" cy="210" r="6" fill="#FFD84D"/></g>' +
      '<text x="160" y="190" font-size="20" font-weight="700" fill="#7A4FD8" ' + F + ">hee</text>" + '<text x="40" y="170" font-size="20" font-weight="700" fill="#E5533D" ' + F + ">hee</text>", "#FFE7EC"); },
    lazy: function () { return frameArt('<rect x="40" y="240" width="160" height="34" rx="12" fill="#7FA7E8"/><rect x="40" y="214" width="34" height="60" rx="10" fill="#5B85CC"/>' +
      '<g transform="translate(150 246) rotate(-90)">' + mo(0, 0, 0.5) + "</g>" + '<text x="150" y="170" font-size="24" font-weight="700" fill="#7A4FD8" ' + F + ">Zzz</text>"); }
  };
  // the word sum above the blender, big enough to read on a phone
  function eq3(html) { rm("sline"); add('<text id="sline" class="pop" x="' + BLX + '" y="40" text-anchor="middle" font-size="32" font-weight="700" fill="#1E2A4A" ' + F + ">" + html + "</text>"); }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, missedQ = false, over = false, busy = true, step = 1, isY = it.g === "y";
    var stem = isY ? it.w.slice(0, -1) : it.w, col = SUFC3[it.suf][0];
    world(barBg(), SCN3[it.id]() + blender(it.w) + menuArt() + mo(492, 322, 0.36) + prof(566, 322, 0.3));
    eq3(it.w + " + ?");
    panel.innerHTML = taskHTML("Press the button that makes an <b>abstract noun</b>!", "按下能变出抽象名词的按钮！", '<div class="sent" id="fs">' + it.w + ' + <b>?</b></div><div class="tray" id="tray"></div>');
    var card = rc("sm-" + it.id, isY ? "y" : "s", "Which ending makes an abstract noun from \"" + it.w + "\"?", SUF3.slice(), it.suf, strip(it.ok[1]));
    var tray = $("tray");
    function fill(list, onPick) {
      tray.innerHTML = "";
      list.forEach(function (w, i) {
        var c = cardEl(w); c.style.animationDelay = (i * 0.12) + "s"; tray.appendChild(c);
        pickable(c, function () { return $("bl3"); }, function () { onPick(w); });
      });
    }
    fill(SUF3, press);
    each(document.querySelectorAll(".b3"), function (g) { g.addEventListener("click", function () { if (step === 1) press(g.getAttribute("data-w")); }); });
    function go() { say(it.say[0], function () { if (my === run) busy = false; }); }
    if (first) sayAll(["i3", "mo3", "fix3"], function () { if (my === run) go(); });
    else go();
    function btnDown(s) { cls("b3_" + s, "prs"); SFX.press(); later(function () { cls("b3_" + s, "prs", false); }, 300); }
    function press(s) {
      if (over || busy || step !== 1 || locked() || my !== run) return;
      var c = tray.querySelector('[data-w="' + s + '"]');
      if (c && c.classList.contains("gone")) return;
      busy = true; btnDown(s);
      if (s === it.suf) {
        // the fruit drops in, the blender spins and fills with colour
        each(tray.querySelectorAll(".card"), function (x) { if (x !== c) x.classList.add("used"); else x.classList.add("pulse"); });
        moveTo("fr3", BLX, 150, 0.4, T(500)); SFX.whoosh();
        later(function () { rm("fr3"); SFX.whir(); cls("bljar", "shake2"); var f = $("blfill"); if (f) { f.setAttribute("d", "M300 208 L297 130 H363 L360 208Z"); f.setAttribute("fill", col); } }, T(550));
        later(function () { cls("bljar", "shake2", false); }, T(1300));
        if (isY) {
          later(function () {
            step = 2; SFX.ding(); var nt = $("note"); if (nt) nt.innerHTML = "";
            eq3(stem + '<tspan fill="#E5533D">_</tspan>' + it.suf);
            $("fs").innerHTML = stem + '<b class="gap">_</b>' + it.suf;
            panel.querySelector(".task").innerHTML = "Fix the spelling! Which letter goes in the gap?<small>检查拼写！空格里填哪个字母？</small>";
            add(letterTiles());
            fill(["y", "i"], letter);
            each(document.querySelectorAll(".lt3"), function (g) { g.addEventListener("click", function () { letter(g.getAttribute("data-w")); }); });
            say("y3", function () { if (my === run) busy = false; });
          }, T(1500));
        } else later(finishOk, T(1400));
      } else {
        missedQ = true; if (c) c.classList.add("gone");
        // the blender coughs out grey smoke
        later(function () { cls("bl3", "shake2"); SFX.cough(); add(smoke3()); }, T(300));
        later(function () { cls("bl3", "shake2", false); rm("smoke3"); }, T(1600));
        explainLater(it.no[s], T(900), my, function () { busy = false; });
      }
    }
    function letterTiles() {
      return '<g id="lt3">' + ["y", "i"].map(function (l, i) { var x = 262 + i * 136; return '<g class="tapc lt3 pop" data-w="' + l + '"><rect x="' + (x - 20) + '" y="130" width="40" height="44" rx="10" fill="#fff" stroke="#7A4FD8" stroke-width="3"/><text x="' + x + '" y="161" text-anchor="middle" font-size="26" font-weight="700" fill="#1E2A4A" ' + F + ">" + l + "</text></g>"; }).join("") + "</g>";
    }
    function letter(l) {
      if (over || busy || step !== 2 || locked() || my !== run) return;
      var c = tray.querySelector('[data-w="' + l + '"]');
      if (c && c.classList.contains("gone")) return;
      busy = true;
      if (l === "i") { each(tray.querySelectorAll(".card"), function (x) { if (x !== c) x.classList.add("used"); else x.classList.add("pulse"); }); rm("lt3"); SFX.ding(); later(finishOk, T(300)); }
      else {
        missedQ = true; if (c) c.classList.add("gone");
        eq3(stem + '<tspan fill="#E5533D">y</tspan>' + it.suf + " ✗"); SFX.boing();
        var tl = document.querySelector('.lt3[data-w="y"]'); if (tl) { tl.classList.add("ltoff"); tl.querySelector("rect").setAttribute("fill", "#EEF0F4"); tl.querySelector("rect").setAttribute("stroke", "#AEB8C8"); tl.querySelector("text").setAttribute("fill", "#AEB8C8"); }
        explainLater(it.ny, T(700), my, function () { busy = false; eq3(stem + '<tspan fill="#E5533D">_</tspan>' + it.suf); });
      }
    }
    function finishOk() {
      over = true;
      var made = isY ? stem + '<tspan fill="#1F9E5A">i' + it.suf + "</tspan>" : it.w + '<tspan fill="#1F9E5A">' + it.suf + "</tspan>";
      eq3(made);
      $("fs").innerHTML = isY ? stem + '<b class="fixed">i' + it.suf + "</b>" : it.w + '<b class="fixed">' + it.suf + "</b>";
      // pour into a cup; the cup slides along the counter and the new word goes up on the menu
      var f = $("blfill"); if (f) f.setAttribute("d", "M304 208 L302 180 H358 L356 208Z");
      add(cup3("cp3", BLX, 296, col, it.out, 0.3)); SFX.splash();
      later(function () { moveTo("cp3", 400, 296, 1, T(600)); }, T(80));
      MENUK.push(it.out);
      later(function () { var g = $("menuw"); if (g) g.insertAdjacentHTML("beforeend", menuLine(it.out, MENUK.length - 1)); SFX.chime(); cls("menu3", "glowc"); later(function () { cls("menu3", "glowc", false); }, 1200); }, T(800));
      SFX.ding(); good(it.ok[1], it.ok[2]); mark(!missedQ, card);
      wait(function () { if (my !== run) return; say(it.ok[0]); nextBtn(function () { playG3(r + 1, done); }); }, T(1400));
    }
  }
