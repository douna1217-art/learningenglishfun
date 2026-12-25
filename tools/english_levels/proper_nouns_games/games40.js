  /* ---------- a card with a choice, at the places o.X (all at the height o.y) ---------- */
  function pick37(o) {
    run++; var my = run, done = false; gtitle.innerHTML = "<b>" + o.t[0] + "</b><span>" + o.t[1] + "</span>"; var w = o.w, H = o.h, y = o.y;
    world(o.bg + o.O.map(function (v, i) { return '<g class="tapc pk10" data-i="' + i + '" transform="translate(' + o.X[i] + " " + y + ')"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="14" fill="#fff"' + s19("#FFB020", 5) + "/>" + o.pic(v, i) + "</g>"; }).join("") + '<g id="fx"></g>');
    pn31(o.t[2], o.t[3]); say(o.k);
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked() || done) return; done = true; hush(); SFX.chime(); var v = o.O[+e.getAttribute("data-i")]; e.querySelector("rect").setAttribute("stroke", "#1F9E5A"); e.querySelector("rect").setAttribute("fill", "#DDF7E8"); say(o.say(v), function () { o.cb(v); }); }); });
    window.__k = function () { return { can: my === run && !done, X: o.X, Y: y, k: o.k }; };
  }
  // runs f(u) from 0 to 1 in ms, then cb
  function run37(ms, f, cb) { var my = run, l = 0, g = 0; function s(t) { if (my !== run) return; if (!paused && l) g += t - l; l = t; if (paused) return window.requestAnimationFrame(s); var u = Math.min(1, g / Math.max(1, ms)); f(u); if (u < 1) window.requestAnimationFrame(s); else if (cb) cb(); } window.requestAnimationFrame(s); }
  function ends37(id, i, f) { var e = $(id + i); if (e) e.addEventListener("click", function () { f(i); }); }
  function es39(u) { return u * u * (3 - 2 * u); }
  SFX.pop39 = function () { beepX(900, 0, 0.05, "sine"); beepX(1500, 0.03, 0.07, "sine"); };
  SFX.bang40 = function () { var c = ac(); SFX.boom19(); if (c) hit4(c, c.destination, c.currentTime, "lowpass", 900, 0.4, 0.9); };
  SFX.kick40 = function () { var c = ac(); beepX(160, 0, 0.3, "sine"); if (c) hit4(c, c.destination, c.currentTime, "bandpass", 800, 0.08, 0.6); };
  SFX.zoom40 = function () { var c = ac(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(1100, t + 0.35); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.09, t + 0.08); g.gain.linearRampToValueAtTime(0.0001, t + 0.4); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.42); };
  SFX.call40 = function () { [660, 880].forEach(function (f, i) { beepX(f, i * 0.12, 0.14, "triangle"); }); };
  function X40(n) { return n === 2 ? [180, 420] : [104, 300, 496]; }
  function pos40(id, x, y, s, r) { var e = $(id); if (e) e.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + (s === undefined ? 1 : s) + ")" + (r ? " rotate(" + r.toFixed(1) + ")" : "")); }

  /* ================= game 1: Loudspeaker. The screen shows a player; the right word calls only this one, and there is a goal ================= */
  function playG1(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, X, miss = false, YS = 276, tk = 0;
    world(std40() + '<g id="sc"></g><g id="bl"></g><g id="gl"></g><g id="pl"></g><g id="sp"></g><g id="fx" pointer-events="none"></g>');
    function balls(n) { in28("bl", [0, 1, 2, 3].map(function (i) { return gAt(26, 30 + i * 40, 1, i < n ? bal40() : '<circle r="16" fill="#C9D2E8"' + s19("#7E8CB0", 4) + "/>"); }).join("")); }
    function screen(shut) { in28("sc", gAt(300, 92, 1, scr40(it.w, shut))); }
    // the name tag stays open for a moment, then the child has to remember it
    function open() { var k = ++tk; screen(0); later(function () { if (k === tk && !S.busy) screen(1); }, T(3200)); }
    function speakers(on) { in28("sp", O.map(function (t, i) { return btn40("ls" + i, X[i], YS, wsp40(t), 194, 98); }).join("")); X.forEach(function (x, i) { ends37("ls", i, go); }); }
    function ask(pre) { S.busy = false; open(); speakers(); sayAll((pre || []).concat(["q1_" + it.w])); }
    function item() { it = R1[r]; O = shuffle(it.opts.slice()); X = X40(O.length); miss = false; S.over = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("pl", ""); in28("gl", ""); balls(r); ask(first && !S.told ? ["i1"] : []); S.told = 1; }
    function runner(w, a, b, ms, cb, id) { id = id || "rn"; run37(T(ms), function (u) { pos40(id, a + (b - a) * u, 318, a > b ? 1 : 1); }, cb); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; tk++; hush(); note(""); var t = O[i], g = it.g, all = N40.filter(function (n) { return KD40[n][0] === (g === "girl" ? 1 : 0); }); SFX.call40();
      in28("sp", gAt(X[i], YS, 1, wsp40(t, { on: 1 }))); say("y_" + t);
      later(function () {
        in28("sp", gAt(98, 226, 0.01, "")); if (t === it.w) return goal(t); miss = true; screen(0); if (t === g) return heap(all); wave(t);
      }, T(850));
    }
    function goal(w) {
      S.over = true; screen(0); mark(!miss, rcq31(it, "sp-")); ok31("<b>" + w + "</b>"); in28("gl", gAt(504, 318, 1.12, goal40()) + '<g id="kp" transform="translate(548 316) scale(.9)">' + pig37({ arm: "up", face: "o" }) + "</g>");
      in28("pl", '<g id="rn" transform="translate(-60 318)">' + sid40(w, { run: 1 }) + '</g><g id="bo" transform="translate(-20 302)">' + bal40() + "</g>");
      run37(T(1000), function (u) { pos40("rn", -60 + 330 * u, 318); pos40("bo", -14 + 330 * u + 8 * Math.sin(u * 20), 302, 1, u * 900); }, function () {
        SFX.kick40(); var hi = [40, 96, 20, 130][r % 4], ty = [292, 250, 296, 262][r % 4];
        run37(T(560), function (u) { pos40("bo", 316 + 246 * u, 302 + (ty - 302) * u - hi * 4 * u * (1 - u), 1, 900 * u); pos40("kp", 548 - 50 * u, 316 - (r % 2 ? 6 : 34) * Math.sin(u * 3), 0.9, (r % 2 ? 1 : -1) * 76 * u); }, function () {
          SFX.cheer(); confetti(20); say("goal"); balls(r + 1); in28("pl", gAt(300, 318, 1.1, '<g class="hop38">' + kid40(w, { arm: "up" }) + "</g>") + gAt(562, ty, 1, '<g class="bobp34">' + bal40() + "</g>")); sparkle(552, 270, true);
          later(function () { r++; if (r >= R1.length) { confetti(40); return later(done, T(900)); } item(); }, T(1700)); }); });
    }
    function heap(A) {
      in28("pl", A.map(function (n, i) { return '<g id="h' + i + '" transform="translate(-80 318)">' + sid40(n, { run: 1 }) + "</g>"; }).join("")); SFX.zoom40();
      run37(T(1100), function (u) { A.forEach(function (n, i) { pos40("h" + i, -80 - i * 74 + (380 + i * 62) * es39(u), 318, 1.05); }); }, function () {
        SFX.boing(); in28("pl", gAt(300, 316, 0.94, '<g class="sqz39">' + pil40(A) + "</g>")); later(function () { say(wrong33("e1_" + it.g), function () { in28("pl", ""); ask(); }); }, T(500)); });
    }
    function wave(n) {
      in28("pl", '<g id="rn" transform="translate(-60 318)">' + sid40(n, { run: 1 }) + "</g>");
      run37(T(800), function (u) { pos40("rn", -60 + 360 * es39(u), 318, 1.1); }, function () {
        SFX.pop(); in28("pl", '<g id="rn" transform="translate(300 318) scale(1.1)">' + gAt(0, 0, 1, '<g class="wob39">' + kid40(n, { arm: "wave" }) + "</g>") + gAt(74, -28, 1, tag40(n, { fs: 30 })) + "</g>");
        later(function () { say(wrong33("e1_" + n), function () { in28("pl", '<g id="rn" transform="translate(300 318)"><g transform="scale(-1 1)">' + sid40(n, { run: 1 }) + "</g></g>"); run37(T(600), function (u) { pos40("rn", 300 - 380 * u, 318, 1.1); }); ask(); }); }, T(500)); });
    }
    pn31("<b>Call the missing player!</b> Tap a loudspeaker!", "看大屏幕，记住名字，再点一个大喇叭！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); open(); say("q1_" + it.w); });
    window.__a = function () { return { can: can28(my, S), X: X, Y: YS, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q1_" + it.w }; };
    item();
  }

  /* ================= game 2: T-shirt Cannon. One letter goes into the cannon; its size decides the size of the shirt ================= */
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, miss = false, X = [252, 372], Y = 270, CX = 74, CY = 318, MX = CX + 78, MY = CY - 104, B3 = ["Ben", "Sam", "Max"], KX = 520, KS = 1.75;
    world(std40() + '<g id="kd"></g><g id="cn"></g><g id="sh"></g><g id="lt"></g><g id="wh"></g><g id="fx" pointer-events="none"></g>');
    function kids(o) { in28("kd", it.com ? B3.map(function (n, i) { return gAt([452, 510, 568][i], 318, 1, '<g class="hop38" style="animation-delay:-' + i * 0.2 + 's">' + kid40(n, o || { arm: "up" }) + "</g>"); }).join("") : kid1(o || { arm: "wave" })); }
    function cannon(o) { in28("cn", gAt(CX, CY, 0.94, can40(o))); }
    function shirt(full) { in28("sh", '<g id="ts" transform="translate(300 112) scale(1.6)">' + sht40(it, full) + "</g>"); }
    function letters() { in28("lt", O.map(function (t, i) { return btn40("lb" + i, X[i], Y, '<g id="lg' + i + '">' + lbl40(t) + "</g>", 104, 104); }).join("")); X.forEach(function (x, i) { ends37("lb", i, go); }); }
    function ask(pre) { in28("wh", ""); kids(); cannon(); shirt(0); letters(); S.busy = false; sayAll((pre || []).concat(["q2_" + it.w])); }
    function item() { it = R2[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); ask(first && !S.told ? ["i2"] : []); S.told = 1; }
    function shot(sz, txt, cb) { // the shirt goes into the barrel, the cannon shakes, bang
      run37(T(420), function (u) { pos40("ts", 300 + (MX - 300) * u, 112 + (MY - 112) * u, 1.6 - 1.25 * u, -60 * u); }, function () { in28("sh", ""); cannon({ shake: 1 }); SFX.eng40(); later(function () {
        SFX.bang40(); cannon(); in28("fx", gAt(MX + 14, MY - 10, 1.1, smk40(1))); in28("sh", '<g id="ts">' + (txt ? sht40(it, 1) : sz === "tiny" ? tsh40() : shr40("", shp40(it))) + "</g>");
        run37(T(720), function (u) { pos40("ts", MX + (sz === "tiny" ? KX - MX : 350) * u, MY + (sz === "tiny" ? 318 - KS * 45 - MY : 40) * u - 130 * 4 * u * (1 - u) * 0.5, (sz === "tiny" ? 1 : 0.35) + (sz === "tiny" ? 0 : sz === "tent" ? 2 : 0.5) * u, 360 * u); }, function () { in28("sh", ""); in28("fx", ""); cb(); }); }, T(520)); });
    }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var t = O[i], ok = t === it.ans; SFX.pop39();
      in28("lt", gAt(X[1 - i], Y, 0.86, '<g class="pop28">' + lbl40(O[1 - i]) + "</g>") + '<g id="lf">' + lbl40(t, 1) + "</g>");
      if (ok) { S.over = true; mark(!miss, rcq31(it, "ts-")); var W = wd20(it.w.slice(1), 30);
        return arc34("lf", [X[i], Y], [300 - 1.6 * (W + 36) / 2 + 24, 130], 20, T(330), function () { in28("lt", ""); shirt(1); SFX.ding(); ok31("<b>" + it.w + "</b>"); say("q2_" + it.w); sparkle(300, 110, true);
          later(function () { shot("fit", 1, wear); }, T(900)); }); }
      miss = true; arc34("lf", [X[i], Y], [MX, MY], 40, T(380), function () { in28("lt", ""); shot(it.com ? "tent" : "tiny", 0, it.com ? tent : tiny); });
    }
    function wear() {
      SFX.cheer(); in28("kd", ""); in28("cn", ""); var n = it.com ? "Sam" : it.w, sd = it.com ? ["Ben", "Max"] : [];
      in28("wh", gAt(300, 324, 1, '<g class="sqz39"><g class="hop38">' + gAt(0, 0, 2.15, kid40(n, { arm: "up" })) + gAt(0, -84, 0.98, sht40(it, 1)) + "</g></g>") + sd.map(function (q, i) { return gAt(i ? 500 : 100, 318, 1.15, '<g class="hop38" style="animation-delay:-.2s">' + kid40(q, { arm: "up" }) + "</g>"); }).join("")); confetti(18);
      later(function () { r++; if (r >= R2.length) { SFX.cheer(); confetti(40); return later(done, T(900)); } item(); }, T(1900));
    }
    // the tiny shirt keeps its size everywhere: far too small on the child, just right for little Mo
    function kid1(o, c) { return gAt(KX, 318, KS, '<g class="' + (c || "brt38") + '">' + kid40(it.w, o) + "</g>"); }
    function tiny() {
      SFX.boing(); in28("kd", kid1({ face: "o" }, "none")); in28("wh", gAt(KX, 318 - KS * 45, 1, '<g class="sqz39">' + tsh40() + "</g>")); in28("fx", gAt(KX - 92, 112, 1, '<g class="pop28">' + tt9("?", 0, 0, 74, "#7A3FD0", 800) + "</g>"));
      later(function () {
        in28("fx", ""); in28("sh", gAt(346, 318, 0.68, '<g class="hop38">' + mo37() + "</g>")); in28("wh", '<g id="ty">' + tsh40() + "</g>"); SFX.whoosh();
        arc34("ty", [KX, 318 - KS * 45], [346, 300], 50, T(560), function () {
          in28("kd", kid1({})); in28("sh", ""); in28("wh", gAt(346, 318, 1, '<ellipse cy="2" rx="46" ry="7" fill="#B8543A"/><g class="chc38">' + gAt(0, 0, 0.68, mo37()) + gAt(0, -18, 1, tsh40()) + "</g>") + note19(282, 254, "#8C5BD9", 1.4) + note19(408, 250, "#E5533D", 1.4)); if (SFX.squeak) SFX.squeak();
          say(wrong33("e2_" + it.w), function () { in28("sh", ""); ask(); }); });
      }, T(1300));
    }
    function tsh40() { return '<g transform="scale(.45 .315)">' + shr40("", shp40(it)) + "</g>"; }
    function tent() {
      SFX.shut38(); in28("kd", ""); in28("wh", gAt(372, 322, 1, '<g class="wob39">' + gAt(-46, 0, 1.2, kid40("Sam", {})) + gAt(-4, 0, 1.2, kid40("Ben", {})) + gAt(42, 0, 1.2, kid40("Max", {})) + gAt(0, -128, 2.15, shr40("", shp40(it))) + "</g>"));
      later(function () { say(wrong33("e2_" + it.w), function () { ask(); }); }, T(900));
    }
    pn31("<b>Load the right letter!</b>", "听一听，衣服给谁？点一个字母，装进大炮！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q2_" + it.w); });
    window.__b = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q2_" + it.w }; };
    item();
  }
  SFX.eng40 = function () { for (var i = 0; i < 6; i++) beepX(70 + i * 14, i * 0.08, 0.1, "sawtooth"); };

  /* ================= game 3: Catch the Blur. Three lanes with words; the right lane has a hurdle, the others something soft ================= */
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, O, miss = false, ME = "Mia", RX = 96, p = 0, v = 0.05, ln = 1, bx = 540, by = LY40[1], ry = LY40[1], last = 0, CXW = 344, X = [CXW, CXW, CXW], YY = LY40.map(function (y) { return y - 30; });
    var BX = [540, 500, 455, 400, 340];
    world('<g id="tr"></g><g id="bn"></g><g id="ob"></g><g id="zp"></g><g id="rn"></g><g id="of"></g><g id="gt"></g><g id="fx" pointer-events="none"></g>');
    function banner() { var a = it.any, t = a ? "any boy" : "one special person"; in28("bn", gAt(300, 33, 0.9, '<g class="pop28">' + R30(-wd20(t, 38) / 2 - 58, -30, wd20(t, 38) + 116, 60, 14, a ? K40.com[2] : K40.pro[2], a ? K40.com[0] : K40.pro[0], 6) + tt9("🔎", -wd20(t, 38) / 2 - 26, 12, 32) + tt9(t, 18, 13, 38, a ? K40.com[1] : K40.pro[1], 800) + "</g>")); }
    function me(k, o) { in28("rn", '<g id="rp">' + (k === "f" ? '<g class="wob39">' + kid40(ME, o || {}) + "</g>" : sid40(ME, Object.assign({ run: 1 }, o))) + "</g>"); place(); }
    var hx = RX, hy = 0, rot = 0;
    function place() { pos40("rp", hx, ry - hy, 0.86, rot); pos40("zb", bx, by - 34, 0.62); }
    function loop(t) { if (my !== run) return; var dt = Math.min(60, t - (last || t)); last = t; if (!paused) { p += dt * v * (FAST ? 5 : 1); in28("tr", trk40(p)); } window.requestAnimationFrame(loop); }
    function gates() { X = [CXW, CXW, CXW]; in28("gt", O.map(function (t, i) { return btn40("gw" + i, X[i], YY[i], '<g id="gi' + i + '">' + R30(-98, -34, 196, 68, 12, "#fff", "#FFB020", 6) + tt9(t, 0, 14, 42, K19, 800) + "</g>", 206, 78); }).join("")); X.forEach(function (x, i) { ends37("gw", i, go); }); }
    function read(pre) { var k = ++S.rd || (S.rd = 1); sayAll(pre, function () { (function nx(i) { if (i > 2 || S.rd !== k || S.busy) return; var e = $("gi" + i); if (e) e.classList.add("bp39"); say("w_" + O[i], function () { var q = $("gi" + i); if (q) q.classList.remove("bp39"); nx(i + 1); }); })(0); }); }
    function qk() { return it.any ? "q3_any" : "q3_one"; }
    function ask(pre) { v = 0.05; hx = RX; hy = 0; rot = 0; me(); in28("ob", ""); in28("of", ""); gates(); S.busy = false; read((pre || []).concat([qk()])); }
    function item() { it = R3[r]; O = shuffle(it.opts.slice()); miss = false; S.over = false; bx = BX[r]; if (bx < 470) bx = 520; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); panel.querySelector(".task").innerHTML = "<b>Catch the blur!</b> Tap " + (it.any ? "the word for <b>any boy</b>!" : "the name of <b>one special person</b>!") + "<small>" + (it.any ? "这次换一换：哪个词可以是任何一个男孩？" : "哪个词是一个人自己的名字？点那条跑道！") + "</small>"; banner(); ask(first && !S.told ? ["i3"] : []); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); var t = O[i], ok = t === it.w, a = ry, b = LY40[i], bb = by, nb = LY40[(i + 1) % 3]; SFX.zoom40(); v = 0.55;
      each(document.querySelectorAll("#gt > g"), function (e, k) { if (k !== i) e.style.display = "none"; });
      if (ok) { S.over = true; mark(!miss, rcq31(it, "bl-")); ok31("<b>" + t + "</b>"); say("y_" + t); SFX.ding(); }
      run37(T(420), function (u) { ry = a + (b - a) * es39(u); by = bb + (b - bb) * es39(u); bx = bx + (560 - bx) * u * 0.2; pos40("gw" + i, 0, 0, 1); place(); }, function () {
        in28("gt", ""); if (ok) return jump(i); miss = true; (O.indexOf(t) + r) % 2 ? tramp(i) : pool(i);
      });
    }
    function jump(i) {
      in28("ob", '<g id="hd">' + gAt(0, 0, 1.05, hrd40()) + "</g>"); var x0 = 700, near = BX[r + 1], b0 = bx;
      run37(T(1250), function (u) { var x = x0 - 760 * u; pos40("hd", x, ry - 2); var d = (x - RX) / 130; hy = Math.abs(d) < 1 ? 62 * (1 - d * d) : 0; bx = b0 + (near - b0) * u; place(); }, function () {
        in28("ob", ""); hy = 0; if (r + 1 < R3.length) { v = 0.3; return later(function () { r++; item(); }, T(700)); }
        near4();
      });
    }
    function near4() { // the last meters: nearly
      in28("bn", ""); me("s", { grab: 1, face: "o" }); var h0 = hx, b0 = bx; v = 0.7; SFX.zoom40();
      run37(T(1300), function (u) { hx = h0 + (258 - h0) * es39(u); bx = b0 + 14 * Math.sin(u * 20); place(); }, function () {
        SFX.whoosh(); var b1 = bx, y1 = by; in28("fx", '<g id="fe">' + gAt(0, 0, 0.9, ftr39()) + "</g>"); me("s", { run: 0, face: "o" }); v = 0; run37(T(420), function (u) { bx = b1 + 420 * u; place(); });
        say("near"); run37(T(1900), function (u) { pos40("fe", b1 + 60 + 46 * Math.sin(u * 9), y1 - 150 + 128 * u, 1, 34 * Math.sin(u * 9 + 1)); }, function () { later(done, T(900)); });
      });
    }
    function pool(i) {
      in28("ob", '<g id="hd">' + poo40b() + "</g>"); in28("of", '<g id="hf">' + poo40f() + "</g>"); var x0 = 720;
      run37(T(900), function (u) { var x = x0 + (190 - x0) * u; pos40("hd", x, ry); pos40("hf", x, ry); bx = Math.min(560, bx + 1); place(); }, function () {
        v = 0; run37(T(420), function (u) { hx = RX + 94 * u; hy = 70 * 4 * u * (1 - u) * 0.6; place(); }, function () { SFX.spl34(); me("f", { arm: "up", face: "o", foam: 1 }); sparkle(190, ry - 40); expl(i); }); });
    }
    function tramp(i) {
      in28("ob", '<g id="hd">' + trp40() + "</g>"); var x0 = 720;
      run37(T(900), function (u) { pos40("hd", x0 + (190 - x0) * u, ry); bx = Math.min(560, bx + 1); place(); }, function () {
        v = 0; run37(T(360), function (u) { hx = RX + 94 * u; hy = 18 * u + 60 * 4 * u * (1 - u) * 0.6; place(); }, function () { SFX.boing(); me("f", { arm: "up", face: "o" });
          run37(T(1000), function (u) { hx = 190 - 100 * u; hy = 18 * (1 - u) + 4 * u * (1 - u) * Math.min(190, ry - 110); rot = -360 * u; place(); }, function () { rot = 0; hy = 0; SFX.boing(); place(); expl(i); }); }); });
    }
    function expl(i) { say(wrong33("e3_" + O[i]), function () { bx = Math.min(bx, 540); ask(); }); }
    pn31("<b>Catch the blur!</b>", "追上黑影！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); read([qk()]); });
    in28("zp", '<g id="zb"><g class="zig40">' + zip40() + "</g></g>");
    window.__c = function () { return { can: can28(my, S), X: X, Y: YY, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: qk() }; };
    item(); window.requestAnimationFrame(loop);
  }

  /* ================= game 4: My Funny Sports Day. The child picks who acts, then the first letter; it is acted out; at the end the own film ================= */
  // the picture of sentence i: w = who acts; m: "" they stand and wait | go | tiny | giant (after a wrong letter)
  function fun40(i, w, m) {
    var on = m === "go", P = function (h, c, x, y, s, d) { return gAt(x, y, s, '<g class="' + (c || "") + '"' + (d ? ' style="animation-delay:-' + d + 's"' : "") + ">" + h + "</g>"); }, A = function (o) { return KD40[w] ? kid40(w, o) : pic39(w, Object.assign({ bare: 1 }, o)); };
    var bad = m === "tiny" || m === "giant", ti = 0.42;
    if (i === 0) return std40() + '<ellipse cx="300" cy="306" rx="196" ry="20" fill="#FFD84D"' + s19("#C98A1C", 5) + "/>" + P(A(on ? { arm: "up" } : bad ? { face: "o" } : {}), on ? "chc38" : "", 222, 308, 1.4) + P(kid40("Ben", on || bad ? { arm: "up", face: bad ? "o" : "" } : {}), on ? "chc38" : bad ? "jmb39" : "", 380, 308, m === "tiny" ? ti : 1.5, 0.92) + (on ? note19(300, 150, "#E5533D", 1.4) + note19(130, 170, "#2F6FD6", 1.4) + note19(466, 160, "#8C5BD9", 1.4) : "");
    if (i === 1) { var s = w === "pig" ? 1.35 : 1.45; return std40() + gAt(208, 312, 1.1, trp40()) + gAt(394, 312, 1.1, trp40()) + P(A(on ? { arm: "up" } : bad ? { face: "o" } : {}), on ? "trj40" : "", 208, 290, on ? s * 0.94 : s) + P(kid40("Ann", on || bad ? { arm: "up", face: bad ? "o" : "" } : {}), on ? "trj40" : bad ? "jmb39" : "", 394, 290, m === "tiny" ? ti : on ? 1.28 : 1.35, 0.62); }
    if (i === 2) return std40({ night: 1 }) + '<path d="M206 330 L120 84 H300Z M394 330 L300 84 H480Z" fill="#5A6BA8"/><ellipse cx="300" cy="312" rx="200" ry="15" fill="#FFE98A"/>' + P(kid40(w, { arm: "", face: on || bad ? "o" : "" }), on ? "brt38" : "", m === "giant" ? 128 : 212, 312, 1.42) + (m === "giant" ? "" : gAt(258, 312, 1.35, mic19())) + P(pic39("duck", { face: on ? "o" : "", arm: on ? "up" : "" }), on ? "brt38" : bad ? "wob39" : "", m === "giant" ? 330 : 392, 312, m === "giant" ? 2.45 : 1.5, 0.8) + (m === "giant" ? "" : gAt(336, 312, 1.1, mic19())) + (on ? note19(300, 126, "#FFD84D", 1.4) + note19(130, 150, "#FF9DB5", 1.4) + note19(476, 150, "#8FE0FF", 1.4) : "");
    return std40() + (on ? '<g class="rac40">' + gAt(-74, 312, 1.5, side21(w, { run: 1 })) + gAt(72, 312, 1.42, sid40("Max", { run: 1 })) + "</g>" : P(pic39(w, bad ? { face: "o" } : {}), "", 222, 312, 1.4) + P(kid40("Max", bad ? { arm: "up", face: "o" } : {}), bad ? "jmb39" : "", 380, 312, m === "tiny" ? ti : 1.42));
  }
  function pre40(it, w) { return it.pre.replace("*", w); }
  // the sentence; the first letter of the last name is a box, or the letter t in it
  function gap40(it, w, t, y) {
    if (t === true) { var al = pre40(it, w) + " " + it.w + it.post, aw = wd20(al, 34) + 40, ak = aw > 584 ? 584 / aw : 1; return gAt(300, y, ak, R30(-aw / 2, -31, aw, 62, 14, "#fff", K19, 5) + tt9(al, 0, 12, 34, K19, 800)); }
    var fs = 34, a = pre40(it, w), b = it.w.slice(1) + it.post, A = wd20(a, fs), B = wd20(b, fs), G = t === true ? wd20(it.w.charAt(0), 34) : 38, W = A + 12 + G + 3 + B + 36, k = W > 584 ? 584 / W : 1, x = -W / 2 + 18, gx = x + A + 12; my17.gp = [300 + (gx + G / 2) * k, y];
    return gAt(300, y, k, R30(-W / 2, -31, W, 62, 14, "#fff", K19, 5) + tt9(a, x + A / 2, 12, fs, K19, 800) + (t === true ? tt9(it.w.charAt(0), gx + G / 2, 12, fs, K19, 800) : R30(gx, -23, G, 46, 7, "#FFF3B0", "#E08A00", 4) + (t ? tt9(t, gx + G / 2, 12, fs, K19, 800) : "")) + '<text x="' + (gx + G + (t === true ? 0 : 4)) + '" y="12" font-size="' + fs + '" font-weight="800" fill="' + K19 + '" style="font-family:Fredoka,sans-serif">' + b + "</text>");
  }
  function own40() { return my17.e && my17.e.length === 4 ? my17.e : ["cow", "frog", "Kim", "dog"]; }
  function wpic40(v) { return KD40[v] ? kid40(v, { arm: "up" }) : pic39(v); }
  function playG4(r, done, first) {
    var it = R4[r]; if (r === 0 || !my17.e) my17.e = [];
    pick37({ t: ["4. My Funny Sports Day · " + (r + 1) + " / 4", "我的搞笑运动会", "<b>You are the film director!</b> Who is in the film? Pick one!", "你是导演！选一个，让谁来表演？"], k: "pwho", O: it.A, X: [166, 434], w: 220, h: 236, y: 172, bg: std40(), pic: function (v) { return gAt(0, 58, /^(frog|pig|dog|cat)$/.test(v) ? 1.55 : 1.25, wpic40(v)) + tt9(v, 0, 101, 38, K19, 800); }, say: function (v) { return "w_" + v; }, cb: function (w) { gapg40(r, w, done); } });
    if (r === 0 && first) sayAll(["i4", "pwho"]);
  }
  function gapg40(r, w, done) {
    run++; var my = run, it = R4[r], S = { busy: false }, miss = false, X = [54, 546], Y = 208, i4 = D.G4.indexOf(it), O = shuffle([it.w[0].toLowerCase(), it.w[0].toUpperCase()]), an = it.w[0], sk = "s_" + it.id + "_" + w;
    title(GAMES[3], (r + 1) + " / 4"); world('<g id="bg"></g><g id="sn"></g><g id="lt"></g><g id="cl"></g><g id="fx" pointer-events="none"></g>');
    function H(t) { in28("sn", gap40(it, w, t, 40)); }
    function letters() { in28("lt", O.map(function (t, i) { return btn40("lb" + i, X[i], Y, '<g class="bobp34">' + lbl40(t) + "</g>", 104, 110); }).join("")); X.forEach(function (x, i) { ends37("lb", i, go); }); }
    function base() { in28("bg", fun40(i4, w, "")); H(); letters(); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.whoosh(); var t = O[i]; in28("lt", ""); in28("fx", '<g id="fy">' + lbl40(t, 1) + "</g>");
      arc34("fy", [X[i], Y], my17.gp, 10, T(420), function () {
        in28("fx", "");
        if (t === an) {
          S.over = true; H(t); mark(!miss, rcq31({ id: it.id, tag: it.tag, q: pre40(it, w) + " ☐" + it.w.slice(1) + it.post + " Which letter?", opts: O, ans: an, vt: pre40(it, w) + " " + it.w + it.post }, "fs-")); ok31("<b>" + it.w + "</b>"); SFX.ding(); my17.e = my17.e.slice(0, r).concat([w]);
          in28("cl", gAt(300, 226, 1.25, '<g class="pop28">' + clp40(1) + "</g>")); later(function () { in28("cl", gAt(300, 226, 1.25, clp40(0))); SFX.shut38(); }, T(450)); later(function () { in28("cl", ""); in28("bg", fun40(i4, w, "go")); snd40(i4, w); }, T(1000));
          return say("act", function () { var t0 = Date.now(); say(sk, function () { later(function () { if (r + 1 >= R4.length) return show40(done); playG4(r + 1, done, false); }, Math.max(T(500), T(4300) - (Date.now() - t0))); }); });
        }
        miss = true; SFX.boing(); in28("bg", '<g class="pop28">' + fun40(i4, w, it.w === "duck" ? "giant" : "tiny") + "</g>"); if (it.w === "duck" && SFX.quack) SFX.quack(); in28("fx", '<g id="fy">' + lbl40(t, 1) + "</g>"); arc34("fy", my17.gp, [X[i], 400], 60, T(700), function () { in28("fx", ""); });
        later(function () { say(wrong33("e4_" + it.w), function () { base(); S.busy = false; say(sk); }); }, T(900));
      });
    }
    base(); pn31("<b>Which letter fits?</b> Tap it!", "句子里少了一个字母，该用哪一个？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say(sk); }); say(sk);
    window.__d = function () { return { can: can28(my, S), id: it.id, O: O, w: an, X: X, Y: Y, r: r, over: S.over, n: sk }; };
  }
  function snd40(i, w) { if (i === 0) SFX.tune ? SFX.tune() : SFX.chime(); else if (i === 1) [0, 0.6, 1.2, 1.8].forEach(function (d) { beepX(300, d, 0.12, "sine"); beepX(520, d + 0.09, 0.14, "sine"); }); else if (i === 2) [523, 587, 659, 784, 659, 784].forEach(function (f, k) { beepX(f, k * 0.25, 0.22, "triangle"); }); else SFX.cheer(); }
  // the film music: a little marching tune (our own), one step = 0.25 s, 32 steps
  var MR40 = [67, 0, 67, 69, 71, 0, 67, 0, 74, 0, 71, 0, 67, 0, 0, 0, 72, 0, 72, 71, 69, 0, 72, 0, 71, 0, 69, 0, 67, 0, 0, 0];
  function mar40(i) { var h = function (n) { return 440 * Math.pow(2, (n - 69) / 12); }; if (MR40[i]) beepX(h(MR40[i]), 0, 0.05, "triangle"); if (i % 4 === 0) beepX(h([43, 50, 43, 50, 48, 43, 50, 43][i / 4]), 0, 0.06, "triangle"); }
  function show40(done) {
    run++; var my = run, E = own40(); gtitle.innerHTML = "<b>🎬 My Funny Sports Day</b><span>我的搞笑运动会</span>"; window.__d = null; window.__f = 0;
    world('<g id="fr"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>Enjoy your own film!</b>", "请欣赏你自己导演的小电影！"); in28("fr", R30(0, 0, 600, 330, 0, "#14264F") + R30(60, 60, 480, 206, 20, "#FFD84D", "#8A5A08", 8) + tt9("My Funny", 300, 146, 66, K19, 800) + tt9("Sports Day", 300, 226, 72, "#C2263F", 800));
    say("film", function () {
      var over = false; (function beat(i) { if (over || my !== run) return; if (!FAST) mar40(i % 32); later(function () { beat(i + 1); }, T(250)); })(0);
      (function next(i) {
        if (i === E.length) { over = true; SFX.cheer(); confetti(50); return later(function () { end40(done); }, T(1800)); }
        var t = Date.now(), it = D.G4[i]; in28("fr", '<g class="pop28">' + fun40(i, E[i], "go") + gap40(it, E[i], true, 40) + "</g>"); window.__f = i + 1; say("s_" + it.id + "_" + E[i], function () { later(function () { next(i + 1); }, Math.max(T(300), T(4400) - (Date.now() - t))); });
      })(0);
    });
  }

  /* ---------- the clues: one tap each, then somebody says: It is not me! ---------- */
  function clu40(n, bg, P, h, en, zh, ok, who, says, wx, cb) {
    run++; var my = run, d = 0, open = false; cT31("Clue " + (n + 1), "线索" + "一二三"[n]); world('<g id="bg">' + bg + '</g><g id="tp" class="tapc pk10">' + h + hitAt(P[0], P[1], 300, 210) + '</g><g id="ex"></g><g id="fx" pointer-events="none"></g>');
    pn31(en, zh); say("c" + (n + 1)); $("tp").addEventListener("click", function () { if (my !== run || locked() || d) return; d = 1; hush(); SFX.chime(); ok(); say("c" + (n + 1) + "b", function () {
      SFX.pop(); in28("ex", gAt(wx, 322, 1.55, '<g class="wob39">' + kid40(who, { arm: "wave" }) + "</g>") + gAt(wx, 128, 1, '<g class="pop28">' + bub40("It is not me!", 0, 0, 27) + "</g>") ); panel.querySelector(".task").innerHTML = "<b>" + says + "</b>"; say("c" + (n + 1) + "m", function () { open = true; nx32(cb); }); }); });
    window.__q = function () { return { can: my === run && !d, P: P, open: open }; };
  }
  function clup40(n, en, zh, who, says, cb) { var A = function (k, c) { return gAt(200, 176, 1.24, '<g class="' + (c || "") + '">' + pho40(k) + "</g>"); }; clu40(n, std40(), [200, 176], '<g id="ph">' + A(n, "bobp34") + "</g>", en, zh, function () { in28("ph", A(n + 1)); sparkle(200 - 105 + n * 87, 170, true); }, who, says, 492, cb); }
  function clue1(cb) { clup40(0, "<b>Who is in the photo?</b> Tap it!", "有人拍到了冠军冲线的照片，可是很模糊！点一点！", "Mia", "Mia says: It is not me!", cb); }
  function clue2(cb) { clup40(1, "<b>One more piece!</b> Tap the photo!", "照片又清楚了一块！点一点！", "Ben", "Ben says: It is not me! My shirt is blue!", cb); }
  function clue3(cb) { clu40(2, std40(), [200, 200], '<g id="fe">' + gAt(200, 250, 1.3, '<g class="bobp34">' + ftr39() + "</g>") + "</g>", "<b>What is this?</b> Tap it!", "黑影掉了一样东西！点一点，看清楚！", function () { in28("fe", gAt(186, 160, 1.02, '<g class="pop28">' + mag39(gAt(0, -8, 1.7, ftr39())) + "</g>")); }, "Kim", "Kim says: It is not me! I have no feathers!", 480, cb); }
  function mag39(h) { return '<path d="M74 74 L128 128"' + s19("#5A3410", 24) + '/><circle r="100" fill="#FFF7E6"' + s19("#5A3410", 13) + "/>" + h; }
  function clue31(i, cb) { return [clue1, clue2, clue3][i](cb); }

  /* ---------- the end: a shadow, the photo, ten birds, and a name for the winner ---------- */
  var NW40 = ["Pip", "Dot", "Zip"], BX10 = [30, 84, 138, 192, 246, 354, 408, 462, 516, 570], BME = 7;
  function nm40() { return my17.nm || "Pip"; }
  function row40(o, no) { return BX10.map(function (x, i) { var k = i === BME ? 0 : i < BME ? i + 1 : i; return i === BME && no ? "" : gAt(x, 122 + (i % 2) * 46, 0.72, '<g class="' + (o ? "hop38" : "") + '" style="animation-delay:-' + (i % 3) * 0.14 + 's">' + brd40(k, o ? { arm: "up", face: "happy" } : {}) + "</g>"); }).join(""); }
  function end40(done) {
    run++; var my = run, st = 0, open = false; window.__q = null; gtitle.innerHTML = "<b>🏆 Who is the winner?</b><span>冠军到底是谁？</span>";
    function task(e, z) { panel.querySelector(".task").innerHTML = "<b>" + e + "</b><small>" + z + "</small>"; }
    var X = [], Y = 0, O = [], N = "", cb = null;
    world('<g id="bg"></g><g id="lf"></g><g id="tp"></g><g id="fx" pointer-events="none"></g>');
    function tap1(h, f) { in28("tp", '<g id="t1" class="tapc pk10">' + h + hitAt(300, 176, 440, 290) + "</g>"); X = [300]; Y = 176; O = ["*"]; $("t1").addEventListener("click", function () { if (my !== run || locked() || st % 2) return; st++; hush(); f(); }); }
    function opts(L, xs, y, card, w, h, f) { O = L; X = xs; Y = y; in28("tp", L.map(function (t, i) { return btn40("o" + i, xs[i], y, card(t), w, h); }).join("")); L.forEach(function (t, i) { ends37("o", i, function () { if (my !== run || locked() || st % 2) return; st++; hush(); note(""); f(t, i); }); }); }
    in28("bg", std40({ night: 1 })); pn31("<b>Who is it?</b> Tap the shadow!", "看台前出现了一个好大好大的影子！点一点！");
    tap1('<ellipse cx="300" cy="196" rx="236" ry="150" fill="#FFF3B0"/><g class="brt38">' + gAt(300, 322, 3.5, sha40(pie39({ arm: "up" }), "#141A2E")) + "</g>", shade); say("c4");
    function shade() { SFX.chime(); task("Tap the photo!", "照片马上就全清楚了！再点一下！"); tap1(gAt(300, 170, 1.46, '<g class="pop28">' + pho40(3) + "</g>"), photo); st = 2; say("c4b"); }
    function photo() {
      in28("tp", gAt(300, 170, 1.46, pho40(4))); SFX.fanfare(); confetti(50); task("It is the little magpie!", "原来冠军就是镇上的小喜鹊！");
      say("h1", function () { in28("bg", std40()); in28("tp", ""); in28("lf", gAt(300, 322, 1, pod40()) + gAt(300, 246, 1.9, '<g class="hop38">' + pie39({ arm: "up", face: "happy" }) + "</g>")); say("h2", function () { task("The loudspeaker calls: Bird!", "大喇叭开始叫冠军领奖了……"); SFX.call40(); in28("lf", gAt(300, 322, 1, pod40()) + gAt(300, 246, 1.5, pie39({ face: "o" })) + gAt(96, 120, 1.2, '<g class="bp39">' + spk40({ on: 1 }) + "</g>") + gAt(96, 212, 1, wrd40("bird", { fs: 46 }))); say("h3", flock); }); });
    }
    function flock() {
      var P = [[64, 186], [184, 140], [416, 140], [536, 186], [70, 296], [530, 296], [172, 246], [428, 246], [300, 112]];
      in28("lf", gAt(300, 322, 1, pod40()) + gAt(300, 246, 1.35, '<g class="hop38">' + pie39({ arm: "up", face: "happy" }) + "</g>") + P.map(function (q, i) { return '<g id="fb' + i + '"><g class="hop38" style="animation-delay:-' + (i % 4) * 0.1 + 's">' + brd40(i + 1, { arm: "up", face: "happy" }) + "</g></g>"; }).join("")); SFX.zoom40();
      run37(T(1300), function (u) { var e = es39(u); P.forEach(function (q, i) { pos40("fb" + i, q[0] + (q[0] < 300 ? -360 : 360) * (1 - e), q[1] - 120 * (1 - e) + 6 * Math.sin(u * 14 + i), 1); }); }, function () {
        in28("tp", bub40("Me!", 74, 60, 30) + bub40("Me!", 526, 60, 30)); task("Me! Me! Me!", "“bird” 一叫，来了十只鸟！");
        sayAll(["h4", "h5"], function () { in28("tp", ""); in28("bg", std40()); in28("lf", gAt(300, 322, 1, pod40()) + gAt(300, 246, 1.7, '<g class="brt38">' + pie39({ face: "sad" }) + "</g>") + gAt(468, 106, 1, '<g class="pop28">' + bub40("I need a name!", 0, 0, 27) + "</g>")); task("I need a name!", "小喜鹊还没有自己的名字……"); say("h6", names); }); });
    }
    function names() { st = 4; task("Pick a name for the winner!", "给冠军取个名字！三个都可以，点一个你喜欢的！"); in28("lf", gAt(300, 322, 1, pod40()) + gAt(300, 246, 1.5, '<g class="brt38">' + pie39({ face: "happy" }) + "</g>")); opts(NW40, [106, 300, 494], 74, function (t) { return '<g class="bobp34">' + wrd40(t, { fs: 52, w: 172 }) + "</g>"; }, 186, 100, function (t) { N = my17.nm = t; try { localStorage.setItem("g1magpie", t); } catch (e) {} SFX.chime(); in28("tp", gAt(300, 74, 1.1, '<g class="pop28">' + wrd40(t, { fs: 52, w: 172, k: "pro" }) + "</g>")); say("y_" + t, cup); }); say("h7"); }
    function plate(h) { in28("lf", row40(0) + gAt(300, 324, 1.36, h || cug40(N))); }
    function cup() { st = 6; in28("bg", std40()); plate(); task("Write the name on the cup!", "奖杯上少了一个字母，该用哪一个？点一点！"); opts(shuffle([N[0].toLowerCase(), N[0]]), [96, 504], 256, function (t) { return '<g class="bobp34">' + lbl40(t) + "</g>"; }, 112, 112, letter); say("p_" + N); }
    function letter(t) {
      if (t !== N[0]) { SFX.boing(); in28("tp", ""); plate(""); in28("lf", row40(0, 1) + gAt(300, 322, 2.5, '<g class="wob39">' + pie39({ face: "o" }) + "</g>") + gAt(300, 124, 0.62, '<g class="wob39">' + cup40("").replace(/>\?</, "><") + "</g>")); return later(function () { say(wrong33("e5_" + N), function () { cup(); }); }, T(700)); }
      ok31("<b>" + N + "</b>"); SFX.ding(); in28("tp", ""); plate(cup40(N, { g: 1 })); sparkle(300, 180, true);
      later(function () { SFX.call40(); task("And the winner is...", "这一次，大喇叭叫的是名字！"); in28("lf", row40(0) + gAt(300, 322, 1, pod40()) + gAt(82, 262, 1.1, '<g class="bp39">' + spk40({ on: 1 }) + "</g>") + gAt(500, 270, 1, '<g class="pop28">' + wrd40(N, { fs: 52, k: "pro", big: 1 }) + "</g>")); say("v_" + N, one); }, T(1500));
    }
    function one() { // only one bird comes
      in28("lf", row40(0, 1) + gAt(300, 322, 1, pod40()) + '<g id="wn">' + pie39({ arm: "up", face: "happy" }) + "</g>"); SFX.zoom40();
      run37(T(1200), function (u) { pos40("wn", 462 - 162 * u, 168 + 78 * u - 90 * 4 * u * (1 - u) * 0.6, 0.72 + 0.9 * u); }, function () {
        SFX.fanfare(); confetti(60); fine40(); task("That is me! I am " + N + "!", "只来了一只鸟！名字只叫一个，真好用！"); say("m_" + N, function () { SFX.cheer(); say("b4", function () { if (my !== run) return; open = true; nextBtn(function () { song37(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }); });
    }
    function fine40() { in28("bg", sta40({ m: 1 }) + gar38()); in28("lf", gAt(300, 322, 1, pod40()) + gAt(300, 246, 1.5, '<g class="hop38">' + pie39({ arm: "up", face: "happy" }) + "</g>") + gAt(90, 318, 1.05, cup40(N)) + gAt(492, 216, 1.1, '<g class="bobp34">' + shr40(N, { big: 1, k: "#262B3D", t: "#2F6FD6", fs: 38 }) + "</g>")); }
    window.__p = function () { return { can: my === run && st % 2 === 0 && O.length > 0 && !open, open: open, X: X, Y: Y, O: O, w: st === 6 ? N[0] : O[0], st: st, n: st }; };
  }
  // after the song: the cup is gone (the next level goes on from here)
  function gone40(done) {
    run++; var my = run, N = nm40(); gtitle.innerHTML = "<b>🏆 The winner's cup</b><span>冠军的奖杯</span>"; world('<g id="bg">' + std40() + '</g><g id="lf"></g><g id="fx" pointer-events="none"></g>'); pn31("<b>What a party!</b>", "聚会结束啦！");
    function all(c, f) { in28("lf", gAt(300, 322, 1, pod40()) + (c ? '<g id="cp">' + cup40(N) + "</g>" : tt9("?", 300, 218, 110, "#7A3FD0", 800)) + gAt(120, 318, 1.25, kid40("Mia", f)) + gAt(490, 318, 1.25, kid40("Ben", f)) + gAt(198, 276, 1.05, pie39(f)) ); pos40("cp", 300, 246, 1); }
    all(1, { arm: "up" }); later(function () { SFX.whoosh(); run37(T(500), function (u) { pos40("cp", 300 + 420 * u * u, 246 - 60 * u, 1 - 0.4 * u, 40 * u); }, function () { all(0, { face: "o" }); SFX.boing(); panel.querySelector(".task").innerHTML = "<b>Oh no! Where is the cup?</b><small>咦？奖杯怎么不见了？</small>"; say("z1", function () { panel.querySelector(".task").innerHTML = "<b>See you next time!</b><small>奖杯去哪儿了？下一关见！</small>"; say("z2", function () { if (my !== run) return; nextBtn(done, "Finish ▶ <small>完成</small>", true); }); }); }); }, T(1600));
  }
