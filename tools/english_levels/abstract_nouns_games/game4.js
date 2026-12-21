  /* ================= game 4: Kim's Feelings Theater ================= */
  // a scene plays in the theater frame; the child picks the one word that fits the sentence (on the stage or in the tray).
  // Every right word sends a sunbeam to the Grumpy Cloud: it shrinks and one flower in Mo's garden blooms.
  // After the last sentence the cloud breaks up and the whole garden blooms.
  var BLOOM4 = 0, N4 = 8;
  var FLX = [262, 292, 322, 352, 382, 412, 442, 472];
  function theaterBg(clear) {
    return '<rect id="sky4" width="600" height="330" fill="' + (clear ? "#CFEFFF" : "#AFC3D8") + '"/><g id="sun4"><circle cx="500" cy="118" r="34" fill="#FFD84D"/>' +
      [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M500 70 V58" stroke="#FFB020" stroke-width="6" stroke-linecap="round" transform="rotate(' + a + ' 500 118)"/>'; }).join("") + "</g>" +
      '<path d="M0 282 Q150 266 300 280 T600 274 V330 H0Z" fill="#8FD07A"/><rect x="250" y="290" width="244" height="30" rx="12" fill="#8A5A20"/>';
  }
  function curtains() {
    var sc = ""; for (var x = 14; x < 230; x += 27) sc += '<path d="M' + x + " 84 q13.5 14 27 0" + '" fill="#C2263B"/>';
    return '<rect x="8" y="64" width="228" height="22" rx="6" fill="#C2263B" stroke="#8E1428" stroke-width="2"/>' + sc +
      '<path d="M22 84 H44 Q34 180 46 214 Q30 250 22 298Z" fill="#C2263B" stroke="#8E1428" stroke-width="2"/><path d="M222 84 H200 Q210 180 198 214 Q214 250 222 298Z" fill="#C2263B" stroke="#8E1428" stroke-width="2"/>' +
      '<circle cx="42" cy="214" r="5" fill="#FFD84D"/><circle cx="202" cy="214" r="5" fill="#FFD84D"/>';
  }
  function flower4(i, open) {
    var x = FLX[i], c = ["#FF7A9A", "#FFD84D", "#7A4FD8", "#4FA3E8", "#FF8FB1", "#FFA41B", "#E5533D", "#2FB36B"][i];
    if (!open) return '<g id="fl4_' + i + '"><path d="M' + x + ' 292 V280" stroke="#2E8B57" stroke-width="3"/><circle cx="' + x + '" cy="278" r="4" fill="#5BD08A"/></g>';
    return '<g id="fl4_' + i + '"><path d="M' + x + ' 292 V262" stroke="#2E8B57" stroke-width="3"/><path d="M' + x + ' 280 q-10 -6 -12 2 q8 4 12 -2Z" fill="#5BD08A"/><g class="pop">' +
      [0, 72, 144, 216, 288].map(function (a) { return '<circle cx="' + x + '" cy="252" r="6" fill="' + c + '" transform="rotate(' + a + " " + x + ' 258)"/>'; }).join("") + '<circle cx="' + x + '" cy="258" r="4.5" fill="#FFF1A8"/></g></g>';
  }
  function cloud4(n) {
    var s = Math.max(0.35, 1 - n * 0.08);
    return '<g id="cl4" class="mv" style="transform:translate(500px,112px) scale(' + s + ')"><g id="cl4b">' +
      '<g id="rain4">' + [-40, -16, 8, 32, 52].map(function (x, i) { return '<path class="rain" style="animation-delay:' + (i * 0.17) + 's" d="M' + x + " 40 l-4 12" + '" stroke="#4FA3E8" stroke-width="4" stroke-linecap="round"/>'; }).join("") + "</g>" +
      '<path d="M-66 30 Q-86 30 -84 10 Q-82 -10 -60 -8 Q-56 -40 -24 -40 Q-4 -60 22 -42 Q52 -50 58 -18 Q84 -16 82 8 Q80 30 58 30Z" fill="#7F8A9C" stroke="#5B6577" stroke-width="3"/>' +
      '<path d="M-30 -14 l14 6 M30 -14 l-14 6" stroke="#2C3340" stroke-width="4" stroke-linecap="round"/><circle cx="-20" cy="-2" r="4" fill="#2C3340"/><circle cx="20" cy="-2" r="4" fill="#2C3340"/>' +
      '<path d="M-14 18 q14 -12 28 0" stroke="#2C3340" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>';
  }
  function tag4(i, w, x) { var y = 86 + i * 50;
    var ww = w.length * 12.5 + 28;
    return '<g id="tg4_' + i + '" class="mv tapc tg4" data-w="' + w + '"><g class="pop" style="animation-delay:' + (i * 0.12) + 's"><rect x="' + (x - ww / 2) + '" y="' + y + '" width="' + ww + '" height="40" rx="12" fill="#fff" stroke="#7A4FD8" stroke-width="3"/>' +
      '<text x="' + x + '" y="' + (y + 28) + '" text-anchor="middle" font-size="22" font-weight="700" fill="#1E2A4A" ' + F + ">" + w + "</text></g></g>";
  }
  function tagOff(i) { var g = $("tg4_" + i); if (!g) return; g.querySelector("rect").setAttribute("fill", "#EEF0F4"); g.querySelector("rect").setAttribute("stroke", "#AEB8C8"); g.querySelector("text").setAttribute("fill", "#AEB8C8"); }
  /* ---------- the scene for each sentence (game 2 and game 3 pictures, and a few new ones) ---------- */
  var SCN4 = {
    kick: function () { return frameArt(kid("sk", 96, 290, 0.62, KIM) + ball("b4", 166, 279, "#E5533D") + '<path d="M184 262 l14 -6 M186 274 h16" stroke="#8FA3C0" stroke-width="3" stroke-linecap="round"/>'); },
    // Mo is eating the cake: a big bite is gone, crumbs, and "Yum!"
    eat: function () { return frameArt(mo(86, 290, 0.48) + '<rect x="128" y="250" width="80" height="40" rx="4" fill="#A86F36"/>' + cake(168, 250, 0.9) +
      '<circle id="bite4" cx="190" cy="222" r="13" fill="#FFF1D6"/><circle cx="104" cy="226" r="2.5" fill="#F6C1D0"/><circle cx="112" cy="238" r="2" fill="#C98A4B"/><circle cx="196" cy="246" r="2.5" fill="#F6C1D0"/>' +
      '<text x="70" y="160" font-size="22" font-weight="700" fill="#E5533D" ' + F + '>Yum!</text>', "#FFF1D6"); },
    pillow: function () { return SCN3.soft(); },
    read: function () { return frameArt(kid("sk", 96, 290, 0.62, KIM) + '<g transform="translate(140 236) scale(.7)">' + PIC.book() + "</g>", "#FFF1D6"); },
    doglove: function () { return SCN.doglove(); },
    hide: function () { return SCN.hide(); },
    party: function () { return SCN.party(); },
    frog: function () { return SCN.frog(); },
    friends: function () { return SCN.friends(); },
    book: function () { return SCN.book(); },
    cat: function () { return SCN.cat(); },
    dark: function () { return SCN3.dark().replace('<rect x="60" y="200"', '<g class="shiver">' + mo(170, 290, 0.42) + '</g><rect x="60" y="200"'); },
    smile: function () { return SCN.smile(); },
    silly: function () { return frameArt(kid("sk", 72, 290, 0.58, KIM) + '<text x="44" y="150" font-size="20" font-weight="700" fill="#E5533D" ' + F + ">ha ha!</text>" +
      '<g class="shiver">' + mo(160, 290, 0.5) + '<path d="M144 246 L160 212 L176 246Z" fill="#FF7A9A" stroke="#C23A6B" stroke-width="2.5"/><circle cx="160" cy="210" r="6" fill="#FFD84D"/></g>', "#FFE7EC"); },
    lazy: function () { return SCN3.lazy(); },
    bird: function () { return SCN.bird(); }
  };
  var TAG4 = { b: "c", a: "a", d: "s", c: "y" };
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    BLOOM4 = r;
    var it = R4[r], my = run, missedQ = false, over = false, busy = true;
    var opts = shuffle(it.opts.slice()), last = r === R4.length - 1;
    var fl = ""; for (var i = 0; i < N4; i++) fl += flower4(i, i < BLOOM4);
    world(theaterBg(), '<g id="frm4">' + SCN4[it.id]() + curtains() + '</g>' + '<g id="fl4">' + fl + "</g>" + cloud4(BLOOM4) + opts.map(function (w, i) { return tag4(i, w, 336); }).join("") + mo(530, 322, 0.34) + prof(578, 322, 0.28));
    var gapS = it.s.replace("___", '<tspan fill="#E5533D">____</tspan>');
    slAt(gapS, 300, 44, 560, "#1E2A4A");
    panel.innerHTML = taskHTML("Look at the <b>picture</b>. Pick the word that <b>fits</b> the sentence!", "看图片，选出适合句子的词！", '<div class="sent" id="fs">' + it.s.replace("___", '<b class="gap">____</b>') + '</div><div class="tray" id="tray"></div>');
    var card = rc("th-" + it.id, TAG4[it.k], 'Which word fits? "' + it.s + '"', it.opts.slice(), it.ans, strip(it.ok[1]));
    var tray = $("tray");
    opts.forEach(function (w, i) {
      var c = cardEl(w); c.style.animationDelay = (i * 0.12) + "s"; tray.appendChild(c);
      pickable(c, function () { return $("stage"); }, function () { choose(w); });
      var g = $("tg4_" + i); if (g) g.addEventListener("click", function () { choose(w); });
    });
    // every round starts with "Look at the picture": an arrow points at the stage, then the sentence is read
    function go() {
      add('<g id="pt4"><g class="pt4"><path d="M250 176 H286 M250 176 l14 -12 M250 176 l14 12" stroke="#FFB020" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g></g>');
      cls("frm4", "glowc");
      say("look4", function () { if (my !== run) return; rm("pt4"); cls("frm4", "glowc", false); say(it.say[0], function () { if (my === run) busy = false; }); });
    }
    if (first) sayAll(["i4", "mo4"], function () { if (my === run) go(); });
    else go();
    function choose(w) {
      if (over || busy || locked() || my !== run) return;
      var i = opts.indexOf(w), c = tray.querySelector('[data-w="' + w + '"]');
      if (c && c.classList.contains("gone")) return;
      busy = true;
      if (w === it.ans) {
        over = true; SFX.ding();
        each(tray.querySelectorAll(".card"), function (x) { if (x !== c) x.classList.add("used"); else x.classList.add("pulse"); });
        opts.forEach(function (o, j) { if (j !== i) rm("tg4_" + j); });
        $("fs").innerHTML = it.s.replace("___", '<b class="fixed">' + w + "</b>");
        slAt(it.s.replace("___", '<tspan fill="#1F9E5A">' + w + "</tspan>"), 300, 44, 560, "#1E2A4A");
        // the word flies up and turns into a sunbeam; the cloud shrinks and a flower blooms
        moveTo("tg4_" + i, 164, 6 - i * 50, 0.4, T(600)); SFX.whoosh();
        later(function () {
          rm("tg4_" + i); SFX.chime();
          add('<path id="beam4" class="pop" d="M' + (336 + 70) + ' ' + (106 + i * 50) + ' L500 130" stroke="#FFD84D" stroke-width="10" stroke-linecap="round"/>');
          if (BLOOM4 < N4) { var k = BLOOM4; BLOOM4++; var f = $("fl4_" + k); if (f) f.outerHTML = flower4(k, true); }
          var cl = $("cl4"); if (cl) { cl.style.transition = "transform " + T(600) + "ms ease-out"; cl.style.transform = "translate(500px,112px) scale(" + Math.max(0.35, 1 - BLOOM4 * 0.08) + ")"; }
          cls("cl4b", "shake2"); later(function () { cls("cl4b", "shake2", false); rm("beam4"); }, T(700));
        }, T(650));
        good(it.ok[1], it.ok[2]); mark(!missedQ, card);
        wait(function () {
          if (my !== run) return;
          if (!last) { say(it.ok[0]); nextBtn(function () { playG4(r + 1, done); }); return; }
          say(it.ok[0], function () { if (my === run) finale(); });
        }, T(1400));
      } else {
        missedQ = true; if (c) c.classList.add("gone"); tagOff(i);
        // thunder: the cloud rains harder for a moment
        SFX.thunder(); cls("rain4", "pour"); later(function () { cls("rain4", "pour", false); }, T(1400));
        explainLater(it.no[w], T(900), my, function () { busy = false; });
      }
    }
    function finale() {
      // the Grumpy Cloud breaks into three puffs that float away; the sun comes out and every flower opens
      rm("cl4"); SFX.whoosh();
      add([[-1, 0], [0, -1], [1, 0]].map(function (d, j) { return '<g id="pf4_' + j + '" class="mv" style="transform:translate(' + (500 + d[0] * 30) + "px," + (112 + d[1] * 20) + 'px)"><circle r="22" fill="#B8C2D0"/><circle cx="18" cy="4" r="16" fill="#B8C2D0"/></g>'; }).join(""));
      later(function () { moveTo("pf4_0", 230, 60, 0.5, T(1200)); moveTo("pf4_1", 500, -40, 0.5, T(1200)); moveTo("pf4_2", 640, 60, 0.5, T(1200)); }, 50);
      later(function () { for (var j = 0; j < 3; j++) rm("pf4_" + j); }, T(1300));
      var sk = $("sky4"); if (sk) sk.setAttribute("fill", "#CFEFFF");
      cls("sun4", "glowc");
      for (var k = 0; k < N4; k++) (function (k) { later(function () { var f = $("fl4_" + k); if (f) f.outerHTML = flower4(k, true); SFX.pop(); }, T(300 + k * 150)); })(k);
      BLOOM4 = N4;
      later(function () { SFX.tune(); }, T(1500));
      say("fin4", function () { if (my === run) nextBtn(function () { playG4(R4.length, done); }); });
    }
  }
