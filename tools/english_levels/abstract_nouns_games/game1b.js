  /* ================= game 1: Mo's Claw Machine ================= */
  // the Noun Box keeps concrete nouns; the Feelings Cloud keeps abstract nouns
  var CLOUDK = [], BOXK = [];
  var BX = 492, BY = 318, BS = 0.86, CX = 500, CY = 70, PX = 332, PY = 146;
  var CAPC = ["#E5533D", "#2F6FD6", "#FFB020", "#2FB36B", "#7A4FD8", "#FF8FB1", "#4FC3C9"];
  function capsule(x, y, c, id) {
    return '<g' + (id ? ' id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"' : ' transform="translate(' + x + " " + y + ')"') + '>' +
      '<circle r="15" fill="#fff" stroke="#5B6B86" stroke-width="2.5"/><path d="M-15 0 A15 15 0 0 1 15 0Z" fill="' + c + '" stroke="#5B6B86" stroke-width="2.5"/><ellipse cx="-6" cy="-7" rx="3.5" ry="2.4" fill="#fff"/></g>';
  }
  // capsules lying in the machine; the top row can be grabbed
  var PILE = [[54, 221], [86, 221], [118, 221], [150, 221], [182, 221], [70, 194], [102, 194], [134, 194], [166, 194]];
  function claw() {
    return '<g id="claw" class="mv" style="transform:translate(70px,70px)"><path d="M0 -300 V-6" stroke="#5B6B86" stroke-width="3"/>' +
      '<g id="clawcap"></g>' +
      '<g id="pl" transform="rotate(8)"><path d="M-8 2 Q-26 14 -20 30 L-12 34" stroke="#8A97AD" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<g id="pr" transform="rotate(-8)"><path d="M8 2 Q26 14 20 30 L12 34" stroke="#8A97AD" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<rect x="-13" y="-8" width="26" height="14" rx="5" fill="#C9D2DE" stroke="#5B6B86" stroke-width="2.5"/></g>';
  }
  function prongs(open) { var a = open ? 30 : 8, l = $("pl"), r = $("pr"); if (l) l.setAttribute("transform", "rotate(" + a + ")"); if (r) r.setAttribute("transform", "rotate(" + (-a) + ")"); }
  function machineArt(skip) {
    var pile = PILE.map(function (p, i) { return i === skip ? "" : '<g id="pc' + i + '">' + capsule(p[0], p[1], CAPC[i % CAPC.length]) + "</g>"; }).join("");
    return '<g id="cm">' +
      // lights on the sign
      '<rect x="24" y="12" width="220" height="40" rx="12" fill="#7A4FD8" stroke="#4B2C99" stroke-width="3"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return '<circle class="blink2" style="animation-delay:' + (i % 2) * 0.4 + 's" cx="' + (36 + i * 22) + '" cy="18" r="3" fill="#FFD84D"/>'; }).join("") +
      '<text x="134" y="43" text-anchor="middle" font-size="19" font-weight="900" fill="#fff" ' + F + ">MO'S CLAW</text>" +
      // the glass box
      '<rect x="30" y="52" width="208" height="186" fill="#4B2C99"/><rect x="36" y="56" width="196" height="180" fill="#E6F4FF"/>' +
      '<path d="M44 62 L60 62 L44 110Z" fill="#fff"/>' +
      '<rect x="40" y="60" width="188" height="6" rx="3" fill="#8A97AD"/>' +
      '<rect x="198" y="228" width="34" height="8" fill="#1E2A4A"/>' +
      '<g clip-path="url(#glass)">' + pile + claw() + "</g>" +
      // the base: GRAB button, joystick and the prize door
      '<rect x="24" y="238" width="220" height="82" rx="10" fill="#7A4FD8" stroke="#4B2C99" stroke-width="3"/>' +
      '<g id="grabb" class="tapc"><circle cx="78" cy="280" r="25" fill="#B0285C"/><circle id="grabtop" cx="78" cy="276" r="25" fill="#E5533D" stroke="#B0285C" stroke-width="3"/><text x="78" y="282" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" ' + N + ">GRAB</text></g>" +
      '<rect x="124" y="284" width="30" height="10" rx="5" fill="#4B2C99"/><path d="M139 286 L139 262" stroke="#C9D2DE" stroke-width="5" stroke-linecap="round"/><circle cx="139" cy="260" r="9" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5"/>' +
      '<rect x="190" y="262" width="44" height="40" rx="8" fill="#1E2A4A"/><text x="212" y="314" text-anchor="middle" font-size="10" font-weight="900" fill="#fff" ' + N + ">PRIZE</text></g>";
  }
  // the Feelings Cloud: a round cloud; the abstract nouns it keeps sit inside it as word cards
  var CLC = [[-70, 22, 26], [-46, -6, 30], [-8, -18, 34], [32, -16, 32], [64, 4, 28], [78, 26, 22]];
  function cloudArt() {
    var sh = function (st) { return '<rect x="' + (CX - 92) + '" y="' + (CY + 4) + '" width="184" height="54" rx="22"' + st + "/>" + CLC.map(function (c) { return '<circle cx="' + (CX + c[0]) + '" cy="' + (CY + c[1]) + '" r="' + c[2] + '"' + st + "/>"; }).join(""); };
    return '<g id="cloud" class="tapc"><g id="cloudb">' + sh(' fill="#C23A6B" stroke="#C23A6B" stroke-width="8"') + sh(' fill="#FFE0EA"') +
      '<text x="' + CX + '" y="' + (CY - 22) + '" text-anchor="middle" font-size="13" font-weight="900" fill="#C23A6B" ' + N + ">FEELINGS CLOUD</text>" +
      '<text x="' + CX + '" y="' + (CY - 6) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#C23A6B" ' + N + ">abstract nouns</text>" +
      '<g id="cloudk">' + CLOUDK.map(function (w, i) { return wchip(w, i, "a"); }).join("") + "</g></g></g>";
  }
  // a word card kept in the cloud (stage units) or in the box (box units, two rows peeking over the rim)
  var SLOT = { a: [[-44, 18], [44, 18], [-44, 41], [44, 41]], c: [[-36, -95], [38, -95], [-30, -117], [42, -117]] };
  function wchip(w, i, k) {
    var p = SLOT[k][i] || SLOT[k][0], x = k === "a" ? CX + p[0] : p[0], y = k === "a" ? CY + p[1] : p[1], fs = k === "a" ? 13 : 17, ww = w.length * fs * 0.56 + 12, col = k === "a" ? "#C23A6B" : "#1F9E5A";
    return '<g class="pop"><rect x="' + (x - ww / 2) + '" y="' + (y - fs * 0.8) + '" width="' + ww + '" height="' + (fs * 1.6) + '" rx="' + (fs * 0.5) + '" fill="#fff" stroke="' + col + '" stroke-width="2.5"/><text x="' + x + '" y="' + (y + fs * 0.36) + '" text-anchor="middle" font-size="' + fs + '" font-weight="600" fill="#1E2A4A" ' + F + ">" + w + "</text></g>";
  }
  // the Noun Box keeps its lid open once a word is inside, so the words can be seen
  function lidWide() { var L = $("lid"); if (L) L.style.display = "none"; var g = $("boxin"); if (g) g.innerHTML = '<ellipse cx="0" cy="-82" rx="62" ry="12" fill="#5A3A1E"/>'; }
  function lidRest() { if (BOXK.length) lidWide(); else { lid(false); var L = $("lid"); if (L) L.style.display = ""; } }
  function boxArt() {
    var b = nbox(BX, BY, BS).replace('<g id="boxin"></g>', '<g id="boxin"></g><g id="boxwb">' + BOXK.slice(2).map(function (w, i) { return wchip(w, i + 2, "c"); }).join("") + '</g><g id="boxwf">' + BOXK.slice(0, 2).map(function (w, i) { return wchip(w, i, "c"); }).join("") + "</g>");
    return '<g id="boxt" class="tapc">' + b +
      '<g transform="translate(386 296)"><path d="M0 0 V-30" stroke="#8A5A20" stroke-width="5"/><rect x="-46" y="-62" width="92" height="38" rx="9" fill="#DDF7E8" stroke="#1F9E5A" stroke-width="3"/>' +
      '<text y="-46" text-anchor="middle" font-size="13" font-weight="900" fill="#1F9E5A" ' + N + ">NOUN BOX</text>" +
      '<text y="-31" text-anchor="middle" font-size="11" font-weight="800" fill="#1F9E5A" ' + N + ">concrete nouns</text></g></g>";
  }
  function arcadeBg() {
    return '<defs><clipPath id="glass"><rect x="36" y="56" width="196" height="180"/></clipPath></defs>' +
      '<rect width="600" height="330" fill="#F3EEFF"/><rect y="296" width="600" height="34" fill="#DCD3F5"/>' +
      [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M' + (262 + i * 56) + ' 296 l20 34" stroke="#CFC4EE" stroke-width="3"/>'; }).join("") +
      '<circle cx="300" cy="40" r="4" fill="#FFD84D"/><circle cx="420" cy="170" r="3" fill="#FF8FB1"/><circle cx="590" cy="190" r="3" fill="#4FA3E8"/>';
  }
  /* ---------- the prize pictures: (0, 0) is the middle of the card's picture, the ground is at y 44 ---------- */
  function wrapAt(x, y, s, html) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + html + "</g>"; }
  function feelPic(k) {
    var g = glow("pzg", 0, -6, k, 1.55, "");
    if (k === "sadness") g = g.replace('<path d="M-7 4 q7 7 14 0"', '<path d="M-7 9 q7 -7 14 0"').replace('<circle cx="-6" cy="-3"', '<path d="M-4 3 q-2 6 0 7 q2 -1 0 -7Z" fill="#4FA3E8"/><circle cx="-6" cy="-3"');
    if (k === "kindness") g = g.replace('<path d="M-7 4', heart(0, 30, 0.9, "#1F9E5A") + '<path d="M-7 4');
    if (k === "friendship") g = g.replace('<path d="M-7 4', '<path d="M-28 22 q8 -8 16 0 M28 22 q-8 -8 -16 0" stroke="#2F6FD6" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-7 4');
    if (k === "childhood") g = g.replace('<path d="M-7 4', '<path d="M-6 -26 q6 -8 12 0" stroke="#C97A00" stroke-width="3" fill="none"/><path d="M-7 4');
    return g;
  }
  var PIC = {
    girl: function () { return kid("pzk", 0, 44, 0.72, KIM); },
    doctor: function () { return kid("pzk", 0, 44, 0.72, { shirt: "#FFFFFF", pants: "#5B6B86", hair: "#2B1B0E" }) + '<rect x="4" y="-2" width="10" height="3.5" fill="#E5533D"/><rect x="7.3" y="-5.3" width="3.5" height="10" fill="#E5533D"/>'; },
    baby: function () { return wrapAt(0, 30, 3, baby()); },
    park: function () { return '<rect x="-58" y="34" width="116" height="10" rx="4" fill="#8FD07A"/>' + wrapAt(-26, 44 - GY, 1, tree(0)) + '<rect x="6" y="14" width="46" height="6" rx="2" fill="#C98A4B"/><rect x="6" y="2" width="46" height="5" rx="2" fill="#C98A4B"/><path d="M10 20 V40 M48 20 V40" stroke="#8A5A20" stroke-width="4"/>' + '<path d="M40 44 V24" stroke="#2E8B57" stroke-width="3"/><circle cx="40" cy="20" r="6" fill="#FF8FB1"/><circle cx="40" cy="20" r="2.5" fill="#FFD84D"/>'; },
    zoo: function () { return '<rect x="-46" y="-30" width="9" height="74" fill="#8A5A20"/><rect x="37" y="-30" width="9" height="74" fill="#8A5A20"/><rect x="-54" y="-48" width="108" height="30" rx="8" fill="#2FB36B" stroke="#16733F" stroke-width="3"/><text x="0" y="-26" text-anchor="middle" font-size="20" font-weight="900" fill="#fff" ' + F + '>ZOO</text><path d="M-37 0 H37 M-37 20 H37" stroke="#A86F36" stroke-width="3"/><path d="M-20 -18 V44 M0 -18 V44 M20 -18 V44" stroke="#A86F36" stroke-width="3"/>'; },
    school: function () { return '<rect x="-50" y="-10" width="100" height="54" fill="#FFE7B0" stroke="#C97A00" stroke-width="3"/><path d="M-58 -8 L0 -44 L58 -8Z" fill="#E5533D" stroke="#B0285C" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-20" r="7" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><rect x="-11" y="16" width="22" height="28" fill="#A86F36"/><rect x="-40" y="4" width="18" height="14" fill="#CFEFFF" stroke="#5B6B86" stroke-width="2"/><rect x="22" y="4" width="18" height="14" fill="#CFEFFF" stroke="#5B6B86" stroke-width="2"/>'; },
    beach: function () { return '<rect x="-60" y="-40" width="120" height="84" rx="8" fill="#CFEFFF"/><circle cx="38" cy="-22" r="10" fill="#FFD84D"/><path d="M-60 6 q15 -8 30 0 t30 0 t30 0 t30 0 V20 H-60Z" fill="#4FA3E8"/><path d="M-60 20 H60 V36 q0 8 -8 8 H-52 q-8 0 -8 -8Z" fill="#F2D59B"/><path d="M-22 40 V-12" stroke="#5B6B86" stroke-width="3"/><path d="M-48 -10 Q-22 -38 4 -10Z" fill="#E5533D"/>'; },
    dog: function () { return dog("pzd", -4, 44, 1.05); },
    cat: function () { return kitten("pzc", 12, 44, 1.45); },
    bird: function () { return wrapAt(0, 6, 2.1, bird("pzb", 0, 0)); },
    fish: function () { return '<path d="M-42 -20 h84 v50 q0 14 -14 14 h-56 q-14 0 -14 -14Z" fill="#DCEFFF" stroke="#8FA3C0" stroke-width="3"/><g class="wv"><ellipse cx="-2" cy="10" rx="17" ry="11" fill="#FFB020"/><path d="M13 10 l15 -11 v22Z" fill="#FFB020"/><circle cx="-10" cy="8" r="2.6" fill="#1E2A4A"/></g>'; },
    frog: function () { return '<ellipse cx="0" cy="38" rx="44" ry="7" fill="#8FD07A"/><ellipse cx="0" cy="18" rx="30" ry="22" fill="#4CC36A" stroke="#1F8A45" stroke-width="3"/><circle cx="-15" cy="-6" r="11" fill="#4CC36A" stroke="#1F8A45" stroke-width="3"/><circle cx="15" cy="-6" r="11" fill="#4CC36A" stroke="#1F8A45" stroke-width="3"/><circle cx="-15" cy="-7" r="5" fill="#fff"/><circle cx="15" cy="-7" r="5" fill="#fff"/><circle cx="-14" cy="-6" r="2.6" fill="#1E2A4A"/><circle cx="16" cy="-6" r="2.6" fill="#1E2A4A"/><path d="M-12 18 q12 9 24 0" stroke="#1F8A45" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-24" cy="38" rx="10" ry="5" fill="#4CC36A"/><ellipse cx="24" cy="38" rx="10" ry="5" fill="#4CC36A"/>'; },
    cake: function () { return wrapAt(0, 44, 1.6, cake(0, 0)); },
    ball: function () { return '<circle cx="0" cy="12" r="30" fill="#2F6FD6" stroke="#1E4FA0" stroke-width="3"/><path d="M-30 12 H30 M0 -18 Q-16 12 0 42 M0 -18 Q16 12 0 42" stroke="#fff" stroke-width="4" fill="none"/>'; },
    hat: function () { return '<path d="M-30 40 L0 -36 L30 40Z" fill="#7A4FD8" stroke="#4B2C99" stroke-width="3" stroke-linejoin="round"/><path d="M-19 12 L19 12 M-10 -12 L10 -12" stroke="#FFD84D" stroke-width="6"/><circle cx="0" cy="-38" r="9" fill="#FFD84D" stroke="#E0B400" stroke-width="2"/><rect x="-36" y="36" width="72" height="9" rx="4" fill="#4FA3E8"/>'; },
    book: function () { return '<path d="M0 -14 Q-24 -24 -48 -16 V34 Q-24 26 0 36Z" fill="#fff" stroke="#2F6FD6" stroke-width="3" stroke-linejoin="round"/><path d="M0 -14 Q24 -24 48 -16 V34 Q24 26 0 36Z" fill="#fff" stroke="#2F6FD6" stroke-width="3" stroke-linejoin="round"/><path d="M-38 -4 q12 -4 28 0 M-38 8 q12 -4 28 0 M10 -4 q14 -4 28 0 M10 8 q14 -4 28 0" stroke="#8FA3C0" stroke-width="2.5" fill="none"/><path d="M0 -14 V36" stroke="#2F6FD6" stroke-width="3"/><path d="M-50 34 Q-24 26 0 40 Q24 26 50 34 V40 Q24 32 0 44 Q-24 32 -50 40Z" fill="#2F6FD6"/>'; },
    kite: function () { return '<path d="M-6 -40 L22 -6 L-6 30 L-34 -6Z" fill="#FF8FB1" stroke="#C23A6B" stroke-width="3" stroke-linejoin="round"/><path d="M-6 -40 V30 M-34 -6 H22" stroke="#C23A6B" stroke-width="2.5"/><path d="M-6 30 q8 6 0 12 q-8 6 0 12" stroke="#5B6B86" stroke-width="2" fill="none"/><path d="M-10 38 l8 -4 v8Z M-10 50 l8 -4 v8Z" fill="#FFD84D"/><path d="M22 -6 Q40 10 46 44" stroke="#5B6B86" stroke-width="1.6" fill="none"/>'; }
  };
  function prizeCard(it) {
    var pic = it.k === "a" ? feelPic(it.w) : PIC[it.w]();
    return '<g id="prize" class="mv" style="transform:translate(' + PX + "px," + PY + 'px)"><g class="pop">' +
      '<rect x="-70" y="-78" width="140" height="152" rx="16" fill="#fff" stroke="#7A4FD8" stroke-width="4"/>' +
      '<g transform="translate(0 -16) scale(.92)">' + pic + "</g>" +
      '<text x="0" y="62" text-anchor="middle" font-size="25" font-weight="700" fill="#1E2A4A" ' + F + ">" + it.w + "</text></g></g>";
  }
  function moHop() { cls("mohop", "mhop", false); var m = $("mohop"); if (m) void m.getBoundingClientRect(); cls("mohop", "mhop"); later(function () { cls("mohop", "mhop", false); }, 1000); }
  // the whole grab: move over a capsule, drop, close, lift, carry to the prize door, let go; then the prize opens
  function grabRun(it, cb) {
    var k = rnd(4) + 5, p = PILE[k], tx = p[0], ty = p[1];
    SFX.whir();
    moveTo("claw", tx, 70, 0, T(800));
    later(function () { prongs(true); SFX.click(); moveTo("claw", tx, ty - 26, 0, T(700)); }, T(850));
    later(function () { prongs(false); SFX.click(); rm("pc" + k); var c = $("clawcap"); if (c) c.innerHTML = '<g id="held" style="transition:transform ' + T(450) + 'ms ease-in">' + capsule(0, 26, CAPC[k % CAPC.length]) + "</g>"; }, T(1650));
    later(function () { SFX.whir(); moveTo("claw", tx, 70, 0, T(700)); }, T(1900));
    later(function () { moveTo("claw", 215, 70, 0, T(700)); }, T(2650));
    later(function () { prongs(true); SFX.pop(); var h = $("held"); if (h) h.style.transform = "translateY(190px)"; }, T(3400));
    later(function () { rm("held"); prongs(false); add(capsule(212, 286, CAPC[k % CAPC.length], "cap2")); SFX.boing(); moHop(); }, T(3900));
    later(function () { moveTo("cap2", PX, PY, 2.4, T(550)); }, T(4150));
    later(function () { rm("cap2"); add(prizeCard(it)); SFX.ding(); burst(PX + 60, PY - 70); cb(); }, T(4750));
  }
  // right: a concrete noun goes into the box; an abstract noun floats up into the cloud
  function toBox(cb) {
    lid(true); SFX.pop();
    moveTo("prize", BX, BY - 110, 0.35, T(700));
    later(function () { rm("prize"); SFX.chomp(); cls("boxb", "shake2"); later(function () { cls("boxb", "shake2", false); }, 700); var n = BOXK.length - 1, g = $(n < 2 ? "boxwf" : "boxwb"); if (g) g.insertAdjacentHTML("beforeend", wchip(BOXK[n], n, "c")); lidWide(); }, T(750));
    later(function () { SFX.burp(); cb(); }, T(1300));
  }
  function toCloud(k, cb) {
    moveTo("prize", CX, CY, 0.3, T(800)); SFX.whoosh();
    later(function () { rm("prize"); SFX.chime(); var g = $("cloudk"); if (g) g.insertAdjacentHTML("beforeend", wchip(k, CLOUDK.length - 1, "a")); cls("cloudb", "glowc"); later(function () { cls("cloudb", "glowc", false); }, 1200); }, T(850));
    later(cb, T(1400));
  }
  // wrong: the cloud cannot hold a concrete noun (it falls through); the box cannot keep an abstract noun (it is spat out)
  function fallThrough(cb) {
    moveTo("prize", CX, CY, 0.45, T(700)); SFX.whoosh();
    later(function () { var e = $("prize"); if (e) e.style.transition = "transform " + T(500) + "ms ease-in"; moveTo("prize", CX - 70, 250, 0.45); }, T(800));
    later(function () { SFX.boing(); }, T(1300));
    later(function () { var e = $("prize"); if (e) e.style.transition = "transform " + T(700) + "ms ease-out"; moveTo("prize", PX, PY, 1); }, T(2100));
    later(cb, T(2900));
  }
  function spitOut(cb) {
    lid(true); SFX.pop();
    moveTo("prize", BX, BY - 110, 0.35, T(700));
    later(function () { lid(false); SFX.chomp(); cls("boxb", "shake2"); }, T(750));
    later(function () { cls("boxb", "shake2", false); lid(true); SFX.cough(); var e = $("prize"); if (e) e.style.transition = "transform " + T(700) + "ms ease-out"; moveTo("prize", PX, PY, 1); }, T(1600));
    later(lidRest, T(2300));
    later(cb, T(2500));
  }
  var KIND = { c: ["Noun Box", "concrete noun · 具体名词"], a: ["Feelings Cloud", "abstract noun · 抽象名词"] };
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, missedQ = false, over = false, busy = true, grabbed = false;
    world(arcadeBg(), machineArt() + cloudArt() + boxArt() + '<g id="mow" transform="translate(278 318)"><g id="mohop">' + mo(0, 0, 0.4) + "</g></g>" + prof(572, 318, 0.36));
    if (BOXK.length) lidWide();
    panel.innerHTML = taskHTML("Press <b>GRAB</b> to catch a prize!", "按 GRAB 抓一个奖品！", '<div style="text-align:center"><button class="btn hgo2" id="grabp">🕹️ GRAB <small>抓！</small></button></div>');
    var card = rc("cn-" + it.id, it.k, 'Is "' + it.w + '" a concrete noun or an abstract noun?', ["a concrete noun", "an abstract noun"], it.k === "c" ? "a concrete noun" : "an abstract noun", strip(it.ok[1]));
    function ready() { busy = false; cls("grabb", "ready"); }
    if (first) sayAll(["i1", "mo1", "i1b"], function () { if (my === run) ready(); });
    else ready();
    function grab() {
      if (busy || grabbed || locked() || my !== run) return;
      grabbed = true; busy = true; cls("grabb", "ready", false); SFX.click();
      var gt = $("grabtop"); if (gt) gt.setAttribute("cy", "280");
      later(function () { var g2 = $("grabtop"); if (g2) g2.setAttribute("cy", "276"); }, 200);
      var gp = $("grabp"); if (gp) gp.disabled = true;
      grabRun(it, function () {
        if (my !== run) return;
        panel.innerHTML = taskHTML("Where does <b>" + it.w + "</b> go?", it.w + " 应该放到哪里？", '<div class="tray" id="tray"></div>');
        var tray = $("tray");
        ["c", "a"].forEach(function (k) {
          var c = cardEl(KIND[k][0], "kindc k" + k); c.setAttribute("data-w", k); c.innerHTML = KIND[k][0] + "<small>" + KIND[k][1] + "</small>"; tray.appendChild(c);
          pickable(c, function () { return k === "c" ? $("boxt") : $("cloud"); }, function () { choose(k); });
        });
        say(it.say[0], function () { if (my === run) busy = false; });
      });
    }
    function choose(k) {
      if (!grabbed || over || busy || locked() || my !== run) return;
      var tray = $("tray"), c = tray && tray.querySelector('[data-w="' + k + '"]');
      busy = true;
      if (k === it.k) {
        over = true; SFX.ding();
        if (tray) each(tray.querySelectorAll(".card"), function (x) { if (x !== c) x.classList.add("used"); else x.classList.add("pulse"); });
        if (k === "c") { BOXK.push(it.w); toBox(moHop); }
        else { CLOUDK.push(it.w); toCloud(it.w, moHop); }
        good(it.ok[1], it.ok[2]); mark(!missedQ, card);
        wait(function () { if (my !== run) return; say(it.ok[0]); nextBtn(function () { playG1(r + 1, done); }); }, T(1500));
      } else {
        missedQ = true; if (c) shakeEl(c);
        var back = function () {};
        if (k === "a") fallThrough(back); else spitOut(back);
        explainLater(it.no, T(2600), my, function () { busy = false; });
      }
    }
    var gp = $("grabp"); if (gp) gp.onclick = grab;
    var gb = $("grabb"); if (gb) gb.addEventListener("click", grab);
    var bt = $("boxt"); if (bt) bt.addEventListener("click", function () { choose("c"); });
    var cl = $("cloud"); if (cl) cl.addEventListener("click", function () { choose("a"); });
  }

