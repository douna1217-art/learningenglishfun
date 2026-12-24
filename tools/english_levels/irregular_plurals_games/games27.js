  /* ===================== S Takes a Day Off: irregular plural nouns ===================== */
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

  D20.one = D27.one; D20.more = D27.more; D20.num = ["#4FA3F0", "#1D4F8F", "#DDF1FF"];
  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function can27(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  function at27(x, h, s) { return gAt(x, 298, s || 1.45, h); }
  // the sentence on top; the noun green (more than one) or yellow (one)
  function sen27(s, w, n) { var i = s.search(new RegExp("\\b" + w + "\\b")); return sent20(i < 0 ? [[s, ""]] : [[s.slice(0, i).trim(), ""], [w, n === 1 ? "one" : "more"], [s.slice(i + w.length).trim(), ""]].filter(function (p) { return p[0]; }), 300, 32, 30); }

  /* ================= game 1: Knock Knock! ================= */
  var HC27 = { goose: ["#CDEBFF", "#2F8FD0", "#1D4F8F"], man: ["#FFE3B8", "#E5533D", "#8E2415"], woman: ["#FFD9E8", "#8C5BD9", "#43208A"], mouse: ["#FFF3B0", "#D98A2B", "#7A4A12"], child: ["#DDF7E7", "#2FA36B", "#14603B"] };
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, S = { busy: true }, missed = false, O = shuffle([0, 1, 2]), X = [330, 432, 534], Y = 268, C = HC27[it.k], fs = 44, gw = 92, wa = wd20(it.pre, fs), wb = wd20(it.post, fs), tot = wa + gw + wb, x0 = 432 - tot / 2, GX = x0 + wa + gw / 2, GY = 172, big = { man: 0.78, woman: 0.78, child: 0.92, goose: 1, mouse: 1.1 }[it.k];
    function word(t) { return '<rect x="' + (x0 - 22) + '" y="' + (GY - 42) + '" width="' + (tot + 44) + '" height="84" rx="16" fill="' + D27.more[2] + '"' + s19(D27.more[1], 5) + "/>" + (it.pre ? tt9(it.pre, x0 + wa / 2, GY + 15, fs, D27.more[1], 800) : "") + (it.post ? tt9(it.post, x0 + wa + gw + wb / 2, GY + 15, fs, D27.more[1], 800) : "") + '<rect x="' + (GX - gw / 2 + 5) + '" y="' + (GY - 30) + '" width="' + (gw - 10) + '" height="60" rx="11" fill="' + (t ? "#fff" : "#FFF1F0") + '"' + s19("#D6321E", 4) + "/>" + tt9(t || "?", GX, GY + 14, t && t.length > 3 ? 30 : 40, "#D6321E", 800); }
    function in27(html) { $("ins").innerHTML = html; }
    world('<g id="bk"><rect width="600" height="330" fill="#BFE8FF"/><path d="M0 230 Q300 200 600 230 V330 H0Z" fill="#9BDB7A"' + s19("#4E9A3A") + '/><path d="M8 296 V84 L132 14 L256 84 V296Z" fill="' + C[0] + '"' + s19(K19, 5) + '/><path d="M-6 92 L132 12 L270 92"' + s19(K19, 20) + ' fill="none"/><path d="M-6 92 L132 12 L270 92"' + s19(C[1], 12) + ' fill="none"/><path d="M0 298 H600"' + s19("#4E9A3A", 4) + '/></g><g transform="translate(132 298)">' + door27("dr", C[1], C[2], '<g id="ins"></g>') + "</g>" + '<g id="num" transform="translate(132 92)"><circle r="24" fill="#FFD84D"' + s19("#8A5A08", 4) + "/>" + tt9(it.n, 0, 12, 34, K19, 800) + '</g><g id="wrd">' + gAt(432, 70, 1, word27(it.one, "one", 30)) + '<g id="wm">' + tt9(up1(it.num) + " …", 432, 122, 25, K19, 800) + word() + "</g></g>" + O.map(function (j, i) { return '<g id="tl' + i + '" class="mv drag6" style="transform:translate(' + X[i] + "px," + Y + 'px)">' + hit20(96, 72) + '<rect x="-43" y="-31" width="86" height="62" rx="14" fill="#fff"' + s19("#D6321E", 5) + "/>" + tt9(it.tiles[j], 0, 13, it.tiles[j].length > 3 ? 28 : 38, "#D6321E", 800) + "</g>"; }).join("") + '<g id="out"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("<b>" + up1(it.one) + ". " + up1(it.num) + " … ?</b> Which letters open the door?", "哪一块字母能把门打开？点一下，也可以拖过去！", listen17());
    function can() { return can27(my, S); }
    function ask() { say(it.p); }
    function pick(i) {
      S.busy = true; try { player.pause(); } catch (e) {} var j = O[i]; SFX.whoosh(); moveTo("tl" + i, GX, GY, 0.9, T(360));
      later(function () {
        if (my !== run) return; SFX.pop(); SFX.boom19();
        if (j === 0) {
          S.over = true; O.forEach(function (_, q) { $("tl" + q).style.display = "none"; }); $("wm").innerHTML = tt9(up1(it.num) + " …", 432, 122, 25, K19, 800) + word(it.tiles[0]); in27(at27i(it.k, 0)); open27("dr"); SFX.tune(); sparkle(GX, GY, true); win17(it, "ok1");
          mark(!missed, rc("kn-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "One " + it.k + ", " + it.num + " " + it.ok + ".")); $("fs").innerHTML = '<b class="fixed">one ' + it.k + " → " + it.num + " " + it.ok + "</b>";
          later(function () { if (my !== run) return; in27(""); var g = GP27[it.k], h = "", i; for (i = 0; i < it.n; i++) h += '<g class="out27" style="animation-delay:' + i * 0.7 + "s;--x:" + (268 + (it.n - 1 - i) * g * big * 0.98 + (it.k === "goose" ? 20 : 0)) + 'px"><g transform="scale(' + big * 1.12 + ')">' + side27(it.k, i, {}) + "</g></g>"; $("out").innerHTML = '<g transform="translate(110 298)">' + h + "</g>"; $("wrd").innerHTML = ""; $("fx").insertAdjacentHTML("beforebegin", sen27(it.s, it.ok, it.n)); SFX.cheer(); }, T(1500)); sayAll(["ok1", it.v]); nextBtn(function () { playG1(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); $("tl" + i).style.transform = "translate(" + X[i] + "px," + (Y + 6) + "px) rotate(-12deg)"; var N = it.x[j - 1], peek = j === 1 || it.k === "child" && j === 1; bad(N[1], N[2]);
        if (j === 1) { in27(it.k === "child" ? gAt(-2, 0, 1.05, snake27({})) : at27i(it.k, 0)); open27("dr"); } else kick6("dr", "knk27", T(600));
        say(N[0], function () { if (my !== run) return; open27("dr", 0); later(function () { if (my !== run) return; in27(""); }, T(450)); moveTo("tl" + i, X[i], Y, 1, T(300)); later(function () { if (my !== run) return; S.busy = false; ask(); }, T(480)); });
      }, T(400));
    }
    function at27i(k, i) { return gAt(k === "goose" ? -6 : 0, -4, k === "man" || k === "woman" ? 1.1 : 1.15, '<g class="gs25">' + one27(k, i, { a: "wave" }) + "</g>"); }
    O.forEach(function (_, i) { drag12("tl" + i, function () { return [X[i], Y]; }, can, function () { pick(i); }, function (x, y) { if (y < 222) pick(i); else moveTo("tl" + i, X[i], Y, 1, T(240)); }); });
    hear17(can, ask); window.__a = function () { return { can: can(), O: O, X: X, Y: Y, S: [GX, GY], over: S.over, p: it.p }; };
    sayAll((first ? ["i1"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 2: Wobbly Boat ================= */
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, S = { busy: true }, missed = false, O = shuffle([0, 1, 2]), X = [104, 300, 496], Y = 200, B = [286, 252], last = r === R2.length - 1, sm = { man: 0.62, woman: 0.62, child: 0.7, goose: 0.72, mouse: 0.86 };
    function gang(j, sd) { var g = it.G[j], s = sm[g[0]] * (g[1] === 1 ? 1.1 : 1), gp = GP27[g[0]] * (g[0] === "mouse" ? 0.72 : g[0] === "goose" ? 0.8 : 0.95); return '<g transform="scale(' + s + ')">' + grp27(g[0], g[1], { gap: gp, side: sd }) + "</g>"; }
    world(river27() + tree20(20, 196, 0.8) + tree20(588, 196, 0.8) + '<g id="gps">' + O.map(function (j, i) { return '<g id="gr' + i + '" class="mv drag6" style="transform:translate(' + X[i] + "px," + Y + 'px)">' + gAt(0, -40, 1, hit20(180, 112)) + '<g id="gi' + i + '">' + gang(j) + "</g></g>"; }).join("") + '</g><g id="bt" class="mv" style="transform:translate(' + B[0] + "px," + B[1] + 'px)"><g id="bti" class="bob21">' + boat27("") + "</g></g>" + river27(1) + '<g id="tk">' + '<g transform="translate(0 0)">' + sen27(it.s, it.w, it.n) + '</g></g><g id="out"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Who has this ticket? Send them to the boat!", "这张船票是谁的？点一点他们，也可以把他们拖上船！", listen17());
    function can() { return can27(my, S); }
    function ask() { say(it.p); }
    function pick(i) {
      S.busy = true; try { player.pause(); } catch (e) {} var j = O[i]; SFX.whoosh(); $("gi" + i).innerHTML = gang(j, 1); moveTo("gr" + i, B[0] - 24, B[1] - 14, 1, T(700)); if (i !== 1) moveTo("gr1", X[1], 142, 0.62, T(500));
      later(function () {
        if (my !== run) return; SFX.pop();
        if (j === 0) {
          S.over = true; $("gr" + i).style.display = "none"; $("pas").innerHTML = gAt(-24, -12, 1, gang(0)); SFX.tune(); sparkle(B[0], 190, true); win17(it, "ok2"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rc("bo-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.n > 1 ? up1(it.w) + " means more than one " + it.k + "." : up1(it.w) + " means only one."));
          later(function () { if (my !== run) return; SFX.whir(); if (last) { cls("bti", "bob21", false); cls("bti", "wav27"); SFX.whoosh(); } $("bt").style.transition = "transform " + T(4200) + "ms ease-in-out"; $("bt").style.transform = "translate(" + (last ? 452 : 440) + "px," + B[1] + "px)"; }, T(900)); sayAll(["ok2", it.v]); nextBtn(function () { playG2(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); cls("bti", "bob21", false); cls("bti", "rck27"); kick6("gi" + i, "shake12", T(600)); var N = it.x[j - 1]; bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; cls("bti", "rck27", false); cls("bti", "bob21"); SFX.hic(); moveTo("gr" + i, X[i], Y, 1, T(600)); if (i !== 1) moveTo("gr1", X[1], Y, 1, T(600)); later(function () { if (my !== run) return; $("gi" + i).innerHTML = gang(j); S.busy = false; ask(); }, T(640)); });
      }, T(720));
    }
    O.forEach(function (_, i) { drag12("gr" + i, function () { return [X[i], Y]; }, can, function () { pick(i); }, function (x, y) { if (y > 216 || Math.abs(x - B[0]) < 120 && y > 208) pick(i); else moveTo("gr" + i, X[i], Y, 1, T(240)); }); });
    hear17(can, ask); window.__b = function () { return { can: can(), O: O, X: X, Y: Y - 24, S: [B[0], B[1] + 4], over: S.over, p: it.p }; };
    sayAll((first ? ["i2"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 3: Gate Keeper ================= */
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, S = { busy: true }, missed = false, sh = it.k === "sheep", GT = sh ? 262 : 270, c = 0, t0 = 0, gen = 0, pace = 2500, tot = it.n + 2, GY = sh ? 296 : 150;
    function home(i) { return sh ? [GT - 76 - i * 62, 296] : [GT - 74 - i * 62, 118 + (i % 2) * 58]; }
    function place(i) { return sh ? [350 + (i % 3) * 84, i > 2 ? 254 : 298] : [344 + (i % 3) * 78, i > 2 ? 182 : 112]; }
    function beast(i) { return '<g id="an' + i + '" class="mv" style="transform:translate(' + home(i)[0] + "px," + home(i)[1] + 'px)"><g id="ab' + i + '"><g transform="scale(' + (sh ? 0.86 : 1.05) + ')">' + (sh ? one27("sheep", i, {}) : '<g class="walk16">' + fish16({ v: i }) + "</g>") + "</g></g></g>"; }
    function reset() { c = 0; gen++; var h = "", i; for (i = tot - 1; i >= 0; i--) h += beast(i); $("ans").innerHTML = h; cls("gt", "on", false); if (!sh) $("gt").setAttribute("transform", "translate(0 -96)"); count(); }
    function count() { $("cnt").innerHTML = ""; }
    function shut() { if (sh) cls("gt", "on"); else $("gt").setAttribute("transform", "translate(0 0)"); }
    world((sh ? scene20("garden", { night: r > 1 ? 1 : 0 }).replace(/<g transform="translate\(540 262\)">[\s\S]*$/, "") + pen27(330) : tank27("") + '<path d="M' + GT + " 34 V74 M" + GT + ' 196 V226"' + s19("#0E2444", 14) + "/>") + '<g id="ans"></g>' + (sh ? gate27("gt", GT) : '<svg x="0" y="30" width="600" height="198" viewBox="0 30 600 198"><g id="gt" class="mv"><rect x="' + (GT - 9) + '" y="70" width="18" height="130" rx="6" fill="#E5533D"' + s19("#8E2415", 4) + "/></g></svg>") + '<g id="cnt"></g>' + sent20([[it.nw, "num"], [it.post, ""]], 300, 32, 32) + '<g id="btn" transform="translate(' + (sh ? 92 : 300) + " " + (sh ? 116 : 292) + ')"><rect x="-84" y="-26" width="168" height="52" rx="16" fill="#E5533D"' + s19("#8E2415", 5) + "/>" + tt9("Close!", 0, 11, 31, "#fff", 800) + '</g><rect id="hit" class="tapc" width="600" height="330" fill="#fff" fill-opacity="0"/><g id="out"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = taskHTML("How many? Close the gate in time!", "要几" + (sh ? "只" : "条") + "？进来够了，就马上关门！", listen17()); reset();
    function can() { return can27(my, S); }
    function ask() { say(it.p, function () { if (my === run) go(); }); }
    function go() { S.busy = false; gen++; var g = gen; c = 0; t0 = Date.now(); later(function () { step(g); }, T(700)); }
    function step(g) {
      if (my !== run || S.over || S.busy || g !== gen) return; if (c >= tot) return;
      var i = c, a = home(i), b = place(i), e = $("ab" + i); c++; t0 = Date.now(); SFX.boing(); moveTo("an" + i, b[0], b[1], sh && i > 2 ? 0.9 : 1, T(900)); if (sh && e) { e.classList.add("hop27"); if (FAST) e.style.animationDuration = ".18s"; }
      for (var q = i + 1; q < tot; q++) moveTo("an" + q, home(q - i - 1)[0], home(q - i - 1)[1], 1, T(900));
      later(function () { if (my !== run || g !== gen || S.busy) return; SFX.pop(); if (i === it.n) { shutNow(true); return; } }, T(1000)); later(function () { step(g); }, T(pace));
    }
    function shutNow(late) {
      if (!can()) return; if (!c && !late) return; S.busy = true; gen++; var k = c, fresh = Date.now() - t0; if (k === it.n + 1 && !late && fresh < T(500)) { k--; moveTo("an" + k, home(0)[0], home(0)[1], 1, T(260)); } // a finger is a little slower than the eye
      shut(); SFX.boom19(); var fit = k === it.n;
      later(function () {
        if (my !== run) return;
        if (fit) {
          S.over = true; SFX.tune(); sparkle(430, 170, true); $("btn").style.display = "none"; var i, h = ""; for (i = 0; i < k; i++) h += gAt(place(i)[0] + (sh ? 26 : 8), place(i)[1] - (sh ? 66 : 38), 1, '<g class="cn27" style="animation-delay:' + i * 0.35 + 's"><circle r="16" fill="#FFD84D"' + s19("#8A5A08", 4) + "/>" + tt9(i + 1, 0, 8, 22, K19, 800) + "</g>"); $("cnt").innerHTML = h; SFX.ding(); confetti(16); var G = D.GEN.ok3; good(G[1], G[2] + " " + it.vz); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rc("ga-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, up1(it.k) + " does not change. The number word tells how many.")); sayAll(["ok3", it.p, it.v]); nextBtn(function () { playG3(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); var N = D.GEN[(k < it.n ? "few_" : "many_") + it.k]; bad(N[1], N[2]); $("cnt").innerHTML = gAt(sh ? 434 : 545, sh ? 150 : 190, 1, '<g class="cn27"><circle r="26" fill="#fff"' + s19("#D6321E", 5) + "/>" + tt9(k, 0, 13, 36, "#D6321E", 800) + "</g>");
        say(N[0], function () { if (my !== run) return; reset(); ask(); });
      }, T(500));
    }
    $("hit").addEventListener("click", function () { shutNow(); }); hear17(function () { return can() && !c; }, function () { say(it.p); });
    window.__c = function () { return { can: can(), n: c, w: it.n, age: Date.now() - t0, S: sh ? [92, 116] : [300, 292], over: S.over, p: it.p }; };
    if (first) say("i3", done9(my, ask)); else ask();
  }

  /* ================= game 4: Surprise Show ================= */
  function hippo27(n, sh) { // a big hippo head and body; n big teeth, sh: a shadow, only the teeth are bright
    var c = sh ? "#000" : "#9C8AC9", k = sh ? "#000" : "#4F3F80", i, t = ""; for (i = 0; i < n; i++) t += '<path d="M' + (n === 1 ? -9 : -28 + i * 38) + ' -34 v-24 q9 -9 18 0 v24Z" fill="#fff"' + s19(sh ? "#FFFBE0" : "#7E93B8", 3) + "/>";
    return '<path d="M-58 0 V-60 H58 V0Z" fill="' + c + '"' + s19(k, 5) + '/><circle cx="-34" cy="-128" r="13" fill="' + c + '"' + s19(k, 4) + '/><circle cx="34" cy="-128" r="13" fill="' + c + '"' + s19(k, 4) + '/><path d="M-42 -84 Q-46 -128 0 -128 Q46 -128 42 -84 Q66 -80 62 -44 Q58 -14 0 -14 Q-58 -14 -62 -44 Q-66 -80 -42 -84Z" fill="' + c + '"' + s19(k, 5) + "/>" + (sh ? "" : '<circle cx="-18" cy="-104" r="9" fill="#fff"' + s19(k) + '/><circle cx="18" cy="-104" r="9" fill="#fff"' + s19(k) + '/><circle cx="-17" cy="-103" r="4.500" fill="#1E2A4A"/><circle cx="19" cy="-103" r="4.500" fill="#1E2A4A"/><ellipse cx="-20" cy="-74" rx="6" ry="4" fill="' + k + '"/><ellipse cx="20" cy="-74" rx="6" ry="4" fill="' + k + '"/>') + '<path d="M-46 -60 H46 Q46 -24 0 -24 Q-46 -24 -46 -60Z" fill="' + (sh ? "#000" : "#8E2435") + '"' + s19(k, 4) + "/>" + t;
  }
  function bear27(n) { // big brown bear feet, one to each side
    function f(m) { return '<g transform="scale(' + m * 0.62 + ' .62)">' + foot27({}).replace(/#F6C9A0/g, "#9B6A3C").replace(/#A8703A/g, "#4A2A10") + "</g>"; }
    return gAt(0, -44, 1.12, who22("bear")("up", "")) + (n === 2 ? gAt(-24, 0, 1, f(-1)) : "") + gAt(24, 0, 1, f(1)); }
  // everybody on the stage does it
  function crew27(k, n, v) {
    var g = GP27[k] * (k === "mouse" ? 0.86 : 1.02), h = "", i; for (i = 0; i < n; i++) { var x = (i - (n - 1) / 2) * g, b = one27(k, i, { a: v === "sing" ? "wave" : "up", f: v === "sing" ? "o" : "" }), top = k === "man" || k === "woman" ? -122 : k === "child" ? -110 : k === "goose" ? -100 : -74, d = ' style="animation-delay:-' + i * 0.21 + 's"'; h += gAt(x, 0, 1, v === "sing" ? '<g class="sng19"' + d + ">" + b + "</g>" + note19(i % 2 ? 24 : -26, top - 8, ["#E5533D", "#2F6FD6", "#8C5BD9"][i % 3]) : v === "dance" ? '<g class="dnc19"' + d + ">" + b + "</g>" : v === "jump" ? '<g class="jmp19"' + d + ">" + b + "</g>" : b + ["#E5533D", "#FFD84D", "#4FA3F0"].map(function (c, z) { return '<g transform="translate(0 ' + (top + 4) + ') scale(.7)"><g class="jg25" style="animation-delay:-' + (z * 0.4 + i * 0.2) + 's"><circle r="12" fill="' + c + '"' + s19(K19) + "/></g></g>"; }).join("")); } return h;
  }
  function flap27(n) { // geese that really flap their wings
    var h = "", i; for (i = 0; i < n; i++) h += gAt((i - (n - 1) / 2) * 104, 0, 1, '<g class="bob23">' + goose14(1).replace(/<path d="M-20 -34 Q-4[^>]*>/, '<g class="flp27" style="animation-delay:-' + i * 0.12 + 's"><path d="M6 -32 Q-6 -62 -40 -72 Q-44 -46 -26 -28 Q-10 -18 6 -32Z" fill="#E4EAF3" stroke="#5B6B86" stroke-width="3"/></g>') + "</g>"); return h;
  }
  var DO27 = { child: ["dance", 1.12], mouse: ["sing", 1.12], goose: ["sing", 1.12], man: ["juggle", 0.98], woman: ["juggle", 0.98] };
  function stage27(it, j, sh) { // j 0: right, 1: only one, 2: the other noun
    var k = it.k, n = it.n; if (j === 2) { k = it.o; n = it.n; }
    if (it.k === "foot" && j < 2) return gAt(300, 240, 1.06, bear27(j ? 1 : 2)); if (it.k === "tooth" && j < 2) return gAt(300, 242, 1.32, hippo27(j ? 1 : 2, sh));
    if (k === "foot" || k === "tooth") return gAt(300, 240, k === "foot" ? 1.15 : 1.5, grp27(k, 2)); return gAt(300, 240, k === "goose" && n > 3 ? 0.88 : (DO27[k] || ["", 1.1])[1], j === 1 ? crew27(k, 1, DO27[it.k][0]) : sh ? grp27(k, n, { a: "up" }) : crew27(k, n, DO27[it.k][0]));
  }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, S = { busy: true }, missed = false, O = shuffle([0, 1, 2]), X = [116, 300, 484], Y = 294, last = r === R4.length - 1, W = it.opts, nw = NW27(it.n);
    function sen(a) { var i = it.pre.toLowerCase().lastIndexOf(nw), p = it.pre.slice(0, i).trim(), z = it.pre.slice(i + nw.length).trim(); return sent20([[p, ""], [it.pre.slice(i, i + nw.length), "num"], [z, ""], a ? [a, "more"] : ["", "gap"], [it.post, ""]].filter(function (q) { return q[0] || q[1] === "gap"; }), 300, 32, 30); }
    function sh() { return it.k === "tooth" ? shade27(stage27(it, 0, 1)).replace('class="shd27"', "") : shade27(stage27(it, 0, 1)); }
    world('<g id="st">' + sh() + '</g><g id="sn">' + sen() + "</g>" + O.map(function (j, i) { return chip20("cp" + i, W[j], X[i], Y, 32, 150); }).join("") + '<g id="out"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Look at the shadow. Which noun fits?", "看看影子，哪个名词对？点一下，也可以拖进句子里！", listen17());
    function can() { return can27(my, S); }
    function ask() { say(it.p); }
    function pick(i) {
      S.busy = true; try { player.pause(); } catch (e) {} var j = O[i]; SFX.whoosh(); moveTo("cp" + i, 300, 70, 0.7, T(420));
      later(function () {
        if (my !== run) return; SFX.whir(); $("st").innerHTML = shade27('<g class="up27">' + stage27(it, j) + "</g>", 1);
        if (j === 0) {
          S.over = true; O.forEach(function (_, q) { $("cp" + q).style.display = "none"; }); $("sn").innerHTML = sen(it.ans); SFX.cheer(); sparkle(300, 150, true); win17(it, "ok4"); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>"; mark(!missed, rc("sh-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, "One " + it.k + ", " + nw + " " + it.ans + ".")); sayAll(["ok4", it.v]); nextBtn(function () { if (last) order27(function () { show27(done); }); else playG4(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); moveTo("cp" + i, X[i], Y, 1, T(420)); var N = it.x[j - 1]; bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; SFX.whir(); $("st").innerHTML = sh(); S.busy = false; ask(); });
      }, T(440));
    }
    O.forEach(function (_, i) { drag12("cp" + i, function () { return [X[i], Y]; }, can, function () { pick(i); }, function (x, y) { if (y < 230) pick(i); else moveTo("cp" + i, X[i], Y, 1, T(240)); }); });
    hear17(can, ask); window.__d = function () { return { can: can(), O: O, X: X, Y: Y, S: [300, 120], over: S.over, p: it.p }; };
    sayAll((first ? ["i4"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }
  function NW27(n) { return ["", "one", "two", "three", "four", "five"][n]; }

  /* ---------- the party for S: the child decides ---------- */
  var PICK17 = [["c", "Choose the <b>cake</b> for S!", "给 S 选一个蛋糕！"], ["b", "Choose the <b>balloons</b>!", "选一种气球！"], ["h", "What does <b>S</b> wear?", "S 戴什么？"]];
  function mine17() { return { c: my17.c || "", b: my17.b || "", h: my17.h || "", o: my17.o || [] }; }
  function full27() { var m = mine17(); m.c = m.c || "pink"; m.b = m.b || "red"; m.h = m.h || "party"; if (m.o.length < 4) m.o = ["goose", "child", "mouse", "sheep"]; return m; }
  var CK27 = { pink: ["#FF9DBB", "#A81F52"], brown: ["#8A5232", "#4A2410"], yellow: ["#FFE14D", "#A8780A"], green: ["#A6DE7C", "#4E8A2A"] }, BL27 = { red: ["#E5533D", "#8E2415"], blue: ["#4FA3F0", "#1D4F8F"], yellow: ["#FFD84D", "#8A5A08"], purple: ["#A97AE0", "#43208A"] };
  function cake27(c) { var q = CK27[c]; return '<path d="M-52 0 V-34 H52 V0Z" fill="#FFE3B8"' + s19(q[1], 4) + '/><path d="M-52 -34 H52 V-20 q-9 11 -17 0 q-9 11 -18 0 q-8 11 -17 0 q-9 11 -17 0 q-9 11 -18 0 q-8 11 -17 0Z" fill="' + q[0] + '"' + s19(q[1]) + '/><path d="M-32 -34 V-62 H32 V-34Z" fill="' + q[0] + '"' + s19(q[1], 4) + '/><path d="M-14 -62 V-78 M14 -62 V-78"' + s19("#4FA3F0", 6) + '/><path d="M-14 -92 q7 8 0 13 q-7 -5 0 -13Z M14 -92 q7 8 0 13 q-7 -5 0 -13Z" fill="#FFB020"' + s19("#C25A10", 2) + "/>"; }
  function blns27(b) { var q = BL27[b]; return [[-22, -84], [20, -92], [0, -120]].map(function (p) { return '<path d="M' + p[0] + " " + (p[1] + 26) + ' Q0 -30 0 0" fill="none"' + s19(q[1], 2) + '/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="21" ry="26" fill="' + q[0] + '"' + s19(q[1]) + '/><path d="M' + (p[0] - 9) + " " + (p[1] - 8) + ' q2 -9 9 -10" fill="none"' + s19("#fff", 4) + "/>"; }).join(""); }
  function hat27(h) { return { crown: '<path d="M8 -100 L4 -128 L19 -114 L30 -134 L41 -114 L55 -128 L51 -100 Q30 -108 8 -100Z" fill="#FFD84D"' + s19("#8A5A08") + "/>", flower: '<g transform="translate(14 -106)">' + [0, 72, 144, 216, 288].map(function (a) { return '<circle cx="' + Math.round(12 * Math.cos(a / 57.3)) + '" cy="' + Math.round(12 * Math.sin(a / 57.3)) + '" r="9" fill="#F2558A"' + s19("#8E1F4B", 2.4) + "/>"; }).join("") + '<circle r="7" fill="#FFD84D"' + s19("#8A5A08", 2.4) + "/></g>", bow: '<path d="M30 -108 L6 -122 V-96Z M30 -108 L54 -122 V-96Z" fill="#8C5BD9"' + s19("#43208A") + '/><circle cx="30" cy="-108" r="7" fill="#C9B6F5"' + s19("#43208A") + "/>" }[h]; }
  function guestS27(h, o) { o = o || {}; var s = snake27({ hat: 1, face: o.face, still: 1 }); if (h !== "party") { var i = s.indexOf('<path d="M14 -103'); s = s.slice(0, i) + hat27(h) + s.slice(s.lastIndexOf("</g>")); } return '<g class="' + (o.cl || "snk27") + '">' + s + "</g>"; }
  function room27(m) { // the party room as far as the child has chosen it
    var h = hall27(); if (m.b) h = h.replace(/<g class="lft22"[\s\S]*$/, "") + '<g class="gs25" style="transform-origin:44px 250px">' + gAt(44, 250, 1.12, blns27(m.b)) + '</g><g class="gs25" style="transform-origin:556px 250px">' + gAt(556, 250, 1.12, blns27(m.b)) + "</g>"; else h = h.replace(/<g class="lft22"[\s\S]*$/, "");
    return h + (m.c ? gAt(486, 300, 1, '<path d="M-64 -40 H64 V-28 H-64Z M-50 -28 V0 M50 -28 V0" fill="#fff"' + s19("#5A3410", 5) + "/>" + gAt(0, -40, 0.92, cake27(m.c))) : "");
  }
  function act27(k) { var a = D.ACTS.filter(function (q) { return q[0] === k; })[0]; return [k, a[1], a[2], up1(NW27(a[1])) + " " + PL27[k] + " " + a[2] + "!"]; }
  function photo17(id, m) { m = full27(); return photo25(id, room27(m) + at27(300, ham27(gAt(-4, -34, 0.8, guestS27(m.h))), 1.25) + at27(126, one27("goose", 0, {}), 1) + at27(404, one27("mouse", 0, {}), 1), "", 520); }
  function pic27(k, v) { return k === "c" ? gAt(0, 20, 0.86, cake27(v)) : k === "b" ? gAt(0, 32, 0.66, blns27(v)) : gAt(-6, 34, 0.72, guestS27(v, { cl: "q" })); }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], O = D.OWN[K[0]], chosen = false; bag.push(i); gtitle.innerHTML = "<b>⭐ A party for S</b><span>给 S 的惊喜派对</span>";
    function draw() {
      var m = mine17(); world('<rect width="600" height="330" fill="#DDF1FF"/><g transform="translate(180 168) scale(.62)">' + photo25("mp", room27(m) + (m.h ? at27(250, guestS27(m.h), 1.1) : ""), "", 520) + "</g>" + O.map(function (q, j) { var on = my17[K[0]] === q[0] && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (422 + (j % 2) * 118) + " " + (88 + Math.floor(j / 2) * 146) + ')"><rect x="-56" y="-64" width="112" height="130" rx="13" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + pic27(K[0], q[0]) + tt9(q[1], 0, 55, 18, K19, 800) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = O[+e.getAttribute("data-i")][0]; chosen = true; draw(); SFX.chime(); sparkle(180, 200, true); if (!$("nextq")) nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[1] + "<small>" + K[2] + '</small></div><div class="note" id="note">⭐ ' + bag.length + " / 4</div></div>"; say("bag" + i);
  }
  // the child is the director: tap the four shows in any order
  function order27(cb) {
    run++; var my = run, P = []; bag.push(3); gtitle.innerHTML = "<b>⭐ You are the director!</b><span>你来当导演</span>";
    function draw() {
      world('<rect width="600" height="330" fill="#4A1730"/>' + D.ACTS.map(function (a, j) { var n = P.indexOf(a[0]) + 1, q = act27(a[0]); return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (154 + (j % 2) * 292) + " " + (85 + Math.floor(j / 2) * 160) + ')"><rect x="-136" y="-74" width="272" height="148" rx="14" fill="' + (n ? "#DDF7E7" : "#FFF3C9") + '"' + s19(n ? "#2FA36B" : "#C98A1E", n ? 8 : 5) + '/><g transform="translate(0 32)">' + gAt(0, 0, 0.74, crew27(a[0], a[1], a[2])) + "</g>" + tt9(q[3], 0, 64, 21, K19, 800) + (n ? gAt(-112, -50, 1, '<circle r="21" fill="#2FA36B"' + s19("#14603B", 4) + "/>" + tt9(n, 0, 11, 30, "#fff", 800)) : "") + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; var k = D.ACTS[+e.getAttribute("data-i")][0], i = P.indexOf(k); if (i >= 0) P.splice(i, 1); else P.push(k); SFX.chime(); my17.o = P.slice(); draw(); if (i < 0) say("ac_" + k); if (P.length === 4) { SFX.tune(); if (!$("nextq")) nextBtn(cb, "To the party ▶ <small>去派对</small>", true); $("nextq").style.display = ""; } else if ($("nextq")) $("nextq").style.display = "none"; }); });
    }
    draw(); panel.innerHTML = '<div class="q"><div class="task">Who is <b>first</b>? Tap the shows in <b>your order</b>!<small>按你想的顺序点一点，再点一次可以取消！</small></div><div class="note" id="note">⭐ 4 / 4</div></div>'; say("ord");
    window.__o = function () { return { can: my === run, n: P.length }; };
  }
  function show27(done) {
    run++; var my = run, k, m = full27(), n = 0, busy = false; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>🎉 Surprise!</b><span>惊喜派对</span>";
    world('<g id="bg">' + hall27({ dark: 1 }) + '<g class="shd27">' + at27(96, crew27("goose", 1, "sing"), 1) + at27(180, one27("child", 0, {}), 1.1) + at27(260, one27("mouse", 0, {}), 1.1) + at27(340, one27("sheep", 0, {}), 1) + '</g><path d="M430 298 V96 H540 V298Z" fill="#FFF3B0"/>' + at27(486, snake27({ face: "o" }), 1.2) + '</g><g id="sw" class="tapc" transform="translate(300 96)">' + hit20(130, 130) + '<circle r="46" fill="#FFD84D" class="glp21"/><rect x="-24" y="-36" width="48" height="72" rx="9" fill="#fff"' + s19(K19, 5) + '/><rect x="-11" y="-20" width="22" height="26" rx="5" fill="#E5533D"' + s19("#8E2415", 3) + '/></g><g id="sgn"></g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task">Shh! S is coming! Turn on the <b>light</b>!<small>嘘！S 来了！点一下开关，把灯打开！</small></div><div class="note" id="note"></div></div>';
    function next() {
      if (my !== run) return; if (n > 4) return; n++; if (n > 4) { n = 5; $("sgn").innerHTML = ""; $("bg").innerHTML = '<g class="pop23">' + room27(m) + at27(290, ham27(gAt(-4, -30, 0.72, guestS27(m.h))), 1.2) + at27(120, one27("goose", 0, {}), 1) + "</g>"; confetti(30); nextBtn(function () { song27(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); return; }
      var a = act27(m.o[n - 1]); SFX.whoosh(); $("bg").innerHTML = '<g class="pop23">' + room27({ b: m.b }) + at27(290, crew27(a[0], a[1], a[2]), a[0] === "mouse" ? 1.22 : 1.35) + "</g>"; $("sgn").innerHTML = sent20([[up1(NW27(a[1])), "num"], [PL27[a[0]], "more"], [a[2] + "!", ""]], 300, 32, 32); say("ac_" + a[0], function () { later(next, T(1300)); });
    }
    $("sw").addEventListener("click", function () { if (my !== run || locked() || busy) return; busy = true; try { player.pause(); } catch (e) {} $("sw").innerHTML = ""; SFX.cheer(); confetti(40); $("bg").innerHTML = '<g class="pop23">' + room27(m) + at27(150, one27("goose", 0, {}), 1) + at27(400, one27("child", 0, { a: "up" }), 1.05) + at27(270, guestS27(m.h, { cl: "jmp19" }), 1.05) + "</g>"; $("sgn").innerHTML = sent20([["Surprise!", ""]], 300, 32, 34); say("mov2", function () { later(next, T(500)); }); });
    window.__p = function () { return { can: my === run && !busy, n: n, S: [300, 96], m: m }; }; say("mov");
  }
  /* the party song: song_day.mp3 (our own words and tune), four beats in a bar, .4 s a beat, eight beats before the first word. It plays through to the end */
  function pr27(k, n, v, bg, s) { return (bg || hall27()) + at27(300, n === 1 ? crew27(k, 1, v) : crew27(k, n, v), s || 1.5); }
  var LY27 = [
    [0, "One foot,", "two feet,", "tap, tap, tap!", function (z) { return shoes27() + at27(300, feet27(z ? 2 : 1, { tap: 1 }), 1.5); }],
    [8, "One goose,", "two geese,", "flap, flap, flap!", function (z) { return scene20("garden") + at27(290, flap27(z ? 2 : 1), 1.6); }],
    [16, "One mouse,", "two mice,", "run, run, run!", function (z) { return scene20("park") + at27(300, z ? gAt(-48, 0, 1, side27("mouse", 1, { run: 1 })) + gAt(52, 0, 1, side27("mouse", 0, { run: 1 })) : side27("mouse", 0, { run: 1 }), 1.6); }],
    [24, "One child,", "two children,", "fun, fun, fun!", function (z) { return scene20("beach") + at27(300, crew27("child", z ? 2 : 1, "dance"), 1.5); }],
    [32, "One sheep,", "two sheep,", "stay the same!", function (z) { return scene20("garden", { night: 1 }) + at27(290, crew27("sheep", z ? 2 : 1, "jump"), 1.6); }],
    [40, "", "", "Thank you, S! We’re glad you came!", function () { return room27(full27()) + at27(290, ham27(gAt(-4, -30, 0.72, guestS27(full27().h))), 1.2) + at27(120, crew27("goose", 1, "jump"), 1); }]];
  function song27(done) {
    run++; var my = run, open = false, cur = "", WH = "🎵 stay the same = 保持不变";
    gtitle.innerHTML = "<b>🎵 The party song</b><span>派对之歌</span>";
    world('<g class="tapc" id="swt"><g id="bg">' + LY27[0][4](0) + '</g></g><g id="sgn"></g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing and dance!</b> Tap when you hear more than one!<small>一起唱，一起跳！听到复数名词，就点一下！</small></div><div class="note" id="note">' + WH + "</div></div>";
    nextBtn(function () { player.pause(); player.ontimeupdate = null; playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
    function words(b) {
      var q = -1, i, z; for (i = 0; i < 6; i++) if (b >= LY27[i][0] - 0.2) q = i; z = q >= 0 ? (b - LY27[q][0] >= 3.8 ? 2 : b - LY27[q][0] >= 1.8 ? 1 : 0) : 0; if (q + "-" + z === cur) return; var nw = cur.split("-"); cur = q + "-" + z; if (q < 0) { $("sgn").innerHTML = sent20([["🎵", ""]], 300, 36, 34); return; }
      var L = LY27[q]; if (nw[0] !== "" + q || z === 1) $("bg").innerHTML = '<g class="' + (nw[0] !== "" + q ? "pop23" : "") + '">' + L[4](z ? 1 : 0) + "</g>"; if (z) sparkle(300, 120, false);
      $("sgn").innerHTML = q === 5 ? sent20([[L[3], ""]], 300, 36, 32) : sent20([[L[1], "one"]].concat(z ? [[L[2], "more"]] : [["…", ""]]).concat(z > 1 ? [[L[3], ""]] : []), 300, 36, 32);
    }
    function frame() { if (my !== run) return; var t = FAST ? 0 : player.currentTime || 0, b = t / 0.4 - 8; if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; cur = ""; say("song_day", function () { if (my !== run) return; open = true; SFX.cheer(); confetti(40); $("bg").innerHTML = room27({ b: full27().b }) + at27(92, crew27("goose", 1, "jump"), 1.1) + at27(190, crew27("child", 1, "dance"), 1.2) + at27(296, guestS27(full27().h, { cl: "dnc19" }), 1.08) + at27(404, crew27("mouse", 1, "jump"), 1.2) + at27(500, crew27("man", 1, "dance"), 1); $("sgn").innerHTML = sent20([["What a party!", ""]], 300, 36, 36); note("👏 Tap the friends to sing again! 点一点朋友们，再唱一遍！"); }); }
    $("swt").addEventListener("click", function (e) { if (my !== run || locked()) return; if (open) sing(); else { SFX.chime(); var q = $("sv").getBoundingClientRect(); sparkle((e.clientX - q.left) / q.width * 600, (e.clientY - q.top) / q.height * 330, true); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (c, b, h, o) { my17 = { c: c, b: b, h: h, o: o || [] }; show27(function () { __lefTest.startGame(3, 5); }); };
