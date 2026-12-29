  /* ---------- between the games: what is still missing ---------- */
  var FL79 = [["What a cake!", "蛋糕做好啦！可是桌子还空着呢！"], ["The tables are ready!", "桌子摆好啦！可是招牌……"], ["The sign is ready!", "招牌画好啦！天黑了，灯亮了！"]];
  function flw79(i, cb) {
    run++; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); var N = FL79[i], end = wait60(2, function () { cb(); }); gtitle.innerHTML = "<b>" + N[0] + "</b><span>" + N[1] + "</span>"; world('<g pointer-events="none"><g id="bg"></g></g>' + lay59(["fx", "ck", "st"])); in28("st", bar69([3, 6, 9][i])); pn31("<b>Look and listen!</b>", N[1]); say("f" + (i + 1), end);
    if (i === 0) { in28("bg", ktc78("", {}) + top79() + gAt(300, 300, 2.3, cak79(3))); in28("fx", shn69(150, 110) + shn69(450, 130)); SFX.chime(); later(function () { SFX.whoosh(); in28("fx", ""); in28("bg", din79(0) + dor79(0, 0)); in28("ck", fox78("point", { hat: 1 })); mv73("ck", 300, 318, 1.15); later(end, T(1500)); }, T(1300)); }
    else if (i === 1) { in28("bg", din79(3) + dor79(0, 0)); in28("fx", shn69(80, 120) + shn69(520, 120)); SFX.chime(); later(function () { SFX.whoosh(); in28("fx", ""); in28("bg", nea79(0, "day")); in28("ck", fox78("point")); mv73("ck", 300, 322, 1.15); later(end, T(1500)); }, T(1500)); }
    else { in28("bg", rst79(3, "day", 0)); SFX.chime(); later(function () { SFX.sqz33(); in28("bg", rst79(3, "evening", 1)); in28("fx", shn69(182, 150) + shn69(418, 150)); in28("ck", fox78("wave", { hat: 1 })); mv73("ck", 300, 316, 1); later(end, T(1500)); }, T(1500)); }
  }
  /* ---------- the guests at two big tables; v = what they do, c = everybody has a piece of the cake ---------- */
  function sli79() { return '<path d="M-20 -8 L18 -18 V-34 L-20 -24Z" fill="#F2C27A"' + s19(K19, 3.4) + '/><path d="M-20 -24 L18 -34 L22 -28 L-16 -18Z" fill="#FF7A9C"' + s19(K19, 3) + "/>" + gAt(4, -28, 0.3, thg78("peach")); }
  var GU79 = [["kim", "ben"], ["mia", "leo"]];
  function gue79(v, c) { return din79(3).replace(/<g transform="translate\((112|488) 200\)[\s\S]*$/, "") + (c ? gAt(300, 196, 0.9, tbl78(gAt(0, 4, 0.8, cut79()))) : [[1, 240], [2, 360], [0, 300]].map(function (q) { return gAt(q[1], 206, 0.8, drf79(q[0], CB79[q[0]], "drum", { hat: q[0] ? 0 : 1, off: q[0] * 0.13 })); }).join("")) + [146, 454].map(function (x, i) { return [-62, 62].map(function (d, j) { return gAt(x + d, 306, 1.28, act72(v, GU79[i][j], { bare: 1, off: j * 0.2 })); }).join("") + gAt(x, 322, 1.6, tbl78(c ? gAt(-32, 2, 0.6, thg78("dish", { flat: 1 }) + sli79()) + gAt(32, 2, 0.6, thg78("dish", { flat: 1 }) + sli79()) : gAt(-30, 2, 0.56, thg78("glass")) + gAt(30, 2, 0.56, thg78("glass")))); }).join(""); }
  /* ---------- the ending: the curtain opens ---------- */
  function end79(done) {
    run++; var my = run, open = false; ["__a", "__b", "__c", "__d"].forEach(function (k) { window[k] = null; }); gtitle.innerHTML = "<b>🥁 The show!</b><span>演出开始啦！</span>"; world('<g pointer-events="none"><g id="bg">' + sta79() + "</g></g>" + lay59(["bd", "ck", "cu", "fx", "st"])); in28("st", bar69(12)); pn31("<b>Look and listen!</b>", "看一看，听一听！");
    in28("bd", bnd79("drum", 306)); in28("ck", cok78("clap")); mv73("ck", 540, 312, 1.1); SFX.fanfare(); run37(T(1300), function (u) { in28("cu", cur79(es39(u))); }, function () { confetti(50); }); var j = 0; (function b() { if (my !== run || j++ > 9) return; j % 3 ? SFX.tin78() : SFX.bkt79(); later(b, T(BT79 / 2)); })();
    say("g0", function () { later(function () { if (my !== run) return; in28("bd", ""); in28("ck", ""); in28("cu", ""); in28("bg", gue79("clap")); SFX.cheer(); say("g1", function () { if (my !== run) return; open = true; nextBtn(function () { song79(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); }, T(500)); });
    window.__p = function () { return { can: false, open: open, X: [], Y: [], O: [], st: 0 }; };
  }
  /* ---------- the song: a stomp with buckets, spoons and brooms; after each word the feet stomp its beats. song_plain.mp3 (our own words, beat and tune) ---------- */
  var SB79 = 0.38, IN79 = 4, SQ79 = ["dish", "box", "peach", "bus", "fox"], ST79 = [];
  [0, 1, 2, 3, 4].forEach(function (k) { ST79.push(k * 8 + 2, k * 8 + 6, k * 8 + 6.75); });
  // up before a stomp, down exactly on it: 0 ... 1
  function lft79(b) { for (var i = 0; i < ST79.length; i++) { var d = ST79[i] - b, w = i % 3 === 2 ? 0.5 : 0.8; if (d >= 0 && d < w) return Math.sin((1 - d / w) * 3.1416 * 0.98); } return 0; }
  function bow79(u, h) { return R30(0, 0, 600, 330, 0, "#5B3F7A") + gAt(300, 92, 1.1, R30(-130, -42, 260, 84, 10, "#FFF6E2", "#8A5628", 7) + sgn79(3)) + cur79(0.95) + flo79() + '<g transform="translate(300 322) rotate(' + (12 * u).toFixed(1) + ') scale(1.750)">' + fox78("stand", { still: 1, hat: h ? 2 : 1 }) + "</g>"; }
  function song79(done) {
    run++; var my = run, open = false, lz = 0, now = "", crw = "", fin = function () { player.pause(); player.ontimeupdate = null; done(); }; window.__p = null; gtitle.innerHTML = "<b>🧹 The Kitchen Stomp</b><span>厨房跺脚舞</span>";
    world('<g class="tapc" id="swt"><g pointer-events="none"><g id="bg"></g>' + lay59(["cw", "an", "ds", "tg"]) + '</g><rect width="600" height="330" fill="#fff" fill-opacity="0"/></g>' + lay59(["fx"])); panel.innerHTML = '<div class="q"><div class="task">🧹 <b>Clap and stomp!</b><small>跟着小狐狸，一起拍手，一起跺脚！</small></div><div class="note" id="note"></div></div>'; nextBtn(fin, "Finish ▶ <small>完成</small>", true); var nb = $("nextq"); nb.disabled = true; nb.style.opacity = 1; later(function () { if ($("nextq") === nb) nb.disabled = false; }, T(1200)); /* a double tap must not skip the song */
    // the players; when the foxes are sung about, the guests take the buckets
    function crew(g) {
      if (crw === g) return; crw = g; in28("bg", sta79()); function gb(x, who, c, o) { return gAt(x, 316, 1.05, act72("clap", who, { bare: 1, off: o })) ; }
      in28("cw", g === "fox" ? gb(48, "kim", 0, 0) + gb(130, "ben", 0, 0.2) + gb(462, "mia", 0, 0.1) + gAt(548, 316, 1, cok78("clap")) : gAt(56, 316, 1.1, drf79(1, CB79[1], "drum")) + gAt(146, 316, 1.1, drf79(0, CB79[0], "drum", { hat: 1 })) + gAt(452, 316, 1.1, drf79(2, CB79[2], "drum")) + swp79(536, 316));
    }
    function frame() {
      if (my !== run) return; var b = (FAST ? 0 : player.currentTime || 0) / SB79 - IN79, t = Date.now(), v = Math.floor(b / 8), s = b >= 0 && b < 40 ? SQ79[v] : "", many = b - v * 8 >= 3.7, k = s ? s + (many ? "es" : "") : b >= 40 ? "end" : "in";
      if (!open && t - lz > 30) {
        lz = t; if (k !== now) { now = k; crew(s === "fox" ? "fox" : k === "end" ? "end" : "foxes"); in28("tg", s ? tag79(k, 300, 172, 0.95) : ""); in28("an", s ? grp79(k, { bare: 1, still: 0 }) : ""); if (k === "end") { confetti(50); in28("bg", sta79()); in28("cw", bnd79("drum", 314) + gAt(548, 316, 1, cok78("clap"))); } if (k === "in") in28("an", ""); }
        var L = lft79(b), sq = L > 0 ? 0 : 1, z = 0; ST79.forEach(function (q) { if (b >= q && b < q + 0.45) z = 1 - (b - q) / 0.45; });
        mv73("cw", 0, -26 * L, 1); if (s) mv73("an", 300, 312 - 34 * L - 4 * sq * Math.abs(Math.sin(b * 3.1416)), (s === "bus" ? 0.7 : s === "fox" ? 0.9 : kg79(s) * 1.06) * 1.0); in28("ds", z ? [40, 130, 230, 370, 460, 556].map(function (x) { return '<path d="M' + (x - 22 - 12 * (1 - z)) + " 322 l-12 -" + (8 + 8 * z).toFixed(0) + " M" + (x + 22 + 12 * (1 - z)) + " 322 l12 -" + (8 + 8 * z).toFixed(0) + '"' + s19("#FFF3E0", 6) + "/>"; }).join("") : "");
      }
      window.__sb = b; window.requestAnimationFrame(frame);
    }
    function clear() { ["cw", "an", "ds", "tg"].forEach(function (k) { in28(k, ""); }); mv73("cw", 0, 0, 1); }
    // after the last stomp: a piece of the cake for everybody, then the little fox bows
    function after() { open = true; clear(); in28("bg", gue79("wave", 1)); SFX.cheer(); say("g2", function () { if (my !== run) return; later(function () { if (my !== run || !open) return; in28("bg", bow79(0, 0)); run37(T(600), function (u) { if (open) in28("bg", bow79(es39(u), 0)); }, function () { if (!open) return; SFX.boi55(); in28("bg", bow79(1, 1)); confetti(40); note("🧹 Tap the stage to sing again! 点一点舞台，再唱一遍！"); window.__bow = 1; }); }, T(1300)); }); }
    function sing() { open = false; now = crw = ""; window.__bow = 0; note(""); clear(); say("song_plain", function () { if (my === run) after(); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.pop39(); confetti(12); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  /* ---------- the finish card: opening day, a tap: the foxes drum ---------- */
  function mine17() { return null; }
  function pho17(u) { return '<svg x="0" y="0" width="600" height="330" viewBox="0 0 600 330">' + rst79(3, "evening", 1) + [[1, 96], [0, 300], [2, 504]].map(function (q) { return gAt(q[1], 316, 1.05, drf79(q[0], CB79[q[0]], u ? "drum" : "stand", { hat: q[0] ? 0 : 1, still: !u })); }).join("") + gAt(410, 318, 1, cak79(3)) + '<path d="M3 3 H597 V327 H3Z" fill="none"' + s19("#fff", 12) + "/></svg>"; }
  function photo17(id) { return '<g id="' + id + '" class="tapc" style="cursor:pointer" transform="translate(-300 -168)">' + pho17(0) + "</g>"; }
  function tzr67() { return '<div style="font-weight:800;margin-top:4px">Tap the foxes! <small>点一点小狐狸！</small></div>'; }
  function tz67() { var J = 0, fp = $("fp"); if (fp) fp.addEventListener("click", function () { var i = 0, me = ++J; hush(); fp.innerHTML = pho17(1); (function b() { if (me !== J || i++ > 7) return; i % 3 === 1 ? SFX.bkt79() : SFX.tin78(); setTimeout(b, 210); })(); }); window.__fb = function () { return J; }; say("tz1"); }
  function her79() { return '<svg viewBox="0 0 600 375"><clipPath id="hcl"><rect width="600" height="375" rx="26"/></clipPath><g clip-path="url(#hcl)"><g transform="translate(0 24)">' + R30(-6, -40, 612, 60, 0, "#FFE7C2") + kit79() + "</g>" + gAt(470, 352, 1.75, cok78("stand")) + gAt(200, 356, 2, fox78("drum", { hat: 1 })) + bck79(200, 362, 1.7, "#FFC93C") + gAt(334, 358, 1.4, thg78("dish")) + gAt(64, 358, 1.4, grp79("peach")) + "</g></svg>"; }
  window.__party = function () { my17 = {}; end79(function () { __lefTest.startGame(4, 0); }); };
