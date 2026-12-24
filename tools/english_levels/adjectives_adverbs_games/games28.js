  /* ===================== Who Is Behind the Wall?: adjectives and adverbs ===================== */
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

  D28.plain = ["#4FA3F0", "#1D4F8F", "#FFFFFF"]; D20.adj = D28.adj; D20.adv = D28.adv; D20.noun = D28.noun; D20.verb = D28.verb;
  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function can28(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  function at28(x, h, s, y) { return gAt(x, y || 298, s || 1, h); }
  function in28(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  // a label right under a word: What kind? / How?
  function lab28q(x, y, k) { var c = D28[k], t = k === "adj" ? "What kind?" : "How?"; return '<g class="pop28">' + gAt(x, y, 1, '<rect x="' + -(wd20(t, 21) / 2 + 9) + '" y="-15" width="' + (wd20(t, 21) + 18) + '" height="30" rx="8" fill="' + c[0] + '"' + s19(c[1], 3) + "/>" + tt9(t, 0, 7, 21, k === "adj" ? "#3A1A00" : "#fff", 800)) + "</g>"; }
  // a drum beat, a horn, a whisper: what the ear hears
  function hear28(k) { if (k === "loud") { SFX.boom19(); later(SFX.boom19, T(260)); later(SFX.boom19, T(520)); } else if (k === "quick") { SFX.whoosh(); later(SFX.whoosh, T(260)); later(SFX.whoosh, T(520)); } else if (k === "slow") { SFX.hic(); later(SFX.hic, T(900)); } else SFX.pop(); }
  function boom28(x, y, s) { return gAt(x, y, s || 1, '<g class="twk28"><path d="M0 -30 L8 -12 L27 -19 L16 0 L30 14 L9 13 L4 32 L-7 15 L-27 22 L-17 4 L-32 -8 L-12 -11Z" fill="#FFD84D"' + s19("#D6321E", 4) + "/></g>"); }
  // k: an adjective or an adverb; the way a thing moves
  function way28(k, h) { return '<g class="wy28 ' + { loud: "lo", quiet: "qt", quick: "qk", slow: "sl" }[k.replace(/ly$/, "")] + '">' + h + "</g>"; }

  /* ================= game 1: Shake the Box ================= */
  function shop28() { var h = '<rect width="600" height="330" fill="#E6F4E4"/>', i; for (i = 0; i < 15; i++) h += '<path d="M' + (20 + i * 40) + ' 0 V244"' + s19("#D6EBD2", 8) + "/>"; return h + '<rect y="244" width="600" height="86" fill="#D9A25F"/><path d="M0 244 H600"' + s19("#8A4B0C", 5) + '/><rect x="176" y="222" width="416" height="16" rx="5" fill="#C98A45"' + s19("#5A3410", 4) + '/><path d="M200 238 V296 M568 238 V296"' + s19("#5A3410", 12) + "/>"; }
  function cust28(w, a, f) { return w === "dog" || w === "bear" || w === "Kim" || w === "Ben" ? who22(w)(a || "", f || "") : ""; }
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, S = { busy: true, seen: [0, 0, 0] }, missed = false, O = shuffle([0, 1, 2]), X = [246, 384, 522], Y = 222, KD = it.opts;
    function kind(i) { return KD[O[i]]; }
    world(shop28() + '<g id="cu">' + at28(82, cust28(it.who, ""), 1.28) + '</g><g id="sn">' + sent20([["I want a", ""], [it.a, "adj"], ["toy.", ""]], 300, 34, 34) + "</g>" + O.map(function (j, i) { return '<g id="bx' + i + '" class="mv drag6" style="transform:translate(' + X[i] + "px," + Y + 'px)">' + gAt(0, -44, 1, hit20(124, 128)) + '<g id="bi' + i + '">' + box28("bb" + i, i) + '</g><g id="be' + i + '"></g></g><g id="gv' + i + '" class="tapc" style="display:none" transform="translate(' + X[i] + ' 278)">' + hit20(118, 56) + '<rect x="-50" y="-21" width="100" height="42" rx="13" fill="#1F9E5A"' + s19("#0F5E33", 4) + "/>" + tt9("Give", 0, 9, 26, "#fff", 800) + "</g>"; }).join("") + '<g id="out"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = taskHTML(it.why + " <b>I want a " + it.a + " toy.</b>", "先点箱子摇一摇，看看它怎样动，再按 Give 送给客人！", listen17());
    function can() { return can28(my, S); }
    function ask() { say(it.p); }
    function shake(i) {
      if (!can()) return; S.busy = true; try { player.pause(); } catch (e) {} var k = kind(i); in28("bi" + i, way28(k, box28("bb" + i, i))); in28("be" + i, k === "loud" ? boom28(-62, -78, 0.8) + boom28(64, -84, 0.9) : k === "quiet" ? note19(46, -100, "#8FA4C4", 0.5) : k === "quick" ? '<g class="spd28"><path d="M-92 -56 H-66 M-98 -36 H-66 M-88 -16 H-66 M92 -56 H66 M98 -36 H66 M88 -16 H66"' + s19("#E5533D", 6) + "/></g>" : ""); hear28(k); S.seen[i] = 1;
      later(function () { if (my !== run) return; in28("bi" + i, box28("bb" + i, i)); in28("be" + i, ""); $("gv" + i).style.display = ""; S.busy = false; }, T(k === "slow" ? 2200 : 1300));
    }
    function give(i) {
      if (!can()) return; if (!S.seen[i]) return shake(i); S.busy = true; try { player.pause(); } catch (e) {} var j = O[i], k = kind(i); X.forEach(function (_, q) { $("gv" + q).style.display = "none"; }); SFX.whoosh(); moveTo("bx" + i, 184, 296, 1, T(700));
      later(function () {
        if (my !== run) return; SFX.pop(); hear28(k); in28("bi" + i, way28(k, gAt(0, 0, 1.12, toy28(it.T[j])))); in28("be" + i, k === "loud" ? boom28(66, -84, 0.8) : k === "quiet" ? note19(52, -84, "#8FA4C4", 0.5) : "");
        if (j === 0) {
          S.over = true; in28("cu", '<g class="jmp19">' + at28(82, cust28(it.who, "up"), 1.28) + "</g>"); SFX.tune(); sparkle(130, 150, true); win17(it, "ok1"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rc("bx-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, up1(it.a) + " tells what kind of toy.")); $("fx").insertAdjacentHTML("beforebegin", lab28q(338, 78, "adj")); sayAll(["ok1", it.v]); nextBtn(function () { playG1(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); in28("cu", '<g class="shake12">' + at28(82, cust28(it.who, "up", "o"), 1.28) + "</g>"); var N = it.x[j - 1]; bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; in28("cu", at28(82, cust28(it.who, ""), 1.28)); in28("bi" + i, box28("bb" + i, i)); in28("be" + i, ""); moveTo("bx" + i, X[i], Y, 1, T(600)); later(function () { if (my !== run) return; X.forEach(function (_, q) { if (S.seen[q]) $("gv" + q).style.display = ""; }); S.busy = false; ask(); }, T(640)); });
      }, T(740));
    }
    O.forEach(function (_, i) { drag12("bx" + i, function () { return [X[i], Y]; }, can, function () { moveTo("bx" + i, X[i], Y, 1, 60); shake(i); }, function (x, y) { if (x < 190 && S.seen[i]) give(i); else { moveTo("bx" + i, X[i], Y, 1, T(200)); shake(i); } }); $("gv" + i).addEventListener("click", function () { give(i); }); });
    hear17(can, ask); window.__a = function () { return { can: can(), O: O, X: X, Y: Y - 40, G: 278, seen: S.seen, S: [110, 230], over: S.over, p: it.p }; };
    sayAll((first ? ["i1"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 2: Mo's Busy Day ================= */
  var RM28 = {
    baby: { bg: function () { return nursery28({ night: 1 }); }, at: 70 }, bus: { bg: busstop28, at: 60 }, soup: { bg: kitchen28, at: 190 }, game: { bg: pitch28, at: 90 }
  };
  function mover28(id, x, y, s, h) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g transform="scale(' + s + ')" id="' + id + 'i">' + h + "</g></g>"; }
  function go28(id, x, y, ms) { var e = $(id); if (!e) return; e.style.transition = "transform " + T(ms) + "ms linear"; e.style.transform = "translate(" + x + "px," + y + "px)"; }
  function scene28(it) {
    var k = it.id; if (k === "baby") return RM28.baby.bg() + '<g id="by">' + at28(330, baby28("sleep"), 1.3, 272) + "</g>" + mover28("mo", 70, 312, 1.15, mo28({ still: 1 }));
    if (k === "bus") return RM28.bus.bg() + mover28("bus", 460, 316, 1.4, bus22()) + mover28("mo", 60, 268, 1.1, mo28({ still: 1 }));
    if (k === "soup") return RM28.soup.bg() + '<g id="tb">' + at28(500, table25(130), 1.15) + '</g><g id="sp"></g>' + mover28("mo", 200, 300, 1.25, mo28({ still: 1, soup: 1 }));
    return RM28.game.bg() + mover28("bl", 420, 290, 1, ball19(15)) + mover28("bn", 370, 302, 1, who22("Ben")("", "")) + mover28("mo", 90, 312, 1.35, mo28({ still: 1 })) + '<g id="sp"></g>';
  }
  function act28(it, j) { // Mo does it exactly the way the child chose
    var k = it.id, a = it.O[j], ok = j === 0; function set(o) { in28("moi", mo28(o)); }
    function stamp(n, x, y, dx) { for (var i = 0; i < n; i++) (function (i) { later(function () { SFX.boom19(); add('<g class="pop28">' + boom28(x + i * dx, y, 0.6) + "</g>"); }, T(200 + i * 420)); })(i); }
    if (k === "baby") {
      if (ok) { set({ tip: 1 }); go28("mo", 540, 312, 3600); return 3700; }
      if (j === 1) { in28("moi", '<g class="stp28">' + mo28({}) + "</g>"); go28("mo", 230, 312, 1700); stamp(4, 90, 322, 42); } else { set({ run: 1 }); go28("mo", 206, 312, 480); later(function () { set({ still: 1, face: "o" }); SFX.boom19(); kick6("by", "shake12", T(500)); add(boom28(246, 210, 0.9)); }, T(500)); }
      later(function () { in28("by", at28(330, baby28("cry"), 1.3, 272)); SFX.boing(); }, T(j === 1 ? 1500 : 700)); return j === 1 ? 2400 : 1500;
    }
    if (k === "bus") {
      if (ok) { set({ run: 1 }); go28("mo", 372, 268, 1100); later(function () { in28("moi", ""); SFX.pop(); in28("busi", bus22() + '<svg x="2" y="-68" width="28" height="24" viewBox="0 0 28 24">' + gAt(10, 34, 0.42, mo28({ still: 1 })) + "</svg>"); }, T(1200)); later(function () { SFX.whir(); go28("bus", 800, 316, 1700); }, T(1900)); return 3000; }
      set(a === "slowly" ? { tip: 0 } : { tip: 1 }); go28("mo", a === "slowly" ? 150 : 190, 268, 2200); later(function () { SFX.whir(); go28("bus", 800, 316, 1200); }, T(700)); later(function () { set({ still: 1, face: "o" }); }, T(2200)); return 2500;
    }
    if (k === "soup") {
      if (ok) { set({ soup: 1, tip: 0 }); each(document.querySelectorAll("#moi .lg21"), function (e) { e.classList.add("slw28"); }); go28("mo", 402, 300, 3400); later(function () { set({ still: 1 }); in28("tb", at28(500, table25(130) + gAt(-20, -52, 0.78, soup19(1)), 1.15)); SFX.pop(); }, T(3500)); return 3800; }
      if (j === 1) { set({ soup: 1, run: 1 }); go28("mo", 330, 300, 600); } else { in28("moi", '<g class="stp28">' + mo28({ soup: 1 }) + "</g>"); go28("mo", 330, 300, 1400); stamp(3, 210, 312, 44); }
      later(function () { set({ still: 1, face: "o" }); SFX.splash ? SFX.splash() : SFX.pop(); in28("sp", '<g class="pop28">' + gAt(400, 306, 1, '<path d="M-62 0 q12 -14 38 -8 q24 -14 48 0 q34 0 24 13 q-50 13 -98 4 q-18 -2 -12 -9Z" fill="#F5A623"' + s19("#A8600A", 3) + "/>" + gAt(58, -4, 0.6, '<g transform="rotate(118)">' + soup19(0) + "</g>")) + "</g>"); }, T(j === 1 ? 640 : 1450)); return j === 1 ? 1500 : 2300;
    }
    var big = ok ? 38 : j === 1 ? 15 : 26, t = ok ? "Go, team, go!" : j === 1 ? "go, team, go" : "Go … team …"; set({ still: 1, face: "o" }); in28("moi", (ok ? '<g class="jmp19">' : "<g>") + mo28({ still: 1, face: "o" }) + "</g>");
    in28("sp", '<g class="pop28"><rect x="' + (222 - wd20(t, big) / 2 - 14) + '" y="' + (156 - big) + '" width="' + (wd20(t, big) + 28) + '" height="' + big * 1.7 + '" rx="13" fill="#fff"' + s19(ok ? "#E5533D" : "#7E93B8", ok ? 6 : 3) + "/>" + tt9(t, 222, 156, big, K19, 800) + "</g>");
    if (ok) { SFX.cheer(); later(function () { in28("bni", who22("Ben")("up", "")); SFX.whoosh(); go28("bl", 540, 220, 500); }, T(1300)); later(function () { SFX.cheer(); confetti(30); }, T(1850)); return 2600; }
    if (j === 1) { SFX.pop(); later(function () { in28("bni", who22("Ben")("", "o") + tt9("?", 40, -110, 42, "#D6321E", 800)); }, T(900)); return 2000; }
    SFX.hic(); later(function () { SFX.ding(); add('<g class="pop28">' + gAt(400, 168, 1, '<rect x="-104" y="-27" width="208" height="54" rx="10" fill="#2A3350"' + s19("#fff", 5) + "/>" + tt9("GAME OVER", 0, 11, 31, "#FFD84D", 800)) + "</g>"); }, T(1400)); return 2200;
  }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, S = { busy: true }, missed = false, O = shuffle([0, 1, 2]), X = [116, 300, 484], Y = 88;
    function sen(a) { var i = it.pre.lastIndexOf(" "); return sent20([[it.pre.slice(0, i), ""], [it.pre.slice(i + 1), "verb"], a ? [a, "adv"] : ["", "gap"], [".", ""]], 300, 32, 32); }
    function chips() { return O.map(function (j, i) { return chip20("cp" + i, it.O[j], X[i], Y, 30, 150); }).join(""); }
    function wire() { O.forEach(function (_, i) { drag12("cp" + i, function () { return [X[i], Y]; }, can, function () { pick(i); }, function (x, y) { if (y < 62 || y > 150) pick(i); else moveTo("cp" + i, X[i], Y, 1, T(240)); }); }); }
    function draw() { world('<g id="sc">' + scene28(it) + '</g><g id="sn">' + sen() + "</g>" + chips() + '<g id="out"></g><g id="fx" pointer-events="none"></g>'); wire(); }
    draw(); panel.innerHTML = taskHTML("<b>" + it.why + "</b> How? Choose the adverb!", it.zh, listen17());
    function can() { return can28(my, S); }
    function ask() { say(it.p); }
    function pick(i) {
      S.busy = true; if ($("note")) $("note").innerHTML = ""; try { player.pause(); } catch (e) {} var j = O[i]; SFX.whoosh(); moveTo("cp" + i, 340, 34, 0.7, T(360));
      later(function () {
        if (my !== run) return; O.forEach(function (_, q) { $("cp" + q).style.display = "none"; }); in28("sn", sen(it.O[j])); var ms = act28(it, j);
        if (j === 0) { S.over = true; later(function () { if (my !== run) return; SFX.tune(); win17(it, "ok2"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rc("mo-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, up1(it.ans) + " tells how Mo " + it.pre.split(" ").pop() + ".")); sayAll(["ok2", it.v]); nextBtn(function () { playG2(r + 1, done); }); }, T(ms)); return; }
        missed = true; var N = it.x[j - 1]; later(function () { if (my !== run) return; bad(N[1], N[2]); say(N[0], function () { if (my !== run) return; draw(); S.busy = false; ask(); }); }, T(ms));
      }, T(400));
    }
    hear17(can, ask); window.__b = function () { return { can: can(), O: O, X: X, Y: Y, S: [300, 220], over: S.over, p: it.p }; };
    sayAll((first ? ["i2"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 3: Word Frisbee ================= */
  function dnc28(w, a, b) { // dancer w, adjective a ("" plain), adverb b ("" just dances)
    var h = dancer28(w, a, b ? "up" : ""), k = (b || "").replace(/ly$/, ""), top = w === "robot" ? -140 : -118;
    return (b ? '<g class="wy28 d' + { loud: "lo", quiet: "qt", quick: "qk", slow: "sl" }[k] + '">' + h + "</g>" : '<g class="dnc19">' + h + "</g>") + (k === "loud" ? note19(-58, top + 20, "#E5533D", 1.5) + note19(60, top, "#8C5BD9", 1.7) + boom28(-52, -4, 0.6) + boom28(54, -4, 0.6) : k === "quiet" ? note19(-46, top + 26, "#A6B4CC", 0.55) + note19(46, top + 16, "#A6B4CC", 0.5) : k === "quick" ? '<g class="spd28"><path d="M-84 -70 H-62 M-90 -46 H-62 M84 -70 H62 M90 -46 H62"' + s19("#E5533D", 5) + "/></g>" : k === "slow" ? '<path d="M-70 -30 q-10 -30 6 -56 M70 -30 q10 -30 -6 -56" fill="none"' + s19("#8FA4C4", 4) + "/>" : "");
  }
  function hero28(it, st) { // st.adj, st.adv: words that are already in place
    var k = { slowly: 9, quickly: 1.7 }[st.adv] || 4.6, trv = function (h, s) { return '<g class="trv28" style="animation-duration:' + k + 's;animation-delay:-' + (k * 0.3).toFixed(2) + 's"><g transform="translate(0 262) scale(' + s + ')">' + h + "</g></g>"; };
    if (it.V === "walks") return trv(turt28({ go: st.adv === "slowly" ? "slow" : "mid", cape: st.adj === "brave" }), 1.35);
    if (it.V === "runs") return trv(side21("Ben", { run: 1 }), 1.2);
    if (it.V === "jumps") return gAt(300, 262, 1.15, '<g class="jmp19">' + dancer28("dog", st.adj, "up") + "</g>");
    if (it.V === "sings") return gAt(300, 262, 1.22, '<g class="' + (st.adv ? "sng19" : "") + '">' + who22("bear")(st.adv ? "up" : "", "o") + "</g>" + (st.adv ? note19(-62, -90, "#E5533D", 1.7) + note19(66, -104, "#8C5BD9", 1.9) + note19(80, -40, "#2F6FD6", 1.5) + boom28(-66, -30, 0.6) : note19(48, -100, "#5B6B86", 0.8)));
    return gAt(300, 262, it.w === "bear" ? 1.2 : 1, dnc28(it.w, st.adj, st.adv));
  }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, S = { busy: true }, st = {}, f = 0, missed = false, W = it.s.replace(".", "").split(" "), fs = 34, gp = 16, pd = 18, TX = {}, FX = 300, FY = 290;
    function tot() { return W.reduce(function (a, w) { return a + wd20(w, fs) + pd; }, 0) + gp * (W.length - 1) + 14; } while (tot() > 572) fs -= 1;
    function line() {
      var x = 300 - tot() / 2, now = it.F[f], h = '<rect x="' + (x - 12) + '" y="8" width="' + (tot() + 24) + '" height="62" rx="16" fill="#fff"' + s19("#43208A", 5) + "/>";
      W.forEach(function (w) { var ww = wd20(w, fs) + pd, cx = x + ww / 2, k = w === it.N ? "N" : w === it.V ? "V" : "", F = it.F.filter(function (q) { return q.w === w; })[0], c = F && st[F.t === "n" ? "adj" : "adv"] ? D28[F.t === "n" ? "adj" : "adv"] : (k === "N" && st.adj) ? D28.noun : (k === "V" && st.adv) ? D28.verb : null; if (k) TX[k] = cx; if (F) TX[w] = cx; h += '<g id="wd' + (k || (F ? "f" : "x")) + '" ' + (k ? 'class="tapc"' : "") + ">" + (c || k || F ? '<rect x="' + (cx - ww / 2) + '" y="17" width="' + ww + '" height="44" rx="10" fill="' + (c ? c[2] : k ? "#EAF1FF" : now && now.w === w ? "#E3E6EE" : "#fff") + '"' + s19(c ? c[1] : k ? "#2F6FD6" : now && now.w === w ? "#7E8699" : "#fff", 3.500) + "/>" : "") + tt9(w, cx, 39 + fs * 0.36, fs, c ? c[1] : K19, 800) + (k ? '<rect x="' + (cx - ww / 2 - 5) + '" y="4" width="' + (ww + 10) + '" height="74" fill="#fff" fill-opacity="0"/>' : "") + "</g>"; x += ww + gp; }); h += tt9(".", x - gp + 5, 39 + fs * 0.36, fs, K19, 800);
      return h + (st.adj ? lab28q(TX[it.F[0].w], 90, "adj") : "") + (st.adv ? lab28q(TX[it.F[it.F.length - 1].w], 90, "adv") : "");
    }
    function pic() { var all = f >= it.F.length, sc = scene20("park"), h = hero28(it, st); return (all ? sc : grey28(sc)) + (f ? h : grey28(h)); }
    function draw() {
      world('<g id="pc">' + pic() + '</g><g id="ln">' + line() + "</g>" + (f < it.F.length ? '<g id="fb" class="mv drag6" style="transform:translate(' + FX + "px," + FY + 'px)"><g id="fbi">' + fris28(it.F[f].w, "plain") + "</g></g>" : "") + '<g id="out"></g><g id="fx" pointer-events="none"></g>');
      if (f < it.F.length) { drag12("fb", function () { return [FX, FY]; }, can, function () { kick6("fbi", "shake12", T(300)); SFX.pop(); }, function (x, y) { if (y < 130) hit(Math.abs(x - TX.N) <= Math.abs(x - TX.V) ? "N" : "V"); else moveTo("fb", FX, FY, 1, T(260)); }); ["N", "V"].forEach(function (k) { $("wd" + k).addEventListener("click", function () { hit(k); }); }); }
    }
    function can() { return can28(my, S); }
    function ask() { sayAll([it.p, it.F[f].p]); }
    function task() { panel.innerHTML = taskHTML("Which word does <b>" + it.F[f].w + "</b> describe? Throw it there!", it.F[f].w + " 描述哪个词？点那个词，或者把飞盘拖过去！", listen17()); hear17(can, ask); }
    function hit(k) {
      if (!can()) return; S.busy = true; try { player.pause(); } catch (e) {} var F = it.F[f], ok = (F.t === "n") === (k === "N"); SFX.whoosh(); $("fbi").setAttribute("class", "spf28"); moveTo("fb", TX[k], 46, 0.8, T(560));
      later(function () {
        if (my !== run) return;
        if (ok) {
          st[F.t === "n" ? "adj" : "adv"] = F.w; f++; var end = f >= it.F.length, nt = $("note"); SFX.tune(); draw(); sparkle(300, 180, true); mark(!missed, rc("fr-" + F.id, it.tag, F.q, shuffle(F.opts.slice()), F.ans, up1(F.w) + (F.t === "n" ? " is an adjective. It describes the noun " : " is an adverb. It describes the action ") + F.ans + ".")); missed = false;
          if (end) { S.over = true; var G = D.GEN.ok3; good(G[1], G[2] + " " + F.vz); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; SFX.cheer(); confetti(20); sayAll(["ok3", F.v, it.p]); nextBtn(function () { playG3(r + 1, done); }); }
          else { good(D.GEN.ok3[1], F.vz); sayAll(["ok3", F.v], function () { if (my !== run) return; task(); S.busy = false; ask(); }); } return;
        }
        missed = true; SFX.boing(); $("fbi").setAttribute("class", ""); moveTo("fb", FX, FY, 1, T(700)); kick6("wd" + k, "shake12", T(500)); bad(F.x[1], F.x[2]); say(F.x[0], function () { if (my !== run) return; S.busy = false; ask(); });
      }, T(580));
    }
    draw(); task(); window.__c = function () { return { can: can(), f: f, t: it.F[Math.min(f, it.F.length - 1)].t, N: [TX.N, 40], V: [TX.V, 40], B: [FX, FY], over: S.over, p: it.p }; };
    sayAll((first ? ["i3"] : []).concat([it.p, it.F[0].p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 4: Dance Maker ================= */
  function wish28(P) { return '<rect x="0" y="0" width="0" height="0"/>' + sent20(P, 300, 34, 32); }
  function sp28(x, h, on) { return gAt(x, 300, 1, '<ellipse rx="78" ry="17" fill="' + (on ? "#FFF3B0" : "#1B1440") + '"' + s19("#FFD84D", 4) + "/>") + gAt(x, 298, 1.18, h); }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length); if (R4[r].id === "free") return free28(r, done);
    var it = R4[r], my = run, S = { busy: true }, st = 0, m1 = false, m2 = false, OA = shuffle([0, 1, 2]), OB = shuffle([0, 1, 2]), X = [106, 300, 494];
    function wish(all) { return sent20([["A", ""], [it.a, st || all ? "adj" : "", ], [it.w, ""], ["dances", ""], [it.b + "!", all ? "adv" : ""]], 300, 34, 32); }
    function draw() {
      world(disco28() + '<g id="sn">' + wish() + "</g>" + X.map(function (x, i) { return '<g id="dn' + i + '" class="tapc" data-i="' + i + '">' + sp28(x, st ? dnc28(it.w, it.a, it.B[OB[i]]) : dancer28(it.w, it.A[OA[i]])) + '<rect x="' + (x - 88) + '" y="112" width="176" height="212" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="out"></g><g id="fx" pointer-events="none"></g>');
      X.forEach(function (_, i) { $("dn" + i).addEventListener("click", function () { pick(i); }); });
    }
    function can() { return can28(my, S); }
    function ask() { say(it.p); }
    function task() { panel.innerHTML = taskHTML(st ? "Now tap the right <b>dance</b>!" : "Read the wish! Tap the right <b>dancer</b>!", st ? "观众想看哪一种舞步？点一点！" : "观众想看哪个舞者？点一点！", listen17()); hear17(can, ask); }
    function pick(i) {
      if (!can()) return; S.busy = true; try { player.pause(); } catch (e) {} var j = (st ? OB : OA)[i], N;
      if (j === 0) {
        SFX.tune(); sparkle(X[i], 180, true);
        if (!st) { mark(!m1, rc("dk-" + it.id, "a", "A ___ " + it.w + " dances " + it.b + "!  (What kind of " + it.w + "?)", shuffle([it.a, it.b, it.w]), it.a, up1(it.a) + " tells what kind of " + it.w + ".")); X.forEach(function (_, q) { if (q !== i) $("dn" + q).style.display = "none"; }); say("okd", function () { if (my !== run) return; st = 1; draw(); task(); S.busy = false; ask(); }); return; }
        S.over = true; later(function () { if (my !== run) return; world(disco28() + at28(300, dnc28(it.w, it.a, it.b), 1.62) + at28(84, dnc28(it.w === "dog" ? "Kim" : "dog", "", it.b), 0.95) + at28(516, dnc28(it.w === "bunny" ? "bear" : "bunny", "", it.b), 0.95) + wish(1) + '<g id="fx"></g>'); SFX.cheer(); confetti(24); }, T(500));
        win17(it, "ok4"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!m2, rc("dh-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, up1(it.b) + " tells how the " + it.w + " dances.")); sayAll(["ok4", it.p]); nextBtn(function () { playG4(r + 1, done); }); return;
      }
      if (st) m2 = true; else m1 = true; SFX.boing(); kick6("dn" + i, "shake12", T(600)); N = (st ? it.xb : it.xa)[j - 1]; bad(N[1], N[2]); say(N[0], function () { if (my !== run) return; S.busy = false; ask(); });
    }
    draw(); task(); window.__d = function () { return { can: can(), st: st, O: st ? OB : OA, X: X, Y: 230, over: S.over, p: it.p }; };
    sayAll((first ? ["i4"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }
  // the last dance: the child chooses both words, then finds the word that tells how
  function free28(r, done) {
    var my = run, S = { busy: true }, st = 0, w = FREE28.w, A = D.FREE.a, B = D.FREE.b, m = {}, missed = false, X = [84, 228, 372, 516], TX = [];
    function sen() { return sent20([["A", ""], m.a ? [m.a, ""] : ["", "gap"], [w, ""], ["dances", ""], m.b ? [m.b, ""] : ["", "gap"], [".", ""]].slice(0, 6), 300, 34, 32); }
    function line(all) { var W = ["A", m.a, w, "dances", m.b + "."], fs = 32, gp = 14, tot = W.reduce(function (a, q) { return a + wd20(q, fs) + 14; }, 0) + gp * 4, x = 300 - tot / 2, h = '<rect x="' + (x - 14) + '" y="6" width="' + (tot + 28) + '" height="62" rx="16" fill="#fff"' + s19("#43208A", 5) + "/>"; TX = []; W.forEach(function (q, i) { var ww = wd20(q, fs) + 14, cx = x + ww / 2, c = all && i === 4 ? D28.adv : all && i === 1 ? D28.adj : null; TX.push(cx); h += '<g class="tapc" id="tw' + i + '"><rect x="' + (cx - ww / 2) + '" y="15" width="' + ww + '" height="44" rx="10" fill="' + (c ? c[2] : "#EAF1FF") + '"' + s19(c ? c[1] : "#9DB4DD", 3) + "/>" + tt9(q, cx, 48, fs, c ? c[1] : K19, 800) + "</g>"; x += ww + gp; }); return h + (all ? lab28q(TX[1], 90, "adj") + lab28q(TX[4], 90, "adv") : ""); }
    function can() { return can28(my, S); }
    function draw() {
      world(disco28() + '<g id="mn">' + at28(300, m.b ? dnc28(w, m.a, m.b) : dancer28(w, m.a || ""), 1.15, st < 2 ? 252 : 300) + '</g><g id="sn">' + (st < 2 ? sen() : line(st > 2)) + "</g>" + (st < 2 ? (st ? B : A).map(function (t, i) { return chip20("cp" + i, t, X[i], 296, 28, 132); }).join("") : "") + '<g id="fx" pointer-events="none"></g>');
      if (st < 2) (st ? B : A).forEach(function (t, i) { $("cp" + i).addEventListener("click", function () { choose(t); }); }); else if (st === 2) TX.forEach(function (_, i) { $("tw" + i).addEventListener("click", function () { tap(i); }); });
    }
    function task() { var G = D.GEN[["free2", "free3", "free4"][st]]; panel.innerHTML = taskHTML(G[1], G[2], listen17()); hear17(can, function () { say(G[0]); }); say(G[0]); S.busy = false; }
    function choose(t) { if (!can()) return; S.busy = true; if (st) m.b = t; else m.a = t; my17.d = [w, m.a, m.b]; SFX.chime(); st++; draw(); sparkle(300, 170, true); say("d_" + t, function () { later(function () { if (my === run) task(); }, T(st === 2 ? 900 : 200)); }); }
    function tap(i) {
      if (!can()) return; if (i === 4) { S.over = true; try { player.pause(); } catch (e) {} st = 3; draw(); SFX.cheer(); confetti(40); var G = D.GEN.ok4; good(G[1], G[2] + " " + m.b + " 是副词，说明怎样跳。"); $("fs").innerHTML = '<b class="fixed">A ' + m.a + " " + w + " dances " + m.b + ".</b>"; mark(!missed, rc("df-" + m.a + "-" + m.b, "d", "A " + m.a + " " + w + " dances " + m.b + ".  Which word tells how?", shuffle([m.a, w, m.b]), m.b, up1(m.b) + " is an adverb. It tells how.")); say("ok4"); nextBtn(function () { show28(done); }); return; }
      S.busy = true; missed = true; SFX.boing(); kick6("tw" + i, "shake12", T(500)); var N = D.GEN[i === 1 ? "free5" : "free4"]; bad(i === 1 ? N[1] : "Not this word. " + N[1], i === 1 ? N[2] : "不是这个词。" + N[2]); say(N[0], function () { if (my === run) S.busy = false; });
    }
    draw(); panel.innerHTML = taskHTML(D.GEN.free1[1], D.GEN.free1[2], ""); say("free1", function () { if (my === run) task(); }); window.__f = function () { return { can: can(), st: st, X: X, TX: TX, over: S.over, p: "" }; };
  }

  /* ---------- the town gets its colours back: the child chooses ---------- */
  var PICK17 = [["h", "Paint the <b>houses</b>!", "给房子选个颜色！"], ["w", "Paint the <b>water</b>!", "给喷泉的水选个颜色！"], ["f", "Paint the <b>flags</b>!", "给小旗选个颜色！"]];
  function mine17() { return { h: my17.h || "", w: my17.w || "", f: my17.f || "", d: my17.d || null }; }
  function full28() { var m = mine17(); m.h = m.h || "red"; m.w = m.w || "blue"; m.f = m.f || "yellow"; m.d = m.d && m.d[2] ? m.d : ["bunny", "brave", "quickly"]; return m; }
  function photo17(id, m) { m = full28(); return photo25(id, town28({ c: { h: m.h, w: m.w, f: m.f } }) + at28(110, addy28({ arm: "up" }), 1.05) + at28(490, lee28({ arm: "up" }), 1.05) + at28(300, dancer28(m.d[0], m.d[1], "up"), 1.15), "", 520); }
  function pic28(k, v) { var q = CT28[v]; return k === "h" ? '<path d="M-26 34 V-4 H26 V34Z" fill="#FFF3DD"' + s19(q[1], 4) + '/><path d="M-36 -4 L0 -36 L36 -4Z" fill="' + q[0] + '"' + s19(q[1], 4) + '/><rect x="-8" y="10" width="16" height="24" fill="' + q[0] + '"' + s19(q[1]) + "/>" : k === "w" ? '<path d="M0 -36 Q30 0 20 20 Q0 42 -20 20 Q-30 0 0 -36Z" fill="' + q[0] + '"' + s19(q[1], 4) + '/><path d="M-10 14 q2 10 10 12" fill="none"' + s19("#fff", 5) + "/>" : '<path d="M-28 36 V-36"' + s19("#5A3410", 6) + '/><path d="M-26 -34 L34 -14 L-26 8Z" fill="' + q[0] + '"' + s19(q[1], 4) + "/>"; }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], O = D.OWN[K[0]], chosen = false; bag.push(i); gtitle.innerHTML = "<b>⭐ The colors come back!</b><span>颜色回来了</span>";
    function draw() {
      var m = mine17(); world('<rect width="600" height="330" fill="#DDF1FF"/><g transform="translate(180 168) scale(.62)">' + photo25("mp", town28({ plain: 1, c: { h: m.h, w: m.w, f: m.f } }) + at28(300, addy28({ arm: chosen ? "up" : "out" }), 1.35), "", 520) + "</g>" + O.map(function (q, j) { var on = my17[K[0]] === q[0] && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (422 + (j % 2) * 118) + " " + (88 + Math.floor(j / 2) * 146) + ')"><rect x="-56" y="-64" width="112" height="130" rx="13" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + gAt(0, -10, 1, pic28(K[0], q[0])) + tt9(q[1], 0, 55, 22, K19, 800) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = O[+e.getAttribute("data-i")][0]; chosen = true; draw(); SFX.chime(); sparkle(180, 170, true); if (!$("nextq")) nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[1] + "<small>" + K[2] + '</small></div><div class="note" id="note">⭐ ' + bag.length + " / 3</div></div>"; say("bag" + i);
  }
  function par28(L, dur, at) { return L.map(function (q, i) { return '<g class="trv28" style="animation-duration:' + dur + "s;animation-delay:-" + (dur / L.length * i + (at || 0)).toFixed(2) + 's"><g transform="translate(0 300) scale(' + (q[1] || 1) + ')">' + q[0] + "</g></g>"; }).join(""); }
  function show28(done) {
    run++; var my = run, m = full28(), k, busy = false, open = false; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>🎉 The color parade</b><span>彩色大游行</span>"; var C = { h: m.h, w: m.w, f: m.f };
    world('<g id="bg">' + town28({ plain: 1, c: C }) + at28(170, addy28({ arm: "out" }), 1.2) + '</g><g id="ky" class="tapc">' + at28(360, lee28({ still: 1, arm: "up", face: "o" }), 1.6) + '<circle cx="360" cy="112" r="62" fill="none" class="glp21"' + s19("#FFD84D", 6) + "/>" + gAt(360, 190, 1, hit20(200, 230)) + '</g><g id="sgn"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">Turn <b>Lee’s key</b>!<small>点一点 Lee 头上的发条！</small></div><div class="note" id="note"></div></div>'; say("mov");
    $("ky").addEventListener("click", function () {
      if (my !== run || locked() || busy) return; busy = true; try { player.pause(); } catch (e) {} SFX.whir(); SFX.cheer(); confetti(40); $("ky").style.display = "none";
      $("bg").innerHTML = '<g class="pop23">' + town28({ c: C }) + "</g>" + par28([[dnc28(m.d[0], m.d[1], m.d[2]), 1.05], [side21("Ben", {}), 1.05], [turt28({ go: "mid", cape: 1 }), 1.05], [side27("woman", 0, {}), 0.95], [side21("dog", {}), 1.05]], 11, 4.2); $("sgn").innerHTML = sent20([["A", ""], [m.d[1], "adj"], [m.d[0], ""], ["dances", ""], [m.d[2] + "!", "adv"]], 300, 32, 32);
      panel.querySelector(".task").innerHTML = "Here comes <b>your dancer</b>!<small>你的舞者来啦！</small>"; sayAll(["mov2"], function () { if (my !== run) return; open = true; nextBtn(function () { song28(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); });
    });
    window.__p = function () { return { can: my === run && !busy, open: open, S: [360, 150], m: m }; };
  }
  /* the party song: song_plain.mp3 (our own words and tune). It sings the adverbs: loudly, quietly, slowly, quickly. SG28: from beat, seconds a beat */
  var SG28 = [[0, 0.4], [8, 0.42], [16, 0.42], [24, 0.62], [32, 0.3], [40, 0.4]];
  function beat28(t) { var i, b = 0, u = 0; for (i = 0; i < SG28.length; i++) { var n = i + 1 < SG28.length ? SG28[i + 1][0] : 999, d = (n - SG28[i][0]) * SG28[i][1]; if (t < u + d) return SG28[i][0] + (t - u) / SG28[i][1]; u += d; } return b; }
  function row28(L, cl, s) { return L.map(function (w, i) { return at28(300 + (i - (L.length - 1) / 2) * 122, '<g class="' + cl + '" style="animation-delay:-' + i * 0.13 + 's">' + who22(w)("up", "o") + "</g>", s || 1.25); }).join(""); }
  var LY28 = [
    [8, [["We", ""], ["sing", "verb"], ["loudly:", "adv"]], [["La, la, la!", ""]], function () { return disco28() + row28(["Kim", "bear", "dog", "Ben"], "way28", 1.3).replace(/class="way28"/g, 'class="wy28 dlo"') + note19(64, 150, "#FFD84D", 2.2) + note19(300, 130, "#F2558A", 2.4) + note19(540, 150, "#5CC48A", 2.2); }],
    [16, [["We", ""], ["sing", "verb"], ["quietly:", "adv"]], [["la, la, la …", ""]], function () { return nursery28({ night: 1 }) + at28(420, baby28("sleep"), 1.25) + at28(120, '<g class="wy28 dqt">' + who22("bunny")("", "o") + "</g>", 1.1) + at28(236, '<g class="wy28 dqt">' + who22("Kim")("", "o") + "</g>", 1.1) + note19(180, 150, "#A6AAE0", 0.8) + note19(290, 160, "#A6AAE0", 0.7); }],
    [24, [["We", ""], ["march", "verb"], ["slowly,", "adv"]], [["one, two, three!", ""]], function () { return town28({ c: full28() }) + par28([[turt28({ go: "slow", cape: 1 }), 1.15], [side21("Ben", {}), 1.15], [side21("bear", {}), 1.15], [side21("Kim", {}), 1.15]], 15).replace(/class="lg21/g, 'class="slw28 lg21'); }],
    [32, [["We", ""], ["march", "verb"], ["quickly,", "adv"]], [["follow me!", ""]], function () { return town28({ c: full28() }) + par28([[turt28({ go: "quick", cape: 1 }), 1.15], [side21("Ben", { run: 1 }), 1.15], [side21("bear", { run: 1 }), 1.15], [side21("Kim", { run: 1 }), 1.15]], 3.4); }],
    [40, [["What kind?", "adj"], ["How?", "adv"]], [["Now we know!", ""]], function () { return town28({ c: full28() }) + at28(170, addy28({ arm: "up" }), 1.45) + at28(430, lee28({ arm: "up" }), 1.45) + at28(300, '<g class="jmp19">' + dancer28(full28().d[0], full28().d[1], "up") + "</g>", 1.1); }]];
  function song28(done) {
    run++; var my = run, open = false, cur = "";
    gtitle.innerHTML = "<b>🎵 The party song</b><span>派对之歌</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + LY28[0][3]() + '</g></g><g id="sgn"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing and march!</b> Do it loudly, quietly, slowly, quickly!<small>跟着唱，跟着走：大声、轻声、慢慢地、很快地！</small></div><div class="note" id="note">🎵 march = 齐步走</div></div>';
    nextBtn(function () { player.pause(); player.ontimeupdate = null; playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = -1, i, z; for (i = 0; i < 5; i++) if (b >= LY28[i][0] - 0.2) q = i; z = q >= 0 && b - LY28[q][0] >= 3.8 ? 1 : 0; if (q + "-" + z === cur) return; var od = cur.split("-")[0]; cur = q + "-" + z; if (q < 0) { $("sgn").innerHTML = sent20([["🎵", ""]], 300, 36, 34); return; }
      if (od !== "" + q) $("bg").innerHTML = '<g class="pop23">' + LY28[q][3]() + "</g>"; $("sgn").innerHTML = sent20(z && q === 4 ? LY28[q][2] : LY28[q][1].concat(z ? LY28[q][2] : []), 300, 36, 32);
    }
    function frame() { if (my !== run) return; var b = beat28(FAST ? 0 : player.currentTime || 0); if (!open) words(b); window.__sb = b - 8; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_plain", function () { if (my !== run) return; open = true; SFX.cheer(); confetti(40); $("bg").innerHTML = LY28[4][3](); $("sgn").innerHTML = sent20([["What a parade!", ""]], 300, 36, 36); note("👏 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.chime(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (h, w, f, d) { my17 = { h: h, w: w, f: f, d: d }; show28(function () { __lefTest.startGame(3, 4); }); };
