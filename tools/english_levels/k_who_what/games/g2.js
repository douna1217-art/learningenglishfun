  /* ================= game 2: Cup Telephone. Kim tells through the string what is at the door, Leo paints it on the poster ================= */
  function playG2(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open2g81(function () { playG2(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, X = XH81, P = PO81;
    world('<g pointer-events="none"><g id="bg"></g><g id="po"></g></g>' + lay59(["sr", "bz", "pw", "br", "lt", "fx"]) + hits69(3) + lay59(["st", "sf"])); in28("st", bar69(3 + r)); [0, 1, 2].forEach(function (i) { in28("t" + i, hitAt(X[i], 196, 148, 216)); ends37("t", i, tap); });
    function done2(n) { return R2.slice(0, n).map(function (q) { return q.w; }); }
    function bg(o) { in28("bg", hou81(r, it.A, o)); }
    function item(old) { it = R2[r]; miss = false; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); ["fx", "lt", "pw", "br", "bz"].forEach(function (k) { in28(k, ""); }); bg(); in28("po", pos81(done2(r))); in28("sr", str80(ST81[0], ST81[1], ST81[2], ST81[3], 0)); if (old) SFX.pop39(); ask(); }
    function ask() { S.busy = false; ask69(my, S, it.s); }
    function tap(i) { if (!can28(my, S)) return; S.busy = true; hush(); note(""); SFX.pop(); var w = it.A[i], o = {}; if (pp81(w)) { o[i] = one81(w, "wave", { bare: 1 }); bg(o); } buzz(function () { paint(w === it.w ? pic81(w) : it.k === (pp81(w) ? "who" : "what") ? pic81(w) : odd81(w), function () { w === it.w ? right(i, w) : wrong(i, w); }); }); }
    // the voice runs along the tight string
    function buzz(cb) { SFX.buz81(); in28("bz", '<g id="bu"><circle r="9" fill="#FFE14D"' + s19(K19, 3.6) + '/><path d="M-15 -8 q-6 8 0 16 M15 -8 q6 8 0 16" fill="none"' + s19(K19, 4) + "/></g>"); run37(T(620), function (u) { mv73("bu", mix47(ST81[0], ST81[2], u), mix47(ST81[1], ST81[3], u) + 5 * Math.sin(u * 40), 1); in28("sr", str80(ST81[0], ST81[1], ST81[2], ST81[3], 14 * Math.sin(u * 40) * (1 - u))); }, function () { in28("bz", ""); in28("sr", str80(ST81[0], ST81[1], ST81[2], ST81[3], 0)); cb(); }); }
    // the brush paints from the top to the bottom
    function paint(h, cb) { var a = SL81[r], x = P[0] + a[0], y = P[1] + a[1], n = 0; run37(T(1000), function (u) { var H = 76 * u; in28("pw", '<svg x="' + (x - 36) + '" y="' + (y - 72) + '" width="72" height="' + (H + 1).toFixed(1) + '" viewBox="-36 -72 72 ' + (H + 1).toFixed(1) + '">' + h + "</svg>"); in28("br", brh81(x + 22 * Math.sin(u * 26), y - 72 + H)); if (u * 6 > n) { n++; SFX.rub55(); } }, function () { in28("br", ""); in28("pw", gAt(x, y, 1, h)); cb(); }); }
    function wrong(i, w) {
      miss = true; no69(); SFX.boi55(); var a = SL81[r], x = P[0] + a[0], y = P[1] + a[1], h = it.k === (pp81(w) ? "who" : "what") ? pic81(w) : odd81(w); in28("pw", '<g id="wb">' + h + "</g>"); SFX.gig55(); run37(T(800), function (u) { mv73("wb", x, y, 1, 14 * Math.sin(u * 25)); });
      in28("lt", R30(X[i] - 71, 108, 142, 196, 18, "none", "#FFE14D", 7)); say(it.X[w], function () { in28("lt", ""); SFX.rub55(); run37(T(380), function (u) { mv73("wb", x, y, 1 - 0.9 * u); }, function () { in28("pw", ""); bg(); ask(); }); });
    }
    function right(i, w) {
      var n = wait60(2, next), o = {}; if (pp81(w)) o[i] = one81(w, "wave", { bare: 1 }); bg(o); mark(!miss, rcq55(it, "ps-")); yes81(it); SFX.chime(); in28("pw", ""); in28("po", pos81(done2(r + 1))); in28("fx", tag81(it.k, w, X[i], 305, 0.84) + shn69(X[i] - 58, 150) + shn69(X[i] + 58, 170) + shn69(P[0] + 60, 170)); confetti(18); say("a2_" + it.id, n); fst69(3 + r, X[i], 170, n);
    }
    function next() { later(function () { r++; r < R2.length ? item(1) : last(); }, T(700)); }
    function last() { S.busy = S.over = true; ["fx", "sr"].forEach(function (k) { in28(k, ""); }); in28("sr", str80(ST81[0], ST81[1], ST81[2], ST81[3], 0)); SFX.fanfare(); confetti(36); say("fin2", function () { later(done, T(500)); }); }
    pnl69("听一听，问的是人还是东西？在门口还是在窗口？点一点它！", my, S, function () { ask69(my, S, it.s); });
    window.__b = function () { return hk73(S, my, X, [200, 200, 200], it.A, { w: it.w, r: r, id: it.id }); };
    item();
  }
  function open2g81(cb) {
    world('<g pointer-events="none"><g id="bg">' + hou81(0, R2[0].A) + pos81([]) + "</g></g>" + lay59(["sr", "bu", "st"])); in28("st", bar69(3)); in28("sr", str80(ST81[0], ST81[1], ST81[2], ST81[3], 60));
    opn60("i2", 1, [[1700, function () { SFX.whoosh(); run37(T(500), function (u) { in28("sr", str80(ST81[0], ST81[1], ST81[2], ST81[3], 60 * (1 - es39(u)))); }); }], [2700, function () { SFX.buz81(); }]], cb);
  }
