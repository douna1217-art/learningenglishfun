  /* ===================== The Lost and Found games: possessives ===================== */
  SFX.gust = function () { SFX.whoosh(); later(SFX.whoosh, 160); };
  SFX.click14 = function () { beepX(1500, 0, 0.05, "square"); beepX(900, 0.06, 0.07, "square"); };
  // a phrase on a luggage tag; the hook (and the s that came with it) in red when done
  function phr14(t, x, y, w, id, done) { var fs = Math.min(36, 36 * (w - 60) / Math.max(w - 60, wid13(t, 36))), i = t.indexOf("’"); return tag14(id, x, y, w, 62, tt9(done && i >= 0 ? t.slice(0, i) + '<tspan fill="#D3221B">’</tspan>' + t.slice(i + 1) : t, 6, fs * 0.35, fs.toFixed(1), "#1E2A4A", 700)); }
  // the ’ on a finished label lights up
  function glow14(id) { var t = $(id).querySelector("text"), i = t.textContent.indexOf("’"); if (i < 0) return; var h = lamp13(t, i); }
  function th14(k, s, c) { return PL14[k] ? fig14("tha", k, 0.8 * (s || 1)) : thing14(k, s, c); }
  // Whoosh blows across the stage
  function blow14(d) { SFX.gust(); fx(gust14(180, d || 1)); }

  /* ================= game 1: Slide Delivery ================= */
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, busy = true, over = false, missed = false, X = [104, 300, 496], TX = 300, TY = 146, sp = shuffle(it.spots.slice()), cur = 1;
    function end(i) { return [X[i], 214]; }
    function pipe(x, y) { return '<path d="M' + TX + " " + TY + " Q" + TX + " " + (TY + 34) + " " + x + " " + y + '" stroke="#1D4F8F" stroke-width="54" fill="none" stroke-linecap="butt"/><path d="M' + TX + " " + TY + " Q" + TX + " " + (TY + 34) + " " + x + " " + y + '" stroke="#7DBDF2" stroke-width="44" fill="none"/><path d="M' + (TX - 12) + " " + (TY + 6) + " Q" + (TX - 12) + " " + (TY + 34) + " " + (x - 12) + " " + (y - 4) + '" stroke="#CDEBFF" stroke-width="6" fill="none"/>'; }
    world(room14({ g: 256 }) + '<g id="wds"></g><g id="pip">' + pipe(300, 196) + '</g>' + '<path d="M252 108 H348 L332 150 H268Z" fill="#F2A81D" stroke="#8A5A20" stroke-width="5" stroke-linejoin="round"/><g id="itm" class="mv" style="transform:translate(300px,122px)"><g id="itmb">' + th14(it.th, 0.86) + "</g></g>" + '<path d="M252 108 H348 L344 120 H256Z" fill="#FFD27A" stroke="#8A5A20" stroke-width="5" stroke-linejoin="round"/>' +
      sp.map(function (w, i) { return '<g id="ow' + i + '" class="tapc" transform="translate(' + X[i] + ' 312)"><g id="ow' + i + 'b">' + fig14("owf" + i, w, 1.02) + '</g><rect x="-70" y="-100" width="140" height="116" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="knb" class="mv drag6" style="transform:translate(300px,194px)"><g id="knbb" class="sel12"><circle r="19" fill="#FFD84D" stroke="#8A5A20" stroke-width="5"/><path d="M-9 0 H9 M-9 0 l5 -5 M-9 0 l5 5 M9 0 l-5 -5 M9 0 l-5 5" stroke="#1E2A4A" stroke-width="3" fill="none" stroke-linecap="round"/></g><rect x="-40" y="-34" width="80" height="68" fill="#fff" fill-opacity="0"/></g>' + whoosh14("wsh", 540, 66, 0.62) + '<g id="fx"></g>');
    $("wds").innerHTML = phr14(it.t, 214, 38, 372, "tag", false);
    panel.innerHTML = taskHTML("Turn the slide to the <b>owner</b>!", "读标签，把滑梯拖向主人！也可以直接点主人。", paper12(it.t));
    function can() { return !busy && !over && !locked() && my === run; }
    function turn(x, y) { x = Math.max(80, Math.min(520, x)); $("pip").innerHTML = pipe(x, 196); }
    function aim(i) { cur = i; turn(X[i]); moveTo("knb", X[i], 194, 0, T(200)); }
    function send(i) {
      busy = true; aim(i); SFX.whir(); cls("knbb", "sel12", false); moveTo("itm", 300, 150, 0.8, T(260));
      later(function () { moveTo("itm", (300 + X[i]) / 2, 176, 0.8, T(220)); }, T(270)); later(function () { moveTo("itm", X[i], 232, 1, T(240)); SFX.whoosh(); }, T(500));
      later(function () {
        if (my !== run) return; var w = sp[i];
        if (w === it.w) {
          over = true; var gx = X[i] + (i === 2 ? -62 : 62); moveTo("itm", gx, 314, 1.05, T(260)); SFX.ding(); kick6("ow" + i + "b", "hop7", T(1400)); confetti(16); sparkle(X[i], 250, true); $("wds").innerHTML = phr14(it.t, 214, 38, 372, "tag", true); glow14("tag"); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; rm("knb");
          var G = D.GEN.ok1; good(G[1], G[2] + it.zh); mark(!missed, rc("sl-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.t)); sayAll([it.v, "ok1"]); nextBtn(function () { playG1(r + 1, done); }); return;
        }
        // the wrong one wears it on the head; then Whoosh blows it back
        missed = true; $("knb").style.display = "none"; moveTo("itm", X[i], w === "duck" || w === "frog" ? 270 : w === "cat" || w === "dog" ? 250 : 236, 0.9, T(200)); SFX.honk(); kick6("ow" + i + "b", "no14", T(1500)); var N = D.GEN.w_who; bad(N[1], N[2]);
        say(N[0], function () { if (my !== run) return; blow14(X[i] > 300 ? -1 : 1); kick6("wshb", "brp13", T(700)); cls("itmb", "spn14"); moveTo("itm", 300, 122, 0, T(700)); later(function () { cls("itmb", "spn14", false); aim(1); $("knb").style.display = ""; cls("knbb", "sel12"); later(function () { busy = false; }, T(200) + 60); }, T(760)); });
      }, T(780));
    }
    function near(x) { return x < 202 ? 0 : x > 398 ? 2 : 1; }
    sp.forEach(function (_, i) { $("ow" + i).addEventListener("click", function () { if (can()) send(i); }); });
    drag12("knb", function () { return [X[cur], 194]; }, can, function () { send(cur); }, function (x) { send(near(x)); }, function (x) { turn(x); });
    window.__a = function () { return { can: can(), sp: sp, w: it.w, X: X, over: over }; };
    sayAll(first ? ["i1", it.v] : [it.v], done9(my, function () { busy = false; if (first) SFX.tune(); }));
  }

  /* ================= game 2: Throw the Hook (also used for the child's own label) ================= */
  function hook2(o, my, right) {
    // the words with a place for the hook before and after the last s
    var S = { busy: true, over: false, missed: false }, base = o.no ? "I see three " : o.the === "" ? "" : "the ", P = [], fs, HX = [66, 196], NX = [536, 172], want = o.no ? "n" : o.n > 1 ? "b" : "a", gone = null, GX = o.no ? 300 : 210, n = o.n, big = o.n > 1 && PL14[o.w];
    if (base) base.trim().split(" ").forEach(function (t) { P.push({ t: t, k: "w" }); }); P.push({ t: o.w, k: "w" }, { k: "g", id: "a", j: 1 }, { t: "s", k: "w", j: 1 }, { k: "g", id: "b", j: 1 }); if (!o.no) P.push({ t: o.th, k: "w" }); else P.push({ t: ".", k: "w", j: 1 });
    fs = line14(P, 306, 500, 40, 0.34); var ga = P.filter(function (p) { return p.id === "a"; })[0], gb = P.filter(function (p) { return p.id === "b"; })[0], TYY = 46;
    function words(put) { var Q = P; if (put) { Q = P.filter(function (p) { return p.k === "w" || p.id === put; }).map(function (p) { var c = {}, k; for (k in p) c[k] = p[k]; return c; }); line14(Q, 306, 500, fs, 0.34); } return Q.map(function (p) { return p.k === "w" ? tt9(p.t, p.x - 300, fs * 0.35, fs.toFixed(1), "#1E2A4A", 700) : p.id === put ? '<g transform="translate(' + (p.x - 300) + " " + -fs * 0.2 + ')">' + hook14(fs / 46) + "</g>" : put ? "" : '<rect x="' + (p.x - 300 - fs * 0.29) + '" y="' + -fs * 0.62 + '" width="' + fs * 0.58 + '" height="' + fs * 0.86 + '" rx="7" fill="#fff" stroke="#D3221B" stroke-width="3.5"/>'; }).join(""); }
    function gang(k, cl) { return '<g id="gng" transform="translate(' + GX + ' 306)"><g id="gngb" class="' + (cl || "") + '">' + gang14("gg", o.w, k, k > 1 ? (o.no ? 1.15 : 0.98) : 1.3) + "</g></g>"; }
    world(park14({ g: 204 }) + '<g id="wds">' + tag14("tag", 300, TYY, 548, 70, '<g id="twd">' + words("") + "</g>") + '</g><g id="gps">' + [ga, gb].map(function (p) { return '<g id="gp' + p.id + '" class="tapc"><rect x="' + (p.x - (p.id === "a" ? fs * 0.75 : fs * 0.58)) + '" y="6" width="' + fs * 1.33 + '" height="84" fill="#fff" fill-opacity="0"/></g>'; }).join("") + "</g>" + gang(n) + (o.no ? "" : '<g id="thw" class="mv" style="transform:translate(446px,306px)"><g id="thb">' + th14(o.th, 1.35, o.c) + "</g></g>") +
      '<g id="ham" class="tapc" transform="translate(' + NX[0] + " " + NX[1] + ')"><path d="M-46 -34 V44 M46 -34 V44" stroke="#8A5A20" stroke-width="8" stroke-linecap="round"/><path d="M-46 -20 Q0 34 46 -20 Q0 8 -46 -20Z" fill="#8C5BC9" stroke="#4B2C9A" stroke-width="4" stroke-linejoin="round"/>' + tt9("No ’", 0, 43, 23, "#4B2C9A", 800) + tt9("Z", 4, -30, 20, "#4B2C9A", 800) + '<rect x="-56" y="-50" width="112" height="104" fill="#fff" fill-opacity="0"/></g>' + hookAt14("hk", HX[0], HX[1], 1.5, "drag6") + '<g id="fx"></g>');
    function line(p) { var f = $("fs"); if (f) f.textContent = o.no ? "I see three " + o.w + (p === "a" ? "’s" : p === "b" ? "s’" : "s") + "." : base + o.w + (p === "a" ? "’s" : p === "b" ? "s’" : "s") + " " + o.th; }
    S.can = function () { return !S.busy && !S.over && !locked() && my === run; };
    function back() { moveTo("hk", HX[0], HX[1], 0, T(420)); }
    function put(p) {
      S.busy = true; SFX.whoosh(); var q = p === "n" ? [NX[0], NX[1] - 14] : [(p === "a" ? ga : gb).x, TYY - fs * 0.2]; moveTo("hk", q[0], q[1], p === "n" ? 0.8 : 0.6, T(300)); line(p);
      later(function () {
        if (my !== run) return; SFX.click14(); if (p !== "n") { $("hk").style.display = "none"; $("twd").innerHTML = words(p); kick6("tagb", "clk14", T(450)); } else $("hkb").innerHTML = hook14(1.5, "z");
        later(function () { if (my === run) judge(p); }, T(420));
      }, T(320));
    }
    function judge(p) {
      if (p === want) {
        S.over = true; rm("gps"); if (p !== "n") rm("ham"); SFX.ding(); confetti(14); kick6("gngb", "hop7", T(1400));
        if (!o.no) { moveTo("thw", GX + (n > 1 ? 176 : 112), 308, 0, T(500)); }
        $("tagb").innerHTML = phr14(o.t, 0, 0, 548, "tg2", true).replace(/^<g[^>]*><g[^>]*>/, "").replace(/<\/g><\/g>$/, ""); if (!o.no) glow14("tagb"); $("fs").innerHTML = '<b class="fixed">' + o.t + "</b>"; right(S); return;
      }
      S.missed = true; var k = want === "n" ? "w_none" : p === "n" ? "w_need" : want === "a" ? "w_one" : "w_many", N = D.GEN[k]; bad(N[1], N[2]);
      if (k === "w_one") { SFX.boing(); var g = $("gng"); g.outerHTML = gang(3); kick6("gngb", "hop7", T(1200)); moveTo("thw", 404, 310, 0, T(400)); cls("thb", "sng12"); } // two more owners run in
      else if (k === "w_many") { blow14(1); $("gng").outerHTML = gang(3); moveTo("gg1", 520, -260, 0, T(700)); moveTo("gg2", 520, -200, 0, T(560)); SFX.honk(); later(function () { if (my === run) moveTo("gg0", 0, 0, 0, T(300)); }, T(600)); } // two owners are blown away
      else if (k === "w_need") { blow14(1); cls("thb", "spn14"); moveTo("thw", 680, 120, 0, T(900)); } // nobody holds the thing: off it flies
      else { SFX.buzz(); kick6("tagb", "trm14", T(1000)); kick6("gngb", "no14", T(1500)); }
      say(N[0], function () {
        if (my !== run) return; $("gng").outerHTML = gang(n); $("twd").innerHTML = words(""); line(""); if (!o.no) { cls("thb", "spn14", false); cls("thb", "sng12", false); moveTo("thw", 446, 306, 0, T(350)); }
        $("hk").style.display = ""; $("hkb").innerHTML = hook14(1.5); back(); later(function () { S.busy = false; }, T(430));
      });
    }
    drag12("hk", function () { return HX; }, S.can, function () { kick6("hkb", "hop7", T(700)); SFX.squeak(); }, function (x, y) { if (y < 104) put(Math.abs(x - ga.x) <= Math.abs(x - gb.x) ? "a" : "b"); else if (Math.abs(x - NX[0]) < 78 && Math.abs(y - NX[1]) < 80) put("n"); else back(); });
    ["a", "b"].forEach(function (p) { $("gp" + p).addEventListener("click", function () { if (S.can()) put(p); }); }); $("ham").addEventListener("click", function () { if (S.can()) put("n"); });
    line(""); S.open = function () { S.busy = false; };
    window.__b = function () { return { can: S.can(), want: want, over: S.over, H: HX, P: { a: [ga.x, TYY], b: [gb.x, TYY], n: NX } }; };
    return S;
  }
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run;
    panel.innerHTML = taskHTML("Put the <b>apostrophe</b> in the right place!", "看看图里有几个主人，把撇号拖到红框里！不用撇号，就让它去吊床睡觉。", paper12());
    var S = hook2(it, my, function (S) { var k = it.no ? "ok2n" : "ok2", G = D.GEN[k]; good(G[1], G[2] + it.zh); mark(!S.missed, rc("hk-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.t)); sayAll([it.v, k]); nextBtn(function () { playG2(r + 1, done); }); });
    sayAll(first ? ["i2", "mo2"] : [], done9(my, S.open));
  }

  /* ================= game 3: Change Machine ================= */
  // a label with one place at the end of the owner's word and two pieces: ’ and ’s (also used for Whoosh's kite)
  function piece3(wd, before, th, x, y, w) { var P = []; if (before) P.push({ t: before, k: "w" }); P.push({ t: wd, k: "w" }, { k: "g", id: "g", j: 1 }, { t: th, k: "w" }); var fs = line14(P, x + 6, w - 60, 38, 0.36), g = P.filter(function (p) { return p.k === "g"; })[0]; return { fs: fs, x: g.x, h: function (put) { return put ? tt9((before ? before + " " : "") + wd + '<tspan fill="#D3221B">' + put + "</tspan> " + th, 6, fs * 0.35, fs.toFixed(1), "#1E2A4A", 700) : P.map(function (p) { return p.k === "w" ? tt9(p.t, p.x - x, fs * 0.35, fs.toFixed(1), "#1E2A4A", 700) : '<rect x="' + (p.x - x - fs * 0.4) + '" y="' + -fs * 0.62 + '" width="' + fs * 0.8 + '" height="' + fs * 1.05 + '" rx="7" fill="#fff" stroke="#D3221B" stroke-width="3.5"/>'; }).join(""); } }; }
  function tile14(id, t, x, y) { return '<g id="' + id + '" class="mv drag6" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="-34" y="-30" width="68" height="60" rx="13" fill="#fff" stroke="#E5533D" stroke-width="5"/>' + tt9(t, 0, 20, 46, "#D3221B", 800) + '</g><rect x="-42" y="-38" width="84" height="76" fill="#fff" fill-opacity="0"/></g>'; }
  // the two pieces and the tag; wrong(piece, again) shows what happens, right() ends it
  function fix3(o, my, S) {
    var L = piece3(o.wd, o.the, o.th, o.x, o.y, o.w), PC = ["’", "’s"], TX = o.tx, TY = o.ty; $("tagb").innerHTML = tag14("tq", 0, 0, o.w, 66, '<g id="twd">' + L.h("") + "</g>").replace(/^<g[^>]*>/, "").replace(/<\/g>$/, "");
    add('<g id="pcs" class="pop">' + PC.map(function (t, i) { return tile14("pc" + i, t, TX[i], TY); }).join("") + "</g>"); top7();
    function line(p) { $("fs").innerHTML = (o.the ? o.the + " " : "") + o.wd + (p || '<b class="gap">__</b>') + " " + o.th; } line();
    function put(i) {
      S.busy = true; SFX.whoosh(); moveTo("pc" + i, L.x, o.y, 0.6, T(260)); later(function () {
        if (my !== run) return; SFX.click14(); $("pc" + i).style.display = "none"; $("twd").innerHTML = L.h(PC[i]); line(PC[i]); kick6("tagb", "clk14", T(450));
        later(function () {
          if (my !== run) return; if (PC[i] === o.pc) { S.over = true; rm("pcs"); SFX.ding(); $("fs").innerHTML = '<b class="fixed">' + o.t + "</b>"; $("tagb").innerHTML = phr14(o.t, 0, 0, o.w, "tg2", true).replace(/^<g[^>]*><g[^>]*>/, "").replace(/<\/g><\/g>$/, ""); glow14("tagb"); o.right(); return; }
          S.missed = true; o.wrong(function () { if (my !== run) return; $("twd").innerHTML = L.h(""); line(); $("pc" + i).style.display = ""; moveTo("pc" + i, TX[i], TY, 0, T(300)); later(function () { S.busy = false; }, T(320)); });
        }, T(480));
      }, T(280));
    }
    PC.forEach(function (_, i) { drag12("pc" + i, function () { return [TX[i], TY]; }, S.can, function () { put(i); }, function (x, y) { if (Math.abs(y - o.y) < 60) put(i); else moveTo("pc" + i, TX[i], TY, 0, T(250)); }); });
    S.L = { x: L.x, y: o.y, TX: TX, TY: TY, want: PC.indexOf(o.pc) };
  }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, S = { busy: true, over: false, missed: false, st: 0 };
    function gang(n) { return gang14("gg", it.w, n, n > 1 ? 0.95 : 1.25); }
    world(room14({ g: 236 }) + '<g id="wds"><g id="tag" class="mv" style="transform:translate(300px,46px)"><g id="tagb">' + tag14("tq", 0, 0, 480, 66, tt9(it.t0, 6, 13, 38, "#1E2A4A", 700)) + "</g></g></g>" +
      '<g id="mch"><g id="mchb"><path d="M46 124 H410 Q430 124 430 144 V300 H26 V144 Q26 124 46 124Z" fill="#5B8DEF" stroke="#1D3F86" stroke-width="5"/><rect x="48" y="146" width="360" height="142" rx="10" fill="#E3F3FF" stroke="#1D3F86" stroke-width="4"/>' + [70, 122, 174, 226, 278, 330, 382].map(function (x, i) { return '<circle class="blk12" style="animation-delay:' + (i % 2) * 0.4 + 's" cx="' + x + '" cy="135" r="6" fill="' + ["#FFD84D", "#FF9BB3", "#7DE0F2"][i % 3] + '"/>'; }).join("") + "</g></g>" +
      '<g transform="translate(182 284)"><g id="gngb">' + gang(it.a) + '</g></g><g id="thw" class="mv" style="transform:translate(' + (it.th === "pond" ? 352 : 362) + 'px,284px)"><g id="thb">' + th14(it.th, it.th === "pond" ? 0.85 : 1.05) + '</g></g><rect x="50" y="148" width="356" height="138" rx="9" fill="#33437F" id="cur" class="cur14" style="transform:scaleY(0)"/><g id="lvw" class="tapc">' + gAt(506, 262, 1.5, lever10("lv", 0, 0)) + '<rect x="446" y="150" width="124" height="150" fill="#fff" fill-opacity="0"/></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Pull the <b>lever</b>!", "拉下拉杆，看主人变一变！", paper12(it.t0));
    S.can = function () { return !S.busy && !S.over && !locked() && my === run; };
    function pull() {
      if (!S.can() || S.st) return; S.busy = true; S.st = 1; cls("lv", "on"); SFX.whir(); kick6("mchb", "trm14", T(1000)); $("cur").style.transform = "scaleY(1)";
      later(function () { if (my !== run) return; $("gngb").innerHTML = gang(it.n); $("cur").style.transform = "scaleY(0)"; SFX.boing(); puff(182, 220); kick6("gngb", "hop7", T(1200)); }, T(800));
      // the old hook falls off the label, the word changes
      later(function () { if (my !== run) return; rm("lvw"); add('<g class="fal14">' + gAt(330, 46, 1, hook14(0.9, "o")) + "</g>"); SFX.pop(); panel.querySelector(".task").innerHTML = "Fix the label! Which piece fits?<small>主人变了，标签也要改！把对的小牌子拖进红框。</small>";
        fix3({ wd: it.wd, the: "the", th: it.th, x: 300, y: 46, w: 480, tx: [464, 546], ty: 176, pc: it.pc, t: it.t, right: right, wrong: wrong }, my, S); S.busy = false; }, T(1500));
    }
    function wrong(again) { SFX.burp(); kick6("mchb", "brp13", T(700)); kick6("tagb", "trm14", T(1000)); kick6("gngb", "no14", T(1500)); blow14(-1); var N = D.GEN[it.n === 1 ? "w_sing" : it.pc === "’" ? "w_s" : "w_irr"]; bad(N[1], N[2]); say(N[0], again); }
    function right() { confetti(14); kick6("gngb", "hop7", T(1400)); sparkle(300, 46, true); var G = D.GEN.ok3; good(G[1], G[2] + it.zh); mark(!S.missed, rc("cm-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.t)); sayAll([it.v, "ok3"]); nextBtn(function () { playG3(r + 1, done); }); }
    $("lvw").addEventListener("click", pull); $("lvw").addEventListener("pointerdown", function (e) { var y = e.clientY; function up(ev) { window.removeEventListener("pointerup", up); if (ev.clientY - y > 14) pull(); } window.addEventListener("pointerup", up); });
    window.__c = function () { return { can: S.can(), st: S.st, L: S.L, over: S.over }; };
    sayAll(first ? ["i3", "mo3"] : [], done9(my, function () { S.busy = false; }));
  }

  /* ================= game 4: Flashlight Detective ================= */
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, busy = true, over = false, missed = false, X = [104, 300, 496], sp = shuffle(it.spots.slice()), lit = -1, last = r === R4.length - 1, R = 94, LY = 210;
    function grp(i) { var q = sp[i]; return '<g transform="translate(' + X[i] + ' 246)"><g id="sg' + i + '">' + gang14("sp" + i, q[0], q[1], q[1] > 1 ? 0.66 : 1.02) + "</g></g>" + gAt(X[i], 284, 0.72, thing14(it.th)); }
    function room(inside) { return '<rect width="600" height="330" fill="#FFE9C9"/><rect y="240" width="600" height="90" fill="#CFE3D4"/><path d="M0 240 H600" stroke="#7FA58C" stroke-width="5"/>' + inside; }
    world('<rect width="600" height="330" fill="#1B2347"/><rect y="240" width="600" height="90" fill="#141A36"/>' + X.map(function (x) { return tt9("?", x, 232, 64, "#3B477F", 800); }).join("") + '<clipPath id="flc"><circle id="flo" cx="-200" cy="' + LY + '" r="' + R + '"/></clipPath><g clip-path="url(#flc)">' + room(sp.map(function (_, i) { return grp(i); }).join("")) + '</g><circle id="flr" cx="-200" cy="' + LY + '" r="' + R + '" fill="none" stroke="#FFD84D" stroke-width="6"/><rect id="flp" width="600" height="330" fill="#fff" fill-opacity="0" style="touch-action:none;cursor:pointer"/><g id="wds">' + phr14(it.t, 300, 44, 440, "tag", false) + '</g><g id="tch" class="mv" style="transform:translate(300px,318px);pointer-events:none"><g transform="rotate(0)"><path d="M-17 -34 H17 L11 -14 H-11Z" fill="#FFD84D" stroke="#8A5A20" stroke-width="3.5" stroke-linejoin="round"/><rect x="-10" y="-14" width="20" height="34" rx="4" fill="#E5533D" stroke="#7A1F2C" stroke-width="3.5"/></g></g><g id="yes"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Move the <b>light</b>. Find the right owner!", "按住屏幕移动手电筒，找到标签上的主人，再点绿色按钮！", paper12(it.t));
    function can() { return !busy && !over && !locked() && my === run; }
    function light(x, y) {
      ["flo", "flr"].forEach(function (d) { $(d).setAttribute("cx", x); $(d).setAttribute("cy", y); }); moveTo("tch", Math.max(24, Math.min(576, x)), 318, 0, 0); var i, k = -1; for (i = 0; i < 3; i++) if (Math.abs(x - X[i]) < 56 && Math.abs(y - LY) < 74) k = i;
      if (k === lit) return; lit = k; if (k < 0) { $("yes").innerHTML = ""; return; } SFX.pop(); $("yes").innerHTML = '<g id="ysb" class="tapc" transform="translate(' + X[k] + ' 122)"><rect x="-62" y="-20" width="124" height="38" rx="19" fill="#2FB36B" stroke="#16733F" stroke-width="4"/>' + tt9("Here!", 0, 8, 23, "#fff", 800) + "</g>"; $("tch").style.display = "none"; $("ysb").addEventListener("click", pick);
    }
    function at(e) { var R0 = $("sv").getBoundingClientRect(), k = 600 / R0.width; return [(e.clientX - R0.left) * k, (e.clientY - R0.top) * k]; }
    function snap() { if (lit >= 0) { ["flo", "flr"].forEach(function (d) { $(d).setAttribute("cx", X[lit]); $(d).setAttribute("cy", LY); }); } }
    var P = $("flp"), dn = false; P.addEventListener("pointerdown", function (e) { if (!can()) return; e.preventDefault(); dn = true; var p = at(e); light(p[0], Math.max(150, p[1])); function up() { dn = false; window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); window.removeEventListener("pointermove", mv); if (my === run && can()) snap(); } function mv(ev) { if (my !== run || !can()) return; var q = at(ev); light(Math.max(0, Math.min(600, q[0])), Math.max(150, Math.min(290, q[1]))); } window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up); });
    function pick() {
      if (!can() || lit < 0) return; busy = true; snap(); var q = sp[lit], i = lit; $("yes").innerHTML = "";
      if (q[0] === it.w && q[1] === it.n) {
        over = true; SFX.ding(); ["flo", "flr"].forEach(function (d) { $(d).style.transition = "r .5s"; $(d).setAttribute("r", 720); }); kick6("sg" + i, "hop7", T(1500)); confetti(16); sparkle(X[i], 210, true); $("wds").innerHTML = phr14(it.t, 300, 44, 440, "tag", true); glow14("tag"); $("fs").innerHTML = '<b class="fixed">' + it.t + "</b>"; P.style.display = "none";
        var G = D.GEN[it.n > 1 ? "ok4" : "ok4o"]; good(G[1], G[2] + it.zh); mark(!missed, rc("fd-" + it.id, it.tag, it.q, it.opts.slice(), it.ans, it.t)); sayAll([it.v, G[0]]); nextBtn(function () { if (last) own14s(done); else playG4(r + 1, done); }); return;
      }
      missed = true; SFX.buzz(); kick6("sg" + i, "no14", T(1500)); var N = D.GEN[q[0] !== it.w ? "w_own" : it.w === "mouse" ? "w_m" + it.n : "w_l" + it.n]; bad(N[1], N[2]); if (q[0] === it.w) glow14("tag"); say(N[0], function () { if (my !== run) return; lampsOff13(); busy = false; lit = -1; light(X[i], LY); });
    }
    window.__d = function () { return { can: can(), sp: sp, want: sp.findIndex ? sp.findIndex(function (q) { return q[0] === it.w && q[1] === it.n; }) : 0, X: X, Y: LY, lit: lit, over: over }; };
    sayAll(first ? ["i4", "mo4", it.v] : [it.v], done9(my, function () { busy = false; }));
  }

  /* ---------- the child's own label: one choice after each game ---------- */
  var COL14 = { yellow: "#FFD23F", blue: "#6DC1F5", pink: "#FF9BC0" }, PICK14 = [["w", ["frog", "dog", "cat"], "Who is the <b>owner</b>?", "谁是主人？"], ["n", [1, 3], "How <b>many</b> owners?", "有几个主人？"], ["th", ["crown", "cake", "drum"], "What do they <b>have</b>?", "他们有什么？"], ["c", ["yellow", "blue", "pink"], "Pick a <b>color</b>!", "选一个颜色！"]];
  function mine14() { return { w: my14.w || "frog", n: my14.n || 3, th: my14.th || "crown", c: my14.c || "yellow" }; }
  function thc14(k, s, c) { var h = thing14(k, s), v = COL14[c]; if (!v) return h; if (k === "drum") { h = h.split('"#E5533D"').join('"' + v + '"'); return c === "yellow" ? h.split('"#FFD84D"').join('"#E5533D"') : h; } if (k === "cake") return h.split("#FFB3C7").join(v).split("#C93B6B").join("#8A5A20"); return h.split("#FFD84D").join(v); }
  function pic14(m, x, y, s) { return gAt(x, y, s, gang14("mg", m.w, m.n, m.n > 1 ? 0.95 : 1.25)) + (m.th ? gAt(x, y - (m.n > 1 ? 74 : 92) * s, 0.95 * s, '<g class="flt13">' + thc14(m.th, 1, m.c) + "</g>") : ""); }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK14[i], chosen = false; bag.push(i); gtitle.innerHTML = "<b>🏷️ My label</b><span>我的标签</span>"; var one = i === 2 && (my14.n || 3) === 1;
    function art(v) { return i === 0 ? gAt(0, 34, 1, fig14("pk" + v, v, 0.95)) : i === 1 ? gAt(0, 28, 1, gang14("pn" + v, my14.w || "frog", v, v > 1 ? 0.6 : 0.8)) : i === 2 ? gAt(0, 24, 1.05, thing14(v)) : gAt(0, 24, 1.05, thc14(my14.th || "crown", 1, v)); }
    function draw() {
      var m = { w: my14.w || "frog", n: my14.n || 1, th: i > 1 ? my14.th : "", c: my14.c };
      world(room14({ g: 236 }) + (my14.w ? pic14(m, 190, 296, 1.15) : hookAt14("hh", 190, 190, 2.4)) + K[1].map(function (v, j) { var on = my14[K[0]] === v && chosen, y = K[1].length > 2 ? 62 + j * 102 : 108 + j * 116; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(500 ' + y + ')"><rect x="-76" y="-46" width="152" height="92" rx="14" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(v) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my14[K[0]] = K[1][+e.getAttribute("data-i")]; chosen = true; draw(); SFX.chime(); sparkle(190, 220, true); if (!$("nextq")) nextBtn(cb, i < GAMES.length - 1 ? "Next game ▶ <small>下一个游戏</small>" : "To my label! ▶ <small>去写标签</small>", true); }); });
    }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + (one ? "What does the owner <b>have</b>?" : K[2]) + "<small>" + (one ? "主人有什么？" : K[3]) + '</small></div><div class="note" id="note">🏷️ ' + bag.length + " / " + GAMES.length + "</div></div>"; say(one ? "bag2o" : "bag" + i);
  }
  function own14s(done) {
    bagScreen(3, function () {
      run++; var my = run, m = mine14(), k; for (k in m) my14[k] = m[k]; gtitle.innerHTML = "<b>🏷️ My label</b><span>我的标签</span>";
      var o = { w: m.w, n: m.n, th: m.th, t: "the " + own14(m.w, m.n) + " " + m.th }; panel.innerHTML = taskHTML("This is <b>your</b> label! Put the <b>apostrophe</b> in the right place!", "这是你的标签！把撇号放到对的地方！", paper12());
      var S = hook2(o, my, function () { good("Your label is right!", "你的标签写对了！"); SFX.cheer(); say("own_" + m.w + m.th); nextBtn(function () { kite14s(o, done); }, "Next ▶ <small>下一步</small>", true); });
      $("thb").innerHTML = thc14(m.th, 1.35, m.c); say("own", done9(my, S.open));
    });
  }
  // the secret: Whoosh lost a kite
  function kite14s(o, done) {
    run++; var my = run, S = { busy: true, over: false, missed: false }; gtitle.innerHTML = "<b>🪁 The last label</b><span>最后一个标签</span>";
    world(park14({ g: 230 }) + '<g id="wds"><g id="tag" class="mv" style="transform:translate(300px,46px)"><g id="tagb"></g></g></g>' + whoosh14("wsh", 180, 190, 1.25, "sad") + '<g id="ktw" class="mv" style="transform:translate(396px,176px)">' + kite14(0.95, true) + '</g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Whoosh lost something, too! Fix the <b>last label</b>!", "原来 Whoosh 也丢了东西！把最后一个标签写对吧！", paper12());
    S.can = function () { return !S.busy && !S.over && !locked() && my === run; };
    fix3({ wd: "Whoosh", the: "", th: "kite", x: 300, y: 46, w: 440, tx: [482, 560], ty: 262, pc: "’s", t: "Whoosh’s kite", right: function () {
      $("ktw").innerHTML = '<g class="bob12">' + kite14(0.95) + "</g>"; puff(396, 176); sparkle(396, 176, true); SFX.fanfare(); confetti(36); $("wshb").outerHTML = whoosh14("wsx", 0, 0, 1.25, "happy").replace(/^<g[^>]*>/, "").replace(/<\/g>$/, ""); moveTo("ktw", 330, 180, 0, T(900)); good("Whoosh’s kite!", "Whoosh 的风筝！"); sayAll(["v_kite", "kite"]); nextBtn(function () { parade14(o, done); }, "Parade! ▶ <small>大游行</small>", true);
    }, wrong: function (again) { SFX.buzz(); kick6("tagb", "trm14", T(1000)); kick6("wshb", "no14", T(1500)); var N = D.GEN.w_kite; bad(N[1], N[2]); say(N[0], again); } }, my, S);
    window.__c = function () { return { can: S.can(), st: 1, L: S.L, over: S.over }; }; say("sad", done9(my, function () { S.busy = false; }));
  }
  function parade14(o, done) {
    run++; var my = run, open = false, m = mine14(), W = ["dog", "Mia", "Ben", "duck", "Kim", "mo"], TH = ["bone", "hat", "drum", "umbrella", "cup", "cheese"], XS = [44, 128, 208, 398, 478, 556];
    gtitle.innerHTML = "<b>🎉 The big parade</b><span>归还大游行</span>";
    world(park14({ g: 190 }) + '<g transform="translate(120 84)">' + whoosh14("wsh", 0, 0, 0.9, "happy") + '</g><g class="bob12">' + gAt(216, 78, 0.62, kite14(1)) + '</g><path d="M176 96 Q190 110 208 96" stroke="#5B6B86" stroke-width="2.5" fill="none"/><path d="M0 262 H600 V330 H0Z" fill="#C9D2DE"/><path d="M0 262 H600" stroke="#8FA3C0" stroke-width="4"/>' +
      '<g id="flt" class="tapc"><g id="fltb"><rect x="236" y="216" width="136" height="60" rx="12" fill="#F2558A" stroke="#A81F52" stroke-width="5"/><path d="M240 230 q16 14 32 0 t32 0 t32 0 t32 0" stroke="#FFD84D" stroke-width="6" fill="none"/><circle cx="264" cy="280" r="17" fill="#1E2A4A"/><circle cx="264" cy="280" r="6" fill="#FFD84D"/><circle cx="344" cy="280" r="17" fill="#1E2A4A"/><circle cx="344" cy="280" r="6" fill="#FFD84D"/>' + pic14(m, 304, 216, 0.66)+ '</g><rect x="230" y="110" width="146" height="170" fill="#fff" fill-opacity="0"/></g>' +
      phr14(o.t, 424, 40, 300, "ptg", true) + XS.map(function (x, j) { return '<g class="tapc aud11" data-i="' + j + '" transform="translate(' + x + ' 318)"><g id="bp' + j + '"><g id="bq' + j + '">' + fig14("au" + j, W[j], 1.02) + '</g></g><g id="th' + j + '" class="mv" style="transform:translate(0px,-84px)">' + thing14(TH[j], 0.62) + '</g><rect x="-40" y="-126" width="80" height="130" fill="#fff" fill-opacity="0"/></g>'; }).join("") + '<g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>The big parade!</b><small>归还大游行！</small></div><div class="note" id="note">🎶 Tap your friends, and tap the float! 点一点朋友，再点一点花车！</div></div>';
    BX9 = XS; confetti(40); SFX.fanfare();
    $("flt").addEventListener("click", function () { if (open && my === run && !locked()) { SFX.cheer(); confetti(30); kick6("fltb", "hop7", 900); } });
    each(document.querySelectorAll(".aud11"), function (e) { e.addEventListener("click", function () { if (!open || my !== run || locked()) return; var j = +e.getAttribute("data-i"); kick6("bq" + j, "hop7", 900); moveTo("th" + j, 0, -112, 0, 200); later(function () { moveTo("th" + j, 0, -84, 0, 300); }, 500); sparkle(XS[j], 220, true); if (j % 2) [SFX.boing, SFX.honk, SFX.squeak][(j - 1) / 2](); else SFX.cheer(); }); });
    say("fin4", done9(my, function () { open = true; nextBtn(function () { playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true); music9({ n: 6, end: 48, show: true }); }));
  }
