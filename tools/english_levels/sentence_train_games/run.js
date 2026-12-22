  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool ---------- */
  var R1, R2, R3, R4;
  function byK(pool, k) { return shuffle(pool.filter(function (z) { return z.k === k; })); }
  function newRun() {
    var s = byK(D.G1, "Simple"), trap = s.filter(function (z) { return z.trap; }), c = byK(D.G1, "Compound"), x = byK(D.G1, "Complex");
    s = s.filter(function (z) { return !z.trap; }); var front = x.filter(function (z) { return z.id === "home"; }); x = x.filter(function (z) { return z.id !== "home"; });
    // easy first: one of each kind; the tricky ones (Kim and Ben ..., the wagon in front) come last
    R1 = shuffle([s[0], c[0], x[0]]).concat(shuffle([s[1], c[1], x[1]])).concat(shuffle([trap[0], front[0]]));
    R2 = byK(D.G2, "back").slice(0, 3).concat(byK(D.G2, "front").slice(0, 3));
    var a = byK(D.G3, "Compound"), b = byK(D.G3, "Complex"); R3 = [];
    for (var i = 0; i < 3; i++) R3 = R3.concat(i % 2 ? [a[i], b[i]] : [b[i], a[i]]);
    R4 = shuffle(D.G4);
    my10 = { c: 1, h: "", f: "", m: "" };
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var my10 = { c: 1, h: "", f: "", m: "" };
  var GAMES = [
    { t: "Switch the Track", zh: "扳道岔：送火车进对的车站", n: 8, play: playG1 },
    { t: "Runaway Wagon", zh: "逃跑的车厢：哪一半能自己开走", n: 6, play: playG2 },
    { t: "Train Factory", zh: "火车工厂：按订单挂上一节", n: 6, play: playG3 },
    { t: "Movie Train", zh: "电影火车：看电影，拼句子", n: 6, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
