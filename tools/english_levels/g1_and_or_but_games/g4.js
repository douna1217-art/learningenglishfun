  /* ================= game 4: The Pipe Kitchen. The child puts the piece with the right little word into the gap; what comes out shows what the word does ================= */
  var TX61 = [244, 366], PX61 = 512, PY61 = [126, 226];
  // a pipe from (x, a) down to (x, b)
  function pip61(x, a, b, c) { return R30(x - 15, a, 30, b - a, 3, c || "#C9D3E3", "#33425E", 4) + '<path d="M' + (x - 7) + " " + (a + 5) + " V" + (b - 5) + '"' + s19("#fff", 5) + "/>"; }
  function tnk61(x, c, h) { return R30(x - 47, 54, 94, 56, 12, c, "#33425E", 5) + h + R30(x - 20, 108, 40, 9, 3, "#8C96C0", "#33425E", 4); }
  // the pieces, 170 wide and 76 high; o.on: which side of the switch is open (0 | 1), undefined: none; o.up: the spring is out
  function pce61(w, o) {
    o = o || {}; var c = PR61[w], B = function (x) { return R30(x - 15, -38, 30, 76, 3, "#C9D3E3", "#33425E", 4); }, s;
    if (w === "and") s = B(-61) + B(61) + R30(-76, -16, 152, 32, 10, c[1], c[0], 5) + '<circle cx="-61" r="21" fill="#7CC95F"' + s19(c[2], 5) + '/><circle cx="61" r="21" fill="#7CC95F"' + s19(c[2], 5) + "/>";
    else if (w === "or") s = B(-61) + B(61) + [0, 1].map(function (i) { var x = i ? 61 : -61, on = o.on === i; return '<circle cx="' + x + '" r="21" fill="' + (on ? "#8FE07A" : "#F58A7C") + '"' + s19(c[2], 5) + "/>" + (on ? '<path d="M' + x + ' -14 V14"' + s19(c[2], 8) + "/>" : '<path d="M' + (x - 13) + ' 0 h26"' + s19(c[2], 8) + "/>"); }).join("") + R30(-34, -16, 68, 32, 10, c[1], c[0], 5) + '<path d="M0 -14 L' + (o.on === 0 ? -22 : o.on === 1 ? 22 : 0) + ' -40"' + s19(c[2], 8) + '/><circle cx="' + (o.on === 0 ? -22 : o.on === 1 ? 22 : 0) + '" cy="-42" r="8" fill="#FFD23F"' + s19(c[2], 4) + "/>";
    else s = B(-61) + B(61) + R30(-76, -18, 152, 36, 10, c[1], c[0], 5) + '<path d="M0 -18 q-20 -4 0 -10 q20 -5 0 -10' + (o.up ? " q-20 -5 0 -10 q20 -5 0 -10" : "") + '" fill="none"' + s19(c[2], 6) + "/>" + star31(0, o.up ? -70 : -46, 15, "#FFD23F", "#8A5A00");
    return s + R30(-33, -19, 66, 38, 9, c[1], c[0], 4) + tt9(w, 0, 10, 30, c[2], 800);
  }
  function gls61(x, c, u) { return '<path d="M' + (x - 25) + " 232 H" + (x + 25) + " L" + (x + 19) + " 306 H" + (x - 19) + 'Z" fill="#fff"' + s19("#5B6B86", 4) + "/>" + (u > 0.02 ? '<path d="M' + (x - 19 - 3 * u) + " " + (302 - 56 * u) + " H" + (x + 19 + 3 * u) + " L" + (x + 16) + " 302 H" + (x - 16) + 'Z" fill="' + c + '"/>' : ""); }
  function cnd61g(x, y, on) { return R30(x - 5, y - 30, 10, 30, 3, "#FFF8E8", "#8A7A5A", 3) + '<path d="M' + x + " " + (y - 30) + ' v-6"' + s19("#33425E", 3) + "/>" + (on ? '<path d="M' + x + " " + (y - 58) + " q11 14 0 23 q-11 -9 0 -23Z" + '" fill="#FFB347"' + s19("#C5402A", 3) + "/>" : ""); }
  function kit61() { var i, j, s = R30(0, 0, 600, 330, 0, "#BDE8DF"); for (i = 0; i < 11; i++) for (j = 0; j < 5; j++) s += R30(i * 60 - 28 + (j % 2 ? 30 : 0), j * 52 + 4, 52, 44, 5, j % 2 ? "#D6F3EC" : "#CDEFE6"); return s + '<path d="M0 262 H600 V330 H0Z" fill="#8FA3C4"/><path d="M0 262 H600"' + s19("#33425E", 6) + "/>"; }
  function bar61() { return R30(186, 306, 238, 16, 5, "#D9A55B", "#5A3410", 5); }
  // the two chairs on rails; a, b: how far they moved to the middle
  function chr61g(x, w, h) { return '<g id="' + w + '">' + gAt(0, 0, 1, '<path d="M-52 0 H52" ' + s19("#33425E", 12) + "/>" + [-34, 34].map(function (q) { return '<circle cx="' + q + '" cy="6" r="11" fill="#FFD23F"' + s19("#5A3410", 4) + "/>"; }).join("") + gAt(0, -6, 1.05, chr61(x))) + (h || "") + "</g>"; }
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g61(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, O = [], hold = -1, hx = 0, hy = 0, X = [0, 0], Y = [0, 0], C, hue = 0;
    function item() {
      it = R4[r]; miss = false; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); var last = it.id === "you"; O = r % 2 ? it.ro.slice().reverse() : it.ro.slice(); X = last ? [178, 340] : [PX61, PX61]; Y = last ? [102, 102] : PY61.slice(); C = last ? [300, 262] : [305, 160];
      world((last ? rst61({ nowin: 1, plain: 1 }) + gar61(22, 12) + '<path d="M0 312 H600"' + s19("#33425E", 9) + '/><path d="M0 312 H600"' + s19("#C9D3E3", 4) + "/>" : kit61() + bar61()) + lay59(["bk", "gu", "pi", "fl", "gp"]) + '<g id="p0" class="tapc" style="touch-action:none;cursor:pointer"></g><g id="p1" class="tapc" style="touch-action:none;cursor:pointer"></g>' + lay59(["se", "cu", "fx"])); [0, 1].forEach(grab);
      if (it.id === "hot" || last) return intro(); ask();
    }
    function guest(o) { o = o || {}; if (it.id === "milk") in28("gu", gAt(92, 318, 1.15, mon61("purple", o))); else if (it.id === "red") in28("gu", gAt(92, 318, 1.15, mon61("orange", Object.assign({ arm: "up" }, o)))); else if (it.id === "hot") in28("gu", gAt(92, 318, 0.92, dra61(o))); }
    function cha(c, o) { in28("mm", ""); in28("me", chr61g("#E58FB8", "ch1", gAt(8, -56, 0.92, chm61(c[0], c[1], c[2] || 0, Object.assign({ hat: 1 }, o || {}))))); pos40("ch1", 468, 302, 1); }
    function draw() {
      in28("gp", ""); in28("fl", ""); if (it.id === "you") { in28("bk", '<g id="yo">' + chr61g("#8FC0F0", "ch0", gAt(0, -98, 1, R30(-32, -20, 64, 38, 8, "#FFD23F", "#8A4B0C", 4) + tt9("You", 0, 8, 27, K19, 800)) + gAt(30, -62, 0.9, spo61(16))) + '</g><g id="me"></g>'); pos40("ch0", 132, 302, 1); cha(["red", "yellow", 3]); in28("pi", '<path d="M184 288 H216 M384 288 H414"' + s19("#33425E", 16) + '/><path d="M184 288 H216 M384 288 H414"' + s19("#C9D3E3", 8) + "/>"); }
      else {
        in28("pi", TX61.map(function (x) { return pip61(x, 112, 126) + pip61(x, 196, 222); }).join("")); guest(it.id === "red" ? {} : {});
        in28("bk", it.id === "milk" ? tnk61(TX61[0], "#F4F8FF", tt9("milk", TX61[0], 91, 28, "#1E4F8A", 800)) + tnk61(TX61[1], "#FF9A2E", tt9("juice", TX61[1], 91, 28, "#5A2A00", 800)) + gls61(TX61[0], "#fff", 0) + gls61(TX61[1], "#fff", 0) : it.id === "red" ? tnk61(TX61[0], BC61[0][0], tt9("red", TX61[0], 91, 29, "#fff", 800)) + tnk61(TX61[1], BC61[1][0], tt9("blue", TX61[1], 91, 29, "#fff", 800)) : tnk61(TX61[0], "#DDF5CF", tt9("small", TX61[0], 91, 28, "#1F5A18", 800)) + tnk61(TX61[1], "#F0342E", tt9("hot", TX61[1], 91, 30, "#fff", 800)) + cake(0));
      }
      in28("gp", gAt(C[0], it.id === "you" ? 288 : C[1], 1, it.id === "you" ? R30(-78, -34, 156, 68, 10, "#FFF3B0", "#E08A00", 5) : R30(-84, -30, 168, 62, 10, "#FFF3B0", "#E08A00", 5)));
    }
    function cake(on) { return gAt(305, 306, 1.35, fd61("cake")) + [278, 332].map(function (x) { return cnd61g(x, 262, on); }).join(""); }
    function put(i) { in28("p" + i, gAt(0, 0, 1, pce61(O[i])) + hitAt(0, 0, 176, 92)); pos40("p" + i, X[i], Y[i], it.id === "you" ? 0.95 : 0.94); }
    function sent(o) { in28("se", gcd61(it.su + " ☐ " + it.en, 300, 27, 32, o)); }
    function ask() { S.over = false; hold = -1; in28("fx", ""); in28("cu", it.cue ? cue61(it.cue, 98, 92, 100, 176, 25) : ""); draw(); put(0); put(1); sent(); S.busy = false; say("q4_" + it.id); }
    function intro() { // first what happens, then the sentence
      S.busy = true; draw(); in28("gp", ""); if (it.id === "you") { in28("cu", ""); cha(["red", "yellow", 3]); return say("i4y", function () { ask(); }); }
      guest({ mouth: "o" }); in28("fx", '<g id="ch">' + chl61() + "</g>"); run37(T(1800), function (v) { pos40("ch", mix47(330, 118, es39(v)), 212 - 30 * Math.sin(v * 3.14), 0.9); }, function () { SFX.gul61(); in28("fx", ""); later(function () { fire(); later(ask, T(1700)); }, T(900)); }); say("i4p");
    }
    function fire() { SFX.siz61(); SFX.whoosh(); guest({ mouth: "o" }); in28("fx", '<g class="jig57">' + '<g transform="translate(100 206) rotate(-14) scale(1.9)">' + fir61() + "</g></g>"); }
    function grab(i) { drag60("p" + i, function (x, y) { if (!can28(my, S) || hold >= 0) return false; hold = i; hx = X[i] - x; hy = Y[i] - y; SFX.pop39(); return true; }, function (x, y) { if (hold === i) pos40("p" + i, x + hx, y + hy, 1); }, function (x, y) { if (hold !== i) return; hold = -1; pick(i, x + hx, y + hy); }); }
    function pick(i, x0, y0) {
      S.busy = true; hush(); note(""); var w = O[i], ok = w === it.ans, yy = it.id === "you" ? 288 : C[1], k = it.id === "you" ? 0.92 : 1; SFX.whoosh(); in28("p" + (1 - i), "");
      run37(T(420), function (v) { pos40("p" + i, mix47(x0, C[0], v), mix47(y0, yy, v), mix47(1, k, v)); }, function () {
        in28("p" + i, ""); in28("gp", gAt(C[0], yy, k, pce61(w))); w === "and" ? SFX.clk61() : w === "or" ? SFX.slm61() : SFX.boing();
        if (ok) { S.over = true; mark(!miss, rcq55(it, "pk-")); ok31("<b>" + it.vt + "</b>"); in28("se", gcd61(it.vt.replace("?", "?"), 300, 27, 32, { pop: 1 })); var e = wait60(2, function () { later(function () { r++; r < R4.length ? item() : last(); }, T(500)); }); say("a4_" + it.id, e); later(function () { flow(w, e); }, T(450)); }
        else { miss = true; later(function () { flow(w, function () { later(function () { say(wrong33("e4_" + it.id), ask); }, T(500)); }); }, T(450)); }
      });
    }
    function set(w, o) { in28("gp", gAt(C[0], it.id === "you" ? 288 : C[1], it.id === "you" ? 0.92 : 1, pce61(w, o))); }
    function flow(w, cb) {
      var ok = w === it.ans, one = w === "or" ? 1 : -1, c = ["#FFFFFF", "#FF9A2E"];
      if (it.id === "milk") { // both glasses, or only one
        if (w === "or") { set(w, { on: 1 }); SFX.slm61(); } SFX.pou61(); return run37(T(1500), function (v) { in28("fl", TX61.map(function (x, i) { return one >= 0 && i !== one ? "" : (v < 0.97 ? '<path d="M' + x + " 222 V" + (300 - 54 * v) + '"' + s19(i ? "#C96A00" : "#8FA3C4", 14) + '/><path d="M' + x + " 222 V" + (300 - 54 * v) + '"' + s19(c[i], 8) + "/>" : "") + gls61(x, i ? c[1] : "#EAF2FF", v); }).join("")); }, function () { guest(ok ? { arm: "up", mouth: "open" } : { sad: 1 }); in28("cu", ok ? "" : cue61("I want both!", 98, 92, 100, 176, 25)); ok ? (SFX.cheer(), confetti(18)) : SFX.fall47(); cb(); });
      }
      if (it.id === "red") {
        if (w === "or") { set(w, { on: 1 }); SFX.slm61(); } SFX.pff57 && SFX.sqz33();
        var B = function (i, u, x, y, q) { return gAt(x, y, u, '<g transform="rotate(' + (q || 0) + ')">' + '<ellipse cy="30" rx="27" ry="32" fill="' + BC61[i][0] + '"' + s19(BC61[i][1], 4) + '/><ellipse cx="-9" cy="18" rx="6" ry="9" fill="#fff"/>' + "</g>"); };
        run37(T(1100), function (v) { in28("fl", TX61.map(function (x, i) { return one >= 0 && i !== one ? "" : B(i, 0.2 + 0.9 * v, x, 222); }).join("")); }, function () {
          if (ok) { SFX.whoosh(); return run37(T(1100), function (v) { in28("fl", ""); in28("fx", gAt(mix47(TX61[1], 166, es39(v)), mix47(292, 212, es39(v)) - 30 * Math.sin(v * 3.14), 1.25, bln61(BC61[1][0], BC61[1][1]))); }, function () { in28("cu", ""); guest({ arm: "up", mouth: "open" }); SFX.cheer(); confetti(18); cb(); }); }
          run37(T(700), function (v) { in28("fl", B(0, 1.1, mix47(TX61[0], 278, v), 222, -20 * v) + B(1, 1.1, mix47(TX61[1], 332, v), 222, 20 * v)); }, function () { SFX.bang40(); in28("fl", gAt(305, 256, 1, '<g class="pop28"><path d="M-80 0 L-50 -14 L-56 -44 L-24 -30 L0 -52 L22 -30 L56 -44 L50 -14 L80 0 L50 14 L56 42 L22 28 L0 48 L-24 28 L-56 42 L-50 14Z" fill="#FFF3B0"' + s19("#E5533D", 5) + "/>" + tt9("BANG!", 0, 11, 31, "#8E2415", 800) + "</g>")); guest({ arm: "", sad: 1 }); cb(); });
        }); return;
      }
      if (it.id === "hot") {
        if (w === "or") { set(w, { on: 0 }); SFX.slm61(); return run37(T(1000), function (v) { in28("fl", gAt(TX61[0], mix47(226, 262, v * v), 0.42, chl61())); }, function () { in28("fl", gAt(TX61[0], 296, 0.42, chl61())); in28("fx", tt9("...", 92, 120, 60, "#0B5F5C", 800)); SFX.fall47(); cb(); }); }
        set(w, { up: 1 }); SFX.boing(); later(function () { SFX.siz61(); SFX.whoosh(); run37(T(1200), function (v) { var s = 0.5 + 0.3 * Math.abs(Math.sin(v * 30)); in28("fl", [270, 340].map(function (x, i) { return '<g transform="translate(' + TX61[i] + " 220) rotate(" + (i ? 128 : 52) + ") scale(" + s + ')">' + fir61() + "</g>"; }).join("")); }, function () { in28("fl", ""); in28("bk", $("bk").innerHTML + cake(1)); guest({ mouth: "o" }); SFX.cheer(); confetti(22); cb(); }); }, T(400)); return;
      }
      if (ok) { SFX.crt60 && SFX.crt60(); in28("pi", ""); return run37(T(1400), function (v) { var e = es39(v); pos40("ch0", mix47(132, 188, e), 302, 1); pos40("ch1", mix47(468, 416, e), 302, 1); in28("gp", gAt(300, 288, mix47(0.92, 0.72, e), pce61("and"))); }, function () { SFX.clk61(); SFX.cheer(); confetti(40); cha(["red", "yellow", 3], { mouth: "o" }); pos40("ch1", 416, 302, 1); cb(); }); }
      set(w, { on: 1 }); SFX.slm61(); run37(T(1300), function (v) { pos40("ch0", mix47(132, -90, v * v), 302, 1); }, function () { in28("pi", ""); SFX.fall47(); in28("me", chr61g("#E58FB8", "ch1", gAt(8, -56, 0.92, cha61({ c: ["#5B8FD9", "#9CC3F2"], k: "#1E3F7A", shy: 1 }).replace('fill="#FF6A9A"', 'fill="#6FC3F7"')))); pos40("ch1", 468, 302, 1); in28("fx", '<circle class="flo59" cx="386" cy="196" r="7" fill="#6FC3F7"' + s19("#1E3F7A", 3) + "/>"); cb(); });
    }
    function last() { world(rst61({ nowin: 1, plain: 1 }) + gar61(20, 12) + lmp61(300, 70) + gAt(120, 316, 1, mon61("blue", { arm: "up", mouth: "open" })) + gAt(330, 250, 1, "") + gAt(442, 306, 1.05, chm61("red", "yellow", 3, { hat: 1 })) + gAt(262, 318, 1.15, tab61(gAt(-46, -78, 1, fd61("cake")) + gAt(8, -76, 0.8, spo61(-24)) + gAt(36, -76, 0.8, spo61(24)), { nochair: 0 })) + gAt(286, 176, 0.72, R30(-32, -20, 64, 38, 8, "#FFD23F", "#8A4B0C", 4) + tt9("You", 0, 8, 27, K19, 800))); SFX.fanfare(); confetti(40); say("fin4", function () { later(function () { end61(done); }, T(400)); }); }
    pn31("<b>Put the right piece into the gap!</b>", "看看客人要什么，把对的零件放进空格！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: X, Y: Y, O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q4_" + it.id, M: C }; };
    item();
  }
  function open4g61(cb) {
    world(kit61() + bar61() + tnk61(TX61[0], "#F4F8FF", tt9("milk", TX61[0], 91, 28, "#1E4F8A", 800)) + tnk61(TX61[1], "#FF9A2E", tt9("juice", TX61[1], 91, 28, "#5A2A00", 800)) + TX61.map(function (x) { return pip61(x, 112, 126) + pip61(x, 196, 222); }).join("") + '<g id="pc">' + R30(-84, -34, 168, 68, 10, "#8C96C0", "#33425E", 5) + "</g>" + gAt(500, 318, 1, cok61({ a: "o", b: "mad" })) + gAt(92, 318, 1.15, mon61("purple", { mouth: "o" })) + lay59(["fx", "hd"])); pos40("pc", 305, 161, 1);
    opn60("i4", 3, [[900, function () { SFX.boing(); run37(T(900), function (v) { pos40("pc", 305 + 40 * v, mix47(161, 290, v * v), 1, 30 * v); }, function () { SFX.bang40(); in28("pc", ""); in28("fx", gAt(305, 162, 1, R30(-84, -30, 168, 62, 10, "#FFF3B0", "#E08A00", 5) + tt9("?", 0, 18, 50, "#8A4B0C", 800))); }); }], [3600, function () { hnd60(305, 176); }]], cb);
  }
