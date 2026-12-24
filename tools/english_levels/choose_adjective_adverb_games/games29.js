  D28.plain = ["#4FA3F0", "#1D4F8F", "#FFFFFF"]; D20.adj = D28.adj; D20.adv = D28.adv; D20.noun = D28.noun; D20.verb = D28.verb; NK28.lion = [-72, 1];
  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function can28(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  function at28(x, h, s, y) { return gAt(x, y || 298, s || 1, h); }
  function in28(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  function boom28(x, y, s) { return gAt(x, y, s || 1, '<g class="twk28"><path d="M0 -30 L8 -12 L27 -19 L16 0 L30 14 L9 13 L4 32 L-7 15 L-27 22 L-17 4 L-32 -8 L-12 -11Z" fill="#FFD84D"' + s19("#D6321E", 4) + "/></g>"); }
  function kd29(it) { return it.k === "v" ? "adv" : "adj"; }
  /* the page of an item; st: 0 the gap, 1 the described word lights up, 2 the right word is in */
  function pg29(it, st, x, y, fs, max) {
    var tn = it.k === "v" ? "verb" : "noun", gi = -1; return page29(it.P.map(function (p, i) { if (p[1] === "gap") { gi = i; return st === 2 ? [it.ans, kd29(it)] : ["", "gap"]; } return [p[0], st && p[0] === it.tg ? tn : ""]; }), x, y, fs, max);
  }
  function gapX29(it, x, y, fs, max) { var q = pg29(it, 0, x, y, fs, max), i; for (i = 0; i < it.P.length; i++) if (it.P[i][1] === "gap") return q.at[i]; return x; }
  function wordX29(it, w, x, y, fs, max, st) { var q = pg29(it, st || 0, x, y, fs, max), i; for (i = 0; i < it.P.length; i++) if (it.P[i][0] === w || (st === 2 && it.P[i][1] === "gap" && w === it.ans)) return q.at[i]; return x; }
  // the two labels: noun / action under the described word, adjective / adverb under the chosen word
  function labs29(it, x, y, fs, max, both) {
    var a = wordX29(it, it.tg, x, y, fs, max, both ? 2 : 1), b = both ? wordX29(it, it.ans, x, y, fs, max, 2) : 0, h = tag29(it.k === "v" ? "action" : "noun", a, y + fs * 1.15 + 22, it.k === "v" ? "verb" : "noun", 20);
    if (both) { var d = b - a, bx = Math.abs(d) < 104 ? a + (d < 0 ? -104 : 104) : b; h += tag29(it.k === "v" ? "adverb" : "adjective", bx, y + fs * 1.15 + 22, kd29(it), 20); } return h;
  }
  /* ---------- the little shows, 600 x 330; on: really doing it ---------- */
  function trv29(h, s, k, y) { return '<g class="trv28" style="animation-duration:' + k + "s;animation-delay:-" + (k * 0.32).toFixed(2) + 's"><g transform="translate(0 ' + (y || 304) + ") scale(" + s + ')">' + h + "</g></g>"; }
  function spd29(x, y) { return '<g class="spd28"><path d="M' + x + " " + y + " h-46 M" + (x + 8) + " " + (y + 24) + " h-58 M" + x + " " + (y + 48) + ' h-46"' + s19("#fff", 7) + "/></g>"; }
  function home29(x, y) { return gAt(x, y, 1, '<path d="M-44 0 V-62 H44 V0Z" fill="#FFF3DD"' + s19("#8A4B0C", 4) + '/><path d="M-58 -60 L0 -108 L58 -60Z" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M-17 0 V-30 Q0 -48 17 -30 V0Z" fill="#8A5A2E"' + s19("#5A3410", 4) + "/>"); }
  function mic29s(x, y) { return gAt(x, y, 1, smic29(mine17().m || "blue")); }
  function sing29(w, x, s, loud) { return at28(x, '<g class="sng19">' + who22(w)("up", "o") + "</g>", s) + note19(x - 96, 164, "#FFD84D", loud ? 2.6 : 1.8) + note19(x + 112, 156, "#5CC48A", loud ? 2.8 : 1.9) + note19(x + 160, 216, "#FF8FB8", loud ? 2.3 : 1.5); }
  var SC29 = {
    turtle: function (on) { return sav29() + home29(536, 300) + (on ? trv29(turt28({ go: "slow" }), 1.5, 13) : at28(230, turt28({}), 1.5, 304)); },
    lion: function (on) { return sav29() + at28(300, '<g class="' + (on ? "wy28 lo" : "") + '">' + who22("lion")(on ? "up" : "", on ? "o" : "") + "</g>", 1.9, 312) + (on ? boom28(110, 168, 1.6) + boom28(498, 190, 1.8) + tt9("ROAR!", 112, 268, 56, "#D6321E", 800) : ""); },
    dogjump: function (on) { return scene20("park") + '<path d="M236 306 V250 M364 306 V250 M228 262 H372 M228 284 H372"' + s19("#8A4B0C", 11) + "/>" + (on ? '<g class="hop29"><g transform="translate(0 306)">' + gAt(0, 0, 1.35, dancer28("dog", "brave", "up")) + "</g></g>" : at28(118, dancer28("dog", "brave"), 1.35, 306)); },
    dogswim: function (on) { var w = function (y, c, d) { var h = "M-60 " + y, i; for (i = 0; i < 12; i++) h += " q15 -22 30 0 t30 0"; return '<g class="' + (on ? "mun25" : "") + '" style="animation-delay:-' + d + 's"><path d="' + h + ' V340 H-60Z" fill="' + c + '"' + s19("#1D4F8F", 4) + "/></g>"; }; return scene21("sea").replace(/<path d="M-10 244[\s\S]*$/, "") + w(190, "#6DC1F5", 0) + (on ? trv29('<g class="bob21">' + side21("dog", { run: 1 }) + "</g>", 1.7, 6, 296) : at28(250, side21("dog", {}), 1.7, 296)) + w(236, "#4FA3F0", 0.3) + w(284, "#3D8FE0", 0.6); },
    cat: function (on) { return scene20("park") + home29(536, 300) + (on ? trv29(side21("cat", { run: 1 }) + spd29(-60, -78).replace(/#fff/g, "#E5533D"), 1.5, 1.9) : at28(220, side21("cat", { }).replace(/class="(lg21|bb21|ar21)[^"]*"/g, ""), 1.5, 304)); },
    ben: function (on) { return scene20("park") + at28(180, '<g class="' + (on ? "wy28 lo" : "") + '">' + who22("Ben")(on ? "up" : "", on ? "o" : "") + "</g>", 1.8, 310) + at28(520, who22("dog")(on ? "wave" : "", ""), 0.8, 262) + (on ? '<path d="M268 158 H452 Q468 158 468 174 V210 Q468 226 452 226 H268 Q252 226 252 210 V204 L222 196 L252 184 V174 Q252 158 268 158Z" fill="#fff"' + s19("#D6321E", 6) + "/>" + tt9("HELLO!", 360, 209, 48, "#D6321E", 800) : ""); },
    drum: function (on) { return block29({}) + at28(300, '<g class="' + (on ? "wy28 lo" : "") + '">' + drum19() + (on ? '<path d="M-14 -36 L-40 -62 M14 -36 L40 -62"' + s19("#8A4B0C", 6) + "/>" : "") + "</g>", 2.5, 304) + (on ? boom28(140, 150, 1.8) + boom28(462, 150, 1.9) : ""); },
    kim: function (on) { var t = "I like my dog."; return '<rect width="600" height="330" fill="#FFF0CF"/><rect y="250" width="600" height="80" fill="#D9A25F"/>' + at28(130, who22("Kim")(on ? "out" : "", ""), 1.7, 306) + '<rect x="250" y="126" width="310" height="174" rx="8" fill="#fff"' + s19("#5B6B86", 5) + '/><path d="M270 176 H540 M270 226 H540 M270 276 H540"' + s19("#8FD0F5", 4) + "/>" + (on ? tt9(t, 396, 172, 34, K19, 700) + tt9("My dog is", 356, 222, 34, K19, 700) + tt9("big.", 301, 272, 34, K19, 700) + '<g class="mun25"><path d="M352 272 l34 -48 l12 9 l-34 48 l-14 5Z" fill="#FFD84D"' + s19("#8A5A08", 4) + "/></g>" : '<path d="M352 272 l34 -48 l12 9 l-34 48 l-14 5Z" fill="#FFD84D"' + s19("#8A5A08", 4) + "/>"); },
    room: function (on) { var i, C = ["#E5533D", "#4FA3F0", "#5CC48A", "#FFD84D", "#A97AE0", "#FF8FB8"], h = '<rect width="600" height="330" fill="#DFF0FF"/><rect y="256" width="600" height="74" fill="#E3B98A"/><path d="M0 256 H600"' + s19("#8A4B0C", 5) + '/><rect x="42" y="64" width="210" height="196" rx="6" fill="#C98A45"' + s19("#5A3410", 5) + '/><path d="M44 160 H250"' + s19("#5A3410", 8) + "/>"; for (i = 0; i < 6; i++) h += '<rect x="' + (60 + i * 29) + '" y="' + 86 + '" width="24" height="70" rx="3" fill="' + C[i] + '"' + s19(K19, 3) + "/>"; for (i = 0; i < 3; i++) h += '<circle cx="' + (84 + i * 62) + '" cy="224" r="25" fill="' + C[i + 1] + '"' + s19(K19, 3) + "/>"; h += '<path d="M318 300 V214 M556 214 V300 M318 262 H556"' + s19("#5A3410", 12) + '/><rect x="322" y="196" width="230" height="58" rx="12" fill="#8FD0F5"' + s19("#1D4F8F", 4) + '/><rect x="332" y="174" width="70" height="36" rx="12" fill="#fff"' + s19("#5B6B86", 4) + "/>"; return h + (on ? '<g class="twk28">' + [[280, 90], [470, 120], [580, 170], [28, 40]].map(function (q) { return '<path transform="translate(' + q[0] + " " + q[1] + ')" d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5Z" fill="#FFD84D"' + s19("#A8780A", 3) + "/>"; }).join("") + "</g>" : ""); },
    mo: function (on) { return nursery28({ night: 1 }) + at28(440, baby28("sleep"), 1.35, 276) + (on ? '<g class="tip29"><g transform="translate(0 312) scale(1.5)">' + mo28({ tip: 1 }) + "</g></g>" : at28(120, mo28({ still: 1 }), 1.5, 312)); },
    bunny: function (on) { return '<rect width="600" height="330" fill="#FFF0CF"/><rect y="250" width="600" height="80" fill="#D9A25F"/><path d="M0 250 H600"' + s19("#8A4B0C", 5) + "/>" + at28(300, who22("bunny")("", on ? "sleep" : ""), 1.9, 314) + (on ? tt9("Shh …", 470, 206, 40, "#5B6B86", 800) : ""); },
    mia: function (on) { return talent29({}) + (on ? sing29("Mia", 290, 1.7) : at28(290, who22("Mia")("", ""), 1.7, 292)) + mic29s(372, 304); },
    frogsing: function (on) { return talent29({}) + (on ? sing29("frog", 290, 1.8) : at28(290, who22("frog")("", ""), 1.8, 292)) + mic29s(384, 304); },
    liondance: function (on) { return talent29({}) + at28(300, on ? dnc29("lion") : who22("lion")("", ""), 1.6, 292); },
    beardance: function (on) { return talent29({}) + at28(300, on ? dnc29("bear") : who22("bear")("", ""), 1.6, 292); }
  };
  function dnc29(w) { return note19(-84, -76, "#FFD84D", 1.5) + note19(86, -80, "#5CC48A", 1.6) + '<g class="spn29"><g class="dnc19">' + who22(w)("up", "o") + "</g></g>"; }
  function win29(id, x, y, w, inn) { var h = w * 0.55; return '<rect x="' + (x - w / 2 - 9) + '" y="' + (y - h / 2 - 9) + '" width="' + (w + 18) + '" height="' + (h + 18) + '" rx="12" fill="#5B6B86"' + s19(K19, 4) + '/><svg x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" viewBox="0 0 600 330"><g id="' + id + '">' + inn + "</g></svg>"; }
  var SND29 = { turtle: "hic", lion: "boom19", dogjump: "boing", dogswim: "splash", cat: "whoosh", ben: "cheer", drum: "boom19", kim: "ding", room: "chime", mo: "pop", bunny: "pop", mia: "tune", frogsing: "tune", liondance: "tune", beardance: "tune" };
  function snd29(k) { if (SFX[SND29[k]]) SFX[SND29[k]](); }
  function rcq29(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.vt); }
  // the whole screen shows the finished sentence and the action; the labels sit under the words
  // after am, is, are there is no action: the picture is a photo and stands still
  function pho29(k) { return '<g class="still29">' + SC29[k](/^(lion|drum|bunny|room)$/.test(k)) + '</g><path d="M7 7 H593 V323 H7Z" fill="none"' + s19("#fff", 14) + "/>"; }
  function big29(it) { world('<g class="zm12">' + (it.k === "b" ? pho29(it.pic) : SC29[it.pic](true)) + "</g>" + pg29(it, 2, 300, 42, 36, 590).h + labs29(it, 300, 42, 36, 590, 1) + '<g id="fx" pointer-events="none"></g>'); }

  /* ================= game 1: On Air! ================= */
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, S = { busy: true }, missed = false, O = shuffle([0, 1]), W = [it.ans, it.o], X = [76, 214], Y = 278, PX = 145, PY = 206;
    world(studio29({ on: 0 }).replace(/<rect x="190" y="12"[\s\S]*$/, "") + '<g id="sn">' + pg29(it, 0, 300, 44, 36, 590).h + "</g>" + win29("wn", 440, 208, 284, SC29[it.pic](false)) + '<g id="air">' + air29(0) + '</g><g id="pl">' + gAt(PX, PY, 1, player29({})) + "</g>" + O.map(function (j, i) { return '<g id="ds' + i + '" class="mv drag6" style="transform:translate(' + X[i] + "px," + Y + 'px)"><g id="di' + i + '">' + disc29(W[j]) + "</g></g>"; }).join("") + '<g id="fx" pointer-events="none"></g>');
    panel.innerHTML = taskHTML("Which word disc fits? <b>Put it on the player!</b>", "哪张单词唱片合适？点一点，或者拖到唱片机上！", listen17());
    function can() { return can28(my, S); }
    function ask() { say(it.p); }
    function put(i) {
      if (!can()) return; S.busy = true; try { player.pause(); } catch (e) {} var j = O[i]; SFX.whoosh(); moveTo("ds" + i, PX, PY - 60, 0.9, T(340));
      later(function () {
        if (my !== run) return; $("ds" + i).style.display = "none"; in28("pl", gAt(PX, PY, 1, player29({ t: 1, on: j === 0 }))); SFX.click();
        if (j === 0) { S.over = true; SFX.zap20(); in28("air", air29(1)); in28("wn", SC29[it.pic](true)); snd29(it.pic); in28("sn", pg29(it, 2, 300, 44, 36, 590).h); later(function () { if (my !== run) return; big29(it); SFX.tune(); win17(it, "ok1"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rcq29(it, "oa-")); sayAll(["ok1", it.v]); nextBtn(function () { playG1(r + 1, done); }); }, T(900)); return; }
        missed = true; later(function () {
          if (my !== run) return; SFX.boing(); in28("pl", gAt(PX, PY, 1, player29({}))); var e = $("ds" + i); e.style.display = ""; e.parentNode.appendChild(e); moveTo("ds" + i, wordX29(it, it.fly, 300, 44, 36, 590), 136, 0.8, T(520)); in28("sn", pg29(it, 1, 300, 44, 36, 590).h + labs29(it, 300, 44, 36, 590)); later(function () { moveTo("ds" + i, X[i], Y, 1, T(700)); }, T(1500));
          bad(it.x[1], it.x[2]); say(it.x[0], function () { if (my !== run) return; S.busy = false; ask(); });
        }, T(500));
      }, T(380));
    }
    O.forEach(function (_, i) { drag12("ds" + i, function () { return [X[i], Y]; }, can, function () { put(i); }, function (x, y) { if (y < 238) put(i); else moveTo("ds" + i, X[i], Y, 1, T(240)); }); });
    hear17(can, ask); window.__a = function () { return { can: can(), O: O, X: X, Y: Y, S: [PX, PY - 40], over: S.over, p: it.p }; };
    sayAll((first ? ["i1"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }
  function air29(on) { return '<g class="' + (on ? "twl29" : "") + '">' + rr29(86, 97, 118, 38, 9, on ? "#E5533D" : "#6C7488", K19, 4) + tt9(on ? "ON AIR" : "OFF AIR", 145, 124, 23, "#fff", 800) + "</g>"; }

  /* ================= game 2: Snap On -ly ================= */
  function base29(t, ly) { var fs = 46, w = wd20(t, fs) + 40; return '<rect x="' + -w / 2 + '" y="-42" width="' + w + '" height="84" rx="14" fill="' + (ly ? D28.adv[2] : "#fff") + '"' + s19(ly ? D28.adv[1] : K19, 5) + "/>" + tt9(t, 0, 16, fs, ly ? D28.adv[1] : K19, 800); }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, S = { busy: true }, missed = false, BX = 132, BY = 176, bw = wd20(it.b, 46) + 40, CX = 72, CY = 282, NX = 214, NY = 282, GX = gapX29(it, 300, 44, 36, 590);
    world('<rect width="600" height="330" fill="#E4F6F0"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<circle cx="' + (30 + i * 92) + '" cy="' + (112 + (i % 2) * 180) + '" r="26" fill="#D2EDE4"/>'; }).join("") + win29("wn", 446, 204, 272, SC29[it.pic](false)) + '<g id="sn">' + pg29(it, 0, 300, 44, 36, 590).h + '</g><g id="wd" class="mv" style="transform:translate(' + BX + "px," + BY + 'px)"><g id="wdi">' + base29(it.b) + '</g></g><g id="cl" class="mv drag6" style="transform:translate(' + CX + "px," + CY + 'px)"><g id="cli">' + clip29() + "</g>" + hit20(108, 74) + '</g><g id="no" class="tapc" transform="translate(' + NX + " " + NY + ')">' + rr29(-66, -29, 132, 58, 15, "#FFD84D", "#8A5A08", 5) + tt9("No -ly", 0, 12, 33, K19, 800) + '</g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = taskHTML("Does <b>" + it.b + "</b> need the suffix <b>-ly</b> here?", "这里的 " + it.b + " 要加后缀 -ly 吗？扣上，或者按 No -ly！", listen17());
    function can() { return can28(my, S); }
    function ask() { say(it.p); }
    function act(k) { // k: 1 snap it on, 0 no -ly
      if (!can()) return; S.busy = true; try { player.pause(); } catch (e) {} var ok = k === it.ly;
      if (k) { SFX.whoosh(); moveTo("cl", BX + bw / 2 + 30, BY, 1, T(330)); } else { SFX.click(); kick6("no", "prs25", T(200)); }
      later(function () {
        if (my !== run) return; if (k) { SFX.clap ? SFX.clap() : SFX.click(); $("cl").style.display = "none"; in28("wdi", base29(it.b + "ly", 1)); }
        later(function () {
          if (my !== run) return; SFX.whoosh();
          if (ok) { S.over = true; moveTo("wd", GX, 44, 0.62, T(420)); later(function () { if (my !== run) return; big29(it); snd29(it.pic); later(SFX.tune, T(350)); win17(it, "ok2"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rcq29(it, "sn-")); sayAll(["ok2", it.v]); nextBtn(function () { playG2(r + 1, done); }); }, T(480)); return; }
          missed = true; moveTo("wd", BX + 36, 118, 0.85, T(300)); // it bounces off below the page
          later(function () { if (my !== run) return; SFX.boing(); moveTo("wd", BX, BY, 1, T(420)); in28("wdi", base29(it.b)); var e = $("cl"); if (k) { e.style.transition = "none"; e.style.transform = "translate(" + (BX + bw / 2 + 30) + "px," + BY + "px)"; e.style.display = ""; moveTo("cl", CX, CY, 1, T(520)); } in28("sn", pg29(it, 1, 300, 44, 36, 590).h + labs29(it, 300, 44, 36, 590)); bad(it.x[1], it.x[2]); say(it.x[0], function () { if (my !== run) return; S.busy = false; ask(); }); }, T(340));
        }, T(420));
      }, T(360));
    }
    drag12("cl", function () { return [CX, CY]; }, can, function () { act(1); }, function (x, y) { if (y < 246) act(1); else moveTo("cl", CX, CY, 1, T(240)); }); $("no").addEventListener("click", function () { act(0); });
    hear17(can, ask); window.__b = function () { return { can: can(), ly: it.ly, C: [CX, CY], N: [NX, NY], S: [BX + bw / 2, BY], over: S.over, p: it.p }; };
    sayAll((first ? ["i2"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 3: Goat Chase ================= */
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, S = { busy: true, got: false }, missed = false, O = shuffle([0, 1]), Q = [it.A, it.B], Y = [48, 142], PX = 226, FX = 226, FY = 262, gx = -70, dir = 1, last = 0, FS = 33, MX = 420;
    function pages(lit) { return O.map(function (j, i) { var q = pg29(Q[j], lit === i ? 1 : 0, PX, Y[i], FS, MX); return '<g id="pp' + i + '" class="tapc">' + rr29(8, Y[i] - 44, 584, 88, 13, lit === i ? "#FFF3B0" : "#DCE6FA", "#7E93B8", 4) + q.h + win29("pw" + i, 516, Y[i], 118, SC29[Q[j].pic](false)) + "</g>"; }).join(""); }
    world(rr29(0, 0, 600, 330, 0, "#C9B3EE") + rr29(0, 226, 600, 104, 0, "#E3B98A", "#8A4B0C", 5) + '<g id="pgs">' + pages(-1) + '</g><g id="lb"></g><g id="gt" class="tapc"><g id="gf"><g id="gi">' + goats29({ run: 1, paper: gAt(26, 6, 1, "") }) + '</g></g><rect x="-80" y="-112" width="190" height="126" fill="#fff" fill-opacity="0"/></g><g id="sw"></g><g id="fx" pointer-events="none"></g>');
    function word(tx) { return '<g transform="translate(' + tx + ' -60)">' + scrap29(it.w, 30) + "</g>"; }
    // the goat runs up and down until it is caught
    function step(t) {
      if (my !== run || S.got) return; var dt = last ? Math.min(60, t - last) : 0; last = t; if (!locked()) gx += dir * dt * 0.13; if (gx > 520) dir = -1; if (gx < 70 && dir < 0) dir = 1;
      var w = wd20(it.w, 30) / 2 + 20; $("gt").setAttribute("transform", "translate(" + gx.toFixed(1) + " 322)"); $("gf").setAttribute("transform", "scale(" + dir + " 1)"); in28("sw", '<g transform="translate(' + (gx + dir * (72 + w)).toFixed(1) + ' 262)">' + scrap29(it.w, 30) + "</g>"); window.requestAnimationFrame(step);
    }
    panel.innerHTML = taskHTML("<b>Tap the goat</b> to get the word back!", "点一点小山羊，把词拿回来！", listen17());
    function can() { return can28(my, S); }
    function ask() { sayAll([it.p2, it.p]); }
    function caught() {
      if (!can() || S.got) return; S.got = true; S.busy = true; try { player.pause(); } catch (e) {} SFX.pop(); $("gt").setAttribute("transform", "translate(532 326)"); $("gf").setAttribute("transform", "scale(1 1)"); in28("gf", gAt(0, 0, 0.88, goat29({ face: "chew" })) + gAt(-52, 0, 0.62, grass29()));
      in28("sw", '<g id="sc" class="mv drag6" style="transform:translate(' + FX + "px," + FY + 'px)"><g id="sci" class="pop28">' + scrap29(it.w, 38) + "</g>" + hit20(wd20(it.w, 38) + 60, 78) + "</g>"); SFX.chime();
      drag12("sc", function () { return [FX, FY]; }, can, function () { kick6("sci", "shake12", T(300)); SFX.pop(); }, function (x, y) { if (y < 206) give(y < (Y[0] + Y[1]) / 2 ? 0 : 1); else moveTo("sc", FX, FY, 1, T(240)); });
      panel.innerHTML = taskHTML("Which page needs <b>" + it.w + "</b>? Tap it!", "哪张稿子需要 " + it.w + "？点一点那张稿子！", listen17()); hear17(can, ask); wire(); sayAll([it.p2, it.p], done9(my, function () { S.busy = false; }));
    }
    function wire() { O.forEach(function (_, i) { $("pp" + i).addEventListener("click", function () { give(i); }); }); }
    function give(i) {
      if (!can() || !S.got) return; S.busy = true; try { player.pause(); } catch (e) {} var j = O[i], q = Q[j], g = gapX29(q, PX, Y[i], FS, MX); SFX.whoosh();
      if (j === it.R) {
        moveTo("sc", g, Y[i], 0.75, T(460)); S.over = true;
        later(function () { if (my !== run) return; var z = { k: q.k, P: q.P, tg: q.tg, ans: q.ans, pic: q.pic }; big29(z); add(gAt(q.pic === "lion" ? 556 : 44, 324, 0.8, goat29({ arm: "up" }))); snd29(q.pic); later(SFX.tune, T(350)); win17(it, "ok3"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rcq29(it, "gc-")); sayAll(["ok3", it.v]); nextBtn(function () { playG3(r + 1, done); }); }, T(520)); return;
      }
      missed = true; moveTo("sc", FX, Y[i] + 66, 0.9, T(360)); // it bounces off below the page
      later(function () { if (my !== run) return; SFX.boing(); moveTo("sc", FX, FY, 1, T(460)); in28("pgs", pages(i)); wire(); in28("lb", '<g transform="translate(0 0)">' + tag29(q.k === "v" ? "action" : "noun", wordX29(q, q.tg, PX, Y[i], FS, MX, 1), Y[i] + 46, q.k === "v" ? "verb" : "noun", 20) + "</g>"); kick6("pp" + i, "shake12", T(500)); bad(it.x[1], it.x[2]); say(it.x[0], function () { if (my !== run) return; in28("pgs", pages(-1)); in28("lb", ""); wire(); S.busy = false; say(it.p); }); }, T(380));
    }
    $("gt").addEventListener("click", caught); hear17(can, function () { say("i3"); }); window.requestAnimationFrame(step);
    window.__c = function () { return { can: can(), got: S.got, G: [gx, 275], O: O, R: it.R, Y: Y, X: PX, F: [FX, FY], over: S.over, p: it.p }; };
    say(first ? "i3" : "", done9(my, function () { S.busy = false; }));
  }

  /* ================= game 4: Talent Night ================= */
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length); if (R4[r].id === "free") return free29(r, done);
    var it = R4[r], my = run, S = { busy: true }, missed = false, O = ["good", "well"], X = [166, 434], Y = 176;
    function rope(i) { return '<g id="rp' + i + '" class="mv drag6" style="transform:translate(' + X[i] + "px," + Y + 'px)"><path d="M0 -250 V-30"' + s19("#8A5A20", 7) + '/><g><rect x="-62" y="-32" width="124" height="64" rx="15" fill="#fff"' + s19(K19, 5) + "/>" + tt9(O[i], 0, 14, 42, K19, 800) + "</g>" + hit20(136, 90) + "</g>"; }
    world(SC29[it.pic](false) + '<g id="dk"><rect width="600" height="330" fill="#241248" fill-opacity="1" style="display:none"/></g><g id="bm"></g>' + rope(0) + rope(1) + '<g id="sn">' + pg29(it, 0, 300, 44, 36, 590).h + '</g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = taskHTML("<b>good</b> or <b>well</b>? Pull the rope!", "good 还是 well？拉一拉绳子，点亮舞台！", listen17());
    function can() { return can28(my, S); }
    function ask() { say(it.p); }
    function pull(i) {
      if (!can()) return; S.busy = true; try { player.pause(); } catch (e) {} var ok = O[i] === it.ans; SFX.click(); moveTo("rp" + i, X[i], Y + 44, 1, T(260));
      later(function () {
        if (my !== run) return;
        if (ok) { S.over = true; SFX.zap20(); in28("bm", ""); later(function () { if (my !== run) return; big29(it); SFX.tune(); SFX.cheer(); win17(it, "ok4"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rcq29(it, "tn-")); sayAll(["ok4", it.v]); nextBtn(function () { playG4(r + 1, done); }); }, T(300)); return; }
        missed = true; SFX.boing(); moveTo("rp" + i, X[i], Y, 1, T(300)); $("sn").parentNode.appendChild($("sn")); in28("sn", pg29(it, 1, 300, 44, 36, 590).h + labs29(it, 300, 44, 36, 590)); bad(it.x[1], it.x[2]); say(it.x[0], function () { if (my !== run) return; S.busy = false; ask(); });
      }, T(300));
    }
    [0, 1].forEach(function (i) { drag12("rp" + i, function () { return [X[i], Y]; }, can, function () { pull(i); }, function (x, y) { if (y > Y + 14) pull(i); else moveTo("rp" + i, X[i], Y, 1, T(200)); }); });
    hear17(can, ask); window.__d = function () { return { can: can(), O: O, ans: it.ans, X: X, Y: Y, over: S.over, p: it.p }; };
    sayAll((first ? ["i4"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }
  // the child's own radio show: the star, the action, an adjective, an adverb
  function show29(m) {
    var h = dancer28(m.w, m.a || "", m.v ? "up" : ""), k = (m.b || "").replace(/ly$/, ""), c = { loud: "lo", quiet: "qt", quick: "qk", slow: "sl" }[k]; if (!m.v) return h;
    var n = k === "quiet" ? note19(-62, -96, "#C9D3E0", 0.7) + note19(62, -100, "#C9D3E0", 0.7) : k === "loud" ? note19(-78, -100, "#FFD84D", 2) + note19(80, -108, "#FF8FB8", 2.1) + boom28(-76, -24, 0.7) + boom28(78, -24, 0.7) : note19(-64, -100, "#FFD84D", 1.2) + note19(64, -104, "#5CC48A", 1.2);
    return n + (m.v === "sings" ? '<g class="wy28 ' + (c || "") + '"><g class="' + (c ? "" : "sng19") + '">' + h + "</g></g>" + gAt(50, 6, 0.9, smic29(mine17().m || "blue")) : c ? '<g class="wy28 d' + c + '">' + h + "</g>" : '<g class="dnc19">' + h + "</g>");
  }
  function free29(r, done) {
    var my = run, S = { busy: true }, st = 0, m = { w: "", v: "", a: "", b: "" }, m1 = false, m2 = false, F = D.FREE, O = [], X = [86, 229, 372, 515], Y = 290;
    function opts() { return st === 0 ? F.w : st === 1 ? F.v : shuffle(st === 2 ? F.a.concat(F.a.map(function (x) { return x + "ly"; })) : F.b[m.v].concat(F.b[m.v].map(function (x) { return x.slice(0, -2); }))); }
    function sen() { return page29([["A", ""], m.a ? [m.a, "adj"] : ["", "gap"], m.w ? [m.w, st > 1 ? "noun" : ""] : ["", "gap"], m.v ? [m.v, st > 1 ? "verb" : ""] : ["", "gap"], m.b ? [m.b, "adv"] : ["", "gap"]], 300, 40, 33, 594).h; }
    function xs() { return st === 1 ? [190, 410] : X; }
    function draw() {
      var Z = xs(); world(studio29({ dark: st < 1 }).replace(/<rect x="190" y="12"[\s\S]*$/, "") + '<g id="mn">' + (m.w ? at28(300, show29(m), 1.25, 248) : "") + '</g><g id="sn">' + sen() + "</g>" + O.map(function (t, i) { return st === 0 ? '<g id="op' + i + '" class="tapc" transform="translate(' + X[i] + ' 296)"><ellipse rx="62" ry="14" fill="#FFD84D"' + s19("#8A5A08", 4) + "/>" + gAt(0, -2, 1.35, who22(t)("wave", "")) + '<rect x="-68" y="-160" width="136" height="180" fill="#fff" fill-opacity="0"/></g>' : '<g id="op' + i + '" class="tapc" transform="translate(' + Z[i] + " " + Y + ')">' + (st === 1 ? rr29(-84, -30, 168, 60, 15, D28.verb[2], D28.verb[1], 5) + tt9(t, 0, 13, 36, D28.verb[1], 800) : scrap29(t, 26)) + hit20(140, 74) + "</g>"; }).join("") + '<g id="fx" pointer-events="none"></g>');
      O.forEach(function (_, i) { $("op" + i).addEventListener("click", function () { pick(i); }); });
    }
    function can() { return can28(my, S); }
    function task() { O = opts(); draw(); var G = D.GEN["free" + (st + 1)]; panel.innerHTML = taskHTML(G[1], G[2], listen17()); hear17(can, function () { say(G[0]); }); say(G[0], done9(my, function () { S.busy = false; })); }
    function pick(i) {
      if (!can()) return; S.busy = true; try { player.pause(); } catch (e) {} var t = O[i], ly = /ly$/.test(t);
      if ((st === 2 && ly) || (st === 3 && !ly)) { if (st === 2) m1 = true; else m2 = true; SFX.boing(); kick6("op" + i, "shake12", T(500)); var N = D.GEN[st === 2 ? "fx3" : "fx4"]; bad(N[1], N[2]); say(N[0], function () { if (my !== run) return; S.busy = false; say(D.GEN["free" + (st + 1)][0]); }); return; }
      SFX.chime(); if (st === 0) m.w = t; else if (st === 1) m.v = t; else if (st === 2) { m.a = t; mark(!m1, rc("fa-" + t, "a", "A ___ " + m.w + " " + m.v + ".  (What kind of " + m.w + "?)", shuffle([t, t + "ly"]), t, up1(t) + " is an adjective. It describes the noun " + m.w + ".")); } else m.b = t;
      st++; if (st < 4) { task(); sparkle(300, 180, true); return; }
      S.over = true; my17.d = [m.w, m.a, m.v, m.b]; O = []; world(studio29({ on: 1, c: { l: "yellow", s: mine17().s, m: mine17().m } }).replace(/<rect x="190" y="12"[^>]*>[\s\S]*?<\/text>/, "") + at28(300, show29(m), 1.45, 306) + sen() + '<g id="fx"></g>'); SFX.cheer(); confetti(40); var s = "A " + m.a + " " + m.w + " " + m.v + " " + m.b + "!"; good(D.GEN.ok4[1], D.GEN.ok4[2] + " 一只" + F.Z[m.a] + F.Z[m.w] + F.Z[m.b] + F.Z[m.v] + "！"); $("fs").innerHTML = '<b class="fixed">' + s + "</b>";
      mark(!m2, rc("fb-" + m.b, "a", "A " + m.a + " " + m.w + " " + m.v + " ___.  (How?)", shuffle([m.b, m.b.slice(0, -2)]), m.b, up1(m.b) + " is an adverb. It describes the action " + m.v + ".")); sayAll([ad29(m.w, m.a, m.v, m.b), "ok4"]); nextBtn(function () { onair29(done); }, "Go on the air ▶ <small>开播</small>");
    }
    draw(); task(); window.__f = function () { return { can: can(), st: st, O: O, X: xs(), Y: st ? Y : 240, over: S.over, p: "" }; };
  }
  function ad29(w, a, v, b) { return "ad_" + w + "_" + a + "_" + v + "_" + b; }

  /* ---------- new things for the station ---------- */
  var PICK17 = [["m", "Pick a new <b>microphone</b>!", "给电台选一个新话筒！"], ["h", "Pick new <b>headphones</b>!", "给鹦鹉选一副新耳机！"], ["s", "Pick a color for the <b>sign</b>!", "给电台的招牌选个颜色！"]];
  function mine17() { return { m: my17.m || "", h: my17.h || "", s: my17.s || "", d: my17.d || null }; }
  function full29() { var m = mine17(); m.m = m.m || "red"; m.h = m.h || "yellow"; m.s = m.s || "green"; m.d = m.d && m.d[3] ? m.d : ["bunny", "brave", "dances", "quickly"]; return m; }
  function st29(m, on, extra) { return studio29({ on: on, c: { s: m.s, l: on ? "yellow" : "" } }) + (extra || ""); }
  function photo17(id, m) { m = full29(); return photo25(id, st29(m, 1) + at28(300, host29({ up: 1, c: { m: m.m, h: m.h } }), 1.15, 312) + at28(82, goat29({ cap: 1, arm: "up" }), 1.25, 312) + at28(520, show29({ w: m.d[0], a: m.d[1] }), 1.15, 312), "", 520); }
  function pic29(k, v) { return k === "m" ? gAt(8, 36, 0.8, mic29(v)) : k === "h" ? gAt(0, 10, 1.25, hph29(0, 24, v)) : rr29(-46, -26, 92, 46, 9, CR29[v][0], CR29[v][1], 4) + tt9("RADIO", 0, 5, 23, v === "yellow" ? K19 : "#fff", 800); }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], O = D.OWN[K[0]], chosen = false; bag.push(i); gtitle.innerHTML = "<b>⭐ A new radio station!</b><span>电台换新装</span>";
    function draw() {
      var m = mine17(); world(rr29(0, 0, 600, 330, 0, "#EDE4FB") + '<g transform="translate(180 168) scale(.62)">' + photo25("mp", st29(m, 0) + at28(300, host29({ up: chosen, c: { m: m.m, h: m.h } }), 1.45, 318), "", 520) + "</g>" + O.map(function (q, j) { var on = my17[K[0]] === q && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (422 + (j % 2) * 118) + " " + (88 + Math.floor(j / 2) * 146) + ')"><rect x="-56" y="-64" width="112" height="130" rx="13" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + gAt(0, -10, 1, pic29(K[0], q)) + tt9(q, 0, 55, 22, K19, 800) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = O[+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(180, 170, true); if (!$("nextq")) nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[1] + "<small>" + K[2] + '</small></div><div class="note" id="note">⭐ ' + bag.length + " / 3</div></div>"; say("bag" + i);
  }
  /* ---------- on the air: the red button, the child's own show, the goat as DJ ---------- */
  function onair29(done) {
    run++; var my = run, m = full29(), k, busy = false, open = false; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>📻 On the air!</b><span>开播啦！</span>"; var d = m.d, q = { w: d[0], a: d[1], v: d[2], b: d[3] }, C = { m: m.m, h: m.h };
    world('<g id="bg">' + studio29({ dark: 1, c: { s: m.s } }) + at28(214, host29({ c: C }), 1.3, 312) + '</g><g id="ky" class="tapc">' + gAt(494, 214, 1, '<circle r="76" class="glp21" fill="none"' + s19("#FFD84D", 7) + '/><circle r="62" cy="6" fill="#8E2415"/><circle r="62" fill="#E5533D"' + s19("#8E2415", 6) + "/>" + tt9("ON AIR", 0, 11, 31, "#fff", 800)) + '</g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">Press the <b>red button</b>!<small>按下红色按钮，开播！</small></div><div class="note" id="note"></div></div>'; say("mov");
    $("ky").addEventListener("click", function () {
      if (my !== run || locked() || busy) return; busy = true; try { player.pause(); } catch (e) {} SFX.zap20(); SFX.cheer(); confetti(40); $("ky").style.display = "none";
      in28("bg", '<g class="pop23">' + st29(m, 1) + "</g>" + at28(140, host29({ up: 1, face: "o", c: C }), 1.1, 312) + at28(466, show29({ w: d[0], a: d[1] }), 1.4, 312)); panel.querySelector(".task").innerHTML = "This is <b>Animal Radio</b>!<small>这里是动物广播电台！</small>";
      sayAll(["mov2"], function () {
        if (my !== run) return; in28("bg", talent29({ lit: 3 }) + at28(300, show29(q), 1.6, 296) + page29([["A", ""], [d[1], "adj"], [d[0], "noun"], [d[2], "verb"], [d[3] + "!", "adv"]], 300, 36, 31, 594).h); SFX.tune(); panel.querySelector(".task").innerHTML = "Your <b>show</b>!<small>你的节目！</small>";
        say(ad29(d[0], d[1], d[2], d[3]), function () { if (my !== run) return; in28("bg", block29({ c: { s: m.s } }) + at28(300, goat29({ cap: 1, arm: "up" }), 1.15, 316) + at28(300, dj29(m.h), 1.1, 324)); panel.querySelector(".task").innerHTML = "The goat is the <b>DJ</b>!<small>小山羊来当 DJ！</small>"; say("mov3", function () { if (my !== run) return; open = true; nextBtn(function () { song29(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); });
      });
    });
    window.__p = function () { return { can: my === run && !busy, open: open, S: [494, 214], m: m }; };
  }
  /* the party song, hip-hop: song_plain.mp3 (our own words and beat); BT29 seconds a beat, 4 beats of intro, 8 beats a line */
  var BT29 = 0.58;
  function crew29(L, cl, s) { return L.map(function (q, i) { return at28(150 + i * 300, '<g class="' + cl + '" style="animation-delay:-' + i * 0.2 + 's">' + q + "</g>", s || 1.35, 306); }).join(""); }
  function base29s(m, arm) { return block29({ c: { s: m.s } }) + at28(300, goat29({ cap: 1, arm: arm }), 0.92, 260) + at28(300, dj29(m.h), 0.95, 262); }
  var LY29 = [
    [[["A", ""], ["slow, slow", "adj"], ["turtle", ""], ["walks", ""], ["slowly!", "adv"]], function (m) { return base29s(m, "") + '<g class="trv29"><g transform="translate(0 322) scale(1.35)">' + turt28({ go: "slow", cape: 1 }) + "</g></g>"; }],
    [[["A", ""], ["loud, loud", "adj"], ["lion", ""], ["roars", ""], ["loudly!", "adv"]], function (m) { return base29s(m, "up") + at28(136, '<g class="wy28 lo">' + who22("lion")("up", "o") + "</g>", 1.6, 318) + at28(470, '<g class="brk29">' + who22("dog")("up", "") + "</g>", 1.35, 314) + boom28(60, 200, 1.3) + boom28(222, 184, 1.3); }],
    [[["A", ""], ["good, good", "adj"], ["singer", ""], ["sings", ""], ["well!", "adv"]], function (m) { return base29s(m, "") + at28(126, '<g class="sng19">' + who22("Mia")("up", "o") + "</g>", 1.5, 316) + gAt(196, 322, 1, smic29(m.m)) + at28(470, '<g class="sng19">' + who22("frog")("up", "o") + "</g>", 1.45, 316) + note19(60, 190, "#8C5BD9", 1.9) + note19(540, 186, "#E5533D", 1.9); }],
    [[["Noun", "noun"], ["or", ""], ["action?", "verb"], ["Now we can tell!", ""]], function (m) { return base29s(m, "up") + at28(76, '<g class="brk29">' + who22("Kim")("up", "o") + "</g>", 1.2, 316) + at28(178, '<g class="brk29 b">' + who22("Ben")("up", "") + "</g>", 1.2, 318) + at28(424, '<g class="brk29 b">' + who22("parrot")("", "o") + hph29(-76, 22, m.h) + "</g>", 1.25, 314) + at28(526, '<g class="brk29">' + show29({ w: m.d[0], a: m.d[1] }) + "</g>", 1.2, 316); }]];
  function song29(done) {
    run++; var my = run, open = false, cur = "", m = full29(), CL = '<path d="M-20 14 Q-30 -10 -14 -30 L-6 -8 L-2 -36 L6 -10 L14 -32 L16 -4 L28 -14 Q26 16 6 26 Q-10 26 -20 14Z" fill="#F6C9A0"' + s19("#8A4B0C", 4) + "/>";
    gtitle.innerHTML = "<b>🎵 The hip-hop party</b><span>嘻哈派对</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + LY29[0][1](m) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g><g id="sgn" pointer-events="none"></g><g id="cp" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Rap, clap and dance!</b><small>跟着节奏说唱、拍手、跳舞！看到 👏 就拍手！</small></div><div class="note" id="note">🎵 noun = 名词，action = 动作</div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = Math.max(-1, Math.min(3, Math.floor((b + 0.2) / 8))), z = b - q * 8, c = q >= 0 && q < 3 && z >= 5.9 && z < 7.6, key = q + (c ? "c" : ""); if (key === cur) return; var od = parseInt(cur, 10); cur = key;
      in28("cp", c ? '<g class="pop28">' + gAt(178, 100, 0.95, CL) + gAt(422, 100, 0.95, CL) + rr29(224, 74, 152, 46, 14, "#fff", "#E5533D", 5) + tt9("CLAP!", 300, 110, 36, "#E5533D", 800) + "</g>" : ""); if (q < 0) { in28("sgn", sent20([["🎵 5, 6, 7, 8!", ""]], 300, 36, 34)); return; }
      if (od !== q) { in28("bg", '<g class="pop23">' + LY29[q][1](m) + "</g>"); in28("sgn", sent20(LY29[q][0], 300, 36, 32)); }
    }
    function frame() { if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT29 - 4; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); confetti(40); in28("cp", ""); in28("bg", LY29[3][1](m)); in28("sgn", sent20([["What a show!", ""]], 300, 36, 36)); note("👏 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.chime(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (a, h, s, d) { my17 = { m: a, h: h, s: s, d: d }; onair29(function () { __lefTest.startGame(3, 4); }); };
