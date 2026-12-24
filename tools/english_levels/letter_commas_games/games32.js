  /* ===================== The Writer with No Hands. Four games, one secret writer =====================
     A game is one mission without a stop between the letters. Nothing is explained before the child has tried;
     a mistake first does something funny, then one sentence explains it, then the voice reads again and the child tries again. */
  function can28(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  function at28(x, h, s, y) { return gAt(x, y || 298, s || 1, h); }
  function in28(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  function rcq31(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.vt); }
  function pn31(en, zh, x) { panel.innerHTML = taskHTML(en, zh, x || ""); }
  function ok31(t) { note('<span class="ok">✓</span> ' + (t || "")); }
  function cl31(t) { note(t || ""); }
  function hush() { SAYN++; try { player.pause(); } catch (e) {} }
  SFX.don31 = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.16); o.connect(g); g.connect(c.destination); env(c, g, t, 0.004, 0.9, 0.38); o.start(t); o.stop(t + 0.5); };
  SFX.spl32 = function () { SFX.whoosh(); beepX(420, 0.05, 0.09, "sine"); beepX(300, 0.13, 0.12, "sine"); };
  SFX.glub = function () { [220, 300, 250, 360].forEach(function (f, i) { beepX(f, i * 0.09, 0.08, "sine"); }); };
  function kim32() { return kid("k" + Math.floor(Math.random() * 1e6), 0, 0, 1, KIM); }
  function bolt32() { return prof(0, 0, 1).replace(/ id="[^"]*"/g, ""); }
  function letq(l, o) { return let32({ g: l.g, b: l.b.join ? l.b : [l.b], c: l.c, n: l.n }, o); }
  function lines32(l) { return "<b>" + l.g + ",</b><br>" + (l.b.join ? l.b.join("<br>") : l.b) + "<br><b>" + l.c + ",</b><br>" + l.n; }
  // a card with a choice: O = values, pic(v), tapped once
  function pick31(o) {
    run++; var my = run, done = false; gtitle.innerHTML = "<b>" + o.t[0] + "</b><span>" + o.t[1] + "</span>";
    var n = o.O.length, w = o.w || Math.min(136, 560 / n - 12), H = o.h || 168;
    world(o.bg + o.O.map(function (v, i) { return '<g class="tapc pk10" data-i="' + i + '" transform="translate(' + (300 + (i - (n - 1) / 2) * (w + 14)) + " " + (o.y || 214) + ')"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="14" fill="#fff"' + s19("#FFB020", 5) + "/>" + o.pic(v) + "</g>"; }).join("") + '<g id="fx"></g>');
    pn31(o.t[2], o.t[3]); say(o.k);
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked() || done) return; done = true; SFX.chime(); var v = o.O[+e.getAttribute("data-i")]; e.querySelector("rect").setAttribute("stroke", "#1F9E5A"); if (o.say) say(o.say(v), function () { o.cb(v); }); else later(function () { o.cb(v); }, T(450)); }); });
    window.__k = function () { return { can: my === run && !done, X: o.O.map(function (_, i) { return 300 + (i - (n - 1) / 2) * (w + 14); }), Y: o.y || 214, k: o.k }; };
  }
  function guess32(cb) {
    pick31({ t: ["🔎 The secret writer", "谁是神秘的写信人？", "Who writes the letters? <b>Guess!</b>", "是谁写的信？猜一猜，点一点！"], k: "seat", w: 170, O: ["oct", "wha"], bg: sea32({ t: "night", lh: 520, on: 1 }) + front32("night"), pic: function (v) { return v === "oct" ? gAt(0, 46, 1.35, octo21({})) : gAt(0, 10, 0.42, whale32({ sp: 50 })); }, say: function (v) { return "gs_" + v; }, cb: function (v) { my17.g = v; cb(); } });
  }

  /* ================= game 1: Seagull Drop. Fly the gull and drop the commas on the letter ================= */
  function fishg() { return gAt(0, 0, 1, '<path d="M0 0 V-6"/>'); }
  var DO32 = {
    mo: function () { return beach32({ lh: 520 }) + '<g class="jin32">' + gAt(250, 214, 1.15, mo28({ still: 1, face: "o" })) + "</g>" + front32("day", 236) + gAt(250, 240, 1.3, splash17(0, 0)) + gAt(90, 322, 1.25, kim32()); },
    gma: function () { return beach32({ lh: 520 }) + gAt(230, 318, 1.5, gma30({ arm: "wave" })) + gAt(366, 316, 1.35, cake30()) + gAt(110, 320, 1.3, mo28({ still: 1, face: "o" })); },
    bolt: function () { return beach32({ lh: 540 }) + '<path d="M206 236 Q300 200 372 130" fill="none"' + s19("#8E1F4B", 4) + "/>" + '<g class="kt32">' + gAt(400, 86, 0.9, '<g transform="rotate(34)">' + kite32() + "</g>") + "</g>" + gAt(180, 320, 1.15, bolt32()) + gAt(70, 322, 1.2, kim32()); },
    bear: function () { return beach32({ lh: 520 }) + gAt(230, 316, 1.4, '<g class="dnc19">' + who22("bear")("up", "o") + "</g>") + gAt(352, 320, 1.2, '<g class="jmp31b">' + drum31({ c: "blue" }) + "</g>") + gAt(110, 320, 1.3, mo28({ still: 1 })); },
    crab: function () { return beach32({ lh: 520 }) + gAt(300, 312, 1.7, '<g class="jiv32">' + crab21({ arm: "up" }) + "</g>") + gAt(150, 318, 1.35, '<g class="jiv32 b">' + mo28({ still: 1, face: "o" }) + "</g>") + note19(240, 150, "#E5533D") + note19(370, 140, "#2F6FD6"); }
  };
  function playG1(r, done, first) {
    if (first && !my17.g) return guess32(function () { playG1(r, done, first); });
    run++; var my = run, S = { busy: true }, it, put, miss = false, q, P = [], CY = 122, cr = 440, hats = 0;
    world(beach32({}) + '<g id="bgx"></g><g id="cr" class="mv" style="transform:translate(440px,314px)"><g id="crb"></g></g><g id="sh"></g><g id="dots"></g><rect id="pad" x="90" y="0" width="420" height="246" fill="#fff" fill-opacity="0" style="cursor:pointer"/>' + '<g id="gu" class="mv drag6" style="transform:translate(84px,276px)"><g id="gub">' + gull32({ hold: 1 }) + "</g>" + hit20(150, 90) + '</g><g id="act"></g><g id="fx" pointer-events="none"></g>');
    function crab(sad) { var h = "", i; for (i = 0; i < hats; i++) h += gAt(-8 + (i % 2) * 16, -76 - i * 13, 0.8, com32(1)); in28("crb", gAt(0, 0, 0.9, crab21({ arm: sad ? "up" : "", face: sad ? "o" : "" }) + h)); }
    function sheet(win) {
      q = letq(it, { fs: 28, w: 390, no: { g: put.g ? 0 : 1, c: put.c ? 0 : 1 }, put: put }); in28("sh", '<g id="shb"><g transform="translate(300 ' + CY + ')">' + q.h + "</g></g>"); P = []; if (win) return in28("dots", "");
      ["g", "b", "c", "n"].forEach(function (k) { var w = q.row[k], t = k === "b" ? it.b : it[k], x = 300 + w[0], y = CY + w[1] + 15; if ((k === "g" || k === "c") && put[k]) return; if ((k === "g" || k === "c") && t.indexOf(" ") > 0) P.push([k + "0", x + wd20(t.split(" ")[0], 28) + 4, y]); P.push([k, x + wd20(t, 28) + 9, y]); });
      in28("dots", P.map(function (p) { return '<circle cx="' + p[1] + '" cy="' + p[2] + '" r="6.500" fill="#FFC23A"' + s19("#9C5E00", 3) + "/>"; }).join(""));
    }
    function item() { it = R1[r]; put = {}; miss = false; S.over = false; S.busy = true; title(GAMES[0], (r + 1) + " / " + R1.length); cl31("");  in28("act", ""); sheet(); crab(); home(1); S.busy = false; sayAll((first && !S.told ? ["i1"] : []).concat([it.p])); S.told = 1; }
    function home(full) { in28("gub", gull32({ hold: full })); moveTo("gu", 84, 276, 0, T(420)); }
    function near(x, y) { var b = null, bd = 1e9; P.forEach(function (p) { var dx = p[1] - x, dy = (p[2] - 10 - y) * 1.5, d = dx * dx + dy * dy; if (d < bd) { bd = d; b = p; } }); return bd < 11000 ? b : null; }
    function go(p) {
      if (!can28(my, S)) return; if (!p) { home(1); return; } S.busy = true; hush(); SFX.whoosh(); moveTo("gu", p[1] - 68, p[2] - 42, 0, T(380));
      later(function () {
        if (p[0] === "g" || p[0] === "c") {
          put[p[0]] = 1; in28("gub", gull32({})); SFX.ding(); sheet(); sparkle(p[1], p[2] - 8, true); cl31("");
          if (put.g && put.c) { later(function () { home(0); }, T(200)); return win(); } later(function () { home(1); later(function () { S.busy = false; }, T(300)); }, T(260)); return;
        }
        miss = true; in28("gub", gull32({})); later(function () { home(0); }, T(250)); in28("fx", '<g class="fall32" style="--dx:' + (cr - p[1]) + "px;--dy:" + (250 - p[2]) + 'px">' + gAt(p[1], p[2] - 12, 1, com32(1)) + "</g>"); SFX.boing();
        later(function () { in28("fx", ""); hats++; crab(1); SFX.pop(); moveTo("cr", cr > 300 ? 200 : 440, 314, 0, T(800)); cr = cr > 300 ? 200 : 440; var x = D.X[p[0] === "g0" || p[0] === "c0" || p[0] === "b" ? p[0] : "n"]; bad(x[1], x[2]); say(x[0], function () { crab(); home(1); S.busy = false; say(it.p); }); }, T(720));
      }, T(420));
    }
    function win() { // the gull takes the letter away, and the reader does at once what the letter says
      S.over = true; sheet(1); SFX.chime(); mark(!miss, rcq31(it, "sd-")); ok31(it.g + ", …"); 
      say(it.p, function () { SFX.whoosh(); $("shb").setAttribute("class", "send32"); moveTo("gu", 640, 40, 0, T(700)); later(function () { in28("act", '<g class="pop23">' + DO32[it.id]() + "</g>"); $("gu").style.visibility = "hidden"; confetti(14); it.id === "bear" ? [0, 300, 600].forEach(function (m) { later(SFX.don31, T(m)); }) : it.id === "mo" ? SFX.spl32() : SFX.tune(); ok31("<b>" + it.rt + "</b>"); say(it.r, function () { later(function () { r++; if (r >= R1.length) { SFX.cheer(); confetti(40); return later(done, T(900)); } $("gu").style.visibility = ""; moveTo("gu", -60, 200, 0, 0); hats = 0; item(); }, T(900)); }); }, T(700)); });
    }
    pn31("<b>Fly the gull!</b> Drop the comma in the right place!", "把逗号投到正确的位置！点信上的小圆点，或者拖着海鸥飞过去。", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.p); });
    $("pad").addEventListener("click", function (e) { if (!can28(my, S)) return; var b = $("sv").getBoundingClientRect(); var p = near((e.clientX - b.left) / b.width * 600, (e.clientY - b.top) / b.height * 330); if (p) go(p); });
    drag12("gu", function () { return [84, 276]; }, function () { return can28(my, S); }, function () { kick6("gub", "jmp31", T(300)); }, function (x, y) { go(near(x + 68, y + 12)); });
    window.__a = function () { return { can: can28(my, S), P: P, put: put, B: [84, 276], r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 2: Letter Raft. The four parts from top to bottom, two comma knots, and out to sea ================= */
  var ORD = ["g", "b", "c", "n"];
  function part32(l, k) { return l[k]; }
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, n = 0, put = {}, miss = false, F = [], RX = 176, KX = [];
    function RY(j) { return 142 + j * 38; }
    world('<g id="far">' + sea32({ t: "day" }) + '<g id="isl" class="isl32">' + gAt(548, 214, 0.5, '<path d="M-90 0 Q-70 -40 0 -40 Q70 -40 90 0Z" fill="#F6DDA0"' + s19("#B98A2E", 5) + "/>" + palm21(0, -30, 0.9)) + '</g></g><g id="wv">' + wave32(238, "#4FA3F0", "#1D4F8F", 0.9, 14) + '</g><g id="rf"><g id="rfb"></g></g><g id="fl"></g><g id="big"></g><g id="fx" pointer-events="none"></g>');
    function raft() {
      var h = '<g id="mor" transform="translate(' + RX + ' 126)"><g id="morb">' + gAt(0, 0, 0.98, mo28({ still: 1 })) + "</g></g>", j;
      KX = [];
      for (j = 0; j < 4; j++) { var k = ORD[j], there = it.k === "ord" ? j < n : it.k === "miss" ? (k !== "c" || put.m) : 1, t = part32(it, k), tw = Math.min(22, 226 / Math.max(0.1, wd20(t, 1))), cx = RX + wd20(t, tw) / 2 + 12; KX.push(cx);
        h += there ? '<g id="pl' + j + '" class="tapc"><g transform="translate(' + RX + " " + RY(j) + ')"><g id="plb' + j + '">' + plank32(k, t, { w: 260 }) + (it.k === "knot" && !put.done ? '<path d="M' + (cx - RX - 4) + ' 12 q6 8 14 0" fill="none"' + s19("#FFF1C7", 5) + '/><circle cx="' + (cx - RX + 3) + '" cy="4" r="11" fill="#FFF9DC"' + s19("#C97A00", 3.4) + "/>" : "") + ((it.k === "knot" && put[k]) || (it.k === "miss" && (k === "g" || k === "c")) ? '<g class="pop28">' + gAt(cx - RX + 3, 6, 1.05, com32(1)) + "</g>" : "") + "</g></g></g>" : '<g transform="translate(' + RX + " " + RY(j) + ')">' + R30(-130, -17, 260, 34, 10, "#2F7FC4", "#1D4F8F", 3) + (it.k === "miss" && k === "c" ? gAt(cx - RX + 3, 6, 1.05, com32(1)) : "") + "</g>"; }
      in28("rfb", h); if (it.k === "knot") ORD.forEach(function (k, j) { $("pl" + j).addEventListener("click", function () { knot(k, j); }); });
    }
    function loose() { // planks in the water; F: [kind, text, x, y]
      in28("fl", F.map(function (f, i) { return f[4] ? "" : '<g id="lo' + i + '" class="mv drag6" style="transform:translate(' + f[2] + "px," + f[3] + 'px)"><g class="bob28" style="animation-delay:-' + i * 0.4 + 's"><g id="lob' + i + '">' + plank32(f[0], f[1], { w: 232 }) + "</g></g>" + hit20(244, 50) + "</g>"; }).join("") + (it.k === "knot" && !put.done ? [0, 1].map(function (i) { var left = 2 - (put.g ? 1 : 0) - (put.c ? 1 : 0); return i < left ? gAt(420 + i * 70, 200, 1.7, '<g class="flt20">' + com32(1) + "</g>") : ""; }).join("") : ""));
      F.forEach(function (f, i) { if (f[4]) return; drag12("lo" + i, function () { return [f[2], f[3]]; }, function () { return can28(my, S); }, function () { fish(i); }, function (x) { if (x < 380) fish(i); else moveTo("lo" + i, f[2], f[3], 0, T(200)); }); });
    }
    function item() {
      it = R2[r]; n = 0; put = {}; miss = false; S.over = false; S.busy = true; title(GAMES[1], (r + 1) + " / " + R2.length); cl31("");  F = [];
      var Y = [120, 172, 224, 276];
      if (it.k === "ord") { var o; do { o = shuffle([0, 1, 2, 3]); } while (o[0] === 0 || o.join() === "0,1,2,3"); F = o.map(function (z, i) { return [ORD[z], part32(it, ORD[z]), 462 + (i % 2 ? 14 : -10), Y[i]]; }); }
      if (it.k === "miss") F = shuffle(it.o.slice()).map(function (z, i) { return [z[0], z[1], 462 + (i % 2 ? 14 : -10), 140 + i * 58]; });
      var tk = it.k === "ord" ? ["Build the letter from <b>top to bottom</b>!", "从上到下，按顺序点木板，拼好这封信！"] : it.k === "knot" ? ["Tie the two <b>commas</b> to the raft!", "逗号该绑在哪里？点两个绳圈！"] : ["<b>Which plank fits?</b>", "大浪卷走了一块木板，哪一块合适？"]; panel.querySelector(".task").innerHTML = tk[0] + "<small>" + tk[1] + "</small>";
      raft(); loose(); S.busy = false; sayAll((it.k === "ord" ? ["i2"] : it.k === "knot" ? ["i2k", it.p] : ["i2m"].concat(it.p0))); S.told = 1;
    }
    function again() { return it.k === "ord" ? [n ? "o" + n + "_" + (it.id === "oa" ? "ra" : "rb") : "", "i2n"] : it.k === "miss" ? it.p0 : [it.p]; }
    function oops(x, id) { miss = true; hush(); SFX.boing(); kick6(id, "buck32", T(900)); kick6("morb", "slip32", T(1100)); later(function () { SFX.spl32(); in28("fx", gAt(RX + 40, 110, 1.1, splash17(0, 0))); }, T(500)); later(function () { in28("fx", ""); bad(x[1], x[2]); say(x[0], function () { S.busy = false; sayAll(again()); }); }, T(1150)); }
    function fish(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var f = F[i];
      if (it.k === "miss") { if (f[0] !== "c") { moveTo("lo" + i, f[2], f[3], 0, T(200)); return oops(D.X["m" + f[0]], "lob" + i); } moveTo("lo" + i, RX, RY(2), 0, T(420)); SFX.whoosh(); later(function () { f[4] = 1; put.m = 1; raft(); F.forEach(function (z) { z[4] = 1; }); loose(); SFX.ding(); fin(); }, T(450)); return; }
      if (f[0] !== ORD[n]) { moveTo("lo" + i, f[2], f[3], 0, T(200)); return oops(D.X["o" + ORD[n]], "lob" + i); }
      SFX.whoosh(); moveTo("lo" + i, RX, RY(n), 0, T(420)); later(function () { f[4] = 1; n++; raft(); loose(); SFX.ding(); cl31(""); if (n < 4) S.busy = false; else { S.over = true; SFX.chime(); mark(!miss, rcq31(it, "lr-")); ok31("greeting, body, closing, name"); confetti(10); later(function () { r++; item(); }, T(900)); } }, T(450));
    }
    function knot(k, j) {
      if (!can28(my, S) || put[k]) return; S.busy = true; hush();
      if (k !== "g" && k !== "c") return oops(D.X[k === "b" ? "b" : "n"], "plb" + j);
      put[k] = 1; SFX.ding(); raft(); loose(); sparkle(KX[j], RY(j), true); cl31(""); if (put.g && put.c) { put.done = 1; raft(); in28("fl", ""); fin(); } else S.busy = false;
    }
    function fin() { // the raft holds: read the letter, ride the waves
      S.over = true; SFX.chime(); confetti(12); mark(!miss, rcq31(it, "lr-")); ok31(lines32(it).replace(/<br>/g, " "));
      say(it.p, function () {
        $("rfb").setAttribute("class", "ride32"); $("wv").setAttribute("class", "wfast32"); SFX.whoosh(); in28("morb", gAt(0, 0, 0.98, mo28({ still: 1, face: "o" }))); say("sail"); later(SFX.spl32, T(700)); later(SFX.spl32, T(1500));
        later(function () { $("rfb").setAttribute("class", ""); $("wv").setAttribute("class", ""); r++; if (r >= R2.length) { SFX.cheer(); confetti(40); return later(done, T(900)); }
          if (R2[r].k !== "miss") return item(); in28("big", '<g class="crash32">' + gAt(0, 0, 1, '<path d="M600 330 V150 Q520 40 430 90 Q500 96 506 150 Q480 240 360 330Z" fill="#4FA3F0"' + s19("#1D4F8F", 6) + '/><path d="M430 90 Q414 100 418 122 Q436 108 452 122 Q470 112 480 126 Q492 120 506 150" fill="#fff"' + s19("#1D4F8F", 4) + "/>") + "</g>"); SFX.crash ? SFX.crash() : SFX.boing(); later(function () { in28("big", ""); item(); }, T(1300));
        }, T(2300));
      });
    }
    pn31("", "", listen17()); hear17(function () { return can28(my, S); }, function () { sayAll(again()); });
    window.__b = function () { return { can: can28(my, S), k: it.k, n: n, put: put, F: F.map(function (f) { return [f[0], f[2], f[3], !!f[4]]; }), K: ORD.map(function (k, j) { return [k, KX[j], RY(j)]; }), R: [RX, 220], r: r, over: S.over, id: it.id }; };
    item();
  }

  // what the body of the letter says, as a small picture (there is no Chinese line under an example)
  function say3(id) {
    var note = function (x, y, c) { return '<g transform="translate(' + x + " " + y + ')"><ellipse cx="0" cy="12" rx="8" ry="6" fill="' + c + '"/><path d="M7 11 V-14 q11 3 11 13" fill="none"' + s19(c, 4) + "/></g>"; };
    var flo = function (x, c) { return '<g transform="translate(' + x + ' 0)"><path d="M0 2 V24"' + s19("#2F8F4E", 5) + "/>" + [0, 72, 144, 216, 288].map(function (d) { return '<circle cx="0" cy="-9" r="7" fill="' + c + '" transform="rotate(' + d + ')"/>'; }).join("") + '<circle r="6" fill="#FFD84D"/></g>'; };
    var lh = function (x, k) { return '<g transform="translate(' + x + " 24) scale(" + k + ')"><path d="M-12 0 L-8 -34 H8 L12 0Z" fill="#fff"' + s19("#B93422", 3) + '/><path d="M-10.500 -12 H10.500 L9 -23 H-9Z" fill="#E5533D"/><rect x="-8" y="-46" width="16" height="12" fill="#FFE27A"' + s19(K19, 2.6) + '/><path d="M-11 -46 L0 -56 L11 -46Z" fill="#E5533D"' + s19("#B93422", 2.6) + "/></g>"; };
    var P = {
      kim: lh(-34, 1) + '<path d="M34 18 C6 -2 14 -22 26 -20 Q32 -19 34 -11 Q36 -19 42 -20 C54 -22 62 -2 34 18Z" fill="#F2558A"' + s19("#A32458", 3) + "/>",
      mo: '<path d="M-46 -20 A22 22 0 1 0 -30 16 A17 17 0 1 1 -46 -20Z" fill="#FFD84D"' + s19("#9C5E00", 3) + "/>" + note(-8, 2, "#7A4FD8") + note(24, -6, "#E5533D") + note(52, 4, "#1F9E5A"),
      bolt: lh(-62, 0.95) + '<path d="M-38 20 q8 -9 16 0 t16 0 t16 0 t16 0 t16 0 t16 0"  fill="none"' + s19("#2F7FC4", 4) + '/><path d="M46 -10 L64 -10 M57 -18 L66 -10 L57 -2" fill="none"' + s19("#E5533D", 5) + "/>",
      gma: '<path d="M-68 0 Q-44 -24 -20 0 Q-44 24 -68 0Z" fill="#fff"' + s19(K19, 4) + '/><circle cx="-44" r="10" fill="#1D4F8F"/><circle cx="-41" cy="-3" r="3" fill="#fff"/>' + flo(10, "#F2558A") + flo(38, "#E5533D") + flo(64, "#7A4FD8")
    };
    return '<g class="crd30">' + R30(-86, -34, 172, 68, 14, "#EAF4FF", "#1D4F8F", 4) + (P[id] || "") + "</g>";
  }

  /* ================= game 3: Take a Breath! Somebody in the sea reads on and on; tap in time and the water jet grows ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, put, miss, q, seg = "", open = false, tok = 0, lev = 0, slow = 0, tot = (R3.length - r) * 2, seen = 0, HX = 126, SX = 404, SY = 150, FS = 26;
    world(sea32({ t: "night" }) + '<g id="star"></g><g id="jet"></g><g id="bb"></g>' + front32("night", 262) + '<g id="sh"></g><g id="pc"></g><g id="dot"></g><g id="btn" class="tapc"><g transform="translate(126 292)"><g id="btb">' + R30(-92, -28, 184, 56, 28, "#FFD84D", "#9C5E00", 5) + tt9("Breathe!", 0, 10, 30, K19, 800) + "</g></g></g><g id=\"fx\" pointer-events=\"none\"></g>");
    function jet(h) { in28("jet", h > 0 ? spout32(HX, 236, h) : ""); }
    function top() { return 24 + 132 * lev / Math.max(1, tot); }
    function star() { in28("star", star31(HX, 38, 22, "#FFD84D", "#9C5E00")); }
    function bub(big) { var h = "", i; for (i = 0; i < 5; i++) h += '<circle cx="' + (HX - 44 + i * 22) + '" cy="' + (238 - (i % 2) * 12) + '" r="' + (big ? 15 : 9) * (i % 2 ? 0.8 : 1) + '" fill="#BFE6FF"' + s19("#2F7FC4", 3.4) + "/>"; in28("bb", '<g class="' + (big ? "shk31" : "bob28") + '">' + h + "</g>"); }
    function sheet() { q = letq(it, { fs: FS, w: 344, no: { g: put.g ? 0 : 1, c: put.c ? 0 : 1 }, put: put, smear: 1 }); in28("sh", gAt(SX, SY, 1, q.h)); }
    function dot(k, w) { // a light over the word that is read
      var t = (k === "b" ? it.b : it[k]).split(" "), row = q.row[k], a = wd20(t.slice(0, w).join(" ") + (w ? " " : ""), FS), b = k === "n" ? 80 : wd20(t[w] || "", FS); in28("dot", '<path d="M' + (SX + row[0] + a) + " " + (SY + row[1] + FS * 0.62) + " h" + Math.max(10, b) + '"' + s19("#F2558A", 6) + "/>");
    }
    function item() { it = R3[r]; put = {}; miss = false; slow = 0; S.over = false; S.busy = true; title(GAMES[2], (r + 1) + " / " + R3.length); cl31(""); sheet(); in28("pc", gAt(404, 288, 1, say3(it.id))); bub(); jet(lev ? top() : 0); in28("dot", ""); if (first && !S.told) { S.told = 1; say("i3", function () { read("g"); }); } else later(function () { read("g"); }, T(500)); }
    function read(k) {
      var me = ++tok, key = it.k[k], W = WB[key] || [], ws = (k === "b" ? it.b : k === "n" ? "x" : it[k]).split(" "), l = W.length ? W[W.length - 1][1] : 500; seg = k; open = false; S.busy = false; dot(k, 0);
      ws.forEach(function (_, i) { if (i) later(function () { if (tok === me) dot(k, i); }, T((W[i] || [0, i * 420])[1])); });
      if (k === "g" || k === "c") later(function () { if (tok === me) open = true; }, T(l + 120));
      say(key, function () {
        if (tok !== me) return; if (k === "b") return read("c"); if (k === "n") return fin(); open = true; bub(1);
        later(function () { if (tok !== me || !open) return; tok++; open = false; S.busy = true; miss = true; slow++; jet(0); SFX.glub(); in28("dot", ""); in28("fx", gAt(HX, 214, 1.2, splash17(0, 0)) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<g class="up32" style="animation-delay:' + i * 0.08 + 's"><circle cx="' + (HX - 60 + i * 24) + '" cy="236" r="' + (8 + i % 3 * 4) + '" fill="#BFE6FF"' + s19("#2F7FC4", 3) + "/></g>"; }).join("")); later(function () { expl(D.X["n" + k], k); }, T(1000)); }, FAST ? 1300 : slow ? 3200 : 1900);
      });
    }
    function expl(x, k) { in28("fx", ""); bub(); bad(x[1], x[2]); say(x[0], function () { jet(lev ? top() : 0); read(k); }); }
    function tap() {
      if (!can28(my, S)) return; kick6("btb", "hit31", T(240)); if (seg === "n") return;
      if (open) { tok++; open = false; S.busy = true; put[seg] = 1; seen++; lev++; hush(); sheet(); in28("dot", ""); bub(); jet(top()); SFX.whoosh(); SFX.ding(); var a = q.at[seg]; sparkle(SX + a[0], SY + a[1], true); cl31(""); var k = seg; later(function () { read(k === "g" ? "b" : "n"); }, T(900)); return; }
      if (seg === "b" && $("dot").innerHTML && lastw()) return SFX.pop(); tok++; S.busy = true; miss = true; hush(); jet(0); SFX.hic(); in28("fx", gAt(HX, 214, 1, splash17(0, 0))); var z = seg; later(function () { expl(D.X["e" + z], z); }, T(800));
    }
    function lastw() { var W = WB[it.k.b] || []; return FAST || (W.length && (player.currentTime || 0) * 1000 > W[W.length - 1][1]); } // a small breath after the end mark is fine
    function fin() { S.over = true; S.busy = true; in28("dot", ""); SFX.chime(); confetti(12); mark(!miss, rcq31(it, "tb-")); ok31(it.g + ", … " + it.c + ","); r++; if (r < R3.length) return later(item, T(1100)); jet(176); in28("star", '<g class="boing32">' + star31(HX, 34, 28, "#FFF3B0", "#9C5E00") + "</g>"); SFX.cheer(); confetti(50); later(done, T(1900)); }
    pn31("Tap <b>Breathe!</b> when the reader needs a breath!", "读信的人忘了换气！在该停一下的地方，点 Breathe！", paper12("")); star();
    $("btn").addEventListener("click", tap);
    window.__c = function () { return { can: can28(my, S), seg: seg, open: open, put: put, B: [126, 292], r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 4: My Bottle. The child writes a letter: choose, then comma or no comma ================= */
  function stamp32(k, s) { return gAt(0, 0, s || 1, k === "star" ? star31(0, 0, 24, "#FFD84D", "#9C5E00") : k === "heart" ? '<path d="M0 22 Q-34 -4 -20 -20 Q-6 -28 0 -10 Q6 -28 20 -20 Q34 -4 0 22Z" fill="#F2558A"' + s19("#A81F52", 4) + "/>" : '<path d="M-8 20 H8 L24 -4 Q16 -26 0 -24 Q-16 -26 -24 -4Z" fill="#FFB98A"' + s19("#A8480A", 4) + '/><path d="M0 18 V-22 M-4 18 L-15 -14 M4 18 L15 -14"' + s19("#A8480A", 3) + "/>"); }
  function my32() { return { g: my17.lg || "Dear Friend", b: my17.lb || "Bring a drum!", c: my17.lc || "Your friend", s: my17.ls || "star" }; }
  function gift32(b) { return /drum/.test(b) ? drum31({ c: "blue" }) : /cake/.test(b) ? cake30() : kite32(); }
  function myl32(o, upto) { // the child's own letter; upto: how many parts are there
    var m = my32(), q = let32({ g: m.g, b: ["Come to my party!", m.b], c: m.c, n: " " }, o), a = upto === undefined ? 4 : upto; if (a >= 4) { var w = q.row.n; q.h += gAt(w[0] + 20, w[1], o.fs / 26 * 0.72, stamp32(m.s)); } return q;
  }
  function playG4(r, done, first) {
    var O = D.OWN, id = R4[r].id, ks = { g: "lg", b: "lb", c: "lc", s: "ls" }, nx = function (v) { my17[ks[id]] = v; playG4(r, done, first); }, tl = function (e, z) { return ["4. My Bottle", "我的漂流瓶 · " + (r + 1) + " / 4", e, z]; }, bg = room32({});
    function word(x) { return function (v) { return x(v) + (v.length > 11 && /^Bring/.test(v) ? "" : ""); }; }
    if (id === "g" && !my17.lg) return pick31({ t: tl("Choose a <b>greeting</b>!", "选一个称呼！"), k: "i4g", w: 182, h: 84, y: 230, O: Object.keys(O.g), bg: bg + gAt(120, 214, 0.9, lamp32(0)), pic: function (v) { return tt9(v, 0, 10, 27, "#1D4F8F", 800); }, say: function (v) { return "w_g" + Object.keys(O.g).indexOf(v); }, cb: nx });
    if (id === "b" && !my17.lb) return pick31({ t: tl("What should your guest <b>bring</b>?", "想请客人带什么来？"), k: "i4b", O: Object.keys(O.b), bg: bg, pic: function (v) { return gAt(0, /kite/.test(v) ? -20 : 30, /kite/.test(v) ? 0.72 : 0.95, gift32(v)) + tt9(v.replace("Bring ", "").replace("!", ""), 0, 72, 24, K19, 800); }, say: function (v) { return "w_b" + Object.keys(O.b).indexOf(v); }, cb: nx });
    if (id === "c" && !my17.lc) return pick31({ t: tl("Choose a <b>closing</b>!", "选一个结尾敬语！"), k: "i4c", w: 182, h: 84, y: 230, O: Object.keys(O.c), bg: bg + gAt(120, 214, 0.9, lamp32(0)), pic: function (v) { return tt9(v, 0, 10, 27, "#9C4500", 800); }, say: function (v) { return "w_c" + Object.keys(O.c).indexOf(v); }, cb: nx });
    if (id === "s" && !my17.ls) return pick31({ t: tl("<b>Sign</b> with a picture!", "用一个图案当作你的签名！"), k: "i4s", O: O.s, bg: bg, pic: function (v) { return stamp32(v, 2); }, cb: nx });
    run++; var my = run, S = { busy: true }, miss = false, it = R4[r], need = id !== "s", k0 = id === "s" ? "n" : id, KEY = shuffle([1, 0]), upto = r + 1;
    function sheet(on) { var only = ["g", "gb", "gbc", "gbcn"][r], no = {}, put = {}; ["g", "c"].forEach(function (k) { if (only.indexOf(k) < 0) return; if (k !== id || on) put[k] = 1; else no[k] = 1; }); var q = myl32({ fs: 25, w: 316, only: only, no: no, put: put, pop: on ? id : "", lit: on || id === "s" ? "" : k0 }, upto); in28("sh", gAt(182, 26 + q.H / 2, 1, q.h)); return q; }
    function bot(c) { in28("bt", '<g id="btb">' + gAt(0, 0, 1.15, bot32(c)) + "</g>"); }
    world(room32({}) + '<g id="sh"></g><g id="bt" transform="translate(462 280)"></g><g id="ks"></g><g id="fx" pointer-events="none"></g>'); title(GAMES[3], (r + 1) + " / 4");
    sheet(); bot({ cork: 0 });
    var full = my32(), keys = id === "s" ? [] : ["w_" + id + Object.keys(O[id]).indexOf(full[id])];
    if (id === "b") { S.over = true; SFX.chime(); mark(true, rcq31(it, "mb-")); pn31("<b>Come to my party!</b> " + full.b, "正文写好了！"); ok31("Come to my party!"); return later(function () { playG4(r + 1, done, false); }, T(1300)); }
    pn31("<b>Comma</b> or <b>no comma</b>?", "这里要不要加逗号？", listen17()); hear17(function () { return can28(my, S); }, function () { sayAll(keys.concat(["dec"])); });
    in28("ks", KEY.map(function (v, i) { return '<g id="ky' + v + '" class="tapc"><g transform="translate(462 ' + (66 + i * 88) + ')"><g id="kyb' + v + '">' + R30(-96, -36, 192, 72, 14, "#fff", "#5A2A9E", 5) + (v ? gAt(-58, -2, 1.5, com32(1)) + tt9("comma", 22, 10, 28, K19, 800) : tt9("no comma", 0, 10, 28, K19, 800)) + "</g></g></g>"; }).join(""));
    [1, 0].forEach(function (v) { $("ky" + v).addEventListener("click", function () { hit(v); }); });
    function hit(v) {
      if (!can28(my, S)) return; S.busy = true; hush(); kick6("kyb" + v, "hit31", T(240));
      if (!!v === need) { S.over = true; if (v) sheet(1); else sheet(1); bot({ cork: 1 }); SFX.ding(); SFX.chime(); confetti(12); mark(!miss, rcq31(it, "mb-")); ok31(v ? "<b>" + full[id] + ",</b>" : "no comma"); return later(function () { if (r + 1 >= R4.length) return throw32(done); playG4(r + 1, done, false); }, T(1300)); }
      miss = true; bot({ cork: 1, pop: 1 }); kick6("btb", "whirl32", T(1300)); SFX.pop(); SFX.boing(); later(function () { bot({ cork: 0, leak: 1 }); var x = D.X["w" + id]; bad(x[1], x[2]); say(x[0], function () { bot({ cork: 0 }); S.busy = false; sayAll(keys.concat(["dec"])); }); }, T(1300));
    }
    window.__d = function () { return { can: can28(my, S), id: id, w: need ? 1 : 0, Y: { 1: 66 + KEY.indexOf(1) * 88, 0: 66 + KEY.indexOf(0) * 88 }, X: 462, r: r, over: S.over }; };
    S.busy = false; say("dec");
  }
  function throw32(done) { // the finished letter, then into the sea with it
    run++; var my = run, gone = false, m = my32(); gtitle.innerHTML = "<b>🍾 My Bottle</b><span>我的漂流瓶出发啦！</span>";
    world(beach32({ t: "sunset", lh: 540, on: 1 }) + gAt(196, 124, 1, myl32({ fs: 24, w: 310, put: { g: 1, c: 1 } }).h) + '<g id="bt" class="tapc pk10"><g id="btb" transform="translate(440 286)"><g class="bob28">' + gAt(0, 0, 1.25, bot32({ cork: 1 })) + "</g></g>" + '<rect x="350" y="236" width="180" height="90" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("Your letter is ready! <b>Tap the bottle!</b>", "信写好了！点一点瓶子，把它寄出去！"); say("fly");
    $("bt").addEventListener("click", function () { if (my !== run || locked() || gone) return; gone = true; SFX.whoosh(); var e = $("btb"); hop31("btb", [440, 286], [300, 214], 120, T(1000), function () { SFX.spl32(); e.setAttribute("transform", "translate(300 214) scale(.42)"); in28("fx", gAt(300, 214, 0.8, splash17(0, 0))); say("bye", function () { mail32(done); }); }); });
    window.__q = function () { return { can: my === run && !gone, P: [440, 286], open: gone, id: "throw" }; };
  }
  function hop31(id, a, b, hgt, ms, cb) { var my = run, t0 = 0; function f(t) { if (my !== run) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / ms), e = $(id); if (!e) return; e.setAttribute("transform", "translate(" + (a[0] + (b[0] - a[0]) * q).toFixed(1) + " " + (a[1] + (b[1] - a[1]) * q - hgt * 4 * q * (1 - q)).toFixed(1) + ") rotate(" + (q * 360).toFixed(0) + ")"); if (q < 1) window.requestAnimationFrame(f); else cb(); } window.requestAnimationFrame(f); }

  /* ---------- the clues between the games ---------- */
  function clue31(i, cb) { return [clue1, clue2, clue3][i](cb); }
  function cT31(t, zh) { gtitle.innerHTML = "<b>🔍 " + t + "</b><span>" + zh + "</span>"; }
  function nx32(cb) { nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }
  function clue1(cb) { // how big is the wet mark? Lay three things on it
    run++; var my = run, n = 0, open = false; cT31("Clue 1", "线索一");
    var T3 = [["mo", 64, function () { return mo28({ still: 1 }); }, 1.1, 48], ["crab", 64, function () { return crab21({}); }, 1.1, 24], ["boat", 64, function () { return ship30(); }, 0.6, 24]];
    world(beach32({}) + gAt(350, 165, 1, R30(-226, -150, 452, 300, 8, "#FFFDF2", "#B98A2E", 5) + '<path d="M-190 40 Q-200 -90 -60 -100 Q90 -130 180 -40 Q210 60 90 100 Q-60 130 -150 96 Q-186 80 -190 40Z" fill="#A9D6F5"' + s19("#5B8FC0", 5) + "/>") + '<g id="on"></g>' + T3.map(function (t, i) { return '<g id="t3' + i + '" class="tapc pk10"><g transform="translate(62 ' + (62 + i * 104) + ')">' + R30(-50, -46, 100, 92, 12, "#fff", "#FFB020", 5) + gAt(0, i === 0 ? 38 : i === 1 ? 24 : 32, i === 0 ? 0.74 : i === 1 ? 0.8 : 0.36, t[2]()) + "</g></g>"; }).join("") + '<g id="fx" pointer-events="none"></g>');
    pn31("<b>What is as big as the mark?</b> Try all three!", "什么东西和这个湿印子一样大？三个都点一点！"); say("c1"); var was = {};
    T3.forEach(function (t, i) { $("t3" + i).addEventListener("click", function () { if (my !== run || locked() || open) return; SFX.pop(); in28("on", '<g class="pop28">' + gAt(350, i === 2 ? 206 : i === 0 ? 216 : 190, i === 2 ? 0.9 : 1.1, t[2]()) + "</g>"); if (!was[i]) { was[i] = 1; n++; } if (n < 3) return; open = true; later(function () { in28("on", '<g class="pop28">' + gAt(350, 206, 0.9, ship30()) + "</g>"); say("c1b", function () { nx32(cb); }); }, T(700)); }); });
    window.__q = function () { var i = [0, 1, 2].filter(function (z) { return !was[z]; })[0]; return { can: my === run && n < 3, P: [62, 62 + (i || 0) * 104], open: open }; };
  }
  function clue2(cb) { // the raft sinks; something very big lifts it up
    run++; var my = run, n = 0, open = false; cT31("Clue 2", "线索二");
    function raft(ink) { return ORD.map(function (k, j) { return gAt(0, j * 24 - 48, 0.74, plank32(k, "", { w: 260 })); }).join("") + (ink ? '<g class="pop28">' + gAt(46, -8, 1, '<path d="M-26 0 Q-34 -22 -10 -20 Q0 -36 12 -20 Q36 -22 28 0 Q36 18 14 16 Q2 32 -8 16 Q-34 20 -26 0Z" fill="#1E2A4A"/><circle cx="40" cy="-14" r="5" fill="#1E2A4A"/><circle cx="36" cy="18" r="4" fill="#1E2A4A"/>') + "</g>" : "") + gAt(-40, -50, 1, mo28({ still: 1, face: "o" })); }
    world(sea32({ t: "storm" }) + '<g id="dp"></g><g id="rf" class="mv" style="transform:translate(300px,200px)"><g id="rfb">' + raft() + '</g></g><g id="fr">' + front32("storm", 250) + '</g><rect id="pad" class="tapc pk10" width="600" height="330" fill="#fff" fill-opacity="0"/><g id="fx" pointer-events="none"></g>');
    pn31("<b>Help Mo!</b> Tap, tap, tap!", "木筏要沉了！快点几下，帮帮 Mo！"); say("c2");
    $("pad").addEventListener("click", function () { if (my !== run || locked() || n >= 4) return; n++; SFX.spl32(); kick6("rfb", "jmp31", T(300)); if (n < 4) return moveTo("rf", 300, 200 + n * 12, 0, T(300)); SFX.don31(); in28("dp", '<g class="rise32">' + gAt(290, 262, 1.35, deep32(1, "#16275C")) + "</g>"); later(function () { moveTo("rf", 300, 146, 0, T(900)); SFX.whoosh(); }, T(500)); later(function () { in28("rfb", raft(1)); say("c2b", function () { open = true; in28("dp", ""); moveTo("rf", 300, 196, 0, T(700)); nx32(cb); }); }, T(1500)); });
    window.__q = function () { return { can: my === run && n < 4, P: [300, 200], open: open }; };
  }
  function clue3(cb) { // hello! A water jet as high as the lighthouse
    run++; var my = run, n = 0, open = false; cT31("Clue 3", "线索三");
    world(sea32({ t: "night", lh: 470, on: 1 }) + '<g id="jet"></g><g class="bob28">' + [0, 1, 2, 3, 4].map(function (i) { return '<circle cx="' + (156 + i * 22) + '" cy="' + (238 - (i % 2) * 12) + '" r="11" fill="#BFE6FF"' + s19("#2F7FC4", 3.4) + "/>"; }).join("") + "</g>" + front32("night", 262) + gAt(330, 322, 1, mo28({ still: 1 })) + '<rect class="tapc pk10" id="pad" x="90" y="60" width="220" height="250" fill="#fff" fill-opacity="0"/><g id="fx" pointer-events="none"></g>');
    pn31("<b>Say hello!</b> Tap the bubbles!", "跟它打个招呼！点三下泡泡！"); say("c3");
    $("pad").addEventListener("click", function () { if (my !== run || locked() || n > 2) return; n++; SFX.whoosh(); SFX.glub(); in28("jet", spout32(200, 236, [50, 100, 166][n - 1])); if (n < 3) return; SFX.cheer(); in28("fx", gAt(330, 200, 1, splash17(0, 0))); later(function () { say("c3b", function () { open = true; nx32(cb); }); }, T(600)); });
    window.__q = function () { return { can: my === run && n < 3, P: [200, 226], open: open }; };
  }
  function mail32(done) { // clue 4: the answer in the bottle
    run++; var my = run, op = false; cT31("Clue 4", "线索四"); pn31("The bottle is back! <b>Tap it!</b>", "瓶子回来了！点一点，打开它！");
    world(beach32({ t: "night", lh: 540, on: 1 }) + '<g id="ml" class="tapc pk10"><g transform="translate(270 270)"><g class="bob28">' + gAt(0, 0, 1.5, bot32({ cork: 1 })) + '</g></g><rect x="150" y="210" width="240" height="116" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>'); SFX.ding(); say("m1");
    $("ml").addEventListener("click", function () { if (my !== run || locked() || op) return; op = true; SFX.pop(); $("ml").innerHTML = '<g class="pop28">' + gAt(270, 160, 1, let32({ g: "Dear Friend", b: ["I am very big.", "May I come?"], c: "Your friend", n: "" }, { fs: 28, w: 400, put: { g: 1, c: 1 }, smear: 1 }).h) + "</g>"; pn31("<b>I am very big. May I come?</b>", "神秘的写信人回信了！听一听。"); say("c4", function () { end31(done); }); });
    window.__q = function () { return { can: my === run && !op, P: [270, 270], open: op, id: "mail" }; };
  }
  function end31(done) { // turn the lamp: an eye, a tail, the whole whale; then the one who holds the pen
    run++; var my = run, n = 0, open = false, wt = false, m = my32(), PT = [[330, 236], [520, 224], [420, 206], [130, 244]]; gtitle.innerHTML = "<b>💡 Who is it?</b><span>写信人到底是谁？</span>";
    function scene() {
      var b = n < 3 ? (n ? [n === 1 ? 330 : 520, 200, 62] : null) : [420, 190, 120], h = sea32({ t: "night", lh: 90, on: 1, beam: b });
      if (n === 1) h += gAt(344, 216, 0.52, '<g class="pop28">' + eye32() + "</g>"); if (n === 2) h += '<g class="pop28">' + gAt(410, 250, 1, '<path d="M66 40 Q100 -20 104 -40 Q70 -48 66 -82 Q96 -88 118 -62 Q136 -90 168 -84 Q164 -50 132 -40 Q134 10 130 40Z" fill="' + W32[0] + '"' + s19(W32[1], 5) + "/>") + "</g>";
      if (n >= 3) h += gAt(n >= 5 ? 440 : 410, n >= 5 ? 168 : 206, n >= 5 ? 0.92 : 1.02, '<g class="pop28">' + whale32({ sp: 70, face: n === 3 ? "o" : "" }) + "</g>"); h += front32("night", 262); if (n >= 4) h += gAt(n >= 5 ? 116 : 150, 322, n >= 5 ? 1.15 : 1.35, '<g class="pop28">' + octp32({}) + "</g>");
      if (n >= 5) h += '<g class="pop28">' + gAt(/kite/.test(m.b) ? 290 : 400, /kite/.test(m.b) ? 230 : 326, /kite/.test(m.b) ? 1.2 : /cake/.test(m.b) ? 1.7 : 1.35, gift32(m.b)) + "</g>"; return h;
    }
    function glint() { return n > 3 ? "" : '<g id="gl" class="tapc pk10"><g transform="translate(' + PT[n].join(" ") + ')">' + (n === 3 ? '<g class="bob28">' + [0, 1, 2, 3].map(function (i) { return '<circle cx="' + (-30 + i * 20) + '" cy="' + (i % 2 ? -12 : 0) + '" r="10" fill="#BFE6FF"' + s19("#2F7FC4", 3.4) + "/>"; }).join("") + "</g>" : '<g class="glp21"><circle cx="-12" r="8" fill="#FFF3B0"/><circle cx="14" cy="-3" r="8" fill="#FFF3B0"/></g>') + hit20(130, 90) + "</g></g>"; }
    function draw(g) { in28("bg", scene()); in28("gg", g ? glint() : ""); if (g && $("gl")) $("gl").addEventListener("click", tap); }
    world('<g id="bg"></g><g id="gg"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Turn the lamp!</b> Tap the lights in the water!", "转动灯塔的灯！点一点水里的亮光！"); draw(1); say("end");
    function tap() {
      if (my !== run || locked() || wt) return; wt = true; hush(); n++; SFX.whoosh(); draw();
      if (n < 3) { SFX.don31(); say(n === 1 ? "e1" : "e2", done9(my, function () { wt = false; draw(1); })); return; }
      if (n === 3) { SFX.cheer(); confetti(30); panel.querySelector(".task").innerHTML = "It is a <b>big blue whale</b>!<small>是一头大蓝鲸！</small>"; sayAll(["e3", "e3w", "e4"], done9(my, function () { wt = false; draw(1); panel.querySelector(".task").innerHTML = "But who holds the <b>pen</b>? Tap the bubbles!<small>鲸鱼没有手，是谁拿的笔？点一点泡泡！</small>"; })); return; }
      SFX.cheer(); confetti(50); panel.querySelector(".task").innerHTML = "The <b>whale</b> tells the letter, the <b>octopus</b> writes it!<small>鲸鱼说，章鱼写！</small>";
      sayAll(["e5", "y" + (my17.g || "wha")], function () { if (my !== run) return; n = 5; draw(); SFX.don31(); confetti(30); say(/drum/.test(m.b) ? "gd" : /cake/.test(m.b) ? "gc" : "gk", function () { open = true; nextBtn(function () { song31(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); });
    }
    window.__p = function () { return { can: my === run && !wt && n < 4, open: open, S: PT[Math.min(n, 3)], n: n, m: m }; };
  }
