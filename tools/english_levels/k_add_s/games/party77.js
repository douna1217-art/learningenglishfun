  /* ---------- between the games: Mama Hen lifts her wing for a look, then the egg is warm again ---------- */
  var FL77 = [["The first chick is home!", "第一只小鸡回家啦！"], ["The second chick is home!", "第二只小鸡也回家啦！"], ["All the chicks are home!", "小鸡都回家啦！"]];
  function flw77(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var N = FL77[i]; gtitle.innerHTML = "<b>" + N[0] + "</b><span>" + N[1] + "</span>"; world('<g pointer-events="none">' + (i === 2 ? eve77(3, "", "night") : frm76("", { t: ["day", "morning"][i], bx: 96, bk: 0.78 })) + "</g>" + lay59(["hn", "fx", "st"])); in28("st", bar69([3, 6, 9][i])); pn31("<b>Look and listen!</b>", N[1]); var end = wait60(2, cb);
    function h(o) { in28("hn", gAt(300, 286, 1.36, hen77(i + 1, o))); } h({}); SFX.pip77(); say("f" + (i + 1), end);
    later(function () { run37(T(500), function (u) { h({ up: es39(u), under: "egg", crack: i, still: 1 }); }, function () { SFX.crk73(); h({ up: 1, under: "egg", crack: i + 1, still: 1 }); in28("fx", shn69(330, 214) + shn69(244, 226)); run37(T(700), function (u) { mv73("hn", 3 * Math.sin(u * 40) * (1 - u), 0, 1); }, function () { later(function () { in28("fx", ""); run37(T(400), function (u) { h({ up: 1 - u, under: "egg", crack: i + 1, still: 1 }); }, function () { h({}); end(); }); }, T(1500)); }); }); }, T(1200));
  }
  /* ---------- the ending: the egg opens by itself: one chick! Then all the others come: chicks! ---------- */
  function nwc77(v, s) { return ani76("chick", v || "stand") + (s ? '<path d="M-7 -40 L-2 -36 L4 -41 L10 -36 L17 -41 L20 -34 Q16 -54 4 -54 Q-8 -53 -7 -40Z" fill="#FFF3E0"' + s19(K19, 3) + "/>" : ""); }
  function shl77(u) { return '<g transform="translate(' + (-26 * u).toFixed(1) + " " + (-30 * Math.sin(u * 2.6)).toFixed(1) + ") rotate(" + (-70 * u).toFixed(1) + ' 0 -30)"><path d="M0 -46 C12 -46 22 -30 22 -20 l-7 -5 l-7 7 l-8 -8 l-7 8 l-7 -8 l-8 5 C-22 -30 -12 -46 0 -46Z" fill="#FFF3E0"' + s19(K19, 4) + "/></g>"; }
  function shb77() { return '<path d="M-22 -20 l8 5 l7 -8 l7 8 l8 -8 l7 7 l7 -5 C22 -6 12 0 0 0 C-12 0 -22 -6 -22 -20Z" fill="#FFF3E0"' + s19(K19, 4) + "/>"; }
  function end77(done) {
    run++; var my = run, open = false; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🐣 Hello, little chick!</b><span>小鸡，你好！</span>"; if (!my17.band) my17.band = ["frogs", "duck", "cat"];
    world('<g pointer-events="none">' + eve77(3, "", "night") + "</g>" + lay59(["hn", "eg", "nk", "c0", "c1", "c2", "fx", "st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！"); // close to the nest: the wing is up, the egg opens under it
    var EX = 282, EY = 268, EK = 1.75; in28("hn", gAt(300, 290, 1.75, hen77(0, { up: 1, under: "" }))); in28("eg", egg76(3)); mv73("eg", EX, EY, EK); SFX.crk73();
    run37(T(1000), function (u) { mv73("eg", EX, EY, EK, 8 * Math.sin(u * 34) * u); }, function () {
      SFX.crk73(); SFX.poof(); run37(T(600), function (u) { in28("nk", gAt(0, 6 - 20 * es39(u), 0.92, nwc77("stand", 1)) + shb77() + shl77(u)); mv73("nk", EX, EY, EK); if (u > 0.02) in28("eg", ""); }, function () {
        SFX.pip77(); SFX.fanfare(); confetti(50); in28("nk", gAt(0, -14, 0.92, nwc77("sing", 1)) + shb77()); in28("fx", tag77("chick", 104, 70, 1.1));
        say("g0", function () { later(function () {
          in28("fx", ""); in28("nk", ani76("chick", "stand")); mv73("nk", 330, 312, 1.7); in28("hn", gAt(206, 262, 1.16, hen77(0))); SFX.whoosh(); [0, 1, 2].forEach(function (j) { in28("c" + j, ani76("chick", "run", { off: j * 0.15 })); mv73("c" + j, 200, 236, 1.2); });
          run37(T(1100), function (u) { [0, 1, 2].forEach(function (j) { var q = Math.min(1, u * 1.35 - j * 0.17); if (q > 0) mv73("c" + j, mix47(200, 548 - j * 74, q), mix47(236, 312, q) - 26 * Math.abs(Math.sin(q * 9.42)), mix47(1.2, 1.7, q)); }); }, function () {
            [0, 1, 2].forEach(function (j) { in28("c" + j, ani76("chick", "sing", { off: j * 0.15 })); }); in28("nk", ani76("chick", "sing")); in28("fx", tag77("chicks", 438, 186, 1.1)); snd77("chicks"); confetti(30);
            say("g1", function () { if (my !== run) return; say("g2", function () { if (my !== run) return; open = true; nextBtn(function () { song77(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); });
          });
        }, T(250)); });
      });
    });
    window.__p = function () { return { can: false, open: open, X: [], Y: [], O: [], st: 0 }; };
  }

  /* ---------- the song: a jug band in the farmyard, with the singers the child has chosen; who is sung about comes to the front. song_plain.mp3 (our own words and tune) ---------- */
  var BT77 = 0.4, IN77 = 4, SQ77 = ["dog", "cat", "duck", "pig", "chick"], BS77 = [[148, 206], [352, 214], [446, 222]];
  function nig77(b, u) { return frm76("", { t: "night", bx: 110, bk: 0.95 }) + [[236, 74], [210, 24], [340, 74], [460, 110], [575, 130], [30, 24], [130, 20]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4" fill="#FFF3B0"/>'; }).join("") + '<g transform="translate(330 290) scale(1.3)">' + nst76({ shut: 1, up: u || 0, under: "chicks", still: 1 }) + "</g>" + (b ? pip77(300, 118) : ""); }
  function song77(done) {
    run++; var my = run, open = false, S1 = 0, lz = 0, now = "", fin = function () { player.pause(); player.ontimeupdate = null; done(); }, BN = my17.band || ["frogs", "duck", "cat"]; window.__p = null; gtitle.innerHTML = "<b>🪕 One Dog, Lots of Dogs!</b><span>农场陶罐乐队</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none"><g id="bg"></g>' + lay59(["hn", "b0", "b1", "b2", "cw", "an", "tg", "nk"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🪕 <b>Sing and dance!</b><small>跟着陶罐乐队，一起唱，一起跳！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    // who is sung about is never in the band at the same time
    function crew(b) { in28("bg", eve77(3, "", "night")); in28("cw", gAt(54, 306, 0.86, cwj77()) + gAt(552, 312, 1.06, wsh77())); in28("hn", gAt(250, 200, 0.62, hen77(0))); [0, 1, 2].forEach(function (j) { in28("b" + j, BN[j] && b77(BN[j]) !== b ? gAt(BS77[j][0], BS77[j][1], 0.52 * kg77(BN[j]), '<g class="sng12" style="animation-delay:-' + j * 0.17 + 's">' + grp77(BN[j], "sing") + "</g>") : ""); }); }
    function off() { ["hn", "b0", "b1", "b2", "cw", "an", "tg", "nk"].forEach(function (k) { in28(k, ""); }); in28("bg", nig77(0)); }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / BT77 - IN77, t = Date.now(), v = Math.floor(b / 8), s = b >= 0 && b < 40 ? SQ77[v] : "", many = b - v * 8 >= 3.7, k = b >= 43.6 ? (b >= 45.9 ? "peep" : "bed") : s ? s + (many ? "s" : "") : b >= 40 ? "chicks!" : "in", x, h, i, n;
      if (!open && t - lz > 30) {
        lz = t; if (k !== now) {
          var was = now; now = k; if (k === "chicks!") confetti(50); if (k === "bed") off(); else if (k === "peep") { in28("bg", nig77(1)); } else {
            if (!was || was === "peep" || was === "bed" || b77(was.replace("!", "")) !== s && !(k === "chicks!")) crew(s); in28("nk", ""); in28("tg", s ? tag77(k, 300, 42, 1.05) : "");
            n = s ? (many ? (s === "chick" ? 4 : 3) : 1) : k === "chicks!" ? 4 : 0; h = ""; for (i = n - 1; i >= 0; i--) h += '<g id="an' + i + '">' + ani76(s || "chick", many || !s ? "sing" : "run", { off: i * 0.15, t: s === "dog" ? undefined : 0.8 }) + "</g>"; in28("an", h);
          }
        }
        n = s ? (many ? (s === "chick" ? 4 : 3) : 1) : k === "chicks!" ? 4 : 0; for (i = 0; i < n; i++) { var kk = (s && s !== "chick" ? kg77(s) : 1.25) * 1.2, sp = s && s !== "chick" ? WID76[s] * kk * (n > 1 ? 0.92 : 1) : 66; x = 302 + (i - (n - 1) / 2) * sp; if (n === 1) x += 60 * Math.sin((b - v * 8) * 0.7854); var e = $("an" + i); if (e) e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + (316 - 15 * Math.abs(Math.sin((b + i * 0.25) * 1.5708))).toFixed(1) + ") rotate(" + (4 * Math.sin((b + i * 0.5) * 1.5708)).toFixed(1) + ") scale(" + kk + ")"); }
      }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function sing() { open = false; S1 = 0; now = ""; note(""); say("song_plain", function () { if (my !== run) return; open = true; in28("bg", nig77(1)); SFX.cheer(); note("🪕 Tap the stage to sing again! 点一点舞台，再唱一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }

  /* ---------- the finish card: a photo of the band the child has put together (a tap: they sing once more) ---------- */
  function mine17() { return null; }
  function pho17(u) { var L = my17.band || ["frogs", "duck", "cat"], X = [92, 300, 504]; return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + eve77(3, "", "night") + gAt(300, 196, 0.72, nst76({ up: 1, under: "chicks", still: 1 })) + gAt(396, 210, 1.05, nwc77("stand", 1)) + L.map(function (w, i) { return gAt(X[i], 312, kg77(w) * 0.92, '<g class="' + (u ? "hop69" : "") + '" style="animation-delay:-' + i * 0.2 + 's">' + grp77(w, u ? "sing" : "stand", { still: !u }) + "</g>"); }).join("") + (u ? nts77(200, 150) + nts77(500, 130) : "") + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>"; }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + pho17(0) + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Tap your band! <small>点一点你的农场乐队！</small></div>'; }
  function tz67() { var J = 0, fp = $("fp"); if (fp) fp.addEventListener("click", function () { var L = my17.band || ["frogs", "duck", "cat"], w = L[J % 3]; J++; hush(); say("c_" + w); snd77(w); SFX.cheer(); fp.innerHTML = pho17(1); }); window.__fb = function () { return J; }; say("tz1"); }
  function her77() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="translate(0 24)">' + R30(-6, -40, 612, 60, 0, "#BDE6FB") + frm76("", { t: "day", bx: 104, bk: 0.92 }) + "</g>" + gAt(306, 260, 1.2, hen77(0)) + gAt(104, 356, 1.1, grp77("dogs", "stand")) + gAt(518, 346, 1.35, ani76("frog", "stand")) + gAt(410, 352, 1.5, ani76("chick", "sing")) + gAt(330, 350, 1.5, ani76("chick", "stand")) + gAt(252, 356, 1.5, ani76("chick", "stand")) + "</g></svg>"; }
  window.__party = function () { my17 = { band: ["frogs", "duck", "cat"] }; end77(function () { __lefTest.startGame(4, 0); }); };
