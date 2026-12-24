  /* ===================== Who Is the Empty Seat For? Four games, one evening, one secret guest =====================
     A game is one mission without a stop between the sentences. Nothing is explained before the child has tried;
     a mistake first does something funny, then one sentence explains it, then the voice reads again and the child tries again. */
  function can28(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  function at28(x, h, s, y) { return gAt(x, y || 298, s || 1, h); }
  function in28(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  function rcq31(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.vt); }
  function pn31(en, zh, x) { panel.innerHTML = taskHTML(en, zh, x || ""); }
  function ok31(t) { note('<span class="ok">✓</span> ' + (t || "")); }
  function cl31(t) { note(t || ""); }
  SFX.don31 = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.16); o.connect(g); g.connect(c.destination); env(c, g, t, 0.004, 0.9, 0.38); o.start(t); o.stop(t + 0.5); };
  SFX.tok31 = function () { beepX(820, 0, 0.3, "triangle"); beepX(1240, 0.01, 0.14, "triangle"); };
  function boomc31(o) { o = o || {}; o.c = o.c || "red"; return o; }
  // Boom from behind, on the sled, feet at (0, 0)
  function bback31(c) { c = L31[c || "red"]; return '<path d="M-26 0 V-26 M26 0 V-26"' + s19(c[1], 15) + '/><path d="M-30 -10 Q-36 -66 0 -66 Q36 -66 30 -10 Q0 2 -30 -10Z" fill="' + c[0] + '"' + s19(c[1], 4) + '/><path d="M0 -20 Q26 -26 20 -52" fill="none"' + s19(c[1], 12) + '/><path d="M0 -20 Q26 -26 20 -52" fill="none"' + s19("#FFC23A", 6) + "/>" + pom31(20, -56, 9, "#fff", c[1]) + gAt(0, -98, 1, [-1, 1].map(function (d) { return '<path d="M' + d * 28 + " -34 Q" + d * 50 + " -62 " + d * 54 + " -30 Q" + d * 48 + " -16 " + d * 34 + ' -18Z" fill="' + c[0] + '"' + s19(c[1], 4) + "/>" + pom31(d * 53, -44, 8, "#FFC23A", "#9C5E00"); }).join("") + fur31(41, 38, 18, 12, "#fff", c[1]) + '<ellipse rx="41" ry="38" fill="#fff"/>' + '<path d="M-20 -14 q10 8 20 0 t20 0 M-14 8 q8 7 15 0 t15 0" fill="none"' + s19("#C9D3E0", 4) + "/>" + pom31(0, -54, 9, "#fff", c[1])); }
  function sled31(c) { c = L31[c]; return '<path d="M-44 -12 V6 M44 -12 V6"' + s19(c[1], 12) + '/><path d="M-50 10 Q-44 -2 -44 -16 M50 10 Q44 -2 44 -16" fill="none"' + s19("#5A3410", 7) + "/>" + R30(-56, -18, 112, 15, 6, c[0], c[1], 4); }
  // a card with a choice: O = values, pic(v), tapped once
  function pick31(o) {
    run++; var my = run, done = false; gtitle.innerHTML = "<b>" + o.t[0] + "</b><span>" + o.t[1] + "</span>";
    var n = o.O.length, w = Math.min(136, 560 / n - 12);
    world(o.bg + o.O.map(function (v, i) { return '<g class="tapc pk10" data-i="' + i + '" transform="translate(' + (300 + (i - (n - 1) / 2) * (w + 14)) + ' 214)"><rect x="' + -w / 2 + '" y="-84" width="' + w + '" height="168" rx="14" fill="#fff"' + s19("#FFB020", 5) + "/>" + o.pic(v) + "</g>"; }).join("") + '<g id="fx"></g>');
    pn31(o.t[2], o.t[3]); say(o.k);
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked() || done) return; done = true; SFX.chime(); var v = o.O[+e.getAttribute("data-i")]; e.querySelector("rect").setAttribute("stroke", "#1F9E5A"); if (o.say) say(o.say(v), function () { o.cb(v); }); else later(function () { o.cb(v); }, T(450)); }); });
    window.__k = function () { return { can: my === run && !done, X: o.O.map(function (_, i) { return 300 + (i - (n - 1) / 2) * (w + 14); }), Y: 214, k: o.k }; };
  }
  function ele31() { return '<path d="M-14 0 V-34 H4 V0Z M34 0 V-34 H54 V0Z"/><ellipse cx="20" cy="-56" rx="42" ry="34"/><circle cx="-24" cy="-76" r="25"/><path d="M-18 -98 Q18 -112 20 -74 Q14 -50 -10 -60Z"/><path d="M-42 -72 Q-58 -40 -46 -14 Q-40 -4 -30 -12" fill="none" stroke="#2B1410" stroke-width="13" stroke-linecap="round"/><path d="M-36 -56 Q-50 -48 -64 -56" fill="none" stroke="#2B1410" stroke-width="6" stroke-linecap="round"/><path d="M60 -62 Q70 -44 62 -30" fill="none" stroke="#2B1410" stroke-width="5" stroke-linecap="round"/>'; }
  function side31(c) { c = L31[c]; return '<path d="M-46 -8 H34 Q60 -8 54 -34 Q48 -46 38 -36" fill="none"' + s19("#5A3410", 8) + '/><path d="M-32 -10 V-26 M0 -10 V-26 M28 -10 V-26"' + s19("#5A3410", 7) + "/>" + R30(-50, -42, 94, 17, 8, c[0], c[1], 5) + '<path d="M44 -34 Q62 -60 40 -76" fill="none"' + s19("#8A5A08", 4) + "/>"; }
  function jarm31() { return [-1, 1].map(function (d) { return '<circle cx="' + d * 15 + '" cy="-34" r="11" fill="#FFB3C7"' + s19("#6E4A2A", 3) + "/>"; }).join("") + '<path d="M-19 0 Q-22 -34 0 -34 Q22 -34 19 0Z" fill="#C99A6B"' + s19("#6E4A2A", 3) + '/><circle cx="-7" cy="-18" r="3.400" fill="#1E2A4A"/><circle cx="7" cy="-18" r="3.400" fill="#1E2A4A"/><circle cy="-10" r="3.600" fill="#F2558A"/>' + '<circle cx="0" cy="1" r="9" fill="#D9964E"' + s19("#6E3A0C", 3) + '/>'; }
  function gsh31(k) { return k === "gma" ? gAt(0, 66, 1.05, shad31(gma30({}))) : k === "ele" ? gAt(0, 66, 1, shad31(ele31())) : gAt(-4, 68, 0.72, shad31(nian31({ still: 1 }))); }
  function seat31(cb) {
    pick31({ t: ["🪑 The empty seat", "空座位是留给谁的？", "Who is coming? <b>Guess!</b>", "谁会来？猜一猜，点一点！"], k: "seat", O: ["gma", "ele", "fur"], bg: seats31({ off: 1, snow: 1 }), pic: gsh31, say: function (v) { return "gs_" + v; }, cb: function (v) { my17.g = v; cb(); } });
  }

  /* ================= game 1: Snow Sled. New Year words with missing first letters; steer to the letter, and it flies into the word ================= */
  var SM31 = [["#E5533D", "#8E2415"], ["#4FA3F0", "#1D4F8F"], ["#4FBF7F", "#1F7A4B"], ["#FFC23A", "#9C5E00"]];
  function snowm31(c, t, o) { // feet at (0, 0), 150 high; t: the letter on its card; o.hat: a witch hat
    c = SM31[c % 4]; o = o || {}; return '<circle cy="-36" r="38" fill="#fff"' + s19("#8FA4C4", 4) + '/><circle cy="-96" r="29" fill="#fff"' + s19("#8FA4C4", 4) + '/><circle cx="-10" cy="-101" r="4.400" fill="#1E2A4A"/><circle cx="11" cy="-101" r="4.400" fill="#1E2A4A"/><path d="M0 -94 L27 -88 L0 -85Z" fill="#FF9A3C"' + s19("#A8480A", 3) + '/><path d="M-12 -80 Q0 -72 12 -80" fill="none"' + s19(K19, 3.4) + '/><path d="M-26 -71 Q0 -60 26 -71" fill="none"' + s19(c[1], 14) + '/><path d="M-26 -71 Q0 -60 26 -71" fill="none"' + s19(c[0], 8) + "/>" + (o.hat ? gAt(0, -118, 1.15, hatw31()) : R30(-22, -152, 44, 32, 4, c[0], c[1], 4) + '<path d="M-34 -120 H34"' + s19(c[1], 8) + "/>") +
      (t ? '<path d="M-36 -44 L-50 -30 M36 -44 L50 -30"' + s19("#6E3A0C", 6) + "/>" + R30(-37, -62, 74, 68, 10, "#FFFDF2", "#6E3A0C", 5) + tt9(t, 0, -10, 56, K19, 800) : "");
  }
  function fire31() { return [[110, 130, "#FFD84D"], [480, 120, "#FF8FB8"], [300, 150, "#8CE0FF"]].map(function (q, z) { var h = "", a; for (a = 0; a < 10; a++) h += '<path d="M' + (14 * Math.cos(a * 0.628)).toFixed(1) + " " + (14 * Math.sin(a * 0.628)).toFixed(1) + " L" + (44 * Math.cos(a * 0.628)).toFixed(1) + " " + (44 * Math.sin(a * 0.628)).toFixed(1) + '"' + s19(q[2], 6) + "/>"; return gAt(q[0], q[1], 1, '<g class="burst31" style="animation-delay:' + z * 0.25 + 's">' + h + "</g>"); }).join(""); }
  function lantl31(t, c) { c = c ? ["#FFC23A", "#9C5E00", "#E5533D", "#8E2415"] : ["#E5533D", "#8E2415", "#FFC23A", "#9C5E00"]; return '<path d="M0 -84 V-66 M-18 66 V92 M0 66 V98 M18 66 V92"' + s19(c[3], 6) + '/><ellipse rx="70" ry="60" fill="' + c[0] + '"' + s19(c[1], 5) + '/><path d="M-36 -51 Q-60 0 -36 51 M36 -51 Q60 0 36 51" fill="none"' + s19(c[1], 4) + "/>" + R30(-32, -70, 64, 16, 5, c[2], c[3], 4) + R30(-32, 54, 64, 16, 5, c[2], c[3], 4) + (t ? '<circle r="40" fill="#FFFDF2"' + s19(c[1], 4) + "/>" + tt9(t, 0, 21, 62, K19, 800) : ""); }
  function fire31() { return [[92, 128, "#FFD84D"], [508, 132, "#FF8FB8"], [300, 140, "#8CE0FF"]].map(function (q, z) { var h = "", a; for (a = 0; a < 10; a++) h += '<path d="M' + (14 * Math.cos(a * 0.628)).toFixed(1) + " " + (14 * Math.sin(a * 0.628)).toFixed(1) + " L" + (44 * Math.cos(a * 0.628)).toFixed(1) + " " + (44 * Math.sin(a * 0.628)).toFixed(1) + '"' + s19(q[2], 6) + "/>"; return gAt(q[0], q[1], 1, '<g class="burst31" style="animation-delay:' + z * 0.25 + 's">' + h + "</g>"); }).join(""); }
  var WIN1 = { // what the finished words say
    "new": function () { return ny31({}) + gAt(180, 316, 1.4, '<g class="dnc19">' + mo28({ still: 1, face: "o" }) + "</g>") + gAt(420, 316, 1.4, '<g class="dnc19">' + who22("bear")("up", "o") + "</g>") + fire31(); },
    red: function () { return ny31({ off: 1 }) + gAt(326, 184, 1.05, '<g class="pop28">' + lantl31("") + "</g>") + gAt(150, 320, 1.5, gma30({ arm: "wave" })) + gAt(500, 320, 1.4, mo28({ still: 1, face: "o" })); },
    lan: function () { return ny31({}) + [110, 300, 490].map(function (x, z) { return gAt(x, 318, 1.3, z === 0 ? mo28({ still: 1 }) : z === 1 ? gma30({ arm: "" }) : who22("bear")("", "")) + '<path d="M' + (x + 26) + " 268 L" + (x + 72) + ' 206"' + s19("#6E3A0C", 6) + "/>" + gAt(x + 72, 240, 0.4, lantl31("", z === 1)); }).join(""); },
    sno: function () { var h = "", z; for (z = 0; z < 26; z++) h += '<circle class="snf31" style="animation-delay:-' + (z * 0.37 % 3).toFixed(2) + 's" cx="' + (z * 83 % 600) + '" cy="' + (z * 47 % 330) + '" r="' + (4 + z % 3) + '" fill="#fff"' + s19("#8FA4C4", 2) + "/>"; return ny31({ day: 1 }) + gAt(300, 320, 1.15, snowm31(0, "")) + gAt(140, 318, 1.35, mo28({ still: 1, face: "o" })) + gAt(466, 318, 1.35, who22("bear")("wave", "")) + h; },
    lun: function () { return PIC31.lun() + fire31(); }
  };
  function playG1(r, done, first) {
    if (first && !my17.g) return seat31(function () { playG1(r, done, first); });
    if (!my17.sled) { if (r) my17.sled = "blue"; else return pick31({ t: ["1. Snow Sled", "给 Boom 选一个雪橇", "Choose a <b>sled</b> for Boom!", "给 Boom 选一个雪橇！"], k: "sled", O: D.OWN.sled, bg: ny31({ off: 1 }), pic: function (v) { return gAt(0, 36, 1.12, side31(v)); }, cb: function (v) { my17.sled = v; playG1(r, done, first); } }); }
    run++; var my = run, S = { busy: true }, it, n = 0, put = {}, miss = false, KY = [], q, X = [130, 470], p = 0, last = 0, tr = [], i, bump = 0, BD = 42, lit = r;
    for (i = 0; i < 12; i++) tr.push([(i % 2 ? 1 : -1) * (300 + (i * 67) % 130), i / 12]);
    function town() { var h = "", j; for (j = 0; j < 5; j++) h += gAt(204 + j * 48, 126, 1, R30(-20, -30, 40, 30, 2, ["#C9483A", "#E08A4A"][j % 2], "#5A1410", 3) + '<path d="M-26 -28 Q-14 -34 -10 -46 H10 Q14 -34 26 -28Z" fill="#3E5A8C"' + s19("#1B2A4E", 3) + "/>" + R30(-7, -20, 14, 13, 2, lit > j ? "#FFE27A" : "#5B6B86", "#5A1410", 2.6)); return h; }
    world(sky30("#2A2F66", "#232757") + moon31(556, 100) + stars31([[30, 90], [96, 104], [160, 96], [450, 100], [500, 92]]) + '<g id="tn">' + town() + '</g><path d="M0 330 V206 Q150 130 300 124 Q450 130 600 206 V330Z" fill="#F2F7FF"' + s19("#9DB3D6", 4) + '/><g id="trs"></g><g id="wd"></g><rect id="hf0" class="tapc" x="0" y="90" width="300" height="240" fill="#fff" fill-opacity="0"/><rect id="hf1" class="tapc" x="300" y="90" width="300" height="240" fill="#fff" fill-opacity="0"/><g id="sgs"></g><g id="sl" class="mv drag6" style="transform:translate(300px,322px)"><g id="slb"><g class="bob21">' + gAt(0, 0, 0.84, sled31(my17.sled)) + gAt(0, -8, 0.62, bback31()) + "</g></g>" + hit20(120, 130) + '</g><g id="act" pointer-events="none"></g><g id="top" pointer-events="none"></g><g id="fly" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    function word(id, win) { // the word on its board; the gap to fill has a pink ring
      var g = {}, ws = it.P.map(function (z) { return z[0]; }), fs = 48; it.gaps.forEach(function (z) { g[z] = 1; }); do { q = nm30(ws, 300, BD, fs, { gap: g, put: put }); fs -= 1; } while (q.w > 500); var gx = q.at[it.gaps[n]];
      in28(id, R30(300 - q.w / 2 - 22, BD - 36, q.w + 44, 72, 14, "#FFF6DC", "#8A5A08", 6) + (win ? nm30(ws.map(function (z) { return z.replace("!", ""); }), 300, BD, fs + 1, it.caps.length ? { kind: "pro" } : {}).h : q.h + (n < it.gaps.length ? '<rect class="glp21" x="' + (gx - q.lw / 2 - 4) + '" y="' + (BD - fs * 0.7) + '" width="' + (q.lw + 8) + '" height="' + fs * 1.36 + '" rx="10" fill="none"' + s19("#F2558A", 5) + "/>" : "")));
    }
    function ltr() { return it.P[it.gaps[n]][0].charAt(0); }
    function lans() { // two lanterns come up the hill, the same letter big and small
      KY = shuffle([1, 0]); p = 0; in28("sgs", KY.map(function (v, z) { var c = ltr(); return '<g id="sg' + z + '" class="tapc"><g class="tapme31' + (z ? " b" : "") + '">' + lantl31(v ? c.toUpperCase() : c.toLowerCase(), z) + '</g><rect x="-92" y="-88" width="184" height="190" fill="#fff" fill-opacity="0"/></g>'; }).join("")); [0, 1].forEach(function (z) { $("sg" + z).addEventListener("click", function () { go(z); }); }); place();
    }
    function place() { var e = 1 - (1 - p) * (1 - p); [0, 1].forEach(function (z) { var g = $("sg" + z); if (g && !g.getAttribute("data-go")) g.setAttribute("transform", "translate(" + (300 + (X[z] - 300) * e).toFixed(1) + " " + (130 + 58 * e).toFixed(1) + ") scale(" + (0.2 + 0.8 * e).toFixed(3) + ")"); }); }
    function item() { it = R1[r]; n = 0; put = {}; miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); cl31(""); in28("fs", it.zh); in28("act", ""); in28("top", ""); word("wd"); lans(); S.busy = false; sayAll((first && !S.told ? ["i1"] : []).concat([it.p])); S.told = 1; }
    function back() { if ($("slb")) $("slb").style.transform = ""; moveTo("sl", 300, 322, 0, T(300)); }
    function go(l) {
      if (!can28(my, S)) return; S.busy = true; try { player.pause(); } catch (e) {} say(""); p = 1; place(); var c = ltr(), ok = (c === c.toUpperCase()) === !!KY[l], e = $("sg" + l), a = [X[l], 188]; e.setAttribute("data-go", 1);
      $("slb").style.transform = "rotate(" + (l ? 8 : -8) + "deg)"; moveTo("sl", X[l], 322, 0, T(320)); SFX.whoosh();
      later(function () {
        if (ok) { // caught: the lantern pops and the letter flies into its place, a capital or a small one
          SFX.pop(); in28("sgs", ""); in28("fly", '<g id="fl1" transform="translate(' + a.join(" ") + ')"><circle r="38" fill="#FFF3B0"' + s19("#C97A00", 5) + "/>" + tt9(c, 0, 20, 58, K19, 800) + "</g>"); sparkle(a[0], a[1], true); back(); var g = it.gaps[n];
          later(function () { hop31("fl1", a, [q.at[g], BD], 14, T(560), function () { in28("fly", ""); put[g] = c; n++; word("wd"); SFX.ding(); sparkle(q.at[g], BD, true); cl31(""); if (n < it.gaps.length) { lans(); S.busy = false; } else fin(); }); }, T(200)); return;
        }
        miss = true; bump = 1; SFX.crash ? SFX.crash() : SFX.boing(); e.innerHTML = '<g class="up31">' + lantl31("", l) + "</g>"; $("sl").style.visibility = "hidden"; var bx = l ? 440 : 160;
        in28("fx", '<g transform="translate(' + bx + ' 326)"><g class="pop28"><path d="M-86 0 Q-90 -34 -58 -36 Q-46 -66 -14 -52 Q14 -76 40 -48 Q82 -50 86 0Z" fill="#fff"' + s19("#8FA4C4", 5) + "/>" + gAt(0, -34, 0.72, boom31({ still: 1, snow: 1, face: "o" }).replace(bhead31({ still: 1, snow: 1, face: "o" }), bhead31({ snow: 1, face: "o" }))) + '<path d="M-86 0 Q-88 -20 -60 -22 Q-30 -40 0 -22 Q34 -40 60 -21 Q88 -20 86 0Z" fill="#fff"' + s19("#8FA4C4", 5) + "/></g></g>");
        later(function () { var x = it.caps.indexOf(it.gaps[n]) >= 0 ? it.xc : it.xs; SFX.boing(); bad(x[1], x[2]); say(x[0], function () { $("sl").style.visibility = ""; in28("fx", ""); back(); bump = 0; lans(); S.busy = false; say(it.p); }); }, T(700));
      }, T(340));
    }
    function fin() { // the word is whole: it comes true, and one more house lights up
      S.over = true; SFX.chime(); lit = r + 1; in28("tn", town()); mark(!miss, rcq31(it, "ss-")); ok31("<b>" + it.ans0 + "</b> " + it.zh);
      later(function () { in28("act", '<g class="pop23">' + WIN1[it.id]() + "</g>"); word("top", 1); confetti(24); SFX.cheer(); if (it.id === "lun") [0, 350, 700].forEach(function (m) { later(SFX.don31, T(m)); }); say(it.p, function () { later(function () { r++; if (r >= R1.length) { confetti(40); return later(done, T(700)); } item(); }, T(900)); }); }, T(500));
    }
    function frame(t) {
      if (my !== run || !$("trs")) return; var dt = last ? Math.min(60, t - last) / 1000 : 0; last = t;
      if (!locked()) { if (!bump) { var h = ""; tr.forEach(function (z) { z[1] += dt * 0.42; if (z[1] > 1.12) z[1] = 0; }); tr.slice().sort(function (a, b) { return a[1] - b[1]; }).forEach(function (o) { var z = o[1] * o[1]; h += pine23(300 + o[0] * (0.22 + 1.05 * z), 130 + 190 * z, 0.14 + 0.95 * z); }); in28("trs", h); } if (p < 1) { p = Math.min(1, p + dt / (FAST ? 0.2 : 0.8)); place(); } }
      window.requestAnimationFrame(frame);
    }
    [0, 1].forEach(function (z) { $("hf" + z).addEventListener("click", function () { go(z); }); });
    pn31("Tap the <b>right letter</b>!", "空格里是大写还是小写？点一点正确的字母灯笼！", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.p); });
    drag12("sl", function () { return [300, 322]; }, function () { return can28(my, S); }, function () { back(); }, function (x) { if (x < 240) go(0); else if (x > 360) go(1); else back(); });
    window.__a = function () { var c = n < it.gaps.length ? ltr() : "A"; return { can: can28(my, S), X: X, Y: 188, B: [300, 280], w: KY.indexOf(c === c.toUpperCase() ? 1 : 0), n: n, put: put, r: r, over: S.over, id: it.id }; };
    item(); window.requestAnimationFrame(frame);
  }

  /* ================= game 2: Boom Drum. The big drum: capital letter; the wood block: small letter ================= */
  function hatw31() { return '<path d="M-26 4 Q0 -6 26 4 L30 8 Q0 -2 -30 8Z M-15 0 L4 -44 L14 -36 L15 0 Q0 -5 -15 0Z" fill="#43208A"' + s19(K19, 3) + "/>"; }
  var PIC31 = {
    hal: function () { return hallow31() + gAt(210, 318, 1.5, mo28({ still: 1 })) + gAt(200, 190, 1.25, hatw31()) + gAt(390, 318, 1.35, who22("bear")("wave", "")) + gAt(390, 176, 1.25, hatw31()); },
    tha: function () { return thanks31() + gAt(150, 320, 1.55, gma30({ arm: "" })) + gAt(462, 320, 1.4, who22("bear")("", "o")); },
    sun: function () { return lake30().replace(/<ellipse[^>]*>/g, "") + gAt(300, 262, 1, R30(-330, -70, 660, 140, 0, "#8FD07C")) + trv31(side21("dog", { run: 1 }), 1.25, 4.6) + trv31(side21("duck", { run: 1 }), 1.25, 4.6, 0.6); },
    bir: function () { return hall29() + gAt(300, 318, 1.5, cake30()) + gAt(140, 318, 1.4, act20(who22("bear"), "sing")) + gAt(464, 318, 1.4, act20(function (a, f) { return gma30({ arm: a, face: f, hat: "party" }); }, "sing")); },
    lab: function () { return labor31() + gAt(120, 312, 1.35, gma30({ arm: "" })) + gAt(486, 312, 1.25, who22("bear")("", "")); },
    ear: function () { return labor31({ pic: 0 }).replace(flg30(), "") + [130, 300, 470].map(function (x, i) { return gAt(x, 306, 1, '<ellipse rx="42" ry="10" fill="#8A5530"' + s19("#5A3410", 4) + '/><g class="bobm30"><path d="M0 0 V-52"' + s19("#6E3A0C", 7) + '/><path d="M0 -30 Q-34 -34 -32 -60 Q-6 -58 0 -30Z M0 -44 Q30 -50 28 -76 Q2 -72 0 -44Z" fill="#5CB868"' + s19("#1F6B3A", 4) + "/></g>"); }).join("") + gAt(216, 312, 1.25, mo28({ still: 1 })) + gAt(392, 312, 1.2, who22("bear")("wave", "")); },
    lun: function () { return ny31({}) + gAt(190, 312, 1.25, '<g class="dnc19">' + boom31({ arm: "up", still: 1 }) + "</g>") + gAt(410, 312, 1.45, '<g class="dnc19">' + gma30({ arm: "up" }) + "</g>"); }
  };
  function trv31(h, s, k, d) { return '<g class="trv28" style="animation-duration:' + k + "s;animation-delay:-" + (d || 0) + 's"><g transform="translate(0 306) scale(' + s + ')">' + h + "</g></g>"; }
  function win31(id, x, y, w, inn) { var h = w * 0.55; return R30(x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12, 10, "#FFC23A", "#8E2415", 4) + '<svg x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" viewBox="0 0 600 330"><g id="' + id + '">' + inn + "</g></svg>"; }
  function plate31(t, fs) { return '<circle r="25" fill="#fff"' + s19(K19, 4) + "/>" + tt9(t, 0, fs * 0.35, fs, K19, 800); }
  function kit31(k, big, small, id) { // the two instruments; k: colour of the drum
    return '<g id="' + id + '1" class="tapc pk31">' + '<g transform="translate(500 326)"><g id="' + id + '1b">' + gAt(0, 0, 1.24, drum31({ c: k })) + gAt(0, -54, 1.05, plate31(big, 36)) + "</g></g>" + '<rect x="418" y="200" width="164" height="128" fill="#fff" fill-opacity="0"/></g>' + '<g id="' + id + '0" class="tapc pk31"><g transform="translate(352 326)"><g id="' + id + '0b">' + '<path d="M-40 -4 V-14 M40 -4 V-14"' + s19("#5A3410", 9) + "/>" + R30(-56, -72, 112, 60, 22, "#D98A4A", "#6E3A0C", 5) + '<path d="M-46 -26 H46"' + s19("#6E3A0C", 6) + "/>" + gAt(0, -50, 0.96, plate31(small, 36)) + '</g></g><rect x="292" y="246" width="120" height="84" fill="#fff" fill-opacity="0"/></g>';
  }
  function hop31(id, a, b, hgt, ms, cb) { var my = run, t0 = 0; function f(t) { if (my !== run) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / ms), e = $(id); if (!e) return; e.setAttribute("transform", "translate(" + (a[0] + (b[0] - a[0]) * q).toFixed(1) + " " + (a[1] + (b[1] - a[1]) * q - hgt * 4 * q * (1 - q)).toFixed(1) + ")"); if (q < 1) window.requestAnimationFrame(f); else cb(); } window.requestAnimationFrame(f); }
  function playG2(r, done, first) {
    if (!my17.drm) { if (r) my17.drm = "blue"; else return pick31({ t: ["2. Boom Drum", "选一面鼓", "Choose a <b>drum</b>!", "选一面鼓！"], k: "drm", O: D.OWN.drm, bg: ny31({}), pic: function (v) { return gAt(0, 56, 1.02, drum31({ c: v })); }, cb: function (v) { my17.drm = v; playG2(r, done, first); } }); }
    run++; var my = run, S = { busy: true }, it, n = 0, put = {}, miss = false, tot = 0, i, c = 0, W = [];
    for (i = r; i < R2.length; i++) tot += R2[i].gaps.length;
    function P(j) { return [84 + j * 116, 214 - j * 12]; }
    for (i = 0; i <= tot; i++) W.push(gAt(P(i)[0], P(i)[1], 1, pole31(300, ["red", "blue", "green", "yellow"][i % 4])));
    world(sky30("#2A2F66", "#232757") + stars31([[24, 80], [120, 66], [214, 92], [300, 70], [90, 130]]) + '<path d="M0 262 L90 196 L190 254 L300 190 L420 262 L600 220 V330 H0Z" fill="#3E4A86"' + s19("#1B2A4E", 4) + '/><g id="cam" class="cam31"><g>' + W.join("") + gAt(P(tot)[0] + 4, P(tot)[1] - 128, 1, '<path d="M0 -60 V-44"' + s19("#5A3410", 4) + "/>" + hong31()) + '</g><g id="bm" transform="translate(' + P(0).join(" ") + ')"><g id="bmb"></g></g></g>' + '<path d="M286 330 V236 Q290 214 320 212 H600 V330Z" fill="#F2F7FF"' + s19("#9DB3D6", 4) + '/><g id="wn"></g><g id="ins"></g><g id="ln"></g><g id="fx" pointer-events="none"></g>');
    function bm(j) { in28("bmb", gAt(0, 0, 0.74, j ? booms31({ jump: 1, face: "o" }) : booms31({ still: 1 }))); }
    function cam(j) { var q = P(j), z = P(0); $("cam").style.transform = "translate(" + (z[0] - q[0]) + "px," + (z[1] - q[1]) + "px)"; }
    function lin() { var g = {}, q; it.gaps.forEach(function (x) { g[x] = 1; }); q = line30(it.P.map(function (w) { return [w[0], w[1] ? "gap" : ""]; }), 300, 34, 31, 590, put); in28("ln", q.h + (n < it.gaps.length ? '<rect class="glp21" x="' + (q.at[it.gaps[n]] - 17) + '" y="12" width="34" height="44" rx="8" fill="none"' + s19("#F2558A", 5) + "/>" : "")); }
    function ins() { var f = it.P[it.gaps[Math.min(n, it.gaps.length - 1)]][0].charAt(0); in28("ins", kit31(my17.drm, f.toUpperCase(), f.toLowerCase(), "dr")); [0, 1].forEach(function (k) { $("dr" + k).addEventListener("click", function () { hit(k); }); }); }
    function item() { it = R2[r]; n = 0; put = {}; miss = false; S.over = false; S.busy = true; title(GAMES[1], (r + 1) + " / " + R2.length); cl31(""); in28("fs", it.zh); in28("wn", win31("wni", 474, 128, 212, PIC31[it.id]())); lin(); ins(); sayAll((first && !S.told ? ["i2"] : []).concat([it.p]), done9(my, function () { S.busy = false; })); S.told = 1; }
    function hit(k) {
      if (!can28(my, S)) return; S.busy = true; try { player.pause(); } catch (e) {} k ? SFX.don31() : SFX.tok31(); kick6("dr" + k + "b", "hit31", T(260)); var g = it.gaps[n], w = it.P[g][0].charAt(0), cap = it.caps.indexOf(g) >= 0;
      if (cap === !!k) {
        put[g] = w; n++; lin(); cl31(""); bm(1); hop31("bm", P(c), P(c + 1), 62, T(620), function () { c++; bm(0); SFX.pop(); cam(c); if (n < it.gaps.length) { ins(); later(function () { S.busy = false; }, T(260)); } else fin(); });
        return;
      }
      miss = true; bm(1); SFX.boing(); var e = $("bmb"); e.setAttribute("class", "spin31"); later(function () { e.setAttribute("class", ""); bm(0); var x = cap ? it.xc : it.xs; bad(x[1], x[2]); say(x[0], function () { say(it.p, done9(my, function () { S.busy = false; })); }); }, T(1000));
    }
    function fin() { // Boom drums the word pattern again, the voice reads the sentence once, and on it goes
      S.over = true; SFX.chime(); confetti(12); mark(!miss, rcq31(it, "bd-")); ok31(it.s); it.gaps.forEach(function (g, j) { later(function () { it.caps.indexOf(g) >= 0 ? SFX.don31() : SFX.tok31(); kick6("dr" + (it.caps.indexOf(g) >= 0 ? 1 : 0) + "b", "hit31", T(200)); kick6("bmb", "jmp31", T(280)); }, T(150 + j * 330)); });
      later(function () { say(it.p, function () { r++; if (r >= R2.length) { SFX.cheer(); confetti(40); bm(1); return later(done, T(900)); } item(); }); }, T(300 + it.gaps.length * 330));
    }
    pn31("Drum the <b>first letters</b>!", "敲出首字母：大鼓是大写，木鱼是小写。", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.p); }); bm(0);
    window.__b = function () { var g = it.gaps[n]; return { can: can28(my, S), w: it.caps.indexOf(g) >= 0 ? 1 : 0, S: [[352, 290], [500, 270]], n: n, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 3: Flashlight Hunt. Which words are the name? Then search the dark shop ================= */
  function bulb31(t, off) { return '<path d="M0 -126 V-66"' + s19("#8A93B8", 5) + "/>" + R30(-18, -76, 36, 30, 5, "#8A93B8", "#2B3350", 4) + '<circle r="54" fill="' + (off ? "#4A5275" : "#FFE27A") + '"' + s19(off ? "#2B3350" : "#B87A00", 5) + "/>" + (t ? tt9(t, 0, 25, 72, K19, 800) : '<path d="M-20 -10 L-4 6 L-14 20 M10 -24 L16 -4 L4 12"' + s19("#1E2A4A", 4) + ' fill="none"/>'); }
  var SL31 = [62, 181, 300, 419, 538];
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, on = {}, n = 0, KY = [], BX = [190, 410], light = false, miss = false, B = [300, 190], G = [], spot, seen = {}, tail = false;
    // ten places on two shelves: the four products, the four plain things, sleepy Mo and a mouse in a cookie jar
    var KS = shuffle(["cereal", "soap", "shoes", "crackers"]), K = [KS[0], "Pshoes", KS[1], "Pcereal", KS[2], "Psoap", "mo", KS[3], "Pcrackers", "jar"];
    if (Math.random() < 0.5) K = [K[5], K[2], K[8], K[0], K[3], K[7], K[9], K[4], K[6], K[1]];
    function xy(j) { return [SL31[j % 5], j < 5 ? 178 : 304]; }
    function thing(k, i) {
      if (k === "mo") return '<g id="mos">' + gAt(0, 0, 0.92, '<g class="slp19">' + mo28({ still: 1 }).replace('<circle cx="14" cy="-76" r="4.500" fill="#1E2A4A"/>', '<path d="M8 -76 q6 5 12 0" fill="none"' + s19(K19, 3) + "/>") + "</g>" + zz19(30, -84)) + "</g>";
      if (k === "jar") return '<path d="M-34 0 Q-42 -8 -40 -60 H40 Q42 -8 34 0Z" fill="#BDE6FF"' + s19("#1D4F8F", 4) + "/>" + [[-18, -12], [14, -14], [-4, -30], [22, -34], [-24, -36]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" fill="#D9964E"' + s19("#6E3A0C", 3) + "/>"; }).join("") + '<g class="bob21">' + gAt(0, -50, 1, jarm31()) + "</g>";
      return k.charAt(0) === "P" ? gAt(0, -2, 1.05, plain31(k.slice(1))) + (k === "Pshoes" || k === "Psoap" ? "" : "") : gAt(0, 0, 0.93, pack31(k));
    }
    function shop(dark) { return R30(0, 0, 600, 330, 0, dark ? "#1A2044" : "#FFEBC2") + '<path d="M60 0 V330 M180 0 V330 M300 0 V330 M420 0 V330 M540 0 V330"' + s19(dark ? "#151A38" : "#F5DCA2", 12) + "/>" + [180, 306].map(function (y) { return R30(-6, y, 612, 13, 2, dark ? "#2E2A50" : "#D9964E", dark ? "#0E1128" : "#6E3A0C", 4); }).join("") + K.map(function (k, j) { var q = xy(j); return '<g transform="translate(' + q.join(" ") + ')">' + (dark ? shad23(thing(k, j).replace(/ id="[^"]*"/g, ""), "#0A0D22") : '<g id="th' + j + '">' + thing(k, j) + "</g>") + "</g>"; }).join(""); }
    world('<clipPath id="bmc"><circle id="bmk" r="74" cx="300" cy="190"/></clipPath><g id="dk">' + shop(1) + '</g><g id="hd"></g><g id="lt" clip-path="url(#bmc)" style="display:none">' + shop(0) + '<g id="hl"></g></g><circle id="rim" cx="300" cy="190" r="74" fill="none"' + s19("#FFE27A", 6) + ' style="display:none"/>' + '<rect id="pad" y="64" width="600" height="266" fill="#fff" fill-opacity="0" style="cursor:pointer;touch-action:none"/>' + '<g id="ln"></g><g id="fl"><g transform="translate(562 32)"><g id="flb">' + R30(-32, -26, 64, 52, 14, "#FFD84D", "#8A5A08", 4) + '<path d="M8 -9 L28 -20 V20 L8 9Z" fill="#fff"' + s19("#8A5A08", 3) + "/>" + R30(-26, -7, 24, 14, 4, "#E5533D", "#8E2415", 3) + '<path d="M-4 -8 L9 -13 V13 L-4 8Z" fill="#8E2415"' + s19("#5A1410", 3) + '/><circle cx="-15" r="3" fill="#fff"/>' + "</g></g>" + '</g><g id="bul"></g><g id="fly" pointer-events="none"></g><g id="run"></g><g id="fx" pointer-events="none"></g>');
    function ltr() { return it.P[it.gaps[n]][0].charAt(0); }
    function lin() { var q = line30(it.P.map(function (w) { return [w[0], w[1] ? "gap" : ""]; }), 262, 32, 27, 520, light ? cur() : on); G = it.gaps.map(function (g) { return q.at[g]; }); in28("ln", R30(0, 0, 600, 64, 0, "#3E3560", "#0E1128", 4) + q.h + (!light && n < it.gaps.length ? '<rect class="glp21" x="' + (G[n] - 15) + '" y="11" width="30" height="42" rx="8" fill="none"' + s19("#F2558A", 5) + "/>" : "")); }
    function bulbs() { // two bulbs hang in the dark: the same letter, big and small
      KY = shuffle([1, 0]); in28("bul", KY.map(function (v, z) { var c = ltr(); return '<g id="bu' + z + '" class="tapc"><g transform="translate(' + BX[z] + ' 196)"><g id="bub' + z + '"><g class="tapme31' + (z ? " b" : "") + '">' + bulb31(v ? c.toUpperCase() : c.toLowerCase()) + '</g></g></g><rect x="' + (BX[z] - 90) + '" y="70" width="180" height="210" fill="#fff" fill-opacity="0"/></g>'; }).join("")); [0, 1].forEach(function (z) { $("bu" + z).addEventListener("click", function () { hit(z); }); });
    }
    function cur() { var p = {}; it.gaps.forEach(function (g) { p[g] = it.P[g][0].charAt(0); }); return p; }
    function beam(x, y) { B = [Math.max(20, Math.min(580, x)), Math.max(84, Math.min(312, y))]; ["bmk", "rim"].forEach(function (i) { $(i).setAttribute("cx", B[0]); $(i).setAttribute("cy", B[1]); }); K.forEach(function (k, j) { var q = xy(j), d = Math.abs(q[0] - B[0]) < 46 && Math.abs(q[1] - 48 - B[1]) < 50; if (d && !seen[j]) { seen[j] = 1; if (k === "mo") { SFX.hic(); kick6("th" + j, "jmp31", T(400)); } else if (k === "jar") { SFX.pop(); kick6("th" + j, "jmp31", T(400)); } } if (!d) seen[j] = 0; }); }
    function lamp(v) { ["lt", "rim"].forEach(function (i) { $(i).style.display = v ? "" : "none"; }); }
    function item() {
      it = R3[r]; on = {}; n = 0; light = false; miss = false; S.over = false; S.busy = true; lamp(0); title(GAMES[2], (r + 1) + " / " + R3.length); cl31(""); in28("fs", it.zh); panel.querySelector(".task").innerHTML = "Tap the <b>right letter</b>!<small>空格里是大写还是小写？点一点正确的灯泡，字母填满了，手电筒就亮！</small>";
      spot = K.indexOf((it.id.charAt(0) === "p" ? "P" : "") + it.pic); lin(); hide(); bulbs(); S.busy = false; sayAll((first && !S.told ? ["i3"] : []).concat([it.p])); S.told = 1;
    }
    // what peeps out behind the thing: only in the light
    function hide() { var q = xy(spot); in28("hl", ""); var h = r === R3.length - 1 ? gAt(q[0] + 34, q[1], 0.62, boom31({ face: "shy", arm: "up", still: 1 })) : gAt(q[0] + 40, q[1] - 14, 0.8, '<path d="M-20 0 Q14 -6 16 -34" fill="none"' + s19("#8E2415", 13) + '/><path d="M-20 0 Q14 -6 16 -34" fill="none"' + s19("#FFC23A", 6) + "/>" + '<g class="bob21">' + pom31(16, -40, 11, "#fff", "#8E2415") + "</g>"); var th = $("th" + spot); in28("hl", ""); K.forEach(function (_, j) { var e = $("hid" + j); if (e) e.parentNode.removeChild(e); }); var g = document.createElementNS(NS, "g"); g.setAttribute("id", "hid" + spot); g.innerHTML = '<g transform="translate(' + -q[0] + " " + -q[1] + ')">' + h + "</g>"; th.parentNode.insertBefore(g, th); }
    function hit(l) {
      if (!can28(my, S) || light) return; S.busy = true; try { player.pause(); } catch (e) {} say(""); SFX.click(); var c = ltr(), g = it.gaps[n], ok = (c === c.toUpperCase()) === !!KY[l];
      if (ok) { // the letter flies into the sentence, a capital or a small one
        in28("bul", ""); in28("fly", '<g id="fl3" transform="translate(' + BX[l] + ' 196)"><circle r="40" fill="#FFF3B0"' + s19("#C97A00", 5) + "/>" + tt9(c, 0, 21, 60, K19, 800) + "</g>"); SFX.whoosh();
        later(function () { hop31("fl3", [BX[l], 196], [G[n], 44], 10, T(480), function () { in28("fly", ""); on[g] = c; n++; lin(); SFX.ding(); sparkle(G[n - 1], 36, true); cl31(""); if (n < it.gaps.length) { bulbs(); S.busy = false; } else later(shine, T(350)); }); }, T(150)); return;
      }
      miss = true; SFX.pop(); in28("bub" + l, bulb31("", 1)); kick6("bub" + l, "shk31", T(500)); var m = xy(K.indexOf("mo")), z = 0;
      later(function () { in28("bul", ""); (function fl() { if (my !== run) return; beam(m[0], m[1] - 62); lamp(++z % 2); SFX.click(); if (z < 5) return later(fl, T(130)); kick6("th" + K.indexOf("mo"), "shk31", T(700)); SFX.hic(); later(function () { lamp(0); var x = it.caps.indexOf(g) >= 0 ? it.xc : it.xs; bad(x[1], x[2]); say(x[0], function () { bulbs(); S.busy = false; say(it.p); }); }, T(900)); })(); }, T(450));
    }
    function shine() { light = true; lin(); kick6("flb", "hit31", T(240)); beam(300, 190); lamp(1); SFX.chime(); panel.querySelector(".task").innerHTML = "Find <b>Boom</b>! Move the light and tap!<small>手电筒亮了！移动它，找到 Boom 就点一点！</small>"; S.busy = false; say(r === 0 || !S.lk ? "look" : ""); S.lk = 1; }
    function tap(x, y) {
      if (!can28(my, S) || !light) return; beam(x, y); var j = -1; K.forEach(function (_, i) { var q = xy(i); if (Math.abs(q[0] - x) < 58 && y < q[1] + 14 && y > q[1] - 112) j = i; }); if (j < 0) return; if (j !== spot) { SFX.pop(); kick6("th" + j, "shake12", T(400)); return; }
      S.busy = true; S.over = true; SFX.ding(); confetti(12); mark(!miss, rcq31(it, "fh-")); ok31(it.s); var q = xy(spot);
      if (r < R3.length - 1) { // Boom darts off to the next place
        SFX.whoosh(); in28("run", '<g class="dash31">' + gAt(q[0], q[1] + 4, 0.62, booms31({ run: 1 })) + "</g>"); later(function () { in28("run", ""); r++; item(); }, T(1700)); return;
      }
      SFX.cheer(); lamp(0); $("dk").innerHTML = shop(0).replace(/ id="[^"]*"/g, ""); in28("run", gAt(300, 312, 1.25, boom31({ arm: "hide", face: "shy", still: 1 }))); later(function () { SFX.whoosh(); in28("fx", '<g class="away31">' + gAt(470, 312, 1.1, tail31(1)) + "</g>"); in28("run", gAt(300, 312, 1.25, boom31({ arm: "", face: "o" }))); }, T(900)); later(done, T(2600));
    }
    var P0 = $("pad"), dn = null; function pt(e) { var b = $("sv").getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 600, (e.clientY - b.top) / b.height * 330]; }
    P0.addEventListener("pointerdown", function (e) { if (!light || !can28(my, S)) return; dn = pt(e); beam(dn[0], dn[1]); try { P0.setPointerCapture(e.pointerId); } catch (x) {} });
    P0.addEventListener("pointermove", function (e) { if (!light || locked() || S.over || my !== run || (e.pointerType !== "mouse" && !dn)) return; var q = pt(e); beam(q[0], q[1]); });
    P0.addEventListener("pointerup", function (e) { if (!dn) return; dn = null; var q = pt(e); tap(q[0], q[1]); });
    pn31("", "", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.p); });
    window.__c = function () { return { can: can28(my, S), light: light, X: BX, Y: 196, n: n, put: on, w: KY.indexOf(n < it.gaps.length && it.caps.indexOf(it.gaps[n]) < 0 ? 0 : 1), T: [xy(spot)[0], xy(spot)[1] - 40], N: [xy((spot + 1) % 10)[0], xy((spot + 1) % 10)[1] - 40], r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 4: My TV Ad. The child makes a product; flip the letters, on air, the seats fill up ================= */
  function cook31(n, s) { return gAt(0, 0, s || 1, [[-20, 0], [20, 0], [0, -22]].slice(0, n || 3).map(function (q) { return '<g transform="translate(' + q.join(" ") + ')"><circle r="19" fill="#D9964E"' + s19("#6E3A0C", 4) + "/>" + '<circle r="7" fill="#FFEBC2"' + s19("#6E3A0C", 3) + '/><circle cx="-10" cy="-9" r="2.600" fill="#5A2A0C"/><circle cx="11" cy="8" r="2.600" fill="#5A2A0C"/><circle cx="-9" cy="10" r="2.600" fill="#5A2A0C"/></g>'; }).join("")); }
  function opk31(m, bare) { var c = L31[m.box || "red"], n = [m.a || "", m.b || ""]; return R30(-52, -122, 104, 122, 6, c[0], c[1], 5) + R30(-45, -110, 90, 52, 8, "#fff", c[1], 3) + (bare ? (m.a ? gAt(m.b ? -20 : 0, -84, m.b ? 0.5 : 0.62, wpic31(m.a)) : "") + (m.b ? gAt(20, -84, 0.45, wpic31(m.b)) : "") : n.map(function (x, i) { return tt9(x, 0, -90 + i * 23, 21, c[1], 800); }).join("")) + gAt(0, -20, 0.66, cook31(3)); }
  function my31() { return { a: my17.a || "Dragon", b: my17.b || "Loops", box: my17.box || "red" }; }
  function wpic31(k) { return k === "Dragon" ? gAt(0, 6, 0.6, '<path d="M-44 34 Q-60 -40 0 -44 Q56 -44 48 0 L62 14 Q40 34 6 26 Q-2 40 -44 34Z" fill="#5CC48A"' + s19("#1F7A4B", 6) + '/><path d="M-30 -36 l-12 -28 l24 14 M-2 -44 l2 -28 l18 26" fill="#FFD84D"' + s19("#9C5E00", 5) + '/><circle cx="12" cy="-14" r="9" fill="#fff"' + s19(K19, 4) + '/><circle cx="15" cy="-13" r="4" fill="#1E2A4A"/><path d="M62 14 q20 -10 30 4 q-14 0 -10 12 q-14 0 -26 -8Z" fill="#FF9A3C"' + s19("#D6321E", 4) + "/>") : k === "Banana" ? gAt(4, 6, 0.85, '<path d="M-36 -24 Q-30 24 24 28 Q36 28 36 18 Q-2 16 -22 -30Z" fill="#FFD84D"' + s19("#A8780A", 5) + "/>") : k === "Rocket" ? gAt(0, 8, 0.75, '<path d="M-18 30 V-14 Q-16 -46 0 -56 Q16 -46 18 -14 V30Z" fill="#fff"' + s19("#5B6B86", 5) + '/><path d="M-18 6 L-36 32 H-18Z M18 6 L36 32 H18Z" fill="#E5533D"' + s19("#8E2415", 5) + '/><circle cy="-12" r="8" fill="#4FA3F0"' + s19("#1D4F8F", 4) + '/><path d="M-8 32 L0 52 L8 32Z" fill="#FFB020"' + s19("#D6321E", 4) + "/>") : '<path d="' + (k === "Twirls" ? "M4 4 q-10 -10 4 -16 q22 -4 20 18 q-6 24 -32 18 q-26 -12 -16 -40 q18 -28 48 -18" : k === "Wiggles" ? "M-42 4 q10 -34 21 0 t21 0 t21 0 t21 0" : "M-40 10 q28 -54 26 -8 q-14 28 -10 -6 q26 -46 28 -2 q-12 28 -10 -4 q24 -40 42 4") + '" fill="none"' + s19("#6E3A0C", 13) + '/><path d="' + (k === "Twirls" ? "M4 4 q-10 -10 4 -16 q22 -4 20 18 q-6 24 -32 18 q-26 -12 -16 -40 q18 -28 48 -18" : k === "Wiggles" ? "M-42 4 q10 -34 21 0 t21 0 t21 0 t21 0" : "M-40 10 q28 -54 26 -8 q-14 28 -10 -6 q26 -46 28 -2 q-12 28 -10 -4 q24 -40 42 4") + '" fill="none"' + s19("#F0B463", 6) + "/>"; }
  function stu31() { return R30(0, 0, 600, 330, 0, "#FFD9E6") + '<path d="M0 0 L600 200 V330 H0Z" fill="#FFC7DA"/>' + R30(0, 300, 600, 30, 0, "#C98A52", "#6E3A0C", 4); }
  function hpic31(h) { return '<svg x="-62" y="-70" width="124" height="96" viewBox="60 0 480 330" preserveAspectRatio="xMidYMid slice">' + (h === "Halloween" ? hallow31() : h === "Earth Day" ? PIC31.ear() : ny31({})) + "</svg>"; }
  var AU31 = [function (a) { return who22("bear")(a, ""); }, function (a) { return gma30({ arm: a }); }, function (a) { return addy28({ arm: a }); }, function (a) { return who22("parrot")(a, ""); }, function (a) { return lee28({ arm: a }); }, function (a) { return who22("bunny")(a, ""); }, function (a) { return who22("lion")(a, ""); }, function (a) { return mo28({ still: 1 }); }];
  function playG4(r, done, first) {
    var A = D.AD, nx = function (k, v) { my17[k] = v; playG4(r, done, first); }, tl = function (e, z) { return ["4. My TV Ad", "我的广告：让座位坐满", e, z]; };
    if (r) { my17.a = my17.a || "Dragon"; my17.b = my17.b || "Loops"; my17.box = my17.box || "red"; }
    if (!my17.a) return pick31({ t: tl("Choose the <b>first word</b> of the name!", "给你的曲奇起名字：选第一个词！"), k: "a1", O: Object.keys(A.a), bg: stu31() + gAt(300, 122, 0.88, opk31({ box: "blue" }, 1)), pic: function (v) { return gAt(0, -14, 1, wpic31(v)) + tt9(v.toLowerCase(), 0, 66, 28, K19, 800); }, cb: function (v) { nx("a", v); } });
    if (!my17.b) return pick31({ t: tl("Choose the <b>second word</b>!", "选第二个词！"), k: "a2", O: Object.keys(A.b), bg: stu31() + gAt(300, 122, 0.88, opk31({ box: "blue", a: my17.a }, 1)), pic: function (v) { return gAt(0, -14, 1, wpic31(v)) + tt9(v.toLowerCase(), 0, 66, 28, K19, 800); }, say: function (v) { return "nm_" + my17.a.charAt(0) + v.charAt(0); }, cb: function (v) { nx("b", v); } });
    if (!my17.box) return pick31({ t: tl("Choose the <b>box</b>!", "选一个包装盒！"), k: "a3", O: D.OWN.box, bg: stu31(), pic: function (v) { return gAt(0, 66, 1.12, opk31({ a: my17.a, b: my17.b, box: v }, 1)); }, cb: function (v) { nx("box", v); } });
    if (R4[r] && R4[r].id === "hol" && !my17.hol) return pick31({ t: tl("On which <b>holiday</b> can people buy them?", "哪个节日可以买到？"), k: "ah", O: Object.keys(A.h), bg: stu31() + gAt(300, 122, 0.88, opk31(my31(), 1)), pic: function (v) { return hpic31(v) + (v.length > 10 ? [["Chinese"], ["New", "Year"]] : [v.split(" ")]).map(function (w, i, L) { return nm30(w, 0, (L.length > 1 ? 40 : 53) + i * 25, L.length > 1 ? 18 : 21, { gap: { 0: 1, 1: 1 } }).h; }).join(""); }, cb: function (v) { nx("hol", v); } });
    run++; var my = run, S = { busy: true }, it, F, miss = false, id = R4[r].id, key = my17.a.charAt(0) + my17.b.charAt(0), G = [], fs0 = 38;
    it = D.AD.X[id === "try" ? "try" + key : id === "lov" ? "lov" + key : id === "hol" ? "hol" + my17.hol.charAt(0) : "swt"]; it.id = id; F = it.gaps.map(function () { return ""; });
    var A0 = it.gaps.map(function () { return Math.random() < 0.5; });
    function guests(n, a) { return [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var x = 40 + i * 74, c = chair31(x, 318, 0.82, ["red", "yellow", "green", "blue"][i % 4]); return c + (i < n ? gAt(x, 306, 0.6, '<g class="' + (i >= n - 2 && a ? "comein31" : "") + '" style="animation-delay:' + (i % 2) * 0.18 + 's">' + AU31[i](a ? "up" : "") + "</g>") : ""); }).join(""); }
    world(sky30("#2A2F66", "#232757") + '<g id="bbd"><path d="M120 196 V150 M480 196 V150"' + s19("#5B6B86", 13) + "/>" + R30(14, 20, 572, 138, 14, "#fff", "#8E2415", 7) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return '<circle class="dt31' + (i % 2 ? " b" : "") + '" cx="' + (40 + i * 58) + '" cy="20" r="6" fill="#FFE14D"' + s19("#8E2415", 2.6) + "/>"; }).join("") + '<g id="ln"></g></g><path d="M0 206 Q300 190 600 206 V330 H0Z" fill="#F2F7FF"' + s19("#9DB3D6", 4) + '/><g id="gst">' + guests(r * 2) + '</g><g id="air" class="tapc"><g transform="translate(300 184)"><g id="airb"></g></g></g><g id="fx" pointer-events="none"></g>');
    function lay() { var q, gap = {}; it.gaps.forEach(function (g) { gap[g] = 1; }); do { q = nm30(it.P.map(function (w) { return w[0]; }), 330, 92, fs0, { gap: gap }); fs0 -= 1; } while (q.w > 400); fs0 += 1; return q; }
    function lin(win) {
      var q = lay(); G = it.gaps.map(function (g) { return q.at[g]; }); var h = gAt(74, 146, 0.86, opk31(my31(), !win)), lw = q.lw;
      if (win) h += nm30(it.P.map(function (w) { return w[0]; }), 330, 92, fs0, {}).h; else { h += q.h; it.gaps.forEach(function (g, j) { var x = G[j]; h += '<g id="fp' + j + '" class="tapc"><g transform="translate(' + x + ' 92)"><g id="fpb' + j + '">' + R30(-lw / 2 - 2, -fs0 * 0.74, lw + 4, fs0 * 1.44, 7, F[j] ? "#FFF3B0" : "#E1F0FF", "#1D4F8F", 4) + tt9(F[j] || "?", 0, fs0 * 0.35, fs0, K19, 800) + "</g></g>" + '<rect x="' + (x - 26) + '" y="56" width="52" height="72" fill="#fff" fill-opacity="0"/></g>'; }); }
      in28("ln", h); if (!win) it.gaps.forEach(function (g, j) { $("fp" + j).addEventListener("click", function () { flip(j); }); });
      var full = F.every(Boolean); in28("airb", '<g class="' + (full && !win ? "glp21" : "") + '">' + R30(-78, -22, 156, 44, 12, full ? "#E5533D" : "#8FA4C4", full ? "#8E2415" : "#5B6B86", 5) + tt9("ON AIR", 0, 9, 26, "#fff", 800) + "</g>");
    }
    function flip(j) { if (!can28(my, S)) return; var w = it.P[it.gaps[j]][0].charAt(0), U = w.toUpperCase(), L = w.toLowerCase(); F[j] = !F[j] ? (A0[j] ? U : L) : F[j] === U ? L : U; SFX.click(); lin(); kick6("fpb" + j, "flip31", T(240)); }
    function air() {
      if (!can28(my, S)) return; if (!F.every(Boolean)) { SFX.pop(); it.gaps.forEach(function (g, j) { if (!F[j]) kick6("fpb" + j, "shake12", T(400)); }); return; }
      S.busy = true; try { player.pause(); } catch (e) {} var W = it.gaps.map(function (g, j) { return F[j] !== it.P[g][0].charAt(0); }), bi = W.indexOf(true);
      if (bi < 0) {
        S.over = true; SFX.zap20(); lin(1); mark(!miss, rcq31(it, "ad-")); ok31(it.s); confetti(18); in28("gst", guests((r + 1) * 2, 1)); SFX.cheer();
        say(it.p, function () { if (r + 1 >= R4.length) return tvad31(done); my17.g4 = r + 1; playG4(r + 1, done, false); }); return;
      }
      miss = true; SFX.whoosh(); $("bbd").setAttribute("class", "somer31"); in28("fx", [84, 240, 396, 520].map(function (x) { return '<g class="pop28">' + tt9("?", x, 236, 44, "#FFD84D", 800) + "</g>"; }).join("")); SFX.boing();
      later(function () { $("bbd").setAttribute("class", ""); in28("fx", ""); var x = it.caps.indexOf(it.gaps[bi]) >= 0 ? it.xc : it.xs; it.gaps.forEach(function (g, j) { if (W[j]) F[j] = ""; }); lin(); bad(x[1], x[2]); say(x[0], function () { say(it.p, done9(my, function () { S.busy = false; })); }); }, T(1100));
    }
    $("air").addEventListener("click", air); lin(); title(GAMES[3], (r + 1) + " / " + R4.length);
    pn31("Flip the <b>letters</b>. Then press <b>On air</b>!", "点一点字母，它就会翻面。都选好了，按 ON AIR！", listen17(it.zh)); hear17(function () { return can28(my, S); }, function () { say(it.p); });
    window.__d = function () { return { can: can28(my, S), X: G.slice(0, it.gaps.length), Y: 92, F: F, W: it.gaps.map(function (g) { return it.P[g][0].charAt(0); }), A: [300, 184], r: r, over: S.over, id: id }; };
    sayAll([r === 0 ? "flip" : "", it.p], done9(my, function () { S.busy = false; }));
  }
  function tvad31(done) { // the finished ad on television, with everything the child has chosen
    run++; var my = run, m = my31(), k = m.a.charAt(0) + m.b.charAt(0); gtitle.innerHTML = "<b>📺 " + m.a + " " + m.b + "</b><span>你的广告播出啦！</span>";
    world(tv31(R30(0, 0, 600, 330, 0, "#FFE14D") + '<path d="M300 170 L-40 60 V-40 H60Z M300 170 L200 -60 H400Z M300 170 L540 -40 H640 V60Z M300 170 L-40 380 H120Z M300 170 L480 380 H640Z" fill="#FFF0A0"/>' + gAt(300, 292, 1.75, '<g class="jmp31b">' + opk31(m) + "</g>") + gAt(128, 306, 1.1, '<g class="dnc19">' + boom31({ still: 1, arm: "up", face: "o" }) + "</g>") + gAt(472, 306, 1.4, '<g class="dnc19">' + mo28({ still: 1, face: "o" }) + "</g>")) + '<g id="fx"></g>');
    pn31("<b>" + m.a + " " + m.b + "</b> is on TV!", "你的曲奇上电视啦！座位都坐满了！"); SFX.cheer(); confetti(40); [523, 659, 784, 1046, 784, 1046].forEach(function (f, i) { beepX(f, i * 0.16, 0.25, "triangle"); });
    sayAll(["nm_" + k, "p4_try" + k], function () { if (my !== run) return; nextBtn(function () { mail31(done); }, "A letter for Boom ▶ <small>Boom 收到一封信</small>", true); });
    window.__t = function () { return { can: my === run }; };
  }

  /* ---------- the clues between the games ---------- */
  function clue31(i, cb) { return [clue1, clue2, clue3][i](function () { cb(); }); }
  function cT31(t, zh) { gtitle.innerHTML = "<b>🔍 " + t + "</b><span>" + zh + "</span>"; }
  function clue1(cb) { // giant footprints: follow them with taps
    run++; var my = run, n = 0, Q = [[96, 306, 0.95], [196, 282, 0.8], [286, 292, 0.68], [368, 272, 0.56], [440, 278, 0.46]], open = false; cT31("Clue 1", "线索一");
    world('<g id="bg">' + ny31({}) + '</g><g id="ft">' + Q.map(function (q, j) { return '<g class="tapc pk10" data-i="' + j + '" id="ft' + j + '"' + (j ? ' style="display:none"' : "") + ' transform="translate(' + q[0] + " " + q[1] + ')"><g class="pop28">' + foot31(q[2]) + "</g>" + hit20(90, 70) + "</g>"; }).join("") + '</g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Giant footprints!</b> Follow them!", "巨大的脚印！一个一个点，跟着走！"); say("c1");
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { var j = +e.getAttribute("data-i"); if (my !== run || locked() || j !== n) return; n++; SFX.don31(); if (n < Q.length) { $("ft" + n).style.display = ""; return; } in28("fx", '<g class="pop28">' + gAt(560, 250, 0.42, shad31(nian31({ still: 1 }))) + "</g>"); SFX.whoosh(); later(function () { in28("fx", ""); }, T(1500)); say("c1b", function () { open = true; nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); }); });
    window.__q = function () { return { can: my === run && n < Q.length, P: Q[Math.min(n, 4)].slice(0, 2), open: open }; };
  }
  function clue2(cb) { // free drumming; somebody answers from far away
    run++; var my = run, n = 0, open = false, end = false; cT31("Clue 2", "线索二"); my17.drm = my17.drm || "blue";
    world(ny31({}) + gAt(170, 304, 1.05, '<g id="bmb">' + boom31({ still: 1 }) + "</g>") + kit31(my17.drm, "♪", "♪", "dr") + '<g id="fx" pointer-events="none"></g>');
    pn31("Play your <b>own beat</b>!", "敲一段你自己的节奏，Boom 跟着你跳！"); say("c2");
    [0, 1].forEach(function (k) { $("dr" + k).classList.add("pk10"); $("dr" + k).addEventListener("click", function () { if (my !== run || locked() || end) return; n++; k ? SFX.don31() : SFX.tok31(); kick6("dr" + k + "b", "hit31", T(200)); in28("bmb", boom31({ still: 1, arm: n % 2 ? "up" : "", face: n % 2 ? "o" : "" })); kick6("bmb", "jmp31", T(300)); if (n < 8) return;
      end = true; in28("bmb", boom31({ still: 1 })); later(function () { in28("bmb", boom31({ still: 1, face: "shy" })); [0, 1, 2].forEach(function (z) { later(function () { SFX.don31(); in28("fx", '<g class="pop28">' + tt9("boom", 300 + z * 26, 176 - z * 26, 30 - z * 4, "#FFD84D", 800) + "</g>"); }, T(z * 520)); }); later(function () { in28("fx", ""); say("c2b", function () { open = true; nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); }, T(1700)); }, T(700)); }); });
    window.__q = function () { return { can: my === run && !end, P: n % 3 === 1 ? [352, 290] : [500, 270], open: open }; };
  }
  function clue3(cb) { // Boom tells; the child looks behind the shelf: a big tail
    run++; var my = run, open = false, t = false; cT31("Clue 3", "线索三");
    world(shop31({ goods: 0, night: 1 }) + '<g id="tl"></g>' + gAt(410, 306, 1, R30(-66, -170, 150, 170, 6, "#D9964E", "#6E3A0C", 5) + '<path d="M-66 -114 H84 M-66 -58 H84"' + s19("#6E3A0C", 5) + "/>" + gAt(-28, -118, 0.42, pack31("cereal", { t: 0 })) + gAt(36, -62, 0.42, pack31("soap", { t: 0 })) + gAt(-26, -6, 0.42, pack31("crackers", { t: 0 }))) + gAt(160, 306, 1.2, '<g id="bmb">' + boom31({ face: "shy" }) + "</g>") + '<g id="sh" class="tapc pk10"><rect x="330" y="110" width="250" height="200" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Who was hiding with Boom?</b> Tap the shelf!", "谁和 Boom 一起躲着？点一点架子！"); say("c3");
    $("sh").addEventListener("click", function () { if (my !== run || locked() || t) return; t = true; SFX.whoosh(); in28("tl", '<g class="peek31">' + gAt(440, 306, 1, tail31(1)) + "</g>"); later(function () { say("c3b", function () { open = true; nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); }, T(900)); });
    window.__q = function () { return { can: my === run && !t, P: [450, 210], open: open }; };
  }
  function mail31(done) { // clue 4: a letter, and the child chooses earmuffs
    run++; var my = run; cT31("Clue 4", "线索四"); pn31("A letter! Tap to <b>open</b> it!", "一封信！点一点，打开它！"); var op = false;
    world(ny31({}) + gAt(120, 312, 1.05, boom31({})) + '<g id="ml" class="tapc pk10" transform="translate(376 186)"><g id="mlb" class="pop28">' + R30(-110, -70, 220, 140, 8, "#FFF6DC", "#8A5A08", 5) + '<path d="M-108 -66 L0 20 L108 -66" fill="none"' + s19("#8A5A08", 5) + "/>" + gAt(0, 26, 0.42, foot31(1)) + "</g></g>"); SFX.ding();
    $("ml").addEventListener("click", function () { if (my !== run || locked() || op) return; op = true; SFX.pop(); $("ml").innerHTML = '<g class="pop28">' + gAt(0, 0, 1, note31("Dear Boom,|I saw the ad.|I want to come!|But is it loud?", 28)) + gAt(116, 84, 0.42, foot31(1)) + "</g>"; pn31("<b>I want to come! But is it loud?</b>", "我很想来！可是会不会很吵？"); say("c4", function () { pick31({ t: ["🎧 Earmuffs", "给神秘客人选一副耳罩", "Choose <b>earmuffs</b> for the secret guest!", "给这位神秘客人选一副耳罩！"], k: "c4b", O: D.OWN.mf, bg: ny31({}), pic: function (v) { return gAt(0, 22, 1.05, muff31(v, 42, -24)); }, cb: function (v) { my17.mf = v; end31(done); } }); }); });
    window.__q = function () { return { can: my === run && !op, P: [376, 186], open: op }; };
  }
  function full31() { var m = my31(); return { a: m.a, b: m.b, box: m.box, mf: my17.mf || "red", drm: my17.drm || "blue", sled: my17.sled || "blue", g: my17.g || "fur", hol: my17.hol || "Chinese New Year" }; }
  function end31(done) {
    run++; var my = run, m = full31(), n = 0, open = false, W = [mo28({ still: 1 }), gma30({}), addy28({}), who22("bear")("", "")]; gtitle.innerHTML = "<b>🪑 Who is it?</b><span>空座位的主人是谁？</span>";
    world('<g id="bg">' + seats31({ snow: 1, who: W }) + '</g><g id="nc" class="tapc pk10"><rect class="glp21" x="236" y="262" width="128" height="58" rx="10" fill="none"' + s19("#FFD84D", 6) + '/><rect x="220" y="240" width="160" height="88" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Who is coming?</b> Brush off the snow!", "谁要来了？点三下，把名牌上的雪擦掉！"); say("end");
    $("nc").addEventListener("click", function () {
      if (my !== run || locked() || n > 2) return; n++; SFX.whoosh(); sparkle(300, 290, true); if (n < 3) return; $("nc").style.display = "none"; try { player.pause(); } catch (e) {} SFX.don31();
      in28("bg", seats31({ who: W, name: "Nian", guest: '<g class="pop28">' + nian31({ arm: "wave", mf: m.mf }) + "</g>" })); SFX.cheer(); confetti(50); panel.querySelector(".task").innerHTML = "It is <b>Nian</b>!<small>是年兽！</small>";
      sayAll(["nian", "y" + m.g], function () { if (my !== run) return; open = true; nextBtn(function () { song31(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); });
    });
    window.__p = function () { return { can: my === run && n < 3, open: open, S: [300, 290], m: m }; };
  }
