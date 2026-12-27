  /* ================= game 3: Achoo! The child shakes pepper over a wall; if the chameleon hides there, it sneezes and shows a new party pattern. or: both walls with one of the colours are right ================= */
  var WX61 = [78, 226, 374, 522], WC61 = { red: "#EE4B3C", yellow: "#FFD42E", green: "#4DB84A", white: "#FFFFFF", blue: "#3F86EE" };
  function wal61(i, C) { var s = "", k; for (k = 0; k < 6; k++) s += R30(WX61[i] - 63 + k * 21, 63, 21.6, 170, 0, WC61[C[k % C.length]]); return R30(WX61[i] - 69, 57, 138, 182, 6, "#8A5628", "#3A2010", 5) + s + R30(WX61[i] - 63, 63, 126, 170, 2, "none", "#3A2010", 4); }
  var GU61 = [["mon", "blue"], ["fr", "Kim"], ["mon", "pink"], ["mon", "green"], ["fr", "Ben"], ["mon", "orange"]], GX61 = [42, 122, 200, 400, 480, 558];
  function gst61(i, o) { o = o || {}; return GU61[i][0] === "mon" ? mon61(GU61[i][1], { mouth: o, arm: "" }) : fr59(GU61[i][1], { f: o === "o" ? "o" : "" }); }
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g61(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, A = [0, 0, 0, 0], on = -1, px = 0, py = 0, lp, last8 = 0, dn = 0;
    world(rst61({ nowin: 1, plain: 1 }) + lay59(["wl", "pp", "bt"]) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<g id="gu' + i + '" pointer-events="none"></g>'; }).join("") + lay59(["ch", "se", "fx", "sh"]) + WX61.map(function (x, i) { return '<g id="wa' + i + '" class="tapc">' + hitAt(x, 148, 140, 186) + "</g>"; }).join("") + '<g id="dz" style="touch-action:none;cursor:pointer">' + hitAt(300, 165, 600, 330) + "</g>");
    function guests(f) { GU61.forEach(function (q, i) { in28("gu" + i, gst61(i, f || "")); pos40("gu" + i, GX61[i], 326, 0.62); }); }
    function shake(x, y, a) { in28("sh", '<g id="sk">' + shk61() + "</g>"); pos40("sk", x, y, 1.15, a || 0); }
    function rest() { in28("sh", '<g class="' + (miss ? "wve59" : "") + '">' + gAt(300, 322, 1.15, fd61("pepper")) + "</g>"); }
    function pep() { in28("pp", A.map(function (a, i) { return a ? ppd61(Math.ceil(Math.min(1, a) * 34), WX61[i] - 56, 72, 112, 150) : ""; }).join("")); }
    function item() { it = R3[r]; miss = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("ch", ""); in28("wl", it.s.map(function (c, i) { return wal61(i, c); }).join("")); ask(); }
    function ask() { S.over = false; A = [0, 0, 0, 0]; on = -1; dn = 0; pep(); in28("bt", ""); in28("fx", ""); guests(); rest(); in28("se", gcd61(it.vt, 300, 27, 32, { plain: 1 })); S.busy = false; say("q3_" + it.id); }
    function wall(x, y) { return y < 46 || y > 250 ? -1 : Math.max(0, Math.min(3, Math.floor((x - 4) / 148))); }
    // the pepper falls while the finger is on a wall; shaking is quicker; a short tap is enough, too
    lp = lop55(function (g, h) { var d = g - (h.l || 0); h.l = g; if (S.busy || on < 0) return; if (!dn) py = 104 + 10 * Math.sin(g / 34); add(d * (dn ? 0.0007 : 0.0016)); });
    function add(q) { if (S.busy || on < 0) return; A[on] += q; var k = Math.floor(A[on] * 9); if (k !== last8) { last8 = k; SFX.shk61(); pep(); } shake(px, py - 6, 0); if (A[on] >= 1) hit(on); }
    drag60("dz", function (x, y) { if (!can28(my, S)) return false; var w = wall(x, y); if (w < 0) return false; if (w !== on) { A = [0, 0, 0, 0]; } on = w; dn = 1; px = x; py = y; note(""); shake(px, py); return true; }, function (x, y) {
      if (S.busy || !dn) return; var w = wall(x, y), d = Math.hypot(x - px, y - py); px = x; py = y; if (w < 0) { shake(px, py); return; } if (w !== on) { on = w; A = [0, 0, 0, 0]; pep(); } add(d * 0.0021);
    }, function () { dn = 0; if (!S.busy && on >= 0) px = WX61[on]; });
    function hit(i) { S.busy = true; dn = 0; hush(); rest(); var c = it.s[i], ok = c.length === (it.ans === "and" ? 2 : 1) && c.every(function (q) { return it.f.indexOf(q) >= 0; }); if (ok) right(i, c); else { miss = true; wrong(i); } }
    function puf(x, y, t) { return gAt(x, y, 1, '<g class="pop28"><path d="M-70 0 L-52 -16 L-58 -38 L-30 -34 L-14 -54 L4 -36 L34 -50 L38 -26 L66 -20 L54 0 L68 20 L38 24 L30 46 L6 32 L-18 48 L-28 28 L-58 32 L-52 14Z" fill="#FFF3B0"' + s19("#E08A00", 5) + "/>" + tt9(t || "ACHOO!", 0, 11, 29, "#8E2415", 800) + "</g>"); }
    function cham(c, p, x, y, s, m) { in28("ch", '<g id="cc">' + chm61(c[0], c[c.length - 1], p, { mouth: m || "", eye: [-3, 2, 4, 0] }) + "</g>"); pos40("cc", x, y, s); }
    function right(i, c) {
      S.over = true; mark(!miss, rcq55(it, "ac-")); ok31("<b>" + it.vt + "</b>"); in28("se", gcd61(it.vt, 300, 27, 32, { pop: 1 })); var X = WX61[i], j = -1, w = wait60(2, function () { r++; r < R3.length ? item() : last(); });
      cham(c, 0, X + 2, 226, 0.56, ""); SFX.boing(); A = [0, 0, 0, 0]; pep(); if (it.ans === "or") it.s.forEach(function (q, k) { if (k !== i && q.length === 1 && it.f.indexOf(q[0]) >= 0) j = k; });
      function out(x, col) { // out on the floor: a bigger sneeze and a new pattern
        var X2 = Math.max(150, Math.min(450, x)); [0, 1, 2, 3, 4, 5].forEach(function (k) { in28("gu" + k, ""); }); in28("sh", ""); run37(T(600), function (v) { pos40("cc", mix47(x + 2, X2, v), mix47(226, 318, v) - 50 * Math.sin(v * 3.14), mix47(0.56, 1.15, v)); }, function () {
          SFX.ach61(); later(function () { var P = r === 0 ? 0 : r === 1 ? 1 : r === 2 ? 2 : 3, q = it.f; cham(q, P, X2, 318, 1.15, "o"); in28("fx", puf(X2 < 300 ? X2 + 200 : X2 - 200, 200)); confetti(22); later(function () { in28("fx", ""); cham(q, P, X2, 318, 1.15, ""); $("ch").firstChild && pos40("cc", X2, 318, 1.15); w(); }, T(1300)); }, T(460));
        });
      }
      later(function () {
        SFX.ach61(); later(function () { cham(c, 0, X + 2, 226, 0.56, "o"); in28("fx", puf(X, 90)); say("q3_" + it.id, function () { later(w, T(300)); }); }, T(460));
        later(function () { in28("fx", ""); if (j < 0) return out(X, c); // or: it runs to the other wall and takes that colour, too
          cham(c, 0, X + 2, 226, 0.56); SFX.pou61(); run37(T(900), function (v) { pos40("cc", mix47(X, WX61[j], v), 226 - 8 * Math.abs(Math.sin(v * 16)), 0.56); }, function () { cham(it.s[j], 0, WX61[j] + 2, 226, 0.56); SFX.ach61(); later(function () { in28("fx", puf(WX61[j], 90)); later(function () { in28("fx", ""); out(WX61[j], it.s[j]); }, T(700)); }, T(460)); }); }, T(1500));
      }, T(450));
    }
    // a sleeping bat sneezes the pepper back at everybody
    function wrong(i) {
      var X = WX61[i]; in28("bt", gAt(X, 60, 1.35, bat61())); SFX.pop39();
      later(function () { in28("bt", gAt(X, 60, 1.35, bat61({ o: 1 }))); SFX.ach61(); later(function () {
        A = [0, 0, 0, 0]; pep(); in28("fx", puf(X, 210) + '<g id="cl"></g>'); guests("o"); run37(T(1100), function (v) { var s = "", k; for (k = 0; k < 40; k++) { var a = (k * 137) % 180 / 57.3; s += '<circle cx="' + (X + Math.cos(a) * (60 + v * 420) * (0.5 + k % 5 / 8)).toFixed(0) + '" cy="' + (150 + Math.sin(a) * (30 + v * 170) * (0.6 + k % 4 / 8)).toFixed(0) + '" r="' + (3 + k % 3) + '" fill="#33425E"/>'; } in28("cl", s); GU61.forEach(function (q, k) { pos40("gu" + k, GX61[k], 326 - 22 * Math.abs(Math.sin(v * 9 + k)), 0.62); }); }, function () { in28("cl", ""); in28("fx", ""); guests("o"); later(function () { SFX.ach61(); }, T(100)); later(function () { say(wrong33("e3_" + it.id + "_" + i), ask); }, T(900)); });
      }, T(460)); }, T(650));
    }
    function last() { if (lp) lp.on = 0; world(rst61({ nowin: 1, plain: 1 }) + gar61(20, 12) + gAt(270, 316, 1.75, '<g class="wob39">' + chm61("red", "yellow", 3, { hat: 1 }) + "</g>") + gAt(50, 322, 0.9, mon61("blue", { arm: "up", mouth: "open" })) + gAt(536, 322, 0.95, '<g class="hpy57">' + fr59("Kim", { up: 1, f: "laugh" }) + "</g>")); SFX.fanfare(); confetti(40); say("fin3", function () { later(done, T(400)); }); }
    pn31("<b>Listen! Shake the pepper on a wall!</b>", "听一听，在对的墙上摇一摇胡椒！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q3_" + it.id); });
    window.__c = function () { return { can: can28(my, S) && on < 0, X: WX61, Y: [150, 150, 150, 150], O: [0, 1, 2, 3], G: it.s.map(function (c) { return c.length === (it.ans === "and" ? 2 : 1) && c.every(function (q) { return it.f.indexOf(q) >= 0; }); }), w: "", r: r, over: S.over, id: it.id, n: "q3_" + it.id }; };
    item();
  }
  function open3g61(cb) {
    world(rst61({ nowin: 1, plain: 1 }) + [["blue"], ["red"], ["yellow"], ["green"]].map(function (c, i) { return wal61(i, c); }).join("") + '<g id="cc">' + chm61("green", "green", 0, { hat: 1 }) + "</g>" + lay59(["fx", "hd"])); pos40("cc", 150, 318, 1.1); SFX.pou61();
    opn60("i3", 2, [[1100, function () { run37(T(700), function (v) { pos40("cc", mix47(150, 300, v), 318 - 16 * Math.abs(Math.sin(v * 9)), 1.1 - 0.3 * v); }, function () { SFX.poof(); in28("cc", ""); in28("fx", gAt(300, 280, 1.4, '<circle cx="-26" r="22" fill="#fff"/><circle cx="24" cy="-6" r="26" fill="#fff"/><circle cy="-20" r="24" fill="#fff"/><circle cx="4" cy="10" r="20" fill="#fff"/>')); later(function () { in28("fx", ""); }, T(700)); }); }], [3000, function () { in28("fx", '<g id="sk">' + shk61() + "</g>"); var n = 0; run37(T(1600), function (v) { pos40("sk", 300 + 60 * Math.sin(v * 26), 284, 1.4); var k = Math.floor(v * 8); if (k > n) { n = k; SFX.shk61(); } }); }]], cb);
  }
