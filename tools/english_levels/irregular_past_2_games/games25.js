  /* ===================== Who Is Behind the Mask?: irregular past tense, words to know by heart ===================== */
  function off15(id, sel) { var e = $(id); if (e) e.style.display = sel ? "" : "none"; }
  function win17(it, k) { var G = D.GEN[k]; SFX.ding(); confetti(16); good(G[1], G[2] + " " + it.zh); }
  function listen17(en) { return '<button class="hear15" id="hear">🔊 Listen <small>再听一遍</small></button>' + paper12(en || ""); }
  function hear17(can, f) { $("hear").addEventListener("click", function () { if (can()) f(); }); }
  SFX.hic = function () { beepX(260, 0, 0.12); beepX(620, 0.09, 0.14); };
  SFX.zap20 = function () { [880, 1174, 1568].forEach(function (f, i) { beepX(f, i * 0.07, 0.16, "triangle"); }); };
  SFX.boom19 = function () { beepX(90, 0, 0.35, "sawtooth"); beepX(60, 0.05, 0.5, "square"); };
  function hit20(w, h) { return '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" fill="#fff" fill-opacity="0"/>'; }
  // a sentence on a white card; P: [text, kind]: "" plain, kind / where / when coloured, "gap" a red ?, the middle at (x, y)
  var WX23 = null, WC23 = {};
  function wd20(t, fs) { if (WC23[t] === undefined) { try { WX23 = WX23 || document.createElement("canvas").getContext("2d"); WX23.font = "700 100px " + getComputedStyle(document.body).fontFamily; WC23[t] = Math.max(WX23.measureText(t).width / 100 * 1.03, t.length * 0.4); } catch (e) { WC23[t] = t.length * 0.535; } } return WC23[t] * fs; }
  function sent20(P, x, y, fs, max) {
    // plain words side by side are one piece; . and ! stand close to the word before
    P = P.reduce(function (a, p) { var z = a[a.length - 1]; if (z && !z[1] && !p[1]) a[a.length - 1] = [z[0] + (/^[.!]$/.test(p[0]) ? "" : " ") + p[0], ""]; else a.push(p); return a; }, []); function gp(i, f) { return i >= P.length - 1 ? 0 : /^[.!]$/.test(P[i + 1][0]) ? f * 0.02 : f * 0.3; }
    function ws(f) { return P.map(function (p) { return p[1] === "gap" ? f * 2 : wd20(p[0], f) + (p[1] ? f * 0.5 : 0); }); }
    function sum(f) { return ws(f).reduce(function (a, b, i) { return a + b + gp(i, f); }, 0) + 34; }
    while (sum(fs) > (max || 580)) fs *= 0.97; var W = ws(fs), w = Math.max(sum(fs), 120), h = fs * 1.75, X = -w / 2 + 17 + (w - sum(fs)) / 2, o = '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff"' + s19("#43208A", 4) + "/>";
    P.forEach(function (p, i) { var c = D20[p[1]], m = X + W[i] / 2; if (c) o += '<rect x="' + X + '" y="' + -fs * 0.68 + '" width="' + W[i] + '" height="' + fs * 1.36 + '" rx="9" fill="' + c[2] + '"' + s19(c[1], 3) + "/>"; if (p[1] === "gap") o += '<rect x="' + (X + 2) + '" y="' + -fs * 0.62 + '" width="' + (W[i] - 4) + '" height="' + fs * 1.24 + '" rx="9" fill="#FFF1F0"' + s19("#D6321E", 3) + "/>"; o += tt9(p[1] === "gap" ? "?" : p[0], m, fs * 0.35, fs, p[1] === "gap" ? "#D6321E" : c ? c[1] : "#1E2A4A", 700); X += W[i] + gp(i, fs); });
    return '<g transform="translate(' + x + " " + y + ')">' + o + "</g>";
  }
  function chip20(id, t, x, y, fs, w) { w = w || Math.max(84, wd20(t, fs) + 32); return '<g id="' + id + '" class="mv drag6" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -fs * 0.95 + '" width="' + w + '" height="' + fs * 1.9 + '" rx="14" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9(t, 0, fs * 0.35, fs, "#1E2A4A", 700) + "</g>" + hit20(w + 8, Math.max(48, fs * 1.9)) + "</g>"; }
  function act20(f, v) {
    var m = function (c, x) { return '<g class="' + c + '">' + x + "</g>"; };
    return v === "jump" || v === "hop" ? m("jmp19", f("up")) : v === "dance" ? note19(-50, -92, "#E5533D") + note19(48, -98, "#2F6FD6") + m("dnc19", f("up")) : v === "sing" ? m("sng19", f("out", "o")) + gAt(36, 2, 1, mic19()) + note19(-46, -96, "#8C5BD9") + note19(56, -96, "#E5533D") : v === "sleep" ? m("slp19", f("", "sleep")) + zz19(30, -98) : v === "wave" ? f("wave") : f("");
  }
  function mor20() { return scene20("garden").replace("#BFE8FF", "#FFD7A6").replace('cx="528" cy="58" r="28"', 'cx="300" cy="172" r="46"'); }
  function frame20(x, y, w, h, inn, bg, id) { return '<g transform="translate(' + x + " " + y + ')"' + (id ? ' id="' + id + '"' : "") + '><rect x="' + (-w / 2 - 7) + '" y="' + (-h / 2 - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="12" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><svg x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" viewBox="' + -w / 2 + " " + (-h + 14) + " " + w + " " + h + '"><rect x="-200" y="-300" width="400" height="400" fill="' + (bg || "#E4F6FF") + '"/><rect x="-200" y="-6" width="400" height="60" fill="' + (bg ? "#2F7A55" : "#9BDB7A") + '"/>' + inn + "</svg></g>"; }

  D20.past = D25.past; D20.day = D25.day; D20.night = D25.past;
  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function can25(my, S) { return !S.busy && !S.over && !locked() && my === run; }

  /* ---------- what happened yesterday: every sentence has its own place ---------- */
  function at25(x, h, s) { return gAt(x, 298, s || 1.45, h); }
  var SC25 = {
    go: function () { return scene20("beach") + at25(330, go25("monkey", { bag: 1 }), 1.3); },
    have: function () { return ball25() + at25(300, hold25("lion", "bal"), 1.5); },
    make: function () { return scene20("kitchen") + at25(290, mak25("Mia", "cake")); },
    say: function () { return scene20("garden") + at25(280, say25("duck", "Quack!"), 1.6); },
    do: function () { return ball25() + at25(300, dance25("bear"), 1.6); },
    see: function () { return scene20("garden", { night: 1 }) + at25(330, scope25("cat"), 1.35); },
    take: function () { return scene20("garden") + at25(300, bath25("dog"), 1.5); },
    eat: function () { return scene20("garden") + at25(300, eat25("Ben", "apple"), 1.6); },
    zoo: function () { return zoo25({ lion: 1 }) + at25(130, go25("Kim", { still: 1 }), 1.1) + at25(236, go25("bear", { still: 1 }), 1.1); },
    whale: function () { return scene20("beach").replace(/<path d="M20 192/, '<g class="lft22">' + gAt(420, 196, 1, whale25()) + "</g>$&") + at25(230, look25("Ben"), 1.35); },
    corn: function () { return scene20("garden") + at25(290, eat25("duck", "corn"), 1.7); },
    hat: function () { return scene20("garden") + at25(300, hold25("cat", "hat"), 1.55); },
    mask: function () { return scene20("kitchen") + at25(290, mak25("Mia", "mask")); },
    hello: function () { return scene20("garden") + at25(280, say25("bear", "Hello!"), 1.45); },
    fdance: function () { return ball25() + at25(300, dance25("frog"), 1.7); },
    photo: function () { return studio25() + at25(350, pho25("Kim", "monkey"), 1.35); },
    bbeach: function () { return scene20("beach") + at25(330, go25("bear", { bag: 1 }), 1.3); },
    pie: function () { return scene20("kitchen") + at25(290, mak25("Kim", "pie")); },
    parrot: function () { return scene20("garden") + at25(280, say25("parrot", "Hello!"), 1.5); },
    lapple: function () { return scene20("garden") + at25(300, eat25("lion", "apple"), 1.55); }
  };
  function whale25() { return '<path d="M-78 20 Q-80 -34 -8 -36 Q62 -36 74 4 Q92 -8 88 -34 Q108 -30 112 -46 Q126 -20 104 -6 Q96 16 76 26Z" fill="#4F7FD0"' + s19("#1D3F8A", 4) + '/><path d="M-76 14 Q-30 22 40 8 Q60 24 76 26 H-72Z" fill="#DCEBFA"' + s19("#1D3F8A") + '/><circle cx="-48" cy="-4" r="5" fill="#1E2A4A"/><path d="M-10 -40 Q-12 -62 -30 -64 M-10 -40 Q-8 -62 10 -64" fill="none"' + s19("#2F8FD0", 6) + "/>"; }
  // the scene fills the stage, the sentence with its past tense verb in purple on top
  function play25(html, s, a) {
    var i = s.search(new RegExp(" " + a + "[ ,]")), P = i < 0 ? [[s, ""]] : [[s.slice(0, i), ""], [a, "past"], [s.slice(i + a.length + 1).replace(/^ /, ""), ""]];
    if (i >= 0 && P[2][0].charAt(0) === ",") P[2][0] = P[2][0].slice(2), P[1][0] = a + ",";
    ["out", "fx"].forEach(function (q) { var e = $(q); if (e) e.parentNode.appendChild(e); });
    $("out").innerHTML = '<g class="pop23">' + html + sent20(P, 300, 32, 30) + "</g>"; $("fs").innerHTML = '<b class="fixed">' + s + "</b>";
  }

  /* ================= game 1: Take Off the Mask ================= */
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, S = { busy: true }, missed = false, O = shuffle([0, 1, 2]), NX = 128, NY = [92, 176, 260], GX = 418;
    world(ball25() + '<g id="gu" transform="translate(' + GX + ' 316)"><g id="gub" transform="scale(1.24)">' + guest25({ word: it.ok }) + "</g></g>" + O.map(function (j, i) { return '<g id="nt' + i + '" class="mv drag6" style="transform:translate(' + NX + "px," + NY[i] + 'px)">' + hit20(170, 80) + '<g transform="scale(1.12)">' + name25(it.opts[j]) + "</g></g>"; }).join("") + '<g id="out"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Who is behind the mask <b>" + it.ok + "</b>? Put on the name tag!", "面具 " + it.ok + " 后面是谁？给它戴上对的名牌，点一下，也可以拖过去！", listen17());
    function can() { return can25(my, S); }
    function ask() { say(it.p); }
    function pick(i) {
      S.busy = true; try { player.pause(); } catch (e) {} var j = O[i]; SFX.whoosh(); moveTo("nt" + i, GX, 236, 0.92, T(420));
      later(function () {
        if (my !== run) return; SFX.pop();
        if (j === 0) {
          S.over = true; SFX.tune(); cls("gm", "off25"); sparkle(GX, 130, true); win17(it, "ok1"); mark(!missed, rc("mk-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.ok + " is the past tense of " + it.b + ".")); $("fs").innerHTML = '<b class="fixed">' + it.b + " → " + it.ok + "</b>";
          later(function () { if (my !== run) return; SFX.cheer(); play25(SC25[it.id](), it.s, it.ok); }, T(1000)); sayAll(["ok1", it.v]); nextBtn(function () { playG1(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); kick6("gub", "no25", T(700)); $("nt" + i).style.transition = "transform .5s ease-in"; $("nt" + i).style.transform = "translate(" + (GX - 90) + "px,296px) rotate(24deg)"; var N = it.x[j - 1]; bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; moveTo("nt" + i, NX, NY[i], 1, T(350)); later(function () { if (my !== run) return; S.busy = false; ask(); }, T(380)); });
      }, T(450));
    }
    O.forEach(function (_, i) { drag12("nt" + i, function () { return [NX, NY[i]]; }, can, function () { pick(i); }, function (x) { if (x > 290) pick(i); else moveTo("nt" + i, NX, NY[i], 1, T(240)); }); });
    hear17(can, ask); window.__a = function () { return { can: can(), O: O, X: NX, Y: NY, S: [GX, 200], over: S.over, p: it.p }; };
    sayAll((first ? ["i1"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 2: Snap Yesterday ================= */
  var AC25 = {
    eat: ["bear", [["garden", function (w) { return eat25(w, "pizza"); }], ["kitchen", function (w) { return mak25(w, "pie"); }], ["garden", function (w) { return say25(w, "Hello!"); }]]],
    make: ["Kim", [["kitchen", function (w) { return mak25(w, "cake"); }], ["kitchen", function (w) { return eat25(w, "cake"); }], ["studio", function (w) { return pho25(w, "dog"); }]]],
    see: ["cat", [["night", function (w) { return scope25(w); }], ["moon", function (w) { return go25(w, { still: 1 }); }], ["ball", function (w) { return hold25(w, "bal"); }]]],
    do: ["frog", [["ball", function (w) { return dance25(w); }], ["ball", function (w) { return say25(w, "Hello!"); }], ["ball", function (w) { return eat25(w, "apple"); }]]],
    take: ["monkey", [["studio", function (w) { return pho25(w, "lion"); }], ["garden", function (w) { return eat25(w, "banana"); }], ["zoo", function (w) { return go25(w, { still: 1 }); }]]],
    say: ["duck", [["garden", function (w) { return say25(w, "Hello!"); }], ["garden", function (w) { return eat25(w, "corn"); }], ["garden", function (w) { return hold25(w, "hat"); }]]]
  };
  function pl25(p) { return p === "ball" ? ball25() : p === "studio" ? studio25() : p === "zoo" ? zoo25() : p === "moon" ? moon25() : p === "night" ? scene20("garden", { night: 1 }) : scene20(p); }
  function shot25(it, j) { var q = AC25[it.id], a = q[1][j], w = q[0]; return pl25(a[0]) + at25(a[0] === "zoo" ? 236 : a[0] === "studio" ? 370 : a[0] === "night" ? 330 : 280, a[1](w), a[0] === "studio" ? 1.3 : a[0] === "night" ? 1.35 : 1.5); }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, S = { busy: true }, missed = false, O = shuffle([0, 1, 2]), k = 0, t0 = Date.now(), pace = T(2300);
    if (O[0] === 0) O.reverse();
    var a = it.s.indexOf(" " + it.ok), se = sent20([[it.s.slice(0, a), ""], [it.ok, "past"], [it.s.slice(a + it.ok.length + 1).trim(), ""]].map(function (p) { return [p[0], ""]; }).filter(function (p, i, A) { if (i === 1 && /^,/.test(A[2][0])) { p[0] += ","; A[2][0] = A[2][0].slice(2); } return 1; }), 300, 32, 30);
    world('<g id="vw" class="tapc"></g><g pointer-events="none" fill="none"' + s19("#1E2A4A", 12) + '><path d="M14 104 V66 H60 M586 104 V66 H540 M14 282 V318 H60"/></g><g pointer-events="none"' + s19("#fff", 5) + ' fill="none"><path d="M14 104 V66 H60 M586 104 V66 H540 M14 282 V318 H60"/></g>' + se + '<g id="sh" class="tapc" transform="translate(540 276)"><circle r="44" fill="#fff"' + s19(K19, 5) + '/><g id="shb"><circle r="32" fill="#E5533D"' + s19("#8E2415", 5) + '/></g></g><g id="out"></g><g id="fl"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Press the button when the picture matches!", "画面和句子一样的时候，就按快门！", listen17());
    function show() { $("vw").innerHTML = '<g class="cng25">' + shot25(it, O[k]) + "</g>"; t0 = Date.now(); }
    function step() { if (my !== run || S.over) return; if (!S.hold) { k = (k + 1) % 3; show(); } later(step, pace); }
    function can() { return can25(my, S); }
    function ask() { say(it.p); }
    function snap() {
      if (!can()) return; S.busy = S.hold = true; try { player.pause(); } catch (e) {} var j = O[k], b = O[(k + 2) % 3]; if (j !== 0 && b === 0 && !FAST && Date.now() - t0 < 260) j = 0; // a finger is a little slower than the eye
      SFX.pop(); kick6("shb", "prs25", 200); $("fl").innerHTML = '<rect width="600" height="330" fill="#fff"/>';
      later(function () {
        if (my !== run) return; SFX.whir(); $("fl").innerHTML = "";
        if (j === 0) {
          S.over = true; play25(shot25(it, 0), it.s, it.ok); $("out").insertAdjacentHTML("beforeend", '<rect x="6" y="6" width="588" height="318" rx="8" fill="none"' + s19("#fff", 12) + "/>"); sparkle(300, 180, true); win17(it, "ok2"); mark(!missed, rc("sn-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.ok + " is the past tense of " + it.b + ".")); sayAll(["ok2", it.v]); nextBtn(function () { playG2(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); var N = it.x[j - 1]; $("out").innerHTML = '<rect width="600" height="330" fill="#B98AD9"/><g transform="translate(300 156) rotate(-3)"><g class="pop23" style="transform-origin:0 0">' + photo25("ph", shot25(it, j), N[3], 420) + "</g></g>"; bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; $("out").innerHTML = ""; S.hold = S.busy = false; t0 = Date.now(); ask(); });
      }, T(170));
    }
    $("vw").addEventListener("click", snap); $("sh").addEventListener("click", snap); show(); later(step, pace);
    hear17(can, ask); window.__b = function () { return { can: can(), act: O[k], age: Date.now() - t0, S: [540, 276], over: S.over, p: it.p }; };
    sayAll((first ? ["i2"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 3: Break the Pot ================= */
  var PC25 = [["#F2558A", "#8E1F4B"], ["#4FA3F0", "#1D4F8F"], ["#5CC48A", "#1F7A4B"]];
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, S = { busy: true }, missed = false, O = shuffle([0, 1, 2]), PX = [130, 300, 470], PY = 76, B = [300, 276];
    function sen(a) { return sent20([[it.pre, ""], a ? [a, "past"] : ["", "gap"], [it.post, ""]], 300, 32, 30); }
    world(scene20("party").replace(/<g class="flg20[\s\S]*$/, "") + '<path d="M0 72 H600"' + s19("#5A3410", 10) + '/><path d="M0 72 H600"' + s19("#C98A45", 5) + "/>" + O.map(function (j, i) { return '<g transform="translate(' + PX[i] + " " + PY + ')"><g id="po' + i + '" class="pot25 tapc" style="animation-delay:-' + i * 0.5 + 's">' + '<rect x="-62" y="-4" width="124" height="132" fill="#fff" fill-opacity="0"/>' + gAt(0, 0, 1.12, pot25(it.opts[j], PC25[i][0], PC25[i][1])) + "</g></g>"; }).join("") + gAt(66, 316, 1.05, who22("bear")("up", "")) + gAt(536, 316, 1.05, who22("Kim")("up", "")) + '<g id="sw"></g><g id="ba" class="mv drag6" style="transform:translate(' + B[0] + "px," + B[1] + 'px)">' + hit20(130, 96) + '<g id="bab">' + bat25() + '</g></g><g id="sn">' + sen() + '</g><g id="out"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Which word is right? Hit the pot!", "哪个词对？点一下彩罐，也可以把棒子拖过去打它！", listen17());
    function can() { return can25(my, S); }
    function ask() { sayAll([it.p, "q3"]); }
    function pick(i) {
      S.busy = true; try { player.pause(); } catch (e) {} var j = O[i]; moveTo("ba", PX[i] - 30, PY + 118, 1, T(300));
      later(function () { if (my === run) { SFX.whoosh(); kick6("bab", "hit25", T(260)); } }, T(260));
      later(function () {
        if (my !== run) return; SFX.crash(); $("po" + i).style.display = "none"; $("sw").innerHTML = gAt(PX[i], PY + 80, 1, sweets25(j ? "sock" : "")); moveTo("ba", B[0], B[1], 1, T(400));
        if (j === 0) {
          S.over = true; SFX.chime(); $("sn").innerHTML = sen(it.ans); sparkle(PX[i], 160, true); win17(it, "ok3"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rc("po-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.ans + " is the past tense of " + it.b + "."));
          later(function () { if (my !== run) return; play25(SC25[it.sc](), it.s, it.ans); }, T(1300)); sayAll(["ok3", it.v]); nextBtn(function () { playG3(r + 1, done); }); return;
        }
        missed = true; var N = it.x[j - 1]; later(SFX.boing, 200); bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; $("sw").innerHTML = ""; $("po" + i).style.display = ""; S.busy = false; ask(); });
      }, T(430));
    }
    O.forEach(function (_, i) { $("po" + i).addEventListener("click", function () { if (can()) pick(i); }); });
    drag12("ba", function () { return B; }, can, null, function (x, y) { var b = -1, m = 95; PX.forEach(function (q, i) { var d = Math.sqrt(Math.pow(q - x, 2) + Math.pow((PY + 86 - y) * 0.8, 2)); if (d < m) { m = d; b = i; } }); if (b >= 0) pick(b); else moveTo("ba", B[0], B[1], 1, T(240)); });
    hear17(can, ask); window.__c = function () { return { can: can(), O: O, X: PX, Y: PY + 86, B: B, over: S.over, p: it.p }; };
    sayAll((first ? ["i3"] : []).concat([it.p, "q3"]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 4: Wrong Costume ================= */
  var CC25 = [["#7A4FD0", "#43208A"], ["#E5533D", "#8E2415"], ["#14A0A0", "#0A5A5C"]];
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, S = { busy: true, st: 0 }, missed = false, O = shuffle([0, 1, 2]), HX = [104, 300, 496], HY = 86, FX = [], F = 300, last = r === R4.length - 1;
    function rowW(q, on) { // the sentence in pieces that the child can tap
      var fs = 30, W, t; for (;;) { W = it.W.map(function (w) { return wd20(w, fs) + 22; }); t = W.reduce(function (a, b) { return a + b + 6; }, -6); if (t <= 582) break; fs *= 0.98; } var x = 300 - t / 2, h = ""; FX = [];
      it.W.forEach(function (w, i) { var v = i === 2, c = v && on ? D25.past : null; FX.push(x + W[i] / 2); h += '<g id="wd' + i + '" class="tapc"><rect x="' + x + '" y="8" width="' + W[i] + '" height="50" rx="12" fill="' + (c ? c[2] : v && q ? "#FFF1F0" : "#fff") + '"' + s19(c ? c[1] : v && q ? "#D6321E" : "#43208A", v && q ? 6 : 4) + "/>" + tt9(v && on ? on + (/,$/.test(w) ? "," : "") : w, x + W[i] / 2, 43, fs, c ? c[1] : K19, 700) + "</g>"; x += W[i] + 6; }); return h;
    }
    function racks(on) { return '<path d="M20 78 H580"' + s19("#1D1433", 9) + '/><path d="M20 78 H580"' + s19("#C9D3E0", 4) + "/>" + (on ? O.map(function (j, i) { return '<g id="cp' + i + '" class="mv drag6" style="transform:translate(' + HX[i] + "px," + HY + 'px)">' + '<rect x="-70" y="-12" width="140" height="128" fill="#fff" fill-opacity="0"/>' + cape25(it.opts[j], CC25[i][0], CC25[i][1]) + "</g>"; }).join("") : ""); }
    function act() { return SC25[it.sc](); }
    world(run25() + '<g id="rk"></g><g id="me" class="mv" style="transform:translate(-70px,300px)"><g id="meb" transform="scale(.95)">' + side23(it.who) + '</g></g><g id="ws">' + rowW() + '</g><g id="out"></g><g id="fx"></g>');
    panel.innerHTML = '<div id="tk"></div>';
    function task(n) { $("tk").innerHTML = n ? taskHTML("Give the verb the right costume!", "给动词换上对的衣服，点一下，也可以拖给朋友！", listen17()) : taskHTML("Yesterday! Which word needs to change?", "这是昨天的事，哪个词要换？点一点句子！", listen17()); hear17(can, ask); }
    function can() { return can25(my, S); }
    function ask() { sayAll(S.st ? [it.p2] : [it.p, "q4"]); }
    function words() { it.W.forEach(function (_, i) { $("wd" + i).addEventListener("click", function () { if (can() && !S.st) find(i); }); }); }
    function find(i) {
      S.busy = true; try { player.pause(); } catch (e) {}
      if (i === 2) { SFX.ding(); S.st = 1; $("ws").innerHTML = rowW(1); $("rk").innerHTML = racks(1); sparkle(FX[2], 40, true); task(1); say(it.p2, function () { if (my === run) S.busy = false; }); return; }
      missed = true; SFX.boing(); kick6("wd" + i, "shake12", 500); var N = it.f[i === 3 ? 2 : i]; bad(N[1], N[2]); say(N[0], function () { if (my !== run) return; S.busy = false; ask(); });
    }
    function wear(j, i) { return gAt(0, -92, 1.1, cape25("", CC25[i][0], CC25[i][1]).replace(/<path d="M0 6[^>]*>/, "").replace(/<rect[\s\S]*$/, "")) + side23(it.who); }
    function pick(i) {
      S.busy = true; try { player.pause(); } catch (e) {} var j = O[i]; SFX.whoosh(); moveTo("cp" + i, F, 206, 0.8, T(400));
      later(function () {
        if (my !== run) return; SFX.whir(); $("cp" + i).style.display = "none"; $("meb").innerHTML = wear(j, i);
        if (j === 0) {
          S.over = true; $("ws").innerHTML = rowW(0, it.ans); sparkle(F, 210, true); SFX.cheer(); win17(it, "ok4"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rc("co-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.ans + " is the past tense of " + it.b + "."));
          later(function () { if (my !== run) return; play25(act(), it.s, it.ans); }, T(1500)); sayAll(["ok4", it.v]); nextBtn(function () { if (last) bagScreen(3, function () { show25(done); }); else playG4(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); kick6("me", "shk25", T(500)); var N = it.x[j - 1]; bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; $("meb").innerHTML = side23(it.who); var e = $("cp" + i); e.style.display = ""; moveTo("cp" + i, HX[i], HY, 1, T(350)); later(function () { if (my !== run) return; S.busy = false; ask(); }, T(380)); });
      }, T(430));
    }
    later(function () { if (my === run) moveTo("me", F, 300, 1, T(1500)); }, 60); $("rk").innerHTML = racks(0); task(0); words();
    var pk = pick; $("rk").addEventListener("click", function () { }); window.__d = function () { return { can: can(), st: S.st, FX: FX, O: O, X: HX, Y: HY + 66, S: [F, 236], over: S.over, p: S.st ? it.p2 : it.p }; };
    var _t = task; task = function (n) { _t(n); if (n) O.forEach(function (_, i) { drag12("cp" + i, function () { return [HX[i], HY]; }, can, function () { pk(i); }, function (x, y) { if (y > 150 || Math.abs(x - F) < 90 && y > 110) pk(i); else moveTo("cp" + i, HX[i], HY, 1, T(240)); }); }); };
    sayAll((first ? ["i4"] : []).concat([it.p, "q4"]), done9(my, function () { S.busy = false; }));
  }

  /* ---------- my party guests: two friends in one coat ---------- */
  var PICK17 = [["w", "Who is on <b>top</b>?", "大衣上面是谁？"], ["b", "Who is <b>below</b>?", "大衣下面藏着谁？"], ["v", "Where did they <b>go</b>?", "他们去了哪里？"], ["c", "What did they <b>eat</b>?", "他们吃了什么？"]];
  function mine17() { return { w: my17.w || "lion", b: my17.b || "dog", v: my17.v || "", c: my17.c || "" }; }
  function full25() { var m = mine17(); m.v = m.v || "moon"; m.c = m.c || "pizza"; return m; }
  function own25(k, x) { return D.OWN[k].filter(function (q) { return q[0] === x; })[0][1]; }
  function place25(v) { return v === "moon" ? moon25() : v === "zoo" ? zoo25({ lion: 1 }) : v === "beach" ? scene20("beach") : v === "park" ? scene20("park") : ball25(); }
  function in25(m, k) { // k: go | eat | coat
    if (k === "go") return place25(m.v) + at25(m.v === "zoo" ? 204 : 270, go25(m.w, { still: 1 }), 1.3) + at25(m.v === "zoo" ? 96 : 150, go25(m.b, { still: 1 }), 1.2);
    if (k === "eat") return ball25() + at25(300, big25(m.c), 1.35) + at25(120, '<g class="mun25">' + who22(m.w)("out", "o") + "</g>", 1.4) + '<g transform="translate(480 298) scale(-1.3 1.3)"><g class="mun25">' + who22(m.b)("out", "o") + "</g></g>";
    return place25(m.v) + at25(300, coat25(m.w, m.b, {}), 1.3);
  }
  function photo17(id, m) { return photo25(id, m.c ? in25(m, "eat") : m.v ? in25(m, "go") : in25(m), "", 520); }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], O = D.OWN[K[0]], chosen = false; bag.push(i); gtitle.innerHTML = "<b>⭐ Two in a coat</b><span>两人一件大衣</span>";
    function art(v) { var q = K[0]; return q === "w" || q === "b" ? gAt(0, 26, 0.68, who22(v)("wave", "")) : q === "v" ? '<svg x="-48" y="-56" width="96" height="84" viewBox="' + { moon: "0 60 300 262", zoo: "0 60 300 262", beach: "0 60 300 262", park: "60 60 300 262" }[v] + '">' + place25(v) + "</svg>" : gAt(0, 24, 0.58, big25(v)); }
    function draw() {
      var m = mine17(), g = { w: m.w, b: m.b, v: i > 1 ? m.v : "", c: i > 2 ? m.c : "" };
      world('<rect width="600" height="330" fill="#DDF1FF"/><g transform="translate(180 168) scale(.62)">' + photo17("mp", g) + "</g>" + O.map(function (q, j) { var on = my17[K[0]] === q[0] && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (422 + (j % 2) * 118) + " " + (88 + Math.floor(j / 2) * 146) + ')"><rect x="-56" y="-64" width="112" height="130" rx="13" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(q[0]) + tt9(q[2], 0, 53, q[2].length > 12 ? 14.5 : 18, K19, 800) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = O[+e.getAttribute("data-i")][0]; chosen = true; draw(); SFX.chime(); sparkle(180, 200, true); if (i === 2) say("oa_" + my17.v); if (i === 3) say("ob_" + my17.c); if (!$("nextq")) nextBtn(cb, i === 3 ? "Open the coat ▶ <small>打开大衣</small>" : "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[1] + "<small>" + K[2] + '</small></div><div class="note" id="note">⭐ ' + bag.length + " / 4</div></div>"; say("bag" + i);
  }
  function show25(done) {
    run++; var my = run, k, m = full25(), n = 0, busy = false; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>⭐ Two in a coat</b><span>两人一件大衣</span>";
    world(ball25() + '<g id="cw" class="drag6"><rect x="190" y="50" width="220" height="260" fill="#fff" fill-opacity="0"/>' + at25(300, coat25(m.w, m.b, {}), 1.35) + '</g><g id="out"></g><g id="sgn"></g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task">Pull the coat <b>open</b>!<small>把大衣拉开！点一下，或者往旁边拖！</small></div><div class="note" id="note"></div></div>';
    function line(t, j) { return sent20(t, 300, 32, 32); }
    function open() {
      if (my !== run || locked() || busy || n) return; busy = true; n = 1; try { player.pause(); } catch (e) {} SFX.whoosh(); $("cw").style.transform = ""; $("cw").innerHTML = at25(300, coat25(m.w, m.b, { open: 1 }), 1.35); SFX.cheer(); confetti(30); sparkle(300, 170, true); $("sgn").innerHTML = line([["We", ""], ["had", "past"], ["one coat!", ""]]);
      say("mov2", function () { if (my !== run) return; n = 2; SFX.whoosh(); $("out").innerHTML = '<g class="pop23">' + in25(m, "go") + "</g>"; $("sgn").innerHTML = line([["We", ""], ["went", "past"], [own25("v", m.v) + "!", ""]]);
        say("oa_" + m.v, function () { later(function () { if (my !== run) return; n = 3; SFX.whoosh(); $("out").innerHTML = '<g class="pop23">' + in25(m, "eat") + "</g>"; $("sgn").innerHTML = line([["We", ""], ["ate", "past"], [own25("c", m.c) + "!", ""]]); say("ob_" + m.c); confetti(20); nextBtn(function () { song25(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }, T(900)); }); });
    }
    drag12("cw", function () { return [0, 0]; }, function () { return my === run && !locked() && !busy; }, open, open, function (x) { $("cw").style.transform = "translate(" + Math.max(-50, Math.min(50, x)) + "px,0px)"; });
    window.__p = function () { return { can: my === run && !busy, n: n, S: [300, 190], m: m }; }; SFX.cheer(); say("mov");
  }
  /* the party waltz: song_mask.mp3 (our own words and tune), three beats in a bar, .36 s a beat, six beats before the first word. It plays through to the end */
  var LY25 = [
    [-1, "We went", "to a party,", function () { return ball25() + at25(130, go25("bear", { still: 1 }), 1.2) + at25(260, go25("Kim", { still: 1 }), 1.2) + at25(390, go25("cat", { still: 1 }), 1.2) + at25(510, go25("dog", { still: 1 }), 1.2); }],
    [5, "we had", "a ball,", function (u) { return ball25() + ["bear", "Kim", "duck", "Ben"].map(function (w) { return dance25(w); }).map(function (h, i) { return at25(90 + i * 140, h, 1.3); }).join(""); }],
    [11, "we made", "a cake,", function () { return scene20("kitchen") + at25(290, mak25("Mia", "cake")); }],
    [16, "and we ate", "it all!", function () { return scene20("kitchen") + at25(140, eat25("lion", "cake"), 1.3) + at25(300, eat25("Mia", "cake"), 1.3) + at25(460, eat25("frog", "cake"), 1.3); }],
    [23, "We took", "a photo,", function () { return studio25() + at25(350, pho25("monkey", "bear"), 1.35); }],
    [29, "we saw", "the moon,", function () { return scene20("garden", { night: 1 }) + at25(330, scope25("cat"), 1.35); }],
    [35, "we did", "a dance,", function () { return ball25() + ["frog", "lion", "Mia", "bunny"].map(function (w, i) { return at25(90 + i * 140, dance25(w), i === 3 ? 1.05 : 1.3); }).join(""); }],
    [41, "and said,", "“See you soon!”", function () { return ball25() + at25(130, who22("bear")("wave", ""), 1.3) + at25(290, say25("Kim", "See you soon!"), 1.3) + at25(470, who22("duck")("wave", ""), 1.4); }]];
  function song25(done) {
    run++; var my = run, open = false, cur = -9, WH = "🎵 had a ball = 玩得很开心";
    gtitle.innerHTML = "<b>🎵 The party song</b><span>派对之歌</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + LY25[0][3]() + '</g></g><g id="sgn"></g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing and dance!</b> Tap when you hear a past tense verb!<small>一起唱，一起跳！听到过去式，就点一下！</small></div><div class="note" id="note">' + WH + "</div></div>";
    nextBtn(function () { player.pause(); player.ontimeupdate = null; playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = -1, i; for (i = 0; i < 8; i++) if (b >= LY25[i][0] - 0.15) q = i; if (q === cur) return; cur = q; if (q < 0) { $("sgn").innerHTML = sent20([["🎵", ""]], 300, 36, 34); return; }
      var L = LY25[q], w = L[1].split(" "), v = w.pop().replace(",", ""), c = /,$/.test(L[1]) ? "," : ""; $("bg").innerHTML = '<g class="pop23">' + L[3]() + "</g>"; $("sgn").innerHTML = sent20([[w.join(" "), ""], [v + c, "past"], [L[2], ""]], 300, 36, 36);
    }
    function frame() { if (my !== run) return; var t = FAST ? 0 : player.currentTime || 0, b = t / 0.36 - 6; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = -9; say("song_mask", function () { if (my !== run) return; open = true; SFX.cheer(); confetti(40); $("bg").innerHTML = ball25() + ["lion", "Kim", "frog", "bear", "duck", "Ben"].map(function (w, i) { return at25(55 + i * 98, dance25(w), 1.15); }).join(""); $("sgn").innerHTML = sent20([["What a party!", ""]], 300, 36, 36); note("👏 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.chime(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (w, b, v, c) { my17 = { w: w, b: b, v: v, c: c }; show25(function () { __lefTest.startGame(3, 5); }); };
